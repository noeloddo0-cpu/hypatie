import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice
 * d'adjacence n°2. Entraînement : graphe non orienté et puissances de la
 * matrice d'adjacence, graphe orienté, graphe pondéré.
 */
const exam: Exam = {
  id: "llg-exp-graphes-2",
  levelId: "expertes",
  chapterId: "exp-graphes",
  title:
    "Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice d'adjacence (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : distances et chaînes dans un graphe non orienté, graphe orienté et puissances de sa matrice d'adjacence, graphe pondéré et calcul du poids des chemins par produits matriciels. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Graphes", "Graphe orienté", "Matrice d'adjacence", "Graphe pondéré"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un graphe non orienté et sa matrice d'adjacence",
      statement: r`Le graphe $G$ est un graphe simple non orienté à cinq sommets $A$, $B$, $C$, $D$, $E$, dont les arêtes sont
$$ AB,\ BC,\ CD,\ DA,\ CE,\ DE. $$
On range les sommets dans l'ordre $A$, $B$, $C$, $D$, $E$ et l'on note $M$ la matrice d'adjacence de $G$ : le coefficient $m_{i,j}$ vaut $1$ si les sommets d'indices $i$ et $j$ sont adjacents, et $0$ sinon. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M^k$ est le nombre de chaînes de longueur $k$ reliant le sommet d'indice $i$ au sommet d'indice $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la distance entre les sommets $A$ et $E$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Les arêtes du graphe $G$ sont $AB$, $BC$, $CD$, $DA$, $CE$ et $DE$. Les voisins de $A$ sont $B$ et $D$ ; les voisins de $E$ sont $C$ et $D$.

L'arête $AE$ ne figure pas dans la liste : $A$ et $E$ ne sont pas adjacents, donc il n'existe pas de chaîne de longueur $1$ reliant $A$ à $E$. La distance entre $A$ et $E$ est donc supérieure ou égale à $2$.

En revanche, la chaîne $A - D - E$ utilise les arêtes $AD$ et $DE$, qui existent toutes deux. C'est une chaîne de longueur $2$ reliant $A$ à $E$. La distance entre $A$ et $E$ est donc égale à $2$.

Remarquons qu'il existe une autre chaîne de longueur $3$ reliant $A$ à $E$ : $A - B - C - E$. Elle est plus longue et ne donne donc pas la distance. La distance cherchée est $2$.`,
          skills: ["Graphes", "Distance", "Chaînes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(A,E)$ de la matrice $M^2$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Le coefficient $(A,E)$ de $M^2$ est le nombre de chaînes de longueur $2$ reliant $A$ à $E$. Une telle chaîne est de la forme $A - X - E$, où $X$ est un sommet adjacent à la fois à $A$ et à $E$.

Les voisins de $A$ sont $B$ et $D$. Les voisins de $E$ sont $C$ et $D$. Le seul voisin commun de $A$ et de $E$ est donc $D$.

Ainsi, il existe exactement une chaîne de longueur $2$ reliant $A$ à $E$ : la chaîne $A - D - E$. Par conséquent,
$$ (M^2)_{A,E} = 1. $$
On peut aussi retrouver ce résultat par le calcul du produit matriciel : le coefficient $(A,E)$ de $M^2$ est la somme des produits $m_{A,k}\,m_{k,E}$ pour $k$ décrivant les cinq sommets, et seul le terme correspondant à $k = D$ est non nul, égal à $1 \times 1 = 1$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Chaînes de longueur 2"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le coefficient $(A,B)$ de la matrice $M^3$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Le coefficient $(A,B)$ de $M^3$ compte les chaînes de longueur $3$ reliant $A$ à $B$. Calculons d'abord la ligne $A$ de $M^2$, c'est-à-dire les nombres de chaînes de longueur $2$ partant de $A$ :
- vers $A$ : les chaînes $A - B - A$ et $A - D - A$, soit $2$ ;
- vers $B$ : aucun voisin commun à $A$ et $B$, soit $0$ ;
- vers $C$ : les chaînes $A - B - C$ et $A - D - C$, soit $2$ ;
- vers $D$ : aucun voisin commun à $A$ et $D$, soit $0$ ;
- vers $E$ : la chaîne $A - D - E$, soit $1$.

La ligne $A$ de $M^2$ est donc $(2, 0, 2, 0, 1)$. Pour obtenir le coefficient $(A,B)$ de $M^3 = M^2 \times M$, on multiplie cette ligne par la colonne $B$ de $M$. Les seuls sommets adjacents à $B$ sont $A$ et $C$, donc
$$ (M^3)_{A,B} = 2 \times m_{A,B} + 2 \times m_{C,B} = 2 \times 1 + 2 \times 1 = 4. $$
Les quatre chaînes de longueur $3$ reliant $A$ à $B$ sont
$$ A - B - A - B, \qquad A - B - C - B, \qquad A - D - A - B, \qquad A - D - C - B. $$
Le coefficient cherché vaut donc $4$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Puissances de matrices", "Chaînes"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Que vaut la somme de tous les coefficients de la matrice $M^2$ ?`,
          options: [r`$24$`, r`$28$`, r`$30$`, r`$36$`],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`La somme de tous les coefficients de $M^2$ est le nombre total de chaînes de longueur $2$ du graphe, en comptant leur origine et leur extrémité. Pour chaque sommet intermédiaire $k$, on choisit librement le point de départ parmi les voisins de $k$ et le point d'arrivée parmi les voisins de $k$ : il y a donc $\deg(k)^2$ chaînes de longueur $2$ dont $k$ est le sommet intermédiaire.

Ainsi,
$$ \sum_{i,j} (M^2)_{i,j} = \sum_{k} \deg(k)^2. $$
Les degrés des sommets $A$, $B$, $C$, $D$, $E$ se lisent sur les arêtes :
- $A$ est adjacent à $B$ et $D$ : degré $2$ ;
- $B$ est adjacent à $A$ et $C$ : degré $2$ ;
- $C$ est adjacent à $B$, $D$ et $E$ : degré $3$ ;
- $D$ est adjacent à $C$, $A$ et $E$ : degré $3$ ;
- $E$ est adjacent à $C$ et $D$ : degré $2$.

On en déduit
$$ \sum_{k} \deg(k)^2 = 2^2 + 2^2 + 3^2 + 3^2 + 2^2 = 4 + 4 + 9 + 9 + 4 = 30. $$
La bonne réponse est $30$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Degrés", "Somme de coefficients"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un graphe orienté et sa matrice d'adjacence",
      statement: r`On considère le graphe orienté $D$ à quatre sommets $A$, $B$, $C$, $D$, dont les arcs sont
$$ A \to B, \qquad B \to A, \qquad B \to C, \qquad C \to D, \qquad D \to A. $$
On note $N$ sa matrice d'adjacence : le coefficient $n_{i,j}$ vaut $1$ s'il existe un arc du sommet $i$ vers le sommet $j$, et $0$ sinon. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $N^k$ est le nombre de chemins de longueur $k$ (c'est-à-dire de $k$ arcs) allant du sommet $i$ au sommet $j$. On rappelle que $d^+(s)$ est le nombre d'arcs dont $s$ est l'origine et que $d^-(s)$ est le nombre d'arcs dont $s$ est l'extrémité.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arcs du graphe orienté $D$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Les arcs du graphe orienté $D$ sont donnés dans l'énoncé :
$$ A \to B, \qquad B \to A, \qquad B \to C, \qquad C \to D, \qquad D \to A. $$
En les comptant, on trouve $5$ arcs.

On peut contrôler ce résultat par les degrés sortants. Le sommet $A$ possède un seul arc sortant ($A \to B$), donc $d^+(A) = 1$. Le sommet $B$ possède deux arcs sortants ($B \to A$ et $B \to C$), donc $d^+(B) = 2$. Le sommet $C$ possède un arc sortant ($C \to D$), donc $d^+(C) = 1$, et le sommet $D$ possède un arc sortant ($D \to A$), donc $d^+(D) = 1$. La somme des degrés sortants vaut
$$ 1 + 2 + 1 + 1 = 5, $$
ce qui est bien le nombre total d'arcs du graphe orienté. Le graphe $D$ possède donc $5$ arcs.`,
          skills: ["Graphes orientés", "Arcs", "Degrés sortants"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(A,C)$ de la matrice $N^2$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Le coefficient $(A,C)$ de $N^2$ est le nombre de chemins de longueur $2$ allant de $A$ à $C$. Un tel chemin s'écrit $A \to X \to C$, où $X$ est un sommet tel que $A \to X$ et $X \to C$ soient des arcs.

Le seul arc sortant de $A$ est $A \to B$, donc $X = B$ est le seul sommet possible. Or l'arc $B \to C$ existe. Ainsi, le seul chemin de longueur $2$ allant de $A$ à $C$ est
$$ A \to B \to C. $$
Par conséquent,
$$ (N^2)_{A,C} = 1. $$
On peut le vérifier en écrivant la matrice $N$ :
$$ N = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}, $$
et le coefficient $(A,C)$ de $N^2$ vaut $0 \times 0 + 1 \times 1 + 0 \times 0 + 0 \times 0 = 1$.`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Chemins de longueur 2"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la somme de tous les coefficients de la matrice $N^2$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.75,
          solution: r`La somme des coefficients de $N^2$ est le nombre total de chemins de longueur $2$ du graphe orienté $D$, c'est-à-dire le nombre de chemins formés de deux arcs consécutifs.

Calculons la matrice $N^2$ en multipliant chaque ligne de $N$ par les colonnes de $N$. Avec
$$ N = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}, $$
on obtient
$$ N^2 = \begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}. $$
Détaillons par exemple la première ligne : la ligne $A$ de $N$ est $(0,1,0,0)$, elle sélectionne donc la ligne $B$ de $N$, qui est $(1,0,1,0)$. De même, la ligne $B$ vaut ligne $A$ + ligne $C$, soit $(0,1,0,1)$ ; la ligne $C$ vaut la ligne $D$, soit $(1,0,0,0)$ ; la ligne $D$ vaut la ligne $A$, soit $(0,1,0,0)$.

La somme de tous les coefficients est donc
$$ (1 + 0 + 1 + 0) + (0 + 1 + 0 + 1) + (1 + 0 + 0 + 0) + (0 + 1 + 0 + 0) = 2 + 2 + 1 + 1 = 6. $$
Il y a bien $6$ chemins de longueur $2$ dans le graphe orienté $D$.`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Produit matriciel", "Chemins"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`On a $d^+(A) = 1$ et $d^-(A) = 2$.`,
            r`Le graphe orienté $D$ est fortement connexe.`,
            r`Il existe un chemin de longueur $3$ allant de $C$ à $C$.`,
            r`Le coefficient $(A,A)$ de la matrice $N^4$ vaut $2$.`,
            r`Le graphe orienté $D$ possède un circuit de longueur $3$ (chemin fermé de longueur $3$).`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** Le seul arc dont $A$ est l'origine est $A \to B$, donc $d^+(A) = 1$. Les arcs dont $A$ est l'extrémité sont $B \to A$ et $D \to A$, donc $d^-(A) = 2$.

**Proposition 2 (vraie).** Le cycle dirigé $A \to B \to C \to D \to A$ passe par les quatre sommets. En le parcourant dans le sens des flèches, on peut aller de n'importe quel sommet vers n'importe quel autre sommet du cycle, quitte à faire un tour complet. Par exemple, pour aller de $C$ à $B$, on suit $C \to D \to A \to B$. Le graphe orienté $D$ est donc fortement connexe.

**Proposition 3 (fausse).** Le seul arc sortant de $C$ est $C \to D$. Ensuite, les seuls arcs sortant de $D$ sont $D \to A$, puis de $A$ on ne peut aller qu'en $B$. Le seul chemin de longueur $3$ partant de $C$ est donc $C \to D \to A \to B$, qui se termine en $B$ et non en $C$. Donc $(N^3)_{C,C} = 0$ : il n'existe pas de chemin de longueur $3$ de $C$ à $C$.

**Proposition 4 (vraie).** Le coefficient $(A,A)$ de $N^4$ compte les chemins fermés de longueur $4$ partant de $A$. Il y en a deux : le tour complet du cycle $A \to B \to C \to D \to A$, et le chemin $A \to B \to A \to B \to A$ qui utilise deux fois l'aller-retour $A \to B \to A$. On peut aussi calculer $N^2$ puis $N^4 = (N^2)^2$ ; la première ligne de $N^2$ est $(1,0,1,0)$ et la première colonne de $N^2$ est $(1,0,1,0)^{\mathsf{T}}$, donc $(N^4)_{A,A} = 1^2 + 1^2 = 2$.

**Proposition 5 (fausse).** Un chemin fermé de longueur $3$ partant d'un sommet $X$ reviendrait à $X$ après trois arcs. Or les chemins de longueur $3$ partant de $A$ aboutissent en $B$ ou en $D$ (par exemple $A \to B \to C \to D$ ou $A \to B \to A \to B$), et aucun ne revient en $A$. De même, le seul chemin de longueur $3$ partant de $C$ aboutit en $B$, celui partant de $D$ aboutit en $A$ ou en $C$, et ceux partant de $B$ aboutissent en $A$ ou en $C$. Il n'y a donc aucun circuit de longueur $3$ (la trace de $N^3$ est nulle).

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Graphes orientés", "Connexité forte", "Matrice d'adjacence", "Circuits"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Un graphe pondéré et ses chemins de longueur 2 et 3",
      statement: r`On considère le graphe orienté pondéré à trois sommets $A$, $B$, $C$, dont la matrice des poids est
$$ W = \begin{pmatrix} 0 & 2 & 1 \\ 3 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}. $$
Le coefficient $w_{i,j}$ de la ligne $i$ et de la colonne $j$ est le poids de l'arc allant du sommet $i$ au sommet $j$ ; un coefficient nul signifie qu'il n'y a pas d'arc (ou que le poids est nul). Le poids d'un chemin est le produit des poids des arcs qui le composent. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de la matrice $W^k$ est la somme des poids des chemins de longueur $k$ allant du sommet $i$ au sommet $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le coefficient $(A,A)$ de la matrice $W^2$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`Le coefficient $(A,A)$ de $W^2$ est la somme des poids des chemins de longueur $2$ allant de $A$ à $A$. Un tel chemin est de la forme $A \to X \to A$, où $X$ parcourt les sommets.

