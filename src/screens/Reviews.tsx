import { useMemo } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Hourglass,
  Play,
  RefreshCw,
  Repeat,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useAppData, useNav } from "../state/AppContext";
import { exerciseChapter, exerciseMap } from "../data";
import { dayKey, dayStreak, dueReviews, formatShortDate, reviewQueue, upcomingReviews } from "../lib/stats";
import type { ReviewItem } from "../lib/api";
import { Screen, ScreenHeader, StatTile } from "../components/layout";
import { Badge, Button, EmptyState, SectionHeading } from "../components/ui";
import { cn } from "../lib/utils";

const STEP_DAYS = [3, 7, 14, 30, 60];

export function Reviews() {
  const { reviews, attempts } = useAppData();
  const { openRunner } = useActions();
  const { navigate } = useNav();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const now = useMemo(() => new Date(), []);

  const due = useMemo(() => dueReviews(reviews, now), [reviews, now]);
  const upcoming = useMemo(() => upcomingReviews(reviews, now), [reviews, now]);
  const queue = useMemo(() => reviewQueue(reviews, now).filter((id) => exerciseMap[id]), [reviews, now]);
  const streak = useMemo(() => dayStreak(attempts, now), [attempts, now]);

  const weekEnd = now.getTime() + 7 * 86_400_000;
  const thisWeek = reviews.filter((r) => new Date(r.dueAt).getTime() <= weekEnd).length;

  const upcomingGroups = useMemo(() => {
    const groups: { key: string; items: ReviewItem[] }[] = [];
    for (const item of upcoming) {
      const key = dayKey(item.dueAt);
      const last = groups[groups.length - 1];
      if (last && last.key === key) last.items.push(item);
      else groups.push({ key, items: [item] });
    }
    return groups;
  }, [upcoming]);

  const startAll = () => {
    const ids = queue.slice(0, 12);
    if (ids.length === 0) return;
    openRunner({
      title: ids.length < queue.length ? `${ids.length} révisions du jour` : "Révisions du jour",
      exerciseIds: ids,
      mode: "review",
    });
  };

  const startOne = (exerciseId: string) => {
    openRunner({ title: "Révision ciblée", exerciseIds: [exerciseId], mode: "review" });
  };

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.04 * i } },
        };

  const totalReviewed = reviews.length;
  const masteredReviews = reviews.filter((r) => r.reps > 0).length;

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Mémoire"
        title="Révisions espacées"
        subtitle="Chaque exercice réussi revient au bon moment : d'abord vite, puis de plus en plus espacé. Un échec le ramène dès le lendemain. C'est le meilleur moyen de ne rien oublier sans relire tout le cours."
        actions={
          due.length > 0 ? (
            <Button variant="primary" size="lg" onClick={startAll}>
              <Play size={16} />
              Réviser maintenant
            </Button>
          ) : undefined
        }
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          icon={<Hourglass size={15} />}
          label="À réviser aujourd'hui"
          value={due.length}
          hint={due.length > 0 ? "dont les échecs en priorité" : "tout est à jour"}
          tone={due.length > 0 ? "terra" : "good"}
        />
        <StatTile
          icon={<CalendarClock size={15} />}
          label="D'ici 7 jours"
          value={thisWeek}
          hint="révisions qui arrivent à échéance"
          tone="blue"
        />
        <StatTile
          icon={<BrainCircuit size={15} />}
          label="Exercices en mémoire"
          value={totalReviewed}
          hint={masteredReviews > 0 ? `${masteredReviews} déjà révisé${masteredReviews > 1 ? "s" : ""} au moins une fois` : "réussis au moins une fois"}
          tone="pine"
        />
        <StatTile
          icon={<TrendingUp size={15} />}
          label="Série de travail"
          value={`${streak} j`}
          hint={streak > 0 ? "continue comme ça" : "travaille aujourd'hui pour la lancer"}
          tone="ochre"
        />
      </div>

      {/* Séance du jour */}
      <motion.section {...enter(0)} aria-labelledby="reviews-due-title">
        <SectionHeading
          eyebrow="Aujourd'hui"
          title={due.length > 0 ? `${due.length} exercice${due.length > 1 ? "s" : ""} à réviser` : "Ta séance de révision"}
          action={
            due.length > 12 ? (
              <span className="text-[12.5px] text-muted">La séance en propose 12 ; le reste suivra.</span>
            ) : undefined
          }
        />

        {due.length === 0 ? (
          <div className="note-card flex flex-col items-start gap-4 px-6 py-7 sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-good-soft text-good">
              <CheckCircle2 size={24} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[21px] font-semibold leading-snug text-ink">Tout est à jour pour aujourd'hui.</p>
              <p className="mt-1 max-w-[620px] text-[14px] leading-relaxed text-ink-2">
                {reviews.length === 0
                  ? "Réussis des exercices dans le parcours : dès la première bonne réponse, Hypatie programme leur retour à J+3, J+7, J+14, J+30 puis J+60."
                  : upcoming[0]
                    ? `Ta prochaine révision est prévue ${new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(upcoming[0].dueAt))}${upcoming[0].exerciseId && exerciseMap[upcoming[0].exerciseId] ? ` : « ${exerciseMap[upcoming[0].exerciseId].title} ».` : "."} Tu peux aussi avancer sur un nouveau chapitre en attendant.`
                    : "Programme une séance d'entraînement pour alimenter tes prochaines révisions."}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Button variant="primary" onClick={() => navigate({ name: "levels" })}>
                Continuer le parcours
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        ) : (
          <div className="note-card overflow-hidden">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-rule bg-forest px-5 py-4 text-cream sm:px-6">
              <div className="min-w-[200px] flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13.5px] font-semibold text-cream/85">
                    Séance proposée · {Math.min(queue.length, 12)} exercice{Math.min(queue.length, 12) > 1 ? "s" : ""}
                  </span>
                  <span className="font-mono text-[11.5px] font-semibold text-gold">
                    {due.length} dû{due.length > 1 ? "s" : ""}
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-snug text-cream/70">
                  Les échecs précédents passent en premier. Chaque bonne réponse repousse l'exercice à l'étape suivante.
                </p>
              </div>
              <Button
                onClick={startAll}
                className="!border-gold !bg-gold !text-forest !shadow-[0_2px_0_rgba(0,0,0,0.25)] hover:!border-gold-2 hover:!bg-gold-2"
              >
                <Play size={15} />
                Lancer la révision
              </Button>
            </div>

            <ul className="divide-y divide-rule">
              {due.map((item, i) => {
                const exercise = exerciseMap[item.exerciseId];
                if (!exercise) return null;
                const chapter = exerciseChapter[item.exerciseId];
                const lateDays = Math.max(0, Math.floor((now.getTime() - new Date(item.dueAt).getTime()) / 86_400_000));
                const failed = item.lastResult === false;
                return (
                  <motion.li
                    key={item.exerciseId}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(6px)" }}
                    animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.03 * i } }}
                    className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3.5 transition-colors duration-150 hover:bg-white/60 sm:px-6"
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        failed ? "bg-bad-soft text-bad" : "bg-pine-soft text-pine",
                      )}
                    >
                      {failed ? <XCircle size={18} /> : <RefreshCw size={16} />}
                    </span>
                    <div className="min-w-0 flex-1 basis-[240px]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="font-display text-[16.5px] font-semibold leading-snug text-ink">{exercise.title}</p>
                        {failed ? (
                          <Badge tone="bad">Échec précédent</Badge>
                        ) : (
                          <Badge tone="pine">Étape {Math.min(item.reps, STEP_DAYS.length)} / {STEP_DAYS.length}</Badge>
                        )}
                        {lateDays > 0 ? <Badge tone="ochre">en retard de {lateDays} j</Badge> : <Badge tone="neutral">aujourd'hui</Badge>}
                      </div>
                      <p className="mt-0.5 truncate text-[12.5px] text-muted">
                        {chapter ? `${chapter.title} · ` : ""}
                        intervalle de {item.intervalDays} j
                        {item.lapses > 0 ? ` · ${item.lapses} échec${item.lapses > 1 ? "s" : ""} avant` : ""}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => startOne(exercise.id)} className="shrink-0">
                      <Play size={13} />
                      Réviser
                    </Button>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        )}
      </motion.section>

      <div className="mt-9 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
        {/* À venir */}
        <motion.section {...enter(1)} aria-labelledby="reviews-upcoming-title">
          <SectionHeading eyebrow="Agenda" title="Prochaines révisions" />
          {upcomingGroups.length === 0 ? (
            <EmptyState icon={<CalendarClock size={22} />} title="Pas de révision programmée">
              Les exercices réussis apparaissent ici dès leur première programmation.
            </EmptyState>
          ) : (
            <div className="note-card divide-y divide-rule overflow-hidden">
              {upcomingGroups.slice(0, 8).map((group) => {
                const date = new Date(group.items[0].dueAt);
                const label = date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
                return (
                  <div key={group.key} className="px-5 py-4">
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold capitalize text-ink">
                        <CalendarClock size={14} className="text-terra" />
                        {label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-muted">
                        {group.items.length} exercice{group.items.length > 1 ? "s" : ""}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {group.items.slice(0, 5).map((item) => {
                        const exercise = exerciseMap[item.exerciseId];
                        if (!exercise) return null;
                        return (
                          <li key={item.exerciseId} className="flex items-center justify-between gap-3 text-[13.5px]">
                            <span className="min-w-0 truncate text-ink-2">{exercise.title}</span>
                            <span className="shrink-0 font-mono text-[11px] text-muted">J+{item.intervalDays}</span>
                          </li>
                        );
                      })}
                      {group.items.length > 5 ? (
                        <li className="text-[12.5px] text-muted">et {group.items.length - 5} autre{group.items.length - 5 > 1 ? "s" : ""}…</li>
                      ) : null}
                    </ul>
                  </div>
                );
              })}
              {upcomingGroups.length > 8 ? (
                <p className="px-5 py-3 text-[12.5px] text-muted">
                  … et encore {upcoming.length - upcomingGroups.slice(0, 8).reduce((sum, g) => sum + g.items.length, 0)} révision
                  {upcoming.length - upcomingGroups.slice(0, 8).reduce((sum, g) => sum + g.items.length, 0) > 1 ? "s" : ""} plus tard.
                </p>
              ) : null}
            </div>
          )}
        </motion.section>

        {/* Méthode */}
        <motion.aside {...enter(2)} className="flex flex-col gap-4">
          <section className="note-card px-5 py-5 sm:px-6">
            <div className="eyebrow mb-2 flex items-center gap-2 text-pine">
              <Repeat size={13} />
              Comment ça marche
            </div>
            <h2 className="font-display text-[21px] font-semibold leading-snug text-ink">La courbe de l'oubli, apprivoisée.</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">
              Une notion s'oublie vite si on ne la revoit pas. En révisant juste avant de l'oublier, on fixe l'information
              un peu plus longtemps à chaque fois. Chaque exercice réussi avance donc d'étape en étape :
            </p>
            <ol className="mt-4 flex flex-wrap items-center gap-1.5">
              {STEP_DAYS.map((days, i) => (
                <li key={days} className="flex items-center gap-1.5">
                  <span className="rounded-lg border border-pine/20 bg-pine-soft px-2.5 py-1 font-mono text-[11.5px] font-bold text-pine-deep">
                    J+{days}
                  </span>
                  {i < STEP_DAYS.length - 1 ? <ArrowRight size={12} className="text-muted" aria-hidden="true" /> : null}
                </li>
              ))}
            </ol>
            <ul className="mt-4 flex flex-col gap-2.5 border-t border-rule pt-4 text-[13px] leading-relaxed text-ink-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-good" />
                <span>
                  <strong className="font-semibold text-ink">Réussi du premier coup :</strong> l'exercice passe à l'étape suivante
                  et revient au bout de l'intervalle indiqué.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CircleAlert size={15} className="mt-0.5 shrink-0 text-bad" />
                <span>
                  <strong className="font-semibold text-ink">Manqué :</strong> il revient dès le lendemain (J+1) pour être retravaillé
                  tant qu'il n'est pas solide. C'est normal : se tromper fait partie de l'apprentissage.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3 size={15} className="mt-0.5 shrink-0 text-terra" />
                <span>
                  <strong className="font-semibold text-ink">Un peu de retard ?</strong> Pas de panique : les révisions restent dues
                  et s'affichent en priorité jusqu'à ce qu'elles soient faites.
                </span>
              </li>
            </ul>
          </section>

          <section className="note-card flex items-center gap-4 px-5 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-display text-[17px] font-semibold leading-snug text-ink">
                {due.length > 0 ? "Prêt pour la séance du jour ?" : "Envie d'avancer ?"}
              </p>
              <p className="text-[13px] text-muted">
                {due.length > 0
                  ? `${due.length} exercice${due.length > 1 ? "s" : ""} · environ ${Math.max(5, due.length * 2)} min`
                  : "Chaque nouvel exercice réussi enrichit tes révisions."}
              </p>
            </div>
            <Button
              variant={due.length > 0 ? "primary" : "secondary"}
              onClick={() => (due.length > 0 ? startAll() : navigate({ name: "levels" }))}
            >
              {due.length > 0 ? "Réviser" : "Parcours"}
              <ArrowRight size={15} />
            </Button>
          </section>

          {reviews.length > 0 ? (
            <p className="px-1 text-[12.5px] leading-relaxed text-muted">
              {reviews.length} exercice{reviews.length > 1 ? "s" : ""} suivi{reviews.length > 1 ? "s" : ""} en mémoire
              {due.length > 0 ? ` · dernière mise à jour le ${formatShortDate(now)}` : ""}. La progression de tes révisions
              est enregistrée avec ton carnet.
            </p>
          ) : null}
        </motion.aside>
      </div>
    </Screen>
  );
}
