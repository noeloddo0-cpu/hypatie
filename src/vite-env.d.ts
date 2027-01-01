/// <reference types="vite/client" />

/**
 * Modules virtuels produits par `vite-plugins/data-assets.mjs` : ils exposent
 * les URL des instantanés JSON générés à la compilation à partir de
 * `src/data` (catalogue, banque du cahier, corrigés par chapitre).
 */
declare module "virtual:hypatie-data/catalog" {
  const url: string;
  export default url;
}

declare module "virtual:hypatie-data/bank" {
  const url: string;
  export default url;
}

declare module "virtual:hypatie-data/solutions" {
  const urls: Record<string, string>;
  export default urls;
}

declare module "virtual:hypatie-data/paper-solutions" {
  const urls: Record<string, string>;
  export default urls;
}
