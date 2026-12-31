import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Première spécialité n°1.
 * Quatre exercices de 5 points (16 questions) :
 * 1. Second degré et paramètre m ;
 * 2. Suite arithmético-géométrique et suite auxiliaire géométrique ;
 * 3. Dérivation, tangente et intersection avec une cubique ;
 * 4. Optimisation de l'aire d'un rectangle inscrit dans un triangle rectangle.
 */
export const grand1re1: Exam = {
  id: "grand-1re-1",
  levelId: "premiere",
  title: "Devoir type LLG / Henry-IV — Première spé n°1",
  kind: "grand",
  durationMin: 120,
  description:
    "Devoir de deux heures au format des grands lycées (LLG, Henry-IV) : quatre exercices et seize questions notées séparément (second degré et paramètre m, suite arithmético-géométrique, dérivation, tangente et intersection, optimisation d'une aire). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Suites",
    "Dérivation",
    "Optimisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Second degré et paramètre m
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Second degré et paramètre m",
      statement: r`Pour tout réel $m$, on considère la fonction polynôme du second degré $f_m$ définie sur $\mathbb{R}$ par
$$f_m(x) = x^2 - 2mx + m + 2.$$
On note $\mathcal{P}_m$ la parabole représentative de $f_m$ dans un repère orthonormé du plan, et $S_m$ son sommet.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $f_2(x) = 0$ ; on donnera la valeur de la solution.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`Pour $m = 2$, on a
$$f_2(x) = x^2 - 4x + 4.$$
On reconnaît une identité remarquable :
$$f_2(x) = (x - 2)^2.$$
Ainsi,
$$f_2(x) = 0 \iff x - 2 = 0 \iff x = 2.$$
L'équation admet donc une unique solution, la racine double $x = 2$. On peut aussi retrouver ce résultat avec le discriminant : $\Delta = (-4)^2 - 4 \times 1 \times 4 = 16 - 16 = 0$, ce qui confirme l'existence d'une racine double $x = -\dfrac{b}{2a} = \dfrac{4}{2} = 2$.
La valeur demandée est $2$.`,
          skills: ["Second degré", "Équation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que le discriminant de l'équation $f_m(x) = 0$ est $\Delta(m) = 4(m + 1)(m - 2)$. En déduire, suivant les valeurs de $m$, le nombre de solutions de l'équation $f_m(x) = 0$. Quelle affirmation est vraie ?`,
          options: [
            r`L'équation admet deux solutions distinctes si et seulement si $m \in ]-\infty\,;-1[ \cup ]2\,;+\infty[$.`,
            r`L'équation admet deux solutions distinctes si et seulement si $m \in ]-1\,;2[$.`,
            r`L'équation admet une unique solution si et seulement si $m = 2$.`,
            r`L'équation n'admet aucune solution pour $m \in [-1\,;2]$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Ici $a = 1$, $b = -2m$ et $c = m + 2$. Le discriminant vaut
$$\Delta(m) = b^2 - 4ac = (-2m)^2 - 4 \times 1 \times (m + 2) = 4m^2 - 4m - 8 = 4(m^2 - m - 2).$$
Or $m^2 - m - 2 = (m + 1)(m - 2)$ (on vérifie que $-1$ et $2$ sont les racines de ce trinôme, leur somme valant $1$ et leur produit $-2$). Donc
$$\Delta(m) = 4(m + 1)(m - 2).$$

Comme $a = 1 \neq 0$ pour tout réel $m$, le nombre de solutions de $f_m(x) = 0$ dépend du signe de $\Delta(m)$, donc du signe du produit $(m + 1)(m - 2)$ :
- si $m < -1$ ou $m > 2$, alors $\Delta(m) > 0$ : l'équation admet deux solutions distinctes ;
- si $m = -1$ ou $m = 2$, alors $\Delta(m) = 0$ : l'équation admet une unique solution (racine double) ;
- si $-1 < m < 2$, alors $\Delta(m) < 0$ : l'équation n'admet aucune solution réelle.

Analysons les quatre affirmations :
- la première est vraie : c'est exactement le cas $\Delta(m) > 0$ ;
- la deuxième est fausse, car sur $]-1\,;2[$ le discriminant est strictement négatif ;
- la troisième est fausse, car l'équation admet aussi une unique solution pour $m = -1$ ;
- la quatrième est fausse, car pour $m = -1$ et pour $m = 2$ (qui appartiennent à $[-1\,;2]$) l'équation admet une solution.

La seule affirmation vraie est donc la première.`,
          skills: ["Discriminant", "Paramètre", "Signe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que le sommet $S_m$ de la parabole $\mathcal{P}_m$ a pour coordonnées $(m\,;-m^2 + m + 2)$. Lorsque $m$ décrit $\mathbb{R}$, l'ordonnée de $S_m$ admet un maximum : donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 2.25, tolerance: 0.001 },
          points: 1.25,
          solution: r`Le sommet de la parabole d'équation $y = ax^2 + bx + c$ a pour abscisse $x_S = -\dfrac{b}{2a}$. Avec $a = 1$ et $b = -2m$, on obtient
$$x_S = -\dfrac{-2m}{2 \times 1} = m.$$
L'ordonnée du sommet est alors
$$y_S = f_m(m) = m^2 - 2m \times m + m + 2 = -m^2 + m + 2.$$
Ainsi, $S_m$ a bien pour coordonnées $(m\,;-m^2 + m + 2)$.

L'ordonnée de $S_m$ est donc $g(m) = -m^2 + m + 2$. C'est un polynôme du second degré de coefficient dominant $-1 < 0$ : il admet un maximum en
$$m = -\dfrac{1}{2 \times (-1)} = \dfrac{1}{2},$$
et ce maximum vaut
$$g\left(\dfrac{1}{2}\right) = -\dfrac{1}{4} + \dfrac{1}{2} + 2 = \dfrac{9}{4}.$$
On peut aussi vérifier par la forme canonique :
$$g(m) = -\left(m - \dfrac{1}{2}\right)^2 + \dfrac{9}{4} \leqslant \dfrac{9}{4},$$
avec égalité si et seulement si $m = \dfrac{1}{2}$.
La valeur exacte du maximum de l'ordonnée du sommet est donc $\dfrac{9}{4}$, soit $2,25$.`,
          skills: ["Sommet", "Second degré", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On pose $m = 3$, de sorte que $f_3(x) = x^2 - 6x + 5$. Dresser le tableau de signes de $f_3(x)$ sur $\mathbb{R}$. En déduire la somme des entiers relatifs $x$ tels que $f_3(x) \leqslant 0$.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $m = 3$, on a $f_3(x) = x^2 - 6x + 5$. Son discriminant vaut
$$\Delta = (-6)^2 - 4 \times 1 \times 5 = 36 - 20 = 16 = 4^2 > 0.$$
Il y a donc deux racines réelles distinctes :
$$x_1 = \dfrac{6 - 4}{2} = 1, \qquad x_2 = \dfrac{6 + 4}{2} = 5.$$
On peut donc factoriser : $f_3(x) = (x - 1)(x - 5)$. Comme $a = 1 > 0$, la parabole est tournée vers le haut et le trinôme est négatif entre ses racines. Le tableau de signes est le suivant :

$$\begin{array}{c|ccccccc}
x & -\infty & & 1 & & 5 & & +\infty \\ \hline
f_3(x) & & + & 0 & - & 0 & + &
\end{array}$$

Ainsi, $f_3(x) \leqslant 0$ si et seulement si $x \in [1\,;5]$. Les entiers relatifs vérifiant cette condition sont donc $1, 2, 3, 4$ et $5$. Leur somme vaut
$$1 + 2 + 3 + 4 + 5 = 15.$$
La somme demandée est $15$.`,
          skills: ["Signe", "Factorisation", "Trinôme"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Suite arithmético-géométrique
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite arithmético-géométrique",
      statement: r`La suite $(u_n)$ est définie sur $\mathbb{N}$ par $u_0 = 5$ et, pour tout entier naturel $n$,
$$u_{n+1} = \dfrac{1}{2}u_n + 3.$$
On cherche à déterminer une expression explicite de $u_n$ en fonction de $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le réel $\ell$ tel que $\ell = \dfrac{1}{2}\ell + 3$. Donner la valeur de $\ell$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1,
          solution: r`On résout l'équation
$$\ell = \dfrac{1}{2}\ell + 3 \iff \ell - \dfrac{1}{2}\ell = 3 \iff \dfrac{1}{2}\ell = 3 \iff \ell = 6.$$
L'équation admet donc une unique solution, $\ell = 6$. Ce nombre est le point fixe de la relation de récurrence : il vérifie bien $6 = \dfrac{1}{2} \times 6 + 3$.
La valeur demandée est $\ell = 6$.`,
          skills: ["Point fixe", "Suite"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $v_n = u_n - 6$ pour tout entier naturel $n$. Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme. Quelles propositions sont vraies ?`,
          options: [
            r`$(v_n)$ est une suite géométrique de raison $\dfrac{1}{2}$.`,
            r`$v_0 = -1$.`,
            r`$(v_n)$ est une suite arithmétique de raison $-\dfrac{1}{2}$.`,
            r`Pour tout entier naturel $n$, $v_n > 0$.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 1,
          solution: r`Pour tout entier naturel $n$,
$$v_{n+1} = u_{n+1} - 6 = \left(\dfrac{1}{2}u_n + 3\right) - 6 = \dfrac{1}{2}u_n - 3 = \dfrac{1}{2}(u_n - 6) = \dfrac{1}{2}v_n.$$
La suite $(v_n)$ est donc une suite géométrique de raison $q = \dfrac{1}{2}$. Son premier terme est
$$v_0 = u_0 - 6 = 5 - 6 = -1.$$
Ainsi, pour tout entier naturel $n$,
$$v_n = v_0 \times q^n = -1 \times \left(\dfrac{1}{2}\right)^n = -\left(\dfrac{1}{2}\right)^n.$$

Examinons les propositions :
- $(v_n)$ est bien géométrique de raison $\dfrac{1}{2}$ : proposition vraie ;
- $v_0 = -1$ : proposition vraie ;
- $(v_n)$ n'est pas arithmétique : $v_1 - v_0 = -\dfrac{1}{2} + 1 = \dfrac{1}{2}$ alors que $v_2 - v_1 = -\dfrac{1}{4} + \dfrac{1}{2} = \dfrac{1}{4}$ ; la différence entre deux termes consécutifs n'est pas constante, donc la proposition est fausse ;
- pour tout $n$, $v_n = -\left(\dfrac{1}{2}\right)^n < 0$ : la proposition est fausse.

Les propositions vraies sont donc la première et la deuxième.`,
          skills: ["Suite géométrique", "Suite auxiliaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire l'expression de $u_n$ en fonction de $n$ pour tout entier naturel $n$ (on utilisera la lettre $n$ comme variable dans l'expression).`,
          answer: { type: "expression", expected: "6-(1/2)^n", variable: "n" },
          points: 1.5,
          solution: r`On sait que $v_n = u_n - 6$, donc $u_n = v_n + 6$. D'après la question précédente,
$$v_n = -\left(\dfrac{1}{2}\right)^n.$$
Il vient, pour tout entier naturel $n$,
$$u_n = 6 - \left(\dfrac{1}{2}\right)^n = 6 - \dfrac{1}{2^n}.$$
Vérification : pour $n = 0$, on retrouve $u_0 = 6 - 1 = 5$ ; pour $n = 1$, $u_1 = 6 - \dfrac{1}{2} = \dfrac{11}{2}$, ce qui est bien égal à $\dfrac{1}{2} \times 5 + 3$.
L'expression demandée est donc $u_n = 6 - \left(\dfrac{1}{2}\right)^n$.`,
          skills: ["Terme général", "Suite géométrique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que la suite $(u_n)$ est croissante, puis calculer $S_4 = u_0 + u_1 + u_2 + u_3 + u_4$. On donnera la valeur exacte de $S_4$.`,
          answer: { type: "numeric", value: 28.0625, tolerance: 0.001 },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$,
$$u_{n+1} - u_n = \left(\dfrac{1}{2}u_n + 3\right) - u_n = 3 - \dfrac{1}{2}u_n = \dfrac{1}{2}(6 - u_n) = -\dfrac{1}{2}v_n.$$
Or $v_n = -\left(\dfrac{1}{2}\right)^n$, donc
$$u_{n+1} - u_n = \dfrac{1}{2} \times \left(\dfrac{1}{2}\right)^n = \left(\dfrac{1}{2}\right)^{n+1} > 0.$$
La suite $(u_n)$ est donc strictement croissante.

Calculons la somme demandée en utilisant l'expression $u_k = 6 - \left(\dfrac{1}{2}\right)^k$ :
$$S_4 = u_0 + u_1 + u_2 + u_3 + u_4 = 6 \times 5 - \left(1 + \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dfrac{1}{16}\right).$$
La somme entre parenthèses est la somme des cinq premiers termes d'une suite géométrique de raison $\dfrac{1}{2}$ et de premier terme $1$ :
$$1 + \dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dfrac{1}{16} = \dfrac{1 - \left(\dfrac{1}{2}\right)^5}{1 - \dfrac{1}{2}} = 2\left(1 - \dfrac{1}{32}\right) = 2 \times \dfrac{31}{32} = \dfrac{31}{16}.$$
Ainsi,
$$S_4 = 30 - \dfrac{31}{16} = \dfrac{480 - 31}{16} = \dfrac{449}{16} = 28,0625.$$
On vérifie directement : $u_0 = 5$, $u_1 = 5,5$, $u_2 = 5,75$, $u_3 = 5,875$ et $u_4 = 5,9375$, dont la somme vaut bien $28,0625$.
La valeur exacte demandée est $S_4 = \dfrac{449}{16}$.`,
          skills: ["Somme", "Monotonie", "Suite géométrique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Dérivation, tangente et intersection
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Dérivation, tangente et intersection",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = x^3 - 3x^2 + 2.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé du plan, et $T$ la tangente à $\mathcal{C}$ au point d'abscisse $1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3x^2-6x" },
          points: 1,
          solution: r`La fonction $f$ est une fonction polynôme de degré $3$ : elle est donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f'(x) = 3x^2 - 6x.$$
On peut factoriser cette expression : $f'(x) = 3x(x - 2)$.
L'expression demandée est $f'(x) = 3x^2 - 6x$.`,
          skills: ["Dérivée", "Polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $1$. On écrit cette équation sous la forme réduite $y = ax + b$ : donner la valeur de $b$, ordonnée à l'origine de $T$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`La tangente $T$ au point d'abscisse $1$ a pour équation
$$y = f'(1)(x - 1) + f(1).$$
Calculons ses deux coefficients :
$$f(1) = 1^3 - 3 \times 1^2 + 2 = 1 - 3 + 2 = 0, \qquad f'(1) = 3 \times 1^2 - 6 \times 1 = 3 - 6 = -3.$$
Ainsi,
$$T : y = -3(x - 1) + 0 = -3x + 3.$$
L'équation réduite de $T$ est donc $y = -3x + 3$ : le coefficient directeur est $a = -3$ et l'ordonnée à l'origine est $b = 3$. On vérifie que le point $A(1\,;0)$ appartient bien à $\mathcal{C}$ et à $T$.
La valeur demandée est $b = 3$.`,
          skills: ["Tangente", "Dérivée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que, pour tout réel $x$,
$$f(x) - (-3x + 3) = (x - 1)^3.$$
En déduire les positions relatives de $\mathcal{C}$ et de $T$. Quelles propositions sont vraies ?`,
          options: [
            r`$\mathcal{C}$ et $T$ ont un unique point commun : le point $A(1\,;0)$.`,
            r`Pour tout réel $x$, $\mathcal{C}$ est située au-dessus de $T$.`,
            r`Sur $]-\infty\,;1[$, $\mathcal{C}$ est en dessous de $T$, et sur $]1\,;+\infty[$, $\mathcal{C}$ est au-dessus de $T$.`,
            r`$T$ ne traverse pas $\mathcal{C}$ : elle la touche en $A$ et reste du même côté de la courbe.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 1.25,
          solution: r`Pour tout réel $x$,
$$f(x) - (-3x + 3) = x^3 - 3x^2 + 2 + 3x - 3 = x^3 - 3x^2 + 3x - 1.$$
On reconnaît le développement de $(x - 1)^3$ :
$$(x - 1)^3 = x^3 - 3x^2 + 3x - 1,$$
donc $f(x) - (-3x + 3) = (x - 1)^3$ pour tout réel $x$.

Le signe de $f(x) - (-3x + 3)$ est donc celui de $(x - 1)^3$, c'est-à-dire celui de $x - 1$ :
- si $x < 1$, alors $(x - 1)^3 < 0$, donc $f(x) < -3x + 3$ : $\mathcal{C}$ est en dessous de $T$ ;
- si $x = 1$, alors $f(1) = 0 = -3 \times 1 + 3$ : $\mathcal{C}$ et $T$ se coupent au point $A(1\,;0)$ ;
- si $x > 1$, alors $(x - 1)^3 > 0$, donc $f(x) > -3x + 3$ : $\mathcal{C}$ est au-dessus de $T$.

L'équation $f(x) = -3x + 3$ équivaut à $(x - 1)^3 = 0$, soit $x = 1$ : $A(1\,;0)$ est l'unique point commun de $\mathcal{C}$ et de $T$. La tangente traverse la courbe en $A$ (elle passe de dessous à dessus).

Bilan des propositions :
- la proposition 1 est vraie ;
- la proposition 2 est fausse, car $(x - 1)^3$ change de signe en $1$ ;
- la proposition 3 est vraie ;
- la proposition 4 est fausse, car $T$ traverse $\mathcal{C}$ en $A$.

Les propositions vraies sont donc la première et la troisième.`,
          skills: ["Intersection", "Signe", "Tangente"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Étudier le signe de $f'(x)$ sur $\mathbb{R}$ et dresser le tableau de variations de $f$. En déduire la valeur du minimum de $f$ sur l'intervalle $[0\,;3]$.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`On a $f'(x) = 3x(x - 2)$. Le signe de $f'(x)$ s'obtient par un tableau de signes :
- sur $]-\infty\,;0[$, $3x < 0$ et $x - 2 < 0$, donc $f'(x) > 0$ ;
- $f'(0) = 0$ ;
- sur $]0\,;2[$, $3x > 0$ et $x - 2 < 0$, donc $f'(x) < 0$ ;
- $f'(2) = 0$ ;
- sur $]2\,;+\infty[$, $3x > 0$ et $x - 2 > 0$, donc $f'(x) > 0$.

On en déduit le tableau de variations de $f$ :

$$\begin{array}{c|ccccccc}
x & -\infty & & 0 & & 2 & & +\infty \\ \hline
f'(x) & & + & 0 & - & 0 & + & \\ \hline
f(x) & & \nearrow & 2 & \searrow & -2 & \nearrow &
\end{array}$$

En effet, $f(0) = 2$ et $f(2) = 2^3 - 3 \times 2^2 + 2 = 8 - 12 + 2 = -2$. Sur $\mathbb{R}$, $f$ n'admet pas de minimum global : par exemple $f(-3) = -27 - 27 + 2 = -52 < -2$, et $f(-10) = -1298$.

Sur $[0\,;2]$, $f$ est strictement décroissante et passe de $f(0) = 2$ à $f(2) = -2$ ; sur $[2\,;3]$, $f$ est strictement croissante et passe de $f(2) = -2$ à $f(3) = 3^3 - 3 \times 3^2 + 2 = 2$. Le minimum de $f$ sur l'intervalle $[0\,;3]$ est donc atteint en $x = 2$ et vaut
$$f(2) = 8 - 12 + 2 = -2.$$
La valeur demandée est $-2$.`,
          skills: ["Variations", "Extremum", "Signe de la dérivée"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Optimisation d'une aire
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Optimisation d'une aire",
      statement: r`$ABC$ est un triangle rectangle en $A$ tel que $AB = 4$ cm et $AC = 3$ cm. Soit $M$ un point du segment $[BC]$. On note $N$ le projeté orthogonal de $M$ sur la droite $(AB)$ et $P$ le projeté orthogonal de $M$ sur la droite $(AC)$. Le quadrilatère $ANMP$ est alors un rectangle. On pose $x = AN$ (en cm) et on note $\mathcal{A}(x)$ l'aire de ce rectangle (en cm$^2$). Ainsi, $x$ décrit l'intervalle $[0\,;4]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que, pour tout $x \in [0\,;4]$, on a $MN = 3 - \dfrac{3}{4}x$. Calculer $\mathcal{A}(1)$, l'aire du rectangle $ANMP$ lorsque $x = 1$, et donner sa valeur exacte en cm$^2$.`,
          answer: { type: "numeric", value: 2.25, tolerance: 0.001 },
          points: 1,
          solution: r`Comme $M \in [BC]$ et que $N$ est le projeté orthogonal de $M$ sur $(AB)$, le point $N$ appartient au segment $[AB]$ et $AN = x$, donc
$$BN = AB - AN = 4 - x.$$
De plus, $(MN) \perp (AB)$ et $(AC) \perp (AB)$, donc les droites $(MN)$ et $(AC)$ sont parallèles.

Dans le triangle $ABC$, les points $B$, $N$, $A$ sont alignés et les points $B$, $M$, $C$ sont alignés, avec $(MN) \parallel (AC)$ : d'après le théorème de Thalès,
$$\dfrac{BM}{BC} = \dfrac{BN}{BA} = \dfrac{MN}{AC}.$$
On en déduit
$$MN = AC \times \dfrac{BN}{BA} = 3 \times \dfrac{4 - x}{4} = 3 - \dfrac{3}{4}x.$$
Le rectangle $ANMP$ a pour côtés $AN = x$ et $MN = 3 - \dfrac{3}{4}x$, donc son aire vaut
$$\mathcal{A}(x) = AN \times MN = x\left(3 - \dfrac{3}{4}x\right) = 3x - \dfrac{3}{4}x^2.$$
Pour $x = 1$,
$$\mathcal{A}(1) = 1 \times \left(3 - \dfrac{3}{4}\right) = \dfrac{9}{4} = 2,25.$$
La valeur exacte demandée est $\dfrac{9}{4}$ cm$^2$ (soit $2,25$ cm$^2$).`,
          skills: ["Thalès", "Aire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la fonction $\mathcal{A}$ est dérivable sur $[0\,;4]$ et donner l'expression de $\mathcal{A}'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3-3/2*x" },
          points: 1.25,
          solution: r`La fonction $\mathcal{A}$ est une fonction polynôme du second degré : elle est dérivable sur $\mathbb{R}$, donc en particulier sur $[0\,;4]$. Pour tout $x \in [0\,;4]$,
$$\mathcal{A}'(x) = 3 - \dfrac{3}{4} \times 2x = 3 - \dfrac{3}{2}x.$$
L'expression demandée est $\mathcal{A}'(x) = 3 - \dfrac{3}{2}x$ (soit aussi $3 - 1,5x$).`,
          skills: ["Dérivée", "Optimisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $\mathcal{A}'(x)$ sur $[0\,;4]$ et dresser le tableau de variations de $\mathcal{A}$. En déduire la valeur de $x$ pour laquelle l'aire du rectangle $ANMP$ est maximale.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`On a
$$\mathcal{A}'(x) = 3 - \dfrac{3}{2}x = \dfrac{3}{2}(2 - x).$$
Comme $\dfrac{3}{2} > 0$, $\mathcal{A}'(x)$ a le signe de $2 - x$ :
- pour $0 \leqslant x < 2$, $\mathcal{A}'(x) > 0$ ;
- $\mathcal{A}'(2) = 0$ ;
- pour $2 < x \leqslant 4$, $\mathcal{A}'(x) < 0$.

La fonction $\mathcal{A}$ est donc strictement croissante sur $[0\,;2]$ et strictement décroissante sur $[2\,;4]$. On calcule $\mathcal{A}(0) = 0$, $\mathcal{A}(2) = 3 \times 2 - \dfrac{3}{4} \times 2^2 = 6 - 3 = 3$ et $\mathcal{A}(4) = 12 - 12 = 0$, d'où le tableau de variations :

$$\begin{array}{c|ccccc}
x & 0 & & 2 & & 4 \\ \hline
\mathcal{A}'(x) & & + & 0 & - & \\ \hline
\mathcal{A}(x) & 0 & \nearrow & 3 & \searrow & 0
\end{array}$$

Le tableau met en évidence un maximum en $x = 2$.
L'aire du rectangle $ANMP$ est donc maximale pour $x = 2$ (en cm).`,
          skills: ["Variations", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En déduire la valeur exacte de l'aire maximale du rectangle $ANMP$ (en cm$^2$) et vérifier qu'elle est égale à la moitié de l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`D'après le tableau de variations, l'aire maximale est atteinte pour $x = 2$ et vaut
$$\mathcal{A}(2) = 2\left(3 - \dfrac{3}{4} \times 2\right) = 2 \times \left(3 - \dfrac{3}{2}\right) = 2 \times \dfrac{3}{2} = 3.$$
L'aire maximale du rectangle $ANMP$ est donc égale à $3$ cm$^2$.

Vérifions la dernière affirmation. Le triangle $ABC$ est rectangle en $A$, donc son aire vaut
$$\dfrac{AB \times AC}{2} = \dfrac{4 \times 3}{2} = 6 \text{ cm}^2.$$
La moitié de cette aire est $6 \div 2 = 3$ cm$^2$, ce qui coïncide bien avec l'aire maximale du rectangle. (Pour $x = 2$, on a $\dfrac{BN}{BA} = \dfrac{2}{4} = \dfrac{1}{2}$, donc, d'après le théorème de Thalès, $\dfrac{BM}{BC} = \dfrac{1}{2}$ : le point $M$ est le milieu de $[BC]$.)

La valeur exacte demandée est $3$.`,
          skills: ["Maximum", "Aire", "Thalès"],
        },
      ],
    },
  ],
};
