import { chapterMap, examMap, exerciseMap } from "../data";
import type { Chapter, Exercise } from "../data/types";
import type { Attempt, ExamSession } from "./api";
import { parseAnswerSheet, resolveQuestions } from "./exam";

/** Exercice du parcours ou du cahier dont la dernière tentative est fausse. */
export interface ExerciseMistake {
  exercise: Exercise;
  chapter: Chapter | undefined;
  lastAttempt: Attempt;
  /** Nombre de tentatives fausses enregistrées pour cet exercice. */
  wrongCount: number;
  lastWrongAt: string;
}

/** Question d'un sujet de DS (format « copie ») ratée dans la dernière copie rendue. */
export interface DsMistake {
  sessionId: string;
  examId: string;
  examTitle: string;
  levelId: string;
  finishedAt: string;
  /** Exercice virtuel créé à la volée par `resolveQuestions` (corrigé et réponse inclus). */
  exercise: Exercise;
  partTitle: string;
  /** Énoncé commun de l'exercice (partie) du sujet embarqué, s'il existe. */
  statement: string;
  label: string;
  points: number;
  userAnswer: string;
  message?: string;
}

export interface MistakeSummary {
  /** Erreurs encore ouvertes, de la plus récente à la plus ancienne. */
  exerciseMistakes: ExerciseMistake[];
  /** Questions de DS ratées dans la dernière copie rendue de chaque épreuve. */
  dsMistakes: DsMistake[];
  /** Exercices déjà ratés puis réussis depuis (sortis du carnet). */
  resolvedCount: number;
}

/**
 * Dérive le carnet d'erreurs des données existantes, sans table dédiée :
 * - exercices : dernière tentative fausse (les révisions et les DS classiques
 *   enregistrent aussi leurs tentatives) ;
 * - DS : questions ratées de la dernière copie rendue pour chaque sujet
 *   embarqué (`paper`), dont les identifiants virtuels ne figurent pas dans
 *   le parcours et ne sont donc pas comptés deux fois.
 */
export function buildMistakeSummary(attempts: Attempt[], sessions: ExamSession[]): MistakeSummary {
  const sorted = [...attempts].sort(
    (a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id),
  );
  const byExercise = new Map<string, { last: Attempt; wrongCount: number; lastWrongAt: string }>();
  for (const attempt of sorted) {
    const entry = byExercise.get(attempt.exerciseId);
    if (!entry) {
      byExercise.set(attempt.exerciseId, {
        last: attempt,
        wrongCount: attempt.correct ? 0 : 1,
        lastWrongAt: attempt.correct ? "" : attempt.createdAt,
      });
    } else {
      entry.last = attempt;
      if (!attempt.correct) {
        entry.wrongCount += 1;
        entry.lastWrongAt = attempt.createdAt;
      }
    }
  }

  const exerciseMistakes: ExerciseMistake[] = [];
  let resolvedCount = 0;
  for (const [exerciseId, info] of byExercise) {
    const exercise = exerciseMap[exerciseId];
    if (!exercise) continue;
    if (!info.last.correct) {
      exerciseMistakes.push({
        exercise,
        chapter: chapterMap[exercise.chapterId],
        lastAttempt: info.last,
        wrongCount: Math.max(1, info.wrongCount),
        lastWrongAt: info.lastWrongAt || info.last.createdAt,
      });
    } else if (info.wrongCount > 0) {
      resolvedCount += 1;
    }
  }
  exerciseMistakes.sort((a, b) => b.lastWrongAt.localeCompare(a.lastWrongAt));

  // Dernière copie rendue par épreuve : une nouvelle tentative réussie efface
  // les erreurs de l'ancienne copie.
  const latestByExam = new Map<string, ExamSession>();
  for (const session of sessions) {
    if (session.status !== "finished") continue;
    if (!examMap[session.examId]) continue;
    const previous = latestByExam.get(session.examId);
    const time = session.finishedAt ?? session.startedAt;
    const previousTime = previous ? previous.finishedAt ?? previous.startedAt : "";
    if (!previous || time > previousTime) latestByExam.set(session.examId, session);
  }

  const orderedSessions = [...latestByExam.values()].sort((a, b) =>
    (b.finishedAt ?? b.startedAt).localeCompare(a.finishedAt ?? a.startedAt),
  );

  const dsMistakes: DsMistake[] = [];
  for (const session of orderedSessions) {
    const exam = examMap[session.examId];
    if (!exam) continue;
    const sheet = parseAnswerSheet(session.answersJson);
    const resolved = resolveQuestions(exam);
    for (const item of resolved) {
      const id = item.exercise.id;
      // DS classique : l'exercice existe dans le parcours et figure déjà dans les erreurs d'exercices.
      if (exerciseMap[id]) continue;
      const result = sheet.results[id];
      if (!result || result.correct) continue;
      const label = (item.label ?? "").trim();
      dsMistakes.push({
        sessionId: session.id,
        examId: exam.id,
        examTitle: exam.title,
        levelId: exam.levelId,
        finishedAt: session.finishedAt ?? session.startedAt,
        exercise: item.exercise,
        partTitle: item.part?.title ?? "",
        statement: item.part?.statement ?? "",
        label,
        points: item.question.points,
        userAnswer: sheet.answers[id] ?? "",
        message: result.message,
      });
    }
  }

  return { exerciseMistakes, dsMistakes, resolvedCount };
}

/** Identifiants des dix dernières erreurs d'exercices, prêtes à relancer dans le runner. */
export function latestMistakeIds(summary: MistakeSummary, count = 10): string[] {
  return summary.exerciseMistakes.slice(0, count).map((item) => item.exercise.id);
}
