import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'entraînement — Terminale spécialité (nouveau programme 2027).
 * 15 exercices inédits pour chacun des chapitres :
 * - tle-exponentielle : fonction exponentielle ;
 * - tle-integration : calcul intégral.
 */
export const banqueTerminale3: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "tle-exponentielle": [
    {
      title: "Exponentielle d'un logarithme",
      prompt: r`Que vaut $e^{2\ln 3}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 9, tolerance: 0 },
      hint: r`Utilise $2\ln 3 = \ln(3^2)$, puis $e^{\ln y} = y$ pour $y > 0$.`,
      solution: r`On a $2\ln 3 = \ln(3^2) = \ln 9$. Comme $e^{\ln y} = y$ pour tout $y > 0$, on obtient
$$e^{2\ln 3} = e^{\ln 9} = 9.$$
La réponse est $9$.`,
      difficulty: 1,
      skills: ["Propriétés de exp", "Logarithme"],
    },
    {
      title: "Limite de e^(−x) en +∞",
      prompt: r`Quelle est la limite de $e^{-x}$ quand $x$ tend vers $+\infty$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris $e^{-x} = \frac{1}{e^x}$ et souviens-toi que $e^x \to +\infty$ quand $x \to +\infty$.`,
      solution: r`Pour tout réel $x$, $e^{-x} = \frac{1}{e^x}$. Or $\lim_{x\to+\infty} e^x = +\infty$, donc l'inverse $\frac{1}{e^x}$ tend vers $0$. Ainsi
$$\lim_{x\to+\infty} e^{-x} = 0.$$
La bonne réponse est $0$.`,
      difficulty: 1,
      skills: ["Limite en +∞", "Inverse"],
    },
    {
      title: "Sens de variation de l'exponentielle",
      prompt: r`Compléter : la fonction exponentielle est strictement ... sur $\mathbb{R}$.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["croissante", "strictement croissante", "croissante strictement"],
      },
      hint: r`Sa dérivée est $e^x$, qui est strictement positive sur $\mathbb{R}$.`,
      solution: r`La fonction exponentielle est dérivable sur $\mathbb{R}$ et sa dérivée est $e^x > 0$ pour tout réel $x$. Une fonction dont la dérivée est strictement positive sur un intervalle y est strictement croissante. La fonction exponentielle est donc strictement croissante sur $\mathbb{R}$. Réponse : croissante.`,
      difficulty: 1,
      skills: ["Variations", "Dérivée de exp"],
    },
    {
      title: "Expressions égales à e^(2x)",
      prompt: r`Parmi les expressions suivantes, lesquelles sont égales à $e^{2x}$ pour tout réel $x$ ?`,
      type: "multi",
      options: [
        r`$(e^x)^2$`,
        r`$e^x \times e^x$`,
        r`$e^{x^2}$`,
        r`$\frac{e^{3x}}{e^x}$`,
        r`$e^2 \times e^x$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Utilise $(e^a)^n = e^{na}$, $e^a e^b = e^{a+b}$ et $\frac{e^a}{e^b} = e^{a-b}$.`,
      solution: r`Examinons chaque expression :
- $(e^x)^2 = e^{2x}$ : oui.
- $e^x \times e^x = e^{x+x} = e^{2x}$ : oui.
- $e^{x^2}$ : non, l'exposant est $x^2$ et non $2x$ (les deux coïncident seulement pour $x = 0$ ou $x = 2$).
- $\frac{e^{3x}}{e^x} = e^{3x-x} = e^{2x}$ : oui.
- $e^2 \times e^x = e^{x+2}$ : non.

Les bonnes réponses sont donc les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
      difficulty: 1,
      skills: ["Propriétés algébriques de exp", "Puissances"],
    },
    {
      title: "Inverse d'une exponentielle",
      prompt: r`Pour tout réel $x$, à quoi est égal $e^{-x}$ ?`,
      type: "qcm",
      options: [r`$\frac{1}{e^x}$`, r`$-e^x$`, r`$e^{1/x}$`, r`$\frac{1}{e^{-x}}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$e^{a-b} = \frac{e^a}{e^b}$, en particulier $e^{-x} = e^{0-x}$.`,
      solution: r`Par la relation $e^{a-b} = \frac{e^a}{e^b}$ avec $a = 0$ et $b = x$, on a
$$e^{-x} = e^{0-x} = \frac{e^0}{e^x} = \frac{1}{e^x}.$$
Les autres propositions donnent $-e^x$, $e^{1/x}$ ou $\frac{1}{e^{-x}} = e^x$, qui ne sont pas égales à $e^{-x}$ en général. La bonne réponse est $\frac{1}{e^x}$.`,
      difficulty: 1,
      skills: ["Propriétés de exp", "Inverse"],
    },
    {
      title: "Équation à exposants affines",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $e^{2x} = e^{x+5}$. Quelle est la valeur de $x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`La fonction exponentielle est strictement croissante : $e^A = e^B \iff A = B$.`,
      solution: r`La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc
$$e^{2x} = e^{x+5} \iff 2x = x+5.$$
On en déduit $2x - x = 5$, soit $x = 5$. Vérification : $e^{2 \times 5} = e^{10}$ et $e^{5+5} = e^{10}$. La solution est $x = 5$.`,
      difficulty: 2,
      skills: ["Équation exponentielle", "Stricte croissance"],
    },
    {
      title: "Somme des solutions d'une équation exponentielle",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $e^{x^2} = e^{2x}$. Quelle est la somme des solutions ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`$e^{x^2} = e^{2x} \iff x^2 = 2x$. Ramène tout dans un membre et factorise par $x$.`,
      solution: r`Par stricte croissance de l'exponentielle, $e^{x^2} = e^{2x}$ équivaut à $x^2 = 2x$, soit $x^2 - 2x = 0$. En factorisant :
$$x(x-2) = 0,$$
d'où $x = 0$ ou $x = 2$. Les solutions sont $0$ et $2$ ; leur somme vaut $0 + 2 = 2$. La réponse est $2$.`,
      difficulty: 2,
      skills: ["Équation exponentielle", "Second degré", "Factorisation"],
    },
    {
      title: "Limite d'un quotient en +∞",
      prompt: r`Quelle est la limite de $\frac{e^x - x}{e^x + 1}$ quand $x$ tend vers $+\infty$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: r`Factorise $e^x$ au numérateur et au dénominateur, puis utilise $\lim_{x\to+\infty} \frac{x}{e^x} = 0$ (croissances comparées).`,
      solution: r`Pour tout réel $x$, factorisons $e^x$ :
$$\frac{e^x - x}{e^x + 1} = \frac{e^x\left(1 - \frac{x}{e^x}\right)}{e^x\left(1 + \frac{1}{e^x}\right)} = \frac{1 - \frac{x}{e^x}}{1 + \frac{1}{e^x}}.$$
Par croissances comparées, $\lim_{x\to+\infty} \frac{x}{e^x} = 0$, et $\lim_{x\to+\infty} \frac{1}{e^x} = 0$. Le quotient tend donc vers $\frac{1-0}{1+0} = 1$. La limite vaut $1$.`,
      difficulty: 2,
      skills: ["Croissances comparées", "Limite en +∞", "Factorisation"],
    },
    {
      title: "Équation avec ln(e^u)",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\ln\left(e^{2x+1}\right) = 7$. Quelle est la valeur de $x$ ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["3", "x=3", "x = 3", "x vaut 3"],
      },
      hint: r`Pour tout réel $u$, $\ln(e^u) = u$.`,
      solution: r`Pour tout réel $u$, $\ln(e^u) = u$. L'équation devient donc $2x + 1 = 7$, soit $2x = 6$ et $x = 3$. Vérification : $\ln(e^{2 \times 3 + 1}) = \ln(e^7) = 7$. La solution est $x = 3$.`,
      difficulty: 2,
      skills: ["Logarithme et exponentielle", "Équation"],
    },
    {
      title: "Primitives de l'exponentielle double",
      prompt: r`Parmi les fonctions suivantes, lesquelles sont des primitives de $f(x) = e^{2x}$ sur $\mathbb{R}$ ?`,
      type: "multi",
      options: [
        r`$F_1(x) = \frac{1}{2}e^{2x}$`,
        r`$F_2(x) = \frac{1}{2}e^{2x} + 3$`,
        r`$F_3(x) = e^{2x}$`,
        r`$F_4(x) = \frac{1}{2}e^{4x}$`,
        r`$F_5(x) = e^{x^2}$`,
      ],
      answer: { type: "multi", correct: [0, 1] },
      hint: r`Dérive chaque fonction en utilisant $(e^u)' = u'e^u$. Deux primitives d'une même fonction diffèrent d'une constante.`,
      solution: r`Calculons les dérivées :
- $F_1'(x) = \frac{1}{2} \times 2e^{2x} = e^{2x}$ : $F_1$ est une primitive.
- $F_2'(x) = \frac{1}{2} \times 2e^{2x} + 0 = e^{2x}$ : $F_2$ est aussi une primitive (on ajoute une constante).
- $F_3'(x) = 2e^{2x} \ne e^{2x}$ : non.
- $F_4'(x) = \frac{1}{2} \times 4e^{4x} = 2e^{4x}$ : non.
- $F_5'(x) = 2xe^{x^2}$ : non.

Les bonnes réponses sont $F_1$ et $F_2$ (indices 0 et 1).`,
      difficulty: 2,
      skills: ["Primitives", "Exponentielle composée"],
    },
    {
      title: "Simplification d'une fraction exponentielle",
      prompt: r`Pour tout réel $x$, à quoi est égal $\frac{e^{2x} - 1}{e^x + 1}$ ?`,
      type: "qcm",
      options: [r`$e^x - 1$`, r`$e^x + 1$`, r`$e^{2x} - 1$`, r`$e^x$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Reconnais une identité remarquable : $e^{2x} - 1 = (e^x)^2 - 1^2$.`,
      solution: r`Posons $X = e^x > 0$. Alors $e^{2x} - 1 = X^2 - 1 = (X-1)(X+1)$. Comme $X + 1 = e^x + 1 > 0$, on peut simplifier :
$$\frac{e^{2x}-1}{e^x+1} = \frac{(e^x-1)(e^x+1)}{e^x+1} = e^x - 1.$$
La bonne réponse est $e^x - 1$.`,
      difficulty: 2,
      skills: ["Identité remarquable", "Simplification", "Exponentielle"],
    },
    {
      title: "Limite d'un quotient d'exponentielles",
      prompt: r`Quelle est la limite de $\frac{e^x - e^{-x}}{e^x + e^{-x}}$ quand $x$ tend vers $+\infty$ ?`,
      type: "qcm",
      options: [r`$1$`, r`$0$`, r`$-1$`, r`$+\infty$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Factorise $e^x$ au numérateur et au dénominateur, puis utilise $\lim_{x\to+\infty} e^{-2x} = 0$.`,
      solution: r`Pour tout réel $x$, factorisons $e^x$ :
$$\frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{e^x\left(1 - e^{-2x}\right)}{e^x\left(1 + e^{-2x}\right)} = \frac{1 - e^{-2x}}{1 + e^{-2x}}.$$
Or $\lim_{x\to+\infty} e^{-2x} = 0$ (car $-2x \to -\infty$). Le quotient tend donc vers $\frac{1-0}{1+0} = 1$. La bonne réponse est $1$.`,
      difficulty: 3,
      skills: ["Limite en +∞", "Factorisation", "Exponentielle"],
    },
    {
      title: "Équation du second degré en e^x",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $e^{2x} - 5e^x + 6 = 0$. Quelle est la valeur de la somme des solutions ? (Donner la valeur arrondie à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.792, tolerance: 0.001 },
      hint: r`Pose $X = e^x > 0$. L'équation devient $X^2 - 5X + 6 = 0$. Les solutions en $X$ doivent être strictement positives.`,
      solution: r`Posons $X = e^x > 0$. L'équation devient $X^2 - 5X + 6 = 0$. Le discriminant vaut $\Delta = 25 - 24 = 1$, donc
$$X = \frac{5-1}{2} = 2 \qquad \text{ou} \qquad X = \frac{5+1}{2} = 3.$$
Ces deux valeurs sont bien strictement positives. On revient à $x$ : $e^x = 2 \iff x = \ln 2$ et $e^x = 3 \iff x = \ln 3$. La somme des solutions vaut
$$\ln 2 + \ln 3 = \ln 6 \approx 1{,}7918,$$
soit environ $1{,}792$ arrondi à $10^{-3}$.`,
      difficulty: 3,
      skills: ["Changement de variable", "Second degré", "Somme de logarithmes"],
    },
    {
      title: "Dérivée de x²e^(−x)",
      prompt: r`Donner l'expression de la dérivée de $f(x) = x^2 e^{-x}$ sur $\mathbb{R}$. (Écrire l'exponentielle sous la forme exp(...).)`,
      type: "expression",
      answer: { type: "expression", expected: "x*(2-x)*exp(-x)", variable: "x" },
      hint: r`Applique la dérivée d'un produit $(uv)' = u'v + uv'$ avec $u(x) = x^2$ et $v(x) = e^{-x}$.`,
      solution: r`Avec $u(x) = x^2$ et $v(x) = e^{-x}$, on a $u'(x) = 2x$ et $v'(x) = -e^{-x}$ (car la dérivée de $e^{ax}$ est $ae^{ax}$ avec $a = -1$). Donc
$$f'(x) = 2x\,e^{-x} + x^2(-e^{-x}) = (2x - x^2)e^{-x} = x(2-x)e^{-x}.$$
La dérivée est $f'(x) = x(2-x)\exp(-x)$.`,
      difficulty: 3,
      skills: ["Dérivée d'un produit", "Exponentielle composée"],
    },
    {
      title: "Inéquation avec changement de variable",
      prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $e^{2x} - 2e^x - 8 \ge 0$. Quel est le plus petit réel (borne inférieure) appartenant à l'ensemble des solutions ? (Donner la valeur arrondie à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.386, tolerance: 0.001 },
      hint: r`Pose $X = e^x > 0$. L'inéquation devient $X^2 - 2X - 8 \ge 0$ ; factorise le trinôme et tiens compte de la condition $X > 0$.`,
      solution: r`Posons $X = e^x > 0$. L'inéquation devient $X^2 - 2X - 8 \ge 0$. Le trinôme se factorise :
$$X^2 - 2X - 8 = (X - 4)(X + 2).$$
Comme $X > 0$, on a $X + 2 > 0$, donc le produit est positif ou nul si et seulement si $X - 4 \ge 0$, soit $X \ge 4$. En revenant à $x$ : $e^x \ge 4 \iff x \ge \ln 4$ (l'exponentielle est strictement croissante). L'ensemble des solutions est $[\ln 4\,;\,+\infty[$, dont la borne inférieure est
$$\ln 4 = 2\ln 2 \approx 1{,}386,$$
arrondie à $10^{-3}$.`,
      difficulty: 3,
      skills: ["Inéquation", "Changement de variable", "Croissance de exp"],
    },
  ],

  // -------------------------------------------------------------------------
  "tle-integration": [
    {
      title: "Intégrale d'un trinôme",
      prompt: r`Calculer $\int_1^3 (2x+1)\,dx$.`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0 },
      hint: r`Une primitive de $2x+1$ est $x^2 + x$.`,
      solution: r`Une primitive de $f(x) = 2x+1$ est $F(x) = x^2 + x$. Donc
$$\int_1^3 (2x+1)\,dx = \left[x^2+x\right]_1^3 = (3^2+3) - (1^2+1) = 12 - 2 = 10.$$
La valeur de l'intégrale est $10$.`,
      difficulty: 1,
      skills: ["Primitives", "Intégrale définie"],
    },
    {
      title: "Primitive d'une puissance négative",
      prompt: r`Quelle est une primitive sur $]0\,;\,+\infty[$ de $f(x) = \frac{1}{x^2}$ ?`,
      type: "qcm",
      options: [r`$-\frac{1}{x}$`, r`$\frac{1}{x}$`, r`$\ln x$`, r`$-\frac{1}{x^3}$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris $\frac{1}{x^2} = x^{-2}$ et utilise une primitive de $x^n$ pour $n \ne -1$.`,
      solution: r`On a $f(x) = \frac{1}{x^2} = x^{-2}$. Pour $n \ne -1$, une primitive de $x^n$ est $\frac{x^{n+1}}{n+1}$. Avec $n = -2$, une primitive est
$$\frac{x^{-1}}{-1} = -\frac{1}{x}.$$
Vérification : la dérivée de $-\frac{1}{x}$ est $\frac{1}{x^2}$. La bonne réponse est $-\frac{1}{x}$.`,
      difficulty: 1,
      skills: ["Primitives", "Puissances"],
    },
    {
      title: "Interprétation géométrique d'une intégrale",
      prompt: r`Lorsque $f \ge 0$ sur $[a\,;\,b]$, l'intégrale $\int_a^b f(x)\,dx$ est égale à l'... (en unités d'aire) du domaine situé entre la courbe de $f$, l'axe des abscisses et les droites d'équation $x=a$ et $x=b$.`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["aire", "l'aire", "l aire", "aire sous la courbe", "une aire"],
      },
      hint: r`Pense à l'interprétation géométrique de l'intégrale d'une fonction positive.`,
      solution: r`Si $f$ est continue et positive sur $[a\,;\,b]$, l'intégrale $\int_a^b f(x)\,dx$ est égale à l'aire du domaine délimité par la courbe de $f$, l'axe des abscisses et les droites d'équation $x = a$ et $x = b$. Cette aire est exprimée en unités d'aire. La réponse est : aire.`,
      difficulty: 1,
      skills: ["Aire", "Interprétation de l'intégrale"],
    },
    {
      title: "Propriétés de l'intégrale",
      prompt: r`Soit $f$ et $g$ deux fonctions continues sur un intervalle contenant $a$, $b$ et $c$. Quelles égalités sont toujours vraies ?`,
      type: "multi",
      options: [
        r`$\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$`,
        r`$\int_a^b (f(x)+g(x))\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$`,
        r`$\int_a^b f(x)g(x)\,dx = \left(\int_a^b f(x)\,dx\right)\left(\int_a^b g(x)\,dx\right)$`,
        r`$\int_a^b 2f(x)\,dx = 2\int_a^b f(x)\,dx$`,
        r`$\int_a^b (f(x))^2\,dx = \left(\int_a^b f(x)\,dx\right)^2$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Relis les propriétés du cours : linéarité et inversion des bornes. L'intégrale d'un produit n'est en général pas le produit des intégrales.`,
      solution: r`Analysons chaque égalité :
- $\int_a^b f = -\int_b^a f$ : vrai (on échange les bornes en changeant le signe).
- $\int_a^b (f+g) = \int_a^b f + \int_a^b g$ : vrai, c'est la linéarité de l'intégrale.
- $\int_a^b fg = \left(\int_a^b f\right)\left(\int_a^b g\right)$ : faux en général. Par exemple sur $[0\,;\,1]$ avec $f(x) = g(x) = x$, on a $\int_0^1 x^2\,dx = \frac13$ alors que $\left(\int_0^1 x\,dx\right)^2 = \left(\frac12\right)^2 = \frac14$.
- $\int_a^b 2f = 2\int_a^b f$ : vrai, cas particulier de la linéarité avec la constante $2$.
- $\int_a^b f^2 = \left(\int_a^b f\right)^2$ : faux en général (même contre-exemple : $\frac13 \ne \frac14$).

Les bonnes réponses sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
      difficulty: 1,
      skills: ["Linéarité", "Propriétés de l'intégrale", "Chasles"],
    },
    {
      title: "Intégrale d'une somme de puissances",
      prompt: r`Calculer $\int_0^1 (x^3 + x)\,dx$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.75, tolerance: 0 },
      hint: r`Une primitive de $x^3$ est $\frac{x^4}{4}$ et une primitive de $x$ est $\frac{x^2}{2}$.`,
      solution: r`Par linéarité, une primitive de $x^3+x$ est $\frac{x^4}{4} + \frac{x^2}{2}$. Donc
$$\int_0^1 (x^3+x)\,dx = \left[\frac{x^4}{4} + \frac{x^2}{2}\right]_0^1 = \frac14 + \frac12 - 0 = \frac34 = 0{,}75.$$
La valeur de l'intégrale est $\frac34$ (soit $0{,}75$).`,
      difficulty: 1,
      skills: ["Primitives", "Linéarité", "Intégrale définie"],
    },
    {
      title: "Linéarité de l'intégrale",
      prompt: r`On sait que $\int_0^1 f(x)\,dx = 2$ et $\int_0^1 g(x)\,dx = -3$. Que vaut $\int_0^1 \big(2f(x) - 3g(x)\big)\,dx$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 13, tolerance: 0 },
      hint: r`Applique la linéarité : $\int_a^b (\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$.`,
      solution: r`Par linéarité de l'intégrale :
$$\int_0^1 \big(2f(x) - 3g(x)\big)\,dx = 2\int_0^1 f(x)\,dx - 3\int_0^1 g(x)\,dx.$$
En remplaçant par les valeurs données : $2 \times 2 - 3 \times (-3) = 4 + 9 = 13$. La réponse est $13$.`,
      difficulty: 2,
      skills: ["Linéarité", "Calcul d'intégrale"],
    },
    {
      title: "Intégrale avec u′/u",
      prompt: r`Calculer $\int_0^2 \frac{2x}{x^2+1}\,dx$. (Donner la valeur arrondie à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.609, tolerance: 0.001 },
      hint: r`Remarque que le numérateur $2x$ est la dérivée de $x^2+1$, et que $x^2+1 > 0$. Une primitive de $\frac{u'}{u}$ est $\ln u$.`,
      solution: r`Posons $u(x) = x^2+1$. Alors $u'(x) = 2x$ et $u(x) > 0$ sur $\mathbb{R}$. Une primitive de $\frac{2x}{x^2+1}$ est donc $\ln(x^2+1)$. Ainsi
$$\int_0^2 \frac{2x}{x^2+1}\,dx = \left[\ln(x^2+1)\right]_0^2 = \ln(2^2+1) - \ln(0^2+1) = \ln 5 - \ln 1 = \ln 5.$$
Or $\ln 5 \approx 1{,}6094$, soit environ $1{,}609$ arrondi à $10^{-3}$.`,
      difficulty: 2,
      skills: ["Primitive de u′/u", "Logarithme", "Intégrale définie"],
    },
    {
      title: "Intégration par parties avec un binôme",
      prompt: r`Calculer $\int_0^1 (2x+3)e^x\,dx$. (Donner la valeur arrondie à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 7.155, tolerance: 0.001 },
      hint: r`Intègre par parties avec $u(x) = 2x+3$ et $v'(x) = e^x$.`,
      solution: r`Posons $u(x) = 2x+3$ et $v'(x) = e^x$, d'où $u'(x) = 2$ et $v(x) = e^x$. La formule d'intégration par parties donne
$$\int_0^1 (2x+3)e^x\,dx = \left[(2x+3)e^x\right]_0^1 - \int_0^1 2e^x\,dx.$$
Or $\left[(2x+3)e^x\right]_0^1 = 5e - 3$ et $\int_0^1 2e^x\,dx = 2(e-1) = 2e-2$. Ainsi
$$\int_0^1 (2x+3)e^x\,dx = (5e-3) - (2e-2) = 3e - 1.$$
Comme $e \approx 2{,}71828$, on obtient $3e - 1 \approx 7{,}1548$, soit environ $7{,}155$ arrondi à $10^{-3}$.`,
      difficulty: 2,
      skills: ["Intégration par parties", "Exponentielle", "Calcul exact"],
    },
    {
      title: "Primitive de la forme u′e^u",
      prompt: r`Donner une primitive sur $\mathbb{R}$ de $f(x) = (2x+1)e^{x^2+x}$. (Écrire l'exponentielle sous la forme exp(...).)`,
      type: "expression",
      answer: { type: "expression", expected: "exp(x^2+x)", variable: "x" },
      hint: r`Remarque que $x^2+x$ a pour dérivée $2x+1$ ; une primitive de $u'e^u$ est $e^u$.`,
      solution: r`Posons $u(x) = x^2+x$. Alors $u'(x) = 2x+1$, et $f(x) = u'(x)e^{u(x)}$. Une primitive de $u'e^u$ est $e^u$, donc $F(x) = e^{x^2+x}$ est une primitive de $f$ sur $\mathbb{R}$. Vérification : $F'(x) = u'(x)e^{u(x)} = (2x+1)e^{x^2+x}$. La réponse est $F(x) = \exp(x^2+x)$ (à une constante près).`,
      difficulty: 2,
      skills: ["Primitives", "Forme u′e^u", "Composée"],
    },
    {
      title: "Primitives à reconnaître",
      prompt: r`Parmi les propositions suivantes, lesquelles sont exactes ?`,
      type: "multi",
      options: [
        r`$F(x) = \frac{x^4}{4}$ est une primitive de $f(x) = x^3$ sur $\mathbb{R}$.`,
        r`$F(x) = \ln x$ est une primitive de $f(x) = \frac1x$ sur $]0\,;\,+\infty[$.`,
        r`$F(x) = 2e^{2x}$ est une primitive de $f(x) = e^{2x}$ sur $\mathbb{R}$.`,
        r`$F(x) = xe^x$ est une primitive de $f(x) = (x+1)e^x$ sur $\mathbb{R}$.`,
        r`$F(x) = \ln(x^2+1)$ est une primitive de $f(x) = \frac{1}{x^2+1}$ sur $\mathbb{R}$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Vérifie chaque proposition en dérivant $F$ et en comparant avec $f$.`,
      solution: r`Dérivons chaque fonction proposée :
- $F'(x) = \frac{4x^3}{4} = x^3$ : proposition 1 vraie.
- $F'(x) = \frac1x$ : proposition 2 vraie sur $]0\,;\,+\infty[$.
- $F'(x) = 2 \times 2e^{2x} = 4e^{2x} \ne e^{2x}$ : proposition 3 fausse.
- $F'(x) = 1 \times e^x + xe^x = (x+1)e^x$ : proposition 4 vraie.
- $F'(x) = \frac{2x}{x^2+1} \ne \frac{1}{x^2+1}$ : proposition 5 fausse.

Les bonnes réponses sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
      difficulty: 2,
      skills: ["Primitives usuelles", "Dérivation", "Vérification"],
    },
    {
      title: "Intégrale d'une fonction impaire",
      prompt: r`Sans calcul, que vaut $\int_{-1}^{1} x^3\,dx$ ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["0", "zero", "zéro", "nulle"],
      },
      hint: r`La fonction $x \mapsto x^3$ est impaire et l'intervalle $[-1\,;\,1]$ est symétrique par rapport à $0$.`,
      solution: r`La fonction $f(x) = x^3$ est impaire ($f(-x) = -f(x)$) et l'intervalle $[-1\,;\,1]$ est centré en $0$. L'intégrale d'une fonction impaire sur un intervalle symétrique est nulle : les aires situées de part et d'autre de l'axe des ordonnées se compensent. On peut aussi le vérifier par le calcul :
$$\int_{-1}^{1} x^3\,dx = \left[\frac{x^4}{4}\right]_{-1}^{1} = \frac14 - \frac14 = 0.$$
La réponse est $0$.`,
      difficulty: 2,
      skills: ["Parité", "Intégrale définie", "Symétrie"],
    },
    {
      title: "Aire entre une parabole et une droite",
      prompt: r`Quelle est l'aire, en unités d'aire, du domaine délimité par la parabole d'équation $y = x^2$ et la droite d'équation $y = x+2$ ?`,
      type: "qcm",
      options: [r`$\frac{9}{2}$`, r`$\frac{10}{3}$`, r`$\frac{9}{4}$`, r`$3$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Cherche d'abord les abscisses des points d'intersection en résolvant $x^2 = x+2$, puis intègre la différence « droite moins parabole » entre ces bornes.`,
      solution: r`Les courbes se coupent lorsque $x^2 = x+2$, soit $x^2 - x - 2 = 0$. Le discriminant vaut $\Delta = 1 + 8 = 9$, d'où $x = \frac{1-3}{2} = -1$ ou $x = \frac{1+3}{2} = 2$. Sur $[-1\,;\,2]$, la droite est au-dessus de la parabole (par exemple en $x = 0$, $2 > 0$). L'aire vaut donc
$$\int_{-1}^{2} \big((x+2) - x^2\big)\,dx = \left[\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-1}^{2}.$$
En $x = 2$ : $\frac42 + 4 - \frac83 = 6 - \frac83 = \frac{10}{3}$.
En $x = -1$ : $\frac12 - 2 + \frac13 = -\frac76$.
Ainsi l'aire vaut $\frac{10}{3} - \left(-\frac76\right) = \frac{20}{6} + \frac76 = \frac{27}{6} = \frac92$ unités d'aire. La bonne réponse est $\frac92$.`,
      difficulty: 3,
      skills: ["Aire entre deux courbes", "Intégrale définie", "Équation du second degré"],
    },
    {
      title: "Limite d'une suite d'intégrales",
      prompt: r`Pour tout entier naturel $n$, on pose $I_n = \int_0^1 \frac{x^n}{1+x}\,dx$. Quelle est la limite de la suite $(I_n)$ quand $n$ tend vers $+\infty$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$\ln 2$`, r`$+\infty$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Pour $x \in [0\,;\,1]$, encadre $\frac{x^n}{1+x}$ par $0$ et $x^n$, puis calcule $\int_0^1 x^n\,dx$.`,
      solution: r`Pour tout $x \in [0\,;\,1]$, on a $1+x \ge 1$ et $x^n \ge 0$, donc
$$0 \le \frac{x^n}{1+x} \le x^n.$$
En intégrant sur $[0\,;\,1]$ (les bornes sont dans le bon ordre), on obtient
$$0 \le I_n \le \int_0^1 x^n\,dx = \left[\frac{x^{n+1}}{n+1}\right]_0^1 = \frac{1}{n+1}.$$
Comme $\lim_{n\to+\infty} \frac{1}{n+1} = 0$, le théorème des gendarmes donne $\lim_{n\to+\infty} I_n = 0$. La bonne réponse est $0$.`,
      difficulty: 3,
      skills: ["Suite d'intégrales", "Encadrement", "Théorème des gendarmes"],
    },
    {
      title: "Valeur moyenne d'une exponentielle",
      prompt: r`Quelle est la valeur moyenne de $f(x) = e^{2x}$ sur l'intervalle $[0\,;\,1]$ ?`,
      type: "qcm",
      options: [
        r`$\frac{e^2-1}{2}$`,
        r`$e^2-1$`,
        r`$\frac{e-1}{2}$`,
        r`$\frac{e^2}{2}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`La valeur moyenne sur $[a\,;\,b]$ vaut $\frac{1}{b-a}\int_a^b f(x)\,dx$. Une primitive de $e^{2x}$ est $\frac12 e^{2x}$.`,
      solution: r`La valeur moyenne de $f$ sur $[0\,;\,1]$ est
$$\mu = \frac{1}{1-0}\int_0^1 e^{2x}\,dx = \left[\frac{1}{2}e^{2x}\right]_0^1 = \frac{1}{2}e^2 - \frac{1}{2}e^0 = \frac{e^2-1}{2}.$$
La bonne réponse est $\frac{e^2-1}{2}$ (valeur approchée $3{,}195$).`,
      difficulty: 3,
      skills: ["Valeur moyenne", "Primitive de exp(ax)", "Intégrale définie"],
    },
    {
      title: "Intégration par parties avec ln x",
      prompt: r`Calculer $\int_1^e x^2\ln x\,dx$. (Donner la valeur arrondie à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 4.575, tolerance: 0.001 },
      hint: r`Pose $u(x) = \ln x$ et $v'(x) = x^2$, donc $u'(x) = \frac1x$ et $v(x) = \frac{x^3}{3}$.`,
      solution: r`Posons $u(x) = \ln x$ et $v'(x) = x^2$, d'où $u'(x) = \frac1x$ et $v(x) = \frac{x^3}{3}$. La formule d'intégration par parties donne
$$\int_1^e x^2\ln x\,dx = \left[\frac{x^3}{3}\ln x\right]_1^e - \int_1^e \frac{x^3}{3} \times \frac1x\,dx = \left[\frac{x^3}{3}\ln x\right]_1^e - \frac13\int_1^e x^2\,dx.$$
Or $\left[\frac{x^3}{3}\ln x\right]_1^e = \frac{e^3}{3} \times 1 - \frac{1}{3} \times 0 = \frac{e^3}{3}$, et
$$\frac13\int_1^e x^2\,dx = \frac13\left[\frac{x^3}{3}\right]_1^e = \frac{e^3-1}{9}.$$
Ainsi
$$\int_1^e x^2\ln x\,dx = \frac{e^3}{3} - \frac{e^3-1}{9} = \frac{3e^3 - e^3 + 1}{9} = \frac{2e^3+1}{9}.$$
Comme $e^3 \approx 20{,}0855$, on obtient $\frac{2 \times 20{,}0855 + 1}{9} \approx \frac{41{,}171}{9} \approx 4{,}5746$, soit environ $4{,}575$ arrondi à $10^{-3}$.`,
      difficulty: 3,
      skills: ["Intégration par parties", "Logarithme", "Calcul exact"],
    },
  ],
};
