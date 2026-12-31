import type { Chapter, Exam, ExamQuestion, LevelId, Theme } from "../types";
import { allSpecs, sourceById } from "../reorg";
import { cahierChapters } from "./cahier";
import { secondeExtrasA } from "../seconde-extras-a";
import { secondeExtrasB } from "../seconde-extras-b";
import { premiereExtrasA } from "../premiere-extras-a";
import { premiereExtrasB } from "../premiere-extras-b";
import { terminaleExtras } from "../terminale-extras";
import { expertesExtras } from "../expertes-extras";
import { grandsLyceesSecondeA } from "../grands-lycees-seconde-a";
import { grandsLyceesSecondeB } from "../grands-lycees-seconde-b";
import { grandsLyceesPremiereA } from "../grands-lycees-premiere-a";
import { grandsLyceesPremiereB } from "../grands-lycees-premiere-b";
import { grandsLyceesTerminaleA } from "../grands-lycees-terminale-a";
import { grandsLyceesTerminaleB } from "../grands-lycees-terminale-b";
import { grandsLyceesExpertes } from "../grands-lycees-expertes";

/** Nombre d'exercices supplémentaires ajoutés à la fin de chaque chapitre. */
const EXTRA_COUNTS: Record<string, number> = {};
for (const map of [
  secondeExtrasA,
  secondeExtrasB,
  premiereExtrasA,
  premiereExtrasB,
  terminaleExtras,
  expertesExtras,
] as Record<string, unknown[]>[]) {
  for (const [chapterId, list] of Object.entries(map)) {
    EXTRA_COUNTS[chapterId] = (EXTRA_COUNTS[chapterId] ?? 0) + list.length;
  }
}

/** Nombre de problèmes « type LLG / Henry-IV » ajoutés en fin de chapitre. */
const GRAND_COUNTS: Record<string, number> = {};
for (const map of [
  grandsLyceesSecondeA,
  grandsLyceesSecondeB,
  grandsLyceesPremiereA,
  grandsLyceesPremiereB,
  grandsLyceesTerminaleA,
  grandsLyceesTerminaleB,
  grandsLyceesExpertes,
] as Record<string, unknown[]>[]) {
  for (const [chapterId, list] of Object.entries(map)) {
    GRAND_COUNTS[chapterId] = (GRAND_COUNTS[chapterId] ?? 0) + list.length;
  }
}

/** Chapitre réorganisé auquel rattacher un DS (identifiant, titre, niveau, thème). */
interface ExamTarget {
  id: string;
  title: string;
  levelId: LevelId;
  theme: Theme;
}

/**
 * Construit un DS de chapitre à partir des exercices du chapitre (après
 * réorganisation : du premier ancien chapitre du pool, celui qui porte
 * l'identifiant conservé). On garde jusqu'à 5 exercices (les plus
 * représentatifs) et on répartit 20 points. Renvoie null si le chapitre n'a
 * aucun exercice (chapitre nouveau, sans pool).
 */
function chapterExam(origin: Chapter, target: ExamTarget): Exam | null {
  const exs = origin.exercises;
  if (exs.length === 0) return null;
  let picked = exs;
  if (exs.length > 5) {
    // On garde un exercice d'application, deux d'entraînement et les plus exigeants.
    const byDiff = (d: number) => exs.filter((e) => e.difficulty === d);
    const easy = byDiff(1);
    const medium = byDiff(2);
    const hard = byDiff(3);
    const chosen = [
      easy[0],
      easy[Math.min(1, easy.length - 1)],
      medium[0],
      medium[Math.min(1, medium.length - 1)],
      hard[0] ?? medium[Math.min(2, medium.length - 1)] ?? exs[exs.length - 1],
    ].filter(Boolean);
    picked = exs.filter((e) => chosen.includes(e));
    if (picked.length < 4) picked = exs.slice(0, 5);
  }
  const weights = picked.map((e) => (e.difficulty === 1 ? 3 : e.difficulty === 2 ? 4 : 5));
  const total = weights.reduce((a, b) => a + b, 0);
  const points = weights.map((w) => Math.round((20 * w * 2) / total) / 2);
  let sum = points.reduce((a, b) => a + b, 0);
  let last = points.length - 1;
  while (sum !== 20 && last >= 0) {
    const diff = Math.round((20 - sum) * 2) / 2;
    points[last] = Math.max(1, points[last] + diff);
    sum = points.reduce((a, b) => a + b, 0);
    last -= 1;
  }
  const questions: ExamQuestion[] = picked.map((e, i) => ({ exerciseId: e.id, points: points[i] }));

  return {
    id: `ds-${target.id}`,
    levelId: target.levelId,
    chapterId: target.id,
    title: `DS — ${target.title}`,
    kind: "ds",
    durationMin: 55,
    description:
      "Devoir surveillé de chapitre : les exercices du chapitre, sans indice ni corrigé, avec un chronomètre. Rédige sur feuille puis saisis ta réponse finale pour chaque exercice.",
    questions,
    tags: [target.theme],
  };
}

