import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations n°4.
 * Problème de synthèse : puissances de (1+i) et somme géométrique (réinvestissement
 * des suites), équations du type z z̄ + az + b z̄ + c = 0, étude de z + 1/z réel ou imaginaire pur.
 */
const exam: Exam = {
  id: "llg-exp-complexes-algebrique-4",
  levelId: "expertes",
  chapterId: "exp-complexes-algebrique",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : puissances de 1 + i et somme géométrique en réinvestissement des suites, équations mêlant z, son conjugué et son module, caractérisation des complexes z tels que z + 1/z soit réel ou imaginaire pur. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Puissances",
    "Équations dans C",
    "Module",
    "Synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Puissances de 1 + i et somme géométrique",
      statement: r`Pour tout entier naturel $n$, on pose
$$ z_n = (1 + i)^n. $$
Ainsi $z_0 = 1$, $z_1 = 1 + i$ et $z_2 = 2i$. On rappelle que pour tous nombres complexes $q$ et $S$ et pour tout entier $n \geqslant 1$, si $q \neq 1$,
$$ 1 + q + q^2 + \cdots + q^{n-1} = \dfrac{q^n - 1}{q - 1}, $$
égalité qui se démontre en développant $(q - 1)(1 + q + \cdots + q^{n-1})$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $z_4$.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.5,
          solution: r`On a $z_2 = (1 + i)^2 = 1 + 2i + i^2 = 2i$. Donc
$$ z_4 = (1 + i)^4 = \big((1 + i)^2\big)^2 = (2i)^2 = 4i^2 = -4. $$
Ainsi $z_4 = -4$ : le nombre $z_4$ est réel négatif.`,
          skills: ["Puissance", "Forme algébrique", "Puissances de i"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur exacte du module $|z_8|$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.5,
          solution: r`On sait que $|1 + i| = \sqrt{1^2 + 1^2} = \sqrt{2}$. Par multiplicativité du module,
$$ |z_n| = |(1 + i)^n| = |1 + i|^n = (\sqrt{2})^n. $$
Pour $n = 8$ :
$$ |z_8| = (\sqrt{2})^8 = \big((\sqrt{2})^2\big)^4 = 2^4 = 16. $$
On peut le vérifier directement : $z_4 = -4$, donc $z_8 = (z_4)^2 = (-4)^2 = 16$, de module $16$.`,
          skills: ["Module", "Puissance", "Suite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour quels entiers naturels $n$ le nombre $z_n$ est-il réel ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Les entiers $n$ multiples de $4$`,
            r`Les entiers $n$ multiples de $3$`,
            r`Les entiers $n$ pairs`,
            r`Tous les entiers $n$`,
          ],
          points: 1.75,
          solution: r`Écrivons $z_n = (1 + i)^n$ selon la division euclidienne de $n$ par $4$ : $n = 4k + r$ avec $r \in \{0\,;\,1\,;\,2\,;\,3\}$. Comme $(1+i)^4 = -4$, on a $(1+i)^{4k} = (-4)^k$ et donc $z_n = (-4)^k (1+i)^r$. Examinons les quatre restes :
- si $r = 0$, $z_n = (-4)^k$, qui est réel ;
- si $r = 1$, $z_n = (-4)^k(1 + i)$, dont la partie imaginaire vaut $(-4)^k \neq 0$ : non réel ;
- si $r = 2$, $z_n = (-4)^k \cdot 2i$, de partie imaginaire $2(-4)^k \neq 0$ : non réel ;
- si $r = 3$, $z_n = (-4)^k(-2 + 2i)$, de partie imaginaire $2(-4)^k \neq 0$ : non réel.

Ainsi $z_n$ est réel si et seulement si $r = 0$, c'est-à-dire si et seulement si $n$ est un multiple de $4$. La première proposition est exacte.`,
          skills: ["Puissance", "Disjonction de cas", "Module"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On pose $S = z_0 + z_1 + z_2 + \cdots + z_7$. Montrer, à l'aide de l'identité rappelée, que $S$ est un imaginaire pur, puis donner sa partie imaginaire.`,
          answer: { type: "numeric", value: -15, tolerance: 0 },
          points: 1.75,
          solution: r`Il s'agit de la somme géométrique de raison $q = 1 + i$ :
$$ S = 1 + q + q^2 + \cdots + q^7 = \dfrac{q^8 - 1}{q - 1}. $$
Or $q^4 = -4$, donc $q^8 = (-4)^2 = 16$, et $q - 1 = i$. Ainsi
$$ S = \dfrac{16 - 1}{i} = \dfrac{15}{i} = -15i, $$
car $\dfrac{1}{i} = \dfrac{-i}{i \times (-i)} = -i$ (en effet $i \times (-i) = 1$). Donc $S = -15i$ est bien un imaginaire pur, de partie imaginaire $-15$. On peut vérifier la démarche : $(q - 1)S = qS - S = (q^8 + \cdots + q) - (1 + q + \cdots + q^7) = q^8 - 1 = 15$, donc $i S = 15$ et $S = -15i$.`,
          skills: ["Somme géométrique", "Puissance", "Forme algébrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations mêlant z, son conjugué et son module",
      statement: r`On considère les deux équations d'inconnue $z \in \mathbb{C}$ :
$$ (E_1) : \qquad z\,\overline{z} + 2z - 3 = 0, \qquad\qquad (E_2) : \qquad z\,\overline{z} + 2iz - 2\overline{z} - 2 = 0. $$
On écrit $z = x + iy$ avec $x, y \in \mathbb{R}$ ; on rappelle que $z\,\overline{z} = x^2 + y^2 = |z|^2$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre l'équation $(E_1)$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = 1$ ou $z = -3$`,
            r`$z = 1$ ou $z = 3$`,
            r`$z = -1$ ou $z = 3$`,
            r`$z = 1$ uniquement`,
          ],
          points: 1.75,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $z\,\overline{z} = x^2 + y^2$ et $2z = 2x + 2iy$. L'équation $(E_1)$ devient
