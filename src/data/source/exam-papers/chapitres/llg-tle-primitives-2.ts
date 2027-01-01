import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Primitives n°2.
 * Primitive trigonométrique et logarithmique avec condition initiale,
 * formes composées u'/u², u'/√u et u'u^n, synthèse sur les primitives.
 */
const exam: Exam = {
  id: "llg-tle-primitives-2",
  levelId: "terminale",
  chapterId: "tle-primitives",
  title: "Devoir type LLG / Henry-IV — Primitives (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : primitive mêlant trigonométrie et logarithme avec condition initiale, formes composées u'/u², u'/√u et u'u^n, synthèse et vérifications par dérivation. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Primitives",
    "Formes composées",
    "Trigonométrie",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Primitive trigonométrique et logarithmique",
      statement: r`On considère la fonction $f$ définie sur $]0\,;\,+\infty[$ par
$$f(x)=\cos x-2\sin x+\frac{1}{x}.$$
L'objectif est de vérifier qu'une fonction proposée est une primitive de $f$, puis de déterminer la primitive de $f$ vérifiant une condition initiale et quelques valeurs associées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $F_0(x)=\sin x+2\cos x+\ln x$ pour $x\in]0\,;\,+\infty[$. Montrer que $F_0$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $F_0'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "cos(x)-2*sin(x)+1/x" },
          points: 1.5,
          solution: r`La fonction $F_0$ est définie sur $]0\,;\,+\infty[$ comme somme des fonctions $x\mapsto\sin x$, $x\mapsto 2\cos x$ et $x\mapsto\ln x$. Les deux premières sont dérivables sur $\mathbb{R}$, la troisième sur $]0\,;\,+\infty[$ : $F_0$ est donc dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$F_0'(x)=\cos x+2\times(-\sin x)+\frac{1}{x}=\cos x-2\sin x+\frac{1}{x}.$$
On reconnaît l'expression de $f(x)$. Ainsi, $F_0'(x)=f(x)$ pour tout $x>0$ : la fonction $F_0$ est une primitive de $f$ sur $]0\,;\,+\infty[$. L'expression demandée est
$$F_0'(x)=\cos x-2\sin x+\frac{1}{x}.$$`,
          skills: ["Primitive", "Dérivation", "Trigonométrie", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ telle que $F\left(\dfrac{\pi}{2}\right)=1$.`,
          answer: { type: "expression", expected: "sin(x)+2*cos(x)+ln(x)-ln(pi/2)" },
          points: 1.75,
          solution: r`La fonction $f$ est continue sur $]0\,;\,+\infty[$, donc elle y admet des primitives. D'après la question 1, $F_0(x)=\sin x+2\cos x+\ln x$ en est une. Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante, donc les primitives de $f$ sur $]0\,;\,+\infty[$ sont les fonctions
$$x\longmapsto \sin x+2\cos x+\ln x+k,\qquad k\in\mathbb{R}.$$
La condition initiale $F\left(\dfrac{\pi}{2}\right)=1$ donne
$$F\left(\frac{\pi}{2}\right)=\sin\frac{\pi}{2}+2\cos\frac{\pi}{2}+\ln\frac{\pi}{2}+k=1+0+\ln\frac{\pi}{2}+k.$$
Donc $1+\ln\dfrac{\pi}{2}+k=1$, d'où $k=-\ln\dfrac{\pi}{2}$. Ainsi, pour tout $x>0$,
$$F(x)=\sin x+2\cos x+\ln x-\ln\frac{\pi}{2}.$$
On peut aussi écrire $F(x)=\sin x+2\cos x+\ln\left(\dfrac{2x}{\pi}\right)$. Contrôle : $F'(x)=\cos x-2\sin x+\dfrac{1}{x}=f(x)$ et $F\left(\dfrac{\pi}{2}\right)=1+0+\ln\dfrac{\pi}{2}-\ln\dfrac{\pi}{2}=1$.`,
          skills: ["Primitive", "Condition initiale", "Famille de primitives", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 2, calculer la valeur exacte de $F(1)$.`,
          answer: { type: "numeric", value: Math.sin(1) + 2 * Math.cos(1) - Math.log(Math.PI / 2) },
          points: 1.5,
          solution: r`D'après la question 2,
$$F(x)=\sin x+2\cos x+\ln x-\ln\frac{\pi}{2}.$$
En $x=1$, puisque $\ln 1=0$ :
$$F(1)=\sin 1+2\cos 1+\ln 1-\ln\frac{\pi}{2}=\sin 1+2\cos 1-\ln\frac{\pi}{2}.$$
La valeur exacte demandée est donc
$$F(1)=\sin 1+2\cos 1-\ln\frac{\pi}{2}.$$
Numériquement, $\sin 1\approx 0{,}8415$, $2\cos 1\approx 1{,}0806$ et $\ln\dfrac{\pi}{2}\approx 0{,}4516$, d'où $F(1)\approx 1{,}4705$. On peut contrôler la cohérence : sur $[1\,;\,\pi/2]$ (avec $1<\pi/2$), on a $f'(x)=-\sin x-2\cos x-\dfrac{1}{x^2}<0$ et $f(1)=\cos 1-2\sin 1+1\approx -0{,}1426<0$, donc $f<0$ sur $[1\,;\,\pi/2]$. Ainsi $F$ est décroissante sur $[1\,;\,\pi/2]$ et $F(1)>F\left(\dfrac{\pi}{2}\right)=1$, ce qui est bien cohérent avec $F(1)\approx 1{,}4705$.`,
          skills: ["Primitive", "Logarithme", "Calcul de valeur", "Trigonométrie"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\longmapsto \sin x+2\cos x+\ln x$ est une primitive de $f$ sur $]0\,;\,+\infty[$.`,
            r`La fonction $f$ admet une unique primitive sur $]0\,;\,+\infty[$.`,
            r`La primitive $F$ de $f$ telle que $F\left(\dfrac{\pi}{2}\right)=1$ est $x\longmapsto \sin x+2\cos x+\ln x-\ln\dfrac{\pi}{2}$.`,
            r`La fonction $x\longmapsto \sin x-2\cos x+\ln x$ est une primitive de $f$ sur $]0\,;\,+\infty[$.`,
            r`$F(1)=1$.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2,
          solution: r`**Proposition 1.** C'est le résultat de la question 1 : $F_0'(x)=f(x)$. La proposition est vraie.

**Proposition 2.** Si $F_0$ est une primitive de $f$, alors $F_0+1$, $F_0-2$, etc. en sont aussi, car la dérivée d'une constante est nulle. $f$ admet donc une infinité de primitives sur $]0\,;\,+\infty[$ : la proposition est fausse.

**Proposition 3.** C'est exactement la fonction trouvée à la question 2 : elle est de la forme $F_0+k$ avec $k=-\ln\dfrac{\pi}{2}$, donc c'est une primitive de $f$, et elle vérifie $F\left(\dfrac{\pi}{2}\right)=1+\ln\dfrac{\pi}{2}-\ln\dfrac{\pi}{2}=1$. La proposition est vraie.

**Proposition 4.** Dérivons $x\mapsto\sin x-2\cos x+\ln x$ : on obtient
$$\cos x+2\sin x+\frac{1}{x},$$
car $(-2\cos x)'=2\sin x$. Ce n'est pas $f(x)=\cos x-2\sin x+\dfrac{1}{x}$ (les signes des termes en $\sin x$ et $\cos x$ sont différents). La proposition est fausse.

**Proposition 5.** D'après la question 3, $F(1)=\sin 1+2\cos 1-\ln\dfrac{\pi}{2}\approx 1{,}4705\neq 1$. La proposition est fausse.

Les propositions vraies sont les propositions 1 et 3 (indices 0 et 2).`,
          skills: ["Primitive", "Famille de primitives", "Vérification par dérivation", "Condition initiale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Formes composées u'/u², u'/√u et u'u^n",
      statement: r`Dans cet exercice, on cherche une primitive de trois fonctions en reconnaissant une forme composée :
- $f(x)=\dfrac{2x+1}{(x^2+x+3)^2}$ sur $\mathbb{R}$ ;
- $g(x)=\dfrac{2x+2}{\sqrt{x^2+2x+3}}$ sur $\mathbb{R}$ ;
- $h(x)=(2x+1)(x^2+x+2)^4$ sur $\mathbb{R}$.

Pour chaque fonction, on précise la condition initiale qui détermine la constante.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "-1/(x^2+x+3)+1/3" },
          points: 1.75,
          solution: r`Posons $u(x)=x^2+x+3$. La fonction $u$ est dérivable sur $\mathbb{R}$ et $u'(x)=2x+1$. De plus, $u(x)>0$ pour tout réel $x$ : en effet son discriminant vaut $1-12=-11<0$ et son coefficient dominant est $1>0$. Ainsi $u$ ne s'annule pas sur $\mathbb{R}$, donc
$$f(x)=\frac{2x+1}{(x^2+x+3)^2}=\frac{u'(x)}{u(x)^2}.$$
Or la forme $\dfrac{u'}{u^2}=-\dfrac{u'}{u^2}$ a pour primitive $-\dfrac{1}{u}$, puisque
$$\left(-\frac{1}{u}\right)'=\frac{u'}{u^2}.$$
Une primitive de $f$ sur $\mathbb{R}$ est donc $F_0(x)=-\dfrac{1}{x^2+x+3}$. Les primitives de $f$ sont $F_0+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$-\frac{1}{0+0+3}+k=0\iff -\frac{1}{3}+k=0\iff k=\frac{1}{3}.$$
Ainsi, pour tout réel $x$,
$$F(x)=-\frac{1}{x^2+x+3}+\frac{1}{3}.$$
Contrôle : $F'(x)=\dfrac{2x+1}{(x^2+x+3)^2}=f(x)$ et $F(0)=-\dfrac{1}{3}+\dfrac{1}{3}=0$.`,
          skills: ["Forme u'/u²", "Primitive", "Condition initiale", "Trinôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $G$ de $g$ sur $\mathbb{R}$ telle que $G(0)=0$.`,
          answer: { type: "expression", expected: "2*sqrt(x^2+2*x+3)-2*sqrt(3)" },
          points: 1.75,
          solution: r`Posons $u(x)=x^2+2x+3=(x+1)^2+2$. La fonction $u$ est dérivable sur $\mathbb{R}$, $u'(x)=2x+2$ et, pour tout réel $x$, $u(x)\geqslant 2>0$. On peut donc écrire
$$g(x)=\frac{2x+2}{\sqrt{x^2+2x+3}}=\frac{u'(x)}{\sqrt{u(x)}}.$$
La forme $\dfrac{u'}{\sqrt{u}}$ a pour primitive $2\sqrt{u}$, car
$$\left(2\sqrt{u}\right)'=2\times\frac{u'}{2\sqrt{u}}=\frac{u'}{\sqrt{u}}.$$
Une primitive de $g$ sur $\mathbb{R}$ est donc $G_0(x)=2\sqrt{x^2+2x+3}$. Les primitives de $g$ sont $G_0+k$, $k\in\mathbb{R}$. La condition $G(0)=0$ donne
$$2\sqrt{3}+k=0\iff k=-2\sqrt{3}.$$
Ainsi, pour tout réel $x$,
$$G(x)=2\sqrt{x^2+2x+3}-2\sqrt{3}.$$
Contrôle : $G'(x)=2\times\dfrac{2x+2}{2\sqrt{x^2+2x+3}}=\dfrac{2x+2}{\sqrt{x^2+2x+3}}=g(x)$ et $G(0)=2\sqrt{3}-2\sqrt{3}=0$.`,
          skills: ["Forme u'/√u", "Primitive", "Condition initiale", "Racine carrée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $H$ de $h$ sur $\mathbb{R}$ telle que $H(0)=0$.`,
          answer: { type: "expression", expected: "(x^2+x+2)^5/5-32/5" },
          points: 1.75,
          solution: r`Posons $v(x)=x^2+x+2$. La fonction $v$ est dérivable sur $\mathbb{R}$ et $v'(x)=2x+1$. On reconnaît
$$h(x)=(2x+1)(x^2+x+2)^4=v'(x)\,v(x)^4.$$
La forme $u'u^n$ (avec $n=4$) a pour primitive $\dfrac{u^{n+1}}{n+1}=\dfrac{u^5}{5}$. Une primitive de $h$ sur $\mathbb{R}$ est donc
$$H_0(x)=\frac{(x^2+x+2)^5}{5}.$$
Les primitives de $h$ sont $H_0+k$, $k\in\mathbb{R}$. La condition $H(0)=0$ donne
$$\frac{(0+0+2)^5}{5}+k=0\iff \frac{32}{5}+k=0\iff k=-\frac{32}{5}.$$
Ainsi, pour tout réel $x$,
$$H(x)=\frac{(x^2+x+2)^5}{5}-\frac{32}{5}.$$
Contrôle : $H'(x)=\dfrac{1}{5}\times 5(x^2+x+2)^4\times(2x+1)=(2x+1)(x^2+x+2)^4=h(x)$ et $H(0)=\dfrac{32}{5}-\dfrac{32}{5}=0$.`,
          skills: ["Forme u'u^n", "Primitive", "Condition initiale", "Puissance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\longmapsto -\dfrac{1}{x^2+x+3}$ est une primitive de $f$ sur $\mathbb{R}$.`,
            r`La fonction $x\longmapsto 2\sqrt{x^2+2x+3}$ est une primitive de $g$ sur $\mathbb{R}$.`,
            r`La fonction $x\longmapsto \dfrac{(x^2+x+2)^5}{5}$ est l'unique primitive de $h$ sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $x^2+x+3>0$.`,
            r`La primitive de $g$ qui s'annule en $0$ est $x\longmapsto 2\sqrt{x^2+2x+3}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`**Proposition 1.** La dérivée de $x\mapsto-\dfrac{1}{x^2+x+3}$ vaut $\dfrac{2x+1}{(x^2+x+3)^2}=f(x)$. C'est donc une primitive de $f$ sur $\mathbb{R}$. La proposition est vraie.

**Proposition 2.** La dérivée de $x\mapsto 2\sqrt{x^2+2x+3}$ vaut $\dfrac{2x+2}{\sqrt{x^2+2x+3}}=g(x)$. C'est une primitive de $g$ sur $\mathbb{R}$. La proposition est vraie.

**Proposition 3.** $x\mapsto\dfrac{(x^2+x+2)^5}{5}$ est une primitive de $h$, mais elle n'est pas unique : par exemple $H_0+1$ ou $H_0-3$ en sont aussi. La proposition est fausse.

**Proposition 4.** Le discriminant de $x^2+x+3$ vaut $\Delta=1^2-4\times 1\times 3=-11<0$ et le coefficient dominant est $1>0$, donc $x^2+x+3>0$ pour tout réel $x$. La proposition est vraie.

**Proposition 5.** En $x=0$, $2\sqrt{0+0+3}=2\sqrt{3}\neq 0$ : cette fonction ne s'annule pas en $0$. La primitive de $g$ qui s'annule en $0$ est celle trouvée à la question 2, $x\mapsto 2\sqrt{x^2+2x+3}-2\sqrt{3}$. La proposition est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Primitive", "Vérification par dérivation", "Condition initiale", "Signe d'un trinôme"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Synthèse : forme u'/u et condition initiale",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\frac{x+1}{x^2+2x+5}.$$
On note $u(x)=x^2+2x+5$. L'objectif est de déterminer une primitive de $f$ vérifiant une condition initiale, de calculer une valeur remarquable et d'analyser la famille des primitives.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $u(x)>0$ pour tout réel $x$, puis déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(-1)=0$.`,
          answer: { type: "expression", expected: "ln(x^2+2*x+5)/2-ln(2)" },
          points: 2,
          solution: r`Étudions le signe de $u(x)=x^2+2x+5$. Son discriminant vaut
$$\Delta=2^2-4\times 1\times 5=4-20=-16<0$$
et son coefficient dominant est $1>0$, donc $u(x)>0$ pour tout réel $x$ (on peut aussi écrire $u(x)=(x+1)^2+4\geqslant 4>0$). La fonction $x\mapsto\ln u(x)$ est donc bien définie et dérivable sur $\mathbb{R}$.

On a $u'(x)=2x+2=2(x+1)$, d'où
$$f(x)=\frac{x+1}{x^2+2x+5}=\frac{1}{2}\times\frac{2x+2}{x^2+2x+5}=\frac{1}{2}\cdot\frac{u'(x)}{u(x)}.$$
La forme $\dfrac{u'}{u}$ (avec $u>0$) a pour primitive $\ln u$. Une primitive de $f$ sur $\mathbb{R}$ est donc $F_0(x)=\dfrac{1}{2}\ln(x^2+2x+5)$. Les primitives de $f$ sont $F_0+k$, $k\in\mathbb{R}$. La condition $F(-1)=0$ donne
$$F(-1)=\frac{1}{2}\ln\bigl((-1)^2+2\times(-1)+5\bigr)+k=\frac{1}{2}\ln 4+k=\ln 2+k.$$
Donc $\ln 2+k=0$, soit $k=-\ln 2$. Ainsi, pour tout réel $x$,
$$F(x)=\frac{1}{2}\ln(x^2+2x+5)-\ln 2=\frac{1}{2}\ln\left(\frac{x^2+2x+5}{4}\right).$$
Contrôle : $F'(x)=\dfrac{1}{2}\times\dfrac{2x+2}{x^2+2x+5}=\dfrac{x+1}{x^2+2x+5}=f(x)$ et $F(-1)=\dfrac{1}{2}\ln 4-\ln 2=\ln 2-\ln 2=0$.`,
          skills: ["Forme u'/u", "Primitive", "Condition initiale", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 1, calculer la valeur exacte de $F(1)$.`,
          answer: { type: "numeric", value: Math.log(2) / 2 },
          points: 1.5,
          solution: r`D'après la question 1, $F(x)=\dfrac{1}{2}\ln(x^2+2x+5)-\ln 2$. En $x=1$ :
$$F(1)=\frac{1}{2}\ln(1+2+5)-\ln 2=\frac{1}{2}\ln 8-\ln 2.$$
Or $\ln 8=\ln(2^3)=3\ln 2$, donc
$$F(1)=\frac{3}{2}\ln 2-\ln 2=\frac{1}{2}\ln 2=\ln\sqrt{2}.$$
La valeur exacte demandée est donc
$$F(1)=\frac{\ln 2}{2}\approx 0{,}3466.$$
Contrôle : en utilisant l'autre écriture, $F(1)=\dfrac{1}{2}\ln\left(\dfrac{8}{4}\right)=\dfrac{1}{2}\ln 2$.`,
          skills: ["Primitive", "Logarithme", "Calcul de valeur", "Propriétés de ln"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Toute primitive de $f$ sur $\mathbb{R}$ est de la forme $x\longmapsto \dfrac{1}{2}\ln(x^2+2x+5)+k$, avec $k\in\mathbb{R}$.`,
            r`La primitive de $f$ qui s'annule en $-1$ est $x\longmapsto \ln\left(\dfrac{x^2+2x+5}{2}\right)$.`,
            r`La fonction $F$ admet un minimum sur $\mathbb{R}$, atteint en $x=-1$ et égal à $0$.`,
            r`La fonction $x\longmapsto \ln(x^2+2x+5)$ est une primitive de $2f$ sur $\mathbb{R}$.`,
            r`La primitive de $f$ qui s'annule en $0$ est $x\longmapsto \dfrac{1}{2}\ln(x^2+2x+5)$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.5,
          solution: r`**Proposition 1.** On a établi à la question 1 que $F_0(x)=\dfrac{1}{2}\ln(x^2+2x+5)$ est une primitive de $f$ sur $\mathbb{R}$, et toute primitive s'en déduit par ajout d'une constante. La proposition est vraie.

**Proposition 2.** Dérivons $x\mapsto\ln\left(\dfrac{x^2+2x+5}{2}\right)$ : on obtient $\dfrac{2x+2}{x^2+2x+5}=2f(x)$, et non $f(x)$. De plus, cette fonction vaut $\ln\dfrac{4}{2}=\ln 2\neq 0$ en $x=-1$. La proposition est fausse.

**Proposition 3.** Pour tout réel $x$, $f(x)$ a le signe de $x+1$ (le dénominateur $x^2+2x+5$ est strictement positif). Donc $F$ est strictement décroissante sur $]-\infty\,;\,-1]$ et strictement croissante sur $[-1\,;\,+\infty[$. Elle admet donc un minimum en $x=-1$, qui vaut $F(-1)=0$ d'après la question 1. (On retrouve aussi $F(x)=\dfrac{1}{2}\ln\left(\dfrac{(x+1)^2+4}{4}\right)\geqslant\dfrac{1}{2}\ln 1=0$.) La proposition est vraie.

**Proposition 4.** Pour tout réel $x$,
$$\bigl(\ln(x^2+2x+5)\bigr)'=\frac{2x+2}{x^2+2x+5}=2\times\frac{x+1}{x^2+2x+5}=2f(x).$$
Donc $x\mapsto\ln(x^2+2x+5)$ est une primitive de $2f$ sur $\mathbb{R}$. La proposition est vraie.

**Proposition 5.** Cette fonction est bien une primitive de $f$, mais en $x=0$ elle vaut $\dfrac{1}{2}\ln 5\neq 0$ : ce n'est pas la primitive qui s'annule en $0$ (celle-ci est $\dfrac{1}{2}\ln(x^2+2x+5)-\dfrac{1}{2}\ln 5$). La proposition est fausse.

Les propositions vraies sont les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Famille de primitives", "Vérification par dérivation", "Minimum", "Logarithme"],
        },
      ],
    },
  ],
};

export default exam;
