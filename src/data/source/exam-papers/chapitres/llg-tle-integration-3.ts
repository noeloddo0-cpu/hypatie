import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul intégral n°3.
 * Parité, ordre et encadrement d'intégrales, intégrations par parties
 * successives, suite d'intégrales I_n = ∫_0^1 x^n/(1+x) dx, aire et
 * valeur moyenne du logarithme.
 */
const exam: Exam = {
  id: "llg-tle-integration-3",
  levelId: "terminale",
  chapterId: "tle-integration",
  title: "Devoir type LLG / Henry-IV — Calcul intégral (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : propriétés et encadrements d'intégrales, intégrations par parties successives, suite d'intégrales I_n et limite, aire et valeur moyenne du logarithme. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul intégral",
    "Intégration par parties",
    "Suites d'intégrales",
    "Encadrement",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Propriétés de l'intégrale : parité, ordre, encadrement",
      statement: r`Dans tout l'exercice, $f$ et $g$ désignent des fonctions continues sur un intervalle $[a\,;\,b]$ avec $a<b$. On rappelle les propriétés suivantes de l'intégrale :
- **linéarité** : $\displaystyle\int_a^b(\lambda f+\mu g)=\lambda\int_a^b f+\mu\int_a^b g$ ;
- **positivité** : si $f\geqslant 0$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f\geqslant 0$ ;
- **ordre** : si $f\leqslant g$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f\leqslant\int_a^b g$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_{-1}^{1}\bigl(x^2+x^3\bigr)\,\mathrm{d}x$, sans calculatrice.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`Par linéarité de l'intégrale,
$$\int_{-1}^{1}\bigl(x^2+x^3\bigr)\,\mathrm{d}x=\int_{-1}^{1}x^2\,\mathrm{d}x+\int_{-1}^{1}x^3\,\mathrm{d}x.$$
La fonction $x\mapsto x^2$ est paire et $x\mapsto x^3$ est impaire. Par symétrie de l'intervalle $[-1\,;\,1]$ (ou par le calcul : $\bigl[\tfrac{x^4}{4}\bigr]_{-1}^1=\tfrac14-\tfrac14=0$), on a
$$\int_{-1}^{1}x^3\,\mathrm{d}x=0.$$
D'autre part,
$$\int_{-1}^{1}x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_{-1}^{1}=\frac13-\left(-\frac13\right)=\frac23.$$
Ainsi,
$$\int_{-1}^{1}\bigl(x^2+x^3\bigr)\,\mathrm{d}x=\frac23+0=\frac23.$$
La valeur exacte demandée est $\dfrac23$.`,
          skills: ["Linéarité", "Parité", "Intégrale définie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $I=\displaystyle\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$I\leqslant \mathrm{e}^{-1}$`,
            r`$I\geqslant 1$`,
            r`$\mathrm{e}^{-1}\leqslant I\leqslant 1$`,
            r`$I\leqslant \dfrac12$`,
            r`$I\geqslant \mathrm{e}$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Pour tout réel $x\in[0\,;\,1]$, on a $0\leqslant x^2\leqslant 1$. La fonction $t\mapsto \mathrm{e}^{-t}$ étant strictement décroissante sur $\mathbb{R}$, on en déduit
$$\mathrm{e}^{-1}\leqslant \mathrm{e}^{-x^2}\leqslant \mathrm{e}^{0}=1.$$
En intégrant cette double inégalité sur $[0\,;\,1]$ (ordre de l'intégrale) :
$$\int_0^1\mathrm{e}^{-1}\,\mathrm{d}x\leqslant \int_0^1\mathrm{e}^{-x^2}\,\mathrm{d}x\leqslant \int_0^1 1\,\mathrm{d}x.$$
Or $\displaystyle\int_0^1\mathrm{e}^{-1}\,\mathrm{d}x=\mathrm{e}^{-1}$ et $\displaystyle\int_0^1 1\,\mathrm{d}x=1$, donc
$$\mathrm{e}^{-1}\leqslant I\leqslant 1.$$
La bonne réponse est la troisième proposition (indice 2). Remarquons que $I\approx 0{,}747$, donc les autres encadrements sont faux : $I>\mathrm{e}^{-1}\approx 0{,}368$, $I<1$, $I>\dfrac12$ et $I<\mathrm{e}$.`,
          skills: ["Encadrement d'intégrale", "Ordre", "Exponentielle", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propriétés suivantes, lesquelles sont vraies pour toutes fonctions $f,g$ continues sur $[a\,;\,b]$ ($a<b$) et tout réel $M$ ?`,
          options: [
            r`Si $f\geqslant 0$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f\geqslant 0$.`,
            r`Si $f\leqslant g$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f\leqslant\int_a^b g$.`,
            r`Si $|f|\leqslant M$ sur $[a\,;\,b]$, alors $\left|\displaystyle\int_a^b f\right|\leqslant M(b-a)$.`,
            r`Si $f$ est impaire sur $[-c\,;\,c]$ avec $c>0$, alors $\displaystyle\int_{-c}^{c}f=0$.`,
            r`Si $0\leqslant f\leqslant 1$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f\geqslant b-a$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`- La positivité de l'intégrale est une propriété du cours : proposition 1 vraie.
- L'ordre de l'intégrale s'obtient en appliquant la positivité à $g-f\geqslant 0$ et la linéarité : proposition 2 vraie.
- Si $|f|\leqslant M$, alors $-M\leqslant f\leqslant M$. En intégrant sur $[a\,;\,b]$ (de longueur $b-a$) : $-M(b-a)\leqslant \displaystyle\int_a^b f\leqslant M(b-a)$, ce qui équivaut à $\left|\displaystyle\int_a^b f\right|\leqslant M(b-a)$ : proposition 3 vraie.
- Si $f$ est impaire sur $[-c\,;\,c]$, on peut écrire $\displaystyle\int_{-c}^{c}f=\int_{-c}^{0}f+\int_0^{c}f$. Par le changement de variable $t=-x$ (ou la symétrie de la courbe par rapport à l'origine), $\displaystyle\int_{-c}^{0}f(x)\,\mathrm{d}x=-\int_0^{c}f(x)\,\mathrm{d}x$, donc la somme est nulle : proposition 4 vraie. On le vérifie sur $f(x)=x^3$ : $\int_{-1}^1 x^3=0$.
- Si $0\leqslant f\leqslant 1$ sur $[a\,;\,b]$, l'ordre donne $\displaystyle\int_a^b 0\leqslant\int_a^b f\leqslant\int_a^b 1$, c'est-à-dire $0\leqslant\displaystyle\int_a^b f\leqslant b-a$. L'inégalité inverse est fausse en général : par exemple $f=0$ donne $\int_a^b f=0<b-a$. Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Propriétés de l'intégrale", "Valeur absolue", "Parité", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Deux intégrations par parties successives",
      statement: r`On pose
$$J=\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x\qquad\text{et}\qquad I=\int_0^1 x^2\mathrm{e}^{x}\,\mathrm{d}x.$$
On rappelle la formule d'intégration par parties : $\displaystyle\int_a^b u(x)v'(x)\,\mathrm{d}x=\bigl[u(x)v(x)\bigr]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $J=\displaystyle\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x$ à l'aide d'une intégration par parties.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $u(x)=x$ et $v(x)=\mathrm{e}^{x}$, de sorte que $u'(x)=1$ et $v'(x)=\mathrm{e}^{x}$. Les fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[0\,;\,1]$. La formule d'intégration par parties donne
$$J=\bigl[x\mathrm{e}^{x}\bigr]_0^1-\int_0^1 1\times\mathrm{e}^{x}\,\mathrm{d}x=\bigl(1\cdot\mathrm{e}^{1}-0\bigr)-\bigl[\mathrm{e}^{x}\bigr]_0^1=\mathrm{e}-(\mathrm{e}-1)=1.$$
Ainsi
$$J=\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x=1.$$
Vérification : la fonction $x\mapsto (x-1)\mathrm{e}^{x}$ a pour dérivée $x\mathrm{e}^{x}$, et $\bigl[(x-1)\mathrm{e}^{x}\bigr]_0^1=0-(-1)=1$.`,
          skills: ["Intégration par parties", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant une intégration par parties et le résultat de la question 1, calculer la valeur exacte de $I=\displaystyle\int_0^1 x^2\mathrm{e}^{x}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: Math.E - 2 },
          points: 2,
          solution: r`Posons $u(x)=x^2$ et $v(x)=\mathrm{e}^{x}$ : alors $u'(x)=2x$ et $v'(x)=\mathrm{e}^{x}$. La formule d'intégration par parties donne
$$I=\bigl[x^2\mathrm{e}^{x}\bigr]_0^1-\int_0^1 2x\mathrm{e}^{x}\,\mathrm{d}x=\mathrm{e}-2\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x.$$
Or, d'après la question 1, $J=\displaystyle\int_0^1 x\mathrm{e}^{x}\,\mathrm{d}x=1$. Par conséquent,
$$I=\mathrm{e}-2\times 1=\mathrm{e}-2.$$
La valeur exacte de $I$ est donc
$$I=\mathrm{e}-2\approx 0{,}718.$$`,
          skills: ["Intégration par parties", "Exponentielle", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$I=\mathrm{e}-2$.`,
            r`$I$ est compris entre $0{,}7$ et $0{,}72$.`,
            r`$I=\mathrm{e}-2J$.`,
            r`$J=\mathrm{e}$.`,
            r`$0\leqslant I\leqslant 1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`- On a établi $I=\mathrm{e}-2$ : proposition 1 vraie.
- Numériquement, $\mathrm{e}\approx 2{,}71828$, donc $I\approx 0{,}71828$, qui est bien compris entre $0{,}7$ et $0{,}72$ : proposition 2 vraie.
- La relation $I=\mathrm{e}-2J$ est celle obtenue à la question 2 avant de remplacer $J$ par $1$ : proposition 3 vraie.
- $J=1$ et non $\mathrm{e}$ : proposition 4 fausse.
- On a $I=\mathrm{e}-2\approx 0{,}718$, donc $0\leqslant I\leqslant 1$ : proposition 5 vraie. On peut aussi le voir sans calcul : pour $x\in[0\,;\,1]$, $x^2\mathrm{e}^{x}\geqslant 0$ et $\mathrm{e}^{x}\leqslant \mathrm{e}$, donc $x^2\mathrm{e}^{x}\leqslant \mathrm{e}\,x^2$, d'où $0\leqslant I\leqslant\mathrm{e}\displaystyle\int_0^1 x^2\,\mathrm{d}x=\dfrac{\mathrm{e}}{3}<1$.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Intégration par parties", "Encadrement", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Suite d'intégrales",
      statement: r`Pour tout entier naturel $n$, on pose
$$I_n=\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x.$$
Ainsi $I_0=\displaystyle\int_0^1\frac1{1+x}\,\mathrm{d}x$ et $I_1=\displaystyle\int_0^1\frac{x}{1+x}\,\mathrm{d}x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout entier naturel $n$ et tout réel $x\in[0\,;\,1]$, on a $0\leqslant \dfrac{x^n}{1+x}\leqslant x^n$. En déduire que $0\leqslant I_n\leqslant \dfrac{1}{n+1}$, puis déterminer la limite de la suite $(I_n)$. Donner cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout $x\in[0\,;\,1]$ et tout entier $n\geqslant 0$, on a $x^n\geqslant 0$ et $1+x\geqslant 1>0$, donc
$$\frac{x^n}{1+x}\geqslant 0.$$
De plus, $1+x\geqslant 1$ entraîne $\dfrac{1}{1+x}\leqslant 1$, et comme $x^n\geqslant 0$,
$$\frac{x^n}{1+x}\leqslant x^n.$$
En intégrant sur $[0\,;\,1]$, par positivité et ordre de l'intégrale :
$$0\leqslant I_n\leqslant\int_0^1 x^n\,\mathrm{d}x=\left[\frac{x^{n+1}}{n+1}\right]_0^1=\frac{1}{n+1}.$$
On a donc $0\leqslant I_n\leqslant\dfrac{1}{n+1}$ pour tout $n$. Or $\displaystyle\lim_{n\to+\infty}\frac{1}{n+1}=0$. D'après le théorème des gendarmes,
$$\lim_{n\to+\infty}I_n=0.$$
La limite demandée est $0$.`,
          skills: ["Encadrement", "Théorème des gendarmes", "Suite d'intégrales"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $I_0=\ln 2$, puis montrer que $I_n+I_{n+1}=\dfrac{1}{n+1}$ pour tout entier naturel $n$. En déduire la valeur exacte de $I_1$.`,
          answer: { type: "numeric", value: 1 - Math.log(2) },
          points: 2,
          solution: r`Pour $n=0$,
$$I_0=\int_0^1\frac{1}{1+x}\,\mathrm{d}x=\bigl[\ln(1+x)\bigr]_0^1=\ln 2-\ln 1=\ln 2.$$
Soit $n$ un entier naturel. Remarquons que, pour tout réel $x$,
$$\frac{x^n}{1+x}+\frac{x^{n+1}}{1+x}=\frac{x^n(1+x)}{1+x}=x^n.$$
Par linéarité de l'intégrale,
$$I_n+I_{n+1}=\int_0^1\frac{x^n+x^{n+1}}{1+x}\,\mathrm{d}x=\int_0^1 x^n\,\mathrm{d}x=\frac{1}{n+1}.$$
En prenant $n=0$, on obtient $I_0+I_1=1$, donc
$$I_1=1-I_0=1-\ln 2.$$
La valeur exacte demandée est
$$I_1=1-\ln 2\approx 0{,}307.$$`,
          skills: ["Relation de récurrence", "Linéarité", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la valeur exacte de $I_2$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$I_2=\ln 2-\dfrac12$`,
            r`$I_2=\dfrac12-\ln 2$`,
            r`$I_2=1-\ln 2$`,
            r`$I_2=\dfrac13$`,
            r`$I_2=\ln 2-\dfrac13$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après la relation $I_n+I_{n+1}=\dfrac{1}{n+1}$ appliquée avec $n=1$,
$$I_1+I_2=\frac12,$$
donc
$$I_2=\frac12-I_1=\frac12-(1-\ln 2)=\frac12-1+\ln 2=\ln 2-\frac12.$$
Numériquement, $I_2\approx 0{,}693-0{,}5=0{,}193$, ce qui est cohérent avec l'encadrement $0\leqslant I_2\leqslant\dfrac13$ de la question 1. La bonne réponse est $I_2=\ln 2-\dfrac12$ (indice 0).`,
          skills: ["Relation de récurrence", "Logarithme", "QCM"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Aire et valeur moyenne du logarithme",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\ln x$. On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On s'intéresse au domaine délimité par $\mathcal{C}_f$, l'axe des abscisses et les droites d'équation $x=1$ et $x=\mathrm{e}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que la fonction $F(x)=x\ln x-x$ est une primitive de $f$ sur $]0\,;\,+\infty[$. En déduire la valeur exacte de $\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`La fonction $F$ est dérivable sur $]0\,;\,+\infty[$ comme somme de produits de fonctions dérivables. Pour tout $x>0$,
$$F'(x)=\left(1\times\ln x+x\times\frac1x\right)-1=\ln x+1-1=\ln x=f(x).$$
Ainsi $F$ est une primitive de $f$ sur $]0\,;\,+\infty[$.

Par conséquent,
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=F(\mathrm{e})-F(1)=(\mathrm{e}\ln \mathrm{e}-\mathrm{e})-(1\times\ln 1-1).$$
Comme $\ln \mathrm{e}=1$ et $\ln 1=0$, on obtient
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=(\mathrm{e}-\mathrm{e})-(0-1)=1.$$
La valeur exacte demandée est $1$.`,
          skills: ["Primitive", "Logarithme", "Intégrale définie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la valeur moyenne de $f(x)=\ln x$ sur $[1\,;\,\mathrm{e}]$.`,
          answer: { type: "numeric", value: 1 / (Math.E - 1) },
          points: 1.5,
          solution: r`La valeur moyenne de $f$ sur $[1\,;\,\mathrm{e}]$ est
$$m=\frac{1}{\mathrm{e}-1}\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x.$$
D'après la question 1, l'intégrale vaut $1$, donc
$$m=\frac{1}{\mathrm{e}-1}.$$
La valeur moyenne de $\ln$ sur $[1\,;\,\mathrm{e}]$ est donc
$$m=\frac{1}{\mathrm{e}-1}\approx 0{,}582.$$
On vérifie que cette valeur est bien comprise entre le minimum de $\ln$ sur $[1\,;\,\mathrm{e}]$, qui vaut $\ln 1=0$, et son maximum, qui vaut $\ln \mathrm{e}=1$ : c'est cohérent avec le théorème de la moyenne.`,
          skills: ["Valeur moyenne", "Logarithme", "Théorème de la moyenne"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in[1\,;\,\mathrm{e}]$, $\ln x\geqslant 0$.`,
            r`La valeur moyenne de $\ln$ sur $[1\,;\,\mathrm{e}]$ est $\dfrac{1}{\mathrm{e}-1}$.`,
            r`L'aire du domaine délimité par $\mathcal{C}_f$, l'axe des abscisses et les droites d'équation $x=1$ et $x=\mathrm{e}$ vaut $1$ unité d'aire.`,
            r`Pour tout $x\in[1\,;\,\mathrm{e}]$, $\ln x\leqslant 1$.`,
            r`La valeur moyenne de $\ln$ sur $[1\,;\,\mathrm{e}]$ est $1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`- La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et $\ln 1=0$, donc pour $x\geqslant 1$, $\ln x\geqslant 0$ : proposition 1 vraie.
- La valeur moyenne a été calculée à la question 2 : c'est $\dfrac{1}{\mathrm{e}-1}$ : proposition 2 vraie.
- Sur $[1\,;\,\mathrm{e}]$, $\ln x\geqslant 0$ : la courbe est au-dessus de l'axe des abscisses. L'aire du domaine est donc égale à $\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=1$ unité d'aire : proposition 3 vraie.
- Pour $x\leqslant \mathrm{e}$, $\ln x\leqslant\ln \mathrm{e}=1$ puisque $\ln$ est croissante : proposition 4 vraie.
- La valeur moyenne vaut $\dfrac{1}{\mathrm{e}-1}\approx 0{,}582$ et non $1$ : proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Aire sous une courbe", "Valeur moyenne", "Logarithme", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
