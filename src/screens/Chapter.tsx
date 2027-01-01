import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import * as TabsPrimitive from "@animate-ui/react/primitives/radix-ui/tabs";
import * as AccordionPrimitive from "@animate-ui/react/primitives/radix-ui/accordion";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileText,
  GraduationCap,
  Lightbulb,
  ListChecks,
  NotebookPen,
  Play,
  PlayCircle,
  RotateCcw,
  Target,
  Timer,
  XCircle,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useAppData, useNav, useSessions, type ChapterTab } from "../state/AppContext";
import { chapterMap, examPartCount, examQuestionCount, examsForChapter, isChapterPaper, levelMap, totalPoints } from "../data";
import { DIFFICULTY_LABEL, EXERCISE_TYPE_LABEL, type Chapter, type Exam, type Exercise } from "../data/types";
import type { ExamSession, ReviewItem } from "../lib/api";
import { chapterStats, examSessionsFor, formatShortDate, type ChapterStats, type ExerciseProgress } from "../lib/stats";
import { Screen, ScreenHeader } from "../components/layout";
import {
  Badge,
  Button,
  DifficultyMeter,
  EmptyState,
  PressCard,
  ProgressBar,
  TAB_LIST_CLASS,
  TAB_TRIGGER_CLASS,
} from "../components/ui";
import { InlineMath, MathText } from "../components/MathText";
import { CahierPanel } from "../components/CahierPanel";
import { TargetActions } from "../components/TargetActions";
import { cahierChapterStats, cahierExerciseMap } from "../data/cahier";
import { focusTab, methodTargetId, parseFocus, sectionTargetId } from "../lib/personal";
import { plainText } from "../lib/exerciseExplorer";
import { cn } from "../lib/utils";

const TABS: { value: ChapterTab; label: string; icon: typeof BookOpenText }[] = [
  { value: "cours", label: "Cours", icon: BookOpenText },
  { value: "methodes", label: "Méthodes", icon: Lightbulb },
  { value: "exercices", label: "Exercices", icon: ListChecks },
  { value: "cahier", label: "Cahier", icon: NotebookPen },
  { value: "ds", label: "DS du chapitre", icon: Timer },
];