/**
 * Deuxième DS du chapitre : construit uniquement avec les exercices
 * supplémentaires (1 application, 2 entraînements, 2 niveaux grand lycée),
 * pour un total de 20 points en 55 minutes. L'identifiant `ds2-…` laisse
 * intact le premier DS `ds-…` et les copies déjà enregistrées.
 * Les compteurs d'extras et de problèmes grands lycées restent indexés par
 * l'ancien chapitre d'origine (`origin.id`).
 */
function chapterExam2(origin: Chapter, target: ExamTarget): Exam | null {
  const extraCount = EXTRA_COUNTS[origin.id] ?? 0;
  if (extraCount < 5) return null;
  // Les extras sont suivis des problèmes « type LLG / Henry-IV » (difficulté 4),
  // eux-mêmes suivis de la banque d'entraînement (difficulté 1 à 3). On repère
  // le dernier problème de difficulté 4 pour retrouver la fin du bloc des extras
  // et ne pas modifier les DS n°2 existants.
  const grandCount = GRAND_COUNTS[origin.id] ?? 0;
  const lastGrand = origin.exercises.map((e) => e.difficulty).lastIndexOf(4);
  const bankCount = lastGrand >= 0 ? origin.exercises.length - 1 - lastGrand : 0;
  const extraEnd = origin.exercises.length - bankCount - grandCount;
  const extras = origin.exercises.slice(extraEnd - extraCount, extraEnd);
  const byDiff = (d: number) => extras.filter((e) => e.difficulty === d);
  const picked = [...byDiff(1).slice(0, 1), ...byDiff(2).slice(0, 2), ...byDiff(3).slice(0, 2)];
  if (picked.length < 5) {
    for (const ex of extras) {
      if (picked.length >= 5) break;
      if (!picked.includes(ex)) picked.push(ex);
    }
  }
  if (picked.length !== 5) return null;
  const points = [3, 4, 4, 4.5, 4.5];
  return {
    id: `ds2-${target.id}`,
    levelId: target.levelId,
    chapterId: target.id,
    title: `DS — ${target.title} (n°2)`,
    kind: "ds",
    durationMin: 55,
    description:
      "Deuxième devoir surveillé du chapitre, à dominante « niveau grand lycée » : cinq exercices inédits (application, entraînement, problèmes de synthèse), sans indice ni corrigé, avec un chronomètre.",
    questions: picked.map((e, i) => ({ exerciseId: e.id, points: points[i] })),
    tags: [target.theme, "Sujet n°2"],
  };
}

/** Exercice minimal nécessaire pour composer un DS (id, difficulté, sous-partie). */
interface DsExercise {
  id: string;
  difficulty: number;
  subpartId: string;
}

/** Barème de 20 points pour des exercices de difficultés 1 à 3 (même logique que `chapterExam`). */
function dsPoints(picked: DsExercise[]): number[] {
  const weights = picked.map((e) => (e.difficulty === 1 ? 3 : e.difficulty === 2 ? 4 : 5));
  const total = weights.reduce((a, b) => a + b, 0);
  const points = weights.map((w) => Math.round((20 * w * 2) / total) / 2);
  let sum = points.reduce((a, b) => a + b, 0);
  let last = points.length - 1;
  while (sum !== 20 && last >= 0) {
    const diff = Math.round((20 - sum) * 2) / 2;
    points[last] = Math.max(1, points[last] + diff);
    sum = points.reduce((a, b) => a + b, 0);
    last -= 1;
  }
  return points;
}

/**
 * DS d'un chapitre neuf sans pool historique : les exercices proviennent du
 * cahier d'entraînement du chapitre (20 par sous-partie). La sélection
 * répartit les exercices entre les sous-parties (round-robin par difficulté) :
 * premier DS = deux faciles, deux moyens, un exigeant ; second DS = un facile,
 * deux moyens, deux exigeants, sans réutiliser les exercices du premier.
 */
function cahierChapterExams(chapterId: string, target: ExamTarget): Exam[] {
  const chapter = cahierChapters.find((c) => c.chapterId === chapterId);
  if (!chapter) return [];
  const list: DsExercise[] = [];
  for (const part of chapter.parts) {
    for (const subpart of part.subparts) {
      for (const ex of subpart.exercises) {
        if (ex.difficulty >= 1 && ex.difficulty <= 3) {
          list.push({ id: ex.id, difficulty: ex.difficulty, subpartId: subpart.id });
        }
      }
    }
  }
  if (list.length === 0) return [];
  const pickSpread = (plan: number[], used: Set<string>): DsExercise[] => {
    const picked: DsExercise[] = [];
    const counts = new Map<string, number>();
    const candidates = (d: number) => list.filter((e) => e.difficulty === d && !used.has(e.id));
    for (const d of plan) {
      const pool = candidates(d).sort((a, b) => {
        const ca = counts.get(a.subpartId) ?? 0;
        const cb = counts.get(b.subpartId) ?? 0;
        return ca - cb;
      });
      const next = pool[0];
      if (!next) continue;
      picked.push(next);
      used.add(next.id);
      counts.set(next.subpartId, (counts.get(next.subpartId) ?? 0) + 1);
    }
    for (const e of list) {
      if (picked.length >= plan.length) break;
      if (used.has(e.id)) continue;
      picked.push(e);
      used.add(e.id);
    }
    return picked;
  };
  const used = new Set<string>();
  const firstPicked = pickSpread([1, 1, 2, 2, 3], used);
  if (firstPicked.length < 5) return [];
  const firstPoints = dsPoints(firstPicked);
  const first: Exam = {
    id: `ds-${target.id}`,
    levelId: target.levelId,
    chapterId: target.id,
    title: `DS — ${target.title}`,
    kind: "ds",
    durationMin: 55,
    description:
      "Devoir surveillé de chapitre : les exercices du chapitre, sans indice ni corrigé, avec un chronomètre. Rédige sur feuille puis saisis ta réponse finale pour chaque exercice.",
    questions: firstPicked.map((e, i) => ({ exerciseId: e.id, points: firstPoints[i] })),
    tags: [target.theme],
  };
  const exams: Exam[] = [first];
  const secondPicked = pickSpread([1, 2, 2, 3, 3], used);
  if (secondPicked.length === 5) {
    const secondPoints = [3, 4, 4, 4.5, 4.5];
    exams.push({
      id: `ds2-${target.id}`,
      levelId: target.levelId,
      chapterId: target.id,
      title: `DS — ${target.title} (n°2)`,
      kind: "ds",
      durationMin: 55,
      description:
        "Deuxième devoir surveillé du chapitre : cinq exercices inédits (application, entraînement, problèmes de synthèse), sans indice ni corrigé, avec un chronomètre.",
      questions: secondPicked.map((e, i) => ({ exerciseId: e.id, points: secondPoints[i] })),
      tags: [target.theme, "Sujet n°2"],
    });
  }
  return exams;
}

