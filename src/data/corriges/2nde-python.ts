const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-python` (Algorithmique et programmation en Python).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-python-ex1": r`
**Étape 1 — Comprendre la boucle et les valeurs prises par i.**
Le programme initialise la variable $n$ à $3$. La boucle [[for i in range(4):]] répète le corps pour les valeurs de $i$ engendrées par [[range(4)]], c'est-à-dire $0$, $1$, $2$ et $3$ : la borne $4$ est exclue.

**Étape 2 — Dérouler les tours de boucle.**
À chaque tour, l'instruction [[n = n + i]] ajoute la valeur courante de $i$ à $n$ :
- $i = 0$ : $n = 3 + 0 = 3$ ;
- $i = 1$ : $n = 3 + 1 = 4$ ;
- $i = 2$ : $n = 4 + 2 = 6$ ;
- $i = 3$ : $n = 6 + 3 = 9$.

**Étape 3 — Écarter les autres propositions.**
- La proposition A ($6$) correspond à l'oubli du dernier tour ($i = 3$).
- La proposition B ($9$) est la valeur obtenue à la fin du déroulé.
- La proposition C ($10$) viendrait par exemple de la somme $1+2+3+4$, qui n'est pas ce que calcule le programme (la variable démarre à $3$ et $i$ ne prend pas la valeur $4$).
- La proposition D ($3$) est la valeur initiale : elle serait obtenue si la boucle ne modifiait pas $n$.

**Étape 4 — Vérification.**
On peut regrouper le calcul : $n = 3 + (0 + 1 + 2 + 3) = 3 + 6 = 9$. On retrouve bien le résultat du déroulé.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».
`,
  "2nde-python-ex2": r`
**Étape 1 — Comprendre la boucle while.**
La variable $k$ vaut initialement $1$. Une boucle [[while k < 20:]] teste la condition avant chaque tour : tant que $k < 20$, elle exécute le corps $\texttt{k = k * 2}$, qui double $k$.

**Étape 2 — Dérouler les tours.**
- Avant le 1er tour : $k = 1 < 20$, donc on double : $k = 2$.
- Avant le 2e tour : $k = 2 < 20$, donc $k = 4$.
- Avant le 3e tour : $k = 4 < 20$, donc $k = 8$.
- Avant le 4e tour : $k = 8 < 20$, donc $k = 16$.
- Avant le 5e tour : $k = 16 < 20$, donc $k = 32$.
- Avant le 6e tour : $k = 32 \ge 20$ : la condition est fausse, la boucle s'arrête.

**Étape 3 — Écarter les autres propositions.**
- A ($16$) : c'est la valeur de $k$ avant le dernier tour, qui vérifie encore $16 < 20$ mais n'est pas la valeur finale.
- B ($20$) : c'est le seuil de la condition, pas une valeur prise par $k$ (les valeurs sont des puissances de $2$).
- C ($32$) : c'est bien la valeur finale.
- D ($64$) : on l'obtiendrait en doublant encore $32$, alors que la condition $32 < 20$ est déjà fausse.

**Étape 4 — Vérification.**
$k$ prend les valeurs $1 \to 2 \to 4 \to 8 \to 16 \to 32$, soit $2^0, 2^1, 2^2, 2^3, 2^4, 2^5$. La dernière valeur est $32$, et $32 \ge 20$ arrête effectivement la boucle.

> **Conclusion.** La bonne réponse est la proposition C : « $32$ ».
`,
  "2nde-python-ex3": r`
**Étape 1 — Identifier la fonction et son paramètre.**
La fonction [[f]] est définie par [[def f(x):]] et son corps est $\texttt{return x * x + 1}$. Elle reçoit un nombre $x$ et renvoie le résultat de l'expression $x \times x + 1$.

**Étape 2 — Remplacer x par 4.**
Pour calculer $f(4)$, on substitue $x = 4$ dans l'expression :
$$f(4) = 4 \times 4 + 1.$$

**Étape 3 — Effectuer les calculs en respectant les priorités.**
La multiplication est prioritaire sur l'addition :
$$f(4) = 16 + 1 = 17.$$

**Étape 4 — Vérification.**
Le programme renvoie bien $x \times x + 1$, ce qui donne $4^2 + 1 = 16 + 1 = 17$. L'appel $f(4)$ a donc pour valeur $17$.

> **Conclusion.** On a $f(4) = \boxed{17}$.
`,
  "2nde-python-ex4": r`
