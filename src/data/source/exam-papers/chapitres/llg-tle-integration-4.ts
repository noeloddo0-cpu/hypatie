import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul intégral n°4.
 * Réinvestissement de la dérivation, de la convexité et du logarithme
 * autour de x ln x - x + 1, étude de (2-x)e^x et aire sous la courbe,
 * problème long sur f(x) = ln x / x (maximum, primitive, intégrale).
 */
const exam: Exam = {
  id: "llg-tle-integration-4",
  levelId: "terminale",
  chapterId: "tle-integration",
  title: "Devoir type LLG / Henry-IV — Calcul intégral (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : convexité et inégalité ln x ≥ 1 - 1/x, étude de (2-x)e^x et aire sous la courbe, problème long sur ln x / x avec primitive en (ln x)² et intégrale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul intégral",
    "Logarithme",
    "Convexité",
    "Intégration par parties",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Logarithme, convexité et inégalité",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=x\ln x-x+1.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. Cet exercice réinvestit l'étude des fonctions logarithme et des limites.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $f'(x)$ en fonction de $x$ (écrire par exemple \texttt{ln(x)}).`,
          answer: { type: "expression", expected: "ln(x)", variable: "x" },
          points: 1.25,
          solution: r`La fonction $f$ est dérivable sur $]0\,;\,+\infty[$ comme somme de $x\mapsto x\ln x$ (produit de fonctions dérivables sur $]0\,;\,+\infty[$) et de la fonction affine $x\mapsto -x+1$.

Pour tout $x>0$,
$$f'(x)=\left(1\times\ln x+x\times\frac1x\right)-1+0=\ln x+1-1=\ln x.$$
Ainsi, pour tout $x>0$,
$$f'(x)=\ln x.$$`,
          skills: ["Dérivation", "Logarithme", "Produit"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $]0\,;\,+\infty[$. En déduire que pour tout réel $x>0$, $\ln x\geqslant 1-\dfrac1x$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`Pour tout $x>0$, $\ln x\geqslant 1-\dfrac1x$.`,
            r`Pour tout $x>0$, $\ln x\leqslant 1-\dfrac1x$.`,
            r`Pour tout $x>0$, $\ln x\geqslant x-1$.`,
            r`Pour tout $x>0$, $\ln x\leqslant 1-x$.`,
            r`Pour tout $x>0$, $\ln x\geqslant 1-x$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On a $f'(x)=\ln x$. La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et $\ln 1=0$, donc :
- si $0<x<1$, alors $f'(x)<0$ et $f$ est strictement décroissante ;
- si $x>1$, alors $f'(x)>0$ et $f$ est strictement croissante ;
- $f'(1)=0$.

La fonction $f$ admet donc un minimum global en $x=1$, de valeur
$$f(1)=1\times\ln 1-1+1=0.$$
Ainsi $f(x)\geqslant 0$ pour tout $x>0$, c'est-à-dire
$$x\ln x-x+1\geqslant 0.$$
En divisant par $x>0$ :
$$\ln x-1+\frac1x\geqslant 0\iff \ln x\geqslant 1-\frac1x.$$
La bonne réponse est donc la première proposition (indice 0). Les autres inégalités sont fausses en général : pour $x=2$, on a $\ln 2\approx 0{,}693$, alors que $1-\dfrac12=0{,}5$ (ce qui élimine la deuxième proposition) et $x-1=1$ (ce qui élimine la troisième) ; pour $x=\mathrm{e}$, on a $\ln \mathrm{e}=1$ alors que $1-\mathrm{e}<0$ (ce qui élimine la quatrième) et $1-\mathrm{e}<0$ également, donc $\ln \mathrm{e}\geqslant 1-\mathrm{e}$ est vrai mais ne prouve rien ; en revanche, pour $x=0{,}5$, $\ln 0{,}5\approx -0{,}693<1-0{,}5=0{,}5$, ce qui élimine la cinquième proposition.`,
          skills: ["Variations", "Inégalité", "Logarithme", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer $\displaystyle\lim_{x\to 0^+}f(x)$ (on rappelle que $\displaystyle\lim_{x\to 0^+}x\ln x=0$).`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`On a $f(x)=x\ln x-x+1$. Quand $x\to 0^+$, on sait que $x\ln x\to 0$ (croissances comparées), $-x\to 0$ et $1\to 1$. Par somme des limites,
$$\lim_{x\to 0^+}f(x)=0-0+1=1.$$
La limite demandée est donc
$$\lim_{x\to 0^+}f(x)=1.$$
Remarquons que $f(x)$ tend vers $1$ alors que $f(1)=0$ : ce comportement est cohérent avec la décroissance de $f$ sur $]0\,;\,1]$ mise en évidence à la question 2.`,
          skills: ["Limites", "Croissances comparées", "Logarithme"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant $f$, lesquelles sont vraies ?`,
          options: [
            r`$f$ est convexe sur $]0\,;\,+\infty[$.`,
            r`La courbe $\mathcal{C}_f$ admet une tangente horizontale au point d'abscisse $1$.`,
            r`Pour tout $x>0$, $f(x)\geqslant 0$.`,
            r`$f$ est strictement décroissante sur $]0\,;\,1]$.`,
            r`$\displaystyle\lim_{x\to+\infty}f(x)=1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.5,
          solution: r`- Pour tout $x>0$, $f'(x)=\ln x$, donc $f''(x)=\dfrac1x>0$. La fonction $f$ est deux fois dérivable avec $f''>0$ : elle est strictement convexe sur $]0\,;\,+\infty[$. Proposition 1 vraie.
- $f'(1)=\ln 1=0$ : la tangente en $x=1$ est horizontale (son équation est $y=f(1)=0$). Proposition 2 vraie.
- D'après la question 2, $f$ admet un minimum global égal à $0$ en $x=1$, donc $f(x)\geqslant 0$ pour tout $x>0$. Proposition 3 vraie.
- Sur $]0\,;\,1[$, $f'(x)=\ln x<0$, donc $f$ est strictement décroissante sur $]0\,;\,1]$. Proposition 4 vraie.
- Quand $x\to+\infty$, $x\ln x\to+\infty$ et $-x\to-\infty$, mais $x\ln x$ l'emporte : $f(x)=x\left(\ln x-1+\dfrac1x\right)\to+\infty$ car $\ln x-1+\dfrac1x\to+\infty$. Donc $\displaystyle\lim_{x\to+\infty}f(x)=+\infty\neq 1$. Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Convexité", "Tangente", "Variations", "Limites", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude de (2-x)e^x et aire sous la courbe",
      statement: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par
$$f(x)=(2-x)\mathrm{e}^{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On s'intéresse au maximum de $f$ sur $[0\,;\,2]$, à l'aire du domaine situé sous la courbe sur $[0\,;\,2]$ et à la valeur moyenne de $f$ sur cet intervalle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $[0\,;\,2]$ et donner l'expression de $f'(x)$ en fonction de $x$ (écrire par exemple \texttt{(1-x)*exp(x)}).`,
          answer: { type: "expression", expected: "(1-x)*exp(x)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est le produit de $x\mapsto 2-x$ et de $x\mapsto \mathrm{e}^{x}$, dérivables sur $[0\,;\,2]$. Pour tout $x\in[0\,;\,2]$,
$$f'(x)=-1\times\mathrm{e}^{x}+(2-x)\mathrm{e}^{x}=(2-x-1)\mathrm{e}^{x}=(1-x)\mathrm{e}^{x}.$$
Ainsi, pour tout $x\in[0\,;\,2]$,
$$f'(x)=(1-x)\mathrm{e}^{x}.$$`,
          skills: ["Dérivation", "Produit", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ sur $[0\,;\,2]$ et déterminer le maximum de $f$ sur $[0\,;\,2]$. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: Math.E },
          points: 1.5,
          solution: r`Pour tout $x\in[0\,;\,2]$, $\mathrm{e}^{x}>0$, donc $f'(x)$ a le signe de $1-x$ :
- si $0\leqslant x<1$, alors $f'(x)>0$ et $f$ est strictement croissante sur $[0\,;\,1]$ ;
- si $1<x\leqslant 2$, alors $f'(x)<0$ et $f$ est strictement décroissante sur $[1\,;\,2]$ ;
- $f'(1)=0$.

La fonction $f$ admet donc un maximum sur $[0\,;\,2]$ en $x=1$, de valeur
$$f(1)=(2-1)\mathrm{e}^{1}=\mathrm{e}.$$
Vérifions les valeurs aux bornes : $f(0)=2$ et $f(2)=0$. Comme $\mathrm{e}\approx 2{,}718>2$, le maximum est bien atteint en $x=1$ et vaut
$$\mathrm{e}.$$`,
          skills: ["Variations", "Maximum", "Exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $f(x)\geqslant 0$ sur $[0\,;\,2]$. Calculer, à l'aide d'une intégration par parties, l'aire $\mathcal{A}$ du domaine délimité par $\mathcal{C}_f$, l'axe des abscisses et les droites d'équation $x=0$ et $x=2$.`,
          answer: { type: "numeric", value: Math.E ** 2 - 3 },
          points: 1.5,
          solution: r`Pour $x\in[0\,;\,2]$, on a $2-x\geqslant 0$ et $\mathrm{e}^{x}>0$, donc $f(x)\geqslant 0$. La courbe est au-dessus de l'axe des abscisses, et l'aire cherchée vaut
$$\mathcal{A}=\int_0^2(2-x)\mathrm{e}^{x}\,\mathrm{d}x.$$
Posons $u(x)=2-x$ et $v(x)=\mathrm{e}^{x}$ : alors $u'(x)=-1$ et $v'(x)=\mathrm{e}^{x}$. La formule d'intégration par parties donne
$$\mathcal{A}=\bigl[(2-x)\mathrm{e}^{x}\bigr]_0^2-\int_0^2(-1)\mathrm{e}^{x}\,\mathrm{d}x=\bigl(0-2\mathrm{e}^{0}\bigr)+\int_0^2\mathrm{e}^{x}\,\mathrm{d}x=-2+\bigl(\mathrm{e}^{2}-1\bigr).$$
Ainsi
$$\mathcal{A}=\mathrm{e}^{2}-3.$$
L'aire demandée vaut donc
$$\mathcal{A}=\mathrm{e}^{2}-3\approx 4{,}389\ \text{u.a.}$$`,
          skills: ["Aire sous une courbe", "Intégration par parties", "Positivité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la valeur moyenne de $f$ sur $[0\,;\,2]$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$\dfrac{\mathrm{e}^{2}-3}{2}$`,
            r`$\mathrm{e}^{2}-3$`,
            r`$\dfrac{\mathrm{e}^{2}-1}{2}$`,
            r`$\dfrac{\mathrm{e}^{2}-3}{4}$`,
            r`$\mathrm{e}-1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Par définition, la valeur moyenne de $f$ sur $[0\,;\,2]$ est
$$m=\frac{1}{2-0}\int_0^2 f(x)\,\mathrm{d}x=\frac12\mathcal{A}.$$
D'après la question 3, $\mathcal{A}=\mathrm{e}^{2}-3$, donc
$$m=\frac{\mathrm{e}^{2}-3}{2}\approx 2{,}195.$$
La bonne réponse est $\dfrac{\mathrm{e}^{2}-3}{2}$ (indice 0). On vérifie la cohérence avec le maximum : sur $[0\,;\,2]$, $0\leqslant f\leqslant\mathrm{e}$, donc $0\leqslant m\leqslant\mathrm{e}$ ; et $2{,}195<\mathrm{e}\approx 2{,}718$.`,
          skills: ["Valeur moyenne", "Aire", "QCM"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude complète de ln x / x",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=\frac{\ln x}{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier $f$, de déterminer une primitive de $f$ et de calculer des intégrales faisant intervenir $\ln$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $f'(x)$ en fonction de $x$ (écrire par exemple \texttt{(1-ln(x))/x^2}).`,
          answer: { type: "expression", expected: "(1-ln(x))/x^2", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est le quotient de $u(x)=\ln x$ et de $v(x)=x$, dérivables sur $]0\,;\,+\infty[$, avec $v(x)\neq 0$ sur cet intervalle. Pour tout $x>0$,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^{2}}=\frac{\frac1x\times x-\ln x\times 1}{x^{2}}=\frac{1-\ln x}{x^{2}}.$$
Ainsi, pour tout $x>0$,
$$f'(x)=\frac{1-\ln x}{x^{2}}.$$`,
          skills: ["Dérivation", "Quotient", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $]0\,;\,+\infty[$. Montrer que $f$ admet un maximum global sur $]0\,;\,+\infty[$ et donner sa valeur exacte.`,
          answer: { type: "numeric", value: Math.exp(-1) },
          points: 1.5,
          solution: r`Pour tout $x>0$, $x^{2}>0$, donc $f'(x)$ a le signe de $1-\ln x$. Or
$$1-\ln x>0\iff \ln x<1\iff x<\mathrm{e},$$
car la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et $\ln \mathrm{e}=1$. De même, $f'(x)<0\iff x>\mathrm{e}$, et $f'(\mathrm{e})=0$.

Ainsi $f$ est strictement croissante sur $]0\,;\,\mathrm{e}]$ et strictement décroissante sur $[\mathrm{e}\,;\,+\infty[$. Les limites sont :
$$\lim_{x\to 0^+}f(x)=\lim_{x\to 0^+}\frac{\ln x}{x}=-\infty\qquad\text{et}\qquad\lim_{x\to+\infty}f(x)=0$$
(par croissances comparées, $\ln x/x\to 0$ en $+\infty$).

La fonction $f$ admet donc un maximum global en $x=\mathrm{e}$, qui vaut
$$f(\mathrm{e})=\frac{\ln \mathrm{e}}{\mathrm{e}}=\frac1{\mathrm{e}}.$$
Le maximum demandé est
$$\frac1{\mathrm{e}}\approx 0{,}368.$$`,
          skills: ["Variations", "Maximum", "Limites", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ qui vérifie $F(1)=0$. Donner l'expression de $F(x)$ en fonction de $x$ (écrire par exemple \texttt{ln(x)^2/2}).`,
          answer: { type: "expression", expected: "ln(x)^2/2", variable: "x" },
          points: 1.75,
          solution: r`Posons $u(x)=\ln x$. Alors $u'(x)=\dfrac1x$ et
$$f(x)=\frac{\ln x}{x}=u'(x)\,u(x).$$
D'après la formule de dérivation d'une composée, la fonction $x\mapsto \dfrac{(\ln x)^{2}}{2}$ a pour dérivée
$$\frac{1}{2}\times 2\ln x\times\frac1x=\frac{\ln x}{x}=f(x).$$
Les primitives de $f$ sur $]0\,;\,+\infty[$ sont donc les fonctions
$$x\mapsto\frac{(\ln x)^{2}}{2}+K,\qquad K\in\mathbb{R}.$$
La condition $F(1)=0$ donne $\dfrac{(\ln 1)^{2}}{2}+K=0$, soit $K=0$. Ainsi
$$F(x)=\frac{(\ln x)^{2}}{2}.$$
Vérification : $F(1)=0$ et $F'(x)=\ln x\times\dfrac1x=f(x)$.`,
          skills: ["Primitive", "Forme u'u", "Logarithme", "Expression"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En déduire la valeur exacte de $\displaystyle\int_1^{\mathrm{e}^{2}}\frac{\ln x}{x}\,\mathrm{d}x$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 3, $F(x)=\dfrac{(\ln x)^{2}}{2}$ est une primitive de $f$ sur $]0\,;\,+\infty[$. Par conséquent,
$$\int_1^{\mathrm{e}^{2}}\frac{\ln x}{x}\,\mathrm{d}x=F(\mathrm{e}^{2})-F(1)=\frac{\bigl(\ln(\mathrm{e}^{2})\bigr)^{2}}{2}-\frac{(\ln 1)^{2}}{2}.$$
Or $\ln(\mathrm{e}^{2})=2\ln \mathrm{e}=2$ et $\ln 1=0$, donc
$$\int_1^{\mathrm{e}^{2}}\frac{\ln x}{x}\,\mathrm{d}x=\frac{2^{2}}{2}-0=\frac42=2.$$
La valeur exacte demandée est
$$2.$$`,
          skills: ["Intégrale définie", "Primitive", "Logarithme"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x>1$, $0<f(x)\leqslant \dfrac1{\mathrm{e}}$.`,
            r`La courbe $\mathcal{C}_f$ admet l'axe des abscisses comme asymptote en $+\infty$.`,
            r`$\displaystyle\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x=\frac12$.`,
            r`La valeur moyenne de $f$ sur $[1\,;\,\mathrm{e}]$ est $\dfrac{1}{2(\mathrm{e}-1)}$.`,
            r`La fonction $f$ est croissante sur $]\mathrm{e}\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`- Si $x>1$, alors $\ln x>0$ et $x>0$, donc $f(x)>0$. De plus, d'après la question 2, le maximum global de $f$ sur $]0\,;\,+\infty[$ vaut $\dfrac1{\mathrm{e}}$, donc $f(x)\leqslant\dfrac1{\mathrm{e}}$. Proposition 1 vraie.
- On a $\displaystyle\lim_{x\to+\infty}f(x)=0$ (croissances comparées), donc la droite d'équation $y=0$, c'est-à-dire l'axe des abscisses, est asymptote à $\mathcal{C}_f$ en $+\infty$. Proposition 2 vraie.
- D'après la question 3,
$$\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x=F(\mathrm{e})-F(1)=\frac{(\ln \mathrm{e})^{2}}{2}-0=\frac{1^{2}}{2}=\frac12.$$
Proposition 3 vraie.
- La valeur moyenne de $f$ sur $[1\,;\,\mathrm{e}]$ est
$$\frac{1}{\mathrm{e}-1}\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x=\frac{1}{\mathrm{e}-1}\times\frac12=\frac{1}{2(\mathrm{e}-1)}.$$
Proposition 4 vraie.
- D'après la question 2, $f$ est strictement décroissante sur $[\mathrm{e}\,;\,+\infty[$ (car $f'(x)<0$ pour $x>\mathrm{e}$). Elle n'est donc pas croissante sur $]\mathrm{e}\,;\,+\infty[$. Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Maximum", "Asymptote", "Valeur moyenne", "Intégrale", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
