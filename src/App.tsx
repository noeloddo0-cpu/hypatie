import { useLayoutEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as TooltipPrimitive from "@animate-ui/react/primitives/radix-ui/tooltip";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import { CircleAlert, RefreshCw } from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { AppProvider, useAppStatus, useNav, useSettings, type Route } from "./state/AppContext";
import { Sidebar } from "./components/Sidebar";
import { NoticeHost } from "./components/Notice";
import { ExerciseRunner } from "./components/ExerciseRunner";
import { LogoMark, Wordmark } from "./components/Logo";
import { Button, Spinner } from "./components/ui";
import { Onboarding } from "./screens/Onboarding";
import { Today } from "./screens/Today";
import { Explorer } from "./screens/Explorer";
import { Levels, LevelDetail } from "./screens/Levels";
import { ChapterScreen } from "./screens/Chapter";
import { Exams } from "./screens/Exams";
import { ExamScreen } from "./screens/ExamRunner";
import { Reviews } from "./screens/Reviews";
import { Stats } from "./screens/Stats";
import { Library } from "./screens/Library";
import { Bookmarks } from "./screens/Bookmarks";
import { Mistakes } from "./screens/Mistakes";
import { Settings } from "./screens/Settings";
import { focusTab } from "./lib/personal";

export default function App() {
  return (
    <AppProvider>
      <ThemedApp />
    </AppProvider>
  );
}

/**
 * Lit le tempo et le réglage de mouvement réduit dans le contexte, puis les injecte
 * dans Animate UI : toutes les primitives et tous les tokens Motion en héritent.
 */
function ThemedApp() {
  const { tempo, reducedMotion } = useSettings();
  return (
    <AnimateUIProvider tempo={tempo} reducedMotion={reducedMotion}>
      <TooltipPrimitive.Provider delayDuration={280} skipDelayDuration={140}>
        <AppFrame />
      </TooltipPrimitive.Provider>
    </AnimateUIProvider>
  );
}

function BootScreen({ error }: { error: string | null }) {
  return (
    <div className="paper-grid flex h-full min-h-0 w-full items-center justify-center px-6">
      <div className="note-card w-full max-w-[440px] px-7 py-8 text-center">
        <div className="mb-6 flex items-center justify-center gap-3">
          <LogoMark size={44} tone="pine" />
          <Wordmark dark />
        </div>
        {error ? (
          <>
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-bad-soft text-bad">
              <CircleAlert size={21} />
            </div>
            <h1 className="font-display text-[25px] font-semibold leading-tight text-ink">
              Le carnet n'a pas pu s'ouvrir
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">
              La base locale n'a pas répondu. Tes données ne sont pas perdues : vérifie les droits d'accès au dossier de
              l'application, puis réessaie.
            </p>
            <p className="mt-3 rounded-xl border border-bad/20 bg-bad-soft/70 px-3.5 py-2.5 text-left font-mono text-[12px] leading-relaxed text-bad">
              {error}
            </p>
            <Button variant="primary" className="mt-5 w-full" onClick={() => window.location.reload()}>
              <RefreshCw size={15} />
              Réessayer
            </Button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center gap-2.5 text-[14px] font-semibold text-ink-2">
              <Spinner className="!h-5 !w-5" />
              Ouverture de ton carnet…
            </div>
            <p className="mt-2 text-[13px] text-muted">Chargement de ta progression et de tes réglages locaux.</p>
          </>
        )}
      </div>
    </div>
  );
}

function routeKey(route: Route): string {
  switch (route.name) {
    case "level":
      return `level:${route.levelId}`;
    case "chapter":
      return `chapter:${route.chapterId}:${route.tab ?? focusTab(route.focus) ?? "cours"}:${route.focus ?? ""}`;
    case "exam":
      return `exam:${route.examId}`;
    default:
      return route.name;
  }
}

function RouteView({ route }: { route: Route }) {
  // Le conteneur de défilement est remis en haut au moment où le nouvel écran
  // se monte (et non pendant la sortie de l'ancien, qui resterait visible en
  // sautant brusquement vers le haut).
  useLayoutEffect(() => {
    document.getElementById("contenu-principal")?.scrollTo({ top: 0, left: 0 });
  }, []);

  switch (route.name) {
    case "today":
      return <Today />;
    case "explorer":
      return <Explorer />;
    case "levels":
      return <Levels />;
    case "level":
      return <LevelDetail levelId={route.levelId} />;
    case "chapter":
      return (
        <ChapterScreen
          chapterId={route.chapterId}
          initialTab={route.tab ?? focusTab(route.focus) ?? undefined}
          initialFocus={route.focus}
        />
      );
    case "exams":
      return <Exams />;
    case "exam":
      return <ExamScreen examId={route.examId} />;
    case "bookmarks":
      return <Bookmarks />;
    case "mistakes":
      return <Mistakes />;
    case "reviews":
      return <Reviews />;
    case "stats":
      return <Stats />;
    case "library":
      return <Library />;
    case "settings":
      return <Settings />;
  }
}

function AppFrame() {
  const { ready, bootError, profile } = useAppStatus();
  const { route } = useNav();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const key = routeKey(route);

  if (!ready) return <BootScreen error={null} />;
  if (bootError) return <BootScreen error={bootError} />;
  if (!profile) return <Onboarding />;

  return (
    <div className="flex h-full min-h-0 w-full overflow-hidden bg-paper">
      <a
        href="#contenu-principal"
        className="sr-only z-[120] rounded-xl bg-pine-solid px-4 py-2 text-sm font-semibold text-cream shadow-[var(--shadow-lift)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>

      <Sidebar />

      <main id="contenu-principal" tabIndex={-1} className="paper-grid relative min-w-0 flex-1 overflow-y-auto outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={key}
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(10px)" }}
            animate={
              reduce
                ? { opacity: 1, transition: tokens.transition.fade }
                : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }
            }
            exit={
              reduce
                ? { opacity: 0, transition: tokens.transition.swap }
                : { opacity: 0, transform: "translateY(-6px)", transition: tokens.transition.swap }
            }
            className="min-h-full"
          >
            <RouteView route={route} />
          </motion.div>
        </AnimatePresence>
      </main>

      <ExerciseRunner />
      <NoticeHost />
    </div>
  );
}
