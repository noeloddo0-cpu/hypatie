import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire n°3.
 * Quatre exercices équilibrés : automatismes (puissance modulo 7, équation
 * de congruence, chiffre des unités), système de trois congruences et restes
 * chinois, critères de divisibilité et jour de la semaine, sommes de puissances
 * de 3 modulo 13.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-congruences-3",
  levelId: "expertes",
  chapterId: "exp-arithmetique-congruences",
  title: "Devoir type LLG / Henry-IV — Congruences et arithmétique modulaire (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes de congruences, système de trois congruences, critères de divisibilité et calcul de dates, somme de puissances de 3 modulo 13. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Congruences",
    "Restes chinois",
    "Critères de divisibilité",
    "Puissances",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : puissances, équation de congruence et unités",
      statement: r`Cet exercice comporte trois questions indépendantes. On rappelle que, pour tous entiers $a$, $b$ et $n$ avec $n \geqslant 2$, l'équation $ax \equiv b \pmod{n}$ admet des solutions si et seulement si $d = \operatorname{PGCD}(a, n)$ divise $b$, et qu'elle en admet alors exactement $d$ modulo $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le reste de la division euclidienne de $2^{100}$ par $7$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les puissances de $2$ modulo $7$ :
$$ 2^1 \equiv 2, \qquad 2^2 \equiv 4, \qquad 2^3 = 8 \equiv 1 \pmod{7}. $$
Comme $2^3 \equiv 1 \pmod{7}$, les puissances de $2$ modulo $7$ se répètent avec la période $3$. Or $100 = 3 \times 33 + 1$, donc
$$ 2^{100} = (2^3)^{33} \times 2^1 \equiv 1^{33} \times 2 = 2 \pmod{7}. $$
Le reste de la division euclidienne de $2^{100}$ par $7$ est donc $2$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le nombre de solutions dans $\{0\,;\,1\,;\,\ldots\,;\,13\}$ de l'équation $10x \equiv 4 \pmod{14}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`On a $\operatorname{PGCD}(10, 14) = 2$. Comme $2$ divise $4$, l'équation admet des solutions, et il y en a exactement $d = 2$ modulo $14$.