function buildFromIds(
  id: string,
  levelId: LevelId,
  title: string,
  kind: Exam["kind"],
  durationMin: number,
  description: string,
  items: [string, number][],
  tags: string[],
  chapterId?: string,
): Exam {
  return {
    id,
    levelId,
    title,
    kind,
    durationMin,
    description,
    chapterId,
    tags,
    questions: items.map(([exerciseId, points]) => ({ exerciseId, points })),
  };
}

/**
 * Table d'alias des DS de chapitre : ancien identifiant (`ds-<ancienChapitre>`
 * ou `ds2-<ancienChapitre>`) → identifiant du DS du chapitre réorganisé qui
 * reprend les exercices de l'ancien chapitre. Seuls les anciens chapitres
 * fusionnés dans un autre chapitre (ou renommés) sont aliasés : leur DS garde
 * les mêmes questions, rattachées au nouveau chapitre. Les identifiants hors
 * DS (DS blancs, devoirs type grands lycées, concours) restent inchangés.
 */
export const examAliases: Record<string, string> = {};

/**
 * DS de chapitre des 46 chapitres réorganisés : un DS (et un DS n°2) par
 * chapitre disposant d'un pool d'exercices, construit sur le premier ancien
 * chapitre du pool (celui dont l'identifiant est conservé quand il existe).
 * Les chapitres nouveaux sans pool n'ont pas encore d'exercices, donc pas de DS.
 */
const chapterExams: Exam[] = [];
for (const spec of allSpecs) {
  const pools = spec.exercisePools ?? [];
  const target: ExamTarget = { id: spec.id, title: spec.title, levelId: spec.levelId, theme: spec.theme };
  if (pools.length === 0) {
    chapterExams.push(...cahierChapterExams(spec.id, target));
    continue;
  }
  const originId = pools[0];
  const origin = sourceById[originId]?.chapter;
  if (!origin) throw new Error(`Pool d'exercices inconnu pour le DS : ${originId} (chapitre ${spec.id})`);
  const first = chapterExam(origin, target);
  const second = chapterExam2(origin, target);
  if (first) chapterExams.push(first);
  if (second) chapterExams.push(second);
  for (const oldId of pools) {
    if (oldId === spec.id) continue;
    if (first) examAliases[`ds-${oldId}`] = `ds-${spec.id}`;
    if (second) examAliases[`ds2-${oldId}`] = `ds2-${spec.id}`;
  }
}

/**
 * Définitions historiques des DS des chapitres fusionnés ou renommés : elles
 * ne figurent pas dans la liste des épreuves (`exams`), mais restent
 * résolubles via `examMap` pour rouvrir une copie enregistrée sous l'ancien
 * identifiant (`ds-…` ou `ds2-…`) avec ses questions et son barème d'origine.
 */
export const legacyExams: Record<string, Exam> = {};
for (const from of Object.keys(examAliases)) {
  const isDs2 = from.startsWith("ds2-");
  const oldId = isDs2 ? from.slice(4) : from.slice(3);
  const origin = sourceById[oldId]?.chapter;
  if (!origin) continue;
  const target: ExamTarget = { id: oldId, title: origin.title, levelId: origin.levelId, theme: origin.theme };
  const built = isDs2 ? chapterExam2(origin, target) : chapterExam(origin, target);
  if (built) legacyExams[built.id] = built;
}

/** Identifiants d'examens à regrouper sous `examId` : l'identifiant courant et ses anciens alias. */
export function examIdGroup(examId: string): string[] {
  const ids = [examId];
  for (const [from, to] of Object.entries(examAliases)) if (to === examId) ids.push(from);
  return ids;
}

