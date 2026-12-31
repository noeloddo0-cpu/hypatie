//! Tests des commandes Tauri : vérifient le câblage IPC (noms des commandes et
//! des arguments camelCase côté interface) et les flux complets sur une base
//! SQLite en mémoire, sans ouvrir de fenêtre.

use super::*;
use serde_json::{json, Value};
use tauri::ipc::{CallbackFn, InvokeBody};
use tauri::test::{get_ipc_response, mock_builder, mock_context, noop_assets, MockRuntime, INVOKE_KEY};
use tauri::webview::InvokeRequest;

fn mock_app() -> tauri::App<MockRuntime> {
    let conn = Connection::open_in_memory().expect("base en mémoire");
    init_db(&conn).expect("schéma");
    mock_builder()
        .manage(Db(Mutex::new(conn)))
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
        .build(mock_context(noop_assets()))
        .expect("application factice")
}

fn invoke(
    webview: &tauri::WebviewWindow<MockRuntime>,
    cmd: &str,
    body: Value,
) -> Result<Value, Value> {
    let response = get_ipc_response(
        webview,
        InvokeRequest {
            cmd: cmd.into(),
            callback: CallbackFn(0),
            error: CallbackFn(1),
            url: "http://tauri.localhost".parse().unwrap(),
            body: InvokeBody::Json(body),
            headers: Default::default(),
            invoke_key: INVOKE_KEY.to_string(),
        },
    );
    match response {
        Ok(body) => Ok(body.deserialize::<Value>().unwrap()),
        Err(err) => Err(err),
    }
}

#[test]
fn profile_and_bootstrap_flow() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    // Au départ : aucun profil, aucune donnée.
    let boot = invoke(&webview, "bootstrap", json!({})).expect("bootstrap");
    assert!(boot["profile"].is_null());
    assert_eq!(boot["attempts"].as_array().unwrap().len(), 0);
    assert_eq!(boot["sessions"].as_array().unwrap().len(), 0);
    assert_eq!(boot["reviews"].as_array().unwrap().len(), 0);

    // Création du profil (le corps reproduit exactement ce qu'envoie src/lib/api.ts).
    let created = invoke(&webview, "create_profile", json!({ "name": "Lina" })).expect("create_profile");
    assert_eq!(created["profile"]["name"], "Lina");
    assert!(created["profile"]["createdAt"].is_string());
    assert!(created["profile"].get("pinHash").is_none(), "aucun condensat ne doit sortir");

    // Le profil est relu tel quel au démarrage suivant : aucun déverrouillage.
    let boot = invoke(&webview, "bootstrap", json!({})).expect("bootstrap après création");
    assert_eq!(boot["profile"]["name"], "Lina");
    assert_eq!(boot["profile"]["id"], 1);

    // Le prénom reste validé.
    assert!(invoke(&webview, "create_profile", json!({ "name": "   " })).is_err());
    assert!(invoke(&webview, "create_profile", json!({ "name": "x".repeat(41) })).is_err());
    // Les commandes de code secret ont disparu du registre IPC.
    assert!(invoke(&webview, "verify_pin", json!({ "pin": "1234" })).is_err());
    assert!(invoke(&webview, "change_pin", json!({ "currentPin": "1234", "newPin": "5678" })).is_err());
}

#[test]
fn legacy_profile_with_pin_hash_still_boots() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    // Ancienne base : profil créé avec un code secret et un condensat Argon2.
    {
        let state = app.state::<Db>();
        let conn = state.0.lock().unwrap();
        conn.execute(
            "INSERT INTO profile (id, name, pin_hash, created_at) VALUES (1, 'Ancien', '$argon2id$v=19$m=19456,t=2,p=1$c2VsZQ$abcdef', '2026-09-01T08:00:00.000Z')",
            [],
        )
        .unwrap();
    }

    // Le carnet s'ouvre directement, sans migration destructive.
    let boot = invoke(&webview, "bootstrap", json!({})).expect("bootstrap");
    assert_eq!(boot["profile"]["name"], "Ancien");
    assert_eq!(boot["profile"]["createdAt"], "2026-09-01T08:00:00.000Z");

    // Renommer le profil reste possible et vide le condensat hérité.
    let renamed = invoke(&webview, "create_profile", json!({ "name": "Ancien renommé" })).expect("create_profile");
    assert_eq!(renamed["profile"]["name"], "Ancien renommé");
    {
        let state = app.state::<Db>();
        let conn = state.0.lock().unwrap();
        let hash: String = conn
            .query_row("SELECT pin_hash FROM profile WHERE id = 1", [], |row| row.get(0))
            .unwrap();
        assert!(hash.is_empty());
    }
}

