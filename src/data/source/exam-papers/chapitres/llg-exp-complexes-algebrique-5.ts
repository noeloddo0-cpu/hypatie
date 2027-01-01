import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations n°5.
 * Défi grand lycée : puissances de 1+i (seuils de réalité et de module),
 * équation z z̄ + (1+i)z - 4 = 0, majoration optimale sur le disque unité,
 * binôme de Newton et reste modulo 5 d'une somme binominale.
 */
const exam: Exam = {
  id: "llg-exp-complexes-algebrique-5",
  levelId: "expertes",
  chapterId: "exp-complexes-algebrique",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : puissances de 1 + i et seuils, équation mêlant module et conjugué, majoration optimale sur le disque unité, binôme de Newton et reste modulo 5 d'une somme binominale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Puissances",
    "Module",
    "Binôme de Newton",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Puissances de 1 + i : seuils de réalité et de module",
      statement: r`On rappelle que $(1 + i)^2 = 2i$ et $(1 + i)^4 = -4$. Pour tout entier $n \geqslant 1$, on note $z_n = (1 + i)^n$. L'objectif est de déterminer les plus petits entiers $n$ vérifiant certaines propriétés de $z_n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $z_n$ soit un nombre réel strictement négatif.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les premières puissances :
$$ z_1 = 1 + i, \qquad z_2 = 2i, \qquad z_3 = z_2(1+i) = 2i(1+i) = -2 + 2i, \qquad z_4 = (z_2)^2 = (2i)^2 = -4. $$
Ainsi $z_4 = -4$ est réel strictement négatif. Pour $n = 1$, $z_1 = 1+i$ n'est pas réel ; pour $n = 2$, $z_2 = 2i$ est imaginaire pur non nul ; pour $n = 3$, $z_3 = -2+2i$ n'est pas réel. Le plus petit entier qui convient est donc $n = 4$.`,
          skills: ["Puissance", "Forme algébrique", "Disjonction de cas"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $z_n$ soit un nombre réel strictement positif.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Écrivons $n = 4k + r$ avec $r \in \{0\,;\,1\,;\,2\,;\,3\}$. Comme $(1+i)^4 = -4$, on a
$$ z_n = (-4)^k (1+i)^r. $$
Pour que $z_n$ soit réel, il faut et il suffit que $r = 0$ (les calculs de la question 1 montrent que $1+i$, $2i$ et $-2+2i$ ne sont pas réels). Donc $n = 4k$, et $z_{4k} = (-4)^k$. Ce nombre est strictement positif si et seulement si $k$ est pair, c'est-à-dire $k = 2m$ avec $m \geqslant 1$, soit $n = 8m$. Le plus petit entier convient est donc $n = 8$ : en effet $z_8 = (-4)^2 = 16 > 0$, tandis que $z_4 = -4 < 0$.`,
          skills: ["Puissance", "Disjonction de cas", "Récurrence"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier $n \geqslant 1$ tel que $|z_n| > 1000$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 2,
          solution: r`Le module de $1 + i$ vaut $|1+i| = \sqrt{2}$. Par multiplicativité du module,
$$ |z_n| = |(1+i)^n| = (\sqrt{2})^n = 2^{n/2}. $$
La condition $|z_n| > 1000$ équivaut donc à $2^{n/2} > 1000$. Or
$$ 2^{10} = 1024 > 1000, \qquad \text{tandis que} \qquad 2^9 = 512 < 1000. $$
Comme la suite $(2^{n/2})$ est strictement croissante, on a $|z_n| \leqslant 2^{19/2} = 2^9\sqrt{2} \approx 724{,}1 < 1000$ pour $n \leqslant 19$, et $|z_{20}| = 2^{10} = 1024 > 1000$. Le plus petit entier cherché est donc $n = 20$.`,
          skills: ["Module", "Puissance", "Encadrement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équation mêlant module et conjugué",
      statement: r`On considère dans $\mathbb{C}$ l'équation
$$ (E) : \qquad z\,\overline{z} + (1 + i)\,z - 4 = 0. $$
On écrit $z = x + iy$ avec $x, y \in \mathbb{R}$. On rappelle que $z\,\overline{z} = x^2 + y^2$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre l'équation $(E)$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$z = 1 + i$ ou $z = -2 - 2i$`,
            r`$z = 1 - i$ ou $z = -2 + 2i$`,
            r`$z = 1 - i$ ou $z = 2 + 2i$`,
            r`$z = -1 + i$ ou $z = 2 - 2i$`,
          ],
          points: 2,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $z\overline{z} = x^2 + y^2$ et
$$ (1 + i)z = (1 + i)(x + iy) = x + iy + ix + i^2 y = (x - y) + i(x + y). $$
L'équation $(E)$ devient donc
$$ (x^2 + y^2 + x - y - 4) + i(x + y) = 0. $$
En identifiant parties réelle et imaginaire :
$$ \begin{cases} x^2 + y^2 + x - y - 4 = 0 \\ x + y = 0 \end{cases} $$
La seconde équation donne $y = -x$. En reportant dans la première :
$$ x^2 + x^2 + x + x - 4 = 0 \iff 2x^2 + 2x - 4 = 0 \iff x^2 + x - 2 = 0. $$
Or $x^2 + x - 2 = (x - 1)(x + 2)$, donc $x = 1$ ou $x = -2$. On obtient ainsi deux solutions : $z = 1 - i$ (pour $x = 1$, $y = -1$) et $z = -2 + 2i$ (pour $x = -2$, $y = 2$).
Vérification pour $z = 1 - i$ : $z\overline{z} = 2$ et $(1+i)(1-i) = 1 - i^2 = 2$, donc $2 + 2 - 4 = 0$. Pour $z = -2 + 2i$ : $z\overline{z} = 8$ et $(1+i)(-2+2i) = -2 + 2i - 2i + 2i^2 = -4$, donc $8 - 4 - 4 = 0$. La deuxième proposition est exacte.`,
          skills: ["Équation avec conjugué", "Module", "Système"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`On note $z_1 = 1 - i$ et $z_2 = -2 + 2i$ les solutions de $(E)$. Calculer $|z_1|^2 + |z_2|^2$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`On calcule séparément les carrés des modules :
$$ |z_1|^2 = |1 - i|^2 = 1^2 + (-1)^2 = 2, \qquad |z_2|^2 = |-2 + 2i|^2 = (-2)^2 + 2^2 = 8. $$
Donc
$$ |z_1|^2 + |z_2|^2 = 2 + 8 = 10. $$
On peut aussi remarquer que $z_2 = -2(1 - i) = -2z_1$, donc $|z_2|^2 = 4|z_1|^2 = 8$, et la somme vaut $5|z_1|^2 = 5 \times 2 = 10$.`,
          skills: ["Module", "Équation avec conjugué", "Calcul exact"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Toujours avec $z_1 = 1 - i$ et $z_2 = -2 + 2i$, déterminer la valeur exacte de $|z_1 z_2|$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Par multiplicativité du module,
$$ |z_1 z_2| = |z_1| \times |z_2| = \sqrt{2} \times \sqrt{8} = \sqrt{16} = 4. $$
On peut vérifier en calculant le produit :
$$ z_1 z_2 = (1 - i)(-2 + 2i) = -2 + 2i + 2i - 2i^2 = -2 + 4i + 2 = 4i, $$
dont le module vaut $|4i| = 4$.`,
          skills: ["Module", "Produit", "Équation avec conjugué"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Majoration optimale sur le disque unité",
      statement: r`Pour tout nombre complexe $z$, on pose
$$ f(z) = z^3 - 2z^2 + 3z - 1. $$
On rappelle que pour tout $z \in \mathbb{C}$ et tout entier $n \geqslant 1$, $|z^n| = |z|^n$, et que l'inégalité triangulaire se généralise à quatre termes : $|z_1 + z_2 + z_3 + z_4| \leqslant |z_1| + |z_2| + |z_3| + |z_4|$, avec égalité si et seulement si les $z_i$ non nuls ont le même argument.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Montrer que pour tout $z$ tel que $|z| \leqslant 1$, on a $|f(z)| \leqslant 7$. Justifier que la borne $7$ est atteinte sur le disque $|z| \leqslant 1$ et donner la valeur maximale de $|f(z)|$ sur ce disque.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $z \in \mathbb{C}$ tel que $|z| \leqslant 1$. Par inégalité triangulaire,
$$ |f(z)| = |z^3 - 2z^2 + 3z - 1| \leqslant |z|^3 + 2|z|^2 + 3|z| + 1. $$
Comme $0 \leqslant |z| \leqslant 1$, on a $|z|^3 \leqslant 1$, $|z|^2 \leqslant 1$ et $|z| \leqslant 1$, donc
$$ |f(z)| \leqslant 1 + 2 + 3 + 1 = 7. $$
La borne est atteinte pour $z = -1$ : en effet $|{-1}| = 1$ et
$$ f(-1) = (-1)^3 - 2(-1)^2 + 3(-1) - 1 = -1 - 2 - 3 - 1 = -7, $$
donc $|f(-1)| = 7$. La valeur maximale de $|f(z)|$ sur le disque unité est donc exactement $7$.`,
          skills: ["Module", "Inégalité triangulaire", "Majoration"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer l'unique nombre complexe $z$ de module $1$ tel que $|f(z)| = 7$.`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$z = 1$`,
            r`$z = i$`,
            r`$z = -1$`,
            r`$z = -i$`,
          ],
          points: 1.5,
          solution: r`Si $|z| = 1$ et $|f(z)| = 7$, l'inégalité triangulaire appliquée aux quatre nombres $z^3$, $-2z^2$, $3z$ et $-1$ est une égalité :
$$ |z^3 - 2z^2 + 3z - 1| = |z^3| + |-2z^2| + |3z| + |-1| = 1 + 2 + 3 + 1 = 7. $$
Les quatre nombres $z^3$, $-2z^2$, $3z$ et $-1$ doivent donc avoir le même argument. Comme $-1$ a pour argument $\pi$, le nombre $3z$ a aussi pour argument $\pi$, donc $z$ est un réel strictement négatif. Comme $|z| = 1$, on obtient $z = -1$, qui convient bien d'après la question 7. L'unique solution est donc $z = -1$ (troisième proposition).`,
          skills: ["Inégalité triangulaire", "Cas d'égalité", "Argument"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer la valeur exacte de $|f(i)|$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`On a $i^2 = -1$ et $i^3 = -i$, donc
$$ f(i) = i^3 - 2i^2 + 3i - 1 = -i - 2(-1) + 3i - 1 = -i + 2 + 3i - 1 = 1 + 2i. $$
Son module vaut
$$ |f(i)| = \sqrt{1^2 + 2^2} = \sqrt{1 + 4} = \sqrt{5}. $$
On a bien $\sqrt{5} \approx 2{,}24 \leqslant 7$, ce qui est cohérent avec la question 7.`,
          skills: ["Module", "Forme algébrique", "Évaluation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Binôme de Newton et somme binominale",
      statement: r`On rappelle la formule du binôme de Newton : pour tous nombres complexes $a, b$ et tout entier $n \geqslant 1$,
$$ (a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k. $$
Pour tout entier $n \geqslant 1$, on note $A_n$ la partie réelle de $(1 + i)^n$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Pour tout réel $x$, exprimer la partie réelle de $(x + i)^4$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^4-6*x^2+1", variable: "x" },
          points: 1.5,
          solution: r`D'après la formule du binôme de Newton,
$$ (x + i)^4 = x^4 + 4x^3 i + 6x^2 i^2 + 4x\,i^3 + i^4. $$
Or $i^2 = -1$, $i^3 = -i$ et $i^4 = 1$. Donc
$$ (x + i)^4 = x^4 + 4ix^3 - 6x^2 - 4ix + 1 = (x^4 - 6x^2 + 1) + i(4x^3 - 4x). $$
La partie imaginaire est $4x^3 - 4x$ et la partie réelle vaut
$$ \operatorname{Re}\big((x+i)^4\big) = x^4 - 6x^2 + 1. $$
Pour $x = 1$, on retrouve bien $(1+i)^4 = -4$ : $1 - 6 + 1 = -4$.`,
          skills: ["Binôme de Newton", "Partie réelle", "Calcul littéral"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer la valeur de $A_4$, partie réelle de $(1 + i)^4$.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1,
          solution: r`En appliquant la formule du binôme de Newton avec $a = 1$, $b = i$ et $n = 4$ :
$$ (1 + i)^4 = \binom{4}{0} + \binom{4}{1}i + \binom{4}{2}i^2 + \binom{4}{3}i^3 + \binom{4}{4}i^4 = 1 + 4i - 6 - 4i + 1 = -4. $$
La partie imaginaire s'annule et la partie réelle vaut $A_4 = -4$. On peut vérifier avec $(1+i)^2 = 2i$, d'où $(1+i)^4 = (2i)^2 = -4$.`,
          skills: ["Binôme de Newton", "Partie réelle", "Puissance"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour tout entier $m \geqslant 1$, quelle est la valeur de $A_{4m}$, partie réelle de $(1 + i)^{4m}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$A_{4m} = (-4)^m$`,
            r`$A_{4m} = 4^m$`,
            r`$A_{4m} = (-4)^{2m}$`,
            r`$A_{4m} = 0$`,
          ],
          points: 1.5,
          solution: r`On sait que $(1 + i)^4 = -4$. Donc, pour tout entier $m \geqslant 1$,
$$ (1 + i)^{4m} = \big((1 + i)^4\big)^m = (-4)^m, $$
qui est un nombre réel. Sa partie réelle est donc $A_{4m} = (-4)^m$. On vérifie pour $m = 1$ : $A_4 = -4 = (-4)^1$ ; pour $m = 2$ : $A_8 = 16 = (-4)^2$. Les autres propositions sont fausses : pour $m = 1$, $4^1 = 4 \neq -4$, $(-4)^2 = 16 \neq -4$ et $A_4 = -4 \neq 0$. La première proposition est exacte.`,
          skills: ["Binôme de Newton", "Puissance", "Suite géométrique"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`**Question pour aller plus loin.** En utilisant ce qui précède, déterminer le reste de la division euclidienne de $A_{2024}$ par $5$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par exprimer $A_n$ à l'aide du binôme de Newton :
$$ (1 + i)^n = \sum_{k=0}^{n} \binom{n}{k} i^k. $$
Dans cette somme, les termes de partie réelle non nulle correspondent aux $k$ pairs : $i^k = 1$ si $k \equiv 0 \pmod 4$ et $i^k = -1$ si $k \equiv 2 \pmod 4$. Ainsi
$$ A_n = \sum_{\substack{0 \leqslant k \leqslant n \\ k \equiv 0 \ (4)}} \binom{n}{k} - \sum_{\substack{0 \leqslant k \leqslant n \\ k \equiv 2 \ (4)}} \binom{n}{k}. $$
Or $2024 = 4 \times 506$. D'après la question 12, appliquée avec $m = 506$,
$$ A_{2024} = (-4)^{506} = 4^{506}. $$
Il reste à calculer $4^{506}$ modulo $5$. Comme $4 \equiv -1 \pmod 5$, on a
$$ 4^{506} \equiv (-1)^{506} \equiv 1 \pmod 5, $$
car $506$ est pair. Le reste de la division euclidienne de $A_{2024}$ par $5$ est donc $1$. On peut contrôler la démarche sur un petit cas : $A_4 = -4 \equiv 1 \pmod 5$, ce qui correspond bien à $(-4)^1 \equiv 1 \pmod 5$.`,
          skills: ["Binôme de Newton", "Puissance", "Congruences", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
