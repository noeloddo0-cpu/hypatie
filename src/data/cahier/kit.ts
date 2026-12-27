import type { Difficulty } from "../types";
import type { CahierExerciseInput } from "./types";

/**
 * Constructeurs compacts pour les exercices du cahier d'entraînement.
 * Chaque fonction renvoie un exercice sans identifiant : les ids sont
 * attribués automatiquement à partir du chapitre, de la partie, de la
 * sous-partie et du rang (1 à 20).
 */

function build(
  difficulty: Difficulty,
  title: string,
  prompt: string,
  type: CahierExerciseInput["type"],
  answer: CahierExerciseInput["answer"],
  options?: string[],
): CahierExerciseInput {
  return options
    ? { title, prompt, type, options, answer, difficulty }
    : { title, prompt, type, answer, difficulty };
}

/** QCM à une seule bonne réponse : `correct` est l'indice (0 = A, 1 = B, 2 = C, 3 = D). */
export function qcm(
  difficulty: Difficulty,
  title: string,
  prompt: string,
  options: [string, string, string, string],
  correct: number,
): CahierExerciseInput {
  return build(difficulty, title, prompt, "qcm", { type: "qcm", correct: [correct] }, options);
}

/** QCM à choix multiples : `correct` contient les indices des bonnes réponses. */
export function multi(
  difficulty: Difficulty,
  title: string,
  prompt: string,
  options: [string, string, string, string],
  correct: number[],
): CahierExerciseInput {
  return build(difficulty, title, prompt, "multi", { type: "multi", correct: [...correct].sort((a, b) => a - b) }, options);
}

/** Réponse numérique. `tolerance` est facultative (sinon la tolérance par défaut du correcteur s'applique). */
export function num(
  difficulty: Difficulty,
  title: string,
  prompt: string,
  value: number,
  tolerance?: number,
): CahierExerciseInput {
  return build(
    difficulty,
    title,
    prompt,
    "numeric",
    tolerance === undefined ? { type: "numeric", value } : { type: "numeric", value, tolerance },
  );
}

/** Expression algébrique attendue, écrite pour le correcteur (ex. « 2*x+1 », « sqrt(2) », « 1/(x+1) »). */
export function expr(
  difficulty: Difficulty,
  title: string,
  prompt: string,
  expected: string,
  variable = "x",
): CahierExerciseInput {
  return build(difficulty, title, prompt, "expression", { type: "expression", expected, variable });
}

/** Réponse courte : liste de formulations acceptées (comparées sans casse ni accents par le correcteur). */
export function short(
  difficulty: Difficulty,
  title: string,
  prompt: string,
  accepted: string[],
): CahierExerciseInput {
  return build(difficulty, title, prompt, "short", { type: "short", accepted });
}
