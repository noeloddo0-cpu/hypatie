import type { ReactNode } from "react";
import { X } from "lucide-react";
import * as DialogPrimitive from "@animate-ui/react/primitives/radix-ui/dialog";
import * as AlertDialogPrimitive from "@animate-ui/react/primitives/radix-ui/alert-dialog";
import { cn } from "../lib/utils";
import { Button, IconButton } from "./ui";

// ---------------------------------------------------------------------------
// Dialogue modal (Animate UI Dialog : overlay fondu + contenu qui arrive du haut,
// sortie animée via AnimatePresence, mouvement réduit respecté par la primitive).
// Le contenu est centré par un conteneur flex : la primitive pilote `transform`.
// ---------------------------------------------------------------------------

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Empêche la fermeture par clic extérieur ou Échap (dialogues critiques). */
  modal?: boolean;
  hideClose?: boolean;
  layer?: "base" | "top";
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  eyebrow,
  headerRight,
  children,
  footer,
  className,
  bodyClassName,
  modal = false,
  hideClose = false,
  layer = "base",
  onEscapeKeyDown,
}: ModalProps) {
  const z = layer === "top" ? "z-[110]" : "z-[80]";
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn("fixed inset-0 bg-pine-deep/55 backdrop-blur-[3px]", z)}
        />
        <div
          className={cn(
            "pointer-events-none fixed inset-0 flex items-center justify-center p-4 sm:p-6",
            layer === "top" ? "z-[111]" : "z-[81]",
          )}
        >
          <DialogPrimitive.Content
            onInteractOutside={(event) => {
              if (modal) event.preventDefault();
            }}
            onEscapeKeyDown={(event) => {
              onEscapeKeyDown?.(event);
              if (modal) event.preventDefault();
            }}
            className={cn(
              "pointer-events-auto relative flex max-h-[calc(100vh-48px)] w-full max-w-lg flex-col overflow-hidden rounded-[24px] border border-rule-strong/70 bg-paper-2 shadow-[0_36px_90px_-28px_rgba(15,42,32,0.65)] outline-none",
              className,
            )}
          >
            <header className="flex items-start gap-4 border-b border-rule bg-paper-2 px-6 pb-4 pt-5">
              <div className="min-w-0 flex-1">
                {eyebrow ? <div className="eyebrow mb-1 text-terra">{eyebrow}</div> : null}
                <DialogPrimitive.Title className="font-display text-[22px] font-semibold leading-tight text-ink">
                  {title}
                </DialogPrimitive.Title>
                {description ? (
                  <DialogPrimitive.Description className="mt-1 text-[13.5px] leading-snug text-muted">
                    {description}
                  </DialogPrimitive.Description>
                ) : null}
              </div>
              {headerRight ? <div className="shrink-0">{headerRight}</div> : null}
              {!hideClose ? (
                <IconButton
                  label="Fermer"
                  size="sm"
                  onClick={() => onOpenChange(false)}
                  className="-mr-1.5 -mt-1 text-muted hover:bg-ink/6 hover:text-ink"
                >
                  <X size={17} />
                </IconButton>
              ) : null}
            </header>

            <div className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-5", bodyClassName)}>{children}</div>

            {footer ? (
              <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-rule bg-paper/70 px-6 py-4">
                {footer}
              </footer>
            ) : null}
          </DialogPrimitive.Content>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

// ---------------------------------------------------------------------------
// Confirmation destructive (Animate UI AlertDialog)
// ---------------------------------------------------------------------------

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "primary";
  onConfirm: () => void | Promise<void>;
  busy?: boolean;
  /**
   * Par défaut, l'action referme le dialogue (comportement Radix AlertDialog.Action).
   * Mettre `false` pour garder le dialogue ouvert — par exemple quand la confirmation
   * dépend d'un champ à saisir et que le parent décide lui-même de refermer.
   */
  closeOnConfirm?: boolean;
  children?: ReactNode;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirmer",
  cancelLabel = "Annuler",
  tone = "danger",
  onConfirm,
  busy = false,
  closeOnConfirm = true,
  children,
}: ConfirmDialogProps) {
  return (
    <AlertDialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className="fixed inset-0 z-[110] bg-pine-deep/60 backdrop-blur-[3px]" />
        <div className="pointer-events-none fixed inset-0 z-[111] flex items-center justify-center p-4">
          <AlertDialogPrimitive.Content className="pointer-events-auto relative flex w-full max-w-[460px] flex-col overflow-hidden rounded-[24px] border border-rule-strong/70 bg-paper-2 p-6 shadow-[0_36px_90px_-28px_rgba(15,42,32,0.65)] outline-none">
            <div
              className={cn(
                "mb-3.5 flex h-11 w-11 items-center justify-center rounded-2xl",
                tone === "danger" ? "bg-bad-soft text-bad" : "bg-pine-soft text-pine",
              )}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8v5" />
                <path d="M12 16.5h.01" />
                <path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20.2h15.4a2 2 0 0 0 1.7-3l-7.7-13.3a2 2 0 0 0-3.4 0Z" />
              </svg>
            </div>
            <AlertDialogPrimitive.Title className="font-display text-[21px] font-semibold leading-tight text-ink">
              {title}
            </AlertDialogPrimitive.Title>
            <AlertDialogPrimitive.Description className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
              {description}
            </AlertDialogPrimitive.Description>
            {children ? <div className="mt-3">{children}</div> : null}
            <div className="mt-6 flex justify-end gap-2.5">
              <AlertDialogPrimitive.Cancel asChild>
                <Button variant="secondary" size="md" disabled={busy}>
                  {cancelLabel}
                </Button>
              </AlertDialogPrimitive.Cancel>
              <AlertDialogPrimitive.Action asChild>
                <Button
                  variant={tone === "danger" ? "danger" : "primary"}
                  size="md"
                  disabled={busy}
                  onClick={(event) => {
                    if (!closeOnConfirm) event.preventDefault();
                    void onConfirm();
                  }}
                >
                  {busy ? "Un instant…" : confirmLabel}
                </Button>
              </AlertDialogPrimitive.Action>
            </div>
          </AlertDialogPrimitive.Content>
        </div>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
