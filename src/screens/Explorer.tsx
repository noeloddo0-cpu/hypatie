import { memo, useCallback, useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  ChartLine,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Dices,
  ListChecks,
  Play,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  Shapes,
  Shuffle,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Undo2,
  Workflow,
  X,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { scale, spring, useMotionTokens, useShouldReduceMotion, useTempoTransition } from "@animate-ui/react/utils/motion";
import { useActions, useAppData, useNav } from "../state/AppContext";
import { exerciseMap, levelMap, levels } from "../data";
import {
  DIFFICULTY_LABEL,
  EXERCISE_TYPE_LABEL,
  type Difficulty,
  type ExerciseType,
  type LevelId,
  type Theme,
} from "../data/types";
import {
  EXPLORER_TOTAL,
  THEMES,
  exercisePreview,
  exploreExplorer,
  peekExplorerIndex,
  pickRandomIds,
  plainText,
  subscribeExplorerIndex,
  type ExerciseSource,
  type ExplorerExercise,
  type ExplorerFilters,
  type StatusFilter,
} from "../lib/exerciseExplorer";
import { Screen, ScreenHeader } from "../components/layout";
import { Badge, Button, DifficultyMeter, EmptyState, PressCard, Spinner, TAB_LIST_CLASS, type BadgeTone } from "../components/ui";
import { InlineMath } from "../components/MathText";
import { CourseSearchPanel } from "../components/CourseSearchPanel";
import { FavoriteButton } from "../components/TargetActions";
import { cn } from "../lib/utils";

const PAGE_SIZE = 24;
const RANDOM_CHOICES = [10, 20, 30];

const THEME_META: Record<Theme, { icon: LucideIcon; tile: string; dot: string }> = {
  Algèbre: { icon: Sigma, tile: "bg-pine-soft text-pine", dot: "bg-pine" },
  Analyse: { icon: ChartLine, tile: "bg-inkblue-soft text-inkblue", dot: "bg-inkblue" },
  Géométrie: { icon: Shapes, tile: "bg-terra-soft text-terra", dot: "bg-terra" },
  Probabilités: { icon: Dices, tile: "bg-plum-soft text-plum", dot: "bg-plum" },
  Algorithmique: { icon: Code2, tile: "bg-ochre-soft text-ochre-ink", dot: "bg-ochre" },
  Transversal: { icon: Workflow, tile: "bg-paper-3 text-ink-2", dot: "bg-ink-2" },
};

const SOURCE_LABEL: Record<ExerciseSource, string> = { cahier: "Cahier", parcours: "Parcours" };
const SOURCE_TONE: Record<ExerciseSource, BadgeTone> = { cahier: "ochre", parcours: "blue" };

const STATUT_LABEL: Record<StatusFilter, string> = {
  all: "Tous",
  todo: "Non maîtrisés",
  mastered: "Maîtrisés",
  review: "À revoir",
};

const SEARCH_IDEAS = ["dérivée", "suite", "complexe", "intégrale", "probabilité", "matrice", "vecteur", "logarithme", "algorithme"];
const COURSE_SEARCH_IDEAS = ["dérivée", "récurrence", "intégrale", "théorème des valeurs intermédiaires", "formule", "binomial", "matrice"];

type SearchMode = "exercises" | "courses";

/** Volumes du cours (sections tous types confondus + méthodes types), sans construire l'index. */
const COURSE_TOTALS = levels.reduce(
  (acc, level) => {
    for (const chapter of level.chapters) {
      acc.sections += chapter.course.length;
      acc.methods += chapter.methods?.length ?? 0;
    }
    return acc;
  },
  { sections: 0, methods: 0 },
);

const DIFFICULTY_OPTIONS: Difficulty[] = [1, 2, 3, 4, 5, 6];
const TYPE_OPTIONS: ExerciseType[] = ["qcm", "multi", "numeric", "expression", "short"];

/** Sélection conservée le temps de la session, même si l'on ouvre un chapitre puis revient. */
let rememberedSelection: string[] = [];

function formatNumber(value: number): string {
  // Espace insécable pleine largeur : lisible aussi dans la police d'affichage.
  return value.toLocaleString("fr-FR").replace(/[\u202f\u00a0]/g, "\u00a0");
}

// ---------------------------------------------------------------------------
// Petits contrôles de filtre
// ---------------------------------------------------------------------------

function FilterChip({
  active,
  onClick,
  children,
  ariaLabel,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      aria-label={ariaLabel}
      onClick={onClick}
      whileTap={reduce ? undefined : { scale: scale.press }}
      transition={press}
      className={cn(
        "tap inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-[12.5px] font-semibold outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra",
        active
          ? "bg-paper-2 text-pine-deep shadow-[var(--shadow-tab)]"
          : "text-muted hover:text-ink",
      )}
    >
      {children}
    </motion.button>
  );
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="w-[62px] shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
      </span>
      <div className={TAB_LIST_CLASS}>{children}</div>
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  children,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label htmlFor={id} className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>
      <span className="relative block">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="field tap appearance-none !py-2 !pl-3.5 !pr-9 !text-[13.5px] font-semibold"
        >
          {children}
        </select>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
        />
      </span>
    </label>
  );
}

