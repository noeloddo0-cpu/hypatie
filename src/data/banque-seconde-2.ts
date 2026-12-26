import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Seconde — banque supplémentaire d'exercices (calcul algébrique, équations et
 * inéquations, vecteurs et coordonnées). 15 exercices par chapitre :
 * 5 de difficulté 1, 6 de difficulté 2, 4 de difficulté 3.
 */
export const banqueSeconde2: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "2nde-calcul": [
    {
      title: "Puissance ou parenthèse",
      prompt: r`Que vaut $-3^4$ ?`,
      type: "qcm",
      options: [r`$-81$`, r`$81$`, r`$-12$`, r`$12$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`L'exposant ne porte que sur le $3$ : le signe moins s'applique après le calcul de la puissance.`,
      solution: r`Dans $-3^4$, la puissance est prioritaire sur le signe moins :
$$-3^4 = -(3 \times 3 \times 3 \times 3) = -81.$$
Attention, $(-3)^4 = 81$ car c'est alors le nombre $-3$ tout entier qui est élevé à la puissance $4$. La bonne réponse est donc $-81$.`,
      difficulty: 1,
      skills: ["Puissances", "Priorités opératoires"],
    },
    {
      title: "Puissance négative d'une fraction",
      prompt: r`Calculer $\left(\frac{2}{3}\right)^{-2}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 2.25, tolerance: 0.001 },
      hint: r`$a^{-n} = \frac{1}{a^n}$ pour $a \ne 0$ : commence par élever la fraction au carré, puis prends l'inverse.`,
      solution: r`$\left(\frac{2}{3}\right)^{-2} = \frac{1}{\left(\frac{2}{3}\right)^2} = \frac{1}{\frac{4}{9}} = \frac{9}{4} = 2{,}25$.`,
      difficulty: 1,
      skills: ["Puissances", "Fractions"],
    },
    {
      title: "Réduire la racine carrée de 75",
      prompt: r`Écrire $\sqrt{75}$ sous la forme $a\sqrt{b}$, où $a$ et $b$ sont des entiers, $b > 1$ étant le plus petit possible. Donner la réponse sous la forme a sqrt(b), par exemple 2sqrt5.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["5sqrt3", "5 sqrt3", "5 sqrt 3", "5sqrt 3", "5sqrt(3)", "5 sqrt(3)"],
      },
      hint: r`Cherche le plus grand carré parfait qui divise $75$ : $75 = 25 \times 3$.`,
      solution: r`$75 = 25 \times 3$, donc
$$\sqrt{75} = \sqrt{25 \times 3} = \sqrt{25} \times \sqrt{3} = 5\sqrt{3}.$$
La réponse est 5sqrt3.`,
      difficulty: 1,
      skills: ["Racines carrées", "Simplification"],
    },
    {
      title: "Vraies égalités avec des racines",
      prompt: r`Parmi les égalités suivantes, cocher toutes celles qui sont vraies.`,
      type: "multi",
      options: [
        r`$\sqrt{16 \times 9} = \sqrt{16} \times \sqrt{9}$`,
        r`$\sqrt{4 + 9} = \sqrt{4} + \sqrt{9}$`,
        r`$(\sqrt{7})^2 = 7$`,
        r`$\sqrt{(-7)^2} = -7$`,
        r`$\sqrt{\frac{16}{25}} = \frac{4}{5}$`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`$\sqrt{ab} = \sqrt{a}\sqrt{b}$ pour $a,b \ge 0$, mais il n'y a pas de règle pour $\sqrt{a+b}$. Souviens-toi aussi que $\sqrt{a^2} = |a|$.`,
      solution: r`- $\sqrt{16 \times 9} = \sqrt{144} = 12$ et $\sqrt{16} \times \sqrt{9} = 4 \times 3 = 12$ : l'égalité est vraie.
- $\sqrt{4+9} = \sqrt{13}$ alors que $\sqrt{4} + \sqrt{9} = 2 + 3 = 5$. Comme $\sqrt{13} \ne 5$, l'égalité est fausse.
- $(\sqrt{7})^2 = 7$ par définition de la racine carrée : c'est vrai.
- $\sqrt{(-7)^2} = \sqrt{49} = 7 = |-7|$, et non $-7$ : c'est faux.
- $\sqrt{\frac{16}{25}} = \frac{\sqrt{16}}{\sqrt{25}} = \frac{4}{5}$ : c'est vrai.

Les trois égalités vraies sont $\sqrt{16 \times 9} = \sqrt{16} \times \sqrt{9}$, $(\sqrt{7})^2 = 7$ et $\sqrt{\frac{16}{25}} = \frac{4}{5}$.`,
      difficulty: 1,
      skills: ["Racines carrées", "Propriétés"],
    },
    {
      title: "Quotient de puissances de 2",
      prompt: r`Calculer $\frac{2^{-3} \times 2^5}{2^{-1}}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: r`Additionne les exposants au numérateur, puis soustrais l'exposant du dénominateur.`,
      solution: r`$2^{-3} \times 2^5 = 2^{-3+5} = 2^2$, puis
$$\frac{2^2}{2^{-1}} = 2^{2-(-1)} = 2^3 = 8.$$`,
      difficulty: 1,
      skills: ["Puissances"],
    },
    {
      title: "Factorisation complète",
      prompt: r`Quelle est la forme complètement factorisée de $x^3 - 9x$ ?`,
      type: "qcm",
      options: [
        r`$x(x-3)(x+3)$`,
        r`$x(x-3)^2$`,
        r`$(x-3)(x+3)$`,
        r`$x(x+3)^2$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Commence par mettre $x$ en facteur, puis reconnais $x^2 - 9 = x^2 - 3^2$.`,
      solution: r`On met d'abord $x$ en facteur :
$$x^3 - 9x = x(x^2 - 9).$$
Ensuite, $x^2 - 9 = x^2 - 3^2 = (x-3)(x+3)$ par l'identité $a^2 - b^2 = (a-b)(a+b)$. Donc
$$x^3 - 9x = x(x-3)(x+3).$$`,
      difficulty: 2,
      skills: ["Factorisation", "Identités remarquables"],
    },
    {
      title: "Produit avec des radicaux",
      prompt: r`Calculer $(2 + \sqrt{3})(2 - \sqrt{3})$.`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: r`Utilise $(a+b)(a-b) = a^2 - b^2$ avec $a = 2$ et $b = \sqrt{3}$.`,
      solution: r`$(2+\sqrt{3})(2-\sqrt{3}) = 2^2 - (\sqrt{3})^2 = 4 - 3 = 1$.`,
      difficulty: 2,
      skills: ["Racines carrées", "Identités remarquables"],
    },
    {
      title: "Puissances négatives et différence",
      prompt: r`Calculer $\left(2^{-1} - 3^{-1}\right)^{-1}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 6, tolerance: 0 },
      hint: r`Calcule d'abord $2^{-1} = \frac{1}{2}$ et $3^{-1} = \frac{1}{3}$, puis réduis la différence au même dénominateur.`,
      solution: r`$2^{-1} = \frac{1}{2}$ et $3^{-1} = \frac{1}{3}$, donc
$$2^{-1} - 3^{-1} = \frac{1}{2} - \frac{1}{3} = \frac{3-2}{6} = \frac{1}{6}.$$
En prenant l'inverse : $\left(\frac{1}{6}\right)^{-1} = 6$.`,
      difficulty: 2,
      skills: ["Puissances", "Fractions"],
    },
    {
      title: "Expressions égales à un trinôme",
      prompt: r`Parmi les expressions suivantes, cocher toutes celles qui sont égales à $x^2 - 2x - 8$.`,
      type: "multi",
      options: [
        r`$(x-4)(x+2)$`,
        r`$(x+4)(x-2)$`,
        r`$(x-1)^2 - 9$`,
        r`$(x-2)^2 - 4$`,
        r`$(x-4)(x-2)$`,
      ],
      answer: { type: "multi", correct: [0, 2] },
      hint: r`Développe chaque expression, ou factorise $x^2 - 2x - 8$ en cherchant deux nombres de somme $-2$ et de produit $-8$.`,
      solution: r`On développe chaque proposition :
- $(x-4)(x+2) = x^2 + 2x - 4x - 8 = x^2 - 2x - 8$ : convient.
- $(x+4)(x-2) = x^2 - 2x + 4x - 8 = x^2 + 2x - 8$ : ne convient pas.
- $(x-1)^2 - 9 = x^2 - 2x + 1 - 9 = x^2 - 2x - 8$ : convient.
- $(x-2)^2 - 4 = x^2 - 4x + 4 - 4 = x^2 - 4x$ : ne convient pas.
- $(x-4)(x-2) = x^2 - 2x - 4x + 8 = x^2 - 6x + 8$ : ne convient pas.

Les expressions qui conviennent sont $(x-4)(x+2)$ et $(x-1)^2 - 9$.`,
      difficulty: 2,
      skills: ["Développement", "Factorisation", "Identités remarquables"],
    },
    {
      title: "Double distributivité",
      prompt: r`Développer et réduire $(2x+5)(3x-1)$.`,
      type: "expression",
      answer: { type: "expression", expected: "6x^2+13x-5", variable: "x" },
      hint: r`Distribue chaque terme de la première parenthèse à chaque terme de la seconde : $(2x+5)(3x-1) = 2x(3x-1) + 5(3x-1)$.`,
      solution: r`$(2x+5)(3x-1) = 2x \times 3x + 2x \times (-1) + 5 \times 3x + 5 \times (-1)$, soit
$$(2x+5)(3x-1) = 6x^2 - 2x + 15x - 5 = 6x^2 + 13x - 5.$$`,
      difficulty: 2,
      skills: ["Développement", "Double distributivité"],
    },
    {
      title: "Simplifier une fraction par factorisation",
      prompt: r`Pour $x \ne 2$, simplifier $\frac{x^2-4}{x-2}$.`,
      type: "short",
      answer: { type: "short", accepted: ["x+2", "x + 2"] },
      hint: r`Factorise le numérateur : $x^2 - 4 = x^2 - 2^2$.`,
      solution: r`$x^2 - 4 = (x-2)(x+2)$. Donc, pour $x \ne 2$ :
$$\frac{x^2-4}{x-2} = \frac{(x-2)(x+2)}{x-2} = x+2.$$`,
      difficulty: 2,
      skills: ["Factorisation", "Fractions algébriques"],
    },
    {
      title: "Somme de racines à simplifier",
      prompt: r`Simplifier $\sqrt{12} + \sqrt{27} - \sqrt{48}$.`,
      type: "qcm",
      options: [r`$\sqrt{3}$`, r`$-\sqrt{3}$`, r`$5\sqrt{3}$`, r`$9\sqrt{3}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris chaque racine sous la forme $a\sqrt{3}$ : $12 = 4 \times 3$, $27 = 9 \times 3$, $48 = 16 \times 3$.`,
      solution: r`On fait apparaître $\sqrt{3}$ dans chaque terme :
$$\sqrt{12} = 2\sqrt{3}, \qquad \sqrt{27} = 3\sqrt{3}, \qquad \sqrt{48} = 4\sqrt{3}.$$
Ainsi
$$\sqrt{12} + \sqrt{27} - \sqrt{48} = (2+3-4)\sqrt{3} = \sqrt{3}.$$`,
      difficulty: 3,
      skills: ["Racines carrées", "Regroupement de termes"],
    },
    {
      title: "Somme de fractions algébriques",
      prompt: r`Pour $x \ne -1$ et $x \ne 2$, écrire $\frac{2}{x+1} + \frac{3}{x-2}$ sous la forme d'une fraction unique.`,
      type: "qcm",
      options: [
        r`$\frac{5x-1}{(x+1)(x-2)}$`,
        r`$\frac{5}{(x+1)(x-2)}$`,
        r`$\frac{5x-7}{(x+1)(x-2)}$`,
        r`$\frac{5x+1}{(x+1)(x-2)}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Réduis au même dénominateur $(x+1)(x-2)$ : le numérateur devient $2(x-2) + 3(x+1)$.`,
      solution: r`On réduit au même dénominateur $(x+1)(x-2)$ :
$$\frac{2}{x+1} + \frac{3}{x-2} = \frac{2(x-2) + 3(x+1)}{(x+1)(x-2)} = \frac{2x - 4 + 3x + 3}{(x+1)(x-2)} = \frac{5x-1}{(x+1)(x-2)}.$$`,
      difficulty: 3,
      skills: ["Fractions algébriques", "Réduction au même dénominateur"],
    },
    {
      title: "Carré d'une différence avec radical",
      prompt: r`Sans calculatrice, calculer $(1-\sqrt{3})^2 + 2\sqrt{3}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Développe $(1-\sqrt{3})^2$ avec $(a-b)^2 = a^2 - 2ab + b^2$.`,
      solution: r`$(1-\sqrt{3})^2 = 1^2 - 2\sqrt{3} + (\sqrt{3})^2 = 1 - 2\sqrt{3} + 3 = 4 - 2\sqrt{3}$. Donc
$$(1-\sqrt{3})^2 + 2\sqrt{3} = 4 - 2\sqrt{3} + 2\sqrt{3} = 4.$$`,
      difficulty: 3,
      skills: ["Identités remarquables", "Racines carrées"],
    },
    {
      title: "Inverse d'une expression conjuguée",
      prompt: r`On pose $x = 3 - 2\sqrt{2}$. Calculer $x + \frac{1}{x}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 6, tolerance: 0 },
      hint: r`Montre que $\frac{1}{3-2\sqrt{2}} = 3+2\sqrt{2}$ en multipliant numérateur et dénominateur par l'expression conjuguée $3+2\sqrt{2}$.`,
      solution: r`On rend le dénominateur rationnel :
$$\frac{1}{x} = \frac{1}{3-2\sqrt{2}} = \frac{3+2\sqrt{2}}{(3-2\sqrt{2})(3+2\sqrt{2})} = \frac{3+2\sqrt{2}}{3^2 - (2\sqrt{2})^2} = \frac{3+2\sqrt{2}}{9-8} = 3+2\sqrt{2}.$$
Donc
$$x + \frac{1}{x} = (3-2\sqrt{2}) + (3+2\sqrt{2}) = 6.$$`,
      difficulty: 3,
      skills: ["Racines carrées", "Expression conjuguée", "Calcul astucieux"],
    },
  ],

  "2nde-equations": [
    {
      title: "Équation avec des fractions",
      prompt: r`Résoudre l'équation $\frac{2}{3}x - 1 = \frac{1}{2}x + 2$.`,
      type: "numeric",
      answer: { type: "numeric", value: 18, tolerance: 0 },
      hint: r`Regroupe les termes en $x$ à gauche et les nombres à droite, puis calcule $\frac{2}{3} - \frac{1}{2}$.`,
      solution: r`On regroupe les termes en $x$ dans le membre de gauche :
$$\frac{2}{3}x - \frac{1}{2}x = 2 + 1 \iff \left(\frac{2}{3} - \frac{1}{2}\right)x = 3 \iff \frac{1}{6}x = 3.$$
On multiplie par $6$ : $x = 18$. Vérification : $\frac{2}{3} \times 18 - 1 = 11$ et $\frac{1}{2} \times 18 + 2 = 11$. Donc $S = \{18\}$.`,
      difficulty: 1,
      skills: ["Équations du premier degré", "Fractions"],
    },
    {
      title: "Équation sans solution réelle",
      prompt: r`Quel est l'ensemble des solutions réelles de l'équation $x^2 + 16 = 0$ ?`,
      type: "qcm",
      options: [r`$\varnothing$`, r`$\{-4\,;\,4\}$`, r`$\{4\}$`, r`$\{-4\}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Isole $x^2$ : un carré peut-il être strictement négatif ?`,
      solution: r`$x^2 + 16 = 0 \iff x^2 = -16$. Or pour tout réel $x$, $x^2 \ge 0$, donc $x^2$ ne peut pas valoir $-16$. L'équation n'a aucune solution réelle : $S = \varnothing$.`,
      difficulty: 1,
      skills: ["Équations", "Fonction carré"],
    },
    {
      title: "Inéquation et division par un négatif",
      prompt: r`Quel est l'ensemble des solutions de l'inéquation $-3x + 4 \le 10$ ?`,
      type: "qcm",
      options: [
        r`$[-2\,;\,+\infty[$`,
        r`$]-\infty\,;\,-2]$`,
        r`$[2\,;\,+\infty[$`,
        r`$]-\infty\,;\,2]$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Soustrais $4$ aux deux membres, puis divise par $-3$ en changeant le sens de l'inégalité.`,
      solution: r`$-3x + 4 \le 10 \iff -3x \le 6$. On divise par $-3 < 0$, ce qui inverse le sens :
$$x \ge \frac{6}{-3} = -2.$$
Donc $S = [-2\,;\,+\infty[$.`,
      difficulty: 1,
      skills: ["Inéquations", "Règle du signe"],
    },
    {
      title: "Somme des solutions d'un produit nul",
      prompt: r`Résoudre l'équation $(2x+3)(x-5) = 0$. Quelle est la somme des solutions ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3.5, tolerance: 0 },
      hint: r`Un produit est nul si et seulement si l'un de ses facteurs est nul : résous $2x+3 = 0$ et $x-5 = 0$.`,
      solution: r`$(2x+3)(x-5) = 0 \iff 2x+3 = 0$ ou $x-5 = 0 \iff x = -\frac{3}{2}$ ou $x = 5$. La somme des solutions vaut
$$-\frac{3}{2} + 5 = -\frac{3}{2} + \frac{10}{2} = \frac{7}{2} = 3{,}5.$$`,
      difficulty: 1,
      skills: ["Équations produit", "Calcul fractionnaire"],
    },
    {
      title: "Résoudre une inéquation simple",
      prompt: r`Résoudre l'inéquation $3x - 6 < 0$. Donner la réponse sous la forme d'une inégalité, par exemple x < 4.`,
      type: "short",
      answer: { type: "short", accepted: ["x<2", "x < 2"] },
      hint: r`Ajoute $6$ aux deux membres, puis divise par $3 > 0$ : le sens ne change pas.`,
      solution: r`$3x - 6 < 0 \iff 3x < 6 \iff x < 2$. L'ensemble des solutions est $S = ]-\infty\,;\,2[$, ce qui s'écrit $x < 2$.`,
      difficulty: 1,
      skills: ["Inéquations du premier degré"],
    },
    {
      title: "Équation carrée avec un coefficient",
      prompt: r`Résoudre l'équation $(2x-1)^2 = 25$. Quelle est la somme des solutions ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: r`Si $X^2 = 25$, alors $X = 5$ ou $X = -5$. Pose $X = 2x-1$ et résous les deux équations obtenues.`,
      solution: r`$(2x-1)^2 = 25 \iff 2x-1 = 5$ ou $2x-1 = -5$.
- $2x - 1 = 5$ donne $2x = 6$, soit $x = 3$.
- $2x - 1 = -5$ donne $2x = -4$, soit $x = -2$.

Les solutions sont $-2$ et $3$ ; leur somme vaut $-2 + 3 = 1$.`,
      difficulty: 2,
      skills: ["Équations", "Racines carrées"],
    },
    {
      title: "Inéquation produit",
      prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x+1)(x-4) < 0$ ?`,
      type: "qcm",
      options: [
        r`$]-1\,;\,4[$`,
        r`$[-1\,;\,4]$`,
        r`$]-\infty\,;\,-1[ \cup ]4\,;\,+\infty[$`,
        r`$]-\infty\,;\,-1] \cup [4\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Fais le tableau de signes de chaque facteur : $x+1$ s'annule en $-1$, $x-4$ s'annule en $4$. Le produit est négatif entre les deux racines.`,
      solution: r`Les facteurs s'annulent en $-1$ et en $4$.
- Sur $]-\infty\,;\,-1[$, les deux facteurs sont négatifs, donc le produit est positif.
- Sur $]-1\,;\,4[$, $x+1 > 0$ et $x-4 < 0$, donc le produit est strictement négatif.
- Sur $]4\,;\,+\infty[$, les deux facteurs sont positifs, donc le produit est positif.

L'inégalité étant stricte, les bornes sont exclues :
$$S = ]-1\,;\,4[.$$`,
      difficulty: 2,
      skills: ["Inéquations produit", "Tableau de signes"],
    },
    {
      title: "Équations ayant 2 pour solution",
      prompt: r`Parmi les équations suivantes, cocher toutes celles qui admettent $x = 2$ comme solution.`,
      type: "multi",
      options: [
        r`$3x - 5 = x - 1$`,
        r`$(x-2)(x+7) = 0$`,
        r`$x^2 = 4$`,
        r`$\frac{1}{x-2} = 0$`,
        r`$5x - 3 = 2x + 1$`,
      ],
      answer: { type: "multi", correct: [0, 1, 2] },
      hint: r`Remplace $x$ par $2$ dans chaque équation, sans oublier de vérifier que le quotient est bien défini.`,
      solution: r`On teste $x = 2$ dans chaque équation :
- $3 \times 2 - 5 = 1$ et $2 - 1 = 1$ : $2$ est solution.
- $(2-2)(2+7) = 0 \times 9 = 0$ : $2$ est solution.
- $2^2 = 4$ : $2$ est solution.
- $\frac{1}{x-2} = 0$ n'a aucune solution : un quotient est nul seulement si son numérateur l'est, et ici le numérateur vaut $1$. De plus, pour $x = 2$, le quotient n'est pas défini. $2$ n'est pas solution.
- $5 \times 2 - 3 = 7$ et $2 \times 2 + 1 = 5$ : comme $7 \ne 5$, $2$ n'est pas solution.

Les équations qui admettent $2$ comme solution sont $3x-5 = x-1$, $(x-2)(x+7) = 0$ et $x^2 = 4$.`,
      difficulty: 2,
      skills: ["Équations", "Vérification", "Valeur interdite"],
    },
    {
      title: "Plus grand entier solution",
      prompt: r`Résoudre l'inéquation $4x - 9 > 7x + 3$. Quel est le plus grand entier relatif solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: -5, tolerance: 0 },
      hint: r`Regroupe les $x$ à droite pour garder un coefficient positif, puis pense que l'inégalité est stricte.`,
      solution: r`$4x - 9 > 7x + 3 \iff 4x - 7x > 3 + 9 \iff -3x > 12$. On divise par $-3 < 0$ en changeant le sens :
$$x < -4.$$
L'ensemble des solutions est $S = ]-\infty\,;\,-4[$. Comme l'inégalité est stricte, $-4$ n'est pas solution ; le plus grand entier relatif solution est donc $-5$.`,
      difficulty: 2,
      skills: ["Inéquations", "Nombres entiers"],
    },
    {
      title: "Équation quotient",
      prompt: r`Résoudre l'équation $\frac{x+3}{x-1} = 0$. Donner la réponse sous la forme x = a.`,
      type: "short",
      answer: { type: "short", accepted: ["x=-3", "x = -3", "-3"] },
      hint: r`Un quotient est nul si et seulement si son numérateur est nul et son dénominateur est non nul.`,
      solution: r`$\frac{x+3}{x-1} = 0 \iff x+3 = 0$ et $x-1 \ne 0$. On obtient $x = -3$, valeur qui n'annule pas le dénominateur ($-3 - 1 = -4 \ne 0$). Donc $S = \{-3\}$, c'est-à-dire $x = -3$.`,
      difficulty: 2,
      skills: ["Équation quotient", "Valeur interdite"],
    },
    {
      title: "Entiers solutions d'une inéquation quotient",
      prompt: r`Résoudre l'inéquation $\frac{x-5}{x+2} \le 0$. Combien d'entiers relatifs sont solutions de cette inéquation ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7, tolerance: 0 },
      hint: r`La valeur interdite est $-2$. Fais le tableau de signes du quotient : il a le même signe que $(x-5)(x+2)$ sur son domaine de définition.`,
      solution: r`Le quotient n'est défini que pour $x \ne -2$ (valeur interdite). Le numérateur s'annule en $x = 5$. Sur son domaine, le quotient a le même signe que le produit $(x-5)(x+2)$ :
- pour $x < -2$, les deux facteurs sont négatifs, le quotient est positif ;
- pour $-2 < x < 5$, le quotient est négatif ;
- pour $x > 5$, le quotient est positif.

Comme l'inégalité est large et que $5$ est autorisé (le numérateur s'annule), $S = ]-2\,;\,5]$. Les entiers relatifs de cet intervalle sont $-1, 0, 1, 2, 3, 4, 5$, soit $7$ entiers.`,
      difficulty: 2,
      skills: ["Inéquations quotient", "Tableau de signes", "Valeurs interdites"],
    },
    {
      title: "Inéquation avec un carré",
      prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x-2)^2 \ge 9$ ?`,
      type: "qcm",
      options: [
        r`$]-\infty\,;\,-1] \cup [5\,;\,+\infty[$`,
        r`$[-1\,;\,5]$`,
        r`$]-\infty\,;\,-5] \cup [1\,;\,+\infty[$`,
        r`$[5\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Pose $X = x-2$. L'inéquation $X^2 \ge 9$ équivaut à $X \le -3$ ou $X \ge 3$.`,
      solution: r`Posons $X = x-2$. L'inéquation devient $X^2 \ge 9$, c'est-à-dire $X \le -3$ ou $X \ge 3$ (les nombres dont le carré est au moins $9$ sont ceux qui sont assez loin de $0$).
- $X \le -3$ donne $x - 2 \le -3$, soit $x \le -1$.
- $X \ge 3$ donne $x - 2 \ge 3$, soit $x \ge 5$.

Comme les inégalités sont larges, $-1$ et $5$ sont solutions :
$$S = ]-\infty\,;\,-1] \cup [5\,;\,+\infty[.$$`,
      difficulty: 3,
      skills: ["Inéquations", "Fonction carré", "Changement de variable"],
    },
    {
      title: "Vrai ou faux sur les inéquations",
      prompt: r`Parmi les affirmations suivantes, cocher toutes celles qui sont vraies.`,
      type: "multi",
      options: [
        r`Le quotient $\frac{x-1}{x+3}$ est défini pour tout réel $x \ne -3$.`,
        r`$(x-2)(x+5) > 0$ équivaut à $x \in ]-5\,;\,2[$.`,
        r`$x^2 \le 7$ équivaut à $x \in [-\sqrt{7}\,;\,\sqrt{7}]$.`,
        r`$-2x > 6$ équivaut à $x > -3$.`,
        r`Si $A(x)B(x) \ge 0$, alors $A(x) \ge 0$ et $B(x) \ge 0$.`,
      ],
      answer: { type: "multi", correct: [0, 2] },
      hint: r`Relis chaque affirmation en testant un nombre ou en construisant un tableau de signes. Pour un produit positif, les deux facteurs peuvent aussi être négatifs.`,
      solution: r`- Le seul réel qui annule le dénominateur de $\frac{x-1}{x+3}$ est $-3$, donc ce quotient est défini pour tout $x \ne -3$. C'est vrai.
- Le produit $(x-2)(x+5)$ est positif à l'extérieur des racines $-5$ et $2$, c'est-à-dire sur $]-\infty\,;\,-5[ \cup ]2\,;\,+\infty[$. Sur $]-5\,;\,2[$, il est négatif. C'est faux.
- $x^2 \le 7 \iff \sqrt{x^2} \le \sqrt{7} \iff |x| \le \sqrt{7} \iff -\sqrt{7} \le x \le \sqrt{7}$. C'est vrai.
- En divisant par $-2 < 0$, le sens change : $-2x > 6 \iff x < -3$. C'est faux.
- Si $A(x) = -1$ et $B(x) = -2$, alors $A(x)B(x) = 2 \ge 0$ sans que $A(x)$ ni $B(x)$ ne soient positifs. C'est faux.

Les seules affirmations vraies sont la première et la troisième.`,
      difficulty: 3,
      skills: ["Inéquations", "Tableau de signes", "Raisonnement"],
    },
    {
      title: "Inéquation avec un carré et un facteur affine",
      prompt: r`Résoudre l'inéquation $(x-1)^2(x+4) \ge 0$. Combien d'entiers relatifs appartiennent à l'ensemble des solutions et à l'intervalle $[-6\,;\,6]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 11, tolerance: 0 },
      hint: r`Étudie le signe de $(x-1)^2$ : un carré est toujours positif ou nul. Le signe du produit est donc celui de $x+4$, sauf en $x = 1$ où le produit s'annule.`,
      solution: r`Pour tout réel $x$, $(x-1)^2 \ge 0$. Ainsi :
- si $x \ne 1$, alors $(x-1)^2 > 0$ et le produit $(x-1)^2(x+4)$ a le même signe que $x+4$ ;
- si $x = 1$, le produit vaut $0$, donc l'inégalité $(x-1)^2(x+4) \ge 0$ est vérifiée.

L'inéquation équivaut donc à $x+4 \ge 0$, c'est-à-dire $x \ge -4$, et
$$S = [-4\,;\,+\infty[.$$
Les entiers relatifs de $[-6\,;\,6]$ qui sont dans $S$ sont ceux de $[-4\,;\,6]$ : $-4, -3, \dots, 6$. Il y en a $6 - (-4) + 1 = 11$.`,
      difficulty: 3,
      skills: ["Inéquations produit", "Signe d'un carré", "Tableau de signes"],
    },
    {
      title: "Réduire une différence de fractions",
      prompt: r`Pour $x \ne 1$ et $x \ne -2$, écrire $\frac{3}{x-1} - \frac{2}{x+2}$ sous la forme d'une fraction unique.`,
      type: "expression",
      answer: { type: "expression", expected: "(x+8)/((x-1)(x+2))", variable: "x" },
      hint: r`Réduis au même dénominateur $(x-1)(x+2)$, puis développe et réduis le numérateur $3(x+2) - 2(x-1)$.`,
      solution: r`On réduit au même dénominateur $(x-1)(x+2)$ :
$$\frac{3}{x-1} - \frac{2}{x+2} = \frac{3(x+2) - 2(x-1)}{(x-1)(x+2)} = \frac{3x + 6 - 2x + 2}{(x-1)(x+2)} = \frac{x+8}{(x-1)(x+2)}.$$
La forme réduite est donc $\frac{x+8}{(x-1)(x+2)}$ (son dénominateur développé est $x^2 + x - 2$).`,
      difficulty: 3,
      skills: ["Équations et inéquations", "Fractions algébriques", "Développement"],
    },
  ],

  "2nde-vecteurs": [
    {
      title: "Ordonnée d'un vecteur",
      prompt: r`Dans un repère, on donne $A(-3\,;\,5)$ et $B(2\,;\,-1)$. Calculer les coordonnées du vecteur $\overrightarrow{AB}$. Quelle est l'ordonnée de $\overrightarrow{AB}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -6, tolerance: 0 },
      hint: r`$\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$ : on soustrait les coordonnées de l'origine $A$ à celles de l'extrémité $B$.`,
      solution: r`$\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A) = (2 - (-3)\,;\,-1 - 5) = (5\,;\,-6)$. L'ordonnée de $\overrightarrow{AB}$ vaut donc $-6$ (et son abscisse vaut $5$).`,
      difficulty: 1,
      skills: ["Coordonnées d'un vecteur"],
    },
    {
      title: "Calculer la norme d'un vecteur",
      prompt: r`Dans un repère orthonormé, calculer la norme du vecteur $\vec{u}(8\,;\,-6)$.`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0 },
      hint: r`$\|\vec{u}\| = \sqrt{x^2 + y^2}$.`,
      solution: r`$\|\vec{u}\| = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = \sqrt{100} = 10$.`,
      difficulty: 1,
      skills: ["Norme d'un vecteur"],
    },
    {
      title: "Égalité vectorielle dans un parallélogramme",
      prompt: r`$ABCD$ est un parallélogramme. Quelle égalité vectorielle est vraie ?`,
      type: "qcm",
      options: [
        r`$\overrightarrow{AB} = \overrightarrow{DC}$`,
        r`$\overrightarrow{AB} = \overrightarrow{CD}$`,
        r`$\overrightarrow{AD} = \overrightarrow{CB}$`,
        r`$\overrightarrow{AB} = \overrightarrow{BC}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Les côtés opposés $[AB]$ et $[DC]$ sont parallèles, de même longueur, et les vecteurs vont dans le même sens.`,
      solution: r`Dans le parallélogramme $ABCD$, les côtés opposés $[AB]$ et $[DC]$ sont parallèles et de même longueur. De plus, les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{DC}$ pointent dans le même sens : ils sont donc égaux.
$$\overrightarrow{AB} = \overrightarrow{DC}.$$
On a aussi $\overrightarrow{AD} = \overrightarrow{BC}$, mais $\overrightarrow{AD} \ne \overrightarrow{CB}$ (ces deux vecteurs sont opposés). La bonne égalité est $\overrightarrow{AB} = \overrightarrow{DC}$.`,
      difficulty: 1,
      skills: ["Vecteurs", "Parallélogramme"],
    },
    {
      title: "Propriétés de calcul vectoriel",
      prompt: r`Parmi les égalités suivantes, cocher toutes celles qui sont vraies pour tous points $A$, $B$, $C$ et $D$ du plan.`,
      type: "multi",
      options: [
        r`$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$`,
        r`$\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{BC}$`,
        r`$\overrightarrow{BA} = -\overrightarrow{AB}$`,
        r`$\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{BC}$`,
        r`$\overrightarrow{AB} + \overrightarrow{BA} = \vec{0}$`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`Utilise la relation de Chasles et le fait que $\overrightarrow{BA}$ et $\overrightarrow{AB}$ sont des vecteurs opposés. Pour tester une égalité fausse, place trois points non alignés.`,
      solution: r`- $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ : c'est la relation de Chasles. Vrai.
- $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CB}$, et non $\overrightarrow{BC}$. Faux.
- $\overrightarrow{BA} = -\overrightarrow{AB}$ : les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{AB}$ ont même direction, même norme et sont de sens opposés. Vrai.
- $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{BC}$ est fausse en général : avec $A(0\,;\,0)$, $B(1\,;\,0)$ et $C(0\,;\,1)$, le membre de gauche vaut $(1\,;\,1)$ alors que $\overrightarrow{BC} = (-1\,;\,1)$.
- $\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AA} = \vec{0}$. Vrai.

Les égalités vraies sont $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, $\overrightarrow{BA} = -\overrightarrow{AB}$ et $\overrightarrow{AB} + \overrightarrow{BA} = \vec{0}$.`,
      difficulty: 1,
      skills: ["Vecteurs", "Relation de Chasles", "Vecteur opposé"],
    },
    {
      title: "Vecteurs colinéaires ou non",
      prompt: r`Les vecteurs $\vec{u}(2\,;\,-5)$ et $\vec{v}(-4\,;\,10)$ sont-ils colinéaires ? Répondre oui ou non.`,
      type: "short",
      answer: { type: "short", accepted: ["oui", "ils sont colineaires", "vecteurs colineaires"] },
      hint: r`Calcule le déterminant $\det(\vec{u},\vec{v}) = x y' - x' y$. Les vecteurs sont colinéaires si et seulement s'il est nul.`,
      solution: r`$\det(\vec{u},\vec{v}) = 2 \times 10 - (-4) \times (-5) = 20 - 20 = 0$. Le déterminant est nul, donc les vecteurs sont colinéaires. On a même $\vec{v} = -2\vec{u}$. La réponse est oui.`,
      difficulty: 1,
      skills: ["Colinéarité", "Déterminant"],
    },
    {
      title: "Retrouver l'extrémité d'un segment",
      prompt: r`Dans un repère, $I(-1\,;\,4)$ est le milieu du segment $[AB]$, et $A$ a pour coordonnées $(3\,;\,-2)$. Quelle est l'ordonnée de $B$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0 },
      hint: r`Le milieu vérifie $y_I = \frac{y_A + y_B}{2}$. Résous l'équation $\frac{-2 + y_B}{2} = 4$.`,
      solution: r`Comme $I$ est le milieu de $[AB]$ :
$$y_I = \frac{y_A + y_B}{2} \iff 4 = \frac{-2 + y_B}{2} \iff 8 = -2 + y_B \iff y_B = 10.$$
Donc $B$ a pour ordonnée $10$. (On trouve de même $x_I = \frac{x_A + x_B}{2}$, soit $-1 = \frac{3 + x_B}{2}$, d'où $x_B = -5$ et $B(-5\,;\,10)$.)`,
      difficulty: 2,
      skills: ["Milieu", "Coordonnées"],
    },
    {
      title: "Combinaison linéaire de vecteurs",
      prompt: r`On donne $\vec{u}(1\,;\,-3)$ et $\vec{v}(-2\,;\,5)$. Quelles sont les coordonnées du vecteur $2\vec{u} - \vec{v}$ ?`,
      type: "qcm",
      options: [
        r`$(4\,;\,-11)$`,
        r`$(0\,;\,-1)$`,
        r`$(4\,;\,-1)$`,
        r`$(-4\,;\,11)$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule d'abord $2\vec{u}$, puis soustrais les coordonnées de $\vec{v}$ (soustraire, c'est ajouter l'opposé).`,
      solution: r`$2\vec{u} = (2 \times 1\,;\,2 \times (-3)) = (2\,;\,-6)$. Donc
$$2\vec{u} - \vec{v} = (2\,;\,-6) - (-2\,;\,5) = (2 + 2\,;\,-6 - 5) = (4\,;\,-11).$$`,
      difficulty: 2,
      skills: ["Vecteurs", "Combinaison linéaire", "Coordonnées"],
    },
    {
      title: "Distance entre deux points",
      prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,-4)$ et $B(3\,;\,8)$. Calculer la longueur $AB$.`,
      type: "numeric",
      answer: { type: "numeric", value: 13, tolerance: 0 },
      hint: r`Calcule d'abord $\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$, puis $AB = \sqrt{x^2 + y^2}$.`,
      solution: r`$\overrightarrow{AB}(3 - (-2)\,;\,8 - (-4)) = (5\,;\,12)$. Donc
$$AB = \|\overrightarrow{AB}\| = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13.$$`,
      difficulty: 2,
      skills: ["Norme", "Distance", "Coordonnées"],
    },
    {
      title: "Colinéarité et paramètre",
      prompt: r`Les vecteurs $\vec{u}(-3\,;\,4)$ et $\vec{v}(6\,;\,k)$ sont colinéaires. Quelle est la valeur de $k$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -8, tolerance: 0 },
      hint: r`Écris que le déterminant est nul : $(-3) \times k - 6 \times 4 = 0$.`,
      solution: r`$\det(\vec{u},\vec{v}) = (-3) \times k - 6 \times 4 = -3k - 24$. La colinéarité donne
$$-3k - 24 = 0 \iff k = -\frac{24}{3} = -8.$$
On vérifie que $\vec{v} = (6\,;\,-8) = -2\vec{u}$.`,
      difficulty: 2,
      skills: ["Colinéarité", "Déterminant", "Paramètre"],
    },
    {
      title: "Longueur au carré en fonction de x",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$ et $B(x\,;\,5)$, où $x$ est un réel. Exprimer la longueur $AB$ au carré en fonction de $x$, et donner l'expression développée et réduite.`,
      type: "expression",
      answer: { type: "expression", expected: "x^2-2x+10", variable: "x" },
      hint: r`$\overrightarrow{AB}(x - 1\,;\,5 - 2)$, donc $AB^2 = (x-1)^2 + 3^2$. Développe ensuite $(x-1)^2$.`,
      solution: r`$\overrightarrow{AB}(x - 1\,;\,5 - 2) = (x - 1\,;\,3)$. Donc
$$AB^2 = \|\overrightarrow{AB}\|^2 = (x-1)^2 + 3^2 = x^2 - 2x + 1 + 9 = x^2 - 2x + 10.$$
L'expression développée et réduite est $x^2 - 2x + 10$.`,
      difficulty: 2,
      skills: ["Norme", "Coordonnées", "Développement"],
    },
    {
      title: "Points alignés ou non",
      prompt: r`Dans un repère, on donne $A(0\,;\,1)$, $B(2\,;\,3)$ et $C(4\,;\,5)$. Que peut-on dire des points $A$, $B$ et $C$ ? Répondre par alignés ou non alignés.`,
      type: "short",
      answer: { type: "short", accepted: ["alignes", "alignés", "ils sont alignes", "oui"] },
      hint: r`Calcule les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{AC}$, puis leur déterminant.`,
      solution: r`$\overrightarrow{AB}(2 - 0\,;\,3 - 1) = (2\,;\,2)$ et $\overrightarrow{AC}(4 - 0\,;\,5 - 1) = (4\,;\,4)$.
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 2 \times 4 - 4 \times 2 = 8 - 8 = 0.$$
Les vecteurs sont colinéaires (on a même $\overrightarrow{AC} = 2\overrightarrow{AB}$), donc les points $A$, $B$ et $C$ sont alignés. La réponse est alignés.`,
      difficulty: 2,
      skills: ["Colinéarité", "Alignement", "Déterminant"],
    },
    {
      title: "Calculs vectoriels : vrai ou faux",
      prompt: r`On donne $\vec{u}(2\,;\,-1)$ et $\vec{v}(-1\,;\,3)$. Cocher toutes les affirmations vraies.`,
      type: "multi",
      options: [
        r`$\vec{u} + \vec{v} = (1\,;\,2)$`,
        r`$2\vec{u} - \vec{v} = (5\,;\,-5)$`,
        r`$\|\vec{u}\| = \|\vec{v}\|$`,
        r`$\vec{u}$ et $\vec{v}$ sont colinéaires.`,
        r`$3\vec{v} = (-3\,;\,9)$`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: r`Calcule séparément chaque membre, puis compare. Pour la colinéarité, calcule le déterminant $2 \times 3 - (-1) \times (-1)$.`,
      solution: r`- $\vec{u} + \vec{v} = (2 + (-1)\,;\,-1 + 3) = (1\,;\,2)$ : vrai.
- $2\vec{u} - \vec{v} = (4\,;\,-2) - (-1\,;\,3) = (4 + 1\,;\,-2 - 3) = (5\,;\,-5)$ : vrai.
- $\|\vec{u}\| = \sqrt{2^2 + (-1)^2} = \sqrt{5}$ et $\|\vec{v}\| = \sqrt{(-1)^2 + 3^2} = \sqrt{10}$. Les normes ne sont pas égales : faux.
- $\det(\vec{u},\vec{v}) = 2 \times 3 - (-1) \times (-1) = 6 - 1 = 5 \ne 0$, donc les vecteurs ne sont pas colinéaires : faux.
- $3\vec{v} = (3 \times (-1)\,;\,3 \times 3) = (-3\,;\,9)$ : vrai.

Les affirmations vraies sont $\vec{u} + \vec{v} = (1\,;\,2)$, $2\vec{u} - \vec{v} = (5\,;\,-5)$ et $3\vec{v} = (-3\,;\,9)$.`,
      difficulty: 3,
      skills: ["Vecteurs", "Norme", "Colinéarité", "Déterminant"],
    },
    {
      title: "Alignement et paramètre",
      prompt: r`Dans un repère, on donne $A(-1\,;\,2)$, $B(1\,;\,5)$ et $C(3\,;\,k)$, où $k$ est un réel. Pour quelle valeur de $k$ les points $A$, $B$ et $C$ sont-ils alignés ?`,
      type: "qcm",
      options: [r`$k = 8$`, r`$k = 4$`, r`$k = 6$`, r`$k = 10$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris que $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c'est-à-dire que leur déterminant est nul.`,
      solution: r`$\overrightarrow{AB}(1 - (-1)\,;\,5 - 2) = (2\,;\,3)$ et $\overrightarrow{AC}(3 - (-1)\,;\,k - 2) = (4\,;\,k - 2)$.
Les points $A$, $B$ et $C$ sont alignés si et seulement si
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 2(k - 2) - 4 \times 3 = 0 \iff 2k - 4 - 12 = 0 \iff 2k = 16 \iff k = 8.$$
Pour $k = 8$, on a $\overrightarrow{AC} = (4\,;\,6) = 2\overrightarrow{AB}$ : les points sont bien alignés. La bonne réponse est $k = 8$.`,
      difficulty: 3,
      skills: ["Alignement", "Colinéarité", "Déterminant", "Paramètre"],
    },
    {
      title: "Nature du triangle ABC",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,0)$, $B(5\,;\,0)$ et $C(3\,;\,2)$. Que peut-on dire du triangle $ABC$ ?`,
      type: "qcm",
      options: [
        r`Il est rectangle isocèle en $C$.`,
        r`Il est équilatéral.`,
        r`Il est rectangle isocèle en $A$.`,
        r`Il est isocèle en $A$ mais non rectangle.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule les trois longueurs au carré $AB^2$, $AC^2$ et $BC^2$, puis compare-les et utilise la réciproque du théorème de Pythagore.`,
      solution: r`$\overrightarrow{AB}(4\,;\,0)$, $\overrightarrow{AC}(2\,;\,2)$ et $\overrightarrow{BC}(-2\,;\,2)$. Donc
$$AB^2 = 4^2 + 0^2 = 16, \qquad AC^2 = 2^2 + 2^2 = 8, \qquad BC^2 = (-2)^2 + 2^2 = 8.$$
On a $AC^2 = BC^2$, donc $AC = BC$ : le triangle est isocèle en $C$. De plus, $AC^2 + BC^2 = 8 + 8 = 16 = AB^2$ : d'après la réciproque du théorème de Pythagore, il est rectangle en $C$. Le triangle est donc rectangle isocèle en $C$.`,
      difficulty: 3,
      skills: ["Géométrie repérée", "Norme", "Théorème de Pythagore"],
    },
    {
      title: "Coordonnées par une égalité vectorielle",
      prompt: r`Dans un repère, on donne $A(1\,;\,3)$, $B(4\,;\,-1)$ et $C(-2\,;\,5)$. Le point $D$ est défini par l'égalité vectorielle $\overrightarrow{AD} = 2\overrightarrow{AB} + \overrightarrow{AC}$. Quelle est l'ordonnée de $D$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -3, tolerance: 0 },
      hint: r`Calcule les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{AC}$, puis celles de $2\overrightarrow{AB} + \overrightarrow{AC}$. Enfin, $\overrightarrow{AD}(x_D - x_A\,;\,y_D - y_A)$.`,
      solution: r`$\overrightarrow{AB}(4 - 1\,;\,-1 - 3) = (3\,;\,-4)$ et $\overrightarrow{AC}(-2 - 1\,;\,5 - 3) = (-3\,;\,2)$. Donc
$$2\overrightarrow{AB} + \overrightarrow{AC} = 2(3\,;\,-4) + (-3\,;\,2) = (6 - 3\,;\,-8 + 2) = (3\,;\,-6).$$
Comme $\overrightarrow{AD} = (x_D - 1\,;\,y_D - 3)$, on obtient $y_D - 3 = -6$, soit $y_D = -3$. (Et $x_D - 1 = 3$ donne $x_D = 4$, donc $D(4\,;\,-3)$.)`,
      difficulty: 3,
      skills: ["Vecteurs", "Égalité vectorielle", "Coordonnées"],
    },
  ],
};
