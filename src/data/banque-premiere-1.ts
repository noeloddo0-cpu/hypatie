import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Première spécialité.
 * Chapitres 1 et 2 : second degré, suites numériques.
 */
export const banquePremiere1: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "1re-second-degre": [
    {
      title: "Nombre de solutions d'une équation du second degré",
      prompt: r`Combien de solutions réelles l'équation $2x^2 + 3x + 4 = 0$ admet-elle ?`,
      type: "qcm",
      options: ["Aucune", "Une seule", "Deux", "Une infinité"],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule le discriminant $\Delta = b^2 - 4ac$ et regarde son signe.`,
      solution: r`On a $a = 2$, $b = 3$ et $c = 4$. Le discriminant vaut
$$\Delta = b^2 - 4ac = 3^2 - 4 \times 2 \times 4 = 9 - 32 = -23.$$
Comme $\Delta < 0$, l'équation $2x^2 + 3x + 4 = 0$ n'admet aucune solution réelle. On peut le vérifier avec la forme canonique : $2x^2+3x+4 = 2\left(x+\frac34\right)^2 + \frac{23}{8} > 0$ pour tout réel $x$.

**Réponse finale :** aucune solution.`,
      difficulty: 1,
      skills: ["Discriminant", "Équation du second degré"],
    },
    {
      title: "Forme canonique d'un trinôme à coefficient dominant négatif",
      prompt: r`Quelle est la forme canonique de $f(x) = -x^2 + 4x + 1$ ?`,
      type: "qcm",
      options: [
        r`$-(x-2)^2 + 5$`,
        r`$(x-2)^2 + 5$`,
        r`$-(x+2)^2 + 5$`,
        r`$-(x-2)^2 - 3$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Mets $-1$ en facteur : $-x^2+4x+1 = -(x^2-4x) + 1$, puis reconnais le début de $(x-2)^2$.`,
      solution: r`On factorise par $-1$ devant les termes en $x$ :
$$f(x) = -(x^2 - 4x) + 1.$$
Or $(x-2)^2 = x^2 - 4x + 4$, donc $x^2 - 4x = (x-2)^2 - 4$. En remplaçant :
$$f(x) = -\bigl((x-2)^2 - 4\bigr) + 1 = -(x-2)^2 + 4 + 1 = -(x-2)^2 + 5.$$
On vérifie en développant : $-(x^2-4x+4)+5 = -x^2+4x+1$. Le sommet de la parabole est $S(2\,;\,5)$.

**Réponse finale :** $f(x) = -(x-2)^2 + 5$.`,
      difficulty: 1,
      skills: ["Forme canonique", "Sommet"],
    },
    {
      title: "Inéquation du second degré à racines irrationnelles",
      prompt: r`Quel est l'ensemble des solutions de l'inéquation $x^2 + 4x + 1 < 0$ ?`,
      type: "qcm",
      options: [
        r`$\left]-2-\sqrt3\,;\,-2+\sqrt3\right[$`,
        r`$\left[-2-\sqrt3\,;\,-2+\sqrt3\right]$`,
        r`$\left]-\infty\,;\,-2-\sqrt3\right[ \cup \left]-2+\sqrt3\,;\,+\infty\right[$`,
        r`$\left]-\sqrt3\,;\,\sqrt3\right[$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule les racines de $x^2+4x+1$ : $\Delta = 16 - 4 = 12$.`,
      solution: r`Calculons le discriminant : $\Delta = 4^2 - 4 \times 1 \times 1 = 16 - 4 = 12 = (2\sqrt3)^2 > 0$. Les deux racines sont
$$x_1 = \frac{-4 - 2\sqrt3}{2} = -2 - \sqrt3 \qquad\text{et}\qquad x_2 = \frac{-4 + 2\sqrt3}{2} = -2 + \sqrt3.$$
Comme $a = 1 > 0$, le trinôme est du signe de $a$ à l'extérieur des racines et négatif entre les racines. L'inéquation est stricte, donc les racines sont exclues :
$$S = \left]-2-\sqrt3\,;\,-2+\sqrt3\right[.$$

**Réponse finale :** $S = \left]-2-\sqrt3\,;\,-2+\sqrt3\right[$.`,
      difficulty: 2,
      skills: ["Signe du trinôme", "Inéquation", "Racines"],
    },
    {
      title: "Équation avec un carré au dénominateur",
      prompt: r`Combien de nombres réels $x$ vérifient l'équation $x^2 + \frac{1}{x^2} = 3$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`Poser $X = x^2$ avec $X > 0$ : l'équation devient $X + \frac{1}{X} = 3$, soit $X^2 - 3X + 1 = 0$.`,
      solution: r`Le réel $x = 0$ ne peut pas être solution (division par zéro). Pour $x \ne 0$, posons $X = x^2$, de sorte que $X > 0$. L'équation s'écrit
$$X + \frac{1}{X} = 3.$$
En multipliant par $X > 0$ : $X^2 + 1 = 3X$, soit $X^2 - 3X + 1 = 0$. Son discriminant vaut $\Delta = 9 - 4 = 5 > 0$, donc
$$X_1 = \frac{3 - \sqrt5}{2} > 0 \qquad\text{et}\qquad X_2 = \frac{3 + \sqrt5}{2} > 0$$
(car $\sqrt5 < 3$). Chaque valeur strictement positive de $X$ donne deux solutions réelles distinctes $x = \sqrt{X}$ et $x = -\sqrt{X}$. Les quatre valeurs obtenues sont distinctes deux à deux, donc l'équation admet exactement $4$ solutions réelles.

**Réponse finale :** $4$ solutions.`,
      difficulty: 3,
      skills: ["Changement de variable", "Équation du second degré", "Racines"],
    },
    {
      title: "Trinômes qui s'annulent en 2",
      prompt: r`Parmi les trinômes suivants, lesquels s'annulent pour $x = 2$ ? Coche toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$x^2 - 5x + 6$`,
        r`$2x^2 - 3x - 2$`,
        r`$x^2 - 3x + 5$`,
        r`$3x^2 - 5x - 2$`,
        r`$x^2 + x - 4$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Remplace $x$ par $2$ dans chaque trinôme et calcule la valeur obtenue.`,
      solution: r`On calcule la valeur de chaque trinôme en $x = 2$ :
- $x^2 - 5x + 6$ : $2^2 - 5 \times 2 + 6 = 4 - 10 + 6 = 0$. Vrai.
- $2x^2 - 3x - 2$ : $2 \times 4 - 3 \times 2 - 2 = 8 - 6 - 2 = 0$. Vrai.
- $x^2 - 3x + 5$ : $4 - 6 + 5 = 3 \ne 0$. Faux (on peut aussi noter que $\Delta = 9 - 20 = -11 < 0$).
- $3x^2 - 5x - 2$ : $3 \times 4 - 5 \times 2 - 2 = 12 - 10 - 2 = 0$. Vrai.
- $x^2 + x - 4$ : $4 + 2 - 4 = 2 \ne 0$. Faux.

Les trois trinômes qui s'annulent en $2$ se factorisent d'ailleurs ainsi : $x^2-5x+6 = (x-2)(x-3)$, $2x^2-3x-2 = (x-2)(2x+1)$ et $3x^2-5x-2 = (x-2)(3x+1)$.

**Réponse finale :** les trinômes $x^2 - 5x + 6$, $2x^2 - 3x - 2$ et $3x^2 - 5x - 2$.`,
      difficulty: 2,
      skills: ["Racines", "Factorisation", "Vérification"],
    },
    {
      title: "Étude complète d'un trinôme",
      prompt: r`Soit $f(x) = 2x^2 - 8x + 6$. Quelles affirmations sont vraies ? Coche toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$f(x) = 2(x-1)(x-3)$ pour tout réel $x$`,
        r`La forme canonique de $f$ est $f(x) = 2(x-2)^2 - 2$`,
        r`$f(x) > 0$ pour tout réel $x$`,
        r`Le minimum de $f$ sur $\mathbb{R}$ vaut $-2$, atteint en $x = 2$`,
        r`L'équation $f(x) = 0$ admet une unique solution`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Calcule $\Delta$, déduis-en les racines et la factorisation, puis mets $2$ en facteur pour obtenir la forme canonique.`,
      solution: r`Calculons le discriminant : $\Delta = (-8)^2 - 4 \times 2 \times 6 = 64 - 48 = 16 = 4^2$. Les racines sont
$$x_1 = \frac{8 - 4}{4} = 1 \qquad\text{et}\qquad x_2 = \frac{8 + 4}{4} = 3.$$
On en déduit $f(x) = 2(x-1)(x-3)$ : l'affirmation 1 est vraie.

Pour la forme canonique : $2(x-2)^2 - 2 = 2(x^2 - 4x + 4) - 2 = 2x^2 - 8x + 8 - 2 = 2x^2 - 8x + 6 = f(x)$. L'affirmation 2 est vraie.

Comme $a = 2 > 0$ et que $f$ admet deux racines $1 < 3$, $f(x)$ est négatif sur $]1\,;\,3[$ (par exemple $f(2) = -2 < 0$) : l'affirmation 3 est fausse.

De $f(x) = 2(x-2)^2 - 2$ on tire $f(x) \ge -2$ pour tout réel $x$, avec égalité si et seulement si $x = 2$ : le minimum de $f$ est $-2$, atteint en $x = 2$. L'affirmation 4 est vraie.

Enfin $f(x) = 0$ admet deux solutions, $1$ et $3$, et non une seule : l'affirmation 5 est fausse.

**Réponse finale :** affirmations 1, 2 et 4 (soit 0, 1 et 3 dans la numérotation des options).`,
      difficulty: 3,
      skills: ["Discriminant", "Forme canonique", "Signe du trinôme", "Extremum"],
    },
    {
      title: "Ordonnée du sommet d'une parabole",
      prompt: r`Soit $f(x) = 2x^2 + 8x + 3$. Quelle est l'ordonnée du sommet de la parabole représentant $f$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -5, tolerance: 0 },
      hint: r`L'abscisse du sommet est $\alpha = -\frac{b}{2a}$ ; calcule ensuite $\beta = f(\alpha)$.`,
      solution: r`Ici $a = 2$, $b = 8$ et $c = 3$. L'abscisse du sommet vaut
$$\alpha = -\frac{b}{2a} = -\frac{8}{2 \times 2} = -2.$$
Son ordonnée est $\beta = f(-2)$ :
$$\beta = f(-2) = 2 \times (-2)^2 + 8 \times (-2) + 3 = 8 - 16 + 3 = -5.$$
La forme canonique est d'ailleurs $f(x) = 2(x+2)^2 - 5$, ce qui confirme que le sommet est $S(-2\,;\,-5)$.

**Réponse finale :** $-5$.`,
      difficulty: 1,
      skills: ["Forme canonique", "Sommet"],
    },
    {
      title: "Somme des racines sans les calculer",
      prompt: r`Le trinôme $3x^2 + 15x - 7$ admet deux racines réelles. Sans les calculer, déterminer leur somme.`,
      type: "numeric",
      answer: { type: "numeric", value: -5, tolerance: 0 },
      hint: r`Pour $ax^2+bx+c=0$ avec $\Delta > 0$, la somme des racines vaut $-\frac{b}{a}$.`,
      solution: r`Ici $a = 3$, $b = 15$ et $c = -7$. Vérifions d'abord qu'il y a bien deux racines réelles :
$$\Delta = 15^2 - 4 \times 3 \times (-7) = 225 + 84 = 309 > 0.$$
Notons $x_1$ et $x_2$ ces deux racines. D'après le cours sur la somme des racines,
$$x_1 + x_2 = -\frac{b}{a} = -\frac{15}{3} = -5.$$
Contrôle : les racines sont $\frac{-15-\sqrt{309}}{6}$ et $\frac{-15+\sqrt{309}}{6}$, et leur somme vaut bien $\frac{-30}{6} = -5$.

**Réponse finale :** $-5$.`,
      difficulty: 1,
      skills: ["Somme des racines", "Racines et coefficients"],
    },
    {
      title: "Entiers solutions d'une inéquation",
      prompt: r`Combien d'entiers relatifs $x$ vérifient l'inéquation $x^2 - 5x + 4 < 0$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`Factorise $x^2-5x+4$, détermine l'intervalle solution, puis compte les entiers qu'il contient.`,
      solution: r`On factorise : $x^2 - 5x + 4 = (x-1)(x-4)$. Les racines sont $1$ et $4$. Comme le coefficient de $x^2$ vaut $1 > 0$, le trinôme est strictement négatif entre ses racines :
$$x^2 - 5x + 4 < 0 \iff x \in ]1\,;\,4[.$$
Les entiers relatifs strictement compris entre $1$ et $4$ sont $2$ et $3$. Il y en a donc $2$. Vérification : pour $x = 2$, $4 - 10 + 4 = -2 < 0$ ; pour $x = 3$, $9 - 15 + 4 = -2 < 0$ ; pour $x = 1$ ou $x = 4$, le trinôme vaut $0$, ce qui ne convient pas à l'inégalité stricte.

**Réponse finale :** $2$ entiers ($x = 2$ et $x = 3$).`,
      difficulty: 2,
      skills: ["Signe du trinôme", "Inéquation", "Dénombrement"],
    },
    {
      title: "Produit maximal pour une somme fixée",
      prompt: r`Deux nombres réels $x$ et $y$ vérifient $x + y = 12$. Quelle est la valeur maximale possible du produit $xy$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 36, tolerance: 0 },
      hint: r`Exprime $y = 12 - x$, puis étudie $P(x) = x(12-x)$ sous forme canonique.`,
      solution: r`De $x + y = 12$ on tire $y = 12 - x$. Le produit vaut alors
$$P(x) = xy = x(12 - x) = 12x - x^2 = -(x^2 - 12x).$$
On met sous forme canonique : $x^2 - 12x = (x-6)^2 - 36$, donc
$$P(x) = -\bigl((x-6)^2 - 36\bigr) = 36 - (x-6)^2.$$
Comme $(x-6)^2 \ge 0$ pour tout réel $x$, on a $P(x) \le 36$, avec égalité si et seulement si $x = 6$ (et alors $y = 6$). Le produit maximal est donc $36$, atteint lorsque les deux nombres sont égaux à $6$.

**Réponse finale :** $36$.`,
      difficulty: 2,
      skills: ["Forme canonique", "Optimisation"],
    },
    {
      title: "Solution double avec un paramètre",
      prompt: r`Soit $m$ un réel. L'équation $x^2 - (m+1)x + 4 = 0$ admet une solution double lorsque $m$ prend deux valeurs. Quelle est la plus grande de ces valeurs ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Une équation du second degré admet une solution double si et seulement si son discriminant est nul.`,
      solution: r`Ici $a = 1$, $b = -(m+1)$ et $c = 4$. Le discriminant vaut
$$\Delta = \bigl(-(m+1)\bigr)^2 - 4 \times 1 \times 4 = (m+1)^2 - 16.$$
L'équation admet une solution double si et seulement si $\Delta = 0$, c'est-à-dire
$$(m+1)^2 = 16 \iff m + 1 = 4 \ \text{ou}\ m + 1 = -4 \iff m = 3 \ \text{ou}\ m = -5.$$
Vérification : pour $m = 3$, l'équation devient $x^2 - 4x + 4 = (x-2)^2 = 0$, solution double $x = 2$ ; pour $m = -5$, elle devient $x^2 + 4x + 4 = (x+2)^2 = 0$, solution double $x = -2$. La plus grande valeur de $m$ est donc $3$.

**Réponse finale :** $m = 3$.`,
      difficulty: 3,
      skills: ["Discriminant", "Paramètre", "Équation du second degré"],
    },
    {
      title: "Équation déguisée en second degré",
      prompt: r`Combien de solutions réelles l'équation $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$ admet-elle ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Pose $X = x^2 - 3x$. Résous d'abord $X^2 - 2X - 8 = 0$, puis, pour chaque valeur de $X$, compte les solutions de $x^2 - 3x = X$.`,
      solution: r`Posons $X = x^2 - 3x$. L'équation devient
$$X^2 - 2X - 8 = 0.$$
Son discriminant est $\Delta = (-2)^2 - 4 \times 1 \times (-8) = 4 + 32 = 36 = 6^2$, d'où
$$X = \frac{2 - 6}{2} = -2 \qquad\text{ou}\qquad X = \frac{2 + 6}{2} = 4.$$
Revenons à $x$ dans chacun des deux cas.

Cas $X = 4$ : $x^2 - 3x = 4 \iff x^2 - 3x - 4 = 0$. Son discriminant vaut $9 + 16 = 25$, d'où $x = \frac{3-5}{2} = -1$ ou $x = \frac{3+5}{2} = 4$. Cela donne $2$ solutions.

Cas $X = -2$ : $x^2 - 3x = -2 \iff x^2 - 3x + 2 = 0$. Son discriminant vaut $9 - 8 = 1$, d'où $x = \frac{3-1}{2} = 1$ ou $x = \frac{3+1}{2} = 2$. Cela donne encore $2$ solutions.

Les quatre nombres $-1$, $4$, $1$ et $2$ sont distincts : l'équation admet donc exactement $4$ solutions réelles.

**Réponse finale :** $4$ solutions ($x = -1$, $x = 4$, $x = 1$ et $x = 2$).`,
      difficulty: 3,
      skills: ["Changement de variable", "Équation du second degré", "Discriminant"],
    },
    {
      title: "Factoriser un trinôme à coefficient dominant négatif",
      prompt: r`Factoriser le trinôme $-2x^2 + 5x + 3$ sous la forme d'un produit de deux facteurs du type $(ax+b)(cx+d)$.`,
      type: "expression",
      answer: { type: "expression", expected: "(3-x)(2x+1)", variable: "x" },
      hint: r`Cherche une racine évidente (par exemple $x = 3$), ou calcule $\Delta$ puis les deux racines.`,
      solution: r`Calculons le discriminant :
$$\Delta = 5^2 - 4 \times (-2) \times 3 = 25 + 24 = 49 = 7^2.$$
Les deux racines sont
$$x_1 = \frac{-5 - 7}{2 \times (-2)} = \frac{-12}{-4} = 3 \qquad\text{et}\qquad x_2 = \frac{-5 + 7}{-4} = \frac{2}{-4} = -\frac12.$$
Ainsi, pour tout réel $x$,
$$-2x^2 + 5x + 3 = -2(x - 3)\left(x + \frac12\right).$$
Pour obtenir des coefficients entiers, on distribue le $-2$ dans le second facteur : $-2\left(x+\frac12\right) = -2x - 1$. Donc
$$-2x^2 + 5x + 3 = (x - 3)(-2x - 1) = (3 - x)(2x + 1).$$
On vérifie en développant : $(3-x)(2x+1) = 6x + 3 - 2x^2 - x = -2x^2 + 5x + 3$.

**Réponse finale :** $-2x^2 + 5x + 3 = (3 - x)(2x + 1)$.`,
      difficulty: 2,
      skills: ["Factorisation", "Discriminant"],
    },
    {
      title: "Sens de variation d'un trinôme sur un intervalle",
      prompt: r`Soit $f(x) = 3x^2 - 12x + 1$. Quel est le sens de variation de $f$ sur l'intervalle $]-\infty\,;\,2]$ ? Répondre par un mot.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["décroissante", "strictement décroissante", "elle est décroissante", "decroissante"],
      },
      hint: r`Mets $f$ sous forme canonique : le sommet donne l'abscisse où le sens de variation change.`,
      solution: r`Mettons $f$ sous forme canonique :
$$f(x) = 3(x^2 - 4x) + 1 = 3\bigl((x-2)^2 - 4\bigr) + 1 = 3(x-2)^2 - 11.$$
Le sommet de la parabole est $S(2\,;\,-11)$ et $a = 3 > 0$, donc la parabole est tournée vers le haut : $f$ est décroissante sur $]-\infty\,;\,2]$ puis croissante sur $[2\,;\,+\infty[$. Sur $]-\infty\,;\,2]$, la fonction $f$ est donc (strictement) décroissante. On peut aussi vérifier avec la dérivée : $f'(x) = 6x - 12 = 6(x-2) \le 0$ pour $x \le 2$.

**Réponse finale :** $f$ est décroissante sur $]-\infty\,;\,2]$.`,
      difficulty: 1,
      skills: ["Forme canonique", "Variations"],
    },
    {
      title: "Inéquation produit et intervalle de solutions",
      prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x-1)(x-5) < 0$. Donner l'ensemble des solutions sous forme d'intervalle.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["]1;5[", "]1 ; 5[", "]1; 5[", "]1 ;5[", "1<x<5", "1 < x < 5"],
      },
      hint: r`Un produit est négatif lorsque ses deux facteurs sont de signes contraires : place les racines $1$ et $5$ et fais un tableau de signes.`,
      solution: r`Le produit $(x-1)(x-5)$ s'annule en $x = 1$ et $x = 5$. Étudions le signe de chaque facteur :
- si $x < 1$ : $x - 1 < 0$ et $x - 5 < 0$, donc le produit est positif ;
- si $1 < x < 5$ : $x - 1 > 0$ et $x - 5 < 0$, donc le produit est négatif ;
- si $x > 5$ : $x - 1 > 0$ et $x - 5 > 0$, donc le produit est positif.

L'inégalité étant stricte, les valeurs $x = 1$ et $x = 5$ (pour lesquelles le produit vaut $0$) sont exclues. L'ensemble des solutions est donc
$$S = ]1\,;\,5[.$$

**Réponse finale :** $S = ]1\,;\,5[$.`,
      difficulty: 2,
      skills: ["Inéquation", "Signe d'un produit", "Intervalle"],
    },
  ],

  // -------------------------------------------------------------------------
  "1re-suites": [
    {
      title: "Reconnaître une suite arithmétique",
      prompt: r`La suite $(u_n)$ est définie pour tout $n \in \mathbb{N}$ par $u_n = 3n - 7$. Que peut-on dire d'elle ?`,
      type: "qcm",
      options: [
        "Elle est arithmétique de raison 3",
        "Elle est arithmétique de raison −7",
        "Elle est géométrique de raison 3",
        "Elle n'est ni arithmétique ni géométrique",
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $u_{n+1} - u_n$ en fonction de $n$.`,
      solution: r`Calculons la différence de deux termes consécutifs :
$$u_{n+1} - u_n = \bigl(3(n+1) - 7\bigr) - (3n - 7) = 3n + 3 - 7 - 3n + 7 = 3.$$
Cette différence est constante, indépendante de $n$ : la suite $(u_n)$ est arithmétique de raison $3$ (et de premier terme $u_0 = -7$). Ce n'est pas une suite géométrique, car le quotient $\frac{u_{n+1}}{u_n}$ n'est pas constant (et $u_0 = -7 \ne 0$ tandis que $u_1 = -4 \ne -21$).

**Réponse finale :** elle est arithmétique de raison $3$.`,
      difficulty: 1,
      skills: ["Suite arithmétique", "Reconnaissance"],
    },
    {
      title: "Nature d'une suite en écriture puissance",
      prompt: r`Pour tout $n \in \mathbb{N}$, on pose $u_n = \frac{2^{n+1}}{3}$. Quelle est la nature de la suite $(u_n)$ ?`,
      type: "qcm",
      options: [
        r`Géométrique de raison $2$`,
        r`Géométrique de raison $\frac23$`,
        r`Géométrique de raison $\frac13$`,
        r`Arithmétique de raison $2$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris $u_n = \frac23 \times 2^n$ et calcule $\frac{u_{n+1}}{u_n}$.`,
      solution: r`On réécrit le terme général en isolant la puissance de $2$ :
$$u_n = \frac{2^{n+1}}{3} = \frac{2 \times 2^n}{3} = \frac23 \times 2^n.$$
C'est de la forme $c \times q^n$ avec $c = \frac23$ et $q = 2$. Vérifions avec le quotient :
$$\frac{u_{n+1}}{u_n} = \frac{2^{n+2}/3}{2^{n+1}/3} = \frac{2^{n+2}}{2^{n+1}} = 2.$$
Le quotient est constant et tous les termes sont non nuls : $(u_n)$ est géométrique de raison $2$ et de premier terme $u_0 = \frac23$. Attention, $\frac23$ est le premier terme, pas la raison.

**Réponse finale :** $(u_n)$ est géométrique de raison $2$.`,
      difficulty: 1,
      skills: ["Suite géométrique", "Puissances", "Reconnaissance"],
    },
    {
      title: "Somme des dix premiers termes d'une suite arithmétique",
      prompt: r`Soit $(u_n)$ la suite arithmétique de premier terme $u_0 = -4$ et de raison $5$. Que vaut $S = u_0 + u_1 + \dots + u_9$ ?`,
      type: "qcm",
      options: [r`$185$`, r`$205$`, r`$370$`, r`$165$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule d'abord $u_9 = u_0 + 9r$, puis utilise $S = (\text{nombre de termes}) \times \frac{\text{premier terme} + \text{dernier terme}}{2}$.`,
      solution: r`Le dernier terme de la somme est
$$u_9 = u_0 + 9r = -4 + 9 \times 5 = -4 + 45 = 41.$$
La somme comporte $10$ termes (de l'indice $0$ à l'indice $9$). Donc
$$S = 10 \times \frac{u_0 + u_9}{2} = 10 \times \frac{-4 + 41}{2} = 10 \times \frac{37}{2} = 5 \times 37 = 185.$$
Les autres propositions correspondent à des erreurs classiques : $205 = 10 \times \frac{41}{2}$ (on a oublié $u_0$), $370 = 10 \times (-4 + 41)$ (on a oublié de diviser par $2$) et $165 = 10 \times \frac{-4+37}{2}$ (mauvais dernier terme).

**Réponse finale :** $S = 185$.`,
      difficulty: 2,
      skills: ["Suite arithmétique", "Somme de termes"],
    },
    {
      title: "Relation de récurrence d'une suite explicite",
      prompt: r`Pour tout entier naturel $n$, on pose $u_n = \frac{3^n - 1}{2}$. Quelle relation de récurrence la suite $(u_n)$ vérifie-t-elle ?`,
      type: "qcm",
      options: [
        r`$u_{n+1} = 3u_n + 1$`,
        r`$u_{n+1} = 3u_n$`,
        r`$u_{n+1} = 3u_n - 1$`,
        r`$u_{n+1} = 2u_n + 1$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Exprime $u_{n+1}$ en fonction de $3^n$, puis remplace $3^n$ à l'aide de $u_n = \frac{3^n-1}{2}$.`,
      solution: r`Par définition,
$$u_{n+1} = \frac{3^{n+1} - 1}{2} = \frac{3 \times 3^n - 1}{2}.$$
Or $u_n = \frac{3^n - 1}{2}$ équivaut à $2u_n = 3^n - 1$, donc $3^n = 2u_n + 1$. En remplaçant :
$$u_{n+1} = \frac{3(2u_n + 1) - 1}{2} = \frac{6u_n + 3 - 1}{2} = \frac{6u_n + 2}{2} = 3u_n + 1.$$
On vérifie sur les premiers termes : $u_0 = \frac{1-1}{2} = 0$, $u_1 = \frac{3-1}{2} = 1 = 3 \times 0 + 1$, $u_2 = \frac{9-1}{2} = 4 = 3 \times 1 + 1$. Les autres relations sont fausses : $3u_1 = 3 \ne 4$, $3u_1 - 1 = 2 \ne 4$ et $2u_1 + 1 = 3 \ne 4$.

**Réponse finale :** $u_{n+1} = 3u_n + 1$.`,
      difficulty: 3,
      skills: ["Relation de récurrence", "Calcul littéral", "Puissances"],
    },
    {
      title: "Repérer les suites géométriques",
      prompt: r`Parmi les suites définies pour tout $n \in \mathbb{N}$ par les expressions suivantes, lesquelles sont géométriques ? Coche toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$u_n = 5 \times 2^n$`,
        r`$v_n = n^2$`,
        r`$w_n = \frac{3^n}{4}$`,
        r`$t_n = 2n + 1$`,
        r`$z_n = \frac{(-2)^n}{5}$`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`Une suite est géométrique lorsque son terme général s'écrit $c \times q^n$ avec $c$ et $q$ constants, ou lorsque le quotient de deux termes consécutifs est constant.`,
      solution: r`Examinons chaque suite.
- $u_n = 5 \times 2^n$ : c'est de la forme $c \times q^n$ avec $c = 5$ et $q = 2$. Le quotient $\frac{u_{n+1}}{u_n} = 2$ est constant : géométrique de raison $2$.
- $v_n = n^2$ : $\frac{v_1}{v_0}$ n'existe pas car $v_0 = 0$ ; et $\frac{v_2}{v_1} = \frac41 = 4$ alors que $\frac{v_3}{v_2} = \frac94$. Le quotient n'est pas constant : pas géométrique.
- $w_n = \frac{3^n}{4} = \frac14 \times 3^n$ : c'est de la forme $c \times q^n$ avec $c = \frac14$ et $q = 3$. Le quotient $\frac{w_{n+1}}{w_n} = 3$ est constant : géométrique de raison $3$.
- $t_n = 2n + 1$ : $\frac{t_1}{t_0} = 3$ mais $\frac{t_2}{t_1} = \frac53 \ne 3$. Le quotient n'est pas constant : pas géométrique (c'est une suite arithmétique de raison $2$).
- $z_n = \frac{(-2)^n}{5} = \frac15 \times (-2)^n$ : tous les termes sont non nuls et $\frac{z_{n+1}}{z_n} = -2$ : géométrique de raison $-2$.

**Réponse finale :** les suites $(u_n)$, $(w_n)$ et $(z_n)$ (options 0, 2 et 4).`,
      difficulty: 2,
      skills: ["Suite géométrique", "Reconnaissance", "Quotient"],
    },
    {
      title: "Propriétés d'une suite rationnelle",
      prompt: r`Pour tout $n \in \mathbb{N}$, on pose $u_n = \frac{2n-1}{n+1}$. Quelles affirmations sont vraies ? Coche toutes les bonnes réponses.`,
      type: "multi",
      options: [
        r`$u_0 = -1$`,
        r`$u_n = 2 - \frac{3}{n+1}$ pour tout $n \in \mathbb{N}$`,
        r`La suite $(u_n)$ est décroissante.`,
        r`Pour tout $n \in \mathbb{N}$, $u_n < 2$.`,
        r`$u_{10} = 2$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Pour l'égalité avec $2 - \frac{3}{n+1}$, réduis au même dénominateur. Pour les variations, calcule $u_{n+1} - u_n$ ou utilise cette nouvelle écriture.`,
      solution: r`Reprenons chaque affirmation.
- $u_0 = \frac{2 \times 0 - 1}{0 + 1} = -1$ : vrai.
- Réduisons $2 - \frac{3}{n+1}$ au même dénominateur :
$$2 - \frac{3}{n+1} = \frac{2(n+1) - 3}{n+1} = \frac{2n + 2 - 3}{n+1} = \frac{2n - 1}{n+1} = u_n.$$
L'égalité est vraie pour tout $n \in \mathbb{N}$.
- Variations : calculons la différence
$$u_{n+1} - u_n = \frac{3}{(n+1)(n+2)} > 0.$$
(En effet, en réduisant au même dénominateur, le numérateur vaut $(2n+1)(n+1) - (2n-1)(n+2) = (2n^2+3n+1) - (2n^2+3n-2) = 3$.) La suite est donc strictement croissante, pas décroissante : l'affirmation 3 est fausse.
- Majoration : pour tout $n \in \mathbb{N}$, $\frac{3}{n+1} > 0$, donc $u_n = 2 - \frac{3}{n+1} < 2$ : vrai.
- $u_{10} = \frac{2 \times 10 - 1}{10 + 1} = \frac{19}{11} \ne 2$ : faux.

**Réponse finale :** affirmations 1, 2 et 4 (options 0, 1 et 3 de la numérotation).`,
      difficulty: 3,
      skills: ["Suite explicite", "Variations", "Calcul littéral"],
    },
    {
      title: "Trois termes d'une suite récurrente",
      prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 3$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = 2u_n - 1$. Que vaut $u_3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 17, tolerance: 0 },
      hint: r`Calcule $u_1$, puis $u_2$, puis $u_3$ en appliquant la relation de récurrence à chaque étape.`,
      solution: r`On applique la relation $u_{n+1} = 2u_n - 1$ successivement :
$$u_1 = 2u_0 - 1 = 2 \times 3 - 1 = 5,$$
$$u_2 = 2u_1 - 1 = 2 \times 5 - 1 = 9,$$
$$u_3 = 2u_2 - 1 = 2 \times 9 - 1 = 17.$$

**Réponse finale :** $u_3 = 17$.`,
      difficulty: 1,
      skills: ["Suite récurrente", "Calcul de termes"],
    },
    {
      title: "Terme d'une suite géométrique à partir de u1",
      prompt: r`Soit $(u_n)$ la suite géométrique de raison $q = 2$ telle que $u_1 = 5$. Que vaut $u_4$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 40, tolerance: 0 },
      hint: r`Entre $u_1$ et $u_4$, il y a $3$ multiplications par la raison : $u_4 = u_1 \times q^3$.`,
      solution: r`Pour une suite géométrique, $u_n = u_p \times q^{n-p}$. Ici, de l'indice $1$ à l'indice $4$, il y a $4 - 1 = 3$ pas :
$$u_4 = u_1 \times q^{4-1} = 5 \times 2^3 = 5 \times 8 = 40.$$
Autre méthode : $u_0 = \frac{u_1}{q} = \frac52$, puis $u_4 = u_0 \times q^4 = \frac52 \times 16 = 40$. On vérifie : $u_1 = 5$, $u_2 = 10$, $u_3 = 20$, $u_4 = 40$.

**Réponse finale :** $u_4 = 40$.`,
      difficulty: 1,
      skills: ["Suite géométrique", "Terme général"],
    },
    {
      title: "Raison d'une suite arithmétique à partir de deux termes",
      prompt: r`Soit $(u_n)$ la suite arithmétique telle que $u_3 = 11$ et $u_8 = 31$. Quelle est sa raison ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`$u_8 = u_3 + (8-3)r$ : compte le nombre de pas de raison entre les indices $3$ et $8$.`,
      solution: r`Pour une suite arithmétique de raison $r$, on a $u_n = u_p + (n-p)r$. En prenant $p = 3$ et $n = 8$ :
$$u_8 = u_3 + (8 - 3)r = u_3 + 5r.$$
En remplaçant : $31 = 11 + 5r$, donc $5r = 20$ et
$$r = \frac{20}{5} = 4.$$
Vérification : $u_3 = u_0 + 3 \times 4 = 11$ donne $u_0 = -1$, puis $u_8 = -1 + 8 \times 4 = 31$.

**Réponse finale :** $r = 4$.`,
      difficulty: 2,
      skills: ["Suite arithmétique", "Raison"],
    },
    {
      title: "Rang d'un terme d'une suite géométrique",
      prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0 = 64$ et de raison $q = \frac12$. Pour quel entier $n$ a-t-on $u_n = 2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`$u_n = 64 \times \left(\frac12\right)^n = \frac{64}{2^n}$. Résous $\frac{64}{2^n} = 2$.`,
      solution: r`Le terme général est
$$u_n = u_0 \times q^n = 64 \times \left(\frac12\right)^n = \frac{64}{2^n}.$$
On cherche $n$ tel que $\frac{64}{2^n} = 2$, c'est-à-dire $2^n = \frac{64}{2} = 32$. Or $32 = 2^5$, donc $n = 5$. On vérifie : $u_1 = 32$, $u_2 = 16$, $u_3 = 8$, $u_4 = 4$, $u_5 = 2$.

**Réponse finale :** $n = 5$.`,
      difficulty: 2,
      skills: ["Suite géométrique", "Puissances", "Rang"],
    },
    {
      title: "Baisse annuelle et suite géométrique",
      prompt: r`Une forêt couvre actuellement $4000$ hectares. Chaque année, sa surface diminue de $5\,\%$. Quelle sera sa surface, en hectares, dans $3$ ans ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3429.5, tolerance: 0 },
      hint: r`Diminuer de $5\,\%$ revient à multiplier par $0{,}95$. La surface après $n$ années est donc une suite géométrique de raison $0{,}95$.`,
      solution: r`Notons $S_n$ la surface, en hectares, dans $n$ années, avec $S_0 = 4000$. Diminuer de $5\,\%$ revient à multiplier par $1 - \frac{5}{100} = 0{,}95$ :
$$S_{n+1} = 0{,}95\,S_n.$$
La suite $(S_n)$ est géométrique de raison $0{,}95$, donc $S_n = 4000 \times 0{,}95^n$. Pour $n = 3$ :
$$S_3 = 4000 \times 0{,}95^3 = 4000 \times 0{,}857\,375 = 3429{,}5.$$
La surface sera donc de $3429{,}5$ hectares dans $3$ ans. Remarque : on ne peut pas retrancher $3 \times 5\,\%$ de $4000$, car la baisse porte chaque année sur une surface différente des $4000$ hectares de départ.

**Réponse finale :** $3429{,}5$ hectares.`,
      difficulty: 2,
      skills: ["Suite géométrique", "Pourcentages", "Modélisation"],
    },
    {
      title: "Somme d'entiers impairs et suite récurrente",
      prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = u_n + 2n + 1$. Que vaut $u_{10}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 101, tolerance: 0 },
      hint: r`Remarque que $2n+1$ est le $(n+1)$-ième nombre impair. Écris $u_{10} = u_0 + \sum_{k=0}^{9}(2k+1)$ et utilise que la somme des $n$ premiers nombres impairs vaut $n^2$.`,
      solution: r`En ajoutant les égalités $u_{k+1} - u_k = 2k + 1$ pour $k$ allant de $0$ à $n-1$, on obtient
$$u_n - u_0 = \sum_{k=0}^{n-1} (2k+1) = 1 + 3 + 5 + \dots + (2n-1).$$
La somme des $n$ premiers nombres impairs vaut $n^2$ (on le retrouve en écrivant $n^2 - (n-1)^2 = 2n-1$ et en faisant se télescoper la somme). Ainsi
$$u_n = 1 + n^2.$$
Pour $n = 10$ : $u_{10} = 1 + 10^2 = 1 + 100 = 101$. Vérification sur les premiers termes : $u_1 = 1 + 1 = 2$, $u_2 = 2 + 3 = 5$, $u_3 = 5 + 5 = 10$, ce qui correspond bien à $1 + 1^2$, $1 + 2^2$, $1 + 3^2$.

**Réponse finale :** $u_{10} = 101$.`,
      difficulty: 3,
      skills: ["Suite récurrente", "Somme de termes", "Nombres impairs"],
    },
    {
      title: "Terme général d'une suite arithmétique",
      prompt: r`Soit $(u_n)$ la suite arithmétique de raison $3$ et de premier terme $u_1 = 5$. Exprimer $u_n$ en fonction de $n$ pour tout entier $n \ge 1$.`,
      type: "expression",
      answer: { type: "expression", expected: "3*n+2", variable: "n" },
      hint: r`$u_n = u_1 + (n-1)r$ : attention au décalage d'indice, il y a $n-1$ pas de raison entre $u_1$ et $u_n$.`,
      solution: r`Pour une suite arithmétique de raison $r$, on a $u_n = u_1 + (n-1)r$ pour tout $n \ge 1$ (il y a $n-1$ pas entre l'indice $1$ et l'indice $n$). Ici $r = 3$ et $u_1 = 5$, donc
$$u_n = 5 + (n-1) \times 3 = 5 + 3n - 3 = 3n + 2.$$
Vérification : $u_1 = 3 \times 1 + 2 = 5$, $u_2 = 3 \times 2 + 2 = 8 = 5 + 3$, $u_3 = 11$. On peut aussi retrouver le terme de rang $0$ : $u_0 = u_1 - r = 5 - 3 = 2$, d'où $u_n = u_0 + nr = 2 + 3n$.

**Réponse finale :** $u_n = 3n + 2$.`,
      difficulty: 2,
      skills: ["Suite arithmétique", "Terme général", "Expression littérale"],
    },
    {
      title: "Reconnaître une suite arithmétique par sa récurrence",
      prompt: r`Soit $(u_n)$ la suite définie pour tout $n \in \mathbb{N}$ par $u_{n+1} = u_n + 4$. Recopier et compléter la phrase : « La suite $(u_n)$ est ... de raison 4. » Répondre par un seul mot.`,
      type: "short",
      answer: { type: "short", accepted: ["arithmétique", "arithmetique"] },
      hint: r`Une suite est dite arithmétique lorsque chaque terme s'obtient en ajoutant une constante (appelée raison) au terme précédent.`,
      solution: r`Pour tout entier naturel $n$,
$$u_{n+1} - u_n = 4.$$
La différence entre deux termes consécutifs est constante, égale à $4$, indépendamment de $n$. Par définition, la suite $(u_n)$ est donc arithmétique de raison $4$. Explicitement, $u_n = u_0 + 4n$. Ce n'est pas une suite géométrique : par exemple, si $u_0 \ne 0$, $\frac{u_1}{u_0} = \frac{u_0 + 4}{u_0} \ne 4$ en général.

**Réponse finale :** la suite $(u_n)$ est **arithmétique** de raison $4$.`,
      difficulty: 1,
      skills: ["Suite arithmétique", "Définition"],
    },
    {
      title: "Somme télescopique",
      prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 1$ par $u_n = \frac{1}{n} - \frac{1}{n+1}$. Que vaut $u_1 + u_2 + \dots + u_{10}$ ? Donner la réponse sous forme de fraction irréductible.`,
      type: "short",
      answer: { type: "short", accepted: ["10/11", "10 / 11"] },
      hint: r`Écris les premiers termes : $u_1 = 1 - \frac12$, $u_2 = \frac12 - \frac13$, $u_3 = \frac13 - \frac14$... Les termes intermédiaires s'annulent deux à deux.`,
      solution: r`Écrivons la somme en faisant apparaître chaque terme :
$$\sum_{n=1}^{10} u_n = \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \dots + \left(\frac{1}{10} - \frac{1}{11}\right).$$
Dans cette somme, chaque terme $-\frac{1}{k}$ (pour $2 \le k \le 10$) se simplifie avec le terme $+\frac{1}{k}$ du facteur suivant : c'est un télescopage. Il ne reste que le premier terme et le tout dernier :
$$\sum_{n=1}^{10} u_n = 1 - \frac{1}{11} = \frac{11}{11} - \frac{1}{11} = \frac{10}{11}.$$
La fraction $\frac{10}{11}$ est irréductible car $11$ est premier et ne divise pas $10$. Contrôle : pour $n = 2$, on obtient de même $u_1 + u_2 = 1 - \frac13 = \frac23 = \frac{2}{2+1}$.

**Réponse finale :** $u_1 + u_2 + \dots + u_{10} = \frac{10}{11}$.`,
      difficulty: 3,
      skills: ["Somme de termes", "Télescopage", "Calcul fractionnaire"],
    },
  ],
};
