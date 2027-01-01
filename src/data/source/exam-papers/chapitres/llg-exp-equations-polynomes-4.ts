import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C n°4.
 * Problème de synthèse : réinvestissement des nombres complexes (équation z et conjugué,
 * ensembles de points), polynôme de degré 4 à racines réelles et complexes conjuguées,
 * famille de trinômes P_x(z) = z² - 2xz + x² + x - 2 et étude selon le paramètre.
 */
const exam: Exam = {
  id: "llg-exp-equations-polynomes-4",
  levelId: "expertes",
  chapterId: "exp-equations-polynomes",
  title: "Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement des nombres complexes et des ensembles de points, polynôme de degré 4 et racines conjuguées, famille de trinômes dépendant d'un paramètre réel. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Réinvestissement",
    "Degré 4",
    "Paramètre réel",
    "Relations coefficients-racines",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : équations mêlant z et conjugué, ensembles de points",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. On rappelle que pour $z = x + iy$ avec $x, y \in \mathbb{R}$, on a $\overline{z} = x - iy$, $|z|^2 = x^2 + y^2$ et, pour un point $M$ d'affixe $z$ et un point $\Omega$ d'affixe $\omega$, la distance $\Omega M$ vaut $|z - \omega|$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $2z + \overline{z} = 3 + i$, puis déterminer la valeur exacte du module de sa solution.`,
          answer: { type: "numeric", value: Math.SQRT2 },
          points: 2,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $\overline{z} = x - iy$ et
$$ 2z + \overline{z} = 2(x + iy) + (x - iy) = 3x + iy. $$
L'équation $2z + \overline{z} = 3 + i$ équivaut donc à
$$ 3x = 3 \qquad \text{et} \qquad y = 1. $$
On obtient $x = 1$ et $y = 1$, donc l'unique solution est
$$ z = 1 + i. $$
Son module vaut
$$ |z| = |1 + i| = \sqrt{1^2 + 1^2} = \sqrt{2}. $$
Vérification : $2(1+i) + (1-i) = 2 + 2i + 1 - i = 3 + i$. La valeur exacte demandée est $\sqrt{2}$.`,
          skills: ["Équation avec le conjugué", "Forme algébrique", "Module", "Réinvestissement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $z + 2\overline{z} = 4 - 3i$, puis déterminer la valeur exacte du module de sa solution.`,
          answer: { type: "numeric", value: Math.sqrt(97) / 3 },
          points: 2,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors
$$ z + 2\overline{z} = (x + iy) + 2(x - iy) = 3x - iy. $$
L'équation devient
$$ 3x - iy = 4 - 3i. $$
En identifiant parties réelle et imaginaire :
$$ 3x = 4 \implies x = \dfrac{4}{3}, \qquad -y = -3 \implies y = 3. $$
L'unique solution est donc
$$ z = \dfrac{4}{3} + 3i. $$
Son module vaut
$$ |z| = \sqrt{\left(\dfrac{4}{3}\right)^2 + 3^2} = \sqrt{\dfrac{16}{9} + 9} = \sqrt{\dfrac{16 + 81}{9}} = \sqrt{\dfrac{97}{9}} = \dfrac{\sqrt{97}}{3}. $$
Vérification : $z + 2\overline{z} = \left(\dfrac{4}{3} + 3i\right) + 2\left(\dfrac{4}{3} - 3i\right) = \dfrac{12}{3} - 3i = 4 - 3i$. La valeur exacte est $\dfrac{\sqrt{97}}{3} \approx 3{,}283$.`,
          skills: ["Équation avec le conjugué", "Module", "Réinvestissement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle décrit exactement l'ensemble des points $M$ d'affixe $z$ tels que $|z - 1 - i| = |z + 1|$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La droite d'équation $y = -2x + \dfrac{1}{2}$.`,
            r`La droite d'équation $y = 2x + \dfrac{1}{2}$.`,
            r`Le cercle de centre $O$ et de rayon $1$.`,
            r`La médiatrice du segment d'extrémités les points d'affixes $1 + i$ et $1$.`,
          ],
          points: 2.5,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. La condition s'écrit
