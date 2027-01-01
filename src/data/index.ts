import type { Chapter, Exam, Exercise, Level } from "./types";
import { catalog } from "./runtime/catalog";
import { cahierExerciseMap, asRunnerExercise } from "./cahier";

export const levels: Level[] = catalog.levels;

export const levelMap: Record<string, Level> = Object.fromEntries(levels.map((l) => [l.id, l]));

export const chapterMap: Record<string, Chapter> = {};
export const exerciseMap: Record<string, Exercise> = {};
export const exerciseChapter: Record<string, Chapter> = {};

for (const level of levels) {
  for (const chapter of level.chapters) {
    chapterMap[chapter.id] = chapter;
    for (const ex of chapter.exercises) {
      exerciseMap[ex.id] = ex;
      exerciseChapter[ex.id] = chapter;
    }
  }
}

// Les exercices du cahier par sous-partie rejoignent le dictionnaire du runner
// (correction, révisions espacées, statistiques) sans modifier les chapitres :
// `asRunnerExercise` renvoie le même objet, sans recopie.
for (const id in cahierExerciseMap) {
  const ex = cahierExerciseMap[id];
  exerciseMap[id] = asRunnerExercise(ex);
  const chapter = chapterMap[ex.chapterId];
  if (chapter) exerciseChapter[id] = chapter;
}

export const allExercises: Exercise[] = Object.values(exerciseMap);

export const exams: Exam[] = catalog.exams;
// Les DS historiques (chapitres fusionnés ou renommés) restent résolubles par
// leur ancien identifiant pour les copies déjà enregistrées.
export const legacyExams: Record<string, Exam> = catalog.legacyExams;
export const examMap: Record<string, Exam> = Object.fromEntries(
  [...exams, ...Object.values(legacyExams)].map((e) => [e.id, e]),
);

/** Devoir type LLG / Henry-IV rattaché à un chapitre (sujet embarqué, 5 par chapitre). */
export function isChapterPaper(exam: Exam): boolean {
  return (
    exam.kind === "grand" &&
    typeof exam.chapterId === "string" &&
    exam.chapterId.length > 0 &&
    Array.isArray(exam.paper) &&
    exam.paper.length > 0
  );
}

/** Épreuves transversales d'un niveau (DS blancs, épreuves anticipées, concours, grands devoirs). */
export function examsForLevel(levelId: string): Exam[] {
  return exams.filter((e) => e.levelId === levelId && e.kind !== "ds" && !isChapterPaper(e));
}

/** Toutes les épreuves rattachées à un chapitre : ses DS express puis ses devoirs LLG / Henry-IV. */
export function examsForChapter(chapterId: string): Exam[] {
  return exams.filter((e) => e.chapterId === chapterId);
}

/** Devoirs type LLG / Henry-IV d'un chapitre, dans l'ordre des numéros. */
export function papersForChapter(chapterId: string): Exam[] {
  return exams.filter((e) => e.chapterId === chapterId && isChapterPaper(e));
}

export function totalExercises(level: Level): number {
  return level.chapters.reduce((sum, c) => sum + c.exercises.length, 0);
}

export function totalPoints(exam: Exam): number {
  if (exam.paper && exam.paper.length > 0) {
    return exam.paper.reduce((sum, part) => sum + part.questions.reduce((s, q) => s + q.points, 0), 0);
  }
  return exam.questions.reduce((sum, q) => sum + q.points, 0);
}

/** Nombre d'exercices d'un examen (parties du sujet embarqué ou références). */
export function examPartCount(exam: Exam): number {
  return exam.paper && exam.paper.length > 0 ? exam.paper.length : exam.questions.length;
}

/** Nombre de questions gradables d'un examen. */
export function examQuestionCount(exam: Exam): number {
  if (exam.paper && exam.paper.length > 0) {
    return exam.paper.reduce((sum, part) => sum + part.questions.length, 0);
  }
  return exam.questions.length;
}

export { cahierExerciseMap, asRunnerExercise } from "./cahier";
export * from "./types";
