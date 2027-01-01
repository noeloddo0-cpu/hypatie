import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Équations différentielles n°4.
 * Réinvestissement de la dérivation et de la convexité autour de (x+1)e^{-x},
 * second membre polynomial-exponentiel, problème long de refroidissement
 * d'une barre métallique avec méthode d'Euler.
 */
const exam: Exam = {
  id: "llg-tle-equations-differentielles-4",
  levelId: "terminale",
  chapterId: "tle-equations-differentielles",
  title: "Devoir type LLG / Henry-IV — Équations différentielles (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivation, convexité et équation y' + y = e^{-x}, second membre x e^x, problème long de refroidissement d'une barre métallique avec méthode d'Euler. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations différentielles",
    "Convexité",
    "Modélisation",
    "Méthode d'Euler",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dérivation, convexité et équation y' + y = e^{-x}",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=(x+1)\mathrm{e}^{-x}.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. Cet exercice réinvestit l'étude des variations, de la convexité et des limites d'une fonction faisant intervenir l'exponentielle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$ (écrire par exemple \texttt{-x*exp(-x)}).`,
          answer: { type: "expression", expected: "-x*exp(-x)", variable: "x" },
          points: 1.25,
          solution: r`La fonction $f$ est le produit de $x\mapsto x+1$ et de $x\mapsto \mathrm{e}^{-x}$, toutes deux dérivables sur $\mathbb{R}$. Pour tout réel $x$, la formule de dérivation d'un produit donne
$$f'(x)=1\times \mathrm{e}^{-x}+(x+1)\times\left(-\mathrm{e}^{-x}\right)=\mathrm{e}^{-x}-(x+1)\mathrm{e}^{-x}=-x\mathrm{e}^{-x}.$$
Ainsi, pour tout réel $x$,
$$f'(x)=-x\mathrm{e}^{-x}.$$`,
          skills: ["Dérivation", "Produit", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $\mathbb{R}$. En déduire que $f$ admet un maximum global sur $\mathbb{R}$ et donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout réel $x$, $\mathrm{e}^{-x}>0$, donc $f'(x)=-x\mathrm{e}^{-x}$ a le signe de $-x$ :
- si $x<0$, alors $f'(x)>0$ et $f$ est strictement croissante ;
- si $x>0$, alors $f'(x)<0$ et $f$ est strictement décroissante ;
- si $x=0$, alors $f'(0)=0$.

De plus, $\displaystyle\lim_{x\to+\infty}x\mathrm{e}^{-x}=0$ et $\displaystyle\lim_{x\to+\infty}\mathrm{e}^{-x}=0$, donc $\displaystyle\lim_{x\to+\infty}f(x)=0$. Quand $x\to-\infty$, $(x+1)\mathrm{e}^{-x}\to-\infty$.

La fonction $f$ est donc croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$ : elle admet un maximum global en $x=0$, qui vaut
$$f(0)=(0+1)\mathrm{e}^{0}=1.$$
Le maximum demandé est donc
$$1.$$`,
          skills: ["Variations", "Maximum", "Limites", "Croissances comparées"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $f''(x)$ et étudier la convexité de $f$. Parmi les propositions suivantes, laquelle est correcte ?`,
          options: [
            r`$f$ est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$.`,
            r`$f$ est convexe sur $\mathbb{R}$.`,
            r`$f$ est concave sur $\mathbb{R}$.`,
            r`$f$ est convexe sur $]-\infty\,;\,1]$ et concave sur $[1\,;\,+\infty[$.`,
            r`$f$ est convexe sur $[0\,;\,+\infty[$ et concave sur $]-\infty\,;\,0]$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`On a $f'(x)=-x\mathrm{e}^{-x}$. En dérivant ce produit :
$$f''(x)=-1\times\mathrm{e}^{-x}+(-x)\times\left(-\mathrm{e}^{-x}\right)=-\mathrm{e}^{-x}+x\mathrm{e}^{-x}=(x-1)\mathrm{e}^{-x}.$$
Comme $\mathrm{e}^{-x}>0$, le signe de $f''(x)$ est celui de $x-1$ :
- si $x<1$, alors $f''(x)<0$ : $f$ est strictement concave sur $]-\infty\,;\,1]$ ;
- si $x>1$, alors $f''(x)>0$ : $f$ est strictement convexe sur $[1\,;\,+\infty[$ ;
- $f''(1)=0$ et $f''$ change de signe en $1$ : la courbe admet un point d'inflexion d'abscisse $1$.

La bonne réponse est donc : $f$ est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$ (indice 0).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Vérifier que $f$ est solution de l'équation différentielle $(E): y'+y=\mathrm{e}^{-x}$. En déduire toutes les solutions de $(E)$, puis la solution $y$ de $(E)$ telle que $y(0)=3$. Donner la valeur de la constante $C$ dans l'écriture $y(x)=(x+1+C)\mathrm{e}^{-x}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout réel $x$,
$$f'(x)+f(x)=-x\mathrm{e}^{-x}+(x+1)\mathrm{e}^{-x}=(-x+x+1)\mathrm{e}^{-x}=\mathrm{e}^{-x}.$$
Donc $f$ est bien une solution particulière de $(E)$.

Les solutions de l'équation homogène $y'+y=0$, c'est-à-dire $y'=-y$, sont les fonctions $x\mapsto C\mathrm{e}^{-x}$, $C\in\mathbb{R}$. Par superposition, les solutions de $(E)$ sont
$$y(x)=(x+1)\mathrm{e}^{-x}+C\mathrm{e}^{-x}=(x+1+C)\mathrm{e}^{-x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=3$ donne $(0+1+C)\mathrm{e}^{0}=3$, soit $1+C=3$, d'où
$$C=2.$$
La solution cherchée est donc $y(x)=(x+3)\mathrm{e}^{-x}$, et la constante vaut $2$.`,
          skills: ["Vérification d'une solution", "Superposition", "Condition initiale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Second membre x e^x",
      statement: r`On considère l'équation différentielle
$$(E):\quad y'-y=2x\mathrm{e}^{x}.$$
On pose $y_p(x)=x^{2}\mathrm{e}^{x}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $y_p$ est une solution particulière de $(E)$ sur $\mathbb{R}$ et donner l'expression de $y_p'(x)$ en fonction de $x$ (écrire par exemple \texttt{(x^2+2*x)*exp(x)}).`,
          answer: { type: "expression", expected: "(x^2+2*x)*exp(x)", variable: "x" },
          points: 1.25,
          solution: r`La fonction $y_p$ est dérivable sur $\mathbb{R}$ comme produit de $x\mapsto x^2$ et de $x\mapsto \mathrm{e}^{x}$. Pour tout réel $x$,
$$y_p'(x)=2x\mathrm{e}^{x}+x^{2}\mathrm{e}^{x}=(x^{2}+2x)\mathrm{e}^{x}.$$
Calculons alors $y_p'(x)-y_p(x)$ :
$$y_p'(x)-y_p(x)=(x^{2}+2x)\mathrm{e}^{x}-x^{2}\mathrm{e}^{x}=2x\mathrm{e}^{x}.$$
Ainsi $y_p'-y_p=2x\mathrm{e}^{x}$ : la fonction $y_p$ est bien une solution particulière de $(E)$. L'expression demandée est
$$y_p'(x)=(x^{2}+2x)\mathrm{e}^{x}.$$`,
          skills: ["Vérification d'une solution", "Dérivation d'un produit", "Expression"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la solution générale de $(E)$, puis la solution $y$ vérifiant $y(0)=-1$. Donner l'expression de $y(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(x^2-1)*exp(x)", variable: "x" },
          points: 1.5,
          solution: r`L'équation homogène $y'-y=0$ s'écrit $y'=y$, de solutions $x\mapsto C\mathrm{e}^{x}$, $C\in\mathbb{R}$. Comme $y_p(x)=x^{2}\mathrm{e}^{x}$ est une solution particulière de $(E)$, les solutions de $(E)$ sont
$$y(x)=x^{2}\mathrm{e}^{x}+C\mathrm{e}^{x}=(x^{2}+C)\mathrm{e}^{x},\qquad C\in\mathbb{R}.$$
La condition $y(0)=-1$ donne $(0+C)\mathrm{e}^{0}=-1$, soit $C=-1$. Ainsi, pour tout réel $x$,
$$y(x)=(x^{2}-1)\mathrm{e}^{x}.$$
Vérification : $y'(x)=(2x+x^{2}-1)\mathrm{e}^{x}$ et $y'(x)-y(x)=(2x+x^{2}-1-x^{2}+1)\mathrm{e}^{x}=2x\mathrm{e}^{x}$.`,
          skills: ["Superposition", "Condition initiale", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre l'équation $y(x)=0$ pour la fonction $y(x)=(x^{2}-1)\mathrm{e}^{x}$. Combien de solutions réelles obtient-on ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout réel $x$, $\mathrm{e}^{x}>0$, donc
$$y(x)=0\iff (x^{2}-1)\mathrm{e}^{x}=0\iff x^{2}-1=0\iff x^{2}=1\iff x=-1\ \text{ou}\ x=1.$$
L'équation admet donc exactement deux solutions réelles : $-1$ et $1$. La courbe représentative de $y$ coupe l'axe des abscisses aux points de coordonnées $(-1\,;\,0)$ et $(1\,;\,0)$.

Le nombre de solutions est donc
$$2.$$`,
          skills: ["Équation produit", "Exponentielle", "Racines"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère la fonction $y(x)=(x^{2}-1)\mathrm{e}^{x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout réel $x$, $y'(x)=(x^{2}+2x-1)\mathrm{e}^{x}$.`,
            r`Pour tout réel $x>1$, $y(x)>0$.`,
            r`$\displaystyle\lim_{x\to-\infty}y(x)=0$.`,
            r`La fonction $y$ admet un minimum local en $x=-1+\sqrt{2}$.`,
            r`Pour tout réel $x$, $y'(x)+y(x)=2(x^{2}+x-1)\mathrm{e}^{x}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`On a $y(x)=(x^{2}-1)\mathrm{e}^{x}$, donc
$$y'(x)=2x\mathrm{e}^{x}+(x^{2}-1)\mathrm{e}^{x}=(x^{2}+2x-1)\mathrm{e}^{x}.$$
La proposition 1 est vraie.

Si $x>1$, alors $x^{2}-1>0$ et $\mathrm{e}^{x}>0$, donc $y(x)>0$ : proposition 2 vraie.

Quand $x\to-\infty$, $\mathrm{e}^{x}\to 0$ et $x^{2}-1\to+\infty$. Le produit tend vers $0$ (croissances comparées : $x^{2}\mathrm{e}^{x}\to 0$) : proposition 3 vraie.

Étudions le signe de $y'(x)$. Comme $\mathrm{e}^{x}>0$, le signe de $y'(x)$ est celui du trinôme $x^{2}+2x-1$, dont les racines sont
$$x_1=-1-\sqrt{2}\quad\text{et}\quad x_2=-1+\sqrt{2}.$$
Ce trinôme est positif à l'extérieur des racines et négatif entre elles. Ainsi $y'$ est négatif sur $]x_1\,;\,x_2[$ et positif à l'extérieur : en $x_2=-1+\sqrt{2}$, $y'$ passe de négatif à positif, donc $y$ admet un minimum local (et non un maximum). La proposition 4 est fausse.

Enfin,
$$y'(x)+y(x)=(x^{2}+2x-1)\mathrm{e}^{x}+(x^{2}-1)\mathrm{e}^{x}=(2x^{2}+2x-2)\mathrm{e}^{x}=2(x^{2}+x-1)\mathrm{e}^{x}.$$
La proposition 5 est vraie.

Les propositions vraies sont les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Étude de fonction", "Trinôme", "Limites", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Refroidissement d'une barre métallique",
      statement: r`Une barre métallique sort d'un four à la température de $100\,^\circ\mathrm{C}$ et est placée dans une pièce maintenue à $20\,^\circ\mathrm{C}$. On note $\theta(t)$ la température de la barre à l'instant $t$, exprimé en minutes, pour $t\geqslant 0$. La loi de refroidissement de Newton donne
$$\theta'(t)=-k\bigl(\theta(t)-20\bigr),\qquad \theta(0)=100,$$
où $k>0$ est une constante. On mesure que $\theta(10)=60\,^\circ\mathrm{C}$. Dans la dernière question, on utilise la valeur approchée $k\approx 0{,}0693$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre l'équation différentielle et montrer que $\theta(t)=20+C\mathrm{e}^{-kt}$ pour tout $t\geqslant 0$. Déterminer la valeur exacte de $C$.`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $u(t)=\theta(t)-20$. Alors $u'(t)=\theta'(t)=-k\bigl(\theta(t)-20\bigr)=-ku(t)$. La fonction $u$ est solution de $u'=-ku$, donc il existe un réel $C$ tel que $u(t)=C\mathrm{e}^{-kt}$, c'est-à-dire
$$\theta(t)=20+C\mathrm{e}^{-kt}.$$
En $t=0$, on a $\theta(0)=100$, donc $20+C=100$, d'où
$$C=80.$$
Ainsi $\theta(t)=20+80\mathrm{e}^{-kt}$ pour tout $t\geqslant 0$, et la constante vaut
$$C=80.$$`,
          skills: ["Modélisation", "Équation y' = ay", "Condition initiale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant $\theta(10)=60$, montrer que $\mathrm{e}^{-10k}=\dfrac12$, puis calculer la température exacte $\theta(20)$ de la barre au bout de $20$ minutes.`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 1.5,
          solution: r`La condition $\theta(10)=60$ donne
$$20+80\mathrm{e}^{-10k}=60\iff 80\mathrm{e}^{-10k}=40\iff \mathrm{e}^{-10k}=\frac12.$$
Pour $t=20$,
$$\theta(20)=20+80\mathrm{e}^{-20k}=20+80\left(\mathrm{e}^{-10k}\right)^{2}=20+80\times\left(\frac12\right)^{2}=20+80\times\frac14=20+20=40.$$
Ainsi, au bout de $20$ minutes, la barre est à la température exacte de
$$\theta(20)=40\,^\circ\mathrm{C}.$$
On en déduit aussi $k=\dfrac{\ln 2}{10}\approx 0{,}0693$.`,
          skills: ["Modèle exponentiel", "Demi-vie", "Calcul exact"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Appliquer la méthode d'Euler à l'équation $\theta'=-k(\theta-20)$ avec le pas $h=5$ minutes et la valeur approchée $k=0{,}0693$. On note $\theta_0=100$ et $\theta_{n+1}=\theta_n+h\bigl(-k(\theta_n-20)\bigr)$. Calculer $\theta_1$ et $\theta_2$. Donner $\theta_2$ arrondi à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 54.16, tolerance: 0.02 },
          points: 2,
          solution: r`Avec $h=5$ et $k=0{,}0693$, on a $hk=5\times 0{,}0693=0{,}3465$, donc la relation d'itération s'écrit
$$\theta_{n+1}=\theta_n-0{,}3465(\theta_n-20).$$
- Pour $n=0$, avec $\theta_0=100$ :
$$\theta_1=100-0{,}3465\times(100-20)=100-0{,}3465\times 80=100-27{,}72=72{,}28.$$
- Pour $n=1$, avec $\theta_1=72{,}28$ :
$$\theta_2=72{,}28-0{,}3465\times(72{,}28-20)=72{,}28-0{,}3465\times 52{,}28.$$
Or $0{,}3465\times 52{,}28=18{,}115\,02$, donc
$$\theta_2=72{,}28-18{,}115\,02=54{,}164\,98.$$
Arrondi à $10^{-2}$ près, on obtient
$$\theta_2\approx 54{,}16\,^\circ\mathrm{C}.$$
La valeur exacte à l'instant $t=10$ est $\theta(10)=60\,^\circ\mathrm{C}$ : avec ce pas, la méthode d'Euler sous-estime la température, la solution exacte étant convexe.`,
          skills: ["Méthode d'Euler", "Itération", "Arrondi", "Modélisation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre l'équation $\theta(t)=30$ et donner le temps exact, en minutes, au bout duquel la barre atteint $30\,^\circ\mathrm{C}$.`,
          answer: { type: "numeric", value: 30, tolerance: 0 },
          points: 2,
          solution: r`On cherche $t\geqslant 0$ tel que $\theta(t)=30$ :
$$20+80\mathrm{e}^{-kt}=30\iff 80\mathrm{e}^{-kt}=10\iff \mathrm{e}^{-kt}=\frac18.$$
En passant au logarithme, sachant que $\ln\dfrac18=-\ln 8=-3\ln 2$ :
$$-kt=-3\ln 2\iff t=\frac{3\ln 2}{k}.$$
Or $\mathrm{e}^{-10k}=\dfrac12$ donne $k=\dfrac{\ln 2}{10}$. Ainsi
$$t=\frac{3\ln 2}{\ln 2/10}=3\times 10=30.$$
La barre atteint $30\,^\circ\mathrm{C}$ au bout de
$$30\ \text{minutes}.$$
On vérifie : $\theta(30)=20+80\mathrm{e}^{-30k}=20+80\times\left(\dfrac12\right)^{3}=20+10=30$.`,
          skills: ["Équation exponentielle", "Logarithme", "Modèle exponentiel"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout $t\geqslant 0$, $\theta(t)>20$.`,
            r`Pour tout $t\geqslant 0$, $\theta(t)=20+80\times 2^{-t/10}$.`,
            r`La barre atteint exactement $20\,^\circ\mathrm{C}$ au bout de $100$ minutes.`,
            r`La vitesse de refroidissement $\theta'(t)$ est proportionnelle à l'écart $\theta(t)-20$.`,
            r`La vitesse de refroidissement, en valeur absolue, augmente au cours du temps.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`On a $\theta(t)=20+80\mathrm{e}^{-kt}$ avec $k=\dfrac{\ln 2}{10}>0$.
- Pour tout $t\geqslant 0$, $80\mathrm{e}^{-kt}>0$, donc $\theta(t)>20$ : proposition 1 vraie.
- Comme $\mathrm{e}^{-kt}=\mathrm{e}^{-\frac{\ln 2}{10}t}=\left(\mathrm{e}^{\ln 2}\right)^{-t/10}=2^{-t/10}$, on a $\theta(t)=20+80\times 2^{-t/10}$ : proposition 2 vraie.
- Pour tout réel $t$, $2^{-t/10}>0$, donc $\theta(t)>20$ : la température n'atteint jamais $20\,^\circ\mathrm{C}$, elle s'en approche quand $t\to+\infty$. La proposition 3 est fausse.
- Par définition, $\theta'(t)=-k\bigl(\theta(t)-20\bigr)$ : la vitesse de refroidissement est bien proportionnelle à l'écart à la température de la pièce (coefficient $-k$). Proposition 4 vraie.
- Pour tout $t\geqslant 0$, $\theta''(t)=80k^{2}\mathrm{e}^{-kt}>0$, donc $\theta'$ est strictement croissante. Comme $\theta'(t)<0$, cela signifie que $\theta'(t)$ se rapproche de $0$ : la valeur absolue $|\theta'(t)|$ diminue au cours du temps (le refroidissement ralentit). La proposition 5 est fausse.

Les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Modèle exponentiel", "Asymptote", "Vitesse de refroidissement", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
