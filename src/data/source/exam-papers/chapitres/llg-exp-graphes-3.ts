import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice
 * d'adjacence n°3. Épreuve équilibrée : graphe orienté, coloration d'un
 * prisme, graphe probabiliste, graphe du cube.
 */
const exam: Exam = {
  id: "llg-exp-graphes-3",
  levelId: "expertes",
  chapterId: "exp-graphes",
  title:
    "Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice d'adjacence (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : graphe orienté et matrice d'adjacence, coloration du graphe prisme, graphe probabiliste et puissances de la matrice de transition, chaînes et matrice d'adjacence du graphe du cube. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Graphes", "Graphe orienté", "Coloration", "Graphes probabilistes"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un graphe orienté et sa matrice d'adjacence",
      statement: r`On considère le graphe orienté $D$ à quatre sommets $A$, $B$, $C$, $D$, dont les arcs sont
$$ A \to B, \qquad A \to C, \qquad B \to D, \qquad C \to B, \qquad C \to D, \qquad D \to A. $$
On note $M$ la matrice d'adjacence de $D$ : le coefficient $m_{i,j}$ vaut $1$ s'il existe un arc du sommet $i$ vers le sommet $j$, et $0$ sinon. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M^k$ est le nombre de chemins de longueur $k$ allant du sommet $i$ au sommet $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arcs du graphe orienté $D$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Les arcs du graphe orienté $D$ sont donnés dans l'énoncé :
$$ A \to B, \quad A \to C, \quad B \to D, \quad C \to B, \quad C \to D, \quad D \to A. $$
En les comptant un par un, on trouve $6$ arcs.

On peut vérifier ce résultat à l'aide des degrés sortants. Les arcs sortant de $A$ sont $A \to B$ et $A \to C$, donc $d^+(A) = 2$. Le sommet $B$ possède un seul arc sortant, $B \to D$, donc $d^+(B) = 1$. Le sommet $C$ possède deux arcs sortants, $C \to B$ et $C \to D$, donc $d^+(C) = 2$. Enfin, le sommet $D$ possède un seul arc sortant, $D \to A$, donc $d^+(D) = 1$. La somme des degrés sortants vaut
$$ 2 + 1 + 2 + 1 = 6, $$
ce qui correspond bien au nombre total d'arcs du graphe orienté. Le graphe $D$ possède donc $6$ arcs.`,
          skills: ["Graphes orientés", "Arcs", "Degrés sortants"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(A,D)$ de la matrice $M^2$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Le coefficient $(A,D)$ de $M^2$ est le nombre de chemins de longueur $2$ allant de $A$ à $D$. Un tel chemin s'écrit $A \to X \to D$, où $X$ est un sommet tel que $A \to X$ et $X \to D$ soient des arcs.

Les arcs sortant de $A$ sont $A \to B$ et $A \to C$, donc $X$ ne peut être que $B$ ou $C$.
- Si $X = B$, l'arc $B \to D$ existe : on obtient le chemin $A \to B \to D$.
- Si $X = C$, l'arc $C \to D$ existe : on obtient le chemin $A \to C \to D$.

Il y a donc exactement deux chemins de longueur $2$ allant de $A$ à $D$, et
$$ (M^2)_{A,D} = 2. $$
On peut le vérifier sur la matrice $M$ :
$$ M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}, $$
et le coefficient $(A,D)$ de $M^2$ vaut $0 \times 0 + 1 \times 1 + 1 \times 1 + 0 \times 0 = 2$.`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Chemins de longueur 2"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que vaut la somme de tous les coefficients de la matrice $M^3$ ?`,
          options: [r`$8$`, r`$11$`, r`$16$`, r`$22$`],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`La somme des coefficients de $M^3$ est le nombre total de chemins de longueur $3$ du graphe orienté $D$. Calculons d'abord $M^2$ :
$$ M^2 = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}^2 = \begin{pmatrix} 0 & 1 & 0 & 2 \\ 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{pmatrix}. $$
Par exemple, la première ligne de $M^2$ s'obtient en multipliant la ligne $A$ de $M$, $(0,1,1,0)$, par les colonnes de $M$. Pour la colonne $A$ : $0 \times 0 + 1 \times 0 + 1 \times 0 + 0 \times 1 = 0$ ; pour la colonne $B$ : $0 \times 1 + 1 \times 0 + 1 \times 1 + 0 \times 0 = 1$ ; pour la colonne $C$ : $0 \times 1 + 1 \times 0 + 1 \times 0 + 0 \times 0 = 0$ ; pour la colonne $D$ : $0 \times 0 + 1 \times 1 + 1 \times 1 + 0 \times 0 = 2$.

Multiplions ensuite $M^2$ par $M$ :
$$ M^3 = M^2 \times M = \begin{pmatrix} 0 & 1 & 0 & 2 \\ 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 0 & 1 & 0 & 2 \end{pmatrix}. $$
La somme de tous les coefficients de $M^3$ vaut
$$ (2 + 0 + 0 + 1) + (0 + 1 + 1 + 0) + (1 + 1 + 1 + 0) + (0 + 1 + 0 + 2) = 3 + 2 + 3 + 3 = 11. $$
La bonne réponse est $11$.`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Produit matriciel", "Somme de coefficients"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Coloration du graphe prisme",
      statement: r`On considère le graphe non orienté $P$ dont les sommets sont $A$, $B$, $C$, $D$, $E$, $F$. Ses arêtes sont celles de deux triangles $ABC$ et $DEF$, soit $AB$, $BC$, $CA$ et $DE$, $EF$, $FD$, ainsi que les trois arêtes $AD$, $BE$ et $CF$ qui relient les sommets correspondants. Ce graphe est appelé graphe prisme triangulaire. Une coloration propre attribue une couleur à chaque sommet de sorte que deux sommets adjacents aient des couleurs différentes ; le nombre chromatique $\chi(P)$ est le plus petit nombre de couleurs permettant une coloration propre.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arêtes du graphe $P$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.25,
          solution: r`Le graphe $P$ comporte les arêtes de trois catégories :
- les trois arêtes du triangle $ABC$ : $AB$, $BC$ et $CA$ ;
- les trois arêtes du triangle $DEF$ : $DE$, $EF$ et $FD$ ;
- les trois arêtes de liaison : $AD$, $BE$ et $CF$.

Le nombre total d'arêtes est donc
$$ 3 + 3 + 3 = 9. $$
On peut contrôler ce résultat par la formule des poignées de main. Chaque sommet est adjacent aux deux autres sommets de son triangle et au sommet correspondant de l'autre triangle : tous les sommets ont donc pour degré $3$. La somme des degrés vaut $6 \times 3 = 18$, et le nombre d'arêtes est la moitié de cette somme, soit $18/2 = 9$. Le graphe $P$ possède bien $9$ arêtes.`,
          skills: ["Graphes", "Arêtes", "Degrés", "Formule des poignées de main"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est le nombre chromatique $\chi(P)$ du graphe $P$ ?`,
          options: [r`$2$`, r`$3$`, r`$4$`, r`$6$`],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Le graphe $P$ contient le triangle $ABC$ : les sommets $A$, $B$ et $C$ sont deux à deux adjacents, donc ils doivent recevoir trois couleurs différentes dans toute coloration propre. On en déduit
$$ \chi(P) \geqslant 3. $$

Montrons que trois couleurs suffisent. Colorions les sommets du triangle $ABC$ avec les couleurs $1$, $2$, $3$ respectivement : $A$ en couleur $1$, $B$ en couleur $2$, $C$ en couleur $3$. Pour le triangle $DEF$, choisissons $D$ en couleur $2$, $E$ en couleur $3$ et $F$ en couleur $1$. Vérifions les adjacences :
- dans le triangle $DEF$, les trois couleurs $2$, $3$, $1$ sont distinctes ;
- $D$ (couleur $2$) n'est pas adjacent à $A$ (couleur $1$) ;
- $E$ (couleur $3$) n'est pas adjacent à $B$ (couleur $2$) ;
- $F$ (couleur $1$) n'est pas adjacent à $C$ (couleur $3$).

Cette coloration propre à trois couleurs montre que $\chi(P) \leqslant 3$. Ainsi $\chi(P) = 3$, et la bonne réponse est $3$.`,
          skills: ["Graphes", "Coloration", "Nombre chromatique", "Triangles"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le graphe $P$ est $3$-régulier.`,
            r`Le graphe $P$ est un graphe biparti.`,
            r`Le graphe $P$ possède deux triangles disjoints.`,
            r`Le graphe $P$ possède un cycle de longueur $4$.`,
            r`Le graphe $P$ est un graphe complet.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.5,
          solution: r`**Proposition 1 (vraie).** Chaque sommet est adjacent aux deux autres sommets de son triangle et au sommet correspondant de l'autre triangle. Par exemple, $A$ est adjacent à $B$, $C$ et $D$, donc son degré vaut $3$ ; de même, $B$, $C$, $D$, $E$ et $F$ sont aussi de degré $3$. Tous les sommets ont le même degré $3$ : le graphe est $3$-régulier.

**Proposition 2 (fausse).** Un graphe biparti ne possède aucune cycle de longueur impaire, en particulier aucun triangle. Or $P$ contient le triangle $ABC$ : il n'est pas biparti.

**Proposition 3 (vraie).** Les triangles $ABC$ et $DEF$ sont des sous-graphes de $P$, et leurs ensembles de sommets $\{A, B, C\}$ et $\{D, E, F\}$ sont disjoints.

**Proposition 4 (vraie).** Les arêtes $AB$, $BE$, $ED$ et $DA$ existent : $A - B - E - D - A$ est donc un cycle de longueur $4$ contenu dans $P$. On peut aussi considérer $B - C - F - E - B$ ou $C - A - D - F - C$.

**Proposition 5 (fausse).** Un graphe complet à $6$ sommets posséderait toutes les arêtes entre paires de sommets, soit $15$ arêtes. Le graphe $P$ n'en possède que $9$, et par exemple $A$ et $E$ ne sont pas adjacents.

Les propositions vraies sont donc les propositions 1, 3 et 4.`,
          skills: ["Graphes", "Graphes réguliers", "Graphes bipartis", "Cycles", "Triangles"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le nombre de colorations propres du graphe $P$ utilisant trois couleurs nommées.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.25,
          solution: r`On dispose de trois couleurs nommées, par exemple rouge, vert et bleu. Le triangle $ABC$ est un sous-graphe complet à trois sommets : dans toute coloration propre, ses trois sommets doivent recevoir les trois couleurs, chacune une seule fois. Il y a donc
$$ 3 \times 2 \times 1 = 6 $$
façons de colorier le triangle $ABC$ avec les trois couleurs.

Fixons l'une de ces $6$ colorations et notons $c(A)$, $c(B)$, $c(C)$ les couleurs de $A$, $B$, $C$. Le triangle $DEF$ doit lui aussi recevoir les trois couleurs, chacune une seule fois. De plus, la condition de coloration propre impose $c(D) \neq c(A)$, $c(E) \neq c(B)$ et $c(F) \neq c(C)$, car $D$, $E$, $F$ sont respectivement adjacents à $A$, $B$, $C$.

Autrement dit, l'attribution des couleurs à $D$, $E$, $F$ doit être un dérangement des couleurs de $A$, $B$, $C$. Supposons par exemple que $A$ est rouge, $B$ vert et $C$ bleu. Les possibilités pour $(D, E, F)$ sont alors :
- $(E, F, A)$ c'est-à-dire $(D, E, F) = (\text{vert}, \text{bleu}, \text{rouge})$ ;
- $(F, A, E)$ c'est-à-dire $(D, E, F) = (\text{bleu}, \text{rouge}, \text{vert})$.

Les deux autres permutations des trois couleurs placeraient au moins une couleur à la même place que dans $(A, B, C)$ et créeraient une adjacence de même couleur. Il y a donc exactement $2$ choix pour le triangle $DEF$ une fois le triangle $ABC$ colorié.

Le nombre total de colorations propres est donc
$$ 6 \times 2 = 12. $$
Le graphe $P$ admet $12$ colorations propres avec trois couleurs nommées.`,
          skills: ["Graphes", "Coloration", "Dénombrement", "Triangles"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Un graphe probabiliste à trois sommets",
      statement: r`Un mobile se déplace sur les trois sommets $A$, $B$, $C$ d'un graphe probabiliste. À chaque étape, depuis un sommet, il rejoint l'un des deux autres sommets avec la même probabilité $\dfrac{1}{2}$, sans jamais rester sur place. On note $P$ la matrice de transition associée, dont les lignes et les colonnes sont rangées dans l'ordre $A$, $B$, $C$ :
$$ P = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}. $$
Le coefficient $(i,j)$ de la matrice $P^n$ est la probabilité que le mobile, partant du sommet $i$, se trouve au sommet $j$ après $n$ déplacements.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Que vaut la matrice $P^2$ ?`,
          options: [
            r`$\begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}$`,
            r`$\begin{pmatrix} 1/2 & 1/4 & 1/4 \\ 1/4 & 1/2 & 1/4 \\ 1/4 & 1/4 & 1/2 \end{pmatrix}$`,
            r`$\begin{pmatrix} 1/4 & 1/4 & 1/2 \\ 1/4 & 1/4 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}$`,
            r`$\begin{pmatrix} 1/3 & 1/3 & 1/3 \\ 1/3 & 1/3 & 1/3 \\ 1/3 & 1/3 & 1/3 \end{pmatrix}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La matrice $P^2$ s'obtient en multipliant $P$ par elle-même :
