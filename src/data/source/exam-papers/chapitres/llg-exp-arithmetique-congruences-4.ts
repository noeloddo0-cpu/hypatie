import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire n°4.
 * Problème de synthèse : réinvestissement de Bézout et Gauss avec l'équation
 * diophantienne 19x + 23y = 4, puissances et terminaisons modulo 100,
 * et étude de l'inverse de n modulo n² + n + 1.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-congruences-4",
  levelId: "expertes",
  chapterId: "exp-arithmetique-congruences",
  title: "Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement du chapitre Bézout et Gauss avec l'équation diophantienne 19x + 23y = 4, puissances et terminaisons modulo 100, étude de l'inverse de n modulo n² + n + 1. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Bézout",
    "Gauss",
    "Congruences",
    "Puissances modulo 100",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : l'équation diophantienne 19x + 23y = 4",
      statement: r`Cet exercice réinvestit le chapitre sur la divisibilité, le PGCD, Bézout et Gauss. On considère l'équation diophantienne
$$ (E) : \qquad 19x + 23y = 4, $$
où $x$ et $y$ sont des entiers relatifs. On rappelle que deux entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers $u$ et $v$ tels que $au + bv = 1$ (théorème de Bézout), et que si $a$ divise $bc$ et si $a$ est premier avec $b$, alors $a$ divise $c$ (théorème de Gauss).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $19$ et $23$ sont premiers entre eux, puis déterminer l'entier $u \in \{1\,;\,2\,;\,\ldots\,;\,22\}$ tel que $19u \equiv 1 \pmod{23}$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons l'algorithme d'Euclide à $23$ et $19$ :
$$ 23 = 1 \times 19 + 4, \qquad 19 = 4 \times 4 + 3, \qquad 4 = 1 \times 3 + 1, \qquad 3 = 3 \times 1 + 0. $$
Le dernier reste non nul est $1$, donc $\operatorname{PGCD}(19, 23) = 1$ : les entiers $19$ et $23$ sont premiers entre eux.

Remontons l'algorithme pour obtenir une relation de Bézout :
$$ 1 = 4 - 3 = 4 - (19 - 4 \times 4) = 5 \times 4 - 19 = 5(23 - 19) - 19 = 5 \times 23 - 6 \times 19. $$
Ainsi $19 \times (-6) + 23 \times 5 = 1$, et en réduisant modulo $23$ :
$$ 19 \times (-6) \equiv 1 \pmod{23}. $$
Or $-6 \equiv 23 - 6 = 17 \pmod{23}$, donc $u = 17$ convient. Vérification : $19 \times 17 = 323 = 23 \times 14 + 1$.

L'entier $u$ est unique dans $\{1, \ldots, 22\}$ : si $19u \equiv 19 \times 17 \pmod{23}$, alors $23 \mid 19(u - 17)$ ; comme $19$ et $23$ sont premiers entre eux, le théorème de Gauss donne $23 \mid (u - 17)$. Or $-16 \leqslant u - 17 \leqslant 5$, donc le seul multiple de $23$ possible est $0$, d'où $u = 17$.`,
          skills: ["Bézout", "Algorithme d'Euclide", "Gauss", "Inverse modulaire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire le plus petit entier naturel $x$ tel que $19x \equiv 4 \pmod{23}$.`,
          answer: { type: "numeric", value: 22, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 1, $17$ est l'inverse de $19$ modulo $23$. Multiplions les deux membres de la congruence $19x \equiv 4 \pmod{23}$ par $17$ :
$$ 17 \times 19x \equiv 17 \times 4 \pmod{23}, \qquad \text{soit} \qquad x \equiv 68 \pmod{23}. $$
Or $68 = 2 \times 23 + 22$, donc $68 \equiv 22 \pmod{23}$. Ainsi les entiers $x$ solutions sont exactement les entiers congrus à $22$ modulo $23$ : ce sont $\ldots, -24, -1, 22, 45, 68, \ldots$

Le plus petit entier naturel solution est donc $x = 22$. Vérification :
$$ 19 \times 22 = 418 = 23 \times 18 + 4, $$
donc $19 \times 22 \equiv 4 \pmod{23}$. On notera que $0$ n'est pas solution puisque $19 \times 0 = 0 \not\equiv 4 \pmod{23}$.`,
          skills: ["Congruences", "Inverse modulaire", "Bézout"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Vérifier que le couple $(-1\,;\,1)$ est solution de $(E)$. Pour tout entier relatif $k$, on pose $x = -1 + 23k$ ; exprimer $y$ en fonction de $k$ pour que le couple $(x\,;\,y)$ soit solution de $(E)$.`,
          answer: { type: "expression", expected: "1-19*k", variable: "k" },
          points: 1.75,
          solution: r`Calculons $19 \times (-1) + 23 \times 1 = -19 + 23 = 4$ : le couple $(-1\,;\,1)$ est bien solution de $(E)$.

Soit $k \in \mathbb{Z}$ et $x = -1 + 23k$. Le couple $(x\,;\,y)$ est solution de $(E)$ si et seulement si
$$ 19(-1 + 23k) + 23y = 4. $$
En développant :
$$ -19 + 437k + 23y = 4 \iff 23y = 23 - 437k. $$
Comme $437 = 23 \times 19$, en divisant par $23$ on obtient
$$ y = 1 - 19k. $$
Vérifions : $19(-1 + 23k) + 23(1 - 19k) = -19 + 437k + 23 - 437k = 4$. L'expression demandée est donc $y = 1 - 19k$.

Montrons que l'on obtient ainsi toutes les solutions. Si $(x\,;\,y)$ est une solution de $(E)$, alors en retranchant l'égalité $19 \times (-1) + 23 \times 1 = 4$ à $19x + 23y = 4$, il vient
$$ 19(x + 1) + 23(y - 1) = 0, \qquad \text{soit} \qquad 19(x + 1) = 23(1 - y). $$
Ainsi $23 \mid 19(x + 1)$ ; comme $19$ et $23$ sont premiers entre eux, le théorème de Gauss donne $23 \mid (x + 1)$. Il existe donc $k \in \mathbb{Z}$ tel que $x + 1 = 23k$, soit $x = -1 + 23k$, et l'égalité précédente fournit alors $19 \times 23k = 23(1 - y)$, d'où $y = 1 - 19k$.`,
          skills: ["Équation diophantienne", "Bézout", "Gauss", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Puissances et terminaisons modulo 100",
      statement: r`Dans cet exercice, on étudie les restes modulo $100$ de puissances de $7$ et de $3$. On rappelle que, si $a \equiv b \pmod{n}$ et si $k \geqslant 1$, alors $a^k \equiv b^k \pmod{n}$. En particulier, si $a^r \equiv 1 \pmod{100}$ pour un entier $r \geqslant 1$, alors, pour tout entier $q \geqslant 0$, $a^{qr} = (a^r)^q \equiv 1 \pmod{100}$ : les restes des puissances de $a$ modulo $100$ se répètent avec une période divisant $r$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le reste de la division euclidienne de $7^{2026}$ par $100$.`,
          answer: { type: "numeric", value: 49, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les premières puissances de $7$ modulo $100$ :
$$ 7^1 \equiv 7, \qquad 7^2 = 49, \qquad 7^4 = (7^2)^2 = 49^2 = 2401 \equiv 1 \pmod{100}. $$
Comme $7^4 \equiv 1 \pmod{100}$, effectuons la division euclidienne de $2026$ par $4$ :
$$ 2026 = 4 \times 506 + 2. $$
Alors
$$ 7^{2026} = 7^{4 \times 506 + 2} = (7^4)^{506} \times 7^2 \equiv 1^{506} \times 49 = 49 \pmod{100}. $$
Comme $0 \leqslant 49 < 100$, le reste de la division euclidienne de $7^{2026}$ par $100$ est $49$. Les deux derniers chiffres de $7^{2026}$ sont donc $49$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`En déduire le reste de la division euclidienne de $7^{2026} + 7^{2027}$ par $100$.`,
          answer: { type: "numeric", value: 92, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 4, $7^{2026} \equiv 49 \pmod{100}$. En multipliant par $7$ :
$$ 7^{2027} = 7 \times 7^{2026} \equiv 7 \times 49 = 343 \equiv 43 \pmod{100}, $$
car $343 = 3 \times 100 + 43$. En additionnant :
$$ 7^{2026} + 7^{2027} \equiv 49 + 43 = 92 \pmod{100}. $$
Comme $0 \leqslant 92 < 100$, le reste de la division euclidienne de $7^{2026} + 7^{2027}$ par $100$ est $92$. On peut aussi écrire $7^{2026} + 7^{2027} = 8 \times 7^{2026} \equiv 8 \times 49 = 392 \equiv 92 \pmod{100}$.`,
          skills: ["Congruences", "Puissances", "Somme"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer le nombre d'entiers $n$ tels que $1 \leqslant n \leqslant 1000$ et $7^n \equiv 7 \pmod{100}$.`,
          answer: { type: "numeric", value: 250, tolerance: 0 },
          points: 1.75,
          solution: r`Comme $7 \times 43 = 301 \equiv 1 \pmod{100}$, l'entier $43$ est l'inverse de $7$ modulo $100$. En multipliant la congruence $7^n \equiv 7 \pmod{100}$ par $43$, on obtient l'équivalence
$$ 7^n \equiv 7 \pmod{100} \iff 7^{n-1} \equiv 1 \pmod{100}. $$
Or les premières puissances de $7$ modulo $100$ sont
$$ 7^0 \equiv 1, \qquad 7^1 \equiv 7, \qquad 7^2 \equiv 49, \qquad 7^3 \equiv 343 \equiv 43, \qquad 7^4 \equiv 1 \pmod{100}. $$
Écrivons $n - 1 = 4q + r$ avec $r \in \{0, 1, 2, 3\}$. Alors
$$ 7^{n-1} = (7^4)^q \times 7^r \equiv 7^r \pmod{100}. $$
Les quatre restes $1, 7, 49, 43$ sont distincts, donc $7^{n-1} \equiv 1 \pmod{100}$ si et seulement si $r = 0$, c'est-à-dire si et seulement si $n \equiv 1 \pmod{4}$.

Les entiers cherchés s'écrivent donc $n = 1 + 4k$. La condition $1 \leqslant 1 + 4k \leqslant 1000$ donne $0 \leqslant k \leqslant 249$, car $1 + 4 \times 249 = 997$ et $1 + 4 \times 250 = 1001 > 1000$. Il y a donc $249 - 0 + 1 = 250$ entiers $n$ convenant.`,
          skills: ["Congruences", "Cycle", "Dénombrement", "Inverse modulaire"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer le reste de la division euclidienne de $3^{2026}$ par $100$.`,
          answer: { type: "numeric", value: 29, tolerance: 0 },
          points: 2,
          solution: r`Calculons les puissances de $3$ modulo $100$ de proche en proche :
$$ 3^2 = 9, \qquad 3^4 = 81, \qquad 3^5 = 243 \equiv 43 \pmod{100}. $$
Alors
$$ 3^{10} = (3^5)^2 \equiv 43^2 = 1849 \equiv 49 \pmod{100}, $$
puis
$$ 3^{20} = (3^{10})^2 \equiv 49^2 = 2401 \equiv 1 \pmod{100}. $$
Comme $3^{20} \equiv 1 \pmod{100}$, effectuons la division euclidienne de $2026$ par $20$ :
$$ 2026 = 20 \times 101 + 6. $$
Ainsi
$$ 3^{2026} = (3^{20})^{101} \times 3^6 \equiv 1^{101} \times 3^6 = 729 \equiv 29 \pmod{100}. $$
Comme $0 \leqslant 29 < 100$, le reste de la division euclidienne de $3^{2026}$ par $100$ est $29$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — L'inverse de n modulo n² + n + 1",
      statement: r`Pour tout entier $n \geqslant 2$, on pose
$$ N = n^2 + n + 1 $$
et on considère l'équation de congruence
$$ (E_n) : \qquad n x \equiv 1 \pmod{N}, $$
où $x$ est un entier relatif. On rappelle que, si $a$ et $N$ sont premiers entre eux, il existe un entier $x$ tel que $a x \equiv 1 \pmod{N}$ (théorème de Bézout), et que cet entier est unique modulo $N$ (théorème de Gauss) : on dit que $x$ est l'inverse de $a$ modulo $N$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Pour $n = 10$, on a $N = 111$. Déterminer l'entier $u \in \{1\,;\,2\,;\,\ldots\,;\,110\}$ tel que $10u \equiv 1 \pmod{111}$.`,
          answer: { type: "numeric", value: 100, tolerance: 0 },
          points: 2,
          solution: r`Cherchons un entier $u$ tel que $10u \equiv 1 \pmod{111}$. On remarque que $10 \times 100 = 1000$ et que
$$ 1000 = 9 \times 111 + 1, $$
car $9 \times 111 = 999$. Ainsi $10 \times 100 \equiv 1 \pmod{111}$ : l'entier $u = 100$ convient. Il appartient bien à $\{1, \ldots, 110\}$.

Montrons qu'il est unique dans cet intervalle. Si $u \in \{1, \ldots, 110\}$ vérifie $10u \equiv 10 \times 100 \pmod{111}$, alors $111 \mid 10(u - 100)$. Or $\operatorname{PGCD}(10, 111) = 1$ (en effet $111 = 3 \times 37$, qui n'a aucun diviseur commun avec $10 = 2 \times 5$). D'après le théorème de Gauss, $111 \mid (u - 100)$. Or $-99 \leqslant u - 100 \leqslant 10$ ; le seul multiple de $111$ dans cet intervalle est $0$, donc $u = 100$. L'inverse de $10$ modulo $111$ est donc $100$.`,
          skills: ["Inverse modulaire", "Bézout", "Gauss"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que, pour tout entier $n \geqslant 2$, l'entier $n^2$ est un inverse de $n$ modulo $N = n^2 + n + 1$. Pour $n = 2026$, en déduire l'unique entier $u \in \{0\,;\,1\,;\,\ldots\,;\,N - 1\}$, où $N = 2026^2 + 2026 + 1$, tel que $2026u \equiv 1 \pmod{N}$.`,
          answer: { type: "numeric", value: 4104676, tolerance: 0 },
          points: 2,
          solution: r`Pour tout entier $n \geqslant 2$, on a l'identité
$$ n^3 - 1 = (n - 1)(n^2 + n + 1) = (n - 1)N. $$
Ainsi $n^3 - 1$ est un multiple de $N = n^2 + n + 1$, ce qui s'écrit
$$ n^3 \equiv 1 \pmod{N}, \qquad \text{soit encore} \qquad n \times n^2 \equiv 1 \pmod{N}. $$
L'entier $n^2$ est donc un inverse de $n$ modulo $N$. Comme $\operatorname{PGCD}(n, N) = 1$ (tout diviseur commun à $n$ et à $N$ divise $N - n(n+1) = 1$), cet inverse est unique modulo $N$.

Prenons $n = 2026$. Alors
$$ N = 2026^2 + 2026 + 1. $$
Calculons $2026^2 = (2000 + 26)^2 = 4\,000\,000 + 104\,000 + 676 = 4\,104\,676$, donc
$$ N = 4\,104\,676 + 2026 + 1 = 4\,106\,703. $$
L'inverse de $2026$ modulo $N$ est $2026^2 = 4\,104\,676$. Comme $0 \leqslant 4\,104\,676 < 4\,106\,703$, l'unique entier $u \in \{0, \ldots, N - 1\}$ tel que $2026u \equiv 1 \pmod{N}$ est
$$ u = 4\,104\,676. $$
Vérification : $2026 \times 4\,104\,676 = 8\,316\,073\,576$ et $4\,106\,703 \times 2025 = 8\,316\,073\,575$, le reste est bien $1$.`,
          skills: ["Inverse modulaire", "Bézout", "Gauss", "Calcul"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour $n = 12$, on a $N = 157$. En utilisant le résultat de la question 9, déterminer l'unique entier $x \in \{0\,;\,1\,;\,\ldots\,;\,156\}$ tel que $12x \equiv 1 \pmod{157}$.`,
          answer: { type: "numeric", value: 144, tolerance: 0 },
          points: 2,
          solution: r`Pour $n = 12$, on a $N = 12^2 + 12 + 1 = 144 + 12 + 1 = 157$. La question 9 affirme que $n^2 = 12^2 = 144$ est un inverse de $12$ modulo $N = 157$. Vérifions-le directement :
$$ 12 \times 144 = 1728 = 11 \times 157 + 1, $$
car $11 \times 157 = 1727$. Ainsi $12 \times 144 \equiv 1 \pmod{157}$.

Comme $0 \leqslant 144 < 157$, l'entier $x = 144$ appartient bien à $\{0, \ldots, 156\}$. Il est unique d'après le théorème de Gauss : si $12x \equiv 12 \times 144 \pmod{157}$, alors $157 \mid 12(x - 144)$ et, comme $157$ est premier et ne divise pas $12$, $157 \mid (x - 144)$ ; deux entiers de $\{0, \ldots, 156\}$ congrus modulo $157$ sont égaux. La solution cherchée est donc $x = 144$.`,
          skills: ["Inverse modulaire", "Congruences", "Gauss"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour tout entier $n \geqslant 2$, on pose $N = n^2 + n + 1$. Quelles affirmations sont vraies concernant la congruence $n x \equiv 1 \pmod{N}$ ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`La congruence $n x \equiv 1 \pmod{N}$ admet une unique solution dans $\{0\,;\,1\,;\,\ldots\,;\,N - 1\}$.`,
            r`Toute solution $x$ vérifie $x \equiv n^2 \pmod{N}$.`,
            r`Toute solution $x$ vérifie $x \equiv -n - 1 \pmod{N}$.`,
            r`Toute solution $x$ vérifie $x \equiv n + 1 \pmod{N}$.`,
            r`Toute solution $x$ vérifie $x \equiv -n^2 \pmod{N}$.`,
          ],
          points: 2,
          solution: r`Reprenons les résultats établis aux questions précédentes et testons chaque affirmation.

- **Affirmation 1 (vraie).** On a $n^3 - 1 = (n - 1)(n^2 + n + 1) = (n - 1)N$, donc $n \times n^2 \equiv 1 \pmod{N}$ : un inverse de $n$ modulo $N$ existe. Si $x$ et $x'$ sont deux inverses de $n$ modulo $N$, alors $n(x - x') \equiv 1 - 1 = 0 \pmod{N}$. Or $\operatorname{PGCD}(n, N) = 1$, car tout diviseur commun à $n$ et à $N$ divise $N - n(n + 1) = 1$ ; le théorème de Gauss donne donc $N \mid (x - x')$. Il y a ainsi une unique solution dans $\{0, \ldots, N - 1\}$.
- **Affirmation 2 (vraie).** C'est exactement le résultat de la question 9 : $n \times n^2 \equiv 1 \pmod{N}$.
- **Affirmation 3 (vraie).** Calculons $n(-n - 1) = -n^2 - n = -(N - 1) = 1 - N \equiv 1 \pmod{N}$. L'entier $-n - 1$ est donc aussi un inverse de $n$ modulo $N$. On retrouve d'ailleurs l'égalité $n^2 = N - n - 1 \equiv -n - 1 \pmod{N}$.
- **Affirmation 4 (fausse).** On a $n(n + 1) = n^2 + n = N - 1 \equiv -1 \pmod{N}$. Pour que $n + 1$ soit un inverse de $n$, il faudrait donc $-1 \equiv 1 \pmod{N}$, c'est-à-dire $N \mid 2$. Or $n \geqslant 2$ entraîne $N = n^2 + n + 1 \geqslant 7 > 2$, ce qui est impossible.
- **Affirmation 5 (fausse).** On a $n(-n^2) = -n^3 \equiv -1 \pmod{N}$ puisque $n^3 \equiv 1 \pmod{N}$. Pour que $-n^2$ soit un inverse de $n$, il faudrait $-1 \equiv 1 \pmod{N}$, soit $N \mid 2$, ce qui est impossible car $N \geqslant 7$.

Les affirmations vraies sont donc les affirmations 1, 2 et 3.`,
          skills: ["Inverse modulaire", "Bézout", "Gauss", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
