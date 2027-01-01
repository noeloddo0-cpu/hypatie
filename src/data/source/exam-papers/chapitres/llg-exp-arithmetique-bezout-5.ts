import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss n°5.
 * Défi grand lycée : PGCD de nombres de Mersenne et cubes parfaits,
 * PGCD d'expressions affines, fractions égyptiennes 1/x + 1/y = 1/12,
 * et problème « pour aller plus loin » sur le nombre de diviseurs.
 */
const exam: Exam = {
  id: "llg-exp-arithmetique-bezout-5",
  levelId: "expertes",
  chapterId: "exp-arithmetique-bezout",
  title: "Devoir type LLG / Henry-IV — Divisibilité, PGCD, Bézout et Gauss (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants sur les puissances, PGCD de deux expressions affines et dénombrement, équation 1/x + 1/y = 1/12, problème pour aller plus loin sur le nombre de diviseurs. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "PGCD",
    "Divisibilité",
    "Équation diophantienne",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants",
      statement: r`Cet exercice comporte trois questions indépendantes. On attend des réponses exactes, justifiées avec soin. On rappelle que, pour tous entiers $a$ et $b$, tout diviseur commun à $a$ et $b$ divise toute combinaison linéaire $au + bv$ avec $u, v \in \mathbb{Z}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le PGCD de $2^{12} - 1$ et de $2^{8} - 1$.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les deux entiers : $2^{12} - 1 = 4096 - 1 = 4095$ et $2^8 - 1 = 256 - 1 = 255$. Appliquons l'algorithme d'Euclide :
$$ 4095 = 16 \times 255 + 15, $$
car $16 \times 255 = 4080$ et $4095 - 4080 = 15$. Puis
$$ 255 = 17 \times 15 + 0. $$
Le dernier reste non nul est $15$, donc
$$ \operatorname{PGCD}(2^{12} - 1, 2^8 - 1) = 15. $$
On peut remarquer que ce résultat illustre la formule générale $\operatorname{PGCD}(2^m - 1, 2^n - 1) = 2^{\operatorname{PGCD}(m, n)} - 1$ : ici $\operatorname{PGCD}(12, 8) = 4$, et $2^4 - 1 = 15$.`,
          skills: ["PGCD", "Algorithme d'Euclide", "Puissances"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $N = 2^5 \times 3^2$. Déterminer le plus petit entier naturel $k$ tel que $Nk$ soit un cube parfait.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Un entier est un cube parfait si et seulement si tous les exposants de sa décomposition en produit de facteurs premiers sont des multiples de $3$.

Dans $N = 2^5 \times 3^2$, l'exposant de $2$ vaut $5$ : pour atteindre un multiple de $3$, il faut le multiplier par $2^{6 - 5} = 2^1$. L'exposant de $3$ vaut $2$ : pour atteindre un multiple de $3$, il faut le multiplier par $3^{3 - 2} = 3^1$. On ne peut pas faire mieux, car il faut au moins ajouter un facteur $2$ et un facteur $3$ pour que les deux exposants deviennent divisibles par $3$.

Le plus petit entier $k$ est donc $k = 2 \times 3 = 6$. Vérification :
$$ Nk = (2^5 \times 3^2) \times (2 \times 3) = 2^6 \times 3^3 = (2^2 \times 3)^3 = 12^3 = 1728. $$
Comme $N = 32 \times 9 = 288$, on a bien $288 \times 6 = 1728 = 12^3$.`,
          skills: ["Décomposition en facteurs premiers", "Cube parfait", "Valuation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 1$, que vaut $\operatorname{PGCD}(2^n - 1, 2^n + 1)$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$1$`,
            r`$2$`,
            r`$3$`,
            r`Cela dépend de la parité de $n$.`,
          ],
          points: 1.5,
          solution: r`Soit $n \geqslant 1$ et $d = \operatorname{PGCD}(2^n - 1, 2^n + 1)$. Comme $d$ divise $2^n - 1$ et $2^n + 1$, il divise leur différence :
$$ (2^n + 1) - (2^n - 1) = 2. $$
Donc $d$ est un diviseur de $2$ : $d \in \{1, 2\}$.

Or $2^n - 1$ est impair (car $2^n$ est pair), donc $2$ ne divise pas $2^n - 1$, et par conséquent $2$ ne peut pas diviser $d$. Ainsi $d \neq 2$, et comme $d \in \{1, 2\}$, on obtient $d = 1$.

Ce résultat ne dépend pas de la parité de $n$. Vérifions sur les premiers termes : pour $n = 1$, $\operatorname{PGCD}(1, 3) = 1$ ; pour $n = 2$, $\operatorname{PGCD}(3, 5) = 1$ ; pour $n = 3$, $\operatorname{PGCD}(7, 9) = 1$ ; pour $n = 4$, $\operatorname{PGCD}(15, 17) = 1$. La bonne réponse est $1$.`,
          skills: ["PGCD", "Parité", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — PGCD de deux expressions affines",
      statement: r`Pour tout entier naturel $n$, on pose
$$ a_n = 2n + 5 \qquad \text{et} \qquad b_n = 3n + 4. $$
On note $d_n = \operatorname{PGCD}(a_n, b_n)$. On rappelle que si $d$ divise $a$ et $b$, alors $d$ divise toute combinaison linéaire $ua + vb$ avec $u, v \in \mathbb{Z}$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Quelles sont les valeurs possibles de $d_n$ lorsque $n$ décrit $\mathbb{N}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$d_n \in \{1\,;\,7\}$`,
            r`$d_n \in \{1\,;\,2\,;\,7\}$`,
            r`$d_n \in \{1\,;\,3\,;\,7\}$`,
            r`$d_n \in \{1\,;\,7\,;\,14\}$`,
          ],
          points: 1.5,
          solution: r`Cherchons une combinaison linéaire de $a_n$ et $b_n$ qui élimine $n$. On a
$$ 3a_n - 2b_n = 3(2n + 5) - 2(3n + 4) = 6n + 15 - 6n - 8 = 7. $$
Tout diviseur commun $d_n$ à $a_n$ et $b_n$ divise donc $3a_n - 2b_n = 7$. Comme $7$ est premier, $d_n \in \{1, 7\}$.

Les deux valeurs se produisent effectivement : pour $n = 0$, $a_0 = 5$ et $b_0 = 4$, donc $d_0 = \operatorname{PGCD}(5, 4) = 1$ ; pour $n = 1$, $a_1 = 7$ et $b_1 = 7$, donc $d_1 = 7$.

Ainsi l'ensemble des valeurs possibles de $d_n$ est $\{1, 7\}$. La bonne réponse est la première proposition.`,
          skills: ["PGCD", "Combinaison linéaire", "QCM"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $d_n = 7$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 4, on a $d_n = 7$ si et seulement si $7$ divise à la fois $a_n = 2n + 5$ et $b_n = 3n + 4$ (si $7$ divise $a_n$, alors $3a_n - 2b_n = 7$ entraîne $7 \mid 2b_n$, donc $7 \mid b_n$ car $7$ est premier avec $2$).

Résolvons donc $2n + 5 \equiv 0 \pmod{7}$, c'est-à-dire $2n \equiv -5 \equiv 2 \pmod{7}$. Comme $2 \times 4 = 8 \equiv 1 \pmod{7}$, l'entier $4$ est l'inverse de $2$ modulo $7$ ; en multipliant par $4$ :
$$ n \equiv 4 \times 2 = 8 \equiv 1 \pmod{7}. $$
Ainsi $d_n = 7$ si et seulement si $n \equiv 1 \pmod{7}$. Le plus petit entier naturel vérifiant cette condition est $n = 1$. Vérification : $a_1 = 7$ et $b_1 = 7$, donc $d_1 = 7$.`,
          skills: ["PGCD", "Congruences", "Inverse modulaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Combien d'entiers $n$ tels que $0 \leqslant n \leqslant 2025$ vérifient $d_n = 7$ ?`,
          answer: { type: "numeric", value: 290, tolerance: 0 },
          points: 2.5,
          solution: r`D'après la question 5, $d_n = 7$ si et seulement si $n \equiv 1 \pmod{7}$. Les entiers cherchés sont donc les entiers de la forme
$$ n = 1 + 7k, \qquad k \in \mathbb{N}. $$
La condition $0 \leqslant n \leqslant 2025$ devient
$$ 0 \leqslant 1 + 7k \leqslant 2025 \iff -1 \leqslant 7k \leqslant 2024 \iff -\frac{1}{7} \leqslant k \leqslant \frac{2024}{7}. $$
Comme $k$ est un entier naturel, cela équivaut à $0 \leqslant k \leqslant 289$, car $2024 = 7 \times 289 + 1$ (vérification : $7 \times 289 = 2023$). Il y a donc $289 - 0 + 1 = 290$ valeurs possibles pour $k$.

Le premier entier solution est $n = 1$, le dernier est $n = 1 + 7 \times 289 = 2024$, et l'entier suivant serait $2031 > 2025$. Il y a donc exactement $290$ entiers $n \in \{0, \ldots, 2025\}$ tels que $d_n = 7$.`,
          skills: ["PGCD", "Congruences", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fractions égyptiennes : 1/x + 1/y = 1/12",
      statement: r`On cherche les couples $(x\,;\,y)$ d'entiers naturels non nuls vérifiant
$$ \frac{1}{x} + \frac{1}{y} = \frac{1}{12}. \qquad (F) $$`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Montrer que l'équation $(F)$ équivaut à $(x - 12)(y - 12) = 144$ pour $x, y \in \mathbb{N}^*$. En déduire le nombre de couples $(x\,;\,y)$ d'entiers naturels non nuls solutions de $(F)$.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 2,
          solution: r`Soient $x$ et $y$ deux entiers naturels non nuls. En multipliant $(F)$ par $12xy \neq 0$, on obtient
$$ 12y + 12x = xy, \qquad \text{soit} \qquad xy - 12x - 12y = 0. $$
On ajoute $144$ aux deux membres pour faire apparaître une factorisation :
$$ xy - 12x - 12y + 144 = 144 \iff (x - 12)(y - 12) = 144. $$
Ainsi $(F)$ équivaut bien à $(x - 12)(y - 12) = 144$.

Étudions le signe de $x - 12$ et $y - 12$. Leur produit vaut $144 > 0$, donc ils sont de même signe. S'ils étaient tous les deux négatifs, comme $x \geqslant 1$ et $y \geqslant 1$, on aurait $-11 \leqslant x - 12 \leqslant 0$ et $-11 \leqslant y - 12 \leqslant 0$, donc $(x - 12)(y - 12) \leqslant 121 < 144$, ce qui est impossible. Ils sont donc tous les deux strictement positifs.

Posons $d = x - 12$. Alors $d$ est un diviseur positif de $144$, et $y - 12 = \dfrac{144}{d}$. Réciproquement, tout diviseur positif $d$ de $144$ donne un couple solution :
$$ (x\,;\,y) = \left(12 + d\,;\,12 + \frac{144}{d}\right). $$
Le nombre de couples solutions est donc égal au nombre de diviseurs positifs de $144 = 2^4 \times 3^2$, c'est-à-dire
$$ (4 + 1)(2 + 1) = 5 \times 3 = 15. $$
Il y a donc exactement $15$ couples $(x\,;\,y)$ solutions.`,
          skills: ["Équation diophantienne", "Factorisation", "Nombre de diviseurs"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer la plus petite valeur possible de la somme $x + y$ parmi les solutions de $(F)$.`,
          answer: { type: "numeric", value: 48, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 7, les solutions sont les couples $\left(12 + d\,;\,12 + \dfrac{144}{d}\right)$ où $d$ est un diviseur positif de $144$. Pour un tel couple,
$$ x + y = 24 + d + \frac{144}{d}. $$
Or, pour tout réel $d > 0$,
$$ d + \frac{144}{d} - 24 = \frac{d^2 - 24d + 144}{d} = \frac{(d - 12)^2}{d} \geqslant 0, $$
avec égalité si et seulement si $d = 12$. Comme $12$ est bien un diviseur de $144$, la valeur minimale est atteinte pour $d = 12$, ce qui donne $x = 12 + 12 = 24$ et $y = 12 + 12 = 24$.

La somme minimale vaut donc
$$ x + y = 24 + 24 = 48. $$
On peut le vérifier sur les diviseurs proches de $12$ : pour $d = 9$, $x + y = 24 + 9 + 16 = 49$ ; pour $d = 16$, $x + y = 24 + 16 + 9 = 49$ ; pour $d = 12$, $x + y = 48$.`,
          skills: ["Équation diophantienne", "Optimisation", "Inégalité"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout diviseur positif $d$ de $144$, on pose $x = 12 + d$. Exprimer $y$ en fonction de $d$.`,
          answer: { type: "expression", expected: "12+144/d", variable: "d" },
          points: 1.5,
          solution: r`D'après l'équivalence $(x - 12)(y - 12) = 144$ établie à la question 7, si $x = 12 + d$, alors $x - 12 = d$ et donc
$$ y - 12 = \frac{144}{d}. $$
Ainsi
$$ y = 12 + \frac{144}{d}. $$
Comme $d$ est un diviseur positif de $144$, le quotient $\dfrac{144}{d}$ est un entier naturel non nul, donc $y$ est bien un entier naturel non nul. Vérification pour $d = 12$ : $y = 12 + 12 = 24$, et $\dfrac{1}{24} + \dfrac{1}{24} = \dfrac{1}{12}$. L'expression demandée est $y = 12 + \dfrac{144}{d}$.`,
          skills: ["Équation diophantienne", "Expression littérale", "Diviseurs"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Nombre de diviseurs : pour aller plus loin",
      statement: r`Pour tout entier $n \geqslant 1$, on note $d(n)$ le nombre de diviseurs positifs de $n$. On rappelle que si la décomposition en produit de facteurs premiers de $n$ est $n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_r^{\alpha_r}$, alors
$$ d(n) = (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_r + 1). $$`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer $d(2025)$.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Décomposons $2025$ en produit de facteurs premiers. On a $2025 = 45^2 = (3^2 \times 5)^2 = 3^4 \times 5^2$. Les exposants sont donc $4$ et $2$, d'où
$$ d(2025) = (4 + 1)(2 + 1) = 5 \times 3 = 15. $$
On peut aussi décrire explicitement les diviseurs positifs de $2025$ : ce sont les entiers $3^a \times 5^b$ avec $0 \leqslant a \leqslant 4$ et $0 \leqslant b \leqslant 2$, soit $1$, $3$, $9$, $27$, $81$, $5$, $15$, $45$, $135$, $405$, $25$, $75$, $225$, $675$, $2025$. Il y en a bien $15$. Ainsi $d(2025) = 15$.`,
          skills: ["Nombre de diviseurs", "Décomposition en facteurs premiers"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Quel est le plus petit entier naturel possédant exactement $9$ diviseurs positifs ?`,
          answer: { type: "numeric", value: 36, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $n$ un entier naturel tel que $d(n) = 9$. Écrivons $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ avec $\alpha_i \geqslant 1$. Alors
$$ (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_r + 1) = 9. $$
Comme $9 = 3 \times 3$, il n'y a que deux formes possibles pour $n$ :
- $n = p^8$, avec $p$ premier (un seul facteur $\alpha + 1 = 9$, donc $\alpha = 8$) ;
- $n = p^2 q^2$, avec $p$ et $q$ premiers distincts (deux facteurs $\alpha_i + 1 = 3$, donc $\alpha_i = 2$).

Dans le premier cas, le plus petit entier est $2^8 = 256$. Dans le second cas, le plus petit entier est obtenu avec les deux plus petits nombres premiers $2$ et $3$ : $n = 2^2 \times 3^2 = 4 \times 9 = 36$.

Comme $36 < 256$, le plus petit entier possédant exactement $9$ diviseurs positifs est $36$. Vérification : les diviseurs de $36$ sont $1$, $2$, $3$, $4$, $6$, $9$, $12$, $18$, $36$, soit bien $9$ diviseurs.`,
          skills: ["Nombre de diviseurs", "Optimisation", "Nombres premiers"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour aller plus loin. On admet que $1013$ est un nombre premier. Pour tout nombre premier impair $p$, on note $m(p)$ le plus petit entier naturel possédant exactement $2p$ diviseurs positifs. Exprimer $m(p)$ en fonction de $p$. (Pour $p = 1013$, on obtient ainsi le plus petit entier possédant exactement $2026$ diviseurs positifs.)`,
          answer: { type: "expression", expected: "3*2^(p-1)", variable: "p" },
          points: 2,
          solution: r`Soit $p$ un nombre premier impair et $n$ un entier naturel tel que $d(n) = 2p$. Écrivons $n = q_1^{\alpha_1} \cdots q_r^{\alpha_r}$ avec $q_1, \ldots, q_r$ premiers distincts et $\alpha_i \geqslant 1$. Alors
$$ (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_r + 1) = 2p. $$
Comme $p$ est un nombre premier impair, $2p$ n'a que deux facteurs premiers, $2$ et $p$, et chaque facteur $\alpha_i + 1$ est supérieur ou égal à $2$. Il n'y a donc que deux formes possibles pour $n$.

- **Un seul facteur.** Si $r = 1$, alors $\alpha_1 + 1 = 2p$, donc $n = q^{2p-1}$ avec $q$ premier, et $n \geqslant 2^{2p-1}$.
- **Deux facteurs.** Si $r = 2$, alors les deux facteurs $\alpha_i + 1$ sont $2$ et $p$ (car $p > 2$). Les exposants sont donc $1$ et $p - 1$, et $n = q^{p-1} q'$ avec $q$ et $q'$ premiers distincts. Pour rendre $n$ minimal, on choisit les deux plus petits nombres premiers $2$ et $3$, en attribuant le plus grand exposant $p - 1$ au plus petit nombre premier : on obtient $n_0 = 2^{p-1} \times 3$. En effet, pour tous entiers $2 < q'$ et $p - 1 > 1$, on a $2^{p-1} q' < 2 q'^{p-1}$, et le plus petit choix de $q'$ est $3$.

Comparons les deux candidats. Comme $p \geqslant 3$, on a $p + 1 \leqslant 2p - 1$, donc
$$ n_0 = 3 \times 2^{p-1} < 4 \times 2^{p-1} = 2^{p+1} \leqslant 2^{2p-1}. $$
Le minimum est donc bien $n_0 = 3 \times 2^{p-1}$. Vérifions : $d(n_0) = ((p - 1) + 1)(1 + 1) = p \times 2 = 2p$.

Ainsi, pour tout nombre premier impair $p$,
$$ m(p) = 3 \times 2^{p-1}. $$
Pour $p = 1013$, qui est bien un nombre premier impair, on retrouve que le plus petit entier naturel possédant exactement $2026$ diviseurs positifs vaut $3 \times 2^{1012}$.`,
          skills: ["Nombre de diviseurs", "Optimisation", "Nombres premiers", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
