import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations différentielles n°2.
 * Solution particulière affine et condition initiale, famille de solutions
 * avec condition en x = 1, modèle de population avec prélèvement constant.
 */
const exam: Exam = {
  id: "llg-tle-equations-differentielles-2",
  levelId: "terminale",
  chapterId: "tle-equations-differentielles",
  title: "Devoir type LLG / Henry-IV — Équations différentielles (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : solution particulière affine de y' + y = 2x + 1, famille de solutions avec condition initiale en x = 1, modèle de population avec prélèvement constant. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations différentielles",
    "Solution particulière",
    "Modélisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Solution particulière affine",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'+y=2x+1.$$
L'objectif est de déterminer toutes les solutions de $(E)$, puis la solution vérifiant une condition initiale.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les fonctions suivantes, laquelle est une solution particulière de $(E)$ sur $\mathbb{R}$ ?`,
          options: [
            r`$x\mapsto 2x-1$`,
            r`$x\mapsto 2x+1$`,
            r`$x\mapsto x-1$`,
            r`$x\mapsto 2x-1+\mathrm{e}^{x}$`,
            r`$x\mapsto -2x+1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Testons la fonction $y_p(x)=2x-1$. On a $y_p'(x)=2$ et
$$y_p'(x)+y_p(x)=2+(2x-1)=2x+1.$$
La fonction $x\mapsto 2x-1$ est donc bien solution de $(E)$ : la première proposition est correcte.

Vérifions que les autres propositions ne conviennent pas :
- $y(x)=2x+1$ : $y'+y=2+2x+1=2x+3\neq 2x+1$ ;
- $y(x)=x-1$ : $y'+y=1+x-1=x\neq 2x+1$ ;
- $y(x)=2x-1+\mathrm{e}^{x}$ : $y'+y=2+\mathrm{e}^{x}+2x-1+\mathrm{e}^{x}=2x+1+2\mathrm{e}^{x}\neq 2x+1$ ;
- $y(x)=-2x+1$ : $y'+y=-2-2x+1=-2x-1\neq 2x+1$.

La bonne réponse est donc la fonction $x\mapsto 2x-1$ (indice 0).`,
          skills: ["Solution particulière", "Vérification", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre l'équation homogène $y'+y=0$, puis en déduire la solution générale de $(E)$. Déterminer la solution $y$ de $(E)$ telle que $y(0)=3$ et donner la valeur de la constante $C$ dans l'écriture $y(x)=2x-1+C\mathrm{e}^{-x}$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation homogène $y'+y=0$ s'écrit $y'=-y$, de la forme $y'=ay$ avec $a=-1$. Ses solutions sont les fonctions $x\mapsto C\mathrm{e}^{-x}$, $C\in\mathbb{R}$.

La fonction $y_p(x)=2x-1$ est une solution particulière de $(E)$ (question 1). Par superposition, les solutions de $(E)$ sont donc
$$y(x)=2x-1+C\mathrm{e}^{-x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=3$ donne
$$2\times 0-1+C\mathrm{e}^{0}=3\iff -1+C=3\iff C=4.$$
Ainsi,
$$y(x)=2x-1+4\mathrm{e}^{-x},$$
et la constante vaut $C=4$.`,
          skills: ["Équation homogène", "Superposition", "Condition initiale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de la solution $y(x)=2x-1+4\mathrm{e}^{-x}$ obtenue à la question précédente, calculer la valeur exacte de $y(\ln 2)$.`,
          answer: { type: "numeric", value: 1 + 2 * Math.log(2) },
          points: 1.5,
          solution: r`En remplaçant $x$ par $\ln 2$ dans $y(x)=2x-1+4\mathrm{e}^{-x}$, on obtient
$$y(\ln 2)=2\ln 2-1+4\mathrm{e}^{-\ln 2}.$$
Or $\mathrm{e}^{-\ln 2}=\dfrac{1}{\mathrm{e}^{\ln 2}}=\dfrac12$. Donc
$$y(\ln 2)=2\ln 2-1+4\times\frac12=2\ln 2-1+2=2\ln 2+1.$$
La valeur exacte demandée est
$$y(\ln 2)=2\ln 2+1.$$
Numériquement, $2\ln 2+1\approx 2{,}386$.`,
          skills: ["Exponentielle", "Logarithme", "Calcul exact"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère la solution $y(x)=2x-1+4\mathrm{e}^{-x}$ de la question 2. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $y'(x)=2-4\mathrm{e}^{-x}$.`,
            r`La fonction $y$ est strictement croissante sur $[0\,;\,+\infty[$.`,
            r`$\displaystyle\lim_{x\to+\infty}\bigl(y(x)-(2x-1)\bigr)=0$.`,
            r`$\displaystyle\lim_{x\to-\infty}y(x)=+\infty$.`,
            r`La fonction $y$ admet un minimum local en $x=\ln 2$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3, 4] },
          points: 2.5,
          solution: r`Dérivons $y(x)=2x-1+4\mathrm{e}^{-x}$ : $y'(x)=2-4\mathrm{e}^{-x}$. La proposition 1 est vraie.

Étudions le signe de $y'(x)$ :
$$y'(x)>0\iff 2>4\mathrm{e}^{-x}\iff \mathrm{e}^{-x}<\frac12\iff -x<-\ln 2\iff x>\ln 2.$$
Ainsi $y$ est strictement décroissante sur $]-\infty\,;\,\ln 2]$ et strictement croissante sur $[\ln 2\,;\,+\infty[$. En particulier, $y$ n'est pas croissante sur $[0\,;\,+\infty[$ puisque $y'(0)=2-4=-2<0$. La proposition 2 est fausse.

Comme $\mathrm{e}^{-x}\to 0$ quand $x\to+\infty$, on a $y(x)-(2x-1)=4\mathrm{e}^{-x}\to 0$ : la droite d'équation $y=2x-1$ est asymptote à la courbe en $+\infty$. La proposition 3 est vraie.

Quand $x\to-\infty$, $\mathrm{e}^{-x}\to+\infty$ et $2x-1\to-\infty$, mais l'exponentielle l'emporte sur le terme affine : $y(x)=4\mathrm{e}^{-x}\left(1+\dfrac{2x-1}{4\mathrm{e}^{-x}}\right)\to+\infty$. La proposition 4 est vraie.

Enfin, $y'$ s'annule en $x=\ln 2$ en changeant de signe (négatif avant, positif après) : $y$ admet donc un minimum local en $x=\ln 2$, qui vaut $y(\ln 2)=2\ln 2+1$. La proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 3, 4 et 5 (indices 0, 2, 3 et 4).`,
          skills: ["Étude de fonction", "Asymptote", "Minimum local", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Condition initiale hors de l'origine",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'+2y=6.$$
On note $y_0$ la solution de $(E)$ vérifiant la condition initiale $y(1)=5$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la solution particulière constante de $(E)$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$y_p(x)=3$`,
            r`$y_p(x)=-3$`,
            r`$y_p(x)=6$`,
            r`$y_p(x)=12$`,
            r`$y_p(x)=0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'équation $(E)$ s'écrit $y'=-2y+6$, de la forme $y'=ay+b$ avec $a=-2$ et $b=6$. Une solution constante $y_p(x)=k$ vérifie $y_p'=0$, donc
$$0=-2k+6\iff 2k=6\iff k=3.$$
La solution particulière constante est donc $y_p(x)=3$.
Vérification : $y_p'=0$ et $-2y_p+6=-6+6=0$.
La bonne réponse est $y_p(x)=3$ (indice 0). Les valeurs $-3$, $6$, $12$ et $0$ ne vérifient pas l'équation : par exemple pour $k=6$, on a $-2\times 6+6=-6\neq 0$.`,
          skills: ["Solution particulière constante", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'expression de la solution $y_0$ vérifiant $y_0(1)=5$. Exprimer $y_0(x)$ en fonction de $x$ (écrire par exemple \texttt{3+2*exp(2-2*x)}).`,
          answer: { type: "expression", expected: "3+2*exp(2-2*x)", variable: "x" },
          points: 2,
          solution: r`Les solutions de l'équation homogène $y'=-2y$ sont les fonctions $x\mapsto C\mathrm{e}^{-2x}$, $C\in\mathbb{R}$. Comme $y_p=3$ est une solution particulière de $(E)$, les solutions de $(E)$ sont
$$y(x)=3+C\mathrm{e}^{-2x},\qquad C\in\mathbb{R}.$$
La condition $y(1)=5$ donne
$$3+C\mathrm{e}^{-2}=5\iff C\mathrm{e}^{-2}=2\iff C=2\mathrm{e}^{2}.$$
Ainsi, pour tout réel $x$,
$$y_0(x)=3+2\mathrm{e}^{2}\mathrm{e}^{-2x}=3+2\mathrm{e}^{2-2x}.$$
On peut aussi l'écrire $y_0(x)=3+2\mathrm{e}^{-2(x-1)}$. Vérification : $y_0(1)=3+2=5$ et $y_0'(x)=-4\mathrm{e}^{-2(x-1)}=-2\bigl(3+2\mathrm{e}^{-2(x-1)}\bigr)+6=-2y_0(x)+6$.`,
          skills: ["Équation y' = ay + b", "Condition initiale en x = 1", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le sens de variation de $y_0$ sur $\mathbb{R}$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$y_0$ est strictement croissante sur $\mathbb{R}$.`,
            r`$y_0$ est strictement décroissante sur $\mathbb{R}$.`,
            r`$y_0$ est constante sur $\mathbb{R}$.`,
            r`$y_0$ est croissante puis décroissante.`,
            r`$y_0$ est décroissante puis croissante.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`On a $y_0(x)=3+2\mathrm{e}^{2-2x}$, donc
$$y_0'(x)=2\times(-2)\mathrm{e}^{2-2x}=-4\mathrm{e}^{2-2x}.$$
Pour tout réel $x$, $\mathrm{e}^{2-2x}>0$, donc $y_0'(x)<0$. La fonction $y_0$ est strictement décroissante sur $\mathbb{R}$.

On peut aussi le voir directement sur l'équation : comme $y_0(x)=3+2\mathrm{e}^{2-2x}>3$, on a $y_0'(x)=-2y_0(x)+6=-2\bigl(y_0(x)-3\bigr)<0$.

La bonne réponse est donc : $y_0$ est strictement décroissante sur $\mathbb{R}$ (indice 1).`,
          skills: ["Sens de variation", "Dérivée d'une exponentielle", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le réel $x$ tel que $y_0(x)=3+2\mathrm{e}^{-4}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Comme $y_0(x)=3+2\mathrm{e}^{2-2x}$, l'équation $y_0(x)=3+2\mathrm{e}^{-4}$ équivaut à
$$2\mathrm{e}^{2-2x}=2\mathrm{e}^{-4}\iff \mathrm{e}^{2-2x}=\mathrm{e}^{-4}.$$
La fonction exponentielle étant strictement croissante sur $\mathbb{R}$, donc injective, on obtient
$$2-2x=-4\iff -2x=-6\iff x=3.$$
Vérification : $y_0(3)=3+2\mathrm{e}^{2-6}=3+2\mathrm{e}^{-4}$. L'unique réel solution est donc
$$x=3.$$
Remarquons que, comme $y_0$ est strictement décroissante, ce réel est unique.`,
          skills: ["Équation exponentielle", "Injectivité de l'exponentielle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Population et prélèvement constant",
      statement: r`Une population de poissons d'un bassin est modélisée par une fonction $y$, définie et dérivable sur $[0\,;\,+\infty[$, où $y(t)$ désigne l'effectif, exprimé en milliers de poissons, à l'instant $t$ exprimé en heures. Une pêche régulière prélève des poissons à un rythme constant, et l'évolution est régie par l'équation différentielle
$$(E):\quad y'(t)=0{,}4\,y(t)-6.$$
On suppose qu'à l'instant initial $t=0$, l'effectif est $y(0)=30$ (soit $30\,000$ poissons).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la solution particulière constante de $(E)$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$y_p(t)=-15$`,
            r`$y_p(t)=15$`,
            r`$y_p(t)=6$`,
            r`$y_p(t)=0{,}4$`,
            r`$y_p(t)=30$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`L'équation s'écrit $y'=0{,}4\,y-6$, de la forme $y'=ay+b$ avec $a=0{,}4$ et $b=-6$. Une solution constante $y_p(t)=k$ vérifie $y_p'=0$, donc
$$0=0{,}4k-6\iff 0{,}4k=6\iff k=\frac{6}{0{,}4}=15.$$
La solution particulière constante est donc $y_p(t)=15$.
Vérification : $y_p'=0$ et $0{,}4\times 15-6=6-6=0$.
La bonne réponse est $y_p(t)=15$ (indice 1).`,
          skills: ["Solution particulière constante", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'expression de $y(t)$ en fonction de $t$ (écrire par exemple \texttt{15+15*exp(0.4*t)}).`,
          answer: { type: "expression", expected: "15+15*exp(0.4*t)", variable: "t" },
          points: 1.5,
          solution: r`Les solutions de l'équation homogène $y'=0{,}4\,y$ sont les fonctions $t\mapsto C\mathrm{e}^{0{,}4t}$, $C\in\mathbb{R}$. Comme $y_p=15$ est une solution particulière, les solutions de $(E)$ sont
$$y(t)=15+C\mathrm{e}^{0{,}4t},\qquad C\in\mathbb{R}.$$
La condition $y(0)=30$ donne
$$15+C\mathrm{e}^{0}=30\iff C=15.$$
Ainsi, pour tout $t\geqslant 0$,
$$y(t)=15+15\mathrm{e}^{0{,}4t}=15\bigl(1+\mathrm{e}^{0{,}4t}\bigr).$$
Vérification : $y(0)=15+15=30$ et $y'(t)=15\times 0{,}4\,\mathrm{e}^{0{,}4t}=0{,}4\,y(t)-6$.`,
          skills: ["Équation y' = ay + b", "Condition initiale", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'instant $t$ au bout duquel l'effectif atteint $60$ milliers de poissons. Donner la valeur exacte, puis la valeur arrondie à $10^{-2}$ près (en heures).`,
          answer: { type: "numeric", value: 2.75, tolerance: 0.005 },
          points: 1.5,
          solution: r`On cherche $t\geqslant 0$ tel que $y(t)=60$ :
$$15+15\mathrm{e}^{0{,}4t}=60\iff 15\mathrm{e}^{0{,}4t}=45\iff \mathrm{e}^{0{,}4t}=3.$$
Comme la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, on obtient
$$0{,}4t=\ln 3\iff t=\frac{\ln 3}{0{,}4}=\frac52\ln 3.$$
Numériquement, $\ln 3\approx 1{,}09861$, donc
$$t=\frac52\times 1{,}09861\approx 2{,}7465.$$
La valeur exacte est $t=\dfrac52\ln 3$ et la valeur arrondie à $10^{-2}$ près est
$$t\approx 2{,}75\ \text{heures}.$$`,
          skills: ["Équation exponentielle", "Logarithme", "Arrondi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant la fonction $y$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $t\geqslant 0$, $y(t)\geqslant 30$.`,
            r`La fonction $y$ est strictement croissante sur $[0\,;\,+\infty[$.`,
            r`Pour tout $t\geqslant 0$, $y(t)-15=15\mathrm{e}^{0{,}4t}$.`,
            r`L'effectif se stabilise vers $15$ milliers de poissons quand $t$ tend vers $+\infty$.`,
            r`L'effectif $y(t)$ double toutes les $\dfrac{\ln 2}{0{,}4}$ heures.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.5,
          solution: r`On a $y(t)=15+15\mathrm{e}^{0{,}4t}$ pour tout $t\geqslant 0$.
- Comme $\mathrm{e}^{0{,}4t}\geqslant \mathrm{e}^{0}=1$, on a $y(t)\geqslant 15+15=30$, avec égalité seulement en $t=0$ : proposition 1 vraie.
- Pour tout $t\geqslant 0$, $y'(t)=6\mathrm{e}^{0{,}4t}>0$, donc $y$ est strictement croissante : proposition 2 vraie.
- L'égalité $y(t)-15=15\mathrm{e}^{0{,}4t}$ est immédiate : proposition 3 vraie.
- Quand $t\to+\infty$, $\mathrm{e}^{0{,}4t}\to+\infty$, donc $y(t)\to+\infty$ : l'effectif ne se stabilise pas vers $15$. La quantité $y(t)-15$ tend vers $+\infty$. Proposition 4 fausse.
- Calculons $y(t+T)$ pour $T=\dfrac{\ln 2}{0{,}4}$ :
$$y(t+T)=15+15\mathrm{e}^{0{,}4t}\mathrm{e}^{\ln 2}=15+30\mathrm{e}^{0{,}4t},$$
tandis que $2y(t)=30+30\mathrm{e}^{0{,}4t}$. Ces deux quantités diffèrent de $15$ : ce n'est pas $y$ qui double, mais l'écart $y-15$. La proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Modèle exponentiel", "Variations", "Limite", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