$$ x^2 + y^2 + 2x - 3 + 2iy = 0. $$
En identifiant parties réelle et imaginaire, on obtient le système
$$ \begin{cases} x^2 + y^2 + 2x - 3 = 0 \\ 2y = 0 \end{cases} $$
La seconde équation donne $y = 0$. En reportant dans la première :
$$ x^2 + 2x - 3 = 0 \iff (x - 1)(x + 3) = 0 \iff x = 1 \text{ ou } x = -3. $$
L'ensemble des solutions de $(E_1)$ est donc $\{1\,;\,-3\}$. Vérification : $1 + 2 - 3 = 0$ et $9 + 2(-3) - 3 = 0$. La première proposition est exacte.`,
          skills: ["Équation avec conjugué", "Module", "Parties réelle et imaginaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`On note $z_1 = 1$ et $z_2 = -3$ les solutions de $(E_1)$. Calculer $|z_1|^2 + |z_2|^2$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`On a $|z_1|^2 = 1^2 = 1$ et $|z_2|^2 = (-3)^2 = 9$. Donc
$$ |z_1|^2 + |z_2|^2 = 1 + 9 = 10. $$
On peut aussi remarquer que $z_1$ et $z_2$ sont réels, donc $|z_1|^2 = z_1^2$ et $|z_2|^2 = z_2^2$, et
$$ z_1^2 + z_2^2 = (z_1 + z_2)^2 - 2z_1z_2 = (-2)^2 - 2(-3) = 4 + 6 = 10, $$
ce qui confirme le résultat.`,
          skills: ["Module", "Équation avec conjugué", "Calcul exact"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre l'équation $(E_2)$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$z = 1 + i$ ou $z = -1 - i$`,
            r`$z = 1 - i$ ou $z = -1 + i$`,
            r`$z = 1 - i$ ou $z = 1 + i$`,
            r`$z = -1 - i$ ou $z = -1 + i$`,
          ],
          points: 1.75,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $\overline{z} = x - iy$ et
