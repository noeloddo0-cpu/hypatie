import type { Level } from "../types";
import { reorgChapters } from "../reorg";
import { applyDetailedSolutions } from "../corriges";

export const levels: Level[] = [
  {
    id: "seconde",
    name: "Seconde",
    shortName: "2de",
    year: "2026 – 2027",
    program: "Nouveau programme 2026",
    tagline: "Des bases solides pour toute la suite",
    description:
      "Logique, calcul algébrique, fonctions, géométrie repérée, statistiques et probabilités : le socle complet de la Seconde, avec le vocabulaire et les méthodes qui reviendront chaque année.",
    accent: "#2f6b4f",
    chapters: reorgChapters.seconde.map(applyDetailedSolutions),
  },
  {
    id: "premiere",
    name: "Première — spécialité maths",
    shortName: "1re spé",
    year: "2026 – 2027",
    program: "Nouveau programme 2026 · épreuve anticipée en juin 2027",
    tagline: "Second degré, dérivation, suites et probabilités",
    description:
      "Le programme de spécialité en vigueur à la rentrée 2026, avec l'épreuve anticipée de juin 2027 : 2 h, coefficient 2, sans calculatrice, 6 points d'automatismes et 14 points d'exercices.",
    accent: "#b4532a",
    chapters: reorgChapters.premiere.map(applyDetailedSolutions),
  },
  {
    id: "terminale",
    name: "Terminale — spécialité maths",
    shortName: "Tle spé",
    year: "2027 – 2028",
    program: "Nouveau programme 2027 (BO du 2 avril 2026)",
    tagline: "Analyse, intégration, espace et probabilités",
    description:
      "Le nouveau programme de spécialité de Terminale, applicable à la rentrée 2027 : limites, continuité, dérivation et convexité, ln et exp, calcul intégral, géométrie dans l'espace, combinatoire et échantillonnage.",
    accent: "#2b4c7e",
    chapters: reorgChapters.terminale.map(applyDetailedSolutions),
  },
  {
    id: "expertes",
    name: "Terminale — Maths expertes",
    shortName: "Expertes",
    year: "2027 – 2028",
    program: "Programme 2019 toujours en vigueur",
    tagline: "Complexes, arithmétique, matrices et graphes",
    description:
      "L'option Maths expertes : nombres complexes et géométrie, arithmétique (congruences, Bézout, Fermat), matrices et graphes, chaînes de Markov. Pour aller plus loin que la spécialité.",
    accent: "#6b3f7a",
    chapters: reorgChapters.expertes.map(applyDetailedSolutions),
  },
];