#[test]
fn attempts_reviews_settings_and_exam_sessions() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    invoke(&webview, "create_profile", json!({ "name": "Lina" })).unwrap();

    // Tentative réussie : la révision revient dans 3 jours.
    let bundle = invoke(
        &webview,
        "record_attempt",
        json!({
            "input": {
                "exerciseId": "2nde-logique-ex1",
                "chapterId": "2nde-logique",
                "levelId": "seconde",
                "mode": "practice",
                "correct": true,
                "score": 1,
                "maxScore": 1,
                "durationSec": 42,
                "answer": "1"
            }
        }),
    )
    .expect("record_attempt");
    assert_eq!(bundle["review"]["intervalDays"], json!(3));
    assert_eq!(bundle["review"]["reps"], json!(1));
    assert_eq!(bundle["review"]["lastResult"], json!(true));
    assert!(bundle["attempt"]["id"].as_str().unwrap().len() > 8);
    assert!(bundle["attempt"]["createdAt"].is_string());

    // Tentative échouée sur le même exercice : retour à 1 jour, série remise à zéro.
    let bundle = invoke(
        &webview,
        "record_attempt",
        json!({
            "input": {
                "exerciseId": "2nde-logique-ex1",
                "chapterId": "2nde-logique",
                "levelId": "seconde",
                "mode": "review",
                "correct": false,
                "score": 0,
                "maxScore": 1,
                "durationSec": 20,
                "answer": "2"
            }
        }),
    )
    .expect("record_attempt échec");
    assert_eq!(bundle["review"]["intervalDays"], json!(1));
    assert_eq!(bundle["review"]["reps"], json!(0));
    assert_eq!(bundle["review"]["lapses"], json!(1));
    assert_eq!(bundle["review"]["lastResult"], json!(false));

    // Réglages : tempo et mouvement réduit.
    invoke(&webview, "save_setting", json!({ "key": "tempo", "value": "0.7" })).unwrap();
    invoke(&webview, "save_setting", json!({ "key": "reducedMotion", "value": "always" })).unwrap();

    // Copie d'examen : sauvegarde, relecture, suppression.
    let session = json!({
        "id": "session-test-1",
        "examId": "exam-premiere-anticipe-1",
        "levelId": "premiere",
        "startedAt": "2026-12-26T10:00:00.000Z",
        "finishedAt": null,
        "remainingSec": 5400,
        "status": "in_progress",
        "answersJson": "{\"q1\":\"B\"}",
        "score": 0,
        "maxScore": 20,
        "currentIndex": 1
    });
    invoke(&webview, "save_exam_session", json!({ "session": session })).expect("save_exam_session");

    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["attempts"].as_array().unwrap().len(), 2);
    assert_eq!(boot["reviews"].as_array().unwrap().len(), 1);
    assert_eq!(boot["settings"]["tempo"], "0.7");
    assert_eq!(boot["settings"]["reducedMotion"], "always");
    assert_eq!(boot["sessions"].as_array().unwrap().len(), 1);
    assert_eq!(boot["sessions"][0]["remainingSec"], 5400);
    assert!(boot["sessions"][0]["finishedAt"].is_null());

    invoke(&webview, "delete_exam_session", json!({ "id": "session-test-1" })).unwrap();
    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["sessions"].as_array().unwrap().len(), 0);

    // Effacer la progression conserve le profil et les réglages.
    let after_reset = invoke(&webview, "reset_progress", json!({})).expect("reset_progress");
    assert_eq!(after_reset["profile"]["name"], "Lina");
    assert_eq!(after_reset["attempts"].as_array().unwrap().len(), 0);
    assert_eq!(after_reset["reviews"].as_array().unwrap().len(), 0);
    assert_eq!(after_reset["settings"]["tempo"], "0.7");
}

