import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions trigonométriques n°5.
 * Défi : étude de sin x / (2 + cos x), de 2 sin x - sin(2x), inégalités
 * de concavité, et équation cos x = x avec borne inférieure exacte.
 */
const exam: Exam = {
  id: "llg-tle-trigonometrie-5",
  levelId: "terminale",
  chapterId: "tle-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Fonctions trigonométriques (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : quotient trigonométrique, étude de 2 sin x moins sin 2x, inégalités de concavité, équation cos x = x avec majoration et question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions trigonométriques",
    "Inégalités",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Étude d'un quotient trigonométrique",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\frac{\sin x}{2+\cos x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. Le dénominateur $2+\cos x$ ne s'annule jamais puisque $\cos x\geqslant -1$ pour tout réel $x$, donc $f$ est bien définie sur $\mathbb{R}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est impaire et périodique de période $2\pi$. Calculer la valeur exacte de $f\left(\dfrac{\pi}{2}\right)$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout réel $x$, $2+\cos(-x)=2+\cos x$ et $\sin(-x)=-\sin x$, donc
$$f(-x)=\frac{\sin(-x)}{2+\cos(-x)}=\frac{-\sin x}{2+\cos x}=-f(x).$$
La fonction $f$ est donc impaire.

Pour tout réel $x$, $\sin(x+2\pi)=\sin x$ et $\cos(x+2\pi)=\cos x$, donc
$$f(x+2\pi)=\frac{\sin(x+2\pi)}{2+\cos(x+2\pi)}=\frac{\sin x}{2+\cos x}=f(x).$$
La fonction $f$ est donc périodique de période $2\pi$. On peut donc l'étudier sur $[-\pi\,;\,\pi]$, puis utiliser la périodicité pour obtenir la courbe entière.

En $x=\dfrac{\pi}{2}$ :
$$f\left(\frac{\pi}{2}\right)=\frac{\sin\frac{\pi}{2}}{2+\cos\frac{\pi}{2}}=\frac{1}{2+0}=\frac{1}{2}.$$`,
          skills: ["Parité", "Périodicité", "Fonction trigonométrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(1+2*cos(x))/(2+cos(x))^2" },
          points: 1.5,
          solution: r`Les fonctions $x\mapsto\sin x$ et $x\mapsto 2+\cos x$ sont dérivables sur $\mathbb{R}$, et $2+\cos x\geqslant 1>0$ ne s'annule pas sur $\mathbb{R}$. Par quotient, $f$ est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=\frac{(\sin x)'(2+\cos x)-\sin x\,(2+\cos x)'}{(2+\cos x)^2}=\frac{\cos x(2+\cos x)-\sin x(-\sin x)}{(2+\cos x)^2}.$$
En développant le numérateur :
$$2\cos x+\cos^2x+\sin^2x=2\cos x+1,$$
car $\cos^2x+\sin^2x=1$. Ainsi, pour tout réel $x$,
$$f'(x)=\frac{1+2\cos x}{(2+\cos x)^2}.$$
On vérifie que $f'(0)=\dfrac{1+2}{3^2}=\dfrac{1}{3}>0$, ce qui est cohérent avec $f(0)=0$ et $f\left(\dfrac{\pi}{2}\right)=\dfrac{1}{2}>0$.`,
          skills: ["Dérivation", "Quotient", "cos²x + sin²x = 1"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ sur $[-\pi\,;\,\pi]$, dresser le tableau de variations de $f$ sur $[-\pi\,;\,\pi]$ et donner la valeur exacte du maximum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: Math.sqrt(3) / 3 },
          points: 1.5,
          solution: r`Pour tout réel $x$, $(2+\cos x)^2>0$, donc $f'(x)$ a le signe de $1+2\cos x$. Sur $[-\pi\,;\,\pi]$,
$$f'(x)=0\iff 1+2\cos x=0\iff \cos x=-\frac{1}{2}\iff x=-\frac{2\pi}{3}\ \text{ou}\ x=\frac{2\pi}{3}.$$
De plus :
- $f'(x)>0\iff \cos x>-\dfrac{1}{2}\iff x\in\left]-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right[$ ;
- $f'(x)<0\iff \cos x<-\dfrac{1}{2}\iff x\in\left[-\pi\,;\,-\dfrac{2\pi}{3}\right[\cup\left]\dfrac{2\pi}{3}\,;\,\pi\right]$.

La fonction $f$ est donc strictement croissante sur $\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$, strictement décroissante sur $\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]$ et sur $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$.

Calculons les valeurs remarquables :
$$f(-\pi)=\frac{\sin(-\pi)}{2+\cos(-\pi)}=0,\qquad f(\pi)=0,$$
$$f\left(\frac{2\pi}{3}\right)=\frac{\sin\frac{2\pi}{3}}{2+\cos\frac{2\pi}{3}}=\frac{\frac{\sqrt{3}}{2}}{2-\frac{1}{2}}=\frac{\frac{\sqrt{3}}{2}}{\frac{3}{2}}=\frac{\sqrt{3}}{3},$$
et, par imparité, $f\left(-\dfrac{2\pi}{3}\right)=-\dfrac{\sqrt{3}}{3}$.

Le tableau de variations sur $[-\pi\,;\,\pi]$ est donc :
$$\begin{array}{c|ccccc}
x & -\pi & & -\frac{2\pi}{3} & & \frac{2\pi}{3} & & \pi \\ \hline
f'(x) & & - & 0 & + & 0 & - & \\ \hline
f(x) & 0 & \searrow & -\frac{\sqrt{3}}{3} & \nearrow & \frac{\sqrt{3}}{3} & \searrow & 0
\end{array}$$
La fonction $f$ étant périodique de période $2\pi$, ce tableau se reproduit à l'identique sur chaque intervalle de longueur $2\pi$. Le maximum de $f$ sur $\mathbb{R}$ est donc atteint en $x=\dfrac{2\pi}{3}+2k\pi$ ($k\in\mathbb{Z}$) et vaut
$$\frac{\sqrt{3}}{3}\approx 0{,}577.$$`,
          skills: ["Signe de la dérivée", "Tableau de variations", "Maximum", "Périodicité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Question pour aller plus loin. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $\lvert f(x)\rvert\leqslant\dfrac{1}{2}$.`,
            r`Pour tout réel $x$, $\lvert f(x)\rvert\leqslant\dfrac{\sqrt{3}}{3}$.`,
            r`Pour tout réel $x$, $f(x)=\dfrac{\sqrt{3}}{3}$ si et seulement si $x=\dfrac{2\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$.`,
            r`Pour tout réel $x$, $f(x)=-\dfrac{\sqrt{3}}{3}$ si et seulement si $x=-\dfrac{2\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$.`,
            r`Il existe un réel $x$ tel que $f(x)=1$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.75,
          solution: r`**Propositions 1 et 2.** D'après la question 3, sur $[-\pi\,;\,\pi]$, $f$ atteint son maximum $\dfrac{\sqrt{3}}{3}$ en $\dfrac{2\pi}{3}$ et son minimum $-\dfrac{\sqrt{3}}{3}$ en $-\dfrac{2\pi}{3}$. Comme $f$ est $2\pi$-périodique, tout réel $x$ s'écrit $x=x_0+2k\pi$ avec $x_0\in[-\pi\,;\,\pi]$ et $f(x)=f(x_0)$. On a donc, pour tout réel $x$,
$$-\frac{\sqrt{3}}{3}\leqslant f(x)\leqslant\frac{\sqrt{3}}{3},\qquad\text{soit}\qquad \lvert f(x)\rvert\leqslant\frac{\sqrt{3}}{3}.$$
La proposition 2 est vraie. La proposition 1 est fausse car $\dfrac{\sqrt{3}}{3}\approx 0{,}577>\dfrac{1}{2}$ : en $x=\dfrac{\pi}{2}$, $f\left(\dfrac{\pi}{2}\right)=\dfrac{1}{2}$, mais en $x=\dfrac{2\pi}{3}$, $f\left(\dfrac{2\pi}{3}\right)=\dfrac{\sqrt{3}}{3}>\dfrac{1}{2}$.

**Propositions 3 et 4.** Sur $[-\pi\,;\,\pi]$, l'équation $f(x)=\dfrac{\sqrt{3}}{3}$ n'a qu'une solution, $x=\dfrac{2\pi}{3}$ : en effet, $f$ est strictement croissante sur $\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$ et strictement décroissante sur $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ où $f$ décroît de $\dfrac{\sqrt{3}}{3}$ à $0$. Par $2\pi$-périodicité, l'ensemble des solutions dans $\mathbb{R}$ est $x=\dfrac{2\pi}{3}+2k\pi$, $k\in\mathbb{Z}$ : proposition 3 vraie. Par imparité (ou lecture du tableau), l'équation $f(x)=-\dfrac{\sqrt{3}}{3}$ a pour uniques solutions $x=-\dfrac{2\pi}{3}+2k\pi$, $k\in\mathbb{Z}$ : proposition 4 vraie.

**Proposition 5.** D'après l'encadrement $\lvert f(x)\rvert\leqslant\dfrac{\sqrt{3}}{3}<1$, l'équation $f(x)=1$ n'a aucune solution réelle : proposition 5 fausse.

Les propositions vraies sont les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Majoration", "Extremums", "Périodicité", "Équation trigonométrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude de 2 sin x - sin(2x)",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=2\sin x-\sin(2x).$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On étudie $f$ sur l'intervalle $[0\,;\,\pi]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $f\left(\dfrac{\pi}{3}\right)$.`,
          answer: { type: "numeric", value: Math.sqrt(3) / 2 },
          points: 1.25,
          solution: r`En $x=\dfrac{\pi}{3}$, on a $2x=\dfrac{2\pi}{3}$, donc
$$f\left(\frac{\pi}{3}\right)=2\sin\frac{\pi}{3}-\sin\frac{2\pi}{3}.$$
Or $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{2\pi}{3}=\sin\left(\pi-\dfrac{\pi}{3}\right)=\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$. Ainsi,
$$f\left(\frac{\pi}{3}\right)=2\times\frac{\sqrt{3}}{2}-\frac{\sqrt{3}}{2}=\sqrt{3}-\frac{\sqrt{3}}{2}=\frac{\sqrt{3}}{2}.$$
La valeur exacte demandée est donc
$$f\left(\frac{\pi}{3}\right)=\frac{\sqrt{3}}{2}\approx 0{,}866.$$`,
          skills: ["Valeurs remarquables", "Symétrie sin(pi - x)", "Fonction trigonométrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*cos(x)-2*cos(2*x)" },
          points: 1.5,
          solution: r`La fonction $x\mapsto 2\sin x$ est dérivable sur $\mathbb{R}$ de dérivée $2\cos x$. La fonction $x\mapsto\sin(2x)$ est de la forme $\sin(ax+b)$ avec $a=2$ et $b=0$, donc elle est dérivable sur $\mathbb{R}$ de dérivée $2\cos(2x)$. Ainsi $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=2\cos x-2\cos(2x).$$
On peut factoriser par $2$ : $f'(x)=2\bigl(\cos x-\cos(2x)\bigr)$.`,
          skills: ["Dérivation", "Fonction composée", "cos(ax+b)"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[0\,;\,\pi]$ l'équation $f'(x)=0$, étudier le signe de $f'(x)$ sur $[0\,;\,\pi]$ et donner la valeur exacte du maximum de $f$ sur $[0\,;\,\pi]$.`,
          answer: { type: "numeric", value: (3 * Math.sqrt(3)) / 2 },
          points: 1.5,
          solution: r`On a, pour tout réel $x$,
$$f'(x)=0\iff \cos x=\cos(2x).$$
Or, pour deux réels $a$ et $b$, $\cos a=\cos b$ équivaut à $a\equiv b\pmod{2\pi}$ ou $a\equiv -b\pmod{2\pi}$. Ici :
- $2x\equiv x\pmod{2\pi}\iff x\equiv 0\pmod{2\pi}$ ;
- $2x\equiv -x\pmod{2\pi}\iff 3x\equiv 0\pmod{2\pi}\iff x\equiv\dfrac{2k\pi}{3}\pmod{2\pi}$.

Dans $[0\,;\,\pi]$, les solutions sont donc $x=0$ et $x=\dfrac{2\pi}{3}$ (pour $k=1$ dans la seconde famille ; $k=2$ donne $\dfrac{4\pi}{3}>\pi$).

Étudions le signe de $f'(x)=2\bigl(\cos x-\cos(2x)\bigr)$. Sur $\left]0\,;\,\dfrac{2\pi}{3}\right[$, on a $\cos x>\cos(2x)$ : en effet, $x\in\left]0\,;\,\dfrac{\pi}{3}\right[$ donne $0<2x<x<\pi$ avec $\cos$ décroissante sur $[0\,;\,\pi]$ donc $\cos x>\cos(2x)$, et pour $x\in\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right[$, on a $\cos x\geqslant-\dfrac{1}{2}$ tandis que $2x\in\left[\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right[$ donc $\cos(2x)\leqslant-\dfrac{1}{2}$, avec inégalité stricte sauf éventuellement en $x=\dfrac{\pi}{3}$ où $\cos\dfrac{\pi}{3}=\dfrac{1}{2}>\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$. Ainsi $f'(x)>0$ sur $\left]0\,;\,\dfrac{2\pi}{3}\right[$.

Sur $\left]\dfrac{2\pi}{3}\,;\,\pi\right]$, on a $2x\in\left]\dfrac{4\pi}{3}\,;\,2\pi\right]$, donc $\cos(2x)\geqslant-\dfrac{1}{2}$ (avec $\cos(2x)=-\dfrac{1}{2}$ seulement en $x=\dfrac{2\pi}{3}$ et $\cos(2x)>-\dfrac{1}{2}$ ensuite), tandis que $\cos x<-\dfrac{1}{2}$. Donc $\cos x<\cos(2x)$ et $f'(x)<0$.

La fonction $f$ est donc strictement croissante sur $\left[0\,;\,\dfrac{2\pi}{3}\right]$ et strictement décroissante sur $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$. Son maximum sur $[0\,;\,\pi]$ est atteint en $x=\dfrac{2\pi}{3}$ et vaut
$$f\left(\frac{2\pi}{3}\right)=2\sin\frac{2\pi}{3}-\sin\frac{4\pi}{3}=2\times\frac{\sqrt{3}}{2}-\left(-\frac{\sqrt{3}}{2}\right)=\sqrt{3}+\frac{\sqrt{3}}{2}=\frac{3\sqrt{3}}{2}.$$
On vérifie aussi que $f(0)=0$ et $f(\pi)=0-0=0$.`,
          skills: ["Équation cos a = cos b", "Signe de la dérivée", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide de l'étude précédente, parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Dans $[0\,;\,\pi]$, $f'(x)=0$ équivaut à $x=0$ ou $x=\dfrac{2\pi}{3}$.`,
            r`$f$ est strictement croissante sur $\left[0\,;\,\dfrac{2\pi}{3}\right]$.`,
            r`$f$ est strictement décroissante sur $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$.`,
            r`$f(\pi)=2$.`,
            r`Le minimum de $f$ sur $[0\,;\,\pi]$ est strictement négatif.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`D'après les questions 2 et 3 :
- les solutions de $f'(x)=0$ dans $[0\,;\,\pi]$ sont $0$ et $\dfrac{2\pi}{3}$ : proposition 1 vraie ;
- $f'$ est strictement positive sur $\left]0\,;\,\dfrac{2\pi}{3}\right[$ et strictement négative sur $\left]\dfrac{2\pi}{3}\,;\,\pi\right]$, donc $f$ est strictement croissante sur $\left[0\,;\,\dfrac{2\pi}{3}\right]$ et strictement décroissante sur $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ : propositions 2 et 3 vraies ;
- $f(\pi)=2\sin\pi-\sin(2\pi)=0\neq 2$ : proposition 4 fausse ;
- $f$ croît de $f(0)=0$ à $f\left(\dfrac{2\pi}{3}\right)=\dfrac{3\sqrt{3}}{2}>0$, puis décroît jusqu'à $f(\pi)=0$ : on a donc $f(x)\geqslant 0$ pour tout $x\in[0\,;\,\pi]$, et le minimum sur $[0\,;\,\pi]$ vaut $0$, atteint en $0$ et en $\pi$. Il n'est pas strictement négatif : proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Lecture d'un tableau de variations", "Minimum", "Signe d'une fonction"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Inégalités trigonométriques et concavité",
      statement: r`Dans cet exercice, on établit deux inégalités classiques concernant la fonction sinus sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ : d'une part $\sin x\leqslant x$, d'autre part $\sin x\geqslant\dfrac{2}{\pi}x$, puis on en déduit une inégalité sur la fonction cosinus.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $h(x)=x-\sin x$ pour $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$. Montrer que $h$ est dérivable et donner l'expression de $h'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-cos(x)" },
          points: 1.25,
          solution: r`La fonction $h$ est dérivable sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ comme somme de $x\mapsto x$ et de $x\mapsto-\sin x$, et pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$,
$$h'(x)=1-\cos x.$$
Or, pour tout réel $x$, $\cos x\leqslant 1$, donc $h'(x)\geqslant 0$, avec égalité seulement lorsque $\cos x=1$, c'est-à-dire $x=0$ dans $\left[0\,;\,\dfrac{\pi}{2}\right]$. La fonction $h$ est donc strictement croissante sur $\left[0\,;\,\dfrac{\pi}{2}\right]$. Comme $h(0)=0-\sin 0=0$, on en déduit que pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$,
$$h(x)\geqslant 0,\qquad\text{c'est-à-dire}\qquad \sin x\leqslant x.$$`,
          skills: ["Dérivation", "Sens de variation", "Inégalité sin x <= x"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On rappelle que la fonction sinus est concave sur $\left[0\,;\,\dfrac{\pi}{2}\right]$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$, $\sin x\leqslant x$.`,
            r`Pour tout réel $x$, $\sin''(x)=-\sin x$.`,
            r`Pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$, $\sin x\geqslant\dfrac{2}{\pi}x$.`,
            r`Pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$, $\sin x\leqslant\dfrac{2}{\pi}x$.`,
            r`Sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, la courbe de la fonction sinus est située au-dessous de la corde joignant les points $(0\,;\,0)$ et $\left(\dfrac{\pi}{2}\,;\,1\right)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`**Propositions 1 et 2.** La fonction $\sin$ est dérivable sur $\mathbb{R}$, donc deux fois dérivable, avec $\sin'(x)=\cos x$ puis
$$\sin''(x)=-\sin x.$$
La proposition 2 est vraie. Sur $\left]0\,;\,\dfrac{\pi}{2}\right[$, $\sin x>0$, donc $\sin''(x)<0$ : la fonction $\sin$ est strictement concave sur $\left[0\,;\,\dfrac{\pi}{2}\right]$. On retrouve aussi $\sin x\leqslant x$ par la question 1 (ou par concavité : la courbe est au-dessous de sa tangente à l'origine, d'équation $y=x$). La proposition 1 est vraie.

**Propositions 3, 4 et 5.** Pour une fonction concave sur un intervalle, la courbe est située au-dessus de toute corde joignant deux de ses points. La corde joignant $O(0\,;\,0)$ et $A\left(\dfrac{\pi}{2}\,;\,1\right)$ a pour coefficient directeur
$$\frac{1-0}{\frac{\pi}{2}-0}=\frac{2}{\pi},$$
donc pour équation $y=\dfrac{2}{\pi}x$. La courbe de $\sin$ étant au-dessus de cette corde sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, on a
$$\sin x\geqslant\frac{2}{\pi}x\qquad\text{pour tout }x\in\left[0\,;\,\dfrac{\pi}{2}\right].$$
La proposition 3 est vraie, la proposition 4 est fausse, et la proposition 5 est fausse (la courbe est au-dessus de la corde, pas au-dessous).

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Concavité", "Corde", "Dérivée seconde", "Inégalités trigonométriques"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On pose $g(x)=1-\dfrac{x^2}{4}-\cos x$ pour $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$. Donner l'expression de $g'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "sin(x)-x/2" },
          points: 1.25,
          solution: r`La fonction $g$ est dérivable sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ et, pour tout $x$ de cet intervalle,
$$g'(x)=-\frac{2x}{4}-(-\sin x)=\sin x-\frac{x}{2}.$$
Ainsi,
$$g'(x)=\sin x-\frac{x}{2}.$$
D'après la question 2, pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$, $\sin x\geqslant\dfrac{2}{\pi}x$. Comme $\dfrac{2}{\pi}\approx 0{,}637>\dfrac{1}{2}$, on a $\dfrac{2}{\pi}x>\dfrac{x}{2}$ pour $x>0$, donc
$$g'(x)=\sin x-\frac{x}{2}\geqslant\left(\frac{2}{\pi}-\frac{1}{2}\right)x\geqslant 0,$$
avec égalité seulement en $x=0$. La fonction $g$ est donc croissante sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ et, comme $g(0)=1-0-1=0$, on obtient $g(x)\geqslant 0$, c'est-à-dire
$$\cos x\leqslant 1-\frac{x^2}{4}\qquad\text{pour tout }x\in\left[0\,;\,\dfrac{\pi}{2}\right].$$`,
          skills: ["Dérivation", "Inégalité", "Fonction auxiliaire", "Majoration de cosinus"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Équation cos x = x : existence, encadrement et borne exacte",
      statement: r`On considère la fonction $f$ définie sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ par
$$f(x)=\cos x-x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif de cet exercice, qui constitue la question pour aller plus loin du devoir, est d'étudier l'équation $\cos x=x$ : existence et unicité de sa solution, encadrement numérique, puis localisation fine de cette solution à l'aide de la concavité de la fonction cosinus.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est strictement décroissante sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ et que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $\left[0\,;\,\dfrac{\pi}{2}\right]$. Donner la valeur de $\alpha$ arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 0.74, tolerance: 0.005 },
          points: 1.25,
          solution: r`La fonction $f$ est dérivable sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ et, pour tout $x$ de cet intervalle,
$$f'(x)=-\sin x-1.$$
Or $\sin x\geqslant 0$ sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, donc $f'(x)\leqslant -1<0$. La fonction $f$ est donc strictement décroissante sur $\left[0\,;\,\dfrac{\pi}{2}\right]$.

De plus, $f$ est continue sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ (car dérivable) et
$$f(0)=\cos 0-0=1>0,\qquad f\left(\frac{\pi}{2}\right)=\cos\frac{\pi}{2}-\frac{\pi}{2}=-\frac{\pi}{2}<0.$$
Comme $0$ est compris entre $f(0)$ et $f\left(\dfrac{\pi}{2}\right)$, le théorème des valeurs intermédiaires assure l'existence d'une solution $\alpha$ à l'équation $f(x)=0$ dans $\left[0\,;\,\dfrac{\pi}{2}\right]$. L'unicité résulte de la stricte décroissance de $f$ : si $x<\alpha$, alors $f(x)>f(\alpha)=0$, et si $x>\alpha$, alors $f(x)<0$.

Pour encadrer $\alpha$, calculons avec la calculatrice :
$$f(0{,}73)=\cos(0{,}73)-0{,}73\approx 0{,}7452-0{,}73=0{,}0152>0,$$
$$f(0{,}74)=\cos(0{,}74)-0{,}74\approx 0{,}7385-0{,}74=-0{,}0015<0.$$
Comme $f$ est strictement décroissante, on a $0{,}73<\alpha<0{,}74$. Ainsi, la valeur de $\alpha$ arrondie à $10^{-2}$ près est
$$\alpha\approx 0{,}74.$$
(Plus précisément, $\alpha\approx 0{,}739085$.)`,
          skills: ["TVI", "Strictement décroissante", "Encadrement", "Équation cos x = x"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra s'aider de la calculatrice.)`,
          options: [
            r`$\alpha<\dfrac{3}{4}$.`,
            r`$\alpha>\dfrac{\sqrt{2}}{2}$.`,
            r`$\alpha=\dfrac{\pi}{4}$.`,
            r`$\cos\alpha=\alpha$.`,
            r`$\sin\alpha=\alpha$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Par définition, $\alpha$ est l'unique solution de $f(x)=0$ dans $\left[0\,;\,\dfrac{\pi}{2}\right]$, c'est-à-dire que
$$\cos\alpha=\alpha.$$
La proposition 4 est vraie.

**Proposition 1 : $\alpha<3/4$.** Calculons $f\left(\dfrac{3}{4}\right)=\cos(0{,}75)-0{,}75\approx 0{,}7317-0{,}75=-0{,}0183<0$. Comme $f(\alpha)=0>f\left(\dfrac{3}{4}\right)$ et que $f$ est strictement décroissante, on a $\alpha<\dfrac{3}{4}$ (l'ordre des images est inversé). La proposition 1 est vraie.

**Proposition 2 : $\alpha>\dfrac{\sqrt{2}}{2}$.** On a $\dfrac{\sqrt{2}}{2}\approx 0{,}7071$ et
$$f\left(\frac{\sqrt{2}}{2}\right)=\cos(0{,}7071)-0{,}7071\approx 0{,}7602-0{,}7071=0{,}0531>0.$$
Comme $f\left(\dfrac{\sqrt{2}}{2}\right)>0=f(\alpha)$ et que $f$ est strictement décroissante, on a $\dfrac{\sqrt{2}}{2}<\alpha$. La proposition 2 est vraie.

**Proposition 3 : $\alpha=\pi/4$.** On a $\dfrac{\pi}{4}\approx 0{,}7854\neq 0{,}7391$, et d'ailleurs $f\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt{2}}{2}-\dfrac{\pi}{4}\approx 0{,}7071-0{,}7854<0$, donc $\alpha<\dfrac{\pi}{4}$. La proposition 3 est fausse.

**Proposition 5 : $\sin\alpha=\alpha$.** On sait que pour tout $x>0$, $\sin x<x$. Comme $\alpha>0$, on a $\sin\alpha<\alpha$ : la proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["TVI", "Encadrement", "Monotonie", "Inégalité sin x < x"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Question pour aller plus loin. On admet que, pour tout réel $x$, $\cos x\geqslant 1-\dfrac{x^2}{2}$. Montrer que $\alpha\geqslant\sqrt{3}-1$. Donner la valeur exacte de cette borne inférieure.`,
          answer: { type: "numeric", value: Math.sqrt(3) - 1 },
          points: 1.5,
          solution: r`Posons $\beta=\sqrt{3}-1$. Comme $1<\sqrt{3}<2$, on a $0<\beta<1<\dfrac{\pi}{2}$, donc $\beta\in\left[0\,;\,\dfrac{\pi}{2}\right]$. Calculons $\beta^2$ :
$$\beta^2=(\sqrt{3}-1)^2=3-2\sqrt{3}+1=4-2\sqrt{3}.$$
En utilisant l'inégalité admise $\cos\beta\geqslant 1-\dfrac{\beta^2}{2}$, on obtient
$$f(\beta)=\cos\beta-\beta\geqslant 1-\frac{\beta^2}{2}-\beta=1-\frac{4-2\sqrt{3}}{2}-(\sqrt{3}-1).$$
Or
$$1-\frac{4-2\sqrt{3}}{2}-(\sqrt{3}-1)=1-(2-\sqrt{3})-\sqrt{3}+1=1-2+\sqrt{3}-\sqrt{3}+1=0.$$
Ainsi, $f(\beta)\geqslant 0$. Or $f(\alpha)=0$ et $f$ est strictement décroissante sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ : de $f(\beta)\geqslant f(\alpha)$ on déduit $\beta\leqslant\alpha$. On a donc bien
$$\alpha\geqslant\sqrt{3}-1.$$
Numériquement, $\sqrt{3}-1\approx 0{,}732$, ce qui est cohérent avec l'encadrement $0{,}73<\alpha<0{,}74$ de la question 1, et même plus précis. La valeur exacte de la borne inférieure est
$$\sqrt{3}-1.$$
Remarquons que l'inégalité est stricte en réalité, car $\cos\beta>1-\dfrac{\beta^2}{2}$ pour $\beta\neq 0$ : on a donc $\alpha>\sqrt{3}-1$, et $\sqrt{3}-1$ est bien une borne inférieure (un minorant) de $\alpha$.`,
          skills: ["Majoration de cosinus", "Inégalité cos x >= 1 - x²/2", "Localisation de racine", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
