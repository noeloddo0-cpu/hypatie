import { catalog } from "./runtime/catalog";
import type { Exam } from "./types";

/**
 * Table d'alias des DS de chapitre : ancien identifiant (`ds-<ancienChapitre>`
 * ou `ds2-<ancienChapitre>`) → identifiant du DS du chapitre réorganisé.
 * Construite à la compilation avec les examens (voir `src/data/source/exams.ts`).
 */
export const examAliases: Record<string, string> = catalog.examAliases;

/** Définitions historiques des DS des chapitres fusionnés ou renommés. */
export const legacyExams: Record<string, Exam> = catalog.legacyExams;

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
