import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Raisonnement par récurrence n°5 (défi).
 * Quatre exercices : suite u_{n+1}=u_n+1/u_n et minoration (4,75 pts) ;
 * somme des cubes et seuil (6,5 pts) ; divisibilité de 3^{2n+1}+2^{n+2}
 * par 7 (4,25 pts) ; pour aller plus loin, la suite de Fibonacci (4,5 pts).
 * Treize questions.
 */
const exam: Exam = {
  id: "llg-tle-recurrence-5",
  levelId: "terminale",
  chapterId: "tle-recurrence",
  title: "Devoir type LLG / Henry-IV — Raisonnement par récurrence (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : suite u(n+1)=u(n)+1/u(n) et minoration par récurrence, somme des cubes et seuil, divisibilité de 3^(2n+1)+2^(n+2) par 7, pour aller plus loin la suite de Fibonacci (somme, Cassini, minoration exponentielle). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Défi",
    "Récurrence",
    "Sommes",
    "Divisibilité",
    "Fibonacci",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Suite u_{n+1}=u_n+1/u_n et minoration par récurrence",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=u_n+\frac{1}{u_n}.$$
On vérifie que $u_n>0$ pour tout entier naturel $n$, de sorte que la suite est bien définie. L'objectif est de calculer les premiers termes, d'établir une minoration de $u_n^2$ par récurrence, puis d'en déduire le comportement de la suite $(u_n)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles. Donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 2.5, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les premiers termes à partir de $u_0=1$ :
$$u_1=u_0+\frac{1}{u_0}=1+\frac{1}{1}=2.$$
Puis
$$u_2=u_1+\frac{1}{u_1}=2+\frac{1}{2}=\frac{4}{2}+\frac{1}{2}=\frac{5}{2}.$$
Les fractions obtenues sont irréductibles. On a donc
$$u_1=2, \qquad u_2=\frac{5}{2}=2{,}5.$$
Remarquons que $u_0^2=1$, $u_1^2=4$ et $u_2^2=\dfrac{25}{4}=6{,}25$, ce qui suggère la minoration $u_n^2\geqslant 2n+1$. La valeur exacte demandée est
$$u_2=\frac{5}{2}.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier naturel $n$,
$$u_{n+1}^2=u_n^2+2+\frac{1}{u_n^2}.$$
En déduire que $u_{n+1}^2\geqslant u_n^2+2$, puis démontrer par récurrence que
$$u_n^2\geqslant 2n+1.$$
Donner l'expression de cette minoration en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "2*n+1", variable: "n" },
          points: 1.75,
          solution: r`Pour tout entier naturel $n$, $u_n>0$ donc $u_n\neq 0$, et l'on peut élever $u_{n+1}=u_n+\dfrac{1}{u_n}$ au carré :
$$u_{n+1}^2=\left(u_n+\frac{1}{u_n}\right)^2=u_n^2+2\times u_n\times\frac{1}{u_n}+\frac{1}{u_n^2}=u_n^2+2+\frac{1}{u_n^2},$$
en utilisant l'identité remarquable $(a+b)^2=a^2+2ab+b^2$. Comme $\dfrac{1}{u_n^2}>0$, on en déduit
$$u_{n+1}^2>u_n^2+2, \qquad \text{et en particulier} \qquad u_{n+1}^2\geqslant u_n^2+2.$$

Démontrons maintenant par récurrence que $u_n^2\geqslant 2n+1$ pour tout entier naturel $n$. Notons $P(n)$ cette propriété.

**Initialisation.** Pour $n=0$, $u_0^2=1^2=1$ et $2\times 0+1=1$, donc $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie, c'est-à-dire $u_n^2\geqslant 2n+1$. D'après ce qui précède,
$$u_{n+1}^2\geqslant u_n^2+2\geqslant (2n+1)+2=2n+3=2(n+1)+1.$$
La propriété $P(n+1)$ est donc vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier naturel $n$,
$$u_n^2\geqslant 2n+1.$$
L'expression demandée est
$$2n+1.$$`,
          skills: ["Principe de récurrence", "Identité remarquable", "Inégalité", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $u_n^2\geqslant 2n+1$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`La suite $(u_n)$ est majorée.`,
            r`$\displaystyle\lim_{n\to+\infty}u_n=+\infty$.`,
            r`Pour tout entier naturel $n$, $u_n\leqslant 2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Analysons chaque proposition.

- **Proposition 1 (vraie).** C'est exactement la minoration démontrée par récurrence à la question 2.

- **Proposition 2 (vraie).** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac{1}{u_n}>0,$$
car $u_n>0$. La suite $(u_n)$ est donc strictement croissante.

- **Proposition 3 (fausse).** La question 2 donne $u_n^2\geqslant 2n+1$, donc en particulier $u_n^2\to+\infty$ et $u_n$ n'est pas bornée. Plus précisément, $u_n\to+\infty$.

- **Proposition 4 (vraie).** Pour tout $n$, $u_n>0$ et $u_n^2\geqslant 2n+1$, donc $u_n\geqslant\sqrt{2n+1}$. Or $\sqrt{2n+1}\to+\infty$ lorsque $n\to+\infty$ (car $2n+1\to+\infty$ et la fonction racine carrée est croissante et tend vers $+\infty$). Par comparaison, $u_n\to+\infty$.

- **Proposition 5 (fausse).** Calculons $u_3$ :
$$u_3=u_2+\frac{1}{u_2}=\frac52+\frac25=\frac{25}{10}+\frac4{10}=\frac{29}{10}=2{,}9>2.$$
Donc $u_3>2$ : la suite n'est pas majorée par $2$ (elle est même croissante et non bornée).

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Monotonie", "Minoration", "Limite de suite", "Comparaison", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Somme des cubes et recherche d'un seuil",
      statement: r`Pour tout entier $n\geqslant 1$, on pose
$$S_n=\sum_{k=1}^{n}k^3=1^3+2^3+\cdots+n^3.$$
L'objectif est de calculer les premiers termes, de démontrer par récurrence une formule explicite pour $S_n$, d'étudier le comportement asymptotique de $(S_n)$ et de déterminer un seuil.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $S_1$, $S_2$ et $S_3$. Donner la valeur exacte de $S_3$.`,
          answer: { type: "numeric", value: 36, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons terme à terme :
$$S_1=1^3=1,$$
$$S_2=1^3+2^3=1+8=9,$$
$$S_3=1^3+2^3+3^3=1+8+27=9+27=36.$$
On observe que $S_1=1=1^2$, $S_2=9=3^2$ et $S_3=36=6^2$ : les sommes sont des carrés, avec $1=\dfrac{1\times 2}{2}$, $3=\dfrac{2\times 3}{2}$ et $6=\dfrac{3\times 4}{2}$. Cela suggère la formule
$$S_n=\left(\frac{n(n+1)}{2}\right)^2.$$
La valeur exacte demandée est
$$S_3=36.$$`,
          skills: ["Somme", "Calcul de termes", "Conjecture"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer par récurrence que, pour tout entier $n\geqslant 1$,
$$S_n=\left(\frac{n(n+1)}{2}\right)^2.$$
Donner l'expression de $S_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "(n*(n+1)/2)^2", variable: "n" },
          points: 1.75,
          solution: r`Notons $P(n)$ la propriété : « $S_n=\left(\dfrac{n(n+1)}{2}\right)^2$ », définie pour $n\geqslant 1$.

**Initialisation.** Pour $n=1$, $S_1=1$ et $\left(\dfrac{1\times 2}{2}\right)^2=1^2=1$. Donc $P(1)$ est vraie.

**Hérédité.** Soit $n\geqslant 1$ un entier fixé tel que $P(n)$ soit vraie. Par définition de $S_{n+1}$,
$$S_{n+1}=S_n+(n+1)^3=\left(\frac{n(n+1)}{2}\right)^2+(n+1)^3=\frac{n^2(n+1)^2}{4}+(n+1)^3.$$
Mettons $(n+1)^2$ en facteur :
$$S_{n+1}=\frac{(n+1)^2}{4}\left(n^2+4(n+1)\right)=\frac{(n+1)^2}{4}\left(n^2+4n+4\right).$$
Or $n^2+4n+4=(n+2)^2$, donc
$$S_{n+1}=\frac{(n+1)^2(n+2)^2}{4}=\left(\frac{(n+1)(n+2)}{2}\right)^2.$$
C'est bien $\left(\dfrac{(n+1)((n+1)+1)}{2}\right)^2$ : la propriété $P(n+1)$ est vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier $n\geqslant 1$,
$$S_n=\left(\frac{n(n+1)}{2}\right)^2.$$
Contrôle : $S_3=\left(\dfrac{3\times 4}{2}\right)^2=6^2=36$. L'expression demandée est
$$\left(\frac{n(n+1)}{2}\right)^2.$$`,
          skills: ["Récurrence", "Somme", "Factorisation", "Hérédité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant la formule de la somme des cubes établie à la question précédente (que l'on pourra admettre), quelles propositions parmi les suivantes sont vraies ?`,
          options: [
            r`$S_4=100$.`,
            r`$\displaystyle\lim_{n\to+\infty}\frac{S_n}{n^4}=\frac14$.`,
            r`$\displaystyle\lim_{n\to+\infty}\frac{S_n}{n^3}=\frac14$.`,
            r`Pour tout entier $n\geqslant 1$, $S_n=\dfrac{n^2(n+1)^2}{4}$.`,
            r`$\displaystyle\lim_{n\to+\infty}\frac{S_n}{n^5}=\frac14$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`D'après la question précédente, $S_n=\dfrac{n^2(n+1)^2}{4}$ pour tout entier $n\geqslant 1$.

- **Proposition 1 (vraie).** $S_4=S_3+4^3=36+64=100$ ; la formule donne aussi $\left(\dfrac{4\times 5}{2}\right)^2=10^2=100$.
- **Proposition 2 (vraie).** Pour $n\geqslant 1$,
$$\frac{S_n}{n^4}=\frac{n^2(n+1)^2}{4n^4}=\frac14\left(\frac{n+1}{n}\right)^2=\frac14\left(1+\frac1n\right)^2\xrightarrow[n\to+\infty]{}\frac14.$$
- **Proposition 3 (fausse).** On a
$$\frac{S_n}{n^3}=\frac{n^2(n+1)^2}{4n^3}=\frac{(n+1)^2}{4n}=\frac n4+\frac12+\frac{1}{4n}\xrightarrow[n\to+\infty]{}+\infty,$$
et non $\dfrac14$.
- **Proposition 4 (vraie).** C'est la formule démontrée, réécrite sous la forme $S_n=\dfrac{n^2(n+1)^2}{4}$.
- **Proposition 5 (fausse).** Comme $\dfrac{S_n}{n^4}\to\dfrac14$, on a $\dfrac{S_n}{n^5}=\dfrac1n\times\dfrac{S_n}{n^4}\to 0$ par produit par une suite tendant vers $0$, et non $\dfrac14$.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Limite de suite", "Croissances comparées", "Suite explicite", "Multi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier $n\geqslant 1$ tel que $S_n\geqslant 10^4$. Donner cet entier.`,
          answer: { type: "numeric", value: 14, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 2, on cherche le plus petit entier $n\geqslant 1$ tel que
$$\left(\frac{n(n+1)}{2}\right)^2\geqslant 10^4=100^2.$$
Comme $\dfrac{n(n+1)}{2}>0$ pour $n\geqslant 1$, on peut prendre la racine carrée (fonction strictement croissante sur $[0\,;\,+\infty[$) :
$$\frac{n(n+1)}{2}\geqslant 100\iff n(n+1)\geqslant 200.$$
La fonction $x\mapsto x(x+1)$ est strictement croissante sur $[0\,;\,+\infty[$. Calculons :
$$13\times 14=182<200, \qquad 14\times 15=210\geqslant 200.$$
Le plus petit entier convenant est donc $n=14$.

Vérifions directement : $S_{13}=\left(\dfrac{13\times 14}{2}\right)^2=91^2=8281<10^4$, et
$$S_{14}=\left(\frac{14\times 15}{2}\right)^2=105^2=11025\geqslant 10^4.$$
La valeur demandée est
$$n=14.$$`,
          skills: ["Seuil", "Inégalité", "Racine carrée", "Somme des cubes"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Récurrence et divisibilité par 7",
      statement: r`Pour tout entier naturel $n$, on pose
$$u_n=3^{\,2n+1}+2^{\,n+2}.$$
L'objectif de cet exercice est de calculer les premiers termes, de trouver une relation de récurrence affine entre $u_{n+1}$ et $u_n$, puis de démontrer par récurrence que $7$ divise $u_n$ pour tout entier naturel $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_0$ et $u_1$. Donner la valeur exacte de $u_1$.`,
          answer: { type: "numeric", value: 35, tolerance: 0 },
          points: 1.25,
          solution: r`Appliquons la définition $u_n=3^{2n+1}+2^{n+2}$ pour $n=0$ et $n=1$ :
$$u_0=3^{2\times 0+1}+2^{0+2}=3^1+2^2=3+4=7.$$
$$u_1=3^{2\times 1+1}+2^{1+2}=3^3+2^3=27+8=35.$$
On a donc $u_0=7$ et $u_1=35=7\times 5$. Les deux premiers termes sont divisibles par $7$, ce qui suggère que $7$ divise $u_n$ pour tout entier naturel $n$. La valeur exacte demandée est
$$u_1=35.$$`,
          skills: ["Calcul de termes", "Puissances", "Divisibilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $u_{n+1}$ en fonction de $u_n$. Quelle relation est correcte ?`,
          options: [
            r`$u_{n+1}=2u_n+7\times 3^{\,2n+1}$`,
            r`$u_{n+1}=2u_n+7\times 2^{\,n+2}$`,
            r`$u_{n+1}=9u_n$`,
            r`$u_{n+1}=2u_n$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Partons de la définition au rang $n+1$ :
$$u_{n+1}=3^{2(n+1)+1}+2^{(n+1)+2}=3^{2n+3}+2^{n+3}=9\cdot 3^{2n+1}+2\cdot 2^{n+2}.$$
Or $2u_n=2\cdot 3^{2n+1}+2\cdot 2^{n+2}$. En soustrayant :
$$u_{n+1}-2u_n=9\cdot 3^{2n+1}-2\cdot 3^{2n+1}=7\cdot 3^{2n+1}.$$
Ainsi
$$u_{n+1}=2u_n+7\cdot 3^{2n+1}.$$
La première proposition est donc correcte.

Vérifions les autres sur le rang $n=0$ : $u_0=7$ et $u_1=35$.
- La deuxième donnerait $2u_0+7\times 2^2=14+28=42\neq 35$ : fausse.
- La troisième donnerait $9u_0=63\neq 35$ : fausse.
- La quatrième donnerait $2u_0=14\neq 35$ : fausse.

La bonne réponse est la première proposition : $u_{n+1}=2u_n+7\times 3^{2n+1}$.`,
          skills: ["Relation de récurrence", "Puissances", "Factorisation", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Démontrer par récurrence que, pour tout entier naturel $n$, $7$ divise $u_n$. Quel est le reste de la division euclidienne de $u_n$ par $7$ ? Donner ce reste.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Notons $P(n)$ la propriété : « $7$ divise $u_n$ », c'est-à-dire il existe $k\in\mathbb{N}$ tel que $u_n=7k$.

**Initialisation.** Pour $n=0$, $u_0=7=7\times 1$, donc $7$ divise $u_0$ : $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie : il existe $k\in\mathbb{N}$ tel que $u_n=7k$. D'après la question 2,
$$u_{n+1}=2u_n+7\times 3^{2n+1}=2\times 7k+7\times 3^{2n+1}=7\left(2k+3^{2n+1}\right).$$
Comme $2k+3^{2n+1}$ est un entier naturel, $7$ divise $u_{n+1}$. La propriété $P(n+1)$ est donc vraie.

**Conclusion.** Par le principe de récurrence, $7$ divise $u_n$ pour tout entier naturel $n$.

Ainsi, $u_n$ est un multiple de $7$ pour tout entier naturel $n$. Le reste de la division euclidienne de $u_n$ par $7$ est donc $0$ (le reste est l'unique entier de $\{0\,;\,1\,;\,\ldots\,;\,6\}$ congru à $u_n$ modulo $7$). On vérifie au rang $1$ : $u_1=35=7\times 5$. Le reste demandé est
$$0.$$`,
          skills: ["Principe de récurrence", "Divisibilité", "Initialisation", "Hérédité"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : la suite de Fibonacci",
      statement: r`On définit la suite de Fibonacci $(F_n)$ par
$$F_0=0, \qquad F_1=1, \qquad \text{et, pour tout entier naturel } n, \qquad F_{n+2}=F_{n+1}+F_n.$$
Chaque terme, à partir du rang $2$, est donc la somme des deux termes qui le précèdent : $F_2=1$, $F_3=2$, $F_4=3$, etc. Cette suite fait intervenir une récurrence double (deux termes successifs déterminent le suivant). L'objectif est d'étudier quelques propriétés classiques de cette suite et d'en démontrer une minoration exponentielle.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $F_2$, $F_3$, $F_4$, $F_5$ et $F_6$. Donner la valeur exacte de $F_6$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.25,
          solution: r`Utilisons la relation $F_{n+2}=F_{n+1}+F_n$ pour $n=0$, puis $n=1$, etc. :
$$F_2=F_1+F_0=1+0=1,$$
$$F_3=F_2+F_1=1+1=2,$$
$$F_4=F_3+F_2=2+1=3,$$
$$F_5=F_4+F_3=3+2=5,$$
$$F_6=F_5+F_4=5+3=8.$$
On obtient la suite
$$0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ \ldots$$
La valeur exacte demandée est
$$F_6=8.$$`,
          skills: ["Suite récurrente", "Récurrence double", "Calcul de termes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes concernant la suite de Fibonacci $(F_n)$, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $F_0+F_1+\cdots+F_n=F_{n+2}-1$.`,
            r`Pour tout entier naturel $n$, $F_{n+1}^2-F_nF_{n+2}=(-1)^n$.`,
            r`Pour tout entier $n\geqslant 1$, $F_{n+1}\geqslant F_n$.`,
            r`La suite $(F_n)$ est majorée.`,
            r`Pour tout entier naturel $n$, $F_{n+2}=F_n+1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`**Proposition 1 (vraie).** Notons $T_n=F_0+F_1+\cdots+F_n$. Montrons par récurrence que $T_n=F_{n+2}-1$. Pour $n=0$, $T_0=F_0=0$ et $F_2-1=1-1=0$. Si $T_n=F_{n+2}-1$, alors
$$T_{n+1}=T_n+F_{n+1}=F_{n+2}-1+F_{n+1}=F_{n+3}-1,$$
car $F_{n+3}=F_{n+2}+F_{n+1}$. La propriété est donc vraie pour tout $n$.

**Proposition 2 (vraie).** Posons $D_n=F_{n+1}^2-F_nF_{n+2}$. Alors, en utilisant $F_{n+3}=F_{n+2}+F_{n+1}$,
$$D_{n+1}=F_{n+2}^2-F_{n+1}F_{n+3}=F_{n+2}^2-F_{n+1}(F_{n+2}+F_{n+1})=F_{n+2}(F_{n+2}-F_{n+1})-F_{n+1}^2.$$
Or $F_{n+2}-F_{n+1}=F_n$, donc
$$D_{n+1}=F_{n+2}F_n-F_{n+1}^2=-D_n.$$
Comme $D_0=F_1^2-F_0F_2=1-0=1$, une récurrence immédiate donne $D_n=(-1)^n\times 1=(-1)^n$.

**Proposition 3 (vraie).** Pour $n\geqslant 1$, $F_{n+1}=F_n+F_{n-1}$ avec $F_{n-1}\geqslant 0$ (tous les termes sont positifs ou nuls), donc $F_{n+1}\geqslant F_n$. (On vérifie $F_2=1\geqslant 1=F_1$.)

**Proposition 4 (fausse).** On montrera à la question suivante que $F_n\geqslant 2^{(n-2)/2}$ pour $n\geqslant 2$, donc $F_n\to+\infty$ : la suite n'est pas majorée.

**Proposition 5 (fausse).** Pour $n=2$, $F_4=3$ tandis que $F_2+1=1+1=2\neq 3$.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices $0$, $1$ et $2$).`,
          skills: ["Récurrence", "Somme", "Identité de Cassini", "Monotonie", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`**Pour aller plus loin.** Montrer par récurrence double que, pour tout entier $n\geqslant 2$,
$$F_n\geqslant 2^{\frac{n-2}{2}}.$$
Quelle minoration obtient-on ?`,
          options: [
            r`Pour tout entier $n\geqslant 2$, $F_n\geqslant 2^{\frac{n-2}{2}}$.`,
            r`Pour tout entier $n\geqslant 2$, $F_n\geqslant 2^{\,n}$.`,
            r`Pour tout entier $n\geqslant 2$, $F_n\geqslant n^2$.`,
            r`Pour tout entier $n\geqslant 2$, $F_n\leqslant 2^{\frac{n-2}{2}}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Notons $P(n)$ la propriété : « $F_n\geqslant 2^{(n-2)/2}$ », définie pour $n\geqslant 2$.

**Initialisation (deux rangs).** Pour $n=2$ : $F_2=1$ et $2^{(2-2)/2}=2^0=1$, donc $P(2)$ est vraie. Pour $n=3$ : $F_3=2$ et $2^{(3-2)/2}=2^{1/2}=\sqrt2\approx 1{,}414$, donc $F_3=2\geqslant\sqrt2$ : $P(3)$ est vraie.

**Hérédité double.** Soit $n\geqslant 2$ un entier tel que $P(n)$ et $P(n+1)$ soient vraies. Alors, par la relation de récurrence,
$$F_{n+2}=F_{n+1}+F_n\geqslant 2^{\frac{n-1}{2}}+2^{\frac{n-2}{2}}=2^{\frac{n-2}{2}}\left(2^{\frac12}+1\right).$$
Or $2^{\frac12}+1=\sqrt2+1>2$ (car $\sqrt2>1$), donc
$$F_{n+2}\geqslant 2^{\frac{n-2}{2}}\times 2=2^{\frac{n-2}{2}+1}=2^{\frac{(n+2)-2}{2}}.$$
La propriété $P(n+2)$ est donc vraie.

**Conclusion.** Par récurrence double, $F_n\geqslant 2^{(n-2)/2}$ pour tout entier $n\geqslant 2$.

Comme $2^{(n-2)/2}\to+\infty$ lorsque $n\to+\infty$ (suite géométrique de raison $\sqrt2>1$), on en déduit par comparaison que $F_n\to+\infty$ : la suite de Fibonacci n'est pas majorée.

La bonne réponse est la première proposition : $F_n\geqslant 2^{(n-2)/2}$ pour tout $n\geqslant 2$.`,
          skills: ["Récurrence double", "Minoration", "Exponentielle", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
