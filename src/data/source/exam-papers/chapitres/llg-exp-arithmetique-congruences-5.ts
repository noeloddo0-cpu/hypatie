import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire n°5.
 * Défi grand lycée : automatismes exigeants, système de congruences non
 * premier entre eux, divisibilité de n⁵ - n par 30, et infinité de nombres
 * premiers congrus à 3 modulo 4 avec une question « pour aller plus loin ».
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-congruences-5",
  levelId: "expertes",
  chapterId: "exp-arithmetique-congruences",
  title: "Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants sur les puissances et les équations de congruence, système de congruences non premier entre eux, divisibilité de n⁵ − n par 30, infinité de nombres premiers congrus à 3 modulo 4 et question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Congruences",
    "Système de congruences",
    "Nombres premiers",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants",
      statement: r`Cet exercice comporte trois questions indépendantes. On rappelle que, pour tous entiers $a$, $b$ et $n \geqslant 2$, l'équation $ax \equiv b \pmod{n}$ admet des solutions si et seulement si $d = \operatorname{PGCD}(a, n)$ divise $b$, et qu'elle en admet alors exactement $d$ modulo $n$. On rappelle aussi que, si $a \equiv b \pmod{n}$, alors $a^k \equiv b^k \pmod{n}$ pour tout entier $k \geqslant 1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le reste de la division euclidienne de $2^{2026}$ par $15$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les puissances de $2$ modulo $15$. On a
$$ 2^1 = 2, \qquad 2^2 = 4, \qquad 2^3 = 8, \qquad 2^4 = 16 \equiv 1 \pmod{15}. $$
Comme $2^4 \equiv 1 \pmod{15}$, effectuons la division euclidienne de $2026$ par $4$ :
$$ 2026 = 4 \times 506 + 2. $$
Alors
$$ 2^{2026} = (2^4)^{506} \times 2^2 \equiv 1^{506} \times 4 = 4 \pmod{15}. $$
Comme $0 \leqslant 4 < 15$, le reste de la division euclidienne de $2^{2026}$ par $15$ est $4$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le nombre de solutions dans $\{0\,;\,1\,;\,\ldots\,;\,34\}$ de l'équation $14x \equiv 21 \pmod{35}$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`On a $\operatorname{PGCD}(14, 35) = 7$. Or $7$ divise $21$, donc l'équation admet des solutions, et il y en a exactement $d = 7$ modulo $35$.

Divisons par $7$ les deux membres de la congruence et le module. Pour tout entier $x$,
$$ 14x \equiv 21 \pmod{35} \iff 35 \mid (14x - 21) \iff 35 \mid 7(2x - 3) \iff 5 \mid (2x - 3), $$
ce qui équivaut à $2x \equiv 3 \pmod{5}$. Comme $2 \times 3 = 6 \equiv 1 \pmod{5}$, l'inverse de $2$ modulo $5$ est $3$. En multipliant par $3$ :
$$ x \equiv 3 \times 3 = 9 \equiv 4 \pmod{5}. $$
Les solutions modulo $35$ sont donc les entiers de $\{0, \ldots, 34\}$ congrus à $4$ modulo $5$, c'est-à-dire
$$ x = 4, \quad 9, \quad 14, \quad 19, \quad 24, \quad 29, \quad 34. $$
Vérifions les deux extrêmes : $14 \times 4 = 56 = 35 + 21$ et $14 \times 34 = 476 = 13 \times 35 + 21$. Il y a donc exactement $7$ solutions.`,
          skills: ["Équation de congruence", "PGCD", "Inverse modulaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq congruences suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [1, 2, 4] },
          options: [
            r`$2^{2026} \equiv 4 \pmod{7}$`,
            r`$3^{2026} \equiv 9 \pmod{10}$`,
            r`$7^{2026} \equiv 9 \pmod{10}$`,
            r`$5^{2026} \equiv 5 \pmod{8}$`,
            r`$11^{2026} \equiv 1 \pmod{10}$`,
          ],
          points: 1.5,
          solution: r`Étudions chacune des cinq congruences.