export function ChapterScreen({
  chapterId,
  initialTab,
  initialFocus,
}: {
  chapterId: string;
  initialTab?: ChapterTab;
  initialFocus?: string;
}) {
  const { progress, reviews } = useAppData();
  const { sessions } = useSessions();
  const { navigate } = useNav();
  const { openRunner } = useActions();
  const chapter = chapterMap[chapterId];
  const startTab: ChapterTab = initialTab ?? focusTab(initialFocus) ?? "cours";
  const [tab, setTab] = useState<ChapterTab>(startTab);
  // Chaque panneau n'est monté qu'à sa première visite, puis conservé : revenir
  // sur le Cours (2 400 formules KaTeX) ou le Cahier est ensuite instantané.
  const [visited, setVisited] = useState<Set<ChapterTab>>(() => new Set<ChapterTab>([startTab]));
  const listRef = useRef<HTMLDivElement | null>(null);
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  useEffect(() => {
    if (!initialTab) return;
    setTab(initialTab);
    setVisited((prev) => (prev.has(initialTab) ? prev : new Set(prev).add(initialTab)));
  }, [initialTab, chapterId]);

  // Ciblage fin depuis la recherche de cours, les favoris ou le carnet
  // d'erreurs : ouvre le bon onglet, fait défiler jusqu'à la section, la
  // méthode ou l'exercice, puis le met en évidence quelques secondes.
  useEffect(() => {
    const parsed = parseFocus(initialFocus);
    if (!parsed) return;
    const targetTab: ChapterTab =
      parsed.kind === "section" ? "cours" : parsed.kind === "method" ? "methodes" : "exercices";
    setTab(targetTab);
    setVisited((prev) => (prev.has(targetTab) ? prev : new Set(prev).add(targetTab)));
    const id =
      parsed.kind === "section"
        ? `chapter-section-${parsed.value}`
        : parsed.kind === "method"
          ? `chapter-method-${parsed.value}`
          : `chapter-exercise-${parsed.value}`;
    let cancelled = false;
    let first = 0;
    let second = 0;
    let timer = 0;
    let highlighted: HTMLElement | null = null;

    first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        el.classList.add("focus-arrival");
        highlighted = el;
        timer = window.setTimeout(() => {
          el.classList.remove("focus-arrival");
        }, 3400);
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      window.clearTimeout(timer);
      highlighted?.classList.remove("focus-arrival");
    };
  }, [initialFocus, chapterId, reduce]);

  const stats = useMemo(() => (chapter ? chapterStats(chapter, progress) : null), [chapter, progress]);
  const cahierStats = useMemo(
    () => (chapter ? cahierChapterStats(chapter.id, progress) : null),
    [chapter, progress],
  );
  const chapterExams = useMemo(() => (chapter ? examsForChapter(chapter.id) : []), [chapter]);
  const reviewByExercise = useMemo(() => {
    const map = new Map<string, ReviewItem>();
    for (const r of reviews) map.set(r.exerciseId, r);
    return map;
  }, [reviews]);
  const chapterExerciseIds = useMemo(
    () => new Set((chapter?.exercises ?? []).map((ex) => ex.id)),
    [chapter],
  );

  const handleTab = useCallback((value: string) => {
    const next = value as ChapterTab;
    // Si la barre d'onglets est sortie de l'écran (bouton en bas du cours, carte
    // « Voir les méthodes »…), on replace le haut du nouveau panneau sous les
    // onglets au lieu de laisser le défilement au milieu de l'ancien panneau.
    const scroller = document.getElementById("contenu-principal");
    const list = listRef.current;
    if (scroller && list) {
      const scrollerRect = scroller.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      const tabsTop = listRect.top - scrollerRect.top + scroller.scrollTop;
      const target = Math.max(0, tabsTop - 16);
      if (scroller.scrollTop > target) scroller.scrollTop = target;
    }
    setTab((prev) => (prev === next ? prev : next));
    setVisited((prev) => (prev.has(next) ? prev : new Set(prev).add(next)));
  }, []);

  const startChapterTraining = useCallback(() => {
    if (!chapter) return;
    const unmastered = chapter.exercises.filter((e) => !progress.get(e.id)?.mastered);
    const ids = (unmastered.length > 0 ? unmastered : chapter.exercises).map((e) => e.id);
    openRunner({ title: chapter.title, exerciseIds: ids, mode: "practice" });
  }, [chapter, progress, openRunner]);

  const startExercise = useCallback(
    (ex: Exercise) => {
      if (!chapter) return;
      const p = progress.get(ex.id);
      const needsReview = p?.last ? !p.mastered : false;
      openRunner({
        title: chapter.title,
        exerciseIds: [ex.id],
        mode: needsReview ? "review" : "practice",
      });
    },
    [chapter, progress, openRunner],
  );

  const openExam = useCallback((examId: string) => navigate({ name: "exam", examId }), [navigate]);
  const openExams = useCallback(() => navigate({ name: "exams" }), [navigate]);

  const jumpToSection = useCallback(
    (index: number) => {
      const el = document.getElementById(`chapter-section-${index}`);
      el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    },
    [reduce],
  );

  if (!chapter || !stats) {
    return (
      <Screen>
        <ScreenHeader eyebrow="Parcours" title="Chapitre introuvable" back={{ label: "Retour au parcours", onClick: () => navigate({ name: "levels" }) }} />
        <EmptyState icon={<Compass size={22} />} title="Ce chapitre n'existe pas">
          Il a peut-être été renommé dans une version plus récente.
        </EmptyState>
      </Screen>
    );
  }

  // Révisions dues du chapitre (parcours + cahier) : un seul passage sur les révisions.
  const now = Date.now();
  let dueInChapter = 0;
  for (const r of reviews) {
    if (Date.parse(r.dueAt) > now) continue;
    if (chapterExerciseIds.has(r.exerciseId) || cahierExerciseMap[r.exerciseId]?.chapterId === chapter.id) {
      dueInChapter += 1;
    }
  }

  const level = levelMap[chapter.levelId];

  const parsedFocus = parseFocus(initialFocus);
  let focusedMethod: number | null = null;
  if (parsedFocus?.kind === "method") {
    const n = Number(parsedFocus.value);
    if (Number.isInteger(n) && n >= 0) focusedMethod = n;
  }

  const enter = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: tokens.transition.fade } }
    : { initial: { opacity: 0, transform: "translateY(10px)" }, animate: { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal } };

  return (
    <Screen>
      <ScreenHeader
        back={{ label: level?.name ?? "Niveau", onClick: () => navigate({ name: "level", levelId: chapter.levelId }) }}
        eyebrow={`${level?.shortName ?? ""} · ${chapter.theme} · Trimestre ${chapter.trimester}`}
        title={chapter.title}
        subtitle={chapter.subtitle}
        actions={
          <>
            <Button variant="secondary" onClick={() => handleTab("ds")}>
              <Timer size={16} />
              DS du chapitre
            </Button>
            <Button variant="primary" onClick={startChapterTraining}>
              <Play size={16} />
              S'entraîner
            </Button>
          </>
        }
      />

      {/* Bandeau de maîtrise */}
      <motion.div {...enter} className="note-card mb-6 flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
        <div className="min-w-[220px] flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[13px] font-semibold text-ink-2">
              Maîtrise du chapitre · {stats.mastered}/{stats.total} exercices
            </span>
            <span className="font-display text-[20px] font-semibold leading-none text-pine">{stats.percent} %</span>
          </div>
          <ProgressBar value={stats.mastered} max={Math.max(1, stats.total)} label="Maîtrise du chapitre" className="mt-2" />
        </div>
        <div className="flex items-center gap-5 text-[12.5px] text-muted">
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Tentatives</span>
            <span className="mt-0.5 block font-display text-[18px] font-semibold leading-none text-ink">{stats.attempts}</span>
          </span>
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Précision</span>
            <span className="mt-0.5 block font-display text-[18px] font-semibold leading-none text-ink">
              {stats.attempts > 0 ? `${stats.accuracy} %` : "—"}
            </span>
          </span>
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Révisions dues</span>
            <span className="mt-0.5 block font-display text-[18px] font-semibold leading-none text-ink">
              {dueInChapter}
            </span>
          </span>
        </div>
      </motion.div>

      <TabsPrimitive.Root value={tab} onValueChange={handleTab}>
        <TabsPrimitive.List ref={listRef} aria-label="Sections du chapitre" className={TAB_LIST_CLASS}>
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.value;
            return (
              <TabsPrimitive.Trigger
                key={t.value}
                value={t.value}
                id={`chapter-tab-${t.value}`}
                aria-controls={`chapter-panel-${t.value}`}
                className={TAB_TRIGGER_CLASS}
              >
                <Icon size={15} strokeWidth={active ? 2.3 : 2} />
                {t.label}
                {t.value === "exercices" ? (
                  <span className="rounded-full bg-ink/8 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-2">
                    {chapter.exercises.length}
                  </span>
                ) : null}
                {t.value === "ds" && chapterExams.length > 0 ? (
                  <span className="rounded-full bg-ink/8 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-2">
                    {chapterExams.length}
                  </span>
                ) : null}
                {t.value === "cahier" && cahierStats ? (
                  <span className="rounded-full bg-ink/8 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-2">
                    {cahierStats.availableSubparts}/{cahierStats.subparts}
                  </span>
                ) : null}
              </TabsPrimitive.Trigger>
            );
          })}
        </TabsPrimitive.List>

        {/* Les panneaux restent montés après leur première visite (hidden + inert
            gérés par l'attribut hidden) : changer d'onglet ne reconstruit plus
            des milliers de nœuds KaTeX ni les 131 cartes du cahier. */}
        {visited.has("cours") ? (
          <ChapterPanel value="cours" active={tab === "cours"}>
            <CoursPanel chapter={chapter} onTab={handleTab} onJump={jumpToSection} />
          </ChapterPanel>
        ) : null}

        {visited.has("methodes") ? (
          <ChapterPanel value="methodes" active={tab === "methodes"}>
            <MethodesPanel chapter={chapter} initialOpenMethod={focusedMethod} />
          </ChapterPanel>
        ) : null}

        {visited.has("exercices") ? (
          <ChapterPanel value="exercices" active={tab === "exercices"}>
            <ExercicesPanel
              chapter={chapter}
              stats={stats}
              progress={progress}
              reviewByExercise={reviewByExercise}
              onTrain={startChapterTraining}
              onStart={startExercise}
            />
          </ChapterPanel>
        ) : null}

        {visited.has("cahier") ? (
          <ChapterPanel value="cahier" active={tab === "cahier"}>
            <CahierPanel chapterId={chapter.id} />
          </ChapterPanel>
        ) : null}

        {visited.has("ds") ? (
          <ChapterPanel value="ds" active={tab === "ds"}>
            <DsPanel chapterExams={chapterExams} sessions={sessions} onOpen={openExam} onAllExams={openExams} />
          </ChapterPanel>
        ) : null}
      </TabsPrimitive.Root>
    </Screen>
  );
}

