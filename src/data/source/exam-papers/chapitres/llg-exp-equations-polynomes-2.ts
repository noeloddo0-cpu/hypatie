import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C n°2.
 * Automatismes (second degré réel, racines carrées, racines d'un degré 3, généralités),
 * second degré à coefficients complexes et factorisation, polynôme de degré 4
 * et racines conjuguées.
 */
const exam: Exam = {
  id: "llg-exp-equations-polynomes-2",
  levelId: "expertes",
  chapterId: "exp-equations-polynomes",
  title: "Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur les racines carrées et le degré 3, second degré à coefficients complexes, polynôme de degré 4 à coefficients réels et racines conjuguées. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré dans C",
    "Racines carrées",
    "Degré 4",
    "Relations coefficients-racines",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : racines carrées, degré 3 et généralités",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que pour tout nombre complexe non nul $\alpha = a + ib$ ($a, b \in \mathbb{R}$), ses racines carrées $z = x + iy$ vérifient
$$ x^2 - y^2 = a, \qquad 2xy = b, \qquad x^2 + y^2 = |\alpha| = \sqrt{a^2 + b^2}. $$
On rappelle aussi que si $z_1, z_2, z_3$ sont les racines d'un polynôme de degré $3$ unitaire $z^3 + az^2 + bz + c$, alors $z_1 + z_2 + z_3 = -a$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la partie réelle des solutions dans $\mathbb{C}$ de l'équation $z^2 - 4z + 13 = 0$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Le discriminant vaut
$$ \Delta = (-4)^2 - 4 \times 1 \times 13 = 16 - 52 = -36 < 0. $$
L'équation admet donc deux solutions complexes conjuguées :
$$ z_1 = \dfrac{4 - i\sqrt{36}}{2} = \dfrac{4 - 6i}{2} = 2 - 3i, \qquad z_2 = \dfrac{4 + 6i}{2} = 2 + 3i. $$
Leur partie réelle commune est $2$. On vérifie : $z_1 + z_2 = 4$ et $z_1z_2 = (2-3i)(2+3i) = 4 + 9 = 13$, ce qui correspond bien à $z^2 - 4z + 13$. La valeur demandée est $2$.`,
          skills: ["Second degré dans C", "Discriminant négatif", "Partie réelle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne les racines carrées dans $\mathbb{C}$ de $5 - 12i$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pm(3 - 2i)$`,
            r`$\pm(3 + 2i)$`,
            r`$\pm(2 - 3i)$`,
            r`$\pm(2 + 3i)$`,
          ],
          points: 1.5,
          solution: r`Cherchons $z = x + iy$ ($x, y \in \mathbb{R}$) tel que $z^2 = 5 - 12i$. On a
$$ x^2 - y^2 = 5, \qquad 2xy = -12, \qquad x^2 + y^2 = \sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = \sqrt{169} = 13. $$
En additionnant puis en retranchant :
$$ 2x^2 = 18 \implies x^2 = 9 \implies x = \pm 3, \qquad 2y^2 = 8 \implies y^2 = 4 \implies y = \pm 2. $$
Comme $2xy = -12 < 0$, $x$ et $y$ sont de signes contraires : $z = 3 - 2i$ ou $z = -(3 - 2i)$. Vérifions :
$$ (3 - 2i)^2 = 9 - 12i + 4i^2 = 9 - 12i - 4 = 5 - 12i. $$
Les racines carrées sont donc $\pm(3 - 2i)$ : la première proposition est exacte. On a $(3+2i)^2 = 5 + 12i$, $(2-3i)^2 = -5 - 12i$ et $(2+3i)^2 = -5 + 12i$.`,
          skills: ["Racines carrées d'un complexe", "Méthode algébrique", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère le polynôme $P(z) = z^3 - 4z^2 + 9z - 36$. Déterminer la somme des modules de toutes ses racines complexes.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons une racine réelle évidente : en regroupant les termes,
$$ P(z) = z^2(z - 4) + 9(z - 4) = (z - 4)(z^2 + 9). $$
On vérifie : $(z - 4)(z^2 + 9) = z^3 - 4z^2 + 9z - 36 = P(z)$. Ainsi
$$ P(z) = 0 \iff z = 4 \quad \text{ou} \quad z^2 = -9 \iff z = 3i \text{ ou } z = -3i. $$
Les racines de $P$ sont donc $4$, $3i$ et $-3i$. Leurs modules valent respectivement
$$ |4| = 4, \qquad |3i| = 3, \qquad |-3i| = 3. $$
La somme des modules vaut donc $4 + 3 + 3 = 10$.`,
          skills: ["Racine évidente", "Factorisation", "Module", "Degré 3"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          options: [
            r`Un polynôme de degré $n$ à coefficients complexes admet au plus $n$ racines distinctes dans $\mathbb{C}$.`,
            r`Si $z_1, z_2, z_3$ sont les racines de $z^3 + az^2 + bz + c$, alors $z_1 + z_2 + z_3 = -a$.`,
            r`Si un polynôme à coefficients réels admet une racine complexe non réelle $z$, alors $\overline{z}$ est aussi racine.`,
            r`Si le discriminant d'un trinôme du second degré est nul, l'équation admet deux solutions distinctes dans $\mathbb{C}$.`,
            r`Tout polynôme de degré $3$ à coefficients réels admet au moins une racine réelle.`,
          ],
          points: 1.5,
          solution: r`La proposition A est le théorème du nombre de racines : un polynôme de degré $n \geqslant 1$ admet au plus $n$ racines distinctes, car s'il s'annule en $n$ racines distinctes il est divisible par un polynôme de degré $n$ et lui est donc proportionnel. Vraie.

Pour la proposition B, si $P(z) = z^3 + az^2 + bz + c$ admet pour racines $z_1, z_2, z_3$, alors $P(z) = (z - z_1)(z - z_2)(z - z_3)$. En développant, le coefficient de $z^2$ vaut $-(z_1 + z_2 + z_3)$, donc $z_1 + z_2 + z_3 = -a$. Vraie.

La proposition C est vraie : si $P$ est à coefficients réels, alors $\overline{P(z)} = P(\overline{z})$ ; si $P(z) = 0$, on obtient $P(\overline{z}) = \overline{0} = 0$.

La proposition D est fausse : si $\Delta = 0$, l'équation $az^2 + bz + c = 0$ s'écrit $a\left(z + \dfrac{b}{2a}\right)^2 = 0$ et admet une unique solution, la racine double $z_0 = -\dfrac{b}{2a}$.

La proposition E est vraie : un polynôme de degré impair à coefficients réels a des limites opposées en $-\infty$ et $+\infty$, donc il s'annule au moins une fois sur $\mathbb{R}$ (ou, par l'argument des racines complexes conjuguées, ses racines non réelles vont par paires, donc il reste au moins une racine réelle). Les propositions vraies sont A, B, C et E.`,
          skills: ["Nombre de racines", "Relations coefficients-racines", "Conjugué", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Second degré à coefficients complexes et partie imaginaire",
      statement: r`On considère le polynôme
$$ P(z) = z^2 - (3 + 2i)z + 5 + 5i. $$
On rappelle que si $\Delta = b^2 - 4ac$ et si $\delta$ est une racine carrée de $\Delta$, les racines de $az^2 + bz + c$ sont
$$ z_1 = \dfrac{-b - \delta}{2a} \qquad \text{et} \qquad z_2 = \dfrac{-b + \delta}{2a}. $$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le discriminant $\Delta$ de $P$. Déterminer la partie imaginaire de $\Delta$.`,
          answer: { type: "numeric", value: -8, tolerance: 0 },
          points: 1.5,
          solution: r`Ici $a = 1$, $b = -(3 + 2i)$ et $c = 5 + 5i$. Calculons d'abord $b^2$ :
$$ b^2 = \big(-(3 + 2i)\big)^2 = (3 + 2i)^2 = 9 + 12i + (2i)^2 = 9 + 12i - 4 = 5 + 12i. $$
Puis
$$ 4ac = 4 \times 1 \times (5 + 5i) = 20 + 20i. $$
Ainsi
$$ \Delta = b^2 - 4ac = (5 + 12i) - (20 + 20i) = -15 - 8i. $$
La partie réelle de $\Delta$ est $-15$ et sa partie imaginaire est $-8$. La valeur demandée est donc $-8$.`,
          skills: ["Second degré à coefficients complexes", "Discriminant", "Partie imaginaire"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne les racines carrées dans $\mathbb{C}$ de $\Delta = -15 - 8i$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pm(1 - 4i)$`,
            r`$\pm(1 + 4i)$`,
            r`$\pm(4 - i)$`,
            r`$\pm(4 + i)$`,
          ],
          points: 1.5,
          solution: r`Cherchons $\delta = x + iy$ avec $x, y \in \mathbb{R}$ tel que $\delta^2 = -15 - 8i$. Alors
$$ x^2 - y^2 = -15, \qquad 2xy = -8, \qquad x^2 + y^2 = \sqrt{(-15)^2 + (-8)^2} = \sqrt{225 + 64} = \sqrt{289} = 17. $$
En additionnant et en retranchant :
$$ 2x^2 = 2 \implies x^2 = 1 \implies x = \pm 1, \qquad 2y^2 = 32 \implies y^2 = 16 \implies y = \pm 4. $$
Comme $2xy = -8 < 0$, $x$ et $y$ sont de signes contraires. On obtient $\delta = 1 - 4i$ ou $\delta = -(1 - 4i)$. Vérifions :
$$ (1 - 4i)^2 = 1 - 8i + 16i^2 = 1 - 8i - 16 = -15 - 8i. $$
Les racines carrées de $\Delta$ sont donc $\pm(1 - 4i)$ : la première proposition est exacte. Les carrés des autres nombres valent $(1+4i)^2 = -15 + 8i$, $(4-i)^2 = 15 - 8i$ et $(4+i)^2 = 15 + 8i$.`,
          skills: ["Racines carrées d'un complexe", "Méthode algébrique", "QCM"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`À l'aide d'une racine carrée de $\Delta$ obtenue à la question 6, résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$, puis déterminer la valeur exacte de la somme des modules de ses deux solutions.`,
          answer: { type: "numeric", value: Math.sqrt(5) + Math.sqrt(10) },
          points: 2,
          solution: r`On a $\Delta = -15 - 8i$ et une racine carrée de $\Delta$ est $\delta = 1 - 4i$. Comme $-b = 3 + 2i$, les solutions sont
$$ z_1 = \dfrac{3 + 2i - (1 - 4i)}{2} = \dfrac{2 + 6i}{2} = 1 + 3i, $$
$$ z_2 = \dfrac{3 + 2i + (1 - 4i)}{2} = \dfrac{4 - 2i}{2} = 2 - i. $$
Contrôle par les relations coefficients-racines :
$$ z_1 + z_2 = (1 + 3i) + (2 - i) = 3 + 2i, \qquad z_1z_2 = (1 + 3i)(2 - i) = 2 - i + 6i - 3i^2 = 5 + 5i. $$
On retrouve bien $P(z) = z^2 - (3+2i)z + 5 + 5i$. Les modules valent
$$ |z_1| = |1 + 3i| = \sqrt{1 + 9} = \sqrt{10}, \qquad |z_2| = |2 - i| = \sqrt{4 + 1} = \sqrt{5}. $$
La somme des modules vaut donc $\sqrt{5} + \sqrt{10}$, soit environ $5{,}398$.`,
          skills: ["Second degré à coefficients complexes", "Module", "Relations coefficients-racines"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout réel $x$, exprimer la partie imaginaire de $P(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "5-2*x" },
          points: 1.5,
          solution: r`Pour tout réel $x$,
$$ P(x) = x^2 - (3 + 2i)x + 5 + 5i = x^2 - 3x - 2ix + 5 + 5i. $$
En regroupant la partie réelle et la partie imaginaire :
$$ P(x) = (x^2 - 3x + 5) + i(5 - 2x). $$
La partie imaginaire de $P(x)$ est donc
$$ \operatorname{Im}\big(P(x)\big) = 5 - 2x. $$
Vérification en $x = 2$ : $P(2) = 4 - 2(3+2i) + 5 + 5i = 3 + i$, dont la partie imaginaire vaut $1$, et $5 - 2 \times 2 = 1$. On vérifie aussi que $\operatorname{Im}(P(x))$ s'annule pour $x = \dfrac{5}{2}$, valeur pour laquelle $P(x)$ est réel.`,
          skills: ["Partie imaginaire", "Développement dans C", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Polynôme de degré 4 à coefficients réels",
      statement: r`On considère le polynôme
$$ P(z) = z^4 - 4z^3 + 6z^2 - 4z + 5. $$
On rappelle que si un polynôme à coefficients réels s'annule en un nombre complexe $z$, alors il s'annule aussi en son conjugué $\overline{z}$, et que si $z$ est racine d'un polynôme $P$, alors $P(z) = (z - z_0)Q(z)$ pour un certain polynôme $Q$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Vérifier que $i$ est racine de $P$, puis déterminer le polynôme $Q$ tel que $P(z) = (z^2 + 1)Q(z)$. Exprimer $Q(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2-4*x+5" },
          points: 2,
          solution: r`Calculons $P(i)$ en utilisant $i^2 = -1$, $i^3 = -i$ et $i^4 = 1$ :
$$ P(i) = i^4 - 4i^3 + 6i^2 - 4i + 5 = 1 - 4(-i) + 6(-1) - 4i + 5 = 1 + 4i - 6 - 4i + 5 = 0. $$
Donc $i$ est racine de $P$. Comme les coefficients de $P$ sont réels, $-i = \overline{i}$ est aussi racine de $P$. Ainsi $P$ est divisible par $(z - i)(z + i) = z^2 + 1$ : il existe un polynôme $Q$ de degré $2$ tel que $P(z) = (z^2 + 1)Q(z)$. Écrivons $Q(z) = az^2 + bz + c$ et développons :
$$ (z^2 + 1)(az^2 + bz + c) = az^4 + bz^3 + (a + c)z^2 + bz + c. $$
En identifiant avec $P(z) = z^4 - 4z^3 + 6z^2 - 4z + 5$ :
$$ a = 1, \qquad b = -4, \qquad a + c = 6 \implies c = 5. $$
On vérifie que $c = 5$ correspond bien au coefficient constant. Donc
$$ Q(x) = x^2 - 4x + 5. $$
Contrôle : $(z^2 + 1)(z^2 - 4z + 5) = z^4 - 4z^3 + 5z^2 + z^2 - 4z + 5 = z^4 - 4z^3 + 6z^2 - 4z + 5$.`,
          skills: ["Racine complexe", "Conjugué", "Division polynomiale", "Expression littérale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$, puis déterminer la valeur exacte de la somme des modules des quatre solutions.`,
          answer: { type: "numeric", value: 2 + 2 * Math.sqrt(5) },
          points: 2,
          solution: r`D'après la question précédente, $P(z) = (z^2 + 1)(z^2 - 4z + 5)$. Donc
$$ P(z) = 0 \iff z^2 + 1 = 0 \quad \text{ou} \quad z^2 - 4z + 5 = 0. $$
La première équation donne $z^2 = -1$, soit $z = i$ ou $z = -i$.
Pour la seconde, $\Delta = (-4)^2 - 4 \times 1 \times 5 = 16 - 20 = -4 < 0$, donc les solutions sont
$$ z = \dfrac{4 \pm 2i}{2} = 2 \pm i. $$
L'ensemble des solutions est donc $\{i\,;\; -i\,;\; 2 + i\,;\; 2 - i\}$. Leurs modules valent
$$ |i| = 1, \qquad |-i| = 1, \qquad |2 + i| = \sqrt{4 + 1} = \sqrt{5}, \qquad |2 - i| = \sqrt{5}. $$
La somme des modules vaut donc
$$ 1 + 1 + \sqrt{5} + \sqrt{5} = 2 + 2\sqrt{5}, $$
soit environ $6{,}472$.`,
          skills: ["Factorisation", "Second degré dans C", "Module", "Degré 4"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`On note $z_1, z_2, z_3, z_4$ les quatre solutions de $P(z) = 0$. Déterminer la valeur exacte de
$$ T = \dfrac{1}{z_1} + \dfrac{1}{z_2} + \dfrac{1}{z_3} + \dfrac{1}{z_4}. $$`,
          answer: { type: "numeric", value: 0.8 },
          points: 1.5,
          solution: r`Les quatre racines sont $i$, $-i$, $2 + i$ et $2 - i$ (aucune n'est nulle puisque $P(0) = 5 \neq 0$). Calculons les inverses en regroupant les racines conjuguées. D'une part,
$$ \dfrac{1}{i} + \dfrac{1}{-i} = \dfrac{1}{i} - \dfrac{1}{i} = 0. $$
D'autre part, pour $z = 2 + i$ et $\overline{z} = 2 - i$, on a $|z|^2 = 5$ et $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$, donc
$$ \dfrac{1}{2 + i} + \dfrac{1}{2 - i} = \dfrac{2 - i}{5} + \dfrac{2 + i}{5} = \dfrac{4}{5}. $$
Ainsi
$$ T = 0 + \dfrac{4}{5} = \dfrac{4}{5} = 0{,}8. $$
On peut aussi retrouver ce résultat par les relations coefficients-racines : pour $P(z) = z^4 - 4z^3 + 6z^2 - 4z + 5$, la somme des inverses des racines vaut $-\dfrac{\text{coefficient de } z}{\text{coefficient constant}} = -\dfrac{-4}{5} = \dfrac{4}{5}$.`,
          skills: ["Inverse d'un complexe", "Racines conjuguées", "Relations coefficients-racines"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les cinq propositions suivantes au sujet de $P$, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [1, 2, 3] },
          options: [
            r`$P$ possède deux racines réelles.`,
            r`Les racines de $P$ sont deux à deux conjuguées et aucune n'est réelle.`,
            r`La somme des quatre racines de $P$ vaut $4$.`,
            r`Le produit des quatre racines de $P$ vaut $5$.`,
            r`$P$ admet une racine double.`,
          ],
          points: 2,
          solution: r`Les racines de $P$ sont $i$, $-i$, $2 + i$ et $2 - i$. Aucune n'est réelle : la proposition A est fausse. En revanche, elles sont bien deux à deux conjuguées ($i$ et $-i$ d'une part, $2+i$ et $2-i$ d'autre part) : la proposition B est vraie.

La somme des racines vaut
$$ i + (-i) + (2 + i) + (2 - i) = 4, $$
ce qui est cohérent avec le coefficient de $z^3$ : pour $z^4 - 4z^3 + 6z^2 - 4z + 5$, la somme des racines vaut $-(-4) = 4$. La proposition C est vraie.

Le produit des racines vaut
$$ i \times (-i) \times (2 + i)(2 - i) = 1 \times 5 = 5, $$
ce qui correspond au coefficient constant $5$ (degré $4$ pair, le produit vaut $+\dfrac{a_0}{a_4} = 5$). La proposition D est vraie.

Enfin, les quatre racines $i$, $-i$, $2+i$, $2-i$ sont distinctes, donc $P$ n'a pas de racine double : la proposition E est fausse. Les propositions vraies sont B, C et D.`,
          skills: ["Racines d'un polynôme", "Relations coefficients-racines", "Conjugué", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
