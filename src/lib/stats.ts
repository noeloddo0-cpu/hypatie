import type { Chapter, Exercise, Level } from "../data/types";
import { examIdGroup } from "../data/exams";
import type { Attempt, ExamSession, ReviewItem } from "./api";

export interface ExerciseProgress {
  attempts: number;
  correct: number;
  last?: Attempt;
  mastered: boolean;
  lastCorrectAt?: string;
}

export interface ChapterStats {
  total: number;
  attempted: number;
  mastered: number;
  percent: number;
  accuracy: number;
  attempts: number;
  correct: number;
}

export interface LevelStats extends ChapterStats {
  chaptersStarted: number;
  chaptersDone: number;
  chapterCount: number;
}

/** Synthèse des tentatives par exercice (la plus récente fait foi pour « maîtrisé »). */
export function progressMap(attempts: Attempt[]): Map<string, ExerciseProgress> {
  const map = new Map<string, ExerciseProgress>();
  for (const a of attempts) {
    let p = map.get(a.exerciseId);
    if (!p) {
      p = { attempts: 0, correct: 0, mastered: false };
      map.set(a.exerciseId, p);
    }
    p.attempts += 1;
    if (a.correct) {
      p.correct += 1;
      if (!p.lastCorrectAt || a.createdAt > p.lastCorrectAt) p.lastCorrectAt = a.createdAt;
    }
    if (!p.last || a.createdAt >= p.last.createdAt) {
      p.last = a;
      p.mastered = a.correct;
    }
  }
  return map;
}

export function isMastered(progress: Map<string, ExerciseProgress>, exerciseId: string): boolean {
  return progress.get(exerciseId)?.mastered === true;
}

export function chapterStats(chapter: Chapter, progress: Map<string, ExerciseProgress>): ChapterStats {
  let attempted = 0;
  let mastered = 0;
  let attempts = 0;
  let correct = 0;
  for (const ex of chapter.exercises) {
    const p = progress.get(ex.id);
    if (p) {
      attempted += 1;
      attempts += p.attempts;
      correct += p.correct;
      if (p.mastered) mastered += 1;
    }
  }
  const total = chapter.exercises.length;
  return {
    total,
    attempted,
    mastered,
    percent: total ? Math.round((mastered / total) * 100) : 0,
    accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
    attempts,
    correct,
  };
}

export function levelStats(level: Level, progress: Map<string, ExerciseProgress>): LevelStats {
  let total = 0;
  let attempted = 0;
  let mastered = 0;
  let attempts = 0;
  let correct = 0;
  let chaptersStarted = 0;
  let chaptersDone = 0;
  for (const chapter of level.chapters) {
    const s = chapterStats(chapter, progress);
    total += s.total;
    attempted += s.attempted;
    mastered += s.mastered;
    attempts += s.attempts;
    correct += s.correct;
    if (s.attempted > 0) chaptersStarted += 1;
    if (s.total > 0 && s.mastered === s.total) chaptersDone += 1;
  }
  return {
    total,
    attempted,
    mastered,
    percent: total ? Math.round((mastered / total) * 100) : 0,
    accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
    attempts,
    correct,
    chaptersStarted,
    chaptersDone,
    chapterCount: level.chapters.length,
  };
}

export interface OverallStats {
  attempts: number;
  correct: number;
  accuracy: number;
  exercisesSeen: number;
  exercisesMastered: number;
  timeSec: number;
}

export function overallStats(attempts: Attempt[], progress: Map<string, ExerciseProgress>): OverallStats {
  let correct = 0;
  let timeSec = 0;
  let mastered = 0;
  for (const a of attempts) {
    if (a.correct) correct += 1;
    timeSec += a.durationSec;
  }
  for (const p of progress.values()) if (p.mastered) mastered += 1;
  return {
    attempts: attempts.length,
    correct,
    accuracy: attempts.length ? Math.round((correct / attempts.length) * 100) : 0,
    exercisesSeen: progress.size,
    exercisesMastered: mastered,
    timeSec,
  };
}

export function dayKey(input: Date | string): string {
  const d = typeof input === "string" ? new Date(input) : input;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function shiftDay(date: Date, delta: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + delta);
  return d;
}

/** Jours consécutifs avec au moins une tentative, à partir d'aujourd'hui (ou d'hier). */
export function dayStreak(attempts: Attempt[], now: Date = new Date()): number {
  const days = new Set(attempts.map((a) => dayKey(a.createdAt)));
  let cursor = new Date(now);
  if (!days.has(dayKey(cursor))) {
    cursor = shiftDay(cursor, -1);
    if (!days.has(dayKey(cursor))) return 0;
  }
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
  }
  return streak;
}

export interface DayActivity {
  key: string;
  label: string;
  dayNumber: number;
  count: number;
  correct: number;
  isToday: boolean;
  isFuture: boolean;
}

const WEEKDAY_SHORT = ["D", "L", "M", "M", "J", "V", "S"];

