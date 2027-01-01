import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions trigonométriques n°4.
 * Problème de synthèse : suite u_n = n sin(1/n) (réinvestissement des suites
 * et des limites), étude de sqrt(3) sin x + cos x, équations en cos² et sin².
 */
const exam: Exam = {
  id: "llg-tle-trigonometrie-4",
  levelId: "terminale",
  chapterId: "tle-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Fonctions trigonométriques (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : suite n sin(1/n) et encadrements, problème d'étude de racine de 3 sin x plus cos x, équations et inéquation par changement de variable. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions trigonométriques",
    "Suites",
    "Inégalités",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : suite n sin(1/n) et encadrements",
      statement: r`Pour tout entier $n\geqslant 1$, on pose
$$u_n=n\sin\frac{1}{n}.$$
On considère également la fonction $f$ définie sur $]0\,;\,\pi]$ par
$$f(x)=\frac{\sin x}{x}.$$
L'objectif de cet exercice, qui réinvestit les chapitres sur les suites et les limites, est d'étudier la monotonie de $(u_n)$ puis de déterminer sa limite à l'aide d'un encadrement.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout entier $n\geqslant 1$, $u_n=f\left(\dfrac{1}{n}\right)$. En déduire la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 2 * Math.sin(0.5) },
          points: 1.5,
          solution: r`Soit $n\geqslant 1$. Alors $\dfrac{1}{n}\in\left]0\,;\,1\right]\subset]0\,;\,\pi]$ et
$$f\left(\frac{1}{n}\right)=\frac{\sin\frac{1}{n}}{\frac{1}{n}}=n\sin\frac{1}{n}=u_n.$$
On a donc bien $u_n=f\left(\dfrac{1}{n}\right)$ pour tout entier $n\geqslant 1$.

Pour $n=2$ :
$$u_2=2\sin\frac{1}{2}.$$
La valeur exacte demandée est donc
$$u_2=2\sin\frac{1}{2}\approx 0{,}9589.$$
On vérifie que $u_1=\sin 1\approx 0{,}8415$ et que $u_2>u_1$, ce qui suggère que la suite est croissante.`,
          skills: ["Suites", "Fonction sinus", "Valeur exacte"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On admet dans cette question que $f$ est strictement décroissante sur $]0\,;\,\pi]$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n\geqslant 1$, $u_n=\dfrac{\sin\frac{1}{n}}{\frac{1}{n}}$.`,
            r`Pour tout entier $n\geqslant 1$, $u_{n+1}>u_n$.`,
            r`La suite $(u_n)$ est strictement décroissante.`,
            r`Pour tout entier $n\geqslant 1$, $u_n<1$.`,
            r`Pour tout entier $n\geqslant 1$, $u_n>1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`**Proposition 1.** Pour tout $n\geqslant 1$, $u_n=n\sin\dfrac{1}{n}=\dfrac{\sin\frac{1}{n}}{\frac{1}{n}}$ : la proposition est vraie.

**Propositions 2 et 3.** Soit $n\geqslant 1$. On a
$$0<\frac{1}{n+1}<\frac{1}{n}\leqslant 1<\pi.$$
Les réels $\dfrac{1}{n+1}$ et $\dfrac{1}{n}$ appartiennent donc tous deux à $]0\,;\,\pi]$. Comme $f$ est strictement décroissante sur $]0\,;\,\pi]$, l'ordre des images est l'ordre inverse :
$$\frac{1}{n+1}<\frac{1}{n}\implies f\left(\frac{1}{n+1}\right)>f\left(\frac{1}{n}\right)\implies u_{n+1}>u_n.$$
La proposition 2 est vraie et la proposition 3 est fausse : la suite $(u_n)$ est strictement croissante.

