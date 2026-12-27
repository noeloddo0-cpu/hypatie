import type { Chapter, CourseSectionKind, LevelId } from "../types";
import { secondeChapters } from "../seconde";
import { premiereChapters } from "../premiere";
import { terminaleChapters } from "../terminale";
import { expertesChapters } from "../expertes";
import { cleanSectionTitle, parseSection } from "./parse";
import type { PartSpec } from "./types";

/**
 * Chapitres « réservoirs » : les 34 chapitres d'origine (programme 2019 /
 * ancienne organisation) sont conservés tels quels dans
 * `seconde.ts`, `premiere.ts`, `terminale.ts`, `expertes.ts` et parsés ici en
 * parties / sous-parties portant les identifiants historiques
 * (`<chapitre>-p<k>`, `<chapitre>-p<k>-s<j>`). La réorganisation pioche dans
 * ces réservoirs sans jamais modifier le cours d'origine.
 */

export interface SourceSubpart {
  /** Rang dans la partie d'origine (0, 1, 2…). */
  index: number;
  id: string;
  title: string;
  text: string;
}

export interface SourcePart {
  chapterId: string;
  /** Index de la section dans le cours du chapitre d'origine. */
  index: number;
  id: string;
  /** Titre nettoyé (sans numéro de section). */
  title: string;
  /** Titre brut de la section (« 1. Ensembles… »). */
  rawTitle: string;
  kind: CourseSectionKind;
  /** Corps brut de la section dans le chapitre d'origine. */
  rawBody: string;
  subparts: SourceSubpart[];
}

export interface SourceChapter {
  chapterId: string;
  levelId: LevelId;
  title: string;
  chapter: Chapter;
  parts: SourcePart[];
}

function parseChapter(chapter: Chapter): SourceChapter {
  const parts: SourcePart[] = chapter.course.map((section, si) => {
    const kind: CourseSectionKind = section.kind ?? "cours";
    const isIntro = /^Introduction\b/i.test(section.title);
    const parsed = isIntro
      ? [{ title: cleanSectionTitle(section.title), text: section.body.trim() }]
      : parseSection(section.body, section.title);
    const partId = `${chapter.id}-p${si}`;
    return {
      chapterId: chapter.id,
      index: si,
      id: partId,
      title: cleanSectionTitle(section.title),
      rawTitle: section.title,
      kind,
      rawBody: section.body,
      subparts: parsed.map((sp, k) => ({
        index: k,
        id: `${partId}-s${k}`,
        title: sp.title,
        text: sp.text,
      })),
    };
  });
  return { chapterId: chapter.id, levelId: chapter.levelId, title: chapter.title, chapter, parts };
}

export const sourceChapters: SourceChapter[] = [
  ...secondeChapters,
  ...premiereChapters,
  ...terminaleChapters,
  ...expertesChapters,
].map(parseChapter);

export const sourceById: Record<string, SourceChapter> = Object.fromEntries(
  sourceChapters.map((ch) => [ch.chapterId, ch]),
);

export const sourcePartMap: Record<string, SourcePart> = {};
for (const ch of sourceChapters) {
  for (const part of ch.parts) sourcePartMap[part.id] = part;
}

export function lookupSourcePart(oldId: string): SourcePart | undefined {
  return sourcePartMap[oldId];
}

/** Toutes les parties d'un chapitre d'origine, conservées telles quelles (dans l'ordre). */
export function tout(oldChapterId: string): PartSpec[] {
  const ch = sourceById[oldChapterId];
  if (!ch) throw new Error(`Chapitre d'origine inconnu : ${oldChapterId}`);
  return ch.parts.map((part) => ({ old: part.id }));
}
