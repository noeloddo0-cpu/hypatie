import { useMemo } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Flame,
  GraduationCap,
  Layers,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useAppData, useNav, useSessions } from "../state/AppContext";
import { examMap, levelMap, levels } from "../data";
import type { Theme } from "../data/types";
import {
  chapterStats,
  dayStreak,
  formatMinutes,
  formatShortDate,
  lastNDays,
  levelStats,
  overallStats,
} from "../lib/stats";
import { scoreTo20 } from "../lib/exam";
import { Screen, ScreenHeader, StatTile } from "../components/layout";
import { Badge, Button, EmptyState, ProgressBar, SectionHeading } from "../components/ui";
import { cn, formatNumberFr } from "../lib/utils";

const THEME_ORDER: Theme[] = ["Algèbre", "Analyse", "Géométrie", "Probabilités", "Algorithmique", "Transversal"];

const THEME_COLOR: Record<Theme, string> = {
  Algèbre: "var(--color-pine)",
  Analyse: "var(--color-inkblue)",
  Géométrie: "var(--color-terra)",
  Probabilités: "var(--color-plum)",
  Algorithmique: "var(--color-ochre)",
  Transversal: "var(--color-muted)",
};

export function Stats() {
  const { attempts, reviews, progress } = useAppData();
  const { sessions } = useSessions();
  const { navigate } = useNav();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const now = useMemo(() => new Date(), []);

  const overall = useMemo(() => overallStats(attempts, progress), [attempts, progress]);
  const streak = useMemo(() => dayStreak(attempts, now), [attempts, now]);
  const activity = useMemo(() => lastNDays(attempts, 30, now), [attempts, now]);

  const perLevel = useMemo(() => levels.map((level) => ({ level, s: levelStats(level, progress) })), [progress]);

  const themes = useMemo(() => {
    const acc = new Map<Theme, { total: number; mastered: number; attempted: number }>();
    for (const level of levels) {
      for (const chapter of level.chapters) {
        const s = chapterStats(chapter, progress);
        const entry = acc.get(chapter.theme) ?? { total: 0, mastered: 0, attempted: 0 };
        entry.total += s.total;
        entry.mastered += s.mastered;
        entry.attempted += s.attempted;
        acc.set(chapter.theme, entry);
      }
    }
    return THEME_ORDER.map((theme) => {
      const entry = acc.get(theme) ?? { total: 0, mastered: 0, attempted: 0 };
      return {
        theme,
        ...entry,
        percent: entry.total > 0 ? Math.round((entry.mastered / entry.total) * 100) : 0,
      };
    }).filter((t) => t.total > 0);
  }, [progress]);

  const weakChapters = useMemo(() => {
    const rows: { chapterId: string; title: string; levelName: string; accent: string; mastered: number; total: number; percent: number; accuracy: number; attempted: number }[] = [];
    for (const level of levels) {
      for (const chapter of level.chapters) {
        const s = chapterStats(chapter, progress);
        if (s.attempted === 0 || s.mastered === s.total) continue;
        rows.push({
          chapterId: chapter.id,
          title: chapter.title,
          levelName: level.shortName,
          accent: `var(--accent-tile-${level.id})`,
          mastered: s.mastered,
          total: s.total,
          percent: s.percent,
          accuracy: s.accuracy,
          attempted: s.attempted,
        });
      }
    }
    return rows.sort((a, b) => a.accuracy - b.accuracy || a.percent - b.percent).slice(0, 5);
  }, [progress]);

  const recentExams = useMemo(
    () =>
      sessions
        .filter((s) => s.status === "finished" && examMap[s.examId])
        .sort((a, b) => (b.finishedAt ?? b.startedAt).localeCompare(a.finishedAt ?? a.startedAt))
        .slice(0, 6),
    [sessions],
  );

  const maxDayCount = Math.max(1, ...activity.map((d) => d.count));
  const activeDays = activity.filter((d) => d.count > 0).length;
  const totalTimeExams = useMemo(
    () => sessions.filter((s) => s.status === "finished" && examMap[s.examId]).length,
    [sessions],
  );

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
        eyebrow="Suivi"
        title="Statistiques"
        subtitle="Tout ce que tu as travaillé, chapitre par chapitre et jour après jour. Les chiffres se remplissent au fil de tes réponses ; ils restent sur cet ordinateur."
        actions={
          <Button variant="secondary" onClick={() => navigate({ name: "reviews" })}>
            <CalendarDays size={16} />
            Révisions
          </Button>
        }
      />

      {/* Indicateurs clés */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            icon: <Target size={15} />,
            label: "Exercices maîtrisés",
            value: `${overall.exercisesMastered}`,
            hint: `${overall.exercisesSeen} découvert${overall.exercisesSeen > 1 ? "s" : ""} · ${reviews.length} en mémoire`,
            tone: "pine" as const,
          },
          {
            icon: <TrendingUp size={15} />,
            label: "Précision",
            value: overall.attempts > 0 ? `${overall.accuracy} %` : "—",
            hint: overall.attempts > 0 ? `${overall.correct} bonne${overall.correct > 1 ? "s" : ""} réponse${overall.correct > 1 ? "s" : ""} sur ${overall.attempts}` : "Aucune tentative pour l'instant",
            tone: "terra" as const,
          },
          {
            icon: <Flame size={15} />,
            label: "Série de travail",
            value: `${streak} j`,
            hint: activeDays > 0 ? `${activeDays} jour${activeDays > 1 ? "s" : ""} actif${activeDays > 1 ? "s" : ""} sur 30` : "Commence aujourd'hui",
            tone: "ochre" as const,
          },
          {
            icon: <Timer size={15} />,
            label: "Temps de travail",
            value: overall.timeSec > 0 ? formatMinutes(overall.timeSec) : "—",
            hint: `${overall.attempts} tentative${overall.attempts > 1 ? "s" : ""} · ${totalTimeExams} copie${totalTimeExams > 1 ? "s" : ""} d'examen`,
            tone: "blue" as const,
          },
        ].map((tile, i) => (
          <motion.div key={tile.label} {...enter(i)}>
            <StatTile icon={tile.icon} label={tile.label} value={tile.value} hint={tile.hint} tone={tile.tone} className="h-full" />
          </motion.div>
        ))}
      </div>

      {/* Activité sur 30 jours + réussite */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <motion.section {...enter(1)} aria-labelledby="stats-activity-title" className="note-card px-5 pb-5 pt-5 sm:px-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="eyebrow mb-1 text-terra">Régularité</div>
              <h2 id="stats-activity-title" className="font-display text-[22px] font-semibold leading-tight text-ink">
                Activité des 30 derniers jours
              </h2>
            </div>
            <span className="font-mono text-[11.5px] font-semibold text-muted">
              {activeDays} jour{activeDays > 1 ? "s" : ""} actif{activeDays > 1 ? "s" : ""} · max {maxDayCount} / jour
            </span>
          </div>

          <div className="flex h-[96px] items-end gap-[3px]" role="img" aria-label="Nombre d'exercices travaillés chaque jour sur les 30 derniers jours">
            {activity.map((day, i) => {
              const ratio = Math.min(1, day.count / Math.max(4, maxDayCount));
              const height = day.count === 0 ? 4 : 10 + ratio * 70;
              const showLabel = i === activity.length - 1 || (activity.length - 1 - i) % 7 === 0;
              return (
                <div key={day.key} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span
                    title={`${new Date(`${day.key}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} : ${day.count} exercice${day.count > 1 ? "s" : ""}`}
                    className={cn(
                      "block w-full max-w-[16px] rounded-[4px]",
                      day.count === 0
                        ? "bg-rule"
                        : day.isToday
                          ? "bg-terra"
                          : day.count >= Math.max(4, maxDayCount)
                            ? "bg-pine"
                            : "bg-pine-mid",
                    )}
                    style={{ height }}
                  />
                  <span
                    className={cn(
                      "h-4 font-mono text-[9.5px] font-semibold leading-4",
                      day.isToday ? "text-terra" : "text-muted",
                    )}
                  >
                    {showLabel ? (day.isToday ? "auj." : day.key.slice(8).replace(/^0/, "")) : ""}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3.5 text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={14} className="text-pine" />
              {streak > 0 ? `Série en cours : ${streak} jour${streak > 1 ? "s" : ""} d'affilée` : "Pas encore de série en cours"}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-pine-mid" aria-hidden="true" /> exercices travaillés
              <span className="ml-2 inline-block h-2.5 w-2.5 rounded-[3px] bg-terra" aria-hidden="true" /> aujourd'hui
            </span>
          </div>
        </motion.section>

        <motion.section {...enter(2)} className="note-card px-5 pb-5 pt-5 sm:px-6">
          <div className="eyebrow mb-1 text-terra">Justesse</div>
          <h2 className="font-display text-[22px] font-semibold leading-tight text-ink">Réponses justes et erreurs</h2>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-[42px] font-semibold leading-none tracking-[-0.03em] text-ink">
              {overall.attempts > 0 ? overall.accuracy : "—"}
            </span>
            {overall.attempts > 0 ? <span className="font-mono text-[14px] font-semibold text-muted">% de réussite</span> : null}
          </div>
          <ProgressBar
            value={overall.attempts > 0 ? overall.correct : 0}
            max={Math.max(1, overall.attempts)}
            label={`${overall.correct} réponses justes sur ${overall.attempts} tentatives`}
            className="mt-4 !h-3 !bg-bad-soft"
            indicatorClassName="!bg-good"
            style={{ backgroundImage: "none" }}
          />
          <dl className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
            <div className="rounded-xl border border-good/20 bg-good-soft/60 px-3.5 py-2.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-good">Justes</dt>
              <dd className="mt-0.5 font-display text-[22px] font-semibold leading-none text-ink">{overall.correct}</dd>
            </div>
            <div className="rounded-xl border border-bad/20 bg-bad-soft/60 px-3.5 py-2.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-bad">Erreurs</dt>
              <dd className="mt-0.5 font-display text-[22px] font-semibold leading-none text-ink">{Math.max(0, overall.attempts - overall.correct)}</dd>
            </div>
          </dl>
          <p className="mt-3.5 text-[12.5px] leading-relaxed text-muted">
            {overall.attempts === 0
              ? "Ta précision se calcule dès ta première réponse."
              : overall.accuracy >= 80
                ? "Très belle précision. Continue à soigner la rédaction et la vérification."
                : overall.accuracy >= 55
                  ? "Bon équilibre. Les erreurs sont autant de pistes : regarde les chapitres à consolider plus bas."
                  : "Les erreurs font partie du jeu : privilégie les exercices d'application et relis les corrigés pas à pas."}
          </p>
        </motion.section>
      </div>

      {attempts.length === 0 ? (
        <motion.div {...enter(3)} className="mt-8">
          <EmptyState
            icon={<BarChart3 size={22} />}
            title="Tes statistiques se remplissent en travaillant"
            action={
              <Button variant="primary" onClick={() => navigate({ name: "levels" })}>
                Choisir un premier chapitre
                <ArrowRight size={16} />
              </Button>
            }
          >
            Dès ton premier exercice, tu verras ici ta précision, ta régularité, ta progression par thème et les chapitres à
            consolider.
          </EmptyState>
        </motion.div>
      ) : null}

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
        {/* Progression par niveau */}
        <motion.section {...enter(3)} aria-labelledby="stats-levels-title">
          <SectionHeading eyebrow="Parcours" title="Progression par niveau" />
          <div className="flex flex-col gap-3.5">
            {perLevel.map(({ level, s }) => (
              <div key={level.id} className="note-card px-5 py-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-display text-[13px] font-bold text-cream shadow-[0_2px_0_rgba(0,0,0,0.18)]"
                    style={{ backgroundColor: `var(--accent-tile-${level.id})` }}
                  >
                    {level.shortName.replace(" spé", "").slice(0, 4)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => navigate({ name: "level", levelId: level.id })}
                      className="tap rounded font-display text-[18px] font-semibold leading-snug text-ink outline-none transition-colors duration-150 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
                    >
                      {level.name}
                    </button>
                    <p className="text-[12.5px] text-muted">
                      {s.chaptersDone}/{s.chapterCount} chapitres terminés · {s.attempted} exercice{s.attempted > 1 ? "s" : ""} travaillé{s.attempted > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Maîtrisés</div>
                      <div className="font-display text-[19px] font-semibold leading-none text-ink">
                        {s.mastered}/{s.total}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Précision</div>
                      <div className="font-display text-[19px] font-semibold leading-none text-ink">
                        {s.attempts > 0 ? `${s.accuracy} %` : "—"}
                      </div>
                    </div>
                  </div>
                </div>
                <ProgressBar
                  value={s.mastered}
                  max={Math.max(1, s.total)}
                  label={`Progression ${level.name}`}
                  className="mt-3.5"
                  style={{ backgroundColor: `var(--accent-${level.id})`, backgroundImage: "none" }}
                />
              </div>
            ))}
          </div>
        </motion.section>

        {/* Thèmes + chapitres à consolider */}
        <div className="flex flex-col gap-6">
          <motion.section {...enter(4)} aria-labelledby="stats-themes-title">
            <SectionHeading eyebrow="Équilibre" title="Par thème" />
            <div className="note-card flex flex-col gap-3.5 px-5 py-5">
              {themes.map((t) => (
                <div key={t.theme}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[13px]">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink-2">
                      <span className="inline-block h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: THEME_COLOR[t.theme] }} aria-hidden="true" />
                      {t.theme}
                    </span>
                    <span className="font-mono text-[11.5px] font-semibold text-muted">
                      {t.mastered}/{t.total} · {t.percent} %
                    </span>
                  </div>
                  <ProgressBar
                    value={t.mastered}
                    max={Math.max(1, t.total)}
                    label={`Maîtrise en ${t.theme}`}
                    style={{ backgroundColor: THEME_COLOR[t.theme], backgroundImage: "none" }}
                  />
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...enter(5)} aria-labelledby="stats-weak-title">
            <SectionHeading eyebrow="Priorités" title="Chapitres à consolider" />
            {weakChapters.length === 0 ? (
              <div className="note-card px-5 py-5 text-[13.5px] leading-relaxed text-muted">
                {attempts.length === 0
                  ? "Les chapitres commencés mais pas encore maîtrisés apparaîtront ici, classés par précision."
                  : "Aucun chapitre en souffrance : tous ceux que tu as commencés sont maîtrisés. Beau travail !"}
              </div>
            ) : (
              <ul className="note-card divide-y divide-rule overflow-hidden">
                {weakChapters.map((row) => (
                  <li key={row.chapterId}>
                    <button
                      type="button"
                      onClick={() => navigate({ name: "chapter", chapterId: row.chapterId, tab: "exercices" })}
                      className="tap group flex w-full items-center gap-3 px-4 py-3 text-left outline-none transition-colors duration-150 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terra"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-[11px] font-bold text-cream" style={{ backgroundColor: row.accent }}>
                        {row.percent}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-[16px] font-semibold leading-snug text-ink">{row.title}</span>
                        <span className="block text-[12.5px] text-muted">
                          {row.levelName} · {row.mastered}/{row.total} maîtrisés · {row.accuracy} % de précision
                        </span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 text-muted transition-colors duration-150 group-hover:text-pine" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.section>
        </div>
      </div>

      {/* Derniers examens */}
      {recentExams.length > 0 ? (
        <motion.section {...enter(6)} className="mt-8" aria-labelledby="stats-exams-title">
          <SectionHeading
            eyebrow="Examens"
            title="Dernières copies rendues"
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate({ name: "exams" })}>
                Tous les examens
                <ArrowRight size={14} />
              </Button>
            }
          />
          <div className="note-card divide-y divide-rule overflow-hidden">
            {recentExams.map((session) => {
              const exam = examMap[session.examId];
              if (!exam) return null;
              const level = levelMap[exam.levelId];
              const note = scoreTo20(session.score, session.maxScore);
              const percent = session.maxScore > 0 ? (session.score / session.maxScore) * 100 : 0;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => navigate({ name: "exam", examId: exam.id })}
                  className="tap flex w-full flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 text-left outline-none transition-colors duration-150 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terra sm:px-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-3 text-pine">
                    <GraduationCap size={18} />
                  </span>
                  <span className="min-w-0 flex-1 basis-[240px]">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-display text-[16.5px] font-semibold leading-snug text-ink">{exam.title}</span>
                      <Badge tone="neutral">{level?.shortName}</Badge>
                    </span>
                    <span className="mt-0.5 block text-[12.5px] text-muted">
                      {session.finishedAt ? formatShortDate(session.finishedAt) : "—"} · {formatNumberFr(session.score, 1)} / {formatNumberFr(session.maxScore, 0)} points
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <ProgressBar value={note} max={20} label={`Note : ${formatNumberFr(note, 1)} sur 20`} className="hidden w-28 sm:block" />
                    <span
                      className={cn(
                        "rounded-xl border px-3 py-1.5 font-mono text-[13px] font-bold",
                        percent >= 50 ? "border-good/25 bg-good-soft text-good" : "border-ochre/30 bg-ochre-soft text-ochre-ink",
                      )}
                    >
                      {formatNumberFr(note, 1)}/20
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.section>
      ) : null}

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-[12.5px] text-muted">
        <Layers size={14} />
        Les statistiques sont calculées à partir de tes tentatives et de tes copies, conservées localement dans ton carnet.
      </p>
    </Screen>
  );
}
