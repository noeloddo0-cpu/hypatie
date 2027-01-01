import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Matrices et suites n°4.
 * Sujet de synthèse : matrices associées aux complexes, suite couplée,
 * puissances d'une matrice et congruences modulo 7.
 */
const exam: Exam = {
  id: "llg-exp-matrices-4",
  levelId: "expertes",
  chapterId: "exp-matrices",
  title: "Devoir type LLG / Henry-IV — Matrices et suites (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : matrices associées aux nombres complexes, suite couplée et formule explicite, puissances d'une matrice et divisibilité par 7. Ce sujet de synthèse réinvestit les nombres complexes et les congruences. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Matrices", "Nombres complexes", "Suites", "Congruences"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Des nombres complexes aux matrices",
      statement: r`À tout nombre complexe $z = a + ib$, où $a$ et $b$ sont des réels, on associe la matrice
$$ M(z) = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}. $$
On pose $A = M(1+i) = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$ et $I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. Pour une matrice $M$, on note $m_{i,j}$ le coefficient de la ligne $i$ et de la colonne $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la matrice $A^2$ ?`,
          options: [
            r`$\begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}$`,
            r`$\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$`,
            r`$\begin{pmatrix} 0 & 2 \\ -2 & 0 \end{pmatrix}$`,
            r`$\begin{pmatrix} -2 & 0 \\ 0 & -2 \end{pmatrix}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons directement le carré de $A = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$ :
$$ A^2 = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1\times 1 + (-1)\times 1 & 1\times(-1) + (-1)\times 1 \\ 1\times 1 + 1\times 1 & 1\times(-1) + 1\times 1 \end{pmatrix} = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}. $$
On peut aussi raisonner avec les nombres complexes. Pour $z = a + ib$ et $z' = a' + ib'$, le produit $M(z)M(z')$ a pour coefficients :
$$ M(z)M(z') = \begin{pmatrix} ac - bd & -(ad + bc) \\ ad + bc & ac - bd \end{pmatrix} = M(zz'), $$
car $zz' = (ac - bd) + i(ad + bc)$. Ici $A = M(1+i)$ et $(1+i)^2 = 1 + 2i + i^2 = 2i$, donc
$$ A^2 = M(2i) = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}. $$
La bonne réponse est la première matrice.`,
          skills: ["Matrices", "Nombres complexes", "Produit matriciel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $A^4 = -4I$, puis exprimer le coefficient $(1,1)$ de la matrice $A^{8k}$ en fonction de l'entier $k$.`,
          answer: { type: "expression", expected: "16^k", variable: "k" },
          points: 2,
          solution: r`D'après la question 1, $A^2 = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}$. Donc
$$ A^4 = (A^2)^2 = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}\begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 0\times 0 + (-2)\times 2 & 0\times(-2) + (-2)\times 0 \\ 2\times 0 + 0\times 2 & 2\times(-2) + 0\times 0 \end{pmatrix} = \begin{pmatrix} -4 & 0 \\ 0 & -4 \end{pmatrix} = -4I. $$
On en déduit
$$ A^8 = (A^4)^2 = (-4I)^2 = 16I. $$
Plus généralement, pour tout entier $k \geqslant 0$ (et même pour tout entier relatif $k$ en utilisant $A^{-1}$),
$$ A^{8k} = (A^8)^k = (16I)^k = 16^k I = \begin{pmatrix} 16^k & 0 \\ 0 & 16^k \end{pmatrix}. $$
Le coefficient $(1,1)$ de $A^{8k}$ vaut donc $16^k$. Contrôle pour $k = 0$ : $A^0 = I$ et $16^0 = 1$ ; pour $k = 1$ : $A^8 = 16I$ et $16^1 = 16$. L'expression demandée est $16^k$.`,
          skills: ["Matrices", "Puissances", "Nombres complexes", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est le coefficient $(1,2)$ de la matrice $A^{10}$ ?`,
          answer: { type: "numeric", value: -32, tolerance: 0 },
          points: 1.75,
          solution: r`Remarquons que $10 = 8 + 2$. Comme $A^8 = 16I$ d'après la question 2,
$$ A^{10} = A^8 A^2 = 16I \times A^2 = 16A^2 = 16\begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 0 & -32 \\ 32 & 0 \end{pmatrix}. $$
Le coefficient $(1,2)$ de $A^{10}$ vaut donc $-32$.

On peut aussi raisonner avec les complexes : $A^{10} = M((1+i)^{10})$ et $(1+i)^{10} = (1+i)^8(1+i)^2 = 16 \times 2i = 32i$, donc $A^{10} = M(32i) = \begin{pmatrix} 0 & -32 \\ 32 & 0 \end{pmatrix}$. Le coefficient $(1,2)$ est bien $-32$.`,
          skills: ["Matrices", "Puissances", "Nombres complexes", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tous nombres complexes $z$ et $z'$, $M(z)M(z') = M(zz')$.`,
            r`Pour tout nombre complexe $z$, la matrice $M(z)$ est inversible si et seulement si $z \neq 0$.`,
            r`$A^4 = 4I$.`,
            r`$A^8 = 16I$.`,
            r`Pour tout nombre complexe $z$ non nul, $(M(z))^{-1} = M\left(\dfrac{1}{z}\right)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 1.75,
          solution: r`**Proposition 1 (vraie).** Pour $z = a + ib$ et $z' = a' + ib'$, on a $zz' = (aa' - bb') + i(ab' + ba')$. Le produit matriciel donne
$$ M(z)M(z') = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}\begin{pmatrix} a' & -b' \\ b' & a' \end{pmatrix} = \begin{pmatrix} aa' - bb' & -(ab' + ba') \\ ab' + ba' & aa' - bb' \end{pmatrix} = M(zz'). $$

**Proposition 2 (vraie).** Le déterminant de $M(z)$ vaut
$$ \det M(z) = a \times a - (-b) \times b = a^2 + b^2 = |z|^2. $$
Or $|z|^2 = 0$ si et seulement si $z = 0$. Donc $M(z)$ est inversible si et seulement si $z \neq 0$.

**Proposition 3 (fausse).** D'après la question 2, $A^4 = -4I$ et non $4I$.

**Proposition 4 (vraie).** C'est le résultat établi à la question 2 : $A^8 = (A^4)^2 = (-4I)^2 = 16I$.

**Proposition 5 (vraie).** Si $z \neq 0$, alors $\dfrac{1}{z}$ existe et, d'après la proposition 1,
$$ M(z)M\left(\frac{1}{z}\right) = M\left(z \times \frac{1}{z}\right) = M(1) = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I. $$
De même $M\left(\dfrac{1}{z}\right)M(z) = I$ : donc $(M(z))^{-1} = M\left(\dfrac{1}{z}\right)$.

Les propositions vraies sont les propositions 1, 2, 4 et 5.`,
          skills: ["Matrices", "Nombres complexes", "Inverse", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Une suite couplée symétrique",
      statement: r`On considère la matrice $A = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$ et les suites $(u_n)$ et $(v_n)$ définies par $u_0 = 3$, $v_0 = 1$ et, pour tout entier $n \geqslant 0$,
$$ \begin{cases} u_{n+1} = 2u_n - v_n \\ v_{n+1} = -u_n + 2v_n. \end{cases} $$
On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ et l'on admet que, pour tout entier $n \geqslant 0$,
$$ A^n = \frac{1}{2}\begin{pmatrix} 3^n + 1 & -(3^n - 1) \\ -(3^n - 1) & 3^n + 1 \end{pmatrix}. $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_3$.`,
          answer: { type: "numeric", value: 29, tolerance: 0 },
          points: 1.5,
          solution: r`La relation de récurrence s'écrit $U_{n+1} = A U_n$, donc $U_n = A^n U_0$ pour tout $n \geqslant 0$. D'après la formule admise,
$$ U_3 = A^3 U_0 = \frac{1}{2}\begin{pmatrix} 3^3 + 1 & -(3^3 - 1) \\ -(3^3 - 1) & 3^3 + 1 \end{pmatrix}\begin{pmatrix} 3 \\ 1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 28 & -26 \\ -26 & 28 \end{pmatrix}\begin{pmatrix} 3 \\ 1 \end{pmatrix}. $$
On obtient
$$ u_3 = \frac{1}{2}(28 \times 3 - 26 \times 1) = \frac{1}{2}(84 - 26) = \frac{58}{2} = 29. $$
Contrôle par la récurrence : $u_1 = 2 \times 3 - 1 = 5$ et $v_1 = -3 + 2 \times 1 = -1$ ; puis $u_2 = 2 \times 5 - (-1) = 11$ et $v_2 = -5 + 2 \times (-1) = -7$ ; enfin $u_3 = 2 \times 11 - (-7) = 29$ et $v_3 = -11 + 2 \times (-7) = -25$. On trouve bien $u_3 = 29$.`,
          skills: ["Matrices", "Suites vectorielles", "Calcul numérique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $u_n$ en fonction de $n$ pour tout entier $n \geqslant 0$.`,
          answer: { type: "expression", expected: "3^n+2", variable: "n" },
          points: 2,
          solution: r`Comme $U_n = A^n U_0$ et $U_0 = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$, la première ligne de $U_n$ donne
$$ u_n = \frac{1}{2}\left((3^n + 1) \times 3 - (3^n - 1) \times 1\right) = \frac{1}{2}\left(3 \times 3^n + 3 - 3^n + 1\right) = \frac{1}{2}(2 \times 3^n + 4) = 3^n + 2. $$
De même, la seconde ligne donne
$$ v_n = \frac{1}{2}\left(-(3^n - 1) \times 3 + (3^n + 1) \times 1\right) = \frac{1}{2}\left(-3 \times 3^n + 3 + 3^n + 1\right) = \frac{1}{2}(-2 \times 3^n + 4) = 2 - 3^n. $$
Vérifions les premiers termes : $u_0 = 3^0 + 2 = 3$, $u_1 = 3 + 2 = 5$, $u_2 = 9 + 2 = 11$, $u_3 = 27 + 2 = 29$ ; et $v_0 = 1$, $v_1 = -1$, $v_2 = -7$, $v_3 = -25$. Tout est cohérent avec les relations de récurrence. L'expression demandée est $u_n = 3^n + 2$.`,
          skills: ["Matrices", "Suites vectorielles", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la somme $S = u_0 + u_1 + u_2 + u_3 + u_4$.`,
          answer: { type: "numeric", value: 131, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 2, $u_k = 3^k + 2$ pour tout entier $k \geqslant 0$. Donc
$$ S = \sum_{k=0}^{4} u_k = \sum_{k=0}^{4} (3^k + 2) = \left(\sum_{k=0}^{4} 3^k\right) + 5 \times 2. $$
La somme des termes de la suite géométrique de raison $3$ vaut
$$ \sum_{k=0}^{4} 3^k = \frac{3^5 - 1}{3 - 1} = \frac{243 - 1}{2} = \frac{242}{2} = 121. $$
Ainsi
$$ S = 121 + 10 = 131. $$
On peut vérifier terme à terme : $u_0 = 3$, $u_1 = 5$, $u_2 = 11$, $u_3 = 29$, $u_4 = 3^4 + 2 = 83$, et $3 + 5 + 11 + 29 + 83 = 131$. La somme demandée est $131$.`,
          skills: ["Matrices", "Suites", "Somme géométrique", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $n \geqslant 0$, $u_n + v_n = 4$.`,
            r`Pour tout $n \geqslant 1$, $v_n < 0$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
            r`Pour tout $n \geqslant 0$, $u_n$ est pair.`,
            r`Pour tout $n \geqslant 0$, $v_n = 2 + 3^n$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`D'après la question 2, $u_n = 3^n + 2$ et $v_n = 2 - 3^n$ pour tout $n \geqslant 0$.

**Proposition 1 (vraie).** Pour tout $n \geqslant 0$,
$$ u_n + v_n = (3^n + 2) + (2 - 3^n) = 4. $$
On le vérifie aussi directement sur la récurrence : $U_n$ est tel que $u_n + v_n$ reste constant.

**Proposition 2 (vraie).** Pour tout $n \geqslant 1$, $3^n \geqslant 3 > 2$, donc $v_n = 2 - 3^n \leqslant -1 < 0$.

**Proposition 3 (vraie).** Pour tout $n \geqslant 0$,
$$ u_{n+1} - u_n = (3^{n+1} + 2) - (3^n + 2) = 3^{n+1} - 3^n = 2 \times 3^n > 0. $$
La suite $(u_n)$ est donc strictement croissante.

**Proposition 4 (fausse).** Pour $n = 0$, $u_0 = 3$, qui est impair.

**Proposition 5 (fausse).** On a $v_n = 2 - 3^n$, et non $2 + 3^n$ ; pour $n = 1$, $v_1 = -1 \neq 5$.

Les propositions vraies sont les propositions 1, 2 et 3.`,
          skills: ["Matrices", "Suites", "Monotonie", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Puissances d'une matrice et divisibilité par 7",
      statement: r`On considère la matrice
$$ A = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}, \qquad I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
Pour tout entier $n \geqslant 1$, on note $c_n$ le coefficient $(1,2)$ de la matrice $A^n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $c_{10}$.`,
          answer: { type: "numeric", value: 1023, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les premières puissances de $A$ :
$$ A^1 = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}, \qquad A^2 = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 4 & 3 \\ 0 & 1 \end{pmatrix}. $$
Pour $n = 2$, on a bien $2^2 = 4$ et $2^2 - 1 = 3$. On conjecture que, pour tout $n \geqslant 1$,
$$ A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}. $$
Démontrons cette formule par récurrence. Pour $n = 1$, $2^1 - 1 = 1$ et la formule donne $A$. Si $A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$, alors
$$ A^{n+1} = A^n A = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 2^n + 2^n - 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 2^{n+1} - 1 \\ 0 & 1 \end{pmatrix}. $$
La formule est donc vraie pour tout $n \geqslant 1$. Ainsi $c_n = 2^n - 1$, et pour $n = 10$,
$$ c_{10} = 2^{10} - 1 = 1024 - 1 = 1023. $$`,
          skills: ["Matrices", "Puissances", "Récurrence", "Calcul numérique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout entier $n \geqslant 1$, exprimer $c_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2^n-1", variable: "n" },
          points: 2,
          solution: r`On peut aussi écrire $A = I + B$ avec
$$ B = A - I = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}. $$
Cette matrice vérifie $B^2 = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = B$ : elle est idempotente. Comme $I$ commute avec $B$, la formule du binôme donne, pour tout $n \geqslant 1$,
$$ A^n = (I + B)^n = I + \left(\sum_{k=1}^{n} \binom{n}{k}\right) B = I + (2^n - 1)B, $$
car $\sum_{k=1}^{n}\binom{n}{k} = 2^n - 1$. En remplaçant $B$ par sa valeur,
$$ A^n = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + (2^n - 1)\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}. $$
Le coefficient $(1,2)$ de $A^n$ est donc $c_n = 2^n - 1$. Contrôles : $c_1 = 1$, $c_2 = 3$, $c_3 = 7$, et $c_{10} = 1023$. L'expression demandée est $2^n - 1$.`,
          skills: ["Matrices", "Binôme de Newton", "Puissances", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $c_n$ soit divisible par $7$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 2, $c_n = 2^n - 1$. Dire que $7$ divise $c_n$ équivaut à $2^n \equiv 1 \pmod{7}$. Calculons les puissances de $2$ modulo $7$ :
$$ 2^1 \equiv 2, \qquad 2^2 \equiv 4, \qquad 2^3 \equiv 8 \equiv 1 \pmod{7}. $$
On a donc $2^3 \equiv 1 \pmod{7}$, et par suite, pour tout entier $k \geqslant 0$,
$$ 2^{3k} \equiv (2^3)^k \equiv 1 \pmod{7}. $$
De plus $2^3 \equiv 1 \pmod{7}$ entraîne, en multipliant par $2^r$ pour $r \in \{1, 2\}$,
$$ 2^{3k+1} \equiv 2 \pmod{7} \qquad \text{et} \qquad 2^{3k+2} \equiv 4 \pmod{7}. $$
Ainsi $2^n \equiv 1 \pmod{7}$ si et seulement si $n$ est un multiple de $3$. Le plus petit entier $n \geqslant 1$ convenable est donc $n = 3$. Vérification directe : $c_1 = 1$, $c_2 = 3$, $c_3 = 7$, et $7$ divise bien $c_3$.`,
          skills: ["Matrices", "Puissances", "Congruences", "Arithmétique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$A$ est inversible et $A^{-1} = \begin{pmatrix} 1/2 & -1/2 \\ 0 & 1 \end{pmatrix}$.`,
            r`$A^{-1} = \begin{pmatrix} 1/2 & 1/2 \\ 0 & 1 \end{pmatrix}$.`,
            r`Pour tout entier $n \geqslant 0$, les coefficients de $A^n$ sont des entiers.`,
            r`Pour tout entier $n \geqslant 1$, $\det(A^n) = 2^n$.`,
            r`Pour tout entier $n \geqslant 1$, $A^n = 2^n I$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.25,
          solution: r`**Proposition 1 (vraie).** On a $\det(A) = 2 \times 1 - 1 \times 0 = 2 \neq 0$, donc $A$ est inversible. Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$,
$$ A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1/2 & -1/2 \\ 0 & 1 \end{pmatrix}. $$
Vérification : $A A^{-1} = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1/2 & -1/2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -1+1 \\ 0 & 1 \end{pmatrix} = I$.

**Proposition 2 (fausse).** Le coefficient $(1,2)$ de $A^{-1}$ vaut $-1/2$ et non $1/2$ ; de plus $A \begin{pmatrix} 1/2 & 1/2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \neq I$.

**Proposition 3 (vraie).** Pour $n = 0$, $A^0 = I$ est à coefficients entiers. Pour $n \geqslant 1$, $A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$ d'après la question 2 : tous les coefficients sont des entiers (car $2^n \geqslant 2$ pour $n \geqslant 1$).

**Proposition 4 (vraie).** Par multiplicativité du déterminant, $\det(A^n) = (\det A)^n = 2^n$.

**Proposition 5 (fausse).** Pour $n = 1$, $A = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} \neq \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2I$ ; de façon générale, le coefficient $(1,2)$ de $A^n$ vaut $2^n - 1 \neq 0$.

Les propositions vraies sont les propositions 1, 3 et 4.`,
          skills: ["Matrices", "Inverse", "Déterminant", "Analyse de propositions"],
        },
      ],
    },
  ],
};

export default exam;
