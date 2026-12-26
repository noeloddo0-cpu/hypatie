import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'entraînement — Terminale spécialité (nouveau programme 2027).
 * Quinze exercices supplémentaires pour chacun des deux chapitres :
 * - tle-derivation-convexite (Dérivation, convexité et applications)
 * - tle-logarithme (Fonction logarithme népérien)
 * Répartition par chapitre : 5 exercices de difficulté 1, 6 de difficulté 2,
 * 4 de difficulté 3 ; 4 QCM, 2 multi, 6 numeric, 1 expression, 2 short.
 */
export const banqueTerminale2: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  // Dérivation, convexité et applications
  // -------------------------------------------------------------------------
  "tle-derivation-convexite": [
    {
      title: "Dérivée d'une puissance affine",
      prompt: r`Quelle est la dérivée de $f(x) = (2x-5)^4$ sur $\mathbb{R}$ ?`,
      type: "qcm",
      options: [
        r`$4(2x-5)^3$`,
        r`$2(2x-5)^3$`,
        r`$8(2x-5)^3$`,
        r`$8(2x-5)^4$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`$f = u^4$ avec $u(x) = 2x-5$ : applique $(u^n)' = n u' u^{n-1}$.`,
      solution: r`On pose $u(x) = 2x-5$, donc $u'(x) = 2$. Avec $f = u^4$, la formule de dérivation d'une fonction composée donne
$$f'(x) = 4\,u'(x)\,u(x)^3 = 4 \times 2 \times (2x-5)^3 = 8(2x-5)^3.$$
La bonne réponse est $8(2x-5)^3$.`,
      difficulty: 1,
      skills: ["Fonction composée", "Dérivation"],
    },
    {
      title: "Dérivée en un point d'un carré composé",
      prompt: r`Soit $f(x) = (x^2+3)^2$. Que vaut $f'(1)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 16, tolerance: 0 },
      hint: r`Écris $f = u^2$ avec $u(x) = x^2+3$, puis $f'(x) = 2u(x)u'(x)$.`,
      solution: r`On pose $u(x) = x^2+3$, donc $u'(x) = 2x$. Alors
$$f'(x) = 2\,u(x)\,u'(x) = 2(x^2+3)(2x) = 4x(x^2+3).$$
En $x = 1$ : $f'(1) = 4 \times 1 \times (1^2+3) = 4 \times 4 = 16$.`,
      difficulty: 1,
      skills: ["Fonction composée", "Dérivée en un point"],
    },
    {
      title: "Concavité d'un trinôme du second degré",
      prompt: r`Soit $f(x) = -x^2+3x-1$. Quelle est la convexité de $f$ sur $\mathbb{R}$ ?`,
      type: "qcm",
      options: [
        r`$f$ est concave sur $\mathbb{R}$`,
        r`$f$ est convexe sur $\mathbb{R}$`,
        r`$f$ est convexe sur $[0\,;\,+\infty[$ seulement`,
        r`$f$ n'est ni convexe ni concave sur $\mathbb{R}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $f'(x)$ puis $f''(x)$ et étudie le signe de $f''$ sur $\mathbb{R}$.`,
      solution: r`On a $f'(x) = -2x+3$ et $f''(x) = -2$. Pour tout réel $x$, $f''(x) < 0$ : la fonction $f$ est strictement concave sur $\mathbb{R}$. La bonne réponse est « $f$ est concave sur $\mathbb{R}$ ».`,
      difficulty: 1,
      skills: ["Dérivée seconde", "Convexité"],
    },
    {
      title: "Équation de la tangente en un point",
      prompt: r`Soit $f(x) = x^2-3x$. Quelle est l'équation de la tangente à la courbe de $f$ au point d'abscisse $2$ ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["y = x - 4", "y=x-4", "y = x -4", "x - 4", "x-4"],
      },
      hint: r`La tangente en $a$ a pour équation $y = f'(a)(x-a)+f(a)$. Calcule $f(2)$ et $f'(2)$.`,
      solution: r`On a $f(2) = 2^2 - 3 \times 2 = 4 - 6 = -2$. De plus $f'(x) = 2x-3$, donc $f'(2) = 4-3 = 1$. La tangente au point d'abscisse $2$ a pour équation
$$y = f'(2)(x-2)+f(2) = 1 \times (x-2) - 2 = x-4.$$
Réponse : $y = x-4$.`,
      difficulty: 1,
      skills: ["Tangente", "Dérivée en un point"],
    },
    {
      title: "Fonctions convexes sur R",
      prompt: r`Parmi les fonctions suivantes, lesquelles sont convexes sur $\mathbb{R}$ ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`$f(x)=x^2+3x-1$`,
        r`$g(x)=e^{-x}$`,
        r`$h(x)=-x^2+1$`,
        r`$k(x)=x^3$`,
        r`$m(x)=e^{2x}$`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: r`Pour chaque fonction, calcule la dérivée seconde et étudie son signe sur $\mathbb{R}$.`,
      solution: r`- $f(x)=x^2+3x-1$ : $f''(x)=2>0$, donc $f$ est convexe sur $\mathbb{R}$.
- $g(x)=e^{-x}$ : $g'(x)=-e^{-x}$ et $g''(x)=e^{-x}>0$, donc $g$ est convexe sur $\mathbb{R}$.
- $h(x)=-x^2+1$ : $h''(x)=-2<0$, donc $h$ est concave, elle n'est pas convexe.
- $k(x)=x^3$ : $k''(x)=6x$ est négatif pour $x<0$ et positif pour $x>0$ ; $k$ n'est pas convexe sur $\mathbb{R}$ entier (elle l'est seulement sur $[0\,;\,+\infty[$).
- $m(x)=e^{2x}$ : $m''(x)=4e^{2x}>0$, donc $m$ est convexe sur $\mathbb{R}$.

Les bonnes réponses sont $f$, $g$ et $m$.`,
      difficulty: 1,
      skills: ["Convexité", "Dérivée seconde"],
    },
    {
      title: "Nombre de points d'inflexion d'un polynôme de degré 4",
      prompt: r`Combien la courbe de $f(x) = x^4 - 4x^3$ admet-elle de points d'inflexion ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`Calcule $f''(x)$, factorise-la, puis cherche où elle change de signe.`,
      solution: r`On a $f'(x) = 4x^3 - 12x^2$ et $f''(x) = 12x^2 - 24x = 12x(x-2)$. Le signe de $f''$ est celui de $x(x-2)$ : positif sur $]-\infty\,;\,0[$, négatif sur $]0\,;\,2[$, positif sur $]2\,;\,+\infty[$. La dérivée seconde change de signe en $x=0$ et en $x=2$ : la courbe admet donc deux points d'inflexion, de coordonnées $(0\,;\,0)$ et $(2\,;\,-16)$. Réponse : $2$ points d'inflexion.`,
      difficulty: 2,
      skills: ["Dérivée seconde", "Point d'inflexion"],
    },
    {
      title: "Vrai ou faux sur la convexité",
      prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. Lesquelles des affirmations suivantes sont vraies ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`Si $f''(x) \ge 0$ pour tout $x \in I$, alors la courbe de $f$ est située au-dessus de chacune de ses tangentes sur $I$.`,
        r`Si $f$ est concave sur $I$, alors $f'$ est décroissante sur $I$.`,
        r`Si $f''(a) = 0$, alors la courbe de $f$ admet un point d'inflexion en $a$.`,
        r`Une fonction convexe sur $I$ peut être décroissante sur $I$.`,
        r`La courbe d'une fonction convexe sur $I$ est située au-dessus de ses cordes.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Rappelle les caractérisations : convexité $\iff f'' \ge 0 \iff f'$ croissante, et le rôle du changement de signe de $f''$ pour un point d'inflexion.`,
      solution: r`- Première affirmation (vraie) : $f'' \ge 0$ signifie que $f$ est convexe, donc sa courbe est au-dessus de chacune de ses tangentes.
- Deuxième affirmation (vraie) : $f$ concave $\iff f'' \le 0 \iff f'$ décroissante.
- Troisième affirmation (fausse) : il faut que $f''$ change de signe en $a$. Par exemple $f(x)=x^4$ vérifie $f''(0)=0$, mais $f''(x)=12x^2 \ge 0$ ne change pas de signe : il n'y a pas de point d'inflexion en $0$.
- Quatrième affirmation (vraie) : $f(x)=e^{-x}$ est convexe sur $\mathbb{R}$ ($f''(x)=e^{-x}>0$) et strictement décroissante sur $\mathbb{R}$.
- Cinquième affirmation (fausse) : la courbe d'une fonction convexe est située au-dessous de ses cordes ; c'est la courbe d'une fonction concave qui est au-dessus de ses cordes.

Les bonnes réponses sont les affirmations 1, 2 et 4.`,
      difficulty: 2,
      skills: ["Convexité", "Caractérisations", "Point d'inflexion"],
    },
    {
      title: "Dérivée d'un quotient logarithmique",
      prompt: r`Donner l'expression de la dérivée de $f(x) = \frac{\ln x}{x}$ sur $]0\,;\,+\infty[$.`,
      type: "expression",
      answer: { type: "expression", expected: "(1-ln(x))/x^2", variable: "x" },
      hint: r`Applique la dérivée d'un quotient $\left(\frac uv\right)' = \frac{u'v-uv'}{v^2}$ avec $u(x)=\ln x$ et $v(x)=x$.`,
      solution: r`On a $u(x)=\ln x$, donc $u'(x)=\frac1x$, et $v(x)=x$, donc $v'(x)=1$. Ainsi
$$f'(x) = \frac{\frac1x \times x - \ln x \times 1}{x^2} = \frac{1-\ln x}{x^2}.$$
Réponse : $f'(x) = \frac{1-\ln x}{x^2}$.`,
      difficulty: 2,
      skills: ["Dérivée d'un quotient", "Logarithme"],
    },
    {
      title: "Dérivée d'une racine composée en un point",
      prompt: r`Soit $f(x) = \sqrt{x^2+3x}$. Que vaut $f'(1)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 1.25, tolerance: 0 },
      hint: r`Écris $f = \sqrt u$ avec $u(x)=x^2+3x$, puis $f'(x) = \frac{u'(x)}{2\sqrt{u(x)}}$.`,
      solution: r`On pose $u(x)=x^2+3x$, donc $u'(x)=2x+3$. Alors
$$f'(x) = \frac{2x+3}{2\sqrt{x^2+3x}}.$$
En $x=1$ : $f'(1) = \frac{2 \times 1 + 3}{2\sqrt{1^2+3 \times 1}} = \frac{5}{2\sqrt 4} = \frac{5}{4} = 1{,}25$.`,
      difficulty: 2,
      skills: ["Fonction composée", "Racine carrée", "Dérivée en un point"],
    },
    {
      title: "Point d'inflexion d'une fonction exponentielle",
      prompt: r`Soit $f(x) = x e^x$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -2, tolerance: 0 },
      hint: r`Calcule $f'(x)$ puis $f''(x)$ à l'aide de la dérivée d'un produit ; cherche où $f''$ change de signe.`,
      solution: r`Avec la dérivée d'un produit : $f'(x) = 1 \times e^x + x e^x = (x+1)e^x$. Puis
$$f''(x) = 1 \times e^x + (x+1)e^x = (x+2)e^x.$$
Comme $e^x > 0$ pour tout réel $x$, $f''(x)$ a le signe de $x+2$ : négatif sur $]-\infty\,;\,-2[$, positif sur $]-2\,;\,+\infty[$. La convexité change en $x=-2$ : la courbe admet un point d'inflexion d'abscisse $-2$ (son ordonnée est $f(-2) = -2e^{-2}$).`,
      difficulty: 2,
      skills: ["Dérivée seconde", "Point d'inflexion", "Exponentielle"],
    },
    {
      title: "Convexité de x + 1/x",
      prompt: r`La fonction $f(x) = x + \frac1x$ est définie sur $]0\,;\,+\infty[$. Est-elle convexe ou concave sur cet intervalle ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["convexe", "strictement convexe", "elle est convexe", "f est convexe"],
      },
      hint: r`Calcule $f''(x)$ et étudie son signe pour $x>0$.`,
      solution: r`On a $f'(x) = 1 - \frac{1}{x^2}$, puis $f''(x) = \frac{2}{x^3}$. Pour tout $x > 0$, $f''(x) > 0$ : la fonction $f$ est strictement convexe sur $]0\,;\,+\infty[$. Réponse : convexe.`,
      difficulty: 2,
      skills: ["Convexité", "Dérivée seconde"],
    },
    {
      title: "Minimum avec racine carrée",
      prompt: r`Soit $f(x) = x - 2\sqrt{x}$ définie sur $]0\,;\,+\infty[$. Quelle est la valeur minimale de $f$ sur cet intervalle ?`,
      type: "numeric",
      answer: { type: "numeric", value: -1, tolerance: 0 },
      hint: r`Calcule $f'(x)$, mets-le sous la forme $\frac{\sqrt x - 1}{\sqrt x}$ et étudie son signe.`,
      solution: r`On a
$$f'(x) = 1 - 2 \times \frac{1}{2\sqrt x} = 1 - \frac{1}{\sqrt x} = \frac{\sqrt x - 1}{\sqrt x}.$$
Sur $]0\,;\,+\infty[$, $\sqrt x > 0$, donc $f'(x)$ a le signe de $\sqrt x - 1$ : négatif pour $0 < x < 1$, positif pour $x > 1$. La fonction $f$ est donc décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle atteint son minimum en $x = 1$, et ce minimum vaut
$$f(1) = 1 - 2\sqrt 1 = 1 - 2 = -1.$$`,
      difficulty: 3,
      skills: ["Optimisation", "Dérivée composée", "Signe de la dérivée"],
    },
    {
      title: "Inégalité de concavité pour la racine carrée",
      prompt: r`Soit $a > 0$. La fonction $x \mapsto \sqrt x$ est concave sur $[0\,;\,+\infty[$. Quelle inégalité obtient-on en utilisant sa tangente au point d'abscisse $a$ ?`,
      type: "qcm",
      options: [
        r`$\sqrt{x} \ge \frac{x+a}{2\sqrt{a}}$ pour tout $x \ge 0$`,
        r`$\sqrt{x} \le \frac{x-a}{2\sqrt{a}}$ pour tout $x \ge 0$`,
        r`$\sqrt{x} \le \frac{x+a}{2\sqrt{a}}$ pour tout $x \ge 0$`,
        r`$\sqrt{x} \ge \frac{x-a}{2\sqrt{a}}$ pour tout $x \ge 0$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`Écris l'équation de la tangente en $a$ : $y = \sqrt a + \frac{1}{2\sqrt a}(x-a)$, puis simplifie. Pour une fonction concave, la courbe est en dessous de ses tangentes.`,
      solution: r`La dérivée de $x \mapsto \sqrt x$ est $x \mapsto \frac{1}{2\sqrt x}$, donc la tangente au point d'abscisse $a > 0$ a pour équation
$$y = \sqrt a + \frac{1}{2\sqrt a}(x-a) = \frac{2a + x - a}{2\sqrt a} = \frac{x+a}{2\sqrt a}.$$
La fonction racine carrée est concave (sa dérivée seconde $-\frac{1}{4x\sqrt x}$ est strictement négative sur $]0\,;\,+\infty[$), donc sa courbe est située en dessous de ses tangentes : pour tout $x \ge 0$,
$$\sqrt{x} \le \frac{x+a}{2\sqrt a}.$$
En particulier, en remplaçant $x$ par $b > 0$, on retrouve l'inégalité classique $\sqrt{ab} \le \frac{a+b}{2}$. La bonne réponse est $\sqrt{x} \le \frac{x+a}{2\sqrt{a}}$.`,
      difficulty: 3,
      skills: ["Convexité", "Tangente", "Inégalité", "Racine carrée"],
    },
    {
      title: "Point d'inflexion et paramètre",
      prompt: r`Soit $a$ un réel et $f(x) = x^3 + ax^2 + 3x$. Pour quelle valeur de $a$ la courbe de $f$ admet-elle un point d'inflexion d'abscisse $1$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -3, tolerance: 0 },
      hint: r`Un point d'inflexion d'abscisse $1$ impose $f''(1)=0$ ; vérifie ensuite que $f''$ change bien de signe en $1$.`,
      solution: r`On a $f'(x) = 3x^2 + 2ax + 3$ et $f''(x) = 6x + 2a$. La condition $f''(1) = 0$ donne $6 + 2a = 0$, soit $a = -3$. Réciproquement, si $a=-3$, alors $f''(x) = 6x - 6 = 6(x-1)$, qui est négatif pour $x<1$ et positif pour $x>1$ : la courbe admet bien un point d'inflexion d'abscisse $1$. Réponse : $a = -3$.`,
      difficulty: 3,
      skills: ["Point d'inflexion", "Dérivée seconde", "Paramètre"],
    },
    {
      title: "Maximum d'une fraction rationnelle",
      prompt: r`Soit $f(x) = \frac{x}{x^2+1}$ définie sur $\mathbb{R}$. Quelle est la valeur maximale de $f$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0 },
      hint: r`Calcule $f'(x)$, montre que $f'(x)$ a le signe de $1-x^2$, puis détermine le maximum.`,
      solution: r`On écrit $u(x)=x$ et $v(x)=x^2+1$, avec $u'(x)=1$ et $v'(x)=2x$. Alors
$$f'(x) = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{1-x^2}{(x^2+1)^2}.$$
Le dénominateur est strictement positif, donc $f'(x)$ a le signe de $1-x^2 = (1-x)(1+x)$ : négatif sur $]-\infty\,;\,-1[$, positif sur $]-1\,;\,1[$, négatif sur $]1\,;\,+\infty[$. La fonction $f$ est donc décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$. Le maximum est atteint en $x=1$ et vaut
$$f(1) = \frac{1}{1^2+1} = \frac12 = 0{,}5.$$`,
      difficulty: 3,
      skills: ["Optimisation", "Dérivée d'un quotient", "Signe de la dérivée"],
    },
  ],
  // -------------------------------------------------------------------------
  // Fonction logarithme népérien
  // -------------------------------------------------------------------------
  "tle-logarithme": [
    {
      title: "Logarithme d'un carré",
      prompt: r`Pour tout réel $x > 0$, que vaut $\ln(x^2)$ ?`,
      type: "qcm",
      options: [
        r`$2\ln x$`,
        r`$(\ln x)^2$`,
        r`$\ln 2 \times \ln x$`,
        r`$\ln(2x)$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Utilise $\ln(a^n) = n\ln a$ pour $a>0$ et $n \in \mathbb{Z}$.`,
      solution: r`Pour $x>0$, on peut écrire $x^2 = x \times x$, donc
$$\ln(x^2) = \ln(x \times x) = \ln x + \ln x = 2\ln x.$$
La bonne réponse est $2\ln x$. Remarque : l'égalité $\ln(x^2) = 2\ln x$ n'est valable que pour $x>0$ ; pour $x \ne 0$, on a plus généralement $\ln(x^2) = 2\ln|x|$.`,
      difficulty: 1,
      skills: ["Propriétés de ln"],
    },
    {
      title: "Quotient de logarithmes",
      prompt: r`Que vaut $\frac{\ln 8}{\ln 2}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`Écris $8$ comme une puissance de $2$, puis utilise $\ln(a^n) = n\ln a$.`,
      solution: r`Comme $8 = 2^3$, on a $\ln 8 = \ln(2^3) = 3\ln 2$. Donc
$$\frac{\ln 8}{\ln 2} = \frac{3\ln 2}{\ln 2} = 3$$
car $\ln 2 \ne 0$.`,
      difficulty: 1,
      skills: ["Propriétés de ln", "Puissances"],
    },
    {
      title: "Équation ln x = -2",
      prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x = -2$. Donner une valeur approchée de la solution à $10^{-3}$ près.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.135, tolerance: 0.001 },
      hint: r`Utilise la fonction réciproque : $\ln x = y \iff x = e^y$.`,
      solution: r`Pour tout réel $y$ et tout $x>0$, $\ln x = y \iff x = e^y$. Ici $y=-2$, donc l'unique solution est
$$x = e^{-2} = \frac{1}{e^2} \approx 0{,}1353.$$
À $10^{-3}$ près, $x \approx 0{,}135$.`,
      difficulty: 1,
      skills: ["Équations", "Fonction réciproque"],
    },
    {
      title: "Expressions égales à ln 6",
      prompt: r`Lesquelles des expressions suivantes sont égales à $\ln 6$ ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`$\ln 2 + \ln 3$`,
        r`$\ln 12 - \ln 2$`,
        r`$2\ln 3$`,
        r`$\frac{\ln 36}{2}$`,
        r`$\ln 2 \times \ln 3$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Utilise $\ln(ab)=\ln a+\ln b$, $\ln\left(\frac ab\right)=\ln a-\ln b$ et $\ln(a^n)=n\ln a$.`,
      solution: r`- $\ln 2 + \ln 3 = \ln(2 \times 3) = \ln 6$ : oui.
- $\ln 12 - \ln 2 = \ln\left(\frac{12}{2}\right) = \ln 6$ : oui.
- $2\ln 3 = \ln(3^2) = \ln 9 \ne \ln 6$ : non.
- $\frac{\ln 36}{2} = \frac12\ln 36 = \ln\left(36^{1/2}\right) = \ln 6$ : oui.
- $\ln 2 \times \ln 3$ est un produit de logarithmes, et il n'existe aucune formule pour le transformer en un logarithme d'un quotient. Numériquement, $\ln 2 \times \ln 3 \approx 0{,}762$ alors que $\ln 6 \approx 1{,}792$ : non.

Les bonnes réponses sont $\ln 2 + \ln 3$, $\ln 12 - \ln 2$ et $\frac{\ln 36}{2}$.`,
      difficulty: 1,
      skills: ["Propriétés de ln"],
    },
    {
      title: "Logarithme décimal de 1000",
      prompt: r`Que vaut $\log(1000)$, où $\log$ désigne le logarithme décimal ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["3", "trois", "log(1000) = 3"],
      },
      hint: r`Le logarithme décimal vérifie $\log(10^n) = n$ pour tout entier relatif $n$. Écris $1000$ comme une puissance de $10$.`,
      solution: r`Par définition, $\log x = \frac{\ln x}{\ln 10}$. Comme $1000 = 10^3$,
$$\log(1000) = \log(10^3) = \frac{\ln(10^3)}{\ln 10} = \frac{3\ln 10}{\ln 10} = 3.$$
Réponse : $\log(1000) = 3$.`,
      difficulty: 1,
      skills: ["Logarithme décimal", "Propriétés de ln"],
    },
    {
      title: "Ensemble de solutions d'une inéquation logarithmique",
      prompt: r`Quel est l'ensemble des solutions de l'inéquation $\ln(3x-6) > 0$ ?`,
      type: "qcm",
      options: [
        r`$]0\,;\,+\infty[$`,
        r`$]2\,;\,+\infty[$`,
        r`$]\frac73\,;\,+\infty[$`,
        r`$[\frac73\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`Cherche le domaine de définition, écris $0 = \ln 1$, puis utilise la stricte croissance de $\ln$.`,
      solution: r`Le logarithme n'est défini que si $3x-6 > 0$, soit $x > 2$. Pour $x > 2$,
$$\ln(3x-6) > 0 \iff \ln(3x-6) > \ln 1 \iff 3x-6 > 1$$
car $\ln$ est strictement croissante sur $]0\,;\,+\infty[$. On obtient $3x > 7$, soit $x > \frac73$. Comme $\frac73 > 2$, la condition du domaine est automatiquement vérifiée. Ainsi $S = ]\frac73\,;\,+\infty[$. La bonne réponse est $]\frac73\,;\,+\infty[$.`,
      difficulty: 2,
      skills: ["Inéquations", "Domaine de définition"],
    },
    {
      title: "Équation avec ln(x-2) et ln(x+2)",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\ln(x-2) + \ln(x+2) = 0$. Donner une valeur approchée de la solution à $10^{-3}$ près.`,
      type: "numeric",
      answer: { type: "numeric", value: 2.236, tolerance: 0.001 },
      hint: r`Détermine le domaine ($x-2>0$ et $x+2>0$), puis regroupe les logarithmes en $\ln\big((x-2)(x+2)\big) = 0$.`,
      solution: r`L'équation est définie si $x-2 > 0$ et $x+2 > 0$, c'est-à-dire si $x > 2$. Pour $x > 2$,
$$\ln(x-2)+\ln(x+2) = \ln\big((x-2)(x+2)\big) = \ln(x^2-4).$$
L'équation devient alors
$$\ln(x^2-4) = 0 \iff x^2-4 = 1 \iff x^2 = 5 \iff x = \sqrt 5 \text{ ou } x = -\sqrt 5.$$
Comme on doit avoir $x > 2$, seule la solution $x = \sqrt 5 \approx 2{,}236$ convient.`,
      difficulty: 2,
      skills: ["Équation logarithmique", "Domaine de définition"],
    },
    {
      title: "Plus petit entier solution d'une inéquation",
      prompt: r`Résoudre l'inéquation $\ln(x+3) \ge 2$. Quel est le plus petit nombre entier solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: r`Le domaine est $x > -3$. Écris $2 = \ln(e^2)$, puis utilise la stricte croissance de $\ln$ et compare $e^2-3$ à $4$ et $5$.`,
      solution: r`Le domaine est $x+3 > 0$, soit $x > -3$. Pour $x > -3$,
$$\ln(x+3) \ge 2 \iff \ln(x+3) \ge \ln(e^2) \iff x+3 \ge e^2 \iff x \ge e^2-3.$$
Or $e \approx 2{,}718$, donc $e^2 \approx 7{,}389$ et $e^2-3 \approx 4{,}389$. L'ensemble des solutions est donc $[e^2-3\,;\,+\infty[$ (la condition $x>-3$ est vérifiée par ces valeurs). Comme $4 < 4{,}389 < 5$, le plus petit entier solution est $5$.`,
      difficulty: 2,
      skills: ["Inéquations", "Comparaison", "Fonction réciproque"],
    },
    {
      title: "Limite de x ln x en 0",
      prompt: r`Que vaut $\lim_{x\to 0^+} x\ln x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0, tolerance: 0 },
      hint: r`C'est une forme indéterminée $0 \times (-\infty)$. Pose $t = -\ln x$ (donc $x = e^{-t}$) ou utilise la limite de croissances comparées $\lim_{t\to+\infty} t e^{-t} = 0$.`,
      solution: r`Quand $x \to 0^+$, on a $x \to 0$ et $\ln x \to -\infty$ : c'est une forme indéterminée. Posons $t = -\ln x$, donc $x = e^{-t}$. Quand $x \to 0^+$, on a $t \to +\infty$. Alors
$$x\ln x = e^{-t} \times (-t) = -\frac{t}{e^t}.$$
Par croissances comparées, $\lim_{t\to+\infty} \frac{t}{e^t} = 0$, donc
$$\lim_{x\to 0^+} x\ln x = 0.$$`,
      difficulty: 2,
      skills: ["Croissances comparées", "Limite en 0", "Changement de variable"],
    },
    {
      title: "Dérivée de (x+1) ln x",
      prompt: r`Donner l'expression de la dérivée de $f(x) = (x+1)\ln x$ sur $]0\,;\,+\infty[$.`,
      type: "expression",
      answer: { type: "expression", expected: "ln(x)+1+1/x", variable: "x" },
      hint: r`Applique la dérivée d'un produit $(uv)' = u'v + uv'$ avec $u(x)=x+1$ et $v(x)=\ln x$.`,
      solution: r`On a $u(x)=x+1$, donc $u'(x)=1$, et $v(x)=\ln x$, donc $v'(x)=\frac1x$. Ainsi
$$f'(x) = 1 \times \ln x + (x+1) \times \frac1x = \ln x + \frac{x+1}{x} = \ln x + 1 + \frac1x.$$
Réponse : $f'(x) = \ln x + 1 + \frac1x$.`,
      difficulty: 2,
      skills: ["Dérivée d'un produit", "Logarithme"],
    },
    {
      title: "Propriétés algébriques de ln",
      prompt: r`Lesquelles des affirmations suivantes sont vraies ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`Pour tous $a,b>0$, $\ln(ab)=\ln a+\ln b$.`,
        r`Pour tous $a,b>0$, $\ln(a+b)=\ln a+\ln b$.`,
        r`Pour tout $x>0$, $\ln(x^2)=2\ln x$.`,
        r`Pour tout réel $x$, $\ln(x^2)=2\ln x$.`,
        r`Pour tout $a>0$, $\ln\left(\frac1a\right)=-\ln a$.`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: r`Relis les propriétés algébriques de $\ln$ et pense au domaine de définition pour la quatrième affirmation.`,
      solution: r`- Première affirmation (vraie) : c'est la formule fondamentale $\ln(ab)=\ln a+\ln b$ pour $a,b>0$.
- Deuxième affirmation (fausse) : il n'existe aucune formule pour $\ln(a+b)$. Par exemple $\ln(1+1)=\ln 2 \approx 0{,}693$ alors que $\ln 1 + \ln 1 = 0$.
- Troisième affirmation (vraie) : pour $x>0$, $\ln(x^2)=\ln(x \times x)=2\ln x$.
- Quatrième affirmation (fausse) : $\ln(x^2)$ est défini pour tout $x \ne 0$, tandis que $2\ln x$ n'est défini que pour $x>0$. Par exemple, pour $x=-1$, $\ln((-1)^2)=\ln 1 = 0$ alors que $2\ln(-1)$ n'existe pas.
- Cinquième affirmation (vraie) : $\ln\left(\frac1a\right)=\ln 1 - \ln a = -\ln a$.

Les bonnes réponses sont les affirmations 1, 3 et 5.`,
      difficulty: 2,
      skills: ["Propriétés de ln", "Domaine de définition"],
    },
    {
      title: "Nombre de solutions de ln x = -x",
      prompt: r`Combien l'équation $\ln x = -x$ possède-t-elle de solutions réelles ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`Une infinité`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Étudie la fonction $f(x) = \ln x + x$ sur $]0\,;\,+\infty[$ : calcule $f'(x)$, ses limites, puis applique le théorème de la bijection (TVI).`,
      solution: r`L'équation est définie sur $]0\,;\,+\infty[$ et équivaut à $\ln x + x = 0$. Posons $f(x) = \ln x + x$. Alors $f'(x) = \frac1x + 1 > 0$ pour tout $x>0$ : $f$ est strictement croissante sur $]0\,;\,+\infty[$. De plus,
$$\lim_{x\to 0^+} f(x) = -\infty \qquad \text{et} \qquad \lim_{x\to+\infty} f(x) = +\infty.$$
D'après le théorème de la bijection (ou le théorème des valeurs intermédiaires pour une fonction strictement monotone), l'équation $f(x)=0$ admet une unique solution dans $]0\,;\,+\infty[$. Elle est comprise entre $0{,}5$ et $1$, car $f(0{,}5) = \ln 0{,}5 + 0{,}5 \approx -0{,}193 < 0$ et $f(1) = 1 > 0$. L'équation admet donc exactement $1$ solution.`,
      difficulty: 3,
      skills: ["Équations", "Théorème de la bijection", "Variations"],
    },
    {
      title: "Équation ln(x²-1) = ln(2x)",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\ln(x^2-1) = \ln(2x)$. Donner une valeur approchée de la solution à $10^{-3}$ près.`,
      type: "numeric",
      answer: { type: "numeric", value: 2.414, tolerance: 0.001 },
      hint: r`Cherche le domaine : $x^2-1>0$ et $2x>0$, donc $x>1$. Sur ce domaine, $\ln A = \ln B \iff A = B$.`,
      solution: r`L'équation est définie si $x^2-1>0$ et $2x>0$. La condition $2x>0$ donne $x>0$, et elle rend alors $x^2-1>0$ équivalent à $x>1$. Le domaine de définition est donc $]1\,;\,+\infty[$.

Sur $]1\,;\,+\infty[$, la stricte croissance de $\ln$ donne
$$\ln(x^2-1) = \ln(2x) \iff x^2-1 = 2x \iff x^2 - 2x - 1 = 0.$$
Le discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times (-1) = 8$, d'où
$$x = \frac{2+\sqrt 8}{2} = 1+\sqrt 2 \qquad \text{ou} \qquad x = \frac{2-\sqrt 8}{2} = 1-\sqrt 2.$$
Or $1-\sqrt 2 < 1$, donc cette valeur n'appartient pas au domaine de définition. La seule solution est $x = 1+\sqrt 2 \approx 2{,}414$.`,
      difficulty: 3,
      skills: ["Équation logarithmique", "Domaine de définition", "Second degré"],
    },
    {
      title: "Primitive de 2x/(x²+1)",
      prompt: r`Soit $f(x) = \frac{2x}{x^2+1}$ définie sur $\mathbb{R}$. On note $F$ l'unique primitive de $f$ sur $\mathbb{R}$ telle que $F(0) = 0$. Que vaut $F(1)$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$2\ln 2$`, r`$\frac12\ln 2$`, r`$\ln 2$`],
      answer: { type: "qcm", correct: [3] },
      hint: r`Reconnais la forme $\frac{u'}{u}$ avec $u(x)=x^2+1>0$ : une primitive est $\ln u$. Détermine ensuite la constante avec $F(0)=0$.`,
      solution: r`Posons $u(x)=x^2+1$. Comme $u(x)>0$ pour tout réel $x$ et $u'(x)=2x$, on a $f(x)=\frac{u'(x)}{u(x)}$. Une primitive de $f$ sur $\mathbb{R}$ est donc $x \mapsto \ln(x^2+1)$, et les primitives de $f$ sont
$$F(x) = \ln(x^2+1) + C.$$
La condition $F(0)=0$ donne $\ln 1 + C = 0$, soit $C=0$. Ainsi $F(x)=\ln(x^2+1)$ et
$$F(1) = \ln(1^2+1) = \ln 2 \approx 0{,}693.$$
La bonne réponse est $\ln 2$.`,
      difficulty: 3,
      skills: ["Primitive", "Logarithme", "Forme u'/u"],
    },
    {
      title: "Tangente à la courbe de ln passant par l'origine",
      prompt: r`La tangente à la courbe de la fonction $x \mapsto \ln x$ au point d'abscisse $a > 0$ passe par l'origine du repère. Que vaut $a$ ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["e", "x = e", "x=e", "a = e", "a=e", "abscisse e"],
      },
      hint: r`L'équation de la tangente en $a$ est $y = \frac1a(x-a)+\ln a$. Écris qu'elle passe par $(0\,;\,0)$ et résous $\ln a - 1 = 0$.`,
      solution: r`La dérivée de $\ln$ est $x \mapsto \frac1x$, donc le coefficient directeur de la tangente au point d'abscisse $a$ est $\frac1a$. Cette tangente a pour équation
$$y = \frac1a(x-a) + \ln a = \frac{x}{a} - 1 + \ln a.$$
Elle passe par l'origine $(0\,;\,0)$ si et seulement si son ordonnée à l'origine est nulle :
$$-1 + \ln a = 0 \iff \ln a = 1 \iff a = e.$$
Ainsi $a = e$, et la tangente a alors pour équation $y = \frac{x}{e}$.`,
      difficulty: 3,
      skills: ["Tangente", "Équations", "Logarithme"],
    },
  ],
};
