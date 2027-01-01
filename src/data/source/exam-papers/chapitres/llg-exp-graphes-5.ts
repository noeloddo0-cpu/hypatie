import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice
 * d'adjacence n°5. Défi grand lycée : graphe orienté avec boucles, graphe
 * probabiliste à deux états et limite, graphe complet K6, graphe pondéré
 * et chemin de coût minimal ; deux questions pour aller plus loin.
 */
const exam: Exam = {
  id: "llg-exp-graphes-5",
  levelId: "expertes",
  chapterId: "exp-graphes",
  title:
    "Devoir type LLG / Henry-IV — Graphes : structure, chemins et matrice d'adjacence (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : graphe orienté avec boucles et somme des coefficients des puissances, graphe probabiliste à deux états et comportement asymptotique, graphe complet K6 et dénombrement de triangles, graphe pondéré à cinq sommets et recherche du chemin de coût minimal. Deux questions pour aller plus loin prolongent le sujet. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Graphes", "Graphes probabilistes", "Graphe pondéré", "Pour aller plus loin"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un graphe orienté avec boucles",
      statement: r`On considère le graphe orienté $G$ à trois sommets $A$, $B$, $C$, dont les arcs sont
$$ A \to A, \qquad A \to B, \qquad B \to B, \qquad B \to C, \qquad C \to A, \qquad C \to C. $$
Ainsi, chaque sommet possède une boucle et un arc vers le sommet suivant dans l'ordre cyclique $A, B, C$. On note $M$ la matrice d'adjacence de $G$ : le coefficient $m_{i,j}$ vaut $1$ s'il existe un arc du sommet $i$ vers le sommet $j$ (boucles comprises), et $0$ sinon. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M^k$ est le nombre de chemins de longueur $k$ (c'est-à-dire de $k$ arcs) allant du sommet $i$ au sommet $j$. En particulier, la somme de tous les coefficients de $M^k$ est le nombre total de chemins de longueur $k$ du graphe orienté.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arcs du graphe orienté $G$, boucles comprises.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.25,
          solution: r`Les arcs du graphe orienté $G$ sont donnés dans l'énoncé :
$$ A \to A, \quad A \to B, \quad B \to B, \quad B \to C, \quad C \to A, \quad C \to C. $$
En les comptant, on trouve $6$ arcs, dont les trois boucles $A \to A$, $B \to B$ et $C \to C$.

On peut vérifier ce résultat avec les degrés sortants. Le sommet $A$ possède deux arcs sortants ($A \to A$ et $A \to B$), donc $d^+(A) = 2$. De même, $B$ possède les arcs sortants $B \to B$ et $B \to C$, donc $d^+(B) = 2$, et $C$ possède les arcs sortants $C \to A$ et $C \to C$, donc $d^+(C) = 2$. La somme des degrés sortants vaut
$$ 2 + 2 + 2 = 6, $$
ce qui correspond au nombre total d'arcs. La matrice d'adjacence
$$ M = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix} $$
comporte d'ailleurs exactement six coefficients égaux à $1$. Le graphe orienté $G$ possède donc $6$ arcs.`,
          skills: ["Graphes orientés", "Arcs", "Boucles", "Matrice d'adjacence"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(A,B)$ de la matrice $M^2$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Le coefficient $(A,B)$ de $M^2$ est le nombre de chemins de longueur $2$ allant de $A$ à $B$. Un tel chemin est de la forme $A \to X \to B$, où $X$ est un sommet tel que $A \to X$ et $X \to B$ soient des arcs.

Les arcs sortant de $A$ sont $A \to A$ et $A \to B$, donc $X$ peut être $A$ ou $B$.
- Si $X = A$, l'arc $A \to B$ existe : on obtient le chemin $A \to A \to B$.
- Si $X = B$, l'arc $B \to B$ existe : on obtient le chemin $A \to B \to B$.

Il y a donc exactement deux chemins de longueur $2$ allant de $A$ à $B$, et
$$ (M^2)_{A,B} = 2. $$
On peut aussi calculer $M^2$ par produit matriciel. La première ligne de $M$ est $(1,1,0)$, donc elle est la somme de la première et de la deuxième ligne de $M$ :
$$ (1,0,0) + (0,1,1) = (1,1,1). $$
Ainsi la première ligne de $M^2$ vaut $(1,2,1)$, et en particulier $(M^2)_{A,B} = 2$.`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Chemins de longueur 2"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Exprimer, en fonction de l'entier $k \geqslant 1$, la somme de tous les coefficients de la matrice $M^k$.`,
          answer: { type: "expression", expected: "3*2^k", variable: "k" },
          points: 1.25,
          solution: r`La somme de tous les coefficients de $M^k$ est le nombre total de chemins de longueur $k$ du graphe orienté. Montrons que chaque ligne de $M^k$ a pour somme $2^k$.

Notons $U = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$. La somme des coefficients de chaque ligne de $M$ vaut $2$ (chaque sommet possède exactement deux arcs sortants), donc
$$ MU = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix} = 2U. $$
Montrons par récurrence que $M^k U = 2^k U$ pour tout $k \geqslant 1$. C'est vrai pour $k = 1$. Si $M^k U = 2^k U$, alors
$$ M^{k+1}U = M(M^kU) = M(2^kU) = 2^k MU = 2^k \times 2U = 2^{k+1}U. $$
La récurrence est établie. Cela signifie que la somme des coefficients de chaque ligne de $M^k$ vaut $2^k$. Comme la matrice $M^k$ possède trois lignes, la somme de tous ses coefficients vaut
$$ 3 \times 2^k. $$
Contrôles : pour $k = 1$, $3 \times 2 = 6$ (les six arcs) ; pour $k = 2$, $3 \times 4 = 12$. L'expression demandée est $3 \times 2^k$.`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Suites géométriques", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le coefficient $(A,B)$ de la matrice $M^5$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les puissances successives de $M$ à partir de
$$ M = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}. $$
On obtient :
$$ M^2 = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 1 & 2 \\ 2 & 1 & 1 \end{pmatrix}, \qquad M^3 = \begin{pmatrix} 2 & 3 & 3 \\ 3 & 2 & 3 \\ 3 & 3 & 2 \end{pmatrix}, $$
puis
$$ M^4 = \begin{pmatrix} 5 & 5 & 6 \\ 6 & 5 & 5 \\ 5 & 6 & 5 \end{pmatrix}, \qquad M^5 = \begin{pmatrix} 11 & 10 & 11 \\ 11 & 11 & 10 \\ 10 & 11 & 11 \end{pmatrix}. $$
Détailons le passage de $M^4$ à $M^5$ pour la première ligne. La ligne $A$ de $M^4$ est $(5,5,6)$. En la multipliant par les colonnes de $M$ :
- colonne $A$ : $5 \times 1 + 5 \times 0 + 6 \times 1 = 11$ ;
- colonne $B$ : $5 \times 1 + 5 \times 1 + 6 \times 0 = 10$ ;
- colonne $C$ : $5 \times 0 + 5 \times 1 + 6 \times 1 = 11$.

