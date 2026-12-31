import { memo, useCallback, useMemo, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import * as AccordionPrimitive from "@animate-ui/react/primitives/radix-ui/accordion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  Layers,
  ListChecks,
  LockKeyhole,
  NotebookPen,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useAppData } from "../state/AppContext";
import type { ExerciseProgress } from "../lib/stats";
import {
  cahierChapterMap,
  cahierChapterStats,
  subpartStats,
  type CahierChapter,
  type CahierChapterStats,
  type CahierExercise,
  type CahierPart,
  type CahierSubpart,
} from "../data/cahier";
import { DIFFICULTY_LABEL, EXERCISE_TYPE_LABEL } from "../data/types";
import { Badge, Button, DifficultyMeter, EmptyState, PressCard, ProgressBar } from "./ui";
import { InlineMath } from "./MathText";
import { SolutionText } from "./SolutionText";
import { cn } from "../lib/utils";

/** Titre de sous-partie sans LaTeX, pour les textes bruts (titre de fenêtre du runner). */
function plainTitle(title: string): string {
  return title
    .replace(/\$([^$]*)\$/g, (_m, tex: string) =>
      tex
        .replace(/\\mathbb\{([A-Z])\}/g, "$1")
        .replace(/\\mathcal\{([A-Z])\}/g, "$1")
        .replace(/\\[a-zA-Z]+/g, " ")
        .replace(/[{}\\^_]/g, "")
        .replace(/\s+/g, " "),
    )
    .replace(/\s+/g, " ")
    .trim();
}

function partKindTone(kind: CahierPart["kind"]): "plum" | "pine" | null {
  if (kind === "approfondissement") return "plum";
  if (kind === "formulaire") return "pine";
  return null;
}

function partKindLabel(kind: CahierPart["kind"]): string {
  if (kind === "approfondissement") return "Grands lycées";
  if (kind === "formulaire") return "Formulaire";
  return "";
}

/**
 * Onglet « Cahier » d'un chapitre : le cours repris partie par partie et
 * sous-partie par sous-partie, avec 20 exercices par sous-partie (difficulté
 * progressive). Les corrigés détaillés sont regroupés à la fin, séparés des
 * exercices, pour chercher seul avant de les consulter.
 */
export const CahierPanel = memo(function CahierPanel({ chapterId }: { chapterId: string }) {
  const { progress } = useAppData();
  const { openRunner } = useActions();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const closeSubpart = useCallback(() => setSelectedId(null), []);

  const chapter = cahierChapterMap[chapterId];
  const stats = useMemo(() => cahierChapterStats(chapterId, progress), [chapterId, progress]);

  const selected = useMemo(() => {
    if (!selectedId || !chapter) return null;
    for (const part of chapter.parts) {
      const subpart = part.subparts.find((sp) => sp.id === selectedId);
      if (subpart) return { part, subpart };
    }
    return null;
  }, [chapter, selectedId]);

  if (!chapter) {
    return (
      <EmptyState icon={<NotebookPen size={22} />} title="Cahier indisponible">
        Ce chapitre n'a pas encore de plan de cahier d'entraînement.
      </EmptyState>
    );
  }

  const enter = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: tokens.transition.fade } }
    : {
        initial: { opacity: 0, transform: "translateY(8px)" },
        animate: { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal },
      };

  return (
    <div>
      {/* Le plan reste monté (simplement masqué) pendant la consultation d'une
          sous-partie : le retour est instantané, sans reconstruire 131 cartes. */}
      <motion.div hidden={Boolean(selected)} {...enter}>
        <CahierOverview chapter={chapter} stats={stats} progress={progress} onOpen={setSelectedId} />
      </motion.div>
      {selected ? (
        <motion.div key={`detail-${selected.subpart.id}`} {...enter}>
          <SubpartDetail
            part={selected.part}
            subpart={selected.subpart}
            onBack={closeSubpart}
            onStart={(ids, mode) =>
              openRunner({ title: `Cahier · ${plainTitle(selected.subpart.title)}`, exerciseIds: ids, mode })
            }
          />
        </motion.div>
      ) : null}
    </div>
  );
});

