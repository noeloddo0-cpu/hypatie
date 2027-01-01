import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et tangentes n°2.
 * Trois exercices : dérivée d'un produit et variations d'un polynôme (6,5 pts) ;
 * dérivée d'un quotient et tangente (5,5 pts) ; tangente parallèle, tangente
 * en un point et positions relatives (8 pts). Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-derivation-2",
  levelId: "premiere",
  chapterId: "1re-derivation",
  title: "Devoir type LLG / Henry-IV — Dérivation et tangentes (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivée d'un produit et variations, dérivée d'un quotient et tangente, tangente parallèle et positions relatives d'une cubique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Dérivée d'un produit",
    "Dérivée d'un quotient",
    "Variations",
    "Positions relatives",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dérivée d'un produit et variations",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = (x - 2)(x + 1)^2.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que si $u$ et $v$ sont deux fonctions dérivables sur un intervalle $I$, alors le produit $uv$ est dérivable sur $I$ et
$$(uv)' = u'v + uv'.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression développée et réduite de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2-3", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x \mapsto x - 2$ est un polynôme dérivable sur $\mathbb{R}$, de dérivée $1$. La fonction $x \mapsto (x + 1)^2$ est un polynôme dérivable sur $\mathbb{R}$, de dérivée $2(x + 1)$ (dérivée de $v^2$ avec $v(x) = x + 1$). Par produit, $f$ est donc dérivable sur $\mathbb{R}$.

