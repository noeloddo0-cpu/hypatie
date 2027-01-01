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

/**
 * Exercice du cahier, directement utilisable par le runner : il porte déjà les
 * champs `id`, `chapterId`, `levelId`, `points` et `source` d'un `Exercise`
 * (les dictionnaires du runner et du cahier partagent donc le même objet).
 */
export interface CahierExercise extends Exercise {
  partId: string;
  subpartId: string;
  /** Numéro dans la sous-partie (1 à 20). */
  n: number;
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

/**
 * Convertit un exercice du cahier au format attendu par le runner. Les deux
 * formats sont portés par le même objet (points = difficulté, 1 à 6) : aucune
 * recopie n'est nécessaire.
 */
export function asRunnerExercise(ex: CahierExercise): Exercise {
  return ex;
}
