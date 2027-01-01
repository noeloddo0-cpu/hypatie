import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Étude des fonctions n°5.
 * Défi en quatre exercices et quinze questions : fonction quotient avec
 * racine carrée (5,5 pts) ; fonction rationnelle et axe de symétrie (5,5 pts) ;
 * fonction racine carrée moins x et équation f(x) = k (5 pts) ; pour aller
 * plus loin, inégalité rationnelle (4 pts). Durée 135 min.
 */
const exam: Exam = {
  id: "llg-1re-etude-fonctions-5",
  levelId: "premiere",
  chapterId: "1re-etude-fonctions",
  title: "Devoir type LLG / Henry-IV — Étude des fonctions (1re spé) n°5",
  kind: "grand",
  durationMin: 135,
  description:
    "Défi en quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : quotient avec racine carrée et asymptotes, fonction rationnelle et axe de symétrie, racine carrée moins x et résolution de f(x) = k, pour aller plus loin une inégalité rationnelle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Racine carrée",
    "Fonction rationnelle",
    "Symétrie",
    "Inégalités",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Quotient d'une fonction affine par une racine carrée",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \dfrac{2x - 1}{\sqrt{x^2 + 1}}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que la fonction $x \mapsto \sqrt{u(x)}$ est dérivable en tout réel $x$ tel que $u(x) > 0$ (si $u$ est dérivable), de dérivée $\dfrac{u'(x)}{2\sqrt{u(x)}}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x+2)/(x^2+1)^(3/2)", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x$, $x^2 + 1 \geqslant 1 > 0$, donc le dénominateur ne s'annule jamais. La fonction $x \mapsto \sqrt{x^2 + 1}$ est dérivable sur $\mathbb{R}$ (composition de $x \mapsto x^2 + 1$, dérivable et strictement positive, avec la racine carrée, dérivable sur $\left]0\,;\,+\infty\right[$), et $x \mapsto 2x - 1$ est dérivable sur $\mathbb{R}$. Par quotient, $f$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$f'(x) = \dfrac{2\sqrt{x^2 + 1} - (2x - 1) \times \dfrac{x}{\sqrt{x^2 + 1}}}{\left(\sqrt{x^2 + 1}\right)^2}.$$
