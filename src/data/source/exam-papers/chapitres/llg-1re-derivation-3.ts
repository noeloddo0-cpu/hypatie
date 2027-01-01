import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et tangentes n°3.
 * Trois exercices : dérivabilité de la valeur absolue d'un trinôme (6,5 pts) ;
 * étude d'une fonction rationnelle et tangentes parallèles (6,5 pts) ;
 * tangentes à une parabole issues d'un point extérieur (7 pts).
 * Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-derivation-3",
  levelId: "premiere",
  chapterId: "1re-derivation",
  title: "Devoir type LLG / Henry-IV — Dérivation et tangentes (1re spé) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivabilité de la valeur absolue d'un trinôme, étude d'une fonction rationnelle et tangentes parallèles, tangentes à une parabole issues d'un point extérieur. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Valeur absolue",
    "Dérivabilité en un point",
    "Fonction rationnelle",
    "Tangentes",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dérivabilité de la valeur absolue d'un trinôme",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \left|x^2 - 2x\right|.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que pour tout réel $u$, $|u| = u$ si $u \geqslant 0$ et $|u| = -u$ si $u \leqslant 0$. Le but de l'exercice est d'étudier la dérivabilité de $f$ en $0$ et en $2$, puis ses variations.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout réel $x \in \left]0\,;\,2\right[$, on a $f(x) = -x^2 + 2x$. Donner l'expression de $f'(x)$ pour $x \in \left]0\,;\,2\right[$.`,
          answer: { type: "expression", expected: "-2*x+2", variable: "x" },
          points: 1.5,
          solution: r`Étudions le signe de $x^2 - 2x = x(x - 2)$. C'est un produit de deux facteurs dont les racines sont $0$ et $2$ ; comme le coefficient de $x^2$ vaut $1 > 0$, ce trinôme est négatif entre ses racines. Ainsi, pour tout $x \in \left]0\,;\,2\right[$,
$$x^2 - 2x < 0.$$
Par définition de la valeur absolue, pour $x \in \left]0\,;\,2\right[$,
$$f(x) = \left|x^2 - 2x\right| = -(x^2 - 2x) = -x^2 + 2x.$$
La fonction $f$ coïncide donc sur l'intervalle ouvert $\left]0\,;\,2\right[$ avec une fonction polynôme du second degré, dérivable sur $\mathbb{R}$. Pour tout $x \in \left]0\,;\,2\right[$,
$$f'(x) = -2x + 2.$$
L'expression demandée est $f'(x) = -2x + 2$.`,
          skills: ["Valeur absolue", "Signe d'un trinôme", "Dérivée d'un polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier la dérivabilité de $f$ en $0$ à l'aide du taux de variation $\dfrac{f(h) - f(0)}{h}$. Quelle affirmation est vraie ?`,
          options: [
            r`$f$ est dérivable en $0$ et $f'(0) = 0$.`,
            r`$f$ n'est pas dérivable en $0$, car le taux de variation admet une limite à droite égale à $2$ et une limite à gauche égale à $-2$.`,
            r`$f$ n'est pas dérivable en $0$, car $f$ n'est pas continue en $0$.`,
            r`$f$ est dérivable en $0$ et $f'(0) = 2$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Calculons d'abord $f(0)$ : $f(0) = |0^2 - 2 \times 0| = 0$. Pour $h \neq 0$, le taux de variation de $f$ entre $0$ et $0 + h$ vaut
$$\dfrac{f(h) - f(0)}{h} = \dfrac{|h^2 - 2h|}{h} = \dfrac{|h(h - 2)|}{h} = \dfrac{|h|\,|h - 2|}{h}.$$
Distinguons le signe de $h$.

- Si $h > 0$ et $h$ est assez proche de $0$ (par exemple $0 < h < 2$), alors $|h| = h$ et $|h - 2| = 2 - h$. Ainsi
$$\dfrac{f(h) - f(0)}{h} = \dfrac{h(2 - h)}{h} = 2 - h,$$
qui tend vers $2$ quand $h$ tend vers $0$ par valeurs supérieures.
- Si $h < 0$, alors $|h| = -h$ et $|h - 2| = 2 - h$ (car $h - 2 < 0$). Ainsi
$$\dfrac{f(h) - f(0)}{h} = \dfrac{-h(2 - h)}{h} = -(2 - h) = h - 2,$$
qui tend vers $-2$ quand $h$ tend vers $0$ par valeurs inférieures.

Les limites du taux de variation à droite et à gauche de $0$ existent mais sont différentes ($2 \neq -2$). Le taux de variation n'admet donc pas de limite finie en $0$, et $f$ n'est pas dérivable en $0$. La courbe présente en $0$ un point anguleux, avec une demi-tangente à droite de pente $2$ et une demi-tangente à gauche de pente $-2$.

Vérifions les propositions :
- la première est fausse : les deux limites du taux de variation diffèrent ;
- la deuxième est vraie : c'est exactement ce que nous venons d'établir ;
- la troisième est fausse : $f$ est continue en $0$ car $\lim_{h \to 0} f(h) = 0 = f(0)$ (la valeur absolue est une fonction continue et $x^2 - 2x$ est continue) ; la non-dérivabilité ne vient pas d'une discontinuité ;
- la quatrième est fausse : la limite à gauche vaut $-2$ et non $2$, donc $f'(0)$ n'existe pas.

La bonne réponse est la deuxième proposition.`,
          skills: ["Taux de variation", "Dérivabilité en un point", "Limites à gauche et à droite", "Valeur absolue"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier de même la dérivabilité de $f$ en $2$ et donner la valeur du nombre dérivé à droite $f'_d(2)$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`On a $f(2) = |2^2 - 2 \times 2| = 0$. Pour $h \neq 0$,
$$f(2 + h) = \left|(2 + h)^2 - 2(2 + h)\right| = \left|4 + 4h + h^2 - 4 - 2h\right| = \left|2h + h^2\right| = |h|\,|h + 2|.$$
Le taux de variation de $f$ entre $2$ et $2 + h$ est donc
$$\dfrac{f(2 + h) - f(2)}{h} = \dfrac{|h|\,|h + 2|}{h}.$$
Pour $h > 0$ assez petit (par exemple $0 < h$), on a $|h| = h$ et $|h + 2| = h + 2 > 0$, donc
$$\dfrac{f(2 + h) - f(2)}{h} = \dfrac{h(h + 2)}{h} = h + 2 \xrightarrow[h \to 0^+]{} 2.$$
Ainsi, $f$ est dérivable à droite en $2$ et
$$f'_d(2) = 2.$$
Pour $h < 0$, on a $|h| = -h$ et $|h + 2| = h + 2$ si $h > -2$, donc le taux vaut $\dfrac{-h(h+2)}{h} = -(h + 2)$, qui tend vers $-2$ quand $h$ tend vers $0$ par valeurs inférieures. Les nombres dérivés à gauche et à droite en $2$ sont différents ($-2$ et $2$), donc $f$ n'est pas dérivable en $2$. La valeur demandée est
$$f'_d(2) = 2.$$`,
          skills: ["Dérivabilité à droite et à gauche", "Taux de variation", "Valeur absolue"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Dresser le tableau de variations de $f$ sur $\mathbb{R}$. Pour tout réel $k$ tel que $0 < k < 1$, déterminer le nombre de solutions de l'équation $f(x) = k$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Étudions $f$ sur les trois intervalles séparés par les zéros de $x^2 - 2x$, à savoir $0$ et $2$.

- Sur $\left]-\infty\,;\,0\right[$ : $x^2 - 2x = x(x - 2) > 0$ (produit de deux nombres négatifs), donc $f(x) = x^2 - 2x$ et $f'(x) = 2x - 2 < 0$ (car $x < 0$). $f$ est strictement décroissante sur $\left]-\infty\,;\,0\right]$, de $+\infty$ vers $f(0) = 0$.
- Sur $\left[0\,;\,2\right]$ : $f(x) = -x^2 + 2x = 1 - (x - 1)^2$ et $f'(x) = 2 - 2x = 2(1 - x)$. $f$ est strictement croissante sur $[0\,;\,1]$ de $0$ à $f(1) = 1$, puis strictement décroissante sur $[1\,;\,2]$ de $1$ à $0$.
- Sur $\left[2\,;\,+\infty\right[$ : $f(x) = x^2 - 2x$ et $f'(x) = 2x - 2 > 0$, donc $f$ est strictement croissante de $0$ à $+\infty$.

Le tableau de variations est donc :
$$\begin{array}{c|ccccccccc}
x & -\infty & & 0 & & 1 & & 2 & & +\infty \\ \hline
f'(x) & & - & & + & 0 & - & & + & \\ \hline
f(x) & +\infty & \searrow & 0 & \nearrow & 1 & \searrow & 0 & \nearrow & +\infty
\end{array}$$

Soit $k \in \left]0\,;\,1\right[$. La droite horizontale d'équation $y = k$ coupe $\mathcal{C}_f$ :
- une fois sur $\left]-\infty\,;\,0\right[$ (car $f$ y décroît strictement de $+\infty$ à $0$, donc $k$ est atteint exactement une fois) ;
- deux fois sur $\left]0\,;\,2\right[$ (une fois sur $\left]0\,;\,1\right[$ où $f$ croît de $0$ à $1$, une fois sur $\left]1\,;\,2\right[$ où $f$ décroît de $1$ à $0$, car $0 < k < 1$) ;
- une fois sur $\left]2\,;\,+\infty\right[$ (car $f$ y croît strictement de $0$ à $+\infty$).

L'équation $f(x) = k$ admet donc exactement
$$1 + 2 + 1 = 4$$
solutions réelles. Le nombre demandé est $4$.`,
          skills: ["Variations", "Valeur absolue", "Nombre de solutions", "Tableau de variations"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Fonction rationnelle, variations et tangentes parallèles",
      statement: r`Soit $k$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par
$$k(x) = \dfrac{x^2 + 3}{x - 1}.$$
On note $\mathcal{C}_k$ sa courbe représentative dans un repère orthonormé. On considère également la droite $\Delta$ d'équation $y = -3x + 5$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $k$ est dérivable sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$, puis donner l'expression de $k'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x^2-2x-3)/(x-1)^2", variable: "x" },
          points: 1.75,
          solution: r`Posons $u(x) = x^2 + 3$ et $v(x) = x - 1$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, avec
$$u'(x) = 2x, \qquad v'(x) = 1.$$
La fonction $v$ s'annule en $x = 1$, donc $k = \dfrac{u}{v}$ est dérivable sur $\left]-\infty\,;\,1\right[$ et sur $\left]1\,;\,+\infty\right[$.

Pour tout réel $x \neq 1$,
$$k'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{2x(x - 1) - (x^2 + 3) \times 1}{(x - 1)^2}.$$
Développons le numérateur :
$$2x(x - 1) - (x^2 + 3) = 2x^2 - 2x - x^2 - 3 = x^2 - 2x - 3.$$
On reconnaît $(x - 3)(x + 1)$ : en effet $(x - 3)(x + 1) = x^2 + x - 3x - 3 = x^2 - 2x - 3$. Ainsi,
$$k'(x) = \dfrac{x^2 - 2x - 3}{(x - 1)^2} = \dfrac{(x - 3)(x + 1)}{(x - 1)^2}.$$
L'expression demandée est $k'(x) = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$.`,
          skills: ["Dérivée d'un quotient", "Factorisation", "Calcul de dérivée"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Étudier le signe de $k'(x)$ et dresser le tableau de variations de $k$. Quelles propositions sont vraies ?`,
          options: [
            r`$k$ est strictement croissante sur $]-\infty\,;\,-1]$ et sur $[3\,;\,+\infty[$.`,
            r`$k$ est strictement décroissante sur $[-1\,;\,1[$ et sur $]1\,;\,3]$.`,
            r`$k$ admet un maximum local égal à $-2$ en $x = -1$.`,
            r`$k(-1)$ est un minimum local de $k$.`,
            r`$k$ est strictement croissante sur $\mathbb{R} \setminus \{1\}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`On a $k'(x) = \dfrac{(x + 1)(x - 3)}{(x - 1)^2}$. Le dénominateur $(x - 1)^2$ est strictement positif pour tout $x \neq 1$, donc $k'(x)$ a le signe du produit $(x + 1)(x - 3)$, c'est-à-dire :
- positif sur $\left]-\infty\,;\,-1\right[$ et sur $\left]3\,;\,+\infty\right[$ ;
- nul en $x = -1$ et en $x = 3$ ;
- négatif sur $\left]-1\,;\,1\right[$ et sur $\left]1\,;\,3\right[$.

Calculons les valeurs remarquables :
$$k(-1) = \dfrac{(-1)^2 + 3}{-1 - 1} = \dfrac{4}{-2} = -2, \qquad k(3) = \dfrac{3^2 + 3}{3 - 1} = \dfrac{12}{2} = 6.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccccccccc}
x & -\infty & & -1 & & 1 & & 1 & & 3 & & +\infty \\ \hline
k'(x) & & + & 0 & - & \| & & - & 0 & + & & \\ \hline
k(x) & -\infty & \nearrow & -2 & \searrow & -\infty & & +\infty & \searrow & 6 & \nearrow & +\infty
\end{array}$$
Autrement dit, sur $\left]-\infty\,;\,1\right[$, $k$ est croissante sur $\left]-\infty\,;\,-1\right]$ puis décroissante sur $\left[-1\,;\,1\right[$ ; sur $\left]1\,;\,+\infty\right[$, $k$ est décroissante sur $\left]1\,;\,3\right]$ puis croissante sur $\left[3\,;\,+\infty\right[$.

Analysons les propositions :
- la première est vraie : $k' > 0$ sur $\left]-\infty\,;\,-1\right[$ et sur $\left]3\,;\,+\infty\right[$ ;
- la deuxième est vraie : $k' < 0$ sur $\left]-1\,;\,1\right[$ et sur $\left]1\,;\,3\right[$ ;
- la troisième est vraie : en $-1$, $k$ passe de croissante à décroissante, donc $k(-1) = -2$ est un maximum local ;
- la quatrième est fausse : en $-1$, $k$ ne passe pas de décroissante à croissante, il s'agit d'un maximum local et non d'un minimum local ;
- la cinquième est fausse : la fonction n'est pas croissante sur tout $\mathbb{R} \setminus \{1\}$. Par exemple, $-2 < 0{,}5$ mais
$$k(-2) = \dfrac{4 + 3}{-3} = -\dfrac{7}{3} \approx -2{,}33, \qquad k(0{,}5) = \dfrac{0{,}25 + 3}{-0{,}5} = -6{,}5,$$
donc $k(-2) > k(0{,}5)$, ce qui contredit la croissance.

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums locaux", "Tableau de variations"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer les abscisses des points de $\mathcal{C}_k$ où la tangente est parallèle à la droite $\Delta$. Quel est l'ensemble de ces abscisses ?`,
          options: [
            r`$\left\{0\,;\,2\right\}$`,
            r`$\left\{0\,;\,-2\right\}$`,
            r`$\left\{2\right\}$`,
            r`$\left\{0\,;\,1\,;\,2\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`La tangente à $\mathcal{C}_k$ au point d'abscisse $x$ (avec $x \neq 1$) a pour coefficient directeur $k'(x) = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$. La droite $\Delta$ a pour coefficient directeur $-3$. La tangente est parallèle à $\Delta$ si et seulement si
$$k'(x) = -3 \iff \dfrac{x^2 - 2x - 3}{(x - 1)^2} = -3.$$
Comme $x \neq 1$, on peut multiplier par $(x - 1)^2 > 0$ :
$$x^2 - 2x - 3 = -3(x - 1)^2 = -3(x^2 - 2x + 1) = -3x^2 + 6x - 3.$$
En regroupant tous les termes à gauche :
$$x^2 - 2x - 3 + 3x^2 - 6x + 3 = 0 \iff 4x^2 - 8x = 0 \iff 4x(x - 2) = 0.$$
Les solutions sont $x = 0$ et $x = 2$. Aucune des deux n'est égale à $1$, donc elles sont bien dans le domaine de définition de $k$.

Vérification : $k'(0) = \dfrac{-3}{1} = -3$ et $k'(2) = \dfrac{4 - 4 - 3}{1} = -3$. L'ensemble des abscisses cherchées est donc
$$\left\{0\,;\,2\right\}.$$
La bonne réponse est la première proposition (l'option $\{0\,;\,1\,;\,2\}$ est fausse car $k$ n'est pas définie en $1$).`,
          skills: ["Tangente", "Parallélisme", "Équation du second degré", "Dérivée d'un quotient"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Donner une équation de la tangente $T_0$ à $\mathcal{C}_k$ au point d'abscisse $0$, puis la valeur exacte de son ordonnée à l'origine.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.5,
          solution: r`La tangente $T_0$ au point d'abscisse $0$ a pour équation
$$y = k'(0)(x - 0) + k(0).$$
Or, d'une part,
$$k(0) = \dfrac{0^2 + 3}{0 - 1} = -3,$$
et, d'autre part, d'après la question précédente, $k'(0) = -3$ (la tangente en $0$ est parallèle à $\Delta$). Ainsi,
$$T_0 : y = -3x - 3.$$
On vérifie que la droite passe par le point de contact $(0\,;\,-3)$. L'ordonnée à l'origine de $T_0$, c'est-à-dire la valeur de $y$ en $x = 0$, vaut donc
$$-3.$$`,
          skills: ["Tangente", "Ordonnée à l'origine", "Dérivée d'un quotient"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tangentes à une parabole issues d'un point",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la parabole $\mathcal{P}$ d'équation $y = x^2$ et le point $A(1\,;\,-3)$. Pour tout réel $t$, on note $M_t$ le point de $\mathcal{P}$ d'abscisse $t$ et $T_t$ la tangente à $\mathcal{P}$ en $M_t$. On cherche les tangentes à $\mathcal{P}$ qui passent par $A$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que la tangente $T_t$ a pour équation $y = 2tx - t^2$. Déterminer les réels $t$ tels que $T_t$ passe par $A(1\,;\,-3)$ et donner le plus grand de ces réels.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2,
          solution: r`La fonction $f(x) = x^2$ est dérivable sur $\mathbb{R}$ et $f'(x) = 2x$. La tangente $T_t$ à $\mathcal{P}$ au point $M_t(t\,;\,t^2)$ a donc pour équation
$$y = f'(t)(x - t) + f(t) = 2t(x - t) + t^2 = 2tx - 2t^2 + t^2 = 2tx - t^2.$$
Ainsi, $T_t : y = 2tx - t^2$.

Le point $A(1\,;\,-3)$ appartient à $T_t$ si et seulement si ses coordonnées vérifient l'équation de $T_t$ :
$$-3 = 2t \times 1 - t^2 \iff t^2 - 2t - 3 = 0.$$
Le discriminant de ce trinôme vaut $\Delta = (-2)^2 - 4 \times 1 \times (-3) = 4 + 12 = 16 = 4^2 > 0$, donc il admet deux racines réelles distinctes :
$$t_1 = \dfrac{2 - 4}{2} = -1, \qquad t_2 = \dfrac{2 + 4}{2} = 3.$$
Les deux réels cherchés sont donc $-1$ et $3$. Le plus grand est
$$t = 3.$$
On vérifie que pour $t = 3$, $T_3 : y = 6x - 9$ et $6 \times 1 - 9 = -3$, donc $A \in T_3$ ; pour $t = -1$, $T_{-1} : y = -2x - 1$ et $-2 \times 1 - 1 = -3$, donc $A \in T_{-1}$.`,
          skills: ["Tangente", "Équation du second degré", "Point extérieur"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Quelles sont les équations des deux tangentes à $\mathcal{P}$ issues de $A$ ?`,
          options: [
            r`$y = 6x - 9$ et $y = -2x - 1$`,
            r`$y = 6x - 9$ et $y = 2x + 1$`,
            r`$y = 3x - 9$ et $y = -x - 1$`,
            r`$y = 6x + 9$ et $y = -2x + 1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la question précédente, les tangentes issues de $A$ correspondent à $t = 3$ et à $t = -1$. En reportant dans la formule $y = 2tx - t^2$ :
- pour $t = 3$ : $y = 2 \times 3 \times x - 3^2 = 6x - 9$ ;
- pour $t = -1$ : $y = 2 \times (-1) \times x - (-1)^2 = -2x - 1$.

Les deux tangentes sont donc $y = 6x - 9$ et $y = -2x - 1$. Vérifions qu'elles passent toutes deux par $A(1\,;\,-3)$ : $6 \times 1 - 9 = -3$ et $-2 \times 1 - 1 = -3$.

Analysons les distracteurs :
- $y = 2x + 1$ passe par $A$ ($2 \times 1 + 1 = 3 \neq -3$ : en fait elle ne passe pas par $A$) et n'est pas une tangente à $\mathcal{P}$ issue de $A$ ;
- $y = 3x - 9$ et $y = -x - 1$ passent par $A$ mais ne sont pas tangentes à $\mathcal{P}$ : pour la première, $x^2 = 3x - 9 \iff x^2 - 3x + 9 = 0$ a pour discriminant $9 - 36 = -27 < 0$ ; pour la seconde, $x^2 = -x - 1 \iff x^2 + x + 1 = 0$ a pour discriminant $1 - 4 = -3 < 0$ ;
- $y = 6x + 9$ et $y = -2x + 1$ ne passent pas par $A$.

La bonne réponse est la première proposition.`,
          skills: ["Tangente", "Équation réduite", "Discriminant"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Les deux tangentes issues de $A$ coupent l'axe des ordonnées en deux points $B$ et $C$. Calculer la distance $BC$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`L'axe des ordonnées est la droite d'équation $x = 0$. Cherchons les ordonnées des points d'intersection des deux tangentes avec cet axe.

- Pour la tangente $y = 6x - 9$ : en $x = 0$, on obtient $y = -9$. Le point d'intersection est donc $B(0\,;\,-9)$.
- Pour la tangente $y = -2x - 1$ : en $x = 0$, on obtient $y = -1$. Le point d'intersection est donc $C(0\,;\,-1)$.

Les points $B$ et $C$ sont tous deux sur l'axe des ordonnées, donc la distance $BC$ est la valeur absolue de la différence de leurs ordonnées :
$$BC = |(-1) - (-9)| = |-1 + 9| = 8.$$
La distance demandée est donc
$$BC = 8.$$
Remarque : le triangle $ABC$ a pour base $BC = 8$ sur l'axe des ordonnées et pour hauteur la distance de $A$ à cet axe, égale à $|1| = 1$, donc son aire vaut $\dfrac{8 \times 1}{2} = 4$.`,
          skills: ["Distance", "Géométrie repérée", "Tangente"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $x^2 \geqslant 6x - 9$, avec égalité si et seulement si $x = 3$.`,
            r`Pour tout réel $x$, $x^2 \geqslant -2x - 1$, avec égalité si et seulement si $x = -1$.`,
            r`La droite d'équation $y = 2x - 1$ est tangente à $\mathcal{P}$.`,
            r`La droite d'équation $y = x - 1$ est tangente à $\mathcal{P}$.`,
            r`Le point $A$ appartient à la parabole $\mathcal{P}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque proposition à l'aide de la position relative d'une parabole $y = x^2$ et d'une droite $y = mx + p$ : les points d'intersection vérifient $x^2 = mx + p$, c'est-à-dire $x^2 - mx - p = 0$, et la droite est tangente si et seulement si cette équation du second degré admet une racine double, c'est-à-dire si et seulement si son discriminant est nul.

- Proposition 1 : pour tout réel $x$,
$$x^2 - (6x - 9) = x^2 - 6x + 9 = (x - 3)^2 \geqslant 0.$$
Donc $x^2 \geqslant 6x - 9$, avec égalité si et seulement si $(x - 3)^2 = 0$, c'est-à-dire $x = 3$. La proposition est vraie (et confirme que $y = 6x - 9$ est tangente à $\mathcal{P}$ en $(3\,;\,9)$).

- Proposition 2 : pour tout réel $x$,
$$x^2 - (-2x - 1) = x^2 + 2x + 1 = (x + 1)^2 \geqslant 0.$$
Donc $x^2 \geqslant -2x - 1$, avec égalité si et seulement si $x = -1$. La proposition est vraie (tangente en $(-1\,;\,1)$).

- Proposition 3 : l'équation $x^2 = 2x - 1$ équivaut à $x^2 - 2x + 1 = 0$, soit $(x - 1)^2 = 0$, qui admet la racine double $x = 1$. La droite $y = 2x - 1$ est donc tangente à $\mathcal{P}$ au point $(1\,;\,1)$ (c'est la tangente $T_1$). La proposition est vraie.

- Proposition 4 : l'équation $x^2 = x - 1$ équivaut à $x^2 - x + 1 = 0$. Son discriminant vaut $\Delta = (-1)^2 - 4 \times 1 \times 1 = 1 - 4 = -3 < 0$ : il n'y a aucun point d'intersection, la droite n'est pas tangente à $\mathcal{P}$. La proposition est fausse.

- Proposition 5 : le point $A$ a pour coordonnées $(1\,;\,-3)$. Or $1^2 = 1 \neq -3$, donc $A$ n'appartient pas à $\mathcal{P}$ (il est situé sous la parabole). La proposition est fausse.

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Positions relatives", "Tangente", "Discriminant", "Identités remarquables"],
        },
      ],
    },
  ],
};

export default exam;
