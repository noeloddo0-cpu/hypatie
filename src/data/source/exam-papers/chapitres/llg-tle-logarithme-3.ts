import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle n°3.
 * Trois exercices : équations, inéquation et croissances comparées (5,75 pts) ;
 * étude de (x+1)e^(−2x), convexité et primitive (6 pts) ;
 * étude de ln x + 1/x et inégalités (8,25 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-tle-logarithme-3",
  levelId: "terminale",
  chapterId: "tle-logarithme",
  title:
    "Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : équations et inéquations logarithmiques avec changement de variable, croissances comparées, étude de (x+1)e^(-2x) et primitive de u'e^u, étude de ln x + 1/x et inégalités. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations logarithmiques",
    "Exponentielle",
    "Convexité",
    "Croissances comparées",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équations, inéquation et croissances comparées",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien. On rappelle que $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, que $\ln(\mathrm{e}^a)=a$ pour tout réel $a$ et $\mathrm{e}^{\ln x}=x$ pour tout $x>0$. On rappelle également les croissances comparées : pour tout entier $k\geqslant 1$, $\displaystyle\lim_{x\to+\infty}\frac{(\ln x)^k}{x}=0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$(\ln x)^2-2\ln x-3=0.$$
Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left\{\mathrm{e}^{-1}\,;\,\mathrm{e}^{3}\right\}$`,
            r`$\left\{\mathrm{e}\,;\,\mathrm{e}^{-3}\right\}$`,
            r`$\{-1\,;\,3\}$`,
            r`$\left\{\mathrm{e}^{-1}\,;\,\mathrm{e}^{2}\right\}$`,
            r`$\{1\,;\,3\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'équation n'a de sens que pour $x>0$. Posons $X=\ln x$, où $X$ décrit $\mathbb{R}$ lorsque $x$ décrit $]0\,;\,+\infty[$. L'équation devient
$$X^2-2X-3=0.$$
Son discriminant vaut $\Delta=(-2)^2-4\times 1\times(-3)=4+12=16$, donc elle admet deux solutions réelles :
$$X_1=\frac{2-4}{2}=-1,\qquad X_2=\frac{2+4}{2}=3.$$
On revient à $x$ en utilisant la bijection réciproque $\exp$ :
$$\ln x=-1\iff x=\mathrm{e}^{-1},\qquad \ln x=3\iff x=\mathrm{e}^{3}.$$
Les deux valeurs $\mathrm{e}^{-1}>0$ et $\mathrm{e}^{3}>0$ appartiennent bien au domaine de définition. L'ensemble des solutions est donc
$$S=\left\{\mathrm{e}^{-1}\,;\,\mathrm{e}^{3}\right\}.$$
Les propositions 2 et 4 correspondent à des erreurs de signe sur les racines, la proposition 3 oublie de revenir à $x$ (les solutions de l'équation en $X$ ne sont pas celles de l'équation en $x$), la proposition 5 est fausse car $x=1$ donne $0-0-3=-3\neq 0$.
**Réponse :** $\left\{\mathrm{e}^{-1}\,;\,\mathrm{e}^{3}\right\}$ (proposition 1).`,
          skills: ["Équation logarithmique", "Changement de variable", "Second degré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$\ln(2x-1)\leqslant\ln(x+3).$$
Quel est le plus grand entier solution de cette inéquation ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`**Domaine de définition.** L'inéquation a un sens si et seulement si
$$2x-1>0\quad\text{et}\quad x+3>0,$$
c'est-à-dire $x>\dfrac12$ et $x>-3$. Le domaine est donc $\left]\dfrac12\,;\,+\infty\right[$.

**Résolution.** Sur ce domaine, la fonction $\ln$ étant strictement croissante, on peut retirer $\ln$ sans changer le sens de l'inégalité :
$$\ln(2x-1)\leqslant\ln(x+3)\iff 2x-1\leqslant x+3\iff x\leqslant 4.$$
En intersectant avec le domaine $\left]\dfrac12\,;\,+\infty\right[$, l'ensemble des solutions est
$$S=\left]\frac12\,;\,4\right].$$
**Plus grand entier solution.** Les entiers appartenant à cet intervalle sont $1,2,3,4$ (car $0\notin S$ et $4\in S$ puisque l'inégalité est large). Le plus grand entier solution est donc
$$4.$$
On vérifie : pour $x=4$, $\ln(7)\leqslant\ln(7)$ est vraie ; pour $x=5$, $\ln(9)>\ln(8)$ est fausse.
**Réponse :** $4$.`,
          skills: ["Inéquation logarithmique", "Domaine de définition", "Croissance de ln"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln(x+3)+\ln(x-1)=\ln(2x+6).$$
Donner la valeur de l'unique solution.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`**Domaine de définition.** Il faut $x+3>0$, $x-1>0$ et $2x+6>0$, soit $x>-3$, $x>1$ et $x>-3$. Le domaine est donc $]1\,;\,+\infty[$.

**Résolution.** Pour $x>1$, tous les arguments sont strictement positifs et
$$\ln(x+3)+\ln(x-1)=\ln\bigl((x+3)(x-1)\bigr).$$
L'équation devient
$$\ln\bigl((x+3)(x-1)\bigr)=\ln(2x+6).$$
Comme $\ln$ est injective sur $]0\,;\,+\infty[$ (elle est strictement croissante), on identifie les arguments :
$$(x+3)(x-1)=2x+6.$$
Développons : $x^2+2x-3=2x+6$, d'où, en simplifiant par $2x$ des deux côtés,
$$x^2=9\iff x=3\ \text{ou}\ x=-3.$$
**Vérification de l'appartenance au domaine.** La valeur $x=-3$ est rejetée car $-3\notin\,]1\,;\,+\infty[$ (elle annulerait $x+3$). La valeur $x=3$ appartient bien à $]1\,;\,+\infty[$ : on vérifie $\ln 6+\ln 2=\ln 12$ et $\ln(2\times 3+6)=\ln 12$. L'équation admet donc une unique solution :
$$x=3.$$
**Réponse :** $3$.`,
          skills: ["Équation logarithmique", "Domaine de définition", "Injectivité de ln"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer
$$\lim_{x\to+\infty}\frac{(\ln x)^2}{x}.$$
Quelle est la valeur de cette limite ?`,
          options: [
            r`$0$`,
            r`$+\infty$`,
            r`$1$`,
            r`$2$`,
            r`$\dfrac12$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Posons $t=\ln x$. Lorsque $x\to+\infty$, on a $t\to+\infty$ et $x=\mathrm{e}^t$. Ainsi
$$\frac{(\ln x)^2}{x}=\frac{t^2}{\mathrm{e}^t}=\left(\frac{t}{\mathrm{e}^{t/2}}\right)^2.$$
Or, par croissances comparées, $\displaystyle\lim_{t\to+\infty}\frac{\mathrm{e}^{t/2}}{t}=+\infty$ (en posant $s=t/2$, $\dfrac{\mathrm{e}^s}{2s}\to+\infty$). Donc $\dfrac{t}{\mathrm{e}^{t/2}}\to 0$ et, par continuité du carré,
$$\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0^2=0.$$
C'est un cas particulier du résultat de cours $\displaystyle\lim_{x\to+\infty}\frac{(\ln x)^k}{x}=0$ pour $k\geqslant 1$ : les puissances de $x$ l'emportent sur les puissances de $\ln x$ en $+\infty$.
**Réponse :** $0$ (proposition 1).`,
          skills: ["Croissances comparées", "Limite en +∞", "Changement de variable"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — (x + 1)e^(−2x), convexité et primitive",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=(x+1)\mathrm{e}^{-2x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que la fonction $x\mapsto\mathrm{e}^{u(x)}$ est dérivable lorsque $u$ l'est, de dérivée $u'\mathrm{e}^u$. L'objectif est d'étudier $f$, sa convexité, puis une fonction de la forme $u'\mathrm{e}^u$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et montrer que, pour tout réel $x$,
$$f'(x)=-(2x+1)\mathrm{e}^{-2x}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-(2*x+1)*exp(-2*x)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto -2x$ est affine, donc dérivable sur $\mathbb{R}$, et la fonction exponentielle est dérivable sur $\mathbb{R}$ : par composition, $x\mapsto\mathrm{e}^{-2x}$ est dérivable sur $\mathbb{R}$, de dérivée
$$\left(\mathrm{e}^{-2x}\right)'=(-2x)'\,\mathrm{e}^{-2x}=-2\mathrm{e}^{-2x}.$$
La fonction $x\mapsto x+1$ est dérivable sur $\mathbb{R}$ : par produit, $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=1\times\mathrm{e}^{-2x}+(x+1)\times\left(-2\mathrm{e}^{-2x}\right)=\bigl(1-2x-2\bigr)\mathrm{e}^{-2x}=-(2x+1)\mathrm{e}^{-2x}.$$
**Réponse :** $f'(x)=-(2x+1)\mathrm{e}^{-2x}$.`,
          skills: ["Dérivée d'un produit", "Dérivée de exp(u)", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f'$ est dérivable sur $\mathbb{R}$ et que, pour tout réel $x$,
$$f''(x)=4x\,\mathrm{e}^{-2x}.$$
En déduire la convexité de $f$ sur $\mathbb{R}$ et l'abscisse de son point d'inflexion. Sur quel intervalle $f$ est-elle convexe ?`,
          options: [
            r`Sur $[0\,;\,+\infty[$`,
            r`Sur $]-\infty\,;\,0]$`,
            r`Sur $\mathbb{R}$`,
            r`Sur $\left[-\dfrac12\,;\,+\infty\right[$`,
            r`Sur $[-1\,;\,+\infty[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction $f'(x)=-(2x+1)\mathrm{e}^{-2x}$ est le produit de $x\mapsto-(2x+1)$ (affine, dérivable) et de $x\mapsto\mathrm{e}^{-2x}$ (dérivable, de dérivée $-2\mathrm{e}^{-2x}$). Elle est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$ :
$$\left(-(2x+1)\mathrm{e}^{-2x}\right)'=-2\,\mathrm{e}^{-2x}+\bigl(-(2x+1)\bigr)\times\left(-2\mathrm{e}^{-2x}\right)=\bigl(-2+2(2x+1)\bigr)\mathrm{e}^{-2x}.$$
Or $-2+2(2x+1)=-2+4x+2=4x$. Ainsi
$$f''(x)=4x\,\mathrm{e}^{-2x}.$$
Pour tout réel $x$, $\mathrm{e}^{-2x}>0$ : le signe de $f''(x)$ est donc celui de $x$. Ainsi $f''(x)<0$ pour $x<0$ et $f''(x)>0$ pour $x>0$. La fonction $f$ est donc concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$.

La dérivée seconde s'annule en changeant de signe en $x=0$ : $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $0$ (son ordonnée est $f(0)=1$).

La bonne réponse est la première proposition : $f$ est convexe sur $[0\,;\,+\infty[$.
**Réponse :** $f''(x)=4x\,\mathrm{e}^{-2x}$ ; convexe sur $[0\,;\,+\infty[$ (proposition 1).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$, déterminer les limites de $f$ en $-\infty$ et en $+\infty$, dresser le tableau de variations de $f$ et montrer que $f$ admet un maximum sur $\mathbb{R}$. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: Math.E / 2 },
          points: 1.5,
          solution: r`Pour tout réel $x$, $\mathrm{e}^{-2x}>0$ : le signe de $f'(x)=-(2x+1)\mathrm{e}^{-2x}$ est donc l'opposé de celui de $2x+1$. Ainsi :
- si $x<-\dfrac12$, alors $2x+1<0$ et $f'(x)>0$ : $f$ est strictement croissante ;
- si $x>-\dfrac12$, alors $2x+1>0$ et $f'(x)<0$ : $f$ est strictement décroissante ;
- $f'\left(-\dfrac12\right)=0$.

**Limites.** Quand $x\to-\infty$, $x+1\to-\infty$ et $-2x\to+\infty$, donc $\mathrm{e}^{-2x}\to+\infty$ : par produit, $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$. Quand $x\to+\infty$, écrire
$$f(x)=x\,\mathrm{e}^{-2x}+\mathrm{e}^{-2x}.$$
Par croissances comparées, $\displaystyle\lim_{x\to+\infty}x\,\mathrm{e}^{-2x}=0$ (car $x\,\mathrm{e}^{-2x}=\dfrac{1}{2}\times(2x)\mathrm{e}^{-2x}$ et $t\mathrm{e}^{-t}\to 0$ quand $t\to+\infty$), et $\mathrm{e}^{-2x}\to 0$. Donc $\displaystyle\lim_{x\to+\infty}f(x)=0$.

Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & -\infty & & -\frac12 & & +\infty \\ \hline
f'(x) & & + & 0 & - & \\ \hline
f(x) & -\infty & \nearrow & \frac{\mathrm{e}}{2} & \searrow & 0
\end{array}$$
La fonction $f$ admet donc un maximum sur $\mathbb{R}$, atteint en $x=-\dfrac12$, et
$$f\left(-\frac12\right)=\left(-\frac12+1\right)\mathrm{e}^{-2\times(-1/2)}=\frac12\,\mathrm{e}^{1}=\frac{\mathrm{e}}{2}.$$
**Réponse :** le maximum vaut $\dfrac{\mathrm{e}}{2}\approx 1{,}359$.`,
          skills: ["Signe de la dérivée", "Variations", "Limites", "Maximum", "Croissances comparées"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $h$ la fonction définie sur $\mathbb{R}$ par
$$h(x)=(x+1)\mathrm{e}^{x^2+2x}.$$
En remarquant que $h$ est de la forme $\dfrac12\,u'\,\mathrm{e}^u$ pour une fonction $u$ que l'on précisera, donner l'expression d'une primitive $H$ de $h$ sur $\mathbb{R}$ en fonction de $x$.`,
          answer: { type: "expression", expected: "exp(x^2+2*x)/2", variable: "x" },
          points: 1.5,
          solution: r`Posons $u(x)=x^2+2x$, fonction polynôme dérivable sur $\mathbb{R}$. Sa dérivée est
$$u'(x)=2x+2=2(x+1).$$
Ainsi
$$h(x)=(x+1)\mathrm{e}^{u(x)}=\frac12\times 2(x+1)\,\mathrm{e}^{u(x)}=\frac12\,u'(x)\,\mathrm{e}^{u(x)}.$$
Or, pour toute fonction $u$ dérivable sur un intervalle, la fonction $x\mapsto\mathrm{e}^{u(x)}$ a pour dérivée $u'(x)\mathrm{e}^{u(x)}$. Par linéarité, la fonction
$$H(x)=\frac12\,\mathrm{e}^{u(x)}=\frac12\,\mathrm{e}^{x^2+2x}$$
est dérivable sur $\mathbb{R}$ et
$$H'(x)=\frac12\times 2(x+1)\,\mathrm{e}^{x^2+2x}=(x+1)\mathrm{e}^{x^2+2x}=h(x).$$
Ainsi $H$ est une primitive de $h$ sur $\mathbb{R}$. On peut vérifier en $x=0$ : $H'(0)=h(0)=1\times\mathrm{e}^0=1$, ce qui coïncide avec $\frac12\times2(0+1)\mathrm{e}^0=1$.

**Réponse :** $H(x)=\dfrac{1}{2}\mathrm{e}^{x^2+2x}$.`,
          skills: ["Primitive", "Forme u'e^u", "Dérivée de exp(u)"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude de ln x + 1/x et inégalités",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=\ln x+\frac1x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$. L'objectif est d'étudier $f$, sa convexité, puis d'en déduire des inégalités.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $]0\,;\,+\infty[$ et montrer que, pour tout $x>0$,
$$f'(x)=\frac{x-1}{x^2}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x-1)/x^2", variable: "x" },
          points: 1.75,
          solution: r`La fonction $x\mapsto\ln x$ est dérivable sur $]0\,;\,+\infty[$ de dérivée $\dfrac1x$, et la fonction $x\mapsto\dfrac1x$ est dérivable sur $]0\,;\,+\infty[$ de dérivée $-\dfrac{1}{x^2}$. Par somme, $f$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$ :
$$f'(x)=\frac1x-\frac{1}{x^2}=\frac{x}{x^2}-\frac{1}{x^2}=\frac{x-1}{x^2}.$$
**Réponse :** $f'(x)=\dfrac{x-1}{x^2}$.`,
          skills: ["Dérivée de ln", "Dérivée de l'inverse", "Réduction au même dénominateur"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est deux fois dérivable sur $]0\,;\,+\infty[$ et que, pour tout $x>0$,
$$f''(x)=\frac{2-x}{x^3}.$$
Donner l'expression de $f''(x)$ en fonction de $x$, puis préciser la convexité de $f$ et le point d'inflexion de $\mathcal{C}_f$.`,
          answer: { type: "expression", expected: "(2-x)/x^3", variable: "x" },
          points: 1.75,
          solution: r`La fonction $f'(x)=\dfrac{x-1}{x^2}=\dfrac1x-\dfrac{1}{x^2}$ est dérivable sur $]0\,;\,+\infty[$ et
$$f''(x)=-\frac{1}{x^2}+\frac{2}{x^3}=\frac{-x+2}{x^3}=\frac{2-x}{x^3}.$$
Pour $x>0$, le dénominateur $x^3$ est strictement positif : le signe de $f''(x)$ est celui de $2-x$. Ainsi :
- si $0<x<2$, alors $f''(x)>0$ et $f$ est strictement convexe sur $]0\,;\,2]$ ;
- si $x>2$, alors $f''(x)<0$ et $f$ est strictement concave sur $[2\,;\,+\infty[$ ;
- $f''(2)=0$.

La dérivée seconde s'annule en changeant de signe en $x=2$ : la courbe $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $2$, dont l'ordonnée est
$$f(2)=\ln 2+\frac12.$$
**Réponse :** $f''(x)=\dfrac{2-x}{x^3}$ ; point d'inflexion $\left(2\,;\,\ln 2+\dfrac12\right)$.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Après avoir déterminé le signe de $f'(x)$ sur $]0\,;\,+\infty[$, calculer les limites de $f$ en $0$ et en $+\infty$. Dresser alors le tableau de variations complet de $f$ et justifier que $f$ possède un minimum sur $]0\,;\,+\infty[$. Quelle est la valeur exacte de ce minimum ?`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2.5,
          solution: r`Pour $x>0$, le dénominateur $x^2$ de $f'(x)=\dfrac{x-1}{x^2}$ est strictement positif : le signe de $f'(x)$ est celui de $x-1$. Ainsi :
- si $0<x<1$, alors $f'(x)<0$ : $f$ est strictement décroissante sur $]0\,;\,1]$ ;
- si $x>1$, alors $f'(x)>0$ : $f$ est strictement croissante sur $[1\,;\,+\infty[$ ;
- $f'(1)=0$.

**Limites.** En $0^+$ : $\ln x\to-\infty$ et $\dfrac1x\to+\infty$, donc par somme $\displaystyle\lim_{x\to 0^+}f(x)=+\infty$. En $+\infty$ : $\ln x\to+\infty$ et $\dfrac1x\to 0$, donc $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ (on peut aussi factoriser $f(x)=\ln x\left(1+\dfrac{1}{x\ln x}\right)$ et utiliser $\lim_{x\to+\infty}x\ln x=+\infty$).

Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & 0 & & 1 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & 1 & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $]0\,;\,+\infty[$, atteint en $x=1$, et
$$f(1)=\ln 1+\frac11=0+1=1.$$
**Réponse :** le minimum vaut $1$.`,
          skills: ["Signe de la dérivée", "Variations", "Limites", "Minimum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Pour tout réel $x>0$, $\ln x\geqslant 1-\dfrac1x$.`,
            r`La courbe $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $2$.`,
            r`Pour tout réel $x>0$, $\ln x\geqslant 1-x$.`,
            r`La tangente à $\mathcal{C}_f$ au point d'abscisse $1$ a pour équation $y=1$.`,
            r`La fonction $f$ est concave sur $]0\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.25,
          solution: r`**Proposition 1.** D'après la question 3, $f(x)\geqslant f(1)=1$ pour tout $x>0$, c'est-à-dire
$$\ln x+\frac1x\geqslant 1\iff \ln x\geqslant 1-\frac1x.$$
La proposition 1 est vraie (avec égalité en $x=1$).

**Proposition 2.** La question 2 a montré que $f''$ s'annule en changeant de signe en $x=2$ : $\mathcal{C}_f$ admet bien un point d'inflexion d'abscisse $2$. Proposition 2 vraie.

**Proposition 3.** Testons $x=\dfrac12$ : $\ln\dfrac12=-\ln 2\approx-0{,}693$ alors que $1-\dfrac12=\dfrac12=0{,}5$. Donc $\ln\dfrac12<\dfrac12$ : la proposition 3 est fausse. (L'inégalité correcte dans ce sens est $\ln x\leqslant x-1$ pour tout $x>0$.)

**Proposition 4.** On a $f(1)=1$ et $f'(1)=\dfrac{1-1}{1^2}=0$ : la tangente en $1$ est horizontale et passe par $(1\,;\,1)$, son équation est $y=1$. Proposition 4 vraie.

**Proposition 5.** La question 2 montre que $f$ est convexe sur $]0\,;\,2]$ et concave seulement sur $[2\,;\,+\infty[$ : $f$ n'est pas concave sur tout $]0\,;\,+\infty[$ (par exemple $f''(1)=1>0$). Proposition 5 fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Inégalités", "Convexité", "Tangente", "Point d'inflexion", "Contre-exemple"],
        },
      ],
    },
  ],
};

export default exam;