$$ P^2 = P \times P = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}. $$
Calculons un coefficient diagonal, par exemple $(A,A)$ :
$$ (P^2)_{A,A} = 0 \times 0 + \frac{1}{2} \times \frac{1}{2} + \frac{1}{2} \times \frac{1}{2} = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}. $$
Calculons un coefficient non diagonal, par exemple $(A,B)$ :
$$ (P^2)_{A,B} = 0 \times \frac{1}{2} + \frac{1}{2} \times 0 + \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}. $$
La matrice $P$ est symétrique, donc $P^2$ est symétrique elle aussi : tous les coefficients diagonaux de $P^2$ valent $1/2$ et tous les coefficients non diagonaux valent $1/4$. Ainsi
$$ P^2 = \begin{pmatrix} 1/2 & 1/4 & 1/4 \\ 1/4 & 1/2 & 1/4 \\ 1/4 & 1/4 & 1/2 \end{pmatrix}. $$
La bonne réponse est la deuxième matrice proposée.`,
          skills: ["Graphes probabilistes", "Matrice de transition", "Produit matriciel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Le mobile part du sommet $A$. Quelle est la probabilité qu'il se trouve au sommet $A$ après deux déplacements ?`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.75,
          solution: r`La probabilité demandée est le coefficient $(A,A)$ de la matrice $P^2$, puisque le mobile part de $A$ et l'on regarde sa position après deux déplacements.

D'après la question 1, ce coefficient vaut $1/2$. On peut aussi le retrouver directement en décrivant les trajets possibles. Pour revenir en $A$ après deux déplacements, le mobile doit passer par $B$ ou par $C$ :
- le trajet $A \to B \to A$ a pour probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$ ;
- le trajet $A \to C \to A$ a pour probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.

Ces deux trajets sont disjoints, donc la probabilité de se retrouver en $A$ après deux déplacements est la somme :
$$ \frac{1}{4} + \frac{1}{4} = \frac{1}{2} = 0{,}5. $$
La probabilité cherchée est donc $0{,}5$.`,
          skills: ["Graphes probabilistes", "Matrice de transition", "Probabilités"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Le mobile part toujours du sommet $A$. Quelle est la probabilité qu'il se trouve au sommet $A$ après quatre déplacements ?`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.75,
          solution: r`La probabilité demandée est le coefficient $(A,A)$ de la matrice $P^4$. Or $P^4 = P^2 \times P^2 = (P^2)^2$. D'après la question 1, la matrice $P^2$ possède des coefficients diagonaux égaux à $1/2$ et des coefficients non diagonaux égaux à $1/4$ :
$$ P^2 = \begin{pmatrix} 1/2 & 1/4 & 1/4 \\ 1/4 & 1/2 & 1/4 \\ 1/4 & 1/4 & 1/2 \end{pmatrix}. $$
Le coefficient $(A,A)$ de $(P^2)^2$ est la somme des carrés des coefficients de la première ligne de $P^2$ (car la matrice $P^2$ est symétrique) :
$$ (P^4)_{A,A} = \left(\frac{1}{2}\right)^2 + \left(\frac{1}{4}\right)^2 + \left(\frac{1}{4}\right)^2 = \frac{1}{4} + \frac{1}{16} + \frac{1}{16} = \frac{1}{4} + \frac{1}{8} = \frac{3}{8}. $$
Ainsi
$$ (P^4)_{A,A} = \frac{3}{8} = 0{,}375. $$
On peut aussi remarquer qu'après deux déplacements le mobile est en $A$ avec probabilité $1/2$ et en $B$ ou $C$ avec probabilité $1/4$ chacun, puis sommer les probabilités de revenir en $A$ en deux déplacements supplémentaires. La probabilité cherchée est $0{,}375$.`,
          skills: ["Graphes probabilistes", "Matrice de transition", "Puissances de matrices", "Probabilités"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Le graphe du cube",
      statement: r`On considère le graphe non orienté $Q$ associé au cube. Ses huit sommets sont $A$, $B$, $C$, $D$, $E$, $F$, $G$, $H$. Ses arêtes sont celles des deux faces $ABCD$ et $EFGH$, soit les cycles $A - B - C - D - A$ et $E - F - G - H - E$, ainsi que les quatre arêtes $AE$, $BF$, $CG$, $DH$ qui relient les sommets correspondants. On note $M$ la matrice d'adjacence de $Q$, les sommets étant rangés dans l'ordre $A$, $B$, $C$, $D$, $E$, $F$, $G$, $H$. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M^k$ est le nombre de chaînes de longueur $k$ reliant le sommet $i$ au sommet $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arêtes du graphe $Q$.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`Chaque sommet du cube est adjacent à trois sommets : deux voisins sur sa face (par exemple $B$ et $D$ pour $A$) et le sommet correspondant de l'autre face (par exemple $E$ pour $A$). Tous les sommets ont donc pour degré $3$.

La somme des degrés des huit sommets vaut
$$ 8 \times 3 = 24. $$
D'après la formule des poignées de main, le nombre d'arêtes est la moitié de la somme des degrés :
$$ |E| = \frac{24}{2} = 12. $$
On peut aussi compter les arêtes par familles : quatre arêtes pour la face $ABCD$, quatre arêtes pour la face $EFGH$ et quatre arêtes verticales $AE$, $BF$, $CG$, $DH$, soit $4 + 4 + 4 = 12$ arêtes. Le graphe $Q$ possède $12$ arêtes.`,
          skills: ["Graphes", "Degrés", "Arêtes", "Formule des poignées de main"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(A,A)$ de la matrice $M^2$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Le coefficient $(A,A)$ de $M^2$ est le nombre de chaînes de longueur $2$ allant de $A$ à $A$. Une telle chaîne est de la forme $A - X - A$, où $X$ est un sommet adjacent à $A$. Il y a donc autant de telles chaînes que de voisins de $A$.

Or le sommet $A$ est adjacent à $B$ et $D$ sur la face $ABCD$, et à $E$ par l'arête $AE$. Il a donc exactement trois voisins : $B$, $D$ et $E$. Les chaînes de longueur $2$ allant de $A$ à $A$ sont
$$ A - B - A, \qquad A - D - A, \qquad A - E - A. $$
Ainsi,
$$ (M^2)_{A,A} = 3. $$
Plus généralement, pour tout sommet $s$ d'un graphe simple, le coefficient $(s,s)$ de la matrice d'adjacence au carré est égal au degré de $s$, puisque les chaînes de longueur $2$ de $s$ à $s$ consistent à choisir un voisin de $s$ puis à revenir.`,
          skills: ["Graphes", "Matrice d'adjacence", "Chaînes de longueur 2", "Degrés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le coefficient $(A,G)$ de la matrice $M^3$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Le coefficient $(A,G)$ de $M^3$ est le nombre de chaînes de longueur $3$ allant de $A$ à $G$. Dans le cube, les sommets $A$ et $G$ sont diamétralement opposés : toute chaîne de longueur $3$ allant de $A$ à $G$ est une chaîne la plus courte possible, et il n'y a pas de chaîne de longueur inférieure.

Énumérons les chaînes de longueur $3$ allant de $A$ à $G$ en choisissant le premier sommet après $A$. Les voisins de $A$ sont $B$, $D$ et $E$.
- En passant par $B$ : les voisins de $B$ autres que $A$ sont $C$ et $F$. Or $C$ et $F$ sont tous deux adjacents à $G$ (arêtes $CG$ et $FG$). Cela donne les chaînes $A - B - C - G$ et $A - B - F - G$.
- En passant par $D$ : les voisins de $D$ autres que $A$ sont $C$ et $H$. Comme $C$ et $H$ sont adjacents à $G$ (arêtes $CG$ et $HG$), on obtient $A - D - C - G$ et $A - D - H - G$.
- En passant par $E$ : les voisins de $E$ autres que $A$ sont $F$ et $H$, tous deux adjacents à $G$ (arêtes $FG$ et $HG$). On obtient $A - E - F - G$ et $A - E - H - G$.

Il n'y a pas d'autre possibilité, car un sommet de la couche intermédiaire doit être adjacent à $G$. On compte donc exactement $2 + 2 + 2 = 6$ chaînes de longueur $3$ allant de $A$ à $G$, et
$$ (M^3)_{A,G} = 6. $$
On peut aussi vérifier que les voisins de $G$ sont $C$, $F$ et $H$, et compter les chaînes de longueur $2$ allant de $A$ à chacun de ces trois sommets : il y en a $2$ pour chacun.`,
          skills: ["Graphes", "Matrice d'adjacence", "Chaînes", "Dénombrement"],
        },
      ],
    },
  ],
};

export default exam;
