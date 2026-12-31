import { cahierOutline } from "../cahier/outline";
import { bankByChapter } from "../cahier/registry";
import type { CahierChapter, CahierExercise, CahierPart, CahierSubpart } from "../cahier/types";

/**
 * Vue « source » du cahier, utilisée uniquement à la compilation pour
 * construire les DS des chapitres neufs (identifiants et difficultés des
 * exercices). Le runtime, lui, charge la banque et le plan depuis les
 * instantanés JSON générés par `vite-plugins/data-assets.mjs`.
 */
export const cahierChapters: CahierChapter[] = cahierOutline.map((chapter) => {
  const bank = bankByChapter[chapter.chapterId] ?? {};
  const parts: CahierPart[] = chapter.parts.map((part) => {
    const subparts: CahierSubpart[] = part.subparts.map((sp) => {
      const inputs = bank[sp.id] ?? [];
      const exercises: CahierExercise[] = inputs.map((input, i) => ({
        ...input,
        id: `${sp.id}-e${i + 1}`,
        chapterId: chapter.chapterId,
        levelId: chapter.levelId,
        partId: part.id,
        subpartId: sp.id,
        n: i + 1,
        solution: "",
      }));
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
