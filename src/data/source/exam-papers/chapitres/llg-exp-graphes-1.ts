import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice
 * d'adjacence n°1. Prise en main : degrés et distances dans un graphe non
 * orienté, lecture de la matrice d'adjacence, coloration d'une roue.
 */
const exam: Exam = {
  id: "llg-exp-graphes-1",
  levelId: "expertes",
  chapterId: "exp-graphes",
  title:
    "Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice d'adjacence (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : degrés et distances dans un graphe non orienté, lecture de la matrice d'adjacence et dénombrement de chaînes de longueur 2, coloration d'une roue et dénombrement des colorations à trois couleurs. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Graphes", "Degrés", "Coloration", "Matrice d'adjacence"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Degrés, arêtes et distance dans un graphe",
      statement: r`Le graphe $G$ est un graphe simple et non orienté : ses sommets sont $A$, $B$, $C$, $D$, $E$ et $F$, et ses arêtes sont
$$ AB,\ AC,\ AD,\ BC,\ BD,\ CE,\ DE,\ EF,\ DF. $$
On rappelle que le degré d'un sommet est le nombre de sommets auxquels il est adjacent, et que la longueur d'une chaîne est son nombre d'arêtes. La distance entre deux sommets est la longueur d'une plus courte chaîne qui les relie.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la somme des degrés des six sommets du graphe $G$.`,
          answer: { type: "numeric", value: 18, tolerance: 0 },
          points: 1.5,
          solution: r`Le degré d'un sommet est le nombre de sommets qui lui sont adjacents. En lisant la liste des arêtes :
- $A$ est adjacent à $B$, $C$ et $D$, donc le degré de $A$ vaut $3$ ;
- $B$ est adjacent à $A$, $C$ et $D$, donc le degré de $B$ vaut $3$ ;
- $C$ est adjacent à $A$, $B$ et $E$, donc le degré de $C$ vaut $3$ ;
- $D$ est adjacent à $A$, $B$, $E$ et $F$, donc le degré de $D$ vaut $4$ ;
- $E$ est adjacent à $C$, $D$ et $F$, donc le degré de $E$ vaut $3$ ;
- $F$ est adjacent à $D$ et $E$, donc le degré de $F$ vaut $2$.
La somme des degrés vaut donc
$$ 3 + 3 + 3 + 4 + 3 + 2 = 18. $$
On peut contrôler ce résultat par la formule des poignées de main : chaque arête est comptée deux fois dans la somme des degrés, une fois pour chacune de ses extrémités, donc la somme des degrés est un nombre pair. Ici elle vaut bien $18$.`,
          skills: ["Graphes", "Degrés", "Formule des poignées de main"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire le nombre d'arêtes du graphe $G$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Dans un graphe non orienté, chaque arête possède deux extrémités et est donc comptée exactement deux fois dans la somme des degrés. Si $|E|$ désigne le nombre d'arêtes, on a donc
$$ \sum_{s \in V} \deg(s) = 2|E|. $$
D'après la question 1, la somme des degrés vaut $18$, d'où
$$ 2|E| = 18 \qquad \text{et donc} \qquad |E| = \frac{18}{2} = 9. $$
On peut vérifier ce résultat en comptant directement les arêtes de la liste : $AB$, $AC$, $AD$, $BC$, $BD$, $CE$, $DE$, $EF$ et $DF$, soit bien $9$ arêtes. Le graphe $G$ possède donc $9$ arêtes.`,
          skills: ["Graphes", "Arêtes", "Formule des poignées de main"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la longueur d'une plus courte chaîne reliant $A$ à $F$ ; c'est la distance entre $A$ et $F$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Le graphe ne comporte pas l'arête $AF$ : les sommets $A$ et $F$ ne sont pas adjacents, donc il n'existe pas de chaîne de longueur $1$ reliant $A$ à $F$. La distance entre $A$ et $F$ est donc au moins égale à $2$.

Or la chaîne $A - D - F$ possède deux arêtes, $AD$ et $DF$, qui figurent toutes deux dans la liste des arêtes du graphe. Elle relie $A$ à $F$ et sa longueur vaut $2$. On a donc trouvé une chaîne de longueur $2$, ce qui montre que la distance entre $A$ et $F$ est inférieure ou égale à $2$.

Comme cette distance est à la fois supérieure ou égale à $2$ et inférieure ou égale à $2$, elle vaut exactement $2$. On peut aussi remarquer que $A - B - D - F$ est une autre chaîne reliant $A$ à $F$, de longueur $3$, mais elle n'est pas la plus courte. La distance cherchée est donc $2$.`,
          skills: ["Graphes", "Chaîne", "Distance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le graphe $G$ est connexe.`,
            r`Le graphe $G$ possède au moins un cycle de longueur $3$.`,
            r`Le graphe $G$ est un arbre.`,
            r`Le graphe $G$ possède un cycle de longueur $4$.`,
            r`Le graphe $G$ est un graphe complet.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`**Proposition 1 (vraie).** Depuis le sommet $A$, on atteint $B$, $C$ et $D$ en une étape, puis $E$ et $F$ en deux étapes (par exemple $A - B - C - E$ et $A - D - F$). Tous les sommets sont donc reliés à $A$ par une chaîne : le graphe $G$ est connexe.

**Proposition 2 (vraie).** Les sommets $A$, $B$ et $C$ sont deux à deux adjacents puisque $AB$, $AC$ et $BC$ sont des arêtes. Le cycle $A - B - C - A$ est donc un cycle de longueur $3$ (un triangle).

**Proposition 3 (fausse).** Un arbre est un graphe connexe sans cycle, qui possède donc $n - 1$ arêtes pour $n$ sommets. Ici $n = 6$ et le graphe possède $9$ arêtes, et non $5$ ; de plus il contient le triangle $ABC$. Le graphe $G$ n'est donc pas un arbre.

**Proposition 4 (vraie).** La chaîne $B - C - E - D - B$ est un cycle : ses arêtes $BC$, $CE$, $ED$ et $DB$ existent et ses quatre sommets sont distincts. C'est un cycle de longueur $4$.

**Proposition 5 (fausse).** Dans un graphe complet, tous les sommets sont deux à deux adjacents. Or $A$ et $E$ ne sont pas adjacents (aucune arête $AE$ dans la liste) : le graphe n'est pas complet.

Les propositions vraies sont donc les propositions 1, 2 et 4.`,
          skills: ["Graphes", "Connexité", "Cycles", "Arbre", "Graphe complet"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — La matrice d'adjacence et les chaînes de longueur 2",
      statement: r`On reprend le graphe $G$ de l'exercice 1, dont les sommets sont $A$, $B$, $C$, $D$, $E$ et $F$. On range les sommets dans cet ordre et l'on note $M$ la matrice d'adjacence de $G$ : le coefficient $m_{i,j}$ vaut $1$ si les sommets d'indices $i$ et $j$ sont adjacents, et $0$ sinon. On rappelle que le coefficient $(i,j)$ de la matrice $M^2$ est égal au nombre de chaînes de longueur $2$ reliant le sommet d'indice $i$ au sommet d'indice $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Sans calculer la matrice $M^2$, déterminer le coefficient $(A,F)$ de $M^2$ et l'interpréter.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Par définition du produit matriciel, le coefficient $(A,F)$ de $M^2$ vaut
$$ (M^2)_{A,F} = \sum_{k} m_{A,k}\,m_{k,F}, $$
la somme portant sur les six sommets $k$ du graphe. Le terme $m_{A,k}\,m_{k,F}$ vaut $1$ si et seulement si $k$ est à la fois adjacent à $A$ et à $F$, c'est-à-dire si $k$ est un voisin commun de $A$ et de $F$ ; il vaut $0$ sinon.

Les voisins de $A$ sont $B$, $C$ et $D$. Les voisins de $F$ sont $D$ et $E$. Le seul voisin commun de $A$ et de $F$ est donc $D$. Ainsi
$$ (M^2)_{A,F} = 1. $$
Ce coefficient compte les chaînes de longueur $2$ reliant $A$ à $F$. Il y en a exactement une : la chaîne $A - D - F$. On retrouve bien le coefficient $1$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Produit matriciel", "Chaînes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(C,D)$ de la matrice $M^2$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.75,
          solution: r`Comme à la question 1, le coefficient $(C,D)$ de $M^2$ est le nombre de voisins communs aux sommets $C$ et $D$, c'est-à-dire le nombre de chaînes de longueur $2$ reliant $C$ à $D$.

Les voisins de $C$ sont $A$, $B$ et $E$ (arêtes $AC$, $BC$, $CE$). Les voisins de $D$ sont $A$, $B$, $E$ et $F$ (arêtes $AD$, $BD$, $DE$, $DF$). Les voisins communs de $C$ et de $D$ sont donc $A$, $B$ et $E$.

Les trois chaînes de longueur $2$ reliant $C$ à $D$ sont
$$ C - A - D, \qquad C - B - D, \qquad C - E - D. $$
Aucun autre sommet n'est adjacent à la fois à $C$ et à $D$ : $F$ n'est pas adjacent à $C$. Par conséquent,
$$ (M^2)_{C,D} = 3. $$`,
          skills: ["Graphes", "Matrice d'adjacence", "Chaînes de longueur 2"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que vaut la somme de tous les coefficients de la matrice $M^2$ ?`,
          options: [r`$18$`, r`$36$`, r`$56$`, r`$72$`],
          answer: { type: "qcm", correct: [2] },
          points: 2.5,
          solution: r`La somme de tous les coefficients de $M^2$ s'écrit
$$ \sum_{i}\sum_{j} (M^2)_{i,j} = \sum_{i}\sum_{j}\sum_{k} m_{i,k}\,m_{k,j}. $$
En regroupant les termes selon le sommet intermédiaire $k$, on obtient
$$ \sum_{k} \left(\sum_{i} m_{i,k}\right)\left(\sum_{j} m_{k,j}\right) = \sum_{k} \deg(k)^2, $$
car la somme des coefficients de la ligne $k$ (comme de la colonne $k$) de la matrice d'adjacence vaut le degré du sommet $k$.

Les degrés des sommets $A$, $B$, $C$, $D$, $E$, $F$ sont respectivement $3$, $3$, $3$, $4$, $3$, $2$. Donc
$$ \sum_{k}\deg(k)^2 = 3^2 + 3^2 + 3^2 + 4^2 + 3^2 + 2^2 = 9 + 9 + 9 + 16 + 9 + 4 = 56. $$
Interprétation : la somme des coefficients de $M^2$ est le nombre total de chaînes de longueur $2$ du graphe, en comptant l'origine et l'extrémité (une chaîne et la chaîne parcourue en sens inverse sont comptées deux fois). La bonne réponse est $56$.`,
          skills: ["Graphes", "Matrice d'adjacence", "Degrés", "Somme de coefficients"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Coloration d'une roue",
      statement: r`On considère le graphe non orienté $H$ à cinq sommets : un sommet central $O$ et quatre sommets $A$, $B$, $C$, $D$ formant le cycle $A - B - C - D - A$. Le sommet $O$ est adjacent aux quatre sommets $A$, $B$, $C$ et $D$, et il n'y a aucune autre arête. Une coloration propre de $H$ est une attribution de couleurs aux sommets telle que deux sommets adjacents reçoivent des couleurs différentes. Le nombre chromatique $\chi(H)$ est le plus petit nombre de couleurs permettant une coloration propre de $H$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arêtes du graphe $H$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Le graphe $H$ est formé de deux types d'arêtes :
- les quatre arêtes du cycle extérieur $A - B - C - D - A$, soit $AB$, $BC$, $CD$ et $DA$ ;
- les quatre arêtes reliant le sommet central $O$ aux quatre sommets du cycle, soit $OA$, $OB$, $OC$ et $OD$.

Il n'y a aucune autre arête, donc le nombre total d'arêtes est
$$ 4 + 4 = 8. $$
On peut vérifier ce résultat par la formule des poignées de main. Le sommet $O$ est adjacent aux quatre autres sommets, donc son degré vaut $4$. Chaque sommet du cycle est adjacent à ses deux voisins sur le cycle et au sommet $O$, donc chacun des sommets $A$, $B$, $C$, $D$ a pour degré $3$. La somme des degrés vaut
$$ 4 + 4 \times 3 = 16, $$
et le nombre d'arêtes est la moitié de cette somme, soit $16/2 = 8$. Le graphe $H$ possède donc $8$ arêtes.`,
          skills: ["Graphes", "Degrés", "Arêtes", "Formule des poignées de main"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est le nombre chromatique $\chi(H)$ du graphe $H$ ?`,
          options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Le graphe $H$ contient le triangle $OAB$ : les sommets $O$, $A$ et $B$ sont deux à deux adjacents, puisque $OA$, $OB$ et $AB$ sont des arêtes. Dans une coloration propre, ces trois sommets doivent recevoir trois couleurs différentes. Un graphe contenant un triangle ne peut donc pas être colorié avec deux couleurs, et
$$ \chi(H) \geqslant 3. $$

Montrons maintenant que trois couleurs suffisent. Colorions $A$ et $C$ avec la couleur $1$, $B$ et $D$ avec la couleur $2$, et le sommet central $O$ avec la couleur $3$. Vérifions que cette coloration est propre :
- sur le cycle $A - B - C - D - A$, les couleurs alternent $1, 2, 1, 2$, donc deux sommets consécutifs n'ont jamais la même couleur ;
- le sommet $O$, de couleur $3$, est adjacent aux quatre sommets du cycle, dont les couleurs sont $1$ ou $2$, donc différentes de $3$.

Cette coloration propre à trois couleurs prouve que $\chi(H) \leqslant 3$. En combinant les deux inégalités, on obtient $\chi(H) = 3$. La bonne réponse est $3$.`,
          skills: ["Graphes", "Coloration", "Nombre chromatique", "Triangles"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le graphe $H$ possède exactement quatre triangles.`,
            r`Le graphe $H$ est un graphe biparti.`,
            r`Le graphe $H$ possède un cycle de longueur $4$.`,
            r`La suppression du sommet $O$ rend le graphe biparti.`,
            r`Tous les sommets de $H$ ont le même degré.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`**Proposition 1 (vraie).** Un triangle de $H$ contient nécessairement le sommet $O$, car le cycle $A - B - C - D - A$ ne comporte aucune diagonale. Les triangles sont donc obtenus en choisissant deux sommets adjacents du cycle et le sommet $O$ : ce sont $OAB$, $OBC$, $OCD$ et $ODA$. Il y en a exactement quatre.

**Proposition 2 (fausse).** Un graphe biparti ne contient aucun cycle de longueur impaire, donc aucun triangle. Or $H$ contient le triangle $OAB$ : il n'est pas biparti.

**Proposition 3 (vraie).** Le cycle extérieur $A - B - C - D - A$ est un cycle de longueur $4$ contenu dans $H$.

**Proposition 4 (vraie).** Si l'on supprime le sommet $O$ et les quatre arêtes qui lui sont incidentes, il reste le cycle $A - B - C - D - A$. Ce cycle est de longueur paire : ses sommets peuvent être coloriés avec deux couleurs en alternant, par exemple $A$ et $C$ en couleur $1$, $B$ et $D$ en couleur $2$. Le graphe restant est donc biparti.

**Proposition 5 (fausse).** Le sommet $O$ est de degré $4$, tandis que les sommets $A$, $B$, $C$ et $D$ sont de degré $3$. Les degrés ne sont pas tous égaux.

Les propositions vraies sont donc les propositions 1, 3 et 4.`,
          skills: ["Graphes", "Triangles", "Graphes bipartis", "Cycles", "Degrés"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le nombre de colorations propres du graphe $H$ utilisant trois couleurs nommées (rouge, vert et bleu).`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 2.5,
          solution: r`Soit une coloration propre de $H$ avec les trois couleurs nommées rouge, vert et bleu. Comme le sommet $O$ est adjacent aux quatre sommets du cycle, aucun sommet du cycle ne peut recevoir la couleur de $O$. Une fois la couleur de $O$ choisie, le cycle $A - B - C - D - A$ doit donc être colorié avec les deux couleurs restantes.

Comptons d'abord les choix pour $O$ : il y a $3$ possibilités (rouge, vert ou bleu). Fixons par exemple $O$ en rouge ; les sommets du cycle doivent alors être coloriés avec le vert et le bleu.

Sur le cycle $A - B - C - D - A$, une fois la couleur de $A$ choisie (deux possibilités), les couleurs des autres sommets sont imposées de proche en proche : $B$ doit recevoir l'autre couleur que $A$, puis $C$ doit recevoir la couleur de $A$, puis $D$ doit recevoir la couleur de $B$. La dernière arête $DA$ relie alors $D$, de couleur opposée à $A$, à $A$ : elle est bien bicolore. Pour $O$ en rouge, il y a donc exactement $2$ colorations propres du cycle : $A, C$ en vert et $B, D$ en bleu, ou l'inverse.

En multipliant par les $3$ choix de la couleur de $O$, on obtient
$$ 3 \times 2 = 6 $$
colorations propres. Les trois couleurs sont bien toutes utilisées, puisque $O$ a une couleur et que le cycle utilise les deux autres. Le nombre de colorations propres cherché est donc $6$.`,
          skills: ["Graphes", "Coloration", "Dénombrement", "Nombre chromatique"],
        },
      ],
    },
  ],
};

export default exam;
