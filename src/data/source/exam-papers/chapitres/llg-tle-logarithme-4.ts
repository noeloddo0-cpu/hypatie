import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle n°4.
 * Trois exercices : équations, inéquation et simplification (5,25 pts) ;
 * réinvestissement suites et limites avec u_n = ln(n²+1) − 2 ln n (6,5 pts) ;
 * étude complète de ln(x² − 2x + 2), convexité et points d'inflexion (8,25 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-tle-logarithme-4",
  levelId: "terminale",
  chapterId: "tle-logarithme",
  title:
    "Devoir type LLG / Henry-IV — Fonction logarithme et compléments sur l'exponentielle (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : équations et inéquation logarithmiques, réinvestissement des suites et des limites, étude complète d'une fonction logarithmique avec convexité et points d'inflexion. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logarithme népérien",
    "Suites et limites",
    "Convexité",
    "Points d'inflexion",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équations, inéquation et simplifications logarithmiques",
      statement: r`Dans cet exercice, $\ln$ désigne le logarithme népérien. On rappelle que $\ln$ est définie, dérivable et strictement croissante sur $]0\,;\,+\infty[$, que $\ln(\mathrm{e}^a)=a$ pour tout réel $a$ et que, pour tous réels $a>0$ et $b>0$, $\ln(ab)=\ln a+\ln b$ et $\ln\left(\frac ab\right)=\ln a-\ln b$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln\left(x^2-4\right)=\ln(3x).$$
Donner la valeur de l'unique solution.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`**Domaine de définition.** L'équation a un sens si et seulement si $x^2-4>0$ et $3x>0$. La condition $3x>0$ donne $x>0$. Pour $x>0$, on a $x+2>0$, donc
$$x^2-4=(x-2)(x+2)>0\iff x-2>0\iff x>2.$$
Le domaine de définition est donc $]2\,;\,+\infty[$.

**Résolution.** Sur cet intervalle, les deux membres sont définis et, la fonction $\ln$ étant strictement croissante (donc injective) sur $]0\,;\,+\infty[$, l'équation équivaut à l'égalité des arguments :
$$x^2-4=3x\iff x^2-3x-4=0.$$
Le discriminant vaut $\Delta=(-3)^2-4\times1\times(-4)=9+16=25$, donc les solutions sont
$$x=\frac{3-5}{2}=-1\qquad\text{et}\qquad x=\frac{3+5}{2}=4.$$
**Vérification.** La valeur $-1$ n'appartient pas au domaine $]2\,;\,+\infty[$ : elle est rejetée (elle rendrait $x^2-4$ et $3x$ négatifs). La valeur $4$ appartient bien à $]2\,;\,+\infty[$ : on vérifie $\ln(16-4)=\ln 12$ et $\ln(3\times4)=\ln 12$. L'équation admet donc une unique solution :
$$x=4.$$
**Réponse :** $4$.`,
          skills: ["Équation logarithmique", "Domaine de définition", "Second degré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$\ln(x-1)+\ln(x+2)\leqslant\ln(2x+2).$$
Quel est le plus grand entier solution de cette inéquation ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`**Domaine de définition.** L'inéquation a un sens si et seulement si
$$x-1>0,\qquad x+2>0,\qquad 2x+2>0.$$
Ces trois conditions équivalent à $x>1$ (car $x>1$ entraîne $x+2>3>0$ et $2x+2>4>0$). Le domaine est donc $]1\,;\,+\infty[$.

**Résolution.** Pour $x>1$, on peut regrouper les deux logarithmes du membre de gauche :
$$\ln(x-1)+\ln(x+2)=\ln\bigl((x-1)(x+2)\bigr).$$
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, l'inéquation équivaut à
$$(x-1)(x+2)\leqslant 2x+2.$$
Développons : $x^2+x-2\leqslant 2x+2$, soit
$$x^2-x-4\leqslant 0.$$
Les racines du trinôme $x^2-x-4$ sont
$$x_1=\frac{1-\sqrt{17}}{2}\approx -1{,}56\qquad\text{et}\qquad x_2=\frac{1+\sqrt{17}}{2}\approx 2{,}56.$$
Le trinôme est négatif ou nul entre ses racines : les solutions de l'inéquation du second degré sont $\left[x_1\,;\,x_2\right]$.

**Intersection avec le domaine.** Comme $x_1<1<x_2$, l'ensemble des solutions est
$$S=\left]1\,;\,\frac{1+\sqrt{17}}{2}\right].$$
Les entiers de $S$ sont $2$ (car $1<2<\dfrac{1+\sqrt{17}}{2}\approx 2{,}56$). Le plus grand entier solution est donc $2$.
*Vérification.* En $x=2$ : $\ln 1+\ln 4=\ln 4\leqslant\ln 6$. En $x=3$ : $\ln 2+\ln 5=\ln 10>\ln 8$.
**Réponse :** $2$.`,
          skills: ["Inéquation logarithmique", "Domaine de définition", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x>0$, simplifier l'expression
$$\ln\left(\mathrm{e}^2x^3\right)-3\ln x.$$
Quelle valeur obtient-on ?`,
          options: [
            r`$2$`,
            r`$2+3\ln x$`,
            r`$2\ln x$`,
            r`$\mathrm{e}^2$`,
            r`$6\ln x$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Soit $x>0$. Comme $\mathrm{e}^2>0$ et $x^3>0$, on peut développer le premier logarithme :
$$\ln\left(\mathrm{e}^2x^3\right)=\ln\left(\mathrm{e}^2\right)+\ln\left(x^3\right)=2+3\ln x,$$
car $\ln(\mathrm{e}^2)=2$ et $\ln(x^3)=3\ln x$ pour $x>0$. Ainsi
$$\ln\left(\mathrm{e}^2x^3\right)-3\ln x=(2+3\ln x)-3\ln x=2.$$
La valeur ne dépend pas de $x$ : l'expression est constante égale à $2$. Les autres propositions correspondent à une erreur de développement (ne pas soustraire $3\ln x$, oublier le $\ln(\mathrm{e}^2)$, confondre $\mathrm{e}^2$ et $\ln(\mathrm{e}^2)$).
**Réponse :** $2$ (proposition 1).`,
          skills: ["Propriétés de ln", "Simplification", "Logarithme de e"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\ln(2x+1)=2.$$
Donner la solution arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 3.19, tolerance: 0.005 },
          points: 1.25,
          solution: r`**Domaine de définition.** L'équation a un sens si et seulement si $2x+1>0$, c'est-à-dire $x>-\dfrac12$. Le domaine est donc $\left]-\dfrac12\,;\,+\infty\right[$.

**Résolution.** Sur ce domaine, l'équation $\ln(2x+1)=2$ équivaut à
$$2x+1=\mathrm{e}^2,$$
car $\ln a=b\iff a=\mathrm{e}^b$ pour $a>0$ et $b$ réel. On en déduit
$$2x=\mathrm{e}^2-1\qquad\text{puis}\qquad x=\frac{\mathrm{e}^2-1}{2}.$$
La valeur obtenue est bien supérieure à $-\dfrac12$ (elle vaut environ $3{,}19$), donc elle appartient au domaine.

**Valeur approchée.** Avec $\mathrm{e}^2\approx 7{,}389056$ :
$$x=\frac{7{,}389056-1}{2}=\frac{6{,}389056}{2}\approx 3{,}194528.$$
L'arrondi à $10^{-2}$ près est donc $3{,}19$ (la troisième décimale est $4$, donc on arrondit vers le bas).
**Réponse :** $x=\dfrac{\mathrm{e}^2-1}{2}\approx 3{,}19$.`,
          skills: ["Équation logarithmique", "Bijection réciproque", "Arrondi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Réinvestissement : une suite définie par des logarithmes",
      statement: r`Cet exercice réinvestit les suites et les limites du programme de Terminale. Pour tout entier $n\geqslant 1$, on pose
$$u_n=\ln\left(n^2+1\right)-2\ln n.$$
On rappelle que la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, que $\ln 1=0$ et que $\ln$ est continue sur $]0\,;\,+\infty[$. On rappelle également que, pour tout réel $t\geqslant 0$, $\ln(1+t)\leqslant t$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout entier $n\geqslant 1$,
$$u_n=\ln\left(1+\frac{1}{n^2}\right).$$
Donner l'expression de $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "ln(1+1/n^2)", variable: "n" },
          points: 1.5,
          solution: r`Soit $n\geqslant 1$. On a $n^2+1>0$ et $n^2>0$, donc
$$u_n=\ln\left(n^2+1\right)-\ln\left(n^2\right)$$
car $2\ln n=\ln(n^2)$ pour $n>0$. En utilisant $\ln a-\ln b=\ln\left(\dfrac ab\right)$ avec $a=n^2+1>0$ et $b=n^2>0$ :
$$u_n=\ln\left(\frac{n^2+1}{n^2}\right)=\ln\left(1+\frac{1}{n^2}\right).$$
On vérifie les premiers termes : $u_1=\ln 2-2\ln 1=\ln 2$, ce qui coïncide avec $\ln(1+1)$ ; $u_2=\ln 5-2\ln 2=\ln\dfrac54$, ce qui coïncide avec $\ln(1+\frac14)$.
**Réponse :** $u_n=\ln\left(1+\dfrac{1}{n^2}\right)$.`,
          skills: ["Suites", "Propriétés de ln", "Simplification"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la suite $(u_n)$ est strictement décroissante. Parmi les propositions suivantes, quelle est la bonne réponse ?`,
          options: [
            r`La suite $(u_n)$ est strictement croissante.`,
            r`La suite $(u_n)$ est strictement décroissante.`,
            r`La suite $(u_n)$ est constante.`,
            r`La suite $(u_n)$ n'est ni croissante ni décroissante.`,
            r`La suite $(u_n)$ est périodique.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Soit $n\geqslant 1$. Comparons $u_{n+1}$ et $u_n$ :
$$u_{n+1}-u_n=\ln\left(1+\frac{1}{(n+1)^2}\right)-\ln\left(1+\frac{1}{n^2}\right).$$
Or $(n+1)^2>n^2$ (car $n+1>n\geqslant 1$), donc $0<\dfrac{1}{(n+1)^2}<\dfrac{1}{n^2}$, puis
$$1+\frac{1}{(n+1)^2}<1+\frac{1}{n^2}.$$
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$ :
$$\ln\left(1+\frac{1}{(n+1)^2}\right)<\ln\left(1+\frac{1}{n^2}\right),$$
c'est-à-dire $u_{n+1}-u_n<0$, soit $u_{n+1}<u_n$. La suite $(u_n)$ est donc strictement décroissante. Elle n'est ni croissante, ni constante, ni périodique (une suite périodique convergente serait constante).
**Réponse :** la suite est strictement décroissante (proposition 2).`,
          skills: ["Suites", "Sens de variation", "Croissance de ln"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Démontrer que, pour tout entier $n\geqslant 1$,
$$0\leqslant u_n\leqslant\frac{1}{n^2}.$$
En déduire la limite de la suite $(u_n)$ quand $n$ tend vers $+\infty$. Donner la valeur de cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2,
          solution: r`Soit $n\geqslant 1$. D'une part, $\dfrac{1}{n^2}>0$, donc $1+\dfrac{1}{n^2}>1$. La fonction $\ln$ étant strictement croissante et $\ln 1=0$ :
$$u_n=\ln\left(1+\frac{1}{n^2}\right)>\ln 1=0.$$
D'autre part, en appliquant l'inégalité rappelée $\ln(1+t)\leqslant t$ avec $t=\dfrac{1}{n^2}\geqslant 0$ :
$$u_n=\ln\left(1+\frac{1}{n^2}\right)\leqslant\frac{1}{n^2}.$$
Ainsi, pour tout $n\geqslant 1$,
$$0\leqslant u_n\leqslant\frac{1}{n^2}.$$
Or $\displaystyle\lim_{n\to+\infty}\frac{1}{n^2}=0$ (car $\dfrac{1}{n^2}=\left(\dfrac1n\right)^2$ et $\dfrac1n\to0$). D'après le théorème des gendarmes, la suite $(u_n)$ est encadrée par deux suites qui tendent vers $0$, donc
$$\lim_{n\to+\infty}u_n=0.$$
**Réponse :** $\displaystyle\lim_{n\to+\infty}u_n=0$.`,
          skills: ["Suites", "Encadrement", "Théorème des gendarmes", "Limites"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les propositions suivantes concernant la suite $(u_n)$, quelles sont les vraies ?`,
          options: [
            r`La suite $(u_n)$ est strictement décroissante.`,
            r`Pour tout entier $n\geqslant 1$, $u_n>0$.`,
            r`La suite $(u_n)$ est bornée.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\geqslant\dfrac{1}{n^2}$.`,
            r`$\displaystyle\lim_{n\to+\infty}u_n=+\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`**Proposition 1.** La question 2 a montré que $u_{n+1}-u_n<0$ pour tout $n\geqslant 1$ : la suite $(u_n)$ est strictement décroissante. Vraie.

**Proposition 2.** La question 3 a montré que $u_n=\ln\left(1+\dfrac{1}{n^2}\right)>\ln 1=0$ pour tout $n\geqslant 1$. Vraie.

**Proposition 3.** D'après la question 3, $0\leqslant u_n\leqslant\dfrac{1}{n^2}\leqslant 1$ pour tout $n\geqslant 1$ : la suite $(u_n)$ est à la fois minorée par $0$ et majorée par $1$, donc bornée. Vraie.

**Proposition 4.** L'inégalité de la question 3 donne $u_n\leqslant\dfrac{1}{n^2}$, et cette inégalité est stricte pour tout $n\geqslant 1$ (car $\ln(1+t)<t$ pour $t>0$). En prenant $n=1$ : $u_1=\ln 2\approx 0{,}693$ alors que $\dfrac{1}{1^2}=1$, donc $u_1<1$. La proposition 4 est fausse.

**Proposition 5.** La question 3 a établi que $(u_n)$ converge vers $0$, et non vers $+\infty$. La proposition 5 est fausse (la suite est décroissante et minorée par $0$, elle ne peut pas tendre vers $+\infty$).

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Suites", "Bornes", "Comparaison", "Limites"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude complète de ln(x² − 2x + 2), convexité et points d'inflexion",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=\ln\left(x^2-2x+2\right).$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé. L'objectif est d'étudier les variations et la convexité de $f$, de préciser ses points d'inflexion et de déterminer son minimum sur $\mathbb{R}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $\mathbb{R}$ et montrer que, pour tout réel $x$,
$$f'(x)=\frac{2x-2}{x^2-2x+2}.$$
Donner l'expression de $f'(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "(2*x-2)/(x^2-2*x+2)", variable: "x" },
          points: 1.75,
          solution: r`Vérifions d'abord que l'argument du logarithme est strictement positif. En utilisant la forme canonique :
$$x^2-2x+2=(x-1)^2-1+2=(x-1)^2+1\geqslant 1>0\qquad\text{pour tout réel }x.$$
La fonction $u:x\mapsto x^2-2x+2$ est un polynôme, donc dérivable sur $\mathbb{R}$, et elle est à valeurs dans $]0\,;\,+\infty[$. Comme la fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$, la composée $f=\ln\circ u$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x-2}{x^2-2x+2}.$$
**Réponse :** $f'(x)=\dfrac{2x-2}{x^2-2x+2}$.`,
          skills: ["Dérivée de ln(u)", "Forme canonique", "Domaine de définition"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $f$ est deux fois dérivable sur $\mathbb{R}$ et que, pour tout réel $x$,
$$f''(x)=\frac{2x(2-x)}{\left(x^2-2x+2\right)^2}.$$
Donner l'expression de $f''(x)$ en fonction de $x$.`,
          answer: {
            type: "expression",
            expected: "2*x*(2-x)/(x^2-2*x+2)^2",
            variable: "x",
          },
          points: 1.75,
          solution: r`La fonction $f'(x)=\dfrac{2x-2}{x^2-2x+2}$ est le quotient de $x\mapsto 2x-2$ et de $x\mapsto x^2-2x+2$, fonctions dérivables sur $\mathbb{R}$, le dénominateur ne s'annulant jamais (il est toujours supérieur ou égal à $1$). Ainsi $f'$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$ :
$$f''(x)=\frac{2\left(x^2-2x+2\right)-(2x-2)(2x-2)}{\left(x^2-2x+2\right)^2}.$$
Développons le numérateur :
$$2\left(x^2-2x+2\right)-(2x-2)^2=2x^2-4x+4-\left(4x^2-8x+4\right)=-2x^2+4x=2x(2-x).$$
On obtient bien
$$f''(x)=\frac{2x(2-x)}{\left(x^2-2x+2\right)^2}.$$
**Réponse :** $f''(x)=\dfrac{2x(2-x)}{\left(x^2-2x+2\right)^2}$.`,
          skills: ["Dérivée seconde", "Dérivée d'un quotient", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En étudiant le signe de $f''(x)$, préciser la convexité de $f$ sur $\mathbb{R}$ et déterminer les abscisses des points d'inflexion de $\mathcal{C}_f$. Parmi les propositions suivantes, quelles sont les vraies ?`,
          options: [
            r`$f$ est convexe sur $[0\,;\,2]$.`,
            r`$f$ est concave sur $]-\infty\,;\,0]$ et sur $[2\,;\,+\infty[$.`,
            r`La courbe $\mathcal{C}_f$ admet exactement deux points d'inflexion.`,
            r`La courbe $\mathcal{C}_f$ admet une asymptote horizontale en $+\infty$.`,
            r`$f''$ change de signe en $x=1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`Pour tout réel $x$, le dénominateur $\left(x^2-2x+2\right)^2$ est strictement positif (car $x^2-2x+2\geqslant 1$). Le signe de $f''(x)$ est donc celui du produit $2x(2-x)$.

Le facteur $2x(2-x)$ s'annule en $x=0$ et en $x=2$ ; c'est un trinôme de coefficient dominant $-2<0$, donc il est positif entre ses racines et négatif à l'extérieur. On obtient :
- si $x<0$, alors $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,0]$ ;
- si $0<x<2$, alors $f''(x)>0$ : $f$ est convexe sur $[0\,;\,2]$ ;
- si $x>2$, alors $f''(x)<0$ : $f$ est concave sur $[2\,;\,+\infty[$.

La dérivée seconde s'annule en changeant de signe en $x=0$ et en $x=2$ : la courbe $\mathcal{C}_f$ admet donc exactement deux points d'inflexion, d'abscisses $0$ et $2$. Les propositions 1, 2 et 3 sont vraies.

**Proposition 4.** Quand $x\to+\infty$, $x^2-2x+2\to+\infty$, donc $f(x)=\ln(x^2-2x+2)\to+\infty$. Il n'y a pas d'asymptote horizontale en $+\infty$. Fausse.

**Proposition 5.** $f''(1)=\dfrac{2\times1\times(2-1)}{\left(1-2+2\right)^2}=2>0$ : $f''$ ne change pas de signe en $x=1$ (elle y est strictement positive, comme sur tout $]0\,;\,2[$). Fausse.

**Bilan :** les propositions vraies sont les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Dérivée seconde", "Convexité", "Point d'inflexion", "Signe d'un trinôme"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Étudier le signe de $f'(x)$, déterminer les limites de $f$ en $-\infty$ et en $+\infty$, dresser le tableau de variations de $f$ et montrer que $f$ admet un minimum sur $\mathbb{R}$. Donner la valeur exacte de ce minimum.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2.5,
          solution: r`Pour tout réel $x$, le dénominateur $x^2-2x+2$ est strictement positif : le signe de $f'(x)=\dfrac{2x-2}{x^2-2x+2}$ est celui de $2x-2=2(x-1)$. Ainsi :
- si $x<1$, alors $f'(x)<0$ et $f$ est strictement décroissante sur $]-\infty\,;\,1]$ ;
- si $x>1$, alors $f'(x)>0$ et $f$ est strictement croissante sur $[1\,;\,+\infty[$ ;
- $f'(1)=0$.

**Limites.** En $-\infty$ comme en $+\infty$, $x^2-2x+2=x^2\left(1-\dfrac2x+\dfrac{2}{x^2}\right)$ tend vers $+\infty$ (le facteur entre parenthèses tend vers $1$). Comme $\displaystyle\lim_{X\to+\infty}\ln X=+\infty$, on obtient par composition
$$\lim_{x\to-\infty}f(x)=+\infty\qquad\text{et}\qquad\lim_{x\to+\infty}f(x)=+\infty.$$

Le tableau de variations est :
$$\begin{array}{c|ccccc}
x & -\infty & & 1 & & +\infty \\ \hline
f'(x) & & - & 0 & + & \\ \hline
f(x) & +\infty & \searrow & 0 & \nearrow & +\infty
\end{array}$$
La fonction $f$ admet donc un minimum sur $\mathbb{R}$, atteint en $x=1$, et
$$f(1)=\ln\left(1^2-2\times1+2\right)=\ln 1=0.$$
On retrouve au passage que $f(x)\geqslant 0$ pour tout réel $x$, c'est-à-dire $x^2-2x+2\geqslant 1$ (ce qui équivaut à $(x-1)^2\geqslant 0$).
**Réponse :** le minimum de $f$ sur $\mathbb{R}$ vaut $0$, atteint en $x=1$.`,
          skills: ["Signe de la dérivée", "Variations", "Limites", "Minimum", "Logarithme"],
        },
      ],
    },
  ],
};

export default exam;
