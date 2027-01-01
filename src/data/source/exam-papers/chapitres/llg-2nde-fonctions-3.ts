import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions n°3.
 * Quatre exercices : lecture d'un tableau de variations et résolution
 * d'équations (5 pts) ; transformations de courbes de référence (5 pts) ;
 * variations d'une fonction composée avec racine carrée (5 pts) ; problème
 * d'optimisation d'une aire (5 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-fonctions-3",
  levelId: "seconde",
  chapterId: "2nde-fonctions",
  title: "Devoir type LLG / Henry-IV — Fonctions (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : lecture d'un tableau de variations, translations et symétries de courbes de référence, sens de variation d'une fonction avec racine carrée, optimisation de l'aire d'un rectangle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Tableau de variations",
    "Transformations de courbes",
    "Racine carrée",
    "Optimisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Lecture d'un tableau de variations",
      statement: r`Soit $f$ une fonction définie sur l'intervalle $[-4\,;\,5]$. Son tableau de variations complet est le suivant :

- sur $[-4\,;\,-1]$, $f$ est strictement croissante, de $f(-4) = -2$ jusqu'à $f(-1) = 2$ ;
- sur $[-1\,;\,2]$, $f$ est strictement décroissante, de $f(-1) = 2$ jusqu'à $f(2) = -3$ ;
- sur $[2\,;\,5]$, $f$ est strictement croissante, de $f(2) = -3$ jusqu'à $f(5) = 1$.

On admet que ce tableau décrit complètement les variations de $f$ sur $[-4\,;\,5]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la valeur du maximum de $f$ sur $[-4\,;\,5]$ ?`,
          options: [
            r`$2$`,
            r`$1$`,
            r`$-3$`,
            r`$5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Parcourons le tableau de variations de $f$ :

- sur $[-4\,;\,-1]$, $f$ croît de $-2$ à $2$ ;
- sur $[-1\,;\,2]$, $f$ décroît de $2$ à $-3$ ;
- sur $[2\,;\,5]$, $f$ croît de $-3$ à $1$.

La plus grande valeur prise par $f$ sur $[-4\,;\,5]$ est donc $2$, atteinte en $x = -1$. En effet, les autres valeurs remarquables sont $-2$, $-3$ et $1$, toutes inférieures ou égales à $2$.

Le maximum de $f$ vaut donc $2$ : la bonne réponse est la première proposition.`,
          skills: ["Tableau de variations", "Maximum", "Lecture graphique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq affirmations suivantes, cocher celles qui sont vraies.`,
          options: [
            r`L'équation $f(x) = 0$ admet exactement trois solutions dans $[-4\,;\,5]$.`,
            r`Le réel $2$ admet deux antécédents distincts dans $[-4\,;\,5]$.`,
            r`Pour tout $x \in [-4\,;\,-1]$, on a $-2 \leqslant f(x) \leqslant 2$.`,
            r`La fonction $f$ est décroissante sur $[-4\,;\,2]$.`,
            r`Tout réel de $[-3\,;\,2]$ admet au moins un antécédent par $f$ dans $[-4\,;\,5]$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Étudions chaque affirmation à l'aide du tableau de variations.

- Affirmation 1 (vraie) : $0$ est compris entre $f(-4) = -2$ et $f(-1) = 2$, donc sur $[-4\,;\,-1]$, où $f$ est strictement croissante, l'équation $f(x) = 0$ admet exactement une solution. De même, $0$ est compris entre $f(2) = -3$ et $f(-1) = 2$, donc sur $[-1\,;\,2]$ il y a exactement une solution, et sur $[2\,;\,5]$, $f$ croît de $-3$ à $1$, donc il y a encore exactement une solution. Au total, l'équation $f(x) = 0$ admet exactement trois solutions dans $[-4\,;\,5]$.

- Affirmation 2 (fausse) : la valeur $2$ est le maximum de $f$, atteint en $x = -1$ uniquement. En effet, sur $[-4\,;\,-1[$, on a $f(x) < 2$ (croissance stricte vers $2$), sur $]-1\,;\,2]$, on a $f(x) < 2$ (décroissance stricte à partir de $2$), et sur $[2\,;\,5]$, on a $f(x) \leqslant 1 < 2$. Le réel $2$ admet donc un seul antécédent, $-1$.

- Affirmation 3 (vraie) : sur $[-4\,;\,-1]$, $f$ est croissante, donc pour $x \in [-4\,;\,-1]$, $-2 = f(-4) \leqslant f(x) \leqslant f(-1) = 2$.

- Affirmation 4 (fausse) : sur $[-4\,;\,-1]$, $f$ est croissante, donc elle n'est pas décroissante sur tout $[-4\,;\,2]$.

- Affirmation 5 (vraie) : sur le seul intervalle $[-1\,;\,2]$, $f$ est strictement décroissante de $2$ à $-3$. Tout réel $y$ de $[-3\,;\,2]$ est donc compris entre $f(2) = -3$ et $f(-1) = 2$, et admet un antécédent dans $[-1\,;\,2]$ par le tableau de variations (la courbe passe par toutes les ordonnées entre $-3$ et $2$).

Les affirmations vraies sont donc les affirmations 1, 3 et 5.`,
          skills: ["Tableau de variations", "Antécédent", "Équation", "Lecture"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien l'équation $f(x) = 1$ admet-elle de solutions dans $[-4\,;\,5]$ ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Comptons les solutions sur chacun des trois intervalles du tableau de variations.

- Sur $[-4\,;\,-1]$ : $f$ croît strictement de $-2$ à $2$. Comme $1$ est compris entre $-2$ et $2$, l'équation $f(x) = 1$ admet exactement une solution sur cet intervalle.
- Sur $[-1\,;\,2]$ : $f$ décroît strictement de $2$ à $-3$. Comme $1$ est compris entre $-3$ et $2$, l'équation admet exactement une solution sur cet intervalle.
- Sur $[2\,;\,5]$ : $f$ croît strictement de $-3$ à $1$. La valeur $1$ est atteinte à l'extrémité droite, en $x = 5$ : l'équation admet exactement une solution sur cet intervalle.

Ces trois solutions sont distinctes, car situées dans des intervalles qui ne se rencontrent qu'aux bornes, où $f$ ne vaut ni $1$ en $-1$ ni $1$ en $2$ (on a $f(-1) = 2$ et $f(2) = -3$).

Au total, l'équation $f(x) = 1$ admet donc $3$ solutions dans $[-4\,;\,5]$.`,
          skills: ["Tableau de variations", "Équation", "Nombre de solutions"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Transformations de courbes de référence",
      statement: r`On considère les fonctions de référence $c(x) = x^2$ (définie sur $\mathbb{R}$) et $r(x) = \sqrt{x}$ (définie sur $[0\,;\,+\infty[$), ainsi que leurs courbes représentatives dans un repère orthonormé.

On rappelle les transformations suivantes : pour une fonction $u$ et un réel $k > 0$,
- la courbe de $x \mapsto u(x) + k$ est l'image de celle de $u$ par la translation de vecteur $(0\,;\,k)$ ;
- la courbe de $x \mapsto u(x - a)$ est l'image de celle de $u$ par la translation de vecteur $(a\,;\,0)$ ;
- la courbe de $x \mapsto -u(x)$ est la symétrique de celle de $u$ par rapport à l'axe des abscisses.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`La courbe de la fonction $u$ définie par $u(x) = (x - 3)^2 + 2$ est l'image de la parabole d'équation $y = x^2$ par la translation de vecteur :`,
          options: [
            r`$(3\,;\,2)$`,
            r`$(-3\,;\,2)$`,
            r`$(3\,;\,-2)$`,
            r`$(-3\,;\,-2)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Partons de $c(x) = x^2$ et procédons en deux étapes.

1. La fonction $x \mapsto (x - 3)^2$ est de la forme $x \mapsto c(x - 3)$. Sa courbe est donc l'image de la parabole $y = x^2$ par la translation de vecteur $(3\,;\,0)$ : on décale la parabole de $3$ unités vers la droite.
2. La fonction $u(x) = (x - 3)^2 + 2$ s'obtient en ajoutant $2$ à $(x-3)^2$. Sa courbe est donc l'image de la précédente par la translation de vecteur $(0\,;\,2)$ : on monte de $2$ unités.

La translation composée est la translation de vecteur $(3\,;\,0) + (0\,;\,2) = (3\,;\,2)$. Le sommet de la parabole, initialement en $(0\,;\,0)$, se retrouve en $(3\,;\,2)$, ce qui confirme le résultat. La bonne réponse est la première proposition.`,
          skills: ["Transformations de courbes", "Translation", "Fonction carré"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Soit $v$ la fonction définie sur $[-4\,;\,+\infty[$ par $v(x) = \sqrt{x + 4}$. Calculer $v(0) + v(5)$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.75,
          solution: r`La fonction $v(x) = \sqrt{x + 4}$ est définie lorsque $x + 4 \geqslant 0$, c'est-à-dire $x \geqslant -4$ : son ensemble de définition est bien $[-4\,;\,+\infty[$. Sa courbe est l'image de la demi-parabole $y = \sqrt{x}$ par la translation de vecteur $(-4\,;\,0)$.

Calculons les deux valeurs demandées :
$$v(0) = \sqrt{0 + 4} = \sqrt{4} = 2,$$
$$v(5) = \sqrt{5 + 4} = \sqrt{9} = 3.$$
On en déduit :
$$v(0) + v(5) = 2 + 3 = 5.$$
Le résultat est donc $5$.`,
          skills: ["Racine carrée", "Translation", "Calcul de valeurs"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Soit $w$ la fonction définie sur $\mathbb{R}$ par $w(x) = -x^2 + 1$. Cocher les trois propositions vraies.`,
          options: [
            r`La fonction $w$ est paire.`,
            r`La courbe de $w$ s'obtient à partir de la parabole $y = x^2$ par symétrie par rapport à l'axe des abscisses, puis translation de vecteur $(0\,;\,1)$.`,
            r`La fonction $w$ admet un maximum égal à $1$, atteint en $x = 0$.`,
            r`Pour tout réel $x$, on a $w(x) \leqslant 0$.`,
            r`L'équation $w(x) = 0$ admet une seule solution réelle.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Étudions la fonction $w(x) = -x^2 + 1$.

- Proposition 1 (vraie) : pour tout réel $x$,
$$w(-x) = -(-x)^2 + 1 = -x^2 + 1 = w(x).$$
La fonction $w$ est donc paire ; sa courbe est symétrique par rapport à l'axe des ordonnées.

- Proposition 2 (vraie) : la fonction $x \mapsto -x^2$ a pour courbe la symétrique de la parabole $y = x^2$ par rapport à l'axe des abscisses (parabole tournée vers le bas). Ajouter $1$ revient à translater cette courbe de vecteur $(0\,;\,1)$. L'ordre des transformations est bien celui décrit.

- Proposition 3 (vraie) : pour tout réel $x$, $x^2 \geqslant 0$, donc $-x^2 \leqslant 0$, puis $w(x) = -x^2 + 1 \leqslant 1$. De plus, $w(0) = 1$. Le maximum de $w$ sur $\mathbb{R}$ est donc $1$, atteint en $x = 0$.

- Proposition 4 (fausse) : par exemple $w(0) = 1 > 0$. En fait, $w(x) \leqslant 0$ équivaut à $x^2 \geqslant 1$, c'est-à-dire $x \leqslant -1$ ou $x \geqslant 1$.

- Proposition 5 (fausse) : $w(x) = 0 \iff -x^2 + 1 = 0 \iff x^2 = 1 \iff x = 1$ ou $x = -1$. L'équation admet deux solutions réelles distinctes.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Parité", "Transformations de courbes", "Maximum", "Équation"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Variations d'une fonction avec racine carrée",
      statement: r`Soit $f$ la fonction définie sur $]-\infty\,;\,3]$ par
$$f(x) = \sqrt{3 - x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$ et que, pour tous réels $u$ et $v$ de $[0\,;\,+\infty[$, on a $u < v \iff \sqrt{u} < \sqrt{v}$.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $]-\infty\,;\,3]$ l'équation $f(x) = 4$.`,
          answer: { type: "numeric", value: -13, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation $f(x) = 4$ s'écrit :
$$\sqrt{3 - x} = 4.$$
Les deux membres sont positifs. En élevant au carré, on obtient une équation équivalente :
$$3 - x = 4^2 = 16, \qquad\text{donc}\qquad x = 3 - 16 = -13.$$
Vérifions que $-13$ appartient à l'ensemble de définition $]-\infty\,;\,3]$ : c'est bien le cas, et
$$f(-13) = \sqrt{3 - (-13)} = \sqrt{16} = 4.$$
L'unique solution de l'équation est donc $x = -13$.`,
          skills: ["Équation", "Racine carrée", "Ensemble de définition"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Laquelle des justifications suivantes prouve correctement que $f$ est strictement décroissante sur $]-\infty\,;\,3]$ ?`,
          options: [
            r`Si $a < b \leqslant 3$, alors $3 - b < 3 - a$, et comme la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$ (avec $3-a > 0$ et $3-b \geqslant 0$), on a $\sqrt{3 - b} < \sqrt{3 - a}$, donc $f(b) < f(a)$.`,
            r`Si $a < b \leqslant 3$, alors $3 - b < 3 - a$, et comme la fonction racine carrée est décroissante sur $[0\,;\,+\infty[$, on a $f(b) > f(a)$.`,
            r`Si $a < b \leqslant 3$, alors $f(b) - f(a) > 0$, donc $f$ est décroissante.`,
            r`La fonction $f$ est décroissante car son ensemble de définition est $]-\infty\,;\,3]$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Soient $a$ et $b$ deux réels tels que $a < b \leqslant 3$. Alors $-b < -a$, donc en ajoutant $3$ :
$$3 - b < 3 - a.$$
De plus, $a < 3$ (car $a < b \leqslant 3$) donc $3 - a > 0$, et $b \leqslant 3$ donc $3 - b \geqslant 0$. Les deux nombres $3 - a$ et $3 - b$ appartiennent donc à $[0\,;\,+\infty[$ et sont rangés dans l'ordre $3 - b < 3 - a$. La fonction racine carrée étant strictement croissante sur $[0\,;\,+\infty[$ (pour $0 \leqslant u < v$, on a $\sqrt{u} < \sqrt{v}$), on obtient :
$$\sqrt{3 - b} < \sqrt{3 - a}, \qquad\text{c'est-à-dire}\qquad f(b) < f(a).$$
Ainsi, pour $a < b$, on a $f(b) < f(a)$ : la fonction $f$ est strictement décroissante sur $]-\infty\,;\,3]$. La première justification est donc correcte.

Les autres sont fausses : la deuxième attribue à la racine carrée une décroissance qu'elle n'a pas ; la troisième aboutit à $f(b) - f(a) > 0$, ce qui caractérise une fonction croissante et non décroissante ; la quatrième est un raisonnement sans rapport avec le sens de variation (l'ensemble de définition ne détermine pas la monotonie).`,
          skills: ["Sens de variation", "Composition", "Racine carrée", "Démonstration"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Résoudre dans $]-\infty\,;\,3]$ l'inéquation $f(x) \geqslant 2$, puis donner le plus grand entier relatif solution.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.75,
          solution: r`L'inéquation $f(x) \geqslant 2$ s'écrit :
$$\sqrt{3 - x} \geqslant 2.$$
Les deux membres sont positifs sur $]-\infty\,;\,3]$ (le membre de gauche est bien défini). La fonction $t \mapsto t^2$ étant strictement croissante sur $[0\,;\,+\infty[$, l'inéquation équivaut à :
$$3 - x \geqslant 2^2 = 4,$$
c'est-à-dire :
$$3 - x \geqslant 4 \iff -x \geqslant 1 \iff x \leqslant -1.$$
L'ensemble des solutions dans $]-\infty\,;\,3]$ est donc $]-\infty\,;\,-1]$.

On peut vérifier par les variations : $f$ est strictement décroissante sur $]-\infty\,;\,3]$, et $f(x) \geqslant 2 \iff f(x) \geqslant f(-1)$ (car $f(-1) = \sqrt{4} = 2$) $\iff x \leqslant -1$.

Le plus grand entier relatif solution de l'inéquation est donc $-1$.`,
          skills: ["Inéquation", "Racine carrée", "Sens de variation", "Entier"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Aire d'un rectangle de périmètre fixé",
      statement: r`Un rectangle a un périmètre égal à $24$ cm. On note $x$ la longueur de l'un de ses côtés, exprimée en centimètres, avec $0 < x < 12$. L'autre côté mesure alors $12 - x$ centimètres. On note $\mathcal{A}(x)$ l'aire du rectangle, exprimée en centimètres carrés :
$$\mathcal{A}(x) = x(12 - x).$$`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer l'aire du rectangle lorsque $x = 3$ cm.`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1.5,
          solution: r`Lorsque $x = 3$, l'autre côté du rectangle mesure $12 - 3 = 9$ cm. L'aire vaut donc :
$$\mathcal{A}(3) = 3 \times (12 - 3) = 3 \times 9 = 27\text{ cm}^2.$$
On vérifie que ce rectangle a bien un périmètre de $2 \times (3 + 9) = 24$ cm. L'aire du rectangle lorsque $x = 3$ cm est donc $27\text{ cm}^2$.`,
          skills: ["Modélisation", "Calcul de valeurs", "Aire"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Montrer que pour tout réel $x$, $\mathcal{A}(x) = 36 - (x - 6)^2$, puis en déduire l'aire maximale d'un rectangle de périmètre $24$ cm.`,
          answer: { type: "numeric", value: 36, tolerance: 0 },
          points: 2,
          solution: r`Développons d'une part $\mathcal{A}(x)$, d'autre part l'expression proposée.

D'une part :
$$\mathcal{A}(x) = x(12 - x) = 12x - x^2.$$
D'autre part :
$$36 - (x - 6)^2 = 36 - (x^2 - 12x + 36) = 36 - x^2 + 12x - 36 = 12x - x^2.$$
Les deux expressions sont donc égales pour tout réel $x$ :
$$\mathcal{A}(x) = 36 - (x - 6)^2.$$

Or, pour tout réel $x$, $(x - 6)^2 \geqslant 0$, donc :
$$\mathcal{A}(x) = 36 - (x - 6)^2 \leqslant 36.$$
De plus, $\mathcal{A}(6) = 36 - (6 - 6)^2 = 36$. L'aire est donc maximale lorsque $x = 6$ cm, et cette aire maximale vaut $36\text{ cm}^2$.

Lorsque $x = 6$, l'autre côté mesure $12 - 6 = 6$ cm : le rectangle d'aire maximale est donc un carré de côté $6$ cm.`,
          skills: ["Forme canonique", "Maximum", "Optimisation", "Géométrie"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Quelles sont les valeurs de $x$ pour lesquelles l'aire du rectangle est égale à $32\text{ cm}^2$ ?`,
          options: [
            r`$x = 4$ ou $x = 8$`,
            r`$x = 2$ ou $x = 10$`,
            r`$x = 4$ ou $x = 6$`,
            r`$x = 6$ ou $x = 8$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On cherche les réels $x \in ]0\,;\,12[$ tels que $\mathcal{A}(x) = 32$. En utilisant la forme établie à la question 11 :
$$36 - (x - 6)^2 = 32 \iff (x - 6)^2 = 4.$$
Les deux nombres dont le carré vaut $4$ sont $2$ et $-2$, donc :
$$x - 6 = 2 \qquad\text{ou}\qquad x - 6 = -2,$$
c'est-à-dire
$$x = 8 \qquad\text{ou}\qquad x = 4.$$
Ces deux valeurs appartiennent bien à $]0\,;\,12[$. Vérification : $\mathcal{A}(4) = 4 \times 8 = 32$ et $\mathcal{A}(8) = 8 \times 4 = 32$.

Les valeurs cherchées sont donc $x = 4$ ou $x = 8$ : la bonne réponse est la première proposition. On note que ces deux rectangles sont échangés par la symétrie $x \leftrightarrow 12 - x$.`,
          skills: ["Équation", "Forme canonique", "Symétrie", "Géométrie"],
        },
      ],
    },
  ],
};

export default exam;
