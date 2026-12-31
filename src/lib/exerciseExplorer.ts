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

interface ChapterEntry {
  id: string;
  title: string;
  levelId: LevelId;
  theme: Theme;
  chapterKey: string;
  themeKey: string;
}

interface SubpartEntry {
  partTitle: string;
  subpartTitle: string;
  key: string;
}

// Tables partagées par les entrées de l'index. Les champs dérivés (chapitre,
// niveau, thème, sous-partie, méta) sont lus à la demande via le prototype au
// lieu d'être recopiés dans chacun des 42 498 objets : l'index retient environ
// moitié moins de mémoire, sans changer son interface.
const chapterEntries: ChapterEntry[] = [];
const subpartEntries: SubpartEntry[] = [];
const metaEntries: string[] = [];
const metaEntryIds = new Map<string, number>();

function metaEntry(levelKey: string, type: ExerciseType, sourceKey: string, label: string): number {
  const lookup = `${levelKey}|${sourceKey}|${type}`;
  let id = metaEntryIds.get(lookup);
  if (id === undefined) {
    id = metaEntries.length;
    metaEntryIds.set(lookup, id);
    metaEntries.push(`${levelKey} ${normalizeSearch(label)}`.trim());
  }
  return id;
}

class IndexedExercise implements ExplorerExercise {
  readonly id: string;
  readonly title: string;
  readonly source: ExerciseSource;
  readonly n: number;
  readonly type: ExerciseType;
  readonly difficulty: Difficulty;
  readonly points: number;
  readonly order: number;
  readonly titleKey: string;
  readonly bodyKey: string;
  private readonly ch: number;
  private readonly sp: number;
  private readonly mt: number;

  constructor(
    id: string,
    title: string,
    source: ExerciseSource,
    n: number,
    type: ExerciseType,
    difficulty: Difficulty,
    points: number,
    order: number,
    titleKey: string,
    bodyKey: string,
    ch: number,
    sp: number,
    mt: number,
  ) {
    this.id = id;
    this.title = title;
    this.source = source;
    this.n = n;
    this.type = type;
    this.difficulty = difficulty;
    this.points = points;
    this.order = order;
    this.titleKey = titleKey;
    this.bodyKey = bodyKey;
    this.ch = ch;
    this.sp = sp;
    this.mt = mt;
  }

  get chapterId(): string {
    return chapterEntries[this.ch].id;
  }
  get chapterTitle(): string {
    return chapterEntries[this.ch].title;
  }
  get levelId(): LevelId {
    return chapterEntries[this.ch].levelId;
  }
  get theme(): Theme {
    return chapterEntries[this.ch].theme;
  }
  get chapterKey(): string {
    return chapterEntries[this.ch].chapterKey;
  }
  get themeKey(): string {
    return chapterEntries[this.ch].themeKey;
  }
  get partTitle(): string | undefined {
    return this.sp >= 0 ? subpartEntries[this.sp].partTitle : undefined;
  }
  get subpartTitle(): string | undefined {
    return this.sp >= 0 ? subpartEntries[this.sp].subpartTitle : undefined;
  }
  get subpartKey(): string {
    return this.sp >= 0 ? subpartEntries[this.sp].key : "";
  }
  get metaKey(): string {
    return metaEntries[this.mt];
  }
}

/**
 * Énumère l'index de tous les exercices : parcours des chapitres puis cahier
 * (partie → sous-partie → exercice). L'ordre est l'ordre du programme, conservé
 * par le filtrage. Un générateur permet de construire l'index par tranches.
 */
function* explorerEntries(): Generator<ExplorerExercise> {
  let order = 0;
  chapterEntries.length = 0;
  subpartEntries.length = 0;
  metaEntries.length = 0;
  metaEntryIds.clear();

  for (const level of levels) {
    const levelKey = normalizeSearch(`${level.name} ${level.shortName}`);
    for (const chapter of level.chapters) {
      const ch = chapterEntries.length;
      chapterEntries.push({
        id: chapter.id,
        title: chapter.title,
        levelId: level.id,
        theme: chapter.theme,
        chapterKey: normalizeSearch(chapter.title),
        themeKey: normalizeSearch(chapter.theme),
      });

      for (let i = 0; i < chapter.exercises.length; i++) {
        const ex = chapter.exercises[i];
        yield new IndexedExercise(
          ex.id,
          ex.title,
          "parcours",
          i + 1,
          ex.type,
          ex.difficulty,
          ex.points ?? 1,
          order++,
          normalizeSearch(ex.title),
          normalizeSearch(`${ex.prompt} ${ex.skills?.join(" ") ?? ""}`),
          ch,
          -1,
          metaEntry(levelKey, ex.type, `parcours:${ex.source ?? ""}`, `${EXERCISE_TYPE_LABEL[ex.type]} ${ex.source ?? ""} parcours`),
        );
      }

      const cahierChapter = cahierChapterMap[chapter.id];
      if (!cahierChapter) continue;
      for (const part of cahierChapter.parts) {
        const partKey = normalizeSearch(part.title);
        for (const subpart of part.subparts) {
          const sp = subpartEntries.length;
          subpartEntries.push({
            partTitle: part.title,
            subpartTitle: subpart.title,
            key: `${normalizeSearch(subpart.title)} ${partKey}`.trim(),
          });
          for (const ex of subpart.exercises) {
            yield new IndexedExercise(
              ex.id,
              ex.title,
              "cahier",
              ex.n,
              ex.type,
              ex.difficulty,
              ex.difficulty,
              order++,
              normalizeSearch(ex.title),
              normalizeSearch(ex.prompt),
              ch,
              sp,
              metaEntry(levelKey, ex.type, "cahier", `${EXERCISE_TYPE_LABEL[ex.type]} cahier`),
            );
          }
        }
      }
    }
  }
}

