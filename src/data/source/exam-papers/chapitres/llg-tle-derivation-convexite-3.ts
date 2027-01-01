import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Dérivation et convexité n°3.
 * Quatre exercices : dérivée de ln(x + racine(x²+1)) (4,25 pts) ;
 * famille de polynômes et points d'inflexion selon un paramètre (5 pts) ;
 * volume maximal d'une boîte sans couvercle (5,25 pts) ;
 * convexité de cos x + x²/2 et inégalité de cosinus (5,5 pts).
 * Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-tle-derivation-convexite-3",
  levelId: "terminale",
  chapterId: "tle-derivation-convexite",
  title: "Devoir type LLG / Henry-IV — Dérivation et convexité (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivée d'une composée logarithmique, famille de polynômes et points d'inflexion selon un paramètre, volume maximal d'une boîte, convexité de cos x + x²/2 et inégalité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions composées",
    "Convexité",
    "Point d'inflexion",
    "Optimisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Une composée logarithmique impaire",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=\ln\left(x+\sqrt{x^2+1}\right).$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. On rappelle que $\ln$ est définie sur $]0\,;\,+\infty[$ et que la fonction racine carrée est dérivable sur $]0\,;\,+\infty[$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $x+\sqrt{x^2+1}>0$ pour tout réel $x$, puis que $f$ est dérivable sur $\mathbb{R}$. Montrer que, pour tout réel $x$,
$$f'(x)=\frac{1}{\sqrt{x^2+1}}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1/sqrt(x^2+1)", variable: "x" },
          points: 1.5,
          solution: r`Pour tout réel $x$, on a $\sqrt{x^2+1}>\sqrt{x^2}=|x|\geqslant -x$, donc
$$x+\sqrt{x^2+1}>0.$$
La fonction $x\mapsto x+\sqrt{x^2+1}$ est définie et dérivable sur $\mathbb{R}$ (la quantité sous la racine $x^2+1\geqslant 1$ est strictement positive), à valeurs dans $]0\,;\,+\infty[$. Par composition avec la fonction $\ln$, dérivable sur $]0\,;\,+\infty[$, la fonction $f$ est dérivable sur $\mathbb{R}$.

Pour tout réel $x$,
$$f'(x)=\frac{\left(x+\sqrt{x^2+1}\right)'}{x+\sqrt{x^2+1}}=\frac{1+\dfrac{x}{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}.$$
En réduisant le numérateur au même dénominateur :
$$1+\frac{x}{\sqrt{x^2+1}}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}.$$
Le facteur $x+\sqrt{x^2+1}$ est strictement positif, donc on peut simplifier :
$$f'(x)=\frac{1}{\sqrt{x^2+1}}\times\frac{x+\sqrt{x^2+1}}{x+\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}.$$
**Réponse :** $f'(x)=\dfrac{1}{\sqrt{x^2+1}}$.`,
          skills: ["Fonction composée", "Logarithme", "Racine carrée", "Dérivation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f(0)=0$ et que $f$ est impaire. Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`$f(0)=0$.`,
            r`Pour tout réel $x$, $f(-x)=-f(x)$.`,
            r`La fonction $f$ est strictement croissante sur $\mathbb{R}$.`,
            r`La fonction $f$ est paire.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.25,
          solution: r`On a $f(0)=\ln\left(0+\sqrt{0+1}\right)=\ln 1=0$, ce qui démontre la proposition 1.

Soit $x$ un réel. Alors $-x+\sqrt{x^2+1}>0$ et
$$(-x+\sqrt{x^2+1})(x+\sqrt{x^2+1})=(x^2+1)-x^2=1.$$
Les deux facteurs sont strictement positifs et de produit $1$, donc
$$-x+\sqrt{x^2+1}=\frac{1}{x+\sqrt{x^2+1}}.$$
En appliquant $\ln$ et la propriété $\ln\left(\dfrac1a\right)=-\ln a$ pour $a>0$ :
$$f(-x)=\ln\left(-x+\sqrt{x^2+1}\right)=\ln\left(\frac{1}{x+\sqrt{x^2+1}}\right)=-\ln\left(x+\sqrt{x^2+1}\right)=-f(x).$$
La fonction $f$ est donc impaire : proposition 2 vraie, proposition 4 fausse (une fonction à la fois paire et impaire serait nulle, or $f(1)=\ln(1+\sqrt2)\neq 0$).

Enfin, pour tout réel $x$, $\sqrt{x^2+1}>0$ donc $f'(x)>0$. La fonction $f$ est strictement croissante sur $\mathbb{R}$ : proposition 3 vraie.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Parité", "Logarithme", "Monotonie", "Quantité conjuguée"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $f''(x)=\dfrac{-x}{\left(x^2+1\right)\sqrt{x^2+1}}$ pour tout réel $x$. Donner l'expression de $f''(x)$ en fonction de $x$, puis en déduire la convexité de $f$ et le point d'inflexion de $\mathcal{C}_f$.`,
          answer: {
            type: "expression",
            expected: "-x/((x^2+1)*sqrt(x^2+1))",
            variable: "x",
          },
          points: 1.5,
          solution: r`On sait que $f'(x)=\left(x^2+1\right)^{-1/2}$. En dérivant cette fonction composée, pour tout réel $x$ :
$$f''(x)=-\frac12\times\left(x^2+1\right)^{-3/2}\times 2x=-\frac{x}{\left(x^2+1\right)^{3/2}}=\frac{-x}{\left(x^2+1\right)\sqrt{x^2+1}}.$$
Le dénominateur $\left(x^2+1\right)\sqrt{x^2+1}$ est strictement positif : le signe de $f''(x)$ est donc celui de $-x$. Ainsi $f''(x)>0$ pour $x<0$ et $f''(x)<0$ pour $x>0$.

La fonction $f$ est donc convexe sur $]-\infty\,;\,0]$ et concave sur $[0\,;\,+\infty[$. En $x=0$, $f''$ s'annule en changeant de signe : la courbe $\mathcal{C}_f$ admet un point d'inflexion, qui est l'origine $O(0\,;\,0)$ puisque $f(0)=0$.

**Réponse :** $f''(x)=\dfrac{-x}{\left(x^2+1\right)\sqrt{x^2+1}}$ ; point d'inflexion $O(0\,;\,0)$.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Fonction composée"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Une famille de polynômes et ses points d'inflexion",
      statement: r`Pour tout réel $m$, on considère la fonction polynôme $f_m$ définie sur $\mathbb{R}$ par
$$f_m(x)=x^4-2x^3+mx^2.$$
On note $\mathcal{C}_m$ sa courbe représentative dans un repère orthonormé. L'objectif est de déterminer, selon la valeur du paramètre $m$, le nombre de points d'inflexion de $\mathcal{C}_m$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout réel $x$,
$$f_m''(x)=12x^2-12x+2m.$$
En étudiant le discriminant de ce trinôme, déterminer à quelle condition sur $m$ la courbe $\mathcal{C}_m$ admet deux points d'inflexion.`,
          options: [
            r`$m<\dfrac32$`,
            r`$m\leqslant\dfrac32$`,
            r`$m>\dfrac32$`,
            r`$m=\dfrac32$`,
            r`$m<0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`La fonction $f_m$ est polynôme, donc deux fois dérivable sur $\mathbb{R}$. Pour tout réel $x$,
$$f_m'(x)=4x^3-6x^2+2mx,\qquad f_m''(x)=12x^2-12x+2m.$$
Le discriminant du trinôme $12x^2-12x+2m$ est
$$\Delta=(-12)^2-4\times 12\times 2m=144-96m=48(3-2m).$$
Trois cas se présentent :
- si $\Delta>0$, c'est-à-dire $m<\dfrac32$ : le trinôme $f_m''$ admet deux racines réelles distinctes $\alpha<\beta$. Comme son coefficient dominant $12$ est positif, $f_m''>0$ sur $]-\infty\,;\,\alpha[$, $f_m''<0$ sur $]\alpha\,;\,\beta[$ et $f_m''>0$ sur $]\beta\,;\,+\infty[$. La dérivée seconde s'annule en changeant de signe en $\alpha$ et en $\beta$ : $\mathcal{C}_m$ admet exactement deux points d'inflexion ;
- si $\Delta=0$, c'est-à-dire $m=\dfrac32$ : $f_m''(x)=12\left(x-\dfrac12\right)^2\geqslant 0$, la dérivée seconde s'annule en $x=\dfrac12$ sans changer de signe : il n'y a pas de point d'inflexion ;
- si $\Delta<0$, c'est-à-dire $m>\dfrac32$ : $f_m''>0$ pour tout réel $x$, la fonction $f_m$ est convexe sur $\mathbb{R}$ et $\mathcal{C}_m$ n'a pas de point d'inflexion.

La courbe $\mathcal{C}_m$ admet donc deux points d'inflexion si et seulement si $m<\dfrac32$.
**Réponse :** $m<\dfrac32$ (proposition 1).`,
          skills: ["Dérivée seconde", "Discriminant", "Point d'inflexion", "Paramètre"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose dans cette question et la suivante que $m=0$, donc $f_0(x)=x^4-2x^3$. Déterminer les abscisses des deux points d'inflexion de $\mathcal{C}_0$, puis donner l'ordonnée du point d'inflexion d'abscisse non nulle.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $m=0$, on a $f_0''(x)=12x^2-12x=12x(x-1)$. Les racines de $f_0''$ sont $0$ et $1$. Le trinôme $12x(x-1)$, de coefficient dominant positif, est positif à l'extérieur des racines et négatif entre elles :
- sur $]-\infty\,;\,0[$ et sur $]1\,;\,+\infty[$, $f_0''(x)>0$ et $f_0$ est convexe ;
- sur $]0\,;\,1[$, $f_0''(x)<0$ et $f_0$ est concave.

La dérivée seconde s'annule en changeant de signe en $0$ et en $1$ : les deux points d'inflexion de $\mathcal{C}_0$ ont pour abscisses $0$ et $1$. Le point d'inflexion d'abscisse non nulle est celui d'abscisse $1$, et son ordonnée vaut
$$f_0(1)=1^4-2\times 1^3=1-2=-1.$$
**Réponse :** l'ordonnée vaut $-1$.`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Toujours pour $m=0$, déterminer une équation de la tangente $T$ à $\mathcal{C}_0$ au point d'inflexion d'abscisse $1$. Donner l'expression développée et réduite de l'ordonnée de $T$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-2*x+1", variable: "x" },
          points: 1.75,
          solution: r`On a $f_0(x)=x^4-2x^3$, donc
$$f_0'(x)=4x^3-6x^2\qquad\text{et}\qquad f_0'(1)=4-6=-2.$$
La tangente $T$ passe par le point d'inflexion de coordonnées $(1\,;\,-1)$ (question 2) et a pour coefficient directeur $-2$. Son équation est donc
$$y=f_0'(1)(x-1)+f_0(1)=-2(x-1)-1=-2x+2-1=-2x+1.$$
Comme $f_0$ change de convexité en $x=1$, la courbe $\mathcal{C}_0$ traverse sa tangente $T$ en ce point.
**Réponse :** $T:\ y=-2x+1$.`,
          skills: ["Tangente", "Dérivée en un point", "Point d'inflexion"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Volume maximal d'une boîte sans couvercle",
      statement: r`On dispose d'une feuille carrée de carton de côté $24$ cm. Aux quatre coins de cette feuille, on découpe quatre carrés identiques de côté $x$ cm, où $x\in\,]0\,;\,12[$, puis on plie la feuille restante pour fabriquer une boîte parallelepipedique sans couvercle de hauteur $x$.

On note $V(x)$ le volume de la boîte, exprimé en $\text{cm}^3$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que, pour tout $x\in\,]0\,;\,12[$,
$$V(x)=x(24-2x)^2.$$
Développer $V(x)$ et montrer que
$$V'(x)=12(x-4)(x-12).$$
Donner l'expression développée de $V'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "12*x^2-192*x+576", variable: "x" },
          points: 1.5,
          solution: r`Après découpage des quatre carrés de côté $x$, la base de la boîte est un carré de côté $24-2x$ (il faut retirer deux carrés de côté $x$ sur chaque dimension), et la hauteur vaut $x$. La condition $24-2x>0$ donne $x<12$, d'où le domaine $]0\,;\,12[$. Le volume de la boîte est donc
$$V(x)=x(24-2x)^2.$$
Développons :
$$V(x)=x\left(576-96x+4x^2\right)=4x^3-96x^2+576x.$$
La fonction $V$ est polynôme, donc dérivable sur $\mathbb{R}$, et pour tout réel $x$ :
$$V'(x)=12x^2-192x+576=12\left(x^2-16x+48\right).$$
Or $x^2-16x+48=(x-4)(x-12)$ (la somme des racines vaut $16$ et leur produit $48$). Ainsi,
$$V'(x)=12(x-4)(x-12).$$
**Réponse :** $V'(x)=12x^2-192x+576=12(x-4)(x-12)$.`,
          skills: ["Modélisation", "Développement", "Factorisation", "Dérivation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Étudier le signe de $V'(x)$ sur $]0\,;\,12[$, dresser le tableau de variations de $V$ et montrer que $V$ admet un maximum sur $]0\,;\,12[$. Quelle est la valeur exacte de ce volume maximal, en $\text{cm}^3$ ?`,
          answer: { type: "numeric", value: 1024, tolerance: 0 },
          points: 2,
          solution: r`Pour $x\in\,]0\,;\,12[$, le facteur $12$ est positif et $x-12<0$. Le signe de $V'(x)=12(x-4)(x-12)$ est donc l'opposé de celui de $x-4$ :
- si $0<x<4$, alors $x-4<0$ et $x-12<0$, donc $V'(x)>0$ ;
- si $4<x<12$, alors $x-4>0$ et $x-12<0$, donc $V'(x)<0$ ;
- $V'(4)=0$.

La fonction $V$ est donc strictement croissante sur $]0\,;\,4]$ et strictement décroissante sur $[4\,;\,12[$. De plus, $V(x)\to 0$ quand $x\to 0^+$ et quand $x\to 12^-$ (car $24-2x\to 0$). Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & 0 & & 4 & & 12 \\ \hline
V'(x) & & + & 0 & - & \\ \hline
V(x) & 0 & \nearrow & 1024 & \searrow & 0
\end{array}$$
La fonction $V$ admet donc un maximum sur $]0\,;\,12[$, atteint en $x=4$. Le volume maximal vaut
$$V(4)=4\times(24-8)^2=4\times 16^2=4\times 256=1024.$$
Ainsi, le volume maximal est $1024\ \text{cm}^3$, obtenu pour une boîte de base $16$ cm × $16$ cm et de hauteur $4$ cm.
**Réponse :** $V_{\max}=1024\ \text{cm}^3$.`,
          skills: ["Signe de la dérivée", "Variations", "Optimisation", "Volume"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que $V''(x)=24x-192$ pour tout réel $x$, étudier le signe de $V''$, puis préciser la convexité de $V$ sur $]0\,;\,12[$. La courbe représentative de $V$ admet-elle un point d'inflexion ? Si oui, donner son abscisse.`,
          options: [
            r`$x=4$`,
            r`$x=6$`,
            r`$x=8$`,
            r`$x=12$`,
            r`La courbe n'admet aucun point d'inflexion.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`En dérivant $V'(x)=12x^2-192x+576$ sur $\mathbb{R}$, on obtient
$$V''(x)=24x-192=24(x-8).$$
Pour $x\in\,]0\,;\,12[$ :
- si $0<x<8$, alors $V''(x)<0$ : $V$ est strictement concave sur $]0\,;\,8]$ ;
- si $8<x<12$, alors $V''(x)>0$ : $V$ est strictement convexe sur $[8\,;\,12[$ ;
- $V''(8)=0$.

En $x=8$, la dérivée seconde $V''$ s'annule en changeant de signe (de négatif à positif). La courbe de $V$ admet donc un point d'inflexion, d'abscisse $8$. Son ordonnée vaut $V(8)=8\times(24-16)^2=8\times 64=512$ : on vérifie que le point d'inflexion est bien entre le maximum $(4\,;\,1024)$ et la borne où $V$ s'annule.

**Réponse :** la courbe admet un point d'inflexion d'abscisse $x=8$ (proposition 3).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Convexité de cos x + x²/2 et inégalité de cosinus",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=\cos x+\frac{x^2}{2}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier la convexité de $f$ et d'en déduire une inégalité vérifiée par la fonction cosinus.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est deux fois dérivable sur $\mathbb{R}$, calculer $f'(x)$ et $f''(x)$, puis montrer que $f''(x)\geqslant 0$ pour tout réel $x$. Que peut-on en déduire pour la fonction $f$ ? Donner l'expression de $f''(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-cos(x)", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x\mapsto\cos x$ est deux fois dérivable sur $\mathbb{R}$, de dérivées $(\cos)'=-\sin$ et $(\cos)''=-\cos$, et la fonction $x\mapsto\dfrac{x^2}{2}$ est dérivable deux fois de dérivées $x$ puis $1$. Par somme, $f$ est deux fois dérivable sur $\mathbb{R}$ et, pour tout réel $x$ :
$$f'(x)=-\sin x+x=x-\sin x,$$
$$f''(x)=-\cos x+1=1-\cos x.$$
Pour tout réel $x$, on sait que $\cos x\leqslant 1$, donc
$$f''(x)=1-\cos x\geqslant 0.$$
La dérivée seconde de $f$ étant positive sur $\mathbb{R}$, la fonction $f$ est convexe sur $\mathbb{R}$.

**Réponse :** $f''(x)=1-\cos x$.`,
          skills: ["Dérivée seconde", "Trigonométrie", "Convexité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant la convexité de $f$ (ou le signe de $f'$), dresser le tableau de variations de $f$ sur $\mathbb{R}$ et montrer que $f$ admet un minimum global sur $\mathbb{R}$, atteint en $x=0$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`La fonction $f'$ est dérivable sur $\mathbb{R}$ et $f''(x)=1-\cos x\geqslant 0$ : la fonction $f'$ est donc croissante sur $\mathbb{R}$. De plus,
$$f'(0)=0-\sin 0=0.$$
Ainsi :
- si $x<0$, alors $f'(x)<f'(0)=0$ ;
- si $x>0$, alors $f'(x)>f'(0)=0$.

La fonction $f$ est donc strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$ :
$$\begin{array}{c|ccccc}
x & -\infty & & 0 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & 1 & \nearrow & +\infty
\end{array}$$
On vérifie les limites : $\cos x$ est borné et $\dfrac{x^2}{2}\to+\infty$ quand $x\to\pm\infty$, donc $f(x)\to+\infty$ aux deux bornes.

La fonction $f$ admet donc un minimum global sur $\mathbb{R}$, atteint en $x=0$, et
$$f(0)=\cos 0+\frac{0^2}{2}=1.$$
**Réponse :** le minimum vaut $1$.`,
          skills: ["Variations", "Minimum global", "Convexité", "Limites"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déduire de la question précédente que, pour tout réel $x$,
$$\cos x\geqslant 1-\frac{x^2}{2}.$$
Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Pour tout réel $x$, $\cos x\geqslant 1-\dfrac{x^2}{2}$.`,
            r`Pour tout $x\in[0\,;\,1]$, $\cos x\geqslant \dfrac12$.`,
            r`La courbe $\mathcal{C}_f$ admet en $O$ une tangente horizontale.`,
            r`La courbe $\mathcal{C}_f$ admet un point d'inflexion en $O$.`,
            r`Pour tout réel $x$, $\cos x\geqslant 1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`D'après la question 2, pour tout réel $x$, $f(x)\geqslant f(0)=1$, c'est-à-dire
$$\cos x+\frac{x^2}{2}\geqslant 1.$$
En retranchant $\dfrac{x^2}{2}$ des deux côtés, on obtient
$$\cos x\geqslant 1-\frac{x^2}{2}\qquad\text{pour tout réel }x.$$
La proposition 1 est vraie.

Soit $x\in[0\,;\,1]$. Alors $0\leqslant x^2\leqslant 1$, donc $\dfrac{x^2}{2}\leqslant\dfrac12$ et
$$1-\frac{x^2}{2}\geqslant 1-\frac12=\frac12.$$
Avec l'inégalité précédente, on obtient $\cos x\geqslant\dfrac12$ pour tout $x\in[0\,;\,1]$ : la proposition 2 est vraie.

La dérivée de $f$ en $0$ vaut $f'(0)=-\sin 0+0=0$ : la tangente à $\mathcal{C}_f$ en $O(0\,;\,1)$ a pour coefficient directeur $0$, elle est donc horizontale (d'équation $y=1$). La proposition 3 est vraie.

La proposition 4 est fausse : certes $f''(0)=1-\cos 0=0$, mais $f''(x)=1-\cos x\geqslant 0$ pour tout réel $x$ et $f''$ ne change pas de signe en $0$ (elle est positive de part et d'autre). Il n'y a donc pas de point d'inflexion en $O$ ; la fonction $f$ reste convexe sur $\mathbb{R}$.

La proposition 5 est fausse : par exemple $\cos\pi=-1<1$ (ou $\cos\dfrac{\pi}{2}=0<1$).

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Inégalité de convexité", "Cosinus", "Tangente", "Point d'inflexion"],
        },
      ],
    },
  ],
};

export default exam;