/** Résout un identifiant d'examen (ancien identifiant aliasé ou courant) vers l'identifiant courant. */
export function resolveExamId(examId: string): string {
  let cur = examId;
  for (let i = 0; i < 5 && examAliases[cur]; i++) cur = examAliases[cur];
  return cur;
}

export function buildExams(): Exam[] {
  const blancs: Exam[] = [
    // ----------------------------- Seconde -----------------------------
    buildFromIds(
      "blanc-2de-1",
      "seconde",
      "DS blanc — Seconde n°1",
      "blanc",
      60,
      "Premier DS blanc de l'année : logique, réels, arithmétique, calcul algébrique. Sans calculatrice, comme en classe.",
      [
        ["2nde-logique-ex2", 3],
        ["2nde-reels-ex2", 3],
        ["2nde-arithmetique-ex4", 3],
        ["2nde-calcul-ex1", 4],
        ["2nde-calcul-ex6", 4],
        ["2nde-reels-ex5", 3],
      ],
      ["Trimestre 1"],
    ),
    buildFromIds(
      "blanc-2de-2",
      "seconde",
      "DS blanc — Seconde n°2",
      "blanc",
      60,
      "Deuxième DS blanc : vecteurs, droites, fonctions de référence, variations et statistiques.",
      [
        ["2nde-vecteurs-ex3", 3],
        ["2nde-droites-ex2", 3],
        ["2nde-fonctions-ex3", 3],
        ["2nde-variations-ex4", 4],
        ["2nde-statistiques-ex3", 3],
        ["2nde-equations-ex6", 4],
      ],
      ["Trimestre 2"],
    ),
    buildFromIds(
      "blanc-2de-3",
      "seconde",
      "DS blanc — Seconde n°3",
      "blanc",
      60,
      "DS blanc de fin d'année : un peu de tout le programme de Seconde, avec des exercices de synthèse.",
      [
        ["2nde-equations-ex5", 4],
        ["2nde-vecteurs-ex4", 4],
        ["2nde-fonctions-ex6", 3],
        ["2nde-variations-ex2", 3],
        ["2nde-probabilites-ex5", 3],
        ["2nde-python-ex1", 3],
      ],
      ["Révisions", "Année complète"],
    ),
    // ----------------------------- Première -----------------------------
    buildFromIds(
      "blanc-1re-ds1",
      "premiere",
      "DS — Première spé n°1",
      "blanc",
      60,
      "DS de milieu de premier trimestre : second degré, suites et dérivation, sans calculatrice.",
      [
        ["1re-second-degre-ex6", 5],
        ["1re-suites-ex3", 4],
        ["1re-suites-ex6", 4],
        ["1re-derivation-ex2", 3],
        ["1re-derivation-ex4", 4],
      ],
      ["Trimestre 1"],
    ),
    buildFromIds(
      "blanc-1re-ds2",
      "premiere",
      "DS — Première spé n°2",
      "blanc",
      60,
      "DS de fin de premier trimestre : dérivation, trigonométrie et probabilités conditionnelles.",
      [
        ["1re-etude-fonctions-ex4", 4],
        ["1re-etude-fonctions-ex6", 4],
        ["1re-trigonometrie-ex3", 3],
        ["1re-trigonometrie-ex6", 3],
        ["1re-probabilites-conditionnelles-ex4", 3],
        ["1re-probabilites-conditionnelles-ex5", 3],
      ],
      ["Trimestre 2"],
    ),
    buildFromIds(
      "blanc-1re-anticip1",
      "premiere",
      "Épreuve anticipée blanche n°1",
      "anticipe",
      120,
      "Conditions réelles de l'épreuve anticipée de juin 2027 : 2 h, sans calculatrice, 6 points d'automatismes (QCM) et 14 points d'exercices. Note : les automatismes se traitent rapidement ; garde au moins 90 minutes pour les exercices rédigés.",
      [
        ["1re-second-degre-ex5", 2],
        ["1re-suites-ex4", 2],
        ["1re-derivation-ex5", 2],
        ["1re-second-degre-ex7", 4],
        ["1re-suites-ex6", 3],
        ["1re-derivation-ex6", 4],
        ["1re-probabilites-conditionnelles-ex5", 3],
      ],
      ["Épreuve anticipée", "Sans calculatrice"],
    ),
    buildFromIds(
      "blanc-1re-anticip2",
      "premiere",
      "Épreuve anticipée blanche n°2",
      "anticipe",
      120,
      "Deuxième épreuve anticipée blanche : automatismes (produit scalaire, probabilités, loi binomiale) puis quatre exercices d'application sur tout le programme.",
      [
        ["1re-produit-scalaire-ex3", 2],
        ["1re-probabilites-conditionnelles-ex3", 2],
        ["1re-variables-aleatoires-ex4", 2],
        ["1re-etude-fonctions-ex4", 4],
        ["1re-trigonometrie-ex6", 3],
        ["1re-produit-scalaire-ex6", 3],
        ["1re-variables-aleatoires-ex6", 4],
      ],
      ["Épreuve anticipée", "Sans calculatrice"],
    ),
    // ----------------------------- Terminale -----------------------------
    buildFromIds(
      "blanc-tle-1",
      "terminale",
      "DS blanc — Terminale spé n°1",
      "blanc",
      90,
      "Premier DS blanc de Terminale : suites, continuité, convexité et logarithme.",
      [
        ["tle-suites-limites-ex3", 3],
        ["tle-suites-limites-ex5", 3],
        ["tle-continuite-ex3", 4],
        ["tle-derivation-convexite-ex4", 3],
        ["tle-logarithme-ex6", 4],
        ["tle-logarithme-ex5", 3],
      ],
      ["Trimestre 1"],
    ),
    buildFromIds(
      "blanc-tle-2",
      "terminale",
      "DS blanc — Terminale spé n°2",
      "blanc",
      90,
      "Deuxième DS blanc : exponentielle, calcul intégral, géométrie dans l'espace et probabilités.",
      [
        ["tle-exponentielle-ex6", 4],
        ["tle-integration-ex5", 4],
        ["tle-integration-ex4", 3],
        ["tle-espace-ex3", 3],
        ["tle-probabilites-ex5", 3],
        ["tle-probabilites-ex3", 3],
      ],
      ["Trimestre 2"],
    ),
    buildFromIds(
      "blanc-tle-3",
      "terminale",
      "DS blanc — Terminale spé n°3",
      "blanc",
      120,
      "DS blanc de révision générale avant l'épreuve de spécialité : six exercices balayant l'analyse, la géométrie et les probabilités.",
      [
        ["tle-suites-limites-ex3", 3],
        ["tle-continuite-ex6", 3],
        ["tle-derivation-convexite-ex2", 3],
        ["tle-integration-ex4", 3],
        ["tle-espace-ex5", 4],
        ["tle-exponentielle-ex4", 4],
      ],
      ["Révisions", "Épreuve de spécialité"],
    ),
    // ----------------------------- Expertes -----------------------------
    buildFromIds(
      "blanc-exp-1",
      "expertes",
      "DS blanc — Maths expertes n°1",
      "blanc",
      90,
      "Complexes (forme algébrique, argument, géométrie) et arithmétique (congruences, Bézout).",
      [
        ["exp-complexes-algebrique-ex4", 3],
        ["exp-complexes-algebrique-ex5", 3],
        ["exp-complexes-geometrie-ex5", 4],
        ["exp-arithmetique-congruences-ex6", 3],
        ["exp-arithmetique-bezout-ex3", 4],
        ["exp-arithmetique-bezout-ex5", 3],
      ],
      ["Trimestre 1"],
    ),
    buildFromIds(
      "blanc-exp-2",
      "expertes",
      "DS blanc — Maths expertes n°2",
      "blanc",
      90,
      "Deuxième DS blanc : géométrie complexe, équations diophantiennes, matrices, graphes et chaînes de Markov.",
      [
        ["exp-complexes-geometrie-ex5", 4],
        ["exp-arithmetique-bezout-ex5", 3],
        ["exp-matrices-ex3", 3],
        ["exp-matrices-ex5", 4],
        ["exp-graphes-markov-ex4", 3],
        ["exp-graphes-markov-ex6", 3],
      ],
      ["Trimestre 2"],
    ),
    buildFromIds(
      "blanc-exp-concours",
      "expertes",
      "Concours blanc — Maths expertes",
      "concours",
      120,
      "Concours blanc de niveau exigeant : six exercices de synthèse pour préparer les épreuves des grands lycées.",
      [
        ["exp-complexes-geometrie-ex6", 3],
        ["exp-complexes-geometrie-ex4", 3],
        ["exp-arithmetique-congruences-ex1", 3],
        ["exp-arithmetique-bezout-ex4", 4],
        ["exp-matrices-ex5", 4],
        ["exp-graphes-markov-ex4", 3],
      ],
      ["Concours", "Synthèse"],
    ),
    // ------------------- Nouvelle série de DS (exercices inédits) -------------------
    // Seconde
    buildFromIds(
      "blanc-2de-4",
      "seconde",
      "DS blanc — Seconde n°4",
      "blanc",
      60,
      "DS blanc de premier trimestre : logique, valeur absolue, arithmétique et calcul algébrique, avec des questions de synthèse.",
      [
        ["2nde-arithmetique-ex8", 2],
        ["2nde-logique-ex8", 3],
        ["2nde-reels-ex10", 4],
        ["2nde-calcul-ex12", 4],
        ["2nde-arithmetique-ex11", 3],
        ["2nde-logique-ex10", 4],
      ],
      ["Trimestre 1", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-2de-5",
      "seconde",
      "DS blanc — Seconde n°5",
      "blanc",
      60,
      "DS blanc de deuxième trimestre : équations, vecteurs, droites et fonctions, avec un problème de minimum et une configuration vectorielle.",
      [
        ["2nde-equations-ex8", 2],
        ["2nde-vecteurs-ex9", 3],
        ["2nde-droites-ex10", 3],
        ["2nde-fonctions-ex12", 4],
        ["2nde-vecteurs-ex11", 4],
        ["2nde-equations-ex12", 4],
      ],
      ["Trimestre 2", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-2de-6",
      "seconde",
      "DS blanc — Seconde n°6",
      "blanc",
      60,
      "DS blanc de troisième trimestre : variations, statistiques, probabilités conditionnelles et lecture d'un algorithme Python.",
      [
        ["2nde-statistiques-ex8", 2],
        ["2nde-variations-ex9", 3],
        ["2nde-variations-ex12", 4],
        ["2nde-statistiques-ex11", 4],
        ["2nde-probabilites-ex11", 4],
        ["2nde-python-ex11", 3],
      ],
      ["Trimestre 3", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-2de-7",
      "seconde",
      "DS blanc — Seconde n°7 (révision générale)",
      "blanc",
      90,
      "DS de révision générale de fin d'année : six exercices exigeants balayant l'algèbre, les vecteurs, les probabilités, l'arithmétique et les statistiques.",
      [
        ["2nde-fonctions-ex11", 4],
        ["2nde-vecteurs-ex13", 3],
        ["2nde-calcul-ex13", 3],
        ["2nde-arithmetique-ex12", 3],
        ["2nde-probabilites-ex12", 4],
        ["2nde-statistiques-ex13", 3],
      ],
      ["Révisions", "Année complète", "Sujet inédit"],
    ),
    // Première
    buildFromIds(
      "blanc-1re-ds3",
      "premiere",
      "DS — Première spé n°3",
      "blanc",
      60,
      "DS de deuxième trimestre : trigonométrie, produit scalaire, probabilités conditionnelles et espérance d'un jeu.",
      [
        ["1re-trigonometrie-ex7", 2],
        ["1re-produit-scalaire-ex8", 3],
        ["1re-probabilites-conditionnelles-ex8", 3],
        ["1re-trigonometrie-ex12", 4],
        ["1re-produit-scalaire-ex11", 4],
        ["1re-variables-aleatoires-ex11", 4],
      ],
      ["Trimestre 2", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-1re-ds4",
      "premiere",
      "DS — Première spé n°4",
      "blanc",
      60,
      "DS de fin d'année : second degré, suites, dérivation et optimisation, avec un problème de clôture et une équation paramétrique.",
      [
        ["1re-suites-ex8", 2],
        ["1re-second-degre-ex9", 3],
        ["1re-derivation-ex9", 3],
        ["1re-suites-ex13", 4],
        ["1re-etude-fonctions-ex10", 4],
        ["1re-second-degre-ex11", 4],
      ],
      ["Trimestre 3", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-1re-anticip3",
      "premiere",
      "Épreuve anticipée blanche n°3",
      "anticipe",
      120,
      "Épreuve anticipée blanche dans les conditions de juin 2027 : 2 h, sans calculatrice, 6 points d'automatismes (six questions courtes) puis 14 points d'exercices rédigés.",
      [
        ["1re-second-degre-ex8", 1],
        ["1re-suites-ex8", 1],
        ["1re-derivation-ex7", 1],
        ["1re-trigonometrie-ex7", 1],
        ["1re-produit-scalaire-ex7", 1],
        ["1re-variables-aleatoires-ex7", 1],
        ["1re-etude-fonctions-ex12", 4],
        ["1re-suites-ex12", 4],
        ["1re-trigonometrie-ex10", 3],
        ["1re-probabilites-conditionnelles-ex10", 3],
      ],
      ["Épreuve anticipée", "Sans calculatrice", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-1re-anticip4",
      "premiere",
      "Épreuve anticipée blanche n°4",
      "anticipe",
      120,
      "Quatrième épreuve anticipée blanche : automatismes variés (second degré, trigonométrie, produit scalaire, probabilités) puis quatre exercices de synthèse sur tout le programme.",
      [
        ["1re-second-degre-ex10", 1],
        ["1re-etude-fonctions-ex7", 1],
        ["1re-trigonometrie-ex8", 1],
        ["1re-produit-scalaire-ex9", 1],
        ["1re-probabilites-conditionnelles-ex7", 1],
        ["1re-variables-aleatoires-ex8", 1],
        ["1re-second-degre-ex13", 4],
        ["1re-derivation-ex10", 3],
        ["1re-produit-scalaire-ex12", 3],
        ["1re-variables-aleatoires-ex12", 4],
      ],
      ["Épreuve anticipée", "Sans calculatrice", "Sujet inédit"],
    ),
    // Terminale
    buildFromIds(
      "blanc-tle-4",
      "terminale",
      "DS blanc — Terminale spé n°4",
      "blanc",
      90,
      "DS blanc de premier trimestre : suites et limites, continuité, convexité et logarithme.",
      [
        ["tle-suites-limites-ex7", 2],
        ["tle-continuite-ex9", 3],
        ["tle-logarithme-ex9", 3],
        ["tle-suites-limites-ex11", 4],
        ["tle-derivation-convexite-ex12", 4],
        ["tle-logarithme-ex10", 4],
      ],
      ["Trimestre 1", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-tle-5",
      "terminale",
      "DS blanc — Terminale spé n°5",
      "blanc",
      90,
      "DS blanc de deuxième trimestre : exponentielle, calcul intégral, géométrie dans l'espace et échantillonnage.",
      [
        ["tle-exponentielle-ex7", 2],
        ["tle-integration-ex9", 3],
        ["tle-espace-ex8", 3],
        ["tle-exponentielle-ex9", 4],
        ["tle-integration-ex11", 4],
        ["tle-probabilites-ex11", 4],
      ],
      ["Trimestre 2", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-tle-6",
      "terminale",
      "DS blanc — Terminale spé n°6 (type épreuve de spécialité)",
      "blanc",
      120,
      "DS blanc calqué sur l'épreuve de spécialité : quatre exercices de synthèse (limites, dérivation et convexité, géométrie dans l'espace, probabilités et échantillonnage) notés 5 points chacun.",
      [
        ["tle-continuite-ex12", 5],
        ["tle-derivation-convexite-ex11", 5],
        ["tle-espace-ex12", 5],
        ["tle-probabilites-ex12", 5],
      ],
      ["Épreuve de spécialité", "Synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-tle-7",
      "terminale",
      "DS blanc — Terminale spé n°7 (révision générale)",
      "blanc",
      120,
      "DS de révision générale avant l'épreuve : suites, exponentielle, intégration, espace, logarithme et probabilités.",
      [
        ["tle-suites-limites-ex12", 4],
        ["tle-exponentielle-ex11", 3],
        ["tle-integration-ex12", 4],
        ["tle-espace-ex11", 3],
        ["tle-logarithme-ex12", 3],
        ["tle-probabilites-ex10", 3],
      ],
      ["Révisions", "Épreuve de spécialité", "Sujet inédit"],
    ),
    // Maths expertes
    buildFromIds(
      "blanc-exp-3",
      "expertes",
      "DS blanc — Maths expertes n°3",
      "blanc",
      90,
      "DS blanc de premier trimestre : nombres complexes (calcul, module, argument), congruences et coefficient de Bézout.",
      [
        ["exp-complexes-algebrique-ex7", 2],
        ["exp-complexes-geometrie-ex8", 3],
        ["exp-arithmetique-congruences-ex8", 3],
        ["exp-complexes-algebrique-ex12", 4],
        ["exp-complexes-geometrie-ex11", 4],
        ["exp-arithmetique-bezout-ex8", 4],
      ],
      ["Trimestre 1", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-exp-4",
      "expertes",
      "DS blanc — Maths expertes n°4",
      "blanc",
      90,
      "DS blanc de deuxième trimestre : matrices et suites récurrentes, chaînes de Markov, congruences et théorème de Fermat.",
      [
        ["exp-matrices-ex7", 2],
        ["exp-graphes-markov-ex9", 3],
        ["exp-arithmetique-congruences-ex11", 3],
        ["exp-matrices-ex10", 4],
        ["exp-graphes-markov-ex10", 4],
        ["exp-arithmetique-bezout-ex10", 4],
      ],
      ["Trimestre 2", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-exp-concours2",
      "expertes",
      "Concours blanc — Maths expertes n°2",
      "concours",
      120,
      "Deuxième concours blanc de niveau exigeant : complexes et géométrie, système de congruences, Bézout, diagonalisation d'une matrice et marche aléatoire.",
      [
        ["exp-complexes-algebrique-ex9", 4],
        ["exp-complexes-geometrie-ex12", 4],
        ["exp-arithmetique-congruences-ex9", 3],
        ["exp-arithmetique-bezout-ex8", 3],
        ["exp-matrices-ex10", 3],
        ["exp-graphes-markov-ex10", 3],
      ],
      ["Concours", "Synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "blanc-exp-concours3",
      "expertes",
      "Concours blanc — Maths expertes n°3",
      "concours",
      120,
      "Troisième concours blanc : équation avec conjugué, triangle équilatéral, système de congruences, équation diophantienne, chemins dans un graphe complet et marche aléatoire sur un arbre.",
      [
        ["exp-complexes-algebrique-ex11", 3],
        ["exp-complexes-geometrie-ex11", 3],
        ["exp-arithmetique-congruences-ex12", 3],
        ["exp-arithmetique-bezout-ex9", 3],
        ["exp-matrices-ex11", 4],
        ["exp-graphes-markov-ex11", 4],
      ],
      ["Concours", "Synthèse", "Sujet inédit"],
    ),
    // ------------- Devoirs types LLG / Henry-IV (problèmes inédits) -------------
    // Seconde
    buildFromIds(
      "grand-2de-1",
      "seconde",
      "Devoir type LLG / Henry-IV — Seconde n°1",
      "grand",
      120,
      "Devoir de deux heures calqué sur le niveau et le format des grands lycées (LLG, Henry-IV) : quatre problèmes inédits à questions enchaînées (logique, valeur absolue, arithmétique, radicaux). Sujet original, non officiel.",
      [
        ["2nde-logique-ex13", 5],
        ["2nde-reels-ex13", 5],
        ["2nde-arithmetique-ex14", 5],
        ["2nde-calcul-ex14", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "grand-2de-2",
      "seconde",
      "Devoir type LLG / Henry-IV — Seconde n°2",
      "grand",
      120,
      "Deuxième devoir type grands lycées en Seconde : quatre problèmes inédits (équations et sommes, configurations vectorielles, variations, probabilités et jeu équitable). Sujet original, non officiel.",
      [
        ["2nde-equations-ex14", 5],
        ["2nde-vecteurs-ex14", 5],
        ["2nde-variations-ex14", 5],
        ["2nde-probabilites-ex14", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    // Première
    buildFromIds(
      "grand-1re-1",
      "premiere",
      "Devoir type LLG / Henry-IV — Première spé n°1",
      "grand",
      120,
      "Devoir type grands lycées en Première : quatre problèmes inédits de deux heures (second degré et paramètre, suite arithmético-géométrique, tangente et intersection, optimisation d'une aire). Sujet original, non officiel.",
      [
        ["1re-second-degre-ex14", 5],
        ["1re-suites-ex14", 5],
        ["1re-derivation-ex13", 5],
        ["1re-etude-fonctions-ex13", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "grand-1re-2",
      "premiere",
      "Devoir type LLG / Henry-IV — Première spé n°2",
      "grand",
      120,
      "Deuxième devoir type grands lycées : quatre problèmes inédits (équation trigonométrique, produit scalaire et cercle circonscrit, arbre pondéré, loi binomiale et variance). Sujet original, non officiel.",
      [
        ["1re-trigonometrie-ex13", 5],
        ["1re-produit-scalaire-ex13", 5],
        ["1re-probabilites-conditionnelles-ex13", 5],
        ["1re-variables-aleatoires-ex13", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "grand-1re-3",
      "premiere",
      "Devoir type LLG / Henry-IV — Première spé n°3 (révision générale)",
      "grand",
      150,
      "Devoir de révision générale type grands lycées : cinq problèmes inédits (second degré, suites, trigonométrie, produit scalaire, loi binomiale), notés 4 points chacun. Sujet original, non officiel.",
      [
        ["1re-second-degre-ex15", 4],
        ["1re-suites-ex15", 4],
        ["1re-trigonometrie-ex14", 4],
        ["1re-produit-scalaire-ex14", 4],
        ["1re-variables-aleatoires-ex14", 4],
      ],
      ["Type LLG / Henry-IV", "Révisions", "Sujet inédit"],
    ),
    // Terminale
    buildFromIds(
      "grand-tle-1",
      "terminale",
      "Devoir type LLG / Henry-IV — Terminale spé n°1",
      "grand",
      180,
      "Devoir de trois heures type grands lycées : quatre problèmes inédits (suite homographique, TVI et encadrement, convexité et inégalités, équation et inéquation logarithmiques). Sujet original, non officiel.",
      [
        ["tle-suites-limites-ex13", 5],
        ["tle-continuite-ex13", 5],
        ["tle-derivation-convexite-ex13", 5],
        ["tle-logarithme-ex13", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "grand-tle-2",
      "terminale",
      "Devoir type LLG / Henry-IV — Terminale spé n°2",
      "grand",
      180,
      "Deuxième devoir type grands lycées : quatre problèmes inédits (changement de variable exponentiel, intégrations par parties, plan et tétraèdre, loi binomiale). Sujet original, non officiel.",
      [
        ["tle-exponentielle-ex13", 5],
        ["tle-integration-ex13", 5],
        ["tle-espace-ex13", 5],
        ["tle-probabilites-ex13", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "grand-tle-3",
      "terminale",
      "Devoir type LLG / Henry-IV — Terminale spé n°3 (type épreuve de spécialité)",
      "grand",
      240,
      "Devoir de quatre heures calqué sur l'épreuve de spécialité et le niveau des grands lycées : cinq problèmes inédits (suite avec racine carrée, x·e^(−x), valeur moyenne du logarithme, intersection droite-plan, tirage et combinaisons), notés 4 points chacun. Sujet original, non officiel.",
      [
        ["tle-suites-limites-ex14", 4],
        ["tle-derivation-convexite-ex14", 4],
        ["tle-integration-ex14", 4],
        ["tle-espace-ex14", 4],
        ["tle-probabilites-ex14", 4],
      ],
      ["Type LLG / Henry-IV", "Épreuve de spécialité", "Sujet inédit"],
    ),
    // Maths expertes
    buildFromIds(
      "grand-exp-1",
      "expertes",
      "Devoir type LLG / Henry-IV — Maths expertes n°1",
      "grand",
      180,
      "Devoir type grands lycées en Maths expertes : quatre problèmes inédits (puissance d'un quotient complexe, triangle équilatéral, système de congruences, diagonalisation et puissance de matrice). Sujet original, non officiel.",
      [
        ["exp-complexes-algebrique-ex13", 5],
        ["exp-complexes-geometrie-ex13", 5],
        ["exp-arithmetique-congruences-ex14", 5],
        ["exp-matrices-ex14", 5],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
    buildFromIds(
      "grand-exp-2",
      "expertes",
      "Devoir type LLG / Henry-IV — Maths expertes n°2",
      "grand",
      180,
      "Deuxième devoir type grands lycées en Maths expertes : cinq problèmes inédits (équation avec conjugué, triangle rectangle isocèle, équation diophantienne, puissances d'une matrice de Fibonacci, marche aléatoire sur un cycle), notés 4 points chacun. Sujet original, non officiel.",
      [
        ["exp-complexes-algebrique-ex14", 4],
        ["exp-complexes-geometrie-ex14", 4],
        ["exp-arithmetique-bezout-ex14", 4],
        ["exp-matrices-ex13", 4],
        ["exp-graphes-markov-ex14", 4],
      ],
      ["Type LLG / Henry-IV", "Problèmes de synthèse", "Sujet inédit"],
    ),
  ];

  return [...chapterExams, ...blancs];
}
