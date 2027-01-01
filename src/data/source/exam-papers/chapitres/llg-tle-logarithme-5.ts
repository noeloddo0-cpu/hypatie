import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle n°5.
 * Quatre exercices : équations et inéquations (4,75 pts) ;
 * étude de (ln x)/x, convexité et inégalité ln x ≤ x/e (6 pts) ;
 * primitive de x²e^x et convexité (4,5 pts) ;
 * défi final : comparaison de x^e et e^x, de e^π et π^e (4,75 pts). Quatorze questions.
 */
const exam: Exam = {
  id: "llg-tle-logarithme-5",
  levelId: "terminale",
  chapterId: "tle-logarithme",
  title:
    "Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : équations et inéquations logarithmiques et exponentielles, étude de ln x sur x avec point d'inflexion, primitive de x²e^x, défi final comparant x^e et e^x puis e^π et π^e. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logarithme népérien",
    "Convexité",
    "Primitive",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équations, inéquation et propriétés de ln et exp",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien et $\exp$ la fonction exponentielle, bijections réciproques l'une de l'autre. On rappelle que $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, que $\ln(\mathrm{e}^a)=a$ pour tout réel $a$ et que $\mathrm{e}^{\ln x}=x$ pour tout $x>0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\mathrm{e}^{2x}-3\mathrm{e}^{x}+2=0.$$
Quelle est la plus grande solution ? Donner sa valeur arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.693, tolerance: 0.0005 },
          points: 1.25,
          solution: r`Posons $X=\mathrm{e}^x$. Comme la fonction exponentielle est strictement positive sur $\mathbb{R}$, on a $X>0$, et $\mathrm{e}^{2x}=X^2$. L'équation devient
$$X^2-3X+2=0.$$
Or $X^2-3X+2=(X-1)(X-2)$ (on vérifie : $1+2=3$ et $1\times2=2$). Les solutions de cette équation du second degré sont donc $X=1$ et $X=2$, toutes deux strictement positives et donc acceptables.

On revient à $x$ : $\mathrm{e}^x=1\iff x=0$, et $\mathrm{e}^x=2\iff x=\ln 2$. L'équation admet donc exactement deux solutions : $0$ et $\ln 2$. Comme $\ln 2\approx 0{,}693>0$, la plus grande solution est $\ln 2$. Son arrondi à $10^{-3}$ près est $0{,}693$ (la quatrième décimale est $1$).
**Réponse :** $x=\ln 2\approx 0{,}693$.`,
          skills: ["Équation exponentielle", "Changement de variable", "Second degré", "Arrondi"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$\ln\left((x-1)^2\right)\leqslant 0.$$
Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left[0\,;\,1\right[\,\cup\,\left]1\,;\,2\right]$`,
            r`$\left[0\,;\,2\right]$`,
            r`$\left[0\,;\,1\right[\,\cup\,\left]1\,;\,2\right[$`,
            r`$\left]0\,;\,1\right[\,\cup\,\left]1\,;\,2\right[$`,
            r`$\mathbb{R}\setminus\{1\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`**Domaine de définition.** L'inéquation a un sens si et seulement si $(x-1)^2>0$, c'est-à-dire $x\neq 1$. Le domaine est donc $\mathbb{R}\setminus\{1\}$.

**Résolution.** Pour $x\neq 1$, la fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$ et $\ln 1=0$ :
$$\ln\left((x-1)^2\right)\leqslant 0\iff (x-1)^2\leqslant 1.$$
Or $(x-1)^2\leqslant 1\iff |x-1|\leqslant 1\iff -1\leqslant x-1\leqslant 1\iff 0\leqslant x\leqslant 2$. En tenant compte de la condition $x\neq 1$, l'ensemble des solutions est
$$S=[0\,;\,2]\setminus\{1\}=\left[0\,;\,1\right[\,\cup\,\left]1\,;\,2\right].$$
Les bornes $0$ et $2$ sont incluses car $(0-1)^2=1$ et $(2-1)^2=1$, donc $\ln 1=0\leqslant 0$. La valeur $1$ est exclue car elle annule l'argument du logarithme.
**Réponse :** $\left[0\,;\,1\right[\,\cup\,\left]1\,;\,2\right]$ (proposition 1).`,
          skills: ["Inéquation logarithmique", "Domaine de définition", "Valeur absolue"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln(x+1)-\ln(x-1)=1.$$
Donner la solution arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 2.16, tolerance: 0.005 },
          points: 1.25,
          solution: r`**Domaine de définition.** L'équation a un sens si et seulement si $x+1>0$ et $x-1>0$, c'est-à-dire $x>1$. Le domaine est donc $]1\,;\,+\infty[$.

**Résolution.** Pour $x>1$, on peut regrouper les logarithmes :
$$\ln(x+1)-\ln(x-1)=\ln\left(\frac{x+1}{x-1}\right).$$
L'équation $\ln\left(\dfrac{x+1}{x-1}\right)=1$ équivaut à
$$\frac{x+1}{x-1}=\mathrm{e}^1=\mathrm{e},$$
car $\ln a=1\iff a=\mathrm{e}$ pour $a>0$. Comme $x-1>0$, on multiplie par $x-1$ :
$$x+1=\mathrm{e}(x-1)=\mathrm{e}x-\mathrm{e},$$
d'où, en regroupant les termes en $x$ :
$$\mathrm{e}x-x=\mathrm{e}+1,\qquad\text{soit}\qquad x(\mathrm{e}-1)=\mathrm{e}+1.$$
Comme $\mathrm{e}-1\neq 0$, on obtient
$$x=\frac{\mathrm{e}+1}{\mathrm{e}-1}.$$
Cette valeur est bien strictement supérieure à $1$ (le numérateur est supérieur au dénominateur, tous deux positifs), donc elle appartient au domaine.

**Valeur approchée.** Avec $\mathrm{e}\approx 2{,}71828$ :
$$x\approx\frac{3{,}71828}{1{,}71828}\approx 2{,}16395.$$
L'arrondi à $10^{-2}$ près est donc $2{,}16$ (la troisième décimale est $3$).
**Réponse :** $x=\dfrac{\mathrm{e}+1}{\mathrm{e}-1}\approx 2{,}16$.`,
          skills: ["Équation logarithmique", "Domaine de définition", "Bijection réciproque", "Arrondi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes sur les fonctions $\ln$ et $\exp$, quelles sont les vraies ?`,
          options: [
            r`Pour tout réel $x$, $\ln\left(\mathrm{e}^{2x}\right)=2x$.`,
            r`Pour tout réel $x>0$, $\mathrm{e}^{\ln x}=x$.`,
            r`Pour tout réel $x$, $\ln\left(x^2\right)=2\ln x$.`,
            r`Pour tous réels $x>0$ et $y>0$, $\ln(x+y)=\ln x+\ln y$.`,
            r`Pour tout réel $x>0$, $\ln(\sqrt x)=\dfrac12\ln x$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1,
          solution: r`**Proposition 1.** Pour tout réel $x$, $2x$ est un réel, donc $\ln(\mathrm{e}^{2x})=2x$ : c'est la relation $\ln(\mathrm{e}^a)=a$ avec $a=2x$. Vraie.

**Proposition 2.** Pour tout réel $x>0$, $\mathrm{e}^{\ln x}=x$ : c'est la relation $\exp(\ln x)=x$ valable sur $]0\,;\,+\infty[$. Vraie.

**Proposition 3.** La fonction $\ln$ n'est définie que sur $]0\,;\,+\infty[$ : l'écriture $\ln(x^2)$ n'a de sens que si $x\neq 0$, et $\ln x$ n'a de sens que si $x>0$. Pour $x<0$, $\ln(x^2)=2\ln|x|$ et non $2\ln x$ qui n'existe pas. La proposition est fausse (par exemple $x=-1$ : $\ln 1=0$ n'est pas égal à $2\ln(-1)$). Fausse.

**Proposition 4.** La propriété de cours est $\ln(xy)=\ln x+\ln y$ pour $x>0$ et $y>0$ ; il n'y a pas de formule analogue pour une somme. Par exemple, pour $x=y=1$ : $\ln(1+1)=\ln 2\approx 0{,}693$ alors que $\ln 1+\ln 1=0$. Fausse.

**Proposition 5.** Pour $x>0$, $\sqrt x=x^{1/2}>0$, donc $\ln(\sqrt x)=\ln\left(x^{1/2}\right)=\dfrac12\ln x$. Vraie.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Propriétés de ln", "Fonction exponentielle", "Domaine de définition", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude de la fonction ln x / x, convexité et inégalité",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=\frac{\ln x}{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle les limites $\displaystyle\lim_{x\to 0^+}\ln x=-\infty$ et $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$. L'objectif est d'étudier $f$, sa convexité, puis d'établir une inégalité utile pour l'exercice 4.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $]0\,;\,+\infty[$ et montrer que, pour tout $x>0$,
$$f'(x)=\frac{1-\ln x}{x^2}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(1-ln(x))/x^2", variable: "x" },
          points: 1.5,
          solution: r`Les fonctions $x\mapsto\ln x$ et $x\mapsto x$ sont dérivables sur $]0\,;\,+\infty[$, et $x$ ne s'y annule pas. Par quotient, $f$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$ :
$$f'(x)=\frac{\frac1x\times x-\ln x\times 1}{x^2}=\frac{1-\ln x}{x^2}.$$
On vérifie que le numérateur s'annule lorsque $\ln x=1$, c'est-à-dire $x=\mathrm{e}$.
**Réponse :** $f'(x)=\dfrac{1-\ln x}{x^2}$.`,
          skills: ["Dérivée d'un quotient", "Logarithme", "Dérivée de ln"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$, déterminer les limites de $f$ en $0$ et en $+\infty$, dresser le tableau de variations de $f$ et montrer que $f$ admet un maximum sur $]0\,;\,+\infty[$. Donner la valeur de ce maximum, arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 0.368, tolerance: 0.0005 },
          points: 1.25,
          solution: r`Pour $x>0$, le dénominateur $x^2$ est strictement positif : le signe de $f'(x)$ est celui de $1-\ln x$. Or
$$1-\ln x>0\iff\ln x<1\iff 0<x<\mathrm{e},$$
car la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$. De même, $f'(x)<0$ pour $x>\mathrm{e}$, et $f'(\mathrm{e})=0$. Ainsi $f$ est strictement croissante sur $]0\,;\,\mathrm{e}]$ et strictement décroissante sur $[\mathrm{e}\,;\,+\infty[$.

**Limites.** En $0^+$ : $\ln x\to-\infty$ et $\dfrac1x\to+\infty$. Par produit d'une quantité négative de valeur absolue infinie et d'une quantité positive infinie, $\displaystyle\lim_{x\to 0^+}f(x)=-\infty$. En $+\infty$, c'est le résultat de cours $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$.

Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & 0 & & \mathrm{e} & & +\infty \\ \hline
f'(x) & & + & 0 & - & \\ \hline
f(x) & -\infty & \nearrow & \frac1{\mathrm{e}} & \searrow & 0
\end{array}$$
La fonction $f$ admet donc un maximum sur $]0\,;\,+\infty[$, atteint en $x=\mathrm{e}$, et ce maximum vaut
$$f(\mathrm{e})=\frac{\ln\mathrm{e}}{\mathrm{e}}=\frac1{\mathrm{e}}\approx 0{,}367879.$$
Arrondi à $10^{-3}$ près, ce maximum vaut $0{,}368$ (la quatrième décimale est $8$).
**Réponse :** le maximum vaut $\dfrac1{\mathrm{e}}\approx 0{,}368$.`,
          skills: ["Signe de la dérivée", "Variations", "Limites", "Maximum", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $f$ est deux fois dérivable sur $]0\,;\,+\infty[$ et que, pour tout $x>0$,
$$f''(x)=\frac{2\ln x-3}{x^3}.$$
Donner l'expression de $f''(x)$ en fonction de $x$, puis préciser la convexité de $f$ et l'abscisse de son point d'inflexion.`,
          answer: { type: "expression", expected: "(2*ln(x)-3)/x^3", variable: "x" },
          points: 1.25,
          solution: r`Écrivons $f'(x)=(1-\ln x)x^{-2}$. Ce produit est dérivable sur $]0\,;\,+\infty[$, et pour tout $x>0$ :
$$f''(x)=\left(-\frac1x\right)x^{-2}+(1-\ln x)\left(-2x^{-3}\right)=-\frac{1}{x^3}-\frac{2(1-\ln x)}{x^3}.$$
Ainsi
$$f''(x)=\frac{-1-2+2\ln x}{x^3}=\frac{2\ln x-3}{x^3}.$$
Pour $x>0$, $x^3>0$ : le signe de $f''(x)$ est celui de $2\ln x-3$. Or
$$2\ln x-3=0\iff \ln x=\frac32\iff x=\mathrm{e}^{3/2}.$$
Comme $\ln$ est strictement croissante : $f''(x)<0$ pour $0<x<\mathrm{e}^{3/2}$ et $f''(x)>0$ pour $x>\mathrm{e}^{3/2}$. La fonction $f$ est donc strictement concave sur $\left]0\,;\,\mathrm{e}^{3/2}\right]$ et strictement convexe sur $\left[\mathrm{e}^{3/2}\,;\,+\infty\right[$.

La dérivée seconde s'annule en changeant de signe en $x=\mathrm{e}^{3/2}$ : la courbe $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $\mathrm{e}^{3/2}$ (son ordonnée est $f(\mathrm{e}^{3/2})=\dfrac{3}{2\mathrm{e}^{3/2}}$).
**Réponse :** $f''(x)=\dfrac{2\ln x-3}{x^3}$ ; point d'inflexion d'abscisse $\mathrm{e}^{3/2}$.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Équation avec ln"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant la fonction $f$ et l'inégalité $\ln x\leqslant\dfrac{x}{\mathrm{e}}$, quelles sont les vraies ?`,
          options: [
            r`La fonction $f$ est concave sur $]0\,;\,+\infty[$.`,
            r`Pour tout réel $x>0$, $f(x)\leqslant\dfrac1{\mathrm{e}}$.`,
            r`Pour tout réel $x>0$, $\ln x\leqslant\dfrac{x}{\mathrm{e}}$.`,
            r`La courbe $\mathcal{C}_f$ admet un point d'inflexion d'abscisse $\mathrm{e}^{3/2}$.`,
            r`$\displaystyle\lim_{x\to 0^+}f(x)=1$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`**Proposition 1.** D'après la question 3, $f$ est concave sur $\left]0\,;\,\mathrm{e}^{3/2}\right]$ puis convexe sur $\left[\mathrm{e}^{3/2}\,;\,+\infty\right[$ : elle n'est pas concave sur tout $]0\,;\,+\infty[$ (par exemple $f''(4)=\dfrac{2\ln4-3}{64}>0$). Fausse.

**Proposition 2.** La question 2 a montré que le maximum de $f$ sur $]0\,;\,+\infty[$ est $\dfrac1{\mathrm{e}}$, atteint en $x=\mathrm{e}$. Donc $f(x)\leqslant\dfrac1{\mathrm{e}}$ pour tout $x>0$. Vraie.

**Proposition 3.** Pour tout $x>0$, $f(x)=\dfrac{\ln x}{x}\leqslant\dfrac1{\mathrm{e}}$. En multipliant par $x>0$, qui conserve le sens de l'inégalité :
$$\ln x\leqslant\frac{x}{\mathrm{e}}\qquad\text{pour tout }x>0.$$
Vraie (avec égalité si et seulement si $x=\mathrm{e}$).

**Proposition 4.** La question 3 a établi que $f''$ s'annule en changeant de signe en $x=\mathrm{e}^{3/2}$ : $\mathcal{C}_f$ admet bien un point d'inflexion d'abscisse $\mathrm{e}^{3/2}$. Vraie.

**Proposition 5.** En $0^+$, $\ln x\to-\infty$ et $\dfrac1x\to+\infty$, donc $f(x)=\dfrac{\ln x}{x}\to-\infty$, et non $1$ (question 2). Fausse.

**Bilan :** les propositions vraies sont les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Inégalité", "Convexité", "Point d'inflexion", "Limites", "Maximum"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Une primitive de x²e^x et l'étude de sa convexité",
      statement: r`Soit $F$ la fonction définie sur $\mathbb{R}$ par
$$F(x)=\left(x^2-2x+2\right)\mathrm{e}^x.$$
On note $\mathcal{C}_F$ sa courbe représentative dans un repère orthonormé. L'objectif est de calculer les deux premières dérivées de $F$, d'étudier sa convexité, puis d'en déduire une primitive de $x\mapsto x^2\mathrm{e}^x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $F$ est dérivable sur $\mathbb{R}$ et montrer que, pour tout réel $x$,
$$F'(x)=x^2\mathrm{e}^x.$$
Donner l'expression de $F'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2*exp(x)", variable: "x" },
          points: 1.5,
          solution: r`Les fonctions $x\mapsto x^2-2x+2$ (polynôme) et $x\mapsto\mathrm{e}^x$ sont dérivables sur $\mathbb{R}$. Par produit, $F$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$ :
$$F'(x)=(2x-2)\mathrm{e}^x+\left(x^2-2x+2\right)\mathrm{e}^x.$$
En factorisant par $\mathrm{e}^x$ :
$$F'(x)=\left(2x-2+x^2-2x+2\right)\mathrm{e}^x=x^2\mathrm{e}^x.$$
**Réponse :** $F'(x)=x^2\mathrm{e}^x$.`,
          skills: ["Dérivée d'un produit", "Exponentielle", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout réel $x$,
$$F''(x)=x(x+2)\mathrm{e}^x.$$
En déduire la convexité de $F$ sur $\mathbb{R}$. Parmi les propositions suivantes, laquelle est vraie ?`,
          options: [
            r`$F$ est convexe sur $]-\infty\,;\,-2]$ et sur $[0\,;\,+\infty[$.`,
            r`$F$ est convexe sur $[-2\,;\,0]$.`,
            r`$F$ est convexe sur $\mathbb{R}$.`,
            r`$F$ est concave sur $[0\,;\,+\infty[$.`,
            r`$F$ est concave sur $]-\infty\,;\,-2]$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La fonction $F'(x)=x^2\mathrm{e}^x$ est le produit de $x\mapsto x^2$ et de $x\mapsto\mathrm{e}^x$, dérivables sur $\mathbb{R}$. Pour tout réel $x$ :
$$F''(x)=2x\,\mathrm{e}^x+x^2\mathrm{e}^x=x(x+2)\mathrm{e}^x.$$
Pour tout réel $x$, $\mathrm{e}^x>0$ : le signe de $F''(x)$ est donc celui du produit $x(x+2)$. C'est un trinôme de coefficient dominant $1>0$, positif à l'extérieur de ses racines $-2$ et $0$ et négatif entre elles. Ainsi :
- si $x<-2$ ou $x>0$, alors $F''(x)>0$ : $F$ est convexe sur $]-\infty\,;\,-2]$ et sur $[0\,;\,+\infty[$ ;
- si $-2<x<0$, alors $F''(x)<0$ : $F$ est concave sur $[-2\,;\,0]$.

La dérivée seconde s'annule en changeant de signe en $-2$ et en $0$ : $\mathcal{C}_F$ admet deux points d'inflexion, d'abscisses $-2$ et $0$. Seule la première proposition est donc vraie.
**Réponse :** $F''(x)=x(x+2)\mathrm{e}^x$ ; $F$ est convexe sur $]-\infty\,;\,-2]$ et sur $[0\,;\,+\infty[$ (proposition 1).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire l'expression de la primitive $G$ de la fonction $x\mapsto x^2\mathrm{e}^x$ sur $\mathbb{R}$ qui vérifie $G(0)=0$. Donner $G(x)$ en fonction de $x$.`,
          answer: {
            type: "expression",
            expected: "(x^2-2*x+2)*exp(x)-2",
            variable: "x",
          },
          points: 1.5,
          solution: r`D'après la question 1, $F'(x)=x^2\mathrm{e}^x$ pour tout réel $x$ : $F$ est donc une primitive de $x\mapsto x^2\mathrm{e}^x$ sur $\mathbb{R}$. Toutes les primitives de cette fonction sur $\mathbb{R}$ sont donc de la forme
$$G(x)=F(x)+C=\left(x^2-2x+2\right)\mathrm{e}^x+C,$$
où $C$ est une constante réelle. La condition $G(0)=0$ donne
$$0=G(0)=\left(0^2-2\times0+2\right)\mathrm{e}^0+C=2+C,$$
donc $C=-2$. Ainsi
$$G(x)=\left(x^2-2x+2\right)\mathrm{e}^x-2.$$
*Vérification.* En dérivant : $G'(x)=\left(x^2-2x+2\right)'\mathrm{e}^x+\left(x^2-2x+2\right)\mathrm{e}^x-0=x^2\mathrm{e}^x$, et $G(0)=2-2=0$.
**Réponse :** $G(x)=\left(x^2-2x+2\right)\mathrm{e}^x-2$.`,
          skills: ["Primitive", "Exponentielle", "Condition initiale", "Vérification"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : comparaison de x^e et e^x, puis de e^π et π^e",
      statement: r`On rappelle le résultat établi à l'exercice 2 : pour tout réel $x>0$,
$$\ln x\leqslant\frac{x}{\mathrm{e}},$$
avec égalité si et seulement si $x=\mathrm{e}$. Dans cet exercice, on note $x^a=\mathrm{e}^{a\ln x}$ pour $x>0$ et $a$ réel. L'objectif est de comparer $x^{\mathrm{e}}$ et $\mathrm{e}^x$, puis d'en déduire une comparaison célèbre entre $\mathrm{e}^\pi$ et $\pi^{\mathrm{e}}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`**Pour aller plus loin.** En utilisant l'inégalité $\ln x\leqslant\dfrac{x}{\mathrm{e}}$ pour $x>0$ et la stricte croissance de la fonction exponentielle, montrer que
$$x^{\mathrm{e}}\leqslant\mathrm{e}^x\qquad\text{pour tout réel }x>0.$$
Pour quelle valeur de $x>0$ y a-t-il égalité ? Donner cette valeur arrondie à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 2.718, tolerance: 0.0005 },
          points: 1.5,
          solution: r`Soit $x>0$. Par définition, $x^{\mathrm{e}}=\mathrm{e}^{\mathrm{e}\ln x}$ et $\mathrm{e}^x=\mathrm{e}^x$. L'inégalité $\ln x\leqslant\dfrac{x}{\mathrm{e}}$, multipliée par $\mathrm{e}>0$, donne
$$\mathrm{e}\ln x\leqslant x.$$
La fonction exponentielle étant strictement croissante sur $\mathbb{R}$, on en déduit
$$x^{\mathrm{e}}=\mathrm{e}^{\mathrm{e}\ln x}\leqslant\mathrm{e}^x.$$
Ainsi $x^{\mathrm{e}}\leqslant\mathrm{e}^x$ pour tout réel $x>0$.

**Cas d'égalité.** Comme $\exp$ est strictement croissante, il y a égalité si et seulement si $\mathrm{e}\ln x=x$, c'est-à-dire $\ln x=\dfrac{x}{\mathrm{e}}$, c'est-à-dire encore $f(x)=\dfrac1{\mathrm{e}}$ où $f(x)=\dfrac{\ln x}{x}$. D'après l'exercice 2, le maximum de $f$ sur $]0\,;\,+\infty[$ vaut $\dfrac1{\mathrm{e}}$ et n'est atteint qu'en $x=\mathrm{e}$. L'égalité a donc lieu si et seulement si $x=\mathrm{e}$. Avec $\mathrm{e}\approx 2{,}71828$, l'arrondi à $10^{-3}$ près est $2{,}718$.
**Réponse :** égalité pour $x=\mathrm{e}\approx 2{,}718$.`,
          skills: ["Pour aller plus loin", "Inégalité", "Exponentielle", "Maximum", "Arrondi"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les valeurs suivantes de $a$, lesquelles vérifient
$$\mathrm{e}^x\geqslant x^a\qquad\text{pour tout réel }x>0\ ?$$`,
          options: [
            r`$a=2$`,
            r`$a=\dfrac52$`,
            r`$a=\mathrm{e}$`,
            r`$a=3$`,
            r`$a=4$`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`**Cas $a=2$, $a=\dfrac52$, $a=\mathrm{e}$.** Soit $a>0$ tel que $a\leqslant\mathrm{e}$. Montrons que $\mathrm{e}^x\geqslant x^a$ pour tout $x>0$.
- Si $0<x<1$, alors $\ln x<0$ et, comme $a\leqslant\mathrm{e}$, on a $a\ln x\geqslant\mathrm{e}\ln x$ (la multiplication par le nombre négatif $\ln x$ renverse l'inégalité). Donc $x^a=\mathrm{e}^{a\ln x}\geqslant\mathrm{e}^{\mathrm{e}\ln x}=x^{\mathrm{e}}$. Or, pour $0<x<1$, $x^{\mathrm{e}}<1<\mathrm{e}^x$, d'où $\mathrm{e}^x>x^a$.
- Si $x\geqslant 1$, alors $\ln x\geqslant 0$ et $a\leqslant\mathrm{e}$ donne $a\ln x\leqslant\mathrm{e}\ln x$, donc $x^a\leqslant x^{\mathrm{e}}\leqslant\mathrm{e}^x$ d'après la question 1.

Ainsi l'inégalité est vraie pour $a=2$, $a=\dfrac52$ et $a=\mathrm{e}$ (les trois premières propositions).

**Cas $a=3$ et $a=4$.** Pour $x=\mathrm{e}$, l'inégalité demandée devient $\mathrm{e}^{\mathrm{e}}\geqslant\mathrm{e}^a$, c'est-à-dire, par stricte croissance de $\exp$, $\mathrm{e}\geqslant a$. C'est faux pour $a=3$ et pour $a=4$. Les deux dernières propositions sont fausses.

**Bilan :** les valeurs qui conviennent sont $a=2$, $a=\dfrac52$ et $a=\mathrm{e}$ (indices 0, 1 et 2).`,
          skills: ["Inégalité", "Puissances réelles", "Exponentielle", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En appliquant l'inégalité $x^{\mathrm{e}}\leqslant\mathrm{e}^x$ à $x=\pi$, quelle inégalité stricte obtient-on entre $\mathrm{e}^\pi$ et $\pi^{\mathrm{e}}$ ?`,
          options: [
            r`$\mathrm{e}^\pi>\pi^{\mathrm{e}}$`,
            r`$\mathrm{e}^\pi<\pi^{\mathrm{e}}$`,
            r`$\mathrm{e}^\pi=\pi^{\mathrm{e}}$`,
            r`$\mathrm{e}^\pi\leqslant\pi^{\mathrm{e}}$`,
            r`On ne peut pas conclure sans calculatrice.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'inégalité $x^{\mathrm{e}}\leqslant\mathrm{e}^x$ est valable pour tout réel $x>0$. En prenant $x=\pi>0$, on obtient
$$\pi^{\mathrm{e}}\leqslant\mathrm{e}^\pi.$$
De plus, d'après la question 1, l'égalité $x^{\mathrm{e}}=\mathrm{e}^x$ a lieu si et seulement si $x=\mathrm{e}$. Comme $\pi\neq\mathrm{e}$ (on a $\pi\approx 3{,}1416$ et $\mathrm{e}\approx 2{,}7183$), l'inégalité est stricte :
$$\pi^{\mathrm{e}}<\mathrm{e}^\pi.$$
Ainsi $\mathrm{e}^\pi>\pi^{\mathrm{e}}$ : la première proposition est vraie. On peut vérifier que $\pi^{\mathrm{e}}\approx 22{,}46$ et $\mathrm{e}^\pi\approx 23{,}14$.
**Réponse :** $\mathrm{e}^\pi>\pi^{\mathrm{e}}$ (proposition 1).`,
          skills: ["Inégalité", "Application", "Exponentielle", "Puissances réelles"],
        },
      ],
    },
  ],
};

export default exam;
