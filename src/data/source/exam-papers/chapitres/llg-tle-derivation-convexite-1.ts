import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et convexité n°1.
 * Trois exercices : dérivées de fonctions composées (5,5 pts) ;
 * étude d'un polynôme du quatrième degré et points d'inflexion (6 pts) ;
 * concavité de la racine carrée, tangente et inégalité (8,5 pts).
 * Onze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-tle-derivation-convexite-1",
  levelId: "terminale",
  chapterId: "tle-derivation-convexite",
  title: "Devoir type LLG / Henry-IV — Dérivation et convexité (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivées de fonctions composées, étude d'un polynôme du quatrième degré et points d'inflexion, concavité de la racine carrée et inégalité de tangente. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions composées",
    "Dérivée seconde",
    "Convexité",
    "Point d'inflexion",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dérivées de fonctions composées",
      statement: r`On rappelle que si $u$ est une fonction dérivable sur un intervalle $I$ et $v$ une fonction dérivable sur un intervalle contenant $u(I)$, alors la fonction composée $v\circ u$ est dérivable sur $I$ et
$$(v\circ u)'=u'\times (v'\circ u).$$
Dans tout l'exercice, les fonctions sont étudiées sur l'intervalle indiqué.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soit $f$ la fonction définie sur $\left]-\dfrac13\,;\,+\infty\right[$ par $f(x)=\sqrt{3x+1}$. Justifier que $f$ est dérivable sur cet intervalle, exprimer $f'(x)$, puis donner la valeur exacte de $f'(5)$.`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.25,
          solution: r`La fonction $u:x\mapsto 3x+1$ est affine, donc dérivable sur $\mathbb{R}$, et $u'(x)=3$. Pour $x\in\left]-\dfrac13\,;\,+\infty\right[$, on a $u(x)=3x+1>0$. La fonction $v:t\mapsto\sqrt t$ est dérivable sur $]0\,;\,+\infty[$, de dérivée $v'(t)=\dfrac{1}{2\sqrt t}$. Par composition, $f=v\circ u$ est dérivable sur $\left]-\dfrac13\,;\,+\infty\right[$ et, pour tout $x$ dans cet intervalle,
$$f'(x)=u'(x)\times v'(u(x))=3\times\frac{1}{2\sqrt{3x+1}}=\frac{3}{2\sqrt{3x+1}}.$$
En particulier, $3\times 5+1=16$, donc $\sqrt{3\times 5+1}=4$ et
$$f'(5)=\frac{3}{2\sqrt{16}}=\frac{3}{2\times 4}=\frac38=0{,}375.$$
**Réponse :** $f'(5)=\dfrac38$.`,
          skills: ["Fonction composée", "Racine carrée", "Dérivée en un point"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x)=(x^2+2x)^3$. Justifier que $g$ est dérivable sur $\mathbb{R}$ et donner l'expression de $g'(x)$ en fonction de $x$ (on donnera une forme factorisée).`,
          answer: { type: "expression", expected: "6*(x+1)*(x^2+2*x)^2", variable: "x" },
          points: 1.5,
          solution: r`Posons $u(x)=x^2+2x$, dérivable sur $\mathbb{R}$ avec $u'(x)=2x+2$, et $v(t)=t^3$, dérivable sur $\mathbb{R}$ avec $v'(t)=3t^2$. La fonction $g=v\circ u$ est donc dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$g'(x)=u'(x)\times v'(u(x))=(2x+2)\times 3(x^2+2x)^2.$$
