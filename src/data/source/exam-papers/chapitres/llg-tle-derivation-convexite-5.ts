import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et convexité n°5.
 * Quatre exercices : inégalités de convexité pour l'exponentielle et
 * inégalité arithmético-géométrique (5 pts) ; fonction x·e^(−x²) et ses
 * trois points d'inflexion (5 pts) ; trajet minimal par un point de l'axe (5,75 pts) ;
 * défi final autour de e^x/x et de l'inégalité e^x ≥ e·x (4,25 pts).
 * Treize questions notées séparément.
 */
const exam: Exam = {
  id: "llg-tle-derivation-convexite-5",
  levelId: "terminale",
  chapterId: "tle-derivation-convexite",
  title: "Devoir type LLG / Henry-IV — Dérivation et convexité (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : inégalités de convexité de l'exponentielle et inégalité arithmético-géométrique, étude de x e^(-x²) et de ses points d'inflexion, trajet minimal par un point de l'axe, défi final sur e^x/x. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Convexité",
    "Inégalités",
    "Point d'inflexion",
    "Optimisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Inégalités de convexité pour l'exponentielle",
      statement: r`Dans tout l'exercice, on note $\exp$ la fonction exponentielle et on rappelle que $\exp'(x)=\mathrm{e}^x$ pour tout réel $x$, que $\mathrm{e}^0=1$ et que $\mathrm{e}^x>0$ pour tout réel $x$. L'objectif est d'établir plusieurs inégalités faisant intervenir $\mathrm{e}^x$, puis d'en déduire une inégalité classique.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que la fonction $\exp$ est strictement convexe sur $\mathbb{R}$. Quelle est l'équation de la tangente $T$ à la courbe de $\exp$ au point d'abscisse $0$ ?`,
          options: [
            r`$y=x+1$`,
            r`$y=x$`,
            r`$y=\mathrm{e}x$`,
            r`$y=1$`,
            r`$y=\mathrm{e}^x$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`La fonction $\exp$ est deux fois dérivable sur $\mathbb{R}$ et $\exp''(x)=\mathrm{e}^x$. Or $\mathrm{e}^x>0$ pour tout réel $x$ : la dérivée seconde de $\exp$ est strictement positive sur $\mathbb{R}$, donc la fonction $\exp$ est strictement convexe sur $\mathbb{R}$.

La tangente $T$ au point d'abscisse $0$ passe par le point de coordonnées $(0\,;\,\mathrm{e}^0)=(0\,;\,1)$ et a pour coefficient directeur $\exp'(0)=\mathrm{e}^0=1$. Son équation est donc
$$y=\exp'(0)(x-0)+\exp(0)=1\times x+1=x+1.$$
Les autres propositions sont fausses : $y=x$ passe par l'origine mais pas par $(0\,;\,1)$ ; $y=\mathrm{e}x$ a pour coefficient directeur $\mathrm{e}\neq 1$ ; $y=1$ est horizontale ; $y=\mathrm{e}^x$ est l'équation de la courbe, pas celle d'une droite.
**Réponse :** $y=x+1$ (proposition 1).`,
          skills: ["Convexité", "Dérivée seconde", "Tangente", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes, quelles sont les vraies ? (On justifiera chaque réponse.)`,
          options: [
            r`Pour tout réel $x$, $\mathrm{e}^x\geqslant 1+x$.`,
            r`Pour tout réel $x\geqslant 0$, $\mathrm{e}^x\geqslant 1+x+\dfrac{x^2}{2}$.`,
            r`Pour tout réel $x\leqslant 0$, $\mathrm{e}^x\geqslant 1+x+\dfrac{x^2}{2}$.`,
            r`Pour tout réel $x$, $\mathrm{e}^x\geqslant x$.`,
            r`Pour tout réel $x$, $\mathrm{e}^x\geqslant 1+x+x^2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.25,
          solution: r`**Proposition 1.** La fonction $\exp$ est convexe et $T:y=x+1$ est sa tangente au point d'abscisse $0$. Une fonction convexe est située au-dessus de chacune de ses tangentes, donc
$$\mathrm{e}^x\geqslant x+1\qquad\text{pour tout réel }x,$$
avec égalité si et seulement si $x=0$. La proposition 1 est vraie.

**Proposition 2.** Posons $g(x)=\mathrm{e}^x-1-x-\dfrac{x^2}{2}$ pour $x\geqslant 0$. La fonction $g$ est dérivable sur $[0\,;\,+\infty[$ et
$$g'(x)=\mathrm{e}^x-1-x.$$
D'après la proposition 1, $\mathrm{e}^x\geqslant 1+x$, donc $g'(x)\geqslant 0$ pour tout $x\geqslant 0$. Ainsi $g$ est croissante sur $[0\,;\,+\infty[$ et, comme $g(0)=1-1-0-0=0$, on a $g(x)\geqslant 0$ pour tout $x\geqslant 0$. La proposition 2 est vraie.

**Proposition 3.** Pour $x=-1$, on a $\mathrm{e}^{-1}\approx 0{,}368$ alors que $1+(-1)+\dfrac{(-1)^2}{2}=\dfrac12=0{,}5$. Donc $\mathrm{e}^{-1}<\dfrac12$ : la proposition 3 est fausse.

**Proposition 4.** Soit $x$ un réel. Si $x\leqslant 0$, alors $\mathrm{e}^x>0\geqslant x$. Si $x>0$, la proposition 1 donne $\mathrm{e}^x\geqslant 1+x>x$. Dans tous les cas, $\mathrm{e}^x\geqslant x$ : la proposition 4 est vraie.

**Proposition 5.** Pour $x=1$, on a $\mathrm{e}^1=\mathrm{e}\approx 2{,}718$ alors que $1+1+1^2=3$. Donc $\mathrm{e}<3$ : la proposition 5 est fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Convexité", "Inégalités", "Exponentielle", "Étude de fonction"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que, pour tous réels $u$ et $v$,
$$\frac{\mathrm{e}^u+\mathrm{e}^v}{2}-\mathrm{e}^{\frac{u+v}{2}}=\frac12\,\mathrm{e}^{\frac{u+v}{2}}\left(\mathrm{e}^{\frac{u-v}{4}}-\mathrm{e}^{-\frac{u-v}{4}}\right)^2\geqslant 0.$$
En déduire que, pour tous réels $a>0$ et $b>0$,
$$\sqrt{ab}\leqslant\frac{a+b}{2}.$$
En déduire enfin le minimum de la fonction $h$ définie sur $]0\,;\,+\infty[$ par
$$h(a)=\frac a2+\frac{1}{2a}.$$
Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $m=\dfrac{u+v}{2}$ et $d=\dfrac{u-v}{2}$, de sorte que $u=m+d$ et $v=m-d$. Alors
$$\mathrm{e}^u+\mathrm{e}^v=\mathrm{e}^m\left(\mathrm{e}^d+\mathrm{e}^{-d}\right),$$
donc
$$\frac{\mathrm{e}^u+\mathrm{e}^v}{2}-\mathrm{e}^{\frac{u+v}{2}}=\frac{\mathrm{e}^m}{2}\left(\mathrm{e}^d+\mathrm{e}^{-d}-2\right).$$
Or, pour tout réel $d$,
$$\mathrm{e}^d+\mathrm{e}^{-d}-2=\left(\mathrm{e}^{d/2}\right)^2+\left(\mathrm{e}^{-d/2}\right)^2-2\,\mathrm{e}^{d/2}\mathrm{e}^{-d/2}=\left(\mathrm{e}^{d/2}-\mathrm{e}^{-d/2}\right)^2.$$
En reportant et en remarquant que $d/2=\dfrac{u-v}{4}$ et $m=\dfrac{u+v}{2}$, on obtient
$$\frac{\mathrm{e}^u+\mathrm{e}^v}{2}-\mathrm{e}^{\frac{u+v}{2}}=\frac12\,\mathrm{e}^{\frac{u+v}{2}}\left(\mathrm{e}^{\frac{u-v}{4}}-\mathrm{e}^{-\frac{u-v}{4}}\right)^2\geqslant 0,$$
car un carré est positif ou nul et $\mathrm{e}^{\frac{u+v}{2}}>0$. Comme $\mathrm{e}^{\frac{u+v}{2}}=\sqrt{\mathrm{e}^u\,\mathrm{e}^v}$, on a bien
$$\sqrt{\mathrm{e}^u\,\mathrm{e}^v}\leqslant\frac{\mathrm{e}^u+\mathrm{e}^v}{2}.$$

Soient maintenant $a>0$ et $b>0$. La fonction $\exp$ est continue et strictement croissante sur $\mathbb{R}$, de limite $0$ en $-\infty$ et $+\infty$ en $+\infty$ : d'après le théorème des valeurs intermédiaires, il existe des réels $u$ et $v$ tels que $a=\mathrm{e}^u$ et $b=\mathrm{e}^v$. L'inégalité précédente s'écrit alors
$$\sqrt{ab}\leqslant\frac{a+b}{2}.$$

Pour $a>0$, on a
$$h(a)=\frac12\left(a+\frac1a\right)=\frac{a+\frac1a}{2}.$$
En appliquant l'inégalité arithmético-géométrique avec $a$ et $b=\dfrac1a$ (qui est bien strictement positif) :
$$h(a)\geqslant\sqrt{a\times\frac1a}=\sqrt1=1.$$
Il y a égalité si et seulement si $a=\dfrac1a$, c'est-à-dire $a^2=1$, soit $a=1$ (car $a>0$). On vérifie que $h(1)=\dfrac12+\dfrac12=1$. Ainsi $h$ admet sur $]0\,;\,+\infty[$ un minimum égal à $1$, atteint en $a=1$.
**Réponse :** le minimum de $h$ vaut $1$.`,
          skills: ["Convexité", "Inégalité arithmético-géométrique", "Exponentielle", "Optimisation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — La fonction x·e^(−x²) et ses trois points d'inflexion",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=x\,\mathrm{e}^{-x^2}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est de calculer les deux premières dérivées de $f$ et d'en déduire sa convexité, ses points d'inflexion et son maximum.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et montrer que, pour tout réel $x$,
$$f'(x)=(1-2x^2)\,\mathrm{e}^{-x^2}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(1-2*x^2)*exp(-x^2)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto -x^2$ est une fonction polynôme, dérivable sur $\mathbb{R}$, et la fonction $\exp$ est dérivable sur $\mathbb{R}$. Par composition, la fonction $x\mapsto\mathrm{e}^{-x^2}$ est dérivable sur $\mathbb{R}$, de dérivée
$$\left(\mathrm{e}^{-x^2}\right)'=-2x\,\mathrm{e}^{-x^2}.$$
La fonction $f$ est le produit de $x\mapsto x$ et de $x\mapsto\mathrm{e}^{-x^2}$, toutes deux dérivables sur $\mathbb{R}$ : $f$ est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=1\times\mathrm{e}^{-x^2}+x\times\left(-2x\,\mathrm{e}^{-x^2}\right)=\left(1-2x^2\right)\mathrm{e}^{-x^2}.$$
**Réponse :** $f'(x)=(1-2x^2)\,\mathrm{e}^{-x^2}$.`,
          skills: ["Dérivée d'un produit", "Fonction composée", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f'$ est dérivable sur $\mathbb{R}$ et que, pour tout réel $x$,
$$f''(x)=2x\left(2x^2-3\right)\mathrm{e}^{-x^2}.$$
Donner l'expression de $f''(x)$ en fonction de $x$.`,
          answer: {
            type: "expression",
            expected: "2*x*(2*x^2-3)*exp(-x^2)",
            variable: "x",
          },
          points: 1.5,
          solution: r`La fonction $f'(x)=\left(1-2x^2\right)\mathrm{e}^{-x^2}$ est le produit de $x\mapsto 1-2x^2$ (polynôme dérivable) et de $x\mapsto\mathrm{e}^{-x^2}$ (dérivable, de dérivée $-2x\,\mathrm{e}^{-x^2}$). Elle est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$ :
$$f''(x)=(-4x)\,\mathrm{e}^{-x^2}+\left(1-2x^2\right)\times\left(-2x\,\mathrm{e}^{-x^2}\right).$$
En factorisant par $\mathrm{e}^{-x^2}$ :
$$f''(x)=\left(-4x-2x+4x^3\right)\mathrm{e}^{-x^2}=\left(4x^3-6x\right)\mathrm{e}^{-x^2}=2x\left(2x^2-3\right)\mathrm{e}^{-x^2}.$$
**Réponse :** $f''(x)=2x(2x^2-3)\,\mathrm{e}^{-x^2}$.`,
          skills: ["Dérivée seconde", "Dérivée d'un produit", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`La courbe $\mathcal{C}_f$ admet exactement trois points d'inflexion.`,
            r`$f$ est convexe sur $\left[-\sqrt{\dfrac32}\,;\,0\right]$ et sur $\left[\sqrt{\dfrac32}\,;\,+\infty\right[$.`,
            r`Le maximum de $f$ sur $\mathbb{R}$ vaut $\dfrac{1}{\sqrt{2\mathrm{e}}}$.`,
            r`La courbe $\mathcal{C}_f$ admet en $O$ une tangente horizontale.`,
            r`La fonction $f$ est paire.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`**Points d'inflexion et convexité.** Pour tout réel $x$, $\mathrm{e}^{-x^2}>0$, donc le signe de $f''(x)$ est celui de $2x(2x^2-3)$. Les racines de ce dernier facteur sont $0$ et $\pm\sqrt{\dfrac32}$. En étudiant le signe de chacun des facteurs $2x$ et $2x^2-3$, on obtient :
- sur $\left]-\infty\,;\,-\sqrt{\frac32}\right[$ : $f''<0$, $f$ est concave ;
- sur $\left]-\sqrt{\frac32}\,;\,0\right[$ : $f''>0$, $f$ est convexe ;
- sur $\left]0\,;\,\sqrt{\frac32}\right[$ : $f''<0$, $f$ est concave ;
- sur $\left]\sqrt{\frac32}\,;\,+\infty\right[$ : $f''>0$, $f$ est convexe.

La dérivée seconde s'annule en changeant de signe en $-\sqrt{\dfrac32}$, en $0$ et en $\sqrt{\dfrac32}$ : la courbe $\mathcal{C}_f$ admet donc exactement trois points d'inflexion. La proposition 1 est vraie et la proposition 2 aussi.

**Maximum.** La fonction $f$ est impaire : pour tout réel $x$, $f(-x)=(-x)\mathrm{e}^{-(-x)^2}=-x\,\mathrm{e}^{-x^2}=-f(x)$. Pour $x<0$, on a donc $f(x)<0$, tandis que pour $x\geqslant 0$, $f(x)\geqslant 0$. Le maximum global de $f$ est donc atteint sur $[0\,;\,+\infty[$ et il est positif ou nul. Or, pour $x\geqslant 0$, le signe de $f'(x)=(1-2x^2)\mathrm{e}^{-x^2}$ est celui de $1-2x^2$ : $f$ est croissante sur $\left[0\,;\,\dfrac{1}{\sqrt2}\right]$ et décroissante sur $\left[\dfrac{1}{\sqrt2}\,;\,+\infty\right[$. Le maximum est donc atteint en $x=\dfrac{1}{\sqrt2}$ et vaut
$$f\left(\frac{1}{\sqrt2}\right)=\frac{1}{\sqrt2}\,\mathrm{e}^{-1/2}=\frac{1}{\sqrt{2\mathrm{e}}}.$$
La proposition 3 est vraie. On vérifie au passage que $f$ n'est pas paire (elle est impaire) : proposition 5 fausse.

**Tangente en $O$.** On a $f(0)=0$ et $f'(0)=(1-0)\mathrm{e}^0=1$. La tangente en $O$ a pour équation $y=x$ : son coefficient directeur vaut $1$, elle n'est pas horizontale. La proposition 4 est fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Parité", "Maximum"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Trajet minimal par un point de l'axe des abscisses",
      statement: r`Dans le plan muni d'un repère orthonormé (une unité représente $1$ km), on considère les points $A(0\,;\,3)$ et $B(7\,;\,4)$. Un point $M$ mobile parcourt l'axe des abscisses ; on note $x$ son abscisse, avec $x\in\mathbb{R}$. On s'intéresse à la longueur totale
$$L(x)=AM+MB,$$
du trajet formé des segments $[AM]$ et $[MB]$. L'objectif est de déterminer pour quelle position de $M$ ce trajet est le plus court possible.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $L$ est dérivable sur $\mathbb{R}$ et montrer que, pour tout réel $x$,
$$L(x)=\sqrt{x^2+9}+\sqrt{(7-x)^2+16}.$$
Donner l'expression de $L'(x)$ en fonction de $x$ (on pourra écrire le second terme avec $(x-7)^2$).`,
          answer: {
            type: "expression",
            expected: "x/sqrt(x^2+9)+(x-7)/sqrt((x-7)^2+16)",
            variable: "x",
          },
          points: 1.5,
          solution: r`Les coordonnées de $M$ sont $(x\,;\,0)$. La formule de la distance donne
$$AM=\sqrt{(x-0)^2+(0-3)^2}=\sqrt{x^2+9},$$
$$MB=\sqrt{(x-7)^2+(0-4)^2}=\sqrt{(x-7)^2+16}.$$
Ainsi $L(x)=\sqrt{x^2+9}+\sqrt{(x-7)^2+16}$. Les quantités sous les racines $x^2+9$ et $(x-7)^2+16$ sont strictement positives pour tout réel $x$ : les fonctions $x\mapsto\sqrt{x^2+9}$ et $x\mapsto\sqrt{(x-7)^2+16}$ sont donc dérivables sur $\mathbb{R}$, et $L$ l'est aussi par somme.

Pour tout réel $x$,
$$\left(\sqrt{x^2+9}\right)'=\frac{2x}{2\sqrt{x^2+9}}=\frac{x}{\sqrt{x^2+9}},$$
$$\left(\sqrt{(x-7)^2+16}\right)'=\frac{2(x-7)}{2\sqrt{(x-7)^2+16}}=\frac{x-7}{\sqrt{(x-7)^2+16}}.$$
Donc
$$L'(x)=\frac{x}{\sqrt{x^2+9}}+\frac{x-7}{\sqrt{(x-7)^2+16}}$$
(ce qui peut aussi s'écrire $L'(x)=\dfrac{x}{\sqrt{x^2+9}}-\dfrac{7-x}{\sqrt{(7-x)^2+16}}$).
**Réponse :** $L'(x)=\dfrac{x}{\sqrt{x^2+9}}+\dfrac{x-7}{\sqrt{(x-7)^2+16}}$.`,
          skills: ["Distance", "Dérivée d'une racine", "Fonction composée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $\varphi$ la fonction définie sur $\mathbb{R}$ par $\varphi(x)=\sqrt{x^2+9}$. Montrer que $\varphi''(x)=\dfrac{9}{\left(x^2+9\right)\sqrt{x^2+9}}$ pour tout réel $x$. Donner l'expression de $\varphi''(x)$ en fonction de $x$, puis en déduire que $\varphi$ et $L$ sont strictement convexes sur $\mathbb{R}$.`,
          answer: {
            type: "expression",
            expected: "9/((x^2+9)*sqrt(x^2+9))",
            variable: "x",
          },
          points: 1.25,
          solution: r`On a vu que $\varphi'(x)=\dfrac{x}{\sqrt{x^2+9}}$ pour tout réel $x$. Écrivons $\varphi'(x)=x\left(x^2+9\right)^{-1/2}$ : ce produit est dérivable sur $\mathbb{R}$, et
$$\varphi''(x)=1\times\left(x^2+9\right)^{-1/2}+x\times\left(-\frac12\right)\left(x^2+9\right)^{-3/2}\times 2x.$$
Ainsi
$$\varphi''(x)=\frac{1}{\sqrt{x^2+9}}-\frac{x^2}{\left(x^2+9\right)\sqrt{x^2+9}}=\frac{(x^2+9)-x^2}{\left(x^2+9\right)\sqrt{x^2+9}}=\frac{9}{\left(x^2+9\right)\sqrt{x^2+9}}.$$
Pour tout réel $x$, le dénominateur $\left(x^2+9\right)\sqrt{x^2+9}$ est strictement positif et le numérateur vaut $9>0$ : donc $\varphi''(x)>0$ pour tout réel $x$, ce qui prouve que $\varphi$ est strictement convexe sur $\mathbb{R}$.

De même, la fonction $\psi(x)=\sqrt{(x-7)^2+16}$ est strictement convexe sur $\mathbb{R}$. La fonction $L=\varphi+\psi$ est donc strictement convexe sur $\mathbb{R}$ comme somme de deux fonctions strictement convexes (la somme de deux fonctions deux fois dérivables dont les dérivées secondes sont strictement positives a une dérivée seconde strictement positive).

**Réponse :** $\varphi''(x)=\dfrac{9}{\left(x^2+9\right)\sqrt{x^2+9}}$.`,
          skills: ["Dérivée seconde", "Convexité", "Racine carrée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Vérifier que $L'(3)=0$. En utilisant la stricte convexité de $L$ établie à la question 2, montrer que $L$ admet un unique minimum sur $\mathbb{R}$, atteint en $x=3$. Donner la valeur de $x$ qui minimise $L(x)$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons $L'(3)$ à l'aide de la question 1 :
$$L'(3)=\frac{3}{\sqrt{9+9}}+\frac{3-7}{\sqrt{(-4)^2+16}}=\frac{3}{\sqrt{18}}+\frac{-4}{\sqrt{32}}.$$
Or $\sqrt{18}=\sqrt{9\times 2}=3\sqrt2$ et $\sqrt{32}=\sqrt{16\times 2}=4\sqrt2$, donc
$$L'(3)=\frac{3}{3\sqrt2}-\frac{4}{4\sqrt2}=\frac{1}{\sqrt2}-\frac{1}{\sqrt2}=0.$$
La fonction $L$ est deux fois dérivable sur $\mathbb{R}$ et $L''=\varphi''+\psi''>0$ : la fonction $L'$ est donc strictement croissante sur $\mathbb{R}$. Comme $L'(3)=0$, on a $L'(x)<0$ pour $x<3$ et $L'(x)>0$ pour $x>3$. Ainsi $L$ est strictement décroissante sur $]-\infty\,;\,3]$ et strictement croissante sur $[3\,;\,+\infty[$ : elle admet un unique minimum sur $\mathbb{R}$, atteint en $x=3$.

*Interprétation géométrique.* Le point $M(3\,;\,0)$ est le point d'intersection de l'axe des abscisses avec le segment joignant $A(0\,;\,3)$ au symétrique $B'(7\,;\,-4)$ de $B$ par rapport à cet axe (la droite $(AB')$ a pour équation $y=3-x$).
**Réponse :** $x=3$.`,
          skills: ["Convexité", "Fonction dérivée croissante", "Minimisation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la valeur exacte du minimum de $L$ sur $\mathbb{R}$, c'est-à-dire la longueur minimale du trajet $A\to M\to B$.`,
          answer: { type: "numeric", value: 7 * Math.sqrt(2) },
          points: 1.75,
          solution: r`Le minimum de $L$ est atteint en $x=3$ d'après la question 3. Calculons :
$$L(3)=\sqrt{3^2+9}+\sqrt{(7-3)^2+16}=\sqrt{18}+\sqrt{16+16}=\sqrt{18}+\sqrt{32}.$$
Or $\sqrt{18}=\sqrt{9\times 2}=3\sqrt2$ et $\sqrt{32}=\sqrt{16\times 2}=4\sqrt2$, donc
$$L(3)=3\sqrt2+4\sqrt2=7\sqrt2.$$
Ainsi la longueur minimale du trajet vaut $7\sqrt2$ unités, soit environ $9{,}90$ km.

*Vérification géométrique.* En réfléchissant $B(7\,;\,4)$ par rapport à l'axe des abscisses, on obtient $B'(7\,;\,-4)$. Pour tout point $M$ de l'axe, $MB=MB'$, donc $L(x)=AM+MB'$. D'après l'inégalité triangulaire, $AM+MB'\geqslant AB'$ avec égalité lorsque $M$ appartient au segment $[AB']$. Or
$$AB'=\sqrt{(7-0)^2+(-4-3)^2}=\sqrt{49+49}=\sqrt{98}=7\sqrt2,$$
ce qui confirme le résultat. Le point d'intersection de $(AB')$ avec l'axe des abscisses a pour abscisse $3$.

**Réponse :** le minimum de $L$ vaut $7\sqrt2$ (soit environ $9{,}90$).`,
          skills: ["Minimum", "Racines carrées", "Inégalité triangulaire", "Valeur exacte"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Défi final : la fonction e^x / x et l'inégalité e^x ≥ e·x",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{0\}$ par
$$f(x)=\frac{\mathrm{e}^x}{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier la convexité de $f$ sur $]0\,;\,+\infty[$ et d'en déduire une inégalité remarquable.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}\setminus\{0\}$ et montrer que, pour tout réel $x\neq 0$,
$$f'(x)=\frac{(x-1)\,\mathrm{e}^x}{x^2}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "exp(x)*(x-1)/x^2", variable: "x" },
          points: 1.25,
          solution: r`La fonction $f$ est le quotient de $u(x)=\mathrm{e}^x$ et de $v(x)=x$. Ces deux fonctions sont dérivables sur $\mathbb{R}$ et $v$ ne s'annule pas sur $\mathbb{R}\setminus\{0\}$ : $f$ est donc dérivable sur $\mathbb{R}\setminus\{0\}$ et, pour tout $x\neq 0$,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{\mathrm{e}^x\times x-\mathrm{e}^x\times 1}{x^2}=\frac{(x-1)\mathrm{e}^x}{x^2}.$$
**Réponse :** $f'(x)=\dfrac{(x-1)\mathrm{e}^x}{x^2}$.`,
          skills: ["Dérivée d'un quotient", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout réel $x\neq 0$,
$$f''(x)=\frac{\left(x^2-2x+2\right)\mathrm{e}^x}{x^3}.$$
Donner l'expression de $f''(x)$ en fonction de $x$. En remarquant que $x^2-2x+2=(x-1)^2+1$, préciser la convexité de $f$ sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$. La courbe $\mathcal{C}_f$ admet-elle un point d'inflexion ?`,
          answer: {
            type: "expression",
            expected: "exp(x)*(x^2-2*x+2)/x^3",
            variable: "x",
          },
          points: 1.5,
          solution: r`La fonction $f'$ est le quotient de $(x-1)\mathrm{e}^x$ et de $x^2$, dérivables sur $\mathbb{R}\setminus\{0\}$ avec $x^2\neq 0$. Pour tout $x\neq 0$,
$$f''(x)=\frac{\left[(x-1)\mathrm{e}^x\right]'\times x^2-(x-1)\mathrm{e}^x\times 2x}{x^4}.$$
Or $\left[(x-1)\mathrm{e}^x\right]'=\mathrm{e}^x+(x-1)\mathrm{e}^x=x\,\mathrm{e}^x$. En factorisant le numérateur par $x\,\mathrm{e}^x$ :
$$f''(x)=\frac{x\,\mathrm{e}^x\times x^2-2x(x-1)\mathrm{e}^x}{x^4}=\frac{\mathrm{e}^x\left(x^2-2x+2\right)}{x^3}.$$
On vérifie : $x\,\mathrm{e}^x(x^2) - 2x(x-1)\mathrm{e}^x = x\,\mathrm{e}^x\left(x^2-2(x-1)\right)=x\,\mathrm{e}^x(x^2-2x+2)$, et en divisant par $x^4$ on obtient bien $\dfrac{\mathrm{e}^x(x^2-2x+2)}{x^3}$.

Par ailleurs,
$$x^2-2x+2=(x-1)^2+1\geqslant 1>0\qquad\text{et}\qquad \mathrm{e}^x>0.$$
Le signe de $f''(x)$ est donc celui de $x^3$, c'est-à-dire celui de $x$. Ainsi :
- sur $]0\,;\,+\infty[$, $f''(x)>0$ et $f$ est strictement convexe ;
- sur $]-\infty\,;\,0[$, $f''(x)<0$ et $f$ est strictement concave.

Sur chacun des deux intervalles formant le domaine de définition, $f''$ garde un signe strictement constant et ne s'annule jamais : la courbe $\mathcal{C}_f$ n'admet aucun point d'inflexion (le réel $0$ n'appartient pas au domaine de définition de $f$).

**Réponse :** $f''(x)=\dfrac{\left(x^2-2x+2\right)\mathrm{e}^x}{x^3}$ ; $f$ est convexe sur $]0\,;\,+\infty[$, concave sur $]-\infty\,;\,0[$, sans point d'inflexion.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`**Pour aller plus loin.** À l'aide de la convexité de $f$ sur $]0\,;\,+\infty[$ et de l'étude de ses variations, montrer que, pour tout réel $x>0$,
$$\mathrm{e}^x\geqslant \mathrm{e}\,x.$$
Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Pour tout réel $x$, $\mathrm{e}^x\geqslant \mathrm{e}\,x$.`,
            r`Pour tout réel $x$, $\mathrm{e}^{x-1}\geqslant x$.`,
            r`Pour tout réel $x$, $\mathrm{e}^x\geqslant \mathrm{e}\,x+1$.`,
            r`La fonction $f$ est strictement croissante sur $]1\,;\,+\infty[$.`,
            r`Pour tout $x\in\,]0\,;\,1[$, $\mathrm{e}^x<\mathrm{e}\,x$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`**Inégalité $\mathrm{e}^x\geqslant \mathrm{e}x$ sur $]0\,;\,+\infty[$.** Pour $x>0$, le signe de $f'(x)=\dfrac{(x-1)\mathrm{e}^x}{x^2}$ est celui de $x-1$. Donc $f$ est strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$ : elle admet un minimum sur $]0\,;\,+\infty[$ en $x=1$, égal à
$$f(1)=\frac{\mathrm{e}^1}{1}=\mathrm{e}.$$
Ainsi $f(x)\geqslant \mathrm{e}$ pour tout $x>0$, c'est-à-dire $\dfrac{\mathrm{e}^x}{x}\geqslant \mathrm{e}$, et comme $x>0$,
$$\mathrm{e}^x\geqslant \mathrm{e}\,x\qquad\text{pour tout }x>0,$$
avec égalité si et seulement si $x=1$. (On pouvait aussi invoquer la convexité de $f$ et sa tangente horizontale au point d'abscisse $1$ : $y=\mathrm{e}$.)

**Proposition 1.** Si $x>0$, c'est l'inégalité précédente. Si $x\leqslant 0$, alors $\mathrm{e}^x>0\geqslant \mathrm{e}x$ (car $\mathrm{e}>0$ et $x\leqslant 0$). Donc $\mathrm{e}^x\geqslant\mathrm{e}x$ pour tout réel $x$ : proposition 1 vraie.

**Proposition 2.** Pour $x>0$, l'inégalité $\mathrm{e}^x\geqslant \mathrm{e}x$ donne, en divisant par $\mathrm{e}>0$, $\mathrm{e}^{x-1}\geqslant x$. Pour $x\leqslant 0$, on a $\mathrm{e}^{x-1}>0\geqslant x$. La proposition 2 est vraie.

**Proposition 3.** Pour $x=1$, on aurait $\mathrm{e}\geqslant \mathrm{e}+1$, ce qui est faux. La proposition 3 est fausse.

**Proposition 4.** Pour $x>1$, on a $x-1>0$, $\mathrm{e}^x>0$ et $x^2>0$, donc $f'(x)>0$ : $f$ est strictement croissante sur $]1\,;\,+\infty[$. La proposition 4 est vraie.

**Proposition 5.** Pour $x\in\,]0\,;\,1[$, l'inégalité $\mathrm{e}^x\geqslant \mathrm{e}x$ est vraie et l'égalité n'a lieu qu'en $x=1$ : donc $\mathrm{e}^x>\mathrm{e}x$. La proposition 5 est fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Convexité", "Inégalité", "Exponentielle", "Variations", "Défi"],
        },
      ],
    },
  ],
};

export default exam;
