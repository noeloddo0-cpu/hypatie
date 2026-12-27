import type { CourseSectionKind, LevelId } from "../types";
import { assembledChapters } from "./assemble";

/**
 * Plan du cahier d'entraînement dérivé des chapitres réorganisés.
 * Même schéma que `outline.json` (outil `cahier-outline-safe.ts --from-json`).
 * Les sous-parties conservées gardent leur identifiant historique
 * (`<ancienChapitre>-p<k>-s<j>`) ; les parties nouvelles reçoivent
 * `<partieId>-s<k>`.
 */

export interface ReorgOutlineSubpart {
  index: number;
  id: string;
  title: string;
  text: string;
}

export interface ReorgOutlinePart {
  index: number;
  id: string;
  title: string;
  rawTitle: string;
  kind: CourseSectionKind;
  subparts: ReorgOutlineSubpart[];
}

export interface ReorgOutlineChapter {
  chapterId: string;
  levelId: LevelId;
  title: string;
  parts: ReorgOutlinePart[];
}

export interface ReorgOutline {
  chapters: ReorgOutlineChapter[];
}

export function buildReorgOutline(): ReorgOutline {
  return {
    chapters: assembledChapters.map(({ spec, planned }) => ({
      chapterId: spec.id,
      levelId: spec.levelId,
      title: spec.title,
      parts: planned.map((p, pi) => ({
        index: pi,
        id: p.id,
        title: p.title,
        rawTitle: p.rawTitle,
        kind: p.kind,
        subparts: p.subparts.map((sp, si) => ({
          index: si,
          id: sp.id,
          title: sp.title,
          text: sp.text,
        })),
      })),
    })),
  };
}
