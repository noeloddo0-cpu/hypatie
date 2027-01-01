import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques n°2.
 * Méthodes de démonstration (contraposée, absurde, disjonction de cas, contre-exemple),
 * listes et tri par sélection en Python, complexité, Newton et sécante.
 */
const exam: Exam = {
  id: "llg-tle-logique-algorithmique-2",
  levelId: "terminale",
  chapterId: "tle-logique-algorithmique",
  title:
    "Devoir type LLG / Henry-IV — Logique, algorithmique et méthodes numériques (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : choix d'une méthode de démonstration, démonstrations par contraposée et par disjonction de cas, manipulation de listes et tri par sélection en Python, complexité, méthode de Newton et méthode de la sécante. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Méthodes de démonstration",
    "Python",
    "Tri par sélection",
    "Complexité",
    "Newton",
    "Sécante",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Choisir et rédiger une démonstration",
      statement: r`On rappelle les principales méthodes de démonstration :
- **démonstration directe** : on suppose $P$ vraie et l'on démontre $Q$ ;
- **démonstration par contraposée** : pour prouver $P\Rightarrow Q$, on suppose $\neg Q$ et l'on démontre $\neg P$ ;
- **raisonnement par l'absurde** : pour prouver une proposition $R$, on suppose $\neg R$ et l'on aboutit à une contradiction ;
- **disjonction de cas** : on partage l'ensemble des cas possibles en plusieurs parties que l'on étudie séparément ;
- **contre-exemple** : un seul élément qui ne vérifie pas une proposition universelle suffit à la réfuter.

Dans cet exercice, on applique ces méthodes à des énoncés portant sur des réels ou des entiers.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On veut démontrer la proposition : « pour tous réels $x$ et $y$, si $x+y>2$, alors $x>1$ ou $y>1$ ». On suppose que $x\leqslant 1$ et $y\leqslant 1$ et l'on en déduit que $x+y\leqslant 2$. Quelle méthode a été utilisée ?`,
          options: [
            r`Un raisonnement par contraposée.`,
            r`Un raisonnement par l'absurde.`,
            r`Une démonstration directe.`,
            r`Une disjonction de cas.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Notons $P$ la proposition « $x+y>2$ » et $Q$ la proposition « $x>1$ ou $y>1$ ». La négation de $Q$ est, d'après la loi de De Morgan,
$$\neg Q: \quad x\leqslant 1\ \text{et}\ y\leqslant 1.$$
La négation de $P$ est $\neg P:\ x+y\leqslant 2$. Le raisonnement décrit suppose $\neg Q$ et démontre $\neg P$ : il établit donc $\neg Q\Rightarrow\neg P$, ce qui est exactement la contraposée de $P\Rightarrow Q$. Il s'agit d'un raisonnement par contraposée, et la proposition initiale est bien démontrée.

Examinons les autres propositions :
- le raisonnement par l'absurde consisterait à supposer $P$ et $\neg Q$ (c'est-à-dire $x+y>2$, $x\leqslant 1$ et $y\leqslant 1$) et à en déduire une contradiction ; ce n'est pas ce qui est fait ici, même si les deux méthodes sont voisines ;
- la démonstration directe supposerait $x+y>2$ pour en déduire $x>1$ ou $y>1$ ;
- la disjonction de cas partagerait par exemple selon $x\leqslant 1$ ou $x>1$.

La bonne réponse est donc la proposition 1 (indice 0).`,
          skills: ["Contraposée", "Négation", "Méthodes de démonstration"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq affirmations suivantes sur les méthodes de démonstration, lesquelles sont vraies ?`,
          options: [
            r`Pour démontrer $P\Rightarrow Q$ par contraposée, on suppose $\neg Q$ et l'on démontre $\neg P$.`,
            r`Pour démontrer $P\Rightarrow Q$ par l'absurde, on peut supposer $P$ et $\neg Q$ et mettre en évidence une contradiction.`,
            r`La réciproque de « si $n$ est divisible par $4$, alors $n$ est pair » est « si $n$ est pair, alors $n$ est divisible par $4$ », et elle est vraie.`,
            r`Un exemple ne suffit jamais à démontrer une proposition universelle du type $\forall x\in E,\ P(x)$.`,
            r`Une disjonction de cas permet de démontrer une proposition universelle en n'étudiant qu'un seul cas particulier.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** C'est la définition du raisonnement par contraposée : $P\Rightarrow Q$ et $\neg Q\Rightarrow\neg P$ ont la même valeur de vérité. Vraie.

- **Affirmation 2.** Pour prouver $P\Rightarrow Q$ par l'absurde, on suppose que l'implication est fausse, c'est-à-dire que $P$ est vraie et que $Q$ est fausse ($P$ et $\neg Q$). Si l'on aboutit à une contradiction, l'implication est vraie. Vraie.

- **Affirmation 3.** La réciproque de « si $n$ est divisible par $4$, alors $n$ est pair » est bien « si $n$ est pair, alors $n$ est divisible par $4$ ». Mais elle est fausse : $n=2$ est pair et n'est pas divisible par $4$. Fausse.

- **Affirmation 4.** Une proposition universelle « $\forall x\in E,\ P(x)$ » affirme que $P(x)$ est vraie pour **tous** les $x$ de $E$. Montrer qu'elle est vraie pour un ou plusieurs exemples ne prouve rien pour les autres éléments : il faut en revanche un seul contre-exemple pour la réfuter. Vraie.

- **Affirmation 5.** Une disjonction de cas doit couvrir **tous** les cas possibles (et si possible des cas exhaustifs et disjoints) : étudier un seul cas ne suffit pas à démontrer une proposition universelle. Fausse.

Les affirmations vraies sont donc les affirmations 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Contraposée", "Absurde", "Réciproque", "Contre-exemple", "Disjonction de cas"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On admet que, pour tout entier $n$ tel que $0\leqslant n\leqslant 39$, le nombre $n^2+n+41$ est premier. Quel est le plus petit entier naturel $n$ tel que $n^2+n+41$ ne soit pas premier ?`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons un entier $n$ qui rende $n^2+n+41$ composé. Testons $n=40$ :
$$40^2+40+41=1\,600+40+41=1\,681.$$
Or
$$41^2=(40+1)^2=40^2+2\times 40+1=1\,600+80+1=1\,681.$$
Donc
$$40^2+40+41=41^2,$$
qui n'est pas un nombre premier (c'est le carré de $41$, avec $41\neq 1$ et $41\neq 41^2$).

Ainsi, pour $n=40$, la valeur $n^2+n+41$ n'est pas première, tandis que, par hypothèse, elle est première pour tout entier $n$ tel que $0\leqslant n\leqslant 39$. Le plus petit entier naturel qui fournit un contre-exemple est donc
$$n=40.$$
On peut comprendre pourquoi $n=40$ donne un carré : en écrivant
$$n^2+n+41=n(n+1)+41,$$
pour $n=40$ on obtient $n(n+1)=40\times 41$, donc
$$n(n+1)+41=40\times 41+41=41\times(40+1)=41^2.$$
Plus généralement, si $n$ est un multiple de $41$, alors $n^2+n+41$ est divisible par $41$ et strictement supérieur à $41$, donc n'est pas premier. Cet exemple illustre le fait qu'une propriété vérifiée pour de nombreuses valeurs (ici $40$ valeurs consécutives) peut échouer ensuite : un très grand nombre d'exemples ne remplace jamais une démonstration.`,
          skills: ["Contre-exemple", "Calcul numérique", "Nombres premiers"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien y a-t-il d'entiers $n$ tels que $1\leqslant n\leqslant 60$ et $n^2\equiv 1\pmod 8$ ?`,
          answer: { type: "numeric", value: 30, tolerance: 0 },
          points: 1.25,
          solution: r`Étudions le reste de $n^2$ modulo $8$ en raisonnant par disjonction de cas sur la parité de $n$.

**Si $n$ est pair**, écrivons $n=2k$. Alors
$$n^2=4k^2.$$
Si $k$ est pair, $k^2$ est multiple de $4$ donc $4k^2\equiv 0\pmod 8$ ; si $k$ est impair, $k^2\equiv 1\pmod 2$ donc $4k^2\equiv 4\pmod 8$. Dans les deux cas, $n^2\equiv 0$ ou $4\pmod 8$, et en particulier $n^2\not\equiv 1\pmod 8$.

**Si $n$ est impair**, écrivons $n=2k+1$. Alors
$$n^2=(2k+1)^2=4k^2+4k+1=4k(k+1)+1.$$
Or, parmi les deux entiers consécutifs $k$ et $k+1$, l'un est pair : le produit $k(k+1)$ est pair, donc $4k(k+1)$ est multiple de $8$. Ainsi
$$n^2\equiv 1\pmod 8.$$

La condition $n^2\equiv 1\pmod 8$ équivaut donc exactement à « $n$ est impair ». Entre $1$ et $60$, les entiers impairs sont $1,3,5,\ldots,59$, soit
$$\frac{60}{2}=30$$
entiers. Il y a donc
$$30$$
entiers $n\in\{1,\ldots,60\}$ tels que $n^2\equiv 1\pmod 8$.`,
          skills: ["Disjonction de cas", "Congruences", "Parité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Listes, tri par sélection et complexité",
      statement: r`On rappelle qu'une liste Python $L$ est une séquence ordonnée et modifiable, indexée de $0$ à $\texttt{len(L)\ -\ 1}$. La tranche $\texttt{L[i:j]}$ contient les éléments d'indices $i,i+1,\ldots,j-1$ (la borne $j$ est exclue) ; $\texttt{L.append(x)}$ ajoute l'élément $x$ en fin de liste ; $\texttt{len(L)}$ renvoie le nombre d'éléments de $L$.

On considère la fonction de tri par sélection suivante, qui range une liste en ordre croissant :
$$\begin{array}{l}
\texttt{def\ tri\_selection(L):}\\
\texttt{\ \ \ \ n\ =\ len(L)}\\
\texttt{\ \ \ \ for\ i\ in\ range(n-1):}\\
\texttt{\ \ \ \ \ \ \ \ imin\ =\ i}\\
\texttt{\ \ \ \ \ \ \ \ for\ j\ in\ range(i+1,\ n):}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ if\ L[j]\ <\ L[imin]:}\\
\texttt{\ \ \ \ \ \ \ \ \ \ \ \ \ \ \ \ imin\ =\ j}\\
\texttt{\ \ \ \ \ \ \ \ L[i],\ L[imin]\ =\ L[imin],\ L[i]}\\
\texttt{\ \ \ \ return\ L}
\end{array}$$
On rappelle qu'une affectation simultanée comme $\texttt{L[i],\ L[imin]\ =\ L[imin],\ L[i]}$ échange les deux éléments de la liste.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`On exécute le programme suivant :
$$\begin{array}{l}
\texttt{L\ =\ [12,\ 7,\ 19,\ 4,\ 15]}\\
\texttt{L[2]\ =\ L[0]\ +\ L[3]}\\
\texttt{L.append(L[1]\ *\ 2)}
\end{array}$$
Quelle est la somme des éléments de la tranche $\texttt{L[1:4]}$ à la fin de cette exécution ?`,
          answer: { type: "numeric", value: 27, tolerance: 0 },
          points: 1.5,
          solution: r`Déroulons les instructions dans l'ordre.

Au départ, $L=[12,7,19,4,15]$. Les indices vont de $0$ à $4$ : $L[0]=12$, $L[1]=7$, $L[2]=19$, $L[3]=4$, $L[4]=15$.

L'instruction $\texttt{L[2]\ =\ L[0]\ +\ L[3]}$ calcule $12+4=16$ et remplace l'élément d'indice $2$ : la liste devient
$$L=[12,7,16,4,15].$$
L'instruction $\texttt{L.append(L[1]\ *\ 2)}$ calcule $7\times 2=14$ et l'ajoute à la fin :
$$L=[12,7,16,4,15,14].$$
La tranche $\texttt{L[1:4]}$ contient les éléments d'indices $1$, $2$ et $3$ (la borne $4$ est exclue) :
$$L[1:4]=[7,16,4].$$
La somme demandée vaut donc
$$7+16+4=27.$$
On notera que l'élément d'indice $4$ (la valeur $15$) ne fait pas partie de la tranche, et que la valeur ajoutée par $\texttt{append}$ (l'indice $5$, valeur $14$) non plus.`,
          skills: ["Listes", "Indices", "Tranches", "Lecture de code"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Dans la fonction $\texttt{tri\_selection}$ ci-dessus, combien de fois la condition $\texttt{L[j]\ <\ L[imin]}$ est-elle évaluée au total lorsque la liste initiale comporte $10$ éléments ?`,
          answer: { type: "numeric", value: 45, tolerance: 0 },
          points: 1.5,
          solution: r`La variable $n$ vaut $10$. La boucle externe est $\texttt{for\ i\ in\ range(n-1)}$, donc $i$ prend les valeurs $0,1,\ldots,8$. Pour une valeur fixée de $i$, la boucle interne est $\texttt{for\ j\ in\ range(i+1,\ n)}$ : $j$ prend les valeurs $i+1,i+2,\ldots,9$, soit
$$9-(i+1)+1=9-i=n-1-i$$
valeurs. La condition est évaluée une fois pour chaque valeur de $j$, donc le nombre total d'évaluations est
$$(9-0)+(9-1)+(9-2)+\cdots +(9-8)=9+8+\cdots+1.$$
Cette somme vaut
$$\sum_{k=1}^{9}k=\frac{9\times 10}{2}=45.$$
Ainsi, la condition est évaluée
$$45$$
fois au total. Plus généralement, pour une liste de longueur $n$, le nombre total de comparaisons est
$$\sum_{i=0}^{n-2}(n-1-i)=1+2+\cdots+(n-1)=\frac{n(n-1)}{2},$$
ce qui est de l'ordre de $n^2/2$ : c'est le coût quadratique du tri par sélection.`,
          skills: ["Tri par sélection", "Boucles imbriquées", "Somme"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle donne la complexité asymptotique correcte de la recherche linéaire d'un élément dans une liste (dans le pire des cas) et du tri par sélection (dans le pire des cas) ?`,
          options: [
            r`Recherche linéaire : $O(\log n)$ ; tri par sélection : $O(n^2)$.`,
            r`Recherche linéaire : $O(n)$ ; tri par sélection : $O(n^2)$.`,
            r`Recherche linéaire : $O(n)$ ; tri par sélection : $O(n\log n)$.`,
            r`Recherche linéaire : $O(1)$ ; tri par sélection : $O(n^2)$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`**Recherche linéaire.** Pour chercher une valeur $v$ dans une liste de taille $n$, on parcourt les éléments dans l'ordre et on compare chacun à $v$. Dans le pire des cas (valeur absente ou en dernière position), on effectue $n$ comparaisons. Le coût est donc proportionnel à $n$, soit une complexité $O(n)$. On ne peut pas garantir mieux avec un parcours séquentiel : $O(\log n)$ serait le coût d'une recherche dichotomique, qui suppose la liste triée, et $O(1)$ serait un accès direct par indice, ce qui ne permet pas de retrouver une valeur inconnue.

**Tri par sélection.** La question précédente a montré que le nombre de comparaisons vaut $\dfrac{n(n-1)}{2}=\dfrac12 n^2-\dfrac12 n$, qui est un polynôme de degré $2$ en $n$ : le coût est donc $O(n^2)$. Le tri par insertion a lui aussi un coût quadratique dans le pire des cas ; les algorithmes en $O(n\log n)$ comme le tri par fusion dépassent ce qui est fait ici.

La bonne réponse est donc la proposition 2 (indice 1) : recherche linéaire $O(n)$ et tri par sélection $O(n^2)$.`,
          skills: ["Complexité", "Recherche linéaire", "Tri par sélection"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes sur les listes en Python, lesquelles sont vraies ?`,
          options: [
            r`Pour une liste $L$, $\texttt{len(L)}$ renvoie le nombre d'éléments de $L$.`,
            r`Pour $L=[3,8,5,12,7]$, la compréhension $\texttt{[x\ for\ x\ in\ L\ if\ x\ \%\ 2\ ==\ 0]}$ vaut $[8,12]$.`,
            r`Une liste Python a une taille fixe définie à sa création : on ne peut pas lui ajouter d'élément.`,
            r`Le programme $\texttt{for\ x\ in\ L:\ x\ =\ 0}$ remplace tous les éléments de $L$ par $0$.`,
            r`Une recherche linéaire dans une liste de taille $n$ effectue au plus $n$ comparaisons.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** $\texttt{len(L)}$ renvoie le nombre d'éléments de la liste $L$ (sa longueur). Pour $L=[3,8,5,12,7]$, $\texttt{len(L)}$ vaut $5$. Vraie.

- **Affirmation 2.** La compréhension $\texttt{[x\ for\ x\ in\ L\ if\ x\ \%\ 2\ ==\ 0]}$ (soit « $x$ pour $x$ dans $L$ si $x$ est pair ») sélectionne les éléments pairs de $L$ dans l'ordre : $8$ et $12$. Elle vaut donc $[8,12]$. Vraie.

- **Affirmation 3.** Une liste Python est modifiable et de taille variable : on peut lui ajouter des éléments avec $\texttt{append}$, en supprimer, etc. Fausse.

- **Affirmation 4.** La boucle $\texttt{for\ x\ in\ L}$ affecte à $x$ une copie de chaque élément de $L$. L'instruction $\texttt{x\ =\ 0}$ modifie la variable $x$, pas l'élément de la liste. Pour modifier la liste, il faut écrire par exemple $\texttt{L[i]\ =\ 0}$ ou utiliser une compréhension $\texttt{[0\ for\ x\ in\ L]}$. Fausse.

- **Affirmation 5.** La recherche linéaire compare tour à tour chaque élément à la valeur cherchée. Si la valeur est présente, on s'arrête au plus tard au dernier élément ; si elle est absente, on effectue exactement $n$ comparaisons. Le nombre de comparaisons est donc au plus $n$. Vraie.

Les affirmations vraies sont donc les affirmations 1, 2 et 5 (indices 0, 1 et 4).`,
          skills: ["Listes", "Compréhensions", "Recherche linéaire", "Boucle for"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Newton et sécante",
      statement: r`**Partie A — Méthode de Newton.** Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x)=x^2-5,\qquad f'(x)=2x.$$
La méthode de Newton appliquée à la recherche du zéro positif $\sqrt5$ de $f$ définit une suite $(x_n)$ par
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}=x_n-\frac{x_n^2-5}{2x_n},$$
lorsque $x_n\neq 0$. On choisit $x_0=2$.

**Partie B — Méthode de la sécante.** Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x)=x^2-3$. La méthode de la sécante, à partir de deux valeurs initiales $x_0$ et $x_1$ distinctes, définit une suite $(x_n)$ par
$$x_{n+1}=x_n-g(x_n)\,\frac{x_n-x_{n-1}}{g(x_n)-g(x_{n-1})}.$$
On choisit $x_0=1$ et $x_1=2$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Dans la partie A, calculer $x_1$ puis $x_2$. Donner $x_2$ arrondi à $10^{-4}$ près.`,
          answer: { type: "numeric", value: 2.2361, tolerance: 0.0001 },
          points: 2.25,
          solution: r`On a $x_0=2$. La relation de récurrence s'écrit
$$x_{n+1}=x_n-\frac{x_n^2-5}{2x_n}=\frac{2x_n^2-x_n^2+5}{2x_n}=\frac{x_n^2+5}{2x_n}=\frac12\left(x_n+\frac{5}{x_n}\right).$$

**Calcul de $x_1$.** Avec $x_0=2$ :
$$x_1=\frac12\left(2+\frac52\right)=\frac12\times\frac92=\frac94=2{,}25.$$

**Calcul de $x_2$.** Avec $x_1=\dfrac94$ :
$$x_2=\frac12\left(\frac94+\frac{5}{9/4}\right)=\frac12\left(\frac94+\frac{20}{9}\right)=\frac12\left(\frac{81}{36}+\frac{80}{36}\right)=\frac12\times\frac{161}{36}=\frac{161}{72}.$$
Or $\dfrac{161}{72}=2{,}236111\ldots$ (car $161=72\times 2+17$ et $17/72=0{,}236111\ldots$). Arrondi à $10^{-4}$ près :
$$x_2\approx 2{,}2361.$$
On vérifie la cohérence : $x_1=2{,}25>\sqrt5\approx 2{,}236068$, et $x_2\approx 2{,}2361$ approche déjà $\sqrt5$ à environ $4\times 10^{-5}$ près.`,
          skills: ["Méthode de Newton", "Suites", "Calcul fractionnaire", "Arrondi"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Parmi les quatre affirmations suivantes sur la méthode de Newton, laquelle est vraie ?`,
          options: [
            r`La méthode de Newton converge vers une racine pour tout choix de $x_0$, quelle que soit la fonction dérivable $f$.`,
            r`Lorsque $f$ est dérivable, que $f'(x_n)\neq 0$ et que $x_0$ est assez proche d'une racine $\alpha$ de $f$, la convergence est quadratique : le nombre de décimales exactes double environ à chaque itération.`,
            r`La méthode de Newton remplace localement la courbe par la sécante passant par deux points voisins.`,
            r`La relation de Newton s'écrit $x_{n+1}=x_n+\dfrac{f(x_n)}{f'(x_n)}$ pour toute fonction dérivable $f$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2.25,
          solution: r`Examinons chaque affirmation.

- **Affirmation 1.** C'est faux : la convergence de la méthode de Newton n'est pas garantie pour tout point de départ. Par exemple, pour $f(x)=x^3-2x+2$ et $x_0=0$, on a $f'(x)=3x^2-2$ ; on calcule $x_1=0-\dfrac{2}{-2}=1$, puis $f(1)=1$ et $f'(1)=1$, donc $x_2=1-1=0$ : la suite oscille entre $0$ et $1$ et ne converge pas. Fausse.

- **Affirmation 2.** Sous les hypothèses $f$ dérivable, $f'(x_n)\neq 0$ et $x_0$ suffisamment proche de la racine $\alpha$, la méthode de Newton converge vers $\alpha$ et l'erreur vérifie $\left|x_{n+1}-\alpha\right|\approx C\left|x_n-\alpha\right|^2$ : l'erreur est élevée au carré à chaque étape, ce qui double environ le nombre de décimales exactes. C'est l'intérêt majeur de la méthode. Vraie.

- **Affirmation 3.** La méthode de Newton remplace la courbe par sa **tangente** au point d'abscisse $x_n$ ; c'est la méthode de la sécante qui utilise la droite passant par deux points de la courbe. Fausse.

- **Affirmation 4.** La formule correcte est $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$ (avec un signe moins), et elle n'est définie que si $f'(x_n)\neq 0$. Fausse.

La bonne réponse est donc l'affirmation 2 (indice 1).`,
          skills: ["Méthode de Newton", "Convergence quadratique", "Tangente"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Dans la partie B, calculer $x_2$ par la méthode de la sécante à partir de $x_0=1$ et $x_1=2$.`,
          answer: { type: "numeric", value: 5 / 3 },
          points: 2.75,
          solution: r`On a $g(x)=x^2-3$. Calculons d'abord les valeurs utiles :
$$g(x_0)=g(1)=1^2-3=-2,\qquad g(x_1)=g(2)=2^2-3=1.$$
La formule de la sécante donne
$$x_2=x_1-g(x_1)\,\frac{x_1-x_0}{g(x_1)-g(x_0)}.$$
En remplaçant :
$$x_2=2-1\times\frac{2-1}{1-(-2)}=2-\frac{1}{3}=\frac{6}{3}-\frac{1}{3}=\frac53.$$
Ainsi,
$$x_2=\frac53\approx 1{,}667.$$

Vérifions la cohérence : $g(1)=-2<0$ et $g(2)=1>0$, donc $\sqrt3\approx 1{,}732$ est entre $x_0$ et $x_1$. La valeur $x_2=\dfrac53\approx 1{,}667$ est bien située entre $1$ et $2$, plus proche de $\sqrt3$ que $x_1=2$. En effet,
$$\left|x_1-\sqrt3\right|\approx 0{,}268,\qquad \left|x_2-\sqrt3\right|\approx 0{,}065,$$
ce qui montre l'accélération de la convergence par rapport à la dichotomie. Pour comprendre la formule : la droite sécante passant par $(x_0,g(x_0))$ et $(x_1,g(x_1))$ coupe l'axe des abscisses en $x_2$.`,
          skills: ["Méthode de la sécante", "Calcul numérique", "Convergence"],
        },
      ],
    },
  ],
};

export default exam;