$$ 2iz = 2i(x + iy) = -2y + 2ix, \qquad -2\overline{z} = -2x + 2iy. $$
Ainsi
$$ z\,\overline{z} + 2iz - 2\overline{z} - 2 = (x^2 + y^2 - 2y - 2x - 2) + i(2x + 2y). $$
En identifiant parties réelle et imaginaire, on obtient
$$ \begin{cases} x^2 + y^2 - 2x - 2y - 2 = 0 \\ x + y = 0 \end{cases} $$
La seconde équation donne $y = -x$. En reportant dans la première :
$$ x^2 + x^2 - 2x + 2x - 2 = 0 \iff 2x^2 - 2 = 0 \iff x^2 = 1, $$
donc $x = 1$ et $y = -1$, ou $x = -1$ et $y = 1$. Les solutions de $(E_2)$ sont donc $z = 1 - i$ et $z = -1 + i$.
Vérification pour $z = 1 - i$ : $|z|^2 = 2$, $2iz = 2i(1-i) = 2 + 2i$, $-2\overline{z} = -2(1+i) = -2 - 2i$, et $2 + (2+2i) + (-2-2i) - 2 = 0$. La deuxième proposition est exacte.`,
          skills: ["Équation avec conjugué", "Module", "Système"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Avec les solutions $z_3 = 1 - i$ et $z_4 = -1 + i$ de $(E_2)$, déterminer la valeur exacte de $|z_3 z_4|$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Par multiplicativité du module,
$$ |z_3 z_4| = |z_3| \times |z_4|. $$
Or $|z_3| = |1 - i| = \sqrt{1^2 + (-1)^2} = \sqrt{2}$ et $|z_4| = |-1 + i| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$. Donc
$$ |z_3 z_4| = \sqrt{2} \times \sqrt{2} = 2. $$
On peut vérifier en calculant le produit : $z_3 z_4 = (1 - i)(-1 + i) = -(1 - i)^2 = -(1 - 2i + i^2) = -( -2i) = 2i$, et $|2i| = 2$.`,
          skills: ["Module", "Produit", "Équation avec conjugué"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude de z + 1/z pour z non nul",
      statement: r`Pour tout nombre complexe non nul $z$, on pose
$$ Z(z) = z + \dfrac{1}{z}. $$
On écrit $z = x + iy$ avec $x, y \in \mathbb{R}$ non tous les deux nuls, et on note $r^2 = |z|^2 = x^2 + y^2 > 0$. On rappelle que
$$ \dfrac{1}{z} = \dfrac{\overline{z}}{z\,\overline{z}} = \dfrac{x - iy}{x^2 + y^2}. $$`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $z = 1 + i$, calculer la partie imaginaire de $Z(z)$.`,
          answer: { type: "numeric", value: 0.5 },
          points: 1.5,
          solution: r`On a $|1 + i|^2 = 2$ et $\overline{1 + i} = 1 - i$, donc
$$ \dfrac{1}{1 + i} = \dfrac{1 - i}{2} = \dfrac{1}{2} - \dfrac{1}{2}i. $$
Ainsi
$$ Z(1 + i) = (1 + i) + \left(\dfrac{1}{2} - \dfrac{1}{2}i\right) = \dfrac{3}{2} + \dfrac{1}{2}i. $$
La partie imaginaire de $Z(1 + i)$ vaut donc $\dfrac{1}{2} = 0{,}5$. On peut vérifier avec la formule générale : $\operatorname{Im} Z = y\left(1 - \dfrac{1}{r^2}\right) = 1 \times \left(1 - \dfrac{1}{2}\right) = \dfrac{1}{2}$.`,
          skills: ["Inverse", "Forme algébrique", "Partie imaginaire"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Soit $x \in \mathbb{R}$ et $z = x + i$. Exprimer la partie imaginaire de $Z(z)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2/(x^2+1)", variable: "x" },
          points: 1.5,
          solution: r`Ici $y = 1$ et $r^2 = x^2 + 1$. On a
$$ \dfrac{1}{z} = \dfrac{x - i}{x^2 + 1}. $$
Donc
$$ Z(z) = (x + i) + \left(\dfrac{x}{x^2 + 1} - \dfrac{i}{x^2 + 1}\right) = \left(x + \dfrac{x}{x^2+1}\right) + i\left(1 - \dfrac{1}{x^2+1}\right). $$
La partie imaginaire vaut
$$ 1 - \dfrac{1}{x^2 + 1} = \dfrac{(x^2 + 1) - 1}{x^2 + 1} = \dfrac{x^2}{x^2 + 1}. $$
Ainsi, pour tout réel $x$, $\operatorname{Im} Z(x + i) = \dfrac{x^2}{x^2 + 1}$. Pour $x = 1$, on retrouve bien $\dfrac{1}{2}$.`,
          skills: ["Inverse", "Parties réelle et imaginaire", "Calcul littéral"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les propositions suivantes, laquelle caractérise les nombres complexes $z \neq 0$ tels que $Z(z)$ soit réel ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z$ est réel ou $|z| = 1$`,
            r`$z$ est réel uniquement`,
            r`$|z| = 1$ uniquement`,
            r`$z$ est imaginaire pur ou $|z| = 1$`,
          ],
          points: 2,
          solution: r`Calculons la partie imaginaire de $Z(z)$ pour $z = x + iy \neq 0$ :
$$ Z(z) = (x + iy) + \dfrac{x - iy}{r^2} = x\left(1 + \dfrac{1}{r^2}\right) + iy\left(1 - \dfrac{1}{r^2}\right), $$
où $r^2 = x^2 + y^2 > 0$. Donc
$$ \operatorname{Im} Z(z) = y\left(1 - \dfrac{1}{r^2}\right) = \dfrac{y(r^2 - 1)}{r^2}. $$
Ainsi $Z(z)$ est réel si et seulement si $y(r^2 - 1) = 0$, c'est-à-dire si et seulement si $y = 0$ (donc $z$ réel) ou $r^2 = 1$ (donc $|z| = 1$). La première proposition est exacte. Les autres sont incomplètes ou fausses : par exemple $z = i$ est imaginaire pur, $|z| = 1$ et $Z(i) = 0$ est bien réel, ce qui contredit « $z$ réel uniquement » ; et $z = 2$ est réel mais $|z| \neq 1$, ce qui contredit « $|z| = 1$ uniquement ».`,
          skills: ["Inverse", "Module", "Équation avec conjugué", "Synthèse"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les propositions suivantes, laquelle caractérise les nombres complexes $z \neq 0$ tels que $Z(z)$ soit imaginaire pur ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$|z| = 1$`,
            r`$z$ est réel ou $|z| = 1$`,
            r`$z$ est imaginaire pur`,
            r`$z$ est imaginaire pur ou $|z| = 1$`,
          ],
          points: 2,
          solution: r`Reprenons la forme algébrique obtenue à la question 11 :
$$ \operatorname{Re} Z(z) = x\left(1 + \dfrac{1}{r^2}\right) = \dfrac{x(r^2 + 1)}{r^2}. $$
Comme $r^2 + 1 > 0$ et $r^2 > 0$, la partie réelle de $Z(z)$ est nulle si et seulement si $x = 0$, c'est-à-dire si et seulement si $z$ est imaginaire pur (avec $z \neq 0$). En effet, dans ce cas $z = iy$ avec $y \neq 0$ et
$$ Z(iy) = iy + \dfrac{1}{iy} = iy - \dfrac{i}{y} = i\left(y - \dfrac{1}{y}\right), $$
qui est bien imaginaire pur. La condition $|z| = 1$ ne suffit pas à rendre $Z(z)$ imaginaire pur : pour $z = 1$, $Z(1) = 2$ est réel non nul. La seule proposition exacte est donc la troisième : $z$ est imaginaire pur.`,
          skills: ["Inverse", "Module", "Parties réelle et imaginaire", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
