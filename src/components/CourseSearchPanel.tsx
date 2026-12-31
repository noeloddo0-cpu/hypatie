import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpenText,
  Braces,
  Lightbulb,
  SearchX,
  Sparkles,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useNav } from "../state/AppContext";
import { levels } from "../data";
import type { LevelId } from "../data/types";
import {
  COURSE_KIND_LABEL,
  courseSnippet,
  peekCourseIndex,
  searchCourseIndex,
  snippetParts,
  subscribeCourseIndex,
  type CourseDoc,
  type CourseDocKind,
  type CourseKindFilter,
} from "../lib/courseSearch";
import { queryTerms } from "../lib/exerciseExplorer";
import { Badge, Button, EmptyState, PressCard, Spinner, type BadgeTone } from "./ui";
import { FilterChip, FilterChipGroup } from "./FilterChip";
import { InlineMath } from "./MathText";
import { cn } from "../lib/utils";

const PAGE_SIZE = 15;

const KIND_META: Record<CourseDocKind, { icon: LucideIcon; tile: string; tone: BadgeTone }> = {
  cours: { icon: BookOpenText, tile: "bg-pine-soft text-pine", tone: "pine" },
  approfondissement: { icon: Sparkles, tile: "bg-plum-soft text-plum", tone: "plum" },
  formulaire: { icon: Braces, tile: "bg-ochre-soft text-ochre-ink", tone: "ochre" },
  methode: { icon: Lightbulb, tile: "bg-terra-soft text-terra", tone: "terra" },
};

const KIND_FILTERS: { value: CourseKindFilter; label: string }[] = [
  { value: "all", label: "Tout" },
  { value: "cours", label: "Cours" },
  { value: "formulaire", label: "Formulaires" },
  { value: "approfondissement", label: "Approfondissements" },
  { value: "methode", label: "Méthodes" },
];

function formatCount(value: number): string {
  return value.toLocaleString("fr-FR").replace(/[\u202f\u00a0]/g, "\u00a0");
}

/**
 * Recherche plein texte dans les cours, méthodes et formulaires. L'index est
 * construit par tranches au premier affichage de l'onglet, puis conservé.
 */
