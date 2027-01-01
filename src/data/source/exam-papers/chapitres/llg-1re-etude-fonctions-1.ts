import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Étude des fonctions n°1.
 * Trois exercices : variations et zéros d'un polynôme de degré 3 (6,75 pts) ;
 * étude d'une fonction rationnelle et tangente (6,25 pts) ; fonction impaire
 * x + 4/x, symétrie et discussion du nombre de solutions (7 pts).
 * Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-etude-fonctions-1",
  levelId: "premiere",
  chapterId: "1re-etude-fonctions",
  title: "Devoir type LLG / Henry-IV — Étude des fonctions (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : variations et zéros d'un polynôme de degré 3, étude d'une fonction rationnelle et tangente, fonction impaire x + 4/x, symétrie et nombre de solutions. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variations",
    "Fonction rationnelle",
    "Fonctions impaires",
    "Nombre de solutions",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Variations et zéros d'un polynôme de degré 3",
      statement: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par
$$f(x) = -x^3 + 3x^2 - 1.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que si une fonction est dérivable et strictement monotone sur un intervalle $I$, alors, pour tout réel $k$ compris entre les valeurs de la fonction aux bornes de $I$, l'équation $f(x) = k$ admet une unique solution dans $I$ (théorème des valeurs intermédiaires pour les fonctions strictement monotones).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-3*x^2+6*x", variable: "x" },
          points: 1.75,
          solution: r`La fonction $f$ est une fonction polynôme de degré $3$, donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f'(x) = -\left(x^3\right)' + 3\left(x^2\right)' - (1)' = -3x^2 + 6x.$$
On peut factoriser cette expression :
$$f'(x) = 3x(-x + 2) = -3x(x - 2).$$
Cette forme factorisée permet d'étudier le signe de $f'$ par un tableau de signes. L'expression demandée est
$$f'(x) = -3x^2 + 6x.$$`,
          skills: ["Dérivée d'un polynôme", "Factorisation", "Calcul de dérivée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ est strictement décroissante sur $]-\infty\,;\,0]$ et sur $[2\,;\,+\infty[$.`,
            r`$f$ est strictement croissante sur $[0\,;\,2]$.`,
            r`$f$ admet un minimum local égal à $-1$ en $x = 0$.`,
            r`$f$ admet un maximum local égal à $3$ en $x = 2$.`,
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`On a $f'(x) = -3x(x - 2)$. Étudions le signe de ce produit :
- pour $x < 0$ : $-3x > 0$ et $x - 2 < 0$, donc $f'(x) < 0$ ;
- pour $x = 0$ : $f'(0) = 0$ ;
- pour $0 < x < 2$ : $-3x < 0$ et $x - 2 < 0$, donc $f'(x) > 0$ ;
- pour $x = 2$ : $f'(2) = 0$ ;
- pour $x > 2$ : $-3x < 0$ et $x - 2 > 0$, donc $f'(x) < 0$.

Calculons les valeurs aux points remarquables :
$$f(0) = -0 + 0 - 1 = -1, \qquad f(2) = -8 + 3 \times 4 - 1 = -8 + 12 - 1 = 3.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccccc}
x & -\infty & & 0 & & 2 & & +\infty \\ \hline
f'(x) & & - & 0 & + & 0 & - & \\ \hline
f(x) & +\infty & \searrow & -1 & \nearrow & 3 & \searrow & -\infty
\end{array}$$
En effet, lorsque $x$ tend vers $-\infty$, $-x^3$ tend vers $+\infty$ (le terme dominant l'emporte sur $3x^2$), et lorsque $x$ tend vers $+\infty$, $-x^3$ tend vers $-\infty$.

Analysons les propositions :
- les deux premières sont vraies, d'après le tableau de variations ;
- la troisième est vraie : en $0$, $f$ passe de décroissante à croissante, donc $f(0) = -1$ est un minimum local ;
- la quatrième est vraie : en $2$, $f$ passe de croissante à décroissante, donc $f(2) = 3$ est un maximum local ;
- la cinquième est fausse : $f$ n'est pas monotone sur $\mathbb{R}$, elle décroît sur $\left]-\infty\,;\,0\right]$ puis croît sur $[0\,;\,2]$.

Les propositions vraies sont donc les quatre premières.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums locaux", "Tableau de variations"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que l'équation $f(x) = 0$ admet exactement trois solutions réelles distinctes, puis donner ce nombre de solutions.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`Étudions $f$ sur chacun des intervalles de monotonie mis en évidence par le tableau de variations.

- Sur $\left]-\infty\,;\,0\right]$ : $f$ est strictement décroissante et continue, avec $f(0) = -1 < 0$. De plus, $f(-1) = -(-1)^3 + 3(-1)^2 - 1 = 1 + 3 - 1 = 3 > 0$. Comme $0$ est compris entre $f(0) = -1$ et $f(-1) = 3$, l'équation $f(x) = 0$ admet une unique solution dans $\left[-1\,;\,0\right]$, donc une unique solution dans $\left]-\infty\,;\,0\right]$.
- Sur $[0\,;\,2]$ : $f$ est strictement croissante et $f(0) = -1 < 0 < 3 = f(2)$, donc l'équation admet une unique solution dans $\left]0\,;\,2\right[$.
- Sur $\left[2\,;\,+\infty\right[$ : $f$ est strictement décroissante, $f(2) = 3 > 0$ et $f(3) = -27 + 27 - 1 = -1 < 0$. Comme $0$ est compris entre $f(3) = -1$ et $f(2) = 3$, l'équation admet une unique solution dans $[2\,;\,3]$, donc une unique solution dans $\left]2\,;\,+\infty\right[$.

Ces trois solutions sont situées dans des intervalles disjoints ($\left[-1\,;\,0\right[$, $\left]0\,;\,2\right[$ et $\left]2\,;\,3\right]$), elles sont donc distinctes. L'équation $f(x) = 0$ admet exactement
$$3$$
solutions réelles distinctes.`,
          skills: ["TVI", "Fonctions strictement monotones", "Nombre de solutions", "Variations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On note $\alpha$ l'unique solution de l'équation $f(x) = 0$ appartenant à l'intervalle $[0\,;\,2]$. Calculer $f\left(\dfrac{1}{2}\right)$ et $f(1)$, puis choisir un encadrement de $\alpha$ d'amplitude $0{,}5$.`,
          options: [
            r`$0 \leqslant \alpha \leqslant 0{,}5$`,
            r`$0{,}5 \leqslant \alpha \leqslant 1$`,
            r`$1 \leqslant \alpha \leqslant 1{,}5$`,
            r`$1{,}5 \leqslant \alpha \leqslant 2$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Calculons les deux valeurs demandées :
$$f\left(\dfrac{1}{2}\right) = -\left(\dfrac{1}{2}\right)^3 + 3\left(\dfrac{1}{2}\right)^2 - 1 = -\dfrac{1}{8} + \dfrac{3}{4} - 1 = -\dfrac{1}{8} + \dfrac{6}{8} - \dfrac{8}{8} = -\dfrac{3}{8},$$
$$f(1) = -1^3 + 3 \times 1^2 - 1 = -1 + 3 - 1 = 1.$$
On a donc
$$f\left(\dfrac{1}{2}\right) = -\dfrac{3}{8} < 0 \qquad \text{et} \qquad f(1) = 1 > 0.$$
Or $f$ est strictement croissante sur $[0\,;\,2]$ et $\alpha$ est l'unique solution de $f(x) = 0$ dans cet intervalle. Comme $f\left(\dfrac{1}{2}\right) < 0 = f(\alpha) < f(1)$, la stricte croissance de $f$ sur $\left[\dfrac{1}{2}\,;\,1\right]$ donne
$$\dfrac{1}{2} < \alpha < 1.$$
Ainsi, $\alpha$ appartient à l'intervalle $\left[0{,}5\,;\,1\right]$ : la bonne réponse est la deuxième proposition. (Les autres encadrements sont incompatibles avec $f(0{,}5) < 0 < f(1)$ : sur $\left[0\,;\,0{,}5\right]$, $f < 0$ ; sur $\left[1\,;\,2\right]$, $f > 0$.)`,
          skills: ["TVI", "Encadrement", "Stricte monotonie", "Calcul de valeurs"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude d'une fonction rationnelle et tangente",
      statement: r`Soit $g$ la fonction définie sur $\left]0\,;\,+\infty\right[$ par
$$g(x) = \dfrac{x^2 - x + 4}{x}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé du plan.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que, pour tout réel $x > 0$, $g(x) = x - 1 + \dfrac{4}{x}$, puis donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-4/x^2", variable: "x" },
          points: 2,
          solution: r`Pour tout réel $x > 0$, on peut séparer la fraction :
$$g(x) = \dfrac{x^2 - x + 4}{x} = \dfrac{x^2}{x} - \dfrac{x}{x} + \dfrac{4}{x} = x - 1 + \dfrac{4}{x}.$$
La fonction $g$ est la somme de $x \mapsto x - 1$, dérivable sur $\mathbb{R}$, et de $x \mapsto \dfrac{4}{x}$, dérivable sur $\left]0\,;\,+\infty\right[$ (de dérivée $-\dfrac{4}{x^2}$). Donc $g$ est dérivable sur $\left]0\,;\,+\infty\right[$ et, pour tout $x > 0$,
$$g'(x) = 1 - \dfrac{4}{x^2}.$$
On peut réduire au même dénominateur :
$$g'(x) = \dfrac{x^2 - 4}{x^2} = \dfrac{(x - 2)(x + 2)}{x^2}.$$
L'expression demandée est $g'(x) = 1 - \dfrac{4}{x^2}$.`,
          skills: ["Fonction rationnelle", "Dérivée de l'inverse", "Réduction au même dénominateur"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Étudier le signe de $g'(x)$ sur $\left]0\,;\,+\infty\right[$, dresser le tableau de variations de $g$, puis déterminer le minimum de $g$ sur $\left]0\,;\,+\infty\right[$. Quelles propositions sont vraies ?`,
          options: [
            r`$g$ est strictement décroissante sur $]0\,;\,2]$ et strictement croissante sur $[2\,;\,+\infty[$.`,
            r`$g$ admet un minimum égal à $3$ en $x = 2$.`,
            r`Pour tout réel $x > 0$, $g(x) \geqslant 3$.`,
            r`$g(1) = 4$ est le maximum de $g$ sur $]0\,;\,+\infty[$.`,
            r`L'équation $g(x) = 3$ admet deux solutions distinctes dans $]0\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`Pour tout $x > 0$, le dénominateur $x^2$ est strictement positif et $x + 2 > 0$. Le signe de $g'(x) = \dfrac{(x - 2)(x + 2)}{x^2}$ est donc celui de $x - 2$ :
- si $0 < x < 2$, alors $g'(x) < 0$ : $g$ est strictement décroissante ;
- si $x = 2$, $g'(2) = 0$ ;
- si $x > 2$, alors $g'(x) > 0$ : $g$ est strictement croissante.

Calculons $g(2)$ :
$$g(2) = \dfrac{2^2 - 2 + 4}{2} = \dfrac{4 - 2 + 4}{2} = \dfrac{6}{2} = 3.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & 0 & & 2 & & +\infty \\ \hline
g'(x) & & - & 0 & + & \\ \hline
g(x) & +\infty & \searrow & 3 & \nearrow & +\infty
\end{array}$$
En effet, quand $x$ tend vers $0$ par valeurs supérieures, $\dfrac{4}{x}$ tend vers $+\infty$, donc $g(x)$ tend vers $+\infty$ ; quand $x$ tend vers $+\infty$, $g(x) = x - 1 + \dfrac{4}{x}$ tend vers $+\infty$ (le terme $x$ l'emporte).

Analysons les propositions :
- la première est vraie, d'après le tableau de variations ;
- la deuxième est vraie : le minimum est atteint en $x = 2$ et vaut $g(2) = 3$ ;
- la troisième est vraie : c'est une conséquence immédiate du tableau de variations, $g$ ne descendant jamais en dessous de $3$ ;
- la quatrième est fausse : $g(1) = \dfrac{1 - 1 + 4}{1} = 4$, mais $g$ n'est pas majorée sur $\left]0\,;\,+\infty\right[$ puisqu'elle tend vers $+\infty$ en $0$ et en $+\infty$ ; $g(1) = 4$ n'est donc pas un maximum ;
- la cinquième est fausse : $g(x) \geqslant 3$ pour tout $x > 0$, avec égalité si et seulement si $x = 2$ ; l'équation $g(x) = 3$ admet une unique solution, $x = 2$.

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Minimum", "Tableau de variations"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_g$ au point d'abscisse $1$. Donner la valeur exacte de l'ordonnée à l'origine de $T$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 2,
          solution: r`La tangente $T$ au point d'abscisse $1$ a pour équation
$$y = g'(1)(x - 1) + g(1).$$
Calculons $g(1)$ et $g'(1)$ :
$$g(1) = \dfrac{1^2 - 1 + 4}{1} = 4, \qquad g'(1) = 1 - \dfrac{4}{1^2} = 1 - 4 = -3.$$
Ainsi,
$$T : y = -3(x - 1) + 4 = -3x + 3 + 4 = -3x + 7.$$
L'ordonnée à l'origine de $T$, c'est-à-dire la valeur de $y$ en $x = 0$, est donc
$$7.$$
Vérification : le point de contact est $(1\,;\,4)$ et $-3 \times 1 + 7 = 4$. La valeur demandée est $7$.`,
          skills: ["Tangente", "Fonction rationnelle", "Ordonnée à l'origine"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fonction impaire et symétrie",
      statement: r`Soit $h$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par
$$h(x) = x + \dfrac{4}{x}.$$
On note $\mathcal{C}_h$ sa courbe représentative dans un repère orthonormé du plan. On rappelle qu'une fonction $h$ définie sur un ensemble $D$ symétrique par rapport à $0$ est impaire si, pour tout $x \in D$, $h(-x) = -h(x)$ ; sa courbe représentative est alors symétrique par rapport à l'origine du repère.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Montrer que $h$ est impaire et interpréter graphiquement cette propriété. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x \neq 0$, $h(-x) = -h(x)$.`,
            r`L'origine $O$ du repère est un centre de symétrie de $\mathcal{C}_h$.`,
            r`Pour tout réel $x \neq 0$, $h(-x) = h(x)$.`,
            r`L'axe des ordonnées est un axe de symétrie de $\mathcal{C}_h$.`,
            r`$h(-2) = h(2)$.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 1.75,
          solution: r`L'ensemble de définition $D = \mathbb{R} \setminus \{0\}$ est symétrique par rapport à $0$ : si $x \neq 0$, alors $-x \neq 0$. Pour tout réel $x \neq 0$,
$$h(-x) = (-x) + \dfrac{4}{-x} = -x - \dfrac{4}{x} = -\left(x + \dfrac{4}{x}\right) = -h(x).$$
La fonction $h$ est donc impaire. Graphiquement, cela signifie que pour tout point $M(x\,;\,h(x))$ de $\mathcal{C}_h$, le point $M'(-x\,;\,-h(x))$ appartient aussi à $\mathcal{C}_h$ : $\mathcal{C}_h$ est symétrique par rapport à l'origine $O$ du repère. On peut donc réduire l'étude de $h$ à l'intervalle $\left]0\,;\,+\infty\right[$ et obtenir le reste de la courbe par symétrie centrale.

Analysons les propositions :
- la première est vraie : c'est la définition de l'imparité, vérifiée par le calcul ci-dessus ;
- la deuxième est vraie : c'est l'interprétation graphique de l'imparité ;
- la troisième est fausse : $h$ est impaire et non paire ; par exemple $h(-2) = -2 - 2 = -4$ et $h(2) = 2 + 2 = 4 \neq -4$ ;
- la quatrième est fausse : la symétrie par rapport à l'axe des ordonnées correspondrait à une fonction paire, ce qui n'est pas le cas ici (le point $(2\,;\,4)$ est sur $\mathcal{C}_h$ mais son symétrique $(-2\,;\,4)$ n'y est pas, puisque $h(-2) = -4$) ;
- la cinquième est fausse : $h(-2) = -4$ et $h(2) = 4$, ces valeurs sont opposées et non égales.

Les propositions vraies sont donc la première et la deuxième.`,
          skills: ["Fonctions impaires", "Symétrie centrale", "Ensemble de définition symétrique"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout réel $x > 0$, donner l'expression de $h'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-4/x^2", variable: "x" },
          points: 1.5,
          solution: r`Pour $x > 0$, la fonction $h$ est la somme de $x \mapsto x$ et de $x \mapsto \dfrac{4}{x}$, toutes deux dérivables sur $\left]0\,;\,+\infty\right[$. Donc $h$ est dérivable sur $\left]0\,;\,+\infty\right[$ et, pour tout $x > 0$,
$$h'(x) = 1 - \dfrac{4}{x^2}.$$
En réduisant au même dénominateur :
$$h'(x) = \dfrac{x^2 - 4}{x^2} = \dfrac{(x - 2)(x + 2)}{x^2}.$$
Par imparité de $h$, on obtient aussi $h'(x) = 1 - \dfrac{4}{x^2}$ pour tout $x < 0$ (la dérivée d'une fonction impaire est paire). L'expression demandée est
$$h'(x) = 1 - \dfrac{4}{x^2}.$$`,
          skills: ["Dérivée", "Fonction inverse", "Réduction au même dénominateur"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Étudier les variations de $h$ sur $\left]0\,;\,+\infty\right[$ et déterminer le minimum de $h$ sur cet intervalle.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Pour $x > 0$, on a $h'(x) = \dfrac{(x - 2)(x + 2)}{x^2}$. Le dénominateur $x^2$ est strictement positif et $x + 2 > 0$, donc $h'(x)$ a le signe de $x - 2$ :
- si $0 < x < 2$, alors $h'(x) < 0$ : $h$ est strictement décroissante sur $\left]0\,;\,2\right]$ ;
- si $x = 2$, $h'(2) = 0$ ;
- si $x > 2$, alors $h'(x) > 0$ : $h$ est strictement croissante sur $\left[2\,;\,+\infty\right[$.

De plus, $h(2) = 2 + \dfrac{4}{2} = 2 + 2 = 4$. Le tableau de variations sur $\left]0\,;\,+\infty\right[$ est :
$$\begin{array}{c|ccccc}
x & 0 & & 2 & & +\infty \\ \hline
h'(x) & & - & 0 & + & \\ \hline
h(x) & +\infty & \searrow & 4 & \nearrow & +\infty
\end{array}$$
Le minimum de $h$ sur $\left]0\,;\,+\infty\right[$ est donc atteint en $x = 2$ et vaut
$$h(2) = 4.$$
On peut vérifier que, pour tout $x > 0$,
$$h(x) - 4 = x + \dfrac{4}{x} - 4 = \dfrac{x^2 - 4x + 4}{x} = \dfrac{(x - 2)^2}{x} \geqslant 0,$$
ce qui redémontre que $4$ est bien le minimum.`,
          skills: ["Variations", "Minimum", "Signe de la dérivée", "Tableau de variations"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`En exploitant l'imparité de $h$, déterminer le maximum de $h$ sur $\left]-\infty\,;\,0\right[$ puis, pour tout réel $k$, le nombre de solutions de l'équation $h(x) = k$ dans $\mathbb{R} \setminus \{0\}$. Quelles propositions sont vraies ?`,
          options: [
            r`Si $k > 4$, l'équation $h(x) = k$ admet exactement deux solutions.`,
            r`Si $k = 4$, l'équation $h(x) = k$ admet une unique solution, $x = 2$.`,
            r`Si $-4 < k < 4$, l'équation $h(x) = k$ admet exactement deux solutions.`,
            r`Si $k < -4$, l'équation $h(x) = k$ admet exactement deux solutions.`,
            r`Si $k = -4$, l'équation $h(x) = k$ admet exactement deux solutions.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Soit $x < 0$. Posons $t = -x > 0$. Par imparité de $h$,
$$h(x) = h(-t) = -h(t).$$
Comme $h(t) \geqslant 4$ pour tout $t > 0$, on a $h(x) = -h(t) \leqslant -4$ pour tout $x < 0$. Le maximum de $h$ sur $\left]-\infty\,;\,0\right[$ est donc atteint lorsque $h(t)$ est minimal, c'est-à-dire pour $t = 2$, soit $x = -2$, et il vaut
$$h(-2) = -h(2) = -4.$$
Le tableau de variations complet sur $\mathbb{R} \setminus \{0\}$ s'obtient par symétrie centrale :
- sur $\left]-\infty\,;\,-2\right]$, $h$ est strictement croissante de $-\infty$ à $-4$ ;
- sur $\left[-2\,;\,0\right[$, $h$ est strictement décroissante de $-4$ à $-\infty$ ;
- sur $\left]0\,;\,2\right]$, $h$ est strictement décroissante de $+\infty$ à $4$ ;
- sur $\left[2\,;\,+\infty\right[$, $h$ est strictement croissante de $4$ à $+\infty$.

Discutons maintenant le nombre de solutions de $h(x) = k$ :
- si $k > 4$ : sur $\left]0\,;\,+\infty\right[$, $h$ décroît strictement de $+\infty$ à $4$ sur $\left]0\,;\,2\right]$ (une solution) puis croît strictement de $4$ à $+\infty$ sur $\left[2\,;\,+\infty\right[$ (une solution) ; sur $\left]-\infty\,;\,0\right[$, $h(x) \leqslant -4 < k$, donc aucune solution. Total : exactement deux solutions.
- si $k = 4$ : sur $\left]0\,;\,+\infty\right[$, l'unique solution est $x = 2$ (le minimum) ; sur $\left]-\infty\,;\,0\right[$, aucune solution car $h(x) \leqslant -4 < 4$. Total : une unique solution, $x = 2$.
- si $-4 < k < 4$ : pour $x > 0$, $h(x) \geqslant 4 > k$ ; pour $x < 0$, $h(x) \leqslant -4 < k$. Aucune solution.
- si $k < -4$ : par imparité, le nombre de solutions est le même que pour $-k > 4$, soit exactement deux solutions (dans $\left]-\infty\,;\,0\right[$).
- si $k = -4$ : l'unique solution est $x = -2$, par imparité.

Bilan des propositions :
- la première est vraie ;
- la deuxième est vraie ;
- la troisième est fausse : il n'y a aucune solution lorsque $-4 < k < 4$ ;
- la quatrième est vraie ;
- la cinquième est fausse : pour $k = -4$, il n'y a qu'une solution, $x = -2$.

Les propositions vraies sont donc la première, la deuxième et la quatrième.`,
          skills: ["Fonctions impaires", "Symétrie", "Nombre de solutions", "Discussion par cas"],
        },
      ],
    },
  ],
};

export default exam;
