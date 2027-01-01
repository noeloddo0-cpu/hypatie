import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques n°5.
 * Défi : logique et conditions, algorithme de puissance rapide (invariant,
 * terminaison, complexité), méthode de Newton et majorations, Monte-Carlo
 * pour estimer pi avec une question « Pour aller plus loin ».
 */
const exam: Exam = {
  id: "llg-tle-logique-algorithmique-5",
  levelId: "terminale",
  chapterId: "tle-logique-algorithmique",
  title:
    "Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : logique et conditions, algorithme de puissance rapide (invariant, terminaison, complexité), méthode de Newton pour la racine carrée de 2 avec majorations, estimation de pi par Monte-Carlo et une question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logique",
    "Puissance rapide",
    "Invariant",
    "Complexité",
    "Newton",
    "Monte-Carlo",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Logique, implication et conditions",
      statement: r`Dans cet exercice, $P$ et $Q$ désignent des propositions. On rappelle que :
- l'implication $P\Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ est fausse ;
- la contraposée de $P\Rightarrow Q$ est $\neg Q\Rightarrow\neg P$ et a la même valeur de vérité que $P\Rightarrow Q$ ;
- la réciproque de $P\Rightarrow Q$ est $Q\Rightarrow P$ ;
- une condition est dite nécessaire et suffisante lorsqu'elle est à la fois nécessaire et suffisante, c'est-à-dire lorsqu'elle équivaut à la propriété considérée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie quelles que soient les propositions $P$ et $Q$ ?`,
          options: [
            r`La négation de $P\Rightarrow Q$ est $\neg P\Rightarrow\neg Q$.`,
            r`La réciproque de la contraposée de $P\Rightarrow Q$ est $\neg P\Rightarrow\neg Q$.`,
            r`Les implications $P\Rightarrow Q$ et $Q\Rightarrow P$ ont toujours la même valeur de vérité.`,
            r`La contraposée de $Q\Rightarrow P$ est $P\Rightarrow\neg Q$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** La négation de $P\Rightarrow Q$ est $P\land\neg Q$ (l'implication est fausse exactement lorsque $P$ est vraie et $Q$ fausse). Ce n'est pas $\neg P\Rightarrow\neg Q$. Par exemple, avec $P$ vraie et $Q$ fausse : $P\Rightarrow Q$ est fausse, tandis que $\neg P\Rightarrow\neg Q$ s'écrit « faux $\Rightarrow$ vrai », qui est vraie. Les deux propositions n'ont pas la même valeur de vérité. Fausse.

- **Affirmation 2.** La contraposée de $P\Rightarrow Q$ est $\neg Q\Rightarrow\neg P$. Sa réciproque s'obtient en échangeant les deux membres : c'est $\neg P\Rightarrow\neg Q$. Vraie.

- **Affirmation 3.** $Q\Rightarrow P$ est la réciproque de $P\Rightarrow Q$ ; elle n'a pas toujours la même valeur de vérité. Avec $P$ vraie et $Q$ fausse : $P\Rightarrow Q$ est fausse alors que $Q\Rightarrow P$ s'écrit « faux $\Rightarrow$ vrai », qui est vraie. Fausse.

- **Affirmation 4.** La contraposée de $Q\Rightarrow P$ est $\neg P\Rightarrow\neg Q$ (et non $P\Rightarrow\neg Q$). Fausse.

La bonne réponse est donc l'affirmation 2 (indice 1).`,
          skills: ["Implication", "Contraposée", "Réciproque", "Négation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Lesquelles des cinq propositions suivantes sont vraies ?`,
          options: [
            r`Pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair.`,
            r`Pour tout entier $n$, si $n$ est divisible par $6$, alors $n^2$ est divisible par $36$.`,
            r`Pour tout réel $x$, si $x^2\geqslant 4$, alors $x\geqslant 2$.`,
            r`Pour tous réels $a$ et $b$, si $a^2=b^2$, alors $a=b$.`,
            r`Pour tout entier $n$, si $n$ est multiple de $3$, alors $n+2$ n'est pas multiple de $3$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Examinons chaque proposition.

- **Proposition 1.** Démontrons-la par contraposée. Si $n$ est impair, écrivons $n=2k+1$ avec $k\in\mathbb{Z}$. Alors
$$n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1$$
est impair. La contraposée de « $n$ impair $\Rightarrow n^2$ impair » est « $n^2$ pair $\Rightarrow n$ pair » : la proposition est donc vraie.

- **Proposition 2.** Si $n$ est divisible par $6$, écrivons $n=6k$ avec $k\in\mathbb{Z}$. Alors
$$n^2=36k^2,$$
qui est bien divisible par $36$. Vraie.

- **Proposition 3.** Elle est fausse : pour $x=-3$, on a $x^2=9\geqslant 4$ mais $x=-3$ n'est pas supérieur ou égal à $2$. Le réel $-3$ est un contre-exemple. Fausse.

- **Proposition 4.** Elle est fausse : pour $a=1$ et $b=-1$, on a $a^2=b^2=1$ mais $a\neq b$. Fausse.

- **Proposition 5.** Si $n$ est multiple de $3$, écrivons $n=3k$. Alors
$$n+2=3k+2=3(k+1)-1.$$
Supposons que $n+2$ soit aussi multiple de $3$ : alors $3$ diviserait la différence $(n+2)-n=2$, ce qui est impossible. Donc $n+2$ n'est pas multiple de $3$. Vraie.

Les propositions vraies sont donc les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Implication", "Contraposée", "Contre-exemple", "Divisibilité", "Parité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien y a-t-il d'entiers $n$ tels que $1\leqslant n\leqslant 80$ et pour lesquels l'implication « $n$ est divisible par $4\Rightarrow n$ est divisible par $8$ ou $n$ est impair » est vraie ?`,
          answer: { type: "numeric", value: 70, tolerance: 0 },
          points: 1.25,
          solution: r`Notons $P(n)$ : « $n$ est divisible par $4$ » et $Q(n)$ : « $n$ est divisible par $8$ ou $n$ est impair ». L'implication $P(n)\Rightarrow Q(n)$ est fausse si et seulement si $P(n)$ est vraie et $Q(n)$ fausse.

La négation de $Q(n)$ est, par la loi de De Morgan : « $n$ n'est pas divisible par $8$ **et** $n$ n'est pas impair », c'est-à-dire « $n$ n'est pas divisible par $8$ et $n$ est pair ». L'implication est donc fausse lorsque $n$ est divisible par $4$, n'est pas divisible par $8$ et est pair.

Comme $n$ est divisible par $4$, il est déjà pair ; écrivons $n=4k$ avec $1\leqslant k\leqslant 20$. Alors $n$ est divisible par $8$ si et seulement si $4k$ est divisible par $8$, c'est-à-dire si et seulement si $k$ est pair. L'implication est donc fausse exactement lorsque $n=4k$ avec $k$ impair. Les entiers $k$ impairs de $1$ à $20$ sont
$$1,\ 3,\ 5,\ 7,\ 9,\ 11,\ 13,\ 15,\ 17,\ 19,$$
soit $10$ valeurs. Il y a donc $10$ entiers $n$ pour lesquels l'implication est fausse, et
$$80-10=70$$
entiers pour lesquels elle est vraie.

Vérifions sur un exemple : pour $n=4$, l'implication s'écrit « $4$ divisible par $4\Rightarrow 4$ divisible par $8$ ou $4$ impair ». L'antécédent est vrai et le conséquent est faux, donc l'implication est fausse ; $n=4=4\times 1$ correspond bien à $k=1$ impair. Pour $n=8$, le conséquent est vrai (divisible par $8$) et l'implication est vraie. La réponse est donc $70$.`,
          skills: ["Implication", "Lois de De Morgan", "Divisibilité", "Comptage"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $a$ un réel. Pour que la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+ax+1$ soit strictement positive sur $\mathbb{R}$, il faut et il suffit que :`,
          options: [
            r`$a\in[-2\,;\,2]$`,
            r`$a\in]-2\,;\,2[$`,
            r`$a\in]-\infty\,;\,-2[\cup]2\,;\,+\infty[$`,
            r`$a=0$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`La fonction $f$ est un trinôme du second degré de coefficient dominant $1>0$ ; elle tend donc vers $+\infty$ en $-\infty$ et en $+\infty$. Cherchons une condition nécessaire et suffisante pour que $f(x)>0$ pour tout réel $x$.

**Condition nécessaire.** Si $f(x)>0$ pour tout $x\in\mathbb{R}$, alors $f$ ne s'annule jamais, donc l'équation $x^2+ax+1=0$ n'a pas de solution réelle. Son discriminant $\Delta=a^2-4$ doit donc être strictement négatif :
$$a^2-4<0\iff a^2<4\iff -2<a<2.$$

**Condition suffisante.** Si $-2<a<2$, alors $\Delta=a^2-4<0$. Comme le coefficient dominant est positif, le trinôme est du signe contraire de $\Delta$ à l'extérieur des racines ; n'ayant pas de racine réelle, il garde le signe de son coefficient dominant : $f(x)>0$ pour tout $x\in\mathbb{R}$. (On peut aussi écrire $f(x)=\left(x+\dfrac a2\right)^2+1-\dfrac{a^2}{4}$, quantité strictement positive car $1-\dfrac{a^2}{4}>0$.)

Ainsi, la condition nécessaire et suffisante est $a\in]-2\,;\,2[$ : c'est la proposition 2 (indice 1).

Examinons les autres propositions :
- la proposition 1 (indice 0) inclut $a=2$ et $a=-2$ : pour $a=2$, $f(x)=(x+1)^2$ s'annule en $-1$ et n'est pas strictement positive ; pour $a=-2$, $f(x)=(x-1)^2$ s'annule en $1$ ;
- la proposition 3 (indice 2) correspond à $\Delta>0$, cas où $f$ prend des valeurs négatives entre ses deux racines ;
- la proposition 4 (indice 3) : $a=0$ donne $f(x)=x^2+1>0$, donc la condition est suffisante, mais elle n'est pas nécessaire car $a=1$ convient aussi ($f(x)=x^2+x+1>0$ car $\Delta=-3<0$).

La bonne réponse est donc la proposition 2 (indice 1).`,
          skills: ["Condition nécessaire et suffisante", "Second degré", "Discriminant"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Algorithme de puissance rapide",
      statement: r`On considère la fonction Python suivante, où $x$ et $n$ sont des entiers naturels :
$$\begin{array}{l}
\texttt{def\ puissance(x,\ n):}\\
\texttt{\ \ \ \ r\ =\ 1}\\
\texttt{\ \ \ \ while\ n\ >\ 0:}\\
\texttt{\ \ \ \ \ \ \ \ if\ n\ \%\ 2\ ==\ 1:}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ r\ =\ r\ *\ x}\\
\texttt{\ \ \ \ \ \ \ \ x\ =\ x\ *\ x}\\
\texttt{\ \ \ \ \ \ \ \ n\ =\ n\ //\ 2}\\
\texttt{\ \ \ \ return\ r}
\end{array}$$
Elle repose sur l'idée « diviser pour régner » : lorsque $n$ est pair, $x^n=(x^2)^{n/2}$ ; lorsque $n$ est impair, $x^n=x\,(x^2)^{(n-1)/2}$, et l'on conserve dans $r$ le facteur $x$ mis de côté.

On dit qu'une quantité est un **invariant** de la boucle si sa valeur ne change pas au cours des itérations.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Que renvoie l'appel $\texttt{puissance(2,\ 10)}$ ?`,
          answer: { type: "numeric", value: 1024, tolerance: 0 },
          points: 1.25,
          solution: r`Déroulons la boucle $\texttt{while}$ avec $x=2$, $n=10$ et $r=1$. À chaque tour, on calcule d'abord $r$ si $n$ est impair, puis on remplace $x$ par $x^2$ et $n$ par $n//2$ (la division euclidienne de $n$ par $2$).

- Tour 1 : $n=10$ est pair, $r$ reste égal à $1$ ; $x$ devient $2^2=4$ et $n$ devient $10//2=5$.
- Tour 2 : $n=5$ est impair, $r$ devient $1\times 4=4$ ; $x$ devient $4^2=16$ et $n$ devient $5//2=2$.
- Tour 3 : $n=2$ est pair, $r$ reste égal à $4$ ; $x$ devient $16^2=256$ et $n$ devient $2//2=1$.
- Tour 4 : $n=1$ est impair, $r$ devient $4\times 256=1\,024$ ; $x$ devient $256^2=65\,536$ et $n$ devient $1//2=0$.
- Le test $n>0$ est faux : la boucle s'arrête.

La fonction renvoie donc
$$$\texttt{puissance(2,\ 10)}$=1\,024=2^{10}.$$
On vérifie que l'algorithme a calculé $2^{10}$ en seulement $4$ tours de boucle, au lieu de $10$ multiplications avec un calcul naïf.`,
          skills: ["Boucle while", "Lecture de code", "Invariant"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Combien d'itérations de la boucle $\texttt{while}$ l'appel $\texttt{puissance(3,\ 100)}$ effectue-t-il ?`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.25,
          solution: r`Le nombre de tours de boucle ne dépend que de $n=100$, puisque $n$ est remplacé par $n//2$ à chaque tour. Suivons les valeurs successives de $n$ :

- départ : $n=100$ ;
- après le tour 1 : $n=100//2=50$ ;
- après le tour 2 : $n=50//2=25$ ;
- après le tour 3 : $n=25//2=12$ ;
- après le tour 4 : $n=6$ ;
- après le tour 5 : $n=3$ ;
- après le tour 6 : $n=1$ ;
- après le tour 7 : $n=0$, la boucle s'arrête.

L'appel $\texttt{puissance(3,\ 100)}$ effectue donc
$$7$$
itérations de la boucle $\texttt{while}$.

On retrouve la formule générale : le nombre d'itérations vaut $\lfloor\log_2 n\rfloor+1$ pour $n\geqslant 1$. Ici $\log_2 100\approx 6{,}64$, donc $\lfloor\log_2 100\rfloor+1=6+1=7$. La valeur de $x$ (ici $3$) n'influence pas le nombre d'itérations.`,
          skills: ["Boucle while", "Complexité", "Puissances de 2"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes sur l'algorithme de puissance rapide, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n\geqslant 0$, la boucle s'arrête : lorsque $n>0$, l'entier $n$ est remplacé par $n//2$, qui est strictement inférieur à $n$.`,
            r`À chaque passage au début de la boucle $\texttt{while}$, la quantité $r\times x^n$ reste égale à sa valeur initiale $a^N$, où $x=a$ et $n=N$ sont les valeurs de départ.`,
            r`Pour $n\geqslant 1$, le nombre d'itérations de la boucle est au plus $\lfloor\log_2 n\rfloor+1$.`,
            r`L'algorithme comporte une division par zéro lorsque $x=0$ et $n=0$.`,
            r`L'algorithme calcule $x^n$ en $O(n)$ multiplications dans le pire des cas.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1 (terminaison).** Si $n>0$, alors $0\leqslant n//2=\lfloor n/2\rfloor<n$ : en effet, $n/2<n$ et le plus grand entier inférieur ou égal à $n/2$ est encore strictement inférieur à $n$ (pour $n=1$, $n//2=0<1$). La variable $n$ est un entier naturel qui diminue strictement à chaque tour de boucle ; elle ne peut donc prendre qu'un nombre fini de valeurs avant d'atteindre $0$, où la condition $n>0$ devient fausse. La boucle s'arrête. Vraie.

- **Affirmation 2 (invariant).** Notons $r_k$, $x_k$, $n_k$ les valeurs au début du tour $k$. Initialement, $r_0=1$, $x_0=a$, $n_0=N$, donc $r_0x_0^{n_0}=a^N$. Supposons $r_kx_k^{n_k}=a^N$.
  - Si $n_k$ est pair : $r_{k+1}=r_k$, $x_{k+1}=x_k^2$, $n_{k+1}=n_k/2$, donc
  $$r_{k+1}x_{k+1}^{n_{k+1}}=r_k\left(x_k^2\right)^{n_k/2}=r_kx_k^{n_k}=a^N.$$
  - Si $n_k$ est impair : $r_{k+1}=r_kx_k$, $x_{k+1}=x_k^2$, $n_{k+1}=(n_k-1)/2$, donc
  $$r_{k+1}x_{k+1}^{n_{k+1}}=r_kx_k\left(x_k^2\right)^{(n_k-1)/2}=r_kx_k^{1+n_k-1}=r_kx_k^{n_k}=a^N.$$
  L'invariant est donc conservé à chaque tour. À la sortie de la boucle, $n=0$, donc $r\times x^0=r=a^N$ : l'algorithme renvoie bien $a^N$. Vraie.

- **Affirmation 3 (nombre d'itérations).** Montrons par récurrence que, après $k$ tours, $n_k=\left\lfloor\dfrac{N}{2^k}\right\rfloor$. C'est vrai pour $k=0$. Si c'est vrai au rang $k$, alors
$$n_{k+1}=\left\lfloor\frac{n_k}{2}\right\rfloor=\left\lfloor\frac{\lfloor N/2^k\rfloor}{2}\right\rfloor=\left\lfloor\frac{N}{2^{k+1}}\right\rfloor.$$
La boucle s'arrête dès que $n_k=0$, c'est-à-dire $N<2^k$. Le plus petit entier $k$ tel que $2^k>N$ est $\lfloor\log_2 N\rfloor+1$ : en effet, si $m=\lfloor\log_2 N\rfloor$, alors $2^m\leqslant N<2^{m+1}$, donc $k=m+1$. Le nombre d'itérations vaut donc exactement $\lfloor\log_2 N\rfloor+1$, et en particulier est au plus cette valeur. Vraie.

- **Affirmation 4.** Aucune division par zéro n'est possible : la seule division est $n//2$, c'est-à-dire une division euclidienne par l'entier $2$, jamais nul. De plus, lorsque $x=0$ et $n=0$, la condition $n>0$ est fausse et la boucle n'est pas exécutée. Fausse.

- **Affirmation 5.** À chaque tour, l'algorithme effectue une ou deux multiplications (au plus : $r*x$ et $x*x$) et une division euclidienne par $2$. Le nombre de tours est $\lfloor\log_2 n\rfloor+1$, donc le nombre de multiplications est lui aussi de l'ordre de $\log_2 n$ : la complexité est $O(\log n)$, et non $O(n)$. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Invariant de boucle", "Terminaison", "Complexité", "Récurrence"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Que renvoie l'appel $\texttt{puissance(0,\ 0)}$ ?`,
          options: [
            r`$0$`,
            r`$1$`,
            r`Une erreur est levée, car $0^0$ n'est pas défini en Python.`,
            r`Le programme ne se termine pas.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`C'est un cas limite qu'il faut traiter avec soin. Avec $x=0$ et $n=0$, la condition de la boucle $\texttt{while\ n\ >\ 0}$ est $0>0$, qui est fausse dès le départ. Le corps de la boucle n'est donc jamais exécuté et la fonction renvoie la valeur initiale de $r$, c'est-à-dire
$$$\texttt{puissance(0,\ 0)}$=1.$$

La réponse est donc la proposition 2 (indice 1).

Examinons les autres propositions :
- la proposition 1 (indice 0) serait la valeur renvoyée pour $x=0$ et $n>0$ : par exemple, pour $n=1$, on a $r=1\times 0=0$, puis $n=0$ et la fonction renvoie $0$ ; mais pour $n=0$, la boucle ne s'exécute pas et $r$ reste égal à $1$ ;
- la proposition 3 (indice 2) est fausse : le programme n'effectue aucun calcul de puissance explicite et ne divise jamais par $x$ ; la seule division est $n//2$, division par $2$ ; en Python, l'expression $0**0$ vaut d'ailleurs $1$ ;
- la proposition 4 (indice 3) est fausse : la condition du $\texttt{while}$ est fausse immédiatement, donc la boucle ne s'exécute pas et le programme se termine.

On retiendra que l'algorithme renvoie $0$ lorsque $x=0$ et $n\geqslant 1$, et $1$ lorsque $n=0$ (quel que soit $x$), ce qui prolonge la convention $a^0=1$.`,
          skills: ["Cas limite", "Boucle while", "Lecture de code"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Méthode de Newton et majorations",
      statement: r`**Partie A — Méthode de Newton.** Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=x^2-2,\qquad f'(x)=2x.$$
La méthode de Newton, à partir de $x_0=2$, définit une suite $(x_n)$ par
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}\qquad\text{pour tout }n\in\mathbb{N}.$$
Ainsi, pour tout $n\in\mathbb{N}$,
$$x_{n+1}=\frac12\left(x_n+\frac{2}{x_n}\right).$$
On admet que la suite $(x_n)$ converge vers $\sqrt2$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Calculer $x_1$ puis $x_2$. Donner $x_2$ sous forme de fraction irréductible ou une valeur approchée à $10^{-3}$ près.`,
          answer: { type: "numeric", value: 17 / 12 },
          points: 1.5,
          solution: r`La relation de récurrence est $x_{n+1}=\dfrac12\left(x_n+\dfrac{2}{x_n}\right)$ avec $x_0=2$.

**Calcul de $x_1$.** Avec $x_0=2$ :
$$x_1=\frac12\left(2+\frac{2}{2}\right)=\frac12(2+1)=\frac32=1{,}5.$$

**Calcul de $x_2$.** Avec $x_1=\dfrac32$ :
$$x_2=\frac12\left(\frac32+\frac{2}{3/2}\right)=\frac12\left(\frac32+\frac43\right)=\frac12\left(\frac{9}{6}+\frac{8}{6}\right)=\frac12\times\frac{17}{6}=\frac{17}{12}.$$
Or
$$x_2=\frac{17}{12}=1{,}416\,666\ldots\approx 1{,}417\quad\text{(arrondi à }10^{-3}\text{ près).}$$
La fraction $\dfrac{17}{12}$ est irréductible car $17$ est premier et ne divise pas $12$.

Vérifions la cohérence : $\sqrt2\approx 1{,}414\,213\,6$ et $x_2\approx 1{,}416\,7$ : l'erreur est déjà inférieure à $3\times 10^{-3}$, alors que $x_1=1{,}5$ avait une erreur d'environ $0{,}086$.`,
          skills: ["Méthode de Newton", "Suites", "Calcul fractionnaire", "Arrondi"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Lesquelles des cinq affirmations suivantes concernant la suite $(x_n)$ sont vraies ?`,
          options: [
            r`Pour tout $n\in\mathbb{N}$, $x_n\geqslant\sqrt2$.`,
            r`La suite $(x_n)$ est décroissante.`,
            r`Pour tout $n\in\mathbb{N}$, $x_{n+1}-\sqrt2=\dfrac{(x_n-\sqrt2)^2}{2x_n}$.`,
            r`La convergence est linéaire : l'erreur est à peu près divisée par un même facteur à chaque étape.`,
            r`L'erreur $x_n-\sqrt2$ est de l'ordre de $\dfrac{1}{n}$ lorsque $n$ grandit.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.75,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Montrons par récurrence que $x_n>0$ et $x_n\geqslant\sqrt2$ pour tout $n$. Initialement $x_0=2\geqslant\sqrt2>0$. Si $x_n>0$, alors $x_{n+1}=\dfrac12\left(x_n+\dfrac{2}{x_n}\right)>0$. De plus, d'après l'inégalité arithmético-géométrique appliquée aux réels strictement positifs $x_n$ et $\dfrac{2}{x_n}$ :
$$x_{n+1}=\frac12\left(x_n+\frac{2}{x_n}\right)\geqslant\sqrt{x_n\times\frac{2}{x_n}}=\sqrt2.$$
La propriété est donc vraie pour tout $n$. (On peut aussi utiliser la formule de l'affirmation 3, qui donne directement $x_{n+1}-\sqrt2\geqslant 0$.) Vraie.

- **Affirmation 2.** Pour tout $n$,
$$x_{n+1}-x_n=\frac12\left(x_n+\frac{2}{x_n}\right)-x_n=\frac12\left(\frac{2}{x_n}-x_n\right)=\frac{2-x_n^2}{2x_n}.$$
Or $x_n\geqslant\sqrt2$, donc $x_n^2\geqslant 2$ et $2-x_n^2\leqslant 0$ ; comme $x_n>0$, on obtient $x_{n+1}-x_n\leqslant 0$. La suite $(x_n)$ est décroissante. Comme elle est minorée par $\sqrt2$, elle converge ; sa limite $\ell$ vérifie $\ell=\dfrac12\left(\ell+\dfrac{2}{\ell}\right)$, d'où $\ell^2=2$ et $\ell=\sqrt2$ (car $\ell>0$). Vraie.

- **Affirmation 3.** Développons le second membre :
$$\frac{(x_n-\sqrt2)^2}{2x_n}=\frac{x_n^2-2\sqrt2\,x_n+2}{2x_n}=\frac{x_n}{2}+\frac{1}{x_n}-\sqrt2=\frac12\left(x_n+\frac{2}{x_n}\right)-\sqrt2=x_{n+1}-\sqrt2.$$
L'égalité est vraie pour tout $n$ (avec $x_n\neq 0$). Vraie.

- **Affirmation 4.** La relation précédente s'écrit, en posant $\varepsilon_n=x_n-\sqrt2\geqslant 0$ :
$$\varepsilon_{n+1}=\frac{\varepsilon_n^2}{2x_n}\leqslant\frac{\varepsilon_n^2}{2\sqrt2}.$$
L'erreur est donc à peu près **élevée au carré** à chaque étape : c'est une convergence quadratique, et non linéaire. Concrètement, le nombre de décimales exactes double à peu près à chaque itération. Fausse.

- **Affirmation 5.** La convergence quadratique est beaucoup plus rapide que $1/n$. Les premières valeurs le montrent :
$$\varepsilon_0\approx 0{,}586,\qquad \varepsilon_1\approx 0{,}086,\qquad \varepsilon_2\approx 2{,}45\times 10^{-3},\qquad \varepsilon_3\approx 2{,}12\times 10^{-6}.$$
L'erreur devient bien plus petite que $1/n$ (déjà pour $n=3$, $1/n\approx 0{,}333$). Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Méthode de Newton", "Majoration", "Convergence quadratique", "Inégalité arithmético-géométrique"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Quel est le plus petit entier $n$ tel que $x_n-\sqrt2\leqslant 10^{-4}$ ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les premiers termes de la suite et leur écart à $\sqrt2\approx 1{,}414\,213\,562$.

- $x_0=2$, donc $x_0-\sqrt2\approx 0{,}585\,8>10^{-4}$.
- $x_1=\dfrac32=1{,}5$, donc $x_1-\sqrt2\approx 0{,}085\,8>10^{-4}$.
- $x_2=\dfrac{17}{12}\approx 1{,}416\,667$, donc
$$x_2-\sqrt2\approx 0{,}002\,453>10^{-4}.$$
- Calculons $x_3$ :
$$x_3=\frac12\left(x_2+\frac{2}{x_2}\right)=\frac12\left(\frac{17}{12}+\frac{24}{17}\right)=\frac12\left(\frac{289}{204}+\frac{288}{204}\right)=\frac{577}{408}\approx 1{,}414\,215\,686.$$
Ainsi,
$$x_3-\sqrt2\approx 0{,}000\,002\,124=2{,}124\times 10^{-6}\leqslant 10^{-4}.$$

On peut aussi majorer sans calculer précisément $x_3$ : d'après l'égalité de la question précédente,
$$x_3-\sqrt2=\frac{(x_2-\sqrt2)^2}{2x_2}\leqslant\frac{(0{,}002\,46)^2}{2\sqrt2}\approx 2{,}14\times 10^{-6}<10^{-4}.$$
Le plus petit entier $n$ tel que $x_n-\sqrt2\leqslant 10^{-4}$ est donc
$$n=3.$$
En seulement trois itérations, la méthode de Newton fournit une approximation de $\sqrt2$ avec plus de cinq décimales exactes.`,
          skills: ["Méthode de Newton", "Majoration", "Convergence quadratique"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Estimation de pi par la méthode de Monte-Carlo",
      statement: r`On veut estimer le nombre $\pi$ par la méthode de Monte-Carlo. On tire $n$ points $(X_1,Y_1),\ldots,(X_n,Y_n)$ indépendants, où les $2n$ coordonnées sont des variables aléatoires indépendantes de loi uniforme sur $[0\,;\,1]$ (simulées par $\texttt{random.random()}$). Pour chaque point, on pose $D_i=1$ si $X_i^2+Y_i^2\leqslant 1$ et $D_i=0$ sinon. La fréquence
$$M_n=\frac{D_1+\cdots+D_n}{n}$$
estime $p=P(X^2+Y^2\leqslant 1)$, et $4M_n$ est une estimation de $\pi$.

On considère la fonction Python ci-dessous, qui calcule $4M_n$ à partir d'une liste de points :
$$\begin{array}{l}
\texttt{def\ estimation(points):}\\
\texttt{\ \ \ \ s\ =\ 0}\\
\texttt{\ \ \ \ for\ (x,\ y)\ in\ points:}\\
\texttt{\ \ \ \ \ \ \ \ if\ x*x\ +\ y*y\ <=\ 1:}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ s\ =\ s\ +\ 1}\\
\texttt{\ \ \ \ return\ 4\ *\ s\ /\ len(points)}
\end{array}$$
On dispose de la liste de cinq points $\texttt{points\ =\ [(0.1,\ 0.2),\ (0.6,\ 0.7),\ (0.7,\ 0.7),\ (0.9,\ 0.1),\ (0.5,\ 0.9)]}$.

On rappelle l'inégalité de concentration : si $Z_1,\ldots,Z_n$ sont des variables aléatoires indépendantes de même loi, d'espérance $\mu$ et de variance $v$, et $M_n=\dfrac{Z_1+\cdots+Z_n}{n}$, alors pour tout $\delta>0$,
$$P\left(\left|M_n-\mu\right|\geqslant\delta\right)\leqslant\frac{v}{n\,\delta^2}.$$`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Dans le modèle de l'énoncé, combien vaut $p=P\left(X^2+Y^2\leqslant 1\right)$ pour un point $(X,Y)$ tiré uniformément dans $[0\,;\,1]^2$ ? Donner la valeur exacte.`,
          answer: { type: "expression", expected: "pi/4", variable: "x" },
          points: 0.5,
          solution: r`Les variables $X$ et $Y$ sont indépendantes de loi uniforme sur $[0\,;\,1]$. La densité du couple $(X,Y)$ vaut donc $1$ sur le carré $[0\,;\,1]^2$ (qui est d'aire $1$) et $0$ ailleurs.

La probabilité $P(X^2+Y^2\leqslant 1)$ est l'aire de la partie du carré $[0\,;\,1]^2$ située à l'intérieur du disque de centre l'origine et de rayon $1$ :
$$p=\iint_{[0,1]^2}\mathbf{1}_{x^2+y^2\leqslant 1}\,dx\,dy.$$
Or, dans le carré $[0\,;\,1]^2$, la condition $x^2+y^2\leqslant 1$ décrit exactement le quart du disque unité (les coordonnées $x$ et $y$ sont positives). L'aire d'un disque de rayon $1$ vaut $\pi\times 1^2=\pi$, donc l'aire du quart de disque vaut
$$p=\frac{\pi}{4}.$$
Ainsi,
$$p=\frac{\pi}{4}\approx 0{,}785\,398.$$
Comme $E(M_n)=p$, on a $E(4M_n)=4p=\pi$ : l'estimateur $4M_n$ est sans biais pour $\pi$. C'est la formule attendue (toute expression équivalente, comme $\texttt{pi/4}$, est acceptée).`,
          skills: ["Monte-Carlo", "Probabilité géométrique", "Loi uniforme", "Aire"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Que renvoie l'appel $\texttt{estimation(points)}$ pour la liste de cinq points de l'énoncé ?`,
          answer: { type: "numeric", value: 3.2 },
          points: 0.75,
          solution: r`La fonction parcourt la liste des points et incrémente le compteur $s$ à chaque fois que $x^2+y^2\leqslant 1$. Testons chacun des cinq points :

- $(0{,}1\,;\,0{,}2)$ : $0{,}1^2+0{,}2^2=0{,}01+0{,}04=0{,}05\leqslant 1$, donc $s=1$ ;
- $(0{,}6\,;\,0{,}7)$ : $0{,}6^2+0{,}7^2=0{,}36+0{,}49=0{,}85\leqslant 1$, donc $s=2$ ;
- $(0{,}7\,;\,0{,}7)$ : $0{,}7^2+0{,}7^2=0{,}49+0{,}49=0{,}98\leqslant 1$, donc $s=3$ ;
- $(0{,}9\,;\,0{,}1)$ : $0{,}9^2+0{,}1^2=0{,}81+0{,}01=0{,}82\leqslant 1$, donc $s=4$ ;
- $(0{,}5\,;\,0{,}9)$ : $0{,}5^2+0{,}9^2=0{,}25+0{,}81=1{,}06>1$, donc $s$ reste égal à $4$.

La liste comporte $5$ points, donc $\texttt{len(points)}$ vaut $5$. La fonction renvoie
$$4\times\frac{4}{5}=\frac{16}{5}=3{,}2.$$
Cette valeur est l'estimation de $\pi$ associée à cet échantillon de cinq points ; elle est assez éloignée de $\pi\approx 3{,}1416$, ce qui est normal avec un si petit nombre de tirages.`,
          skills: ["Listes", "Boucle for", "Lecture de code", "Test d'appartenance"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes sur l'estimateur $M_n$, lesquelles sont vraies ?`,
          options: [
            r`$M_n$ est un estimateur sans biais de $p=\dfrac{\pi}{4}$ : $E(M_n)=p$.`,
            r`$V(M_n)=\dfrac{p(1-p)}{n}$, donc l'écart type de l'erreur $M_n-p$ vaut $\sqrt{\dfrac{p(1-p)}{n}}$.`,
            r`Pour diviser l'écart type de l'erreur par $2$, il faut multiplier le nombre de simulations par $2$.`,
            r`La quantité $4M_n$ prend ses valeurs dans $[0\,;\,4]$ et converge vers $\pi$ lorsque $n$ tend vers l'infini.`,
            r`La méthode de Monte-Carlo fournit une erreur déterministe majorée par $\dfrac{4}{n}$ pour tout $n$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.25,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Chaque $D_i$ est une variable de Bernoulli de paramètre $p=P(X_i^2+Y_i^2\leqslant 1)$ : elle vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$. Donc $E(D_i)=p$. Par linéarité de l'espérance,
$$E(M_n)=\frac{1}{n}\big(E(D_1)+\cdots+E(D_n)\big)=\frac{1}{n}\times np=p.$$
L'estimateur est sans biais. Vraie.

- **Affirmation 2.** Pour une variable de Bernoulli de paramètre $p$, on a $V(D_i)=E(D_i^2)-\big(E(D_i)\big)^2=p-p^2=p(1-p)$ (car $D_i^2=D_i$). Les variables $D_1,\ldots,D_n$ sont indépendantes, donc les variances s'ajoutent :
$$V(M_n)=\frac{1}{n^2}\big(V(D_1)+\cdots+V(D_n)\big)=\frac{1}{n^2}\times np(1-p)=\frac{p(1-p)}{n}.$$
L'écart type de $M_n-p$ est alors $\sqrt{\dfrac{p(1-p)}{n}}$. Vraie.

- **Affirmation 3.** L'écart type de l'erreur vaut $\sigma/\sqrt n$ avec $\sigma=\sqrt{p(1-p)}$. Pour qu'il soit divisé par $2$, il faut que $\sqrt n$ soit multiplié par $2$, c'est-à-dire que $n$ soit multiplié par $2^2=4$. Multiplier $n$ par $2$ ne divise l'écart type que par $\sqrt2\approx 1{,}41$. Fausse.

- **Affirmation 4.** Chaque $D_i$ appartient à $\{0\,;\,1\}$, donc $0\leqslant D_1+\cdots+D_n\leqslant n$ et $0\leqslant M_n\leqslant 1$, d'où $0\leqslant 4M_n\leqslant 4$. Lorsque $n$ tend vers l'infini, la loi des grands nombres assure que la fréquence $M_n$ converge vers $p=\dfrac{\pi}{4}$ ; par conséquent $4M_n$ converge vers $4p=\pi$. Vraie.

- **Affirmation 5.** L'erreur $M_n-p$ est aléatoire : elle dépend du tirage. Une majoration déterministe de la forme $\dfrac{4}{n}$ est fausse. Par exemple, pour $n=2$, si les deux points tirés sont en dehors du quart de disque (événement de probabilité $(1-p)^2>0$), alors $M_2=0$ et
$$\left|4M_2-\pi\right|=\pi\approx 3{,}14>2=\frac{4}{2}.$$
L'inégalité de concentration donne seulement un contrôle probabiliste, pour un $\delta$ fixé, et l'erreur typique est de l'ordre de $\dfrac{\sigma}{\sqrt n}$, bien plus lent que $\dfrac{1}{n}$. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Espérance", "Variance", "Loi des grands nombres", "Monte-Carlo"],
        },
        {
          id: "15",
          label: "4. Pour aller plus loin.",
          prompt: r`**Pour aller plus loin.** On souhaite que l'estimation $4M_n$ de $\pi$ vérifie $P\left(|4M_n-\pi|\geqslant 0{,}01\right)\leqslant 0{,}05$. En utilisant l'inégalité de concentration et la majoration $p(1-p)\leqslant\dfrac14$, déterminer le plus petit entier $n$ tel que le majorant obtenu pour cette probabilité soit inférieur ou égal à $0{,}05$.`,
          answer: { type: "numeric", value: 800000, tolerance: 0 },
          points: 1.5,
          solution: r`Les variables $D_1,\ldots,D_n$ sont indépendantes, de même loi de Bernoulli de paramètre $p=\dfrac{\pi}{4}$, d'espérance $p$ et de variance $p(1-p)$. La variable $M_n$ a donc pour espérance $p$ et pour variance
$$V(M_n)=\frac{p(1-p)}{n}.$$
La quantité $p(1-p)$ est majorée par $\dfrac14$ : en effet,
$$p(1-p)=\frac14-\left(p-\frac12\right)^2\leqslant\frac14.$$
On en déduit
$$V(M_n)\leqslant\frac{1}{4n}.$$

Exprimons l'événement qui intervient dans la probabilité demandée. On a
$$\left|4M_n-\pi\right|=\left|4M_n-4\times\frac{\pi}{4}\right|=4\left|M_n-p\right|.$$
Donc
$$\left|4M_n-\pi\right|\geqslant 0{,}01\iff 4\left|M_n-p\right|\geqslant 0{,}01\iff \left|M_n-p\right|\geqslant 0{,}0025.$$
L'inégalité de concentration appliquée avec $\delta=0{,}0025=2{,}5\times 10^{-3}$ donne
$$P\left(\left|4M_n-\pi\right|\geqslant 0{,}01\right)=P\left(\left|M_n-p\right|\geqslant 0{,}0025\right)\leqslant\frac{V(M_n)}{(0{,}0025)^2}\leqslant\frac{1}{4n\times(0{,}0025)^2}.$$
Or
$$4\times(0{,}0025)^2=4\times 6{,}25\times 10^{-6}=2{,}5\times 10^{-5}=\frac{1}{40\,000}.$$
Le majorant vaut donc
$$\frac{1}{4n\times(0{,}0025)^2}=\frac{40\,000}{n}.$$
On veut qu'il soit inférieur ou égal à $0{,}05=\dfrac{1}{20}$ :
$$\frac{40\,000}{n}\leqslant\frac{1}{20}\iff n\geqslant 40\,000\times 20=800\,000.$$
Le plus petit entier qui convient est donc
$$n=800\,000.$$

Vérifions : pour $n=800\,000$, le majorant vaut $\dfrac{40\,000}{800\,000}=0{,}05$ ; pour $n=799\,999$, il vaut $\dfrac{40\,000}{799\,999}>0{,}05$. Il faut donc au moins $800\,000$ simulations pour que l'inégalité de concentration garantisse le risque d'au plus $5\,\%$ avec une précision de $0{,}01$ sur $\pi$. On remarque que ce majorant est très pessimiste : l'écart type réel de $4M_n$ vaut $4\sqrt{p(1-p)/n}\approx 1{,}64/\sqrt n$, et le nombre de simulations réellement nécessaire est bien plus petit. C'est le prix de la garantie uniforme fournie par l'inégalité de concentration.`,
          skills: ["Monte-Carlo", "Inégalité de concentration", "Majoration", "Inéquation"],
        },
      ],
    },
  ],
};

export default exam;