Pour tout réel $x$, la règle du produit donne
$$f'(x) = 1 \times (x + 1)^2 + (x - 2) \times 2(x + 1) = (x + 1)\bigl[(x + 1) + 2(x - 2)\bigr].$$
Simplifions le crochet :
$$(x + 1) + 2(x - 2) = x + 1 + 2x - 4 = 3x - 3 = 3(x - 1).$$
Ainsi,
$$f'(x) = (x + 1) \times 3(x - 1) = 3(x + 1)(x - 1) = 3(x^2 - 1) = 3x^2 - 3.$$
On peut vérifier le résultat en développant d'abord $f$ :
$$f(x) = (x - 2)(x^2 + 2x + 1) = x^3 - 3x - 2,$$
dont la dérivée est bien $3x^2 - 3$. L'expression demandée est
$$f'(x) = 3x^2 - 3.$$`,
          skills: ["Dérivée d'un produit", "Dérivée d'un polynôme", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $]-\infty\,;\,-1]$ et sur $[1\,;\,+\infty[$.`,
            r`$f$ est strictement décroissante sur $[-1\,;\,1]$.`,
            r`$f$ admet un maximum local égal à $0$ en $x = -1$.`,
            r`Le minimum global de $f$ sur $\mathbb{R}$ est $-4$.`,
            r`Pour tout réel $x$, $f(x) \geqslant -4$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`On a $f'(x) = 3(x+1)(x-1)$. Comme $3 > 0$, le signe de $f'(x)$ est celui du produit $(x+1)(x-1)$. Ce produit est positif à l'extérieur de $[-1\,;\,1]$ et négatif à l'intérieur :
- si $x < -1$, alors $x + 1 < 0$ et $x - 1 < 0$, donc $f'(x) > 0$ ;
- si $x = -1$, $f'(-1) = 0$ ;
- si $-1 < x < 1$, alors $x + 1 > 0$ et $x - 1 < 0$, donc $f'(x) < 0$ ;
- si $x = 1$, $f'(1) = 0$ ;
- si $x > 1$, alors $x + 1 > 0$ et $x - 1 > 0$, donc $f'(x) > 0$.

Calculons les extremums locaux :
$$f(-1) = (-1 - 2)(-1 + 1)^2 = 0, \qquad f(1) = (1 - 2)(1 + 1)^2 = -1 \times 4 = -4.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccccc}
x & -\infty & & -1 & & 1 & & +\infty \\ \hline
f'(x) & & + & 0 & - & 0 & + & \\ \hline
f(x) & & \nearrow & 0 & \searrow & -4 & \nearrow &
\end{array}$$

Examinons les propositions :
- la première et la deuxième sont vraies, d'après le tableau de variations ;
- la troisième est vraie : $f$ change de sens de variation en $-1$ (croissante puis décroissante) et $f(-1) = 0$ ;
- la quatrième est fausse : comme $f(x) = x^3 - 3x - 2$, on peut choisir $x$ aussi négatif que l'on veut, par exemple $f(-5) = -125 + 15 - 2 = -112 < -4$ ; une fonction polynôme de degré $3$ de coefficient dominant positif n'est pas minorée sur $\mathbb{R}$ ;
- la cinquième est fausse, pour la même raison : $x = -5$ fournit un contre-exemple.

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums locaux", "Tableau de variations"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'équation réduite de la tangente $T_0$ à $\mathcal{C}_f$ au point d'abscisse $0$. Quelle est cette équation ?`,
          options: [
            r`$y = -3x - 2$`,
            r`$y = -3x + 2$`,
            r`$y = 3x - 2$`,
            r`$y = -2x - 3$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`La tangente $T_0$ au point d'abscisse $0$ a pour équation
$$y = f'(0)(x - 0) + f(0).$$
Calculons $f(0)$ à partir de l'expression factorisée et $f'(0)$ à partir de la dérivée :
$$f(0) = (0 - 2)(0 + 1)^2 = -2, \qquad f'(0) = 3 \times 0^2 - 3 = -3.$$
Ainsi,
$$T_0 : y = -3x - 2.$$

Vérifions les propositions :
- $y = -3x - 2$ est la bonne équation ;
- $y = -3x + 2$ a le bon coefficient directeur mais ne passe pas par $(0\,;\,-2)$ ;
- $y = 3x - 2$ passe par $(0\,;\,-2)$ mais a pour coefficient directeur $3$ au lieu de $-3$ ;
- $y = -2x - 3$ ne passe pas par le point de contact $(0\,;\,-2)$.

La bonne réponse est la première proposition.`,
          skills: ["Tangente", "Nombre dérivé", "Équation réduite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la plus grande abscisse $x$ telle que la tangente à $\mathcal{C}_f$ au point d'abscisse $x$ soit parallèle à la droite d'équation $y = 9x - 4$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`La tangente à $\mathcal{C}_f$ au point d'abscisse $x$ a pour coefficient directeur $f'(x) = 3x^2 - 3$. La droite d'équation $y = 9x - 4$ a pour coefficient directeur $9$. Les deux droites sont parallèles si et seulement si
$$f'(x) = 9 \iff 3x^2 - 3 = 9 \iff 3x^2 = 12 \iff x^2 = 4 \iff x = 2 \ \text{ou}\ x = -2.$$
Il y a donc deux abscisses solutions : $-2$ et $2$. La plus grande est
$$x = 2.$$
Vérification : $f'(2) = 3 \times 4 - 3 = 9$. Le point de contact est $\left(2\,;\,f(2)\right) = (2\,;\,0)$ et la tangente a pour équation $y = 9(x - 2) + 0 = 9x - 18$, bien parallèle à $y = 9x - 4$. En $x = -2$, on obtient de même $y = 9(x + 2) + f(-2) = 9x + 18 + 0 = 9x + 18$, autre tangente parallèle.`,
          skills: ["Tangente", "Parallélisme", "Équation du second degré"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Dérivée d'un quotient et tangente",
      statement: r`Soit $g$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par
$$g(x) = \dfrac{x^2 - 3x}{x - 1}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé. Le plan est rapporté à ce repère.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $g$ est dérivable sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$, puis donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x^2-2x+3)/(x-1)^2", variable: "x" },
          points: 2,
          solution: r`Écrivons $g = \dfrac{u}{v}$ avec $u(x) = x^2 - 3x$ et $v(x) = x - 1$. Les fonctions $u$ et $v$ sont des polynômes, donc dérivables sur $\mathbb{R}$, avec
$$u'(x) = 2x - 3, \qquad v'(x) = 1.$$
La fonction $v$ s'annule en $x = 1$, donc $g$ est dérivable sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$.

Pour tout réel $x \neq 1$,
$$g'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{(2x - 3)(x - 1) - (x^2 - 3x) \times 1}{(x - 1)^2}.$$
Développons le numérateur :
$$(2x - 3)(x - 1) = 2x^2 - 2x - 3x + 3 = 2x^2 - 5x + 3,$$
puis
$$(2x^2 - 5x + 3) - (x^2 - 3x) = 2x^2 - 5x + 3 - x^2 + 3x = x^2 - 2x + 3.$$
Ainsi,
$$g'(x) = \dfrac{x^2 - 2x + 3}{(x - 1)^2}.$$
L'expression demandée est $g'(x) = \dfrac{x^2 - 2x + 3}{(x - 1)^2}$.`,
          skills: ["Dérivée d'un quotient", "Calcul de dérivée", "Ensemble de dérivabilité"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Étudier le signe de $g'(x)$ sur $\mathbb{R} \setminus \{1\}$ et les variations de $g$. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x \neq 1$, $g'(x) > 0$.`,
            r`$g$ est strictement croissante sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$.`,
            r`$g$ est strictement croissante sur $\mathbb{R} \setminus \{1\}$.`,
            r`$g$ admet un minimum local en $x = 1$.`,
            r`La tangente à $\mathcal{C}_g$ au point d'abscisse $0$ a pour coefficient directeur $3$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Écrivons le numérateur sous forme canonique :
$$x^2 - 2x + 3 = (x - 1)^2 - 1 + 3 = (x - 1)^2 + 2.$$
Pour tout réel $x$, $(x - 1)^2 \geqslant 0$, donc $x^2 - 2x + 3 \geqslant 2 > 0$. Le dénominateur $(x - 1)^2$ est strictement positif pour $x \neq 1$. Par quotient,
$$g'(x) = \dfrac{(x - 1)^2 + 2}{(x - 1)^2} = 1 + \dfrac{2}{(x - 1)^2} > 1 > 0$$
pour tout réel $x \neq 1$. La dérivée ne s'annule jamais. Par conséquent, $g$ est strictement croissante sur $]-\infty\,;\,1[$ et strictement croissante sur $]1\,;\,+\infty[$.

Analysons les propositions :
- la première est vraie : $g'(x) > 1 > 0$ ;
- la deuxième est vraie, d'après l'étude du signe de $g'$ sur chaque intervalle ;
- la troisième est fausse : la croissance sur chaque intervalle ne se recolle pas à travers la valeur interdite $1$. En effet, $g(0{,}5) = \dfrac{0{,}25 - 1{,}5}{0{,}5 - 1} = \dfrac{-1{,}25}{-0{,}5} = 2{,}5$ et $g(2) = \dfrac{4 - 6}{2 - 1} = -2$ ; on a bien $0{,}5 < 2$ mais $g(0{,}5) = 2{,}5 > -2 = g(2)$, donc $g$ n'est pas croissante sur $\mathbb{R}\setminus\{1\}$ ;
- la quatrième est fausse : $g$ n'est pas définie en $1$, elle ne peut donc pas y présenter d'extremum local ;
- la cinquième est vraie : $g'(0) = \dfrac{0 - 0 + 3}{(0 - 1)^2} = 3$.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Signe de la dérivée", "Variations", "Forme canonique", "Dérivée d'un quotient"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer une équation de la tangente $T_2$ à $\mathcal{C}_g$ au point d'abscisse $2$. Donner la valeur exacte de l'ordonnée à l'origine de $T_2$.`,
          answer: { type: "numeric", value: -8, tolerance: 0 },
          points: 1.5,
          solution: r`La tangente $T_2$ au point d'abscisse $2$ a pour équation
$$y = g'(2)(x - 2) + g(2).$$
Calculons $g(2)$ et $g'(2)$ :
$$g(2) = \dfrac{2^2 - 3 \times 2}{2 - 1} = \dfrac{4 - 6}{1} = -2,$$
$$g'(2) = \dfrac{2^2 - 2 \times 2 + 3}{(2 - 1)^2} = \dfrac{3}{1} = 3.$$
Ainsi,
$$T_2 : y = 3(x - 2) - 2 = 3x - 6 - 2 = 3x - 8.$$
L'ordonnée à l'origine de $T_2$ est la valeur de $y$ pour $x = 0$, c'est-à-dire
$$-8.$$
Vérification : le point de contact est $(2\,;\,-2)$ et $3 \times 2 - 8 = -2$, donc $T_2$ passe bien par ce point.`,
          skills: ["Tangente", "Quotient", "Ordonnée à l'origine"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tangente parallèle, tangente en un point et positions relatives",
      statement: r`Soit $h$ la fonction polynôme définie sur $\mathbb{R}$ par
$$h(x) = x^3 - 3x^2 + 1.$$
On note $\mathcal{C}_h$ sa courbe représentative dans un repère orthonormé. On considère également la droite $\Delta$ d'équation $y = -3x + 5$ et le point $B$ de $\mathcal{C}_h$ d'abscisse $-1$. On note $T$ la tangente à $\mathcal{C}_h$ en $B$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Justifier que $h$ est dérivable sur $\mathbb{R}$ et donner l'expression de $h'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2-6*x", variable: "x" },
          points: 2,
          solution: r`La fonction $h$ est une fonction polynôme de degré $3$, donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$h'(x) = (x^3)' - (3x^2)' + (1)' = 3x^2 - 6x.$$
On peut factoriser cette expression :
$$h'(x) = 3x(x - 2).$$
Cette forme factorisée sera utile pour étudier le signe de $h'$. L'expression demandée est
$$h'(x) = 3x^2 - 6x.$$`,
          skills: ["Dérivée d'un polynôme", "Calcul de dérivée", "Factorisation"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que $\mathcal{C}_h$ admet un unique point où la tangente est parallèle à $\Delta$. Donner l'abscisse de ce point.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`La tangente à $\mathcal{C}_h$ au point d'abscisse $x$ a pour coefficient directeur $h'(x) = 3x^2 - 6x$. La droite $\Delta$ a pour coefficient directeur $-3$. La tangente est parallèle à $\Delta$ si et seulement si
$$h'(x) = -3 \iff 3x^2 - 6x = -3 \iff 3x^2 - 6x + 3 = 0 \iff 3(x^2 - 2x + 1) = 0 \iff 3(x - 1)^2 = 0.$$
Or un carré est nul si et seulement si sa base est nulle, donc
$$(x - 1)^2 = 0 \iff x = 1.$$
L'équation $h'(x) = -3$ admet donc une unique solution, $x = 1$ : il existe un unique point de $\mathcal{C}_h$ où la tangente est parallèle à $\Delta$. Son abscisse est
$$x = 1.$$
Vérification : $h'(1) = 3 - 6 = -3$. Le point de contact est $(1\,;\,h(1)) = (1\,;\,-1)$ et la tangente a pour équation $y = -3(x - 1) - 1 = -3x + 2$.`,
          skills: ["Tangente", "Parallélisme", "Équation du second degré", "Factorisation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_h$ au point $B$ d'abscisse $-1$. Quelle est cette équation ?`,
          options: [
            r`$y = 9x + 6$`,
            r`$y = 9x - 6$`,
            r`$y = -3x - 6$`,
            r`$y = 9x + 4$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`La tangente $T$ au point $B$ d'abscisse $-1$ a pour équation
$$y = h'(-1)(x + 1) + h(-1).$$
Calculons $h(-1)$ et $h'(-1)$ :
$$h(-1) = (-1)^3 - 3 \times (-1)^2 + 1 = -1 - 3 + 1 = -3,$$
$$h'(-1) = 3 \times (-1)^2 - 6 \times (-1) = 3 + 6 = 9.$$
Ainsi,
$$T : y = 9(x + 1) - 3 = 9x + 9 - 3 = 9x + 6.$$
Le point de contact est $B(-1\,;\,-3)$ ; on vérifie que $9 \times (-1) + 6 = -3$.

Vérifions les propositions :
- $y = 9x + 6$ est la bonne équation ;
- $y = 9x - 6$ a le bon coefficient directeur mais donne $y = -15$ en $x = -1$, donc ne passe pas par $B$ ;
- $y = -3x - 6$ a pour coefficient directeur $-3$ (la pente de $\Delta$), ce n'est pas la tangente en $B$ ;
- $y = 9x + 4$ donne $y = -5$ en $x = -1$, donc ne passe pas par $B$.

La bonne réponse est la première proposition.`,
          skills: ["Tangente", "Nombre dérivé", "Équation réduite"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Montrer que, pour tout réel $x$,
$$h(x) - (9x + 6) = (x + 1)^2(x - 5),$$
puis étudier la position relative de $\mathcal{C}_h$ et de $T$. Quelles propositions sont vraies ?`,
          options: [
            r`$\mathcal{C}_h$ est au-dessus de $T$ sur $]5\,;\,+\infty[$.`,
            r`$\mathcal{C}_h$ est en dessous de $T$ sur $]-\infty\,;\,-1[$.`,
            r`$\mathcal{C}_h$ traverse $T$ au point $B$ d'abscisse $-1$.`,
            r`$\mathcal{C}_h$ et $T$ ont un unique point commun.`,
            r`Le point de $\mathcal{C}_h$ d'abscisse $5$ a pour ordonnée $51$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2.25,
          solution: r`Développons $h(x) - (9x + 6)$ :
$$h(x) - (9x + 6) = x^3 - 3x^2 + 1 - 9x - 6 = x^3 - 3x^2 - 9x - 5.$$
Développons de l'autre côté l'expression proposée :
$$(x + 1)^2(x - 5) = (x^2 + 2x + 1)(x - 5) = x^3 - 5x^2 + 2x^2 - 10x + x - 5 = x^3 - 3x^2 - 9x - 5.$$
Les deux expressions sont égales, donc pour tout réel $x$,
$$h(x) - (9x + 6) = (x + 1)^2(x - 5).$$

Étudions le signe de cette différence. Le facteur $(x + 1)^2$ est positif ou nul, et s'annule uniquement en $x = -1$. Le signe de $h(x) - (9x + 6)$ est donc celui de $x - 5$, sauf en $x = -1$ où la différence est nulle.
- Si $x < -1$ : $(x+1)^2 > 0$ et $x - 5 < 0$, donc $h(x) - (9x + 6) < 0$ : $\mathcal{C}_h$ est en dessous de $T$.
- Si $x = -1$ : la différence est nulle, $\mathcal{C}_h$ touche $T$ en $B(-1\,;\,-3)$ sans traverser la droite, car la différence garde le signe négatif de part et d'autre de $-1$.
- Si $-1 < x < 5$ : $(x+1)^2 > 0$ et $x - 5 < 0$, donc $\mathcal{C}_h$ est encore en dessous de $T$.
- Si $x = 5$ : la différence est nulle, $\mathcal{C}_h$ et $T$ se coupent au point d'abscisse $5$.
- Si $x > 5$ : $(x+1)^2 > 0$ et $x - 5 > 0$, donc $\mathcal{C}_h$ est au-dessus de $T$.

Les points communs de $\mathcal{C}_h$ et $T$ sont donc les points d'abscisses $-1$ et $5$. L'ordonnée du second est
$$h(5) = 5^3 - 3 \times 5^2 + 1 = 125 - 75 + 1 = 51,$$
et l'on vérifie que $9 \times 5 + 6 = 51$.

Bilan des propositions :
- la première est vraie ;
- la deuxième est vraie ;
- la troisième est fausse : en $-1$, la courbe touche la tangente sans la traverser (le facteur $(x+1)^2$ ne change pas de signe) ;
- la quatrième est fausse : il y a deux points communs, d'abscisses $-1$ et $5$ ;
- la cinquième est vraie : $h(5) = 51$.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Positions relatives", "Factorisation", "Signe d'un produit", "Intersection"],
        },
      ],
    },
  ],
};

export default exam;
