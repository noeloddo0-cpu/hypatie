import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Primitives n°1.
 * Primitives usuelles et condition initiale, formes composées u'u^n, u'/u, u'e^u,
 * QCM et multi de synthèse sur la notion de primitive.
 */
const exam: Exam = {
  id: "llg-tle-primitives-1",
  levelId: "terminale",
  chapterId: "tle-primitives",
  title: "Devoir type LLG / Henry-IV — Primitives (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : primitive vérifiée par dérivation et condition initiale, formes composées u'u^n, u'/u et u'e^u, synthèse sur la notion de primitive. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Primitives",
    "Formes composées",
    "Condition initiale",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Primitive d'une fonction et condition initiale",
      statement: r`On considère la fonction $f$ définie sur $]0\,;\,+\infty[$ par
$$f(x)=3x^2-4x+\frac{1}{x}.$$
L'objectif de l'exercice est de vérifier qu'une fonction proposée est une primitive de $f$, puis de déterminer la primitive de $f$ vérifiant une condition initiale donnée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $F_0(x)=x^3-2x^2+\ln x$ pour $x\in]0\,;\,+\infty[$. Montrer que $F_0$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $F_0'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3*x^2-4*x+1/x" },
          points: 1.5,
          solution: r`La fonction $F_0$ est définie sur $]0\,;\,+\infty[$ comme somme de la fonction polynôme $x\mapsto x^3-2x^2$ (dérivable sur $\mathbb{R}$) et de la fonction $x\mapsto\ln x$ (dérivable sur $]0\,;\,+\infty[$). Elle est donc dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$F_0'(x)=\frac{\mathrm{d}}{\mathrm{d}x}(x^3)-\frac{\mathrm{d}}{\mathrm{d}x}(2x^2)+\frac{\mathrm{d}}{\mathrm{d}x}(\ln x)=3x^2-4x+\frac{1}{x}.$$
On reconnaît l'expression de $f(x)$ : pour tout $x\in]0\,;\,+\infty[$,
$$F_0'(x)=f(x).$$
La fonction $F_0$ est donc une primitive de $f$ sur $]0\,;\,+\infty[$. L'expression demandée est
$$F_0'(x)=3x^2-4x+\frac{1}{x}.$$`,
          skills: ["Primitive", "Dérivation", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ telle que $F(1)=2$.`,
          answer: { type: "expression", expected: "x^3-2*x^2+ln(x)+3" },
          points: 1.75,
          solution: r`La fonction $f$ est continue sur l'intervalle $]0\,;\,+\infty[$ (elle y est dérivable), donc elle admet des primitives sur cet intervalle. D'après la question 1, $F_0(x)=x^3-2x^2+\ln x$ est une primitive de $f$.

Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante : les primitives de $f$ sur $]0\,;\,+\infty[$ sont donc exactement les fonctions
$$x\longmapsto x^3-2x^2+\ln x+k,\qquad k\in\mathbb{R}.$$
La condition initiale $F(1)=2$ donne
$$F(1)=1^3-2\times 1^2+\ln 1+k=1-2+0+k=-1+k.$$
On résout $-1+k=2$, ce qui donne $k=3$. Ainsi, pour tout $x\in]0\,;\,+\infty[$,
$$F(x)=x^3-2x^2+\ln x+3.$$
Contrôle : $F'(x)=3x^2-4x+\dfrac{1}{x}=f(x)$ et $F(1)=1-2+0+3=2$.`,
          skills: ["Primitive", "Condition initiale", "Famille de primitives"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question précédente, calculer la valeur exacte de $F(2)$.`,
          answer: { type: "numeric", value: 3 + Math.log(2) },
          points: 1.25,
          solution: r`D'après la question 2, $F(x)=x^3-2x^2+\ln x+3$. En $x=2$ :
$$F(2)=2^3-2\times 2^2+\ln 2+3=8-8+\ln 2+3=3+\ln 2.$$
La valeur exacte demandée est donc
$$F(2)=3+\ln 2\approx 3{,}693.$$
On peut vérifier la cohérence : écrivons $f(x)=\dfrac{3x^3-4x^2+1}{x}=\dfrac{(x-1)(3x^2-x-1)}{x}$. Pour $x\geqslant 1$, on a $x-1\geqslant 0$ et $3x^2-x-1\geqslant 3-1-1=1>0$, donc $f(x)\geqslant 0$, avec égalité seulement en $x=1$. Ainsi $F$ est strictement croissante sur $[1\,;\,2]$, et $F(1)=2<3+\ln 2=F(2)$.`,
          skills: ["Primitive", "Logarithme", "Calcul de valeur"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant les primitives de $f$ sur $]0\,;\,+\infty[$, lesquelles sont vraies ?`,
          options: [
            r`Toute primitive de $f$ sur $]0\,;\,+\infty[$ est de la forme $x\mapsto x^3-2x^2+\ln x+k$, avec $k\in\mathbb{R}$.`,
            r`La primitive de $f$ sur $]0\,;\,+\infty[$ qui s'annule en $1$ est $x\mapsto x^3-2x^2+\ln x+1$.`,
            r`La fonction $x\mapsto x^3-2x^2+\ln x+3$ est l'unique primitive de $f$ sur $]0\,;\,+\infty[$.`,
            r`La fonction $x\mapsto x^3-2x^2-\ln x$ est une primitive de $f$ sur $]0\,;\,+\infty[$.`,
            r`La fonction $f$ admet des primitives sur $]0\,;\,+\infty[$ parce qu'elle y est continue.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`**Proposition 1.** On sait que $F_0(x)=x^3-2x^2+\ln x$ est une primitive de $f$ sur $]0\,;\,+\infty[$. Si $G$ est une autre primitive de $f$, alors $(G-F_0)'=f-f=0$ sur l'intervalle $]0\,;\,+\infty[$, donc $G-F_0$ est constante : il existe $k\in\mathbb{R}$ tel que $G(x)=F_0(x)+k$. La proposition 1 est vraie.

**Proposition 2.** La primitive qui s'annule en $1$ vérifie $F(1)=0$, soit $1-2+0+k=0$, d'où $k=1$. C'est donc $x\mapsto x^3-2x^2+\ln x+1$. La proposition 2 est vraie.

**Proposition 3.** La fonction $x\mapsto x^3-2x^2+\ln x+3$ est une primitive de $f$, mais ce n'est pas la seule : par exemple $x\mapsto x^3-2x^2+\ln x$ en est une autre. La proposition 3 est fausse (une primitive n'est unique que si l'on impose une condition initiale).

**Proposition 4.** Dérivons $x\mapsto x^3-2x^2-\ln x$ : on obtient $3x^2-4x-\dfrac{1}{x}$, qui diffère de $f(x)$ par le signe du terme en $\dfrac{1}{x}$. Ce n'est donc pas une primitive de $f$. La proposition 4 est fausse.

**Proposition 5.** Toute fonction continue sur un intervalle admet des primitives sur cet intervalle. Or $f$ est dérivable, donc continue, sur $]0\,;\,+\infty[$ : la proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Primitive", "Famille de primitives", "Théorème d'existence", "Contrôle par dérivation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Formes composées u'u^n, u'/u et u'e^u",
      statement: r`Dans cet exercice, on cherche une primitive de trois fonctions en reconnaissant une forme composée :
- $f(x)=x(x^2+1)^3$ sur $\mathbb{R}$ ;
- $g(x)=\dfrac{2x+1}{x^2+x+1}$ sur $\mathbb{R}$ ;
- $h(x)=(2x+1)\mathrm{e}^{x^2+x}$ sur $\mathbb{R}$.

Pour chaque fonction, on précise la condition initiale qui fixe la constante.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "(x^2+1)^4/8-1/8" },
          points: 1.5,
          solution: r`Posons $u(x)=x^2+1$. Alors $u$ est dérivable sur $\mathbb{R}$, $u'(x)=2x$ et $u$ ne s'annule pas (car $u(x)\geqslant 1>0$). On écrit
$$f(x)=x(x^2+1)^3=\frac{1}{2}\times 2x\times(x^2+1)^3=\frac{1}{2}u'(x)u(x)^3.$$
La forme $u'u^n$ avec $n=3$ a pour primitive $\dfrac{u^{n+1}}{n+1}=\dfrac{u^4}{4}$. Une primitive de $f$ sur $\mathbb{R}$ est donc
$$F_0(x)=\frac{1}{2}\times\frac{(x^2+1)^4}{4}=\frac{(x^2+1)^4}{8}.$$
Les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $x\mapsto\dfrac{(x^2+1)^4}{8}+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$\frac{(0+1)^4}{8}+k=0\iff \frac{1}{8}+k=0\iff k=-\frac{1}{8}.$$
Ainsi,
$$F(x)=\frac{(x^2+1)^4}{8}-\frac{1}{8}.$$
Contrôle : $F'(x)=\dfrac{1}{8}\times 4(x^2+1)^3\times 2x=x(x^2+1)^3=f(x)$ et $F(0)=\dfrac{1}{8}-\dfrac{1}{8}=0$.`,
          skills: ["Forme u'u^n", "Primitive", "Condition initiale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $G$ de $g$ sur $\mathbb{R}$ telle que $G(0)=0$.`,
          answer: { type: "expression", expected: "ln(x^2+x+1)" },
          points: 1.75,
          solution: r`Posons $u(x)=x^2+x+1$. Alors $u$ est dérivable sur $\mathbb{R}$ et $u'(x)=2x+1$. Étudions le signe de $u(x)$ : son discriminant vaut $\Delta=1^2-4\times 1\times 1=-3<0$ et son coefficient dominant est $1>0$, donc $u(x)>0$ pour tout réel $x$. En particulier $u$ ne s'annule pas sur $\mathbb{R}$ et
$$g(x)=\frac{2x+1}{x^2+x+1}=\frac{u'(x)}{u(x)}.$$
Une primitive de $\dfrac{u'}{u}$ sur un intervalle où $u>0$ est $\ln u$. Ainsi, les primitives de $g$ sur $\mathbb{R}$ sont les fonctions
$$x\longmapsto \ln(x^2+x+1)+k,\qquad k\in\mathbb{R}.$$
La condition $G(0)=0$ donne
$$\ln(0^2+0+1)+k=\ln 1+k=0+k=0,$$
donc $k=0$. Ainsi,
$$G(x)=\ln(x^2+x+1).$$
Contrôle : $G'(x)=\dfrac{2x+1}{x^2+x+1}=g(x)$ et $G(0)=\ln 1=0$.`,
          skills: ["Forme u'/u", "Logarithme", "Condition initiale", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $H$ de $h$ sur $\mathbb{R}$ telle que $H(0)=0$.`,
          answer: { type: "expression", expected: "exp(x^2+x)-1" },
          points: 1.75,
          solution: r`Posons $v(x)=x^2+x$. Alors $v$ est dérivable sur $\mathbb{R}$ et $v'(x)=2x+1$. On reconnaît
$$h(x)=(2x+1)\mathrm{e}^{x^2+x}=v'(x)\mathrm{e}^{v(x)}.$$
La forme $u'\mathrm{e}^u$ a pour primitive $\mathrm{e}^u$. Les primitives de $h$ sur $\mathbb{R}$ sont donc les fonctions
$$x\longmapsto \mathrm{e}^{x^2+x}+k,\qquad k\in\mathbb{R}.$$
La condition $H(0)=0$ donne
$$\mathrm{e}^{0^2+0}+k=1+k=0\iff k=-1.$$
Ainsi,
$$H(x)=\mathrm{e}^{x^2+x}-1.$$
Contrôle : $H'(x)=(2x+1)\mathrm{e}^{x^2+x}=h(x)$ et $H(0)=\mathrm{e}^0-1=1-1=0$.`,
          skills: ["Forme u'e^u", "Exponentielle", "Condition initiale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide de l'expression de $H$ obtenue à la question 3, calculer la valeur exacte de $H(1)$.`,
          answer: { type: "numeric", value: Math.exp(2) - 1 },
          points: 1.5,
          solution: r`D'après la question 3, $H(x)=\mathrm{e}^{x^2+x}-1$. En $x=1$ :
$$H(1)=\mathrm{e}^{1^2+1}-1=\mathrm{e}^2-1.$$
La valeur exacte demandée est donc
$$H(1)=\mathrm{e}^2-1\approx 6{,}389.$$
On peut vérifier la cohérence : pour $x\geqslant 0$, $h(x)=(2x+1)\mathrm{e}^{x^2+x}>0$, donc $H$ est strictement croissante sur $[0\,;\,1]$ et $H(1)>H(0)=0$.`,
          skills: ["Exponentielle", "Primitive", "Calcul de valeur"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Synthèse : reconnaître une primitive et vérifier",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\frac{3x-1}{3x^2-2x+5}.$$
On note $u(x)=3x^2-2x+5$. L'objectif est d'identifier une primitive de $f$ parmi plusieurs expressions proposées, puis d'étudier la famille des primitives de $f$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les fonctions suivantes, laquelle est une primitive de $f$ sur $\mathbb{R}$ ?`,
          options: [
            r`$x\longmapsto \dfrac{1}{2}\ln(3x^2-2x+5)$`,
            r`$x\longmapsto \ln(3x^2-2x+5)$`,
            r`$x\longmapsto 2\ln(3x^2-2x+5)$`,
            r`$x\longmapsto \dfrac{1}{2}\ln\bigl((3x-1)^2\bigr)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`Commençons par vérifier que $u(x)=3x^2-2x+5$ est strictement positif sur $\mathbb{R}$. Son discriminant vaut
$$\Delta=(-2)^2-4\times 3\times 5=4-60=-56<0$$
et son coefficient dominant est $3>0$, donc $u(x)>0$ pour tout réel $x$. En particulier, $x\mapsto\ln(3x^2-2x+5)$ est bien définie et dérivable sur $\mathbb{R}$.

On a $u'(x)=6x-2=2(3x-1)$, donc
$$f(x)=\frac{3x-1}{3x^2-2x+5}=\frac{u'(x)/2}{u(x)}=\frac{1}{2}\cdot\frac{u'(x)}{u(x)}.$$
Une primitive de $\dfrac{u'}{u}$ sur $\mathbb{R}$ (où $u>0$) est $\ln u$. Ainsi, $x\mapsto\dfrac{1}{2}\ln(3x^2-2x+5)$ est une primitive de $f$ : la bonne réponse est la première proposition (indice 0).

Vérification par dérivation : pour tout réel $x$,
$$\left(\frac{1}{2}\ln(3x^2-2x+5)\right)'=\frac{1}{2}\times\frac{6x-2}{3x^2-2x+5}=\frac{3x-1}{3x^2-2x+5}=f(x).$$
Les autres propositions sont fausses :
- $x\mapsto\ln(3x^2-2x+5)$ a pour dérivée $\dfrac{6x-2}{3x^2-2x+5}=2f(x)$, donc c'est une primitive de $2f$, pas de $f$ ;
- $x\mapsto 2\ln(3x^2-2x+5)$ a pour dérivée $4f(x)$ ;
- $x\mapsto\dfrac{1}{2}\ln\bigl((3x-1)^2\bigr)$ n'est pas définie en $x=\dfrac{1}{3}$ (où $f$ est pourtant définie) et sa dérivée sur $\mathbb{R}\setminus\left\{\dfrac{1}{3}\right\}$ vaut $\dfrac{3}{3x-1}$, qui n'est pas $f(x)$.`,
          skills: ["Forme u'/u", "Primitive", "Vérification par dérivation", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant la primitive $F_0(x)=\dfrac{1}{2}\ln(3x^2-2x+5)$ trouvée à la question 1, calculer la valeur exacte de $F_0(0)$.`,
          answer: { type: "numeric", value: Math.log(5) / 2 },
          points: 2,
          solution: r`Posons $F_0(x)=\dfrac{1}{2}\ln(3x^2-2x+5)$. D'après la question 1, $F_0$ est une primitive de $f$ sur $\mathbb{R}$. En $x=0$ :
$$F_0(0)=\frac{1}{2}\ln(3\times 0^2-2\times 0+5)=\frac{1}{2}\ln 5.$$
La valeur exacte demandée est donc
$$F_0(0)=\frac{\ln 5}{2}\approx 0{,}805.$$
Si l'on note $F$ la primitive de $f$ qui s'annule en $0$, alors $F(x)=F_0(x)-F_0(0)=\dfrac{1}{2}\ln(3x^2-2x+5)-\dfrac{1}{2}\ln 5=\dfrac{1}{2}\ln\left(\dfrac{3x^2-2x+5}{5}\right)$, et l'on a bien $F(0)=0$.`,
          skills: ["Logarithme", "Primitive", "Condition initiale", "Calcul de valeur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\longmapsto \dfrac{1}{2}\ln(3x^2-2x+5)+4$ est une primitive de $f$ sur $\mathbb{R}$.`,
            r`La fonction $f$ admet une unique primitive sur $\mathbb{R}$.`,
            r`La primitive de $f$ qui s'annule en $0$ est $x\longmapsto \dfrac{1}{2}\ln\left(\dfrac{3x^2-2x+5}{5}\right)$.`,
            r`La fonction $x\longmapsto \ln(3x^2-2x+5)$ est une primitive de $f$ sur $\mathbb{R}$.`,
            r`Toute primitive de $f$ sur $\mathbb{R}$ est de la forme $x\longmapsto \dfrac{1}{2}\ln(3x^2-2x+5)+k$, avec $k\in\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2.5,
          solution: r`On sait que $F_0(x)=\dfrac{1}{2}\ln(3x^2-2x+5)$ est une primitive de $f$ sur $\mathbb{R}$ (question 1).

**Proposition 1.** Ajouter une constante à une primitive donne une autre primitive : la dérivée de $F_0+4$ est $F_0'=f$. La proposition 1 est vraie.

**Proposition 2.** Deux primitives de $f$ diffèrent d'une constante : si $F_0$ est une primitive, $F_0+1$, $F_0-3$, etc. en sont aussi. $f$ admet donc une infinité de primitives, pas une seule. La proposition 2 est fausse.

**Proposition 3.** La primitive qui s'annule en $0$ est $F(x)=F_0(x)-F_0(0)=\dfrac{1}{2}\ln(3x^2-2x+5)-\dfrac{1}{2}\ln 5$. Or, pour $a>0$ et $b>0$, $\ln a-\ln b=\ln\frac{a}{b}$, donc
$$F(x)=\frac{1}{2}\ln\left(\frac{3x^2-2x+5}{5}\right).$$
La proposition 3 est vraie.

**Proposition 4.** La dérivée de $x\mapsto\ln(3x^2-2x+5)$ vaut $\dfrac{6x-2}{3x^2-2x+5}=2f(x)$, donc c'est une primitive de $2f$ et non de $f$. La proposition 4 est fausse.

**Proposition 5.** Toute primitive de $f$ sur $\mathbb{R}$ s'écrit $F_0+k$ avec $k\in\mathbb{R}$, c'est-à-dire $x\mapsto\dfrac{1}{2}\ln(3x^2-2x+5)+k$. La proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Famille de primitives", "Logarithme", "Condition initiale", "Vérification par dérivation"],
        },
      ],
    },
  ],
};

export default exam;
