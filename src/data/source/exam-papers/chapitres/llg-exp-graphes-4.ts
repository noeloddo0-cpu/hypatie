import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice
 * d'adjacence n°4. Problème de synthèse : graphe pondéré et puissances
 * d'une matrice (réinvestissement du chapitre Matrices), graphe biparti
 * complet K_{3,n}, graphe de Petersen et coloration.
 */
const exam: Exam = {
  id: "llg-exp-graphes-4",
  levelId: "expertes",
  chapterId: "exp-graphes",
  title:
    "Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice d'adjacence (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : graphe pondéré à deux sommets et puissances d'une matrice, graphe biparti complet K3,n et dénombrement de chaînes, graphe de Petersen, coloration et ensemble indépendant. Ce problème de synthèse réinvestit le chapitre sur les matrices. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Graphes", "Graphe pondéré", "Matrices", "Coloration"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un graphe pondéré et les puissances d'une matrice",
      statement: r`On considère un graphe orienté pondéré à deux sommets $A$ et $B$, dont la matrice des poids est
$$ W = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}. $$
Le coefficient $(1,1)$ vaut $3$ (poids de la boucle $A \to A$), le coefficient $(1,2)$ vaut $1$ (poids de l'arc $A \to B$), le coefficient $(2,1)$ vaut $2$ (poids de l'arc $B \to A$) et le coefficient $(2,2)$ vaut $2$ (poids de la boucle $B \to B$). Le poids d'un chemin est le produit des poids des arcs qui le composent. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de la matrice $W^k$ est la somme des poids des chemins de longueur $k$ allant du sommet $i$ au sommet $j$. On note $I = I_2$ la matrice identité d'ordre $2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le coefficient $(A,A)$ de la matrice $W^2$.`,
          answer: { type: "numeric", value: 11, tolerance: 0 },
          points: 1.5,
          solution: r`Le coefficient $(A,A)$ de $W^2$ est la somme des poids des chemins de longueur $2$ allant de $A$ à $A$. Il y a deux types de chemins :
- celui qui reste en $A$ deux fois de suite : $A \to A \to A$, de poids $3 \times 3 = 9$ ;
- celui qui fait l'aller-retour $A \to B \to A$, de poids $1 \times 2 = 2$.

En additionnant ces deux poids, on obtient
$$ (W^2)_{A,A} = 9 + 2 = 11. $$
On peut aussi calculer la matrice $W^2$ par produit matriciel :
$$ W^2 = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix} = \begin{pmatrix} 3 \times 3 + 1 \times 2 & 3 \times 1 + 1 \times 2 \\ 2 \times 3 + 2 \times 2 & 2 \times 1 + 2 \times 2 \end{pmatrix} = \begin{pmatrix} 11 & 5 \\ 10 & 6 \end{pmatrix}. $$
Le coefficient $(A,A)$ de $W^2$ vaut bien $11$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Produit matriciel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la somme de tous les coefficients de la matrice $W^2$.`,
          answer: { type: "numeric", value: 32, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1,
$$ W^2 = \begin{pmatrix} 11 & 5 \\ 10 & 6 \end{pmatrix}. $$
La somme de tous ses coefficients vaut
$$ 11 + 5 + 10 + 6 = 32. $$

On peut aussi interpréter ce résultat par les sommes des lignes de $W$. La première ligne de $W$ a pour somme $3 + 1 = 4$, et la deuxième ligne a pour somme $2 + 2 = 4$. Ainsi, pour toute matrice ligne $(x,y)$, le produit $(x,y)W$ a pour somme $4(x+y)$. En appliquant ceci aux deux lignes de $W^2 = W \times W$, chacune des deux lignes de $W^2$ a pour somme $4 \times 4 = 16$. La somme de tous les coefficients de $W^2$ est donc
$$ 16 + 16 = 32. $$
On retrouve bien le résultat du calcul direct.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Somme de coefficients"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Exprimer le coefficient $(A,A)$ de la matrice $W^n$ en fonction de l'entier $n \geqslant 1$.`,
          answer: { type: "expression", expected: "(2*4^n+1)/3", variable: "n" },
          points: 1.75,
          solution: r`Commençons par remarquer que la matrice $W$ vérifie une relation simple. D'après la question 1, $W^2 = \begin{pmatrix} 11 & 5 \\ 10 & 6 \end{pmatrix}$. Par ailleurs,
$$ 5W - 4I = \begin{pmatrix} 15 & 5 \\ 10 & 10 \end{pmatrix} - \begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 11 & 5 \\ 10 & 6 \end{pmatrix}. $$
On a donc
$$ W^2 = 5W - 4I. $$
Posons, pour tout entier $n \geqslant 1$,
$$ a_n = \frac{4^n - 1}{3}, \qquad b_n = \frac{4 - 4^n}{3}. $$
Montrons par récurrence que $W^n = a_n W + b_n I$. Pour $n = 1$, $a_1 = 1$ et $b_1 = 0$, donc $a_1 W + b_1 I = W$. Si $W^n = a_n W + b_n I$, alors, en utilisant $W^2 = 5W - 4I$,
$$ W^{n+1} = a_n W^2 + b_n W = a_n(5W - 4I) + b_n W = (5a_n + b_n)W - 4a_n I. $$
Or
$$ 5a_n + b_n = \frac{5(4^n - 1) + (4 - 4^n)}{3} = \frac{4 \times 4^n - 1}{3} = \frac{4^{n+1} - 1}{3} = a_{n+1}, $$
et
$$ -4a_n = \frac{-4(4^n - 1)}{3} = \frac{4 - 4^{n+1}}{3} = b_{n+1}. $$
La récurrence est donc établie : pour tout $n \geqslant 1$, $W^n = a_n W + b_n I$.

Le coefficient $(1,1)$ de $W^n$ vaut donc
$$ (W^n)_{1,1} = 3a_n + b_n = \frac{3(4^n - 1)}{3} + \frac{4 - 4^n}{3} = \frac{3 \times 4^n - 3 + 4 - 4^n}{3} = \frac{2 \times 4^n + 1}{3}. $$
Contrôles : pour $n = 1$, $(2 \times 4 + 1)/3 = 9/3 = 3$ ; pour $n = 2$, $(2 \times 16 + 1)/3 = 33/3 = 11$. L'expression demandée est $\dfrac{2 \times 4^n + 1}{3}$.`,
          skills: ["Graphes pondérés", "Matrices", "Récurrence", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n \geqslant 1$, la somme des coefficients de chaque ligne de $W^n$ vaut $4^n$.`,
            r`Pour tout entier $n \geqslant 1$, le coefficient $(A,A)$ de $W^n$ vaut $\dfrac{2 \times 4^n + 1}{3}$.`,
            r`Pour tout entier $n \geqslant 1$, le coefficient $(A,B)$ de $W^n$ vaut $4^n - 1$.`,
            r`$W^2 = \begin{pmatrix} 11 & 5 \\ 10 & 6 \end{pmatrix}$.`,
            r`Pour tout entier $n \geqslant 1$, la matrice $W^n$ est diagonale.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** Notons $U = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. La somme des coefficients d'une ligne de $W$ est $4$, donc
$$ WU = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 4 \end{pmatrix} = 4U. $$
Montrons par récurrence que $W^n U = 4^n U$ pour tout $n \geqslant 1$. C'est vrai pour $n = 1$. Si $W^n U = 4^n U$, alors
$$ W^{n+1}U = W(W^nU) = W(4^nU) = 4^n WU = 4^n \times 4U = 4^{n+1}U. $$
Cela signifie que la somme des coefficients de chaque ligne de $W^n$ vaut $4^n$. La proposition est vraie.

**Proposition 2 (vraie).** C'est le résultat de la question 3 : $(W^n)_{A,A} = \dfrac{2 \times 4^n + 1}{3}$.

**Proposition 3 (fausse).** D'après la question 3, $W^n = a_n W + b_n I$ avec $a_n = \dfrac{4^n - 1}{3}$ et $b_n = \dfrac{4 - 4^n}{3}$. Le coefficient $(A,B)$ de $W^n$ vaut donc $a_n \times 1 + b_n \times 0 = \dfrac{4^n - 1}{3}$, et non $4^n - 1$. Pour $n = 1$, on obtient $1$, alors que $4^1 - 1 = 3$.

**Proposition 4 (vraie).** Le calcul de la question 1 donne $W^2 = \begin{pmatrix} 11 & 5 \\ 10 & 6 \end{pmatrix}$.

**Proposition 5 (fausse).** Pour $n = 1$, $W = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$ n'est pas diagonale, car son coefficient $(1,2)$ vaut $1 \neq 0$. Plus généralement, le coefficient $(A,B)$ de $W^n$ vaut $(4^n - 1)/3$, qui est non nul pour tout $n \geqslant 1$.

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Graphes pondérés", "Matrices", "Récurrence", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Le graphe biparti complet K3,n",
      statement: r`Pour tout entier $n \geqslant 1$, on note $K_{3,n}$ le graphe non orienté complet biparti dont les sommets sont $A_1$, $A_2$, $A_3$ d'une part et $B_1, B_2, \dots, B_n$ d'autre part. Ses arêtes sont toutes les paires $\{A_i, B_j\}$ avec $1 \leqslant i \leqslant 3$ et $1 \leqslant j \leqslant n$ ; il n'y a aucune arête entre deux sommets $A_i$, ni entre deux sommets $B_j$. On note $M_n$ la matrice d'adjacence de $K_{3,n}$, les sommets étant rangés dans l'ordre $A_1, A_2, A_3, B_1, \dots, B_n$. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M_n^k$ est le nombre de chaînes de longueur $k$ reliant le sommet $i$ au sommet $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer le nombre d'arêtes du graphe $K_{3,n}$ en fonction de l'entier $n \geqslant 1$.`,
          answer: { type: "expression", expected: "3*n", variable: "n" },
          points: 1.25,
          solution: r`Une arête de $K_{3,n}$ est déterminée par le choix d'un sommet de la partie $\{A_1, A_2, A_3\}$ et d'un sommet de la partie $\{B_1, \dots, B_n\}$. Il y a $3$ choix pour le sommet $A_i$ et $n$ choix pour le sommet $B_j$, donc
$$ 3 \times n = 3n $$
arêtes.

On peut aussi raisonner avec les degrés. Chaque sommet $A_i$ est adjacent à tous les $B_j$, donc son degré vaut $n$ ; il y a $3$ sommets $A_i$, ce qui donne une contribution de $3n$ à la somme des degrés. Chaque sommet $B_j$ est adjacent à tous les $A_i$, donc son degré vaut $3$ ; il y a $n$ sommets $B_j$, ce qui donne une contribution de $3n$. La somme des degrés vaut donc $3n + 3n = 6n$, et le nombre d'arêtes est la moitié de cette somme, soit $6n/2 = 3n$. L'expression demandée est $3n$.`,
          skills: ["Graphes", "Graphes bipartis complets", "Arêtes", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour $n = 4$, calculer la somme des carrés des degrés des sommets du graphe $K_{3,4}$.`,
          answer: { type: "numeric", value: 84, tolerance: 0 },
          points: 1.5,
          solution: r`Dans le graphe $K_{3,4}$, il y a $3$ sommets de la première partie et $4$ sommets de la seconde partie. Chaque sommet $A_i$ est adjacent aux $4$ sommets $B_j$, donc son degré vaut $4$ : la contribution des trois sommets $A_i$ à la somme des carrés des degrés est
$$ 3 \times 4^2 = 3 \times 16 = 48. $$
Chaque sommet $B_j$ est adjacent aux $3$ sommets $A_i$, donc son degré vaut $3$ : la contribution des quatre sommets $B_j$ est
$$ 4 \times 3^2 = 4 \times 9 = 36. $$
La somme des carrés des degrés vaut donc
$$ 48 + 36 = 84. $$
On peut rappeler que cette quantité est aussi la somme de tous les coefficients de la matrice $M_4^2$ : elle compte les chaînes de longueur $2$ du graphe, en choisissant le sommet intermédiaire puis le point de départ et le point d'arrivée parmi ses voisins.`,
          skills: ["Graphes", "Graphes bipartis complets", "Degrés", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour $n = 4$, déterminer le coefficient $(A_1, A_1)$ de la matrice $M_4^4$.`,
          answer: { type: "numeric", value: 48, tolerance: 0 },
          points: 1.5,
          solution: r`Le coefficient $(A_1,A_1)$ de $M_4^4$ est le nombre de chaînes de longueur $4$ allant de $A_1$ à $A_1$ dans $K_{3,4}$.

Comme le graphe est biparti, toute arête relie un sommet $A$ à un sommet $B$, et réciproquement : une chaîne de longueur $4$ partant de $A_1$ est donc nécessairement de la forme
$$ A_1 - B_j - A_k - B_l - A_1, $$
où $j$ et $l$ sont des indices de $\{1, 2, 3, 4\}$ et $k$ un indice de $\{1, 2, 3\}$. Réciproquement, toute suite de cette forme est bien une chaîne de longueur $4$ allant de $A_1$ à $A_1$, car dans $K_{3,4}$ chaque sommet $A$ est adjacent à chaque sommet $B$.

Il y a $4$ choix pour $j$, $3$ choix pour $k$ et $4$ choix pour $l$, donc
$$ 4 \times 3 \times 4 = 48 $$
chaînes de longueur $4$ allant de $A_1$ à $A_1$. Ainsi,
$$ (M_4^4)_{A_1,A_1} = 48. $$
Les sommets $B_j$ et $B_l$ peuvent être égaux ou différents, de même que $A_1$ et $A_k$ : tous les choix sont autorisés dans une chaîne.`,
          skills: ["Graphes", "Graphes bipartis complets", "Matrice d'adjacence", "Dénombrement"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout entier $n \geqslant 1$, exprimer le coefficient $(A_1,A_1)$ de la matrice $M_n^4$ en fonction de $n$.`,
          answer: { type: "expression", expected: "3*n^2", variable: "n" },
          points: 1.5,
          solution: r`Reprenons le raisonnement de la question précédente dans le cas général du graphe $K_{3,n}$.

Une chaîne de longueur $4$ allant de $A_1$ à $A_1$ est nécessairement de la forme
$$ A_1 - B_j - A_k - B_l - A_1, $$
où $j, l \in \{1, \dots, n\}$ et $k \in \{1, 2, 3\}$ ; dans le graphe $K_{3,n}$, les indices des sommets $B$ vont en effet de $1$ à $n$. Réciproquement, chacune de ces suites est une chaîne de longueur $4$ qui convient, car toutes les arêtes entre un sommet $A$ et un sommet $B$ existent.

Le nombre de ces chaînes est donc
$$ n \times 3 \times n = 3n^2. $$
Ainsi, pour tout entier $n \geqslant 1$,
$$ (M_n^4)_{A_1,A_1} = 3n^2. $$
Contrôles : pour $n = 1$, on obtient $3 \times 1^2 = 3$ ; pour $n = 4$, on obtient $3 \times 16 = 48$, en accord avec la question 3. L'expression demandée est $3n^2$.`,
          skills: ["Graphes", "Graphes bipartis complets", "Matrice d'adjacence", "Expression littérale"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Pour $n = 3$, que vaut la somme de tous les coefficients de la matrice $M_3^2$ ?`,
          options: [r`$36$`, r`$45$`, r`$54$`, r`$81$`],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Pour le graphe $K_{3,3}$, les degrés se répartissent ainsi : chaque sommet $A_i$ est adjacent aux trois sommets $B_j$, donc a pour degré $3$, et chaque sommet $B_j$ est adjacent aux trois sommets $A_i$, donc a également pour degré $3$. Les six sommets du graphe ont donc tous pour degré $3$.

La somme de tous les coefficients de la matrice d'adjacence au carré est égale à la somme des carrés des degrés des sommets :
$$ \sum_{i,j} (M_3^2)_{i,j} = \sum_{s} \deg(s)^2 = 6 \times 3^2 = 6 \times 9 = 54. $$
On peut aussi calculer directement $M_3^2$. En rangeant les sommets dans l'ordre $A_1,A_2,A_3,B_1,B_2,B_3$, la matrice $M_3$ est
$$ M_3 = \begin{pmatrix} 0 & J \\ J & 0 \end{pmatrix}, $$
où $J$ est la matrice $3 \times 3$ dont tous les coefficients valent $1$. On obtient
$$ M_3^2 = \begin{pmatrix} J^2 & 0 \\ 0 & J^2 \end{pmatrix} = \begin{pmatrix} 3J & 0 \\ 0 & 3J \end{pmatrix}, $$
car $J^2 = 3J$. Chaque bloc $3J$ comporte $9$ coefficients égaux à $3$, donc la somme totale vaut $9 \times 3 + 9 \times 3 = 27 + 27 = 54$. La bonne réponse est $54$.`,
          skills: ["Graphes", "Graphes bipartis complets", "Matrice d'adjacence", "Somme de coefficients"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Le graphe de Petersen",
      statement: r`Le graphe de Petersen est le graphe non orienté à dix sommets $A_0, A_1, A_2, A_3, A_4$ et $B_0, B_1, B_2, B_3, B_4$ défini comme suit, les indices étant pris modulo $5$ :
- pour tout $i \in \{0, 1, 2, 3, 4\}$, le sommet $A_i$ est adjacent à $A_{i+1}$ et à $B_i$ ;
- pour tout $i \in \{0, 1, 2, 3, 4\}$, le sommet $B_i$ est adjacent à $B_{i+2}$.

On note $M$ la matrice d'adjacence de ce graphe, les sommets étant rangés dans l'ordre $A_0, A_1, A_2, A_3, A_4, B_0, B_1, B_2, B_3, B_4$. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M^k$ est le nombre de chaînes de longueur $k$ reliant le sommet $i$ au sommet $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arêtes du graphe de Petersen.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Chaque sommet $A_i$ est adjacent à $A_{i-1}$, à $A_{i+1}$ et à $B_i$ : ces trois sommets sont distincts, donc $A_i$ a pour degré $3$. De même, chaque sommet $B_i$ est adjacent à $B_{i-2}$, à $B_{i+2}$ et à $A_i$ : ces trois sommets sont distincts (car parmi cinq sommets, $i-2$, $i$ et $i+2$ sont distincts modulo $5$), donc $B_i$ a pour degré $3$.

Les dix sommets du graphe sont donc tous de degré $3$. La somme des degrés vaut
$$ 10 \times 3 = 30. $$
D'après la formule des poignées de main, le nombre d'arêtes est la moitié de la somme des degrés :
$$ |E| = \frac{30}{2} = 15. $$
On peut aussi compter les arêtes par familles : les cinq arêtes $A_i A_{i+1}$ forment le cycle extérieur, les cinq arêtes $B_i B_{i+2}$ forment le cycle intérieur en étoile, et les cinq arêtes $A_i B_i$ sont les rayons, soit $5 + 5 + 5 = 15$ arêtes.`,
          skills: ["Graphes", "Degrés", "Arêtes", "Formule des poignées de main"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(A_0,A_2)$ de la matrice $M^2$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Le coefficient $(A_0,A_2)$ de $M^2$ est le nombre de chaînes de longueur $2$ allant de $A_0$ à $A_2$. Une telle chaîne est de la forme $A_0 - X - A_2$, où $X$ est un voisin commun de $A_0$ et de $A_2$.

Déterminons les voisins de $A_0$. Le sommet $A_0$ est adjacent à $A_1$ (son successeur sur le cycle extérieur), à $A_4$ (car $A_4$ est adjacent à $A_{4+1} = A_0$) et à $B_0$ (rayon). Ainsi, les voisins de $A_0$ sont $A_1$, $A_4$ et $B_0$.

Déterminons les voisins de $A_2$. Le sommet $A_2$ est adjacent à $A_3$, à $A_1$ (car $A_1$ est adjacent à $A_{1+1} = A_2$) et à $B_2$. Ses voisins sont donc $A_1$, $A_3$ et $B_2$.

Le seul voisin commun de $A_0$ et de $A_2$ est $A_1$. Il y a donc exactement une chaîne de longueur $2$ allant de $A_0$ à $A_2$, à savoir
$$ A_0 - A_1 - A_2. $$
Par conséquent,
$$ (M^2)_{A_0,A_2} = 1. $$
Notons que $A_0$ et $A_2$ ne sont pas adjacents : leur distance dans le graphe de Petersen vaut $2$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Chaînes de longueur 2", "Voisins communs"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le graphe de Petersen est $3$-régulier.`,
            r`Le graphe de Petersen est un graphe biparti.`,
            r`Le nombre chromatique du graphe de Petersen vaut $3$.`,
            r`Le graphe de Petersen possède un ensemble indépendant de taille $4$.`,
            r`Le graphe de Petersen contient un triangle.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** Nous avons vu à la question 1 que chaque sommet $A_i$ est adjacent à $A_{i-1}$, $A_{i+1}$ et $B_i$, et que chaque sommet $B_i$ est adjacent à $B_{i-2}$, $B_{i+2}$ et $A_i$. Tous les sommets ont donc pour degré $3$ : le graphe de Petersen est $3$-régulier.

**Proposition 2 (fausse).** Les arêtes $A_0A_1$, $A_1A_2$, $A_2A_3$, $A_3A_4$ et $A_4A_0$ existent : $A_0 - A_1 - A_2 - A_3 - A_4 - A_0$ est un cycle de longueur $5$. Un graphe biparti ne possède aucun cycle de longueur impaire, donc le graphe de Petersen n'est pas biparti.

**Proposition 3 (vraie).** Le graphe contient le cycle de longueur $5$ précédent, donc il n'est pas biparti. Or un graphe qui possède au moins une arête peut être colorié avec deux couleurs si et seulement s'il est biparti ; le graphe de Petersen n'étant pas biparti, son nombre chromatique vérifie $\chi \geqslant 3$.

Montrons que trois couleurs suffisent. Attribuons les couleurs suivantes :
- couleur $1$ : $A_0$, $A_2$, $B_1$ ;
- couleur $2$ : $A_1$, $A_3$, $B_0$, $B_4$ ;
- couleur $3$ : $A_4$, $B_2$, $B_3$.

Vérifions que chaque classe de couleur est un ensemble indépendant, c'est-à-dire qu'elle ne contient jamais deux sommets adjacents. Pour la couleur $1$, $A_0$ et $A_2$ ne sont pas adjacents (les voisins de $A_0$ sont $A_1$, $A_4$, $B_0$), et $B_1$ n'est adjacent ni à $A_0$ ni à $A_2$ (ses voisins sont $B_3$, $B_4$ et $A_1$). Pour la couleur $2$, les voisins de $A_1$ sont $A_0$, $A_2$, $B_1$ ; ceux de $A_3$ sont $A_2$, $A_4$, $B_3$ ; ceux de $B_0$ sont $B_2$, $B_3$, $A_0$ ; ceux de $B_4$ sont $B_1$, $B_2$, $A_4$ : aucun de ces sommets $A_1$, $A_3$, $B_0$, $B_4$ n'est adjacent à un autre de la même classe. Enfin, pour la couleur $3$, les voisins de $B_2$ sont $B_0$, $B_4$, $A_2$, et les voisins de $B_3$ sont $B_1$, $B_0$, $A_3$, tandis que $A_4$ est adjacent à $A_3$, $A_0$, $B_4$ : là encore, aucun sommet de la classe n'est adjacent à un autre. Cette coloration propre à trois couleurs montre que $\chi \leqslant 3$. Finalement, $\chi = 3$.

**Proposition 4 (vraie).** L'ensemble $\{A_0, A_2, B_3, B_4\}$ est indépendant. En effet, les voisins de $A_0$ sont $A_1$, $A_4$, $B_0$ ; ceux de $A_2$ sont $A_1$, $A_3$, $B_2$ ; ceux de $B_3$ sont $B_1$, $B_0$, $A_3$ ; ceux de $B_4$ sont $B_1$, $B_2$, $A_4$. Aucun des six couples formés par ces quatre sommets n'est une arête : $A_0$ et $A_2$ ne sont pas adjacents, $A_0$ n'est adjacent ni à $B_3$ ni à $B_4$, $A_2$ n'est adjacent ni à $B_3$ ni à $B_4$, et $B_3$ et $B_4$ ne sont pas adjacents. Il existe donc un ensemble indépendant de taille $4$.

**Proposition 5 (fausse).** Montrons que le graphe est sans triangle. Les voisins de $A_i$ sont $A_{i-1}$, $A_{i+1}$ et $B_i$. Or $A_{i-1}$ et $A_{i+1}$ ne sont pas adjacents (dans le cycle extérieur, $A_{i-1}$ est adjacent à $A_{i-2}$ et à $A_i$), et ni $A_{i-1}$ ni $A_{i+1}$ n'est adjacent à $B_i$ (les voisins de $B_i$ sont $B_{i-2}$, $B_{i+2}$ et $A_i$). Aucun triangle ne contient donc de sommet $A_i$. De même, les voisins de $B_i$ sont $B_{i-2}$, $B_{i+2}$ et $A_i$ ; or $B_{i-2}$ n'est pas adjacent à $B_{i+2}$ (les voisins de $B_{i-2}$ sont $B_{i-4}$ et $B_i$), et ni $B_{i-2}$ ni $B_{i+2}$ n'est adjacent à $A_i$ (les voisins de $A_i$ sont $A_{i-1}$, $A_{i+1}$ et $B_i$). Aucun triangle ne contient donc non plus de sommet $B_i$. Le graphe de Petersen ne contient aucun triangle.

Les propositions vraies sont les propositions 1, 3 et 4.`,
          skills: ["Graphes", "Graphes réguliers", "Coloration", "Ensemble indépendant", "Triangles"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la somme de tous les coefficients de la matrice $M^2$.`,
          answer: { type: "numeric", value: 90, tolerance: 0 },
          points: 1.5,
          solution: r`La somme de tous les coefficients de la matrice $M^2$ est le nombre total de chaînes de longueur $2$ du graphe de Petersen, en comptant leur origine et leur extrémité. Comme pour tout graphe non orienté, elle est égale à la somme des carrés des degrés des sommets :
$$ \sum_{i,j} (M^2)_{i,j} = \sum_{s} \deg(s)^2. $$
D'après la question 1, les dix sommets du graphe de Petersen ont tous pour degré $3$. Ainsi,
$$ \sum_{i,j} (M^2)_{i,j} = 10 \times 3^2 = 10 \times 9 = 90. $$
On peut aussi le comprendre directement : il y a $10$ choix pour le sommet de départ, puis $3$ choix pour le premier pas, puis encore $3$ choix pour le deuxième pas, soit $10 \times 3 \times 3 = 90$ chaînes de longueur $2$ (en comptant l'origine et l'extrémité). La somme demandée vaut donc $90$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Degrés", "Somme de coefficients"],
        },
      ],
    },
  ],
};

export default exam;
