import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Raisonnement par récurrence n°3.
 * Quatre exercices : divisibilité de 2^{3n}−1 par 7 (5 pts) ; suite
 * u_{n+1}=√(3u_n+4), bornes, monotonie et limite (5,5 pts) ; somme
 * télescopique 1/(k(k+1)) (5 pts) ; suite u_{n+1}=2u_n−1 et seuil (4,5 pts).
 * Douze questions.
 */
const exam: Exam = {
  id: "llg-tle-recurrence-3",
  levelId: "terminale",
  chapterId: "tle-recurrence",
  title: "Devoir type LLG / Henry-IV — Raisonnement par récurrence (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : divisibilité de 2^(3n)−1 par 7, suite récurrente avec racine carrée (bornes, monotonie, limite), somme télescopique par récurrence, suite affine et recherche de seuil. Sujet original, non officiel.",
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
      title: "Exercice 1 — Divisibilité de 2^{3n}−1 par 7",
      statement: r`Pour tout entier naturel $n$, on pose
$$u_n=2^{3n}-1.$$
L'objectif de cet exercice est de calculer les premiers termes de la suite $(u_n)$, de trouver une relation de récurrence affine entre $u_{n+1}$ et $u_n$, puis de démontrer par récurrence que $7$ divise $u_n$ pour tout entier naturel $n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_0$, $u_1$ et $u_2$. Donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 63, tolerance: 0 },
          points: 1.5,
          solution: r`Appliquons la définition $u_n=2^{3n}-1$ aux trois premières valeurs de $n$ :
$$u_0=2^{3\times 0}-1=2^0-1=1-1=0,$$
$$u_1=2^{3\times 1}-1=2^3-1=8-1=7,$$
$$u_2=2^{3\times 2}-1=2^6-1=64-1=63.$$
On retiendra donc
$$u_0=0, \qquad u_1=7, \qquad u_2=63.$$
Les deux premiers termes sont des multiples de $7$ ($0=7\times 0$ et $7=7\times 1$), ce qui suggère que $7$ divise $u_n$ pour tout $n$. La valeur exacte demandée est
$$u_2=63.$$`,
          skills: ["Calcul de termes", "Puissances", "Divisibilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $u_{n+1}$ en fonction de $u_n$. Quelle relation est correcte ?`,
          options: [
            r`$u_{n+1}=8u_n+7$`,
            r`$u_{n+1}=8u_n+1$`,
            r`$u_{n+1}=8u_n-1$`,
            r`$u_{n+1}=6u_n+7$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Partons de la définition au rang $n+1$ :
$$u_{n+1}=2^{3(n+1)}-1=2^{3n+3}-1=2^{3n}\times 2^3-1=8\cdot 2^{3n}-1.$$
Or $u_n=2^{3n}-1$ équivaut à $2^{3n}=u_n+1$. En remplaçant :
$$u_{n+1}=8(u_n+1)-1=8u_n+8-1=8u_n+7.$$
La première proposition est donc correcte.

Vérifions les autres :
- la deuxième donnerait $u_1=8u_0+1=1$, or $u_1=7$ : fausse ;
- la troisième donnerait $u_1=8u_0-1=-1$, or $u_1=7$ : fausse ;
- la quatrième donnerait $u_1=6u_0+7=7$, ce qui coïncide par hasard au rang $1$, mais au rang $2$ elle donnerait $6\times 7+7=49\neq 63=u_2$ : fausse.

La bonne réponse est la première proposition : $u_{n+1}=8u_n+7$.`,
          skills: ["Relation de récurrence", "Puissances", "Calcul algébrique", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Démontrer par récurrence que, pour tout entier naturel $n$, $7$ divise $u_n$. Quel est alors le reste de la division euclidienne de $2^{3n}$ par $7$ ? Donner ce reste.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Notons $P(n)$ la propriété : « $7$ divise $u_n$ », c'est-à-dire il existe un entier $k\geqslant 0$ tel que $u_n=7k$.

**Initialisation.** Pour $n=0$, $u_0=0=7\times 0$, donc $7$ divise $u_0$ : $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie : il existe $k\in\mathbb{N}$ tel que $u_n=7k$. D'après la question 2,
$$u_{n+1}=8u_n+7=8\times 7k+7=7(8k+1).$$
Comme $8k+1$ est un entier, $7$ divise $u_{n+1}$. La propriété $P(n+1)$ est donc vraie.

**Conclusion.** Par le principe de récurrence, $7$ divise $u_n$ pour tout entier naturel $n$.

Comme $u_n=2^{3n}-1$, on a $2^{3n}=u_n+1$. Or $u_n$ est un multiple de $7$, donc $2^{3n}\equiv 1\pmod 7$ : le reste de la division euclidienne de $2^{3n}$ par $7$ est $1$. On vérifie sur les premiers rangs : $2^0=1$ donne le reste $1$, $2^3=8=7\times 1+1$ donne le reste $1$, $2^6=64=7\times 9+1$ donne le reste $1$. Le reste demandé est donc
$$1.$$`,
          skills: ["Principe de récurrence", "Divisibilité", "Congruences", "Initialisation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite récurrente avec racine carrée",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=0 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\sqrt{3u_n+4}.$$
On vérifie que $3u_n+4\geqslant 0$ pour tout $n$, de sorte que la suite est bien définie. L'objectif est d'étudier les variations et les bornes de $(u_n)$, puis de déterminer sa limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$. Donner la valeur exacte de $u_1$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les deux premiers termes :
$$u_1=\sqrt{3u_0+4}=\sqrt{3\times 0+4}=\sqrt4=2.$$
Puis
$$u_2=\sqrt{3u_1+4}=\sqrt{3\times 2+4}=\sqrt{10}.$$
On a donc
$$u_1=2, \qquad u_2=\sqrt{10}\approx 3{,}162.$$
Comme $u_0=0<u_1=2<u_2=\sqrt{10}<4$, la suite semble croissante et majorée par $4$. La valeur exacte demandée est
$$u_1=2.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Racine carrée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (On pourra démontrer par récurrence que $0\leqslant u_n\leqslant 4$.)`,
          options: [
            r`$u_1=2$.`,
            r`Pour tout entier naturel $n$, $0\leqslant u_n\leqslant 4$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`La suite $(u_n)$ est décroissante.`,
            r`Pour tout entier naturel $n$, $u_n\geqslant 5$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2.25,
          solution: r`**Encadrement.** Montrons par récurrence que $0\leqslant u_n\leqslant 4$ pour tout $n$. Pour $n=0$, $u_0=0$ vérifie bien $0\leqslant 0\leqslant 4$. Supposons $0\leqslant u_n\leqslant 4$. Alors
$$4\leqslant 3u_n+4\leqslant 3\times 4+4=16.$$
La fonction $x\mapsto\sqrt{x}$ étant croissante sur $[0\,;\,+\infty[$, on en déduit
$$\sqrt4\leqslant\sqrt{3u_n+4}\leqslant\sqrt{16}, \qquad \text{c'est-à-dire} \qquad 2\leqslant u_{n+1}\leqslant 4.$$
Ainsi $0\leqslant u_{n+1}\leqslant 4$, la propriété est héréditaire et donc vraie pour tout $n$.

**Monotonie.** Pour tout entier naturel $n$, comparons les carrés (les deux membres sont positifs) :
$$u_{n+1}^2-u_n^2=(3u_n+4)-u_n^2=-(u_n^2-3u_n-4).$$
Or $u_n^2-3u_n-4=(u_n-4)(u_n+1)$, donc
$$u_{n+1}^2-u_n^2=-(u_n-4)(u_n+1)=(4-u_n)(u_n+1).$$
Comme $0\leqslant u_n\leqslant 4$, on a $4-u_n\geqslant 0$ et $u_n+1>0$, donc $u_{n+1}^2-u_n^2\geqslant 0$. Comme $u_n\geqslant 0$ et $u_{n+1}\geqslant 0$, on en déduit $u_{n+1}\geqslant u_n$ : la suite $(u_n)$ est croissante. Elle n'est pas décroissante (par exemple $u_1=2>0=u_0$).

**Analyse des propositions.**
- $u_1=2$ : vraie, c'est le calcul de la question 1.
- $0\leqslant u_n\leqslant 4$ pour tout $n$ : vraie, c'est l'encadrement démontré par récurrence.
- la suite est croissante : vraie, car $u_{n+1}^2-u_n^2\geqslant 0$.
- la suite est décroissante : fausse.
- $u_n\geqslant 5$ pour tout $n$ : fausse, car $u_n\leqslant 4$ pour tout $n$ (par exemple $u_1=2$).

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices $0$, $1$ et $2$).`,
          skills: ["Récurrence", "Encadrement", "Monotonie", "Multi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. On donnera la valeur exacte de $\ell$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`D'après la question précédente, la suite $(u_n)$ est croissante et majorée par $4$. D'après le théorème de convergence monotone, elle converge donc vers un réel $\ell$. De plus, comme $0\leqslant u_n\leqslant 4$ pour tout $n$, le passage à la limite dans les inégalités donne $0\leqslant \ell\leqslant 4$.

La fonction $x\mapsto\sqrt{3x+4}$ est continue sur $[-\frac43\,;\,+\infty[$, en particulier en $\ell\geqslant 0$ (car $3\ell+4\geqslant 4>0$). En passant à la limite dans l'égalité $u_{n+1}=\sqrt{3u_n+4}$ :
- le membre de gauche $u_{n+1}$ tend vers $\ell$ ;
- le membre de droite tend vers $\sqrt{3\ell+4}$ par continuité.

Par unicité de la limite,
$$\ell=\sqrt{3\ell+4}.$$
Comme $\ell\geqslant 0$, on peut élever au carré sans introduire de solution parasite :
$$\ell^2=3\ell+4\iff \ell^2-3\ell-4=0\iff (\ell-4)(\ell+1)=0.$$
Les solutions sont $\ell=4$ et $\ell=-1$. Or $\ell\geqslant 0$, donc la seule valeur possible est
$$\ell=4.$$
On vérifie que $\sqrt{3\times 4+4}=\sqrt{16}=4$. La suite converge donc vers
$$4.$$`,
          skills: ["Convergence monotone", "Point fixe", "Continuité", "Limite de suite"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Somme télescopique et récurrence",
      statement: r`Pour tout entier $n\geqslant 1$, on pose
$$S_n=\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{1}{1\times 2}+\frac{1}{2\times 3}+\cdots+\frac{1}{n(n+1)}.$$
L'objectif est de calculer les premiers termes, de conjecturer une formule explicite pour $S_n$, de la démontrer par récurrence, puis d'en déduire la limite de la suite $(S_n)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $S_1$, $S_2$ et $S_3$ sous forme de fractions irréductibles. Donner la valeur exacte de $S_3$.`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons terme à terme :
$$S_1=\frac{1}{1\times 2}=\frac12.$$
$$S_2=S_1+\frac{1}{2\times 3}=\frac12+\frac16=\frac36+\frac16=\frac46=\frac23.$$
$$S_3=S_2+\frac{1}{3\times 4}=\frac23+\frac1{12}=\frac{8}{12}+\frac1{12}=\frac9{12}=\frac34.$$
Les fractions obtenues sont irréductibles. On observe la forme $S_n=\dfrac{n}{n+1}$ : en effet $S_1=\dfrac12$, $S_2=\dfrac23$, $S_3=\dfrac34$. La valeur exacte demandée est
$$S_3=\frac34=0{,}75.$$`,
          skills: ["Somme", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer par récurrence que, pour tout entier $n\geqslant 1$,
$$S_n=\frac{n}{n+1}.$$
Donner l'expression de $S_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "n/(n+1)", variable: "n" },
          points: 2,
          solution: r`Notons $P(n)$ la propriété : « $S_n=\dfrac{n}{n+1}$ », définie pour $n\geqslant 1$.

**Initialisation.** Pour $n=1$, $S_1=\dfrac{1}{1\times 2}=\dfrac12$ et $\dfrac{1}{1+1}=\dfrac12$. Donc $P(1)$ est vraie.

**Hérédité.** Soit $n\geqslant 1$ un entier fixé tel que $P(n)$ soit vraie, c'est-à-dire $S_n=\dfrac{n}{n+1}$. Par définition de $S_{n+1}$,
$$S_{n+1}=S_n+\frac{1}{(n+1)(n+2)}=\frac{n}{n+1}+\frac{1}{(n+1)(n+2)}.$$
Mettons au même dénominateur $(n+1)(n+2)$ :
$$S_{n+1}=\frac{n(n+2)+1}{(n+1)(n+2)}=\frac{n^2+2n+1}{(n+1)(n+2)}.$$
Or $n^2+2n+1=(n+1)^2$, donc
$$S_{n+1}=\frac{(n+1)^2}{(n+1)(n+2)}=\frac{n+1}{n+2}.$$
C'est bien $\dfrac{n+1}{(n+1)+1}$ : la propriété $P(n+1)$ est vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier $n\geqslant 1$,
$$S_n=\frac{n}{n+1}.$$
On vérifie sur les premiers termes : $S_2=\dfrac23$ et $S_3=\dfrac34$. L'expression demandée est
$$S_n=\frac{n}{n+1}.$$`,
          skills: ["Récurrence", "Somme", "Calcul algébrique", "Hérédité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire la limite de la suite $(S_n)$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, pour tout entier $n\geqslant 1$,
$$S_n=\frac{n}{n+1}=\frac{n\left(1\right)}{n\left(1+\frac1n\right)}=\frac{1}{1+\frac1n},$$
ou encore, en écrivant $n=(n+1)-1$,
$$S_n=1-\frac{1}{n+1}.$$
Comme $\displaystyle\lim_{n\to+\infty}\frac1n=0$, on a $\displaystyle\lim_{n\to+\infty}\frac{1}{n+1}=0$ et donc, par opérations sur les limites,
$$\lim_{n\to+\infty}S_n=1-0=1.$$
On retrouve le résultat avec l'autre écriture : $1+\dfrac1n\to 1$, donc $\dfrac{1}{1+\frac1n}\to 1$. Contrôle numérique : $S_{10}=\dfrac{10}{11}\approx 0{,}909$, $S_{100}=\dfrac{100}{101}\approx 0{,}990$ : la suite croît vers $1$. La limite est
$$1.$$`,
          skills: ["Limite de suite", "Suite de référence", "Opérations sur les limites"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Suite affine, terme général et seuil",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=3 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=2u_n-1.$$
L'objectif est de calculer les premiers termes, de démontrer par récurrence une formule explicite pour $u_n$, puis de déterminer un rang à partir duquel les termes dépassent un seuil donné.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$, $u_2$ et $u_3$. Donner la valeur exacte de $u_3$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.25,
          solution: r`Appliquer la relation $u_{n+1}=2u_n-1$ donne successivement :
$$u_1=2u_0-1=2\times 3-1=6-1=5,$$
$$u_2=2u_1-1=2\times 5-1=10-1=9,$$
$$u_3=2u_2-1=2\times 9-1=18-1=17.$$
On obtient
$$u_1=5, \qquad u_2=9, \qquad u_3=17.$$
On remarque que $u_0=3=2^1+1$, $u_1=5=2^2+1$, $u_2=9=2^3+1$ et $u_3=17=2^4+1$ : la formule $u_n=2^{n+1}+1$ se dessine. La valeur exacte demandée est
$$u_3=17.$$`,
          skills: ["Suite récurrente", "Calcul de termes", "Conjecture"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer par récurrence que, pour tout entier naturel $n$,
$$u_n=2^{n+1}+1.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "2^(n+1)+1", variable: "n" },
          points: 1.75,
          solution: r`Notons $P(n)$ la propriété : « $u_n=2^{n+1}+1$ ».

**Initialisation.** Pour $n=0$, $u_0=3$ et $2^{0+1}+1=2+1=3$. Donc $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel fixé tel que $P(n)$ soit vraie, c'est-à-dire $u_n=2^{n+1}+1$. Alors, par la relation de récurrence,
$$u_{n+1}=2u_n-1=2\left(2^{n+1}+1\right)-1=2\times 2^{n+1}+2-1=2^{n+2}+1.$$
Or $n+2=(n+1)+1$, donc $u_{n+1}=2^{(n+1)+1}+1$ : la propriété $P(n+1)$ est vraie.

**Conclusion.** Par le principe de récurrence, pour tout entier naturel $n$,
$$u_n=2^{n+1}+1.$$
Contrôle : $u_1=2^2+1=5$, $u_2=2^3+1=9$, $u_3=2^4+1=17$, ce qui coïncide avec la question 1. L'expression demandée est
$$u_n=2^{n+1}+1.$$`,
          skills: ["Principe de récurrence", "Hérédité", "Puissances", "Expression du terme général"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n\geqslant 1000$. Donner cet entier.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, on cherche le plus petit entier $n\geqslant 0$ tel que
$$2^{n+1}+1\geqslant 1000\iff 2^{n+1}\geqslant 999.$$
La fonction $x\mapsto 2^x$ est strictement croissante sur $\mathbb{R}$. Calculons les puissances de $2$ autour de $999$ :
$$2^9=512<999, \qquad 2^{10}=1024\geqslant 999.$$
Ainsi, l'inégalité $2^{n+1}\geqslant 999$ équivaut pour $n$ entier à $n+1\geqslant 10$, c'est-à-dire $n\geqslant 9$. Le plus petit entier convenant est donc $n=9$.

Vérifions : $u_8=2^9+1=513<1000$ et $u_9=2^{10}+1=1025\geqslant 1000$. Le plus petit entier convenant est donc bien $n=9$. La valeur demandée est
$$n=9.$$`,
          skills: ["Seuil", "Puissances de 2", "Inégalité", "Suite explicite"],
        },
      ],
    },
  ],
};

export default exam;
