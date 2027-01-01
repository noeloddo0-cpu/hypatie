import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et tangentes n°5.
 * Défi en quatre exercices : racine carrée et produit (5,5 pts) ; tangente
 * commune à deux paraboles (6 pts) ; inégalité x + a/x et généralisations
 * (4,75 pts) ; pour aller plus loin, inégalité (a+b+c)(1/a+1/b+1/c) ≥ 9
 * (3,75 pts). Quatorze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-derivation-5",
  levelId: "premiere",
  chapterId: "1re-derivation",
  title: "Devoir type LLG / Henry-IV — Dérivation et tangentes (1re spé) n°5",
  kind: "grand",
  durationMin: 135,
  description:
    "Défi en quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : racine carrée et produit, tangente commune à deux paraboles, inégalité x + a/x et généralisations, inégalité (a+b+c)(1/a+1/b+1/c) supérieure ou égale à 9. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Racine carrée",
    "Tangente commune",
    "Inégalités",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Produit d'une fonction affine et d'une racine carrée",
      statement: r`Soit $f$ la fonction définie sur $\left[-\dfrac{1}{3}\,;\,+\infty\right[$ par
$$f(x) = x\sqrt{3x + 1}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que la fonction $x \mapsto \sqrt{u(x)}$ est dérivable en tout réel $x$ tel que $u(x) > 0$ (si $u$ est dérivable), de dérivée $\dfrac{u'(x)}{2\sqrt{u(x)}}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est définie sur $\left[-\dfrac{1}{3}\,;\,+\infty\right[$, puis déterminer l'intervalle sur lequel $f$ est dérivable. Quelle proposition est vraie ?`,
          options: [
            r`$f$ est dérivable sur $\left]-\dfrac{1}{3}\,;\,+\infty\right[$.`,
            r`$f$ est dérivable sur $\left[-\dfrac{1}{3}\,;\,+\infty\right[$.`,
            r`$f$ est dérivable sur $\mathbb{R}$.`,
            r`$f$ est dérivable sur $\left]-\infty\,;\,-\dfrac{1}{3}\right[$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`La racine carrée $\sqrt{3x + 1}$ est définie si et seulement si son radicande est positif ou nul :
$$3x + 1 \geqslant 0 \iff 3x \geqslant -1 \iff x \geqslant -\dfrac{1}{3}.$$
Le facteur $x$ ne pose aucune condition, donc l'ensemble de définition de $f$ est bien
$$D_f = \left[-\dfrac{1}{3}\,;\,+\infty\right[.$$

Sur l'intervalle ouvert $\left]-\dfrac{1}{3}\,;\,+\infty\right[$, on a $3x + 1 > 0$. La fonction $x \mapsto 3x + 1$ est dérivable et la fonction racine carrée est dérivable sur $\left]0\,;\,+\infty\right[$ ; par composition, $x \mapsto \sqrt{3x+1}$ est dérivable sur $\left]-\dfrac{1}{3}\,;\,+\infty\right[$, de même que le produit $x \mapsto x\sqrt{3x+1}$. Donc $f$ est dérivable sur $\left]-\dfrac{1}{3}\,;\,+\infty\right[$.

En revanche, en $x = -\dfrac{1}{3}$, le taux de variation de $x \mapsto \sqrt{3x+1}$ admet une limite infinie (la courbe de la fonction racine carrée présente une tangente verticale à l'origine), et il en va de même pour $f$ : $f$ n'est pas dérivable en $-\dfrac{1}{3}$. La bonne réponse est donc la première proposition :
$$f \text{ est dérivable sur } \left]-\dfrac{1}{3}\,;\,+\infty\right[.$$`,
          skills: ["Ensemble de définition", "Dérivabilité", "Racine carrée", "Composition"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout réel $x > -\dfrac{1}{3}$, donner l'expression de $f'(x)$ en fonction de $x$ (on pourra réduire au même dénominateur).`,
          answer: { type: "expression", expected: "(9*x+2)/(2*sqrt(3*x+1))", variable: "x" },
          points: 1.75,
          solution: r`Pour $x > -\dfrac{1}{3}$, écrivons $f$ comme le produit de $u(x) = x$ et de $v(x) = \sqrt{3x + 1}$. On a $u'(x) = 1$ et, par la formule de dérivation d'une racine carrée appliquée à $3x + 1$ (de dérivée $3$) :
$$v'(x) = \dfrac{3}{2\sqrt{3x + 1}}.$$
La règle du produit donne alors
$$f'(x) = u'(x)v(x) + u(x)v'(x) = \sqrt{3x + 1} + x \times \dfrac{3}{2\sqrt{3x + 1}}.$$
Réduisons au même dénominateur $2\sqrt{3x + 1}$ :
$$f'(x) = \dfrac{2(3x + 1)}{2\sqrt{3x + 1}} + \dfrac{3x}{2\sqrt{3x + 1}} = \dfrac{6x + 2 + 3x}{2\sqrt{3x + 1}} = \dfrac{9x + 2}{2\sqrt{3x + 1}}.$$
On vérifie que pour $x = 1$, on obtient $f'(1) = \dfrac{11}{2\sqrt{4}} = \dfrac{11}{4}$. L'expression demandée est
$$f'(x) = \dfrac{9x + 2}{2\sqrt{3x + 1}}.$$`,
          skills: ["Dérivée d'un produit", "Racine carrée", "Composition", "Réduction au même dénominateur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ sur $\left]-\dfrac{1}{3}\,;\,+\infty\right[$, dresser le tableau de variations de $f$ et donner la valeur exacte du minimum de $f$ sur son ensemble de définition.`,
          answer: { type: "numeric", value: (-2 * Math.sqrt(3)) / 27 },
          points: 1.5,
          solution: r`Pour $x > -\dfrac{1}{3}$, le dénominateur $2\sqrt{3x + 1}$ est strictement positif. Le signe de $f'(x)$ est donc celui du numérateur $9x + 2$ :
$$f'(x) = 0 \iff 9x + 2 = 0 \iff x = -\dfrac{2}{9}.$$
Comparons $-\dfrac{2}{9}$ et $-\dfrac{1}{3} = -\dfrac{3}{9}$ : on a $-\dfrac{2}{9} > -\dfrac{1}{3}$, donc le point critique appartient bien à l'intervalle de définition.
- Pour $-\dfrac{1}{3} < x < -\dfrac{2}{9}$, on a $9x + 2 < 0$, donc $f'(x) < 0$ : $f$ est strictement décroissante.
- Pour $x > -\dfrac{2}{9}$, on a $9x + 2 > 0$, donc $f'(x) > 0$ : $f$ est strictement croissante.

Calculons les valeurs remarquables :
$$f\left(-\dfrac{1}{3}\right) = -\dfrac{1}{3}\sqrt{0} = 0,$$
$$f\left(-\dfrac{2}{9}\right) = -\dfrac{2}{9}\sqrt{3 \times \left(-\dfrac{2}{9}\right) + 1} = -\dfrac{2}{9}\sqrt{-\dfrac{2}{3} + 1} = -\dfrac{2}{9}\sqrt{\dfrac{1}{3}} = -\dfrac{2}{9\sqrt{3}} = -\dfrac{2\sqrt{3}}{27}.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\dfrac{1}{3} & & -\dfrac{2}{9} & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & 0 & \searrow & -\dfrac{2\sqrt{3}}{27} & \nearrow & +\infty
\end{array}$$
Le minimum de $f$ sur $\left[-\dfrac{1}{3}\,;\,+\infty\right[$ est donc atteint en $x = -\dfrac{2}{9}$ et vaut
$$-\dfrac{2\sqrt{3}}{27} \approx -0{,}128.$$
La valeur exacte demandée est $-\dfrac{2\sqrt{3}}{27}$.`,
          skills: ["Signe de la dérivée", "Variations", "Minimum", "Racines carrées"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point d'abscisse $1$. Donner la valeur exacte de l'ordonnée à l'origine de $T$.`,
          answer: { type: "numeric", value: -0.75, tolerance: 0 },
          points: 1.25,
          solution: r`La tangente $T$ au point d'abscisse $1$ a pour équation
$$y = f'(1)(x - 1) + f(1).$$
Calculons $f(1)$ et $f'(1)$ :
$$f(1) = 1 \times \sqrt{3 \times 1 + 1} = \sqrt{4} = 2,$$
$$f'(1) = \dfrac{9 \times 1 + 2}{2\sqrt{3 \times 1 + 1}} = \dfrac{11}{2 \times 2} = \dfrac{11}{4}.$$
Ainsi,
$$T : y = \dfrac{11}{4}(x - 1) + 2 = \dfrac{11}{4}x - \dfrac{11}{4} + \dfrac{8}{4} = \dfrac{11}{4}x - \dfrac{3}{4}.$$
L'ordonnée à l'origine de $T$ est la valeur de $y$ en $x = 0$, soit
$$-\dfrac{3}{4} = -0{,}75.$$
Vérification : le point de contact est $(1\,;\,2)$ et $\dfrac{11}{4} \times 1 - \dfrac{3}{4} = \dfrac{8}{4} = 2$. La valeur exacte demandée est $-\dfrac{3}{4}$.`,
          skills: ["Tangente", "Racine carrée", "Ordonnée à l'origine"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Tangente commune à deux paraboles",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les deux paraboles
$$\mathcal{P} : y = x^2 \qquad \text{et} \qquad \mathcal{Q} : y = x^2 - 4x + 6.$$
Pour tout réel $t$, on note $T_t$ la tangente à $\mathcal{P}$ au point d'abscisse $t$, et pour tout réel $s$, on note $S_s$ la tangente à $\mathcal{Q}$ au point d'abscisse $s$. L'objectif est de déterminer les tangentes communes à $\mathcal{P}$ et à $\mathcal{Q}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que $T_t$ a pour équation $y = 2tx - t^2$. Donner l'expression de l'ordonnée à l'origine de $T_t$ en fonction de $t$.`,
          answer: { type: "expression", expected: "-t^2", variable: "t" },
          points: 1,
          solution: r`La fonction $x \mapsto x^2$ est dérivable sur $\mathbb{R}$, de dérivée $x \mapsto 2x$. La tangente à $\mathcal{P}$ au point d'abscisse $t$, c'est-à-dire au point $(t\,;\,t^2)$, a pour équation
$$y = 2t(x - t) + t^2 = 2tx - 2t^2 + t^2 = 2tx - t^2.$$
L'ordonnée à l'origine de $T_t$ est la valeur de $y$ pour $x = 0$, c'est-à-dire
$$-t^2.$$
On vérifie que $T_t$ passe bien par le point de contact $(t\,;\,t^2)$ : $2t \times t - t^2 = t^2$. L'expression demandée en fonction de $t$ est $-t^2$.`,
          skills: ["Tangente", "Parabole", "Ordonnée à l'origine"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que $S_s$ a pour équation $y = (2s - 4)x + 6 - s^2$. Montrer que $T_t$ et $S_s$ coïncident si et seulement si $t = s - 2$ et $t^2 = s^2 - 6$. En déduire l'unique réel $s$ pour lequel il existe une tangente commune à $\mathcal{P}$ et à $\mathcal{Q}$.`,
          answer: { type: "numeric", value: 2.5, tolerance: 0 },
          points: 1.75,
          solution: r`La fonction $g(x) = x^2 - 4x + 6$ est dérivable sur $\mathbb{R}$ et $g'(x) = 2x - 4$. La tangente $S_s$ à $\mathcal{Q}$ au point $(s\,;\,s^2 - 4s + 6)$ a pour équation
$$y = (2s - 4)(x - s) + s^2 - 4s + 6 = (2s - 4)x - 2s^2 + 4s + s^2 - 4s + 6 = (2s - 4)x + 6 - s^2.$$

Deux droites d'équations $y = ax + b$ et $y = a'x + b'$ coïncident si et seulement si $a = a'$ et $b = b'$. Ainsi, $T_t$ et $S_s$ coïncident si et seulement si
$$2t = 2s - 4 \qquad \text{et} \qquad -t^2 = 6 - s^2,$$
c'est-à-dire
$$t = s - 2 \qquad \text{et} \qquad t^2 = s^2 - 6.$$
En remplaçant $t$ par $s - 2$ dans la seconde équation :
$$(s - 2)^2 = s^2 - 6 \iff s^2 - 4s + 4 = s^2 - 6 \iff -4s + 4 = -6 \iff -4s = -10 \iff s = \dfrac{5}{2}.$$
L'équation admet donc une unique solution : $s = \dfrac{5}{2}$, et alors $t = s - 2 = \dfrac{1}{2}$. Il existe bien une unique tangente commune à $\mathcal{P}$ et à $\mathcal{Q}$, correspondant à $t = \dfrac{1}{2}$ et $s = \dfrac{5}{2}$.

Le réel demandé est
$$s = \dfrac{5}{2} = 2{,}5.$$`,
          skills: ["Tangente", "Identification", "Système", "Équation du premier degré"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Quelle est l'équation réduite de la tangente commune à $\mathcal{P}$ et à $\mathcal{Q}$ ?`,
          options: [
            r`$y = x - \dfrac{1}{4}$`,
            r`$y = x + \dfrac{1}{4}$`,
            r`$y = 2x - 1$`,
            r`$y = -x + \dfrac{1}{4}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`D'après la question précédente, la tangente commune correspond à $t = \dfrac{1}{2}$ et $s = \dfrac{5}{2}$. En reportant dans l'équation $y = 2tx - t^2$ de $T_t$ :
$$y = 2 \times \dfrac{1}{2}x - \left(\dfrac{1}{2}\right)^2 = x - \dfrac{1}{4}.$$
Vérifions avec $S_s$ : $2s - 4 = 2 \times \dfrac{5}{2} - 4 = 5 - 4 = 1$ et $6 - s^2 = 6 - \dfrac{25}{4} = \dfrac{24 - 25}{4} = -\dfrac{1}{4}$, donc $S_{5/2} : y = x - \dfrac{1}{4}$. Les deux équations coïncident bien.

Les points de contact sont :
- sur $\mathcal{P}$ : le point d'abscisse $t = \dfrac{1}{2}$, d'ordonnée $\left(\dfrac{1}{2}\right)^2 = \dfrac{1}{4}$, soit $A\left(\dfrac{1}{2}\,;\,\dfrac{1}{4}\right)$ ;
- sur $\mathcal{Q}$ : le point d'abscisse $s = \dfrac{5}{2}$, d'ordonnée $\dfrac{25}{4} - 4 \times \dfrac{5}{2} + 6 = \dfrac{25}{4} - 10 + 6 = \dfrac{9}{4}$, soit $B\left(\dfrac{5}{2}\,;\,\dfrac{9}{4}\right)$.

Les autres propositions ont une ordonnée à l'origine ou un coefficient directeur incorrects : $y = x + \dfrac{1}{4}$ ne passe pas par $A$, $y = 2x - 1$ a pour pente $2$ et non $1$, $y = -x + \dfrac{1}{4}$ a pour pente $-1$. La bonne réponse est la première proposition.`,
          skills: ["Tangente commune", "Équation réduite", "Parabole"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $x^2 \geqslant x - \dfrac{1}{4}$, avec égalité si et seulement si $x = \dfrac{1}{2}$.`,
            r`Pour tout réel $x$, $x^2 - 4x + 6 \geqslant x - \dfrac{1}{4}$, avec égalité si et seulement si $x = \dfrac{5}{2}$.`,
            r`La droite d'équation $y = x - \dfrac{1}{4}$ coupe $\mathcal{P}$ en deux points distincts.`,
            r`Les courbes $\mathcal{P}$ et $\mathcal{Q}$ ont deux points d'intersection.`,
            r`Les points de contact $A$ et $B$ de la tangente commune avec $\mathcal{P}$ et $\mathcal{Q}$ sont distants de $2\sqrt{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Reprenons chaque proposition.

- Proposition 1 : pour tout réel $x$,
$$x^2 - \left(x - \dfrac{1}{4}\right) = x^2 - x + \dfrac{1}{4} = \left(x - \dfrac{1}{2}\right)^2 \geqslant 0.$$
Donc $x^2 \geqslant x - \dfrac{1}{4}$, avec égalité si et seulement si $x = \dfrac{1}{2}$. La proposition est vraie : la parabole $\mathcal{P}$ est au-dessus de sa tangente $T_{1/2}$, avec contact en $A\left(\dfrac{1}{2}\,;\,\dfrac{1}{4}\right)$.

- Proposition 2 : pour tout réel $x$,
$$(x^2 - 4x + 6) - \left(x - \dfrac{1}{4}\right) = x^2 - 5x + \dfrac{25}{4} = \left(x - \dfrac{5}{2}\right)^2 \geqslant 0.$$
Donc $\mathcal{Q}$ est au-dessus de la droite $y = x - \dfrac{1}{4}$, avec égalité si et seulement si $x = \dfrac{5}{2}$. La proposition est vraie : c'est le contact en $B\left(\dfrac{5}{2}\,;\,\dfrac{9}{4}\right)$.

- Proposition 3 : l'équation $x^2 = x - \dfrac{1}{4}$ équivaut à $\left(x - \dfrac{1}{2}\right)^2 = 0$, qui admet une unique solution (racine double). La droite est tangente à $\mathcal{P}$ en un seul point, elle ne la coupe pas en deux points distincts. La proposition est fausse.

- Proposition 4 : les points d'intersection de $\mathcal{P}$ et $\mathcal{Q}$ vérifient
$$x^2 = x^2 - 4x + 6 \iff -4x + 6 = 0 \iff x = \dfrac{3}{2}.$$
Il y a un unique point d'intersection, de coordonnées $\left(\dfrac{3}{2}\,;\,\dfrac{9}{4}\right)$. La proposition est fausse.

- Proposition 5 : les points de contact sont $A\left(\dfrac{1}{2}\,;\,\dfrac{1}{4}\right)$ et $B\left(\dfrac{5}{2}\,;\,\dfrac{9}{4}\right)$. La distance $AB$ vaut
$$AB = \sqrt{\left(\dfrac{5}{2} - \dfrac{1}{2}\right)^2 + \left(\dfrac{9}{4} - \dfrac{1}{4}\right)^2} = \sqrt{2^2 + 2^2} = \sqrt{4 + 4} = \sqrt{8} = 2\sqrt{2}.$$
La proposition est vraie.

Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Positions relatives", "Identités remarquables", "Distance", "Tangente commune"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Autour de l'inégalité x + 1/x ≥ 2",
      statement: r`Soit $f$ la fonction définie sur $\left]0\,;\,+\infty\right[$ par
$$f(x) = x + \dfrac{1}{x}.$$
L'objectif est d'étudier les variations de $f$, d'établir son minimum, puis de généraliser l'inégalité obtenue.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Justifier que $f$ est dérivable sur $\left]0\,;\,+\infty\right[$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-1/x^2", variable: "x" },
          points: 1.25,
          solution: r`La fonction $f$ est la somme de $x \mapsto x$, dérivable sur $\mathbb{R}$, et de $x \mapsto \dfrac{1}{x}$, dérivable sur $\left]0\,;\,+\infty\right[$ (de dérivée $-\dfrac{1}{x^2}$). Donc $f$ est dérivable sur $\left]0\,;\,+\infty\right[$ et, pour tout $x > 0$,
$$f'(x) = 1 - \dfrac{1}{x^2}.$$
On peut réduire au même dénominateur :
$$f'(x) = \dfrac{x^2 - 1}{x^2} = \dfrac{(x - 1)(x + 1)}{x^2}.$$
L'expression demandée est $f'(x) = 1 - \dfrac{1}{x^2}$.`,
          skills: ["Dérivée de l'inverse", "Calcul de dérivée", "Réduction au même dénominateur"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Étudier le signe de $f'(x)$, dresser le tableau de variations de $f$ sur $\left]0\,;\,+\infty\right[$ et donner la valeur de son minimum.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout $x > 0$, le dénominateur $x^2$ est strictement positif, et $x + 1 > 0$. Le signe de $f'(x) = \dfrac{(x - 1)(x + 1)}{x^2}$ est donc celui de $x - 1$ :
- si $0 < x < 1$, alors $f'(x) < 0$ : $f$ est strictement décroissante ;
- si $x = 1$, $f'(1) = 0$ ;
- si $x > 1$, alors $f'(x) > 0$ : $f$ est strictement croissante.

De plus, $f(1) = 1 + \dfrac{1}{1} = 2$. Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & 0 & & 1 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & 2 & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $\left]0\,;\,+\infty\right[$, atteint en $x = 1$, et ce minimum vaut
$$f(1) = 2.$$
On peut aussi le vérifier par le calcul :
$$x + \dfrac{1}{x} - 2 = \dfrac{x^2 - 2x + 1}{x} = \dfrac{(x - 1)^2}{x} \geqslant 0 \qquad \text{pour tout } x > 0.$$`,
          skills: ["Signe de la dérivée", "Variations", "Minimum", "Tableau de variations"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Généralisation. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $a > 0$ et tout réel $x > 0$, $x + \dfrac{a}{x} \geqslant 2\sqrt{a}$.`,
            r`Pour $a > 0$ fixé, l'égalité $x + \dfrac{a}{x} = 2\sqrt{a}$ (avec $x > 0$) est atteinte si et seulement si $x = \sqrt{a}$.`,
            r`Pour tout réel $x > 0$, $x + \dfrac{4}{x} \geqslant 5$.`,
            r`Pour tout réel $x > 0$, $2x + \dfrac{3}{x} \geqslant 2\sqrt{6}$.`,
            r`Il existe un réel $x > 0$ tel que $x + \dfrac{2}{x} < 2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.25,
          solution: r`Soit $a > 0$ et $x > 0$. Calculons la différence avec $2\sqrt{a}$ :
$$x + \dfrac{a}{x} - 2\sqrt{a} = \dfrac{x^2 + a - 2x\sqrt{a}}{x} = \dfrac{\left(x - \sqrt{a}\right)^2}{x}.$$
En effet, $\left(x - \sqrt{a}\right)^2 = x^2 - 2x\sqrt{a} + a$. Comme $x > 0$ et qu'un carré est positif ou nul, cette différence est positive ou nulle. Donc
$$x + \dfrac{a}{x} \geqslant 2\sqrt{a},$$
avec égalité si et seulement si $\left(x - \sqrt{a}\right)^2 = 0$, c'est-à-dire $x = \sqrt{a}$.

Analysons les propositions :
- la première est vraie : c'est l'inégalité que nous venons de démontrer ;
- la deuxième est vraie : l'égalité équivaut à $x = \sqrt{a}$ (qui est bien strictement positif) ;
- la troisième est fausse : avec $a = 4$, on obtient $x + \dfrac{4}{x} \geqslant 2\sqrt{4} = 4$, et le minimum vaut $4$, atteint en $x = 2$ ; en particulier, pour $x = 2$, $x + \dfrac{4}{x} = 4 < 5$ ;
- la quatrième est vraie : pour $x > 0$,
$$2x + \dfrac{3}{x} = 2\left(x + \dfrac{3/2}{x}\right) \geqslant 2 \times 2\sqrt{\dfrac{3}{2}} = 4 \times \dfrac{\sqrt{6}}{2} = 2\sqrt{6},$$
en appliquant l'inégalité précédente avec $a = \dfrac{3}{2} > 0$. (On peut aussi écrire $\left(2x + \dfrac{3}{x}\right)^2 - 24 = \left(2x - \dfrac{3}{x}\right)^2 \geqslant 0$ et conclure, les deux membres étant positifs.) ;
- la cinquième est fausse : avec $a = 2$, on a $x + \dfrac{2}{x} \geqslant 2\sqrt{2} > 2$ pour tout $x > 0$ (car $2\sqrt{2} = \sqrt{8} > \sqrt{4} = 2$).

Les propositions vraies sont donc la première, la deuxième et la quatrième.`,
          skills: ["Inégalité", "Mise au même dénominateur", "Identités remarquables", "Généralisation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : une inégalité à trois variables",
      statement: r`Soient $a$, $b$ et $c$ trois réels strictement positifs. On pose
$$Q(a,b,c) = (a + b + c)\left(\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}\right).$$
On pourra utiliser le résultat de l'exercice 3 : pour tout réel $x > 0$, $x + \dfrac{1}{x} \geqslant 2$, avec égalité si et seulement si $x = 1$.`,
      questions: [
        {
          id: "12",
          label: "12.",
          prompt: r`Montrer que, pour tous réels $a$, $b$, $c$ strictement positifs, $Q(a,b,c) \geqslant 9$. Donner la valeur minimale de $Q(a,b,c)$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 2,
          solution: r`Développons le produit qui définit $Q(a,b,c)$ :
$$Q(a,b,c) = (a + b + c)\left(\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}\right) = 3 + \dfrac{a}{b} + \dfrac{a}{c} + \dfrac{b}{a} + \dfrac{b}{c} + \dfrac{c}{a} + \dfrac{c}{b}.$$
Regroupons les termes par paires opposées :
$$Q(a,b,c) = 3 + \left(\dfrac{a}{b} + \dfrac{b}{a}\right) + \left(\dfrac{a}{c} + \dfrac{c}{a}\right) + \left(\dfrac{b}{c} + \dfrac{c}{b}\right).$$
Comme $a, b, c > 0$, les rapports $\dfrac{a}{b}$, $\dfrac{a}{c}$ et $\dfrac{b}{c}$ sont strictement positifs. Appliquons l'inégalité $x + \dfrac{1}{x} \geqslant 2$ (pour $x > 0$) à chacun d'eux :
$$\dfrac{a}{b} + \dfrac{b}{a} = x_1 + \dfrac{1}{x_1} \geqslant 2 \quad \left(x_1 = \dfrac{a}{b}\right),$$
$$\dfrac{a}{c} + \dfrac{c}{a} = x_2 + \dfrac{1}{x_2} \geqslant 2 \quad \left(x_2 = \dfrac{a}{c}\right),$$
$$\dfrac{b}{c} + \dfrac{c}{b} = x_3 + \dfrac{1}{x_3} \geqslant 2 \quad \left(x_3 = \dfrac{b}{c}\right).$$
En additionnant ces trois inégalités et le terme $3$ :
$$Q(a,b,c) \geqslant 3 + 2 + 2 + 2 = 9.$$
La valeur $9$ est atteinte lorsque $a = b = c$ : par exemple pour $a = b = c = 1$,
$$Q(1,1,1) = (1 + 1 + 1)(1 + 1 + 1) = 3 \times 3 = 9.$$
La valeur minimale de $Q(a,b,c)$ pour $a,b,c > 0$ est donc
$$9.$$
(Plus précisément, $Q(a,b,c) = 9$ si et seulement si $\dfrac{a}{b} = \dfrac{a}{c} = \dfrac{b}{c} = 1$, c'est-à-dire $a = b = c$.)`,
          skills: ["Inégalité", "Développement", "Généralisation", "Cas d'égalité"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`On fixe $a = b = 1$ et on note $x = c > 0$. Exprimer $Q(1,1,x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x+5+2/x", variable: "x" },
          points: 1,
          solution: r`Pour $a = b = 1$ et $c = x > 0$,
$$Q(1,1,x) = (1 + 1 + x)\left(\dfrac{1}{1} + \dfrac{1}{1} + \dfrac{1}{x}\right) = (x + 2)\left(2 + \dfrac{1}{x}\right).$$
Développons :
$$(x + 2)\left(2 + \dfrac{1}{x}\right) = 2x + x \times \dfrac{1}{x} + 4 + 2 \times \dfrac{1}{x} = 2x + 1 + 4 + \dfrac{2}{x} = 2x + 5 + \dfrac{2}{x}.$$
L'expression demandée en fonction de $x$ est donc
$$Q(1,1,x) = 2x + 5 + \dfrac{2}{x}.$$
Vérification : pour $x = 1$, on retrouve $2 + 5 + 2 = 9$ ; pour $x = 2$, $Q(1,1,2) = (1+1+2)\left(1+1+\dfrac{1}{2}\right) = 4 \times 2{,}5 = 10$, et $2 \times 2 + 5 + \dfrac{2}{2} = 4 + 5 + 1 = 10$.`,
          skills: ["Développement", "Expression algébrique", "Fraction"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`Déterminer l'unique réel $x > 0$ tel que $Q(1,1,x) = 9$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 0.75,
          solution: r`D'après la question précédente, $Q(1,1,x) = 2x + 5 + \dfrac{2}{x}$ pour $x > 0$. L'équation $Q(1,1,x) = 9$ s'écrit
$$2x + 5 + \dfrac{2}{x} = 9 \iff 2x + \dfrac{2}{x} = 4 \iff x + \dfrac{1}{x} = 2.$$
Comme $x > 0$, on peut multiplier par $x$ :
$$x^2 + 1 = 2x \iff x^2 - 2x + 1 = 0 \iff (x - 1)^2 = 0 \iff x = 1.$$
L'unique réel strictement positif solution est donc
$$x = 1.$$
Cela est cohérent avec le cas d'égalité de la question 12 : $Q(1,1,x) = 9$ équivaut à $1 = 1 = x$, soit $x = 1$.`,
          skills: ["Équation", "Second degré", "Cas d'égalité"],
        },
      ],
    },
  ],
};

export default exam;