D'après la première ligne de $W$, les arcs sortant de $A$ sont $A \to B$ de poids $2$ et $A \to C$ de poids $1$. Les arcs arrivant en $A$ sont $B \to A$ de poids $3$ et $C \to A$ de poids $1$. Les deux chemins de longueur $2$ allant de $A$ à $A$ sont donc :
- $A \to B \to A$, de poids $2 \times 3 = 6$ ;
- $A \to C \to A$, de poids $1 \times 1 = 1$.

En additionnant, on obtient
$$ (W^2)_{A,A} = 2 \times 3 + 1 \times 1 = 6 + 1 = 7. $$
On peut aussi appliquer la formule du produit matriciel : $(W^2)_{A,A}$ est le produit de la ligne $A$ de $W$, $(0,2,1)$, par la colonne $A$ de $W$, $(0,3,1)^{\mathsf{T}}$, soit $0 \times 0 + 2 \times 3 + 1 \times 1 = 7$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Produit matriciel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le coefficient $(A,C)$ de la matrice $W^2$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Le coefficient $(A,C)$ de $W^2$ est la somme des poids des chemins de longueur $2$ allant de $A$ à $C$. Les arcs sortant de $A$ sont $A \to B$ (poids $2$) et $A \to C$ (poids $1$). Les arcs arrivant en $C$ sont $B \to C$ (poids $2$) et $A \to C$ (poids $1$).

