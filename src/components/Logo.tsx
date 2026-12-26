export function LogoMark({ size = 40, tone = "cream" }: { size?: number; tone?: "cream" | "pine" }) {
  const isCream = tone === "cream";
  return (
    <span
      aria-hidden="true"
      className={[
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-[13px] font-display font-bold leading-none",
        isCream ? "bg-paper text-pine-deep shadow-[0_2px_0_rgba(0,0,0,0.25)]" : "bg-pine-deep text-paper",
      ].join(" ")}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.6) }}
    >
      <span className="-mt-[2px]">Υ</span>
      <span
        className="absolute rounded-full bg-terra ring-2 ring-pine-deep"
        style={{ width: size * 0.24, height: size * 0.24, right: -size * 0.05, top: -size * 0.05 }}
      />
    </span>
  );
}

export function Wordmark({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={[
          "font-display font-semibold tracking-[-0.02em]",
          compact ? "text-[21px]" : "text-[26px]",
          dark ? "text-ink" : "text-paper",
        ].join(" ")}
      >
        Hypatie
      </span>
      <span
        className={[
          "mt-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.2em]",
          dark ? "text-terra" : "text-paper/55",
        ].join(" ")}
      >
        Maths du lycée
      </span>
    </span>
  );
}
