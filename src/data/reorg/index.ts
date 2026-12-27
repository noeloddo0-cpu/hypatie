/**
 * Couche de réorganisation des chapitres (programmes 2026 / 2027).
 *
 * - `sources.ts` : les 34 chapitres d'origine (réservoirs) parsés en parties et
 *   sous-parties historiques ;
 * - `plan.ts` : résolution d'une partie cible (conservée, découpée, assemblée
 *   ou nouvelle) et numérotation des sections ;
 * - `seconde.ts`, `premiere.ts`, `terminale.ts`, `expertes.ts` : catalogues des
 *   46 chapitres cibles ;
 * - `assemble.ts` : construction des chapitres (`reorgChapters`) ;
 * - `outline.ts` : plan du cahier dérivé (`buildReorgOutline`).
 */
export * from "./types";
export { sourceChapters, sourceById, sourcePartMap, lookupSourcePart, tout } from "./sources";
export type { SourceChapter, SourcePart, SourceSubpart } from "./sources";
export {
  LEGACY_PREFIX,
  LEGACY_PREFIX_BY_LEVEL,
  planPart,
  planParts,
  courseFromPlanned,
} from "./plan";
export type { PlannedPart, PlannedSubpart } from "./plan";
export {
  allSpecs,
  assembledByLevel,
  assembledChapters,
  reorgChapters,
  specsByLevel,
  LEVEL_ORDER,
} from "./assemble";
export type { AssembledChapter } from "./assemble";
export { buildReorgOutline } from "./outline";
export type { ReorgOutline, ReorgOutlineChapter, ReorgOutlinePart, ReorgOutlineSubpart } from "./outline";