export function CourseSearchPanel({
  query,
  onResetQuery,
}: {
  /** Requête différée (déjà lissée par `useDeferredValue` côté Explorateur). */
  query: string;
  /** Vide la requête partagée avec l'explorateur d'exercices. */
  onResetQuery: () => void;
}) {
  const { navigate } = useNav();
  const [index, setIndex] = useState<CourseDoc[] | null>(() => peekCourseIndex());
  useEffect(() => {
    if (index) return;
    return subscribeCourseIndex(setIndex);
  }, [index]);

  const [kind, setKind] = useState<CourseKindFilter>("all");
  const [level, setLevel] = useState<LevelId | "all">("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const queryText = query.trim();
  const terms = useMemo(() => queryTerms(query), [query]);

  const hits = useMemo(
    () => (index ? searchCourseIndex(index, { query, kind, level }) : []),
    [index, query, kind, level],
  );

  const totals = useMemo(() => {
    const counts: Record<CourseDocKind, number> = { cours: 0, approfondissement: 0, formulaire: 0, methode: 0 };
    if (index) for (const doc of index) counts[doc.kind] += 1;
    return counts;
  }, [index]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, kind, level]);

  const hasFilters = queryText !== "" || kind !== "all" || level !== "all";
  const resetAll = () => {
    onResetQuery();
    setKind("all");
    setLevel("all");
  };

  const openDoc = (doc: CourseDoc) => {
    navigate({
      name: "chapter",
      chapterId: doc.chapterId,
      tab: doc.kind === "methode" ? "methodes" : "cours",
      focus: doc.kind === "methode" ? `method:${doc.index}` : `section:${doc.index}`,
    });
  };

  if (!index) {
    return (
      <div className="note-card flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
        <Spinner className="!h-6 !w-6" />
        <p className="text-[14px] font-semibold text-ink-2">Préparation de l'index des cours…</p>
        <p className="text-[13px] text-muted">Sections, méthodes et formulaires sont découpés en texte cherchable.</p>
      </div>
    );
  }

  const visibleHits = hits.slice(0, visible);
  const remaining = hits.length - visibleHits.length;

  return (
    <>
      {/* Filtres par nature de contenu et par niveau */}
      <section aria-labelledby="cours-filtres-titre" className="note-card mb-6 flex flex-col gap-4 px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="cours-filtres-titre" className="eyebrow flex items-center gap-2 text-pine">
            <Sparkles size={13} aria-hidden="true" />
            Affiner la recherche
          </h2>
          {hasFilters ? (
            <Button variant="ghost" size="sm" onClick={resetAll} className="-my-1 text-muted hover:text-pine">
              <Undo2 size={13} />
              Tout effacer
            </Button>
          ) : null}
        </div>
        <div className="flex flex-col gap-4">
          <FilterChipGroup label="Contenu">
            {KIND_FILTERS.map((entry) => (
              <FilterChip
                key={entry.value}
                active={kind === entry.value}
                onClick={() => setKind(entry.value)}
              >
                {entry.label}
                <span className="font-mono text-[10.5px] font-semibold text-muted">
                  {formatCount(entry.value === "all" ? index.length : totals[entry.value])}
                </span>
              </FilterChip>
            ))}
          </FilterChipGroup>
          <FilterChipGroup label="Niveau">
            <FilterChip active={level === "all"} onClick={() => setLevel("all")}>
              Tous
            </FilterChip>
            {levels.map((l) => (
              <FilterChip key={l.id} active={level === l.id} onClick={() => setLevel(l.id)}>
                {l.shortName}
              </FilterChip>
            ))}
          </FilterChipGroup>
        </div>
      </section>

      {/* Résultats ou invitation à chercher */}
      {queryText === "" ? (
        <section aria-labelledby="explorer-resultats-titre">
          <div className="note-card px-5 py-6 sm:px-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pine-soft text-pine">
                <BookOpenText size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="eyebrow mb-1 text-terra">Cours, méthodes & formulaires</div>
                <h2 id="explorer-resultats-titre" className="font-display text-[24px] font-semibold leading-tight text-ink">
                  Cherche dans tout le cours
                </h2>
                <p className="mt-1.5 max-w-[640px] text-[13.5px] leading-relaxed text-ink-2">
                  Tape une notion, un théorème ou un mot d'une méthode : Hypatie parcourt les sections de cours, les
                  approfondissements, les formulaires et les méthodes types, puis ouvre le chapitre directement à la bonne
                  section.
                </p>
              </div>
            </div>
            <dl className="mt-5 grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-rule bg-paper/60 px-4 py-3">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Sections de cours</dt>
                <dd className="mt-0.5 font-display text-[24px] font-semibold leading-none text-ink">
                  {formatCount(totals.cours + totals.approfondissement)}
                </dd>
              </div>
              <div className="rounded-2xl border border-rule bg-paper/60 px-4 py-3">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Formulaires</dt>
                <dd className="mt-0.5 font-display text-[24px] font-semibold leading-none text-ink">
                  {formatCount(totals.formulaire)}
                </dd>
              </div>
              <div className="rounded-2xl border border-rule bg-paper/60 px-4 py-3">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Méthodes types</dt>
                <dd className="mt-0.5 font-display text-[24px] font-semibold leading-none text-ink">
                  {formatCount(totals.methode)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
              Astuce : les résultats s'ouvrent sur la section ou la méthode mise en évidence dans son chapitre. Tu peux
              l'étoiler ou y ajouter une note à ce moment-là.
            </p>
          </div>
        </section>
      ) : (
        <section aria-labelledby="explorer-resultats-titre">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <div className="eyebrow mb-1 text-terra">Résultats</div>
              <h2
                id="explorer-resultats-titre"
                className="font-display text-[24px] font-semibold leading-tight text-ink"
                role="status"
                aria-live="polite"
              >
                {formatCount(hits.length)} résultat{hits.length > 1 ? "s" : ""}
              </h2>
              <p className="mt-0.5 max-w-[620px] text-[13px] leading-snug text-muted">
                pour « {queryText} » dans les cours, méthodes et formulaires
              </p>
            </div>
          </div>

          {hits.length === 0 ? (
            <EmptyState
              icon={<SearchX size={22} />}
              title="Aucun passage ne correspond"
              action={
                <Button variant="secondary" onClick={resetAll}>
                  <Undo2 size={15} />
                  Effacer la recherche
                </Button>
              }
            >
              Essaie un autre mot-clé (par exemple « dérivée », « récurrence » ou « formule »), ou élargis le filtre de
              contenu ou de niveau.
            </EmptyState>
          ) : (
            <>
              <ul className="flex flex-col gap-2.5">
                {visibleHits.map(({ doc }) => (
                  <CourseResultRow key={doc.key} doc={doc} terms={terms} onOpen={openDoc} />
                ))}
              </ul>
              {remaining > 0 ? (
                <div className="mt-4 flex flex-col items-center gap-1.5">
                  <Button variant="secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Afficher {Math.min(PAGE_SIZE, remaining)} résultats de plus
                  </Button>
                  <p className="text-[12px] text-muted">
                    {formatCount(visibleHits.length)} affichés sur {formatCount(hits.length)}
                  </p>
                </div>
              ) : hits.length > PAGE_SIZE ? (
                <p className="mt-4 text-center text-[12px] text-muted">
                  {formatCount(hits.length)} résultats affichés en entier.
                </p>
              ) : null}
            </>
          )}
        </section>
      )}
    </>
  );
}

function CourseResultRow({
  doc,
  terms,
  onOpen,
}: {
  doc: CourseDoc;
  terms: string[];
  onOpen: (doc: CourseDoc) => void;
}) {
  const meta = KIND_META[doc.kind];
  const Icon = meta.icon;
  const snippet = useMemo(() => courseSnippet(doc, terms), [doc, terms]);
  const parts = useMemo(() => snippetParts(snippet.text, terms), [snippet.text, terms]);

  return (
    <li>
      <PressCard
        onClick={() => onOpen(doc)}
        ariaLabel={`Ouvrir ${COURSE_KIND_LABEL[doc.kind].toLowerCase()} « ${doc.plainTitle} » dans ${doc.chapterTitle}`}
        className="note-card flex flex-col gap-2 px-4 py-3.5 sm:px-5"
      >
        <div className="flex items-start gap-3.5">
          <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl", meta.tile)} aria-hidden="true">
            <Icon size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Badge tone={meta.tone}>{COURSE_KIND_LABEL[doc.kind]}</Badge>
              <span className="inline-flex min-w-0 max-w-full items-center gap-1 text-[12.5px] font-semibold text-ink-2">
                <InlineMath text={doc.chapterTitle} />
              </span>
              <span className="text-[12px] text-muted">
                · {doc.levelShort} · {doc.theme}
              </span>
            </div>
            <h3 className="mt-1 font-display text-[17.5px] font-semibold leading-snug text-ink">
              <InlineMath text={doc.title} />
            </h3>
            {snippet.text ? (
              <p className="mt-1 text-[13px] leading-relaxed text-ink-2/90">
                {snippet.cutStart ? "… " : null}
                {parts.map((part, i) =>
                  part.hit ? (
                    <mark key={i} className="rounded-[3px] bg-ochre-soft px-0.5 font-medium text-ink">
                      {part.text}
                    </mark>
                  ) : (
                    <span key={i}>{part.text}</span>
                  ),
                )}
                {snippet.cutEnd ? " …" : null}
              </p>
            ) : null}
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 self-center text-[13px] font-semibold text-pine sm:inline-flex">
            Ouvrir
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </PressCard>
    </li>
  );
}
