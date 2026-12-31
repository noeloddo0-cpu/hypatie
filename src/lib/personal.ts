import { cahierExerciseMap, chapterMap, exerciseMap } from "../data";
import type { LevelId, Theme } from "../data/types";
import type { ChapterTab } from "../state/AppContext";
import type { NoteTargetType } from "./api";
import { exercisePreview, plainText } from "./exerciseExplorer";

/** Nature visuelle d'une cible épinglée : pilote l'icône et la teinte des cartes. */
export type TargetIconKind = "exercise" | "cours" | "approfondissement" | "formulaire" | "methode";

export interface ResolvedTarget {
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
  /** Titre du chapitre, tel qu'écrit dans le catalogue (peut contenir du LaTeX). */
  chapterTitle: string;
  levelId: LevelId;
  theme: Theme;
  /** Titre brut (LaTeX conservé) pour `InlineMath`. */
  title: string;
  plainTitle: string;
  excerpt: string;
  tab: ChapterTab;
  /** Cible de défilement dans le chapitre : `section:3`, `method:0`, `exercise:…`. */
  focus: string;
  kindLabel: string;
  iconKind: TargetIconKind;
  /** Index de section ou de méthode lorsque la cible est une section ou une méthode. */
  index?: number;
}

/** Clé unique d'une cible (favori ou note) dans les listes et les filtres. */
export function targetKey(targetType: NoteTargetType, targetId: string): string {
  return `${targetType}:${targetId}`;
}

export function sectionTargetId(chapterId: string, index: number): string {
  return `${chapterId}#section-${index}`;
}

export function methodTargetId(chapterId: string, index: number): string {
  return `${chapterId}#method-${index}`;
}

/** Onglet de chapitre correspondant à une cible de défilement (`focus`). */
export function focusTab(focus: string | undefined): ChapterTab | null {
  if (!focus) return null;
  if (focus.startsWith("section:")) return "cours";
  if (focus.startsWith("method:")) return "methodes";
  if (focus.startsWith("exercise:")) return "exercices";
  return null;
}

export function parseFocus(
  focus: string | undefined,
): { kind: "section" | "method" | "exercise"; value: string } | null {
  if (!focus) return null;
  const cut = focus.indexOf(":");
  if (cut <= 0) return null;
  const kind = focus.slice(0, cut);
  const value = focus.slice(cut + 1);
  if (!value) return null;
  if (kind === "section" || kind === "method" || kind === "exercise") return { kind, value };
  return null;
}

/** Aperçu en texte lisible d'un contenu balisé, tronqué proprement. */
export function excerptPlain(input: string, max = 190): string {
  const text = plainText(input);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/**
 * Retrouve le titre, le chapitre et la cible de défilement d'un favori ou d'une
 * note. Renvoie `null` si l'élément n'existe plus dans le catalogue.
 */
export function resolveTarget(targetType: NoteTargetType, targetId: string): ResolvedTarget | null {
  if (targetType === "exercise") {
    const exercise = exerciseMap[targetId];
    if (!exercise) return null;
    const chapter = chapterMap[exercise.chapterId];
    // Les exercices du cahier vivent dans leur propre onglet et n'ont pas de
    // ligne ciblable dans la liste « Exercices » du chapitre.
    const isCahier = Boolean(cahierExerciseMap[targetId]);
    return {
      targetType,
      targetId,
      chapterId: exercise.chapterId,
      chapterTitle: chapter?.title ?? exercise.chapterId,
      levelId: exercise.levelId,
      theme: chapter?.theme ?? "Transversal",
      title: exercise.title,
      plainTitle: plainText(exercise.title),
      excerpt: exercisePreview(exercise.prompt, 190),
      tab: isCahier ? "cahier" : "exercices",
      focus: isCahier ? "" : `exercise:${exercise.id}`,
      kindLabel: "Exercice",
      iconKind: "exercise",
    };
  }

  const prefix = targetType === "method" ? "#method-" : "#section-";
  const hash = targetId.lastIndexOf("#");
  if (hash <= 0 || !targetId.startsWith(prefix, hash)) return null;
  const chapterId = targetId.slice(0, hash);
  const rawIndex = targetId.slice(hash + prefix.length);
  if (!/^\d+$/.test(rawIndex)) return null;
  const index = Number(rawIndex);
  const chapter = chapterMap[chapterId];
  if (!chapter) return null;

  if (targetType === "method") {
    const method = chapter.methods?.[index];
    if (!method) return null;
    return {
      targetType,
      targetId,
      chapterId,
      chapterTitle: chapter.title,
      levelId: chapter.levelId,
      theme: chapter.theme,
      title: method.title,
      plainTitle: plainText(method.title),
      excerpt: excerptPlain(method.body, 210),
      tab: "methodes",
      focus: `method:${index}`,
      kindLabel: "Méthode",
      iconKind: "methode",
      index,
    };
  }

  const section = chapter.course[index];
  if (!section) return null;
  const kind = section.kind ?? "cours";
  const kindLabel = kind === "formulaire" ? "Formulaire" : kind === "approfondissement" ? "Approfondissement" : "Cours";
  const iconKind: TargetIconKind = kind === "formulaire" ? "formulaire" : kind === "approfondissement" ? "approfondissement" : "cours";
  return {
    targetType,
    targetId,
    chapterId,
    chapterTitle: chapter.title,
    levelId: chapter.levelId,
    theme: chapter.theme,
    title: section.title,
    plainTitle: plainText(section.title),
    excerpt: excerptPlain(section.body, 210),
    tab: "cours",
    focus: `section:${index}`,
    kindLabel,
    iconKind,
    index,
  };
}

/** Libellé court d'un type de cible (filtres de l'écran Favoris & notes). */
export const TARGET_TYPE_LABEL: Record<NoteTargetType, string> = {
  exercise: "Exercice",
  method: "Méthode",
  section: "Cours & formulaire",
};
