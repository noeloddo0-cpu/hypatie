import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import * as ProgressPrimitive from "@animate-ui/react/primitives/radix-ui/progress";
import { scale, spring, useShouldReduceMotion, useTempoTransition } from "@animate-ui/react/utils/motion";
import { cn } from "../lib/utils";

// ---------------------------------------------------------------------------
// Boutons (press feedback Animate UI : scale.press sur spring.press, jamais au survol)
// ---------------------------------------------------------------------------

export type ButtonVariant = "primary" | "secondary" | "ghost" | "terra" | "danger" | "quiet" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-pine text-paper border border-pine-deep shadow-[0_2px_0_var(--color-pine-deep)] hover:bg-pine-deep hover:border-pine-deep",
  secondary:
    "bg-paper-2 text-ink border border-rule-strong shadow-[0_2px_0_var(--color-rule)] hover:bg-white hover:border-rule-strong",
  outline: "bg-transparent text-ink border border-rule-strong hover:bg-paper-2 hover:border-ink-2/50",
  ghost: "bg-transparent text-ink-2 border border-transparent hover:bg-ink/6 hover:text-ink",
  terra:
    "bg-terra text-paper border border-[#8f3f1e] shadow-[0_2px_0_#8f3f1e] hover:bg-[#9c4622] hover:border-[#7e3619]",
  danger:
    "bg-bad text-white border border-[#8e2c23] shadow-[0_2px_0_#8e2c23] hover:bg-[#9d3126] hover:border-[#7c261e]",
  quiet: "bg-pine-soft text-pine-deep border border-pine/20 hover:bg-[#cfe1d2] hover:border-pine/35",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[12.5px] gap-1.5 rounded-[10px]",
  md: "h-10 px-4 text-sm gap-2 rounded-xl",
  lg: "h-12 px-5 text-[15px] gap-2.5 rounded-[14px]",
};

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", className, children, disabled, ...rest },
  ref,
) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={disabled}
      whileTap={reduce || disabled ? undefined : { scale: scale.press }}
      transition={press}
      className={cn(
        "tap inline-flex select-none items-center justify-center whitespace-nowrap font-semibold tracking-[-0.005em] transition-colors duration-150 disabled:pointer-events-none disabled:opacity-45",
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className,
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

export interface IconButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  label: string;
  variant?: ButtonVariant;
  size?: "sm" | "md";
  children?: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, variant = "ghost", size = "md", className, children, disabled, ...rest },
  ref,
) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      whileTap={reduce || disabled ? undefined : { scale: scale.press }}
      transition={press}
      className={cn(
        "tap inline-flex shrink-0 items-center justify-center rounded-full border transition-colors duration-150 disabled:pointer-events-none disabled:opacity-45",
        size === "sm" ? "h-8 w-8" : "h-9 w-9",
        BUTTON_VARIANTS[variant],
        "border-transparent shadow-none",
        className,
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

// ---------------------------------------------------------------------------
// Carte pressable (scale.choice : plus légère qu'un bouton, car c'est une surface)
// ---------------------------------------------------------------------------

export interface PressCardProps {
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
}

export function PressCard({ onClick, className, children, ariaLabel, disabled }: PressCardProps) {
  const reduce = useShouldReduceMotion();
  const press = useTempoTransition(spring.press);
  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      whileTap={reduce || disabled ? undefined : { scale: scale.choice }}
      transition={press}
      className={cn(
        "tap group block w-full text-left transition-[translate,box-shadow,border-color,background-color] duration-200",
        !disabled && "hover:-translate-y-0.5 hover:border-rule-strong hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      {children}
    </motion.button>
  );
}

// ---------------------------------------------------------------------------
// Badges & pastilles
// ---------------------------------------------------------------------------

export type BadgeTone = "neutral" | "pine" | "terra" | "ochre" | "blue" | "plum" | "good" | "bad" | "cream";

const BADGE_TONES: Record<BadgeTone, string> = {
  neutral: "bg-paper-3 text-ink-2 border-rule",
  pine: "bg-pine-soft text-pine-deep border-pine/15",
  terra: "bg-terra-soft text-[#8f3f1e] border-terra/20",
  ochre: "bg-ochre-soft text-[#7d5811] border-ochre/25",
  blue: "bg-inkblue-soft text-inkblue border-inkblue/15",
  plum: "bg-plum-soft text-plum border-plum/15",
  good: "bg-good-soft text-good border-good/15",
  bad: "bg-bad-soft text-bad border-bad/15",
  cream: "bg-paper/10 text-paper/90 border-paper/15",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-semibold leading-5 tracking-[0.01em]",
        BADGE_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function DifficultyMeter({ level, className }: { level: 1 | 2 | 3 | 4; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[3px]", className)} aria-hidden="true">
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={cn(
            "h-[7px] w-[7px] rounded-[2px]",
            n <= level
              ? level === 4
                ? "bg-plum"
                : level === 3
                  ? "bg-terra"
                  : level === 2
                    ? "bg-ochre"
                    : "bg-pine"
              : "bg-rule-strong/50",
          )}
        />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Barre de progression Animate UI
// ---------------------------------------------------------------------------

export function ProgressBar({
  value,
  max = 100,
  className,
  indicatorClassName,
  label,
  style,
}: {
  value: number;
  max?: number;
  className?: string;
  indicatorClassName?: string;
  label?: string;
  /** Style de l'indicateur (couleur d'accent par niveau, par exemple). */
  style?: CSSProperties;
}) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(safeMax, Math.max(0, value));
  const percent = (clamped / safeMax) * 100;
  return (
    <ProgressPrimitive.Root
      value={clamped}
      max={safeMax}
      aria-label={label}
      className={cn("progress-track", className)}
    >
      <ProgressPrimitive.Indicator
        className={cn("progress-fill", indicatorClassName)}
        style={{ ...style, transform: `translateX(-${100 - percent}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

// ---------------------------------------------------------------------------
// Titres de section & états vides
// ---------------------------------------------------------------------------

export function SectionHeading({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-4 flex items-end justify-between gap-4", className)}>
      <div>
        {eyebrow ? <div className="eyebrow mb-1 text-terra">{eyebrow}</div> : null}
        <h2 className="font-display text-[26px] font-semibold leading-tight text-ink">{title}</h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  children,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "note-card flex flex-col items-center justify-center gap-2 px-6 py-10 text-center",
        className,
      )}
    >
      {icon ? (
        <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-soft text-pine">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      {children ? <p className="max-w-md text-sm text-muted">{children}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-rule", className)} aria-hidden="true" />;
}

// ---------------------------------------------------------------------------
// Onglets Animate UI (Tabs) : la pastille active est la copie du déclencheur,
// il faut donc lui donner un fond visible via data-[state=active].
// ---------------------------------------------------------------------------

export const TAB_LIST_CLASS =
  "inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-rule bg-paper-3/70 p-1.5";

export const TAB_TRIGGER_CLASS =
  "tap inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-[13.5px] font-semibold text-muted outline-none transition-colors duration-150 hover:text-ink data-[state=active]:bg-paper-2 data-[state=active]:text-pine-deep data-[state=active]:shadow-[0_1px_0_rgba(29,42,36,0.06),0_6px_14px_-8px_rgba(29,42,36,0.35)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-terra";

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Chargement"
      className={cn(
        "inline-block h-6 w-6 animate-spin rounded-full border-2 border-pine/25 border-t-pine motion-reduce:animate-none",
        className,
      )}
    />
  );
}
