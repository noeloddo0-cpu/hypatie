import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions trigonométriques n°2.
 * Étude guidée de 2 cos(2x + pi/3), équations et inéquation, problème
 * d'étude de f(x) = x - 2 sin x sur [-pi, pi].
 */
const exam: Exam = {
  id: "llg-tle-trigonometrie-2",
  levelId: "terminale",
  chapterId: "tle-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Fonctions trigonométriques (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : étude guidée d'une fonction cosinus, équations et inéquation trigonométriques, problème d'étude de x moins 2 sin x. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions trigonométriques",
    "Inéquations trigonométriques",
    "Variations",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Étude guidée d'une fonction cosinus",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=2\cos\left(2x+\frac{\pi}{3}\right).$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé et l'on étudie $f$ sur l'intervalle $[0\,;\,\pi]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est périodique et déterminer sa plus petite période strictement positive $T$. Donner la valeur exacte de $T$.`,
          answer: { type: "numeric", value: Math.PI },
          points: 1,
          solution: r`Pour tout réel $x$,
$$f(x+\pi)=2\cos\left(2x+2\pi+\frac{\pi}{3}\right)=2\cos\left(2x+\frac{\pi}{3}\right)=f(x),$$
car la fonction $\cos$ est de période $2\pi$. La fonction $f$ est donc périodique de période $\pi$.

Montrons que $\pi$ est la plus petite période strictement positive. Si $T>0$ est une période de $f$, alors pour tout réel $x$, $\cos\left(2x+2T+\dfrac{\pi}{3}\right)=\cos\left(2x+\dfrac{\pi}{3}\right)$. En $x=-\dfrac{\pi}{6}$, on obtient $\cos(2T)=\cos 0=1$, donc $2T=2k\pi$ avec $k\in\mathbb{Z}$, c'est-à-dire $T=k\pi$. La plus petite valeur strictement positive possible est donc $T=\pi$ (et $T=\pi$ convient).
Ainsi, la période de $f$ est
$$T=\pi.$$
On peut donc étudier $f$ sur n'importe quel intervalle de longueur $\pi$, en particulier $[0\,;\,\pi]$.`,
          skills: ["Périodicité", "Fonction cosinus", "Plus petite période"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-4*sin(2*x+pi/3)" },
          points: 1.25,
          solution: r`La fonction $u:x\mapsto 2x+\dfrac{\pi}{3}$ est dérivable sur $\mathbb{R}$, de dérivée $u'(x)=2$, et la fonction $\cos$ est dérivable sur $\mathbb{R}$. Par composition, $f=2\cos\circ u$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=2\times \bigl(-u'(x)\sin(u(x))\bigr)=2\times\left(-2\sin\left(2x+\frac{\pi}{3}\right)\right)=-4\sin\left(2x+\frac{\pi}{3}\right).$$
Ainsi, pour tout réel $x$,
$$f'(x)=-4\sin\left(2x+\frac{\pi}{3}\right).$$`,
          skills: ["Dérivation", "Fonction composée", "Fonction sinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[0\,;\,\pi]$ l'équation $f'(x)=0$, puis dresser le tableau de variations de $f$ sur $[0\,;\,\pi]$. Donner l'abscisse exacte du point où $f$ atteint son minimum sur $[0\,;\,\pi]$.`,
          answer: { type: "numeric", value: Math.PI / 3 },
          points: 1.5,
          solution: r`Pour tout réel $x$,
$$f'(x)=0\iff \sin\left(2x+\frac{\pi}{3}\right)=0\iff 2x+\frac{\pi}{3}=k\pi,\quad k\in\mathbb{Z}\iff x=-\frac{\pi}{6}+\frac{k\pi}{2},\quad k\in\mathbb{Z}.$$
Cherchons les solutions dans $[0\,;\,\pi]$ : on a $0\leqslant -\dfrac{\pi}{6}+\dfrac{k\pi}{2}\leqslant\pi$, soit $\dfrac{1}{3}\leqslant k\leqslant\dfrac{7}{3}$. Les entiers convenables sont $k=1$ et $k=2$, d'où les deux solutions
$$x_1=\frac{\pi}{3}\qquad\text{et}\qquad x_2=\frac{5\pi}{6}.$$
Étudions le signe de $f'(x)=-4\sin\left(2x+\dfrac{\pi}{3}\right)$. Posons $X=2x+\dfrac{\pi}{3}$ ; quand $x$ décrit $[0\,;\,\pi]$, $X$ décrit $\left[\dfrac{\pi}{3}\,;\,\dfrac{7\pi}{3}\right]$. Sur cet intervalle, $\sin X>0$ pour $X\in\left]\dfrac{\pi}{3}\,;\,\pi\right[$ et $X\in\left]2\pi\,;\,\dfrac{7\pi}{3}\right]$, et $\sin X<0$ pour $X\in\left]\pi\,;\,2\pi\right[$. Comme $f'=-4\sin X$, le signe de $f'$ est l'opposé de celui de $\sin X$ :
- $f'(x)<0$ sur $\left[0\,;\,\dfrac{\pi}{3}\right[$ et sur $\left]\dfrac{5\pi}{6}\,;\,\pi\right]$ ;
- $f'(x)>0$ sur $\left]\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{6}\right[$.

Calculons les valeurs de $f$ :
$$f(0)=2\cos\frac{\pi}{3}=1,$$
$$f\left(\frac{\pi}{3}\right)=2\cos\left(\frac{2\pi}{3}+\frac{\pi}{3}\right)=2\cos\pi=-2,$$
$$f\left(\frac{5\pi}{6}\right)=2\cos\left(\frac{5\pi}{3}+\frac{\pi}{3}\right)=2\cos 2\pi=2,$$
$$f(\pi)=2\cos\left(2\pi+\frac{\pi}{3}\right)=2\cos\frac{\pi}{3}=1.$$
Le tableau de variations sur $[0\,;\,\pi]$ est donc :
$$\begin{array}{c|ccccc}
x & 0 & & \frac{\pi}{3} & & \frac{5\pi}{6} & & \pi \\ \hline
f'(x) & & - & 0 & + & 0 & - & \\ \hline
f(x) & 1 & \searrow & -2 & \nearrow & 2 & \searrow & 1
\end{array}$$
Le minimum de $f$ sur $[0\,;\,\pi]$ vaut donc $-2$ et il est atteint en
$$x=\frac{\pi}{3}.$$`,
          skills: ["Équation trigonométrique", "Tableau de variations", "Minimum"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`À l'aide du tableau de variations précédent, parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f$ est strictement décroissante sur $\left[0\,;\,\dfrac{\pi}{3}\right]$.`,
            r`$f$ est strictement croissante sur $\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{6}\right]$.`,
            r`$f(0)=f(\pi)$.`,
            r`Le maximum de $f$ sur $[0\,;\,\pi]$ vaut $2$ et est atteint en $x=\dfrac{\pi}{3}$.`,
            r`$f'\left(\dfrac{\pi}{2}\right)=-2\sqrt{3}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`D'après le tableau de variations établi à la question 3 :
- $f$ est strictement décroissante sur $\left[0\,;\,\dfrac{\pi}{3}\right]$ : proposition 1 vraie ;
- $f$ est strictement croissante sur $\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{6}\right]$ : proposition 2 vraie ;
- $f(0)=1$ et $f(\pi)=1$, donc $f(0)=f(\pi)$ : proposition 3 vraie ;
- le maximum sur $[0\,;\,\pi]$ vaut bien $2$, mais il est atteint en $x=\dfrac{5\pi}{6}$ et non en $x=\dfrac{\pi}{3}$ (où $f$ atteint son minimum $-2$) : proposition 4 fausse ;
- calculons $f'\left(\dfrac{\pi}{2}\right)$ :
$$f'\left(\frac{\pi}{2}\right)=-4\sin\left(2\times\frac{\pi}{2}+\frac{\pi}{3}\right)=-4\sin\left(\pi+\frac{\pi}{3}\right)=-4\times\left(-\sin\frac{\pi}{3}\right)=4\times\frac{\sqrt{3}}{2}=2\sqrt{3}.$$
La proposition 5 est donc fausse (c'est $2\sqrt{3}$ et non $-2\sqrt{3}$).

Les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Lecture d'un tableau de variations", "Dérivée", "Valeurs remarquables"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations et inéquation trigonométriques",
      statement: r`Dans cet exercice, toutes les équations et inéquations trigonométriques sont résolues à l'aide du cercle trigonométrique et des variations des fonctions sinus et cosinus. Les solutions sont demandées sur l'intervalle précisé dans chaque question.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $[0\,;\,2\pi]$ l'équation $\sin x=-\dfrac{\sqrt{3}}{2}$. Donner la somme exacte des solutions obtenues.`,
          answer: { type: "numeric", value: 3 * Math.PI },
          points: 1.5,
          solution: r`On sait que $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$. Les points du cercle trigonométrique d'ordonnée $-\dfrac{\sqrt{3}}{2}$ sont symétriques par rapport à l'axe des abscisses des points d'ordonnée $\dfrac{\sqrt{3}}{2}$, donc leurs angles sont
$$\frac{4\pi}{3}=\pi+\frac{\pi}{3}\qquad\text{et}\qquad \frac{5\pi}{3}=2\pi-\frac{\pi}{3}.$$
Plus rigoureusement, pour tout réel $x$,
$$\sin x=-\frac{\sqrt{3}}{2}\iff x=-\frac{\pi}{3}+2k\pi\quad\text{ou}\quad x=\pi+\frac{\pi}{3}+2k\pi=\frac{4\pi}{3}+2k\pi,\quad k\in\mathbb{Z}.$$
Sur $[0\,;\,2\pi]$ :
- famille $x=-\dfrac{\pi}{3}+2k\pi$ : $k=1$ donne $x=\dfrac{5\pi}{3}$ (seule valeur dans l'intervalle) ;
- famille $x=\dfrac{4\pi}{3}+2k\pi$ : $k=0$ donne $x=\dfrac{4\pi}{3}$.

Les solutions sont donc $\dfrac{4\pi}{3}$ et $\dfrac{5\pi}{3}$. Leur somme vaut
$$\frac{4\pi}{3}+\frac{5\pi}{3}=\frac{9\pi}{3}=3\pi.$$`,
          skills: ["Équation sin x = a", "Cercle trigonométrique", "Somme de solutions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $[0\,;\,2\pi]$ l'équation $\cos(2x)=\dfrac{1}{2}$. Combien de solutions cette équation admet-elle dans $[0\,;\,2\pi]$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Posons $X=2x$. Quand $x$ décrit $[0\,;\,2\pi]$, $X$ décrit $[0\,;\,4\pi]$. L'équation devient $\cos X=\dfrac{1}{2}$.

Or $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$ et, pour tout réel $X$,
$$\cos X=\frac{1}{2}\iff X=\frac{\pi}{3}+2k\pi\quad\text{ou}\quad X=-\frac{\pi}{3}+2k\pi,\quad k\in\mathbb{Z}.$$
Cherchons les valeurs de $X$ dans $[0\,;\,4\pi]$ :
- famille $X=\dfrac{\pi}{3}+2k\pi$ : $k=0$ donne $X=\dfrac{\pi}{3}$ ; $k=1$ donne $X=\dfrac{7\pi}{3}$ ; $k=2$ donne $X=\dfrac{13\pi}{3}>4\pi$.
- famille $X=-\dfrac{\pi}{3}+2k\pi$ : $k=1$ donne $X=\dfrac{5\pi}{3}$ ; $k=2$ donne $X=\dfrac{11\pi}{3}$ ; $k=3$ donne $X=\dfrac{17\pi}{3}>4\pi$.

Il y a donc $4$ valeurs de $X$ dans $[0\,;\,4\pi]$ : $\dfrac{\pi}{3}$, $\dfrac{5\pi}{3}$, $\dfrac{7\pi}{3}$ et $\dfrac{11\pi}{3}$. En divisant par $2$, on obtient les quatre solutions en $x$ :
$$x=\frac{\pi}{6},\qquad x=\frac{5\pi}{6},\qquad x=\frac{7\pi}{6},\qquad x=\frac{11\pi}{6}.$$
L'équation admet donc
$$4$$
solutions dans $[0\,;\,2\pi]$. On peut vérifier que ces quatre points sont bien les seuls points du cercle d'abscisse $\dfrac{1}{2}$ parcourus deux fois lorsque $x$ décrit $[0\,;\,2\pi]$ (deux tours du cercle).`,
          skills: ["Équation cos X = a", "Changement de variable", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $[-\pi\,;\,\pi]$ l'inéquation $2\cos x+\sqrt{2}\leqslant 0$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left[-\dfrac{3\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$`,
            r`$\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[\dfrac{3\pi}{4}\,;\,\pi\right]$`,
            r`$\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$`,
            r`$\left[-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`L'inéquation s'écrit
$$2\cos x+\sqrt{2}\leqslant 0\iff 2\cos x\leqslant-\sqrt{2}\iff \cos x\leqslant-\frac{\sqrt{2}}{2}.$$
Sur le cercle trigonométrique, cela correspond aux points d'abscisse inférieure ou égale à $-\dfrac{\sqrt{2}}{2}$, c'est-à-dire à l'arc situé à gauche de la droite verticale d'équation $X=-\dfrac{\sqrt{2}}{2}$.

Or $\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt{2}}{2}$. Sur $[-\pi\,;\,\pi]$ :
- la fonction $\cos$ est croissante sur $[-\pi\,;\,0]$, de $-1$ à $1$ ; elle atteint $-\dfrac{\sqrt{2}}{2}$ en $x=-\dfrac{3\pi}{4}$. Sur cet intervalle, $\cos x\leqslant-\dfrac{\sqrt{2}}{2}$ équivaut donc à $x\in\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]$ ;
- la fonction $\cos$ est décroissante sur $[0\,;\,\pi]$, de $1$ à $-1$ ; elle atteint $-\dfrac{\sqrt{2}}{2}$ en $x=\dfrac{3\pi}{4}$. Sur cet intervalle, $\cos x\leqslant-\dfrac{\sqrt{2}}{2}$ équivaut à $x\in\left[\dfrac{3\pi}{4}\,;\,\pi\right]$.

L'ensemble des solutions est donc
$$S=\left[-\pi\,;\,-\frac{3\pi}{4}\right]\cup\left[\frac{3\pi}{4}\,;\,\pi\right].$$
C'est la deuxième proposition (indice 1).

Contrôle : en $x=\pi$, $\cos\pi=-1\leqslant-\dfrac{\sqrt{2}}{2}$, donc $\pi\in S$ ; en $x=\dfrac{\pi}{2}$, $\cos\dfrac{\pi}{2}=0>-\dfrac{\sqrt{2}}{2}$, donc $\dfrac{\pi}{2}\notin S$. Seule la proposition 2 satisfait ces deux tests.`,
          skills: ["Inéquation trigonométrique", "Fonction cosinus", "Cercle trigonométrique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Les solutions dans $\mathbb{R}$ de l'équation $\sin(2x)=0$ sont les réels $x=\dfrac{k\pi}{2}$, où $k\in\mathbb{Z}$.`,
            r`Les solutions dans $\mathbb{R}$ de l'équation $\sin(2x)=0$ sont les réels $x=k\pi$, où $k\in\mathbb{Z}$.`,
            r`L'équation $\sin(2x)=0$ admet exactement $4$ solutions dans $[0\,;\,2\pi]$.`,
            r`L'équation $\sin(2x)=0$ admet exactement $5$ solutions dans $[-\pi\,;\,\pi]$.`,
            r`Les solutions dans $\mathbb{R}$ de l'équation $\cos(2x)=1$ sont les réels $x=\dfrac{k\pi}{2}$, où $k\in\mathbb{Z}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`**Équation $\sin(2x)=0$.** Pour tout réel $x$,
$$\sin(2x)=0\iff 2x=k\pi,\quad k\in\mathbb{Z}\iff x=\frac{k\pi}{2},\quad k\in\mathbb{Z}.$$
La proposition 1 est vraie et la proposition 2 est fausse (elle oublie les solutions où $x$ est un multiple impair de $\dfrac{\pi}{2}$, comme $x=\dfrac{\pi}{2}$).

**Nombre de solutions dans $[0\,;\,2\pi]$.** On cherche les entiers $k$ tels que $0\leqslant\dfrac{k\pi}{2}\leqslant 2\pi$, c'est-à-dire $0\leqslant k\leqslant 4$. Les valeurs $k=0,1,2,3,4$ donnent cinq solutions :
$$0,\ \frac{\pi}{2},\ \pi,\ \frac{3\pi}{2},\ 2\pi.$$
Il y en a $5$ et non $4$ : la proposition 3 est fausse (piège des bornes $0$ et $2\pi$ toutes deux solutions).

**Nombre de solutions dans $[-\pi\,;\,\pi]$.** On cherche les entiers $k$ tels que $-\pi\leqslant\dfrac{k\pi}{2}\leqslant\pi$, c'est-à-dire $-2\leqslant k\leqslant 2$. Les valeurs $k=-2,-1,0,1,2$ donnent cinq solutions :
$$-\pi,\ -\frac{\pi}{2},\ 0,\ \frac{\pi}{2},\ \pi.$$
La proposition 4 est vraie.

**Équation $\cos(2x)=1$.** Pour tout réel $x$,
$$\cos(2x)=1\iff 2x=2k\pi,\quad k\in\mathbb{Z}\iff x=k\pi,\quad k\in\mathbb{Z}.$$
Les solutions sont les multiples de $\pi$, et non les $x=\dfrac{k\pi}{2}$ (pour $k=1$, $\cos(2\times\dfrac{\pi}{2})=\cos\pi=-1\neq 1$). La proposition 5 est fausse.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Équations trigonométriques", "Équation sin(2x)=0", "Dénombrement sur un intervalle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : étude de x moins 2 sin x",
      statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=x-2\sin x.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. L'objectif de ce problème est d'étudier les variations de $f$ sur $[-\pi\,;\,\pi]$ et d'en déduire une comparaison entre $x$ et $2\sin x$ au voisinage de $0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est impaire. Calculer la valeur exacte de $f\left(\dfrac{\pi}{2}\right)$.`,
          answer: { type: "numeric", value: Math.PI / 2 - 2 },
          points: 1.5,
          solution: r`La fonction $f$ est définie sur $\mathbb{R}$, qui est centré en $0$. Pour tout réel $x$,
$$f(-x)=(-x)-2\sin(-x)=-x-2\times(-\sin x)=-x+2\sin x=-\bigl(x-2\sin x\bigr)=-f(x),$$
car la fonction $\sin$ est impaire. La fonction $f$ est donc impaire : sa courbe $\mathcal{C}$ est symétrique par rapport à l'origine $O$ du repère. En particulier, il suffirait d'étudier $f$ sur $[0\,;\,\pi]$ puis d'utiliser la symétrie pour obtenir l'étude sur $[-\pi\,;\,0]$.

Calculons $f\left(\dfrac{\pi}{2}\right)$ :
$$f\left(\frac{\pi}{2}\right)=\frac{\pi}{2}-2\sin\frac{\pi}{2}=\frac{\pi}{2}-2\times 1=\frac{\pi}{2}-2.$$
Comme $\dfrac{\pi}{2}\approx 1{,}5708$, on a $f\left(\dfrac{\pi}{2}\right)\approx -0{,}4292$.`,
          skills: ["Parité", "Fonction sinus", "Valeur exacte"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-2*cos(x)" },
          points: 1.75,
          solution: r`La fonction $x\mapsto x$ est dérivable sur $\mathbb{R}$ de dérivée $1$, et la fonction $x\mapsto -2\sin x$ est dérivable sur $\mathbb{R}$ de dérivée $-2\cos x$. Par somme, $f$ est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=1-2\cos x.$$
L'expression demandée est
$$f'(x)=1-2\cos x.$$
On vérifie que $f'(0)=1-2\cos 0=1-2=-1$ : la tangente à $\mathcal{C}$ à l'origine a pour coefficient directeur $-1$, ce qui est cohérent avec le fait que $f$ est impaire et que $f(x)\approx x-2x=-x$ au voisinage de $0$.`,
          skills: ["Dérivation", "Fonction sinus", "Fonction cosinus"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Étudier le signe de $f'(x)$ sur $[-\pi\,;\,\pi]$, dresser le tableau de variations de $f$ sur $[-\pi\,;\,\pi]$, puis donner la valeur exacte de $f\left(\dfrac{\pi}{3}\right)$.`,
          answer: { type: "numeric", value: Math.PI / 3 - Math.sqrt(3) },
          points: 2,
          solution: r`Pour tout réel $x$,
$$f'(x)=1-2\cos x.$$
Sur $[-\pi\,;\,\pi]$, on a
$$f'(x)<0\iff \cos x>\frac{1}{2},\qquad f'(x)=0\iff \cos x=\frac{1}{2},\qquad f'(x)>0\iff \cos x<\frac{1}{2}.$$
Or $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$ et la fonction $\cos$ est paire, donc $\cos\left(-\dfrac{\pi}{3}\right)=\dfrac{1}{2}$. Sur $[-\pi\,;\,\pi]$ :
- $\cos x>\dfrac{1}{2}$ équivaut à $x\in\left]-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right[$ ;
- $\cos x<\dfrac{1}{2}$ équivaut à $x\in\left[-\pi\,;\,-\dfrac{\pi}{3}\right[\cup\left]\dfrac{\pi}{3}\,;\,\pi\right]$.

Ainsi, $f$ est strictement décroissante sur $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$, strictement croissante sur $\left[-\pi\,;\,-\dfrac{\pi}{3}\right]$ et sur $\left[\dfrac{\pi}{3}\,;\,\pi\right]$. Calculons les valeurs utiles :
$$f(-\pi)=-\pi-2\sin(-\pi)=-\pi,$$
$$f\left(-\frac{\pi}{3}\right)=-\frac{\pi}{3}-2\sin\left(-\frac{\pi}{3}\right)=-\frac{\pi}{3}+\sqrt{3},$$
$$f\left(\frac{\pi}{3}\right)=\frac{\pi}{3}-2\sin\frac{\pi}{3}=\frac{\pi}{3}-2\times\frac{\sqrt{3}}{2}=\frac{\pi}{3}-\sqrt{3},$$
$$f(\pi)=\pi-2\sin\pi=\pi.$$
Le tableau de variations sur $[-\pi\,;\,\pi]$ est donc :
$$\begin{array}{c|ccccccc}
x & -\pi & & -\frac{\pi}{3} & & \frac{\pi}{3} & & \pi \\ \hline
f'(x) & & + & 0 & - & 0 & + & \\ \hline
f(x) & -\pi & \nearrow & -\frac{\pi}{3}+\sqrt{3} & \searrow & \frac{\pi}{3}-\sqrt{3} & \nearrow & \pi
\end{array}$$
On a donc
$$f\left(\frac{\pi}{3}\right)=\frac{\pi}{3}-\sqrt{3}\approx -0{,}685.$$`,
          skills: ["Signe de la dérivée", "Tableau de variations", "Inéquation cos x > 1/2"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $f$ est impaire.`,
            r`Pour tout réel $x$, $f'(x)=1+2\cos x$.`,
            r`$f$ est strictement décroissante sur $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$.`,
            r`$f$ est strictement croissante sur $\left[-\pi\,;\,-\dfrac{\pi}{3}\right]$.`,
            r`Pour tout réel $x\in[0\,;\,\pi]$, on a $f(x)\geqslant 0$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.75,
          solution: r`Reprenons les résultats des questions précédentes.

- **Proposition 1.** Pour tout réel $x$, $f(-x)=-x-2\sin(-x)=-x+2\sin x=-f(x)$ : $f$ est impaire. La proposition est vraie.
- **Proposition 2.** On a $f'(x)=1-2\cos x$ et non $1+2\cos x$ (c'est la dérivée de $x+2\sin x$, pas celle de $x-2\sin x$). La proposition est fausse.
- **Proposition 3.** Sur $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$, on a $\cos x\geqslant\dfrac{1}{2}$, donc $f'(x)=1-2\cos x\leqslant 0$, avec égalité seulement aux bornes. La fonction $f$ est donc strictement décroissante sur cet intervalle. La proposition est vraie.
- **Proposition 4.** Sur $\left[-\pi\,;\,-\dfrac{\pi}{3}\right]$, on a $\cos x\leqslant\dfrac{1}{2}$, donc $f'(x)\geqslant 0$, avec égalité seulement en $-\dfrac{\pi}{3}$. La fonction $f$ est donc strictement croissante sur cet intervalle. La proposition est vraie.
- **Proposition 5.** Elle est fausse : d'après la question 1, $f\left(\dfrac{\pi}{2}\right)=\dfrac{\pi}{2}-2\approx -0{,}43<0$, alors que $\dfrac{\pi}{2}\in[0\,;\,\pi]$. Plus précisément, $f$ s'annule en $0$ et en un unique réel $\alpha\in\left]\dfrac{\pi}{3}\,;\,\pi\right[$ (car $f$ y est strictement croissante de $\dfrac{\pi}{3}-\sqrt{3}<0$ à $\pi>0$), et $f(x)<0$ sur $]0\,;\,\alpha[$.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Parité", "Variations", "Contre-exemple", "Signe d'une fonction"],
        },
      ],
    },
  ],
};

export default exam;
