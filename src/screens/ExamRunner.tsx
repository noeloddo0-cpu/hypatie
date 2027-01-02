import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as AccordionPrimitive from "@animate-ui/react/primitives/radix-ui/accordion";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CirclePlay,
  CircleX,
  Clock3,
  Compass,
  Eye,
  FileCheck2,
  Flag,
  History,
  Hourglass,
  Info,
  ListChecks,
  PenLine,
  RotateCcw,
  Send,
  Timer,
  Trash2,
  Trophy,
  XCircle,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useNav, useSessions } from "../state/AppContext";
import { examMap, exerciseMap, legacyExams, levelMap, totalPoints } from "../data";
import { preloadPaperSolutions } from "../data/paper-solutions";
import { DIFFICULTY_LABEL, EXERCISE_TYPE_LABEL, EXAM_KIND_LABEL, type Exam, type ExamQuestion, type Exercise } from "../data/types";
import { gradeAnswer, type ExamSession } from "../lib/api";
import {
  createExamSession,
  examElapsedSec,
  examMention,
  parseAnswerSheet,
  resolveParts,
  resolveQuestions,
  scoreTo20,
  type ExamAnswerSheet,
  type ExamResultEntry,
  type ResolvedPart,
  type ResolvedQuestion,
} from "../lib/exam";
import { examSessionsFor, formatClock, formatMinutes, formatShortDate, inProgressSessions } from "../lib/stats";
import { Screen, ScreenHeader } from "../components/layout";
import { Badge, Button, DifficultyMeter, EmptyState, ProgressBar, SectionHeading } from "../components/ui";
import { AnswerInput, ExpectedAnswer, StoredAnswer } from "../components/AnswerInput";
import { MathText } from "../components/MathText";
import { SolutionText } from "../components/SolutionText";
import { ConfirmDialog, type ConfirmDialogProps } from "../components/overlays";
import { cn, formatNumberFr } from "../lib/utils";

type ConfirmState =
  | { kind: "submit" }
  | { kind: "abandon" }
  | { kind: "delete"; session: ExamSession }
  | null;

// ---------------------------------------------------------------------------
// Point d'entrée : résout l'épreuve puis délègue au runner
// ---------------------------------------------------------------------------

export function ExamScreen({ examId }: { examId: string }) {
  const { navigate } = useNav();
  const exam = examMap[examId];
  if (!exam) {
    return (
      <Screen>
        <ScreenHeader
          eyebrow="Examens blancs"
          title="Épreuve introuvable"
          back={{ label: "Retour aux examens", onClick: () => navigate({ name: "exams" }) }}
        />
        <EmptyState icon={<Compass size={22} />} title="Cette épreuve n'existe pas">
          Elle a peut-être été renommée dans une version plus récente.
        </EmptyState>
      </Screen>
    );
  }
  return <ExamRunner key={exam.id} exam={exam} />;
}

