import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as CollapsiblePrimitive from "@animate-ui/react/primitives/radix-ui/collapsible";
import {
  ArrowRight,
  CircleCheck,
  CircleX,
  Eye,
  Lightbulb,
  ListChecks,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useRunner, type RunnerRequest } from "../state/AppContext";
import { exerciseMap, levelMap } from "../data";
import { DIFFICULTY_LABEL, EXERCISE_TYPE_LABEL } from "../data/types";
import { gradeAnswer } from "../lib/api";
import type { GradeResult } from "../lib/grade";
import { AnswerInput, ExpectedAnswer, isAnswerEmpty, type AnswerStatus } from "./AnswerInput";
import { MathText } from "./MathText";
import { SolutionText } from "./SolutionText";
import { Modal } from "./overlays";
import { Badge, Button, DifficultyMeter, ProgressBar } from "./ui";
import { cn } from "../lib/utils";

interface RecordEntry {
  exerciseId: string;
  title: string;
  outcome: "correct" | "wrong" | "skipped";
}

/**
 * Runner d'exercices (entraînement et révisions). Le portail Animate UI garde le
 * dialogue monté le temps de sa sortie animée : on mémorise la dernière demande
 * pour que le contenu reste affiché pendant l'AnimationPresence de fermeture.
 */
export function ExerciseRunner() {
  const { runner } = useRunner();
  const { closeRunner } = useActions();
  const lastRef = useRef<RunnerRequest | null>(null);
  if (runner) lastRef.current = runner;
  const request = runner ?? lastRef.current;
  if (!request) return null;
  return <RunnerSession key={request.id} request={request} open={runner !== null} onClose={closeRunner} />;
}

