import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Raisonnement par récurrence n°2.
 * Trois exercices : inégalité de Bernoulli et suite (1,05)^n (7 pts) ;
 * somme des k(k+1) par récurrence (6,5 pts) ; suite u_{n+1}=u_n+1/(n+1)²
 * et majoration par 3−1/n (6,5 pts). Dix questions.
 */
const exam: Exam = {
  id: "llg-tle-recurrence-2",
  levelId: "terminale",
  chapterId: "tle-recurrence",
  title: "Devoir type LLG / Henry-IV — Raisonnement par récurrence (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : inégalité de Bernoulli et croissances, somme des k(k+1) démontrée par récurrence, suite définie par u(n+1)=u(n)+1/(n+1)² et majoration par 3−1/n. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Bernoulli",
    "Sommes",
    "Inégalités",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — L'inégalité de Bernoulli et la suite (1,05)^n",
      statement: r`L'objectif de cet exercice est de démontrer l'inégalité de Bernoulli, puis de l'utiliser pour obtenir une minoration explicite de $(1{,}05)^n$ et en déduire le comportement de cette suite. On rappelle le principe de récurrence : si une propriété $P(n)$ est vraie au rang $n_0$ et si, pour tout $n\geqslant n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout $n\geqslant n_0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Démontrer par récurrence que, pour tout réel $x\geqslant 0$ et tout entier naturel $n$,
$$(1+x)^n\geqslant 1+nx.$$
En appliquant cette inégalité avec $x=0{,}05$, déterminer un entier $N$ tel que $(1{,}05)^n\geqslant 1000$ pour tout $n\geqslant N$ (le plus petit entier fourni par cette méthode). Donner cet entier $N$.`,
          answer: { type: "numeric", value: 19980, tolerance: 0 },
          points: 2,
          solution: r`Soit $x\geqslant 0$ un réel fixé. Notons $P(n)$ la propriété : « $(1+x)^n\geqslant 1+nx$ ».

**Initialisation.** Pour $n=0$, $(1+x)^0=1$ et $1+0\times x=1$, donc $P(0)$ est vraie (il y a égalité).

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie. Comme $1+x\geqslant 1>0$, en multipliant l'inégalité $(1+x)^n\geqslant 1+nx$ par $1+x$, on obtient
$$(1+x)^{n+1}\geqslant (1+nx)(1+x)=1+(n+1)x+nx^2.$$
Or $n\geqslant 0$ et $x^2\geqslant 0$, donc $nx^2\geqslant 0$, d'où
$$(1+x)^{n+1}\geqslant 1+(n+1)x.$$
La propriété $P(n+1)$ est donc vraie.

**Conclusion.** Par le principe de récurrence, $(1+x)^n\geqslant 1+nx$ pour tout entier naturel $n$.

Avec $x=0{,}05=\dfrac1{20}$, on obtient pour tout entier naturel $n$ :
$$(1{,}05)^n\geqslant 1+\frac{n}{20}.$$
Pour que le membre de droite soit supérieur ou égal à $1000$, il suffit que
$$1+\frac{n}{20}\geqslant 1000\iff \frac{n}{20}\geqslant 999\iff n\geqslant 19980.$$
Ainsi, pour tout $n\geqslant 19980$, on a $(1{,}05)^n\geqslant 1000$. Le plus petit entier fourni par cette méthode est donc
$$N=19980.$$
Remarque : ce $N$ n'est pas optimal (la suite croît beaucoup plus vite que la minoration de Bernoulli), mais il suffit pour prouver la divergence vers $+\infty$.`,
          skills: ["Inégalité de Bernoulli", "Récurrence", "Initialisation", "Hérédité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Dans la démonstration par récurrence de l'inégalité de Bernoulli pour $x\geqslant 0$, laquelle des étapes d'hérédité suivantes est correcte ?`,
          options: [
            r`Si $(1+x)^n\geqslant 1+nx$, alors, comme $1+x\geqslant 0$ : $(1+x)^{n+1}\geqslant(1+nx)(1+x)=1+(n+1)x+nx^2\geqslant 1+(n+1)x$.`,
            r`Si $(1+x)^n\geqslant 1+nx$, alors $(1+x)^{n+1}\geqslant(1+nx)(1+x)=1+(n+1)x-nx^2\geqslant 1+(n+1)x$.`,
            r`Il suffit de vérifier l'inégalité pour $n=0$, $n=1$ et $n=2$ pour qu'elle soit vraie pour tout $n$.`,
            r`On ne peut pas multiplier l'inégalité par $1+x$ car $x$ pourrait être négatif.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.25,
          solution: r`Reprenons l'hérédité. On suppose que $(1+x)^n\geqslant 1+nx$ pour un entier $n$ fixé. Comme $x\geqslant 0$, on a $1+x\geqslant 1>0$ : multiplier les deux membres d'une inégalité par un nombre positif conserve l'ordre. On obtient
$$(1+x)^{n+1}=(1+x)^n(1+x)\geqslant(1+nx)(1+x).$$
Développons le membre de droite :
$$(1+nx)(1+x)=1+x+nx+nx^2=1+(n+1)x+nx^2.$$
Comme $n\geqslant 0$ et $x^2\geqslant 0$, on a $nx^2\geqslant 0$, donc
$$1+(n+1)x+nx^2\geqslant 1+(n+1)x.$$
Ainsi $(1+x)^{n+1}\geqslant 1+(n+1)x$. La première proposition est donc correcte.

Les autres sont fausses :
- la deuxième développe $(1+nx)(1+x)$ avec un signe $-nx^2$ erroné (le développement donne $+nx^2$) ;
- la troisième est le piège classique : vérifier quelques rangs ne remplace pas une hérédité démontrée pour tout $n$ ;
- la quatrième est doublement fausse : $x\geqslant 0$ par hypothèse, et $1+x\geqslant 1>0$, donc la multiplication conserve bien l'ordre.

La bonne réponse est la première proposition.`,
          skills: ["Hérédité", "Inégalité de Bernoulli", "Développement", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $(1{,}05)^n\geqslant 1+\dfrac{n}{20}$.`,
            r`$\displaystyle\lim_{n\to+\infty}(1{,}05)^n=+\infty$.`,
            r`Il existe un réel $M$ tel que $(1{,}05)^n\leqslant M$ pour tout entier naturel $n$.`,
            r`Pour tout entier $n\geqslant 1$, $(1{,}05)^n>\dfrac{n}{20}$.`,
            r`La suite $\big((1{,}05)^n\big)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.75,
          solution: r`Analysons chaque proposition.

- **Proposition 1 (vraie).** C'est l'inégalité de Bernoulli démontrée à la question 1 avec $x=\dfrac1{20}=0{,}05$ : $(1+x)^n\geqslant 1+nx=1+\dfrac{n}{20}$.
- **Proposition 2 (vraie).** Pour tout réel $A$, on peut choisir un entier $N$ tel que $1+\dfrac{N}{20}>A$ (par exemple $N>20(A-1)$). Alors, pour tout $n\geqslant N$, $(1{,}05)^n\geqslant 1+\dfrac{n}{20}\geqslant 1+\dfrac{N}{20}>A$. Donc $(1{,}05)^n\to+\infty$ : la suite n'est pas majorée.
- **Proposition 3 (fausse).** C'est exactement la négation de la proposition 2 : la suite étant non majorée, un tel $M$ n'existe pas. Par exemple, pour $n=19980$, $(1{,}05)^n\geqslant 1000$.
- **Proposition 4 (vraie).** D'après la proposition 1, $(1{,}05)^n\geqslant 1+\dfrac{n}{20}>\dfrac{n}{20}$ pour tout entier $n\geqslant 0$, et en particulier pour $n\geqslant 1$.
- **Proposition 5 (fausse).** La raison $1{,}05$ est strictement supérieure à $1$, donc $(1{,}05)^n$ est strictement croissante : par exemple $(1{,}05)^2=1{,}1025>1{,}05$.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Inégalité de Bernoulli", "Limite de suite", "Majoration", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Somme des k(k+1) démontrée par récurrence",
      statement: r`Pour tout entier naturel $n\geqslant 1$, on pose
$$S_n=\sum_{k=1}^{n}k(k+1)=1\times 2+2\times 3+\cdots+n(n+1).$$
L'objectif est de calculer les premiers termes, de démontrer par récurrence une formule explicite pour $S_n$, puis d'étudier le comportement asymptotique de la suite $(S_n)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $S_1$, $S_2$ et $S_3$. Donner la valeur exacte de $S_3$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons terme à terme :
$$S_1=1\times 2=2,$$
$$S_2=S_1+2\times 3=2+6=8,$$
$$S_3=S_2+3\times 4=8+12=20.$$
On a donc $S_1=2$, $S_2=8$ et $S_3=20$. Remarquons que $S_1=\dfrac{1\times 2\times 3}{3}=2$, $S_2=\dfrac{2\times 3\times 4}{3}=8$ et $S_3=\dfrac{3\times 4\times 5}{3}=20$ : la forme $S_n=\dfrac{n(n+1)(n+2)}{3}$ se dessine. La valeur exacte demandée est
$$S_3=20.$$`,
          skills: ["Somme", "Calcul de termes", "Conjecture"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer par récurrence que, pour tout entier $n\geqslant 1$,
$$S_n=\frac{n(n+1)(n+2)}{3}.$$
Donner l'expression de $S_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "n*(n+1)*(n+2)/3", variable: "n" },
          points: 2.5,
          solution: r`Notons $P(n)$ la propriété : « $S_n=\dfrac{n(n+1)(n+2)}{3}$ », définie pour $n\geqslant 1$.

**Initialisation.** Pour $n=1$, $S_1=1\times 2=2$ et
$$\frac{1\times 2\times 3}{3}=2.$$
Donc $P(1)$ est vraie.

**Hérédité.** Soit $n\geqslant 1$ un entier fixé tel que $P(n)$ soit vraie. Par définition de $S_{n+1}$,
$$S_{n+1}=S_n+(n+1)(n+2).$$
En utilisant l'hypothèse de récurrence :
$$S_{n+1}=\frac{n(n+1)(n+2)}{3}+(n+1)(n+2).$$
Mettons $(n+1)(n+2)$ en facteur :
$$S_{n+1}=(n+1)(n+2)\left(\frac{n}{3}+1\right)=(n+1)(n+2)\times\frac{n+3}{3}=\frac{(n+1)(n+2)(n+3)}{3}.$$
Or $n+3=(n+1)+2$, donc $S_{n+1}=\dfrac{(n+1)\big((n+1)+1\big)\big((n+1)+2\big)}{3}$ : la propriété $P(n+1)$ est vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier $n\geqslant 1$,
$$S_n=\frac{n(n+1)(n+2)}{3}.$$
Contrôle : $S_3=\dfrac{3\times 4\times 5}{3}=20$, ce qui correspond au calcul direct. L'expression demandée est
$$S_n=\frac{n(n+1)(n+2)}{3}.$$`,
          skills: ["Récurrence", "Somme", "Factorisation", "Hérédité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant la formule de la question précédente (que l'on pourra admettre), parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$S_4=40$.`,
            r`$\displaystyle\lim_{n\to+\infty}\frac{S_n}{n^3}=\frac12$.`,
            r`Pour tout entier $n\geqslant 1$, $S_n=\dfrac{n(n+1)(n+2)}{3}$.`,
            r`$\displaystyle\lim_{n\to+\infty}\frac{S_n}{n^2}=+\infty$.`,
            r`La suite $(S_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.5,
          solution: r`D'après la question précédente, $S_n=\dfrac{n(n+1)(n+2)}{3}$.

- **Proposition 1 (vraie).** $S_4=S_3+4\times 5=20+20=40$. La formule donne aussi $\dfrac{4\times 5\times 6}{3}=40$.
- **Proposition 2 (fausse).** Développons le numérateur : $n(n+1)(n+2)=n(n^2+3n+2)=n^3+3n^2+2n$. Donc
$$\frac{S_n}{n^3}=\frac{n^3+3n^2+2n}{3n^3}=\frac13+\frac1n+\frac{2}{3n^2}\xrightarrow[n\to+\infty]{}\frac13,$$
et non $\dfrac12$.
- **Proposition 3 (vraie).** C'est la formule démontrée par récurrence.
- **Proposition 4 (vraie).** On a
$$\frac{S_n}{n^2}=\frac{n^3+3n^2+2n}{3n^2}=\frac n3+1+\frac{2}{3n}\xrightarrow[n\to+\infty]{}+\infty.$$
- **Proposition 5 (fausse).** $S_{n+1}-S_n=(n+1)(n+2)>0$ pour tout $n\geqslant 1$, donc la suite $(S_n)$ est strictement croissante.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices $0$, $2$ et $3$).`,
          skills: ["Limite de suite", "Croissances comparées", "Monotonie", "Multi"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Suite u_{n+1}=u_n+1/(n+1)² et majoration par 3−1/n",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=u_n+\frac{1}{(n+1)^2}.$$
Ainsi, $u_n=1+\dfrac{1}{1^2}+\dfrac{1}{2^2}+\cdots+\dfrac{1}{n^2}$ pour $n\geqslant 1$. L'objectif est d'étudier la monotonie de $(u_n)$ et de démontrer par récurrence une majoration explicite de $u_n$ de la forme $3-\dfrac1n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions, puis donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 2.25, tolerance: 0 },
          points: 1.25,
          solution: r`Pour $n=0$, la relation donne
$$u_1=u_0+\frac{1}{(0+1)^2}=1+1=2.$$
Pour $n=1$ :
$$u_2=u_1+\frac{1}{(1+1)^2}=2+\frac14=\frac94.$$
On a donc $u_1=2$ et
$$u_2=\frac94=2{,}25.$$
On observe que la suite croît, et que $u_2=2{,}25<3-\dfrac12=2{,}5$.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la suite $(u_n)$ est croissante. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$u_1=2$.`,
            r`Pour tout entier naturel $n$, $u_{n+1}-u_n=\dfrac{1}{(n+1)^2}$.`,
            r`La suite $(u_n)$ est majorée par $2$.`,
            r`$u_3=\dfrac{85}{36}$.`,
            r`La suite $(u_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac{1}{(n+1)^2}>0,$$
car un carré est strictement positif et son inverse aussi. La suite $(u_n)$ est donc strictement croissante.

Calculons $u_3$ :
$$u_3=u_2+\frac{1}{(2+1)^2}=\frac94+\frac19=\frac{81}{36}+\frac{4}{36}=\frac{85}{36}\approx 2{,}361.$$

Analysons les propositions :
- $u_1=2$ : vraie, c'est le calcul de la question 1 ;
- $u_{n+1}-u_n=\dfrac{1}{(n+1)^2}$ : vraie, c'est la relation de définition ;
- la suite est majorée par $2$ : fausse, car $u_2=\dfrac94=2{,}25>2$ (la suite étant croissante, tous les termes à partir de $u_2$ dépassent $2$) ;
- $u_3=\dfrac{85}{36}$ : vraie, c'est le calcul ci-dessus ;
- la suite est décroissante : fausse, elle est strictement croissante.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Monotonie", "Suite récurrente", "Calcul de termes", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On souhaite démontrer par récurrence que, pour tout entier $n\geqslant 1$,
$$u_n\leqslant 3-\frac1n.$$
L'initialisation au rang $n=1$ est immédiate. À l'étape d'hérédité, on suppose $u_n\leqslant 3-\dfrac1n$ et l'on écrit
$$u_{n+1}=u_n+\frac{1}{(n+1)^2}\leqslant 3-\frac1n+\frac{1}{(n+1)^2}.$$
Quelle inégalité permet alors de conclure $u_{n+1}\leqslant 3-\dfrac{1}{n+1}$ ?`,
          options: [
            r`$\dfrac{1}{(n+1)^2}\leqslant\dfrac1n-\dfrac{1}{n+1}$`,
            r`$\dfrac{1}{(n+1)^2}\leqslant\dfrac{1}{n+1}-\dfrac1n$`,
            r`$\dfrac{1}{(n+1)^2}\geqslant\dfrac1n-\dfrac{1}{n+1}$`,
            r`$\dfrac{1}{(n+1)^2}\leqslant\dfrac{1}{n+1}-\dfrac{1}{n+2}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Initialisation : pour $n=1$, $u_1=2$ et $3-\dfrac11=2$, donc l'inégalité est vraie (avec égalité).

Hérédité : supposons $u_n\leqslant 3-\dfrac1n$ pour un entier $n\geqslant 1$. Alors
$$u_{n+1}=u_n+\frac{1}{(n+1)^2}\leqslant 3-\frac1n+\frac{1}{(n+1)^2}.$$
Pour obtenir $3-\dfrac{1}{n+1}$, il suffit que
$$\frac{1}{(n+1)^2}\leqslant\frac1n-\frac{1}{n+1}.$$
Or
$$\frac1n-\frac{1}{n+1}=\frac{(n+1)-n}{n(n+1)}=\frac{1}{n(n+1)}.$$
Comparons $\dfrac{1}{(n+1)^2}$ et $\dfrac{1}{n(n+1)}$ : comme $0<n(n+1)<(n+1)^2$ (car $n<n+1$), on a, en prenant les inverses,
$$\frac{1}{(n+1)^2}<\frac{1}{n(n+1)}=\frac1n-\frac{1}{n+1}.$$
L'inégalité de la première proposition est donc vraie, et elle permet de conclure :
$$u_{n+1}\leqslant 3-\frac1n+\left(\frac1n-\frac{1}{n+1}\right)=3-\frac{1}{n+1}.$$
Par le principe de récurrence, $u_n\leqslant 3-\dfrac1n$ pour tout entier $n\geqslant 1$.

Vérifions les autres propositions :
- la deuxième donne $\dfrac{1}{n+1}-\dfrac1n<0$, or $\dfrac{1}{(n+1)^2}>0$ : impossible ;
- la troisième est l'inégalité inverse de celle dont on a besoin ;
- la quatrième est fausse : $\dfrac{1}{n+1}-\dfrac{1}{n+2}=\dfrac{1}{(n+1)(n+2)}<\dfrac{1}{(n+1)^2}$ (car $n+2>n+1$), et de plus elle ferait apparaître $n+2$ et non $n+1$.

La bonne réponse est la première proposition.`,
          skills: ["Récurrence", "Hérédité", "Inégalité", "Télescopage", "QCM"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant la majoration $u_n\leqslant 3-\dfrac1n$ pour $n\geqslant 1$ (que l'on pourra admettre), parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n\geqslant 1$, $u_n<3$.`,
            r`La suite $(u_n)$ est majorée par $3$.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\geqslant 3-\dfrac1n$.`,
            r`La suite $(u_n)$ n'est pas majorée.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\leqslant 2$.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 1.25,
          solution: r`Pour tout entier $n\geqslant 1$, on a $u_n\leqslant 3-\dfrac1n$. Comme $\dfrac1n>0$, on en déduit $3-\dfrac1n<3$, donc
$$u_n<3.$$
Ainsi $3$ est un majorant strict de tous les termes d'indice $n\geqslant 1$ ; pour $n=0$, $u_0=1<3$ également. La suite est donc majorée par $3$ (et même strictement majorée par $3$). Les propositions 1 et 2 sont vraies.

La proposition 3 est fausse : elle affirme l'inégalité inverse. Par exemple pour $n=2$, $u_2=2{,}25$ et $3-\dfrac12=2{,}5$, donc $u_2<3-\dfrac12$. La majoration donne $u_n\leqslant 3-\dfrac1n$, pas la minoration.

La proposition 4 est fausse : puisque $u_n<3$ pour tout $n$, la suite est majorée par $3$.

La proposition 5 est fausse : $u_2=\dfrac94=2{,}25>2$, et la suite est croissante, donc tous les termes d'indice supérieur ou égal à $2$ dépassent $2$.

Les propositions vraies sont donc les propositions 1 et 2 (indices $0$ et $1$).`,
          skills: ["Majoration", "Encadrement", "Suite croissante", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
