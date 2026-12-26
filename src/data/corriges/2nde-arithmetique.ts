const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-arithmetique` (Arithmétique : multiples, diviseurs et nombres premiers).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-arithmetique-ex1": r`
**Étape 1 — Poser la division euclidienne de 126 par 84.**
On cherche le PGCD de $126$ et $84$. Le plus grand des deux nombres est $126$. Or
$$126 = 1 \times 84 + 42,$$
et le reste $42$ vérifie bien $0 \le 42 < 84$ : c'est donc la division euclidienne de $126$ par $84$.

**Étape 2 — Poursuivre l'algorithme d'Euclide.**
Le PGCD de $126$ et $84$ est égal au PGCD de $84$ et du reste $42$. On divise donc $84$ par $42$ :
$$84 = 2 \times 42 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Lire le dernier reste non nul.**
Le dernier reste non nul est $42$, donc
$$\operatorname{PGCD}(126\,;\,84) = 42.$$
On peut le vérifier : $126 = 3 \times 42$ et $84 = 2 \times 42$, donc $42$ divise bien les deux nombres.

> **Conclusion.** Le PGCD de $126$ et $84$ est $\boxed{42}$.
`,
  "2nde-arithmetique-ex2": r`
**Étape 1 — Décomposer les deux nombres en facteurs premiers.**
On a $12 = 4 \times 3 = 2^2 \times 3$ et $18 = 2 \times 9 = 2 \times 3^2$.

**Étape 2 — Appliquer la règle du PPCM.**
Le PPCM de deux entiers est le produit de tous les facteurs premiers qui apparaissent dans leurs décompositions, chacun affecté du plus grand exposant présent :
$$\operatorname{PPCM}(12\,;\,18) = 2^{\max(2\,;\,1)} \times 3^{\max(1\,;\,2)} = 2^2 \times 3^2 = 4 \times 9 = 36.$$

**Étape 3 — Vérifier le résultat.**
$36$ est bien un multiple commun : $36 = 3 \times 12 = 2 \times 18$. De plus, $\operatorname{PGCD}(12\,;\,18) = 2 \times 3 = 6$, et la relation $\operatorname{PGCD} \times \operatorname{PPCM} = 12 \times 18$ donne $6 \times 36 = 216 = 12 \times 18$, ce qui confirme le résultat.

> **Conclusion.** Le PPCM de $12$ et $18$ est $\boxed{36}$.
`,
  "2nde-arithmetique-ex3": r`
**Étape 1 — Décomposer $72$ en facteurs premiers.**
On a $72 = 8 \times 9 = 2^3 \times 3^2$.

**Étape 2 — Décrire tous les diviseurs positifs.**
Un entier positif $d$ divise $72$ si et seulement si ses seuls facteurs premiers sont $2$ et $3$, avec des exposants inférieurs ou égaux à ceux de $72$ :
$$d = 2^i \times 3^j, \qquad 0 \le i \le 3, \qquad 0 \le j \le 2.$$
Il y a $4$ choix pour $i$ ($0, 1, 2, 3$) et $3$ choix pour $j$ ($0, 1, 2$).

**Étape 3 — Compter les diviseurs.**
Chaque couple $(i\,;\,j)$ donne un diviseur différent, donc $72$ possède $4 \times 3 = 12$ diviseurs positifs. On peut le contrôler en les listant : $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$, soit bien $12$ nombres.

> **Conclusion.** L'entier $72$ possède $\boxed{12}$ diviseurs positifs.
`,
  "2nde-arithmetique-ex4": r`
**Étape 1 — Rappeler ce qu'est un nombre premier.**
Un entier naturel est premier s'il possède exactement deux diviseurs positifs : $1$ et lui-même. Pour prouver que $91$ n'est pas premier, il suffit donc de trouver un diviseur autre que $1$ et $91$.

**Étape 2 — Tester les diviseurs premiers jusqu'à $\sqrt{91}$.**
Si un entier $n > 1$ n'est pas premier, il possède un diviseur premier $p$ tel que $p^2 \le n$. Ici $9^2 = 81 \le 91 < 100 = 10^2$, donc il suffit de tester $p = 2, 3, 5, 7$ :
- $91$ est impair, donc $2$ ne le divise pas ;
- $9 + 1 = 10$ n'est pas multiple de $3$, donc $3$ ne le divise pas ;
- $91$ ne se termine ni par $0$ ni par $5$, donc $5$ ne le divise pas ;
- $91 = 7 \times 13$ (en effet $7 \times 13 = 70 + 21 = 91$).

**Étape 3 — Conclure et éliminer les autres propositions.**
$91$ admet $7$ et $13$ comme diviseurs autres que $1$ et lui-même : il n'est pas premier. La proposition B est donc correcte.
- La proposition A est fausse : le fait de n'être divisible ni par $2$, ni par $3$, ni par $5$ ne suffit pas, il fallait aussi tester $7$.
- La proposition C est fausse : l'égalité $91 = 9 \times 10 + 1$ n'est que la division de $91$ par $9$ (quotient $10$, reste $1$), elle ne prouve pas que $91$ n'est pas premier.
- La proposition D est fausse : $91$ est bien impair, mais cela n'empêche pas $7$ de le diviser (par exemple $21$ est impair et n'est pas premier).

> **Conclusion.** La bonne réponse est la proposition B : « Non, car $91 = 7 \times 13$. »
`,
  "2nde-arithmetique-ex5": r`
**Étape 1 — Calculer $2^{10}$.**
On a $2^{10} = 1024$ (par exemple $2^5 = 32$ et $32^2 = 1024$).

**Étape 2 — Effectuer la division euclidienne par $7$.**
Cherchons le plus grand multiple de $7$ inférieur ou égal à $1024$. On a $7 \times 146 = 1022$ et $7 \times 147 = 1029 > 1024$. Ainsi
$$1024 = 7 \times 146 + 2.$$
Le reste $2$ vérifie bien $0 \le 2 < 7$.

