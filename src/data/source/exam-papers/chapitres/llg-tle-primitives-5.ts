import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Primitives n°5.
 * Défi : parité d'une primitive, formes composées trigonométriques,
 * paramètres dans une primitive exponentielle, question pour aller plus loin
 * sur F(x) = ln(x + sqrt(x^2 + 1)) et limite de F(x) - ln x.
 */
const exam: Exam = {
  id: "llg-tle-primitives-5",
  levelId: "terminale",
  chapterId: "tle-primitives",
  title: "Devoir type LLG / Henry-IV — Primitives (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : parité d'une primitive, formes composées trigonométriques et racine carrée, détermination de paramètres dans une primitive exponentielle, question pour aller plus loin sur ln de x plus racine de x carré plus 1 et limite de F moins ln. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Primitives",
    "Trigonométrie",
    "Logarithme",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Parité d'une primitive et forme u'e^u",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x\,\mathrm{e}^{-x^2}.$$
On note $F$ l'unique primitive de $f$ sur $\mathbb{R}$ telle que $F(0)=0$. L'objectif est de déterminer $F$, d'étudier sa parité et de vérifier quelques propriétés de $f$ et de $F$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est continue sur $\mathbb{R}$ et déterminer l'expression de $F(x)$ en fonction de $x$, où $F$ est la primitive de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "(1-exp(-x^2))/2" },
          points: 1.5,
          solution: r`La fonction $x\mapsto -x^2$ est dérivable (donc continue) sur $\mathbb{R}$, la fonction exponentielle est continue sur $\mathbb{R}$ et $x\mapsto x$ est continue sur $\mathbb{R}$. Par produit et composition, $f$ est continue sur $\mathbb{R}$ : elle y admet des primitives.

Posons $u(x)=-x^2$. Alors $u'(x)=-2x$, donc
$$f(x)=x\,\mathrm{e}^{-x^2}=-\frac{1}{2}\,u'(x)\,\mathrm{e}^{u(x)}.$$
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$, donc une primitive de $f$ sur $\mathbb{R}$ est
$$F_0(x)=-\frac{1}{2}\mathrm{e}^{-x^2}.$$
Les primitives de $f$ sont $F_0+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$F(0)=-\frac{1}{2}\mathrm{e}^{0}+k=-\frac{1}{2}+k=0\iff k=\frac{1}{2}.$$
Ainsi, pour tout réel $x$,
$$F(x)=\frac{1}{2}-\frac{1}{2}\mathrm{e}^{-x^2}=\frac{1-\mathrm{e}^{-x^2}}{2}.$$
Contrôle : $F'(x)=0-\dfrac{1}{2}\times(-2x)\mathrm{e}^{-x^2}=x\,\mathrm{e}^{-x^2}=f(x)$ et $F(0)=\dfrac{1-1}{2}=0$.`,
          skills: ["Forme u'e^u", "Primitive", "Condition initiale", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 1, calculer la valeur exacte de $F(1)$.`,
          answer: { type: "numeric", value: (1 - Math.exp(-1)) / 2 },
          points: 1.5,
          solution: r`D'après la question 1, $F(x)=\dfrac{1-\mathrm{e}^{-x^2}}{2}$. En $x=1$ :
$$F(1)=\frac{1-\mathrm{e}^{-1}}{2}=\frac{1-\frac{1}{\mathrm{e}}}{2}.$$
La valeur exacte demandée est donc
$$F(1)=\frac{1-\mathrm{e}^{-1}}{2}\approx\frac{1-0{,}3679}{2}\approx 0{,}3161.$$
Contrôle : $F(0)=0$ et, pour $x\geqslant 0$, $f(x)=x\,\mathrm{e}^{-x^2}\geqslant 0$, donc $F$ est croissante sur $[0\,;\,+\infty[$ et $F(1)>F(0)=0$. De plus $F(x)<\dfrac{1}{2}$ pour tout réel $x$ car $\mathrm{e}^{-x^2}>0$.`,
          skills: ["Primitive", "Exponentielle", "Calcul de valeur", "Valeur exacte"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $f(-x)=-f(x)$ : la fonction $f$ est impaire.`,
            r`Pour tout réel $x$, $F(-x)=F(x)$ : la fonction $F$ est paire.`,
            r`Pour tout réel $x$, $F(-x)=-F(x)$ : la fonction $F$ est impaire.`,
            r`Pour tout réel $x$, $F(x)\leqslant 0$.`,
            r`Pour tout réel $x$, $0\leqslant F(x)\leqslant \dfrac{1}{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`**Proposition 1.** Pour tout réel $x$,
$$f(-x)=(-x)\mathrm{e}^{-(-x)^2}=-x\,\mathrm{e}^{-x^2}=-f(x).$$
La fonction $f$ est donc impaire. La proposition est vraie.

**Propositions 2 et 3.** D'après la question 1, pour tout réel $x$,
$$F(-x)=\frac{1-\mathrm{e}^{-(-x)^2}}{2}=\frac{1-\mathrm{e}^{-x^2}}{2}=F(x).$$
La fonction $F$ est donc paire. On peut aussi le montrer sans expression : posons $G(x)=F(x)-F(-x)$. Alors $G$ est dérivable sur $\mathbb{R}$ et
$$G'(x)=F'(x)-\bigl(-F'(-x)\bigr)=f(x)+f(-x)=0,$$
car $f$ est impaire. Donc $G$ est constante sur $\mathbb{R}$ ; comme $G(0)=F(0)-F(0)=0$, on a $G(x)=0$ pour tout réel $x$, c'est-à-dire $F(-x)=F(x)$. La proposition 2 est vraie, la proposition 3 est fausse.

**Propositions 4 et 5.** Pour tout réel $x$, $x^2\geqslant 0$, donc $-x^2\leqslant 0$ et, la fonction exponentielle étant croissante, $0<\mathrm{e}^{-x^2}\leqslant \mathrm{e}^{0}=1$. Par conséquent
$$0\leqslant 1-\mathrm{e}^{-x^2}<1,$$
et en divisant par $2>0$ :
$$0\leqslant F(x)<\frac{1}{2}.$$
Ainsi $F(x)\geqslant 0$ pour tout réel $x$ : la proposition 4 est fausse et la proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Parité", "Primitive", "Encadrement", "Exponentielle", "Démonstration"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Formes composées trigonométriques et racine carrée",
      statement: r`On considère les fonctions $f$ et $g$ définies respectivement sur $\mathbb{R}$ et sur $\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$ par
$$f(x)=\frac{\sin x\cos x}{1+\sin^2 x}\qquad\text{et}\qquad g(x)=\frac{\cos x}{\sqrt{1+\sin x}}.$$
L'objectif est de déterminer une primitive de chacune de ces fonctions, puis de calculer une valeur remarquable de la primitive de $g$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $1+\sin^2 x>0$ pour tout réel $x$, puis déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "ln(1+sin(x)^2)/2" },
          points: 1.75,
          solution: r`Pour tout réel $x$, $\sin^2 x\geqslant 0$, donc $1+\sin^2 x\geqslant 1>0$ : la fonction $f$ est définie et continue sur $\mathbb{R}$.

Posons $u(x)=1+\sin^2 x$. La fonction $u$ est dérivable sur $\mathbb{R}$ et, en dérivant $\sin^2 x=(\sin x)^2$ :
$$u'(x)=2\sin x\cos x.$$
On peut donc écrire
$$f(x)=\frac{\sin x\cos x}{1+\sin^2 x}=\frac{1}{2}\times\frac{2\sin x\cos x}{1+\sin^2 x}=\frac{1}{2}\cdot\frac{u'(x)}{u(x)}.$$
Une primitive de $\dfrac{u'}{u}$ sur $\mathbb{R}$ (où $u>0$) est $\ln u$. Ainsi $F_0(x)=\dfrac{1}{2}\ln(1+\sin^2 x)$ est une primitive de $f$ sur $\mathbb{R}$. Les primitives de $f$ sont $F_0+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$F(0)=\frac{1}{2}\ln(1+\sin^2 0)+k=\frac{1}{2}\ln 1+k=k=0.$$
Ainsi, pour tout réel $x$,
$$F(x)=\frac{1}{2}\ln(1+\sin^2 x).$$
Contrôle : $F(0)=\dfrac{1}{2}\ln 1=0$ et $F'(x)=\dfrac{1}{2}\times\dfrac{2\sin x\cos x}{1+\sin^2 x}=\dfrac{\sin x\cos x}{1+\sin^2 x}=f(x)$.`,
          skills: ["Forme u'/u", "Primitive", "Condition initiale", "Trigonométrie", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $1+\sin x>0$ pour $x\in\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$, puis déterminer, en fonction de $x$, l'expression de la primitive $G$ de $g$ sur $\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$ telle que $G(0)=0$.`,
          answer: { type: "expression", expected: "2*sqrt(1+sin(x))-2" },
          points: 1.75,
          solution: r`Pour $x\in\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$, on a $-1<\sin x<1$, donc $0<1+\sin x<2$ : la fonction $g$ est bien définie et continue sur cet intervalle.

Posons $u(x)=1+\sin x$. Alors $u$ est dérivable sur $\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$, $u(x)>0$ et $u'(x)=\cos x$. On reconnaît
$$g(x)=\frac{\cos x}{\sqrt{1+\sin x}}=\frac{u'(x)}{\sqrt{u(x)}}.$$
La forme $\dfrac{u'}{\sqrt{u}}$ a pour primitive $2\sqrt{u}$, car
$$\left(2\sqrt{u}\right)'=2\times\frac{u'}{2\sqrt{u}}=\frac{u'}{\sqrt{u}}.$$
Donc $G_0(x)=2\sqrt{1+\sin x}$ est une primitive de $g$ sur $\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$. Les primitives de $g$ sont $G_0+k$, $k\in\mathbb{R}$. La condition $G(0)=0$ donne
$$G(0)=2\sqrt{1+\sin 0}+k=2\sqrt{1}+k=2+k=0\iff k=-2.$$
Ainsi, pour tout $x\in\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$,
$$G(x)=2\sqrt{1+\sin x}-2.$$
Contrôle : $G(0)=2-2=0$ et $G'(x)=2\times\dfrac{\cos x}{2\sqrt{1+\sin x}}=\dfrac{\cos x}{\sqrt{1+\sin x}}=g(x)$.`,
          skills: ["Forme u'/√u", "Primitive", "Condition initiale", "Trigonométrie", "Racine carrée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $G$ obtenue à la question 2, calculer la valeur exacte de $G\left(\dfrac{\pi}{6}\right)$.`,
          answer: { type: "numeric", value: Math.sqrt(6) - 2 },
          points: 1.5,
          solution: r`En $x=\dfrac{\pi}{6}$, on a $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, donc $1+\sin\dfrac{\pi}{6}=\dfrac{3}{2}$. Ainsi,
$$G\left(\frac{\pi}{6}\right)=2\sqrt{\frac{3}{2}}-2=2\times\frac{\sqrt{3}}{\sqrt{2}}-2=\sqrt{2}\sqrt{3}-2=\sqrt{6}-2.$$
En effet, $2\sqrt{\dfrac{3}{2}}=2\dfrac{\sqrt{3}\sqrt{2}}{2}=\sqrt{6}$. La valeur exacte demandée est donc
$$G\left(\frac{\pi}{6}\right)=\sqrt{6}-2\approx 2{,}4495-2=0{,}4495.$$
Contrôle : $G\left(\dfrac{\pi}{6}\right)\approx 0{,}4495>0=G(0)$, ce qui est cohérent avec le fait que $g(x)>0$ sur $\left[0\,;\,\dfrac{\pi}{6}\right]$ (le numérateur $\cos x$ et le dénominateur sont strictement positifs).`,
          skills: ["Primitive", "Trigonométrie", "Racine carrée", "Valeur exacte"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Détermination de paramètres dans une primitive exponentielle",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=(1-x)\mathrm{e}^{-x}.$$
Pour deux réels $a$ et $b$, on pose $F_{a,b}(x)=(a x+b)\mathrm{e}^{-x}$. L'objectif est de déterminer $a$ et $b$ pour que $F_{a,b}$ soit une primitive de $f$, puis d'étudier la primitive de $f$ qui vaut $1$ en $0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout réel $x$, $F_{a,b}'(x)=(-a x+a-b)\mathrm{e}^{-x}$, puis déterminer la valeur du réel $a$ pour que $F_{a,b}$ soit une primitive de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`La fonction $F_{a,b}:x\mapsto(ax+b)\mathrm{e}^{-x}$ est dérivable sur $\mathbb{R}$ comme produit de fonctions dérivables. Pour tout réel $x$, par la formule du produit :
$$F_{a,b}'(x)=a\,\mathrm{e}^{-x}+(a x+b)\times\bigl(-\mathrm{e}^{-x}\bigr)=\bigl(a-(a x+b)\bigr)\mathrm{e}^{-x}=(-a x+a-b)\mathrm{e}^{-x}.$$
Pour que $F_{a,b}$ soit une primitive de $f$, il faut et il suffit que $F_{a,b}'(x)=f(x)$ pour tout réel $x$, c'est-à-dire
$$(-a x+a-b)\mathrm{e}^{-x}=(1-x)\mathrm{e}^{-x}\qquad\text{pour tout réel }x.$$
Comme $\mathrm{e}^{-x}>0$ pour tout réel $x$, cette égalité équivaut à
$$-a x+a-b=1-x\qquad\text{pour tout réel }x.$$
En identifiant les coefficients des termes en $x$ (et la constante), on obtient le système
$$\begin{cases}-a=-1,\\ a-b=1.\end{cases}$$
La première équation donne $a=1$ (et la seconde donnera alors $b=0$). La valeur demandée est donc
$$a=1.$$`,
          skills: ["Primitive", "Dérivation", "Produit", "Identification", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire la valeur de $b$, puis l'expression, en fonction de $x$, de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=1$.`,
          answer: { type: "expression", expected: "x*exp(-x)+1" },
          points: 1.5,
          solution: r`Avec $a=1$, la seconde équation $a-b=1$ donne $1-b=1$, soit $b=0$. Ainsi, la fonction $F_{1,0}(x)=x\mathrm{e}^{-x}$ est une primitive de $f$ sur $\mathbb{R}$ : en effet, d'après la question 1,
$$F_{1,0}'(x)=(-x+1-0)\mathrm{e}^{-x}=(1-x)\mathrm{e}^{-x}=f(x).$$
Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions
$$x\longmapsto x\,\mathrm{e}^{-x}+k,\qquad k\in\mathbb{R}.$$
La condition $F(0)=1$ donne
$$F(0)=0\times\mathrm{e}^{0}+k=k=1.$$
Ainsi, pour tout réel $x$,
$$F(x)=x\,\mathrm{e}^{-x}+1.$$
Contrôle : $F(0)=0\times 1+1=1$ et, pour tout réel $x$,
$$F'(x)=1\times\mathrm{e}^{-x}+x\times\bigl(-\mathrm{e}^{-x}\bigr)+0=(1-x)\mathrm{e}^{-x}=f(x).$$
Remarquons que $(x+1)\mathrm{e}^{-x}$ n'est pas une primitive de $f$ : sa dérivée vaut $\mathrm{e}^{-x}-(x+1)\mathrm{e}^{-x}=-x\mathrm{e}^{-x}$.`,
          skills: ["Primitive", "Condition initiale", "Exponentielle", "Vérification par dérivation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 2, calculer la valeur exacte de $F(1)$.`,
          answer: { type: "numeric", value: 1 + Math.exp(-1) },
          points: 1.25,
          solution: r`D'après la question 2, $F(x)=x\,\mathrm{e}^{-x}+1$. En $x=1$ :
$$F(1)=1\times\mathrm{e}^{-1}+1=1+\mathrm{e}^{-1}.$$
La valeur exacte demandée est donc
$$F(1)=1+\frac{1}{\mathrm{e}}\approx 1{,}3679.$$
Contrôle : $F(0)=1$ et $f(x)=(1-x)\mathrm{e}^{-x}>0$ pour $x<1$, donc $F$ est croissante sur $(-\infty\,;\,1]$ et $F(1)>F(0)=1$, ce qui est bien cohérent.`,
          skills: ["Primitive", "Exponentielle", "Calcul de valeur", "Valeur exacte"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On admet que $\displaystyle\lim_{x\to+\infty}x\,\mathrm{e}^{-x}=0$.)`,
          options: [
            r`Pour tout réel $x$, $F'(x)=(1-x)\mathrm{e}^{-x}$.`,
            r`La fonction $F$ est strictement croissante sur $[1\,;\,+\infty[$.`,
            r`$F(0)=1$.`,
            r`Pour tout réel $x$, $F(x)>0$.`,
            r`$\displaystyle\lim_{x\to+\infty}F(x)=1$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1,
          solution: r`**Proposition 1.** $F$ est une primitive de $f$ sur $\mathbb{R}$, donc $F'(x)=f(x)=(1-x)\mathrm{e}^{-x}$ pour tout réel $x$. La proposition est vraie.

**Proposition 2.** Pour $x>1$, on a $1-x<0$ et $\mathrm{e}^{-x}>0$, donc $F'(x)=(1-x)\mathrm{e}^{-x}<0$. La fonction $F$ est strictement décroissante sur $[1\,;\,+\infty[$ (et non croissante). La proposition est fausse.

**Proposition 3.** D'après la question 2, $F(0)=1$. La proposition est vraie.

**Proposition 4.** $F(x)=x\,\mathrm{e}^{-x}+1$. Pour $x=-2$, on obtient $F(-2)=-2\mathrm{e}^{2}+1\approx -13{,}78<0$ : la proposition « $F(x)>0$ pour tout réel $x$ » est fausse. (Plus généralement, $F(x)<0$ dès que $x<-1$, car $x\mathrm{e}^{-x}+1<0\iff x+\mathrm{e}^{x}<0$ pour $x<0$.) La proposition est fausse.

**Proposition 5.** Par hypothèse, $\displaystyle\lim_{x\to+\infty}x\,\mathrm{e}^{-x}=0$, donc
$$\lim_{x\to+\infty}F(x)=\lim_{x\to+\infty}\left(x\,\mathrm{e}^{-x}+1\right)=0+1=1.$$
La proposition est vraie.

Les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Primitive", "Variations", "Limite", "Exponentielle", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : étude de ln(x + racine de x² + 1)",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\frac{1}{\sqrt{x^2+1}}$$
et la fonction $F_0$ définie sur $\mathbb{R}$ par
$$F_0(x)=\ln\left(x+\sqrt{x^2+1}\right).$$
On admet que $x+\sqrt{x^2+1}>0$ pour tout réel $x$ (car $\sqrt{x^2+1}>|x|$). L'objectif de ce dernier exercice, qui constitue la partie « pour aller plus loin » du devoir, est de vérifier que $F_0$ est une primitive de $f$, d'étudier ses symétries et ses variations, puis de déterminer la limite de $F_0(x)-\ln x$ quand $x$ tend vers $+\infty$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $F_0$ est dérivable sur $\mathbb{R}$ et donner l'expression de $F_0'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1/sqrt(x^2+1)" },
          points: 1.5,
          solution: r`La fonction $x\mapsto x+\sqrt{x^2+1}$ est dérivable sur $\mathbb{R}$ (somme de $x\mapsto x$ et de la composée $x\mapsto\sqrt{x^2+1}$, dérivable car $x^2+1>0$) et strictement positive sur $\mathbb{R}$. Par composition avec le logarithme, $F_0$ est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$F_0'(x)=\frac{1+\frac{x}{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}.$$
Mettons le numérateur au même dénominateur :
$$1+\frac{x}{\sqrt{x^2+1}}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}.$$
Comme $x+\sqrt{x^2+1}>0$, on peut simplifier :
$$F_0'(x)=\frac{\frac{x+\sqrt{x^2+1}}{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}.$$
Ainsi, pour tout réel $x$,
$$F_0'(x)=\frac{1}{\sqrt{x^2+1}}=f(x).$$
La fonction $F_0$ est donc une primitive de $f$ sur $\mathbb{R}$.`,
          skills: ["Primitive", "Dérivation", "Fonction composée", "Logarithme", "Racine carrée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $F_0(0)$, puis donner la valeur exacte de $F_0(1)$.`,
          answer: { type: "numeric", value: Math.log(1 + Math.SQRT2) },
          points: 1.25,
          solution: r`En $x=0$ :
$$F_0(0)=\ln\left(0+\sqrt{0^2+1}\right)=\ln 1=0.$$
En $x=1$ :
$$F_0(1)=\ln\left(1+\sqrt{1^2+1}\right)=\ln(1+\sqrt{2}).$$
La valeur exacte demandée est donc
$$F_0(1)=\ln(1+\sqrt{2})\approx\ln(2{,}4142)\approx 0{,}8814.$$
Contrôle : $F_0'(x)=f(x)>0$ pour tout réel $x$, donc $F_0$ est strictement croissante sur $\mathbb{R}$ et $F_0(1)>F_0(0)=0$, ce qui est bien cohérent.`,
          skills: ["Primitive", "Logarithme", "Racine carrée", "Calcul de valeur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $F_0$ est impaire.`,
            r`La fonction $F_0$ est strictement croissante sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $F_0(x)\geqslant 0$.`,
            r`$F_0(1)=\ln(1+\sqrt{2})$.`,
            r`La fonction $f$ admet une unique primitive sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.25,
          solution: r`**Proposition 1.** Pour tout réel $x$, en multipliant par l'expression conjuguée,
$$\sqrt{x^2+1}-x=\frac{\left(\sqrt{x^2+1}-x\right)\left(\sqrt{x^2+1}+x\right)}{\sqrt{x^2+1}+x}=\frac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\frac{1}{\sqrt{x^2+1}+x}.$$
Donc
$$F_0(-x)=\ln\left(\sqrt{x^2+1}-x\right)=\ln\left(\frac{1}{\sqrt{x^2+1}+x}\right)=-\ln\left(x+\sqrt{x^2+1}\right)=-F_0(x).$$
La fonction $F_0$ est impaire. (On pouvait aussi utiliser que $f$ est paire et que $F_0(0)=0$ : la primitive d'une fonction paire qui s'annule en $0$ est impaire.) La proposition est vraie.

**Proposition 2.** Pour tout réel $x$, $F_0'(x)=f(x)=\dfrac{1}{\sqrt{x^2+1}}>0$. La fonction $F_0$ est donc strictement croissante sur $\mathbb{R}$. La proposition est vraie.

**Proposition 3.** Fausse : $F_0$ est impaire et $F_0(1)>0$, donc $F_0(-1)=-F_0(1)=\ln(\sqrt{2}-1)\approx -0{,}8814<0$. La proposition est fausse.

**Proposition 4.** C'est le résultat de la question 2 : $F_0(1)=\ln(1+\sqrt{2})$. La proposition est vraie.

**Proposition 5.** $f$ est continue sur $\mathbb{R}$ donc admet des primitives sur $\mathbb{R}$, mais celles-ci diffèrent d'une constante : il y en a une infinité, pas une seule. La proposition est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Parité", "Primitive", "Variations", "Logarithme", "Démonstration"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Question pour aller plus loin. Déterminer la limite de $F_0(x)-\ln x$ quand $x$ tend vers $+\infty$, et donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: Math.log(2) },
          points: 1,
          solution: r`Pour $x>0$, factorisons par $x$ dans le logarithme :
$$F_0(x)=\ln\left(x+\sqrt{x^2+1}\right)=\ln\left(x\left(1+\sqrt{1+\frac{1}{x^2}}\right)\right)=\ln x+\ln\left(1+\sqrt{1+\frac{1}{x^2}}\right).$$
Ainsi, pour tout $x>0$,
$$F_0(x)-\ln x=\ln\left(1+\sqrt{1+\frac{1}{x^2}}\right).$$
Lorsque $x\to+\infty$, on a $\dfrac{1}{x^2}\to 0$, donc $\sqrt{1+\dfrac{1}{x^2}}\to 1$, puis
$$1+\sqrt{1+\frac{1}{x^2}}\longrightarrow 2.$$
Par continuité de la fonction $\ln$ en $2>0$, on en déduit
$$\lim_{x\to+\infty}\bigl(F_0(x)-\ln x\bigr)=\ln 2.$$
La valeur exacte de cette limite est donc
$$\ln 2\approx 0{,}6931.$$
Interprétation : pour $x$ grand, $F_0(x)\approx\ln x+\ln 2=\ln(2x)$, ce qui est cohérent avec $F_0(x)=\ln\left(x+\sqrt{x^2+1}\right)$ et $\sqrt{x^2+1}\approx x$ lorsque $x\to+\infty$.`,
          skills: ["Limite", "Logarithme", "Croissance comparée", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
