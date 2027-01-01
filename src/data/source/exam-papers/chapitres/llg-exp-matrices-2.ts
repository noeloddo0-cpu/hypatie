import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Matrices et suites n°2.
 * Trois exercices : puissances d'une matrice via le binôme de Newton, système
 * linéaire avec paramètre et déterminant, suite couplée et seuil.
 */
const exam: Exam = {
  id: "llg-exp-matrices-2",
  levelId: "expertes",
  chapterId: "exp-matrices",
  title: "Devoir type LLG / Henry-IV — Matrices et suites (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : puissances d'une matrice via le binôme de Newton, système linéaire avec paramètre et matrice non inversible, suite couplée régie par une matrice et recherche d'un seuil. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Matrices", "Binôme de Newton", "Systèmes linéaires", "Suites"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Une matrice de la forme 2I + N",
      statement: r`On considère les matrices
$$ A = \begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}, \qquad I = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad N = A - 2I. $$
Pour tout entier $n \geqslant 1$, on note $A^n$ la puissance $n$-ième de $A$ et $a_{i,j}^{(n)}$ le coefficient situé sur la ligne $i$ et la colonne $j$ de $A^n$. On rappelle que le déterminant est multiplicatif : $\det(MN) = \det(M)\det(N)$ pour toutes matrices carrées $M$ et $N$ de même taille.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la matrice $A^2$. Quel est son coefficient $(1,2)$ ?`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`On applique la formule du produit de deux matrices $2 \times 2$ : le coefficient $(i,j)$ de $A^2$ est la somme des produits de la ligne $i$ de $A$ par la colonne $j$ de $A$. Ainsi
$$ A^2 = \begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 2\times 2 + 3\times 0 & 2\times 3 + 3\times 2 \\ 0\times 2 + 2\times 0 & 0\times 3 + 2\times 2 \end{pmatrix} = \begin{pmatrix} 4 & 12 \\ 0 & 4 \end{pmatrix}. $$
Le coefficient $(1,2)$ de $A^2$ vaut donc $12$. On peut vérifier ce résultat en utilisant $A = 2I + N$ : en effet $N = \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$, donc $N^2 = 0$, et
$$ A^2 = (2I + N)^2 = 4I + 4N + N^2 = 4I + 4N = \begin{pmatrix} 4 & 12 \\ 0 & 4 \end{pmatrix}. $$`,
          skills: ["Matrices", "Produit matriciel", "Binôme de Newton"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $N^2 = 0$, puis exprimer le coefficient $(1,2)$ de $A^n$ en fonction de $n$ pour tout entier $n \geqslant 1$.`,
          answer: { type: "expression", expected: "3*n*2^(n-1)", variable: "n" },
          points: 2,
          solution: r`On a
$$ N = A - 2I = \begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix} - \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}. $$
Le produit $N^2$ donne :
$$ N^2 = \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0\times 0 + 3\times 0 & 0\times 3 + 3\times 0 \\ 0\times 0 + 0\times 0 & 0\times 3 + 0\times 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}. $$
La matrice $N$ est donc nilpotente d'indice $2$. Comme la matrice $2I$ commute avec $N$, on peut appliquer la formule du binôme de Newton :
$$ A^n = (2I + N)^n = \sum_{k=0}^{n} \binom{n}{k} (2I)^{n-k} N^k. $$
Or $N^0 = I$, $N^1 = N$ et $N^k = 0$ pour $k \geqslant 2$, puisque $N^2 = 0$. Seuls les termes $k = 0$ et $k = 1$ subsistent :
$$ A^n = \binom{n}{0} 2^n I + \binom{n}{1} 2^{n-1} N = 2^n I + n\,2^{n-1} N = \begin{pmatrix} 2^n & 3n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}. $$
Le coefficient $(1,2)$ de $A^n$ est donc $3n\,2^{n-1}$. Contrôle pour $n = 1$ : $3\times 1 \times 1 = 3$ ; pour $n = 2$ : $3 \times 2 \times 2 = 12$. L'expression attendue est $3n\,2^{n-1}$.`,
          skills: ["Matrices", "Nilpotence", "Binôme de Newton", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le déterminant de la matrice $A^{10}$.`,
          answer: { type: "numeric", value: 1048576, tolerance: 0 },
          points: 1.5,
          solution: r`La matrice $A$ est triangulaire supérieure : son déterminant est le produit de ses coefficients diagonaux,
$$ \det(A) = 2 \times 2 - 3 \times 0 = 4. $$
Par multiplicativité du déterminant, pour tout entier $n \geqslant 1$,
$$ \det(A^n) = \det(\underbrace{A \times A \times \cdots \times A}_{n \text{ facteurs}}) = (\det A)^n = 4^n. $$
On peut aussi retrouver ce résultat avec la forme triangulaire de $A^n$ : $A^n = \begin{pmatrix} 2^n & 3n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}$, donc $\det(A^n) = 2^n \times 2^n = 4^n$. Pour $n = 10$,
$$ \det(A^{10}) = 4^{10} = (2^2)^{10} = 2^{20} = 1\,048\,576. $$
En effet $2^{10} = 1024$, donc $2^{20} = 1024^2 = 1\,048\,576$. Le déterminant demandé est $1\,048\,576$.`,
          skills: ["Matrices", "Déterminant", "Puissances", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$A$ est inversible et $\det(A) = 4$.`,
            r`$A^{-1} = \begin{pmatrix} 1/2 & -3/4 \\ 0 & 1/2 \end{pmatrix}$.`,
            r`Pour tout $n \geqslant 1$, $(A^n)^{-1} = \begin{pmatrix} 2^{-n} & -3n\,2^{-n-1} \\ 0 & 2^{-n} \end{pmatrix}$.`,
            r`Pour tout $n \geqslant 1$, la matrice $A^n$ est diagonale.`,
            r`Pour tout $n \geqslant 1$, $\det(A^n) = 2^n$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`**Proposition 1 (vraie).** On a $\det(A) = 2 \times 2 - 3 \times 0 = 4 \neq 0$, donc $A$ est inversible et $\det(A) = 4$.

