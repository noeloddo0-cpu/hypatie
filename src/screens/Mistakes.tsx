import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import * as CollapsiblePrimitive from "@animate-ui/react/primitives/radix-ui/collapsible";
import {
  ArrowRight,
  CircleCheck,
  CircleX,
  Eye,
  EyeOff,
  ListChecks,
  NotebookPen,
  RotateCcw,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useAppData, useNav, useSessions } from "../state/AppContext";
import { buildMistakeSummary, latestMistakeIds, type DsMistake, type ExerciseMistake, type MistakeSummary } from "../lib/mistakes";
import { exercisePreview, plainText } from "../lib/exerciseExplorer";
import { formatShortDate } from "../lib/stats";
import { levelMap } from "../data";
import { cahierExerciseMap } from "../data/cahier";
import { preloadPaperSolutions } from "../data/paper-solutions";
import type { Exercise, LevelId } from "../data/types";
import { Screen, ScreenHeader, StatTile } from "../components/layout";
import { Badge, Button, EmptyState } from "../components/ui";
import { InlineMath, MathText } from "../components/MathText";
import { ExpectedAnswer, StoredAnswer } from "../components/AnswerInput";
import { SolutionText } from "../components/SolutionText";

interface DsGroup {
  sessionId: string;
  examId: string;
  examTitle: string;
  levelId: LevelId;
  finishedAt: string;
  items: DsMistake[];
}

/** Regroupe les questions ratées d'une même copie de DS, dans l'ordre du résumé. */
function groupDsMistakes(summary: MistakeSummary): DsGroup[] {
  const map = new Map<string, DsGroup>();
  for (const item of summary.dsMistakes) {
    const existing = map.get(item.sessionId);
    if (existing) {
      existing.items.push(item);
    } else {
      map.set(item.sessionId, {
        sessionId: item.sessionId,
        examId: item.examId,
        examTitle: item.examTitle,
        levelId: item.levelId as LevelId,
        finishedAt: item.finishedAt,
        items: [item],
      });
    }
  }
  return [...map.values()];
}

function plural(count: number, singular: string, pluralForm = `${singular}s`): string {
  return `${count} ${count > 1 ? pluralForm : singular}`;
}

/** Entrée décalée d'un élément de liste, avec sortie douce si le mouvement est réduit. */
function useEnter() {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  return (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: {
            opacity: 1,
            transform: "translateY(0px)",
            transition: { ...tokens.transition.reveal, delay: 0.04 * Math.min(i, 12) },
          },
        };
}

