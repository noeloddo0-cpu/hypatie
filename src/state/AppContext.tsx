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
  Favorite,
  Note,
  NoteTargetType,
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
  | { name: "chapter"; chapterId: string; tab?: ChapterTab; focus?: string }
  | { name: "exams" }
  | { name: "exam"; examId: string }
  | { name: "bookmarks" }
  | { name: "mistakes" }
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

/** Cible d'un favori ou d'une note : exercice, méthode ou section (cours, formulaire…). */
export interface FavoriteInput {
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
}

export interface NoteInput extends FavoriteInput {
  text: string;
}

// ---------------------------------------------------------------------------
// Contextes séparés : un message transitoire ou l'ouverture du runner ne doit
// pas re-rendre les écrans lourds (cours, cahier, explorateur…). Chaque contexte
// a une valeur mémoïsée et ne notifie que les composants qui le consomment.
// ---------------------------------------------------------------------------

interface StatusValue {
  ready: boolean;
  bootError: string | null;
  profile: Profile | null;
}

interface DataValue {
  attempts: Attempt[];
  reviews: ReviewItem[];
  progress: Map<string, ExerciseProgress>;
}

interface SessionsValue {
  sessions: ExamSession[];
}

/** Favoris et notes personnelles (carnet). Contexte séparé : étoiler un élément ne re-rend pas les écrans lourds. */
interface PersonalValue {
  favorites: Favorite[];
  notes: Note[];
}

interface SettingsValue {
  settings: Record<string, string>;
  tempo: number;
  reducedMotion: "user" | "always";
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
}

/**
 * Actions stables (référence constante d'un rendu à l'autre) : les consommer ne
 * déclenche aucun re-rendu quand l'état change (message, runner, données…).
 */
interface ActionsValue {
  createProfile: (name: string) => Promise<void>;
  setSetting: (key: string, value: string) => Promise<void>;
  recordAttempt: (input: AttemptInput) => Promise<AttemptBundle>;
  submitExamSession: (session: ExamSession) => Promise<void>;
  removeExamSession: (id: string) => Promise<void>;
  /** Ajoute ou retire un favori ; renvoie `true` si l'élément est désormais étoilé. */
  toggleFavorite: (input: FavoriteInput) => Promise<boolean>;
  /** Enregistre (ou remplace) la note d'une cible ; renvoie `true` en cas de succès. */
  saveNote: (input: NoteInput) => Promise<boolean>;
  /** Supprime la note d'une cible ; renvoie `true` en cas de succès. */
  deleteNote: (targetType: NoteTargetType, targetId: string) => Promise<boolean>;
  resetProgress: () => Promise<void>;
  resetAll: () => Promise<void>;
  importBackup: (payload: BackupPayload) => Promise<void>;
  openRunner: (request: Omit<RunnerRequest, "id">) => void;
  closeRunner: () => void;
  notify: (text: string, tone?: Notice["tone"]) => void;
  dismissNotice: () => void;
}

interface NavValue {
  route: Route;
  navigate: (route: Route) => void;
  goBack: () => void;
  canGoBack: boolean;
}

/** État du runner uniquement (l'ouverture/fermeture passe par `useActions`). */
interface RunnerValue {
  runner: RunnerRequest | null;
}

/** Message transitoire uniquement (émission/fermeture via `useActions`). */
interface NoticeValue {
  notice: Notice | null;
}

const StatusContext = createContext<StatusValue | undefined>(undefined);
const DataContext = createContext<DataValue | undefined>(undefined);
const SessionsContext = createContext<SessionsValue | undefined>(undefined);
const PersonalContext = createContext<PersonalValue | undefined>(undefined);
const SettingsContext = createContext<SettingsValue | undefined>(undefined);
const ActionsContext = createContext<ActionsValue | undefined>(undefined);
const NavContext = createContext<NavValue | undefined>(undefined);
const RunnerContext = createContext<RunnerValue | undefined>(undefined);
const NoticeContext = createContext<NoticeValue | undefined>(undefined);

function parseTempo(raw: string | undefined): number {
  const value = Number(raw ?? "1");
  if (!Number.isFinite(value)) return 1;
  return Math.min(1.6, Math.max(0.6, value));
}

