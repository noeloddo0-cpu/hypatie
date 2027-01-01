import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles n°3.
 * Quatre exercices de 5 points : variations et extremum sur un intervalle,
 * équations biquadratiques et changement de variable, position relative d'une
 * parabole et d'une droite à pente fixe, optimisation d'un bénéfice.
 * Quatorze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-second-degre-3",
  levelId: "premiere",
  chapterId: "1re-second-degre",
  title: "Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Épreuve équilibrée en quatre exercices de cinq points et quatorze questions, type grands lycées (LLG, Henry-IV) : forme canonique et extremum sur un intervalle, équations biquadratiques et changement de variable, position relative d'une parabole et d'une droite avec paramètre, optimisation d'un bénéfice. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Forme canonique",
    "Changement de variable",
    "Optimisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Forme canonique et extremum sur un intervalle
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Forme canonique et extremum sur un intervalle",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = -2x^2 + 12x - 13.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On s'intéresse aux variations de $f$ et à ses extrema sur $\mathbb{R}$, puis sur l'intervalle $[-1\,;\,2]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout réel $x$, $f(x) = -2(x - 3)^2 + 5$. Donner l'expression de $f(x)$ sous forme canonique en fonction de $x$.`,
          answer: { type: "expression", expected: "-2*(x-3)^2+5", variable: "x" },
          points: 2,
          solution: r`On applique la méthode de mise sous forme canonique. Pour $f(x) = -2x^2 + 12x - 13$, on a $a = -2$, $b = 12$ et $c = -13$. L'abscisse du sommet de la parabole $\mathcal{C}_f$ vaut
$$\alpha = -\dfrac{b}{2a} = -\dfrac{12}{2 \times (-2)} = -\dfrac{12}{-4} = 3.$$
L'ordonnée du sommet est
$$\beta = f(3) = -2 \times 3^2 + 12 \times 3 - 13 = -18 + 36 - 13 = 5.$$
Ainsi, la forme canonique de $f$ est
$$f(x) = a(x - \alpha)^2 + \beta = -2(x - 3)^2 + 5.$$
Vérifions en développant :
$$-2(x - 3)^2 + 5 = -2(x^2 - 6x + 9) + 5 = -2x^2 + 12x - 18 + 5 = -2x^2 + 12x - 13 = f(x).$$
L'expression demandée est donc $-2(x - 3)^2 + 5$, soit $-2*(x-3)^2+5$.`,
          skills: ["Forme canonique", "Sommet", "Second degré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le maximum de $f$ sur $\mathbb{R}$. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, pour tout réel $x$,
$$f(x) = 5 - 2(x - 3)^2.$$
Or, pour tout réel $x$, $(x - 3)^2 \geqslant 0$, donc $2(x - 3)^2 \geqslant 0$ et $-2(x - 3)^2 \leqslant 0$. En ajoutant $5$ :
$$f(x) \leqslant 5.$$
De plus, $f(3) = 5$, donc l'égalité est atteinte en $x = 3$. Le maximum de $f$ sur $\mathbb{R}$ vaut donc $5$, atteint en $x = 3$ (sommet de la parabole $\mathcal{C}_f$).
On peut aussi justifier ce résultat par le sens de variation : $f$ est croissante sur $]-\infty\,;\,3]$ puis décroissante sur $[3\,;\,+\infty[$, car $a = -2 < 0$. La valeur demandée est $5$.`,
          skills: ["Maximum", "Forme canonique", "Variations"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le maximum de $f$ sur l'intervalle $[-1\,;\,2]$. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction $f$ est une fonction polynôme du second degré de coefficient dominant $a = -2 < 0$ : elle est donc strictement croissante sur $]-\infty\,;\,3]$ et strictement décroissante sur $[3\,;\,+\infty[$ (on peut aussi remarquer que, pour $x \leqslant 3$, $x - 3 \leqslant 0$, donc $(x - 3)^2$ décroît lorsque $x$ augmente, et $5 - 2(x - 3)^2$ croît).

Comme l'intervalle $[-1\,;\,2]$ est entièrement contenu dans $]-\infty\,;\,3]$, la fonction $f$ y est strictement croissante. Son maximum sur $[-1\,;\,2]$ est donc atteint en $x = 2$ :
$$f(2) = -2 \times 2^2 + 12 \times 2 - 13 = -8 + 24 - 13 = 3.$$
Vérifions les valeurs aux bornes : $f(-1) = -2 - 12 - 13 = -27$ et $f(2) = 3$. Le maximum sur $[-1\,;\,2]$ vaut donc $3$ (et le minimum vaut $-27$).
La valeur demandée est $3$.`,
          skills: ["Extremum sur un intervalle", "Variations", "Forme canonique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Équations biquadratiques et changement de variable
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Équations biquadratiques et changement de variable",
      statement: r`L'objectif de cet exercice est de résoudre l'équation
$$(E) : x^4 - 5x^2 + 4 = 0,$$
puis deux équations qui s'y ramènent par un changement de variable approprié.`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^4 - 5x^2 + 4 = 0$ ?`,
          options: [
            r`$\{-2\,;\,-1\,;\,1\,;\,2\}$`,
            r`$\{-1\,;\,1\}$`,
            r`$\{-2\,;\,2\}$`,
            r`$\{-4\,;\,-1\,;\,1\,;\,4\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Posons $X = x^2$. Pour tout réel $x$, on a $X \geqslant 0$ et $x^4 = X^2$, donc l'équation $(E)$ équivaut à
$$X^2 - 5X + 4 = 0 \qquad \text{avec } X \geqslant 0.$$
Le trinôme $X^2 - 5X + 4$ admet une racine évidente $X = 1$ (car $1 - 5 + 4 = 0$). Le produit des racines valant $4$, l'autre racine est $X = 4$. On vérifie : $(X - 1)(X - 4) = X^2 - 5X + 4$. Les deux racines $1$ et $4$ sont bien positives.

Revenons à $x$ :
- $x^2 = 1 \iff x = 1$ ou $x = -1$ ;
- $x^2 = 4 \iff x = 2$ ou $x = -2$.

L'ensemble des solutions de $(E)$ est donc
$$S = \{-2\,;\,-1\,;\,1\,;\,2\}.$$
La bonne réponse est la première proposition. Une équation du type $ax^4 + bx^2 + c = 0$ est appelée équation biquadratique : le changement de variable $X = x^2$ la ramène à une équation du second degré.`,
          skills: ["Changement de variable", "Équation biquadratique", "Second degré"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Calculer le produit de toutes les solutions réelles de l'équation $x^4 - 5x^2 + 4 = 0$. Donner la valeur exacte de ce produit.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1,
          solution: r`D'après la question précédente, les solutions réelles de l'équation sont $-2$, $-1$, $1$ et $2$. Leur produit vaut
$$(-2) \times (-1) \times 1 \times 2 = 4.$$
On pouvait aussi regrouper les termes astucieusement :
$$(-2) \times 2 \times (-1) \times 1 = (-4) \times (-1) = 4.$$
La valeur demandée est donc $4$.`,
          skills: ["Équation biquadratique", "Produit", "Calcul exact"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x + 2\sqrt{x} - 3 = 0$. Donner sa solution.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`L'équation n'a de sens que pour $x \geqslant 0$ (la racine carrée $\sqrt{x}$ doit être définie). Posons $t = \sqrt{x}$ ; alors $t \geqslant 0$ et $x = t^2$. L'équation devient
$$t^2 + 2t - 3 = 0.$$
Son discriminant vaut $\Delta = 2^2 - 4 \times 1 \times (-3) = 4 + 12 = 16 = 4^2 > 0$, d'où les deux solutions
$$t_1 = \dfrac{-2 - 4}{2} = -3, \qquad t_2 = \dfrac{-2 + 4}{2} = 1.$$
La condition $t \geqslant 0$ élimine $t_1 = -3$ : on ne retient donc que $t = 1$. On revient à $x$ :
$$\sqrt{x} = 1 \iff x = 1^2 = 1.$$
Vérification : pour $x = 1$, $1 + 2\sqrt{1} - 3 = 1 + 2 - 3 = 0$. L'équation admet donc une unique solution, $x = 1$. La valeur demandée est $1$.`,
          skills: ["Changement de variable", "Équation du second degré", "Racine carrée"],
        },
        {
          id: "7",
          label: "4.",
          prompt: r`Quel est l'ensemble des solutions réelles de l'inéquation $x^4 - 5x^2 + 4 \leqslant 0$ ?`,
          options: [
            r`$[-2\,;\,-1] \cup [1\,;\,2]$`,
            r`$[-2\,;\,2]$`,
            r`$[-1\,;\,1] \cup [2\,;\,+\infty[$`,
            r`$]-2\,;\,-1[ \cup ]1\,;\,2[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Posons $X = x^2 \geqslant 0$. L'inéquation devient
$$X^2 - 5X + 4 \leqslant 0 \iff (X - 1)(X - 4) \leqslant 0.$$
Comme le coefficient dominant de ce trinôme en $X$ vaut $1 > 0$, il est négatif ou nul entre ses racines :
$$1 \leqslant X \leqslant 4.$$
Revenons à $x$ : il faut donc que
$$1 \leqslant x^2 \leqslant 4.$$
Or, pour un réel $x$, la double inégalité $1 \leqslant x^2 \leqslant 4$ équivaut à $\sqrt{1} \leqslant |x| \leqslant \sqrt{4}$, c'est-à-dire $1 \leqslant |x| \leqslant 2$. Cela décrit deux intervalles :
- si $x \geqslant 0$ : $1 \leqslant x \leqslant 2$, soit $x \in [1\,;\,2]$ ;
- si $x \leqslant 0$ : $1 \leqslant -x \leqslant 2$, soit $-2 \leqslant x \leqslant -1$, c'est-à-dire $x \in [-2\,;\,-1]$.

L'ensemble des solutions est donc
$$S = [-2\,;\,-1] \cup [1\,;\,2].$$
La bonne réponse est la première proposition. On vérifie par exemple que $x = 1,5$ convient : $1,5^2 = 2,25 \in [1\,;\,4]$ ; en revanche $x = 0$ ne convient pas car $0^4 - 5 \times 0^2 + 4 = 4 > 0$.`,
          skills: ["Inéquation biquadratique", "Changement de variable", "Valeur absolue", "Signe d'un trinôme"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Position relative d'une parabole et d'une droite
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Une parabole et une famille de droites",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = x^2 - 2x + 3.$$
On note $\mathcal{P}$ la parabole représentative de $f$ dans un repère orthonormé du plan. Pour tout réel $k$, on considère la droite $\mathcal{D}_k$ d'équation $y = x + k$. On étudie, suivant les valeurs de $k$, le nombre de points d'intersection de $\mathcal{P}$ et de $\mathcal{D}_k$.`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Montrer que les abscisses des points d'intersection de $\mathcal{P}$ et de $\mathcal{D}_k$ sont les solutions de l'équation $x^2 - 3x + 3 - k = 0$, et que le discriminant de cette équation vaut $\Delta(k) = 4k - 3$. Donner l'expression de $\Delta(k)$ en fonction de $k$ (on utilisera la lettre $k$ comme variable).`,
          answer: { type: "expression", expected: "4*k-3", variable: "k" },
          points: 1.5,
          solution: r`Un point $M(x\,;\,y)$ appartient à la fois à $\mathcal{P}$ et à $\mathcal{D}_k$ si et seulement si
$$y = x^2 - 2x + 3 \qquad \text{et} \qquad y = x + k.$$
En égalant les deux expressions de $y$, on obtient
$$x^2 - 2x + 3 = x + k \iff x^2 - 3x + 3 - k = 0.$$
Les abscisses des points d'intersection sont donc exactement les solutions de cette équation du second degré, de coefficients $a = 1$, $b = -3$ et $c = 3 - k$. Son discriminant vaut
$$\Delta(k) = b^2 - 4ac = (-3)^2 - 4 \times 1 \times (3 - k) = 9 - 12 + 4k = 4k - 3.$$
L'expression demandée est donc $\Delta(k) = 4k - 3$, soit $4*k-3$.
Vérification pour $k = 2$ : $\Delta(2) = 8 - 3 = 5$, et l'équation $x^2 - 3x + 1 = 0$ a bien pour discriminant $9 - 4 = 5$.`,
          skills: ["Position relative", "Discriminant", "Paramètre", "Second degré"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`Déterminer la valeur de $k$ pour laquelle $\mathcal{P}$ et $\mathcal{D}_k$ ont un unique point d'intersection (la droite $\mathcal{D}_k$ est alors tangente à $\mathcal{P}$). Donner cette valeur de $k$.`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, le nombre de points d'intersection de $\mathcal{P}$ et de $\mathcal{D}_k$ est le nombre de solutions de l'équation $x^2 - 3x + 3 - k = 0$, donc est déterminé par le signe de $\Delta(k) = 4k - 3$ :
- si $\Delta(k) > 0$, c'est-à-dire $4k - 3 > 0 \iff k > \dfrac{3}{4}$, il y a deux points d'intersection distincts ;
- si $\Delta(k) = 0$, c'est-à-dire $4k - 3 = 0 \iff k = \dfrac{3}{4}$, il y a un unique point d'intersection (point double) : la droite est tangente à la parabole ;
- si $\Delta(k) < 0$, c'est-à-dire $k < \dfrac{3}{4}$, il n'y a aucun point d'intersection.

La valeur demandée est donc $k = \dfrac{3}{4} = 0,75$. Pour cette valeur, l'équation devient $x^2 - 3x + \dfrac{9}{4} = 0$, soit $\left(x - \dfrac{3}{2}\right)^2 = 0$ : le point de tangence est le point de $\mathcal{P}$ d'abscisse $\dfrac{3}{2}$, et son ordonnée est $f\left(\dfrac{3}{2}\right) = \dfrac{9}{4} - 3 + 3 = \dfrac{9}{4}$, ce qui correspond bien à $x + k = \dfrac{3}{2} + \dfrac{3}{4} = \dfrac{9}{4}$.`,
          skills: ["Tangence", "Discriminant", "Position relative", "Paramètre"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes sur la position relative de $\mathcal{P}$ et de $\mathcal{D}_k$, laquelle est vraie ?`,
          options: [
            r`Pour $k = 0$, $\mathcal{P}$ et $\mathcal{D}_0$ ont deux points d'intersection.`,
            r`Pour $k = 1$, $\mathcal{P}$ et $\mathcal{D}_1$ n'ont aucun point d'intersection.`,
            r`Pour $k = 0$, la parabole $\mathcal{P}$ est strictement située au-dessus de la droite $\mathcal{D}_0$.`,
            r`La droite $\mathcal{D}_{3/4}$ coupe $\mathcal{P}$ en deux points distincts.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1,
          solution: r`Étudions la différence $f(x) - (x + k) = x^2 - 3x + 3 - k$, dont le signe indique la position de $\mathcal{P}$ par rapport à $\mathcal{D}_k$ : si $f(x) - (x + k) > 0$, alors $\mathcal{P}$ est au-dessus de $\mathcal{D}_k$.

- Affirmation 1 : pour $k = 0$, $\Delta(0) = 4 \times 0 - 3 = -3 < 0$. L'équation $x^2 - 3x + 3 = 0$ n'a aucune solution, donc $\mathcal{P}$ et $\mathcal{D}_0$ n'ont aucun point d'intersection. Fausse.
- Affirmation 2 : pour $k = 1$, $\Delta(1) = 4 - 3 = 1 > 0$. Les deux courbes ont deux points d'intersection distincts. Fausse.
- Affirmation 3 : pour $k = 0$, le trinôme $x^2 - 3x + 3$ a pour discriminant $-3 < 0$ et pour coefficient dominant $1 > 0$ : il est donc strictement positif pour tout réel $x$. Ainsi $f(x) > x$ pour tout $x$, ce qui signifie que $\mathcal{P}$ est strictement au-dessus de $\mathcal{D}_0$. Vraie.
- Affirmation 4 : pour $k = \dfrac{3}{4}$, $\Delta\left(\dfrac{3}{4}\right) = 0$ : la droite est tangente à $\mathcal{P}$ et admet un unique point d'intersection avec elle. Fausse.

La seule affirmation vraie est donc la troisième.`,
          skills: ["Position relative", "Signe d'un trinôme", "Discriminant", "Tangence"],
        },
        {
          id: "11",
          label: "4.",
          prompt: r`Pour $k = 2$, la droite $\mathcal{D}_2$ coupe $\mathcal{P}$ en deux points. Calculer la distance entre les abscisses de ces deux points. Donner la valeur exacte de cette distance.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1,
          solution: r`Pour $k = 2$, l'équation donnant les abscisses des points d'intersection est
$$x^2 - 3x + 1 = 0.$$
Son discriminant vaut $\Delta = (-3)^2 - 4 \times 1 \times 1 = 9 - 4 = 5 > 0$. Ses deux solutions sont
$$x_1 = \dfrac{3 - \sqrt{5}}{2}, \qquad x_2 = \dfrac{3 + \sqrt{5}}{2}.$$
La distance entre ces deux abscisses vaut
$$x_2 - x_1 = \dfrac{3 + \sqrt{5}}{2} - \dfrac{3 - \sqrt{5}}{2} = \dfrac{2\sqrt{5}}{2} = \sqrt{5}.$$
Plus généralement, pour une équation $ax^2 + bx + c = 0$ de discriminant $\Delta > 0$, la distance entre les deux racines vaut $\dfrac{\sqrt{\Delta}}{|a|}$ ; ici $\dfrac{\sqrt{5}}{1} = \sqrt{5}$.
La valeur exacte demandée est donc $\sqrt{5} \approx 2,236$.`,
          skills: ["Racines", "Distance", "Discriminant", "Second degré"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Optimisation d'un bénéfice
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Le bénéfice d'une petite entreprise",
      statement: r`Une petite entreprise fabrique et vend $x$ objets, où $x$ est un entier compris entre $0$ et $50$. Son bénéfice mensuel, exprimé en euros, est modélisé par
$$B(x) = -x^2 + 40x - 300.$$
Un bénéfice négatif correspond à une perte. On cherche à déterminer la production qui maximise le bénéfice, puis les productions permettant de réaliser un bénéfice donné.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Montrer que, pour tout réel $x$, $B(x) = 100 - (x - 20)^2$. En déduire le bénéfice maximal et donner sa valeur exacte en euros.`,
          answer: { type: "numeric", value: 100, tolerance: 0 },
          points: 2,
          solution: r`On met $B(x) = -x^2 + 40x - 300$ sous forme canonique. On a $a = -1$, $b = 40$ et $c = -300$, donc l'abscisse du sommet vaut
$$\alpha = -\dfrac{b}{2a} = -\dfrac{40}{2 \times (-1)} = 20,$$
et l'ordonnée du sommet est
$$\beta = B(20) = -20^2 + 40 \times 20 - 300 = -400 + 800 - 300 = 100.$$
Ainsi,
$$B(x) = -(x - 20)^2 + 100 = 100 - (x - 20)^2.$$
Vérifions : $100 - (x^2 - 40x + 400) = 100 - x^2 + 40x - 400 = -x^2 + 40x - 300 = B(x)$.

Pour tout réel $x$, $(x - 20)^2 \geqslant 0$, donc $B(x) \leqslant 100$, avec égalité si et seulement si $x = 20$. Comme $20$ est un entier compris entre $0$ et $50$, le bénéfice maximal est bien atteint : il vaut $100$ euros, pour une production de $20$ objets. La valeur demandée est $100$.`,
          skills: ["Forme canonique", "Maximum", "Optimisation", "Modélisation"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Pour quelles quantités $x$ l'entreprise réalise-t-elle un bénéfice positif ou nul ?`,
          options: [
            r`$x \in [10\,;\,30]$`,
            r`$x \in [0\,;\,50]$`,
            r`$x \in [15\,;\,25]$`,
            r`$x \in [10\,;\,30[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'entreprise réalise un bénéfice positif ou nul si et seulement si
$$B(x) \geqslant 0 \iff -x^2 + 40x - 300 \geqslant 0.$$
En multipliant par $-1$ (ce qui renverse l'inégalité),
$$x^2 - 40x + 300 \leqslant 0.$$
Le trinôme $x^2 - 40x + 300$ a pour discriminant
$$\Delta = (-40)^2 - 4 \times 1 \times 300 = 1\,600 - 1\,200 = 400 = 20^2 > 0,$$
et admet donc deux racines réelles distinctes :
$$x_1 = \dfrac{40 - 20}{2} = 10, \qquad x_2 = \dfrac{40 + 20}{2} = 30.$$
Comme son coefficient dominant vaut $1 > 0$, il est négatif ou nul entre ses racines :
$$x^2 - 40x + 300 \leqslant 0 \iff x \in [10\,;\,30].$$
On pouvait aussi utiliser la forme canonique :
$$100 - (x - 20)^2 \geqslant 0 \iff (x - 20)^2 \leqslant 100 \iff -10 \leqslant x - 20 \leqslant 10 \iff 10 \leqslant x \leqslant 30.$$
La bonne réponse est donc $x \in [10\,;\,30]$ (les bornes $10$ et $30$ conviennent car le bénéfice y est nul, ce qui est autorisé par « positif ou nul »).`,
          skills: ["Inéquation du second degré", "Signe d'un trinôme", "Discriminant", "Modélisation"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`L'entreprise souhaite réaliser un bénéfice d'au moins $96$ euros. Combien y a-t-il de valeurs entières de $x$, comprises entre $0$ et $50$, qui permettent d'atteindre cet objectif ? Donner ce nombre.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`En utilisant la forme canonique obtenue à la question 1, l'objectif $B(x) \geqslant 96$ s'écrit
$$100 - (x - 20)^2 \geqslant 96 \iff -(x - 20)^2 \geqslant -4 \iff (x - 20)^2 \leqslant 4.$$
Or, pour tout réel $u$, $u^2 \leqslant 4 \iff |u| \leqslant 2 \iff -2 \leqslant u \leqslant 2$. Ici $u = x - 20$, donc
$$-2 \leqslant x - 20 \leqslant 2 \iff 18 \leqslant x \leqslant 22.$$
Les valeurs entières de $x$ comprises entre $0$ et $50$ qui conviennent sont donc
$$x \in \{18\,;\,19\,;\,20\,;\,21\,;\,22\},$$
soit $5$ valeurs. Vérifions par exemple pour $x = 18$ : $B(18) = 100 - (-2)^2 = 96$, et pour $x = 17$ : $B(17) = 100 - 9 = 91 < 96$. Le nombre demandé est bien $5$.`,
          skills: ["Inéquation du second degré", "Forme canonique", "Dénombrement", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