export function Mistakes() {
  const { attempts } = useAppData();
  const { sessions } = useSessions();
  const { openRunner } = useActions();
  const { navigate } = useNav();
  const enter = useEnter();

  const summary = useMemo(() => buildMistakeSummary(attempts, sessions), [attempts, sessions]);
  const latestIds = useMemo(() => latestMistakeIds(summary, 10), [summary]);
  const dsGroups = useMemo(() => groupDsMistakes(summary), [summary]);

  const exerciseMistakes = summary.exerciseMistakes;
  const dsCount = summary.dsMistakes.length;
  const totalOpen = exerciseMistakes.length + dsCount;

  const redoLatest = () => {
    if (latestIds.length === 0) return;
    openRunner({
      title: "Carnet d'erreurs · mes 10 dernières erreurs",
      exerciseIds: latestIds,
      mode: "review",
    });
  };

  const redoExercise = (item: ExerciseMistake) => {
    openRunner({
      title: `Carnet d'erreurs · ${plainText(item.exercise.title)}`,
      exerciseIds: [item.exercise.id],
      mode: "review",
    });
  };

  const openExercise = (exercise: Exercise) => {
    // Les exercices du cahier vivent dans l'onglet Cahier et n'ont pas de ligne
    // ciblable dans la liste « Exercices » du chapitre.
    if (cahierExerciseMap[exercise.id]) {
      navigate({ name: "chapter", chapterId: exercise.chapterId, tab: "cahier" });
      return;
    }
    navigate({
      name: "chapter",
      chapterId: exercise.chapterId,
      tab: "exercices",
      focus: `exercise:${exercise.id}`,
    });
  };

  const tiles: { icon: LucideIcon; label: string; value: number; hint: string; tone: "terra" | "plum" | "good" }[] = [
    {
      icon: ListChecks,
      label: "Exercices à revoir",
      value: exerciseMistakes.length,
      hint: "dernière tentative fausse",
      tone: "terra",
    },
    {
      icon: NotebookPen,
      label: "Questions de DS ratées",
      value: dsCount,
      hint: "dans la dernière copie rendue",
      tone: "plum",
    },
    {
      icon: CircleCheck,
      label: "Erreurs résolues",
      value: summary.resolvedCount,
      hint: "sorties du carnet après une réussite",
      tone: "good",
    },
  ];

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Carnet"
        title="Carnet d'erreurs"
        subtitle="Les exercices dont ta dernière tentative est fausse et les questions manquées dans ta dernière copie de DS. Chaque erreur reste ici avec son corrigé jusqu'à ce que tu la corriges."
        actions={
          <Button
            variant="primary"
            onClick={redoLatest}
            disabled={latestIds.length === 0}
            title={
              latestIds.length === 0
                ? "Aucune erreur d'exercice à refaire pour l'instant"
                : `${plural(latestIds.length, "exercice")} dans la séance`
            }
          >
            <RotateCcw size={15} />
            Refaire mes 10 dernières erreurs
          </Button>
        }
      />

      {totalOpen === 0 ? (
        <EmptyState
          icon={summary.resolvedCount > 0 ? <CircleCheck size={22} /> : <Sparkles size={22} />}
          title="Aucune erreur à revoir"
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="primary" onClick={() => navigate({ name: "explorer" })}>
                <Search size={15} />
                Explorer les exercices
              </Button>
              <Button variant="secondary" onClick={() => navigate({ name: "exams" })}>
                <NotebookPen size={15} />
                Voir les DS et examens
              </Button>
            </div>
          }
        >
          Dès qu'un exercice est raté ou qu'une question de DS est manquée dans ta dernière copie, il apparaît ici
          avec son corrigé.
          {summary.resolvedCount > 0
            ? ` Tu as déjà corrigé ${plural(summary.resolvedCount, "erreur")} : elles ont quitté le carnet après ta réussite.`
            : " Continue à t'entraîner : chaque erreur comprise est une occasion de progresser."}
        </EmptyState>
      ) : (
        <>
          <motion.div {...enter(0)} className="mb-6 grid gap-3 sm:grid-cols-3">
            {tiles.map((tile) => (
              <StatTile
                key={tile.label}
                icon={<tile.icon size={15} />}
                label={tile.label}
                value={tile.value}
                hint={tile.hint}
                tone={tile.tone}
                className="h-full"
              />
            ))}
          </motion.div>

          {/* Exercices du parcours et du cahier */}
          <motion.section {...enter(1)} aria-labelledby="erreurs-exercices-titre" className="mb-9">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
              <div>
                <div className="eyebrow mb-1 text-terra">À revoir</div>
                <h2
                  id="erreurs-exercices-titre"
                  className="font-display text-[24px] font-semibold leading-tight text-ink"
                >
                  {exerciseMistakes.length === 0
                    ? "Aucun exercice raté"
                    : `${plural(exerciseMistakes.length, "exercice")} à revoir`}
                </h2>
                <p className="mt-0.5 max-w-[680px] text-[13px] leading-relaxed text-muted">
                  Un exercice sort du carnet dès que tu le réussis. Le bouton « Refaire mes 10 dernières erreurs »
                  relance les plus récents en mode révision.
                </p>
              </div>
            </div>

            {exerciseMistakes.length === 0 ? (
              <div className="note-card flex items-center gap-3 px-5 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-good-soft text-good">
                  <CircleCheck size={17} />
                </span>
                <p className="text-[13.5px] leading-relaxed text-ink-2">
                  Tous tes exercices du parcours et du cahier sont actuellement réussis.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {exerciseMistakes.map((item, i) => (
                  <ExerciseMistakeRow
                    key={item.exercise.id}
                    item={item}
                    index={i + 2}
                    onRedo={() => redoExercise(item)}
                    onOpen={() => openExercise(item.exercise)}
                  />
                ))}
              </ul>
            )}
          </motion.section>

          {/* Questions de DS ratées dans la dernière copie rendue */}
          <motion.section {...enter(2)} aria-labelledby="erreurs-ds-titre">
            <div className="mb-4">
              <div className="eyebrow mb-1 text-plum">Devoirs surveillés</div>
              <h2 id="erreurs-ds-titre" className="font-display text-[24px] font-semibold leading-tight text-ink">
                {dsCount === 0
                  ? "Aucune question de DS ratée"
                  : `${plural(dsCount, "question")} de DS ratée${dsCount > 1 ? "s" : ""}`}
              </h2>
              <p className="mt-0.5 max-w-[680px] text-[13px] leading-relaxed text-muted">
                Questions manquées dans la dernière copie rendue de chaque devoir surveillé. Une nouvelle copie
                réussie remplace les erreurs de la précédente.
              </p>
            </div>

            {dsGroups.length === 0 ? (
              <div className="note-card flex items-center gap-3 px-5 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-plum-soft text-plum">
                  <NotebookPen size={17} />
                </span>
                <p className="text-[13.5px] leading-relaxed text-ink-2">
                  Aucune question ratée dans tes copies de DS rendues. Tu peux en composer une depuis l'onglet
                  Examens.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                {dsGroups.map((group, i) => (
                  <DsExamGroupCard
                    key={group.sessionId}
                    group={group}
                    index={i + 3}
                    onOpenExam={() => navigate({ name: "exam", examId: group.examId })}
                  />
                ))}
              </ul>
            )}
          </motion.section>
        </>
      )}
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Ligne d'erreur d'exercice
// ---------------------------------------------------------------------------

