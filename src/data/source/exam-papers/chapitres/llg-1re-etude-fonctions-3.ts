import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Étude des fonctions n°3.
 * Trois exercices : optimisation d'une longueur AM + MB (6,75 pts) ; étude
 * complète d'une fonction rationnelle et TVI (7 pts) ; fonction x³ + x - 1,
 * unicité d'une racine et dichotomie (6,25 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-1re-etude-fonctions-3",
  levelId: "premiere",
  chapterId: "1re-etude-fonctions",
  title: "Devoir type LLG / Henry-IV — Étude des fonctions (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : optimisation géométrique d'une longueur AM + MB, étude complète d'une fonction rationnelle et théorème des valeurs intermédiaires, racine unique de x³ + x - 1 et dichotomie. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Racine carrée",
    "Fonction rationnelle",
    "Théorème des valeurs intermédiaires",
    "Dichotomie",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Optimisation d'une longueur AM + MB",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points $A(0\,;\,1)$ et $B(4\,;\,3)$. Pour tout réel $x$, on note $M_x$ le point de l'axe des abscisses de coordonnées $(x\,;\,0)$ et $f(x)$ la longueur $AM_x + M_xB$ :
$$f(x) = AM_x + M_xB.$$
Ainsi, $f$ est définie sur $\mathbb{R}$ par
$$f(x) = \sqrt{x^2 + 1} + \sqrt{(x - 4)^2 + 9}.$$
On note $\mathcal{C}_f$ sa courbe représentative. On rappelle que la fonction $x \mapsto \sqrt{u(x)}$ est dérivable en tout réel $x$ tel que $u(x) > 0$ (si $u$ est dérivable), de dérivée $\dfrac{u'(x)}{2\sqrt{u(x)}}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x/sqrt(x^2+1)+(x-4)/sqrt((x-4)^2+9)", variable: "x" },
          points: 1.75,
          solution: r`Pour tout réel $x$, $x^2 + 1 \geqslant 1 > 0$ et $(x - 4)^2 + 9 \geqslant 9 > 0$. Les quantités sous les racines carrées sont donc strictement positives, et les fonctions polynômes $x \mapsto x^2 + 1$ et $x \mapsto (x-4)^2 + 9$ sont dérivables. Par composition avec la racine carrée (dérivable sur $\left]0\,;\,+\infty\right[$), les fonctions $x \mapsto \sqrt{x^2 + 1}$ et $x \mapsto \sqrt{(x - 4)^2 + 9}$ sont dérivables sur $\mathbb{R}$. Par somme, $f$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$\left(\sqrt{x^2 + 1}\right)' = \dfrac{2x}{2\sqrt{x^2 + 1}} = \dfrac{x}{\sqrt{x^2 + 1}},$$
$$\left(\sqrt{(x - 4)^2 + 9}\right)' = \dfrac{2(x - 4)}{2\sqrt{(x - 4)^2 + 9}} = \dfrac{x - 4}{\sqrt{(x - 4)^2 + 9}}.$$
Ainsi,
$$f'(x) = \dfrac{x}{\sqrt{x^2 + 1}} + \dfrac{x - 4}{\sqrt{(x - 4)^2 + 9}}.$$
L'expression demandée est
$$f'(x) = \dfrac{x}{\sqrt{x^2 + 1}} + \dfrac{x - 4}{\sqrt{(x - 4)^2 + 9}}.$$`,
          skills: ["Dérivée d'une racine carrée", "Composition", "Somme de fonctions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f'(x) = 0$ équivaut à $3x = 4 - x$ avec $0 \leqslant x \leqslant 4$, puis déterminer l'unique réel $x$ tel que $f'(x) = 0$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Soit $x$ un réel. L'équation $f'(x) = 0$ s'écrit
$$\dfrac{x}{\sqrt{x^2 + 1}} = \dfrac{4 - x}{\sqrt{(x - 4)^2 + 9}}.$$
Les dénominateurs sont strictement positifs et les numérateurs ont le même signe que $x$ et $4 - x$ : pour que les deux membres soient égaux, il faut donc que $x$ et $4 - x$ soient de même signe, c'est-à-dire
$$0 \leqslant x \leqslant 4.$$
Sous cette condition, les deux membres de l'égalité sont positifs ou nuls et on peut élever au carré :
$$\dfrac{x^2}{x^2 + 1} = \dfrac{(4 - x)^2}{(4 - x)^2 + 9} \iff x^2\left((4 - x)^2 + 9\right) = (4 - x)^2\left(x^2 + 1\right).$$
En développant chaque membre :
$$x^2(4 - x)^2 + 9x^2 = (4 - x)^2 x^2 + (4 - x)^2,$$
d'où, après simplification du terme commun $x^2(4-x)^2$,
$$9x^2 = (4 - x)^2.$$
Comme $0 \leqslant x \leqslant 4$, les nombres $3x$ et $4 - x$ sont positifs, donc
$$9x^2 = (4 - x)^2 \iff 3x = 4 - x \iff 4x = 4 \iff x = 1.$$
Réciproquement, pour $x = 1$, on a bien $0 \leqslant 1 \leqslant 4$ et
$$f'(1) = \dfrac{1}{\sqrt{2}} + \dfrac{-3}{\sqrt{9 + 9}} = \dfrac{1}{\sqrt{2}} - \dfrac{3}{3\sqrt{2}} = \dfrac{1}{\sqrt{2}} - \dfrac{1}{\sqrt{2}} = 0.$$
L'équation $f'(x) = 0$ admet donc une unique solution :
$$x = 1.$$`,
          skills: ["Équation", "Racine carrée", "Élévation au carré", "Signe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ sur $\mathbb{R}$, dresser le tableau de variations de $f$ et donner la valeur exacte du minimum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 4 * Math.sqrt(2) },
          points: 1.75,
          solution: r`La fonction $f'$ est continue sur $\mathbb{R}$ et s'annule uniquement en $x = 1$ (question 2). Elle garde donc un signe constant sur chacun des intervalles $\left]-\infty\,;\,1\right[$ et $\left]1\,;\,+\infty\right[$. Évaluons $f'$ en deux points bien choisis :
$$f'(0) = \dfrac{0}{\sqrt{1}} + \dfrac{-4}{\sqrt{16 + 9}} = -\dfrac{4}{5} < 0,$$
$$f'(3) = \dfrac{3}{\sqrt{10}} + \dfrac{-1}{\sqrt{1 + 9}} = \dfrac{3}{\sqrt{10}} - \dfrac{1}{\sqrt{10}} = \dfrac{2}{\sqrt{10}} > 0.$$
Ainsi, $f'(x) < 0$ sur $\left]-\infty\,;\,1\right[$ et $f'(x) > 0$ sur $\left]1\,;\,+\infty\right[$ : $f$ est strictement décroissante sur $\left]-\infty\,;\,1\right]$, puis strictement croissante sur $\left[1\,;\,+\infty\right[$.

Calculons quelques valeurs :
$$f(1) = \sqrt{1^2 + 1} + \sqrt{(1 - 4)^2 + 9} = \sqrt{2} + \sqrt{9 + 9} = \sqrt{2} + \sqrt{18} = \sqrt{2} + 3\sqrt{2} = 4\sqrt{2},$$
$$f(0) = \sqrt{1} + \sqrt{16 + 9} = 1 + 5 = 6, \qquad f(4) = \sqrt{17} + \sqrt{0 + 9} = \sqrt{17} + 3.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\infty & & 1 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & 4\sqrt{2} & \nearrow & +\infty
\end{array}$$
(Quand $x$ tend vers $\pm\infty$, chacun des termes $\sqrt{x^2+1}$ et $\sqrt{(x-4)^2+9}$ tend vers $+\infty$.) Le minimum de $f$ sur $\mathbb{R}$ est donc atteint en $x = 1$ et vaut
$$4\sqrt{2} \approx 5{,}657.$$

Interprétation géométrique : en réfléchissant $A(0\,;\,1)$ par rapport à l'axe des abscisses, on obtient $A'(0\,;\,-1)$. Pour tout point $M_x$ de l'axe, $AM_x = A'M_x$, donc $f(x) = A'M_x + M_xB \geqslant A'B$ par l'inégalité triangulaire. Or
$$A'B = \sqrt{(4 - 0)^2 + (3 - (-1))^2} = \sqrt{16 + 16} = \sqrt{32} = 4\sqrt{2},$$
avec égalité lorsque $M_x$ est le point d'intersection du segment $[A'B]$ avec l'axe des abscisses. La droite $(A'B)$ a pour équation $y = x - 1$ (coefficient directeur $\dfrac{3-(-1)}{4-0} = 1$ et ordonnée à l'origine $-1$), elle coupe l'axe des abscisses en $x = 1$, ce qui confirme le résultat.`,
          skills: ["Variations", "Minimum", "Signe de la dérivée", "Inégalité triangulaire", "Tableau de variations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $f(x) \geqslant 4\sqrt{2}$.`,
            r`L'égalité $f(x) = 4\sqrt{2}$ est atteinte si et seulement si $x = 1$.`,
            r`Pour tout réel $x$, $f(x) \geqslant 6$.`,
            r`$f(0) = 5$.`,
            r`$f$ admet un minimum sur $\mathbb{R}$, égal à $4\sqrt{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`D'après le tableau de variations, le minimum de $f$ sur $\mathbb{R}$ est $f(1) = 4\sqrt{2}$, atteint uniquement en $x = 1$. Ainsi :
- la première proposition est vraie : pour tout réel $x$, $f(x) \geqslant 4\sqrt{2}$ ;
- la deuxième est vraie : l'égalité $f(x) = 4\sqrt{2}$ n'a lieu qu'au minimum, c'est-à-dire en $x = 1$ ;
- la troisième est fausse : $4\sqrt{2} = \sqrt{32} < \sqrt{36} = 6$, donc $f(1) = 4\sqrt{2} < 6$ fournit un contre-exemple ;
- la quatrième est fausse : $f(0) = \sqrt{0 + 1} + \sqrt{(-4)^2 + 9} = 1 + 5 = 6 \neq 5$ ;
- la cinquième est vraie : c'est le bilan de l'étude des variations.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Comparaison de nombres", "Minimum", "Racines carrées", "Lecture du tableau de variations"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude complète d'une fonction rationnelle",
      statement: r`Soit $g$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par
$$g(x) = \dfrac{x^2 + 1}{x - 2}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que si une fonction est dérivable et strictement monotone sur un intervalle $I$, alors, pour tout réel $k$ compris entre les valeurs de la fonction aux bornes de $I$, l'équation $g(x) = k$ admet une unique solution dans $I$ (théorème des valeurs intermédiaires pour les fonctions strictement monotones).`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $g$ est dérivable sur $\left]-\infty\,;\,2\right[$ et sur $\left]2\,;\,+\infty\right[$, puis donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x^2-4*x-1)/(x-2)^2", variable: "x" },
          points: 1.75,
          solution: r`Posons $u(x) = x^2 + 1$ et $v(x) = x - 2$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, avec $u'(x) = 2x$ et $v'(x) = 1$. La fonction $v$ s'annule en $x = 2$, donc $g = \dfrac{u}{v}$ est dérivable sur $\left]-\infty\,;\,2\right[$ et sur $\left]2\,;\,+\infty\right[$.

Pour tout réel $x \neq 2$,
$$g'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{2x(x - 2) - (x^2 + 1) \times 1}{(x - 2)^2}.$$
Développons le numérateur :
$$2x(x - 2) - (x^2 + 1) = 2x^2 - 4x - x^2 - 1 = x^2 - 4x - 1.$$
Ainsi,
$$g'(x) = \dfrac{x^2 - 4x - 1}{(x - 2)^2}.$$
L'expression demandée est $g'(x) = \dfrac{x^2 - 4x - 1}{(x - 2)^2}$.`,
          skills: ["Dérivée d'un quotient", "Calcul de dérivée", "Ensemble de dérivabilité"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre l'équation $x^2 - 4x - 1 = 0$, étudier le signe de $g'(x)$ et dresser le tableau de variations de $g$. Quelles propositions sont vraies ?`,
          options: [
            r`$g$ est strictement décroissante sur $\left]2\,;\,2 + \sqrt{5}\right]$.`,
            r`$g(2 + \sqrt{5}) = 4 + 2\sqrt{5}$ est le minimum de $g$ sur $\left]2\,;\,+\infty\right[$.`,
            r`$g(2 - \sqrt{5}) = 4 - 2\sqrt{5}$ est un maximum local de $g$.`,
            r`$g$ est strictement croissante sur $\left]-\infty\,;\,2\right[$.`,
            r`$g$ admet un minimum global sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Le trinôme $x^2 - 4x - 1$ a pour discriminant $\Delta = (-4)^2 - 4 \times 1 \times (-1) = 16 + 4 = 20 = \left(2\sqrt{5}\right)^2$, donc ses racines sont
$$x_1 = \dfrac{4 - 2\sqrt{5}}{2} = 2 - \sqrt{5}, \qquad x_2 = \dfrac{4 + 2\sqrt{5}}{2} = 2 + \sqrt{5}.$$
Comme le coefficient de $x^2$ vaut $1 > 0$, ce trinôme est positif à l'extérieur de $\left[x_1\,;\,x_2\right]$ et négatif à l'intérieur. Le dénominateur $(x - 2)^2$ est strictement positif pour $x \neq 2$, donc $g'(x)$ a le signe de $x^2 - 4x - 1$ :
- $g'(x) > 0$ sur $\left]-\infty\,;\,2 - \sqrt{5}\right[$ et sur $\left]2 + \sqrt{5}\,;\,+\infty\right[$ ;
- $g'(x) < 0$ sur $\left]2 - \sqrt{5}\,;\,2\right[$ et sur $\left]2\,;\,2 + \sqrt{5}\right[$ ;
- $g'(x) = 0$ en $x = 2 - \sqrt{5}$ et en $x = 2 + \sqrt{5}$.

Calculons les valeurs remarquables. Pour $x = 2 + \sqrt{5}$, on a $x - 2 = \sqrt{5}$ et
$$x^2 = (2 + \sqrt{5})^2 = 4 + 4\sqrt{5} + 5 = 9 + 4\sqrt{5},$$
donc
$$g(2 + \sqrt{5}) = \dfrac{10 + 4\sqrt{5}}{\sqrt{5}} = \dfrac{10}{\sqrt{5}} + 4 = 2\sqrt{5} + 4 = 4 + 2\sqrt{5}.$$
Pour $x = 2 - \sqrt{5}$, on a $x - 2 = -\sqrt{5}$ et $x^2 = 9 - 4\sqrt{5}$, donc
$$g(2 - \sqrt{5}) = \dfrac{10 - 4\sqrt{5}}{-\sqrt{5}} = -\dfrac{10}{\sqrt{5}} + 4 = 4 - 2\sqrt{5}.$$
Les limites sont les suivantes : $\lim_{x \to 2^-} g(x) = -\infty$ (numérateur $\to 5$, dénominateur $\to 0^-$), $\lim_{x \to 2^+} g(x) = +\infty$, et $g(x) = \dfrac{x^2(1 + \frac{1}{x^2})}{x(1 - \frac{2}{x})} = x \cdot \dfrac{1 + \frac{1}{x^2}}{1 - \frac{2}{x}}$ donc $\lim_{x \to -\infty} g(x) = -\infty$ et $\lim_{x \to +\infty} g(x) = +\infty$.

Le tableau de variations est donc :
$$\begin{array}{c|ccccccccccc}
x & -\infty & & 2 - \sqrt{5} & & & 2 & & & 2 + \sqrt{5} & & +\infty \\ \hline
g'(x) & & + & 0 & - & - & \| & - & - & 0 & + & \\ \hline
g(x) & -\infty & \nearrow & 4 - 2\sqrt{5} & \searrow & -\infty & \| & +\infty & \searrow & 4 + 2\sqrt{5} & \nearrow & +\infty
\end{array}$$

Analysons les propositions :
- la première est vraie : sur $\left]2\,;\,2 + \sqrt{5}\right[$, $g' < 0$, donc $g$ est strictement décroissante sur $\left]2\,;\,2 + \sqrt{5}\right]$ ;
- la deuxième est vraie : sur $\left]2\,;\,+\infty\right[$, $g$ décroît jusqu'à $g(2 + \sqrt{5}) = 4 + 2\sqrt{5}$ puis croît, c'est donc le minimum de $g$ sur cet intervalle ;
- la troisième est vraie : en $x = 2 - \sqrt{5}$, $g'$ passe du signe $+$ au signe $-$, donc $g(2 - \sqrt{5}) = 4 - 2\sqrt{5}$ est un maximum local ;
- la quatrième est fausse : sur $\left]-\infty\,;\,2 - \sqrt{5}\right[$, $g' > 0$ mais sur $\left]2 - \sqrt{5}\,;\,2\right[$, $g' < 0$ ; $g$ n'est pas croissante sur tout $\left]-\infty\,;\,2\right[$ ;
- la cinquième est fausse : $g(x)$ tend vers $-\infty$ quand $x$ tend vers $-\infty$ (et aussi quand $x$ tend vers $2^-$) ; $g$ n'est pas minorée sur $\mathbb{R}$, elle n'admet donc pas de minimum global. (Le minimum sur $\left]2\,;\,+\infty\right[$ n'est que local.)

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe d'un trinôme", "Variations", "Extremums locaux", "Limites", "Tableau de variations"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer le nombre de solutions de l'équation $g(x) = 10$ dans $\mathbb{R}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Étudions l'équation $g(x) = 10$ sur chacun des intervalles du tableau de variations. On a $10 > 4 + 2\sqrt{5}$ car $4 + 2\sqrt{5} \approx 8{,}47$, et $10 > 4 - 2\sqrt{5}$.

- Sur $\left]-\infty\,;\,2\right[$ : on a $g(x) \leqslant 4 - 2\sqrt{5} < 10$ pour tout $x < 2$ (le maximum local sur cet intervalle vaut $4 - 2\sqrt{5} \approx -0{,}47$). L'équation $g(x) = 10$ n'admet aucune solution dans $\left]-\infty\,;\,2\right[$.
- Sur $\left]2\,;\,2 + \sqrt{5}\right]$ : $g$ est strictement décroissante et continue, avec $\lim_{x \to 2^+} g(x) = +\infty$ et $g(2 + \sqrt{5}) = 4 + 2\sqrt{5} < 10$. Comme $10$ est compris entre $4 + 2\sqrt{5}$ et $+\infty$, l'équation $g(x) = 10$ admet une unique solution dans $\left]2\,;\,2 + \sqrt{5}\right]$ (théorème des valeurs intermédiaires pour une fonction strictement monotone).
- Sur $\left[2 + \sqrt{5}\,;\,+\infty\right[$ : $g$ est strictement croissante et continue, avec $g(2 + \sqrt{5}) = 4 + 2\sqrt{5} < 10$ et $\lim_{x \to +\infty} g(x) = +\infty$. L'équation $g(x) = 10$ admet donc une unique solution dans $\left]2 + \sqrt{5}\,;\,+\infty\right[$.

Les deux solutions trouvées sont dans des intervalles disjoints, elles sont distinctes. L'équation $g(x) = 10$ admet donc exactement
$$2$$
solutions réelles. On peut le vérifier par le calcul : $g(x) = 10 \iff x^2 + 1 = 10x - 20 \iff x^2 - 10x + 21 = 0 \iff (x - 3)(x - 7) = 0$, d'où $x = 3$ (qui est bien dans $\left]2\,;\,2+\sqrt{5}\right]$) et $x = 7$ (qui est bien dans $\left]2 + \sqrt{5}\,;\,+\infty\right[$).`,
          skills: ["TVI", "Stricte monotonie", "Nombre de solutions", "Fonction rationnelle"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Donner la valeur exacte du minimum de $g$ sur $\left]2\,;\,+\infty\right[$.`,
          answer: { type: "numeric", value: 4 + 2 * Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après le tableau de variations, sur $\left]2\,;\,+\infty\right[$, la fonction $g$ est strictement décroissante sur $\left]2\,;\,2 + \sqrt{5}\right]$ puis strictement croissante sur $\left[2 + \sqrt{5}\,;\,+\infty\right[$. Elle atteint donc son minimum en $x = 2 + \sqrt{5}$.

Calculons ce minimum :
$$g(2 + \sqrt{5}) = \dfrac{(2 + \sqrt{5})^2 + 1}{(2 + \sqrt{5}) - 2} = \dfrac{9 + 4\sqrt{5} + 1}{\sqrt{5}} = \dfrac{10 + 4\sqrt{5}}{\sqrt{5}} = \dfrac{10}{\sqrt{5}} + 4 = 2\sqrt{5} + 4.$$
Le minimum de $g$ sur $\left]2\,;\,+\infty\right[$ vaut donc
$$4 + 2\sqrt{5} \approx 8{,}472.$$
Remarque : ce minimum sur $\left]2\,;\,+\infty\right[$ n'est pas un minimum global sur $\mathbb{R}$, car sur $\left]-\infty\,;\,2\right[$, $g$ n'est pas minorée (elle tend vers $-\infty$ quand $x$ tend vers $-\infty$ ou vers $2^-$).`,
          skills: ["Minimum", "Valeur exacte", "Racines carrées", "Lecture du tableau de variations"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Racine unique et dichotomie",
      statement: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par
$$f(x) = x^3 + x - 1.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que si une fonction est dérivable et strictement monotone sur un intervalle $I$, alors, pour tout réel $k$ compris entre les valeurs de la fonction aux bornes de $I$, l'équation $f(x) = k$ admet une unique solution dans $I$. On cherche à encadrer l'unique solution $\alpha$ de l'équation $f(x) = 0$ par la méthode de dichotomie.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2+1", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est une fonction polynôme de degré $3$, donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f'(x) = \left(x^3\right)' + (x)' - (1)' = 3x^2 + 1.$$
On remarque que, pour tout réel $x$, $x^2 \geqslant 0$ donc $f'(x) = 3x^2 + 1 \geqslant 1 > 0$. L'expression demandée est
$$f'(x) = 3x^2 + 1.$$`,
          skills: ["Dérivée d'un polynôme", "Calcul de dérivée"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Étudier les variations de $f$ sur $\mathbb{R}$ et montrer que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, avec $0 < \alpha < 1$. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $f'(x) > 0$.`,
            r`$f$ admet un extremum local sur $\mathbb{R}$.`,
            r`L'équation $f(x) = 0$ admet une unique solution dans $\mathbb{R}$.`,
            r`Pour tout réel $x \geqslant 0$, $f(x) > 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Pour tout réel $x$, $f'(x) = 3x^2 + 1 \geqslant 1 > 0$. La fonction $f'$ est strictement positive sur $\mathbb{R}$ : $f$ est donc strictement croissante sur $\mathbb{R}$. En particulier, $f$ n'admet aucun extremum local (une fonction strictement monotone sur un intervalle n'y admet pas d'extremum).

Calculons $f(0)$ et $f(1)$ :
$$f(0) = 0^3 + 0 - 1 = -1 < 0, \qquad f(1) = 1^3 + 1 - 1 = 1 > 0.$$
La fonction $f$ est dérivable (donc continue) et strictement croissante sur $\left[0\,;\,1\right]$, et $0$ est compris entre $f(0) = -1$ et $f(1) = 1$. D'après le théorème des valeurs intermédiaires pour les fonctions strictement monotones, l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\left[0\,;\,1\right]$, et comme $f$ est strictement croissante sur $\mathbb{R}$, c'est aussi l'unique solution dans $\mathbb{R}$. De plus, $f(0) = -1 \neq 0$ et $f(1) = 1 \neq 0$, donc $\alpha \in \left]0\,;\,1\right[$.

Analysons les propositions :
- la première est vraie : $f' > 0$ sur $\mathbb{R}$ ;
- la deuxième est vraie : $f'(x) = 3x^2 + 1 \geqslant 1 > 0$ ;
- la troisième est fausse : $f$ est strictement monotone sur $\mathbb{R}$, elle n'a ni maximum ni minimum local ;
- la quatrième est vraie, d'après le théorème des valeurs intermédiaires ;
- la cinquième est fausse : $f(0) = -1 < 0$, donc la propriété tombe en défaut pour $x = 0$ (et plus généralement l'équation $f(x) = 0$ a une solution $\alpha > 0$ : $f(x) < 0$ sur $\left[0\,;\,\alpha\right[$).

Les propositions vraies sont donc la première, la deuxième et la quatrième.`,
          skills: ["Variations", "TVI", "Fonctions strictement monotones", "Unicité"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Justifier que $\alpha \in \left]\dfrac{1}{2}\,;\,1\right[$ en calculant la valeur exacte de $f\left(\dfrac{1}{2}\right)$.`,
          answer: { type: "numeric", value: -0.375, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons $f\left(\dfrac{1}{2}\right)$ :
$$f\left(\dfrac{1}{2}\right) = \left(\dfrac{1}{2}\right)^3 + \dfrac{1}{2} - 1 = \dfrac{1}{8} + \dfrac{4}{8} - \dfrac{8}{8} = -\dfrac{3}{8} = -0{,}375.$$
On a donc
$$f\left(\dfrac{1}{2}\right) = -\dfrac{3}{8} < 0 < 1 = f(1).$$
Or $f$ est strictement croissante sur $\mathbb{R}$ : pour tout réel $x \leqslant \dfrac{1}{2}$, on a $f(x) \leqslant f\left(\dfrac{1}{2}\right) < 0$, et pour tout réel $x \geqslant 1$, $f(x) \geqslant f(1) > 0$. La solution $\alpha$ vérifie donc
$$\dfrac{1}{2} < \alpha < 1.$$
La valeur demandée est
$$f\left(\dfrac{1}{2}\right) = -\dfrac{3}{8} = -0{,}375.$$`,
          skills: ["TVI", "Stricte monotonie", "Calcul de valeurs", "Encadrement"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`On poursuit la méthode de dichotomie. On donne $f\left(\dfrac{5}{8}\right) = -\dfrac{67}{512}$ et $f\left(\dfrac{11}{16}\right) = \dfrac{51}{4096}$. Après ces quatre étapes (en partant de $0 < \alpha < 1$), quel encadrement de $\alpha$ obtient-on ?`,
          options: [
            r`$0{,}5 < \alpha < 0{,}75$`,
            r`$0{,}625 < \alpha < 0{,}75$`,
            r`$0{,}625 < \alpha < 0{,}6875$`,
            r`$0{,}6875 < \alpha < 0{,}75$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Rappelons le principe de la dichotomie : à chaque étape, on coupe l'intervalle contenant $\alpha$ en deux parties égales et on garde la moitié où $f$ change de signe (car $f$ est strictement croissante, $f(x) < 0$ à gauche de $\alpha$ et $f(x) > 0$ à droite).

- Étape 1 : $\alpha \in \left]0\,;\,1\right[$, milieu $0{,}5 = \dfrac{1}{2}$. Or $f\left(\dfrac{1}{2}\right) = -\dfrac{3}{8} < 0$ et $f(1) > 0$, donc $\alpha \in \left]\dfrac{1}{2}\,;\,1\right[$.
- Étape 2 : milieu de $\left]\dfrac{1}{2}\,;\,1\right[$ : $\dfrac{3}{4} = 0{,}75$. On calcule $f\left(\dfrac{3}{4}\right) = \left(\dfrac{3}{4}\right)^3 + \dfrac{3}{4} - 1 = \dfrac{27}{64} + \dfrac{48}{64} - \dfrac{64}{64} = \dfrac{11}{64} > 0$. Donc $\alpha \in \left]\dfrac{1}{2}\,;\,\dfrac{3}{4}\right[$.
- Étape 3 : milieu de $\left]\dfrac{1}{2}\,;\,\dfrac{3}{4}\right[$ : $\dfrac{5}{8} = 0{,}625$. Or $f\left(\dfrac{5}{8}\right) = -\dfrac{67}{512} < 0$, donc $\alpha \in \left]\dfrac{5}{8}\,;\,\dfrac{3}{4}\right[$.
- Étape 4 : milieu de $\left]\dfrac{5}{8}\,;\,\dfrac{3}{4}\right[$ : $\dfrac{11}{16} = 0{,}6875$. Or $f\left(\dfrac{11}{16}\right) = \dfrac{51}{4096} > 0$, donc $\alpha \in \left]\dfrac{5}{8}\,;\,\dfrac{11}{16}\right[$.

Ainsi, après quatre étapes,
$$\dfrac{5}{8} < \alpha < \dfrac{11}{16}, \qquad \text{c'est-à-dire} \qquad 0{,}625 < \alpha < 0{,}6875.$$
L'amplitude de cet encadrement est $\dfrac{11}{16} - \dfrac{5}{8} = \dfrac{1}{16} = 0{,}0625$.

La bonne réponse est la troisième proposition : $0{,}625 < \alpha < 0{,}6875$. (Les encadrements des première et deuxième propositions sont trop larges, celui de la quatrième est faux : $\alpha < 0{,}6875$ puisque $f(0{,}6875) > 0$.)`,
          skills: ["Dichotomie", "TVI", "Encadrement", "Calculs de fractions"],
        },
      ],
    },
  ],
};

export default exam;
