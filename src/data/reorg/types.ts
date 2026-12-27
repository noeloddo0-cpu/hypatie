import type { CourseSection, CourseSectionKind, LevelId, MethodCard, Theme } from "../types";

/**
 * Spécification d'une partie d'un chapitre réorganisé.
 *
 * - Partie conservée telle quelle : `{ old: "<ancienId>" }` (l'identifiant, le
 *   titre et la nature sont repris de l'ancienne partie).
 * - Partie découpée (une partie de l'ancien programme est répartie sur deux
 *   chapitres ou plus) : `old`, `take` (indices des sous-parties reprises,
 *   bases 0), `id` (identifiant stable de la partie), `title` et `kind`.
 *   Les identifiants des sous-parties restent ceux d'origine.
 * - Partie nouvelle : `id`, `section` (cours rédigé), titre et nature lus
 *   dans la section.
 */
/** Tranche d'une partie d'origine : partie entière (`take` absent) ou sous-parties choisies. */
export interface SourceSlice {
  old: string;
  take?: number[];
}

export interface PartSpec {
  /** Identifiant stable de la partie (outlineId). Par défaut l'identifiant d'origine. */
  id?: string;
  /** Titre affiché. Par défaut le titre de la partie d'origine ou de la section. */
  title?: string;
  /** Nature de la partie. Par défaut celle de la partie d'origine ou de la section. */
  kind?: CourseSectionKind;
  /** Partie d'origine (identifiant `<ancienChapitre>-p<k>`). */
  old?: string;
  /** Indices (base 0) des sous-parties reprises dans la partie d'origine. */
  take?: number[];
  /** Partie assemblée à partir de plusieurs tranches de parties d'origine (prioritaire sur `old`). */
  sources?: SourceSlice[];
  /** Contenu nouveau (cours rédigé). */
  section?: CourseSection;
  /** Contenu conservé pour mémoire mais hors programme (« Hors programme 2026 — … », « Hors programme 2027 — … »). */
  legacy?: boolean;
}

export interface TargetChapterSpec {
  id: string;
  levelId: LevelId;
  number: number;
  title: string;
  subtitle: string;
  theme: Theme;
  trimester: 1 | 2 | 3;
  description: string;
  /** Objectifs du chapitre (par défaut ceux du chapitre d'origine qui fournit les méthodes). */
  objectives?: string[];
  parts: PartSpec[];
  /** Anciens chapitres dont on reprend les exercices (parcours, extras, grands lycées, banque) avec leurs identifiants. */
  exercisePools?: string[];
  /** Ancien chapitre dont on reprend les méthodes (par défaut le premier exercisePool). */
  methodsFrom?: string;
  /** Méthodes propres au chapitre (prioritaires sur celles de `methodsFrom`). */
  methods?: MethodCard[];
}

/** Découpe : partie d'origine répartie sur plusieurs chapitres. */
export function cut(
  old: string,
  id: string,
  title: string,
  kind: CourseSectionKind,
  take: number[],
  extra: Partial<PartSpec> = {},
): PartSpec {
  return { old, id, title, kind, take, ...extra };
}

/** Partie assemblée à partir de plusieurs tranches de parties d'origine (sous-parties conservées avec leurs ids). */
export function mix(
  id: string,
  title: string,
  kind: CourseSectionKind,
  sources: SourceSlice[],
  extra: Partial<PartSpec> = {},
): PartSpec {
  return { id, title, kind, sources, ...extra };
}

/** Partie d'origine conservée telle quelle. */
export function o(old: string, extra: Partial<PartSpec> = {}): PartSpec {
  return { old, ...extra };
}

/** Partie nouvelle (section rédigée). */
export function nouvelle(id: string, section: CourseSection, extra: Partial<PartSpec> = {}): PartSpec {
  return { id, section, ...extra };
}

/**
 * Section provisoire d'une partie nouvelle : un seul titre de notion, corps
 * réduit à un résumé du contenu prévu. Elle est remplacée en phase 4 par le
 * cours rédigé (plusieurs notions en gras, méthodes, exemples).
 */
export function provisoire(title: string, apercu: string, kind: CourseSectionKind = "cours"): CourseSection {
  return {
    title,
    kind,
    body: `**${title}**\n\nPartie en cours de rédaction : ${apercu}.`,
  };
}
