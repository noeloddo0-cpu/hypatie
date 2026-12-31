import type { Exercise } from "../data/types";
import { gradeAnswer as gradeLocal, type GradeResult } from "./grade";

// ---------------------------------------------------------------------------
// Modèles partagés avec le backend Rust (src-tauri/src/lib.rs)
// ---------------------------------------------------------------------------

export interface Profile {
  id: number;
  name: string;
  createdAt: string;
}

export interface Attempt {
  id: string;
  exerciseId: string;
  chapterId: string;
  levelId: string;
  mode: string;
  correct: boolean;
  score: number;
  maxScore: number;
  durationSec: number;
  answer: string;
  createdAt: string;
}

export type AttemptInput = Omit<Attempt, "id" | "createdAt">;

export interface ReviewItem {
  exerciseId: string;
  chapterId: string;
  levelId: string;
  dueAt: string;
  intervalDays: number;
  ease: number;
  reps: number;
  lapses: number;
  lastResult: boolean | null;
}

export interface ExamSession {
  id: string;
  examId: string;
  levelId: string;
  startedAt: string;
  finishedAt: string | null;
  remainingSec: number;
  status: "in_progress" | "finished";
  answersJson: string;
  score: number;
  maxScore: number;
  currentIndex: number;
}

/** Cibles que l'on peut étoiler ou annoter : exercice, méthode, section de cours ou formulaire. */
export type NoteTargetType = "exercise" | "method" | "section";

export interface Favorite {
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
  createdAt: string;
}

export interface Note {
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
  text: string;
  updatedAt: string;
}

export const NOTE_MAX_LENGTH = 10_000;

export interface Bootstrap {
  profile: Profile | null;
  attempts: Attempt[];
  sessions: ExamSession[];
  reviews: ReviewItem[];
  favorites: Favorite[];
  notes: Note[];
  settings: Record<string, string>;
}

export interface AttemptBundle {
  attempt: Attempt;
  review: ReviewItem;
}

export interface BackupPayload {
  attempts: Attempt[];
  sessions: ExamSession[];
  reviews: ReviewItem[];
  favorites?: Favorite[];
  notes?: Note[];
  settings: Record<string, string>;
}

// ---------------------------------------------------------------------------
// Détection de l'environnement : application Tauri ou simple navigateur
// ---------------------------------------------------------------------------

export const isTauri: boolean = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

async function invoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  const core = await import("@tauri-apps/api/core");
  return core.invoke<T>(cmd, args);
}

