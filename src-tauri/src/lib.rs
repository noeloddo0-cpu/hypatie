mod grading;

#[cfg(test)]
mod command_tests;

use chrono::{Duration, SecondsFormat, Utc};
use rusqlite::{params, Connection, OptionalExtension};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::sync::Mutex;
use tauri::{Manager, State};
use uuid::Uuid;

use grading::{grade, AnswerSpec, GradeResult};

struct Db(Mutex<Connection>);

// ---------------------------------------------------------------------------
// Modèles partagés avec le frontend
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Profile {
    pub id: i64,
    pub name: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Attempt {
    pub id: String,
    pub exercise_id: String,
    pub chapter_id: String,
    pub level_id: String,
    pub mode: String,
    pub correct: bool,
    pub score: f64,
    pub max_score: f64,
    pub duration_sec: i64,
    pub answer: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AttemptInput {
    pub exercise_id: String,
    pub chapter_id: String,
    pub level_id: String,
    pub mode: String,
    pub correct: bool,
    pub score: f64,
    pub max_score: f64,
    pub duration_sec: i64,
    pub answer: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ReviewItem {
    pub exercise_id: String,
    pub chapter_id: String,
    pub level_id: String,
    pub due_at: String,
    pub interval_days: i64,
    pub ease: f64,
    pub reps: i64,
    pub lapses: i64,
    pub last_result: Option<bool>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Favorite {
    pub target_type: String,
    pub target_id: String,
    pub chapter_id: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Note {
    pub target_type: String,
    pub target_id: String,
    pub chapter_id: String,
    pub text: String,
    pub updated_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ExamSession {
    pub id: String,
    pub exam_id: String,
    pub level_id: String,
    pub started_at: String,
    pub finished_at: Option<String>,
    pub remaining_sec: i64,
    pub status: String,
    pub answers_json: String,
    pub score: f64,
    pub max_score: f64,
    pub current_index: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct Bootstrap {
    pub profile: Option<Profile>,
    pub attempts: Vec<Attempt>,
    pub sessions: Vec<ExamSession>,
    pub reviews: Vec<ReviewItem>,
    #[serde(default)]
    pub favorites: Vec<Favorite>,
    #[serde(default)]
    pub notes: Vec<Note>,
    pub settings: HashMap<String, String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AttemptBundle {
    pub attempt: Attempt,
    pub review: ReviewItem,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BackupPayload {
    pub attempts: Vec<Attempt>,
    pub sessions: Vec<ExamSession>,
    pub reviews: Vec<ReviewItem>,
    #[serde(default)]
    pub favorites: Vec<Favorite>,
    #[serde(default)]
    pub notes: Vec<Note>,
    #[serde(default)]
    pub settings: HashMap<String, String>,
}

// ---------------------------------------------------------------------------
// Base de données
// ---------------------------------------------------------------------------

fn init_db(conn: &Connection) -> Result<(), String> {
    conn.execute_batch(
        r#"
        PRAGMA journal_mode = WAL;
        PRAGMA synchronous = NORMAL;
        PRAGMA foreign_keys = ON;
        PRAGMA busy_timeout = 5000;
        PRAGMA temp_store = MEMORY;

        -- La colonne pin_hash est conservee (NOT NULL, vide) pour rester
        -- compatible avec les bases existantes ; l'application n'utilise plus
        -- de code secret.
        CREATE TABLE IF NOT EXISTS profile (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            name TEXT NOT NULL,
            pin_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS attempts (
            id TEXT PRIMARY KEY,
            exercise_id TEXT NOT NULL,
            chapter_id TEXT NOT NULL,
            level_id TEXT NOT NULL,
            mode TEXT NOT NULL,
            correct INTEGER NOT NULL,
            score REAL NOT NULL,
            max_score REAL NOT NULL,
            duration_sec INTEGER NOT NULL,
            answer TEXT NOT NULL,
            created_at TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_attempts_exercise ON attempts(exercise_id);
        CREATE INDEX IF NOT EXISTS idx_attempts_created ON attempts(created_at);
        CREATE INDEX IF NOT EXISTS idx_attempts_chapter ON attempts(chapter_id);

        CREATE TABLE IF NOT EXISTS exam_sessions (
            id TEXT PRIMARY KEY,
            exam_id TEXT NOT NULL,
            level_id TEXT NOT NULL,
            started_at TEXT NOT NULL,
            finished_at TEXT,
            remaining_sec INTEGER NOT NULL,
            status TEXT NOT NULL,
            answers_json TEXT NOT NULL,
            score REAL NOT NULL,
            max_score REAL NOT NULL,
            current_index INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS reviews (
            exercise_id TEXT PRIMARY KEY,
            chapter_id TEXT NOT NULL,
            level_id TEXT NOT NULL,
            due_at TEXT NOT NULL,
            interval_days INTEGER NOT NULL,
            ease REAL NOT NULL,
            reps INTEGER NOT NULL,
            lapses INTEGER NOT NULL,
            last_result INTEGER
        );
        CREATE INDEX IF NOT EXISTS idx_reviews_due ON reviews(due_at);
        CREATE INDEX IF NOT EXISTS idx_sessions_started ON exam_sessions(started_at);

        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS favorites (
            target_type TEXT NOT NULL,
            target_id TEXT NOT NULL,
            chapter_id TEXT NOT NULL,
            created_at TEXT NOT NULL,
            PRIMARY KEY (target_type, target_id)
        );

        CREATE TABLE IF NOT EXISTS notes (
            target_type TEXT NOT NULL,
            target_id TEXT NOT NULL,
            chapter_id TEXT NOT NULL,
            text TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            PRIMARY KEY (target_type, target_id)
        );
        "#,
    )
    .map_err(|e| format!("Initialisation de la base : {e}"))?;
    Ok(())
}

fn now_iso() -> String {
    Utc::now().to_rfc3339_opts(SecondsFormat::Millis, true)
}

fn read_profile(conn: &Connection) -> Result<Option<Profile>, String> {
    conn.query_row(
        "SELECT id, name, created_at FROM profile WHERE id = 1",
        [],
        |row| Ok(Profile { id: row.get(0)?, name: row.get(1)?, created_at: row.get(2)? }),
    )
    .optional()
    .map_err(|e| e.to_string())
}

fn read_attempts(conn: &Connection) -> Result<Vec<Attempt>, String> {
    let mut stmt = conn
        .prepare(
            "SELECT id, exercise_id, chapter_id, level_id, mode, correct, score, max_score, duration_sec, answer, created_at
             FROM attempts ORDER BY created_at ASC",
        )
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok(Attempt {
                id: row.get(0)?,
                exercise_id: row.get(1)?,
                chapter_id: row.get(2)?,
                level_id: row.get(3)?,
                mode: row.get(4)?,
                correct: row.get::<_, i64>(5)? != 0,
                score: row.get(6)?,
                max_score: row.get(7)?,
                duration_sec: row.get(8)?,
                answer: row.get(9)?,
                created_at: row.get(10)?,
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>().map_err(|e| e.to_string())
}

fn read_sessions(conn: &Connection) -> Result<Vec<ExamSession>, String> {
    let mut stmt = conn
        .prepare(
            "SELECT id, exam_id, level_id, started_at, finished_at, remaining_sec, status, answers_json, score, max_score, current_index
             FROM exam_sessions ORDER BY started_at DESC",
        )
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok(ExamSession {
                id: row.get(0)?,
                exam_id: row.get(1)?,
                level_id: row.get(2)?,
                started_at: row.get(3)?,
                finished_at: row.get(4)?,
                remaining_sec: row.get(5)?,
                status: row.get(6)?,
                answers_json: row.get(7)?,
                score: row.get(8)?,
                max_score: row.get(9)?,
                current_index: row.get(10)?,
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>().map_err(|e| e.to_string())
}

fn read_reviews(conn: &Connection) -> Result<Vec<ReviewItem>, String> {
    let mut stmt = conn
        .prepare(
            "SELECT exercise_id, chapter_id, level_id, due_at, interval_days, ease, reps, lapses, last_result
             FROM reviews ORDER BY due_at ASC",
        )
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            let last: Option<i64> = row.get(8)?;
            Ok(ReviewItem {
                exercise_id: row.get(0)?,
                chapter_id: row.get(1)?,
                level_id: row.get(2)?,
                due_at: row.get(3)?,
                interval_days: row.get(4)?,
                ease: row.get(5)?,
                reps: row.get(6)?,
                lapses: row.get(7)?,
                last_result: last.map(|v| v != 0),
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>().map_err(|e| e.to_string())
}

fn read_favorites(conn: &Connection) -> Result<Vec<Favorite>, String> {
    let mut stmt = conn
        .prepare(
            "SELECT target_type, target_id, chapter_id, created_at
             FROM favorites ORDER BY created_at ASC",
        )
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok(Favorite {
                target_type: row.get(0)?,
                target_id: row.get(1)?,
                chapter_id: row.get(2)?,
                created_at: row.get(3)?,
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>().map_err(|e| e.to_string())
}

fn read_notes(conn: &Connection) -> Result<Vec<Note>, String> {
    let mut stmt = conn
        .prepare(
            "SELECT target_type, target_id, chapter_id, text, updated_at
             FROM notes ORDER BY updated_at DESC",
        )
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok(Note {
                target_type: row.get(0)?,
                target_id: row.get(1)?,
                chapter_id: row.get(2)?,
                text: row.get(3)?,
                updated_at: row.get(4)?,
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>().map_err(|e| e.to_string())
}

fn read_settings(conn: &Connection) -> Result<HashMap<String, String>, String> {
    let mut stmt = conn.prepare("SELECT key, value FROM settings").map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))
        .map_err(|e| e.to_string())?;
    let mut map = HashMap::new();
    for row in rows {
        let (k, v) = row.map_err(|e| e.to_string())?;
        map.insert(k, v);
    }
    Ok(map)
}

fn read_bootstrap(conn: &Connection) -> Result<Bootstrap, String> {
    Ok(Bootstrap {
        profile: read_profile(conn)?,
        attempts: read_attempts(conn)?,
        sessions: read_sessions(conn)?,
        reviews: read_reviews(conn)?,
        favorites: read_favorites(conn)?,
        notes: read_notes(conn)?,
        settings: read_settings(conn)?,
    })
}

// ---------------------------------------------------------------------------
// Commandes Tauri
// ---------------------------------------------------------------------------

#[tauri::command]
fn bootstrap(state: State<'_, Db>) -> Result<Bootstrap, String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    read_bootstrap(&conn)
}

#[tauri::command]
fn create_profile(state: State<'_, Db>, name: String) -> Result<Bootstrap, String> {
    let name = name.trim().to_string();
    if name.is_empty() {
        return Err("Indique ton prénom ou un pseudo.".into());
    }
    if name.chars().count() > 40 {
        return Err("Le nom est trop long (40 caractères maximum).".into());
    }
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "INSERT INTO profile (id, name, pin_hash, created_at) VALUES (1, ?1, '', ?2)
         ON CONFLICT(id) DO UPDATE SET name = excluded.name, pin_hash = '', created_at = excluded.created_at",
        params![name, now_iso()],
    )
    .map_err(|e| e.to_string())?;
    read_bootstrap(&conn)
}

#[tauri::command]
fn record_attempt(state: State<'_, Db>, input: AttemptInput) -> Result<AttemptBundle, String> {
    let mut conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    let tx = conn.transaction().map_err(|e| e.to_string())?;
    let created_at = now_iso();
    let id = Uuid::new_v4().to_string();
    let attempt = Attempt {
        id,
        exercise_id: input.exercise_id.clone(),
        chapter_id: input.chapter_id.clone(),
        level_id: input.level_id.clone(),
        mode: input.mode.clone(),
        correct: input.correct,
        score: input.score,
        max_score: input.max_score,
        duration_sec: input.duration_sec.max(0),
        answer: input.answer,
        created_at,
    };
    tx.execute(
        "INSERT INTO attempts (id, exercise_id, chapter_id, level_id, mode, correct, score, max_score, duration_sec, answer, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
        params![
            attempt.id,
            attempt.exercise_id,
            attempt.chapter_id,
            attempt.level_id,
            attempt.mode,
            attempt.correct as i64,
            attempt.score,
            attempt.max_score,
            attempt.duration_sec,
            attempt.answer,
            attempt.created_at
        ],
    )
    .map_err(|e| e.to_string())?;

    // Révision espacée : intervalles simples et lisibles (3, 7, 14, 30, 60 jours).
    let existing: Option<(i64, f64, i64, i64)> = tx
        .query_row(
            "SELECT interval_days, ease, reps, lapses FROM reviews WHERE exercise_id = ?1",
            params![attempt.exercise_id],
            |row| Ok((row.get(0)?, row.get(1)?, row.get(2)?, row.get(3)?)),
        )
        .optional()
        .map_err(|e| e.to_string())?;
    let (_, mut ease, mut reps, mut lapses) = existing.unwrap_or((0, 2.5, 0, 0));
    let interval: i64;
    if attempt.correct {
        reps += 1;
        interval = match reps {
            1 => 3,
            2 => 7,
            3 => 14,
            4 => 30,
            _ => 60,
        };
    } else {
        reps = 0;
        lapses += 1;
        ease = (ease - 0.2).max(1.3);
        interval = 1;
    }
    let due_at = (Utc::now() + Duration::days(interval)).to_rfc3339_opts(SecondsFormat::Millis, true);
    let review = ReviewItem {
        exercise_id: attempt.exercise_id.clone(),
        chapter_id: attempt.chapter_id.clone(),
        level_id: attempt.level_id.clone(),
        due_at,
        interval_days: interval,
        ease,
        reps,
        lapses,
        last_result: Some(attempt.correct),
    };
    tx.execute(
        "INSERT INTO reviews (exercise_id, chapter_id, level_id, due_at, interval_days, ease, reps, lapses, last_result)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)
         ON CONFLICT(exercise_id) DO UPDATE SET
           chapter_id = excluded.chapter_id, level_id = excluded.level_id, due_at = excluded.due_at,
           interval_days = excluded.interval_days, ease = excluded.ease, reps = excluded.reps,
           lapses = excluded.lapses, last_result = excluded.last_result",
        params![
            review.exercise_id,
            review.chapter_id,
            review.level_id,
            review.due_at,
            review.interval_days,
            review.ease,
            review.reps,
            review.lapses,
            review.last_result.map(|b| b as i64)
        ],
    )
    .map_err(|e| e.to_string())?;

    tx.commit().map_err(|e| e.to_string())?;
    Ok(AttemptBundle { attempt, review })
}

#[tauri::command]
fn save_exam_session(state: State<'_, Db>, session: ExamSession) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "INSERT INTO exam_sessions (id, exam_id, level_id, started_at, finished_at, remaining_sec, status, answers_json, score, max_score, current_index)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)
         ON CONFLICT(id) DO UPDATE SET
           exam_id = excluded.exam_id, level_id = excluded.level_id, started_at = excluded.started_at,
           finished_at = excluded.finished_at, remaining_sec = excluded.remaining_sec, status = excluded.status,
           answers_json = excluded.answers_json, score = excluded.score, max_score = excluded.max_score,
           current_index = excluded.current_index",
        params![
            session.id,
            session.exam_id,
            session.level_id,
            session.started_at,
            session.finished_at,
            session.remaining_sec,
            session.status,
            session.answers_json,
            session.score,
            session.max_score,
            session.current_index
        ],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn delete_exam_session(state: State<'_, Db>, id: String) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute("DELETE FROM exam_sessions WHERE id = ?1", params![id])
        .map_err(|e| e.to_string())?;
    Ok(())
}

fn validate_target(target_type: &str, target_id: &str) -> Result<(), String> {
    if !matches!(target_type, "exercise" | "method" | "section") {
        return Err("Type d'élément inconnu.".into());
    }
    if target_id.trim().is_empty() {
        return Err("Élément introuvable.".into());
    }
    Ok(())
}

#[tauri::command]
fn save_favorite(state: State<'_, Db>, favorite: Favorite) -> Result<(), String> {
    validate_target(&favorite.target_type, &favorite.target_id)?;
    let created_at = if favorite.created_at.trim().is_empty() { now_iso() } else { favorite.created_at };
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "INSERT INTO favorites (target_type, target_id, chapter_id, created_at)
         VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT(target_type, target_id) DO UPDATE SET
           chapter_id = excluded.chapter_id, created_at = excluded.created_at",
        params![favorite.target_type, favorite.target_id, favorite.chapter_id, created_at],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn delete_favorite(state: State<'_, Db>, target_type: String, target_id: String) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "DELETE FROM favorites WHERE target_type = ?1 AND target_id = ?2",
        params![target_type, target_id],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn save_note(state: State<'_, Db>, note: Note) -> Result<(), String> {
    validate_target(&note.target_type, &note.target_id)?;
    let text = note.text.trim().to_string();
    if text.is_empty() {
        return Err("La note est vide.".into());
    }
    if text.chars().count() > 10_000 {
        return Err("La note est trop longue (10 000 caractères maximum).".into());
    }
    let updated_at = if note.updated_at.trim().is_empty() { now_iso() } else { note.updated_at };
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "INSERT INTO notes (target_type, target_id, chapter_id, text, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5)
         ON CONFLICT(target_type, target_id) DO UPDATE SET
           chapter_id = excluded.chapter_id, text = excluded.text, updated_at = excluded.updated_at",
        params![note.target_type, note.target_id, note.chapter_id, text, updated_at],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn delete_note(state: State<'_, Db>, target_type: String, target_id: String) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "DELETE FROM notes WHERE target_type = ?1 AND target_id = ?2",
        params![target_type, target_id],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn save_setting(state: State<'_, Db>, key: String, value: String) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute(
        "INSERT INTO settings (key, value) VALUES (?1, ?2)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        params![key, value],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn reset_progress(state: State<'_, Db>) -> Result<Bootstrap, String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute_batch(
        "DELETE FROM attempts; DELETE FROM exam_sessions; DELETE FROM reviews; DELETE FROM favorites; DELETE FROM notes;",
    )
    .map_err(|e| e.to_string())?;
    read_bootstrap(&conn)
}

#[tauri::command]
fn reset_all(state: State<'_, Db>) -> Result<Bootstrap, String> {
    let conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    conn.execute_batch(
        "DELETE FROM attempts; DELETE FROM exam_sessions; DELETE FROM reviews; DELETE FROM favorites; DELETE FROM notes; DELETE FROM settings; DELETE FROM profile;",
    )
    .map_err(|e| e.to_string())?;
    read_bootstrap(&conn)
}

#[tauri::command]
fn import_backup(state: State<'_, Db>, payload: BackupPayload) -> Result<Bootstrap, String> {
    let mut conn = state.0.lock().map_err(|_| "Base de données indisponible")?;
    let tx = conn.transaction().map_err(|e| e.to_string())?;
    tx.execute_batch(
        "DELETE FROM attempts; DELETE FROM exam_sessions; DELETE FROM reviews; DELETE FROM favorites; DELETE FROM notes; DELETE FROM settings;",
    )
    .map_err(|e| e.to_string())?;
    {
        let mut ins_attempt = tx
            .prepare_cached(
                "INSERT OR REPLACE INTO attempts (id, exercise_id, chapter_id, level_id, mode, correct, score, max_score, duration_sec, answer, created_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
            )
            .map_err(|e| e.to_string())?;
        for a in &payload.attempts {
            ins_attempt
                .execute(params![a.id, a.exercise_id, a.chapter_id, a.level_id, a.mode, a.correct as i64, a.score, a.max_score, a.duration_sec, a.answer, a.created_at])
                .map_err(|e| e.to_string())?;
        }
        let mut ins_session = tx
            .prepare_cached(
                "INSERT OR REPLACE INTO exam_sessions (id, exam_id, level_id, started_at, finished_at, remaining_sec, status, answers_json, score, max_score, current_index)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
            )
            .map_err(|e| e.to_string())?;
        for s in &payload.sessions {
            ins_session
                .execute(params![s.id, s.exam_id, s.level_id, s.started_at, s.finished_at, s.remaining_sec, s.status, s.answers_json, s.score, s.max_score, s.current_index])
                .map_err(|e| e.to_string())?;
        }
        let mut ins_review = tx
            .prepare_cached(
                "INSERT OR REPLACE INTO reviews (exercise_id, chapter_id, level_id, due_at, interval_days, ease, reps, lapses, last_result)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            )
            .map_err(|e| e.to_string())?;
        for r in &payload.reviews {
            ins_review
                .execute(params![r.exercise_id, r.chapter_id, r.level_id, r.due_at, r.interval_days, r.ease, r.reps, r.lapses, r.last_result.map(|b| b as i64)])
                .map_err(|e| e.to_string())?;
        }
        let mut ins_favorite = tx
            .prepare_cached(
                "INSERT OR REPLACE INTO favorites (target_type, target_id, chapter_id, created_at)
                 VALUES (?1, ?2, ?3, ?4)",
            )
            .map_err(|e| e.to_string())?;
        for f in &payload.favorites {
            ins_favorite
                .execute(params![f.target_type, f.target_id, f.chapter_id, f.created_at])
                .map_err(|e| e.to_string())?;
        }
        let mut ins_note = tx
            .prepare_cached(
                "INSERT OR REPLACE INTO notes (target_type, target_id, chapter_id, text, updated_at)
                 VALUES (?1, ?2, ?3, ?4, ?5)",
            )
            .map_err(|e| e.to_string())?;
        for n in &payload.notes {
            ins_note
                .execute(params![n.target_type, n.target_id, n.chapter_id, n.text, n.updated_at])
                .map_err(|e| e.to_string())?;
        }
        let mut ins_setting = tx
            .prepare_cached("INSERT OR REPLACE INTO settings (key, value) VALUES (?1, ?2)")
            .map_err(|e| e.to_string())?;
        for (k, v) in &payload.settings {
            ins_setting.execute(params![k, v]).map_err(|e| e.to_string())?;
        }
    }
    tx.commit().map_err(|e| e.to_string())?;
    read_bootstrap(&conn)
}

#[tauri::command]
fn grade_answer(spec: String, user_answer: String) -> Result<GradeResult, String> {
    let parsed: AnswerSpec = serde_json::from_str(&spec).map_err(|e| format!("Corrigé illisible : {e}"))?;
    Ok(grade(&parsed, &user_answer))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let dir = app.path().app_data_dir().map_err(|e| format!("Dossier de données : {e}"))?;
            fs::create_dir_all(&dir)?;
            let conn = Connection::open(dir.join("hypatie.db"))?;
            init_db(&conn)?;
            app.manage(Db(Mutex::new(conn)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            bootstrap,
            create_profile,
            record_attempt,
            save_exam_session,
            delete_exam_session,
            save_favorite,
            delete_favorite,
            save_note,
            delete_note,
            save_setting,
            reset_progress,
            reset_all,
            import_backup,
            grade_answer
        ])
        .run(tauri::generate_context!())
        .expect("erreur au lancement d'Hypatie");
}
