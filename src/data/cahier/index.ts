import { cahierOutline } from "./outline";
import { bankByChapter } from "../runtime/cahier-bank";
import type { CahierChapter, CahierExercise, CahierPart, CahierSubpart } from "./types";

/**
 * Vue applicative du cahier d'entraînement : le plan complet du cours
 * (chapitre → partie → sous-partie) et, pour chaque sous-partie déjà rédigée,
 * ses 20 exercices. Les corrigés détaillés ne sont pas embarqués ici : ils
 * sont chargés à la demande par chapitre (voir `solutions.ts`).
 */
export const cahierChapters: CahierChapter[] = cahierOutline.map((chapter) => {
  const bank = bankByChapter[chapter.chapterId] ?? {};
  const parts: CahierPart[] = chapter.parts.map((part) => {
    const subparts: CahierSubpart[] = part.subparts.map((sp) => {
      const inputs = bank[sp.id] ?? [];
      // La banque JSON est fraîchement parsée et n'est lue que par le cahier :
      // on complète chaque énoncé sur place (pas de 41 500 objets recopiés).
      const exercises: CahierExercise[] = inputs.map((input, i) => {
        const ex = input as CahierExercise;
        ex.id = `${sp.id}-e${i + 1}`;
        ex.chapterId = chapter.chapterId;
        ex.levelId = chapter.levelId;
        ex.partId = part.id;
        ex.subpartId = sp.id;
        ex.n = i + 1;
        ex.solution = "";
        ex.points = ex.difficulty;
        ex.source = "Cahier par sous-partie";
        return ex;
      });
      return {
        id: sp.id,
        title: sp.title,
        chapterId: chapter.chapterId,
        partId: part.id,
        partTitle: part.title,
        exercises,
      };
    });
    return { index: part.index, id: part.id, title: part.title, kind: part.kind, subparts };
  });
  return { chapterId: chapter.chapterId, levelId: chapter.levelId, title: chapter.title, parts };
});

export const cahierChapterMap: Record<string, CahierChapter> = Object.fromEntries(
  cahierChapters.map((chapter) => [chapter.chapterId, chapter]),
);

export const cahierSubpartMap: Record<string, CahierSubpart> = {};
export const cahierExerciseMap: Record<string, CahierExercise> = {};

let totalSubparts = 0;
let availableSubparts = 0;
let availableExercises = 0;

for (const chapter of cahierChapters) {
  for (const part of chapter.parts) {
    for (const subpart of part.subparts) {
      totalSubparts += 1;
      cahierSubpartMap[subpart.id] = subpart;
      if (subpart.exercises.length > 0) {
        availableSubparts += 1;
        availableExercises += subpart.exercises.length;
      }
      for (const ex of subpart.exercises) cahierExerciseMap[ex.id] = ex;
    }
  }
}

/** Couverture globale du cahier (sous-parties rédigées sur l'ensemble du cours). */
export const cahierCoverage = {
  subparts: totalSubparts,
  availableSubparts,
  exercises: totalSubparts * 20,
  availableExercises,
};

type ProgressLike = ReadonlyMap<string, { attempts: number; mastered: boolean }>;

export interface SubpartStats {
  total: number;
  attempted: number;
  mastered: number;
  percent: number;
}

/** Statistiques de maîtrise d'une sous-partie (20 exercices une fois la sous-partie rédigée). */
export function subpartStats(subpart: CahierSubpart, progress: ProgressLike): SubpartStats {
  const total = subpart.exercises.length > 0 ? subpart.exercises.length : 20;
  let attempted = 0;
  let mastered = 0;
  for (const ex of subpart.exercises) {
    const p = progress.get(ex.id);
    if (p) {
      attempted += 1;
      if (p.mastered) mastered += 1;
    }
  }
  return { total, attempted, mastered, percent: total > 0 ? Math.round((mastered / total) * 100) : 0 };
}

export interface CahierChapterStats {
  parts: number;
  subparts: number;
  availableSubparts: number;
  exercises: number;
  availableExercises: number;
  attempted: number;
  mastered: number;
  percent: number;
}

/** Statistiques du cahier pour un chapitre. */
export function cahierChapterStats(chapterId: string, progress: ProgressLike): CahierChapterStats {
  const chapter = cahierChapterMap[chapterId];
  const stats: CahierChapterStats = {
    parts: 0,
    subparts: 0,
    availableSubparts: 0,
    exercises: 0,
    availableExercises: 0,
    attempted: 0,
    mastered: 0,
    percent: 0,
  };
  if (!chapter) return stats;
  for (const part of chapter.parts) {
    stats.parts += 1;
    for (const subpart of part.subparts) {
      stats.subparts += 1;
      if (subpart.exercises.length === 0) continue;
      stats.availableSubparts += 1;
      stats.availableExercises += subpart.exercises.length;
      for (const ex of subpart.exercises) {
        const p = progress.get(ex.id);
        if (p) {
          stats.attempted += 1;
          if (p.mastered) stats.mastered += 1;
        }
      }
    }
  }
  stats.exercises = stats.subparts * 20;
  stats.percent = stats.availableExercises > 0 ? Math.round((stats.mastered / stats.availableExercises) * 100) : 0;
  return stats;
}

export * from "./types";
export { cahierOutline, cahierOutlineByChapter, cahierTotals } from "./outline";
