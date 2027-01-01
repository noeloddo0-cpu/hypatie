import { useMemo, useState } from "react";
import { motion } from "motion/react";
import * as TabsPrimitive from "@animate-ui/react/primitives/radix-ui/tabs";
import { scale, spring, useShouldReduceMotion, useTempoTransition } from "@animate-ui/react/utils/motion";
import { ArrowRight, BookMarked, ClipboardList, Clock3, GraduationCap, PlayCircle, Target, Timer, Trophy } from "lucide-react";
import { useNav, useSessions } from "../state/AppContext";
import { examMap, examPartCount, examQuestionCount, exams, isChapterPaper, levels, papersForChapter, totalExercises, totalPoints } from "../data";
import type { Exam, ExamKind, Level, LevelId } from "../data/types";
import type { ExamSession } from "../lib/api";
import { examSessionsFor, formatMinutes, formatShortDate } from "../lib/stats";
import { examElapsedSec, scoreTo20 } from "../lib/exam";
import { plainText } from "../lib/exerciseExplorer";
import { Screen, ScreenHeader, StatTile } from "../components/layout";
import { InlineMath } from "../components/MathText";
import {
  Badge,
  Button,
  PressCard,
  TAB_LIST_CLASS,
  TAB_TRIGGER_CLASS,
  type BadgeTone,
} from "../components/ui";
import { cn, formatNumberFr } from "../lib/utils";

const KIND_TONE: Record<ExamKind, BadgeTone> = {
  ds: "neutral",
  blanc: "blue",
  anticipe: "terra",
  concours: "plum",
  grand: "plum",
};

const KIND_LABEL: Record<ExamKind, string> = {
  ds: "DS de chapitre",
  blanc: "DS blanc",
  anticipe: "Épreuve anticipée",
  concours: "Concours blanc",
  grand: "Devoir type LLG / Henry-IV",
};

type Filter = "all" | LevelId;

/* ------------------------------ Carte d'épreuve ------------------------------ */

function ExamCard({
  exam,
  sessions,
  onOpen,
}: {
  exam: Exam;
  sessions: ExamSession[];
  onOpen: (examId: string) => void;
}) {
  const history = examSessionsFor(sessions, exam.id);
  const running = sessions.some((s) => s.examId === exam.id && s.status === "in_progress");
  const best = history.reduce((m, s) => Math.max(m, scoreTo20(s.score, s.maxScore)), 0);
  const last = history[0];
  const pts = totalPoints(exam);
  return (
    <PressCard
      onClick={() => onOpen(exam.id)}
      className="note-card flex h-full flex-col gap-3 p-5"
      ariaLabel={`Ouvrir ${exam.title}`}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge tone={KIND_TONE[exam.kind]}>{KIND_LABEL[exam.kind]}</Badge>
        <Badge tone="neutral">
          <Timer size={11} /> {exam.durationMin} min
        </Badge>
        <Badge tone="neutral">{pts} points</Badge>
        <Badge tone="neutral">{examPartCount(exam)} exercices</Badge>
        {examQuestionCount(exam) > examPartCount(exam) ? (
          <Badge tone="neutral">{examQuestionCount(exam)} questions</Badge>
        ) : null}
        {running ? <Badge tone="ochre">En cours</Badge> : null}
      </div>

      <div>
        <h3 className="font-display text-[21px] font-semibold leading-snug tracking-[-0.01em] text-ink">{exam.title}</h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">{exam.description}</p>
      </div>

      {exam.tags && exam.tags.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {exam.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-paper-3/80 px-2 py-0.5 font-mono text-[10.5px] font-medium text-ink-2">
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3.5">
        <div className="min-w-0 flex-1 text-[12.5px] leading-snug text-muted">
          {history.length > 0 ? (
            <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1 font-semibold text-ink-2">
                <Trophy size={13} className="text-ochre" />
                Meilleur : {formatNumberFr(best, 1)}/20
              </span>
              <span>
                · {history.length} copie{history.length > 1 ? "s" : ""}
                {last?.finishedAt ? ` · dernière le ${formatShortDate(last.finishedAt)}` : ""}
              </span>
            </span>
          ) : (
            <span>Jamais passée · correction détaillée incluse</span>
          )}
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold transition-colors duration-150",
            running ? "bg-ochre-soft text-ochre-ink" : "bg-pine-soft text-pine-deep group-hover:bg-pine-solid group-hover:text-cream",
          )}
        >
          {running ? "Reprendre" : <><PlayCircle size={15} /> {history.length > 0 ? "Rouvrir" : "Commencer"}</>}
        </span>
      </div>
    </PressCard>
  );
}

/* ------------------- Devoirs LLG / Henry-IV par chapitre ------------------- */