/** Panneau d'onglet accessible, monté une fois puis simplement masqué quand inactif. */
function ChapterPanel({ value, active, children }: { value: ChapterTab; active: boolean; children: ReactNode }) {
  return (
    <div
      role="tabpanel"
      id={`chapter-panel-${value}`}
      aria-labelledby={`chapter-tab-${value}`}
      data-state={active ? "active" : "inactive"}
      data-value={value}
      hidden={!active}
      tabIndex={0}
      className="mt-6 outline-none"
    >
      {children}
    </div>
  );
}

/* ------------------------------- Cours ------------------------------- */

const CoursPanel = memo(function CoursPanel({
  chapter,
  onTab,
  onJump,
}: {
  chapter: Chapter;
  onTab: (tab: ChapterTab) => void;
  onJump: (index: number) => void;
}) {
  const listRef = useRef<HTMLDivElement | null>(null);

  // Les sections hors écran sont différées (content-visibility) : quand elles se
  // rendent, la hauteur de la page s'ajuste. Si on était tout en bas (touche Fin,
  // barre de défilement, bouton d'action), on reste collé en bas au lieu de
  // rester à mi-chemin pendant que le contenu grandit.
  useEffect(() => {
    const list = listRef.current;
    const scroller = document.getElementById("contenu-principal");
    if (!list || !scroller || typeof ResizeObserver === "undefined") return;
    let lastHeight = scroller.scrollHeight;
    let hidden = false;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      // Onglet masqué (display:none) : on oublie la hauteur de référence pour
      // ne pas coller la page en bas au moment où le panneau réapparaît.
      if (entry.contentRect.height === 0) {
        hidden = true;
        lastHeight = scroller.scrollHeight;
        return;
      }
      const height = scroller.scrollHeight;
      if (hidden) {
        hidden = false;
        lastHeight = height;
        return;
      }
      if (height === lastHeight) return;
      const wasAtBottom = scroller.scrollTop + scroller.clientHeight >= lastHeight - 2;
      lastHeight = height;
      if (wasAtBottom && scroller.scrollTop + scroller.clientHeight < height - 2) {
        scroller.scrollTop = height;
      }
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_292px]">
      <div ref={listRef} className="flex flex-col gap-4">
        {chapter.course.map((section, i) => {
          const kind = section.kind ?? "cours";
          return (
            <article
              key={section.title}
              id={`chapter-section-${i}`}
              style={{ containIntrinsicSize: `auto ${Math.round(90 + section.body.length * 0.43)}px` } as CSSProperties}
              className={cn(
                "cv-section note-card scroll-mt-6 px-6 py-5 sm:px-7 sm:py-6",
                kind === "approfondissement" && "border-plum/25 bg-plum-soft/20",
                kind === "formulaire" && "border-pine/25 bg-pine-soft/35",
              )}
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h2 className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2 font-display text-[22px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 self-center rounded-full",
                      kind === "approfondissement" ? "bg-plum" : kind === "formulaire" ? "bg-pine" : "bg-terra",
                    )}
                    aria-hidden="true"
                  />
                  <InlineMath text={section.title} className="min-w-0 flex-1" />
                  {kind === "approfondissement" ? <Badge tone="plum">Niveau grands lycées</Badge> : null}
                  {kind === "formulaire" ? <Badge tone="pine">Formulaire</Badge> : null}
                </h2>
                <TargetActions
                  targetType="section"
                  targetId={sectionTargetId(chapter.id, i)}
                  chapterId={chapter.id}
                  editorLabel={plainText(section.title)}
                  size="sm"
                  className="-mr-1.5 -mt-1 shrink-0"
                />
              </div>
              <MathText text={section.body} />
            </article>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-pine/30 bg-pine-soft/40 px-5 py-4">
          <div>
            <p className="font-display text-[17px] font-semibold text-ink">Le cours est lu ? Place à la pratique.</p>
            <p className="text-[13px] text-muted">Les exercices sont corrigés pas à pas et alimentent tes révisions.</p>
          </div>
          <Button variant="primary" onClick={() => onTab("exercices")}>
            Aller aux exercices
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>

      {/* Colonne latérale */}
      <aside className="flex flex-col gap-4 lg:sticky lg:top-6">
        <div className="note-card px-5 py-4">
          <div className="eyebrow mb-3 flex items-center gap-2 text-pine">
            <Target size={13} />
            Objectifs du chapitre
          </div>
          <ul className="flex flex-col gap-2.5">
            {chapter.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink-2">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-pine-mid" />
                <span><InlineMath text={obj} /></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="note-card px-5 py-4">
          <div className="eyebrow mb-3 flex items-center gap-2 text-terra">
            <FileText size={13} />
            Plan du cours
          </div>
          <ol className="flex max-h-[300px] flex-col gap-1 overflow-y-auto pr-1">
            {chapter.course.map((section, i) => (
              <li key={section.title}>
                <button
                  type="button"
                  onClick={() => onJump(i)}
                  className={cn(
                    "tap w-full rounded-lg px-2 py-1.5 text-left text-[13px] leading-snug transition-colors duration-150 hover:bg-pine-soft/60",
                    section.kind === "approfondissement"
                      ? "font-medium text-plum hover:text-plum"
                      : section.kind === "formulaire"
                        ? "font-medium text-pine-deep"
                        : "text-ink-2 hover:text-pine-deep",
                  )}
                >
                  <InlineMath text={section.title} />
                </button>
              </li>
            ))}
          </ol>
        </div>

        {chapter.methods && chapter.methods.length > 0 ? (
          <div className="note-card bg-forest px-5 py-4 text-cream">
            <div className="eyebrow mb-1.5 text-gold">Méthodes</div>
            <p className="font-display text-[17px] font-medium leading-snug">
              {chapter.methods.length} méthodes types pour rédiger sans hésiter.
            </p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onTab("methodes")}
              className="mt-3 !border-cream/20 !text-cream hover:!bg-cream/10"
            >
              Voir les méthodes
              <ArrowRight size={14} />
            </Button>
          </div>
        ) : null}
      </aside>
    </div>
  );
});

/* ----------------------------- Méthodes ----------------------------- */

const MethodesPanel = memo(function MethodesPanel({
  chapter,
  initialOpenMethod,
}: {
  chapter: Chapter;
  initialOpenMethod: number | null;
}) {
  const methods = chapter.methods ?? [];
  // Accordéon piloté : la recherche de cours, les favoris et le carnet
  // d'erreurs peuvent ouvrir directement la méthode ciblée.
  const [open, setOpen] = useState<string>(() => {
    if (initialOpenMethod !== null && methods[initialOpenMethod]) return `method-${initialOpenMethod}`;
    return methods.length > 0 ? "method-0" : "";
  });

  useEffect(() => {
    if (initialOpenMethod === null) return;
    if (!chapter.methods?.[initialOpenMethod]) return;
    setOpen(`method-${initialOpenMethod}`);
  }, [initialOpenMethod, chapter.methods]);

  if (methods.length === 0) {
    return (
      <EmptyState icon={<Lightbulb size={22} />} title="Pas de fiche méthode pour ce chapitre">
        Les méthodes sont intégrées directement dans le cours et les corrigés d'exercices.
      </EmptyState>
    );
  }
  return (
    <div className="max-w-[860px]">
      <p className="mb-4 text-[14px] text-muted">
        Les méthodes types du chapitre, rédigées comme on attend qu'elles le soient sur une copie. Clique sur une méthode pour la déplier.
      </p>
      <AccordionPrimitive.Root
        type="single"
        collapsible
        value={open}
        onValueChange={setOpen}
        className="note-card divide-y divide-rule overflow-hidden px-5 sm:px-6"
      >
        {methods.map((method, i) => (
          <AccordionPrimitive.Item key={method.title} value={`method-${i}`} className="border-rule">
            <AccordionPrimitive.Header className="flex items-center gap-1 pr-1">
              <AccordionPrimitive.Trigger
                id={`chapter-method-${i}`}
                className="group flex min-w-0 flex-1 scroll-mt-6 items-center gap-3 rounded-lg py-4 text-left font-display text-[18.5px] font-semibold leading-snug tracking-[-0.01em] text-ink outline-none transition-colors duration-150 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-terra-soft font-mono text-[11.5px] font-bold text-terra">
                  M{i + 1}
                </span>
                <InlineMath text={method.title} className="flex-1" />
                <ChevronDown
                  size={18}
                  className="shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180"
                />
              </AccordionPrimitive.Trigger>
              <TargetActions
                targetType="method"
                targetId={methodTargetId(chapter.id, i)}
                chapterId={chapter.id}
                editorLabel={plainText(method.title)}
                size="sm"
                className="shrink-0"
              />
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content>
              <div className="pb-5 pl-10 pr-2">
                <MathText text={method.body} compact />
              </div>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        ))}
      </AccordionPrimitive.Root>
    </div>
  );
});

/* ----------------------------- Exercices ----------------------------- */

const ExercicesPanel = memo(function ExercicesPanel({
  chapter,
  stats,
  progress,
  reviewByExercise,
  onTrain,
  onStart,
}: {
  chapter: Chapter;
  stats: ChapterStats;
  progress: Map<string, ExerciseProgress>;
  reviewByExercise: Map<string, ReviewItem>;
  onTrain: () => void;
  onStart: (ex: Exercise) => void;
}) {
  const now = Date.now();
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] text-muted">
          {stats.mastered} maîtrisé{stats.mastered > 1 ? "s" : ""} sur {stats.total} ·{" "}
          {stats.attempted > 0
            ? `${stats.attempted} exercice${stats.attempted > 1 ? "s" : ""} déjà travaillé${stats.attempted > 1 ? "s" : ""}`
            : "aucun exercice travaillé pour l'instant"}
          .
        </p>
        <Button variant="primary" size="md" onClick={onTrain}>
          <Play size={15} />
          {stats.mastered === stats.total ? "Refaire le chapitre" : "Tout entraîner"}
        </Button>
      </div>

      <ul className="flex flex-col gap-2.5">
        {chapter.exercises.map((ex, i) => {
          const p = progress.get(ex.id);
          const mastered = p?.mastered === true;
          const failed = p?.last ? !p.mastered : false;
          const review = reviewByExercise.get(ex.id);
          const pendingReview = review ? Date.parse(review.dueAt) <= now : false;
          const points = ex.points ?? 1;
          return (
            <li
              key={ex.id}
              id={`chapter-exercise-${ex.id}`}
              className={cn(
                "cv-row note-card flex scroll-mt-6 flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5 transition-[border-color,box-shadow] duration-200 hover:border-rule-strong hover:shadow-[var(--shadow-lift)] sm:px-5",
                mastered && "border-good/30",
              )}
            >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-mono text-[13px] font-bold",
                    mastered
                      ? "bg-good-soft text-good"
                      : failed
                        ? "bg-bad-soft text-bad"
                        : "bg-paper-3 text-ink-2",
                  )}
                >
                  {mastered ? <CheckCircle2 size={19} /> : failed ? <XCircle size={19} /> : String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1 basis-[260px]">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <h3 className="font-display text-[17.5px] font-semibold leading-snug text-ink">{ex.title}</h3>
                    {mastered ? <Badge tone="good">Maîtrisé</Badge> : failed ? <Badge tone="bad">À revoir</Badge> : <Badge tone="neutral">Non fait</Badge>}
                    {ex.difficulty === 4 ? <Badge tone="plum">Type LLG / Henry-IV</Badge> : null}
                    {pendingReview ? <Badge tone="ochre">Révision due</Badge> : null}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted">
                    <span>{EXERCISE_TYPE_LABEL[ex.type]}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <DifficultyMeter level={ex.difficulty} />
                      {DIFFICULTY_LABEL[ex.difficulty]}
                    </span>
                    <span>
                      {points} pt{points > 1 ? "s" : ""}
                    </span>
                    {p ? (
                      <span>
                        {p.attempts} tentative{p.attempts > 1 ? "s" : ""} · dernière le {p.last ? formatShortDate(p.last.createdAt) : "—"}
                      </span>
                    ) : null}
                    {pendingReview && review ? (
                      <span>
                        révision {formatShortDate(review.dueAt)}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <TargetActions
                    targetType="exercise"
                    targetId={ex.id}
                    chapterId={chapter.id}
                    editorLabel={plainText(ex.title)}
                    size="sm"
                  />
                  <Button
                    variant={mastered ? "secondary" : "primary"}
                    size="sm"
                    onClick={() => onStart(ex)}
                    className="shrink-0"
                  >
                    {p ? <RotateCcw size={14} /> : <Play size={14} />}
                    {mastered ? "Refaire" : p ? "Réessayer" : "Faire l'exercice"}
                  </Button>
                </div>
            </li>
          );
        })}
      </ul>
    </>
  );
});

/* -------------------------------- DS -------------------------------- */

const DsPanel = memo(function DsPanel({
  chapterExams,
  sessions,
  onOpen,
  onAllExams,
}: {
  chapterExams: Exam[];
  sessions: ExamSession[];
  onOpen: (examId: string) => void;
  onAllExams: () => void;
}) {
  const papers = chapterExams.filter(isChapterPaper);
  const express = chapterExams.filter((exam) => !isChapterPaper(exam));

  const renderCard = (exam: Exam, tone: "plum" | "terra", kindLabel: string) => {
    const pts = totalPoints(exam);
    const history = examSessionsFor(sessions, exam.id);
    const running = sessions.some((s) => s.examId === exam.id && s.status === "in_progress");
    const best = history.reduce((m, s) => Math.max(m, s.maxScore > 0 ? s.score / s.maxScore : 0), 0);
    return (
      <PressCard
        key={exam.id}
        onClick={() => onOpen(exam.id)}
        className="note-card flex h-full flex-col gap-3 p-5"
        ariaLabel={`Ouvrir ${exam.title}`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={tone}>{kindLabel}</Badge>
          <Badge tone="neutral">{exam.durationMin} min</Badge>
          <Badge tone="neutral">{pts} points</Badge>
          <Badge tone="neutral">{examPartCount(exam)} exercices</Badge>
          {examQuestionCount(exam) > examPartCount(exam) ? (
            <Badge tone="neutral">{examQuestionCount(exam)} questions</Badge>
          ) : null}
          {running ? <Badge tone="ochre">En cours</Badge> : null}
        </div>
        <h3 className="font-display text-[21px] font-semibold leading-snug text-ink">{exam.title}</h3>
        <p className="text-[13.5px] leading-relaxed text-ink-2">{exam.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-rule pt-3">
          <span className="text-[12.5px] text-muted">
            {history.length > 0
              ? `${history.length} copie${history.length > 1 ? "s" : ""} · meilleur score ${Math.round(best * 100)} %`
              : "Chronométré · corrigé détaillé à la fin"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-pine">
            {running ? "Reprendre" : <><PlayCircle size={15} /> {history.length > 0 ? "Rouvrir" : "Commencer"}</>}
          </span>
        </div>
      </PressCard>
    );
  };

  return (
    <>
      {papers.length > 0 ? (
        <section aria-label="Devoirs type LLG / Henry-IV">
          <div className="mb-4">
            <p className="eyebrow mb-1 text-plum">Type LLG / Henry-IV</p>
            <h3 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.01em] text-ink">
              Cinq copies à rédiger
            </h3>
            <p className="mt-1 max-w-3xl text-[13.5px] leading-relaxed text-muted">
              Cinq devoirs originaux calibrés grands lycées, du premier entraînement au défi : un énoncé commun par
              exercice, des questions notées séparément sur 20 points et un corrigé détaillé par question.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {papers.map((exam) => renderCard(exam, "plum", "Type LLG / Henry-IV"))}
          </div>
        </section>
      ) : null}

      {express.length > 0 ? (
        <section aria-label="DS express du chapitre" className={cn(papers.length > 0 && "mt-8")}>
          <div className="mb-4">
            <p className="eyebrow mb-1 text-terra">DS express</p>
            <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink">
              Deux devoirs de 55 minutes
            </h3>
            <p className="mt-1 max-w-3xl text-[13.5px] leading-relaxed text-muted">
              Les exercices du chapitre à faire en conditions réelles, sans indice ni corrigé, avec un chronomètre.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {express.map((exam) => renderCard(exam, "terra", "DS de chapitre"))}
          </div>
        </section>
      ) : null}

      {chapterExams.length === 0 ? (
        <EmptyState icon={<Timer size={22} />} title="Pas de DS pour ce chapitre">
          Rends-toi dans les examens blancs pour t'entraîner en conditions réelles.
        </EmptyState>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rule bg-paper-2/70 px-5 py-4">
        <div className="flex items-start gap-3">
          <GraduationCap size={19} className="mt-0.5 shrink-0 text-pine" />
          <div>
            <p className="font-display text-[16.5px] font-semibold text-ink">Envie de te mesurer à une épreuve complète ?</p>
            <p className="text-[13px] text-muted">
              DS blancs de 1 h à 2 h, épreuves anticipées de Première et concours blanc de Maths expertes.
            </p>
          </div>
        </div>
        <Button variant="secondary" onClick={onAllExams}>
          Tous les examens blancs
          <ArrowRight size={15} />
        </Button>
      </div>
    </>
  );
});
