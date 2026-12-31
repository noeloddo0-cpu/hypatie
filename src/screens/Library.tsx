import { useMemo, useState } from "react";
import { motion } from "motion/react";
import * as TabsPrimitive from "@animate-ui/react/primitives/radix-ui/tabs";
import {
  BookMarked,
  BookOpenText,
  Calculator,
  Compass,
  ExternalLink,
  FileText,
  Landmark,
  Library as LibraryIcon,
  ShieldCheck,
} from "lucide-react";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { useActions } from "../state/AppContext";
import { openExternal } from "../lib/api";
import { levels } from "../data";
import type { LevelId } from "../data/types";
import { library, SOURCE_KIND_LABEL, type SourceItem, type SourceKind } from "../data/library";
import { Screen, ScreenHeader } from "../components/layout";
import {
  Badge,
  EmptyState,
  PressCard,
  TAB_LIST_CLASS,
  TAB_TRIGGER_CLASS,
  type BadgeTone,
} from "../components/ui";

const KIND_ORDER: SourceKind[] = ["officiel", "annales", "cours", "outils", "culture"];

const KIND_TONE: Record<SourceKind, BadgeTone> = {
  officiel: "pine",
  annales: "terra",
  cours: "blue",
  outils: "ochre",
  culture: "plum",
};

const KIND_ICON: Record<SourceKind, typeof Landmark> = {
  officiel: Landmark,
  annales: FileText,
  cours: BookOpenText,
  outils: Calculator,
  culture: Compass,
};

const KIND_ACCENT: Record<SourceKind, string> = {
  officiel: "bg-pine-soft text-pine",
  annales: "bg-terra-soft text-terra",
  cours: "bg-inkblue-soft text-inkblue",
  outils: "bg-ochre-soft text-ochre-ink",
  culture: "bg-plum-soft text-plum",
};

type KindFilter = "all" | SourceKind;
type LevelFilter = "all" | LevelId;

function isLevelFilter(value: string): value is LevelFilter {
  return value === "all" || levels.some((l) => l.id === value);
}

function isKindFilter(value: string): value is KindFilter {
  return value === "all" || (KIND_ORDER as string[]).includes(value);
}

