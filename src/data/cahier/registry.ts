import type { CahierExerciseInput } from "./types";
import * as m0 from "./data/2nde-reels";
import * as m1 from "./data/2nde-calcul";
import * as m2 from "./data/2nde-pourcentages";
import * as m3 from "./data/2nde-fonctions";
import * as m4 from "./data/2nde-vecteurs";
import * as m5 from "./data/2nde-statistiques";
import * as m6 from "./data/2nde-probabilites";
import * as m7 from "./data/2nde-logique";
import * as m8 from "./data/2nde-python";
import * as m9 from "./data/1re-suites";
import * as m10 from "./data/1re-second-degre";
import * as m11 from "./data/1re-derivation";
import * as m12 from "./data/1re-etude-fonctions";
import * as m13 from "./data/1re-exponentielle";
import * as m14 from "./data/1re-trigonometrie";
import * as m15 from "./data/1re-produit-scalaire";
import * as m16 from "./data/1re-geometrie-reperee";
import * as m17 from "./data/1re-probabilites-conditionnelles";
import * as m18 from "./data/1re-variables-aleatoires";
import * as m19 from "./data/1re-logique";
import * as m20 from "./data/tle-suites-limites";
import * as m21 from "./data/tle-recurrence";
import * as m22 from "./data/tle-limites-fonctions";
import * as m23 from "./data/tle-continuite";
import * as m24 from "./data/tle-derivation-convexite";
import * as m25 from "./data/tle-logarithme";
import * as m26 from "./data/tle-trigonometrie";
import * as m27 from "./data/tle-primitives";
import * as m28 from "./data/tle-equations-differentielles";
import * as m29 from "./data/tle-integration";
import * as m30 from "./data/tle-combinatoire";
import * as m31 from "./data/tle-espace";
import * as m32 from "./data/tle-binomiale";
import * as m33 from "./data/tle-sommes-va";
import * as m34 from "./data/tle-concentration";
import * as m35 from "./data/exp-complexes-algebrique";
import * as m36 from "./data/exp-complexes-geometrie";
import * as m37 from "./data/exp-complexes-trigonometrie";
import * as m38 from "./data/exp-equations-polynomes";
import * as m39 from "./data/exp-arithmetique-bezout";
import * as m40 from "./data/exp-arithmetique-congruences";
import * as m41 from "./data/exp-matrices";
import * as m42 from "./data/exp-graphes";
import * as m43 from "./data/exp-markov";

/** Registre des chapitres du cahier disponibles. Fichier généré. */
export const bankByChapter: Record<string, Record<string, CahierExerciseInput[]>> = {
  "2nde-reels": m0.bank,
  "2nde-calcul": m1.bank,
  "2nde-pourcentages": m2.bank,
  "2nde-fonctions": m3.bank,
  "2nde-vecteurs": m4.bank,
  "2nde-statistiques": m5.bank,
  "2nde-probabilites": m6.bank,
  "2nde-logique": m7.bank,
  "2nde-python": m8.bank,
  "1re-suites": m9.bank,
  "1re-second-degre": m10.bank,
  "1re-derivation": m11.bank,
  "1re-etude-fonctions": m12.bank,
  "1re-exponentielle": m13.bank,
  "1re-trigonometrie": m14.bank,
  "1re-produit-scalaire": m15.bank,
  "1re-geometrie-reperee": m16.bank,
  "1re-probabilites-conditionnelles": m17.bank,
  "1re-variables-aleatoires": m18.bank,
  "1re-logique": m19.bank,
  "tle-suites-limites": m20.bank,
  "tle-recurrence": m21.bank,
  "tle-limites-fonctions": m22.bank,
  "tle-continuite": m23.bank,
  "tle-derivation-convexite": m24.bank,
  "tle-logarithme": m25.bank,
  "tle-trigonometrie": m26.bank,
  "tle-primitives": m27.bank,
  "tle-equations-differentielles": m28.bank,
  "tle-integration": m29.bank,
  "tle-combinatoire": m30.bank,
  "tle-espace": m31.bank,
  "tle-binomiale": m32.bank,
  "tle-sommes-va": m33.bank,
  "tle-concentration": m34.bank,
  "exp-complexes-algebrique": m35.bank,
  "exp-complexes-geometrie": m36.bank,
  "exp-complexes-trigonometrie": m37.bank,
  "exp-equations-polynomes": m38.bank,
  "exp-arithmetique-bezout": m39.bank,
  "exp-arithmetique-congruences": m40.bank,
  "exp-matrices": m41.bank,
  "exp-graphes": m42.bank,
  "exp-markov": m43.bank,
};

export const solutionsByChapter: Record<string, Record<string, string[]>> = {
  "2nde-reels": m0.solutions,
  "2nde-calcul": m1.solutions,
  "2nde-pourcentages": m2.solutions,
  "2nde-fonctions": m3.solutions,
  "2nde-vecteurs": m4.solutions,
  "2nde-statistiques": m5.solutions,
  "2nde-probabilites": m6.solutions,
  "2nde-logique": m7.solutions,
  "2nde-python": m8.solutions,
  "1re-suites": m9.solutions,
  "1re-second-degre": m10.solutions,
  "1re-derivation": m11.solutions,
  "1re-etude-fonctions": m12.solutions,
  "1re-exponentielle": m13.solutions,
  "1re-trigonometrie": m14.solutions,
  "1re-produit-scalaire": m15.solutions,
  "1re-geometrie-reperee": m16.solutions,
  "1re-probabilites-conditionnelles": m17.solutions,
  "1re-variables-aleatoires": m18.solutions,
  "1re-logique": m19.solutions,
  "tle-suites-limites": m20.solutions,
  "tle-recurrence": m21.solutions,
  "tle-limites-fonctions": m22.solutions,
  "tle-continuite": m23.solutions,
  "tle-derivation-convexite": m24.solutions,
  "tle-logarithme": m25.solutions,
  "tle-trigonometrie": m26.solutions,
  "tle-primitives": m27.solutions,
  "tle-equations-differentielles": m28.solutions,
  "tle-integration": m29.solutions,
  "tle-combinatoire": m30.solutions,
  "tle-espace": m31.solutions,
  "tle-binomiale": m32.solutions,
  "tle-sommes-va": m33.solutions,
  "tle-concentration": m34.solutions,
  "exp-complexes-algebrique": m35.solutions,
  "exp-complexes-geometrie": m36.solutions,
  "exp-complexes-trigonometrie": m37.solutions,
  "exp-equations-polynomes": m38.solutions,
  "exp-arithmetique-bezout": m39.solutions,
  "exp-arithmetique-congruences": m40.solutions,
  "exp-matrices": m41.solutions,
  "exp-graphes": m42.solutions,
  "exp-markov": m43.solutions,
};
