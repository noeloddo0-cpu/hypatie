import catalogUrl from "virtual:hypatie-data/catalog";
import bankUrl from "virtual:hypatie-data/bank";
import type { Exam, Level } from "../types";
import type { CahierExerciseInput } from "../cahier/types";
import { fetchJson } from "./fetchJson";

export interface CatalogSnapshot {
  levels: Level[];
  exams: Exam[];
  legacyExams: Record<string, Exam>;
  examAliases: Record<string, string>;
}

export type BankByChapter = Record<string, Record<string, CahierExerciseInput[]>>;

/**
 * Les deux instantanés du démarrage (catalogue et banque d'énoncés) sont
 * demandés en même temps : le navigateur les télécharge et les décode en
 * parallèle, et `index.html` les précharge dès l'ouverture de la page.
 */
export const catalogPromise: Promise<CatalogSnapshot> = fetchJson<CatalogSnapshot>(catalogUrl);
export const bankPromise: Promise<BankByChapter> = fetchJson<BankByChapter>(bankUrl);
