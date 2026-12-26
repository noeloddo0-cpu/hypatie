import type { Chapter } from "../types";
import { corriges as c2ndeLogique } from "./2nde-logique";
import { corriges as c2ndeReels } from "./2nde-reels";
import { corriges as c2ndeArithmetique } from "./2nde-arithmetique";
import { corriges as c2ndeCalcul } from "./2nde-calcul";
import { corriges as c2ndeEquations } from "./2nde-equations";
import { corriges as c2ndeVecteurs } from "./2nde-vecteurs";
import { corriges as c2ndeDroites } from "./2nde-droites";
import { corriges as c2ndeFonctions } from "./2nde-fonctions";
import { corriges as c2ndeVariations } from "./2nde-variations";
import { corriges as c2ndeStatistiques } from "./2nde-statistiques";
import { corriges as c2ndeProbabilites } from "./2nde-probabilites";
import { corriges as c2ndePython } from "./2nde-python";
import { corriges as c1reSecondDegre } from "./1re-second-degre";
import { corriges as c1reSuites } from "./1re-suites";
import { corriges as c1reDerivation } from "./1re-derivation";
import { corriges as c1reEtudeFonctions } from "./1re-etude-fonctions";
import { corriges as c1reTrigonometrie } from "./1re-trigonometrie";
import { corriges as c1reProduitScalaire } from "./1re-produit-scalaire";
import { corriges as c1reProbabilitesConditionnelles } from "./1re-probabilites-conditionnelles";
import { corriges as c1reVariablesAleatoires } from "./1re-variables-aleatoires";
import { corriges as ctleSuitesLimites } from "./tle-suites-limites";
import { corriges as ctleContinuite } from "./tle-continuite";
import { corriges as ctleDerivationConvexite } from "./tle-derivation-convexite";
import { corriges as ctleLogarithme } from "./tle-logarithme";
import { corriges as ctleExponentielle } from "./tle-exponentielle";
import { corriges as ctleIntegration } from "./tle-integration";
import { corriges as ctleEspace } from "./tle-espace";
import { corriges as ctleProbabilites } from "./tle-probabilites";
import { corriges as cexpComplexesAlgebrique } from "./exp-complexes-algebrique";
import { corriges as cexpComplexesGeometrie } from "./exp-complexes-geometrie";
import { corriges as cexpArithmetiqueCongruences } from "./exp-arithmetique-congruences";
import { corriges as cexpArithmetiqueBezout } from "./exp-arithmetique-bezout";
import { corriges as cexpMatrices } from "./exp-matrices";
import { corriges as cexpGraphesMarkov } from "./exp-graphes-markov";

/**
 * Tous les corrigés détaillés (étape par étape), indexés par identifiant d'exercice.
 * Un corrigé par exercice, rédigé dans un fichier par chapitre.
 */
export const detailedSolutions: Record<string, string> = {
  ...c2ndeLogique,
  ...c2ndeReels,
  ...c2ndeArithmetique,
  ...c2ndeCalcul,
  ...c2ndeEquations,
  ...c2ndeVecteurs,
  ...c2ndeDroites,
  ...c2ndeFonctions,
  ...c2ndeVariations,
  ...c2ndeStatistiques,
  ...c2ndeProbabilites,
  ...c2ndePython,
  ...c1reSecondDegre,
  ...c1reSuites,
  ...c1reDerivation,
  ...c1reEtudeFonctions,
  ...c1reTrigonometrie,
  ...c1reProduitScalaire,
  ...c1reProbabilitesConditionnelles,
  ...c1reVariablesAleatoires,
  ...ctleSuitesLimites,
  ...ctleContinuite,
  ...ctleDerivationConvexite,
  ...ctleLogarithme,
  ...ctleExponentielle,
  ...ctleIntegration,
  ...ctleEspace,
  ...ctleProbabilites,
  ...cexpComplexesAlgebrique,
  ...cexpComplexesGeometrie,
  ...cexpArithmetiqueCongruences,
  ...cexpArithmetiqueBezout,
  ...cexpMatrices,
  ...cexpGraphesMarkov,
};

/**
 * Remplace la solution courte d'un exercice par son corrigé détaillé lorsqu'il existe.
 * Les énoncés, réponses attendues, indices et identifiants restent inchangés.
 */
export function applyDetailedSolutions(chapter: Chapter): Chapter {
  return {
    ...chapter,
    exercises: chapter.exercises.map((exercise) => {
      const detailed = detailedSolutions[exercise.id];
      return detailed ? { ...exercise, solution: detailed } : exercise;
    }),
  };
}
