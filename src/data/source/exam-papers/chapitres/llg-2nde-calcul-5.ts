import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul littéral et équations n°5.
 * Trois exercices : automatismes exigeants sur les valeurs absolues (4,5 pts) ;
 * équations, inéquations, paramètre et changement de variable (8 pts) ;
 * problème d'une allée autour d'une piscine avec une question pour aller plus
 * loin (7,5 pts). Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-calcul-5",
  levelId: "seconde",
  chapterId: "2nde-calcul",
  title: "Devoir type LLG / Henry-IV — Calcul littéral et équations (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes exigeants sur les valeurs absolues, équations, inéquations avec paramètre et changement de variable, problème d'une allée autour d'une piscine avec une question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Valeur absolue",
    "Équations",
    "Inéquations",
    "Paramètre",
    "Problème",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes exigeants : valeurs absolues",
      statement: r`Cet exercice demande de la rigueur dans la manipulation des valeurs absolues. On rappelle que pour tous réels $a$ et $b$, $|ab| = |a| \times |b|$, que $|u| = \sqrt{u^2}$ pour tout réel $u$, et que $|x - a|$ représente la distance entre $x$ et $a$ sur la droite réelle. On rappelle aussi les identités remarquables :
$$(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2.$$
Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour tous réels $a$ et $b$, laquelle des quatre égalités suivantes est toujours vraie ?`,
          options: [
            r`$\sqrt{a^2 + b^2} = a + b$`,
            r`$|a + b| = |a| + |b|$`,
            r`$(a + b)^2 = a^2 + b^2$`,
            r`$|ab| = |a| \times |b|$`,
          ],
          answer: { type: "qcm", correct: [3] },
          points: 1.5,
          solution: r`Testons chaque égalité.

- $\sqrt{a^2 + b^2} = a + b$ est fausse : pour $a = b = 1$, le membre de gauche vaut $\sqrt{2} \approx 1{,}414$ et le membre de droite vaut $2$. De plus, le membre de gauche est toujours positif, tandis que $a + b$ peut être négatif.

- $|a + b| = |a| + |b|$ est fausse en général : pour $a = 1$ et $b = -1$, le membre de gauche vaut $|0| = 0$ et le membre de droite vaut $1 + 1 = 2$.

- $(a + b)^2 = a^2 + b^2$ est fausse : en développant, $(a + b)^2 = a^2 + 2ab + b^2$. Pour $a = b = 1$, on obtient $4$ à gauche et $2$ à droite.

- $|ab| = |a| \times |b|$ est vraie pour tous réels $a$ et $b$ : c'est la propriété de multiplicativité de la valeur absolue.

La bonne réponse est donc la quatrième proposition.`,
          skills: ["Valeur absolue", "Racines carrées", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x - 4| + |x + 2| = 8$, puis donner le produit des solutions.`,
          answer: { type: "numeric", value: -15, tolerance: 0 },
          points: 1.5,
          solution: r`Interprétons l'équation en termes de distances : $|x - 4|$ est la distance entre $x$ et $4$, et $|x + 2| = |x - (-2)|$ est la distance entre $x$ et $-2$. La distance entre $-2$ et $4$ vaut $4 - (-2) = 6$.

- Si $-2 \leqslant x \leqslant 4$, alors $|x - 4| = 4 - x$ et $|x + 2| = x + 2$, donc la somme vaut $(4 - x) + (x + 2) = 6 \neq 8$ : aucune solution dans cet intervalle.

- Si $x \geqslant 4$, alors $|x - 4| = x - 4$ et $|x + 2| = x + 2$, donc l'équation devient $2x - 2 = 8$, soit $2x = 10$ et $x = 5$. Or $5 \geqslant 4$, donc $x = 5$ convient.

- Si $x \leqslant -2$, alors $|x - 4| = 4 - x$ et $|x + 2| = -x - 2$, donc l'équation devient $2 - 2x = 8$, soit $-2x = 6$ et $x = -3$. Or $-3 \leqslant -2$, donc $x = -3$ convient.

L'ensemble des solutions est $S = \{-3\,;\,5\}$. Le produit des solutions vaut
$$(-3) \times 5 = -15.$$
Vérification : pour $x = -3$, $|-7| + |-1| = 7 + 1 = 8$ ; pour $x = 5$, $|1| + |7| = 8$.`,
          skills: ["Valeur absolue", "Distance sur la droite réelle", "Disjonction de cas", "Équation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x \leqslant -1$, simplifier l'expression $\sqrt{(x + 1)^2} + |x - 2|$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "-2*x+1", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x$, $\sqrt{(x + 1)^2} = |x + 1|$. L'expression devient donc
$$|x + 1| + |x - 2|.$$
Pour tout réel $x \leqslant -1$ :
- $x + 1 \leqslant 0$, donc $|x + 1| = -(x + 1) = -x - 1$ ;
- $x - 2 \leqslant -3 < 0$, donc $|x - 2| = -(x - 2) = 2 - x$.

En additionnant :
$$\sqrt{(x + 1)^2} + |x - 2| = (-x - 1) + (2 - x) = -2x + 1.$$
Contrôle pour $x = -1$ : $\sqrt{0^2} + |-3| = 3$ et $-2 \times (-1) + 1 = 3$. Pour $x = -3$ : $\sqrt{(-2)^2} + |-5| = 2 + 5 = 7$ et $-2 \times (-3) + 1 = 7$. L'expression simplifiée est donc $-2x + 1$.`,
          skills: ["Valeur absolue", "Racines carrées", "Signe d'une expression", "Simplification"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations, inéquations, paramètre et changement de variable",
      statement: r`Dans cet exercice, on résout des équations et des inéquations dans $\mathbb{R}$, dont une équation comportant un paramètre réel $m$. On rappelle que $x^2 = a$ avec $a > 0$ équivaut à $x = \sqrt{a}$ ou $x = -\sqrt{a}$, et que $u^2 \leqslant r^2$ avec $r \geqslant 0$ équivaut à $-r \leqslant u \leqslant r$. Les ensembles de solutions seront donnés sous forme d'intervalles.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x^3 - 2x^2 - 5x + 6 = 0$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons une racine évidente. Pour $x = 1$ :
$$1^3 - 2 \times 1^2 - 5 \times 1 + 6 = 1 - 2 - 5 + 6 = 0.$$
Donc $1$ est racine du polynôme, et on peut le factoriser par $(x - 1)$ :
$$x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6).$$
En effet, en développant : $(x - 1)(x^2 - x - 6) = x^3 - x^2 - 6x - x^2 + x + 6 = x^3 - 2x^2 - 5x + 6$. L'équation devient
$$(x - 1)(x^2 - x - 6) = 0.$$
Or $x = 3$ est racine évidente de $x^2 - x - 6$ : $9 - 3 - 6 = 0$, donc $x^2 - x - 6 = (x - 3)(x + 2)$. Finalement,
$$(x - 1)(x - 3)(x + 2) = 0 \iff x = 1 \quad \text{ou} \quad x = 3 \quad \text{ou} \quad x = -2.$$
L'ensemble des solutions est $S = \{-2\,;\,1\,;\,3\}$, et la somme des solutions vaut
$$-2 + 1 + 3 = 2.$$
Vérification : pour $x = -2$, $-8 - 8 + 10 + 6 = 0$ ; pour $x = 3$, $27 - 18 - 15 + 6 = 0$.`,
          skills: ["Équation produit nul", "Racine évidente", "Factorisation", "Équation polynomiale"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Vérifier que pour tout réel $x$, $x^4 - 10x^2 + 9 = (x^2 - 5)^2 - 16$. En déduire que l'inéquation $x^4 - 10x^2 + 9 \leqslant 0$ équivaut à $1 \leqslant x^2 \leqslant 9$, puis déterminer le nombre d'entiers relatifs solutions.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Développons $(x^2 - 5)^2$ à l'aide de $(a - b)^2 = a^2 - 2ab + b^2$ :
$$(x^2 - 5)^2 = x^4 - 10x^2 + 25.$$
Donc
$$(x^2 - 5)^2 - 16 = x^4 - 10x^2 + 25 - 16 = x^4 - 10x^2 + 9.$$

L'inéquation s'écrit donc
$$x^4 - 10x^2 + 9 \leqslant 0 \iff (x^2 - 5)^2 - 16 \leqslant 0 \iff (x^2 - 5)^2 \leqslant 16.$$
Or $u^2 \leqslant 16$ équivaut à $-4 \leqslant u \leqslant 4$. En posant $u = x^2 - 5$ :
$$-4 \leqslant x^2 - 5 \leqslant 4 \iff 1 \leqslant x^2 \leqslant 9.$$

Résolvons $1 \leqslant x^2 \leqslant 9$. La condition $x^2 \leqslant 9$ donne $-3 \leqslant x \leqslant 3$, et la condition $x^2 \geqslant 1$ exclut l'intervalle $\left]-1\,;\,1\right[$. L'ensemble des solutions est donc
$$S = \left[-3\,;\,-1\right] \cup \left[1\,;\,3\right].$$
Les entiers relatifs solutions sont $-3$, $-2$, $-1$, $1$, $2$ et $3$, soit $6$ entiers.`,
          skills: ["Identités remarquables", "Inéquation avec un carré", "Changement de variable", "Valeur absolue"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Soit $m$ un réel. On considère l'équation $(m + 1)x = m^2 - 9$. Parmi les cinq affirmations suivantes, cocher celles qui sont vraies.`,
          options: [
            r`Pour $m = -1$, l'équation n'admet aucune solution.`,
            r`Pour $m = -1$, tout réel $x$ est solution.`,
            r`Pour $m = 3$, l'équation équivaut à $4x = 0$.`,
            r`Pour tout réel $m \neq -1$, l'équation admet l'unique solution $x = \dfrac{m^2 - 9}{m + 1}$.`,
            r`L'équation admet au moins une solution pour tout réel $m$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Étudions l'équation $(m + 1)x = m^2 - 9$ selon la valeur de $m$.

- Cas $m = -1$ : le coefficient de $x$ est $m + 1 = 0$ et le second membre vaut $m^2 - 9 = (-1)^2 - 9 = -8$. L'équation devient $0 \times x = -8$, soit $0 = -8$, ce qui est faux pour tout réel $x$. Il n'y a donc aucune solution. L'affirmation 1 est vraie et l'affirmation 2 est fausse.

- Cas $m \neq -1$ : alors $m + 1 \neq 0$, on peut diviser par $m + 1$ et l'équation admet l'unique solution
$$x = \dfrac{m^2 - 9}{m + 1}.$$
L'affirmation 4 est vraie.

- Cas particulier $m = 3$ (qui est bien différent de $-1$) : l'équation devient $4x = 3^2 - 9 = 0$, soit $4x = 0$. L'affirmation 3 est vraie.

Enfin, pour $m = -1$, l'équation n'a aucune solution, donc l'affirmation 5 est fausse.

Les affirmations vraies sont les affirmations 1, 3 et 4.`,
          skills: ["Équation paramétrique", "Discussion selon un paramètre", "Équation impossible", "Équation produit"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|2x + 1| < x + 4$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Remarquons d'abord que le second membre doit être strictement positif, car $|2x + 1| \geqslant 0$ et l'inégalité est stricte : il faut donc $x + 4 > 0$, c'est-à-dire $x > -4$.

Sous cette condition, l'inéquation $|u| < r$ équivaut à $-r < u < r$ avec $u = 2x + 1$ et $r = x + 4$ :
$$-(x + 4) < 2x + 1 < x + 4.$$
Traitons les deux inégalités séparément.
- À gauche : $-x - 4 < 2x + 1 \iff -5 < 3x \iff x > -\dfrac{5}{3}$.
- À droite : $2x + 1 < x + 4 \iff x < 3$.

En réunissant les conditions $x > -4$, $x > -\dfrac{5}{3}$ et $x < 3$, on obtient
$$-\dfrac{5}{3} < x < 3.$$
L'ensemble des solutions est donc $S = \left]-\dfrac{5}{3}\,;\,3\right[$.

Les entiers relatifs qui appartiennent à cet intervalle sont $-1$, $0$, $1$ et $2$, soit $4$ entiers solutions.

Vérification : pour $x = -1$, $|-1| = 1 < 3$ ; pour $x = 2$, $|5| = 5 < 6$ ; pour $x = 3$, $|7| = 7$ n'est pas strictement inférieur à $7$ ; pour $x = -2$, $|-3| = 3$ n'est pas strictement inférieur à $2$.`,
          skills: ["Valeur absolue", "Inéquation", "Disjonction de cas", "Dénombrement"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{x^2 - 1}{(x - 2)^2} \geqslant 0$. L'ensemble des solutions est :`,
          options: [
            r`$\left]-\infty\,;\,-1\right] \cup \left[1\,;\,+\infty\right[$`,
            r`$\left]-\infty\,;\,-1\right] \cup \left[1\,;\,2\right[ \cup \left]2\,;\,+\infty\right[$`,
            r`$\left[-1\,;\,1\right] \cup \left]2\,;\,+\infty\right[$`,
            r`$\left]-\infty\,;\,-1\right[ \cup \left]1\,;\,2\right[ \cup \left]2\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La valeur $x = 2$ est interdite, car elle annule le dénominateur. Pour tout réel $x \neq 2$, le dénominateur $(x - 2)^2$ est strictement positif : il ne change pas le signe du quotient.

Le quotient est donc positif ou nul si et seulement si son numérateur $x^2 - 1$ est positif ou nul :
$$x^2 - 1 \geqslant 0 \iff (x - 1)(x + 1) \geqslant 0.$$
Le produit $(x - 1)(x + 1)$ est positif ou nul à l'extérieur de l'intervalle $\left]-1\,;\,1\right[$, bornes incluses, c'est-à-dire pour
$$x \leqslant -1 \qquad \text{ou} \qquad x \geqslant 1.$$
Il faut ensuite exclure la valeur interdite $x = 2$. L'ensemble des solutions est donc
$$\left]-\infty\,;\,-1\right] \cup \left[1\,;\,2\right[ \cup \left]2\,;\,+\infty\right[,$$
ce qui correspond à la deuxième proposition.

Vérification : pour $x = 0$, le quotient vaut $\dfrac{-1}{4} < 0$ ; pour $x = 2$, il n'est pas défini ; pour $x = 3$, il vaut $\dfrac{8}{1} = 8 > 0$.`,
          skills: ["Inéquation quotient", "Signe d'un carré", "Valeur interdite", "Factorisation"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : l'allée autour d'une piscine",
      statement: r`Une piscine rectangulaire mesure $8$ m de longueur et $5$ m de largeur. On souhaite l'entourer d'une allée de largeur constante $x$ mètres, avec $x > 0$, sur les quatre côtés. Le rectangle extérieur formé par la piscine et l'allée a donc pour dimensions $8 + 2x$ et $5 + 2x$ mètres. On note $A(x)$ l'aire de l'allée, en m$^2$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Exprimer l'aire $A(x)$ de l'allée en fonction de $x$, sous forme développée et réduite.`,
          answer: { type: "expression", expected: "4*x^2+26*x", variable: "x" },
          points: 1.5,
          solution: r`L'aire de l'allée est la différence entre l'aire du rectangle extérieur et l'aire de la piscine. Le rectangle extérieur a pour dimensions $8 + 2x$ et $5 + 2x$, donc son aire vaut
$$(8 + 2x)(5 + 2x) = 8 \times 5 + 8 \times 2x + 2x \times 5 + 2x \times 2x = 40 + 16x + 10x + 4x^2 = 4x^2 + 26x + 40.$$
La piscine a pour aire $8 \times 5 = 40$ m$^2$. Ainsi
$$A(x) = (4x^2 + 26x + 40) - 40 = 4x^2 + 26x.$$
Contrôle pour $x = 2$ : le rectangle extérieur mesure $12$ m sur $9$ m, son aire vaut $108$ m$^2$, donc l'allée a pour aire $108 - 40 = 68$ m$^2$, et $4 \times 4 + 26 \times 2 = 16 + 52 = 68$.`,
          skills: ["Développement", "Double distributivité", "Aire", "Modélisation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`L'aire de l'allée doit être au moins égale à $48$ m$^2$. Montrer que cette condition équivaut à $(2x - 3)(2x + 16) \geqslant 0$, puis déterminer la plus petite valeur possible de $x$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 2,
          solution: r`La condition $A(x) \geqslant 48$ s'écrit, d'après la question 9 :
$$4x^2 + 26x \geqslant 48 \iff 4x^2 + 26x - 48 \geqslant 0.$$
Développons le produit proposé :
$$(2x - 3)(2x + 16) = 4x^2 + 32x - 6x - 48 = 4x^2 + 26x - 48.$$
La condition équivaut donc bien à $(2x - 3)(2x + 16) \geqslant 0$.

Or $x > 0$, donc $2x + 16 > 16 > 0$. Le second facteur est strictement positif, et le produit est positif ou nul si et seulement si
$$2x - 3 \geqslant 0 \iff 2x \geqslant 3 \iff x \geqslant \dfrac{3}{2}.$$
La plus petite valeur possible de $x$ est donc $\dfrac{3}{2} = 1{,}5$ mètre.

Vérification : pour $x = 1{,}5$, le rectangle extérieur mesure $11$ m sur $8$ m, son aire vaut $88$ m$^2$, donc l'allée a pour aire $88 - 40 = 48$ m$^2$. Pour $x = 1$, l'aire de l'allée vaut $4 + 26 = 30 < 48$ m$^2$.`,
          skills: ["Inéquation du second degré", "Factorisation", "Inéquation produit", "Problème d'aire"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`L'aire de l'allée doit être comprise entre $30$ m$^2$ et $68$ m$^2$, bornes incluses. Déterminer le nombre de valeurs entières de $x$ possibles.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Il faut résoudre la double inéquation $30 \leqslant A(x) \leqslant 68$, c'est-à-dire
$$30 \leqslant 4x^2 + 26x \leqslant 68.$$

**Condition $A(x) \geqslant 30$.** Elle équivaut à
$$4x^2 + 26x - 30 \geqslant 0 \iff 2\left(2x^2 + 13x - 15\right) \geqslant 0.$$
Or $2x^2 + 13x - 15 = (x - 1)(2x + 15)$ : en développant, $(x - 1)(2x + 15) = 2x^2 + 15x - 2x - 15 = 2x^2 + 13x - 15$. Comme $x > 0$, le facteur $2x + 15$ est strictement positif, donc
$$(x - 1)(2x + 15) \geqslant 0 \iff x - 1 \geqslant 0 \iff x \geqslant 1.$$

**Condition $A(x) \leqslant 68$.** Elle équivaut à
$$4x^2 + 26x - 68 \leqslant 0 \iff 2\left(2x^2 + 13x - 34\right) \leqslant 0.$$
Or $2x^2 + 13x - 34 = (x - 2)(2x + 17)$ : en développant, $(x - 2)(2x + 17) = 2x^2 + 17x - 4x - 34 = 2x^2 + 13x - 34$. Comme $x > 0$, le facteur $2x + 17$ est strictement positif, donc
$$(x - 2)(2x + 17) \leqslant 0 \iff x - 2 \leqslant 0 \iff x \leqslant 2.$$

Les deux conditions réunies donnent $1 \leqslant x \leqslant 2$. Les valeurs entières possibles de $x$ sont donc $x = 1$ et $x = 2$, soit $2$ valeurs.

Vérification : $A(1) = 4 + 26 = 30$ m$^2$ et $A(2) = 16 + 52 = 68$ m$^2$ ; pour $x = 0$, $A(0) = 0$ et pour $x = 3$, $A(3) = 36 + 78 = 114$, qui est hors de l'intervalle.`,
          skills: ["Double inéquation", "Factorisation", "Inéquation produit", "Nombres entiers"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour aller plus loin. On suppose maintenant que la piscine est un carré de côté $8$ m et que l'allée, toujours de largeur $x$ m, l'entoure sur les quatre côtés. Montrer que l'aire de l'allée vaut alors $4x^2 + 32x$, et que cette aire est strictement supérieure à celle de la piscine si et seulement si $(x + 4)^2 > 32$. En déduire le plus petit entier $x$ tel que l'aire de l'allée soit strictement supérieure à l'aire de la piscine.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 2.25,
          solution: r`Le carré extérieur a pour côté $8 + 2x$, donc pour aire
$$(8 + 2x)^2 = 64 + 32x + 4x^2.$$
La piscine carrée a pour aire $8^2 = 64$ m$^2$. L'aire de l'allée vaut donc
$$(64 + 32x + 4x^2) - 64 = 4x^2 + 32x.$$

Cette aire est strictement supérieure à celle de la piscine, qui vaut $64$ m$^2$, si et seulement si
$$4x^2 + 32x > 64 \iff 4x^2 + 32x - 64 > 0 \iff x^2 + 8x - 16 > 0.$$
Or $(x + 4)^2 = x^2 + 8x + 16$, donc
$$x^2 + 8x - 16 > 0 \iff (x + 4)^2 - 32 > 0 \iff (x + 4)^2 > 32.$$

Comme $x > 0$, on a $x + 4 > 4 > 0$. Pour des nombres positifs, $u^2 > 32$ équivaut à $u > \sqrt{32} = 4\sqrt{2}$. Ainsi
$$(x + 4)^2 > 32 \iff x + 4 > 4\sqrt{2} \iff x > 4\sqrt{2} - 4.$$
Or $\sqrt{2} \approx 1{,}414$, donc $4\sqrt{2} - 4 \approx 5{,}657 - 4 = 1{,}657$. Ainsi $x$ doit être strictement supérieur à environ $1{,}657$.

Le plus petit entier $x$ convenant est donc $x = 2$. Vérification : pour $x = 1$, l'aire de l'allée vaut $4 + 32 = 36 < 64$ ; pour $x = 2$, elle vaut $16 + 64 = 80 > 64$.`,
          skills: ["Majoration et comparaison", "Inéquation avec un carré", "Identités remarquables", "Racines carrées", "Recherche d'un entier"],
        },
      ],
    },
  ],
};

export default exam;
