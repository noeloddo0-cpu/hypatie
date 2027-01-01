import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss n°2.
 * Décomposition en facteurs premiers, PPCM et valuations p-adiques,
 * équation diophantienne 35x + 18y = 11, valuation p-adique d'une factorielle.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-bezout-2",
  levelId: "expertes",
  chapterId: "exp-arithmetique-bezout",
  title: "Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : PGCD, PPCM et décomposition en facteurs premiers, équation diophantienne résolue par Bézout et Gauss, valuation p-adique d'une factorielle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "PGCD",
    "PPCM",
    "Bézout",
    "Valuation p-adique",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Décomposition, PPCM et diviseurs",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que, pour tous entiers naturels non nuls $a$ et $b$,
$$ \operatorname{PGCD}(a, b) \times \operatorname{PPCM}(a, b) = ab, $$
et que le nombre de diviseurs positifs de $p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ (les $p_i$ premiers distincts) vaut $(\alpha_1 + 1) \cdots (\alpha_r + 1)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le PPCM de $1260$ et de $3150$.`,
          answer: { type: "numeric", value: 6300, tolerance: 0 },
          points: 1.25,
          solution: r`Décomposons les deux entiers en produit de facteurs premiers. On a $1260 = 126 \times 10 = 2 \times 3^2 \times 7 \times 2 \times 5 = 2^2 \times 3^2 \times 5 \times 7$, et $3150 = 315 \times 10 = 3^2 \times 5 \times 7 \times 2 \times 5 = 2 \times 3^2 \times 5^2 \times 7$.

Le PGCD s'obtient en prenant les exposants minimaux :
$$ \operatorname{PGCD}(1260, 3150) = 2^1 \times 3^2 \times 5^1 \times 7^1 = 2 \times 9 \times 5 \times 7 = 630. $$
La relation $\operatorname{PGCD} \times \operatorname{PPCM} = ab$ donne alors
$$ \operatorname{PPCM}(1260, 3150) = \frac{1260 \times 3150}{630} = 2 \times 3150 = 6300. $$
On retrouve bien les exposants maximaux : $2^2 \times 3^2 \times 5^2 \times 7 = 4 \times 9 \times 25 \times 7 = 6300$.`,
          skills: ["PGCD", "PPCM", "Décomposition en facteurs premiers"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $N = 2^4 \times 3^5 \times 5^2$. Déterminer le plus petit entier naturel $k$ non nul tel que $Nk$ soit un carré parfait.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`Un entier est un carré parfait si et seulement si tous les exposants qui apparaissent dans sa décomposition en produit de facteurs premiers sont pairs.

Dans $N = 2^4 \times 3^5 \times 5^2$, les exposants de $2$ et de $5$ sont déjà pairs ($4$ et $2$), mais l'exposant de $3$ vaut $5$, qui est impair. Pour que $Nk$ soit un carré parfait, il faut donc que $k$ contienne au moins un facteur $3$ ; le plus petit choix possible est $k = 3$.