Le seul sommet intermédiaire possible est $B$, car $A \to B$ et $B \to C$ existent, tandis que $A \to C$ suivi de $C \to C$ n'existe pas (le coefficient $w_{C,C}$ est nul). Le seul chemin de longueur $2$ allant de $A$ à $C$ est donc $A \to B \to C$, de poids
$$ 2 \times 2 = 4. $$
Ainsi,
$$ (W^2)_{A,C} = 4. $$
Par le produit matriciel, la ligne $A$ de $W$ est $(0,2,1)$ et la colonne $C$ de $W$ est $(1,2,0)^{\mathsf{T}}$, donc $(W^2)_{A,C} = 0 \times 1 + 2 \times 2 + 1 \times 0 = 4$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Chemins pondérés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer le coefficient $(A,B)$ de la matrice $W^3$.`,
          answer: { type: "numeric", value: 18, tolerance: 0 },
          points: 1.75,
          solution: r`Pour calculer la ligne $A$ de $W^3 = W^2 \times W$, commençons par la ligne $A$ de $W^2$. Ses trois coefficients sont :
- $(W^2)_{A,A} = 7$ (question 1) ;
- $(W^2)_{A,B} = 0 \times 2 + 2 \times 0 + 1 \times 1 = 1$ ;
- $(W^2)_{A,C} = 4$ (question 2).