export function Library() {
  const { notify } = useActions();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const [kind, setKind] = useState<KindFilter>("all");
  const [level, setLevel] = useState<LevelFilter>("all");

  const filtered = useMemo(
    () =>
      library.filter((item) => {
        const kindOk = kind === "all" || item.kind === kind;
        const levelOk = level === "all" || item.levels.includes(level);
        return kindOk && levelOk;
      }),
    [kind, level],
  );

  const open = async (item: SourceItem) => {
    try {
      await openExternal(item.url);
    } catch (error) {
      notify(
        `Impossible d'ouvrir le lien : ${error instanceof Error ? error.message : String(error)}`,
        "error",
      );
    }
  };

  const countByKind = (k: KindFilter) => (k === "all" ? library.length : library.filter((i) => i.kind === k).length);

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Ressources"
        title="Bibliothèque"
        subtitle="Les meilleurs sites publics pour les maths au lycée, choisis et commentés. Hypatie ne recopie aucun sujet protégé : les exercices et DS de l'application sont originaux, et ces liens permettent d'aller plus loin sur de vrais sujets et des cours de référence."
        actions={
          <div className="inline-flex items-center gap-2 rounded-2xl border border-pine/20 bg-pine-soft/60 px-4 py-2.5 text-[13px] font-semibold text-pine-deep">
            <LibraryIcon size={16} />
            {library.length} ressources sélectionnées
          </div>
        }
      />

      {/* Note de confiance */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(10px)" }}
        animate={
          reduce
            ? { opacity: 1, transition: tokens.transition.fade }
            : { opacity: 1, transform: "translateY(0px)", transition: tokens.transition.reveal }
        }
        className="note-card mb-6 flex flex-wrap items-start gap-4 px-5 py-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pine-soft text-pine">
          <ShieldCheck size={19} />
        </span>
        <div className="min-w-0 flex-1 basis-[300px]">
          <p className="font-display text-[17px] font-semibold leading-snug text-ink">Des liens vers le web public, sans copie de sujets protégés.</p>
          <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-2">
            Chaque ressource s'ouvre dans ton navigateur. Les textes officiels font foi pour les programmes ; les annales et
            sites de cours complètent les exercices corrigés d'Hypatie.
          </p>
        </div>
      </motion.div>

      {/* Filtres */}
      <div className="mb-6 flex flex-col gap-3.5">
        <TabsPrimitive.Root
          value={kind}
          onValueChange={(value) => {
            if (isKindFilter(value)) setKind(value);
          }}
        >
          <TabsPrimitive.List aria-label="Filtrer par type de ressource" className={TAB_LIST_CLASS}>
            <TabsPrimitive.Trigger value="all" className={TAB_TRIGGER_CLASS}>
              Tout
              <span className="rounded-full bg-ink/8 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-2">{countByKind("all")}</span>
            </TabsPrimitive.Trigger>
            {KIND_ORDER.map((k) => (
              <TabsPrimitive.Trigger key={k} value={k} className={TAB_TRIGGER_CLASS}>
                {SOURCE_KIND_LABEL[k]}
                <span className="rounded-full bg-ink/8 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-2">{countByKind(k)}</span>
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>
        </TabsPrimitive.Root>

        <TabsPrimitive.Root
          value={level}
          onValueChange={(value) => {
            if (isLevelFilter(value)) setLevel(value);
          }}
        >
          <TabsPrimitive.List aria-label="Filtrer par niveau" className={TAB_LIST_CLASS}>
            <TabsPrimitive.Trigger value="all" className={TAB_TRIGGER_CLASS}>
              Tous les niveaux
            </TabsPrimitive.Trigger>
            {levels.map((l) => (
              <TabsPrimitive.Trigger key={l.id} value={l.id} className={TAB_TRIGGER_CLASS}>
                {l.shortName}
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>
        </TabsPrimitive.Root>
      </div>

      <p className="mb-4 text-[13.5px] text-muted" role="status" aria-live="polite">
        {filtered.length} ressource{filtered.length > 1 ? "s" : ""}
        {kind !== "all" ? ` · ${SOURCE_KIND_LABEL[kind].toLowerCase()}` : ""}
        {level !== "all" ? ` · ${levels.find((l) => l.id === level)?.shortName ?? ""}` : ""}
      </p>

      {filtered.length === 0 ? (
        <EmptyState icon={<BookMarked size={22} />} title="Aucune ressource pour ce filtre">
          Essaie un autre type de ressource ou un autre niveau.
        </EmptyState>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((item, i) => {
            const Icon = KIND_ICON[item.kind];
            const enter = reduce
              ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { ...tokens.transition.fade, delay: 0.025 * i } } }
              : {
                  initial: { opacity: 0, transform: "translateY(12px)" },
                  animate: { opacity: 1, transform: "translateY(0px)", transition: { ...tokens.transition.reveal, delay: 0.035 * i } },
                };
            return (
              <motion.div key={item.id} {...enter} className="h-full">
                <PressCard
                  onClick={() => void open(item)}
                  className="note-card flex h-full flex-col gap-3 p-5 sm:p-6"
                  ariaLabel={`Ouvrir ${item.title} (nouvel onglet)`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${KIND_ACCENT[item.kind]}`}>
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge tone={KIND_TONE[item.kind]}>{SOURCE_KIND_LABEL[item.kind]}</Badge>
                      </div>
                      <h2 className="mt-2 font-display text-[20px] font-semibold leading-snug tracking-[-0.012em] text-ink">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-[12.5px] font-semibold text-muted">{item.publisher}</p>
                    </div>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-ink-2">{item.description}</p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.levels.map((l) => (
                        <span
                          key={l}
                          className="rounded-md bg-paper-3/80 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ink-2"
                        >
                          {levels.find((lv) => lv.id === l)?.shortName ?? l}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-pine-soft px-3 py-1.5 text-[13px] font-semibold text-pine-deep transition-colors duration-150 group-hover:bg-pine-solid group-hover:text-cream">
                      Ouvrir le site
                      <ExternalLink size={14} />
                    </span>
                  </div>
                </PressCard>
              </motion.div>
            );
          })}
        </div>
      )}

      <p className="mt-8 text-center text-[12.5px] leading-relaxed text-muted">
        Les liens s'ouvrent dans ton navigateur habituel. Hypatie n'intègre aucun contenu de ces sites et ne suit pas ta
        navigation.
      </p>
    </Screen>
  );
}
