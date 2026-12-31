import bankUrl from "virtual:hypatie-data/bank";
import type { CahierExerciseInput } from "../cahier/types";
import { fetchJson } from "./fetchJson";

export type BankByChapter = Record<string, Record<string, CahierExerciseInput[]>>;

/**
 * Banque d'énoncés du cahier d'entraînement (sans les corrigés, chargés à la
 * demande par chapitre), chargée une fois sous forme de JSON.
 */
export const bankByChapter: BankByChapter = await fetchJson<BankByChapter>(bankUrl);
