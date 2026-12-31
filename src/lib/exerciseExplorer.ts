import { levels } from "../data";
import { cahierChapterMap, cahierCoverage } from "../data/cahier";
import {
  EXERCISE_TYPE_LABEL,
  type Difficulty,
  type ExerciseType,
  type LevelId,
  type Theme,
} from "../data/types";
import type { ExerciseProgress } from "./stats";

/** Les six thèmes du programme, dans l'ordre d'affichage de l'explorateur. */
export const THEMES: Theme[] = ["Algèbre", "Analyse", "Géométrie", "Probabilités", "Algorithmique", "Transversal"];

export type ExerciseSource = "cahier" | "parcours";
export type StatusFilter = "all" | "todo" | "mastered" | "review";

export interface ExplorerFilters {
  query: string;
  theme: Theme | "all";
  level: LevelId | "all";
  chapterId: string | "all";
  difficulty: Difficulty | "all";
  type: ExerciseType | "all";
  source: ExerciseSource | "all";
  status: StatusFilter;
}

/** Un exercice indexé pour la recherche : métadonnées + clés de recherche normalisées. */
export interface ExplorerExercise {
  id: string;
  title: string;
  chapterId: string;
  chapterTitle: string;
  levelId: LevelId;
  theme: Theme;
  partTitle?: string;
  subpartTitle?: string;
  source: ExerciseSource;
  /** Numéro dans le chapitre (parcours) ou dans la sous-partie (cahier, 1 à 20). */
  n: number;
  type: ExerciseType;
  difficulty: Difficulty;
  points: number;
  /** Rang global : niveau → chapitre → parcours puis cahier (partie, sous-partie, n). */
  order: number;
  titleKey: string;
  chapterKey: string;
  themeKey: string;
  subpartKey: string;
  metaKey: string;
  bodyKey: string;
}

/** Nombre total d'exercices explorables (parcours + cahier). */
export const EXPLORER_TOTAL =
  levels.reduce((sum, level) => sum + level.chapters.reduce((s, chapter) => s + chapter.exercises.length, 0), 0) +
  cahierCoverage.availableExercises;

/** Noms des fonctions mathématiques : conservés tels quels dans le texte lisible. */
const FUNCTION_NAMES = new Set([
  "arccos",
  "arcsin",
  "arctan",
  "arg",
  "cos",
  "cosh",
  "cot",
  "coth",
  "csc",
  "deg",
  "det",
  "dim",
  "exp",
  "gcd",
  "inf",
  "ker",
  "lg",
  "lim",
  "liminf",
  "limsup",
  "ln",
  "log",
  "max",
  "min",
  "mod",
  "bmod",
  "pmod",
  "Pr",
  "sec",
  "sin",
  "sinh",
  "sup",
  "tan",
  "tanh",
]);

/** Lettres grecques : symbole dans le texte lisible, nom conservé pour la recherche. */
const GREEK_SYMBOLS: Record<string, string> = {
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  epsilon: "ε",
  varepsilon: "ε",
  zeta: "ζ",
  eta: "η",
  theta: "θ",
  vartheta: "ϑ",
  iota: "ι",
  kappa: "κ",
  lambda: "λ",
  mu: "μ",
  nu: "ν",
  xi: "ξ",
  omicron: "ο",
  rho: "ρ",
  sigma: "σ",
  tau: "τ",
  upsilon: "υ",
  phi: "φ",
  varphi: "φ",
  chi: "χ",
  psi: "ψ",
  omega: "ω",
  Gamma: "Γ",
  Delta: "Δ",
  Theta: "Θ",
  Lambda: "Λ",
  Xi: "Ξ",
  Pi: "Π",
  Sigma: "Σ",
  Phi: "Φ",
  Psi: "Ψ",
  Omega: "Ω",
};

