/**
 * Parseur du cours en sous-parties (notions en gras).
 *
 * Copie fidèle de l'algorithme qui a produit le plan d'origine du cahier
 * (`cahier-outline.ts`) : appliqué aux chapitres réservoirs, il reproduit
 * exactement les 1 713 sous-parties du plan de référence.
 */

const ws = (s: string) => s.replace(/\s+/g, " ").trim();
const noPeriod = (s: string) => ws(s).replace(/[.:]\s*$/, "").trim();

export type BlockKind = "attach" | "generic" | "notion";

export function classify(raw: string): BlockKind {
  const h = noPeriod(raw);
  const low = h.toLowerCase();
  if (
    /^(exemples?|d[ée]monstrations?|preuves?|v[ée]rification|justification|remarques?|pi[èe]ges?|erreurs?|attention|conseils?|astuces?|applications?)\b/.test(
      low,
    )
  )
    return "attach";
  if (/^m[ée]thode( pratique| g[ée]n[ée]rale| de r[ée]solution| de lecture)?$/i.test(h)) return "attach";
  if (/^cas particuliers?$/i.test(h)) return "attach";
  if (
    /^(d[ée]finitions?|th[ée]or[èe]mes?|propri[ée]t[ée]s?|formules?|vocabulaire|notations?|rappels?|lois?|cons[ée]quences?( imm[ée]diates| utiles)?|pr[ée]requis|objectifs?|attentes?|ce que .*|[àa] la fin du chapitre.*|plan du chapitre|pourquoi .*)$/i.test(
      h,
    )
  )
    return "generic";
  return "notion";
}

/** Titre de partie : sans le numéro de section (« 1. … » → « … »). */
export function cleanSectionTitle(t: string): string {
  return ws(t).replace(/^\d+\.\s*/, "");
}

/** Titre de notion : sans la puce de niveau (« 1) », « A. ») ni le point final. */
export function cleanNotionTitle(raw: string): string {
  return noPeriod(raw)
    .replace(/^(?:[0-9]+[).]|[A-Za-z]\.)\s+/, "")
    .trim();
}

export interface ParsedSubpart {
  title: string;
  text: string;
}

/** Parse une section de cours en sous-parties. */
export function parseSection(body: string, sectionTitle: string): ParsedSubpart[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const headIdx: { raw: string; line: number }[] = [];
  lines.forEach((line, i) => {
    const m = line.match(/^\*\*([^*\n]{2,140})\*\*/);
    if (m) headIdx.push({ raw: m[1], line: i });
  });
  const preamble = lines.slice(0, headIdx.length ? headIdx[0].line : lines.length).join("\n").trim();
  const blocks = headIdx.map((h, k) => ({
    raw: h.raw,
    line: h.line,
    kind: classify(h.raw),
    text: lines.slice(h.line, k + 1 < headIdx.length ? headIdx[k + 1].line : lines.length).join("\n").trim(),
  }));

  const subs: { title: string; chunks: string[] }[] = [];
  let pending: string[] = preamble ? [preamble] : [];
  const fallbackTitle = cleanSectionTitle(sectionTitle);
  const startSub = (title: string) => {
    const chunks = pending.length ? pending : [];
    pending = [];
    subs.push({ title, chunks: [...chunks] });
  };
  const last = () => subs[subs.length - 1];

  for (const b of blocks) {
    if (b.kind === "notion") {
      startSub(cleanNotionTitle(b.raw));
      last().chunks.push(b.text);
    } else if (subs.length === 0) {
      startSub(fallbackTitle);
      last().chunks.push(b.text);
    } else {
      last().chunks.push(b.text);
    }
  }
  if (subs.length === 0) subs.push({ title: fallbackTitle, chunks: [body.trim()] });
  return subs.map((s) => ({ title: s.title, text: s.chunks.join("\n\n").trim() }));
}