- **Première congruence (fausse).** On a $2^3 = 8 \equiv 1 \pmod{7}$. Or $2026 = 3 \times 675 + 1$, donc
$$ 2^{2026} = (2^3)^{675} \times 2^1 \equiv 2 \pmod{7}. $$
Comme $2 \not\equiv 4 \pmod{7}$, la congruence $2^{2026} \equiv 4 \pmod{7}$ est fausse.
- **Deuxième congruence (vraie).** On a $3^2 = 9$ et $3^4 = 81 \equiv 1 \pmod{10}$. Comme $2026 = 4 \times 506 + 2$,
$$ 3^{2026} = (3^4)^{506} \times 3^2 \equiv 9 \pmod{10}. $$
- **Troisième congruence (vraie).** On a $7^2 = 49 \equiv 9 \pmod{10}$, donc $7^4 \equiv 9^2 = 81 \equiv 1 \pmod{10}$. Avec $2026 = 4 \times 506 + 2$,
$$ 7^{2026} = (7^4)^{506} \times 7^2 \equiv 9 \pmod{10}. $$
- **Quatrième congruence (fausse).** On a $5^2 = 25 \equiv 1 \pmod{8}$. Comme $2026 = 2 \times 1013$,
$$ 5^{2026} = (5^2)^{1013} \equiv 1^{1013} = 1 \pmod{8}. $$
Or $1 \not\equiv 5 \pmod{8}$, donc la congruence est fausse.
- **Cinquième congruence (vraie).** Comme $11 \equiv 1 \pmod{10}$, on a $11^{2026} \equiv 1^{2026} = 1 \pmod{10}$.

Les congruences vraies sont donc les deuxième, troisième et cinquième.`,
          skills: ["Congruences", "Puissances", "Cycle", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un système de congruences non premier entre eux",
      statement: r`On considère le système de congruences
$$ (S) : \qquad \begin{cases} n \equiv 3 \pmod{6} \\ n \equiv 5 \pmod{8} \end{cases} $$
où $n$ désigne un entier relatif. Contrairement au cas du théorème des restes chinois, les modules $6$ et $8$ ne sont pas premiers entre eux : leur PGCD vaut $2$. On remarque que $3 \equiv 5 \pmod{2}$, ce qui assure la compatibilité des deux congruences.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel non nul solution du système $(S)$.`,
          answer: { type: "numeric", value: 21, tolerance: 0 },
          points: 1.5,
          solution: r`La première congruence $n \equiv 3 \pmod{6}$ signifie qu'il existe $k \in \mathbb{Z}$ tel que
$$ n = 3 + 6k. $$
Reportons cette expression dans la seconde congruence $n \equiv 5 \pmod{8}$ :
$$ 3 + 6k \equiv 5 \pmod{8} \iff 6k \equiv 2 \pmod{8}. $$
Or $8 \mid (6k - 2) \iff 8 \mid 2(3k - 1) \iff 4 \mid (3k - 1)$, ce qui équivaut à $3k \equiv 1 \pmod{4}$. Comme $3 \times 3 = 9 \equiv 1 \pmod{4}$, l'inverse de $3$ modulo $4$ est $3$, donc
$$ k \equiv 3 \pmod{4}. $$
Ainsi $k = 3 + 4t$ avec $t \in \mathbb{Z}$, et
$$ n = 3 + 6(3 + 4t) = 3 + 18 + 24t = 21 + 24t. $$
Réciproquement, pour tout $t \in \mathbb{Z}$, l'entier $21 + 24t$ vérifie $21 + 24t \equiv 3 \pmod{6}$ et $21 + 24t \equiv 21 \equiv 5 \pmod{8}$. Les solutions de $(S)$ sont donc exactement les entiers $n \equiv 21 \pmod{24}$.