function useRequired<T>(context: React.Context<T | undefined>, hook: string): T {
  const value = useContext(context);
  if (!value) throw new Error(`${hook} doit être utilisé dans <AppProvider>.`);
  return value;
}

/**
 * Lecture initiale de la base locale lancée dès l'évaluation du module : elle
 * se déroule pendant le téléchargement et l'analyse des données JSON, au lieu
 * d'attendre le premier rendu de `<AppProvider>`.
 */
const initialBootstrap: Promise<api.Bootstrap> = api.bootstrap();
// Évite un rejet non géré avant que l'effet de `<AppProvider>` s'y abonne.
initialBootstrap.catch(() => undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [bootError, setBootError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [sessions, setSessions] = useState<ExamSession[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  // Références synchrones : les actions de favori/note restent stables (pas de
  // re-rendu des écrans abonnés à `useActions`) tout en lisant l'état courant.
  const favoritesRef = useRef<Favorite[]>([]);
  const notesRef = useRef<Note[]>([]);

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
    favoritesRef.current = b.favorites ?? [];
    setFavorites(favoritesRef.current);
    notesRef.current = b.notes ?? [];
    setNotes(notesRef.current);
    setSettings(b.settings);
  }, []);

  useEffect(() => {
    let cancelled = false;
    initialBootstrap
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

  const setSetting = useCallback(
    async (key: string, value: string) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      try {
        await api.saveSetting(key, value);
      } catch (error) {
        notify(
          `Le réglage n'a pas pu être enregistré : ${error instanceof Error ? error.message : String(error)}`,
          "error",
        );
      }
    },
    [notify],
  );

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

  const toggleFavorite = useCallback(
    async (input: FavoriteInput) => {
      const existing = favoritesRef.current.find(
        (f) => f.targetType === input.targetType && f.targetId === input.targetId,
      );
      try {
        if (existing) {
          await api.deleteFavorite(input.targetType, input.targetId);
          const next = favoritesRef.current.filter(
            (f) => !(f.targetType === input.targetType && f.targetId === input.targetId),
          );
          favoritesRef.current = next;
          setFavorites(next);
          notify("Retiré des favoris.", "info");
          return false;
        }
        const favorite: Favorite = {
          targetType: input.targetType,
          targetId: input.targetId,
          chapterId: input.chapterId,
          createdAt: new Date().toISOString(),
        };
        await api.saveFavorite(favorite);
        const next = [
          ...favoritesRef.current.filter(
            (f) => !(f.targetType === input.targetType && f.targetId === input.targetId),
          ),
          favorite,
        ];
        favoritesRef.current = next;
        setFavorites(next);
        notify("Ajouté aux favoris.", "success");
        return true;
      } catch (error) {
        notify(
          `Le favori n'a pas pu être enregistré : ${error instanceof Error ? error.message : String(error)}`,
          "error",
        );
        return Boolean(existing);
      }
    },
    [notify],
  );

  const saveNote = useCallback(
    async (input: NoteInput) => {
      try {
        const note: Note = {
          targetType: input.targetType,
          targetId: input.targetId,
          chapterId: input.chapterId,
          text: input.text.trim(),
          updatedAt: new Date().toISOString(),
        };
        await api.saveNote(note);
        const next = [
          ...notesRef.current.filter(
            (n) => !(n.targetType === note.targetType && n.targetId === note.targetId),
          ),
          note,
        ];
        notesRef.current = next;
        setNotes(next);
        notify("Note enregistrée.", "success");
        return true;
      } catch (error) {
        notify(
          `La note n'a pas pu être enregistrée : ${error instanceof Error ? error.message : String(error)}`,
          "error",
        );
        return false;
      }
    },
    [notify],
  );

  const deleteNote = useCallback(
    async (targetType: NoteTargetType, targetId: string) => {
      try {
        await api.deleteNote(targetType, targetId);
        const next = notesRef.current.filter(
          (n) => !(n.targetType === targetType && n.targetId === targetId),
        );
        notesRef.current = next;
        setNotes(next);
        notify("Note supprimée.", "info");
        return true;
      } catch (error) {
        notify(
          `La note n'a pas pu être supprimée : ${error instanceof Error ? error.message : String(error)}`,
          "error",
        );
        return false;
      }
    },
    [notify],
  );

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
    notify("Progression, favoris et notes réinitialisés. Les réglages et le profil sont conservés.", "success");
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
      bookmarks: "Favoris & notes",
      mistakes: "Carnet d'erreurs",
      reviews: "Révisions",
      stats: "Statistiques",
      library: "Bibliothèque",
      settings: "Réglages",
    };
    document.title = `${titles[route.name]} · Hypatie`;
  }, [route.name]);

  const statusValue = useMemo<StatusValue>(
    () => ({ ready, bootError, profile }),
    [ready, bootError, profile],
  );
  const dataValue = useMemo<DataValue>(
    () => ({ attempts, reviews, progress }),
    [attempts, reviews, progress],
  );
  const sessionsValue = useMemo<SessionsValue>(() => ({ sessions }), [sessions]);
  const personalValue = useMemo<PersonalValue>(() => ({ favorites, notes }), [favorites, notes]);
  const settingsValue = useMemo<SettingsValue>(
    () => ({ settings, tempo, reducedMotion, theme, resolvedTheme }),
    [settings, tempo, reducedMotion, theme, resolvedTheme],
  );
  const actionsValue = useMemo<ActionsValue>(
    () => ({
      createProfile,
      setSetting,
      recordAttempt,
      submitExamSession,
      removeExamSession,
      toggleFavorite,
      saveNote,
      deleteNote,
      resetProgress,
      resetAll,
      importBackup,
      openRunner,
      closeRunner,
      notify,
      dismissNotice,
    }),
    [
      createProfile,
      setSetting,
      recordAttempt,
      submitExamSession,
      removeExamSession,
      toggleFavorite,
      saveNote,
      deleteNote,
      resetProgress,
      resetAll,
      importBackup,
      openRunner,
      closeRunner,
      notify,
      dismissNotice,
    ],
  );
  const navValue = useMemo<NavValue>(
    () => ({ route, navigate, goBack, canGoBack: history.index > 0 }),
    [route, navigate, goBack, history.index],
  );
  const runnerValue = useMemo<RunnerValue>(() => ({ runner }), [runner]);
  const noticeValue = useMemo<NoticeValue>(() => ({ notice }), [notice]);

  return (
    <StatusContext.Provider value={statusValue}>
      <ActionsContext.Provider value={actionsValue}>
        <DataContext.Provider value={dataValue}>
          <SessionsContext.Provider value={sessionsValue}>
            <PersonalContext.Provider value={personalValue}>
              <SettingsContext.Provider value={settingsValue}>
                <NavContext.Provider value={navValue}>
                  <RunnerContext.Provider value={runnerValue}>
                    <NoticeContext.Provider value={noticeValue}>{children}</NoticeContext.Provider>
                  </RunnerContext.Provider>
                </NavContext.Provider>
              </SettingsContext.Provider>
            </PersonalContext.Provider>
          </SessionsContext.Provider>
        </DataContext.Provider>
      </ActionsContext.Provider>
    </StatusContext.Provider>
  );
}

export function useAppStatus(): StatusValue {
  return useRequired(StatusContext, "useAppStatus");
}

export function useAppData(): DataValue {
  return useRequired(DataContext, "useAppData");
}

export function useSessions(): SessionsValue {
  return useRequired(SessionsContext, "useSessions");
}

export function usePersonal(): PersonalValue {
  return useRequired(PersonalContext, "usePersonal");
}

export function useSettings(): SettingsValue {
  return useRequired(SettingsContext, "useSettings");
}

export function useActions(): ActionsValue {
  return useRequired(ActionsContext, "useActions");
}

export function useNav(): NavValue {
  return useRequired(NavContext, "useNav");
}

export function useRunner(): RunnerValue {
  return useRequired(RunnerContext, "useRunner");
}

export function useNotice(): NoticeValue {
  return useRequired(NoticeContext, "useNotice");
}