const SYMBOL_MAP: Record<string, string> = {
  ...GREEK_SYMBOLS,
  le: "≤",
  leq: "≤",
  leqslant: "≤",
  ge: "≥",
  geq: "≥",
  geqslant: "≥",
  ne: "≠",
  neq: "≠",
  lt: "<",
  gt: ">",
  times: "×",
  cdot: "·",
  div: "÷",
  pi: "π",
  in: "∈",
  ni: "∋",
  notin: "∉",
  infty: "∞",
  pm: "±",
  mp: "∓",
  approx: "≈",
  equiv: "≡",
  simeq: "≃",
  sim: "∼",
  propto: "∝",
  congruent: "≅",
  parallel: "∥",
  perp: "⊥",
  angle: "∠",
  triangle: "△",
  Rightarrow: "⇒",
  Leftrightarrow: "⇔",
  Leftarrow: "⇐",
  iff: "⇔",
  implies: "⇒",
  to: "→",
  longrightarrow: "→",
  longleftarrow: "←",
  leftarrow: "←",
  leftrightarrow: "↔",
  longleftrightarrow: "↔",
  mapsto: "↦",
  ldots: "…",
  dots: "…",
  cdots: "⋯",
  vdots: "⋮",
  ddots: "⋱",
  cup: "∪",
  cap: "∩",
  subset: "⊂",
  subseteq: "⊆",
  subsetneq: "⊊",
  supset: "⊃",
  supseteq: "⊇",
  setminus: "∖",
  forall: "∀",
  exists: "∃",
  emptyset: "∅",
  varnothing: "∅",
  lvert: "|",
  rvert: "|",
  mid: "|",
  langle: "⟨",
  rangle: "⟩",
  partial: "∂",
  nabla: "∇",
  ell: "ℓ",
  prime: "′",
  circ: "∘",
  ast: "∗",
  star: "⋆",
  oplus: "⊕",
  otimes: "⊗",
  neg: "¬",
  lnot: "¬",
  land: "∧",
  wedge: "∧",
  lor: "∨",
  vee: "∨",
  therefore: "∴",
  because: "∵",
  quad: " ",
  qquad: " ",
};

/** Commandes dont le nom reste un mot cherchable (fonctions, lettres grecques). */
const SEARCHABLE_COMMANDS = new Set([...FUNCTION_NAMES, ...Object.keys(GREEK_SYMBOLS)].map((c) => c.toLowerCase()));

/**
 * Transforme un contenu balisé (LaTeX `$...$`, blocs `[code]`, gras `**`) en
 * texte lisible : utilisé pour les aperçus d'énoncés, les titres de séance et
 * les libellés de menus (les `<option>` natifs ne savent pas afficher KaTeX).
 */
/** Encadre par des parenthèses un groupe de fraction dès qu'il contient une opération. */
function wrapGroup(part: string): string {
  const trimmed = part.trim();
  return trimmed.length > 1 && /[+\-*/=,;\s]/.test(trimmed) ? `(${trimmed})` : trimmed;
}

export function plainText(input: string): string {
  let text = input
    .replace(/\[code\]([\s\S]*?)\[\/code\]/g, " $1 ")
    .replace(/\$\$([\s\S]*?)\$\$/g, " $1 ")
    .replace(/\$([^$\n]+)\$/g, " $1 ");
  // Garde une lecture naturelle des maths : \frac{a}{b} → a/b, \sqrt{x} → √(x),
  // et les exposants / indices restent en clair (x^2, u_n).
  for (let pass = 0; pass < 3; pass++) {
    text = text.replace(
      /\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,
      (_match, numerator: string, denominator: string) => `${wrapGroup(numerator)}/${wrapGroup(denominator)}`,
    );
  }
  text = text
    .replace(/\\sqrt\s*\{([^{}]*)\}/g, (_match, radicand: string) => `√(${radicand.trim()})`)
    .replace(/\\sqrt\s*([a-zA-Z0-9])/g, (_match, radicand: string) => `√${radicand}`);
  // 30^{\circ} → 30°, \| → ‖, puis les fonctions gardent leur nom (cos, sin, ln, lim…).
  text = text
    .replace(/\^\s*\{\s*\\circ\s*\}/g, "°")
    .replace(/\^\s*\\circ(?![a-zA-Z])/g, "°")
    .replace(/\\\|/g, "‖");
  const withoutCommands = text.replace(/\\([a-zA-Z]+)\*?/g, (_match, command: string) => {
    const symbol = SYMBOL_MAP[command];
    if (symbol !== undefined) return symbol;
    if (command === "bmod" || command === "pmod" || command === "mod") return " mod ";
    if (FUNCTION_NAMES.has(command)) return `${command} `;
    return " ";
  });
  return withoutCommands
    .replace(/\\[,;:!]/g, " ")
    .replace(/[\\{}&]/g, " ")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\s+\^/g, "^")
    .replace(/\s+_/g, "_")
    .replace(/_\s+/g, "_")
    .replace(/\s+'/g, "'")
    .replace(/\b(arccos|arcsin|arctan|cosh|sinh|tanh|cos|sin|tan|cot|sec|csc|ln|log|exp|lim|max|min|det|gcd|arg)\s+\(/g, "$1(")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\s+([,.;:!?»])/g, "$1");
}

