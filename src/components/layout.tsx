import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./ui";

/** Conteneur de page : largeur de lecture confortable et marges régulières. */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1180px] px-6 pb-16 pt-7 sm:px-9", className)}>{children}</div>;
}

export interface ScreenHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  back?: { label: string; onClick: () => void };
  className?: string;
}

export function ScreenHeader({ eyebrow, title, subtitle, actions, back, className }: ScreenHeaderProps) {
  return (
    <header className={cn("mb-7", className)}>
      {back ? (
        <Button variant="ghost" size="sm" onClick={back.onClick} className="-ml-2.5 mb-3 text-muted hover:text-pine">
          <ArrowLeft size={15} />
          {back.label}
        </Button>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0 max-w-[740px]">
          {eyebrow ? <div className="eyebrow mb-2 text-terra">{eyebrow}</div> : null}
          <h1 className="font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[40px]">
            {title}
          </h1>
          {subtitle ? <p className="mt-2.5 max-w-[680px] text-[15px] leading-relaxed text-ink-2">{subtitle}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
      </div>
    </header>
  );
}

const TILE_TONES: Record<string, string> = {
  pine: "bg-pine-soft text-pine",
  terra: "bg-terra-soft text-terra",
  ochre: "bg-ochre-soft text-[#8a6116]",
  blue: "bg-inkblue-soft text-inkblue",
  plum: "bg-plum-soft text-plum",
  good: "bg-good-soft text-good",
  neutral: "bg-paper-3 text-ink-2",
};

export function StatTile({
  icon,
  label,
  value,
  hint,
  tone = "pine",
  className,
}: {
  icon?: ReactNode;
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: keyof typeof TILE_TONES;
  className?: string;
}) {
  return (
    <div className={cn("note-card flex flex-col gap-2 px-4 py-4", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>
        {icon ? (
          <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", TILE_TONES[tone])}>
            {icon}
          </span>
        ) : null}
      </div>
      <div className="font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">{value}</div>
      {hint ? <div className="text-[12.5px] leading-snug text-muted">{hint}</div> : null}
    </div>
  );
}
