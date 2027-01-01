import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions trigonométriques n°3.
 * Quatre exercices : étude de 2 sin(2x - pi/4) + 1, équations et inéquation,
 * convexité de cosinus, étude de sin x / x.
 */
const exam: Exam = {
  id: "llg-tle-trigonometrie-3",
  levelId: "terminale",
  chapterId: "tle-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Fonctions trigonométriques (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : étude complète d'une fonction sinusoïdale, équations et inéquation, convexité de la fonction cosinus, étude de sin x sur x. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions trigonométriques",
    "Convexité",
    "Inéquations trigonométriques",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Étude complète d'une fonction sinusoïdale",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=2\sin\left(2x-\frac{\pi}{4}\right)+1.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On étudie $f$ sur l'intervalle $[0\,;\,\pi]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est périodique, puis déterminer sa plus petite période strictement positive $T$ (valeur exacte).`,
          answer: { type: "numeric", value: Math.PI },
          points: 1,
          solution: r`Pour tout réel $x$,
$$f(x+\pi)=2\sin\left(2x+2\pi-\frac{\pi}{4}\right)+1=2\sin\left(2x-\frac{\pi}{4}\right)+1=f(x),$$
car la fonction $\sin$ est de période $2\pi$. La fonction $f$ est donc périodique de période $\pi$.

Si $T>0$ est une période de $f$, alors en $x=\dfrac{\pi}{8}$ on a $f\left(\dfrac{\pi}{8}\right)=2\sin 0+1=1$ et $f\left(\dfrac{\pi}{8}+T\right)=1$, donc $2\sin(2T)=0$, soit $2T=k\pi$ avec $k\in\mathbb{Z}$, c'est-à-dire $T=\dfrac{k\pi}{2}$. La plus petite période positive est donc $\dfrac{\pi}{2}$ ou $\pi$. Or
$$f(0)=2\sin\left(-\frac{\pi}{4}\right)+1=1-\sqrt{2}\neq f\left(\frac{\pi}{2}\right)=2\sin\left(\pi-\frac{\pi}{4}\right)+1=1+\sqrt{2},$$
donc $\dfrac{\pi}{2}$ n'est pas une période. La plus petite période de $f$ est ainsi
$$T=\pi.$$`,
          skills: ["Périodicité", "Fonction sinus", "Plus petite période"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4*cos(2*x-pi/4)" },
          points: 1.25,
          solution: r`La fonction $u:x\mapsto 2x-\dfrac{\pi}{4}$ est dérivable sur $\mathbb{R}$, de dérivée $u'(x)=2$, et la fonction $\sin$ est dérivable sur $\mathbb{R}$. Par composition, $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=2\times u'(x)\cos\bigl(u(x)\bigr)=2\times 2\cos\left(2x-\frac{\pi}{4}\right)=4\cos\left(2x-\frac{\pi}{4}\right).$$
La constante $1$ a pour dérivée $0$. Ainsi,
$$f'(x)=4\cos\left(2x-\frac{\pi}{4}\right).$$`,
          skills: ["Dérivation", "Fonction composée", "Fonction cosinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Dresser le tableau de variations de $f$ sur $[0\,;\,\pi]$ et donner l'abscisse exacte du point où $f$ atteint son maximum sur $[0\,;\,\pi]$.`,
          answer: { type: "numeric", value: (3 * Math.PI) / 8 },
          points: 1.5,
          solution: r`Résolvons $f'(x)=0$ sur $[0\,;\,\pi]$ :
$$4\cos\left(2x-\frac{\pi}{4}\right)=0\iff 2x-\frac{\pi}{4}=\frac{\pi}{2}+k\pi,\quad k\in\mathbb{Z}\iff x=\frac{3\pi}{8}+\frac{k\pi}{2},\quad k\in\mathbb{Z}.$$
Dans $[0\,;\,\pi]$, on obtient $k=0$ (soit $x=\dfrac{3\pi}{8}$) et $k=1$ (soit $x=\dfrac{7\pi}{8}$). Les autres valeurs de $k$ donnent des réels hors de $[0\,;\,\pi]$.

Posons $X=2x-\dfrac{\pi}{4}$ : quand $x$ décrit $[0\,;\,\pi]$, $X$ décrit $\left[-\dfrac{\pi}{4}\,;\,\dfrac{7\pi}{4}\right]$. Sur cet intervalle, $\cos X>0$ pour $X\in\left]-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{2}\right[$ et $X\in\left]\dfrac{3\pi}{2}\,;\,\dfrac{7\pi}{4}\right]$, et $\cos X<0$ pour $X\in\left]\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{2}\right[$. Ainsi, $f'$ est positive sur $\left[0\,;\,\dfrac{3\pi}{8}\right]$ et sur $\left[\dfrac{7\pi}{8}\,;\,\pi\right]$, négative sur $\left[\dfrac{3\pi}{8}\,;\,\dfrac{7\pi}{8}\right]$.

Calculons les valeurs de $f$ :
$$f(0)=1-\sqrt{2},\qquad f\left(\frac{3\pi}{8}\right)=2\sin\frac{\pi}{2}+1=3,$$
$$f\left(\frac{7\pi}{8}\right)=2\sin\frac{3\pi}{2}+1=-2+1=-1,\qquad f(\pi)=1-\sqrt{2}.$$
Le tableau de variations est donc :
$$\begin{array}{c|ccccc}
x & 0 & & \frac{3\pi}{8} & & \frac{7\pi}{8} & & \pi \\ \hline
f'(x) & & + & 0 & - & 0 & + & \\ \hline
f(x) & 1-\sqrt{2} & \nearrow & 3 & \searrow & -1 & \nearrow & 1-\sqrt{2}
\end{array}$$
Le maximum de $f$ sur $[0\,;\,\pi]$ vaut $3$ et il est atteint en
$$x=\frac{3\pi}{8}.$$`,
          skills: ["Équation trigonométrique", "Tableau de variations", "Maximum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le coefficient directeur de la tangente à $\mathcal{C}_f$ au point d'abscisse $0$. Donner sa valeur exacte.`,
          answer: { type: "numeric", value: 2 * Math.SQRT2 },
          points: 1.25,
          solution: r`Le coefficient directeur de la tangente à $\mathcal{C}_f$ au point d'abscisse $0$ est le nombre dérivé $f'(0)$. D'après la question 2,
$$f'(0)=4\cos\left(2\times 0-\frac{\pi}{4}\right)=4\cos\left(-\frac{\pi}{4}\right).$$
La fonction $\cos$ est paire, donc $\cos\left(-\dfrac{\pi}{4}\right)=\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{2}$. On en déduit
$$f'(0)=4\times\frac{\sqrt{2}}{2}=2\sqrt{2}.$$
Le coefficient directeur de la tangente cherchée est donc
$$2\sqrt{2}.$$
On peut aussi écrire l'équation de cette tangente :
$$y=f'(0)(x-0)+f(0)=2\sqrt{2}\,x+1-\sqrt{2}.$$`,
          skills: ["Nombre dérivé", "Tangente", "Valeur remarquable"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations et inéquation sur le cercle trigonométrique",
      statement: r`Cet exercice rassemble une inéquation du type $\sin x\leqslant a$, une équation du type $\cos(2x)=\cos\alpha$ et quelques questions de synthèse sur les équations $\sin(3x)=0$ et $\cos(2x)=0$. Toutes les résolutions s'appuient sur le cercle trigonométrique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $[0\,;\,2\pi]$ l'inéquation $\sin x\leqslant-\dfrac{1}{2}$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`,
            r`$\left[\dfrac{7\pi}{6}\,;\,\dfrac{11\pi}{6}\right]$`,
            r`$\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,2\pi\right]$`,
            r`$\left[\dfrac{4\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Sur le cercle trigonométrique, $\sin x\leqslant-\dfrac{1}{2}$ signifie que le point $M(x)$ a une ordonnée inférieure ou égale à $-\dfrac{1}{2}$ : il appartient à l'arc situé au-dessous de la droite horizontale d'équation $Y=-\dfrac{1}{2}$.

Les points du cercle d'ordonnée $-\dfrac{1}{2}$ correspondent aux angles $\dfrac{7\pi}{6}$ et $\dfrac{11\pi}{6}$ (car $\sin\dfrac{7\pi}{6}=-\sin\dfrac{\pi}{6}=-\dfrac{1}{2}$ et $\sin\dfrac{11\pi}{6}=-\sin\dfrac{\pi}{6}=-\dfrac{1}{2}$). Sur $[0\,;\,2\pi]$, la fonction $\sin$ :
- décroît de $0$ à $-1$ sur $\left[\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{2}\right]$ et atteint $-\dfrac{1}{2}$ en $x=\dfrac{7\pi}{6}$ ; elle reste ensuite inférieure ou égale à $-\dfrac{1}{2}$ jusqu'en $x=\dfrac{11\pi}{6}$ (où elle repasse par $-\dfrac{1}{2}$ en croissant) ;
- est strictement supérieure à $-\dfrac{1}{2}$ sur $\left[0\,;\,\dfrac{7\pi}{6}\right[$ et sur $\left]\dfrac{11\pi}{6}\,;\,2\pi\right]$.

L'ensemble des solutions est donc
$$S=\left[\dfrac{7\pi}{6}\,;\,\dfrac{11\pi}{6}\right].$$
C'est la deuxième proposition (indice 1).

Contrôle : en $x=\dfrac{3\pi}{2}$, $\sin\dfrac{3\pi}{2}=-1\leqslant-\dfrac{1}{2}$ : $\dfrac{3\pi}{2}\in S$, ce qui élimine les propositions 1, 3 et 4.`,
          skills: ["Inéquation trigonométrique", "Fonction sinus", "Cercle trigonométrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'équation $\cos(2x)=\cos\left(\dfrac{\pi}{3}\right)$. Donner la plus grande des solutions.`,
          answer: { type: "numeric", value: (5 * Math.PI) / 6 },
          points: 1.75,
          solution: r`Pour tout réel $x$,
$$\cos(2x)=\cos\frac{\pi}{3}\iff 2x=\frac{\pi}{3}+2k\pi\quad\text{ou}\quad 2x=-\frac{\pi}{3}+2k\pi,\quad k\in\mathbb{Z},$$
c'est-à-dire
$$x=\frac{\pi}{6}+k\pi\quad\text{ou}\quad x=-\frac{\pi}{6}+k\pi,\quad k\in\mathbb{Z}.$$
Cherchons les solutions dans $[-\pi\,;\,\pi]$ :
- famille $x=\dfrac{\pi}{6}+k\pi$ : $k=-1$ donne $x=-\dfrac{5\pi}{6}$ ; $k=0$ donne $x=\dfrac{\pi}{6}$ ; $k=1$ donne $x=\dfrac{7\pi}{6}>\pi$ ; $k=-2$ donne $x=-\dfrac{11\pi}{6}<-\pi$.
- famille $x=-\dfrac{\pi}{6}+k\pi$ : $k=0$ donne $x=-\dfrac{\pi}{6}$ ; $k=1$ donne $x=\dfrac{5\pi}{6}$ ; $k=2$ donne $x=\dfrac{11\pi}{6}>\pi$ ; $k=-1$ donne $x=-\dfrac{7\pi}{6}<-\pi$.

Les solutions dans $[-\pi\,;\,\pi]$ sont donc
$$-\frac{5\pi}{6},\quad -\frac{\pi}{6},\quad \frac{\pi}{6},\quad \frac{5\pi}{6}.$$
La plus grande d'entre elles est
$$x=\frac{5\pi}{6}.$$
Contrôle : $2\times\dfrac{5\pi}{6}=\dfrac{5\pi}{3}$ et $\cos\dfrac{5\pi}{3}=\cos\left(2\pi-\dfrac{\pi}{3}\right)=\cos\dfrac{\pi}{3}$.`,
          skills: ["Équation cos X = cos alpha", "Changement de variable", "Solutions sur un intervalle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Les solutions dans $\mathbb{R}$ de $\sin(3x)=0$ sont les réels $x=\dfrac{k\pi}{3}$, $k\in\mathbb{Z}$.`,
            r`Les solutions dans $\mathbb{R}$ de $\cos(2x)=0$ sont les réels $x=\dfrac{\pi}{4}+\dfrac{k\pi}{2}$, $k\in\mathbb{Z}$.`,
            r`L'équation $\sin(3x)=0$ admet exactement $6$ solutions dans $[0\,;\,2\pi[$.`,
            r`L'équation $\cos(2x)=0$ admet exactement $3$ solutions dans $[0\,;\,\pi]$.`,
            r`L'équation $\sin x=2$ admet exactement deux solutions dans $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`**Propositions 1 et 3 : équation $\sin(3x)=0$.** Pour tout réel $x$,
$$\sin(3x)=0\iff 3x=k\pi,\quad k\in\mathbb{Z}\iff x=\frac{k\pi}{3},\quad k\in\mathbb{Z}.$$
La proposition 1 est vraie. Dans $[0\,;\,2\pi[$, on cherche les entiers $k$ tels que $0\leqslant\dfrac{k\pi}{3}<2\pi$, soit $0\leqslant k<6$ : les valeurs $k=0,1,2,3,4,5$ conviennent, ce qui donne $6$ solutions ($0$, $\dfrac{\pi}{3}$, $\dfrac{2\pi}{3}$, $\pi$, $\dfrac{4\pi}{3}$, $\dfrac{5\pi}{3}$). La proposition 3 est vraie.

**Propositions 2 et 4 : équation $\cos(2x)=0$.** Pour tout réel $x$,
$$\cos(2x)=0\iff 2x=\frac{\pi}{2}+k\pi,\quad k\in\mathbb{Z}\iff x=\frac{\pi}{4}+\frac{k\pi}{2},\quad k\in\mathbb{Z}.$$
La proposition 2 est vraie. Dans $[0\,;\,\pi]$, on cherche les entiers $k$ tels que $0\leqslant\dfrac{\pi}{4}+\dfrac{k\pi}{2}\leqslant\pi$, c'est-à-dire $-\dfrac{1}{2}\leqslant k\leqslant\dfrac{3}{2}$ : les entiers $k=0$ et $k=1$ conviennent, d'où deux solutions seulement, $x=\dfrac{\pi}{4}$ et $x=\dfrac{3\pi}{4}$. La proposition 4 est donc fausse.

**Proposition 5.** Pour tout réel $x$, $\sin x\in[-1\,;\,1]$, donc $\sin x=2$ n'a aucune solution dans $\mathbb{R}$. La proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Équations trigonométriques", "Dénombrement", "Borne d'une fonction trigonométrique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Convexité de la fonction cosinus et inégalités",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\cos x$ et $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On étudie la convexité de $f$ sur $[0\,;\,\pi]$, la tangente en un point de $\mathcal{C}$ et quelques inégalités qui en découlent.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est deux fois dérivable sur $\mathbb{R}$ et donner l'expression de $f''(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-cos(x)" },
          points: 1.25,
          solution: r`La fonction $f(x)=\cos x$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=-\sin x.$$
La fonction $f'$ est elle aussi dérivable sur $\mathbb{R}$ (car $\sin$ l'est) et, pour tout réel $x$, en dérivant $f'(x)=-\sin x$ et en utilisant $(\sin x)'=\cos x$, on obtient
$$f''(x)=-\cos x.$$
Ainsi, pour tout réel $x$,
$$f''(x)=-\cos x.$$`,
          skills: ["Dérivée seconde", "Fonction cosinus", "Fonction sinus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f''(x)$ sur $[0\,;\,\pi]$ et en déduire la convexité de $f$ sur $[0\,;\,\pi]$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est concave sur $\left[0\,;\,\dfrac{\pi}{2}\right]$.`,
            r`$f$ est convexe sur $\left[\dfrac{\pi}{2}\,;\,\pi\right]$.`,
            r`Le point de coordonnées $\left(\dfrac{\pi}{2}\,;\,0\right)$ est un point d'inflexion de $\mathcal{C}$.`,
            r`Pour tout réel $x$, $f''(x)=\cos x$.`,
            r`$f$ est convexe sur $[0\,;\,\pi]$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`D'après la question 1, $f''(x)=-\cos x$. Sur $[0\,;\,\pi]$ :
- si $x\in\left[0\,;\,\dfrac{\pi}{2}\right[$, alors $\cos x>0$, donc $f''(x)=-\cos x<0$ : $f$ est strictement concave sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ ;
- si $x\in\left]\dfrac{\pi}{2}\,;\,\pi\right]$, alors $\cos x<0$, donc $f''(x)=-\cos x>0$ : $f$ est strictement convexe sur $\left[\dfrac{\pi}{2}\,;\,\pi\right]$ ;
- en $x=\dfrac{\pi}{2}$, $f''\left(\dfrac{\pi}{2}\right)=-\cos\dfrac{\pi}{2}=0$ et $f''$ change de signe : le point $I\left(\dfrac{\pi}{2}\,;\,\cos\dfrac{\pi}{2}\right)=I\left(\dfrac{\pi}{2}\,;\,0\right)$ est un point d'inflexion de $\mathcal{C}$.

Analysons les propositions :
- proposition 1 : vraie, $f$ est concave sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ ;
- proposition 2 : vraie, $f$ est convexe sur $\left[\dfrac{\pi}{2}\,;\,\pi\right]$ ;
- proposition 3 : vraie, $I\left(\dfrac{\pi}{2}\,;\,0\right)$ est un point d'inflexion ;
- proposition 4 : fausse, $f''(x)=-\cos x$ ;
- proposition 5 : fausse, $f$ change de convexité en $\dfrac{\pi}{2}$ : elle est concave puis convexe sur $[0\,;\,\pi]$.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Convexité", "Signe de la dérivée seconde", "Point d'inflexion"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $\dfrac{\pi}{3}$. Donner l'ordonnée de $T$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-sqrt(3)/2*(x-pi/3)+1/2" },
          points: 1.5,
          solution: r`Le point de contact est $A\left(\dfrac{\pi}{3}\,;\,\cos\dfrac{\pi}{3}\right)=A\left(\dfrac{\pi}{3}\,;\,\dfrac{1}{2}\right)$. Le coefficient directeur de la tangente en $A$ est
$$f'\left(\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}=-\frac{\sqrt{3}}{2}.$$
La tangente $T$ a donc pour équation
$$y=f'\left(\frac{\pi}{3}\right)\left(x-\frac{\pi}{3}\right)+f\left(\frac{\pi}{3}\right)=-\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{3}\right)+\frac{1}{2}.$$
Ainsi, l'ordonnée de $T$ en fonction de $x$ est
$$y=-\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{3}\right)+\frac{1}{2}.$$
On vérifie que pour $x=\dfrac{\pi}{3}$, on obtient $y=\dfrac{1}{2}=f\left(\dfrac{\pi}{3}\right)$.`,
          skills: ["Tangente", "Nombre dérivé", "Fonction cosinus"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant la concavité de $f$ sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ et la convexité de $f$ sur $\left[\dfrac{\pi}{2}\,;\,\pi\right]$, parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$, $\cos x\geqslant 1-\dfrac{2x}{\pi}$.`,
            r`Pour tout $x\in[0\,;\,\pi]$, $\cos x\geqslant 1-\dfrac{2x}{\pi}$.`,
            r`Sur $[0\,;\,\pi]$, la courbe $\mathcal{C}$ est située au-dessus de sa tangente $T$.`,
            r`$\cos\dfrac{\pi}{4}=\dfrac{1}{2}$.`,
            r`Pour tout $x\in\left[\dfrac{\pi}{2}\,;\,\pi\right]$, $\cos x\leqslant 1-\dfrac{2x}{\pi}$.`,
          ],
          answer: { type: "multi", correct: [0, 4] },
          points: 1.5,
          solution: r`Posons $g(x)=1-\dfrac{2x}{\pi}$ ; $g$ est une fonction affine, de courbe la droite $\Delta$ passant par les points $\left(0\,;\,1\right)$ et $\left(\dfrac{\pi}{2}\,;\,0\right)$.

**Sur $\left[0\,;\,\dfrac{\pi}{2}\right]$.** La fonction $f$ est concave, donc sa courbe est située au-dessus de toute corde joignant deux de ses points. La corde joignant $\left(0\,;\,1\right)$ et $\left(\dfrac{\pi}{2}\,;\,0\right)$ est le segment de $\Delta$, d'équation $y=1-\dfrac{2x}{\pi}$. On a donc, pour tout $x\in\left[0\,;\,\dfrac{\pi}{2}\right]$,
$$\cos x\geqslant 1-\frac{2x}{\pi}.$$
La proposition 1 est vraie.

**Sur $[0\,;\,\pi]$.** L'inégalité précédente tombe en défaut au-delà de $\dfrac{\pi}{2}$ : par exemple pour $x=\dfrac{3\pi}{4}$,
$$\cos\frac{3\pi}{4}=-\frac{\sqrt{2}}{2}\approx -0{,}707\qquad\text{alors que}\qquad 1-\frac{2}{\pi}\times\frac{3\pi}{4}=1-\frac{3}{2}=-\frac{1}{2}=-0{,}5.$$
On a bien $-\dfrac{\sqrt{2}}{2}<-\dfrac{1}{2}$, donc l'inégalité $\cos x\geqslant 1-\dfrac{2x}{\pi}$ est fausse en $x=\dfrac{3\pi}{4}$. La proposition 2 est fausse.

**Position par rapport à la tangente $T$ en $\dfrac{\pi}{3}$.** Sur $\left[0\,;\,\dfrac{\pi}{2}\right]$, $f$ est concave, donc $\mathcal{C}$ est au-dessous de ses tangentes, en particulier au-dessous de $T$ : la proposition 3, qui affirme le contraire sur tout $[0\,;\,\pi]$, est fausse. On peut aussi vérifier en $x=0$ : $T(0)=-\dfrac{\sqrt{3}}{2}\left(-\dfrac{\pi}{3}\right)+\dfrac{1}{2}=\dfrac{\pi\sqrt{3}}{6}+\dfrac{1}{2}\approx 1{,}407>1=\cos 0$, donc $\mathcal{C}$ est bien au-dessous de $T$ en $0$.

**Proposition 4.** On sait que $\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{2}\approx 0{,}707\neq\dfrac{1}{2}$ : la proposition 4 est fausse.

**Sur $\left[\dfrac{\pi}{2}\,;\,\pi\right]$.** La fonction $f$ est convexe, donc sa courbe est située au-dessous de la corde joignant $\left(\dfrac{\pi}{2}\,;\,0\right)$ et $\left(\pi\,;\,-1\right)$. Cette corde a pour équation $y=-\dfrac{2}{\pi}\left(x-\dfrac{\pi}{2}\right)=1-\dfrac{2x}{\pi}$. Ainsi, pour tout $x\in\left[\dfrac{\pi}{2}\,;\,\pi\right]$,
$$\cos x\leqslant 1-\frac{2x}{\pi}.$$
La proposition 5 est vraie.

Les propositions vraies sont donc les propositions 1 et 5 (indices 0 et 4).`,
          skills: ["Convexité", "Inégalité", "Corde et tangente", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Étude de la fonction sinus sur x",
      statement: r`On considère la fonction $f$ définie sur $]0\,;\,\pi]$ par
$$f(x)=\frac{\sin x}{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On étudie les variations de $f$ sur $]0\,;\,\pi]$ à l'aide d'une fonction auxiliaire.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $]0\,;\,\pi]$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x*cos(x)-sin(x))/x^2" },
          points: 1.25,
          solution: r`Sur $]0\,;\,\pi]$, la fonction $u(x)=\sin x$ est dérivable et la fonction $v(x)=x$ est dérivable et ne s'annule pas. Par quotient, $f=\dfrac{u}{v}$ est dérivable sur $]0\,;\,\pi]$ et, pour tout $x\in]0\,;\,\pi]$,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{x\cos x-\sin x}{x^2}.$$
Ainsi,
$$f'(x)=\frac{x\cos x-\sin x}{x^2}.$$`,
          skills: ["Dérivation", "Quotient", "Fonction sinus"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $g(x)=x\cos x-\sin x$ pour $x\in[0\,;\,\pi]$. Calculer $g'(x)$ et montrer que $g(x)<0$ pour tout $x\in]0\,;\,\pi]$. En déduire les variations de $f$ sur $]0\,;\,\pi]$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $x\in]0\,;\,\pi]$, $f'(x)$ a le signe de $x\cos x-\sin x$.`,
            r`Pour tout $x\in]0\,;\,\pi]$, $x\cos x-\sin x<0$.`,
            r`La fonction $f$ est strictement décroissante sur $]0\,;\,\pi]$.`,
            r`Pour tout $x\in]0\,;\,\pi]$, $\sin x\geqslant x$.`,
            r`La fonction $f$ est strictement croissante sur $]0\,;\,\pi]$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`La fonction $g(x)=x\cos x-\sin x$ est dérivable sur $[0\,;\,\pi]$ comme somme de fonctions dérivables, et pour tout $x\in[0\,;\,\pi]$,
$$g'(x)=\bigl(\cos x+x(-\sin x)\bigr)-\cos x=-x\sin x.$$
Sur $]0\,;\,\pi]$, on a $x>0$ et $\sin x\geqslant 0$, avec $\sin x>0$ sur $]0\,;\,\pi[$. Donc $g'(x)\leqslant 0$ sur $[0\,;\,\pi]$, avec $g'(x)<0$ sur $]0\,;\,\pi[$ et $g'(\pi)=0$. La fonction $g$ est donc strictement décroissante sur $[0\,;\,\pi]$. Comme $g(0)=0\times\cos 0-\sin 0=0$, on en déduit que pour tout $x\in]0\,;\,\pi]$,
$$g(x)<g(0)=0.$$
Ainsi, $x\cos x-\sin x<0$ sur $]0\,;\,\pi]$.

Pour tout $x\in]0\,;\,\pi]$, le dénominateur $x^2$ de $f'(x)$ est strictement positif : $f'(x)$ a donc le signe de son numérateur $x\cos x-\sin x$, qui est strictement négatif. Par conséquent, $f'(x)<0$ pour tout $x\in]0\,;\,\pi]$ et $f$ est strictement décroissante sur $]0\,;\,\pi]$.

Analysons les propositions :
- proposition 1 : vraie, $x^2>0$ sur $]0\,;\,\pi]$, donc $f'$ a le signe de $x\cos x-\sin x$ ;
- proposition 2 : vraie, c'est le résultat établi ci-dessus ;
- proposition 3 : vraie, $f'<0$ sur $]0\,;\,\pi]$ ;
- proposition 4 : fausse, on a au contraire $\sin x<x$ pour tout $x\in]0\,;\,\pi]$ (car $g(x)=x\cos x-\sin x<0$ et $\cos x<1$ sur $]0\,;\,\pi]$, donc $\sin x<x\cos x<x$) ;
- proposition 5 : fausse, $f$ est décroissante et non croissante.

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Fonction auxiliaire", "Dérivée seconde", "Variations", "Inégalité sin x < x"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur exacte de $f\left(\dfrac{\pi}{3}\right)$.`,
          answer: { type: "numeric", value: (3 * Math.sqrt(3)) / (2 * Math.PI) },
          points: 1.5,
          solution: r`Par définition, pour $x=\dfrac{\pi}{3}$ (qui appartient bien à $]0\,;\,\pi]$),
$$f\left(\frac{\pi}{3}\right)=\frac{\sin\frac{\pi}{3}}{\frac{\pi}{3}}=\frac{\frac{\sqrt{3}}{2}}{\frac{\pi}{3}}=\frac{\sqrt{3}}{2}\times\frac{3}{\pi}=\frac{3\sqrt{3}}{2\pi}.$$
La valeur exacte demandée est donc
$$f\left(\frac{\pi}{3}\right)=\frac{3\sqrt{3}}{2\pi}\approx 0{,}827.$$
On peut contrôler la cohérence avec la décroissance de $f$ : pour $x$ voisin de $0$, $\sin x\approx x$ donc $f(x)\approx 1$, et $f\left(\dfrac{\pi}{3}\right)\approx 0{,}827<1$, ce qui est bien conforme au fait que $f$ décroît sur $]0\,;\,\pi]$. De plus, $f(\pi)=\dfrac{\sin\pi}{\pi}=0$.`,
          skills: ["Valeur exacte", "Fonction sinus sur x", "Valeurs remarquables"],
        },
      ],
    },
  ],
};

export default exam;
