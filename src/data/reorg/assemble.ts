import type { Chapter, CourseSection, ExerciseInput, LevelId, MethodCard } from "../types";
import { makeChapter } from "../types";
import { LEGACY_PREFIX, LEGACY_PREFIX_BY_LEVEL, courseFromPlanned, planParts, type PlannedPart } from "./plan";
import { lookupSourcePart, sourceById } from "./sources";
import type { TargetChapterSpec } from "./types";
import { secondeSpecs } from "./seconde";
import { premiereSpecs } from "./premiere";
import { terminaleSpecs } from "./terminale";
import { expertesSpecs } from "./expertes";

/**
 * Assembleur de la réorganisation : construit les 46 chapitres cibles
 * (Seconde 2026 : 9, Première spé 2026 : 12, Terminale spé 2027 : 16,
 * Maths expertes : 9) à partir des catalogues de `reorg/` et des chapitres
 * « réservoirs » d'origine.
 *
 * - Le cours vient du plan de parties (`planParts` → `courseFromPlanned`).
 * - Les exercices du parcours (chapitres, extras, problèmes grands lycées,
 *   banque) sont repris des anciens chapitres du pool, avec leurs identifiants
 *   d'origine : `exercise.id` reste `<ancienChapitre>-ex<n>`, seul le
 *   rattachement (`chapterId`, `levelId`) suit le nouveau chapitre.
 * - Les méthodes et, à défaut d'objectifs propres, les objectifs viennent du
 *   chapitre source (`methodsFrom`, sinon premier chapitre du pool).
 */

const LEVEL_ORDER: LevelId[] = ["seconde", "premiere", "terminale", "expertes"];

export const specsByLevel: Record<LevelId, TargetChapterSpec[]> = {
  seconde: secondeSpecs,
  premiere: premiereSpecs,
  terminale: terminaleSpecs,
  expertes: expertesSpecs,
};

export const allSpecs: TargetChapterSpec[] = LEVEL_ORDER.flatMap((levelId) => specsByLevel[levelId]);

export interface AssembledChapter {
  spec: TargetChapterSpec;
  /** Parties résolues (titre de référence, titre affiché, sous-parties). */
  planned: PlannedPart[];
  chapter: Chapter;
}

/** Exercices de tous les anciens chapitres du pool, identifiants d'origine conservés. */
function pooledExercises(pools: string[]): ExerciseInput[] {
  const out: ExerciseInput[] = [];
  for (const poolId of pools) {
    const src = sourceById[poolId];
    if (!src) throw new Error(`Chapitre d'origine inconnu dans le pool d'exercices : ${poolId}`);
    for (const ex of src.chapter.exercises) {
      const { chapterId: _c, levelId: _l, ...rest } = ex;
      out.push(rest);
    }
  }
  return out;
}

function assembleChapter(spec: TargetChapterSpec): AssembledChapter {
  const legacyPrefix = LEGACY_PREFIX_BY_LEVEL[spec.levelId] ?? LEGACY_PREFIX;
  const planned = planParts(spec.parts, lookupSourcePart, spec.id, legacyPrefix);
  const course: CourseSection[] = courseFromPlanned(planned);
  const pools = spec.exercisePools ?? [];
  const exercises = pooledExercises(pools);

  const methodsSourceId = spec.methodsFrom ?? pools[0];
  const methodsSource = methodsSourceId ? sourceById[methodsSourceId] : undefined;
  if (methodsSourceId && !methodsSource) {
    throw new Error(`Chapitre source introuvable pour les méthodes : ${methodsSourceId} (chapitre ${spec.id})`);
  }
  const objectives: string[] =
    spec.objectives && spec.objectives.length > 0 ? spec.objectives : (methodsSource?.chapter.objectives ?? []);
  const methods: MethodCard[] =
    spec.methods && spec.methods.length > 0 ? spec.methods : (methodsSource?.chapter.methods ?? []);

  const chapter = makeChapter(spec.levelId, {
    id: spec.id,
    number: spec.number,
    title: spec.title,
    subtitle: spec.subtitle,
    theme: spec.theme,
    trimester: spec.trimester,
    description: spec.description,
    objectives,
    course,
    methods,
    exercises,
  });
  return { spec, planned, chapter };
}

export const assembledChapters: AssembledChapter[] = allSpecs.map(assembleChapter);

export const assembledByLevel: Record<LevelId, AssembledChapter[]> = {
  seconde: [],
  premiere: [],
  terminale: [],
  expertes: [],
};
for (const item of assembledChapters) assembledByLevel[item.spec.levelId].push(item);

/** Chapitres réorganisés par niveau, dans l'ordre des catalogues. */
export const reorgChapters: Record<LevelId, Chapter[]> = {
  seconde: assembledByLevel.seconde.map((c) => c.chapter),
  premiere: assembledByLevel.premiere.map((c) => c.chapter),
  terminale: assembledByLevel.terminale.map((c) => c.chapter),
  expertes: assembledByLevel.expertes.map((c) => c.chapter),
};

export { LEVEL_ORDER };
