import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Étude des fonctions n°2.
 * Trois exercices : optimisation d'un bénéfice (6,5 pts) ; étude d'une
 * fonction produit avec racine carrée et TVI (6,75 pts) ; fonction rationnelle
 * paire, symétrie et nombre de solutions (6,75 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-1re-etude-fonctions-2",
  levelId: "premiere",
  chapterId: "1re-etude-fonctions",
  title: "Devoir type LLG / Henry-IV — Étude des fonctions (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : optimisation d'un bénéfice, étude d'une fonction produit avec racine carrée et nombre de solutions, fonction rationnelle paire, symétrie et discussion. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Optimisation",
    "Racine carrée",
    "Fonctions paires",
    "Théorème des valeurs intermédiaires",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Optimisation d'un bénéfice",
      statement: r`Un atelier fabrique $x$ centaines d'objets par jour, où $0 < x \leqslant 10$. Le coût total de production, en milliers d'euros, est donné par
$$C(x) = x^3 - 12x^2 + 60x,$$
et la recette, en milliers d'euros, est donnée par $R(x) = 39x$. Le bénéfice journalier, en milliers d'euros, est la différence entre la recette et le coût :
$$B(x) = R(x) - C(x).$$
On admet que la fonction $B$ est dérivable sur $\left]0\,;\,10\right]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner l'expression développée et réduite de $B(x)$, puis l'expression de $B'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-3*x^2+24*x-21", variable: "x" },
          points: 1.75,
          solution: r`Par définition,
$$B(x) = R(x) - C(x) = 39x - \left(x^3 - 12x^2 + 60x\right) = -x^3 + 12x^2 - 21x.$$
La fonction $B$ est une fonction polynôme de degré $3$, donc dérivable sur $\left]0\,;\,10\right]$. Pour tout réel $x$,
$$B'(x) = -3x^2 + 24x - 21.$$
On peut factoriser cette expression : le discriminant vaut $\Delta = 24^2 - 4 \times (-3) \times (-21) = 576 - 252 = 324 = 18^2$, donc les racines sont
$$x_1 = \dfrac{-24 - 18}{-6} = 7, \qquad x_2 = \dfrac{-24 + 18}{-6} = 1,$$
et
$$B'(x) = -3(x - 1)(x - 7).$$
L'expression demandée est $B'(x) = -3x^2 + 24x - 21$.`,
          skills: ["Bénéfice", "Dérivée d'un polynôme", "Factorisation", "Équation du second degré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $B'(x)$ sur $\left]0\,;\,10\right]$, dresser le tableau de variations de $B$, puis déterminer les variations et extremums de $B$. Quelles propositions sont vraies ?`,
          options: [
            r`$B$ est strictement croissante sur $\left]0\,;\,1\right]$.`,
            r`$B$ est strictement croissante sur $\left[1\,;\,7\right]$.`,
            r`$B(1) = -10$ est un minimum local de $B$.`,
            r`$B(7) = 98$ est le maximum de $B$ sur $\left]0\,;\,10\right]$.`,
            r`Pour tout réel $x \in \left]0\,;\,10\right]$, $B(x) \geqslant 0$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`On a $B'(x) = -3(x - 1)(x - 7)$. Étudions le signe de ce produit :
- si $0 < x < 1$, alors $x - 1 < 0$ et $x - 7 < 0$, donc le produit est positif et $B'(x) < 0$ (multiplication par $-3 < 0$) ;
- si $x = 1$ ou $x = 7$, $B'(x) = 0$ ;
- si $1 < x < 7$, alors $x - 1 > 0$ et $x - 7 < 0$, donc le produit est négatif et $B'(x) > 0$ ;
- si $7 < x \leqslant 10$, alors $x - 1 > 0$ et $x - 7 > 0$, donc le produit est positif et $B'(x) < 0$.

Calculons les valeurs utiles :
$$B(1) = -1 + 12 - 21 = -10, \qquad B(7) = -343 + 12 \times 49 - 147 = -343 + 588 - 147 = 98,$$
$$B(10) = -1000 + 1200 - 210 = -10.$$
Le tableau de variations de $B$ sur $\left]0\,;\,10\right]$ est donc :
$$\begin{array}{c|ccccccc}
x & 0 & & 1 & & 7 & & 10 \\ \hline
B'(x) & & - & 0 & + & 0 & - & \\ \hline
B(x) & 0 & \searrow & -10 & \nearrow & 98 & \searrow & -10
\end{array}$$
(Les valeurs en $0$ et en $10$ sont les limites ou valeurs aux bornes : $B(0) = 0$ et $B(10) = -10$.)

