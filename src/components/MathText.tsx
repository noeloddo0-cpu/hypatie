import { memo, useMemo, type ReactNode } from "react";
import katex from "katex";
import { cn } from "../lib/utils";

/**
 * Rendu d'un contenu « markdown allégé » utilisé par les cours, méthodes,
 * énoncés et corrigés :
 * - `$$...$$` : mathématiques en mode bloc (peuvent contenir des retours à la ligne) ;
 * - `$...$` : mathématiques en ligne ;
 * - `**gras**`, `*italique*`, `` `code` ``, `[code]...[/code]` pour les blocs de code ;
 * - listes `- `, listes numérotées `1. `, citations `> `, paragraphes.
 */

// Cache borné du HTML KaTeX. Un chapitre de cours produit plus de 2,5 millions
// de caractères de HTML (MathML compris) : plafonner en nombre d'entrées ne
// suffit pas, on plafonne donc aussi le volume total retenu (~2,4 Mo au pire).
// Au-delà, on retire les plus anciennes formules (FIFO) ; le HTML des formules
// encore affichées reste de toute façon porté par les éléments React montés.
const KATEX_CACHE_MAX_ENTRIES = 1800;
const KATEX_CACHE_MAX_CHARS = 1_200_000;
const katexCache = new Map<string, string>();
let katexCacheChars = 0;

function cacheKatex(key: string, html: string): void {
  const entryChars = key.length + html.length;
  if (entryChars > KATEX_CACHE_MAX_CHARS) return;
  katexCache.set(key, html);
  katexCacheChars += entryChars;
  while (katexCache.size > KATEX_CACHE_MAX_ENTRIES || katexCacheChars > KATEX_CACHE_MAX_CHARS) {
    const oldest = katexCache.keys().next().value;
    if (oldest === undefined) break;
    const evicted = katexCache.get(oldest);
    katexCache.delete(oldest);
    katexCacheChars -= oldest.length + (evicted?.length ?? 0);
  }
}

function renderMath(expr: string, displayMode: boolean): string {
  const key = `${displayMode ? "D" : "I"}:${expr}`;
  const cached = katexCache.get(key);
  if (cached !== undefined) return cached;
  let html: string;
  try {
    html = katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: "ignore",
      trust: false,
      output: "htmlAndMathml",
    });
  } catch {
    html = `<code class="katex-error">${escapeHtml(expr.trim())}</code>`;
  }
  cacheKatex(key, html);
  return html;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Trouve le `$` fermant d'une formule en ligne, en ignorant les `$` échappés. */
function findInlineMathEnd(text: string, from: number): number {
  for (let i = from; i < text.length; i++) {
    if (text[i] === "\\") {
      i += 1;
      continue;
    }
    if (text[i] === "$") return i;
  }
  return -1;
}

/**
 * Trouve le `*` fermant d'une séquence en italique `*...*` : délimiteur isolé
 * (ni précédé ni suivi d'un espace ou d'un autre `*`), sur la même ligne, en
 * ignorant les formules `$...$`, le code `[[...]]` et le code `` `...` ``.
 */
function findItalicEnd(text: string, from: number): number {
  for (let j = from; j < text.length; j++) {
    const c = text[j];
    if (c === "\n") return -1;
    if (c === "\\") {
      j += 1;
      continue;
    }
    if (c === "$") {
      const end = findInlineMathEnd(text, j + 1);
      if (end < 0) return -1;
      j = end;
      continue;
    }
    if (c === "[" && text[j + 1] === "[") {
      const end = text.indexOf("]]", j + 2);
      if (end > j + 2) {
        j = end + 1;
        continue;
      }
    }
    if (c === "`") {
      const end = text.indexOf("`", j + 1);
      if (end > j) {
        j = end;
        continue;
      }
    }
    if (c === "*") {
      if (text[j + 1] === "*") {
        j += 1;
        continue;
      }
      const before = text[j - 1] ?? "";
      const after = text[j + 1] ?? "";
      if (before && !/\s/.test(before) && (!after || /[\s.,;:!?)\]}]/.test(after))) return j;
    }
  }
  return -1;
}

