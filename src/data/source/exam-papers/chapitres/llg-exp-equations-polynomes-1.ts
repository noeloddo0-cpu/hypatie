import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C n°1.
 * Automatismes (second degré réel, module des racines, racines carrées, généralités),
 * second degré à coefficients complexes et factorisation, équation de degré 3
 * et équation bicubique z^6 - 9z^3 + 8 = 0.
 */
const exam: Exam = {
  id: "llg-exp-equations-polynomes-1",
  levelId: "expertes",
  chapterId: "exp-equations-polynomes",
  title: "Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur le second degré dans C, racines carrées d'un complexe et factorisation, équation de degré supérieur par changement de variable. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré dans C",
    "Racines carrées",
    "Factorisation",
    "Degré supérieur",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : second degré, racines carrées et généralités",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que pour $a$, $b$, $c$ réels avec $a \neq 0$, les solutions dans $\mathbb{C}$ de $az^2 + bz + c = 0$ sont, en posant $\Delta = b^2 - 4ac$ :
- si $\Delta \geqslant 0$, les deux réels $\dfrac{-b \pm \sqrt{\Delta}}{2a}$ ;
- si $\Delta < 0$, les deux complexes conjugués $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.

On rappelle aussi que tout nombre complexe non nul $\alpha$ admet exactement deux racines carrées, opposées l'une de l'autre.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne l'ensemble des solutions dans $\mathbb{C}$ de l'équation $z^2 - 2z + 5 = 0$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\left\{1 + 2i\,;\; 1 - 2i\right\}$`,
            r`$\left\{1 + i\,;\; 1 - i\right\}$`,
            r`$\left\{-1 + 2i\,;\; -1 - 2i\right\}$`,
            r`$\left\{2i\,;\; -2i\right\}$`,
          ],
          points: 1.5,
          solution: r`Ici $a = 1$, $b = -2$ et $c = 5$. Le discriminant vaut
$$ \Delta = b^2 - 4ac = (-2)^2 - 4 \times 1 \times 5 = 4 - 20 = -16 < 0. $$
Comme $\Delta < 0$, l'équation admet deux solutions complexes conjuguées :
$$ z_1 = \dfrac{-b + i\sqrt{-\Delta}}{2a} = \dfrac{2 + 4i}{2} = 1 + 2i, \qquad z_2 = \overline{z_1} = 1 - 2i. $$
On vérifie avec les relations coefficients-racines : $z_1 + z_2 = 2 = -\dfrac{b}{a}$ et $z_1z_2 = (1+2i)(1-2i) = 1 + 4 = 5 = \dfrac{c}{a}$. La première proposition est exacte.`,
          skills: ["Second degré dans C", "Discriminant négatif", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On considère l'équation $z^2 + 3z + 4 = 0$. Déterminer le module de chacune de ses deux solutions complexes.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Le discriminant vaut $\Delta = 3^2 - 4 \times 1 \times 4 = 9 - 16 = -7 < 0$. Les deux solutions sont donc complexes conjuguées :
$$ z_1 = \dfrac{-3 - i\sqrt{7}}{2}, \qquad z_2 = \dfrac{-3 + i\sqrt{7}}{2} = \overline{z_1}. $$
Pour deux complexes conjugués, $z_1z_2 = |z_1|^2$. Or le produit des racines vaut, d'après la relation coefficients-racines, $z_1z_2 = \dfrac{c}{a} = 4$. Donc
$$ |z_1|^2 = 4 \implies |z_1| = 2, \qquad \text{et de même} \qquad |z_2| = 2. $$
On peut vérifier directement :
$$ |z_1|^2 = \left(-\dfrac{3}{2}\right)^2 + \left(\dfrac{\sqrt{7}}{2}\right)^2 = \dfrac{9}{4} + \dfrac{7}{4} = \dfrac{16}{4} = 4. $$
Le module commun des deux solutions est donc $2$.`,
          skills: ["Second degré dans C", "Module", "Relations coefficients-racines"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne les racines carrées dans $\mathbb{C}$ du nombre $\alpha = -7 + 24i$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pm(3 + 4i)$`,
            r`$\pm(3 - 4i)$`,
            r`$\pm(4 + 3i)$`,
            r`$\pm(4 - 3i)$`,
          ],
          points: 1.5,
          solution: r`Cherchons $z = x + iy$ avec $x, y \in \mathbb{R}$ tel que $z^2 = -7 + 24i$. On a
$$ z^2 = (x^2 - y^2) + 2ixy, $$
donc
$$ x^2 - y^2 = -7, \qquad 2xy = 24, \qquad x^2 + y^2 = |\alpha| = \sqrt{(-7)^2 + 24^2} = \sqrt{49 + 576} = \sqrt{625} = 25. $$
En additionnant et en retranchant les première et troisième égalités :
$$ 2x^2 = 18 \implies x^2 = 9 \implies x = \pm 3, \qquad 2y^2 = 32 \implies y^2 = 16 \implies y = \pm 4. $$
Comme $2xy = 24 > 0$, $x$ et $y$ ont le même signe. On obtient donc $z = 3 + 4i$ ou $z = -(3 + 4i)$. Vérifions :
$$ (3 + 4i)^2 = 9 + 24i + 16i^2 = 9 + 24i - 16 = -7 + 24i. $$
Les racines carrées de $\alpha$ sont donc $\pm(3 + 4i)$ : la première proposition est exacte. Les autres produits donnent $(3-4i)^2 = -7 - 24i$, $(4+3i)^2 = 7 + 24i$ et $(4-3i)^2 = 7 - 24i$.`,
          skills: ["Racines carrées d'un complexe", "Forme algébrique", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Tout nombre complexe non nul admet exactement deux racines carrées, opposées l'une de l'autre.`,
            r`Si $z_1$ et $z_2$ sont les racines dans $\mathbb{C}$ de $z^2 + bz + c = 0$ avec $b, c \in \mathbb{R}$, alors $z_1 + z_2 = -b$ et $z_1z_2 = c$.`,
            r`Le trinôme $z^2 + z + 1$ n'admet aucune racine réelle.`,
            r`Pour tout $z \in \mathbb{C}$, si $z^2 = \overline{z}^2$, alors $z$ est réel.`,
            r`Tout polynôme de degré $2$ à coefficients complexes admet exactement deux racines distinctes dans $\mathbb{C}$.`,
          ],
          points: 1.5,
          solution: r`La proposition A reprend le théorème du cours : pour $\alpha \neq 0$, si $z_0$ est une racine carrée de $\alpha$, les solutions de $z^2 = \alpha$ sont $z_0$ et $-z_0$, distinctes car $z_0 \neq 0$. Elle est vraie.

Pour la proposition B, si $z_1$ et $z_2$ sont les racines de $z^2 + bz + c = 0$, on a la factorisation $z^2 + bz + c = (z - z_1)(z - z_2) = z^2 - (z_1 + z_2)z + z_1z_2$. En identifiant les coefficients, $z_1 + z_2 = -b$ et $z_1z_2 = c$ : la proposition B est vraie (elle reste vraie pour des coefficients complexes, d'ailleurs).

Le trinôme $z^2 + z + 1$ a pour discriminant $\Delta = 1 - 4 = -3 < 0$, donc ses deux racines sont complexes non réelles : la proposition C est vraie.

Pour la proposition D, prenons $z = i$ : $z^2 = -1$ et $\overline{z}^2 = (-i)^2 = -1$, donc $z^2 = \overline{z}^2$ alors que $z = i$ n'est pas réel. La proposition D est fausse (l'égalité donne seulement $z = \pm \overline{z}$).

Enfin, le polynôme $z^2$ est de degré $2$ à coefficients complexes mais son unique racine est $0$ (racine double) : il n'admet pas deux racines distinctes. La proposition E est fausse. Les propositions vraies sont A, B et C.`,
          skills: ["Racines carrées", "Relations coefficients-racines", "Discriminant", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Second degré à coefficients complexes et factorisation",
      statement: r`On considère le polynôme
$$ P(z) = z^2 - 3z + 3 + i. $$
On rappelle que si $\Delta = b^2 - 4ac$ est le discriminant de $az^2 + bz + c$ ($a \neq 0$, $a, b, c \in \mathbb{C}$) et si $\delta$ est une racine carrée de $\Delta$ dans $\mathbb{C}$, alors les racines du trinôme sont
$$ z_1 = \dfrac{-b - \delta}{2a} \qquad \text{et} \qquad z_2 = \dfrac{-b + \delta}{2a}. $$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le discriminant $\Delta$ de $P$. Déterminer sa partie imaginaire.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.5,
          solution: r`Ici $a = 1$, $b = -3$ et $c = 3 + i$. Le discriminant vaut
$$ \Delta = b^2 - 4ac = (-3)^2 - 4 \times 1 \times (3 + i) = 9 - 12 - 4i = -3 - 4i. $$
La partie réelle de $\Delta$ est $-3$ et sa partie imaginaire est $-4$. La valeur demandée est donc $-4$. On vérifie que $\Delta$ n'est pas un réel positif, donc les racines de $P$ ne sont pas réelles : il faudra déterminer une racine carrée de $\Delta$ dans $\mathbb{C}$.`,
          skills: ["Second degré à coefficients complexes", "Discriminant", "Partie imaginaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les propositions suivantes, laquelle donne les racines carrées dans $\mathbb{C}$ de $\Delta = -3 - 4i$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pm(1 - 2i)$`,
            r`$\pm(1 + 2i)$`,
            r`$\pm(2 - i)$`,
            r`$\pm(2 + i)$`,
          ],
          points: 1.5,
          solution: r`Cherchons $\delta = x + iy$ avec $x, y$ réels tel que $\delta^2 = -3 - 4i$. On a
$$ x^2 - y^2 = -3, \qquad 2xy = -4, \qquad x^2 + y^2 = \sqrt{(-3)^2 + (-4)^2} = \sqrt{9 + 16} = 5. $$
En additionnant et en retranchant :
$$ 2x^2 = 2 \implies x^2 = 1 \implies x = \pm 1, \qquad 2y^2 = 8 \implies y^2 = 4 \implies y = \pm 2. $$
Comme $2xy = -4 < 0$, $x$ et $y$ sont de signes opposés. Les solutions sont donc $\delta = 1 - 2i$ et $\delta = -(1 - 2i) = -1 + 2i$. Vérifions :
$$ (1 - 2i)^2 = 1 - 4i + 4i^2 = 1 - 4i - 4 = -3 - 4i. $$
Les racines carrées de $\Delta$ sont donc $\pm(1 - 2i)$ : la première proposition est exacte. Les autres carrés valent $(1+2i)^2 = -3 + 4i$, $(2-i)^2 = 3 - 4i$ et $(2+i)^2 = 3 + 4i$.`,
          skills: ["Racines carrées d'un complexe", "Méthode algébrique", "QCM"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$, puis déterminer la valeur exacte de la somme des modules des deux solutions.`,
          answer: { type: "numeric", value: Math.sqrt(2) + Math.sqrt(5) },
          points: 2,
          solution: r`D'après les questions précédentes, $\Delta = -3 - 4i$ et une racine carrée de $\Delta$ est $\delta = 1 - 2i$. Les solutions de $P(z) = 0$ sont donc
$$ z_1 = \dfrac{3 - \delta}{2} = \dfrac{3 - (1 - 2i)}{2} = \dfrac{2 + 2i}{2} = 1 + i, $$
$$ z_2 = \dfrac{3 + \delta}{2} = \dfrac{3 + (1 - 2i)}{2} = \dfrac{4 - 2i}{2} = 2 - i. $$
Contrôle par les relations coefficients-racines : $z_1 + z_2 = (1+i) + (2-i) = 3$ et $z_1z_2 = (1+i)(2-i) = 2 - i + 2i - i^2 = 3 + i$. On retrouve bien $P(z) = z^2 - 3z + (3 + i)$. Les modules valent
$$ |z_1| = |1 + i| = \sqrt{1^2 + 1^2} = \sqrt{2}, \qquad |z_2| = |2 - i| = \sqrt{2^2 + (-1)^2} = \sqrt{5}. $$
La somme des modules vaut donc $\sqrt{2} + \sqrt{5}$, soit environ $3{,}650$.`,
          skills: ["Second degré à coefficients complexes", "Module", "Relations coefficients-racines"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout réel $x$, exprimer la partie réelle de $(x - 1 - i)(x - 2 + i)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2-3*x+3" },
          points: 2,
          solution: r`Développons le produit en utilisant $i^2 = -1$ :
$$ (x - 1 - i)(x - 2 + i) = (x - 1)(x - 2) + i(x - 1) - i(x - 2) - i^2. $$
Calculons chaque terme :
$$ (x - 1)(x - 2) = x^2 - 3x + 2, $$
$$ i(x - 1) - i(x - 2) = i\big((x - 1) - (x - 2)\big) = i(1) = i, \qquad -i^2 = +1. $$
Ainsi
$$ (x - 1 - i)(x - 2 + i) = (x^2 - 3x + 2) + i + 1 = x^2 - 3x + 3 + i. $$
Ce produit est donc exactement $P(x) = x^2 - 3x + 3 + i$, ce qui redonne la factorisation $P(z) = (z - z_1)(z - z_2)$ avec $z_1 = 1 + i$ et $z_2 = 2 - i$ (en remplaçant $x$ par $z$). Sa partie réelle est
$$ \operatorname{Re}\big((x - 1 - i)(x - 2 + i)\big) = x^2 - 3x + 3. $$
Vérification en $x = 0$ : $( -1 - i)(-2 + i) = 2 - i + 2i - i^2 = 3 + i$, de partie réelle $3$.`,
          skills: ["Développement dans C", "Partie réelle", "Factorisation", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Degré supérieur : racine évidente et changement de variable",
      statement: r`On considère le polynôme
$$ P(z) = z^3 - 3z^2 + 4z - 12. $$
On rappelle que si un polynôme $P$ de degré $n$ s'annule en un nombre complexe $\alpha$, alors il se factorise sous la forme $P(z) = (z - \alpha)Q(z)$ où $Q$ est un polynôme de degré $n - 1$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer une racine réelle « évidente » de $P$, puis écrire $P(z)$ sous la forme $(z - \alpha)(z^2 + \beta)$ avec $\alpha$ et $\beta$ réels.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons une racine réelle parmi les valeurs simples. On remarque que les termes se regroupent :
$$ P(z) = z^2(z - 3) + 4(z - 3) = (z - 3)(z^2 + 4). $$
En effet, $(z - 3)(z^2 + 4) = z^3 + 4z - 3z^2 - 12 = z^3 - 3z^2 + 4z - 12 = P(z)$. On peut aussi calculer directement :
$$ P(3) = 3^3 - 3 \times 3^2 + 4 \times 3 - 12 = 27 - 27 + 12 - 12 = 0. $$
La racine réelle évidente est donc $\alpha = 3$, et la factorisation est $P(z) = (z - 3)(z^2 + 4)$, ce qui correspond à $\beta = 4$. La valeur demandée est $\alpha = 3$.`,
          skills: ["Racine évidente", "Factorisation", "Degré 3"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$, puis déterminer la somme des modules des solutions.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 2,
          solution: r`D'après la question précédente, $P(z) = (z - 3)(z^2 + 4)$. Un produit de nombres complexes est nul si et seulement si l'un de ses facteurs est nul, donc
$$ P(z) = 0 \iff z = 3 \quad \text{ou} \quad z^2 + 4 = 0. $$
L'équation $z^2 = -4$ admet les deux solutions $z = 2i$ et $z = -2i$ (racines de $z^2+4 = (z-2i)(z+2i)$). L'ensemble des solutions de $P(z) = 0$ est donc
$$ \mathcal{S} = \{3\,;\; 2i\,;\; -2i\}. $$
Leurs modules valent $|3| = 3$, $|2i| = 2$ et $|-2i| = 2$. La somme des modules vaut donc
$$ 3 + 2 + 2 = 7. $$
On vérifie la cohérence avec le degré : $P$ est de degré $3$ et admet bien trois racines complexes, toutes simples.`,
          skills: ["Résolution dans C", "Factorisation", "Module", "Degré 3"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation
$$ (E) : \qquad z^6 - 9z^3 + 8 = 0. $$
Déterminer la valeur exacte de la somme des modules de toutes les solutions de $(E)$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 3.5,
          solution: r`Posons $t = z^3$. L'équation devient
$$ t^2 - 9t + 8 = 0. $$
Le discriminant vaut $\Delta = (-9)^2 - 4 \times 1 \times 8 = 81 - 32 = 49 > 0$, donc les solutions réelles sont $t_1 = \dfrac{9 - 7}{2} = 1$ et $t_2 = \dfrac{9 + 7}{2} = 8$. Ainsi
$$ (E) \iff z^3 = 1 \quad \text{ou} \quad z^3 = 8. $$
- $z^3 = 1 = e^{i0}$ : les solutions sont $z = 1$, $z = e^{i\frac{2\pi}{3}} = j$ et $z = e^{i\frac{4\pi}{3}} = j^2$. Toutes trois sont de module $1$.
- $z^3 = 8 = 2^3 e^{i0}$ : les solutions sont $z = 2$, $z = 2e^{i\frac{2\pi}{3}} = 2j$ et $z = 2e^{i\frac{4\pi}{3}} = 2j^2$. Toutes trois sont de module $2$.

On obtient donc six solutions distinctes. La somme de leurs modules vaut
$$ 3 \times 1 + 3 \times 2 = 3 + 6 = 9. $$
Vérification par les relations coefficients-racines : le produit des six solutions de $z^6 - 9z^3 + 8 = 0$ doit valoir $8$ (degré pair), or $1^3 \times 2^3 = 8$. La somme demandée est donc $9$.`,
          skills: ["Changement de variable", "Équation z^3 = a", "Racines n-ièmes", "Module"],
        },
      ],
    },
  ],
};

export default exam;