**Étape 1 — Traduire la double inégalité.**
Dire que $x \in [2\,;\,5[$ signifie que $x$ est à la fois supérieur ou égal à $2$ et strictement inférieur à $5$ :
$$2 \le x < 5, \qquad\text{c'est-à-dire}\qquad x \ge 2 \text{ et } x < 5.$$

**Étape 2 — Choisir les opérateurs Python adaptés.**
- Le crochet est fermé en $2$ : la valeur $2$ est incluse, d'où l'opérateur [[>=]] (et non [[>]]).
- Le crochet est ouvert en $5$ : la valeur $5$ est exclue, d'où l'opérateur [[<]] (et non [[<=]]).
- Les deux conditions doivent être vraies simultanément : on les relie par le mot-clé logique [[and]] (le « et » mathématique).

On obtient la condition [[x >= 2 and x < 5]].

**Étape 3 — Écarter les autres propositions.**
- A : [[x > 2 and x < 5]] exclut $2$, donc décrit $]2\,;\,5[$.
- B : [[x >= 2 and x < 5]] décrit bien $[2\,;\,5[$.
- C : [[x >= 2 or x < 5]] utilise « ou » : tout réel vérifie au moins l'une des deux inégalités, ce qui ne convient pas.
- D : [[x > 2 and x <= 5]] décrit $]2\,;\,5]$, qui exclut $2$ et inclut $5$ : c'est l'intervalle opposé.

**Étape 4 — Vérification sur des valeurs test.**
Pour $x = 2$, la condition B donne $2 \ge 2$ (vrai) et $2 < 5$ (vrai) : $x = 2$ est accepté, comme il se doit. Pour $x = 5$, $5 < 5$ est faux : $5$ est refusé. Pour $x = 3$, les deux conditions sont vraies.

> **Conclusion.** La bonne réponse est la proposition B : « x >= 2 and x < 5 ».
`,
  "2nde-python-ex5": r`
**Étape 1 — Déterminer les valeurs prises par i.**
La boucle [[for i in range(1, 6):]] parcourt les entiers à partir de la borne $1$ (incluse) jusqu'à la borne $6$ (exclue) : $i$ prend donc successivement les valeurs $1$, $2$, $3$, $4$ et $5$.

**Étape 2 — Dérouler l'accumulation.**
La variable $s$ est initialisée à $0$ et chaque tour ajoute $i$ à $s$ :
- $i = 1$ : $s = 0 + 1 = 1$ ;
- $i = 2$ : $s = 1 + 2 = 3$ ;
- $i = 3$ : $s = 3 + 3 = 6$ ;
- $i = 4$ : $s = 6 + 4 = 10$ ;
- $i = 5$ : $s = 10 + 5 = 15$.

**Étape 3 — Vérification.**
On peut aussi utiliser la formule de la somme des entiers de $1$ à $5$ :
$$s = 1 + 2 + 3 + 4 + 5 = \frac{5 \times 6}{2} = 15.$$
Les deux méthodes donnent bien le même résultat.

> **Conclusion.** À la fin du programme, $s$ vaut $\boxed{15}$.
`,
  "2nde-python-ex6": r`
**Étape 1 — Identifier le rôle de la fonction.**
En Python, l'affichage dans la console (l'écran) se fait avec la fonction [[print]]. On lui passe entre parenthèses la valeur ou l'expression à afficher.

**Étape 2 — Montrer un exemple d'utilisation.**
Le programme [[print(2 + 3)]] calcule d'abord l'expression $2 + 3$, puis affiche le résultat $5$. De même, [[print("Bonjour")]] affiche le texte Bonjour.

**Étape 3 — Distinguer des autres fonctions.**
- [[input]] sert à lire une saisie tapée par l'utilisateur, pas à afficher un résultat.
- [[return]] est une instruction propre aux fonctions : elle renvoie une valeur à l'appelant sans rien faire apparaître à l'écran.
- [[print]] est donc bien la fonction d'affichage ; on l'écrit souvent avec des parenthèses, [[print()]].

> **Conclusion.** La fonction Python qui permet d'afficher une valeur à l'écran est « print » (ou « print() »).
`,
  "2nde-python-ex7": r`
**Étape 1 — Rappeler la caractérisation d'un entier pair.**
Un entier $x$ est pair si et seulement s'il est divisible par $2$, c'est-à-dire si le reste de sa division euclidienne par $2$ est égal à $0$. On peut alors écrire $x = 2k$ avec $k$ entier.

**Étape 2 — Identifier l'opérateur qui donne le reste.**
En Python, l'opérateur [[%]] donne le reste de la division euclidienne. Par exemple, $17 = 2 \times 8 + 1$, donc [[17 % 2]] vaut $1$ (impair), tandis que [[18 % 2]] vaut $0$ (pair). Le test de parité s'écrit donc [[x % 2 == 0]].

**Étape 3 — Écarter les autres propositions.**
- A : [[x / 2 == 0]] utilise la division réelle ; elle n'est vraie que pour $x = 0$, pas pour tous les nombres pairs.
- B : [[x % 2 == 0]] teste bien le reste nul, donc la parité.
- C : [[x // 2 == 0]] utilise la division entière : elle est vraie pour $x = 0$ et $x = 1$, pas seulement pour les nombres pairs.
- D : [[x % 2 == 1]] teste un reste égal à $1$, donc les entiers impairs.

**Étape 4 — Vérification sur un exemple.**
Pour $x = 14$ : $14 = 2 \times 7 + 0$, donc [[14 % 2 == 0]] est vrai. Pour $x = 15$ : $15 = 2 \times 7 + 1$, donc [[15 % 2 == 0]] est faux. La condition B fonctionne bien.

> **Conclusion.** La bonne réponse est la proposition B : « x % 2 == 0 ».
`,
  "2nde-python-ex8": r`
**Étape 1 — Reconnaître l'opérateur //.**
En Python, l'opérateur [[//]] effectue la division euclidienne (on dit aussi division entière) de deux nombres : il renvoie le quotient entier, sans partie décimale.

**Étape 2 — Poser la division euclidienne de 17 par 5.**
On cherche le plus grand entier $q$ tel que $5q \le 17$. On a $5 \times 3 = 15 \le 17$ et $5 \times 4 = 20 > 17$, donc le quotient entier est $q = 3$. Le reste vaut $r = 17 - 5 \times 3 = 2$, d'où l'égalité
$$17 = 5 \times 3 + 2, \qquad 0 \le 2 < 5.$$

**Étape 3 — Conclure et distinguer les opérateurs voisins.**
Ainsi [[17 // 5]] vaut le quotient $3$. À ne pas confondre avec :
- [[17 % 5]], qui donne le reste $2$ ;
- [[17 / 5]], qui donne la division réelle $3{,}4$.

**Étape 4 — Vérification.**
On contrôle : $5 \times 3 + 2 = 15 + 2 = 17$. Le quotient entier de $17$ par $5$ est bien $3$.

> **Conclusion.** L'expression [[17 // 5]] vaut $\boxed{3}$.
`,
  "2nde-python-ex9": r`
**Étape 1 — Rappeler la priorité de l'opérateur de puissance.**
En Python, l'opérateur $\texttt{**}$ calcule une puissance et il est associatif à droite : en cas d'enchaînement sans parenthèses, on évalue d'abord l'exposant situé le plus à droite. Ainsi l'expression $\texttt{2 ** 3 ** 2}$ s'interprète comme $\texttt{2 ** (3 ** 2)}$ et non comme $\texttt{(2 ** 3) ** 2}$.

**Étape 2 — Calculer l'exposant.**
On commence donc par le membre de droite :
$$3^2 = 3 \times 3 = 9.$$

**Étape 3 — Calculer la puissance restante.**
L'expression devient $2^9$ :
$$2^9 = 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 = 512.$$
On peut aussi compter : $2^5 = 32$, donc $2^9 = 2^4 \times 2^5 = 16 \times 32 = 512$.

**Étape 4 — Vérification et piège.**
Si l'on calculait de gauche à droite, on obtiendrait $(2^3)^2 = 8^2 = 64$, qui n'est pas la valeur calculée par Python : la règle d'associativité à droite confirme bien $512$.

> **Conclusion.** L'expression Python $\texttt{2 ** 3 ** 2}$ vaut $\boxed{512}$.
`,
  "2nde-python-ex10": r`
**Étape 1 — Interpréter les trois arguments de range.**
Dans [[range(3, 12, 2)]], le premier argument $3$ est le début (inclus), le deuxième $12$ est la fin (exclue) et le troisième $2$ est le pas. La boucle parcourt donc les entiers en partant de $3$, en ajoutant $2$ à chaque étape, tant que la valeur reste strictement inférieure à $12$.

**Étape 2 — Lister les valeurs successives de i.**
- départ : $i = 3$ ;
- $3 + 2 = 5$ ;
- $5 + 2 = 7$ ;
- $7 + 2 = 9$ ;
- $9 + 2 = 11$ ;
- $11 + 2 = 13$, qui est supérieur à $12$ : on s'arrête avant.

Les valeurs prises par $i$ sont donc $3, 5, 7, 9, 11$ : la valeur $12$ n'est jamais atteinte car la borne de fin est exclue.

**Étape 3 — Compter les tours.**
Chaque valeur de $i$ correspond à un tour de boucle. Il y a $5$ valeurs, donc le corps de la boucle s'exécute $5$ fois.

**Étape 4 — Vérification.**
On peut contrôler par le calcul : $\frac{12 - 3}{2} = 4{,}5$ ; le nombre d'entiers de la suite est le plus petit entier supérieur ou égal à $4{,}5$, soit $5$. Le décompte donne bien $5$.

> **Conclusion.** Le corps de la boucle s'exécute $\boxed{5}$ fois.
`,
  "2nde-python-ex11": r`
**Étape 1 — Comprendre la fonction f.**
La fonction [[f]] reçoit un entier $n$, initialise un accumulateur $s$ à $0$, puis parcourt les entiers $i$ de $1$ à $n$ inclus (car la borne $n + 1$ est exclue dans [[range(1, n + 1)]]). À chaque tour, $\texttt{s += i * i}$ ajoute le carré $i^2$ à $s$. La fonction renvoie enfin $s$.

**Étape 2 — Déterminer les valeurs de i pour n = 4.**
Pour $n = 4$, [[range(1, 5)]] parcourt $1, 2, 3, 4$.

**Étape 3 — Dérouler les calculs.**
- $i = 1$ : $s = 0 + 1^2 = 0 + 1 = 1$ ;
- $i = 2$ : $s = 1 + 2^2 = 1 + 4 = 5$ ;
- $i = 3$ : $s = 5 + 3^2 = 5 + 9 = 14$ ;
- $i = 4$ : $s = 14 + 4^2 = 14 + 16 = 30$.

**Étape 4 — Vérification.**
La fonction calcule donc
$$f(4) = 1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30.$$
On retrouve le résultat du déroulé : [[f(4)]] renvoie bien $30$.

> **Conclusion.** L'appel [[f(4)]] renvoie $\boxed{30}$.
`,
  "2nde-python-ex12": r`
**Étape 1 — Comprendre la fonction g.**
La fonction [[g]] compte le nombre de divisions entières par $2$ nécessaires pour amener $n$ à $1$ ou moins. La variable $c$ est initialisée à $0$, et chaque tour de la boucle [[while n > 1:]] remplace $n$ par [[n // 2]] puis augmente $c$ de $1$.

**Étape 2 — Dérouler la boucle pour n = 100.**
- départ : $n = 100$, $c = 0$ ; comme $100 > 1$, on divise : $n = 100 // 2 = 50$ et $c = 1$.
- $n = 50 > 1$ : $n = 50 // 2 = 25$ et $c = 2$.
- $n = 25 > 1$ : $n = 25 // 2 = 12$ (car $25 = 2 \times 12 + 1$) et $c = 3$.
- $n = 12 > 1$ : $n = 12 // 2 = 6$ et $c = 4$.
- $n = 6 > 1$ : $n = 6 // 2 = 3$ et $c = 5$.
- $n = 3 > 1$ : $n = 3 // 2 = 1$ et $c = 6$.
- $n = 1$ : la condition $1 > 1$ est fausse, la boucle s'arrête.

**Étape 3 — Conclure.**
À la sortie de la boucle, $c = 6$. La fonction renvoie donc $6$.

**Étape 4 — Vérification.**
Les valeurs successives de $n$ sont $100 \to 50 \to 25 \to 12 \to 6 \to 3 \to 1$. Il y a bien $6$ flèches, donc $6$ passages dans la boucle, et la dernière valeur $n = 1$ ne déclenche pas de nouveau tour.

> **Conclusion.** L'appel [[g(100)]] renvoie $\boxed{6}$.
`,
  "2nde-python-ex13": r`
**Étape 1 — Comprendre le rôle de la fonction h.**
La fonction [[h]] teste le reste de $n$ dans la division par $3$ : si [[n % 3 == 0]], elle renvoie $0$ ; si [[n % 3 == 1]], elle renvoie $1$ ; sinon (reste égal à $2$), elle renvoie $2$. Elle renvoie donc le reste de la division euclidienne de $n$ par $3$.

**Étape 2 — Calculer le reste de 2026 par 3.**
On effectue la division euclidienne :
$$2026 = 3 \times 675 + 1.$$
En effet, $3 \times 675 = 2025$, et $2026 - 2025 = 1$. Le reste est donc $1$, ce que l'on retrouve rapidement par le critère de divisibilité : la somme des chiffres de $2026$ vaut $2 + 0 + 2 + 6 = 10 = 3 \times 3 + 1$, donc $2026$ a le même reste que $10$ dans la division par $3$, c'est-à-dire $1$.

**Étape 3 — Dérouler les conditions.**
- La condition [[n % 3 == 0]] est fausse, car $1 \ne 0$.
- On passe au [[elif]] : la condition [[n % 3 == 1]] est vraie, car le reste vaut $1$.
- La fonction s'arrête et renvoie $1$. La branche [[else]] n'est jamais exécutée.

**Étape 4 — Écarter les autres propositions.**
- A ($0$) serait renvoyé si $2026$ était divisible par $3$, ce qui est faux.
- B ($1$) est bien le reste de $2026$ par $3$.
- C ($2$) serait renvoyé pour un nombre dont le reste par $3$ vaut $2$.
- D ($2026$) n'est jamais renvoyé : la fonction ne renvoie que $0$, $1$ ou $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».
`,
  "2nde-python-ex14": r`
**Question 1 — Que calcule la fonction mystere ?**

**Étape 1 — Analyser la boucle for.**
L'instruction [[range(1, n + 1)]] engendre les entiers à partir de $1$ (inclus) jusqu'à $n + 1$ (exclu). La borne $n + 1$ n'est donc jamais atteinte et $k$ prend exactement les valeurs $1, 2, 3, \dots, n$ : la boucle parcourt bien tous les entiers de $1$ à $n$ inclus.

**Étape 2 — Analyser le test et l'accumulation.**
La variable $s$ est initialisée à $0$. Pour chaque valeur de $k$, le test [[k % 3 == 0]] vérifie si le reste de la division euclidienne de $k$ par $3$ est nul, c'est-à-dire si $k$ est un multiple de $3$. Si oui, on ajoute $k$ à $s$ ; sinon, on ne fait rien. À la fin, la fonction renvoie $s$.

**Étape 3 — Conclure.**
La fonction [[mystere]] calcule donc la somme des entiers compris entre $1$ et $n$ qui sont divisibles par $3$.

**Question 2 — Calculer mystere(10).**

**Étape 1 — Lister les multiples de 3 jusqu'à 10.**
Les entiers de $1$ à $10$ divisibles par $3$ sont $3$, $6$ et $9$ (le suivant, $12$, dépasse $10$).

**Étape 2 — Additionner.**
$$3 + 6 + 9 = 18.$$
Ainsi [[mystere(10)]] vaut $18$.

**Question 3 — Calculer mystere(20).**

**Étape 1 — Lister les multiples de 3 jusqu'à 20.**
Les entiers de $1$ à $20$ divisibles par $3$ sont $3, 6, 9, 12, 15$ et $18$ ($21$ dépasse $20$). Ce sont les nombres $3 \times 1$, $3 \times 2$, ..., $3 \times 6$.

**Étape 2 — Additionner.**
$$3 + 6 + 9 + 12 + 15 + 18 = 3 \times (1 + 2 + 3 + 4 + 5 + 6) = 3 \times 21 = 63.$$
Ainsi [[mystere(20)]] vaut $63$.

**Question 4 — Écrire une version avec une boucle while.**

**Étape 1 — Reprendre la même logique.**
On initialise $s = 0$ et un compteur $k = 1$. La boucle [[while k <= n:]] répète le même traitement tant que $k$ reste inférieur ou égal à $n$. Il ne faut pas oublier d'augmenter $k$ de $1$ à chaque tour, sinon la boucle ne s'arrête jamais.

**Étape 2 — Code de la fonction.**
[code]
def mystere_while(n):
    s = 0
    k = 1
    while k <= n:
        if k % 3 == 0:
            s = s + k
        k = k + 1
    return s
[/code]

**Étape 3 — Vérifier l'équivalence.**
- Si $n = 0$, la condition $1 \le 0$ est fausse dès le départ : la boucle ne s'exécute pas et la fonction renvoie $0$, comme la version avec [[for]].
- Si $n \ge 1$, $k$ prend successivement les valeurs $1, 2, \dots, n$, puis $n + 1$ rend la condition fausse : on parcourt exactement les mêmes entiers que dans la version initiale.

**Question 5 — Valeur renvoyée par mystere(20).**

**Étape 1 — Rassembler les résultats.**
Le calcul de la question 3 donne $3 + 6 + 9 + 12 + 15 + 18 = 63$. La version avec [[while]] donne le même résultat, ce qui confirme la cohérence des deux programmes.

**Étape 2 — Vérification rapide.**
On peut contrôler en regroupant les termes deux à deux : $(3 + 18) + (6 + 15) + (9 + 12) = 21 + 21 + 21 = 63$. La fonction renvoie donc bien $63$.

> **Conclusion.** La valeur renvoyée par [[mystere(20)]] est $\boxed{63}$.
`,
  "2nde-python-ex15": r`
**Question 1 — Compléter le tableau des valeurs de a et n.**

**Étape 1 — Comprendre le rôle des variables.**
Avant la boucle, $a = 3$ et $n = 0$. À chaque passage dans la boucle [[while a < 1000:]], on remplace $a$ par $2a + 1$, puis on augmente $n$ de $1$. La condition $a < 1000$ est testée avant chaque passage.

**Étape 2 — Calculer passage par passage.**
- Passage 1 : $a = 2 \times 3 + 1 = 7$, $n = 1$.
- Passage 2 : $a = 2 \times 7 + 1 = 15$, $n = 2$.
- Passage 3 : $a = 2 \times 15 + 1 = 31$, $n = 3$.
- Passage 4 : $a = 2 \times 31 + 1 = 63$, $n = 4$.
- Passage 5 : $a = 2 \times 63 + 1 = 127$, $n = 5$.
- Passage 6 : $a = 2 \times 127 + 1 = 255$, $n = 6$.
- Passage 7 : $a = 2 \times 255 + 1 = 511$, $n = 7$.
- Passage 8 : $a = 2 \times 511 + 1 = 1023$, $n = 8$.

**Étape 3 — Test d'arrêt.**
Après le huitième passage, $a = 1023$. La condition $a < 1000$ est fausse car $1023 \ge 1000$ : la boucle s'arrête.

**Question 2 — Nombre de passages et valeur de a à la sortie.**

**Étape 1 — Compter les passages.**
Le tableau montre que $n$ passe de $0$ à $8$. Comme $n$ est augmenté de $1$ à chaque passage, la boucle s'exécute $8$ fois.

**Étape 2 — Donner la valeur de sortie.**
À la sortie, $a = 1023$ et $n = 8$. La boucle s'arrête dès que la condition $a < 1000$ devient fausse, ce qui se produit pour la première fois avec $a = 1023$.

**Question 3 — Vérifier la formule $a_k = 2^{k+2} - 1$.**

**Étape 1 — Vérifier l'initialisation.**
Après $k = 0$ passage, $a_0 = 3$. La formule donne $2^{0+2} - 1 = 2^2 - 1 = 4 - 1 = 3$. Elle est donc vraie au départ.

**Étape 2 — Vérifier l'hérédité.**
Supposons que, après $k$ passages, $a_k = 2^{k+2} - 1$. Le passage suivant remplace $a_k$ par $2a_k + 1$ :
$$a_{k+1} = 2(2^{k+2} - 1) + 1 = 2^{k+3} - 2 + 1 = 2^{k+3} - 1 = 2^{(k+1)+2} - 1.$$
La propriété est donc vraie au rang $k + 1$.

**Étape 3 — Conclure par récurrence.**
Par le principe de récurrence, pour tout entier $k \ge 0$, après $k$ passages dans la boucle, $a_k = 2^{k+2} - 1$. Pour $k = 8$, on retrouve $a_8 = 2^{10} - 1 = 1024 - 1 = 1023$.

**Question 4 — Calculer la somme a + n à la sortie.**

**Étape 1 — Identifier les valeurs affichées.**
L'instruction [[print(a, n)]] affiche les valeurs finales de $a$ et de $n$, séparées par une espace : $a = 1023$ et $n = 8$.

**Étape 2 — Additionner.**
$$a + n = 1023 + 8 = 1031.$$

> **Conclusion.** La somme $a + n$ des deux valeurs affichées à la sortie du programme vaut $\boxed{1031}$.
`,
  "2nde-python-ex16": r`
**Étape 1 — Distinguer les deux opérateurs de division.**
En Python 3, l'opérateur [[/]] effectue une division réelle (au sens des nombres flottants) : il renvoie toujours un nombre de type [[float]], même lorsque le quotient est un entier exact. L'opérateur [[//]] effectue une division entière et renvoie un [[int]] (le quotient entier).

**Étape 2 — Calculer l'expression 10 / 2.**
$$10 / 2 = 5{,}0.$$
La valeur vaut $5$, mais elle est représentée sous la forme d'un nombre à virgule flottante : son type est [[float]].

**Étape 3 — Écarter les autres propositions.**
- A ([[int]]) : ce serait le type de [[10 // 2]], qui vaut $5$, mais pas celui de [[10 / 2]].
- B ([[float]]) : c'est bien le type renvoyé par l'opérateur [[/]].
- C ([[str]]) : ce type désigne du texte entre guillemets (par exemple [["5"]]), pas un résultat numérique.
- D ([[bool]]) : ce type ne comporte que les valeurs [[True]] et [[False]], utilisées pour les conditions.

**Étape 4 — Vérification.**
En Python, [[10 / 2]] affiche [[5.0]] et [[type(10 / 2)]] renvoie [[float]]. En revanche, [[10 // 2]] affiche [[5]] et a pour type [[int]]. La réponse est donc bien la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « float ».
`,
  "2nde-python-ex17": r`
**Étape 1 — Identifier l'opérateur de puissance.**
En Python, l'opérateur $\texttt{**}$ élève le nombre situé à sa gauche à la puissance donnée par le nombre situé à sa droite. L'expression $\texttt{3 ** 3}$ signifie donc $3^3$.

**Étape 2 — Développer la puissance.**
Par définition, $3^3$ est le produit de trois facteurs égaux à $3$ :
$$3^3 = 3 \times 3 \times 3.$$

**Étape 3 — Effectuer le calcul.**
On calcule de proche en proche : $3 \times 3 = 9$, puis $9 \times 3 = 27$. Donc
$$3^3 = 27.$$

**Étape 4 — Vérification et remarque.**
On peut contrôler avec les puissances connues : $3^2 = 9$, $3^3 = 27$, $3^4 = 81$, ce qui est cohérent. Attention à ne pas confondre avec $3 \times 3 = 9$ (multiplication par $3$ une seule fois) ni avec $3 \times 2 = 6$.

> **Conclusion.** L'expression Python $\texttt{3 ** 3}$ vaut $\boxed{27}$.
`,
  "2nde-python-ex18": r`
**Étape 1 — Rappeler le rôle du mot-clé return.**
Dans une fonction Python, l'instruction [[return]] suivie d'une valeur renvoie cette valeur à l'appelant : c'est le résultat de l'appel de la fonction. Elle met aussi immédiatement fin à l'exécution de la fonction, les instructions situées après elle n'étant pas exécutées.

**Étape 2 — Illustrer sur un exemple.**
On considère la fonction suivante :
[code]
def f(x):
    return x + 1
[/code]
Lorsque l'on appelle $f(4)$, la fonction calcule $4 + 1 = 5$ et renvoie $5$ à l'appelant. Sans instruction [[return]], la fonction renverrait [[None]] par défaut.

**Étape 3 — Distinguer return de print.**
- [[print]] affiche une valeur dans la console, mais ne la transmet pas à l'appelant.
- [[return]] transmet une valeur à l'appelant : c'est ce mot-clé qui permet par exemple d'écrire [[y = f(4)]] pour stocker le résultat.

> **Conclusion.** Le mot-clé Python qui permet de renvoyer une valeur à l'appelant est « return ».
`,
  "2nde-python-ex19": r`
**Étape 1 — Reconnaître l'opérateur %.**
En Python, l'opérateur [[%]] donne le reste de la division euclidienne du premier nombre par le second (le second ne doit pas être nul).

**Étape 2 — Effectuer la division euclidienne de 17 par 5.**
On cherche le plus grand entier $q$ tel que $5q \le 17$. On a $5 \times 3 = 15$ et $5 \times 4 = 20 > 17$, donc $q = 3$. Le reste est alors
$$r = 17 - 5 \times 3 = 17 - 15 = 2,$$
ce qui s'écrit
$$17 = 5 \times 3 + 2, \qquad 0 \le 2 < 5.$$

**Étape 3 — Conclure et vérifier.**
Le reste de la division euclidienne de $17$ par $5$ est $2$, donc [[17 % 5]] vaut $2$. On vérifie que $0 \le 2 < 5$ et que $5 \times 3 + 2 = 17$. À ne pas confondre avec [[17 // 5]], qui donne le quotient entier $3$.

> **Conclusion.** L'expression [[17 % 5]] vaut $\boxed{2}$.
`,
  "2nde-python-ex20": r`
**Étape 1 — Distinguer afficher et renvoyer.**
L'énoncé demande une instruction qui affiche la somme des variables [[x]] et [[y]] à l'écran. En Python, l'affichage se fait avec la fonction [[print]]. Sans guillemets, l'argument est une expression : Python l'évalue d'abord, puis affiche sa valeur.

**Étape 2 — Analyser la proposition A.**
[[print(x + y)]] calcule la somme $x + y$ puis affiche le résultat. Par exemple, si $x = 3$ et $y = 5$, l'instruction affiche $8$. C'est la proposition correcte.

**Étape 3 — Écarter les autres propositions.**
- B : [[input(x + y)]] sert à demander une saisie à l'utilisateur ; l'argument éventuel est un message affiché avant la saisie, et la valeur lue est renvoyée sous forme de chaîne. Aucune somme n'est affichée.
- C : [[print("x + y")]] contient des guillemets : [["x + y"]] est une chaîne de caractères, et l'instruction affiche littéralement le texte x + y, sans calculer la somme.
- D : [[return x + y]] renvoie une valeur à l'appelant d'une fonction ; de plus, [[return]] ne peut pas être utilisé en dehors d'une fonction et n'affiche rien à l'écran.

**Étape 4 — Vérification.**
Avec $x = 3$ et $y = 5$, seule l'instruction [[print(x + y)]] affiche $8$, ce qui correspond bien à la somme demandée.

> **Conclusion.** La bonne réponse est la proposition A : « print(x + y) ».
`,
  "2nde-python-ex21": r`
**Étape 1 — Comprendre la boucle et le test de parité.**
La variable $s$ est initialisée à $0$. La boucle [[for i in range(1, 6):]] fait prendre à $i$ les valeurs $1, 2, 3, 4, 5$. Le test [[i % 2 == 0]] est vrai lorsque $i$ est pair : on ajoute alors $i$ à $s$ ; dans le cas contraire ([[else]]), $i$ est impair et on retranche $i$ à $s$.

**Étape 2 — Dérouler les cinq tours.**
- $i = 1$ (impair) : $s = 0 - 1 = -1$.
- $i = 2$ (pair) : $s = -1 + 2 = 1$.
- $i = 3$ (impair) : $s = 1 - 3 = -2$.
- $i = 4$ (pair) : $s = -2 + 4 = 2$.
- $i = 5$ (impair) : $s = 2 - 5 = -3$.

**Étape 3 — Vérification par regroupement.**
On peut regrouper les termes : les nombres pairs ajoutés sont $2$ et $4$, les nombres impairs retranchés sont $1$, $3$ et $5$. Ainsi
$$s = (2 + 4) - (1 + 3 + 5) = 6 - 9 = -3.$$
Le déroulé et le regroupement donnent le même résultat.

> **Conclusion.** À la fin du programme, la variable $s$ vaut $\boxed{-3}$.
`,
  "2nde-python-ex22": r`
**Étape 1 — Déterminer les valeurs prises par i.**
La boucle [[for i in range(1, 4):]] parcourt les entiers à partir de $1$ (inclus) jusqu'à $4$ (exclu) : $i$ prend donc les valeurs $1$, $2$ et $3$. La borne $4$ n'est pas atteinte.

**Étape 2 — Dérouler l'accumulation.**
La variable $s$ est initialisée à $0$ et le corps de la boucle ajoute $i \times i$ à $s$ :
- $i = 1$ : $s = 0 + 1^2 = 1$ ;
- $i = 2$ : $s = 1 + 2^2 = 1 + 4 = 5$ ;
- $i = 3$ : $s = 5 + 3^2 = 5 + 9 = 14$.

**Étape 3 — Écarter les autres propositions.**
- A ($9$) ne correspond qu'au dernier carré $3^2$, sans les termes précédents.
- B ($14$) est la somme complète $1 + 4 + 9$.
- C ($16$) correspond par exemple à $4^2$, terme qui n'est jamais ajouté puisque $i$ s'arrête à $3$.
- D ($30$) est la somme $1^2 + 2^2 + 3^2 + 4^2$, obtenue si l'on inclut à tort la borne $4$.

**Étape 4 — Vérification.**
$$s = 1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14.$$
Le résultat est bien $14$.

> **Conclusion.** La bonne réponse est la proposition B : « $14$ ».
`,
  "2nde-python-ex23": r`
**Étape 1 — Comprendre la boucle while.**
La variable $n$ est initialisée à $0$. La condition $\texttt{n * n < 50}$ est testée avant chaque tour : tant qu'elle est vraie, le corps de la boucle exécute [[n = n + 1]], c'est-à-dire augmente $n$ de $1$. La boucle s'arrête au premier entier $n$ dont le carré est supérieur ou égal à $50$.

**Étape 2 — Chercher le seuil.**
On connaît les carrés des entiers voisins de $\sqrt{50}$ :
$$7^2 = 49 < 50 \qquad\text{et}\qquad 8^2 = 64 \ge 50.$$
Ainsi, pour $n = 0, 1, \dots, 7$, la condition $n^2 < 50$ est vraie ; pour $n = 8$, elle est fausse.

**Étape 3 — Dérouler les derniers tours.**
- Lorsque $n = 7$, on a $7^2 = 49 < 50$ : la condition est vraie, on exécute le corps et $n$ passe à $8$.
- Lorsque $n = 8$, on a $8^2 = 64 \ge 50$ : la condition est fausse, le corps n'est pas exécuté et la boucle s'arrête.

**Étape 4 — Conclure.**
À la sortie de la boucle, $n = 8$. L'instruction [[print(n)]] affiche donc $8$.

> **Conclusion.** La valeur affichée à la fin du programme est $\boxed{8}$.
`,
  "2nde-python-ex24": r`
**Étape 1 — Identifier la fonction len.**
En Python, la fonction intégrée [[len]] renvoie le nombre d'éléments d'une liste : elle donne sa longueur. On l'appelle en écrivant [[len(L)]].

**Étape 2 — Montrer un exemple.**
Si $L = [3, 5, 7, 9]$, la liste contient $4$ éléments, donc [[len(L)]] vaut $4$. Les indices valides de la liste sont alors $0, 1, 2, 3$ : c'est pour cela qu'on écrit souvent [[for i in range(len(L)):]] pour parcourir les indices.

**Étape 3 — Préciser son domaine d'utilisation.**
La fonction [[len]] ne se limite pas aux listes : elle fonctionne aussi sur les chaînes de caractères (par exemple [[len("abc")]] vaut $3$), sur les tuples, etc. Elle ne modifie pas la liste et renvoie un entier.

**Étape 4 — Vérification.**
Pour la liste vide, $L = []$, [[len(L)]] vaut $0$ ; pour $L = [3, 5, 7, 9]$, elle vaut $4$. C'est bien la fonction qui donne le nombre d'éléments d'une liste.

> **Conclusion.** La fonction Python intégrée qui renvoie le nombre d'éléments d'une liste est « len » (utilisée sous la forme [[len(L)]]).
`,
  "2nde-python-ex25": r`
**Étape 1 — Analyser la proposition A.**
L'instruction $\texttt{liste = [1, 2, 3]}$ crée directement une liste dont les éléments sont $1$, $2$ et $3$, dans cet ordre. La proposition A est vraie.

**Étape 2 — Analyser la proposition B.**
[[range(1, 4)]] engendre les entiers $1, 2, 3$ (la borne $4$ est exclue). La fonction [[list]] convertit ce parcours en une liste : $\texttt{list(range(1, 4))}$ vaut donc $[1, 2, 3]$. La proposition B est vraie.

**Étape 3 — Analyser la proposition C.**
L'opérateur [[+]] entre deux listes effectue une concaténation : il met bout à bout les éléments des deux listes. Ainsi $\texttt{[1, 2] + [3]}$ donne $[1, 2, 3]$. La proposition C est vraie.

**Étape 4 — Analyser la proposition D.**
L'opérateur $\texttt{*}$ entre une liste et un entier répète la liste : $\texttt{[1] * 3}$ vaut $[1, 1, 1]$. En ajoutant $[2, 3]$, on obtient $\texttt{[1] * 3 + [2, 3]} = [1, 1, 1, 2, 3]$, et non $[1, 2, 3]$. La proposition D est fausse.

**Étape 5 — Analyser la proposition E.**
L'opérateur [[-]] n'est pas défini entre deux listes en Python : $\texttt{[1, 2, 3] - [3]}$ provoque une erreur de type ([[TypeError]]). La proposition E est fausse.

**Étape 6 — Bilan.**
Seules les propositions A, B et C créent la liste $[1, 2, 3]$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « liste = [1, 2, 3] », la proposition B : « liste = list(range(1, 4)) » et la proposition C : « liste = [1, 2] + [3] ».
`,
  "2nde-python-ex26": r`
**Étape 1 — Traduire le code en expression mathématique.**
La fonction [[f]] renvoie la valeur de l'expression $\texttt{x * x - 2 * (x + 3) + 7}$. En notation mathématique, cela s'écrit
$$f(x) = x \times x - 2 \times (x + 3) + 7.$$

**Étape 2 — Simplifier le carré et développer.**
On a $x \times x = x^2$. Ensuite, par distributivité,
$$-2 \times (x + 3) = -2 \times x - 2 \times 3 = -2x - 6.$$
Ainsi
$$f(x) = x^2 - 2x - 6 + 7.$$

**Étape 3 — Regrouper les termes constants.**
Les termes constants sont $-6$ et $+7$ : $-6 + 7 = 1$. On obtient
$$f(x) = x^2 - 2x + 1.$$
Il n'y a plus de termes de même degré à regrouper : l'expression est développée et réduite. On peut remarquer qu'il s'agit aussi de $(x - 1)^2$.

**Étape 4 — Vérification.**
Testons pour $x = 2$ : avec le programme, $2 \times 2 - 2 \times (2 + 3) + 7 = 4 - 10 + 7 = 1$. Avec la forme réduite, $2^2 - 2 \times 2 + 1 = 4 - 4 + 1 = 1$. Pour $x = 0$, le programme donne $0 - 6 + 7 = 1$ et la forme réduite donne $1$. Les deux expressions coïncident.

> **Conclusion.** L'expression développée et réduite de $f(x)$ est $\boxed{x^2 - 2x + 1}$ (soit aussi $(x - 1)^2$).
`,
  "2nde-python-ex27": r`
**Étape 1 — Comprendre le principe de la fonction.**
La fonction [[somme_chiffres]] initialise $s = 0$. Tant que $n > 0$, elle ajoute à $s$ le reste de la division de $n$ par $10$, c'est-à-dire le chiffre des unités de $n$, puis remplace $n$ par [[n // 10]], ce qui supprime ce chiffre des unités. La boucle s'arrête lorsque $n$ devient nul et la fonction renvoie la somme des chiffres de $n$.

**Étape 2 — Dérouler la boucle pour n = 2026.**
- Tour 1 : $2026 = 202 \times 10 + 6$, donc $2026 \% 10 = 6$. On a $s = 0 + 6 = 6$, puis $n = 2026 // 10 = 202$.
- Tour 2 : $202 = 20 \times 10 + 2$, donc $202 \% 10 = 2$. On a $s = 6 + 2 = 8$, puis $n = 202 // 10 = 20$.
- Tour 3 : $20 = 2 \times 10 + 0$, donc $20 \% 10 = 0$. On a $s = 8 + 0 = 8$, puis $n = 20 // 10 = 2$.
- Tour 4 : $2 = 0 \times 10 + 2$, donc $2 \% 10 = 2$. On a $s = 8 + 2 = 10$, puis $n = 2 // 10 = 0$.

**Étape 3 — Conclure et vérifier.**
Après le tour 4, $n = 0$ : la condition $n > 0$ est fausse et la boucle s'arrête. La fonction renvoie $s = 10$. On vérifie que $2 + 0 + 2 + 6 = 10$, ce qui correspond bien à la somme des chiffres de $2026$.

> **Conclusion.** L'appel [[somme_chiffres(2026)]] renvoie $\boxed{10}$.
`,
  "2nde-python-ex28": r`
**Étape 1 — Identifier les valeurs prises par k.**
La fonction [[f(5)]] reçoit $n = 5$. La boucle [[for k in range(5):]] fait prendre à $k$ les valeurs $0, 1, 2, 3, 4$ : la borne $5$ est exclue. La variable $s$ est initialisée à $0$.

**Étape 2 — Dérouler le calcul des termes 2k + 1.**
- $k = 0$ : $2 \times 0 + 1 = 1$, donc $s = 0 + 1 = 1$.
- $k = 1$ : $2 \times 1 + 1 = 3$, donc $s = 1 + 3 = 4$.
- $k = 2$ : $2 \times 2 + 1 = 5$, donc $s = 4 + 5 = 9$.
- $k = 3$ : $2 \times 3 + 1 = 7$, donc $s = 9 + 7 = 16$.
- $k = 4$ : $2 \times 4 + 1 = 9$, donc $s = 16 + 9 = 25$.

**Étape 3 — Écarter les autres propositions.**
- A ($15$) ne correspond pas à la somme obtenue (c'est par exemple la somme $1 + 2 + 3 + 4 + 5$).
- B ($20$) ne correspond pas non plus (c'est par exemple la somme des quatre premiers nombres pairs $2 + 4 + 6 + 8$).
- C ($25$) est la valeur calculée.
- D ($30$) est la somme des cinq premiers nombres pairs $2 + 4 + 6 + 8 + 10$, obtenue si l'on confond $2k + 1$ avec $2k$.

**Étape 4 — Vérification.**
La fonction renvoie $s = 1 + 3 + 5 + 7 + 9 = 25$, qui est la somme des cinq premiers nombres impairs, égale à $5^2 = 25$. L'instruction [[print(f(5))]] affiche donc $25$.

> **Conclusion.** La bonne réponse est la proposition C : « $25$ ».
`,
  "2nde-python-ex29": r`
**Étape 1 — Déterminer les indices parcourus.**
La liste $L = [4, 8, 15, 16, 23, 42]$ contient $6$ éléments, donc [[len(L)]] vaut $6$. La boucle [[for i in range(len(L)):]] fait donc prendre à $i$ les indices $0, 1, 2, 3, 4, 5$, ce qui permet d'accéder à chaque élément $L[i]$.

**Étape 2 — Tester la parité de chaque élément.**
La variable $s$ est initialisée à $0$. Pour chaque indice, on teste [[L[i] % 2 == 0]] : si l'élément est pair, on l'ajoute à $s$.
- $i = 0$ : $L[0] = 4$ est pair, donc $s = 0 + 4 = 4$.
- $i = 1$ : $L[1] = 8$ est pair, donc $s = 4 + 8 = 12$.
- $i = 2$ : $L[2] = 15$ est impair : $s$ reste égal à $12$.
- $i = 3$ : $L[3] = 16$ est pair, donc $s = 12 + 16 = 28$.
- $i = 4$ : $L[4] = 23$ est impair : $s$ reste égal à $28$.
- $i = 5$ : $L[5] = 42$ est pair, donc $s = 28 + 42 = 70$.

**Étape 3 — Vérification.**
Les éléments pairs de la liste sont $4$, $8$, $16$ et $42$. Leur somme vaut
$$4 + 8 + 16 + 42 = 12 + 16 + 42 = 28 + 42 = 70.$$
Les éléments impairs $15$ et $23$ ne sont pas pris en compte. L'instruction [[print(s)]] affiche donc $70$.

> **Conclusion.** La valeur affichée à la fin du programme est $\boxed{70}$.
`,
  "2nde-python-ex30": r`
**Étape 1 — Dérouler la boucle while.**
La variable $n$ est initialisée à $1$. La condition [[n < 30]] est testée avant chaque tour :
- test $1 < 30$ : vrai, donc $n = 1 \times 3 = 3$ (1er tour).
- test $3 < 30$ : vrai, donc $n = 3 \times 3 = 9$ (2e tour).
- test $9 < 30$ : vrai, donc $n = 9 \times 3 = 27$ (3e tour).
- test $27 < 30$ : vrai, donc $n = 27 \times 3 = 81$ (4e tour).
- test $81 < 30$ : faux, la boucle s'arrête.

**Étape 2 — Analyser les affirmations A, B et C.**
- A : à la sortie du programme, $n = 81$. L'affirmation A est vraie.
- B : la boucle s'est exécutée $4$ fois (les tours qui font passer $n$ de $1$ à $3$, de $3$ à $9$, de $9$ à $27$ et de $27$ à $81$). L'affirmation B est vraie.
- C : dire que la boucle s'exécute $5$ fois est faux ; la condition est testée une cinquième fois, mais le corps n'est pas exécuté car la condition est fausse.

**Étape 3 — Analyser les affirmations D et E.**
- D : dans une boucle [[while]], la condition est évaluée avant chaque tour ; si elle est fausse, le corps n'est pas exécuté. L'affirmation D est vraie.
- E : si l'on remplace $\texttt{n = n * 3}$ par $\texttt{n = n * 1}$, alors $n$ reste égal à $1$ à chaque tour. La condition $1 < 30$ reste toujours vraie et le programme ne s'arrête jamais : c'est une boucle infinie. L'affirmation E est fausse.

**Étape 4 — Bilan.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les affirmations vraies sont la proposition A : « À la sortie du programme, la variable [[n]] vaut $81$. », la proposition B : « La boucle s'exécute $4$ fois. » et la proposition D : « La condition [[n < 30]] est testée avant chaque tour de boucle. ».
`,
};