**Propositions 4 et 5.** Pour tout $x>0$, on a $\sin x<x$ (on peut le montrer en étudiant $x\mapsto x-\sin x$ sur $[0\,;\,\pi]$ : sa dérivée $1-\cos x$ est positive et elle s'annule en $0$). En appliquant cette inégalité à $x=\dfrac{1}{n}>0$ et en multipliant par $n>0$, on obtient
$$u_n=n\sin\frac{1}{n}<n\times\frac{1}{n}=1.$$
La proposition 4 est vraie et la proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Suites", "Monotonie", "Inégalité sin x < x", "Fonction décroissante"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x\geqslant 0$, on pose $h(x)=\sin x-x+\dfrac{x^3}{6}$. Montrer que $h$ est dérivable sur $[0\,;\,+\infty[$ et donner l'expression de $h'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "cos(x)-1+x^2/2" },
          points: 1.5,
          solution: r`La fonction $h$ est une somme de fonctions dérivables sur $[0\,;\,+\infty[$ (la fonction $\sin$ et des fonctions polynômes). Elle est donc dérivable sur $[0\,;\,+\infty[$ et, pour tout réel $x\geqslant 0$,
$$h'(x)=\cos x-1+\frac{3x^2}{6}=\cos x-1+\frac{x^2}{2}.$$
L'expression demandée est donc
$$h'(x)=\cos x-1+\frac{x^2}{2}.$$
On rappelle que, pour tout réel $x$, $\cos x\geqslant 1-\dfrac{x^2}{2}$ (inégalité classique obtenue en étudiant $x\mapsto \cos x-1+\dfrac{x^2}{2}$). Par conséquent, pour tout $x\geqslant 0$,
$$h'(x)=\cos x-1+\frac{x^2}{2}\geqslant 0.$$
La fonction $h$ est donc croissante sur $[0\,;\,+\infty[$ ; comme $h(0)=\sin 0-0+0=0$, on en déduit $h(x)\geqslant 0$ pour tout $x\geqslant 0$, c'est-à-dire
$$\sin x\geqslant x-\frac{x^3}{6}\qquad\text{pour tout }x\geqslant 0.$$`,
          skills: ["Dérivation", "Inégalité cos x", "Fonction auxiliaire"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant l'inégalité $\sin x\geqslant x-\dfrac{x^3}{6}$ pour $x\geqslant 0$ (admise), montrer que pour tout entier $n\geqslant 1$,
$$1-\frac{1}{6n^2}\leqslant u_n\leqslant 1.$$
En déduire la limite de la suite $(u_n)$ quand $n$ tend vers $+\infty$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Soit $n\geqslant 1$ et posons $x=\dfrac{1}{n}>0$. L'inégalité $\sin x\geqslant x-\dfrac{x^3}{6}$ donne
$$\sin\frac{1}{n}\geqslant\frac{1}{n}-\frac{1}{6n^3}.$$
En multipliant par $n>0$ (ce qui conserve le sens de l'inégalité) :
$$u_n=n\sin\frac{1}{n}\geqslant n\left(\frac{1}{n}-\frac{1}{6n^3}\right)=1-\frac{1}{6n^2}.$$
Pour l'autre inégalité, on utilise $\sin\dfrac{1}{n}\leqslant\dfrac{1}{n}$ pour tout $n\geqslant 1$ (inégalité $\sin x\leqslant x$ pour $x\geqslant 0$), d'où, en multipliant par $n>0$,
$$u_n=n\sin\frac{1}{n}\leqslant n\times\frac{1}{n}=1.$$
On a donc bien, pour tout entier $n\geqslant 1$,
$$1-\frac{1}{6n^2}\leqslant u_n\leqslant 1.$$

Lorsque $n\to+\infty$, on a $\dfrac{1}{6n^2}\to 0$, donc
$$\lim_{n\to+\infty}\left(1-\frac{1}{6n^2}\right)=1\qquad\text{et}\qquad \lim_{n\to+\infty}1=1.$$
D'après le théorème des gendarmes, on en déduit que
$$\lim_{n\to+\infty}u_n=1.$$
Ce résultat est cohérent avec la question 2 : la suite est croissante et majorée par $1$, elle converge donc vers $1$.`,
          skills: ["Suites", "Théorème des gendarmes", "Encadrement", "Limite"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Problème : étude de f(x) = racine de 3 sin x + cos x",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\sqrt{3}\sin x+\cos x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif du problème est d'étudier $f$ sur $[-\pi\,;\,\pi]$, d'en déterminer les extremums et d'en donner une majoration directe par une identité remarquable.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "sqrt(3)*cos(x)-sin(x)" },
          points: 1.25,
          solution: r`Les fonctions $x\mapsto\sqrt{3}\sin x$ et $x\mapsto\cos x$ sont dérivables sur $\mathbb{R}$, donc $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=\sqrt{3}\cos x-\sin x.$$
Ainsi,
$$f'(x)=\sqrt{3}\cos x-\sin x.$$`,
          skills: ["Dérivation", "Fonction sinus", "Fonction cosinus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'équation $f'(x)=0$. Donner la somme exacte des solutions obtenues.`,
          answer: { type: "numeric", value: -Math.PI / 3 },
          points: 1.75,
          solution: r`Soit $x\in[-\pi\,;\,\pi]$. On a
$$f'(x)=0\iff \sqrt{3}\cos x-\sin x=0\iff \sin x=\sqrt{3}\cos x.$$
Si $\cos x=0$, alors $\sin x=\pm 1\neq 0=\sqrt{3}\cos x$, donc $\cos x\neq 0$ pour toute solution. En élevant l'égalité au carré (attention : on introduit éventuellement des solutions parasites, que l'on vérifiera ensuite) :
$$\sin^2x=3\cos^2x\iff 1-\cos^2x=3\cos^2x\iff 4\cos^2x=1\iff \cos^2x=\frac{1}{4},$$
soit $\cos x=\dfrac{1}{2}$ ou $\cos x=-\dfrac{1}{2}$.

- Si $\cos x=\dfrac{1}{2}$, alors $x=\dfrac{\pi}{3}$ ou $x=-\dfrac{\pi}{3}$ dans $[-\pi\,;\,\pi]$. La condition $\sin x=\sqrt{3}\cos x$ impose $\sin x=\dfrac{\sqrt{3}}{2}>0$ : seul $x=\dfrac{\pi}{3}$ convient (pour $x=-\dfrac{\pi}{3}$, $\sin x=-\dfrac{\sqrt{3}}{2}$).
- Si $\cos x=-\dfrac{1}{2}$, alors $x=\dfrac{2\pi}{3}$ ou $x=-\dfrac{2\pi}{3}$. La condition impose $\sin x=-\dfrac{\sqrt{3}}{2}<0$ : seul $x=-\dfrac{2\pi}{3}$ convient.

Les solutions dans $[-\pi\,;\,\pi]$ sont donc $\left\{-\dfrac{2\pi}{3}\,;\,\dfrac{\pi}{3}\right\}$, et leur somme vaut
$$-\frac{2\pi}{3}+\frac{\pi}{3}=-\frac{\pi}{3}.$$
Contrôle : $f'\left(\dfrac{\pi}{3}\right)=\sqrt{3}\times\dfrac{1}{2}-\dfrac{\sqrt{3}}{2}=0$ et $f'\left(-\dfrac{2\pi}{3}\right)=\sqrt{3}\times\left(-\dfrac{1}{2}\right)-\left(-\dfrac{\sqrt{3}}{2}\right)=0$.`,
          skills: ["Équation trigonométrique", "cos²x + sin²x = 1", "Vérification des solutions"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ sur $[-\pi\,;\,\pi]$, dresser le tableau de variations de $f$ et donner la valeur exacte du minimum de $f$ sur $[-\pi\,;\,\pi]$.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 2, $f'(x)=0$ en $x=-\dfrac{2\pi}{3}$ et en $x=\dfrac{\pi}{3}$. La fonction $f'$ est dérivable sur $\mathbb{R}$, de dérivée
$$f''(x)=-\sqrt{3}\sin x-\cos x=-f(x).$$
On peut aussi évaluer $f'$ en des points bien choisis pour déterminer son signe :
$$f'(-\pi)=-\sqrt{3}<0,\qquad f'\left(-\frac{\pi}{2}\right)=0+1=1>0,\qquad f'(0)=\sqrt{3}>0,\qquad f'\left(\frac{\pi}{2}\right)=0-1=-1<0,\qquad f'(\pi)=-\sqrt{3}<0.$$
Sur chaque intervalle séparé par les zéros $-\dfrac{2\pi}{3}$ et $\dfrac{\pi}{3}$, la fonction $f'$ est continue et ne s'annule pas (d'après la question 2), donc elle y garde un signe constant. On en déduit :
- $f'(x)<0$ sur $\left[-\pi\,;\,-\dfrac{2\pi}{3}\right[$ ;
- $f'(x)>0$ sur $\left]-\dfrac{2\pi}{3}\,;\,\dfrac{\pi}{3}\right[$ ;
- $f'(x)<0$ sur $\left]\dfrac{\pi}{3}\,;\,\pi\right]$.

Calculons les valeurs de $f$ :
$$f(-\pi)=\sqrt{3}\sin(-\pi)+\cos(-\pi)=-1,$$
$$f\left(-\frac{2\pi}{3}\right)=\sqrt{3}\times\left(-\frac{\sqrt{3}}{2}\right)+\left(-\frac{1}{2}\right)=-\frac{3}{2}-\frac{1}{2}=-2,$$
$$f\left(\frac{\pi}{3}\right)=\sqrt{3}\times\frac{\sqrt{3}}{2}+\frac{1}{2}=\frac{3}{2}+\frac{1}{2}=2,$$
$$f(\pi)=\sqrt{3}\sin\pi+\cos\pi=-1.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & -\pi & & -\frac{2\pi}{3} & & \frac{\pi}{3} & & \pi \\ \hline
f'(x) & & - & 0 & + & 0 & - & \\ \hline
f(x) & -1 & \searrow & -2 & \nearrow & 2 & \searrow & -1
\end{array}$$
Le minimum de $f$ sur $[-\pi\,;\,\pi]$ vaut donc
$$-2,$$
atteint en $x=-\dfrac{2\pi}{3}$.`,
          skills: ["Signe de la dérivée", "Tableau de variations", "Minimum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide du tableau de variations de $f$ sur $[-\pi\,;\,\pi]$, parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $\left[-\dfrac{2\pi}{3}\,;\,\dfrac{\pi}{3}\right]$.`,
            r`$f$ est strictement décroissante sur $\left[\dfrac{\pi}{3}\,;\,\pi\right]$.`,
            r`$f(0)=f(\pi)$.`,
            r`Le maximum de $f$ sur $[-\pi\,;\,\pi]$ vaut $2$ et il est atteint en $x=\dfrac{\pi}{3}$.`,
            r`$f'(0)=-1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`D'après le tableau de variations obtenu à la question 3 :
- $f$ est strictement croissante sur $\left[-\dfrac{2\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ : proposition 1 vraie ;
- $f$ est strictement décroissante sur $\left[\dfrac{\pi}{3}\,;\,\pi\right]$ : proposition 2 vraie ;
- $f(0)=\sqrt{3}\sin 0+\cos 0=1$ et $f(\pi)=-1$, donc $f(0)\neq f(\pi)$ : proposition 3 fausse ;
- le maximum de $f$ sur $[-\pi\,;\,\pi]$ vaut bien $2$, atteint en $x=\dfrac{\pi}{3}$ : proposition 4 vraie ;
- $f'(0)=\sqrt{3}\cos 0-\sin 0=\sqrt{3}$ et non $-1$ : proposition 5 fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Lecture d'un tableau de variations", "Maximum", "Nombre dérivé"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que pour tout réel $x$,
$$\bigl(\sqrt{3}\sin x+\cos x\bigr)^2+\bigl(\sin x-\sqrt{3}\cos x\bigr)^2=4.$$
Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $f(x)^2\leqslant 4$.`,
            r`Pour tout réel $x$, $f(x)=2$ si et seulement si $x=\dfrac{\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$.`,
            r`Pour tout réel $x$, $f(x)=-2$ si et seulement si $x=\dfrac{2\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$.`,
            r`Pour tout réel $x$, $\bigl(\sqrt{3}\sin x+\cos x\bigr)^2+\bigl(\sin x-\sqrt{3}\cos x\bigr)^2=2$.`,
            r`Pour tout réel $x$, $f(x)\geqslant 2$.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 1.75,
          solution: r`**Établissement de l'identité.** Pour tout réel $x$, développons les deux carrés en utilisant $\cos^2x+\sin^2x=1$ :
$$\bigl(\sqrt{3}\sin x+\cos x\bigr)^2=3\sin^2x+2\sqrt{3}\sin x\cos x+\cos^2x,$$
$$\bigl(\sin x-\sqrt{3}\cos x\bigr)^2=\sin^2x-2\sqrt{3}\sin x\cos x+3\cos^2x.$$
En additionnant, les termes croisés $2\sqrt{3}\sin x\cos x$ et $-2\sqrt{3}\sin x\cos x$ s'annulent :
$$\bigl(\sqrt{3}\sin x+\cos x\bigr)^2+\bigl(\sin x-\sqrt{3}\cos x\bigr)^2=4\sin^2x+4\cos^2x=4(\sin^2x+\cos^2x)=4.$$
L'identité est donc bien établie.

**Proposition 1.** Le premier carré est $f(x)^2$ et le second est un carré, donc positif ou nul. Ainsi $f(x)^2=4-\bigl(\sin x-\sqrt{3}\cos x\bigr)^2\leqslant 4$ : proposition 1 vraie.

**Proposition 2.** On a $f(x)=2$ si et seulement si $f(x)^2=4$ et $f(x)>0$, ce qui, d'après l'identité, équivaut à $\sin x-\sqrt{3}\cos x=0$ puis $\sin x=\sqrt{3}\cos x$ et $f(x)=2>0$ (donc $\sin x=\dfrac{\sqrt{3}}{2}$ et $\cos x=\dfrac{1}{2}$). Les solutions sont donc $x=\dfrac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$ : proposition 2 vraie.

**Proposition 3.** De même, $f(x)=-2$ équivaut à $\sin x-\sqrt{3}\cos x=0$ et $f(x)<0$, soit $\sin x=-\dfrac{\sqrt{3}}{2}$ et $\cos x=-\dfrac{1}{2}$, c'est-à-dire $x=-\dfrac{2\pi}{3}+2k\pi$ ($k\in\mathbb{Z}$). L'ensemble annoncé, $x=\dfrac{2\pi}{3}+2k\pi$, ne convient pas : en $x=\dfrac{2\pi}{3}$, $f(x)=\sqrt{3}\times\dfrac{\sqrt{3}}{2}-\dfrac{1}{2}=1\neq -2$. Proposition 3 fausse.

**Proposition 4.** L'identité établie donne $4$ et non $2$ : proposition 4 fausse.

**Proposition 5.** En $x=0$, $f(0)=1<2$ : proposition 5 fausse.

Les propositions vraies sont les propositions 1 et 2 (indices 0 et 1).`,
          skills: ["Identité remarquable", "Majoration", "Égalité dans une inégalité", "Fonction trigonométrique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Équations et inéquation par changement de variable",
      statement: r`Dans cet exercice, on résout des équations et une inéquation trigonométriques du second degré en posant $X=\cos x$ ou $X=\sin x$, où $X\in[-1\,;\,1]$. Toutes les solutions sont cherchées dans $[-\pi\,;\,\pi]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $2X^2-X-1=0$. Donner la plus petite des deux solutions.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Le discriminant du trinôme $2X^2-X-1$ vaut
$$\Delta=(-1)^2-4\times 2\times(-1)=1+8=9>0.$$
L'équation admet donc deux solutions réelles :
$$X_1=\frac{1-3}{4}=\frac{-2}{4}=-\frac{1}{2},\qquad X_2=\frac{1+3}{4}=\frac{4}{4}=1.$$
On vérifie : $2\left(-\dfrac{1}{2}\right)^2-\left(-\dfrac{1}{2}\right)-1=\dfrac{1}{2}+\dfrac{1}{2}-1=0$ et $2\times 1^2-1-1=0$. La plus petite des deux solutions est
$$-\frac{1}{2}.$$`,
          skills: ["Équation du second degré", "Discriminant", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire les solutions dans $[-\pi\,;\,\pi]$ de l'équation
$$2\cos^2x-\cos x-1=0.$$
Donner la plus grande des solutions.`,
          answer: { type: "numeric", value: (2 * Math.PI) / 3 },
          points: 1.5,
          solution: r`Posons $X=\cos x$. Alors l'équation devient $2X^2-X-1=0$, dont les solutions sont, d'après la question 1, $X=-\dfrac{1}{2}$ et $X=1$. Il faut ensuite résoudre :
- $\cos x=1$ : dans $[-\pi\,;\,\pi]$, la seule solution est $x=0$ ;
- $\cos x=-\dfrac{1}{2}$ : comme $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$ et que $\cos$ est paire, les solutions dans $[-\pi\,;\,\pi]$ sont $x=\dfrac{2\pi}{3}$ et $x=-\dfrac{2\pi}{3}$.

L'ensemble des solutions dans $[-\pi\,;\,\pi]$ est donc
$$S=\left\{-\frac{2\pi}{3}\,;\,0\,;\,\frac{2\pi}{3}\right\}.$$
La plus grande des solutions est
$$x=\frac{2\pi}{3}.$$
Contrôle pour $x=\dfrac{2\pi}{3}$ : $\cos x=-\dfrac{1}{2}$, donc $2\cos^2x-\cos x-1=2\times\dfrac{1}{4}+\dfrac{1}{2}-1=0$.`,
          skills: ["Changement de variable", "Équation cos x = a", "Solutions sur un intervalle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'inéquation $2\cos^2x-\cos x-1\geqslant 0$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left\{0\right\}\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$`,
            r`$\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`,
            r`$\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left\{0\right\}\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$`,
            r`$\left\{-\dfrac{2\pi}{3}\,;\,0\,;\,\dfrac{2\pi}{3}\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Posons $X=\cos x\in[-1\,;\,1]$. Le trinôme $2X^2-X-1$ a pour racines $-\dfrac{1}{2}$ et $1$ et pour coefficient dominant $2>0$ : il est donc positif à l'extérieur de ses racines, c'est-à-dire
$$2X^2-X-1\geqslant 0\iff X\leqslant-\frac{1}{2}\quad\text{ou}\quad X\geqslant 1.$$
Comme $X=\cos x\in[-1\,;\,1]$, la condition $X\geqslant 1$ équivaut à $X=1$ (donc $\cos x=1$, soit $x=0$ dans $[-\pi\,;\,\pi]$), et la condition $X\leqslant-\dfrac{1}{2}$ devient $\cos x\leqslant-\dfrac{1}{2}$.

Sur $[-\pi\,;\,\pi]$, l'inéquation $\cos x\leqslant-\dfrac{1}{2}$ a pour solutions
$$\left[-\pi\,;\,-\frac{2\pi}{3}\right]\cup\left[\frac{2\pi}{3}\,;\,\pi\right]$$
(voir la position des points du cercle d'abscisse $-\dfrac{1}{2}$, angles $\pm\dfrac{2\pi}{3}$). En ajoutant la solution isolée $x=0$, l'ensemble des solutions de l'inéquation est
$$S=\left[-\pi\,;\,-\frac{2\pi}{3}\right]\cup\left\{0\right\}\cup\left[\frac{2\pi}{3}\,;\,\pi\right].$$
C'est la première proposition (indice 0).

Contrôle : en $x=\dfrac{\pi}{2}$, $\cos x=0$ et $2\times 0^2-0-1=-1<0$, donc $\dfrac{\pi}{2}\notin S$ (élimine la proposition 2) ; en $x=\dfrac{\pi}{3}$, $\cos x=\dfrac{1}{2}$ et $2\times\dfrac{1}{4}-\dfrac{1}{2}-1=-1<0$, donc $\dfrac{\pi}{3}\notin S$ (élimine la proposition 3) ; la proposition 4 ne contient pas $x=\pi$, or $\cos\pi=-1$ donne $2+1-1=2\geqslant 0$, donc $\pi$ doit appartenir à $S$ (élimine la proposition 4).`,
          skills: ["Inéquation trigonométrique", "Signe d'un trinôme", "Changement de variable", "Ensemble de solutions"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'équation
$$2\sin^2x+\sin x-1=0.$$
Donner la somme exacte des solutions obtenues.`,
          answer: { type: "numeric", value: Math.PI / 2 },
          points: 1.25,
          solution: r`Posons $X=\sin x$. L'équation devient $2X^2+X-1=0$. Son discriminant vaut
$$\Delta=1^2-4\times 2\times(-1)=1+8=9,$$
d'où les racines
$$X_1=\frac{-1-3}{4}=-1,\qquad X_2=\frac{-1+3}{4}=\frac{1}{2}.$$
Il faut donc résoudre dans $[-\pi\,;\,\pi]$ :
- $\sin x=-1$ : la seule solution dans $[-\pi\,;\,\pi]$ est $x=-\dfrac{\pi}{2}$ (car $\sin\left(-\dfrac{\pi}{2}\right)=-1$) ;
- $\sin x=\dfrac{1}{2}$ : comme $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$ et $\sin\left(\pi-\dfrac{\pi}{6}\right)=\sin\dfrac{5\pi}{6}=\dfrac{1}{2}$, les solutions dans $[-\pi\,;\,\pi]$ sont $x=\dfrac{\pi}{6}$ et $x=\dfrac{5\pi}{6}$ (les autres solutions sont obtenues par $2k\pi$ et sortent de l'intervalle).

L'ensemble des solutions est donc
$$S=\left\{-\frac{\pi}{2}\,;\,\frac{\pi}{6}\,;\,\frac{5\pi}{6}\right\}.$$
La somme des solutions vaut
$$-\frac{\pi}{2}+\frac{\pi}{6}+\frac{5\pi}{6}=-\frac{\pi}{2}+\pi=\frac{\pi}{2}.$$
Contrôle : pour $x=\dfrac{5\pi}{6}$, $\sin x=\dfrac{1}{2}$ et $2\times\dfrac{1}{4}+\dfrac{1}{2}-1=0$.`,
          skills: ["Changement de variable", "Équation sin x = a", "Somme de solutions"],
        },
      ],
    },
  ],
};

export default exam;
