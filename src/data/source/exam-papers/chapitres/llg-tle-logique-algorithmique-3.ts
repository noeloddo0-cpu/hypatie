import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques n°3.
 * Quantificateurs et négation, invariant de boucle et complexité de programmes
 * Python, erreur de la dichotomie et méthode de Newton, rectangles et Monte-Carlo.
 */
const exam: Exam = {
  id: "llg-tle-logique-algorithmique-3",
  levelId: "terminale",
  chapterId: "tle-logique-algorithmique",
  title:
    "Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : ordre des quantificateurs et négation, invariants de boucle et complexité de programmes Python, précision de la dichotomie et méthode de Newton, méthode des rectangles et estimation de Monte-Carlo. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Quantificateurs",
    "Invariant de boucle",
    "Complexité",
    "Dichotomie",
    "Newton",
    "Monte-Carlo",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Quantificateurs, ordre et négation",
      statement: r`On rappelle que :
- la négation de « $\forall x\in E,\ P(x)$ » est « $\exists x\in E,\ \neg P(x)$ » ;
- la négation de « $\exists x\in E,\ P(x)$ » est « $\forall x\in E,\ \neg P(x)$ » ;
- l'ordre des quantificateurs est essentiel : « $\forall x\in E,\ \exists y\in F,\ P(x,y)$ » et « $\exists y\in F,\ \forall x\in E,\ P(x,y)$ » n'ont pas la même signification.

Dans cet exercice, $f$ désigne une fonction définie sur $\mathbb{R}$ et $n$, $p$ désignent des entiers naturels.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle est la négation de « $\exists M\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)\leqslant M$ » (qui exprime que $f$ est majorée) ?`,
          options: [
            r`$\forall M\in\mathbb{R},\ \exists x\in\mathbb{R},\ f(x)>M$`,
            r`$\exists M\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)>M$`,
            r`$\forall M\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)>M$`,
            r`$\exists M\in\mathbb{R},\ \exists x\in\mathbb{R},\ f(x)>M$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La proposition s'écrit $\exists M\in\mathbb{R},\ Q(M)$ où $Q(M)$ est « $\forall x\in\mathbb{R},\ f(x)\leqslant M$ ». La négation d'une existentielle est une universelle : on passe à $\forall M\in\mathbb{R}$ et l'on nie $Q(M)$.

La négation de « $\forall x\in\mathbb{R},\ f(x)\leqslant M$ » est « $\exists x\in\mathbb{R},\ f(x)>M$ » : on change le quantificateur $\forall$ en $\exists$ et on remplace $f(x)\leqslant M$ par sa négation $f(x)>M$.

En réunissant, la négation demandée est
$$\forall M\in\mathbb{R},\ \exists x\in\mathbb{R},\ f(x)>M.$$
C'est la proposition 1 (indice 0). Elle exprime que $f$ n'est pas majorée : pour tout réel $M$, on peut trouver un réel $x$ tel que $f(x)$ dépasse $M$.

Les autres propositions sont incorrectes :
- les propositions 2 et 4 conservent le quantificateur $\exists$ : nier « il existe $M$ » donne « pour tout $M$ » ;
- la proposition 3 remplace $\exists x$ par $\forall x$ : nier « pour tout $x$ » donne « il existe $x$ » ;
- la proposition 4 conserve aussi $\exists x$.

La bonne réponse est donc la proposition 1 (indice 0).`,
          skills: ["Quantificateurs", "Négation", "Majoration"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes sur des réels ou des entiers, lesquelles sont vraies ?`,
          options: [
            r`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ y>x$.`,
            r`$\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ y>x$.`,
            r`La négation de « $\exists x\in\mathbb{R},\ f(x)>0$ » est « $\forall x\in\mathbb{R},\ f(x)\leqslant 0$ ».`,
            r`$\forall n\in\mathbb{N},\ \exists p\in\mathbb{N},\ p>n$.`,
            r`$\exists p\in\mathbb{N},\ \forall n\in\mathbb{N},\ p>n$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Examinons chaque proposition.

- **Proposition 1.** « $\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ y>x$ » : pour tout réel $x$, on peut choisir $y=x+1$, qui est un réel vérifiant $y>x$. Vraie. Le $y$ dépend de $x$.

- **Proposition 2.** « $\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ y>x$ » signifierait qu'il existe un réel $y$ strictement supérieur à **tous** les réels. C'est faux : pour un tel $y$, on pourrait prendre $x=y+1$ et l'on aurait $y>y+1$, impossible. Fausse. Comparer avec la proposition 1 : l'échange des quantificateurs change complètement le sens.

- **Proposition 3.** Nier « $\exists x\in\mathbb{R},\ f(x)>0$ » donne « $\forall x\in\mathbb{R},\ \neg(f(x)>0)$ », c'est-à-dire « $\forall x\in\mathbb{R},\ f(x)\leqslant 0$ ». Vraie.

- **Proposition 4.** « $\forall n\in\mathbb{N},\ \exists p\in\mathbb{N},\ p>n$ » : pour tout entier $n$, on peut choisir $p=n+1\in\mathbb{N}$, qui vérifie $p>n$. Vraie.

- **Proposition 5.** « $\exists p\in\mathbb{N},\ \forall n\in\mathbb{N},\ p>n$ » affirmerait qu'il existe un entier naturel strictement supérieur à tous les entiers naturels. C'est faux : pour un entier $p$ donné, l'entier $n=p+1$ vérifie $n>p$. Fausse.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Quantificateurs", "Ordre des quantificateurs", "Négation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien y a-t-il d'entiers $n$ tels que $1\leqslant n\leqslant 30$ et pour lesquels l'implication « $n$ est divisible par $2\Rightarrow n$ n'est pas divisible par $3$ » est vraie ?`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.5,
          solution: r`Notons $P(n)$ : « $n$ est divisible par $2$ » et $Q(n)$ : « $n$ n'est pas divisible par $3$ ». L'implication $P(n)\Rightarrow Q(n)$ est fausse si et seulement si $P(n)$ est vraie et $Q(n)$ fausse, c'est-à-dire si $n$ est divisible par $2$ **et** $n$ est divisible par $3$. Cela équivaut à « $n$ est divisible par $6$ ».

Parmi les entiers de $1$ à $30$, les multiples de $6$ sont
$$6,\ 12,\ 18,\ 24,\ 30,$$
soit $\dfrac{30}{6}=5$ entiers. Pour ces $5$ entiers, l'implication est fausse (l'antécédent est vrai et le conséquent est faux). Pour les $30-5=25$ autres entiers, l'implication est vraie : soit $n$ n'est pas divisible par $2$ (l'antécédent est faux, l'implication est vraie), soit $n$ est divisible par $2$ mais pas par $3$ (les deux propositions sont vraies).

Il y a donc
$$25$$
entiers $n\in\{1,\ldots,30\}$ pour lesquels l'implication est vraie.`,
          skills: ["Implication", "Valeur de vérité", "Divisibilité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Invariants de boucle et complexité",
      statement: r`On considère les trois fonctions Python suivantes :
$$\begin{array}{l}
\texttt{def\ somme\_carres(n):}\\
\texttt{\ \ \ \ s\ =\ 0}\\
\texttt{\ \ \ \ for\ k\ in\ range(1,\ n+1):}\\
\texttt{\ \ \ \ \ \ \ \ s\ =\ s\ +\ k*k}\\
\texttt{\ \ \ \ return\ s}
\end{array}$$
$$\begin{array}{l}
\texttt{def\ indice\_max(L):}\\
\texttt{\ \ \ \ imax\ =\ 0}\\
\texttt{\ \ \ \ for\ i\ in\ range(1,\ len(L)):}\\
\texttt{\ \ \ \ \ \ \ \ if\ L[i]\ >\ L[imax]:}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ imax\ =\ i}\\
\texttt{\ \ \ \ return\ imax}
\end{array}$$
$$\begin{array}{l}
\texttt{def\ f(n):}\\
\texttt{\ \ \ \ p\ =\ 1}\\
\texttt{\ \ \ \ k\ =\ 0}\\
\texttt{\ \ \ \ while\ p\ <=\ n:}\\
\texttt{\ \ \ \ \ \ \ \ p\ =\ p\ *\ 2}\\
\texttt{\ \ \ \ \ \ \ \ k\ =\ k\ +\ 1}\\
\texttt{\ \ \ \ return\ k}
\end{array}$$
Dans la fonction $\texttt{indice\_max}$, la liste $L$ est supposée non vide.`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Que renvoie l'appel $\texttt{f(100)}$ ?`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons la boucle $\texttt{while\ p\ <=\ n}$ avec $n=100$. La variable $p$ part de $1$ et double à chaque tour, tandis que $k$ compte le nombre de tours effectués.

- Tour 1 : $p=1\leqslant 100$, donc $p$ devient $2$ et $k$ devient $1$.
- Tour 2 : $p=2\leqslant 100$, donc $p=4$, $k=2$.
- Tour 3 : $p=4\leqslant 100$, donc $p=8$, $k=3$.
- Tour 4 : $p=8\leqslant 100$, donc $p=16$, $k=4$.
- Tour 5 : $p=16\leqslant 100$, donc $p=32$, $k=5$.
- Tour 6 : $p=32\leqslant 100$, donc $p=64$, $k=6$.
- Tour 7 : $p=64\leqslant 100$, donc $p=128$, $k=7$.
- Le test $p=128\leqslant 100$ est faux : la boucle s'arrête.

La fonction renvoie donc
$$k=7.$$
On remarque que $2^6=64\leqslant 100<128=2^7$ : $k$ est le plus petit entier tel que $2^k>n$.`,
          skills: ["Boucle while", "Lecture de code", "Puissances de 2"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Dans la fonction $\texttt{f}$, à chaque passage au début du corps de la boucle $\texttt{while}$ (après le test), quelle relation lie les variables $p$ et $k$ ?`,
          options: [
            r`$p=2^k$`,
            r`$p=k+1$`,
            r`$p=2k$`,
            r`$p=k^2$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Initialement, $p=1=2^0$ et $k=0$ : la relation $p=2^k$ est vraie avant le premier tour. Supposons qu'à un tour donné, on ait $p=2^k$ et que le test $p\leqslant n$ soit vrai. Alors après les deux instructions du corps :
$$p_{\text{nouveau}}=2p=2\times 2^k=2^{k+1},\qquad k_{\text{nouveau}}=k+1,$$
donc la relation $p=2^k$ est encore vraie au tour suivant. Par invariant de boucle, elle est vraie à chaque entrée dans le corps, et encore à la sortie : la fonction renvoie $k$ tel que $p=2^k$ soit le plus petit $2^k>n$.

La bonne réponse est donc la proposition 1 (indice 0).

Les autres relations sont fausses dès le deuxième tour : par exemple $k=1$ donne $p=2$, alors que $k+1=2$ coïncide seulement par hasard au premier tour, $2k=2$ aussi, mais au tour suivant $k=2$, $p=4$ tandis que $k+1=3$, $2k=4$, $k^2=4$ ; au tour $k=3$, $p=8$ n'est égal ni à $k+1=4$, ni à $2k=6$, ni à $k^2=9$.`,
          skills: ["Invariant de boucle", "Boucle while", "Puissances de 2"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`Parmi les cinq affirmations suivantes sur les fonctions de l'énoncé, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n\geqslant 1$, la fonction $\texttt{f(n)}$ effectue exactement $\lfloor\log_2 n\rfloor+1$ tours de boucle ; sa complexité est donc $O(\log n)$.`,
            r`Dans $\texttt{indice\_max(L)}$, la valeur renvoyée est l'indice de la première occurrence du maximum de $L$.`,
            r`Si l'on remplace la condition $\texttt{L[i]\ >\ L[imax]}$ par $\texttt{L[i]\ >=\ L[imax]}$ dans $\texttt{indice\_max}$, la fonction renvoie toujours le même indice.`,
            r`La fonction $\texttt{somme\_carres(n)}$ effectue $n$ multiplications et $n$ additions, et sa complexité est $O(n)$.`,
            r`Une recherche linéaire dans une liste triée est de complexité $O(\log n)$, car la liste est triée.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** La boucle s'arrête au premier entier $k$ tel que $2^k>n$. Or $2^k>n$ équivaut à $k>\log_2 n$. Le plus petit entier strictement supérieur à $\log_2 n$ est $\lfloor\log_2 n\rfloor+1$ (en effet, si $m=\lfloor\log_2 n\rfloor$, alors $m\leqslant \log_2 n<m+1$, donc le premier entier strictement supérieur est $m+1$). La fonction effectue donc $\lfloor\log_2 n\rfloor+1$ tours, ce qui est logarithmique : $O(\log n)$. Vraie.

- **Affirmation 2.** L'algorithme parcourt la liste et met à jour $\texttt{imax}$ lorsque $L[i]>L[\texttt{imax}]$ (inégalité stricte). L'indice $\texttt{imax}$ n'est donc modifié que lorsqu'on rencontre une valeur strictement supérieure au maximum courant : si le maximum apparaît plusieurs fois, c'est sa première occurrence qui est conservée. Vraie.

- **Affirmation 3.** Avec la condition large $\texttt{>=}$, $\texttt{imax}$ est modifié à chaque fois que l'on rencontre une valeur égale au maximum courant : la fonction renverrait alors l'indice de la **dernière** occurrence du maximum. Par exemple, pour $L=[2,5,3,5]$, elle renverrait $3$ au lieu de $1$. Fausse.

- **Affirmation 4.** La boucle $\texttt{for\ k\ in\ range(1,\ n+1)}$ effectue $n$ tours ; à chaque tour, on calcule $k*k$ (une multiplication) et on ajoute le résultat à $s$ (une addition). Le coût est donc linéaire en $n$, de complexité $O(n)$. Vraie.

- **Affirmation 5.** Une recherche **linéaire** parcourt les éléments un par un, même dans une liste triée : elle effectue jusqu'à $n$ comparaisons, soit $O(n)$. C'est la recherche **dichotomique** qui tire parti du tri pour obtenir $O(\log n)$. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Complexité", "Invariant de boucle", "Recherche linéaire", "Maximum"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Dichotomie et méthode de Newton",
      statement: r`**Partie A — Dichotomie.** Soit $h$ la fonction définie sur $[0\,;\,1]$ par
$$h(x)=e^x+x-2.$$
On admet que $h$ est strictement croissante sur $[0\,;\,1]$, que $h(0)=-1<0$ et que $h(1)=e-1>0$. L'équation $h(x)=0$ admet donc une unique solution $\alpha$ dans $[0\,;\,1]$.

On applique l'algorithme de dichotomie à partir de $[a\,;\,b]=[0\,;\,1]$ : à chaque itération, on calcule le milieu $m=\dfrac{a+b}{2}$ ; si $h(m)\leqslant 0$ on pose $a=m$, sinon on pose $b=m$. Après $n$ itérations, $\alpha$ appartient à l'intervalle $[a\,;\,b]$ de largeur $\dfrac{1}{2^n}$.

**Partie B — Méthode de Newton.** Soit $g$ la fonction définie sur $\mathbb{R}$ par
$$g(x)=x^3-2,\qquad g'(x)=3x^2.$$
La méthode de Newton définit une suite $(x_n)$ par
$$x_{n+1}=x_n-\frac{g(x_n)}{g'(x_n)}$$
lorsque $g'(x_n)\neq 0$. On choisit $x_0=1$ ; ainsi $x_0$ est proche de la racine cubique $\sqrt[3]{2}$ de $g$.`,
      questions: [
        {
          id: "7",
          label: "1.",
          prompt: r`Dans la partie A, combien d'itérations faut-il au minimum pour que le milieu de l'intervalle final approche $\alpha$ à $10^{-3}$ près (c'est-à-dire que l'écart entre ce milieu et $\alpha$ soit inférieur ou égal à $10^{-3}$) ?`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Après $n$ itérations, $\alpha$ appartient à l'intervalle $[a\,;\,b]$ de largeur $\dfrac{1}{2^n}$. Le milieu $m=\dfrac{a+b}{2}$ de cet intervalle vérifie donc
$$\left|m-\alpha\right|\leqslant\frac{b-a}{2}=\frac{1}{2^{n+1}}.$$
On cherche le plus petit entier $n$ tel que
$$\frac{1}{2^{n+1}}\leqslant 10^{-3}.$$
Cette inégalité équivaut à $2^{n+1}\geqslant 1\,000$. Or
$$2^9=512<1\,000,\qquad 2^{10}=1\,024\geqslant 1\,000.$$
Donc $n+1\geqslant 10$, soit
$$n\geqslant 9.$$
Le plus petit entier convenable est donc $n=9$.

Vérifions : pour $n=8$, l'erreur est majorée par $\dfrac{1}{2^9}=\dfrac{1}{512}\approx 0{,}00195>10^{-3}$ ; pour $n=9$, elle est majorée par $\dfrac{1}{2^{10}}=\dfrac{1}{1\,024}\approx 0{,}000977\leqslant 10^{-3}$. L'encadrement par le milieu divise la largeur par $2$ et permet donc d'économiser une itération par rapport à la seule largeur de l'intervalle.`,
          skills: ["Dichotomie", "Erreur", "Inéquation"],
        },
        {
          id: "8",
          label: "2.",
          prompt: r`Dans la partie B, calculer $x_1$ obtenu par la méthode de Newton à partir de $x_0=1$.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 1.5,
          solution: r`On a $g(x)=x^3-2$ et $g'(x)=3x^2$. Pour $x_0=1$ :
$$g(1)=1^3-2=-1,\qquad g'(1)=3\times 1^2=3.$$
La relation de Newton donne
$$x_1=x_0-\frac{g(x_0)}{g'(x_0)}=1-\frac{-1}{3}=1+\frac13=\frac43.$$
Ainsi,
$$x_1=\frac43\approx 1{,}333.$$
Vérifions la cohérence : $\sqrt[3]{2}\approx 1{,}2599$, et $x_1\approx 1{,}333$ s'en rapproche (l'erreur passe d'environ $0{,}26$ pour $x_0=1$ à environ $0{,}074$ pour $x_1$). On peut aussi écrire la relation sous la forme
$$x_{n+1}=x_n-\frac{x_n^3-2}{3x_n^2}=\frac{2x_n^3+2}{3x_n^2},$$
ce qui donne bien $x_1=\dfrac{2+2}{3}=\dfrac43$.`,
          skills: ["Méthode de Newton", "Dérivation", "Calcul numérique"],
        },
        {
          id: "9",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes comparant la dichotomie et la méthode de Newton, laquelle est vraie ?`,
          options: [
            r`La dichotomie ne demande que des évaluations de $h$ et des tests de signe, et l'erreur y est divisée par $2$ à chaque itération ; la méthode de Newton demande le calcul de la dérivée mais converge quadratiquement lorsque $x_0$ est assez proche de la racine.`,
            r`La méthode de Newton divise l'intervalle de recherche par $2$ à chaque itération.`,
            r`La méthode de dichotomie nécessite le calcul de la dérivée $g'$ de la fonction.`,
            r`La méthode de Newton est exactement la méthode de la sécante lorsque $g'(x_n)=0$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** La dichotomie utilise uniquement le signe de $h$ aux bornes et au milieu : elle ne demande aucune dérivée, et la largeur de l'intervalle est divisée par $2$ à chaque itération (convergence dite linéaire). La méthode de Newton utilise $g$ et $g'$ ; lorsque $x_0$ est assez proche de la racine et que $g'(x_0)\neq 0$, l'erreur est à peu près élevée au carré à chaque étape (convergence quadratique), ce qui double le nombre de décimales exactes. Vraie.

- **Affirmation 2.** La méthode de Newton ne raisonne pas par intervalle : elle remplace la courbe par sa tangente et n'encadre pas nécessairement la racine. Elle ne divise donc pas un intervalle par $2$. Fausse.

- **Affirmation 3.** La dichotomie n'utilise que le signe de la fonction, pas sa dérivée. Fausse.

- **Affirmation 4.** Si $g'(x_n)=0$, la formule de Newton n'est pas définie (division par $0$) ; elle est d'ailleurs remplacée par la sécante lorsque la dérivée est coûteuse à calculer, ce qui n'a rien à voir avec une dérivée nulle. Fausse.

La bonne réponse est donc l'affirmation 1 (indice 0).`,
          skills: ["Dichotomie", "Newton", "Convergence", "Comparaison"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Méthode des rectangles et Monte-Carlo",
      statement: r`On veut calculer l'intégrale
$$I=\int_0^1 x^2\,dx=\frac13.$$

**Partie A — Méthode des rectangles à gauche.** Pour un entier $n\geqslant 1$, on pose $h=\dfrac1n$ et $x_k=kh$ pour $k=0,1,\ldots,n$. La méthode des rectangles à gauche approche $I$ par
$$S_n=h\sum_{k=0}^{n-1}f(x_k),\qquad f(x)=x^2.$$
Ainsi, $S_n$ est l'aire des $n$ rectangles de largeur $h$ et de hauteur $f(x_k)$ au-dessus de chacun des intervalles $[x_k\,;\,x_{k+1}]$.

**Partie B — Méthode de Monte-Carlo.** Soit $U$ une variable aléatoire de loi uniforme sur $[0\,;\,1]$. On rappelle que, pour tout entier $k\geqslant 1$,
$$E(U^k)=\int_0^1 x^k\,dx=\frac{1}{k+1},$$
et que la formule de König–Huygens donne $V(Y)=E(Y^2)-\big(E(Y)\big)^2$. `,
      questions: [
        {
          id: "10",
          label: "1.",
          prompt: r`Dans la partie A, calculer $S_4$, l'approximation de $I$ par la méthode des rectangles à gauche avec $n=4$ rectangles.`,
          answer: { type: "numeric", value: 0.21875, tolerance: 0 },
          points: 1.5,
          solution: r`Avec $n=4$, on a $h=\dfrac14=0{,}25$ et les points de subdivision sont
$$x_0=0,\qquad x_1=\frac14,\qquad x_2=\frac12,\qquad x_3=\frac34,\qquad x_4=1.$$
La méthode des rectangles à gauche utilise les hauteurs $f(x_0),f(x_1),f(x_2),f(x_3)$ (on n'utilise pas $f(x_4)$) :
$$S_4=\frac14\left(\left(\frac14\right)^2+\left(\frac12\right)^2+\left(\frac34\right)^2\right).$$
Calculons la somme entre parenthèses :
$$0+\frac{1}{16}+\frac{4}{16}+\frac{9}{16}=\frac{14}{16}=\frac78.$$
Ainsi,
$$S_4=\frac14\times\frac78=\frac{7}{32}=0{,}21875.$$
(Ce nombre est exact et décimal, car $7/32=0{,}21875$.)

Vérifions la cohérence : $S_4=0{,}21875<\dfrac13\approx 0{,}3333$ ; la méthode des rectangles à gauche sous-estime l'intégrale car $x\mapsto x^2$ est croissante sur $[0\,;\,1]$. L'erreur vaut $\dfrac13-\dfrac{7}{32}=\dfrac{32-21}{96}=\dfrac{11}{96}\approx 0{,}115$.`,
          skills: ["Méthode des rectangles", "Calcul intégral", "Subdivision"],
        },
        {
          id: "11",
          label: "2.",
          prompt: r`Parmi les quatre affirmations suivantes sur la méthode des rectangles à gauche, laquelle est vraie lorsque $f$ est croissante sur $[a\,;\,b]$ ?`,
          options: [
            r`La méthode des rectangles à gauche sous-estime l'intégrale $\int_a^b f(x)\,dx$, et l'erreur commise est de l'ordre de $\dfrac{1}{n}$ lorsque $n$ grandit.`,
            r`La méthode des rectangles à gauche surestime l'intégrale $\int_a^b f(x)\,dx$, et l'erreur est de l'ordre de $\dfrac{1}{n}$.`,
            r`La méthode des rectangles à gauche sous-estime l'intégrale, et l'erreur est de l'ordre de $\dfrac{1}{n^2}$ pour toute fonction croissante.`,
            r`La méthode de Monte-Carlo donne une erreur déterministe majorée par $\dfrac{1}{n}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** Sur chaque intervalle $[x_k\,;\,x_{k+1}]$, la fonction $f$ est croissante, donc pour tout $x\in[x_k\,;\,x_{k+1}]$, on a $f(x)\geqslant f(x_k)$. En intégrant sur l'intervalle :
$$\int_{x_k}^{x_{k+1}}f(x)\,dx\geqslant \int_{x_k}^{x_{k+1}}f(x_k)\,dx=h\,f(x_k).$$
En sommant pour $k=0,\ldots,n-1$, on obtient $\int_a^b f(x)\,dx\geqslant S_n$ : la méthode des rectangles à gauche sous-estime l'intégrale. Pour une fonction monotone, l'erreur est majorée par $\dfrac{(b-a)h}{1}\times\sup|f'|$ ou plus simplement de l'ordre de $\dfrac{1}{n}$ (elle est proportionnelle au pas $h=1/n$ ; pour $x^2$ sur $[0\,;\,1]$, elle vaut exactement $\dfrac13-S_n\sim\dfrac{1}{2n}$). Vraie.

- **Affirmation 2.** Elle sous-estime et non surestime pour une fonction croissante (c'est l'inverse pour les rectangles à droite). Fausse.

- **Affirmation 3.** L'erreur des rectangles à gauche est d'ordre $1/n$ (comme le pas $h$), et non $1/n^2$ ; c'est la méthode du point milieu qui est d'ordre $1/n^2$ pour une fonction lisse. Fausse.

- **Affirmation 4.** La méthode de Monte-Carlo est aléatoire : l'erreur est une variable aléatoire dont l'ordre de grandeur est $\sigma/\sqrt n$ (en probabilité), et non une erreur déterministe majorée par $1/n$. Fausse.

La bonne réponse est donc l'affirmation 1 (indice 0).`,
          skills: ["Méthode des rectangles", "Monotonie", "Ordre de l'erreur"],
        },
        {
          id: "12",
          label: "3.",
          prompt: r`Dans la partie B, on pose $Y=U^2$ et l'on considère $n$ variables indépendantes $Y_1,\ldots,Y_n$ de même loi que $Y$, puis
$$M_n=\frac{Y_1+\cdots+Y_n}{n}.$$
En utilisant l'inégalité de concentration, déterminer le plus petit entier naturel $n$ tel que
$$P\left(\left|M_n-\frac13\right|\geqslant 0{,}01\right)\leqslant 0{,}05.$$
Donner cet entier.`,
          answer: { type: "numeric", value: 17778, tolerance: 0 },
          points: 2,
          solution: r`Commençons par calculer l'espérance et la variance de $Y=U^2$.

**Espérance.** D'après l'énoncé avec $k=2$ :
$$E(Y)=E(U^2)=\frac{1}{2+1}=\frac13.$$
On retrouve $E(Y)=I$ : la méthode de Monte-Carlo estime bien l'intégrale.

**Variance.** Calculons $E(Y^2)=E(U^4)$ avec $k=4$ :
$$E(Y^2)=\frac{1}{4+1}=\frac15.$$
La formule de König–Huygens donne
$$V(Y)=E(Y^2)-\big(E(Y)\big)^2=\frac15-\left(\frac13\right)^2=\frac15-\frac19=\frac{9-5}{45}=\frac{4}{45}.$$

**Concentration.** Les variables $Y_i$ sont indépendantes, de même loi, d'espérance $\dfrac13$ et de variance $\dfrac{4}{45}$. La variable $M_n$ a donc pour espérance $\dfrac13$ et pour variance
$$V(M_n)=\frac{V(Y)}{n}=\frac{4}{45n}.$$
L'inégalité de concentration appliquée avec $\delta=0{,}01$ donne
$$P\left(\left|M_n-\frac13\right|\geqslant 0{,}01\right)\leqslant\frac{4}{45n\times 0{,}01^2}=\frac{4}{45n\times 0{,}0001}=\frac{40\,000}{45n}=\frac{8\,000}{9n}.$$
Il suffit donc que
$$\frac{8\,000}{9n}\leqslant 0{,}05=\frac{1}{20}.$$
Comme $n>0$, cela équivaut à
$$8\,000\times 20\leqslant 9n\iff 160\,000\leqslant 9n\iff n\geqslant\frac{160\,000}{9}.$$
Or
$$\frac{160\,000}{9}=17\,777{,}777\ldots$$
Le plus petit entier naturel qui convient est donc
$$n=17\,778.$$
Vérifions : pour $n=17\,778$, le majorant vaut $\dfrac{8\,000}{9\times 17\,778}=\dfrac{8\,000}{160\,002}\approx 0{,}0499994\leqslant 0{,}05$ ; pour $n=17\,777$, il vaut $\dfrac{8\,000}{159\,993}\approx 0{,}050002>0{,}05$. Il faut donc environ $17\,778$ simulations pour garantir une précision de $0{,}01$ avec un risque d'au plus $5\,\%$ ; l'erreur typique décroît comme $\sigma/\sqrt n$, beaucoup plus lentement que pour la méthode des rectangles.`,
          skills: ["Monte-Carlo", "Variance", "Inégalité de concentration", "Inéquation"],
        },
      ],
    },
  ],
};

export default exam;
