import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Matrices et suites n°3.
 * Quatre exercices : nilpotence 3×3 et binôme, inverse et équation AX = B,
 * somme de puissances, matrices du plan (rotation et réflexion).
 */
const exam: Exam = {
  id: "llg-exp-matrices-3",
  levelId: "expertes",
  chapterId: "exp-matrices",
  title: "Devoir type LLG / Henry-IV — Matrices et suites (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : puissance d'une matrice 3×3 nilpotente par le binôme, inverse et équation matricielle AX = B, somme de puissances d'une matrice, matrices du plan (rotation, réflexion). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Matrices", "Nilpotence", "Inverse", "Somme de puissances"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Une matrice nilpotente d'ordre 3",
      statement: r`On considère les matrices
$$ N = \begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \qquad I = I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad A = 3I + N = \begin{pmatrix} 3 & 1 & 2 \\ 0 & 3 & 1 \\ 0 & 0 & 3 \end{pmatrix}. $$
Pour une matrice $M$, on note $m_{i,j}$ le coefficient situé sur la ligne $i$ et la colonne $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $N^2$ et $N^3$. Quel est le coefficient $(1,3)$ de $N^2$ ?`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons le produit $N^2 = N \times N$ ligne par colonne. La première ligne de $N$ est $(0,1,2)$, la deuxième $(0,0,1)$ et la troisième $(0,0,0)$. Les colonnes de $N$ sont respectivement $(0,0,0)^{\mathsf{T}}$, $(1,0,0)^{\mathsf{T}}$ et $(2,1,0)^{\mathsf{T}}$. On obtient :
$$ N^2 = \begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}. $$
En effet, $(1,3)$ : $0\times 2 + 1\times 1 + 2\times 0 = 1$ ; $(1,2)$ : $0\times 1 + 1\times 0 + 2\times 0 = 0$ ; $(2,3)$ : $0\times 2 + 0\times 1 + 1\times 0 = 0$. Tous les autres coefficients sont nuls car les lignes 2 et 3 n'ont qu'un seul coefficient non nul, placé après la diagonale. Ainsi $N^2$ ne possède qu'un coefficient non nul, égal à $1$ en position $(1,3)$.

