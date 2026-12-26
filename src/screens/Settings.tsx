import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as ToggleGroupPrimitive from "@animate-ui/react/primitives/radix-ui/toggle-group";
import * as SwitchPrimitive from "@animate-ui/react/primitives/radix-ui/switch";
import {
  Check,
  CircleAlert,
  CircleCheck,
  Copy,
  Download,
  Eye,
  EyeOff,
  HardDrive,
  Info,
  KeyRound,
  Lock,
  LockKeyhole,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Timer,
  Trash2,
  Upload,
  UserRound,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useApp } from "../state/AppContext";
import type { Attempt, BackupPayload, ExamSession, ReviewItem } from "../lib/api";
import { formatShortDate } from "../lib/stats";
import { Screen, ScreenHeader } from "../components/layout";
import { Badge, Button } from "../components/ui";
import { ConfirmDialog, Modal } from "../components/overlays";
import { cn, formatNumberFr } from "../lib/utils";

const TEMPO_OPTIONS = [
  { value: "0.7", label: "Vif", hint: "Transitions plus courtes" },
  { value: "1", label: "Naturel", hint: "Le réglage recommandé" },
  { value: "1.4", label: "Posé", hint: "Transitions plus amples" },
] as const;

function onlyDigits(value: string, max = 12): string {
  return value.replace(/\D/g, "").slice(0, max);
}

function todayStamp(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function nearestTempo(raw: string | undefined): string {
  const value = Number(raw ?? "1");
  if (!Number.isFinite(value)) return "1";
  let best: string = TEMPO_OPTIONS[1].value;
  let bestGap = Number.POSITIVE_INFINITY;
  for (const option of TEMPO_OPTIONS) {
    const gap = Math.abs(Number(option.value) - value);
    if (gap < bestGap) {
      bestGap = gap;
      best = option.value;
    }
  }
  return best;
}

// ---------------------------------------------------------------------------
// Validation d'une sauvegarde importée
// ---------------------------------------------------------------------------

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function invalid(detail: string): never {
  throw new Error(`Sauvegarde invalide : ${detail}`);
}

function readString(record: Record<string, unknown>, key: string, where: string): string {
  const value = record[key];
  if (typeof value !== "string") invalid(`${where} : le champ « ${key} » est manquant ou mal formé.`);
  return value;
}

function readNumber(record: Record<string, unknown>, key: string, where: string): number {
  const value = record[key];
  if (typeof value !== "number" || !Number.isFinite(value)) invalid(`${where} : le champ « ${key} » est manquant ou mal formé.`);
  return value;
}

function readBoolean(record: Record<string, unknown>, key: string, where: string): boolean {
  const value = record[key];
  if (typeof value !== "boolean") invalid(`${where} : le champ « ${key} » est manquant ou mal formé.`);
  return value;
}

function readNullableString(record: Record<string, unknown>, key: string, where: string): string | null {
  const value = record[key];
  if (value === null || value === undefined) return null;
  if (typeof value !== "string") invalid(`${where} : le champ « ${key} » est mal formé.`);
  return value;
}

function readNullableBoolean(record: Record<string, unknown>, key: string, where: string): boolean | null {
  const value = record[key];
  if (value === null || value === undefined) return null;
  if (typeof value !== "boolean") invalid(`${where} : le champ « ${key} » est mal formé.`);
  return value;
}

function parseBackup(text: string): { payload: BackupPayload; summary: string } {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Ce fichier n'est pas un JSON valide. Choisis une sauvegarde exportée par Hypatie.");
  }
  if (!isRecord(raw)) invalid("la sauvegarde doit être un objet JSON.");
  if (raw.format !== undefined && raw.format !== "hypatie-backup") {
    invalid("ce fichier ne ressemble pas à une sauvegarde Hypatie.");
  }
  if (!Array.isArray(raw.attempts) || !Array.isArray(raw.sessions) || !Array.isArray(raw.reviews)) {
    invalid("les listes de tentatives, de copies et de révisions sont manquantes.");
  }

  const attempts: Attempt[] = raw.attempts.map((item, i) => {
    const where = `tentative n° ${i + 1}`;
    if (!isRecord(item)) invalid(`${where} : format inattendu.`);
    return {
      id: readString(item, "id", where),
      exerciseId: readString(item, "exerciseId", where),
      chapterId: readString(item, "chapterId", where),
      levelId: readString(item, "levelId", where),
      mode: readString(item, "mode", where),
      correct: readBoolean(item, "correct", where),
      score: readNumber(item, "score", where),
      maxScore: readNumber(item, "maxScore", where),
      durationSec: readNumber(item, "durationSec", where),
      answer: readString(item, "answer", where),
      createdAt: readString(item, "createdAt", where),
    };
  });

  const sessions: ExamSession[] = raw.sessions.map((item, i) => {
    const where = `copie d'examen n° ${i + 1}`;
    if (!isRecord(item)) invalid(`${where} : format inattendu.`);
    const status = readString(item, "status", where);
    if (status !== "in_progress" && status !== "finished") invalid(`${where} : statut inconnu.`);
    return {
      id: readString(item, "id", where),
      examId: readString(item, "examId", where),
      levelId: readString(item, "levelId", where),
      startedAt: readString(item, "startedAt", where),
      finishedAt: readNullableString(item, "finishedAt", where),
      remainingSec: readNumber(item, "remainingSec", where),
      status,
      answersJson: readString(item, "answersJson", where),
      score: readNumber(item, "score", where),
      maxScore: readNumber(item, "maxScore", where),
      currentIndex: readNumber(item, "currentIndex", where),
    };
  });

  const reviews: ReviewItem[] = raw.reviews.map((item, i) => {
    const where = `révision n° ${i + 1}`;
    if (!isRecord(item)) invalid(`${where} : format inattendu.`);
    return {
      exerciseId: readString(item, "exerciseId", where),
      chapterId: readString(item, "chapterId", where),
      levelId: readString(item, "levelId", where),
      dueAt: readString(item, "dueAt", where),
      intervalDays: readNumber(item, "intervalDays", where),
      ease: readNumber(item, "ease", where),
      reps: readNumber(item, "reps", where),
      lapses: readNumber(item, "lapses", where),
      lastResult: readNullableBoolean(item, "lastResult", where),
    };
  });

  const settings: Record<string, string> = {};
  if (raw.settings !== undefined) {
    if (!isRecord(raw.settings)) invalid("les réglages sont mal formés.");
    for (const [key, value] of Object.entries(raw.settings)) {
      if (typeof value === "string") settings[key] = value;
      else if (typeof value === "number" || typeof value === "boolean") settings[key] = String(value);
      else invalid(`le réglage « ${key} » est mal formé.`);
    }
  }

  return {
    payload: { attempts, sessions, reviews, settings },
    summary: `${attempts.length} tentative${attempts.length > 1 ? "s" : ""}, ${sessions.length} copie${sessions.length > 1 ? "s" : ""} d'examen et ${reviews.length} révision${reviews.length > 1 ? "s" : ""}`,
  };
}