La ligne $A$ de $W^2$ est donc $(7, 1, 4)$. Le coefficient $(A,B)$ de $W^3$ s'obtient en multipliant cette ligne par la colonne $B$ de $W$, qui est $(2, 0, 1)^{\mathsf{T}}$ :
$$ (W^3)_{A,B} = 7 \times 2 + 1 \times 0 + 4 \times 1 = 14 + 0 + 4 = 18. $$
On peut aussi lister les chemins de longueur $3$ allant de $A$ à $B$ :
- $A \to B \to A \to B$, de poids $2 \times 3 \times 2 = 12$ ;
- $A \to B \to C \to B$, de poids $2 \times 2 \times 1 = 4$ ;
- $A \to C \to A \to B$, de poids $1 \times 1 \times 2 = 2$.

La somme des poids vaut $12 + 4 + 2 = 18$. Le coefficient cherché est donc $18$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Puissances de matrices"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Que vaut la somme de tous les coefficients de la matrice $W^3$ ?`,
          options: [r`$99$`, r`$108$`, r`$111$`, r`$121$`],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Calculons la matrice $W^2$ en multipliant $W$ par elle-même :
$$ W^2 = \begin{pmatrix} 0 & 2 & 1 \\ 3 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 & 1 \\ 3 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 7 & 1 & 4 \\ 2 & 8 & 3 \\ 3 & 2 & 3 \end{pmatrix}. $$
Vérifions par exemple le coefficient $(B,C)$ : ligne $B$ de $W$, $(3,0,2)$, par colonne $C$ de $W$, $(1,2,0)^{\mathsf{T}}$, donne $3 \times 1 + 0 \times 2 + 2 \times 0 = 3$.

Multiplions ensuite $W^2$ par $W$ pour obtenir $W^3$ :
$$ W^3 = \begin{pmatrix} 7 & 1 & 4 \\ 2 & 8 & 3 \\ 3 & 2 & 3 \end{pmatrix}\begin{pmatrix} 0 & 2 & 1 \\ 3 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 7 & 18 & 9 \\ 27 & 7 & 18 \\ 9 & 9 & 7 \end{pmatrix}. $$
Détaillons la première ligne : $(7,1,4)$ multipliée par la colonne $A$ donne $7 \times 0 + 1 \times 3 + 4 \times 1 = 7$ ; par la colonne $B$, $7 \times 2 + 1 \times 0 + 4 \times 1 = 18$ ; par la colonne $C$, $7 \times 1 + 1 \times 2 + 4 \times 0 = 9$.

La somme de tous les coefficients de $W^3$ vaut donc
$$ (7 + 18 + 9) + (27 + 7 + 18) + (9 + 9 + 7) = 34 + 52 + 25 = 111. $$
La bonne réponse est $111$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Produit matriciel", "Somme de coefficients"],
        },
      ],
    },
  ],
};

export default exam;
