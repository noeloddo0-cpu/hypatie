import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as api from "../lib/api";
import type {
  Attempt,
  AttemptBundle,
  AttemptInput,
  BackupPayload,
  ExamSession,
  Profile,
  ReviewItem,
} from "../lib/api";
import { progressMap, type ExerciseProgress } from "../lib/stats";
import type { LevelId } from "../data/types";

export type ChapterTab = "cours" | "methodes" | "exercices" | "cahier" | "ds";

export type Route =
  | { name: "today" }
  | { name: "explorer" }
  | { name: "levels" }
  | { name: "level"; levelId: LevelId }
  | { name: "chapter"; chapterId: string; tab?: ChapterTab }
  | { name: "exams" }
  | { name: "exam"; examId: string }
  | { name: "reviews" }
  | { name: "stats" }
  | { name: "library" }
  | { name: "settings" };

export type RunnerMode = "practice" | "review";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

/** Cache local du thème, lu par le script de index.html avant le premier rendu (évite tout flash). */
export const THEME_CACHE_KEY = "hypatie.theme";

export function parseTheme(raw: string | undefined): ThemePreference {
  return raw === "light" || raw === "dark" || raw === "system" ? raw : "system";
}

export interface RunnerRequest {
  /** Identifiant de session d'entraînement (permet de réinitialiser le runner à chaque ouverture). */
  id: number;
  title: string;
  subtitle?: string;
  exerciseIds: string[];
  mode: RunnerMode;
}

export interface Notice {
  id: number;
  text: string;
  tone: "info" | "success" | "error";
}

interface AppContextValue {
  ready: boolean;
  bootError: string | null;
  profile: Profile | null;

  attempts: Attempt[];
  sessions: ExamSession[];
  reviews: ReviewItem[];
  settings: Record<string, string>;
  progress: Map<string, ExerciseProgress>;

  tempo: number;
  reducedMotion: "user" | "always";
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;

  createProfile: (name: string) => Promise<void>;

  setSetting: (key: string, value: string) => Promise<void>;
  recordAttempt: (input: AttemptInput) => Promise<AttemptBundle>;
  submitExamSession: (session: ExamSession) => Promise<void>;
  removeExamSession: (id: string) => Promise<void>;
  resetProgress: () => Promise<void>;
  resetAll: () => Promise<void>;
  importBackup: (payload: BackupPayload) => Promise<void>;

  route: Route;
  navigate: (route: Route) => void;
  goBack: () => void;
  canGoBack: boolean;

  runner: RunnerRequest | null;
  openRunner: (request: Omit<RunnerRequest, "id">) => void;
  closeRunner: () => void;