Ainsi, $B$ décroît sur $\left]0\,;\,1\right]$, croît sur $\left[1\,;\,7\right]$ et décroît sur $\left[7\,;\,10\right]$. Le minimum local en $x = 1$ vaut $B(1) = -10$ et le maximum, global sur $\left]0\,;\,10\right]$, vaut $B(7) = 98$.

Analysons les propositions :
- la première est fausse : sur $\left]0\,;\,1\right[$, on a $B'(x) < 0$, donc $B$ est strictement décroissante et non croissante (par exemple $B(0{,}5) = -0{,}125 + 3 - 10{,}5 = -7{,}625 < 0 = B(0)$) ;
- la deuxième est vraie : $B'(x) > 0$ sur $\left]1\,;\,7\right[$, donc $B$ est strictement croissante sur $\left[1\,;\,7\right]$ ;
- la troisième est vraie : $B$ décroît avant $1$ et croît après $1$, donc $B(1) = -10$ est un minimum local ;
- la quatrième est vraie : $B$ croît sur $\left[1\,;\,7\right]$ puis décroît sur $\left[7\,;\,10\right]$, et $B(7) = 98$ surpasse $B(0) = 0$ (limite) et $B(10) = -10$, donc $98$ est le maximum de $B$ sur $\left]0\,;\,10\right]$ ;
- la cinquième est fausse : $B(10) = -10 < 0$ (et $B(1) = -10 < 0$), le bénéfice est négatif pour certaines productions.

