import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités conditionnelles n°4.
 * Problème de synthèse en trois exercices (12 questions) réinvestissant les
 * suites géométriques : victoires enchaînées et suite de probabilités (6,5 pts),
 * deux urnes paramétrées et équation du second degré (6,5 pts),
 * quatre feux tricolores indépendants et probabilité conditionnelle (7 pts).
 */
const exam: Exam = {
  id: "llg-1re-probabilites-conditionnelles-4",
  levelId: "premiere",
  chapterId: "1re-probabilites-conditionnelles",
  title: "Devoir type LLG / Henry-IV — Probabilités conditionnelles (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Problème de synthèse : trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : suite de probabilités et réinvestissement des suites géométriques, deux urnes paramétrées et second degré, quatre feux tricolores indépendants. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Probabilités conditionnelles",
    "Suites géométriques",
    "Second degré",
    "Synthèse",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Parties enchaînées et suite de probabilités
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Parties enchaînées et suite de probabilités",
      statement: r`Un joueur participe à une série de parties d'un jeu. La probabilité qu'il gagne la première partie est $\dfrac{1}{2}$.

Pour tout entier $n \geqslant 1$, on note $p_n$ la probabilité que le joueur gagne la $n$-ième partie. On admet que le résultat d'une partie ne dépend que de celui de la partie précédente :
- s'il a gagné la partie précédente, il gagne la suivante avec la probabilité $\dfrac{3}{4}$ ;
- s'il a perdu la partie précédente, il gagne la suivante avec la probabilité $\dfrac{1}{2}$.

On note $G_n$ l'événement « le joueur gagne la $n$-ième partie ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $p_2$, probabilité que le joueur gagne la deuxième partie.`,
          answer: { type: "numeric", value: 0.625, tolerance: 0 },
          points: 1.5,
          solution: r`Les événements $G_1$ et $\overline{G_1}$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$p_2 = P(G_2) = P(G_1\cap G_2) + P(\overline{G_1}\cap G_2).$$
Par la formule des probabilités composées,
$$P(G_1\cap G_2) = P(G_1)\times P_{G_1}(G_2) = \frac{1}{2}\times\frac{3}{4} = \frac{3}{8},$$
$$P(\overline{G_1}\cap G_2) = P(\overline{G_1})\times P_{\overline{G_1}}(G_2) = \frac{1}{2}\times\frac{1}{2} = \frac{1}{4}.$$
Ainsi,
$$p_2 = \frac{3}{8} + \frac{1}{4} = \frac{3}{8} + \frac{2}{8} = \frac{5}{8} = 0{,}625.$$
La probabilité que le joueur gagne la deuxième partie est donc $p_2 = \dfrac{5}{8}$.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Probabilités composées"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité que le joueur ait gagné la première partie sachant qu'il a gagné la deuxième.`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 1.5,
          solution: r`On cherche $P_{G_2}(G_1)$. Par définition de la probabilité conditionnelle,
$$P_{G_2}(G_1) = \frac{P(G_1\cap G_2)}{P(G_2)}.$$
D'après la question précédente,
$$P(G_1\cap G_2) = \frac{3}{8} \qquad\text{et}\qquad P(G_2) = \frac{5}{8}.$$
Donc
$$P_{G_2}(G_1) = \frac{\frac{3}{8}}{\frac{5}{8}} = \frac{3}{5}.$$
Sachant que le joueur a gagné la deuxième partie, la probabilité qu'il ait gagné la première vaut
$$P_{G_2}(G_1) = \frac{3}{5} = 0{,}6.$$`,
          skills: ["Bayes", "Probabilité conditionnelle", "Probabilité inverse"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 1$, $p_{n+1} = \dfrac{1}{4}p_n + \dfrac{1}{2}$. En déduire l'expression de $p_n$ en fonction de $n$ pour tout entier $n \geqslant 1$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "2/3-1/6*(1/4)^(n-1)", variable: "n" },
          points: 2,
          solution: r`Soit $n \geqslant 1$. Les événements $G_n$ et $\overline{G_n}$ forment une partition de l'univers. D'après la formule des probabilités totales appliquée à $G_{n+1}$,
$$p_{n+1} = P(G_n)\times P_{G_n}(G_{n+1}) + P(\overline{G_n})\times P_{\overline{G_n}}(G_{n+1}).$$
En utilisant les données de l'énoncé,
$$p_{n+1} = p_n\times\frac{3}{4} + (1 - p_n)\times\frac{1}{2} = \frac{3}{4}p_n + \frac{1}{2} - \frac{1}{2}p_n = \frac{1}{4}p_n + \frac{1}{2}.$$
On a donc bien
$$p_{n+1} = \frac{1}{4}p_n + \frac{1}{2}.$$

Cherchons le point fixe $\ell$ de cette relation :
$$\ell = \frac{1}{4}\ell + \frac{1}{2} \iff \frac{3}{4}\ell = \frac{1}{2} \iff \ell = \frac{2}{3}.$$
Posons $u_n = p_n - \dfrac{2}{3}$. Alors, pour tout $n \geqslant 1$,
$$u_{n+1} = p_{n+1} - \frac{2}{3} = \frac{1}{4}p_n + \frac{1}{2} - \frac{2}{3} = \frac{1}{4}p_n - \frac{1}{6} = \frac{1}{4}\left(p_n - \frac{2}{3}\right) = \frac{1}{4}u_n.$$
La suite $(u_n)$ est donc géométrique de raison $\dfrac{1}{4}$ et de premier terme
$$u_1 = p_1 - \frac{2}{3} = \frac{1}{2} - \frac{2}{3} = -\frac{1}{6}.$$
Ainsi, pour tout entier $n \geqslant 1$,
$$u_n = u_1\times\left(\frac{1}{4}\right)^{n-1} = -\frac{1}{6}\left(\frac{1}{4}\right)^{n-1},$$
et donc
$$p_n = \frac{2}{3} - \frac{1}{6}\left(\frac{1}{4}\right)^{n-1}.$$
Vérification : pour $n = 1$, $p_1 = \dfrac{2}{3} - \dfrac{1}{6} = \dfrac{1}{2}$ ; pour $n = 2$, $p_2 = \dfrac{2}{3} - \dfrac{1}{24} = \dfrac{16}{24} - \dfrac{1}{24} = \dfrac{15}{24} = \dfrac{5}{8}$, ce qui est cohérent.`,
          skills: ["Suite géométrique", "Récurrence", "Probabilités totales"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $p_n \geqslant 0{,}66$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, pour tout $n \geqslant 1$,
$$p_n \geqslant 0{,}66 \iff \frac{2}{3} - \frac{1}{6}\left(\frac{1}{4}\right)^{n-1} \geqslant 0{,}66 \iff \frac{1}{6}\left(\frac{1}{4}\right)^{n-1} \leqslant \frac{2}{3} - \frac{66}{100}.$$
Or
$$\frac{2}{3} - \frac{66}{100} = \frac{200}{300} - \frac{198}{300} = \frac{2}{300} = \frac{1}{150}.$$
La condition devient donc
$$\frac{1}{6}\left(\frac{1}{4}\right)^{n-1} \leqslant \frac{1}{150} \iff \left(\frac{1}{4}\right)^{n-1} \leqslant \frac{6}{150} = \frac{1}{25},$$
ce qui équivaut, en passant aux inverses (tous positifs), à
$$4^{n-1} \geqslant 25.$$
Or $4^2 = 16 < 25$ et $4^3 = 64 \geqslant 25$. Le plus petit entier $n - 1$ tel que $4^{n-1} \geqslant 25$ est donc $n - 1 = 3$, c'est-à-dire $n = 4$.

Vérifions directement :
$$p_3 = \frac{2}{3} - \frac{1}{6}\left(\frac{1}{4}\right)^2 = \frac{2}{3} - \frac{1}{96} = \frac{64 - 1}{96} = \frac{63}{96} = \frac{21}{32} = 0{,}65625 < 0{,}66,$$
$$p_4 = \frac{2}{3} - \frac{1}{6}\left(\frac{1}{4}\right)^3 = \frac{2}{3} - \frac{1}{384} = \frac{256 - 1}{384} = \frac{255}{384} = \frac{85}{128} = 0{,}6640625 \geqslant 0{,}66.$$
Le plus petit entier cherché est donc
$$n = 4.$$`,
          skills: ["Inéquation", "Puissances", "Seuil"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Deux urnes paramétrées
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Deux urnes paramétrées et second degré",
      statement: r`Soit $n$ un entier naturel non nul. On dispose de deux urnes :
- l'urne $A$ contient $2$ boules rouges et $n$ boules bleues ;
- l'urne $B$ contient $n$ boules rouges et $1$ boule bleue.

On lance une pièce de monnaie équilibrée : si elle affiche pile, on tire une boule au hasard dans l'urne $A$ ; si elle affiche face, on tire une boule au hasard dans l'urne $B$. Toutes les boules sont indiscernables au toucher.

On note :
- $A$ l'événement « on tire dans l'urne $A$ » ;
- $B$ l'événement « on tire dans l'urne $B$ » ;
- $R$ l'événement « la boule tirée est rouge ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $P(R) = \dfrac{n^2 + 4n + 2}{2(n+1)(n+2)}$. Donner l'expression de $P(R)$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "(n^2+4*n+2)/(2*(n+1)*(n+2))", variable: "n" },
          points: 2,
          solution: r`La pièce étant équilibrée,
$$P(A) = P(B) = \frac{1}{2}.$$
Dans l'urne $A$, il y a $2$ boules rouges sur $n + 2$ boules, donc
$$P_A(R) = \frac{2}{n+2}.$$
Dans l'urne $B$, il y a $n$ boules rouges sur $n + 1$ boules, donc
$$P_B(R) = \frac{n}{n+1}.$$
Les événements $A$ et $B$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(R) = P(A)\times P_A(R) + P(B)\times P_B(R) = \frac{1}{2}\times\frac{2}{n+2} + \frac{1}{2}\times\frac{n}{n+1}.$$
Mettons cette somme au même dénominateur :
$$P(R) = \frac{1}{2}\left(\frac{2}{n+2} + \frac{n}{n+1}\right) = \frac{1}{2}\times\frac{2(n+1) + n(n+2)}{(n+1)(n+2)}.$$
Or
$$2(n+1) + n(n+2) = 2n + 2 + n^2 + 2n = n^2 + 4n + 2.$$
Ainsi,
$$P(R) = \frac{n^2 + 4n + 2}{2(n+1)(n+2)}.$$
L'expression demandée en fonction de $n$ est donc
$$\frac{n^2 + 4n + 2}{2(n+1)(n+2)}.$$
Vérification pour $n = 1$ : $P(R) = \dfrac{1+4+2}{2\times 2\times 3} = \dfrac{7}{12}$.`,
          skills: ["Probabilités totales", "Calcul littéral", "Paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour $n = 2$, calculer la probabilité $P_R(A)$ que la boule ait été tirée dans l'urne $A$ sachant qu'elle est rouge.`,
          answer: { type: "numeric", value: 3 / 7 },
          points: 1.5,
          solution: r`Pour $n = 2$, l'urne $A$ contient $2$ boules rouges et $2$ boules bleues, soit $4$ boules, et l'urne $B$ contient $2$ boules rouges et $1$ boule bleue, soit $3$ boules. Ainsi,
$$P(A\cap R) = P(A)\times P_A(R) = \frac{1}{2}\times\frac{2}{4} = \frac{1}{4},$$
et
$$P(R) = \frac{1}{2}\times\frac{2}{4} + \frac{1}{2}\times\frac{2}{3} = \frac{1}{4} + \frac{1}{3} = \frac{3}{12} + \frac{4}{12} = \frac{7}{12},$$
ce qui est cohérent avec la formule de la question 1 : pour $n = 2$, $\dfrac{4+8+2}{2\times 3\times 4} = \dfrac{14}{24} = \dfrac{7}{12}$.

Par définition de la probabilité conditionnelle,
$$P_R(A) = \frac{P(A\cap R)}{P(R)} = \frac{\frac{1}{4}}{\frac{7}{12}} = \frac{1}{4}\times\frac{12}{7} = \frac{3}{7}.$$
Donc, pour $n = 2$,
$$P_R(A) = \frac{3}{7}.$$`,
          skills: ["Bayes", "Probabilité conditionnelle", "Probabilités totales"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On cherche les entiers $n \geqslant 1$ tels que $P(R) = \dfrac{7}{12}$. Montrer que ces entiers sont les solutions de l'équation $n^2 - 3n + 2 = 0$, puis donner la somme de ces entiers.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1,
$$P(R) = \frac{7}{12} \iff \frac{n^2 + 4n + 2}{2(n+1)(n+2)} = \frac{7}{12}.$$
Pour $n \geqslant 1$, les dénominateurs sont strictement positifs. En multipliant par $12(n+1)(n+2)$ :
$$6(n^2 + 4n + 2) = 7(n+1)(n+2).$$
Développons :
$$6n^2 + 24n + 12 = 7(n^2 + 3n + 2) = 7n^2 + 21n + 14.$$
En regroupant tous les termes dans le membre de droite,
$$0 = 7n^2 + 21n + 14 - 6n^2 - 24n - 12 = n^2 - 3n + 2.$$
Les entiers cherchés vérifient donc bien
$$n^2 - 3n + 2 = 0.$$
On calcule le discriminant : $\Delta = (-3)^2 - 4\times 1\times 2 = 9 - 8 = 1$, d'où les deux solutions
$$n_1 = \frac{3 - 1}{2} = 1, \qquad n_2 = \frac{3 + 1}{2} = 2.$$
Ces deux entiers sont bien non nuls. La somme des valeurs de $n$ solutions est donc
$$n_1 + n_2 = 1 + 2 = 3.$$
On vérifie que pour $n = 1$ comme pour $n = 2$, $P(R) = \dfrac{7}{12}$.`,
          skills: ["Second degré", "Équation", "Discriminant"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour $n = 1$, parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$P(R) = \dfrac{7}{12}$.`,
            r`$P(A\cap R) = \dfrac{1}{3}$.`,
            r`Les événements $A$ et $R$ sont indépendants.`,
            r`$P_R(A) = \dfrac{4}{7}$.`,
            r`$P(R)$ augmente strictement lorsque $n$ augmente.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Pour $n = 1$, l'urne $A$ contient $2$ boules rouges et $1$ boule bleue ($3$ boules) et l'urne $B$ contient $1$ boule rouge et $1$ boule bleue ($2$ boules). Ainsi,
$$P(R) = \frac{1}{2}\times\frac{2}{3} + \frac{1}{2}\times\frac{1}{2} = \frac{1}{3} + \frac{1}{4} = \frac{7}{12}.$$
L'affirmation 1 est vraie, et
$$P(A\cap R) = \frac{1}{2}\times\frac{2}{3} = \frac{1}{3}.$$
L'affirmation 2 est vraie.

Deux événements $A$ et $R$ sont indépendants si et seulement si $P(A\cap R) = P(A)\times P(R)$. Or
$$P(A)\times P(R) = \frac{1}{2}\times\frac{7}{12} = \frac{7}{24}, \qquad P(A\cap R) = \frac{1}{3} = \frac{8}{24}.$$
Comme $\dfrac{8}{24}\neq\dfrac{7}{24}$, les événements $A$ et $R$ ne sont pas indépendants. L'affirmation 3 est fausse.

Enfin,
$$P_R(A) = \frac{P(A\cap R)}{P(R)} = \frac{\frac{1}{3}}{\frac{7}{12}} = \frac{1}{3}\times\frac{12}{7} = \frac{4}{7}.$$
L'affirmation 4 est vraie.

Pour l'affirmation 5, comparons $P(R)$ pour $n = 1$ et $n = 2$ : on a trouvé $P(R) = \dfrac{7}{12}$ dans les deux cas. La probabilité $P(R)$ n'est donc pas strictement croissante en $n$ ; l'affirmation 5 est fausse.

Les affirmations vraies sont donc la première, la deuxième et la quatrième.`,
          skills: ["Indépendance", "Bayes", "Analyse de propositions"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Quatre feux tricolores
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Quatre feux tricolores indépendants",
      statement: r`Un automobiliste traverse chaque jour quatre feux tricolores. On admet que, pour chaque feu, la probabilité que le feu soit vert lorsqu'il arrive est $\dfrac{2}{3}$, et que les couleurs des quatre feux sont indépendantes les unes des autres.

On note $X$ la variable aléatoire égale au nombre de feux rouges rencontrés par l'automobiliste lors de sa traversée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité que les quatre feux soient verts.`,
          answer: { type: "numeric", value: 16 / 81 },
          points: 1.5,
          solution: r`Pour chaque feu, la probabilité qu'il soit vert est $\dfrac{2}{3}$. Les quatre feux étant indépendants, la probabilité que les quatre soient verts est le produit des probabilités :
$$P(\text{les quatre feux sont verts}) = \left(\frac{2}{3}\right)^4 = \frac{2^4}{3^4} = \frac{16}{81}.$$
Ainsi, la probabilité que l'automobiliste ne rencontre aucun feu rouge vaut $\dfrac{16}{81}$.`,
          skills: ["Indépendance", "Répétition indépendante", "Puissances"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité que l'automobiliste rencontre exactement trois feux rouges.`,
          answer: { type: "numeric", value: 8 / 81 },
          points: 1.5,
          solution: r`Rencontrer exactement trois feux rouges signifie qu'un seul des quatre feux est vert. Il y a $4$ choix possibles pour le feu vert. Pour chacun de ces choix, la probabilité de l'issue correspondante est
$$\left(\frac{2}{3}\right)\times\left(\frac{1}{3}\right)^3 = \frac{2}{3}\times\frac{1}{27} = \frac{2}{81}.$$
Ces $4$ événements sont incompatibles et de même probabilité, donc la probabilité cherchée vaut
$$4\times\frac{2}{81} = \frac{8}{81}.$$
Ainsi, $P(X = 3) = \dfrac{8}{81}$.`,
          skills: ["Répétition indépendante", "Dénombrement", "Événements incompatibles"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sachant que l'automobiliste a rencontré au moins un feu rouge, calculer la probabilité qu'il en ait rencontré exactement deux.`,
          answer: { type: "numeric", value: 24 / 65 },
          points: 2,
          solution: r`Notons $E$ l'événement « l'automobiliste a rencontré au moins un feu rouge ». Son contraire est l'événement « les quatre feux sont verts », de probabilité $\dfrac{16}{81}$ (question 1). Donc
$$P(E) = 1 - \frac{16}{81} = \frac{65}{81}.$$

Calculons maintenant $P(X = 2)$, probabilité de rencontrer exactement deux feux rouges (et donc deux feux verts). Il y a $\binom{4}{2} = 6$ façons de choisir les deux feux rouges. Chaque configuration a pour probabilité
$$\left(\frac{1}{3}\right)^2\times\left(\frac{2}{3}\right)^2 = \frac{1}{9}\times\frac{4}{9} = \frac{4}{81}.$$
Ces $6$ configurations étant incompatibles,
$$P(X = 2) = 6\times\frac{4}{81} = \frac{24}{81} = \frac{8}{27}.$$
L'événement $\{X = 2\}$ est inclus dans $E$, donc $P(\{X=2\}\cap E) = P(X=2)$. Par définition de la probabilité conditionnelle,
$$P_E(X = 2) = \frac{P(X = 2)}{P(E)} = \frac{\frac{24}{81}}{\frac{65}{81}} = \frac{24}{65}.$$
Sachant qu'il a rencontré au moins un feu rouge, la probabilité qu'il en ait rencontré exactement deux vaut donc
$$\frac{24}{65} \approx 0{,}369.$$`,
          skills: ["Probabilité conditionnelle", "Événement contraire", "Répétition indépendante"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On suppose maintenant que l'automobiliste traverse $n$ feux indépendants (où $n \geqslant 1$ est un entier), chacun étant vert avec la probabilité $\dfrac{2}{3}$. Exprimer la probabilité que les $n$ feux soient tous verts en fonction de $n$.`,
          answer: { type: "expression", expected: "(2/3)^n", variable: "n" },
          points: 2,
          solution: r`Pour chaque feu, la probabilité d'être vert est $\dfrac{2}{3}$. Les $n$ feux étant indépendants, la probabilité qu'ils soient tous verts est le produit de $n$ facteurs égaux à $\dfrac{2}{3}$ :
$$P(\text{les } n \text{ feux sont verts}) = \left(\frac{2}{3}\right)^n.$$
L'expression demandée en fonction de $n$ est donc
$$\left(\frac{2}{3}\right)^n.$$
Pour $n = 4$, on retrouve $\left(\dfrac{2}{3}\right)^4 = \dfrac{16}{81}$, ce qui est cohérent avec la question 1. On peut aussi remarquer que cette probabilité tend vers $0$ lorsque $n$ devient grand, puisque $0 < \dfrac{2}{3} < 1$.`,
          skills: ["Répétition indépendante", "Expression littérale", "Puissances"],
        },
      ],
    },
  ],
};

export default exam;