/** Activité des n derniers jours (aujourd'hui en dernier). */
export function lastNDays(attempts: Attempt[], n = 14, now: Date = new Date()): DayActivity[] {
  const byDay = new Map<string, { count: number; correct: number }>();
  for (const a of attempts) {
    const key = dayKey(a.createdAt);
    const entry = byDay.get(key) ?? { count: 0, correct: 0 };
    entry.count += 1;
    if (a.correct) entry.correct += 1;
    byDay.set(key, entry);
  }
  const out: DayActivity[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = shiftDay(now, -i);
    const key = dayKey(d);
    const entry = byDay.get(key) ?? { count: 0, correct: 0 };
    out.push({
      key,
      label: WEEKDAY_SHORT[d.getDay()],
      dayNumber: d.getDate(),
      count: entry.count,
      correct: entry.correct,
      isToday: i === 0,
      isFuture: false,
    });
  }
  return out;
}

export function isDue(review: ReviewItem, now: Date = new Date()): boolean {
  return new Date(review.dueAt).getTime() <= now.getTime();
}

export function dueReviews(reviews: ReviewItem[], now: Date = new Date()): ReviewItem[] {
  return reviews.filter((r) => isDue(r, now)).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}

export function upcomingReviews(reviews: ReviewItem[], now: Date = new Date()): ReviewItem[] {
  return reviews
    .filter((r) => !isDue(r, now))
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}

/** Exercices à revoir en priorité : ceux qui sont échus, les échecs d'abord. */
export function reviewQueue(reviews: ReviewItem[], now: Date = new Date()): string[] {
  return dueReviews(reviews, now)
    .slice()
    .sort((a, b) => Number(a.lastResult ?? true) - Number(b.lastResult ?? true))
    .map((r) => r.exerciseId);
}

export function formatRelativeDay(iso: string, now: Date = new Date()): string {
  const target = new Date(iso);
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime();
  const diff = Math.round((startTarget - startToday) / 86_400_000);
  if (diff < 0) return `en retard de ${Math.abs(diff)} j`;
  if (diff === 0) return "aujourd'hui";
  if (diff === 1) return "demain";
  if (diff < 7) return `dans ${diff} jours`;
  if (diff < 30) return `dans ${Math.round(diff / 7)} sem.`;
  return `dans ${Math.round(diff / 30)} mois`;
}

export function formatDateFr(input: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof input === "string" ? new Date(input) : input;
  return d.toLocaleDateString("fr-FR", options ?? { weekday: "long", day: "numeric", month: "long" });
}

export function formatShortDate(input: string | Date): string {
  const d = typeof input === "string" ? new Date(input) : input;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatMinutes(totalSeconds: number): string {
  const mins = Math.round(totalSeconds / 60);
  if (mins < 1) return "moins d'1 min";
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}

/**
 * Copies terminées d'un examen, y compris celles enregistrées sous un ancien
 * identifiant de DS désormais aliasé (chapitres fusionnés ou renommés).
 */
export function examSessionsFor(sessions: ExamSession[], examId: string): ExamSession[] {
  const ids = new Set(examIdGroup(examId));
  return sessions
    .filter((s) => ids.has(s.examId) && s.status === "finished")
    .sort((a, b) => (b.finishedAt ?? b.startedAt).localeCompare(a.finishedAt ?? a.startedAt));
}

export function inProgressSessions(sessions: ExamSession[]): ExamSession[] {
  return sessions
    .filter((s) => s.status === "in_progress")
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

export interface Suggestion {
  exercise: Exercise;
  chapter: Chapter;
  reason: string;
  kind: "review" | "continue" | "start";
}

/**
 * Prochaine étape conseillée : une révision échue, sinon poursuivre un chapitre
 * commencé, sinon commencer un chapitre dans l'ordre du parcours.
 */
export function suggestNext(
  levels: Level[],
  progress: Map<string, ExerciseProgress>,
  reviews: ReviewItem[],
  now: Date = new Date(),
): Suggestion | null {
  for (const r of dueReviews(reviews, now)) {
    for (const level of levels) {
      for (const chapter of level.chapters) {
        const ex = chapter.exercises.find((e) => e.id === r.exerciseId);
        if (ex) {
          return {
            exercise: ex,
            chapter,
            kind: "review",
            reason: r.lastResult === false ? "À revoir : cet exercice avait été manqué." : "Révision espacée : c'est le moment de le revoir.",
          };
        }
      }
    }
  }

  let fallback: Suggestion | null = null;
  for (const level of levels) {
    for (const chapter of level.chapters) {
      const next = chapter.exercises.find((e) => !progress.get(e.id)?.mastered);
      if (!next) continue;
      const started = chapter.exercises.some((e) => progress.has(e.id));
      const candidate: Suggestion = {
        exercise: next,
        chapter,
        kind: started ? "continue" : "start",
        reason: started ? "Reprends là où tu t'es arrêté." : "Un bon point de départ dans le parcours.",
      };
      if (started) return candidate;
      if (!fallback) fallback = candidate;
    }
  }
  return fallback;
}

/** Prochain exercice non maîtrisé d'une liste (pour les files d'entraînement). */
export function nextUnmastered(exercises: Exercise[], progress: Map<string, ExerciseProgress>): Exercise | null {
  return exercises.find((e) => !progress.get(e.id)?.mastered) ?? null;
}