Les propositions vraies sont donc la deuxième, la troisième et la quatrième.`,
          skills: ["Signe de la dérivée", "Variations", "Extremums", "Tableau de variations"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Donner la valeur du bénéfice maximal journalier, en milliers d'euros.`,
          answer: { type: "numeric", value: 98, tolerance: 0 },
          points: 1.5,
          solution: r`D'après le tableau de variations, le bénéfice $B$ atteint son maximum en $x = 7$, c'est-à-dire pour une production de $7$ centaines d'objets, et
$$B(7) = -7^3 + 12 \times 7^2 - 21 \times 7 = -343 + 588 - 147 = 98.$$
Comparons avec les valeurs aux bornes : $B(0) = 0$ (limite) et $B(10) = -10$. Sur $\left]0\,;\,1\right]$, $B \leqslant 0$ ; sur $\left[1\,;\,7\right]$, $B$ croît de $-10$ à $98$ ; sur $\left[7\,;\,10\right]$, $B$ décroît de $98$ à $-10$. Le maximum de $B$ sur $\left]0\,;\,10\right]$ est donc bien $98$, atteint uniquement en $x = 7$.

Le bénéfice maximal journalier vaut donc
$$98 \ \text{milliers d'euros},$$
soit $98\,000$ euros.`,
          skills: ["Optimisation", "Lecture d'un tableau de variations", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien de valeurs de $x$ dans $\left]0\,;\,10\right]$ annulent le bénéfice $B(x)$ ?`,
          options: [
            r`Aucune`,
            r`Une seule`,
            r`Exactement deux`,
            r`Exactement trois`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Résolvons $B(x) = 0$ sur $\left]0\,;\,10\right]$ :
$$-x^3 + 12x^2 - 21x = 0 \iff -x\left(x^2 - 12x + 21\right) = 0.$$
Comme $x > 0$, cette équation équivaut à
$$x^2 - 12x + 21 = 0.$$
Le discriminant vaut $\Delta = (-12)^2 - 4 \times 1 \times 21 = 144 - 84 = 60 > 0$, donc l'équation admet deux racines réelles :
$$x_1 = \dfrac{12 - \sqrt{60}}{2} = 6 - \sqrt{15}, \qquad x_2 = \dfrac{12 + \sqrt{60}}{2} = 6 + \sqrt{15}.$$
Or $3{,}87 < \sqrt{15} < 3{,}88$, donc
$$2{,}12 < 6 - \sqrt{15} < 2{,}13 \qquad \text{et} \qquad 9{,}87 < 6 + \sqrt{15} < 9{,}88.$$
Ces deux nombres appartiennent bien à $\left]0\,;\,10\right]$. Le bénéfice s'annule donc pour exactement deux valeurs de $x$ : $x = 6 - \sqrt{15}$ et $x = 6 + \sqrt{15}$. On vérifie la cohérence avec le tableau de variations : $B$ est négatif pour $x \in \left]0\,;\,6 - \sqrt{15}\right[$, positif sur $\left]6 - \sqrt{15}\,;\,6 + \sqrt{15}\right[$ (car $B(7) = 98 > 0$) et négatif sur $\left]6 + \sqrt{15}\,;\,10\right]$.

La bonne réponse est la troisième proposition : exactement deux.`,
          skills: ["Équation du troisième degré", "Second degré", "Racines carrées", "TVI"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude d'une fonction avec racine carrée",
      statement: r`Soit $f$ la fonction définie sur $\left]-\infty\,;\,1\right]$ par
$$f(x) = x\sqrt{1 - x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que la fonction $x \mapsto \sqrt{u(x)}$ est dérivable en tout réel $x$ tel que $u(x) > 0$ (si $u$ est dérivable), de dérivée $\dfrac{u'(x)}{2\sqrt{u(x)}}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que l'ensemble de définition de $f$ est $\left]-\infty\,;\,1\right]$. Quel est cet ensemble de définition ?`,
          options: [
            r`$\left]-\infty\,;\,1\right]$`,
            r`$\left[0\,;\,1\right]$`,
            r`$\left]-\infty\,;\,1\right[$`,
            r`$\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`La fonction $f$ est définie lorsque la quantité sous la racine carrée est positive ou nulle :
$$1 - x \geqslant 0 \iff x \leqslant 1.$$
Le facteur $x$ ne pose aucune condition. L'ensemble de définition de $f$ est donc
$$D_f = \left]-\infty\,;\,1\right].$$
En particulier, $1$ appartient à l'ensemble de définition ($f(1) = 1\sqrt{0} = 0$), ce qui exclut $\left]-\infty\,;\,1\right[$, et les réels négatifs comme $x = -1$ donnent $f(-1) = -\sqrt{2}$, donc $0$ et $-1$ sont bien dans l'ensemble de définition : ni $\left[0\,;\,1\right]$ ni $\mathbb{R}$ ne conviennent (par exemple $f(2)$ n'existe pas car $1 - 2 = -1 < 0$).

La bonne réponse est la première proposition : $D_f = \left]-\infty\,;\,1\right]$.`,
          skills: ["Ensemble de définition", "Racine carrée", "Inéquation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Justifier que $f$ est dérivable sur $\left]-\infty\,;\,1\right[$ et donner l'expression de $f'(x)$ en fonction de $x$ pour $x < 1$.`,
          answer: { type: "expression", expected: "(2-3*x)/(2*sqrt(1-x))", variable: "x" },
          points: 1.75,
          solution: r`Écrivons $f = uv$ avec $u(x) = x$ et $v(x) = \sqrt{1 - x}$. Sur $\left]-\infty\,;\,1\right[$, on a $1 - x > 0$. La fonction $x \mapsto 1 - x$ est dérivable (de dérivée $-1$) et la fonction racine carrée est dérivable sur $\left]0\,;\,+\infty\right[$ ; par composition, $v$ est dérivable sur $\left]-\infty\,;\,1\right[$, avec
$$v'(x) = \dfrac{-1}{2\sqrt{1 - x}}.$$
La fonction $u$ est dérivable, donc par produit $f$ est dérivable sur $\left]-\infty\,;\,1\right[$ et, pour tout $x < 1$,
$$f'(x) = u'(x)v(x) + u(x)v'(x) = 1 \times \sqrt{1 - x} + x \times \dfrac{-1}{2\sqrt{1 - x}}.$$
Réduisons au même dénominateur $2\sqrt{1 - x}$ :
$$f'(x) = \dfrac{2(1 - x)}{2\sqrt{1 - x}} - \dfrac{x}{2\sqrt{1 - x}} = \dfrac{2 - 2x - x}{2\sqrt{1 - x}} = \dfrac{2 - 3x}{2\sqrt{1 - x}}.$$
L'expression demandée est
$$f'(x) = \dfrac{2 - 3x}{2\sqrt{1 - x}}.$$`,
          skills: ["Dérivée d'un produit", "Racine carrée", "Composition", "Réduction au même dénominateur"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Étudier le signe de $f'(x)$ sur $\left]-\infty\,;\,1\right[$, dresser le tableau de variations de $f$ et déterminer le maximum de $f$ sur $\left]-\infty\,;\,1\right]$. Quelles propositions sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $\left]-\infty\,;\,\dfrac{2}{3}\right]$.`,
            r`$f$ est strictement décroissante sur $\left[\dfrac{2}{3}\,;\,1\right]$.`,
            r`$f$ admet un maximum égal à $\dfrac{2\sqrt{3}}{9}$ en $x = \dfrac{2}{3}$.`,
            r`$f(1) = 0$ est le minimum de $f$ sur $\left]-\infty\,;\,1\right]$.`,
            r`$f$ est minorée sur $\left]-\infty\,;\,1\right]$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`Pour $x < 1$, le dénominateur $2\sqrt{1 - x}$ est strictement positif. Le signe de $f'(x)$ est donc celui de $2 - 3x$ :
- si $x < \dfrac{2}{3}$, alors $2 - 3x > 0$, donc $f'(x) > 0$ ;
- si $x = \dfrac{2}{3}$, $f'(x) = 0$ ;
- si $\dfrac{2}{3} < x < 1$, alors $2 - 3x < 0$, donc $f'(x) < 0$.

Calculons les valeurs remarquables :
$$f\left(\dfrac{2}{3}\right) = \dfrac{2}{3}\sqrt{1 - \dfrac{2}{3}} = \dfrac{2}{3}\sqrt{\dfrac{1}{3}} = \dfrac{2}{3\sqrt{3}} = \dfrac{2\sqrt{3}}{9}, \qquad f(1) = 1 \times \sqrt{0} = 0.$$
De plus, quand $x$ tend vers $-\infty$, $1 - x$ tend vers $+\infty$ donc $\sqrt{1 - x}$ tend vers $+\infty$, et $x$ tend vers $-\infty$ : par produit, $f(x)$ tend vers $-\infty$. Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\infty & & \dfrac{2}{3} & & 1 \\ \hline
f'(x) & & + & 0 & - & \\ \hline
f(x) & -\infty & \nearrow & \dfrac{2\sqrt{3}}{9} & \searrow & 0
\end{array}$$
La fonction $f$ est donc croissante sur $\left]-\infty\,;\,\dfrac{2}{3}\right]$ puis décroissante sur $\left[\dfrac{2}{3}\,;\,1\right]$ : elle admet un maximum en $x = \dfrac{2}{3}$, égal à $\dfrac{2\sqrt{3}}{9} \approx 0{,}385$.

