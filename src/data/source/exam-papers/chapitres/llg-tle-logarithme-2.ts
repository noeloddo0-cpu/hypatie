import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle n°2.
 * Trois exercices : dérivées logarithmiques et équation (6 pts) ;
 * étude de x² ln x, convexité et minimum (7,25 pts) ;
 * logarithme décimal et niveaux sonores en décibels (6,75 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-tle-logarithme-2",
  levelId: "terminale",
  chapterId: "tle-logarithme",
  title:
    "Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : dérivées de composées logarithmiques et équation, étude de x² ln x avec convexité et minimum, logarithme décimal et niveaux sonores en décibels. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logarithme népérien",
    "Dérivée de ln(u)",
    "Convexité",
    "Logarithme décimal",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Dérivées logarithmiques, équation et simplification",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien. On rappelle que pour tout réel $x>0$, $\ln'(x)=\dfrac1x$, et que si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $\ln\circ u$ est dérivable sur $I$ et $(\ln\circ u)'=\dfrac{u'}{u}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\ln\left(x^2+3x+5\right)$. Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(2*x+3)/(x^2+3*x+5)", variable: "x" },
          points: 1.5,
          solution: r`Commençons par vérifier que l'argument du logarithme est strictement positif. En utilisant la forme canonique :
$$x^2+3x+5=\left(x+\frac32\right)^2-\frac94+5=\left(x+\frac32\right)^2+\frac{11}{4}.$$
Comme $\left(x+\dfrac32\right)^2\geqslant 0$, on a $x^2+3x+5\geqslant\dfrac{11}{4}>0$ pour tout réel $x$. La fonction $u:x\mapsto x^2+3x+5$ est polynôme, donc dérivable sur $\mathbb{R}$, et strictement positive : par composition, $f=\ln\circ u$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x+3}{x^2+3x+5}.$$
**Réponse :** $f'(x)=\dfrac{2x+3}{x^2+3x+5}$.`,
          skills: ["Dérivée de ln(u)", "Forme canonique", "Domaine de définition"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $g$ la fonction définie sur $]0\,;\,+\infty[$ par $g(x)=(x+1)\ln x$. Justifier que $g$ est dérivable sur $]0\,;\,+\infty[$ et donner l'expression de $g'(x)$ en fonction de $x$, sous forme développée et simplifiée.`,
          answer: { type: "expression", expected: "ln(x)+1+1/x", variable: "x" },
          points: 1.5,
          solution: r`Les fonctions $x\mapsto x+1$ et $x\mapsto\ln x$ sont dérivables sur $]0\,;\,+\infty[$. Par produit, $g$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$g'(x)=1\times\ln x+(x+1)\times\frac1x=\ln x+\frac{x+1}{x}.$$
Or $\dfrac{x+1}{x}=1+\dfrac1x$. Ainsi,
$$g'(x)=\ln x+1+\frac1x.$$
**Réponse :** $g'(x)=\ln x+1+\dfrac1x$.`,
          skills: ["Dérivée d'un produit", "Logarithme", "Simplification"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln x+\ln(x-3)=\ln 4.$$
Donner la valeur de l'unique solution.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`**Domaine de définition.** L'équation a un sens si et seulement si $x>0$ et $x-3>0$, c'est-à-dire $x>3$. Le domaine est donc $]3\,;\,+\infty[$.

**Résolution.** Pour $x>3$, les deux membres sont définis et, par la propriété $\ln a+\ln b=\ln(ab)$ avec $a=x>0$ et $b=x-3>0$ :
$$\ln x+\ln(x-3)=\ln 4\iff \ln\bigl(x(x-3)\bigr)=\ln 4.$$
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, on peut identifier les arguments :
$$x(x-3)=4\iff x^2-3x-4=0.$$
Le discriminant vaut $\Delta=(-3)^2-4\times 1\times(-4)=9+16=25>0$, donc les solutions sont
$$x=\frac{3-5}{2}=-1\qquad\text{et}\qquad x=\frac{3+5}{2}=4.$$
**Vérification.** La valeur $-1$ n'appartient pas au domaine $]3\,;\,+\infty[$ (elle rendrait $x$ et $x-3$ négatifs) : elle est rejetée. La valeur $4$ appartient bien à $]3\,;\,+\infty[$ : on vérifie $\ln 4+\ln(4-3)=\ln 4+\ln 1=\ln 4$. L'équation admet donc une unique solution :
$$x=4.$$
**Réponse :** $S=\{4\}$.`,
          skills: ["Équation logarithmique", "Domaine de définition", "Second degré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x>0$, simplifier
$$\ln\left(\frac{x}{\mathrm{e}}\right)+\ln(\mathrm{e}x).$$
Quelle est l'expression obtenue ?`,
          options: [
            r`$2\ln x$`,
            r`$\ln x$`,
            r`$2\ln x-2$`,
            r`$2\ln x+2$`,
            r`$\ln(x^2)-1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Soit $x>0$. Comme $\dfrac{x}{\mathrm{e}}>0$ et $\mathrm{e}x>0$, on peut utiliser $\ln\left(\dfrac ab\right)=\ln a-\ln b$ et $\ln(ab)=\ln a+\ln b$ :
$$\ln\left(\frac{x}{\mathrm{e}}\right)=\ln x-\ln\mathrm{e}=\ln x-1,$$
$$\ln(\mathrm{e}x)=\ln\mathrm{e}+\ln x=1+\ln x.$$
En additionnant :
$$\ln\left(\frac{x}{\mathrm{e}}\right)+\ln(\mathrm{e}x)=(\ln x-1)+(1+\ln x)=2\ln x.$$
On pouvait aussi remarquer que le produit des deux arguments vaut $\dfrac{x}{\mathrm{e}}\times\mathrm{e}x=x^2$, donc la somme vaut $\ln(x^2)=2\ln x$.

Les autres propositions sont fausses : $\ln x$ oublie un facteur $2$ ; $2\ln x-2$ et $2\ln x+2$ proviennent d'une erreur de signe en développant $\ln x-1$ ou $1+\ln x$ ; $\ln(x^2)-1=2\ln x-1$ est décalée de $-1$.
**Réponse :** $2\ln x$ (proposition 1).`,
          skills: ["Propriétés de ln", "Simplification", "Logarithme de e"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude de la fonction x² ln x, convexité et minimum",
      statement: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=x^2\ln x.$$
On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé. On rappelle que $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$ et que $\displaystyle\lim_{x\to 0^+}x\ln x=0$. L'objectif est d'étudier les variations et la convexité de $f$ et de préciser son point d'inflexion.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $]0\,;\,+\infty[$ et montrer que, pour tout $x>0$,
$$f'(x)=x\bigl(2\ln x+1\bigr).$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x*(2*ln(x)+1)", variable: "x" },
          points: 1.5,
          solution: r`Les fonctions $x\mapsto x^2$ et $x\mapsto\ln x$ sont dérivables sur $]0\,;\,+\infty[$. Par produit, $f$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$f'(x)=2x\ln x+x^2\times\frac1x=2x\ln x+x.$$
En factorisant par $x$ (qui est non nul) :
$$f'(x)=x\bigl(2\ln x+1\bigr).$$
**Réponse :** $f'(x)=x(2\ln x+1)$.`,
          skills: ["Dérivée d'un produit", "Logarithme", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est deux fois dérivable sur $]0\,;\,+\infty[$ et que, pour tout $x>0$,
$$f''(x)=2\ln x+3.$$
Donner l'expression de $f''(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*ln(x)+3", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f'(x)=2x\ln x+x$ est dérivable sur $]0\,;\,+\infty[$ comme somme de fonctions dérivables. Pour tout $x>0$ :
- d'une part, $(2x\ln x)'=2\ln x+2x\times\dfrac1x=2\ln x+2$ ;
- d'autre part, la dérivée de $x$ vaut $1$.

Ainsi,
$$f''(x)=(2\ln x+2)+1=2\ln x+3.$$
**Réponse :** $f''(x)=2\ln x+3$.`,
          skills: ["Dérivée seconde", "Dérivée d'un produit", "Logarithme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre l'équation $f''(x)=0$, étudier le signe de $f''(x)$ sur $]0\,;\,+\infty[$ et en déduire la convexité de $f$. Quelle est l'abscisse du point d'inflexion de $\mathcal{C}$ ?`,
          options: [
            r`$\mathrm{e}^{-3/2}$`,
            r`$\mathrm{e}^{-1/2}$`,
            r`$\mathrm{e}^{-1}$`,
            r`$\mathrm{e}^{-3}$`,
            r`$\mathrm{e}^{3/2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`On a $f''(x)=2\ln x+3$. Alors
$$f''(x)=0\iff 2\ln x+3=0\iff \ln x=-\frac32\iff x=\mathrm{e}^{-3/2},$$
car la fonction exponentielle est la bijection réciproque de $\ln$.

La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$ :
- si $0<x<\mathrm{e}^{-3/2}$, alors $\ln x<-\dfrac32$, donc $f''(x)<0$ : $f$ est strictement concave sur $\left]0\,;\,\mathrm{e}^{-3/2}\right]$ ;
- si $x>\mathrm{e}^{-3/2}$, alors $\ln x>-\dfrac32$, donc $f''(x)>0$ : $f$ est strictement convexe sur $\left[\mathrm{e}^{-3/2}\,;\,+\infty\right[$.

La dérivée seconde s'annule en changeant de signe en $x=\mathrm{e}^{-3/2}$ : la courbe $\mathcal{C}$ admet un point d'inflexion d'abscisse $\mathrm{e}^{-3/2}$ (son ordonnée vaut $f(\mathrm{e}^{-3/2})=\mathrm{e}^{-3}\times\left(-\dfrac32\right)=-\dfrac{3}{2\mathrm{e}^3}$).
Les autres valeurs proposées ne conviennent pas : $\mathrm{e}^{-1/2}$ est l'abscisse du minimum (voir question 4), $\mathrm{e}^{-3}$ et $\mathrm{e}^{3/2}$ ne vérifient pas $f''(x)=0$.
**Réponse :** $\mathrm{e}^{-3/2}$ (proposition 1).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Équation avec ln"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$, calculer les limites de $f$ en $0$ et en $+\infty$, dresser le tableau de variations de $f$ et montrer que $f$ admet un minimum sur $]0\,;\,+\infty[$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: -1 / (2 * Math.E) },
          points: 2.5,
          solution: r`Pour $x>0$, le facteur $x$ est strictement positif : le signe de $f'(x)=x(2\ln x+1)$ est celui de $2\ln x+1$. Or
$$2\ln x+1>0\iff \ln x>-\frac12\iff x>\mathrm{e}^{-1/2},$$
et de même $f'(x)<0\iff 0<x<\mathrm{e}^{-1/2}$. Ainsi $f$ est strictement décroissante sur $\left]0\,;\,\mathrm{e}^{-1/2}\right]$ et strictement croissante sur $\left[\mathrm{e}^{-1/2}\,;\,+\infty\right[$.

**Limites.** En $0^+$ : écrivons $f(x)=x\times(x\ln x)$. On sait que $\displaystyle\lim_{x\to 0^+}x\ln x=0$ et $\displaystyle\lim_{x\to 0^+}x=0$, donc par produit $\displaystyle\lim_{x\to 0^+}f(x)=0$. En $+\infty$ : $x^2\to+\infty$ et, par croissances comparées, $\ln x\to+\infty$, donc par produit $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ (on peut aussi écrire $f(x)=x^2\ln x$ avec $x^2>0$ et $\ln x\to+\infty$).

Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & 0 & & \mathrm{e}^{-1/2} & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & 0 & \searrow & -\frac{1}{2\mathrm{e}} & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $]0\,;\,+\infty[$, atteint en $x=\mathrm{e}^{-1/2}$. Sa valeur est
$$f\left(\mathrm{e}^{-1/2}\right)=\left(\mathrm{e}^{-1/2}\right)^2\ln\left(\mathrm{e}^{-1/2}\right)=\mathrm{e}^{-1}\times\left(-\frac12\right)=-\frac{1}{2\mathrm{e}}.$$
**Réponse :** le minimum vaut $-\dfrac{1}{2\mathrm{e}}\approx -0{,}184$.`,
          skills: ["Signe de la dérivée", "Variations", "Limites", "Minimum", "Valeur exacte"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Logarithme décimal et niveaux sonores en décibels",
      statement: r`Le niveau sonore $N$, exprimé en décibels (dB), d'un son d'intensité $I$ (en $\text{W}\cdot\text{m}^{-2}$) est défini par
$$N=10\log\left(\frac{I}{I_0}\right),$$
où $\log$ désigne le logarithme décimal (c'est-à-dire $\log x=\dfrac{\ln x}{\ln 10}$, de sorte que $\log 10=1$) et où $I_0=10^{-12}\ \text{W}\cdot\text{m}^{-2}$ est l'intensité de référence. On donne $\log 2\approx 0{,}301$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Deux haut-parleurs identiques émettent chacun un son d'intensité $I$ et de niveau $N$. Lorsqu'ils fonctionnent simultanément, l'intensité totale vaut $2I$ et le niveau sonore total est noté $N'$. Montrer que
$$N'=N+10\log 2.$$
Donner la valeur de $N'-N$, arrondie à $10^{-1}$ près.`,
          answer: { type: "numeric", value: 3, tolerance: 0.05 },
          points: 2,
          solution: r`Par définition,
$$N'=10\log\left(\frac{2I}{I_0}\right)=10\log\left(2\times\frac{I}{I_0}\right).$$
Or, pour tous réels $a>0$ et $b>0$, $\log(ab)=\log a+\log b$. En prenant $a=2$ et $b=\dfrac{I}{I_0}>0$ :
$$N'=10\left(\log 2+\log\frac{I}{I_0}\right)=10\log 2+10\log\frac{I}{I_0}=10\log 2+N.$$
Ainsi $N'-N=10\log 2$. Avec $\log 2\approx 0{,}301$ :
$$N'-N\approx 10\times 0{,}301=3{,}01\approx 3{,}0\ \text{dB}.$$
Doubler l'intensité ajoute donc environ $3$ dB, quelle que soit l'intensité de départ.
**Réponse :** $N'-N=10\log 2\approx 3{,}0$ dB.`,
          skills: ["Logarithme décimal", "Propriétés de log", "Modélisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien de haut-parleurs identiques, émettant chacun un son d'intensité $I$, faut-il au minimum pour que le niveau sonore total dépasse le niveau $N$ d'un seul haut-parleur d'au moins $10$ dB ? Donner ce nombre minimal.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2,
          solution: r`Avec $n$ haut-parleurs identiques, l'intensité totale vaut $nI$ et le niveau sonore total est
$$N_n=10\log\left(\frac{nI}{I_0}\right)=10\log n+10\log\frac{I}{I_0}=N+10\log n.$$
On veut $N_n-N\geqslant 10$, c'est-à-dire
$$10\log n\geqslant 10\iff \log n\geqslant 1.$$
La fonction $\log$ étant strictement croissante sur $]0\,;\,+\infty[$, et comme $\log 10=1$, cette inéquation équivaut à $n\geqslant 10$. Le plus petit entier $n$ convenant est donc $n=10$.

*Vérification.* Avec $n=9$ : comme $9<10$ et que $\log$ est strictement croissante, $\log 9<\log 10=1$, donc l'écart $10\log 9$ est strictement inférieur à $10$ dB. Avec $n=10$, l'écart vaut exactement $10\log 10=10$ dB, ce qui dépasse bien $N$ d'au moins $10$ dB (il l'égale même).
**Réponse :** $10$ haut-parleurs.`,
          skills: ["Inéquation avec log", "Logarithme décimal", "Croissance de log"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`Doubler l'intensité d'un son augmente son niveau d'environ $3$ dB.`,
            r`Multiplier l'intensité d'un son par $10$ augmente son niveau de $10$ dB.`,
            r`Un son de niveau $80$ dB est $10$ fois plus intense qu'un son de niveau $70$ dB.`,
            r`Un son de niveau $0$ dB correspond à une intensité nulle.`,
            r`Augmenter l'intensité d'un son de $50\,\%$ augmente son niveau de $5$ dB.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.75,
          solution: r`**Proposition 1.** C'est le résultat de la question 1 : $N'=N+10\log 2\approx N+3{,}0$ dB. Vraie.

**Proposition 2.** Si l'intensité est multipliée par $10$, le nouveau niveau est
$$10\log\left(\frac{10I}{I_0}\right)=10\left(\log 10+\log\frac{I}{I_0}\right)=10+N.$$
Le niveau augmente de $10$ dB. Vraie.

**Proposition 3.** Notons $I_{80}$ et $I_{70}$ les intensités correspondant à $80$ dB et $70$ dB. Alors
$$80=10\log\frac{I_{80}}{I_0},\qquad 70=10\log\frac{I_{70}}{I_0},$$
donc
$$80-70=10\log\frac{I_{80}}{I_0}-10\log\frac{I_{70}}{I_0}=10\log\frac{I_{80}}{I_{70}},$$
d'où $\log\dfrac{I_{80}}{I_{70}}=1$, c'est-à-dire $\dfrac{I_{80}}{I_{70}}=10^1=10$. Le son de $80$ dB est bien $10$ fois plus intense que celui de $70$ dB. Vraie.

**Proposition 4.** Un niveau de $0$ dB signifie $10\log\dfrac{I}{I_0}=0$, donc $\log\dfrac{I}{I_0}=0$ et $\dfrac{I}{I_0}=10^0=1$, soit $I=I_0=10^{-12}\ \text{W}\cdot\text{m}^{-2}>0$. L'intensité n'est pas nulle : $0$ dB correspond au seuil d'audibilité de référence. Fausse.

**Proposition 5.** Augmenter l'intensité de $50\,\%$ revient à la multiplier par $1{,}5$. L'augmentation du niveau vaut
$$10\log 1{,}5\approx 10\times 0{,}176=1{,}76\ \text{dB},$$
et non $5$ dB. (Pour ajouter $5$ dB, il faudrait multiplier l'intensité par $10^{0{,}5}\approx 3{,}16$.) Fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Logarithme décimal", "Propriétés de log", "Modélisation", "Ordres de grandeur"],
        },
      ],
    },
  ],
};

export default exam;
