import type { ReactNode } from "react";
import { motion } from "motion/react";
import { scale, spring, useShouldReduceMotion, useTempoTransition } from "@animate-ui/react/utils/motion";
import { cn } from "../lib/utils";

/**
 * Puce de filtre pressable : `aria-pressed`, retour d'appui Animate UI
 * (`scale.press` sur `spring.press`, jamais au survol), focus visible.
 */
export function FilterChip({
  active,
  onClick,
  children,
  ariaLabel,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      aria-label={ariaLabel}
      onClick={onClick}
      whileTap={reduce ? undefined : { scale: scale.press }}
      transition={press}
      className={cn(
        "tap inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-[12.5px] font-semibold outline-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra",
        active ? "bg-paper-2 text-pine-deep shadow-[var(--shadow-tab)]" : "text-muted hover:text-ink",
        className,
      )}
    >
      {children}
    </motion.button>
  );
}

/** Groupe de puces précédé de son intitulé (même présentation que l'explorateur d'exercices). */
export function FilterChipGroup({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", className)}>
      <span className="w-[74px] shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
      </span>
      <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-rule bg-paper-3/70 p-1.5">
        {children}
      </div>
    </div>
  );
}