**Étape 3 — Vérifier par les congruences.**
Modulo $7$, $2^3 = 8 \equiv 1$, donc $2^{10} = 2^{9} \times 2 = (2^3)^3 \times 2 \equiv 1^3 \times 2 = 2 \pmod 7$. On retrouve le même reste.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $7$ est $\boxed{2}$.
`,
  "2nde-arithmetique-ex6": r`
**Étape 1 — Comprendre ce que l'on cherche.**
Le plus petit nombre premier strictement supérieur à $50$ est le premier entier parmi $51, 52, 53, \dots$ qui n'a aucun diviseur positif autre que $1$ et lui-même.

**Étape 2 — Écarter $51$ et $52$.**
- $51$ : la somme de ses chiffres est $5 + 1 = 6$, multiple de $3$, donc $51 = 3 \times 17$ n'est pas premier.
- $52$ est pair et $52 = 2 \times 26$, donc $52$ n'est pas premier.

**Étape 3 — Montrer que $53$ est premier.**
Un entier $n > 1$ est premier si aucun nombre premier $p$ vérifiant $p^2 \le n$ ne le divise. Or $7^2 = 49 \le 53 < 64 = 8^2$, donc il suffit de tester $p = 2, 3, 5, 7$ :
- $53$ est impair ;
- $5 + 3 = 8$ n'est pas multiple de $3$ ;
- $53$ ne se termine ni par $0$ ni par $5$ ;
- $7 \times 7 = 49$ et $7 \times 8 = 56$, donc $7$ ne divise pas $53$.
Aucun de ces diviseurs ne convient : $53$ est premier.

> **Conclusion.** Le plus petit nombre premier strictement supérieur à $50$ est $\boxed{53}$.
`,
  "2nde-arithmetique-ex7": r`
**Étape 1 — Développer $n^2$.**
Avec $n = 4k + 3$, on utilise l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$ :
$$n^2 = (4k + 3)^2 = (4k)^2 + 2 \times 4k \times 3 + 3^2 = 16k^2 + 24k + 9.$$

**Étape 2 — Faire apparaître un multiple de $4$.**
On regroupe les termes divisibles par $4$ :
$$n^2 = 16k^2 + 24k + 8 + 1 = 4(4k^2 + 6k + 2) + 1.$$
Comme $k$ est entier, $q = 4k^2 + 6k + 2$ est un entier, et l'on a $n^2 = 4q + 1$.

**Étape 3 — Identifier le reste.**
Cette écriture est la division euclidienne de $n^2$ par $4$, car $0 \le 1 < 4$. Le reste est donc $1$. On peut le vérifier sur un exemple : pour $k = 0$, $n = 3$ et $n^2 = 9 = 4 \times 2 + 1$ ; pour $k = 1$, $n = 7$ et $n^2 = 49 = 4 \times 12 + 1$.

> **Conclusion.** Le reste de la division de $n^2$ par $4$ est $\boxed{1}$.
`,
  "2nde-arithmetique-ex8": r`
**Étape 1 — Chercher le quotient de la division euclidienne de $1000$ par $7$.**
On encadre $1000$ par deux multiples consécutifs de $7$. Or $7 \times 142 = 994$ et $7 \times 143 = 1001 > 1000$. Le quotient entier est donc $142$.

**Étape 2 — Calculer le reste.**
On soustrait :
$$1000 = 7 \times 142 + 6.$$
Le reste $6$ vérifie bien $0 \le 6 < 7$, c'est donc le reste de la division euclidienne.

**Étape 3 — Vérification par les congruences.**
Comme $1001 = 7 \times 143$, on a $1000 = 1001 - 1 \equiv -1 \equiv 6 \pmod 7$. On retrouve bien le reste $6$.

> **Conclusion.** Le reste de la division euclidienne de $1000$ par $7$ est $\boxed{6}$.
`,
  "2nde-arithmetique-ex9": r`
**Étape 1 — Décomposer $360$ en facteurs premiers.**
On a $360 = 36 \times 10 = 2^2 \times 3^2 \times 2 \times 5 = 2^3 \times 3^2 \times 5$.

**Étape 2 — Décrire la forme générale des diviseurs.**
Un diviseur positif $d$ de $360$ s'écrit
$$d = 2^a \times 3^b \times 5^c, \qquad 0 \le a \le 3, \quad 0 \le b \le 2, \quad 0 \le c \le 1.$$
Réciproquement, chacune de ces valeurs donne bien un diviseur de $360$.

**Étape 3 — Multiplier les possibilités.**
- Pour $a$ : $4$ choix ($0, 1, 2, 3$) ;
- pour $b$ : $3$ choix ($0, 1, 2$) ;
- pour $c$ : $2$ choix ($0, 1$).

Le nombre de diviseurs positifs est donc le produit :
$$(3 + 1) \times (2 + 1) \times (1 + 1) = 4 \times 3 \times 2 = 24.$$

**Étape 4 — Vérification par la liste complète.**
On peut lister les diviseurs par ordre croissant : $1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180, 360$. On compte bien $24$ nombres.

> **Conclusion.** Le nombre $360$ possède $\boxed{24}$ diviseurs positifs.
`,
  "2nde-arithmetique-ex10": r`
**Étape 1 — Rappeler la règle du PPCM à partir des décompositions.**
Lorsque deux entiers sont donnés sous forme de produits de facteurs premiers, leur PPCM est le produit de tous les facteurs premiers présents, chacun affecté du plus grand des deux exposants.

**Étape 2 — Appliquer la règle.**
Ici $n = 2^4 \times 3^2 \times 5$ et $m = 2^2 \times 3^3 \times 5$. Pour chaque facteur premier :
- pour $2$ : $\max(4\,;\,2) = 4$ ;
- pour $3$ : $\max(2\,;\,3) = 3$ ;
- pour $5$ : $\max(1\,;\,1) = 1$.
Ainsi
$$\operatorname{PPCM}(n\,;\,m) = 2^4 \times 3^3 \times 5^1 = 16 \times 27 \times 5.$$

