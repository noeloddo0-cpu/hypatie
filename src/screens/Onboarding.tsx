import { useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { ArrowRight, BookOpenText, CircleAlert, RefreshCw, ShieldCheck, Timer } from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions } from "../state/AppContext";
import { LogoMark, Wordmark } from "../components/Logo";
import { Button } from "../components/ui";
import { allExercises, exams, levels } from "../data";

const chapterCount = levels.reduce((n, level) => n + level.chapters.length, 0);
const grandCount = exams.filter((e) => e.kind === "grand").length;
const FEATURES = [
  { icon: BookOpenText, title: "Tout le parcours", text: `${chapterCount} chapitres, ${allExercises.length} exercices corrigés et ${exams.length} sujets d'examen, dont ${grandCount} devoirs types LLG / Henry-IV, de la Seconde aux Maths expertes.` },
  { icon: Timer, title: "DS chronométrés", text: "Des copies blanches au format des grands lycées : 2 h sans calculatrice pour l'épreuve anticipée." },
  { icon: RefreshCw, title: "Mémoire de ce que tu as appris", text: "Révisions espacées, séries de travail et statistiques fines par chapitre." },
];

export function Onboarding() {
  const { createProfile } = useActions();

  return (
    <div className="flex h-full min-h-0 w-full bg-paper">
      {/* Panneau gauche — présentation */}
      <motion.aside
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="sidebar-paper relative hidden w-[46%] max-w-[660px] shrink-0 flex-col justify-between overflow-hidden px-12 py-11 text-cream lg:flex xl:px-16"
      >
        <div className="drag-none flex items-center gap-3.5">
          <LogoMark size={46} />
          <Wordmark />
        </div>

        <div className="relative">
          <span className="pointer-events-none absolute -right-10 -top-24 font-display text-[230px] font-bold leading-none text-cream/[0.045] select-none" aria-hidden="true">
            Υ
          </span>
          <p className="eyebrow text-gold">Mathématiques du lycée · 2026 – 2028</p>
          <h1 className="mt-4 max-w-[460px] font-display text-[44px] font-medium leading-[1.06] tracking-[-0.025em] text-cream xl:text-[50px]">
            Les maths se lisent une fois,{" "}
            <em className="font-light italic text-gold">se pratiquent</em> mille fois.
          </h1>
          <p className="mt-5 max-w-[430px] text-[15px] leading-relaxed text-cream/70">
            Hypatie réunit le cours, les méthodes, les exercices et les DS chronométrés du lycée dans un seul carnet —
            de la Seconde 2026 jusqu'aux Maths expertes.
          </p>

          <ul className="mt-9 flex max-w-[440px] flex-col gap-4">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.li
                  key={feature.title}
                  initial={{ opacity: 0, transform: "translateY(10px)" }}
                  animate={{ opacity: 1, transform: "translateY(0px)" }}
                  transition={{ duration: 0.45, delay: 0.18 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                  className="flex items-start gap-3.5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cream/12 bg-cream/[0.07] text-gold">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-semibold text-cream">{feature.title}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-cream/70">{feature.text}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-cream/65">
          <span>Compte local · hors ligne</span>
          <span>Version 1.0</span>
        </div>
      </motion.aside>

      {/* Panneau droit — formulaire */}
      <main className="paper-grid relative flex min-w-0 flex-1 items-center justify-center overflow-y-auto px-6 py-10">
        <div className="w-full max-w-[430px]">
          <div className="mb-8 flex items-center gap-3.5 lg:hidden">
            <LogoMark size={42} tone="pine" />
            <Wordmark dark />
          </div>

          <CreateForm onCreate={createProfile} />
        </div>
      </main>
    </div>
  );
}

function ErrorNote({ message }: { message: string | null }) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  return (
    <div aria-live="polite" className="min-h-[1px]">
      <AnimatePresence initial={false}>
        {message ? (
          <motion.p
            key={message}
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-6px)" }}
            animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }}
            exit={{ opacity: 0, transition: tokens.transition.dismiss }}
            className="mt-4 flex items-start gap-2 rounded-xl border border-bad/25 bg-bad-soft px-3.5 py-2.5 text-[13px] font-medium leading-snug text-bad"
            role="alert"
          >
            <CircleAlert size={15} className="mt-0.5 shrink-0" />
            <span>{message}</span>
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function CreateForm({ onCreate }: { onCreate: (name: string) => Promise<void> }) {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setError(null);
    if (!name.trim()) {
      setError("Indique ton prénom ou un pseudo.");
      nameRef.current?.focus();
      return;
    }
    setBusy(true);
    try {
      await onCreate(name.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setBusy(false);
    }
  };

  return (
    <motion.section
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(14px)" }}
      animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: tokens.spring.slide }}
      aria-labelledby="onboarding-title"
    >
      <div className="note-card relative overflow-hidden px-7 pb-7 pt-8 sm:px-8">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-pine via-pine-mid to-gold" aria-hidden="true" />
        <div className="eyebrow text-terra">Bienvenue</div>
        <h2 id="onboarding-title" className="mt-2 font-display text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink">
          Crée ton carnet de maths
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
          Un prénom pour personnaliser ton carnet. Tout reste sur cet ordinateur, sans mot de passe à retenir.
        </p>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-4" noValidate>
          <div>
            <label htmlFor="onboarding-name" className="mb-1.5 block text-[13px] font-semibold text-ink-2">
              Prénom ou pseudo
            </label>
            <input
              ref={nameRef}
              id="onboarding-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={40}
              autoComplete="given-name"
              autoFocus
              placeholder="ex. : Lina"
              className="field"
            />
          </div>

          <ErrorNote message={error} />

          <Button type="submit" size="lg" className="mt-1 w-full" disabled={busy}>
            {busy ? "Création du carnet…" : "Ouvrir mon carnet"}
            {!busy ? <ArrowRight size={17} /> : null}
          </Button>
        </form>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-rule bg-paper/70 px-4 py-3 text-[12.5px] leading-relaxed text-muted">
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-pine" />
          <span>
            Ton carnet, ta progression et tes réglages sont enregistrés dans une base SQLite locale sur cet ordinateur
            (ou dans ce navigateur en aperçu). Aucun compte en ligne, rien n'est envoyé sur Internet.
          </span>
        </div>
      </div>
      <p className="mt-5 text-center text-[12.5px] text-muted">
        Pas de compte en ligne, pas de publicité, pas de télémétrie.
      </p>
    </motion.section>
  );
}
