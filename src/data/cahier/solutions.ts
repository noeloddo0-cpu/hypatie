import type { CahierExercise } from "./types";
import { fetchJson } from "../runtime/fetchJson";
import solutionUrls from "virtual:hypatie-data/solutions";

/**
 * Corrigés détaillés du cahier, chargés à la demande (un fichier JSON par
 * chapitre, émis à la compilation par `vite-plugins/data-assets.mjs`).
 * Les énoncés (banque) sont chargés au démarrage ; les corrigés, eux, ne sont
 * téléchargés et parsés qu'au moment où l'utilisateur les consulte.
 */
export type ChapterSolutions = Record<string, string[]>;

const loaded = new Map<string, ChapterSolutions>();
const pending = new Map<string, Promise<ChapterSolutions | undefined>>();

/** Corrigés déjà en mémoire pour un chapitre (undefined tant qu'ils ne sont pas chargés). */
export function loadedChapterSolutions(chapterId: string): ChapterSolutions | undefined {
  return loaded.get(chapterId);
}

/** Charge (une seule fois) les corrigés d'un chapitre. */
export function loadChapterSolutions(chapterId: string): Promise<ChapterSolutions | undefined> {
  const cached = loaded.get(chapterId);
  if (cached) return Promise.resolve(cached);
  const inFlight = pending.get(chapterId);
  if (inFlight) return inFlight;
  const url = solutionUrls[chapterId];
  if (!url) return Promise.resolve(undefined);
  const promise = fetchJson<ChapterSolutions>(url)
    .then((solutions) => {
      loaded.set(chapterId, solutions);
      pending.delete(chapterId);
      return solutions;
    })
    .catch((error) => {
      pending.delete(chapterId);
      throw error;
    });
  pending.set(chapterId, promise);
  return promise;
}

/** Corrigé d'un exercice du cahier, si les corrigés de son chapitre sont chargés. */
export function loadedSolutionFor(exercise: CahierExercise): string | undefined {
  const solutions = loaded.get(exercise.chapterId);
  return solutions?.[exercise.subpartId]?.[exercise.n - 1];
}

/** Nombre de chapitres dont les corrigés sont en mémoire (diagnostic / tests). */
export function loadedSolutionsChapterCount(): number {
  return loaded.size;
}

/** Précharge les corrigés de plusieurs chapitres (sans bloquer). */
export function preloadChapterSolutions(chapterIds: Iterable<string>): void {
  for (const id of chapterIds) void loadChapterSolutions(id).catch(() => undefined);
}
