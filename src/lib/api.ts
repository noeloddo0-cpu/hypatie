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

export interface Bootstrap {
  profile: Profile | null;
  attempts: Attempt[];
  sessions: ExamSession[];
  reviews: ReviewItem[];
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

interface LocalProfile extends Profile {
  pinDigest: string;
}

interface LocalStore {
  profile: LocalProfile | null;
  attempts: Attempt[];
  sessions: ExamSession[];
  reviews: ReviewItem[];
  settings: Record<string, string>;
}

function emptyStore(): LocalStore {
  return { profile: null, attempts: [], sessions: [], reviews: [], settings: {} };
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

/** Empreinte de démonstration (FNV-1a) : le mode navigateur n'est qu'un aperçu. */
function digestPin(pin: string): string {
  let hash = 0x811c9dc5;
  const input = `hypatie::${pin}`;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function newId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function publicProfile(profile: LocalProfile | null): Profile | null {
  if (!profile) return null;
  return { id: profile.id, name: profile.name, createdAt: profile.createdAt };
}

function localBootstrap(store: LocalStore): Bootstrap {
  return {
    profile: publicProfile(store.profile),
    attempts: store.attempts,
    sessions: store.sessions,
    reviews: store.reviews,
    settings: store.settings,
  };
}

function validatePinFormat(pin: string): void {
  if (!/^\d{4,12}$/.test(pin)) {
    throw new Error("Le code doit contenir entre 4 et 12 chiffres.");
  }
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

export async function createProfile(name: string, pin: string): Promise<Bootstrap> {
  const cleanName = name.trim();
  if (!cleanName) throw new Error("Indique ton prénom ou un pseudo.");
  if (cleanName.length > 40) throw new Error("Le nom est trop long (40 caractères maximum).");
  validatePinFormat(pin);
  if (isTauri) return invoke<Bootstrap>("create_profile", { name: cleanName, pin });
  const store = readStore();
  store.profile = {
    id: 1,
    name: cleanName,
    createdAt: new Date().toISOString(),
    pinDigest: digestPin(pin),
  };
  writeStore(store);
  return localBootstrap(store);
}

export async function verifyPin(pin: string): Promise<boolean> {
  if (isTauri) return invoke<boolean>("verify_pin", { pin });
  const store = readStore();
  if (!store.profile) return false;
  return store.profile.pinDigest === digestPin(pin);
}

export async function changePin(currentPin: string, newPin: string): Promise<void> {
  validatePinFormat(newPin);
  if (isTauri) {
    await invoke<void>("change_pin", { currentPin, newPin });
    return;
  }
  const store = readStore();
  if (!store.profile) throw new Error("Aucun profil.");
  if (store.profile.pinDigest !== digestPin(currentPin)) throw new Error("Code actuel incorrect.");
  store.profile.pinDigest = digestPin(newPin);
  writeStore(store);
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
