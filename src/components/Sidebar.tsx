import { useMemo } from "react";
import { LayoutGroup, motion } from "motion/react";
import * as TooltipPrimitive from "@animate-ui/react/primitives/radix-ui/tooltip";
import {
  BarChart3,
  Compass,
  Library,
  Lock,
  RefreshCw,
  Search,
  Settings2,
  Sun,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { scale, useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { LogoMark, Wordmark } from "./Logo";
import { IconButton, ProgressBar } from "./ui";
import { useApp, type Route } from "../state/AppContext";
import { dueReviews } from "../lib/stats";
import { allExercises } from "../data";

interface NavItem {
  key: string;
  label: string;
  icon: LucideIcon;
  route: Route;
  matches: (current: Route) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    key: "today",
    label: "Aujourd'hui",
    icon: Sun,
    route: { name: "today" },
    matches: (r) => r.name === "today",
  },
  {
    key: "levels",
    label: "Parcours",
    icon: Compass,
    route: { name: "levels" },
    matches: (r) => r.name === "levels" || r.name === "level" || r.name === "chapter",
  },
  {
    key: "explorer",
    label: "Explorer",
    icon: Search,
    route: { name: "explorer" },
    matches: (r) => r.name === "explorer",
  },
  {
    key: "reviews",
    label: "Révisions",
    icon: RefreshCw,
    route: { name: "reviews" },
    matches: (r) => r.name === "reviews",
  },
  {
    key: "exams",
    label: "Examens blancs",
    icon: Timer,
    route: { name: "exams" },
    matches: (r) => r.name === "exams" || r.name === "exam",
  },
  {
    key: "stats",
    label: "Statistiques",
    icon: BarChart3,
    route: { name: "stats" },
    matches: (r) => r.name === "stats",
  },
  {
    key: "library",
    label: "Bibliothèque",
    icon: Library,
    route: { name: "library" },
    matches: (r) => r.name === "library",
  },
  {
    key: "settings",
    label: "Réglages",
    icon: Settings2,
    route: { name: "settings" },
    matches: (r) => r.name === "settings",
  },
];

export function Sidebar() {
  const { route, navigate, profile, lock, reviews, progress } = useApp();
  const tokens = useMotionTokens();
  const reduce = useShouldReduceMotion();

  const dueCount = useMemo(() => dueReviews(reviews).length, [reviews]);

  // Le total inclut les exercices du parcours et ceux du cahier disponibles,
  // de sorte que le compteur corresponde à celui de la tuile « Aujourd'hui ».
  const totals = useMemo(() => {
    let mastered = 0;
    for (const ex of allExercises) if (progress.get(ex.id)?.mastered) mastered += 1;
    return { total: allExercises.length, mastered };
  }, [progress]);

  const initial = (profile?.name ?? "?").trim().charAt(0).toUpperCase();

  return (
    <aside className="sidebar-paper flex h-full w-[254px] shrink-0 flex-col border-r border-black/30 text-paper/85">
      <div className="drag-none flex items-center gap-3 px-5 pb-5 pt-6">
        <LogoMark size={42} />
        <Wordmark />
      </div>

      <div className="mx-5 mb-4 h-px bg-paper/10" />

      <nav aria-label="Navigation principale" className="flex-1 overflow-y-auto px-3 pb-2">
        <LayoutGroup id="sidebar-nav">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = item.matches(route);
              const Icon = item.icon;
              return (
                <li key={item.key}>
                  <motion.button
                    type="button"
                    onClick={() => navigate(item.route)}
                    aria-current={active ? "page" : undefined}
                    whileTap={reduce ? undefined : { scale: scale.choice }}
                    transition={tokens.spring.press}
                    className={[
                      "tap relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-semibold tracking-[-0.005em]",
                      "transition-colors duration-150",
                      active ? "text-pine-deep" : "text-paper/70 hover:bg-paper/8 hover:text-paper",
                    ].join(" ")}
                  >
                    {active ? (
                      <motion.span
                        layoutId="sidebar-active"
                        className="absolute inset-0 rounded-xl bg-paper shadow-[0_2px_0_rgba(0,0,0,0.22)]"
                        transition={tokens.spring.highlight}
                      />
                    ) : null}
                    <Icon
                      size={17}
                      strokeWidth={active ? 2.3 : 2}
                      className={["relative z-10 shrink-0", active ? "text-terra" : ""].join(" ")}
                    />
                    <span className="relative z-10 flex-1">{item.label}</span>
                    {item.key === "reviews" && dueCount > 0 ? (
                      <span
                        className={[
                          "relative z-10 min-w-[22px] rounded-full px-1.5 py-0.5 text-center font-mono text-[10.5px] font-bold",
                          active ? "bg-terra text-paper" : "bg-terra text-paper",
                        ].join(" ")}
                      >
                        {dueCount}
                      </span>
                    ) : null}
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>

        <div className="mx-2 mt-6 rounded-2xl border border-paper/10 bg-paper/[0.05] px-3.5 py-3">
          <p className="font-display text-[15px] leading-snug text-paper/90">
            « Les maths ne se lisent pas,
            <br />
            elles se pratiquent. »
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/40">
            Un exercice à la fois
          </p>
        </div>
      </nav>

      <div className="border-t border-paper/10 p-3">
        <div className="rounded-2xl border border-paper/10 bg-paper/[0.06] p-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9c46a] font-display text-[16px] font-bold text-pine-deep">
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-semibold text-paper">{profile?.name}</p>
              <p className="text-[11px] text-paper/50">Compte local</p>
            </div>
            <TooltipPrimitive.Root>
              <TooltipPrimitive.Trigger asChild>
                <IconButton
                  label="Verrouiller Hypatie"
                  onClick={lock}
                  className="text-paper/65 hover:bg-paper/10 hover:text-paper"
                >
                  <Lock size={15} />
                </IconButton>
              </TooltipPrimitive.Trigger>
              <TooltipPrimitive.Portal>
                <TooltipPrimitive.Content
                  side="right"
                  sideOffset={8}
                  className="z-[100] rounded-lg bg-paper px-2.5 py-1.5 text-[12px] font-semibold text-pine-deep shadow-[var(--shadow-lift)]"
                >
                  Verrouiller Hypatie
                </TooltipPrimitive.Content>
              </TooltipPrimitive.Portal>
            </TooltipPrimitive.Root>
          </div>

          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] text-paper/55">
              <span>Exercices maîtrisés</span>
              <span className="font-mono text-paper/75">
                {totals.mastered}/{totals.total}
              </span>
            </div>
            <ProgressBar
              value={totals.mastered}
              max={Math.max(1, totals.total)}
              label="Progression globale"
              className="mt-1.5 bg-paper/15"
              indicatorClassName="bg-[#e9c46a]"
            />
          </div>
        </div>

        <p className="mt-3 flex items-center gap-1.5 px-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper/35">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-terra" />
          Version 1.0 · {new Date().getFullYear()}
        </p>
      </div>
    </aside>
  );
}
