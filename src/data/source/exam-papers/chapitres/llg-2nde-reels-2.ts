import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres et calculs n°2.
 * Trois exercices : racines carrées et quantité conjuguée, exercice guidé (6,5 pts) ;
 * ordre, valeur absolue et intervalles (6,5 pts) ; problème sur le minimum de
 * x + 1/x (7 pts). Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-reels-2",
  levelId: "seconde",
  chapterId: "2nde-reels",
  title: "Devoir type LLG / Henry-IV — Nombres et calculs (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : racines carrées et quantité conjuguée, ordre et valeur absolue, problème d'encadrement sur le minimum de x + 1/x. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Racines carrées",
    "Valeur absolue",
    "Intervalles",
    "Encadrement",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Racines carrées et quantité conjuguée",
      statement: r`On pose $a = \sqrt{5 + 2\sqrt{6}}$ et $b = \sqrt{5 - 2\sqrt{6}}$. On rappelle que pour tout réel $u \geqslant 0$, $\sqrt{u^2} = u$, et que deux nombres positifs sont égaux si et seulement si leurs carrés sont égaux. Les questions 1 à 3 sont guidées : on prendra soin de justifier le signe des quantités que l'on sort d'une racine carrée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Vérifier que $5 + 2\sqrt{6} = (\sqrt{2} + \sqrt{3})^2$ et que $5 - 2\sqrt{6} = (\sqrt{3} - \sqrt{2})^2$. En déduire les valeurs exactes de $a$ et $b$, puis donner la valeur exacte de $a + b$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(3) },
          points: 1.5,
          solution: r`Développons les deux carrés à l'aide des identités remarquables, en utilisant $(\sqrt{2})^2 = 2$ et $(\sqrt{3})^2 = 3$ :
$$(\sqrt{2} + \sqrt{3})^2 = (\sqrt{2})^2 + 2\sqrt{2}\,\sqrt{3} + (\sqrt{3})^2 = 2 + 2\sqrt{6} + 3 = 5 + 2\sqrt{6},$$
$$(\sqrt{3} - \sqrt{2})^2 = (\sqrt{3})^2 - 2\sqrt{3}\,\sqrt{2} + (\sqrt{2})^2 = 3 - 2\sqrt{6} + 2 = 5 - 2\sqrt{6}.$$

Les nombres $\sqrt{2} + \sqrt{3}$ et $\sqrt{3} - \sqrt{2}$ sont positifs : le premier est une somme de nombres positifs, et pour le second, $\sqrt{3} > \sqrt{2}$ car $3 > 2$. Comme $\sqrt{u^2} = u$ pour $u \geqslant 0$, on obtient :
$$a = \sqrt{(\sqrt{2} + \sqrt{3})^2} = \sqrt{2} + \sqrt{3}, \qquad b = \sqrt{(\sqrt{3} - \sqrt{2})^2} = \sqrt{3} - \sqrt{2}.$$

En additionnant :
$$a + b = (\sqrt{2} + \sqrt{3}) + (\sqrt{3} - \sqrt{2}) = 2\sqrt{3}.$$

Contrôle : $5 + 2\sqrt{6} \approx 9{,}899$ et $a + b = 2\sqrt{3} \approx 3{,}464 > 0$. La valeur exacte de $a + b$ est $2\sqrt{3}$.`,
          skills: ["Racines carrées", "Identités remarquables", "Valeur absolue"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Généralisation. Pour tout réel $x \geqslant 1$, simplifier l'expression $\sqrt{x + 2\sqrt{x - 1}}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "sqrt(x-1)+1", variable: "x" },
          points: 1.75,
          solution: r`Pour $x \geqslant 1$, le nombre $x - 1$ est positif ou nul, donc $\sqrt{x - 1}$ est bien défini et positif ou nul. L'idée est de reconnaître dans $x + 2\sqrt{x - 1}$ le développement d'un carré, comme à la question 1.