/** Bouton du sélecteur de mode (Exercices / Cours & méthodes), appui Animate UI. */
function ModeButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  children: ReactNode;
}) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      whileTap={reduce ? undefined : { scale: scale.press }}
      transition={press}
      className={cn(
        "tap inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-[13.5px] font-semibold outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-terra",
        active ? "bg-paper-2 text-pine-deep shadow-[var(--shadow-tab)]" : "text-muted hover:text-ink",
      )}
    >
      {icon}
      {children}
    </motion.button>
  );
}

// ---------------------------------------------------------------------------
// Écran Explorateur
// ---------------------------------------------------------------------------

export function Explorer() {
  const { progress } = useAppData();
  const { openRunner } = useActions();
  const { navigate } = useNav();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  // L'index (42 498 exercices) est construit une seule fois, par petites
  // tranches après le premier rendu pour ne jamais bloquer l'interface.
  const [index, setIndex] = useState<ExplorerExercise[] | null>(() => peekExplorerIndex());
  useEffect(() => {
    if (index) return;
    return subscribeExplorerIndex(setIndex);
  }, [index]);

  const [mode, setMode] = useState<SearchMode>("exercises");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [theme, setTheme] = useState<Theme | "all">("all");
  const [level, setLevel] = useState<LevelId | "all">("all");
  const [chapterId, setChapterId] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [type, setType] = useState<ExerciseType | "all">("all");
  const [source, setSource] = useState<ExerciseSource | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [selected, setSelected] = useState<string[]>(() =>
    rememberedSelection.filter((id) => Boolean(exerciseMap[id])),
  );
  const [visible, setVisible] = useState(PAGE_SIZE);

  const updateSelection = (updater: (previous: string[]) => string[]) => {
    setSelected((previous) => {
      const next = updater(previous);
      rememberedSelection = next;
      return next;
    });
  };

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const chapterOptions = useMemo(
    () =>
      levels.flatMap((l) =>
        l.chapters
          .filter((c) => (theme === "all" || c.theme === theme) && (level === "all" || l.id === level))
          .map((c) => ({ id: c.id, title: c.title, levelId: l.id })),
      ),
    [theme, level],
  );

  const chapterValid = chapterId === "all" || chapterOptions.some((c) => c.id === chapterId);
  const effectiveChapterId = chapterValid ? chapterId : "all";

  useEffect(() => {
    if (!chapterValid) setChapterId("all");
  }, [chapterValid]);

  const filters: ExplorerFilters = useMemo(
    () => ({
      query: deferredQuery,
      theme,
      level,
      chapterId: effectiveChapterId,
      difficulty,
      type,
      source,
      status,
    }),
    [deferredQuery, theme, level, effectiveChapterId, difficulty, type, source, status],
  );

  const search = useMemo(
    () => (index ? exploreExplorer(index, filters, progress) : null),
    [index, filters, progress],
  );
  const results = search ? search.results : [];
  const themeCounts = search ? search.themeCounts : null;

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [deferredQuery, theme, level, effectiveChapterId, difficulty, type, source, status]);

  const hasActiveFilters =
    query.trim() !== "" ||
    theme !== "all" ||
    level !== "all" ||
    effectiveChapterId !== "all" ||
    difficulty !== "all" ||
    type !== "all" ||
    source !== "all" ||
    status !== "all";

  const resetFilters = () => {
    setQuery("");
    setTheme("all");
    setLevel("all");
    setChapterId("all");
    setDifficulty("all");
    setType("all");
    setSource("all");
    setStatus("all");
  };

  const queryText = deferredQuery.trim();
  const activeSummary = [
    theme !== "all" ? theme : null,
    level !== "all" ? (levelMap[level]?.shortName ?? null) : null,
    effectiveChapterId !== "all"
      ? plainText(chapterOptions.find((c) => c.id === effectiveChapterId)?.title ?? "")
      : null,
    difficulty !== "all" ? DIFFICULTY_LABEL[difficulty] : null,
    type !== "all" ? EXERCISE_TYPE_LABEL[type] : null,
    source !== "all" ? SOURCE_LABEL[source] : null,
    status !== "all" ? STATUT_LABEL[status] : null,
  ]
    .filter((part): part is string => Boolean(part))
    .join(" · ");

  // Titre lisible de la séance lancée (sans LaTeX).
  const sessionTitle = (() => {
    if (queryText) {
      const shown = queryText.length > 34 ? `${queryText.slice(0, 34).trimEnd()}…` : queryText;
      return `Explorer · « ${shown} »`;
    }
    const parts: string[] = [];
    if (theme !== "all") parts.push(theme);
    if (effectiveChapterId !== "all") {
      const chapter = chapterOptions.find((c) => c.id === effectiveChapterId);
      if (chapter) parts.push(plainText(chapter.title));
    }
    if (level !== "all" && effectiveChapterId === "all") parts.push(levelMap[level]?.shortName ?? "");
    return parts.length > 0 ? `Explorer · ${parts.join(" · ")}` : "Explorer · séance";
  })();

  const startWithIds = useCallback(
    (ids: string[], title: string, mode: "practice" | "review" = "practice") => {
      const valid = ids.filter((id) => Boolean(exerciseMap[id]));
      if (valid.length === 0) return;
      openRunner({ title, exerciseIds: valid, mode });
    },
    [openRunner],
  );

  const launchRandom = (count: number) => {
    startWithIds(pickRandomIds(results, count), sessionTitle);
  };

  const startOne = useCallback(
    (item: ExplorerExercise) => {
      const p = progress.get(item.id);
      const needsReview = p?.last ? !p.mastered : false;
      startWithIds([item.id], `Explorer · ${plainText(item.chapterTitle)}`, needsReview ? "review" : "practice");
    },
    [progress, startWithIds],
  );

  const startSelection = () => {
    const count = selected.length;
    startWithIds(selected, `Ma séance · ${count} exercice${count > 1 ? "s" : ""}`);
  };

  const toggleSelected = useCallback((id: string) => {
    updateSelection((previous) => (previous.includes(id) ? previous.filter((x) => x !== id) : [...previous, id]));
  }, []);

  const openChapter = useCallback(
    (item: ExplorerExercise) => {
      navigate({ name: "chapter", chapterId: item.chapterId, tab: item.source === "cahier" ? "cahier" : "exercices" });
    },
    [navigate],
  );

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.035 * i } },
        };

  const header = (
    <ScreenHeader
      eyebrow="Explorer"
      title={mode === "exercises" ? "Tous les exercices, au même endroit" : "Cours, méthodes et formulaires"}
      subtitle={
        mode === "exercises"
          ? "Cherche une notion ou choisis un thème — algèbre, analyse, géométrie… — puis fais les exercices qui te tentent, un par un ou en séance."
          : "Cherche un théorème, une définition ou un réflexe de rédaction dans tout le programme, puis ouvre le chapitre directement à la bonne section."
      }
      actions={
        mode === "exercises" ? (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-pine/20 bg-pine-soft/60 px-4 py-2.5 text-[13px] font-semibold text-pine-deep">
            <Search size={15} />
            {formatNumber(EXPLORER_TOTAL)} exercices
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-pine/20 bg-pine-soft/60 px-4 py-2.5 text-[13px] font-semibold text-pine-deep">
            <BookOpen size={15} />
            {formatNumber(COURSE_TOTALS.sections)} sections · {formatNumber(COURSE_TOTALS.methods)} méthodes
          </div>
        )
      }
    />
  );

  const ideas = mode === "courses" ? COURSE_SEARCH_IDEAS : SEARCH_IDEAS;

  const visibleResults = results.slice(0, visible);
  const remaining = results.length - visibleResults.length;

  // Tailles de séance proposées : 10, 20, 30, ou moins s'il y a moins de résultats (sans doublon).
  const randomChoices: number[] = [];
  for (const choice of RANDOM_CHOICES) {
    const picked = Math.min(choice, results.length);
    if (picked > 0 && !randomChoices.includes(picked)) randomChoices.push(picked);
  }

  const chapterGroups: { levelId: LevelId; label: string; chapters: { id: string; title: string }[] }[] = [];
  for (const l of levels) {
    const chs = chapterOptions.filter((c) => c.levelId === l.id);
    if (chs.length > 0) chapterGroups.push({ levelId: l.id, label: l.shortName, chapters: chs.map((c) => ({ id: c.id, title: c.title })) });
  }

  const barMotion = reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: tokens.transition.fade },
        exit: { opacity: 0, transition: tokens.transition.dismiss },
      }
    : {
        initial: { opacity: 0, transform: "translateY(14px)" },
        animate: { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal },
        exit: { opacity: 0, transform: "translateY(10px)", transition: tokens.transition.dismiss },
      };

  return (
    <Screen>
      {header}

      {/* Recherche (mode partagé : exercices ou cours, méthodes et formulaires) */}
      <motion.div {...enter(0)} className="note-card mb-5 px-4 py-4 sm:px-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div role="group" aria-label="Mode de recherche" className={TAB_LIST_CLASS}>
            <ModeButton
              active={mode === "exercises"}
              onClick={() => setMode("exercises")}
              icon={<ListChecks size={15} aria-hidden="true" />}
            >
              Exercices
            </ModeButton>
            <ModeButton
              active={mode === "courses"}
              onClick={() => setMode("courses")}
              icon={<BookOpen size={15} aria-hidden="true" />}
            >
              Cours &amp; méthodes
            </ModeButton>
          </div>
          <p className="text-[12.5px] text-muted">
            {mode === "exercises"
              ? "Recherche dans les énoncés, les titres et les chapitres"
              : "Recherche plein texte dans les sections, les formulaires et les méthodes"}
          </p>
        </div>
        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="explorer-search" className="sr-only">
            {mode === "exercises"
              ? "Rechercher un exercice, une notion ou un chapitre"
              : "Rechercher dans les cours, les méthodes et les formulaires"}
          </label>
          <div className="relative">
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-pine"
            />
            <input
              id="explorer-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                mode === "exercises"
                  ? "Rechercher une notion, un thème, un chapitre… (ex. dérivée, suite, complexes)"
                  : "Rechercher dans les cours et méthodes… (ex. dérivée, récurrence, formule)"
              }
              autoComplete="off"
              spellCheck={false}
              className="field tap !py-3 !pl-11 !pr-11 !text-[15px] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Effacer la recherche"
                className="tap absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-paper-3 hover:text-ink"
              >
                <X size={16} />
              </button>
            ) : null}
          </div>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[12px] font-medium text-muted">
            <Sparkles size={13} className="text-ochre" aria-hidden="true" />
            Idées :
          </span>
          {ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => setQuery(idea)}
              className="tap rounded-full border border-rule bg-paper/70 px-2.5 py-1 text-[12px] font-semibold text-ink-2 transition-colors duration-150 hover:border-pine/30 hover:bg-pine-soft hover:text-pine-deep"
            >
              {idea}
            </button>
          ))}
        </div>
      </motion.div>

      {mode === "courses" ? (
        <motion.div {...enter(1)}>
          <CourseSearchPanel query={deferredQuery} onResetQuery={() => setQuery("")} />
        </motion.div>
      ) : !index ? (
        <div className="note-card flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
          <Spinner className="!h-6 !w-6" />
          <p className="text-[14px] font-semibold text-ink-2">
            Classement des {formatNumber(EXPLORER_TOTAL)} exercices…
          </p>
          <p className="text-[13px] text-muted">Un instant : l'index de recherche se prépare.</p>
        </div>
      ) : (
        <>
      {/* Thèmes */}
      <motion.section {...enter(1)} aria-labelledby="explorer-themes-titre" className="mb-5">
        <div className="mb-2.5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h2 id="explorer-themes-titre" className="font-display text-[21px] font-semibold leading-tight text-ink">
            Par thème
          </h2>
          <p className="text-[12.5px] text-muted">Tous les niveaux confondus. Clique sur un thème pour filtrer.</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
          {THEMES.map((t) => {
            const meta = THEME_META[t];
            const Icon = meta.icon;
            const active = theme === t;
            const count = themeCounts?.[t] ?? 0;
            return (
              <PressCard
                key={t}
                onClick={() => setTheme(active ? "all" : t)}
                ariaLabel={active ? `Retirer le filtre ${t}` : `Filtrer les exercices de ${t}`}
                ariaPressed={active}
                className={cn(
                  "note-card relative flex h-full items-center gap-2 px-2.5 py-2.5",
                  active && "border-pine/55 bg-pine-soft/40",
                  count === 0 && !active && "opacity-55",
                )}
              >
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]", meta.tile)}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-[14.5px] font-semibold leading-tight tracking-[-0.01em] text-ink">{t}</span>
                  <span className="mt-0.5 block truncate font-mono text-[10px] font-semibold text-muted">
                    {formatNumber(count)} exercice{count > 1 ? "s" : ""}
                  </span>
                </span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-pine-solid text-cream shadow-[0_2px_6px_rgba(29,42,36,0.28)]"
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                ) : null}
              </PressCard>
            );
          })}
        </div>
      </motion.section>

      {/* Filtres */}
      <motion.section {...enter(2)} aria-labelledby="explorer-filtres-titre" className="note-card mb-6 flex flex-col gap-4 px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="explorer-filtres-titre" className="eyebrow flex items-center gap-2 text-pine">
            <SlidersHorizontal size={13} aria-hidden="true" />
            Affiner la sélection
          </h2>
          {hasActiveFilters ? (
            <Button variant="ghost" size="sm" onClick={resetFilters} className="-my-1 text-muted hover:text-pine">
              <Undo2 size={13} />
              Tout effacer
            </Button>
          ) : null}
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <FilterGroup label="Niveau">
              <FilterChip active={level === "all"} onClick={() => setLevel("all")}>
                Tous
              </FilterChip>
              {levels.map((l) => (
                <FilterChip key={l.id} active={level === l.id} onClick={() => setLevel(l.id)}>
                  {l.shortName}
                </FilterChip>
              ))}
            </FilterGroup>
            <FilterGroup label="Source">
              <FilterChip active={source === "all"} onClick={() => setSource("all")}>
                Toutes
              </FilterChip>
              <FilterChip active={source === "cahier"} onClick={() => setSource("cahier")}>
                Cahier
              </FilterChip>
              <FilterChip active={source === "parcours"} onClick={() => setSource("parcours")}>
                Parcours
              </FilterChip>
            </FilterGroup>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <SelectField
              id="explorer-chapitre"
              label="Chapitre"
              value={effectiveChapterId}
              onChange={(value) => setChapterId(value)}
            >
              <option value="all">Tous les chapitres ({chapterOptions.length})</option>
              {chapterGroups.map((group) => (
                <optgroup key={group.levelId} label={group.label}>
                  {group.chapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {plainText(c.title)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </SelectField>

            <SelectField
              id="explorer-difficulte"
              label="Difficulté"
              value={difficulty === "all" ? "all" : String(difficulty)}
              onChange={(value) => {
                if (value === "all") setDifficulty("all");
                else {
                  const n = Number(value);
                  if (Number.isInteger(n) && n >= 1 && n <= 6) setDifficulty(n as Difficulty);
                }
              }}
            >
              <option value="all">Toutes les difficultés</option>
              {DIFFICULTY_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n} · {DIFFICULTY_LABEL[n]}
                </option>
              ))}
            </SelectField>

            <SelectField
              id="explorer-type"
              label="Type d'exercice"
              value={type}
              onChange={(value) => {
                if (value === "all") setType("all");
                else if ((TYPE_OPTIONS as string[]).includes(value)) setType(value as ExerciseType);
              }}
            >
              <option value="all">Tous les types</option>
              {TYPE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {EXERCISE_TYPE_LABEL[t]}
                </option>
              ))}
            </SelectField>
          </div>

          <FilterGroup label="Statut">
            {(Object.keys(STATUT_LABEL) as StatusFilter[]).map((value) => (
              <FilterChip key={value} active={status === value} onClick={() => setStatus(value)}>
                {STATUT_LABEL[value]}
              </FilterChip>
            ))}
          </FilterGroup>
        </div>
      </motion.section>

      {/* Résultats */}
      <section aria-labelledby="explorer-resultats-titre">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <div className="eyebrow mb-1 text-terra">Résultats</div>
            <h2 id="explorer-resultats-titre" className="font-display text-[24px] font-semibold leading-tight text-ink" role="status" aria-live="polite">
              {formatNumber(results.length)} exercice{results.length > 1 ? "s" : ""}
            </h2>
            <p className="mt-0.5 max-w-[620px] text-[13px] leading-snug text-muted">
              {queryText ? <>pour « {queryText} »</> : null}
              {queryText && activeSummary ? " · " : null}
              {activeSummary ? activeSummary : null}
              {!queryText && !activeSummary ? "Tout le programme, du plus accessible au niveau synthèse." : null}
            </p>
          </div>

          {randomChoices.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted">
                <Shuffle size={14} aria-hidden="true" />
                Séance au hasard :
              </span>
              {randomChoices.map((picked) => (
                <Button
                  key={picked}
                  variant="secondary"
                  size="sm"
                  onClick={() => launchRandom(picked)}
                  aria-label={`Lancer une séance de ${picked} exercice${picked > 1 ? "s" : ""} au hasard parmi les résultats`}
                >
                  {picked}
                </Button>
              ))}
            </div>
          ) : null}
        </div>

        {results.length === 0 ? (
          <EmptyState
            icon={<SearchX size={22} />}
            title="Aucun exercice ne correspond"
            action={
              <Button variant="secondary" onClick={resetFilters}>
                <Undo2 size={15} />
                Effacer les filtres
              </Button>
            }
          >
            Essaie un autre mot-clé, une autre orthographe, ou élargis les filtres (niveau, thème, difficulté…).
          </EmptyState>
        ) : (
          <>
            <ul className="flex flex-col gap-2.5">
              {visibleResults.map((item) => {
                const p = progress.get(item.id);
                const mastered = p?.mastered === true;
                const failed = p?.mastered === false;
                return (
                  <ResultRow
                    key={item.id}
                    item={item}
                    selected={selectedSet.has(item.id)}
                    mastered={mastered}
                    failed={failed}
                    onToggle={toggleSelected}
                    onStart={startOne}
                    onOpenChapter={openChapter}
                  />
                );
              })}
            </ul>

            {remaining > 0 ? (
              <div className="mt-4 flex flex-col items-center gap-1.5">
                <Button variant="secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Afficher {Math.min(PAGE_SIZE, remaining)} exercices de plus
                </Button>
                <p className="text-[12px] text-muted">
                  {formatNumber(visibleResults.length)} affichés sur {formatNumber(results.length)}
                </p>
              </div>
            ) : results.length > PAGE_SIZE ? (
              <p className="mt-4 text-center text-[12px] text-muted">
                {formatNumber(results.length)} exercices affichés en entier.
              </p>
            ) : null}
          </>
        )}
      </section>

      {/* Barre de sélection personnelle */}
      <AnimatePresence>
        {selected.length > 0 ? (
          <motion.div key="selection-bar" {...barMotion} className="sticky bottom-4 z-30 mt-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-cream/10 bg-forest px-4 py-3 text-cream shadow-[var(--shadow-lift)] sm:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream/10 text-gold">
                <ListChecks size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 basis-[180px]">
                <p className="font-display text-[17px] font-semibold leading-tight text-cream">
                  Ma séance · {selected.length} exercice{selected.length > 1 ? "s" : ""}
                </p>
                <p className="text-[12px] leading-snug text-cream/65">
                  Tes choix restent sélectionnés pendant que tu explores.
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => updateSelection(() => [])}
                className="!text-cream/80 hover:!bg-cream/10 hover:!text-cream"
              >
                Vider
              </Button>
              <Button variant="terra" size="sm" onClick={startSelection}>
                <Play size={14} />
                Lancer la séance ({selected.length})
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Bandeau de bas de page quand rien n'est sélectionné */}
      {selected.length === 0 && results.length > 0 ? (
        <p className="mt-6 text-center text-[12.5px] leading-relaxed text-muted">
          Astuce : ajoute des exercices avec « Ajouter » pour composer ta propre séance, ou lance-en au hasard parmi les
          résultats. Chaque exercice corrigé alimente ta progression et tes révisions.
        </p>
      ) : null}
        </>
      )}
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Ligne de résultat
// ---------------------------------------------------------------------------

