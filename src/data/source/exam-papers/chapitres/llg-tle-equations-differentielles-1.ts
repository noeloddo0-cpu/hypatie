import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations différentielles n°1.
 * Résolution guidée de y' = ay et y' = ay + b, modèle du refroidissement,
 * méthode d'Euler et comparaison avec la solution exacte.
 */
const exam: Exam = {
  id: "llg-tle-equations-differentielles-1",
  levelId: "terminale",
  chapterId: "tle-equations-differentielles",
  title: "Devoir type LLG / Henry-IV — Équations différentielles (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : résolution guidée de y' = ay et y' = ay + b, modèle du refroidissement de Newton, méthode d'Euler et comparaison avec la solution exacte. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations différentielles",
    "Méthode d'Euler",
    "Modélisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Résolution guidée d'équations linéaires",
      statement: r`Dans cet exercice, $y$ désigne une fonction dérivable sur $\mathbb{R}$ et $y'$ sa fonction dérivée. On rappelle que les solutions de l'équation $y'=ay$ (où $a$ est un réel fixé) sont les fonctions $x\mapsto C\mathrm{e}^{ax}$, avec $C\in\mathbb{R}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les fonctions suivantes, laquelle est solution de l'équation différentielle $y'+2y=0$ ?`,
          options: [
            r`$x\mapsto \mathrm{e}^{2x}$`,
            r`$x\mapsto \mathrm{e}^{-2x}$`,
            r`$x\mapsto 2\mathrm{e}^{x}$`,
            r`$x\mapsto x\mathrm{e}^{-2x}$`,
            r`$x\mapsto \mathrm{e}^{-2x}+1$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1,
          solution: r`L'équation $y'+2y=0$ s'écrit $y'=-2y$, de la forme $y'=ay$ avec $a=-2$. Ses solutions sont donc les fonctions $x\mapsto C\mathrm{e}^{-2x}$, $C\in\mathbb{R}$.

On peut aussi vérifier chaque proposition en dérivant :
- $x\mapsto \mathrm{e}^{2x}$ : $y'+2y=2\mathrm{e}^{2x}+2\mathrm{e}^{2x}=4\mathrm{e}^{2x}\neq 0$ ;
- $x\mapsto \mathrm{e}^{-2x}$ : $y'+2y=-2\mathrm{e}^{-2x}+2\mathrm{e}^{-2x}=0$ : solution ;
- $x\mapsto 2\mathrm{e}^{x}$ : $y'+2y=2\mathrm{e}^{x}+4\mathrm{e}^{x}=6\mathrm{e}^{x}\neq 0$ ;
- $x\mapsto x\mathrm{e}^{-2x}$ : $y'+2y=(1-2x)\mathrm{e}^{-2x}+2x\mathrm{e}^{-2x}=\mathrm{e}^{-2x}\neq 0$ ;
- $x\mapsto \mathrm{e}^{-2x}+1$ : $y'+2y=-2\mathrm{e}^{-2x}+2\mathrm{e}^{-2x}+2=2\neq 0$.

Seule la deuxième proposition convient : la bonne réponse est la proposition d'indice $1$.`,
          skills: ["Équation y' = ay", "Vérification d'une solution", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre l'équation différentielle $y'=-4y$ avec la condition initiale $y(2)=5$. Donner l'expression de la solution $y(x)$ en fonction de $x$ (écrire par exemple \texttt{5*exp(-4*x)} pour $5\mathrm{e}^{-4x}$).`,
          answer: { type: "expression", expected: "5*exp(-4*(x-2))", variable: "x" },
          points: 1.5,
          solution: r`L'équation $y'=-4y$ est de la forme $y'=ay$ avec $a=-4$. Ses solutions générales sont donc
$$y(x)=C\mathrm{e}^{-4x},\qquad C\in\mathbb{R}.$$
La condition initiale $y(2)=5$ donne
$$C\mathrm{e}^{-4\times 2}=5\iff C\mathrm{e}^{-8}=5\iff C=5\mathrm{e}^{8}.$$
Ainsi, pour tout réel $x$,
$$y(x)=5\mathrm{e}^{8}\mathrm{e}^{-4x}=5\mathrm{e}^{8-4x}=5\mathrm{e}^{-4(x-2)}.$$
On retrouve la formule générale $y(x)=y_0\mathrm{e}^{a(x-x_0)}$ avec $x_0=2$, $y_0=5$ et $a=-4$. Vérification : $y(2)=5\mathrm{e}^{0}=5$ et $y'(x)=-20\mathrm{e}^{-4(x-2)}=-4y(x)$.`,
          skills: ["Équation y' = ay", "Condition initiale", "Expression d'une solution"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère l'équation différentielle $y'+3y=6$. Déterminer une solution particulière constante $y_p$, puis la solution générale de l'équation. En déduire la solution $y$ vérifiant $y(0)=-1$ et donner sa limite quand $x$ tend vers $+\infty$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation s'écrit $y'=-3y+6$, de la forme $y'=ay+b$ avec $a=-3$ et $b=6$. Cherchons une solution constante $y_p(x)=k$ : alors $y_p'=0$ et
$$0=-3k+6\iff k=2.$$
La fonction constante $y_p=2$ est donc solution. Les solutions de l'équation homogène $y'=-3y$ sont les fonctions $C\mathrm{e}^{-3x}$. Par superposition, les solutions de l'équation complète sont
$$y(x)=2+C\mathrm{e}^{-3x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=-1$ donne $2+C=-1$, soit $C=-3$. Ainsi
$$y(x)=2-3\mathrm{e}^{-3x}.$$
Comme $-3<0$, on a $\displaystyle\lim_{x\to+\infty}\mathrm{e}^{-3x}=0$, d'où
$$\lim_{x\to+\infty}y(x)=2.$$
La limite demandée vaut donc $2$.`,
          skills: ["Équation y' = ay + b", "Solution particulière", "Limite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère l'équation différentielle $(E): y'=2y+\mathrm{e}^{3x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\mapsto \mathrm{e}^{3x}$ est une solution particulière de $(E)$.`,
            r`Les solutions de $(E)$ sont les fonctions $x\mapsto \mathrm{e}^{3x}+C\mathrm{e}^{2x}$, avec $C\in\mathbb{R}$.`,
            r`La solution de $(E)$ vérifiant $y(0)=4$ est la fonction $x\mapsto \mathrm{e}^{3x}+3\mathrm{e}^{2x}$.`,
            r`La fonction $x\mapsto 2\mathrm{e}^{3x}$ est une solution particulière de $(E)$.`,
            r`La fonction $x\mapsto 4\mathrm{e}^{2x}$ est la solution de $(E)$ vérifiant $y(0)=4$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Posons $y_p(x)=\mathrm{e}^{3x}$. Alors $y_p'(x)=3\mathrm{e}^{3x}$ et
$$2y_p(x)+\mathrm{e}^{3x}=2\mathrm{e}^{3x}+\mathrm{e}^{3x}=3\mathrm{e}^{3x}=y_p'(x).$$
Donc $y_p$ est bien une solution particulière de $(E)$ : la proposition 1 est vraie.

Les solutions de l'équation homogène $y'=2y$ sont les fonctions $C\mathrm{e}^{2x}$. Par le principe de superposition, les solutions de $(E)$ sont donc
$$y(x)=\mathrm{e}^{3x}+C\mathrm{e}^{2x},\qquad C\in\mathbb{R}.$$
La proposition 2 est vraie.

La condition $y(0)=4$ donne $\mathrm{e}^{0}+C\mathrm{e}^{0}=4$, soit $1+C=4$, d'où $C=3$. La solution correspondante est $y(x)=\mathrm{e}^{3x}+3\mathrm{e}^{2x}$ : la proposition 3 est vraie.

En revanche, pour $y_p(x)=2\mathrm{e}^{3x}$, on a $y_p'(x)=6\mathrm{e}^{3x}$ tandis que $2y_p(x)+\mathrm{e}^{3x}=5\mathrm{e}^{3x}$ : la proposition 4 est fausse. Enfin, la fonction $4\mathrm{e}^{2x}$ ne vérifie pas $(E)$ puisque $y'(0)=8$ alors que $2y(0)+\mathrm{e}^{0}=9$ : la proposition 5 est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Superposition", "Solution particulière", "Condition initiale", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Refroidissement d'un corps",
      statement: r`Un corps est placé dans une pièce dont la température est maintenue constante égale à $20\,^\circ\mathrm{C}$. À l'instant $t=0$ (exprimé en minutes), sa température est $\theta(0)=80\,^\circ\mathrm{C}$. D'après la loi de refroidissement de Newton, la température $\theta(t)$ vérifie, pour tout $t\geqslant 0$,
$$\theta'(t)=-k\bigl(\theta(t)-20\bigr),$$
où $k$ est une constante strictement positive. On constate qu'au bout de $10$ minutes, la température du corps est $\theta(10)=50\,^\circ\mathrm{C}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $u(t)=\theta(t)-20$. Montrer que $u$ vérifie $u'=-ku$. En déduire que $\theta(t)=20+C\mathrm{e}^{-kt}$ pour tout $t\geqslant 0$, puis déterminer la valeur exacte de $C$.`,
          answer: { type: "numeric", value: 60, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout $t\geqslant 0$,
$$u'(t)=\theta'(t)=-k\bigl(\theta(t)-20\bigr)=-ku(t).$$
La fonction $u$ est donc solution de l'équation $u'=-ku$. D'après le cours, il existe un réel $C$ tel que $u(t)=C\mathrm{e}^{-kt}$ pour tout $t\geqslant 0$, c'est-à-dire
$$\theta(t)=20+C\mathrm{e}^{-kt}.$$
En $t=0$, on a $\theta(0)=80$, donc
$$80=20+C\mathrm{e}^{0}=20+C\iff C=60.$$
Ainsi $\theta(t)=20+60\mathrm{e}^{-kt}$ et la constante vaut
$$C=60.$$`,
          skills: ["Modélisation", "Équation y' = ay", "Changement de fonction"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant $\theta(10)=50$, montrer que $\mathrm{e}^{-10k}=\dfrac12$, puis que $k=\dfrac{\ln 2}{10}$. Donner la valeur de $k$ arrondie à $10^{-4}$ près.`,
          answer: { type: "numeric", value: 0.0693, tolerance: 0.00005 },
          points: 1.5,
          solution: r`La condition $\theta(10)=50$ s'écrit
$$20+60\mathrm{e}^{-10k}=50\iff 60\mathrm{e}^{-10k}=30\iff \mathrm{e}^{-10k}=\frac12.$$
Comme la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, on peut passer au logarithme :
$$-10k=\ln\frac12=-\ln 2,$$
d'où
$$k=\frac{\ln 2}{10}.$$
Numériquement, $\ln 2\approx 0{,}69315$, donc
$$k\approx \frac{0{,}69315}{10}\approx 0{,}0693.$$
La valeur arrondie à $10^{-4}$ près est $0{,}0693$.`,
          skills: ["Logarithme", "Équation exponentielle", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la température exacte du corps au bout de $30$ minutes, c'est-à-dire $\theta(30)$, sachant que $\mathrm{e}^{-10k}=\dfrac12$.`,
          answer: { type: "numeric", value: 27.5, tolerance: 0 },
          points: 1.5,
          solution: r`On a $\theta(t)=20+60\mathrm{e}^{-kt}$. Pour $t=30$,
$$\theta(30)=20+60\mathrm{e}^{-30k}=20+60\left(\mathrm{e}^{-10k}\right)^{3}.$$
Or $\mathrm{e}^{-10k}=\dfrac12$, donc
$$\theta(30)=20+60\left(\frac12\right)^{3}=20+60\times\frac18=20+7{,}5=27{,}5.$$
Au bout de $30$ minutes, le corps est donc à la température exacte de
$$27{,}5\,^\circ\mathrm{C}.$$
Remarquons que chaque tranche de $10$ minutes divise par $2$ l'écart à la température de la pièce : $60$, puis $30$, puis $15$.`,
          skills: ["Puissances", "Modèle exponentiel", "Calcul exact"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $t\geqslant 0$, $\theta(t)>20$.`,
            r`$\displaystyle\lim_{t\to+\infty}\theta(t)=20$.`,
            r`L'écart $\theta(t)-20$ est divisé par $2$ toutes les $10$ minutes.`,
            r`Le corps atteint exactement $20\,^\circ\mathrm{C}$ au bout de $60$ minutes.`,
            r`La température $\theta(t)$ est une fonction affine décroissante de $t$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`On sait que $\theta(t)=20+60\mathrm{e}^{-kt}$ avec $k=\dfrac{\ln 2}{10}>0$.
- Pour tout $t\geqslant 0$, $60\mathrm{e}^{-kt}>0$, donc $\theta(t)>20$ : proposition 1 vraie.
- Comme $\mathrm{e}^{-kt}\to 0$ quand $t\to+\infty$ (car $-k<0$), on a $\theta(t)\to 20$ : proposition 2 vraie.
- Pour tout $t\geqslant 0$,
$$\theta(t+10)-20=60\mathrm{e}^{-k(t+10)}=60\mathrm{e}^{-kt}\mathrm{e}^{-10k}=\frac12\cdot 60\mathrm{e}^{-kt}=\frac12\bigl(\theta(t)-20\bigr)$$
car $\mathrm{e}^{-10k}=\dfrac12$. L'écart est bien divisé par $2$ toutes les $10$ minutes : proposition 3 vraie.
- D'après ce qui précède, $\theta(t)-20=\dfrac{60}{2^{t/10}}>0$ pour tout réel $t$ : la température n'atteint jamais $20\,^\circ\mathrm{C}$, elle s'en approche seulement. La proposition 4 est fausse.
- La fonction $\theta$ est de la forme $20+60\mathrm{e}^{-kt}$, ce n'est pas une fonction affine (sa dérivée $\theta'(t)=-60k\mathrm{e}^{-kt}$ n'est pas constante) : proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Modèle exponentiel", "Demi-vie", "Limite", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Méthode d'Euler et solution exacte",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'=2y+1$$
et la fonction $y$ solution de $(E)$ vérifiant la condition initiale $y(0)=0$. On souhaite approcher $y(1)$ par la méthode d'Euler avec le pas $h=\dfrac14$ sur l'intervalle $[0\,;\,1]$. On pose $x_k=\dfrac{k}{4}$ pour $k=0,1,2,3,4$ et on note $y_k$ les valeurs approchées obtenues par
$$y_0=0,\qquad y_{k+1}=y_k+h\bigl(2y_k+1\bigr)\quad (k=0,1,2,3).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre l'équation $(E)$ et donner l'expression exacte de $y(x)$ en fonction de $x$ (écrire par exemple \texttt{exp(2*x)} pour $\mathrm{e}^{2x}$).`,
          answer: { type: "expression", expected: "(exp(2*x)-1)/2", variable: "x" },
          points: 2.5,
          solution: r`L'équation $(E)$ s'écrit $y'=2y+1$, de la forme $y'=ay+b$ avec $a=2$ et $b=1$. Cherchons une solution particulière constante $y_p(x)=k$ : alors $0=2k+1$, donc $k=-\dfrac12$. Les solutions de l'équation homogène $y'=2y$ sont les fonctions $C\mathrm{e}^{2x}$, $C\in\mathbb{R}$. Ainsi les solutions de $(E)$ sont
$$y(x)=-\frac12+C\mathrm{e}^{2x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=0$ donne $-\dfrac12+C=0$, soit $C=\dfrac12$. Par conséquent,
$$y(x)=\frac12\mathrm{e}^{2x}-\frac12=\frac{\mathrm{e}^{2x}-1}{2}.$$
Vérification : $y'(x)=\mathrm{e}^{2x}$ et $2y(x)+1=\mathrm{e}^{2x}-1+1=\mathrm{e}^{2x}$. On a bien $y(0)=0$.`,
          skills: ["Équation y' = ay + b", "Condition initiale", "Expression d'une solution"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $y_1$, puis $y_2$. Donner la valeur exacte de $y_2$.`,
          answer: { type: "numeric", value: 0.625, tolerance: 0 },
          points: 2.5,
          solution: r`La formule d'itération est
$$y_{k+1}=y_k+\frac14\bigl(2y_k+1\bigr)=\frac32\,y_k+\frac14.$$
- Pour $k=0$ : $y_0=0$, donc
$$y_1=\frac32\times 0+\frac14=\frac14=0{,}25.$$
- Pour $k=1$ :
$$y_2=\frac32\,y_1+\frac14=\frac32\times\frac14+\frac14=\frac38+\frac28=\frac58=0{,}625.$$
On peut aussi vérifier directement : $y_1=0+\dfrac14(2\times 0+1)=\dfrac14$, puis $y_2=\dfrac14+\dfrac14\left(2\times\dfrac14+1\right)=\dfrac14+\dfrac14\times\dfrac32=\dfrac14+\dfrac38=\dfrac58$.

La valeur exacte de $y_2$ est donc
$$y_2=\frac58=0{,}625.$$`,
          skills: ["Méthode d'Euler", "Itération", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En poursuivant la méthode d'Euler, on peut montrer que $y_4=2{,}03125$. La solution exacte vérifie $y(1)=\dfrac{\mathrm{e}^{2}-1}{2}\approx 3{,}195$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$y_4=2{,}03125$.`,
            r`La ligne brisée d'Euler passe au-dessus de la courbe de la solution exacte sur $[0\,;\,1]$.`,
            r`Avec un pas $h=0{,}25$, la méthode d'Euler sous-estime $y(1)$.`,
            r`Si l'on remplace le pas $h=0{,}25$ par le pas $h=0{,}125$, l'approximation de $y(1)$ est en général plus précise.`,
            r`La méthode d'Euler donne la valeur exacte car l'équation est linéaire.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.5,
          solution: r`Poursuivons les calculs : $y_3=\dfrac32\times\dfrac58+\dfrac14=\dfrac{15}{16}+\dfrac{4}{16}=\dfrac{19}{16}=1{,}1875$, puis
$$y_4=\frac32\times\frac{19}{16}+\frac14=\frac{57}{32}+\frac{8}{32}=\frac{65}{32}=2{,}03125.$$
La proposition 1 est donc vraie.

La solution exacte $y(x)=\dfrac{\mathrm{e}^{2x}-1}{2}$ vérifie $y''(x)=2\mathrm{e}^{2x}>0$ : elle est convexe sur $[0\,;\,1]$. Sa courbe est donc au-dessus de chacune de ses tangentes. Or la méthode d'Euler, pour $y'=2y+1$, remplace la courbe par des segments tangents successifs situés sous la courbe (le second membre est croissant en $y$). Ainsi la ligne brisée d'Euler passe sous la courbe : la proposition 2 est fausse, et $y_4=2{,}03125<y(1)\approx 3{,}195$ : la méthode sous-estime $y(1)$, la proposition 3 est vraie.

La méthode d'Euler est une méthode d'ordre $1$ : diviser le pas par $2$ divise approximativement l'erreur par $2$. Avec $h=0{,}125$, on effectue $8$ pas au lieu de $4$ et l'approximation est en général plus précise : proposition 4 vraie.

Enfin, la méthode d'Euler est une méthode numérique approchée : même pour une équation linéaire, elle ne fournit pas la valeur exacte (on obtient ici $2{,}03125$ au lieu de $3{,}195$). La proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Méthode d'Euler", "Convexité", "Erreur d'approximation", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
