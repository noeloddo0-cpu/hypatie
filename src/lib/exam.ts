import type { AnswerSpec, Exam, ExamPart, ExamQuestion, ExamSubQuestion, Exercise, ExerciseType } from "../data/types";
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
  /** Sujet embarqué : exercice (partie) auquel appartient la question. */
  part?: ExamPart;
  partIndex?: number;
  partCount?: number;
  /** Libellé de la question dans son exercice (ex. "2. b)"). */
  label?: string;
  /** Rang de la question dans son exercice (0-based) et nombre de questions. */
  indexInPart?: number;
  questionsInPart?: number;
}

/** Exercice résolu d'un sujet embarqué : énoncé commun et questions gradables. */
export interface ResolvedPart {
  part: ExamPart;
  index: number;
  items: ResolvedQuestion[];
  points: number;
  /** Rang de la première question dans la liste plate `resolveQuestions`. */
  firstQuestionIndex: number;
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

export function hasPaper(exam: Exam): boolean {
  return Array.isArray(exam.paper) && exam.paper.length > 0;
}

/** Type de réponse déduit de la spécification de correction. */
export function answerType(answer: AnswerSpec): ExerciseType {
  return answer.type;
}

function paperExerciseId(examId: string, partId: string, questionId: string): string {
  return `${examId}#${partId}.${questionId}`;
}

function paperExercise(exam: Exam, part: ExamPart, sub: ExamSubQuestion): Exercise {
  const type = sub.type ?? answerType(sub.answer);
  const shortLabel = sub.label.trim().replace(/[.)]+$/, "");
  return {
    id: paperExerciseId(exam.id, part.id, sub.id),
    chapterId: exam.chapterId ?? "",
    levelId: exam.levelId,
    title: `${part.title} · ${shortLabel}`,
    prompt: sub.prompt,
    type,
    options: sub.options,
    answer: sub.answer,
    solution: sub.solution ?? "",
    difficulty: 4,
    skills: sub.skills,
    source: "Sujet original — type LLG / Henry-IV",
  };
}

/**
 * Exercices d'un sujet embarqué, regroupés avec leurs questions gradables.
 * Renvoie un tableau vide pour les examens classiques (références d'exercices).
 */
export function resolveParts(exam: Exam): ResolvedPart[] {
  if (!hasPaper(exam)) return [];
  const out: ResolvedPart[] = [];
  let firstQuestionIndex = 0;
  exam.paper!.forEach((part, index) => {
    const items: ResolvedQuestion[] = part.questions.map((sub, subIndex) => {
      const exercise = paperExercise(exam, part, sub);
      return {
        question: { exerciseId: exercise.id, points: sub.points },
        exercise,
        part,
        partIndex: index,
        partCount: exam.paper!.length,
        label: sub.label,
        indexInPart: subIndex,
        questionsInPart: part.questions.length,
      };
    });
    out.push({
      part,
      index,
      items,
      points: items.reduce((sum, item) => sum + item.question.points, 0),
      firstQuestionIndex,
    });
    firstQuestionIndex += items.length;
  });
  return out;
}

/**
 * Questions gradables d'un examen, dans l'ordre :
 * - sujet embarqué : une entrée par question (identifiant `${exam.id}#${part}.${question}`) ;
 * - examen classique : une entrée par exercice du parcours (références orphelines ignorées).
 */
export function resolveQuestions(exam: Exam): ResolvedQuestion[] {
  if (hasPaper(exam)) {
    return resolveParts(exam).flatMap((resolved) => resolved.items);
  }
  const out: ResolvedQuestion[] = [];
  for (const question of exam.questions) {
    const exercise = exerciseMap[question.exerciseId];
    if (exercise) out.push({ question, exercise });
  }
  return out;
}

/** Libellé de la page en cours dans une copie : exercice (sujet) ou question (DS). */
export function examProgressLabel(exam: Exam, currentIndex: number): string {
  if (hasPaper(exam)) {
    const total = exam.paper!.length;
    return `Exercice ${Math.min(currentIndex + 1, total)} sur ${total}`;
  }
  const total = exam.questions.length;
  return `Question ${Math.min(currentIndex + 1, total)} sur ${total}`;
}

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
