import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles n°1.
 * Trois exercices : formes canonique, factorisée et développée d'un trinôme
 * (7 pts) ; signe, factorisation et extremum d'un trinôme à coefficient
 * dominant négatif (6 pts) ; optimisation d'un enclos le long d'un mur
 * (7 pts). Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-second-degre-1",
  levelId: "premiere",
  chapterId: "1re-second-degre",
  title: "Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : formes canonique, factorisée et développée d'un trinôme, signe et extremum d'un trinôme, optimisation de l'aire d'un enclos adossé à un mur. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Forme canonique",
    "Signe d'un trinôme",
    "Optimisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Trois formes d'un même trinôme
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Trois formes d'un même trinôme",
      statement: r`On considère la fonction polynôme du second degré $f$ définie sur $\mathbb{R}$ par
$$f(x) = 2x^2 - 8x + 6.$$
On note $\mathcal{P}$ la parabole représentative de $f$ dans un repère orthonormé du plan. L'objectif de l'exercice est de passer d'une forme de $f(x)$ à une autre, selon la question posée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout réel $x$, $f(x) = 2(x - 2)^2 - 2$. Donner l'expression de $f(x)$ sous forme canonique en fonction de $x$.`,
          answer: { type: "expression", expected: "2*(x-2)^2-2", variable: "x" },
          points: 1.5,
          solution: r`On part de l'expression développée et l'on met $2$ en facteur dans les termes contenant $x$ :
$$f(x) = 2x^2 - 8x + 6 = 2\left(x^2 - 4x\right) + 6.$$
On reconnaît le début d'une identité remarquable : $x^2 - 4x = (x - 2)^2 - 4$. Donc
$$f(x) = 2\left((x - 2)^2 - 4\right) + 6 = 2(x - 2)^2 - 8 + 6 = 2(x - 2)^2 - 2.$$
On peut aussi appliquer la formule générale $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$ avec $a = 2$, $b = -8$, $c = 6$ : $\alpha = \dfrac{8}{4} = 2$ et $\beta = f(2) = 2 \times 4 - 16 + 6 = -2$.
La forme canonique demandée est donc
$$f(x) = 2(x - 2)^2 - 2,$$
soit $2*(x-2)^2-2$.`,
          skills: ["Forme canonique", "Second degré", "Identités remarquables"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $f(x) = 0$. Donner la plus grande des solutions.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons le discriminant du trinôme $2x^2 - 8x + 6$ : $a = 2$, $b = -8$, $c = 6$, donc
$$\Delta = b^2 - 4ac = (-8)^2 - 4 \times 2 \times 6 = 64 - 48 = 16 = 4^2 > 0.$$
L'équation $f(x) = 0$ admet donc deux solutions réelles distinctes :
$$x_1 = \dfrac{-b - \sqrt{\Delta}}{2a} = \dfrac{8 - 4}{4} = \dfrac{4}{4} = 1, \qquad x_2 = \dfrac{-b + \sqrt{\Delta}}{2a} = \dfrac{8 + 4}{4} = \dfrac{12}{4} = 3.$$
L'ensemble des solutions est donc $\{1\,;\,3\}$, et la plus grande solution vaut $3$.
On peut vérifier avec la forme canonique :
$$f(x) = 0 \iff 2(x - 2)^2 - 2 = 0 \iff (x - 2)^2 = 1 \iff x - 2 = 1 \ \text{ou}\ x - 2 = -1 \iff x = 3 \ \text{ou}\ x = 1.$$
La plus grande solution est bien $3$.`,
          skills: ["Équation du second degré", "Discriminant", "Forme canonique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est l'ensemble des réels $x$ tels que $f(x) \leqslant 0$ ?`,
          options: [
            r`$[1\,;\,3]$`,
            r`$]-\infty\,;\,1] \cup [3\,;\,+\infty[$`,
            r`$]1\,;\,3[$`,
            r`$[-3\,;\,-1]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`D'après la question 2, le trinôme $f(x) = 2x^2 - 8x + 6$ admet deux racines $1$ et $3$, et l'on peut donc le factoriser :
$$f(x) = a(x - x_1)(x - x_2) = 2(x - 1)(x - 3).$$
Le coefficient dominant $a = 2$ est strictement positif : la parabole $\mathcal{P}$ est tournée vers le haut, et le trinôme est du signe de $a$ à l'extérieur des racines et du signe opposé entre les racines. Dressons le tableau de signes :
$$\begin{array}{c|ccccc}
x & -\infty & & 1 & & 3 & & +\infty \\ \hline
f(x) & & + & 0 & - & 0 & +
\end{array}$$
Ainsi, $f(x) \leqslant 0$ si et seulement si $x \in [1\,;\,3]$. La bonne réponse est la première proposition.
Vérification : $f(2) = 2 \times 4 - 16 + 6 = -2 \leqslant 0$, alors que $f(0) = 6 > 0$ et $f(4) = 32 - 32 + 6 = 6 > 0$.`,
          skills: ["Signe d'un trinôme", "Factorisation", "Inéquation du second degré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $f(x) = 6$. Donner la somme des solutions.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`L'équation $f(x) = 6$ s'écrit
$$2x^2 - 8x + 6 = 6 \iff 2x^2 - 8x = 0 \iff 2x(x - 4) = 0.$$
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul, donc
$$2x = 0 \quad \text{ou} \quad x - 4 = 0,$$
c'est-à-dire $x = 0$ ou $x = 4$. L'ensemble des solutions est $\{0\,;\,4\}$.
La somme des solutions vaut donc
$$0 + 4 = 4.$$
Vérification : $f(0) = 6$ et $f(4) = 2 \times 16 - 32 + 6 = 6$. On pouvait aussi utiliser la forme canonique : $2(x - 2)^2 - 2 = 6 \iff (x - 2)^2 = 4 \iff x - 2 = \pm 2 \iff x = 0$ ou $x = 4$.
La somme demandée est $4$.`,
          skills: ["Équation du second degré", "Factorisation", "Forme canonique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Signe, factorisation et extremum
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Signe, factorisation et extremum",
      statement: r`Soit $g$ la fonction polynôme du second degré définie sur $\mathbb{R}$ par
$$g(x) = -x^2 + 4x + 5.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé du plan. On étudie successivement une factorisation de $g(x)$, le signe de $g(x)$, puis son maximum.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Vérifier que $-1$ et $5$ sont racines de $g$, puis montrer que, pour tout réel $x$, $g(x) = -(x + 1)(x - 5)$. Donner l'expression factorisée de $g(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-(x+1)*(x-5)", variable: "x" },
          points: 1.5,
          solution: r`Calculons $g(-1)$ et $g(5)$ :
$$g(-1) = -(-1)^2 + 4 \times (-1) + 5 = -1 - 4 + 5 = 0,$$
$$g(5) = -5^2 + 4 \times 5 + 5 = -25 + 20 + 5 = 0.$$
Donc $-1$ et $5$ sont bien deux racines de $g$. Le trinôme $g(x) = -x^2 + 4x + 5$ admet deux racines distinctes $-1$ et $5$ et pour coefficient dominant $a = -1$, donc il se factorise sous la forme
$$g(x) = a(x - x_1)(x - x_2) = -1 \times (x - (-1))(x - 5) = -(x + 1)(x - 5).$$
Vérification par développement :
$$-(x + 1)(x - 5) = -(x^2 - 5x + x - 5) = -(x^2 - 4x - 5) = -x^2 + 4x + 5 = g(x).$$
L'expression factorisée demandée est donc $-(x+1)*(x-5)$.`,
          skills: ["Factorisation", "Racines", "Second degré"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Quel est l'ensemble des réels $x$ tels que $g(x) < 0$ ?`,
          options: [
            r`$]-\infty\,;\,-1[ \cup ]5\,;\,+\infty[$`,
            r`$]-1\,;\,5[$`,
            r`$[-1\,;\,5]$`,
            r`$]-\infty\,;\,-1] \cup [5\,;\,+\infty[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question précédente, $g(x) = -(x + 1)(x - 5)$. Les racines sont $-1$ et $5$, et le coefficient dominant est $a = -1 < 0$ : la parabole $\mathcal{C}_g$ est tournée vers le bas, donc $g(x)$ est négatif à l'extérieur des racines et positif entre les racines. Le tableau de signes est :
$$\begin{array}{c|ccccc}
x & -\infty & & -1 & & 5 & & +\infty \\ \hline
g(x) & & - & 0 & + & 0 & -
\end{array}$$
Ainsi, $g(x) < 0$ si et seulement si $x \in ]-\infty\,;\,-1[ \cup ]5\,;\,+\infty[$. La bonne réponse est la première proposition.
Vérification : $g(0) = 5 > 0$ (entre les racines) et $g(6) = -36 + 24 + 5 = -7 < 0$ (à droite de la plus grande racine).`,
          skills: ["Signe d'un trinôme", "Inéquation du second degré", "Tableau de signes"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Déterminer le maximum de la fonction $g$ sur $\mathbb{R}$. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Mettons $g(x)$ sous forme canonique. On a $g(x) = -x^2 + 4x + 5$ avec $a = -1$, $b = 4$ et $c = 5$. L'abscisse du sommet de la parabole $\mathcal{C}_g$ est
$$\alpha = -\dfrac{b}{2a} = -\dfrac{4}{2 \times (-1)} = -\dfrac{4}{-2} = 2.$$
L'ordonnée du sommet est
$$\beta = g(2) = -2^2 + 4 \times 2 + 5 = -4 + 8 + 5 = 9.$$
Ainsi, la forme canonique de $g$ est
$$g(x) = -(x - 2)^2 + 9.$$
On vérifie : $-(x - 2)^2 + 9 = -(x^2 - 4x + 4) + 9 = -x^2 + 4x - 4 + 9 = -x^2 + 4x + 5 = g(x)$.
Pour tout réel $x$, $(x - 2)^2 \geqslant 0$, donc $-(x - 2)^2 \leqslant 0$ et $g(x) \leqslant 9$, avec égalité si et seulement si $x = 2$. Le maximum de $g$ sur $\mathbb{R}$ vaut donc $9$, atteint en $x = 2$.`,
          skills: ["Forme canonique", "Sommet", "Maximum", "Second degré"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $g(x) \geqslant 5$. Combien d'entiers relatifs $x$ sont solutions de cette inéquation ?`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`L'inéquation $g(x) \geqslant 5$ s'écrit
$$-x^2 + 4x + 5 \geqslant 5 \iff -x^2 + 4x \geqslant 0 \iff x(4 - x) \geqslant 0.$$
Le produit $x(4 - x)$ admet deux racines $0$ et $4$, et son coefficient dominant est $-1 < 0$. Il est donc positif entre ses racines :
$$x(4 - x) \geqslant 0 \iff x \in [0\,;\,4].$$
On vérifie avec la forme canonique : $-(x - 2)^2 + 9 \geqslant 5 \iff (x - 2)^2 \leqslant 4 \iff -2 \leqslant x - 2 \leqslant 2 \iff 0 \leqslant x \leqslant 4$.
Les entiers relatifs solutions sont donc $0$, $1$, $2$, $3$ et $4$, soit $5$ entiers. La valeur demandée est $5$.`,
          skills: ["Inéquation du second degré", "Signe d'un trinôme", "Dénombrement"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — L'enclos le long du mur
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — L'enclos le long du mur",
      statement: r`Un éleveur souhaite construire un enclos rectangulaire adossé à un mur droit. Il dispose de $40$ mètres de grillage pour clôturer les trois autres côtés. On note $x$ la longueur (en mètres) des deux côtés perpendiculaires au mur, et $l$ la longueur du côté parallèle au mur. L'enclos doit avoir une aire strictement positive, donc $x > 0$ et $l > 0$. On note $\mathcal{A}(x)$ l'aire de l'enclos, en mètres carrés.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Exprimer $l$ en fonction de $x$, préciser l'intervalle auquel appartient $x$, et montrer que $\mathcal{A}(x) = -2x^2 + 40x$. Donner l'expression de $\mathcal{A}(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-2*x^2+40*x", variable: "x" },
          points: 2.5,
          solution: r`Le grillage est utilisé pour les deux côtés perpendiculaires au mur (longueurs $x$ et $x$) et pour le côté parallèle au mur (longueur $l$). La longueur totale de grillage vaut donc
$$2x + l = 40, \qquad \text{d'où} \qquad l = 40 - 2x.$$
La longueur $l$ doit être strictement positive :
$$40 - 2x > 0 \iff 2x < 40 \iff x < 20.$$
Comme de plus $x > 0$, on a $x \in ]0\,;\,20[$.
L'aire de l'enclos rectangulaire est le produit de ses deux dimensions :
$$\mathcal{A}(x) = x \times l = x(40 - 2x) = 40x - 2x^2 = -2x^2 + 40x.$$
L'expression demandée est donc $-2x^2 + 40x$.
Vérification : pour $x = 5$, on a $l = 30$ et $\mathcal{A}(5) = 5 \times 30 = 150$, ce qui coïncide avec $-2 \times 25 + 40 \times 5 = -50 + 200 = 150$.`,
          skills: ["Modélisation", "Second degré", "Aire d'un rectangle"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Montrer que, pour tout réel $x$, $\mathcal{A}(x) = 200 - 2(x - 10)^2$. En déduire l'aire maximale de l'enclos, en mètres carrés, et la valeur de $x$ pour laquelle elle est atteinte. Donner la valeur de l'aire maximale.`,
          answer: { type: "numeric", value: 200, tolerance: 0 },
          points: 2,
          solution: r`Mettons $\mathcal{A}(x) = -2x^2 + 40x$ sous forme canonique. On commence par factoriser par $-2$ :
$$\mathcal{A}(x) = -2(x^2 - 20x).$$
Or $x^2 - 20x = (x - 10)^2 - 100$, donc
$$\mathcal{A}(x) = -2\left((x - 10)^2 - 100\right) = -2(x - 10)^2 + 200 = 200 - 2(x - 10)^2.$$
Pour tout réel $x$, $(x - 10)^2 \geqslant 0$, donc $-2(x - 10)^2 \leqslant 0$ et
$$\mathcal{A}(x) \leqslant 200,$$
avec égalité si et seulement si $x - 10 = 0$, c'est-à-dire $x = 10$. Cette valeur appartient bien à l'intervalle $]0\,;\,20[$ (alors $l = 40 - 20 = 20 > 0$).
L'aire maximale de l'enclos est donc $200$ m$^2$, atteinte pour $x = 10$ m (l'enclos est alors un carré de côté $20$ m sur le côté parallèle au mur et $10$ m sur les deux autres côtés).
La valeur demandée est $200$.`,
          skills: ["Forme canonique", "Maximum", "Optimisation", "Modélisation"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Pour quelles valeurs de $x$ l'aire de l'enclos vaut-elle exactement $150$ m$^2$ ?`,
          options: [
            r`$x = 5$ ou $x = 15$`,
            r`$x = 10$ seulement`,
            r`$x = 6$ ou $x = 14$`,
            r`Aucune valeur de $x$ ne convient`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`L'aire vaut $150$ m$^2$ si et seulement si
$$-2x^2 + 40x = 150.$$
En divisant par $-2$ et en regroupant tous les termes,
$$x^2 - 20x + 75 = 0.$$
Calculons le discriminant :
$$\Delta = (-20)^2 - 4 \times 1 \times 75 = 400 - 300 = 100 = 10^2 > 0.$$
L'équation admet donc deux solutions réelles distinctes :
$$x_1 = \dfrac{20 - 10}{2} = \dfrac{10}{2} = 5, \qquad x_2 = \dfrac{20 + 10}{2} = \dfrac{30}{2} = 15.$$
Les deux valeurs appartiennent à $]0\,;\,20[$, donc conviennent. Vérifions :
- pour $x = 5$ : $l = 30$ et $\mathcal{A}(5) = 5 \times 30 = 150$ ;
- pour $x = 15$ : $l = 10$ et $\mathcal{A}(15) = 15 \times 10 = 150$.
On pouvait aussi utiliser la forme canonique :
$$200 - 2(x - 10)^2 = 150 \iff (x - 10)^2 = 25 \iff x - 10 = \pm 5 \iff x = 5 \ \text{ou}\ x = 15.$$
La bonne réponse est donc « $x = 5$ ou $x = 15$ ».`,
          skills: ["Équation du second degré", "Discriminant", "Forme canonique", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
