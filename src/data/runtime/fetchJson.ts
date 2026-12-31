/** Télécharge et parse un instantané JSON local (fichier émis par `vite-plugins/data-assets.mjs`). */
export async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Chargement des données impossible (${response.status}).`);
  }
  return (await response.json()) as T;
}