function ExerciseMistakeRow({
  item,
  index,
  onRedo,
  onOpen,
}: {
  item: ExerciseMistake;
  index: number;
  onRedo: () => void;
  onOpen: () => void;
}) {
  const enter = useEnter();
  const [open, setOpen] = useState(false);
  const { exercise, chapter, lastAttempt, wrongCount, lastWrongAt } = item;
  const level = levelMap[exercise.levelId];
  const isCahier = Boolean(cahierExerciseMap[exercise.id]);

  return (
    <motion.li {...enter(index)} className="note-card px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-[320px]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
            <Badge tone="blue">{isCahier ? "Cahier" : "Exercice"}</Badge>
            {level ? <span className="font-semibold text-ink-2">{level.shortName}</span> : null}
            {chapter ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-ink-2">
                  <InlineMath text={chapter.title} />
                </span>
                <span aria-hidden="true">·</span>
                <span>{chapter.theme}</span>
              </>
            ) : null}
          </div>
          <h3 className="mt-1 font-display text-[18px] font-semibold leading-snug text-ink">
            <InlineMath text={exercise.title} />
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-2/90">{exercisePreview(exercise.prompt, 180)}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1.5 font-semibold text-bad">
              <CircleX size={13} aria-hidden="true" />
              Dernière tentative fausse
            </span>
            <span aria-hidden="true">·</span>
            <span>le {formatShortDate(lastWrongAt)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {plural(wrongCount, "tentative")} fausse{wrongCount > 1 ? "s" : ""} au total
            </span>
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={onRedo} className="shrink-0">
          <RotateCcw size={14} />
          Refaire
        </Button>
      </div>

      <CollapsiblePrimitive.Root open={open} onOpenChange={setOpen} className="mt-3 border-t border-rule pt-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CollapsiblePrimitive.Trigger asChild>
            <Button variant="ghost" size="sm" className="text-pine hover:bg-pine-soft">
              {open ? <EyeOff size={14} /> : <Eye size={14} />}
              {open ? "Masquer le corrigé" : "Voir le corrigé"}
            </Button>
          </CollapsiblePrimitive.Trigger>
          <Button variant="secondary" size="sm" onClick={onOpen}>
            {isCahier ? "Ouvrir le cahier" : "Ouvrir le chapitre"}
            <ArrowRight size={14} />
          </Button>
        </div>
        <CollapsiblePrimitive.Content>
          <div className="mt-2 rounded-2xl border border-rule bg-paper/80 px-4 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Ta dernière réponse
                </div>
                <StoredAnswer exercise={exercise} value={lastAttempt.answer} />
              </div>
              <div className="min-w-0">
                <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Réponse attendue
                </div>
                <ExpectedAnswer exercise={exercise} />
              </div>
            </div>
            <div className="mt-4 border-t border-rule pt-3">
              <div className="eyebrow mb-2 flex items-center gap-2 text-pine">
                <Sparkles size={13} aria-hidden="true" />
                Corrigé détaillé
              </div>
              <SolutionText exercise={exercise} compact />
            </div>
          </div>
        </CollapsiblePrimitive.Content>
      </CollapsiblePrimitive.Root>
    </motion.li>
  );
}

