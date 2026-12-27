import type { CourseSection, CourseSectionKind } from "../types";
import type { PartSpec } from "./types";
import { cleanSectionTitle, parseSection } from "./parse";
import type { SourcePart, SourceSubpart } from "./sources";

export const LEGACY_PREFIX = "Hors programme 2026 — ";

/** Préfixe des parties hors programme, adapté au niveau (programme 2026 en Seconde/Première, 2027 en Terminale). */
export const LEGACY_PREFIX_BY_LEVEL: Record<string, string> = {
  seconde: "Hors programme 2026 — ",
  premiere: "Hors programme 2026 — ",
  terminale: "Hors programme 2027 — ",
  expertes: "Hors programme — ",
};

export interface PlannedSubpart {
  id: string;
  title: string;
  text: string;
}

export interface PlannedPart {
  id: string;
  /** Titre de référence (plan du cahier) : sans numéro, préfixé « Hors programme 2026 — » si `legacy`. */
  title: string;
  kind: CourseSectionKind;
  legacy: boolean;
  /** Titre affiché dans le cours : « 1. … », « 2. … » pour les sections de cours numérotées. */
  rawTitle: string;
  /** Corps affiché dans le cours (cours d'origine ou textes des sous-parties retenues). */
  body: string;
  subparts: PlannedSubpart[];
}

/**
 * Résout une partie de chapitre réorganisé :
 * - partie conservée (`old` seul) : section d'origine, titre et identifiant d'origine ;
 * - partie découpée (`old` + `take`) : sous-parties choisies dans la partie d'origine,
 *   qui gardent leurs identifiants d'origine, sous un nouvel identifiant de partie ;
 * - partie nouvelle (`section`) : section rédigée, parsée en sous-parties.
 */
function pickSubparts(src: SourcePart, oldId: string, take: number[] | undefined): SourceSubpart[] {
  if (!take || take.length === 0) return src.subparts;
  return take.map((i) => {
    const sp = src.subparts[i];
    if (!sp) throw new Error(`Sous-partie ${i} inexistante dans ${oldId} (${src.subparts.length} sous-parties)`);
    return sp;
  });
}

export function planPart(
  spec: PartSpec,
  lookup: (oldId: string) => SourcePart | undefined,
  chapterId: string,
  legacyPrefix: string = LEGACY_PREFIX,
): PlannedPart {
  if (spec.section) {
    if (!spec.id) throw new Error(`Partie nouvelle sans identifiant dans ${chapterId} : ${spec.section.title}`);
    const section = spec.section;
    const kind: CourseSectionKind = spec.kind ?? section.kind ?? "cours";
    const body = section.body.replace(/\r\n/g, "\n").trim();
    const isIntro = /^Introduction\b/i.test(section.title);
    const title = spec.title ?? cleanSectionTitle(section.title);
    const parsed = isIntro
      ? [{ title: cleanSectionTitle(section.title), text: body }]
      : parseSection(body, section.title);
    return {
      id: spec.id,
      title,
      kind,
      legacy: !!spec.legacy,
      rawTitle: "",
      body,
      subparts: parsed.map((sp, k) => ({ id: `${spec.id}-s${k}`, title: sp.title, text: sp.text })),
    };
  }

  if (spec.sources && spec.sources.length > 0) {
    if (!spec.id || !spec.title) throw new Error(`Partie assemblée sans id ni titre dans ${chapterId}`);
    const picked: SourceSubpart[] = [];
    let kind: CourseSectionKind = spec.kind ?? "cours";
    spec.sources.forEach((slice, k) => {
      const src = lookup(slice.old);
      if (!src) throw new Error(`Partie d'origine introuvable : ${slice.old} (chapitre ${chapterId})`);
      if (k === 0 && !spec.kind) kind = src.kind;
      picked.push(...pickSubparts(src, slice.old, slice.take));
    });
    const legacy = !!spec.legacy;
    return {
      id: spec.id,
      title: legacy ? legacyPrefix + spec.title : spec.title,
      kind,
      legacy,
      rawTitle: "",
      body: picked.map((sp) => sp.text).join("\n\n"),
      subparts: picked.map((sp) => ({ id: sp.id, title: sp.title, text: sp.text })),
    };
  }

  if (!spec.old) throw new Error(`Partie sans origine ni contenu dans ${chapterId} (${spec.id ?? "?"})`);
  const src = lookup(spec.old);
  if (!src) throw new Error(`Partie d'origine introuvable : ${spec.old} (chapitre ${chapterId})`);

  if (spec.take && spec.take.length > 0) {
    if (!spec.id || !spec.title) throw new Error(`Découpe sans id ni titre : ${spec.old}`);
    const picked = pickSubparts(src, spec.old, spec.take);
    const legacy = !!spec.legacy;
    return {
      id: spec.id,
      title: legacy ? legacyPrefix + spec.title : spec.title,
      kind: spec.kind ?? src.kind,
      legacy,
      rawTitle: "",
      body: picked.map((sp) => sp.text).join("\n\n"),
      subparts: picked.map((sp) => ({ id: sp.id, title: sp.title, text: sp.text })),
    };
  }

  const legacy = !!spec.legacy;
  const baseTitle = spec.title ?? src.title;
  return {
    id: spec.id ?? src.id,
    title: legacy ? legacyPrefix + baseTitle : baseTitle,
    kind: spec.kind ?? src.kind,
    legacy,
    rawTitle: "",
    body: src.rawBody,
    subparts: src.subparts,
  };
}

/** Résout toutes les parties d'un chapitre et fixe les titres affichés (numérotation des sections de cours). */
export function planParts(
  specs: PartSpec[],
  lookup: (oldId: string) => SourcePart | undefined,
  chapterId: string,
  legacyPrefix: string = LEGACY_PREFIX,
): PlannedPart[] {
  const parts = specs.map((spec) => planPart(spec, lookup, chapterId, legacyPrefix));
  let n = 0;
  for (const p of parts) {
    // Les sections d'introduction et le bilan « Erreurs fréquentes et pièges » ne sont pas numérotées (convention des chapitres d'origine).
    const unnumbered = /^(Introduction\b|Erreurs fréquentes)/i.test(p.title);
    if (p.kind === "cours" && !p.legacy && !unnumbered) {
      n += 1;
      p.rawTitle = `${n}. ${p.title}`;
    } else {
      p.rawTitle = p.title;
    }
  }
  return parts;
}

export function courseFromPlanned(parts: PlannedPart[]): CourseSection[] {
  return parts.map((p) => ({ title: p.rawTitle, body: p.body, kind: p.kind }));
}
