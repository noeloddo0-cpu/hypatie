import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul intégral n°1.
 * Primitives et intégrales directes, aire et valeur moyenne d'une parabole,
 * intégration par parties avec le logarithme et l'exponentielle.
 */
const exam: Exam = {
  id: "llg-tle-integration-1",
  levelId: "terminale",
  chapterId: "tle-integration",
  title: "Devoir type LLG / Henry-IV — Calcul intégral (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : primitives et intégrales directes, aire et valeur moyenne sous une parabole, intégration par parties avec logarithme et exponentielle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul intégral",
    "Primitives",
    "Intégration par parties",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Primitives et intégrales directes",
      statement: r`Dans cet exercice, on rappelle qu'une primitive d'une fonction $f$ continue sur un intervalle $I$ est une fonction $F$ dérivable sur $I$ telle que $F'=f$. Les primitives usuelles suivantes pourront être utilisées : pour $n\neq -1$, une primitive de $x^n$ est $\dfrac{x^{n+1}}{n+1}$ ; une primitive de $\dfrac1x$ sur $]0\,;\,+\infty[$ est $\ln x$ ; une primitive de $u'\mathrm{e}^{u}$ est $\mathrm{e}^{u}$ ; une primitive de $u'u^{n}$ est $\dfrac{u^{n+1}}{n+1}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_0^1(2x+1)^2\,\mathrm{d}x$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$3$`,
            r`$\dfrac{13}{3}$`,
            r`$\dfrac{7}{3}$`,
            r`$\dfrac{8}{3}$`,
            r`$\dfrac{26}{3}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Deux méthodes sont possibles.

**Première méthode (développement).** Pour tout réel $x$,
$$(2x+1)^2=4x^2+4x+1.$$
Par linéarité de l'intégrale,
$$\int_0^1(2x+1)^2\,\mathrm{d}x=\int_0^1(4x^2+4x+1)\,\mathrm{d}x=\left[\frac43x^3+2x^2+x\right]_0^1=\frac43+2+1=\frac{13}{3}.$$

**Deuxième méthode (forme $u'u^2$).** Posons $u(x)=2x+1$ : alors $u'(x)=2$, donc $(2x+1)^2=\dfrac12\,u'(x)u(x)^2$. Une primitive sur $\mathbb{R}$ est donc $\dfrac12\cdot\dfrac{u^3}{3}=\dfrac{(2x+1)^3}{6}$. Ainsi
$$\int_0^1(2x+1)^2\,\mathrm{d}x=\left[\frac{(2x+1)^3}{6}\right]_0^1=\frac{3^3}{6}-\frac{1^3}{6}=\frac{27-1}{6}=\frac{26}{6}=\frac{13}{3}.$$
La bonne réponse est $\dfrac{13}{3}$ (indice 1).`,
          skills: ["Intégrale définie", "Linéarité", "Forme u'u²", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_1^{\mathrm{e}}\left(2x+\frac1x\right)\mathrm{d}x$.`,
          answer: { type: "numeric", value: Math.E ** 2 },
          points: 1.5,
          solution: r`Sur $[1\,;\,\mathrm{e}]$, la fonction $x\mapsto 2x+\dfrac1x$ est continue et admet pour primitive
$$F(x)=x^2+\ln x.$$
En effet, $F'(x)=2x+\dfrac1x$. Par définition de l'intégrale,
$$\int_1^{\mathrm{e}}\left(2x+\frac1x\right)\mathrm{d}x=F(\mathrm{e})-F(1)=\bigl(\mathrm{e}^2+\ln \mathrm{e}\bigr)-\bigl(1^2+\ln 1\bigr).$$
Or $\ln \mathrm{e}=1$ et $\ln 1=0$, donc
$$\int_1^{\mathrm{e}}\left(2x+\frac1x\right)\mathrm{d}x=(\mathrm{e}^2+1)-(1+0)=\mathrm{e}^2.$$
La valeur exacte demandée est
$$\mathrm{e}^2.$$`,
          skills: ["Primitive", "Intégrale définie", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la primitive $F$ de la fonction $f(x)=(2x+3)\mathrm{e}^{x^2+3x}$ sur $\mathbb{R}$ qui vérifie $F(0)=0$. Donner l'expression de $F(x)$ en fonction de $x$ (écrire par exemple \texttt{exp(x^2+3*x)-1}).`,
          answer: { type: "expression", expected: "exp(x^2+3*x)-1", variable: "x" },
          points: 1.5,
          solution: r`Posons $u(x)=x^2+3x$. Alors $u'(x)=2x+3$, donc
$$f(x)=u'(x)\mathrm{e}^{u(x)}.$$
D'après la formule de dérivation d'une composée, la fonction $x\mapsto \mathrm{e}^{u(x)}=\mathrm{e}^{x^2+3x}$ a pour dérivée $u'(x)\mathrm{e}^{u(x)}=f(x)$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions
$$F(x)=\mathrm{e}^{x^2+3x}+K,\qquad K\in\mathbb{R}.$$
La condition $F(0)=0$ donne $\mathrm{e}^{0}+K=0$, soit $1+K=0$, d'où $K=-1$. Ainsi
$$F(x)=\mathrm{e}^{x^2+3x}-1.$$
Vérification : $F(0)=1-1=0$ et $F'(x)=(2x+3)\mathrm{e}^{x^2+3x}=f(x)$.`,
          skills: ["Primitive", "Forme u'e^u", "Condition initiale", "Expression"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: (Math.E - 1) / 2 },
          points: 2,
          solution: r`Posons $u(x)=x^2$. Alors $u'(x)=2x$, donc
$$x\mathrm{e}^{x^2}=\frac12\,u'(x)\mathrm{e}^{u(x)}.$$
Une primitive de $x\mapsto x\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est donc
$$F(x)=\frac12\mathrm{e}^{x^2}.$$
En effet, $F'(x)=\dfrac12\times 2x\mathrm{e}^{x^2}=x\mathrm{e}^{x^2}$. Par conséquent,
$$\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=F(1)-F(0)=\frac12\mathrm{e}^{1^2}-\frac12\mathrm{e}^{0}=\frac{\mathrm{e}}{2}-\frac12=\frac{\mathrm{e}-1}{2}.$$
La valeur exacte demandée est
$$\frac{\mathrm{e}-1}{2}.$$`,
          skills: ["Primitive", "Forme u'e^u", "Intégrale définie"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Aire et valeur moyenne sous une parabole",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=2x-x^2.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé (une unité d'aire correspond à un carré de côté une unité). On étudie l'aire du domaine situé entre $\mathcal{C}_f$ et l'axe des abscisses sur $[0\,;\,2]$, ainsi que la valeur moyenne de $f$ sur cet intervalle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur moyenne de $f$ sur $[0\,;\,2]$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`La valeur moyenne de $f$ sur $[0\,;\,2]$ est, par définition,
$$m=\frac{1}{2-0}\int_0^2 f(x)\,\mathrm{d}x=\frac12\int_0^2(2x-x^2)\,\mathrm{d}x.$$
Une primitive de $f$ est $F(x)=x^2-\dfrac{x^3}{3}$. Donc
$$\int_0^2(2x-x^2)\,\mathrm{d}x=\left[x^2-\frac{x^3}{3}\right]_0^2=\left(4-\frac83\right)-0=\frac43.$$
Ainsi
$$m=\frac12\times\frac43=\frac23.$$
La valeur moyenne de $f$ sur $[0\,;\,2]$ vaut donc
$$m=\frac23.$$`,
          skills: ["Valeur moyenne", "Intégrale définie", "Primitive"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'aire, en unités d'aire, du domaine délimité par la courbe $\mathcal{C}_f$, l'axe des abscisses et les droites d'équation $x=0$ et $x=2$.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 1.5,
          solution: r`Sur $[0\,;\,2]$, on a $f(x)=x(2-x)\geqslant 0$, car $x\geqslant 0$ et $2-x\geqslant 0$. La courbe $\mathcal{C}_f$ est donc située au-dessus de l'axe des abscisses sur $[0\,;\,2]$.

L'aire du domaine, exprimée en unités d'aire, est donc égale à l'intégrale de $f$ sur $[0\,;\,2]$ :
$$\mathcal{A}=\int_0^2(2x-x^2)\,\mathrm{d}x=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac83=\frac{12}{3}-\frac83=\frac43.$$
L'aire demandée vaut
$$\mathcal{A}=\frac43\ \text{u.a.}$$
On vérifie la cohérence avec la valeur moyenne : $\mathcal{A}=(2-0)\times m=2\times\dfrac23=\dfrac43$.`,
          skills: ["Aire sous une courbe", "Intégrale définie", "Positivité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Donner l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ qui vérifie $F(0)=0$ (écrire par exemple \texttt{x^2-x^3/3}).`,
          answer: { type: "expression", expected: "x^2-x^3/3", variable: "x" },
          points: 1.5,
          solution: r`Les primitives de $f(x)=2x-x^2$ sur $\mathbb{R}$ s'obtiennent en intégrant terme à terme : une primitive de $2x$ est $x^2$ et une primitive de $-x^2$ est $-\dfrac{x^3}{3}$. Les primitives de $f$ sont donc
$$F(x)=x^2-\frac{x^3}{3}+K,\qquad K\in\mathbb{R}.$$
La condition $F(0)=0$ donne $0-0+K=0$, donc $K=0$. Ainsi
$$F(x)=x^2-\frac{x^3}{3}.$$
Vérification : $F(0)=0$ et $F'(x)=2x-\dfrac{3x^2}{3}=2x-x^2=f(x)$.`,
          skills: ["Primitive", "Condition initiale", "Expression"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant $f(x)=2x-x^2$ sur $[0\,;\,2]$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in[0\,;\,2]$, $f(x)\geqslant 0$.`,
            r`La valeur moyenne de $f$ sur $[0\,;\,2]$ est comprise entre $0$ et $1$.`,
            r`$\displaystyle\int_0^2 f(x)\,\mathrm{d}x=2\times(\text{valeur moyenne de }f\text{ sur }[0\,;\,2])$.`,
            r`$\displaystyle\int_0^1 f(x)\,\mathrm{d}x>\int_1^2 f(x)\,\mathrm{d}x$.`,
            r`La valeur moyenne de $f$ sur $[0\,;\,2]$ vaut $1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`- Sur $[0\,;\,2]$, $f(x)=x(2-x)$ est le produit de deux facteurs positifs, donc $f(x)\geqslant 0$ : proposition 1 vraie.
- On a calculé $m=\dfrac23$, et $0<\dfrac23<1$ : proposition 2 vraie.
- Par définition, $m=\dfrac{1}{2-0}\displaystyle\int_0^2 f(x)\,\mathrm{d}x$, donc $\displaystyle\int_0^2 f(x)\,\mathrm{d}x=2m$ : proposition 3 vraie.
- Calculons séparément :
$$\int_0^1(2x-x^2)\,\mathrm{d}x=\left[x^2-\frac{x^3}{3}\right]_0^1=1-\frac13=\frac23,$$
et, comme $\displaystyle\int_0^2 f= \frac43$,
$$\int_1^2 f(x)\,\mathrm{d}x=\frac43-\frac23=\frac23.$$
Les deux intégrales sont égales, pas strictement comparables : proposition 4 fausse.
- La valeur moyenne vaut $\dfrac23$ et non $1$ : proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Valeur moyenne", "Positivité", "Comparaison d'intégrales", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Intégration par parties",
      statement: r`On rappelle la formule d'intégration par parties : si $u$ et $v$ sont deux fonctions dérivables sur un intervalle $I$ et si $u'$ et $v'$ sont continues sur $I$, alors, pour tous $a,b\in I$,
$$\int_a^b u(x)v'(x)\,\mathrm{d}x=\bigl[u(x)v(x)\bigr]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x.$$
On pose
$$I=\int_1^{\mathrm{e}}x\ln x\,\mathrm{d}x\qquad\text{et}\qquad J=\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`À l'aide d'une intégration par parties, calculer la valeur exacte de $I=\displaystyle\int_1^{\mathrm{e}}x\ln x\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: (Math.E ** 2 + 1) / 4 },
          points: 2,
          solution: r`Les fonctions $u(x)=\ln x$ et $v(x)=\dfrac{x^2}{2}$ sont dérivables sur $[1\,;\,\mathrm{e}]$, avec $u'(x)=\dfrac1x$ et $v'(x)=x$. Le choix $v'=x$ est guidé par le fait qu'en dérivant $\ln x$ on obtient une fraction rationnelle plus simple.

D'après la formule d'intégration par parties,
$$I=\left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\frac{x^2}{2}\cdot\frac1x\,\mathrm{d}x=\left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}}-\frac12\int_1^{\mathrm{e}}x\,\mathrm{d}x.$$
Or
$$\left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}}=\frac{\mathrm{e}^2}{2}\ln \mathrm{e}-\frac{1^2}{2}\ln 1=\frac{\mathrm{e}^2}{2},$$
et
$$\frac12\int_1^{\mathrm{e}}x\,\mathrm{d}x=\frac12\left[\frac{x^2}{2}\right]_1^{\mathrm{e}}=\frac14(\mathrm{e}^2-1).$$
Ainsi
$$I=\frac{\mathrm{e}^2}{2}-\frac{\mathrm{e}^2-1}{4}=\frac{2\mathrm{e}^2-\mathrm{e}^2+1}{4}=\frac{\mathrm{e}^2+1}{4}.$$
La valeur exacte de $I$ est donc
$$I=\frac{\mathrm{e}^2+1}{4}\approx 2{,}097.$$`,
          skills: ["Intégration par parties", "Logarithme", "Calcul exact"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide d'une intégration par parties, calculer la valeur exacte de $J=\displaystyle\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2.5,
          solution: r`Posons $u(x)=x$ et $v(x)=\mathrm{e}^{x}$ : alors $u'(x)=1$ et $v'(x)=\mathrm{e}^{x}$. Les fonctions $u$ et $v$ sont dérivables sur $[0\,;\,1]$, à dérivées continues. La formule d'intégration par parties donne
