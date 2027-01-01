import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Raisonnement par récurrence n°1.
 * Trois exercices : suite définie par u_{n+1}=u_n+2n+3 et carré parfait
 * (7 pts) ; divisibilité de 3^{n+2}+4^{2n+1} par 13 (6,5 pts) ;
 * suite récurrente affine, bornes, monotonie et terme général (6,5 pts).
 * Dix questions.
 */
const exam: Exam = {
  id: "llg-tle-recurrence-1",
  levelId: "terminale",
  chapterId: "tle-recurrence",
  title: "Devoir type LLG / Henry-IV — Raisonnement par récurrence (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : suite définie par u(n+1)=u(n)+2n+3 et carré parfait, divisibilité de 3^(n+2)+4^(2n+1) par 13, suite récurrente affine, bornes, monotonie et terme général. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Récurrence",
    "Divisibilité",
    "Suites",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Une suite définie par récurrence et un carré parfait",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=u_n+2n+3.$$
L'objectif de cet exercice est de calculer les premiers termes, de conjecturer puis de démontrer par récurrence une formule explicite pour $u_n$, et d'en déduire une propriété de croissance et un seuil.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$, $u_2$ et $u_3$. Donner la valeur exacte de $u_3$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons la relation de récurrence pour $n=0$, puis $n=1$, puis $n=2$ :
$$u_1=u_0+2\times 0+3=1+3=4,$$
$$u_2=u_1+2\times 1+3=4+5=9,$$
$$u_3=u_2+2\times 2+3=9+7=16.$$
On obtient
$$u_1=4, \qquad u_2=9, \qquad u_3=16.$$
On remarque que $u_1=2^2$, $u_2=3^2$, $u_3=4^2$ : les premiers termes sont des carrés parfaits, ce qui suggère la formule $u_n=(n+1)^2$. La valeur exacte demandée est
$$u_3=16.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Conjecture"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer par récurrence que, pour tout entier naturel $n$,
$$u_n=(n+1)^2.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "(n+1)^2", variable: "n" },
          points: 2,
          solution: r`Notons $P(n)$ la propriété : « $u_n=(n+1)^2$ ».

**Initialisation.** Pour $n=0$, on a $u_0=1$ et $(0+1)^2=1$, donc $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie, c'est-à-dire $u_n=(n+1)^2$. Montrons que $P(n+1)$ est vraie. Par la relation de récurrence,
$$u_{n+1}=u_n+2n+3=(n+1)^2+2n+3.$$
Développons :
$$u_{n+1}=n^2+2n+1+2n+3=n^2+4n+4=(n+2)^2.$$
Or $n+2=(n+1)+1$, donc $u_{n+1}=((n+1)+1)^2$ : la propriété $P(n+1)$ est vraie.

**Conclusion.** La propriété est vraie au rang $0$ et elle est héréditaire. Par le principe de récurrence, pour tout entier naturel $n$,
$$u_n=(n+1)^2.$$
On vérifie sur les premiers termes : $u_0=1=1^2$, $u_1=4=2^2$, $u_2=9=3^2$. L'expression demandée est
$$u_n=(n+1)^2.$$`,
          skills: ["Principe de récurrence", "Initialisation", "Hérédité", "Égalité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant la formule $u_n=(n+1)^2$ (que l'on pourra admettre), déterminer le sens de variation de la suite $(u_n)$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$u_4=25$.`,
            r`Pour tout entier naturel $n$, $u_n=n^2$.`,
            r`Pour tout entier naturel $n$, $u_{n+1}-u_n=2n+3$.`,
            r`La suite $(u_n)$ est strictement croissante.`,
            r`La suite $(u_n)$ est majorée.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`D'après la formule $u_n=(n+1)^2$, pour tout entier naturel $n$,
$$u_{n+1}-u_n=(n+2)^2-(n+1)^2=\left((n+2)-(n+1)\right)\left((n+2)+(n+1)\right)=2n+3.$$
Comme $2n+3\geqslant 3>0$ pour tout $n\geqslant 0$, la suite $(u_n)$ est strictement croissante. De plus, $u_n=(n+1)^2\to+\infty$ lorsque $n\to+\infty$, donc la suite n'est pas majorée.

Analysons les propositions :
- $u_4=(4+1)^2=25$ : vraie ;
- $u_n=n^2$ : fausse, car $u_0=1\neq 0=0^2$ ; la bonne formule est $u_n=(n+1)^2$, et par exemple $u_1=4\neq 1$ ;
- $u_{n+1}-u_n=2n+3$ : vraie, c'est le calcul ci-dessus (et c'est aussi la relation de définition) ;
- la suite est strictement croissante : vraie, car $u_{n+1}-u_n=2n+3>0$ pour tout $n$ ;
- la suite est majorée : fausse, car $u_n=(n+1)^2$ devient arbitrairement grand ; par exemple $u_{100}=10201$.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices $0$, $2$ et $3$).`,
          skills: ["Monotonie", "Majoration", "Suite explicite", "Multi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n\geqslant 10^4$. Donner cet entier.`,
          answer: { type: "numeric", value: 99, tolerance: 0 },
          points: 1.75,
          solution: r`On cherche le plus petit entier $n\geqslant 0$ tel que
$$u_n=(n+1)^2\geqslant 10^4.$$
Comme $n+1>0$ et $10^4=(10^2)^2=100^2$, l'inégalité équivaut, en prenant la racine carrée (fonction strictement croissante sur $[0\,;\,+\infty[$), à
$$n+1\geqslant 100, \qquad \text{c'est-à-dire} \qquad n\geqslant 99.$$
Le plus petit entier naturel vérifiant cette condition est donc $n=99$. Vérifions : $u_{99}=100^2=10^4$, tandis que $u_{98}=99^2=9801<10^4$. Ainsi,
$$n=99.$$`,
          skills: ["Seuil", "Inégalité", "Racine carrée", "Suite explicite"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Récurrence et divisibilité par 13",
      statement: r`Pour tout entier naturel $n$, on pose
$$u_n=3^{\,n+2}+4^{\,2n+1}.$$
L'objectif de cet exercice est de démontrer que l'entier $u_n$ est divisible par $13$ pour tout entier naturel $n$, en mettant en évidence une relation de récurrence entre $u_{n+1}$ et $u_n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_0$ et $u_1$, puis vérifier que $13$ divise $u_0$ et $u_1$. Donner la valeur exacte de $u_1$.`,
          answer: { type: "numeric", value: 91, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $n=0$ :
$$u_0=3^{0+2}+4^{2\times 0+1}=3^2+4^1=9+4=13.$$
Pour $n=1$ :
$$u_1=3^{1+2}+4^{2\times 1+1}=3^3+4^3=27+64=91.$$
Or $91=13\times 7$, donc $13$ divise bien $u_1$. De plus $u_0=13=13\times 1$, donc $13$ divise $u_0$. La valeur exacte demandée est
$$u_1=91.$$`,
          skills: ["Calcul numérique", "Puissances", "Divisibilité", "Initialisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier naturel $n$,
$$u_{n+1}=3u_n+52\times 16^{\,n}.$$
Donner l'expression de $u_{n+1}-3u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "52*16^n", variable: "n" },
          points: 2.5,
          solution: r`Écrivons $u_n$ en faisant apparaître les puissances $3^n$ et $16^n$ :
$$u_n=3^{n+2}+4^{2n+1}=9\cdot 3^n+4\cdot 4^{2n}=9\cdot 3^n+4\cdot 16^n.$$
De même, au rang $n+1$ :
$$u_{n+1}=3^{n+3}+4^{2n+3}=27\cdot 3^n+64\cdot 16^n.$$
Calculons alors $u_{n+1}-3u_n$ :
$$u_{n+1}-3u_n=(27\cdot 3^n+64\cdot 16^n)-3(9\cdot 3^n+4\cdot 16^n)=27\cdot 3^n+64\cdot 16^n-27\cdot 3^n-12\cdot 16^n.$$
Les termes en $3^n$ s'annulent et il reste
$$u_{n+1}-3u_n=(64-12)\cdot 16^n=52\cdot 16^n.$$
Ainsi,
$$u_{n+1}=3u_n+52\cdot 16^n.$$
L'expression demandée est
$$u_{n+1}-3u_n=52\cdot 16^n.$$`,
          skills: ["Puissances", "Factorisation", "Relation de récurrence", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant les questions précédentes, laquelle des propositions suivantes permet de démontrer correctement, par récurrence, que $13$ divise $u_n$ pour tout entier naturel $n$ ?`,
          options: [
            r`Si $13$ divise $u_n$, alors $13$ divise $3u_n$ et $13$ divise $52\times 16^n$ (car $52=13\times 4$), donc $13$ divise leur somme $u_{n+1}$.`,
            r`Si $13$ divise $u_n$, alors $13$ divise $u_{n+1}$ car $u_{n+1}=3u_n$.`,
            r`Si $13$ divise $u_n$, alors $13$ divise $u_{n+1}$ car $u_{n+1}=3u_n+52$.`,
            r`$13$ divise $u_{n+1}$ car $13$ divise $3$ et $13$ divise $52$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`Rédigeons la démonstration par récurrence. Notons $P(n)$ la propriété : « $13$ divise $u_n$ », c'est-à-dire il existe $k\in\mathbb{N}$ tel que $u_n=13k$.

**Initialisation.** Pour $n=0$, $u_0=13=13\times 1$, donc $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie : il existe $k\in\mathbb{N}$ tel que $u_n=13k$. D'après la question 2,
$$u_{n+1}=3u_n+52\times 16^n=3\times 13k+4\times 13\times 16^n=13\left(3k+4\times 16^n\right).$$
Comme $3k+4\times 16^n$ est un entier naturel, $13$ divise $u_{n+1}$. La propriété $P(n+1)$ est donc vraie.

**Conclusion.** Par le principe de récurrence, $13$ divise $u_n$ pour tout entier naturel $n$.

Analysons les propositions :
- la première est correcte : elle utilise $u_{n+1}=3u_n+52\times 16^n$, le fait que $13$ divise $3u_n$ (car $13\mid u_n$) et le fait que $13\mid 52$, donc $13\mid 52\times 16^n$ ; une somme de deux multiples de $13$ est un multiple de $13$ ;
- la deuxième est fausse : $u_{n+1}=3u_n$ est faux (il manque le terme $52\times 16^n$) ; multiplier un multiple de $13$ par $3$ donne bien un multiple de $13$, mais ce n'est pas $u_{n+1}$ ;
- la troisième est fausse : l'identité $u_{n+1}=3u_n+52$ est erronée, car le terme correct est $52\times 16^n$, qui dépend de $n$ (d'ailleurs $u_2=1\,105$ alors que $3u_1+52=325$) ;
- la quatrième est fausse : $13$ ne divise pas $3$, et les termes $3^{n+2}$ et $4^{2n+1}$ ne sont pas séparément divisibles par $13$ (par exemple $u_0=3^2+4=9+4=13$, mais $9$ et $4$ ne sont pas divisibles par $13$).

La bonne réponse est la première proposition.`,
          skills: ["Récurrence", "Divisibilité", "Hérédité", "QCM"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Bornes, monotonie et terme général d'une suite récurrente affine",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac{u_n+3}{2}.$$
L'objectif est d'étudier les premiers termes, de démontrer par récurrence un encadrement et la monotonie de la suite, puis d'obtenir une formule explicite pour $u_n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$, $u_2$ et $u_3$ sous forme de fractions, puis donner la valeur exacte de $u_3$.`,
          answer: { type: "numeric", value: 11 / 4, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les premiers termes :
$$u_1=\frac{u_0+3}{2}=\frac{1+3}{2}=\frac42=2,$$
$$u_2=\frac{u_1+3}{2}=\frac{2+3}{2}=\frac52,$$
$$u_3=\frac{u_2+3}{2}=\frac{\frac52+3}{2}=\frac{\frac{11}{2}}{2}=\frac{11}{4}.$$
On a donc
$$u_1=2, \qquad u_2=\frac52, \qquad u_3=\frac{11}{4}=2{,}75.$$
La suite semble croissante et majorée par $3$. La valeur exacte demandée est
$$u_3=\frac{11}{4}.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$, $1\leqslant u_n\leqslant 3$. En déduire que la suite $(u_n)$ est croissante. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier naturel $n$, $1\leqslant u_n\leqslant 3$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`Pour tout entier naturel $n$, $u_n\leqslant\dfrac52$.`,
            r`Pour tout entier naturel $n$, $u_{n+1}-u_n=\dfrac{3-u_n}{2}$.`,
            r`La suite $(u_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2.5,
          solution: r`**Encadrement.** Montrons par récurrence que $1\leqslant u_n\leqslant 3$ pour tout $n$. Pour $n=0$, $u_0=1$ vérifie bien $1\leqslant 1\leqslant 3$. Supposons que $1\leqslant u_n\leqslant 3$ pour un entier $n$ fixé. Alors
$$4\leqslant u_n+3\leqslant 6,$$
donc, en divisant par $2$ qui est positif,
$$2\leqslant u_{n+1}\leqslant 3.$$
En particulier $1\leqslant 2\leqslant u_{n+1}\leqslant 3$, donc $1\leqslant u_{n+1}\leqslant 3$. La propriété est héréditaire et vraie au rang $0$ : par le principe de récurrence, $1\leqslant u_n\leqslant 3$ pour tout entier naturel $n$.

**Monotonie.** Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\frac{u_n+3}{2}-u_n=\frac{u_n+3-2u_n}{2}=\frac{3-u_n}{2}.$$
Comme $u_n\leqslant 3$, on a $3-u_n\geqslant 0$, donc $u_{n+1}-u_n\geqslant 0$. La suite $(u_n)$ est donc croissante (elle est même strictement croissante tant que $u_n<3$, ce qui est le cas ici car $u_0=1<3$ et $u_{n+1}<3$ si $u_n<3$).

**Analyse des propositions.**
- Proposition 1 : vraie, c'est l'encadrement démontré ci-dessus.
- Proposition 2 : vraie, car $u_{n+1}-u_n=\dfrac{3-u_n}{2}\geqslant 0$.
- Proposition 3 : fausse. On a $u_3=\dfrac{11}{4}=2{,}75>\dfrac52=2{,}5$ ; l'encadrement par $\dfrac52$ ne résiste pas au rang $3$.
- Proposition 4 : vraie, c'est le calcul ci-dessus.
- Proposition 5 : fausse, la suite est croissante et non constante.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices $0$, $1$ et $3$).`,
          skills: ["Récurrence", "Encadrement", "Monotonie", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Démontrer par récurrence que, pour tout entier naturel $n$,
$$u_n=3-2^{\,1-n}.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "3-2^(1-n)", variable: "n" },
          points: 2.5,
          solution: r`Notons $Q(n)$ la propriété : « $u_n=3-2^{1-n}$ ».

**Initialisation.** Pour $n=0$, $3-2^{1-0}=3-2=1=u_0$, donc $Q(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $Q(n)$ soit vraie, c'est-à-dire $u_n=3-2^{1-n}$. Alors
$$u_{n+1}=\frac{u_n+3}{2}=\frac{\left(3-2^{1-n}\right)+3}{2}=\frac{6-2^{1-n}}{2}=3-2^{-n}.$$
Or $1-(n+1)=1-n-1=-n$, donc $2^{-n}=2^{1-(n+1)}$ et
$$u_{n+1}=3-2^{1-(n+1)}.$$
La propriété $Q(n+1)$ est donc vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier naturel $n$,
$$u_n=3-2^{1-n}.$$
Contrôle : $u_1=3-2^0=2$, $u_2=3-2^{-1}=3-\dfrac12=\dfrac52$, $u_3=3-2^{-2}=3-\dfrac14=\dfrac{11}{4}$, ce qui coïncide avec la question 1. On retrouve aussi la monotonie : $2^{1-n}$ diminue lorsque $n$ augmente, donc $u_n$ augmente. L'expression demandée est
$$u_n=3-2^{1-n}.$$`,
          skills: ["Récurrence", "Hérédité", "Suite géométrique", "Expression du terme général"],
        },
      ],
    },
  ],
};

export default exam;