**Étape 3 — Calculer le produit.**
On a $16 \times 27 = 432$, puis $432 \times 5 = 2160$. Donc $\operatorname{PPCM}(n\,;\,m) = 2160$.

**Étape 4 — Vérifier que c'est bien un multiple commun.**
$$\frac{2160}{n} = \frac{2^4 \times 3^3 \times 5}{2^4 \times 3^2 \times 5} = 3 \qquad\text{et}\qquad \frac{2160}{m} = \frac{2^4 \times 3^3 \times 5}{2^2 \times 3^3 \times 5} = 2^2 = 4.$$
Ces deux quotients sont entiers, donc $2160$ est un multiple commun de $n$ et de $m$.

> **Conclusion.** Le PPCM de $n$ et $m$ est $\boxed{2160}$.
`,
  "2nde-arithmetique-ex11": r`
**Étape 1 — Décomposer $45$ en facteurs premiers.**
On a $45 = 9 \times 5 = 3^2 \times 5$.

**Étape 2 — Utiliser la caractérisation des carrés parfaits.**
Un entier strictement positif est un carré parfait si et seulement si tous les exposants de sa décomposition en facteurs premiers sont pairs. En effet, si $N = a^2$, chaque exposant de $N$ est le double de celui de $a$ ; réciproquement, si tous les exposants sont pairs, on obtient $N$ en élevant au carré le produit des facteurs premiers à la moitié de leur exposant.

**Étape 3 — Déterminer le plus petit $n$ convenable.**
Écrivons $n = 3^u \times 5^v \times t$, où $t$ est un entier dont aucun facteur premier n'est $3$ ou $5$, et $u, v \ge 0$. Alors
$$45n = 3^{2+u} \times 5^{1+v} \times t.$$
Pour que $45n$ soit un carré parfait, tous les exposants doivent être pairs :
- $2 + u$ pair impose $u$ pair, donc le plus petit choix est $u = 0$ ;
- $1 + v$ pair impose $v$ impair, donc le plus petit choix est $v = 1$ ;
- tous les exposants de $t$ doivent être pairs, donc le plus petit choix est $t = 1$.

Le plus petit entier naturel non nul $n$ convenable est donc $n = 3^0 \times 5^1 \times 1 = 5$.

