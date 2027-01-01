import paperSolutionUrls from "virtual:hypatie-data/paper-solutions";
import { fetchJson } from "./runtime/fetchJson";

/**
 * Corrigés des sujets d'examen embarqués (devoirs type LLG / Henry-IV),
 * chargés à la demande : un fichier JSON par épreuve, émis à la compilation
 * par `vite-plugins/data-assets.mjs`. Les énoncés, réponses attendues et
 * barèmes restent dans le catalogue ; seuls les corrigés rédigés (~2,6 Mo)
 * sont sortis du chargement initial.
 */
export type PaperSolutions = Record<string, string>;

const loaded = new Map<string, PaperSolutions>();
const pending = new Map<string, Promise<PaperSolutions | undefined>>();

/**
 * Décompose l'identifiant d'un exercice virtuel de sujet embarqué
 * (`${examId}#${partId}.${questionId}`) en identifiant d'épreuve et clé de
 * corrigé (`${partId}.${questionId}`).
 */
export function paperExerciseKey(exerciseId: string): { examId: string; key: string } | null {
  const cut = exerciseId.indexOf("#");
  if (cut <= 0 || cut === exerciseId.length - 1) return null;
  return { examId: exerciseId.slice(0, cut), key: exerciseId.slice(cut + 1) };
}

/** Indique si une épreuve dispose d'un fichier de corrigés. */
export function hasPaperSolutions(examId: string): boolean {
  return Object.prototype.hasOwnProperty.call(paperSolutionUrls, examId);
}

/** Corrigés déjà en mémoire pour une épreuve (undefined tant qu'ils ne sont pas chargés). */
export function loadedPaperSolutions(examId: string): PaperSolutions | undefined {
  return loaded.get(examId);
}

/** Charge (une seule fois) les corrigés d'un sujet embarqué. */
export function loadPaperSolutions(examId: string): Promise<PaperSolutions | undefined> {
  const cached = loaded.get(examId);
  if (cached) return Promise.resolve(cached);
  const inFlight = pending.get(examId);
  if (inFlight) return inFlight;
  const url = hasPaperSolutions(examId) ? paperSolutionUrls[examId] : undefined;
  if (!url) return Promise.resolve(undefined);
  const promise = fetchJson<PaperSolutions>(url)
    .then((solutions) => {
      loaded.set(examId, solutions);
      pending.delete(examId);
      return solutions;
    })
    .catch((error) => {
      pending.delete(examId);
      throw error;
    });
  pending.set(examId, promise);
  return promise;
}

/** Précharge les corrigés d'un sujet embarqué (sans bloquer). */
export function preloadPaperSolutions(examId: string): void {
  if (!hasPaperSolutions(examId) || loaded.has(examId)) return;
  void loadPaperSolutions(examId).catch(() => undefined);
}

/** Nombre d'épreuves dont les corrigés sont en mémoire (diagnostic / tests). */
export function loadedPaperSolutionsCount(): number {
  return loaded.size;
}