Multiplions par $N$ :
$$ N^3 = N^2 \times N = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}. $$
La matrice $N$ est donc nilpotente d'indice $3$, et le coefficient $(1,3)$ de $N^2$ vaut $1$.`,
          skills: ["Matrices", "Produit matriciel", "Nilpotence"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant la formule du binôme de Newton, déterminer le coefficient $(1,3)$ de la matrice $A^4$.`,
          answer: { type: "numeric", value: 270, tolerance: 0 },
          points: 1.75,
          solution: r`La matrice $3I$ commute avec $N$, donc on peut appliquer la formule du binôme de Newton. Comme $N^2 \neq 0$ mais $N^3 = 0$, seuls les termes d'indices $k = 0, 1, 2$ interviennent :
$$ A^n = (3I + N)^n = \binom{n}{0}3^n I + \binom{n}{1}3^{n-1}N + \binom{n}{2}3^{n-2}N^2. $$
Pour $n = 4$ :
$$ A^4 = 3^4 I + 4 \times 3^3 N + \binom{4}{2} \times 3^2 N^2 = 81I + 108N + 54N^2. $$
Le coefficient $(1,3)$ se lit sur chaque terme : $(I)_{1,3} = 0$, $(N)_{1,3} = 2$ et $(N^2)_{1,3} = 1$. Ainsi
$$ (A^4)_{1,3} = 81 \times 0 + 108 \times 2 + 54 \times 1 = 216 + 54 = 270. $$
Vérification directe : $A^2 = \begin{pmatrix} 9 & 6 & 13 \\ 0 & 9 & 6 \\ 0 & 0 & 9 \end{pmatrix}$, puis $A^4 = (A^2)^2$ donne en position $(1,3)$ : $9\times 13 + 6\times 6 + 13\times 9 = 117 + 36 + 117 = 270$. Le coefficient $(1,3)$ de $A^4$ est donc $270$.`,
          skills: ["Matrices", "Binôme de Newton", "Puissances", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 1$, exprimer le coefficient $(1,3)$ de $A^n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(n^2+11*n)/2*3^(n-2)", variable: "n" },
          points: 1.75,
          solution: r`D'après la formule établie à la question précédente, pour tout entier $n \geqslant 1$,
$$ A^n = 3^n I + n\,3^{n-1}N + \frac{n(n-1)}{2}\,3^{n-2}N^2. $$
Or $(I)_{1,3} = 0$, $(N)_{1,3} = 2$ et $(N^2)_{1,3} = 1$. Donc
$$ (A^n)_{1,3} = 2n\,3^{n-1} + \frac{n(n-1)}{2}\,3^{n-2} = 3^{n-2}\left(2n \times 3 + \frac{n(n-1)}{2}\right). $$
Mettons le contenu de la parenthèse au même dénominateur :
$$ 6n + \frac{n^2 - n}{2} = \frac{12n + n^2 - n}{2} = \frac{n^2 + 11n}{2}. $$
Ainsi, pour tout $n \geqslant 1$,
$$ (A^n)_{1,3} = \frac{n^2 + 11n}{2}\,3^{n-2}. $$
Contrôles : pour $n = 1$, $\dfrac{1 + 11}{2} \times 3^{-1} = \dfrac{12}{6} = 2 = (A)_{1,3}$ ; pour $n = 2$, $\dfrac{4 + 22}{2} \times 1 = 13$ ; pour $n = 4$, $\dfrac{16 + 44}{2} \times 9 = 30 \times 9 = 270$. L'expression demandée est $\dfrac{n^2 + 11n}{2}\,3^{n-2}$.`,
          skills: ["Matrices", "Binôme de Newton", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Inverse et équation matricielle",
      statement: r`On considère les matrices
$$ A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}, \qquad I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}. $$
On cherche à résoudre l'équation matricielle $A X = B$, où $X$ est une matrice carrée d'ordre $2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la matrice inverse $A^{-1}$ de $A$ ?`,
          options: [
            r`$\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$`,
            r`$\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$`,
            r`$\begin{pmatrix} -2 & 3 \\ 1 & -2 \end{pmatrix}$`,
            r`$\begin{pmatrix} 2 & -3 \\ 1 & -2 \end{pmatrix}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons le déterminant de $A$ :
$$ \det(A) = 2 \times 2 - 3 \times 1 = 4 - 3 = 1. $$
Comme $\det(A) = 1 \neq 0$, la matrice $A$ est inversible. Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, la formule de l'inverse donne
$$ A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{1}\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}. $$
Vérifions le produit :
$$ A A^{-1} = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 4 - 3 & -6 + 6 \\ 2 - 2 & -3 + 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I. $$
La matrice $\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$ est $A$ elle-même, $\begin{pmatrix} -2 & 3 \\ 1 & -2 \end{pmatrix}$ est $-A^{-1}$ et la dernière matrice ne donne pas $I$ par produit avec $A$. La bonne réponse est la première.`,
          skills: ["Matrices", "Déterminant", "Inverse"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre l'équation matricielle $A X = B$. Quel est le coefficient $(1,1)$ de la matrice $X$ ?`,
          answer: { type: "numeric", value: -7, tolerance: 0 },
          points: 1.75,
          solution: r`Puisque $A$ est inversible (question 1), l'équation $A X = B$ équivaut à $X = A^{-1}B$. Calculons ce produit :
$$ X = A^{-1}B = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}. $$
Coefficient par coefficient :
$$ X = \begin{pmatrix} 2\times 1 + (-3)\times 3 & 2\times 2 + (-3)\times 4 \\ (-1)\times 1 + 2\times 3 & (-1)\times 2 + 2\times 4 \end{pmatrix} = \begin{pmatrix} 2 - 9 & 4 - 12 \\ -1 + 6 & -2 + 8 \end{pmatrix} = \begin{pmatrix} -7 & -8 \\ 5 & 6 \end{pmatrix}. $$
Le coefficient $(1,1)$ de $X$ vaut donc $-7$. Vérification en recalculant $A X$ :
$$ \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} -7 & -8 \\ 5 & 6 \end{pmatrix} = \begin{pmatrix} -14 + 15 & -16 + 18 \\ -7 + 10 & -8 + 12 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} = B. $$
On obtient bien $B$, donc la matrice $X$ convient et son coefficient $(1,1)$ est $-7$.`,
          skills: ["Matrices", "Inverse", "Équation matricielle", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$A^2 = 4A - I$.`,
            r`$A^{-1} = 4I - A$.`,
            r`Pour tout $n \geqslant 1$, il existe des entiers $a_n$ et $b_n$ tels que $A^n = a_n A + b_n I$.`,
            r`$A^3 = 14A - 4I$.`,
            r`$\det(A^2) = -1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`**Calcul de $A^2$.** On a
$$ A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 4 + 3 & 6 + 6 \\ 2 + 2 & 3 + 4 \end{pmatrix} = \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix}. $$
Par ailleurs
$$ 4A - I = \begin{pmatrix} 8 & 12 \\ 4 & 8 \end{pmatrix} - \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix}. $$
Ainsi $A^2 = 4A - I$ : la proposition 1 est vraie.

**Proposition 2.** De $A^2 = 4A - I$ on tire $A^2 - 4A = -I$, soit $A(4I - A) = I$ en factorisant par $A$ (qui commute avec $I$ et avec elle-même). Donc $4I - A$ est l'inverse de $A$ : la proposition 2 est vraie.

**Proposition 3.** Prouvons par récurrence que $A^n = a_nA + b_nI$ avec $a_n, b_n$ entiers. Pour $n = 1$, $a_1 = 1$ et $b_1 = 0$ conviennent. Si $A^n = a_nA + b_nI$, alors
$$ A^{n+1} = A^n A = (a_nA + b_nI)A = a_nA^2 + b_nA = a_n(4A - I) + b_nA = (4a_n + b_n)A - a_nI. $$
Ainsi $a_{n+1} = 4a_n + b_n$ et $b_{n+1} = -a_n$ sont des entiers. La proposition 3 est vraie.

**Proposition 4.** En utilisant $A^2 = 4A - I$,
$$ A^3 = A \times A^2 = A(4A - I) = 4A^2 - A = 4(4A - I) - A = 16A - 4I - A = 15A - 4I. $$
Donc $A^3 \neq 14A - 4I$ : la proposition 4 est fausse.

**Proposition 5.** Par multiplicativité du déterminant, $\det(A^2) = (\det A)^2 = 1^2 = 1 \neq -1$ : la proposition 5 est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Matrices", "Puissances", "Inverse", "Récurrence", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Somme de puissances d'une matrice",
      statement: r`On considère la matrice
$$ A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
Pour tout entier $n \geqslant 1$, on pose
$$ S_n = I + A + A^2 + \cdots + A^{n-1}. $$
Ainsi $S_1 = I$, $S_2 = I + A$, $S_3 = I + A + A^2$, etc.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le coefficient $(1,2)$ de la matrice $A^{50}$.`,
          answer: { type: "numeric", value: 100, tolerance: 0 },
          points: 1.5,
          solution: r`Écrivons $A = I + M$ avec
$$ M = A - I = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}. $$
On vérifie que $M^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. Comme $I$ commute avec $M$, la formule du binôme de Newton donne, pour tout $n \geqslant 1$,
$$ A^n = (I + M)^n = I^n + nI^{n-1}M = I + nM = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + n\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}. $$
On peut aussi le démontrer par récurrence : si $A^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$, alors $A^{n+1} = A^n A = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 + 2n \\ 0 & 1 \end{pmatrix}$.

Pour $n = 50$, le coefficient $(1,2)$ de $A^{50}$ vaut donc $2 \times 50 = 100$.`,
          skills: ["Matrices", "Binôme de Newton", "Puissances", "Calcul numérique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(1,2)$ de la matrice $S_{12}$.`,
          answer: { type: "numeric", value: 132, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 1, pour tout entier $k \geqslant 0$, $A^k = I + kM = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$ (la formule vaut aussi pour $k = 0$ car $A^0 = I$). Sommons pour $k$ allant de $0$ à $n - 1$ :
$$ S_n = \sum_{k=0}^{n-1} A^k = \sum_{k=0}^{n-1} (I + kM) = nI + \left(\sum_{k=0}^{n-1} k\right) M. $$
Or la somme des entiers de $0$ à $n - 1$ vaut $\dfrac{n(n-1)}{2}$. Donc
$$ S_n = \begin{pmatrix} n & 0 \\ 0 & n \end{pmatrix} + \frac{n(n-1)}{2}\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} n & n(n-1) \\ 0 & n \end{pmatrix}. $$
Pour $n = 12$, le coefficient $(1,2)$ de $S_{12}$ vaut $12 \times 11 = 132$. On peut vérifier terme à terme : les coefficients $(1,2)$ de $A^0, A^1, \dots, A^{11}$ sont $0, 2, 4, \dots, 22$, et leur somme vaut $2(0 + 1 + \cdots + 11) = 2 \times 66 = 132$.`,
          skills: ["Matrices", "Somme de puissances", "Suites", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 1$, exprimer le coefficient $(1,2)$ de $S_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "n^2-n", variable: "n" },
          points: 1.75,
          solution: r`D'après le calcul de la question 2, pour tout entier $n \geqslant 1$,
$$ S_n = \begin{pmatrix} n & n(n-1) \\ 0 & n \end{pmatrix}. $$
Le coefficient $(1,2)$ de $S_n$ est donc $n(n-1)$, c'est-à-dire
$$ n(n-1) = n^2 - n. $$
Contrôles : pour $n = 1$, $S_1 = I$ et $n^2 - n = 0$ ; pour $n = 2$, $S_2 = I + A = \begin{pmatrix} 2 & 2 \\ 0 & 2 \end{pmatrix}$ et $2^2 - 2 = 2$ ; pour $n = 12$, $12^2 - 12 = 144 - 12 = 132$, ce qui est cohérent avec la question 2. L'expression demandée est $n^2 - n$.`,
          skills: ["Matrices", "Somme de puissances", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Rotation, réflexion et non-commutativité",
      statement: r`On considère les matrices
$$ R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad S = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad T = RS. $$
La matrice $R$ est la matrice de la rotation d'angle $\dfrac{\pi}{2}$ dans le plan muni d'un repère orthonormé, et $S$ celle de la réflexion par rapport à l'axe des abscisses.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les relations suivantes, laquelle est vraie ?`,
          options: [
            r`$RS = SR$`,
            r`$RS = -SR$`,
            r`$R^2 = I$`,
            r`$S^2 = -I$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Calculons les différents produits. D'une part,
$$ RS = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}. $$
D'autre part,
$$ SR = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1\times 0 + 0\times 1 & 1\times(-1) + 0\times 0 \\ 0\times 0 + (-1)\times 1 & 0\times(-1) + (-1)\times 0 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}. $$
On constate que $SR = -RS$ : les matrices $R$ et $S$ ne commutent pas, et la relation $RS = -SR$ est vraie.

Par ailleurs,
$$ R^2 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I \neq I, $$
et
$$ S^2 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I \neq -I. $$
La seule relation vraie est donc $RS = -SR$.`,
          skills: ["Matrices", "Produit matriciel", "Non-commutativité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le coefficient $(1,2)$ de la matrice $T^{2025}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 1,
$$ T = RS = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}. $$
Calculons $T^2$ :
$$ T^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I. $$
La matrice $T$ est donc une involution : $T^2 = I$. Écrivons la division euclidienne de $2025$ par $2$ : $2025 = 2 \times 1012 + 1$. Ainsi
$$ T^{2025} = (T^2)^{1012} \times T = I^{1012} \times T = T = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}. $$
Le coefficient $(1,2)$ de $T^{2025}$ vaut donc $1$. On peut aussi remarquer que $T$ est la matrice de la réflexion par rapport à la droite d'équation $y = x$, et que $T^{2025} = T$ puisque $2025$ est impair.`,
          skills: ["Matrices", "Puissances", "Matrices remarquables", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$R^{2026} = -I$.`,
            r`$SRS = R$.`,
            r`$T^2 = I$.`,
            r`Les matrices $R$ et $S$ commutent.`,
            r`$(R + S)^2 = 0$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** On a $R^2 = -I$, donc $R^4 = (R^2)^2 = (-I)^2 = I$. Or $2026 = 4 \times 506 + 2$, donc
$$ R^{2026} = (R^4)^{506} R^2 = I \times (-I) = -I. $$

**Proposition 2 (fausse).** D'après la question 1, $SR = -RS$. Comme $S^2 = I$,
$$ SRS = (SR)S = (-RS)S = -R S^2 = -R \neq R $$
(car $R \neq 0$). Donc $SRS = -R$.

**Proposition 3 (vraie).** D'après la question 2, $T^2 = I$.

**Proposition 4 (fausse).** D'après la question 1, $RS = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $SR = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$. Comme $RS \neq SR$, les matrices $R$ et $S$ ne commutent pas.

**Proposition 5 (vraie).** Calculons $R + S$ :
$$ R + S = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} + \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}. $$
Son carré vaut
$$ (R + S)^2 = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 1 - 1 & -1 + 1 \\ 1 - 1 & -1 + 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}. $$
La matrice $R + S$ est donc nilpotente d'indice $2$.

Les propositions vraies sont les propositions 1, 3 et 5.`,
          skills: ["Matrices", "Puissances", "Nilpotence", "Analyse de propositions"],
        },
      ],
    },
  ],
};

export default exam;