// ---------------------------------------------------------------------------
// Carte d'une copie de DS avec ses questions ratées
// ---------------------------------------------------------------------------

function DsExamGroupCard({
  group,
  index,
  onOpenExam,
}: {
  group: DsGroup;
  index: number;
  onOpenExam: () => void;
}) {
  const enter = useEnter();
  const level = levelMap[group.levelId];
  const count = group.items.length;
  // Corrigés du sujet embarqué (devoir type LLG / Henry-IV) chargés à l'ouverture de la carte.
  useEffect(() => {
    preloadPaperSolutions(group.examId);
  }, [group.examId]);
  return (
    <motion.li {...enter(index)} className="note-card px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-[320px]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
            <Badge tone="plum">Devoir surveillé</Badge>
            {level ? <span className="font-semibold text-ink-2">{level.shortName}</span> : null}
            <span aria-hidden="true">·</span>
            <span>Copie rendue le {formatShortDate(group.finishedAt)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-bad">
              {plural(count, "question")} ratée{count > 1 ? "s" : ""}
            </span>
          </div>
          <h3 className="mt-1 font-display text-[19px] font-semibold leading-snug text-ink">{group.examTitle}</h3>
        </div>
        <Button variant="secondary" size="sm" onClick={onOpenExam} className="shrink-0">
          Ouvrir la copie
          <ArrowRight size={14} />
        </Button>
      </div>

      <ul className="mt-4 flex flex-col gap-2.5">
        {group.items.map((item) => (
          <DsMistakeCard key={item.exercise.id} item={item} />
        ))}
      </ul>
    </motion.li>
  );
}

function DsMistakeCard({ item }: { item: DsMistake }) {
  const [open, setOpen] = useState(false);
  const label = item.label.replace(/[.)]+$/, "").trim();
  return (
    <li className="rounded-2xl border border-rule bg-paper/70 px-4 py-3.5">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
        <span className="inline-flex items-center rounded-md bg-bad-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-bad">
          {label ? `Question ${label}` : "Question"}
        </span>
        {item.partTitle ? <span className="font-semibold text-ink-2">{item.partTitle}</span> : null}
        <span aria-hidden="true">·</span>
        <span>{plural(item.points, "point")}</span>
      </div>

      <div className="mt-2 rounded-xl border border-rule/80 bg-paper-2/70 px-3.5 py-3">
        <MathText text={item.exercise.prompt} compact />
      </div>

      <div className="mt-2.5 flex flex-wrap items-start gap-x-2 gap-y-1 text-[13px]">
        <span className="inline-flex shrink-0 items-center gap-1.5 pt-0.5 font-semibold text-bad">
          <CircleX size={14} aria-hidden="true" />
          Ta réponse :
        </span>
        <span className="min-w-0 flex-1">
          <StoredAnswer exercise={item.exercise} value={item.userAnswer} />
        </span>
      </div>
      {item.message ? (
        <p className="mt-1 text-[12.5px] leading-snug text-bad">{item.message}</p>
      ) : null}

      <CollapsiblePrimitive.Root open={open} onOpenChange={setOpen} className="mt-2.5">
        <CollapsiblePrimitive.Trigger asChild>
          <Button variant="ghost" size="sm" className="-ml-2 text-pine hover:bg-pine-soft">
            {open ? <EyeOff size={14} /> : <Eye size={14} />}
            {open ? "Masquer la correction" : "Voir la correction"}
          </Button>
        </CollapsiblePrimitive.Trigger>
        <CollapsiblePrimitive.Content>
          <div className="mt-1.5 rounded-xl border border-rule bg-paper-2 px-4 py-3.5">
            {item.statement ? (
              <div className="mb-3 border-b border-rule pb-3">
                <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Énoncé de l'exercice
                </div>
                <MathText text={item.statement} compact />
              </div>
            ) : null}
            <div className="mb-3">
              <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Réponse attendue
              </div>
              <ExpectedAnswer exercise={item.exercise} />
            </div>
            <div className="border-t border-rule pt-3">
              <div className="eyebrow mb-2 flex items-center gap-2 text-pine">
                <Sparkles size={13} aria-hidden="true" />
                Corrigé détaillé
              </div>
              <SolutionText exercise={item.exercise} compact />
            </div>
          </div>
        </CollapsiblePrimitive.Content>
      </CollapsiblePrimitive.Root>
    </li>
  );
}
