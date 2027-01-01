import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Suites : limites et convergence n°3.
 * Quatre exercices équilibrés : logique et seuils de convergence (4,5 pts) ;
 * suite arithmético-géométrique et somme (5,5 pts) ; somme des carrés et
 * monotonie (5 pts) ; suite homographique et limite de n·u_n (5 pts).
 */
const exam: Exam = {
  id: "llg-tle-suites-limites-3",
  levelId: "terminale",
  chapterId: "tle-suites-limites",
  title: "Devoir type LLG / Henry-IV — Suites : limites et convergence (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : logique de la convergence et seuil numérique, suite arithmético-géométrique et somme, somme des carrés et monotonie, suite homographique et limite de n·u_n. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Limites de suites",
    "Suites homographiques",
    "Sommes",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Logique de la convergence et seuil numérique",
      statement: r`Cet exercice porte sur la définition quantifiée de la convergence et sur les propriétés générales des suites. On rappelle qu'une suite $(u_n)$ converge vers un réel $L$ si
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ |u_n-L|<\varepsilon.$$
On considère par ailleurs la suite $(t_n)$ définie pour tout entier naturel $n$ par
$$t_n=\frac{2n+1}{n+2}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Si une suite n'est pas bornée, alors elle ne converge pas.`,
            r`Si une suite est bornée, alors elle converge.`,
            r`Si une suite tend vers $+\infty$, alors elle est croissante à partir d'un certain rang.`,
            r`Si $u_n\leqslant v_n$ à partir d'un certain rang et si $(u_n)$ tend vers $+\infty$, alors $(v_n)$ tend vers $+\infty$.`,
            r`Si $\left|u_n\right|$ tend vers $+\infty$, alors $(u_n)$ tend vers $+\infty$ ou vers $-\infty$.`,
          ],
          answer: { type: "multi", correct: [0, 3] },
          points: 2,
          solution: r`Examinons chaque proposition.

- **Proposition 1 (vraie).** C'est la contraposée du théorème « toute suite convergente est bornée ». Si $(u_n)$ convergeait, elle serait bornée, ce qui est exclu. Donc une suite non bornée diverge.

- **Proposition 2 (fausse).** La suite $u_n=(-1)^n$ est bornée ($|u_n|=1$ pour tout $n$) mais elle diverge : ses termes valent alternativement $1$ et $-1$ et ne se rapprochent d'aucun réel.

- **Proposition 3 (fausse).** Considérons $u_n=n+2(-1)^n$. On a $u_n\geqslant n-2$, et $n-2\to+\infty$, donc $u_n\to+\infty$ par comparaison. Pourtant les premiers termes valent $u_0=2$, $u_1=-1$, $u_2=4$, $u_3=1$, $u_4=6$ : la suite n'est monotone sur aucun intervalle de la forme $[N\,;\,+\infty[$. La divergence vers $+\infty$ n'impose pas la monotonie.

- **Proposition 4 (vraie).** C'est le théorème de comparaison : pour tout $n\geqslant N_0$, $v_n\geqslant u_n$. Soit $A\in\mathbb{R}$. Comme $u_n\to+\infty$, il existe $N\geqslant N_0$ tel que $u_n>A$ pour $n\geqslant N$. Alors, pour $n\geqslant N$, $v_n\geqslant u_n>A$. Donc $v_n\to+\infty$.

- **Proposition 5 (fausse).** La suite $u_n=(-1)^n n$ vérifie $|u_n|=n\to+\infty$, mais $u_n$ change de signe et ne tend ni vers $+\infty$ ni vers $-\infty$ : elle diverge sans limite infinie.

Les propositions vraies sont donc les propositions 1 et 4 (indices $0$ et $3$).`,
          skills: ["Suites bornées", "Convergence", "Comparaison", "Contre-exemple", "Multi"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que pour tout entier naturel $n$, $t_n=2-\dfrac{3}{n+2}$. En déduire que $(t_n)$ converge vers $2$. Déterminer le plus petit entier $N$ tel que, pour tout $n\geqslant N$, $\left|t_n-2\right|<10^{-2}$. Donner cet entier $N$.`,
          answer: { type: "numeric", value: 299, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout entier naturel $n$, écrivons
$$t_n=\frac{2n+1}{n+2}=\frac{2(n+2)-4+1}{n+2}=\frac{2(n+2)-3}{n+2}=2-\frac{3}{n+2}.$$
Comme $\dfrac{3}{n+2}\to 0$ lorsque $n\to+\infty$, on a $t_n\to 2$. On peut aussi le vérifier par la définition : pour tout $n$,
$$\left|t_n-2\right|=\left|-\frac{3}{n+2}\right|=\frac{3}{n+2}.$$
On cherche le plus petit entier $N$ tel que, pour tout $n\geqslant N$, $\dfrac{3}{n+2}<10^{-2}$. Comme la fonction $n\mapsto\dfrac{3}{n+2}$ est décroissante sur $\mathbb{N}$, il suffit que l'inégalité soit vraie au rang $N$ :
$$\frac{3}{N+2}<\frac{1}{100}\iff 3\times 100<N+2\iff N>298.$$
Le plus petit entier strictement supérieur à $298$ est $N=299$. Vérifions : au rang $299$, $\dfrac{3}{301}\approx 0{,}009967<0{,}01$, tandis qu'au rang $298$, $\dfrac{3}{300}=0{,}01$, l'inégalité stricte n'est pas satisfaite. Ainsi,
$$N=299.$$`,
          skills: ["Définition de la limite", "Seuil", "Inégalité", "Limite de suite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère une suite $(u_n)$ et un réel $L$. Quelle est la négation exacte de la proposition « $\displaystyle\lim_{n\to+\infty}u_n=L$ » ?`,
          options: [
            r`$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\geqslant N,\ \left|u_n-L\right|\geqslant\varepsilon$`,
            r`$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ \left|u_n-L\right|\geqslant\varepsilon$`,
            r`$\exists\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ \left|u_n-L\right|\geqslant\varepsilon$`,
            r`$\forall\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\geqslant N,\ \left|u_n-L\right|\geqslant\varepsilon$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`La proposition initiale s'écrit
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ \left|u_n-L\right|<\varepsilon.$$
Pour la nier, on applique les règles de négation des quantificateurs : $\neg(\forall x,\ P)$ devient $\exists x,\ \neg P$, et $\neg(\exists x,\ P)$ devient $\forall x,\ \neg P$. De plus, la négation de l'inégalité stricte $|u_n-L|<\varepsilon$ est $|u_n-L|\geqslant\varepsilon$.

En niant successivement les trois quantificateurs :
- $\forall\varepsilon>0$ devient $\exists\varepsilon>0$ ;
- $\exists N\in\mathbb{N}$ devient $\forall N\in\mathbb{N}$ ;
- $\forall n\geqslant N$ devient $\exists n\geqslant N$.

On obtient donc
$$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\geqslant N,\ \left|u_n-L\right|\geqslant\varepsilon.$$
C'est exactement la première proposition.

Les autres propositions sont incorrectes : la deuxième garde « $\forall\varepsilon>0$ » et « $\exists N$ » ; la troisième garde « $\exists N$ » et affirme qu'à partir d'un rang tous les termes sont à distance au moins $\varepsilon$ de $L$, ce qui est beaucoup plus fort ; la quatrième commence par « $\forall\varepsilon>0$ » et ne correspond pas à la négation attendue. La bonne réponse est la première proposition.`,
          skills: ["Quantificateurs", "Négation", "Définition de la limite", "QCM"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suite arithmético-géométrique et somme des termes",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=0 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=3u_n+2.$$
Pour tout entier naturel $n$, on pose
$$S_n=u_0+u_1+\cdots+u_n=\sum_{k=0}^{n}u_k.$$
L'objectif est d'exprimer $u_n$ et $S_n$ en fonction de $n$, puis d'étudier le comportement de ces deux suites.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $v_n=u_n+1$. Montrer que $(v_n)$ est une suite géométrique dont on précisera le premier terme et la raison, puis en déduire $u_n$ en fonction de $n$. Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "3^n-1", variable: "n" },
          points: 2,
          solution: r`Pour tout entier naturel $n$,
$$v_{n+1}=u_{n+1}+1=3u_n+2+1=3u_n+3=3(u_n+1)=3v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q=3$ et de premier terme
$$v_0=u_0+1=0+1=1.$$
Par le cours, pour tout entier naturel $n$,
$$v_n=v_0\,q^n=3^n.$$
Comme $v_n=u_n+1$, on obtient
$$u_n=v_n-1=3^n-1.$$
Contrôle : $u_0=3^0-1=0$, $u_1=3-1=2$ (en effet $3u_0+2=2$), $u_2=9-1=8$ (en effet $3\times 2+2=8$). L'expression demandée est
$$u_n=3^n-1.$$`,
          skills: ["Suite auxiliaire", "Suite géométrique", "Terme général"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant l'expression de $u_n$ obtenue à la question précédente (que l'on pourra admettre), exprimer $S_n$ en fonction de $n$. Donner l'expression de $S_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "(3^(n+1)-1)/2-(n+1)", variable: "n" },
          points: 2,
          solution: r`D'après la question précédente, $u_k=3^k-1$ pour tout entier $k\geqslant 0$. Par linéarité de la somme,
$$S_n=\sum_{k=0}^{n}(3^k-1)=\sum_{k=0}^{n}3^k-\sum_{k=0}^{n}1.$$
La première somme est la somme des $n+1$ premiers termes de la suite géométrique de raison $3\neq 1$ et de premier terme $1$ :
$$\sum_{k=0}^{n}3^k=\frac{3^{n+1}-1}{3-1}=\frac{3^{n+1}-1}{2}.$$
La seconde somme vaut $n+1$ (on additionne $n+1$ fois le nombre $1$). Ainsi,
$$S_n=\frac{3^{n+1}-1}{2}-(n+1).$$
Contrôle au rang $n=1$ : la formule donne $\dfrac{3^2-1}{2}-2=4-2=2$, et en effet $S_1=u_0+u_1=0+2=2$. Au rang $n=2$ : $\dfrac{27-1}{2}-3=13-3=10$, et $S_2=0+2+8=10$. L'expression demandée est
$$S_n=\frac{3^{n+1}-1}{2}-(n+1).$$`,
          skills: ["Somme géométrique", "Linéarité", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer $\displaystyle\lim_{n\to+\infty}u_n$. Quelle proposition est correcte ?`,
          options: [
            r`$\displaystyle\lim_{n\to+\infty}u_n=0$`,
            r`$\displaystyle\lim_{n\to+\infty}u_n=1$`,
            r`$\displaystyle\lim_{n\to+\infty}u_n=+\infty$`,
            r`La suite $(u_n)$ n'a pas de limite.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`On sait que $u_n=3^n-1$. La raison $3$ vérifie $3>1$, donc
$$\lim_{n\to+\infty}3^n=+\infty.$$
En retranchant $1$, on obtient
$$\lim_{n\to+\infty}(3^n-1)=+\infty.$$
Par conséquent $(u_n)$ diverge vers $+\infty$.

Analysons les propositions :
- la première est fausse : $u_n=3^n-1$ croît et dépasse rapidement tout nombre ; par exemple $u_4=80$ ;
- la deuxième est fausse : $u_0=0$ et $u_1=2$, la suite n'est pas constante égale à $1$ ; sa limite n'est pas $1$ ;
- la troisième est vraie : c'est le calcul ci-dessus ;
- la quatrième est fausse : la suite possède bien une limite, infinie, $+\infty$.

La bonne réponse est la troisième proposition : $\displaystyle\lim_{n\to+\infty}u_n=+\infty$.`,
          skills: ["Limite de suite", "Suite géométrique", "QCM"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Somme des carrés et sens de variation",
      statement: r`Pour tout entier naturel $n\geqslant 1$, on pose
$$u_n=\frac{1^2+2^2+\cdots+n^2}{n^3}=\frac{1}{n^3}\sum_{k=1}^{n}k^2.$$
On rappelle la formule de la somme des carrés :
$$\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}\qquad \text{pour tout entier } n\geqslant 1.$$
L'objectif est d'obtenir une expression explicite de $u_n$, d'étudier sa monotonie et de déterminer sa limite.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`En utilisant la formule rappelée, montrer que pour tout entier $n\geqslant 1$,
$$u_n=\frac{(n+1)(2n+1)}{6n^2}.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "(n+1)*(2*n+1)/(6*n^2)", variable: "n" },
          points: 2,
          solution: r`Pour tout entier $n\geqslant 1$, en remplaçant la somme des carrés par sa formule,
$$u_n=\frac{1}{n^3}\times\frac{n(n+1)(2n+1)}{6}=\frac{n(n+1)(2n+1)}{6n^3}.$$
En simplifiant par $n\neq 0$ :
$$u_n=\frac{(n+1)(2n+1)}{6n^2}.$$
Contrôle au rang $n=1$ : $u_1=\dfrac{2\times 3}{6}=1$, ce qui correspond à $\dfrac{1^2}{1^3}=1$. Au rang $n=2$ : $u_2=\dfrac{3\times 5}{24}=\dfrac{15}{24}=\dfrac58$, et en effet $\dfrac{1^2+2^2}{2^3}=\dfrac{5}{8}$. L'expression demandée est
$$u_n=\frac{(n+1)(2n+1)}{6n^2}.$$`,
          skills: ["Somme des carrés", "Simplification", "Expression du terme général"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En développant le numérateur, montrer que pour tout entier $n\geqslant 1$,
$$u_n=\frac13+\frac{1}{2n}+\frac{1}{6n^2}.$$
En déduire $\displaystyle\lim_{n\to+\infty}u_n$. Donner la valeur exacte de cette limite.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.5,
          solution: r`Développons le numérateur de l'expression obtenue à la question précédente :
$$(n+1)(2n+1)=2n^2+3n+1.$$
Ainsi, pour tout entier $n\geqslant 1$,
$$u_n=\frac{2n^2+3n+1}{6n^2}=\frac{2n^2}{6n^2}+\frac{3n}{6n^2}+\frac{1}{6n^2}=\frac13+\frac{1}{2n}+\frac{1}{6n^2}.$$
Lorsque $n\to+\infty$, on a $\dfrac{1}{2n}\to 0$ et $\dfrac{1}{6n^2}\to 0$. Par opérations sur les limites,
$$\lim_{n\to+\infty}u_n=\frac13+0+0=\frac13.$$
Contrôle : $u_1=1$, $u_2=\dfrac58=0{,}625$, $u_{10}=\dfrac13+\dfrac1{20}+\dfrac1{600}\approx 0{,}385$, la suite se rapproche bien de $\dfrac13\approx 0{,}333$. La limite est
$$\frac13.$$`,
          skills: ["Limite de suite", "Décomposition", "Opérations sur les limites"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$u_1=1$.`,
            r`La suite $(u_n)$ est croissante.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\geqslant\dfrac13$.`,
            r`La suite $(u_n)$ converge vers $\dfrac12$.`,
            r`Pour tout entier $n\geqslant 1$, $u_n\leqslant 1$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Reprenons les résultats établis.

- **Proposition 1 (vraie).** $u_1=\dfrac{1^2}{1^3}=1$ ; la formule donne aussi $\dfrac{2\times 3}{6\times 1}=1$.
- **Proposition 2 (fausse).** D'après l'écriture $u_n=\dfrac13+\dfrac{1}{2n}+\dfrac{1}{6n^2}$, lorsque $n$ augmente, $\dfrac{1}{2n}$ et $\dfrac{1}{6n^2}$ diminuent strictement. Donc $u_{n+1}<u_n$ pour tout $n\geqslant 1$ : la suite est strictement décroissante. On le vérifie sur les premiers termes : $u_1=1$, $u_2=\dfrac58=0{,}625$ et $u_3=\dfrac{4\times 7}{6\times 9}=\dfrac{28}{54}=\dfrac{14}{27}\approx 0{,}519$, avec $1>\dfrac58>\dfrac{14}{27}$.
- **Proposition 3 (vraie).** Pour tout entier $n\geqslant 1$, $u_n-\dfrac13=\dfrac{1}{2n}+\dfrac{1}{6n^2}>0$, donc $u_n\geqslant\dfrac13$.
- **Proposition 4 (fausse).** La question 2 établit que la limite est $\dfrac13$, et non $\dfrac12$.
- **Proposition 5 (vraie).** Puisque la suite est décroissante, pour tout $n\geqslant 1$, $u_n\leqslant u_1=1$. On peut aussi le vérifier directement : $u_n\leqslant 1\iff 2n^2+3n+1\leqslant 6n^2\iff 4n^2-3n-1\geqslant 0\iff (4n+1)(n-1)\geqslant 0$, ce qui est vrai pour $n\geqslant 1$.

Les propositions vraies sont donc les propositions 1, 3 et 5 (indices $0$, $2$ et $4$).`,
          skills: ["Monotonie", "Encadrement", "Limite", "Multi"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Suite homographique et limite de n·u_n",
      statement: r`On considère la suite $(u_n)$ définie par
$$u_0=1 \qquad \text{et, pour tout entier naturel } n, \qquad u_{n+1}=\frac{2u_n}{4-u_n}.$$
La fonction associée est $f(x)=\dfrac{2x}{4-x}$. On admet que $u_n\neq 4$ pour tout entier naturel $n$ et que la suite est bien définie. L'objectif est de trouver une expression explicite de $u_n$, puis d'étudier sa limite et celle de la suite $(n\,u_n)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $u_1$ et $u_2$ sous forme de fractions irréductibles, puis donner la valeur exacte de $u_2$.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.5,
          solution: r`Calculons les premiers termes :
$$u_1=\frac{2u_0}{4-u_0}=\frac{2\times 1}{4-1}=\frac23.$$
Puis
$$u_2=\frac{2u_1}{4-u_1}=\frac{2\times\frac23}{4-\frac23}=\frac{\frac43}{\frac{10}{3}}=\frac{4}{10}=\frac25.$$
Les fractions $\dfrac23$ et $\dfrac25$ sont irréductibles. On a donc
$$u_2=\frac25=0{,}4.$$
On observe que $u_0=1>u_1=\dfrac23>u_2=\dfrac25$ : la suite semble décroissante et positive, ce que la question suivante va confirmer.`,
          skills: ["Suite récurrente", "Calcul de termes", "Fractions"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $v_n=\dfrac{u_n}{u_n-2}$. Montrer que la suite $(v_n)$ est géométrique de raison $\dfrac12$ et préciser $v_0$. En déduire que pour tout entier naturel $n$,
$$u_n=\frac{2}{2^n+1}.$$
Donner l'expression de $u_n$ en fonction de $n$ (on écrira la variable $n$ dans la réponse).`,
          answer: { type: "expression", expected: "2/(2^n+1)", variable: "n" },
          points: 2,
          solution: r`Commençons par noter que $u_n\neq 2$ pour tout $n$ : en effet, si $u_n=2$, alors $u_{n+1}=\dfrac{4}{2}=2$ et par récurrence descendante on aurait $u_0=2$, ce qui est faux. La suite $(v_n)$ est donc bien définie.

Calculons $v_{n+1}$ :
$$u_{n+1}-2=\frac{2u_n}{4-u_n}-2=\frac{2u_n-2(4-u_n)}{4-u_n}=\frac{2u_n-8+2u_n}{4-u_n}=\frac{4u_n-8}{4-u_n}=\frac{4(u_n-2)}{4-u_n}.$$
D'autre part,
$$v_{n+1}=\frac{u_{n+1}}{u_{n+1}-2}=\frac{\frac{2u_n}{4-u_n}}{\frac{4(u_n-2)}{4-u_n}}=\frac{2u_n}{4(u_n-2)}=\frac12\cdot\frac{u_n}{u_n-2}=\frac12\,v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q=\dfrac12$, avec pour premier terme
$$v_0=\frac{u_0}{u_0-2}=\frac{1}{1-2}=-1.$$
Ainsi, pour tout entier naturel $n$,
$$v_n=v_0\,q^n=-\left(\frac12\right)^n=-\frac{1}{2^n}.$$
Exprimons maintenant $u_n$ en fonction de $v_n$. De $v_n=\dfrac{u_n}{u_n-2}$, on tire
$$v_n(u_n-2)=u_n\iff u_nv_n-2v_n=u_n\iff u_n(v_n-1)=2v_n,$$
d'où, comme $v_n\neq 1$ (car $v_n\leqslant 0$),
$$u_n=\frac{2v_n}{v_n-1}=\frac{2\left(-\frac{1}{2^n}\right)}{-\frac{1}{2^n}-1}=\frac{\frac{2}{2^n}}{1+\frac{1}{2^n}}=\frac{2}{2^n+1}.$$
Contrôle : $u_0=\dfrac{2}{1+1}=1$, $u_1=\dfrac{2}{2+1}=\dfrac23$, $u_2=\dfrac{2}{5}$. L'expression demandée est
$$u_n=\frac{2}{2^n+1}.$$`,
          skills: ["Suite homographique", "Suite géométrique", "Suite auxiliaire", "Expression"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`À l'aide de l'expression de $u_n$ obtenue à la question précédente, déterminer $\displaystyle\lim_{n\to+\infty}u_n$ et $\displaystyle\lim_{n\to+\infty}n\,u_n$. (On pourra utiliser l'inégalité $2^n\geqslant n^2$ pour tout entier $n\geqslant 4$.) Donner la valeur de $\displaystyle\lim_{n\to+\infty}n\,u_n$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$, on a $u_n=\dfrac{2}{2^n+1}$. Comme $2^n\to+\infty$ lorsque $n\to+\infty$, le dénominateur tend vers $+\infty$, donc
$$\lim_{n\to+\infty}u_n=0.$$

Étudions $n\,u_n=\dfrac{2n}{2^n+1}$. Pour tout entier $n\geqslant 4$, on sait que $2^n\geqslant n^2$ (démonstration rapide par récurrence : c'est vrai pour $n=4$, car $16=16$ ; si $2^n\geqslant n^2$, alors $2^{n+1}\geqslant 2n^2\geqslant (n+1)^2$ pour $n\geqslant 4$, car $2n^2-(n+1)^2=n^2-2n-1>0$). Par conséquent, pour $n\geqslant 4$,
$$0\leqslant n\,u_n=\frac{2n}{2^n+1}\leqslant\frac{2n}{2^n}\leqslant\frac{2n}{n^2}=\frac2n.$$
Or $\dfrac2n\to 0$ lorsque $n\to+\infty$. Le théorème des gendarmes donne donc
$$\lim_{n\to+\infty}n\,u_n=0.$$
Ainsi, alors que $u_n$ et $n$ sont de signes simples, le produit $n\,u_n$ tend vers $0$ : la décroissance exponentielle de $u_n$ l'emporte sur la croissance de $n$. La valeur demandée est
$$0.$$`,
          skills: ["Limite de suite", "Théorème des gendarmes", "Comparaison", "Croissances comparées"],
        },
      ],
    },
  ],
};

export default exam;