/**
 * Minuscule, sans accents ni ponctuation : la forme comparée par la recherche.
 * Les commandes LaTeX, les balises `[code]` et les symboles sont remplacés par
 * des espaces pour ne garder que les mots et les nombres.
 */
export function normalizeSearch(input: string): string {
  return input
    .replace(/\[\/?code\]|\[\[|\]\]/g, " ")
    .replace(/\\([a-zA-Z]+)\*?/g, (_match, command: string) => {
      const lower = command.toLowerCase();
      return SEARCHABLE_COMMANDS.has(lower) ? ` ${lower} ` : " ";
    })
    .replace(/[^a-zA-Z0-9\u00C0-\u024F]+/g, " ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .toLowerCase()
    .trim();
}

/** Aperçu d'un énoncé en texte brut, tronqué proprement pour la liste de résultats. */
export function exercisePreview(prompt: string, max = 170): string {
  const text = plainText(prompt);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

let cachedIndex: ExplorerExercise[] | null = null;

/** Index déjà construit (ou `null` tant que l'explorateur n'a pas été ouvert). */
export function peekExplorerIndex(): ExplorerExercise[] | null {
  return cachedIndex;
}

/**
 * Construit (une seule fois) l'index de tous les exercices : parcours des
 * chapitres puis cahier (partie → sous-partie → exercice). L'ordre de l'index
 * est l'ordre du programme, conservé par le filtrage.
 */
export function getExplorerIndex(): ExplorerExercise[] {
  if (cachedIndex) return cachedIndex;
  const out: ExplorerExercise[] = [];
  let order = 0;

  for (const level of levels) {
    for (const chapter of level.chapters) {
      const chapterKey = normalizeSearch(chapter.title);
      const themeKey = normalizeSearch(chapter.theme);
      const levelKey = normalizeSearch(`${level.name} ${level.shortName}`);

      for (let i = 0; i < chapter.exercises.length; i++) {
        const ex = chapter.exercises[i];
        out.push({
          id: ex.id,
          title: ex.title,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          levelId: level.id,
          theme: chapter.theme,
          source: "parcours",
          n: i + 1,
          type: ex.type,
          difficulty: ex.difficulty,
          points: ex.points ?? 1,
          order: order++,
          titleKey: normalizeSearch(ex.title),
          chapterKey,
          themeKey,
          subpartKey: "",
          metaKey: `${levelKey} ${normalizeSearch(`${EXERCISE_TYPE_LABEL[ex.type]} ${ex.source ?? ""} parcours`)}`.trim(),
          bodyKey: normalizeSearch(`${ex.prompt} ${ex.skills?.join(" ") ?? ""}`),
        });
      }

      const cahierChapter = cahierChapterMap[chapter.id];
      if (!cahierChapter) continue;
      for (const part of cahierChapter.parts) {
        const partKey = normalizeSearch(part.title);
        for (const subpart of part.subparts) {
          const subpartKey = `${normalizeSearch(subpart.title)} ${partKey}`.trim();
          for (const ex of subpart.exercises) {
            out.push({
              id: ex.id,
              title: ex.title,
              chapterId: chapter.id,
              chapterTitle: chapter.title,
              levelId: level.id,
              theme: chapter.theme,
              partTitle: part.title,
              subpartTitle: subpart.title,
              source: "cahier",
              n: ex.n,
              type: ex.type,
              difficulty: ex.difficulty,
              points: ex.difficulty,
              order: order++,
              titleKey: normalizeSearch(ex.title),
              chapterKey,
              themeKey,
              subpartKey,
              metaKey: `${levelKey} ${normalizeSearch(`${EXERCISE_TYPE_LABEL[ex.type]} cahier`)}`.trim(),
              bodyKey: normalizeSearch(ex.prompt),
            });
          }
        }
      }
    }
  }

  cachedIndex = out;
  return out;
}

/** Découpe la requête en mots normalisés (accents et ponctuation ignorés). */
export function queryTerms(query: string): string[] {
  const normalized = normalizeSearch(query);
  return normalized.length === 0 ? [] : normalized.split(" ");
}

/**
 * Pertinence d'un exercice pour les mots cherchés :
 * 0 titre · 1 chapitre · 2 thème · 3 sous-partie ou partie · 4 niveau, type ou
 * source · 5 énoncé seul · 6 mots répartis sur plusieurs champs · -1 aucun mot.
 */
const RANKS = 7;

function matchRank(ex: ExplorerExercise, terms: string[]): number {
  let inTitle = true;
  let inChapter = true;
  let inTheme = true;
  let inSubpart = ex.subpartKey.length > 0;
  let inMeta = true;
  let inBody = true;
  for (const term of terms) {
    const t = ex.titleKey.includes(term);
    const c = ex.chapterKey.includes(term);
    const th = ex.themeKey.includes(term);
    const s = ex.subpartKey.includes(term);
    const m = ex.metaKey.includes(term);
    const b = ex.bodyKey.includes(term);
    if (!(t || c || th || s || m || b)) return -1;
    if (!t) inTitle = false;
    if (!c) inChapter = false;
    if (!th) inTheme = false;
    if (!s) inSubpart = false;
    if (!m) inMeta = false;
    if (!b) inBody = false;
  }
  if (inTitle) return 0;
  if (inChapter) return 1;
  if (inTheme) return 2;
  if (inSubpart) return 3;
  if (inMeta) return 4;
  if (inBody) return 5;
  return 6;
}

function passesFilters(
  ex: ExplorerExercise,
  filters: ExplorerFilters,
  progress: ReadonlyMap<string, ExerciseProgress>,
  skipTheme: boolean,
): boolean {
  if (!skipTheme && filters.theme !== "all" && ex.theme !== filters.theme) return false;
  if (filters.level !== "all" && ex.levelId !== filters.level) return false;
  if (filters.chapterId !== "all" && ex.chapterId !== filters.chapterId) return false;
  if (filters.difficulty !== "all" && ex.difficulty !== filters.difficulty) return false;
  if (filters.type !== "all" && ex.type !== filters.type) return false;
  if (filters.source !== "all" && ex.source !== filters.source) return false;
  if (filters.status !== "all") {
    const p = progress.get(ex.id);
    if (filters.status === "mastered" && !p?.mastered) return false;
    if (filters.status === "todo" && p?.mastered === true) return false;
    if (filters.status === "review" && !(p && !p.mastered)) return false;
  }
  return true;
}

/**
 * Filtre l'index selon la requête, le thème, le niveau, le chapitre, la
 * difficulté, le type, la source et le statut de progression. Pour une requête,
 * les exercices sont classés par pertinence (titre, chapitre, thème,
 * sous-partie, niveau/type/source, énoncé) ; à pertinence égale, l'ordre du
 * programme est conservé.
 */
export function filterExplorer(
  index: ExplorerExercise[],
  filters: ExplorerFilters,
  progress: ReadonlyMap<string, ExerciseProgress>,
): ExplorerExercise[] {
  const terms = queryTerms(filters.query);
  if (terms.length === 0) {
    const out: ExplorerExercise[] = [];
    for (const ex of index) {
      if (passesFilters(ex, filters, progress, false)) out.push(ex);
    }
    return out;
  }
  const buckets: ExplorerExercise[][] = Array.from({ length: RANKS }, () => []);
  for (const ex of index) {
    if (!passesFilters(ex, filters, progress, false)) continue;
    const rank = matchRank(ex, terms);
    if (rank >= 0) buckets[rank].push(ex);
  }
  return ([] as ExplorerExercise[]).concat(...buckets);
}

/** Nombre d'exercices par thème pour les filtres courants, thème ignoré (pour les compteurs des cartes). */
export function countExplorerByTheme(
  index: ExplorerExercise[],
  filters: ExplorerFilters,
  progress: ReadonlyMap<string, ExerciseProgress>,
): Record<Theme, number> {
  const counts: Record<Theme, number> = {
    Algèbre: 0,
    Analyse: 0,
    Géométrie: 0,
    Probabilités: 0,
    Algorithmique: 0,
    Transversal: 0,
  };
  const terms = queryTerms(filters.query);
  for (const ex of index) {
    if (!passesFilters(ex, filters, progress, true)) continue;
    if (terms.length > 0 && matchRank(ex, terms) < 0) continue;
    counts[ex.theme] += 1;
  }
  return counts;
}

/** Tire `count` identifiants au hasard (sans remise) parmi les exercices fournis. */
export function pickRandomIds(list: ExplorerExercise[], count: number): string[] {
  const pool = list.map((ex) => ex.id);
  const n = Math.min(Math.max(0, Math.floor(count)), pool.length);
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, n);
}
