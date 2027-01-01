import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Matrices et suites n°5.
 * Défi grand lycée : matrice d'adjacence de K3, matrices 2×2 nilpotentes,
 * déterminant 3×3 avec paramètre, diagonalisation et suite récurrente.
 */
const exam: Exam = {
  id: "llg-exp-matrices-5",
  levelId: "expertes",
  chapterId: "exp-matrices",
  title: "Devoir type LLG / Henry-IV — Matrices et suites (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : puissances d'une matrice 3×3 par le binôme, nilpotence et inverse, déterminant et système 3×3 avec paramètre, diagonalisation et suite récurrente, avec une question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Matrices", "Binôme de Newton", "Diagonalisation", "Pour aller plus loin"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — La matrice d'adjacence du graphe complet K3",
      statement: r`On considère les matrices
$$ J = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}, \qquad I = I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad A = J - I = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}. $$
La matrice $A$ est la matrice d'adjacence du graphe complet $K_3$ : le coefficient $(i,j)$ de $A$ vaut $1$ si $i \neq j$ et $0$ sinon. Pour une matrice $M$, on note $m_{i,j}$ le coefficient situé sur la ligne $i$ et la colonne $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le coefficient $(1,2)$ de la matrice $A^{10}$.`,
          answer: { type: "numeric", value: 341, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par calculer $J^2$ : chaque coefficient de $J^2$ est la somme de trois produits égaux à $1 \times 1$, donc $J^2 = 3J$. Développons ensuite $A^2 = (J - I)^2$ en tenant compte de ce que $I$ commute avec $J$ :
$$ A^2 = J^2 - 2J + I = 3J - 2J + I = J + I = (A + I) + I = A + 2I. $$
On peut alors montrer par récurrence la formule, valable pour tout $n \geqslant 1$,
$$ A^n = (-1)^n I + \frac{2^n - (-1)^n}{3}\,J. $$
Pour $n = 1$ : $-I + \dfrac{2 + 1}{3}J = J - I = A$. Si la formule est vraie au rang $n$, alors
$$ A^{n+1} = A^n A = (-1)^n A + c_n J A, \qquad c_n = \frac{2^n - (-1)^n}{3}. $$
Or $JA = J(J - I) = 3J - J = 2J$, donc
$$ A^{n+1} = (-1)^n(J - I) + 2c_n J = (-1)^{n+1}I + \left((-1)^n + 2c_n\right)J. $$
Et $(-1)^n + 2c_n = \frac{3(-1)^n + 2^{n+1} - 2(-1)^n}{3} = \frac{2^{n+1} + (-1)^n}{3} = \frac{2^{n+1} - (-1)^{n+1}}{3}$, ce qui achève la récurrence.

Le coefficient $(1,2)$ de $A^n$ est le coefficient $(1,2)$ de $c_n J$, soit $c_n = \dfrac{2^n - (-1)^n}{3}$. Pour $n = 10$,
$$ (A^{10})_{1,2} = \frac{2^{10} - (-1)^{10}}{3} = \frac{1024 - 1}{3} = \frac{1023}{3} = 341. $$`,
          skills: ["Matrices", "Puissances", "Récurrence", "Calcul numérique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout entier $m \geqslant 0$, exprimer le coefficient $(1,2)$ de la matrice $A^{2m}$ en fonction de $m$.`,
          answer: { type: "expression", expected: "(4^m-1)/3", variable: "m" },
          points: 1.75,
          solution: r`D'après la question 1, pour tout entier $n \geqslant 1$, le coefficient $(1,2)$ de $A^n$ vaut
$$ c_n = \frac{2^n - (-1)^n}{3}. $$
Prenons $n = 2m$, où $m$ est un entier tel que $2m \geqslant 1$. Alors $(-1)^{2m} = 1$ et $2^{2m} = (2^2)^m = 4^m$. Donc
$$ (A^{2m})_{1,2} = \frac{2^{2m} - (-1)^{2m}}{3} = \frac{4^m - 1}{3}. $$
Contrôles : pour $m = 1$, $A^2 = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$ et $\dfrac{4 - 1}{3} = 1$ ; pour $m = 2$, $\dfrac{16 - 1}{3} = 5$ ; pour $m = 5$, $\dfrac{1024 - 1}{3} = 341$, ce qui correspond à $A^{10}$. L'expression demandée est $\dfrac{4^m - 1}{3}$.`,
          skills: ["Matrices", "Puissances", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$A^2 = A + 2I$.`,
            r`$A^3 = 3A + 2I$.`,
            r`Pour tout $n \geqslant 1$, $A^n - (-1)^n I$ est un multiple entier de $J$ (c'est-à-dire de la forme $c_n J$ avec $c_n \in \mathbb{Z}$).`,
            r`$A$ est inversible et $A^{-1} = \dfrac{1}{2}(A - I)$.`,
            r`$\det(A) = -2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** On a $A = J - I$ et $J^2 = 3J$, donc
$$ A^2 = (J - I)^2 = J^2 - 2J + I = 3J - 2J + I = J + I = A + 2I. $$

**Proposition 2 (vraie).** En multipliant $A^2 = A + 2I$ par $A$ :
$$ A^3 = A^2 A = (A + 2I)A = A^2 + 2A = (A + 2I) + 2A = 3A + 2I. $$

**Proposition 3 (vraie).** La question 1 donne $A^n - (-1)^n I = c_n J$ avec $c_n = \dfrac{2^n - (-1)^n}{3}$. Or $2 \equiv -1 \pmod{3}$, donc $2^n \equiv (-1)^n \pmod{3}$ pour tout $n \geqslant 1$, ce qui montre que $3$ divise $2^n - (-1)^n$. Ainsi $c_n$ est un entier, et $A^n - (-1)^n I = c_n J$ est un multiple entier de $J$.

**Proposition 4 (vraie).** D'après la proposition 1, $A^2 - A = 2I$, soit $A(A - I) = 2I$. En divisant par $2$, $A \times \dfrac{1}{2}(A - I) = I$. Comme $A$ et $A - I$ commutent, $\dfrac{1}{2}(A - I)$ est l'inverse de $A$ : $A^{-1} = \dfrac{1}{2}(A - I)$.

**Proposition 5 (fausse).** Développons le déterminant de $A$ selon la première ligne :
$$ \det(A) = 0 \times (0 - 1) - 1 \times (0 - 1) + 1 \times (1 - 0) = 0 + 1 + 1 = 2. $$
Donc $\det(A) = 2$ et non $-2$ (on peut aussi utiliser $\det(A)\det(A^{-1}) = 1$ avec la proposition 4).

Les propositions vraies sont les propositions 1, 2, 3 et 4.`,
          skills: ["Matrices", "Déterminant", "Inverse", "Congruences", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Une matrice nilpotente et son inverse",
      statement: r`On considère les matrices
$$ A = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}, \qquad I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
On note $N = A - 2I$ et $M = I - A$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le déterminant de $A$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`Pour une matrice $2 \times 2$ de la forme $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, le déterminant vaut $ad - bc$. Ici $a = 1$, $b = 1$, $c = -1$ et $d = 3$, donc
$$ \det(A) = 1 \times 3 - 1 \times (-1) = 3 + 1 = 4. $$
Comme $\det(A) = 4 \neq 0$, la matrice $A$ est inversible. On peut vérifier ce résultat en remarquant que la somme des coefficients de chaque ligne de $A$ vaut $2$ : le vecteur $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ est propre pour la valeur propre $2$. L'autre valeur propre est la trace moins $2$, soit $(1 + 3) - 2 = 2$, et le déterminant vaut $2 \times 2 = 4$. Le déterminant de $A$ est donc $4$.`,
          skills: ["Matrices", "Déterminant", "Calcul numérique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $N^2 = 0$, puis calculer le coefficient $(1,1)$ de la matrice $A^5$.`,
          answer: { type: "numeric", value: -48, tolerance: 0 },
          points: 1.25,
          solution: r`On a
$$ N = A - 2I = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix} - \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix}. $$
Calculons $N^2$ :
$$ N^2 = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 1 - 1 & -1 + 1 \\ 1 - 1 & -1 + 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}. $$
Ainsi $N^2 = 0$. Comme $A = 2I + N$ et que $2I$ commute avec $N$, la formule du binôme donne, pour tout $n \geqslant 1$,
$$ A^n = (2I + N)^n = 2^n I + n\,2^{n-1}N = 2^{n-1}\begin{pmatrix} 2 - n & n \\ -n & 2 + n \end{pmatrix}. $$
Le coefficient $(1,1)$ de $A^n$ est donc $(2 - n)2^{n-1}$. Pour $n = 5$,
$$ (A^5)_{1,1} = (2 - 5) \times 2^4 = -3 \times 16 = -48. $$`,
          skills: ["Matrices", "Nilpotence", "Binôme de Newton", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 1$, exprimer le coefficient $(1,1)$ de $A^n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(2-n)*2^(n-1)", variable: "n" },
          points: 1.5,
          solution: r`D'après la question précédente, pour tout entier $n \geqslant 1$,
$$ A^n = 2^{n-1}\begin{pmatrix} 2 - n & n \\ -n & 2 + n \end{pmatrix}. $$
Vérifions cette formule par récurrence : pour $n = 1$, $2^0\begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix} = A$. Si elle est vraie au rang $n$, alors $A^{n+1} = A^n(2I + N) = 2A^n + A^nN$. Or $N^2 = 0$ et $A^nN = 2^{n-1}(2I + nN)N = 2^{n-1}(2N + nN^2) = 2^n N$. Ainsi
$$ A^{n+1} = 2^n(2I + nN) + 2^n N = 2^n\left(2I + (n+1)N\right) = 2^{(n+1)-1}\left(2I + (n+1)N\right), $$
ce qui est la formule au rang $n + 1$.

Le coefficient $(1,1)$ de $A^n$ est donc $2^{n-1}(2 - n)$, soit $(2 - n)2^{n-1}$. Contrôles : $n = 1$ donne $1$ ; $n = 2$ donne $0$ (en effet $A^2 = \begin{pmatrix} 0 & 4 \\ -4 & 8 \end{pmatrix}$) ; $n = 5$ donne $-48$. L'expression demandée est $(2 - n)2^{n-1}$.`,
          skills: ["Matrices", "Nilpotence", "Puissances", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Justifier que $M = I - A$ est inversible et déterminer le coefficient $(1,2)$ de $M^{-1}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`Exprimons $M$ à l'aide de $N$. On a $A = 2I + N$, donc
$$ M = I - A = I - (2I + N) = -I - N = -(I + N). $$
Or $N^2 = 0$, donc
$$ (I + N)(I - N) = I^2 - N^2 = I. $$
Ainsi $I + N$ est inversible, d'inverse $I - N$, et par conséquent $M = -(I + N)$ est inversible, d'inverse
$$ M^{-1} = -(I - N) = -I + N = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} + \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ -1 & 0 \end{pmatrix}. $$
Vérification directe : $M = I - A = \begin{pmatrix} 0 & -1 \\ 1 & -2 \end{pmatrix}$ et
$$ M M^{-1} = \begin{pmatrix} 0 & -1 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} -2 & 1 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ -2 + 2 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
Le coefficient $(1,2)$ de $M^{-1}$ vaut donc $1$.`,
          skills: ["Matrices", "Inverse", "Nilpotence", "Calcul numérique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Un déterminant 3×3 avec paramètre",
      statement: r`Pour tout réel $m$, on considère la matrice
$$ M_m = \begin{pmatrix} m & 1 & 1 \\ 1 & m & 1 \\ 1 & 1 & m \end{pmatrix}. $$
On admet que le déterminant d'une matrice $3 \times 3$, $N = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}$, se calcule par développement selon la première ligne :
$$ \det(N) = a(ei - fh) - b(di - fg) + c(dh - eg). $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour quelles valeurs de $m$ la matrice $M_m$ n'est-elle pas inversible ?`,
          options: [
            r`$m = 1$ ou $m = -2$`,
            r`$m = -1$ ou $m = 2$`,
            r`$m = 1$ seulement`,
            r`$m = 2$ seulement`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Calculons le déterminant de $M_m$ en développant selon la première ligne :
$$ \det(M_m) = m(m^2 - 1) - 1(m - 1) + 1(1 - m) = m(m - 1)(m + 1) - (m - 1) - (m - 1). $$
Factorisons par $m - 1$ :
$$ \det(M_m) = (m - 1)\left[m(m + 1) - 2\right] = (m - 1)(m^2 + m - 2). $$
Or $m^2 + m - 2 = (m - 1)(m + 2)$ (ses racines sont $1$ et $-2$). Donc
$$ \det(M_m) = (m - 1)^2(m + 2). $$
La matrice $M_m$ n'est pas inversible si et seulement si $\det(M_m) = 0$, c'est-à-dire $m = 1$ ou $m = -2$. Vérifions : pour $m = 1$, les trois lignes de $M_1$ sont identiques à $(1,1,1)$ ; pour $m = -2$, la somme des trois lignes de $M_{-2}$ est nulle, donc $\det(M_{-2}) = 0$. La bonne réponse est $m = 1$ ou $m = -2$.`,
          skills: ["Matrices", "Déterminant", "Factorisation", "Équation produit nul"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $\det(M_m)$ sous forme factorisée en fonction de $m$.`,
          answer: { type: "expression", expected: "(m-1)^2*(m+2)", variable: "m" },
          points: 1.5,
          solution: r`Reprenons le calcul détaillé du déterminant :
$$ \det(M_m) = m\begin{vmatrix} m & 1 \\ 1 & m \end{vmatrix} - 1\begin{vmatrix} 1 & 1 \\ 1 & m \end{vmatrix} + 1\begin{vmatrix} 1 & m \\ 1 & 1 \end{vmatrix}. $$
Chaque déterminant $2 \times 2$ se calcule par $ad - bc$ :
$$ \det(M_m) = m(m^2 - 1) - (m - 1) + (1 - m) = m^3 - m - m + 1 + 1 - m = m^3 - 3m + 2. $$
On vérifie que $m = 1$ est racine : $1 - 3 + 2 = 0$, et même racine double puisque le polynôme dérivé $3m^2 - 3$ s'annule en $1$. En factorisant par $(m - 1)^2$,
$$ (m - 1)^2(m + 2) = (m^2 - 2m + 1)(m + 2) = m^3 + 2m^2 - 2m^2 - 4m + m + 2 = m^3 - 3m + 2. $$
Ainsi $\det(M_m) = (m - 1)^2(m + 2)$. Contrôles : pour $m = 0$, $\det(M_0) = 1^2 \times 2 = 2$ ; pour $m = 4$, $\det(M_4) = 3^2 \times 6 = 54$. L'expression demandée est $(m - 1)^2(m + 2)$.`,
          skills: ["Matrices", "Déterminant", "Factorisation", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\det(M_4)$.`,
          answer: { type: "numeric", value: 54, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la formule de la question 2,
$$ \det(M_4) = (4 - 1)^2(4 + 2) = 3^2 \times 6 = 9 \times 6 = 54. $$
On peut aussi calculer directement :
$$ M_4 = \begin{pmatrix} 4 & 1 & 1 \\ 1 & 4 & 1 \\ 1 & 1 & 4 \end{pmatrix}, $$
et, en développant selon la première ligne,
$$ \det(M_4) = 4(4 \times 4 - 1 \times 1) - 1(1 \times 4 - 1 \times 1) + 1(1 \times 1 - 4 \times 1) = 4 \times 15 - 3 - 3 = 60 - 6 = 54. $$
Comme $\det(M_4) = 54 \neq 0$, la matrice $M_4$ est inversible. Le déterminant demandé est $54$.`,
          skills: ["Matrices", "Déterminant", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère le système $M_4 X = B$, où $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$ et $B = \begin{pmatrix} 4 \\ 7 \\ 4 \end{pmatrix}$. Justifier que ce système admet une unique solution, puis déterminer son ordonnée $y$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1,
          solution: r`Comme $\det(M_4) = 54 \neq 0$ (question 3), la matrice $M_4$ est inversible : le système $M_4 X = B$ admet donc une unique solution $X = M_4^{-1}B$. Écrivons le système :
$$ \begin{cases} 4x + y + z = 4 \\ x + 4y + z = 7 \\ x + y + 4z = 4. \end{cases} $$
Retranchons la troisième équation de la première : $3x - 3z = 0$, donc $x = z$. Remplaçons $z$ par $x$ dans la première et la troisième équation : $5x + y = 4$ et $5x + y = 4$, ce qui redonne la même équation. La deuxième équation devient $2x + 4y = 7$. De $y = 4 - 5x$, on tire
$$ 2x + 4(4 - 5x) = 7, \qquad \text{soit} \qquad 16 - 18x = 7, \qquad \text{donc} \qquad x = \frac{9}{18} = \frac{1}{2}. $$
Alors $z = x = \dfrac{1}{2}$ et $y = 4 - 5 \times \dfrac{1}{2} = \dfrac{3}{2} = 1{,}5$. Vérification : $4 \times \dfrac{1}{2} + \dfrac{3}{2} + \dfrac{1}{2} = 4$, $\dfrac{1}{2} + 4 \times \dfrac{3}{2} + \dfrac{1}{2} = 7$ et $\dfrac{1}{2} + \dfrac{3}{2} + 4 \times \dfrac{1}{2} = 4$. L'ordonnée cherchée est $y = \dfrac{3}{2}$.`,
          skills: ["Matrices", "Systèmes linéaires", "Déterminant", "Calcul numérique"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Diagonalisation et suite récurrente",
      statement: r`On considère les matrices
$$ M = \begin{pmatrix} 0 & 1 \\ -6 & 5 \end{pmatrix}, \qquad P = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}. $$
On rappelle que, si $D = P^{-1}MP$ est diagonale, alors $M^n = P D^n P^{-1}$ pour tout entier $n \geqslant 0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P^{-1}$, puis la matrice $D = P^{-1}MP$. Quel est le coefficient $(2,2)$ de $D$ ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`Le déterminant de $P$ vaut
$$ \det(P) = 1 \times 3 - 1 \times 2 = 1. $$
Comme $\det(P) = 1 \neq 0$, $P$ est inversible et
$$ P^{-1} = \frac{1}{1}\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}. $$
Calculons successivement $MP$ et $P^{-1}MP$ :
$$ MP = \begin{pmatrix} 0 & 1 \\ -6 & 5 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix} = \begin{pmatrix} 2 & 3 \\ -6 + 10 & -6 + 15 \end{pmatrix} = \begin{pmatrix} 2 & 3 \\ 4 & 9 \end{pmatrix}, $$
puis
$$ D = P^{-1}MP = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 4 & 9 \end{pmatrix} = \begin{pmatrix} 6 - 4 & 9 - 9 \\ -4 + 4 & -6 + 9 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}. $$
La matrice $D$ est bien diagonale, et son coefficient $(2,2)$ vaut $3$.`,
          skills: ["Matrices", "Inverse", "Diagonalisation", "Calcul numérique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 0$, $M^n = P D^n P^{-1}$. En déduire le coefficient $(1,1)$ de $M^n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "3*2^n-2*3^n", variable: "n" },
          points: 1.5,
          solution: r`Puisque $D = P^{-1}MP$, on a $MP = PD$. Montrons par récurrence que $M^n = P D^n P^{-1}$ pour tout $n \geqslant 0$. Pour $n = 0$, $P D^0 P^{-1} = P I P^{-1} = I = M^0$. Si $M^n = P D^n P^{-1}$, alors
$$ M^{n+1} = M^n M = P D^n P^{-1} M = P D^n (P^{-1} M P) P^{-1} = P D^n D P^{-1} = P D^{n+1} P^{-1}. $$
La propriété est donc vraie pour tout $n \geqslant 0$.

Comme $D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$, on a $D^n = \begin{pmatrix} 2^n & 0 \\ 0 & 3^n \end{pmatrix}$. Donc
$$ M^n = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} 2^n & 0 \\ 0 & 3^n \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} 3 \times 2^n - 2 \times 3^n & -2^n + 3^n \\ 6 \times 2^n - 6 \times 3^n & -2 \times 2^n + 3 \times 3^n \end{pmatrix}. $$
Le coefficient $(1,1)$ de $M^n$ est donc $3 \times 2^n - 2 \times 3^n$. Contrôles : $n = 0$ donne $3 - 2 = 1$ ; $n = 1$ donne $6 - 6 = 0$ ; $n = 2$ donne $12 - 18 = -6$. L'expression demandée est $3 \times 2^n - 2 \times 3^n$.`,
          skills: ["Matrices", "Diagonalisation", "Puissances", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le coefficient $(1,2)$ de la matrice $M^5$.`,
          answer: { type: "numeric", value: 211, tolerance: 0 },
          points: 1.25,
          solution: r`D'après le calcul de la question 2,
$$ M^n = \begin{pmatrix} 3 \times 2^n - 2 \times 3^n & -2^n + 3^n \\ 6 \times 2^n - 6 \times 3^n & -2 \times 2^n + 3 \times 3^n \end{pmatrix}. $$
Le coefficient $(1,2)$ de $M^n$ vaut donc $-2^n + 3^n$. Pour $n = 5$,
$$ (M^5)_{1,2} = -2^5 + 3^5 = -32 + 243 = 211. $$
Vérification par le calcul direct : $M^2 = \begin{pmatrix} -6 & 5 \\ -30 & 19 \end{pmatrix}$ et $M^3 = \begin{pmatrix} -30 & 19 \\ -114 & 65 \end{pmatrix}$, puis $M^5 = M^3 M^2$ a pour coefficient $(1,2)$ :
$$ (-30) \times 5 + 19 \times 19 = -150 + 361 = 211. $$
Le coefficient $(1,2)$ de $M^5$ est bien $211$.`,
          skills: ["Matrices", "Puissances", "Diagonalisation", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. On définit la suite $(u_n)$ par $u_0 = 1$, $u_1 = 1$ et, pour tout entier $n \geqslant 0$, $u_{n+2} = 5u_{n+1} - 6u_n$. Démontrer que $u_n = 2^{n+1} - 3^n$ pour tout $n \geqslant 0$, puis déterminer le plus grand entier $n$ tel que $|u_n| \leqslant 2026$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.25,
          solution: r`Posons $V_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. La relation de récurrence donne
$$ V_{n+1} = \begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ 5u_{n+1} - 6u_n \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -6 & 5 \end{pmatrix}\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = M V_n. $$
Comme $V_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, on a $V_n = M^n V_0$. D'après la question 2, la première ligne de $M^n$ est $\begin{pmatrix} 3 \times 2^n - 2 \times 3^n & -2^n + 3^n \end{pmatrix}$. Ainsi
$$ u_n = (3 \times 2^n - 2 \times 3^n) \times 1 + (-2^n + 3^n) \times 1 = 2 \times 2^n - 3^n = 2^{n+1} - 3^n. $$
On peut aussi le vérifier par récurrence : $2^{1} - 3^0 = 1 = u_0$, $2^2 - 3^1 = 1 = u_1$, et si $u_n = 2^{n+1} - 3^n$ et $u_{n+1} = 2^{n+2} - 3^{n+1}$, alors
$$ 5u_{n+1} - 6u_n = 5(2^{n+2} - 3^{n+1}) - 6(2^{n+1} - 3^n) = (5 \times 2 - 6)2^{n+1} + (6 - 5 \times 3)3^n = 4 \times 2^{n+1} - 9 \times 3^n = 2^{n+3} - 3^{n+2}. $$

Pour $n \geqslant 2$, on a $3^n > 2^{n+1}$ (car $(3/2)^n > 2$), donc $u_n < 0$ et $|u_n| = 3^n - 2^{n+1}$. De plus,
$$ |u_{n+1}| - |u_n| = (3^{n+1} - 2^{n+2}) - (3^n - 2^{n+1}) = 2 \times 3^n - 2^{n+1} = 2(3^n - 2^n) > 0, $$
donc la suite $(|u_n|)$ est strictement croissante à partir de $n = 2$. Calculons les termes utiles :
$$ |u_7| = 3^7 - 2^8 = 2187 - 256 = 1931 \leqslant 2026, $$
$$ |u_8| = 3^8 - 2^9 = 6561 - 512 = 6049 > 2026. $$
Par stricte croissance, pour tout $n \geqslant 8$, $|u_n| \geqslant |u_8| > 2026$. Le plus grand entier tel que $|u_n| \leqslant 2026$ est donc $n = 7$.`,
          skills: ["Matrices", "Diagonalisation", "Suites récurrentes", "Majoration", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
