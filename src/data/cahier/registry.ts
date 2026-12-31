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
import * as m20 from "./data/1re-python";
import * as m21 from "./data/tle-suites-limites";
import * as m22 from "./data/tle-recurrence";
import * as m23 from "./data/tle-limites-fonctions";
import * as m24 from "./data/tle-continuite";
import * as m25 from "./data/tle-derivation-convexite";
import * as m26 from "./data/tle-logarithme";
import * as m27 from "./data/tle-trigonometrie";
import * as m28 from "./data/tle-primitives";
import * as m29 from "./data/tle-equations-differentielles";
import * as m30 from "./data/tle-integration";
import * as m31 from "./data/tle-combinatoire";
import * as m32 from "./data/tle-espace";
import * as m33 from "./data/tle-binomiale";
import * as m34 from "./data/tle-sommes-va";
import * as m35 from "./data/tle-concentration";
import * as m36 from "./data/tle-logique-algorithmique";
import * as m37 from "./data/exp-complexes-algebrique";
import * as m38 from "./data/exp-complexes-geometrie";
import * as m39 from "./data/exp-complexes-trigonometrie";
import * as m40 from "./data/exp-equations-polynomes";
import * as m41 from "./data/exp-arithmetique-bezout";
import * as m42 from "./data/exp-arithmetique-congruences";
import * as m43 from "./data/exp-matrices";
import * as m44 from "./data/exp-graphes";
import * as m45 from "./data/exp-markov";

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
  "1re-python": m20.bank,
  "tle-suites-limites": m21.bank,
  "tle-recurrence": m22.bank,
  "tle-limites-fonctions": m23.bank,
  "tle-continuite": m24.bank,
  "tle-derivation-convexite": m25.bank,
  "tle-logarithme": m26.bank,
  "tle-trigonometrie": m27.bank,
  "tle-primitives": m28.bank,
  "tle-equations-differentielles": m29.bank,
  "tle-integration": m30.bank,
  "tle-combinatoire": m31.bank,
  "tle-espace": m32.bank,
  "tle-binomiale": m33.bank,
  "tle-sommes-va": m34.bank,
  "tle-concentration": m35.bank,
  "tle-logique-algorithmique": m36.bank,
  "exp-complexes-algebrique": m37.bank,
  "exp-complexes-geometrie": m38.bank,
  "exp-complexes-trigonometrie": m39.bank,
  "exp-equations-polynomes": m40.bank,
  "exp-arithmetique-bezout": m41.bank,
  "exp-arithmetique-congruences": m42.bank,
  "exp-matrices": m43.bank,
  "exp-graphes": m44.bank,
  "exp-markov": m45.bank,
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
  "1re-python": m20.solutions,
  "tle-suites-limites": m21.solutions,
  "tle-recurrence": m22.solutions,
  "tle-limites-fonctions": m23.solutions,
  "tle-continuite": m24.solutions,
  "tle-derivation-convexite": m25.solutions,
  "tle-logarithme": m26.solutions,
  "tle-trigonometrie": m27.solutions,
  "tle-primitives": m28.solutions,
  "tle-equations-differentielles": m29.solutions,
  "tle-integration": m30.solutions,
  "tle-combinatoire": m31.solutions,
  "tle-espace": m32.solutions,
  "tle-binomiale": m33.solutions,
  "tle-sommes-va": m34.solutions,
  "tle-concentration": m35.solutions,
  "tle-logique-algorithmique": m36.solutions,
  "exp-complexes-algebrique": m37.solutions,
  "exp-complexes-geometrie": m38.solutions,
  "exp-complexes-trigonometrie": m39.solutions,
  "exp-equations-polynomes": m40.solutions,
  "exp-arithmetique-bezout": m41.solutions,
  "exp-arithmetique-congruences": m42.solutions,
  "exp-matrices": m43.solutions,
  "exp-graphes": m44.solutions,
  "exp-markov": m45.solutions,
};