function RunnerSession({
  request,
  open,
  onClose,
}: {
  request: RunnerRequest;
  open: boolean;
  onClose: () => void;
}) {
  const { recordAttempt, notify } = useActions();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  const exercises = useMemo(
    () => request.exerciseIds.map((id) => exerciseMap[id]).filter((ex): ex is NonNullable<typeof ex> => Boolean(ex)),
    [request.exerciseIds],
  );
  const total = exercises.length;

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [records, setRecords] = useState<RecordEntry[]>([]);
  const [finished, setFinished] = useState(false);
  const startRef = useRef<number>(Date.now());
  const correctionRef = useRef<HTMLDivElement | null>(null);

  const current = exercises[Math.min(index, Math.max(0, total - 1))];

  const resetForExercise = useCallback(() => {
    setAnswer("");
    setResult(null);
    setError(null);
    setHintOpen(false);
    startRef.current = Date.now();
  }, []);

  const restart = useCallback(() => {
    setRecords([]);
    setFinished(false);
    setIndex(0);
    resetForExercise();
  }, [resetForExercise]);

  // Après correction, on amène le corrigé dans le champ de vision.
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => {
      correctionRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [result, reduce]);

  const finish = useCallback(
    (allRecords: RecordEntry[]) => {
      setFinished(true);
      const good = allRecords.filter((r) => r.outcome === "correct").length;
      const skipped = allRecords.filter((r) => r.outcome === "skipped").length;
      const totalCount = request.exerciseIds.length;
      notify(
        `Séance terminée : ${good} / ${totalCount} exercice${totalCount > 1 ? "s" : ""} réussi${good > 1 ? "s" : ""}${skipped ? `, ${skipped} passé${skipped > 1 ? "s" : ""}` : ""}.`,
        good === totalCount ? "success" : "info",
      );
    },
    [notify, request.exerciseIds.length],
  );

  const goNext = useCallback(
    (allRecords: RecordEntry[]) => {
      if (index + 1 >= total) finish(allRecords);
      else {
        setIndex(index + 1);
        resetForExercise();
      }
    },
    [finish, index, resetForExercise, total],
  );

  const submit = useCallback(async () => {
    if (!current || result || checking) return;
    if (isAnswerEmpty(current, answer)) {
      setError(current.type === "multi" ? "Coche au moins une réponse avant de valider." : "Écris ou choisis une réponse avant de valider.");
      return;
    }
    setError(null);
    setChecking(true);
    const durationSec = Math.max(1, Math.round((Date.now() - startRef.current) / 1000));
    try {
      const graded = await gradeAnswer(current, answer);
      const points = current.points ?? 1;
      await recordAttempt({
        exerciseId: current.id,
        chapterId: current.chapterId,
        levelId: current.levelId,
        mode: request.mode,
        correct: graded.correct,
        score: graded.correct ? points : 0,
        maxScore: points,
        durationSec,
        answer,
      });
      setResult(graded);
      setRecords((prev) => [
        ...prev,
        { exerciseId: current.id, title: current.title, outcome: graded.correct ? "correct" : "wrong" },
      ]);
    } catch (err) {
      setError(`La réponse n'a pas pu être enregistrée : ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setChecking(false);
    }
  }, [answer, checking, current, recordAttempt, request.mode, result]);

  const skip = useCallback(() => {
    if (!current || result) return;
    const entry: RecordEntry = { exerciseId: current.id, title: current.title, outcome: "skipped" };
    const allRecords = [...records, entry];
    setRecords(allRecords);
    goNext(allRecords);
  }, [current, goNext, records, result]);

  const advance = useCallback(() => {
    if (!result) return;
    goNext(records);
  }, [goNext, records, result]);

  if (!current) {
    return (
      <Modal open={open} onOpenChange={(next) => !next && onClose()} title="Séance indisponible" description="Aucun exercice n'a été trouvé pour cette séance." className="!max-w-md">
        <p className="text-sm text-muted">Ferme cette fenêtre et choisis un autre exercice dans le parcours.</p>
      </Modal>
    );
  }

  const level = levelMap[current.levelId];
  const status: AnswerStatus = result ? (result.correct ? "correct" : "wrong") : "idle";
  const points = current.points ?? 1;
  const goodCount = records.filter((r) => r.outcome === "correct").length;
  const skippedCount = records.filter((r) => r.outcome === "skipped").length;
  const progressValue = finished ? total : index + (result ? 1 : 0);
  const isLast = index + 1 >= total;

  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      modal={!result && !finished}
      className="!max-w-3xl"
      eyebrow={finished ? `${request.title}` : `${request.mode === "review" ? "Révision" : "Entraînement"} · Exercice ${index + 1} sur ${total}`}
      title={finished ? "Bilan de la séance" : current.title}
      headerRight={
        finished ? null : (
          <div className="hidden items-center gap-2 pt-1 sm:flex">
            <Badge tone="neutral">{EXERCISE_TYPE_LABEL[current.type]}</Badge>
            <Badge tone="ochre">{points} pt{points > 1 ? "s" : ""}</Badge>
          </div>
        )
      }
      footer={
        finished ? (
          <>
            <Button variant="secondary" onClick={restart}>
              <RotateCcw size={15} />
              Refaire la série
            </Button>
            <Button variant="primary" onClick={onClose}>
              Fermer le bilan
            </Button>
          </>
        ) : result ? (
          <>
            <span className="mr-auto hidden items-center gap-2 text-[13px] text-muted sm:flex">
              {result.correct ? <CircleCheck size={16} className="text-good" /> : <CircleX size={16} className="text-bad" />}
              Réponse enregistrée · {result.correct ? `+${points} pt${points > 1 ? "s" : ""}` : "0 pt"}
            </span>
            <Button variant="primary" onClick={advance}>
              {isLast ? "Voir le bilan" : "Exercice suivant"}
              <ArrowRight size={16} />
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" size="md" className="mr-auto text-muted" onClick={skip} disabled={checking}>
              <SkipForward size={15} />
              Passer
            </Button>
            <Button variant="primary" onClick={() => void submit()} disabled={checking}>
              {checking ? "Vérification…" : "Valider ma réponse"}
              <ArrowRight size={16} />
            </Button>
          </>
        )
      }
    >
      {finished ? (
        <SummaryView
          records={records}
          total={total}
          exercises={exercises}
          goodCount={goodCount}
          skippedCount={skippedCount}
        />
      ) : (
        <div>
          {/* Progression de la séance */}
          <div className="mb-5 flex items-center gap-3">
            <ProgressBar value={progressValue} max={total} label="Progression de la séance" className="flex-1" />
            <span className="font-mono text-[11.5px] font-semibold text-muted">
              {index + 1}/{total}
            </span>
          </div>

          {/* Énoncé */}
          <div className="note-card note-margin px-6 py-5 pl-9">
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="eyebrow text-terra">
                {level?.shortName ?? ""} · Exercice {index + 1}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted">
                <DifficultyMeter level={current.difficulty} />
                {DIFFICULTY_LABEL[current.difficulty]}
              </span>
              {current.source ? <Badge tone="plum">{current.source}</Badge> : null}
            </div>
            <MathText text={current.prompt} />
          </div>

          {/* Indice */}
          {current.hint ? (
            <CollapsiblePrimitive.Root open={hintOpen} onOpenChange={setHintOpen} className="mt-3">
              <CollapsiblePrimitive.Trigger asChild>
                <Button variant="ghost" size="sm" className="text-ochre-ink hover:bg-ochre-soft">
                  <Lightbulb size={14} />
                  {hintOpen ? "Masquer l'indice" : "Un indice ?"}
                </Button>
              </CollapsiblePrimitive.Trigger>
              <CollapsiblePrimitive.Content>
                <div className="mt-1 rounded-2xl border border-ochre/25 bg-ochre-soft/70 px-4 py-3">
                  <MathText text={current.hint} compact />
                </div>
              </CollapsiblePrimitive.Content>
            </CollapsiblePrimitive.Root>
          ) : null}

          {/* Zone de réponse */}
          <div className="mt-5">
            <div className="mb-2.5 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-[17px] font-semibold text-ink">Ta réponse</h3>
              {result ? (
                <span className="text-[12px] font-medium text-muted">Réponse verrouillée</span>
              ) : null}
            </div>
            <AnswerInput
              exercise={current}
              value={answer}
              onChange={(next) => {
                setAnswer(next);
                if (error) setError(null);
              }}
              disabled={result !== null || checking}
              status={status}
              autoFocus={current.type === "numeric" || current.type === "expression" || current.type === "short"}
            />
            {error ? (
              <p role="alert" className="mt-3 rounded-xl border border-bad/25 bg-bad-soft px-3.5 py-2.5 text-[13px] font-medium text-bad">
                {error}
              </p>
            ) : null}
          </div>

          {/* Correction */}
          <AnimatePresence initial={false}>
            {result ? (
              <motion.div
                ref={correctionRef}
                key="correction"
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(10px)" }}
                animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }}
                exit={reduce ? { opacity: 0, transition: tokens.transition.dismiss } : { opacity: 0, transform: "translateY(-6px)", transition: tokens.transition.dismiss }}
                className="mt-5"
              >
                <div
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border px-4 py-3.5",
                    result.correct ? "border-good/25 bg-good-soft/80" : "border-bad/25 bg-bad-soft/80",
                  )}
                  role="status"
                >
                  <span className={cn("mt-0.5 shrink-0", result.correct ? "text-good" : "text-bad")}>
                    {result.correct ? <CircleCheck size={20} /> : <CircleX size={20} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={cn("font-display text-[17px] font-semibold leading-snug", result.correct ? "text-good" : "text-bad")}>
                      {result.correct ? "Bien joué, c'est juste !" : "Pas tout à fait…"}
                    </p>
                    <p className={cn("mt-0.5 text-[13.5px] leading-snug", result.correct ? "text-ink-2" : "text-bad")}>
                      {result.message}
                    </p>
                    {!result.correct ? (
                      <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[13.5px] text-ink">
                        <span className="font-semibold">Réponse attendue :</span>
                        <ExpectedAnswer exercise={current} />
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="note-card mt-4 px-4 py-4 sm:px-5">
                  <div className="mb-2 flex items-center gap-2">
                    <Eye size={14} className="text-pine" />
                    <span className="eyebrow text-pine">Corrigé détaillé</span>
                  </div>
                  <SolutionText exercise={current} compact />
                  {current.skills && current.skills.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule pt-3">
                      {current.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-pine-soft/70 px-2 py-0.5 font-mono text-[10.5px] font-medium text-pine-deep"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      )}
    </Modal>
  );
}

function SummaryView({
  records,
  total,
  exercises,
  goodCount,
  skippedCount,
}: {
  records: RecordEntry[];
  total: number;
  exercises: { id: string; title: string }[];
  goodCount: number;
  skippedCount: number;
}) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const percent = total > 0 ? Math.round((goodCount / Math.max(1, records.length)) * 100) : 0;
  const title =
    goodCount === total
      ? "Sans faute, ou presque parfait !"
      : percent >= 60
        ? "Belle séance de travail."
        : "Chaque erreur est une piste de progrès.";

  return (
    <div>
      <div className="flex flex-col items-center text-center">
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-2xl",
            goodCount === total ? "bg-good-soft text-good" : "bg-pine-soft text-pine-deep",
          )}
        >
          <ListChecks size={26} />
        </div>
        <h3 className="mt-3 font-display text-[24px] font-semibold leading-tight text-ink">{title}</h3>
        <p className="mt-1 text-sm text-muted">
          {goodCount} exercice{goodCount > 1 ? "s" : ""} réussi{goodCount > 1 ? "s" : ""} sur {total}
          {skippedCount ? ` · ${skippedCount} passé${skippedCount > 1 ? "s" : ""}` : ""}
        </p>
      </div>

      <div className="mt-5">
        <ProgressBar value={goodCount} max={Math.max(1, total)} label="Exercices réussis" />
      </div>

      <ul className="mt-5 flex flex-col gap-2">
        {exercises.map((ex, i) => {
          const record = records.find((r) => r.exerciseId === ex.id);
          const outcome = record?.outcome ?? "skipped";
          return (
            <motion.li
              key={`${ex.id}-${i}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(8px)" }}
              animate={
                reduce
                  ? { opacity: 1, transition: tokens.transition.fade }
                  : { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.04 * i } }
              }
              className="flex items-center gap-3 rounded-2xl border border-rule bg-white/70 px-4 py-3"
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11.5px] font-bold",
                  outcome === "correct"
                    ? "bg-good-soft text-good"
                    : outcome === "wrong"
                      ? "bg-bad-soft text-bad"
                      : "bg-paper-3 text-muted",
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-ink">{ex.title}</span>
              <Badge tone={outcome === "correct" ? "good" : outcome === "wrong" ? "bad" : "neutral"}>
                {outcome === "correct" ? "Réussi" : outcome === "wrong" ? "À revoir" : "Passé"}
              </Badge>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