interface IndexBuild {
  out: ExplorerExercise[];
  iter: Generator<ExplorerExercise>;
  subscribers: Set<(index: ExplorerExercise[]) => void>;
}

let indexBuild: IndexBuild | null = null;
let tickChannel: MessageChannel | null = null;
let pendingTick: (() => void) | null = null;

/** Reporte un travail à la prochaine macrotâche sans le délai de 4 ms de setTimeout. */
function nextTick(fn: () => void): void {
  if (typeof MessageChannel === "undefined") {
    setTimeout(fn, 0);
    return;
  }
  if (!tickChannel) {
    tickChannel = new MessageChannel();
    tickChannel.port1.onmessage = () => {
      const callback = pendingTick;
      pendingTick = null;
      callback?.();
    };
  }
  pendingTick = fn;
  tickChannel.port2.postMessage(null);
}

function runIndexSlice(build: IndexBuild): void {
  const started = performance.now();
  // Tranches courtes (≈ 6 ms) : l'index de 42 500 exercices se construit en
  // quelques dizaines de millisecondes cumulées, sans jamais bloquer une frame.
  const budget = 6;
  let sinceCheck = 0;
  for (;;) {
    const next = build.iter.next();
    if (next.done) {
      cachedIndex = build.out;
      if (indexBuild === build) indexBuild = null;
      const subscribers = [...build.subscribers];
      build.subscribers.clear();
      for (const notify of subscribers) notify(build.out);
      return;
    }
    build.out.push(next.value);
    sinceCheck += 1;
    if (sinceCheck >= 32) {
      sinceCheck = 0;
      if (performance.now() - started >= budget) break;
    }
  }
  nextTick(() => runIndexSlice(build));
}

/**
 * Construit l'index par tranches et prévient `onReady` une fois terminé.
 * Plusieurs écrans peuvent s'abonner : la construction n'a lieu qu'une fois.
 */
export function subscribeExplorerIndex(onReady: (index: ExplorerExercise[]) => void): () => void {
  if (cachedIndex) {
    onReady(cachedIndex);
    return () => {};
  }
  if (!indexBuild) {
    indexBuild = { out: [], iter: explorerEntries(), subscribers: new Set() };
    const build = indexBuild;
    nextTick(() => runIndexSlice(build));
  }
  const build = indexBuild;
  build.subscribers.add(onReady);
  return () => {
    build.subscribers.delete(onReady);
  };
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
    let any = false;
    // Un champ déjà disqualifié par un mot précédent n'est plus interrogé.
    if (inTitle) {
      if (ex.titleKey.includes(term)) any = true;
      else inTitle = false;
    }
    if (inChapter) {
      if (ex.chapterKey.includes(term)) any = true;
      else inChapter = false;
    }
    if (inTheme) {
      if (ex.themeKey.includes(term)) any = true;
      else inTheme = false;
    }
    if (inSubpart) {
      if (ex.subpartKey.includes(term)) any = true;
      else inSubpart = false;
    }
    if (inMeta) {
      if (ex.metaKey.includes(term)) any = true;
      else inMeta = false;
    }
    if (inBody) {
      if (ex.bodyKey.includes(term)) any = true;
      else inBody = false;
    }
    if (!any) return -1;
  }
  if (inTitle) return 0;
  if (inChapter) return 1;
  if (inTheme) return 2;
  if (inSubpart) return 3;
  if (inMeta) return 4;
  if (inBody) return 5;
  return 6;
}

/** Filtres hors thème (le thème est compté puis appliqué séparément par `exploreExplorer`). */
function passesFilters(
  ex: ExplorerExercise,
  filters: ExplorerFilters,
  progress: ReadonlyMap<string, ExerciseProgress>,
): boolean {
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

export interface ExplorerSearch {
  results: ExplorerExercise[];
  themeCounts: Record<Theme, number>;
}

function emptyThemeCounts(): Record<Theme, number> {
  return { Algèbre: 0, Analyse: 0, Géométrie: 0, Probabilités: 0, Algorithmique: 0, Transversal: 0 };
}

/**
 * Filtre l'index (requête, thème, niveau, chapitre, difficulté, type, source,
 * statut) et compte les exercices par thème en un seul balayage : la
 * pertinence n'est calculée qu'une fois. Pour une requête, les résultats sont
 * classés par pertinence (titre, chapitre, thème, sous-partie,
 * niveau/type/source, énoncé) ; à pertinence égale, l'ordre du programme est
 * conservé. Le thème est ignoré pour les compteurs (cartes de thème).
 */
export function exploreExplorer(
  index: ExplorerExercise[],
  filters: ExplorerFilters,
  progress: ReadonlyMap<string, ExerciseProgress>,
): ExplorerSearch {
  const terms = queryTerms(filters.query);
  const withTerms = terms.length > 0;
  const themeCounts = emptyThemeCounts();
  const filterTheme = filters.theme !== "all";
  const buckets: ExplorerExercise[][] | null = withTerms ? Array.from({ length: RANKS }, () => []) : null;
  const flat: ExplorerExercise[] = [];

  for (const ex of index) {
    if (!passesFilters(ex, filters, progress)) continue;
    let rank = 0;
    if (withTerms) {
      rank = matchRank(ex, terms);
      if (rank < 0) continue;
    }
    themeCounts[ex.theme] += 1;
    if (filterTheme && ex.theme !== filters.theme) continue;
    if (buckets) buckets[rank].push(ex);
    else flat.push(ex);
  }

  if (!buckets) return { results: flat, themeCounts };
  const results: ExplorerExercise[] = [];
  for (const bucket of buckets) {
    for (const ex of bucket) results.push(ex);
  }
  return { results, themeCounts };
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