Analysons les propositions :
- les deux premières sont vraies, d'après le tableau de variations ;
- la troisième est vraie : le maximum vaut $f\left(\dfrac{2}{3}\right) = \dfrac{2\sqrt{3}}{9}$ (on vérifie que $\dfrac{2}{3\sqrt{3}} = \dfrac{2\sqrt{3}}{3 \times 3} = \dfrac{2\sqrt{3}}{9}$ en multipliant numérateur et dénominateur par $\sqrt{3}$) ;
- la quatrième est fausse : $f$ n'est pas minorée, puisque $f(x)$ tend vers $-\infty$ quand $x$ tend vers $-\infty$ ; $f(1) = 0$ est seulement le minimum de $f$ sur $\left[\dfrac{2}{3}\,;\,1\right]$ (ou un minimum local sur le domaine) ;
- la cinquième est fausse, pour la même raison : $f$ n'est pas minorée sur $\left]-\infty\,;\,1\right]$ (par exemple $f(-3) = -3\sqrt{4} = -6$, $f(-8) = -8 \times 3 = -24$, etc.).

Les propositions vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Signe de la dérivée", "Variations", "Maximum", "Limites aux bornes"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le nombre de solutions de l'équation $f(x) = \dfrac{1}{4}$ dans $\left]-\infty\,;\,1\right]$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Comparons $\dfrac{1}{4}$ au maximum de $f$. On a $\dfrac{2\sqrt{3}}{9} = \sqrt{\dfrac{12}{81}} = \sqrt{\dfrac{4}{27}}$ et $\dfrac{1}{4} = \sqrt{\dfrac{1}{16}}$. Comme $\dfrac{4}{27} > \dfrac{1}{16}$ (en effet $4 \times 16 = 64 > 27$), on a
$$\dfrac{2\sqrt{3}}{9} > \dfrac{1}{4} > 0.$$
Étudions l'équation sur chacun des intervalles de monotonie :
- sur $\left]-\infty\,;\,\dfrac{2}{3}\right]$ : $f$ est strictement croissante et continue, avec $\lim_{x \to -\infty} f(x) = -\infty$ et $f\left(\dfrac{2}{3}\right) = \dfrac{2\sqrt{3}}{9} > \dfrac{1}{4}$. Comme $\dfrac{1}{4}$ est compris entre ces deux valeurs, l'équation $f(x) = \dfrac{1}{4}$ admet une unique solution dans $\left]-\infty\,;\,\dfrac{2}{3}\right[$ (théorème des valeurs intermédiaires pour une fonction strictement monotone) ;
- sur $\left[\dfrac{2}{3}\,;\,1\right]$ : $f$ est strictement décroissante et continue, avec $f\left(\dfrac{2}{3}\right) = \dfrac{2\sqrt{3}}{9} > \dfrac{1}{4}$ et $f(1) = 0 < \dfrac{1}{4}$. L'équation admet donc une unique solution dans $\left]\dfrac{2}{3}\,;\,1\right[$.

