import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire n°1.
 * Automatismes (reste d'un entier négatif, puissance, chiffre des unités,
 * reconnaissance de congruences), étude de 3^n + 4^n modulo 7,
 * critères de divisibilité et divisibilité de n³ - n.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-congruences-1",
  levelId: "expertes",
  chapterId: "exp-arithmetique-congruences",
  title: "Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur les restes et les congruences, étude des puissances de 3 et 4 modulo 7, critères de divisibilité et divisibilité de n³ - n. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Congruences",
    "Puissances",
    "Critères de divisibilité",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : restes, puissances et congruences",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que, pour tous entiers $a$, $b$ et $n$ avec $n \geqslant 1$, la congruence $a \equiv b \pmod{n}$ signifie que $n$ divise $a - b$. Le reste de la division euclidienne d'un entier par un entier naturel $n$ non nul est l'unique entier $r$ tel que $0 \leqslant r < n$ congru à cet entier modulo $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le reste de la division euclidienne de $-137$ par $11$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.25,
          solution: r`Le reste de la division euclidienne de $-137$ par $11$ doit être un entier $r$ tel que $0 \leqslant r < 11$ et $-137 \equiv r \pmod{11}$.

On effectue d'abord la division euclidienne de $137$ par $11$ : $137 = 11 \times 12 + 5$, donc $137 \equiv 5 \pmod{11}$. En passant à l'opposé :
$$ -137 \equiv -5 \equiv 11 - 5 = 6 \pmod{11}. $$
Comme $0 \leqslant 6 < 11$, le reste cherché est $6$. Vérification directe :
$$ -137 = 11 \times (-13) + 6, $$
car $11 \times (-13) = -143$ et $-143 + 6 = -137$. Attention à ne pas répondre $-5$ : un reste est toujours compris entre $0$ et le diviseur moins un.`,
          skills: ["Congruences", "Division euclidienne", "Entiers relatifs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le reste de la division euclidienne de $3^{10}$ par $7$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les puissances de $3$ modulo $7$. On a $3^1 = 3$, $3^2 = 9 \equiv 2 \pmod{7}$ et
$$ 3^3 = 3 \times 3^2 \equiv 3 \times 2 = 6 \equiv -1 \pmod{7}. $$
C'est la clef du calcul, car alors $3^6 = (3^3)^2 \equiv (-1)^2 = 1 \pmod{7}$. Comme $10 = 6 + 4$,
$$ 3^{10} = 3^6 \times 3^4 \equiv 3^4 \pmod{7}. $$
Or $3^4 = 3 \times 27 \equiv 3 \times 6 = 18 \equiv 4 \pmod{7}$ (ou plus directement $3^4 = (3^2)^2 \equiv 2^2 = 4$). Ainsi $3^{10} \equiv 4 \pmod{7}$.

Vérification : $3^{10} = 59\,049 = 7 \times 8435 + 4$. Le reste est donc $4$.`,
          skills: ["Congruences", "Puissances", "Période"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est le chiffre des unités de $7^{2026}$ ?`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.25,
          solution: r`Le chiffre des unités d'un entier est son reste modulo $10$. Calculons les puissances de $7$ modulo $10$ :
$$ 7^1 \equiv 7, \qquad 7^2 = 49 \equiv 9, \qquad 7^3 \equiv 9 \times 7 = 63 \equiv 3, \qquad 7^4 \equiv 3 \times 7 = 21 \equiv 1 \pmod{10}. $$
Comme $7^4 \equiv 1 \pmod{10}$, les restes modulo $10$ des puissances $7^n$ se répètent avec la période $4$ : $7, 9, 3, 1, 7, 9, 3, 1, \ldots$

Effectuons la division euclidienne de l'exposant $2026$ par $4$ :
$$ 2026 = 4 \times 506 + 2. $$
Donc
$$ 7^{2026} = (7^4)^{506} \times 7^2 \equiv 1^{506} \times 9 = 9 \pmod{10}. $$
Le chiffre des unités de $7^{2026}$ est donc $9$.`,
          skills: ["Congruences", "Chiffre des unités", "Cycle des puissances"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les quatre congruences suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$2^{10} \equiv -1 \pmod{11}$`,
            r`$3^{5} \equiv 1 \pmod{7}$`,
            r`$5^{2} \equiv 1 \pmod{8}$`,
            r`$2^{6} \equiv 1 \pmod{5}$`,
          ],
          points: 1.5,
          solution: r`Testons chaque congruence.

- $2^{10} = 1024$ et $1024 = 11 \times 93 + 1$, donc $2^{10} \equiv 1 \pmod{11}$ (c'est le petit théorème de Fermat pour $p = 11$). La congruence $2^{10} \equiv -1 \pmod{11}$ est fausse.
- $3^5 = 243 = 7 \times 34 + 5$, donc $3^5 \equiv 5 \pmod{7}$, et non $1$. La congruence est fausse.
- $5^2 = 25 = 8 \times 3 + 1$, donc $5^2 \equiv 1 \pmod{8}$. La congruence est vraie.
- $2^6 = 64 = 5 \times 12 + 4$, donc $2^6 \equiv 4 \pmod{5}$, et non $1$. La congruence est fausse.

La seule congruence vraie est donc $5^2 \equiv 1 \pmod{8}$.`,
          skills: ["Congruences", "Calcul de restes", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Puissances et divisibilité par 7",
      statement: r`Pour tout entier $n \geqslant 1$, on pose
$$ u_n = 3^n + 4^n. $$
Le but de cet exercice est d'étudier la divisibilité de $u_n$ par $7$. On remarque que $4 \equiv -3 \pmod{7}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le reste de la division euclidienne de $3^{2026}$ par $7$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les premières puissances de $3$ modulo $7$ :
$$ 3^1 \equiv 3, \qquad 3^2 \equiv 2, \qquad 3^3 \equiv 6 \equiv -1, \qquad 3^6 = (3^3)^2 \equiv (-1)^2 = 1 \pmod{7}. $$
Les puissances de $3$ modulo $7$ ont donc pour période $6$ (au plus). Effectuons la division euclidienne de $2026$ par $6$ :
$$ 2026 = 6 \times 337 + 4. $$
Ainsi
$$ 3^{2026} = (3^6)^{337} \times 3^4 \equiv 1^{337} \times 3^4 \pmod{7}. $$
Or $3^4 = 81 = 7 \times 11 + 4$, donc $3^4 \equiv 4 \pmod{7}$. Le reste de la division euclidienne de $3^{2026}$ par $7$ est donc $4$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En déduire le reste de la division euclidienne de $u_{2026}$ par $7$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $4 \equiv -3 \pmod{7}$, on a, pour tout entier $n \geqslant 1$,
$$ 4^n \equiv (-3)^n = (-1)^n \times 3^n \pmod{7}. $$
En particulier, $2026$ est pair, donc $(-1)^{2026} = 1$ et
$$ 4^{2026} \equiv 3^{2026} \pmod{7}. $$
D'après la question 5, $3^{2026} \equiv 4 \pmod{7}$, donc $4^{2026} \equiv 4 \pmod{7}$. En additionnant :
$$ u_{2026} = 3^{2026} + 4^{2026} \equiv 4 + 4 = 8 \equiv 1 \pmod{7}. $$
Le reste de la division euclidienne de $u_{2026}$ par $7$ est donc $1$.`,
          skills: ["Congruences", "Puissances", "Somme"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer le nombre d'entiers $n$ tels que $1 \leqslant n \leqslant 2026$ et $7$ divise $u_n$.`,
          answer: { type: "numeric", value: 1013, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $n \geqslant 1$. En utilisant $4 \equiv -3 \pmod{7}$,
$$ u_n = 3^n + 4^n \equiv 3^n + (-3)^n = 3^n\bigl(1 + (-1)^n\bigr) \pmod{7}. $$
- Si $n$ est pair, $1 + (-1)^n = 1 + 1 = 2$, donc $u_n \equiv 2 \times 3^n \pmod{7}$. Or $7$ est premier et ne divise ni $2$ ni $3^n$, donc $7$ ne divise pas $u_n$.
- Si $n$ est impair, $1 + (-1)^n = 1 - 1 = 0$, donc $u_n \equiv 0 \pmod{7}$ : $7$ divise $u_n$.

Ainsi, $7$ divise $u_n$ si et seulement si $n$ est impair. Les entiers impairs compris entre $1$ et $2026$ sont $1, 3, 5, \ldots, 2025$ ; ils s'écrivent $2k + 1$ avec $0 \leqslant k \leqslant 1012$, ce qui donne $1013$ entiers. Attention : $2026$ est pair, donc l'entier $2026$ n'est pas compté ; le dernier impair est $2025$. Il y a donc $1013$ entiers $n$ convenant.`,
          skills: ["Congruences", "Parité", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Critères de divisibilité et divisibilité de n³ - n",
      statement: r`Cet exercice mêle critères de divisibilité classiques et étude de l'expression $n^3 - n$. On rappelle que :
- un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$ ;
- un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres (en partant de la droite) est divisible par $11$ ;
- le produit de trois entiers consécutifs est divisible par $2$ et par $3$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le chiffre $x$ pour que l'entier de quatre chiffres $47x2$ (écriture décimale) soit divisible par $9$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2.5,
          solution: r`L'entier dont l'écriture décimale est $47x2$ vaut $4 \times 10^3 + 7 \times 10^2 + x \times 10 + 2$. La somme de ses chiffres est
$$ S = 4 + 7 + x + 2 = 13 + x. $$
D'après le critère de divisibilité par $9$, cet entier est divisible par $9$ si et seulement si $13 + x$ est divisible par $9$. Or $x$ est un chiffre, donc $0 \leqslant x \leqslant 9$, ce qui donne $13 \leqslant 13 + x \leqslant 22$. Le seul multiple de $9$ dans cet intervalle est $18$ (car $9 < 13$ et $27 > 22$). Ainsi
$$ 13 + x = 18 \iff x = 5. $$
Vérification : $4752 = 9 \times 528$, donc $4752$ est bien divisible par $9$. Le chiffre cherché est $x = 5$.`,
          skills: ["Critère de divisibilité", "Congruences modulo 9"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que, pour tout entier naturel $n$, l'entier $n^3 - n$ est divisible par $6$. En déduire le reste de la division euclidienne de $2026^3$ par $6$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2.5,
          solution: r`Factorisons $n^3 - n$ :
$$ n^3 - n = n(n^2 - 1) = n(n - 1)(n + 1) = (n - 1)\,n\,(n + 1). $$
Ainsi $n^3 - n$ est le produit de trois entiers consécutifs. Parmi eux, au moins l'un est pair, donc $2 \mid (n^3 - n)$. De plus, parmi trois entiers consécutifs, l'un est congru à $0$, l'autre à $1$ et le troisième à $2$ modulo $3$ ; l'un d'eux est donc divisible par $3$, donc $3 \mid (n^3 - n)$. Comme $2$ et $3$ sont premiers entre eux, le lemme de Gauss donne $6 \mid (n^3 - n)$.

On en déduit que, pour tout entier $n$, $n^3 \equiv n \pmod{6}$. En particulier,
$$ 2026^3 \equiv 2026 \pmod{6}. $$
Or $2026 = 6 \times 337 + 4$, donc $2026 \equiv 4 \pmod{6}$, et finalement $2026^3 \equiv 4^3 = 64 \equiv 4 \pmod{6}$. Le reste de la division euclidienne de $2026^3$ par $6$ est donc $4$.`,
          skills: ["Divisibilité", "Disjonction de cas", "Congruences"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien y a-t-il d'entiers $n$ tels que $1 \leqslant n \leqslant 100$ et $30$ divise $n^3 - n$ ?`,
          answer: { type: "numeric", value: 60, tolerance: 0 },
          points: 2.5,
          solution: r`On sait déjà que $6 \mid (n^3 - n)$ pour tout entier $n$. Comme $30 = 6 \times 5$ avec $\operatorname{PGCD}(6, 5) = 1$, on a
$$ 30 \mid (n^3 - n) \iff 5 \mid (n^3 - n). $$
Or $n^3 - n = n(n - 1)(n + 1)$. Comme $5$ est premier, $5 \mid n(n-1)(n+1)$ si et seulement si $5$ divise l'un des trois facteurs $n - 1$, $n$ ou $n + 1$, c'est-à-dire si et seulement si
$$ n \equiv 1, \quad n \equiv 0 \quad \text{ou} \quad n \equiv -1 \equiv 4 \pmod{5}. $$
(On peut aussi tester les cinq restes modulo $5$ : $0^3 - 0 \equiv 0$, $1^3 - 1 \equiv 0$, $2^3 - 2 = 6 \equiv 1$, $3^3 - 3 = 24 \equiv 4$, $4^3 - 4 = 60 \equiv 0$.)

Comptons les entiers $n \in \{1, \ldots, 100\}$ dans chacune de ces classes modulo $5$ :
- $n \equiv 0 \pmod{5}$ : $5, 10, \ldots, 100$, soit $20$ entiers ;
- $n \equiv 1 \pmod{5}$ : $1, 6, \ldots, 96$, soit $20$ entiers ;
- $n \equiv 4 \pmod{5}$ : $4, 9, \ldots, 99$, soit $20$ entiers.

Ces trois classes sont disjointes, donc le nombre cherché est $20 + 20 + 20 = 60$.`,
          skills: ["Divisibilité", "Gauss", "Disjonction de cas", "Dénombrement"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les cinq nombres suivants, lequel est divisible par $11$ ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$47\,318$`,
            r`$52\,836$`,
            r`$63\,195$`,
            r`$38\,164$`,
            r`$72\,849$`,
          ],
          points: 2.75,
          solution: r`Appliquons le critère de divisibilité par $11$ : un entier est divisible par $11$ si et seulement si la somme alternée de ses chiffres, en partant de la droite, est divisible par $11$.

- $47\,318$ : la somme alternée vaut $8 - 1 + 3 - 7 + 4 = 7$. Or $7$ n'est pas divisible par $11$, donc $47\,318$ n'est pas divisible par $11$.
- $52\,836$ : $6 - 3 + 8 - 2 + 5 = 14$, et $14 \equiv 3 \pmod{11}$, donc $52\,836$ n'est pas divisible par $11$.
- $63\,195$ : $5 - 9 + 1 - 3 + 6 = 0$. Or $0$ est divisible par $11$, donc $63\,195$ est divisible par $11$. Vérification : $63\,195 = 11 \times 5745$.
- $38\,164$ : $4 - 6 + 1 - 8 + 3 = -6$, et $-6 \equiv 5 \pmod{11}$, donc $38\,164$ n'est pas divisible par $11$.
- $72\,849$ : $9 - 4 + 8 - 2 + 7 = 18$, et $18 \equiv 7 \pmod{11}$, donc $72\,849$ n'est pas divisible par $11$.

Le seul nombre divisible par $11$ est $63\,195$.`,
          skills: ["Critère de divisibilité", "Congruences modulo 11", "QCM"],
        },
      ],
    },
  ],
};

export default exam;
