import { catalogPromise, type CatalogSnapshot } from "./snapshot";

export type { CatalogSnapshot } from "./snapshot";

/**
 * Catalogue complet (parcours, cours, exercices et examens), chargé une fois
 * au démarrage sous forme de JSON plutôt que sous forme de code JavaScript.
 */
export const catalog: CatalogSnapshot = await catalogPromise;
