import type { Exercise } from "../data/types";
import { useExerciseSolution } from "../lib/useExerciseSolution";
import { MathText } from "./MathText";

/**
 * Affiche le corrigé d'un exercice (parcours ou cahier), en déclenchant le
 * chargement du chapitre de corrigés s'il n'est pas encore en mémoire.
 */
export function SolutionText({ exercise, compact }: { exercise: Exercise; compact?: boolean }) {
  const { text, loading, error } = useExerciseSolution(exercise);
  if (loading) {
    return <p className="text-[13px] italic leading-relaxed text-muted">Chargement du corrigé…</p>;
  }
  if (error || !text) {
    return <p className="text-[13px] italic leading-relaxed text-muted">Corrigé indisponible pour le moment.</p>;
  }
  return <MathText text={text} compact={compact} />;
}