$$ |z - (1 + i)| = |z - (-1)|, $$
ce qui signifie que la distance de $M$ au point $\Omega(1 + i)$ est égale à la distance de $M$ au point $A(-1)$ : l'ensemble cherché est la médiatrice du segment $[\Omega A]$. Pour en trouver une équation, élevons au carré :
$$ (x - 1)^2 + (y - 1)^2 = (x + 1)^2 + y^2. $$
En développant :
$$ x^2 - 2x + 1 + y^2 - 2y + 1 = x^2 + 2x + 1 + y^2. $$
En simplifiant $x^2 + y^2$ et en regroupant :
$$ -2x - 2y + 2 = 2x + 1 \iff -2y = 4x - 1 \iff y = -2x + \dfrac{1}{2}. $$
L'ensemble cherché est donc la droite d'équation $y = -2x + \dfrac{1}{2}$ : la première proposition est exacte. On vérifie qu'elle passe par le milieu $I$ de $[\Omega A]$, d'affixe $\dfrac{(1+i) + (-1)}{2} = \dfrac{i}{2}$, soit $I\left(0\,;\,\dfrac{1}{2}\right)$ : en effet $-2 \times 0 + \dfrac{1}{2} = \dfrac{1}{2}$.`,
          skills: ["Ensemble de points", "Médiatrice", "Module", "Réinvestissement", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Polynôme de degré 4 : racines réelles et racines conjuguées",
      statement: r`On considère le polynôme
$$ P(z) = z^4 - 3z^3 + 2z^2 + 2z - 4. $$
On rappelle que si un polynôme à coefficients réels s'annule en un nombre complexe $z$, alors il s'annule aussi en $\overline{z}$, et que pour un polynôme $z^n + a_{n-1}z^{n-1} + \cdots + a_0$ de degré $n$ admettant $n$ racines $z_1, \dots, z_n$ comptées avec multiplicité,
$$ z_1 + z_2 + \cdots + z_n = -a_{n-1}, \qquad z_1z_2\cdots z_n = (-1)^n a_0. $$`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Vérifier que $2$ et $-1$ sont racines de $P$, puis déterminer le polynôme $Q$ tel que $P(z) = (z^2 - z - 2)Q(z)$. Exprimer $Q(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2-2*x+2" },
          points: 2,
          solution: r`Calculons $P(2)$ et $P(-1)$ :
