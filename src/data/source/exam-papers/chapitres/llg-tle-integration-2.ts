import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul intégral n°2.
 * Primitives de formes u'/u, u'e^u, aire entre une parabole et une droite,
 * étude de la fonction F(x) = ∫_0^x t e^{-t} dt et encadrement.
 */
const exam: Exam = {
  id: "llg-tle-integration-2",
  levelId: "terminale",
  chapterId: "tle-integration",
  title: "Devoir type LLG / Henry-IV — Calcul intégral (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : primitives de formes composées, aire entre une parabole et une droite, étude de la fonction définie par une intégrale F(x) = intégrale de t e^{-t} et encadrement. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul intégral",
    "Primitives",
    "Aires",
    "Encadrement",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Primitives de formes composées",
      statement: r`On rappelle que si $u$ est une fonction dérivable sur un intervalle où elle ne s'annule pas, alors une primitive de $\dfrac{u'}{u}$ est $\ln|u|$ ; si $u$ est dérivable, une primitive de $u'\mathrm{e}^{u}$ est $\mathrm{e}^{u}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_0^1\frac{x}{x^2+1}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: Math.log(2) / 2 },
          points: 1.5,
          solution: r`Posons $u(x)=x^2+1$. Alors $u'(x)=2x$, donc
$$\frac{x}{x^2+1}=\frac12\cdot\frac{u'(x)}{u(x)}.$$
Comme $u(x)=x^2+1\geqslant 1>0$ pour tout réel $x$, une primitive de $x\mapsto\dfrac{x}{x^2+1}$ sur $\mathbb{R}$ est
$$F(x)=\frac12\ln(x^2+1).$$
Ainsi,
$$\int_0^1\frac{x}{x^2+1}\,\mathrm{d}x=F(1)-F(0)=\frac12\ln 2-\frac12\ln 1.$$
Or $\ln 1=0$, donc
$$\int_0^1\frac{x}{x^2+1}\,\mathrm{d}x=\frac{\ln 2}{2}.$$
La valeur exacte demandée est $\dfrac{\ln 2}{2}\approx 0{,}347$.`,
          skills: ["Primitive de u'/u", "Logarithme", "Intégrale définie"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_0^1\frac{2x+2}{x^2+2x+3}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: Math.log(2) },
          points: 1.5,
          solution: r`Posons $u(x)=x^2+2x+3$. Alors $u'(x)=2x+2$, et
$$\frac{2x+2}{x^2+2x+3}=\frac{u'(x)}{u(x)}.$$
Vérifions que $u$ ne s'annule pas sur $[0\,;\,1]$ : pour tout réel $x$,
$$u(x)=x^2+2x+3=(x+1)^2+2\geqslant 2>0.$$
Une primitive de l'intégrande sur $[0\,;\,1]$ est donc $F(x)=\ln(x^2+2x+3)$. Par suite,
$$\int_0^1\frac{2x+2}{x^2+2x+3}\,\mathrm{d}x=F(1)-F(0)=\ln(1+2+3)-\ln(0+0+3)=\ln 6-\ln 3.$$
Or $\ln 6-\ln 3=\ln\dfrac63=\ln 2$, donc
$$\int_0^1\frac{2x+2}{x^2+2x+3}\,\mathrm{d}x=\ln 2.$$
La valeur exacte demandée est $\ln 2\approx 0{,}693$.`,
          skills: ["Primitive de u'/u", "Logarithme", "Intégrale définie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur exacte de $\displaystyle\int_0^{\pi/2}\cos x\,\mathrm{e}^{\sin x}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: Math.E - 1 },
          points: 2,
          solution: r`Posons $u(x)=\sin x$. Alors $u'(x)=\cos x$, donc l'intégrande est de la forme $u'(x)\mathrm{e}^{u(x)}$. Une primitive de $x\mapsto\cos x\,\mathrm{e}^{\sin x}$ sur $\mathbb{R}$ est donc
$$F(x)=\mathrm{e}^{\sin x}.$$
En effet, $F'(x)=\cos x\,\mathrm{e}^{\sin x}$. Par conséquent,
$$\int_0^{\pi/2}\cos x\,\mathrm{e}^{\sin x}\,\mathrm{d}x=F\left(\frac{\pi}{2}\right)-F(0)=\mathrm{e}^{\sin(\pi/2)}-\mathrm{e}^{\sin 0}=\mathrm{e}^{1}-\mathrm{e}^{0}=\mathrm{e}-1.$$
La valeur exacte demandée est
$$\mathrm{e}-1\approx 1{,}718.$$`,
          skills: ["Primitive de u'e^u", "Trigonométrie", "Intégrale définie"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\mapsto \mathrm{e}^{x^2+x}$ est une primitive sur $\mathbb{R}$ de $x\mapsto (2x+1)\mathrm{e}^{x^2+x}$.`,
            r`La fonction $x\mapsto \mathrm{e}^{\sin x}$ est une primitive sur $\mathbb{R}$ de $x\mapsto \cos x\,\mathrm{e}^{\sin x}$.`,
            r`La fonction $x\mapsto \ln x$ est une primitive sur $]0\,;\,+\infty[$ de $x\mapsto \dfrac1x$.`,
            r`Les primitives sur $\mathbb{R}$ de $x\mapsto \mathrm{e}^{2x}$ sont les fonctions $x\mapsto \dfrac12\mathrm{e}^{2x}+K$, avec $K\in\mathbb{R}$.`,
            r`La fonction $x\mapsto \mathrm{e}^{x^2}$ est une primitive sur $\mathbb{R}$ de $x\mapsto x\mathrm{e}^{x^2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`- Dérivons $\mathrm{e}^{x^2+x}$ : sa dérivée est $(2x+1)\mathrm{e}^{x^2+x}$. Proposition 1 vraie.
- Dérivons $\mathrm{e}^{\sin x}$ : sa dérivée est $\cos x\,\mathrm{e}^{\sin x}$. Proposition 2 vraie.
- Sur $]0\,;\,+\infty[$, la dérivée de $\ln x$ est $\dfrac1x$. Proposition 3 vraie.
- Une primitive de $\mathrm{e}^{2x}$ est $\dfrac12\mathrm{e}^{2x}$ (car la dérivée de $\dfrac12\mathrm{e}^{2x}$ est $\mathrm{e}^{2x}$) ; toutes les primitives s'en déduisent par ajout d'une constante $K$. Proposition 4 vraie.
- En dérivant $\mathrm{e}^{x^2}$, on obtient $2x\mathrm{e}^{x^2}$ et non $x\mathrm{e}^{x^2}$ : la primitive de $x\mapsto x\mathrm{e}^{x^2}$ est $x\mapsto\dfrac12\mathrm{e}^{x^2}$. Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Primitives usuelles", "Vérification par dérivation", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Aire entre une parabole et une droite",
      statement: r`Dans un repère orthonormé, on considère les courbes $\mathcal{P}$ et $\mathcal{D}$ d'équations respectives
$$y=4-x^2\qquad\text{et}\qquad y=x+2.$$
On note $f(x)=4-x^2$ et $g(x)=x+2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer les abscisses des points d'intersection de $\mathcal{P}$ et $\mathcal{D}$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$\{-2\,;\,1\}$`,
            r`$\{-1\,;\,2\}$`,
            r`$\{0\,;\,1\}$`,
            r`$\{-2\,;\,-1\}$`,
            r`$\{1\,;\,2\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Un réel $x$ est l'abscisse d'un point d'intersection de $\mathcal{P}$ et $\mathcal{D}$ si et seulement si $f(x)=g(x)$, c'est-à-dire
$$4-x^2=x+2\iff x^2+x-2=0.$$
Le discriminant de ce trinôme est $\Delta=1^2-4\times 1\times(-2)=1+8=9>0$. Les solutions sont
$$x_1=\frac{-1-3}{2}=-2\qquad\text{et}\qquad x_2=\frac{-1+3}{2}=1.$$
On peut aussi factoriser : $x^2+x-2=(x+2)(x-1)$.
Les abscisses des points d'intersection sont donc $-2$ et $1$. La bonne réponse est $\{-2\,;\,1\}$ (indice 0).`,
          skills: ["Équation du second degré", "Intersection de courbes", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'aire, en unités d'aire, du domaine délimité par les courbes $\mathcal{P}$ et $\mathcal{D}$ entre leurs points d'intersection.`,
          answer: { type: "numeric", value: 4.5, tolerance: 0 },
          points: 2,
          solution: r`Sur l'intervalle $[-2\,;\,1]$,
$$f(x)-g(x)=4-x^2-(x+2)=2-x-x^2=-(x^2+x-2)=-(x+2)(x-1)=(x+2)(1-x).$$
Pour $x\in[-2\,;\,1]$, on a $x+2\geqslant 0$ et $1-x\geqslant 0$, donc $f(x)-g(x)\geqslant 0$ : la parabole $\mathcal{P}$ est située au-dessus de la droite $\mathcal{D}$.

L'aire du domaine compris entre les deux courbes est donc
$$\mathcal{A}=\int_{-2}^{1}\bigl(f(x)-g(x)\bigr)\,\mathrm{d}x=\int_{-2}^{1}(2-x-x^2)\,\mathrm{d}x.$$
Une primitive de $x\mapsto 2-x-x^2$ est $x\mapsto 2x-\dfrac{x^2}{2}-\dfrac{x^3}{3}$. Ainsi
$$\mathcal{A}=\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^{1}=\left(2-\frac12-\frac13\right)-\left(-4-2+\frac83\right).$$
Or $2-\dfrac12-\dfrac13=\dfrac{12-3-2}{6}=\dfrac76$ et $-4-2+\dfrac83=-6+\dfrac83=\dfrac{-18+8}{3}=-\dfrac{10}{3}$. Donc
$$\mathcal{A}=\frac76+\frac{10}{3}=\frac76+\frac{20}{6}=\frac{27}{6}=\frac92=4{,}5.$$
L'aire demandée vaut
$$\mathcal{A}=\frac92\ \text{u.a.}$$`,
          skills: ["Aire entre deux courbes", "Intégrale définie", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur moyenne de $f(x)=4-x^2$ sur l'intervalle $[-2\,;\,1]$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`La valeur moyenne de $f$ sur $[-2\,;\,1]$ est
$$m=\frac{1}{1-(-2)}\int_{-2}^{1}(4-x^2)\,\mathrm{d}x=\frac13\int_{-2}^{1}(4-x^2)\,\mathrm{d}x.$$
Une primitive de $4-x^2$ est $F(x)=4x-\dfrac{x^3}{3}$, donc
$$\int_{-2}^{1}(4-x^2)\,\mathrm{d}x=\left[4x-\frac{x^3}{3}\right]_{-2}^{1}=\left(4-\frac13\right)-\left(-8+\frac83\right).$$
Or $4-\dfrac13=\dfrac{11}{3}$ et $-8+\dfrac83=\dfrac{-24+8}{3}=-\dfrac{16}{3}$. Ainsi
$$\int_{-2}^{1}(4-x^2)\,\mathrm{d}x=\frac{11}{3}+\frac{16}{3}=\frac{27}{3}=9.$$
Par conséquent,
$$m=\frac13\times 9=3.$$
La valeur moyenne demandée est
$$m=3.$$`,
          skills: ["Valeur moyenne", "Intégrale définie", "Calcul exact"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in[-2\,;\,1]$, $f(x)\geqslant g(x)$.`,
            r`L'aire du domaine compris entre $\mathcal{P}$ et $\mathcal{D}$ sur $[-2\,;\,1]$ est égale à $\displaystyle\int_{-2}^{1}\bigl(f(x)-g(x)\bigr)\,\mathrm{d}x$.`,
            r`La valeur moyenne de $g(x)=x+2$ sur $[-2\,;\,1]$ est $\dfrac32$.`,
            r`Pour tout $x\in[-2\,;\,1]$, $g(x)\geqslant f(x)$.`,
            r`La valeur moyenne de $x\mapsto f(x)-g(x)$ sur $[-2\,;\,1]$ est $\dfrac32$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`- On a $f(x)-g(x)=(x+2)(1-x)\geqslant 0$ sur $[-2\,;\,1]$, donc $f(x)\geqslant g(x)$ : proposition 1 vraie et proposition 4 fausse.
- Puisque $f\geqslant g$ sur $[-2\,;\,1]$, l'aire du domaine compris entre les deux courbes est bien $\displaystyle\int_{-2}^{1}(f-g)$ : proposition 2 vraie.
- Calculons la valeur moyenne de $g$ sur $[-2\,;\,1]$ :
$$\frac13\int_{-2}^{1}(x+2)\,\mathrm{d}x=\frac13\left[\frac{x^2}{2}+2x\right]_{-2}^{1}=\frac13\left(\frac12+2\right)-\frac13(2-4)=\frac13\times\frac52+\frac23=\frac{5}{6}+\frac{4}{6}=\frac32.$$
Proposition 3 vraie.
- Enfin, la valeur moyenne de $f-g$ sur $[-2\,;\,1]$ vaut
$$\frac{1}{3}\int_{-2}^{1}\bigl(f(x)-g(x)\bigr)\,\mathrm{d}x=\frac13\times\frac92=\frac32.$$
Proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Positivité", "Valeur moyenne", "Aire entre deux courbes", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fonction définie par une intégrale",
      statement: r`Pour tout réel $x\geqslant 0$, on pose
$$F(x)=\int_0^x t\,\mathrm{e}^{-t}\,\mathrm{d}t.$$
La fonction $F$ est ainsi définie comme l'intégrale de la fonction continue $t\mapsto t\mathrm{e}^{-t}$ sur le segment $[0\,;\,x]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $F$ est dérivable sur $[0\,;\,+\infty[$ et donner l'expression de $F'(x)$ en fonction de $x$ (écrire par exemple \texttt{x*exp(-x)}).`,
          answer: { type: "expression", expected: "x*exp(-x)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $t\mapsto t\mathrm{e}^{-t}$ est continue sur $[0\,;\,+\infty[$ (elle est même dérivable comme produit de fonctions dérivables). Par le théorème fondamental du calcul intégral, la fonction $F$, définie comme l'intégrale de cette fonction continue à partir de $0$, est dérivable sur $[0\,;\,+\infty[$ et sa dérivée est l'intégrande évaluée en $x$ :
$$F'(x)=x\mathrm{e}^{-x}.$$
On peut aussi le voir avec la primitive : si $G$ est une primitive de $t\mapsto t\mathrm{e}^{-t}$, alors $F(x)=G(x)-G(0)$ et $F'(x)=G'(x)=x\mathrm{e}^{-x}$. L'expression demandée est donc
$$F'(x)=x\mathrm{e}^{-x}.$$`,
          skills: ["Fonction définie par une intégrale", "Théorème fondamental", "Expression"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide d'une intégration par parties, calculer $F(x)$ en fonction de $x$. En déduire la limite de $F(x)$ quand $x$ tend vers $+\infty$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Posons $u(t)=t$ et $v(t)=-\mathrm{e}^{-t}$. Alors $u'(t)=1$ et $v'(t)=\mathrm{e}^{-t}$. Sur $[0\,;\,x]$,
$$F(x)=\int_0^x u(t)v'(t)\,\mathrm{d}t=\bigl[u(t)v(t)\bigr]_0^x-\int_0^x u'(t)v(t)\,\mathrm{d}t.$$
Or $\bigl[-t\mathrm{e}^{-t}\bigr]_0^x=-x\mathrm{e}^{-x}$ et $-\displaystyle\int_0^x(-\mathrm{e}^{-t})\,\mathrm{d}t=\int_0^x\mathrm{e}^{-t}\,\mathrm{d}t=\bigl[-\mathrm{e}^{-t}\bigr]_0^x=1-\mathrm{e}^{-x}$. Ainsi
$$F(x)=-x\mathrm{e}^{-x}+1-\mathrm{e}^{-x}=1-(x+1)\mathrm{e}^{-x}.$$
Vérifions : $F(0)=1-(0+1)\mathrm{e}^{0}=1-1=0$, et en dérivant $1-(x+1)\mathrm{e}^{-x}$ on retrouve bien l'intégrande :
$$F'(x)=-\mathrm{e}^{-x}+(x+1)\mathrm{e}^{-x}=x\mathrm{e}^{-x}.$$
Quand $x\to+\infty$, on sait que $x\mathrm{e}^{-x}\to 0$ (croissances comparées) et $\mathrm{e}^{-x}\to 0$, donc $(x+1)\mathrm{e}^{-x}\to 0$ et
$$\lim_{x\to+\infty}F(x)=1.$$
La limite demandée est $1$.`,
          skills: ["Intégration par parties", "Fonction définie par une intégrale", "Limite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes concernant $F$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\geqslant 0$, $F(x)\leqslant 0$.`,
            r`Pour tout $x\geqslant 0$, $0\leqslant F(x)\leqslant \dfrac{x^2}{2}$.`,
            r`La fonction $F$ est strictement croissante sur $[0\,;\,+\infty[$.`,
            r`Pour tout $x\geqslant 0$, $F(x)\leqslant 1$.`,
            r`Pour tout $x\geqslant 0$, $F(x)=1-(x+1)\mathrm{e}^{-x}$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3, 4] },
          points: 3,
          solution: r`- Pour tout $t\geqslant 0$, $t\mathrm{e}^{-t}\geqslant 0$, donc l'intégrale $F(x)=\displaystyle\int_0^x t\mathrm{e}^{-t}\,\mathrm{d}t$ est positive (l'intégrale d'une fonction positive sur $[0\,;\,x]$ est positive). Ainsi $F(x)\geqslant 0$ : la proposition 1 est fausse.
- Pour tout $t\geqslant 0$, $\mathrm{e}^{-t}\leqslant 1$, donc $t\mathrm{e}^{-t}\leqslant t$. Par positivité et croissance de l'intégrale,
$$0\leqslant F(x)=\int_0^x t\mathrm{e}^{-t}\,\mathrm{d}t\leqslant\int_0^x t\,\mathrm{d}t=\frac{x^2}{2}.$$
Proposition 2 vraie.
- $F'(x)=x\mathrm{e}^{-x}$ est strictement positif pour $x>0$ et nul en $0$ : $F$ est strictement croissante sur $[0\,;\,+\infty[$ (une fonction dont la dérivée est positive et ne s'annule qu'en un point isolé est strictement croissante). Proposition 3 vraie.
- D'après la question 2, $F(x)=1-(x+1)\mathrm{e}^{-x}$. Comme $(x+1)\mathrm{e}^{-x}>0$ pour tout $x\geqslant 0$, on a $F(x)<1$ : proposition 4 vraie. On peut aussi utiliser la question 2 : $F$ est croissante et de limite $1$, donc $F(x)\leqslant 1$.
- L'égalité $F(x)=1-(x+1)\mathrm{e}^{-x}$ a été établie à la question 2 : proposition 5 vraie.

Les propositions vraies sont les propositions 2, 3, 4 et 5 (indices 1, 2, 3 et 4).`,
          skills: ["Positivité de l'intégrale", "Croissance", "Encadrement", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
