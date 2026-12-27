import type {
  AnswerSpec,
  CourseSectionKind,
  Difficulty,
  Exercise,
  ExerciseType,
  LevelId,
} from "../types";

/**
 * Cahier d'entraînement par sous-partie : pour chaque sous-partie du cours
 * (notion), 20 exercices classés par difficulté croissante (4 de difficulté 1,
 * 4 de difficulté 2, 4 de difficulté 3, 4 de difficulté 4, 2 de difficulté 5
 * et 2 de difficulté 6, soit 4/4/4/4/2/2). Les corrigés détaillés sont
 * stockés à part et consultables dans l'onglet « Corrigés ».
 */
export interface CahierExerciseInput {
  title: string;
  prompt: string;
  type: ExerciseType;
  options?: string[];
  answer: AnswerSpec;
  difficulty: Difficulty;
}

export interface CahierExercise extends CahierExerciseInput {
  id: string;
  chapterId: string;
  levelId: LevelId;
  partId: string;
  subpartId: string;
  /** Numéro dans la sous-partie (1 à 20). */
  n: number;
  /** Corrigé détaillé (à consulter après avoir cherché). */
  solution: string;
}

export interface CahierSubpart {
  id: string;
  title: string;
  chapterId: string;
  partId: string;
  partTitle: string;
  exercises: CahierExercise[];
}

export interface CahierPart {
  /** Index de la section correspondante dans chapter.course. */
  index: number;
  id: string;
  title: string;
  kind: CourseSectionKind;
  subparts: CahierSubpart[];
}

export interface CahierChapter {
  chapterId: string;
  levelId: LevelId;
  title: string;
  parts: CahierPart[];
}

/** Convertit un exercice du cahier au format attendu par le runner. */
export function asRunnerExercise(ex: CahierExercise): Exercise {
  return {
    id: ex.id,
    chapterId: ex.chapterId,
    levelId: ex.levelId,
    title: ex.title,
    prompt: ex.prompt,
    type: ex.type,
    options: ex.options,
    answer: ex.answer,
    solution: ex.solution,
    difficulty: ex.difficulty,
    points: ex.difficulty,
    source: "Cahier par sous-partie",
    // (les points suivent le niveau de difficulté : 1 à 6)
  };
}
