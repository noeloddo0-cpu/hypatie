import { useEffect, useState } from "react";
import type { Exercise } from "../data/types";
import { cahierExerciseMap } from "../data/cahier";
import { loadChapterSolutions, loadedChapterSolutions, loadedSolutionFor } from "../data/cahier/solutions";
import {
  hasPaperSolutions,
  loadPaperSolutions,
  loadedPaperSolutions,
  paperExerciseKey,
} from "../data/paper-solutions";

export interface ExerciseSolutionState {
  text: string;
  loading: boolean;
  error: boolean;
}

function resolve(exercise: Exercise | undefined): ExerciseSolutionState {
  if (!exercise) return { text: "", loading: false, error: true };
  if (exercise.solution) return { text: exercise.solution, loading: false, error: false };
  const cahier = cahierExerciseMap[exercise.id];
  if (cahier) {
    const loaded = loadedChapterSolutions(cahier.chapterId);
    if (!loaded) return { text: "", loading: true, error: false };
    const text = loadedSolutionFor(cahier) ?? "";
    return { text, loading: false, error: !text };
  }
  const paper = paperExerciseKey(exercise.id);
  if (paper) {
    if (!hasPaperSolutions(paper.examId)) return { text: "", loading: false, error: true };
    const solutions = loadedPaperSolutions(paper.examId);
    if (!solutions) return { text: "", loading: true, error: false };
    const text = solutions[paper.key];
    return text ? { text, loading: false, error: false } : { text: "", loading: false, error: true };
  }
  return { text: "", loading: false, error: true };
}

function requestSolution(exerciseId: string): Promise<unknown> | null {
  const cahier = cahierExerciseMap[exerciseId];
  if (cahier) return loadChapterSolutions(cahier.chapterId);
  const paper = paperExerciseKey(exerciseId);
  if (paper) return loadPaperSolutions(paper.examId);
  return null;
}

/**
 * Corrigé d'un exercice : immédiat pour les exercices du parcours, chargé à la
 * demande pour les exercices du cahier (une fois par chapitre) et pour les
 * questions des sujets embarqués (une fois par épreuve).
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
    const request = requestSolution(exerciseId);
    if (!request) return;
    request.then(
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
