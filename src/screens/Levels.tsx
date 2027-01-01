import { useMemo } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Compass,
  Layers,
  PlayCircle,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useAppData, useNav, useSessions } from "../state/AppContext";
import { examPartCount, examQuestionCount, examsForLevel, levelMap, levels, papersForChapter, totalPoints } from "../data";
import type { Theme } from "../data/types";
import { chapterStats, examSessionsFor, levelStats } from "../lib/stats";
import { Screen, ScreenHeader, StatTile } from "../components/layout";
import { Badge, Button, EmptyState, PressCard, ProgressBar, SectionHeading, type BadgeTone } from "../components/ui";

const THEME_TONE: Record<Theme, BadgeTone> = {
  Algèbre: "pine",
  Analyse: "blue",
  Géométrie: "terra",
  Probabilités: "plum",
  Algorithmique: "ochre",
  Transversal: "neutral",
};

// ---------------------------------------------------------------------------
// Liste des niveaux
// ---------------------------------------------------------------------------

export function Levels() {
  const { progress } = useAppData();
  const { navigate } = useNav();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  const stats = useMemo(() => levels.map((level) => ({ level, s: levelStats(level, progress) })), [progress]);
  const totalAll = stats.reduce((sum, x) => sum + x.s.total, 0);
  const masteredAll = stats.reduce((sum, x) => sum + x.s.mastered, 0);

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(14px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.045 * i } },
        };

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Parcours"
        title="Quatre années, un seul carnet"
        subtitle="De la Seconde 2026 aux Maths expertes, chaque chapitre suit le programme officiel : cours, méthodes, exercices corrigés puis DS de chapitre. Les épreuves blanches chronométrées sont dans « Examens blancs »."
        actions={
          <Button variant="secondary" onClick={() => navigate({ name: "exams" })}>
            <Timer size={16} />
            Examens blancs
          </Button>
        }
      />

      <motion.div {...enter(0)} className="note-card mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest text-gold">
          <Compass size={19} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-[17px] font-semibold text-ink">Ta progression sur tout le lycée</p>
            <p className="font-mono text-[11.5px] font-semibold text-muted">
              {masteredAll}/{totalAll} exercices maîtrisés · {totalAll > 0 ? Math.round((masteredAll / totalAll) * 100) : 0} %
            </p>
          </div>
          <ProgressBar value={masteredAll} max={Math.max(1, totalAll)} label="Progression globale" className="mt-2.5" />
        </div>
      </motion.div>

      <div className="grid gap-5 lg:grid-cols-2">
        {stats.map(({ level, s }, i) => (
          <motion.div key={level.id} {...enter(i + 1)}>
            <PressCard
              onClick={() => navigate({ name: "level", levelId: level.id })}
              className="note-card relative h-full overflow-hidden p-6 pt-7"
              ariaLabel={`Ouvrir le niveau ${level.name}`}
            >
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: level.accent }} aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="eyebrow text-muted">{level.year}</div>
                  <h2 className="mt-1.5 font-display text-[26px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
                    {level.name}
                  </h2>
                  <p className="mt-1 text-[14px] font-semibold" style={{ color: `var(--accent-${level.id})` }}>
                    {level.tagline}
                  </p>
                </div>
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-[15px] font-bold text-cream shadow-[0_2px_0_rgba(0,0,0,0.18)]"
                  style={{ backgroundColor: `var(--accent-tile-${level.id})` }}
                >
                  {level.shortName.replace(" spé", "").slice(0, 4)}
                </span>
              </div>

              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">{level.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <Badge tone="neutral">{level.program}</Badge>
              </div>

              <div className="mt-5 rounded-2xl border border-rule bg-paper/70 px-4 py-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13px] font-semibold text-ink-2">
                    {s.mastered} exercice{s.mastered > 1 ? "s" : ""} maîtrisé{s.mastered > 1 ? "s" : ""} sur {s.total}
                  </span>
                  <span className="font-display text-[20px] font-semibold leading-none" style={{ color: `var(--accent-${level.id})` }}>
                    {s.percent} %
                  </span>
                </div>
                <ProgressBar
                  value={s.mastered}
                  max={Math.max(1, s.total)}
                  label={`Progression ${level.name}`}
                  className="mt-2.5"
                  style={{ backgroundColor: `var(--accent-${level.id})`, backgroundImage: "none" }}
                />
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers size={13} /> {level.chapters.length} chapitres
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookMarked size={13} /> {s.total} exercices corrigés
                  </span>
                  {s.chaptersDone > 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-good">
                      <CheckCircle2 size={13} /> {s.chaptersDone} terminé{s.chaptersDone > 1 ? "s" : ""}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[13.5px] font-semibold text-pine">Explorer le niveau</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-paper-2 text-pine transition-colors duration-150 group-hover:border-pine group-hover:bg-pine-solid group-hover:text-cream">
                  <ArrowRight size={15} />
                </span>
              </div>
            </PressCard>
          </motion.div>
        ))}
      </div>
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Détail d'un niveau
// ---------------------------------------------------------------------------