function ExamRunner({ exam }: { exam: Exam }) {
  const { sessions } = useSessions();
  const { submitExamSession, removeExamSession, recordAttempt, notify } = useActions();
  const { navigate } = useNav();
  const level = levelMap[exam.levelId];

  const resolved = useMemo(() => resolveQuestions(exam), [exam]);
  const parts = useMemo(() => resolveParts(exam), [exam]);
  // Sujet embarqué : corrigés chargés dès l'ouverture de l'épreuve (petit
  // fichier JSON par devoir), pour que la copie corrigée s'affiche sans attente.
  useEffect(() => {
    preloadPaperSolutions(exam.id);
  }, [exam.id]);
  /** Nombre de pages de la copie : exercices du sujet embarqué, ou questions d'un DS. */
  const pageCount = parts.length > 0 ? parts.length : resolved.length;
  const maxScore = useMemo(() => totalPoints(exam), [exam]);
  const finished = useMemo(() => examSessionsFor(sessions, exam.id), [sessions, exam.id]);
  // Une copie en cours reste rattachée à son épreuve exacte : une copie
  // commencée sous un ancien identifiant de DS se reprend via l'épreuve
  // historique (résolue par `examMap`), pas avec les questions du nouveau DS.
  const inProgress = useMemo(
    () => inProgressSessions(sessions).find((s) => s.examId === exam.id) ?? null,
    [sessions, exam.id],
  );

  const [activeSession, setActiveSession] = useState<ExamSession | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [finishing, setFinishing] = useState(false);
  const [confirm, setConfirm] = useState<ConfirmState>(null);
  const [busyConfirm, setBusyConfirm] = useState(false);

  const activeRef = useRef<ExamSession | null>(null);
  activeRef.current = activeSession;
  const finishingRef = useRef(false);
  const deadlineRef = useRef(0);
  const timeoutRef = useRef(false);
  const finishRef = useRef<(timeUp: boolean) => void>(() => {});

  const activeSheet = useMemo(() => parseAnswerSheet(activeSession?.answersJson), [activeSession?.answersJson]);

  // ----------------------------- Copie en cours -----------------------------

  const finishExam = useCallback(
    async (timeUp: boolean) => {
      const current = activeRef.current;
      if (!current || current.status !== "in_progress" || finishingRef.current) return;
      finishingRef.current = true;
      setFinishing(true);
      try {
        const { answers } = parseAnswerSheet(current.answersJson);
        const results: Record<string, ExamResultEntry> = {};
        let score = 0;
        for (const { question, exercise } of resolved) {
          const raw = answers[exercise.id] ?? "";
          if (!raw.trim()) {
            results[exercise.id] = { correct: false, message: "Sans réponse : aucun point attribué." };
            continue;
          }
          const graded = await gradeAnswer(exercise, raw);
          results[exercise.id] = { correct: graded.correct, message: graded.message };
          if (graded.correct) score += question.points;
        }
        const finishedSession: ExamSession = {
          ...current,
          status: "finished",
          finishedAt: new Date().toISOString(),
          remainingSec: timeUp ? 0 : current.remainingSec,
          answersJson: JSON.stringify({ answers, results } satisfies ExamAnswerSheet),
          score: Math.round(score * 100) / 100,
          maxScore,
          currentIndex: 0,
        };
        await submitExamSession(finishedSession);
        activeRef.current = null;
        setActiveSession(null);
        setSelectedId(finishedSession.id);

        // Pour un DS classique, chaque exercice réussi alimente aussi la progression et les révisions.
        // Les questions d'un sujet embarqué (ids virtuels `${exam}#${part}.${question}`) n'existent
        // pas dans le parcours : leur bilan vit dans la copie d'examen, sans fausser les statistiques.
        const elapsed = examElapsedSec(exam, finishedSession);
        const perQuestion = resolved.length > 0 ? Math.max(1, Math.round(elapsed / resolved.length)) : 0;
        await Promise.allSettled(
          resolved.map(({ question, exercise }) => {
            if (!exerciseMap[exercise.id]) return Promise.resolve();
            const raw = (answers[exercise.id] ?? "").trim();
            if (!raw) return Promise.resolve();
            const result = results[exercise.id];
            return recordAttempt({
              exerciseId: exercise.id,
              chapterId: exercise.chapterId,
              levelId: exercise.levelId,
              mode: "exam",
              correct: result?.correct === true,
              score: result?.correct ? question.points : 0,
              maxScore: question.points,
              durationSec: perQuestion,
              answer: raw,
            });
          }),
        );

        const note = scoreTo20(finishedSession.score, maxScore);
        const percent = maxScore > 0 ? (finishedSession.score / maxScore) * 100 : 0;
        notify(
          timeUp
            ? `Temps écoulé. Copie ramassée et corrigée : ${formatNumberFr(note, 1)}/20.`
            : `Copie rendue et corrigée : ${formatNumberFr(note, 1)}/20.`,
          percent >= 50 ? "success" : "info",
        );
      } catch (error) {
        notify(
          `La copie n'a pas pu être enregistrée : ${error instanceof Error ? error.message : String(error)}`,
          "error",
        );
      } finally {
        finishingRef.current = false;
        setFinishing(false);
      }
    },
    [exam, maxScore, notify, recordAttempt, resolved, submitExamSession],
  );

  useEffect(() => {
    finishRef.current = (timeUp: boolean) => {
      void finishExam(timeUp);
    };
  }, [finishExam]);

  // Chronomètre : ancré sur une échéance réelle pour ne pas dériver.
  const activeId = activeSession?.id ?? null;
  const activeStatus = activeSession?.status ?? null;
  useEffect(() => {
    if (!activeId || activeStatus !== "in_progress") return;
    const startRemaining = activeRef.current?.remainingSec ?? 0;
    deadlineRef.current = Date.now() + startRemaining * 1000;
    timeoutRef.current = false;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      setActiveSession((prev) =>
        prev && prev.id === activeId && prev.status === "in_progress" && prev.remainingSec !== left
          ? { ...prev, remainingSec: left }
          : prev,
      );
      if (left <= 0 && !timeoutRef.current) {
        timeoutRef.current = true;
        notify("Temps écoulé : la copie est ramassée automatiquement.", "info");
        finishRef.current(true);
      }
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [activeId, activeStatus, notify]);

  // Enregistrement automatique de la copie en cours (et dernière sauvegarde à la sortie).
  const saveKey = activeSession
    ? `${activeSession.id}|${activeSession.currentIndex}|${Math.floor(activeSession.remainingSec / 5)}|${activeSession.answersJson}`
    : "";
  useEffect(() => {
    const snapshot = activeRef.current;
    if (!snapshot || snapshot.status !== "in_progress" || finishingRef.current) return;
    const timer = window.setTimeout(() => {
      void submitExamSession(snapshot).catch(() => undefined);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [saveKey, submitExamSession]);

  useEffect(
    () => () => {
      const current = activeRef.current;
      if (current && current.status === "in_progress" && !finishingRef.current) {
        void submitExamSession(current).catch(() => undefined);
      }
    },
    [submitExamSession],
  );

  // ------------------------------- Actions --------------------------------

  const startExam = useCallback(async () => {
    if (resolved.length === 0) return;
    try {
      const created = createExamSession(exam);
      await submitExamSession(created);
      setSelectedId(null);
      setActiveSession(created);
    } catch (error) {
      notify(
        `L'épreuve n'a pas pu démarrer : ${error instanceof Error ? error.message : String(error)}`,
        "error",
      );
    }
  }, [exam, notify, resolved.length, submitExamSession]);

  const resumeExam = useCallback(() => {
    if (!inProgress) return;
    setSelectedId(null);
    setActiveSession(inProgress);
  }, [inProgress]);

  const setAnswer = useCallback((exerciseId: string, value: string) => {
    setActiveSession((prev) => {
      if (!prev || prev.status !== "in_progress") return prev;
      const { answers, results } = parseAnswerSheet(prev.answersJson);
      return {
        ...prev,
        answersJson: JSON.stringify({ answers: { ...answers, [exerciseId]: value }, results } satisfies ExamAnswerSheet),
      };
    });
  }, []);

  const goToQuestion = useCallback(
    (index: number) => {
      setActiveSession((prev) => {
        if (!prev || prev.status !== "in_progress") return prev;
        const bounded = Math.max(0, Math.min(pageCount - 1, index));
        return prev.currentIndex === bounded ? prev : { ...prev, currentIndex: bounded };
      });
    },
    [pageCount],
  );

  const runConfirm = useCallback(async () => {
    if (!confirm || busyConfirm) return;
    setBusyConfirm(true);
    try {
      if (confirm.kind === "submit") {
        setConfirm(null);
        await finishExam(false);
      } else if (confirm.kind === "abandon") {
        if (inProgress) {
          await removeExamSession(inProgress.id);
          notify("Copie en cours abandonnée. Tu peux repartir de zéro.", "info");
        }
        setConfirm(null);
      } else {
        await removeExamSession(confirm.session.id);
        if (selectedId === confirm.session.id) setSelectedId(null);
        notify("Copie supprimée de l'historique.", "success");
        setConfirm(null);
      }
    } catch (error) {
      notify(`L'opération a échoué : ${error instanceof Error ? error.message : String(error)}`, "error");
      setConfirm(null);
    } finally {
      setBusyConfirm(false);
    }
  }, [busyConfirm, confirm, finishExam, inProgress, notify, removeExamSession, selectedId]);

  // --------------------------- Dialogue de confirmation ---------------------------

  let confirmProps: ConfirmDialogProps | null = null;
  if (confirm?.kind === "submit") {
    const missing = resolved.filter(({ exercise }) => (activeSheet.answers[exercise.id] ?? "").trim() === "").length;
    confirmProps = {
      open: true,
      onOpenChange: (open) => {
        if (!open && !busyConfirm) setConfirm(null);
      },
      tone: "primary",
      confirmLabel: "Rendre ma copie",
      title: "Rendre ta copie maintenant ?",
      description:
        missing > 0
          ? `${missing} question${missing > 1 ? "s" : ""} sans réponse ne rapporter${missing > 1 ? "ont" : "a"} aucun point. Tu ne pourras plus modifier tes réponses ensuite.`
          : "Toutes les questions ont une réponse. Tu ne pourras plus modifier ta copie ensuite.",
      onConfirm: runConfirm,
      busy: busyConfirm,
    };
  } else if (confirm?.kind === "abandon") {
    confirmProps = {
      open: true,
      onOpenChange: (open) => {
        if (!open && !busyConfirm) setConfirm(null);
      },
      tone: "danger",
      confirmLabel: "Abandonner la copie",
      title: "Abandonner la copie en cours ?",
      description:
        "Le temps déjà passé et les réponses saisies seront perdus. Tu pourras recommencer l'épreuve depuis le début.",
      onConfirm: runConfirm,
      busy: busyConfirm,
    };
  } else if (confirm?.kind === "delete") {
    confirmProps = {
      open: true,
      onOpenChange: (open) => {
        if (!open && !busyConfirm) setConfirm(null);
      },
      tone: "danger",
      confirmLabel: "Supprimer la copie",
      title: "Supprimer cette copie ?",
      description:
        parts.length > 0
          ? "Le score et la correction de cette tentative disparaîtront de l'historique de l'épreuve."
          : "Le score et la correction de cette tentative disparaîtront de l'historique de l'épreuve. Les exercices déjà travaillés restent dans ta progression.",
      onConfirm: runConfirm,
      busy: busyConfirm,
    };
  }

  // --------------------------------- Rendu ---------------------------------

  const viewed = selectedId
    ? finished.find((s) => s.id === selectedId) ?? null
    : finished[0] ?? null;

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        {activeSession ? (
          <motion.div
            key="paper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <ExamPaper
              exam={exam}
              levelName={level?.name ?? ""}
              levelAccent={level ? `var(--accent-tile-${level.id})` : "var(--color-pine-solid)"}
              resolved={resolved}
              parts={parts}
              session={activeSession}
              answers={activeSheet.answers}
              finishing={finishing}
              onAnswer={setAnswer}
              onNavigate={goToQuestion}
              onRequestSubmit={() => setConfirm({ kind: "submit" })}
              onLeave={() => navigate({ name: "exams" })}
            />
          </motion.div>
        ) : viewed ? (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <ExamResult
              exam={exam}
              levelName={level?.name ?? ""}
              resolved={resolved}
              parts={parts}
              session={viewed}
              history={finished}
              inProgress={inProgress}
              onSelect={(id) => setSelectedId(id)}
              onRetake={() => (inProgress ? resumeExam() : void startExam())}
              onDelete={(session) => setConfirm({ kind: "delete", session })}
              onBackToExams={() => navigate({ name: "exams" })}
            />
          </motion.div>
        ) : (
          <motion.div
            key="briefing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <ExamBriefing
              exam={exam}
              levelName={level?.name ?? ""}
              resolved={resolved}
              parts={parts}
              maxScore={maxScore}
              inProgress={inProgress}
              history={finished}
              onStart={() => void startExam()}
              onResume={resumeExam}
              onAbandon={() => setConfirm({ kind: "abandon" })}
              onView={(id) => setSelectedId(id)}
              onDelete={(session) => setConfirm({ kind: "delete", session })}
              onBackToExams={() => navigate({ name: "exams" })}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {confirmProps ? (
        <ConfirmDialog
          open={confirmProps.open}
          onOpenChange={confirmProps.onOpenChange}
          title={confirmProps.title}
          description={confirmProps.description}
          confirmLabel={confirmProps.confirmLabel}
          tone={confirmProps.tone}
          onConfirm={confirmProps.onConfirm}
          busy={confirmProps.busy}
        />
      ) : null}
    </>
  );
}

// ---------------------------------------------------------------------------
// Briefing avant l'épreuve
// ---------------------------------------------------------------------------

function ExamBriefing({
  exam,
  levelName,
  resolved,
  parts,
  maxScore,
  inProgress,
  history,
  onStart,
  onResume,
  onAbandon,
  onView,
  onDelete,
  onBackToExams,
}: {
  exam: Exam;
  levelName: string;
  resolved: ResolvedQuestion[];
  parts: ResolvedPart[];
  maxScore: number;
  inProgress: ExamSession | null;
  history: ExamSession[];
  onStart: () => void;
  onResume: () => void;
  onAbandon: () => void;
  onView: (id: string) => void;
  onDelete: (session: ExamSession) => void;
  onBackToExams: () => void;
}) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const best = history.reduce((m, s) => Math.max(m, scoreTo20(s.score, s.maxScore)), 0);
  const noCalculator = exam.calculator ? exam.calculator === "none" : exam.kind === "anticipe";
  const paperMode = parts.length > 0;
  const unitCount = paperMode ? parts.length : resolved.length;

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.04 * i } },
        };

  return (
    <Screen>
      <ScreenHeader
        back={{ label: "Examens blancs", onClick: onBackToExams }}
        eyebrow={`${EXAM_KIND_LABEL[exam.kind]} · ${levelName}`}
        title={exam.title}
        subtitle={exam.description}
      />

      {/* Bandeau de lancement */}
      <motion.section
        {...enter(0)}
        aria-labelledby="exam-launch-title"
        className="sidebar-paper relative overflow-hidden rounded-[26px] border border-forest p-6 text-cream shadow-[0_24px_50px_-28px_rgba(20,59,46,0.8)] sm:p-8"
      >
        <div
          className="pointer-events-none absolute -right-6 -top-16 font-display text-[240px] font-bold leading-none text-cream/[0.05] select-none"
          aria-hidden="true"
        >
          Υ
        </div>
        <div className="relative grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="eyebrow flex items-center gap-2 text-gold">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              {inProgress ? "Copie en cours" : history.length > 0 ? "Nouvelle tentative" : "Prête à commencer ?"}
            </div>
            {inProgress ? (
              <>
                <h2 id="exam-launch-title" className="mt-3 font-display text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-[34px]">
                  Ta copie t'attend, là où tu l'as laissée.
                </h2>
                <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-cream/70">
                  Temps restant : <strong className="font-semibold text-cream">{formatClock(inProgress.remainingSec)}</strong>. Les
                  réponses déjà saisies sont conservées. Le chronomètre reprendra au moment où tu rouvriras la copie.
                </p>
              </>
            ) : (
              <>
                <h2 id="exam-launch-title" className="mt-3 font-display text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-[34px]">
                  {exam.title}
                </h2>
                <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-cream/70">
                  {exam.durationMin} minutes, {maxScore} points, {unitCount} exercice{unitCount > 1 ? "s" : ""}
                  {paperMode ? ` et ${resolved.length} questions notées séparément` : ""}. Le chronomètre démarre quand tu lances
                  l'épreuve ; la copie est enregistrée automatiquement à chaque réponse.
                </p>
              </>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                <Timer size={12} /> {exam.durationMin} min
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                <Trophy size={12} /> {maxScore} points
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                <ListChecks size={12} /> {unitCount} exercices
              </span>
              {paperMode ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                  <PenLine size={12} /> {resolved.length} questions
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                {noCalculator ? (
                  <>
                    <CircleAlert size={12} /> Sans calculatrice
                  </>
                ) : (
                  <>Calculatrice selon les consignes</>
                )}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {inProgress ? (
                <>
                  <Button
                    size="lg"
                    onClick={onResume}
                    className="!border-cream !bg-cream !text-forest !shadow-[0_2px_0_rgba(0,0,0,0.25)] hover:!border-cream-2 hover:!bg-cream-2"
                  >
                    <CirclePlay size={18} />
                    Reprendre la copie
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    onClick={onAbandon}
                    className="!border-cream/20 !text-cream/80 hover:!bg-cream/10 hover:!text-cream"
                  >
                    <Trash2 size={16} />
                    Abandonner
                  </Button>
                </>
              ) : (
                <Button
                  size="lg"
                  onClick={onStart}
                  disabled={resolved.length === 0}
                  className="!border-cream !bg-cream !text-forest !shadow-[0_2px_0_rgba(0,0,0,0.25)] hover:!border-cream-2 hover:!bg-cream-2"
                >
                  <CirclePlay size={18} />
                  {history.length > 0 ? "Refaire l'épreuve" : "Commencer l'épreuve"}
                </Button>
              )}
              {!inProgress && history.length > 0 && (
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={() => onView(history[0].id)}
                  className="!border-cream/20 !text-cream/85 hover:!bg-cream/10 hover:!text-cream"
                >
                  <Eye size={17} />
                  Revoir ma dernière copie
                </Button>
              )}
            </div>
          </div>

          {/* Carnet de l'épreuve */}
          <div className="rounded-[20px] border border-cream/12 bg-cream/[0.07] p-5 backdrop-blur-[1px]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/70">
                Ton carnet sur cette épreuve
              </span>
              <CalendarClock size={16} className="text-cream/65" />
            </div>
            <dl className="mt-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3 border-b border-cream/10 pb-2.5">
                <dt className="text-[13.5px] text-cream/70">Copies rendues</dt>
                <dd className="font-display text-[22px] font-semibold leading-none text-cream">{history.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-cream/10 pb-2.5">
                <dt className="text-[13.5px] text-cream/70">Meilleure note</dt>
                <dd className="font-display text-[22px] font-semibold leading-none text-gold">
                  {history.length > 0 ? `${formatNumberFr(best, 1)}/20` : "—"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[13.5px] text-cream/70">Dernière tentative</dt>
                <dd className="text-[13.5px] font-semibold text-cream">
                  {history[0]?.finishedAt ? formatShortDate(history[0].finishedAt) : "jamais"}
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-dashed border-cream/15 px-3 py-2.5 text-[12.5px] leading-snug text-cream/65">
              <Info size={14} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {paperMode
                  ? "Une fois la copie rendue, chaque question est corrigée et expliquée. Ton score, le corrigé détaillé et l'historique de l'épreuve restent disponibles ici."
                  : "Une fois la copie rendue, chaque question est corrigée et expliquée. Les exercices faits pendant l'épreuve alimentent aussi ta progression et tes révisions."}
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* Sommaire de l'épreuve */}
        <motion.section {...enter(1)} aria-labelledby="exam-outline-title">
          <SectionHeading eyebrow="Sommaire" title="Les exercices de l'épreuve" />
          {resolved.length === 0 ? (
            <EmptyState icon={<FileCheck2 size={22} />} title="Épreuve sans exercice">
              Cette épreuve ne contient aucun exercice pour le moment.
            </EmptyState>
          ) : paperMode ? (
            <ol className="note-card divide-y divide-rule overflow-hidden">
              {parts.map(({ part, items, points }, i) => (
                <li key={part.id} className="flex items-center gap-3.5 px-4 py-3.5 sm:px-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-paper-3 font-mono text-[12.5px] font-bold text-ink-2">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[16.5px] font-semibold leading-snug text-ink">{part.title}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-muted">
                      <span>
                        {items.length} question{items.length > 1 ? "s" : ""}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <DifficultyMeter level={4} />
                        Niveau grands lycées
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-[11.5px] font-semibold text-ink-2">
                    {points} pts
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="note-card divide-y divide-rule overflow-hidden">
              {resolved.map(({ question, exercise }, i) => (
                <li key={exercise.id} className="flex items-center gap-3.5 px-4 py-3.5 sm:px-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-paper-3 font-mono text-[12.5px] font-bold text-ink-2">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[16.5px] font-semibold leading-snug text-ink">{exercise.title}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-muted">
                      <span>{EXERCISE_TYPE_LABEL[exercise.type]}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <DifficultyMeter level={exercise.difficulty} />
                        {DIFFICULTY_LABEL[exercise.difficulty]}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-[11.5px] font-semibold text-ink-2">
                    {question.points} pt{question.points > 1 ? "s" : ""}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </motion.section>

        {/* Consignes + historique */}
        <motion.aside {...enter(2)} className="flex flex-col gap-6">
          <section>
            <SectionHeading eyebrow="Mode d'emploi" title="Consignes" />
            <div className="note-card px-5 py-5">
              <ul className="flex flex-col gap-3 text-[13.5px] leading-relaxed text-ink-2">
                <li className="flex items-start gap-2.5">
                  <Timer size={16} className="mt-0.5 shrink-0 text-terra" />
                  <span>
                    <strong className="font-semibold text-ink">Chronomètre de {exam.durationMin} minutes.</strong> Il tourne tant
                    que la copie est ouverte et s'arrête quand tu la mets de côté.
                  </span>
                </li>
                {paperMode ? (
                  <li className="flex items-start gap-2.5">
                    <FileCheck2 size={16} className="mt-0.5 shrink-0 text-terra" />
                    <span>
                      <strong className="font-semibold text-ink">Un vrai sujet à rédiger.</strong> Dans chaque exercice, les
                      questions sont enchaînées et notées indépendamment : rédige tes démonstrations sur feuille, puis saisis la
                      réponse finale de chaque question.
                    </span>
                  </li>
                ) : null}
                <li className="flex items-start gap-2.5">
                  <PenLine size={16} className="mt-0.5 shrink-0 text-terra" />
                  <span>
                    <strong className="font-semibold text-ink">Réponds dans l'ordre que tu veux.</strong> Tu peux revenir sur
                    une question et modifier ta réponse tant que la copie n'est pas rendue.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Flag size={16} className="mt-0.5 shrink-0 text-terra" />
                  <span>
                    <strong className="font-semibold text-ink">Rends ta copie</strong> quand tu as terminé, ou à la fin du temps
                    imparti : elle est ramassée et corrigée automatiquement.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Eye size={16} className="mt-0.5 shrink-0 text-terra" />
                  <span>
                    <strong className="font-semibold text-ink">Correction détaillée.</strong> Après le rendu, chaque question
                    affiche ton score, la réponse attendue et le corrigé rédigé.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          <section>
            <SectionHeading eyebrow="Historique" title="Tes copies" />
            {history.length === 0 ? (
              <div className="note-card px-5 py-5 text-[13.5px] leading-relaxed text-muted">
                Aucune copie rendue pour cette épreuve. Ton premier score et sa correction apparaîtront ici.
              </div>
            ) : (
              <ul className="note-card divide-y divide-rule overflow-hidden">
                {history.map((session) => (
                  <HistoryRow
                    key={session.id}
                    exam={exam}
                    session={session}
                    onView={() => onView(session.id)}
                    onDelete={() => onDelete(session)}
                  />
                ))}
              </ul>
            )}
          </section>
        </motion.aside>
      </div>
    </Screen>
  );
}

function HistoryRow({
  exam,
  session,
  onView,
  onDelete,
}: {
  exam: Exam;
  session: ExamSession;
  onView: () => void;
  onDelete: () => void;
}) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const note = scoreTo20(session.score, session.maxScore);
  const percent = session.maxScore > 0 ? (session.score / session.maxScore) * 100 : 0;
  const mention = examMention(percent);
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <button
        type="button"
        onClick={onView}
        className="tap group flex min-w-0 flex-1 items-center gap-3 rounded-xl px-1 py-1 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-3 font-mono text-[12px] font-bold text-ink-2 transition-colors duration-150 group-hover:bg-pine-soft group-hover:text-pine-deep">
          {formatNumberFr(note, 1)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-[13.5px] font-semibold text-ink">le {session.finishedAt ? formatShortDate(session.finishedAt) : "—"}</span>
            <Badge tone={mention.tone === "bad" ? "bad" : mention.tone === "terra" ? "terra" : mention.tone === "ochre" ? "ochre" : mention.tone === "good" ? "good" : "pine"}>
              {mention.label}
            </Badge>
          </span>
          <span className="mt-0.5 block text-[12px] text-muted">
            {formatNumberFr(session.score, 1)} / {formatNumberFr(session.maxScore, 1)} pts · {formatMinutes(examElapsedSec(exam, session))} · /20
          </span>
        </span>
      </button>
      <motion.button
        type="button"
        aria-label="Supprimer cette copie"
        title="Supprimer cette copie"
        onClick={onDelete}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        transition={tokens.spring.press}
        className="tap flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted outline-none transition-colors duration-150 hover:bg-bad-soft hover:text-bad focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
      >
        <Trash2 size={15} />
      </motion.button>
    </li>
  );
}

// ---------------------------------------------------------------------------
// Copie en cours : barre chronométrée, question courante, navigateur
// ---------------------------------------------------------------------------

/** En-tête de la feuille de DS : matière, nature de l'épreuve, durée, classe, calculatrice, barème. */
function DsSheetHead({ exam, levelName }: { exam: Exam; levelName: string }) {
  const points = totalPoints(exam);
  const calc = exam.calculator ?? (exam.kind === "anticipe" ? "none" : undefined);
  const calcLabel =
    calc === "none"
      ? "Calculatrice interdite"
      : calc === "allowed"
        ? "Calculatrice autorisée"
        : "Calculatrice selon les consignes";
  return (
    <header className="ds-head">
      <div className="ds-head-row">
        <span className="font-bold">Mathématiques — {EXAM_KIND_LABEL[exam.kind]}</span>
        <span>Durée : {formatMinutes(exam.durationMin * 60)}</span>
      </div>
      <div className="ds-head-row ds-head-sub">
        <span>Classe de {levelName || "—"}</span>
        <span>
          {calcLabel} · {formatNumberFr(points, 2)} points
        </span>
      </div>
    </header>
  );
}

function ExamPaper({
  exam,
  levelName,
  levelAccent,
  resolved,
  parts,
  session,
  answers,
  finishing,
  onAnswer,
  onNavigate,
  onRequestSubmit,
  onLeave,
}: {
  exam: Exam;
  levelName: string;
  levelAccent: string;
  resolved: ResolvedQuestion[];
  parts: ResolvedPart[];
  session: ExamSession;
  answers: Record<string, string>;
  finishing: boolean;
  onAnswer: (exerciseId: string, value: string) => void;
  onNavigate: (index: number) => void;
  onRequestSubmit: () => void;
  onLeave: () => void;
}) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const paperMode = parts.length > 0;
  const total = resolved.length;
  const pageCount = paperMode ? parts.length : total;
  const currentIndex = Math.max(0, Math.min(session.currentIndex, Math.max(0, pageCount - 1)));
  const current = paperMode ? undefined : resolved[currentIndex];
  const currentPart = paperMode ? parts[currentIndex] : undefined;
  const answeredCount = resolved.filter(({ exercise }) => (answers[exercise.id] ?? "").trim() !== "").length;
  const totalSec = exam.durationMin * 60;
  const elapsed = Math.max(0, totalSec - session.remainingSec);
  const urgent = session.remainingSec <= 300;
  const lastFive = session.remainingSec > 0 && session.remainingSec <= 300;

  const enter = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: tokens.transition.fade } }
    : {
        initial: { opacity: 0, transform: "translateY(10px)" },
        animate: { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal },
      };

  return (
    <Screen className="!pt-0">
      {/* Barre d'épreuve */}
      <div className="sticky top-0 z-30 -mx-6 mb-6 border-b border-rule bg-paper/92 px-6 py-3 backdrop-blur-[6px] sm:-mx-9 sm:px-9">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-4 gap-y-2.5">
          <Button variant="ghost" size="sm" onClick={onLeave} className="-ml-2 text-muted hover:text-pine">
            <ArrowLeft size={15} />
            Mettre de côté
          </Button>
          <div className="hidden min-w-0 flex-1 items-center gap-2.5 md:flex">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-[11px] font-bold text-cream"
              style={{ backgroundColor: levelAccent }}
            >
              {levelName.replace("— spécialité maths", "spé").replace("Terminale — ", "").slice(0, 4)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13.5px] font-semibold leading-tight text-ink">{exam.title}</p>
              <p className="truncate text-[11.5px] leading-tight text-muted">
                {EXAM_KIND_LABEL[exam.kind]} · {answeredCount}/{total} question{total > 1 ? "s" : ""} répondue{total > 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3.5 py-1.5",
                urgent ? "border-bad/30 bg-bad-soft text-bad" : "border-rule bg-paper-2 text-pine-deep",
              )}
              role="timer"
              aria-live={lastFive ? "polite" : "off"}
              aria-label={`Temps restant : ${formatClock(session.remainingSec)}`}
            >
              {urgent ? <Hourglass size={16} /> : <Timer size={16} />}
              <span className="font-mono text-[19px] font-bold leading-none tabular-nums tracking-[-0.01em]">
                {formatClock(session.remainingSec)}
              </span>
            </div>
            <Button variant="terra" size="md" onClick={onRequestSubmit} disabled={finishing}>
              {finishing ? (
                <>Correction en cours…</>
              ) : (
                <>
                  <Send size={15} />
                  Rendre la copie
                </>
              )}
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-2.5 max-w-[1180px]">
          <ProgressBar
            value={elapsed}
            max={Math.max(1, totalSec)}
            label="Temps écoulé"
            className="!h-1.5"
            indicatorClassName={urgent ? "!bg-bad" : "!bg-terra"}
            style={{ backgroundImage: "none" }}
          />
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_268px]">
        {/* Question ou exercice courant */}
        <div>
          {paperMode && currentPart ? (
            <motion.div key={`part-${currentIndex}`} {...enter}>
              <article className="ds-sheet px-6 py-7 sm:px-10 sm:py-9">
                <DsSheetHead exam={exam} levelName={levelName} />
                <h1 className="ds-title">{exam.title}</h1>
                <p className="ds-origin">
                  {exam.kind === "grand" ? "Sujet original — type LLG / Henry-IV" : "Sujet original — non officiel"}
                </p>

                <div className="ds-page-count">
                  Exercice {currentIndex + 1} sur {parts.length} · {currentPart.points} pt
                  {currentPart.points > 1 ? "s" : ""} · {currentPart.items.length} question
                  {currentPart.items.length > 1 ? "s" : ""}
                </div>

                <section className="ds-exercise">
                  <div className="ds-exercise-head">
                    <span>Exercice {currentIndex + 1}</span>
                    <span className="ds-exercise-pts">
                      ({currentPart.points} pt{currentPart.points > 1 ? "s" : ""})
                    </span>
                  </div>
                  <h2 className="ds-exercise-title">
                    {currentPart.part.title.replace(/^Exercice\s+\d+\s*[—–-]\s*/, "")}
                  </h2>
                  <MathText text={currentPart.part.statement} className="ds-prose" />

                  <div className="ds-questions">
                    {currentPart.items.map((item) => {
                      const exercise = item.exercise;
                      const pts = item.question.points;
                      return (
                        <section key={exercise.id} aria-label={`Question ${item.label}`} className="ds-question">
                          <div className="ds-question-head">
                            <h2 className="ds-question-label">Question {item.label}</h2>
                            <span className="ds-question-pts">
                              ({pts} pt{pts > 1 ? "s" : ""})
                            </span>
                          </div>
                          <MathText text={exercise.prompt} compact className="ds-prompt" />
                          <div className="mt-4">
                            <AnswerInput
                              key={exercise.id}
                              exercise={exercise}
                              value={answers[exercise.id] ?? ""}
                              onChange={(value) => onAnswer(exercise.id, value)}
                              disabled={finishing}
                              autoFocus={false}
                            />
                          </div>
                        </section>
                      );
                    })}
                  </div>
                </section>

                <p className="ds-sheet-foot">
                  {answeredCount}/{total} question{total > 1 ? "s" : ""} répondue{total > 1 ? "s" : ""} ·{" "}
                  {finishing ? "Copie en cours de correction…" : "Réponses enregistrées automatiquement"}
                </p>
              </article>

              {/* Navigation entre exercices */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <Button
                  variant="secondary"
                  onClick={() => onNavigate(currentIndex - 1)}
                  disabled={currentIndex === 0 || finishing}
                >
                  <ChevronLeft size={16} />
                  Précédent
                </Button>
                <span className="font-mono text-[11.5px] font-semibold text-muted">
                  {currentIndex + 1} / {pageCount}
                </span>
                {currentIndex + 1 < pageCount ? (
                  <Button variant="primary" onClick={() => onNavigate(currentIndex + 1)} disabled={finishing}>
                    Suivant
                    <ChevronRight size={16} />
                  </Button>
                ) : (
                  <Button variant="terra" onClick={onRequestSubmit} disabled={finishing}>
                    {finishing ? "Correction…" : "Rendre la copie"}
                    <Send size={15} />
                  </Button>
                )}
              </div>
            </motion.div>
          ) : current ? (
            <motion.div key={currentIndex} {...enter}>
              <article className="ds-sheet px-6 py-7 sm:px-10 sm:py-9">
                <DsSheetHead exam={exam} levelName={levelName} />
                <h1 className="ds-title">{exam.title}</h1>
                <p className="ds-origin">Sujet original — non officiel</p>

                <div className="ds-page-count">
                  Exercice {currentIndex + 1} sur {total} · {EXERCISE_TYPE_LABEL[current.exercise.type]} ·{" "}
                  {current.question.points} pt{current.question.points > 1 ? "s" : ""}
                </div>

                <section className="ds-exercise">
                  <div className="ds-exercise-head">
                    <span>Exercice {currentIndex + 1}</span>
                    <span className="ds-exercise-pts">
                      ({current.question.points} pt{current.question.points > 1 ? "s" : ""})
                    </span>
                  </div>
                  <h2 className="ds-exercise-title">{current.exercise.title}</h2>
                  <MathText text={current.exercise.prompt} className="ds-prose" />

                  <div className="ds-questions">
                    <div className="ds-question">
                      <div className="ds-question-head">
                        <span className="ds-question-label">Ta réponse</span>
                        <span className="ds-question-pts">
                          <DifficultyMeter level={current.exercise.difficulty} />
                          {DIFFICULTY_LABEL[current.exercise.difficulty]}
                          {current.exercise.source ? ` · ${current.exercise.source}` : ""}
                        </span>
                      </div>
                      <div className="mt-4">
                        <AnswerInput
                          key={current.exercise.id}
                          exercise={current.exercise}
                          value={answers[current.exercise.id] ?? ""}
                          onChange={(value) => onAnswer(current.exercise.id, value)}
                          disabled={finishing}
                          autoFocus={current.exercise.type !== "qcm" && current.exercise.type !== "multi"}
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <p className="ds-sheet-foot">
                  {answeredCount}/{total} question{total > 1 ? "s" : ""} répondue{total > 1 ? "s" : ""} ·{" "}
                  {finishing ? "Copie en cours de correction…" : "Réponses enregistrées automatiquement"}
                </p>
              </article>

              {/* Navigation entre questions */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <Button
                  variant="secondary"
                  onClick={() => onNavigate(currentIndex - 1)}
                  disabled={currentIndex === 0 || finishing}
                >
                  <ChevronLeft size={16} />
                  Précédent
                </Button>
                <span className="font-mono text-[11.5px] font-semibold text-muted">
                  {currentIndex + 1} / {pageCount}
                </span>
                {currentIndex + 1 < pageCount ? (
                  <Button variant="primary" onClick={() => onNavigate(currentIndex + 1)} disabled={finishing}>
                    Suivant
                    <ChevronRight size={16} />
                  </Button>
                ) : (
                  <Button variant="terra" onClick={onRequestSubmit} disabled={finishing}>
                    {finishing ? "Correction…" : "Rendre la copie"}
                    <Send size={15} />
                  </Button>
                )}
              </div>
            </motion.div>
          ) : (
            <EmptyState icon={<FileCheck2 size={22} />} title="Épreuve sans exercice">
              Il n'y a aucune question à traiter dans cette épreuve.
            </EmptyState>
          )}
        </div>

        {/* Navigateur d'exercices (sujet) ou de questions (DS) */}
        <aside className="note-card p-4 lg:sticky lg:top-[108px]">
          <div className="mb-3 flex items-center justify-between">
            <span className="eyebrow text-pine">{paperMode ? "Exercices" : "Questions"}</span>
            <span className="font-mono text-[11px] font-semibold text-muted">
              {answeredCount}/{total} répondue{total > 1 ? "s" : ""}
            </span>
          </div>
          <ProgressBar value={answeredCount} max={Math.max(1, total)} label="Questions répondues" className="mb-4" />
          {paperMode ? (
            <ol className="flex flex-col gap-1.5">
              {parts.map(({ part, items }, i) => {
                const done = items.filter(({ exercise }) => (answers[exercise.id] ?? "").trim() !== "").length;
                const answered = done === items.length;
                const active = i === currentIndex;
                return (
                  <li key={part.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(i)}
                      aria-current={active ? "step" : undefined}
                      aria-label={`Exercice ${i + 1} : ${part.title} (${done}/${items.length} questions répondues)`}
                      className={cn(
                        "tap flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-terra",
                        active
                          ? "border-pine-edge bg-pine-solid text-cream shadow-[0_2px_0_var(--color-pine-edge)]"
                          : answered
                            ? "border-pine/25 bg-pine-soft text-pine-deep hover:border-pine/50"
                            : "border-rule bg-paper-2 text-ink-2 hover:border-rule-strong",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[12px] font-bold",
                          active ? "bg-cream text-forest" : "bg-paper/70 text-ink-2",
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12.5px] font-semibold leading-tight">{part.title}</span>
                        <span className={cn("block text-[11px] leading-tight", active ? "text-cream" : "text-muted")}>
                          {done}/{items.length} question{items.length > 1 ? "s" : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : (
            <ol className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
              {resolved.map(({ exercise }, i) => {
                const answered = (answers[exercise.id] ?? "").trim() !== "";
                const active = i === currentIndex;
                return (
                  <li key={exercise.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(i)}
                      aria-current={active ? "step" : undefined}
                      aria-label={`Question ${i + 1}${answered ? " (répondue)" : " (sans réponse)"}`}
                      title={exercise.title}
                      className={cn(
                        "tap flex h-9 w-full items-center justify-center rounded-[10px] border font-mono text-[12.5px] font-bold outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-terra",
                        active
                          ? "border-pine-edge bg-pine-solid text-cream shadow-[0_2px_0_var(--color-pine-edge)]"
                          : answered
                            ? "border-pine/25 bg-pine-soft text-pine-deep hover:border-pine/50"
                            : "border-rule bg-paper-2 text-muted hover:border-rule-strong hover:text-ink-2",
                      )}
                    >
                      {i + 1}
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
          <div className="mt-4 flex flex-col gap-2 border-t border-rule pt-3.5 text-[12px] text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-[4px] border border-pine/25 bg-pine-soft" aria-hidden="true" />
              {paperMode ? "Exercice entièrement répondu" : "Répondue"}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-[4px] border border-rule bg-paper-2" aria-hidden="true" />
              {paperMode ? "Encore des questions sans réponse" : "Sans réponse"}
            </span>
          </div>
          <div className="mt-4 rounded-xl border border-dashed border-ochre/35 bg-ochre-soft/60 px-3 py-2.5 text-[12px] leading-snug text-ochre-ink">
            <span className="flex items-start gap-2">
              <Info size={14} className="mt-0.5 shrink-0" />
              <span>
                Les réponses sont enregistrées au fil de la saisie. Si tu fermes la copie, tu pourras la reprendre avec le
                temps restant.
              </span>
            </span>
          </div>
        </aside>
      </div>
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Résultat et correction détaillée d'une copie
// ---------------------------------------------------------------------------

function ExamResult({
  exam,
  levelName,
  resolved,
  parts,
  session,
  history,
  inProgress,
  onSelect,
  onRetake,
  onDelete,
  onBackToExams,
}: {
  exam: Exam;
  levelName: string;
  resolved: ResolvedQuestion[];
  parts: ResolvedPart[];
  session: ExamSession;
  history: ExamSession[];
  inProgress: ExamSession | null;
  onSelect: (id: string) => void;
  onRetake: () => void;
  onDelete: (session: ExamSession) => void;
  onBackToExams: () => void;
}) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const sheet = useMemo(() => parseAnswerSheet(session.answersJson), [session.answersJson]);
  // Copie rendue sous un ancien identifiant de DS (chapitre fusionné ou
  // renommé) : on corrige avec les questions historiques de cette copie.
  const rowResolved = useMemo(() => {
    if (session.examId === exam.id) return resolved;
    const legacy = legacyExams[session.examId];
    return legacy ? resolveQuestions(legacy) : resolved;
  }, [exam.id, resolved, session.examId]);
  // Sujet embarqué : correction regroupée par exercice (énoncé commun + questions).
  const paperParts = useMemo(
    () => (session.examId === exam.id ? parts.filter((part) => part.items.length > 0) : []),
    [exam.id, parts, session.examId],
  );

  const note = scoreTo20(session.score, session.maxScore);
  const percent = session.maxScore > 0 ? (session.score / session.maxScore) * 100 : 0;
  const mention = examMention(percent);

  const rows: CorrectionRow[] = rowResolved.map(({ question, exercise, label }, i) => {
    const answer = sheet.answers[exercise.id] ?? "";
    const answered = answer.trim() !== "";
    const result = sheet.results[exercise.id];
    const correct = answered && result?.correct === true;
    return { question, exercise, index: i, answer, answered, correct, message: result?.message, label };
  });
  const rowById = new Map(rows.map((row) => [row.exercise.id, row]));
  const correctCount = rows.filter((r) => r.correct).length;
  const answeredCount = rows.filter((r) => r.answered).length;
  const wrongIds = rows.filter((r) => !r.correct).map((r) => r.exercise.id);
  const isBest = history.length > 1 && history.every((s) => scoreTo20(s.score, s.maxScore) <= note);

  return (
    <Screen>
      <ScreenHeader
        back={{ label: "Examens blancs", onClick: onBackToExams }}
        eyebrow={`${EXAM_KIND_LABEL[exam.kind]} · ${levelName}`}
        title={exam.title}
        subtitle={
          session.finishedAt
            ? `Copie rendue le ${new Date(session.finishedAt).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}.`
            : undefined
        }
        actions={
          <>
            <Button variant="secondary" onClick={onBackToExams}>
              <ArrowLeft size={15} />
              Toutes les épreuves
            </Button>
            <Button variant="primary" onClick={onRetake}>
              <RotateCcw size={15} />
              {inProgress ? "Reprendre la copie en cours" : history.length > 1 ? "Refaire l'épreuve" : "Refaire une copie"}
            </Button>
          </>
        }
      />

      {/* Note et mention */}
      <motion.section
        initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(10px)" }}
        animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }}
        aria-label="Résultat de la copie"
        className="sidebar-paper relative overflow-hidden rounded-[26px] border border-forest p-6 text-cream shadow-[0_24px_50px_-28px_rgba(20,59,46,0.8)] sm:p-8"
      >
        <div
          className="pointer-events-none absolute -right-6 -top-16 font-display text-[240px] font-bold leading-none text-cream/[0.05] select-none"
          aria-hidden="true"
        >
          Υ
        </div>
        <div className="relative grid gap-7 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex items-center gap-5">
            <div className="flex h-[128px] w-[128px] shrink-0 flex-col items-center justify-center rounded-[28px] border border-cream/15 bg-cream/[0.08]">
              <span className="eyebrow text-[10px] text-cream/65">Note</span>
              <span className="font-display text-[46px] font-semibold leading-none tracking-[-0.03em] text-gold">
                {formatNumberFr(note, note % 1 === 0 ? 0 : 1)}
              </span>
              <span className="mt-0.5 font-mono text-[12px] font-semibold text-cream/70">/ 20</span>
            </div>
            <div className="md:hidden">
              <Badge tone="cream">{mention.label}</Badge>
              <p className="mt-2 font-display text-[22px] font-medium leading-snug">{mention.sentence}</p>
            </div>
          </div>
          <div>
            <div className="hidden items-center gap-2.5 md:flex">
              <span className="rounded-full border border-gold/40 bg-gold/15 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-gold">
                {mention.label}
              </span>
              {isBest ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.07] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-cream/80">
                  <Trophy size={12} /> Meilleure note
                </span>
              ) : null}
            </div>
            <p className="mt-2.5 hidden font-display text-[26px] font-medium leading-[1.2] tracking-[-0.015em] md:block">
              {mention.sentence}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-cream/12 pt-4 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/65">Points</dt>
                <dd className="mt-1 font-display text-[21px] font-semibold leading-none text-cream">
                  {formatNumberFr(session.score, 1)} / {formatNumberFr(session.maxScore, 0)}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/65">Questions justes</dt>
                <dd className="mt-1 font-display text-[21px] font-semibold leading-none text-cream">
                  {correctCount} / {rows.length}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/65">Temps utilisé</dt>
                <dd className="mt-1 font-display text-[21px] font-semibold leading-none text-cream">
                  {formatMinutes(examElapsedSec(exam, session))}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/65">Répondues</dt>
                <dd className="mt-1 font-display text-[21px] font-semibold leading-none text-cream">
                  {answeredCount} / {rows.length}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </motion.section>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_286px]">
        {/* Correction détaillée */}
        <section aria-labelledby="exam-correction-title">
          <SectionHeading
            eyebrow="Correction"
            title="Copie corrigée, question par question"
            action={
              <span className="flex items-center gap-2 text-[12.5px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CircleCheck size={14} className="text-good" /> {correctCount}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CircleX size={14} className="text-bad" /> {rows.length - correctCount}
                </span>
              </span>
            }
          />
          <p className="mb-4 text-[13.5px] text-muted">
            Les questions manquées sont dépliées par défaut. Clique sur une question pour afficher ou masquer son corrigé.
          </p>

          {rows.length === 0 ? (
            <EmptyState icon={<FileCheck2 size={22} />} title="Aucune question à corriger" />
          ) : paperParts.length > 0 ? (
            <div className="flex flex-col gap-4">
              {paperParts.map((resolvedPart) => {
                const partRows = resolvedPart.items
                  .map((item) => rowById.get(item.exercise.id))
                  .filter((row): row is CorrectionRow => Boolean(row));
                const partWrong = partRows.filter((r) => !r.correct).map((r) => r.exercise.id);
                const partCorrect = partRows.filter((r) => r.correct).length;
                const partObtained = partRows.reduce((sum, r) => sum + (r.correct ? r.question.points : 0), 0);
                return (
                  <section key={resolvedPart.part.id} className="note-card overflow-hidden">
                    <div className="border-b border-rule bg-paper-2/50 px-4 py-4 sm:px-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="eyebrow text-terra">
                          Exercice {resolvedPart.index + 1} · {formatNumberFr(partObtained, 2)} / {resolvedPart.points} pts
                        </span>
                        <Badge tone={partCorrect === partRows.length ? "good" : partCorrect === 0 ? "bad" : "ochre"}>
                          {partCorrect} / {partRows.length} question{partRows.length > 1 ? "s" : ""} juste{partRows.length > 1 ? "s" : ""}
                        </Badge>
                      </div>
                      <h3 className="mt-1.5 font-display text-[20px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                        {resolvedPart.part.title}
                      </h3>
                      <div className="mt-3 rounded-2xl border border-rule bg-white/60 px-4 py-3.5">
                        <div className="eyebrow mb-2 text-[10px] text-muted">Énoncé</div>
                        <MathText text={resolvedPart.part.statement} compact />
                      </div>
                    </div>
                    <AccordionPrimitive.Root type="multiple" defaultValue={partWrong} className="divide-y divide-rule px-4 sm:px-5">
                      {partRows.map((row) => (
                        <CorrectionItem key={row.exercise.id} row={row} paper />
                      ))}
                    </AccordionPrimitive.Root>
                  </section>
                );
              })}
            </div>
          ) : (
            <AccordionPrimitive.Root
              key={session.id}
              type="multiple"
              defaultValue={wrongIds}
              className="note-card divide-y divide-rule overflow-hidden px-4 sm:px-5"
            >
              {rows.map((row) => (
                <CorrectionItem key={row.exercise.id} row={row} paper={false} />
              ))}
            </AccordionPrimitive.Root>
          )}
        </section>

        {/* Historique de l'épreuve */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-6">
          <section>
            <SectionHeading eyebrow="Historique" title="Tes copies" />
            {history.length === 0 ? (
              <div className="note-card px-5 py-5 text-[13.5px] text-muted">Aucune autre copie pour cette épreuve.</div>
            ) : (
              <ul className="note-card divide-y divide-rule overflow-hidden">
                {history.map((item) => {
                  const selected = item.id === session.id;
                  return (
                    <li key={item.id} className={cn("flex items-center gap-2 px-3 py-2.5", selected && "bg-pine-soft/45")}>
                      <button
                        type="button"
                        onClick={() => onSelect(item.id)}
                        aria-current={selected ? "true" : undefined}
                        className="tap flex min-w-0 flex-1 items-center gap-3 rounded-xl px-1.5 py-1.5 text-left outline-none transition-colors duration-150 hover:bg-paper-3/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
                      >
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-[12px] font-bold",
                            selected ? "bg-pine-solid text-cream" : "bg-paper-3 text-ink-2",
                          )}
                        >
                          {formatNumberFr(scoreTo20(item.score, item.maxScore), 1)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13.5px] font-semibold text-ink">
                            {item.finishedAt ? formatShortDate(item.finishedAt) : "—"}
                          </span>
                          <span className="block truncate text-[12px] text-muted">
                            {formatMinutes(examElapsedSec(exam, item))} · {formatNumberFr(item.score, 1)}/{formatNumberFr(item.maxScore, 0)} pts
                          </span>
                        </span>
                        {selected ? (
                          <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-pine">
                            Affichée
                          </span>
                        ) : null}
                      </button>
                      <button
                        type="button"
                        aria-label="Supprimer cette copie"
                        title="Supprimer cette copie"
                        onClick={() => onDelete(item)}
                        className="tap flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted outline-none transition-colors duration-150 hover:bg-bad-soft hover:text-bad focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="note-card px-5 py-5">
            <div className="mb-2 flex items-center gap-2">
              <History size={15} className="text-terra" />
              <span className="eyebrow text-terra">Et maintenant ?</span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-ink-2">
              {wrongIds.length > 0
                ? paperParts.length > 0
                  ? "Reprends les questions manquées à l'aide des corrigés détaillés ci-contre, puis refais l'épreuve dans quelques jours pour vérifier tes progrès."
                  : "Reprends les exercices manqués dans leur chapitre : ils sont signalés « À revoir » et reviendront dans tes révisions."
                : paperParts.length > 0
                  ? "Copie sans faute ! Pour consolider, refais l'épreuve dans quelques jours ou tente un autre devoir type LLG / Henry-IV."
                  : "Copie sans faute ! Pour consolider, refais l'épreuve dans quelques jours ou tente un DS blanc plus long."}
            </p>
            <Button variant="secondary" size="sm" className="mt-3.5" onClick={onRetake}>
              <RotateCcw size={14} />
              {inProgress ? "Reprendre la copie en cours" : "Refaire l'épreuve"}
            </Button>
          </section>

          {history.length > 1 ? (
            <section className="note-card px-5 py-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="eyebrow text-pine">Progression sur l'épreuve</span>
                <Clock3 size={14} className="text-muted" />
              </div>
              <ul className="flex flex-col gap-2">
                {history.slice(0, 5).map((item) => {
                  const value = scoreTo20(item.score, item.maxScore);
                  return (
                    <li key={item.id} className="flex items-center gap-2.5 text-[12.5px]">
                      <span className="w-16 shrink-0 font-mono text-[11px] text-muted">
                        {item.finishedAt ? formatShortDate(item.finishedAt) : "—"}
                      </span>
                      <ProgressBar value={value} max={20} label={`Note du ${item.finishedAt ? formatShortDate(item.finishedAt) : ""}`} className="flex-1" />
                      <span className="w-9 shrink-0 text-right font-mono text-[11.5px] font-semibold text-ink-2">
                        {formatNumberFr(value, 1)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
    </Screen>
  );
}

interface CorrectionRow {
  question: ExamQuestion;
  exercise: Exercise;
  index: number;
  answer: string;
  answered: boolean;
  correct: boolean;
  message?: string;
  label?: string;
}

/** Une question corrigée : réponse de l'élève, réponse attendue et corrigé rédigé. */
function CorrectionItem({ row, paper }: { row: CorrectionRow; paper: boolean }) {
  const { question, exercise, index, answer, correct, message, label } = row;
  const obtained = correct ? question.points : 0;
  return (
    <AccordionPrimitive.Item value={exercise.id} className="border-rule">
      <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger className="group flex w-full items-center gap-3.5 rounded-lg py-4 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-[12.5px] font-bold",
              correct ? "bg-good-soft text-good" : "bg-bad-soft text-bad",
            )}
          >
            {correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-[17.5px] font-semibold leading-snug text-ink">
              {paper ? (
                <>
                  Question <span className="ml-0.5 font-mono text-[13px] font-bold text-terra">{label ?? index + 1}</span>
                </>
              ) : (
                <>
                  <span className="mr-1.5 font-mono text-[12px] font-bold text-muted">{index + 1}.</span>
                  {exercise.title}
                </>
              )}
            </span>
            <span className="mt-0.5 block text-[12.5px] text-muted">
              {EXERCISE_TYPE_LABEL[exercise.type]}
              {row.answered ? "" : " · sans réponse"}
            </span>
          </span>
          <span
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11.5px] font-semibold",
              correct ? "border-good/20 bg-good-soft text-good" : "border-rule bg-paper-3 text-ink-2",
            )}
          >
            {formatNumberFr(obtained, 2)} / {question.points} pt{question.points > 1 ? "s" : ""}
          </span>
          <ChevronDown
            size={17}
            className="shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180"
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content>
        <div className="pb-5 pl-0 sm:pl-[50px]">
          <div className="rounded-2xl border border-rule bg-white/60 px-4 py-3.5">
            <div className="eyebrow mb-2 text-[10px] text-muted">{paper ? "Question" : "Énoncé"}</div>
            <MathText text={exercise.prompt} compact />
          </div>

          <div
            className={cn(
              "mt-3 flex items-start gap-2.5 rounded-2xl border px-4 py-3",
              correct ? "border-good/25 bg-good-soft/70" : "border-bad/25 bg-bad-soft/70",
            )}
            role="status"
          >
            {correct ? (
              <CircleCheck size={18} className="mt-0.5 shrink-0 text-good" />
            ) : (
              <CircleX size={18} className="mt-0.5 shrink-0 text-bad" />
            )}
            <div className="min-w-0 flex-1">
              <p className={cn("text-[13.5px] font-semibold leading-snug", correct ? "text-good" : "text-bad")}>
                {correct ? "Bonne réponse" : row.answered ? "Réponse incorrecte" : "Question sans réponse"}
              </p>
              {message ? (
                <p className={cn("mt-0.5 text-[13px] leading-snug", correct ? "text-ink-2" : "text-bad")}>
                  {message}
                </p>
              ) : null}
              <div className="mt-2.5 flex flex-col gap-2 text-[13.5px] text-ink sm:flex-row sm:gap-6">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                    Ta réponse
                  </div>
                  <StoredAnswer exercise={exercise} value={answer} />
                </div>
                {!correct ? (
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                      Réponse attendue
                    </div>
                    <ExpectedAnswer exercise={exercise} />
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-rule bg-paper/80 px-4 py-4">
            <div className="mb-2 flex items-center gap-2">
              <Eye size={14} className="text-pine" />
              <span className="eyebrow text-pine">Corrigé détaillé</span>
            </div>
            <SolutionText exercise={exercise} compact />
            {exercise.skills && exercise.skills.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule pt-3">
                {exercise.skills.map((skill) => (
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
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  );
}