$$ P(2) = 2^4 - 3 \times 2^3 + 2 \times 2^2 + 2 \times 2 - 4 = 16 - 24 + 8 + 4 - 4 = 0, $$
$$ P(-1) = (-1)^4 - 3(-1)^3 + 2(-1)^2 + 2(-1) - 4 = 1 + 3 + 2 - 2 - 4 = 0. $$
Donc $2$ et $-1$ sont bien racines de $P$. Comme $z^2 - z - 2 = (z - 2)(z + 1)$, le polynôme $P$ est divisible par $z^2 - z - 2$. Écrivons $Q(z) = az^2 + bz + c$ et développons :
$$ (z^2 - z - 2)(az^2 + bz + c) = az^4 + (b - a)z^3 + (c - b - 2a)z^2 + (-c - 2b)z - 2c. $$
En identifiant avec $P(z) = z^4 - 3z^3 + 2z^2 + 2z - 4$ :
$$ a = 1, \qquad b - a = -3 \implies b = -2, \qquad -2c = -4 \implies c = 2. $$
On vérifie les autres coefficients : $c - b - 2a = 2 + 2 - 2 = 2$ et $-c - 2b = -2 + 4 = 2$, ce qui est cohérent. Ainsi
$$ Q(x) = x^2 - 2x + 2. $$
Contrôle : $(z^2 - z - 2)(z^2 - 2z + 2) = z^4 - 2z^3 + 2z^2 - z^3 + 2z^2 - 2z - 2z^2 + 4z - 4 = z^4 - 3z^3 + 2z^2 + 2z - 4 = P(z)$.`,
          skills: ["Racine évidente", "Division polynomiale", "Factorisation", "Expression littérale"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$, puis déterminer la valeur exacte de la somme des modules des quatre racines.`,
          answer: { type: "numeric", value: 3 + 2 * Math.sqrt(2) },
          points: 2,
          solution: r`D'après la question précédente, $P(z) = (z^2 - z - 2)(z^2 - 2z + 2)$. Donc
$$ P(z) = 0 \iff z^2 - z - 2 = 0 \quad \text{ou} \quad z^2 - 2z + 2 = 0. $$
La première équation donne $(z - 2)(z + 1) = 0$, soit $z = 2$ ou $z = -1$.
Pour la seconde, $\Delta = (-2)^2 - 4 \times 1 \times 2 = 4 - 8 = -4 < 0$, donc les solutions sont
$$ z = \dfrac{2 \pm 2i}{2} = 1 \pm i. $$
L'ensemble des solutions de $P(z) = 0$ est donc $\{2\,;\; -1\,;\; 1 + i\,;\; 1 - i\}$. Leurs modules valent
$$ |2| = 2, \qquad |-1| = 1, \qquad |1 + i| = \sqrt{2}, \qquad |1 - i| = \sqrt{2}. $$
La somme des modules vaut donc
$$ 2 + 1 + \sqrt{2} + \sqrt{2} = 3 + 2\sqrt{2} \approx 5{,}828. $$`,
          skills: ["Factorisation", "Second degré dans C", "Module", "Degré 4"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer la valeur exacte de
$$ T = \dfrac{1}{z_1} + \dfrac{1}{z_2} + \dfrac{1}{z_3} + \dfrac{1}{z_4}, $$
où $z_1, z_2, z_3, z_4$ désignent les quatre racines de $P$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`Les quatre racines sont $2$, $-1$, $1 + i$ et $1 - i$ ; aucune n'est nulle. Calculons les inverses :
$$ \dfrac{1}{2} - 1 = -\dfrac{1}{2}, $$
et, comme $|1 + i|^2 = 2$ et $\dfrac{1}{1 + i} = \dfrac{1 - i}{2}$,
$$ \dfrac{1}{1 + i} + \dfrac{1}{1 - i} = \dfrac{1 - i}{2} + \dfrac{1 + i}{2} = 1. $$
Ainsi
$$ T = -\dfrac{1}{2} + 1 = \dfrac{1}{2} = 0{,}5. $$
On peut retrouver ce résultat par les relations coefficients-racines : en développant $P(z) = (z - z_1)(z - z_2)(z - z_3)(z - z_4)$ et en notant $\sigma_k$ les fonctions symétriques élémentaires des racines, $T = \dfrac{\sigma_3}{\sigma_4}$. Or $\sigma_4 = z_1z_2z_3z_4 = (-1)^4 \times (-4) = -4$ et $\sigma_3 = -\big(\text{coefficient de } z\big) = -2$, d'où $T = \dfrac{-2}{-4} = \dfrac{1}{2}$.`,
          skills: ["Inverse d'un complexe", "Relations coefficients-racines", "Racines conjuguées"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les cinq propositions suivantes au sujet de $P$, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 4] },
          options: [
            r`$P$ admet exactement deux racines réelles et deux racines non réelles conjuguées.`,
            r`La somme des quatre racines de $P$ vaut $3$.`,
            r`Le produit des quatre racines de $P$ vaut $4$.`,
            r`$1$ est racine de $P$.`,
            r`Pour tout $z \in \mathbb{C}$, $P(z) = (z^2 - z - 2)(z^2 - 2z + 2)$.`,
          ],
          points: 1.5,
          solution: r`Les racines de $P$ sont $2$, $-1$, $1+i$ et $1-i$ : il y a donc exactement deux racines réelles ($2$ et $-1$) et deux racines non réelles conjuguées ($1+i$ et $1-i$). La proposition A est vraie.

La somme des racines vaut $2 + (-1) + (1+i) + (1-i) = 3$, ce qui est cohérent avec le coefficient de $z^3$ : $-(-3) = 3$. La proposition B est vraie.

Le produit des racines vaut $2 \times (-1) \times (1+i)(1-i) = -2 \times 2 = -4$ (et non $4$) : la proposition C est fausse. On retrouve $(-1)^4 \times (-4) = -4$ avec le coefficient constant.

Calculons $P(1) = 1 - 3 + 2 + 2 - 4 = -2 \neq 0$, donc $1$ n'est pas racine : la proposition D est fausse.

Enfin, la factorisation $P(z) = (z^2 - z - 2)(z^2 - 2z + 2)$ a été établie à la question 4 et vérifiée par développement : la proposition E est vraie. Les propositions vraies sont A, B et E.`,
          skills: ["Racines d'un polynôme", "Relations coefficients-racines", "Factorisation", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Famille de trinômes dépendant d'un paramètre réel",
      statement: r`Pour tout réel $x$, on considère le polynôme
$$ P_x(z) = z^2 - 2xz + x^2 + x - 2, $$
d'inconnue $z \in \mathbb{C}$. On note $\Delta(x)$ son discriminant. On rappelle que les racines de $P_x$, lorsqu'elles existent dans $\mathbb{C}$, vérifient $z_1 + z_2 = 2x$ et $z_1z_2 = x^2 + x - 2$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Pour $x = 6$, résoudre dans $\mathbb{C}$ l'équation $P_6(z) = 0$, puis déterminer la valeur exacte du module des deux solutions.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(10) },
          points: 1.5,
          solution: r`Pour $x = 6$,
$$ P_6(z) = z^2 - 12z + 36 + 6 - 2 = z^2 - 12z + 40. $$
Son discriminant vaut
$$ \Delta(6) = (-12)^2 - 4 \times 1 \times 40 = 144 - 160 = -16 < 0. $$
Les solutions sont donc complexes conjuguées :
$$ z_1 = \dfrac{12 - 4i}{2} = 6 - 2i, \qquad z_2 = \dfrac{12 + 4i}{2} = 6 + 2i. $$
Leur module commun vaut
$$ |6 \pm 2i| = \sqrt{6^2 + 2^2} = \sqrt{36 + 4} = \sqrt{40} = 2\sqrt{10} \approx 6{,}325. $$
On peut aussi le vérifier avec le produit : $z_1z_2 = 6^2 + 2^2 = 40 = x^2 + x - 2$ pour $x = 6$, et $|z_1|^2 = 40$ pour des racines conjuguées.`,
          skills: ["Second degré dans C", "Discriminant", "Module", "Paramètre"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne l'ensemble des réels $x$ pour lesquels $P_x$ admet deux racines réelles distinctes ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$x < 2$`,
            r`$x \leqslant 2$`,
            r`$x > 2$`,
            r`Tout réel $x$`,
          ],
          points: 1.5,
          solution: r`Calculons le discriminant de $P_x(z) = z^2 - 2xz + (x^2 + x - 2)$ :
$$ \Delta(x) = (-2x)^2 - 4 \times 1 \times (x^2 + x - 2) = 4x^2 - 4x^2 - 4x + 8 = 8 - 4x = 4(2 - x). $$
Le trinôme $P_x$ admet deux racines réelles distinctes si et seulement si $\Delta(x) > 0$, c'est-à-dire
$$ 4(2 - x) > 0 \iff 2 - x > 0 \iff x < 2. $$
La première proposition est exacte. Si $x = 2$, $\Delta(2) = 0$ et $P_2(z) = z^2 - 4z + 4 = (z-2)^2$ admet une racine double $z = 2$ ; si $x > 2$, $\Delta(x) < 0$ et les deux racines sont complexes conjuguées non réelles.`,
          skills: ["Discriminant", "Paramètre réel", "Étude de signe", "QCM"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer le plus petit entier relatif $x$ tel que $P_x$ n'admette aucune racine réelle.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, $P_x$ n'admet aucune racine réelle si et seulement si $\Delta(x) < 0$, c'est-à-dire $x > 2$. Les entiers relatifs strictement supérieurs à $2$ sont $3, 4, 5, \dots$ : le plus petit d'entre eux est donc $x = 3$. Vérifions : pour $x = 3$,
$$ P_3(z) = z^2 - 6z + 9 + 3 - 2 = z^2 - 6z + 10, $$
dont le discriminant vaut $\Delta(3) = 4(2 - 3) = -4 < 0$ : les racines sont $3 \pm i$, non réelles. Pour $x = 2$, $P_2(z) = (z-2)^2$ admet la racine réelle $2$, donc $x = 2$ ne convient pas. L'entier cherché est $x = 3$.`,
          skills: ["Paramètre réel", "Discriminant", "Entiers relatifs"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour tout réel $x$, on note $z_1$ et $z_2$ les deux racines dans $\mathbb{C}$ de $P_x$ (comptées avec multiplicité). Exprimer $z_1^2 + z_2^2$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x^2-2*x+4" },
          points: 2,
          solution: r`D'après les relations coefficients-racines rappelées dans l'énoncé,
$$ z_1 + z_2 = 2x, \qquad z_1z_2 = x^2 + x - 2. $$
On utilise l'identité $z_1^2 + z_2^2 = (z_1 + z_2)^2 - 2z_1z_2$, valable dans $\mathbb{C}$ :
$$ z_1^2 + z_2^2 = (2x)^2 - 2(x^2 + x - 2) = 4x^2 - 2x^2 - 2x + 4 = 2x^2 - 2x + 4. $$
Cette expression est réelle pour tout réel $x$, ce qui est cohérent : lorsque les racines sont complexes conjuguées, $z_1^2 + z_2^2 = 2\operatorname{Re}(z_1^2)$ est réel. Vérification pour $x = 0$ : $P_0(z) = z^2 - 2$ a pour racines $\pm\sqrt{2}$, et $(\sqrt{2})^2 + (-\sqrt{2})^2 = 4 = 2 \times 0^2 - 2 \times 0 + 4$. Pour $x = 1$ : $P_1(z) = z^2 - 2z = z(z-2)$ a pour racines $0$ et $2$, et $0^2 + 2^2 = 4 = 2 - 2 + 4$.`,
          skills: ["Relations coefficients-racines", "Expression littérale", "Identités remarquables"],
        },
      ],
    },
  ],
};

export default exam;
