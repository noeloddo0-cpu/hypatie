import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss n°1.
 * Automatismes (division euclidienne, PGCD, diviseurs, coprimalité),
 * Bézout et équation diophantienne 43x + 29y = 100,
 * problème de divisibilité de n² + 2 par n + 5.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-bezout-1",
  levelId: "expertes",
  chapterId: "exp-arithmetique-bezout",
  title: "Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes de division euclidienne et de PGCD, relation de Bézout et équation diophantienne, problème de divisibilité d'une expression algébrique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Divisibilité",
    "PGCD",
    "Bézout",
    "Équation diophantienne",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : division euclidienne, PGCD et diviseurs",
      statement: r`Cet exercice comporte quatre questions indépendantes. Les réponses sont exactes et brèves justifications à l'appui.

On rappelle que le PGCD de deux entiers naturels non nuls est le plus grand entier naturel qui divise les deux, et que le nombre de diviseurs positifs de l'entier $N = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_r^{\alpha_r}$, où les $p_i$ sont des nombres premiers distincts, vaut $(\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_r + 1)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le reste de la division euclidienne de $2027$ par $17$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1,
          solution: r`On effectue la division euclidienne de $2027$ par $17$. On a $17 \times 100 = 1700$, donc $2027 - 1700 = 327$. Or $17 \times 19 = 323$, donc $327 - 323 = 4$. Ainsi