export function LevelDetail({ levelId }: { levelId: string }) {
  const { progress } = useAppData();
  const { navigate } = useNav();
  const { sessions } = useSessions();
  const level = levelMap[levelId];

  const stats = useMemo(() => (level ? levelStats(level, progress) : null), [level, progress]);
  const levelExams = useMemo(() => (level ? examsForLevel(level.id) : []), [level]);

  if (!level || !stats) {
    return (
      <Screen>
        <ScreenHeader eyebrow="Parcours" title="Niveau introuvable" back={{ label: "Retour au parcours", onClick: () => navigate({ name: "levels" }) }} />
        <EmptyState icon={<Compass size={22} />} title="Ce niveau n'existe pas">
          Il a peut-être été renommé dans une version plus récente.
        </EmptyState>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScreenHeader
        back={{ label: "Parcours", onClick: () => navigate({ name: "levels" }) }}
        eyebrow={`${level.year} · ${level.program}`}
        title={level.name}
        subtitle={level.description}
        actions={
          <Button variant="secondary" onClick={() => navigate({ name: "exams" })}>
            <Timer size={16} />
            Examens blancs
          </Button>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          icon={<Layers size={15} />}
          label="Chapitres terminés"
          value={`${stats.chaptersDone} / ${stats.chapterCount}`}
          hint={`${stats.chaptersStarted} chapitre${stats.chaptersStarted > 1 ? "s" : ""} commencé${stats.chaptersStarted > 1 ? "s" : ""}`}
          tone="pine"
        />
        <StatTile
          icon={<Target size={15} />}
          label="Exercices maîtrisés"
          value={`${stats.mastered} / ${stats.total}`}
          hint={`${stats.percent} % du niveau`}
          tone="terra"
        />
        <StatTile
          icon={<TrendingUp size={15} />}
          label="Précision"
          value={stats.attempts > 0 ? `${stats.accuracy} %` : "—"}
          hint={stats.attempts > 0 ? `${stats.correct} bonnes réponses sur ${stats.attempts}` : "Aucune tentative pour l'instant"}
          tone="blue"
        />
        <StatTile
          icon={<Compass size={15} />}
          label="Progression du niveau"
          value={`${stats.percent} %`}
          hint={
            <span className="block">
              <ProgressBar value={stats.mastered} max={Math.max(1, stats.total)} label={`Progression ${level.name}`} className="mt-1" style={{ backgroundColor: `var(--accent-${level.id})`, backgroundImage: "none" }} />
            </span>
          }
          tone="ochre"
        />
      </div>

      <SectionHeading eyebrow="Programme" title="Chapitres" />
      <div className="grid gap-4 lg:grid-cols-2">
        {level.chapters.map((chapter) => {
          const s = chapterStats(chapter, progress);
          const done = s.total > 0 && s.mastered === s.total;
          const started = s.attempted > 0;
          const chapterPapers = papersForChapter(chapter.id).length;
          return (
            <PressCard
              key={chapter.id}
              onClick={() => navigate({ name: "chapter", chapterId: chapter.id, tab: "cours" })}
              className="note-card flex h-full flex-col gap-3 p-5"
              ariaLabel={`Ouvrir le chapitre ${chapter.title}`}
            >
              <div className="flex items-start gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-mono text-[13px] font-bold text-cream shadow-[0_2px_0_rgba(0,0,0,0.15)]"
                  style={{ backgroundColor: done ? "var(--color-good-solid)" : started ? `var(--accent-tile-${level.id})` : "var(--color-pine-solid)" }}
                >
                  {String(chapter.number).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink">{chapter.title}</h3>
                  <p className="mt-0.5 text-[13px] leading-snug text-muted">{chapter.subtitle}</p>
                </div>
                <Badge tone={done ? "good" : started ? "ochre" : "neutral"} className="shrink-0">
                  {done ? "Terminé" : started ? "En cours" : "À commencer"}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <Badge tone={THEME_TONE[chapter.theme]}>{chapter.theme}</Badge>
                <Badge tone="neutral">Trimestre {chapter.trimester}</Badge>
                <Badge tone="neutral">{chapter.exercises.length} exercices</Badge>
                {chapterPapers > 0 ? <Badge tone="plum">{chapterPapers} devoirs LLG / H4</Badge> : null}
              </div>

              <div className="mt-auto">
                <div className="flex items-baseline justify-between text-[12.5px] text-muted">
                  <span>
                    {s.mastered}/{s.total} exercices maîtrisés
                    {s.attempted > 0 ? ` · ${s.attempted} travaillé${s.attempted > 1 ? "s" : ""}` : ""}
                  </span>
                  <span className="font-mono text-[11.5px] font-semibold">{s.percent} %</span>
                </div>
                <ProgressBar value={s.mastered} max={Math.max(1, s.total)} label={`Progression ${chapter.title}`} className="mt-1.5" />
              </div>
            </PressCard>
          );
        })}
      </div>

      {levelExams.length > 0 ? (
        <section className="mt-10">
          <SectionHeading
            eyebrow="Conditions réelles"
            title="Examens blancs du niveau"
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate({ name: "exams" })}>
                Tous les examens
                <ArrowRight size={14} />
              </Button>
            }
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {levelExams.map((exam) => {
              const history = examSessionsFor(sessions, exam.id);
              const best = history.reduce((m, s) => Math.max(m, s.maxScore > 0 ? s.score / s.maxScore : 0), 0);
              const running = sessions.some((s) => s.examId === exam.id && s.status === "in_progress");
              const pts = totalPoints(exam);
              return (
                <PressCard
                  key={exam.id}
                  onClick={() => navigate({ name: "exam", examId: exam.id })}
                  className="note-card flex h-full flex-col gap-2.5 p-5"
                  ariaLabel={`Ouvrir l'examen ${exam.title}`}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={exam.kind === "anticipe" ? "terra" : exam.kind === "concours" || exam.kind === "grand" ? "plum" : "blue"}>
                      {exam.kind === "anticipe"
                        ? "Épreuve anticipée"
                        : exam.kind === "concours"
                          ? "Concours blanc"
                          : exam.kind === "grand"
                            ? "Type LLG / Henry-IV"
                            : "DS blanc"}
                    </Badge>
                    <Badge tone="neutral">{exam.durationMin} min</Badge>
                    <Badge tone="neutral">{pts} points</Badge>
                    <Badge tone="neutral">{examPartCount(exam)} exercices</Badge>
                    {examQuestionCount(exam) > examPartCount(exam) ? (
                      <Badge tone="neutral">{examQuestionCount(exam)} questions</Badge>
                    ) : null}
                  </div>
                  <h3 className="font-display text-[19px] font-semibold leading-snug text-ink">{exam.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted">{exam.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-1">
                    <span className="text-[12.5px] text-muted">
                      {history.length > 0
                        ? `Meilleur score : ${Math.round(best * 100)} % · ${history.length} copie${history.length > 1 ? "s" : ""}`
                        : "Jamais passé"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-pine">
                      {running ? "Reprendre" : <><PlayCircle size={15} /> Ouvrir</>}
                    </span>
                  </div>
                </PressCard>
              );
            })}
          </div>
        </section>
      ) : null}
    </Screen>
  );
}