Le plus petit entier naturel non nul solution est obtenu pour $t = 0$ (pour $t = -1$, on obtient $21 - 24 = -3 < 0$) : c'est $n = 21$.`,
          skills: ["Système de congruences", "Substitution", "Inverse modulaire"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le nombre de solutions du système $(S)$ dans $\{1\,;\,2\,;\,\ldots\,;\,2026\}$.`,
          answer: { type: "numeric", value: 84, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 4, les solutions de $(S)$ sont exactement les entiers
$$ n = 21 + 24t, \qquad t \in \mathbb{Z}. $$
Cherchons les entiers $t$ tels que $1 \leqslant 21 + 24t \leqslant 2026$. Si $t \leqslant -1$, alors $n \leqslant 21 - 24 = -3 < 1$, ce qui est exclu. On a donc $t \geqslant 0$. La seconde inégalité donne
$$ 21 + 24t \leqslant 2026 \iff 24t \leqslant 2005 \iff t \leqslant \frac{2005}{24}. $$
Or $24 \times 83 = 1992$ et $24 \times 84 = 2016$, donc $2005 = 83 \times 24 + 13$ et $0 \leqslant t \leqslant 83$ (car $t$ est entier).

Il y a donc $83 - 0 + 1 = 84$ valeurs de $t$, soit $84$ solutions. La plus petite est $n = 21$ et la plus grande est $n = 21 + 24 \times 83 = 21 + 1992 = 2013$ ; la suivante serait $2013 + 24 = 2037 > 2026$.`,
          skills: ["Système de congruences", "Encadrement", "Dénombrement"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que, pour toute solution $n$ du système $(S)$, le reste de la division euclidienne de $n^2$ par $24$ est le même. Déterminer ce reste.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 2.25,
          solution: r`D'après la question 4, toute solution $n$ de $(S)$ vérifie $n \equiv 21 \pmod{24}$. Or la congruence se conserve par élévation au carré : si $n \equiv 21 \pmod{24}$, alors
$$ n^2 \equiv 21^2 \pmod{24}. $$
Calculons $21^2 = 441$ et effectuons la division euclidienne de $441$ par $24$ :
$$ 441 = 24 \times 18 + 9, $$
car $24 \times 18 = 432$ et $432 + 9 = 441$. Ainsi $n^2 \equiv 9 \pmod{24}$ pour toute solution $n$ de $(S)$.

On peut aussi écrire $21 \equiv -3 \pmod{24}$, d'où $n^2 \equiv (-3)^2 = 9 \pmod{24}$. Comme $0 \leqslant 9 < 24$, le reste de la division euclidienne de $n^2$ par $24$ est $9$, pour toute solution $n$ du système.`,
          skills: ["Système de congruences", "Congruences", "Division euclidienne"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Diviser n⁵ − n par 30",
      statement: r`On rappelle que, si un entier est divisible par $2$, par $3$ et par $5$, alors il est divisible par $30$, car ces trois entiers sont deux à deux premiers entre eux. On rappelle aussi que, si $a \equiv b \pmod{m}$, alors $a^k \equiv b^k \pmod{m}$ pour tout entier $k \geqslant 1$.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Montrer que, pour tout entier naturel $n$, l'entier $n^5 - n$ est divisible par $30$. En déduire le reste de la division euclidienne de $2027^5$ par $30$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 2,
          solution: r`Factorisons $n^5 - n$ :
$$ n^5 - n = n(n^4 - 1) = n(n^2 - 1)(n^2 + 1) = n(n - 1)(n + 1)(n^2 + 1). $$
Montrons que $2$, $3$ et $5$ divisent ce produit.

- **Divisibilité par $2$.** Le produit $n(n - 1)$ est le produit de deux entiers consécutifs : l'un des deux est pair, donc $2 \mid n(n - 1)(n + 1)(n^2 + 1)$.
- **Divisibilité par $3$.** Parmi les trois entiers consécutifs $n - 1$, $n$ et $n + 1$, l'un est divisible par $3$. Donc $3 \mid n(n - 1)(n + 1)(n^2 + 1)$.
- **Divisibilité par $5$.** Étudions le reste de $n$ modulo $5$.
  - Si $n \equiv 0 \pmod{5}$, alors $5 \mid n$.
  - Si $n \equiv 1 \pmod{5}$, alors $5 \mid (n - 1)$ ; si $n \equiv 4 \equiv -1 \pmod{5}$, alors $5 \mid (n + 1)$.
  - Si $n \equiv 2$ ou $n \equiv 3 \equiv -2 \pmod{5}$, alors $n^2 \equiv 4 \pmod{5}$, donc $n^2 + 1 \equiv 5 \equiv 0 \pmod{5}$ et $5 \mid (n^2 + 1)$.

Dans tous les cas, $5$ divise le produit. Comme $2$, $3$ et $5$ sont deux à deux premiers entre eux, on conclut que $30 \mid (n^5 - n)$ pour tout entier naturel $n$.

On en déduit que, pour tout entier $n$, $n^5 \equiv n \pmod{30}$. En particulier, $2027^5 \equiv 2027 \pmod{30}$. Or $2027 = 30 \times 67 + 17$, donc $2027 \equiv 17 \pmod{30}$, et finalement
$$ 2027^5 \equiv 17 \pmod{30}. $$
Comme $0 \leqslant 17 < 30$, le reste de la division euclidienne de $2027^5$ par $30$ est $17$.`,
          skills: ["Divisibilité", "Disjonction de cas", "Congruences", "Gauss"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le reste de la division euclidienne de $2026^{2026}$ par $30$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.5,
          solution: r`Effectuons la division euclidienne de $2026$ par $30$ :
$$ 2026 = 30 \times 67 + 16, $$
donc $2026 \equiv 16 \pmod{30}$. En élevant à la puissance $2026$ :
$$ 2026^{2026} \equiv 16^{2026} \pmod{30}. $$
Or $16^2 = 256 = 30 \times 8 + 16 \equiv 16 \pmod{30}$. Montrons par récurrence sur $k \geqslant 1$ que $16^k \equiv 16 \pmod{30}$. La propriété est vraie pour $k = 1$. Si $16^k \equiv 16 \pmod{30}$, alors
$$ 16^{k+1} = 16^k \times 16 \equiv 16 \times 16 = 16^2 \equiv 16 \pmod{30}. $$
La propriété est donc vraie pour tout $k \geqslant 1$, et en particulier pour $k = 2026$ :
$$ 2026^{2026} \equiv 16^{2026} \equiv 16 \pmod{30}. $$
Comme $0 \leqslant 16 < 30$, le reste de la division euclidienne de $2026^{2026}$ par $30$ est $16$.`,
          skills: ["Congruences", "Puissances", "Récurrence"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1] },
          options: [
            r`Pour tout entier naturel $n$, on a $n^5 \equiv n \pmod{2}$, $n^5 \equiv n \pmod{3}$ et $n^5 \equiv n \pmod{5}$.`,
            r`Pour tout entier naturel $n$, $30$ divise $n^5 - n$.`,
            r`Il existe un entier naturel $n$ tel que $n^5 - n \equiv 6 \pmod{30}$.`,
            r`Pour tout entier naturel $n$, $60$ divise $n^5 - n$.`,
          ],
          points: 1.5,
          solution: r`Analysons chaque affirmation à l'aide de la question 7.

- **Affirmation 1 (vraie).** La démonstration de la question 7 établit que, pour tout entier naturel $n$, les nombres $2$, $3$ et $5$ divisent $n^5 - n$. Cela signifie exactement que $n^5 \equiv n \pmod{2}$, $n^5 \equiv n \pmod{3}$ et $n^5 \equiv n \pmod{5}$.
- **Affirmation 2 (vraie).** C'est le résultat de la question 7 : $30 \mid (n^5 - n)$ pour tout entier naturel $n$.
- **Affirmation 3 (fausse).** D'après l'affirmation 2, pour tout entier naturel $n$, $n^5 - n \equiv 0 \pmod{30}$. Or $6 \not\equiv 0 \pmod{30}$, donc aucune valeur de $n$ ne peut donner $n^5 - n \equiv 6 \pmod{30}$.
- **Affirmation 4 (fausse).** Il suffit de trouver un contre-exemple. Pour $n = 2$,
$$ 2^5 - 2 = 32 - 2 = 30, $$
qui n'est pas divisible par $60$. L'affirmation « pour tout entier naturel $n$, $60$ divise $n^5 - n$ » est donc fausse.

Les affirmations vraies sont les affirmations 1 et 2.`,
          skills: ["Divisibilité", "Congruences", "Contre-exemple", "Multi"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Une infinité de nombres premiers congrus à 3 modulo 4",
      statement: r`On rappelle que tout entier $N \geqslant 2$ admet au moins un diviseur premier, et que tout nombre premier $p \geqslant 3$ est impair, donc congru à $1$ ou à $3$ modulo $4$. On rappelle aussi que le produit de deux entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$, et que le produit d'un entier congru à $3$ modulo $4$ par un entier congru à $1$ modulo $4$ est congru à $3$ modulo $4$. Le but de cet exercice est d'étudier l'infinité des nombres premiers congrus à $3$ modulo $4$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Démontrer qu'il existe une infinité de nombres premiers congrus à $3$ modulo $4$. En déduire le nombre de nombres premiers inférieurs à $50$ congrus à $3$ modulo $4$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`**Démonstration de l'infinité.** Raisonnons par l'absurde et supposons qu'il n'existe qu'un nombre fini de nombres premiers congrus à $3$ modulo $4$. Notons-les $p_1, p_2, \ldots, p_k$ (la liste n'est pas vide car $3$ est premier et $3 \equiv 3 \pmod{4}$). Posons
$$ N = 4p_1p_2 \cdots p_k - 1. $$
Alors $N \geqslant 4 \times 3 - 1 = 11 > 1$. De plus, $4p_1 \cdots p_k$ est pair, donc $N$ est impair ; enfin $N \equiv -1 \equiv 3 \pmod{4}$.

Soit $q$ un diviseur premier de $N$ (il en existe au moins un). Comme $N$ est impair, $q$ est impair, donc $q \equiv 1$ ou $q \equiv 3 \pmod{4}$. Si tous les diviseurs premiers de $N$ étaient congrus à $1$ modulo $4$, alors $N$, qui est leur produit (comptés avec leur multiplicité), serait congru à $1$ modulo $4$, ce qui contredit $N \equiv 3 \pmod{4}$. Il existe donc un diviseur premier $q$ de $N$ tel que $q \equiv 3 \pmod{4}$.

Or $q$ ne peut être égal à aucun des $p_i$ : pour chaque $i$, on a $N = 4p_1 \cdots p_k - 1 \equiv -1 \pmod{p_i}$, donc $p_i$ ne divise pas $N$. Ainsi $q$ est un nombre premier congru à $3$ modulo $4$ qui ne figure pas dans la liste supposée complète : c'est une contradiction. Il existe donc une infinité de nombres premiers congrus à $3$ modulo $4$.

**Nombre de nombres premiers inférieurs à $50$ congrus à $3$ modulo $4$.** Les entiers naturels inférieurs à $50$ congrus à $3$ modulo $4$ sont
$$ 3,\ 7,\ 11,\ 15,\ 19,\ 23,\ 27,\ 31,\ 35,\ 39,\ 43,\ 47. $$
Parmi eux, $15 = 3 \times 5$, $27 = 3^3$, $35 = 5 \times 7$ et $39 = 3 \times 13$ ne sont pas premiers. Les autres sont premiers : $3$, $7$, $11$, $19$, $23$, $31$, $43$ et $47$ (pour $43$ et $47$, on vérifie qu'ils ne sont divisibles par aucun nombre premier $p \leqslant \sqrt{47} < 7$, c'est-à-dire ni par $2$, ni par $3$, ni par $5$). Il y en a donc $8$.`,
          skills: ["Nombres premiers", "Raisonnement par l'absurde", "Congruences modulo 4", "Dénombrement"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`On prend $p_1 = 3$ et $p_2 = 7$, et on pose $N = 4p_1p_2 - 1$. Justifier que $N \equiv 3 \pmod{4}$ et que $N$ possède au moins un diviseur premier congru à $3$ modulo $4$. Quel est le plus petit diviseur premier de $N$ congru à $3$ modulo $4$ ?`,
          answer: { type: "numeric", value: 83, tolerance: 0 },
          points: 1.75,
          solution: r`On a
$$ N = 4 \times 3 \times 7 - 1 = 84 - 1 = 83. $$
Par construction, $N \equiv -1 \equiv 3 \pmod{4}$. Comme $N = 83 \geqslant 2$, $N$ possède au moins un diviseur premier $q$. Le nombre $N$ est impair, donc $q$ est impair : $q \equiv 1$ ou $q \equiv 3 \pmod{4}$. Si tous les diviseurs premiers de $N$ étaient congrus à $1$ modulo $4$, alors $N$ serait congru à $1$ modulo $4$, ce qui contredit $N \equiv 3 \pmod{4}$. Il existe donc bien un diviseur premier de $N$ congru à $3$ modulo $4$.

Déterminons les diviseurs premiers de $83$. On a $9^2 = 81 < 83 < 100 = 10^2$, donc $\sqrt{83} < 10$ : il suffit de tester les nombres premiers $2$, $3$, $5$ et $7$.
- $83$ est impair, donc $2 \nmid 83$ ;
- la somme des chiffres de $83$ vaut $8 + 3 = 11$, donc $3 \nmid 83$ ;
- $83$ ne se termine ni par $0$ ni par $5$, donc $5 \nmid 83$ ;
- $83 = 7 \times 11 + 6$, donc $7 \nmid 83$.

Ainsi $83$ n'est divisible par aucun nombre premier $p \leqslant \sqrt{83}$ : c'est un nombre premier. Son unique diviseur premier est donc $83$ lui-même, et $83 = 4 \times 20 + 3 \equiv 3 \pmod{4}$. Le plus petit diviseur premier de $N$ congru à $3$ modulo $4$ est donc $83$.`,
          skills: ["Nombres premiers", "Critère de primalité", "Congruences modulo 4"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour aller plus loin. On considère des nombres premiers distincts $p_1$ et $p_2$ congrus à $3$ modulo $4$, et on pose $N = 4p_1p_2 - 1$. Déterminer le plus petit entier $N$ de cette forme qui ne soit pas premier.`,
          answer: { type: "numeric", value: 275, tolerance: 0 },
          points: 1.75,
          solution: r`Quitte à échanger $p_1$ et $p_2$, supposons $p_1 < p_2$. Les nombres premiers congrus à $3$ modulo $4$ sont, dans l'ordre croissant,
$$ 3,\ 7,\ 11,\ 19,\ 23,\ 31, \ldots $$
Si $p_1 \geqslant 7$, alors $p_2 \geqslant 11$ (les deux nombres premiers sont distincts), donc
$$ N = 4p_1p_2 - 1 \geqslant 4 \times 7 \times 11 - 1 = 308 - 1 = 307 > 275. $$
Pour obtenir un entier $N$ plus petit que $275$, il faut donc nécessairement $p_1 = 3$. Avec $p_1 = 3$, le nombre $p_2$ est un nombre premier congru à $3$ modulo $4$, distinct de $3$ : les valeurs à examiner sont $7$, $11$, $19$, $23$, etc.

Calculons les valeurs correspondantes de $N = 12p_2 - 1$ :
- si $p_2 = 7$, alors $N = 12 \times 7 - 1 = 84 - 1 = 83$, qui est premier (question 11) ;
- si $p_2 = 11$, alors $N = 12 \times 11 - 1 = 132 - 1 = 131$. Or $131$ est premier : $\sqrt{131} < 12$ et $131$ n'est divisible ni par $2$, ni par $3$ (somme des chiffres $5$), ni par $5$, ni par $7$ ($7 \times 18 = 126$, reste $5$), ni par $11$ ($11 \times 11 = 121$, reste $10$) ;
- si $p_2 = 19$, alors $N = 12 \times 19 - 1 = 228 - 1 = 227$. Or $227$ est premier : $\sqrt{227} < 16$ et $227$ n'est divisible ni par $2$, ni par $3$ (somme des chiffres $11$), ni par $5$, ni par $7$ ($7 \times 32 = 224$, reste $3$), ni par $11$ ($11 \times 20 = 220$, reste $7$), ni par $13$ ($13 \times 17 = 221$, reste $6$) ;
- si $p_2 = 23$, alors $N = 12 \times 23 - 1 = 276 - 1 = 275$. Or
$$ 275 = 25 \times 11 = 5^2 \times 11, $$
donc $275$ n'est pas premier.

Enfin, aucun autre choix ne peut donner un entier plus petit : avec $p_1 = 3$, les valeurs de $p_2$ inférieures à $23$ sont $7$, $11$ et $19$ et donnent des nombres premiers ; avec $p_1 \geqslant 7$, on a $N \geqslant 307 > 275$. Le plus petit entier $N$ de la forme demandée qui ne soit pas premier est donc
$$ N = 275 = 4 \times 3 \times 23 - 1. $$`,
          skills: ["Nombres premiers", "Critère de primalité", "Comparaison", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
