export type LevelId = "seconde" | "premiere" | "terminale" | "expertes";

export type Theme =
  | "Algèbre"
  | "Analyse"
  | "Géométrie"
  | "Probabilités"
  | "Algorithmique"
  | "Transversal";

/** Six niveaux : 4 exercices de difficulté 1 à 4, puis 2 de difficulté 5 et 2 de difficulté 6 par sous-partie. */
export type Difficulty = 1 | 2 | 3 | 4 | 5 | 6;

export type ExerciseType = "qcm" | "multi" | "numeric" | "expression" | "short";

export type AnswerSpec =
  | { type: "qcm"; correct: number[] }
  | { type: "multi"; correct: number[] }
  | { type: "numeric"; value: number; tolerance?: number }
  | { type: "expression"; expected: string; variable?: string }
  | { type: "short"; accepted: string[] };

/**
 * Nature d'une section de cours :
 * - `cours` : le cours complet (définitions, propriétés, démonstrations, exemples) ;
 * - `approfondissement` : les compléments « niveau grands lycées » (LLG, Henri-IV) ;
 * - `formulaire` : l'essentiel à connaître par cœur.
 */
export type CourseSectionKind = "cours" | "approfondissement" | "formulaire";

export interface CourseSection {
  title: string;
  body: string;
  kind?: CourseSectionKind;
}

export interface MethodCard {
  title: string;
  body: string;
}

/** Cours complet d'un chapitre : sections, méthodes types et objectifs. */
export interface CoursePack {
  objectives?: string[];
  sections: CourseSection[];
  methods: MethodCard[];
}

export interface ExerciseInput {
  /**
   * Identifiant stable optionnel. Lorsqu'il est fourni (réorganisation, banques
   * existantes), `makeChapter` et `extendChapter` le conservent tel quel au lieu
   * de renuméroter l'exercice.
   */
  id?: string;
  title: string;
  prompt: string;
  type: ExerciseType;
  options?: string[];
  answer: AnswerSpec;
  hint?: string;
  solution: string;
  difficulty: Difficulty;
  skills?: string[];
  points?: number;
  source?: string;
}

export interface Exercise extends ExerciseInput {
  id: string;
  chapterId: string;
  levelId: LevelId;
}

export interface ChapterInput {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  theme: Theme;
  trimester: 1 | 2 | 3;
  description: string;
  objectives: string[];
  course: CourseSection[];
  methods?: MethodCard[];
  exercises: ExerciseInput[];
}

export interface Chapter extends Omit<ChapterInput, "exercises"> {
  levelId: LevelId;
  exercises: Exercise[];
}

export type ExamKind = "ds" | "blanc" | "anticipe" | "concours" | "grand";

export interface ExamQuestion {
  exerciseId: string;
  points: number;
}

/**
 * Question d'un sujet d'examen embarqué (devoirs type LLG / Henry-IV) :
 * chaque question est corrigée et notée indépendamment.
 */
export interface ExamSubQuestion {
  /** Identifiant stable de la question dans son exercice (ex. "1", "2b"). */
  id: string;
  /** Libellé affiché (ex. "1.", "2. b)"). */
  label: string;
  /** Énoncé de la question (markdown allégé + LaTeX). */
  prompt: string;
  type?: ExerciseType;
  options?: string[];
  answer: AnswerSpec;
  points: number;
  /**
   * Corrigé rédigé et détaillé. Présent dans les sources ; sorti du catalogue
   * à la compilation et chargé à la demande (un fichier JSON par épreuve).
   */
  solution?: string;
  skills?: string[];
}

/** Exercice d'un sujet embarqué : un énoncé commun et des questions gradables. */
export interface ExamPart {
  id: string;
  title: string;
  /** Énoncé commun à toutes les questions de l'exercice. */
  statement: string;
  questions: ExamSubQuestion[];
}

export interface Exam {
  id: string;
  levelId: LevelId;
  chapterId?: string;
  title: string;
  kind: ExamKind;
  durationMin: number;
  description: string;
  /** Exercices référencés dans le parcours (DS, DS blancs, concours). */
  questions: ExamQuestion[];
  /**
   * Sujet embarqué : exercices à énoncé commun et questions gradables.
   * Lorsqu'il est présent, il remplace `questions` (laissé vide).
   */
  paper?: ExamPart[];
  /** Politique de calculatrice affichée dans le briefing. */
  calculator?: "none" | "allowed";
  tags?: string[];
}

export interface Level {
  id: LevelId;
  name: string;
  shortName: string;
  year: string;
  program: string;
  tagline: string;
  description: string;
  accent: string;
  chapters: Chapter[];
}

export function makeChapter(levelId: LevelId, input: ChapterInput): Chapter {
  return {
    ...input,
    levelId,
    exercises: input.exercises.map((ex, index) => ({
      ...ex,
      id: ex.id ?? `${input.id}-ex${index + 1}`,
      chapterId: input.id,
      levelId,
    })),
  };
}

/**
 * Ajoute une série d'exercices à la suite de ceux d'un chapitre déjà construit.
 * Les identifiants existants sont conservés ; un exercice ajouté sans `id`
 * reçoit le numéro suivant (`<chapitre>-ex<index+1>`), ce qui reste cohérent
 * avec les références utilisées par les DS.
 */
export function extendChapter(chapter: Chapter, extra: ExerciseInput[]): Chapter {
  if (!extra.length) return chapter;
  const inputs: ExerciseInput[] = [
    ...chapter.exercises.map(({ id, chapterId: _c, levelId: _l, ...rest }) => ({ ...rest, id })),
    ...extra,
  ];
  return makeChapter(chapter.levelId, { ...chapter, exercises: inputs });
}

/**
 * Remplace le cours et les méthodes d'un chapitre par le cours complet
 * (niveau grands lycées) lorsqu'il existe. Les exercices et les DS ne changent pas.
 */
export function enrichChapter(chapter: Chapter, pack?: CoursePack): Chapter {
  if (!pack) return chapter;
  return {
    ...chapter,
    objectives: pack.objectives && pack.objectives.length > 0 ? pack.objectives : chapter.objectives,
    course: pack.sections,
    methods: pack.methods,
  };
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  1: "Débutant",
  2: "Application directe",
  3: "Intermédiaire",
  4: "Difficile",
  5: "Très difficile",
  6: "Synthèse type bac",
};

export const EXERCISE_TYPE_LABEL: Record<ExerciseType, string> = {
  qcm: "QCM",
  multi: "Choix multiples",
  numeric: "Réponse numérique",
  expression: "Expression algébrique",
  short: "Réponse courte",
};

export const EXAM_KIND_LABEL: Record<ExamKind, string> = {
  ds: "DS de chapitre",
  blanc: "DS blanc",
  anticipe: "Épreuve anticipée",
  concours: "Concours blanc",
  grand: "Devoir type LLG / Henry-IV",
};