  notice: Notice | null;
  notify: (text: string, tone?: Notice["tone"]) => void;
  dismissNotice: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function parseTempo(raw: string | undefined): number {
  const value = Number(raw ?? "1");
  if (!Number.isFinite(value)) return 1;
  return Math.min(1.6, Math.max(0.6, value));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [bootError, setBootError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [sessions, setSessions] = useState<ExamSession[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});

  const [history, setHistory] = useState<{ stack: Route[]; index: number }>({
    stack: [{ name: "today" }],
    index: 0,
  });
  const [runner, setRunner] = useState<RunnerRequest | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const applyBootstrap = useCallback((b: api.Bootstrap) => {
    setProfile(b.profile);
    setAttempts(b.attempts);
    setSessions(b.sessions);
    setReviews(b.reviews);
    setSettings(b.settings);
  }, []);

  useEffect(() => {
    let cancelled = false;
    api
      .bootstrap()
      .then((b) => {
        if (cancelled) return;
        applyBootstrap(b);
        setReady(true);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setBootError(error instanceof Error ? error.message : String(error));
        setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [applyBootstrap]);

  const notify = useCallback((text: string, tone: Notice["tone"] = "info") => {
    setNotice({ id: Date.now(), text, tone });
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  // Disparition automatique des messages (le minuteur ne dépend pas du mouvement).
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const progress = useMemo(() => progressMap(attempts), [attempts]);

  const tempo = useMemo(() => parseTempo(settings["tempo"]), [settings]);
  const reducedMotion: "user" | "always" = settings["reducedMotion"] === "always" ? "always" : "user";
  const theme = useMemo(() => parseTheme(settings["theme"]), [settings]);

  // Préférence système (mode « Système ») : suivie en direct si l'utilisateur en change.
  const [systemDark, setSystemDark] = useState<boolean>(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches === true,
  );
  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  const resolvedTheme: ResolvedTheme = theme === "system" ? (systemDark ? "dark" : "light") : theme;

  // Applique le thème sur <html> une fois le bootstrap terminé (avant, le script de
  // index.html a déjà posé la classe d'après le cache local : aucun flash).
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.classList.toggle("dark", resolvedTheme === "dark");
    root.dataset.theme = resolvedTheme;
    root.style.colorScheme = resolvedTheme;
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", resolvedTheme);
    try {
      localStorage.setItem(THEME_CACHE_KEY, theme);
    } catch {
      // Cache indisponible (stockage désactivé) : le thème reste appliqué pour la session.
    }
  }, [ready, resolvedTheme, theme]);

  const createProfile = useCallback(
    async (name: string) => {
      const b = await api.createProfile(name);
      applyBootstrap(b);
      setHistory({ stack: [{ name: "today" }], index: 0 });
    },
    [applyBootstrap],
  );

  const setSetting = useCallback(async (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    try {
      await api.saveSetting(key, value);
    } catch (error) {
      notify(
        `Le réglage n'a pas pu être enregistré : ${error instanceof Error ? error.message : String(error)}`,
        "error",
      );
    }
  }, [notify]);

  const recordAttempt = useCallback(async (input: AttemptInput) => {
    const bundle = await api.recordAttempt(input);
    setAttempts((prev) => [...prev, bundle.attempt]);
    setReviews((prev) => {
      const others = prev.filter((r) => r.exerciseId !== bundle.review.exerciseId);
      return [...others, bundle.review].sort((a, b) => a.dueAt.localeCompare(b.dueAt));
    });
    return bundle;
  }, []);

  const submitExamSession = useCallback(async (session: ExamSession) => {
    await api.saveExamSession(session);
    setSessions((prev) => {
      const others = prev.filter((s) => s.id !== session.id);
      return [session, ...others].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
    });
  }, []);

  const removeExamSession = useCallback(async (id: string) => {
    await api.deleteExamSession(id);
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const navigate = useCallback((next: Route) => {
    setHistory((prev) => {
      const current = prev.stack[prev.index];
      if (current && JSON.stringify(current) === JSON.stringify(next)) return prev;
      const stack = [...prev.stack.slice(0, prev.index + 1), next].slice(-40);
      return { stack, index: stack.length - 1 };
    });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev));
  }, []);

  const resetProgress = useCallback(async () => {
    const b = await api.resetProgress();
    applyBootstrap(b);
    setRunner(null);
    notify("Progression réinitialisée. Les réglages et le profil sont conservés.", "success");
  }, [applyBootstrap, notify]);

  const resetAll = useCallback(async () => {
    const b = await api.resetAll();
    applyBootstrap(b);
    setRunner(null);
    setHistory({ stack: [{ name: "today" }], index: 0 });
    notify("Toutes les données locales ont été effacées.", "success");
  }, [applyBootstrap, notify]);

  const importBackup = useCallback(
    async (payload: BackupPayload) => {
      const b = await api.importBackup(payload);
      applyBootstrap(b);
      notify("Sauvegarde importée. Bon retour sur ton carnet !", "success");
    },
    [applyBootstrap, notify],
  );

  const runnerCounter = useRef(0);

  const openRunner = useCallback((request: Omit<RunnerRequest, "id">) => {
    if (request.exerciseIds.length === 0) return;
    runnerCounter.current += 1;
    setRunner({ ...request, id: runnerCounter.current });
  }, []);

  const closeRunner = useCallback(() => setRunner(null), []);

  const route = history.stack[history.index] ?? { name: "today" as const };

  // Raccourci clavier : Échap pour quitter un runner est géré par Radix Dialog.
  // Ici, on configure le titre de la fenêtre selon la route.
  useEffect(() => {
    const titles: Record<Route["name"], string> = {
      today: "Aujourd'hui",
      explorer: "Explorer",
      levels: "Parcours",
      level: "Parcours",
      chapter: "Chapitre",
      exams: "Examens blancs",
      exam: "Examen",
      reviews: "Révisions",
      stats: "Statistiques",
      library: "Bibliothèque",
      settings: "Réglages",
    };
    document.title = `${titles[route.name]} · Hypatie`;
  }, [route.name]);

  const value: AppContextValue = {
    ready,
    bootError,
    profile,
    attempts,
    sessions,
    reviews,
    settings,
    progress,
    tempo,
    reducedMotion,
    theme,
    resolvedTheme,
    createProfile,
    setSetting,
    recordAttempt,
    submitExamSession,
    removeExamSession,
    resetProgress,
    resetAll,
    importBackup,
    route,
    navigate,
    goBack,
    canGoBack: history.index > 0,
    runner,
    openRunner,
    closeRunner,
    notice,
    notify,
    dismissNotice,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp doit être utilisé dans <AppProvider>.");
  return ctx;
}
