import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul littéral et équations n°2.
 * Trois exercices : développement, factorisation et simplification (6,5 pts) ;
 * équations et inéquations (6,5 pts) ; problème d'optimisation d'une aire (7 pts).
 * Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-calcul-2",
  levelId: "seconde",
  chapterId: "2nde-calcul",
  title: "Devoir type LLG / Henry-IV — Calcul littéral et équations (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : développement, factorisation et simplification de fractions algébriques, équations et inéquations avec valeur absolue, problème d'optimisation d'une aire de périmètre fixé. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Développement",
    "Factorisation",
    "Équations",
    "Inéquations",
    "Valeur absolue",
    "Problème",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Développement, factorisation et simplification",
      statement: r`Dans cet exercice, $x$ désigne un réel. On rappelle les identités remarquables :
$$(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad (a - b)(a + b) = a^2 - b^2,$$
et la règle de simplification d'une fraction : pour $a \neq 0$ et $c \neq 0$, $\dfrac{ab}{ac} = \dfrac{b}{c}$. Une fraction algébrique n'est définie que pour les valeurs de $x$ qui n'annulent pas son dénominateur.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Développer et réduire l'expression $A(x) = (2x - 3)(x + 5) - (x - 4)^2$.`,
          answer: { type: "expression", expected: "x^2+15*x-31", variable: "x" },
          points: 1.5,
          solution: r`Développons les deux termes séparément. Par double distributivité :
$$(2x - 3)(x + 5) = 2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15.$$
Avec l'identité $(a - b)^2 = a^2 - 2ab + b^2$ :
$$(x - 4)^2 = x^2 - 8x + 16.$$
On retranche cette seconde expression de la première en changeant le signe de chaque terme :
$$A(x) = 2x^2 + 7x - 15 - x^2 + 8x - 16 = x^2 + 15x - 31.$$
Contrôle pour $x = 0$ : $A(0) = (-3)(5) - 16 = -15 - 16 = -31$, ce qui correspond à $-31$. Pour $x = 1$ : $A(1) = (-1)(6) - 9 = -15$ et $1 + 15 - 31 = -15$.`,
          skills: ["Développement", "Identités remarquables", "Réduction"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Factoriser l'expression $B(x) = 4x^2 - 25 + (2x - 5)(x + 3)$.`,
          answer: { type: "expression", expected: "(2*x-5)*(3*x+8)", variable: "x" },
          points: 1.75,
          solution: r`On reconnaît dans $4x^2 - 25$ une différence de deux carrés : $4x^2 = (2x)^2$ et $25 = 5^2$, donc
$$4x^2 - 25 = (2x - 5)(2x + 5).$$
L'expression $B(x)$ devient
$$B(x) = (2x - 5)(2x + 5) + (2x - 5)(x + 3).$$
Le facteur commun $(2x - 5)$ apparaît : en le mettant en factorisation,
$$B(x) = (2x - 5)\left[(2x + 5) + (x + 3)\right] = (2x - 5)(3x + 8).$$
Contrôle pour $x = 0$ : $B(0) = -25 + (-5)(3) = -40$ et $(-5)(8) = -40$. Pour $x = 2$ : $B(2) = 16 - 25 + (-1)(5) = -14$ et $(-1)(14) = -14$.`,
          skills: ["Factorisation", "Facteur commun", "Différence de deux carrés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x$ distinct de $-1$ et de $1$, simplifier l'expression $C(x) = \dfrac{x^2 - 2x + 1}{x^2 - 1}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "(x-1)/(x+1)", variable: "x" },
          points: 1.75,
          solution: r`Factorisons le numérateur et le dénominateur. Le numérateur est un carré parfait :
$$x^2 - 2x + 1 = (x - 1)^2.$$
Le dénominateur est une différence de deux carrés :
$$x^2 - 1 = (x - 1)(x + 1).$$
Ainsi, pour $x$ distinct de $1$ et de $-1$ (ce qui rend les deux dénominateurs $x - 1$ et $x + 1$ non nuls) :
$$C(x) = \dfrac{(x - 1)^2}{(x - 1)(x + 1)} = \dfrac{x - 1}{x + 1}.$$
On simplifie par le facteur commun $x - 1$, qui est non nul d'après les conditions. Contrôle pour $x = 2$ : $C(2) = \dfrac{4 - 4 + 1}{4 - 1} = \dfrac{1}{3}$ et $\dfrac{2 - 1}{2 + 1} = \dfrac{1}{3}$.`,
          skills: ["Fractions algébriques", "Factorisation", "Identités remarquables"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`L'équation $x^2 = 5$ admet dans $\mathbb{R}$ :`,
          options: [
            r`une seule solution : $\sqrt{5}$`,
            r`exactement deux solutions : $-\sqrt{5}$ et $\sqrt{5}$`,
            r`exactement deux solutions : $-5$ et $5$`,
            r`aucune solution`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Soit $x$ un réel. On a $x^2 = 5$ si et seulement si $x = \sqrt{5}$ ou $x = -\sqrt{5}$ : en effet, ces deux nombres ont pour carré $5$, et ce sont les seuls puisque l'équation $x^2 = a$ avec $a > 0$ admet exactement les deux solutions $\sqrt{a}$ et $-\sqrt{a}$.

La bonne réponse est donc « exactement deux solutions : $-\sqrt{5}$ et $\sqrt{5}$ ».

Vérifions les autres propositions : $\sqrt{5}$ n'est pas la seule solution car $(-\sqrt{5})^2 = (\sqrt{5})^2 = 5$ ; $-5$ et $5$ ont pour carrés $25$, pas $5$ ; enfin $\sqrt{5}$ existe bien puisque $5 > 0$, donc il y a des solutions.`,
          skills: ["Équation carrée", "x² = a", "Racines carrées"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations et inéquations",
      statement: r`Dans cet exercice, on résout une équation du premier degré, une équation quotient, une inéquation quotient et une inéquation avec valeur absolue. On rappelle que $|u| < r$ équivaut, pour $r > 0$, à $-r < u < r$. Les ensembles de solutions seront donnés sous forme d'intervalles.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{2x - 1}{3} - \dfrac{x + 2}{4} = x - 1$, puis donner sa solution.`,
          answer: { type: "numeric", value: 2 / 7 },
          points: 1.5,
          solution: r`Multiplions les deux membres par $12$, qui est un multiple commun de $3$ et de $4$ :
$$4(2x - 1) - 3(x + 2) = 12(x - 1).$$
Développons :
$$8x - 4 - 3x - 6 = 12x - 12, \qquad \text{soit} \qquad 5x - 10 = 12x - 12.$$
En regroupant les termes en $x$ dans le membre de gauche et les constantes dans le membre de droite :
$$5x - 12x = -12 + 10, \qquad \text{soit} \qquad -7x = -2.$$
On divise par $-7 \neq 0$ :
$$x = \dfrac{2}{7}.$$
Vérification : pour $x = \dfrac{2}{7}$, $\dfrac{2x - 1}{3} = \dfrac{4/7 - 1}{3} = -\dfrac{1}{7}$, $\dfrac{x + 2}{4} = \dfrac{2/7 + 2}{4} = \dfrac{4}{7}$, donc le membre de gauche vaut $-\dfrac{5}{7}$, et le membre de droite vaut $\dfrac{2}{7} - 1 = -\dfrac{5}{7}$. La solution est bien $x = \dfrac{2}{7}$.`,
          skills: ["Équation du premier degré", "Fractions", "Réduction au même dénominateur"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x^2 - 4x - 5}{x - 5} = 0$, puis donner sa solution.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par la valeur interdite : le quotient n'est défini que si $x - 5 \neq 0$, c'est-à-dire $x \neq 5$. Sous cette condition, le quotient est nul si et seulement si son numérateur est nul :
$$x^2 - 4x - 5 = 0.$$
Vérifions que $x = 5$ est une racine évidente : $25 - 20 - 5 = 0$. On factorise donc
$$x^2 - 4x - 5 = (x - 5)(x + 1).$$
En effet, $(x - 5)(x + 1) = x^2 + x - 5x - 5 = x^2 - 4x - 5$. L'équation produit nul donne $x = 5$ ou $x = -1$. Or $x = 5$ est la valeur interdite : il est exclu. La seule solution est donc $x = -1$.

L'ensemble des solutions est $S = \{-1\}$. Vérification : pour $x = -1$, le numérateur vaut $1 + 4 - 5 = 0$ et le dénominateur vaut $-6 \neq 0$.`,
          skills: ["Équation quotient", "Valeur interdite", "Factorisation", "Racine évidente"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{2x - 3}{x + 1} \leqslant 1$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2,
          solution: r`La valeur $x = -1$ est interdite. Ne multiplions pas par $x + 1$, dont le signe varie : ramenons plutôt tout dans le membre de gauche :
$$\dfrac{2x - 3}{x + 1} - 1 \leqslant 0 \iff \dfrac{2x - 3 - (x + 1)}{x + 1} \leqslant 0 \iff \dfrac{x - 4}{x + 1} \leqslant 0.$$
Étudions le signe du quotient $\dfrac{x - 4}{x + 1}$ :
- pour $x < -1$ : le numérateur est négatif et le dénominateur aussi, donc le quotient est positif ;
- pour $-1 < x < 4$ : le numérateur est négatif et le dénominateur positif, donc le quotient est négatif ;
- pour $x \geqslant 4$ : les deux sont positifs ou nuls, donc le quotient est positif ou nul, nul en $x = 4$.

L'ensemble des solutions est donc $S = \left]-1\,;\,4\right]$. Les entiers relatifs qui appartiennent à cet intervalle sont $0$, $1$, $2$, $3$ et $4$, soit $5$ entiers solutions.

Contrôle : pour $x = 0$, $\dfrac{-3}{1} = -3 \leqslant 1$ ; pour $x = 4$, $\dfrac{5}{5} = 1 \leqslant 1$ ; pour $x = 5$, $\dfrac{7}{6} > 1$.`,
          skills: ["Inéquation quotient", "Tableau de signes", "Valeur interdite", "Dénombrement"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|2x + 1| < 3$. L'ensemble des solutions est :`,
          options: [
            r`$\left[-2\,;\,1\right]$`,
            r`$\left]-2\,;\,1\right]$`,
            r`$\left]-2\,;\,1\right[$`,
            r`$\left]-\infty\,;\,-2\right[ \cup \left]1\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`L'inéquation $|2x + 1| < 3$ signifie que la distance entre $2x + 1$ et $0$ est strictement inférieure à $3$. Elle équivaut donc à
$$-3 < 2x + 1 < 3.$$
Retranchons $1$ à chaque membre :
$$-4 < 2x < 2.$$
Divisons par $2 > 0$, sans changer le sens des inégalités :
$$-2 < x < 1.$$
Les inégalités étant strictes, les bornes $-2$ et $1$ ne conviennent pas. L'ensemble des solutions est donc $\left]-2\,;\,1\right[$, ce qui correspond à la troisième proposition.

Vérification : pour $x = 0$, $|2 \times 0 + 1| = 1 < 3$ ; pour $x = 1$, $|3| = 3$ n'est pas strictement inférieur à $3$ ; pour $x = -2$, $|-3| = 3$ non plus.`,
          skills: ["Valeur absolue", "Inéquation", "Intervalles"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : une aire de périmètre fixé",
      statement: r`Un rectangle a un périmètre de $20$ cm. On note $x$ la longueur de l'un de ses côtés, en centimètres, avec $0 < x < 10$. L'autre côté mesure alors $10 - x$ centimètres. On note $A(x)$ l'aire du rectangle, en cm$^2$. L'objectif de ce problème est d'étudier cette aire et de déterminer sa valeur maximale.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Exprimer l'aire $A(x)$ du rectangle en fonction de $x$, sous forme développée et réduite.`,
          answer: { type: "expression", expected: "10*x-x^2", variable: "x" },
          points: 1.5,
          solution: r`Le rectangle a pour dimensions $x$ et $10 - x$ centimètres. Son aire est le produit de ces deux dimensions :
$$A(x) = x(10 - x) = 10x - x^2.$$
On vérifie que, pour $0 < x < 10$, les deux dimensions $x$ et $10 - x$ sont bien strictement positives. Contrôle pour $x = 2$ : les dimensions sont $2$ et $8$, l'aire vaut $16$ et $10 \times 2 - 2^2 = 20 - 4 = 16$. Pour $x = 6$ : les dimensions sont $6$ et $4$, l'aire vaut $24$ et $60 - 36 = 24$.`,
          skills: ["Mise en équation", "Développement", "Aire d'un rectangle"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Montrer que pour tout réel $x$, $A(x) = 25 - (x - 5)^2$. En déduire la valeur maximale de l'aire $A(x)$ sur $\left]0\,;\,10\right[$.`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 2.25,
          solution: r`Développons l'expression $25 - (x - 5)^2$ à l'aide de $(a - b)^2 = a^2 - 2ab + b^2$ :
$$25 - (x - 5)^2 = 25 - (x^2 - 10x + 25) = 25 - x^2 + 10x - 25 = 10x - x^2 = A(x).$$
Ainsi, pour tout réel $x$, $A(x) = 25 - (x - 5)^2$.

Or, pour tout réel $x$, $(x - 5)^2 \geqslant 0$, donc $- (x - 5)^2 \leqslant 0$, et en ajoutant $25$ :
$$A(x) = 25 - (x - 5)^2 \leqslant 25.$$
L'aire est donc majorée par $25$ cm$^2$. L'égalité $A(x) = 25$ a lieu si et seulement si $(x - 5)^2 = 0$, c'est-à-dire $x = 5$. Or $5 \in \left]0\,;\,10\right[$, donc cette valeur est autorisée : le rectangle est alors un carré de côté $5$ cm.

La valeur maximale de l'aire est donc $25$ cm$^2$, atteinte pour $x = 5$.`,
          skills: ["Identités remarquables", "Majoration", "Aire maximale"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`On souhaite que l'aire du rectangle soit au moins égale à $21$ cm$^2$. Montrer que cette condition équivaut à $(x - 3)(x - 7) \leqslant 0$, puis déterminer le nombre de valeurs entières de $x$ qui conviennent.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 3.25,
          solution: r`La condition $A(x) \geqslant 21$ s'écrit, en utilisant $A(x) = 25 - (x - 5)^2$ :
$$25 - (x - 5)^2 \geqslant 21 \iff - (x - 5)^2 \geqslant -4 \iff (x - 5)^2 \leqslant 4.$$
Or $(x - 5)^2 \leqslant 4$ équivaut à
$$-2 \leqslant x - 5 \leqslant 2, \qquad \text{soit} \qquad 3 \leqslant x \leqslant 7.$$
Vérifions que cela correspond à l'inéquation proposée : en développant,
$$(x - 3)(x - 7) = x^2 - 10x + 21.$$
Or $A(x) \geqslant 21 \iff 10x - x^2 \geqslant 21 \iff -x^2 + 10x - 21 \geqslant 0 \iff x^2 - 10x + 21 \leqslant 0$, ce qui est bien $(x - 3)(x - 7) \leqslant 0$. Le trinôme factorisé est négatif ou nul entre ses racines $3$ et $7$, donc l'ensemble des solutions est $\left[3\,;\,7\right]$.

Comme $\left[3\,;\,7\right]$ est inclus dans $\left]0\,;\,10\right[$, toutes ces valeurs conviennent. Les valeurs entières de $x$ sont $3$, $4$, $5$, $6$ et $7$, soit $5$ valeurs.

Contrôle : pour $x = 3$, les dimensions sont $3$ et $7$, l'aire vaut $21$ cm$^2$ ; pour $x = 5$, elle vaut $25$ cm$^2$ ; pour $x = 2$, elle vaut $16$ cm$^2$ et pour $x = 8$, elle vaut $16$ cm$^2$, donc ces deux valeurs ne conviennent pas.`,
          skills: ["Inéquation produit", "x² ≤ a", "Tableau de signes", "Nombres entiers"],
        },
      ],
    },
  ],
};

export default exam;