function renderInline(text: string, keyPrefix: string, allowBold: boolean): ReactNode[] {
  const nodes: ReactNode[] = [];
  let buffer = "";

  const flush = () => {
    if (buffer) {
      nodes.push(buffer);
      buffer = "";
    }
  };

  let i = 0;
  while (i < text.length) {
    const char = text[i];

    // Code en ligne : [[...]] (utilisé dans les blocs de contenu multilignes)
    if (char === "[" && text[i + 1] === "[") {
      const end = text.indexOf("]]", i + 2);
      if (end > i + 2) {
        flush();
        nodes.push(
          <code key={`${keyPrefix}-c${i}`} className="inline-code">
            {text.slice(i + 2, end)}
          </code>,
        );
        i = end + 2;
        continue;
      }
    }

    // Code en ligne : `...`
    if (char === "`") {
      const end = text.indexOf("`", i + 1);
      if (end > i) {
        flush();
        nodes.push(
          <code key={`${keyPrefix}-c${i}`} className="inline-code">
            {text.slice(i + 1, end)}
          </code>,
        );
        i = end + 1;
        continue;
      }
    }

    // Mathématiques en ligne : $...$
    if (char === "$") {
      const end = findInlineMathEnd(text, i + 1);
      if (end > i + 1) {
        flush();
        const expr = text.slice(i + 1, end);
        nodes.push(
          <span
            key={`${keyPrefix}-m${i}`}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: renderMath(expr, false) }}
          />,
        );
        i = end + 1;
        continue;
      }
    }

    // Gras : **...**
    if (allowBold && char === "*" && text[i + 1] === "*") {
      const end = text.indexOf("**", i + 2);
      if (end > i + 2) {
        flush();
        nodes.push(
          <strong key={`${keyPrefix}-b${i}`} className="font-semibold text-ink">
            {renderInline(text.slice(i + 2, end), `${keyPrefix}-b${i}`, false)}
          </strong>,
        );
        i = end + 2;
        continue;
      }
    }

    // Italique : *...* (délimiteur ouvrant isolé, suivi d'un caractère non blanc)
    if (allowBold && char === "*" && text[i + 1] !== undefined && text[i + 1] !== "*" && !/\s/.test(text[i + 1])) {
      const before = i > 0 ? text[i - 1] : "";
      if (!before || /[\s([«"]/.test(before)) {
        const end = findItalicEnd(text, i + 1);
        if (end > i + 1) {
          flush();
          nodes.push(
            <em key={`${keyPrefix}-i${i}`}>
              {renderInline(text.slice(i + 1, end), `${keyPrefix}-i${i}`, false)}
            </em>,
          );
          i = end + 1;
          continue;
        }
      }
    }

    buffer += char;
    i += 1;
  }
  flush();
  return nodes;
}

type Block =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; start: number; items: string[] }
  | { kind: "quote"; text: string };

function isListLine(line: string): boolean {
  return /^[-*]\s+/.test(line);
}

function isOrderedLine(line: string): boolean {
  return /^\d+[.)]\s+/.test(line);
}

function isQuoteLine(line: string): boolean {
  return /^>\s?/.test(line);
}

/** Découpe un bloc de texte brut en paragraphes, listes et citations. */
function parseBlocks(raw: string): Block[] {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (isListLine(line)) {
      const items: string[] = [];
      while (i < lines.length && isListLine(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, "").trim());
        i += 1;
      }
      blocks.push({ kind: "ul", items });
      continue;
    }

    if (isOrderedLine(line)) {
      const start = Number.parseInt(line, 10) || 1;
      const items: string[] = [];
      while (i < lines.length && isOrderedLine(lines[i])) {
        items.push(lines[i].replace(/^\d+[.)]\s+/, "").trim());
        i += 1;
      }
      blocks.push({ kind: "ol", start, items });
      continue;
    }

    if (isQuoteLine(line)) {
      const parts: string[] = [];
      while (i < lines.length && isQuoteLine(lines[i])) {
        parts.push(lines[i].replace(/^>\s?/, "").trim());
        i += 1;
      }
      blocks.push({ kind: "quote", text: parts.join(" ") });
      continue;
    }

    // Paragraphe : lignes consécutives ordinaires.
    const parts: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !isListLine(lines[i]) &&
      !isOrderedLine(lines[i]) &&
      !isQuoteLine(lines[i])
    ) {
      parts.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ kind: "p", text: parts.join(" ") });
  }

  return blocks;
}