**Proposition 2 (vraie).** Pour une matrice $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ de déterminant $ad - bc \neq 0$, l'inverse est $\dfrac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Ici,
$$ A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -3 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1/2 & -3/4 \\ 0 & 1/2 \end{pmatrix}. $$
Vérification : $A A^{-1} = \begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1/2 & -3/4 \\ 0 & 1/2 \end{pmatrix} = \begin{pmatrix} 1 & -3/2+3/2 \\ 0 & 1 \end{pmatrix} = I$.

**Proposition 3 (vraie).** D'après la question 2, $A^n = \begin{pmatrix} 2^n & 3n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}$, de déterminant $4^n \neq 0$. Son inverse est
$$ (A^n)^{-1} = \frac{1}{4^n}\begin{pmatrix} 2^n & -3n\,2^{n-1} \\ 0 & 2^n \end{pmatrix} = \begin{pmatrix} 2^{-n} & -3n\,2^{n-1-2n} \\ 0 & 2^{-n} \end{pmatrix} = \begin{pmatrix} 2^{-n} & -3n\,2^{-n-1} \\ 0 & 2^{-n} \end{pmatrix}. $$
On peut aussi écrire $(A^n)^{-1} = (A^{-1})^n$ et vérifier la formule par récurrence.

**Proposition 4 (fausse).** Pour $n = 1$, le coefficient $(1,2)$ de $A^1$ vaut $3 \neq 0$ : $A$ n'est pas diagonale.

