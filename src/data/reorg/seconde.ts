import type { TargetChapterSpec } from "./types";
import { cut, nouvelle, o, provisoire as prov } from "./types";
import { tout } from "./sources";

/**
 * Catalogue de la Seconde (programme 2026, BO MENE2602914A) : 9 chapitres.
 *
 * Les parties d'origine sont soit conservées telles quelles (`o`), soit
 * découpées entre plusieurs chapitres (`cut`, les sous-parties gardent leurs
 * identifiants d'origine), soit nouvelles (`nouvelle`, contenu rédigé à part).
 * L'arithmétique de l'ancien programme 2019 et la résolution de systèmes sont
 * conservées pour mémoire mais signalées « Hors programme 2026 ».
 */

export const secondeSpecs: TargetChapterSpec[] = [
  // -------------------------------------------------------------------------
  // 1. Nombres et calculs
  // -------------------------------------------------------------------------
  {
    id: "2nde-reels",
    levelId: "seconde",
    number: 1,
    title: "Nombres et calculs",
    subtitle: "Ensembles de nombres, puissances, racines, fractions et valeur absolue",
    theme: "Algèbre",
    trimester: 1,
    description:
      "Tout le calcul de la Seconde 2026 : ordre des réels, intervalles, puissances, notation scientifique, racines carrées, fractions algébriques et valeur absolue. L'arithmétique de l'ancien programme est conservée en annexe « hors programme 2026 ».",
    objectives: [
      "Reconnaître et utiliser les ensembles de nombres, les intervalles et les règles d'ordre",
      "Calculer avec les puissances, les puissances de dix et la notation scientifique",
      "Manipuler les racines carrées et rendre un dénominateur rationnel",
      "Simplifier des fractions algébriques et résoudre les équations de base avec valeur absolue",
      "Maîtriser les automatismes de calcul et contrôler un ordre de grandeur",
    ],
    exercisePools: ["2nde-reels", "2nde-arithmetique"],
    parts: [
      o("2nde-reels-p0"),
      o("2nde-reels-p1"),
      o("2nde-reels-p2"),
      o("2nde-reels-p3"),
      o("2nde-reels-p4"),
      o("2nde-calcul-p1"),
      o("2nde-calcul-p2"),
      o("2nde-calcul-p5"),
      o("2nde-calcul-p6"),
      o("2nde-calcul-p7"),
      o("2nde-reels-p6"),
      o("2nde-reels-p7"),
      nouvelle(
        "2nde-reels-automatismes",
        prov(
          "Automatismes : calculer vite et juste",
          "réflexes de calcul mental, ordres de grandeur et contrôle d'un résultat",
        ),
      ),
      o("2nde-reels-p8"),
      o("2nde-reels-p9"),
      cut("2nde-calcul-p10", "2nde-reels-approf-nombres", "Approfondissement — nombres et calculs", "approfondissement", [
        1, 2, 3, 5,
      ]),
      o("2nde-reels-p10"),
      cut("2nde-calcul-p11", "2nde-reels-formulaire-nombres", "Formulaire — nombres et calculs", "formulaire", [
        0, 1, 3, 4, 5,
      ]),
      // Arithmétique de l'ancien programme 2019, conservée « hors programme 2026 ».
      o("2nde-arithmetique-p0", { legacy: true }),
      o("2nde-arithmetique-p1", { legacy: true }),
      o("2nde-arithmetique-p2", { legacy: true }),
      o("2nde-arithmetique-p3", { legacy: true }),
      o("2nde-arithmetique-p4", { legacy: true }),
      o("2nde-arithmetique-p5", { legacy: true }),
      o("2nde-arithmetique-p6", { legacy: true }),
      o("2nde-arithmetique-p7", { legacy: true }),
      o("2nde-arithmetique-p8", { legacy: true }),
      o("2nde-arithmetique-p9", { legacy: true }),
      o("2nde-arithmetique-p10", { legacy: true }),
      o("2nde-arithmetique-p11", { legacy: true }),
    ],
  },

  // -------------------------------------------------------------------------
  // 2. Calcul littéral et équations
  // -------------------------------------------------------------------------
  {
    id: "2nde-calcul",
    levelId: "seconde",
    number: 2,
    title: "Calcul littéral et équations",
    subtitle: "Développer, factoriser, résoudre équations et inéquations",
    theme: "Algèbre",
    trimester: 1,
    description:
      "Développer et factoriser avec les identités remarquables, résoudre équations et inéquations du premier degré, étudier le signe d'un produit ou d'un quotient et manier les tableaux de signes. Les systèmes linéaires de l'ancien programme sont conservés en annexe « hors programme 2026 ».",
    objectives: [
      "Développer et factoriser une expression algébrique",
      "Résoudre une équation du premier degré, une équation produit nul ou une équation quotient",
      "Résoudre une inéquation et écrire l'ensemble des solutions sous forme d'intervalle",
      "Étudier le signe d'un produit ou d'un quotient à l'aide d'un tableau de signes",
      "Résoudre les équations et inéquations de base avec valeur absolue",
    ],
    exercisePools: ["2nde-calcul", "2nde-equations"],
    parts: [
      o("2nde-calcul-p0"),
      o("2nde-calcul-p3"),
      o("2nde-calcul-p4"),
      o("2nde-calcul-p8"),
      o("2nde-reels-p5"),
      o("2nde-equations-p0"),
      o("2nde-equations-p1"),
      o("2nde-equations-p2"),
      o("2nde-equations-p3"),
      o("2nde-equations-p4"),
      o("2nde-equations-p5"),
      o("2nde-equations-p6"),
      o("2nde-equations-p7"),
      o("2nde-equations-p8"),
      // Systèmes linéaires : hors programme 2026.
      o("2nde-droites-p6", { legacy: true }),
      o("2nde-droites-p7", { legacy: true }),
      o("2nde-droites-p8", { legacy: true }),
      o("2nde-calcul-p9"),
      o("2nde-equations-p9", { title: "Erreurs fréquentes et pièges — équations et inéquations" }),
      cut("2nde-calcul-p10", "2nde-calcul-approf-litteral", "Approfondissement — calcul littéral et équations", "approfondissement", [
        0, 4, 6,
      ]),
      o("2nde-equations-p10"),
      cut("2nde-calcul-p11", "2nde-calcul-formulaire-litteral", "Formulaire — calcul littéral et équations", "formulaire", [
        2, 6,
      ]),
      o("2nde-equations-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 3. Pourcentages et évolutions
  // -------------------------------------------------------------------------
  {
    id: "2nde-pourcentages",
    levelId: "seconde",
    number: 3,
    title: "Pourcentages et évolutions",
    subtitle: "Proportions, taux d'évolution et coefficient multiplicateur",
    theme: "Probabilités",
    trimester: 2,
    description:
      "Calculer des proportions et des pourcentages, appliquer un taux d'évolution, enchaîner plusieurs évolutions et revenir à la valeur initiale grâce au coefficient multiplicateur.",
    objectives: [
      "Calculer une proportion, un pourcentage et une moyenne pondérée",
      "Associer un taux d'évolution à son coefficient multiplicateur",
      "Enchaîner des évolutions successives et déterminer une évolution réciproque",
      "Interpréter des points de pourcentage et des indices",
    ],
    parts: [
      cut("2nde-statistiques-p2", "2nde-pourcentages-p0", "Proportions, pourcentages et moyenne pondérée", "cours", [
        0, 1, 2, 3, 4,
      ]),
      cut(
        "2nde-statistiques-p3",
        "2nde-pourcentages-p1",
        "Taux d'évolution, coefficient multiplicateur et évolutions successives",
        "cours",
        [0, 1, 2, 3, 4],
      ),
      nouvelle(
        "2nde-pourcentages-p2",
        prov(
          "Évolutions enchaînées, évolution réciproque et taux global",
          "évolutions successives, coefficient multiplicateur global, évolution réciproque et taux d'évolution moyen",
        ),
      ),
      nouvelle(
        "2nde-pourcentages-p3",
        prov(
          "Points de pourcentage, indices et problèmes économiques",
          "interpréter un taux d'évolution, comparer deux évolutions, indices base 100 et problèmes de synthèse",
        ),
      ),
      cut("2nde-statistiques-p11", "2nde-pourcentages-p4", "Formulaire — pourcentages et évolutions", "formulaire", [
        1, 3,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 4. Fonctions
  // -------------------------------------------------------------------------
  {
    id: "2nde-fonctions",
    levelId: "seconde",
    number: 4,
    title: "Fonctions",
    subtitle: "Notion de fonction, courbes, fonctions de référence et variations",
    theme: "Analyse",
    trimester: 2,
    description:
      "Lire une courbe, calculer une image ou un antécédent, étudier les fonctions de référence (affine, carré, cube, inverse, racine carrée, valeur absolue), démontrer un sens de variation et résoudre graphiquement équations et inéquations.",
    objectives: [
      "Déterminer l'image ou les antécédents d'un nombre par une fonction",
      "Reconnaître et étudier les fonctions de référence",
      "Démontrer qu'une fonction est croissante ou décroissante",
      "Dresser un tableau de variations et repérer les extremums",
      "Résoudre graphiquement une équation ou une inéquation",
    ],
    exercisePools: ["2nde-fonctions", "2nde-variations"],
    parts: [
      o("2nde-fonctions-p0"),
      o("2nde-fonctions-p1"),
      o("2nde-fonctions-p2"),
      o("2nde-fonctions-p3"),
      o("2nde-variations-p0"),
      o("2nde-variations-p1"),
      o("2nde-variations-p2"),
      o("2nde-variations-p3"),
      o("2nde-variations-p4"),
      o("2nde-variations-p5"),
      o("2nde-variations-p6"),
      o("2nde-fonctions-p4"),
      o("2nde-fonctions-p5"),
      o("2nde-fonctions-p6"),
      o("2nde-fonctions-p7"),
      o("2nde-fonctions-p8"),
      o("2nde-variations-p8"),
      o("2nde-fonctions-p9"),
      o("2nde-variations-p9", { title: "Erreurs fréquentes et pièges — variations et signe" }),
      o("2nde-fonctions-p10"),
      o("2nde-variations-p10"),
      o("2nde-fonctions-p11"),
      o("2nde-variations-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 5. Géométrie et vecteurs
  // -------------------------------------------------------------------------
  {
    id: "2nde-vecteurs",
    levelId: "seconde",
    number: 5,
    title: "Géométrie et vecteurs",
    subtitle: "Vecteurs, coordonnées, équations de droites et configurations du plan",
    theme: "Géométrie",
    trimester: 2,
    description:
      "Vecteurs, somme et relation de Chasles, colinéarité, coordonnées, norme et déterminant, puis équations réduites et cartésiennes de droites, vecteurs directeurs et normaux, positions relatives.",
    objectives: [
      "Calculer avec les vecteurs : somme, multiplication par un réel, coordonnées, norme",
      "Utiliser la colinéarité et le déterminant pour démontrer un alignement ou un parallélisme",
      "Déterminer une équation cartésienne ou réduite de droite",
      "Étudier la position relative de deux droites",
    ],
    exercisePools: ["2nde-vecteurs", "2nde-droites"],
    parts: [
      o("2nde-vecteurs-p0"),
      o("2nde-vecteurs-p1"),
      o("2nde-vecteurs-p2"),
      o("2nde-vecteurs-p3"),
      o("2nde-vecteurs-p4"),
      o("2nde-vecteurs-p5"),
      o("2nde-vecteurs-p6"),
      o("2nde-vecteurs-p7"),
      o("2nde-vecteurs-p8"),
      o("2nde-droites-p0"),
      o("2nde-droites-p1"),
      o("2nde-droites-p2"),
      o("2nde-droites-p3"),
      o("2nde-droites-p4"),
      o("2nde-droites-p5"),
      o("2nde-vecteurs-p9"),
      o("2nde-droites-p9", { title: "Erreurs fréquentes et pièges — droites du plan" }),
      o("2nde-vecteurs-p10"),
      o("2nde-droites-p10"),
      o("2nde-vecteurs-p11"),
      o("2nde-droites-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 6. Statistiques
  // -------------------------------------------------------------------------
  {
    id: "2nde-statistiques",
    levelId: "seconde",
    number: 6,
    title: "Statistiques",
    subtitle: "Indicateurs, dispersion, séries en classes et croisement de variables",
    theme: "Probabilités",
    trimester: 2,
    description:
      "Décrire une série statistique : effectifs, position (moyenne, médiane, quartiles), dispersion (étendue, écart interquartile, écart type), séries regroupées en classes, comparaison de deux séries et croisement de deux variables qualitatives.",
    objectives: [
      "Calculer et interpréter les indicateurs de position et de dispersion d'une série",
      "Estimer médiane et quartiles d'une série regroupée en classes",
      "Comparer deux séries statistiques et choisir les indicateurs pertinents",
      "Étudier un tableau croisé d'effectifs et comparer des sous-populations",
    ],
    exercisePools: ["2nde-statistiques"],
    parts: [
      o("2nde-statistiques-p0"),
      o("2nde-statistiques-p1"),
      o("2nde-statistiques-p4"),
      o("2nde-statistiques-p5"),
      o("2nde-statistiques-p6"),
      o("2nde-statistiques-p7"),
      o("2nde-statistiques-p8"),
      nouvelle(
        "2nde-statistiques-croisement",
        prov(
          "Deux variables qualitatives : tableaux croisés et profils",
          "tableau de contingence, effectifs marginaux, profils en ligne et en colonne",
        ),
      ),
      nouvelle(
        "2nde-statistiques-comparaison",
        prov(
          "Comparer deux sous-populations et interpréter",
          "comparaison de profils, écart entre deux distributions et rédaction d'une conclusion",
        ),
      ),
      o("2nde-statistiques-p9"),
      o("2nde-statistiques-p10"),
      cut("2nde-statistiques-p11", "2nde-statistiques-formulaire", "Formulaire — statistiques", "formulaire", [
        0, 2, 4, 5, 6, 7, 8,
      ]),
      nouvelle(
        "2nde-statistiques-formulaire-croisement",
        prov(
          "Formulaire — croisement de deux variables qualitatives",
          "effectifs marginaux, profils, lecture d'un tableau croisé",
          "formulaire",
        ),
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 7. Probabilités
  // -------------------------------------------------------------------------
  {
    id: "2nde-probabilites",
    levelId: "seconde",
    number: 7,
    title: "Probabilités",
    subtitle: "Modéliser, calculer et interpréter une probabilité",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Expériences aléatoires, événements, probabilités conditionnelles, arbres pondérés, formule des probabilités totales, indépendance et tableaux croisés.",
    objectives: [
      "Modéliser une expérience aléatoire et calculer une probabilité",
      "Utiliser un arbre pondéré, la formule des probabilités totales et la formule de Bayes",
      "Reconnaître deux événements indépendants",
      "Exploiter un tableau croisé d'effectifs",
    ],
    exercisePools: ["2nde-probabilites"],
    parts: tout("2nde-probabilites"),
  },

  // -------------------------------------------------------------------------
  // 8. Logique et ensembles
  // -------------------------------------------------------------------------
  {
    id: "2nde-logique",
    levelId: "seconde",
    number: 8,
    title: "Logique et ensembles",
    subtitle: "Raisonner, quantifier, démontrer",
    theme: "Transversal",
    trimester: 1,
    description:
      "Le langage commun de toutes les mathématiques : ensembles, propositions, quantificateurs, implication, contraposée, équivalence et grandes méthodes de démonstration.",
    objectives: [
      "Utiliser les quantificateurs « pour tout » et « il existe » et savoir les nier",
      "Distinguer implication, réciproque et contraposée",
      "Rédiger une démonstration directe, par contraposée, par l'absurde ou par disjonction de cas",
      "Manipuler réunion, intersection, complémentaire et produit cartésien",
    ],
    exercisePools: ["2nde-logique"],
    parts: tout("2nde-logique"),
  },

  // -------------------------------------------------------------------------
  // 9. Algorithmique et Python
  // -------------------------------------------------------------------------
  {
    id: "2nde-python",
    levelId: "seconde",
    number: 9,
    title: "Algorithmique et Python",
    subtitle: "Programmer pour calculer, simuler et vérifier",
    theme: "Algorithmique",
    trimester: 3,
    description:
      "Variables, types, conditions, boucles, fonctions et listes en Python, avec les algorithmes classiques et la simulation d'expériences aléatoires.",
    objectives: [
      "Écrire et exécuter un programme Python simple",
      "Traduire un algorithme en langage Python",
      "Programmer une condition, une boucle et une fonction",
      "Simuler une expérience aléatoire et interpréter le résultat",
    ],
    exercisePools: ["2nde-python"],
    parts: tout("2nde-python"),
  },
];