$$J=\bigl[x\mathrm{e}^{x}\bigr]_0^1-\int_0^1 1\times\mathrm{e}^{x}\,\mathrm{d}x=\bigl(1\cdot\mathrm{e}^{1}-0\bigr)-\bigl[\mathrm{e}^{x}\bigr]_0^1=\mathrm{e}-(\mathrm{e}-1)=1.$$
Ainsi
$$J=\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x=1.$$
On peut vérifier ce résultat en dérivant $F(x)=(x-1)\mathrm{e}^{x}$ : en effet $F'(x)=\mathrm{e}^{x}+(x-1)\mathrm{e}^{x}=x\mathrm{e}^{x}$, et
$$J=F(1)-F(0)=0-(-1)=1.$$`,
          skills: ["Intégration par parties", "Exponentielle", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour calculer $I$, le choix $u(x)=\ln x$ et $v'(x)=x$ conduit à $v(x)=\dfrac{x^2}{2}$.`,
            r`La fonction $x\mapsto x\ln x-x$ est une primitive de $\ln x$ sur $]0\,;\,+\infty[$.`,
            r`$\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=1$.`,
            r`$J=\displaystyle\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x=\mathrm{e}$.`,
            r`$I=\dfrac{\mathrm{e}^2+1}{4}$ est environ égal à $2{,}097$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2.5,
          solution: r`- Si $v'(x)=x$, alors $v(x)=\dfrac{x^2}{2}$ convient : proposition 1 vraie.
- Dérivons $G(x)=x\ln x-x$ sur $]0\,;\,+\infty[$ : $G'(x)=1\times\ln x+x\times\dfrac1x-1=\ln x+1-1=\ln x$. La fonction $G$ est donc une primitive de $\ln x$ : proposition 2 vraie.
- En utilisant cette primitive,
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\bigl[x\ln x-x\bigr]_1^{\mathrm{e}}=(\mathrm{e}\times 1-\mathrm{e})-(1\times 0-1)=0-(-1)=1.$$
Proposition 3 vraie.
- On a calculé à la question 2 que $J=1$ et non $\mathrm{e}$ : proposition 4 fausse.
- Enfin $I=\dfrac{\mathrm{e}^2+1}{4}$ et $\mathrm{e}^2\approx 7{,}389$, donc $I\approx\dfrac{8{,}389}{4}\approx 2{,}097$ : proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Intégration par parties", "Primitive de ln", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
