import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions trigonométriques n°1.
 * Étude guidée de 2 sin(2x - pi/3), équations et inéquations trigonométriques,
 * convexité de sinus et tangente.
 */
const exam: Exam = {
  id: "llg-tle-trigonometrie-1",
  levelId: "terminale",
  chapterId: "tle-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Fonctions trigonométriques (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : étude guidée d'une fonction sinusoïdale, équations et inéquation sur un intervalle, convexité de la fonction sinus et tangente. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions trigonométriques",
    "Équations trigonométriques",
    "Convexité",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Étude guidée d'une fonction sinusoïdale",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=2\sin\left(2x-\frac{\pi}{3}\right).$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier les variations de $f$ sur l'intervalle $[0\,;\,\pi]$ et de déterminer ses extremums.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est périodique et déterminer sa période $T$. Donner la valeur exacte de $T$ (on pourra saisir pi pour $\pi$).`,
          answer: { type: "numeric", value: Math.PI },
          points: 2.25,
          solution: r`Pour tout réel $x$,
$$f(x+\pi)=2\sin\left(2(x+\pi)-\frac{\pi}{3}\right)=2\sin\left(2x-\frac{\pi}{3}+2\pi\right)=2\sin\left(2x-\frac{\pi}{3}\right)=f(x),$$
car la fonction $\sin$ est de période $2\pi$. La fonction $f$ est donc périodique de période $\pi$. De plus, si $T>0$ est une période de $f$, alors en $x=\dfrac{\pi}{6}$ on a $f\left(\dfrac{\pi}{6}\right)=2\sin 0=0$ et $f\left(\dfrac{\pi}{6}+T\right)=2\sin(2T)=0$, donc $2T\in\pi\mathbb{Z}$, c'est-à-dire $T\in\dfrac{\pi}{2}\mathbb{Z}$. La plus petite période strictement positive est donc $\dfrac{\pi}{2}$ ou $\pi$. Or $f(0)=2\sin\left(-\dfrac{\pi}{3}\right)=-\sqrt{3}$ et
$$f\left(\frac{\pi}{2}\right)=2\sin\left(\pi-\frac{\pi}{3}\right)=2\sin\frac{2\pi}{3}=\sqrt{3}\neq f(0),$$
donc $\dfrac{\pi}{2}$ n'est pas une période. La période de $f$ est ainsi
$$T=\pi.$$
On peut donc restreindre l'étude à un intervalle de longueur $\pi$, par exemple $[0\,;\,\pi]$.`,
          skills: ["Périodicité", "Fonction sinus", "Période"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4*cos(2*x-pi/3)" },
          points: 2.25,
          solution: r`La fonction $x\mapsto 2x-\dfrac{\pi}{3}$ est dérivable sur $\mathbb{R}$ et la fonction $\sin$ est dérivable sur $\mathbb{R}$. Par composition, $f$ est donc dérivable sur $\mathbb{R}$. Pour tout réel $x$, en posant $u(x)=2x-\dfrac{\pi}{3}$, on a $u'(x)=2$ et
$$f'(x)=2\times u'(x)\times\cos\bigl(u(x)\bigr)=2\times 2\times\cos\left(2x-\frac{\pi}{3}\right)=4\cos\left(2x-\frac{\pi}{3}\right).$$
Ainsi, pour tout réel $x$,
$$f'(x)=4\cos\left(2x-\frac{\pi}{3}\right).$$`,
          skills: ["Dérivation", "Fonction composée", "Fonction cosinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[0\,;\,\pi]$ l'équation $f'(x)=0$, puis étudier le signe de $f'(x)$ sur $[0\,;\,\pi]$. En déduire l'abscisse exacte du point de $\mathcal{C}_f$ où $f$ atteint son maximum sur $[0\,;\,\pi]$.`,
          answer: { type: "numeric", value: (5 * Math.PI) / 12 },
          points: 1.25,
          solution: r`Pour tout réel $x$,
$$f'(x)=0\iff \cos\left(2x-\frac{\pi}{3}\right)=0\iff 2x-\frac{\pi}{3}=\frac{\pi}{2}+k\pi,\quad k\in\mathbb{Z}\iff x=\frac{5\pi}{12}+\frac{k\pi}{2},\quad k\in\mathbb{Z}.$$
Comme $x\in[0\,;\,\pi]$, on a $0\leqslant \dfrac{5\pi}{12}+\dfrac{k\pi}{2}\leqslant\pi$, donc $-\dfrac{5}{6}\leqslant k\leqslant \dfrac{7}{6}$ : le seul entier $k$ convenable est $k=0$, d'où l'unique solution
$$x_0=\frac{5\pi}{12}\in[0\,;\,\pi].$$
Étudions le signe de $f'(x)=4\cos\left(2x-\dfrac{\pi}{3}\right)$. Posons $X=2x-\dfrac{\pi}{3}$. Lorsque $x$ décrit $[0\,;\,\pi]$, $X$ décrit $\left[-\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$. Sur cet intervalle, $\cos X>0$ pour $X\in\left]-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{2}\right[$ et $X\in\left]\dfrac{3\pi}{2}\,;\,\dfrac{5\pi}{3}\right]$, et $\cos X<0$ pour $X\in\left]\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{2}\right[$. En revenant à $x$ :
- $f'(x)>0$ sur $\left[0\,;\,\dfrac{5\pi}{12}\right[$ et sur $\left]\dfrac{11\pi}{12}\,;\,\pi\right]$ ;
- $f'(x)<0$ sur $\left]\dfrac{5\pi}{12}\,;\,\dfrac{11\pi}{12}\right[$ ;
- $f'\left(\dfrac{5\pi}{12}\right)=f'\left(\dfrac{11\pi}{12}\right)=0$.

La fonction $f$ est donc croissante sur $\left[0\,;\,\dfrac{5\pi}{12}\right]$, décroissante sur $\left[\dfrac{5\pi}{12}\,;\,\dfrac{11\pi}{12}\right]$, puis croissante sur $\left[\dfrac{11\pi}{12}\,;\,\pi\right]$. Le maximum sur $[0\,;\,\pi]$ est atteint en
$$x=\frac{5\pi}{12}.$$`,
          skills: ["Dérivée", "Signe d'une expression trigonométrique", "Variations", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide des valeurs de $f$ aux bornes et aux points critiques $\dfrac{5\pi}{12}$ et $\dfrac{11\pi}{12}$, déterminer le minimum de $f$ sur $[0\,;\,\pi]$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est strictement croissante sur $\left[0\,;\,\dfrac{5\pi}{12}\right]$.`,
            r`$f$ est strictement décroissante sur $\left[\dfrac{5\pi}{12}\,;\,\dfrac{11\pi}{12}\right]$.`,
            r`$f(\pi)=2$.`,
            r`Le minimum de $f$ sur $[0\,;\,\pi]$ vaut $-2$ et est atteint en $x=\dfrac{11\pi}{12}$.`,
            r`$f$ est strictement décroissante sur $\left[\dfrac{11\pi}{12}\,;\,\pi\right]$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.25,
          solution: r`Calculons les valeurs de $f$ aux bornes et aux points critiques :
$$f(0)=2\sin\left(-\frac{\pi}{3}\right)=-2\times\frac{\sqrt{3}}{2}=-\sqrt{3},$$
$$f\left(\frac{5\pi}{12}\right)=2\sin\left(\frac{5\pi}{6}-\frac{\pi}{3}\right)=2\sin\frac{\pi}{2}=2,$$
$$f\left(\frac{11\pi}{12}\right)=2\sin\left(\frac{11\pi}{6}-\frac{\pi}{3}\right)=2\sin\frac{3\pi}{2}=-2,$$
$$f(\pi)=2\sin\left(2\pi-\frac{\pi}{3}\right)=2\sin\left(-\frac{\pi}{3}\right)=-\sqrt{3}.$$
On peut contrôler la cohérence de ces valeurs : $f(0)=f(\pi)=-\sqrt{3}$, ce qui est normal puisque $\pi$ est une période de $f$.

Le tableau de variations sur $[0\,;\,\pi]$ est donc :
$$\begin{array}{c|ccccc}
x & 0 & & \frac{5\pi}{12} & & \frac{11\pi}{12} & & \pi \\ \hline
f'(x) & & + & 0 & - & 0 & + & \\ \hline
f(x) & -\sqrt{3} & \nearrow & 2 & \searrow & -2 & \nearrow & -\sqrt{3}
\end{array}$$
Ainsi, le maximum de $f$ sur $[0\,;\,\pi]$ vaut $2$ (atteint en $\frac{5\pi}{12}$) et son minimum vaut $-2$ (atteint en $\frac{11\pi}{12}$).

Examinons les propositions :
- proposition 1 : vraie, $f$ est croissante sur $\left[0\,;\,\dfrac{5\pi}{12}\right]$ ;
- proposition 2 : vraie, $f$ est décroissante sur $\left[\dfrac{5\pi}{12}\,;\,\dfrac{11\pi}{12}\right]$ ;
- proposition 3 : fausse, $f(\pi)=-\sqrt{3}\neq 2$ ;
- proposition 4 : vraie, le minimum vaut $-2$, atteint en $\dfrac{11\pi}{12}$ ;
- proposition 5 : fausse, $f$ est croissante sur $\left[\dfrac{11\pi}{12}\,;\,\pi\right]$ car elle passe de $-2$ à $-\sqrt{3}\approx -1{,}732$.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Tableau de variations", "Extremums", "Valeurs remarquables"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations et inéquation trigonométriques",
      statement: r`Cet exercice propose de résoudre une équation du type $\cos x=a$, une équation du type $\sin(2x)=a$, puis une inéquation du type $\cos x\leqslant a$ sur l'intervalle $[-\pi\,;\,\pi]$. Toutes les réponses seront justifiées à l'aide du cercle trigonométrique ou des variations des fonctions sinus et cosinus.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'équation $\cos x=-\dfrac{\sqrt{2}}{2}$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left\{-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right\}$`,
            r`$\left\{-\dfrac{3\pi}{4}\,;\,\dfrac{3\pi}{4}\right\}$`,
            r`$\left\{-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$`,
            r`$\left\{-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right\}$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2.25,
          solution: r`On sait que $\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{2}$. Par la relation $\cos(\pi-x)=-\cos x$, on obtient
$$\cos\left(\pi-\frac{\pi}{4}\right)=\cos\frac{3\pi}{4}=-\frac{\sqrt{2}}{2}.$$
Sur le cercle trigonométrique, l'équation $\cos x=-\dfrac{\sqrt{2}}{2}$ correspond aux deux points d'abscisse $-\dfrac{\sqrt{2}}{2}$, symétriques par rapport à l'axe des abscisses : leurs angles sont $\dfrac{3\pi}{4}$ et $-\dfrac{3\pi}{4}$ (car $\cos$ est paire). Dans $\mathbb{R}$,
$$\cos x=-\frac{\sqrt{2}}{2}\iff x\equiv \frac{3\pi}{4}\pmod{2\pi}\quad\text{ou}\quad x\equiv-\frac{3\pi}{4}\pmod{2\pi}.$$
Sur $[-\pi\,;\,\pi]$, les seules solutions sont donc $-\dfrac{3\pi}{4}$ et $\dfrac{3\pi}{4}$. La bonne réponse est la deuxième proposition (indice 1).

Vérification : $\cos\left(-\dfrac{3\pi}{4}\right)=\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt{2}}{2}$, et les autres propositions correspondent à $\cos x=+\dfrac{\sqrt{2}}{2}$ ($\pm\dfrac{\pi}{4}$) ou à $\cos x=-\dfrac{1}{2}$ ($\pm\dfrac{2\pi}{3}$).`,
          skills: ["Équation cos x = a", "Cercle trigonométrique", "Parité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[0\,;\,2\pi]$ l'équation $\sin(2x)=\dfrac{1}{2}$. Combien cette équation admet-elle de solutions dans $[0\,;\,2\pi]$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Posons $X=2x$. Lorsque $x$ décrit $[0\,;\,2\pi]$, $X$ décrit $[0\,;\,4\pi]$. L'équation devient
$$\sin X=\frac{1}{2}.$$
Or $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$ et, pour tout réel $X$,
$$\sin X=\frac{1}{2}\iff X=\frac{\pi}{6}+2k\pi\quad\text{ou}\quad X=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi,\quad k\in\mathbb{Z}.$$
Cherchons les valeurs de $X$ appartenant à $[0\,;\,4\pi]$ :
- première famille : $k=0$ donne $X=\dfrac{\pi}{6}$ ; $k=1$ donne $X=\dfrac{13\pi}{6}$ ; $k=2$ donne $X=\dfrac{25\pi}{6}>4\pi$. Les valeurs $k\leqslant -1$ sont strictement négatives.
- seconde famille : $k=0$ donne $X=\dfrac{5\pi}{6}$ ; $k=1$ donne $X=\dfrac{17\pi}{6}$ ; $k=2$ donne $X=\dfrac{29\pi}{6}>4\pi$, et $k\leqslant-1$ donne des valeurs négatives.

Il y a donc exactement $4$ valeurs de $X$ dans $[0\,;\,4\pi]$ : $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{13\pi}{6}$ et $\dfrac{17\pi}{6}$. En divisant par $2$, on obtient les quatre solutions de l'équation en $x$ :
$$x=\frac{\pi}{12},\qquad x=\frac{5\pi}{12},\qquad x=\frac{13\pi}{12},\qquad x=\frac{17\pi}{12}.$$
L'équation admet donc
$$4$$
solutions dans $[0\,;\,2\pi]$.`,
          skills: ["Équation sin X = a", "Changement de variable", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'inéquation $\cos x\leqslant-\dfrac{1}{2}$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`,
            r`$\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$`,
            r`$\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$`,
            r`$\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Sur le cercle trigonométrique, $\cos x\leqslant-\dfrac{1}{2}$ signifie que le point $M(x)$ a une abscisse inférieure ou égale à $-\dfrac{1}{2}$, c'est-à-dire qu'il appartient à l'arc du cercle situé à gauche de la droite verticale d'équation $X=-\dfrac{1}{2}$.

Les points du cercle d'abscisse $-\dfrac{1}{2}$ correspondent aux angles $\dfrac{2\pi}{3}$ et $-\dfrac{2\pi}{3}$ (car $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$ et la fonction $\cos$ est paire). Sur $[-\pi\,;\,\pi]$, la fonction $\cos$ est :
- croissante sur $[-\pi\,;\,0]$, de $-1$ à $1$ : elle traverse la valeur $-\dfrac{1}{2}$ en $x=-\dfrac{2\pi}{3}$, donc $\cos x\leqslant-\dfrac{1}{2}$ équivaut à $x\in\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]$ sur cet intervalle ;
- décroissante sur $[0\,;\,\pi]$, de $1$ à $-1$ : elle traverse la valeur $-\dfrac{1}{2}$ en $x=\dfrac{2\pi}{3}$, donc $\cos x\leqslant-\dfrac{1}{2}$ équivaut à $x\in\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ sur cet intervalle.

L'ensemble des solutions dans $[-\pi\,;\,\pi]$ est donc la réunion
$$S=\left[-\pi\,;\,-\frac{2\pi}{3}\right]\cup\left[\frac{2\pi}{3}\,;\,\pi\right].$$
La bonne réponse est la deuxième proposition (indice 1).

Contrôle : en $x=\pi$, $\cos\pi=-1\leqslant-\dfrac{1}{2}$ : $\pi$ doit appartenir à $S$, ce qui élimine les propositions 1 et 4 ; en $x=\dfrac{\pi}{2}$, $\cos\dfrac{\pi}{2}=0>-\dfrac{1}{2}$ : $\dfrac{\pi}{2}$ ne doit pas appartenir à $S$, ce qui élimine la proposition 3.`,
          skills: ["Inéquation trigonométrique", "Fonction cosinus", "Cercle trigonométrique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Convexité de la fonction sinus et tangente",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\sin x$ et $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On s'intéresse à la tangente à $\mathcal{C}$ au point d'abscisse $\dfrac{\pi}{6}$ et à la convexité de $f$ sur $[-\pi\,;\,\pi]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $\dfrac{\pi}{6}$. Donner l'ordonnée de $T$ en fonction de $x$.`,
          answer: { type: "expression", expected: "sqrt(3)/2*(x-pi/6)+1/2" },
          points: 2.25,
          solution: r`La fonction $f(x)=\sin x$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=\cos x.$$
Le coefficient directeur de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $\dfrac{\pi}{6}$ est donc
$$f'\left(\frac{\pi}{6}\right)=\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}.$$
Le point de contact est $A\left(\dfrac{\pi}{6}\,;\,\sin\dfrac{\pi}{6}\right)=A\left(\dfrac{\pi}{6}\,;\,\dfrac{1}{2}\right)$. La tangente $T$ a pour équation
$$y=f'\left(\frac{\pi}{6}\right)\left(x-\frac{\pi}{6}\right)+f\left(\frac{\pi}{6}\right)=\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{6}\right)+\frac{1}{2}.$$
Ainsi, la tangente à $\mathcal{C}$ en $A$ est la droite d'équation
$$y=\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{6}\right)+\frac{1}{2}.$$
On vérifie que pour $x=\dfrac{\pi}{6}$, on retrouve bien $y=\dfrac{1}{2}=f\left(\dfrac{\pi}{6}\right)$.`,
          skills: ["Tangente", "Dérivée de sinus", "Nombre dérivé"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $f''(x)$ et étudier la convexité de $f$ sur $[-\pi\,;\,\pi]$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est concave sur $[0\,;\,\pi]$.`,
            r`$f$ est convexe sur $[-\pi\,;\,0]$.`,
            r`La courbe $\mathcal{C}$ est située au-dessous de la tangente $T$ sur $[0\,;\,\pi]$.`,
            r`La courbe $\mathcal{C}$ est située au-dessous de la tangente $T$ sur $[-\pi\,;\,0]$.`,
            r`Pour tout réel $x$, $f''(x)=\sin x$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.5,
          solution: r`La fonction $f'$ définie par $f'(x)=\cos x$ est dérivable sur $\mathbb{R}$, et pour tout réel $x$,
$$f''(x)=\cos' x=-\sin x.$$
Sur $[-\pi\,;\,\pi]$, le signe de $-\sin x$ est l'opposé de celui de $\sin x$ :
- sur $]-\pi\,;\,0[$, $\sin x<0$, donc $f''(x)=-\sin x>0$ : $f$ est strictement convexe sur $[-\pi\,;\,0]$ ;
- sur $]0\,;\,\pi[$, $\sin x>0$, donc $f''(x)=-\sin x<0$ : $f$ est strictement concave sur $[0\,;\,\pi]$ ;
- en $x=0$, $f''(0)=0$ et $f''$ change de signe : le point $O(0\,;\,0)$ est un point d'inflexion de $\mathcal{C}$.

Rappelons que, sur un intervalle où une fonction dérivable est concave, sa courbe est située au-dessous de chacune de ses tangentes ; sur un intervalle où elle est convexe, sa courbe est située au-dessus de chacune de ses tangentes. Ici le point de contact $A$ d'abscisse $\dfrac{\pi}{6}$ appartient à $[0\,;\,\pi]$ : comme $f$ est concave sur $[0\,;\,\pi]$, la courbe $\mathcal{C}$ est située au-dessous de $T$ sur tout $[0\,;\,\pi]$. En revanche, $T$ n'est pas une tangente en un point de $[-\pi\,;\,0]$, et la comparaison sur cet intervalle se fait directement : en $x=-\dfrac{\pi}{2}$,
$$f\left(-\frac{\pi}{2}\right)=-1,\qquad T\left(-\frac{\pi}{2}\right)=\frac{\sqrt{3}}{2}\left(-\frac{\pi}{2}-\frac{\pi}{6}\right)+\frac{1}{2}=\frac{1}{2}-\frac{\pi\sqrt{3}}{3}\approx -1{,}314,$$
donc $f\left(-\dfrac{\pi}{2}\right)>T\left(-\dfrac{\pi}{2}\right)$ : la courbe est au-dessus de $T$ en ce point, et donc pas au-dessous sur tout $[-\pi\,;\,0]$.

Analysons les propositions :
- proposition 1 : vraie, $f$ est concave sur $[0\,;\,\pi]$ ;
- proposition 2 : vraie, $f$ est convexe sur $[-\pi\,;\,0]$ ;
- proposition 3 : vraie, c'est la conséquence de la concavité sur $[0\,;\,\pi]$ ;
- proposition 4 : fausse, contre-exemple $x=-\dfrac{\pi}{2}$ ci-dessus ;
- proposition 5 : fausse, on a $f''(x)=-\sin x$.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Position relative à la tangente"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'équation $\sin x=\dfrac{\sqrt{3}}{2}$. Donner la plus grande des solutions.`,
          answer: { type: "numeric", value: (2 * Math.PI) / 3 },
          points: 1.5,
          solution: r`On sait que $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$. Pour tout réel $x$,
$$\sin x=\frac{\sqrt{3}}{2}\iff x=\frac{\pi}{3}+2k\pi\quad\text{ou}\quad x=\pi-\frac{\pi}{3}+2k\pi=\frac{2\pi}{3}+2k\pi,\quad k\in\mathbb{Z}.$$
Cherchons les solutions qui appartiennent à $[-\pi\,;\,\pi]$ :
- famille $x=\dfrac{\pi}{3}+2k\pi$ : $k=0$ donne $x=\dfrac{\pi}{3}$ ; $k=1$ donne $x=\dfrac{7\pi}{3}>\pi$ ; $k=-1$ donne $x=-\dfrac{5\pi}{3}<-\pi$. Seule solution retenue : $\dfrac{\pi}{3}$.
- famille $x=\dfrac{2\pi}{3}+2k\pi$ : $k=0$ donne $x=\dfrac{2\pi}{3}$ ; $k=1$ donne $x=\dfrac{8\pi}{3}>\pi$ ; $k=-1$ donne $x=-\dfrac{4\pi}{3}<-\pi$. Seule solution retenue : $\dfrac{2\pi}{3}$.

Les solutions dans $[-\pi\,;\,\pi]$ sont donc $\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$. Comme $\dfrac{2\pi}{3}>\dfrac{\pi}{3}$, la plus grande solution est
$$x=\frac{2\pi}{3}.$$
Contrôle : $\sin\dfrac{2\pi}{3}=\sin\left(\pi-\dfrac{\pi}{3}\right)=\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$.`,
          skills: ["Équation sin x = a", "Symétrie sin(pi - x)", "Solutions sur un intervalle"],
        },
      ],
    },
  ],
};

export default exam;
