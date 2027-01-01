import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres et calculs n°4.
 * Trois exercices : automatismes sur les puissances, racines et valeur absolue
 * (5 pts) ; racines carrées, quantité conjuguée et majoration (7 pts) ;
 * problème de distances sur une droite graduée réinvestissant le calcul
 * littéral et les tableaux de signes (8 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-reels-4",
  levelId: "seconde",
  chapterId: "2nde-reels",
  title: "Devoir type LLG / Henry-IV — Nombres et calculs (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur les puissances et les racines, radicaux et majoration, problème de distances sur une droite graduée réinvestissant le calcul littéral et les tableaux de signes. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Puissances",
    "Racines carrées",
    "Valeur absolue",
    "Calcul littéral",
    "Problème",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : puissances, racines et valeur absolue",
      statement: r`Cet exercice regroupe quatre automatismes de calcul. On rappelle que pour tous réels non nuls $a$ et $b$ et tous entiers relatifs $m$ et $n$ :
$$a^m \times a^n = a^{m+n}, \qquad \dfrac{a^m}{a^n} = a^{m-n}, \qquad \left(a^m\right)^n = a^{mn}, \qquad (ab)^n = a^n b^n.$$
Pour tous réels $a, b \geqslant 0$ : $\sqrt{ab} = \sqrt{a}\sqrt{b}$ et pour $x \geqslant 0$, $\sqrt{x^2} = x$. Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les cinq égalités suivantes, cocher celles qui sont vraies pour tout réel $x$ (ou tout réel $x > 0$ lorsque c'est précisé).`,
          options: [
            r`$\dfrac{2^{3} \times 2^{-5}}{2^{-4}} = 4$`,
            r`$\left(3^{-2}\right)^{3} = -3^{6}$`,
            r`$\sqrt{(-5)^{2}} = -5$`,
            r`Pour tout réel $x > 0$, $\sqrt{x^{2}} = x$.`,
            r`$\left(2 \times 10^{-3}\right)^{2} = 4 \times 10^{-6}$`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 1.5,
          solution: r`Vérifions chaque égalité.

- Égalité 1 (vraie) : $\dfrac{2^{3} \times 2^{-5}}{2^{-4}} = 2^{3 + (-5) - (-4)} = 2^{3 - 5 + 4} = 2^{2} = 4$.

- Égalité 2 (fausse) : $\left(3^{-2}\right)^{3} = 3^{-2 \times 3} = 3^{-6} = \dfrac{1}{3^{6}}$, qui est un nombre strictement positif, alors que $-3^{6}$ est strictement négatif. Les deux nombres ne peuvent pas être égaux.

- Égalité 3 (fausse) : $(-5)^{2} = 25$, donc $\sqrt{(-5)^{2}} = \sqrt{25} = 5$ et non $-5$. Une racine carrée est toujours positive ou nulle.

- Égalité 4 (vraie) : pour $x > 0$, $x$ est le nombre positif dont le carré vaut $x^{2}$, donc $\sqrt{x^{2}} = x$. Plus généralement, pour tout réel $x$, $\sqrt{x^{2}} = |x|$.

- Égalité 5 (vraie) : $\left(2 \times 10^{-3}\right)^{2} = 2^{2} \times \left(10^{-3}\right)^{2} = 4 \times 10^{-6}$.

Les égalités vraies sont les égalités 1, 4 et 5.`,
          skills: ["Puissances", "Racines carrées", "Valeur absolue"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Simplifier le nombre $C = \sqrt{75} - \sqrt{27} + \dfrac{\sqrt{20}}{\sqrt{5}}$ et donner sa valeur exacte.`,
          answer: { type: "numeric", value: 2 + 2 * Math.sqrt(3) },
          points: 1.75,
          solution: r`Transformons chaque terme pour faire apparaître un même radical.

- $75 = 25 \times 3 = 5^{2} \times 3$, donc $\sqrt{75} = 5\sqrt{3}$.
- $27 = 9 \times 3 = 3^{2} \times 3$, donc $\sqrt{27} = 3\sqrt{3}$.
- Pour le quotient, $\dfrac{\sqrt{20}}{\sqrt{5}} = \sqrt{\dfrac{20}{5}} = \sqrt{4} = 2$.

Ainsi
$$C = 5\sqrt{3} - 3\sqrt{3} + 2 = 2\sqrt{3} + 2.$$

La valeur exacte de $C$ est donc $2 + 2\sqrt{3}$ (soit environ $2 + 2 \times 1{,}732 \approx 5{,}464$).

On peut contrôler : $\sqrt{75} \approx 8{,}660$, $\sqrt{27} \approx 5{,}196$ et $\sqrt{20}/\sqrt{5} = 2$, d'où $C \approx 8{,}660 - 5{,}196 + 2 = 5{,}464$, en accord avec $2 + 2\sqrt{3}$.`,
          skills: ["Racines carrées", "Simplification", "Quotient de racines"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|2x - 1| \leqslant 7$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.75,
          solution: r`L'inéquation $|2x - 1| \leqslant 7$ équivaut à
$$-7 \leqslant 2x - 1 \leqslant 7.$$
Ajoutons $1$ à chaque membre :
$$-6 \leqslant 2x \leqslant 8.$$
Divisons par $2 > 0$, sans changer le sens des inégalités :
$$-3 \leqslant x \leqslant 4.$$

L'ensemble des solutions est donc l'intervalle $\left[-3\,;\,4\right]$. Les entiers relatifs qui appartiennent à cet intervalle sont
$$-3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3,\ 4,$$
soit $4 - (-3) + 1 = 8$ entiers.

Vérification aux bornes : pour $x = -3$, $|2 \times (-3) - 1| = |-7| = 7 \leqslant 7$ ; pour $x = 4$, $|2 \times 4 - 1| = 7 \leqslant 7$ ; pour $x = 5$, $|9| = 9 > 7$. Il y a bien $8$ entiers relatifs solutions.`,
          skills: ["Valeur absolue", "Inéquation", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Radicaux, quantité conjuguée et majoration",
      statement: r`On pose
$$a = \sqrt{9 + 4\sqrt{5}} \qquad \text{et} \qquad b = \sqrt{9 - 4\sqrt{5}}.$$
On rappelle que pour tout réel $u \geqslant 0$, $\sqrt{u^{2}} = u$, et que deux nombres positifs sont égaux si et seulement si leurs carrés sont égaux. Dans tout l'exercice, on donnera les valeurs exactes sous la forme la plus simple possible.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que $9 + 4\sqrt{5} = \left(2 + \sqrt{5}\right)^{2}$ et que $9 - 4\sqrt{5} = \left(\sqrt{5} - 2\right)^{2}$. En déduire les valeurs exactes de $a$ et $b$, puis donner la valeur exacte de $a - b$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Développons les deux carrés proposés à l'aide des identités remarquables, en utilisant $\left(\sqrt{5}\right)^{2} = 5$ :
$$\left(2 + \sqrt{5}\right)^{2} = 2^{2} + 2 \times 2 \times \sqrt{5} + \left(\sqrt{5}\right)^{2} = 4 + 4\sqrt{5} + 5 = 9 + 4\sqrt{5},$$
$$\left(\sqrt{5} - 2\right)^{2} = \left(\sqrt{5}\right)^{2} - 2 \times \sqrt{5} \times 2 + 2^{2} = 5 - 4\sqrt{5} + 4 = 9 - 4\sqrt{5}.$$

Les nombres $2 + \sqrt{5}$ et $\sqrt{5} - 2$ sont positifs : le premier est une somme de nombres positifs, et pour le second, $\sqrt{5} > \sqrt{4} = 2$ car $5 > 4$. Comme $\sqrt{u^{2}} = u$ pour $u \geqslant 0$ :
$$a = \sqrt{\left(2 + \sqrt{5}\right)^{2}} = 2 + \sqrt{5}, \qquad b = \sqrt{\left(\sqrt{5} - 2\right)^{2}} = \sqrt{5} - 2.$$

On en déduit
$$a - b = \left(2 + \sqrt{5}\right) - \left(\sqrt{5} - 2\right) = 2 + \sqrt{5} - \sqrt{5} + 2 = 4.$$

La valeur exacte de $a - b$ est donc $4$.

Remarquons que $a \approx 4{,}236$ et $b \approx 0{,}236$, donc $a - b \approx 4$ : le contrôle numérique confirme le résultat.`,
          skills: ["Racines carrées", "Identités remarquables", "Valeur absolue"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le produit $ab$, puis en déduire la valeur exacte de $a^{2} + b^{2}$.`,
          answer: { type: "numeric", value: 18, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 4, $a = 2 + \sqrt{5}$ et $b = \sqrt{5} - 2$. Leur produit fait penser à l'identité $(u + v)(u - v) = u^{2} - v^{2}$ avec $u = \sqrt{5}$ et $v = 2$ :
$$ab = \left(\sqrt{5} + 2\right)\left(\sqrt{5} - 2\right) = \left(\sqrt{5}\right)^{2} - 2^{2} = 5 - 4 = 1.$$

Calculons ensuite $a + b$ :
$$a + b = \left(2 + \sqrt{5}\right) + \left(\sqrt{5} - 2\right) = 2\sqrt{5}.$$
En élevant au carré :
$$(a + b)^{2} = \left(2\sqrt{5}\right)^{2} = 4 \times 5 = 20.$$
Or, en développant, $(a + b)^{2} = a^{2} + 2ab + b^{2}$. En remplaçant $ab$ par $1$ :
$$20 = a^{2} + 2 \times 1 + b^{2},$$
d'où
$$a^{2} + b^{2} = 20 - 2 = 18.$$

On peut vérifier directement : $a^{2} = 9 + 4\sqrt{5}$ et $b^{2} = 9 - 4\sqrt{5}$, donc $a^{2} + b^{2} = 18$. La valeur exacte cherchée est $18$.`,
          skills: ["Racines carrées", "Identités remarquables", "Calcul exact"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout réel $x \geqslant 1$, simplifier l'expression $\sqrt{x^{2} - 2x + 1} + \sqrt{x^{2} + 4x + 4}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x+1", variable: "x" },
          points: 1.75,
          solution: r`Reconnaissons deux carrés parfaits sous les racines :
$$x^{2} - 2x + 1 = (x - 1)^{2} \qquad \text{et} \qquad x^{2} + 4x + 4 = (x + 2)^{2}.$$
L'expression devient donc
$$\sqrt{(x - 1)^{2}} + \sqrt{(x + 2)^{2}} = |x - 1| + |x + 2|.$$

Pour tout réel $x \geqslant 1$ :
- $x - 1 \geqslant 0$, donc $|x - 1| = x - 1$ ;
- $x + 2 \geqslant 3 > 0$, donc $|x + 2| = x + 2$.

Ainsi
$$\sqrt{x^{2} - 2x + 1} + \sqrt{x^{2} + 4x + 4} = (x - 1) + (x + 2) = 2x + 1.$$

Contrôle pour $x = 1$ : $\sqrt{0} + \sqrt{9} = 3$ et $2 \times 1 + 1 = 3$. Pour $x = 2$ : $\sqrt{1} + \sqrt{16} = 1 + 4 = 5$ et $2 \times 2 + 1 = 5$.

L'expression simplifiée est donc $2x + 1$.`,
          skills: ["Racines carrées", "Valeur absolue", "Simplification"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les quatre affirmations suivantes concernant les nombres $a = 2 + \sqrt{5}$ et $\sqrt{20}$, laquelle est vraie ?`,
          options: [
            r`$a < \sqrt{20}$`,
            r`$a = \sqrt{20}$`,
            r`$a > \sqrt{20}$`,
            r`On ne peut pas comparer $a$ et $\sqrt{20}$ sans calculatrice.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Exprimons les deux nombres avec le même radical. D'une part, $\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$. D'autre part, $a = 2 + \sqrt{5}$. Étudions le signe de leur différence :
$$a - \sqrt{20} = \left(2 + \sqrt{5}\right) - 2\sqrt{5} = 2 - \sqrt{5}.$$

Or $\sqrt{5} > \sqrt{4} = 2$ car $5 > 4$, donc $2 - \sqrt{5} < 0$. Ainsi $a - \sqrt{20} < 0$, c'est-à-dire
$$a < \sqrt{20}.$$

On peut aussi comparer les carrés, les deux nombres étant positifs :
$$a^{2} = \left(2 + \sqrt{5}\right)^{2} = 9 + 4\sqrt{5} \approx 17{,}944, \qquad \left(\sqrt{20}\right)^{2} = 20.$$
Comme $a^{2} < 20$ et que les deux nombres sont positifs, $a < \sqrt{20}$.

La bonne réponse est donc la première proposition : $a < \sqrt{20}$. Les deux nombres ne sont pas égaux (sinon $2 - \sqrt{5}$ serait nul, ce qui est faux), et la comparaison est parfaitement possible sans calculatrice.`,
          skills: ["Racines carrées", "Comparaison", "Quantité conjuguée"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : distances sur une droite graduée",
      statement: r`Sur une droite graduée d'origine $O$, on considère les points $A$, $B$ et $C$ d'abscisses respectives $-2$, $1$ et $5$. Pour tout réel $x$, on note $M$ le point d'abscisse $x$ et on pose
$$f(x) = MA + MB + MC.$$
On rappelle que si deux points ont pour abscisses $u$ et $v$, alors la distance entre ces points vaut $|u - v|$. L'objectif est de déterminer la valeur minimale de $f(x)$ lorsque $x$ décrit $\mathbb{R}$, et les abscisses $x$ pour lesquelles ce minimum est atteint. On pourra s'appuyer sur un tableau de signes des expressions $x + 2$, $x - 1$ et $x - 5$, comme dans le chapitre sur le calcul littéral.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout réel $x \geqslant 5$, exprimer $f(x)$ sans valeur absolue, en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x-4", variable: "x" },
          points: 1.5,
          solution: r`Exprimons d'abord $f(x)$ à l'aide de valeurs absolues. Les distances sont :
$$MA = |x - (-2)| = |x + 2|, \qquad MB = |x - 1|, \qquad MC = |x - 5|,$$
donc
$$f(x) = |x + 2| + |x - 1| + |x - 5|.$$

Pour tout réel $x \geqslant 5$ :
- $x + 2 \geqslant 7 > 0$, donc $|x + 2| = x + 2$ ;
- $x - 1 \geqslant 4 > 0$, donc $|x - 1| = x - 1$ ;
- $x - 5 \geqslant 0$, donc $|x - 5| = x - 5$.

En additionnant :
$$f(x) = (x + 2) + (x - 1) + (x - 5) = 3x - 4.$$

Contrôle pour $x = 5$ : $MA = 7$, $MB = 4$, $MC = 0$, donc $f(5) = 11$ ; or $3 \times 5 - 4 = 11$. Pour $x = 6$ : $f(6) = 8 + 5 + 1 = 14$ et $3 \times 6 - 4 = 14$.

Pour $x \geqslant 5$, on a donc $f(x) = 3x - 4$.`,
          skills: ["Valeur absolue", "Distance", "Expression littérale"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout réel $x \leqslant -2$, exprimer $f(x)$ sans valeur absolue, en fonction de $x$.`,
          answer: { type: "expression", expected: "-3*x+4", variable: "x" },
          points: 1.5,
          solution: r`On sait que $f(x) = |x + 2| + |x - 1| + |x - 5|$. Pour tout réel $x \leqslant -2$ :
- $x + 2 \leqslant 0$, donc $|x + 2| = -(x + 2) = -x - 2$ ;
- $x - 1 \leqslant -3 < 0$, donc $|x - 1| = -(x - 1) = -x + 1$ ;
- $x - 5 \leqslant -7 < 0$, donc $|x - 5| = -(x - 5) = -x + 5$.

En additionnant :
$$f(x) = (-x - 2) + (-x + 1) + (-x + 5) = -3x + 4.$$

Contrôle pour $x = -2$ : $MA = 0$, $MB = 3$, $MC = 7$, donc $f(-2) = 10$ ; or $-3 \times (-2) + 4 = 10$. Pour $x = -3$ : $f(-3) = 1 + 4 + 8 = 13$ et $-3 \times (-3) + 4 = 13$.

Pour $x \leqslant -2$, on a donc $f(x) = -3x + 4$.`,
          skills: ["Valeur absolue", "Distance", "Expression littérale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Montrer que pour tout réel $x \in \left[-2\,;\,1\right]$, on a $f(x) = 8 - x$, et que pour tout réel $x \in \left[1\,;\,5\right]$, on a $f(x) = x + 6$. En déduire la valeur minimale de $f(x)$ lorsque $x$ décrit $\mathbb{R}$.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 2.25,
          solution: r`Reprenons $f(x) = |x + 2| + |x - 1| + |x - 5|$ et étudions le signe de chaque expression selon la position de $x$.

**Cas $x \in \left[-2\,;\,1\right]$.** Alors $x + 2 \geqslant 0$, $x - 1 \leqslant 0$ et $x - 5 \leqslant -4 < 0$. Donc
$$f(x) = (x + 2) + (1 - x) + (5 - x) = 8 - x.$$
Sur $\left[-2\,;\,1\right]$, l'expression $8 - x$ décroît : elle vaut $10$ en $x = -2$ et $7$ en $x = 1$. Donc $7 \leqslant f(x) \leqslant 10$ sur cet intervalle.

**Cas $x \in \left[1\,;\,5\right]$.** Alors $x + 2 > 0$, $x - 1 \geqslant 0$ et $x - 5 \leqslant 0$. Donc
$$f(x) = (x + 2) + (x - 1) + (5 - x) = x + 6.$$
Sur $\left[1\,;\,5\right]$, l'expression $x + 6$ croît : elle vaut $7$ en $x = 1$ et $11$ en $x = 5$. Donc $7 \leqslant f(x) \leqslant 11$ sur cet intervalle.

**Cas extérieurs.** D'après la question 8, pour $x \geqslant 5$, $f(x) = 3x - 4 \geqslant 3 \times 5 - 4 = 11$. D'après la question 9, pour $x \leqslant -2$, $f(x) = -3x + 4 \geqslant -3 \times (-2) + 4 = 10$.

**Bilan.** Pour tout réel $x$, on a $f(x) \geqslant 7$, avec égalité si et seulement si $x = 1$ (c'est le seul point commun aux deux intervalles où $f$ vaut $7$). La valeur minimale de $f$ sur $\mathbb{R}$ est donc $7$, atteinte en $x = 1$.

Interprétation géométrique : quand $M$ est en $B$ (abscisse $1$), $f(1) = BA + BB + BC = 3 + 0 + 4 = 7$. C'est bien la valeur trouvée : $7$.`,
          skills: ["Valeur absolue", "Disjonction de cas", "Minimum", "Tableau de signes"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour tout réel $x$, on pose maintenant $g(x) = MA + 2MB = |x + 2| + 2|x - 1|$. En procédant comme à la question précédente, c'est-à-dire en distinguant les cas $x \leqslant -2$, $-2 \leqslant x \leqslant 1$ et $x \geqslant 1$, déterminer la valeur minimale de $g(x)$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2.75,
          solution: r`Étudions $g(x) = |x + 2| + 2|x - 1|$ sur chacun des trois intervalles déterminés par les points d'abscisses $-2$ et $1$.

**Cas $x \leqslant -2$.** Alors $x + 2 \leqslant 0$ et $x - 1 \leqslant -3 < 0$, donc
$$g(x) = -(x + 2) + 2(1 - x) = -x - 2 + 2 - 2x = -3x.$$
Comme $x \leqslant -2$, on a $-3x \geqslant 6$, avec égalité en $x = -2$. Donc $g(x) \geqslant 6$ sur cet intervalle.

**Cas $-2 \leqslant x \leqslant 1$.** Alors $x + 2 \geqslant 0$ et $x - 1 \leqslant 0$, donc
$$g(x) = (x + 2) + 2(1 - x) = x + 2 + 2 - 2x = 4 - x.$$
Sur $\left[-2\,;\,1\right]$, l'expression $4 - x$ décroît : elle vaut $6$ en $x = -2$ et $3$ en $x = 1$. Donc $3 \leqslant g(x) \leqslant 6$ sur cet intervalle, avec égalité $g(x) = 3$ seulement en $x = 1$.

**Cas $x \geqslant 1$.** Alors $x + 2 > 0$ et $x - 1 \geqslant 0$, donc
$$g(x) = (x + 2) + 2(x - 1) = x + 2 + 2x - 2 = 3x.$$
Comme $x \geqslant 1$, on a $3x \geqslant 3$, avec égalité en $x = 1$. Donc $g(x) \geqslant 3$ sur cet intervalle.

**Bilan.** Dans tous les cas, $g(x) \geqslant 3$, et l'égalité $g(x) = 3$ est atteinte pour $x = 1$ (on vérifie directement : $g(1) = |3| + 2 \times 0 = 3$). La valeur minimale de $g$ sur $\mathbb{R}$ est donc $3$, atteinte en $x = 1$.

Interprétation géométrique : en $M = B$, $g(1) = BA + 2BB = 3$. Le point $B$ « pèse » deux fois plus que $A$, ce qui explique que le minimum soit atteint en $B$ et vaille $BA = 3$.`,
          skills: ["Valeur absolue", "Disjonction de cas", "Minimum", "Majoration et minoration"],
        },
      ],
    },
  ],
};

export default exam;