// ---------------------------------------------------------------------------
// Écran Réglages
// ---------------------------------------------------------------------------

export function Settings() {
  const {
    profile,
    settings,
    attempts,
    sessions,
    reviews,
    reducedMotion,
    lock,
    changePin,
    setSetting,
    resetProgress,
    resetAll,
    importBackup,
    notify,
  } = useApp();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.04 * i } },
        };

  // ------------------------------ Sécurité : PIN ------------------------------

  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showPins, setShowPins] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [pinSuccess, setPinSuccess] = useState(false);
  const [pinBusy, setPinBusy] = useState(false);

  const submitPin = async (event: FormEvent) => {
    event.preventDefault();
    if (pinBusy) return;
    setPinError(null);
    setPinSuccess(false);
    if (currentPin.length < 4) {
      setPinError("Saisis ton code actuel (4 chiffres minimum).");
      return;
    }
    if (!/^\d{4,12}$/.test(newPin)) {
      setPinError("Le nouveau code doit contenir entre 4 et 12 chiffres.");
      return;
    }
    if (newPin === currentPin) {
      setPinError("Le nouveau code doit être différent de l'actuel.");
      return;
    }
    if (newPin !== confirmPin) {
      setPinError("Les deux nouveaux codes ne correspondent pas.");
      return;
    }
    setPinBusy(true);
    try {
      await changePin(currentPin, newPin);
      setCurrentPin("");
      setNewPin("");
      setConfirmPin("");
      setPinSuccess(true);
      notify("Code secret modifié.", "success");
    } catch (error) {
      setPinError(error instanceof Error ? error.message : String(error));
    } finally {
      setPinBusy(false);
    }
  };

  // ------------------------------ Mouvement ------------------------------

  const activeTempo = nearestTempo(settings["tempo"]);
  const systemReduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  // ------------------------------ Sauvegarde ------------------------------

  const [exportOpen, setExportOpen] = useState(false);
  const [exportText, setExportText] = useState("");
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [pendingImport, setPendingImport] = useState<{ payload: BackupPayload; summary: string; fileName: string } | null>(null);
  const [importBusy, setImportBusy] = useState(false);

  const buildExportText = () =>
    JSON.stringify(
      {
        format: "hypatie-backup",
        version: 1,
        exportedAt: new Date().toISOString(),
        profile: profile?.name ?? null,
        attempts,
        sessions,
        reviews,
        settings,
      },
      null,
      2,
    );

  const openExport = () => {
    setExportText(buildExportText());
    setCopied(false);
    setExportOpen(true);
  };

  const downloadExport = () => {
    const text = exportText || buildExportText();
    if (!exportText) setExportText(text);
    try {
      const blob = new Blob([text], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `hypatie-sauvegarde-${todayStamp()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      notify("Sauvegarde téléchargée.", "success");
    } catch (error) {
      notify(`Le téléchargement a échoué : ${error instanceof Error ? error.message : String(error)}`, "error");
    }
  };

  const copyExport = async () => {
    const text = exportText || buildExportText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      notify("Copie impossible : sélectionne le texte et copie-le manuellement.", "error");
    }
  };

  const onFilePicked = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 8 * 1024 * 1024) {
        throw new Error("Ce fichier est trop volumineux pour une sauvegarde Hypatie (8 Mo maximum).");
      }
      const text = await file.text();
      const parsed = parseBackup(text);
      setPendingImport({ ...parsed, fileName: file.name });
    } catch (error) {
      notify(error instanceof Error ? error.message : String(error), "error");
    }
  };

  const confirmImport = async () => {
    if (!pendingImport || importBusy) return;
    setImportBusy(true);
    try {
      await importBackup(pendingImport.payload);
      setPendingImport(null);
    } catch (error) {
      notify(`L'import a échoué : ${error instanceof Error ? error.message : String(error)}`, "error");
      setPendingImport(null);
    } finally {
      setImportBusy(false);
    }
  };

  // ------------------------------ Réinitialisations ------------------------------

  const [resetOpen, setResetOpen] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [eraseOpen, setEraseOpen] = useState(false);
  const [eraseBusy, setEraseBusy] = useState(false);
  const [eraseText, setEraseText] = useState("");
  const [eraseError, setEraseError] = useState<string | null>(null);

  const doResetProgress = async () => {
    if (resetBusy) return;
    setResetBusy(true);
    try {
      await resetProgress();
      setResetOpen(false);
    } catch (error) {
      notify(`La réinitialisation a échoué : ${error instanceof Error ? error.message : String(error)}`, "error");
      setResetOpen(false);
    } finally {
      setResetBusy(false);
    }
  };

  const openErase = () => {
    setEraseText("");
    setEraseError(null);
    setEraseOpen(true);
  };

  const doResetAll = async () => {
    if (eraseBusy) return;
    if (eraseText.trim().toUpperCase() !== "EFFACER") {
      setEraseError("Tape EFFACER pour confirmer la suppression définitive.");
      return;
    }
    setEraseBusy(true);
    setEraseError(null);
    try {
      await resetAll();
      setEraseOpen(false);
    } catch (error) {
      setEraseError(error instanceof Error ? error.message : String(error));
    } finally {
      setEraseBusy(false);
    }
  };

  // ------------------------------ Rendu ------------------------------

  const initial = (profile?.name ?? "?").trim().charAt(0).toUpperCase();
  const createdLabel = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    : "—";
  const finishedSessions = sessions.filter((s) => s.status === "finished").length;
  const inProgressCount = sessions.length - finishedSessions;
  const exportSize = exportOpen ? `${formatNumberFr(new Blob([exportText]).size / 1024, 1)} Ko` : "";
  const tempoHint = TEMPO_OPTIONS.find((o) => o.value === activeTempo)?.hint ?? "";

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Carnet"
        title="Réglages"
        subtitle="Ton profil, la sécurité de ton carnet, le confort des animations et la sauvegarde de tes données. Tout reste sur cet ordinateur, sans compte en ligne ni télémétrie."
        actions={
          <Button variant="secondary" onClick={lock}>
            <Lock size={15} />
            Verrouiller maintenant
          </Button>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_314px]">
        {/* Colonne principale */}
        <div className="flex min-w-0 flex-col gap-6">
          {/* Sécurité */}
          <motion.section {...enter(0)} aria-labelledby="settings-pin-title" className="note-card overflow-hidden">
            <div className="flex items-start gap-4 border-b border-rule px-5 py-5 sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pine-soft text-pine">
                <KeyRound size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="eyebrow mb-1 text-terra">Sécurité</div>
                <h2 id="settings-pin-title" className="font-display text-[23px] font-semibold leading-tight text-ink">
                  Code secret
                </h2>
                <p className="mt-1 max-w-[560px] text-[13.5px] leading-relaxed text-ink-2">
                  Ton code verrouille l'accès au carnet. Il est conservé sous forme de condensat Argon2 dans la base locale
                  et n'est jamais écrit en clair.
                </p>
              </div>
            </div>

            <form onSubmit={submitPin} className="px-5 py-5 sm:px-6" noValidate>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="settings-current-pin" className="mb-1.5 block text-[13px] font-semibold text-ink-2">
                    Code actuel
                  </label>
                  <input
                    id="settings-current-pin"
                    type={showPins ? "text" : "password"}
                    inputMode="numeric"
                    autoComplete="current-password"
                    value={currentPin}
                    onChange={(event) => {
                      setCurrentPin(onlyDigits(event.target.value));
                      setPinSuccess(false);
                    }}
                    placeholder="••••"
                    className="field field-mono tracking-[0.14em]"
                  />
                </div>
                <div>
                  <label htmlFor="settings-new-pin" className="mb-1.5 block text-[13px] font-semibold text-ink-2">
                    Nouveau code
                  </label>
                  <input
                    id="settings-new-pin"
                    type={showPins ? "text" : "password"}
                    inputMode="numeric"
                    autoComplete="new-password"
                    value={newPin}
                    onChange={(event) => {
                      setNewPin(onlyDigits(event.target.value));
                      setPinSuccess(false);
                    }}
                    placeholder="4 à 12 chiffres"
                    className="field field-mono tracking-[0.14em]"
                  />
                </div>
                <div>
                  <label htmlFor="settings-confirm-pin" className="mb-1.5 block text-[13px] font-semibold text-ink-2">
                    Confirme le nouveau code
                  </label>
                  <input
                    id="settings-confirm-pin"
                    type={showPins ? "text" : "password"}
                    inputMode="numeric"
                    autoComplete="new-password"
                    value={confirmPin}
                    onChange={(event) => {
                      setConfirmPin(onlyDigits(event.target.value));
                      setPinSuccess(false);
                    }}
                    placeholder="••••"
                    className="field field-mono tracking-[0.14em]"
                  />
                </div>
              </div>

              <div aria-live="polite" className="min-h-[1px]">
                <AnimatePresence initial={false} mode="wait">
                  {pinError ? (
                    <motion.p
                      key={`err-${pinError}`}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-5px)" }}
                      animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }}
                      exit={{ opacity: 0, transition: tokens.transition.dismiss }}
                      role="alert"
                      className="mt-4 flex items-start gap-2 rounded-xl border border-bad/25 bg-bad-soft px-3.5 py-2.5 text-[13px] font-medium leading-snug text-bad"
                    >
                      <CircleAlert size={15} className="mt-0.5 shrink-0" />
                      <span>{pinError}</span>
                    </motion.p>
                  ) : pinSuccess ? (
                    <motion.p
                      key="ok"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-5px)" }}
                      animate={reduce ? { opacity: 1, transition: tokens.transition.fade } : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }}
                      exit={{ opacity: 0, transition: tokens.transition.dismiss }}
                      role="status"
                      className="mt-4 flex items-start gap-2 rounded-xl border border-good/25 bg-good-soft px-3.5 py-2.5 text-[13px] font-medium leading-snug text-good"
                    >
                      <CircleCheck size={15} className="mt-0.5 shrink-0" />
                      <span>Code secret modifié. Utilise-le à la prochaine ouverture de ton carnet.</span>
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowPins((v) => !v)}
                  aria-pressed={showPins}
                  className="tap inline-flex items-center gap-2 rounded-lg px-1.5 py-1 text-[13px] font-semibold text-muted outline-none transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
                >
                  {showPins ? <EyeOff size={15} /> : <Eye size={15} />}
                  {showPins ? "Masquer les codes" : "Afficher les codes"}
                </button>
                <Button type="submit" variant="primary" disabled={pinBusy}>
                  <ShieldCheck size={16} />
                  {pinBusy ? "Modification…" : "Modifier le code"}
                </Button>
              </div>
            </form>
          </motion.section>

          {/* Animations */}
          <motion.section {...enter(1)} aria-labelledby="settings-motion-title" className="note-card overflow-hidden">
            <div className="flex items-start gap-4 border-b border-rule px-5 py-5 sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terra-soft text-terra">
                <Timer size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="eyebrow mb-1 text-terra">Confort</div>
                <h2 id="settings-motion-title" className="font-display text-[23px] font-semibold leading-tight text-ink">
                  Animations et mouvement
                </h2>
                <p className="mt-1 max-w-[560px] text-[13.5px] leading-relaxed text-ink-2">
                  Les transitions d'Animate UI accompagnent les changements d'écran et les retours d'action. Tu peux les
                  raccourcir, les allonger ou les réduire fortement.
                </p>
              </div>
            </div>

            <div className="divide-y divide-rule">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-5 sm:px-6">
                <div className="min-w-[220px] flex-1">
                  <h3 className="text-[14.5px] font-semibold text-ink">Rythme des animations</h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                    {tempoHint}. Le réglage s'applique immédiatement à toute l'interface.
                  </p>
                </div>
                <ToggleGroupPrimitive.Root
                  type="single"
                  value={activeTempo}
                  onValueChange={(value) => {
                    if (value) void setSetting("tempo", value);
                  }}
                  aria-label="Rythme des animations"
                  className="inline-flex shrink-0 items-center gap-1 rounded-2xl border border-rule bg-paper-3/70 p-1.5"
                >
                  {TEMPO_OPTIONS.map((option) => (
                    <ToggleGroupPrimitive.Item
                      key={option.value}
                      value={option.value}
                      className="tap inline-flex items-center justify-center rounded-xl px-3.5 py-2 text-[13px] font-semibold text-muted outline-none transition-colors duration-150 hover:text-ink data-[state=on]:bg-paper-2 data-[state=on]:text-pine-deep data-[state=on]:shadow-[0_1px_0_rgba(29,42,36,0.06),0_6px_14px_-8px_rgba(29,42,36,0.35)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-terra"
                    >
                      {option.label}
                    </ToggleGroupPrimitive.Item>
                  ))}
                </ToggleGroupPrimitive.Root>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-5 sm:px-6">
                <div className="min-w-[220px] flex-1">
                  <label htmlFor="settings-reduced-motion" className="text-[14.5px] font-semibold text-ink">
                    Réduire les animations
                  </label>
                  <p className="mt-0.5 max-w-[520px] text-[13px] leading-relaxed text-muted">
                    Supprime les déplacements, glissements et mises à l'échelle : seuls les fondus et les changements
                    d'état sont conservés. Les actions fréquentes restent instantanées.
                  </p>
                  {systemReduced && reducedMotion !== "always" ? (
                    <p className="mt-2 inline-flex items-start gap-1.5 rounded-lg bg-paper-3/80 px-2.5 py-1.5 text-[12px] leading-snug text-ink-2">
                      <Info size={13} className="mt-0.5 shrink-0 text-pine" />
                      Ton système demande déjà de réduire les animations : Hypatie les atténue automatiquement.
                    </p>
                  ) : null}
                </div>
                <SwitchPrimitive.Root
                  id="settings-reduced-motion"
                  checked={reducedMotion === "always"}
                  onCheckedChange={(checked) => void setSetting("reducedMotion", checked ? "always" : "user")}
                  aria-label="Réduire les animations"
                  className="tap relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-rule-strong bg-paper-3 outline-none transition-colors duration-200 data-[state=checked]:border-pine-deep data-[state=checked]:bg-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
                >
                  <SwitchPrimitive.Thumb className="block h-5 w-5 rounded-full bg-paper-2 shadow-[0_1px_3px_rgba(29,42,36,0.4)] data-[state=checked]:bg-[#e9c46a]" />
                </SwitchPrimitive.Root>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 bg-paper/60 px-5 py-3.5 text-[12.5px] text-muted sm:px-6">
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw size={13} className="text-pine" />
                  Tempo actuel : <strong className="font-mono font-semibold text-ink-2">×{formatNumberFr(Number(activeTempo), 1)}</strong>
                </span>
                <span className="h-1 w-1 rounded-full bg-rule-strong" aria-hidden="true" />
                <span>{reducedMotion === "always" ? "mouvement réduit activé" : "mouvement réduit selon le système"}</span>
              </div>
            </div>
          </motion.section>

          {/* Sauvegarde */}
          <motion.section {...enter(2)} aria-labelledby="settings-backup-title" className="note-card overflow-hidden">
            <div className="flex items-start gap-4 border-b border-rule px-5 py-5 sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-inkblue-soft text-inkblue">
                <HardDrive size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="eyebrow mb-1 text-terra">Tes données</div>
                <h2 id="settings-backup-title" className="font-display text-[23px] font-semibold leading-tight text-ink">
                  Sauvegarde et restauration
                </h2>
                <p className="mt-1 max-w-[560px] text-[13.5px] leading-relaxed text-ink-2">
                  Exporte ton carnet dans un fichier JSON pour le conserver ou le transférer sur un autre ordinateur.
                  L'import remplace la progression, les copies et les réglages actuels, mais conserve ton profil et ton
                  code secret.
                </p>
              </div>
            </div>

            <div className="grid gap-4 px-5 py-5 sm:grid-cols-2 sm:px-6">
              <div className="flex flex-col rounded-2xl border border-rule bg-paper/60 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Download size={15} className="text-pine" />
                  <h3 className="text-[14px] font-semibold text-ink">Exporter ma sauvegarde</h3>
                </div>
                <p className="text-[13px] leading-relaxed text-muted">
                  {attempts.length} tentative{attempts.length > 1 ? "s" : ""}, {sessions.length} copie{sessions.length > 1 ? "s" : ""}{" "}
                  d'examen et {reviews.length} révision{reviews.length > 1 ? "s" : ""} seront incluses.
                </p>
                <div className="mt-auto pt-4">
                  <Button variant="primary" size="sm" onClick={openExport}>
                    <Download size={14} />
                    Préparer l'export
                  </Button>
                </div>
              </div>

              <div className="flex flex-col rounded-2xl border border-rule bg-paper/60 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Upload size={15} className="text-terra" />
                  <h3 className="text-[14px] font-semibold text-ink">Importer une sauvegarde</h3>
                </div>
                <p className="text-[13px] leading-relaxed text-muted">
                  Choisis un fichier <span className="font-mono text-[12px]">.json</span> exporté par Hypatie. Tu pourras
                  vérifier son contenu avant de confirmer.
                </p>
                <div className="mt-auto pt-4">
                  <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload size={14} />
                    Choisir un fichier
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(event) => void onFilePicked(event)}
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Réinitialisations */}
          <motion.section {...enter(3)} aria-labelledby="settings-danger-title" className="note-card overflow-hidden border-bad/25">
            <div className="flex items-start gap-4 border-b border-rule px-5 py-5 sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-bad-soft text-bad">
                <Trash2 size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="eyebrow mb-1 text-bad">Zone sensible</div>
                <h2 id="settings-danger-title" className="font-display text-[23px] font-semibold leading-tight text-ink">
                  Réinitialiser
                </h2>
                <p className="mt-1 max-w-[560px] text-[13.5px] leading-relaxed text-ink-2">
                  Ces actions sont définitives : ni ton code secret ni une sauvegarde importée ne pourront les annuler.
                  Pense à exporter ton carnet avant si tu hésites.
                </p>
              </div>
            </div>

            <div className="divide-y divide-rule">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-6">
                <div className="min-w-[220px] flex-1">
                  <h3 className="text-[14.5px] font-semibold text-ink">Effacer la progression</h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                    Supprime les tentatives, les copies d'examen et les révisions. Le profil, le code et les réglages sont
                    conservés.
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setResetOpen(true)} className="shrink-0 !border-bad/30 !text-bad hover:!bg-bad-soft">
                  <RotateCcw size={14} />
                  Effacer la progression
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-bad-soft/25 px-5 py-4 sm:px-6">
                <div className="min-w-[220px] flex-1">
                  <h3 className="text-[14.5px] font-semibold text-ink">Tout effacer et repartir de zéro</h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                    Supprime le profil, le code secret, la progression et les réglages. Hypatie revient à l'écran de
                    création du carnet.
                  </p>
                </div>
                <Button variant="danger" size="sm" onClick={openErase} className="shrink-0">
                  <Trash2 size={14} />
                  Tout effacer
                </Button>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Colonne latérale */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-6">
          <motion.section {...enter(0)} aria-labelledby="settings-profile-title" className="note-card overflow-hidden">
            <div className="sidebar-paper relative px-5 pb-5 pt-6 text-paper">
              <span
                className="pointer-events-none absolute -right-3 -top-8 font-display text-[120px] font-bold leading-none text-paper/[0.06] select-none"
                aria-hidden="true"
              >
                Υ
              </span>
              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9c46a] font-display text-[25px] font-bold text-pine-deep shadow-[0_3px_0_rgba(0,0,0,0.22)]">
                  {initial}
                </span>
                <div className="min-w-0">
                  <div className="eyebrow text-[10px] text-paper/50">Compte local</div>
                  <h2 id="settings-profile-title" className="truncate font-display text-[24px] font-semibold leading-tight">
                    {profile?.name ?? "—"}
                  </h2>
                </div>
              </div>
              <p className="relative mt-4 text-[12.5px] leading-relaxed text-paper/65">
                Carnet créé le {createdLabel}. Aucune donnée ne quitte cet ordinateur.
              </p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-rule border-t border-rule">
              <div className="px-4 py-4 text-center">
                <div className="font-display text-[26px] font-semibold leading-none text-ink">{attempts.length}</div>
                <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                  Tentatives
                </div>
              </div>
              <div className="px-4 py-4 text-center">
                <div className="font-display text-[26px] font-semibold leading-none text-ink">{finishedSessions}</div>
                <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                  Copies rendues
                </div>
              </div>
            </div>
            {inProgressCount > 0 ? (
              <p className="flex items-center gap-1.5 border-t border-rule bg-ochre-soft/50 px-4 py-2.5 text-[12px] font-medium text-[#7d5811]">
                <Timer size={13} />
                {inProgressCount} copie{inProgressCount > 1 ? "s" : ""} en cours à reprendre dans les examens.
              </p>
            ) : null}
            <div className="border-t border-rule p-4">
              <Button variant="secondary" size="sm" onClick={lock} className="w-full">
                <LockKeyhole size={14} />
                Verrouiller Hypatie
              </Button>
            </div>
          </motion.section>

          <motion.section {...enter(1)} aria-labelledby="settings-about-title" className="note-card px-5 py-5">
            <div className="eyebrow mb-1 text-pine">À propos</div>
            <h2 id="settings-about-title" className="font-display text-[20px] font-semibold leading-snug text-ink">
              Hypatie, le carnet qui ne remplace pas le stylo.
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-2">
              Version 1.0 · application de bureau Windows. Le moteur de correction et les révisions espacées tournent en
              Rust ; l'interface est construite avec React et Animate UI.
            </p>
            <dl className="mt-4 flex flex-col gap-2 border-t border-rule pt-3.5 text-[12.5px]">
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-muted">
                  <UserRound size={13} /> Profil
                </dt>
                <dd className="font-semibold text-ink-2">1 utilisateur local</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-muted">
                  <HardDrive size={13} /> Stockage
                </dt>
                <dd className="font-semibold text-ink-2">SQLite locale</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-muted">
                  <ShieldCheck size={13} /> Réseau
                </dt>
                <dd>
                  <Badge tone="good">Hors ligne</Badge>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-muted">
                  <RefreshCw size={13} /> Dernière activité
                </dt>
                <dd className="font-semibold text-ink-2">
                  {attempts.length > 0
                    ? formatShortDate(
                        attempts.reduce((latest, a) => (a.createdAt > latest ? a.createdAt : latest), attempts[0].createdAt),
                      )
                    : "—"}
                </dd>
              </div>
            </dl>
          </motion.section>
        </aside>
      </div>

      {/* Export : aperçu du JSON, copie et téléchargement */}
      <Modal
        open={exportOpen}
        onOpenChange={setExportOpen}
        eyebrow="Sauvegarde"
        title="Exporter ton carnet"
        description={
          profile
            ? `Carnet de ${profile.name} · ${exportSize} de données · ${attempts.length} tentative${attempts.length > 1 ? "s" : ""}, ${sessions.length} copie${sessions.length > 1 ? "s" : ""}, ${reviews.length} révision${reviews.length > 1 ? "s" : ""}.`
            : "Contenu de la sauvegarde."
        }
        className="max-w-[680px]"
        footer={
          <>
            <Button variant="secondary" onClick={() => setExportOpen(false)}>
              Fermer
            </Button>
            <Button variant="primary" onClick={copyExport}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copié dans le presse-papiers" : "Copier le JSON"}
            </Button>
            <Button variant="terra" onClick={downloadExport}>
              <Download size={15} />
              Télécharger le fichier
            </Button>
          </>
        }
      >
        <div className="flex items-start gap-2.5 rounded-2xl border border-rule bg-paper/70 px-4 py-3 text-[13px] leading-relaxed text-ink-2">
          <Info size={15} className="mt-0.5 shrink-0 text-pine" />
          <span>
            Le fichier contient tes tentatives, tes copies d'examen, tes révisions et tes réglages. Il ne contient ni ton
            code secret ni ton profil : tu pourras le réimporter même après avoir recréé un carnet.
          </span>
        </div>
        <label htmlFor="settings-export-json" className="mb-1.5 mt-4 block text-[12.5px] font-semibold text-ink-2">
          Aperçu de la sauvegarde
        </label>
        <textarea
          id="settings-export-json"
          readOnly
          value={exportText}
          spellCheck={false}
          onFocus={(event) => event.currentTarget.select()}
          className="field field-mono h-[280px] resize-none !text-[11.5px] leading-relaxed"
          aria-label="Contenu JSON de la sauvegarde"
        />
      </Modal>

      {/* Confirmation d'import */}
      <ConfirmDialog
        open={pendingImport !== null}
        onOpenChange={(open) => {
          if (!open && !importBusy) setPendingImport(null);
        }}
        tone="primary"
        title="Remplacer ta progression par cette sauvegarde ?"
        description={
          pendingImport
            ? `Le fichier « ${pendingImport.fileName} » contient ${pendingImport.summary}. Tes tentatives, copies, révisions et réglages actuels seront remplacés. Ton profil et ton code secret restent inchangés.`
            : ""
        }
        confirmLabel="Importer et remplacer"
        onConfirm={confirmImport}
        busy={importBusy}
      />

      {/* Confirmation : effacer la progression */}
      <ConfirmDialog
        open={resetOpen}
        onOpenChange={(open) => {
          if (!open && !resetBusy) setResetOpen(false);
        }}
        tone="danger"
        title="Effacer toute ta progression ?"
        description={`${attempts.length} tentative${attempts.length > 1 ? "s" : ""}, ${sessions.length} copie${sessions.length > 1 ? "s" : ""} d'examen et ${reviews.length} révision${reviews.length > 1 ? "s" : ""} seront définitivement supprimées. Ton profil, ton code secret et tes réglages sont conservés.`}
        confirmLabel="Effacer la progression"
        onConfirm={doResetProgress}
        busy={resetBusy}
      />

      {/* Confirmation : tout effacer */}
      <ConfirmDialog
        open={eraseOpen}
        onOpenChange={(open) => {
          if (!open && !eraseBusy) setEraseOpen(false);
        }}
        tone="danger"
        title="Tout effacer, sans retour possible ?"
        description="Ton profil, ton code secret, tes tentatives, tes copies d'examen, tes révisions et tes réglages seront définitivement supprimés de cet ordinateur. Hypatie se refermera sur l'écran de création du carnet."
        confirmLabel="Tout effacer définitivement"
        onConfirm={doResetAll}
        busy={eraseBusy}
        closeOnConfirm={false}
      >
        <div>
          <label htmlFor="settings-erase-confirm" className="mb-1.5 block text-[13px] font-semibold text-ink-2">
            Tape <span className="font-mono font-bold text-bad">EFFACER</span> pour confirmer
          </label>
          <input
            id="settings-erase-confirm"
            type="text"
            value={eraseText}
            onChange={(event) => {
              setEraseText(event.target.value);
              setEraseError(null);
            }}
            autoComplete="off"
            spellCheck={false}
            placeholder="EFFACER"
            aria-invalid={eraseError ? true : undefined}
            aria-describedby={eraseError ? "settings-erase-error" : undefined}
            className={cn("field field-mono uppercase tracking-[0.12em]", eraseError && "!border-bad")}
          />
          {eraseError ? (
            <p id="settings-erase-error" role="alert" className="mt-2 flex items-start gap-1.5 text-[12.5px] font-medium leading-snug text-bad">
              <CircleAlert size={14} className="mt-0.5 shrink-0" />
              {eraseError}
            </p>
          ) : null}
        </div>
      </ConfirmDialog>
    </Screen>
  );
}