function ChapterPaperBrowser({
  level,
  sessions,
  selectedChapterId,
  onSelectChapter,
  onOpenExam,
  onOpenChapter,
}: {
  level: Level;
  sessions: ExamSession[];
  selectedChapterId?: string;
  onSelectChapter: (chapterId: string) => void;
  onOpenExam: (examId: string) => void;
  onOpenChapter: (chapterId: string) => void;
}) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  const groups = useMemo(
    () =>
      level.chapters
        .map((chapter) => ({ chapter, papers: papersForChapter(chapter.id) }))
        .filter((group) => group.papers.length > 0),
    [level],
  );

  if (groups.length === 0) return null;
  const active = groups.find((group) => group.chapter.id === selectedChapterId) ?? groups[0];
  const totalPapers = groups.reduce((n, group) => n + group.papers.length, 0);
  const activeQuestions = active.papers.reduce((n, paper) => n + examQuestionCount(paper), 0);

  return (
    <div className="note-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="eyebrow mb-1 text-plum">Type LLG / Henry-IV</p>
          <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink">
            {groups.length} chapitres · {totalPapers} copies à rédiger
          </h3>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-muted">
            Cinq devoirs originaux par chapitre, du premier entraînement au défi : un énoncé commun par exercice, des
            questions notées séparément sur 20 points et un corrigé détaillé par question. Choisis un chapitre.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => onOpenChapter(active.chapter.id)}>
          Ouvrir le chapitre
          <ArrowRight size={14} />
        </Button>
      </div>

      <div
        role="group"
        aria-label={`Choisir un chapitre — devoirs type LLG / Henry-IV (${level.name})`}
        className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3"
      >
        {groups.map(({ chapter, papers }) => {
          const isActive = chapter.id === active.chapter.id;
          const questions = papers.reduce((n, paper) => n + examQuestionCount(paper), 0);
          return (
            <motion.button
              key={chapter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectChapter(chapter.id)}
              whileTap={reduce ? undefined : { scale: scale.press }}
              transition={press}
              className={cn(
                "tap flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra",
                isActive
                  ? "border-plum/35 bg-plum-soft"
                  : "border-rule bg-white/60 hover:border-rule-strong hover:bg-white",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold",
                  isActive ? "bg-plum-solid text-cream" : "bg-paper-3 text-muted",
                )}
              >
                {String(chapter.number).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate text-[13px] font-semibold leading-tight",
                    isActive ? "text-plum" : "text-ink-2",
                  )}
                >
                  {plainText(chapter.title)}
                </span>
                <span className="block text-[11px] text-muted">
                  {papers.length} devoirs · {questions} questions
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule pt-3.5">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
          Chapitre sélectionné
        </span>
        <span className="min-w-0 font-display text-[17px] font-semibold leading-snug text-ink">
          <InlineMath text={active.chapter.title} />
        </span>
        <span className="text-[12px] text-muted">
          {active.papers.length} copies · {activeQuestions} questions · 20 points chacune
        </span>
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        {active.papers.map((paper) => (
          <ExamCard key={paper.id} exam={paper} sessions={sessions} onOpen={onOpenExam} />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- Écran --------------------------------- */

export function Exams() {
  const { sessions } = useSessions();
  const { navigate } = useNav();
  const [filter, setFilter] = useState<Filter>("all");
  const [chapterByLevel, setChapterByLevel] = useState<Record<string, string>>({});

  const chapterPapers = useMemo(() => exams.filter(isChapterPaper), []);
  const writtenExams = useMemo(() => exams.filter((e) => e.kind !== "ds" && !isChapterPaper(e)), []);
  const totalTimed = chapterPapers.length + writtenExams.length;

  const finished = useMemo(() => sessions.filter((s) => s.status === "finished" && examMap[s.examId]), [sessions]);
  const summary = useMemo(() => {
    let pctSum = 0;
    let time = 0;
    for (const s of finished) {
      pctSum += s.maxScore > 0 ? (s.score / s.maxScore) * 100 : 0;
      const exam = examMap[s.examId];
      if (exam) time += examElapsedSec(exam, s);
    }
    return {
      count: finished.length,
      average: finished.length > 0 ? Math.round(pctSum / finished.length) : 0,
      time,
    };
  }, [finished]);

  const filteredLevels = filter === "all" ? levels : levels.filter((l) => l.id === filter);

  const openExam = (examId: string) => navigate({ name: "exam", examId });
  const openChapter = (chapterId: string) => navigate({ name: "chapter", chapterId, tab: "ds" });

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Examens blancs"
        title="En conditions réelles"
        subtitle={`${chapterPapers.length} devoirs type LLG / Henry-IV (5 par chapitre), ${writtenExams.length} épreuves transversales (DS blancs, épreuves anticipées de Première, concours blancs de Maths expertes et grands devoirs) : chronomètre en marche, copie enregistrée automatiquement, correction détaillée question par question. Les DS express de 55 minutes se lancent depuis chaque chapitre.`}
        actions={
          <Button variant="secondary" onClick={() => navigate({ name: "levels" })}>
            <GraduationCap size={16} />
            Parcourir les chapitres
          </Button>
        }
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <StatTile icon={<ClipboardList size={15} />} label="Copies rendues" value={summary.count} hint={`${totalTimed} sujets chronométrés disponibles`} tone="pine" />
        <StatTile
          icon={<Trophy size={15} />}
          label="Moyenne aux épreuves"
          value={summary.count > 0 ? `${formatNumberFr((summary.average / 100) * 20, 1)} / 20` : "—"}
          hint={summary.count > 0 ? `soit ${summary.average} % en moyenne` : "Passe une première épreuve pour la calculer"}
          tone="ochre"
        />
        <StatTile
          icon={<Clock3 size={15} />}
          label="Temps passé en épreuve"
          value={summary.time > 0 ? formatMinutes(summary.time) : "—"}
          hint="Chronomètre réel, pauses non comptées"
          tone="blue"
        />
      </div>

      <TabsPrimitive.Root value={filter} onValueChange={(value) => setFilter(value as Filter)}>
        <TabsPrimitive.List aria-label="Filtrer les épreuves par niveau" className={TAB_LIST_CLASS}>
          <TabsPrimitive.Trigger value="all" className={TAB_TRIGGER_CLASS}>
            Tous les niveaux
          </TabsPrimitive.Trigger>
          {levels.map((level) => (
            <TabsPrimitive.Trigger key={level.id} value={level.id} className={TAB_TRIGGER_CLASS}>
              {level.shortName}
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
      </TabsPrimitive.Root>

      <div className="mt-7 flex flex-col gap-10">
        {filteredLevels.map((level) => {
          const list = writtenExams.filter((e) => e.levelId === level.id);
          const levelPapers = chapterPapers.filter((e) => e.levelId === level.id);
          if (list.length === 0 && levelPapers.length === 0) return null;
          return (
            <section key={level.id} aria-label={`Épreuves — ${level.name}`}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-display text-[13px] font-bold text-cream shadow-[0_2px_0_rgba(0,0,0,0.18)]"
                    style={{ backgroundColor: `var(--accent-tile-${level.id})` }}
                  >
                    {level.shortName.replace(" spé", "").slice(0, 4)}
                  </span>
                  <div>
                    <h2 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.015em] text-ink">{level.name}</h2>
                    <p className="text-[12.5px] text-muted">
                      {level.year} · {level.program}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => navigate({ name: "level", levelId: level.id })}>
                  {level.chapters.length} chapitres · {totalExercises(level)} exercices
                  <ArrowRight size={14} />
                </Button>
              </div>

              {levelPapers.length > 0 ? (
                <ChapterPaperBrowser
                  level={level}
                  sessions={sessions}
                  selectedChapterId={chapterByLevel[level.id]}
                  onSelectChapter={(chapterId) =>
                    setChapterByLevel((prev) => ({ ...prev, [level.id]: chapterId }))
                  }
                  onOpenExam={openExam}
                  onOpenChapter={openChapter}
                />
              ) : null}

              {list.length > 0 ? (
                <div className={cn(levelPapers.length > 0 && "mt-8")}>
                  <div className="mb-3">
                    <p className="eyebrow mb-1 text-terra">Sujets transversaux</p>
                    <h3 className="font-display text-[20px] font-semibold leading-tight tracking-[-0.01em] text-ink">
                      DS blancs, épreuves anticipées, concours et grands devoirs
                    </h3>
                  </div>
                  <div className="grid gap-4 lg:grid-cols-2">
                    {list.map((exam) => (
                      <ExamCard key={exam.id} exam={exam} sessions={sessions} onOpen={openExam} />
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <div className="mt-10 note-card flex flex-wrap items-center gap-4 px-5 py-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terra-soft text-terra">
          <Target size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[18px] font-semibold text-ink">Les DS de chapitre, c'est dans chaque chapitre.</p>
          <p className="text-[13.5px] text-muted">
            Chaque chapitre réunit 2 DS express de 55 minutes et 5 devoirs type LLG / Henry-IV à rédiger : de quoi
            vérifier qu'un chapitre est acquis avant de passer au suivant.
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate({ name: "levels" })}>
          Choisir un chapitre
          <ArrowRight size={16} />
        </Button>
      </div>

      <div className="mt-4 note-card flex flex-wrap items-center gap-4 px-5 py-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-plum-soft text-plum">
          <BookMarked size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[18px] font-semibold text-ink">Des vraies copies à rédiger, pas des listes d'exercices</p>
          <p className="text-[13.5px] text-muted">
            Chaque devoir type LLG / Henry-IV est un sujet original, non officiel : 3 ou 4 exercices à énoncé commun,
            11 à 15 questions notées séparément sur 20 points et un corrigé détaillé par question. Pour t'entraîner sur
            les documents publics réels (livrets 3e → 2nde, 2nde → 1re, 1re → Terminale et exercices « du lycée aux
            CPGE »), direction la Bibliothèque.
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate({ name: "library" })}>
          Ouvrir la bibliothèque
          <ArrowRight size={16} />
        </Button>
      </div>
    </Screen>
  );
}
