import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss n°3.
 * Quatre exercices équilibrés : algorithme d'Euclide et Bézout (1147 et 403),
 * théorème de Gauss et divisibilité d'un produit, équation diophantienne
 * 27x + 16y = 300, nombres premiers et divisibilité par 24.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-bezout-3",
  levelId: "expertes",
  chapterId: "exp-arithmetique-bezout",
  title: "Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : algorithme d'Euclide et relation de Bézout, théorème de Gauss, équation diophantienne 27x + 16y = 300, nombres premiers et divisibilité par 24. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Euclide",
    "Bézout",
    "Gauss",
    "Nombres premiers",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Algorithme d'Euclide et relation de Bézout",
      statement: r`On considère les entiers $a = 1147$ et $b = 403$. On rappelle que le PGCD de deux entiers est le dernier reste non nul obtenu par l'algorithme d'Euclide, et que le théorème de Bézout affirme l'existence d'entiers $u$ et $v$ tels que $au + bv = \operatorname{PGCD}(a, b)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le PGCD de $1147$ et de $403$ en appliquant l'algorithme d'Euclide.`,
          answer: { type: "numeric", value: 31, tolerance: 0 },
          points: 1.5,
          solution: r`Effectuons les divisions euclidiennes successives :
$$ 1147 = 2 \times 403 + 341, $$
$$ 403 = 1 \times 341 + 62, $$
$$ 341 = 5 \times 62 + 31, $$
$$ 62 = 2 \times 31 + 0. $$
Le dernier reste non nul est $31$, donc $\operatorname{PGCD}(1147, 403) = 31$. On peut le vérifier par les décompositions en facteurs premiers : $403 = 13 \times 31$ et $1147 = 31 \times 37$ (car $31 \times 37 = 1147$), donc le PGCD vaut bien $31$.`,
          skills: ["Algorithme d'Euclide", "PGCD", "Division euclidienne"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire le PPCM de $1147$ et de $403$.`,
          answer: { type: "numeric", value: 14911, tolerance: 0 },
          points: 1.5,
          solution: r`On utilise la relation $\operatorname{PGCD}(a, b) \times \operatorname{PPCM}(a, b) = ab$ pour deux entiers naturels non nuls. D'après la question 1, $\operatorname{PGCD}(1147, 403) = 31$, donc
$$ \operatorname{PPCM}(1147, 403) = \frac{1147 \times 403}{31} = 1147 \times \frac{403}{31} = 1147 \times 13. $$
Or $1147 \times 13 = 1147 \times 10 + 1147 \times 3 = 11\,470 + 3\,441 = 14\,911$. Vérification par les facteurs premiers : $1147 = 31 \times 37$ et $403 = 13 \times 31$, donc le PPCM vaut $13 \times 31 \times 37 = 14\,911$.`,
          skills: ["PGCD", "PPCM", "Facteurs premiers"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'unique entier $u \in \{0\,;\,1\,;\,\ldots\,;\,12\}$ tel que $1147u \equiv 31 \pmod{403}$. En déduire l'entier $v$ tel que $1147u + 403v = 31$. Que vaut $v$ ?`,
          answer: { type: "numeric", value: -17, tolerance: 0 },
          points: 2,
          solution: r`Remontons l'algorithme d'Euclide de la question 1 pour exprimer le PGCD $31$ comme combinaison linéaire de $1147$ et $403$ :
$$ 31 = 341 - 5 \times 62. $$
Or $62 = 403 - 341$, donc
$$ 31 = 341 - 5(403 - 341) = 6 \times 341 - 5 \times 403. $$
Enfin $341 = 1147 - 2 \times 403$, d'où
$$ 31 = 6(1147 - 2 \times 403) - 5 \times 403 = 6 \times 1147 - 17 \times 403. $$
Ainsi $1147 \times 6 + 403 \times (-17) = 31$, et en réduisant modulo $403$ : $1147 \times 6 \equiv 31 \pmod{403}$. L'entier $u = 6$ appartient bien à $\{0, 1, \ldots, 12\}$.

Montrons qu'il est unique dans cet intervalle. Si $u \in \{0, \ldots, 12\}$ vérifie $1147u \equiv 31 \pmod{403}$, alors $1147(u - 6) \equiv 0 \pmod{403}$, c'est-à-dire $403 \mid 1147(u - 6)$. Or $403 = 31 \times 13$ et $1147 = 31 \times 37$, donc $31 \times 13 \mid 31 \times 37(u - 6)$, ce qui équivaut à $13 \mid 37(u - 6)$. Comme $13$ et $37$ sont premiers entre eux, le théorème de Gauss donne $13 \mid (u - 6)$. Les entiers $u$ et $6$ appartenant tous deux à $\{0, \ldots, 12\}$, leur différence vérifie $-12 \leqslant u - 6 \leqslant 6$ ; le seul multiple de $13$ dans cet intervalle est $0$, donc $u = 6$.

L'égalité $1147 \times 6 + 403v = 31$ donne alors
$$ v = \frac{31 - 1147 \times 6}{403} = \frac{31 - 6882}{403} = \frac{-6851}{403} = -17. $$
Vérification : $6 \times 1147 = 6882$ et $17 \times 403 = 6851$, la différence vaut bien $31$. Donc $v = -17$.`,
          skills: ["Bézout", "Algorithme d'Euclide", "Congruences"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Le théorème de Gauss et ses applications",
      statement: r`On rappelle le théorème de Gauss : si $a$, $b$ et $c$ sont des entiers relatifs tels que $a$ divise le produit $bc$ et si $\operatorname{PGCD}(a, b) = 1$, alors $a$ divise $c$. On rappelle également que si un nombre premier $p$ divise un produit $bc$, alors $p$ divise $b$ ou $p$ divise $c$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Soient $a$ et $b$ deux entiers relatifs non nuls premiers entre eux, et $c$ un entier relatif. Si $a$ divise $bc$, quelle conclusion est correcte ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$a$ divise $c$, d'après le théorème de Gauss.`,
            r`$b$ divise nécessairement $c$.`,
            r`$a$ divise $c$ seulement lorsque $b = 1$.`,
            r`On ne peut rien conclure sans connaître la valeur de $c$.`,
          ],
          points: 1.5,
          solution: r`C'est exactement l'énoncé du théorème de Gauss : si $a \mid bc$ et $\operatorname{PGCD}(a, b) = 1$, alors $a \mid c$. La première proposition est donc vraie.

Les autres sont fausses :

- $b$ ne divise pas nécessairement $c$ : avec $a = 3$, $b = 2$, $c = 3$, on a bien $3 \mid 2 \times 3$ et $\operatorname{PGCD}(3, 2) = 1$, mais $2 \nmid 3$.
- L'hypothèse $b = 1$ est inutile : dans l'exemple précédent, $b = 2 \neq 1$ et $a = 3$ divise pourtant $c = 3$.
- Le théorème de Gauss permet précisément de conclure sans connaître $c$ : si $a = 7$, $b = 5$ et $7 \mid 5c$, alors $7 \mid c$.

La seule affirmation correcte est la première.`,
          skills: ["Théorème de Gauss", "Divisibilité", "QCM"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le plus petit entier naturel non nul $n$ tel que $14$ divise $(3n + 2)(5n + 1)$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`On remarque que $14 = 2 \times 7$, avec $2$ et $7$ premiers entre eux. Un produit est divisible par $14$ si et seulement s'il est divisible par $2$ et par $7$.

**Divisibilité par $2$.** Étudions la parité de $n$.
- Si $n$ est pair, $3n$ est pair donc $3n + 2$ est pair.
- Si $n$ est impair, $5n$ est impair donc $5n + 1$ est pair.

Ainsi, pour tout entier $n$, le produit $(3n + 2)(5n + 1)$ est pair.

**Divisibilité par $7$.** Comme $7$ est premier, $7 \mid (3n + 2)(5n + 1)$ si et seulement si $7 \mid (3n + 2)$ ou $7 \mid (5n + 1)$.
- $7 \mid (3n + 2) \iff 3n \equiv -2 \equiv 5 \pmod{7}$. Comme $3 \times 5 = 15 \equiv 1 \pmod{7}$, $5$ est l'inverse de $3$ modulo $7$, donc $n \equiv 5 \times 5 = 25 \equiv 4 \pmod{7}$.
- $7 \mid (5n + 1) \iff 5n \equiv -1 \equiv 6 \pmod{7}$. Comme $5 \times 3 = 15 \equiv 1 \pmod{7}$, $3$ est l'inverse de $5$ modulo $7$, donc $n \equiv 3 \times 6 = 18 \equiv 4 \pmod{7}$.

Les deux conditions donnent la même congruence : $7 \mid (3n + 2)(5n + 1) \iff n \equiv 4 \pmod{7}$. La condition de parité étant toujours satisfaite, les solutions sont les entiers $n \equiv 4 \pmod{7}$. Le plus petit entier naturel non nul est donc $n = 4$. Vérification : $(3 \times 4 + 2)(5 \times 4 + 1) = 14 \times 21 = 294 = 14 \times 21$.`,
          skills: ["Gauss", "Congruences", "Divisibilité"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que, pour tout entier relatif $n$, si $35$ divise $n^2$, alors $35$ divise $n$. En déduire le nombre d'entiers $n$ tels que $1 \leqslant n \leqslant 2026$ et $35 \mid n^2$.`,
          answer: { type: "numeric", value: 57, tolerance: 0 },
          points: 1.75,
          solution: r`Supposons que $35$ divise $n^2$. Comme $35 = 5 \times 7$, on a $5 \mid n^2$ et $7 \mid n^2$.

Or $5$ et $7$ sont des nombres premiers. Si un nombre premier $p$ divise $n^2 = n \times n$, alors $p$ divise $n$ (lemme d'Euclide). Donc $5 \mid n$ et $7 \mid n$. Comme $5$ et $7$ sont premiers entre eux, le lemme de Gauss (ou le PGCD) donne $5 \times 7 \mid n$, c'est-à-dire $35 \mid n$.

La réciproque est immédiate : si $35 \mid n$, alors $n = 35k$ et $n^2 = 35^2 k^2 = 35 \times (35k^2)$, donc $35 \mid n^2$.

Ainsi, $35 \mid n^2$ si et seulement si $35 \mid n$. Les entiers cherchés sont les multiples de $35$ compris entre $1$ et $2026$. Or
$$ 35 \times 57 = 1995 \leqslant 2026 < 2030 = 35 \times 58. $$
Il y a donc exactement $57$ entiers $n \in \{1, \ldots, 2026\}$ tels que $35$ divise $n^2$.`,
          skills: ["Gauss", "Nombres premiers", "Divisibilité", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Une équation diophantienne avec second membre",
      statement: r`On considère l'équation diophantienne
$$ (E) : \qquad 27x + 16y = 300, $$
où $x$ et $y$ sont des entiers relatifs.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Justifier que $(E)$ possède des solutions, puis déterminer l'unique solution $(x_0\,;\,y_0)$ de $(E)$ telle que $0 \leqslant x_0 \leqslant 15$. Que vaut $x_0$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`On a $27 = 1 \times 16 + 11$, $16 = 1 \times 11 + 5$, $11 = 2 \times 5 + 1$ et $5 = 5 \times 1 + 0$, donc $\operatorname{PGCD}(27, 16) = 1$. Les entiers $27$ et $16$ sont premiers entre eux ; par le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $27u + 16v = 1$, et en multipliant par $300$, l'équation $(E)$ possède au moins une solution.

Pour trouver $x_0$, réduisons $(E)$ modulo $16$ : $27x_0 \equiv 300 \pmod{16}$. Or $27 \equiv 11 \equiv -5 \pmod{16}$ et $300 = 18 \times 16 + 12$, donc $300 \equiv 12 \pmod{16}$. Ainsi
$$ -5x_0 \equiv 12 \pmod{16}. $$
Comme $5 \times 13 = 65 = 4 \times 16 + 1$, l'inverse de $5$ modulo $16$ est $13$, donc l'inverse de $-5$ est $-13 \equiv 3 \pmod{16}$. En multipliant par $3$ :
$$ x_0 \equiv 3 \times 12 = 36 \equiv 4 \pmod{16}. $$
Parmi les entiers $0, 1, \ldots, 15$, un seul est congru à $4$ modulo $16$ : $x_0 = 4$. On reporte : $27 \times 4 + 16y_0 = 300$, soit $108 + 16y_0 = 300$, donc $16y_0 = 192$ et $y_0 = 12$. Le couple $(4\,;\,12)$ est bien solution : $27 \times 4 + 16 \times 12 = 108 + 192 = 300$. Ainsi $x_0 = 4$.`,
          skills: ["Équation diophantienne", "Bézout", "Congruences"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout entier $k$, on pose $x = 4 + 16k$. Exprimer $y$ en fonction de $k$ pour que le couple $(x\,;\,y)$ soit solution de $(E)$.`,
          answer: { type: "expression", expected: "12-27*k", variable: "k" },
          points: 1.75,
          solution: r`Soit $k \in \mathbb{Z}$ et $x = 4 + 16k$. Le couple $(x\,;\,y)$ est solution de $(E)$ si et seulement si
$$ 27(4 + 16k) + 16y = 300. $$
Or $27 \times 4 = 108$ et $27 \times 16k = 432k$, donc
$$ 108 + 432k + 16y = 300 \iff 16y = 192 - 432k. $$
Comme $432 = 16 \times 27$, on obtient en divisant par $16$ :
$$ y = 12 - 27k. $$
Réciproquement, pour tout $k \in \mathbb{Z}$, $27(4 + 16k) + 16(12 - 27k) = 108 + 432k + 192 - 432k = 300$, donc ces couples sont bien solutions. De plus, toute solution $(x\,;\,y)$ vérifie $x \equiv 4 \pmod{16}$ d'après la question 7, donc s'écrit $x = 4 + 16k$ et $y = 12 - 27k$. L'expression demandée est $y = 12 - 27k$.`,
          skills: ["Équation diophantienne", "Expression littérale", "Paramétrage"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Combien de couples $(x\,;\,y)$ d'entiers strictement positifs sont solutions de $(E)$ ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Aucun`,
            r`Exactement un`,
            r`Exactement deux`,
            r`Une infinité`,
          ],
          points: 1.75,
          solution: r`D'après la question 8, les solutions de $(E)$ sont les couples $(4 + 16k\,;\,12 - 27k)$ avec $k \in \mathbb{Z}$.

Cherchons les entiers $k$ tels que $x > 0$ et $y > 0$ :
$$ 4 + 16k > 0 \iff k > -\frac{1}{4} \iff k \geqslant 0 \quad (\text{car } k \in \mathbb{Z}), $$
$$ 12 - 27k > 0 \iff k < \frac{12}{27} = \frac{4}{9} \iff k \leqslant 0 \quad (\text{car } k \in \mathbb{Z}). $$
La seule valeur possible est donc $k = 0$, qui donne le couple $(x\,;\,y) = (4\,;\,12)$. Vérifions : $4 > 0$, $12 > 0$ et $27 \times 4 + 16 \times 12 = 300$.

Il y a donc exactement un couple d'entiers strictement positifs solution de $(E)$. La bonne réponse est « Exactement un ».`,
          skills: ["Équation diophantienne", "Inégalités", "QCM"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Nombres premiers et divisibilité par 24",
      statement: r`On rappelle le critère de primalité suivant : un entier $N \geqslant 2$ est premier si et seulement s'il n'est divisible par aucun nombre premier $p$ tel que $p \leqslant \sqrt{N}$. On rappelle aussi que tout nombre premier supérieur ou égal à $5$ est impair et n'est pas divisible par $3$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les cinq nombres suivants, lequel est premier ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$221$`,
            r`$323$`,
            r`$359$`,
            r`$391$`,
            r`$437$`,
          ],
          points: 1,
          solution: r`Cherchons si chacun de ces nombres est divisible par un nombre premier $p \leqslant \sqrt{N}$.

- $221 = 13 \times 17$ : $221$ n'est pas premier.
- $323 = 17 \times 19$ : $323$ n'est pas premier.
- $359$ : on a $18^2 = 324 < 359 < 361 = 19^2$, donc il suffit de tester les nombres premiers $p \leqslant 18$, c'est-à-dire $2$, $3$, $5$, $7$, $11$, $13$, $17$. Or $359$ est impair, ne se termine pas par $0$ ou $5$, et
$$ 359 = 7 \times 51 + 2 = 11 \times 32 + 7 = 13 \times 27 + 8 = 17 \times 21 + 2. $$
Comme $3 + 5 + 9 = 17$ n'est pas divisible par $3$, $359$ n'est divisible par aucun nombre premier $p \leqslant \sqrt{359}$ : $359$ est premier.
- $391 = 17 \times 23$ : $391$ n'est pas premier.
- $437 = 19 \times 23$ : $437$ n'est pas premier.

Le seul nombre premier de la liste est $359$.`,
          skills: ["Nombres premiers", "Critère de primalité", "QCM"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Soit $p$ un nombre premier tel que $p \geqslant 5$. Montrer que $24$ divise $p^2 - 1$. En déduire le reste de la division euclidienne de $p^2$ par $24$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Comme $p \geqslant 5$ est premier, $p$ est impair : il existe un entier $k$ tel que $p = 2k + 1$. Alors
$$ p^2 - 1 = (p - 1)(p + 1) = (2k)(2k + 2) = 4k(k + 1). $$
Or $k$ et $k + 1$ sont deux entiers consécutifs, donc l'un des deux est pair : $2 \mid k(k + 1)$. Par conséquent $8 \mid 4k(k + 1)$, c'est-à-dire $8 \mid (p^2 - 1)$.

D'autre part, $p$ n'est pas divisible par $3$ (car $p \geqslant 5$ est premier). Les restes de la division euclidienne de $p$ par $3$ sont donc $1$ ou $2$.
- Si $p \equiv 1 \pmod{3}$, alors $3 \mid (p - 1)$, donc $3 \mid (p^2 - 1)$.
- Si $p \equiv 2 \pmod{3}$, alors $p + 1 \equiv 0 \pmod{3}$, donc $3 \mid (p + 1)$ et $3 \mid (p^2 - 1)$.

Dans tous les cas, $3 \mid (p^2 - 1)$. Comme $3$ et $8$ sont premiers entre eux, le lemme de Gauss donne $3 \times 8 = 24 \mid (p^2 - 1)$.

Il existe donc un entier $q$ tel que $p^2 - 1 = 24q$, soit $p^2 = 24q + 1$. Comme $0 \leqslant 1 < 24$, le reste de la division euclidienne de $p^2$ par $24$ est $1$. Contrôle : $5^2 = 25 = 24 + 1$, $7^2 = 49 = 2 \times 24 + 1$.`,
          skills: ["Nombres premiers", "Divisibilité", "Gauss", "Division euclidienne"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Le nombre $2047 = 2^{11} - 1$ est-il premier ? Déterminer son plus petit diviseur premier.`,
          answer: { type: "numeric", value: 23, tolerance: 0 },
          points: 2,
          solution: r`On a $45^2 = 2025 < 2047 < 2116 = 46^2$, donc $\sqrt{2047} \approx 45{,}2$. Pour montrer que $2047$ n'est pas premier, il suffit de trouver un nombre premier $p \leqslant 45$ qui le divise. Testons les nombres premiers successifs :
- $2047$ est impair et ne se termine pas par $0$ ou $5$ ;
- $2 + 0 + 4 + 7 = 13$, donc $3 \nmid 2047$ ;
- $2047 = 7 \times 292 + 3$, donc $7 \nmid 2047$ ;
- la somme alternée des chiffres de $2047$ vaut $7 - 4 + 0 - 2 = 1$, donc $11 \nmid 2047$ ;
- $2047 = 13 \times 157 + 6$, donc $13 \nmid 2047$ ;
- $2047 = 17 \times 120 + 7$, donc $17 \nmid 2047$ ;
- $2047 = 19 \times 107 + 14$, donc $19 \nmid 2047$ ;
- enfin, $2047 = 23 \times 89$ (car $23 \times 89 = 23 \times 90 - 23 = 2070 - 23 = 2047$).

Ainsi $2047$ n'est pas premier, et comme aucun nombre premier inférieur à $23$ ne le divise, son plus petit diviseur premier est $23$. On observe au passage que $89$ est premier, donc la décomposition en facteurs premiers de $2047$ est $2047 = 23 \times 89$.`,
          skills: ["Nombres premiers", "Critère de primalité", "Division euclidienne"],
        },
      ],
    },
  ],
};

export default exam;
