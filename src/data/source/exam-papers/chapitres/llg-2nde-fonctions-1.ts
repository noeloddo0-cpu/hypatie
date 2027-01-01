import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions n°1.
 * Trois exercices : lecture d'une fonction polynôme et antécédents (6,5 pts) ;
 * fonctions de référence et sens de variation (6,5 pts) ; forme canonique,
 * taux de variation et minimum d'un trinôme (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-fonctions-1",
  levelId: "seconde",
  chapterId: "2nde-fonctions",
  title: "Devoir type LLG / Henry-IV — Fonctions (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : images, antécédents et ensemble de valeurs d'une fonction polynôme ; fonctions de référence, variations et extremums ; forme canonique et taux de variation. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Notion de fonction",
    "Fonctions de référence",
    "Variations",
    "Forme canonique",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Images, antécédents et ensemble de valeurs",
      statement: r`Soit $f$ la fonction définie sur l'intervalle $[-2\,;\,4]$ par
$$f(x) = x^2 - 2x - 3.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. Un **antécédent** de $y$ par $f$ est un réel $x$ de $[-2\,;\,4]$ tel que $f(x) = y$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'image de $-2$ par $f$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`L'image de $-2$ par $f$ est $f(-2)$. Remplaçons $x$ par $-2$ dans l'expression de $f$ :
$$f(-2) = (-2)^2 - 2 \times (-2) - 3 = 4 + 4 - 3 = 5.$$
L'image de $-2$ par $f$ est donc $5$. Le point $(-2\,;\,5)$ appartient à la courbe $\mathcal{C}_f$.`,
          skills: ["Image", "Calcul de valeurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quel est l'ensemble des antécédents de $0$ par $f$ ?`,
          options: [
            r`$\{-1\,;\,3\}$`,
            r`$\{1\,;\,-3\}$`,
            r`$\{3\}$`,
            r`$\{-1\,;\,0\,;\,3\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Cherchons les réels $x$ de $[-2\,;\,4]$ tels que $f(x) = 0$, c'est-à-dire :
$$x^2 - 2x - 3 = 0.$$
Remarquons que $1 + (-3) = -2$ et $1 \times (-3) = -3$ : la forme factorisée cherchée est donc $(x - 3)(x + 1)$. Vérifions en développant :
$$(x - 3)(x + 1) = x^2 + x - 3x - 3 = x^2 - 2x - 3.$$
L'équation équivaut donc à $(x - 3)(x + 1) = 0$, d'où $x = 3$ ou $x = -1$. Ces deux valeurs appartiennent bien à l'intervalle $[-2\,;\,4]$.

L'ensemble des antécédents de $0$ par $f$ est donc $\{-1\,;\,3\}$. La bonne réponse est la première proposition.`,
          skills: ["Antécédent", "Factorisation", "Équation produit nul"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes sur $f$, cocher celles qui sont vraies.`,
          options: [
            r`Tout réel de l'intervalle $[-4\,;\,5]$ admet au moins un antécédent par $f$ dans $[-2\,;\,4]$.`,
            r`Le réel $5$ admet un unique antécédent par $f$ dans $[-2\,;\,4]$.`,
            r`$f(0) = -3$.`,
            r`L'équation $f(x) = -5$ n'a aucune solution dans $[-2\,;\,4]$.`,
            r`Le réel $0$ possède un seul antécédent par $f$ dans $[-2\,;\,4]$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`Étudions chaque affirmation. Pour cela, on peut remarquer que
$$f(x) = x^2 - 2x - 3 = (x - 1)^2 - 4,$$
ce qui montre que $f(x) \geqslant -4$ pour tout réel $x$, avec égalité en $x = 1$. Ainsi $f$ décroît de $f(-2) = 5$ jusqu'à $-4$ sur $[-2\,;\,1]$, puis croît de $-4$ jusqu'à $f(4) = 16 - 8 - 3 = 5$ sur $[1\,;\,4]$.

- Affirmation 1 (vraie) : sur $[-2\,;\,1]$, $f$ prend toutes les valeurs de $[-4\,;\,5]$ (de $5$ à $-4$) ; sur $[1\,;\,4]$, elle reprend toutes les valeurs de $[-4\,;\,5]$. Tout réel compris entre $-4$ et $5$ admet donc au moins un antécédent dans $[-2\,;\,4]$.

- Affirmation 2 (fausse) : $f(-2) = 5$ et $f(4) = 5$, donc $5$ admet au moins deux antécédents, $-2$ et $4$. Ce sont les seuls, car $f(x) = 5$ équivaut à $(x-1)^2 = 9$, soit $x - 1 = 3$ ou $x - 1 = -3$, c'est-à-dire $x = 4$ ou $x = -2$.

- Affirmation 3 (vraie) : $f(0) = 0^2 - 2 \times 0 - 3 = -3$.

- Affirmation 4 (vraie) : pour tout réel $x$, $f(x) = (x-1)^2 - 4 \geqslant -4 > -5$. L'équation $f(x) = -5$ n'admet donc aucune solution dans $[-2\,;\,4]$ (ni même dans $\mathbb{R}$).

- Affirmation 5 (fausse) : d'après la question 2, $0$ possède deux antécédents dans $[-2\,;\,4]$, qui sont $-1$ et $3$.

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Antécédent", "Forme canonique", "Ensemble de valeurs"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Vérifier que pour tout réel $x$, $f(x) = (x - 1)^2 - 4$, puis en déduire la valeur du minimum de $f$ sur $[-2\,;\,4]$.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.75,
          solution: r`Développons l'expression $(x - 1)^2 - 4$ :
$$(x - 1)^2 - 4 = (x^2 - 2x + 1) - 4 = x^2 - 2x - 3 = f(x).$$
L'égalité est donc vraie pour tout réel $x$.

Pour tout réel $x$, le carré $(x - 1)^2$ est positif ou nul, donc :
$$f(x) = (x - 1)^2 - 4 \geqslant -4.$$
De plus, $f(1) = (1 - 1)^2 - 4 = -4$. Ainsi, $f(x) \geqslant -4$ pour tout $x \in [-2\,;\,4]$ et l'égalité est atteinte pour $x = 1 \in [-2\,;\,4]$.

Le minimum de $f$ sur $[-2\,;\,4]$ vaut donc $-4$, et il est atteint en $x = 1$.`,
          skills: ["Forme canonique", "Minimum", "Extremum"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Fonctions de référence et sens de variation",
      statement: r`Cet exercice porte sur les fonctions de référence (affine, carré, inverse, racine carrée, valeur absolue) et sur la démonstration du sens de variation.

On rappelle que si $f$ est une fonction définie sur un intervalle $I$ et si $a$ et $b$ sont deux réels distincts de $I$, le **taux de variation** de $f$ entre $a$ et $b$ est
$$\tau_f(a\,;\,b) = \frac{f(b) - f(a)}{b - a}.$$
Une fonction est strictement croissante sur $I$ si et seulement si tous ses taux de variation entre deux points distincts de $I$ sont strictement positifs.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`La fonction affine $f$ définie sur $\mathbb{R}$ par $f(x) = -2x + 5$ est :`,
          options: [
            r`strictement croissante sur $\mathbb{R}$`,
            r`strictement décroissante sur $\mathbb{R}$`,
            r`constante sur $\mathbb{R}$`,
            r`décroissante sur $[0\,;\,+\infty[$ et croissante sur $]-\infty\,;\,0]$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Soit $f(x) = -2x + 5$. Pour tous réels $a$ et $b$ distincts,
$$f(b) - f(a) = (-2b + 5) - (-2a + 5) = -2(b - a),$$
donc le taux de variation vaut :
$$\tau_f(a\,;\,b) = \frac{f(b) - f(a)}{b - a} = \frac{-2(b-a)}{b-a} = -2 < 0.$$
Tous les taux de variation sont strictement négatifs : $f$ est strictement décroissante sur $\mathbb{R}$.

Plus généralement, une fonction affine $x \mapsto ax + b$ est strictement croissante si $a > 0$ et strictement décroissante si $a < 0$. Ici $a = -2 < 0$, donc $f$ est strictement décroissante sur $\mathbb{R}$. La bonne réponse est la deuxième proposition.`,
          skills: ["Fonction affine", "Sens de variation", "Taux de variation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x) = 3 - 2x^2$. Quelle est la valeur du maximum de $g$ sur $\mathbb{R}$ ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout réel $x$, on a $x^2 \geqslant 0$. En multipliant par $-2 < 0$, l'inégalité change de sens :
$$-2x^2 \leqslant 0.$$
En ajoutant $3$ :
$$g(x) = 3 - 2x^2 \leqslant 3.$$
De plus, $g(0) = 3 - 2 \times 0^2 = 3$. Ainsi, $g(x) \leqslant 3$ pour tout réel $x$, avec égalité en $x = 0$.

Le maximum de $g$ sur $\mathbb{R}$ vaut donc $3$, et il est atteint en $x = 0$.`,
          skills: ["Fonction carré", "Maximum", "Majoration"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Soit $h$ la fonction définie sur $]0\,;\,+\infty[$ par $h(x) = x + \dfrac{4}{x}$. Laquelle des affirmations suivantes est vraie ?`,
          options: [
            r`$h$ est strictement décroissante sur $]0\,;\,+\infty[$`,
            r`$h$ est strictement croissante sur $]0\,;\,+\infty[$`,
            r`$h$ est strictement décroissante sur $]0\,;\,2]$ et strictement croissante sur $[2\,;\,+\infty[$, et son minimum vaut $4$`,
            r`$h$ est strictement croissante sur $]0\,;\,2]$ et strictement décroissante sur $[2\,;\,+\infty[$, et son maximum vaut $4$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Calculons le taux de variation de $h$ entre deux réels $a$ et $b$ tels que $0 < a < b$. On a :
$$h(b) - h(a) = (b - a) + \left(\frac{4}{b} - \frac{4}{a}\right) = (b - a) + \frac{4a - 4b}{ab} = (b - a)\left(1 - \frac{4}{ab}\right).$$
En divisant par $b - a > 0$ :
$$\tau_h(a\,;\,b) = 1 - \frac{4}{ab} = \frac{ab - 4}{ab}.$$
Comme $ab > 0$, le signe du taux de variation est celui de $ab - 4$.

- Si $0 < a < b \leqslant 2$, alors $a < 2$ et $b \leqslant 2$, donc $ab < 4$ (car $ab \leqslant 2a < 4$). Ainsi $ab - 4 < 0$ et $\tau_h(a\,;\,b) < 0$ : $h$ est strictement décroissante sur $]0\,;\,2]$.
- Si $2 \leqslant a < b$, alors $a \geqslant 2 > 0$ et $b > a \geqslant 2$, donc $b > 2$. En multipliant ces inégalités entre nombres strictement positifs, on obtient $ab > 2 \times 2 = 4$. Ainsi $ab - 4 > 0$ et $\tau_h(a\,;\,b) > 0$ : $h$ est strictement croissante sur $[2\,;\,+\infty[$.

La fonction $h$ est donc décroissante sur $]0\,;\,2]$, croissante sur $[2\,;\,+\infty[$, et son minimum est atteint en $x = 2$ :
$$h(2) = 2 + \frac{4}{2} = 4.$$
Vérifions sur un exemple : $h(1) = 5$, $h(2) = 4$, $h(4) = 5$. La bonne réponse est la troisième proposition.`,
          skills: ["Fonction inverse", "Taux de variation", "Variations", "Minimum"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x - 1| = 3$. Quelle est la plus grande solution ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`La valeur absolue $|x - 1|$ représente la distance entre $x$ et $1$ sur la droite réelle. L'équation $|x - 1| = 3$ signifie donc que $x$ est à distance $3$ de $1$, ce qui donne deux possibilités :
$$x - 1 = 3 \qquad\text{ou}\qquad x - 1 = -3,$$
c'est-à-dire
$$x = 4 \qquad\text{ou}\qquad x = -2.$$
L'ensemble des solutions est donc $S = \{-2\,;\,4\}$. La plus grande solution est $4$.

Vérification : $|4 - 1| = |3| = 3$ et $|-2 - 1| = |-3| = 3$.`,
          skills: ["Valeur absolue", "Équation", "Distance"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude d'un trinôme du second degré",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = x^2 - 4x + 1.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. Dans ce chapitre, on étudie les variations d'une fonction à l'aide du signe de $f(b) - f(a)$ ou du taux de variation, sans utiliser la notion de dérivée.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que pour tout réel $x$, $f(x) = (x - 2)^2 - 3$. En déduire le minimum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 2.5,
          solution: r`Développons l'expression proposée :
$$(x - 2)^2 - 3 = (x^2 - 4x + 4) - 3 = x^2 - 4x + 1 = f(x).$$
L'égalité $f(x) = (x - 2)^2 - 3$ est donc vraie pour tout réel $x$.

Pour tout réel $x$, le carré $(x - 2)^2$ est positif ou nul, donc :
$$f(x) = (x - 2)^2 - 3 \geqslant -3.$$
De plus, $f(2) = (2 - 2)^2 - 3 = -3$. Ainsi, $f(x) \geqslant -3$ pour tout réel $x$, avec égalité si et seulement si $x = 2$.

Le minimum de $f$ sur $\mathbb{R}$ vaut donc $-3$, atteint en $x = 2$.`,
          skills: ["Forme canonique", "Minimum", "Complétion du carré"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer le taux de variation de $f$ entre $1$ et $3$, c'est-à-dire $\dfrac{f(3) - f(1)}{3 - 1}$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons d'abord $f(1)$ et $f(3)$ :
$$f(1) = 1^2 - 4 \times 1 + 1 = 1 - 4 + 1 = -2,$$
$$f(3) = 3^2 - 4 \times 3 + 1 = 9 - 12 + 1 = -2.$$
On en déduit :
$$\tau_f(1\,;\,3) = \frac{f(3) - f(1)}{3 - 1} = \frac{-2 - (-2)}{2} = \frac{0}{2} = 0.$$
Le taux de variation de $f$ entre $1$ et $3$ est donc égal à $0$. Ce résultat traduit la symétrie de la parabole : les points d'abscisses $1$ et $3$ ont la même ordonnée $-2$, car $1$ et $3$ sont symétriques par rapport à $2$ (en effet $\frac{1+3}{2} = 2$).`,
          skills: ["Taux de variation", "Calcul de valeurs", "Symétrie"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les cinq affirmations suivantes sur $f$, cocher celles qui sont vraies.`,
          options: [
            r`Pour tous réels $a < b \leqslant 2$, on a $f(b) - f(a) = (b - a)(a + b - 4)$.`,
            r`La fonction $f$ est croissante sur l'intervalle $[-2\,;\,2]$.`,
            r`Le taux de variation de $f$ entre $0$ et $2$ est égal à $-2$.`,
            r`L'équation $f(x) = 0$ admet exactement deux solutions réelles.`,
            r`Le minimum de $f$ est atteint en $x = -3$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 3,
          solution: r`Étudions chaque affirmation.

- Affirmation 1 (vraie) : pour tous réels $a$ et $b$,
$$f(b) - f(a) = (b^2 - 4b + 1) - (a^2 - 4a + 1) = (b^2 - a^2) - 4(b - a) = (b - a)(a + b - 4).$$
En particulier, si $a < b \leqslant 2$, alors $b - a > 0$ et $a + b < 4$ (car $a < b \leqslant 2$ entraîne $a + b < 2 + 2 = 4$), donc $f(b) - f(a) < 0$.

- Affirmation 2 (fausse) : d'après le calcul précédent, pour $a < b \leqslant 2$, on a $f(b) - f(a) < 0$, donc $f(b) < f(a)$ : $f$ est strictement **décroissante** sur $]-\infty\,;\,2]$, et en particulier sur $[-2\,;\,2]$. Par exemple $f(-2) = 13 > f(0) = 1 > f(2) = -3$.

- Affirmation 3 (vraie) : $f(0) = 1$ et $f(2) = -3$, donc
$$\tau_f(0\,;\,2) = \frac{f(2) - f(0)}{2 - 0} = \frac{-3 - 1}{2} = -2.$$

- Affirmation 4 (vraie) : $f(x) = 0$ équivaut à $(x - 2)^2 - 3 = 0$, soit $(x - 2)^2 = 3$, c'est-à-dire $x - 2 = \sqrt{3}$ ou $x - 2 = -\sqrt{3}$. Les solutions sont $2 + \sqrt{3}$ et $2 - \sqrt{3}$ : il y en a exactement deux.

- Affirmation 5 (fausse) : d'après la question 9, le minimum de $f$ vaut $-3$ et il est atteint en $x = 2$. L'affirmation confond l'abscisse ($2$) et l'ordonnée ($-3$).

Les affirmations vraies sont donc les affirmations 1, 3 et 4.`,
          skills: ["Variations", "Taux de variation", "Équation", "Extremum"],
        },
      ],
    },
  ],
};

export default exam;
