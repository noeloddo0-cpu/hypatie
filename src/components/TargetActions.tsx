import { useId, useState } from "react";
import { Star, StickyNote, Trash2 } from "lucide-react";
import { useActions, usePersonal } from "../state/AppContext";
import { NOTE_MAX_LENGTH, type NoteTargetType } from "../lib/api";
import { cn } from "../lib/utils";
import { Button, IconButton } from "./ui";
import { Modal } from "./overlays";

/**
 * Étoile « favori » : bascule optimiste côté contexte (persistée en SQLite ou
 * dans le stockage local de secours). Style d'appui Animate UI, jamais de
 * mise à l'échelle au survol.
 */
export function FavoriteButton({
  targetType,
  targetId,
  chapterId,
  size = "md",
  className,
}: {
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const { favorites } = usePersonal();
  const { toggleFavorite } = useActions();
  const active = favorites.some((f) => f.targetType === targetType && f.targetId === targetId);
  return (
    <IconButton
      label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      size={size}
      variant="ghost"
      aria-pressed={active}
      onClick={() => void toggleFavorite({ targetType, targetId, chapterId })}
      className={cn(
        "text-muted hover:bg-ochre-soft hover:text-ochre-ink",
        active && "!bg-ochre-soft !text-ochre-ink hover:!bg-ochre-soft",
        className,
      )}
    >
      <Star
        size={size === "sm" ? 15 : 17}
        strokeWidth={active ? 2.2 : 2}
        fill={active ? "currentColor" : "none"}
        aria-hidden="true"
      />
    </IconButton>
  );
}

/**
 * Actions d'une cible du carnet : étoile + note personnelle (dialogue d'édition
 * avec suppression). Utilisé dans les chapitres (cours, méthodes, exercices) et
 * dans l'écran Favoris & notes.
 */
export function TargetActions({
  targetType,
  targetId,
  chapterId,
  editorLabel,
  size = "md",
  className,
}: {
  targetType: NoteTargetType;
  targetId: string;
  chapterId: string;
  /** Titre affiché dans le dialogue d'édition de la note. */
  editorLabel?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const { notes } = usePersonal();
  const { saveNote, deleteNote } = useActions();
  const note = notes.find((n) => n.targetType === targetType && n.targetId === targetId);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const fieldId = useId();

  const openEditor = () => {
    setDraft(note?.text ?? "");
    setOpen(true);
  };

  const trimmed = draft.trim();
  const canSave = trimmed.length > 0 && !busy;

  const handleSave = async () => {
    if (!trimmed || busy) return;
    setBusy(true);
    const ok = await saveNote({ targetType, targetId, chapterId, text: draft });
    setBusy(false);
    if (ok) setOpen(false);
  };

  const handleDelete = async () => {
    if (busy || !note) return;
    setBusy(true);
    const ok = await deleteNote(targetType, targetId);
    setBusy(false);
    if (ok) setOpen(false);
  };

  return (
    <>
      <span className={cn("inline-flex items-center gap-0.5", className)}>
        <FavoriteButton targetType={targetType} targetId={targetId} chapterId={chapterId} size={size} />
        <IconButton
          label={note ? "Modifier la note" : "Ajouter une note"}
          size={size}
          variant="ghost"
          aria-haspopup="dialog"
          onClick={openEditor}
          className={cn(
            "text-muted hover:bg-pine-soft hover:text-pine-deep",
            note && "!bg-pine-soft !text-pine-deep hover:!bg-pine-soft",
          )}
        >
          <StickyNote
            size={size === "sm" ? 15 : 17}
            strokeWidth={2}
            fill={note ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </IconButton>
      </span>

      <Modal
        open={open}
        onOpenChange={(next) => {
          if (!busy) setOpen(next);
        }}
        eyebrow="Note personnelle"
        title={editorLabel ? `Note · ${editorLabel}` : "Ma note"}
        description="Elle reste sur cet ordinateur et t'accompagne dans l'écran Favoris & notes."
        className="!max-w-xl"
        footer={
          <>
            {note ? (
              <Button
                variant="ghost"
                onClick={() => void handleDelete()}
                disabled={busy}
                className="mr-auto text-bad hover:bg-bad-soft hover:text-bad"
              >
                <Trash2 size={15} />
                Supprimer la note
              </Button>
            ) : null}
            <Button variant="secondary" onClick={() => setOpen(false)} disabled={busy}>
              Annuler
            </Button>
            <Button variant="primary" onClick={() => void handleSave()} disabled={!canSave}>
              {busy ? "Enregistrement…" : "Enregistrer la note"}
            </Button>
          </>
        }
      >
        <label htmlFor={fieldId} className="mb-1.5 block text-[13px] font-semibold text-ink-2">
          Ce que tu veux retenir
        </label>
        <textarea
          id={fieldId}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={NOTE_MAX_LENGTH}
          rows={7}
          placeholder="Une erreur à ne plus refaire, un réflexe de rédaction, un lien avec un autre chapitre…"
          className="field min-h-[164px] resize-y leading-relaxed"
        />
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="text-[12px] text-muted">Enregistrée sur cet ordinateur avec tes favoris.</p>
          <p className="shrink-0 font-mono text-[11px] text-muted">
            {trimmed.length.toLocaleString("fr-FR")} / 10 000
          </p>
        </div>
      </Modal>
    </>
  );
}