type Part = { kind: "text" | "math" | "code"; value: string };

/** Isole les blocs `$$...$$` et `[code]...[/code]` du reste du texte. */
function splitParts(raw: string): Part[] {
  const text = raw.replace(/\r\n/g, "\n");
  const parts: Part[] = [];
  let buffer = "";
  let i = 0;

  const flush = () => {
    if (buffer) {
      parts.push({ kind: "text", value: buffer });
      buffer = "";
    }
  };

  while (i < text.length) {
    if (text.startsWith("$$", i)) {
      const end = text.indexOf("$$", i + 2);
      if (end > i + 2) {
        flush();
        parts.push({ kind: "math", value: text.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    if (text.startsWith("[code]", i)) {
      const end = text.indexOf("[/code]", i + 6);
      if (end > i + 6) {
        flush();
        parts.push({ kind: "code", value: text.slice(i + 6, end).replace(/^\n+/, "").replace(/\n+$/, "") });
        i = end + 7;
        continue;
      }
    }
    buffer += text[i];
    i += 1;
  }
  flush();
  return parts;
}

function buildMathText(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  splitParts(text).forEach((part, partIndex) => {
    if (part.kind === "math") {
      out.push(
        <div
          key={`part-${partIndex}`}
          className="math-display"
          dangerouslySetInnerHTML={{ __html: renderMath(part.value, true) }}
        />,
      );
      return;
    }
    if (part.kind === "code") {
      out.push(
        <pre key={`part-${partIndex}`} className="code-block">
          <code>{part.value}</code>
        </pre>,
      );
      return;
    }
    const blocks = parseBlocks(part.value);
    blocks.forEach((block, blockIndex) => {
      const key = `part-${partIndex}-blk-${blockIndex}`;
      if (block.kind === "p") {
        out.push(<p key={key}>{renderInline(block.text, key, true)}</p>);
      } else if (block.kind === "ul") {
        out.push(
          <ul key={key}>
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`, true)}</li>
            ))}
          </ul>,
        );
      } else if (block.kind === "ol") {
        out.push(
          <ol key={key} start={block.start > 1 ? block.start : undefined}>
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`, true)}</li>
            ))}
          </ol>,
        );
      } else {
        out.push(
          <blockquote key={key}>{renderInline(block.text, key, true)}</blockquote>,
        );
      }
    });
  });
  return out;
}

// Cache borné des petits rendus en ligne (titres, libellés, options de QCM) :
// quelques chaînes courtes seulement. Les gros blocs `MathText` ne sont pas
// mémorisés en arbres React : leurs éléments portent le HTML KaTeX complet
// (plusieurs Mo par chapitre) et le retenir après démontage gonflait la mémoire.
const INLINE_CACHE_MAX = 600;
const inlineCache = new Map<string, ReactNode[]>();

function boundedSet<V>(map: Map<string, V>, max: number, key: string, value: V): V {
  if (map.size >= max && !map.has(key)) {
    const oldest = map.keys().next().value;
    if (oldest !== undefined) map.delete(oldest);
  }
  map.set(key, value);
  return value;
}

export interface MathTextProps {
  text: string;
  className?: string;
  compact?: boolean;
}

export const MathText = memo(function MathText({ text, className, compact }: MathTextProps) {
  // Le HTML KaTeX étant déjà en cache, reconstruire l'arbre React est peu
  // coûteux et évite de retenir les éléments (et leurs chaînes HTML) hors écran.
  const rendered = useMemo(() => buildMathText(text), [text]);

  return <div className={cn("math-prose", compact && "compact", className)}>{rendered}</div>;
});

/** Version en ligne seule (titres, libellés, options de QCM). */
export const InlineMath = memo(function InlineMath({ text, className }: { text: string; className?: string }) {
  const nodes = useMemo(() => {
    const cached = inlineCache.get(text);
    if (cached) return cached;
    return boundedSet(inlineCache, INLINE_CACHE_MAX, text, renderInline(text, "inline", false));
  }, [text]);
  return <span className={className}>{nodes}</span>;
});
