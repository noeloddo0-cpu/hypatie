import type { Exam, ExamQuestion, Exercise } from "../data/types";
import { exerciseMap, totalPoints } from "../data";
import { newId, type ExamSession } from "./api";

export interface ExamResultEntry {
  correct: boolean;
  message?: string;
}

export interface ExamAnswerSheet {
  answers: Record<string, string>;
  results: Record<string, ExamResultEntry>;
}

export interface ResolvedQuestion {
  question: ExamQuestion;
  exercise: Exercise;
}

/** Lit la copie JSON d'une session d'examen sans jamais lever d'erreur. */
export function parseAnswerSheet(raw: string | null | undefined): ExamAnswerSheet {
  if (!raw) return { answers: {}, results: {} };
  try {
    const parsed = JSON.parse(raw) as Partial<ExamAnswerSheet>;
    const answers: Record<string, string> = {};
    if (parsed.answers && typeof parsed.answers === "object") {
      for (const [key, value] of Object.entries(parsed.answers)) {
        if (typeof value === "string") answers[key] = value;
      }
    }
    const results: Record<string, ExamResultEntry> = {};
    if (parsed.results && typeof parsed.results === "object") {
      for (const [key, value] of Object.entries(parsed.results)) {
        if (value && typeof value === "object" && typeof (value as ExamResultEntry).correct === "boolean") {
          results[key] = {
            correct: (value as ExamResultEntry).correct,
            message: typeof (value as ExamResultEntry).message === "string" ? (value as ExamResultEntry).message : undefined,
          };
        }
      }
    }
    return { answers, results };
  } catch {
    return { answers: {}, results: {} };
  }
}

/** Exercices d'un examen, dans l'ordre, en ignorant les références orphelines. */
export function resolveQuestions(exam: Exam): ResolvedQuestion[] {
  const out: ResolvedQuestion[] = [];
  for (const question of exam.questions) {
    const exercise = exerciseMap[question.exerciseId];
    if (exercise) out.push({ question, exercise });
  }
  return out;
}

/** Nouvelle copie vierge : le chronomètre démarre à l'instant de création. */
export function createExamSession(exam: Exam): ExamSession {
  return {
    id: newId(),
    examId: exam.id,
    levelId: exam.levelId,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    remainingSec: exam.durationMin * 60,
    status: "in_progress",
    answersJson: JSON.stringify({ answers: {}, results: {} } satisfies ExamAnswerSheet),
    score: 0,
    maxScore: totalPoints(exam),
    currentIndex: 0,
  };
}

export function scoreTo20(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  return Math.round(((score / maxScore) * 20 + Number.EPSILON) * 100) / 100;
}

export interface ExamMention {
  label: string;
  tone: "good" | "pine" | "ochre" | "terra" | "bad";
  sentence: string;
}

export function examMention(percent: number): ExamMention {
  if (percent >= 80) return { label: "Excellent", tone: "good", sentence: "Niveau très solide : tu maîtrises l'épreuve." };
  if (percent >= 65) return { label: "Très bien", tone: "pine", sentence: "Bonne copie : quelques détails à soigner pour viser le sans-faute." };
  if (percent >= 50) return { label: "Bien", tone: "ochre", sentence: "Les bases sont là ; reprends les questions manquées et les méthodes associées." };
  if (percent >= 35) return { label: "Assez bien", tone: "terra", sentence: "Le début est encourageant : refais les exercices du chapitre avant une nouvelle tentative." };
  return { label: "À retravailler", tone: "bad", sentence: "Relis le cours et les méthodes, puis recommence l'épreuve : chaque tentative fait progresser." };
}

/** Temps effectivement passé sur la copie, en secondes. */
export function examElapsedSec(exam: Exam, session: ExamSession): number {
  const total = exam.durationMin * 60;
  if (session.status === "in_progress") return Math.max(0, total - session.remainingSec);
  const remaining = Math.max(0, Math.min(total, session.remainingSec));
  return Math.max(0, total - remaining);
}