**Proposition 5 (fausse).** On a $\det(A^n) = (\det A)^n = 4^n = 2^{2n}$, et non $2^n$ ; pour $n = 1$, $4 \neq 2$.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Matrices", "Inverse", "Déterminant", "Analyse de propositions"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un système avec paramètre",
      statement: r`Pour tout réel $m$, on considère la matrice
$$ A_m = \begin{pmatrix} 1 & m \\ m - 1 & 2 \end{pmatrix} $$
et le système linéaire
$$ (S_m) : \quad \begin{cases} x + m y = m \\ (m - 1)x + 2y = 1, \end{cases} $$
d'inconnues réelles $x$ et $y$. On rappelle que $(S_m)$ admet une unique solution si et seulement si $\det(A_m) \neq 0$, et que cette solution est alors $X = A_m^{-1}B$ avec $B = \begin{pmatrix} m \\ 1 \end{pmatrix}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le déterminant de la matrice $A_m$ et l'exprimer en fonction de $m$.`,
          answer: { type: "expression", expected: "2+m-m^2", variable: "m" },
          points: 2,
          solution: r`Pour une matrice $2 \times 2$ de la forme $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, le déterminant vaut $ad - bc$. Ici $a = 1$, $b = m$, $c = m - 1$ et $d = 2$, donc
$$ \det(A_m) = 1 \times 2 - m \times (m - 1) = 2 - m(m - 1) = 2 - m^2 + m. $$
Ainsi
$$ \det(A_m) = -m^2 + m + 2 = 2 + m - m^2. $$
Pour étudier son signe, on cherche les racines du trinôme $-m^2 + m + 2$ : le discriminant vaut $\Delta = 1^2 - 4 \times (-1) \times 2 = 1 + 8 = 9$, d'où les racines
$$ m_1 = \frac{-1 - 3}{-2} = 2, \qquad m_2 = \frac{-1 + 3}{-2} = -1. $$
On factorise donc
$$ \det(A_m) = -(m - 2)(m + 1) = (2 - m)(m + 1). $$
On vérifie par exemple pour $m = 0$ : $\det(A_0) = 1 \times 2 - 0 \times (-1) = 2$ et la formule donne $2 + 0 - 0 = 2$. L'expression demandée est $2 + m - m^2$.`,
          skills: ["Matrices", "Déterminant", "Second degré", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour quelles valeurs de $m$ la matrice $A_m$ n'est-elle pas inversible ?`,
          options: [
            r`$m = -1$ ou $m = 2$`,
            r`$m = 1$ ou $m = -2$`,
            r`$m = 2$ seulement`,
            r`$m = -1$ seulement`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`D'après la question 1, $\det(A_m) = -(m - 2)(m + 1)$. Une matrice carrée est inversible si et seulement si son déterminant est non nul. Ainsi $A_m$ n'est pas inversible si et seulement si
$$ -(m - 2)(m + 1) = 0, \qquad \text{c'est-à-dire} \qquad m = 2 \quad \text{ou} \quad m = -1. $$
Vérifions directement ces deux cas. Pour $m = 2$,
$$ A_2 = \begin{pmatrix} 1 & 2 \\ 1 & 2 \end{pmatrix}, $$
dont les deux lignes sont identiques : $\det(A_2) = 1 \times 2 - 2 \times 1 = 0$. Pour $m = -1$,
$$ A_{-1} = \begin{pmatrix} 1 & -1 \\ -2 & 2 \end{pmatrix}, $$
dont la deuxième ligne est $-2$ fois la première : $\det(A_{-1}) = 1 \times 2 - (-1) \times (-2) = 2 - 2 = 0$. Pour toute autre valeur de $m$, le produit $(m-2)(m+1)$ est non nul, donc $A_m$ est inversible. La bonne réponse est $m = -1$ ou $m = 2$.`,
          skills: ["Matrices", "Déterminant", "Inverse", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour $m = 3$, le système $(S_3)$ admet une unique solution. Déterminer son ordonnée $y$.`,
          answer: { type: "numeric", value: 1.25, tolerance: 0 },
          points: 2,
          solution: r`Pour $m = 3$, la matrice du système est $A_3 = \begin{pmatrix} 1 & 3 \\ 2 & 2 \end{pmatrix}$ et son déterminant vaut, d'après la question 1,
$$ \det(A_3) = -(3 - 2)(3 + 1) = -1 \times 4 = -4 \neq 0. $$
La matrice $A_3$ est donc inversible et le système admet une unique solution. Calculons $A_3^{-1}$ :
$$ A_3^{-1} = \frac{1}{-4}\begin{pmatrix} 2 & -3 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} -1/2 & 3/4 \\ 1/2 & -1/4 \end{pmatrix}. $$
Le second membre est $B = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$, donc
$$ X = A_3^{-1}B = \begin{pmatrix} -1/2 & 3/4 \\ 1/2 & -1/4 \end{pmatrix}\begin{pmatrix} 3 \\ 1 \end{pmatrix} = \begin{pmatrix} -3/2 + 3/4 \\ 3/2 - 1/4 \end{pmatrix} = \begin{pmatrix} -3/4 \\ 5/4 \end{pmatrix}. $$
Ainsi $x = -\dfrac{3}{4}$ et $y = \dfrac{5}{4} = 1{,}25$. Vérification directe dans $(S_3)$ :
$$ x + 3y = -\frac{3}{4} + \frac{15}{4} = \frac{12}{4} = 3, \qquad 2x + 2y = -\frac{6}{4} + \frac{10}{4} = \frac{4}{4} = 1. $$
L'ordonnée cherchée est donc $y = \dfrac{5}{4}$.`,
          skills: ["Matrices", "Inverse", "Systèmes linéaires", "Calcul numérique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Une suite couplée et un seuil",
      statement: r`On considère la matrice $A = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$ et les suites $(u_n)$ et $(v_n)$ définies par $u_0 = 1$, $v_0 = 0$ et, pour tout entier $n \geqslant 0$,
$$ \begin{cases} u_{n+1} = 3u_n - v_n \\ v_{n+1} = u_n + v_n. \end{cases} $$
On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le déterminant de la matrice $A$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`Pour la matrice $A = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$, le déterminant se calcule par la formule $ad - bc$ :
$$ \det(A) = 3 \times 1 - (-1) \times 1 = 3 + 1 = 4. $$
Comme $\det(A) = 4 \neq 0$, la matrice $A$ est inversible. Son inverse est d'ailleurs
$$ A^{-1} = \frac{1}{4}\begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}. $$
On peut vérifier le produit :
$$ A A^{-1} = \frac{1}{4}\begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix} = \frac{1}{4}\begin{pmatrix} 3+1 & 3-3 \\ 1-1 & 1+3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
Le déterminant de $A$ vaut $4$.`,
          skills: ["Matrices", "Déterminant", "Inverse"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Laquelle des formules suivantes donne $A^n$ pour tout entier $n \geqslant 1$ ?`,
          options: [
            r`$A^n = 2^{n-1}\begin{pmatrix} n+2 & -n \\ n & 2-n \end{pmatrix}$`,
            r`$A^n = 2^{n}\begin{pmatrix} n+2 & -n \\ n & 2-n \end{pmatrix}$`,
            r`$A^n = 2^{n-1}\begin{pmatrix} n+2 & n \\ -n & 2-n \end{pmatrix}$`,
            r`$A^n = 2^{n-1}\begin{pmatrix} 2-n & n \\ -n & n+2 \end{pmatrix}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Posons $N = A - 2I$. On a
$$ N = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix} - \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}. $$
Calculons $N^2$ :
$$ N^2 = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 1\times 1 + (-1)\times 1 & 1\times(-1) + (-1)\times(-1) \\ 1\times 1 + (-1)\times 1 & 1\times(-1) + (-1)\times(-1) \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}. $$
Ainsi $A = 2I + N$ avec $N^2 = 0$. Les matrices $2I$ et $N$ commutent, donc la formule du binôme de Newton donne, pour tout $n \geqslant 1$,
$$ A^n = (2I + N)^n = (2I)^n + \binom{n}{1}(2I)^{n-1}N + \sum_{k=2}^{n}\binom{n}{k}(2I)^{n-k}N^k = 2^n I + n\,2^{n-1}N, $$
les termes $k \geqslant 2$ étant nuls. Par conséquent,
$$ A^n = 2^{n-1}(2I + nN) = 2^{n-1}\begin{pmatrix} 2 + n & -n \\ n & 2 - n \end{pmatrix}. $$
Contrôle pour $n = 1$ : on retrouve $\begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix} = A$. Pour $n = 2$ : $A^2 = 2\begin{pmatrix} 4 & -2 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 8 & -4 \\ 4 & 0 \end{pmatrix}$. La seule formule correcte est la première.`,
          skills: ["Matrices", "Nilpotence", "Binôme de Newton", "Puissances"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 0$, $U_{n+1} = A U_n$, puis calculer $u_4$.`,
          answer: { type: "numeric", value: 48, tolerance: 0 },
          points: 1.25,
          solution: r`Les relations de récurrence s'écrivent
$$ \begin{pmatrix} u_{n+1} \\ v_{n+1} \end{pmatrix} = \begin{pmatrix} 3u_n - v_n \\ u_n + v_n \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} u_n \\ v_n \end{pmatrix}, $$
soit $U_{n+1} = A U_n$ pour tout $n \geqslant 0$. On en déduit par récurrence que $U_n = A^n U_0$ pour tout $n \geqslant 0$ : c'est vrai pour $n = 0$ car $A^0 = I$, et si $U_n = A^n U_0$, alors $U_{n+1} = A U_n = A^{n+1}U_0$.

D'après la question 2, pour $n \geqslant 1$,
$$ U_n = A^n U_0 = 2^{n-1}\begin{pmatrix} n+2 & -n \\ n & 2-n \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = 2^{n-1}\begin{pmatrix} n+2 \\ n \end{pmatrix}. $$
Ainsi $u_n = (n+2)2^{n-1}$ pour $n \geqslant 1$ ; la formule reste vraie pour $n = 0$ car $(0+2)2^{-1} = 1 = u_0$. Pour $n = 4$,
$$ u_4 = (4 + 2) \times 2^3 = 6 \times 8 = 48. $$
Contrôle par la récurrence : $U_1 = (3\,;\,1)$, $U_2 = (8\,;\,4)$, $U_3 = (20\,;\,12)$, $U_4 = (48\,;\,32)$, donc $u_4 = 48$.`,
          skills: ["Matrices", "Suites vectorielles", "Récurrence", "Calcul numérique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Exprimer $u_n$ en fonction de $n$ pour tout entier $n \geqslant 0$.`,
          answer: { type: "expression", expected: "(n+2)*2^(n-1)", variable: "n" },
          points: 1.75,
          solution: r`D'après les questions 2 et 3, pour tout entier $n \geqslant 0$,
$$ U_n = A^n U_0 = \begin{pmatrix} u_n \\ v_n \end{pmatrix} \qquad \text{avec} \qquad u_n = (n+2)2^{n-1} \quad \text{et} \quad v_n = n\,2^{n-1}. $$
Plus précisément, pour $n = 0$, $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ et la formule donne $u_0 = 2 \times 2^{-1} = 1$, $v_0 = 0 \times 2^{-1} = 0$ ; pour $n \geqslant 1$, la première colonne de $A^n$ donne $u_n = 2^{n-1}(n+2)$ et $v_n = 2^{n-1}n$. Vérifions les premiers termes : $u_1 = 3$, $u_2 = 4 \times 2 = 8$, $u_3 = 5 \times 4 = 20$, $u_4 = 6 \times 8 = 48$, en accord avec la récurrence $u_{n+1} = 3u_n - v_n$ et $v_{n+1} = u_n + v_n$. L'expression demandée est donc $u_n = (n+2)2^{n-1}$.`,
          skills: ["Matrices", "Suites vectorielles", "Expression littérale"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le plus petit entier $n$ tel que $u_n \geqslant 2026$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout $n \geqslant 0$, $u_n = (n+2)2^{n-1} > 0$. Comparons deux termes consécutifs :
$$ \frac{u_{n+1}}{u_n} = \frac{(n+3)2^n}{(n+2)2^{n-1}} = \frac{2(n+3)}{n+2} = 2 + \frac{2}{n+2} > 1. $$
Ainsi la suite $(u_n)$ est strictement croissante : il existe un unique rang à partir duquel $u_n \geqslant 2026$. Calculons les termes autour de ce seuil :
$$ u_6 = 8 \times 2^5 = 256, \qquad u_7 = 9 \times 2^6 = 576, \qquad u_8 = 10 \times 2^7 = 1280, \qquad u_9 = 11 \times 2^8 = 2816. $$
On a $u_8 = 1280 < 2026$ et $u_9 = 2816 \geqslant 2026$. Par stricte croissance, tous les termes de rang inférieur ou égal à $8$ sont strictement inférieurs à $2026$, et tous ceux de rang supérieur ou égal à $9$ sont supérieurs ou égaux à $2026$. Le plus petit entier cherché est donc $n = 9$.`,
          skills: ["Matrices", "Suites", "Monotonie", "Recherche de seuil"],
        },
      ],
    },
  ],
};

export default exam;
