import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpenText,
  Braces,
  CircleAlert,
  Compass,
  Lightbulb,
  ListChecks,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  StickyNote,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions, useAppData, useNav, usePersonal } from "../state/AppContext";
import type { Favorite, Note, NoteTargetType } from "../lib/api";
import {
  resolveTarget,
  TARGET_TYPE_LABEL,
  targetKey,
  type ResolvedTarget,
  type TargetIconKind,
} from "../lib/personal";
import { plainText } from "../lib/exerciseExplorer";
import { formatShortDate } from "../lib/stats";
import { levelMap } from "../data";
import { Screen, ScreenHeader, StatTile } from "../components/layout";
import { Badge, Button, EmptyState, type BadgeTone } from "../components/ui";
import { FilterChip, FilterChipGroup } from "../components/FilterChip";
import { InlineMath } from "../components/MathText";
import { TargetActions } from "../components/TargetActions";
import { cn } from "../lib/utils";

type StatusFilter = "all" | "favorites" | "notes";
type TypeFilter = "all" | NoteTargetType;

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "Tout" },
  { value: "favorites", label: "Favoris" },
  { value: "notes", label: "Notes" },
];

const TYPE_FILTERS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "exercise", label: "Exercices" },
  { value: "method", label: "Méthodes" },
  { value: "section", label: "Cours & formulaires" },
];

const ICON_META: Record<TargetIconKind, { icon: LucideIcon; tile: string; tone: BadgeTone }> = {
  exercise: { icon: ListChecks, tile: "bg-inkblue-soft text-inkblue", tone: "blue" },
  cours: { icon: BookOpenText, tile: "bg-pine-soft text-pine", tone: "pine" },
  approfondissement: { icon: Sparkles, tile: "bg-plum-soft text-plum", tone: "plum" },
  formulaire: { icon: Braces, tile: "bg-ochre-soft text-ochre-ink", tone: "ochre" },
  methode: { icon: Lightbulb, tile: "bg-terra-soft text-terra", tone: "terra" },
};

interface BookmarkEntry {
  key: string;
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
  favorite?: Favorite;
  note?: Note;
  /** Date la plus récente entre l'ajout aux favoris et la dernière note. */
  updatedAt: string;
  /** `null` si la cible n'existe plus dans le catalogue. */
  resolved: ResolvedTarget | null;
}

function NoteBlock({ note }: { note: Note }) {
  return (
    <div className="rounded-2xl border border-ochre/25 bg-ochre-soft/45 px-4 py-3">
      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ochre-ink">
        <StickyNote size={12} aria-hidden="true" />
        Note personnelle
      </div>
      <p className="whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-ink-2">{note.text}</p>
    </div>
  );
}