Multiplions numérateur et dénominateur par $\sqrt{x^2 + 1}$ pour simplifier :
$$f'(x) = \dfrac{2(x^2 + 1) - x(2x - 1)}{(x^2 + 1)\sqrt{x^2 + 1}} = \dfrac{2x^2 + 2 - 2x^2 + x}{(x^2 + 1)^{3/2}} = \dfrac{x + 2}{(x^2 + 1)^{3/2}}.$$
L'expression demandée est
$$f'(x) = \dfrac{x + 2}{(x^2 + 1)^{3/2}} = \dfrac{x + 2}{(x^2 + 1)\sqrt{x^2 + 1}}.$$`,
          skills: ["Dérivée d'un quotient", "Racine carrée", "Composition", "Calcul de dérivée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $\mathbb{R}$. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ est strictement décroissante sur $\left]-\infty\,;\,-2\right]$.`,
            r`$f$ est strictement croissante sur $\left[-2\,;\,+\infty\right[$.`,
            r`$f(-2) = -\sqrt{5}$ est le minimum de $f$ sur $\mathbb{R}$.`,
            r`$f(0) = 1$.`,
            r`$f$ admet un maximum sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Pour tout réel $x$, le dénominateur $(x^2 + 1)^{3/2}$ est strictement positif. Le signe de $f'(x)$ est donc celui de $x + 2$ :
- si $x < -2$, alors $f'(x) < 0$ : $f$ est strictement décroissante ;
- si $x = -2$, $f'(-2) = 0$ ;
- si $x > -2$, alors $f'(x) > 0$ : $f$ est strictement croissante.

Calculons les valeurs utiles :
$$f(-2) = \dfrac{2 \times (-2) - 1}{\sqrt{(-2)^2 + 1}} = \dfrac{-5}{\sqrt{5}} = -\sqrt{5}, \qquad f(0) = \dfrac{-1}{\sqrt{1}} = -1.$$
Aux bornes, $f(x)$ admet des limites finies (étudiées à la question 4) : on peut déjà noter que pour $x \neq 0$,
$$f(x) = \dfrac{x\left(2 - \frac{1}{x}\right)}{|x|\sqrt{1 + \frac{1}{x^2}}},$$
donc $f(x)$ tend vers $2$ quand $x$ tend vers $+\infty$ et vers $-2$ quand $x$ tend vers $-\infty$. Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\infty & & -2 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & -2 & \searrow & -\sqrt{5} & \nearrow & 2
\end{array}$$
Sur $\left]-\infty\,;\,-2\right]$, $f$ décroît de $-2$ (limite) à $-\sqrt{5}$ ; sur $\left[-2\,;\,+\infty\right[$, $f$ croît de $-\sqrt{5}$ à $2$ (limite).

Analysons les propositions :
- les deux premières sont vraies, d'après le signe de $f'$ ;
- la troisième est vraie : $f$ décroît puis croît en $-2$, donc $f(-2) = -\sqrt{5}$ est le minimum (global) de $f$ sur $\mathbb{R}$ ;
- la quatrième est fausse : $f(0) = \dfrac{0 - 1}{\sqrt{0 + 1}} = -1 \neq 1$ ;
- la cinquième est fausse : $f(x)$ est toujours strictement inférieur à $2$. En effet, pour $x < \dfrac{1}{2}$, $2x - 1 < 0 < 2\sqrt{x^2+1}$ ; pour $x \geqslant \dfrac{1}{2}$, les deux membres étant positifs,
$$2x - 1 < 2\sqrt{x^2 + 1} \iff (2x - 1)^2 < 4(x^2 + 1) \iff 4x^2 - 4x + 1 < 4x^2 + 4 \iff -4x < 3,$$
ce qui est vrai pour $x \geqslant \dfrac{1}{2}$. Ainsi $f(x) < 2$ pour tout réel $x$ : $2$ n'est jamais atteint, $f$ n'admet pas de maximum sur $\mathbb{R}$ (mais $2$ est la borne supérieure de $f$).

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Minimum", "Encadrement", "Tableau de variations"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer les abscisses des points d'intersection de $\mathcal{C}_f$ avec la droite d'équation $y = 1$. Donner la valeur exacte de l'unique abscisse trouvée.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 1.25,
          solution: r`Un point de $\mathcal{C}_f$ d'abscisse $x$ appartient à la droite d'équation $y = 1$ si et seulement si
$$\dfrac{2x - 1}{\sqrt{x^2 + 1}} = 1.$$
Le dénominateur est strictement positif, donc cette équation équivaut à
$$2x - 1 = \sqrt{x^2 + 1}.$$
Pour que cette égalité soit possible, il faut que le membre de gauche soit positif ou nul, c'est-à-dire $2x - 1 \geqslant 0$, soit $x \geqslant \dfrac{1}{2}$. Sous cette condition, les deux membres sont positifs et l'équation équivaut à
$$(2x - 1)^2 = x^2 + 1 \iff 4x^2 - 4x + 1 = x^2 + 1 \iff 3x^2 - 4x = 0 \iff x(3x - 4) = 0.$$
Les solutions de cette équation du second degré sont $x = 0$ et $x = \dfrac{4}{3}$. La condition $x \geqslant \dfrac{1}{2}$ élimine $x = 0$ (on vérifie d'ailleurs que $f(0) = -1 \neq 1$). En revanche, $x = \dfrac{4}{3} \geqslant \dfrac{1}{2}$ convient :
$$f\left(\dfrac{4}{3}\right) = \dfrac{2 \times \frac{4}{3} - 1}{\sqrt{\left(\frac{4}{3}\right)^2 + 1}} = \dfrac{\frac{5}{3}}{\sqrt{\frac{16}{9} + \frac{9}{9}}} = \dfrac{\frac{5}{3}}{\sqrt{\frac{25}{9}}} = \dfrac{\frac{5}{3}}{\frac{5}{3}} = 1.$$
L'unique point d'intersection de $\mathcal{C}_f$ et de la droite d'équation $y = 1$ a donc pour abscisse
$$x = \dfrac{4}{3}.$$
La valeur exacte demandée est $\dfrac{4}{3}$.`,
          skills: ["Équation", "Racine carrée", "Élévation au carré", "Second degré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$. Quelle proposition est vraie ?`,
          options: [
            r`$\lim\limits_{x \to -\infty} f(x) = -2$ et $\lim\limits_{x \to +\infty} f(x) = 2$.`,
            r`$\lim\limits_{x \to -\infty} f(x) = 2$ et $\lim\limits_{x \to +\infty} f(x) = -2$.`,
            r`$\lim\limits_{x \to -\infty} f(x) = 0$ et $\lim\limits_{x \to +\infty} f(x) = 0$.`,
            r`$\lim\limits_{x \to -\infty} f(x) = -\infty$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Factorisons par $x$ au numérateur et par $|x|$ au dénominateur. Pour tout réel $x \neq 0$,
$$f(x) = \dfrac{x\left(2 - \frac{1}{x}\right)}{\sqrt{x^2\left(1 + \frac{1}{x^2}\right)}} = \dfrac{x\left(2 - \frac{1}{x}\right)}{|x|\sqrt{1 + \frac{1}{x^2}}}.$$

- Quand $x$ tend vers $+\infty$, on a $x > 0$ donc $|x| = x$, et
$$f(x) = \dfrac{2 - \frac{1}{x}}{\sqrt{1 + \frac{1}{x^2}}}.$$
Or $\dfrac{1}{x} \to 0$ et $\dfrac{1}{x^2} \to 0$, donc $\lim_{x \to +\infty} f(x) = \dfrac{2 - 0}{\sqrt{1 + 0}} = 2$. La droite d'équation $y = 2$ est une asymptote horizontale à $\mathcal{C}_f$ en $+\infty$.
- Quand $x$ tend vers $-\infty$, on a $x < 0$ donc $|x| = -x$, et
$$f(x) = -\dfrac{2 - \frac{1}{x}}{\sqrt{1 + \frac{1}{x^2}}}.$$
Comme $\dfrac{1}{x} \to 0$ et $\dfrac{1}{x^2} \to 0$, on obtient $\lim_{x \to -\infty} f(x) = -\dfrac{2 - 0}{\sqrt{1 + 0}} = -2$. La droite d'équation $y = -2$ est une asymptote horizontale à $\mathcal{C}_f$ en $-\infty$.

On a donc $\lim_{x \to -\infty} f(x) = -2$ et $\lim_{x \to +\infty} f(x) = 2$. La bonne réponse est la première proposition.`,
          skills: ["Limites", "Asymptotes horizontales", "Factorisation", "Valeur absolue"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Fonction rationnelle et axe de symétrie",
      statement: r`Soit $g$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par
$$g(x) = \dfrac{x^2 - 2x}{(x - 1)^2}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé du plan. On rappelle qu'une droite d'équation $x = a$ est un axe de symétrie de $\mathcal{C}_g$ lorsque, pour tout réel $h$ tel que $a + h$ et $a - h$ appartiennent à l'ensemble de définition, on a $g(a + h) = g(a - h)$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $g$ est dérivable sur $\mathbb{R} \setminus \{1\}$ et donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2/(x-1)^3", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x \neq 1$, on peut réécrire $g(x)$ :
$$g(x) = \dfrac{x^2 - 2x}{(x - 1)^2} = \dfrac{(x - 1)^2 - 1}{(x - 1)^2} = 1 - \dfrac{1}{(x - 1)^2}.$$
La fonction $x \mapsto (x - 1)^2$ est un polynôme dérivable et ne s'annule pas sur $\mathbb{R} \setminus \{1\}$ ; son inverse $x \mapsto \dfrac{1}{(x - 1)^2}$ est donc dérivable sur $\mathbb{R} \setminus \{1\}$, de dérivée
$$-\dfrac{2(x - 1)}{(x - 1)^4} = -\dfrac{2}{(x - 1)^3}.$$
Ainsi, pour tout réel $x \neq 1$,
$$g'(x) = 0 - \left(-\dfrac{2}{(x - 1)^3}\right) = \dfrac{2}{(x - 1)^3}.$$
On peut aussi retrouver ce résultat par la règle du quotient : avec $u(x) = x^2 - 2x$ et $v(x) = (x - 1)^2$,
$$g'(x) = \dfrac{(2x - 2)(x - 1)^2 - (x^2 - 2x) \times 2(x - 1)}{(x - 1)^4} = \dfrac{2(x - 1)\left[(x - 1)^2 - x(x - 2)\right]}{(x - 1)^4} = \dfrac{2}{(x - 1)^3}.$$
L'expression demandée est
$$g'(x) = \dfrac{2}{(x - 1)^3}.$$`,
          skills: ["Dérivée d'un quotient", "Dérivée de l'inverse", "Calcul de dérivée"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que la droite d'équation $x = 1$ est un axe de symétrie de $\mathcal{C}_g$, étudier le signe de $g'(x)$ et dresser le tableau de variations de $g$. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x \neq 1$, $g(2 - x) = g(x)$.`,
            r`$g$ est strictement croissante sur $\left]1\,;\,+\infty\right[$.`,
            r`$g$ est strictement décroissante sur $\left]-\infty\,;\,1\right[$.`,
            r`$g$ admet un maximum sur $\mathbb{R} \setminus \{1\}$.`,
            r`Pour tout réel $x \neq 1$, $g(x) \geqslant 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Soit $x$ un réel différent de $1$. Alors $2 - x \neq 1$ et
$$g(2 - x) = 1 - \dfrac{1}{(2 - x - 1)^2} = 1 - \dfrac{1}{(1 - x)^2} = 1 - \dfrac{1}{(x - 1)^2} = g(x).$$
En posant $x = 1 + h$ (avec $h \neq 0$), on obtient $g(1 + h) = g(1 - h)$ : la droite d'équation $x = 1$ est bien un axe de symétrie de $\mathcal{C}_g$. On peut donc réduire l'étude à l'intervalle $\left]1\,;\,+\infty\right[$.

Étudions le signe de $g'(x) = \dfrac{2}{(x - 1)^3}$. Le numérateur $2$ est positif, donc $g'(x)$ a le signe de $(x - 1)^3$, c'est-à-dire le signe de $x - 1$ :
- si $x < 1$, alors $g'(x) < 0$ : $g$ est strictement décroissante sur $\left]-\infty\,;\,1\right[$ ;
- si $x > 1$, alors $g'(x) > 0$ : $g$ est strictement croissante sur $\left]1\,;\,+\infty\right[$.

De plus, $\lim_{x \to 1} g(x) = -\infty$ (car $\dfrac{1}{(x-1)^2}$ tend vers $+\infty$), et quand $x$ tend vers $\pm\infty$, $\dfrac{1}{(x-1)^2}$ tend vers $0$, donc $g(x)$ tend vers $1$. Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\infty & & 1 & & +\infty \\ \hline
g'(x) & & - & \| & + & \\ \hline
g(x) & 1 & \searrow & -\infty & \nearrow & 1
\end{array}$$
Les courbes se rapprochent de la droite d'équation $x = 1$ (asymptote verticale) et de la droite d'équation $y = 1$ (asymptote horizontale).

Analysons les propositions :
- la première est vraie : c'est la symétrie établie ci-dessus (en posant $h = x - 1$, on a $2 - x = 1 - h$ et $g(2 - x) = g(x)$) ;
- la deuxième est vraie : $g' > 0$ sur $\left]1\,;\,+\infty\right[$ ;
- la troisième est vraie : $g' < 0$ sur $\left]-\infty\,;\,1\right[$ ;
- la quatrième est fausse : $g$ est majorée par $1$, mais $1$ n'est jamais atteint (pour $x \neq 1$, $g(x) = 1 - \dfrac{1}{(x-1)^2} < 1$) ; $g$ n'admet donc pas de maximum sur $\mathbb{R} \setminus \{1\}$ ;
- la cinquième est fausse : par exemple $g(0) = \dfrac{0 - 0}{1} = 0$ et $g\left(\dfrac{1}{2}\right) = \dfrac{\frac{1}{4} - 1}{\frac{1}{4}} = -3 < 0$, ou plus simplement $g(x)$ tend vers $-\infty$ quand $x$ tend vers $1$.

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Symétrie axiale", "Signe de la dérivée", "Variations", "Asymptotes", "Tableau de variations"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre l'équation $g(x) = -3$. Donner la valeur exacte de la plus petite solution.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Soit $x$ un réel différent de $1$. L'équation $g(x) = -3$ s'écrit
$$1 - \dfrac{1}{(x - 1)^2} = -3 \iff 1 + 3 = \dfrac{1}{(x - 1)^2} \iff \dfrac{1}{(x - 1)^2} = 4 \iff (x - 1)^2 = \dfrac{1}{4}.$$
Or $(x - 1)^2 = \dfrac{1}{4}$ équivaut à $x - 1 = \dfrac{1}{2}$ ou $x - 1 = -\dfrac{1}{2}$, c'est-à-dire
$$x = \dfrac{3}{2} \qquad \text{ou} \qquad x = \dfrac{1}{2}.$$
Ces deux valeurs sont différentes de $1$, donc elles sont bien dans l'ensemble de définition de $g$. L'équation admet donc deux solutions : $\dfrac{1}{2}$ et $\dfrac{3}{2}$. La plus petite est
$$\dfrac{1}{2} = 0{,}5.$$
Vérification : $g\left(\dfrac{1}{2}\right) = \dfrac{\frac{1}{4} - 1}{\left(-\frac{1}{2}\right)^2} = \dfrac{-\frac{3}{4}}{\frac{1}{4}} = -3$ et $g\left(\dfrac{3}{2}\right) = \dfrac{\frac{9}{4} - 3}{\left(\frac{1}{2}\right)^2} = \dfrac{-\frac{3}{4}}{\frac{1}{4}} = -3$. On retrouve la symétrie par rapport à la droite d'équation $x = 1$ : les deux solutions sont symétriques autour de $1$.`,
          skills: ["Équation", "Fonction inverse", "Symétrie", "Racines carrées"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout réel $k$, combien de solutions l'équation $g(x) = k$ admet-elle dans $\mathbb{R} \setminus \{1\}$ ?`,
          options: [
            r`Si $k < 1$ : exactement deux solutions ; si $k \geqslant 1$ : aucune solution.`,
            r`Si $k < 1$ : exactement une solution ; si $k \geqslant 1$ : aucune solution.`,
            r`Si $k < 1$ : exactement deux solutions ; si $k = 1$ : une solution ; si $k > 1$ : aucune solution.`,
            r`Pour tout réel $k$ : exactement deux solutions.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Soit $k$ un réel. Pour $x \neq 1$,
$$g(x) = k \iff 1 - \dfrac{1}{(x - 1)^2} = k \iff \dfrac{1}{(x - 1)^2} = 1 - k.$$
Le membre de gauche est strictement positif (car $(x - 1)^2 > 0$), donc :
- si $1 - k \leqslant 0$, c'est-à-dire $k \geqslant 1$, l'équation n'admet aucune solution ;
- si $1 - k > 0$, c'est-à-dire $k < 1$, l'équation équivaut à
$$(x - 1)^2 = \dfrac{1}{1 - k},$$
et comme $\dfrac{1}{1 - k} > 0$, elle admet exactement deux solutions :
$$x = 1 - \dfrac{1}{\sqrt{1 - k}} \qquad \text{et} \qquad x = 1 + \dfrac{1}{\sqrt{1 - k}},$$
toutes deux différentes de $1$.

On peut aussi lire ce résultat sur le tableau de variations : sur chaque intervalle $\left]-\infty\,;\,1\right[$ et $\left]1\,;\,+\infty\right[$, $g$ est strictement monotone et prend toutes les valeurs strictement inférieures à $1$ (avec $-\infty$ en la borne $1$ et $1$ comme limite en $\pm\infty$, non atteinte). Toute droite horizontale d'ordonnée $k < 1$ coupe donc $\mathcal{C}_g$ en exactement deux points, tandis qu'une droite d'ordonnée $k \geqslant 1$ ne la coupe pas.

La bonne réponse est la première proposition : si $k < 1$, exactement deux solutions ; si $k \geqslant 1$, aucune solution.`,
          skills: ["Discussion par cas", "Équation", "Variations", "Lecture graphique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fonction racine carrée moins x",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \sqrt{x^2 + 1} - x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que la fonction $x \mapsto \sqrt{u(x)}$ est dérivable en tout réel $x$ tel que $u(x) > 0$ (si $u$ est dérivable), de dérivée $\dfrac{u'(x)}{2\sqrt{u(x)}}$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x/sqrt(x^2+1)-1", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x$, $x^2 + 1 \geqslant 1 > 0$. La fonction $x \mapsto x^2 + 1$ est dérivable et strictement positive sur $\mathbb{R}$, donc par composition avec la racine carrée (dérivable sur $\left]0\,;\,+\infty\right[$), $x \mapsto \sqrt{x^2 + 1}$ est dérivable sur $\mathbb{R}$. La fonction $x \mapsto x$ l'est aussi, donc par différence $f$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$f'(x) = \dfrac{2x}{2\sqrt{x^2 + 1}} - 1 = \dfrac{x}{\sqrt{x^2 + 1}} - 1.$$
On peut réduire au même dénominateur :
$$f'(x) = \dfrac{x - \sqrt{x^2 + 1}}{\sqrt{x^2 + 1}}.$$
L'expression demandée est
$$f'(x) = \dfrac{x}{\sqrt{x^2 + 1}} - 1.$$`,
          skills: ["Dérivée d'une racine carrée", "Composition", "Calcul de dérivée"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Étudier le signe de $f'(x)$ et les variations de $f$ sur $\mathbb{R}$. Quelles propriétés de $f$ sont vraies ?`,
          options: [
            r`$f$ est strictement décroissante sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $f(x) > 0$.`,
            r`Pour tout réel $x$, $f(-x) = \dfrac{1}{f(x)}$.`,
            r`$f$ est paire.`,
            r`$f$ admet un minimum sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Pour tout réel $x$, on a $x^2 + 1 > x^2$, donc, la fonction racine carrée étant strictement croissante sur $\left[0\,;\,+\infty\right[$,
$$\sqrt{x^2 + 1} > \sqrt{x^2} = |x| \geqslant x.$$
Ainsi, $\sqrt{x^2 + 1} - x > 0$ et, en particulier,
$$x - \sqrt{x^2 + 1} < 0.$$
Comme le dénominateur $\sqrt{x^2 + 1}$ est strictement positif, on obtient
$$f'(x) = \dfrac{x - \sqrt{x^2 + 1}}{\sqrt{x^2 + 1}} < 0 \quad \text{pour tout réel } x.$$
La fonction $f$ est donc strictement décroissante sur $\mathbb{R}$ ; elle n'admet ni maximum ni minimum sur $\mathbb{R}$ (elle décroît strictement, et ses limites sont $+\infty$ en $-\infty$ et $0$ en $+\infty$).

D'autre part, pour tout réel $x$,
$$f(-x) = \sqrt{(-x)^2 + 1} - (-x) = \sqrt{x^2 + 1} + x.$$
Comme $f(x) > 0$, on peut calculer le produit :
$$f(x) \times f(-x) = \left(\sqrt{x^2 + 1} - x\right)\left(\sqrt{x^2 + 1} + x\right) = \left(\sqrt{x^2 + 1}\right)^2 - x^2 = x^2 + 1 - x^2 = 1.$$
Donc $f(-x) = \dfrac{1}{f(x)}$ pour tout réel $x$. On peut aussi l'écrire $f(x) = \dfrac{1}{\sqrt{x^2+1} + x}$ (quantité conjuguée).

Analysons les propositions :
- la première est vraie : $f'(x) < 0$ pour tout réel $x$ ;
- la deuxième est vraie : $\sqrt{x^2 + 1} > |x| \geqslant x$, donc $f(x) > 0$ ;
- la troisième est vraie : c'est l'identité $f(x)f(-x) = 1$ établie ci-dessus ;
- la quatrième est fausse : $f$ n'est pas paire ; par exemple $f(1) = \sqrt{2} - 1 \approx 0{,}414$ et $f(-1) = \sqrt{2} + 1 \approx 2{,}414$, donc $f(-1) \neq f(1)$ (on a en revanche $f(-1) = \frac{1}{f(1)}$) ;
- la cinquième est fausse : $f$ est strictement décroissante sur $\mathbb{R}$ ; elle est minorée par $0$ mais $f(x) > 0$ pour tout $x$, et $f(x)$ tend vers $0$ quand $x$ tend vers $+\infty$, donc $0$ n'est pas atteint : $f$ n'admet pas de minimum sur $\mathbb{R}$.

Les propriétés vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Quantité conjuguée", "Inégalités", "Minimum"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Montrer que l'équation $f(x) = 2$ admet une unique solution dans $\mathbb{R}$ et donner sa valeur exacte.`,
          answer: { type: "numeric", value: -0.75, tolerance: 0 },
          points: 1,
          solution: r`La fonction $f$ est strictement décroissante et continue sur $\mathbb{R}$ (elle est dérivable donc continue). De plus, $f(x) = \sqrt{x^2+1} - x$ tend vers $+\infty$ quand $x$ tend vers $-\infty$ et vers $0$ quand $x$ tend vers $+\infty$. Comme $2 > 0$, l'équation $f(x) = 2$ admet une unique solution dans $\mathbb{R}$ (théorème des valeurs intermédiaires pour une fonction strictement monotone).

Résolvons cette équation pour trouver sa valeur exacte :
$$\sqrt{x^2 + 1} - x = 2 \iff \sqrt{x^2 + 1} = x + 2.$$
Le membre de gauche est positif, donc il faut $x + 2 \geqslant 0$, c'est-à-dire $x \geqslant -2$. Sous cette condition, les deux membres sont positifs et on peut élever au carré :
$$x^2 + 1 = (x + 2)^2 = x^2 + 4x + 4 \iff 1 = 4x + 4 \iff 4x = -3 \iff x = -\dfrac{3}{4}.$$
La valeur $x = -\dfrac{3}{4}$ vérifie bien $x \geqslant -2$. Vérifions :
$$f\left(-\dfrac{3}{4}\right) = \sqrt{\dfrac{9}{16} + 1} - \left(-\dfrac{3}{4}\right) = \sqrt{\dfrac{25}{16}} + \dfrac{3}{4} = \dfrac{5}{4} + \dfrac{3}{4} = \dfrac{8}{4} = 2.$$
L'unique solution est donc
$$x = -\dfrac{3}{4} = -0{,}75.$$`,
          skills: ["TVI", "Équation", "Racine carrée", "Élévation au carré"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour tout réel $k > 0$, quelle est l'expression de l'unique solution de l'équation $f(x) = k$ ?`,
          options: [
            r`$x = \dfrac{1 - k^2}{2k}$`,
            r`$x = \dfrac{k^2 - 1}{2k}$`,
            r`$x = \dfrac{1 + k^2}{2k}$`,
            r`$x = \dfrac{1 - k}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Soit $k > 0$. La fonction $f$ étant strictement décroissante et continue sur $\mathbb{R}$, avec $\lim_{x \to -\infty} f(x) = +\infty$ et $\lim_{x \to +\infty} f(x) = 0$, l'équation $f(x) = k$ admet une unique solution dans $\mathbb{R}$. Résolvons-la :
$$\sqrt{x^2 + 1} - x = k \iff \sqrt{x^2 + 1} = x + k.$$
Le membre de gauche étant positif, il faut $x + k \geqslant 0$, c'est-à-dire $x \geqslant -k$. Sous cette condition, on élève au carré :
$$x^2 + 1 = (x + k)^2 = x^2 + 2kx + k^2 \iff 2kx = 1 - k^2 \iff x = \dfrac{1 - k^2}{2k}.$$
Vérifions la condition $x \geqslant -k$ :
$$x + k = \dfrac{1 - k^2}{2k} + k = \dfrac{1 - k^2 + 2k^2}{2k} = \dfrac{1 + k^2}{2k} > 0$$
car $k > 0$ et $1 + k^2 > 0$. La solution convient donc toujours, et l'unique solution de $f(x) = k$ est
$$x = \dfrac{1 - k^2}{2k}.$$
On vérifie avec $k = 2$ (question 11) : $x = \dfrac{1 - 4}{4} = -\dfrac{3}{4}$.

Vérifions les autres propositions sur l'exemple $k = 2$ :
- $\dfrac{k^2 - 1}{2k} = \dfrac{3}{4} \neq -\dfrac{3}{4}$ : fausse ;
- $\dfrac{1 + k^2}{2k} = \dfrac{5}{4} \neq -\dfrac{3}{4}$ : fausse ;
- $\dfrac{1 - k}{2} = -\dfrac{1}{2} \neq -\dfrac{3}{4}$ : fausse.

La bonne réponse est la première proposition : $x = \dfrac{1 - k^2}{2k}$.`,
          skills: ["Équation paramétrée", "Racine carrée", "Élévation au carré", "TVI"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : une inégalité rationnelle",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \dfrac{x}{x^2 + x + 1}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que, pour tout réel $x$,
$$x^2 + x + 1 = \left(x + \dfrac{1}{2}\right)^2 + \dfrac{3}{4} > 0,$$
donc $f$ est définie sur $\mathbb{R}$. Cette dernière partie est un problème « pour aller plus loin » : il s'agit d'établir une inégalité valable pour tout réel $x$ à l'aide de l'étude des variations de $f$.`,
      questions: [
        {
          id: "13",
          label: "13.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(1-x^2)/(x^2+x+1)^2", variable: "x" },
          points: 1.25,
          solution: r`Posons $u(x) = x$ et $v(x) = x^2 + x + 1$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, avec $u'(x) = 1$ et $v'(x) = 2x + 1$. De plus, pour tout réel $x$, $v(x) = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} \geqslant \frac{3}{4} > 0$, donc $v$ ne s'annule jamais : $f = \dfrac{u}{v}$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$f'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{1 \times (x^2 + x + 1) - x(2x + 1)}{(x^2 + x + 1)^2} = \dfrac{x^2 + x + 1 - 2x^2 - x}{(x^2 + x + 1)^2} = \dfrac{1 - x^2}{(x^2 + x + 1)^2}.$$
On peut factoriser le numérateur : $1 - x^2 = (1 - x)(1 + x)$. L'expression demandée est
$$f'(x) = \dfrac{1 - x^2}{(x^2 + x + 1)^2}.$$`,
          skills: ["Dérivée d'un quotient", "Calcul de dérivée", "Second degré", "Factorisation"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`Étudier le signe de $f'(x)$, dresser le tableau de variations de $f$ sur $\mathbb{R}$ et déterminer les extremums de $f$. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $[-1\,;\,1]$.`,
            r`$f$ est strictement décroissante sur $\left]-\infty\,;\,-1\right]$.`,
            r`$f$ est strictement croissante sur $[1\,;\,+\infty[$.`,
            r`$f'(-1) = f'(1) = 0$.`,
            r`$f$ admet un extremum local en $x = 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Pour tout réel $x$, le dénominateur $(x^2 + x + 1)^2$ est strictement positif. Le signe de $f'(x)$ est donc celui de $1 - x^2 = (1 - x)(1 + x)$ :
- si $x < -1$, alors $f'(x) < 0$ : $f$ est strictement décroissante ;
- si $x = -1$, $f'(-1) = 0$ ;
- si $-1 < x < 1$, alors $f'(x) > 0$ : $f$ est strictement croissante ;
- si $x = 1$, $f'(1) = 0$ ;
- si $x > 1$, alors $f'(x) < 0$ : $f$ est strictement décroissante.

Calculons les valeurs remarquables :
$$f(-1) = \dfrac{-1}{1 - 1 + 1} = -1, \qquad f(0) = 0, \qquad f(1) = \dfrac{1}{1 + 1 + 1} = \dfrac{1}{3}.$$
Aux bornes, pour $x \neq 0$, $f(x) = \dfrac{1}{x + 1 + \frac{1}{x}}$ ; comme $x + 1 + \dfrac{1}{x}$ tend vers $-\infty$ quand $x$ tend vers $-\infty$ et vers $+\infty$ quand $x$ tend vers $+\infty$, on obtient
$$\lim_{x \to -\infty} f(x) = 0 \qquad \text{et} \qquad \lim_{x \to +\infty} f(x) = 0.$$
Plus précisément, $f(x) > 0$ pour $x > 0$ et $f(x) < 0$ pour $x < 0$. Le tableau de variations est donc :
$$\begin{array}{c|ccccccc}
x & -\infty & & -1 & & 1 & & +\infty \\ \hline
f'(x) & & - & 0 & + & 0 & - & \\ \hline
f(x) & 0 & \searrow & -1 & \nearrow & \dfrac{1}{3} & \searrow & 0
\end{array}$$
Ainsi, $f$ admet un minimum global sur $\mathbb{R}$ égal à $-1$, atteint en $x = -1$, et un maximum global sur $\mathbb{R}$ égal à $\dfrac{1}{3}$, atteint en $x = 1$.

Analysons les propositions :
- la première est vraie : $f' > 0$ sur $\left]-1\,;\,1\right[$ ;
- la deuxième est vraie : $f' < 0$ sur $\left]-\infty\,;\,-1\right[$ ;
- la troisième est fausse : sur $\left]1\,;\,+\infty\right[$, $f' < 0$, donc $f$ est strictement décroissante (elle décroît de $\dfrac{1}{3}$ vers $0$) ;
- la quatrième est vraie : $f'(-1) = 0$ et $f'(1) = 0$ car le numérateur $1 - x^2$ s'annule en $x = \pm 1$ ;
- la cinquième est fausse : $f'(0) = \dfrac{1}{(1)^2} = 1 \neq 0$, et $f$ est strictement croissante au voisinage de $0$ (par exemple $f(-0{,}1) < f(0) < f(0{,}1)$) ; $x = 0$ n'est pas un extremum local.

Les propositions vraies sont donc la première, la deuxième et la quatrième.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums globaux", "Tableau de variations", "Limites"],
        },
        {
          id: "15",
          label: "15.",
          prompt: r`Pour aller plus loin : en déduire que, pour tout réel $x$, $-1 \leqslant \dfrac{x}{x^2 + x + 1} \leqslant \dfrac{1}{3}$. Donner la valeur exacte du plus petit réel $M$ tel que $\dfrac{x}{x^2 + x + 1} \leqslant M$ pour tout réel $x$.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.25,
          solution: r`D'après le tableau de variations de la question 14, la fonction $f$ est minorée par $-1$ et majorée par $\dfrac{1}{3}$ sur $\mathbb{R}$ : pour tout réel $x$,
$$-1 \leqslant \dfrac{x}{x^2 + x + 1} \leqslant \dfrac{1}{3}.$$
On peut d'ailleurs retrouver directement chacune de ces deux inégalités par un carré, sans dérivation :
$$\dfrac{1}{3} - \dfrac{x}{x^2 + x + 1} = \dfrac{(x^2 + x + 1) - 3x}{3(x^2 + x + 1)} = \dfrac{x^2 - 2x + 1}{3(x^2 + x + 1)} = \dfrac{(x - 1)^2}{3(x^2 + x + 1)} \geqslant 0,$$
$$\dfrac{x}{x^2 + x + 1} + 1 = \dfrac{x + x^2 + x + 1}{x^2 + x + 1} = \dfrac{x^2 + 2x + 1}{x^2 + x + 1} = \dfrac{(x + 1)^2}{x^2 + x + 1} \geqslant 0,$$
car $x^2 + x + 1 > 0$ pour tout réel $x$. L'égalité à droite a lieu si et seulement si $x = 1$, et l'inégalité de gauche est une égalité si et seulement si $x = -1$.

Montrons que $\dfrac{1}{3}$ est le plus petit réel $M$ vérifiant $f(x) \leqslant M$ pour tout réel $x$ :
- la valeur $x = 1$ donne $f(1) = \dfrac{1}{3}$, donc tout réel $M$ tel que $f(x) \leqslant M$ pour tout $x$ vérifie nécessairement $M \geqslant \dfrac{1}{3}$ ;
- réciproquement, $M = \dfrac{1}{3}$ convient, d'après l'inégalité $f(x) \leqslant \dfrac{1}{3}$ démontrée ci-dessus.

Le plus petit réel $M$ est donc
$$M = \dfrac{1}{3},$$
c'est-à-dire le maximum de $f$ sur $\mathbb{R}$.`,
          skills: ["Inégalités", "Maximum", "Second degré", "Mise au même dénominateur", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
