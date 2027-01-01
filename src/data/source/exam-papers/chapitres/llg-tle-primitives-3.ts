import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Primitives n°3.
 * Primitives trigonométriques composées, formes u'/u et u'u^n,
 * paramètre dans une exponentielle composée, étude d'une primitive.
 */
const exam: Exam = {
  id: "llg-tle-primitives-3",
  levelId: "terminale",
  chapterId: "tle-primitives",
  title: "Devoir type LLG / Henry-IV — Primitives (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : primitives trigonométriques composées, formes u'/u et u'u^n, détermination d'un paramètre dans une exponentielle composée, étude d'une primitive et de son minimum. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Primitives",
    "Trigonométrie",
    "Exponentielle",
    "Formes composées",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Primitives de fonctions trigonométriques composées",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\sin\left(2x+\frac{\pi}{3}\right).$$
L'objectif est de déterminer une primitive de $f$, puis la primitive vérifiant une condition initiale, et d'étudier quelques propriétés de ces primitives. On rappelle que si $u$ est dérivable, une primitive de $u'\sin u$ est $-\cos u$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est continue sur $\mathbb{R}$ et donner l'expression d'une primitive $F_0$ de $f$ sur $\mathbb{R}$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-cos(2*x+pi/3)/2" },
          points: 1.5,
          solution: r`La fonction $x\mapsto 2x+\dfrac{\pi}{3}$ est dérivable (donc continue) sur $\mathbb{R}$ et la fonction $\sin$ est continue sur $\mathbb{R}$. Par composition, $f$ est continue sur $\mathbb{R}$ : elle y admet donc des primitives.

Posons $u(x)=2x+\dfrac{\pi}{3}$. Alors $u'(x)=2$ et
$$f(x)=\sin u(x)=\frac{1}{2}u'(x)\sin u(x).$$
Or une primitive de $u'\sin u$ est $-\cos u$, puisque $(-\cos u)'=u'\sin u$. Ainsi une primitive de $f$ sur $\mathbb{R}$ est
$$F_0(x)=-\frac{1}{2}\cos\left(2x+\frac{\pi}{3}\right).$$
Vérification : pour tout réel $x$,
$$F_0'(x)=-\frac{1}{2}\times\left(-2\sin\left(2x+\frac{\pi}{3}\right)\right)=\sin\left(2x+\frac{\pi}{3}\right)=f(x).$$`,
          skills: ["Primitive", "Forme u' sin u", "Fonction composée", "Continuité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "-cos(2*x+pi/3)/2+1/4" },
          points: 1.5,
          solution: r`D'après la question 1, les primitives de $f$ sur $\mathbb{R}$ sont les fonctions
$$x\longmapsto -\frac{1}{2}\cos\left(2x+\frac{\pi}{3}\right)+k,\qquad k\in\mathbb{R}.$$
La condition $F(0)=0$ donne
$$F(0)=-\frac{1}{2}\cos\frac{\pi}{3}+k=-\frac{1}{2}\times\frac{1}{2}+k=-\frac{1}{4}+k.$$
On résout $-\dfrac{1}{4}+k=0$, d'où $k=\dfrac{1}{4}$. Ainsi, pour tout réel $x$,
$$F(x)=-\frac{1}{2}\cos\left(2x+\frac{\pi}{3}\right)+\frac{1}{4}.$$
Contrôle : $F(0)=-\dfrac{1}{4}+\dfrac{1}{4}=0$ et $F'(x)=f(x)$.`,
          skills: ["Primitive", "Condition initiale", "Famille de primitives", "Valeur remarquable"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 2, calculer la valeur exacte de $F\left(\dfrac{\pi}{6}\right)$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`En $x=\dfrac{\pi}{6}$, on a
$$2x+\frac{\pi}{3}=\frac{\pi}{3}+\frac{\pi}{3}=\frac{2\pi}{3}.$$
Ainsi,
$$F\left(\frac{\pi}{6}\right)=-\frac{1}{2}\cos\frac{2\pi}{3}+\frac{1}{4}.$$
Or $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$ (car $\cos\left(\pi-\dfrac{\pi}{3}\right)=-\cos\dfrac{\pi}{3}$), donc
$$F\left(\frac{\pi}{6}\right)=-\frac{1}{2}\times\left(-\frac{1}{2}\right)+\frac{1}{4}=\frac{1}{4}+\frac{1}{4}=\frac{1}{2}.$$
La valeur exacte demandée est donc
$$F\left(\frac{\pi}{6}\right)=\frac{1}{2}.$$
On peut vérifier que $F\left(\dfrac{\pi}{6}\right)=\dfrac{1}{2}$ est cohérent avec $F(0)=0$ : entre $0$ et $\dfrac{\pi}{6}$, l'angle $2x+\dfrac{\pi}{3}$ décrit $\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$ sur lequel $\sin$ est positif, donc $F$ est croissante et $F\left(\dfrac{\pi}{6}\right)\geqslant F(0)=0$.`,
          skills: ["Primitive", "Valeurs remarquables", "Trigonométrie", "Calcul de valeur"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\longmapsto -\dfrac{1}{2}\cos\left(2x+\dfrac{\pi}{3}\right)$ est une primitive de $f$ sur $\mathbb{R}$.`,
            r`La fonction $x\longmapsto \dfrac{1}{2}\cos\left(2x+\dfrac{\pi}{3}\right)$ est une primitive de $f$ sur $\mathbb{R}$.`,
            r`Les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $x\longmapsto -\dfrac{1}{2}\cos\left(2x+\dfrac{\pi}{3}\right)+k$, avec $k\in\mathbb{R}$.`,
            r`La primitive de $f$ qui s'annule en $0$ est $x\longmapsto -\dfrac{1}{2}\cos\left(2x+\dfrac{\pi}{3}\right)+\dfrac{1}{2}$.`,
            r`La fonction $f$ admet des primitives sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`**Proposition 1.** C'est la primitive $F_0$ trouvée à la question 1, dont la dérivée vaut $f$. La proposition est vraie.

**Proposition 2.** La dérivée de $x\mapsto\dfrac{1}{2}\cos\left(2x+\dfrac{\pi}{3}\right)$ vaut
$$\frac{1}{2}\times\left(-2\sin\left(2x+\frac{\pi}{3}\right)\right)=-\sin\left(2x+\frac{\pi}{3}\right)=-f(x),$$
donc cette fonction est une primitive de $-f$, pas de $f$. La proposition est fausse.

**Proposition 3.** Toute primitive de $f$ sur $\mathbb{R}$ s'obtient en ajoutant une constante réelle à $F_0$. La proposition est vraie.

**Proposition 4.** Avec $k=\dfrac{1}{2}$, on obtient en $x=0$ : $-\dfrac{1}{2}\cos\dfrac{\pi}{3}+\dfrac{1}{2}=-\dfrac{1}{4}+\dfrac{1}{2}=\dfrac{1}{4}\neq 0$. La primitive qui s'annule en $0$ est celle de la question 2, avec $k=\dfrac{1}{4}$. La proposition est fausse.

**Proposition 5.** $f$ est continue sur $\mathbb{R}$ (composée de fonctions continues), donc elle y admet des primitives : on en a d'ailleurs exhibé une. La proposition est vraie.

Les propositions vraies sont les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Primitive", "Vérification par dérivation", "Famille de primitives", "Condition initiale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Formes u'/u et u'u^n avec puissances",
      statement: r`On considère les fonctions définies sur $\mathbb{R}$ par
$$f(x)=\frac{x+2}{x^2+4x+7}\qquad\text{et}\qquad h(x)=(2x+2)(x^2+2x+5)^3.$$
L'objectif est de déterminer une primitive de $f$ vérifiant une condition initiale, d'évaluer cette primitive en un point, puis de contrôler les primitives des deux fonctions.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $x^2+4x+7>0$ pour tout réel $x$, puis déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$.`,
          answer: { type: "expression", expected: "ln(x^2+4*x+7)/2-ln(7)/2" },
          points: 1.5,
          solution: r`Complétons le carré : $x^2+4x+7=(x+2)^2+3\geqslant 3>0$ pour tout réel $x$. (On pouvait aussi calculer le discriminant $\Delta=16-28=-12<0$ avec un coefficient dominant positif.) La fonction $x\mapsto x^2+4x+7$ est donc strictement positive sur $\mathbb{R}$.

Posons $u(x)=x^2+4x+7$. Alors $u'(x)=2x+4=2(x+2)$, donc
$$f(x)=\frac{x+2}{x^2+4x+7}=\frac{1}{2}\times\frac{2x+4}{x^2+4x+7}=\frac{1}{2}\cdot\frac{u'(x)}{u(x)}.$$
Une primitive de $\dfrac{u'}{u}$ (où $u>0$) est $\ln u$, donc $F_0(x)=\dfrac{1}{2}\ln(x^2+4x+7)$ est une primitive de $f$ sur $\mathbb{R}$. Les primitives sont $F_0+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$F(0)=\frac{1}{2}\ln 7+k=0\iff k=-\frac{1}{2}\ln 7.$$
Ainsi, pour tout réel $x$,
$$F(x)=\frac{1}{2}\ln(x^2+4x+7)-\frac{1}{2}\ln 7=\frac{1}{2}\ln\left(\frac{x^2+4x+7}{7}\right).$$
Contrôle : $F(0)=\dfrac{1}{2}\ln 1=0$ et $F'(x)=\dfrac{1}{2}\times\dfrac{2x+4}{x^2+4x+7}=\dfrac{x+2}{x^2+4x+7}=f(x)$.`,
          skills: ["Forme u'/u", "Primitive", "Condition initiale", "Logarithme", "Trinôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 1, calculer la valeur exacte de $F(1)$.`,
          answer: { type: "numeric", value: Math.log(12 / 7) / 2 },
          points: 1.5,
          solution: r`D'après la question 1, $F(x)=\dfrac{1}{2}\ln\left(\dfrac{x^2+4x+7}{7}\right)$. En $x=1$ :
$$F(1)=\frac{1}{2}\ln\left(\frac{1+4+7}{7}\right)=\frac{1}{2}\ln\frac{12}{7}.$$
La valeur exacte demandée est donc
$$F(1)=\frac{1}{2}\ln\frac{12}{7}\approx 0{,}2699.$$
On peut aussi l'écrire $F(1)=\ln\sqrt{\dfrac{12}{7}}$. Contrôle : $f(x)>0$ sur $[0\,;\,1]$ (le numérateur $x+2$ est positif et le dénominateur aussi), donc $F$ est croissante sur $[0\,;\,1]$ et $F(1)>F(0)=0$.`,
          skills: ["Primitive", "Logarithme", "Calcul de valeur", "Signe de la dérivée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $x\longmapsto \dfrac{1}{2}\ln(x^2+4x+7)$ est une primitive de $f$ sur $\mathbb{R}$.`,
            r`La fonction $x\longmapsto \dfrac{(x^2+2x+5)^4}{4}$ est une primitive de $x\longmapsto (x^2+2x+5)^3$ sur $\mathbb{R}$.`,
            r`La primitive de $f$ qui s'annule en $0$ est $x\longmapsto \dfrac{1}{2}\ln(x^2+4x+7)$.`,
            r`Pour tout réel $x$, $x^2+4x+7>0$.`,
            r`Les primitives de $h$ sur $\mathbb{R}$ sont les fonctions $x\longmapsto \dfrac{(x^2+2x+5)^4}{4}+k$, avec $k\in\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 2,
          solution: r`**Proposition 1.** C'est la fonction $F_0$ de la question 1 : sa dérivée vaut $\dfrac{1}{2}\times\dfrac{2x+4}{x^2+4x+7}=\dfrac{x+2}{x^2+4x+7}=f(x)$. La proposition est vraie.

**Propositions 2 et 5.** Posons $v(x)=x^2+2x+5$. Alors $v'(x)=2x+2$ et
$$h(x)=(2x+2)(x^2+2x+5)^3=v'(x)\,v(x)^3.$$
La forme $u'u^n$ avec $n=3$ a pour primitive $\dfrac{u^4}{4}$. Donc $H_0(x)=\dfrac{(x^2+2x+5)^4}{4}$ est une primitive de $h$ sur $\mathbb{R}$, et les primitives de $h$ sont exactement $H_0+k$, $k\in\mathbb{R}$. La proposition 2 est fausse (elle omet le facteur $u'$ : la dérivée de $\dfrac{v^4}{4}$ est $v^3v'$, et non $v^3$), tandis que la proposition 5 est vraie.

**Proposition 3.** En $x=0$, $\dfrac{1}{2}\ln(x^2+4x+7)$ vaut $\dfrac{1}{2}\ln 7\neq 0$ : ce n'est pas la primitive qui s'annule en $0$ (celle-ci est obtenue à la question 1). La proposition est fausse.

**Proposition 4.** On a $x^2+4x+7=(x+2)^2+3\geqslant 3>0$ pour tout réel $x$. La proposition est vraie.

Les propositions vraies sont les propositions 1, 4 et 5 (indices 0, 3 et 4).`,
          skills: ["Primitive", "Forme u'u^n", "Vérification par dérivation", "Signe d'un trinôme"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Paramètre et exponentielle composée",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=(x+1)\mathrm{e}^{x^2+2x}.$$
On cherche les primitives de $f$ parmi les fonctions de la forme $x\mapsto a\,\mathrm{e}^{x^2+2x}$, où $a$ est un réel, puis on étudie la primitive vérifiant une condition initiale.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`En posant $u(x)=x^2+2x$, calculer $u'(x)$ et déterminer la valeur exacte du réel $a$ tel que la fonction $x\mapsto a\,\mathrm{e}^{x^2+2x}$ soit une primitive de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Posons $u(x)=x^2+2x$. La fonction $u$ est dérivable sur $\mathbb{R}$ et
$$u'(x)=2x+2=2(x+1).$$
Ainsi,
$$f(x)=(x+1)\mathrm{e}^{x^2+2x}=\frac{1}{2}\,u'(x)\,\mathrm{e}^{u(x)}.$$
La forme $u'\mathrm{e}^u$ a pour primitive $\mathrm{e}^u$ : la fonction $x\mapsto\dfrac{1}{2}\mathrm{e}^{x^2+2x}$ est donc une primitive de $f$.

Par ailleurs, pour tout réel $a$, la fonction $F_a(x)=a\,\mathrm{e}^{x^2+2x}$ est dérivable sur $\mathbb{R}$ et
$$F_a'(x)=a\,u'(x)\mathrm{e}^{u(x)}=a(2x+2)\mathrm{e}^{x^2+2x}=2a(x+1)\mathrm{e}^{x^2+2x}=2a\,f(x).$$
La fonction $F_a$ est une primitive de $f$ si et seulement si $F_a'=f$, c'est-à-dire $2a=1$, soit
$$a=\frac{1}{2}.$$
La valeur exacte demandée est donc $a=\dfrac{1}{2}$.`,
          skills: ["Forme u'e^u", "Paramètre", "Exponentielle", "Primitive"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer, en fonction de $x$, l'expression de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=1$.`,
          answer: { type: "expression", expected: "exp(x^2+2*x)/2+1/2" },
          points: 1.5,
          solution: r`D'après la question 1, $F_0(x)=\dfrac{1}{2}\mathrm{e}^{x^2+2x}$ est une primitive de $f$ sur $\mathbb{R}$. Les primitives de $f$ sont donc les fonctions
$$x\longmapsto \frac{1}{2}\mathrm{e}^{x^2+2x}+k,\qquad k\in\mathbb{R}.$$
La condition $F(0)=1$ donne
$$F(0)=\frac{1}{2}\mathrm{e}^{0}+k=\frac{1}{2}+k=1,$$
d'où $k=\dfrac{1}{2}$. Ainsi, pour tout réel $x$,
$$F(x)=\frac{1}{2}\mathrm{e}^{x^2+2x}+\frac{1}{2}=\frac{\mathrm{e}^{x^2+2x}+1}{2}.$$
Contrôle : $F(0)=\dfrac{1+1}{2}=1$ et $F'(x)=\dfrac{1}{2}\,(2x+2)\mathrm{e}^{x^2+2x}=(x+1)\mathrm{e}^{x^2+2x}=f(x)$.`,
          skills: ["Primitive", "Condition initiale", "Exponentielle", "Famille de primitives"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $F$ obtenue à la question 2, calculer la valeur exacte de $F(1)$.`,
          answer: { type: "numeric", value: (Math.exp(3) + 1) / 2 },
          points: 1.75,
          solution: r`D'après la question 2, $F(x)=\dfrac{\mathrm{e}^{x^2+2x}+1}{2}$. En $x=1$ :
$$x^2+2x=1+2=3,$$
donc
$$F(1)=\frac{\mathrm{e}^{3}+1}{2}.$$
La valeur exacte demandée est donc
$$F(1)=\frac{\mathrm{e}^{3}+1}{2}\approx\frac{20{,}0855+1}{2}\approx 10{,}5428.$$
Contrôle : $f(x)=(x+1)\mathrm{e}^{x^2+2x}>0$ pour $x\geqslant 0$, donc $F$ est croissante sur $[0\,;\,1]$ et $F(1)>F(0)=1$, ce qui est bien cohérent avec $\dfrac{\mathrm{e}^3+1}{2}>1$.`,
          skills: ["Primitive", "Exponentielle", "Calcul de valeur", "Croissance"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Étude d'une primitive et de son minimum",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\frac{2x+2}{x^2+2x+2}.$$
On note $F$ la primitive de $f$ sur $\mathbb{R}$ telle que $F(0)=0$. L'objectif est de déterminer $F$, de mettre en évidence son minimum et d'étudier la symétrie de sa courbe.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $x^2+2x+2>0$ pour tout réel $x$, puis déterminer l'expression de $F(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "ln((x^2+2*x+2)/2)" },
          points: 1.5,
          solution: r`On écrit $x^2+2x+2=(x+1)^2+1\geqslant 1>0$ : le dénominateur ne s'annule jamais. Posons $u(x)=x^2+2x+2$ ; alors $u'(x)=2x+2$ et
$$f(x)=\frac{u'(x)}{u(x)}.$$
Une primitive de $\dfrac{u'}{u}$ sur $\mathbb{R}$ (où $u>0$) est $\ln u$. Les primitives de $f$ sont donc $x\mapsto\ln(x^2+2x+2)+k$, $k\in\mathbb{R}$. La condition $F(0)=0$ donne
$$F(0)=\ln 2+k=0\iff k=-\ln 2.$$
Ainsi, pour tout réel $x$,
$$F(x)=\ln(x^2+2x+2)-\ln 2=\ln\left(\frac{x^2+2x+2}{2}\right).$$
Contrôle : $F(0)=\ln 1=0$ et $F'(x)=\dfrac{2x+2}{x^2+2x+2}=f(x)$.`,
          skills: ["Forme u'/u", "Primitive", "Condition initiale", "Logarithme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $F'(x)$ et justifier que $F$ admet un minimum sur $\mathbb{R}$, atteint en $x=-1$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: -Math.log(2) },
          points: 1.25,
          solution: r`Pour tout réel $x$, $F'(x)=f(x)=\dfrac{2x+2}{x^2+2x+2}=\dfrac{2(x+1)}{(x+1)^2+1}$. Le dénominateur est strictement positif, donc $F'(x)$ a le signe de $x+1$ :
- $F'(x)<0$ pour $x<-1$ ;
- $F'(x)=0$ pour $x=-1$ ;
- $F'(x)>0$ pour $x>-1$.

La fonction $F$ est donc strictement décroissante sur $]-\infty\,;\,-1]$ et strictement croissante sur $[-1\,;\,+\infty[$. Elle admet donc un minimum sur $\mathbb{R}$, atteint en $x=-1$. Sa valeur est
$$F(-1)=\ln\left(\frac{(-1)^2+2\times(-1)+2}{2}\right)=\ln\frac{1}{2}=-\ln 2.$$
Le minimum vaut donc
$$-\ln 2\approx -0{,}693.$$
On vérifie aussi que $F(x)=\ln\left(\dfrac{(x+1)^2+1}{2}\right)\geqslant\ln\dfrac{1}{2}=-\ln 2$ pour tout réel $x$.`,
          skills: ["Primitive", "Signe de la dérivée", "Minimum", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$F(-1)=-\ln 2$.`,
            r`La fonction $F$ est strictement croissante sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, $F(-2-x)=F(x)$.`,
            r`$F(1)=\ln\dfrac{5}{2}$.`,
            r`Pour tout réel $x$, $F(x)<-\ln 2$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.25,
          solution: r`**Proposition 1.** C'est le résultat de la question 2 : $F(-1)=-\ln 2$. La proposition est vraie.

**Proposition 2.** D'après la question 2, $F$ est décroissante sur $]-\infty\,;\,-1]$ puis croissante sur $[-1\,;\,+\infty[$ : elle n'est pas croissante sur $\mathbb{R}$. La proposition est fausse.

**Proposition 3.** Écrivons $F(x)=\ln\left(\dfrac{(x+1)^2+1}{2}\right)$. En remplaçant $x$ par $-2-x$, on obtient
$$(-2-x+1)^2+1=(-(x+1))^2+1=(x+1)^2+1,$$
donc $F(-2-x)=F(x)$ pour tout réel $x$. La courbe de $F$ est symétrique par rapport à la droite verticale d'équation $x=-1$. La proposition est vraie.

**Proposition 4.** En $x=1$,
$$F(1)=\ln\left(\frac{1^2+2\times 1+2}{2}\right)=\ln\frac{5}{2}.$$
La proposition est vraie.

**Proposition 5.** D'après la question 2, $F$ admet un minimum égal à $-\ln 2$ : pour tout réel $x$, $F(x)\geqslant-\ln 2$, avec égalité en $x=-1$. L'inégalité stricte $F(x)<-\ln 2$ est donc fausse pour tout $x$ (elle contredit le minimum). La proposition est fausse.

Les propositions vraies sont les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Primitive", "Minimum", "Symétrie", "Logarithme"],
        },
      ],
    },
  ],
};

export default exam;