export async function openExternal(url: string): Promise<void> {
  if (isTauri) {
    try {
      const opener = await import("@tauri-apps/plugin-opener");
      await opener.openUrl(url);
      return;
    } catch {
      // On retombe sur l'ouverture navigateur ci-dessous.
    }
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

// ---------------------------------------------------------------------------
// Fallback navigateur : tout est conservé dans localStorage (aperçu uniquement)
// ---------------------------------------------------------------------------

const STORAGE_KEY = "hypatie.local.v1";

interface LocalStore {
  profile: Profile | null;
  attempts: Attempt[];
  sessions: ExamSession[];
  reviews: ReviewItem[];
  favorites: Favorite[];
  notes: Note[];
  settings: Record<string, string>;
}

function emptyStore(): LocalStore {
  return { profile: null, attempts: [], sessions: [], reviews: [], favorites: [], notes: [], settings: {} };
}

function readStore(): LocalStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<LocalStore>;
    return {
      profile: parsed.profile ?? null,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      settings: parsed.settings && typeof parsed.settings === "object" ? parsed.settings : {},
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: LocalStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Stockage saturé ou désactivé : l'aperçu continue sans persistance.
  }
}

function newId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/** Ne recopie que les champs publics : les anciens profils locaux peuvent porter un `pinDigest` hérité. */
function publicProfile(profile: Profile | null): Profile | null {
  if (!profile) return null;
  return { id: profile.id, name: profile.name, createdAt: profile.createdAt };
}

function localBootstrap(store: LocalStore): Bootstrap {
  return {
    profile: publicProfile(store.profile),
    attempts: store.attempts,
    sessions: store.sessions,
    reviews: store.reviews,
    favorites: store.favorites,
    notes: store.notes,
    settings: store.settings,
  };
}

function updateReviewLocal(store: LocalStore, attempt: Attempt): ReviewItem {
  const existing = store.reviews.find((r) => r.exerciseId === attempt.exerciseId);
  let ease = existing?.ease ?? 2.5;
  let reps = existing?.reps ?? 0;
  let lapses = existing?.lapses ?? 0;
  let interval: number;
  if (attempt.correct) {
    reps += 1;
    interval = reps === 1 ? 3 : reps === 2 ? 7 : reps === 3 ? 14 : reps === 4 ? 30 : 60;
  } else {
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
    interval = 1;
  }
  const dueAt = new Date(Date.now() + interval * 86_400_000).toISOString();
  const review: ReviewItem = {
    exerciseId: attempt.exerciseId,
    chapterId: attempt.chapterId,
    levelId: attempt.levelId,
    dueAt,
    intervalDays: interval,
    ease,
    reps,
    lapses,
    lastResult: attempt.correct,
  };
  const index = store.reviews.findIndex((r) => r.exerciseId === attempt.exerciseId);
  if (index >= 0) store.reviews[index] = review;
  else store.reviews.push(review);
  return review;
}

function localRecordAttempt(input: AttemptInput): AttemptBundle {
  const store = readStore();
  const attempt: Attempt = {
    ...input,
    id: newId(),
    durationSec: Math.max(0, Math.round(input.durationSec)),
    createdAt: new Date().toISOString(),
  };
  store.attempts.push(attempt);
  const review = updateReviewLocal(store, attempt);
  writeStore(store);
  return { attempt, review };
}

// ---------------------------------------------------------------------------
// API unifiée
// ---------------------------------------------------------------------------

export async function bootstrap(): Promise<Bootstrap> {
  if (isTauri) return invoke<Bootstrap>("bootstrap");
  return localBootstrap(readStore());
}

export async function createProfile(name: string): Promise<Bootstrap> {
  const cleanName = name.trim();
  if (!cleanName) throw new Error("Indique ton prénom ou un pseudo.");
  if (cleanName.length > 40) throw new Error("Le nom est trop long (40 caractères maximum).");
  if (isTauri) return invoke<Bootstrap>("create_profile", { name: cleanName });
  const store = readStore();
  store.profile = {
    id: 1,
    name: cleanName,
    createdAt: new Date().toISOString(),
  };
  writeStore(store);
  return localBootstrap(store);
}

export async function recordAttempt(input: AttemptInput): Promise<AttemptBundle> {
  if (isTauri) return invoke<AttemptBundle>("record_attempt", { input });
  return localRecordAttempt(input);
}

export async function saveExamSession(session: ExamSession): Promise<void> {
  if (isTauri) {
    await invoke<void>("save_exam_session", { session });
    return;
  }
  const store = readStore();
  const index = store.sessions.findIndex((s) => s.id === session.id);
  if (index >= 0) store.sessions[index] = session;
  else store.sessions.unshift(session);
  writeStore(store);
}

export async function deleteExamSession(id: string): Promise<void> {
  if (isTauri) {
    await invoke<void>("delete_exam_session", { id });
    return;
  }
  const store = readStore();
  store.sessions = store.sessions.filter((s) => s.id !== id);
  writeStore(store);
}

export function isNoteTargetType(value: unknown): value is NoteTargetType {
  return value === "exercise" || value === "method" || value === "section";
}

export async function saveFavorite(favorite: Favorite): Promise<void> {
  if (isTauri) {
    await invoke<void>("save_favorite", { favorite });
    return;
  }
  if (!isNoteTargetType(favorite.targetType) || !favorite.targetId.trim()) {
    throw new Error("Élément introuvable.");
  }
  const store = readStore();
  const createdAt = favorite.createdAt.trim() || new Date().toISOString();
  const next: Favorite = { ...favorite, createdAt };
  const index = store.favorites.findIndex(
    (f) => f.targetType === favorite.targetType && f.targetId === favorite.targetId,
  );
  if (index >= 0) store.favorites[index] = next;
  else store.favorites.push(next);
  writeStore(store);
}

export async function deleteFavorite(targetType: NoteTargetType, targetId: string): Promise<void> {
  if (isTauri) {
    await invoke<void>("delete_favorite", { targetType, targetId });
    return;
  }
  const store = readStore();
  store.favorites = store.favorites.filter(
    (f) => !(f.targetType === targetType && f.targetId === targetId),
  );
  writeStore(store);
}

export async function saveNote(note: Note): Promise<void> {
  if (isTauri) {
    await invoke<void>("save_note", { note });
    return;
  }
  if (!isNoteTargetType(note.targetType) || !note.targetId.trim()) {
    throw new Error("Élément introuvable.");
  }
  const text = note.text.trim();
  if (!text) throw new Error("La note est vide.");
  if (Array.from(text).length > NOTE_MAX_LENGTH) {
    throw new Error("La note est trop longue (10 000 caractères maximum).");
  }
  const store = readStore();
  const updatedAt = note.updatedAt.trim() || new Date().toISOString();
  const next: Note = { ...note, text, updatedAt };
  const index = store.notes.findIndex(
    (n) => n.targetType === note.targetType && n.targetId === note.targetId,
  );
  if (index >= 0) store.notes[index] = next;
  else store.notes.push(next);
  writeStore(store);
}

export async function deleteNote(targetType: NoteTargetType, targetId: string): Promise<void> {
  if (isTauri) {
    await invoke<void>("delete_note", { targetType, targetId });
    return;
  }
  const store = readStore();
  store.notes = store.notes.filter((n) => !(n.targetType === targetType && n.targetId === targetId));
  writeStore(store);
}

export async function saveSetting(key: string, value: string): Promise<void> {
  if (isTauri) {
    await invoke<void>("save_setting", { key, value });
    return;
  }
  const store = readStore();
  store.settings[key] = value;
  writeStore(store);
}

export async function resetProgress(): Promise<Bootstrap> {
  if (isTauri) return invoke<Bootstrap>("reset_progress");
  const store = readStore();
  store.attempts = [];
  store.sessions = [];
  store.reviews = [];
  store.favorites = [];
  store.notes = [];
  writeStore(store);
  return localBootstrap(store);
}

export async function resetAll(): Promise<Bootstrap> {
  if (isTauri) return invoke<Bootstrap>("reset_all");
  writeStore(emptyStore());
  return localBootstrap(emptyStore());
}

export async function importBackup(payload: BackupPayload): Promise<Bootstrap> {
  if (isTauri) return invoke<Bootstrap>("import_backup", { payload });
  const store = readStore();
  store.attempts = payload.attempts ?? [];
  store.sessions = payload.sessions ?? [];
  store.reviews = payload.reviews ?? [];
  store.favorites = payload.favorites ?? [];
  store.notes = payload.notes ?? [];
  store.settings = payload.settings ?? {};
  writeStore(store);
  return localBootstrap(store);
}

export async function gradeAnswer(exercise: Exercise, userAnswer: string): Promise<GradeResult> {
  if (isTauri) {
    try {
      const result = await invoke<GradeResult>("grade_answer", {
        spec: JSON.stringify(exercise.answer),
        userAnswer,
      });
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { correct: false, message: `La correction a échoué : ${message}` };
    }
  }
  return gradeLocal(exercise.answer, userAnswer);
}

export { newId };
