import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire n°2.
 * Automatismes (inverse modulo 16, reste d'une puissance, équation de
 * congruence, divisibilité de 2^2026 + 1), système de trois congruences
 * et théorème des restes chinois, divisibilité de n² + 4n et d'une somme de carrés.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-congruences-2",
  levelId: "expertes",
  chapterId: "exp-arithmetique-congruences",
  title: "Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes de congruences, résolution d'un système de trois congruences et dénombrement de ses solutions, divisibilité par disjonction de cas et somme de carrés. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Congruences",
    "Système de congruences",
    "Restes chinois",
    "Disjonction de cas",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : inverse, puissances et équation de congruence",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que, pour tous entiers $a$, $b$ et $n$ avec $n \geqslant 2$, l'équation $ax \equiv b \pmod{n}$ admet des solutions si et seulement si $\operatorname{PGCD}(a, n)$ divise $b$ ; dans ce cas, en notant $d = \operatorname{PGCD}(a, n)$, les solutions modulo $n$ sont au nombre de $d$ et s'obtiennent en divisant l'équation par $d$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'inverse de $7$ modulo $16$, c'est-à-dire l'entier $u \in \{1\,;\,2\,;\,\ldots\,;\,15\}$ tel que $7u \equiv 1 \pmod{16}$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.25,
          solution: r`Cherchons $u \in \{1, \ldots, 15\}$ tel que $7u \equiv 1 \pmod{16}$. On remarque que
$$ 7 \times 7 = 49 = 3 \times 16 + 1, $$
donc $7 \times 7 \equiv 1 \pmod{16}$ : l'entier $u = 7$ convient. Comme $7 \in \{1, \ldots, 15\}$, c'est la solution cherchée.

Justifions qu'elle est unique dans cet intervalle : si $7u \equiv 7 \times 7 \pmod{16}$, alors $16 \mid 7(u - 7)$ ; comme $7$ et $16$ sont premiers entre eux, le théorème de Gauss donne $16 \mid (u - 7)$. Or $-6 \leqslant u - 7 \leqslant 8$, donc la seule possibilité est $u - 7 = 0$, soit $u = 7$. L'inverse de $7$ modulo $16$ est $7$ (car $7^2 \equiv 1 \pmod{16}$).`,
          skills: ["Inverse modulaire", "Congruences", "Gauss"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le reste de la division euclidienne de $5^{2026}$ par $8$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les premières puissances de $5$ modulo $8$ :
$$ 5^1 \equiv 5, \qquad 5^2 = 25 = 3 \times 8 + 1 \equiv 1 \pmod{8}. $$
Comme $5^2 \equiv 1 \pmod{8}$, pour tout entier $k$, $5^{2k} = (5^2)^k \equiv 1^k = 1 \pmod{8}$. Ici l'exposant $2026 = 2 \times 1013$ est pair, donc
$$ 5^{2026} = (5^2)^{1013} \equiv 1^{1013} = 1 \pmod{8}. $$
Le reste de la division euclidienne de $5^{2026}$ par $8$ est donc $1$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le nombre de solutions dans $\{0\,;\,1\,;\,\ldots\,;\,14\}$ de l'équation $6x \equiv 9 \pmod{15}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`On a $\operatorname{PGCD}(6, 15) = 3$. Or $3$ divise $9$, donc l'équation admet des solutions, et il y en a exactement $d = 3$ modulo $15$.

Divisons les deux membres de la congruence $6x \equiv 9 \pmod{15}$ et le module par $3$. On obtient l'équation équivalente
$$ 2x \equiv 3 \pmod{5}. $$
Comme $2 \times 3 = 6 \equiv 1 \pmod{5}$, l'inverse de $2$ modulo $5$ est $3$ ; en multipliant par $3$ :
$$ x \equiv 3 \times 3 = 9 \equiv 4 \pmod{5}. $$
Les solutions modulo $15$ sont les entiers de $\{0, \ldots, 14\}$ congrus à $4$ modulo $5$, c'est-à-dire
$$ x = 4, \qquad x = 9, \qquad x = 14. $$
Vérifions : $6 \times 4 = 24 \equiv 9 \pmod{15}$ ; $6 \times 9 = 54 \equiv 9 \pmod{15}$ ; $6 \times 14 = 84 \equiv 9 \pmod{15}$. Il y a donc exactement $3$ solutions.`,
          skills: ["Équation de congruence", "PGCD", "Inverse modulaire"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les quatre nombres suivants, lequel divise $2^{2026} + 1$ ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$3$`,
            r`$5$`,
            r`$7$`,
            r`$11$`,
          ],
          points: 1.5,
          solution: r`Étudions $2^{2026} + 1$ modulo chacun des quatre nombres proposés.

- **Modulo $3$.** On a $2 \equiv -1 \pmod{3}$, donc $2^{2026} \equiv (-1)^{2026} = 1 \pmod{3}$, d'où $2^{2026} + 1 \equiv 2 \pmod{3}$ : $3$ ne divise pas $2^{2026} + 1$.
- **Modulo $5$.** Les puissances de $2$ modulo $5$ sont $2, 4, 3, 1$ (période $4$). Comme $2026 = 4 \times 506 + 2$, on a $2^{2026} \equiv 2^2 = 4 \pmod{5}$, donc $2^{2026} + 1 \equiv 4 + 1 = 5 \equiv 0 \pmod{5}$ : $5$ divise $2^{2026} + 1$.
- **Modulo $7$.** Les puissances de $2$ modulo $7$ sont $2, 4, 1$ (période $3$). Comme $2026 = 3 \times 675 + 1$, on a $2^{2026} \equiv 2^1 = 2 \pmod{7}$, donc $2^{2026} + 1 \equiv 3 \pmod{7}$ : $7$ ne divise pas $2^{2026} + 1$.
- **Modulo $11$.** Par le petit théorème de Fermat, $2^{10} \equiv 1 \pmod{11}$ puisque $11$ est premier et ne divise pas $2$. Or $2026 = 10 \times 202 + 6$, donc $2^{2026} \equiv 2^6 = 64 \equiv 9 \pmod{11}$, d'où $2^{2026} + 1 \equiv 10 \pmod{11}$ : $11$ ne divise pas $2^{2026} + 1$.

Le seul diviseur parmi les propositions est $5$.`,
          skills: ["Congruences", "Puissances", "Petit théorème de Fermat", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un système de trois congruences",
      statement: r`On considère le système de congruences suivant, où $n$ désigne un entier relatif :
$$ (S) : \qquad \begin{cases} n \equiv 2 \pmod{5} \\ n \equiv 3 \pmod{7} \\ n \equiv 4 \pmod{9} \end{cases} $$
On rappelle que les entiers $5$, $7$ et $9$ sont deux à deux premiers entre eux, et que le théorème des restes chinois assure alors l'existence d'une unique solution modulo $5 \times 7 \times 9 = 315$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le plus petit entier naturel non nul solution des deux premières congruences du système $(S)$ : $n \equiv 2 \pmod{5}$ et $n \equiv 3 \pmod{7}$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.5,
          solution: r`La congruence $n \equiv 2 \pmod{5}$ signifie qu'il existe $k \in \mathbb{Z}$ tel que
$$ n = 2 + 5k. $$
Reportons dans la seconde congruence $n \equiv 3 \pmod{7}$ :
$$ 2 + 5k \equiv 3 \pmod{7} \iff 5k \equiv 1 \pmod{7}. $$
Comme $5 \times 3 = 15 \equiv 1 \pmod{7}$, l'entier $3$ est l'inverse de $5$ modulo $7$. En multipliant par $3$ :
$$ k \equiv 3 \pmod{7}. $$
Il existe donc $t \in \mathbb{Z}$ tel que $k = 3 + 7t$, d'où
$$ n = 2 + 5(3 + 7t) = 17 + 35t. $$
Les entiers vérifiant les deux premières congruences sont donc les entiers $n \equiv 17 \pmod{35}$. Le plus petit entier naturel non nul est $n = 17$. Vérification : $17 = 3 \times 5 + 2$ et $17 = 2 \times 7 + 3$.`,
          skills: ["Système de congruences", "Substitution", "Inverse modulaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En utilisant le résultat de la question 5, déterminer le plus petit entier naturel non nul solution du système complet $(S)$.`,
          answer: { type: "numeric", value: 157, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 5, la condition « $n \equiv 2 \pmod{5}$ et $n \equiv 3 \pmod{7}$ » équivaut à $n \equiv 17 \pmod{35}$ : il existe $s \in \mathbb{Z}$ tel que
$$ n = 17 + 35s. $$
Reportons dans la troisième congruence $n \equiv 4 \pmod{9}$ :
$$ 17 + 35s \equiv 4 \pmod{9}. $$
Or $17 = 9 + 8 \equiv 8 \equiv -1 \pmod{9}$ et $35 = 3 \times 9 + 8 \equiv 8 \equiv -1 \pmod{9}$. Donc
$$ -1 - s \equiv 4 \pmod{9} \iff -s \equiv 5 \pmod{9} \iff s \equiv -5 \equiv 4 \pmod{9}. $$
Ainsi $s = 4 + 9u$ avec $u \in \mathbb{Z}$, d'où
$$ n = 17 + 35(4 + 9u) = 17 + 140 + 315u = 157 + 315u. $$
Les solutions de $(S)$ sont donc exactement les entiers $n \equiv 157 \pmod{315}$. Le plus petit entier naturel non nul solution est obtenu pour $u = 0$ (pour $u = -1$, on obtient $157 - 315 = -158 < 0$) : c'est $n = 157$.

Vérification : $157 = 31 \times 5 + 2$ ; $157 = 22 \times 7 + 3$ ; $157 = 17 \times 9 + 4$. Les trois congruences sont bien vérifiées.`,
          skills: ["Système de congruences", "Restes chinois", "Substitution"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer le plus grand entier naturel $n \leqslant 2026$ solution du système $(S)$.`,
          answer: { type: "numeric", value: 1732, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 6, les solutions de $(S)$ sont les entiers $n = 157 + 315u$ avec $u \in \mathbb{Z}$. On cherche le plus grand d'entre eux vérifiant $n \leqslant 2026$. La condition s'écrit
$$ 157 + 315u \leqslant 2026 \iff 315u \leqslant 1869 \iff u \leqslant \frac{1869}{315}. $$
Or $315 \times 5 = 1575$ et $315 \times 6 = 1890$, donc $1869 = 5 \times 315 + 294$, d'où $\dfrac{1869}{315} = 5 + \dfrac{294}{315}$. Comme $u$ est entier, $u \leqslant 5$. La plus grande solution est donc obtenue pour $u = 5$ :
$$ n = 157 + 315 \times 5 = 157 + 1575 = 1732. $$
L'entier suivant serait $1732 + 315 = 2047 > 2026$. Le plus grand entier naturel $n \leqslant 2026$ solution de $(S)$ est donc $1732$.`,
          skills: ["Système de congruences", "Encadrement", "Arithmétique"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les quatre affirmations suivantes concernant les solutions du système $(S)$, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 3] },
          options: [
            r`Les solutions de $(S)$ sont exactement les entiers $n = 157 + 315k$ avec $k \in \mathbb{Z}$.`,
            r`L'entier $2047$ est une solution de $(S)$.`,
            r`Il y a exactement $7$ solutions de $(S)$ dans $\{1\,;\,\ldots\,;\,2026\}$.`,
            r`La somme des solutions de $(S)$ comprises entre $1$ et $2026$ vaut $5667$.`,
          ],
          points: 1.75,
          solution: r`D'après la question 6, les solutions de $(S)$ sont exactement les entiers $n = 157 + 315k$ avec $k \in \mathbb{Z}$ : l'affirmation 1 est vraie.

Pour $k = 6$, on obtient $n = 157 + 315 \times 6 = 157 + 1890 = 2047$. L'entier $2047$ est donc bien solution de $(S)$ (d'ailleurs $2047 \equiv 2 \pmod{5}$, $2047 \equiv 3 \pmod{7}$ et $2047 \equiv 4 \pmod{9}$) : l'affirmation 2 est vraie.

Les solutions dans $\{1, \ldots, 2026\}$ correspondent aux valeurs de $k$ telles que $1 \leqslant 157 + 315k \leqslant 2026$. On a vu à la question 7 que $k \leqslant 5$ ; pour $k = 0$, $n = 157 \geqslant 1$, et pour $k \leqslant -1$, $n \leqslant 157 - 315 = -158 < 0$. Les valeurs possibles de $k$ sont donc $0, 1, 2, 3, 4, 5$, soit $6$ solutions :
$$ 157, \quad 472, \quad 787, \quad 1102, \quad 1417, \quad 1732. $$
Il y a $6$ solutions et non $7$ : l'affirmation 3 est fausse.

Calculons la somme de ces six solutions. Il s'agit de la somme des six premiers termes d'une suite arithmétique de raison $315$ :
$$ S = 6 \times \frac{157 + 1732}{2} = 3 \times 1889 = 5667. $$
L'affirmation 4 est vraie.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Système de congruences", "Somme arithmétique", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Divisions euclidiennes et divisibilité d'expressions",
      statement: r`Cet exercice étudie la divisibilité de deux expressions polynômiales à l'aide des restes de la division euclidienne. On rappelle que, si un entier naturel $m$ divise un entier $a$, il divise tout multiple de $a$ et toute somme contenant $a$ en facteur.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer les entiers $n$ tels que $8$ divise $n^2 + 4n$, puis en déduire combien d'entiers $n$ vérifient $1 \leqslant n \leqslant 1000$ et $8 \mid (n^2 + 4n)$.`,
          answer: { type: "numeric", value: 250, tolerance: 0 },
          points: 2.75,
          solution: r`Étudions la parité de $n$.

**Si $n$ est impair**, alors $n = 2k + 1$, donc $n^2 \equiv 1 \pmod{8}$ (car $(2k+1)^2 = 4k(k+1) + 1$ et $k(k+1)$ est pair, donc $4k(k+1)$ est divisible par $8$). Par ailleurs $4n = 4(2k+1) \equiv 4 \pmod{8}$. Ainsi
$$ n^2 + 4n \equiv 1 + 4 = 5 \pmod{8}, $$
donc $8$ ne divise pas $n^2 + 4n$.

**Si $n$ est pair**, écrivons $n = 2m$. Alors
$$ n^2 + 4n = 4m^2 + 8m = 4m(m + 2). $$
Comme $m$ et $m + 2$ ont la même parité, le produit $m(m+2)$ est pair si et seulement si $m$ est pair. Donc $8 \mid (n^2 + 4n)$ si et seulement si $m$ est pair, c'est-à-dire si et seulement si $n$ est divisible par $4$.

Les entiers solutions sont donc les multiples de $4$. Entre $1$ et $1000$, ils s'écrivent $4k$ avec $1 \leqslant k \leqslant 250$. Il y a donc $250$ entiers $n$ tels que $8 \mid (n^2 + 4n)$.

Contrôle : pour $n = 4$, $n^2 + 4n = 16 + 16 = 32$ est divisible par $8$ ; pour $n = 8$, $64 + 32 = 96 = 12 \times 8$ ; pour $n = 2$, $4 + 8 = 12$ ne l'est pas.`,
          skills: ["Disjonction de cas", "Division euclidienne", "Divisibilité"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Montrer que, pour tout entier naturel $n$, le produit $n(n+1)(2n+1)$ est divisible par $6$. En déduire le reste de la division euclidienne de la somme $1^2 + 2^2 + \cdots + 2026^2$ par $6$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2.75,
          solution: r`**Divisibilité par $6$.** Le produit $n(n+1)$ est le produit de deux entiers consécutifs, donc il est pair : $2 \mid n(n+1)$, et donc $2 \mid n(n+1)(2n+1)$.

Pour la divisibilité par $3$, distinguons les cas selon le reste de $n$ modulo $3$ :
- si $n \equiv 0 \pmod{3}$, alors $3 \mid n$ ;
- si $n \equiv 1 \pmod{3}$, alors $n + 2 \equiv 0$, mais ici c'est $2n + 1 \equiv 2 + 1 = 3 \equiv 0 \pmod{3}$, donc $3 \mid (2n+1)$ ;
- si $n \equiv 2 \equiv -1 \pmod{3}$, alors $n + 1 \equiv 0 \pmod{3}$.

Dans tous les cas, $3$ divise $n(n+1)(2n+1)$. Comme $2$ et $3$ sont premiers entre eux, $6 \mid n(n+1)(2n+1)$. (On reconnaît le numérateur de la formule $1^2 + \cdots + n^2 = \dfrac{n(n+1)(2n+1)}{6}$, ce qui prouve au passage que cette somme est un entier.)

**Reste de la somme modulo $6$.** Il n'est pas licite de diviser une congruence par $6$ ; procédons plutôt par blocs de $6$ termes. Pour $k \in \mathbb{N}$, calculons $k^2$ modulo $6$ selon le reste de $k$ modulo $6$ :
$$ 0^2 \equiv 0, \quad 1^2 \equiv 1, \quad 2^2 \equiv 4, \quad 3^2 \equiv 3, \quad 4^2 \equiv 4, \quad 5^2 \equiv 1 \pmod{6}. $$
La somme des carrés des six restes vaut $0 + 1 + 4 + 3 + 4 + 1 = 13 \equiv 1 \pmod{6}$. Ainsi, la somme des carrés de six entiers consécutifs est toujours congrue à $1$ modulo $6$.

Or $2026 = 6 \times 337 + 4$. La somme $1^2 + \cdots + 2026^2$ se décompose donc en $337$ blocs de $6$ carrés consécutifs (de $1^2$ à $2022^2$) et quatre termes restants $2023^2 + 2024^2 + 2025^2 + 2026^2$. Les quatre derniers restes modulo $6$ sont $2023 \equiv 1$, $2024 \equiv 2$, $2025 \equiv 3$, $2026 \equiv 4$, donc la somme restante est congrue à
$$ 1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30 \equiv 0 \pmod{6}. $$
Au total,
$$ 1^2 + 2^2 + \cdots + 2026^2 \equiv 337 \times 1 + 0 = 337 \equiv 1 \pmod{6} $$
(car $337 = 6 \times 56 + 1$). Le reste de la division euclidienne de la somme par $6$ est donc $1$.`,
          skills: ["Divisibilité", "Disjonction de cas", "Somme de carrés", "Congruences"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Combien y a-t-il d'entiers $n$ tels que $1 \leqslant n \leqslant 100$ et $7$ divise $n^2 + n + 1$ ?`,
          answer: { type: "numeric", value: 29, tolerance: 0 },
          points: 2.5,
          solution: r`Étudions les restes de $n^2 + n + 1$ modulo $7$ lorsque $n$ parcourt les restes $0, 1, 2, 3, 4, 5, 6$ :
$$ \begin{array}{c|ccccccc} n \bmod 7 & 0 & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline n^2 + n + 1 \bmod 7 & 1 & 3 & 7 \equiv 0 & 13 \equiv 6 & 21 \equiv 0 & 31 \equiv 3 & 43 \equiv 1 \end{array} $$
Ainsi, $7 \mid (n^2 + n + 1)$ si et seulement si $n \equiv 2 \pmod{7}$ ou $n \equiv 4 \pmod{7}$.

Comptons les entiers $n \in \{1, \ldots, 100\}$ dans chacune de ces classes.
- $n \equiv 2 \pmod{7}$ : les entiers $2, 9, 16, \ldots$ s'écrivent $2 + 7k$ avec $k \geqslant 0$ et $2 + 7k \leqslant 100 \iff 7k \leqslant 98 \iff k \leqslant 14$. Il y en a donc $15$ (de $k = 0$ à $k = 14$, le dernier étant $100$).
- $n \equiv 4 \pmod{7}$ : les entiers $4 + 7k$ avec $k \geqslant 0$ et $4 + 7k \leqslant 100 \iff 7k \leqslant 96 \iff k \leqslant 13$ (car $7 \times 13 = 91$ et $7 \times 14 = 98$). Il y en a donc $14$ (le dernier est $95$).

Ces deux classes sont disjointes, donc le nombre cherché est $15 + 14 = 29$.`,
          skills: ["Congruences", "Disjonction de cas", "Dénombrement"],
        },
      ],
    },
  ],
};

export default exam;
