import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques n°1.
 * Connecteurs et quantificateurs, implication et contraposée, lecture de boucles
 * Python, dichotomie et méthode d'Euler.
 */
const exam: Exam = {
  id: "llg-tle-logique-algorithmique-1",
  levelId: "terminale",
  chapterId: "tle-logique-algorithmique",
  title:
    "Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : négation d'une proposition quantifiée, implications et contre-exemples, lecture de programmes Python à boucles et conditions, dichotomie et première méthode d'Euler. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Quantificateurs",
    "Implication",
    "Python",
    "Dichotomie",
    "Méthode d'Euler",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Connecteurs, quantificateurs et implication",
      statement: r`On rappelle les règles de la logique :
- la négation de « $P$ ou $Q$ » est « $\neg P$ et $\neg Q$ » (loi de De Morgan) ;
- la négation de « $\forall x\in E,\ P(x)$ » est « $\exists x\in E,\ \neg P(x)$ » ;
- l'implication $P\Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ fausse ;
- la contraposée de $P\Rightarrow Q$ est $\neg Q\Rightarrow\neg P$ ; elle a la même valeur de vérité que $P\Rightarrow Q$.

Dans cet exercice, $x$ désigne un réel et $n$ un entier.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la négation de la proposition « $\forall x\in\mathbb{R},\ \left(x^2\geqslant 1\ \text{ou}\ x\leqslant -1\right)$ » ?`,
          options: [
            r`$\exists x\in\mathbb{R},\ \left(x^2<1\ \text{ou}\ x>-1\right)$`,
            r`$\exists x\in\mathbb{R},\ \left(x^2<1\ \text{et}\ x>-1\right)$`,
            r`$\forall x\in\mathbb{R},\ \left(x^2<1\ \text{et}\ x>-1\right)$`,
            r`$\exists x\in\mathbb{R},\ \left(x^2\leqslant 1\ \text{et}\ x\leqslant -1\right)$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La proposition s'écrit $\forall x\in\mathbb{R},\ P(x)$ où $P(x)$ est la proposition « $x^2\geqslant 1$ ou $x\leqslant -1$ ». Sa négation est donc
$$\exists x\in\mathbb{R},\ \neg P(x).$$
D'après la loi de De Morgan, la négation de « $x^2\geqslant 1$ ou $x\leqslant -1$ » est
$$\text{« } x^2<1\ \text{et}\ x>-1 \text{ »}.$$
Ainsi, la négation cherchée est
$$\exists x\in\mathbb{R},\ \left(x^2<1\ \text{et}\ x>-1\right).$$
C'est la proposition 2 (indice 1).

Examinons les autres :
- la proposition 1 (indice 0) conserve le « ou » au lieu de le remplacer par « et » : elle est fausse ;
- la proposition 3 (indice 2) conserve le quantificateur universel $\forall$ : nier une universelle donne une existentielle ;
- la proposition 4 (indice 3) ne nie pas correctement les inégalités : la négation de $x^2\geqslant 1$ est $x^2<1$ (et non $x^2\leqslant 1$), et elle conserve le « et » avec $x\leqslant -1$.

La bonne réponse est donc la proposition 2 (indice 1).`,
          skills: ["Négation", "Quantificateurs", "Lois de De Morgan"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\forall x\in\mathbb{R},\ x^2\geqslant x$.`,
            r`$\exists x\in\mathbb{R},\ x^2<x$.`,
            r`$\forall n\in\mathbb{N},\ n^2+n\ \text{est pair}$.`,
            r`$\forall x\in\mathbb{R},\ \left(x>2\Rightarrow x^2>4\right)$.`,
            r`$\forall x\in\mathbb{R},\ \left(x^2>4\Rightarrow x>2\right)$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`Examinons chaque proposition.

- **Proposition 1.** « $\forall x\in\mathbb{R},\ x^2\geqslant x$ » est fausse : pour $x=\dfrac12$, on a $x^2=\dfrac14<\dfrac12=x$. Un seul contre-exemple suffit à réfuter une proposition universelle. Fausse.

- **Proposition 2.** « $\exists x\in\mathbb{R},\ x^2<x$ » est vraie : le même $x=\dfrac12$ vérifie $\dfrac14<\dfrac12$. Vraie.

- **Proposition 3.** Soit $n\in\mathbb{N}$. On a $n^2+n=n(n+1)$. Si $n$ est pair, $n(n+1)$ est pair ; si $n$ est impair, $n+1$ est pair et $n(n+1)$ est encore pair. Ainsi $n^2+n$ est toujours pair. (On peut aussi raisonner par disjonction de cas sur la parité de $n$.) Vraie.

- **Proposition 4.** Soit $x\in\mathbb{R}$ tel que $x>2$. Alors $x>0$ et $x>2$, donc en multipliant ces inégalités de réels positifs on obtient $x^2>4$. L'implication est vraie pour tout réel $x$. Vraie.

- **Proposition 5.** L'implication est fausse : pour $x=-3$, on a $x^2=9>4$, mais $x=-3$ n'est pas strictement supérieur à $2$. Le nombre $-3$ est un contre-exemple. Fausse.

Les propositions vraies sont donc les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Quantificateurs", "Contre-exemple", "Implication", "Parité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{1,2,\ldots,100\}$ pour lesquels l'implication « $n$ est multiple de $3\Rightarrow n$ est multiple de $5$ » est fausse ?`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1.25,
          solution: r`L'implication $P\Rightarrow Q$ est fausse si et seulement si $P$ est vraie et $Q$ fausse. Ici, l'implication est donc fausse lorsque $n$ est multiple de $3$ **et** n'est pas multiple de $5$.

Comptons les multiples de $3$ dans $\{1,\ldots,100\}$ : ce sont $3,6,9,\ldots,99$, soit $\left\lfloor\dfrac{100}{3}\right\rfloor=33$ entiers. Parmi eux, ceux qui sont aussi multiples de $5$ sont les multiples de $15$ : $15,30,45,60,75,90$, soit $\left\lfloor\dfrac{100}{15}\right\rfloor=6$ entiers. En les retirant :
$$33-6=27.$$
Il y a donc
$$27$$
entiers $n\in\{1,\ldots,100\}$ pour lesquels l'implication est fausse.

Vérifions la logique : pour $n=15$, l'implication est vraie (les deux propositions le sont) ; pour $n=3$, elle est fausse ($3$ est multiple de $3$ mais pas de $5$) ; pour $n=7$, elle est vraie (l'antécédent est faux).`,
          skills: ["Implication", "Valeur de vérité", "Divisibilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour $n\in\mathbb{N}$, on considère l'implication : « si $n$ est impair, alors $n^2$ est impair ». Parmi les quatre propositions suivantes, laquelle est sa contraposée ?`,
          options: [
            r`Si $n^2$ est impair, alors $n$ est impair.`,
            r`Si $n$ est pair, alors $n^2$ est pair.`,
            r`Si $n^2$ est pair, alors $n$ est pair.`,
            r`Si $n$ est pair, alors $n^2$ est impair.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`L'implication s'écrit $P\Rightarrow Q$ avec
$$P:\ \text{« } n\ \text{est impair »},\qquad Q:\ \text{« } n^2\ \text{est impair »}.$$
Sa contraposée est $\neg Q\Rightarrow\neg P$, c'est-à-dire :
$$\text{« si } n^2\ \text{n'est pas impair, alors } n\ \text{n'est pas impair ».}$$
Or un entier est pair si et seulement s'il n'est pas impair. La contraposée est donc :
$$\text{« si } n^2\ \text{est pair, alors } n\ \text{est pair ».}$$
C'est la proposition 3 (indice 2).

Examinons les autres :
- la proposition 1 (indice 0) est la **réciproque** $Q\Rightarrow P$ de l'implication initiale ;
- la proposition 2 (indice 1) est la contraposée de la réciproque, c'est-à-dire l'équivalence obtenue en échangeant $P$ et $Q$ puis en niant les deux : elle est vraie elle aussi, mais ce n'est pas la contraposée de $P\Rightarrow Q$ ;
- la proposition 4 (indice 3) est fausse (si $n$ est pair, $n^2$ est pair).

La bonne réponse est donc la proposition 3 (indice 2).`,
          skills: ["Contraposée", "Implication", "Réciproque"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Lecture de programmes Python",
      statement: r`On rappelle que :
- $\texttt{range(a,\ b)}$ engendre les entiers $a,a+1,\ldots,b-1$ (la borne $b$ est exclue) et $\texttt{range(n)}$ engendre $0,1,\ldots,n-1$ ;
- $\texttt{//}$ désigne la division euclidienne entière et $\texttt{\%}$ le reste dans cette division ;
- une boucle $\texttt{for\ x\ in\ L}$ parcourt les éléments de la liste $L$ un par un ;
- une fonction renvoie la valeur indiquée par $\texttt{return}$.

On considère les trois programmes suivants, écrits en pseudo-code Python.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Que renvoie l'appel $\texttt{mystere(10)}$ pour la fonction ci-dessous ?
$$\begin{array}{l}
\texttt{def\ mystere(n):}\\
\texttt{\ \ \ \ s\ =\ 0}\\
\texttt{\ \ \ \ k\ =\ 1}\\
\texttt{\ \ \ \ while\ k\ <=\ n:}\\
\texttt{\ \ \ \ \ \ \ \ if\ k\ \%\ 3\ ==\ 0:}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ s\ =\ s\ +\ k}\\
\texttt{\ \ \ \ \ \ \ \ k\ =\ k\ +\ 1}\\
\texttt{\ \ \ \ return\ s}
\end{array}$$`,
          answer: { type: "numeric", value: 18, tolerance: 0 },
          points: 1.5,
          solution: r`Analysons la boucle $\texttt{while}$. La variable $k$ part de $1$ et augmente de $1$ à chaque tour ; la boucle s'arrête dès que $k>10$. À chaque tour, on ajoute $k$ à $s$ uniquement si $k$ est divisible par $3$ (condition $\texttt{k\ \%\ 3\ ==\ 0}$).

Déroulons les tours où la condition est vraie :
- $k=1,2$ : pas de changement de $s$ ;
- $k=3$ : $3$ est divisible par $3$, donc $s=0+3=3$ ;
- $k=4,5$ : rien ;
- $k=6$ : $s=3+6=9$ ;
- $k=7,8$ : rien ;
- $k=9$ : $s=9+9=18$ ;
- $k=10$ : $10$ n'est pas divisible par $3$, puis $k$ devient $11$ et la boucle s'arrête.

La fonction renvoie donc
$$s=3+6+9=18.$$
Ainsi, $\texttt{mystere(10)}$ renvoie $18$.`,
          skills: ["Boucle while", "Condition", "Lecture de code"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Que vaut l'appel $\texttt{calcul([7,\ 4,\ 9,\ 12,\ 5,\ 8])}$ pour la fonction ci-dessous ?
$$\begin{array}{l}
\texttt{def\ calcul(L):}\\
\texttt{\ \ \ \ c\ =\ 0}\\
\texttt{\ \ \ \ for\ x\ in\ L:}\\
\texttt{\ \ \ \ \ \ \ \ if\ x\ \%\ 2\ ==\ 0:}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ c\ =\ c\ +\ x}\\
\texttt{\ \ \ \ return\ c}
\end{array}$$`,
          answer: { type: "numeric", value: 24, tolerance: 0 },
          points: 1.25,
          solution: r`La boucle $\texttt{for\ x\ in\ L}$ parcourt les éléments de la liste $L=[7,4,9,12,5,8]$ dans l'ordre. La variable $c$, initialisée à $0$, augmente de $x$ seulement lorsque $x$ est pair.

Déroulons le parcours :
- $x=7$ : impair, $c$ reste égal à $0$ ;
- $x=4$ : pair, $c=0+4=4$ ;
- $x=9$ : impair, $c$ reste égal à $4$ ;
- $x=12$ : pair, $c=4+12=16$ ;
- $x=5$ : impair, $c$ reste égal à $16$ ;
- $x=8$ : pair, $c=16+8=24$.

La fonction renvoie donc
$$c=4+12+8=24.$$
Ainsi, $\texttt{calcul([7,\ 4,\ 9,\ 12,\ 5,\ 8])}$ vaut $24$. On remarque que la variable $x$ ne sert qu'à lire les éléments : la liste $L$ n'est pas modifiée.`,
          skills: ["Listes", "Boucle for", "Condition", "Lecture de code"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Quelle est la valeur de $s$ à la fin de l'exécution du programme suivant ?
$$\begin{array}{l}
\texttt{s\ =\ 0}\\
\texttt{for\ k\ in\ range(1,\ 5):}\\
\texttt{\ \ \ \ s\ =\ s\ +\ k\ **\ 2}
\end{array}$$
Ici $\texttt{k\ **\ 2}$ désigne le carré $k^2$.`,
          options: [
            r`$14$`,
            r`$30$`,
            r`$54$`,
            r`$55$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`La borne de $\texttt{range(1,\ 5)}$ est exclue : les valeurs prises par $k$ sont donc $1,2,3,4$ (et non $5$). À chaque tour, on ajoute $k^2$ à la valeur courante de $s$, qui part de $0$ :
- $k=1$ : $s=0+1^2=1$ ;
- $k=2$ : $s=1+2^2=1+4=5$ ;
- $k=3$ : $s=5+3^2=5+9=14$ ;
- $k=4$ : $s=14+4^2=14+16=30$.

À la sortie de la boucle, $s=30$. La proposition 2 (indice 1) est donc correcte.

Les autres valeurs correspondent à des erreurs classiques :
- $14=1^2+2^2+3^2$ est la somme obtenue si l'on croit que $\texttt{range(1,\ 5)}$ s'arrête à $4$ exclu (soit $1,2,3$) ;
- $55=1^2+2^2+3^2+4^2+5^2$ est la somme obtenue si l'on inclut à tort $k=5$ ;
- $54$ ne correspond à aucun calcul cohérent (par exemple $55-1$).

La bonne réponse est la proposition 2 (indice 1).`,
          skills: ["Boucle for", "range", "Lecture de code"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes sur Python, lesquelles sont vraies ?`,
          options: [
            r`$\texttt{range(1,\ 10)}$ contient l'entier $10$.`,
            r`En Python, $\texttt{17\ //\ 5}$ vaut $3$ et $\texttt{17\ \%\ 5}$ vaut $2$.`,
            r`Dans une boucle $\texttt{for\ x\ in\ L}$, affecter une nouvelle valeur à $x$ ne modifie pas la liste $L$.`,
            r`Une boucle $\texttt{while}$ s'exécute toujours au moins une fois, même si sa condition est fausse au départ.`,
            r`Une variable affectée dans le corps d'une fonction est locale par défaut : elle n'est pas visible en dehors de la fonction.`,
          ],
          answer: { type: "multi", correct: [1, 2, 4] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** La borne supérieure de $\texttt{range(a,\ b)}$ est exclue : $\texttt{range(1,\ 10)}$ contient $1,2,\ldots,9$, mais pas $10$. Fausse.

- **Affirmation 2.** On a $17=5\times 3+2$ avec $0\leqslant 2<5$. Donc $\texttt{17\ //\ 5}$ vaut $3$ et $\texttt{17\ \%\ 5}$ vaut $2$. Vraie.

- **Affirmation 3.** La boucle $\texttt{for\ x\ in\ L}$ affecte successivement à $x$ une copie de chaque élément de $L$. Réaffecter $x$ à l'intérieur de la boucle change la valeur de la variable $x$, mais pas celle de l'élément correspondant dans $L$ (pour modifier une liste, il faut écrire par exemple $\texttt{L[i]\ =\ ...}$). Vraie.

- **Affirmation 4.** La condition d'une boucle $\texttt{while}$ est testée **avant** chaque exécution du corps : si elle est fausse au départ, le corps n'est jamais exécuté. Fausse.

- **Affirmation 5.** En Python, une variable affectée dans une fonction est locale à cette fonction, sauf si elle est déclarée $\texttt{global}$. Elle n'est donc pas accessible à l'extérieur. Vraie.

Les affirmations vraies sont donc les affirmations 2, 3 et 5 (indices 1, 2 et 4).`,
          skills: ["Python", "range", "Division euclidienne", "Portée des variables"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Dichotomie et méthode d'Euler",
      statement: r`**Partie A — Dichotomie.** Soit $f$ la fonction définie sur $[0\,;\,1]$ par
$$f(x)=x^3+x-1.$$
On admet que $f$ est strictement croissante sur $[0\,;\,1]$, que $f(0)=-1<0$ et $f(1)=1>0$ : l'équation $f(x)=0$ admet donc une unique solution $\alpha$ dans $[0\,;\,1]$.

On considère l'algorithme de dichotomie suivant. On initialise $a=0$ et $b=1$. À chaque itération :
1. on calcule $m=\dfrac{a+b}{2}$ ;
2. si $f(m)\leqslant 0$, on pose $a=m$ ; sinon, on pose $b=m$.

Après $n$ itérations, l'intervalle $[a\,;\,b]$ contient $\alpha$ et sa largeur vaut $\dfrac{1}{2^n}$.

**Partie B — Méthode d'Euler.** On considère l'équation différentielle $y'=x+y$ avec la condition initiale $y(0)=1$. Pour un pas $h>0$ fixé, la méthode d'Euler explicite définit une suite $(y_k)$ par
$$x_k=kh,\qquad y_{k+1}=y_k+h\,f(x_k\,;\,y_k),$$
où $f(x\,;\,y)=x+y$. On prend $h=\dfrac14$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Combien d'itérations faut-il au minimum pour que la largeur de l'intervalle $[a\,;\,b]$ obtenu par dichotomie soit inférieure ou égale à $10^{-3}$ ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2.5,
          solution: r`Après $n$ itérations, la largeur de l'intervalle est $\dfrac{1}{2^n}$. On cherche le plus petit entier $n\geqslant 0$ tel que
$$\frac{1}{2^n}\leqslant 10^{-3}.$$
Comme les deux membres sont strictement positifs, cette inégalité équivaut à
$$2^n\geqslant 10^3=1\,000.$$
Calculons les puissances de $2$ :
$$2^9=512<1\,000,\qquad 2^{10}=1\,024\geqslant 1\,000.$$
Le plus petit entier convenable est donc
$$n=10.$$
Vérifions : après $9$ itérations, la largeur vaut $\dfrac{1}{512}\approx 0{,}00195>10^{-3}$ ; après $10$ itérations, elle vaut $\dfrac{1}{1\,024}\approx 0{,}000977\leqslant 10^{-3}$. Ainsi, $10$ itérations suffisent pour que l'intervalle contienne $\alpha$ avec une largeur au plus $10^{-3}$. Comme $\alpha$ est dans l'intervalle, l'erreur commise en prenant le milieu de l'intervalle final est même au plus $\dfrac{1}{2^{11}}$.`,
          skills: ["Dichotomie", "Encadrement", "Inéquation", "Puissances de 2"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`On effectue les trois premières itérations de la dichotomie à partir de $[0\,;\,1]$. Quelle est la valeur du milieu $m$ calculé lors de la troisième itération ?`,
          answer: { type: "numeric", value: 0.625, tolerance: 0 },
          points: 2.5,
          solution: r`Déroulons pas à pas l'algorithme.

**Première itération.** On part de $[a\,;\,b]=[0\,;\,1]$. Le milieu est $m=\dfrac{0+1}{2}=0{,}5$. Calculons
$$f(0{,}5)=0{,}5^3+0{,}5-1=0{,}125+0{,}5-1=-0{,}375<0.$$
Comme $f(m)\leqslant 0$, on pose $a=0{,}5$ ; l'intervalle devient $[0{,}5\,;\,1]$ (on a bien $f(0{,}5)<0$ et $f(1)>0$).

**Deuxième itération.** Le milieu de $[0{,}5\,;\,1]$ est $m=\dfrac{0{,}5+1}{2}=0{,}75$. Calculons
$$f(0{,}75)=0{,}75^3+0{,}75-1=\frac{27}{64}+\frac{48}{64}-\frac{64}{64}=\frac{11}{64}>0.$$
Comme $f(m)>0$, on pose $b=0{,}75$ ; l'intervalle devient $[0{,}5\,;\,0{,}75]$.

**Troisième itération.** Le milieu de $[0{,}5\,;\,0{,}75]$ est
$$m=\frac{0{,}5+0{,}75}{2}=\frac{1{,}25}{2}=0{,}625=\frac58.$$
(On peut vérifier que $f(0{,}625)=\dfrac{125}{512}+\dfrac{320}{512}-\dfrac{512}{512}=-\dfrac{67}{512}<0$, donc $a$ devient $0{,}625$.)

Le milieu calculé lors de la troisième itération est donc
$$m=0{,}625.$$`,
          skills: ["Dichotomie", "Suites d'intervalles", "Calcul de valeurs"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Dans la partie B, on prend $h=\dfrac14$. Calculer $y_2$, la valeur approchée de $y(2h)$ fournie par la méthode d'Euler après deux pas.`,
          answer: { type: "numeric", value: 1.625, tolerance: 0 },
          points: 2.75,
          solution: r`On a $x_0=0$, $y_0=1$ et $f(x\,;\,y)=x+y$. La relation de récurrence est
$$y_{k+1}=y_k+h(x_k+y_k),\qquad x_k=kh,\qquad h=\frac14=0{,}25.$$

**Premier pas.** Avec $x_0=0$ et $y_0=1$ :
$$y_1=y_0+h(x_0+y_0)=1+\frac14(0+1)=1+\frac14=1{,}25=\frac54.$$
On a donc $x_1=\dfrac14=0{,}25$ et $y_1=1{,}25$.

**Deuxième pas.** Avec $x_1=0{,}25$ et $y_1=1{,}25$ :
$$y_2=y_1+h(x_1+y_1)=1{,}25+\frac14(0{,}25+1{,}25)=1{,}25+\frac14\times 1{,}5=1{,}25+0{,}375=1{,}625.$$
Ainsi,
$$y_2=1{,}625=\frac{13}{8}.$$

Vérifions la cohérence : la solution exacte de $y'=x+y$ avec $y(0)=1$ est $y(x)=2e^x-x-1$, donc $y(0{,}5)=2\sqrt e-1{,}5\approx 1{,}797$ ; la valeur approchée $y_2=1{,}625$ est une approximation grossière, comme attendu pour la méthode d'Euler avec un pas $h=0{,}25$.`,
          skills: ["Méthode d'Euler", "Équation différentielle", "Récurrence"],
        },
      ],
    },
  ],
};

export default exam;
