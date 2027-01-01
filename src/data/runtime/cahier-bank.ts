import { bankPromise, type BankByChapter } from "./snapshot";

export type { BankByChapter } from "./snapshot";

/**
 * Banque d'énoncés du cahier d'entraînement (sans les corrigés, chargés à la
 * demande par chapitre), chargée une fois sous forme de JSON.
 */
export const bankByChapter: BankByChapter = await bankPromise;
