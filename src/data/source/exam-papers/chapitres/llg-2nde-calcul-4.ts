import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul littéral et équations n°4.
 * Trois exercices : automatismes réinvestissant les nombres et calculs (5 pts) ;
 * équations, inéquations et valeur absolue (6 pts) ; problème d'aire minimale
 * d'un carré inscrit dans un carré (9 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-calcul-4",
  levelId: "seconde",
  chapterId: "2nde-calcul",
  title: "Devoir type LLG / Henry-IV — Calcul littéral et équations (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes réinvestissant puissances, racines carrées et valeur absolue, équations et inéquations avec valeur absolue, problème d'aire minimale d'un carré inscrit dans un carré. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul littéral",
    "Valeur absolue",
    "Racines carrées",
    "Inéquations",
    "Problème",
    "Réinvestissement",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : calcul littéral, racines et valeur absolue",
      statement: r`Cet exercice réinvestit les nombres et calculs de Seconde. On rappelle que pour tout réel $x$, $\sqrt{x^2} = |x|$, et que pour tous réels $a \geqslant 0$ et $b > 0$, $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$. Pour tous réels $a$ et $b$, on dispose aussi des identités remarquables :
$$(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad (a - b)(a + b) = a^2 - b^2.$$
Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Cinq affirmations sont proposées ci-dessous. Après les avoir justifiées, cocher celles qui sont vraies pour toutes les valeurs des réels considérés.`,
          options: [
            r`Pour tout réel $x$, $(x - 3)^2 = x^2 - 6x + 9$.`,
            r`Pour tout réel $x$, $\sqrt{x^2} = x$.`,
            r`Pour tous réels $a \geqslant 0$ et $b > 0$, $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.`,
            r`Pour tout réel $x$, $|x - 2| = x - 2$.`,
            r`Pour tous réels $a$ et $b$, $(a - b)(a + b) = a^2 - b^2$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Examinons chaque affirmation.

- Affirmation 1 (vraie) : c'est l'identité $(a - b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 3$.

- Affirmation 2 (fausse) : pour tout réel $x$, $\sqrt{x^2} = |x|$. Par exemple, pour $x = -4$, $\sqrt{(-4)^2} = \sqrt{16} = 4 \neq -4$.

- Affirmation 3 (vraie) : c'est la propriété du quotient de deux racines carrées, valable pour $a \geqslant 0$ et $b > 0$.

- Affirmation 4 (fausse) : $|x - 2|$ vaut $x - 2$ seulement lorsque $x \geqslant 2$. Pour $x = 0$, $|0 - 2| = 2$ alors que $x - 2 = -2$.

- Affirmation 5 (vraie) : c'est l'identité $(a - b)(a + b) = a^2 - b^2$ pour tous réels $a$ et $b$.

Les affirmations vraies sont les affirmations 1, 3 et 5.`,
          skills: ["Identités remarquables", "Racines carrées", "Valeur absolue", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer et donner la valeur exacte, sous la forme d'un entier, de $C = \left(\sqrt{7} - \sqrt{3}\right)^2 + 2\sqrt{21}$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Développons le carré avec l'identité $(a - b)^2 = a^2 - 2ab + b^2$, en utilisant $\left(\sqrt{7}\right)^2 = 7$ et $\left(\sqrt{3}\right)^2 = 3$ :
$$\left(\sqrt{7} - \sqrt{3}\right)^2 = 7 - 2\sqrt{7}\,\sqrt{3} + 3 = 10 - 2\sqrt{21}.$$
En ajoutant $2\sqrt{21}$ :
$$C = 10 - 2\sqrt{21} + 2\sqrt{21} = 10.$$
La valeur exacte de $C$ est donc $10$. Contrôle numérique : $\sqrt{7} - \sqrt{3} \approx 0{,}914$, son carré vaut environ $0{,}835$, et $2\sqrt{21} \approx 9{,}165$, d'où $C \approx 10$.`,
          skills: ["Identités remarquables", "Racines carrées", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|3x + 2| < 8$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2,
          solution: r`L'inéquation $|3x + 2| < 8$ signifie que la distance entre $3x + 2$ et $0$ est strictement inférieure à $8$. Elle équivaut donc à
$$-8 < 3x + 2 < 8.$$
Retranchons $2$ à chaque membre :
$$-10 < 3x < 6.$$
Divisons par $3 > 0$, sans changer le sens des inégalités :
$$-\dfrac{10}{3} < x < 2.$$
Or $-\dfrac{10}{3} = -3 - \dfrac{1}{3} \approx -3{,}33$. Les entiers relatifs compris strictement entre $-3{,}33$ et $2$ sont
$$-3,\ -2,\ -1,\ 0,\ 1,$$
soit $5$ entiers solutions.

Vérification : pour $x = -3$, $|3 \times (-3) + 2| = |-7| = 7 < 8$ ; pour $x = 1$, $|5| = 5 < 8$ ; pour $x = 2$, $|8| = 8$ n'est pas strictement inférieur à $8$ ; pour $x = -4$, $|-10| = 10 > 8$.`,
          skills: ["Valeur absolue", "Inéquation", "Intervalles", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations, inéquations et valeur absolue",
      statement: r`Dans cet exercice, on résout une équation avec valeur absolue, une inéquation quotient, on simplifie une expression contenant une racine carrée et une valeur absolue, puis on résout une inéquation avec valeur absolue. On rappelle que pour tous réels $u$ et $r$ avec $r \geqslant 0$ :
$$|u| \leqslant r \iff -r \leqslant u \leqslant r.$$
Les ensembles de solutions seront donnés sous forme d'intervalles.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x + 3| = 3x - 5$, puis donner sa solution.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par une condition nécessaire : une valeur absolue étant positive ou nulle, le second membre doit vérifier
$$3x - 5 \geqslant 0 \iff x \geqslant \dfrac{5}{3}.$$
Sous cette condition, $|x + 3| = 3x - 5$ équivaut à
$$x + 3 = 3x - 5 \qquad \text{ou} \qquad x + 3 = -(3x - 5).$$
- Premier cas : $x + 3 = 3x - 5$ donne $8 = 2x$, soit $x = 4$. Or $4 \geqslant \dfrac{5}{3}$, donc cette valeur convient.
- Second cas : $x + 3 = -3x + 5$ donne $4x = 2$, soit $x = \dfrac{1}{2}$. Mais $\dfrac{1}{2} < \dfrac{5}{3}$, donc le second membre $3x - 5$ serait négatif : cette valeur ne convient pas.

L'ensemble des solutions est donc $S = \{4\}$. Vérification : $|4 + 3| = 7$ et $3 \times 4 - 5 = 7$. La solution est $x = 4$.`,
          skills: ["Valeur absolue", "Équation", "Condition de signe", "Disjonction de cas"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{x - 1}{x + 3} \leqslant 0$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Le quotient n'est défini que si $x + 3 \neq 0$, c'est-à-dire $x \neq -3$. Étudions le signe du numérateur et du dénominateur :
- pour $x < -3$ : le numérateur $x - 1$ est négatif et le dénominateur $x + 3$ aussi, donc le quotient est positif ;
- pour $-3 < x < 1$ : le numérateur est négatif et le dénominateur positif, donc le quotient est négatif ;
- pour $x \geqslant 1$ : le numérateur est positif ou nul et le dénominateur positif, donc le quotient est positif ou nul, nul en $x = 1$.

L'ensemble des solutions est donc $S = \left]-3\,;\,1\right]$. Les entiers relatifs qui appartiennent à cet intervalle sont $-2$, $-1$, $0$ et $1$, soit $4$ entiers solutions.`,
          skills: ["Inéquation quotient", "Tableau de signes", "Valeur interdite", "Dénombrement"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout réel $x \geqslant 5$, simplifier l'expression $\sqrt{x^2 - 4x + 4} + |x - 5|$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-7", variable: "x" },
          points: 1.75,
          solution: r`Reconnaissons un carré parfait sous la racine :
$$x^2 - 4x + 4 = (x - 2)^2.$$
Ainsi, pour tout réel $x$, $\sqrt{x^2 - 4x + 4} = \sqrt{(x - 2)^2} = |x - 2|$. L'expression devient
$$|x - 2| + |x - 5|.$$
Pour tout réel $x \geqslant 5$ :
- $x - 2 \geqslant 3 > 0$, donc $|x - 2| = x - 2$ ;
- $x - 5 \geqslant 0$, donc $|x - 5| = x - 5$.

En additionnant :
$$\sqrt{x^2 - 4x + 4} + |x - 5| = (x - 2) + (x - 5) = 2x - 7.$$
Contrôle pour $x = 5$ : $\sqrt{25 - 20 + 4} + |0| = \sqrt{9} = 3$ et $2 \times 5 - 7 = 3$. Pour $x = 7$ : $\sqrt{49 - 28 + 4} + 2 = \sqrt{25} + 2 = 7$ et $2 \times 7 - 7 = 7$. L'expression simplifiée est donc $2x - 7$.`,
          skills: ["Racines carrées", "Valeur absolue", "Identités remarquables", "Simplification"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x - 2| \leqslant 3$. L'ensemble des solutions est :`,
          options: [
            r`$\left[-1\,;\,5\right]$`,
            r`$\left]-1\,;\,5\right[$`,
            r`$\left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[$`,
            r`$\left[-5\,;\,1\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`L'inéquation $|x - 2| \leqslant 3$ signifie que la distance entre $x$ et $2$ est inférieure ou égale à $3$. Elle équivaut à
$$-3 \leqslant x - 2 \leqslant 3.$$
En ajoutant $2$ à chaque membre :
$$-1 \leqslant x \leqslant 5.$$
Les inégalités étant larges, les bornes $-1$ et $5$ conviennent : pour $x = -1$, $|-1 - 2| = 3 \leqslant 3$ ; pour $x = 5$, $|5 - 2| = 3 \leqslant 3$. L'ensemble des solutions est donc $\left[-1\,;\,5\right]$, ce qui est la première proposition.`,
          skills: ["Valeur absolue", "Inéquation", "Intervalles"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : aire minimale d'un carré inscrit",
      statement: r`On considère un carré $ABCD$ de côté $8$ cm. Sur les côtés $[AB]$, $[BC]$, $[CD]$ et $[DA]$, on place respectivement les points $M$, $N$, $P$ et $Q$ tels que
$$AM = BN = CP = DQ = x,$$
où $x$ est un réel vérifiant $0 \leqslant x \leqslant 8$ (les longueurs sont exprimées en centimètres). On admet que le quadrilatère $MNPQ$ est un carré. On note $A(x)$ l'aire de $MNPQ$, en cm$^2$. Le triangle $MBN$ est rectangle en $B$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Exprimer $MN^2$ en fonction de $x$, sous forme développée et réduite.`,
          answer: { type: "expression", expected: "2*x^2-16*x+64", variable: "x" },
          points: 2,
          solution: r`Le point $M$ appartient au segment $[AB]$ et $AM = x$, donc
$$MB = AB - AM = 8 - x.$$
Le point $N$ appartient à $[BC]$ et $BN = x$. Le triangle $MBN$ est rectangle en $B$, car $ABCD$ est un carré. D'après le théorème de Pythagore :
$$MN^2 = MB^2 + BN^2 = (8 - x)^2 + x^2.$$
Développons $(8 - x)^2$ avec $(a - b)^2 = a^2 - 2ab + b^2$ :
$$(8 - x)^2 = 64 - 16x + x^2.$$
Ainsi
$$MN^2 = 64 - 16x + x^2 + x^2 = 2x^2 - 16x + 64.$$
Contrôle pour $x = 0$ : $M = A$, $N = B$, donc $MN^2 = AB^2 = 64$, et la formule donne $64$. Pour $x = 4$ : $MB = 4$, $BN = 4$, $MN^2 = 16 + 16 = 32$, et $2 \times 16 - 64 + 64 = 32$.`,
          skills: ["Théorème de Pythagore", "Développement", "Identités remarquables", "Géométrie"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que $MN^2 = 2(x - 4)^2 + 32$. En déduire la valeur minimale de l'aire $A(x)$ de $MNPQ$ sur $\left[0\,;\,8\right]$.`,
          answer: { type: "numeric", value: 32, tolerance: 0 },
          points: 2.25,
          solution: r`Développons l'expression proposée :
$$2(x - 4)^2 + 32 = 2\left(x^2 - 8x + 16\right) + 32 = 2x^2 - 16x + 32 + 32 = 2x^2 - 16x + 64.$$
Or, d'après la question 8, $MN^2 = 2x^2 - 16x + 64$. On a donc bien
$$MN^2 = 2(x - 4)^2 + 32.$$

Comme $MNPQ$ est un carré de côté $MN$, son aire vaut $A(x) = MN^2$. Pour tout réel $x$, $(x - 4)^2 \geqslant 0$, donc $2(x - 4)^2 \geqslant 0$ et
$$A(x) = 2(x - 4)^2 + 32 \geqslant 32.$$
L'égalité $A(x) = 32$ a lieu lorsque $(x - 4)^2 = 0$, c'est-à-dire $x = 4$. Cette valeur appartient bien à $\left[0\,;\,8\right]$.

La valeur minimale de l'aire de $MNPQ$ est donc $32$ cm$^2$, atteinte pour $x = 4$ (le carré inscrit a alors pour côté $\sqrt{32} = 4\sqrt{2}$ cm).`,
          skills: ["Identités remarquables", "Minoration", "Aire minimale", "Géométrie"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer les valeurs de $x$ pour lesquelles l'aire de $MNPQ$ est égale à $40$ cm$^2$, puis donner la somme de ces valeurs.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 2.25,
          solution: r`La condition $A(x) = 40$ s'écrit, d'après la question 9 :
$$2(x - 4)^2 + 32 = 40.$$
Retranchons $32$ puis divisons par $2$ :
$$2(x - 4)^2 = 8 \iff (x - 4)^2 = 4.$$
Un réel $u$ vérifie $u^2 = 4$ si et seulement si $u = 2$ ou $u = -2$. Ainsi
$$x - 4 = 2 \qquad \text{ou} \qquad x - 4 = -2,$$
c'est-à-dire $x = 6$ ou $x = 2$. Ces deux valeurs appartiennent à $\left[0\,;\,8\right]$, donc elles conviennent toutes les deux.

La somme de ces valeurs vaut $6 + 2 = 8$.

Vérification : pour $x = 2$, $A(2) = 2(2 - 4)^2 + 32 = 2 \times 4 + 32 = 40$ cm$^2$ ; pour $x = 6$, $A(6) = 2(2)^2 + 32 = 40$ cm$^2$.`,
          skills: ["Équation carrée", "x² = a", "Réutilisation d'un résultat", "Géométrie"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Résoudre sur $\left[0\,;\,8\right]$ l'inéquation $A(x) \leqslant 40$, puis déterminer le nombre de valeurs entières de $x$ solutions.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2.5,
          solution: r`D'après la question 9, $A(x) = 2(x - 4)^2 + 32$. L'inéquation $A(x) \leqslant 40$ devient
$$2(x - 4)^2 + 32 \leqslant 40 \iff 2(x - 4)^2 \leqslant 8 \iff (x - 4)^2 \leqslant 4.$$
Or, pour tous réels $u$ et $r \geqslant 0$, $u^2 \leqslant r^2$ équivaut à $-r \leqslant u \leqslant r$. Ici $r = 2$ et $u = x - 4$, donc
$$-2 \leqslant x - 4 \leqslant 2.$$
En ajoutant $4$ à chaque membre :
$$2 \leqslant x \leqslant 6.$$
Comme l'intervalle $\left[2\,;\,6\right]$ est inclus dans $\left[0\,;\,8\right]$, l'ensemble des solutions sur $\left[0\,;\,8\right]$ est $\left[2\,;\,6\right]$.

Les valeurs entières de $x$ solutions sont $2$, $3$, $4$, $5$ et $6$, soit $5$ valeurs.

Vérification : pour $x = 2$, $A(2) = 40 \leqslant 40$ ; pour $x = 3$, $A(3) = 2 \times 1 + 32 = 34 \leqslant 40$ ; pour $x = 1$, $A(1) = 2 \times 9 + 32 = 50 > 40$.`,
          skills: ["Inéquation avec un carré", "x² ≤ a", "Intervalles", "Dénombrement"],
        },
      ],
    },
  ],
};

export default exam;
