import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle n°1.
 * Trois exercices : propriétés de ln, équation et inéquation logarithmiques (5,75 pts) ;
 * étude de x² − 2 ln x et inégalité (7,25 pts) ;
 * étude de ln(1 + e^x), convexité et minimum (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-tle-logarithme-1",
  levelId: "terminale",
  chapterId: "tle-logarithme",
  title:
    "Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : propriétés algébriques de ln, équation et inéquation logarithmiques, étude de x² − 2 ln x et inégalité, étude de ln(1 + e^x) et convexité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logarithme népérien",
    "Équations et inéquations",
    "Convexité",
    "Croissances comparées",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Propriétés algébriques, équation et inéquation logarithmiques",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien. On rappelle que pour tous réels $a>0$ et $b>0$ et pour tout entier relatif $n$ :
$$\ln(ab)=\ln a+\ln b,\qquad \ln\left(\frac ab\right)=\ln a-\ln b,\qquad \ln(a^n)=n\ln a,$$
et que la fonction $\ln$ est définie, dérivable et strictement croissante sur $]0\,;\,+\infty[$. On rappelle enfin les croissances comparées : $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$ et $\displaystyle\lim_{x\to 0^+}x\ln x=0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln(x-1)+\ln(x+3)=\ln 5.$$
Donner la valeur de l'unique solution.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`**Domaine de définition.** L'équation a un sens si et seulement si $x-1>0$ et $x+3>0$, c'est-à-dire $x>1$ et $x>-3$. Le domaine de définition est donc l'intervalle $]1\,;\,+\infty[$.

**Résolution.** Pour $x>1$, les deux membres sont définis et, en utilisant $\ln a+\ln b=\ln(ab)$ pour $a,b>0$ :
$$\ln(x-1)+\ln(x+3)=\ln 5\iff \ln\bigl((x-1)(x+3)\bigr)=\ln 5.$$
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, elle est injective : l'égalité des logarithmes équivaut à l'égalité des arguments, soit
$$(x-1)(x+3)=5\iff x^2+2x-3=5\iff x^2+2x-8=0.$$
Le discriminant vaut $\Delta=2^2-4\times 1\times(-8)=4+32=36$, donc les solutions de cette équation du second degré sont
$$x=\frac{-2-6}{2}=-4\qquad\text{et}\qquad x=\frac{-2+6}{2}=2.$$
**Vérification de l'appartenance au domaine.** On a $-4\notin\,]1\,;\,+\infty[$ : la valeur $-4$ est rejetée (d'ailleurs $\ln(-5)$ n'existe pas). En revanche $2\in\,]1\,;\,+\infty[$ : on vérifie $\ln(2-1)+\ln(2+3)=\ln 1+\ln 5=0+\ln 5=\ln 5$.
L'équation admet donc une unique solution dans $\mathbb{R}$ :
$$x=2.$$`,
          skills: ["Équation logarithmique", "Domaine de définition", "Injectivité de ln"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$\ln(x^2-3)\leqslant\ln(2x).$$
Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left]\sqrt3\,;\,3\right]$`,
            r`$[-1\,;\,3]$`,
            r`$\left[\sqrt3\,;\,3\right]$`,
            r`$]1\,;\,3]$`,
            r`$\left]\sqrt3\,;\,3\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`**Domaine de définition.** L'inéquation a un sens si et seulement si
$$x^2-3>0\qquad\text{et}\qquad 2x>0.$$
Le trinôme $x^2-3$ est positif à l'extérieur de ses racines $-\sqrt3$ et $\sqrt3$, donc $x^2-3>0\iff x<-\sqrt3$ ou $x>\sqrt3$. Par ailleurs $2x>0\iff x>0$. L'intersection des deux conditions est
$$x>\sqrt3,\qquad\text{soit}\qquad x\in\left]\sqrt3\,;\,+\infty\right[.$$

**Résolution.** Sur cet intervalle, la fonction $\ln$ étant strictement croissante, l'inéquation équivaut à
$$x^2-3\leqslant 2x\iff x^2-2x-3\leqslant 0\iff (x-3)(x+1)\leqslant 0.$$
Le trinôme $(x-3)(x+1)$ est du signe de l'opposé du coefficient de $x^2$ (ici positif) entre ses racines $-1$ et $3$ : il est donc négatif ou nul pour $x\in[-1\,;\,3]$.

**Intersection avec le domaine.** Les solutions sont les réels tels que $x>\sqrt3$ et $-1\leqslant x\leqslant 3$. Comme $\sqrt3\approx 1{,}732>1>-1$, on obtient
$$S=\left]\sqrt3\,;\,3\right].$$
La borne $\sqrt3$ est exclue (argument $x^2-3$ nul, donc $\ln 0$ n'existe pas) et la borne $3$ est incluse : en $x=3$, $\ln(9-3)=\ln 6=\ln(2\times 3)$.
**Réponse :** $\left]\sqrt3\,;\,3\right]$ (proposition 1).`,
          skills: ["Inéquation logarithmique", "Domaine de définition", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x>0$, simplifier l'expression
$$\ln(\sqrt x)+\ln(x^2).$$
Quelle est l'expression obtenue ?`,
          options: [
            r`$\dfrac52\ln x$`,
            r`$2\ln x$`,
            r`$\dfrac32\ln x$`,
            r`$3\ln x$`,
            r`$5\ln x$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Soit $x>0$. On a $\sqrt x=x^{1/2}$ et $x^2>0$, donc, par la propriété $\ln(a^n)=n\ln a$ valable pour $a>0$ et $n$ entier relatif (et en particulier $n=\dfrac12$) :
$$\ln(\sqrt x)=\ln\left(x^{1/2}\right)=\frac12\ln x,\qquad \ln(x^2)=2\ln x.$$
En additionnant :
$$\ln(\sqrt x)+\ln(x^2)=\frac12\ln x+2\ln x=\frac12\ln x+\frac42\ln x=\frac52\ln x.$$
On peut aussi remarquer que $\ln(\sqrt x)+\ln(x^2)=\ln\left(\sqrt x\cdot x^2\right)=\ln\left(x^{5/2}\right)=\dfrac52\ln x$.
Les autres propositions correspondraient respectivement à des erreurs de simplification : oublier le coefficient $\frac12$, remplacer $\frac12+2$ par $\frac32$, ou oublier le $\frac12$ de $\ln(\sqrt x)$.
**Réponse :** $\dfrac52\ln x$ (proposition 1).`,
          skills: ["Propriétés de ln", "Puissances", "Simplification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant les croissances comparées, déterminer
$$\lim_{x\to 0^+}x\ln x.$$
Donner la valeur de cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $t=-\ln x$. Lorsque $x$ tend vers $0$ par valeurs supérieures, $\ln x$ tend vers $-\infty$, donc $t$ tend vers $+\infty$, et $x=\mathrm{e}^{-t}$. On peut donc écrire
$$x\ln x=\mathrm{e}^{-t}\times(-t)=-\frac{t}{\mathrm{e}^t}.$$
Or, par les croissances comparées de l'exponentielle, $\displaystyle\lim_{t\to+\infty}\frac{\mathrm{e}^t}{t}=+\infty$, donc son inverse $\dfrac{t}{\mathrm{e}^t}$ tend vers $0$. Par conséquent,
$$\lim_{x\to 0^+}x\ln x=\lim_{t\to+\infty}\left(-\frac{t}{\mathrm{e}^t}\right)=0.$$
Ce résultat est le résultat de cours $\displaystyle\lim_{x\to 0^+}x\ln x=0$, qui traduit que $x$ l'emporte sur $\ln x$ aux voisinages de $0$.
**Réponse :** la limite vaut $0$.`,
          skills: ["Croissances comparées", "Limite en 0", "Changement de variable"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude de la fonction x² − 2 ln x et inégalité",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=x^2-2\ln x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier les variations et la convexité de $f$, puis d'en déduire une inégalité vérifiée par la fonction $\ln$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-2/x", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto x^2$ est dérivable sur $\mathbb{R}$, donc sur $]0\,;\,+\infty[$, et la fonction $x\mapsto\ln x$ est dérivable sur $]0\,;\,+\infty[$ de dérivée $\dfrac1x$. Par combinaison linéaire, $f$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$f'(x)=2x-2\times\frac1x=2x-\frac2x.$$
On peut aussi réduire au même dénominateur :
$$f'(x)=\frac{2x^2-2}{x}=\frac{2(x^2-1)}{x}=\frac{2(x-1)(x+1)}{x}.$$
**Réponse :** $f'(x)=2x-\dfrac2x$.`,
          skills: ["Dérivée de ln", "Développement", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est deux fois dérivable sur $]0\,;\,+\infty[$ et que
$$f''(x)=2+\frac{2}{x^2}.$$
Donner l'expression de $f''(x)$ en fonction de $x$, puis en déduire que $f$ est strictement convexe sur $]0\,;\,+\infty[$.`,
          answer: { type: "expression", expected: "2+2/x^2", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f'(x)=2x-\dfrac2x=2x-2x^{-1}$ est dérivable sur $]0\,;\,+\infty[$ : en dérivant terme à terme,
$$f''(x)=2-2\times(-1)x^{-2}=2+\frac{2}{x^2}.$$
Pour tout réel $x>0$, on a $\dfrac{2}{x^2}>0$, donc
$$f''(x)=2+\frac{2}{x^2}>2>0.$$
La dérivée seconde de $f$ est strictement positive sur $]0\,;\,+\infty[$ : la fonction $f$ est donc strictement convexe sur $]0\,;\,+\infty[$.
**Réponse :** $f''(x)=2+\dfrac{2}{x^2}$.`,
          skills: ["Dérivée seconde", "Convexité", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$, dresser le tableau de variations de $f$ (on précisera les limites de $f$ en $0$ et en $+\infty$) et montrer que $f$ admet un minimum sur $]0\,;\,+\infty[$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Pour $x>0$, le dénominateur $x$ est strictement positif et $x+1>0$, donc le signe de $f'(x)=\dfrac{2(x-1)(x+1)}{x}$ est celui de $x-1$. Ainsi :
- si $0<x<1$, alors $f'(x)<0$ et $f$ est strictement décroissante sur $]0\,;\,1]$ ;
- si $x>1$, alors $f'(x)>0$ et $f$ est strictement croissante sur $[1\,;\,+\infty[$ ;
- $f'(1)=0$.

**Limites.** En $0^+$ : $\displaystyle\lim_{x\to 0^+}x^2=0$ et $\displaystyle\lim_{x\to 0^+}\ln x=-\infty$, donc $\displaystyle\lim_{x\to 0^+}(-2\ln x)=+\infty$ et, par somme, $\displaystyle\lim_{x\to 0^+}f(x)=+\infty$. En $+\infty$ : on écrit $f(x)=x^2\left(1-\dfrac{2\ln x}{x^2}\right)$. Or, par croissances comparées, $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$, donc $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^2}=\lim_{x\to+\infty}\frac1x\cdot\frac{\ln x}{x}=0$. Par suite $1-\dfrac{2\ln x}{x^2}\to 1$ et, comme $x^2\to+\infty$, on obtient $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.

Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & 0 & & 1 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & 1 & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $]0\,;\,+\infty[$, atteint en $x=1$, et
$$f(1)=1^2-2\ln 1=1-0=1.$$
**Réponse :** le minimum vaut $1$.`,
          skills: ["Signe de la dérivée", "Variations", "Limites", "Minimum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Pour tout réel $x>0$, $\ln x\leqslant\dfrac{x^2-1}{2}$.`,
            r`La courbe $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $1$.`,
            r`Pour tout réel $x>0$, $x^2-2\ln x\geqslant 1$.`,
            r`$\displaystyle\lim_{x\to 0^+}f(x)=1$.`,
            r`La tangente à $\mathcal{C}_f$ au point d'abscisse $1$ est horizontale.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2.25,
          solution: r`D'après la question 3, pour tout réel $x>0$, $f(x)\geqslant f(1)=1$, c'est-à-dire
$$x^2-2\ln x\geqslant 1.$$
La proposition 3 est vraie. En réécrivant cette inégalité sous la forme $2\ln x\leqslant x^2-1$ et en divisant par $2>0$, on obtient
$$\ln x\leqslant\frac{x^2-1}{2}\qquad\text{pour tout }x>0,$$
ce qui démontre la proposition 1.

La fonction $f$ est strictement convexe sur $]0\,;\,+\infty[$ et $f'(1)=0$ : la tangente à $\mathcal{C}_f$ au point d'abscisse $1$ a pour coefficient directeur $0$, elle est donc horizontale (d'équation $y=1$). La proposition 5 est vraie. Cette tangente est située sous la courbe, ce qui redonne $f(x)\geqslant 1$.

La proposition 2 est fausse : $f''(x)=2+\dfrac{2}{x^2}>0$ pour tout $x>0$, la dérivée seconde ne s'annule jamais et la convexité ne change pas ; il n'y a donc pas de point d'inflexion.

La proposition 4 est fausse : on a établi à la question 3 que $\displaystyle\lim_{x\to 0^+}f(x)=+\infty$ (car $-2\ln x\to+\infty$), et non $1$.

**Bilan :** les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Inégalité", "Convexité", "Tangente", "Point d'inflexion"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude de ln(1 + e^x), convexité et minimum",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=\ln\left(1+\mathrm{e}^x\right).$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier les variations et la convexité de $f$, puis d'en déduire le minimum d'une fonction associée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et montrer que, pour tout réel $x$,
$$f'(x)=\frac{\mathrm{e}^x}{1+\mathrm{e}^x}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "exp(x)/(1+exp(x))", variable: "x" },
          points: 2,
          solution: r`La fonction $u:x\mapsto 1+\mathrm{e}^x$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$, $u(x)>1>0$ : la fonction $u$ est donc à valeurs dans $]0\,;\,+\infty[$, intervalle sur lequel la fonction $\ln$ est dérivable. Par composition, $f=\ln\circ u$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{\mathrm{e}^x}{1+\mathrm{e}^x}.$$
On vérifie que pour tout réel $x$, $\mathrm{e}^x>0$ et $1+\mathrm{e}^x>0$, donc $f'(x)>0$ : la fonction $f$ est strictement croissante sur $\mathbb{R}$.
**Réponse :** $f'(x)=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^x}$.`,
          skills: ["Dérivée de ln(u)", "Fonction composée", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout réel $x$,
$$f''(x)=\frac{\mathrm{e}^x}{\left(1+\mathrm{e}^x\right)^2}.$$
Donner l'expression de $f''(x)$ en fonction de $x$, puis en déduire que $f$ est strictement convexe sur $\mathbb{R}$.`,
          answer: {
            type: "expression",
            expected: "exp(x)/(1+exp(x))^2",
            variable: "x",
          },
          points: 2.25,
          solution: r`La fonction $f'$ est le quotient de $x\mapsto\mathrm{e}^x$ et de $x\mapsto 1+\mathrm{e}^x$, toutes deux dérivables sur $\mathbb{R}$, le dénominateur ne s'annulant jamais. Pour tout réel $x$, la règle du quotient donne
$$f''(x)=\frac{\mathrm{e}^x\left(1+\mathrm{e}^x\right)-\mathrm{e}^x\times\mathrm{e}^x}{\left(1+\mathrm{e}^x\right)^2}=\frac{\mathrm{e}^x+\mathrm{e}^{2x}-\mathrm{e}^{2x}}{\left(1+\mathrm{e}^x\right)^2}=\frac{\mathrm{e}^x}{\left(1+\mathrm{e}^x\right)^2}.$$
Pour tout réel $x$, $\mathrm{e}^x>0$ et $\left(1+\mathrm{e}^x\right)^2>0$, donc $f''(x)>0$. La dérivée seconde de $f$ étant strictement positive sur $\mathbb{R}$, la fonction $f$ est strictement convexe sur $\mathbb{R}$.
**Réponse :** $f''(x)=\dfrac{\mathrm{e}^x}{\left(1+\mathrm{e}^x\right)^2}$.`,
          skills: ["Dérivée seconde", "Convexité", "Dérivée d'un quotient"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer $\displaystyle\lim_{x\to-\infty}f(x)$ et $\displaystyle\lim_{x\to+\infty}f(x)$. Montrer que la droite d'équation $y=x$ est asymptote à $\mathcal{C}_f$ en $+\infty$. Enfin, en utilisant la convexité de $f$, montrer que la fonction $\varphi$ définie sur $\mathbb{R}$ par
$$\varphi(x)=f(x)-\frac x2$$
admet un minimum sur $\mathbb{R}$, atteint en $x=0$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: Math.log(2) },
          points: 2.75,
          solution: r`**Limites.** Quand $x\to-\infty$, $\mathrm{e}^x\to 0$, donc $1+\mathrm{e}^x\to 1$ et, par continuité de $\ln$ en $1$,
$$\lim_{x\to-\infty}f(x)=\ln 1=0.$$
Quand $x\to+\infty$, $\mathrm{e}^x\to+\infty$, donc $1+\mathrm{e}^x\to+\infty$ et
$$\lim_{x\to+\infty}f(x)=+\infty.$$

**Asymptote.** Pour tout réel $x$,
$$f(x)-x=\ln\left(1+\mathrm{e}^x\right)-\ln\left(\mathrm{e}^x\right)=\ln\left(\frac{1+\mathrm{e}^x}{\mathrm{e}^x}\right)=\ln\left(1+\mathrm{e}^{-x}\right).$$
Quand $x\to+\infty$, $\mathrm{e}^{-x}\to 0$, donc $1+\mathrm{e}^{-x}\to 1$ et $\ln\left(1+\mathrm{e}^{-x}\right)\to\ln 1=0$. Ainsi,
$$\lim_{x\to+\infty}\bigl(f(x)-x\bigr)=0,$$
ce qui prouve que la droite d'équation $y=x$ est asymptote à $\mathcal{C}_f$ en $+\infty$.

**Minimum de $\varphi$.** La fonction $f$ est convexe sur $\mathbb{R}$. La tangente à $\mathcal{C}_f$ au point d'abscisse $0$ a pour équation
$$y=f'(0)(x-0)+f(0).$$
Or $f(0)=\ln(1+\mathrm{e}^0)=\ln 2$ et $f'(0)=\dfrac{\mathrm{e}^0}{1+\mathrm{e}^0}=\dfrac12$. Cette tangente est donc $y=\dfrac x2+\ln 2$. Une fonction convexe étant située au-dessus de chacune de ses tangentes, on a, pour tout réel $x$,
$$f(x)\geqslant\frac x2+\ln 2,\qquad\text{soit}\qquad \varphi(x)=f(x)-\frac x2\geqslant\ln 2.$$
Comme $\varphi(0)=f(0)-\dfrac02=\ln 2$, la fonction $\varphi$ admet un minimum global sur $\mathbb{R}$, atteint en $x=0$, et ce minimum vaut $\ln 2\approx 0{,}693$.

*Contrôle direct.* $\varphi'(x)=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^x}-\dfrac12=\dfrac{2\mathrm{e}^x-(1+\mathrm{e}^x)}{2(1+\mathrm{e}^x)}=\dfrac{\mathrm{e}^x-1}{2(1+\mathrm{e}^x)}$, du signe de $\mathrm{e}^x-1$, donc du signe de $x$ : $\varphi$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$, d'où le minimum en $0$.
**Réponse :** le minimum de $\varphi$ vaut $\ln 2$.`,
          skills: ["Limites de ln", "Asymptote", "Convexité", "Inégalité de tangente", "Minimum"],
        },
      ],
    },
  ],
};

export default exam;
