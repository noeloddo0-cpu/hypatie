import catalogUrl from "virtual:hypatie-data/catalog";
import type { Exam, Level } from "../types";
import { fetchJson } from "./fetchJson";

export interface CatalogSnapshot {
  levels: Level[];
  exams: Exam[];
  legacyExams: Record<string, Exam>;
  examAliases: Record<string, string>;
}

/**
 * Catalogue complet (parcours, cours, exercices et examens), chargé une fois
 * au démarrage sous forme de JSON plutôt que sous forme de code JavaScript.
 */
export const catalog: CatalogSnapshot = await fetchJson<CatalogSnapshot>(catalogUrl);