En factorisant $2x+2=2(x+1)$, on obtient la forme factorisée
$$g'(x)=6(x+1)(x^2+2x)^2.$$
On peut vérifier en $x=1$ : $g(1)=3^3=27$, la formule donne $g'(1)=6\times 2\times 3^2=108$, et le développement $g(x)=x^6+6x^5+12x^4+8x^3$ donne bien $g'(1)=6+30+48+24=108$.
**Réponse :** $g'(x)=6(x+1)(x^2+2x)^2$.`,
          skills: ["Fonction composée", "Puissance", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $h$ la fonction définie sur $\mathbb{R}$ par $h(x)=\mathrm{e}^{-x^2/2}$. Justifier que $h$ est dérivable sur $\mathbb{R}$ et donner l'expression de $h'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-x*exp(-x^2/2)", variable: "x" },
          points: 1.5,
          solution: r`Posons $u(x)=-\dfrac{x^2}{2}$, fonction polynôme dérivable sur $\mathbb{R}$ avec $u'(x)=-x$, et $v(t)=\mathrm{e}^t$, dérivable sur $\mathbb{R}$ avec $v'(t)=\mathrm{e}^t$. La fonction $h=v\circ u$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$h'(x)=u'(x)\times v'(u(x))=-x\times \mathrm{e}^{-x^2/2}.$$
On retrouve le cas particulier de la formule $(\mathrm{e}^u)'=u'\mathrm{e}^u$. Le signe de $h'$ est donc l'opposé de celui de $x$ : $h$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$, ce qui est cohérent avec le fait que $h(x)\leqslant h(0)=1$ pour tout réel $x$.
**Réponse :** $h'(x)=-x\,\mathrm{e}^{-x^2/2}$.`,
          skills: ["Fonction composée", "Exponentielle", "Dérivée de exp(u)"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Quelle est la dérivée de la fonction $k:x\mapsto\sin(3x^2)$ sur $\mathbb{R}$ ?`,
          options: [
            r`$k'(x)=6x\cos(3x^2)$`,
            r`$k'(x)=3x\cos(3x^2)$`,
            r`$k'(x)=6x\sin(3x^2)$`,
            r`$k'(x)=-6x\cos(3x^2)$`,
            r`$k'(x)=\cos(3x^2)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Posons $u(x)=3x^2$, dérivable sur $\mathbb{R}$ avec $u'(x)=6x$, et $v(t)=\sin t$, dérivable sur $\mathbb{R}$ avec $v'(t)=\cos t$. Par composition, $k=v\circ u$ est dérivable sur $\mathbb{R}$ et
$$k'(x)=u'(x)\times v'(u(x))=6x\cos(3x^2).$$
Examinons les autres propositions :
- $3x\cos(3x^2)$ oublie le facteur $2$ provenant de la dérivée de $3x^2$ : c'est faux (on vérifie en $x=0$ : $k'(0)=0$ mais la dérivée du taux de variation vaut $0$, tandis qu'en $x=1$ la valeur correcte est $6\cos 3$).
- $6x\sin(3x^2)$ confond sinus et cosinus : la dérivée de $\sin$ est $\cos$, donc c'est faux.
- $-6x\cos(3x^2)$ utilise la dérivée de $\cos$ au lieu de celle de $\sin$ : faux.
- $\cos(3x^2)$ a oublié le facteur $u'(x)=6x$ : faux.
La seule proposition correcte est la première.
**Réponse :** $k'(x)=6x\cos(3x^2)$ (proposition 1).`,
          skills: ["Fonction composée", "Trigonométrie", "Dérivée"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un polynôme du quatrième degré et ses points d'inflexion",
      statement: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par
$$f(x)=x^4-4x^3+5.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé du plan. L'objectif est d'étudier la convexité de $f$ et de préciser ses points d'inflexion.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4*x^3-12*x^2", variable: "x" },
          points: 1.25,
          solution: r`La fonction $f$ est une fonction polynôme : elle est donc dérivable sur $\mathbb{R}$. En dérivant terme à terme, $(x^4)'=4x^3$, $(-4x^3)'=-12x^2$ et la dérivée de la constante $5$ est nulle. Ainsi, pour tout réel $x$,
$$f'(x)=4x^3-12x^2=4x^2(x-3).$$
Cette forme factorisée sera utile pour l'étude des variations de $f$, mais la réponse demandée, sous forme développée, est
$$f'(x)=4x^3-12x^2.$$
On vérifie par exemple $f'(1)=4-12=-8$.`,
          skills: ["Dérivation", "Polynôme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $f''(x)$, étudier son signe, dresser le tableau de signes de $f''$ et préciser la convexité de $f$ sur $\mathbb{R}$. Montrer que $\mathcal{C}$ admet exactement deux points d'inflexion, d'abscisses $0$ et $2$. Donner l'ordonnée du point d'inflexion $I_2$ d'abscisse $2$.`,
          answer: { type: "numeric", value: -11, tolerance: 0 },
          points: 1.75,
          solution: r`La fonction $f'$ est dérivable sur $\mathbb{R}$ comme fonction polynôme, et pour tout réel $x$,
$$f''(x)=12x^2-24x=12x(x-2).$$
Le trinôme $12x(x-2)$ a pour racines $0$ et $2$ et son coefficient dominant est positif : il est donc du signe de l'opposé de $x$ entre les racines. On obtient le tableau de signes :
$$\begin{array}{c|ccccc}
x & -\infty & & 0 & & 2 & & +\infty \\ \hline
f''(x) & & + & 0 & - & 0 & + & \\
\end{array}$$
Ainsi, $f''\geqslant 0$ sur $]-\infty\,;\,0]$ et sur $[2\,;\,+\infty[$ : la fonction $f$ est convexe sur chacun de ces deux intervalles. De plus, $f''\leqslant 0$ sur $[0\,;\,2]$ : la fonction $f$ est concave sur $[0\,;\,2]$.

La dérivée seconde s'annule en changeant de signe en $x=0$ (de $+$ à $-$) et en $x=2$ (de $-$ à $+$). La courbe $\mathcal{C}$ admet donc exactement deux points d'inflexion, d'abscisses $0$ et $2$, et il n'y en a pas d'autres puisque $f''$ ne s'annule qu'en ces deux points.

L'ordonnée de $I_2$ est
$$f(2)=2^4-4\times 2^3+5=16-32+5=-11.$$
**Réponse :** $I_2(2\,;\,-11)$, l'ordonnée vaut $-11$.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer une équation de la tangente $T_2$ à $\mathcal{C}$ au point $I_2$ d'abscisse $2$. Donner l'expression développée et réduite de son ordonnée en fonction de $x$.`,
          answer: { type: "expression", expected: "-16*x+21", variable: "x" },
          points: 1.5,
          solution: r`Le coefficient directeur de la tangente en $x=2$ est $f'(2)$. D'après la question 1,
$$f'(2)=4\times 2^3-12\times 2^2=32-48=-16.$$
La tangente $T_2$ passe par $I_2(2\,;\,-11)$ et a pour coefficient directeur $-16$. Son équation est donc
$$y=f'(2)(x-2)+f(2)=-16(x-2)-11=-16x+32-11=-16x+21.$$
**Réponse :** $T_2:\ y=-16x+21$.`,
          skills: ["Tangente", "Équation de droite", "Dérivée en un point"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes, quelles sont les propositions vraies ?`,
          options: [
            r`$f$ est convexe sur $[2\,;\,+\infty[$ et concave sur $[0\,;\,2]$.`,
            r`La courbe $\mathcal{C}$ admet exactement deux points d'inflexion.`,
            r`Pour tout réel $x$, $f''(x)\geqslant 0$.`,
            r`La fonction $f$ est convexe sur $\mathbb{R}$.`,
            r`La tangente $T_2$ est au-dessus de $\mathcal{C}$ sur $[0\,;\,2]$ et en dessous sur $[2\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`Reprenons le signe de $f''(x)=12x(x-2)$ établi à la question 2.
- Sur $[2\,;\,+\infty[$, $f''\geqslant 0$ donc $f$ est convexe ; sur $[0\,;\,2]$, $f''\leqslant 0$ donc $f$ est concave : la proposition 1 est vraie.
- $f''$ s'annule en changeant de signe uniquement en $0$ et en $2$ : il y a exactement deux points d'inflexion, la proposition 2 est vraie.
- Pour $x=1$, $f''(1)=12\times 1\times(-1)=-12<0$ : la proposition 3 est fausse.
- La proposition 4 est fausse : $f$ n'est pas convexe sur $\mathbb{R}$ puisque $f''<0$ sur $]0\,;\,2[$.
- Pour la proposition 5, utilisons le lien entre convexité et position par rapport aux tangentes en un point d'inflexion. En $x=2$, $f''$ change de signe : sur $[2\,;\,+\infty[$, $f$ est convexe, donc la courbe $\mathcal{C}$ est au-dessus de toutes ses tangentes, en particulier au-dessus de $T_2$. Sur $[0\,;\,2]$, $f$ est concave, donc $\mathcal{C}$ est en dessous de ses tangentes, en particulier en dessous de $T_2$. La proposition 5 est donc vraie.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Convexité", "Point d'inflexion", "Position par rapport aux tangentes"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Concavité de la racine carrée, tangente et inégalité",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=\sqrt{x}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est d'étudier la concavité de $f$, puis d'en déduire une inégalité et un problème d'optimisation.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est deux fois dérivable sur $]0\,;\,+\infty[$, calculer $f'(x)$ et $f''(x)$, puis justifier que $f$ est strictement concave sur $]0\,;\,+\infty[$. Donner la valeur exacte de $f'(4)$.`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 2.25,
          solution: r`La fonction $f:x\mapsto\sqrt{x}$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$f'(x)=\frac{1}{2\sqrt{x}}.$$
La fonction $f'$ est elle-même dérivable sur $]0\,;\,+\infty[$ : en écrivant $f'(x)=\dfrac12\,x^{-1/2}$, on obtient
$$f''(x)=\frac12\times\left(-\frac12\right)x^{-3/2}=-\frac{1}{4x^{3/2}}=-\frac{1}{4x\sqrt{x}}.$$
Pour tout $x>0$, on a $4x\sqrt{x}>0$, donc $f''(x)<0$. La dérivée seconde de $f$ étant strictement négative sur $]0\,;\,+\infty[$, la fonction $f$ est strictement concave sur cet intervalle.

En particulier,
$$f'(4)=\frac{1}{2\sqrt{4}}=\frac{1}{2\times 2}=\frac14=0{,}25.$$
**Réponse :** $f'(4)=\dfrac14$.`,
          skills: ["Dérivée seconde", "Concavité", "Racine carrée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer une équation de la tangente $T$ à $\mathcal{C}_f$ au point d'abscisse $4$. Donner l'expression développée et réduite de son ordonnée en fonction de $x$.`,
          answer: { type: "expression", expected: "x/4+1", variable: "x" },
          points: 2.5,
          solution: r`On a $f(4)=\sqrt4=2$ et, d'après la question précédente, $f'(4)=\dfrac14$. La tangente $T$ passe donc par le point de coordonnées $(4\,;\,2)$ et a pour coefficient directeur $\dfrac14$. Son équation est
$$y=f'(4)(x-4)+f(4)=\frac14(x-4)+2=\frac14x-1+2=\frac14x+1.$$
Ainsi, pour tout réel $x$,
$$y=\frac{x}{4}+1.$$
**Réponse :** $T:\ y=\dfrac{x}{4}+1$.`,
          skills: ["Tangente", "Équation de droite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant la stricte concavité de $f$ établie à la question 1, montrer que pour tout réel $x>0$,
$$\sqrt{x}\leqslant \frac{x}{4}+1.$$
En déduire que la fonction $g$ définie sur $]0\,;\,+\infty[$ par $g(x)=\sqrt{x}-\dfrac{x}{4}$ admet un maximum sur $]0\,;\,+\infty[$ et donner la valeur exacte de ce maximum.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 3.75,
          solution: r`La fonction $f$ est concave sur $]0\,;\,+\infty[$ et $T$ est la tangente à $\mathcal{C}_f$ au point d'abscisse $4$. Une fonction concave étant située en dessous de chacune de ses tangentes, on a, pour tout réel $x>0$,
$$f(x)\leqslant \frac{x}{4}+1,\qquad\text{c'est-à-dire}\qquad \sqrt{x}\leqslant\frac{x}{4}+1.$$
On peut aussi le vérifier directement par une étude de fonction : pour $x>0$,
$$\frac{x}{4}+1-\sqrt{x}=\frac14\left(x-4\sqrt{x}+4\right)=\frac14\left(\sqrt{x}-2\right)^2\geqslant 0,$$
avec égalité si et seulement si $\sqrt{x}=2$, c'est-à-dire $x=4$. On retrouve bien l'inégalité, et l'égalité n'a lieu qu'au point de contact $x=4$.

Pour la fonction $g(x)=\sqrt{x}-\dfrac{x}{4}$, l'inégalité précédente donne immédiatement
$$g(x)=\sqrt{x}-\frac{x}{4}\leqslant 1,$$
avec égalité pour $x=4$. La fonction $g$ est donc majorée par $1$ sur $]0\,;\,+\infty[$ et ce majorant est atteint en $x=4$ : $g$ admet un maximum sur $]0\,;\,+\infty[$, égal à $g(4)=\sqrt4-\dfrac44=2-1=1$.

*Contrôle par la dérivée.* Pour $x>0$,
$$g'(x)=\frac{1}{2\sqrt{x}}-\frac14=\frac{2-\sqrt{x}}{4\sqrt{x}},$$
du signe de $2-\sqrt{x}$. Donc $g$ est strictement croissante sur $]0\,;\,4]$ et strictement décroissante sur $[4\,;\,+\infty[$ : le maximum est bien atteint en $x=4$ et vaut $g(4)=1$.

**Réponse :** le maximum de $g$ sur $]0\,;\,+\infty[$ vaut $1$, atteint en $x=4$.`,
          skills: ["Concavité", "Inégalité de tangente", "Optimisation", "Majoration"],
        },
      ],
    },
  ],
};

export default exam;
