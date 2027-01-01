import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C n°3.
 * Quatre exercices : automatismes (racines cubiques, racines carrées, module, généralités),
 * second degré à coefficients complexes, polynôme réciproque de degré 4 et multiplicité,
 * équation z^4 + 324 = 0 par l'identité de Sophie Germain.
 */
const exam: Exam = {
  id: "llg-exp-equations-polynomes-3",
  levelId: "expertes",
  chapterId: "exp-equations-polynomes",
  title: "Devoir type LLG / Henry-IV — Équations du second degré et polynômes dans C (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur les racines carrées et les modules, second degré à coefficients complexes, polynôme réciproque et multiplicité d'une racine, factorisation de Sophie Germain. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré dans C",
    "Multiplicité",
    "Polynôme réciproque",
    "Sophie Germain",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : racines carrées, modules et généralités",
      statement: r`Cet exercice comporte quatre questions indépendantes. On rappelle que tout nombre complexe non nul $\alpha$ admet exactement deux racines carrées opposées, et que le module d'un produit est le produit des modules.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On note $z_1$ et $z_2$ les solutions dans $\mathbb{C}$ de l'équation $z^2 + z + 1 = 0$. Calculer $z_1^3 + z_2^3$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`On utilise l'identité $z^3 - 1 = (z - 1)(z^2 + z + 1)$. Si $z$ est solution de $z^2 + z + 1 = 0$, alors $z \neq 1$ (car $1^2 + 1 + 1 = 3 \neq 0$) et $(z - 1)(z^2 + z + 1) = 0$, donc $z^3 - 1 = 0$, c'est-à-dire $z^3 = 1$. Ainsi $z_1^3 = 1$ et $z_2^3 = 1$, d'où
$$ z_1^3 + z_2^3 = 1 + 1 = 2. $$
Vérification directe : les solutions sont $z_1 = e^{i\frac{2\pi}{3}}$ et $z_2 = e^{i\frac{4\pi}{3}}$, et leur cube vaut $e^{i2\pi} = e^{i4\pi} = 1$.`,
          skills: ["Équation z^2 + z + 1 = 0", "Puissance", "Racines de l'unité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne les racines carrées dans $\mathbb{C}$ de $-5 + 12i$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\pm(2 + 3i)$`,
            r`$\pm(2 - 3i)$`,
            r`$\pm(3 + 2i)$`,
            r`$\pm(3 - 2i)$`,
          ],
          points: 1.5,
          solution: r`Cherchons $z = x + iy$ ($x, y \in \mathbb{R}$) tel que $z^2 = -5 + 12i$. On a le système
$$ x^2 - y^2 = -5, \qquad 2xy = 12, \qquad x^2 + y^2 = \sqrt{(-5)^2 + 12^2} = \sqrt{25 + 144} = 13. $$
En additionnant puis en retranchant :
$$ 2x^2 = 8 \implies x^2 = 4 \implies x = \pm 2, \qquad 2y^2 = 18 \implies y^2 = 9 \implies y = \pm 3. $$
Comme $2xy = 12 > 0$, $x$ et $y$ ont le même signe : $z = 2 + 3i$ ou $z = -(2 + 3i)$. Vérifions :
$$ (2 + 3i)^2 = 4 + 12i + 9i^2 = 4 + 12i - 9 = -5 + 12i. $$
Les racines carrées sont donc $\pm(2 + 3i)$ : la première proposition est exacte. Les carrés des autres nombres valent $(2-3i)^2 = -5 - 12i$, $(3+2i)^2 = 5 + 12i$ et $(3-2i)^2 = 5 - 12i$.`,
          skills: ["Racines carrées d'un complexe", "Méthode algébrique", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la somme des modules des cinq solutions dans $\mathbb{C}$ de l'équation $z^5 = 32$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.25,
          solution: r`Écrivons $32 = 2^5$. Les solutions de $z^5 = 32$ sont les nombres
$$ z_k = 2\,e^{i\frac{2k\pi}{5}}, \qquad k \in \{0, 1, 2, 3, 4\}. $$
En effet, en écrivant $z = re^{i\theta}$ avec $r > 0$, l'équation devient $r^5e^{i5\theta} = 2^5e^{i0}$, donc $r^5 = 2^5$, soit $r = 2$, et $5\theta \equiv 0 \pmod{2\pi}$, soit $\theta \equiv \dfrac{2k\pi}{5} \pmod{2\pi}$. Il y a bien cinq solutions distinctes, et chacune a pour module $2$. La somme de leurs modules vaut donc
$$ 5 \times 2 = 10. $$
On peut vérifier que ces cinq points sont les sommets d'un pentagone régulier inscrit dans le cercle de centre $O$ et de rayon $2$.`,
          skills: ["Équation z^n = a", "Module", "Racines n-ièmes"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Le polynôme $(z^2 - 2z + 2)(z^2 + 3)$ a pour racines $1 + i$, $1 - i$, $i\sqrt{3}$ et $-i\sqrt{3}$.`,
            r`Pour tout $z \in \mathbb{C}$, $z^3 - 1 = (z - 1)(z^2 + z + 1)$.`,
            r`L'équation $z^2 + 2z + 2 = 0$ n'admet aucune racine réelle.`,
            r`Tout polynôme de degré $3$ à coefficients complexes admet toujours trois racines distinctes dans $\mathbb{C}$.`,
            r`Si $z_1$ et $z_2$ sont les racines de $z^2 - 5z + 6$, alors $z_1^2 + z_2^2 = 25$.`,
          ],
          points: 1.25,
          solution: r`Proposition A : $z^2 - 2z + 2 = 0$ a pour discriminant $\Delta = 4 - 8 = -4$, donc pour racines $\dfrac{2 \pm 2i}{2} = 1 \pm i$. Par ailleurs $z^2 + 3 = 0 \iff z^2 = -3 \iff z = \pm i\sqrt{3}$. Vraie.

Proposition B : en développant, $(z - 1)(z^2 + z + 1) = z^3 + z^2 + z - z^2 - z - 1 = z^3 - 1$. Vraie.

Proposition C : le discriminant de $z^2 + 2z + 2$ vaut $\Delta = 2^2 - 4 \times 2 = -4 < 0$, donc les racines sont $-1 \pm i$, non réelles. Vraie.

Proposition D : le polynôme $(z - 1)^3$ est de degré $3$ mais son unique racine est $1$ (racine triple). Fausse.

Proposition E : les racines de $z^2 - 5z + 6$ sont $2$ et $3$ (car $z^2 - 5z + 6 = (z-2)(z-3)$), donc $z_1^2 + z_2^2 = 4 + 9 = 13 \neq 25$. Fausse. Les propositions vraies sont A, B et C.`,
          skills: ["Racines d'un polynôme", "Identité algébrique", "Discriminant", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Second degré à coefficients complexes et factorisation",
      statement: r`On considère le polynôme
$$ P(z) = z^2 - (1 + 2i)z - 1 + i. $$
On rappelle que si $\Delta = b^2 - 4ac$ est le discriminant de $az^2 + bz + c$ et si $\delta$ est une racine carrée de $\Delta$, alors les racines sont $\dfrac{-b - \delta}{2a}$ et $\dfrac{-b + \delta}{2a}$, et $P(z) = a(z - z_1)(z - z_2)$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le discriminant $\Delta$ de $P$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Ici $a = 1$, $b = -(1 + 2i)$ et $c = -1 + i$. Calculons $b^2$ :
$$ b^2 = \big(-(1 + 2i)\big)^2 = (1 + 2i)^2 = 1 + 4i + (2i)^2 = 1 + 4i - 4 = -3 + 4i. $$
Puis
$$ 4ac = 4 \times 1 \times (-1 + i) = -4 + 4i. $$
Ainsi
$$ \Delta = b^2 - 4ac = (-3 + 4i) - (-4 + 4i) = -3 + 4i + 4 - 4i = 1. $$
Le discriminant est donc le réel strictement positif $\Delta = 1$. La valeur demandée est $1$.`,
          skills: ["Second degré à coefficients complexes", "Discriminant", "Calcul dans C"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$, puis déterminer la valeur exacte du produit des modules des deux solutions.`,
          answer: { type: "numeric", value: Math.SQRT2 },
          points: 1.75,
          solution: r`On a $\Delta = 1$, donc $\Delta > 0$ et une racine carrée de $\Delta$ est $\delta = 1$ (l'autre est $-1$). Comme $-b = 1 + 2i$, les solutions sont
$$ z_1 = \dfrac{1 + 2i - 1}{2} = \dfrac{2i}{2} = i, \qquad z_2 = \dfrac{1 + 2i + 1}{2} = \dfrac{2 + 2i}{2} = 1 + i. $$
Contrôle par les relations coefficients-racines :
$$ z_1 + z_2 = i + (1 + i) = 1 + 2i, \qquad z_1z_2 = i(1 + i) = i + i^2 = -1 + i. $$
On retrouve bien $P(z) = z^2 - (1+2i)z + (-1+i)$. Les modules valent $|z_1| = |i| = 1$ et $|z_2| = |1+i| = \sqrt{2}$. Le produit des modules vaut donc
$$ 1 \times \sqrt{2} = \sqrt{2} \approx 1{,}414. $$
On pouvait aussi calculer directement $|z_1z_2| = |-1+i| = \sqrt{1+1} = \sqrt{2}$.`,
          skills: ["Second degré à coefficients complexes", "Module", "Relations coefficients-racines"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne la factorisation de $P(z)$ dans $\mathbb{C}$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$P(z) = (z - i)(z - 1 - i)$`,
            r`$P(z) = (z + i)(z - 1 - i)$`,
            r`$P(z) = (z - i)(z - 1 + i)$`,
            r`$P(z) = (z - i)(z + 1 + i)$`,
          ],
          points: 1.75,
          solution: r`D'après la question précédente, les racines de $P$ sont $z_1 = i$ et $z_2 = 1 + i$. Comme $P$ est unitaire ($a = 1$), on a
$$ P(z) = (z - z_1)(z - z_2) = (z - i)(z - 1 - i). $$
La première proposition est exacte. Vérifions en développant :
$$ (z - i)(z - 1 - i) = z^2 - z - iz - iz + i + i^2 = z^2 - (1 + 2i)z - 1 + i = P(z). $$
Les autres propositions donnent un mauvais signe pour l'une des racines : par exemple $(z + i)(z - 1 - i)$ admet pour racine $-i$ et non $i$.`,
          skills: ["Factorisation dans C", "Racines d'un trinôme", "QCM"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Polynôme réciproque et multiplicité d'une racine",
      statement: r`On considère le polynôme
$$ P(z) = z^4 - 3z^3 + 4z^2 - 3z + 1. $$
On dit qu'un nombre complexe $\alpha$ est racine de multiplicité $m$ de $P$ si $P(z) = (z - \alpha)^m Q(z)$ avec $Q(\alpha) \neq 0$. On rappelle que $P(\alpha) = 0$ et $P'(\alpha) \neq 0$ caractérise une racine simple (multiplicité $1$).`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Vérifier que $1$ est racine de $P$, puis déterminer la multiplicité de la racine $1$ dans $P$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons $P(1)$ :
$$ P(1) = 1^4 - 3 \times 1^3 + 4 \times 1^2 - 3 \times 1 + 1 = 1 - 3 + 4 - 3 + 1 = 0. $$
Donc $1$ est racine de $P$, et $P$ est divisible par $z - 1$. Effectuons la division ou remarquerons que
$$ (z - 1)^2(z^2 - z + 1) = (z^2 - 2z + 1)(z^2 - z + 1) = z^4 - z^3 + z^2 - 2z^3 + 2z^2 - 2z + z^2 - z + 1, $$
soit
$$ (z - 1)^2(z^2 - z + 1) = z^4 - 3z^3 + 4z^2 - 3z + 1 = P(z). $$
Comme $Q(z) = z^2 - z + 1$ vérifie $Q(1) = 1 - 1 + 1 = 1 \neq 0$, la racine $1$ est de multiplicité $2$. On peut aussi le confirmer par la dérivée : $P'(z) = 4z^3 - 9z^2 + 8z - 3$, $P'(1) = 4 - 9 + 8 - 3 = 0$, tandis que $P''(z) = 12z^2 - 18z + 8$ donne $P''(1) = 12 - 18 + 8 = 2 \neq 0$. La multiplicité est donc $2$.`,
          skills: ["Multiplicité d'une racine", "Division polynomiale", "Dérivée"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $z \neq 0$, on pose $u = z + \dfrac{1}{z}$. Parmi les quatre propositions suivantes, laquelle donne l'équation vérifiée par $u$ lorsque $P(z) = 0$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$u^2 - 3u + 2 = 0$`,
            r`$u^2 - 3u + 4 = 0$`,
            r`$u^2 - 3u + 6 = 0$`,
            r`$u^2 - 3u = 0$`,
          ],
          points: 1.5,
          solution: r`Remarquons que $P$ est un polynôme réciproque : ses coefficients se lisent de la même façon dans les deux sens ($1, -3, 4, -3, 1$). Pour $z \neq 0$, divisons $P(z)$ par $z^2$ :
$$ \dfrac{P(z)}{z^2} = z^2 - 3z + 4 - \dfrac{3}{z} + \dfrac{1}{z^2} = \left(z^2 + \dfrac{1}{z^2}\right) - 3\left(z + \dfrac{1}{z}\right) + 4. $$
Or $u = z + \dfrac{1}{z}$ donne, en élevant au carré,
$$ u^2 = z^2 + 2z \times \dfrac{1}{z} + \dfrac{1}{z^2} = z^2 + 2 + \dfrac{1}{z^2}, \qquad \text{donc} \qquad z^2 + \dfrac{1}{z^2} = u^2 - 2. $$
En remplaçant :
$$ \dfrac{P(z)}{z^2} = (u^2 - 2) - 3u + 4 = u^2 - 3u + 2. $$
Ainsi, pour $z \neq 0$, $P(z) = 0 \iff u^2 - 3u + 2 = 0$. La première proposition est exacte.`,
          skills: ["Polynôme réciproque", "Changement de variable", "QCM"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $P(z) = 0$. Combien de racines distinctes $P$ possède-t-il ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 9, pour $z \neq 0$, $P(z) = 0$ équivaut à $u^2 - 3u + 2 = 0$ avec $u = z + \dfrac{1}{z}$. Or
$$ u^2 - 3u + 2 = (u - 1)(u - 2), $$
donc $u = 1$ ou $u = 2$.
- Si $u = 1$ : $z + \dfrac{1}{z} = 1 \iff z^2 - z + 1 = 0$ (en multipliant par $z \neq 0$). Le discriminant vaut $\Delta = 1 - 4 = -3 < 0$, donc les solutions sont $z = \dfrac{1 \pm i\sqrt{3}}{2} = e^{\pm i\frac{\pi}{3}}$. Ce sont deux nombres distincts, non nuls.
- Si $u = 2$ : $z + \dfrac{1}{z} = 2 \iff z^2 - 2z + 1 = 0 \iff (z - 1)^2 = 0$, donc $z = 1$ (racine double).

L'ensemble des racines de $P$ est donc $\left\{1\,;\; \dfrac{1 + i\sqrt{3}}{2}\,;\; \dfrac{1 - i\sqrt{3}}{2}\right\}$, ce qui est cohérent avec la factorisation $P(z) = (z-1)^2\left(z^2 - z + 1\right)$ trouvée à la question 8. $P$ possède donc $3$ racines distinctes.`,
          skills: ["Polynôme réciproque", "Équation z² - z + 1 = 0", "Racines distinctes"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — L'équation z^4 + 324 = 0 et l'identité de Sophie Germain",
      statement: r`On considère l'équation
$$ (E) : \qquad z^4 + 324 = 0. $$
On rappelle l'identité de Sophie Germain : pour tous nombres réels $a$ et $b$,
$$ a^4 + 4b^4 = \left(a^2 - 2ab + 2b^2\right)\left(a^2 + 2ab + 2b^2\right). $$`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne une factorisation de $z^4 + 324$ dans $\mathbb{R}[z]$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z^4 + 324 = (z^2 - 6z + 18)(z^2 + 6z + 18)$`,
            r`$z^4 + 324 = (z^2 - 6z + 18)(z^2 + 6z - 18)$`,
            r`$z^4 + 324 = (z^2 - 18)(z^2 + 18)$`,
            r`$z^4 + 324 = (z^2 - 6z + 12)(z^2 + 6z + 27)$`,
          ],
          points: 1.5,
          solution: r`Écrivons $324 = 4 \times 81 = 4 \times 3^4$. Avec $a = z$ et $b = 3$, l'identité de Sophie Germain donne
$$ z^4 + 324 = z^4 + 4 \times 3^4 = \left(z^2 - 2 \times 3z + 2 \times 3^2\right)\left(z^2 + 2 \times 3z + 2 \times 3^2\right), $$
soit
$$ z^4 + 324 = (z^2 - 6z + 18)(z^2 + 6z + 18). $$
La première proposition est exacte. Vérifions en développant, avec $(X - Y)(X + Y) = X^2 - Y^2$ et en prenant $X = z^2 + 18$, $Y = 6z$ :
$$ (z^2 - 6z + 18)(z^2 + 6z + 18) = (z^2 + 18)^2 - (6z)^2 = z^4 + 36z^2 + 324 - 36z^2 = z^4 + 324. $$
La deuxième proposition a un signe faux sur $18$ : son développement ferait apparaître un terme en $z^3$ ou $z$. La troisième donne $(z^2 - 18)(z^2 + 18) = z^4 - 324$. La quatrième donne un coefficient de $z^3$ nul mais un coefficient de $z^2$ égal à $12 + 27 - 36 = 3 \neq 0$.`,
          skills: ["Identité de Sophie Germain", "Factorisation", "QCM"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Résoudre dans $\mathbb{C}$ l'équation $(E)$, puis déterminer la valeur exacte de la somme des modules des quatre solutions.`,
          answer: { type: "numeric", value: 12 * Math.SQRT2 },
          points: 2,
          solution: r`D'après la question précédente,
$$ z^4 + 324 = (z^2 - 6z + 18)(z^2 + 6z + 18), $$
donc $(E)$ équivaut à $z^2 - 6z + 18 = 0$ ou $z^2 + 6z + 18 = 0$.
- Pour $z^2 - 6z + 18 = 0$ : $\Delta = (-6)^2 - 4 \times 18 = 36 - 72 = -36 < 0$, donc les solutions sont $z = \dfrac{6 \pm 6i}{2} = 3 \pm 3i$.
- Pour $z^2 + 6z + 18 = 0$ : $\Delta = 6^2 - 4 \times 18 = 36 - 72 = -36 < 0$, donc les solutions sont $z = \dfrac{-6 \pm 6i}{2} = -3 \pm 3i$.

Les quatre solutions de $(E)$ sont donc $3 + 3i$, $3 - 3i$, $-3 + 3i$ et $-3 - 3i$. Chacune a pour module
$$ \sqrt{(\pm 3)^2 + (\pm 3)^2} = \sqrt{9 + 9} = \sqrt{18} = 3\sqrt{2}. $$
La somme des modules vaut donc
$$ 4 \times 3\sqrt{2} = 12\sqrt{2} \approx 16{,}971. $$
Contrôle : ces quatre nombres sont les racines quatrièmes de $-324 = 324\,e^{i\pi}$, de module $324^{1/4} = (18^2)^{1/4} = \sqrt{18} = 3\sqrt{2}$.`,
          skills: ["Second degré dans C", "Module", "Racines quatrièmes"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Déterminer la valeur exacte du produit des quatre solutions de $(E)$.`,
          answer: { type: "numeric", value: 324, tolerance: 0 },
          points: 2,
          solution: r`Les solutions sont $3 + 3i$, $3 - 3i$, $-3 + 3i$ et $-3 - 3i$. Regroupons-les en paires conjuguées :
$$ (3 + 3i)(3 - 3i) = 3^2 + 3^2 = 18, \qquad (-3 + 3i)(-3 - 3i) = (-3)^2 + 3^2 = 18. $$
Le produit des quatre solutions vaut donc
$$ 18 \times 18 = 324. $$
On peut le vérifier par les relations coefficients-racines : les quatre solutions sont les racines du polynôme $z^4 + 0z^3 + 0z^2 + 0z + 324$, de degré $4$ pair ; le produit des racines vaut donc $(-1)^4 \times 324 = 324$. On peut aussi utiliser l'équation $(E)$ : si $z_1, z_2, z_3, z_4$ sont les racines, alors $z_1z_2z_3z_4$ est le produit des quatre racines de $z^4 - (-324)$, soit $324$.`,
          skills: ["Produit des racines", "Relations coefficients-racines", "Racines conjuguées"],
        },
      ],
    },
  ],
};

export default exam;
