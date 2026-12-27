import type { TargetChapterSpec } from "./types";
import { cut, mix, nouvelle, o, provisoire as prov } from "./types";
import { tout } from "./sources";

/**
 * Catalogue de la Terminale — spécialité mathématiques (programme 2027, BO
 * MENE2602919A) : 16 chapitres.
 *
 * Le programme 2027 réorganise l'analyse et les probabilités : le raisonnement
 * par récurrence et les suites récurrentes ouvrent l'année, les limites de
 * fonctions et la continuité (TVI, dichotomie, Newton, sécante) précèdent la
 * dérivation et la convexité ; le logarithme est la réciproque de
 * l'exponentielle de Première ; les primitives et les équations
 * différentielles précèdent le calcul intégral ; en probabilités, on étudie le
 * schéma de Bernoulli et la loi binomiale, les sommes de variables aléatoires,
 * puis la concentration et la loi des grands nombres. La statistique
 * inférentielle (intervalle de fluctuation asymptotique, Moivre–Laplace,
 * intervalle de confiance) n'est plus au programme : elle est conservée en
 * annexe « hors programme 2027 ».
 *
 * Les parties nouvelles (`nouvelle`) portent un contenu provisoire, rédigé
 * en phase 4.
 */
export const terminaleSpecs: TargetChapterSpec[] = [
  // -------------------------------------------------------------------------
  // 1. Suites : limites et convergence
  // -------------------------------------------------------------------------
  {
    id: "tle-suites-limites",
    levelId: "terminale",
    number: 1,
    title: "Suites : limites et convergence",
    subtitle: "Définitions, opérations, théorèmes de comparaison et suites récurrentes",
    theme: "Analyse",
    trimester: 1,
    description:
      "Étudier le comportement d'une suite à l'infini : limite finie ou infinie, unicité, opérations et formes indéterminées, suites géométriques, théorèmes de comparaison et des gendarmes, convergence monotone et suites récurrentes $u_{n+1} = f(u_n)$. Le raisonnement par récurrence fait l'objet du chapitre 2.",
    objectives: [
      "Définir la convergence d'une suite vers une limite finie ou infinie et nier rigoureusement ces définitions quantifiées",
      "Calculer la limite d'une suite en appliquant les règles opératoires et en levant une forme indéterminée",
      "Étudier la limite d'une suite géométrique selon la position de la raison par rapport à $1$ et $-1$, et calculer la somme de ses premiers termes",
      "Utiliser les théorèmes de comparaison et le théorème des gendarmes pour déterminer ou encadrer une limite",
      "Appliquer le théorème de convergence monotone à une suite croissante majorée ou décroissante minorée",
      "Étudier une suite récurrente définie par une relation entre termes ou par une fonction, et justifier sa convergence avant de calculer sa limite",
    ],
    exercisePools: ["tle-suites-limites"],
    parts: [
      o("tle-suites-limites-p0"),
      o("tle-suites-limites-p1"),
      o("tle-suites-limites-p3"),
      o("tle-suites-limites-p4"),
      o("tle-suites-limites-p5"),
      o("tle-suites-limites-p6"),
      o("tle-suites-limites-p7"),
      o("tle-suites-limites-p8"),
      o("tle-suites-limites-p9"),
      nouvelle(
        "tle-suites-limites-methodes",
        prov(
          "Méthodes : calculer une limite de suite",
          "lever une forme indéterminée, factoriser par le terme dominant, utiliser l'expression conjuguée, les théorèmes de comparaison, les gendarmes et la convergence monotone",
        ),
      ),
      cut(
        "tle-suites-limites-p10",
        "tle-suites-limites-approf",
        "Approfondissement — convergence et théorèmes fins",
        "approfondissement",
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ),
      cut(
        "tle-suites-limites-p11",
        "tle-suites-limites-formulaire",
        "Formulaire — suites et limites",
        "formulaire",
        [0, 1, 2, 3, 4, 5, 7, 8, 9],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 2. Raisonnement par récurrence
  // -------------------------------------------------------------------------
  {
    id: "tle-recurrence",
    levelId: "terminale",
    number: 2,
    title: "Raisonnement par récurrence",
    subtitle: "Démontrer une propriété pour tout entier naturel",
    theme: "Transversal",
    trimester: 1,
    description:
      "Le raisonnement par récurrence entre en Terminale : principe, rédaction de l'initialisation et de l'hérédité, puis applications aux inégalités, à la monotonie et aux bornes des suites, à la divisibilité et aux formules de somme. Les récurrences forte et double sont présentées en approfondissement.",
    objectives: [
      "Énoncer le principe de récurrence et reconnaître les situations où il s'applique",
      "Rédiger une démonstration par récurrence complète : initialisation, hérédité, conclusion",
      "Démontrer par récurrence une inégalité, une majoration ou la monotonie d'une suite",
      "Démontrer par récurrence une propriété de divisibilité et une formule de somme",
      "Repérer les erreurs fréquentes : hérédité non initialisée, hypothèse mal utilisée, conclusion oubliée",
    ],
    parts: [
      o("1re-suites-p7", { title: "Raisonnement par récurrence" }),
      o("tle-suites-limites-p2", { title: "Rédiger une démonstration par récurrence" }),
      nouvelle(
        "tle-recurrence-inegalites",
        prov(
          "Récurrence et inégalités",
          "démontrer une inégalité, une majoration, une minoration ou la monotonie d'une suite par récurrence ; suites bornées et récurrence",
        ),
      ),
      nouvelle(
        "tle-recurrence-divisibilite",
        prov(
          "Récurrence, divisibilité et sommes",
          "démontrer une propriété de divisibilité et une formule de somme par récurrence ; exemples avec sommes de termes et puissances",
        ),
      ),
      nouvelle(
        "tle-recurrence-methodes",
        prov(
          "Méthodes et pièges de la récurrence",
          "rédiger l'initialisation, l'hérédité et la conclusion ; récurrence simple, récurrence à partir d'un rang, erreurs fréquentes",
        ),
      ),
      mix("tle-recurrence-approf", "Approfondissement — récurrence et croissances comparées", "approfondissement", [
        { old: "1re-suites-p10", take: [2] },
        { old: "tle-suites-limites-p10", take: [10] },
      ]),
      mix("tle-recurrence-formulaire", "Formulaire — raisonnement par récurrence", "formulaire", [
        { old: "1re-suites-p11", take: [4] },
        { old: "tle-suites-limites-p11", take: [6] },
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 3. Limites de fonctions
  // -------------------------------------------------------------------------
  {
    id: "tle-limites-fonctions",
    levelId: "terminale",
    number: 3,
    title: "Limites de fonctions",
    subtitle: "Limites en un point, en l'infini, opérations, comparaison et asymptotes",
    theme: "Analyse",
    trimester: 1,
    description:
      "Étudier le comportement d'une fonction aux bornes de son domaine : limite en un point, limites à gauche et à droite, limite en l'infini, limites de référence, opérations et formes indéterminées, théorèmes de comparaison et croissances comparées, asymptotes et interprétation graphique.",
    objectives: [
      "Calculer une limite de fonction en un point, à gauche et à droite, et en $+\\infty$ ou en $-\\infty$",
      "Reconnaître une forme indéterminée et la lever par factorisation, expression conjuguée ou croissances comparées",
      "Utiliser les théorèmes de comparaison et des gendarmes pour démontrer une limite",
      "Déterminer les asymptotes verticales, horizontales ou obliques d'une courbe et préciser la position relative",
      "Rédiger un calcul de limite en explicitant les hypothèses et le domaine de définition",
    ],
    parts: [
      o("tle-continuite-p0"),
      o("tle-continuite-p1"),
      o("tle-continuite-p2"),
      o("tle-continuite-p3"),
      o("tle-continuite-p4"),
      o("tle-continuite-p5"),
      o("tle-continuite-p9"),
      nouvelle(
        "tle-limites-fonctions-methodes",
        prov(
          "Méthodes : calculer et comparer des limites de fonctions",
          "lever une indétermination en l'infini ou en un point, utiliser l'expression conjuguée, les croissances comparées, les gendarmes et la composée",
        ),
      ),
      cut("tle-continuite-p10", "tle-limites-fonctions-approf", "Approfondissement — limites de fonctions", "approfondissement", [
        0, 1, 2, 3, 4,
      ]),
      cut("tle-continuite-p11", "tle-limites-fonctions-formulaire", "Formulaire — limites de fonctions", "formulaire", [
        0, 1, 2, 3, 4, 5, 6,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 4. Continuité et TVI
  // -------------------------------------------------------------------------
  {
    id: "tle-continuite",
    levelId: "terminale",
    number: 4,
    title: "Continuité et théorème des valeurs intermédiaires",
    subtitle: "Continuité, TVI, dichotomie, Newton et sécante, bijection",
    theme: "Analyse",
    trimester: 1,
    description:
      "Définir la continuité, appliquer le théorème des valeurs intermédiaires pour prouver l'existence et l'unicité d'une solution, encadrer cette solution par dichotomie ou par les méthodes de Newton et de la sécante, et étudier les fonctions continues strictement monotones (théorème de la bijection, racines $n$-ièmes).",
    objectives: [
      "Établir la continuité d'une fonction en un point ou sur un intervalle et calculer un prolongement par continuité",
      "Appliquer le théorème des valeurs intermédiaires et le théorème de la bijection pour encadrer ou compter les solutions d'une équation",
      "Justifier l'existence et l'unicité d'une solution, puis en donner un encadrement par dichotomie",
      "Mettre en œuvre les algorithmes de Newton et de la sécante pour approcher une racine",
      "Rédiger une démonstration de continuité ou d'existence en explicitant les hypothèses et le domaine de définition",
    ],
    exercisePools: ["tle-continuite"],
    parts: [
      o("tle-continuite-p6"),
      o("tle-continuite-p7"),
      o("tle-continuite-p8"),
      nouvelle(
        "tle-continuite-methodes",
        prov(
          "Méthodes : continuité, TVI et encadrement d'une solution",
          "montrer la continuité, appliquer le TVI, prouver l'unicité par stricte monotonie, encadrer une racine à la précision demandée",
        ),
      ),
      nouvelle(
        "tle-continuite-newton",
        prov(
          "Algorithme de Newton et méthode de la sécante",
          "construction géométrique de la méthode de Newton, formule d'itération, méthode de la sécante, comparaison avec la dichotomie et critères d'arrêt",
        ),
      ),
      cut(
        "tle-continuite-p10",
        "tle-continuite-approf",
        "Approfondissement — continuité, TVI et bijection",
        "approfondissement",
        [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      ),
      cut("tle-continuite-p11", "tle-continuite-formulaire", "Formulaire — continuité et TVI", "formulaire", [7, 8, 9]),
    ],
  },

  // -------------------------------------------------------------------------
  // 5. Dérivation et convexité
  // -------------------------------------------------------------------------
  {
    id: "tle-derivation-convexite",
    levelId: "terminale",
    number: 5,
    title: "Dérivation et convexité",
    subtitle: "Fonctions composées, dérivées successives, convexité et points d'inflexion",
    theme: "Analyse",
    trimester: 1,
    description:
      "Approfondir la dérivation : dérivée d'une fonction composée, dérivées successives et dérivée seconde, convexité et concavité, position des tangentes et des cordes, points d'inflexion, inégalités de convexité et optimisation.",
    objectives: [
      "Dériver une fonction composée en identifiant la fonction intérieure et la fonction extérieure, avec les conditions de dérivabilité",
      "Calculer les dérivées successives d'une fonction et interpréter la dérivée seconde",
      "Caractériser la convexité et la concavité d'une fonction deux fois dérivable par le signe de la dérivée seconde",
      "Utiliser la position des tangentes et des cordes pour établir une inégalité",
      "Repérer un point d'inflexion et justifier un changement de convexité par le signe de la dérivée seconde",
      "Résoudre un problème d'optimisation en rédigeant l'étude complète de la fonction",
    ],
    exercisePools: ["tle-derivation-convexite"],
    parts: [
      o("tle-derivation-convexite-p0"),
      o("tle-derivation-convexite-p1"),
      o("tle-derivation-convexite-p2"),
      o("tle-derivation-convexite-p3"),
      o("tle-derivation-convexite-p4"),
      o("tle-derivation-convexite-p5"),
      o("tle-derivation-convexite-p6"),
      o("tle-derivation-convexite-p8"),
      o("tle-derivation-convexite-p9"),
      nouvelle(
        "tle-derivation-convexite-methodes",
        prov(
          "Méthodes : dériver une composée et étudier la convexité",
          "reconnaître $v \\circ u$, calculer la dérivée seconde, dresser le tableau de convexité, déterminer un point d'inflexion et démontrer une inégalité",
        ),
      ),
      mix(
        "tle-derivation-convexite-approf",
        "Approfondissement — dérivation, convexité et inégalités classiques",
        "approfondissement",
        [
          { old: "tle-derivation-convexite-p11" },
          { old: "tle-exponentielle-p10", take: [2] },
        ],
      ),
      o("tle-derivation-convexite-p10"),
    ],
  },

  // -------------------------------------------------------------------------
  // 6. Logarithme et compléments sur l'exponentielle
  // -------------------------------------------------------------------------
  {
    id: "tle-logarithme",
    levelId: "terminale",
    number: 6,
    title: "Fonction logarithme et compléments sur l'exponentielle",
    subtitle: "Réciproque de l'exponentielle, croissances comparées et dérivée de $\\mathrm{e}^u$",
    theme: "Analyse",
    trimester: 2,
    description:
      "Découvrir le logarithme népérien comme réciproque de l'exponentielle de Première, ses propriétés algébriques, sa dérivée, ses limites et ses croissances comparées avec les puissances en $0$ et en $+\\infty$, puis compléter l'étude de l'exponentielle : croissances comparées, dérivée de $\\mathrm{e}^u$ et primitive de $u'\\mathrm{e}^u$.",
    objectives: [
      "Utiliser la définition du logarithme népérien comme réciproque de l'exponentielle et les égalités $\\ln(\\mathrm{e}^x) = x$ et $\\mathrm{e}^{\\ln x} = x$",
      "Transformer une expression avec le logarithme népérien en utilisant les propriétés algébriques",
      "Dériver $\\ln x$ et $\\ln(u(x))$, étudier les variations d'une fonction contenant un logarithme",
      "Calculer les limites de $\\ln$ aux bornes de son domaine et appliquer les croissances comparées en $0$ et en $+\\infty$",
      "Résoudre une équation ou une inéquation logarithmique en vérifiant l'appartenance des solutions au domaine",
      "Calculer la dérivée de $\\mathrm{e}^u$ et reconnaître une primitive de $u'\\mathrm{e}^u$",
      "Rédiger une étude complète de fonction avec $\\ln(u)$ : domaine, limites, dérivée, variations, courbe",
    ],
    exercisePools: ["tle-logarithme", "tle-exponentielle"],
    parts: [
      o("tle-logarithme-p0"),
      nouvelle(
        "tle-logarithme-reciproques",
        prov(
          "Fonctions réciproques : de l'exponentielle au logarithme",
          "définition d'une fonction réciproque, symétrie des courbes par rapport à la droite $y = x$, existence pour une fonction continue strictement monotone, logarithme comme réciproque de l'exponentielle",
        ),
      ),
      o("tle-logarithme-p1"),
      o("tle-logarithme-p2"),
      o("tle-logarithme-p3"),
      o("tle-logarithme-p4"),
      o("tle-logarithme-p5"),
      o("tle-logarithme-p6"),
      o("tle-logarithme-p7"),
      o("tle-logarithme-p8"),
      cut(
        "tle-exponentielle-p3",
        "tle-logarithme-exp-limites-convexite",
        "Exponentielle : limites et convexité",
        "cours",
        [1, 2],
      ),
      o("tle-exponentielle-p4", { title: "Croissances comparées de la fonction exponentielle" }),
      o("tle-exponentielle-p5", { title: "Dérivée de $\\mathrm{e}^u$ et primitive de $u'\\mathrm{e}^u$" }),
      cut(
        "tle-exponentielle-p8",
        "tle-logarithme-exp-inegalite",
        "Inégalité $\\mathrm{e}^x > x$ et croissances comparées",
        "cours",
        [1],
      ),
      nouvelle(
        "tle-logarithme-methodes",
        prov(
          "Méthodes : manipuler ln et exp, étudier et résoudre",
          "simplifier une expression, résoudre une équation ou une inéquation avec ln ou exp, calculer une limite avec les croissances comparées, étudier une fonction",
        ),
      ),
      mix("tle-logarithme-approf", "Approfondissement — logarithme et exponentielle", "approfondissement", [
        { old: "tle-logarithme-p10" },
        { old: "tle-exponentielle-p10", take: [1] },
      ]),
      mix("tle-logarithme-formulaire", "Formulaire — logarithme et exponentielle", "formulaire", [
        { old: "tle-logarithme-p9" },
        { old: "tle-exponentielle-p11", take: [4, 7] },
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 7. Fonctions trigonométriques
  // -------------------------------------------------------------------------
  {
    id: "tle-trigonometrie",
    levelId: "terminale",
    number: 7,
    title: "Fonctions trigonométriques",
    subtitle: "Fonctions sinus et cosinus, dérivées, équations et inéquations",
    theme: "Géométrie",
    trimester: 2,
    description:
      "Étudier les fonctions sinus et cosinus : parité, périodicité, dérivées, variations et courbes ; résoudre les équations $\\cos x = a$ et les inéquations du type $\\cos x \\le a$ sur $[-\\pi\\,;\\,\\pi]$. Les formules d'addition et la fonction tangente, hors programme 2027, sont conservées en annexe et en approfondissement.",
    objectives: [
      "Connaître et utiliser la parité et la périodicité des fonctions sinus et cosinus",
      "Calculer les dérivées des fonctions $x \\mapsto \\sin(ax+b)$ et $x \\mapsto \\cos(ax+b)$",
      "Dresser le tableau de variations et tracer la courbe des fonctions sinus et cosinus",
      "Résoudre une équation du type $\\cos x = a$ et une inéquation du type $\\cos x \\le a$ sur un intervalle donné",
      "Déterminer un nombre dérivé et une tangente à une courbe trigonométrique",
    ],
    parts: [
      nouvelle(
        "tle-trigonometrie-fonctions",
        prov(
          "Fonctions sinus et cosinus : dérivées, variations et courbes",
          "dérivées de $\\sin$ et $\\cos$, dérivées de $\\sin(ax+b)$ et $\\cos(ax+b)$, variations sur $[-\\pi\\,;\\,\\pi]$, représentation graphique",
        ),
      ),
      o("1re-trigonometrie-p7"),
      o("tle-derivation-convexite-p7"),
      o("1re-trigonometrie-p4"),
      nouvelle(
        "tle-trigonometrie-inequations",
        prov(
          "Inéquations trigonométriques : $\\cos x \\le a$ sur $[-\\pi\\,;\\,\\pi]$",
          "résolution d'inéquations $\\cos x \\le a$, $\\cos x \\ge a$ et $\\sin x \\le a$ sur un intervalle donné, lecture sur le cercle trigonométrique et sur la courbe",
        ),
      ),
      o("1re-trigonometrie-p5", { legacy: true }),
      o("1re-trigonometrie-p6", {
        kind: "approfondissement",
        title: "Approfondissement — tangente et forme $a\\cos x + b\\sin x$",
      }),
      cut(
        "1re-trigonometrie-p9",
        "tle-trigonometrie-approf",
        "Approfondissement — trigonométrie : angles, valeurs et complexes",
        "approfondissement",
        [2, 3, 4, 5, 6],
      ),
      cut("1re-trigonometrie-p10", "tle-trigonometrie-formulaire", "Formulaire — trigonométrie", "formulaire", [
        3, 4, 5, 6, 7,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 8. Primitives
  // -------------------------------------------------------------------------
  {
    id: "tle-primitives",
    levelId: "terminale",
    number: 8,
    title: "Primitives",
    subtitle: "Primitives usuelles et formes composées",
    theme: "Analyse",
    trimester: 2,
    description:
      "Reconnaître qu'une fonction $F$ est une primitive de $f$ et déterminer les primitives des fonctions usuelles : $x^n$ pour $n \\in \\mathbb{Z}$, $\\frac{1}{\\sqrt{x}}$, exponentielle, sinus et cosinus, puis les formes composées $u'u^n$, $\\frac{u'}{u}$, $u'\\mathrm{e}^u$ et la forme générale $v'(u)\\,u'$.",
    objectives: [
      "Vérifier qu'une fonction est une primitive d'une fonction donnée en la dérivant",
      "Déterminer les primitives de $x^n$ ($n \\in \\mathbb{Z}$), de $\\frac{1}{\\sqrt{x}}$, de $\\mathrm{e}^x$, de $\\sin x$ et de $\\cos x$",
      "Reconnaître une forme composée $u'u^n$, $\\frac{u'}{u}$, $u'\\mathrm{e}^u$ ou $v'(u)\\,u'$ et calculer une primitive",
      "Déterminer la primitive vérifiant une condition initiale donnée",
    ],
    parts: [
      o("tle-integration-p1"),
      nouvelle(
        "tle-primitives-reference",
        prov(
          "Primitives de référence",
          "primitives de $x^n$ pour $n \\in \\mathbb{Z}$, de $\\frac{1}{\\sqrt{x}}$, de $\\mathrm{e}^x$, de $\\sin x$ et de $\\cos x$ ; tableau des primitives usuelles",
        ),
      ),
      o("tle-integration-p5"),
      nouvelle(
        "tle-primitives-composees",
        prov(
          "Primitive de $v'(u)\\,u'$ : la forme générale",
          "reconnaître $v'(u) \\times u'$ et obtenir une primitive $v(u)$ ; exemples avec puissances, racine carrée, exponentielle, sinus et cosinus",
        ),
      ),
      nouvelle(
        "tle-primitives-methodes",
        prov(
          "Méthodes : reconnaître une forme et vérifier une primitive",
          "vérifier en dérivant, choisir la forme adaptée, déterminer la primitive vérifiant une condition initiale, erreurs fréquentes",
        ),
      ),
      cut("tle-integration-p11", "tle-primitives-formulaire", "Formulaire — primitives", "formulaire", [0, 1]),
    ],
  },

  // -------------------------------------------------------------------------
  // 9. Équations différentielles
  // -------------------------------------------------------------------------
  {
    id: "tle-equations-differentielles",
    levelId: "terminale",
    number: 9,
    title: "Équations différentielles",
    subtitle: "Résoudre $y' = ay$, $y' = ay + b$ et modéliser",
    theme: "Analyse",
    trimester: 2,
    description:
      "Résoudre les équations différentielles linéaires du premier ordre : $y' = ay$, puis $y' = ay + b$ et $y' = ay + f$ lorsqu'une solution particulière est donnée ; mettre en œuvre la méthode d'Euler et modéliser une situation par une équation différentielle, avec le modèle logistique en approfondissement.",
    objectives: [
      "Reconnaître les solutions de l'équation différentielle $y' = ay$ et déterminer la solution vérifiant une condition initiale",
      "Résoudre $y' = ay + b$ et $y' = ay + f$ à l'aide d'une solution particulière",
      "Mettre en œuvre la méthode d'Euler pour approcher une solution",
      "Modéliser une évolution par une équation différentielle et interpréter les paramètres",
    ],
    parts: [
      nouvelle(
        "tle-equations-differentielles-ay",
        prov(
          "Équation différentielle $y' = ay$",
          "solutions $x \\mapsto C\\mathrm{e}^{ax}$, condition initiale, unicité, interprétation de la constante $C$",
        ),
      ),
      nouvelle(
        "tle-equations-differentielles-ayb",
        prov(
          "Équations différentielles $y' = ay + b$ et $y' = ay + f$",
          "solution particulière constante pour $y' = ay + b$, principe de superposition, résolution de $y' = ay + f$ avec une solution particulière donnée",
        ),
      ),
      nouvelle(
        "tle-equations-differentielles-euler",
        prov(
          "Méthode d'Euler",
          "construction approchée d'une solution par pas successifs, formule d'itération, algorithme, interprétation graphique et influence du pas",
        ),
      ),
      nouvelle(
        "tle-equations-differentielles-modelisation",
        prov(
          "Modélisation par une équation différentielle",
          "croissance et décroissance exponentielle, refroidissement de Newton, évolution d'une population, problèmes de seuil et de doublement",
        ),
      ),
      nouvelle(
        "tle-equations-differentielles-methodes",
        prov(
          "Méthodes : résoudre et vérifier une équation différentielle",
          "vérifier une solution, déterminer la constante avec la condition initiale, changement de fonction inconnue, rédaction",
        ),
      ),
      mix("tle-equations-differentielles-approf", "Approfondissement — équations différentielles (ouverture)", "approfondissement", [
        { old: "tle-exponentielle-p7", take: [1] },
        { old: "tle-exponentielle-p10", take: [4] },
      ]),
      nouvelle(
        "tle-equations-differentielles-logistique",
        prov(
          "Modèle logistique et équations non linéaires",
          "équation $y' = ay\\left(1 - \\frac{y}{K}\\right)$, solution logistique, équilibres, modélisation d'une population",
          "approfondissement",
        ),
      ),
      nouvelle(
        "tle-equations-differentielles-formulaire",
        prov(
          "Formulaire — équations différentielles",
          "solutions générales de $y' = ay$ et $y' = ay + b$, méthode d'Euler, modèle logistique",
          "formulaire",
        ),
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 10. Calcul intégral
  // -------------------------------------------------------------------------
  {
    id: "tle-integration",
    levelId: "terminale",
    number: 10,
    title: "Calcul intégral",
    subtitle: "Intégrales, aires, valeur moyenne et intégration par parties",
    theme: "Analyse",
    trimester: 3,
    description:
      "Définir l'intégrale d'une fonction continue, utiliser ses propriétés (linéarité, positivité, ordre, Chasles), relier intégration et dérivation, calculer des aires et des valeurs moyennes, pratiquer l'intégration par parties et encadrer des intégrales.",
    objectives: [
      "Calculer l'intégrale d'une fonction sur un segment à l'aide d'une primitive",
      "Énoncer et utiliser les propriétés de l'intégrale : linéarité, positivité, ordre, relation de Chasles",
      "Relier l'intégrale d'une fonction continue à la primitive qui s'annule en un point donné",
      "Interpréter une intégrale comme une aire et calculer l'aire d'un domaine entre deux courbes",
      "Calculer et interpréter la valeur moyenne d'une fonction sur un intervalle",
      "Pratiquer une intégration par parties en choisissant judicieusement $u$ et $v'$",
      "Établir une inégalité ou un encadrement d'intégrale sans calcul explicite",
    ],
    exercisePools: ["tle-integration"],
    parts: [
      o("tle-integration-p0"),
      o("tle-integration-p2"),
      o("tle-integration-p3"),
      o("tle-integration-p4"),
      o("tle-integration-p6"),
      o("tle-integration-p7"),
      o("tle-integration-p8"),
      o("tle-integration-p9"),
      nouvelle(
        "tle-integration-methodes",
        prov(
          "Méthodes : calculer une intégrale, une aire et une valeur moyenne",
          "choisir une primitive, utiliser la linéarité et Chasles, calculer l'aire entre deux courbes, encadrer une intégrale, intégrer par parties",
        ),
      ),
      o("tle-integration-p10"),
      cut("tle-integration-p11", "tle-integration-formulaire", "Formulaire — calcul intégral", "formulaire", [
        2, 3, 4, 5, 6,
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 11. Combinatoire et dénombrement
  // -------------------------------------------------------------------------
  {
    id: "tle-combinatoire",
    levelId: "terminale",
    number: 11,
    title: "Combinatoire et dénombrement",
    subtitle: "Compter, organiser et calculer avec les coefficients binomiaux",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Apprendre à compter sans énumérer : principes additif et multiplicatif, listes, arrangements, permutations et combinaisons, coefficients binomiaux, relation de Pascal, triangle de Pascal et formule du binôme de Newton.",
    objectives: [
      "Distinguer listes, arrangements, permutations et combinaisons, et choisir le bon outil de dénombrement",
      "Utiliser le principe additif et le principe multiplicatif pour dénombrer une situation",
      "Calculer un coefficient binomial et démontrer la relation de Pascal",
      "Développer une puissance à l'aide de la formule du binôme de Newton et calculer des sommes de coefficients binomiaux",
      "Rédiger un raisonnement de dénombrement en justifiant chaque étape",
    ],
    parts: [
      o("tle-probabilites-p0"),
      o("tle-probabilites-p1"),
      o("tle-probabilites-p2"),
      nouvelle(
        "tle-combinatoire-methodes",
        prov(
          "Méthodes : choisir le bon modèle de dénombrement",
          "ordre ou non, répétition ou non ; arbres, principes additif et multiplicatif, combinaisons et compléments",
        ),
      ),
      nouvelle(
        "tle-combinatoire-pieges",
        prov(
          "Erreurs fréquentes et pièges — dénombrement",
          "confondre listes, arrangements et combinaisons ; oublier le $k!$ ; compter deux fois ; mal traiter « au moins » et « au plus »",
        ),
      ),
      mix("tle-combinatoire-approf", "Approfondissement — dénombrement et coefficients binomiaux", "approfondissement", [
        { old: "tle-probabilites-p10", take: [0, 1, 2, 3, 4, 5, 6, 7] },
        { old: "1re-variables-aleatoires-p10", take: [0, 1, 2] },
      ]),
      mix("tle-combinatoire-formulaire", "Formulaire — combinatoire et binôme", "formulaire", [
        { old: "tle-probabilites-p11", take: [0, 1] },
        { old: "1re-variables-aleatoires-p11", take: [5] },
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 12. Géométrie dans l'espace
  // -------------------------------------------------------------------------
  {
    id: "tle-espace",
    levelId: "terminale",
    number: 12,
    title: "Géométrie dans l'espace",
    subtitle: "Vecteurs, droites, plans, orthogonalité, distances et sphères",
    theme: "Géométrie",
    trimester: 2,
    description:
      "Se repérer dans l'espace, caractériser droites et plans par des représentations paramétriques et des équations cartésiennes, calculer produits scalaires et distances, étudier orthogonalités, positions relatives et sphères.",
    objectives: [
      "Repérer un point dans un repère orthonormé de l'espace et calculer distances et coordonnées",
      "Décider si deux vecteurs sont colinéaires et si trois vecteurs sont coplanaires, et déterminer un vecteur normal à un plan",
      "Déterminer une représentation paramétrique de droite et une équation cartésienne de plan",
      "Caractériser l'orthogonalité d'une droite et d'un plan, ainsi que le parallélisme",
      "Calculer un produit scalaire et une norme dans l'espace, et utiliser l'orthogonalité pour déterminer un vecteur normal ou un projeté orthogonal",
      "Étudier la position relative de deux plans, d'une droite et d'un plan, de deux droites",
      "Calculer la distance d'un point à un plan ou à une droite et reconnaître l'équation d'une sphère",
    ],
    exercisePools: ["tle-espace"],
    parts: tout("tle-espace"),
  },

  // -------------------------------------------------------------------------
  // 13. Schéma de Bernoulli et loi binomiale
  // -------------------------------------------------------------------------
  {
    id: "tle-binomiale",
    levelId: "terminale",
    number: 13,
    title: "Schéma de Bernoulli et loi binomiale",
    subtitle: "Modéliser une répétition d'épreuves indépendantes",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Reconnaître une épreuve et un schéma de Bernoulli, justifier qu'une variable aléatoire suit une loi binomiale, calculer des probabilités et déterminer l'espérance et la variance de la loi binomiale.",
    objectives: [
      "Reconnaître une épreuve de Bernoulli et une variable de Bernoulli, et calculer son espérance et sa variance",
      "Identifier un schéma de Bernoulli et justifier qu'une variable suit une loi binomiale $\\mathcal{B}(n\\,;\\,p)$",
      "Calculer avec la loi binomiale les probabilités $P(X = k)$, $P(X \\le k)$, $P(X \\ge a)$ et $P(a \\le X \\le b)$",
      "Établir et exploiter $E(X) = np$ et $V(X) = np(1-p)$ pour une loi binomiale",
      "Déjouer les pièges de modélisation : tirage sans remise, épreuves non identiques, indépendance mal justifiée",
    ],
    exercisePools: ["tle-probabilites"],
    methodsFrom: "1re-variables-aleatoires",
    parts: [
      cut("tle-probabilites-p3", "tle-binomiale-outils-probabilites", "Outils : probabilités finies et événements", "cours", [
        0, 1, 2, 3, 4,
      ]),
      o("1re-variables-aleatoires-p4"),
      o("1re-variables-aleatoires-p5"),
      o("1re-variables-aleatoires-p6"),
      o("1re-variables-aleatoires-p7"),
      o("1re-variables-aleatoires-p8"),
      o("tle-probabilites-p4"),
      o("tle-probabilites-p5"),
      o("tle-probabilites-p6"),
      nouvelle(
        "tle-binomiale-methodes",
        prov(
          "Méthodes : reconnaître une loi binomiale et calculer ses probabilités",
          "justifier les hypothèses d'un schéma de Bernoulli, calculer $P(X = k)$, $P(X \\le k)$ et $P(X \\ge a)$, exploiter l'espérance et la variance",
        ),
      ),
      mix("tle-binomiale-approf", "Approfondissement — loi binomiale : récurrence et mode", "approfondissement", [
        { old: "tle-probabilites-p10", take: [8, 9] },
      ]),
      nouvelle(
        "tle-binomiale-approf-problemes",
        prov(
          "Approfondissement — démonstrations et problèmes sur la loi binomiale",
          "démonstration de la formule de la loi binomiale, de l'espérance et de la variance ; inégalités, seuils et problèmes de synthèse",
          "approfondissement",
        ),
      ),
      mix("tle-binomiale-formulaire", "Formulaire — schéma de Bernoulli et loi binomiale", "formulaire", [
        { old: "tle-probabilites-p11", take: [3] },
        { old: "1re-variables-aleatoires-p11", take: [3, 4] },
      ]),
    ],
  },

  // -------------------------------------------------------------------------
  // 14. Sommes de variables aléatoires
  // -------------------------------------------------------------------------
  {
    id: "tle-sommes-va",
    levelId: "terminale",
    number: 14,
    title: "Sommes de variables aléatoires",
    subtitle: "Espérance, variance, échantillon et moyenne",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Étudier la somme de deux variables aléatoires : linéarité de l'espérance, variance d'une somme de variables indépendantes, écart type, puis modéliser un échantillon par une somme $S_n$ et une moyenne $M_n$ de variables indépendantes de même loi.",
    objectives: [
      "Utiliser la linéarité de l'espérance : $E(X + Y) = E(X) + E(Y)$ et $E(aX + b) = aE(X) + b$",
      "Utiliser $V(aX + b) = a^2 V(X)$ et l'additivité de la variance pour des variables indépendantes",
      "Définir un échantillon de taille $n$ et calculer l'espérance et la variance de $S_n = X_1 + \\cdots + X_n$ et de $M_n = \\frac{S_n}{n}$",
      "Décomposer une variable aléatoire en somme de variables de Bernoulli et retrouver l'espérance et la variance de la loi binomiale",
    ],
    parts: [
      cut(
        "tle-probabilites-p3",
        "tle-sommes-va-rappels",
        "Variables aléatoires : loi, espérance, variance et linéarité",
        "cours",
        [5, 6, 7, 8, 9],
      ),
      nouvelle(
        "tle-sommes-va-somme",
        prov(
          "Somme de deux variables aléatoires",
          "variable aléatoire $X + Y$, espérance d'une somme $E(X + Y) = E(X) + E(Y)$, linéarité, cas d'un échantillon",
        ),
      ),
      nouvelle(
        "tle-sommes-va-variance",
        prov(
          "Variance d'une somme de variables indépendantes",
          "$V(aX + b) = a^2 V(X)$, additivité de la variance pour des variables indépendantes, écart type de la somme, application à la loi binomiale",
        ),
      ),
      nouvelle(
        "tle-sommes-va-echantillon",
        prov(
          "Échantillon, somme $S_n$ et moyenne $M_n$",
          "échantillon de variables indépendantes de même loi, $S_n = X_1 + \\cdots + X_n$, $M_n = S_n / n$, espérance et variance de $S_n$ et $M_n$",
        ),
      ),
      nouvelle(
        "tle-sommes-va-methodes",
        prov(
          "Méthodes : décomposer une variable aléatoire en somme",
          "reconnaître une somme de variables de Bernoulli, appliquer la linéarité et l'additivité de la variance, rédiger et interpréter",
        ),
      ),
      mix("tle-sommes-va-approf", "Approfondissement — linéarité et variance d'une somme", "approfondissement", [
        { old: "1re-variables-aleatoires-p10", take: [3, 4, 5] },
      ]),
      nouvelle(
        "tle-sommes-va-independance",
        prov(
          "Approfondissement — indépendance, $E(XY)$ et covariance",
          "espérance du produit $E(XY) = E(X)E(Y)$ pour des variables indépendantes, covariance, contre-exemples",
          "approfondissement",
        ),
      ),
      cut("tle-probabilites-p11", "tle-sommes-va-formulaire", "Formulaire — probabilités et variables aléatoires", "formulaire", [2]),
      nouvelle(
        "tle-sommes-va-formulaire-sommes",
        prov(
          "Formulaire — sommes de variables aléatoires et échantillon",
          "linéarité, variance d'une somme, $S_n$, $M_n$, espérance et variance de la loi binomiale",
          "formulaire",
        ),
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 15. Concentration et loi des grands nombres
  // -------------------------------------------------------------------------
  {
    id: "tle-concentration",
    levelId: "terminale",
    number: 15,
    title: "Concentration et loi des grands nombres",
    subtitle: "Inégalités de Markov et Bienaymé–Tchebychev, échantillonnage",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Majorer une probabilité d'écart à la moyenne : inégalités de Markov et de Bienaymé–Tchebychev, inégalité de concentration pour la moyenne $M_n$ d'un échantillon, loi des grands nombres, puis estimation et marche aléatoire en approfondissement. La statistique inférentielle de l'ancien programme (intervalle de fluctuation asymptotique, Moivre–Laplace, intervalle de confiance) est conservée en annexe « hors programme 2027 ».",
    objectives: [
      "Énoncer et appliquer l'inégalité de Markov pour une variable aléatoire positive",
      "Énoncer et appliquer l'inégalité de Bienaymé–Tchebychev pour majorer $P(|X - E(X)| \\ge \\delta)$",
      "Établir l'inégalité de concentration pour la moyenne $M_n$ d'un échantillon de taille $n$",
      "Énoncer et interpréter la loi des grands nombres",
      "Distinguer les notions de l'ancien programme (intervalle de fluctuation asymptotique, intervalle de confiance) conservées hors programme",
    ],
    parts: [
      cut("1re-variables-aleatoires-p10", "tle-concentration-markov", "Inégalités de Markov et de Bienaymé–Tchebychev", "cours", [
        6, 7, 8,
      ]),
      nouvelle(
        "tle-concentration-moyenne",
        prov(
          "Moyenne d'un échantillon et inégalité de concentration",
          "échantillon de taille $n$, $M_n = \\frac{1}{n}\\sum_{i=1}^{n} X_i$, $E(M_n) = \\mu$, $V(M_n) = \\frac{\\sigma^2}{n}$, inégalité de concentration $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{\\sigma^2}{n\\delta^2}$",
        ),
      ),
      cut("tle-probabilites-p7", "tle-concentration-lgn", "Loi des grands nombres (version faible)", "cours", [0, 1]),
      o("tle-probabilites-p9"),
      o("tle-probabilites-p8", {
        kind: "approfondissement",
        title: "Approfondissement — estimation d'une proportion et intervalle de confiance",
      }),
      mix("tle-concentration-approf", "Approfondissement — concentration, échantillonnage et simulations", "approfondissement", [
        { old: "tle-probabilites-p10", take: [10, 11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 26] },
      ]),
      nouvelle(
        "tle-concentration-marche",
        prov(
          "Marche aléatoire et concentration",
          "marche aléatoire simple, déplacement $S_n$, position moyenne, inégalité de concentration et loi des grands nombres",
          "approfondissement",
        ),
      ),
      mix("tle-concentration-formulaire", "Formulaire — concentration, inégalités et ouvertures", "formulaire", [
        { old: "tle-probabilites-p11", take: [6] },
        { old: "1re-variables-aleatoires-p11", take: [6] },
      ]),
      cut(
        "tle-probabilites-p7",
        "tle-concentration-ifa",
        "Intervalle de fluctuation asymptotique et prise de décision",
        "cours",
        [2, 3, 4, 5, 6],
        { legacy: true },
      ),
      cut(
        "tle-probabilites-p10",
        "tle-concentration-ifa-complements",
        "Intervalle de fluctuation et intervalle de confiance : compléments",
        "approfondissement",
        [16, 17, 18, 19, 20],
        { legacy: true },
      ),
      cut(
        "tle-probabilites-p11",
        "tle-concentration-ifa-formulaire",
        "Formulaire — fluctuation, décision et intervalle de confiance",
        "formulaire",
        [4, 5],
        { legacy: true },
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 16. Logique, algorithmique et méthodes numériques
  // -------------------------------------------------------------------------
  {
    id: "tle-logique-algorithmique",
    levelId: "terminale",
    number: 16,
    title: "Logique, algorithmique et méthodes numériques",
    subtitle: "Raisonner, programmer et calculer",
    theme: "Transversal",
    trimester: 1,
    description:
      "Le fil transversal de l'année : logique et méthodes de démonstration, algorithmique en Python (variables, boucles, fonctions, listes), et méthodes numériques au service de l'analyse et des probabilités (dichotomie, Newton, sécante, Euler, rectangles, Monte-Carlo).",
    objectives: [
      "Lire et écrire une proposition avec les connecteurs et les quantificateurs, et savoir la nier",
      "Distinguer implication, réciproque, contraposée et équivalence, et choisir une méthode de démonstration adaptée",
      "Écrire et analyser un algorithme en Python : conditions, boucles, fonctions et listes",
      "Programmer les algorithmes de dichotomie, de Newton, de la sécante, d'Euler et des rectangles",
      "Simuler une expérience aléatoire et estimer une probabilité ou une espérance",
    ],
    parts: [
      nouvelle(
        "tle-logique-propositions",
        prov(
          "Propositions, connecteurs et quantificateurs",
          "propositions, connecteurs « et », « ou », négation, quantificateurs « pour tout » et « il existe », négation d'une proposition quantifiée",
        ),
      ),
      nouvelle(
        "tle-logique-implication",
        prov(
          "Implication, réciproque, contraposée et équivalence",
          "implication, contraposée, réciproque, équivalence logique, condition nécessaire et condition suffisante, contre-exemple",
        ),
      ),
      nouvelle(
        "tle-logique-methodes",
        prov(
          "Méthodes de démonstration",
          "démonstration directe, par contraposée, par l'absurde, par disjonction de cas ; structure et rédaction d'une démonstration",
        ),
      ),
      nouvelle(
        "tle-logique-pieges",
        prov(
          "Erreurs fréquentes et pièges — logique et rédaction",
          "quantificateurs oubliés, confusion entre implication et réciproque, généralisation abusive à partir d'un exemple, rédaction incomplète",
        ),
      ),
      nouvelle(
        "tle-algo-python",
        prov(
          "Algorithmique en Python : variables, conditions, boucles et fonctions",
          "rappel des bases : types, affectation, instruction conditionnelle, boucles bornées et non bornées, fonctions et portée des variables",
        ),
      ),
      nouvelle(
        "tle-algo-listes",
        prov(
          "Listes en Python : parcours, indices et algorithmes",
          "création et parcours d'une liste, compréhension, recherche d'un extremum, tri par sélection, complexité d'un algorithme",
        ),
      ),
      nouvelle(
        "tle-algo-methodes-numeriques",
        prov(
          "Méthodes numériques : dichotomie, Newton et sécante",
          "algorithmes de recherche de zéro d'une fonction continue : dichotomie, méthode de Newton, méthode de la sécante, précision et critères d'arrêt",
        ),
      ),
      nouvelle(
        "tle-algo-euler-rectangles",
        prov(
          "Méthodes numériques : Euler, rectangles et Monte-Carlo",
          "résolution approchée d'une équation différentielle par la méthode d'Euler, calcul approché d'une intégrale par la méthode des rectangles, estimation d'une espérance par la méthode de Monte-Carlo",
        ),
      ),
      nouvelle(
        "tle-algo-modelisation",
        prov(
          "Modélisation et simulation d'un phénomène aléatoire",
          "modéliser une expérience aléatoire, simuler un échantillon, estimer une probabilité ou une espérance, comparer modèle et expérience",
        ),
      ),
      nouvelle(
        "tle-algo-formulaire",
        prov(
          "Formulaire — logique, algorithmique et méthodes numériques",
          "règles de logique, structures Python, listes, algorithmes numériques et simulation",
          "formulaire",
        ),
      ),
    ],
  },
];
