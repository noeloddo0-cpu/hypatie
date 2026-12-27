import type { TargetChapterSpec } from "./types";
import { cut, nouvelle, o } from "./types";
import { tout } from "./sources";
import { nouvellesSections } from "./nouvelles";

/**
 * Catalogue de la Première — spécialité mathématiques (programme 2026, BO
 * MENE2602917A) : 12 chapitres.
 *
 * Nouveautés du programme 2026 prises en compte : la fonction exponentielle
 * arrive en Première (avec le nombre e, la dérivée de $t \mapsto \mathrm{e}^{at}$
 * et la modélisation) ; la récurrence part en Terminale ; la trigonométrie de
 * Première se limite au cercle trigonométrique, aux radians et à cosinus/sinus
 * (équations et formules d'addition partent en Terminale) ; la loi binomiale
 * part en Terminale ; la notion de liste et la linéarité de l'espérance
 * entrent en Première ; deux chapitres transversaux sont ajoutés (logique et
 * démonstration, algorithmique et Python).
 *
 * Les parties nouvelles (`nouvelle`) portent un contenu provisoire, rédigé
 * en phase 4.
 */
export const premiereSpecs: TargetChapterSpec[] = [
  // -------------------------------------------------------------------------
  // 1. Suites numériques
  // -------------------------------------------------------------------------
  {
    id: "1re-suites",
    levelId: "premiere",
    number: 1,
    title: "Suites numériques",
    subtitle: "Définitions, variations, suites arithmétiques et géométriques, sommes et modélisation",
    theme: "Analyse",
    trimester: 1,
    description:
      "Découvrir les suites numériques : modes de génération, sens de variation, suites arithmétiques et géométriques, sommes de termes, bornes et modélisation de phénomènes discrets. La récurrence est étudiée en Terminale ; ici, on conjecture la limite d'une suite dans des cas simples.",
    objectives: [
      "Calculer des termes d'une suite définie explicitement ou par une relation de récurrence",
      "Étudier le sens de variation d'une suite (différence, quotient, fonction associée)",
      "Utiliser le terme général et la somme des termes d'une suite arithmétique ou géométrique",
      "Modéliser un phénomène discret à croissance linéaire ou exponentielle",
      "Conjecturer, dans des cas simples, la limite éventuelle d'une suite",
    ],
    exercisePools: ["1re-suites"],
    parts: [
      o("1re-suites-p0"),
      o("1re-suites-p1"),
      o("1re-suites-p2"),
      o("1re-suites-p3"),
      o("1re-suites-p4"),
      o("1re-suites-p5"),
      o("1re-suites-p6"),
      nouvelle("1re-suites-limites-intuitives", nouvellesSections["1re-suites-limites-intuitives"]),
      o("1re-suites-p8"),
      o("1re-suites-p9"),
      cut("1re-suites-p10", "1re-suites-approf", "Approfondissement — suites arithmético-géométriques et convergence", "approfondissement", [
        0, 1, 3, 4, 5, 6,
      ]),
      cut("1re-suites-p11", "1re-suites-formulaire", "Formulaire — suites numériques", "formulaire", [0, 1, 2, 3, 5]),
    ],
  },

  // -------------------------------------------------------------------------
  // 2. Second degré
  // -------------------------------------------------------------------------
  {
    id: "1re-second-degre",
    levelId: "premiere",
    number: 2,
    title: "Second degré : trinômes et paraboles",
    subtitle: "Forme canonique, discriminant, factorisation et signe",
    theme: "Algèbre",
    trimester: 1,
    description:
      "Étudier les fonctions polynômes du second degré sous leurs trois formes (développée, canonique, factorisée) : discriminant, racines, somme et produit des racines, signe, inéquations, optimisation et problèmes à paramètre.",
    objectives: [
      "Passer d'une forme à l'autre et reconnaître la forme adaptée à une question",
      "Résoudre une équation du second degré et factoriser un trinôme",
      "Étudier le signe d'un trinôme et résoudre une inéquation du second degré",
      "Utiliser les relations somme-produit et les racines évidentes",
      "Résoudre un problème d'optimisation ou une question avec paramètre",
    ],
    exercisePools: ["1re-second-degre"],
    parts: tout("1re-second-degre"),
  },

  // -------------------------------------------------------------------------
  // 3. Dérivation
  // -------------------------------------------------------------------------
  {
    id: "1re-derivation",
    levelId: "premiere",
    number: 3,
    title: "Dérivation et tangentes",
    subtitle: "Nombre dérivé, fonction dérivée, règles de calcul et applications",
    theme: "Analyse",
    trimester: 1,
    description:
      "Point de vue local (taux de variation, nombre dérivé, tangente, approximation affine) puis global (fonction dérivée, dérivées de référence, somme, produit, quotient, puissances et composée affine). Le programme 2026 ajoute l'étude de la dérivabilité de la fonction valeur absolue en 0.",
    objectives: [
      "Calculer un taux de variation et un nombre dérivé, interpréter graphiquement",
      "Déterminer l'équation de la tangente en un point et calculer une approximation affine",
      "Calculer la dérivée d'une fonction à l'aide des formules d'opération",
      "Étudier la dérivabilité d'une fonction en un point (cas de la fonction valeur absolue en 0)",
      "Étudier le sens de variation d'une fonction à partir du signe de sa dérivée",
    ],
    exercisePools: ["1re-derivation"],
    parts: [
      o("1re-derivation-p0"),
      o("1re-derivation-p1"),
      o("1re-derivation-p2"),
      nouvelle("1re-derivation-derivabilite", nouvellesSections["1re-derivation-derivabilite"]),
      o("1re-derivation-p3"),
      o("1re-derivation-p4"),
      o("1re-derivation-p5"),
      o("1re-derivation-p6"),
      o("1re-derivation-p7"),
      o("1re-derivation-p8"),
      o("1re-derivation-p9"),
      o("1re-derivation-p10"),
      o("1re-derivation-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 4. Étude des fonctions
  // -------------------------------------------------------------------------
  {
    id: "1re-etude-fonctions",
    levelId: "premiere",
    number: 4,
    title: "Étude des fonctions",
    subtitle: "Variations, extremums, symétries, optimisation et théorème des valeurs intermédiaires",
    theme: "Analyse",
    trimester: 2,
    description:
      "Lire une fonction à travers sa dérivée : sens de variation, extremums locaux et globaux, étude complète et tableau de variations, fonctions rationnelles et racines carrées, résolution d'équations par le TVI, optimisation et encadrements. Le programme 2026 ajoute l'étude des fonctions paires et impaires et l'exploitation des symétries.",
    objectives: [
      "Déterminer le sens de variation d'une fonction dérivable et ses extremums",
      "Mener une étude complète de fonction et dresser son tableau de variations",
      "Exploiter la parité ou l'imparité d'une fonction pour réduire le domaine d'étude",
      "Résoudre une équation ou une inéquation à l'aide des variations (TVI)",
      "Résoudre un problème d'optimisation et établir une inégalité",
    ],
    exercisePools: ["1re-etude-fonctions"],
    parts: [
      o("1re-etude-fonctions-p0"),
      o("1re-etude-fonctions-p1"),
      o("1re-etude-fonctions-p2"),
      o("1re-etude-fonctions-p3"),
      o("1re-etude-fonctions-p4"),
      o("1re-etude-fonctions-p5"),
      o("1re-etude-fonctions-p6"),
      o("1re-etude-fonctions-p7"),
      o("1re-etude-fonctions-p8"),
      o("2nde-variations-p7"),
      nouvelle("1re-etude-fonctions-symetries", nouvellesSections["1re-etude-fonctions-symetries"]),
      o("1re-etude-fonctions-p9"),
      o("1re-etude-fonctions-p10"),
      o("1re-etude-fonctions-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 5. Fonction exponentielle
  // -------------------------------------------------------------------------
  {
    id: "1re-exponentielle",
    levelId: "premiere",
    number: 5,
    title: "Fonction exponentielle",
    subtitle: "Du nombre e aux propriétés algébriques, à la dérivée et à la modélisation",
    theme: "Analyse",
    trimester: 2,
    description:
      "La fonction exponentielle entre en Première en 2026 : définition comme unique fonction dérivable vérifiant $f' = f$ et $f(0) = 1$, propriétés algébriques, nombre e, signe et variations, dérivée de $t \\mapsto \\mathrm{e}^{at}$, lien avec les suites géométriques et modélisation des croissances et décroissances exponentielles.",
    objectives: [
      "Connaître la définition de la fonction exponentielle et le nombre e",
      "Transformer une expression à l'aide des propriétés algébriques de l'exponentielle",
      "Calculer la dérivée de $t \\mapsto \\mathrm{e}^{at}$ et étudier les variations d'une fonction exponentielle",
      "Résoudre une équation ou une inéquation simple faisant intervenir l'exponentielle",
      "Modéliser une situation par une croissance ou une décroissance exponentielle",
    ],
    parts: [
      o("tle-exponentielle-p0"),
      o("tle-exponentielle-p1"),
      o("tle-exponentielle-p2"),
      nouvelle("1re-exponentielle-nombre-e", nouvellesSections["1re-exponentielle-nombre-e"]),
      cut("tle-exponentielle-p3", "1re-exponentielle-etude", "Étude de la fonction exponentielle : dérivée, variations et courbe", "cours", [
        0, 3,
      ]),
      nouvelle("1re-exponentielle-derivee-ax", nouvellesSections["1re-exponentielle-derivee-ax"]),
      o("tle-exponentielle-p6"),
      cut(
        "tle-exponentielle-p7",
        "1re-exponentielle-suites-geometriques",
        "Suites géométriques et lien avec la fonction exponentielle",
        "cours",
        [0, 2],
      ),
      cut("tle-exponentielle-p8", "1re-exponentielle-signe", "Signe de $\\mathrm{e}^x - a$ et résolution d'inéquations", "cours", [0]),
      nouvelle("1re-exponentielle-modelisation", nouvellesSections["1re-exponentielle-modelisation"]),
      o("tle-exponentielle-p9"),
      cut("tle-exponentielle-p10", "1re-exponentielle-approf", "Approfondissement — nombre e et fonction exponentielle", "approfondissement", [
        0, 3, 5, 6,
      ]),
      cut("tle-exponentielle-p11", "1re-exponentielle-formulaire", "Formulaire — fonction exponentielle", "formulaire", [
        0, 1, 2, 3, 5, 6,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 6. Trigonométrie
  // -------------------------------------------------------------------------
  {
    id: "1re-trigonometrie",
    levelId: "premiere",
    number: 6,
    title: "Trigonométrie",
    subtitle: "Cercle trigonométrique, radians, cosinus et sinus d'un réel",
    theme: "Géométrie",
    trimester: 2,
    description:
      "Le cercle trigonométrique, l'enroulement de la droite réelle, la mesure des angles en radians, le cosinus et le sinus d'un réel, les valeurs remarquables et les angles associés. Les équations trigonométriques, les formules d'addition et les fonctions sinus et cosinus sont étudiées en Terminale.",
    objectives: [
      "Repérer un point sur le cercle trigonométrique et convertir degrés et radians",
      "Déterminer le cosinus et le sinus d'un réel et connaître les valeurs remarquables",
      "Utiliser les symétries du cercle pour reconnaître les angles associés",
      "Calculer une longueur d'arc et le périmètre d'un secteur",
      "Relier cosinus et sinus d'un réel à ceux d'un triangle rectangle",
    ],
    exercisePools: ["1re-trigonometrie"],
    parts: [
      o("1re-trigonometrie-p0"),
      o("1re-trigonometrie-p1"),
      o("1re-trigonometrie-p2"),
      o("1re-trigonometrie-p3"),
      nouvelle("1re-trigonometrie-longueur-arc", nouvellesSections["1re-trigonometrie-longueur-arc"]),
      nouvelle("1re-trigonometrie-triangle-rectangle", nouvellesSections["1re-trigonometrie-triangle-rectangle"]),
      o("1re-trigonometrie-p8"),
      cut("1re-trigonometrie-p9", "1re-trigonometrie-approf", "Approfondissement — radians, dérivabilité et inégalités trigonométriques", "approfondissement", [
        0, 1,
      ]),
      cut("1re-trigonometrie-p10", "1re-trigonometrie-formulaire", "Formulaire — cercle trigonométrique et angles", "formulaire", [
        0, 1, 2,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 7. Produit scalaire
  // -------------------------------------------------------------------------
  {
    id: "1re-produit-scalaire",
    levelId: "premiere",
    number: 7,
    title: "Produit scalaire dans le plan",
    subtitle: "Projections, angles, longueurs et configurations",
    theme: "Géométrie",
    trimester: 3,
    description:
      "Définitions du produit scalaire (angle, projection), bilinéarité, expression analytique, orthogonalité, angles, théorème d'Al-Kashi, médiane, ensembles de points définis par $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = k$ et synthèse sur le choix de l'outil.",
    objectives: [
      "Calculer un produit scalaire par l'angle, la projection, les coordonnées ou les normes",
      "Démontrer une orthogonalité et calculer un angle ou une longueur",
      "Utiliser le théorème d'Al-Kashi et la médiane",
      "Déterminer un ensemble de points défini par une égalité de produit scalaire",
      "Choisir l'outil adapté à une configuration géométrique",
    ],
    exercisePools: ["1re-produit-scalaire"],
    parts: [
      o("1re-produit-scalaire-p0"),
      o("1re-produit-scalaire-p1"),
      o("1re-produit-scalaire-p2"),
      o("1re-produit-scalaire-p3"),
      o("1re-produit-scalaire-p4"),
      o("1re-produit-scalaire-p5"),
      o("1re-produit-scalaire-p6"),
      o("1re-produit-scalaire-p8"),
      o("1re-produit-scalaire-p9"),
      o("1re-produit-scalaire-p10"),
      o("1re-produit-scalaire-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 8. Géométrie repérée
  // -------------------------------------------------------------------------
  {
    id: "1re-geometrie-reperee",
    levelId: "premiere",
    number: 8,
    title: "Géométrie repérée",
    subtitle: "Vecteur normal, équations cartésiennes, projeté orthogonal, distances et cercles",
    theme: "Géométrie",
    trimester: 3,
    description:
      "Dans un repère orthonormé : vecteur normal à une droite, équations cartésiennes, projeté orthogonal d'un point sur une droite, distance d'un point à une droite, équations et reconnaissance des cercles, ensembles de points et configurations.",
    objectives: [
      "Déterminer une équation cartésienne d'une droite connaissant un point et un vecteur normal",
      "Déterminer les coordonnées du projeté orthogonal d'un point sur une droite",
      "Déterminer l'équation d'un cercle donné par son centre et son rayon, et reconnaître une équation de cercle",
      "Calculer la distance d'un point à une droite",
      "Utiliser un repère orthonormé pour étudier une configuration ou un ensemble de points",
    ],
    parts: [
      cut("1re-produit-scalaire-p7", "1re-geometrie-reperee-p0", "Vecteur normal, équations de droites et cercles", "cours", [0, 1, 2, 3]),
      nouvelle("1re-geometrie-reperee-p1", nouvellesSections["1re-geometrie-reperee-p1"]),
      nouvelle("1re-geometrie-reperee-p2", nouvellesSections["1re-geometrie-reperee-p2"]),
      nouvelle("1re-geometrie-reperee-p3", nouvellesSections["1re-geometrie-reperee-p3"]),
      nouvelle("1re-geometrie-reperee-p4", nouvellesSections["1re-geometrie-reperee-p4"]),
      nouvelle("1re-geometrie-reperee-p5", nouvellesSections["1re-geometrie-reperee-p5"]),
      nouvelle("1re-geometrie-reperee-p6", nouvellesSections["1re-geometrie-reperee-p6"]),
    ],
  },

  // -------------------------------------------------------------------------
  // 9. Probabilités conditionnelles
  // -------------------------------------------------------------------------
  {
    id: "1re-probabilites-conditionnelles",
    levelId: "premiere",
    number: 9,
    title: "Probabilités conditionnelles",
    subtitle: "Conditionnement, arbres pondérés, indépendance et formules de Bayes",
    theme: "Probabilités",
    trimester: 2,
    description:
      "Probabilité conditionnelle, arbres pondérés et formule des probabilités composées, formule des probabilités totales, indépendance de deux événements, formule de Bayes, répétition d'expériences identiques et indépendantes et tableaux à double entrée.",
    objectives: [
      "Calculer une probabilité conditionnelle et utiliser la formule des probabilités composées",
      "Traduire un énoncé par un arbre pondéré et appliquer la formule des probabilités totales",
      "Justifier ou utiliser l'indépendance de deux événements",
      "Appliquer la formule de Bayes et interpréter une probabilité inverse",
      "Représenter une répétition d'épreuves indépendantes par un arbre ou un tableau",
    ],
    exercisePools: ["1re-probabilites-conditionnelles"],
    parts: tout("1re-probabilites-conditionnelles"),
  },

  // -------------------------------------------------------------------------
  // 10. Variables aléatoires
  // -------------------------------------------------------------------------
  {
    id: "1re-variables-aleatoires",
    levelId: "premiere",
    number: 10,
    title: "Variables aléatoires",
    subtitle: "Loi de probabilité, espérance, variance et jeux équitables",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Variable aléatoire réelle, loi de probabilité, espérance, variance et écart type, formule de König-Huygens, linéarité de l'espérance et utilisation de l'espérance pour analyser un jeu équitable. La loi binomiale est étudiée en Terminale.",
    objectives: [
      "Modéliser une expérience aléatoire par une variable aléatoire réelle",
      "Déterminer et présenter la loi de probabilité d'une variable aléatoire",
      "Calculer et interpréter l'espérance, la variance et l'écart type",
      "Utiliser la linéarité de l'espérance et la formule de König-Huygens",
      "Utiliser l'espérance pour résoudre un problème de mise et de jeu équitable",
    ],
    exercisePools: ["1re-variables-aleatoires"],
    parts: [
      o("1re-variables-aleatoires-p0"),
      o("1re-variables-aleatoires-p1"),
      o("1re-variables-aleatoires-p2"),
      o("1re-variables-aleatoires-p3"),
      nouvelle("1re-variables-aleatoires-linearite", nouvellesSections["1re-variables-aleatoires-linearite"]),
      nouvelle("1re-variables-aleatoires-jeux", nouvellesSections["1re-variables-aleatoires-jeux"]),
      o("1re-variables-aleatoires-p9"),
      nouvelle("1re-variables-aleatoires-approf", nouvellesSections["1re-variables-aleatoires-approf"]),
      cut("1re-variables-aleatoires-p11", "1re-variables-aleatoires-formulaire", "Formulaire — variables aléatoires", "formulaire", [
        0, 1, 2,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 11. Logique et démonstration
  // -------------------------------------------------------------------------
  {
    id: "1re-logique",
    levelId: "premiere",
    number: 11,
    title: "Logique et démonstration",
    subtitle: "Raisonner, quantifier, démontrer",
    theme: "Transversal",
    trimester: 1,
    description:
      "Le vocabulaire ensembliste et logique du programme de Première 2026 : propositions, connecteurs, quantificateurs, implication, réciproque, contraposée, équivalence, conditions nécessaires et suffisantes, statut des lettres et des égalités, et grandes méthodes de démonstration (directe, contraposée, absurde, disjonction de cas).",
    objectives: [
      "Lire et écrire une proposition avec les connecteurs « et », « ou » et les quantificateurs",
      "Distinguer implication, réciproque, contraposée et équivalence ; utiliser condition nécessaire et condition suffisante",
      "Identifier le statut des égalités (identité, équation) et des lettres (variable, inconnue, paramètre)",
      "Raisonner par contraposée, par l'absurde ou par disjonction de cas",
      "Rédiger une démonstration rigoureuse et réfuter une proposition par un contre-exemple",
    ],
    parts: [
      nouvelle("1re-logique-p0", nouvellesSections["1re-logique-p0"]),
      nouvelle("1re-logique-p1", nouvellesSections["1re-logique-p1"]),
      nouvelle("1re-logique-p2", nouvellesSections["1re-logique-p2"]),
      nouvelle("1re-logique-p3", nouvellesSections["1re-logique-p3"]),
      nouvelle("1re-logique-p4", nouvellesSections["1re-logique-p4"]),
      nouvelle("1re-logique-formulaire", nouvellesSections["1re-logique-formulaire"]),
    ],
  },

  // -------------------------------------------------------------------------
  // 12. Algorithmique et Python
  // -------------------------------------------------------------------------
  {
    id: "1re-python",
    levelId: "premiere",
    number: 12,
    title: "Algorithmique et Python",
    subtitle: "Listes, programmation modulaire, algorithmes et simulations",
    theme: "Algorithmique",
    trimester: 3,
    description:
      "Consolider variables, conditions, boucles et fonctions, et découvrir la notion de liste : génération en extension ou en compréhension, indices, parcours, algorithmes classiques sur les suites et les listes, simulation d'échantillons et méthodes itératives.",
    objectives: [
      "Créer, parcourir et modifier une liste Python",
      "Générer une liste en compréhension et utiliser les méthodes usuelles",
      "Découper un programme en fonctions réutilisables",
      "Programmer les algorithmes classiques sur les suites et les listes (seuil, sommes, factorielle, Syracuse, Fibonacci)",
      "Simuler un échantillon et estimer une espérance",
    ],
    parts: [
      nouvelle("1re-python-p0", nouvellesSections["1re-python-p0"]),
      nouvelle("1re-python-p1", nouvellesSections["1re-python-p1"]),
      nouvelle("1re-python-p2", nouvellesSections["1re-python-p2"]),
      nouvelle("1re-python-p3", nouvellesSections["1re-python-p3"]),
      nouvelle("1re-python-p4", nouvellesSections["1re-python-p4"]),
      nouvelle("1re-python-p5", nouvellesSections["1re-python-p5"]),
      nouvelle("1re-python-p6", nouvellesSections["1re-python-p6"]),
      nouvelle("1re-python-formulaire", nouvellesSections["1re-python-formulaire"]),
    ],
  },
];
