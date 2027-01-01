import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Étude des fonctions n°4.
 * Problème de synthèse en trois exercices réinvestissant la dérivation et le
 * second degré : fonction rationnelle impaire et nombre de solutions (6,75 pts) ;
 * optimisation d'une boîte sans couvercle (6,75 pts) ; distance d'un point à
 * une parabole (6,5 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-1re-etude-fonctions-4",
  levelId: "premiere",
  chapterId: "1re-etude-fonctions",
  title: "Devoir type LLG / Henry-IV — Étude des fonctions (1re spé) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : fonction rationnelle impaire et nombre de solutions, optimisation d'une boîte sans couvercle à base carrée, distance d'un point à une parabole. Réinvestit la dérivation et le second degré. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions impaires",
    "Optimisation",
    "Second degré",
    "Dérivation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Fonction rationnelle impaire et nombre de solutions",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$ par
$$f(x) = \dfrac{x^3}{x^2 - 1}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que si une fonction est dérivable et strictement monotone sur un intervalle $I$, alors, pour tout réel $k$ compris entre les valeurs de la fonction aux bornes de $I$, l'équation $f(x) = k$ admet une unique solution dans $I$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\left]-\infty\,;\,-1\right[$ et sur chacun des intervalles $\left]-1\,;\,1\right[$ et $\left]1\,;\,+\infty\right[$, puis donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2*(x^2-3)/(x^2-1)^2", variable: "x" },
          points: 1.75,
          solution: r`Écrivons $f = \dfrac{u}{v}$ avec $u(x) = x^3$ et $v(x) = x^2 - 1$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, de dérivées $u'(x) = 3x^2$ et $v'(x) = 2x$. La fonction $v$ s'annule en $x = -1$ et en $x = 1$, donc $f$ est dérivable sur chacun des intervalles $\left]-\infty\,;\,-1\right[$, $\left]-1\,;\,1\right[$ et $\left]1\,;\,+\infty\right[$.

Pour tout réel $x \neq \pm 1$,
$$f'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{3x^2(x^2 - 1) - x^3 \times 2x}{(x^2 - 1)^2}.$$
Développons le numérateur :
$$3x^2(x^2 - 1) - 2x^4 = 3x^4 - 3x^2 - 2x^4 = x^4 - 3x^2 = x^2(x^2 - 3).$$
Ainsi,
$$f'(x) = \dfrac{x^2(x^2 - 3)}{(x^2 - 1)^2}.$$
L'expression demandée est $f'(x) = \dfrac{x^2(x^2 - 3)}{(x^2 - 1)^2}$.`,
          skills: ["Dérivée d'un quotient", "Calcul de dérivée", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier la parité de $f$ et en déduire une propriété de symétrie de $\mathcal{C}_f$. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x \neq \pm 1$, $f(-x) = -f(x)$.`,
            r`L'origine $O$ du repère est un centre de symétrie de $\mathcal{C}_f$.`,
            r`$f(-2) = f(2)$.`,
            r`La droite d'équation $x = 1$ est un axe de symétrie de $\mathcal{C}_f$.`,
            r`$f$ est une fonction impaire.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`L'ensemble de définition $\mathbb{R} \setminus \{-1\,;\,1\}$ est symétrique par rapport à $0$. Pour tout réel $x \neq \pm 1$,
$$f(-x) = \dfrac{(-x)^3}{(-x)^2 - 1} = \dfrac{-x^3}{x^2 - 1} = -f(x).$$
La fonction $f$ est donc impaire. Graphiquement, $\mathcal{C}_f$ est symétrique par rapport à l'origine $O$ du repère : pour tout point $M(x\,;\,f(x))$ de $\mathcal{C}_f$, son symétrique par rapport à $O$, de coordonnées $(-x\,;\,-f(x))$, appartient aussi à $\mathcal{C}_f$. On peut ainsi réduire l'étude à $\left[0\,;\,1\right[$ et $\left]1\,;\,+\infty\right[$.

Analysons les propositions :
- la première est vraie : c'est le calcul ci-dessus ;
- la deuxième est vraie : c'est l'interprétation graphique de l'imparité ;
- la troisième est fausse : $f(-2) = \dfrac{(-2)^3}{(-2)^2 - 1} = -\dfrac{8}{3}$ et $f(2) = \dfrac{8}{3}$, ces valeurs sont opposées et non égales ;
- la quatrième est fausse : la symétrie par rapport à la droite d'équation $x = 1$ n'est pas une propriété de $\mathcal{C}_f$ (la courbe n'est pas invariante par cette symétrie ; par exemple le point $(2\,;\,\frac{8}{3})$ aurait pour symétrique $(0\,;\,\frac{8}{3})$, or $f(0) = 0$) ;
- la cinquième est vraie, d'après le calcul de $f(-x)$.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Fonctions impaires", "Symétrie centrale", "Parité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$, dresser le tableau de variations complet de $f$ et déterminer ses extremums locaux. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ admet un maximum local en $x = -\sqrt{3}$, égal à $-\dfrac{3\sqrt{3}}{2}$.`,
            r`$f$ admet un minimum local en $x = \sqrt{3}$, égal à $\dfrac{3\sqrt{3}}{2}$.`,
            r`$f$ est strictement croissante sur $\left[\sqrt{3}\,;\,+\infty\right[$.`,
            r`$f$ est strictement croissante sur $\left]-\infty\,;\,-1\right[$.`,
            r`$f(0) = 0$ est un maximum local de $f$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`On a $f'(x) = \dfrac{x^2(x^2 - 3)}{(x^2 - 1)^2}$. Pour $x \neq \pm 1$, le numérateur $x^2 \geqslant 0$ et le dénominateur $(x^2 - 1)^2 > 0$. Le signe de $f'(x)$ est donc celui de $x^2 - 3 = \left(x - \sqrt{3}\right)\left(x + \sqrt{3}\right)$, sauf en $x = 0$ où $f'(0) = 0$ sans changement de signe :
- $f'(x) > 0$ sur $\left]-\infty\,;\,-\sqrt{3}\right[$ et sur $\left]\sqrt{3}\,;\,+\infty\right[$ ;
- $f'(x) < 0$ sur $\left]-\sqrt{3}\,;\,-1\right[$, sur $\left]-1\,;\,0\right[$, sur $\left]0\,;\,1\right[$ et sur $\left]1\,;\,\sqrt{3}\right[$ ;
- $f'(-\sqrt{3}) = f'(0) = f'(\sqrt{3}) = 0$.

Calculons les valeurs remarquables et les limites :
$$f(-\sqrt{3}) = \dfrac{(-\sqrt{3})^3}{(-\sqrt{3})^2 - 1} = \dfrac{-3\sqrt{3}}{3 - 1} = -\dfrac{3\sqrt{3}}{2}, \qquad f(\sqrt{3}) = \dfrac{3\sqrt{3}}{3 - 1} = \dfrac{3\sqrt{3}}{2}, \qquad f(0) = 0.$$
Aux bornes : $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$ (car $f(x) = x \cdot \dfrac{x^2}{x^2-1}$ et $\dfrac{x^2}{x^2-1}$ tend vers $1$) ; $\lim_{x \to -1^-} f(x) = -\infty$ (numérateur $\to -1$, dénominateur $\to 0^+$), $\lim_{x \to -1^+} f(x) = +\infty$, $\lim_{x \to 1^-} f(x) = -\infty$, $\lim_{x \to 1^+} f(x) = +\infty$.

Le tableau de variations est donc :
$$\begin{array}{c|ccccccccccccccc}
x & -\infty & & -\sqrt{3} & & -1 & & & 0 & & 1 & & & \sqrt{3} & & +\infty \\ \hline
f'(x) & & + & 0 & - & \| & & - & 0 & - & \| & & - & 0 & + & \\ \hline
f(x) & -\infty & \nearrow & -\dfrac{3\sqrt{3}}{2} & \searrow & -\infty & +\infty & \searrow & 0 & \searrow & -\infty & +\infty & \searrow & \dfrac{3\sqrt{3}}{2} & \nearrow & +\infty
\end{array}$$

Analysons les propositions :
- la première est vraie : en $-\sqrt{3}$, $f'$ passe du signe $+$ au signe $-$, donc $f$ admet un maximum local égal à $-\dfrac{3\sqrt{3}}{2}$ ;
- la deuxième est vraie : en $\sqrt{3}$, $f'$ passe du signe $-$ au signe $+$, donc $f$ admet un minimum local égal à $\dfrac{3\sqrt{3}}{2}$ ;
- la troisième est vraie : $f' > 0$ sur $\left]\sqrt{3}\,;\,+\infty\right[$ ;
- la quatrième est fausse : sur $\left]-\infty\,;\,-1\right[$, $f$ croît sur $\left]-\infty\,;\,-\sqrt{3}\right]$ puis décroît sur $\left[-\sqrt{3}\,;\,-1\right[$ ; elle n'est pas croissante sur tout $\left]-\infty\,;\,-1\right[$ ;
- la cinquième est fausse : en $x = 0$, $f'$ s'annule sans changer de signe (négative avant et après $0$) ; $f$ est strictement décroissante sur $\left]-1\,;\,1\right[$, donc $f(0) = 0$ n'est pas un extremum local (la courbe admet en $O$ une tangente horizontale, sans changer de sens de variation).

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums locaux", "Limites", "Tableau de variations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le nombre de solutions de l'équation $f(x) = 3$ dans $\mathbb{R}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Étudions l'équation $f(x) = 3$ sur chaque intervalle du tableau de variations. On a $3 > \dfrac{3\sqrt{3}}{2}$ car $\dfrac{3\sqrt{3}}{2} < 3 \iff \sqrt{3} < 2 \iff 3 < 4$, ce qui est vrai.

- Sur $\left]-\infty\,;\,-1\right[$ : $f(x) \leqslant -\dfrac{3\sqrt{3}}{2} < 0 < 3$, donc aucune solution.
- Sur $\left]-1\,;\,1\right[$ : $f$ est strictement décroissante et continue, avec $\lim_{x \to -1^+} f(x) = +\infty$ et $\lim_{x \to 1^-} f(x) = -\infty$. Comme $3$ est compris entre ces deux limites, l'équation $f(x) = 3$ admet une unique solution dans $\left]-1\,;\,1\right[$ (théorème des valeurs intermédiaires pour une fonction strictement monotone). Plus précisément, comme $f(0) = 0 < 3$, cette solution est dans $\left]-1\,;\,0\right[$.
- Sur $\left]1\,;\,+\infty\right[$ : $f$ est strictement décroissante sur $\left]1\,;\,\sqrt{3}\right]$ de $+\infty$ à $\dfrac{3\sqrt{3}}{2} < 3$, donc l'équation $f(x) = 3$ admet une unique solution dans $\left]1\,;\,\sqrt{3}\right[$ ; puis $f$ est strictement croissante sur $\left[\sqrt{3}\,;\,+\infty\right[$ de $\dfrac{3\sqrt{3}}{2}$ à $+\infty$, donc l'équation admet une unique solution dans $\left]\sqrt{3}\,;\,+\infty\right[$.

Ces trois solutions sont dans des intervalles disjoints, elles sont distinctes. L'équation $f(x) = 3$ admet donc exactement
$$3$$
solutions réelles.

On peut le vérifier par le calcul : $f(x) = 3 \iff x^3 = 3x^2 - 3 \iff x^3 - 3x^2 + 3 = 0$. En posant $p(x) = x^3 - 3x^2 + 3$, on a $p(-1) = -1 < 0$, $p(0) = 3 > 0$, $p(1) = 1 > 0$, $p(2) = -1 < 0$, $p(3) = 3 > 0$ : il y a bien une racine dans chacun des intervalles $\left]-1\,;\,0\right[$, $\left]1\,;\,2\right[$ et $\left]2\,;\,3\right[$, et pas d'autre racine réelle (le tableau de variations de $f$ garantit qu'il n'y en a pas d'autres).`,
          skills: ["TVI", "Stricte monotonie", "Nombre de solutions", "Comparaison de nombres"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Optimisation d'une boîte sans couvercle",
      statement: r`On fabrique une boîte parallélépipédique sans couvercle dont la base est un carré. Le volume de la boîte est de $32\ \text{cm}^3$. On note $x$ le côté de la base carrée (en cm) et $h$ la hauteur de la boîte (en cm). L'aire totale $S(x)$ de la boîte (fond et quatre faces latérales) est exprimée en $\text{cm}^2$. Cet exercice réinvestit la dérivation et le second degré.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $x > 0$, exprimer $h$ en fonction de $x$, puis donner l'expression de l'aire totale $S(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2+128/x", variable: "x" },
          points: 1.5,
          solution: r`Comme $x$ est le côté d'un carré et $h$ une hauteur, on a $x > 0$ et $h > 0$. Le volume de la boîte est
$$V = x^2 \times h = 32,$$
donc
$$h = \dfrac{32}{x^2}.$$
La boîte est formée d'un fond carré d'aire $x^2$ et de quatre faces latérales rectangulaires, chacune d'aire $x \times h$. Ainsi,
$$S(x) = x^2 + 4xh = x^2 + 4x \times \dfrac{32}{x^2} = x^2 + \dfrac{128}{x}.$$
L'expression demandée est
$$S(x) = x^2 + \dfrac{128}{x}, \qquad x > 0.$$
Vérification : pour $x = 4$, on a $h = \dfrac{32}{16} = 2$ et $S(4) = 16 + 4 \times 4 \times 2 = 16 + 32 = 48$, ce que donne aussi la formule $4^2 + \dfrac{128}{4} = 16 + 32 = 48$.`,
          skills: ["Modélisation", "Volume", "Aire", "Expression algébrique"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Justifier que $S$ est dérivable sur $\left]0\,;\,+\infty\right[$, donner l'expression de $S'(x)$, étudier le signe de $S'(x)$ et dresser le tableau de variations de $S$ sur $\left]0\,;\,+\infty\right[$. Quelles propositions sont vraies ?`,
          options: [
            r`$S$ est strictement décroissante sur $\left]0\,;\,4\right]$ et strictement croissante sur $\left[4\,;\,+\infty\right[$.`,
            r`$S(4) = 48$ est le minimum de $S$ sur $\left]0\,;\,+\infty\right[$.`,
            r`L'aire totale de la boîte est minimale lorsque $x = 4$ et $h = 2$.`,
            r`$S$ admet un maximum sur $\left]0\,;\,+\infty\right[$.`,
            r`L'aire totale est minimale lorsque la boîte est un cube (c'est-à-dire lorsque $x = h$).`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`La fonction $x \mapsto x^2$ est dérivable sur $\mathbb{R}$ et la fonction $x \mapsto \dfrac{1}{x}$ est dérivable sur $\left]0\,;\,+\infty\right[$ (de dérivée $-\dfrac{1}{x^2}$). Par somme, $S$ est dérivable sur $\left]0\,;\,+\infty\right[$ et, pour tout $x > 0$,
$$S'(x) = 2x - \dfrac{128}{x^2} = \dfrac{2x^3 - 128}{x^2} = \dfrac{2(x^3 - 64)}{x^2}.$$
Or $64 = 4^3$ et, pour tout réel $x$,
$$x^3 - 64 = x^3 - 4^3 = (x - 4)(x^2 + 4x + 16).$$
Pour $x > 0$, on a $x^2 > 0$ et $x^2 + 4x + 16 > 0$, donc $S'(x)$ a le signe de $x - 4$ :
- si $0 < x < 4$, alors $S'(x) < 0$ : $S$ est strictement décroissante ;
- si $x = 4$, $S'(4) = 0$ ;
- si $x > 4$, alors $S'(x) > 0$ : $S$ est strictement croissante.

De plus, $\lim_{x \to 0^+} S(x) = +\infty$ (car $\dfrac{128}{x} \to +\infty$) et $\lim_{x \to +\infty} S(x) = +\infty$ (car $x^2 \to +\infty$ et $\dfrac{128}{x} \to 0$). Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & 0 & & 4 & & +\infty \\ \hline
S'(x) & & - & 0 & + & \\ \hline
S(x) & +\infty & \searrow & 48 & \nearrow & +\infty
\end{array}$$

Analysons les propositions :
- la première est vraie, d'après le signe de $S'$ ;
- la deuxième est vraie : $S(4) = 4^2 + \dfrac{128}{4} = 16 + 32 = 48$, et c'est le minimum de $S$ sur $\left]0\,;\,+\infty\right[$ ;
- la troisième est vraie : pour $x = 4$, la hauteur vaut $h = \dfrac{32}{4^2} = \dfrac{32}{16} = 2$ ; c'est bien la configuration qui donne l'aire minimale ;
- la quatrième est fausse : $S$ tend vers $+\infty$ en $0$ et en $+\infty$ et décroît puis croît ; elle n'est pas majorée, elle n'admet donc aucun maximum sur $\left]0\,;\,+\infty\right[$ ;
- la cinquième est fausse : au minimum, $x = 4$ et $h = 2 \neq x$ ; la boîte n'est pas un cube (d'ailleurs un cube de côté $x$ aurait un volume $x^3$ et une aire $5x^2$, et le minimum de $S$ n'est pas obtenu pour $x = h$).

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Dérivée d'une fonction rationnelle", "Signe de la dérivée", "Variations", "Minimum", "Optimisation"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Donner la valeur exacte de l'aire totale minimale de la boîte, en $\text{cm}^2$.`,
          answer: { type: "numeric", value: 48, tolerance: 0 },
          points: 1.75,
          solution: r`D'après le tableau de variations, l'aire totale $S$ atteint son minimum en $x = 4$. Calculons ce minimum :
$$S(4) = 4^2 + \dfrac{128}{4} = 16 + 32 = 48.$$
L'aire totale minimale de la boîte est donc
$$48\ \text{cm}^2,$$
obtenue pour une base carrée de côté $4$ cm et une hauteur $h = \dfrac{32}{16} = 2$ cm. Vérifions directement l'aire : fond $4 \times 4 = 16\ \text{cm}^2$, quatre faces latérales de $4 \times 2 = 8\ \text{cm}^2$ chacune, soit $32\ \text{cm}^2$ ; au total $16 + 32 = 48\ \text{cm}^2$.`,
          skills: ["Minimum", "Optimisation", "Calcul de valeurs"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les dimensions suivantes, lesquelles correspondent à la boîte d'aire totale minimale (pour un volume de $32\ \text{cm}^3$) ?`,
          options: [
            r`$x = 4\ \text{cm}$ et $h = 2\ \text{cm}$`,
            r`$x = 2\ \text{cm}$ et $h = 8\ \text{cm}$`,
            r`$x = 8\ \text{cm}$ et $h = 0{,}5\ \text{cm}$`,
            r`$x = 4\ \text{cm}$ et $h = 4\ \text{cm}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après l'étude des variations, l'aire totale est minimale pour $x = 4$ cm, et la relation $h = \dfrac{32}{x^2}$ donne alors
$$h = \dfrac{32}{4^2} = \dfrac{32}{16} = 2\ \text{cm}.$$
La boîte optimale a donc pour dimensions $x = 4$ cm et $h = 2$ cm : c'est la première proposition.

Vérifions les autres propositions en calculant l'aire correspondante $S(x) = x^2 + \dfrac{128}{x}$ :
- pour $x = 2$ et $h = 8$ : le volume est bien $2^2 \times 8 = 32\ \text{cm}^3$, mais $S(2) = 4 + \dfrac{128}{2} = 4 + 64 = 68\ \text{cm}^2 > 48\ \text{cm}^2$ ;
- pour $x = 8$ et $h = 0{,}5$ : le volume est bien $8^2 \times 0{,}5 = 64 \times 0{,}5 = 32\ \text{cm}^3$, mais $S(8) = 64 + \dfrac{128}{8} = 64 + 16 = 80\ \text{cm}^2 > 48\ \text{cm}^2$ ;
- pour $x = 4$ et $h = 4$ : le volume vaudrait $4^2 \times 4 = 64\ \text{cm}^3 \neq 32\ \text{cm}^3$, ces dimensions ne correspondent pas à une boîte de volume $32\ \text{cm}^3$ (et l'aire vaudrait $16 + 4 \times 4 \times 4 = 80\ \text{cm}^2$).

La bonne réponse est donc la première proposition.`,
          skills: ["Optimisation", "Volume", "Aire", "Lecture du tableau de variations"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Distance d'un point à une parabole",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la parabole $\mathcal{P}$ d'équation $y = x^2$ et le point $A(0\,;\,2)$. Pour tout réel $x$, on note $M_x$ le point de $\mathcal{P}$ d'abscisse $x$, et $f(x)$ la distance $AM_x$ :
$$f(x) = AM_x = \sqrt{x^2 + (x^2 - 2)^2}.$$
L'objectif de l'exercice est de déterminer la distance minimale de $A$ à $\mathcal{P}$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que, pour tout réel $x$, $f(x) = \sqrt{x^4 - 3x^2 + 4}$. Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(2*x^3-3*x)/sqrt(x^4-3*x^2+4)", variable: "x" },
          points: 1.75,
          solution: r`Le point $M_x$ de $\mathcal{P}$ d'abscisse $x$ a pour coordonnées $(x\,;\,x^2)$. La distance $AM_x$ vaut donc
$$f(x) = \sqrt{(x - 0)^2 + (x^2 - 2)^2} = \sqrt{x^2 + (x^2 - 2)^2}.$$
Développons l'expression sous la racine :
$$x^2 + (x^2 - 2)^2 = x^2 + x^4 - 4x^2 + 4 = x^4 - 3x^2 + 4.$$
Ainsi,
$$f(x) = \sqrt{x^4 - 3x^2 + 4}.$$

Pour tout réel $x$, on a $x^4 - 3x^2 + 4 = \left(x^2 - \dfrac{3}{2}\right)^2 + \dfrac{7}{4} \geqslant \dfrac{7}{4} > 0$ (voir question 10). La fonction polynôme $u(x) = x^4 - 3x^2 + 4$ est dérivable sur $\mathbb{R}$ et strictement positive sur $\mathbb{R}$ ; par composition avec la racine carrée (dérivable sur $\left]0\,;\,+\infty\right[$), $f$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$f'(x) = \dfrac{u'(x)}{2\sqrt{u(x)}} = \dfrac{4x^3 - 6x}{2\sqrt{x^4 - 3x^2 + 4}} = \dfrac{2x^3 - 3x}{\sqrt{x^4 - 3x^2 + 4}}.$$
On peut aussi factoriser le numérateur : $2x^3 - 3x = x(2x^2 - 3)$. L'expression demandée est
$$f'(x) = \dfrac{2x^3 - 3x}{\sqrt{x^4 - 3x^2 + 4}}.$$`,
          skills: ["Distance", "Géométrie repérée", "Dérivée d'une racine carrée", "Composition", "Second degré"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Montrer que, pour tout réel $x$,
$$x^4 - 3x^2 + 4 = \left(x^2 - \dfrac{3}{2}\right)^2 + \dfrac{7}{4},$$
puis déterminer le minimum de $f$ sur $\mathbb{R}$ et les valeurs de $x$ pour lesquelles il est atteint. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $f(-x) = f(x)$.`,
            r`Pour tout réel $x$, $f(x) \geqslant \dfrac{\sqrt{7}}{2}$.`,
            r`Le minimum de $f$ sur $\mathbb{R}$ est $\dfrac{\sqrt{7}}{2}$, atteint pour $x = -\dfrac{\sqrt{6}}{2}$ et $x = \dfrac{\sqrt{6}}{2}$.`,
            r`Pour tout réel $x$, $f(x) \geqslant \dfrac{3}{2}$.`,
            r`Le minimum de $f$ sur $\mathbb{R}$ est $f(\sqrt{2}) = \sqrt{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Développons $\left(x^2 - \dfrac{3}{2}\right)^2$ :
$$\left(x^2 - \dfrac{3}{2}\right)^2 = x^4 - 2 \times x^2 \times \dfrac{3}{2} + \dfrac{9}{4} = x^4 - 3x^2 + \dfrac{9}{4}.$$
En ajoutant $\dfrac{7}{4}$ :
$$\left(x^2 - \dfrac{3}{2}\right)^2 + \dfrac{7}{4} = x^4 - 3x^2 + \dfrac{9}{4} + \dfrac{7}{4} = x^4 - 3x^2 + \dfrac{16}{4} = x^4 - 3x^2 + 4.$$
Ainsi, pour tout réel $x$,
$$x^4 - 3x^2 + 4 = \left(x^2 - \dfrac{3}{2}\right)^2 + \dfrac{7}{4}.$$

Comme un carré est positif ou nul, on en déduit
$$x^4 - 3x^2 + 4 \geqslant \dfrac{7}{4},$$
avec égalité si et seulement si $x^2 = \dfrac{3}{2}$, c'est-à-dire $x = \sqrt{\dfrac{3}{2}} = \dfrac{\sqrt{6}}{2}$ ou $x = -\dfrac{\sqrt{6}}{2}$. La fonction racine carrée étant croissante sur $\left[0\,;\,+\infty\right[$,
$$f(x) = \sqrt{x^4 - 3x^2 + 4} \geqslant \sqrt{\dfrac{7}{4}} = \dfrac{\sqrt{7}}{2},$$
avec égalité pour $x = \pm\dfrac{\sqrt{6}}{2}$. Le minimum de $f$ sur $\mathbb{R}$ est donc
$$\dfrac{\sqrt{7}}{2} \approx 1{,}323,$$
atteint en deux points de $\mathcal{P}$ symétriques par rapport à l'axe des ordonnées.

Analysons les propositions :
- la première est vraie : $f(-x) = \sqrt{(-x)^4 - 3(-x)^2 + 4} = \sqrt{x^4 - 3x^2 + 4} = f(x)$ (géométriquement, $A$ est sur l'axe de symétrie de $\mathcal{P}$) ;
- la deuxième est vraie : c'est l'inégalité établie ci-dessus ;
- la troisième est vraie : le minimum vaut $\dfrac{\sqrt{7}}{2}$ et il est atteint lorsque $x^2 = \dfrac{3}{2}$, c'est-à-dire $x = \pm\dfrac{\sqrt{6}}{2}$ (en effet $\sqrt{\dfrac{3}{2}} = \dfrac{\sqrt{3}}{\sqrt{2}} = \dfrac{\sqrt{6}}{2}$) ;
- la quatrième est fausse : $\dfrac{\sqrt{7}}{2} = \sqrt{\dfrac{7}{4}} = \sqrt{1{,}75} < \sqrt{2{,}25} = \dfrac{3}{2}$ ; par exemple $f\left(\dfrac{\sqrt{6}}{2}\right) = \dfrac{\sqrt{7}}{2} < \dfrac{3}{2}$ fournit un contre-exemple ;
- la cinquième est fausse : on a $f(\sqrt{2}) = \sqrt{(\sqrt{2})^4 - 3(\sqrt{2})^2 + 4} = \sqrt{4 - 6 + 4} = \sqrt{2} \approx 1{,}414$, mais ce n'est pas le minimum puisque $\dfrac{\sqrt{7}}{2} \approx 1{,}323 < \sqrt{2}$.

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Forme canonique", "Second degré", "Minimum", "Racines carrées", "Parité"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer le nombre de points de la parabole $\mathcal{P}$ situés à une distance égale à $2$ du point $A$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Un point $M_x$ de $\mathcal{P}$ est à distance $2$ de $A$ si et seulement si $f(x) = 2$, c'est-à-dire
$$\sqrt{x^4 - 3x^2 + 4} = 2.$$
Les deux membres étant positifs, cette équation équivaut à
$$x^4 - 3x^2 + 4 = 4 \iff x^4 - 3x^2 = 0 \iff x^2\left(x^2 - 3\right) = 0.$$
Or $x^2(x^2 - 3) = 0$ équivaut à $x^2 = 0$ ou $x^2 = 3$, soit
$$x = 0, \qquad x = \sqrt{3}, \qquad x = -\sqrt{3}.$$
Il y a donc trois points de $\mathcal{P}$ à distance $2$ de $A$ :
- le point $M_0(0\,;\,0)$ : $AM_0 = \sqrt{0 + (0 - 2)^2} = 2$ ;
- le point $M_{\sqrt{3}}(\sqrt{3}\,;\,3)$ : $AM_{\sqrt{3}} = \sqrt{3 + (3 - 2)^2} = \sqrt{4} = 2$ ;
- le point $M_{-\sqrt{3}}(-\sqrt{3}\,;\,3)$ : $AM_{-\sqrt{3}} = \sqrt{3 + (3 - 2)^2} = 2$.

Le nombre de points cherché est donc
$$3.$$`,
          skills: ["Distance", "Équation", "Second degré", "Factorisation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Quelles sont les abscisses des points de $\mathcal{P}$ qui rendent la distance $AM$ minimale ?`,
          options: [
            r`$x = -\dfrac{\sqrt{6}}{2}$ et $x = \dfrac{\sqrt{6}}{2}$`,
            r`$x = 0$`,
            r`$x = -\sqrt{3}$ et $x = \sqrt{3}$`,
            r`$x = -\dfrac{3}{2}$ et $x = \dfrac{3}{2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question 10, le minimum de $f$ est atteint lorsque $x^2 = \dfrac{3}{2}$, c'est-à-dire
$$x = \sqrt{\dfrac{3}{2}} = \dfrac{\sqrt{3}}{\sqrt{2}} = \dfrac{\sqrt{3}\sqrt{2}}{2} = \dfrac{\sqrt{6}}{2} \qquad \text{ou} \qquad x = -\dfrac{\sqrt{6}}{2}.$$
Les abscisses cherchées sont donc $x = -\dfrac{\sqrt{6}}{2}$ et $x = \dfrac{\sqrt{6}}{2}$ : c'est la première proposition.

Vérifions les autres propositions :
- $x = 0$ donne $f(0) = \sqrt{4} = 2$, qui n'est pas le minimum ($\sqrt{7}/2 \approx 1{,}323$) ;
- $x = \pm\sqrt{3}$ donnent $f(\pm\sqrt{3}) = 2$ (ce sont les points à distance $2$ de $A$, question 11) ;
- $x = \pm\dfrac{3}{2}$ donnent $x^2 = \dfrac{9}{4}$, donc $x^4 - 3x^2 + 4 = \dfrac{81}{16} - \dfrac{27}{4} + 4 = \dfrac{81 - 108 + 64}{16} = \dfrac{37}{16} > \dfrac{7}{4} = \dfrac{28}{16}$, valeur strictement supérieure au minimum.

La bonne réponse est la première proposition.`,
          skills: ["Minimum", "Racines carrées", "Second degré", "Lecture des résultats"],
        },
      ],
    },
  ],
};

export default exam;
