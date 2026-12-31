import { levels } from "../data";
import type { LevelId, Theme } from "../data/types";
import { normalizeSearch, plainText, queryTerms } from "./exerciseExplorer";

/** Nature d'un passage indexé : section de cours, approfondissement, formulaire ou méthode. */
export type CourseDocKind = "cours" | "approfondissement" | "formulaire" | "methode";
export type CourseKindFilter = "all" | CourseDocKind;

export interface CourseDoc {
  /** Identifiant du résultat : `${chapitre}:${kind}:${index}`. */
  key: string;
  kind: CourseDocKind;
  chapterId: string;
  /** Titre brut du chapitre (LaTeX conservé). */
  chapterTitle: string;
  levelId: LevelId;
  levelShort: string;
  theme: Theme;
  index: number;
  /** Titre brut (LaTeX conservé) de la section ou de la méthode. */
  title: string;
  plainTitle: string;
  normTitle: string;
  /** Texte du corps normalisé (minuscules, sans accents ni commandes LaTeX). */
  normBody: string;
  /** Texte du corps lisible, pour l'extrait affiché. */
  plainBody: string;
  /** Titre du chapitre normalisé, pour la pertinence. */
  normChapter: string;
  /** Rang dans le programme (niveau → chapitre → section → méthode). */
  order: number;
}

export const COURSE_KIND_LABEL: Record<CourseDocKind, string> = {
  cours: "Cours",
  approfondissement: "Approfondissement",
  formulaire: "Formulaire",
  methode: "Méthode",
};

interface ChapterMeta {
  id: string;
  title: string;
  levelId: LevelId;
  levelShort: string;
  theme: Theme;
  normTitle: string;
}

/**
 * Énumère tous les passages cherchables : sections de cours (y compris
 * approfondissements et formulaires) puis méthodes types, chapitre par chapitre.
 * Un générateur permet de construire l'index par tranches sans bloquer l'interface.
 */
