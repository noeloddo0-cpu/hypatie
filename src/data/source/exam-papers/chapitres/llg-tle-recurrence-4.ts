import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Raisonnement par récurrence n°4.
 * Trois exercices et douze questions. Réinvestissement du second degré, de
 * la dérivation et du logarithme : u_{n+1}=(u_n²+2)/3 et majoration de
 * l'erreur (6,5 pts) ; f(x)=x/(1+x), monotonie et terme général (7 pts) ;
 * suite affine-géométrique, forme explicite et seuil (6,5 pts).
 */
const exam: Exam = {
  id: "llg-tle-recurrence-4",
  levelId: "terminale",
  chapterId: "tle-recurrence",
  title: "Devoir type LLG / Henry-IV — Raisonnement par récurrence (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV), avec réinvestissement du second degré, de la dérivation et du logarithme : suite u(n+1)=(u(n)²+2)/3 et majoration de l'erreur, étude de f(x)=x/(1+x) et terme général, suite affine-géométrique et seuil. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Récurrence",
    "Réinvestissement",
    "Second degré",
    "Dérivation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement du second degré : u_{n+1}=(u_n²+2)/3",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=0 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac{u_n^2+2}{3}.$$
On pose $f(x)=\dfrac{x^2+2}{3}$, de sorte que $u_{n+1}=f(u_n)$. L'objectif est d'utiliser le second degré et l'étude des variations de $f$ pour encadrer $u_n$, préciser sa monotonie, déterminer sa limite et majorer l'erreur $1-u_n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles. Donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 22 / 27 },
          points: 1.5,
          solution: r`Appliquons la relation de récurrence :
$$u_1=\frac{u_0^2+2}{3}=\frac{0+2}{3}=\frac23.$$
Puis
$$u_2=\frac{u_1^2+2}{3}=\frac{\left(\frac23\right)^2+2}{3}=\frac{\frac49+\frac{18}{9}}{3}=\frac{\frac{22}{9}}{3}=\frac{22}{27}.$$
Les fractions $\dfrac23$ et $\dfrac{22}{27}$ sont irréductibles (car $27=3^3$ et $22$ n'est pas divisible par $3$). On a donc
$$u_1=\frac23\approx 0{,}667, \qquad u_2=\frac{22}{27}\approx 0{,}815.$$
On observe $0\leqslant u_1\leqslant u_2\leqslant 1$. La valeur exacte demandée est
$$u_2=\frac{22}{27}.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$, $0\leqslant u_n\leqslant 1$, puis étudier le signe de $u_{n+1}-u_n$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f\left(\frac23\right)=\frac{22}{27}$.`,
            r`Pour tout entier naturel $n$, $0\leqslant u_n\leqslant 1$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`La suite $(u_n)$ est majorée par $1$.`,
            r`La suite $(u_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2.25,
          solution: r`**Encadrement.** Montrons par récurrence que $0\leqslant u_n\leqslant 1$ pour tout $n$. Pour $n=0$, $u_0=0$ vérifie bien $0\leqslant 0\leqslant 1$. Supposons que $0\leqslant u_n\leqslant 1$ pour un entier $n$ fixé. La fonction $x\mapsto x^2$ est croissante sur $[0\,;\,+\infty[$, donc
$$0\leqslant u_n^2\leqslant 1, \qquad \text{d'où} \qquad 2\leqslant u_n^2+2\leqslant 3.$$
En divisant par $3>0$ : $0\leqslant\dfrac23\leqslant u_{n+1}\leqslant 1$. Ainsi $0\leqslant u_{n+1}\leqslant 1$ : la propriété est héréditaire et donc vraie pour tout entier naturel $n$.
(On peut aussi remarquer que $f'(x)=\dfrac{2x}{3}\geqslant 0$ sur $[0\,;\,1]$, donc $f$ est croissante sur $[0\,;\,1]$ et $f([0\,;\,1])=[f(0)\,;\,f(1)]=[\frac23\,;\,1]\subset[0\,;\,1]$ : l'intervalle $[0\,;\,1]$ est stable.)

**Monotonie.** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac{u_n^2+2}{3}-u_n=\frac{u_n^2-3u_n+2}{3}.$$
Le trinôme $x^2-3x+2$ a pour racines $1$ et $2$ (somme $3$, produit $2$), donc
$$u_n^2-3u_n+2=(u_n-1)(u_n-2), \qquad \text{et} \qquad u_{n+1}-u_n=\frac{(u_n-1)(u_n-2)}{3}.$$
Or $0\leqslant u_n\leqslant 1$, donc $u_n-1\leqslant 0$ et $u_n-2\leqslant -1<0$. Le produit de deux nombres négatifs ou nuls est positif ou nul, donc
$$u_{n+1}-u_n\geqslant 0.$$
La suite $(u_n)$ est croissante (strictement tant que $u_n<1$, ce qui est le cas pour $n\geqslant 1$).

**Analyse des propositions.**
- $f\left(\dfrac23\right)=\dfrac{(2/3)^2+2}{3}=\dfrac{22}{27}$ : vraie, c'est $u_2$.
- $0\leqslant u_n\leqslant 1$ : vraie, c'est l'encadrement démontré.
- la suite est croissante : vraie, car $u_{n+1}-u_n\geqslant 0$.
- la suite est majorée par $1$ : vraie, car $u_n\leqslant 1$ pour tout $n$.
- la suite est décroissante : fausse, car $u_1=\dfrac23>0=u_0$.

Les propositions vraies sont donc les quatre premières (indices $0$, $1$, $2$ et $3$).`,
          skills: ["Récurrence", "Second degré", "Monotonie", "Majoration", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. On donnera la valeur exacte de $\ell$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, la suite $(u_n)$ est croissante et majorée par $1$. D'après le théorème de convergence monotone, elle converge donc vers un réel $\ell$. Comme $0\leqslant u_n\leqslant 1$ pour tout $n$, le passage à la limite dans les inégalités donne $0\leqslant\ell\leqslant 1$.

La fonction $f(x)=\dfrac{x^2+2}{3}$ est un polynôme, donc continue sur $\mathbb{R}$. En passant à la limite dans l'égalité $u_{n+1}=f(u_n)$ :
- le membre de gauche $u_{n+1}$ tend vers $\ell$ ;
- le membre de droite $f(u_n)$ tend vers $f(\ell)$ par continuité.

Par unicité de la limite, $\ell=f(\ell)$, c'est-à-dire
$$\ell=\frac{\ell^2+2}{3}\iff 3\ell=\ell^2+2\iff \ell^2-3\ell+2=0.$$
Ce trinôme se factorise en $(\ell-1)(\ell-2)=0$, donc $\ell=1$ ou $\ell=2$. Or $0\leqslant\ell\leqslant 1$, donc la seule valeur possible est
$$\ell=1.$$
On vérifie que $f(1)=\dfrac{1+2}{3}=1$. La suite converge donc vers
$$1.$$`,
          skills: ["Convergence monotone", "Point fixe", "Second degré", "Limite de suite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que pour tout entier naturel $n$,
$$0\leqslant 1-u_n\leqslant\left(\frac23\right)^n.$$
Donner l'expression de cette majoration en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "(2/3)^n", variable: "n" },
          points: 1.25,
          solution: r`Comme $0\leqslant u_n\leqslant 1$, on a $1-u_n\geqslant 0$. Calculons $1-u_{n+1}$ :
$$1-u_{n+1}=1-\frac{u_n^2+2}{3}=\frac{3-u_n^2-2}{3}=\frac{1-u_n^2}{3}=\frac{(1-u_n)(1+u_n)}{3}.$$
Or $u_n\leqslant 1$ entraîne $1+u_n\leqslant 2$, et $1-u_n\geqslant 0$, donc
$$0\leqslant 1-u_{n+1}=\frac{(1-u_n)(1+u_n)}{3}\leqslant\frac{2(1-u_n)}{3}=\frac23(1-u_n).$$
Montrons alors par récurrence que $0\leqslant 1-u_n\leqslant\left(\dfrac23\right)^n$ pour tout $n$. Pour $n=0$, $1-u_0=1=\left(\dfrac23\right)^0$, l'encadrement est vrai. Si $0\leqslant 1-u_n\leqslant\left(\dfrac23\right)^n$, alors d'après l'inégalité précédente,
$$0\leqslant 1-u_{n+1}\leqslant\frac23(1-u_n)\leqslant\frac23\left(\frac23\right)^n=\left(\frac23\right)^{n+1}.$$
L'encadrement est donc vrai pour tout entier naturel $n$ :
$$0\leqslant 1-u_n\leqslant\left(\frac23\right)^n.$$
(On retrouve d'ailleurs $\lim u_n=1$ par le théorème des gendarmes, puisque $\left(\frac23\right)^n\to 0$.) L'expression demandée est
$$\left(\frac23\right)^n.$$`,
          skills: ["Récurrence", "Inégalité", "Majoration de l'erreur", "Suite géométrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Réinvestissement de la dérivation : f(x)=x/(1+x)",
      statement: r`On considère la fonction $f$ définie sur $[0\,;\,+\infty[$ par
$$f(x)=\frac{x}{1+x}$$
et la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=f(u_n).$$
L'objectif est d'étudier les variations de $f$, d'en déduire la monotonie et les bornes de $(u_n)$, de déterminer sa limite, puis d'établir une formule explicite pour $u_n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $f$ est dérivable sur $[0\,;\,+\infty[$ et donner l'expression de $f'(x)$. Donner cette expression en fonction de $x$ (on écrira la variable $x$ dans la réponse).`,
          answer: { type: "expression", expected: "1/(1+x)^2", variable: "x" },
          points: 1.5,
          solution: r`La fonction $f$ est le quotient de deux fonctions polynômes : $x\mapsto x$ au numérateur et $x\mapsto 1+x$ au dénominateur. Le dénominateur ne s'annule pas sur $[0\,;\,+\infty[$ (il y est même supérieur ou égal à $1$), donc $f$ est dérivable sur $[0\,;\,+\infty[$.

Pour tout $x\geqslant 0$, en appliquant la formule $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$ avec $u(x)=x$ ($u'=1$) et $v(x)=1+x$ ($v'=1$) :
$$f'(x)=\frac{1\times(1+x)-x\times 1}{(1+x)^2}=\frac{1+x-x}{(1+x)^2}=\frac{1}{(1+x)^2}.$$
Pour tout $x\geqslant 0$, $(1+x)^2>0$, donc $f'(x)>0$ : la fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$. L'expression demandée est
$$f'(x)=\frac{1}{(1+x)^2}.$$`,
          skills: ["Dérivation", "Quotient", "Fonctions rationnelles"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$, $0<u_n\leqslant 1$, et montrer que $u_{n+1}-u_n=-\dfrac{u_n^2}{1+u_n}$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$f(1)=\frac12$.`,
            r`Pour tout entier naturel $n$, $0<u_n\leqslant 1$.`,
            r`La suite $(u_n)$ est décroissante.`,
            r`La suite $(u_n)$ est croissante.`,
            r`Pour tout entier naturel $n$, $u_n\geqslant 1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`**Bornes.** Montrons par récurrence que $0<u_n\leqslant 1$ pour tout entier naturel $n$. Pour $n=0$, $u_0=1$ vérifie $0<1\leqslant 1$. Supposons que $0<u_n\leqslant 1$. Alors $1+u_n>0$, donc $u_{n+1}=\dfrac{u_n}{1+u_n}>0$, et comme $0<u_n\leqslant 1$ et $1+u_n\geqslant 1$, on a
$$u_{n+1}=\frac{u_n}{1+u_n}\leqslant\frac{1}{1}=1.$$
Ainsi $0<u_{n+1}\leqslant 1$ : la propriété est héréditaire et vraie pour tout $n$.

**Monotonie.** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac{u_n}{1+u_n}-u_n=\frac{u_n-u_n(1+u_n)}{1+u_n}=\frac{u_n-u_n-u_n^2}{1+u_n}=-\frac{u_n^2}{1+u_n}.$$
Or $u_n>0$ (donc $u_n^2>0$) et $1+u_n>0$, donc $u_{n+1}-u_n<0$ pour tout $n$. La suite $(u_n)$ est strictement décroissante.
(On pouvait aussi remarquer que $f(x)-x=-\dfrac{x^2}{1+x}\leqslant 0$ pour $x\geqslant 0$.)

**Analyse des propositions.**
- $f(1)=\dfrac{1}{1+1}=\dfrac12$ : vraie.
- $0<u_n\leqslant 1$ pour tout $n$ : vraie, c'est l'encadrement démontré.
- la suite est décroissante : vraie, car $u_{n+1}-u_n<0$.
- la suite est croissante : fausse.
- $u_n\geqslant 1$ pour tout $n$ : fausse, car $u_1=\dfrac12<1$.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices $0$, $1$ et $2$).`,
          skills: ["Récurrence", "Dérivation", "Monotonie", "Encadrement", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. On donnera la valeur exacte de $\ell$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, la suite $(u_n)$ est décroissante et minorée par $0$. D'après le théorème de convergence monotone, elle converge donc vers un réel $\ell$. Comme $0<u_n\leqslant 1$ pour tout $n$, on a $0\leqslant\ell\leqslant 1$.

La fonction $f(x)=\dfrac{x}{1+x}$ est rationnelle et son dénominateur $1+x$ ne s'annule pas sur $[0\,;\,+\infty[$ : elle est donc continue sur $[0\,;\,+\infty[$, en particulier en $\ell\geqslant 0$. En passant à la limite dans $u_{n+1}=f(u_n)$ :
$$\ell=f(\ell)=\frac{\ell}{1+\ell}.$$
Comme $\ell\geqslant 0$, on a $1+\ell\neq 0$ et on peut multiplier par $1+\ell$ :
$$\ell(1+\ell)=\ell\iff \ell+\ell^2=\ell\iff \ell^2=0\iff \ell=0.$$
La suite converge donc vers
$$\ell=0.$$
On vérifie la cohérence avec l'expression $u_n=\dfrac{1}{n+1}$ établie à la question suivante.`,
          skills: ["Convergence monotone", "Point fixe", "Continuité", "Limite de suite"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Démontrer par récurrence que, pour tout entier naturel $n$,
$$u_n=\frac{1}{n+1}.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "1/(n+1)", variable: "n" },
          points: 1.75,
          solution: r`Notons $P(n)$ la propriété : « $u_n=\dfrac{1}{n+1}$ ».

**Initialisation.** Pour $n=0$, $u_0=1$ et $\dfrac{1}{0+1}=1$. Donc $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie, c'est-à-dire $u_n=\dfrac{1}{n+1}$. Alors, par la relation de récurrence,
$$u_{n+1}=\frac{u_n}{1+u_n}=\frac{\frac{1}{n+1}}{1+\frac{1}{n+1}}=\frac{\frac{1}{n+1}}{\frac{n+1+1}{n+1}}=\frac{1}{n+2}.$$
On a bien $u_{n+1}=\dfrac{1}{(n+1)+1}$ : la propriété $P(n+1)$ est vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier naturel $n$,
$$u_n=\frac{1}{n+1}.$$
Contrôle : $u_1=\dfrac12$, $u_2=\dfrac13$, ce qui correspond aux calculs directs $u_1=\dfrac{1}{1+1}=\dfrac12$ et $u_2=\dfrac{1/2}{3/2}=\dfrac13$. On retrouve aussi $\lim u_n=0$. L'expression demandée est
$$u_n=\frac{1}{n+1}.$$`,
          skills: ["Principe de récurrence", "Hérédité", "Calcul algébrique", "Expression du terme général"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Suite affine-géométrique, forme explicite et seuil",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac12\,u_n+3.$$
L'objectif est de calculer les premiers termes, d'obtenir une formule explicite à l'aide d'une suite géométrique, d'étudier la convergence de $(u_n)$, puis de déterminer un rang à partir duquel $u_n$ dépasse $5{,}99$ (en réinvestissant les puissances et le logarithme).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles. Donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 19 / 4, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les premiers termes :
$$u_1=\frac12\,u_0+3=\frac12\times 1+3=\frac12+\frac62=\frac72.$$
Puis
$$u_2=\frac12\,u_1+3=\frac12\times\frac72+3=\frac74+\frac{12}{4}=\frac{19}{4}.$$
Les fractions $\dfrac72$ et $\dfrac{19}{4}$ sont irréductibles. On a donc
$$u_1=\frac72=3{,}5, \qquad u_2=\frac{19}{4}=4{,}75.$$
La suite semble croissante et majorée par $6$. La valeur exacte demandée est
$$u_2=\frac{19}{4}.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $v_n=u_n-6$. Montrer que $(v_n)$ est une suite géométrique dont on précisera le premier terme et la raison. En déduire que, pour tout entier naturel $n$,
$$u_n=6-5\left(\frac12\right)^n.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "6-5*(1/2)^n", variable: "n" },
          points: 1.75,
          solution: r`Pour tout entier naturel $n$,
$$v_{n+1}=u_{n+1}-6=\frac12\,u_n+3-6=\frac12\,u_n-3=\frac12\left(u_n-6\right)=\frac12\,v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q=\dfrac12$ et de premier terme
$$v_0=u_0-6=1-6=-5.$$
Par le cours, pour tout entier naturel $n$,
$$v_n=v_0\,q^n=-5\left(\frac12\right)^n.$$
Comme $u_n=v_n+6$, on obtient
$$u_n=6-5\left(\frac12\right)^n.$$
Contrôle : $u_0=6-5=1$, $u_1=6-\dfrac52=\dfrac72$, $u_2=6-\dfrac54=\dfrac{24}{4}-\dfrac54=\dfrac{19}{4}$, ce qui coïncide avec la question 1. L'expression demandée est
$$u_n=6-5\left(\frac12\right)^n.$$`,
          skills: ["Suite auxiliaire", "Suite géométrique", "Terme général", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $u_n$ obtenue à la question précédente, parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_n\leqslant 6$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`La suite $(u_n)$ est majorée par $5$.`,
            r`$\displaystyle\lim_{n\to+\infty}u_n=6$.`,
            r`La suite $(u_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Pour tout entier naturel $n$,
$$u_n=6-5\left(\frac12\right)^n.$$
Comme $5\left(\dfrac12\right)^n>0$, on a $u_n<6$ pour tout $n$ : la suite est majorée par $6$ (et même strictement). La proposition 1 est vraie.

**Monotonie.** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\left(6-5\left(\frac12\right)^{n+1}\right)-\left(6-5\left(\frac12\right)^n\right)=5\left(\frac12\right)^n-5\left(\frac12\right)^{n+1}.$$
En factorisant par $5\left(\dfrac12\right)^n$ :
$$u_{n+1}-u_n=5\left(\frac12\right)^n\left(1-\frac12\right)=\frac52\left(\frac12\right)^n>0.$$
La suite $(u_n)$ est donc strictement croissante. La proposition 2 est vraie et la proposition 5 est fausse.

**Majoration par $5$.** Calculons $u_3$ :
$$u_3=6-5\left(\frac12\right)^3=6-\frac58=\frac{48-5}{8}=\frac{43}{8}=5{,}375>5.$$
Donc $5$ n'est pas un majorant de la suite : la proposition 3 est fausse.

**Limite.** Comme $0<\dfrac12<1$, on a $\displaystyle\lim_{n\to+\infty}\left(\frac12\right)^n=0$, donc
$$\lim_{n\to+\infty}u_n=6-5\times 0=6.$$
La proposition 4 est vraie.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Suite géométrique", "Monotonie", "Limite de suite", "Multi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n>5{,}99$. Donner cet entier.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 2, on cherche le plus petit entier $n\geqslant 0$ tel que
$$6-5\left(\frac12\right)^n>5{,}99\iff 6-5{,}99>5\left(\frac12\right)^n\iff 0{,}01>5\left(\frac12\right)^n.$$
En divisant par $5$ :
$$\left(\frac12\right)^n<\frac{0{,}01}{5}=0{,}002=\frac{1}{500}.$$
En prenant l'inverse (les deux membres sont strictement positifs, l'ordre est renversé) :
$$2^n>500.$$
Calculons les puissances de $2$ : $2^8=256<500$ et $2^9=512>500$. La fonction $x\mapsto 2^x$ étant strictement croissante, l'inégalité $2^n>500$ équivaut, pour $n$ entier naturel, à $n\geqslant 9$. Le plus petit entier convenant est donc $n=9$.

Vérifions directement : $u_8=6-\dfrac{5}{256}=6-0{,}01953125=5{,}98046875<5{,}99$, tandis que
$$u_9=6-\frac{5}{512}=6-0{,}009765625=5{,}990234375>5{,}99.$$
Ainsi, le premier terme dépassant $5{,}99$ est $u_9$ :
$$n=9.$$`,
          skills: ["Seuil", "Puissances de 2", "Logarithme", "Inégalité"],
        },
      ],
    },
  ],
};

export default exam;
