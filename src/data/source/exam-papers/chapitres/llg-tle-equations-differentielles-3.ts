import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations différentielles n°3.
 * Solution particulière affine et asymptote, second membre exponentiel
 * e^{-2x}, précision de la méthode d'Euler, décroissance radioactive.
 */
const exam: Exam = {
  id: "llg-tle-equations-differentielles-3",
  levelId: "terminale",
  chapterId: "tle-equations-differentielles",
  title: "Devoir type LLG / Henry-IV — Équations différentielles (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : solution particulière affine et asymptote, second membre exponentiel, précision de la méthode d'Euler, datation par décroissance radioactive. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations différentielles",
    "Méthode d'Euler",
    "Décroissance exponentielle",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Solution affine et comportement asymptotique",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'=2y+4x-1.$$
On admet qu'il existe une unique solution particulière affine $y_p(x)=ax+b$ de $(E)$. L'objectif est de la déterminer, puis d'étudier la solution de $(E)$ vérifiant $y(0)=1$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les fonctions affines suivantes, laquelle est une solution particulière de $(E)$ ?`,
          options: [
            r`$y_p(x)=-2x-\dfrac12$`,
            r`$y_p(x)=2x-\dfrac12$`,
            r`$y_p(x)=-2x+\dfrac12$`,
            r`$y_p(x)=2x+\dfrac12$`,
            r`$y_p(x)=-x-\dfrac12$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Cherchons $y_p(x)=ax+b$. Alors $y_p'(x)=a$ et la condition $y_p'=2y_p+4x-1$ devient, pour tout réel $x$,
$$a=2(ax+b)+4x-1=(2a+4)x+(2b-1).$$
Par identification des coefficients :
$$2a+4=0\ \text{et}\ a=2b-1.$$
La première égalité donne $a=-2$. En reportant dans la seconde : $-2=2b-1$, donc $2b=-1$ et $b=-\dfrac12$.
Ainsi
$$y_p(x)=-2x-\frac12.$$
Vérification : $y_p'(x)=-2$ et $2y_p(x)+4x-1=-4x-1+4x-1=-2$. La fonction convient : la bonne réponse est la première proposition (indice 0).`,
          skills: ["Solution particulière affine", "Identification", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la solution générale de $(E)$, puis la solution $y$ vérifiant $y(0)=1$. Donner la valeur exacte de la constante $C$ dans l'écriture $y(x)=-2x-\dfrac12+C\mathrm{e}^{2x}$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.5,
          solution: r`Les solutions de l'équation homogène $y'=2y$ sont les fonctions $x\mapsto C\mathrm{e}^{2x}$, $C\in\mathbb{R}$. Comme $y_p(x)=-2x-\dfrac12$ est une solution particulière de $(E)$, les solutions de $(E)$ sont
$$y(x)=-2x-\frac12+C\mathrm{e}^{2x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=1$ donne
$$-2\times 0-\frac12+C\mathrm{e}^{0}=1\iff -\frac12+C=1\iff C=\frac32.$$
Ainsi
$$y(x)=-2x-\frac12+\frac32\mathrm{e}^{2x},$$
et la constante vaut $C=\dfrac32=1{,}5$. Vérification : $y(0)=-\dfrac12+\dfrac32=1$.`,
          skills: ["Équation homogène", "Superposition", "Condition initiale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère la solution $y(x)=-2x-\dfrac12+\dfrac32\mathrm{e}^{2x}$ obtenue à la question précédente. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $y'(x)=-2+3\mathrm{e}^{2x}$.`,
            r`La fonction $y$ est convexe sur $\mathbb{R}$.`,
            r`$\displaystyle\lim_{x\to-\infty}y(x)=-\infty$.`,
            r`La droite d'équation $y=-2x-\dfrac12$ est asymptote à la courbe de $y$ en $+\infty$.`,
            r`La fonction $y$ est strictement croissante sur $[0\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Dérivons : $y'(x)=-2+\dfrac32\times 2\mathrm{e}^{2x}=-2+3\mathrm{e}^{2x}$. La proposition 1 est vraie.

En dérivant à nouveau, $y''(x)=6\mathrm{e}^{2x}>0$ pour tout réel $x$. La fonction $y$ est donc convexe sur $\mathbb{R}$ : proposition 2 vraie.

Quand $x\to-\infty$, on a $\mathrm{e}^{2x}\to 0$ et $-2x-\dfrac12\to+\infty$. Donc $y(x)\to+\infty$ et non $-\infty$ : la proposition 3 est fausse.

On a $y(x)-\left(-2x-\dfrac12\right)=\dfrac32\mathrm{e}^{2x}$. Quand $x\to+\infty$, $\mathrm{e}^{2x}\to+\infty$, donc cet écart tend vers $+\infty$ : la droite n'est pas asymptote en $+\infty$ (elle l'est en $-\infty$). La proposition 4 est fausse.

Enfin, pour tout $x\geqslant 0$, $\mathrm{e}^{2x}\geqslant 1$, donc $y'(x)\geqslant -2+3=1>0$. La fonction $y$ est strictement croissante sur $[0\,;\,+\infty[$ : proposition 5 vraie.

Les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Convexité", "Asymptote", "Limites", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Second membre en e^{-2x}",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'+2y=\mathrm{e}^{-2x}.$$
On note $y_p$ la fonction définie sur $\mathbb{R}$ par $y_p(x)=x\mathrm{e}^{-2x}$. L'objectif est d'étudier les solutions de $(E)$ et d'en déterminer le maximum dans un cas particulier.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $y_p(x)=x\mathrm{e}^{-2x}$ est une solution de $(E)$ sur $\mathbb{R}$, et donner l'expression de $y_p'(x)$ en fonction de $x$ (écrire par exemple \texttt{(1-2*x)*exp(-2*x)}).`,
          answer: { type: "expression", expected: "(1-2*x)*exp(-2*x)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $y_p$ est le produit de $x\mapsto x$ et de $x\mapsto \mathrm{e}^{-2x}$, toutes deux dérivables sur $\mathbb{R}$. Par la formule de dérivation d'un produit, pour tout réel $x$,
$$y_p'(x)=1\times \mathrm{e}^{-2x}+x\times(-2\mathrm{e}^{-2x})=(1-2x)\mathrm{e}^{-2x}.$$
Calculons alors $y_p'(x)+2y_p(x)$ :
$$y_p'(x)+2y_p(x)=(1-2x)\mathrm{e}^{-2x}+2x\mathrm{e}^{-2x}=\mathrm{e}^{-2x}.$$
Ainsi $y_p$ est bien une solution de $(E)$ sur $\mathbb{R}$. L'expression demandée est
$$y_p'(x)=(1-2x)\mathrm{e}^{-2x}.$$`,
          skills: ["Vérification d'une solution", "Dérivation d'un produit", "Expression"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire la solution générale de $(E)$, puis la solution $y$ vérifiant $y(0)=3$. Donner l'expression de $y(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x+3)*exp(-2*x)", variable: "x" },
          points: 1.5,
          solution: r`Les solutions de l'équation homogène $y'+2y=0$, c'est-à-dire $y'=-2y$, sont les fonctions $x\mapsto C\mathrm{e}^{-2x}$, $C\in\mathbb{R}$. Comme $y_p(x)=x\mathrm{e}^{-2x}$ est une solution particulière de $(E)$, les solutions de $(E)$ sont
$$y(x)=x\mathrm{e}^{-2x}+C\mathrm{e}^{-2x}=(x+C)\mathrm{e}^{-2x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=3$ donne
$$(0+C)\mathrm{e}^{0}=3\iff C=3.$$
Ainsi, pour tout réel $x$,
$$y(x)=(x+3)\mathrm{e}^{-2x}.$$
Vérification : $y'(x)=\mathrm{e}^{-2x}-2(x+3)\mathrm{e}^{-2x}=(-2x-5)\mathrm{e}^{-2x}$ et $y'(x)+2y(x)=(-2x-5+2x+6)\mathrm{e}^{-2x}=\mathrm{e}^{-2x}$.`,
          skills: ["Superposition", "Condition initiale", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier les variations de la fonction $y(x)=(x+3)\mathrm{e}^{-2x}$ sur $\mathbb{R}$ et déterminer son maximum global. Donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: Math.exp(5) / 2 },
          points: 2,
          solution: r`On a, pour tout réel $x$,
$$y'(x)=\mathrm{e}^{-2x}-2(x+3)\mathrm{e}^{-2x}=(1-2x-6)\mathrm{e}^{-2x}=(-2x-5)\mathrm{e}^{-2x}.$$
Comme $\mathrm{e}^{-2x}>0$, le signe de $y'(x)$ est celui de $-2x-5$ :
$$y'(x)>0\iff -2x-5>0\iff x<-\frac52,\qquad y'(x)<0\iff x>-\frac52.$$
La fonction $y$ est donc strictement croissante sur $\left]-\infty\,;\,-\dfrac52\right]$ et strictement décroissante sur $\left[-\dfrac52\,;\,+\infty\right[$. Elle admet donc un maximum global en $x=-\dfrac52$.

Ce maximum vaut
$$y\left(-\frac52\right)=\left(-\frac52+3\right)\mathrm{e}^{-2\times\left(-\frac52\right)}=\frac12\mathrm{e}^{5}=\frac{\mathrm{e}^{5}}{2}.$$
On vérifie les limites : $y(x)\to 0$ quand $x\to+\infty$ (croissances comparées) et $y(x)\to-\infty$ quand $x\to-\infty$. Le maximum global est donc
$$\frac{\mathrm{e}^{5}}{2}\approx 74{,}21.$$`,
          skills: ["Étude de fonction", "Maximum", "Croissances comparées"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Méthode d'Euler : influence du pas",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'=-2y+4$$
et la fonction $y$ solution de $(E)$ vérifiant $y(0)=1$. On approxime $y$ sur $[0\,;\,1]$ par la méthode d'Euler avec un pas $h$. Pour un pas $h=\dfrac1N$, on pose $x_k=kh$ et
$$y_0=1,\qquad y_{k+1}=y_k+h\bigl(-2y_k+4\bigr)\quad (0\leqslant k\leqslant N-1).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre $(E)$ avec la condition $y(0)=1$. Donner l'expression de $y(x)$ en fonction de $x$ (écrire par exemple \texttt{2-exp(-2*x)}).`,
          answer: { type: "expression", expected: "2-exp(-2*x)", variable: "x" },
          points: 1.5,
          solution: r`L'équation $y'=-2y+4$ est de la forme $y'=ay+b$ avec $a=-2$ et $b=4$. La solution particulière constante est $y_p=-\dfrac{b}{a}=-\dfrac{4}{-2}=2$. Les solutions de l'équation homogène $y'=-2y$ sont les fonctions $x\mapsto C\mathrm{e}^{-2x}$. Ainsi
$$y(x)=2+C\mathrm{e}^{-2x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=1$ donne $2+C=1$, soit $C=-1$. Donc, pour tout réel $x$,
$$y(x)=2-\mathrm{e}^{-2x}.$$
Vérification : $y'(x)=2\mathrm{e}^{-2x}$ et $-2y(x)+4=-4+2\mathrm{e}^{-2x}+4=2\mathrm{e}^{-2x}$. On a bien $y(0)=1$.`,
          skills: ["Équation y' = ay + b", "Condition initiale", "Expression"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $y_1$ et $y_2$ pour le pas $h=\dfrac14$. Donner la valeur exacte de $y_2$.`,
          answer: { type: "numeric", value: 1.75, tolerance: 0 },
          points: 1.5,
          solution: r`Avec $h=\dfrac14$, la relation d'itération devient
$$y_{k+1}=y_k+\frac14(-2y_k+4)=y_k-\frac12 y_k+1=\frac12 y_k+1.$$
- Pour $k=0$ : $y_1=\dfrac12\times 1+1=\dfrac32=1{,}5$.
- Pour $k=1$ : $y_2=\dfrac12\times\dfrac32+1=\dfrac34+1=\dfrac74=1{,}75$.

Ainsi
$$y_2=\frac74=1{,}75.$$
On peut vérifier directement : $y_1=1+\dfrac14(-2+4)=1+\dfrac12=1{,}5$, puis $y_2=1{,}5+\dfrac14(-3+4)=1{,}5+0{,}25=1{,}75$.`,
          skills: ["Méthode d'Euler", "Itération", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On donne $y(1)=2-\mathrm{e}^{-2}\approx 1{,}865$. Pour le pas $h=\dfrac14$, on obtient $y_4=1{,}9375$. Pour le pas $h=\dfrac12$, on obtient $y_2=2$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Avec le pas $h=\dfrac12$, on a $y_1=2$ et $y_2=2$.`,
            r`Avec le pas $h=\dfrac14$, on a $y_4=1{,}9375$.`,
            r`Avec le pas $h=\dfrac14$, la valeur approchée $y_4$ surestime $y(1)$.`,
            r`L'erreur commise avec le pas $h=\dfrac14$ est plus grande que l'erreur commise avec le pas $h=\dfrac12$.`,
            r`La ligne brisée d'Euler est située au-dessus de la courbe de $y$ sur $[0\,;\,1]$ car $y$ est concave.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2,
          solution: r`Avec $h=\dfrac12$, la relation est $y_{k+1}=y_k+\dfrac12(-2y_k+4)=2$ : ainsi $y_1=1+\dfrac12\times 2=2$ et $y_2=2$. La proposition 1 est vraie.

Avec $h=\dfrac14$, on a vu $y_2=\dfrac74$ ; puis $y_3=\dfrac12\times\dfrac74+1=\dfrac{15}{8}=1{,}875$ et $y_4=\dfrac12\times\dfrac{15}{8}+1=\dfrac{31}{16}=1{,}9375$. La proposition 2 est vraie.

Comme $y(1)=2-\mathrm{e}^{-2}\approx 1{,}8647<1{,}9375=y_4$, la valeur approchée surestime $y(1)$ : proposition 3 vraie.

Les erreurs valent :
- pour $h=\dfrac12$ : $|2-(2-\mathrm{e}^{-2})|=\mathrm{e}^{-2}\approx 0{,}135$ ;
- pour $h=\dfrac14$ : $1{,}9375-(2-\mathrm{e}^{-2})=\mathrm{e}^{-2}-0{,}0625\approx 0{,}0728$.
L'erreur avec $h=\dfrac14$ est plus petite : la proposition 4 est fausse.

Enfin, $y''(x)=-4\mathrm{e}^{-2x}<0$ : la fonction $y$ est concave sur $[0\,;\,1]$. Sa courbe est donc située sous chacune de ses tangentes, et la méthode d'Euler, qui suit les tangentes successives, passe au-dessus de la courbe. La proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Méthode d'Euler", "Erreur", "Concavité", "Multi"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Décroissance radioactive de l'iode 131",
      statement: r`L'iode 131 est un isotope radioactif utilisé en médecine. Sa demi-vie est de $8$ jours : au bout de $8$ jours, la masse d'iode 131 a été divisée par $2$. On note $N(t)$ la masse d'iode 131 restante à l'instant $t$, exprimé en jours, et $N_0=N(0)>0$ la masse initiale. La masse restante vérifie l'équation différentielle
$$N'(t)=-\lambda N(t),$$
où $\lambda>0$ est la constante radioactive de l'iode 131.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner l'expression de $N(t)$ en fonction de $N_0$, $\lambda$ et $t$, puis calculer $\lambda$ en utilisant la demi-vie de $8$ jours. Donner la valeur de $\lambda$ arrondie à $10^{-4}$ près (en jour$^{-1}$).`,
          answer: { type: "numeric", value: 0.0866, tolerance: 0.00005 },
          points: 1.5,
          solution: r`L'équation $N'=-\lambda N$ est de la forme $N'=aN$ avec $a=-\lambda$. Ses solutions sont les fonctions $t\mapsto C\mathrm{e}^{-\lambda t}$. La condition $N(0)=N_0$ donne $C=N_0$, donc
$$N(t)=N_0\mathrm{e}^{-\lambda t}\qquad (t\geqslant 0).$$
La demi-vie vaut $8$ jours, donc $N(8)=\dfrac{N_0}{2}$ :
$$N_0\mathrm{e}^{-8\lambda}=\frac{N_0}{2}\iff \mathrm{e}^{-8\lambda}=\frac12\iff -8\lambda=-\ln 2\iff \lambda=\frac{\ln 2}{8}.$$
Numériquement, $\ln 2\approx 0{,}69315$, donc
$$\lambda\approx\frac{0{,}69315}{8}\approx 0{,}08664\ \text{jour}^{-1}.$$
La valeur arrondie à $10^{-4}$ près est $\lambda\approx 0{,}0866$ jour$^{-1}$.`,
          skills: ["Décroissance exponentielle", "Demi-vie", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Au bout de combien de jours la masse d'iode 131 est-elle divisée par $8$ ? Donner le nombre exact de jours.`,
          answer: { type: "numeric", value: 24, tolerance: 0 },
          points: 1.5,
          solution: r`On cherche $t\geqslant 0$ tel que $N(t)=\dfrac{N_0}{8}$, c'est-à-dire
$$N_0\mathrm{e}^{-\lambda t}=\frac{N_0}{8}\iff \mathrm{e}^{-\lambda t}=\frac18.$$
En passant au logarithme :
$$-\lambda t=\ln\frac18=-\ln 8=-3\ln 2\iff t=\frac{3\ln 2}{\lambda}.$$
Or $\lambda=\dfrac{\ln 2}{8}$, donc
$$t=3\ln 2\times\frac{8}{\ln 2}=24.$$
La masse est divisée par $8=2^3$ au bout de trois demi-vies, soit exactement
$$24\ \text{jours}.$$`,
          skills: ["Demi-vie", "Puissances de 2", "Équation exponentielle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $t\geqslant 0$, $N(t)=N_0\mathrm{e}^{-\lambda t}$.`,
            r`Au bout de $16$ jours, il reste $25\,\%$ de la masse initiale.`,
            r`La masse restante $N(t)$ ne s'annule jamais, mais tend vers $0$ quand $t$ tend vers $+\infty$.`,
            r`La masse est ramenée à $1\,\%$ de sa valeur initiale au bout de $\dfrac{8\ln 100}{\ln 2}$ jours environ.`,
            r`La demi-vie dépend de la masse initiale $N_0$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`On a établi $N(t)=N_0\mathrm{e}^{-\lambda t}$ : proposition 1 vraie.

Pour $t=16=2\times 8$, deux demi-vies se sont écoulées :
$$N(16)=N_0\mathrm{e}^{-16\lambda}=N_0\left(\mathrm{e}^{-8\lambda}\right)^{2}=N_0\left(\frac12\right)^{2}=\frac{N_0}{4}=25\,\%\times N_0.$$
La proposition 2 est vraie.

Pour tout réel $t$, $\mathrm{e}^{-\lambda t}>0$, donc $N(t)>0$ : la masse ne s'annule jamais. Comme $\lambda>0$, on a $\mathrm{e}^{-\lambda t}\to 0$ quand $t\to+\infty$, donc $N(t)\to 0$. La proposition 3 est vraie.

Cherchons $t$ tel que $N(t)=\dfrac{N_0}{100}$ :
$$\mathrm{e}^{-\lambda t}=\frac1{100}\iff \lambda t=\ln 100\iff t=\frac{\ln 100}{\lambda}=\frac{8\ln 100}{\ln 2}\approx\frac{8\times 4{,}605}{0{,}693}\approx 53{,}15\ \text{jours}.$$
La proposition 4 est vraie.

Enfin, la relation $\mathrm{e}^{-8\lambda}=\dfrac12$ ne fait pas intervenir $N_0$ : la demi-vie est une caractéristique de l'isotope, indépendante de la masse initiale. La proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2, 3 et 4 (indices 0, 1, 2 et 3).`,
          skills: ["Décroissance exponentielle", "Demi-vie", "Limite", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
