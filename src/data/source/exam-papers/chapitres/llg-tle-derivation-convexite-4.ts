import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et convexité n°4.
 * Trois exercices : réinvestissement continuité, TVI et convexité sur x³ − 3x² + 1 (6,25 pts) ;
 * étude complète de x·racine(x+3) et convexité (6,5 pts) ;
 * problème long : fraction rationnelle, tangente et optimisation (7,25 pts).
 * Treize questions notées séparément.
 */
const exam: Exam = {
  id: "llg-tle-derivation-convexite-4",
  levelId: "terminale",
  chapterId: "tle-derivation-convexite",
  title: "Devoir type LLG / Henry-IV — Dérivation et convexité (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement de la continuité et du TVI, étude complète de x racine de (x+3), problème sur une fraction rationnelle avec tangente et minimum. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Continuité et TVI",
    "Fonctions composées",
    "Convexité",
    "Optimisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Variations, convexité et nombre de racines d'un polynôme",
      statement: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par
$$f(x)=x^3-3x^2+1.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé du plan. L'objectif de l'exercice est d'étudier $f$, de déterminer le nombre de solutions de l'équation $f(x)=0$ et d'en situer la plus grande.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$, calculer $f'(x)$, puis montrer que $f'(x)=3x(x-2)$. Dresser le tableau de variations de $f$ et montrer que $f$ admet un maximum local en $0$ et un minimum local en $2$. Donner la valeur exacte de $f(2)$.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction $f$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f'(x)=3x^2-6x=3x(x-2).$$
Le trinôme $3x(x-2)$ a pour racines $0$ et $2$ et son coefficient dominant est positif : il est positif sur $]-\infty\,;\,0[$, négatif sur $]0\,;\,2[$ et positif sur $]2\,;\,+\infty[$. Ainsi, $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. De plus, $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ (limite d'un polynôme en $+\infty$ ou $-\infty$). Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & -\infty & & 0 & & 2 & & +\infty \\ \hline
f'(x) & & + & 0 & - & 0 & + & \\ \hline
f(x) & -\infty & \nearrow & 1 & \searrow & -3 & \nearrow & +\infty
\end{array}$$
La fonction $f$ est croissante puis décroissante autour de $0$ : elle admet un maximum local en $0$, égal à $f(0)=1$. Elle est décroissante puis croissante autour de $2$ : elle admet un minimum local en $2$, égal à
$$f(2)=2^3-3\times 2^2+1=8-12+1=-3.$$
**Réponse :** $f(2)=-3$.`,
          skills: ["Dérivation", "Tableau de variations", "Extremum local", "Limites"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant le tableau de variations et le théorème des valeurs intermédiaires, montrer que l'équation $f(x)=0$ admet exactement trois solutions réelles. Combien y en a-t-il ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.75,
          solution: r`La fonction $f$ est continue sur $\mathbb{R}$ (elle est dérivable, donc continue). Étudions l'équation $f(x)=0$ sur chacun des trois intervalles de monotonie.

- Sur $]-\infty\,;\,0]$ : $f$ est continue et strictement croissante, avec $f(0)=1>0$ et $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$. Le réel $0$ est compris entre $-\infty$ et $1$ : d'après le théorème des valeurs intermédiaires (version de la bijection), pour tout $k<1$ l'équation $f(x)=k$ admet une unique solution dans $]-\infty\,;\,0]$. En particulier, $f(x)=0$ admet une unique solution dans $]-\infty\,;\,0]$.
- Sur $[0\,;\,2]$ : $f$ est continue et strictement décroissante, $f(0)=1$ et $f(2)=-3$. Comme $0$ est compris entre $-3$ et $1$, l'équation $f(x)=0$ admet une unique solution dans $[0\,;\,2]$.
- Sur $[2\,;\,+\infty[$ : $f$ est continue et strictement croissante, $f(2)=-3<0$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$. L'équation $f(x)=0$ admet donc une unique solution dans $[2\,;\,+\infty[$.

Les trois intervalles $]-\infty\,;\,0]$, $[0\,;\,2]$ et $[2\,;\,+\infty[$ recouvrent $\mathbb{R}$, et aucune solution ne peut être commune à deux intervalles car le seul point commun possible serait $0$ ou $2$, or $f(0)=1\neq 0$ et $f(2)=-3\neq 0$. L'équation $f(x)=0$ admet donc exactement trois solutions réelles.
**Réponse :** $3$ solutions.`,
          skills: ["Continuité", "TVI", "Bijection", "Nombre de solutions"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On note $\beta$ la plus grande solution de l'équation $f(x)=0$. Montrer que $2{,}8<\beta<2{,}9$, puis comparer $\beta$ à $2{,}85$. En déduire la valeur de $\beta$ arrondie à $10^{-1}$.`,
          answer: { type: "numeric", value: 2.9, tolerance: 0.01 },
          points: 1.5,
          solution: r`D'après la question 2, $\beta\in[2\,;\,+\infty[$, intervalle sur lequel $f$ est strictement croissante. Calculons :
$$f(2{,}8)=2{,}8^3-3\times 2{,}8^2+1=21{,}952-23{,}52+1=-0{,}568<0,$$
$$f(2{,}9)=2{,}9^3-3\times 2{,}9^2+1=24{,}389-25{,}23+1=0{,}159>0.$$
Comme $f$ est strictement croissante sur $[2\,;\,+\infty[$ et $f(2{,}8)<0<f(2{,}9)$, on a
$$2{,}8<\beta<2{,}9.$$
Pour arrondir à $10^{-1}$, il faut savoir si $\beta$ est supérieur ou inférieur à $2{,}85$. Or
$$f(2{,}85)=2{,}85^3-3\times 2{,}85^2+1=23{,}149125-24{,}3675+1=-0{,}218375<0.$$
Ainsi $f(2{,}85)<0=f(\beta)$ et, par stricte croissance de $f$ sur $[2\,;\,+\infty[$,
$$2{,}85<\beta<2{,}9.$$
Le réel $\beta$ est donc plus proche de $2{,}9$ que de $2{,}8$ : son arrondi à $10^{-1}$ est
$$\beta\approx 2{,}9.$$
(On peut vérifier que $\beta\approx 2{,}8794$.)
**Réponse :** $\beta\approx 2{,}9$.`,
          skills: ["TVI", "Encadrement", "Arrondi", "Comparaison"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer $f''(x)$ et montrer que $\mathcal{C}$ admet un point d'inflexion $I$ d'abscisse $1$. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point $I$. Donner l'expression développée et réduite de l'ordonnée de $T$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-3*x+2", variable: "x" },
          points: 1.5,
          solution: r`En dérivant $f'(x)=3x^2-6x$, on obtient
$$f''(x)=6x-6=6(x-1).$$
La dérivée seconde $f''$ s'annule en $x=1$ en changeant de signe (négative pour $x<1$, positive pour $x>1$) : la fonction $f$ est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$. La courbe $\mathcal{C}$ admet donc un point d'inflexion $I$ d'abscisse $1$, dont l'ordonnée est
$$f(1)=1^3-3\times 1^2+1=1-3+1=-1.$$
Ainsi $I(1\,;\,-1)$. Le coefficient directeur de la tangente en $I$ est
$$f'(1)=3\times 1^2-6\times 1=3-6=-3.$$
La tangente $T$ a donc pour équation
$$y=f'(1)(x-1)+f(1)=-3(x-1)-1=-3x+3-1=-3x+2.$$
**Réponse :** $T:\ y=-3x+2$.`,
          skills: ["Dérivée seconde", "Point d'inflexion", "Tangente"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude complète d'une fonction irrationnelle convexe",
      statement: r`Soit $f$ la fonction définie sur $[-3\,;\,+\infty[$ par
$$f(x)=x\sqrt{x+3}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier les variations de $f$, sa convexité, puis d'en déduire une inégalité.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $]-3\,;\,+\infty[$ et montrer que, pour tout $x>-3$,
$$f'(x)=\frac{3(x+2)}{2\sqrt{x+3}}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*(x+2)/(2*sqrt(x+3))", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto x$ est dérivable sur $\mathbb{R}$, et la fonction $x\mapsto\sqrt{x+3}$ est dérivable sur $]-3\,;\,+\infty[$ (comme composée de $x\mapsto x+3$, dérivable et à valeurs dans $]0\,;\,+\infty[$, et de la racine carrée). Par produit, $f$ est donc dérivable sur $]-3\,;\,+\infty[$, et pour tout $x>-3$ :
$$f'(x)=1\times\sqrt{x+3}+x\times\frac{1}{2\sqrt{x+3}}.$$
En réduisant au même dénominateur $2\sqrt{x+3}$ :
$$f'(x)=\frac{2(x+3)+x}{2\sqrt{x+3}}=\frac{3x+6}{2\sqrt{x+3}}=\frac{3(x+2)}{2\sqrt{x+3}}.$$
**Réponse :** $f'(x)=\dfrac{3(x+2)}{2\sqrt{x+3}}$.`,
          skills: ["Dérivée d'un produit", "Racine carrée", "Fonction composée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ sur $]-3\,;\,+\infty[$ et dresser le tableau de variations de $f$ sur $[-3\,;\,+\infty[$. Quel est le minimum de $f$ sur $[-3\,;\,+\infty[$ ?`,
          options: [
            r`$-3$`,
            r`$-2$`,
            r`$-2\sqrt2$`,
            r`$0$`,
            r`$3$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Pour $x>-3$, le dénominateur $2\sqrt{x+3}$ est strictement positif : le signe de $f'(x)$ est donc celui de $x+2$. Ainsi :
- si $-3<x<-2$, alors $f'(x)<0$ et $f$ est strictement décroissante ;
- si $x>-2$, alors $f'(x)>0$ et $f$ est strictement croissante ;
- $f'(-2)=0$.

De plus, $f(-3)=-3\sqrt0=0$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ (car $x\to+\infty$ et $\sqrt{x+3}\to+\infty$). Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & -3 & & -2 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & 0 & \searrow & -2 & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $[-3\,;\,+\infty[$, atteint en $x=-2$, et
$$f(-2)=-2\sqrt{-2+3}=-2\sqrt1=-2.$$
Parmi les propositions, la bonne réponse est donc $-2$ (deuxième proposition). On écarte $-3$ et $3$ (valeurs non atteintes), $-2\sqrt2\approx-2{,}83$ (trop petit) et $0$ (atteint en $x=-3$ et $x=0$, mais ce n'est pas le minimum).
**Réponse :** le minimum vaut $-2$ (proposition 2).`,
          skills: ["Signe de la dérivée", "Tableau de variations", "Minimum"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que, pour tout $x>-3$,
$$f''(x)=\frac{3(x+4)}{4(x+3)\sqrt{x+3}}.$$
Donner l'expression de $f''(x)$ en fonction de $x$, puis en déduire que $f$ est strictement convexe sur $]-3\,;\,+\infty[$.`,
          answer: {
            type: "expression",
            expected: "3*(x+4)/(4*(x+3)*sqrt(x+3))",
            variable: "x",
          },
          points: 1.75,
          solution: r`Écrivons $f'(x)=\dfrac32(x+2)(x+3)^{-1/2}$. Le produit $(x+2)(x+3)^{-1/2}$ est dérivable sur $]-3\,;\,+\infty[$ comme produit de fonctions dérivables, donc $f'$ est dérivable sur $]-3\,;\,+\infty[$ et, pour tout $x>-3$ :
$$f''(x)=\frac32\left[1\times(x+3)^{-1/2}+(x+2)\times\left(-\frac12\right)(x+3)^{-3/2}\right].$$
En factorisant par $\dfrac32(x+3)^{-3/2}$ :
$$f''(x)=\frac32(x+3)^{-3/2}\left[(x+3)-\frac{x+2}{2}\right]=\frac32(x+3)^{-3/2}\times\frac{2x+6-x-2}{2}.$$
Comme $2x+6-x-2=x+4$, on obtient
$$f''(x)=\frac{3(x+4)}{4}(x+3)^{-3/2}=\frac{3(x+4)}{4(x+3)\sqrt{x+3}}.$$
Pour $x>-3$, on a $x+3>0$, donc $(x+3)\sqrt{x+3}>0$, et $x+4>1>0$. Ainsi $f''(x)>0$ pour tout $x>-3$ : la fonction $f$ est strictement convexe sur $]-3\,;\,+\infty[$.

**Réponse :** $f''(x)=\dfrac{3(x+4)}{4(x+3)\sqrt{x+3}}$.`,
          skills: ["Dérivée seconde", "Convexité", "Produit", "Factorisation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`$f$ est strictement convexe sur $]-3\,;\,+\infty[$.`,
            r`Pour tout $x\in\,]-3\,;\,+\infty[$, $f''(x)>0$.`,
            r`$f''(1)=\dfrac{15}{32}$.`,
            r`La courbe $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $-2$.`,
            r`Pour tout $x\in\,]-3\,;\,+\infty[$, $f(x)\leqslant \sqrt3\,x$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`D'après la question 3, $f''(x)=\dfrac{3(x+4)}{4(x+3)\sqrt{x+3}}>0$ pour tout $x>-3$. La fonction $f$ est donc strictement convexe sur $]-3\,;\,+\infty[$ : les propositions 1 et 2 sont vraies.

Calculons $f''(1)$ :
$$f''(1)=\frac{3(1+4)}{4(1+3)\sqrt{1+3}}=\frac{3\times 5}{4\times 4\times 2}=\frac{15}{32}.$$
La proposition 3 est vraie.

La proposition 4 est fausse : en $x=-2$, on a $f'(x)$ qui s'annule en changeant de signe (minimum) mais $f''(-2)=\dfrac{3\times 2}{4\times 1\times 1}=\dfrac32>0$, et plus généralement $f''>0$ sur tout $]-3\,;\,+\infty[$ : la convexité ne change jamais, il n'y a pas de point d'inflexion.

Pour la proposition 5, déterminons la tangente à $\mathcal{C}_f$ en $0$ : $f(0)=0$ et
$$f'(0)=\frac{3\times 2}{2\sqrt3}=\frac{3}{\sqrt3}=\sqrt3,$$
donc la tangente en $0$ a pour équation $y=\sqrt3\,x$. La fonction $f$ étant convexe sur $]-3\,;\,+\infty[$, sa courbe est située au-dessus de chacune de ses tangentes, donc
$$f(x)\geqslant \sqrt3\,x\qquad\text{pour tout }x>-3.$$
La proposition 5, qui affirme l'inégalité inverse, est fausse (par exemple $f(1)=2>1{,}73\approx\sqrt3$).

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Convexité", "Inégalité de tangente", "Point d'inflexion", "Calcul de dérivée seconde"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : une fraction rationnelle, sa tangente et son minimum",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{-1\}$ par
$$f(x)=\frac{x^2+1}{x+1}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif de ce problème est d'étudier $f$, de préciser la position de $\mathcal{C}$ par rapport à une tangente et de déterminer le minimum de $f$ sur $]-1\,;\,+\infty[$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}\setminus\{-1\}$ et montrer que, pour tout $x\neq -1$,
$$f'(x)=\frac{x^2+2x-1}{(x+1)^2}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: {
            type: "expression",
            expected: "(x^2+2*x-1)/(x+1)^2",
            variable: "x",
          },
          points: 1.25,
          solution: r`La fonction $f$ est le quotient de $u(x)=x^2+1$ et de $v(x)=x+1$, toutes deux dérivables sur $\mathbb{R}$, avec $v(x)\neq 0$ pour $x\neq -1$. Elle est donc dérivable sur $\mathbb{R}\setminus\{-1\}$ et, pour tout $x\neq -1$,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{2x(x+1)-(x^2+1)\times 1}{(x+1)^2}.$$
Développons le numérateur :
$$2x(x+1)-(x^2+1)=2x^2+2x-x^2-1=x^2+2x-1.$$
Ainsi,
$$f'(x)=\frac{x^2+2x-1}{(x+1)^2}.$$
On vérifie en $x=0$ : $f'(0)=-1$, ce qui correspond à la dérivée du quotient en $0$.
**Réponse :** $f'(x)=\dfrac{x^2+2x-1}{(x+1)^2}$.`,
          skills: ["Dérivée d'un quotient", "Développement", "Domaine de définition"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout $x\neq -1$,
$$f''(x)=\frac{4}{(x+1)^3}.$$
En déduire la convexité de $f$ et préciser si $\mathcal{C}$ admet un point d'inflexion.`,
          options: [
            r`$f$ est convexe sur $]-1\,;\,+\infty[$.`,
            r`$f$ est convexe sur $]-\infty\,;\,-1[$.`,
            r`$f$ est convexe sur $\mathbb{R}\setminus\{-1\}$.`,
            r`$f$ est concave sur $]-1\,;\,+\infty[$.`,
            r`$f$ est convexe sur $\mathbb{R}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction $f'$ est le quotient de $x^2+2x-1$ et de $(x+1)^2$, tous deux dérivables sur $\mathbb{R}\setminus\{-1\}$ avec $(x+1)^2\neq 0$. Elle est donc dérivable sur $\mathbb{R}\setminus\{-1\}$ et, pour tout $x\neq -1$,
$$f''(x)=\frac{(2x+2)(x+1)^2-\left(x^2+2x-1\right)\times 2(x+1)}{(x+1)^4}.$$
En factorisant le numérateur par $(x+1)$ (qui est non nul) :
$$f''(x)=\frac{(2x+2)(x+1)-2(x^2+2x-1)}{(x+1)^3}=\frac{2(x+1)^2-2(x^2+2x-1)}{(x+1)^3}.$$
Or
$$2(x+1)^2-2(x^2+2x-1)=2(x^2+2x+1)-2x^2-4x+2=2x^2+4x+2-2x^2-4x+2=4.$$
Ainsi,
$$f''(x)=\frac{4}{(x+1)^3}.$$
Le numérateur $4$ est positif ; le signe de $f''(x)$ est donc celui de $(x+1)^3$, c'est-à-dire celui de $x+1$. Ainsi, $f''(x)>0$ si et seulement si $x>-1$ : la fonction $f$ est convexe sur $]-1\,;\,+\infty[$ et concave sur $]-\infty\,;\,-1[$.

La dérivée seconde $f''(x)=\dfrac{4}{(x+1)^3}$ ne s'annule jamais sur $\mathbb{R}\setminus\{-1\}$ : la courbe $\mathcal{C}$ n'admet aucun point d'inflexion.

**Réponse :** $f$ est convexe sur $]-1\,;\,+\infty[$ (proposition 1).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $0$. Donner l'expression développée et réduite de l'ordonnée de $T$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-x+1", variable: "x" },
          points: 1.5,
          solution: r`On a $f(0)=\dfrac{0^2+1}{0+1}=1$ et, d'après la question 1,
$$f'(0)=\frac{0^2+2\times 0-1}{(0+1)^2}=-1.$$
La tangente $T$ passe par le point de coordonnées $(0\,;\,1)$ et a pour coefficient directeur $-1$. Son équation est donc
$$y=f'(0)(x-0)+f(0)=-1\times x+1=-x+1.$$
**Réponse :** $T:\ y=-x+1$.`,
          skills: ["Tangente", "Dérivée en un point"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que, pour tout $x\neq -1$,
$$f(x)-(1-x)=\frac{2x^2}{x+1}.$$
En déduire la position de $\mathcal{C}$ par rapport à $T$. Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Pour tout $x>-1$, $f(x)\geqslant 1-x$.`,
            r`Pour tout $x<-1$, $f(x)\leqslant 1-x$.`,
            r`La courbe $\mathcal{C}$ admet un point d'inflexion.`,
            r`La droite d'équation $x=-1$ est une asymptote verticale à $\mathcal{C}$.`,
            r`La droite d'équation $y=x$ est une asymptote oblique à $\mathcal{C}$ en $+\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Pour tout $x\neq -1$,
$$f(x)-(1-x)=\frac{x^2+1}{x+1}-(1-x)=\frac{x^2+1-(1-x)(x+1)}{x+1}.$$
Or $(1-x)(x+1)=1-x^2$, donc
$$f(x)-(1-x)=\frac{x^2+1-(1-x^2)}{x+1}=\frac{2x^2}{x+1}.$$
Le numérateur $2x^2$ est positif ou nul, et nul seulement en $x=0$. Son signe est donc celui de $x+1$ :
- si $x>-1$, alors $\dfrac{2x^2}{x+1}\geqslant 0$, donc $f(x)\geqslant 1-x$ : la courbe $\mathcal{C}$ est au-dessus de $T$ sur $]-1\,;\,+\infty[$ (avec contact en $x=0$) ;
- si $x<-1$, alors $\dfrac{2x^2}{x+1}\leqslant 0$, donc $f(x)\leqslant 1-x$ : la courbe $\mathcal{C}$ est en dessous de $T$ sur $]-\infty\,;\,-1[$.

Les propositions 1 et 2 sont donc vraies. La proposition 3 est fausse (question 2 : $f''$ ne s'annule jamais). Pour la proposition 4, quand $x$ tend vers $-1$, le numérateur $x^2+1$ tend vers $2>0$ et le dénominateur $x+1$ tend vers $0$ : $\displaystyle\lim_{x\to -1^+}f(x)=+\infty$ et $\displaystyle\lim_{x\to -1^-}f(x)=-\infty$. La droite $x=-1$ est bien une asymptote verticale : proposition 4 vraie. Enfin, pour la proposition 5, écrivons
$$f(x)-x=\frac{x^2+1-x(x+1)}{x+1}=\frac{1-x}{x+1}=\frac{-x+1}{x+1}.$$
Quand $x\to+\infty$, $\dfrac{1-x}{x+1}\to -1$, donc $\mathcal{C}$ admet pour asymptote oblique la droite d'équation $y=x-1$ et non $y=x$ : proposition 5 fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Position relative", "Tangente", "Asymptotes", "Convexité"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le signe de $f'(x)$ sur $]-1\,;\,+\infty[$, dresser le tableau de variations de $f$ sur cet intervalle et montrer que $f$ admet un minimum sur $]-1\,;\,+\infty[$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: 2 * Math.SQRT2 - 2 },
          points: 1.5,
          solution: r`Pour $x>-1$, le dénominateur $(x+1)^2$ est strictement positif : le signe de $f'(x)$ est celui du numérateur $x^2+2x-1$. Or
$$x^2+2x-1=(x+1)^2-2=\left(x+1-\sqrt2\right)\left(x+1+\sqrt2\right).$$
Ses racines sont $-1-\sqrt2$ et $-1+\sqrt2$. Sur $]-1\,;\,+\infty[$, seule la racine $\alpha=-1+\sqrt2$ intervient. Le trinôme $x^2+2x-1$ est négatif entre ses racines et positif à l'extérieur, donc :
- pour $-1<x<\alpha$, $f'(x)<0$ et $f$ est strictement décroissante ;
- pour $x>\alpha$, $f'(x)>0$ et $f$ est strictement croissante ;
- $f'(\alpha)=0$.

De plus, $\displaystyle\lim_{x\to -1^+}f(x)=+\infty$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ (car $f(x)=x-1+\dfrac{2}{x+1}$). Le tableau de variations sur $]-1\,;\,+\infty[$ est :
$$\begin{array}{c|ccccc}
x & -1 & & \alpha & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & f(\alpha) & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $]-1\,;\,+\infty[$, atteint en $x=\alpha=-1+\sqrt2$. Calculons-le. Comme $\alpha^2+2\alpha-1=0$, on a $\alpha^2=1-2\alpha$, donc
$$f(\alpha)=\frac{\alpha^2+1}{\alpha+1}=\frac{2-2\alpha}{\alpha+1}=\frac{2(1-\alpha)}{\alpha+1}.$$
Or $1-\alpha=2-\sqrt2$ et $\alpha+1=\sqrt2$, donc
$$f(\alpha)=\frac{2(2-\sqrt2)}{\sqrt2}=\frac{4}{\sqrt2}-2=2\sqrt2-2.$$
**Réponse :** le minimum vaut $2\sqrt2-2\approx 0{,}828$.`,
          skills: ["Signe de la dérivée", "Variations", "Optimisation", "Valeur exacte"],
        },
      ],
    },
  ],
};

export default exam;
