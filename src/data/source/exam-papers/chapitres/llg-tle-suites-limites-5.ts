import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites : limites et convergence n°5 (défi).
 * Quatre exercices : somme encadrée et théorème des gendarmes (5,25 pts) ;
 * suite homographique et limite de 3^n(1−u_n) (5,5 pts) ; suite de racines
 * imbriquées et vitesse de convergence (4,75 pts) ; pour aller plus loin,
 * moyennes de Cesàro d'une suite convergente (4,5 pts). Quinze questions.
 */
const exam: Exam = {
  id: "llg-tle-suites-limites-5",
  levelId: "terminale",
  chapterId: "tle-suites-limites",
  title: "Devoir type LLG / Henry-IV — Suites : limites et convergence (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : somme encadrée et gendarmes, suite homographique et asymptotique fine, racines imbriquées et vitesse de convergence, moyennes de Cesàro (pour aller plus loin). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Défi",
    "Théorème des gendarmes",
    "Suites récurrentes",
    "Moyennes de Cesàro",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Somme encadrée et théorème des gendarmes",
      statement: r`Pour tout entier naturel $n\geqslant 1$, on pose
$$u_n=\sum_{k=1}^{n}\frac{k}{n^2+k}=\frac{1}{n^2+1}+\frac{2}{n^2+2}+\cdots+\frac{n}{n^2+n}.$$
L'objectif est d'encadrer $u_n$ par deux expressions dont on sait calculer la limite, puis d'étudier une somme analogue faisant intervenir des carrés.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout entier $k$ tel que $1\leqslant k\leqslant n$,
$$\frac{k}{n^2+n}\leqslant\frac{k}{n^2+k}\leqslant\frac{k}{n^2+1}.$$
En sommant ces inégalités pour $k=1,\ldots,n$ et en utilisant $\displaystyle\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$, montrer que
$$u_n\leqslant\frac{n(n+1)}{2(n^2+1)}.$$
Donner l'expression de cette borne supérieure en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "n*(n+1)/(2*(n^2+1))", variable: "n" },
          points: 1.25,
          solution: r`Soit $n\geqslant 1$ et $k$ un entier tel que $1\leqslant k\leqslant n$. On a alors
$$n^2+1\leqslant n^2+k\leqslant n^2+n.$$
Comme tous ces nombres sont strictement positifs, en prenant l'inverse l'ordre est renversé :
$$\frac{1}{n^2+n}\leqslant\frac{1}{n^2+k}\leqslant\frac{1}{n^2+1}.$$
En multipliant par $k>0$, on obtient
$$\frac{k}{n^2+n}\leqslant\frac{k}{n^2+k}\leqslant\frac{k}{n^2+1}.$$
Sommons ces inégalités pour $k$ allant de $1$ à $n$. Les termes de gauche et de droite ne dépendent plus de $k$ au dénominateur :
$$\frac{1}{n^2+n}\sum_{k=1}^{n}k\leqslant\sum_{k=1}^{n}\frac{k}{n^2+k}\leqslant\frac{1}{n^2+1}\sum_{k=1}^{n}k.$$
Or $\displaystyle\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$. En remplaçant et en observant que $n^2+n=n(n+1)$, on obtient
$$\frac{n(n+1)}{2n(n+1)}=\frac12\leqslant u_n\leqslant\frac{n(n+1)}{2(n^2+1)}.$$
La borne supérieure demandée est donc
$$B_n=\frac{n(n+1)}{2(n^2+1)}.$$`,
          skills: ["Encadrement", "Sommation", "Inégalités", "Suite"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la borne inférieure obtenue à la question précédente vaut constamment $\dfrac12$, déterminer $\displaystyle\lim_{n\to+\infty}\frac{n(n+1)}{2(n^2+1)}$, puis en déduire $\displaystyle\lim_{n\to+\infty}u_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`La borne inférieure de l'encadrement est
$$\frac{n(n+1)}{2(n^2+n)}=\frac{n(n+1)}{2n(n+1)}=\frac12,$$
pour tout entier $n\geqslant 1$. Majorons la borne supérieure. Pour $n\geqslant 1$,
$$B_n=\frac{n(n+1)}{2(n^2+1)}=\frac{n^2\left(1+\frac1n\right)}{2n^2\left(1+\frac1{n^2}\right)}=\frac{1+\frac1n}{2\left(1+\frac1{n^2}\right)}.$$
Lorsque $n\to+\infty$, on a $\dfrac1n\to 0$ et $\dfrac1{n^2}\to 0$, donc
$$\lim_{n\to+\infty}B_n=\frac{1+0}{2(1+0)}=\frac12.$$
On a ainsi, pour tout entier $n\geqslant 1$,
$$\frac12\leqslant u_n\leqslant B_n \qquad \text{avec} \qquad \lim_{n\to+\infty}\frac12=\lim_{n\to+\infty}B_n=\frac12.$$
D'après le théorème des gendarmes, la suite $(u_n)$ converge et
$$\lim_{n\to+\infty}u_n=\frac12.$$
Contrôle : $u_1=\dfrac{1}{2}=0{,}5$, $u_2=\dfrac15+\dfrac28=0{,}45$, $u_{10}\approx 0{,}478$ : les valeurs encadrent bien $\dfrac12$ par en dessous. La limite est
$$\frac12.$$`,
          skills: ["Théorème des gendarmes", "Limite de suite", "Encadrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Si $a_n\leqslant u_n\leqslant b_n$ à partir d'un certain rang et si $(a_n)$ et $(b_n)$ convergent vers $0$, alors $(u_n)$ converge vers $0$.`,
            r`Si $a_n\leqslant u_n\leqslant b_n$ à partir d'un certain rang, si $(a_n)$ converge vers $0$ et si $(b_n)$ converge vers $1$, alors $(u_n)$ converge.`,
            r`Si $u_n\leqslant v_n$ à partir d'un certain rang et si $(v_n)$ tend vers $+\infty$, alors $(u_n)$ tend vers $+\infty$.`,
            r`Si $u_n\geqslant v_n$ à partir d'un certain rang et si $(v_n)$ tend vers $-\infty$, alors $(u_n)$ tend vers $-\infty$.`,
            r`Si $\left|u_n-3\right|\leqslant\dfrac1n$ pour tout $n\geqslant 1$, alors $(u_n)$ converge vers $3$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 1.25,
          solution: r`Analysons chaque proposition.

- **Proposition 1 (vraie).** C'est le théorème des gendarmes : les deux bornes convergent vers le même réel $0$, donc $u_n\to 0$.
- **Proposition 2 (fausse).** Les deux bornes n'ont pas la même limite, on ne peut rien conclure. Par exemple, avec $a_n=0$, $b_n=1$ et $u_n=\dfrac{1+(-1)^n}{2}$, on a bien $0\leqslant u_n\leqslant 1$ pour tout $n$, mais $(u_n)$ vaut alternativement $0$ et $1$ et diverge.
- **Proposition 3 (fausse).** L'inégalité $u_n\leqslant v_n$ ne donne qu'une majoration. Avec $u_n=-n$ et $v_n=n$, on a $u_n\leqslant v_n$ et $v_n\to+\infty$, mais $u_n\to-\infty$. Pour conclure à la divergence vers $+\infty$, il faut une minoration $u_n\geqslant v_n$ avec $v_n\to+\infty$.
- **Proposition 4 (vraie).** C'est le théorème de comparaison : si $u_n\geqslant v_n$ à partir d'un rang et $v_n\to-\infty$, alors $u_n\to-\infty$.
- **Proposition 5 (vraie).** L'inégalité s'écrit $3-\dfrac1n\leqslant u_n\leqslant 3+\dfrac1n$. Les deux bornes convergent vers $3$, donc par le théorème des gendarmes $u_n\to 3$.

Les propositions vraies sont donc les propositions 1, 4 et 5 (indices $0$, $3$ et $4$).`,
          skills: ["Théorème des gendarmes", "Comparaison", "Contre-exemple", "Multi"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`**Pour aller plus loin.** Pour tout entier $n\geqslant 1$, on pose
$$t_n=\sum_{k=1}^{n}\frac{k^2}{n^3+k}.$$
En encadrant $\dfrac{1}{n^3+k}$ pour $1\leqslant k\leqslant n$ et en utilisant
$$\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6},$$
déterminer $\displaystyle\lim_{n\to+\infty}t_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.25,
          solution: r`Pour $1\leqslant k\leqslant n$, on a $n^3+1\leqslant n^3+k\leqslant n^3+n$, donc
$$\frac{1}{n^3+n}\leqslant\frac{1}{n^3+k}\leqslant\frac{1}{n^3+1}.$$
En multipliant par $k^2>0$ et en sommant pour $k=1,\ldots,n$ :
$$\frac{1}{n^3+n}\sum_{k=1}^{n}k^2\leqslant t_n\leqslant\frac{1}{n^3+1}\sum_{k=1}^{n}k^2.$$
Posons $S_n=\dfrac{n(n+1)(2n+1)}{6}$. Les deux bornes sont
$$A_n=\frac{n(n+1)(2n+1)}{6(n^3+n)} \qquad \text{et} \qquad C_n=\frac{n(n+1)(2n+1)}{6(n^3+1)}.$$
Développons le numérateur : $n(n+1)(2n+1)=2n^3+3n^2+n$. Ainsi,
$$A_n=\frac{2n^3+3n^2+n}{6n^3+6n}=\frac{2+\frac3n+\frac1{n^2}}{6+\frac6{n^2}} \xrightarrow[n\to+\infty]{}\frac{2}{6}=\frac13,$$
$$C_n=\frac{2n^3+3n^2+n}{6n^3+6}=\frac{2+\frac3n+\frac1{n^2}}{6+\frac6{n^3}} \xrightarrow[n\to+\infty]{}\frac{2}{6}=\frac13.$$
Les deux bornes convergent vers $\dfrac13$. Par le théorème des gendarmes,
$$\lim_{n\to+\infty}t_n=\frac13.$$
La valeur exacte de cette limite est donc
$$\frac13.$$`,
          skills: ["Encadrement", "Somme des carrés", "Théorème des gendarmes", "Pour aller plus loin"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite homographique et asymptotique fine",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=0 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac{2u_n+1}{u_n+2}.$$
On admet que $u_n\neq -2$ pour tout entier naturel $n$, de sorte que la suite est bien définie. L'objectif est d'obtenir une expression explicite de $u_n$ à l'aide d'une suite géométrique, puis d'étudier la vitesse de convergence de $(u_n)$ vers sa limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles, puis donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 4 / 5 },
          points: 1.25,
          solution: r`Calculons les premiers termes :
$$u_1=\frac{2u_0+1}{u_0+2}=\frac{2\times 0+1}{0+2}=\frac12.$$
Puis
$$u_2=\frac{2u_1+1}{u_1+2}=\frac{2\times\frac12+1}{\frac12+2}=\frac{2}{\frac52}=\frac45.$$
Les fractions $\dfrac12$ et $\dfrac45$ sont irréductibles. On a donc
$$u_1=\frac12, \qquad u_2=\frac45=0{,}8.$$
Les termes $u_0=0$, $u_1=\dfrac12$, $u_2=\dfrac45$ semblent croître vers $1$, ce que l'on va confirmer.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $v_n=\dfrac{u_n-1}{u_n+1}$. Montrer que $(v_n)$ est une suite géométrique de raison $\dfrac13$ et préciser $v_0$. En déduire que pour tout entier naturel $n$,
$$u_n=\frac{3^n-1}{3^n+1}.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "(3^n-1)/(3^n+1)", variable: "n" },
          points: 1.75,
          solution: r`Commençons par vérifier que $v_n$ est bien défini : il faut $u_n\neq -1$. Si $u_n=-1$, alors $u_{n+1}=\dfrac{-2+1}{-1+2}=-1$, et par récurrence descendante on aurait $u_0=-1$, ce qui est faux. Donc $u_n+1\neq 0$ pour tout $n$.

Calculons $v_{n+1}$ :
$$u_{n+1}-1=\frac{2u_n+1}{u_n+2}-1=\frac{2u_n+1-u_n-2}{u_n+2}=\frac{u_n-1}{u_n+2},$$
$$u_{n+1}+1=\frac{2u_n+1}{u_n+2}+1=\frac{2u_n+1+u_n+2}{u_n+2}=\frac{3u_n+3}{u_n+2}=\frac{3(u_n+1)}{u_n+2}.$$
En divisant membre à membre (les dénominateurs sont non nuls) :
$$v_{n+1}=\frac{u_{n+1}-1}{u_{n+1}+1}=\frac{u_n-1}{3(u_n+1)}=\frac13\,v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q=\dfrac13$ et de premier terme
$$v_0=\frac{u_0-1}{u_0+1}=\frac{0-1}{0+1}=-1.$$
Ainsi, pour tout entier naturel $n$,
$$v_n=v_0\,q^n=-\left(\frac13\right)^n=-\frac{1}{3^n}.$$
Exprimons $u_n$ en fonction de $v_n$. De $v_n=\dfrac{u_n-1}{u_n+1}$, on tire
$$v_n(u_n+1)=u_n-1\iff u_nv_n+v_n=u_n-1\iff u_n(1-v_n)=1+v_n,$$
d'où, comme $v_n\neq 1$,
$$u_n=\frac{1+v_n}{1-v_n}=\frac{1-\frac{1}{3^n}}{1+\frac{1}{3^n}}=\frac{3^n-1}{3^n+1}.$$
Contrôle : $u_0=\dfrac{1-1}{1+1}=0$, $u_1=\dfrac{3-1}{3+1}=\dfrac12$, $u_2=\dfrac{9-1}{9+1}=\dfrac{8}{10}=\dfrac45$. L'expression demandée est
$$u_n=\frac{3^n-1}{3^n+1}.$$`,
          skills: ["Suite homographique", "Suite géométrique", "Suite auxiliaire", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $u_n$ obtenue à la question précédente, déterminer $\displaystyle\lim_{n\to+\infty}u_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout entier naturel $n$,
$$u_n=\frac{3^n-1}{3^n+1}=\frac{3^n\left(1-\frac{1}{3^n}\right)}{3^n\left(1+\frac{1}{3^n}\right)}=\frac{1-\frac{1}{3^n}}{1+\frac{1}{3^n}}.$$
La raison $\dfrac13$ vérifie $\left|\dfrac13\right|<1$, donc $\left(\dfrac13\right)^n=\dfrac{1}{3^n}\to 0$ lorsque $n\to+\infty$. Par opérations sur les limites,
$$\lim_{n\to+\infty}u_n=\frac{1-0}{1+0}=1.$$
On peut aussi vérifier que $1$ est un point fixe de $f(x)=\dfrac{2x+1}{x+2}$ :
$$f(1)=\frac{2+1}{1+2}=1.$$
La suite converge donc vers
$$1.$$`,
          skills: ["Limite de suite", "Suite géométrique", "Point fixe"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`**Pour aller plus loin.** Étudier la limite de la suite $(a_n)$ définie pour tout entier naturel $n$ par
$$a_n=3^n(1-u_n).$$
Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`À partir de l'expression $u_n=\dfrac{3^n-1}{3^n+1}$, calculons $1-u_n$ :
$$1-u_n=1-\frac{3^n-1}{3^n+1}=\frac{(3^n+1)-(3^n-1)}{3^n+1}=\frac{2}{3^n+1}.$$
On en déduit, pour tout entier naturel $n$,
$$a_n=3^n(1-u_n)=3^n\times\frac{2}{3^n+1}=\frac{2\cdot 3^n}{3^n+1}=\frac{2\cdot 3^n}{3^n\left(1+\frac{1}{3^n}\right)}=\frac{2}{1+\frac{1}{3^n}}.$$
Comme $\dfrac{1}{3^n}\to 0$ lorsque $n\to+\infty$, on obtient
$$\lim_{n\to+\infty}a_n=\frac{2}{1+0}=2.$$
Ainsi, $1-u_n$ se comporte comme $\dfrac{2}{3^n}$ : l'écart entre $u_n$ et sa limite décroît à la même vitesse que $\left(\dfrac13\right)^n$, et le facteur $3^n$ compense exactement cette décroissance. La valeur exacte de la limite est
$$2.$$`,
          skills: ["Asymptotique", "Limite de suite", "Suite géométrique", "Pour aller plus loin"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Racines imbriquées et vitesse de convergence",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\sqrt{2+u_n}.$$
Ainsi, $u_1=\sqrt3$ et $u_2=\sqrt{2+\sqrt3}$. L'objectif est de démontrer que $(u_n)$ est bien définie, croissante et majorée par $2$, de déterminer sa limite, puis d'étudier la vitesse de convergence de $(u_n)$ vers cette limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$u_1=\sqrt3$.`,
            r`Pour tout entier naturel $n$, $1\leqslant u_n\leqslant 2$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`Pour tout entier naturel $n$, $u_n\leqslant\sqrt2$.`,
            r`La suite $(u_n)$ est décroissante.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`**Proposition 1.** $u_1=\sqrt{2+u_0}=\sqrt{2+1}=\sqrt3$ : vraie.

**Encadrement.** Montrons par récurrence que $1\leqslant u_n\leqslant 2$ pour tout $n$. Pour $n=0$, $u_0=1\in[1\,;\,2]$. Supposons $1\leqslant u_n\leqslant 2$. La fonction $x\mapsto\sqrt{2+x}$ est strictement croissante sur $[-2\,;\,+\infty[$, donc
$$\sqrt{2+1}\leqslant\sqrt{2+u_n}\leqslant\sqrt{2+2}, \qquad \text{c'est-à-dire} \qquad \sqrt3\leqslant u_{n+1}\leqslant 2.$$
Comme $1\leqslant\sqrt3$, on obtient $1\leqslant u_{n+1}\leqslant 2$. La propriété est donc vraie pour tout $n$.

**Monotonie.** Pour tout entier naturel $n$,
$$u_{n+1}^2-u_n^2=(2+u_n)-u_n^2=-(u_n^2-u_n-2)=-(u_n-2)(u_n+1).$$
Or $1\leqslant u_n\leqslant 2$, donc $u_n-2\leqslant 0$ et $u_n+1>0$, d'où $(u_n-2)(u_n+1)\leqslant 0$ et $u_{n+1}^2-u_n^2\geqslant 0$. Comme $u_n>0$ et $u_{n+1}>0$, on en déduit $u_{n+1}\geqslant u_n$ : la suite est croissante. (On peut aussi remarquer que $u_1=\sqrt3\geqslant 1=u_0$ et propager par la stricte croissance de $x\mapsto\sqrt{2+x}$.) La proposition 3 est donc vraie.

**Propositions 4 et 5.** La proposition 4 est fausse, car $u_1=\sqrt3>\sqrt2$. La proposition 5 est fausse, car la suite est croissante et non constante ($u_1>u_0$).

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices $0$, $1$ et $2$).`,
          skills: ["Récurrence", "Encadrement", "Monotonie", "Racines", "Multi"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que la suite $(u_n)$ converge, puis déterminer sa limite $\ell$. On précisera l'équation vérifiée par $\ell$ et on donnera la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question précédente, la suite $(u_n)$ est croissante et majorée par $2$. D'après le théorème de convergence monotone, elle converge vers un réel $\ell$. Comme $1\leqslant u_n\leqslant 2$ pour tout $n$, le passage à la limite dans les inégalités donne $1\leqslant\ell\leqslant 2$.

La fonction $x\mapsto\sqrt{2+x}$ est continue sur $[-2\,;\,+\infty[$, en particulier en $\ell\geqslant 1$. En passant à la limite dans l'égalité $u_{n+1}=\sqrt{2+u_n}$ :
$$\ell=\sqrt{2+\ell}.$$
Comme $\ell\geqslant 1>0$, on peut élever au carré :
$$\ell^2=2+\ell\iff \ell^2-\ell-2=0\iff (\ell-2)(\ell+1)=0.$$
Les solutions sont $\ell=2$ et $\ell=-1$. Or $\ell\geqslant 1$, donc la seule solution acceptable est
$$\ell=2.$$
On vérifie que $\sqrt{2+2}=\sqrt4=2$. La suite converge donc vers
$$2.$$`,
          skills: ["Convergence monotone", "Point fixe", "Continuité", "Limite de suite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`**Pour aller plus loin.** Montrer que pour tout entier naturel $n$,
$$2-u_{n+1}=\frac{2-u_n}{2+u_{n+1}}.$$
En déduire que, pour tout entier naturel $n$,
$$0\leqslant 2-u_n\leqslant q^n \qquad \text{avec} \qquad q=\frac{1}{2+\sqrt2}.$$
Donner la valeur exacte de $q$ (sous forme numérique ou littérale).`,
          answer: { type: "numeric", value: 1 / (2 + Math.sqrt(2)) },
          points: 1,
          solution: r`Pour tout entier naturel $n$, remarquons que
$$(2-u_{n+1})(2+u_{n+1})=4-u_{n+1}^2=4-(2+u_n)=2-u_n.$$
Comme $u_{n+1}>0$, on a $2+u_{n+1}>0$, et donc
$$2-u_{n+1}=\frac{2-u_n}{2+u_{n+1}}.$$
D'après la question 1, la suite est croissante et $u_1=\sqrt3$, donc pour tout entier $n$, $u_{n+1}\geqslant u_1=\sqrt3>\sqrt2$. Par conséquent $2+u_{n+1}\geqslant 2+\sqrt2$ et, en prenant l'inverse,
$$0\leqslant 2-u_{n+1}\leqslant\frac{2-u_n}{2+\sqrt2}=q(2-u_n) \qquad \text{avec} \qquad q=\frac{1}{2+\sqrt2}.$$
On a $2-u_0=2-1=1=q^0$. Une récurrence immédiate donne alors, pour tout entier naturel $n$,
$$0\leqslant 2-u_n\leqslant q^n.$$
En rationalisant,
$$q=\frac{1}{2+\sqrt2}=\frac{2-\sqrt2}{(2+\sqrt2)(2-\sqrt2)}=\frac{2-\sqrt2}{2}=1-\frac{\sqrt2}{2}\approx 0{,}293.$$
La valeur demandée est donc
$$q=\frac{1}{2+\sqrt2}=\frac{2-\sqrt2}{2}\approx 0{,}2929.$$`,
          skills: ["Vitesse de convergence", "Inégalité", "Récurrence", "Pour aller plus loin"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`**Pour aller plus loin.** En utilisant l'encadrement $0\leqslant 2-u_n\leqslant q^n$ de la question précédente et le fait que $q<\dfrac12$ et que $2^n\geqslant n^2$ pour tout entier $n\geqslant 4$, montrer que
$$\lim_{n\to+\infty}n(2-u_n)=0.$$
Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1,
          solution: r`D'après la question précédente, pour tout entier naturel $n$,
$$0\leqslant 2-u_n\leqslant q^n \qquad \text{avec} \qquad q=\frac{1}{2+\sqrt2}\approx 0{,}293<\frac12.$$
En multipliant par $n\geqslant 1$ (ce qui conserve l'ordre) :
$$0\leqslant n(2-u_n)\leqslant n\,q^n\leqslant n\left(\frac12\right)^n=\frac{n}{2^n}.$$
Pour tout entier $n\geqslant 4$, on sait que $2^n\geqslant n^2$ (c'est vrai pour $n=4$ car $16=16$, et l'hérédité s'obtient en écrivant $2^{n+1}=2\cdot 2^n\geqslant 2n^2\geqslant(n+1)^2$ pour $n\geqslant 4$). Ainsi, pour $n\geqslant 4$,
$$0\leqslant n(2-u_n)\leqslant\frac{n}{2^n}\leqslant\frac{n}{n^2}=\frac1n.$$
Or $\dfrac1n\to 0$ lorsque $n\to+\infty$. Le théorème des gendarmes donne donc
$$\lim_{n\to+\infty}n(2-u_n)=0.$$
La convergence de $(u_n)$ vers $2$ est donc plus rapide que celle de $\dfrac1n$ : l'écart $2-u_n$ est négligeable devant $\dfrac1n$. La valeur de la limite est
$$0.$$`,
          skills: ["Théorème des gendarmes", "Croissances comparées", "Vitesse de convergence", "Pour aller plus loin"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : les moyennes de Cesàro",
      statement: r`Soit $(a_n)$ une suite réelle. On appelle **suite des moyennes** (ou moyennes de Cesàro) de $(a_n)$ la suite $(m_n)$ définie, pour tout entier naturel $n$, par
$$m_n=\frac{a_0+a_1+\cdots+a_n}{n+1}.$$
L'objectif de ce dernier exercice est d'étudier sur un exemple le comportement de $(m_n)$, puis de démontrer que si $(a_n)$ converge vers un réel $L$, alors $(m_n)$ converge aussi vers $L$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $a_n=2+\left(\dfrac12\right)^n$ pour tout entier naturel $n$. Quelle est la limite de la suite $(m_n)$ de ses moyennes ?`,
          options: [
            r`$\displaystyle\lim_{n\to+\infty}m_n=0$`,
            r`$\displaystyle\lim_{n\to+\infty}m_n=1$`,
            r`$\displaystyle\lim_{n\to+\infty}m_n=2$`,
            r`$\displaystyle\lim_{n\to+\infty}m_n=+\infty$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Calculons $m_n$ pour tout entier naturel $n$ :
$$m_n=\frac{1}{n+1}\sum_{k=0}^{n}\left(2+\left(\frac12\right)^k\right)=\frac{1}{n+1}\left(2(n+1)+\sum_{k=0}^{n}\left(\frac12\right)^k\right).$$
La somme géométrique vaut
$$\sum_{k=0}^{n}\left(\frac12\right)^k=\frac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=2\left(1-\left(\frac12\right)^{n+1}\right).$$
Ainsi,
$$m_n=\frac{1}{n+1}\left(2(n+1)+2-2\left(\frac12\right)^{n+1}\right)=2+\frac{2-2\left(\frac12\right)^{n+1}}{n+1}.$$
Comme $\left(\dfrac12\right)^{n+1}\to 0$ et $\dfrac{1}{n+1}\to 0$, le terme correctif tend vers $0$, donc
$$\lim_{n\to+\infty}m_n=2.$$
Analysons les propositions :
- $0$ est faux : c'est la limite de $a_n-2$ ou de $\left(\frac12\right)^n$, pas celle de $m_n$ ;
- $1$ est faux : $m_n$ est une moyenne de termes tous supérieurs ou égaux à $2$, donc $m_n\geqslant 2$ ;
- $2$ est vrai : c'est le calcul ci-dessus ;
- $+\infty$ est faux : la moyenne de $n+1$ termes proches de $2$ reste proche de $2$, et $m_n=2+O\!\left(\dfrac1n\right)$.

La bonne réponse est la troisième proposition : $\displaystyle\lim_{n\to+\infty}m_n=2$.`,
          skills: ["Moyennes", "Somme géométrique", "Limite de suite", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose maintenant que $(a_n)$ converge vers un réel $L$. Soit $\varepsilon>0$. Il existe donc un entier $N$ tel que, pour tout $n\geqslant N$, $\left|a_n-L\right|<\dfrac\varepsilon2$. On pose
$$M=\sum_{k=0}^{N-1}\left|a_k-L\right|.$$
Pour $n\geqslant N$, quelle majoration obtient-on en séparant les $N$ premiers termes des suivants ?`,
          options: [
            r`$\left|m_n-L\right|\leqslant\dfrac{M}{n+1}+\dfrac\varepsilon2$`,
            r`$\left|m_n-L\right|\leqslant M(n+1)+\dfrac\varepsilon2$`,
            r`$\left|m_n-L\right|\leqslant\dfrac{M}{n+1}-\dfrac\varepsilon2$`,
            r`$\left|m_n-L\right|\leqslant\dfrac\varepsilon2$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Pour tout entier $n$,
$$m_n-L=\frac{a_0+\cdots+a_n}{n+1}-L=\frac{(a_0-L)+\cdots+(a_n-L)}{n+1},$$
car $L$ additionné $n+1$ fois vaut $(n+1)L$, que l'on peut mettre au même dénominateur. Pour $n\geqslant N$, séparons la somme en deux paquets :
$$(n+1)(m_n-L)=\sum_{k=0}^{N-1}(a_k-L)+\sum_{k=N}^{n}(a_k-L).$$
Majorons chaque paquet par l'inégalité triangulaire. Pour le premier :
$$\left|\sum_{k=0}^{N-1}(a_k-L)\right|\leqslant\sum_{k=0}^{N-1}\left|a_k-L\right|=M.$$
Pour le second, comme $n\geqslant N$, tous les indices $k$ de $N$ à $n$ vérifient $|a_k-L|<\dfrac\varepsilon2$, et il y a $n-N+1$ termes, donc
$$\left|\sum_{k=N}^{n}(a_k-L)\right|\leqslant\sum_{k=N}^{n}\left|a_k-L\right|\leqslant(n-N+1)\frac\varepsilon2\leqslant(n+1)\frac\varepsilon2.$$
En réunissant les deux majorations et en divisant par $n+1>0$ :
$$\left|m_n-L\right|\leqslant\frac{M+(n+1)\frac\varepsilon2}{n+1}=\frac{M}{n+1}+\frac\varepsilon2.$$
C'est la majoration de la première proposition.

Les autres propositions sont incorrectes : la deuxième multiplie $M$ par $n+1$ au lieu de diviser ; la troisième soustrait $\dfrac\varepsilon2$, ce qui ne peut pas être une majoration d'une valeur absolue par une quantité qui pourrait devenir négative ; la quatrième oublie la contribution des $N$ premiers termes, qui n'est pas nulle en général. La bonne réponse est la première proposition.`,
          skills: ["Moyennes de Cesàro", "Inégalité triangulaire", "Définition de la limite", "QCM"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Si $(a_n)$ converge vers $L$, alors $(m_n)$ converge vers $L$.`,
            r`Si $(m_n)$ converge vers $L$, alors $(a_n)$ converge vers $L$.`,
            r`Si $a_n=(-1)^n$, alors la suite $(m_n)$ converge vers $0$.`,
            r`Si $(a_n)$ tend vers $+\infty$, alors $(m_n)$ tend vers $+\infty$.`,
            r`La suite $(m_n)$ est toujours monotone.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.5,
          solution: r`Reprenons la majoration de la question 2 : pour $n\geqslant N$,
$$\left|m_n-L\right|\leqslant\frac{M}{n+1}+\frac\varepsilon2.$$
Comme $M$ est fixé (il ne dépend que de $N$ et des premiers termes), on a $\dfrac{M}{n+1}\to 0$, donc il existe un entier $N'\geqslant N$ tel que, pour tout $n\geqslant N'$, $\dfrac{M}{n+1}<\dfrac\varepsilon2$. Alors, pour $n\geqslant N'$,
$$\left|m_n-L\right|<\frac\varepsilon2+\frac\varepsilon2=\varepsilon.$$
Comme $\varepsilon>0$ est arbitraire, $(m_n)$ converge vers $L$. La proposition 1 est vraie.

La proposition 2 est fausse : la convergence des moyennes n'entraîne pas celle de la suite. Avec $a_n=(-1)^n$, on a $a_0+a_1+\cdots+a_n$ égal à $1$ si $n$ est pair et à $0$ si $n$ est impair. Donc
$$m_n=\begin{cases}\dfrac{1}{n+1} & \text{si } n \text{ est pair},\\[2mm] 0 & \text{si } n \text{ est impair},\end{cases}$$
et dans les deux cas $0\leqslant m_n\leqslant\dfrac{1}{n+1}\to 0$. Ainsi $(m_n)$ converge vers $0$ alors que $(a_n)$ diverge. Cela prouve à la fois la proposition 3 (vraie) et la fausseté de la proposition 2.

La proposition 4 est vraie. Soit $A>0$ fixé. Comme $a_n\to+\infty$, il existe un entier $N$ tel que $a_n\geqslant 6A$ pour tout $n\geqslant N$. Posons $C=\displaystyle\sum_{k=0}^{N-1}a_k$, une constante qui ne dépend pas de $n$. Pour $n\geqslant N$,
$$m_n=\frac{1}{n+1}\left(C+\sum_{k=N}^{n}a_k\right)\geqslant\frac{C}{n+1}+\frac{n-N+1}{n+1}\times 6A.$$
Or $\dfrac{C}{n+1}\to 0$ et $\dfrac{n-N+1}{n+1}=1-\dfrac{N}{n+1}\to 1$. Il existe donc $N'\geqslant N$ tel que, pour tout $n\geqslant N'$, $\dfrac{C}{n+1}\geqslant -2A$ et $\dfrac{n-N+1}{n+1}\geqslant\dfrac12$. Pour de tels $n$,
$$m_n\geqslant -2A+\frac12\times 6A=A.$$
Ainsi, pour tout $A>0$, $m_n\geqslant A$ à partir d'un certain rang : $m_n\to+\infty$. La proposition 4 est vraie.

La proposition 5 est fausse : avec $a_n=(-1)^n$, on a $m_0=1$, $m_1=\dfrac12$, $m_2=\dfrac23$, $m_3=\dfrac12$ : la suite $(m_n)$ n'est pas monotone.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices $0$, $2$ et $3$).`,
          skills: ["Moyennes de Cesàro", "Théorème limite", "Contre-exemple", "Divergence", "Multi"],
        },
      ],
    },
  ],
};

export default exam;
