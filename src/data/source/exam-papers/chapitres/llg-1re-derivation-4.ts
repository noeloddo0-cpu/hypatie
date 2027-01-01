import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et tangentes n°4.
 * Problème de synthèse en trois exercices : réinvestissement du second degré
 * et tangentes passant par l'origine (6,25 pts) ; fonction rationnelle,
 * variations et intersection avec sa tangente (6,75 pts) ; famille de cubiques
 * paramétrée par m et nombre de solutions de f_m(x) = 0 (7 pts).
 * Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-derivation-4",
  levelId: "premiere",
  chapterId: "1re-derivation",
  title: "Devoir type LLG / Henry-IV — Dérivation et tangentes (1re spé) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement du second degré et tangentes passant par l'origine, fonction rationnelle et intersection avec sa tangente, famille de cubiques paramétrée et nombre de solutions. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Tangentes",
    "Fonction rationnelle",
    "Paramètre",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Second degré et tangentes passant par l'origine",
      statement: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par
$$f(x) = x^2 - 3x + 4.$$
On note $\mathcal{P}$ sa courbe représentative (une parabole) dans un repère orthonormé du plan, et $O(0\,;\,0)$ l'origine du repère. Cet exercice réinvestit le chapitre sur le second degré : forme canonique, minimum et discriminant.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout réel $x$, $f(x) = \left(x - \dfrac{3}{2}\right)^2 + \dfrac{7}{4}$. En déduire la valeur exacte du minimum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 1.75, tolerance: 0 },
          points: 1.5,
          solution: r`Développons $\left(x - \dfrac{3}{2}\right)^2$ à l'aide de l'identité $(a - b)^2 = a^2 - 2ab + b^2$ :
$$\left(x - \dfrac{3}{2}\right)^2 = x^2 - 2 \times x \times \dfrac{3}{2} + \left(\dfrac{3}{2}\right)^2 = x^2 - 3x + \dfrac{9}{4}.$$
En ajoutant $\dfrac{7}{4}$, il vient
$$\left(x - \dfrac{3}{2}\right)^2 + \dfrac{7}{4} = x^2 - 3x + \dfrac{9}{4} + \dfrac{7}{4} = x^2 - 3x + \dfrac{16}{4} = x^2 - 3x + 4 = f(x).$$
Ainsi, pour tout réel $x$, $f(x) = \left(x - \dfrac{3}{2}\right)^2 + \dfrac{7}{4}$.

Pour tout réel $x$, le carré $\left(x - \dfrac{3}{2}\right)^2$ est positif ou nul, donc
$$f(x) \geqslant \dfrac{7}{4},$$
avec égalité si et seulement si $x - \dfrac{3}{2} = 0$, c'est-à-dire $x = \dfrac{3}{2}$. Le minimum de $f$ sur $\mathbb{R}$ est donc atteint en $x = \dfrac{3}{2}$ et vaut
$$\dfrac{7}{4} = 1{,}75.$$
On peut aussi retrouver ce résultat en dérivant : $f'(x) = 2x - 3$ s'annule en $x = \dfrac{3}{2}$ et change de signe (négatif puis positif), ce qui confirme un minimum, de valeur $f\left(\dfrac{3}{2}\right) = \dfrac{7}{4}$. En particulier, $f(x) > 0$ pour tout réel $x$.`,
          skills: ["Forme canonique", "Minimum", "Second degré", "Identités remarquables"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-3", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est une fonction polynôme du second degré, donc dérivable sur $\mathbb{R}$. En dérivant terme à terme :
$$f'(x) = (x^2)' - (3x)' + (4)' = 2x - 3.$$
On vérifie que $f'(x) = 0 \iff x = \dfrac{3}{2}$, ce qui coïncide avec l'abscisse du minimum trouvée à la question précédente. L'expression demandée est
$$f'(x) = 2x - 3.$$`,
          skills: ["Dérivée d'un polynôme", "Calcul de dérivée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $t$ un réel et $M$ le point de $\mathcal{P}$ d'abscisse $t$. Montrer que la tangente à $\mathcal{P}$ en $M$ a pour équation $y = (2t - 3)x + 4 - t^2$. Déterminer les réels $t$ tels que cette tangente passe par l'origine $O$, puis donner le plus petit de ces réels.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.75,
          solution: r`Le point $M$ de $\mathcal{P}$ d'abscisse $t$ a pour coordonnées $\left(t\,;\,t^2 - 3t + 4\right)$. La tangente en $M$ a pour équation
$$y = f'(t)(x - t) + f(t) = (2t - 3)(x - t) + \left(t^2 - 3t + 4\right).$$
Développons :
$$(2t - 3)(x - t) = (2t - 3)x - 2t^2 + 3t.$$
En ajoutant $t^2 - 3t + 4$, les termes $3t$ et $-3t$ s'annulent :
$$y = (2t - 3)x - 2t^2 + 3t + t^2 - 3t + 4 = (2t - 3)x + 4 - t^2.$$
La tangente en $M$ a donc bien pour équation $y = (2t - 3)x + 4 - t^2$.

Cette tangente passe par $O(0\,;\,0)$ si et seulement si $4 - t^2 = 0$, c'est-à-dire
$$t^2 = 4 \iff t = 2 \ \text{ou}\ t = -2.$$
Il y a donc deux tangentes à $\mathcal{P}$ issues de l'origine, correspondant aux points de contact d'abscisses $-2$ et $2$. Le plus petit de ces réels est
$$t = -2.$$
Vérification : pour $t = -2$, $f(-2) = 4 + 6 + 4 = 14$ et la tangente a pour équation $y = -7(x + 2) + 14 = -7x$, qui passe par $O$. Pour $t = 2$, $f(2) = 4 - 6 + 4 = 2$ et la tangente a pour équation $y = 1(x - 2) + 2 = x$, qui passe aussi par $O$.`,
          skills: ["Tangente", "Point extérieur", "Équation du second degré", "Second degré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Quelles sont les équations des deux tangentes à $\mathcal{P}$ issues de l'origine $O$ ?`,
          options: [
            r`$y = x$ et $y = -7x$`,
            r`$y = -x$ et $y = 7x$`,
            r`$y = 2x$ et $y = -4x$`,
            r`$y = x - 4$ et $y = -7x + 28$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question précédente, les points de contact ont pour abscisses $t = 2$ et $t = -2$, et la tangente en $M_t$ a pour équation $y = (2t - 3)x + 4 - t^2$.

- Pour $t = 2$ : le coefficient directeur vaut $2 \times 2 - 3 = 1$ et l'ordonnée à l'origine vaut $4 - 2^2 = 0$, donc la tangente est $y = x$.
- Pour $t = -2$ : le coefficient directeur vaut $2 \times (-2) - 3 = -7$ et l'ordonnée à l'origine vaut $4 - (-2)^2 = 0$, donc la tangente est $y = -7x$.

Les deux tangentes issues de $O$ sont donc $y = x$ et $y = -7x$.

Analysons les autres propositions :
- $y = -x$ et $y = 7x$ ont les coefficients directeurs opposés des bons : elles ne sont pas tangentes à $\mathcal{P}$ (par exemple $x^2 - 3x + 4 = -x \iff x^2 - 2x + 4 = 0$, de discriminant $4 - 16 = -12 < 0$ : aucun point commun) ;
- $y = 2x$ et $y = -4x$ passent par $O$ mais ne sont pas tangentes : $x^2 - 3x + 4 = 2x \iff x^2 - 5x + 4 = 0$, qui admet deux racines distinctes $1$ et $4$ (la droite coupe la parabole en deux points) ;
- $y = x - 4$ et $y = -7x + 28$ ne passent pas par $O$ : leur ordonnée à l'origine est non nulle.

La bonne réponse est la première proposition.`,
          skills: ["Tangente", "Équation réduite", "Second degré", "Discriminant"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Fonction rationnelle, extremums et intersection avec une tangente",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \dfrac{x}{x^2 + 4}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé, et $T$ la tangente à $\mathcal{C}_f$ au point d'abscisse $1$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(4-x^2)/(x^2+4)^2", variable: "x" },
          points: 2,
          solution: r`Écrivons $f = \dfrac{u}{v}$ avec $u(x) = x$ et $v(x) = x^2 + 4$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, avec $u'(x) = 1$ et $v'(x) = 2x$. De plus, pour tout réel $x$,
$$v(x) = x^2 + 4 \geqslant 4 > 0,$$
donc $v$ ne s'annule jamais sur $\mathbb{R}$ : $f$ est dérivable sur $\mathbb{R}$ comme quotient de fonctions dérivables dont le dénominateur ne s'annule pas.

Pour tout réel $x$,
$$f'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{1 \times (x^2 + 4) - x \times 2x}{(x^2 + 4)^2} = \dfrac{x^2 + 4 - 2x^2}{(x^2 + 4)^2} = \dfrac{4 - x^2}{(x^2 + 4)^2}.$$
On peut factoriser le numérateur : $4 - x^2 = (2 - x)(2 + x)$. L'expression demandée est
$$f'(x) = \dfrac{4 - x^2}{(x^2 + 4)^2}.$$`,
          skills: ["Dérivée d'un quotient", "Calcul de dérivée", "Factorisation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Étudier le signe de $f'(x)$, dresser le tableau de variations de $f$, puis déterminer les extremums globaux de $f$ sur $\mathbb{R}$. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $[-2\,;\,2]$.`,
            r`$f$ admet un maximum global égal à $\dfrac{1}{4}$ sur $\mathbb{R}$.`,
            r`$f$ est strictement croissante sur $]2\,;\,+\infty[$.`,
            r`$f(0) = 0$ est le minimum global de $f$ sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $-\dfrac{1}{4} \leqslant f(x) \leqslant \dfrac{1}{4}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2.25,
          solution: r`Pour tout réel $x$, le dénominateur $(x^2 + 4)^2$ est strictement positif. Le signe de $f'(x)$ est donc celui de $4 - x^2 = (2 - x)(2 + x)$ :
- si $x < -2$, alors $2 - x > 0$ et $2 + x < 0$, donc $f'(x) < 0$ ;
- si $x = -2$ ou $x = 2$, $f'(x) = 0$ ;
- si $-2 < x < 2$, alors $2 - x > 0$ et $2 + x > 0$, donc $f'(x) > 0$ ;
- si $x > 2$, alors $2 - x < 0$ et $2 + x > 0$, donc $f'(x) < 0$.

Calculons les valeurs de $f$ aux points remarquables :
$$f(-2) = \dfrac{-2}{4 + 4} = -\dfrac{1}{4}, \qquad f(0) = 0, \qquad f(2) = \dfrac{2}{4 + 4} = \dfrac{1}{4}.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccccc}
x & -\infty & & -2 & & 2 & & +\infty \\ \hline
f'(x) & & - & 0 & + & 0 & - & \\ \hline
f(x) & 0 & \searrow & -\dfrac{1}{4} & \nearrow & \dfrac{1}{4} & \searrow & 0
\end{array}$$
(On vérifie que $f(x)$ tend vers $0$ lorsque $x$ tend vers $+\infty$ ou $-\infty$ : pour $x \neq 0$, $f(x) = \dfrac{1}{x + \frac{4}{x}}$.)

Ainsi, $f$ est strictement décroissante sur $\left]-\infty\,;\,-2\right]$, strictement croissante sur $[-2\,;\,2]$, strictement décroissante sur $[2\,;\,+\infty[$. Le minimum global de $f$ sur $\mathbb{R}$ est $-\dfrac{1}{4}$, atteint en $x = -2$, et son maximum global est $\dfrac{1}{4}$, atteint en $x = 2$. On a donc $-\dfrac{1}{4} \leqslant f(x) \leqslant \dfrac{1}{4}$ pour tout réel $x$.

Analysons les propositions :
- la première est vraie : $f' > 0$ sur $\left]-2\,;\,2\right[$ ;
- la deuxième est vraie : le maximum global vaut $f(2) = \dfrac{1}{4}$ ;
- la troisième est fausse : sur $\left]2\,;\,+\infty\right[$, $f' < 0$, donc $f$ est strictement décroissante ;
- la quatrième est fausse : $f(0) = 0$ n'est pas le minimum global, puisque $f(-2) = -\dfrac{1}{4} < 0$ ; en $0$, $f$ est simplement croissante (point d'inflexion de la courbe) ;
- la cinquième est vraie, d'après les extremums globaux.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums globaux", "Tableau de variations"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point d'abscisse $1$. Donner la valeur exacte de son ordonnée à l'origine (sous forme de fraction irréductible ou de nombre décimal exact).`,
          answer: { type: "numeric", value: 2 / 25 },
          points: 1.25,
          solution: r`La tangente $T$ au point d'abscisse $1$ a pour équation
$$y = f'(1)(x - 1) + f(1).$$
Calculons $f(1)$ et $f'(1)$ :
$$f(1) = \dfrac{1}{1^2 + 4} = \dfrac{1}{5}, \qquad f'(1) = \dfrac{4 - 1^2}{(1^2 + 4)^2} = \dfrac{3}{25}.$$
Ainsi,
$$T : y = \dfrac{3}{25}(x - 1) + \dfrac{1}{5} = \dfrac{3}{25}x - \dfrac{3}{25} + \dfrac{5}{25} = \dfrac{3}{25}x + \dfrac{2}{25}.$$
L'ordonnée à l'origine de $T$ est donc
$$\dfrac{2}{25} = 0{,}08.$$
Vérification : le point de contact est $\left(1\,;\,\dfrac{1}{5}\right)$ et $\dfrac{3}{25} \times 1 + \dfrac{2}{25} = \dfrac{5}{25} = \dfrac{1}{5}$.`,
          skills: ["Tangente", "Quotient", "Ordonnée à l'origine"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Montrer que, pour tout réel $x \neq 1$,
$$\dfrac{x}{x^2 + 4} - \left(\dfrac{3}{25}x + \dfrac{2}{25}\right) = -\dfrac{(x - 1)^2(3x + 8)}{25(x^2 + 4)}.$$
En déduire l'abscisse du second point d'intersection de $\mathcal{C}_f$ et de $T$.`,
          answer: { type: "numeric", value: -8 / 3 },
          points: 1.25,
          solution: r`Mettons la différence au même dénominateur :
$$f(x) - \left(\dfrac{3}{25}x + \dfrac{2}{25}\right) = \dfrac{x}{x^2 + 4} - \dfrac{3x + 2}{25} = \dfrac{25x - (3x + 2)(x^2 + 4)}{25(x^2 + 4)}.$$
Développons le numérateur :
$$(3x + 2)(x^2 + 4) = 3x^3 + 12x + 2x^2 + 8,$$
donc
$$25x - (3x + 2)(x^2 + 4) = 25x - 3x^3 - 12x - 2x^2 - 8 = -3x^3 - 2x^2 + 13x - 8.$$
Or l'expression proposée se développe en :
$$(x - 1)^2(3x + 8) = (x^2 - 2x + 1)(3x + 8) = 3x^3 + 8x^2 - 6x^2 - 16x + 3x + 8 = 3x^3 + 2x^2 - 13x + 8.$$
On vérifie bien que
$$-3x^3 - 2x^2 + 13x - 8 = -(x - 1)^2(3x + 8),$$
d'où, pour tout réel $x$,
$$f(x) - \left(\dfrac{3}{25}x + \dfrac{2}{25}\right) = -\dfrac{(x - 1)^2(3x + 8)}{25(x^2 + 4)}.$$
(On peut aussi retrouver cette factorisation en sachant que $x = 1$ est racine double du numérateur, puisque $T$ est tangente en $1$.)

Les points d'intersection de $\mathcal{C}_f$ et de $T$ sont les points d'abscisse $x$ tels que cette différence soit nulle. Comme le dénominateur $25(x^2 + 4)$ ne s'annule jamais, cela équivaut à
$$(x - 1)^2(3x + 8) = 0 \iff x = 1 \quad \text{ou} \quad x = -\dfrac{8}{3}.$$
Le second point d'intersection (autre que le point de tangence d'abscisse $1$) a donc pour abscisse
$$-\dfrac{8}{3}.$$
Contrôle : $f\left(-\dfrac{8}{3}\right) = \dfrac{-\frac{8}{3}}{\frac{64}{9} + 4} = \dfrac{-\frac{8}{3}}{\frac{100}{9}} = -\dfrac{8}{3} \times \dfrac{9}{100} = -\dfrac{24}{100} = -\dfrac{6}{25}$, et $\dfrac{3}{25} \times \left(-\dfrac{8}{3}\right) + \dfrac{2}{25} = -\dfrac{8}{25} + \dfrac{2}{25} = -\dfrac{6}{25}$, ce qui confirme le résultat.`,
          skills: ["Intersection", "Factorisation", "Équation rationnelle", "Tangente"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Famille de cubiques et nombre de solutions",
      statement: r`Pour tout réel $m > 0$, on considère la fonction $f_m$ définie sur $\mathbb{R}$ par
$$f_m(x) = x^3 - 3mx + 2.$$
On note $\mathcal{C}_m$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est d'étudier, suivant les valeurs de $m$, le nombre de solutions réelles de l'équation $f_m(x) = 0$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $m = 1$, donner l'expression de $f_1'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2-3", variable: "x" },
          points: 1.25,
          solution: r`Pour $m = 1$, la fonction $f_1$ est définie sur $\mathbb{R}$ par
$$f_1(x) = x^3 - 3x + 2.$$
C'est une fonction polynôme de degré $3$, donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f_1'(x) = 3x^2 - 3.$$
On peut factoriser : $f_1'(x) = 3(x^2 - 1) = 3(x - 1)(x + 1)$. L'expression demandée est
$$f_1'(x) = 3x^2 - 3.$$`,
          skills: ["Dérivée d'un polynôme", "Calcul de dérivée", "Factorisation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Étudier les variations de $f_1$ et dresser son tableau de variations. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $f_1(x) = (x - 1)^2(x + 2)$.`,
            r`$f_1$ est strictement croissante sur $\mathbb{R}$.`,
            r`$f_1$ admet un maximum local égal à $4$ en $x = -1$.`,
            r`Pour tout réel $x \geqslant -2$, $f_1(x) \geqslant 0$.`,
            r`Pour tout réel $x \neq 1$, $f_1(x) > 0$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`On a $f_1'(x) = 3(x - 1)(x + 1)$. Le signe de $f_1'(x)$ est celui de $(x - 1)(x + 1) = x^2 - 1$ :
- $f_1'(x) > 0$ sur $\left]-\infty\,;\,-1\right[$ et sur $\left]1\,;\,+\infty\right[$ ;
- $f_1'(-1) = f_1'(1) = 0$ ;
- $f_1'(x) < 0$ sur $\left]-1\,;\,1\right[$.

Calculons les valeurs utiles :
$$f_1(-1) = (-1)^3 - 3(-1) + 2 = -1 + 3 + 2 = 4, \qquad f_1(1) = 1 - 3 + 2 = 0.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccccc}
x & -\infty & & -1 & & 1 & & +\infty \\ \hline
f_1'(x) & & + & 0 & - & 0 & + & \\ \hline
f_1(x) & -\infty & \nearrow & 4 & \searrow & 0 & \nearrow & +\infty
\end{array}$$

Vérifions la factorisation : $f_1(1) = 0$ et $f_1'(1) = 0$, donc $1$ est racine double de $f_1$. Développons $(x - 1)^2(x + 2)$ :
$$(x - 1)^2(x + 2) = (x^2 - 2x + 1)(x + 2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2 = f_1(x).$$

Analysons les propositions :
- la première est vraie : c'est la factorisation que nous venons d'établir ;
- la deuxième est fausse : $f_1$ décroît sur $\left[-1\,;\,1\right]$ ;
- la troisième est vraie : $f_1$ passe de croissante à décroissante en $-1$ et $f_1(-1) = 4$ ;
- la quatrième est vraie : $f_1(x) = (x - 1)^2(x + 2)$ ; si $x \geqslant -2$, alors $x + 2 \geqslant 0$ et $(x - 1)^2 \geqslant 0$, donc le produit est positif ou nul ;
- la cinquième est fausse : pour $x = -3$ (qui est différent de $1$), $f_1(-3) = (-3 - 1)^2(-3 + 2) = 16 \times (-1) = -16 < 0$.

Les propositions vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Variations", "Signe de la dérivée", "Factorisation", "Extremums locaux"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour $m > 0$, déterminer les abscisses des points de $\mathcal{C}_m$ où la tangente est horizontale. En déduire la valeur de $m$ pour laquelle le point de $\mathcal{C}_m$ d'abscisse positive correspondant appartient à l'axe des abscisses.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`La fonction $f_m$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f_m'(x) = 3x^2 - 3m = 3(x^2 - m).$$
Comme $m > 0$, on peut écrire $m = (\sqrt{m})^2$ et factoriser :
$$f_m'(x) = 3\left(x - \sqrt{m}\right)\left(x + \sqrt{m}\right).$$
La tangente à $\mathcal{C}_m$ est horizontale si et seulement si $f_m'(x) = 0$, c'est-à-dire
$$x = -\sqrt{m} \quad \text{ou} \quad x = \sqrt{m}.$$
Les deux points de $\mathcal{C}_m$ où la tangente est horizontale ont donc pour abscisses $-\sqrt{m}$ et $\sqrt{m}$.

Intéressons-nous au point d'abscisse positive $\sqrt{m}$. Son ordonnée vaut
$$f_m(\sqrt{m}) = (\sqrt{m})^3 - 3m\sqrt{m} + 2 = m\sqrt{m} - 3m\sqrt{m} + 2 = 2 - 2m\sqrt{m}.$$
Ce point appartient à l'axe des abscisses si et seulement si $f_m(\sqrt{m}) = 0$, c'est-à-dire
$$2 - 2m\sqrt{m} = 0 \iff m\sqrt{m} = 1.$$
Or $m\sqrt{m} = m^1 \times m^{1/2} = m^{3/2}$, et $m^{3/2} = 1$ équivaut, pour $m > 0$, à $m = 1$ (en élevant au carré : $m^3 = 1$, d'où $m = 1$). La valeur demandée est donc
$$m = 1.$$
Vérification : pour $m = 1$, $\sqrt{m} = 1$ et $f_1(1) = 1 - 3 + 2 = 0$. Le point $(1\,;\,0)$ est bien sur l'axe des abscisses : la courbe $\mathcal{C}_1$ est tangente à cet axe en $(1\,;\,0)$, ce qui est cohérent avec la factorisation $f_1(x) = (x - 1)^2(x + 2)$.`,
          skills: ["Tangente horizontale", "Paramètre", "Racines carrées", "Équation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`On admet que $f_m$ est strictement croissante sur $\left]-\infty\,;\,-\sqrt{m}\right]$, strictement décroissante sur $\left[-\sqrt{m}\,;\,\sqrt{m}\right]$ et strictement croissante sur $\left[\sqrt{m}\,;\,+\infty\right[$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $m > 0$, $f_m$ admet deux extrema locaux.`,
            r`Pour $0 < m < 1$, l'équation $f_m(x) = 0$ admet exactement trois solutions réelles distinctes.`,
            r`Pour $m = 1$, l'équation $f_m(x) = 0$ admet exactement deux solutions réelles distinctes.`,
            r`Pour $m > 1$, l'équation $f_m(x) = 0$ admet exactement trois solutions réelles distinctes.`,
            r`Pour tout $m > 0$, $f_m(\sqrt{m})$ est le minimum de $f_m$ sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Calculons les valeurs de $f_m$ aux deux points critiques :
$$f_m(-\sqrt{m}) = -m\sqrt{m} + 3m\sqrt{m} + 2 = 2 + 2m\sqrt{m} > 2 > 0,$$
$$f_m(\sqrt{m}) = m\sqrt{m} - 3m\sqrt{m} + 2 = 2 - 2m\sqrt{m}.$$
Comme $f_m$ est strictement croissante sur $\left]-\infty\,;\,-\sqrt{m}\right]$ puis décroissante sur $\left[-\sqrt{m}\,;\,\sqrt{m}\right]$, elle admet un maximum local en $-\sqrt{m}$, égal à $2 + 2m\sqrt{m}$ ; puis, comme elle décroît puis croît à partir de $\sqrt{m}$, elle admet un minimum local en $\sqrt{m}$, égal à $2 - 2m\sqrt{m}$. En particulier, elle admet bien deux extrema locaux pour tout $m > 0$. De plus, $\lim_{x \to -\infty} f_m(x) = -\infty$ et $\lim_{x \to +\infty} f_m(x) = +\infty$.

Étudions le signe du minimum local $f_m(\sqrt{m}) = 2 - 2m\sqrt{m} = 2(1 - m\sqrt{m})$ :
- si $0 < m < 1$, alors $m\sqrt{m} < 1$, donc $f_m(\sqrt{m}) > 0$. Les deux extrema locaux sont strictement positifs. Sur $\left]-\infty\,;\,-\sqrt{m}\right]$, $f_m$ croît de $-\infty$ à $f_m(-\sqrt{m}) > 0$ : elle s'annule une unique fois (théorème des valeurs intermédiaires pour une fonction strictement monotone). Sur $\left[-\sqrt{m}\,;\,+\infty\right[$, $f_m$ reste strictement positive (elle décroît jusqu'à $f_m(\sqrt{m}) > 0$ puis croît). L'équation $f_m(x) = 0$ admet donc exactement une solution réelle.
- si $m = 1$, alors $f_1(\sqrt{1}) = 0$ et, d'après la question 10, $f_1(x) = (x - 1)^2(x + 2)$ : l'équation $f_1(x) = 0$ admet exactement deux solutions réelles distinctes, $x = 1$ et $x = -2$.
- si $m > 1$, alors $m\sqrt{m} > 1$, donc $f_m(\sqrt{m}) < 0$, tandis que $f_m(-\sqrt{m}) > 0$. $f_m$ est strictement croissante sur $\left]-\infty\,;\,-\sqrt{m}\right]$ (de $-\infty$ à une valeur positive) : une solution ; strictement décroissante sur $\left[-\sqrt{m}\,;\,\sqrt{m}\right]$ (d'une valeur positive à une valeur négative) : une deuxième solution ; strictement croissante sur $\left[\sqrt{m}\,;\,+\infty\right[$ (d'une valeur négative à $+\infty$) : une troisième solution. L'équation admet donc exactement trois solutions réelles distinctes.
- Enfin, pour tout $m > 0$, $f_m(\sqrt{m})$ n'est qu'un minimum local : sur $\mathbb{R}$, $f_m$ n'est pas minorée (elle tend vers $-\infty$ en $-\infty$).

Bilan des propositions :
- la première est vraie : $f_m$ admet un maximum local en $-\sqrt{m}$ et un minimum local en $\sqrt{m}$ ;
- la deuxième est fausse : pour $0 < m < 1$, il n'y a qu'une solution réelle ;
- la troisième est vraie : pour $m = 1$, les solutions sont $-2$ et $1$ ;
- la quatrième est vraie : pour $m > 1$, il y a exactement trois solutions réelles distinctes ;
- la cinquième est fausse : $f_m(\sqrt{m})$ est un minimum local, pas un minimum global.

Les propositions vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Paramètre", "Nombre de solutions", "Extremums locaux", "Variations", "Monotonie"],
        },
      ],
    },
  ],
};

export default exam;