/* ----------------------------- Vue d'ensemble ----------------------------- */

const CahierOverview = memo(function CahierOverview({
  chapter,
  stats,
  progress,
  onOpen,
}: {
  chapter: CahierChapter;
  stats: CahierChapterStats;
  progress: Map<string, ExerciseProgress>;
  onOpen: (subpartId: string) => void;
}) {
  return (
    <>
            {/* Bandeau de présentation */}
            <div className="note-card mb-5 px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                <div className="min-w-0 flex-1 basis-[320px]">
                  <div className="eyebrow mb-1.5 flex items-center gap-2 text-terra">
                    <NotebookPen size={13} />
                    Cahier d'entraînement
                  </div>
                  <h2 className="font-display text-[22px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                    20 exercices par sous-partie, du plus simple au plus difficile
                  </h2>
                  <p className="mt-1.5 max-w-[680px] text-[13.5px] leading-relaxed text-muted">
                    Le cours est repris tel quel : chaque partie, puis chaque sous-partie (chaque notion). Pour chaque
                    sous-partie, tu travailles sur feuille et tu saisis seulement ta réponse finale. Les corrigés détaillés
                    sont rangés à la fin de chaque sous-partie, séparés des exercices : cherche d'abord seul, puis consulte-les.
                  </p>
                </div>
                <div className="min-w-[230px] flex-1 basis-[240px] sm:max-w-[300px]">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] font-semibold text-ink-2">
                      Sous-parties disponibles
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-muted">
                      {stats.availableSubparts}/{stats.subparts}
                    </span>
                  </div>
                  <ProgressBar
                    value={stats.availableSubparts}
                    max={Math.max(1, stats.subparts)}
                    label="Sous-parties disponibles dans le cahier"
                    className="mt-2"
                  />
                  <p className="mt-2 text-[12.5px] text-muted">
                    {stats.availableExercises > 0 ? (
                      <>
                        {stats.availableExercises} exercices rédigés
                        {stats.attempted > 0 ? (
                          <>
                            {" "}
                            · {stats.mastered} maîtrisé{stats.mastered > 1 ? "s" : ""} · {stats.attempted} déjà travaillé
                            {stats.attempted > 1 ? "s" : ""}
                          </>
                        ) : (
                          " · aucun exercice travaillé pour l'instant"
                        )}
                        .
                      </>
                    ) : (
                      "Les premières sous-parties de ce chapitre sont en cours de rédaction."
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Plan du cours : parties et sous-parties */}
            <div className="flex flex-col gap-4">
              {chapter.parts.map((part) => {
                const tone = partKindTone(part.kind);
                const label = partKindLabel(part.kind);
                return (
                  <section
                    key={part.id}
                    style={{ containIntrinsicSize: `auto ${Math.round(96 + part.subparts.length * 86)}px` } as CSSProperties}
                    className={cn(
                      "cv-section note-card px-5 py-5 sm:px-6",
                      part.kind === "approfondissement" && "border-plum/25 bg-plum-soft/15",
                      part.kind === "formulaire" && "border-pine/25 bg-pine-soft/25",
                    )}
                    aria-label={part.title}
                  >
                    <div className="mb-3.5 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <h3 className="flex min-w-0 flex-1 items-start gap-2.5 font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                        <span
                          className={cn(
                            "mt-[7px] h-2 w-2 shrink-0 rounded-full",
                            part.kind === "approfondissement" ? "bg-plum" : part.kind === "formulaire" ? "bg-pine" : "bg-terra",
                          )}
                          aria-hidden="true"
                        />
                        <InlineMath text={part.title} className="min-w-0" />
                      </h3>
                      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                        {tone && label ? <Badge tone={tone}>{label}</Badge> : null}
                        <Badge tone="neutral">{part.subparts.length} sous-partie{part.subparts.length > 1 ? "s" : ""}</Badge>
                      </div>
                    </div>

                    <ul className="flex flex-col gap-2">
                      {part.subparts.map((subpart, k) => {
                        const isAvailable = subpart.exercises.length > 0;
                        const s = subpartStats(subpart, progress);
                        const failedCount = isAvailable
                          ? subpart.exercises.filter((ex) => {
                              const p = progress.get(ex.id);
                              return p?.last ? !p.mastered : false;
                            }).length
                          : 0;
                        return (
                          <li key={subpart.id}>
                            <PressCard
                              disabled={!isAvailable}
                              onClick={() => onOpen(subpart.id)}
                              ariaLabel={isAvailable ? `Ouvrir la sous-partie ${plainTitle(subpart.title)}` : `${plainTitle(subpart.title)} : en préparation`}
                              className={cn(
                                "flex items-center gap-3 rounded-2xl border border-rule bg-white/75 px-4 py-3",
                                !isAvailable && "cursor-default bg-paper-2/50 opacity-75 hover:border-rule hover:shadow-none",
                              )}
                            >
                              <span
                                className={cn(
                                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-[12px] font-bold",
                                  s.mastered > 0
                                    ? "bg-good-soft text-good"
                                    : failedCount > 0
                                      ? "bg-bad-soft text-bad"
                                      : "bg-paper-3 text-ink-2",
                                )}
                              >
                                {isAvailable && s.mastered === subpart.exercises.length ? (
                                  <CheckCircle2 size={17} />
                                ) : (
                                  `${k + 1}`.padStart(2, "0")
                                )}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block font-display text-[16.5px] font-semibold leading-snug text-ink">
                                  <InlineMath text={subpart.title} />
                                </span>
                                <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
                                  {isAvailable ? (
                                    <>
                                      <span className="inline-flex items-center gap-1.5">
                                        <ListChecks size={13} />
                                        {subpart.exercises.length} exercices · 4 niveaux
                                      </span>
                                      <span>
                                        {s.mastered}/{s.total} maîtrisé{s.mastered > 1 ? "s" : ""}
                                        {s.attempted > 0 ? ` · ${s.attempted} tenté${s.attempted > 1 ? "s" : ""}` : ""}
                                      </span>
                                    </>
                                  ) : (
                                    <span className="inline-flex items-center gap-1.5">
                                      <LockKeyhole size={12} />
                                      En préparation
                                    </span>
                                  )}
                                </span>
                              </span>
                              {isAvailable ? (
                                <span className="flex shrink-0 items-center gap-3">
                                  <span className="hidden w-[92px] sm:block">
                                    <ProgressBar value={s.mastered} max={s.total} label={`Maîtrise : ${plainTitle(subpart.title)}`} />
                                  </span>
                                  <ChevronRight size={17} className="text-muted" />
                                </span>
                              ) : (
                                <Badge tone="neutral">À venir</Badge>
                              )}
                            </PressCard>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
    </>
  );
});

/* ------------------------------ Détail d'une sous-partie ------------------------------ */

const SubpartDetail = memo(function SubpartDetail({
  part,
  subpart,
  onBack,
  onStart,
}: {
  part: CahierPart;
  subpart: CahierSubpart;
  onBack: () => void;
  onStart: (exerciseIds: string[], mode: "practice" | "review") => void;
}) {
  const { progress } = useAppData();
  const reduce = useShouldReduceMotion();
  const exercises = subpart.exercises;
  const s = subpartStats(subpart, progress);

  const unmastered = exercises.filter((ex) => !progress.get(ex.id)?.mastered);
  const seriesIds = (unmastered.length > 0 ? unmastered : exercises).map((ex) => ex.id);
  const seriesLabel =
    exercises.length === 0
      ? "Série indisponible"
      : s.attempted === 0
        ? `Lancer la série (${exercises.length} exercices)`
        : unmastered.length === 0
          ? "Refaire la série complète"
          : `Reprendre les exercices non maîtrisés (${unmastered.length})`;

  const startOne = (ex: CahierExercise) => {
    const p = progress.get(ex.id);
    onStart([ex.id], p?.last && !p.mastered ? "review" : "practice");
  };

  const tone = partKindTone(part.kind);
  const label = partKindLabel(part.kind);

  return (
    <div>
      {/* Fil d'Ariane + retour */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft size={15} />
          Toutes les sous-parties
        </Button>
        <div className="flex flex-wrap items-center gap-1.5">
          {tone && label ? <Badge tone={tone}>{label}</Badge> : null}
          <Badge tone="neutral">{exercises.length > 0 ? `${exercises.length} exercices` : "En préparation"}</Badge>
        </div>
      </div>

      <div className="mb-5">
        <p className="mb-1 flex items-start gap-2 text-[12.5px] font-medium text-muted">
          <Layers size={13} className="mt-0.5 shrink-0" />
          <span className="min-w-0">
            <InlineMath text={part.title} />
          </span>
        </p>
        <h2 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.015em] text-ink">
          <InlineMath text={subpart.title} />
        </h2>
      </div>

      {exercises.length === 0 ? (
        <EmptyState icon={<NotebookPen size={22} />} title="Sous-partie en préparation">
          Les 20 exercices de cette sous-partie ne sont pas encore rédigés. Reviens après la prochaine mise à jour du
          cahier.
        </EmptyState>
      ) : (
        <>
          {/* Bandeau de maîtrise + lancement de la série */}
          <div className="note-card mb-5 flex flex-wrap items-center gap-x-6 gap-y-4 px-5 py-4">
            <div className="min-w-[220px] flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-semibold text-ink-2">
                  Maîtrise de la sous-partie · {s.mastered}/{s.total} exercices
                </span>
                <span className="font-display text-[20px] font-semibold leading-none text-pine">{s.percent} %</span>
              </div>
              <ProgressBar value={s.mastered} max={Math.max(1, s.total)} label="Maîtrise de la sous-partie" className="mt-2" />
              <p className="mt-2 text-[12.5px] text-muted">
                Les exercices 1 à 5 sont les plus simples ; la difficulté monte ensuite jusqu'aux exercices 16 à 20, de
                niveau « grands lycées ». Tu peux faire la série complète ou un exercice à la demande.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              <Button variant="primary" onClick={() => onStart(seriesIds, "practice")} disabled={seriesIds.length === 0}>
                <Play size={15} />
                {seriesLabel}
              </Button>
              {unmastered.length > 0 && unmastered.length < exercises.length ? (
                <Button variant="secondary" size="sm" onClick={() => onStart(exercises.map((ex) => ex.id), "practice")}>
                  <RotateCcw size={14} />
                  Refaire les 20 exercices
                </Button>
              ) : null}
            </div>
          </div>

          {/* 1. Les exercices */}
          <section aria-labelledby="cahier-exercices-titre">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="eyebrow mb-1 flex items-center gap-2 text-terra">
                  <ListChecks size={13} />
                  Exercices
                </div>
                <h3 id="cahier-exercices-titre" className="font-display text-[21px] font-semibold leading-tight text-ink">
                  Les 20 exercices, du plus simple au plus difficile
                </h3>
              </div>
            </div>
            <ul className="flex flex-col gap-2.5">
              {exercises.map((ex) => {
                const p = progress.get(ex.id);
                const mastered = p?.mastered === true;
                const failed = p?.last ? !p.mastered : false;
                const points = ex.difficulty;
                return (
                  <li
                    key={ex.id}
                    className={cn(
                      "cv-row note-card flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5 transition-[border-color,box-shadow] duration-200 hover:border-rule-strong hover:shadow-[var(--shadow-lift)] sm:px-5",
                      mastered && "border-good/30",
                    )}
                  >
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-mono text-[13px] font-bold",
                          mastered ? "bg-good-soft text-good" : failed ? "bg-bad-soft text-bad" : "bg-paper-3 text-ink-2",
                        )}
                      >
                        {mastered ? <CheckCircle2 size={19} /> : failed ? <XCircle size={19} /> : String(ex.n).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1 basis-[240px]">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <h4 className="font-display text-[17px] font-semibold leading-snug text-ink">{ex.title}</h4>
                          {mastered ? <Badge tone="good">Maîtrisé</Badge> : failed ? <Badge tone="bad">À revoir</Badge> : null}
                          {ex.difficulty === 6 ? <Badge tone="plum">Synthèse type bac</Badge> : null}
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
                        </div>
                      </div>
                      <Button
                        variant={mastered ? "secondary" : "primary"}
                        size="sm"
                        onClick={() => startOne(ex)}
                        className="shrink-0"
                        aria-label={`${p ? "Refaire" : "Faire"} l'exercice ${ex.n} : ${ex.title}`}
                      >
                        {p ? <RotateCcw size={14} /> : <Play size={14} />}
                        {mastered ? "Refaire" : p ? "Réessayer" : "Faire"}
                      </Button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-terra/35 bg-terra-soft/45 px-5 py-4">
              <div>
                <p className="font-display text-[17px] font-semibold text-ink">Tu as cherché seul ? Vérifie maintenant.</p>
                <p className="text-[13px] text-muted">
                  Les 20 corrigés détaillés sont juste en dessous, séparés des exercices. Essaie d'abord sans regarder.
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  document
                    .getElementById(`cahier-corriges-${subpart.id}`)
                    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                }}
              >
                <Eye size={15} />
                Aller aux corrigés détaillés
                <ArrowRight size={15} />
              </Button>
            </div>
          </section>

          {/* 2. Les corrigés, à la fin et séparés des exercices */}
          <section
            id={`cahier-corriges-${subpart.id}`}
            aria-labelledby="cahier-corriges-titre"
            className="mt-8 scroll-mt-6 rounded-[22px] border border-pine/20 bg-pine-soft/35 px-4 py-5 sm:px-6"
          >
            <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
              <div>
                <div className="eyebrow mb-1 flex items-center gap-2 text-pine">
                  <Eye size={13} />
                  Corrigés détaillés
                </div>
                <h3 id="cahier-corriges-titre" className="font-display text-[21px] font-semibold leading-tight text-ink">
                  Les 20 corrigés, étape par étape
                </h3>
                <p className="mt-1 max-w-[640px] text-[13px] leading-relaxed text-muted">
                  À consulter <span className="font-semibold text-ink-2">après avoir cherché</span>. Clique sur un corrigé
                  pour le déplier : chaque étape est rédigée, avec la conclusion encadrée à la fin.
                </p>
              </div>
            </div>

            <AccordionPrimitive.Root type="multiple" className="overflow-hidden rounded-2xl border border-rule bg-white/80 px-4 sm:px-5">
              {exercises.map((ex) => (
                <AccordionPrimitive.Item key={ex.id} value={ex.id} className="border-rule [&:not(:last-child)]:border-b">
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger className="group flex w-full items-center gap-3 rounded-lg py-3.5 text-left outline-none transition-colors duration-150 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-pine-soft font-mono text-[11.5px] font-bold text-pine-deep">
                        {ex.n}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[16.5px] font-semibold leading-snug text-ink">
                          {ex.title}
                        </span>
                        <span className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12px] text-muted">
                          <span>{EXERCISE_TYPE_LABEL[ex.type]}</span>
                          <span className="inline-flex items-center gap-1.5">
                            <DifficultyMeter level={ex.difficulty} />
                            {DIFFICULTY_LABEL[ex.difficulty]}
                          </span>
                        </span>
                      </span>
                      <span className="hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-pine sm:inline-flex group-data-[state=open]:hidden">
                        <Eye size={13} />
                        Afficher
                      </span>
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180"
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content>
                    <div className="px-1 pb-5 sm:pl-10 sm:pr-3">
                      <SolutionText exercise={ex} compact />
                    </div>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              ))}
            </AccordionPrimitive.Root>
          </section>
        </>
      )}
    </div>
  );
});