#[test]
fn favorites_and_notes_flow() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    invoke(&webview, "create_profile", json!({ "name": "Lina" })).unwrap();

    let boot = invoke(&webview, "bootstrap", json!({})).expect("bootstrap");
    assert_eq!(boot["favorites"].as_array().unwrap().len(), 0);
    assert_eq!(boot["notes"].as_array().unwrap().len(), 0);

    // Favori sur un exercice et une méthode (upsert idempotent).
    let exercise_fav = json!({
        "favorite": {
            "targetType": "exercise",
            "targetId": "2nde-logique-ex1",
            "chapterId": "2nde-logique",
            "createdAt": "2026-12-20T09:00:00.000Z"
        }
    });
    invoke(&webview, "save_favorite", exercise_fav.clone()).expect("save_favorite exercice");
    invoke(&webview, "save_favorite", exercise_fav).expect("save_favorite upsert");
    invoke(
        &webview,
        "save_favorite",
        json!({
            "favorite": {
                "targetType": "method",
                "targetId": "2nde-logique#method-0",
                "chapterId": "2nde-logique",
                "createdAt": "2026-12-21T10:00:00.000Z"
            }
        }),
    )
    .expect("save_favorite méthode");

    // Note libre sur un formulaire, puis modification sur la même cible.
    invoke(
        &webview,
        "save_note",
        json!({
            "note": {
                "targetType": "section",
                "targetId": "2nde-logique#section-0",
                "chapterId": "2nde-logique",
                "text": "  Retenir la contraposée.  ",
                "updatedAt": "2026-12-22T08:00:00.000Z"
            }
        }),
    )
    .expect("save_note");
    invoke(
        &webview,
        "save_note",
        json!({
            "note": {
                "targetType": "section",
                "targetId": "2nde-logique#section-0",
                "chapterId": "2nde-logique",
                "text": "Retenir la contraposée et l'équivalence.",
                "updatedAt": "2026-12-22T09:00:00.000Z"
            }
        }),
    )
    .expect("save_note mise à jour");

    // Cibles invalides et notes vides refusées.
    assert!(invoke(
        &webview,
        "save_favorite",
        json!({ "favorite": { "targetType": "inconnu", "targetId": "x", "chapterId": "c", "createdAt": "" } })
    )
    .is_err());
    assert!(invoke(
        &webview,
        "save_note",
        json!({ "note": { "targetType": "section", "targetId": "x", "chapterId": "c", "text": "   ", "updatedAt": "" } })
    )
    .is_err());

    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["favorites"].as_array().unwrap().len(), 2);
    assert_eq!(boot["notes"].as_array().unwrap().len(), 1);
    assert_eq!(boot["notes"][0]["text"], "Retenir la contraposée et l'équivalence.");
    assert_eq!(boot["notes"][0]["updatedAt"], "2026-12-22T09:00:00.000Z");
    assert_eq!(boot["favorites"][1]["targetType"], "method");

    // Suppression ciblée.
    invoke(
        &webview,
        "delete_favorite",
        json!({ "targetType": "method", "targetId": "2nde-logique#method-0" }),
    )
    .expect("delete_favorite");
    invoke(
        &webview,
        "delete_note",
        json!({ "targetType": "section", "targetId": "2nde-logique#section-0" }),
    )
    .expect("delete_note");
    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["favorites"].as_array().unwrap().len(), 1);
    assert_eq!(boot["notes"].as_array().unwrap().len(), 0);

    // Effacer la progression vide aussi favoris et notes, sans toucher au profil.
    invoke(&webview, "reset_progress", json!({})).expect("reset_progress");
    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["profile"]["name"], "Lina");
    assert_eq!(boot["favorites"].as_array().unwrap().len(), 0);
    assert_eq!(boot["notes"].as_array().unwrap().len(), 0);

    // Import d'une sauvegarde récente : favoris et notes restaurés.
    let imported = invoke(
        &webview,
        "import_backup",
        json!({
            "payload": {
                "attempts": [],
                "sessions": [],
                "reviews": [],
                "favorites": [{
                    "targetType": "section",
                    "targetId": "2nde-logique#section-2",
                    "chapterId": "2nde-logique",
                    "createdAt": "2026-12-23T07:00:00.000Z"
                }],
                "notes": [{
                    "targetType": "method",
                    "targetId": "2nde-logique#method-1",
                    "chapterId": "2nde-logique",
                    "text": "Note importée",
                    "updatedAt": "2026-12-23T07:30:00.000Z"
                }],
                "settings": {}
            }
        }),
    )
    .expect("import_backup avec favoris et notes");
    assert_eq!(imported["favorites"].as_array().unwrap().len(), 1);
    assert_eq!(imported["favorites"][0]["targetId"], "2nde-logique#section-2");
    assert_eq!(imported["notes"].as_array().unwrap().len(), 1);
    assert_eq!(imported["notes"][0]["text"], "Note importée");

    // Ancienne sauvegarde sans favoris ni notes : champs optionnels, listes vidées.
    let legacy = invoke(
        &webview,
        "import_backup",
        json!({ "payload": { "attempts": [], "sessions": [], "reviews": [], "settings": {} } }),
    )
    .expect("import_backup ancien format");
    assert_eq!(legacy["favorites"].as_array().unwrap().len(), 0);
    assert_eq!(legacy["notes"].as_array().unwrap().len(), 0);

    // Tout effacer nettoie aussi favoris et notes.
    invoke(
        &webview,
        "save_favorite",
        json!({ "favorite": { "targetType": "exercise", "targetId": "2nde-logique-ex2", "chapterId": "2nde-logique", "createdAt": "" } }),
    )
    .unwrap();
    let wiped = invoke(&webview, "reset_all", json!({})).expect("reset_all");
    assert!(wiped["profile"].is_null());
    assert_eq!(wiped["favorites"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["notes"].as_array().unwrap().len(), 0);
}

