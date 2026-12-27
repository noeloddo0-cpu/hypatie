import type { TargetChapterSpec } from "./types";
import { cut, mix, nouvelle, o, provisoire as prov } from "./types";

/**
 * Catalogue de la Terminale — Maths expertes (programme 2019, toujours en
 * vigueur) : 9 chapitres.
 *
 * Les deux anciens chapitres de complexes (algébrique, géométrie) sont
 * réorganisés en trois chapitres : forme algébrique et équations, géométrie du
 * plan, trigonométrie et racines $n$-ièmes. L'arithmétique est réorganisée en
 * deux chapitres : divisibilité, PGCD, Bézout et Gauss d'une part, congruences
 * et arithmétique modulaire d'autre part. Graphes et chaînes de Markov sont
 * séparés : structure des graphes et matrice d'adjacence, puis graphes
 * probabilistes et chaînes de Markov.
 *
 * Les parties nouvelles (`nouvelle`) portent un contenu provisoire, rédigé
 * en phase 4.
 */
export const expertesSpecs: TargetChapterSpec[] = [
  // -------------------------------------------------------------------------
  // 1. Nombres complexes : forme algébrique et équations
  // -------------------------------------------------------------------------
  {
    id: "exp-complexes-algebrique",
    levelId: "expertes",
    number: 1,
    title: "Nombres complexes : forme algébrique et équations",
    subtitle: "Calculer dans $\\mathbb{C}$, conjugué, module et première approche des équations",
    theme: "Algèbre",
    trimester: 1,
    description:
      "Découvrir les nombres complexes et leur forme algébrique $z = a + ib$ : opérations, conjugué, module et inégalité triangulaire, équations du premier degré et systèmes, équations mêlant $z$ et $\\overline{z}$. Les équations du second degré et les racines carrées d'un nombre complexe font l'objet du chapitre 4.",
    objectives: [
      "Reconnaître et écrire un nombre complexe sous forme algébrique unique $z = a + ib$ et identifier sa partie réelle et sa partie imaginaire",
      "Calculer dans $\\mathbb{C}$ : somme, produit, puissance de $i$, inverse et quotient, en menant les calculs exactement",
      "Utiliser les propriétés du conjugué pour simplifier une expression ou résoudre une équation",
      "Calculer un module et exploiter la multiplicativité du module et l'inégalité triangulaire, y compris son cas d'égalité",
      "Résoudre une équation du premier degré ou un système dans $\\mathbb{C}$, y compris une équation mêlant $z$ et $\\overline{z}$",
    ],
    exercisePools: ["exp-complexes-algebrique"],
    parts: [
      o("exp-complexes-algebrique-p0"),
      o("exp-complexes-algebrique-p1"),
      o("exp-complexes-algebrique-p2"),
      o("exp-complexes-algebrique-p3"),
      o("exp-complexes-algebrique-p4"),
      o("exp-complexes-algebrique-p5"),
      o("exp-complexes-algebrique-p9"),
      nouvelle(
        "exp-complexes-algebrique-methodes",
        prov(
          "Méthodes : calculer, conjuguer et résoudre dans $\\mathbb{C}$",
          "mettre sous forme algébrique, rendre un dénominateur réel, utiliser $z\\overline{z} = |z|^2$, résoudre une équation mêlant $z$ et $\\overline{z}$ en posant $z = x + iy$",
        ),
      ),
      cut(
        "exp-complexes-algebrique-p10",
        "exp-complexes-algebrique-approf",
        "Approfondissement — construction de $\\mathbb{C}$, identités fines et binôme",
        "approfondissement",
        [0, 1, 2, 3, 4],
      ),
      cut(
        "exp-complexes-algebrique-p11",
        "exp-complexes-algebrique-formulaire",
        "Formulaire — nombres complexes : forme algébrique, conjugué et module",
        "formulaire",
        [0, 1, 2, 6],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 2. Nombres complexes : géométrie du plan
  // -------------------------------------------------------------------------
  {
    id: "exp-complexes-geometrie",
    levelId: "expertes",
    number: 2,
    title: "Nombres complexes : géométrie du plan",
    subtitle: "Plan complexe, affixes, angles orientés, triangles remarquables et transformations",
    theme: "Géométrie",
    trimester: 1,
    description:
      "Traduire une configuration du plan en égalités portant sur les affixes : distances, angles orientés, alignement, orthogonalité, cocyclicité, triangles remarquables. Reconnaître l'écriture complexe d'une translation, d'une homothétie, d'une rotation ou d'une similitude directe et déterminer les ensembles de points.",
    objectives: [
      "Déterminer l'affixe d'un point ou d'un vecteur et calculer une distance ou un angle orienté à l'aide des affixes",
      "Utiliser le dictionnaire fondamental : distance, angle, alignement, orthogonalité, cocyclicité",
      "Caractériser un triangle équilatéral, isocèle ou rectangle à l'aide des nombres complexes",
      "Reconnaître l'écriture complexe d'une translation, d'une homothétie, d'une rotation ou d'une similitude directe et en déterminer les éléments caractéristiques",
      "Déterminer et reconnaître l'ensemble des points du plan complexe vérifiant une condition donnée (cercle, médiatrice, droite)",
    ],
    exercisePools: ["exp-complexes-geometrie"],
    parts: [
      o("exp-complexes-geometrie-p0"),
      o("exp-complexes-geometrie-p5"),
      o("exp-complexes-geometrie-p6"),
      o("exp-complexes-geometrie-p7"),
      o("exp-complexes-geometrie-p8"),
      o("exp-complexes-geometrie-p9"),
      nouvelle(
        "exp-complexes-geometrie-methodes",
        prov(
          "Méthodes : traduire une configuration par les complexes",
          "choisir entre module et argument, caractériser un alignement, une orthogonalité ou un triangle, identifier une transformation et un ensemble de points",
        ),
      ),
      cut(
        "exp-complexes-geometrie-p10",
        "exp-complexes-geometrie-approf",
        "Approfondissement — similitudes, cercle d'Apollonius et critères",
        "approfondissement",
        [4, 5, 7],
      ),
      cut(
        "exp-complexes-geometrie-p11",
        "exp-complexes-geometrie-formulaire",
        "Formulaire — géométrie du plan complexe et transformations",
        "formulaire",
        [5, 6, 7],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 3. Nombres complexes : trigonométrie et racines n-ièmes
  // -------------------------------------------------------------------------
  {
    id: "exp-complexes-trigonometrie",
    levelId: "expertes",
    number: 3,
    title: "Nombres complexes : trigonométrie et racines $n$-ièmes",
    subtitle: "Forme trigonométrique, exponentielle imaginaire, Moivre, Euler et racines de l'unité",
    theme: "Géométrie",
    trimester: 2,
    description:
      "Représenter un complexe non nul par son module et son argument, utiliser la forme exponentielle $\\mathrm{e}^{i\\theta}$, les formules de Moivre et d'Euler pour linéariser ou factoriser, et résoudre les équations $z^n = z_0$ et déterminer les racines $n$-ièmes de l'unité.",
    objectives: [
      "Déterminer le module et un argument d'un nombre complexe non nul et passer d'une forme à l'autre (algébrique, trigonométrique, exponentielle)",
      "Utiliser les règles de calcul sur les modules et les arguments pour simplifier produits, quotients et puissances",
      "Appliquer les formules de Moivre et d'Euler pour linéariser ou factoriser des expressions trigonométriques",
      "Résoudre une équation trigonométrique ou une équation du type $z^n = z_0$ et déterminer les racines $n$-ièmes de l'unité",
      "Interpréter géométriquement les racines $n$-ièmes et reconnaître un polygone régulier",
    ],
    methodsFrom: "exp-complexes-geometrie",
    parts: [
      o("exp-complexes-geometrie-p1"),
      o("exp-complexes-geometrie-p2"),
      o("exp-complexes-geometrie-p3"),
      o("exp-complexes-geometrie-p4"),
      nouvelle(
        "exp-complexes-trigonometrie-methodes",
        prov(
          "Méthodes : module, argument, exponentielle imaginaire et racines $n$-ièmes",
          "déterminer un argument, passer en forme exponentielle, linéariser avec Euler, résoudre $z^n = z_0$ et placer les racines sur le cercle unité",
        ),
      ),
      mix(
        "exp-complexes-trigonometrie-approf",
        "Approfondissement — sommes trigonométriques, polygones réguliers et ouvertures",
        "approfondissement",
        [
          { old: "exp-complexes-algebrique-p10", take: [5, 6] },
          { old: "exp-complexes-geometrie-p10", take: [0, 1, 2, 3, 6] },
        ],
      ),
      cut(
        "exp-complexes-geometrie-p11",
        "exp-complexes-trigonometrie-formulaire",
        "Formulaire — formes trigonométrique et exponentielle, Moivre, Euler et racines",
        "formulaire",
        [0, 1, 2, 3, 4],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 4. Équations du second degré et polynômes dans ℂ
  // -------------------------------------------------------------------------
  {
    id: "exp-equations-polynomes",
    levelId: "expertes",
    number: 4,
    title: "Équations du second degré et polynômes dans $\\mathbb{C}$",
    subtitle: "Racines carrées, second degré réel et complexe, factorisation et degré supérieur",
    theme: "Algèbre",
    trimester: 1,
    description:
      "Résoudre toute équation du second degré à coefficients réels ou complexes : racines carrées d'un nombre complexe, formule du discriminant, somme et produit des racines, factorisation, équations de degré supérieur et nombre de racines d'un polynôme.",
    objectives: [
      "Résoudre une équation du second degré à coefficients réels dans $\\mathbb{C}$ et utiliser la somme et le produit des racines",
      "Déterminer les racines carrées d'un nombre complexe $\\alpha = a + ib$ par la méthode algébrique",
      "Résoudre une équation du second degré à coefficients complexes et factoriser le trinôme correspondant",
      "Résoudre une équation de degré supérieur par changement de variable ou recherche de racines évidentes",
      "Connaître le théorème du nombre de racines d'un polynôme (admis) et l'utiliser pour factoriser",
    ],
    methodsFrom: "exp-complexes-algebrique",
    parts: [
      o("exp-complexes-algebrique-p6"),
      o("exp-complexes-algebrique-p7"),
      o("exp-complexes-algebrique-p8"),
      nouvelle(
        "exp-equations-polynomes-methodes",
        prov(
          "Méthodes : résoudre et factoriser dans $\\mathbb{C}$",
          "calculer $\\Delta$, résoudre $z^2 = \\alpha$ par la méthode algébrique ou avec $\\Delta$, factoriser un trinôme, traiter une équation de degré supérieur",
        ),
      ),
      cut(
        "exp-complexes-algebrique-p10",
        "exp-equations-polynomes-approf",
        "Approfondissement — équations à coefficients complexes et factorisation",
        "approfondissement",
        [7],
      ),
      cut(
        "exp-complexes-algebrique-p11",
        "exp-equations-polynomes-formulaire",
        "Formulaire — second degré et racines carrées dans $\\mathbb{C}$",
        "formulaire",
        [3, 4, 5],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 5. Divisibilité, PGCD, Bézout et Gauss
  // -------------------------------------------------------------------------
  {
    id: "exp-arithmetique-bezout",
    levelId: "expertes",
    number: 5,
    title: "Divisibilité, PGCD, Bézout et Gauss",
    subtitle: "Division euclidienne, algorithme d'Euclide, nombres premiers et équations diophantiennes",
    theme: "Algèbre",
    trimester: 1,
    description:
      "Entrer dans l'arithmétique : divisibilité et division euclidienne, PGCD et algorithme d'Euclide, nombres premiers entre eux, théorèmes de Bézout et de Gauss, PPCM, nombres premiers, décomposition en produit de facteurs premiers, valuations $p$-adiques et équations diophantiennes $ax + by = c$.",
    objectives: [
      "Utiliser la division euclidienne et la relation de divisibilité dans $\\mathbb{Z}$",
      "Calculer le PGCD de deux entiers à l'aide de l'algorithme d'Euclide et justifier la méthode",
      "Trouver une relation de Bézout par remontée de l'algorithme d'Euclide et l'utiliser pour résoudre une équation diophantienne",
      "Appliquer le théorème de Gauss et ses conséquences en vérifiant soigneusement l'hypothèse de coprimalité",
      "Déterminer le PGCD et le PPCM de deux ou plusieurs entiers, et utiliser la relation $\\operatorname{PGCD}(a,b) \\times \\operatorname{PPCM}(a,b) = ab$",
      "Étudier la primalité d'un entier, utiliser le crible d'Ératosthène et démontrer l'infinité des nombres premiers",
      "Décomposer un entier en produit de facteurs premiers et utiliser la valuation $p$-adique pour calculer PGCD, PPCM et le nombre de diviseurs",
    ],
    exercisePools: ["exp-arithmetique-bezout"],
    parts: [
      o("exp-arithmetique-congruences-p0"),
      o("exp-arithmetique-congruences-p1"),
      o("exp-arithmetique-congruences-p2"),
      o("exp-arithmetique-bezout-p0"),
      o("exp-arithmetique-bezout-p1"),
      o("exp-arithmetique-bezout-p2"),
      o("exp-arithmetique-bezout-p3"),
      o("exp-arithmetique-bezout-p4"),
      o("exp-arithmetique-bezout-p5"),
      o("exp-arithmetique-bezout-p6"),
      o("exp-arithmetique-bezout-p7"),
      o("exp-arithmetique-bezout-p8"),
      o("exp-arithmetique-bezout-p9"),
      nouvelle(
        "exp-arithmetique-bezout-methodes",
        prov(
          "Méthodes : PGCD, Bézout, Gauss et équations diophantiennes",
          "dérouler l'algorithme d'Euclide, remonter pour obtenir une relation de Bézout, résoudre $ax + by = c$ et déterminer les solutions dans $\\mathbb{N}$",
        ),
      ),
      o("exp-arithmetique-bezout-p10"),
      o("exp-arithmetique-bezout-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 6. Congruences et arithmétique modulaire
  // -------------------------------------------------------------------------
  {
    id: "exp-arithmetique-congruences",
    levelId: "expertes",
    number: 6,
    title: "Congruences et arithmétique modulaire",
    subtitle: "Calculer avec les restes, cycles de puissances, critères de divisibilité et équations de congruence",
    theme: "Algèbre",
    trimester: 2,
    description:
      "Maîtriser la relation de congruence $a \\equiv b \\pmod n$ et ses compatibilités avec l'addition, la multiplication et les puissances ; déterminer des restes et des chiffres des unités, établir des critères de divisibilité, résoudre les équations $ax \\equiv b \\pmod n$ et les systèmes de congruences.",
    objectives: [
      "Reconnaître et appliquer la relation de congruence $a \\equiv b \\pmod{n}$ sous ses différentes caractérisations",
      "Calculer avec les congruences : addition, différence, produit et puissances, sans jamais diviser sans précaution",
      "Déterminer le reste d'une puissance ou le chiffre des unités d'un nombre en exhibant une période des restes",
      "Établir et utiliser les critères de divisibilité sur des chiffres, des dates ou des contrôles de calcul",
      "Résoudre une congruence du type $ax \\equiv b \\pmod{n}$ et un système simple de congruences",
      "Démontrer qu'une expression est divisible par un entier fixé par disjonction de cas sur les restes",
    ],
    exercisePools: ["exp-arithmetique-congruences"],
    parts: [
      o("exp-arithmetique-congruences-p3"),
      o("exp-arithmetique-congruences-p4"),
      o("exp-arithmetique-congruences-p5"),
      o("exp-arithmetique-congruences-p6"),
      o("exp-arithmetique-congruences-p7"),
      o("exp-arithmetique-congruences-p8"),
      o("exp-arithmetique-congruences-p9"),
      nouvelle(
        "exp-arithmetique-congruences-methodes",
        prov(
          "Méthodes : calculer modulo $n$ et résoudre $ax \\equiv b \\pmod n$",
          "réduire un exposant par périodicité, résoudre une congruence linéaire avec un inverse ou par disjonction de cas, traiter un système de congruences",
        ),
      ),
      o("exp-arithmetique-congruences-p10"),
      o("exp-arithmetique-congruences-p11"),
    ],
  },

  // -------------------------------------------------------------------------
  // 7. Matrices et suites
  // -------------------------------------------------------------------------
  {
    id: "exp-matrices",
    levelId: "expertes",
    number: 7,
    title: "Matrices et suites",
    subtitle: "Calcul matriciel, puissances, inverse, suites vectorielles et systèmes linéaires",
    theme: "Algèbre",
    trimester: 2,
    description:
      "Calculer avec les matrices : vocabulaire, produit matriciel et non-commutativité, matrice identité, puissances et formule du binôme, matrices inversibles et déterminant $2 \\times 2$, puis suites vectorielles $U_{n+1} = A U_n$, sommes de puissances et résolution matricielle des systèmes linéaires.",
    objectives: [
      "Reconnaître une matrice, sa taille, ses coefficients, et effectuer addition, multiplication par un réel et produit matriciel lorsque les dimensions le permettent",
      "Calculer un produit matriciel ligne par colonne et exploiter la bilinéarité, l'associativité et la non-commutativité du produit",
      "Utiliser la matrice identité, calculer les puissances $A^n$ d'une matrice et appliquer la formule du binôme lorsque les matrices permutent",
      "Caractériser l'inversibilité d'une matrice $2 \\times 2$ par son déterminant et calculer son inverse, puis résoudre un système linéaire par $X = A^{-1}B$",
      "Étudier une suite vectorielle définie par $U_{n+1} = A U_n$, démontrer $U_n = A^n U_0$ et interpréter les suites coordonnées",
      "Calculer des sommes de puissances et utiliser l'identité télescopique $(I-A)(I + A + \\cdots + A^{n-1}) = I - A^n$",
    ],
    exercisePools: ["exp-matrices"],
    parts: [
      o("exp-matrices-p0"),
      o("exp-matrices-p1"),
      o("exp-matrices-p2"),
      o("exp-matrices-p3"),
      o("exp-matrices-p4"),
      o("exp-matrices-p5"),
      o("exp-matrices-p6"),
      o("exp-matrices-p8"),
      o("exp-matrices-p9"),
      nouvelle(
        "exp-matrices-methodes",
        prov(
          "Méthodes : calculer, inverser, diagonaliser et modéliser par une matrice",
          "mener un calcul matriciel sans erreur, calculer $A^n$ par récurrence ou par binôme, inverser une matrice $2 \\times 2$, résoudre un système et étudier $U_{n+1} = A U_n$",
        ),
      ),
      cut(
        "exp-matrices-p10",
        "exp-matrices-approf",
        "Approfondissement — transposée, déterminant $3 \\times 3$, comatrice et diagonalisation",
        "approfondissement",
        [0, 1, 2, 3],
      ),
      cut(
        "exp-matrices-p11",
        "exp-matrices-formulaire",
        "Formulaire — matrices, puissances, inverse et suites",
        "formulaire",
        [0, 1, 2, 3, 4],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 8. Graphes : structure, chemins et matrice d'adjacence
  // -------------------------------------------------------------------------
  {
    id: "exp-graphes",
    levelId: "expertes",
    number: 8,
    title: "Graphes : structure, chemins et matrice d'adjacence",
    subtitle: "Graphes non orientés et orientés, degrés, connexité, matrice d'adjacence et chemins",
    theme: "Algèbre",
    trimester: 2,
    description:
      "Décrire un graphe non orienté ou orienté : sommets, arêtes, arcs, degrés, chaînes, chemins, circuits et connexité ; associer une matrice d'adjacence à un graphe et dénombrer les chemins de longueur $k$ à l'aide des puissances de cette matrice, y compris pour les graphes pondérés.",
    objectives: [
      "Décrire un graphe non orienté ou orienté : sommets, arêtes, arcs, degré, chaîne, chemin, longueur, connexité",
      "Calculer le nombre d'arêtes d'un graphe à partir des degrés et utiliser la somme des degrés",
      "Associer une matrice d'adjacence à un graphe orienté ou non orienté et lire les lignes et les colonnes",
      "Dénombrer les chemins de longueur $k$ entre deux sommets par les puissances $M^k$ de la matrice d'adjacence",
      "Adapter le dénombrement des chemins aux graphes pondérés et aux graphes probabilistes",
    ],
    methodsFrom: "exp-graphes-markov",
    parts: [
      o("exp-graphes-markov-p0"),
      o("exp-graphes-markov-p1"),
      o("exp-graphes-markov-p2"),
      o("exp-graphes-markov-p3"),
      o("exp-matrices-p7"),
      nouvelle(
        "exp-graphes-methodes",
        prov(
          "Méthodes : modéliser par un graphe et dénombrer des chemins",
          "lire et construire une matrice d'adjacence, calculer $M^k$ et interpréter ses coefficients, exploiter la somme des degrés et la connexité",
        ),
      ),
      cut(
        "exp-graphes-markov-p10",
        "exp-graphes-approf",
        "Approfondissement — arbres, coloration et graphe complet",
        "approfondissement",
        [0, 1, 2],
      ),
      mix(
        "exp-graphes-formulaire",
        "Formulaire — graphes, matrice d'adjacence et chemins",
        "formulaire",
        [
          { old: "exp-graphes-markov-p11", take: [0, 1, 2] },
          { old: "exp-matrices-p11", take: [5] },
        ],
      ),
    ],
  },

  // -------------------------------------------------------------------------
  // 9. Chaînes de Markov et marches aléatoires
  // -------------------------------------------------------------------------
  {
    id: "exp-markov",
    levelId: "expertes",
    number: 9,
    title: "Chaînes de Markov et marches aléatoires",
    subtitle: "Graphes probabilistes, matrices de transition, état stable et convergence",
    theme: "Probabilités",
    trimester: 3,
    description:
      "Modéliser une expérience aléatoire par un graphe probabiliste et une matrice de transition, calculer l'état probabiliste $P_n = P_0 A^n$, étudier les chaînes de Markov, les marches aléatoires et déterminer l'état stable en résolvant $PA = P$ avec la condition de somme $1$.",
    objectives: [
      "Reconnaître un graphe probabiliste et écrire sa matrice de transition, en vérifiant que chaque ligne est de somme $1$",
      "Calculer l'état probabiliste $P_n$ après $n$ étapes par récurrence ou par la formule $P_n = P_0 A^n$",
      "Modéliser une marche aléatoire par un graphe probabiliste ou une chaîne de Markov et calculer des probabilités d'états",
      "Déterminer l'état stable d'une chaîne de Markov en résolvant $PA = P$ avec la condition de somme $1$",
      "Justifier la convergence de $P_n$ vers l'état stable dans le cas à deux états et interpréter le résultat",
    ],
    exercisePools: ["exp-graphes-markov"],
    parts: [
      o("exp-graphes-markov-p4"),
      o("exp-graphes-markov-p5"),
      o("exp-graphes-markov-p6"),
      o("exp-graphes-markov-p7"),
      o("exp-graphes-markov-p8"),
      o("exp-graphes-markov-p9"),
      nouvelle(
        "exp-markov-methodes",
        prov(
          "Méthodes : matrice de transition, état après $n$ étapes et état stable",
          "écrire la matrice de transition, calculer $P_n$ par récurrence ou en diagonalisant, résoudre $PA = P$ et interpréter l'état stable",
        ),
      ),
      mix(
        "exp-markov-approf",
        "Approfondissement — convergence rigoureuse et matrices doublement stochastiques",
        "approfondissement",
        [
          { old: "exp-graphes-markov-p10", take: [3, 4] },
          { old: "exp-matrices-p10", take: [4] },
        ],
      ),
      mix(
        "exp-markov-formulaire",
        "Formulaire — graphes probabilistes, chaînes de Markov et état stable",
        "formulaire",
        [
          { old: "exp-graphes-markov-p11", take: [3, 4, 5] },
          { old: "exp-matrices-p11", take: [6] },
        ],
      ),
    ],
  },
];