$$ 2027 = 17 \times 119 + 4. $$
Comme $0 \leqslant 4 < 17$, le reste de la division euclidienne de $2027$ par $17$ est $4$.`,
          skills: ["Division euclidienne", "Reste"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le PGCD de $1071$ et $462$.`,
          answer: { type: "numeric", value: 21, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons l'algorithme d'Euclide :
$$ 1071 = 2 \times 462 + 147, \qquad 462 = 3 \times 147 + 21, \qquad 147 = 7 \times 21 + 0. $$
Le dernier reste non nul est $21$, donc $\operatorname{PGCD}(1071, 462) = 21$. On peut le vérifier par les décompositions en facteurs premiers : $1071 = 3 \times 357 = 3^2 \times 119 = 3^2 \times 7 \times 17$ et $462 = 2 \times 231 = 2 \times 3 \times 7 \times 11$. Les facteurs premiers communs sont $3$ et $7$, donc le PGCD vaut $3 \times 7 = 21$.`,
          skills: ["PGCD", "Algorithme d'Euclide", "Décomposition en facteurs premiers"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le nombre de diviseurs positifs de l'entier $N = 2^5 \times 3^3 \times 7^2 \times 11$.`,
          answer: { type: "numeric", value: 144, tolerance: 0 },
          points: 1.5,
          solution: r`La décomposition de $N$ en produit de facteurs premiers fait intervenir les nombres premiers $2$, $3$, $7$ et $11$, avec les exposants respectifs $5$, $3$, $2$ et $1$. Un diviseur positif de $N$ s'écrit donc $2^a \times 3^b \times 7^c \times 11^d$ avec
$$ 0 \leqslant a \leqslant 5, \qquad 0 \leqslant b \leqslant 3, \qquad 0 \leqslant c \leqslant 2, \qquad 0 \leqslant d \leqslant 1. $$
Il y a $6$ choix pour $a$, $4$ choix pour $b$, $3$ choix pour $c$ et $2$ choix pour $d$, donc le nombre de diviseurs positifs de $N$ vaut
$$ 6 \times 4 \times 3 \times 2 = 144. $$
L'entier $N$ possède bien $144$ diviseurs positifs.`,
          skills: ["Décomposition en facteurs premiers", "Nombre de diviseurs"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les quatre couples suivants, lequel est formé de deux entiers premiers entre eux ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$65$ et $91$`,
            r`$34$ et $51$`,
            r`$45$ et $77$`,
            r`$42$ et $105$`,
          ],
          points: 1.5,
          solution: r`Deux entiers sont premiers entre eux si leur PGCD vaut $1$. Testons chaque couple.

- $65 = 5 \times 13$ et $91 = 7 \times 13$ : les deux nombres sont divisibles par $13$, donc $\operatorname{PGCD}(65, 91) = 13 \neq 1$. Ce couple ne convient pas.
- $34 = 2 \times 17$ et $51 = 3 \times 17$ : les deux nombres sont divisibles par $17$, donc $\operatorname{PGCD}(34, 51) = 17 \neq 1$. Ce couple ne convient pas.
- $45 = 3^2 \times 5$ et $77 = 7 \times 11$ : les nombres premiers intervenant dans les deux décompositions sont distincts, donc $\operatorname{PGCD}(45, 77) = 1$. Ce couple convient.
- $42 = 2 \times 3 \times 7$ et $105 = 3 \times 5 \times 7$ : ils ont pour diviseurs communs $1$, $3$, $7$ et $21$, donc $\operatorname{PGCD}(42, 105) = 21 \neq 1$. Ce couple ne convient pas.

Seul le troisième couple, formé de $45$ et $77$, est constitué de deux entiers premiers entre eux.`,
          skills: ["Nombres premiers entre eux", "PGCD", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Relation de Bézout et équation diophantienne",
      statement: r`On considère l'équation diophantienne
$$ (E) : \qquad 43x + 29y = 100, $$
où $x$ et $y$ sont des entiers relatifs. On rappelle que le théorème de Bézout affirme que deux entiers relatifs non nuls sont premiers entre eux si et seulement s'il existe des entiers $u$ et $v$ tels que $au + bv = 1$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $43$ et $29$ sont premiers entre eux, puis déterminer l'entier $u \in \{1\,;\,2\,;\,\ldots\,;\,28\}$ tel que $43u \equiv 1 \pmod{29}$.`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1.75,
          solution: r`Appliquons l'algorithme d'Euclide à $43$ et $29$ :
$$ 43 = 1 \times 29 + 14, \qquad 29 = 2 \times 14 + 1, \qquad 14 = 14 \times 1 + 0. $$
Le dernier reste non nul est $1$, donc $43$ et $29$ sont premiers entre eux.

Remontons l'algorithme pour obtenir une relation de Bézout :
$$ 1 = 29 - 2 \times 14 = 29 - 2(43 - 29) = 3 \times 29 - 2 \times 43. $$
Ainsi $43 \times (-2) + 29 \times 3 = 1$. En réduisant modulo $29$, on obtient $43 \times (-2) \equiv 1 \pmod{29}$. Or $-2 \equiv 27 \pmod{29}$, donc $43 \times 27 \equiv 1 \pmod{29}$.

Vérification : $43 \times 27 = 1161 = 29 \times 40 + 1$. L'entier cherché est donc $u = 27$. C'est le seul entier de $\{1\,;\,\ldots\,;\,28\}$ qui convient, car une solution de $43u \equiv 1 \pmod{29}$ est unique modulo $29$ (si $43u \equiv 43u' \equiv 1 \pmod{29}$, alors $29$ divise $43(u - u')$ et le lemme de Gauss donne $29 \mid (u - u')$).`,
          skills: ["Bézout", "Algorithme d'Euclide", "Inverse modulaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Justifier que l'équation $(E)$ possède au moins une solution, puis déterminer l'unique solution $(x_0\,;\,y_0)$ de $(E)$ telle que $0 \leqslant x_0 \leqslant 28$. Que vaut la somme $x_0 + y_0$ ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 5, $43 \times (-2) + 29 \times 3 = 1$. En multipliant par $100$ :
$$ 43 \times (-200) + 29 \times 300 = 100, $$
donc le couple $(-200\,;\,300)$ est solution de $(E)$ : l'équation possède au moins une solution.

Soit $(x_0\,;\,y_0)$ une solution de $(E)$ avec $0 \leqslant x_0 \leqslant 28$. En réduisant $43x_0 + 29y_0 = 100$ modulo $29$, on obtient $43x_0 \equiv 100 \pmod{29}$. Or $100 = 3 \times 29 + 13$, donc $100 \equiv 13 \pmod{29}$. D'après la question 5, $27$ est l'inverse de $43$ modulo $29$, donc
$$ x_0 \equiv 27 \times 13 = 351 \pmod{29}. $$
Or $351 = 12 \times 29 + 3$, donc $x_0 \equiv 3 \pmod{29}$. Parmi les entiers $0, 1, \ldots, 28$, un seul est congru à $3$ modulo $29$ : il s'agit de $x_0 = 3$.

On reporte alors dans $(E)$ :
$$ 43 \times 3 + 29y_0 = 100 \iff 129 + 29y_0 = 100 \iff 29y_0 = -29 \iff y_0 = -1. $$
Ainsi $(x_0\,;\,y_0) = (3\,;\,-1)$, et $x_0 + y_0 = 3 + (-1) = 2$. Vérification : $43 \times 3 + 29 \times (-1) = 129 - 29 = 100$.`,
          skills: ["Équation diophantienne", "Bézout", "Congruences"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tout entier $k$, on pose $x = 3 + 29k$. Exprimer $y$ en fonction de $k$ pour que le couple $(x\,;\,y)$ soit solution de $(E)$.`,
          answer: { type: "expression", expected: "-1-43*k", variable: "k" },
          points: 1.75,
          solution: r`Soit $k \in \mathbb{Z}$ et $x = 3 + 29k$. Le couple $(x\,;\,y)$ est solution de $(E)$ si et seulement si
$$ 43(3 + 29k) + 29y = 100. $$
Développons : $43 \times 3 = 129$ et $43 \times 29k = 1247k$, donc
$$ 129 + 1247k + 29y = 100 \iff 29y = -29 - 1247k. $$
Or $1247 = 43 \times 29$, donc en divisant par $29$ :
$$ y = -1 - 43k. $$

Ainsi, pour tout $k \in \mathbb{Z}$, le couple $(3 + 29k\,;\,-1 - 43k)$ est solution de $(E)$, et il n'y en a pas d'autres : si $(x\,;\,y)$ est une solution, alors $43(x - 3) = -29(y + 1)$, donc $29 \mid 43(x - 3)$ ; comme $29$ et $43$ sont premiers entre eux, le lemme de Gauss donne $29 \mid (x - 3)$, soit $x = 3 + 29k$, puis $y = -1 - 43k$. L'expression demandée est donc $y = -1 - 43k$.`,
          skills: ["Équation diophantienne", "Gauss", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Diviseurs d'une expression algébrique",
      statement: r`Pour tout entier relatif $n$, on considère les entiers
$$ A_n = n^2 + 2 \qquad \text{et} \qquad B_n = n + 5. $$
On cherche à déterminer les entiers relatifs $n$ tels que $B_n$ divise $A_n$, c'est-à-dire tels qu'il existe un entier $q$ vérifiant $A_n = q\,B_n$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Démontrer que, pour tout entier relatif $n$, $B_n$ divise $A_n$ si et seulement si $B_n$ divise $27$. En déduire le nombre d'entiers relatifs $n$ tels que $n + 5$ divise $n^2 + 2$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 3,
          solution: r`On commence par effectuer la division euclidienne du polynôme $n^2 + 2$ par $n + 5$. Pour tout entier $n$,
$$ n^2 + 2 = (n + 5)(n - 5) + 27, $$
car $(n + 5)(n - 5) + 27 = n^2 - 25 + 27 = n^2 + 2$.

Notons $d = n + 5$. L'égalité précédente s'écrit $A_n = d(n - 5) + 27$.

- Si $d$ divise $A_n$, alors $d$ divise $A_n - d(n - 5) = 27$.
- Réciproquement, si $d$ divise $27$, alors $d$ divise $d(n - 5) + 27 = A_n$.

Ainsi, $n + 5$ divise $n^2 + 2$ si et seulement si $n + 5$ divise $27$. Les diviseurs de $27$ dans $\mathbb{Z}$ sont
$$ -27,\ -9,\ -3,\ -1,\ 1,\ 3,\ 9,\ 27. $$
En posant $n = d - 5$, on obtient huit valeurs :
$$ n \in \{-32\,;\,-14\,;\,-8\,;\,-6\,;\,-4\,;\,-2\,;\,4\,;\,22\}. $$
Il y a donc exactement $8$ entiers relatifs $n$ tels que $n + 5$ divise $n^2 + 2$.`,
          skills: ["Division euclidienne", "Divisibilité", "Disjonction de cas"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer la somme des entiers relatifs $n$ tels que $n + 5$ divise $n^2 + 2$.`,
          answer: { type: "numeric", value: -40, tolerance: 0 },
          points: 3.25,
          solution: r`D'après la question 8, les solutions sont obtenues en écrivant $n = d - 5$ où $d$ parcourt les huit diviseurs de $27$ : $-27$, $-9$, $-3$, $-1$, $1$, $3$, $9$ et $27$.

La somme de ces huit valeurs de $n$ vaut
$$ \sum n = \sum d - 8 \times 5. $$
Or les diviseurs de $27$ se regroupent par paires d'opposés : $(-27) + 27 = 0$, $(-9) + 9 = 0$, $(-3) + 3 = 0$, $(-1) + 1 = 0$. Leur somme est donc nulle. Ainsi
$$ \sum n = 0 - 40 = -40. $$
Vérification directe : $(-32) + (-14) + (-8) + (-6) + (-4) + (-2) + 4 + 22 = -40$. La somme cherchée est $-40$.`,
          skills: ["Somme", "Diviseurs", "Symétrie"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 2] },
          options: [
            r`Si $n + 5$ divise $n^2 + 2$, alors $n + 5$ divise $27$.`,
            r`L'entier $n = 1$ est solution.`,
            r`Le plus grand entier $n$ solution est $22$.`,
            r`Toutes les solutions $n$ sont impaires.`,
            r`L'équation $n + 5 \mid n^2 + 2$ admet exactement $6$ solutions entières.`,
          ],
          points: 3,
          solution: r`Reprenons la liste complète des solutions établie à la question 8 :
$$ \mathcal{S} = \{-32\,;\,-14\,;\,-8\,;\,-6\,;\,-4\,;\,-2\,;\,4\,;\,22\}. $$

- **Affirmation 1 (vraie).** C'est l'équivalence démontrée à la question 8 : $n + 5 \mid n^2 + 2 \iff n + 5 \mid 27$.
- **Affirmation 2 (fausse).** Pour $n = 1$, on a $n + 5 = 6$ et $n^2 + 2 = 3$. Or $6$ ne divise pas $3$ ; d'ailleurs $1$ ne figure pas dans $\mathcal{S}$.
- **Affirmation 3 (vraie).** Le plus grand élément de $\mathcal{S}$ est $22$ (obtenu pour $d = 27$). L'entier $22$ convient bien : $27 \mid 486 = 18 \times 27$.
- **Affirmation 4 (fausse).** Toutes les solutions sont paires : en effet $n = d - 5$ avec $d$ diviseur de $27$, donc $d$ impair, et la différence de deux entiers impairs est paire.
- **Affirmation 5 (fausse).** La question 8 montre qu'il y a exactement $8$ solutions, et non $6$.

Les affirmations vraies sont donc les affirmations 1 et 3.`,
          skills: ["Divisibilité", "Multi", "Analyse d'affirmations"],
        },
      ],
    },
  ],
};

export default exam;