function* courseEntries(): Generator<CourseDoc> {
  let order = 0;
  for (const level of levels) {
    for (const chapter of level.chapters) {
      const meta: ChapterMeta = {
        id: chapter.id,
        title: chapter.title,
        levelId: level.id,
        levelShort: level.shortName,
        theme: chapter.theme,
        normTitle: normalizeSearch(chapter.title),
      };
      for (let i = 0; i < chapter.course.length; i++) {
        const section = chapter.course[i];
        const kind: CourseDocKind =
          section.kind === "formulaire" ? "formulaire" : section.kind === "approfondissement" ? "approfondissement" : "cours";
        yield {
          key: `${chapter.id}:${kind}:${i}`,
          kind,
          chapterId: meta.id,
          chapterTitle: meta.title,
          levelId: meta.levelId,
          levelShort: meta.levelShort,
          theme: meta.theme,
          index: i,
          title: section.title,
          plainTitle: plainText(section.title),
          normTitle: normalizeSearch(section.title),
          normBody: normalizeSearch(section.body),
          plainBody: plainText(section.body),
          normChapter: meta.normTitle,
          order: order++,
        };
      }
      const methods = chapter.methods ?? [];
      for (let i = 0; i < methods.length; i++) {
        const method = methods[i];
        yield {
          key: `${chapter.id}:methode:${i}`,
          kind: "methode",
          chapterId: meta.id,
          chapterTitle: meta.title,
          levelId: meta.levelId,
          levelShort: meta.levelShort,
          theme: meta.theme,
          index: i,
          title: method.title,
          plainTitle: plainText(method.title),
          normTitle: normalizeSearch(method.title),
          normBody: normalizeSearch(method.body),
          plainBody: plainText(method.body),
          normChapter: meta.normTitle,
          order: order++,
        };
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Construction paresseuse par tranches (≈ 6 ms), déclenchée au premier usage
// ---------------------------------------------------------------------------

let cachedIndex: CourseDoc[] | null = null;

export function peekCourseIndex(): CourseDoc[] | null {
  return cachedIndex;
}

interface CourseBuild {
  out: CourseDoc[];
  iter: Generator<CourseDoc>;
  subscribers: Set<(index: CourseDoc[]) => void>;
}

let build: CourseBuild | null = null;
let tickChannel: MessageChannel | null = null;
let pendingTick: (() => void) | null = null;

function nextTick(fn: () => void): void {
  if (typeof MessageChannel === "undefined") {
    setTimeout(fn, 0);
    return;
  }
  if (!tickChannel) {
    tickChannel = new MessageChannel();
    tickChannel.port1.onmessage = () => {
      const callback = pendingTick;
      pendingTick = null;
      callback?.();
    };
  }
  pendingTick = fn;
  tickChannel.port2.postMessage(null);
}

function runSlice(current: CourseBuild): void {
  const started = performance.now();
  const budget = 6;
  let sinceCheck = 0;
  for (;;) {
    const next = current.iter.next();
    if (next.done) {
      cachedIndex = current.out;
      if (build === current) build = null;
      const subscribers = [...current.subscribers];
      current.subscribers.clear();
      for (const notify of subscribers) notify(current.out);
      return;
    }
    current.out.push(next.value);
    sinceCheck += 1;
    if (sinceCheck >= 4) {
      sinceCheck = 0;
      if (performance.now() - started >= budget) break;
    }
  }
  nextTick(() => runSlice(current));
}

/**
 * Prépare l'index des cours au premier appel puis le livre à `onReady`.
 * L'index reste en mémoire ensuite (≈ 750 passages, quelques mégaoctets) ;
 * il n'est jamais construit si l'utilisateur ne cherche pas dans les cours.
 */
export function subscribeCourseIndex(onReady: (index: CourseDoc[]) => void): () => void {
  if (cachedIndex) {
    onReady(cachedIndex);
    return () => {};
  }
  if (!build) {
    build = { out: [], iter: courseEntries(), subscribers: new Set() };
    const current = build;
    nextTick(() => runSlice(current));
  }
  const current = build;
  current.subscribers.add(onReady);
  return () => {
    current.subscribers.delete(onReady);
  };
}

// ---------------------------------------------------------------------------
// Recherche plein texte
// ---------------------------------------------------------------------------

export interface CourseFilters {
  query: string;
  kind: CourseKindFilter;
  level: LevelId | "all";
}

export interface CourseHit {
  doc: CourseDoc;
  score: number;
}

function countOccurrences(haystack: string, needle: string, max: number): number {
  let count = 0;
  let from = 0;
  while (count < max) {
    const at = haystack.indexOf(needle, from);
    if (at < 0) break;
    count += 1;
    from = at + needle.length;
  }
  return count;
}

/**
 * Classe les passages qui contiennent tous les mots cherchés. Un mot trouvé
 * dans le titre pèse plus lourd que dans le titre du chapitre ou dans le corps ;
 * les formulaires et méthodes remontent légèrement à pertinence égale.
 */
export function searchCourseIndex(index: CourseDoc[], filters: CourseFilters): CourseHit[] {
  const terms = queryTerms(filters.query);
  if (terms.length === 0) return [];
  const hits: CourseHit[] = [];
  for (const doc of index) {
    if (filters.kind !== "all" && doc.kind !== filters.kind) continue;
    if (filters.level !== "all" && doc.levelId !== filters.level) continue;
    let score = 0;
    let matchedAll = true;
    for (const term of terms) {
      const inTitle = doc.normTitle.includes(term);
      const inChapter = doc.normChapter.includes(term);
      const bodyAt = doc.normBody.indexOf(term);
      if (!inTitle && !inChapter && bodyAt < 0) {
        matchedAll = false;
        break;
      }
      if (inTitle) {
        score += 14 + Math.min(3, countOccurrences(doc.normTitle, term, 4)) * 3;
      } else if (inChapter) {
        score += 4;
      }
      if (bodyAt >= 0) {
        score += 2 + Math.min(4, countOccurrences(doc.normBody, term, 5)) * 1.5;
      }
    }
    if (!matchedAll) continue;
    if (doc.kind === "formulaire") score += 1.5;
    else if (doc.kind === "methode") score += 1;
    hits.push({ doc, score });
  }
  hits.sort((a, b) => b.score - a.score || a.doc.order - b.doc.order);
  return hits;
}

export interface CourseSnippet {
  text: string;
  cutStart: boolean;
  cutEnd: boolean;
}

/**
 * Extrait de texte lisible autour de la première occurrence d'un mot cherché.
 * L'index normalisé et le texte lisible n'ayant pas exactement la même
 * longueur (ligatures, symboles), on retrouve la position par dichotomie.
 */
export function courseSnippet(doc: CourseDoc, terms: string[], max = 210): CourseSnippet {
  const plain = doc.plainBody;
  if (!plain) return { text: "", cutStart: false, cutEnd: false };
  const term = terms.find((t) => doc.normBody.includes(t));
  let anchor = 0;
  if (term) {
    const posNorm = doc.normBody.indexOf(term);
    let lo = 0;
    let hi = plain.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (normalizeSearch(plain.slice(0, mid)).length < posNorm) lo = mid + 1;
      else hi = mid;
    }
    anchor = lo;
  }
  let start = Math.max(0, anchor - 75);
  if (start > 0) {
    const space = plain.indexOf(" ", start);
    if (space >= 0 && space < anchor) start = space + 1;
  }
  let end = Math.min(plain.length, start + max);
  if (end < plain.length) {
    const space = plain.lastIndexOf(" ", end);
    if (space > start + max * 0.6) end = space;
  }
  return {
    text: plain.slice(start, end).trim(),
    cutStart: start > 0,
    cutEnd: end < plain.length,
  };
}

/** Découpe un extrait en fragments, en signalant les mots qui contiennent un terme cherché. */
export function snippetParts(text: string, terms: string[]): { text: string; hit: boolean }[] {
  if (!text) return [];
  const out: { text: string; hit: boolean }[] = [];
  const tokens = text.split(/(\s+)/);
  for (const token of tokens) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      out.push({ text: token, hit: false });
      continue;
    }
    const norm = normalizeSearch(token);
    const hit = norm.length > 0 && terms.some((term) => norm.includes(term));
    out.push({ text: token, hit });
  }
  return out;
}
