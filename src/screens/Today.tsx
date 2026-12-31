import { useMemo } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  BookOpenText,
  CalendarClock,
  CheckCircle2,
  CirclePlay,
  Flame,
  RefreshCw,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useAppData, useAppStatus, useNav, useSessions } from "../state/AppContext";
import { examMap, exerciseChapter, exerciseMap, levelMap, levels, allExercises } from "../data";
import { DIFFICULTY_LABEL, EXERCISE_TYPE_LABEL } from "../data/types";
import { examProgressLabel } from "../lib/exam";
import {
  dayKey,
  dayStreak,
  dueReviews,
  formatClock,
  formatMinutes,
  formatRelativeDay,
  inProgressSessions,
  lastNDays,
  levelStats,
  overallStats,
  reviewQueue,
  upcomingReviews,
} from "../lib/stats";
import { Screen } from "../components/layout";
import { Badge, Button, ProgressBar, SectionHeading } from "../components/ui";
import { cn } from "../lib/utils";

export function Today() {
  const { profile } = useAppStatus();
  const { attempts, reviews, progress } = useAppData();
  const { sessions } = useSessions();
  const { navigate } = useNav();
  const { openRunner } = useActions();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const now = useMemo(() => new Date(), []);

  const stats = useMemo(() => overallStats(attempts, progress), [attempts, progress]);
  const streak = useMemo(() => dayStreak(attempts, now), [attempts, now]);
  const due = useMemo(() => dueReviews(reviews, now), [reviews, now]);
  const upcoming = useMemo(() => upcomingReviews(reviews, now), [reviews, now]);
  const activity = useMemo(() => lastNDays(attempts, 14, now), [attempts, now]);
  const todayKey = dayKey(now);
  const todayAttempts = attempts.filter((a) => dayKey(a.createdAt) === todayKey);
  const todayCorrect = todayAttempts.filter((a) => a.correct).length;
  const timeToday = todayAttempts.reduce((sum, a) => sum + a.durationSec, 0);

  const running = inProgressSessions(sessions).find((s) => examMap[s.examId]);

  // Prochaine étape : une révision échue, sinon un chapitre commencé, sinon le début du parcours.
  const nextStep = useMemo(() => {
    const queue = reviewQueue(reviews, now).filter((id) => exerciseMap[id]);
    if (queue.length > 0) {
      const ex = exerciseMap[queue[0]];
      return { exercise: ex, mode: "review" as const, reason: "Une révision espacée t'attend : c'est le bon moment pour la faire." };
    }
    for (const level of levels) {
      for (const chapter of level.chapters) {
        const started = chapter.exercises.some((e) => progress.has(e.id));
        const unmastered = chapter.exercises.filter((e) => !progress.get(e.id)?.mastered);
        if (started && unmastered.length > 0) {
          return {
            exercise: unmastered[0],
            mode: "practice" as const,
            reason: `Tu as commencé « ${chapter.title} » : reprends là où tu t'es arrêté.`,
          };
        }
      }
    }
    for (const level of levels) {
      for (const chapter of level.chapters) {
        const unmastered = chapter.exercises.filter((e) => !progress.get(e.id)?.mastered);
        if (unmastered.length > 0) {
          return {
            exercise: unmastered[0],
            mode: "practice" as const,
            reason: `Première étape du parcours : « ${chapter.title} » en ${level.shortName}.`,
          };
        }
      }
    }
    return null;
  }, [now, progress, reviews]);

  const startNext = () => {
    if (!nextStep) return;
    const ex = nextStep.exercise;
    const chapter = exerciseChapter[ex.id];
    if (nextStep.mode === "review") {
      const queue = reviewQueue(reviews, now).filter((id) => exerciseMap[id]).slice(0, 8);
      openRunner({
        title: "Révisions du jour",
        exerciseIds: queue.length > 0 ? queue : [ex.id],
        mode: "review",
      });
      return;
    }
    // On enchaîne jusqu'à 3 exercices non maîtrisés du même chapitre, à partir de l'étape conseillée.
    const order = chapter.exercises.map((e) => e.id);
    const from = order.indexOf(ex.id);
    const ordered = [...order.slice(Math.max(0, from)), ...order.slice(0, Math.max(0, from))];
    const ids = ordered.filter((id) => !progress.get(id)?.mastered).slice(0, 3);
    openRunner({
      title: chapter.title,
      exerciseIds: ids.length > 0 ? ids : [ex.id],
      mode: "practice",
    });
  };

  const startReviews = () => {
    const queue = reviewQueue(reviews, now).filter((id) => exerciseMap[id]).slice(0, 10);
    if (queue.length === 0) {
      navigate({ name: "reviews" });
      return;
    }
    openRunner({ title: "Révisions du jour", exerciseIds: queue, mode: "review" });
  };

  const chapterOfNext = nextStep ? exerciseChapter[nextStep.exercise.id] : null;
  const levelOfNext = nextStep ? levelMap[nextStep.exercise.levelId] : null;
  const recent = useMemo(() => [...attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5), [attempts]);

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.035 * i } },
        };

  const firstName = profile?.name ?? "";
  const hour = now.getHours();
  const greeting = hour < 6 ? "Bonne nuit" : hour < 12 ? "Bonjour" : hour < 18 ? "Bon après-midi" : "Bonsoir";
  const dateLabel = now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

  return (
    <Screen>
      {/* En-tête */}
      <motion.header {...enter(0)} className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow mb-2 text-terra">{dateLabel}</div>
          <h1 className="font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[42px]">
            {greeting}, {firstName}.
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">
            {todayAttempts.length > 0
              ? `Aujourd'hui : ${todayAttempts.length} exercice${todayAttempts.length > 1 ? "s" : ""} travaillé${todayAttempts.length > 1 ? "s" : ""}, ${todayCorrect} réussi${todayCorrect > 1 ? "s" : ""}. Continue sur ta lancée.`
              : "Un chapitre, quelques exercices, et la journée est bonne. Par où veux-tu commencer ?"}
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate({ name: "stats" })}>
          <BarChart3 size={16} />
          Voir mes statistiques
        </Button>
      </motion.header>

      {/* Examen en cours */}
      {running ? (
        <motion.div {...enter(1)} className="mb-5">
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-ochre/30 bg-ochre-soft px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ochre-solid text-cream">
              <Timer size={19} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="eyebrow text-ochre-ink">Copie en cours</div>
              <p className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-ink">
                {examMap[running.examId].title}
              </p>
              <p className="text-[13px] text-ink-2">
                {examProgressLabel(examMap[running.examId], running.currentIndex)} · le chronomètre tourne toujours.
              </p>
            </div>
            <Button variant="primary" onClick={() => navigate({ name: "exam", examId: running.examId })}>
              Reprendre l'épreuve
              <ArrowRight size={16} />
            </Button>
          </div>
        </motion.div>
      ) : null}

      {/* Carte principale : séance du jour */}
      <motion.section
        {...enter(1)}
        aria-labelledby="today-session-title"
        className="sidebar-paper relative overflow-hidden rounded-[26px] border border-forest p-6 text-cream shadow-[0_24px_50px_-28px_rgba(20,59,46,0.8)] sm:p-8"
      >
        <div className="pointer-events-none absolute -right-6 -top-16 font-display text-[240px] font-bold leading-none text-cream/[0.05] select-none" aria-hidden="true">
          Υ
        </div>
        <div className="relative grid gap-7 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div>
            <div className="eyebrow flex items-center gap-2 text-gold">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              Ta séance du jour
            </div>
            {nextStep ? (
              <>
                <h2 id="today-session-title" className="mt-3 max-w-[540px] font-display text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-[34px]">
                  {nextStep.exercise.title}
                </h2>
                <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-cream/70">{nextStep.reason}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {levelOfNext ? (
                    <span className="rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                      {levelOfNext.shortName}
                    </span>
                  ) : null}
                  {chapterOfNext ? (
                    <span className="rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                      {chapterOfNext.title}
                    </span>
                  ) : null}
                  <span className="rounded-full border border-cream/15 bg-cream/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-cream/85">
                    {EXERCISE_TYPE_LABEL[nextStep.exercise.type]} · {DIFFICULTY_LABEL[nextStep.exercise.difficulty]}
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    size="lg"
                    onClick={startNext}
                    className="!border-cream !bg-cream !text-forest !shadow-[0_2px_0_rgba(0,0,0,0.25)] hover:!bg-cream-2 hover:!border-cream-2"
                  >
                    <CirclePlay size={18} />
                    {nextStep.mode === "review" ? "Réviser maintenant" : "S'entraîner"}
                  </Button>
                  {chapterOfNext ? (
                    <Button
                      size="lg"
                      variant="ghost"
                      onClick={() => navigate({ name: "chapter", chapterId: chapterOfNext.id, tab: "cours" })}
                      className="!border-cream/20 !text-cream/85 hover:!bg-cream/10 hover:!text-cream"
                    >
                      <BookOpenText size={17} />
                      Revoir le cours
                    </Button>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <h2 id="today-session-title" className="mt-3 max-w-[540px] font-display text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-[34px]">
                  Tous les exercices sont maîtrisés. Bravo !
                </h2>
                <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-cream/70">
                  Place aux examens blancs pour te mettre en conditions réelles, ou reprends un chapitre pour consolider.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    onClick={() => navigate({ name: "exams" })}
                    className="!border-cream !bg-cream !text-forest !shadow-[0_2px_0_rgba(0,0,0,0.25)] hover:!bg-cream-2 hover:!border-cream-2"
                  >
                    <Timer size={18} />
                    Passer un DS blanc
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Carnet du jour */}
          <div className="rounded-[20px] border border-cream/12 bg-cream/[0.07] p-5 backdrop-blur-[1px]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-cream/70">
                Ton carnet aujourd'hui
              </span>
              <CalendarClock size={16} className="text-cream/65" />
            </div>
            <dl className="mt-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3 border-b border-cream/10 pb-2.5">
                <dt className="text-[13.5px] text-cream/70">Exercices travaillés</dt>
                <dd className="font-display text-[22px] font-semibold leading-none text-cream">{todayAttempts.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-cream/10 pb-2.5">
                <dt className="text-[13.5px] text-cream/70">Temps de travail</dt>
                <dd className="font-display text-[22px] font-semibold leading-none text-cream">{formatMinutes(timeToday)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[13.5px] text-cream/70">Révisions dues</dt>
                <dd className="font-display text-[22px] font-semibold leading-none text-gold">{due.length}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-cream/12 border-dashed px-3 py-2 text-[12.5px] text-cream/65">
              <RefreshCw size={14} className="shrink-0 text-gold" />
              {due.length > 0 ? (
                <span>
                  {due.length} exercice{due.length > 1 ? "s" : ""} à revoir —{" "}
                  <button type="button" onClick={startReviews} className="font-semibold text-cream underline decoration-gold underline-offset-2 hover:text-cream-2">
                    lancer la révision
                  </button>
                </span>
              ) : (
                <span>Rien à réviser pour l'instant. Les révisions arrivent au bon moment.</span>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Tuiles de statistiques */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Exercices maîtrisés",
            value: `${stats.exercisesMastered}`,
            hint: `sur ${allExercises.length} exercices du parcours`,
            icon: <Target size={15} />,
            tone: "pine" as const,
          },
          {
            label: "Précision",
            value: stats.attempts > 0 ? `${stats.accuracy} %` : "—",
            hint: stats.attempts > 0 ? `${stats.correct} bonnes réponses sur ${stats.attempts} tentatives` : "Commence un exercice pour la calculer",
            icon: <TrendingUp size={15} />,
            tone: "terra" as const,
          },
          {
            label: "Série de travail",
            value: `${streak} j`,
            hint: streak > 0 ? "jours consécutifs avec au moins un exercice" : "Travaille aujourd'hui pour lancer la série",
            icon: <Flame size={15} />,
            tone: "ochre" as const,
          },
          {
            label: "Temps cumulé",
            value: formatMinutes(stats.timeSec),
            hint: `${stats.attempts} tentative${stats.attempts > 1 ? "s" : ""} enregistrée${stats.attempts > 1 ? "s" : ""}`,
            icon: <Timer size={15} />,
            tone: "blue" as const,
          },
        ].map((tile, i) => (
          <motion.div
            key={tile.label}
            {...enter(2 + i)}
            className="note-card flex flex-col gap-2 px-4 py-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{tile.label}</span>
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                  tile.tone === "pine" && "bg-pine-soft text-pine",
                  tile.tone === "terra" && "bg-terra-soft text-terra",
                  tile.tone === "ochre" && "bg-ochre-soft text-ochre-ink",
                  tile.tone === "blue" && "bg-inkblue-soft text-inkblue",
                )}
              >
                {tile.icon}
              </span>
            </div>
            <div className="font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">{tile.value}</div>
            <div className="text-[12.5px] leading-snug text-muted">{tile.hint}</div>
          </motion.div>
        ))}
      </div>

      {/* Parcours + activité */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <motion.section {...enter(5)} aria-labelledby="today-levels-title">
          <SectionHeading
            eyebrow="Parcours"
            title="Où en es-tu ?"
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate({ name: "levels" })}>
                Tout le parcours
                <ArrowRight size={14} />
              </Button>
            }
          />
          <div className="flex flex-col gap-2.5">
            {levels.map((level) => {
              const s = levelStats(level, progress);
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => navigate({ name: "level", levelId: level.id })}
                  className="note-card tap group flex w-full items-center gap-4 px-4 py-3.5 text-left transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-rule-strong hover:shadow-[var(--shadow-lift)]"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-[14px] font-bold text-cream"
                    style={{ backgroundColor: `var(--accent-tile-${level.id})` }}
                  >
                    {level.shortName.replace(" spé", "").slice(0, 4)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <span className="font-display text-[17px] font-semibold leading-snug text-ink">{level.name}</span>
                      <span className="font-mono text-[11.5px] font-semibold text-muted">
                        {s.mastered}/{s.total} · {s.percent} %
                      </span>
                    </span>
                    <ProgressBar value={s.mastered} max={Math.max(1, s.total)} label={`Progression ${level.name}`} className="mt-2" />
                    <span className="mt-1.5 block text-[12.5px] text-muted">
                      {s.chaptersStarted === 0
                        ? `${s.chapterCount} chapitres · pas encore commencé`
                        : `${s.chaptersStarted} chapitre${s.chaptersStarted > 1 ? "s" : ""} commencé${s.chaptersStarted > 1 ? "s" : ""} · ${s.attempted} exercice${s.attempted > 1 ? "s" : ""} travaillé${s.attempted > 1 ? "s" : ""}`}
                    </span>
                  </span>
                  <ArrowRight size={17} className="shrink-0 text-muted transition-colors duration-150 group-hover:text-pine" />
                </button>
              );
            })}
          </div>
        </motion.section>

        <motion.section {...enter(6)} aria-labelledby="today-activity-title">
          <SectionHeading eyebrow="Régularité" title="14 derniers jours" />
          <div className="note-card px-5 pb-5 pt-5">
            <div className="flex items-end justify-between gap-1.5" role="img" aria-label="Activité des 14 derniers jours">
              {activity.map((day) => {
                const ratio = Math.min(1, day.count / 4);
                const height = day.count === 0 ? 5 : 8 + ratio * 38;
                return (
                  <div key={day.key} className="flex flex-1 flex-col items-center gap-1.5" title={`${day.dayNumber} : ${day.count} exercice${day.count > 1 ? "s" : ""}`}>
                    <div className="flex h-[46px] w-full items-end justify-center">
                      <span
                        className={cn(
                          "block w-full max-w-[18px] rounded-md transition-colors duration-150",
                          day.count === 0 ? "bg-rule" : day.isToday ? "bg-terra" : "bg-pine-mid",
                        )}
                        style={{ height }}
                      />
                    </div>
                    <span
                      className={cn(
                        "font-mono text-[10px] font-semibold uppercase",
                        day.isToday ? "text-terra" : "text-muted",
                      )}
                    >
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3.5 text-[12.5px] text-muted">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={14} className="text-pine" />
                {streak > 0 ? `Série en cours : ${streak} jour${streak > 1 ? "s" : ""}` : "Pas encore de série"}
              </span>
              <span className="font-mono text-[11px]">{stats.exercisesSeen} exercice{stats.exercisesSeen > 1 ? "s" : ""} découvert{stats.exercisesSeen > 1 ? "s" : ""}</span>
            </div>
          </div>

          <div className="note-card mt-4 px-5 py-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="eyebrow text-pine">Prochaines révisions</span>
              <button
                type="button"
                onClick={() => navigate({ name: "reviews" })}
                className="text-[12.5px] font-semibold text-pine hover:text-pine-deep"
              >
                Tout voir
              </button>
            </div>
            {upcoming.length === 0 ? (
              <p className="text-[13px] leading-relaxed text-muted">
                {reviews.length === 0
                  ? "Les exercices que tu réussis reviennent automatiquement à J+3, puis J+7, J+14, J+30 et J+60."
                  : "Tout est à jour. Les prochaines révisions apparaîtront ici."}
              </p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {upcoming.slice(0, 4).map((r) => {
                  const ex = exerciseMap[r.exerciseId];
                  if (!ex) return null;
                  return (
                    <li key={r.exerciseId} className="flex items-center justify-between gap-3 text-[13.5px]">
                      <span className="min-w-0 truncate font-medium text-ink">{ex.title}</span>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-muted">{formatRelativeDay(r.dueAt, now)}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </motion.section>
      </div>

      {/* Dernières tentatives */}
      {recent.length > 0 ? (
        <motion.section {...enter(7)} className="mt-8" aria-labelledby="today-recent-title">
          <SectionHeading eyebrow="Journal" title="Derniers travaux" />
          <div className="note-card divide-y divide-rule overflow-hidden">
            {recent.map((a) => {
              const ex = exerciseMap[a.exerciseId];
              const ch = exerciseChapter[a.exerciseId];
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => ch && navigate({ name: "chapter", chapterId: ch.id, tab: "exercices" })}
                  className="tap flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-white/70"
                >
                  <Badge tone={a.correct ? "good" : "bad"}>{a.correct ? "Réussi" : "À revoir"}</Badge>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold text-ink">{ex?.title ?? a.exerciseId}</span>
                    <span className="block truncate text-[12.5px] text-muted">
                      {ch ? `${ch.title} · ` : ""}
                      {a.mode === "review" ? "Révision" : "Entraînement"} · {formatClock(a.durationSec)}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-muted">
                    {new Date(a.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.section>
      ) : (
        <motion.section {...enter(7)} className="mt-8">
          <div className="note-card flex flex-wrap items-center gap-4 px-5 py-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pine-soft text-pine">
              <BookOpenText size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[18px] font-semibold leading-snug text-ink">Ton carnet est prêt à être rempli.</p>
              <p className="text-[13.5px] text-muted">
                Commence par un exercice d'application : chaque réponse alimente ta progression et ton calendrier de révisions.
              </p>
            </div>
            <Button variant="primary" onClick={startNext} disabled={!nextStep}>
              Commencer maintenant
              <ArrowRight size={16} />
            </Button>
          </div>
        </motion.section>
      )}
    </Screen>
  );
}
