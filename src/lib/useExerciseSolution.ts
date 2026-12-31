import { useEffect, useState } from "react";
import type { Exercise } from "../data/types";
import { cahierExerciseMap } from "../data/cahier";
import { loadChapterSolutions, loadedChapterSolutions, loadedSolutionFor } from "../data/cahier/solutions";

export interface ExerciseSolutionState {
  text: string;
  loading: boolean;
  error: boolean;
}

function resolve(exercise: Exercise | undefined): ExerciseSolutionState {
  if (!exercise) return { text: "", loading: false, error: true };
  if (exercise.solution) return { text: exercise.solution, loading: false, error: false };
  const cahier = cahierExerciseMap[exercise.id];
  if (!cahier) return { text: "", loading: false, error: true };
  const loaded = loadedChapterSolutions(cahier.chapterId);
  if (loaded) {
    return { text: loadedSolutionFor(cahier) ?? "", loading: false, error: !loadedSolutionFor(cahier) };
  }
  return { text: "", loading: true, error: false };
}

/**
 * Corrigé d'un exercice : immédiat pour les exercices du parcours, chargé à la
 * demande (une fois par chapitre) pour les exercices du cahier.
 */
export function useExerciseSolution(exercise: Exercise | undefined): ExerciseSolutionState {
  const [state, setState] = useState<ExerciseSolutionState>(() => resolve(exercise));
  const exerciseId = exercise?.id;
  const inlineSolution = exercise?.solution ?? "";

  useEffect(() => {
    let active = true;
    const next = resolve(exercise);
    setState(next);
    if (!next.loading || !exerciseId) return;
    const cahier = cahierExerciseMap[exerciseId];
    if (!cahier) return;
    loadChapterSolutions(cahier.chapterId).then(
      () => {
        if (active) setState(resolve(exercise));
      },
      () => {
        if (active) setState({ text: "", loading: false, error: true });
      },
    );
    return () => {
      active = false;
    };
    // `exercise` est stable pour un identifiant donné dans les dictionnaires de données.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseId, inlineSolution]);

  return state;
}