export function Bookmarks() {
  const { favorites, notes } = usePersonal();
  const { progress } = useAppData();
  const { openRunner } = useActions();
  const { navigate } = useNav();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  const [status, setStatus] = useState<StatusFilter>("all");
  const [type, setType] = useState<TypeFilter>("all");

  const enter = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.03 * i } } }
      : {
          initial: { opacity: 0, transform: "translateY(12px)" },
          animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.04 * i } },
        };

  const entries = useMemo<BookmarkEntry[]>(() => {
    const map = new Map<string, BookmarkEntry>();
    for (const favorite of favorites) {
      const key = targetKey(favorite.targetType, favorite.targetId);
      map.set(key, {
        key,
        targetType: favorite.targetType,
        targetId: favorite.targetId,
        chapterId: favorite.chapterId,
        favorite,
        updatedAt: favorite.createdAt,
        resolved: resolveTarget(favorite.targetType, favorite.targetId),
      });
    }
    for (const note of notes) {
      const key = targetKey(note.targetType, note.targetId);
      const existing = map.get(key);
      if (existing) {
        existing.note = note;
        if (note.updatedAt > existing.updatedAt) existing.updatedAt = note.updatedAt;
      } else {
        map.set(key, {
          key,
          targetType: note.targetType,
          targetId: note.targetId,
          chapterId: note.chapterId,
          note,
          updatedAt: note.updatedAt,
          resolved: resolveTarget(note.targetType, note.targetId),
        });
      }
    }
    return [...map.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.key.localeCompare(b.key));
  }, [favorites, notes]);

  const filtered = useMemo(
    () =>
      entries.filter((entry) => {
        if (status === "favorites" && !entry.favorite) return false;
        if (status === "notes" && !entry.note) return false;
        if (type !== "all" && entry.targetType !== type) return false;
        return true;
      }),
    [entries, status, type],
  );

  const hasFilters = status !== "all" || type !== "all";
  const resetFilters = () => {
    setStatus("all");
    setType("all");
  };

  const orphanCount = entries.filter((entry) => !entry.resolved).length;
  const chapterCount = new Set(
    entries.map((entry) => entry.resolved?.chapterId).filter((id): id is string => Boolean(id)),
  ).size;

  const openEntry = (entry: BookmarkEntry) => {
    const resolved = entry.resolved;
    if (!resolved) return;
    navigate({
      name: "chapter",
      chapterId: resolved.chapterId,
      tab: resolved.tab,
      focus: resolved.focus || undefined,
    });
  };

  const practiceEntry = (entry: BookmarkEntry) => {
    const resolved = entry.resolved;
    if (!resolved || resolved.targetType !== "exercise") return;
    const p = progress.get(resolved.targetId);
    const needsReview = p?.last ? !p.mastered : false;
    openRunner({
      title: `Favoris · ${plainText(resolved.chapterTitle)}`,
      exerciseIds: [resolved.targetId],
      mode: needsReview ? "review" : "practice",
    });
  };

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Carnet"
        title="Favoris & notes"
        subtitle="Les exercices, méthodes et passages du cours que tu as étoilés ou annotés. Tout reste sur cet ordinateur et t'accompagne d'un chapitre à l'autre."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate({ name: "explorer" })}>
              <Search size={15} />
              Explorer les cours
            </Button>
            <Button variant="primary" onClick={() => navigate({ name: "levels" })}>
              <Compass size={15} />
              Ouvrir le parcours
            </Button>
          </>
        }
      />

      {entries.length === 0 ? (
        <EmptyState
          icon={<Star size={22} />}
          title="Aucun favori ni note pour l'instant"
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="primary" onClick={() => navigate({ name: "explorer" })}>
                <Search size={15} />
                Explorer les cours
              </Button>
              <Button variant="secondary" onClick={() => navigate({ name: "levels" })}>
                <Compass size={15} />
                Ouvrir le parcours
              </Button>
            </div>
          }
        >
          Étoile un exercice, une méthode ou une formule avec l'étoile, ou ajoute une note avec l'icône carnet : tout se
          retrouve ici, même après avoir fermé Hypatie.
        </EmptyState>
      ) : (
        <>
          <motion.div {...enter(0)} className="mb-6 grid gap-3 sm:grid-cols-3">
            <StatTile
              icon={<Star size={15} />}
              label="Favoris"
              value={favorites.length}
              hint="exercices, méthodes et sections étoilés"
              tone="ochre"
              className="h-full"
            />
            <StatTile
              icon={<StickyNote size={15} />}
              label="Notes"
              value={notes.length}
              hint="notes personnelles enregistrées"
              tone="pine"
              className="h-full"
            />
            <StatTile
              icon={<ListChecks size={15} />}
              label="Éléments suivis"
              value={entries.length}
              hint={
                orphanCount > 0
                  ? `dont ${orphanCount} introuvable${orphanCount > 1 ? "s" : ""} dans le catalogue actuel`
                  : `${chapterCount} chapitre${chapterCount > 1 ? "s" : ""} concerné${chapterCount > 1 ? "s" : ""}`
              }
              tone="blue"
              className="h-full"
            />
          </motion.div>

          <motion.section
            {...enter(1)}
            aria-labelledby="favoris-filtres-titre"
            className="note-card mb-6 flex flex-col gap-4 px-4 py-4 sm:px-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="favoris-filtres-titre" className="eyebrow flex items-center gap-2 text-pine">
                <SlidersHorizontal size={13} aria-hidden="true" />
                Affiner
              </h2>
              {hasFilters ? (
                <Button variant="ghost" size="sm" onClick={resetFilters} className="-my-1 text-muted hover:text-pine">
                  <Undo2 size={13} />
                  Tout effacer
                </Button>
              ) : null}
            </div>
            <div className="flex flex-col gap-4">
              <FilterChipGroup label="Statut">
                {STATUS_FILTERS.map((entry) => (
                  <FilterChip key={entry.value} active={status === entry.value} onClick={() => setStatus(entry.value)}>
                    {entry.label}
                  </FilterChip>
                ))}
              </FilterChipGroup>
              <FilterChipGroup label="Type">
                {TYPE_FILTERS.map((entry) => (
                  <FilterChip key={entry.value} active={type === entry.value} onClick={() => setType(entry.value)}>
                    {entry.label}
                  </FilterChip>
                ))}
              </FilterChipGroup>
            </div>
          </motion.section>

          <section aria-labelledby="favoris-resultats-titre">
            <div className="mb-4">
              <div className="eyebrow mb-1 text-terra">Mon carnet</div>
              <h2
                id="favoris-resultats-titre"
                className="font-display text-[24px] font-semibold leading-tight text-ink"
                role="status"
                aria-live="polite"
              >
                {filtered.length} élément{filtered.length > 1 ? "s" : ""}
              </h2>
              <p className="mt-0.5 text-[13px] text-muted">
                Les plus récemment ajoutés ou annotés en premier. Une étoile ou une note peut viser le même élément.
              </p>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={<Search size={22} />}
                title="Aucun élément pour ces filtres"
                action={
                  <Button variant="secondary" onClick={resetFilters}>
                    <Undo2 size={15} />
                    Effacer les filtres
                  </Button>
                }
              >
                Élargis le statut ou le type pour retrouver tes favoris et tes notes.
              </EmptyState>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {filtered.map((entry) => (
                  <BookmarkRow
                    key={entry.key}
                    entry={entry}
                    onOpen={() => openEntry(entry)}
                    onPractice={() => practiceEntry(entry)}
                  />
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </Screen>
  );
}

function BookmarkRow({
  entry,
  onOpen,
  onPractice,
}: {
  entry: BookmarkEntry;
  onOpen: () => void;
  onPractice: () => void;
}) {
  const { favorite, note, resolved } = entry;
  const meta = resolved ? ICON_META[resolved.iconKind] : null;
  const Icon = meta?.icon ?? CircleAlert;

  const dates: string[] = [];
  if (favorite) dates.push(`Ajouté le ${formatShortDate(favorite.createdAt)}`);
  if (note) dates.push(`Note modifiée le ${formatShortDate(note.updatedAt)}`);

  if (!resolved) {
    return (
      <li className="note-card flex flex-col gap-3 px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3.5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-paper-3 text-ink-2"
            aria-hidden="true"
          >
            <CircleAlert size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Badge tone="neutral">{TARGET_TYPE_LABEL[entry.targetType]}</Badge>
              <span className="break-all font-mono text-[11.5px] text-muted">{entry.targetId}</span>
            </div>
            <h3 className="mt-1 font-display text-[18px] font-semibold leading-snug text-ink">Élément introuvable</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-2/90">
              Cet élément ne figure plus dans le catalogue actuel (chapitre réorganisé ou renommé). Tu peux retirer le
              favori ou supprimer la note.
            </p>
          </div>
        </div>
        {note ? <NoteBlock note={note} /> : null}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-rule pt-3">
          <p className="text-[12px] text-muted">{dates.join(" · ") || "—"}</p>
          <TargetActions
            targetType={entry.targetType}
            targetId={entry.targetId}
            chapterId={entry.chapterId}
            editorLabel="Élément introuvable"
            size="sm"
          />
        </div>
      </li>
    );
  }

  return (
    <li className="cv-row note-card px-4 py-4 sm:px-5">
      <div className="flex items-start gap-3.5">
        <span
          className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl", meta!.tile)}
          aria-hidden="true"
        >
          <Icon size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Badge tone={meta!.tone}>{resolved.kindLabel}</Badge>
            <span className="text-[12.5px] font-semibold text-ink-2">
              <InlineMath text={resolved.chapterTitle} />
            </span>
            <span className="text-[12px] text-muted">
              {levelMap[resolved.levelId]?.shortName ? `${levelMap[resolved.levelId].shortName} · ` : ""}
              {resolved.theme}
            </span>
          </div>
          <h3 className="mt-1 font-display text-[18px] font-semibold leading-snug text-ink">
            <InlineMath text={resolved.title} />
          </h3>
          {resolved.excerpt ? (
            <p className="mt-1 text-[13px] leading-relaxed text-ink-2/90">{resolved.excerpt}</p>
          ) : null}
        </div>
      </div>

      {note ? (
        <div className="mt-3">
          <NoteBlock note={note} />
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-rule pt-3">
        <p className="text-[12px] text-muted">{dates.join(" · ")}</p>
        <div className="flex flex-wrap items-center gap-2">
          <TargetActions
            targetType={entry.targetType}
            targetId={entry.targetId}
            chapterId={resolved.chapterId}
            editorLabel={resolved.plainTitle}
            size="sm"
          />
          <Button variant="secondary" size="sm" onClick={onOpen}>
            Ouvrir
            <ArrowRight size={14} />
          </Button>
          {resolved.targetType === "exercise" ? (
            <Button variant="primary" size="sm" onClick={onPractice}>
              <Play size={14} />
              Faire
            </Button>
          ) : null}
        </div>
      </div>
    </li>
  );
}