La première ligne de $M^5$ est donc $(11,10,11)$, et le coefficient $(A,B)$ de $M^5$ vaut
$$ (M^5)_{A,B} = 10. $$
On peut vérifier la cohérence avec la question 3 : la somme des coefficients de $M^5$ vaut $3 \times 2^5 = 96$, et la somme de la matrice écrite ci-dessus est bien $3 \times 32 = 96$ (chaque ligne a pour somme $32$).`,
          skills: ["Graphes orientés", "Matrice d'adjacence", "Puissances de matrices", "Calcul numérique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un graphe probabiliste à deux états et son comportement asymptotique",
      statement: r`Un mobile se déplace entre deux sommets $A$ et $B$. À chaque étape, s'il se trouve en $A$, il y reste avec la probabilité $\dfrac{3}{4}$ et rejoint $B$ avec la probabilité $\dfrac{1}{4}$ ; s'il se trouve en $B$, il rejoint $A$ avec la probabilité $\dfrac{1}{2}$ et y reste avec la probabilité $\dfrac{1}{2}$. La matrice de transition $P$, dont les lignes et les colonnes sont rangées dans l'ordre $A$, $B$, est donc
$$ P = \begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \end{pmatrix}. $$
Le coefficient $(i,j)$ de la matrice $P^n$ est la probabilité que le mobile, partant du sommet $i$, se trouve au sommet $j$ après $n$ déplacements.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Le mobile part de $A$. Quelle est la probabilité qu'il se trouve en $A$ après deux déplacements ?`,
          answer: { type: "numeric", value: 0.6875, tolerance: 0 },
          points: 1.25,
          solution: r`La probabilité demandée est le coefficient $(A,A)$ de la matrice $P^2$. Calculons-le par la formule du produit matriciel :
$$ (P^2)_{A,A} = p_{A,A}\,p_{A,A} + p_{A,B}\,p_{B,A} = \frac{3}{4} \times \frac{3}{4} + \frac{1}{4} \times \frac{1}{2}. $$
On obtient
$$ (P^2)_{A,A} = \frac{9}{16} + \frac{1}{8} = \frac{9}{16} + \frac{2}{16} = \frac{11}{16}. $$
On peut aussi décrire les trajets de longueur $2$ qui reviennent en $A$ :
- rester en $A$ deux fois : probabilité $\dfrac{3}{4} \times \dfrac{3}{4} = \dfrac{9}{16}$ ;
- aller en $B$ puis revenir en $A$ : probabilité $\dfrac{1}{4} \times \dfrac{1}{2} = \dfrac{1}{8}$.

La somme vaut $\dfrac{11}{16} = 0{,}6875$. La probabilité cherchée est donc $0{,}6875$.`,
          skills: ["Graphes probabilistes", "Matrice de transition", "Produit matriciel", "Probabilités"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Le mobile part de $B$. Quelle est la probabilité qu'il se trouve en $A$ après trois déplacements ?`,
          answer: { type: "numeric", value: 0.65625, tolerance: 0 },
          points: 1.25,
          solution: r`La probabilité demandée est le coefficient $(B,A)$ de la matrice $P^3$. Commençons par calculer $P^2$ :
$$ P^2 = \begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \end{pmatrix}\begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \end{pmatrix} = \begin{pmatrix} 11/16 & 5/16 \\ 5/8 & 3/8 \end{pmatrix}. $$
Vérifions par exemple le coefficient $(B,A)$ de $P^2$ : $\dfrac{1}{2} \times \dfrac{3}{4} + \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{3}{8} + \dfrac{1}{4} = \dfrac{5}{8}$.

Pour obtenir $P^3 = P^2 \times P$, multiplions la ligne $B$ de $P^2$, qui est $\left(\dfrac{5}{8}, \dfrac{3}{8}\right)$, par la colonne $A$ de $P$, qui est $\left(\dfrac{3}{4}, \dfrac{1}{2}\right)^{\mathsf{T}}$ :
$$ (P^3)_{B,A} = \frac{5}{8} \times \frac{3}{4} + \frac{3}{8} \times \frac{1}{2} = \frac{15}{32} + \frac{3}{16} = \frac{15}{32} + \frac{6}{32} = \frac{21}{32}. $$
Ainsi,
$$ (P^3)_{B,A} = \frac{21}{32} = 0{,}65625. $$
La probabilité que le mobile, partant de $B$, se trouve en $A$ après trois déplacements est donc $0{,}65625$.`,
          skills: ["Graphes probabilistes", "Matrice de transition", "Puissances de matrices", "Probabilités"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 0$, exprimer le coefficient $(A,A)$ de la matrice $P^n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2/3+1/(3*4^n)", variable: "n" },
          points: 1.5,
          solution: r`Conjecturons la formule, pour tout entier $n \geqslant 0$,
$$ P^n = \begin{pmatrix} \dfrac{2}{3} + \dfrac{1}{3 \times 4^n} & \dfrac{1}{3} - \dfrac{1}{3 \times 4^n} \\[2mm] \dfrac{2}{3} - \dfrac{2}{3 \times 4^n} & \dfrac{1}{3} + \dfrac{2}{3 \times 4^n} \end{pmatrix}. $$
Pour $n = 0$, cette matrice vaut $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2 = P^0$, donc la formule est vraie au rang $0$. Supposons-la vraie au rang $n$ et notons $a = \dfrac{2}{3} + \dfrac{1}{3 \times 4^n}$ et $b = \dfrac{1}{3} - \dfrac{1}{3 \times 4^n}$ les deux coefficients de la première ligne de $P^n$. Alors
$$ (P^{n+1})_{A,A} = a \times \frac{3}{4} + b \times \frac{1}{2} = \frac{3}{4}\left(\frac{2}{3} + \frac{1}{3 \times 4^n}\right) + \frac{1}{2}\left(\frac{1}{3} - \frac{1}{3 \times 4^n}\right). $$
En développant,
$$ (P^{n+1})_{A,A} = \frac{1}{2} + \frac{1}{6} + \frac{1}{4 \times 4^n} - \frac{1}{6 \times 4^n} = \frac{2}{3} + \frac{1}{12 \times 4^n} = \frac{2}{3} + \frac{1}{3 \times 4^{n+1}}. $$
De même,
$$ (P^{n+1})_{A,B} = a \times \frac{1}{4} + b \times \frac{1}{2} = \frac{1}{6} + \frac{1}{12 \times 4^n} + \frac{1}{6} - \frac{1}{6 \times 4^n} = \frac{1}{3} - \frac{1}{3 \times 4^{n+1}}. $$
Les deux autres coefficients se vérifient de la même manière (ou en utilisant que la somme de chaque ligne vaut $1$). La formule est donc vraie pour tout $n \geqslant 0$, et en particulier
$$ (P^n)_{A,A} = \frac{2}{3} + \frac{1}{3 \times 4^n}. $$
Contrôles : pour $n = 0$, $\dfrac{2}{3} + \dfrac{1}{3} = 1$ ; pour $n = 1$, $\dfrac{2}{3} + \dfrac{1}{12} = \dfrac{3}{4}$ ; pour $n = 2$, $\dfrac{2}{3} + \dfrac{1}{48} = \dfrac{33}{48} = \dfrac{11}{16}$. L'expression demandée est $\dfrac{2}{3} + \dfrac{1}{3 \times 4^n}$.`,
          skills: ["Graphes probabilistes", "Matrice de transition", "Récurrence", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. On note $p_n$ le coefficient $(A,A)$ de la matrice $P^n$. Quelle est la limite de $p_n$ lorsque $n$ tend vers $+\infty$ ?`,
          options: [r`$0$`, r`$\dfrac{1}{3}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{3}{4}$`, r`$1$`],
          answer: { type: "qcm", correct: [2] },
          points: 1,
          solution: r`D'après la question 3, pour tout entier $n \geqslant 0$,
$$ p_n = \frac{2}{3} + \frac{1}{3 \times 4^n}. $$
Or $4 > 1$, donc $\lim_{n \to +\infty} 4^n = +\infty$, puis
$$ \lim_{n \to +\infty} \frac{1}{3 \times 4^n} = 0. $$
Par conséquent,
$$ \lim_{n \to +\infty} p_n = \frac{2}{3}. $$

On peut interpréter ce résultat : lorsque le nombre de déplacements devient grand, la probabilité que le mobile se trouve en $A$ se rapproche de $2/3$, qu'il soit parti de $A$ ou de $B$ (la formule de la question 3 donne aussi $(P^n)_{B,A} = \dfrac{2}{3} - \dfrac{2}{3 \times 4^n}$, qui tend vers $2/3$). À l'inverse, la probabilité de se trouver en $B$ tend vers $1/3$. Le graphe probabiliste admet donc une distribution stationnaire $\left(\dfrac{2}{3}, \dfrac{1}{3}\right)$, indépendante de la position de départ. La bonne réponse est $\dfrac{2}{3}$.`,
          skills: ["Graphes probabilistes", "Limites", "Suites géométriques", "Pour aller plus loin"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Le graphe complet K6",
      statement: r`Le graphe complet $K_6$ est le graphe non orienté à six sommets $A$, $B$, $C$, $D$, $E$, $F$ dans lequel deux sommets quelconques sont toujours adjacents. On note $M$ sa matrice d'adjacence, les sommets étant rangés dans l'ordre alphabétique. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $M^k$ est le nombre de chaînes de longueur $k$ reliant le sommet $i$ au sommet $j$. On rappelle qu'un ensemble indépendant est un ensemble de sommets deux à deux non adjacents, et qu'une clique est un ensemble de sommets deux à deux adjacents.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le nombre d'arêtes du graphe $K_6$.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Dans le graphe complet $K_6$, chaque sommet est adjacent aux cinq autres sommets. Tous les sommets ont donc pour degré $5$.

La somme des degrés des six sommets vaut
$$ 6 \times 5 = 30. $$
D'après la formule des poignées de main, le nombre d'arêtes est la moitié de la somme des degrés :
$$ |E| = \frac{30}{2} = 15. $$
On peut aussi raisonner directement : une arête est une paire non ordonnée de deux sommets distincts parmi les six sommets. Il y a $\binom{6}{2} = \dfrac{6 \times 5}{2} = 15$ telles paires, et chacune correspond à une arête de $K_6$ puisque toutes les paires sont adjacentes. Le graphe $K_6$ possède donc $15$ arêtes.`,
          skills: ["Graphes", "Graphes complets", "Degrés", "Arêtes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le nombre de triangles (sous-graphes complets à trois sommets) contenus dans $K_6$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.75,
          solution: r`Un triangle de $K_6$ est entièrement déterminé par le choix de trois sommets distincts parmi les six sommets du graphe : en effet, comme le graphe est complet, les trois arêtes nécessaires existent automatiquement, et il n'y a qu'un seul triangle pour un ensemble de trois sommets donné.

Le nombre de triangles est donc
$$ \binom{6}{3} = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20. $$
On peut aussi retrouver ce résultat avec la matrice d'adjacence. Le coefficient $(A,A)$ de $M^3$ compte les chaînes fermées de longueur $3$ partant de $A$, c'est-à-dire les choix $A \to X \to Y \to A$ avec $X$ et $Y$ distincts parmi les cinq autres sommets : il y en a $5 \times 4 = 20$. La trace de $M^3$ vaut donc $6 \times 20 = 120$. Or chaque triangle donne exactement $6$ telles chaînes fermées de longueur $3$ (trois choix de point de départ et deux sens de parcours). Le nombre de triangles est donc
$$ \frac{120}{6} = 20. $$
Le graphe $K_6$ contient $20$ triangles.`,
          skills: ["Graphes", "Graphes complets", "Triangles", "Dénombrement", "Matrice d'adjacence"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le nombre chromatique de $K_6$ vaut $6$.`,
            r`Le graphe $K_6$ est un graphe biparti.`,
            r`Tout ensemble indépendant de $K_6$ possède au plus un sommet.`,
            r`Chaque sommet de $K_6$ est de degré $5$.`,
            r`Le graphe $K_6$ admet une coloration propre avec $5$ couleurs.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** Dans $K_6$, deux sommets quelconques sont adjacents. Dans une coloration propre, deux sommets adjacents doivent recevoir des couleurs différentes : les six sommets doivent donc recevoir six couleurs distinctes. On a ainsi $\chi(K_6) \geqslant 6$. D'autre part, six couleurs suffisent en attribuant une couleur différente à chaque sommet : $\chi(K_6) \leqslant 6$. Donc $\chi(K_6) = 6$.

**Proposition 2 (fausse).** Le graphe $K_6$ contient des triangles, par exemple $ABC$, puisque $AB$, $BC$ et $CA$ sont des arêtes. Un graphe biparti ne contient aucun cycle de longueur impaire, donc aucun triangle : $K_6$ n'est pas biparti.

**Proposition 3 (vraie).** Soit $S$ un ensemble indépendant de $K_6$. Si $S$ contenait deux sommets distincts $X$ et $Y$, ces deux sommets seraient adjacents (le graphe est complet), ce qui contredirait la définition d'un ensemble indépendant. Ainsi $S$ possède au plus un sommet (l'ensemble vide et les singletons sont bien indépendants).

**Proposition 4 (vraie).** Chaque sommet est adjacent aux cinq autres sommets, donc son degré vaut $5$.

**Proposition 5 (fausse).** Une coloration propre avec $5$ couleurs attribuerait l'une de ces $5$ couleurs à au moins deux des six sommets (principe des tiroirs). Ces deux sommets seraient adjacents puisque le graphe est complet, et auraient donc la même couleur, ce qui contredit la définition d'une coloration propre. Plus simplement, $\chi(K_6) = 6 > 5$.

Les propositions vraies sont les propositions 1, 3 et 4.`,
          skills: ["Graphes", "Graphes complets", "Coloration", "Ensemble indépendant", "Degrés"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Un graphe pondéré : chemins de longueur 3 et coût minimal",
      statement: r`On considère le graphe orienté pondéré $D$ à cinq sommets $A$, $B$, $C$, $D$, $E$, dont voici la liste des arcs avec leur poids :
$$ A \to B\ (2), \quad A \to C\ (6), \quad B \to C\ (2), \quad B \to D\ (5), $$
$$ C \to D\ (1), \quad C \to E\ (7), \quad D \to B\ (1), \quad D \to E\ (3). $$
Aucun autre arc n'existe. On note $W$ la matrice des poids : le coefficient $w_{i,j}$ est le poids de l'arc $i \to j$, et vaut $0$ s'il n'y a pas d'arc de $i$ vers $j$. Pour tout entier $k \geqslant 1$, le coefficient $(i,j)$ de $W^k$ est la somme des produits des poids des arcs sur tous les chemins de longueur $k$ allant de $i$ à $j$. Dans les questions 3 et 4, on appelle coût d'un chemin la somme des poids des arcs qui le composent (et non leur produit).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le coefficient $(A,E)$ de la matrice $W^2$.`,
          answer: { type: "numeric", value: 42, tolerance: 0 },
          points: 1,
          solution: r`Le coefficient $(A,E)$ de $W^2$ est la somme des produits des poids des arcs sur les chemins de longueur $2$ allant de $A$ à $E$. Un tel chemin est de la forme $A \to X \to E$, où $X$ est un sommet tel que $A \to X$ et $X \to E$ soient des arcs.

Les arcs sortant de $A$ sont $A \to B$ (poids $2$) et $A \to C$ (poids $6$). Les arcs arrivant en $E$ sont $C \to E$ (poids $7$) et $D \to E$ (poids $3$). Ainsi, le seul sommet intermédiaire possible est $C$ : l'arc $B \to E$ n'existe pas.

L'unique chemin de longueur $2$ allant de $A$ à $E$ est donc $A \to C \to E$, de produit des poids
$$ 6 \times 7 = 42. $$
Par conséquent,
$$ (W^2)_{A,E} = 42. $$
On peut aussi écrire la première ligne de $W$, $(0,2,6,0,0)$, et la colonne $E$ de $W$, $(0,0,7,3,0)^{\mathsf{T}}$ ; leur produit donne $0 \times 0 + 2 \times 0 + 6 \times 7 + 0 \times 3 + 0 \times 0 = 42$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Chemins de longueur 2"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le coefficient $(A,E)$ de la matrice $W^3$.`,
          answer: { type: "numeric", value: 76, tolerance: 0 },
          points: 1.25,
          solution: r`Le coefficient $(A,E)$ de $W^3$ est la somme des produits des poids des arcs sur les chemins de longueur $3$ allant de $A$ à $E$. Énumérons ces chemins.

Un chemin de longueur $3$ allant de $A$ à $E$ doit arriver en $E$ par l'avant-dernier arc $C \to E$ (poids $7$) ou $D \to E$ (poids $3$). Les chemins possibles sont :
- $A \to B \to C \to E$, de produit $2 \times 2 \times 7 = 28$ ;
- $A \to B \to D \to E$, de produit $2 \times 5 \times 3 = 30$ ;
- $A \to C \to D \to E$, de produit $6 \times 1 \times 3 = 18$.

Il n'y a pas d'autre chemin : depuis $A$, on ne peut pas atteindre $D$ en un pas, et le chemin $A \to C \to E$ n'a que deux arcs (on ne peut pas le prolonger après $E$, car $E$ n'a aucun arc sortant). La somme des produits vaut
$$ 28 + 30 + 18 = 76. $$
Ainsi,
$$ (W^3)_{A,E} = 76. $$
On peut aussi calculer la ligne $A$ de $W^2$, qui vaut $(0,0,4,16,42)$, puis multiplier par la colonne $E$ de $W$ : $4 \times 7 + 16 \times 3 = 28 + 48 = 76$.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Chemins de longueur 3", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le coût minimal d'un chemin allant de $A$ à $E$, le coût d'un chemin étant la somme des poids des arcs qui le composent.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.25,
          solution: r`Tous les poids des arcs sont strictement positifs. Par conséquent, un chemin de coût minimal allant de $A$ à $E$ ne peut pas contenir deux fois le même sommet : s'il passait deux fois par un même sommet, on pourrait supprimer la portion de chemin entre ces deux passages et obtenir un chemin de coût strictement plus petit. Il suffit donc d'étudier les chemins simples allant de $A$ à $E$.

Énumérons-les avec leur coût :
- $A \to B \to C \to D \to E$ : $2 + 2 + 1 + 3 = 8$ ;
- $A \to B \to C \to E$ : $2 + 2 + 7 = 11$ ;
- $A \to B \to D \to E$ : $2 + 5 + 3 = 10$ ;
- $A \to C \to D \to E$ : $6 + 1 + 3 = 10$ ;
- $A \to C \to E$ : $6 + 7 = 13$.

Ces cinq chemins sont les seuls chemins simples allant de $A$ à $E$ : en effet, les seuls arcs sortant de $A$ sont $A \to B$ et $A \to C$, et à partir de là les possibilités sont facilement listées. Les coûts obtenus sont $8$, $11$, $10$, $10$ et $13$. Le coût minimal est donc
$$ \min(8, 11, 10, 10, 13) = 8. $$
Il est atteint par le chemin $A \to B \to C \to D \to E$. Le coût minimal cherché vaut $8$.`,
          skills: ["Graphes pondérés", "Chemins", "Optimisation", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le coefficient $(W^4)_{A,E}$ est la somme des produits des poids des arcs sur tous les chemins de longueur $4$ allant de $A$ à $E$.`,
            r`Le coefficient $(W^4)_{A,E}$ vaut $12$.`,
            r`Le chemin de coût minimal allant de $A$ à $E$ comporte $3$ arcs.`,
            r`Il existe un chemin de $A$ à $E$ de coût $10$ comportant $3$ arcs.`,
            r`Tous les chemins allant de $A$ à $E$ ont le même coût.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`**Proposition 1 (vraie).** C'est la définition du coefficient $(A,E)$ de $W^4$ rappelée dans l'énoncé : la somme des produits des poids des arcs sur tous les chemins de longueur $4$ allant de $A$ à $E$.

**Proposition 2 (vraie).** Calculons $(W^4)_{A,E}$. D'après la question 2, la ligne $A$ de $W^3$ est $(0,16,0,4,76)$ (nous avons calculé $(W^3)_{A,E} = 76$ et $(W^3)_{A,B} = 16$ ; les autres coefficients sont nuls). En multipliant par la colonne $E$ de $W$, qui est $(0,0,7,3,0)^{\mathsf{T}}$, on obtient
$$ (W^4)_{A,E} = 0 \times 0 + 16 \times 0 + 0 \times 7 + 4 \times 3 + 76 \times 0 = 12. $$
On peut aussi le voir directement : le seul chemin de longueur $4$ allant de $A$ à $E$ est $A \to B \to C \to D \to E$, de produit des poids $2 \times 2 \times 1 \times 3 = 12$. En effet, les autres possibilités se bloquent : depuis $C$, l'arc $C \to E$ terminerait le chemin en $3$ arcs, et depuis $D$, l'arc $D \to B$ ferait revenir en $B$ sans possibilité de finir en $E$ en un seul arc, tandis que $D \to E$ terminerait aussi en $3$ arcs. Donc $(W^4)_{A,E} = 12$.

**Proposition 3 (fausse).** D'après la question 3, le chemin de coût minimal est $A \to B \to C \to D \to E$. Il comporte $4$ arcs ($A \to B$, $B \to C$, $C \to D$, $D \to E$), et non $3$. Les chemins de $3$ arcs $A \to B \to D \to E$ et $A \to C \to D \to E$ ont un coût de $10$, supérieur à $8$.

**Proposition 4 (vraie).** Les chemins $A \to B \to D \to E$ et $A \to C \to D \to E$ comportent $3$ arcs et ont pour coût
$$ 2 + 5 + 3 = 10 \qquad \text{et} \qquad 6 + 1 + 3 = 10. $$
Il existe donc bien un chemin de $A$ à $E$ de coût $10$ comportant $3$ arcs.

**Proposition 5 (fausse).** Les coûts des chemins simples allant de $A$ à $E$ sont $8$, $11$, $10$, $10$ et $13$ : ils ne sont pas tous égaux. Par exemple, le chemin $A \to C \to E$ a pour coût $13$, tandis que $A \to B \to C \to D \to E$ a pour coût $8$.

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Graphes pondérés", "Matrice des poids", "Chemins", "Analyse de propositions", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
