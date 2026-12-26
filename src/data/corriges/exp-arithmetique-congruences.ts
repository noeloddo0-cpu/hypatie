const r = String.raw;

/**
 * Corrigés détaillés — chapitre `exp-arithmetique-congruences` (Arithmétique : divisibilité et congruences).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "exp-arithmetique-congruences-ex1": r`
**Étape 1 — Repérer une puissance simple modulo 7.**
On cherche le reste de $2^{100}$ dans la division euclidienne par $7$. Calculons les premières puissances de $2$ modulo $7$ :
$$2^1 \equiv 2, \qquad 2^2 = 4, \qquad 2^3 = 8 \equiv 1 \pmod 7.$$
Comme $2^3 \equiv 1 \pmod 7$, les restes des puissances de $2$ se répètent de trois en trois modulo $7$.

**Étape 2 — Décomposer l'exposant.**
On effectue la division euclidienne de $100$ par $3$ :
$$100 = 3 \times 33 + 1.$$
Ainsi $2^{100} = 2^{3 \times 33 + 1} = (2^3)^{33} \times 2^1$.

**Étape 3 — Calculer la congruence.**
La congruence est compatible avec les puissances : si $a \equiv b \pmod n$, alors $a^k \equiv b^k \pmod n$ pour tout entier naturel $k$. Donc
$$2^{100} = (2^3)^{33} \times 2 \equiv 1^{33} \times 2 = 2 \pmod 7.$$

**Étape 4 — Conclure sur le reste.**
Le reste de la division euclidienne est l'unique entier compris entre $0$ et $6$ congru à $2^{100}$ modulo $7$. Ici $2$ convient puisque $0 \le 2 < 7$.

> **Conclusion.** Le reste de la division euclidienne de $2^{100}$ par $7$ est $\boxed{2}$.
`,
  "exp-arithmetique-congruences-ex2": r`
**Étape 1 — Simplifier la base modulo 9.**
On cherche le reste de $10^{2026}$ dans la division euclidienne par $9$. Or $10 = 9 + 1$, donc
$$10 \equiv 1 \pmod 9.$$

**Étape 2 — Passer à la puissance.**
La congruence est compatible avec les puissances : pour tout entier naturel $k$, $10^k \equiv 1^k = 1 \pmod 9$. En particulier, pour $k = 2026$,
$$10^{2026} \equiv 1^{2026} \equiv 1 \pmod 9.$$

**Étape 3 — Identifier le reste.**
Comme $0 \le 1 < 9$, le reste de la division euclidienne de $10^{2026}$ par $9$ est $1$. On peut aussi le vérifier par le critère de divisibilité par $9$ : $10^{2026}$ s'écrit avec un $1$ suivi de $2026$ zéros, et la somme de ses chiffres vaut $1$, qui est bien le reste modulo $9$.

> **Conclusion.** Le reste de la division de $10^{2026}$ par $9$ est $\boxed{1}$.
`,
  "exp-arithmetique-congruences-ex3": r`
**Étape 1 — Analyser les restes d'un carré modulo 4.**
Soit $n$ un entier. On étudie $n^2$ modulo $4$ en distinguant selon la parité de $n$.
- Si $n$ est pair, il s'écrit $n = 2k$ avec $k \in \mathbb{Z}$, donc $n^2 = 4k^2$ est divisible par $4$ : $n^2 \equiv 0 \pmod 4$.
- Si $n$ est impair, il s'écrit $n = 2k + 1$, donc
$$n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1 \equiv 1 \pmod 4.$$

**Étape 2 — Conclure sur les restes possibles.**
Ainsi, pour tout entier $n$, $n^2 \equiv 0 \pmod 4$ ou $n^2 \equiv 1 \pmod 4$. La proposition B est donc vraie.

**Étape 3 — Éliminer les autres propositions.**
- A est fausse : pour $n = 2$, $n^2 = 4 \equiv 0 \pmod 4$, et non $1$.
- C est fausse : si $n$ est pair, $n^2 = 4k^2$ est divisible par $4$, donc $n^2 \equiv 0 \pmod 4$, jamais $2$.
- D est fausse : pour $n = 2$, $n^2 + 1 = 5$ est impair. Plus généralement, si $n$ est pair, $n^2$ est pair donc $n^2 + 1$ est impair.

> **Conclusion.** La bonne réponse est la proposition B : « $n^2 \equiv 0\ [4]$ ou $n^2 \equiv 1\ [4]$ ».
`,
  "exp-arithmetique-congruences-ex4": r`
**Étape 1 — Étudier la divisibilité par 2.**
Soit $n$ un entier naturel. Parmi les trois entiers consécutifs $n$, $n+1$ et $n+2$, deux se suivent : l'un des trois est donc pair. Le produit $n(n+1)(n+2)$ est divisible par $2$.

**Étape 2 — Étudier la divisibilité par 3.**
Parmi trois entiers consécutifs, les restes dans la division euclidienne par $3$ sont $0$, $1$ et $2$ dans un certain ordre. L'un des trois nombres est donc divisible par $3$. Ainsi $3$ divise $n(n+1)(n+2)$.

**Étape 3 — Combiner les deux résultats.**
Le produit est divisible par $2$ et par $3$. Comme $2$ et $3$ sont premiers entre eux, le théorème de Gauss permet de conclure que $n(n+1)(n+2)$ est divisible par $2 \times 3 = 6$. La proposition B est vraie.

**Étape 4 — Éliminer les autres propositions.**
- A est fausse : le produit est divisible par $3$, mais aussi par $2$, donc par $6$ ; dire « $3$ seulement » est inexact.
- C est fausse : pour $n = 1$, le produit vaut $1 \times 2 \times 3 = 6$, qui n'est pas divisible par $12$.
- D est fausse : le produit est bien divisible par $6$, qui figure parmi les nombres proposés.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».
`,
  "exp-arithmetique-congruences-ex5": r`
**Étape 1 — Traduire la congruence.**
On cherche $u \in \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ tel que $3u \equiv 1 \pmod 7$. Cela signifie que $7$ divise $3u - 1$, autrement dit que $3u$ est de la forme $7k + 1$ pour un entier $k$.

**Étape 2 — Tester les valeurs possibles.**
Calculons $3u$ modulo $7$ pour $u$ compris entre $1$ et $6$ :
$$3 \times 1 = 3, \quad 3 \times 2 = 6, \quad 3 \times 3 = 9 \equiv 2, \quad 3 \times 4 = 12 \equiv 5, \quad 3 \times 5 = 15 \equiv 1, \quad 3 \times 6 = 18 \equiv 4 \pmod 7.$$
Seule la valeur $u = 5$ donne un résultat congru à $1$ modulo $7$.

**Étape 3 — Vérifier et conclure.**
On a $3 \times 5 = 15 = 2 \times 7 + 1$, donc $3 \times 5 \equiv 1 \pmod 7$. L'entier $u = 5$ est bien compris entre $1$ et $6$ et vérifie la congruence : c'est l'inverse de $3$ modulo $7$.

> **Conclusion.** L'entier cherché est $\boxed{5}$.
`,
  "exp-arithmetique-congruences-ex6": r`
**Étape 1 — Chercher une puissance de $3$ congrue à $1$ modulo $5$.**
Calculons les premières puissances de $3$ modulo $5$ :
$$3^1 = 3, \qquad 3^2 = 9 \equiv 4, \qquad 3^3 \equiv 4 \times 3 = 12 \equiv 2, \qquad 3^4 \equiv 2 \times 3 = 6 \equiv 1 \pmod 5.$$
Donc $3^4 \equiv 1 \pmod 5$.

**Étape 2 — Décomposer l'exposant $2026$.**
On divise $2026$ par $4$ :
$$2026 = 4 \times 506 + 2.$$
Ainsi $3^{2026} = 3^{4 \times 506 + 2} = (3^4)^{506} \times 3^2$.

**Étape 3 — Calculer modulo $5$.**
Par compatibilité des congruences avec les puissances et le produit :
$$3^{2026} \equiv 1^{506} \times 3^2 = 9 \equiv 4 \pmod 5.$$

**Étape 4 — Conclure sur le reste.**
Le reste est l'unique entier de $\{0\,;\,1\,;\,2\,;\,3\,;\,4\}$ congru à $3^{2026}$ modulo $5$. C'est $4$.

> **Conclusion.** Le reste de $3^{2026}$ dans la division par $5$ est $\boxed{4}$.
`,
  "exp-arithmetique-congruences-ex7": r`
**Étape 1 — Calculer $2^3$ modulo $7$.**
On a $2^3 = 8 = 7 + 1$, donc
$$2^3 \equiv 1 \pmod 7.$$

**Étape 2 — Décomposer l'exposant $10$.**
La division euclidienne de $10$ par $3$ donne
$$10 = 3 \times 3 + 1.$$
Par conséquent,
$$2^{10} = 2^{3 \times 3 + 1} = (2^3)^3 \times 2^1.$$

**Étape 3 — Réduire modulo $7$.**
En utilisant $2^3 \equiv 1 \pmod 7$ et la compatibilité des congruences avec les puissances et le produit :
$$2^{10} \equiv 1^3 \times 2 = 2 \pmod 7.$$

**Étape 4 — Vérifier par le calcul direct.**
On peut contrôler : $2^{10} = 1024$ et $1024 = 7 \times 146 + 2$, car $7 \times 146 = 1022$. Le reste est bien $2$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $7$ est $\boxed{2}$.
`,
  "exp-arithmetique-congruences-ex8": r`
**Étape 1 — Calculer les puissances de $7$ modulo $100$.**
Le reste modulo $100$ correspond aux deux derniers chiffres. On a :
$$7^2 = 49, \qquad 7^3 = 343 \equiv 43, \qquad 7^4 \equiv 43 \times 7 = 301 \equiv 1 \pmod{100}.$$
Donc $7^4 \equiv 1 \pmod{100}$ : les puissances de $7$ se répètent selon une période qui divise $4$.

**Étape 2 — Décomposer l'exposant $2026$.**
On effectue la division euclidienne de $2026$ par $4$ :
$$2026 = 4 \times 506 + 2.$$
Ainsi
$$7^{2026} = 7^{4 \times 506 + 2} = (7^4)^{506} \times 7^2.$$

**Étape 3 — Calculer le reste modulo $100$.**
En remplaçant $7^4$ par $1$ modulo $100$ :
$$7^{2026} \equiv 1^{506} \times 7^2 = 49 \pmod{100}.$$

**Étape 4 — Conclure.**
Comme $49$ est compris entre $0$ et $99$, c'est le reste de la division euclidienne de $7^{2026}$ par $100$. Le nombre $7^{2026}$ se termine donc par les deux chiffres $49$.

> **Conclusion.** Le reste de la division euclidienne de $7^{2026}$ par $100$ est $\boxed{49}$.
`,
  "exp-arithmetique-congruences-ex9": r`
**Étape 1 — Chercher une puissance de $5$ congrue à $1$ modulo $11$.**
Calculons les puissances successives de $5$ modulo $11$ :
$$5^2 = 25 \equiv 3, \qquad 5^4 = (5^2)^2 \equiv 3^2 = 9, \qquad 5^5 = 5^4 \times 5 \equiv 9 \times 5 = 45 \equiv 1 \pmod{11}.$$
Comme $45 = 4 \times 11 + 1$, on a bien $5^5 \equiv 1 \pmod{11}$.

**Étape 2 — Décomposer l'exposant $2026$.**
On divise $2026$ par $5$ :
$$2026 = 5 \times 405 + 1.$$
Ainsi $5^{2026} = 5^{5 \times 405 + 1} = (5^5)^{405} \times 5^1$.

**Étape 3 — Réduire modulo $11$.**
Par compatibilité des congruences avec les puissances et le produit :
$$5^{2026} \equiv 1^{405} \times 5 = 5 \pmod{11}.$$

**Étape 4 — Conclure sur le reste.**
Comme $0 \le 5 < 11$, le reste de la division euclidienne de $5^{2026}$ par $11$ est $5$.

> **Conclusion.** Le reste de la division euclidienne de $5^{2026}$ par $11$ est $\boxed{5}$.
`,
  "exp-arithmetique-congruences-ex10": r`
**Étape 1 — Traduire la congruence.**
On cherche $u \in \{1\,;\,2\,;\,\dots\,;\,10\}$ tel que $3u \equiv 1 \pmod{11}$, c'est-à-dire tel que $11$ divise $3u - 1$. Autrement dit, $3u = 11k + 1$ pour un certain entier $k$.

**Étape 2 — Trouver un multiple de $3$ égal à $1$ modulo $11$.**
Les nombres congrus à $1$ modulo $11$ sont $1$, $12$, $23$, $34$, etc. On repère parmi eux un multiple de $3$ : $12 = 3 \times 4$. Donc $3 \times 4 = 12 = 11 + 1 \equiv 1 \pmod{11}$.

**Étape 3 — Justifier l'unicité dans $\{1\,;\,\dots\,;\,10\}$.**
Si $u$ et $u'$ sont deux solutions, alors $3u \equiv 3u' \equiv 1 \pmod{11}$, donc $11$ divise $3(u - u')$. Comme $11$ est premier et ne divise pas $3$, le lemme d'Euclide donne $11 \mid (u - u')$. Deux entiers distincts de $\{1\,;\,\dots\,;\,10\}$ ont une différence comprise entre $1$ et $9$ en valeur absolue, jamais divisible par $11$ ; donc $u = u'$. La solution est unique.

> **Conclusion.** L'entier cherché est $\boxed{4}$.
`,
  "exp-arithmetique-congruences-ex11": r`
**Étape 1 — Trouver l'inverse de $3$ modulo $7$.**
On cherche un entier $v$ tel que $3v \equiv 1 \pmod 7$. Or $3 \times 5 = 15 = 2 \times 7 + 1$, donc $3 \times 5 \equiv 1 \pmod 7$. L'entier $5$ est l'inverse de $3$ modulo $7$.

**Étape 2 — Multiplier les deux membres par $5$.**
La congruence $3x \equiv 5 \pmod 7$ reste vraie lorsqu'on multiplie les deux membres par un même entier :
$$5 \times (3x) \equiv 5 \times 5 \pmod 7,$$
soit $(5 \times 3)x \equiv 25 \pmod 7$, c'est-à-dire $15x \equiv 25 \pmod 7$. Comme $15 \equiv 1 \pmod 7$, il reste
$$x \equiv 25 \equiv 4 \pmod 7,$$
car $25 = 3 \times 7 + 4$.

**Étape 3 — Décrire toutes les solutions et choisir la plus petite.**
Les solutions sont tous les entiers de la forme $x = 4 + 7k$ avec $k \in \mathbb{Z}$. Pour $k = 0$, on obtient $x = 4$ ; pour $k \le -1$, on obtient $x \le -3 < 0$, qui n'est pas un entier naturel. Le plus petit entier naturel solution est donc $4$.

**Étape 4 — Vérifier.**
$3 \times 4 = 12 = 7 + 5 \equiv 5 \pmod 7$ : la valeur $4$ convient bien.

> **Conclusion.** Le plus petit entier naturel solution de $3x \equiv 5 \pmod 7$ est $\boxed{4}$.
`,
  "exp-arithmetique-congruences-ex12": r`
**Étape 1 — Lister les entiers congrus à $3$ modulo $7$ dans l'intervalle.**
Les entiers $x$ tels que $0 \le x < 35$ et $x \equiv 3 \pmod 7$ s'écrivent $x = 3 + 7k$. Pour rester dans l'intervalle, $k$ prend les valeurs $0$, $1$, $2$, $3$, $4$, ce qui donne :
$$x \in \{3\,;\,10\,;\,17\,;\,24\,;\,31\}.$$

**Étape 2 — Tester la seconde congruence modulo $5$.**
On calcule le reste de chaque candidat dans la division par $5$ :
- $3 \equiv 3 \pmod 5$ ;
- $10 \equiv 0 \pmod 5$ ;
- $17 = 3 \times 5 + 2 \equiv 2 \pmod 5$ ;
- $24 = 4 \times 5 + 4 \equiv 4 \pmod 5$ ;
- $31 = 6 \times 5 + 1 \equiv 1 \pmod 5$.

**Étape 3 — Identifier la solution et vérifier.**
Un seul candidat est congru à $2$ modulo $5$ : $x = 17$. On contrôle : $17 = 3 \times 5 + 2$ et $17 = 2 \times 7 + 3$. Comme $5$ et $7$ sont premiers entre eux, le théorème des restes chinois garantit que les solutions sont exactement $17 + 35k$, $k \in \mathbb{Z}$, d'où l'unicité dans $[0\,;\,35[$.

> **Conclusion.** L'entier cherché est $\boxed{17}$.
`,
  "exp-arithmetique-congruences-ex13": r`
**Question 1 — Calculer les restes de $3^2$ et $3^3$ dans la division par $7$.**

**Étape 1 — Division euclidienne de $3^2$ par $7$.**
On a $3^2 = 9 = 7 \times 1 + 2$. Le reste est $2$, donc $3^2 \equiv 2 \pmod 7$.

**Étape 2 — Calculer $3^3$ modulo $7$.**
On écrit $3^3 = 3 \times 3^2$. En utilisant $3^2 \equiv 2 \pmod 7$ :
$$3^3 \equiv 3 \times 2 = 6 \pmod 7.$$
Comme $0 \le 6 < 7$, le reste de $3^3 = 27$ dans la division par $7$ est $6$. On retiendra aussi que $6 \equiv -1 \pmod 7$.

**Question 2 — En déduire que $3^6 \equiv 1 \pmod 7$.**

**Étape 1 — Écrire $3^6$ comme un carré.**
On a $3^6 = (3^3)^2$. D'après la question 1, $3^3 \equiv -1 \pmod 7$.

**Étape 2 — Élever au carré.**
La congruence est compatible avec les puissances : si $a \equiv b \pmod 7$, alors $a^2 \equiv b^2 \pmod 7$. Ainsi
$$3^6 \equiv (-1)^2 = 1 \pmod 7.$$

**Question 3 — Écrire $2026$ sous la forme $6q + r$ avec $0 \le r < 6$.**

**Étape 1 — Effectuer la division euclidienne par $6$.**
On a $6 \times 337 = 2022$, donc
$$2026 = 6 \times 337 + 4.$$
Ainsi $q = 337$ et $r = 4$, et l'on a bien $0 \le 4 < 6$.

**Question 4 — En déduire le reste de la division euclidienne de $3^{2026}$ par $7$.**

**Étape 1 — Décomposer la puissance.**
D'après la question 3,
$$3^{2026} = 3^{6 \times 337 + 4} = (3^6)^{337} \times 3^4.$$

**Étape 2 — Réduire chaque facteur modulo $7$.**
D'après la question 2, $3^6 \equiv 1 \pmod 7$, donc $(3^6)^{337} \equiv 1^{337} = 1 \pmod 7$. Pour $3^4$, on peut calculer $3^4 = 81 = 7 \times 11 + 4 \equiv 4 \pmod 7$, ou utiliser $3^4 = 3 \times 3^3 \equiv 3 \times (-1) = -3 \equiv 4 \pmod 7$. En multipliant :
$$3^{2026} \equiv 1 \times 4 = 4 \pmod 7.$$

**Étape 3 — Conclure sur le reste.**
L'entier $4$ est compris entre $0$ et $6$ : c'est donc le reste de la division euclidienne de $3^{2026}$ par $7$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2026}$ par $7$ est $\boxed{4}$.
`,
  "exp-arithmetique-congruences-ex14": r`
**Question 1 — Montrer que les deux premières congruences équivalent à $x \equiv 17 \pmod{35}$.**

**Étape 1 — Vérifier que $17$ convient.**
On a $17 = 3 \times 5 + 2$, donc $17 \equiv 2 \pmod 5$. Et $17 = 2 \times 7 + 3$, donc $17 \equiv 3 \pmod 7$. L'entier $17$ est donc solution du système formé des deux premières congruences.

**Étape 2 — Appliquer le théorème des restes chinois.**
Les entiers $5$ et $7$ sont premiers entre eux. Le théorème des restes chinois affirme alors que le système $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$ possède une unique solution modulo $5 \times 7 = 35$. Comme $17$ est une solution, les solutions sont exactement les entiers $x \equiv 17 \pmod{35}$.

**Question 2 — Déterminer les valeurs de $k \in \{0\,;\,1\,;\,2\}$ telles que $17 + 35k \equiv 1 \pmod 3$.**

**Étape 1 — Réduire modulo $3$.**
On a $17 = 5 \times 3 + 2 \equiv 2 \pmod 3$ et $35 = 11 \times 3 + 2 \equiv 2 \pmod 3$. Donc
$$17 + 35k \equiv 2 + 2k \pmod 3.$$

**Étape 2 — Résoudre la congruence en $k$.**
On veut $2 + 2k \equiv 1 \pmod 3$, soit $2k \equiv -1 \equiv 2 \pmod 3$. Comme $2 \times 2 = 4 \equiv 1 \pmod 3$, l'entier $2$ est son propre inverse modulo $3$ ; en multipliant par $2$ on obtient $k \equiv 4 \equiv 1 \pmod 3$.

**Étape 3 — Tester les trois valeurs proposées.**
- Pour $k = 0$ : $2 + 2 \times 0 = 2 \equiv 2 \pmod 3$, ce qui ne convient pas.
- Pour $k = 1$ : $2 + 2 \times 1 = 4 \equiv 1 \pmod 3$, ce qui convient.
- Pour $k = 2$ : $2 + 2 \times 2 = 6 \equiv 0 \pmod 3$, ce qui ne convient pas.

La seule valeur qui convient est donc $k = 1$.

**Question 3 — En déduire le plus petit entier naturel solution.**

**Étape 1 — Calculer la valeur correspondant à $k = 1$.**
On remplace $k$ par $1$ dans $x = 17 + 35k$ :
$$x = 17 + 35 \times 1 = 52.$$

**Étape 2 — Vérifier les trois congruences.**
On a $52 = 10 \times 5 + 2 \equiv 2 \pmod 5$, $52 = 7 \times 7 + 3 \equiv 3 \pmod 7$ et $52 = 17 \times 3 + 1 \equiv 1 \pmod 3$. L'entier $52$ vérifie donc bien les trois congruences.

**Étape 3 — Justifier que c'est le plus petit entier naturel solution.**
D'après la question 2, $k \equiv 1 \pmod 3$, c'est-à-dire $k = 1 + 3m$ avec $m \in \mathbb{Z}$. Les solutions sont donc
$$x = 17 + 35(1 + 3m) = 52 + 105m, \qquad m \in \mathbb{Z}.$$
Pour $m = 0$, on obtient $x = 52$. Pour $m \le -1$, on obtient $x \le 52 - 105 = -53 < 0$, qui n'est pas un entier naturel. Le plus petit entier naturel solution est donc $52$.

**Question 4 — Donner la réponse finale.**

**Étape 1 — Formuler la réponse à saisir.**
Le plus petit entier naturel vérifiant les trois congruences est $52$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{52}$.
`,
  "exp-arithmetique-congruences-ex15": r`
**Étape 1 — Rappeler la définition d'une congruence.**
Deux entiers $a$ et $b$ sont congrus modulo $7$ si et seulement si $7$ divise $a - b$. On cherche donc, parmi les nombres proposés, celui dont la différence avec $-3$ est un multiple de $7$.

**Étape 2 — Trouver le représentant de $-3$ modulo $7$.**
On ajoute $7$ à $-3$ pour se ramener entre $0$ et $6$ :
$$-3 + 7 = 4.$$
On a bien $-3 \equiv 4 \pmod 7$, et $4$ est le reste de la division euclidienne de $-3$ par $7$, car $-3 = 7 \times (-1) + 4$ avec $0 \le 4 < 7$.

**Étape 3 — Éliminer les autres propositions.**
- A : $3 - (-3) = 6$ n'est pas divisible par $7$, donc $3 \not\equiv -3 \pmod 7$.
- C : $7 - (-3) = 10$ n'est pas divisible par $7$, donc $7 \not\equiv -3 \pmod 7$ (d'ailleurs $7 \equiv 0 \pmod 7$).
- D : $10 - (-3) = 13$ n'est pas divisible par $7$, donc $10 \not\equiv -3 \pmod 7$ (d'ailleurs $10 \equiv 3 \pmod 7$).

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».
`,
  "exp-arithmetique-congruences-ex16": r`
**Étape 1 — Établir le critère de divisibilité par $9$.**
On a $10 \equiv 1 \pmod 9$. En élevant à la puissance $k$ pour tout entier naturel $k$, on obtient $10^k \equiv 1^k = 1 \pmod 9$. Un nombre dont l'écriture décimale est $\overline{a_3a_2a_1a_0}$ vaut $a_3 \times 10^3 + a_2 \times 10^2 + a_1 \times 10 + a_0$, donc il est congru à la somme de ses chiffres modulo $9$.

**Étape 2 — Appliquer le critère à $1234$.**
$$1234 = 1 \times 10^3 + 2 \times 10^2 + 3 \times 10 + 4 \equiv 1 + 2 + 3 + 4 = 10 \pmod 9.$$
Or $10 = 9 + 1 \equiv 1 \pmod 9$, donc $1234 \equiv 1 \pmod 9$.

**Étape 3 — Vérifier par la division euclidienne.**
On a $1234 = 9 \times 137 + 1$, car $9 \times 137 = 1233$. Le reste est bien compris entre $0$ et $8$ et vaut $1$.

> **Conclusion.** Le reste de la division euclidienne de $1234$ par $9$ est $\boxed{1}$.
`,
  "exp-arithmetique-congruences-ex17": r`
**Étape 1 — Calculer $2^5$ modulo $11$.**
On a $2^5 = 32 = 3 \times 11 - 1$. Ainsi
$$2^5 \equiv -1 \pmod{11}.$$

**Étape 2 — Multiplier par $2$ pour obtenir $2^6$.**
Comme $2^6 = 2 \times 2^5$ et que la congruence est compatible avec le produit :
$$2^6 \equiv 2 \times (-1) = -2 \pmod{11}.$$
Or $-2 + 11 = 9$, donc $-2 \equiv 9 \pmod{11}$ et $2^6 \equiv 9 \pmod{11}$.

**Étape 3 — Vérifier et conclure.**
Directement, $2^6 = 64 = 5 \times 11 + 9$ (car $5 \times 11 = 55$). Le reste est bien $9$, et l'on a $0 \le 9 < 11$.

> **Conclusion.** Le reste de la division euclidienne de $2^6$ par $11$ est $\boxed{9}$.
`,
  "exp-arithmetique-congruences-ex18": r`
**Étape 1 — Ramener le chiffre des unités à un reste modulo $10$.**
Le chiffre des unités d'un entier naturel est son reste dans la division euclidienne par $10$. Calculons donc les puissances successives de $4$ modulo $10$ :
$$4^1 = 4 \equiv 4, \qquad 4^2 = 16 \equiv 6, \qquad 4^3 = 4^2 \times 4 \equiv 6 \times 4 = 24 \equiv 4 \pmod{10}.$$

**Étape 2 — Identifier le cycle.**
Les restes alternent : $4, 6, 4, 6, \dots$. Plus précisément, $4^2 \equiv 6 \pmod{10}$ et $6 \times 6 = 36 \equiv 6 \pmod{10}$, donc pour tout entier $k \ge 1$ :
$$4^{2k} = (4^2)^k \equiv 6^k \equiv 6 \pmod{10}.$$
Ainsi, pour un exposant pair, le reste modulo $10$ vaut $6$.

**Étape 3 — Appliquer à l'exposant $10$.**
Comme $10 = 2 \times 5$ est pair, $4^{10} = (4^2)^5 \equiv 6^5 \equiv 6 \pmod{10}$.

**Étape 4 — Vérifier.**
On peut contrôler : $4^{10} = 1\,048\,576$, dont le chiffre des unités est bien $6$.

> **Conclusion.** Le chiffre des unités de $4^{10}$ est $\boxed{6}$.
`,
  "exp-arithmetique-congruences-ex19": r`
**Étape 1 — Rappeler la définition.**
Pour des entiers $a$, $b$ et $n$ avec $n \ge 1$, on a $a \equiv b \pmod n$ si et seulement si $n$ divise $a - b$. On calcule donc chaque différence et on regarde si elle est divisible par le module indiqué.

**Étape 2 — Tester chacune des cinq affirmations.**
- A : $18 - 0 = 18 = 6 \times 3$, donc $6$ divise $18$ : l'affirmation $18 \equiv 0 \pmod 6$ est vraie.
- B : $21 - 1 = 20 = 5 \times 4$, donc $5$ divise $20$ : l'affirmation $21 \equiv 1 \pmod 5$ est vraie.
- C : $14 - 4 = 10$, et $6$ ne divise pas $10$ : l'affirmation est fausse (en réalité $14 = 2 \times 6 + 2 \equiv 2 \pmod 6$).
- D : $10 - (-1) = 11$, et $3$ ne divise pas $11$ : l'affirmation est fausse (en réalité $10 = 3 \times 3 + 1 \equiv 1 \pmod 3$).
- E : $9 - 2 = 7$, et $4$ ne divise pas $7$ : l'affirmation est fausse (en réalité $9 = 2 \times 4 + 1 \equiv 1 \pmod 4$).

**Étape 3 — Conclure.**
Seules les affirmations A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $18 \equiv 0 \pmod 6$ » et la proposition B : « $21 \equiv 1 \pmod 5$ ».
`,
  "exp-arithmetique-congruences-ex20": r`
**Étape 1 — Chercher une puissance de $2$ congrue à $1$ modulo $9$.**
Calculons les puissances successives de $2$ modulo $9$ :
$$2^1 = 2, \quad 2^2 = 4, \quad 2^3 = 8, \quad 2^4 = 16 \equiv 7, \quad 2^5 = 32 \equiv 5, \quad 2^6 = 64 = 9 \times 7 + 1 \equiv 1 \pmod 9.$$
On a donc $2^6 \equiv 1 \pmod 9$.

**Étape 2 — Décomposer l'exposant $40$.**
La division euclidienne de $40$ par $6$ donne
$$40 = 6 \times 6 + 4.$$
Ainsi
$$2^{40} = 2^{6 \times 6 + 4} = (2^6)^6 \times 2^4.$$

**Étape 3 — Calculer le reste modulo $9$.**
En utilisant $2^6 \equiv 1 \pmod 9$ :
$$2^{40} \equiv 1^6 \times 2^4 = 16 \equiv 7 \pmod 9,$$
car $16 = 9 + 7$. Le reste est donc $7$, ce qui correspond à la proposition C.

**Étape 4 — Éliminer les autres propositions.**
- A donne $1$ : c'est le reste de $2^{6k}$, donc de $2^{36}$ ou $2^{42}$, mais pas de $2^{40}$.
- B donne $4$ : c'est le reste de $2^{6k+2}$, car $2^2 = 4$.
- D donne $8$ : c'est le reste de $2^{6k+3}$, car $2^3 = 8$.
- C donne $7$ : c'est bien le reste de $2^{6k+4}$, car $2^4 = 16 \equiv 7 \pmod 9$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».
`,
  "exp-arithmetique-congruences-ex21": r`
**Étape 1 — Repérer une puissance simple de $3$ modulo $8$.**
On a $3^2 = 9 = 8 + 1$, donc
$$3^2 \equiv 1 \pmod 8.$$

**Étape 2 — Décomposer l'exposant $100$.**
Comme $100 = 2 \times 50$, on peut écrire
$$3^{100} = (3^2)^{50}.$$

**Étape 3 — Réduire modulo $8$.**
La congruence est compatible avec les puissances : en remplaçant $3^2$ par $1$ modulo $8$,
$$3^{100} \equiv 1^{50} = 1 \pmod 8.$$

**Étape 4 — Conclure sur le reste.**
Comme $0 \le 1 < 8$, le reste de la division euclidienne de $3^{100}$ par $8$ est $1$. On peut le comprendre aussi par la parité : $3^{100}$ est impair, et tout carré d'impair est congru à $1$ modulo $8$.

> **Conclusion.** Le reste de la division euclidienne de $3^{100}$ par $8$ est $\boxed{1}$.
`,
  "exp-arithmetique-congruences-ex22": r`
**Étape 1 — Calculer les puissances de $4$ modulo $7$.**
On a :
$$4^1 \equiv 4, \qquad 4^2 = 16 = 2 \times 7 + 2 \equiv 2, \qquad 4^3 = 4^2 \times 4 \equiv 2 \times 4 = 8 \equiv 1 \pmod 7.$$
Donc $4^3 \equiv 1 \pmod 7$.

**Étape 2 — Décomposer l'exposant $50$.**
La division euclidienne de $50$ par $3$ donne
$$50 = 3 \times 16 + 2.$$
Ainsi
$$4^{50} = 4^{3 \times 16 + 2} = (4^3)^{16} \times 4^2.$$

**Étape 3 — Réduire modulo $7$.**
En utilisant $4^3 \equiv 1 \pmod 7$ et $4^2 \equiv 2 \pmod 7$ :
$$4^{50} \equiv 1^{16} \times 2 = 2 \pmod 7.$$

**Étape 4 — Conclure sur le reste.**
L'entier $2$ est compris entre $0$ et $6$ : c'est donc le reste de la division euclidienne de $4^{50}$ par $7$.

> **Conclusion.** Le reste de la division euclidienne de $4^{50}$ par $7$ est $\boxed{2}$.
`,
  "exp-arithmetique-congruences-ex23": r`
**Étape 1 — Traduire la congruence.**
On cherche $u \in \{1\,;\,\dots\,;\,11\}$ tel que $5u \equiv 1 \pmod{12}$, c'est-à-dire tel que $12$ divise $5u - 1$. Autrement dit, $5u$ doit être un multiple de $5$ égal à $1$ modulo $12$, comme $25$, $37$, $49$, etc.

**Étape 2 — Trouver la valeur de $u$.**
Le nombre $25$ convient : $25 = 2 \times 12 + 1$ et $25 = 5 \times 5$. On vérifie donc, pour $u = 5$ :
$$5 \times 5 = 25 = 2 \times 12 + 1 \equiv 1 \pmod{12}.$$
L'entier $u = 5$ est bien compris entre $1$ et $11$.

**Étape 3 — Justifier l'unicité.**
Supposons que $u$ et $u'$ soient deux solutions dans $\{1\,;\,\dots\,;\,11\}$. Alors $5u \equiv 5u' \equiv 1 \pmod{12}$, donc $12$ divise $5(u - u')$. Comme $5$ et $12$ sont premiers entre eux, le théorème de Gauss donne $12 \mid (u - u')$. Or $\lvert u - u' \rvert \le 10 < 12$, donc $u - u' = 0$, soit $u = u'$. La solution est unique.

> **Conclusion.** L'entier cherché est $\boxed{5}$.
`,
  "exp-arithmetique-congruences-ex24": r`
**Étape 1 — Trouver l'inverse de $3$ modulo $7$.**
On cherche $v$ tel que $3v \equiv 1 \pmod 7$. Or $3 \times 5 = 15 = 2 \times 7 + 1$, donc $3 \times 5 \equiv 1 \pmod 7$ : l'entier $5$ est l'inverse de $3$ modulo $7$.

**Étape 2 — Multiplier les deux membres par $5$.**
En multipliant les deux membres de $3x \equiv 2 \pmod 7$ par $5$ :
$$5 \times 3x \equiv 5 \times 2 \pmod 7,$$
soit $15x \equiv 10 \pmod 7$. Comme $15 \equiv 1 \pmod 7$ et $10 = 7 + 3 \equiv 3 \pmod 7$, on obtient
$$x \equiv 3 \pmod 7.$$

**Étape 3 — Décrire toutes les solutions.**
Les entiers congrus à $3$ modulo $7$ sont exactement les nombres de la forme $x = 3 + 7n$ avec $n \in \mathbb{Z}$. Réciproquement, tout entier de cette forme est solution.

**Étape 4 — Vérifier.**
Pour $n \in \mathbb{Z}$,
$$3(3 + 7n) = 9 + 21n = 2 + 7 + 3 \times 7n \equiv 2 \pmod 7.$$
La forme proposée convient donc bien, et la multiplication par l'inverse montre qu'il n'y a pas d'autre solution modulo $7$.

> **Conclusion.** Les solutions sont tous les entiers de la forme $x = 3 + 7n$ avec $n \in \mathbb{Z}$, soit $\boxed{3 + 7n}$.
`,
  "exp-arithmetique-congruences-ex25": r`
**Étape 1 — Vérifier les hypothèses du petit théorème de Fermat.**
Le petit théorème de Fermat énonce que si $p$ est un nombre premier et $a$ un entier non divisible par $p$, alors $a^{p-1} \equiv 1 \pmod p$. Ici $p = 11$ est un nombre premier, et $2$ n'est pas divisible par $11$.

**Étape 2 — Appliquer le théorème.**
Avec $a = 2$ et $p = 11$, on obtient
$$2^{11-1} = 2^{10} \equiv 1 \pmod{11}.$$
L'affirmation étudiée est donc vraie.

**Étape 3 — Vérifier par le calcul direct.**
On a $2^{10} = 1024$ et $11 \times 93 = 1023$, donc
$$1024 = 11 \times 93 + 1,$$
c'est-à-dire $2^{10} \equiv 1 \pmod{11}$. Le reste de $2^{10}$ dans la division par $11$ est bien $1$.

> **Conclusion.** La réponse est « vrai » : l'affirmation $2^{10} \equiv 1 \pmod{11}$ est vraie.
`,
  "exp-arithmetique-congruences-ex26": r`
**Étape 1 — Examiner la proposition A.**
Le produit $n(n+1)$ est le produit de deux entiers consécutifs. L'un des deux est nécessairement pair, donc le produit est pair. La proposition A est vraie.

**Étape 2 — Examiner la proposition B.**
On factorise :
$$n^3 - n = n(n^2 - 1) = n(n - 1)(n + 1) = (n - 1)n(n + 1).$$
Parmi trois entiers consécutifs, l'un est divisible par $3$ (les restes modulo $3$ sont $0$, $1$ et $2$). Donc $3$ divise $n^3 - n$. La proposition B est vraie.

**Étape 3 — Examiner la proposition C.**
Pour $n = 3$, on a $n^2 = 9 = 3 \times 3 \equiv 0 \pmod 3$, et non $1$. La proposition C est donc fausse. Plus généralement, dès que $3$ divise $n$, $3$ divise $n^2$.

**Étape 4 — Examiner la proposition D.**
On développe :
$$(n+1)^2 = n^2 + 2n + 1.$$
Or $2n$ est pair, donc $2n \equiv 0 \pmod 2$. Ainsi
$$(n+1)^2 \equiv n^2 + 1 \pmod 2.$$
La proposition D est vraie.

**Étape 5 — Examiner la proposition E.**
Pour $n = 0$, on obtient $n^2 + n + 1 = 1$, qui n'est pas divisible par $3$. La proposition E est donc fausse. (Pour $n = 1$ on trouve $3$, mais un seul cas ne suffit pas à démontrer une propriété valable pour tout $n$.)

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n(n+1)$ est pair », la proposition B : « $n^3 - n$ est divisible par $3$ » et la proposition D : « $(n+1)^2 \equiv n^2 + 1 \pmod 2$ ».
`,
  "exp-arithmetique-congruences-ex27": r`
**Étape 1 — Calculer les puissances de $2$ et de $3$ modulo $5$.**
On a $2^4 = 16 = 3 \times 5 + 1 \equiv 1 \pmod 5$ et $3^4 = 81 = 16 \times 5 + 1 \equiv 1 \pmod 5$.

**Étape 2 — Décomposer l'exposant $50$.**
La division euclidienne de $50$ par $4$ donne
$$50 = 4 \times 12 + 2.$$
Ainsi, en appliquant la compatibilité des congruences avec les puissances et le produit :
$$2^{50} = (2^4)^{12} \times 2^2 \equiv 1^{12} \times 4 = 4 \pmod 5,$$
$$3^{50} = (3^4)^{12} \times 3^2 \equiv 1^{12} \times 9 \equiv 4 \pmod 5.$$

**Étape 3 — Additionner les deux congruences.**
La congruence est compatible avec l'addition :
$$2^{50} + 3^{50} \equiv 4 + 4 = 8 \equiv 3 \pmod 5.$$
Comme $0 \le 3 < 5$, le reste de la division euclidienne par $5$ est $3$.

**Étape 4 — Éliminer les autres propositions.**
- A ($0$) est faux : la somme est congrue à $3$, pas à $0$.
- B ($1$) est faux : la somme n'est pas congrue à $1$.
- D ($4$) est faux : $4$ est le reste de chaque terme séparément, pas de leur somme.
- C ($3$) est la seule valeur correcte. On peut aussi le retrouver en remarquant que $3 \equiv -2 \pmod 5$, donc $3^{50} \equiv (-2)^{50} = 2^{50} \equiv 4 \pmod 5$, d'où $2^{50} + 3^{50} \equiv 2 \times 4 = 8 \equiv 3 \pmod 5$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».
`,
  "exp-arithmetique-congruences-ex28": r`
**Étape 1 — Simplifier la base modulo $8$.**
On a $7 = 8 - 1$, donc
$$7 \equiv -1 \pmod 8.$$

**Étape 2 — Étudier la parité de l'exposant.**
Pour tout entier naturel $n$, l'entier $2n + 1$ est impair, donc
$$(-1)^{2n+1} = (-1)^{2n} \times (-1) = \left((-1)^2\right)^n \times (-1) = 1^n \times (-1) = -1.$$

**Étape 3 — Calculer la congruence.**
La congruence est compatible avec les puissances : si $a \equiv b \pmod 8$, alors $a^k \equiv b^k \pmod 8$. Ainsi, pour tout $n \in \mathbb{N}$,
$$7^{2n+1} \equiv (-1)^{2n+1} = -1 \equiv 7 \pmod 8,$$
car $-1 + 8 = 7$.

**Étape 4 — Vérifier et éliminer les autres propositions.**
Le reste est $7$, qui est bien compris entre $0$ et $7$. Pour $n = 0$ : $7^1 = 7 = 8 \times 0 + 7$. Pour $n = 1$ : $7^3 = 343 = 8 \times 42 + 7$. Les valeurs $1$, $3$ et $5$ ne sont jamais obtenues : les propositions A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».
`,
  "exp-arithmetique-congruences-ex29": r`
**Étape 1 — Calculer $3^{10}$ modulo $100$.**
On a $3^{10} = 59\,049 = 590 \times 100 + 49$, donc
$$3^{10} \equiv 49 \pmod{100}.$$

**Étape 2 — En déduire $3^{20}$ modulo $100$.**
En élevant au carré :
$$3^{20} = (3^{10})^2 \equiv 49^2 = 2401 \equiv 1 \pmod{100},$$
car $2401 = 24 \times 100 + 1$. La période des puissances de $3$ modulo $100$ divise donc $20$.

**Étape 3 — Décomposer l'exposant $2026$.**
La division euclidienne de $2026$ par $20$ donne
$$2026 = 20 \times 101 + 6,$$
car $20 \times 101 = 2020$. Ainsi
$$3^{2026} = (3^{20})^{101} \times 3^6.$$

**Étape 4 — Calculer le reste modulo $100$.**
D'après l'étape 2, $(3^{20})^{101} \equiv 1^{101} = 1 \pmod{100}$. D'autre part, $3^6 = 729 = 7 \times 100 + 29 \equiv 29 \pmod{100}$. Donc
$$3^{2026} \equiv 1 \times 29 = 29 \pmod{100}.$$
Comme $0 \le 29 < 100$, le reste de la division euclidienne de $3^{2026}$ par $100$ est $29$ : les deux derniers chiffres de $3^{2026}$ sont $29$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2026}$ par $100$ est $\boxed{29}$.
`,
};
