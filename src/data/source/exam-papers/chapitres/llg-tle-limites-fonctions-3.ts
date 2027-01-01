import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Limites de fonctions n°3 (épreuve équilibrée).
 * Automatismes sur les limites de référence, fonction rationnelle et asymptotes,
 * croissances comparées, famille de fonctions avec racine carrée et paramètre.
 */
const exam: Exam = {
  id: "llg-tle-limites-fonctions-3",
  levelId: "terminale",
  chapterId: "tle-limites-fonctions",
  title: "Devoir type LLG / Henry-IV — Limites de fonctions (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur les limites de référence, fonction rationnelle et asymptotes, croissances comparées, famille de fonctions avec racine carrée et paramètre. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Limites de fonctions",
    "Asymptotes",
    "Croissances comparées",
    "Paramètre",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Automatismes : limites de référence
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : limites de référence",
      statement: r`Cet exercice vérifie la maîtrise des limites de référence et des règles opératoires sur les limites (somme, produit, quotient, inverse) en $+\infty$, en $-\infty$ et en un point. Aucune calculatrice n'est nécessaire : chaque réponse doit pouvoir être justifiée en une ou deux lignes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{3x^2-5x+2}{x^2+x-1}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`En $+\infty$, le numérateur et le dénominateur tendent vers $+\infty$ : forme indéterminée $\dfrac{\infty}{\infty}$. Pour $x\neq 0$, factorisons par $x^2$ :
$$\frac{3x^2-5x+2}{x^2+x-1}=\frac{x^2\left(3-\dfrac{5}{x}+\dfrac{2}{x^2}\right)}{x^2\left(1+\dfrac{1}{x}-\dfrac{1}{x^2}\right)}=\frac{3-\dfrac{5}{x}+\dfrac{2}{x^2}}{1+\dfrac{1}{x}-\dfrac{1}{x^2}}.$$
Quand $x\to+\infty$, les termes $\dfrac{5}{x}$, $\dfrac{2}{x^2}$, $\dfrac{1}{x}$ et $\dfrac{1}{x^2}$ tendent tous vers $0$. Le numérateur tend donc vers $3$ et le dénominateur vers $1$. Par quotient,
$$\lim_{x\to+\infty}\frac{3x^2-5x+2}{x^2+x-1}=\frac{3}{1}=3.$$
**Réponse :** $3$.`,
          skills: ["Limites en +∞", "Fraction rationnelle", "Terme dominant"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to 2^+}\frac{x+1}{x-2}$ ?`,
          options: [
            r`$-\infty$`,
            r`$+\infty$`,
            r`$0$`,
            r`$3$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Quand $x\to 2^+$, le numérateur $x+1$ tend vers $3>0$ et le dénominateur $x-2$ tend vers $0$. De plus, pour $x>2$, on a $x-2>0$ : le dénominateur tend vers $0$ par valeurs strictement positives. Le quotient de $3$ (positif) par un nombre positif tendant vers $0$ tend vers $+\infty$ :
$$\lim_{x\to 2^+}\frac{x+1}{x-2}=+\infty.$$
La bonne réponse est $+\infty$ (deuxième proposition).`,
          skills: ["Limite à droite", "Limite infinie", "Signe du dénominateur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\displaystyle\lim_{x\to+\infty}\left(\sqrt{x}-x\right)=0$.`,
            r`$\displaystyle\lim_{x\to-\infty}\left(x^3+x\right)=-\infty$.`,
            r`$\displaystyle\lim_{x\to 0}\frac{1}{x^2}=+\infty$.`,
            r`$\displaystyle\lim_{x\to+\infty}\left(\frac1x-\frac1{x^2}\right)=0$.`,
            r`$\displaystyle\lim_{x\to 2}\frac{x^2-4}{x-2}=0$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.75,
          solution: r`**Proposition 1.** Pour $x>0$, mettons $x$ en facteur : $\sqrt{x}-x=\sqrt{x}\left(1-\sqrt{x}\right)$. Or $\sqrt{x}\to+\infty$ et $1-\sqrt{x}\to-\infty$ quand $x\to+\infty$, donc par produit $\sqrt{x}-x\to-\infty$ (limite déterminée, le produit d'un positif infini par un négatif infini est négatif infini). La limite n'est pas $0$ : proposition fausse.

**Proposition 2.** Quand $x\to-\infty$, $x^3\to-\infty$ (puissance impaire) et $x\to-\infty$ : la somme de deux quantités qui tendent vers $-\infty$ tend vers $-\infty$, c'est une limite déterminée (pas de forme indéterminée). Proposition vraie.

**Proposition 3.** Pour $x\neq 0$, $x^2>0$ et $x^2\to 0$ quand $x\to 0$ (des deux côtés). L'inverse d'une quantité strictement positive qui tend vers $0$ tend vers $+\infty$ : $\displaystyle\lim_{x\to 0}\frac{1}{x^2}=+\infty$. Proposition vraie.

**Proposition 4.** $\displaystyle\lim_{x\to+\infty}\frac1x=0$ et $\displaystyle\lim_{x\to+\infty}\frac1{x^2}=0$, donc par différence $\displaystyle\lim_{x\to+\infty}\left(\frac1x-\frac1{x^2}\right)=0-0=0$ (limite déterminée). Proposition vraie.

**Proposition 5.** En $2$, $\dfrac{x^2-4}{x-2}=\dfrac{(x-2)(x+2)}{x-2}=x+2$ pour $x\neq 2$, donc la limite en $2$ vaut $2+2=4$ et non $0$. Proposition fausse.

Les propositions vraies sont les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Limites de référence", "Limites en l'infini", "Forme indéterminée", "Limite en un point"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Fonction rationnelle et asymptotes
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Fonction rationnelle et asymptotes",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}\setminus\{2\}$ par
$$f(x)=\frac{2x^2-5x+1}{x-2}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif est de déterminer les asymptotes de $\mathcal{C}$ et de préciser la position de la courbe par rapport à son asymptote oblique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelles sont les limites de $f$ en $2$ à gauche et à droite ?`,
          options: [
            r`$\displaystyle\lim_{x\to 2^+}f(x)=-\infty$ et $\displaystyle\lim_{x\to 2^-}f(x)=+\infty$`,
            r`$\displaystyle\lim_{x\to 2^+}f(x)=+\infty$ et $\displaystyle\lim_{x\to 2^-}f(x)=-\infty$`,
            r`$\displaystyle\lim_{x\to 2}f(x)=-\infty$`,
            r`$\displaystyle\lim_{x\to 2}f(x)=3$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Écrivons $f(x)$ sous forme réduite. Pour $x\neq 2$,
$$f(x)=2x-1-\frac{1}{x-2}.$$
Vérifions : $2x-1-\dfrac{1}{x-2}=\dfrac{(2x-1)(x-2)-1}{x-2}=\dfrac{2x^2-5x+2-1}{x-2}=\dfrac{2x^2-5x+1}{x-2}$. Quand $x\to 2$, le terme $2x-1$ tend vers $3$ (fini), tandis que $\dfrac{1}{x-2}$ tend vers $+\infty$ si $x\to 2^+$ et vers $-\infty$ si $x\to 2^-$. Ainsi :
- si $x\to 2^+$, alors $\dfrac{1}{x-2}\to+\infty$, donc $-\dfrac{1}{x-2}\to-\infty$ et $f(x)\to-\infty$ ;
- si $x\to 2^-$, alors $\dfrac{1}{x-2}\to-\infty$, donc $-\dfrac{1}{x-2}\to+\infty$ et $f(x)\to+\infty$.

La droite $x=2$ est asymptote verticale à $\mathcal{C}$. La première proposition est la bonne.`,
          skills: ["Asymptote verticale", "Limites à gauche et à droite", "Forme réduite"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la droite $\Delta\,:\,y=2x-1$ est asymptote oblique à $\mathcal{C}$ en $+\infty$ et en $-\infty$. Donner l'expression de l'ordonnée de $\Delta$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-1", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x\neq 2$, on a établi à la question précédente que
$$f(x)=2x-1-\frac{1}{x-2},$$
donc
$$f(x)-(2x-1)=-\frac{1}{x-2}.$$
Quand $x\to+\infty$ comme quand $x\to-\infty$, le dénominateur $x-2$ tend vers $\pm\infty$, donc son inverse tend vers $0$ :
$$\lim_{x\to+\infty}\bigl(f(x)-(2x-1)\bigr)=\lim_{x\to-\infty}\bigl(f(x)-(2x-1)\bigr)=0.$$
La droite $\Delta$ d'équation $y=2x-1$ est donc asymptote oblique à $\mathcal{C}$ en $+\infty$ et en $-\infty$. L'ordonnée de $\Delta$ s'écrit
$$y=2x-1.$$
**Réponse :** $2x-1$ (expression en fonction de $x$).`,
          skills: ["Asymptote oblique", "Division euclidienne", "Limite en l'infini"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x>2$, la courbe $\mathcal{C}$ est située au-dessous de $\Delta$.`,
            r`Pour tout $x<2$, la courbe $\mathcal{C}$ est située au-dessus de $\Delta$.`,
            r`La droite $\Delta$ coupe $\mathcal{C}$ en un point d'abscisse $2$.`,
            r`La droite $\Delta$ a pour équation $y=2x-1$.`,
            r`Pour tout $x\neq 2$, $f(x)-(2x-1)=\dfrac{1}{2-x}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2,
          solution: r`On a vu que, pour tout $x\neq 2$,
$$f(x)-(2x-1)=-\frac{1}{x-2}=\frac{1}{2-x}.$$
Le signe de cette différence est donc le signe de $\dfrac{1}{2-x}$, c'est-à-dire le signe de $2-x$ (puisque $1>0$).

- Si $x>2$, alors $2-x<0$, donc $\dfrac{1}{2-x}<0$ et $f(x)<2x-1$ : la courbe $\mathcal{C}$ est strictement au-dessous de $\Delta$. Proposition 1 vraie.
- Si $x<2$, alors $2-x>0$, donc $\dfrac{1}{2-x}>0$ et $f(x)>2x-1$ : la courbe $\mathcal{C}$ est strictement au-dessus de $\Delta$. Proposition 2 vraie.
- L'équation $f(x)=2x-1$ équivaudrait à $\dfrac{1}{2-x}=0$, impossible. La droite $\Delta$ ne coupe jamais $\mathcal{C}$ (et $x=2$ n'est pas dans le domaine de $f$). Proposition 3 fausse.
- L'équation de $\Delta$ est $y=2x-1$, établie à la question 2. Proposition 4 vraie.
- L'égalité $f(x)-(2x-1)=-\dfrac{1}{x-2}=\dfrac{1}{2-x}$ est vraie pour tout $x\neq 2$. Proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2, 4 et 5 (indices 0, 1, 3 et 4).`,
          skills: ["Position relative", "Asymptote oblique", "Signe d'une expression"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Croissances comparées
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Croissances comparées",
      statement: r`On rappelle les limites de croissance comparée suivantes, valables pour tout entier $n\geqslant 1$ :
$$\lim_{x\to+\infty}\frac{\ln x}{x^n}=0,\qquad \lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty,\qquad \lim_{x\to-\infty}x^n e^x=0.$$
L'objectif est d'utiliser ces résultats pour calculer des limites où se confrontent puissances, logarithme et exponentielle, en ramenant chaque expression à l'une des formes de référence.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\displaystyle\lim_{x\to+\infty}\frac{(\ln x)^2}{x}$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x>1$, on a $\ln x>0$, donc
$$\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt{x}}\right)^2.$$
Montrons que $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt{x}}=0$. Posons $t=\sqrt{x}$ ; alors $x=t^2$ et, quand $x\to+\infty$, $t\to+\infty$. De plus, $\ln x=\ln(t^2)=2\ln t$, d'où
$$\frac{\ln x}{\sqrt{x}}=\frac{2\ln t}{t}=2\cdot\frac{\ln t}{t}\xrightarrow[t\to+\infty]{}2\times 0=0,$$
par croissance comparée. Par composition avec la fonction carré (continue en $0$),
$$\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0^2=0.$$
On pouvait aussi écrire $x=\left(x^{1/3}\right)^3$ et utiliser $\dfrac{\ln x}{x^{1/3}}\to0$, ou simplement invoquer $\dfrac{\ln x}{x^n}\to0$ avec $n=1$ sous la forme $\dfrac{(\ln x)^2}{x}=\dfrac{\ln x}{x}\times\ln x$ — ce qui donnerait une forme $0\times\infty$, insuffisante : le changement de variable est donc préférable.
**Réponse :** la limite vaut $0$.`,
          skills: ["Croissances comparées", "Logarithme", "Changement de variable"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Que vaut $\displaystyle\lim_{x\to+\infty}\frac{e^x+x}{x^2}$ ?`,
          options: [
            r`$0$`,
            r`$1$`,
            r`$+\infty$`,
            r`$e$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Quand $x\to+\infty$, le numérateur $e^x+x$ et le dénominateur $x^2$ tendent vers $+\infty$ : forme indéterminée $\dfrac{\infty}{\infty}$. Mettons $e^x$ en facteur au numérateur (pour $x>0$) :
$$\frac{e^x+x}{x^2}=\frac{e^x\left(1+\dfrac{x}{e^x}\right)}{x^2}=\frac{e^x}{x^2}\left(1+\frac{x}{e^x}\right).$$
Par croissance comparée, $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^2}=+\infty$, donc $\displaystyle\lim_{x\to+\infty}\frac{x}{e^x}=0$ (inverse d'une quantité qui tend vers $+\infty$), et la parenthèse tend vers $1$. Par produit,
$$\lim_{x\to+\infty}\frac{e^x+x}{x^2}=+\infty\times 1=+\infty.$$
On pouvait aussi écrire $\dfrac{e^x+x}{x^2}=\dfrac{e^x}{x^2}+\dfrac1x$, somme de $+\infty$ et de $0$. La bonne réponse est $+\infty$ (troisième proposition).`,
          skills: ["Croissances comparées", "Exponentielle", "Forme indéterminée ∞/∞"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $\displaystyle\lim_{x\to-\infty}x^2e^x$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.25,
          solution: r`Quand $x\to-\infty$, $x^2\to+\infty$ et $e^x\to0^+$ : forme indéterminée $0\times\infty$. Posons $t=-x$ ; alors $t\to+\infty$, $x^2=t^2$ et $e^x=e^{-t}=\dfrac{1}{e^t}$. Ainsi
$$x^2e^x=\frac{t^2}{e^t}.$$
Or, par croissance comparée, $\displaystyle\lim_{t\to+\infty}\frac{e^t}{t^2}=+\infty$, donc son inverse $\dfrac{t^2}{e^t}$ tend vers $0$. Par conséquent,
$$\lim_{x\to-\infty}x^2e^x=0.$$
**Réponse :** la limite vaut $0$.`,
          skills: ["Croissances comparées", "Exponentielle", "Limite en −∞", "Changement de variable"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\displaystyle\lim_{x\to+\infty}xe^{-x}=0$.`,
            r`$\displaystyle\lim_{x\to+\infty}\left(x+e^{-x}\right)=+\infty$.`,
            r`$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt{x}}=0$.`,
            r`$\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^3}=0$.`,
            r`$\displaystyle\lim_{x\to0^+}x\ln x=+\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`**Proposition 1.** $xe^{-x}=\dfrac{x}{e^x}$. Or $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$ par croissance comparée, donc son inverse tend vers $0$ : $\displaystyle\lim_{x\to+\infty}xe^{-x}=0$. Proposition vraie.

**Proposition 2.** $x\to+\infty$ et $e^{-x}=\dfrac{1}{e^x}\to0$ ; la somme de $+\infty$ et de $0$ tend vers $+\infty$ (limite déterminée, pas de forme indéterminée). Proposition vraie.

**Proposition 3.** C'est la limite établie à la question 1 (voir le calcul avec $t=\sqrt{x}$) : $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt{x}}=0$. Proposition vraie.

**Proposition 4.** Par croissance comparée, l'exponentielle l'emporte sur toute puissance : $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^3}=+\infty$ et non $0$. Proposition fausse.

**Proposition 5.** C'est la limite de référence $\displaystyle\lim_{x\to0^+}x\ln x=0$ (forme indéterminée $0\times\infty$ levée par changement de variable $t=\dfrac1x$) : la limite vaut $0$ et non $+\infty$. Proposition fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Croissances comparées", "Exponentielle", "Logarithme", "Limite en 0+"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 4 — Famille de fonctions avec paramètre
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Famille de fonctions avec racine carrée et paramètre",
      statement: r`Pour tout réel $a>0$, on considère la fonction $f_a$ définie sur $\mathbb{R}$ par
$$f_a(x)=\sqrt{x^2+x+1}-ax.$$
On note $\mathcal{C}_a$ sa courbe représentative dans un repère orthonormé. On s'intéresse au comportement de $f_a$ en $+\infty$ selon la valeur de $a$, puis au cas particulier $a=1$, pour lequel on étudie la position de $\mathcal{C}_1$ par rapport à son asymptote horizontale.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Comment se comporte $f_a(x)$ quand $x\to+\infty$ selon la valeur de $a>0$ ?`,
          options: [
            r`Si $0<a<1$, $\displaystyle\lim_{x\to+\infty}f_a(x)=+\infty$ ; si $a=1$, $\displaystyle\lim_{x\to+\infty}f_a(x)=\dfrac12$ ; si $a>1$, $\displaystyle\lim_{x\to+\infty}f_a(x)=-\infty$.`,
            r`Si $0<a<1$, $\displaystyle\lim_{x\to+\infty}f_a(x)=-\infty$ ; si $a=1$, $\displaystyle\lim_{x\to+\infty}f_a(x)=\dfrac12$ ; si $a>1$, $\displaystyle\lim_{x\to+\infty}f_a(x)=+\infty$.`,
            r`Pour tout $a>0$, $\displaystyle\lim_{x\to+\infty}f_a(x)=+\infty$.`,
            r`Pour tout $a>0$, $\displaystyle\lim_{x\to+\infty}f_a(x)=0$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Pour $x>0$, factorisons par $x$ dans la racine :
$$\sqrt{x^2+x+1}=\sqrt{x^2\left(1+\frac1x+\frac{1}{x^2}\right)}=x\sqrt{1+\frac1x+\frac{1}{x^2}},$$
car $\sqrt{x^2}=x$ pour $x>0$. Ainsi
$$f_a(x)=x\left(\sqrt{1+\frac1x+\frac{1}{x^2}}-a\right).$$
Quand $x\to+\infty$, $\dfrac1x\to0$ et $\dfrac{1}{x^2}\to0$, donc par continuité de la racine carrée en $1$,
$$\sqrt{1+\frac1x+\frac{1}{x^2}}\xrightarrow[x\to+\infty]{}1.$$
La parenthèse tend donc vers $1-a$, tandis que $x\to+\infty$.

- Si $0<a<1$, alors $1-a>0$ : le produit tend vers $+\infty$.
- Si $a>1$, alors $1-a<0$ : le produit tend vers $-\infty$.
- Si $a=1$, la parenthèse tend vers $0$ et il y a une forme indéterminée $+\infty\times0$. Dans ce cas, multiplions par l'expression conjuguée :
$$f_1(x)=\sqrt{x^2+x+1}-x=\frac{(x^2+x+1)-x^2}{\sqrt{x^2+x+1}+x}=\frac{x+1}{\sqrt{x^2+x+1}+x}.$$
En factorisant par $x>0$ au numérateur et au dénominateur :
$$f_1(x)=\frac{x\left(1+\dfrac1x\right)}{x\left(\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}+1\right)}=\frac{1+\dfrac1x}{\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}+1}\xrightarrow[x\to+\infty]{}\frac{1+0}{1+1}=\frac12.$$

La première proposition est donc la bonne.`,
          skills: ["Limite en +∞", "Racine carrée", "Expression conjuguée", "Discussion selon un paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose dans toute la suite que $a=1$. Donner la valeur de $\displaystyle\lim_{x\to+\infty}f_1(x)$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`D'après le calcul de la question 1, pour $a=1$ et $x>0$,
$$f_1(x)=\frac{1+\dfrac1x}{\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}+1}.$$
Quand $x\to+\infty$, $\dfrac1x\to0$ et $\dfrac{1}{x^2}\to0$ ; par continuité de la racine carrée en $1$, le dénominateur tend vers $\sqrt{1+0+0}+1=2$ et le numérateur tend vers $1$. Par quotient,
$$\lim_{x\to+\infty}f_1(x)=\frac{1}{2}.$$
**Réponse :** $\dfrac12=0{,}5$.`,
          skills: ["Limite en +∞", "Expression conjuguée", "Racine carrée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose toujours $a=1$. Calculer $\displaystyle\lim_{x\to+\infty}x\left(f_1(x)-\frac12\right)$.`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $x>0$, on a
$$f_1(x)-\frac12=\frac{x+1}{\sqrt{x^2+x+1}+x}-\frac12=\frac{2(x+1)-\left(\sqrt{x^2+x+1}+x\right)}{2\left(\sqrt{x^2+x+1}+x\right)}=\frac{x+2-\sqrt{x^2+x+1}}{2\left(\sqrt{x^2+x+1}+x\right)}.$$
Multiplions le numérateur par l'expression conjuguée $x+2+\sqrt{x^2+x+1}$ :
$$(x+2)^2-\left(x^2+x+1\right)=x^2+4x+4-x^2-x-1=3x+3=3(x+1).$$
Ainsi
$$f_1(x)-\frac12=\frac{3(x+1)}{2\left(\sqrt{x^2+x+1}+x\right)\left(x+2+\sqrt{x^2+x+1}\right)}.$$
Pour $x>0$, factorisons par $x$ dans chaque facteur du dénominateur :
$$\sqrt{x^2+x+1}+x=x\left(\sqrt{1+\frac1x+\frac{1}{x^2}}+1\right),\qquad x+2+\sqrt{x^2+x+1}=x\left(1+\frac2x+\sqrt{1+\frac1x+\frac{1}{x^2}}\right).$$
Donc
$$x\left(f_1(x)-\frac12\right)=\frac{3x^2\left(1+\dfrac1x\right)}{2x^2\left(\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}+1\right)\left(1+\dfrac2x+\sqrt{1+\dfrac1x+\dfrac{1}{x^2}}\right)}.$$
En simplifiant par $x^2$ et en faisant tendre $x$ vers $+\infty$ :
$$\lim_{x\to+\infty}x\left(f_1(x)-\frac12\right)=\frac{3\times 1}{2\times(1+1)\times(1+0+1)}=\frac{3}{2\times2\times2}=\frac38.$$
**Réponse :** $\dfrac38=0{,}375$.`,
          skills: ["Limite en +∞", "Expression conjuguée", "Développement asymptotique"],
        },
      ],
    },
  ],
};

export default exam;
