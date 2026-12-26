import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Seconde.
 * Chapitres 7, 8 et 9 : droites et systèmes, fonctions, variations.
 */
export const banqueSeconde3: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "2nde-droites": [
    {
      title: "Passer à l'équation réduite",
      prompt: r`Quelle est l'équation réduite de la droite d'équation $3x + 2y - 8 = 0$ ?`,
      type: "qcm",
      options: [
        r`$y = -\frac32 x + 4$`,
        r`$y = \frac32 x - 4$`,
        r`$y = -\frac32 x - 4$`,
        r`$y = -\frac23 x + 4$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Isole $y$ dans l'égalité $2y = -3x + 8$.`,
      solution: r`On isole le terme en $y$ :
$$2y = -3x + 8.$$
On divise ensuite les deux membres par $2$ :
$$y = -\frac32 x + 4.$$
Le coefficient directeur est $-\frac32$ et l'ordonnée à l'origine vaut $4$. On vérifie qu'un point de cette droite, par exemple celui d'abscisse $0$, a pour ordonnée $4$, et que $3 \times 0 + 2 \times 4 - 8 = 0$.

**Réponse finale :** $y = -\frac32 x + 4$.`,
      difficulty: 1,
      skills: ["Équation réduite"],
    },
    {
      title: "Pente entre deux points",
      prompt: r`Quel est le coefficient directeur de la droite passant par $A(-2\,;\,1)$ et $B(4\,;\,13)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`$m = \frac{y_B - y_A}{x_B - x_A}$.`,
      solution: r`Le coefficient directeur est le quotient de la variation des ordonnées par la variation des abscisses :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{13 - 1}{4 - (-2)} = \frac{12}{6} = 2.$$
On vérifie que la droite d'équation $y = 2x + 5$ passe bien par $A$ ($2 \times (-2) + 5 = 1$) et par $B$ ($2 \times 4 + 5 = 13$).

**Réponse finale :** $2$.`,
      difficulty: 1,
      skills: ["Pente", "Équation réduite"],
    },
    {
      title: "Équation d'une droite horizontale",
      prompt: r`Donner l'équation réduite de la droite horizontale passant par le point $A(3\,;\,-5)$, sous la forme $y = \dots$.`,
      type: "short",
      answer: { type: "short", accepted: ["y=-5", "y = -5", "y=-5,0", "y = -5,0"] },
      hint: "Une droite horizontale a pour coefficient directeur $0$ : tous ses points ont la même ordonnée.",
      solution: r`Une droite horizontale a une équation de la forme $y = k$ : tous ses points ont la même ordonnée. Comme elle passe par $A(3\,;\,-5)$, on a $k = -5$. Son équation réduite est donc $y = 0 \times x - 5$, c'est-à-dire $y = -5$. On vérifie que $A$ appartient bien à cette droite : son ordonnée vaut $-5$.

**Réponse finale :** $y = -5$.`,
      difficulty: 1,
      skills: ["Équation réduite", "Droite horizontale"],
    },
    {
      title: "Points sur une droite",
      prompt: r`Parmi les points suivants, lesquels appartiennent à la droite d'équation $y = 3x - 2$ ?`,
      type: "multi",
      options: [
        r`$A(0\,;\,-2)$`,
        r`$B(1\,;\,1)$`,
        r`$C(2\,;\,4)$`,
        r`$D(-1\,;\,-4)$`,
        r`$E(2\,;\,5)$`,
      ],
      answer: { type: "multi", correct: [0, 1, 2] },
      hint: "Remplace x par l'abscisse du point et vérifie que le résultat est bien l'ordonnée du point.",
      solution: r`Un point $M(x\,;\,y)$ appartient à la droite si et seulement si $y = 3x - 2$. Testons chaque point :
- $A(0\,;\,-2)$ : $3 \times 0 - 2 = -2$, donc $A$ appartient à la droite.
- $B(1\,;\,1)$ : $3 \times 1 - 2 = 1$, donc $B$ appartient à la droite.
- $C(2\,;\,4)$ : $3 \times 2 - 2 = 4$, donc $C$ appartient à la droite.
- $D(-1\,;\,-4)$ : $3 \times (-1) - 2 = -5 \ne -4$, donc $D$ n'appartient pas à la droite.
- $E(2\,;\,5)$ : $3 \times 2 - 2 = 4 \ne 5$, donc $E$ n'appartient pas à la droite.

**Réponse finale :** les points $A$, $B$ et $C$ (réponses 0, 1 et 2).`,
      difficulty: 1,
      skills: ["Équation réduite", "Appartenance"],
    },
    {
      title: "Croisement avec l'axe des abscisses",
      prompt: r`La droite d'équation $y = -2x + 6$ coupe l'axe des abscisses en un point. Quelle est l'abscisse de ce point ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Sur l'axe des abscisses, l'ordonnée est nulle.",
      solution: r`Sur l'axe des abscisses, l'ordonnée est nulle : on résout donc $y = 0$ :
$$-2x + 6 = 0 \iff -2x = -6 \iff x = 3.$$
Le point d'intersection est $(3\,;\,0)$. On vérifie : $-2 \times 3 + 6 = -6 + 6 = 0$.

**Réponse finale :** $3$.`,
      difficulty: 1,
      skills: ["Intersection", "Équation réduite"],
    },
    {
      title: "Droites parallèles",
      prompt: r`La droite $d$ a pour équation $y = 4x - 3$. Laquelle des droites suivantes est strictement parallèle à $d$ ?`,
      type: "qcm",
      options: [
        r`$y = 4x + 7$`,
        r`$y = -4x - 3$`,
        r`$y = \frac14 x - 3$`,
        r`$y = -\frac14 x + 7$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur et des ordonnées à l'origine différentes.",
      solution: r`La droite $d$ a pour coefficient directeur $4$. Une droite qui lui est parallèle doit donc avoir pour équation $y = 4x + b$. Parmi les propositions :
- $y = 4x + 7$ a le même coefficient directeur $4$ et une ordonnée à l'origine $7 \ne -3$ : elle est strictement parallèle à $d$ ;
- $y = -4x - 3$ a pour coefficient directeur $-4$ ;
- $y = \frac14 x - 3$ a pour coefficient directeur $\frac14$ ;
- $y = -\frac14 x + 7$ a pour coefficient directeur $-\frac14$.

**Réponse finale :** $y = 4x + 7$.`,
      difficulty: 2,
      skills: ["Parallélisme", "Équation réduite"],
    },
    {
      title: "Solution d'un système",
      prompt: r`Quel couple $(x\,;\,y)$ est solution du système $\begin{cases} 3x + y = 5 \\ x - 2y = 4 \end{cases}$ ?`,
      type: "qcm",
      options: [
        r`$(2\,;\,-1)$`,
        r`$(-1\,;\,2)$`,
        r`$(2\,;\,1)$`,
        r`$(1\,;\,-2)$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Exprime $y = 5 - 3x$ et remplace dans la deuxième équation.`,
      solution: r`La première équation donne $y = 5 - 3x$. En remplaçant dans la deuxième :
$$x - 2(5 - 3x) = 4 \iff x - 10 + 6x = 4 \iff 7x = 14 \iff x = 2.$$
Alors $y = 5 - 3 \times 2 = 5 - 6 = -1$. Vérifions les deux équations : $3 \times 2 + (-1) = 5$ et $2 - 2 \times (-1) = 4$. Le couple solution est donc $(2\,;\,-1)$.

**Réponse finale :** $(2\,;\,-1)$.`,
      difficulty: 2,
      skills: ["Système", "Substitution"],
    },
    {
      title: "Résoudre par substitution",
      prompt: r`Quelle est l'ordonnée $y$ du couple solution du système $\begin{cases} 3x + 2y = 12 \\ 2x - y = 1 \end{cases}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`La deuxième équation donne $y = 2x - 1$.`,
      solution: r`La deuxième équation s'écrit $y = 2x - 1$. En remplaçant dans la première :
$$3x + 2(2x - 1) = 12 \iff 3x + 4x - 2 = 12 \iff 7x = 14 \iff x = 2.$$
Puis $y = 2 \times 2 - 1 = 3$. Vérifions : $3 \times 2 + 2 \times 3 = 6 + 6 = 12$ et $2 \times 2 - 3 = 1$. Le couple solution est $(2\,;\,3)$.

**Réponse finale :** $y = 3$.`,
      difficulty: 2,
      skills: ["Système", "Substitution"],
    },
    {
      title: "Coordonnées d'un vecteur directeur",
      prompt: r`Soit $d$ la droite d'équation $5x - 2y + 1 = 0$. Donner les coordonnées d'un vecteur directeur de $d$, sous la forme $(x\,;\,y)$.`,
      type: "short",
      answer: { type: "short", accepted: ["(2;5)", "(2 ; 5)", "2;5", "(2,5)", "(2, 5)"] },
      hint: r`Pour $ax + by + c = 0$, le vecteur $(-b\,;\,a)$ est un vecteur directeur.`,
      solution: r`Ici $a = 5$ et $b = -2$. Un vecteur directeur est donc
$$\vec u(-b\,;\,a) = (2\,;\,5).$$
On vérifie qu'il est orthogonal au vecteur normal $\vec n(5\,;\,-2)$ : $5 \times 2 + (-2) \times 5 = 10 - 10 = 0$. Tout vecteur colinéaire à $(2\,;\,5)$ convient aussi.

**Réponse finale :** $(2\,;\,5)$.`,
      difficulty: 2,
      skills: ["Vecteur directeur", "Équation cartésienne"],
    },
    {
      title: "Retrouver l'ordonnée à l'origine",
      prompt: r`La droite $d$ passe par $A(2\,;\,-1)$ et a pour vecteur directeur $\vec u(1\,;\,4)$. Quelle est l'ordonnée à l'origine de $d$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -9, tolerance: 0 },
      hint: r`Le coefficient directeur vaut $m = \frac{4}{1} = 4$. Écris $y = 4x + b$ et utilise le point $A$.`,
      solution: r`Avec le vecteur directeur $\vec u(1\,;\,4)$, le coefficient directeur est
$$m = \frac{4}{1} = 4.$$
L'équation réduite de $d$ est donc de la forme $y = 4x + b$. Comme $A(2\,;\,-1)$ appartient à $d$ :
$$-1 = 4 \times 2 + b \iff -1 = 8 + b \iff b = -9.$$
Ainsi $d : y = 4x - 9$. On vérifie que le vecteur de coordonnées $(1\,;\,4)$ est bien un vecteur directeur : quand $x$ augmente de $1$, $y$ augmente de $4$.

**Réponse finale :** $-9$.`,
      difficulty: 2,
      skills: ["Équation réduite", "Vecteur directeur"],
    },
    {
      title: "Équation réduite par deux points",
      prompt: r`Donner l'équation réduite de la droite passant par $A(-1\,;\,4)$ et $B(3\,;\,0)$, sous la forme $y = ax + b$. Saisir uniquement l'expression $ax + b$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "-x+3", variable: "x" },
      hint: r`Calcule le coefficient directeur $\frac{y_B - y_A}{x_B - x_A}$, puis utilise le point $B$ pour trouver l'ordonnée à l'origine.`,
      solution: r`Le coefficient directeur vaut
$$a = \frac{y_B - y_A}{x_B - x_A} = \frac{0 - 4}{3 - (-1)} = \frac{-4}{4} = -1.$$
Donc $y = -x + b$. Comme $B(3\,;\,0)$ appartient à la droite :
$$0 = -3 + b \iff b = 3.$$
L'équation réduite est $y = -x + 3$. On vérifie avec $A$ : $-(-1) + 3 = 1 + 3 = 4$.

**Réponse finale :** $y = -x + 3$, donc l'expression à saisir est $-x + 3$.`,
      difficulty: 2,
      skills: ["Équation réduite", "Pente"],
    },
    {
      title: "Système linéaire et position des droites",
      prompt: r`Que peut-on dire du système $\begin{cases} 2x - 3y = 5 \\ -4x + 6y = 3 \end{cases}$ ?`,
      type: "qcm",
      options: [
        r`Il admet une unique solution.`,
        r`Il n'admet aucune solution.`,
        r`Il admet exactement deux solutions.`,
        r`Il admet une infinité de solutions.`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Multiplie la première équation par $-2$ et compare le résultat à la seconde équation.",
      solution: r`Multiplions la première équation par $-2$ :
$$-2(2x - 3y) = -2 \times 5 \iff -4x + 6y = -10.$$
Le système équivaut donc à
$$\begin{cases} -4x + 6y = -10 \\ -4x + 6y = 3 \end{cases}$$
ce qui imposerait $-10 = 3$ : c'est impossible. Géométriquement, les droites $2x - 3y - 5 = 0$ et $-4x + 6y - 3 = 0$ ont des coefficients $(a\,;\,b)$ proportionnels (rapport $-2$) mais des seconds membres qui ne le sont pas : elles sont strictement parallèles.

**Réponse finale :** le système n'admet aucune solution.`,
      difficulty: 3,
      skills: ["Système", "Parallélisme"],
    },
    {
      title: "Intersection et fractions",
      prompt: r`Dans un repère, les droites $d_1 : 3x - 2y + 4 = 0$ et $d_2 : x + 4y - 14 = 0$ se coupent en un point $M$. Quelle est l'abscisse de $M$ ? (Donner la valeur exacte ou un arrondi à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 6 / 7, tolerance: 0.001 },
      hint: r`Exprime $x = 14 - 4y$ grâce à la deuxième équation, puis remplace dans la première.`,
      solution: r`La deuxième équation donne $x = 14 - 4y$. En remplaçant dans la première :
$$3(14 - 4y) - 2y + 4 = 0 \iff 42 - 12y - 2y + 4 = 0 \iff 46 - 14y = 0 \iff y = \frac{46}{14} = \frac{23}{7}.$$
Alors
$$x = 14 - 4 \times \frac{23}{7} = \frac{98}{7} - \frac{92}{7} = \frac{6}{7}.$$
Vérifions dans $d_1$ : $3 \times \frac67 - 2 \times \frac{23}{7} + 4 = \frac{18}{7} - \frac{46}{7} + \frac{28}{7} = 0$. Ainsi $M\left(\frac67\,;\,\frac{23}{7}\right)$.

**Réponse finale :** $x_M = \frac67 \approx 0{,}857$.`,
      difficulty: 3,
      skills: ["Intersection", "Système", "Fractions"],
    },
    {
      title: "Paramètre et système incompatible",
      prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} 2x + 3y = 4 \\ mx - 6y = 1 \end{cases}$ n'admet-il aucune solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: -4, tolerance: 0 },
      hint: "Un système de deux équations à deux inconnues n'a aucune solution lorsque les droites associées sont strictement parallèles : les coefficients (a ; b) sont proportionnels, mais pas les seconds membres.",
      solution: r`Écrivons les équations sous forme cartésienne : $2x + 3y - 4 = 0$ et $mx - 6y - 1 = 0$. Les droites associées sont parallèles (ou confondues) lorsque leurs couples de coefficients $(a\,;\,b)$ sont proportionnels, c'est-à-dire lorsque le déterminant est nul :
$$\begin{vmatrix} 2 & 3 \\ m & -6 \end{vmatrix} = 2 \times (-6) - 3m = -12 - 3m = 0 \iff m = -4.$$
Vérifions que pour $m = -4$ les droites ne sont pas confondues : la seconde équation devient $-4x - 6y = 1$. En multipliant la première équation par $-2$, on obtient $-4x - 6y = -8$. Les deux équations imposeraient $-8 = 1$, ce qui est impossible : le système n'a donc aucune solution.

**Réponse finale :** $m = -4$.`,
      difficulty: 3,
      skills: ["Système", "Paramètre", "Parallélisme"],
    },
    {
      title: "Vraies affirmations sur les droites",
      prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si deux droites ont le même coefficient directeur, alors elles sont parallèles.`,
        r`Deux droites parallèles ont nécessairement la même ordonnée à l'origine.`,
        r`Le vecteur $(2\,;\,-3)$ est un vecteur directeur de la droite d'équation $3x + 2y - 1 = 0$.`,
        r`Les droites d'équations $y = 2x + 1$ et $y = 2x + 3$ sont sécantes.`,
        r`Le point $(1\,;\,2)$ appartient à la droite d'équation $2x - y = 0$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`Pour l'affirmation 3, rappelle qu'un vecteur directeur de $ax + by + c = 0$ est $(-b\,;\,a)$. Pour l'affirmation 5, remplace $x$ et $y$ par les coordonnées du point.`,
      solution: r`Analysons chaque affirmation.
- **Affirmation 1 (vraie).** Deux droites qui ont le même coefficient directeur ont la même direction : elles sont parallèles (éventuellement confondues).
- **Affirmation 2 (fausse).** Par exemple $y = 2x + 1$ et $y = 2x + 3$ sont parallèles mais leurs ordonnées à l'origine $1$ et $3$ sont différentes.
- **Affirmation 3 (vraie).** Pour $3x + 2y - 1 = 0$, on a $a = 3$ et $b = 2$, donc $\vec u(-b\,;\,a) = (-2\,;\,3)$ est un vecteur directeur. Or $(2\,;\,-3) = -1 \times (-2\,;\,3)$ : il est colinéaire à $\vec u$, donc c'est aussi un vecteur directeur.
- **Affirmation 4 (fausse).** Les deux droites ont le même coefficient directeur $2$ mais des ordonnées à l'origine différentes ($1 \ne 3$) : elles sont strictement parallèles et ne se coupent pas.
- **Affirmation 5 (vraie).** $2 \times 1 - 2 = 2 - 2 = 0$, donc le point $(1\,;\,2)$ vérifie l'équation et appartient à la droite.

**Réponse finale :** les affirmations 0, 2 et 4.`,
      difficulty: 3,
      skills: ["Équation de droite", "Vecteur directeur", "Parallélisme"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-fonctions": [
    {
      title: "Image d'un nombre négatif",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 3x$. Que vaut $f(-1)$ ?`,
      type: "qcm",
      options: [
        r`$4$`,
        r`$-4$`,
        r`$-2$`,
        r`$2$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$(-1)^2 = 1$ et $-3 \times (-1) = +3$.`,
      solution: r`On remplace $x$ par $-1$ en gardant les parenthèses :
$$f(-1) = (-1)^2 - 3 \times (-1) = 1 + 3 = 4.$$
L'erreur classique consiste à écrire $-3 \times (-1) = -3$, ce qui donnerait $-2$ : le produit de deux nombres négatifs est positif.

**Réponse finale :** $f(-1) = 4$.`,
      difficulty: 1,
      skills: ["Image", "Calcul de valeurs"],
    },
    {
      title: "Calculer l'image de -2",
      prompt: r`Soit $f(x) = 3x^2 - 5x + 1$. Quelle est l'image de $-2$ par $f$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 23, tolerance: 0 },
      hint: r`Remplace $x$ par $-2$ en mettant $-2$ entre parenthèses : $f(-2) = 3 \times (-2)^2 - 5 \times (-2) + 1$.`,
      solution: r`On calcule en respectant les priorités :
$$f(-2) = 3 \times (-2)^2 - 5 \times (-2) + 1 = 3 \times 4 + 10 + 1 = 12 + 10 + 1 = 23.$$
On vérifie que $(-2)^2 = 4$ (le carré d'un négatif est positif) et que $-5 \times (-2) = +10$.

**Réponse finale :** $f(-2) = 23$.`,
      difficulty: 1,
      skills: ["Image"],
    },
    {
      title: "Antécédent par une fonction affine",
      prompt: r`Soit $f(x) = 5x - 3$. Quel est l'antécédent de $12$ par $f$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Chercher l'antécédent de 12 revient à résoudre f(x) = 12.",
      solution: r`On résout l'équation $f(x) = 12$ :
$$5x - 3 = 12 \iff 5x = 15 \iff x = 3.$$
Vérification : $f(3) = 5 \times 3 - 3 = 15 - 3 = 12$. L'antécédent de $12$ par $f$ est donc $3$.

**Réponse finale :** $3$.`,
      difficulty: 1,
      skills: ["Antécédent", "Équations"],
    },
    {
      title: "Ensemble de définition d'une racine",
      prompt: r`Quel est l'ensemble de définition de la fonction $f(x) = \sqrt{x+4}$ ? Donner la réponse sous forme d'intervalle.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["[-4;+∞[", "[-4; +∞[", "[-4 ; +∞[", "[-4;+infini[", "[-4; +infini[", "[-4 ; +infini[", "[-4, +∞["],
      },
      hint: "Sous une racine carrée, l'expression doit être positive ou nulle : résous x + 4 ≥ 0.",
      solution: r`La racine carrée $\sqrt{x+4}$ existe si et seulement si l'expression sous la racine est positive ou nulle :
$$x + 4 \ge 0 \iff x \ge -4.$$
L'ensemble de définition est donc l'intervalle $[-4\,;\,+\infty[$ : il est fermé en $-4$ (la racine vaut alors $0$) et ouvert en $+\infty$.

**Réponse finale :** $D_f = [-4\,;\,+\infty[$.`,
      difficulty: 1,
      skills: ["Ensemble de définition", "Racine carrée"],
    },
    {
      title: "Reconnaître une courbe de référence",
      prompt: r`Quelle est la nature de la courbe représentative de la fonction racine carrée $x \mapsto \sqrt x$ ?`,
      type: "qcm",
      options: [
        r`Une demi-parabole d'axe horizontal`,
        r`Une parabole complète`,
        r`Une hyperbole`,
        r`Une droite`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "La fonction racine carrée n'est définie que sur [0 ; +∞[ : la courbe ne comporte qu'une moitié de parabole.",
      solution: r`Pour $x \ge 0$, l'égalité $y = \sqrt x$ équivaut à $x = y^2$ avec $y \ge 0$. L'ensemble des points obtenus est donc la moitié de la parabole d'équation $x = y^2$ située dans le demi-plan $y \ge 0$. Son axe de symétrie est l'axe des abscisses et son sommet est l'origine : c'est une demi-parabole d'axe horizontal.

**Réponse finale :** une demi-parabole d'axe horizontal.`,
      difficulty: 1,
      skills: ["Fonctions de référence", "Racine carrée"],
    },
    {
      title: "Définition d'une racine carrée",
      prompt: r`Quel est l'ensemble de définition de la fonction $f(x) = \sqrt{5 - 2x}$ ?`,
      type: "qcm",
      options: [
        r`$]-\infty\,;\,\frac52]$`,
        r`$[\frac52\,;\,+\infty[$`,
        r`$]-\infty\,;\,-\frac52]$`,
        r`$\mathbb{R}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`L'expression sous la racine doit être positive ou nulle : $5 - 2x \ge 0$. En divisant par $-2$, on change le sens de l'inégalité.`,
      solution: r`La fonction est définie lorsque l'expression sous la racine est positive ou nulle :
$$5 - 2x \ge 0 \iff -2x \ge -5 \iff x \le \frac52,$$
car on divise par $-2 < 0$ en changeant le sens de l'inégalité. L'ensemble de définition est donc $D_f = ]-\infty\,;\,\frac52]$. La borne $\frac52$ est incluse car $5 - 2 \times \frac52 = 0$ et $\sqrt 0$ existe.

**Réponse finale :** $D_f = ]-\infty\,;\,\frac52]$.`,
      difficulty: 2,
      skills: ["Ensemble de définition", "Inéquations"],
    },
    {
      title: "Antécédents par un trinôme",
      prompt: r`Soit $g(x) = x^2 - 2x$. Quel est le plus grand antécédent de $8$ par $g$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Résous $g(x) = 8$, c'est-à-dire $x^2 - 2x - 8 = 0$. Remarque que $4$ est une solution évidente, puis factorise par $(x-4)$.`,
      solution: r`On résout $g(x) = 8$ :
$$x^2 - 2x = 8 \iff x^2 - 2x - 8 = 0.$$
Or $(x - 4)(x + 2) = x^2 + 2x - 4x - 8 = x^2 - 2x - 8$. L'équation équivaut donc à $x - 4 = 0$ ou $x + 2 = 0$, d'où $x = 4$ ou $x = -2$. Les antécédents de $8$ sont $-2$ et $4$ ; le plus grand est $4$. Vérification : $g(4) = 16 - 8 = 8$ et $g(-2) = 4 + 4 = 8$.

**Réponse finale :** $4$.`,
      difficulty: 2,
      skills: ["Antécédent", "Équation produit", "Factorisation"],
    },
    {
      title: "Résoudre f(x) = 9",
      prompt: r`Soit $f(x) = (x+2)^2$. Quel est le plus petit réel $x$ tel que $f(x) = 9$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -5, tolerance: 0 },
      hint: r`$f(x) = 9$ équivaut à $(x+2)^2 = 9$, donc $x + 2 = 3$ ou $x + 2 = -3$.`,
      solution: r`On résout $(x+2)^2 = 9$. Les deux nombres dont le carré vaut $9$ sont $3$ et $-3$, donc
$$x + 2 = 3 \quad\text{ou}\quad x + 2 = -3,$$
c'est-à-dire $x = 1$ ou $x = -5$. Le plus petit des deux antécédents est $-5$. Vérification : $f(-5) = (-3)^2 = 9$ et $f(1) = 3^2 = 9$.

**Réponse finale :** $-5$.`,
      difficulty: 2,
      skills: ["Antécédent", "Équation carrée"],
    },
    {
      title: "Point sur une courbe",
      prompt: r`Le point $A(2\,;\,-3)$ appartient-il à la courbe représentative de la fonction $f(x) = x^2 - 4x + 1$ ? Répondre par « oui » ou « non ».`,
      type: "short",
      answer: { type: "short", accepted: ["oui", "oui il appartient", "oui elle appartient", "oui appartient", "il appartient", "elle appartient"] },
      hint: r`Le point $A(2\,;\,-3)$ est sur la courbe si et seulement si $f(2) = -3$.`,
      solution: r`Le point $A(2\,;\,-3)$ appartient à la courbe de $f$ si et seulement si son ordonnée est l'image de son abscisse, c'est-à-dire $f(2) = -3$. Calculons :
$$f(2) = 2^2 - 4 \times 2 + 1 = 4 - 8 + 1 = -3.$$
L'égalité est vérifiée : le point $A$ appartient à la courbe de $f$.

**Réponse finale :** oui.`,
      difficulty: 2,
      skills: ["Courbe représentative", "Image"],
    },
    {
      title: "Points de la courbe d'une fonction",
      prompt: r`Soit $f(x) = x^2 - 2x$. Parmi les points suivants, lesquels appartiennent à la courbe représentative de $f$ ?`,
      type: "multi",
      options: [
        r`$A(1\,;\,-1)$`,
        r`$B(2\,;\,1)$`,
        r`$C(-1\,;\,3)$`,
        r`$D(3\,;\,4)$`,
        r`$E(0\,;\,0)$`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: "Un point $M(x\\,;\\,y)$ appartient à la courbe de $f$ si et seulement si $y = f(x)$.",
      solution: r`Un point $M(x\,;\,y)$ appartient à la courbe de $f$ si et seulement si $y = f(x)$. Calculons l'image de chaque abscisse :
- $f(1) = 1 - 2 = -1$ : donc $A(1\,;\,-1)$ appartient à la courbe.
- $f(2) = 4 - 4 = 0 \ne 1$ : donc $B(2\,;\,1)$ n'appartient pas à la courbe.
- $f(-1) = 1 + 2 = 3$ : donc $C(-1\,;\,3)$ appartient à la courbe.
- $f(3) = 9 - 6 = 3 \ne 4$ : donc $D(3\,;\,4)$ n'appartient pas à la courbe.
- $f(0) = 0$ : donc $E(0\,;\,0)$ appartient à la courbe.

**Réponse finale :** les points $A$, $C$ et $E$ (réponses 0, 2 et 4).`,
      difficulty: 2,
      skills: ["Courbe représentative", "Image"],
    },
    {
      title: "Factoriser avec une identité",
      prompt: r`Soit $f(x) = (x-2)^2 - 9$. Factoriser $f(x)$ et saisir le résultat sous la forme d'un produit de deux facteurs du type $(x-a)(x-b)$.`,
      type: "expression",
      answer: { type: "expression", expected: "(x-5)(x+1)", variable: "x" },
      hint: r`Reconnais une différence de deux carrés : $A^2 - B^2 = (A-B)(A+B)$ avec $A = x-2$ et $B = 3$.`,
      solution: r`On reconnaît une différence de deux carrés :
$$f(x) = (x-2)^2 - 3^2 = \bigl((x-2) - 3\bigr)\bigl((x-2) + 3\bigr) = (x-5)(x+1).$$
On vérifie en développant : $(x-5)(x+1) = x^2 + x - 5x - 5 = x^2 - 4x - 5$, et $(x-2)^2 - 9 = x^2 - 4x + 4 - 9 = x^2 - 4x - 5$.

**Réponse finale :** $f(x) = (x-5)(x+1)$, donc l'expression à saisir est $(x-5)(x+1)$.`,
      difficulty: 2,
      skills: ["Factorisation", "Identités remarquables"],
    },
    {
      title: "Antécédents égaux",
      prompt: r`Soit $f(x) = x^2 - 2x + 3$. Pour quels réels $x$ a-t-on $f(x) = f(-1)$ ?`,
      type: "qcm",
      options: [
        r`$x = -1$ ou $x = 3$`,
        r`$x = 1$ ou $x = 3$`,
        r`$x = -1$ seulement`,
        r`$x = 3$ seulement`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $f(-1) = 6$, puis résous $x^2 - 2x + 3 = 6$, soit $x^2 - 2x - 3 = 0$. Remarque que $x = -1$ est forcément solution.`,
      solution: r`Calculons d'abord $f(-1)$ :
$$f(-1) = (-1)^2 - 2 \times (-1) + 3 = 1 + 2 + 3 = 6.$$
L'équation $f(x) = f(-1)$ devient
$$x^2 - 2x + 3 = 6 \iff x^2 - 2x - 3 = 0.$$
Or $(x - 3)(x + 1) = x^2 + x - 3x - 3 = x^2 - 2x - 3$. Donc $x = 3$ ou $x = -1$. Vérification : $f(3) = 9 - 6 + 3 = 6$.

**Réponse finale :** $x = -1$ ou $x = 3$.`,
      difficulty: 3,
      skills: ["Antécédent", "Équation du second degré", "Factorisation"],
    },
    {
      title: "Équation rationnelle sans solution",
      prompt: r`Soit $f(x) = \frac{2x - 3}{x + 1}$, définie sur $\mathbb{R} \setminus \{-1\}$. Combien de réels $x$ vérifient $f(x) = x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0, tolerance: 0 },
      hint: r`Pour $x \ne -1$, $f(x) = x$ équivaut à $2x - 3 = x(x+1)$. Développe et calcule le discriminant du trinôme obtenu.`,
      solution: r`Pour $x \ne -1$, l'équation $f(x) = x$ équivaut à
$$\frac{2x - 3}{x + 1} = x \iff 2x - 3 = x(x + 1) \iff 2x - 3 = x^2 + x.$$
En regroupant dans le membre de droite :
$$x^2 + x - 2x + 3 = 0 \iff x^2 - x + 3 = 0.$$
Le discriminant de ce trinôme vaut $\Delta = (-1)^2 - 4 \times 1 \times 3 = 1 - 12 = -11 < 0$. Le trinôme ne s'annule jamais, donc l'équation n'admet aucune solution réelle (et la valeur interdite $-1$ n'intervient pas).

**Réponse finale :** $0$ solution.`,
      difficulty: 3,
      skills: ["Fonction rationnelle", "Équation", "Discriminant"],
    },
    {
      title: "Vraies affirmations sur les fonctions",
      prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Un réel peut avoir plusieurs antécédents par une fonction.`,
        r`L'image d'un réel par une fonction est toujours unique.`,
        r`Pour la fonction carré, tout réel positif ou nul admet exactement deux antécédents.`,
        r`Le point $(3\,;\,2)$ appartient à la courbe de $f$ si et seulement si $f(3) = 2$.`,
        r`La fonction inverse $x \mapsto \frac1x$ est définie en $0$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: "Une fonction associe à chaque réel de son ensemble de définition une seule image, mais une valeur peut avoir zéro, un ou plusieurs antécédents.",
      solution: r`Analysons chaque affirmation.
- **Affirmation 1 (vraie).** Par exemple, avec $f(x) = x^2$, le réel $9$ admet deux antécédents : $-3$ et $3$. Un réel peut donc avoir plusieurs antécédents.
- **Affirmation 2 (vraie).** C'est la définition d'une fonction : à chaque réel de son ensemble de définition, elle associe un unique réel.
- **Affirmation 3 (fausse).** Pour $x \mapsto x^2$, un réel strictement positif $y$ admet bien deux antécédents $\sqrt y$ et $-\sqrt y$, mais $0$ n'en admet qu'un seul : $0$.
- **Affirmation 4 (vraie).** Par définition, le point $M(3\,;\,2)$ appartient à la courbe de $f$ lorsque son ordonnée est l'image de son abscisse, donc lorsque $f(3) = 2$.
- **Affirmation 5 (fausse).** La fonction inverse n'est pas définie en $0$ : son ensemble de définition est $\mathbb{R} \setminus \{0\}$.

**Réponse finale :** les affirmations 0, 1 et 3.`,
      difficulty: 3,
      skills: ["Définitions", "Antécédents", "Courbe", "Fonction inverse"],
    },
    {
      title: "Inéquation x² < 2x+3",
      prompt: r`Combien d'entiers relatifs $x$ vérifient l'inégalité $x^2 < 2x + 3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Tout passe dans le membre de gauche : $x^2 - 2x - 3 < 0$. Factorise, puis fais un tableau de signes.`,
      solution: r`On ramène tout dans le membre de gauche :
$$x^2 < 2x + 3 \iff x^2 - 2x - 3 < 0.$$
Or $x^2 - 2x - 3 = (x - 3)(x + 1)$. Les racines sont $-1$ et $3$, et le produit est négatif entre les racines, donc
$$x^2 - 2x - 3 < 0 \iff x \in ]-1\,;\,3[.$$
Les entiers relatifs de cet intervalle sont $0$, $1$ et $2$ : il y en a $3$. Vérification : pour $x = 0$, $0 < 3$ ; pour $x = 1$, $1 < 5$ ; pour $x = 2$, $4 < 7$ ; pour $x = -1$ ou $x = 3$, il y a égalité, et pour $x = 4$, $16 < 11$ est faux.

**Réponse finale :** $3$.`,
      difficulty: 3,
      skills: ["Inéquation", "Tableau de signes", "Entiers"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-variations": [
    {
      title: "Variations d'une fonction affine",
      prompt: r`Quel est le sens de variation de la fonction $f(x) = -3x + 5$ sur $\mathbb{R}$ ?`,
      type: "qcm",
      options: [
        r`$f$ est décroissante sur $\mathbb{R}$.`,
        r`$f$ est croissante sur $\mathbb{R}$.`,
        r`$f$ est constante sur $\mathbb{R}$.`,
        r`$f$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Pour une fonction affine $ax + b$, le sens de variation dépend du signe de $a$.",
      solution: r`La fonction affine $f(x) = ax + b$ avec $a = -3 < 0$ est décroissante sur $\mathbb{R}$. En effet, si $x_1 < x_2$, alors $-3x_1 > -3x_2$ (on multiplie par un nombre négatif en changeant le sens), donc en ajoutant $5$ :
$$f(x_1) = -3x_1 + 5 > -3x_2 + 5 = f(x_2).$$

**Réponse finale :** $f$ est décroissante sur $\mathbb{R}$.`,
      difficulty: 1,
      skills: ["Sens de variation", "Fonction affine"],
    },
    {
      title: "Maximum d'une parabole",
      prompt: r`Quel est le maximum sur $\mathbb{R}$ de la fonction $f(x) = 7 - (x+2)^2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7, tolerance: 0 },
      hint: r`$(x+2)^2 \ge 0$, donc $-(x+2)^2 \le 0$.`,
      solution: r`Pour tout réel $x$, un carré est positif ou nul :
$$(x+2)^2 \ge 0,$$
donc, en multipliant par $-1$ et en ajoutant $7$ :
$$f(x) = 7 - (x+2)^2 \le 7.$$
L'égalité est atteinte lorsque $(x+2)^2 = 0$, c'est-à-dire $x = -2$. La fonction admet donc un maximum égal à $7$, atteint en $x = -2$.

**Réponse finale :** $7$.`,
      difficulty: 1,
      skills: ["Maximum", "Forme canonique"],
    },
    {
      title: "Abscisse du minimum",
      prompt: r`La fonction $f(x) = 2(x-3)^2 + 1$ admet un minimum sur $\mathbb{R}$. Pour quelle valeur de $x$ ce minimum est-il atteint ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`$(x-3)^2$ est minimal lorsque $x - 3 = 0$.`,
      solution: r`Pour tout réel $x$, $(x-3)^2 \ge 0$, avec égalité si et seulement si $x - 3 = 0$, c'est-à-dire $x = 3$. Ainsi
$$f(x) = 2(x-3)^2 + 1 \ge 1,$$
et l'égalité est atteinte en $x = 3$ : $f(3) = 1$. Le minimum vaut $1$ et il est atteint pour $x = 3$.

**Réponse finale :** $x = 3$.`,
      difficulty: 1,
      skills: ["Minimum", "Forme canonique"],
    },
    {
      title: "Sens de variation de la racine carrée",
      prompt: r`La fonction $f(x) = \sqrt x$ est définie sur $[0\,;\,+\infty[$. Quel est son sens de variation sur cet intervalle ? Répondre par « croissante » ou « décroissante ».`,
      type: "short",
      answer: { type: "short", accepted: ["croissante", "strictement croissante"] },
      hint: r`Pour $0 \le a < b$, compare $\sqrt a$ et $\sqrt b$ en élevant au carré.`,
      solution: r`Soient $a$ et $b$ deux réels tels que $0 \le a < b$. Alors $b - a > 0$ et
$$(\sqrt b)^2 - (\sqrt a)^2 = b - a > 0.$$
Comme $\sqrt a$ et $\sqrt b$ sont positifs ou nuls, la différence de leurs carrés est du même signe que $\sqrt b - \sqrt a$ : ainsi $\sqrt b - \sqrt a > 0$, donc $\sqrt a < \sqrt b$. La fonction racine carrée est donc croissante (strictement) sur $[0\,;\,+\infty[$.

**Réponse finale :** croissante.`,
      difficulty: 1,
      skills: ["Sens de variation", "Racine carrée"],
    },
    {
      title: "Lire un tableau de variations",
      prompt: r`On considère une fonction $f$ définie sur $\mathbb{R}$, dont le tableau de variations indique que : $f$ est croissante sur $]-\infty\,;\,1]$, on a $f(1) = 2$, puis $f$ est décroissante sur $[1\,;\,+\infty[$. Que peut-on affirmer ?`,
      type: "qcm",
      options: [
        r`$f$ admet un maximum égal à $2$, atteint en $x = 1$.`,
        r`$f$ admet un minimum égal à $2$, atteint en $x = 1$.`,
        r`$f$ est croissante sur $\mathbb{R}$.`,
        r`$f$ admet un maximum égal à $1$, atteint en $x = 2$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Une flèche montante puis une flèche descendante annoncent un maximum au niveau du sommet du tableau.",
      solution: r`Le tableau de variations décrit une flèche montante sur $]-\infty\,;\,1]$ puis une flèche descendante sur $[1\,;\,+\infty[$. Si $x \le 1$, la croissance donne $f(x) \le f(1) = 2$. Si $x \ge 1$, la décroissance donne encore $f(x) \le f(1) = 2$. Ainsi $f(x) \le 2$ pour tout réel $x$, avec égalité en $x = 1$ : la fonction admet un maximum égal à $2$, atteint en $x = 1$.

**Réponse finale :** $f$ admet un maximum égal à $2$, atteint en $x = 1$.`,
      difficulty: 1,
      skills: ["Tableau de variations", "Extremums"],
    },
    {
      title: "Minimum d'un trinôme décalé",
      prompt: r`Quelle est la valeur minimale sur $\mathbb{R}$ de $f(x) = x^2 + 6x + 5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -4, tolerance: 0 },
      hint: r`Mets $f$ sous forme canonique : $x^2 + 6x$ est le début du développement de $(x+3)^2 = x^2 + 6x + 9$.`,
      solution: r`On écrit $x^2 + 6x$ comme le début du carré $(x+3)^2$ :
$$f(x) = x^2 + 6x + 5 = \bigl(x^2 + 6x + 9\bigr) - 9 + 5 = (x+3)^2 - 4.$$
Pour tout réel $x$, $(x+3)^2 \ge 0$, donc $f(x) \ge -4$. L'égalité est atteinte lorsque $x + 3 = 0$, c'est-à-dire $x = -3$ : $f(-3) = 9 - 18 + 5 = -4$. Le minimum de $f$ sur $\mathbb{R}$ vaut donc $-4$.

**Réponse finale :** $-4$.`,
      difficulty: 2,
      skills: ["Forme canonique", "Minimum"],
    },
    {
      title: "Variations d'une fonction du second degré",
      prompt: r`Quel est le sens de variation de la fonction $f(x) = (x+1)^2 - 3$ sur $\mathbb{R}$ ?`,
      type: "qcm",
      options: [
        r`$f$ est décroissante sur $]-\infty\,;\,-1]$ et croissante sur $[-1\,;\,+\infty[$.`,
        r`$f$ est croissante sur $]-\infty\,;\,-1]$ et décroissante sur $[-1\,;\,+\infty[$.`,
        r`$f$ est croissante sur $\mathbb{R}$.`,
        r`$f$ est décroissante sur $\mathbb{R}$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Pose $X = x + 1$ et utilise le sens de variation de $X \mapsto X^2$ : décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.`,
      solution: r`Posons $X = x + 1$, de sorte que $f(x) = X^2 - 3$.
- Si $x \le -1$, alors $X = x + 1 \le 0$. Or $X \mapsto X^2$ est décroissante sur $]-\infty\,;\,0]$ : quand $x$ augmente, $X$ augmente vers $0$ et $X^2$ diminue. Donc $f$ est décroissante sur $]-\infty\,;\,-1]$.
- Si $x \ge -1$, alors $X \ge 0$, et $X \mapsto X^2$ est croissante sur $[0\,;\,+\infty[$ : donc $f$ est croissante sur $[-1\,;\,+\infty[$.
Le minimum vaut $f(-1) = -3$.

**Réponse finale :** $f$ est décroissante sur $]-\infty\,;\,-1]$ et croissante sur $[-1\,;\,+\infty[$.`,
      difficulty: 2,
      skills: ["Sens de variation", "Forme canonique"],
    },
    {
      title: "Inéquation et carré nul",
      prompt: r`Soit $f(x) = x^2 - 4x + 7$. Quel est l'unique réel $x$ solution de l'inéquation $f(x) \le 3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`$f(x) \le 3$ équivaut à $x^2 - 4x + 4 \le 0$. Reconnais un carré parfait.`,
      solution: r`On ramène tout dans le membre de gauche :
$$f(x) \le 3 \iff x^2 - 4x + 7 \le 3 \iff x^2 - 4x + 4 \le 0 \iff (x-2)^2 \le 0.$$
Or un carré est toujours positif ou nul. L'inégalité $(x-2)^2 \le 0$ n'est donc possible que si $(x-2)^2 = 0$, c'est-à-dire $x = 2$. Vérification : $f(2) = 4 - 8 + 7 = 3 \le 3$.

**Réponse finale :** $x = 2$.`,
      difficulty: 2,
      skills: ["Inéquation", "Forme canonique", "Carré parfait"],
    },
    {
      title: "Inéquation x² ≥ 9",
      prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $x^2 \ge 9$ et donner l'ensemble des solutions sous forme de réunion d'intervalles.`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "]-∞;-3] ∪ [3;+∞[",
          "]-∞;-3] U [3;+∞[",
          "]-infini;-3] U [3;+infini[",
          "]−∞;−3]∪[3;+∞[",
          "x <= -3 ou x >= 3",
          "x ≤ -3 ou x ≥ 3",
          "x ≤ −3 ou x ≥ 3",
          "S = ]-∞;-3] ∪ [3;+∞[",
          "S = ]−∞;−3]∪[3;+∞[",
        ],
      },
      hint: r`$x^2 \ge 9$ équivaut à $x^2 - 9 \ge 0$, soit $(x-3)(x+3) \ge 0$. Fais un tableau de signes.`,
      solution: r`On factorise :
$$x^2 \ge 9 \iff x^2 - 9 \ge 0 \iff (x-3)(x+3) \ge 0.$$
Le produit $(x-3)(x+3)$ s'annule en $-3$ et $3$ ; il est du signe de $+$ à l'extérieur des racines et du signe de $-$ entre les racines (coefficient $1 > 0$ devant $x^2$). Donc
$$(x-3)(x+3) \ge 0 \iff x \le -3 \text{ ou } x \ge 3.$$
L'ensemble des solutions est $S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$. Vérification : pour $x = 4$, $16 \ge 9$ ; pour $x = -4$, $16 \ge 9$ ; pour $x = 0$, $0 \ge 9$ est faux.

**Réponse finale :** $S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$.`,
      difficulty: 2,
      skills: ["Inéquation", "Tableau de signes", "Fonction carré"],
    },
    {
      title: "Fonctions décroissantes",
      prompt: r`Parmi les fonctions suivantes, lesquelles sont décroissantes sur $]0\,;\,+\infty[$ ?`,
      type: "multi",
      options: [
        r`$x \mapsto -2x + 1$`,
        r`$x \mapsto \frac1x$`,
        r`$x \mapsto \sqrt x$`,
        r`$x \mapsto x^2$`,
        r`$x \mapsto (x-1)^2$`,
      ],
      answer: { type: "multi", correct: [0, 1] },
      hint: r`Pour une affine, regarde le signe du coefficient de $x$. Pour les fonctions de référence, rappelle-toi les variations de $x^2$, de $\frac1x$ et de $\sqrt x$ sur $]0\,;\,+\infty[$. Pour $(x-1)^2$, le sommet est en $x = 1$.`,
      solution: r`Analysons chaque fonction sur $]0\,;\,+\infty[$.
- **$x \mapsto -2x + 1$ (décroissante).** C'est une fonction affine de coefficient $-2 < 0$ : elle est décroissante sur $\mathbb{R}$, donc sur $]0\,;\,+\infty[$.
- **$x \mapsto \frac1x$ (décroissante).** La fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$.
- **$x \mapsto \sqrt x$ (croissante).** La fonction racine carrée est croissante sur $[0\,;\,+\infty[$.
- **$x \mapsto x^2$ (croissante).** Sur $]0\,;\,+\infty[$, si $0 < a < b$, alors $a^2 < b^2$.
- **$x \mapsto (x-1)^2$ (ni l'une ni l'autre).** Elle est décroissante sur $]0\,;\,1]$ puis croissante sur $[1\,;\,+\infty[$. Contre-exemple pour la décroissance : $0{,}5 < 2$ mais $(0{,}5 - 1)^2 = 0{,}25 < 1 = (2 - 1)^2$.

**Réponse finale :** les fonctions $x \mapsto -2x + 1$ et $x \mapsto \frac1x$ (réponses 0 et 1).`,
      difficulty: 2,
      skills: ["Sens de variation", "Fonctions de référence"],
    },
    {
      title: "Écrire sous forme canonique",
      prompt: r`Soit $f(x) = x^2 - 6x + 5$. Écrire $f(x)$ sous forme canonique $a(x-\alpha)^2 + \beta$ et saisir l'expression obtenue en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "(x-3)^2-4", variable: "x" },
      hint: r`$(x-3)^2 = x^2 - 6x + 9$ : écris $x^2 - 6x + 5 = (x-3)^2 + \text{constante}$.`,
      solution: r`On fait apparaître le début du carré $(x-3)^2 = x^2 - 6x + 9$ :
$$f(x) = x^2 - 6x + 5 = \bigl(x^2 - 6x + 9\bigr) - 9 + 5 = (x-3)^2 - 4.$$
On vérifie en développant : $(x-3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5$.

**Réponse finale :** $f(x) = (x-3)^2 - 4$, donc l'expression à saisir est $(x-3)^2 - 4$.`,
      difficulty: 2,
      skills: ["Forme canonique"],
    },
    {
      title: "Intersection de deux paraboles",
      prompt: r`Soient $f(x) = x^2 + 4x + 1$ et $g(x) = -x^2 + 2x + 5$. Combien de réels $x$ vérifient $f(x) = g(x)$ ?`,
      type: "qcm",
      options: [
        r`$0$`,
        r`$1$`,
        r`$2$`,
        r`Une infinité`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`Écris $f(x) - g(x) = 0$, puis divise par $2$. Tu obtiens $x^2 + x - 2 = 0$, dont $1$ est une racine évidente.`,
      solution: r`L'équation $f(x) = g(x)$ équivaut à
$$x^2 + 4x + 1 = -x^2 + 2x + 5 \iff 2x^2 + 2x - 4 = 0 \iff x^2 + x - 2 = 0.$$
Or $x^2 + x - 2 = (x - 1)(x + 2)$. Les solutions sont donc $x = 1$ et $x = -2$ : il y a $2$ solutions. Vérification : $f(1) = g(1) = 6$ et $f(-2) = g(-2) = -3$.

**Réponse finale :** $2$ solutions ($x = -2$ et $x = 1$).`,
      difficulty: 3,
      skills: ["Équation", "Second degré", "Factorisation"],
    },
    {
      title: "Minimum sur [0;3]",
      prompt: r`Quelle est la valeur minimale de la fonction $f(x) = x^2 - 4x + 1$ sur l'intervalle $[0\,;\,3]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -3, tolerance: 0 },
      hint: r`Mets $f$ sous forme canonique : $f(x) = (x-2)^2 - 3$. Le sommet est en $x = 2$ ; vérifie que $2$ appartient bien à $[0\,;\,3]$.`,
      solution: r`On écrit $f$ sous forme canonique :
$$f(x) = x^2 - 4x + 1 = (x-2)^2 - 4 + 1 = (x-2)^2 - 3.$$
Pour tout réel $x$, $(x-2)^2 \ge 0$, donc $f(x) \ge -3$, avec égalité si et seulement si $x = 2$. Or $2 \in [0\,;\,3]$ : le minimum sur $[0\,;\,3]$ est donc atteint en $x = 2$ et vaut $f(2) = -3$. (Aux bornes : $f(0) = 1$ et $f(3) = -2$, qui sont bien supérieurs à $-3$.)

**Réponse finale :** $-3$.`,
      difficulty: 3,
      skills: ["Minimum", "Forme canonique", "Intervalle"],
    },
    {
      title: "Propriétés des variations",
      prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
      type: "multi",
      options: [
        r`Si $f$ est croissante sur $[1\,;\,4]$ et sur $[4\,;\,7]$, alors $f$ est croissante sur $[1\,;\,7]$.`,
        r`Si $f$ admet un maximum égal à $5$ sur son ensemble de définition, alors $f(x) \le 5$ pour tout $x$ de cet ensemble.`,
        r`Une fonction décroissante sur $]0\,;\,+\infty[$ est nécessairement décroissante sur $\mathbb{R}^*$.`,
        r`La fonction $x \mapsto \frac1x$ est décroissante sur $\mathbb{R}^*$.`,
        r`Si $f$ est décroissante sur un intervalle $I$ et si $a < b$ dans $I$, alors $f(a) \ge f(b)$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: r`Reviens à la définition : $f$ est croissante sur $I$ si $a \le b \implies f(a) \le f(b)$, décroissante si $a \le b \implies f(a) \ge f(b)$. Attention aux réunions d'intervalles pour la fonction inverse.`,
      solution: r`Analysons chaque affirmation.
- **Affirmation 1 (vraie).** Soient $1 \le a < b \le 7$. Si $a$ et $b$ sont tous deux dans $[1\,;\,4]$ ou tous deux dans $[4\,;\,7]$, la croissance sur l'intervalle concerné donne $f(a) \le f(b)$. Sinon $a \le 4 \le b$, et alors $f(a) \le f(4) \le f(b)$ : la fonction est croissante sur $[1\,;\,7]$.
- **Affirmation 2 (vraie).** C'est la définition d'un maximum : la valeur $5$ est un maximum si $f(x) \le 5$ pour tout $x$ de l'ensemble de définition et si cette valeur est atteinte.
- **Affirmation 3 (fausse).** La fonction $x \mapsto \frac1x$ est décroissante sur $]0\,;\,+\infty[$ mais pas sur $\mathbb{R}^*$ : $-1 < 1$ pourtant $\frac1{-1} = -1 < 1 = \frac11$.
- **Affirmation 4 (fausse).** Même contre-exemple : $-1 < 1$ mais $f(-1) = -1 < 1 = f(1)$, donc $f$ n'est pas décroissante sur $\mathbb{R}^*$. Elle est seulement décroissante sur chacun des deux intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$ séparément.
- **Affirmation 5 (vraie).** C'est la définition de la décroissance sur $I$ : pour $a < b$, on a $f(a) \ge f(b)$.

**Réponse finale :** les affirmations 0, 1 et 4.`,
      difficulty: 3,
      skills: ["Sens de variation", "Extremums", "Fonction inverse"],
    },
    {
      title: "Entiers et inéquation produit",
      prompt: r`Combien d'entiers relatifs $x$ vérifient l'inégalité $(x-2)(x+5) \le 0$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "Fais un tableau de signes : le produit est négatif ou nul entre les racines $-5$ et $2$. Compte les entiers de cet intervalle fermé.",
      solution: r`Le produit $(x-2)(x+5)$ s'annule pour $x = 2$ et $x = -5$. Comme le coefficient de $x^2$ vaut $1 > 0$, le produit est positif à l'extérieur des racines et négatif entre elles. Ainsi
$$(x-2)(x+5) \le 0 \iff x \in [-5\,;\,2].$$
Les entiers relatifs de cet intervalle sont $-5, -4, -3, -2, -1, 0, 1, 2$, soit $8$ entiers. Vérification aux bornes : $(2-2)(2+5) = 0$ et $(-5-2)(-5+5) = 0$, donc les bornes conviennent.

**Réponse finale :** $8$.`,
      difficulty: 3,
      skills: ["Inéquation produit", "Tableau de signes", "Entiers"],
    },
  ],
};