Divisons par $2$ les deux membres et le module : l'équation $10x \equiv 4 \pmod{14}$ équivaut à
$$ 5x \equiv 2 \pmod{7}. $$
Comme $5 \times 3 = 15 \equiv 1 \pmod{7}$, l'entier $3$ est l'inverse de $5$ modulo $7$. En multipliant par $3$ :
$$ x \equiv 3 \times 2 = 6 \pmod{7}. $$
Les solutions modulo $14$ sont donc les entiers de $\{0, \ldots, 13\}$ congrus à $6$ modulo $7$, c'est-à-dire $x = 6$ et $x = 13$. Vérification : $10 \times 6 = 60 = 4 \times 14 + 4$ et $10 \times 13 = 130 = 9 \times 14 + 4$. Il y a donc $2$ solutions.`,
          skills: ["Équation de congruence", "PGCD", "Inverse modulaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est le chiffre des unités de $3^{2027}$ ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$1$`,
            r`$3$`,
            r`$7$`,
            r`$9$`,
          ],
          points: 1.5,
          solution: r`Le chiffre des unités d'un entier est son reste modulo $10$. Calculons les puissances de $3$ modulo $10$ :
$$ 3^1 \equiv 3, \qquad 3^2 = 9, \qquad 3^3 \equiv 27 \equiv 7, \qquad 3^4 \equiv 7 \times 3 = 21 \equiv 1 \pmod{10}. $$
Comme $3^4 \equiv 1 \pmod{10}$, les restes modulo $10$ des puissances de $3$ forment le cycle $3, 9, 7, 1$ de période $4$. Or
$$ 2027 = 4 \times 506 + 3, $$
donc
$$ 3^{2027} = (3^4)^{506} \times 3^3 \equiv 1^{506} \times 7 = 7 \pmod{10}. $$
Le chiffre des unités de $3^{2027}$ est donc $7$. La bonne réponse est la troisième proposition.`,
          skills: ["Congruences", "Chiffre des unités", "Cycle des puissances", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Système de congruences et restes chinois",
      statement: r`On considère le système de congruences suivant, où $n$ désigne un entier relatif :
$$ (S) : \qquad \begin{cases} n \equiv 1 \pmod{4} \\ n \equiv 2 \pmod{5} \\ n \equiv 5 \pmod{7} \end{cases} $$
On rappelle que les entiers $4$, $5$ et $7$ sont deux à deux premiers entre eux, et que le théorème des restes chinois assure l'existence d'une unique solution modulo $4 \times 5 \times 7 = 140$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel non nul vérifiant les deux premières congruences du système $(S)$ : $n \equiv 1 \pmod{4}$ et $n \equiv 2 \pmod{5}$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.5,
          solution: r`La congruence $n \equiv 1 \pmod{4}$ signifie que $n = 1 + 4a$ pour un certain $a \in \mathbb{Z}$. Reportons dans la seconde congruence :
$$ 1 + 4a \equiv 2 \pmod{5} \iff 4a \equiv 1 \pmod{5}. $$
Comme $4 \equiv -1 \pmod{5}$, cela donne $-a \equiv 1 \pmod{5}$, soit $a \equiv -1 \equiv 4 \pmod{5}$. Ainsi $a = 4 + 5b$ avec $b \in \mathbb{Z}$, et
$$ n = 1 + 4(4 + 5b) = 1 + 16 + 20b = 17 + 20b. $$
Les entiers vérifiant les deux premières congruences sont donc les entiers $n \equiv 17 \pmod{20}$. Le plus petit entier naturel non nul est $n = 17$. Vérification : $17 = 4 \times 4 + 1$ et $17 = 3 \times 5 + 2$.`,
          skills: ["Système de congruences", "Substitution", "Inverse modulaire"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`En utilisant le résultat de la question 4, déterminer le plus petit entier naturel non nul solution du système complet $(S)$.`,
          answer: { type: "numeric", value: 117, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 4, la condition « $n \equiv 1 \pmod{4}$ et $n \equiv 2 \pmod{5}$ » équivaut à $n \equiv 17 \pmod{20}$ : il existe $b \in \mathbb{Z}$ tel que
$$ n = 17 + 20b. $$
Reportons dans la troisième congruence $n \equiv 5 \pmod{7}$ :
$$ 17 + 20b \equiv 5 \pmod{7}. $$
Or $17 = 2 \times 7 + 3 \equiv 3 \pmod{7}$ et $20 = 2 \times 7 + 6 \equiv 6 \equiv -1 \pmod{7}$. Donc
$$ 3 - b \equiv 5 \pmod{7} \iff -b \equiv 2 \pmod{7} \iff b \equiv -2 \equiv 5 \pmod{7}. $$
Il existe donc $c \in \mathbb{Z}$ tel que $b = 5 + 7c$, d'où
$$ n = 17 + 20(5 + 7c) = 17 + 100 + 140c = 117 + 140c. $$
Les solutions de $(S)$ sont donc exactement les entiers $n \equiv 117 \pmod{140}$. Le plus petit entier naturel non nul solution est obtenu pour $c = 0$ (pour $c = -1$, $n = 117 - 140 = -23 < 0$) : c'est $n = 117$.

Vérification : $117 = 29 \times 4 + 1$ ; $117 = 23 \times 5 + 2$ ; $117 = 16 \times 7 + 5$.`,
          skills: ["Système de congruences", "Restes chinois", "Substitution"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer l'unique entier $n$ appartenant à l'intervalle $[1000\,;\,1139]$ qui soit solution du système $(S)$.`,
          answer: { type: "numeric", value: 1097, tolerance: 0 },
          points: 2.25,
          solution: r`D'après la question 5, les solutions de $(S)$ sont les entiers $n = 117 + 140c$ avec $c \in \mathbb{Z}$. Cherchons $c$ tel que
$$ 1000 \leqslant 117 + 140c \leqslant 1139. $$
Soustrayons $117$ à chaque membre :
$$ 883 \leqslant 140c \leqslant 1022. $$
Or $140 \times 6 = 840$ et $140 \times 7 = 980$ et $140 \times 8 = 1120$. On voit que $140c$ doit être compris entre $883$ et $1022$ : la seule valeur possible est $c = 7$, qui donne $140 \times 7 = 980$.

Ainsi $n = 117 + 980 = 1097$. Vérifions que $1097 \in [1000, 1139]$ et que c'est la seule solution dans cet intervalle : les solutions encadrant $1097$ sont $1097 - 140 = 957 < 1000$ et $1097 + 140 = 1237 > 1139$. L'unique solution cherchée est donc $n = 1097$. Contrôle : $1097 = 4 \times 274 + 1$, $1097 = 5 \times 219 + 2$ et $1097 = 7 \times 156 + 5$.`,
          skills: ["Système de congruences", "Encadrement", "Restes chinois"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Critères de divisibilité et calcul d'une date",
      statement: r`On rappelle les critères de divisibilité suivants : un entier est divisible par $9$ si la somme de ses chiffres est divisible par $9$ ; il est divisible par $3$ si la somme de ses chiffres est divisible par $3$ ; il est divisible par $4$ si le nombre formé par ses deux derniers chiffres est divisible par $4$.

On rappelle également que $10 \equiv 1 \pmod{9}$, que le $1^{\text{er}}$ janvier $2027$ est un vendredi, qu'une année non bissextile compte $365$ jours, qu'une année bissextile compte $366$ jours, et que $2028$ est bissextile (tandis que $2027$, $2029$ et $2030$ ne le sont pas).`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer le reste de la division euclidienne de $10^{2026} + 2026$ par $9$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $10 \equiv 1 \pmod{9}$, on a $10^{2026} \equiv 1^{2026} = 1 \pmod{9}$.

D'autre part, $2026 \equiv 2 + 0 + 2 + 6 = 10 \equiv 1 \pmod{9}$ (critère de la somme des chiffres). En additionnant :
$$ 10^{2026} + 2026 \equiv 1 + 1 = 2 \pmod{9}. $$
Comme $0 \leqslant 2 < 9$, le reste de la division euclidienne de $10^{2026} + 2026$ par $9$ est $2$.`,
          skills: ["Congruences modulo 9", "Critère de divisibilité", "Puissances"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le chiffre $x$ pour que l'entier de quatre chiffres $34x6$ (écriture décimale) soit divisible par $12$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.75,
          solution: r`Un entier est divisible par $12 = 3 \times 4$ si et seulement s'il est divisible par $3$ et par $4$ (car $3$ et $4$ sont premiers entre eux).

**Divisibilité par $4$.** L'entier $34x6$ est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres, $10x + 6$, est divisible par $4$. Or $10 \equiv 2 \pmod{4}$ et $6 \equiv 2 \pmod{4}$, donc
$$ 10x + 6 \equiv 2x + 2 \pmod{4}. $$
Ainsi $4 \mid (10x + 6) \iff 2x + 2 \equiv 0 \pmod{4} \iff 2x \equiv 2 \pmod{4} \iff x$ est impair. Donc $x \in \{1, 3, 5, 7, 9\}$.

**Divisibilité par $3$.** La somme des chiffres de $34x6$ vaut $3 + 4 + x + 6 = 13 + x$. L'entier est divisible par $3$ si et seulement si $13 + x \equiv 0 \pmod{3}$. Or $13 \equiv 1 \pmod{3}$, donc $x \equiv -1 \equiv 2 \pmod{3}$. Parmi les chiffres impairs $\{1, 3, 5, 7, 9\}$, seul $x = 5$ vérifie $x \equiv 2 \pmod{3}$ (car $1 \equiv 1$, $3 \equiv 0$, $5 \equiv 2$, $7 \equiv 1$, $9 \equiv 0$).

Le chiffre cherché est donc $x = 5$. Vérification : $3456 = 12 \times 288$.`,
          skills: ["Critères de divisibilité", "Congruences", "Système de conditions"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Sachant que le $1^{\text{er}}$ janvier $2027$ est un vendredi, quel jour de la semaine sera le $1^{\text{er}}$ janvier $2030$ ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Lundi`,
            r`Mardi`,
            r`Jeudi`,
            r`Samedi`,
          ],
          points: 1.75,
          solution: r`Comptons le nombre de jours écoulés entre le $1^{\text{er}}$ janvier $2027$ et le $1^{\text{er}}$ janvier $2030$.

- Du $1^{\text{er}}$ janvier $2027$ au $1^{\text{er}}$ janvier $2028$ : $365$ jours, car $2027$ n'est pas bissextile.
- Du $1^{\text{er}}$ janvier $2028$ au $1^{\text{er}}$ janvier $2029$ : $366$ jours, car $2028$ est bissextile (le $29$ février $2028$ est compté).
- Du $1^{\text{er}}$ janvier $2029$ au $1^{\text{er}}$ janvier $2030$ : $365$ jours, car $2029$ n'est pas bissextile.

Le nombre total de jours écoulés est donc
$$ 365 + 366 + 365 = 1096. $$
Les jours de la semaine se répètent avec la période $7$. Or
$$ 1096 = 7 \times 156 + 4, $$
donc le $1^{\text{er}}$ janvier $2030$ est $4$ jours de la semaine après le vendredi : samedi ($1$), dimanche ($2$), lundi ($3$), mardi ($4$). Le $1^{\text{er}}$ janvier $2030$ est donc un mardi. La bonne réponse est « Mardi ».`,
          skills: ["Congruences modulo 7", "Calendrier", "QCM"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Sommes de puissances de 3 modulo 13",
      statement: r`Pour tout entier naturel $n$, on pose
$$ S_n = 1 + 3^3 + 3^6 + \cdots + 3^{3n} = \sum_{k=0}^{n} 3^{3k}. $$
Ainsi $S_0 = 1$, $S_1 = 1 + 3^3 = 28$, $S_2 = 1 + 3^3 + 3^6$, etc. On étudie les restes de ces sommes modulo $13$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer $3^3$ et en déduire le reste de la division euclidienne de $3^{2025}$ par $13$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`On a $3^3 = 27 = 2 \times 13 + 1$, donc
$$ 3^3 \equiv 1 \pmod{13}. $$
Or $2025 = 3 \times 675$, donc
$$ 3^{2025} = 3^{3 \times 675} = \left(3^3\right)^{675} \equiv 1^{675} = 1 \pmod{13}. $$
Le reste de la division euclidienne de $3^{2025}$ par $13$ est donc $1$.`,
          skills: ["Congruences", "Puissances", "Cycle"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer le reste de la division euclidienne de $3^{2026} + 3^{2025}$ par $13$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 10, $3^{2025} \equiv 1 \pmod{13}$. En multipliant par $3$ :
$$ 3^{2026} = 3 \times 3^{2025} \equiv 3 \times 1 = 3 \pmod{13}. $$
Donc
$$ 3^{2026} + 3^{2025} \equiv 3 + 1 = 4 \pmod{13}. $$
Comme $0 \leqslant 4 < 13$, le reste de la division euclidienne de $3^{2026} + 3^{2025}$ par $13$ est $4$.`,
          skills: ["Congruences", "Puissances", "Somme"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Déterminer le reste de la division euclidienne de $S_{675}$ par $13$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2.5,
          solution: r`Pour tout entier $k \geqslant 0$, on a
$$ 3^{3k} = \left(3^3\right)^k \equiv 1^k = 1 \pmod{13}, $$
car $3^3 = 27 \equiv 1 \pmod{13}$. La somme $S_{675}$ comporte les termes $3^{3k}$ pour $k$ allant de $0$ à $675$, soit
$$ 675 - 0 + 1 = 676 \text{ termes}. $$
Chacun de ces termes est congru à $1$ modulo $13$, donc
$$ S_{675} = \sum_{k=0}^{675} 3^{3k} \equiv \underbrace{1 + 1 + \cdots + 1}_{676 \text{ termes}} = 676 \pmod{13}. $$
Or $676 = 13 \times 52$ (car $52 \times 13 = 676$), donc $676 \equiv 0 \pmod{13}$. Ainsi
$$ S_{675} \equiv 0 \pmod{13}. $$
Le reste de la division euclidienne de $S_{675}$ par $13$ est donc $0$ : l'entier $S_{675}$ est divisible par $13$. Remarquons que $676 = 26^2$ n'est pas un hasard : le nombre de termes est $675 + 1$, et il se trouve être un multiple de $13$.`,
          skills: ["Congruences", "Somme de puissances", "Dénombrement"],
        },
      ],
    },
  ],
};

export default exam;