Ces deux solutions sont distinctes et situées dans des intervalles disjoints. L'équation $f(x) = \dfrac{1}{4}$ admet donc exactement
$$2$$
solutions dans $\left]-\infty\,;\,1\right]$.`,
          skills: ["TVI", "Stricte monotonie", "Nombre de solutions", "Comparaison de nombres"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fonction paire, symétrie et nombre de solutions",
      statement: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par
$$g(x) = \dfrac{x^2}{x^2 + 1}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé du plan. On rappelle qu'une fonction $g$ définie sur $\mathbb{R}$ est paire si, pour tout réel $x$, $g(-x) = g(x)$ ; sa courbe est alors symétrique par rapport à l'axe des ordonnées.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Étudier la parité de $g$ et en déduire une propriété de symétrie de $\mathcal{C}_g$. Quelles propositions sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $g(-x) = g(x)$.`,
            r`L'origine du repère est un centre de symétrie de $\mathcal{C}_g$.`,
            r`$g(-3) = g(3)$.`,
            r`$g$ est impaire.`,
            r`$g$ est paire.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.75,
          solution: r`L'ensemble de définition $\mathbb{R}$ est symétrique par rapport à $0$. Pour tout réel $x$,
$$g(-x) = \dfrac{(-x)^2}{(-x)^2 + 1} = \dfrac{x^2}{x^2 + 1} = g(x),$$
car $(-x)^2 = x^2$. La fonction $g$ est donc paire. Graphiquement, $\mathcal{C}_g$ est symétrique par rapport à l'axe des ordonnées : il suffit d'étudier $g$ sur $\left[0\,;\,+\infty\right[$ puis d'obtenir la partie $x \leqslant 0$ par symétrie.

Analysons les propositions :
- la première est vraie : c'est le calcul ci-dessus ;
- la deuxième est fausse : une symétrie par rapport à l'origine correspondrait à une fonction impaire ($g(-x) = -g(x)$), ce qui n'est pas le cas ;
- la troisième est vraie : $g(-3) = \dfrac{(-3)^2}{(-3)^2 + 1} = \dfrac{9}{10}$ et $g(3) = \dfrac{9}{10}$ ;
- la quatrième est fausse : $g$ est paire et non impaire ; par exemple $g(1) = \dfrac{1}{2}$ et $g(-1) = \dfrac{1}{2} \neq -g(1)$ ;
- la cinquième est vraie, d'après le calcul de $g(-x)$.

Les propositions vraies sont donc la première, la troisième et la cinquième.`,
          skills: ["Fonctions paires", "Symétrie axiale", "Parité"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Justifier que $g$ est dérivable sur $\mathbb{R}$ et donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x/(x^2+1)^2", variable: "x" },
          points: 1.75,
          solution: r`Écrivons $g = \dfrac{u}{v}$ avec $u(x) = x^2$ et $v(x) = x^2 + 1$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, avec $u'(x) = 2x$ et $v'(x) = 2x$. Pour tout réel $x$, $v(x) = x^2 + 1 \geqslant 1 > 0$, donc $v$ ne s'annule jamais : $g$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$g'(x) = \dfrac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \dfrac{2x(x^2 + 1) - x^2 \times 2x}{(x^2 + 1)^2} = \dfrac{2x^3 + 2x - 2x^3}{(x^2 + 1)^2} = \dfrac{2x}{(x^2 + 1)^2}.$$
L'expression demandée est
$$g'(x) = \dfrac{2x}{(x^2 + 1)^2}.$$`,
          skills: ["Dérivée d'un quotient", "Calcul de dérivée", "Polynôme"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Étudier les variations de $g$ sur $\left[0\,;\,+\infty\right[$ puis, en utilisant la parité, sur $\mathbb{R}$. Déterminer les extremums de $g$ et ses bornes. Quelles propositions sont vraies ?`,
          options: [
            r`$g$ est strictement croissante sur $\left[0\,;\,+\infty\right[$.`,
            r`$g$ est strictement décroissante sur $\mathbb{R}$.`,
            r`$g(0) = 0$ est le minimum global de $g$ sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $g(x) < 1$.`,
            r`L'équation $g(x) = 1$ admet exactement deux solutions.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`Pour tout réel $x$, le dénominateur $(x^2 + 1)^2$ est strictement positif. Le signe de $g'(x)$ est donc celui de $2x$ :
- sur $\left[0\,;\,+\infty\right[$, $g'(x) \geqslant 0$ (strictement positif pour $x > 0$), donc $g$ est strictement croissante sur $\left[0\,;\,+\infty\right[$ ;
- sur $\left]-\infty\,;\,0\right]$, $g'(x) \leqslant 0$ (strictement négatif pour $x < 0$), donc $g$ est strictement décroissante sur $\left]-\infty\,;\,0\right]$ (ce que l'on retrouve aussi par parité).

On a $g(0) = 0$ et, pour $x \neq 0$,
$$g(x) = \dfrac{x^2}{x^2 + 1} = 1 - \dfrac{1}{x^2 + 1} < 1.$$
De plus, $g(x) = \dfrac{1}{1 + \frac{1}{x^2}}$ tend vers $1$ quand $x$ tend vers $+\infty$ ou $-\infty$. On a aussi, pour tout réel $x$, $x^2 \geqslant 0$ et $x^2 + 1 > 0$, donc $g(x) \geqslant 0$, avec égalité si et seulement si $x = 0$. Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\infty & & 0 & & +\infty \\ \hline
g'(x) & & - & 0 & + & \\ \hline
g(x) & 1 & \searrow & 0 & \nearrow & 1
\end{array}$$
Les flèches indiquent des limites en $\pm\infty$ : la valeur $1$ n'est jamais atteinte.

Analysons les propositions :
- la première est vraie : $g' > 0$ sur $\left]0\,;\,+\infty\right[$ ;
- la deuxième est fausse : $g$ décroît sur $\left]-\infty\,;\,0\right]$ puis croît sur $\left[0\,;\,+\infty\right[$ ;
- la troisième est vraie : $g(x) \geqslant 0$ pour tout réel $x$, avec égalité en $x = 0$ ;
- la quatrième est vraie : $g(x) = \dfrac{x^2}{x^2+1} < \dfrac{x^2 + 1}{x^2 + 1} = 1$ pour tout réel $x$ (ou $g(x) = 1 - \frac{1}{x^2+1} < 1$) ;
- la cinquième est fausse : $g(x) = 1 \iff x^2 = x^2 + 1 \iff 0 = 1$, équation impossible ; l'équation $g(x) = 1$ n'admet aucune solution.

Les propositions vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Variations", "Parité", "Extremums", "Limites", "Tableau de variations"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Déterminer le nombre de solutions de l'équation $g(x) = \dfrac{1}{2}$ dans $\mathbb{R}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Résolvons directement l'équation pour $x$ réel :
$$\dfrac{x^2}{x^2 + 1} = \dfrac{1}{2} \iff 2x^2 = x^2 + 1 \iff x^2 = 1 \iff x = 1 \ \text{ou}\ x = -1.$$
L'équation admet donc exactement deux solutions : $-1$ et $1$. On peut aussi le retrouver par l'étude des variations : sur $\left[0\,;\,+\infty\right[$, $g$ est strictement croissante et continue, avec $g(0) = 0 < \dfrac{1}{2}$ et $\lim_{x \to +\infty} g(x) = 1 > \dfrac{1}{2}$ ; comme $\dfrac{1}{2} \in \left[0\,;\,1\right[$, l'équation $g(x) = \dfrac{1}{2}$ admet une unique solution dans $\left[0\,;\,+\infty\right[$ ; par parité, il y en a une seconde dans $\left]-\infty\,;\,0\right]$, à savoir l'opposée de la première. Le nombre de solutions demandé est
$$2.$$`,
          skills: ["Équation", "Parité", "Fonction rationnelle", "Variations"],
        },
      ],
    },
  ],
};

export default exam;
