import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques n°4.
 * Synthèse : logique et suites, boucles et complexité, Euler et dichotomie
 * avec réinvestissement de l'exponentielle et des suites géométriques.
 */
const exam: Exam = {
  id: "llg-tle-logique-algorithmique-4",
  levelId: "terminale",
  chapterId: "tle-logique-algorithmique",
  title:
    "Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques (Tle spé) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : logique et suites (quantificateurs, majoration, récurrence), programme Python avec boucle for et boucle while (invariant, complexité), méthode d'Euler pour une équation différentielle et dichotomie. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Quantificateurs",
    "Suites",
    "Python",
    "Invariant de boucle",
    "Méthode d'Euler",
    "Dichotomie",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Logique, quantificateurs et suites",
      statement: r`Dans cet exercice, on étudie la suite $(u_n)$ définie pour tout entier $n\in\mathbb{N}$ par
$$u_n=\frac{2n+1}{n+2}.$$
On rappelle que :
- la négation de « $\forall n\in\mathbb{N},\ P(n)$ » est « $\exists n\in\mathbb{N},\ \neg P(n)$ » ;
- une suite $(u_n)$ est croissante lorsque $\forall n\in\mathbb{N},\ u_{n+1}\geqslant u_n$ ;
- une suite $(u_n)$ est majorée lorsqu'il existe $M\in\mathbb{R}$ tel que $\forall n\in\mathbb{N},\ u_n\leqslant M$ ;
- une suite $(u_n)$ converge vers $L$ lorsque $\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ |u_n-L|\leqslant\varepsilon$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la négation de la proposition « $\forall n\in\mathbb{N},\ u_n<2$ » ?`,
          options: [
            r`$\exists n\in\mathbb{N},\ u_n<2$`,
            r`$\forall n\in\mathbb{N},\ u_n\geqslant 2$`,
            r`$\exists n\in\mathbb{N},\ u_n\geqslant 2$`,
            r`$\exists n\in\mathbb{N},\ u_n>2$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`La proposition a la forme $\forall n\in\mathbb{N},\ P(n)$ avec $P(n)$ : « $u_n<2$ ». Sa négation est
$$\exists n\in\mathbb{N},\ \neg P(n).$$
Or la négation de l'inégalité stricte $u_n<2$ est l'inégalité large $u_n\geqslant 2$. La négation cherchée est donc
$$\exists n\in\mathbb{N},\ u_n\geqslant 2.$$
C'est la proposition 3 (indice 2).

Examinons les autres propositions :
- la proposition 1 (indice 0) garde le « $<$ » : elle ne nie pas l'inégalité ;
- la proposition 2 (indice 1) garde le quantificateur universel $\forall$ : nier une proposition universelle donne une proposition existentielle ;
- la proposition 4 (indice 3) garde le « $>$ » : la négation de $u_n<2$ n'est pas $u_n>2$ mais $u_n\geqslant 2$, car les cas $u_n=2$ doivent être inclus.

La bonne réponse est donc la proposition 3 (indice 2).`,
          skills: ["Négation", "Quantificateurs", "Inégalités"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes sur la suite $(u_n)$, lesquelles sont vraies ?`,
          options: [
            r`La suite $(u_n)$ est croissante.`,
            r`La suite $(u_n)$ est majorée par $2$.`,
            r`$\forall M\in\mathbb{R},\ \exists n\in\mathbb{N},\ u_n>M$.`,
            r`$\exists n\in\mathbb{N},\ u_n=2$.`,
            r`$\forall\varepsilon>0,\ \exists n\in\mathbb{N},\ 2-u_n\leqslant\varepsilon$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Écrivons d'abord $u_n$ sous une forme adaptée : comme $2n+1=2(n+2)-3$,
$$u_n=\frac{2(n+2)-3}{n+2}=2-\frac{3}{n+2}.$$

- **Proposition 1.** Pour tout $n\in\mathbb{N}$,
$$u_{n+1}-u_n=\left(2-\frac{3}{n+3}\right)-\left(2-\frac{3}{n+2}\right)=\frac{3}{n+2}-\frac{3}{n+3}=\frac{3}{(n+2)(n+3)}>0.$$
La suite $(u_n)$ est donc strictement croissante. Vraie.

- **Proposition 2.** Pour tout $n\in\mathbb{N}$, $n+2>0$ donc $\dfrac{3}{n+2}>0$, d'où $u_n=2-\dfrac{3}{n+2}<2$. La suite est majorée par $2$. Vraie.

- **Proposition 3.** Cette proposition affirme que la suite n'est pas majorée : pour tout réel $M$, il existerait un rang $n$ tel que $u_n>M$. C'est faux puisque $u_n<2$ pour tout $n$ : le réel $M=2$ fournit un contre-exemple à la proposition universelle. Fausse.

- **Proposition 4.** $u_n=2$ équivaudrait à $\dfrac{3}{n+2}=0$, ce qui est impossible car $3\neq 0$ et $n+2\neq 0$. Aucun terme de la suite n'est égal à $2$. Fausse.

- **Proposition 5.** Soit $\varepsilon>0$. On a
$$2-u_n\leqslant\varepsilon\iff \frac{3}{n+2}\leqslant\varepsilon\iff n+2\geqslant\frac{3}{\varepsilon}.$$
Comme $\mathbb{N}$ n'est pas majoré, il existe des entiers $n$ vérifiant cette inégalité (par exemple $n=\left\lceil\dfrac{3}{\varepsilon}\right\rceil$). La proposition est vraie : elle exprime que $u_n$ peut être rendu arbitrairement proche de $2$ par valeurs inférieures, ce qui est cohérent avec $\lim\limits_{n\to+\infty}u_n=2$. Vraie.

Les propositions vraies sont donc les propositions 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Quantificateurs", "Sens de variation", "Majoration", "Suites"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Donner une expression de $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2-3/(n+2)", variable: "n" },
          points: 1.5,
          solution: r`On part de l'expression $u_n=\dfrac{2n+1}{n+2}$ et l'on fait apparaître $n+2$ au numérateur :
$$2n+1=2n+4-3=2(n+2)-3.$$
En divisant par $n+2$ (qui est non nul pour tout $n\in\mathbb{N}$) :
$$u_n=\frac{2(n+2)-3}{n+2}=\frac{2(n+2)}{n+2}-\frac{3}{n+2}=2-\frac{3}{n+2}.$$
Ainsi,
$$u_n=2-\frac{3}{n+2}.$$
Toute expression équivalente en la variable $n$ est acceptée, par exemple $\dfrac{2n+1}{n+2}$ ou $2-\dfrac{3}{n+2}$.

Vérifions pour quelques valeurs : $n=0$ donne $u_0=\dfrac12$ et $2-\dfrac32=\dfrac12$ ; $n=1$ donne $u_1=\dfrac33=1$ et $2-\dfrac{3}{3}=1$. La formule est cohérente. C'est cette écriture qui facilite l'étude du sens de variation et du comportement à l'infini de la suite.`,
          skills: ["Transformation algébrique", "Expression littérale", "Suites"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier $n\in\mathbb{N}$ tel que $2-u_n\leqslant 10^{-2}$.`,
          answer: { type: "numeric", value: 298, tolerance: 0 },
          points: 2,
          solution: r`D'après la question précédente,
$$2-u_n=\frac{3}{n+2}.$$
La condition $2-u_n\leqslant 10^{-2}$ s'écrit donc
$$\frac{3}{n+2}\leqslant\frac{1}{100}.$$
Comme $n+2>0$ pour tout $n\in\mathbb{N}$, les deux membres sont positifs et l'on peut multiplier par $100(n+2)$ sans changer le sens de l'inégalité :
$$300\leqslant n+2,$$
c'est-à-dire
$$n\geqslant 298.$$
Le plus petit entier naturel $n$ convenable est donc
$$n=298.$$

Vérifions les deux valeurs voisines :
$$2-u_{298}=\frac{3}{300}=\frac{1}{100}=10^{-2},$$
donc $n=298$ convient ;
$$2-u_{297}=\frac{3}{299}>\frac{3}{300}=10^{-2},$$
donc $n=297$ ne convient pas. La réponse est bien $298$.`,
          skills: ["Inéquation", "Seuil", "Manipulation d'inégalités"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Boucles, suite récurrente et complexité",
      statement: r`On considère les deux fonctions Python suivantes :
$$\begin{array}{l}
\texttt{def\ terme(n):}\\
\texttt{\ \ \ \ u\ =\ 1.0}\\
\texttt{\ \ \ \ for\ k\ in\ range(n):}\\
\texttt{\ \ \ \ \ \ \ \ u\ =\ 0.5\ *\ u\ +\ 3}\\
\texttt{\ \ \ \ return\ u}
\end{array}$$
$$\begin{array}{l}
\texttt{def\ seuil():}\\
\texttt{\ \ \ \ u\ =\ 1.0}\\
\texttt{\ \ \ \ n\ =\ 0}\\
\texttt{\ \ \ \ while\ u\ <\ 5.9:}\\
\texttt{\ \ \ \ \ \ \ \ u\ =\ 0.5\ *\ u\ +\ 3}\\
\texttt{\ \ \ \ \ \ \ \ n\ =\ n\ +\ 1}\\
\texttt{\ \ \ \ return\ n}
\end{array}$$
La fonction $\texttt{terme(n)}$ est définie pour tout entier $n\geqslant 0$. On convient que $\texttt{terme(0)}$ effectue zéro tour de boucle et renvoie donc $1$.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Que vaut $\texttt{terme(2)}$ ?`,
          answer: { type: "numeric", value: 4.75, tolerance: 0 },
          points: 1.5,
          solution: r`La boucle $\texttt{for\ k\ in\ range(n)}$ effectue $n$ tours. Pour $n=2$, elle effectue les tours $k=0$ et $k=1$, et la variable $u$ part de $1$.

- Tour $k=0$ : $u=0{,}5\times 1+3=0{,}5+3=3{,}5$.
- Tour $k=1$ : $u=0{,}5\times 3{,}5+3=1{,}75+3=4{,}75$.

La fonction renvoie donc
$$$\texttt{terme(2)}$=4{,}75=\frac{19}{4}.$$
On vérifie que $4{,}75$ est exactement représentable en binaire (c'est un nombre dyadique), donc le calcul en nombres flottants ne comporte ici aucune erreur d'arrondi.`,
          skills: ["Boucle for", "Lecture de code", "Calcul numérique"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Pour tout entier $n\geqslant 0$, exprimer $u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "6-5*(1/2)^n", variable: "n" },
          points: 1.5,
          solution: r`Notons $u_n$ la valeur renvoyée par $\texttt{terme(n)}$. La relation de récurrence est
$$u_0=1,\qquad u_{n+1}=0{,}5\,u_n+3.$$
Cherchons le point fixe $L$ de cette affinité : $L=0{,}5L+3$ donne $0{,}5L=3$, soit $L=6$. Retranchons $6$ aux deux membres de la relation de récurrence :
$$u_{n+1}-6=0{,}5\,u_n+3-6=0{,}5\,u_n-3=0{,}5\,(u_n-6).$$
La suite $(v_n)$ définie par $v_n=u_n-6$ est donc géométrique de raison $0{,}5$, avec $v_0=1-6=-5$. Ainsi, pour tout $n\geqslant 0$,
$$v_n=-5\times(0{,}5)^n=-5\left(\frac12\right)^n,$$
d'où
$$u_n=6-5\left(\frac12\right)^n.$$
Vérifions : $u_0=6-5=1$, $u_1=6-2{,}5=3{,}5$ et $u_2=6-1{,}25=4{,}75$, en accord avec la question 1. Toute expression équivalente, par exemple $6-5\times 0{,}5^n$, est acceptée.`,
          skills: ["Suites géométriques", "Point fixe", "Expression littérale"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Que renvoie l'appel $\texttt{seuil()}$ ?`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons la boucle $\texttt{while}$. La condition est testée avant chaque tour ; la variable $u$ vaut initialement $1$ et $n$ vaut $0$.

- $u=1<5{,}9$ : on calcule $u=0{,}5\times 1+3=3{,}5$ et $n=1$.
- $u=3{,}5<5{,}9$ : $u=0{,}5\times 3{,}5+3=4{,}75$ et $n=2$.
- $u=4{,}75<5{,}9$ : $u=0{,}5\times 4{,}75+3=5{,}375$ et $n=3$.
- $u=5{,}375<5{,}9$ : $u=0{,}5\times 5{,}375+3=5{,}6875$ et $n=4$.
- $u=5{,}6875<5{,}9$ : $u=0{,}5\times 5{,}6875+3=5{,}84375$ et $n=5$.
- $u=5{,}84375<5{,}9$ : $u=0{,}5\times 5{,}84375+3=5{,}921875$ et $n=6$.
- $u=5{,}921875\geqslant 5{,}9$ : la condition est fausse, la boucle s'arrête.

La fonction renvoie $n=6$. On peut aussi utiliser la formule $u_k=6-5\times\left(\dfrac12\right)^k$ : $u_5=6-\dfrac{5}{32}=5{,}84375<5{,}9$ tandis que $u_6=6-\dfrac{5}{64}=5{,}921875\geqslant 5{,}9$ ; le premier indice tel que $u_k\geqslant 5{,}9$ est donc bien $6$.`,
          skills: ["Boucle while", "Suite récurrente", "Lecture de code"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`Après $k$ tours de la boucle $\texttt{for}$ de $\texttt{terme(n)}$, la variable $u$ contient la valeur $6-5\times\left(\frac12\right)^k$.`,
            r`La fonction $\texttt{terme(n)}$ a une complexité en temps $O(n)$.`,
            r`La fonction $\texttt{seuil()}$ effectue exactement $5$ tours de la boucle $\texttt{while}$.`,
            r`Dans $\texttt{seuil()}$, remplacer la condition $\texttt{u\ <\ 5.9}$ par $\texttt{u\ <=\ 5.9}$ ne change pas la valeur renvoyée.`,
            r`La fonction $\texttt{terme(n)}$ a une complexité en temps $O(\log n)$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** C'est un invariant de la boucle $\texttt{for}$. Pour $k=0$, la variable $u$ vaut $1=6-5\times\left(\frac12\right)^0$. Si après $k$ tours $u=6-5\left(\frac12\right)^k$, alors après le tour suivant :
$$u=0{,}5\left(6-5\left(\frac12\right)^k\right)+3=3-\frac52\left(\frac12\right)^k+3=6-5\left(\frac12\right)^{k+1}.$$
La propriété est donc vraie pour tout $k$. Vraie.

- **Affirmation 2.** La boucle $\texttt{for}$ effectue $n$ tours, et chaque tour n'effectue qu'un nombre constant d'opérations élémentaires (une multiplication, une addition, une affectation). Le temps d'exécution est donc proportionnel à $n$ : la complexité est $O(n)$. Vraie.

- **Affirmation 3.** La question précédente montre que la boucle effectue $6$ tours et non $5$ : avec $5$ tours, $u$ ne vaut que $5{,}84375<5{,}9$. Fausse.

- **Affirmation 4.** La suite $(u_k)$ est strictement croissante et tend vers $6$. Les deux boucles s'arrêtent donc au premier indice $k$ tel que $u_k\geqslant 5{,}9$, que la comparaison soit stricte ou large, **à condition** qu'aucun terme ne soit exactement égal à $5{,}9$. Or
$$6-5\left(\frac12\right)^k=5{,}9\iff 5\left(\frac12\right)^k=0{,}1\iff 2^k=50,$$
ce qui est impossible : $50=2\times 25$ n'est pas une puissance de $2$. L'égalité $u_k=5{,}9$ ne se produit jamais et les deux boucles renvoient donc $6$. Vraie.

- **Affirmation 5.** La complexité est $O(n)$ et non $O(\log n)$ : avec $n$ quelconque, la boucle effectue exactement $n$ tours, même si $n$ est grand. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Invariant de boucle", "Complexité", "Terminaison", "Boucle while"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Équation différentielle, Euler et dichotomie",
      statement: r`**Partie A — Équation différentielle et méthode d'Euler.** On considère l'équation différentielle
$$y'=2y+1$$
avec la condition initiale $y(0)=1$. On admet que l'unique solution de ce problème est de la forme $y(x)=C\,e^{2x}-\dfrac12$ pour une constante réelle $C$.

Pour un pas $h=0{,}1$, la méthode d'Euler explicite définit une suite $(y_k)$ par
$$x_k=0{,}1\,k,\qquad y_0=1,\qquad y_{k+1}=y_k+0{,}1\left(2y_k+1\right).$$

**Partie B — Dichotomie.** Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par
$$f(x)=x+\ln x.$$
On admet que $f$ est strictement croissante sur $]0\,;\,+\infty[$, que $f\left(\dfrac12\right)=\dfrac12-\ln 2<0$ et que $f(1)=1>0$. L'équation $f(x)=0$ admet donc une unique solution $\alpha$ dans l'intervalle $\left[\dfrac12\,;\,1\right]$.

On applique l'algorithme de dichotomie à partir de $a=\dfrac12$ et $b=1$ : à chaque itération, on pose $m=\dfrac{a+b}{2}$ ; si $f(m)\leqslant 0$, on remplace $a$ par $m$, sinon on remplace $b$ par $m$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Dans la partie A, que vaut $y_2$ ?`,
          answer: { type: "numeric", value: 1.66 },
          points: 1.25,
          solution: r`La relation de récurrence est $y_{k+1}=y_k+0{,}1(2y_k+1)$ avec $y_0=1$.

**Premier pas.** Pour $k=0$ :
$$y_1=1+0{,}1(2\times 1+1)=1+0{,}1\times 3=1+0{,}3=1{,}3.$$

**Deuxième pas.** Pour $k=1$ :
$$y_2=y_1+0{,}1(2y_1+1)=1{,}3+0{,}1(2\times 1{,}3+1)=1{,}3+0{,}1\times 3{,}6=1{,}3+0{,}36=1{,}66.$$
Ainsi,
$$y_2=1{,}66=\frac{83}{50}.$$
Il s'agit de la valeur approchée de $y(x_2)=y(0{,}2)$ fournie par la méthode d'Euler avec deux pas de longueur $0{,}1$. On vérifie que $y_2$ est légèrement inférieur à la valeur exacte $y(0{,}2)=\dfrac32e^{0{,}4}-\dfrac12\approx 1{,}7377$, ce qui est cohérent avec la convexité de la solution (la tangente est sous la courbe).`,
          skills: ["Méthode d'Euler", "Suites", "Équation différentielle"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Dans la partie A, déterminer la constante $C$ puis donner l'expression de la solution exacte $y(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "3/2*exp(2*x)-1/2", variable: "x" },
          points: 1.5,
          solution: r`La solution générale de l'équation $y'=2y+1$ est $y(x)=C\,e^{2x}-\dfrac12$. Vérifions-le : si $y(x)=C\,e^{2x}-\dfrac12$, alors $y'(x)=2C\,e^{2x}$ et
$$2y(x)+1=2\left(C\,e^{2x}-\frac12\right)+1=2C\,e^{2x}-1+1=2C\,e^{2x}=y'(x).$$
La constante $C$ est déterminée par la condition initiale $y(0)=1$ :
$$y(0)=C\,e^{0}-\frac12=C-\frac12=1,$$
d'où
$$C=1+\frac12=\frac32.$$
La solution exacte est donc
$$y(x)=\frac32\,e^{2x}-\frac12.$$
On vérifie $y(0)=\dfrac32-\dfrac12=1$ et $y'(x)=3e^{2x}=2y(x)+1$. L'expression attendue en la variable $x$ est $\texttt{3/2*exp(2*x)-1/2}$.`,
          skills: ["Équation différentielle", "Exponentielle", "Condition initiale"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          options: [
            r`À chaque étape, la méthode d'Euler explicite avance le long de la tangente : $y_{k+1}=y_k+h\,(2y_k+1)$ ; pour $h$ assez petit, l'erreur globale est de l'ordre de $O(h)$.`,
            r`Pour $h=0{,}1$, la valeur $y_2$ fournie par la méthode d'Euler est supérieure à la valeur exacte $y(0{,}2)$.`,
            r`La méthode d'Euler explicite fournit la solution exacte de l'équation différentielle pourvu que $h$ soit assez petit.`,
            r`L'erreur globale de la méthode d'Euler explicite est de l'ordre de $O(h^2)$ lorsque $h$ tend vers $0$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** La méthode d'Euler explicite remplace la courbe par sa tangente au point $(x_k\,;\,y_k)$ : la pente de cette tangente est $f(x_k\,;\,y_k)=2y_k+1$, et l'on pose $y_{k+1}=y_k+h(2y_k+1)$. Pour une fonction suffisamment régulière sur un intervalle borné, l'erreur globale est majorée par $C h$ pour une constante $C$ indépendante de $h$ : elle est de l'ordre de $O(h)$. Vraie.

- **Affirmation 2.** Calculons la valeur exacte en $x=0{,}2$ :
$$y(0{,}2)=\frac32e^{0{,}4}-\frac12\approx 1{,}5\times 1{,}4918247-0{,}5\approx 2{,}237737-0{,}5=1{,}737737.$$
Or $y_2=1{,}66<1{,}737737$ : la valeur d'Euler est **inférieure** à la valeur exacte. C'est cohérent avec la convexité de $y$ ($y''(x)=6e^{2x}>0$) : la tangente en $x_0$ est sous la courbe, donc la méthode d'Euler sous-estime ici la solution. Fausse.

- **Affirmation 3.** Pour $h=0{,}1$ fixé, $y_1=1{,}3$ alors que la valeur exacte est $y(0{,}1)=\dfrac32e^{0{,}2}-\dfrac12\approx 1{,}3327$ : les valeurs diffèrent. La méthode d'Euler donne seulement une approximation, qui converge vers la solution lorsque $h\to 0$, mais n'est jamais exacte pour $h>0$. Fausse.

- **Affirmation 4.** L'erreur globale d'Euler est d'ordre $O(h)$ et non $O(h^2)$ : diviser $h$ par $10$ divise l'erreur par environ $10$, et non par $100$. Fausse.

La bonne réponse est donc l'affirmation 1 (indice 0).`,
          skills: ["Méthode d'Euler", "Ordre de l'erreur", "Convexité", "Tangente"],
        },
        {
          id: "12",
          label: "4.",
          prompt: r`Dans la partie B, déterminer le nombre minimal d'itérations de la dichotomie nécessaires pour que la largeur $b-a$ de l'intervalle final soit inférieure ou égale à $10^{-4}$.`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 2,
          solution: r`La largeur initiale de l'intervalle est
$$b-a=1-\frac12=\frac12.$$
À chaque itération de la dichotomie, l'intervalle est remplacé par l'une de ses deux moitiés : la largeur est donc divisée par $2$. Après $n$ itérations, la largeur vaut
$$\frac{1}{2}\times\frac{1}{2^n}=\frac{1}{2^{n+1}}.$$
On cherche le plus petit entier $n\geqslant 0$ tel que
$$\frac{1}{2^{n+1}}\leqslant 10^{-4}.$$
Les deux membres sont strictement positifs, donc cette inégalité équivaut à
$$2^{n+1}\geqslant 10^4=10\,000.$$
Calculons les puissances de $2$ :
$$2^{13}=8\,192<10\,000,\qquad 2^{14}=16\,384\geqslant 10\,000.$$
Il faut donc $n+1\geqslant 14$, c'est-à-dire
$$n\geqslant 13.$$
Le nombre minimal d'itérations est ainsi
$$n=13.$$
Vérifions : après $12$ itérations, la largeur vaut $\dfrac{1}{2^{13}}=\dfrac{1}{8\,192}\approx 1{,}22\times 10^{-4}>10^{-4}$ ; après $13$ itérations, elle vaut $\dfrac{1}{2^{14}}=\dfrac{1}{16\,384}\approx 6{,}10\times 10^{-5}\leqslant 10^{-4}$. Comme $f\left(\frac12\right)<0<f(1)$ et que $f$ est strictement croissante, l'intervalle obtenu contient toujours l'unique solution $\alpha\approx 0{,}567$ de $f(x)=0$.`,
          skills: ["Dichotomie", "Inéquation", "Puissances de 2", "Encadrement"],
        },
      ],
    },
  ],
};

export default exam;