**Étape 4 — Vérifier.**
On a $45 \times 5 = 225 = 15^2$, qui est bien un carré parfait. De plus, tout entier $n$ tel que $45n$ soit un carré doit être divisible par $5$ (l'exposant de $5$ dans $45n$ doit être pair), donc aucun $n < 5$ ne peut convenir.

> **Conclusion.** Le plus petit entier naturel non nul $n$ tel que $45n$ soit un carré parfait est $\boxed{5}$.
`,
  "2nde-arithmetique-ex12": r`
**Étape 1 — Comprendre ce que représente le chiffre des unités.**
Le chiffre des unités d'un entier naturel est son reste dans la division euclidienne par $10$. Deux nombres congrus modulo $10$ ont donc le même chiffre des unités.

**Étape 2 — Calculer les premières puissances de $3$ modulo $10$.**
$$3^1 = 3, \qquad 3^2 = 9, \qquad 3^3 = 27 \equiv 7, \qquad 3^4 = 81 \equiv 1 \pmod{10}.$$
Les chiffres des unités sont donc $3, 9, 7, 1$. Comme $3^4 \equiv 1 \pmod{10}$, pour tout entier $k$,
$$3^{4k} = (3^4)^k \equiv 1^k = 1 \pmod{10}.$$
Le cycle $3, 9, 7, 1$ se répète donc tous les $4$ exposants.

**Étape 3 — Réduire l'exposant $2026$ modulo $4$.**
Effectuons la division euclidienne de $2026$ par $4$ : $2026 = 4 \times 506 + 2$ (car $4 \times 506 = 2024$). Le reste $2$ signifie que $3^{2026}$ occupe la même place dans le cycle que $3^2$.

**Étape 4 — Conclure.**
$$3^{2026} = 3^{4 \times 506 + 2} = (3^4)^{506} \times 3^2 \equiv 1^{506} \times 9 = 9 \pmod{10}.$$
Le chiffre des unités de $3^{2026}$ est donc $9$.

> **Conclusion.** Le chiffre des unités de $3^{2026}$ est $\boxed{9}$.
`,
  "2nde-arithmetique-ex13": r`
**Étape 1 — Utiliser la parité de $p$.**
Comme $p$ est premier et $p > 2$, $p$ n'est pas pair (le seul nombre premier pair est $2$). Donc $p$ est impair : il s'écrit $p = 2k + 1$ avec $k \in \mathbb{Z}$.

**Étape 2 — Développer $p^2$ et analyser la parité de $k$.**
On a
$$p^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1.$$
Parmi les deux entiers consécutifs $k$ et $k + 1$, l'un est pair et l'autre impair : leur produit $k(k + 1)$ est donc pair. Il s'écrit $k(k + 1) = 2m$ avec $m \in \mathbb{Z}$. Ainsi
$$p^2 = 4 \times 2m + 1 = 8m + 1.$$

**Étape 3 — Identifier le reste modulo $8$.**
On a donc $p^2 \equiv 1 \pmod 8$, avec $0 \le 1 < 8$ : le reste de la division euclidienne de $p^2$ par $8$ est $1$.

**Étape 4 — Vérifier sur des exemples.**
Pour $p = 3$ : $3^2 = 9 = 8 \times 1 + 1$. Pour $p = 5$ : $5^2 = 25 = 8 \times 3 + 1$. Pour $p = 7$ : $7^2 = 49 = 8 \times 6 + 1$. Le résultat est bien toujours $1$.

> **Conclusion.** Le reste de la division euclidienne de $p^2$ par $8$ est $\boxed{1}$.
`,
  "2nde-arithmetique-ex14": r`
**Question 1 — Calculer le reste de $2^3$ dans la division euclidienne par $7$.**

**Étape 1 — Calculer $2^3$.**
$$2^3 = 2 \times 2 \times 2 = 8.$$

**Étape 2 — Effectuer la division euclidienne de $8$ par $7$.**
On a $8 = 7 \times 1 + 1$, avec $0 \le 1 < 7$. Le quotient est $1$ et le reste est $1$. On écrit donc
$$2^3 \equiv 1 \pmod 7.$$

**Question 2 — Montrer que pour tout entier naturel $k$, $2^{3k} \equiv 1 \pmod 7$.**

**Étape 1 — Utiliser les règles de calcul sur les congruences.**
Soit $k \in \mathbb{N}$. Par définition des puissances, $2^{3k} = (2^3)^k$. D'après la question 1, $2^3 \equiv 1 \pmod 7$.

**Étape 2 — Élever une congruence à une puissance.**
Si $a \equiv b \pmod 7$, alors $a^k \equiv b^k \pmod 7$ pour tout entier naturel $k$ : on multiplie membre à membre $k$ congruences $a \equiv b$. Ainsi
$$2^{3k} = (2^3)^k \equiv 1^k = 1 \pmod 7.$$
Le résultat est donc vrai pour tout entier naturel $k$. (On pourrait aussi le démontrer par récurrence sur $k$ : pour $k = 0$, $2^0 = 1 \equiv 1$ ; si $2^{3k} \equiv 1$, alors $2^{3(k+1)} = 2^{3k} \times 2^3 \equiv 1 \times 1 = 1$.)

**Question 3 — Écrire $2026$ sous la forme $3q + r$ avec $0 \le r < 3$.**

**Étape 1 — Effectuer la division euclidienne de $2026$ par $3$.**
La somme des chiffres de $2026$ est $2 + 0 + 2 + 6 = 10$, donc $2026$ n'est pas divisible par $3$. On calcule $3 \times 675 = 2025$ et $3 \times 676 = 2028 > 2026$. Ainsi
$$2026 = 3 \times 675 + 1.$$
On a bien $q = 675$ et $r = 1$, avec $0 \le 1 < 3$.

**Question 4 — En déduire le reste de la division euclidienne de $2^{2026}$ par $7$.**

**Étape 1 — Décomposer l'exposant grâce à la question 3.**
D'après $2026 = 3 \times 675 + 1$ et la règle $a^{m+n} = a^m \times a^n$,
$$2^{2026} = 2^{3 \times 675 + 1} = 2^{3 \times 675} \times 2^1 = (2^3)^{675} \times 2.$$

**Étape 2 — Remplacer modulo $7$ grâce à la question 2.**
Pour $k = 675$, la question 2 donne $(2^3)^{675} \equiv 1 \pmod 7$. En multipliant par $2$,
$$2^{2026} \equiv 1^{675} \times 2 = 2 \pmod 7.$$

**Étape 3 — Identifier le reste et vérifier.**
Le reste de la division euclidienne de $2^{2026}$ par $7$ est l'unique entier compris entre $0$ et $6$ congru à $2$ modulo $7$ : c'est $2$. On peut contrôler la méthode sur un petit exposant : $2^4 = 16 = 7 \times 2 + 2$, et $4 = 3 \times 1 + 1$, donc $2^4 = (2^3) \times 2 \equiv 1 \times 2 = 2 \pmod 7$ ; on retrouve bien le même reste.

> **Conclusion.** Le reste de la division euclidienne de $2^{2026}$ par $7$ est $\boxed{2}$.
`,
  "2nde-arithmetique-ex15": r`
**Question 1 — Lister les nombres à deux chiffres congrus à $3$ modulo $7$.**

**Étape 1 — Écrire la forme générale de ces nombres.**
Les entiers congrus à $3$ modulo $7$ sont les nombres $7k + 3$ où $k \in \mathbb{Z}$.

**Étape 2 — Traduire la condition « deux chiffres ».**
Un nombre à deux chiffres vérifie $10 \le N \le 99$. Ainsi
$$10 \le 7k + 3 \le 99 \iff 7 \le 7k \le 96 \iff 1 \le k \le 13$$
(car $7 \times 13 = 91 \le 96$ et $7 \times 14 = 98 > 96$).

**Étape 3 — Dresser la liste.**
En prenant $k = 1, 2, \dots, 13$, on obtient :
$$10\,;\,17\,;\,24\,;\,31\,;\,38\,;\,45\,;\,52\,;\,59\,;\,66\,;\,73\,;\,80\,;\,87\,;\,94.$$
Il y a bien $13$ nombres dans cette liste.

**Question 2 — Parmi eux, quels sont ceux qui sont congrus à $4$ modulo $5$ ?**

**Étape 1 — Méthode par les restes modulo $5$.**
Calculons le reste modulo $5$ de chaque nombre de la liste :
- $10 \equiv 0$, $17 \equiv 2$, $24 \equiv 4$ ;
- $31 \equiv 1$, $38 \equiv 3$, $45 \equiv 0$ ;
- $52 \equiv 2$, $59 \equiv 4$, $66 \equiv 1$ ;
- $73 \equiv 3$, $80 \equiv 0$, $87 \equiv 2$, $94 \equiv 4$.

**Étape 2 — Repérer le motif et sélectionner.**
Depuis $10$, on ajoute $7 \equiv 2 \pmod 5$ à chaque étape, donc les restes augmentent de $2$ modulo $5$ : $0, 2, 4, 1, 3, 0, \dots$ Le motif se répète tous les $5$ termes, et le reste $4$ apparaît pour les nombres $24$, $59$ et $94$. En effet :
$$24 = 4 \times 5 + 4, \qquad 59 = 11 \times 5 + 4, \qquad 94 = 18 \times 5 + 4.$$
Les nombres cherchés sont donc $24$, $59$ et $94$.

**Question 3 — Combien y a-t-il de solutions ? Quelle est leur somme ?**

**Étape 1 — Compter les solutions.**
La liste des nombres qui conviennent est $24\,;\,59\,;\,94$ : il y a donc $3$ solutions.

**Étape 2 — Calculer la somme.**
$$24 + 59 + 94 = 83 + 94 = 177.$$

**Étape 3 — Vérifier.**
Chacun des trois nombres est bien à deux chiffres et vérifie les deux conditions : $24 = 7 \times 3 + 3 = 5 \times 4 + 4$, $59 = 7 \times 8 + 3 = 5 \times 11 + 4$ et $94 = 7 \times 13 + 3 = 5 \times 18 + 4$. Aucun autre nombre de la liste de la question 1 n'a pour reste $4$ modulo $5$.

> **Conclusion.** Il y a $3$ solutions ($24$, $59$ et $94$), et leur somme vaut $\boxed{177}$.
`,
  "2nde-arithmetique-ex16": r`
**Étape 1 — Rappeler le critère de divisibilité par $9$.**
Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$. Ce critère vient de $10 \equiv 1 \pmod 9$ : un nombre et la somme de ses chiffres ont le même reste modulo $9$.

**Étape 2 — Appliquer le critère aux quatre nombres.**
- A : $4563$ : $4 + 5 + 6 + 3 = 18$, et $18 = 2 \times 9$ est divisible par $9$. Donc $4563$ est divisible par $9$ (vérification : $4563 = 9 \times 507$).
- B : $2347$ : $2 + 3 + 4 + 7 = 16$, or $16 = 9 + 7$ n'est pas divisible par $9$. Donc $2347$ n'est pas divisible par $9$.
- C : $5129$ : $5 + 1 + 2 + 9 = 17 = 9 + 8$, non divisible par $9$. Donc $5129$ n'est pas divisible par $9$.
- D : $7124$ : $7 + 1 + 2 + 4 = 14 = 9 + 5$, non divisible par $9$. Donc $7124$ n'est pas divisible par $9$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Seul $4563$ a une somme de chiffres multiple de $9$ : c'est donc le seul nombre divisible par $9$ parmi les propositions. Les propositions B, C et D sont écartées.

> **Conclusion.** La bonne réponse est la proposition A : « $4563$ ».
`,
  "2nde-arithmetique-ex17": r`
**Étape 1 — Encadrer $137$ par deux multiples consécutifs de $11$.**
On connaît les multiples de $11$ : $11 \times 10 = 110$, $11 \times 11 = 121$, $11 \times 12 = 132$, $11 \times 13 = 143$. Comme $132 \le 137 < 143$, le quotient de la division euclidienne de $137$ par $11$ est $12$.

**Étape 2 — Calculer le reste.**
$$137 = 11 \times 12 + 5.$$
Le reste $5$ vérifie $0 \le 5 < 11$ : c'est bien le reste de la division euclidienne.

**Étape 3 — Vérifier et éliminer les autres propositions.**
On contrôle : $11 \times 12 + 5 = 132 + 5 = 137$.
- La proposition A propose $5$ : c'est le reste trouvé.
- La proposition B propose $4$ : $132 + 4 = 136 \ne 137$, donc c'est faux.
- La proposition C propose $12$ : un reste doit être strictement inférieur au diviseur $11$, donc $12$ ne peut pas être un reste (c'est le quotient).
- La proposition D propose $7$ : $132 + 7 = 139 \ne 137$, donc c'est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».
`,
  "2nde-arithmetique-ex18": r`
**Étape 1 — Appliquer l'algorithme d'Euclide.**
On divise successivement le plus grand nombre par le plus petit, puis chaque diviseur par le reste précédent :
$$75 = 1 \times 48 + 27,$$
$$48 = 1 \times 27 + 21,$$
$$27 = 1 \times 21 + 6,$$
$$21 = 3 \times 6 + 3,$$
$$6 = 2 \times 3 + 0.$$
À chaque étape, le reste est bien compris entre $0$ et le diviseur.

**Étape 2 — Repérer le dernier reste non nul.**
La dernière division donne un reste nul : l'algorithme s'arrête. Le dernier reste non nul est $3$, donc
$$\operatorname{PGCD}(48\,;\,75) = 3.$$

**Étape 3 — Vérifier par les décompositions en facteurs premiers.**
On a $48 = 16 \times 3 = 2^4 \times 3$ et $75 = 3 \times 25 = 3 \times 5^2$. Le seul facteur premier commun est $3$, avec l'exposant $1$ ; donc $\operatorname{PGCD}(48\,;\,75) = 3$, ce qui confirme le résultat.

> **Conclusion.** Le PGCD de $48$ et $75$ est $\boxed{3}$.
`,
  "2nde-arithmetique-ex19": r`
**Étape 1 — Vérifier que $2$ est premier et pair.**
Le nombre $2$ est pair (il est divisible par $2$) et ses seuls diviseurs positifs sont $1$ et $2$ : il est donc premier. C'est déjà un nombre premier pair.

**Étape 2 — Montrer qu'aucun autre nombre pair n'est premier.**
Soit $n$ un nombre pair strictement supérieur à $2$. Il s'écrit $n = 2k$ avec $k \ge 2$ entier. Alors $2$ divise $n$, et $n$ possède au moins trois diviseurs distincts : $1$, $2$ et $n$ lui-même (car $n > 2$). Il n'est donc pas premier.

**Étape 3 — Conclure.**
Aucun nombre pair supérieur à $2$ n'est premier, et $2$ l'est : le seul nombre premier pair est donc $2$.

> **Conclusion.** Le seul nombre premier pair est $\boxed{2}$.
`,
  "2nde-arithmetique-ex20": r`
**Étape 1 — Rappeler les diviseurs d'un nombre premier.**
Soient $p$ et $q$ deux nombres premiers distincts. Un nombre premier n'ayant que deux diviseurs positifs, les diviseurs positifs de $p$ sont $1$ et $p$. Un diviseur commun à $p$ et $q$ ne peut donc être que $1$ ou $p$.

**Étape 2 — Montrer que $p$ ne divise pas $q$.**
Si $p$ divisait $q$, il existerait un entier $k \ge 1$ tel que $q = p \times k$. Comme $p$ et $q$ sont premiers, $p \ge 2$ et $q \ge 2$. Si $k = 1$, alors $q = p$, ce qui est exclu puisque $p$ et $q$ sont distincts. Donc $k \ge 2$, et alors $q = pk$ admet $p$ comme diviseur autre que $1$ et $q$ (car $1 < p < pk = q$), ce qui contredit le fait que $q$ est premier. Ainsi $p$ ne divise pas $q$.

**Étape 3 — Conclure.**
Le seul diviseur positif commun à $p$ et $q$ est donc $1$, c'est-à-dire $\operatorname{PGCD}(p\,;\,q) = 1$. Par exemple, $\operatorname{PGCD}(3\,;\,7) = 1$ ou $\operatorname{PGCD}(5\,;\,13) = 1$.

> **Conclusion.** Le PGCD de deux nombres premiers distincts vaut $\boxed{1}$.
`,
  "2nde-arithmetique-ex21": r`
**Étape 1 — Rappeler la définition de nombres premiers entre eux.**
Deux entiers sont premiers entre eux lorsque leur PGCD vaut $1$, c'est-à-dire lorsqu'ils n'ont aucun diviseur positif commun autre que $1$. Il suffit donc de calculer le PGCD de chaque couple proposé.

**Étape 2 — Étudier chaque couple.**
- A : $(14\,;\,35)$. On a $14 = 2 \times 7$ et $35 = 5 \times 7$, donc $\operatorname{PGCD}(14\,;\,35) = 7 \ne 1$ : ce couple n'est pas formé de nombres premiers entre eux.
- B : $(18\,;\,24)$. On a $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$, donc $\operatorname{PGCD}(18\,;\,24) = 2 \times 3 = 6 \ne 1$ : ce couple ne convient pas.
- C : $(21\,;\,40)$. On a $21 = 3 \times 7$ et $40 = 2^3 \times 5$. Aucun facteur premier n'est commun, donc $\operatorname{PGCD}(21\,;\,40) = 1$ : ce couple est formé de nombres premiers entre eux.
- D : $(15\,;\,27)$. On a $15 = 3 \times 5$ et $27 = 3^3$, donc $\operatorname{PGCD}(15\,;\,27) = 3 \ne 1$ : ce couple ne convient pas.

**Étape 3 — Conclure.**
Seul le couple $(21\,;\,40)$ a un PGCD égal à $1$. La bonne réponse est la proposition C ; les propositions A, B et D sont éliminées car leurs PGCD valent respectivement $7$, $6$ et $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $(21\,;\,40)$ ».
`,
  "2nde-arithmetique-ex22": r`
**Étape 1 — Rappeler le test de primalité.**
Un entier $n \ge 2$ est premier si aucun nombre premier $p$ tel que $p^2 \le n$ ne le divise. Pour les nombres inférieurs à $121$, il suffit donc de tester les diviseurs premiers $2, 3, 5, 7$ (car $11^2 = 121$).

**Étape 2 — Examiner chaque proposition.**
- A : $57$. La somme des chiffres est $5 + 7 = 12$, multiple de $3$, donc $57 = 3 \times 19$ n'est pas premier.
- B : $61$. Il est impair ($2$ ne le divise pas) ; $6 + 1 = 7$ n'est pas multiple de $3$ ; il ne se termine ni par $0$ ni par $5$ ; enfin $7 \times 8 = 56$ et $7 \times 9 = 63$, donc $7$ ne divise pas $61$. Comme $11^2 = 121 > 61$, aucun diviseur premier possible ne convient : $61$ est premier.
- C : $87$. La somme des chiffres est $8 + 7 = 15$, multiple de $3$, donc $87 = 3 \times 29$ n'est pas premier.
- D : $97$. Il est impair ; $9 + 7 = 16$ n'est pas multiple de $3$ ; il ne se termine ni par $0$ ni par $5$ ; enfin $7 \times 13 = 91$ et $7 \times 14 = 98$, donc $7$ ne divise pas $97$. Comme $11^2 = 121 > 97$, $97$ est premier.
- E : $119$. On a $119 = 7 \times 17$ (car $7 \times 17 = 70 + 49 = 119$), donc $119$ n'est pas premier.

**Étape 3 — Rassembler les réponses.**
Les seuls nombres premiers parmi les cinq propositions sont $61$ et $97$. Les propositions A, C et E sont fausses car elles donnent des nombres composés.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $61$ » et la proposition D : « $97$ ».
`,
  "2nde-arithmetique-ex23": r`
**Étape 1 — Décomposer $100$ en facteurs premiers.**
On a $100 = 4 \times 25 = 2^2 \times 5^2$.

**Étape 2 — Décrire les diviseurs positifs.**
Un diviseur positif $d$ de $100$ est de la forme
$$d = 2^i \times 5^j, \qquad 0 \le i \le 2, \quad 0 \le j \le 2.$$
En effet, $d$ ne peut avoir que $2$ et $5$ comme facteurs premiers, et les exposants $i$ et $j$ ne peuvent dépasser ceux de $100$.

**Étape 3 — Compter les possibilités.**
Il y a $3$ choix pour $i$ ($0, 1, 2$) et $3$ choix pour $j$ ($0, 1, 2$), soit
$$(2 + 1) \times (2 + 1) = 3 \times 3 = 9$$
diviseurs positifs.

**Étape 4 — Vérifier en listant les diviseurs.**
Les voici par ordre croissant : $1, 2, 4, 5, 10, 20, 25, 50, 100$. On en compte bien $9$.

> **Conclusion.** L'entier $100$ possède $\boxed{9}$ diviseurs positifs.
`,
  "2nde-arithmetique-ex24": r`
**Étape 1 — Décomposer $24$ et $90$ en facteurs premiers.**
On a $24 = 8 \times 3 = 2^3 \times 3$ et $90 = 9 \times 10 = 2 \times 3^2 \times 5$.

**Étape 2 — Appliquer la règle du PPCM.**
Pour le PPCM, on prend chaque facteur premier présent avec le plus grand des deux exposants :
- pour $2$ : $\max(3\,;\,1) = 3$ ;
- pour $3$ : $\max(1\,;\,2) = 2$ ;
- pour $5$ : $\max(0\,;\,1) = 1$.
Ainsi
$$\operatorname{PPCM}(24\,;\,90) = 2^3 \times 3^2 \times 5 = 8 \times 9 \times 5 = 360.$$

**Étape 3 — Vérifier avec la relation PGCD-PPCM.**
Le PGCD se calcule avec le plus petit exposant de chaque facteur commun : $\operatorname{PGCD}(24\,;\,90) = 2^1 \times 3^1 = 6$. On vérifie alors
$$6 \times 360 = 2160 = 24 \times 90.$$
La relation $\operatorname{PGCD} \times \operatorname{PPCM} = a \times b$ est bien satisfaite, et $360$ est divisible par $24$ ($360 = 15 \times 24$) comme par $90$ ($360 = 4 \times 90$).

> **Conclusion.** Le PPCM de $24$ et $90$ est $\boxed{360}$.
`,
  "2nde-arithmetique-ex25": r`
**Étape 1 — Caractériser les entiers congrus à $2$ modulo $5$.**
Par définition, $n \equiv 2 \pmod 5$ signifie que le reste de la division euclidienne de $n$ par $5$ est $2$. Les entiers naturels correspondants s'écrivent donc $n = 5k + 2$ avec $k \in \mathbb{N}$.

**Étape 2 — Traduire l'encadrement $1 \le n \le 100$.**
On remplace $n$ par $5k + 2$ :
$$1 \le 5k + 2 \le 100.$$
En retranchant $2$ à chaque membre : $-1 \le 5k \le 98$. Puis en divisant par $5 > 0$ : $-0{,}2 \le k \le 19{,}6$.

**Étape 3 — Compter les valeurs entières de $k$.**
Comme $k$ est un entier naturel, les valeurs possibles sont $k = 0, 1, 2, \dots, 19$. Il y en a $19 - 0 + 1 = 20$.

**Étape 4 — Vérifier.**
Pour $k = 0$, $n = 2$ ; pour $k = 19$, $n = 5 \times 19 + 2 = 97 \le 100$ ; pour $k = 20$, $n = 102 > 100$. Les nombres obtenus sont $2, 7, 12, \dots, 97$ : ce sont les $20$ termes de la suite arithmétique de premier terme $2$, de raison $5$ et de dernier terme $2 + 19 \times 5 = 97$.

> **Conclusion.** Il y a $\boxed{20}$ entiers naturels $n$ tels que $1 \le n \le 100$ et $n \equiv 2 \pmod 5$.
`,
  "2nde-arithmetique-ex26": r`
**Étape 1 — Développer $(2x + 1)^2$.**
On utilise l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = 2x$ et $b = 1$ :
$$(2x + 1)^2 = (2x)^2 + 2 \times 2x \times 1 + 1^2 = 4x^2 + 4x + 1.$$

**Étape 2 — Calculer $n^2 - 1$.**
En remplaçant $n$ par $2x + 1$ :
$$n^2 - 1 = (2x + 1)^2 - 1 = (4x^2 + 4x + 1) - 1 = 4x^2 + 4x.$$

**Étape 3 — Factoriser l'expression obtenue.**
Les deux termes $4x^2$ et $4x$ ont pour facteur commun $4x$ : en effet $4x^2 = 4x \times x$ et $4x = 4x \times 1$. Donc
$$n^2 - 1 = 4x(x + 1).$$
L'expression est bien factorisée : c'est un produit de trois facteurs, dont deux dépendent de $x$.

**Étape 4 — Vérifier et remarquer.**
En redéveloppant : $4x(x + 1) = 4x^2 + 4x$, on retrouve bien $n^2 - 1$. Remarquons aussi que, parmi les entiers consécutifs $x$ et $x + 1$, l'un est pair : le produit $x(x + 1)$ est donc pair, et $n^2 - 1 = 4x(x + 1)$ est en fait divisible par $8$. Par exemple, pour $x = 1$, $n = 3$ et $n^2 - 1 = 8 = 4 \times 1 \times 2$.

> **Conclusion.** Pour $n = 2x + 1$, on a $n^2 - 1 = \boxed{4x(x+1)}$.
`,
  "2nde-arithmetique-ex27": r`
**Étape 1 — Remplacer $7$ par son reste modulo $5$.**
On a $7 = 5 + 2$, donc $7 \equiv 2 \pmod 5$. En élevant à la puissance $100$ :
$$7^{100} \equiv 2^{100} \pmod 5.$$

**Étape 2 — Chercher le cycle des puissances de $2$ modulo $5$.**
$$2^1 \equiv 2, \qquad 2^2 \equiv 4, \qquad 2^3 \equiv 8 \equiv 3, \qquad 2^4 \equiv 16 \equiv 1 \pmod 5.$$
Le reste $1$ réapparaît au rang $4$ : le cycle est $2, 4, 3, 1$, de période $4$. Plus précisément, pour tout entier $k$,
$$2^{4k} = (2^4)^k \equiv 1^k = 1 \pmod 5.$$

**Étape 3 — Réduire l'exposant $100$ modulo $4$.**
On a $100 = 4 \times 25$, donc
$$7^{100} \equiv 2^{100} = (2^4)^{25} \equiv 1^{25} = 1 \pmod 5.$$
Le reste de la division euclidienne de $7^{100}$ par $5$ est donc l'entier compris entre $0$ et $4$ congru à $1$ modulo $5$, c'est-à-dire $1$.

**Étape 4 — Éliminer les autres propositions.**
- La proposition A, $0$, serait vraie si $7^{100}$ était divisible par $5$, ce qui est faux puisque $7$ n'est pas multiple de $5$.
- La proposition B, $1$, correspond au résultat obtenu.
- Les propositions C, $2$, et D, $4$, ne sont pas congrues à $1$ modulo $5$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».
`,
  "2nde-arithmetique-ex28": r`
**Étape 1 — Rappeler la définition de la divisibilité.**
Pour des entiers $a$ et $b$ avec $b \ne 0$, la notation $b \mid a$ signifie qu'il existe un entier $k$ tel que $a = bk$. Pour montrer qu'une implication est fausse, il suffit de donner un contre-exemple.

**Étape 2 — Examiner chaque affirmation.**
- A : « Si $4 \mid n^2$, alors $4 \mid n$ ». C'est faux : pour $n = 2$, $n^2 = 4$ est bien divisible par $4$ ($4 = 4 \times 1$), mais $n = 2$ n'est pas divisible par $4$.
- B : « Si $3 \mid n$, alors $9 \mid n^2$ ». C'est vrai : si $3 \mid n$, alors $n = 3k$ avec $k \in \mathbb{Z}$, donc $n^2 = (3k)^2 = 9k^2 = 9 \times k^2$, qui est bien divisible par $9$.
- C : « Si $4 \mid n$, alors $8 \mid n^2$ ». C'est vrai : si $4 \mid n$, alors $n = 4k$, donc $n^2 = 16k^2 = 8 \times (2k^2)$, divisible par $8$.
- D : « Si $5 \mid n^2$, alors $5 \mid n$ ». C'est vrai : raisonnons par contraposée. Si $5$ ne divise pas $n$, alors le reste de la division de $n$ par $5$ est $1$, $2$, $3$ ou $4$, donc $n \equiv 1, 2, 3$ ou $4 \pmod 5$. En élevant au carré : $1^2 = 1$, $2^2 = 4$, $3^2 = 9 \equiv 4$ et $4^2 = 16 \equiv 1 \pmod 5$. Ainsi $n^2 \equiv 1$ ou $4 \pmod 5$ : $5$ ne divise pas $n^2$. Par contraposée, si $5 \mid n^2$, alors $5 \mid n$.
- E : « Si $9 \mid n^2$, alors $9 \mid n$ ». C'est faux : pour $n = 3$, $n^2 = 9$ est divisible par $9$, mais $n = 3$ ne l'est pas.

**Étape 3 — Rassembler les réponses.**
Les affirmations vraies sont B, C et D ; les affirmations A et E sont fausses (contre-exemples $n = 2$ et $n = 3$).

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $3 \mid n$, alors $9 \mid n^2$ », la proposition C : « Si $4 \mid n$, alors $8 \mid n^2$ » et la proposition D : « Si $5 \mid n^2$, alors $5 \mid n$ ».
`,
  "2nde-arithmetique-ex29": r`
**Étape 1 — Énoncer la relation entre PGCD et PPCM.**
Pour deux entiers strictement positifs $a$ et $b$, on a toujours
$$\operatorname{PGCD}(a\,;\,b) \times \operatorname{PPCM}(a\,;\,b) = a \times b.$$
Cette relation vient de la décomposition en facteurs premiers : pour chaque facteur premier, le PGCD prend le plus petit des deux exposants et le PPCM le plus grand, dont la somme est égale à la somme des deux exposants dans $a \times b$.

**Étape 2 — Remplacer par les données.**
Ici $\operatorname{PGCD}(a\,;\,b) = 12$, $\operatorname{PPCM}(a\,;\,b) = 180$ et $a = 36$. La relation donne
$$12 \times 180 = 36 \times b.$$

**Étape 3 — Calculer $b$.**
On a $12 \times 180 = 2160$, donc
$$b = \frac{12 \times 180}{36} = \frac{2160}{36} = 60.$$

**Étape 4 — Vérifier.**
On décompose : $36 = 2^2 \times 3^2$ et $60 = 2^2 \times 3 \times 5$. Alors
$$\operatorname{PGCD}(36\,;\,60) = 2^2 \times 3 = 12 \qquad\text{et}\qquad \operatorname{PPCM}(36\,;\,60) = 2^2 \times 3^2 \times 5 = 180.$$
Les deux conditions sont bien respectées.

> **Conclusion.** L'entier $b$ recherché vaut $\boxed{60}$.
`,
  "2nde-arithmetique-ex30": r`
**Étape 1 — Calculer les puissances successives de $3$ modulo $7$.**
$$3^1 \equiv 3, \quad 3^2 = 9 \equiv 2, \quad 3^3 \equiv 2 \times 3 = 6, \quad 3^4 \equiv 6 \times 3 = 18 \equiv 4 \pmod 7,$$
$$3^5 \equiv 4 \times 3 = 12 \equiv 5, \quad 3^6 \equiv 5 \times 3 = 15 \equiv 1 \pmod 7.$$
Le reste $1$ réapparaît au rang $6$ : la suite des restes $3, 2, 6, 4, 5, 1$ est périodique de période $6$.

**Étape 2 — Réduire l'exposant $100$ modulo $6$.**
Effectuons la division euclidienne de $100$ par $6$ :
$$100 = 6 \times 16 + 4.$$
Ainsi
$$3^{100} = 3^{6 \times 16 + 4} = (3^6)^{16} \times 3^4.$$
Comme $3^6 \equiv 1 \pmod 7$, on a $(3^6)^{16} \equiv 1^{16} = 1 \pmod 7$, donc
$$3^{100} \equiv 1 \times 3^4 = 81 \equiv 4 \pmod 7.$$

**Étape 3 — Identifier le reste et vérifier.**
Le reste de la division euclidienne de $3^{100}$ par $7$ est l'entier compris entre $0$ et $6$ congru à $4$ modulo $7$ : c'est $4$. On contrôle la division : $81 = 7 \times 11 + 4$, et $3^{100} \equiv 4 \equiv 81 = 3^4 \pmod 7$ est bien cohérent avec $100 \equiv 4 \pmod 6$.

> **Conclusion.** Le reste de la division euclidienne de $3^{100}$ par $7$ est $\boxed{4}$.
`,
};
