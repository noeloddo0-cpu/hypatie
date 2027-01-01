import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations n°3.
 * Épreuve équilibrée en quatre exercices : calcul exact et puissances,
 * équation avec conjugué et quotient, majoration du module sur le cercle unité,
 * suite réelle définie par u_n = (1+i)^n + (1-i)^n.
 */
const exam: Exam = {
  id: "llg-exp-complexes-algebrique-3",
  levelId: "expertes",
  chapterId: "exp-complexes-algebrique",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : calcul exact et puissances dans C, équation mêlant z et son conjugué, majoration optimale du module sur le cercle unité, suite réelle définie par u_n = (1+i)^n + (1-i)^n. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Forme algébrique",
    "Équation avec conjugué",
    "Inégalité triangulaire",
    "Suite complexe",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Calcul exact : quotient, module et puissance",
      statement: r`On considère le nombre complexe
$$ z = \dfrac{3 + i}{1 - i}. $$
On rappelle que pour tout $z = x + iy$ avec $x, y \in \mathbb{R}$ et pour tout entier $n \geqslant 1$, $z^n$ se calcule par développements successifs en utilisant $i^2 = -1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la forme algébrique de $z$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = 1 + 2i$`,
            r`$z = 1 - 2i$`,
            r`$z = 2 + i$`,
            r`$z = \dfrac{3 - i}{2}$`,
          ],
          points: 1.5,
          solution: r`On multiplie le numérateur et le dénominateur par le conjugué $1 + i$ de $1 - i$ :
$$ z = \dfrac{(3 + i)(1 + i)}{(1 - i)(1 + i)} = \dfrac{3 + 3i + i + i^2}{1^2 + 1^2} = \dfrac{3 + 4i - 1}{2} = \dfrac{2 + 4i}{2} = 1 + 2i. $$
La partie réelle de $z$ est $1$ et sa partie imaginaire est $2$. Seule la première proposition est exacte.`,
          skills: ["Forme algébrique", "Quotient", "Conjugué"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur exacte de $|z|$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question 1, $z = 1 + 2i$, donc
$$ |z| = \sqrt{1^2 + 2^2} = \sqrt{5}. $$
On peut le vérifier par la multiplicativité du module :
$$ |z| = \dfrac{|3 + i|}{|1 - i|} = \dfrac{\sqrt{3^2 + 1^2}}{\sqrt{1^2 + (-1)^2}} = \dfrac{\sqrt{10}}{\sqrt{2}} = \sqrt{\dfrac{10}{2}} = \sqrt{5}. $$
Le module de $z$ vaut bien $\sqrt{5}$.`,
          skills: ["Module", "Quotient", "Forme algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $z^2$, puis en déduire $z^4$ et déterminer la partie réelle de $z^4$.`,
          answer: { type: "numeric", value: -7, tolerance: 0 },
          points: 2,
          solution: r`Avec $z = 1 + 2i$, on a
$$ z^2 = (1 + 2i)^2 = 1 + 4i + 4i^2 = 1 + 4i - 4 = -3 + 4i. $$
Puis
$$ z^4 = (z^2)^2 = (-3 + 4i)^2 = (-3)^2 - 2 \times 3 \times 4i + (4i)^2 = 9 - 24i - 16 = -7 - 24i. $$
La partie réelle de $z^4$ vaut donc $-7$ et sa partie imaginaire $-24$. On vérifie la cohérence du module : $|z^4| = |z|^4 = (\sqrt{5})^4 = 25$ et $\sqrt{(-7)^2 + (-24)^2} = \sqrt{49 + 576} = \sqrt{625} = 25$. Ainsi $\operatorname{Re}(z^4) = -7$.`,
          skills: ["Puissance", "Forme algébrique", "Module"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équation avec conjugué et quotient",
      statement: r`On considère dans $\mathbb{C}$ l'équation
$$ (E) : \qquad z + (1 + i)\,\overline{z} = 5 + 2i. $$
On écrit $z = x + iy$ avec $x, y \in \mathbb{R}$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre l'équation $(E)$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = 2 + i$`,
            r`$z = 2 - i$`,
            r`$z = 1 + 2i$`,
            r`$z = 3 + i$`,
          ],
          points: 2,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$, de sorte que $\overline{z} = x - iy$. Alors
$$ (1 + i)\,\overline{z} = (1 + i)(x - iy) = x - iy + ix - i^2 y = (x + y) + i(x - y). $$
Ainsi
$$ z + (1 + i)\,\overline{z} = (x + iy) + \big((x + y) + i(x - y)\big) = (2x + y) + ix. $$
L'équation $(E)$ équivaut donc à
$$ \begin{cases} 2x + y = 5 \\ x = 2 \end{cases} $$
La seconde équation donne $x = 2$, puis la première donne $y = 5 - 2x = 5 - 4 = 1$. La solution est donc unique : $z = 2 + i$. Vérification : $(1+i)\overline{z} = (1+i)(2-i) = 2 - i + 2i + 1 = 3 + i$, et $z + (1+i)\overline{z} = (2+i) + (3+i) = 5 + 2i$. La première proposition est exacte.`,
          skills: ["Équation avec conjugué", "Parties réelle et imaginaire", "Système"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Avec la solution $z = 2 + i$ de $(E)$, calculer $|z|^2$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $z = 2 + i$,
$$ |z|^2 = 2^2 + 1^2 = 4 + 1 = 5. $$
On peut aussi écrire $|z|^2 = z\,\overline{z} = (2 + i)(2 - i) = 4 - i^2 = 4 + 1 = 5$. Ainsi $|z|^2 = 5$ et $|z| = \sqrt{5}$.`,
          skills: ["Module", "Conjugué", "Calcul exact"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On pose $z' = \dfrac{z - 1}{z + 1}$, où $z = 2 + i$. Déterminer la partie imaginaire de $z'$.`,
          answer: { type: "numeric", value: 0.2 },
          points: 1.5,
          solution: r`Avec $z = 2 + i$, on a $z - 1 = 1 + i$ et $z + 1 = 3 + i$. Donc
$$ z' = \dfrac{1 + i}{3 + i} = \dfrac{(1 + i)(3 - i)}{(3 + i)(3 - i)} = \dfrac{3 - i + 3i - i^2}{3^2 + 1^2} = \dfrac{3 + 2i + 1}{10} = \dfrac{4 + 2i}{10} = \dfrac{2}{5} + \dfrac{1}{5}i. $$
La partie imaginaire de $z'$ vaut donc $\dfrac{1}{5} = 0{,}2$. On peut contrôler le module : $|z'| = \dfrac{|1+i|}{|3+i|} = \dfrac{\sqrt{2}}{\sqrt{10}} = \dfrac{1}{\sqrt{5}}$, et $\left|\dfrac{2}{5} + \dfrac{1}{5}i\right| = \dfrac{\sqrt{5}}{5} = \dfrac{1}{\sqrt{5}}$.`,
          skills: ["Quotient", "Conjugué", "Partie imaginaire"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Majoration optimale du module sur le cercle unité",
      statement: r`Pour tout nombre complexe $z$, on pose
$$ g(z) = z^2 - 2z + 3. $$
On note $\mathcal{U} = \{z \in \mathbb{C} : |z| = 1\}$ l'ensemble des nombres complexes de module $1$. On rappelle que pour tous $z_1, z_2, z_3 \in \mathbb{C}$, $|z_1 + z_2 + z_3| \leqslant |z_1| + |z_2| + |z_3|$, avec égalité si et seulement si $z_1, z_2, z_3$ sont nuls ou ont tous le même argument.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Montrer que pour tout $z \in \mathcal{U}$, $|g(z)| \leqslant 6$, puis justifier que $6$ est la plus grande valeur possible de $|g(z)|$ sur $\mathcal{U}$. Donner cette valeur maximale.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 2,
          solution: r`Soit $z \in \mathcal{U}$, c'est-à-dire $|z| = 1$. Alors $|z^2| = |z|^2 = 1$, $|-2z| = 2|z| = 2$ et $|3| = 3$. Par inégalité triangulaire,
$$ |g(z)| = |z^2 - 2z + 3| \leqslant |z^2| + |-2z| + |3| = 1 + 2 + 3 = 6. $$
La borne $6$ est atteinte : pour $z = -1$, on a $|z| = 1$ et
$$ g(-1) = (-1)^2 - 2(-1) + 3 = 1 + 2 + 3 = 6, $$
donc $|g(-1)| = 6$. La plus grande valeur possible de $|g(z)|$ sur $\mathcal{U}$ est donc exactement $6$.`,
          skills: ["Module", "Inégalité triangulaire", "Majoration"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer l'unique nombre complexe $z \in \mathcal{U}$ tel que $|g(z)| = 6$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = -1$`,
            r`$z = 1$`,
            r`$z = i$`,
            r`$z = -i$`,
          ],
          points: 1.5,
          solution: r`Supposons $z \in \mathcal{U}$ et $|g(z)| = 6$. L'inégalité triangulaire appliquée à $z^2$, $-2z$ et $3$ est alors une égalité :
$$ |z^2 + (-2z) + 3| = |z^2| + |-2z| + |3| = 6. $$
Les trois nombres complexes non nuls $z^2$, $-2z$ et $3$ doivent donc avoir le même argument. Comme $3$ est un réel strictement positif, son argument est $0$ : ainsi $-2z$ a pour argument $0$, donc $-2z$ est un réel strictement positif. Comme $|z| = 1$, il vient $z = -1$. Réciproquement, $z = -1$ convient d'après la question 7. L'unique solution est donc $z = -1$ : première proposition.`,
          skills: ["Inégalité triangulaire", "Cas d'égalité", "Argument"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer la valeur exacte de $|g(i)|$.`,
          answer: { type: "numeric", value: 2 * Math.SQRT2 },
          points: 1.5,
          solution: r`On a $i^2 = -1$, donc
$$ g(i) = i^2 - 2i + 3 = -1 - 2i + 3 = 2 - 2i. $$
Son module vaut
$$ |g(i)| = \sqrt{2^2 + (-2)^2} = \sqrt{4 + 4} = \sqrt{8} = 2\sqrt{2}. $$
On a bien $2\sqrt{2} \approx 2{,}83 \leqslant 6$, ce qui est cohérent avec la majoration de la question 7.`,
          skills: ["Module", "Forme algébrique", "Évaluation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Suite réelle définie par u_n = (1+i)^n + (1-i)^n",
      statement: r`Pour tout entier naturel $n$, on pose
$$ u_n = (1 + i)^n + (1 - i)^n. $$
Les premières valeurs sont $u_0 = 2$ et $u_1 = 2$. On remarque que $1 + i$ et $1 - i$ sont conjugués.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer $u_4$.`,
          answer: { type: "numeric", value: -8, tolerance: 0 },
          points: 1.5,
          solution: r`On calcule $(1 + i)^2 = 1 + 2i + i^2 = 2i$, donc
$$ (1 + i)^4 = (2i)^2 = 4i^2 = -4. $$
Comme $1 - i = \overline{1 + i}$, on a $(1 - i)^4 = \overline{(1 + i)^4} = -4$. Ainsi
$$ u_4 = (1 + i)^4 + (1 - i)^4 = -4 + (-4) = -8. $$
On peut vérifier les valeurs intermédiaires : $u_2 = 2i + (-2i) = 0$ et $u_3 = -2+2i + (-2-2i) = -4$.`,
          skills: ["Puissance", "Conjugué", "Suite"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Que peut-on affirmer sur le nombre $u_n$ pour tout entier naturel $n$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$u_n$ est un nombre réel pour tout entier $n$.`,
            r`$u_n$ est un imaginaire pur pour tout entier $n$.`,
            r`$u_n$ est réel seulement lorsque $n$ est pair.`,
            r`$u_n = 2(1 + i)^n$ pour tout entier $n$.`,
          ],
          points: 1.5,
          solution: r`Pour tout entier $n$, on a $(1 - i)^n = \overline{(1 + i)^n}$ : en effet, $1 - i = \overline{1+i}$ et le conjugué d'une puissance est la puissance du conjugué. Ainsi
$$ u_n = (1+i)^n + \overline{(1+i)^n}. $$
Or pour tout nombre complexe $Z$, on sait que $Z + \overline{Z} = 2\,\operatorname{Re}(Z) \in \mathbb{R}$. Donc $u_n$ est réel pour tout entier $n$ : la première proposition est vraie.
La deuxième est fausse (par exemple $u_1 = 2 \neq 0$ n'est pas imaginaire pur). La troisième est fausse car $u_1 = 2$ est réel avec $n = 1$ impair. La quatrième est fausse car $u_1 = 2$ alors que $2(1+i) = 2 + 2i \neq 2$.`,
          skills: ["Conjugué", "Parties réelle et imaginaire", "Suite"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`On admet que la suite $(u_n)$ vérifie, pour tout entier $n \geqslant 0$,
$$ u_{n+2} = 2u_{n+1} - 2u_n. $$
Sachant que $u_6 = 0$ et $u_7 = 16$, calculer $u_8$.`,
          answer: { type: "numeric", value: 32, tolerance: 0 },
          points: 2,
          solution: r`Appliquons la relation de récurrence admise avec $n = 6$ :
$$ u_8 = 2u_7 - 2u_6 = 2 \times 16 - 2 \times 0 = 32. $$
On peut vérifier directement : $(1+i)^8 = \big((1+i)^4\big)^2 = (-4)^2 = 16$ et, par conjugaison, $(1-i)^8 = 16$, d'où $u_8 = 16 + 16 = 32$. On peut aussi vérifier la relation sur les premiers termes : $u_4 = -8$, $u_5 = 2u_4 - 2u_3 = -16 + 8 = -8$, $u_6 = 2u_5 - 2u_4 = -16 + 16 = 0$ et $u_7 = 2u_6 - 2u_5 = 0 + 16 = 16$. Le calcul est cohérent : $u_8 = 32$.`,
          skills: ["Suite", "Récurrence", "Puissance"],
        },
      ],
    },
  ],
};

export default exam;
