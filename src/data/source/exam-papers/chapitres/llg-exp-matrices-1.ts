import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Matrices et suites n°1.
 * Trois exercices : nilpotence et puissances d'une matrice 2×2, système linéaire
 * avec paramètre, suites couplées et formule explicite des termes.
 */
const exam: Exam = {
  id: "llg-exp-matrices-1",
  levelId: "expertes",
  chapterId: "exp-matrices",
  title: "Devoir type LLG / Henry-IV — Matrices et suites (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : nilpotence et puissances d'une matrice, système linéaire avec paramètre, suites couplées définies par une matrice. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Matrices", "Puissances", "Systèmes linéaires", "Suites"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Nilpotence et puissances d'une matrice",
      statement: r`On considère les matrices
$$ A = \begin{pmatrix} 3 & -4 \\ 1 & -1 \end{pmatrix}, \qquad I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
Pour tout entier $n \geqslant 1$, on note $A^n$ la puissance $n$-ième de $A$, et l'on pose $N = A - I$. Pour une matrice $M$, on note $m_{i,j}$ le coefficient situé sur la ligne $i$ et la colonne $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Laquelle des égalités suivantes est vraie ?`,
          options: [
            r`$N^2 = 0$`,
            r`$N^2 = N$`,
            r`$N^2 = -2N$`,
            r`$N^2 = 2I$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Par définition, $N = A - I$, donc
$$ N = \begin{pmatrix} 3 & -4 \\ 1 & -1 \end{pmatrix} - \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}. $$
Calculons le produit $N \times N$ ligne par colonne :
$$ N^2 = \begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix} = \begin{pmatrix} 2\times 2 + (-4)\times 1 & 2\times(-4) + (-4)\times(-2) \\ 1\times 2 + (-2)\times 1 & 1\times(-4) + (-2)\times(-2) \end{pmatrix}. $$
Or $2\times 2 - 4 = 0$, $-8 + 8 = 0$, $2 - 2 = 0$ et $-4 + 4 = 0$. Ainsi
$$ N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = 0. $$
On dit que $N$ est **nilpotente d'indice $2$**. On vérifie immédiatement que $N^2 \neq N$ (car $N \neq 0$), $N^2 \neq -2N$ et $N^2 \neq 2I$. Seule la première égalité est donc vraie.`,
          skills: ["Matrices", "Nilpotence", "Produit matriciel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 1$, $A^n = I + nN$. Exprimer le coefficient $(1,2)$ de $A^n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "-4*n", variable: "n" },
          points: 2,
          solution: r`On a $A = I + N$ et $N^2 = 0$. La matrice identité $I$ commute avec toute matrice, en particulier avec $N$ : on peut donc appliquer la formule du binôme de Newton. Pour tout entier $n \geqslant 1$,
$$ A^n = (I + N)^n = \sum_{k=0}^{n} \binom{n}{k} I^{n-k} N^k. $$
Or $N^0 = I$, $N^1 = N$ et $N^k = 0$ pour tout $k \geqslant 2$ puisque $N^2 = 0$. Seuls les termes $k = 0$ et $k = 1$ subsistent :
$$ A^n = \binom{n}{0}\,I + \binom{n}{1}\,N = I + nN. $$
On peut aussi le démontrer par récurrence : au rang $1$, $A^1 = I + N$ ; si $A^n = I + nN$, alors
$$ A^{n+1} = A^n A = (I + nN)(I + N) = I + N + nN + nN^2 = I + (n+1)N. $$
Ainsi, pour tout $n \geqslant 1$,
$$ A^n = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + n\begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix} = \begin{pmatrix} 1 + 2n & -4n \\ n & 1 - 2n \end{pmatrix}. $$
Le coefficient $(1,2)$ de $A^n$ vaut donc $-4n$. Contrôle pour $n = 1$ : $-4$ est bien le coefficient $(1,2)$ de $A$. L'expression demandée est $-4n$.`,
          skills: ["Matrices", "Binôme de Newton", "Puissances", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est le coefficient $(1,1)$ de la matrice $A^{2026}$ ?`,
          answer: { type: "numeric", value: 4053, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question précédente, pour tout entier $n \geqslant 1$,
$$ A^n = \begin{pmatrix} 1 + 2n & -4n \\ n & 1 - 2n \end{pmatrix}. $$
Le coefficient $(1,1)$ de $A^n$ est donc $1 + 2n$. Pour $n = 2026$, on obtient
$$ (A^{2026})_{1,1} = 1 + 2 \times 2026 = 1 + 4052 = 4053. $$
On peut vérifier la cohérence de la formule sur les premières puissances : $A^2 = I + 2N = \begin{pmatrix} 5 & -8 \\ 2 & -3 \end{pmatrix}$, dont le coefficient $(1,1)$ vaut $5 = 1 + 2\times 2$. Le coefficient $(1,1)$ de $A^{2026}$ vaut donc exactement $4053$.`,
          skills: ["Matrices", "Puissances", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Justifier que la matrice $A$ est inversible et déterminer $A^{-1}$. Quel est le coefficient $(1,2)$ de $A^{-1}$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`On calcule d'abord le déterminant de $A$ :
$$ \det(A) = 3 \times (-1) - (-4) \times 1 = -3 + 4 = 1. $$
Comme $\det(A) = 1 \neq 0$, la matrice $A$ est inversible. Pour une matrice $2\times 2$ de la forme $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ de déterminant $ad - bc$, l'inverse vaut $\dfrac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Ici,
$$ A^{-1} = \frac{1}{1}\begin{pmatrix} -1 & 4 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} -1 & 4 \\ -1 & 3 \end{pmatrix}. $$
Une autre méthode consiste à utiliser $A^2 = I + 2N = I + 2(A - I) = 2A - I$. On en déduit $A^2 - 2A = -I$, soit $A(2I - A) = I$ : ainsi $A^{-1} = 2I - A = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} - \begin{pmatrix} 3 & -4 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} -1 & 4 \\ -1 & 3 \end{pmatrix}$. Vérification :
$$ A A^{-1} = \begin{pmatrix} 3 & -4 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} -1 & 4 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} -3+4 & 12-12 \\ -1+1 & 4-3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I. $$
Le coefficient $(1,2)$ de $A^{-1}$ est donc $4$.`,
          skills: ["Matrices", "Déterminant", "Inverse"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un système linéaire avec paramètre",
      statement: r`Pour tout réel $m$, on considère le système linéaire
$$ (S_m) : \quad \begin{cases} x + 2y = 1 \\ 3x + m y = 4 \end{cases} $$
d'inconnues réelles $x$ et $y$, et la matrice $A_m = \begin{pmatrix} 1 & 2 \\ 3 & m \end{pmatrix}$. On rappelle qu'un système de matrice inversible admet une unique solution, donnée par $X = A_m^{-1}B$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour quelle valeur de $m$ le système $(S_m)$ n'admet-il pas une unique solution ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.75,
          solution: r`Le système $(S_m)$ s'écrit sous forme matricielle $A_m X = B$, avec
$$ A_m = \begin{pmatrix} 1 & 2 \\ 3 & m \end{pmatrix}, \qquad X = \begin{pmatrix} x \\ y \end{pmatrix}, \qquad B = \begin{pmatrix} 1 \\ 4 \end{pmatrix}. $$
Le déterminant de $A_m$ vaut
$$ \det(A_m) = 1 \times m - 2 \times 3 = m - 6. $$
D'après le cours, si $\det(A_m) \neq 0$, c'est-à-dire si $m \neq 6$, alors $A_m$ est inversible et le système admet une unique solution $X = A_m^{-1}B$. Si $m = 6$, le déterminant est nul et $A_m$ n'est pas inversible : le système n'a donc pas une unique solution. Vérifions-le directement pour $m = 6$ :
$$ (S_6) : \quad \begin{cases} x + 2y = 1 \\ 3x + 6y = 4. \end{cases} $$
En multipliant la première équation par $3$, on obtient $3x + 6y = 3$, ce qui contredit la seconde équation ($3x + 6y = 4$). Le système $(S_6)$ n'admet donc aucune solution. La valeur cherchée est $m = 6$.`,
          skills: ["Matrices", "Déterminant", "Systèmes linéaires", "Paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour $m \neq 6$, exprimer l'unique solution $x$ du système $(S_m)$ en fonction de $m$.`,
          answer: { type: "expression", expected: "(m-8)/(m-6)", variable: "m" },
          points: 2.25,
          solution: r`Pour $m \neq 6$, la matrice $A_m = \begin{pmatrix} 1 & 2 \\ 3 & m \end{pmatrix}$ a pour déterminant $m - 6 \neq 0$, donc elle est inversible. D'après la formule de l'inverse d'une matrice $2 \times 2$,
$$ A_m^{-1} = \frac{1}{m - 6}\begin{pmatrix} m & -2 \\ -3 & 1 \end{pmatrix}. $$
L'unique solution du système est $X = A_m^{-1}B$, avec $B = \begin{pmatrix} 1 \\ 4 \end{pmatrix}$ :
$$ X = \frac{1}{m - 6}\begin{pmatrix} m & -2 \\ -3 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 4 \end{pmatrix} = \frac{1}{m - 6}\begin{pmatrix} m \times 1 + (-2)\times 4 \\ (-3)\times 1 + 1 \times 4 \end{pmatrix} = \frac{1}{m - 6}\begin{pmatrix} m - 8 \\ 1 \end{pmatrix}. $$
Ainsi
$$ x = \frac{m - 8}{m - 6} \qquad \text{et} \qquad y = \frac{1}{m - 6}. $$
On peut le vérifier par combinaison : en multipliant la première équation par $3$ et en retranchant la seconde, on obtient $(6 - m)y = -1$, donc $y = \dfrac{1}{m - 6}$, puis $x = 1 - 2y = \dfrac{m - 6 - 2}{m - 6} = \dfrac{m - 8}{m - 6}$. L'expression demandée est donc $\dfrac{m-8}{m-6}$.`,
          skills: ["Matrices", "Inverse", "Systèmes linéaires", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour $m = 6$, le système $(S_6)$ n'admet aucune solution.`,
            r`Pour $m = 6$, le système $(S_6)$ admet une infinité de solutions.`,
            r`Pour $m = 0$, l'unique solution de $(S_0)$ est $x = \dfrac{4}{3}$ et $y = -\dfrac{1}{6}$.`,
            r`Pour tout réel $m$, la matrice $A_m$ est inversible.`,
            r`Pour $m = 8$, l'unique solution de $(S_8)$ est $x = 0$ et $y = \dfrac{1}{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Reprenons l'étude menée aux questions 1 et 2 : $\det(A_m) = m - 6$, et pour $m \neq 6$,
$$ x = \frac{m - 8}{m - 6}, \qquad y = \frac{1}{m - 6}. $$

**Proposition 1 (vraie).** Pour $m = 6$, le système s'écrit $x + 2y = 1$ et $3x + 6y = 4$. La première équation donne $3x + 6y = 3$, ce qui est incompatible avec $3x + 6y = 4$. Il n'y a donc aucune solution.

**Proposition 2 (fausse).** Pour $m = 6$, les deux droites d'équations $x + 2y = 1$ et $x + 2y = \dfrac{4}{3}$ sont strictement parallèles : le système n'a aucune solution, et non une infinité.

**Proposition 3 (vraie).** Pour $m = 0 \neq 6$, la formule donne
$$ x = \frac{0 - 8}{0 - 6} = \frac{4}{3}, \qquad y = \frac{1}{0 - 6} = -\frac{1}{6}. $$
Vérification : $x + 2y = \dfrac{4}{3} - \dfrac{1}{3} = 1$ et $3x + 0\times y = 4$.

**Proposition 4 (fausse).** Pour $m = 6$, $\det(A_6) = 0$, donc $A_6$ n'est pas inversible.

**Proposition 5 (vraie).** Pour $m = 8 \neq 6$,
$$ x = \frac{8 - 8}{8 - 6} = 0, \qquad y = \frac{1}{8 - 6} = \frac{1}{2}. $$
Vérification : $0 + 2 \times \dfrac{1}{2} = 1$ et $3 \times 0 + 8 \times \dfrac{1}{2} = 4$.

Les propositions vraies sont donc les propositions 1, 3 et 5.`,
          skills: ["Matrices", "Systèmes linéaires", "Déterminant", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Deux suites couplées",
      statement: r`On considère la matrice $A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}$ et les suites $(u_n)$ et $(v_n)$ définies par $u_0 = 1$, $v_0 = 0$ et, pour tout entier $n \geqslant 0$,
$$ \begin{cases} u_{n+1} = 4u_n + 2v_n \\ v_{n+1} = u_n + 3v_n. \end{cases} $$
On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. On admet que, pour tout entier $n \geqslant 0$,
$$ A^n = \dfrac{1}{3}\begin{pmatrix} 2\times 5^n + 2^n & 2\times 5^n - 2^{n+1} \\ 5^n - 2^n & 5^n + 2^{n+1} \end{pmatrix}. $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 0$, $U_n = A^n U_0$. En déduire la valeur exacte de $u_3$.`,
          answer: { type: "numeric", value: 86, tolerance: 0 },
          points: 2.25,
          solution: r`Les relations de récurrence s'écrivent, pour tout $n \geqslant 0$,
$$ \begin{pmatrix} u_{n+1} \\ v_{n+1} \end{pmatrix} = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} u_n \\ v_n \end{pmatrix}, \qquad \text{soit} \qquad U_{n+1} = A U_n. $$
Montrons par récurrence que $U_n = A^n U_0$ pour tout $n \geqslant 0$. Pour $n = 0$, $A^0 U_0 = I_2 U_0 = U_0$ : la propriété est vraie. Si $U_n = A^n U_0$ pour un certain $n$, alors
$$ U_{n+1} = A U_n = A(A^n U_0) = (A \times A^n) U_0 = A^{n+1} U_0, $$
par associativité du produit matriciel. La propriété est donc vraie pour tout $n \geqslant 0$.

D'après la formule admise, pour $n = 3$,
$$ A^3 = \frac{1}{3}\begin{pmatrix} 2\times 125 + 8 & 2\times 125 - 16 \\ 125 - 8 & 125 + 16 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 258 & 234 \\ 117 & 141 \end{pmatrix} = \begin{pmatrix} 86 & 78 \\ 39 & 47 \end{pmatrix}. $$
Par suite,
$$ U_3 = A^3 U_0 = \begin{pmatrix} 86 & 78 \\ 39 & 47 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 86 \\ 39 \end{pmatrix}, $$
donc $u_3 = 86$ et $v_3 = 39$. Contrôle par la récurrence : $U_1 = (4\,;\,1)$, $U_2 = (18\,;\,7)$, $U_3 = (86\,;\,39)$. La valeur exacte de $u_3$ est $86$.`,
          skills: ["Matrices", "Suites vectorielles", "Récurrence"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(2*5^n+2^n)/3", variable: "n" },
          points: 2.25,
          solution: r`D'après la question 1, pour tout entier $n \geqslant 0$, $U_n = A^n U_0$. La première colonne de $A^n$ donne donc directement $u_n$ et $v_n$ :
$$ U_n = \frac{1}{3}\begin{pmatrix} 2\times 5^n + 2^n & 2\times 5^n - 2^{n+1} \\ 5^n - 2^n & 5^n + 2^{n+1} \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 2\times 5^n + 2^n \\ 5^n - 2^n \end{pmatrix}. $$
Ainsi, pour tout $n \geqslant 0$,
$$ u_n = \frac{2\times 5^n + 2^n}{3} \qquad \text{et} \qquad v_n = \frac{5^n - 2^n}{3}. $$
Contrôles : pour $n = 0$, $u_0 = \dfrac{2 + 1}{3} = 1$ et $v_0 = \dfrac{1 - 1}{3} = 0$ ; pour $n = 1$, $u_1 = \dfrac{10 + 2}{3} = 4$ et $v_1 = \dfrac{5 - 2}{3} = 1$, ce qui est conforme aux relations $u_1 = 4u_0 + 2v_0 = 4$ et $v_1 = u_0 + 3v_0 = 1$. L'expression demandée est $\dfrac{2\times 5^n + 2^n}{3}$.`,
          skills: ["Matrices", "Suites vectorielles", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $n \geqslant 0$, $u_n = 2v_n + 2^n$.`,
            r`Pour tout $n \geqslant 0$, $u_n + v_n = 5^n$.`,
            r`Pour tout $n \geqslant 0$, $v_n$ est un entier naturel.`,
            r`Pour tout $n \geqslant 1$, $u_n$ est impair.`,
            r`Pour tout $n \geqslant 0$, $u_n = 2v_n - 2^n$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.5,
          solution: r`D'après la question 2, $u_n = \dfrac{2\times 5^n + 2^n}{3}$ et $v_n = \dfrac{5^n - 2^n}{3}$ pour tout $n \geqslant 0$.

**Proposition 1 (vraie).** Calculons $2v_n + 2^n$ :
$$ 2v_n + 2^n = \frac{2\times 5^n - 2\times 2^n}{3} + \frac{3\times 2^n}{3} = \frac{2\times 5^n + 2^n}{3} = u_n. $$

**Proposition 2 (vraie).** Additionnons :
$$ u_n + v_n = \frac{2\times 5^n + 2^n + 5^n - 2^n}{3} = \frac{3\times 5^n}{3} = 5^n. $$

**Proposition 3 (vraie).** Prouvons-le par récurrence sur $n$. Pour $n = 0$, $v_0 = 0 \in \mathbb{N}$ et $u_0 = 1 \in \mathbb{N}$. Si $u_n$ et $v_n$ sont des entiers naturels, alors $u_{n+1} = 4u_n + 2v_n$ et $v_{n+1} = u_n + 3v_n$ sont aussi des entiers naturels. Donc $v_n \in \mathbb{N}$ pour tout $n \geqslant 0$. On peut aussi utiliser la congruence $5 \equiv 2 \pmod{3}$, qui donne $5^n \equiv 2^n \pmod{3}$, donc $3$ divise $5^n - 2^n$ : $v_n$ est un entier. De plus $v_n \geqslant 0$ car $5^n \geqslant 2^n$.

**Proposition 4 (fausse).** Pour $n = 1$, $u_1 = 4$, qui est pair. La propriété est donc fausse dès $n = 1$.

**Proposition 5 (fausse).** Pour $n = 0$, $2v_0 - 2^0 = 0 - 1 = -1 \neq 1 = u_0$. Cette égalité contredit la proposition 1.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Matrices", "Suites", "Entiers", "Analyse de propositions"],
        },
      ],
    },
  ],
};

export default exam;