Vérification : $N \times 3 = 2^4 \times 3^6 \times 5^2 = (2^2 \times 3^3 \times 5)^2 = 540^2$. Le plus petit entier $k$ convenant est donc $k = 3$.`,
          skills: ["Décomposition en facteurs premiers", "Carré parfait", "Valuation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant $N = 2^4 \times 3^5 \times 5^2$, déterminer le nombre de diviseurs positifs de $N$.`,
          answer: { type: "numeric", value: 90, tolerance: 0 },
          points: 1.25,
          solution: r`Un diviseur positif de $N$ s'écrit $2^a \times 3^b \times 5^c$ avec
$$ 0 \leqslant a \leqslant 4, \qquad 0 \leqslant b \leqslant 5, \qquad 0 \leqslant c \leqslant 2. $$
Il y a $5$ choix pour $a$, $6$ choix pour $b$ et $3$ choix pour $c$. Le nombre de diviseurs positifs de $N$ est donc
$$ (4 + 1)(5 + 1)(2 + 1) = 5 \times 6 \times 3 = 90. $$
L'entier $N = 2^4 \times 3^5 \times 5^2 = 97\,200$ possède bien $90$ diviseurs positifs.`,
          skills: ["Nombre de diviseurs", "Décomposition en facteurs premiers"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie pour tous entiers $a$ et $b$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Si $\operatorname{PGCD}(a, b) = 1$, alors $\operatorname{PGCD}(a + b, ab) = 1$.`,
            r`Si $\operatorname{PGCD}(a, b) = 1$, alors $\operatorname{PGCD}(a + b, ab) = 0$.`,
            r`Si $\operatorname{PGCD}(a, b) = 2$, alors $\operatorname{PGCD}(2a, 2b) = 2$.`,
            r`Il existe des entiers $a$ et $b$ tels que $\operatorname{PGCD}(a, b) = 3$ et $\operatorname{PGCD}(a^2, b^2) = 6$.`,
          ],
          points: 1.75,
          solution: r`Étudions chaque affirmation.

**Affirmation 1 (vraie).** Supposons $\operatorname{PGCD}(a, b) = 1$ et posons $d = \operatorname{PGCD}(a + b, ab)$. Si $p$ est un nombre premier divisant $d$, alors $p$ divise $ab$, donc $p$ divise $a$ ou $p$ divise $b$ (lemme d'Euclide). Si $p$ divise $a$, comme $p$ divise aussi $a + b$, alors $p$ divise $(a + b) - a = b$, ce qui contredit $\operatorname{PGCD}(a, b) = 1$. Le cas où $p$ divise $b$ donne la même contradiction. Ainsi $d$ n'a aucun diviseur premier, donc $d = 1$.

**Affirmation 2 (fausse).** Un PGCD est toujours un entier strictement positif : il ne peut pas valoir $0$ (pour $a = 2$, $b = 3$, on a $\operatorname{PGCD}(5, 6) = 1$).

**Affirmation 3 (fausse).** Si $a = 2a'$ et $b = 2b'$ avec $\operatorname{PGCD}(a', b') = 1$, alors $2a = 4a'$ et $2b = 4b'$, donc $\operatorname{PGCD}(2a, 2b) = 4$. Plus généralement, $\operatorname{PGCD}(ka, kb) = k\,\operatorname{PGCD}(a, b)$, donc ici $2 \times 2 = 4$.

**Affirmation 4 (fausse).** Si $d = \operatorname{PGCD}(a, b)$, alors $\operatorname{PGCD}(a^2, b^2) = d^2$. En effet, en écrivant $a = da'$ et $b = db'$ avec $\operatorname{PGCD}(a', b') = 1$, on a $a^2 = d^2 a'^2$, $b^2 = d^2 b'^2$, et $\operatorname{PGCD}(a'^2, b'^2) = 1$ (aucun nombre premier ne divise à la fois $a'^2$ et $b'^2$, sinon il diviserait $a'$ et $b'$). Donc $\operatorname{PGCD}(a^2, b^2) = 3^2 = 9 \neq 6$.

Seule la première affirmation est vraie.`,
          skills: ["PGCD", "Gauss", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — L'équation diophantienne 35x + 18y = 11",
      statement: r`On considère l'équation diophantienne
$$ (E) : \qquad 35x + 18y = 11, $$
où $x$ et $y$ désignent des entiers relatifs.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $35$ et $18$ sont premiers entre eux, puis déterminer l'entier $u \in \{1\,;\,2\,;\,\ldots\,;\,17\}$ tel que $35u \equiv 1 \pmod{18}$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.5,
          solution: r`On a $35 = 1 \times 18 + 17$ et $18 = 1 \times 17 + 1$, donc l'algorithme d'Euclide donne
$$ 35 = 1 \times 18 + 17, \qquad 18 = 1 \times 17 + 1, \qquad 17 = 17 \times 1 + 0. $$
Le dernier reste non nul est $1$, donc $\operatorname{PGCD}(35, 18) = 1$ : les entiers $35$ et $18$ sont premiers entre eux.

Cherchons $u$. Comme $35 = 2 \times 18 - 1$, on a $35 \equiv -1 \pmod{18}$. Par conséquent
$$ 35 \times (-1) \equiv 1 \pmod{18}, $$
et comme $-1 \equiv 17 \pmod{18}$, l'entier $u = 17$ convient. Vérification : $35 \times 17 = 595 = 18 \times 33 + 1$. L'inverse de $35$ modulo $18$ est donc $u = 17$.`,
          skills: ["Bézout", "Algorithme d'Euclide", "Inverse modulaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Justifier que $(E)$ possède (au moins) une solution, puis déterminer l'unique solution $(x_0\,;\,y_0)$ de $(E)$ vérifiant $0 \leqslant x_0 \leqslant 17$. Que vaut $y_0$ ?`,
          answer: { type: "numeric", value: -13, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 5, $35 \times 17 + 18 \times (-33) = 1$ (car $35 \times 17 = 595 = 18 \times 33 + 1$). En multipliant cette relation par $11$ :
$$ 35 \times (17 \times 11) + 18 \times (-33 \times 11) = 11, \qquad \text{soit} \qquad 35 \times 187 + 18 \times (-363) = 11. $$
Le couple $(187\,;\,-363)$ est donc solution de $(E)$ : l'équation possède au moins une solution.

Soit $(x_0\,;\,y_0)$ une solution de $(E)$ avec $0 \leqslant x_0 \leqslant 17$. En réduisant l'égalité $35x_0 + 18y_0 = 11$ modulo $18$, il vient
$$ 35x_0 \equiv 11 \pmod{18}, \qquad \text{soit} \qquad -x_0 \equiv 11 \pmod{18}, $$
donc $x_0 \equiv -11 \equiv 7 \pmod{18}$. Parmi les entiers $0, 1, \ldots, 17$, un seul est congru à $7$ modulo $18$ : $x_0 = 7$.

On reporte alors dans $(E)$ :
$$ 35 \times 7 + 18y_0 = 11 \iff 245 + 18y_0 = 11 \iff 18y_0 = -234 \iff y_0 = -13. $$
Ainsi $(x_0\,;\,y_0) = (7\,;\,-13)$. Vérification : $35 \times 7 + 18 \times (-13) = 245 - 234 = 11$. On a donc $y_0 = -13$.`,
          skills: ["Équation diophantienne", "Bézout", "Congruences"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tout entier $k$, on pose $x = 7 + 18k$. Exprimer $y$ en fonction de $k$ pour que le couple $(x\,;\,y)$ soit solution de $(E)$.`,
          answer: { type: "expression", expected: "-13-35*k", variable: "k" },
          points: 1.5,
          solution: r`Soit $k \in \mathbb{Z}$ et $x = 7 + 18k$. Le couple $(x\,;\,y)$ est solution de $(E)$ si et seulement si
$$ 35(7 + 18k) + 18y = 11. $$
Or $35 \times 7 = 245$ et $35 \times 18k = 630k$, donc
$$ 245 + 630k + 18y = 11 \iff 18y = -234 - 630k. $$
Comme $630 = 18 \times 35$, en divisant par $18$ on obtient
$$ y = -13 - 35k. $$
Ainsi les couples $(7 + 18k\,;\,-13 - 35k)$, pour $k \in \mathbb{Z}$, sont exactement les solutions de $(E)$ : on vient de vérifier qu'ils conviennent, et la question 6 montre que si $(x\,;\,y)$ est solution, alors $x \equiv 7 \pmod{18}$, donc $x = 7 + 18k$ pour un certain $k \in \mathbb{Z}$, ce qui force $y = -13 - 35k$. L'expression demandée est $y = -13 - 35k$.`,
          skills: ["Équation diophantienne", "Expression littérale", "Paramétrage"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le plus petit entier naturel non nul $n$ tel que $11$ divise $35n + 18$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`La condition $11 \mid (35n + 18)$ équivaut à $35n + 18 \equiv 0 \pmod{11}$. Or $35 = 3 \times 11 + 2$, donc $35 \equiv 2 \pmod{11}$, et $18 = 11 + 7$, donc $18 \equiv 7 \equiv -4 \pmod{11}$. Ainsi
$$ 2n + 7 \equiv 0 \pmod{11} \iff 2n \equiv -7 \equiv 4 \pmod{11}. $$
Comme $2 \times 6 = 12 \equiv 1 \pmod{11}$, l'entier $6$ est l'inverse de $2$ modulo $11$. En multipliant par $6$ :
$$ n \equiv 6 \times 4 = 24 \equiv 2 \pmod{11}. $$
Les entiers $n$ cherchés sont donc les entiers congrus à $2$ modulo $11$, c'est-à-dire $2$, $13$, $24$, etc. Le plus petit entier naturel non nul est $n = 2$. Vérification : $35 \times 2 + 18 = 88 = 11 \times 8$.`,
          skills: ["Congruences", "Divisibilité", "Inverse modulaire"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Valuation p-adique d'une factorielle",
      statement: r`Pour tout nombre premier $p$ et tout entier $n \geqslant 1$, on note $v_p(n!)$ l'exposant de $p$ dans la décomposition en produit de facteurs premiers de $n! = 1 \times 2 \times \cdots \times n$.

On rappelle la formule de Legendre :
$$ v_p(n!) = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots, $$
où $\lfloor x \rfloor$ désigne la partie entière de $x$ (cette somme est finie car $p^k > n$ pour $k$ assez grand). On rappelle aussi qu'un nombre entier se termine par autant de zéros que son écriture décimale contient de facteurs $10 = 2 \times 5$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`En utilisant la formule de Legendre, calculer $v_3(100!)$.`,
          answer: { type: "numeric", value: 48, tolerance: 0 },
          points: 2.5,
          solution: r`Appliquons la formule de Legendre avec $p = 3$ et $n = 100$. Les puissances de $3$ inférieures ou égales à $100$ sont $3$, $9$, $27$ et $81$ ; la suivante, $243$, dépasse $100$. Donc
$$ v_3(100!) = \left\lfloor \frac{100}{3} \right\rfloor + \left\lfloor \frac{100}{9} \right\rfloor + \left\lfloor \frac{100}{27} \right\rfloor + \left\lfloor \frac{100}{81} \right\rfloor. $$
Calculons chaque terme :
$$ \left\lfloor \frac{100}{3} \right\rfloor = 33, \qquad \left\lfloor \frac{100}{9} \right\rfloor = 11, \qquad \left\lfloor \frac{100}{27} \right\rfloor = 3, \qquad \left\lfloor \frac{100}{81} \right\rfloor = 1. $$
Ainsi
$$ v_3(100!) = 33 + 11 + 3 + 1 = 48. $$
L'entier $3$ apparaît donc $48$ fois dans le produit $1 \times 2 \times \cdots \times 100$, c'est-à-dire que $3^{48}$ divise $100!$ mais $3^{49}$ ne divise pas $100!$.`,
          skills: ["Valuation p-adique", "Formule de Legendre", "Factorielles"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer le nombre de zéros par lesquels se termine l'écriture décimale de $2026!$.`,
          answer: { type: "numeric", value: 505, tolerance: 0 },
          points: 2.75,
          solution: r`Le nombre de zéros terminant $2026!$ est le plus grand entier $m$ tel que $10^m = 2^m \times 5^m$ divise $2026!$, c'est-à-dire $m = \min\bigl(v_2(2026!), v_5(2026!)\bigr)$.

Or, pour tout entier $n$, on a $v_2(n!) \geqslant v_5(n!)$, car chaque multiple de $5^k$ est aussi un multiple de $2^k$ (il y a donc au moins autant de facteurs $2$ que de facteurs $5$). Ainsi $m = v_5(2026!)$.

Les puissances de $5$ inférieures ou égales à $2026$ sont $5$, $25$, $125$, $625$ (la suivante, $3125$, est trop grande). Donc
$$ v_5(2026!) = \left\lfloor \frac{2026}{5} \right\rfloor + \left\lfloor \frac{2026}{25} \right\rfloor + \left\lfloor \frac{2026}{125} \right\rfloor + \left\lfloor \frac{2026}{625} \right\rfloor. $$
Or $2026 = 5 \times 405 + 1$, $2026 = 25 \times 81 + 1$, $2026 = 125 \times 16 + 26$ et $2026 = 625 \times 3 + 151$. Donc
$$ v_5(2026!) = 405 + 81 + 16 + 3 = 505. $$
Comme $v_2(2026!) \geqslant v_5(2026!) = 505$ (en fait $v_2(2026!) = 1013 + 506 + 253 + 126 + 63 + 31 + 15 + 7 + 3 + 1 = 2018$), l'écriture décimale de $2026!$ se termine par exactement $505$ zéros.`,
          skills: ["Valuation p-adique", "Formule de Legendre", "Factorielles"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les cinq affirmations suivantes portant sur les valuations $p$-adiques de factorielles, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 2, 3] },
          options: [
            r`$v_2(100!) = 97$.`,
            r`$v_5(100!) = 25$.`,
            r`L'écriture décimale de $100!$ se termine par exactement $24$ zéros.`,
            r`$v_7(100!) = 16$.`,
            r`$v_3(2026!) = v_3(2025!) + 1$.`,
          ],
          points: 2.75,
          solution: r`Calculons chaque valuation à l'aide de la formule de Legendre.

- **Affirmation 1 (vraie).** Les puissances de $2$ inférieures ou égales à $100$ sont $2$, $4$, $8$, $16$, $32$, $64$, donc
$$ v_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97. $$
- **Affirmation 2 (fausse).** $v_5(100!) = \lfloor 100/5 \rfloor + \lfloor 100/25 \rfloor = 20 + 4 = 24 \neq 25$.
- **Affirmation 3 (vraie).** Le nombre de zéros terminant $100!$ est $\min(v_2(100!), v_5(100!)) = \min(97, 24) = 24$.
- **Affirmation 4 (vraie).** $v_7(100!) = \lfloor 100/7 \rfloor + \lfloor 100/49 \rfloor = 14 + 2 = 16$.
- **Affirmation 5 (fausse).** On a $v_3(2026!) = v_3(2025!) + v_3(2026)$, car $2026! = 2025! \times 2026$. Or $2026 = 2 + 0 + 2 + 6 = 10$ n'est pas divisible par $3$, donc $v_3(2026) = 0$ et $v_3(2026!) = v_3(2025!)$.

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Valuation p-adique", "Formule de Legendre", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