const ResultRow = memo(function ResultRow({
  item,
  selected,
  mastered,
  failed,
  onToggle,
  onStart,
  onOpenChapter,
}: {
  item: ExplorerExercise;
  selected: boolean;
  mastered: boolean;
  failed: boolean;
  onToggle: (id: string) => void;
  onStart: (item: ExplorerExercise) => void;
  onOpenChapter: (item: ExplorerExercise) => void;
}) {
  const exercise = exerciseMap[item.id];
  const excerpt = useMemo(() => (exercise ? exercisePreview(exercise.prompt, 170) : ""), [exercise]);
  const level = levelMap[item.levelId];
  const theme = THEME_META[item.theme];
  const plainTitle = plainText(item.title);
  const points = item.points;

  return (
    <li
      className={cn(
        "cv-row note-card flex flex-wrap items-start gap-x-4 gap-y-3 px-4 py-3.5 transition-[border-color,box-shadow] duration-200 hover:border-rule-strong hover:shadow-[var(--shadow-lift)] sm:px-5",
        mastered && "border-good/30",
      )}
    >
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-mono text-[13px] font-bold",
            mastered ? "bg-good-soft text-good" : failed ? "bg-bad-soft text-bad" : "bg-paper-3 text-ink-2",
          )}
          aria-hidden="true"
        >
          {mastered ? (
            <CheckCircle2 size={19} />
          ) : failed ? (
            <XCircle size={19} />
          ) : item.source === "cahier" ? (
            item.n
          ) : (
            <BookOpen size={17} />
          )}
        </span>

        <div className="min-w-0 flex-1 basis-[280px]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="font-display text-[17px] font-semibold leading-snug text-ink">
              <InlineMath text={item.title} />
            </h3>
            {mastered ? <Badge tone="good">Maîtrisé</Badge> : failed ? <Badge tone="bad">À revoir</Badge> : null}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-muted">
            <span className="font-semibold text-ink-2">{level?.shortName ?? ""}</span>
            <span className="inline-flex items-center gap-1.5">
              <span className={cn("h-1.5 w-1.5 rounded-full", theme.dot)} aria-hidden="true" />
              {item.theme}
            </span>
            <button
              type="button"
              onClick={() => onOpenChapter(item)}
              title="Ouvrir le chapitre"
              className="tap min-w-0 rounded text-left font-medium text-pine underline-offset-2 transition-colors duration-150 hover:text-pine-deep hover:underline"
            >
              <InlineMath text={item.chapterTitle} />
            </button>
            {item.subpartTitle ? (
              <>
                <span aria-hidden="true" className="text-rule-strong">
                  ›
                </span>
                <span className="inline-flex min-w-0 max-w-full items-center gap-1 sm:max-w-[360px]">
                  <span className="truncate">
                    <InlineMath text={item.subpartTitle} />
                  </span>
                </span>
              </>
            ) : null}
          </div>

          {excerpt ? <p className="mt-1.5 line-clamp-1 text-[13px] leading-snug text-ink-2/85">{excerpt}</p> : null}

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
            <Badge tone={SOURCE_TONE[item.source]}>{SOURCE_LABEL[item.source]}</Badge>
            <span>{EXERCISE_TYPE_LABEL[item.type]}</span>
            <span className="inline-flex items-center gap-1.5">
              <DifficultyMeter level={item.difficulty} />
              {DIFFICULTY_LABEL[item.difficulty]}
            </span>
            <span>
              {points} pt{points > 1 ? "s" : ""}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 self-center">
          <FavoriteButton targetType="exercise" targetId={item.id} chapterId={item.chapterId} size="sm" />
          <Button
            variant={selected ? "quiet" : "secondary"}
            size="sm"
            onClick={() => onToggle(item.id)}
            aria-pressed={selected}
            aria-label={selected ? `Retirer « ${plainTitle} » de ma séance` : `Ajouter « ${plainTitle} » à ma séance`}
          >
            {selected ? <Check size={14} /> : <Plus size={14} />}
            {selected ? "Ajouté" : "Ajouter"}
          </Button>
          <Button
            variant={mastered ? "secondary" : "primary"}
            size="sm"
            onClick={() => onStart(item)}
            aria-label={`${mastered ? "Refaire" : failed ? "Réessayer" : "Faire"} l'exercice : ${plainTitle}`}
          >
            {mastered || failed ? <RotateCcw size={14} /> : <Play size={14} />}
            {mastered ? "Refaire" : failed ? "Réessayer" : "Faire"}
          </Button>
        </div>
    </li>
  );
});