#[test]
fn import_backup_and_reset_all() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    invoke(&webview, "create_profile", json!({ "name": "Lina" })).unwrap();
    invoke(&webview, "save_setting", json!({ "key": "tempo", "value": "1.4" })).unwrap();
    invoke(&webview, "save_setting", json!({ "key": "theme", "value": "dark" })).unwrap();

    let imported = invoke(
        &webview,
        "import_backup",
        json!({
            "payload": {
                "attempts": [{
                    "id": "a-1",
                    "exerciseId": "2nde-logique-ex1",
                    "chapterId": "2nde-logique",
                    "levelId": "seconde",
                    "mode": "practice",
                    "correct": true,
                    "score": 1,
                    "maxScore": 1,
                    "durationSec": 15,
                    "answer": "1",
                    "createdAt": "2026-12-20T09:00:00.000Z"
                }],
                "sessions": [],
                "reviews": [{
                    "exerciseId": "2nde-logique-ex1",
                    "chapterId": "2nde-logique",
                    "levelId": "seconde",
                    "dueAt": "2026-12-23T09:00:00.000Z",
                    "intervalDays": 3,
                    "ease": 2.5,
                    "reps": 1,
                    "lapses": 0,
                    "lastResult": true
                }],
                "settings": { "tempo": "0.7", "reducedMotion": "always", "theme": "light" }
            }
        }),
    )
    .expect("import_backup");

    assert_eq!(imported["profile"]["name"], "Lina", "le profil est conservé");
    assert_eq!(imported["attempts"].as_array().unwrap().len(), 1);
    assert_eq!(imported["reviews"][0]["intervalDays"], 3);
    assert_eq!(imported["settings"]["tempo"], "0.7");
    assert_eq!(imported["settings"]["reducedMotion"], "always");
    assert_eq!(imported["settings"]["theme"], "light");

    // Tout effacer remet le carnet à zéro.
    let wiped = invoke(&webview, "reset_all", json!({})).expect("reset_all");
    assert!(wiped["profile"].is_null());
    assert_eq!(wiped["attempts"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["sessions"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["reviews"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["settings"].as_object().unwrap().len(), 0);
}

#[test]
fn grade_answer_command_matches_ui_payload() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    // Même forme que `JSON.stringify(exercise.answer)` côté React.
    let qcm = invoke(
        &webview,
        "grade_answer",
        json!({
            "spec": "{\"type\":\"multi\",\"correct\":[1,2]}",
            "userAnswer": "2,1"
        }),
    )
    .expect("grade_answer multi");
    assert_eq!(qcm["correct"], json!(true));

    let numeric = invoke(
        &webview,
        "grade_answer",
        json!({
            "spec": "{\"type\":\"numeric\",\"value\":1.41421356,\"tolerance\":0.001}",
            "userAnswer": "sqrt(2)"
        }),
    )
    .expect("grade_answer numeric");
    assert_eq!(numeric["correct"], json!(true));

    let wrong = invoke(
        &webview,
        "grade_answer",
        json!({
            "spec": "{\"type\":\"qcm\",\"correct\":[1]}",
            "userAnswer": "0"
        }),
    )
    .expect("grade_answer qcm");
    assert_eq!(wrong["correct"], json!(false));
    assert!(wrong["message"].as_str().unwrap().len() > 3);
}