Écrivons $x = (x - 1) + 1$. Alors :
$$x + 2\sqrt{x - 1} = (x - 1) + 2\sqrt{x - 1} + 1 = \left(\sqrt{x - 1}\right)^2 + 2\sqrt{x - 1} \times 1 + 1^2 = \left(\sqrt{x - 1} + 1\right)^2.$$

Or $\sqrt{x - 1} + 1 \geqslant 1 > 0$. La racine carrée du carré redonne donc le nombre lui-même :
$$\sqrt{x + 2\sqrt{x - 1}} = \sqrt{\left(\sqrt{x - 1} + 1\right)^2} = \sqrt{x - 1} + 1.$$

On vérifie pour $x = 1$ : $\sqrt{1 + 0} = 1$ et $\sqrt{0} + 1 = 1$. Pour $x = 5$ : $\sqrt{5 + 2\sqrt{4}} = \sqrt{9} = 3$ et $\sqrt{4} + 1 = 3$.

L'expression simplifiée est donc $\sqrt{x - 1} + 1$.`,
          skills: ["Racines carrées", "Identités remarquables", "Généralisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x > 0$, simplifier l'expression $\dfrac{1}{\sqrt{x + 1} - \sqrt{x}}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "sqrt(x+1)+sqrt(x)", variable: "x" },
          points: 1.5,
          solution: r`Pour $x > 0$, on a $x + 1 > x \geqslant 0$, donc $\sqrt{x + 1} > \sqrt{x}$ (la fonction racine carrée est strictement croissante sur $\left[0\,;\,+\infty\right[$). Ainsi le dénominateur $\sqrt{x + 1} - \sqrt{x}$ est strictement positif et l'expression est bien définie.

Multiplions le numérateur et le dénominateur par la quantité conjuguée $\sqrt{x + 1} + \sqrt{x}$ :
$$\dfrac{1}{\sqrt{x + 1} - \sqrt{x}} = \dfrac{\sqrt{x + 1} + \sqrt{x}}{\left(\sqrt{x + 1} - \sqrt{x}\right)\left(\sqrt{x + 1} + \sqrt{x}\right)}.$$

Au dénominateur, l'identité $(u - v)(u + v) = u^2 - v^2$ avec $u = \sqrt{x + 1}$ et $v = \sqrt{x}$ donne
$$\left(\sqrt{x + 1}\right)^2 - \left(\sqrt{x}\right)^2 = (x + 1) - x = 1.$$

Le dénominateur vaut donc $1$ et l'expression se simplifie en
$$\dfrac{1}{\sqrt{x + 1} - \sqrt{x}} = \sqrt{x + 1} + \sqrt{x}.$$

Contrôle pour $x = 3$ : $\dfrac{1}{\sqrt{4} - \sqrt{3}} = \dfrac{1}{2 - \sqrt{3}} = 2 + \sqrt{3}$, ce qui est bien $\sqrt{4} + \sqrt{3}$. L'expression simplifiée est $\sqrt{x + 1} + \sqrt{x}$.`,
          skills: ["Racines carrées", "Quantité conjuguée", "Simplification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$, l'expression $\sqrt{(x - 2)^2}$ est égale à :`,
          options: [
            r`$x - 2$`,
            r`$|x - 2|$`,
            r`$2 - x$`,
            r`$(x - 2)^2$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Par définition, pour tout réel $u$, $\sqrt{u^2} = |u|$ : c'est le nombre positif ou nul dont le carré vaut $u^2$. En effet, $|u| \geqslant 0$ et $|u|^2 = u^2$. En prenant $u = x - 2$, on obtient donc
$$\sqrt{(x - 2)^2} = |x - 2|.$$

Testons les autres propositions pour comprendre pourquoi elles sont fausses.

- Pour $x = 0$, $\sqrt{(0 - 2)^2} = \sqrt{4} = 2$, alors que $x - 2 = -2$ et que $(x - 2)^2 = 4$. Les propositions 1 et 4 sont donc fausses.
- Pour $x = 5$, $\sqrt{(5 - 2)^2} = \sqrt{9} = 3$, alors que $2 - x = -3$. La proposition 3 est donc fausse également.

Plus précisément, $\sqrt{(x - 2)^2} = x - 2$ si $x \geqslant 2$ et $\sqrt{(x - 2)^2} = 2 - x$ si $x \leqslant 2$ : c'est exactement la définition de $|x - 2|$. La bonne réponse est la deuxième proposition.`,
          skills: ["Racines carrées", "Valeur absolue", "Disjonction de cas"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Ordre, valeur absolue et intervalles",
      statement: r`Dans cet exercice, $x$, $a$ et $b$ désignent des réels. On rappelle que $|x|$ est la distance entre $x$ et $0$ sur la droite réelle et que $|x - y|$ est la distance entre $x$ et $y$. On rappelle également l'inégalité triangulaire : pour tous réels $a$ et $b$, $|a + b| \leqslant |a| + |b|$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x - 4| = |2x + 1|$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.5,
          solution: r`Deux réels ont la même valeur absolue si et seulement s'ils sont égaux ou opposés. Ainsi
$$|x - 4| = |2x + 1| \iff x - 4 = 2x + 1 \quad \text{ou} \quad x - 4 = -(2x + 1).$$

Premier cas : $x - 4 = 2x + 1$ donne $-4 - 1 = 2x - x$, soit $x = -5$.
Second cas : $x - 4 = -2x - 1$ donne $x + 2x = -1 + 4$, soit $3x = 3$, c'est-à-dire $x = 1$.

Vérifions ces deux valeurs dans l'équation initiale :
- pour $x = -5$ : $|-5 - 4| = |-9| = 9$ et $|2 \times (-5) + 1| = |-9| = 9$ ;
- pour $x = 1$ : $|1 - 4| = |-3| = 3$ et $|2 \times 1 + 1| = |3| = 3$.

L'ensemble des solutions est donc $S = \{-5\,;\,1\}$, et la somme des solutions vaut
$$(-5) + 1 = -4.$$`,
          skills: ["Valeur absolue", "Équation", "Disjonction de cas"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|2x - 1| \leqslant 5$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`L'inéquation $|2x - 1| \leqslant 5$ signifie que la distance entre $2x$ et $1$ est inférieure ou égale à $5$, ce qui s'écrit
$$-5 \leqslant 2x - 1 \leqslant 5.$$
Ajoutons $1$ à chacun des trois membres :
$$-4 \leqslant 2x \leqslant 6.$$
Divisons par $2 > 0$, sans changer le sens des inégalités :
$$-2 \leqslant x \leqslant 3.$$

L'ensemble des solutions est donc l'intervalle $\left[-2\,;\,3\right]$. Les entiers relatifs qui appartiennent à cet intervalle sont
$$-2,\ -1,\ 0,\ 1,\ 2,\ 3,$$
soit $6$ entiers. On peut aussi compter $3 - (-2) + 1 = 6$.

Vérification aux bornes : pour $x = -2$, $|2 \times (-2) - 1| = |-5| = 5 \leqslant 5$ ; pour $x = 3$, $|2 \times 3 - 1| = 5 \leqslant 5$ ; pour $x = 4$, $|7| = 7 > 5$. Il y a bien $6$ entiers relatifs solutions.`,
          skills: ["Valeur absolue", "Inéquation", "Dénombrement"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tout réel $x \leqslant 1$, simplifier l'expression $|x - 1| + |x - 3|$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "4-2*x", variable: "x" },
          points: 1.75,
          solution: r`Il faut déterminer le signe de $x - 1$ et de $x - 3$ pour $x \leqslant 1$.

- Si $x \leqslant 1$, alors $x - 1 \leqslant 0$, donc $|x - 1| = -(x - 1) = 1 - x$.
- Si $x \leqslant 1$, alors $x - 3 \leqslant 1 - 3 = -2 < 0$, donc $|x - 3| = -(x - 3) = 3 - x$.

En additionnant :
$$|x - 1| + |x - 3| = (1 - x) + (3 - x) = 4 - 2x.$$

On peut contrôler le résultat : pour $x = 1$, $|0| + |-2| = 2$ et $4 - 2 \times 1 = 2$ ; pour $x = 0$, $|-1| + |-3| = 4$ et $4 - 0 = 4$ ; pour $x = -2$, $|-3| + |-5| = 8$ et $4 - 2 \times (-2) = 8$.

L'expression simplifiée est donc $4 - 2x$.`,
          skills: ["Valeur absolue", "Signe d'une expression", "Simplification"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Soient $a$ et $b$ deux réels tels que $|a| \leqslant 2$ et $|b| \leqslant 3$. Quelle est la meilleure majoration de $|a + b|$, c'est-à-dire la plus petite constante $M$ telle que $|a + b| \leqslant M$ pour tous ces réels $a$ et $b$ ?`,
          options: [
            r`$5$`,
            r`$6$`,
            r`$1$`,
            r`$\sqrt{13}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`D'après l'inégalité triangulaire,
$$|a + b| \leqslant |a| + |b| \leqslant 2 + 3 = 5.$$
Donc $M = 5$ convient : $|a + b| \leqslant 5$ pour tous les réels $a$ et $b$ considérés.

Cette majoration est la meilleure possible, car elle est atteinte : en choisissant $a = 2$ et $b = 3$, on a bien $|a| = 2 \leqslant 2$ et $|b| = 3 \leqslant 3$, et
$$|a + b| = |2 + 3| = 5.$$
Aucune constante strictement inférieure à $5$ ne peut donc majorer $|a + b|$ pour tous ces réels.

Examinons les autres propositions :
- $6$ majore bien $|a + b|$, mais ce n'est pas la plus petite constante possible : $5$ suffit ;
- $1$ ne convient pas, comme le montre le choix $a = 2$, $b = 3$ pour lequel $|a + b| = 5 > 1$ ;
- $\sqrt{13} \approx 3{,}61$ ne convient pas non plus, car $5 > \sqrt{13}$.

La bonne réponse est donc $5$.`,
          skills: ["Valeur absolue", "Inégalité triangulaire", "Majoration optimale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : le minimum de x + 1/x",
      statement: r`Pour tout réel $x > 0$, on pose
$$f(x) = x + \dfrac{1}{x}.$$
L'objectif de ce problème est de déterminer le minimum de $f$ sur $\left]0\,;\,+\infty\right[$ et d'étudier quelques propriétés de cette fonction. Les questions sont liées mais peuvent être traitées dans l'ordre indiqué ; lorsqu'une question utilise un résultat précédent, cela est précisé.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout réel $x > 0$, exprimer $f(x) - 2$ sous la forme d'un quotient dont le numérateur est un carré, en fonction de $x$.`,
          answer: { type: "expression", expected: "(x-1)^2/x", variable: "x" },
          points: 2.25,
          solution: r`Réduisons $f(x) - 2$ au même dénominateur $x$, qui est non nul car $x > 0$ :
$$f(x) - 2 = x + \dfrac{1}{x} - 2 = \dfrac{x^2 + 1 - 2x}{x}.$$
Or $x^2 - 2x + 1 = (x - 1)^2$ d'après l'identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$. Ainsi
$$f(x) - 2 = \dfrac{x^2 - 2x + 1}{x} = \dfrac{(x - 1)^2}{x}.$$

On vérifie pour $x = 2$ : $f(2) - 2 = 2 + \dfrac{1}{2} - 2 = \dfrac{1}{2}$ et $\dfrac{(2 - 1)^2}{2} = \dfrac{1}{2}$. Pour $x = 1$ : $f(1) - 2 = 2 - 2 = 0$ et $\dfrac{0^2}{1} = 0$.

L'expression demandée est donc $\dfrac{(x - 1)^2}{x}$.`,
          skills: ["Calcul algébrique", "Identités remarquables", "Réduction au même dénominateur"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`En utilisant le résultat de la question précédente, déterminer le minimum sur $\left]0\,;\,+\infty\right[$ de la fonction $g$ définie par $g(x) = \dfrac{x^2 + 4x + 1}{x}$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 2.25,
          solution: r`Commençons par simplifier l'expression de $g(x)$ pour $x > 0$ :
$$g(x) = \dfrac{x^2 + 4x + 1}{x} = \dfrac{x^2}{x} + \dfrac{4x}{x} + \dfrac{1}{x} = x + 4 + \dfrac{1}{x} = f(x) + 4.$$

D'après la question 9, pour tout réel $x > 0$,
$$f(x) - 2 = \dfrac{(x - 1)^2}{x}.$$
Comme $x > 0$ et $(x - 1)^2 \geqslant 0$, ce quotient est positif ou nul, donc $f(x) - 2 \geqslant 0$, c'est-à-dire $f(x) \geqslant 2$. Il y a égalité si et seulement si $(x - 1)^2 = 0$, c'est-à-dire $x = 1$.

En ajoutant $4$ à cette inégalité, on obtient pour tout $x > 0$ :
$$g(x) = f(x) + 4 \geqslant 2 + 4 = 6,$$
avec égalité pour $x = 1$. Le minimum de $g$ sur $\left]0\,;\,+\infty\right[$ est donc $6$, atteint en $x = 1$.

Contrôle : $g(1) = \dfrac{1 + 4 + 1}{1} = 6$ ; $g(2) = \dfrac{4 + 8 + 1}{2} = 6{,}5 > 6$.`,
          skills: ["Encadrement", "Minoration", "Réutilisation d'un résultat"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`On admet les résultats des questions 9 et 10. Parmi les cinq propositions suivantes sur la fonction $f$, cocher celles qui sont vraies.`,
          options: [
            r`Pour tout réel $x > 0$, $f(x) \geqslant 2$.`,
            r`$f(2) = f\left(\dfrac{1}{2}\right)$.`,
            r`Pour tout réel $x > 0$, $f(x) \leqslant 2$.`,
            r`L'équation $f(x) = 1$ admet au moins une solution dans $\left]0\,;\,+\infty\right[$.`,
            r`Pour tout réel $x \geqslant 1$, $f(x) \leqslant x + 1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : d'après la question 9, $f(x) - 2 = \dfrac{(x - 1)^2}{x} \geqslant 0$ pour tout $x > 0$, donc $f(x) \geqslant 2$. L'égalité a lieu pour $x = 1$.

- Proposition 2 (vraie) : $f(2) = 2 + \dfrac{1}{2} = \dfrac{5}{2}$ et $f\left(\dfrac{1}{2}\right) = \dfrac{1}{2} + \dfrac{1}{1/2} = \dfrac{1}{2} + 2 = \dfrac{5}{2}$. Donc $f(2) = f\left(\dfrac{1}{2}\right)$.

- Proposition 3 (fausse) : on vient de voir que $f(x) \geqslant 2$ pour tout $x > 0$, et par exemple $f(2) = 2{,}5 > 2$. La propriété « $f(x) \leqslant 2$ pour tout $x > 0$ » est donc fausse ; en réalité $f(x) = 2$ seulement pour $x = 1$.

- Proposition 4 (fausse) : comme $f(x) \geqslant 2 > 1$ pour tout réel $x > 0$, l'équation $f(x) = 1$ n'a aucune solution dans $\left]0\,;\,+\infty\right[$.

- Proposition 5 (vraie) : si $x \geqslant 1$, alors $0 < \dfrac{1}{x} \leqslant 1$, donc
$$f(x) = x + \dfrac{1}{x} \leqslant x + 1.$$

Les propositions vraies sont donc les propositions 1, 2 et 5.`,
          skills: ["Valeur absolue", "Encadrement", "Lecture d'inégalités"],
        },
      ],
    },
  ],
};

export default exam;
