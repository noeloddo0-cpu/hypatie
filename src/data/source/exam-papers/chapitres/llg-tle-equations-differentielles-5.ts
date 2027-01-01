import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations différentielles n°5.
 * Unicité des solutions de y' = ay, solution particulière du second degré
 * et inégalité e^{-x} ≥ 1 - x, convergence monotone de la méthode d'Euler,
 * modèle logistique et symétrie de la courbe en son point d'inflexion.
 */
const exam: Exam = {
  id: "llg-tle-equations-differentielles-5",
  levelId: "terminale",
  chapterId: "tle-equations-differentielles",
  title: "Devoir type LLG / Henry-IV — Équations différentielles (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : unicité et paramètre d'une équation y' = ay, solution particulière du second degré, convergence de la méthode d'Euler, modèle logistique et symétrie de la courbe. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations différentielles",
    "Modèle logistique",
    "Méthode d'Euler",
    "Majoration",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Paramètre, condition initiale et unicité",
      statement: r`Pour tout réel $a$, on considère l'équation différentielle
$$(E_a):\quad y'=ay.$$
On rappelle que les solutions de $(E_a)$ sur $\mathbb{R}$ sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, où $C\in\mathbb{R}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'unique réel $a$ tel que la solution de $(E_a)$ vérifiant $y(0)=2$ prenne la valeur $6$ en $x=1$.`,
          answer: { type: "numeric", value: Math.log(3) },
          points: 1.5,
          solution: r`Les solutions de $(E_a)$ sont les fonctions $y(x)=C\mathrm{e}^{ax}$. La condition $y(0)=2$ donne $C\mathrm{e}^{0}=2$, soit $C=2$. Ainsi $y(x)=2\mathrm{e}^{ax}$.

La condition $y(1)=6$ s'écrit alors
$$2\mathrm{e}^{a}=6\iff \mathrm{e}^{a}=3\iff a=\ln 3,$$
car la fonction $\ln$ est la bijection réciproque de l'exponentielle. L'unique réel convenant est donc
$$a=\ln 3.$$
On peut vérifier que $y(x)=2\mathrm{e}^{x\ln 3}=2\cdot 3^{x}$ vérifie bien $y(0)=2$ et $y(1)=6$.`,
          skills: ["Équation y' = ay", "Condition initiale", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour la valeur $a=\ln 3$ trouvée à la question précédente, la solution vérifiant $y(0)=2$ est $y(x)=2\mathrm{e}^{ax}$. Calculer la valeur exacte de $y(-1)$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`On a $y(x)=2\mathrm{e}^{(\ln 3)x}=2\left(\mathrm{e}^{\ln 3}\right)^{x}=2\cdot 3^{x}$. Donc
$$y(-1)=2\cdot 3^{-1}=2\times\frac13=\frac23.$$
On peut aussi calculer directement :
$$y(-1)=2\mathrm{e}^{-\ln 3}=2\times\frac{1}{\mathrm{e}^{\ln 3}}=2\times\frac13=\frac23.$$
La valeur exacte demandée est
$$y(-1)=\frac23.$$`,
          skills: ["Exponentielle", "Logarithme", "Puissances"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes concernant l'équation $y'=ay$ (où $a\in\mathbb{R}$ est fixé), lesquelles sont vraies ?`,
          options: [
            r`Deux solutions distinctes de $y'=ay$ ne prennent jamais la même valeur en un même réel.`,
            r`Si $a>0$, toute solution non nulle de $y'=ay$ est strictement croissante sur $\mathbb{R}$.`,
            r`Si $a<0$, toute solution de $y'=ay$ tend vers $0$ quand $x$ tend vers $+\infty$.`,
            r`La fonction nulle est la seule solution de $y'=ay$ qui s'annule en au moins un point.`,
            r`Les solutions de $y'=0$ sont les fonctions affines $x\mapsto mx+p$ avec $m,p\in\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`Soient $y_1(x)=C_1\mathrm{e}^{ax}$ et $y_2(x)=C_2\mathrm{e}^{ax}$ deux solutions de $y'=ay$.
- Si $y_1(x_0)=y_2(x_0)$, alors $C_1\mathrm{e}^{ax_0}=C_2\mathrm{e}^{ax_0}$ ; comme $\mathrm{e}^{ax_0}\neq 0$, on obtient $C_1=C_2$, donc $y_1=y_2$. Deux solutions distinctes ne prennent donc jamais la même valeur : proposition 1 vraie.
- Si $a>0$ et $C\neq 0$, alors $y'(x)=aC\mathrm{e}^{ax}$ a le signe de $C$, constant : $y$ est strictement monotone, et comme $aC\mathrm{e}^{ax}$ et $C$ ont le même signe, $y$ est strictement croissante. Proposition 2 vraie.
- Si $a<0$, alors $\mathrm{e}^{ax}\to 0$ quand $x\to+\infty$, donc $y(x)=C\mathrm{e}^{ax}\to 0$, y compris si $C=0$. Proposition 3 vraie.
- Si $y(x_0)=C\mathrm{e}^{ax_0}=0$, alors $C=0$ puisque $\mathrm{e}^{ax_0}\neq 0$, donc $y$ est la fonction nulle. Proposition 4 vraie.
- L'équation $y'=0$ a pour solutions les fonctions constantes $x\mapsto C$, et non les fonctions affines non constantes : par exemple $y(x)=x$ vérifie $y'=1\neq 0$. Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Unicité", "Monotonie", "Limite", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Solution particulière du second degré",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'=-y+x^{2}+1.$$
L'objectif est de trouver une solution particulière polynomiale de degré $2$, puis d'étudier une solution particulière de $(E)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les fonctions suivantes, laquelle est une solution particulière de $(E)$ ?`,
          options: [
            r`$x\mapsto x^{2}-2x+3$`,
            r`$x\mapsto x^{2}+2x+3$`,
            r`$x\mapsto x^{2}-2x-3$`,
            r`$x\mapsto -x^{2}+2x-3$`,
            r`$x\mapsto 2x-2$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Cherchons $y_p(x)=ax^{2}+bx+c$. Alors $y_p'(x)=2ax+b$ et la condition $y_p'=-y_p+x^{2}+1$ donne, pour tout $x$,
$$2ax+b=-\bigl(ax^{2}+bx+c\bigr)+x^{2}+1=(1-a)x^{2}-bx+(1-c).$$
Par identification des coefficients :
$$a=1,\qquad 2a=-b,\qquad b=1-c.$$
On obtient $a=1$, puis $b=-2a=-2$, puis $c=1-b=3$. Ainsi
$$y_p(x)=x^{2}-2x+3.$$
Vérification : $y_p'(x)=2x-2$ et $-y_p(x)+x^{2}+1=-x^{2}+2x-3+x^{2}+1=2x-2$. La bonne réponse est la première proposition (indice 0).`,
          skills: ["Solution particulière polynomiale", "Identification", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la solution générale de $(E)$, puis la solution $y$ vérifiant $y(0)=1$. Donner la valeur exacte de la constante $C$ dans l'écriture $y(x)=x^{2}-2x+3+C\mathrm{e}^{-x}$.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation homogène $y'=-y$ a pour solutions les fonctions $x\mapsto C\mathrm{e}^{-x}$, $C\in\mathbb{R}$. Comme $y_p(x)=x^{2}-2x+3$ est une solution particulière de $(E)$, les solutions de $(E)$ sont
$$y(x)=x^{2}-2x+3+C\mathrm{e}^{-x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=1$ donne
$$0-0+3+C\mathrm{e}^{0}=1\iff 3+C=1\iff C=-2.$$
Ainsi
$$y(x)=x^{2}-2x+3-2\mathrm{e}^{-x},$$
et la constante vaut
$$C=-2.$$`,
          skills: ["Équation homogène", "Superposition", "Condition initiale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère la solution $y(x)=x^{2}-2x+3-2\mathrm{e}^{-x}$ obtenue à la question 2. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $y'(x)=2x-2+2\mathrm{e}^{-x}$.`,
            r`Pour tout réel $x$, $\mathrm{e}^{-x}\geqslant 1-x$.`,
            r`La fonction $y$ est strictement croissante sur $\mathbb{R}$.`,
            r`$y(0)=4$.`,
            r`$\displaystyle\lim_{x\to+\infty}y(x)=-\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Dérivons : $y'(x)=2x-2+2\mathrm{e}^{-x}$. La proposition 1 est vraie.

Étudions $\varphi(x)=\mathrm{e}^{-x}-1+x$ sur $\mathbb{R}$. On a $\varphi'(x)=-\mathrm{e}^{-x}+1$, qui est positif pour $x>0$ et négatif pour $x<0$. Donc $\varphi$ admet un minimum global en $x=0$, de valeur $\varphi(0)=1-1+0=0$. Ainsi $\varphi(x)\geqslant 0$ pour tout réel $x$, c'est-à-dire $\mathrm{e}^{-x}\geqslant 1-x$ : proposition 2 vraie.

On en déduit, pour tout réel $x$,
$$y'(x)=2x-2+2\mathrm{e}^{-x}=2\bigl(x-1+\mathrm{e}^{-x}\bigr)\geqslant 0,$$
avec égalité si et seulement si $\mathrm{e}^{-x}=1-x$, soit $x=0$. La dérivée est positive sur $\mathbb{R}$ et ne s'annule qu'en un seul point : la fonction $y$ est strictement croissante sur $\mathbb{R}$. Proposition 3 vraie.

Calculons $y(0)=0-0+3-2\mathrm{e}^{0}=3-2=1\neq 4$ : proposition 4 fausse.

Enfin, quand $x\to+\infty$, $x^{2}-2x+3\to+\infty$ et $-2\mathrm{e}^{-x}\to 0$, donc $y(x)\to+\infty$ : proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Inégalité e^{-x} ≥ 1 - x", "Variations", "Limites", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Convergence de la méthode d'Euler",
      statement: r`On considère l'équation différentielle $y'=-y$ avec la condition initiale $y(0)=1$, dont la solution exacte est $y(x)=\mathrm{e}^{-x}$. Pour un entier $N\geqslant 1$, on applique la méthode d'Euler sur $[0\,;\,1]$ avec le pas $h=\dfrac1N$ : on pose $x_k=\dfrac{k}{N}$ et
$$y_0=1,\qquad y_{k+1}=y_k-\frac1N\,y_k\quad (0\leqslant k\leqslant N-1).$$
On note $y_N$ la valeur approchée de $y(1)=\mathrm{e}^{-1}$ ainsi obtenue.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer $y_N$ en fonction de $N$, puis calculer $y_4$ pour $N=4$. Donner la valeur exacte de $y_4$.`,
          answer: { type: "numeric", value: 81 / 256, tolerance: 0 },
          points: 1.5,
          solution: r`La relation d'itération s'écrit
$$y_{k+1}=y_k\left(1-\frac1N\right).$$
La suite $(y_k)$ est donc géométrique de premier terme $y_0=1$ et de raison $1-\dfrac1N$. Ainsi, pour tout $k$,
$$y_k=\left(1-\frac1N\right)^{k},$$
et en particulier
$$y_N=\left(1-\frac1N\right)^{N}.$$
Pour $N=4$,
$$y_4=\left(1-\frac14\right)^{4}=\left(\frac34\right)^{4}=\frac{3^{4}}{4^{4}}=\frac{81}{256}=0{,}31640625.$$
La valeur exacte demandée est
$$y_4=\frac{81}{256}.$$`,
          skills: ["Méthode d'Euler", "Suite géométrique", "Calcul exact"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la limite de la suite $(y_N)$ quand $N$ tend vers $+\infty$. On pourra écrire $y_N=\exp\!\left(N\ln\left(1-\dfrac1N\right)\right)$ et utiliser le développement limité $\ln(1+u)=u-\dfrac{u^{2}}{2}+o(u^{2})$ quand $u\to 0$. Donner la valeur de cette limite.`,
          answer: { type: "numeric", value: Math.exp(-1) },
          points: 1.5,
          solution: r`Pour $N\geqslant 1$, on a $1-\dfrac1N>0$ (strictement pour $N\geqslant 2$), donc
$$y_N=\left(1-\frac1N\right)^{N}=\exp\left(N\ln\left(1-\frac1N\right)\right).$$
Posons $u=-\dfrac1N$ : quand $N\to+\infty$, $u\to 0$ et
$$\ln\left(1-\frac1N\right)\sim -\frac1N.$$
Plus précisément, avec le développement limité $\ln(1+u)=u-\dfrac{u^{2}}2+o(u^{2})$,
$$N\ln\left(1-\frac1N\right)=N\left(-\frac1N-\frac{1}{2N^{2}}+o\left(\frac1{N^{2}}\right)\right)=-1-\frac{1}{2N}+o\left(\frac1N\right)\xrightarrow[N\to+\infty]{}-1.$$
Par continuité de l'exponentielle, on en déduit
$$\lim_{N\to+\infty}y_N=\mathrm{e}^{-1}=\frac1{\mathrm{e}}.$$
La méthode d'Euler converge donc bien vers la valeur exacte $y(1)=\mathrm{e}^{-1}$. La limite demandée est
$$\mathrm{e}^{-1}.$$`,
          skills: ["Méthode d'Euler", "Limite de suite", "Logarithme", "Exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$y_4=\dfrac{81}{256}$.`,
            r`Pour tout entier $N\geqslant 1$, $y_N\leqslant \mathrm{e}^{-1}$.`,
            r`La suite $(y_N)$ est croissante.`,
            r`Avec le pas $h=\dfrac1N$, la ligne brisée d'Euler est située au-dessus de la courbe de $x\mapsto \mathrm{e}^{-x}$ sur $[0\,;\,1]$.`,
            r`L'erreur $\mathrm{e}^{-1}-y_N$ tend vers $0$ quand $N$ tend vers $+\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.5,
          solution: r`- On a calculé $y_4=\dfrac{81}{256}$ : proposition 1 vraie.
- Pour tout réel $t$, $\mathrm{e}^{t}\geqslant 1+t$ (inégalité classique, avec égalité seulement en $t=0$). En prenant $t=-\dfrac1N$, on obtient $\mathrm{e}^{-1/N}\geqslant 1-\dfrac1N$. En élevant à la puissance $N>0$ (fonction $t\mapsto t^N$ croissante sur $[0\,;\,+\infty[$) : $\mathrm{e}^{-1}\geqslant\left(1-\dfrac1N\right)^{N}=y_N$. Proposition 2 vraie.
- Posons $f(x)=x\ln\left(1-\dfrac1x\right)$ pour $x>1$. Alors
$$f'(x)=\ln\left(1-\frac1x\right)+\frac{1}{x-1}.$$
En posant $t=\dfrac{1}{x-1}>0$, on a $\ln\left(1-\dfrac1x\right)=-\ln(1+t)$, donc $f'(x)=t-\ln(1+t)>0$ (car $\ln(1+t)<t$ pour $t>0$). Ainsi $f$ est strictement croissante sur $]1\,;\,+\infty[$, donc la suite $(\ln y_N)$ est croissante, et comme l'exponentielle est croissante, la suite $(y_N)$ l'est aussi. Proposition 3 vraie.
- La fonction $x\mapsto \mathrm{e}^{-x}$ est convexe ($\mathrm{e}^{-x}$ de dérivée seconde $\mathrm{e}^{-x}>0$). Sa courbe est donc au-dessus de ses tangentes, et la méthode d'Euler, qui suit ces tangentes, donne une ligne brisée située sous la courbe. Proposition 4 fausse.
- D'après la question 2, $y_N\to \mathrm{e}^{-1}$, donc $\mathrm{e}^{-1}-y_N\to 0$. Proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Comparaison", "Convexité", "Convergence", "Multi"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Modèle logistique",
      statement: r`On modélise l'évolution d'une population $y(t)$ (en milliers d'individus, $t$ en années) par l'équation logistique
$$(L):\quad y'=y\left(1-\frac{y}{100}\right),$$
avec la condition initiale $y(0)=10$. On suppose que $y(t)\in\,]0\,;\,100[$ pour tout réel $t$. Pour résoudre cette équation non linéaire, on pose
$$z(t)=\frac{1}{y(t)}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $z$ vérifie l'équation différentielle linéaire $z'=-z+\dfrac{1}{100}$. En déduire que $z(t)=\dfrac{1}{100}+C\mathrm{e}^{-t}$, puis déterminer la valeur exacte de $C$ avec la condition $y(0)=10$.`,
          answer: { type: "numeric", value: 0.09 },
          points: 1.5,
          solution: r`Comme $y$ ne s'annule pas, $z=\dfrac1y$ est dérivable et $z'=-\dfrac{y'}{y^{2}}$. En utilisant $(L)$ :
$$z'=-\frac{y\left(1-\frac{y}{100}\right)}{y^{2}}=-\frac{1-\frac{y}{100}}{y}=-\frac1y+\frac{1}{100}=-z+\frac{1}{100}.$$
Ainsi $z$ vérifie $z'=-z+\dfrac{1}{100}$, équation de la forme $z'=az+b$ avec $a=-1$ et $b=\dfrac{1}{100}$. La solution particulière constante est $-\dfrac{b}{a}=\dfrac{1}{100}$, donc
$$z(t)=\frac{1}{100}+C\mathrm{e}^{-t},\qquad C\in\mathbb{R}.$$
La condition $y(0)=10$ donne $z(0)=\dfrac{1}{10}$, donc
$$\frac{1}{100}+C=\frac{1}{10}\iff C=\frac{1}{10}-\frac{1}{100}=\frac{9}{100}=0{,}09.$$
La constante vaut donc
$$C=\frac{9}{100}=0{,}09.$$`,
          skills: ["Modèle logistique", "Changement de fonction", "Équation y' = ay + b"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire l'expression de $y(t)$ en fonction de $t$ (écrire par exemple \texttt{100/(1+9*exp(-t))}).`,
          answer: { type: "expression", expected: "100/(1+9*exp(-t))", variable: "t" },
          points: 1.5,
          solution: r`On a
$$z(t)=\frac{1}{100}+\frac{9}{100}\mathrm{e}^{-t}=\frac{1+9\mathrm{e}^{-t}}{100}.$$
Comme $y(t)=\dfrac{1}{z(t)}$, on obtient, pour tout réel $t$,
$$y(t)=\frac{100}{1+9\mathrm{e}^{-t}}.$$
Vérification de la condition initiale : $y(0)=\dfrac{100}{1+9}=\dfrac{100}{10}=10$. Vérification de l'équation : en posant $u(t)=1+9\mathrm{e}^{-t}$, on a $u'=-9\mathrm{e}^{-t}$ et
$$y'(t)=-\frac{100u'}{u^{2}}=\frac{900\mathrm{e}^{-t}}{u^{2}},$$
tandis que
$$y(t)\left(1-\frac{y(t)}{100}\right)=\frac{100}{u}\left(1-\frac{1}{u}\right)=\frac{100(u-1)}{u^{2}}=\frac{900\mathrm{e}^{-t}}{u^{2}}.$$
Les deux expressions coïncident : la fonction trouvée est bien solution.`,
          skills: ["Modèle logistique", "Expression", "Vérification"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier la convexité de $y$ et montrer que la courbe admet un point d'inflexion $I$. Déterminer l'instant $t_i$ en lequel la croissance de la population est la plus rapide, c'est-à-dire la valeur exacte de l'abscisse de $I$.`,
          answer: { type: "numeric", value: Math.log(9) },
          points: 1.5,
          solution: r`On sait que $y'=y\left(1-\dfrac{y}{100}\right)$. En dérivant ce produit :
$$y''=y'\left(1-\frac{y}{100}\right)+y\left(-\frac{y'}{100}\right)=y'\left(1-\frac{2y}{100}\right)=y'\left(1-\frac{y}{50}\right).$$
Pour tout réel $t$, on a $y(t)\in\,]0\,;\,100[$ (la formule $y(t)=\dfrac{100}{1+9\mathrm{e}^{-t}}$ le montre), donc $y'(t)>0$. Ainsi $y''$ a le signe de $1-\dfrac{y}{50}$ :
- si $y<50$, alors $y''>0$ : $y$ est convexe ;
- si $y>50$, alors $y''<0$ : $y$ est concave ;
- $y''$ s'annule lorsque $y=50$, en changeant de signe : la courbe admet un point d'inflexion $I$.

Déterminons l'instant $t_i$ où $y(t_i)=50$ :
$$\frac{100}{1+9\mathrm{e}^{-t_i}}=50\iff 1+9\mathrm{e}^{-t_i}=2\iff \mathrm{e}^{-t_i}=\frac19\iff t_i=\ln 9=2\ln 3.$$
La croissance est la plus rapide en $t_i=\ln 9$ (la dérivée $y'$ admet son maximum là où $y''$ s'annule en changeant de signe). Numériquement, $t_i\approx 2{,}197$ années.`,
          skills: ["Modèle logistique", "Convexité", "Point d'inflexion", "Logarithme"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant la fonction $y(t)=\dfrac{100}{1+9\mathrm{e}^{-t}}$, lesquelles sont vraies ?`,
          options: [
            r`La fonction $y$ est strictement croissante sur $\mathbb{R}$.`,
            r`$\displaystyle\lim_{t\to-\infty}y(t)=0$ et $\displaystyle\lim_{t\to+\infty}y(t)=100$.`,
            r`Pour tout réel $t$, $y''(t)=y'(t)\left(1-\dfrac{y(t)}{50}\right)$.`,
            r`Pour tout réel $s$, $y(t_i+s)+y(t_i-s)=100$, où $t_i=\ln 9$.`,
            r`La fonction $s\mapsto y(t_i+s)-50$ est paire.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 1.5,
          solution: r`- On a $y'(t)=y(t)\left(1-\dfrac{y(t)}{100}\right)$ et $0<y(t)<100$ pour tout $t$ (car $1+9\mathrm{e}^{-t}>1$), donc $y'(t)>0$ : $y$ est strictement croissante sur $\mathbb{R}$. Proposition 1 vraie.
- Si $t\to-\infty$, $\mathrm{e}^{-t}\to+\infty$, donc $1+9\mathrm{e}^{-t}\to+\infty$ et $y(t)\to 0$. Si $t\to+\infty$, $\mathrm{e}^{-t}\to 0$, donc $y(t)\to\dfrac{100}{1}=100$. Proposition 2 vraie.
- On a établi à la question 3 que $y''=y'\left(1-\dfrac{y}{50}\right)$ : proposition 3 vraie.
- Comme $9\mathrm{e}^{-t_i}=9\times\dfrac19=1$, on a
$$y(t_i+s)=\frac{100}{1+\mathrm{e}^{-s}},\qquad y(t_i-s)=\frac{100}{1+\mathrm{e}^{s}}.$$
Or
$$\frac{1}{1+\mathrm{e}^{-s}}+\frac{1}{1+\mathrm{e}^{s}}=\frac{\mathrm{e}^{s}}{\mathrm{e}^{s}+1}+\frac{1}{1+\mathrm{e}^{s}}=\frac{\mathrm{e}^{s}+1}{\mathrm{e}^{s}+1}=1.$$
Ainsi $y(t_i+s)+y(t_i-s)=100\times 1=100$ : la courbe est symétrique par rapport au point $I$ d'abscisse $t_i$ et d'ordonnée $50$. Proposition 4 vraie.
- Enfin,
$$y(t_i+s)-50=\frac{100}{1+\mathrm{e}^{-s}}-50=50\,\frac{1-\mathrm{e}^{-s}}{1+\mathrm{e}^{-s}}.$$
Pour $s$ remplacé par $-s$, on obtient $50\,\dfrac{1-\mathrm{e}^{s}}{1+\mathrm{e}^{s}}$, qui est l'opposé de l'expression initiale : cette fonction est impaire, pas paire. Proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Modèle logistique", "Symétrie", "Limites", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
