import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et tangentes n°1.
 * Trois exercices : nombre dérivé par taux de variation et tangente d'un trinôme (6 pts) ;
 * dérivée d'un quotient, variations et tangente (6,5 pts) ; tangente horizontale,
 * factorisation et positions relatives (7,5 pts). Dix questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-derivation-1",
  levelId: "premiere",
  chapterId: "1re-derivation",
  title: "Devoir type LLG / Henry-IV — Dérivation et tangentes (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : nombre dérivé et tangente d'un trinôme, dérivée d'un quotient et variations, tangente horizontale et positions relatives d'une cubique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Nombre dérivé",
    "Tangente",
    "Dérivée d'un quotient",
    "Positions relatives",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Taux de variation, tangente et tangentes parallèles",
      statement: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par
$$f(x) = 2x^2 - 5x + 1.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que le nombre dérivé $f'(a)$ est la limite, lorsque $h$ tend vers $0$, du taux de variation
$$\dfrac{f(a+h) - f(a)}{h}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le taux de variation de $f$ entre $1$ et $1 + h$ pour $h \neq 0$, le simplifier, puis en déduire le nombre dérivé $f'(1)$. Donner la valeur de $f'(1)$.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par évaluer $f(1)$ et $f(1 + h)$ :
$$f(1) = 2 \times 1^2 - 5 \times 1 + 1 = 2 - 5 + 1 = -2.$$
$$f(1+h) = 2(1+h)^2 - 5(1+h) + 1 = 2(1 + 2h + h^2) - 5 - 5h + 1 = -2 - h + 2h^2.$$
Le taux de variation entre $1$ et $1 + h$ vaut donc, pour $h \neq 0$ :
$$\dfrac{f(1+h) - f(1)}{h} = \dfrac{(-2 - h + 2h^2) - (-2)}{h} = \dfrac{-h + 2h^2}{h} = \dfrac{h(-1 + 2h)}{h} = -1 + 2h.$$
On peut simplifier par $h$ car $h \neq 0$. Lorsque $h$ tend vers $0$, le terme $2h$ tend vers $0$, donc le taux de variation tend vers $-1$. Le nombre dérivé de $f$ en $1$ est donc
$$f'(1) = -1.$$
Contrôle : en dérivant directement, $f'(x) = 4x - 5$, et $f'(1) = 4 - 5 = -1$, ce qui confirme le résultat.`,
          skills: ["Taux de variation", "Nombre dérivé", "Développement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4*x-5", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est une fonction polynôme du second degré : elle est donc dérivable sur $\mathbb{R}$. En dérivant terme à terme, et en utilisant $(x^2)' = 2x$ et $(x)' = 1$, on obtient pour tout réel $x$ :
$$f'(x) = 2 \times 2x - 5 \times 1 + 0 = 4x - 5.$$
On vérifie la cohérence avec la question précédente : $f'(1) = 4 \times 1 - 5 = -1$. De même, $f'(0) = -5$ et $f'(2) = 8 - 5 = 3$, ce qui signifie que la tangente à $\mathcal{C}_f$ au point d'abscisse $2$ a pour coefficient directeur $3$. L'expression demandée est
$$f'(x) = 4x - 5.$$`,
          skills: ["Fonction dérivée", "Polynôme", "Dérivées de référence"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point d'abscisse $1$. Quelle est l'équation réduite de $T$ ?`,
          options: [
            r`$y = -x - 1$`,
            r`$y = -x + 1$`,
            r`$y = -x - 2$`,
            r`$y = x - 3$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La tangente à la courbe d'une fonction dérivable en $a$ a pour équation
$$y = f'(a)(x - a) + f(a).$$
Ici $a = 1$, $f(1) = -2$ et $f'(1) = -1$. Ainsi,
$$y = -1(x - 1) + (-2) = -x + 1 - 2 = -x - 1.$$
L'équation réduite de $T$ est donc $y = -x - 1$ : son coefficient directeur est $-1$ et son ordonnée à l'origine vaut $-1$.

Vérifions les propositions :
- la première, $y = -x - 1$, est correcte ;
- la deuxième, $y = -x + 1$, a le bon coefficient directeur mais une ordonnée à l'origine fausse : au point $x = 1$ elle donne $y = 0 \neq -2$ ;
- la troisième, $y = -x - 2$, donne $y = -3$ pour $x = 1$, donc ne passe pas par le point de tangence $(1\,;\,-2)$ ;
- la quatrième, $y = x - 3$, a pour coefficient directeur $1 \neq -1$.

La bonne réponse est la première proposition.`,
          skills: ["Tangente", "Équation de droite", "Nombre dérivé"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la plus grande abscisse $x$ telle que la tangente à $\mathcal{C}_f$ au point d'abscisse $x$ soit parallèle à la droite d'équation $y = 9x + 2$.`,
          answer: { type: "numeric", value: 3.5, tolerance: 0 },
          points: 1.5,
          solution: r`Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. La droite d'équation $y = 9x + 2$ a pour coefficient directeur $9$, et la tangente à $\mathcal{C}_f$ au point d'abscisse $x$ a pour coefficient directeur $f'(x) = 4x - 5$.

Ces deux tangentes sont donc parallèles si et seulement si
$$4x - 5 = 9 \iff 4x = 14 \iff x = \dfrac{14}{4} = \dfrac{7}{2} = 3{,}5.$$
Il n'y a donc qu'une seule abscisse solution, $x = \dfrac{7}{2}$. En ce point, $f\left(\dfrac{7}{2}\right) = 2 \times \dfrac{49}{4} - \dfrac{35}{2} + 1 = \dfrac{49}{2} - \dfrac{35}{2} + 1 = 8$, et la tangente a pour équation $y = 9\left(x - \dfrac{7}{2}\right) + 8 = 9x - \dfrac{47}{2}$, parallèle à la droite donnée.

La plus grande abscisse (ici l'unique) est donc $x = \dfrac{7}{2}$, soit
$$x = 3{,}5.$$
Remarque : l'énoncé demande une valeur numérique ; la réponse attendue est $3{,}5$.`,
          skills: ["Tangente", "Parallélisme", "Équation du premier degré"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Dérivée d'un quotient et sens de variation",
      statement: r`Soit $g$ la fonction définie sur $\mathbb{R} \setminus \{-2\}$ par
$$g(x) = \dfrac{2x - 1}{x + 2}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé. On rappelle que si $u$ et $v$ sont dérivables sur un intervalle $I$ et si $v$ ne s'annule pas sur $I$, alors $\dfrac{u}{v}$ est dérivable sur $I$ et
$$\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}.$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $g$ est dérivable sur $]-\infty\,;\,-2[$ et sur $]-2\,;\,+\infty[$, puis donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "5/(x+2)^2", variable: "x" },
          points: 2.25,
          solution: r`La fonction $g$ est le quotient de $u(x) = 2x - 1$ et de $v(x) = x + 2$. Les fonctions $u$ et $v$ sont des polynômes, donc dérivables sur $\mathbb{R}$, avec $u'(x) = 2$ et $v'(x) = 1$. Le dénominateur $v(x) = x + 2$ s'annule en $-2$, donc $g$ est dérivable sur chacun des intervalles $]-\infty\,;\,-2[$ et $]-2\,;\,+\infty[$.

Pour tout réel $x \neq -2$,
$$g'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{2(x+2) - (2x-1)\times 1}{(x+2)^2}.$$
Développons le numérateur :
$$2(x+2) - (2x - 1) = 2x + 4 - 2x + 1 = 5.$$
Ainsi, pour tout réel $x \neq -2$,
$$g'(x) = \dfrac{5}{(x+2)^2}.$$
L'expression demandée est $g'(x) = \dfrac{5}{(x+2)^2}$.`,
          skills: ["Dérivée d'un quotient", "Ensemble de dérivabilité", "Calcul de dérivée"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Étudier le signe de $g'(x)$ et les variations de $g$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$g$ est strictement croissante sur $]-\infty\,;\,-2[$.`,
            r`$g$ est strictement croissante sur $]-2\,;\,+\infty[$.`,
            r`$g$ est strictement croissante sur $\mathbb{R} \setminus \{-2\}$.`,
            r`$g'(x)$ s'annule en $x = \dfrac{1}{2}$.`,
            r`Pour tout réel $x \neq -2$, $g'(x) > 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2.25,
          solution: r`Pour tout réel $x \neq -2$, le dénominateur $(x+2)^2$ est un carré strictement positif, et le numérateur vaut $5 > 0$. Par conséquent,
$$g'(x) = \dfrac{5}{(x+2)^2} > 0 \qquad \text{pour tout } x \neq -2.$$
La dérivée ne s'annule jamais.

- Sur $]-\infty\,;\,-2[$, $g' > 0$, donc $g$ est strictement croissante.
- Sur $]-2\,;\,+\infty[$, $g' > 0$, donc $g$ est strictement croissante.

Analysons les propositions :
- les deux premières sont vraies, d'après ce qui précède ;
- la troisième est fausse : la fonction n'est pas monotone sur $\mathbb{R}\setminus\{-2\}$ car elle n'y est même pas définie en $-2$, et la comparaison entre un point situé à gauche de $-2$ et un point situé à droite échoue. Par exemple, $g(-3) = \dfrac{-7}{-1} = 7$ et $g(0) = -\dfrac{1}{2}$ : on a $-3 < 0$ mais $g(-3) > g(0)$ ;
- la quatrième est fausse : $g'(x)$ ne s'annule jamais, car $5 \neq 0$ ;
- la cinquième est vraie : c'est exactement le calcul précédent.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Signe de la dérivée", "Variations", "Dérivée d'un quotient"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer une équation de la tangente $T_0$ à $\mathcal{C}_g$ au point d'abscisse $0$. Donner la valeur exacte de l'ordonnée à l'origine de $T_0$.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 2,
          solution: r`La tangente $T_0$ au point d'abscisse $0$ a pour équation
$$y = g'(0)(x - 0) + g(0).$$
Calculons séparément $g(0)$ et $g'(0)$ :
$$g(0) = \dfrac{2 \times 0 - 1}{0 + 2} = -\dfrac{1}{2}, \qquad g'(0) = \dfrac{5}{(0+2)^2} = \dfrac{5}{4}.$$
Ainsi,
$$T_0 : y = \dfrac{5}{4}x - \dfrac{1}{2}.$$
On vérifie que le point de contact $\left(0\,;\,-\dfrac{1}{2}\right)$ appartient bien à cette droite. L'ordonnée à l'origine de $T_0$ est la valeur de $y$ lorsque $x = 0$, c'est-à-dire
$$-\dfrac{1}{2} = -0{,}5.$$
La valeur exacte demandée est donc $-\dfrac{1}{2}$.`,
          skills: ["Tangente", "Quotient", "Ordonnée à l'origine"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Tangente horizontale, factorisation et positions relatives",
      statement: r`Soit $h$ la fonction polynôme définie sur $\mathbb{R}$ par
$$h(x) = x^3 - 3x + 2.$$
On note $\mathcal{C}_h$ sa courbe représentative dans un repère orthonormé, et $T$ la tangente à $\mathcal{C}_h$ au point $A$ d'abscisse $1$. L'objectif de l'exercice est de préciser la position relative de $\mathcal{C}_h$ et de $T$, puis d'étudier les variations de $h$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Justifier que $h$ est dérivable sur $\mathbb{R}$ et choisir l'expression correcte de $h'(x)$.`,
          options: [
            r`$h'(x) = 3x^2 - 3$`,
            r`$h'(x) = 3x^2 + 3$`,
            r`$h'(x) = 3x^2 - 3x$`,
            r`$h'(x) = x^2 - 3$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction $h$ est une fonction polynôme de degré $3$ : elle est donc dérivable sur $\mathbb{R}$. En dérivant terme à terme,
$$(x^3)' = 3x^2, \qquad (-3x)' = -3, \qquad (2)' = 0,$$
donc, pour tout réel $x$,
$$h'(x) = 3x^2 - 3.$$
On peut factoriser : $h'(x) = 3(x^2 - 1) = 3(x-1)(x+1)$.

Vérifions les autres propositions : $3x^2 + 3$ aurait le signe contraire de la vraie dérivée et ne s'annulerait jamais ; $3x^2 - 3x$ oublie la dérivée de la constante et se trompe sur le terme $x$ ; $x^2 - 3$ divise par $3$ le terme de degré $3$ sans raison. La bonne réponse est donc la première proposition, $h'(x) = 3x^2 - 3$.`,
          skills: ["Dérivée d'un polynôme", "Dérivées de référence", "Factorisation"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer $h(1)$ et $h'(1)$, puis une équation de la tangente $T$ à $\mathcal{C}_h$ au point d'abscisse $1$. En déduire l'abscisse du second point d'intersection de $\mathcal{C}_h$ et de $T$ (autre que $1$).`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 2,
          solution: r`Calculons :
$$h(1) = 1^3 - 3 \times 1 + 2 = 1 - 3 + 2 = 0, \qquad h'(1) = 3 \times 1^2 - 3 = 0.$$
La tangente $T$ au point $A(1\,;\,0)$ a pour équation
$$y = h'(1)(x - 1) + h(1) = 0 \times (x - 1) + 0 = 0.$$
La tangente $T$ est donc l'axe des abscisses, d'équation $y = 0$.

Cherchons les points d'intersection de $\mathcal{C}_h$ et de $T$ : leurs abscisses vérifient
$$h(x) = 0 \iff x^3 - 3x + 2 = 0.$$
Comme $h(1) = 0$, on peut factoriser par $(x-1)$. Développons $(x-1)^2(x+2)$ :
$$(x-1)^2(x+2) = (x^2 - 2x + 1)(x + 2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2.$$
Ainsi, pour tout réel $x$, $h(x) = (x-1)^2(x+2)$, et
$$h(x) = 0 \iff (x-1)^2 = 0 \quad \text{ou} \quad x + 2 = 0 \iff x = 1 \quad \text{ou} \quad x = -2.$$
Le second point d'intersection de $\mathcal{C}_h$ et de $T$ a donc pour abscisse
$$x = -2$$
(son ordonnée est $0$ : c'est le point $(-2\,;\,0)$).`,
          skills: ["Tangente", "Factorisation", "Intersection", "Équation"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`À l'aide de la factorisation $h(x) = (x-1)^2(x+2)$, étudier la position relative de $\mathcal{C}_h$ et de $T$. Quelles propositions sont vraies ?`,
          options: [
            r`$\mathcal{C}_h$ et $T$ ont exactement deux points communs : $(-2\,;\,0)$ et $(1\,;\,0)$.`,
            r`Pour tout réel $x < -2$, $\mathcal{C}_h$ est située au-dessus de $T$.`,
            r`Pour tout réel $x > -2$ avec $x \neq 1$, $\mathcal{C}_h$ est située au-dessus de $T$.`,
            r`$\mathcal{C}_h$ traverse $T$ au point d'abscisse $1$.`,
            r`$\mathcal{C}_h$ traverse $T$ au point d'abscisse $-2$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Pour tout réel $x$, l'ordonnée de $T$ est nulle, donc
$$h(x) - 0 = h(x) = (x-1)^2(x+2).$$
Le facteur $(x-1)^2$ est positif ou nul pour tout réel $x$ : il s'annule uniquement en $x = 1$. Le signe de $h(x)$ est donc celui de $x + 2$, sauf en $x = 1$ où la différence s'annule.

- Si $x < -2$, alors $x + 2 < 0$ et $(x-1)^2 > 0$, donc $h(x) < 0$ : $\mathcal{C}_h$ est en dessous de $T$.
- Si $x = -2$, alors $h(-2) = 0$ : $\mathcal{C}_h$ coupe $T$ au point $(-2\,;\,0)$, et le signe de $h(x)$ change (négatif à gauche de $-2$, positif à droite) : $\mathcal{C}_h$ traverse $T$ en $-2$.
- Si $x > -2$ et $x \neq 1$, alors $x + 2 > 0$ et $(x-1)^2 > 0$, donc $h(x) > 0$ : $\mathcal{C}_h$ est au-dessus de $T$.
- Si $x = 1$, alors $h(1) = 0$ : $\mathcal{C}_h$ touche $T$ au point $(1\,;\,0)$ sans la traverser, car $h(x) \geqslant 0$ de part et d'autre de $1$.

Bilan des propositions :
- la première est vraie : les solutions de $h(x) = 0$ sont $1$ et $-2$ ;
- la deuxième est fausse, car $\mathcal{C}_h$ est en dessous de $T$ pour $x < -2$ ;
- la troisième est vraie ;
- la quatrième est fausse : en $x = 1$, la courbe touche $T$ sans changer de côté ;
- la cinquième est vraie.

Les propositions vraies sont donc la première, la troisième et la cinquième.`,
          skills: ["Positions relatives", "Signe d'un produit", "Intersection"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Étudier le signe de $h'(x)$ sur $\mathbb{R}$, dresser le tableau de variations de $h$, puis donner la valeur du maximum de $h$ sur l'intervalle $[-2\,;\,2]$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`On a $h'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Le trinôme $(x-1)(x+1) = x^2 - 1$ est du signe de $x^2 - 1$, c'est-à-dire positif à l'extérieur de $[-1\,;\,1]$ et négatif sur $]-1\,;\,1[$ :
- pour $x < -1$, $h'(x) > 0$ ;
- pour $x = -1$, $h'(-1) = 0$ ;
- pour $-1 < x < 1$, $h'(x) < 0$ ;
- pour $x = 1$, $h'(1) = 0$ ;
- pour $x > 1$, $h'(x) > 0$.

Calculons les valeurs utiles :
$$h(-2) = -8 + 6 + 2 = 0, \qquad h(-1) = -1 + 3 + 2 = 4,$$
$$h(1) = 1 - 3 + 2 = 0, \qquad h(2) = 8 - 6 + 2 = 4.$$
On obtient le tableau de variations :
$$\begin{array}{c|ccccccc}
x & -\infty & & -1 & & 1 & & +\infty \\ \hline
h'(x) & & + & 0 & - & 0 & + & \\ \hline
h(x) & & \nearrow & 4 & \searrow & 0 & \nearrow &
\end{array}$$

Sur l'intervalle $[-2\,;\,2]$ : $h$ est strictement croissante sur $[-2\,;\,-1]$ (de $h(-2) = 0$ à $h(-1) = 4$), strictement décroissante sur $[-1\,;\,1]$ (de $4$ à $0$), puis strictement croissante sur $[1\,;\,2]$ (de $0$ à $h(2) = 4$). Le maximum de $h$ sur $[-2\,;\,2]$ vaut donc
$$4,$$
atteint en $x = -1$ et en $x = 2$.`,
          skills: ["Signe de la dérivée", "Variations", "Maximum", "Tableau de variations"],
        },
      ],
    },
  ],
};

export default exam;
