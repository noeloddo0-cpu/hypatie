const r = String.raw;

/**
 * Corrigés détaillés — chapitre `exp-arithmetique-bezout` (PGCD, Bézout, Gauss et nombres premiers).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "exp-arithmetique-bezout-ex1": r`
**Étape 1 — Poser la première division euclidienne.**
On cherche le PGCD de $154$ et $33$. On divise le plus grand nombre par le plus petit :
$$154 = 4 \times 33 + 22.$$
En effet $4 \times 33 = 132$ et $154 - 132 = 22$, avec bien $0 \le 22 < 33$.

**Étape 2 — Poursuivre l'algorithme d'Euclide.**
Le PGCD de $154$ et $33$ est égal au PGCD de $33$ et du reste $22$. On divise donc $33$ par $22$ :
$$33 = 1 \times 22 + 11,$$
puis on divise $22$ par $11$ :
$$22 = 2 \times 11 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Lire le dernier reste non nul et vérifier.**
Le dernier reste non nul est $11$, donc $\operatorname{PGCD}(154\,;\,33) = 11$. On le vérifie : $154 = 14 \times 11$ et $33 = 3 \times 11$, et $\operatorname{PGCD}(14\,;\,3) = 1$ (car $14 = 2 \times 7$ et $3$ est premier).

> **Conclusion.** Le PGCD de $154$ et $33$ est $\boxed{11}$.
`,
  "exp-arithmetique-bezout-ex2": r`
**Étape 1 — Déterminer le PGCD de $33$ et $154$ par l'algorithme d'Euclide.**
On écrit les divisions successives :
$$154 = 4 \times 33 + 22, \qquad 33 = 1 \times 22 + 11, \qquad 22 = 2 \times 11 + 0.$$
Le dernier reste non nul est $11$, donc $\operatorname{PGCD}(154\,;\,33) = 11$. L'équation $33u \equiv 11 \pmod{154}$ a donc des solutions.

**Étape 2 — Remonter l'algorithme pour obtenir une relation de Bézout.**
On exprime $11$ à partir des divisions :
$$11 = 33 - 22 = 33 - (154 - 4 \times 33) = 33 + 4 \times 33 - 154 = 5 \times 33 - 154.$$
Ainsi $33 \times 5 - 154 = 11$, c'est-à-dire $33 \times 5 \equiv 11 \pmod{154}$.

**Étape 3 — Identifier la solution et vérifier.**
L'entier $u = 5$ vérifie $0 < 5 < 154$ et $33 \times 5 = 165 = 154 + 11 \equiv 11 \pmod{154}$. En divisant la congruence par $11$, elle équivaut d'ailleurs à $3u \equiv 1 \pmod{14}$, soit $u \equiv 5 \pmod{14}$ : dans l'intervalle proposé, $5$ est la plus petite solution.

> **Conclusion.** L'entier demandé est $\boxed{5}$.
`,
  "exp-arithmetique-bezout-ex3": r`
**Étape 1 — Appliquer l'algorithme d'Euclide à $26$ et $7$.**
Pour trouver l'inverse de $7$ modulo $26$, on calcule le PGCD de $26$ et $7$ :
$$26 = 3 \times 7 + 5, \qquad 7 = 1 \times 5 + 2, \qquad 5 = 2 \times 2 + 1, \qquad 2 = 2 \times 1 + 0.$$
Le dernier reste non nul est $1$, donc $\operatorname{PGCD}(26\,;\,7) = 1$ : $7$ possède bien un inverse modulo $26$.

**Étape 2 — Remonter les divisions pour obtenir une relation de Bézout.**
On exprime $1$ successivement :
$$1 = 5 - 2 \times 2 = 5 - 2(7 - 5) = 3 \times 5 - 2 \times 7,$$
puis on remplace $5$ par $26 - 3 \times 7$ :
$$1 = 3(26 - 3 \times 7) - 2 \times 7 = 3 \times 26 - 11 \times 7.$$
On a donc $7 \times (-11) + 26 \times 3 = 1$, soit $7 \times (-11) \equiv 1 \pmod{26}$.

**Étape 3 — Ramener le coefficient dans l'intervalle demandé et vérifier.**
L'entier $-11$ n'est pas compris entre $0$ et $25$ ; on ajoute $26$ : $-11 + 26 = 15$. Donc $7 \times 15 \equiv 7 \times (-11) \equiv 1 \pmod{26}$. Vérification directe : $7 \times 15 = 105 = 4 \times 26 + 1$. L'inverse modulo $26$ est unique, puisque $\operatorname{PGCD}(7\,;\,26) = 1$.

> **Conclusion.** L'entier cherché est $\boxed{15}$.
`,
  "exp-arithmetique-bezout-ex4": r`
**Étape 1 — Étudier l'existence de solutions entières.**
L'équation $5x + 3y = 1$ est une équation diophantienne de la forme $ax + by = c$ avec $a = 5$, $b = 3$ et $c = 1$. Or $\operatorname{PGCD}(5\,;\,3) = 1$. D'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $5u + 3v = 1$ : l'équation admet donc bien des solutions entières. La proposition A est fausse, car $5$ et $3$ sont premiers entre eux.

**Étape 2 — Tester la proposition B.**
Prenons $x = -1$ et $y = 2$. Alors
$$5x + 3y = 5 \times (-1) + 3 \times 2 = -5 + 6 = 1.$$
Le couple $(-1\,;\,2)$ est donc une solution entière : la proposition B est vraie.

**Étape 3 — Éliminer les propositions C et D.**
- Proposition C : pour $x = 1$ et $y = 2$, on obtient $5 \times 1 + 3 \times 2 = 5 + 6 = 11 \neq 1$. Ce couple n'est pas solution.
- Proposition D : si $x = y$, l'équation devient $5x + 3x = 8x = 1$, ce qui donnerait $x = \frac{1}{8}$, qui n'est pas un entier. Il n'y a donc aucune solution avec $x = y$.
On peut d'ailleurs décrire toutes les solutions : si $(-1\,;\,2)$ est une solution particulière, alors $x = -1 + 3k$ et $y = 2 - 5k$ avec $k \in \mathbb{Z}$.

> **Conclusion.** La bonne réponse est la proposition B : « Oui, par exemple $x = -1$, $y = 2$. »
`,
  "exp-arithmetique-bezout-ex5": r`
**Étape 1 — Utiliser le petit théorème de Fermat.**
Le nombre $7$ est premier et $7$ ne divise pas $3$. D'après le petit théorème de Fermat, pour tout entier $a$ non divisible par $p$ (avec $p$ premier), on a $a^{p-1} \equiv 1 \pmod p$. Ici :
$$3^{6} \equiv 1 \pmod 7.$$
On peut le vérifier : $3^6 = 729 = 7 \times 104 + 1$.

**Étape 2 — Décomposer l'exposant $1000$ par $6$.**
On effectue la division euclidienne de $1000$ par $6$ :
$$1000 = 6 \times 166 + 4,$$
car $6 \times 166 = 996$ et $1000 - 996 = 4$. Ainsi
$$3^{1000} = 3^{6 \times 166 + 4} = \left(3^{6}\right)^{166} \times 3^{4}.$$

**Étape 3 — Réduire modulo $7$.**
Comme $3^6 \equiv 1 \pmod 7$, on a $(3^6)^{166} \equiv 1^{166} = 1 \pmod 7$. Donc
$$3^{1000} \equiv 1 \times 3^4 = 81 \pmod 7.$$
Or $81 = 7 \times 11 + 4$, donc $81 \equiv 4 \pmod 7$, et $0 \le 4 < 7$ : c'est bien le reste de la division euclidienne.

> **Conclusion.** Le reste de la division euclidienne de $3^{1000}$ par $7$ est $\boxed{4}$.
`,
  "exp-arithmetique-bezout-ex6": r`
**Étape 1 — Reconnaître le théorème de Gauss.**
Le théorème de Gauss s'énonce ainsi : si un entier $a$ divise le produit $bc$ et si $\operatorname{PGCD}(a\,;\,b) = 1$, alors $a$ divise $c$. C'est exactement l'hypothèse et la conclusion de la proposition A.

**Étape 2 — Justifier la proposition A.**
Sous les hypothèses $a \mid bc$ et $\operatorname{PGCD}(a\,;\,b) = 1$, il existe d'après Bézout des entiers $u$ et $v$ tels que $au + bv = 1$. En multipliant par $c$ :
$$acu + bcv = c.$$
Or $a$ divise $ac u$ et $a$ divise $bcv$ (puisque $a \mid bc$), donc $a$ divise leur somme $c$. La proposition A est donc vraie.

**Étape 3 — Éliminer les autres propositions par des contre-exemples.**
- Proposition B ($c \mid a$) : prenons $a = 2$, $b = 3$, $c = 6$. On a $2 \mid 3 \times 6 = 18$ et $\operatorname{PGCD}(2\,;\,3) = 1$, mais $6$ ne divise pas $2$. Fausse.
- Proposition C ($b \mid c$) : avec $a = 2$, $b = 3$, $c = 2$, on a $2 \mid 3 \times 2 = 6$ et $\operatorname{PGCD}(2\,;\,3) = 1$, mais $3$ ne divise pas $2$. Fausse.
- Proposition D ($a \mid b$) : avec $a = 2$, $b = 3$, $c = 2$, on a encore $2 \mid 6$ et $\operatorname{PGCD}(2\,;\,3) = 1$, mais $2$ ne divise pas $3$. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $a \mid c$ ».
`,
  "exp-arithmetique-bezout-ex7": r`
**Étape 1 — Écrire la première division euclidienne.**
On cherche le PGCD de $391$ et $299$. On divise $391$ par $299$ :
$$391 = 1 \times 299 + 92,$$
car $391 - 299 = 92$ et $0 \le 92 < 299$.

**Étape 2 — Poursuivre l'algorithme d'Euclide.**
On remplace le couple $(391\,;\,299)$ par $(299\,;\,92)$ :
$$299 = 3 \times 92 + 23,$$
en effet $3 \times 92 = 276$ et $299 - 276 = 23$. Puis on divise $92$ par $23$ :
$$92 = 4 \times 23 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Lire le dernier reste non nul et vérifier.**
Le dernier reste non nul est $23$, donc $\operatorname{PGCD}(391\,;\,299) = 23$. On vérifie que $23$ divise bien les deux nombres : $391 = 17 \times 23$ et $299 = 13 \times 23$. Comme $17$ et $13$ sont premiers entre eux, le PGCD est bien $23$.

> **Conclusion.** Le PGCD de $391$ et $299$ est $\boxed{23}$.
`,
  "exp-arithmetique-bezout-ex8": r`
**Étape 1 — Appliquer l'algorithme d'Euclide à $23$ et $17$.**
On cherche une relation de Bézout entre $17$ et $23$. On divise successivement :
$$23 = 1 \times 17 + 6, \qquad 17 = 2 \times 6 + 5, \qquad 6 = 1 \times 5 + 1, \qquad 5 = 5 \times 1 + 0.$$
Le dernier reste non nul est $1$, donc $\operatorname{PGCD}(17\,;\,23) = 1$ : l'équation $17u + 23v = 1$ admet des solutions entières.

**Étape 2 — Remonter l'algorithme pour trouver une solution particulière.**
On exprime $1$ en fonction des restes précédents :
$$1 = 6 - 5 = 6 - (17 - 2 \times 6) = 3 \times 6 - 17.$$
Puis on remplace $6$ par $23 - 17$ :
$$1 = 3(23 - 17) - 17 = 3 \times 23 - 4 \times 17.$$
Ainsi $17 \times (-4) + 23 \times 3 = 1$ : le couple $(u_0\,;\,v_0) = (-4\,;\,3)$ est une solution particulière.

**Étape 3 — Décrire toutes les solutions et chercher le plus petit $u$ naturel.**
Si $17u + 23v = 1$, alors en soustrayant $17 \times (-4) + 23 \times 3 = 1$ on obtient $17(u + 4) = 23(3 - v)$. Comme $\operatorname{PGCD}(17\,;\,23) = 1$, le théorème de Gauss donne $23 \mid (u + 4)$ : il existe $k \in \mathbb{Z}$ tel que $u = -4 + 23k$. Les valeurs de $u$ sont donc $-4, 19, 42, \dots$ : la plus petite valeur naturelle est obtenue pour $k = 1$, soit $u = 19$.

**Étape 4 — Vérifier la solution.**
Pour $u = 19$, on a $17 \times 19 = 323$, et $323 - 1 = 322 = 23 \times 14$, donc $v = -14$ convient :
$$17 \times 19 + 23 \times (-14) = 323 - 322 = 1.$$

> **Conclusion.** Le plus petit entier naturel $u$ convenant est $\boxed{19}$ (avec $v = -14$).
`,
  "exp-arithmetique-bezout-ex9": r`
**Étape 1 — Simplifier l'équation en divisant par $3$.**
L'équation $6x + 15y = 9$ est une équation diophantienne. Les trois coefficients $6$, $15$ et $9$ sont divisibles par $3$. En divisant les deux membres par $3$, on obtient une équation équivalente :
$$2x + 5y = 3.$$
En effet, $6x + 15y = 9 \iff 3(2x + 5y) = 9 \iff 2x + 5y = 3$.

**Étape 2 — Raisonner modulo $5$.**
Modulo $5$, le terme $5y$ est nul, donc l'équation devient
$$2x \equiv 3 \pmod 5.$$
Comme $2 \times 3 = 6 = 5 + 1 \equiv 1 \pmod 5$, l'inverse de $2$ modulo $5$ est $3$. En multipliant les deux membres par $3$ :
$$x \equiv 3 \times 3 = 9 \equiv 4 \pmod 5.$$
Les entiers $x$ solutions sont donc de la forme $x = 4 + 5k$ avec $k \in \mathbb{Z}$.

**Étape 3 — Trouver le plus petit entier naturel $x$ et le $y$ correspondant.**
Les valeurs naturelles possibles pour $x$ sont $4, 9, 14, \dots$ : la plus petite est $x = 4$. Reportons dans $2x + 5y = 3$ :
$$2 \times 4 + 5y = 3 \iff 8 + 5y = 3 \iff 5y = -5 \iff y = -1.$$
L'entier $y = -1$ est bien relatif.

**Étape 4 — Vérifier.**
On contrôle dans l'équation initiale :
$$6 \times 4 + 15 \times (-1) = 24 - 15 = 9.$$
Le couple $(4\,;\,-1)$ est donc solution, et $x = 4$ est bien le plus petit entier naturel possible.

> **Conclusion.** Le plus petit entier naturel $x$ solution est $\boxed{4}$ (avec $y = -1$).
`,
  "exp-arithmetique-bezout-ex10": r`
**Étape 1 — Utiliser le petit théorème de Fermat.**
Le nombre $101$ est premier (il n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, et $11^2 = 121 > 101$). De plus, $101$ ne divise pas $2$. D'après le petit théorème de Fermat :
$$2^{100} \equiv 1 \pmod{101}.$$

**Étape 2 — Décomposer l'exposant $2026$ par $100$.**
On écrit $2026 = 100 \times 20 + 26$, car $100 \times 20 = 2000$. Alors
$$2^{2026} = 2^{100 \times 20 + 26} = \left(2^{100}\right)^{20} \times 2^{26} \equiv 1^{20} \times 2^{26} = 2^{26} \pmod{101}.$$
Il reste donc à calculer $2^{26}$ modulo $101$.

**Étape 3 — Calculer $2^{26}$ par puissances successives.**
On a $2^{10} = 1024 = 101 \times 10 + 14$, donc $2^{10} \equiv 14 \pmod{101}$. En élevant au carré :
$$2^{20} \equiv 14^2 = 196 = 101 + 95 \equiv 95 \equiv -6 \pmod{101}.$$
Puis $2^6 = 64$, donc
$$2^{26} = 2^{20} \times 2^6 \equiv (-6) \times 64 = -384 \pmod{101}.$$
On ajoute un multiple de $101$ pour obtenir un reste positif : $-384 + 4 \times 101 = -384 + 404 = 20$.

**Étape 4 — Vérifier que le reste est dans le bon intervalle.**
On a $0 \le 20 < 101$, donc $20$ est bien le reste de la division euclidienne de $2^{2026}$ par $101$. Contrôle : $64 \times 95 = 6080 = 101 \times 60 + 20$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2026}$ par $101$ est $\boxed{20}$.
`,
  "exp-arithmetique-bezout-ex11": r`
**Étape 1 — Appliquer le théorème de Gauss.**
On suppose que $12$ divise $5n$. Or $5$ et $12$ sont premiers entre eux : en effet, $5$ est premier et ne divise pas $12 = 2^2 \times 3$, donc $\operatorname{PGCD}(5\,;\,12) = 1$. D'après le théorème de Gauss, si $12 \mid 5n$ et $\operatorname{PGCD}(12\,;\,5) = 1$, alors
$$12 \mid n.$$

**Étape 2 — Réciproque et caractérisation des solutions.**
Réciproquement, si $12 \mid n$, alors $12 \mid 5n$ (un multiple de $n$ est aussi un multiple de $12$). Les entiers $n$ cherchés sont donc exactement les multiples de $12$.

**Étape 3 — Les lister et les compter dans $[1\,;\,100]$.**
Les multiples de $12$ compris entre $1$ et $100$ sont :
$$12, \quad 24, \quad 36, \quad 48, \quad 60, \quad 72, \quad 84, \quad 96.$$
En effet, $12 \times 8 = 96 \le 100$ et $12 \times 9 = 108 > 100$. On peut aussi écrire $n = 12k$ avec $1 \le 12k \le 100$, ce qui donne $1 \le k \le \frac{100}{12} \approx 8{,}33$, donc $k \in \{1\,;\,2\,;\,\dots\,;\,8\}$.

**Étape 4 — Conclure.**
Il y a donc exactement $8$ entiers $n$ qui vérifient $1 \le n \le 100$ et $12 \mid 5n$.

> **Conclusion.** Il y a $\boxed{8}$ entiers $n$ vérifiant les deux conditions.
`,
  "exp-arithmetique-bezout-ex12": r`
**Étape 1 — Former une combinaison linéaire qui élimine $n$.**
Notons $a = 2n + 1$ et $b = 3n + 2$. Pour faire disparaître $n$, on multiplie le premier par $3$ et le second par $2$ :
$$3(2n + 1) = 6n + 3, \qquad 2(3n + 2) = 6n + 4.$$
En soustrayant :
$$2(3n + 2) - 3(2n + 1) = (6n + 4) - (6n + 3) = 1.$$

**Étape 2 — En déduire le PGCD.**
Soit $d = \operatorname{PGCD}(2n + 1\,;\,3n + 2)$. Alors $d$ divise $2n + 1$ et $3n + 2$, donc $d$ divise toute combinaison linéaire de ces nombres, en particulier
$$2(3n + 2) - 3(2n + 1) = 1.$$
Le seul diviseur positif de $1$ est $1$, donc $d = 1$. Ainsi $\operatorname{PGCD}(2n + 1\,;\,3n + 2) = 1$ pour tout entier naturel $n$ : les deux nombres sont premiers entre eux. C'est aussi une relation de Bézout $u(2n+1) + v(3n+2) = 1$ avec $u = -3$ et $v = 2$.

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : $1$. C'est la valeur que l'on vient de trouver, elle est correcte.
- Proposition B : $2$. Fausse : pour $n = 0$, $2n + 1 = 1$ et $3n + 2 = 2$, leur PGCD est $1$ et non $2$.
- Proposition C : $n$. Fausse : pour $n = 2$, les nombres sont $5$ et $8$, de PGCD $1$, différent de $n = 2$.
- Proposition D : $2n + 1$. Fausse : pour $n = 1$, les nombres sont $3$ et $5$ ; $2n + 1 = 3$ ne divise pas $5$, donc leur PGCD n'est pas $2n + 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».
`,
  "exp-arithmetique-bezout-ex13": r`
**Question 1 — Vérifier que $7 \times 8 - 11 \times 5 = 1$ et en déduire une solution de $7x + 11y = 1$.**

**Étape 1 — Effectuer le calcul.**
On a $7 \times 8 = 56$ et $11 \times 5 = 55$, donc
$$7 \times 8 - 11 \times 5 = 56 - 55 = 1.$$

**Étape 2 — En déduire une solution particulière.**
L'égalité précédente s'écrit aussi $7 \times 8 + 11 \times (-5) = 1$, car $-11 \times 5 = 11 \times (-5)$. Le couple $(x\,;\,y) = (8\,;\,-5)$ est donc une solution de l'équation $7x + 11y = 1$. Comme $\operatorname{PGCD}(7\,;\,11) = 1$ ($7$ et $11$ sont des nombres premiers distincts), c'est bien une relation de Bézout.

**Question 2 — En multipliant par $100$, donner une solution particulière de $(E)$.**

**Étape 1 — Multiplier l'égalité de Bézout par $100$.**
On multiplie $7 \times 8 + 11 \times (-5) = 1$ par $100$ :
$$7 \times (8 \times 100) + 11 \times (-5 \times 100) = 100,$$
c'est-à-dire
$$7 \times 800 + 11 \times (-500) = 100.$$

**Étape 2 — Identifier la solution.**
Le couple $(x_0\,;\,y_0) = (800\,;\,-500)$ vérifie donc l'équation $(E) : 7x + 11y = 100$. On peut le contrôler : $7 \times 800 = 5600$ et $11 \times 500 = 5500$, donc $5600 - 5500 = 100$.

**Question 3 — Déterminer toutes les solutions de $(E)$ sous la forme $x = 800 + 11k$ et $y = -500 - 7k$, avec $k \in \mathbb{Z}$.**

**Étape 1 — Soustraire l'égalité vérifiée par la solution particulière.**
Soit $(x\,;\,y)$ une solution de $(E)$. On a donc $7x + 11y = 100$, et d'autre part $7 \times 800 + 11 \times (-500) = 100$. En soustrayant membre à membre :
$$7(x - 800) + 11(y + 500) = 0,$$
soit
$$7(x - 800) = 11(-y - 500).$$

**Étape 2 — Appliquer le théorème de Gauss.**
Ainsi $11$ divise le produit $7(x - 800)$. Comme $\operatorname{PGCD}(11\,;\,7) = 1$, le théorème de Gauss donne $11 \mid (x - 800)$. Il existe donc $k \in \mathbb{Z}$ tel que
$$x - 800 = 11k, \qquad \text{soit} \qquad x = 800 + 11k.$$
En reportant dans $7(x - 800) = 11(-y - 500)$ :
$$7 \times 11k = 11(-y - 500).$$
En divisant par $11$ : $7k = -y - 500$, donc
$$y = -500 - 7k.$$

**Étape 3 — Vérifier la réciproque.**
Pour tout $k \in \mathbb{Z}$, le couple $(800 + 11k\,;\,-500 - 7k)$ est solution de $(E)$ :
$$7(800 + 11k) + 11(-500 - 7k) = 5600 + 77k - 5500 - 77k = 100.$$
Toutes les solutions de $(E)$ sont donc exactement $(800 + 11k\,;\,-500 - 7k)$ avec $k \in \mathbb{Z}$.

**Question 4 — Déterminer l'unique solution de $(E)$ en entiers naturels non nuls et donner $x + y$.**

**Étape 1 — Imposer $x > 0$.**
On a $x = 800 + 11k > 0$, donc $11k > -800$, soit $k > -\frac{800}{11} \approx -72{,}73$. Comme $k$ est entier, cela donne
$$k \ge -72.$$

**Étape 2 — Imposer $y > 0$.**
On a $y = -500 - 7k > 0$, donc $-7k > 500$, soit en divisant par $-7$ (qui change le sens de l'inégalité) $k < -\frac{500}{7} \approx -71{,}43$. Comme $k$ est entier, cela donne
$$k \le -72.$$

**Étape 3 — Déterminer $k$ et les valeurs de $x$ et $y$.**
Les deux conditions imposent $k \ge -72$ et $k \le -72$, donc la seule valeur possible est $k = -72$. Alors
$$x = 800 + 11 \times (-72) = 800 - 792 = 8,$$
$$y = -500 - 7 \times (-72) = -500 + 504 = 4.$$
Les deux entiers $8$ et $4$ sont bien naturels et non nuls. On vérifie : $7 \times 8 + 11 \times 4 = 56 + 44 = 100$.

**Étape 4 — Calculer $x + y$.**
L'unique solution en entiers naturels non nuls est $(8\,;\,4)$, donc
$$x + y = 8 + 4 = 12.$$

> **Conclusion.** L'unique solution en entiers naturels non nuls est $(x\,;\,y) = (8\,;\,4)$, et $x + y = \boxed{12}$.
`,
  "exp-arithmetique-bezout-ex14": r`
**Question 1 — Vérifier que $13 \times 4 - 17 \times 3 = 1$.**

**Étape 1 — Effectuer le calcul.**
On a $13 \times 4 = 52$ et $17 \times 3 = 51$, donc
$$13 \times 4 - 17 \times 3 = 52 - 51 = 1.$$

**Étape 2 — Interpréter comme relation de Bézout.**
Cette égalité s'écrit $13 \times 4 + 17 \times (-3) = 1$. Comme $13$ et $17$ sont des nombres premiers distincts, $\operatorname{PGCD}(13\,;\,17) = 1$ : on a bien une relation de Bézout, et le couple $(4\,;\,-3)$ est une solution de $13x + 17y = 1$.

**Question 2 — En déduire une solution particulière de $(E) : 13x + 17y = 200$.**

**Étape 1 — Multiplier la relation par $200$.**
En multipliant $13 \times 4 + 17 \times (-3) = 1$ par $200$, on obtient :
$$13 \times (4 \times 200) + 17 \times (-3 \times 200) = 200,$$
c'est-à-dire
$$13 \times 800 + 17 \times (-600) = 200.$$

**Étape 2 — Lire la solution particulière.**
Le couple $(x_0\,;\,y_0) = (800\,;\,-600)$ est donc une solution particulière de $(E)$. Vérification : $13 \times 800 = 10400$ et $17 \times 600 = 10200$, donc $10400 - 10200 = 200$.

**Question 3 — Déterminer toutes les solutions $(x\,;\,y) = (x_0 + 17k\,;\,y_0 - 13k)$ avec $k \in \mathbb{Z}$, en précisant $x_0$ et $y_0$.**

**Étape 1 — Soustraire l'égalité vérifiée par la solution particulière.**
Soit $(x\,;\,y)$ une solution de $(E)$. On a $13x + 17y = 200$ et $13 \times 800 + 17 \times (-600) = 200$. En soustrayant :
$$13(x - 800) + 17(y + 600) = 0,$$
d'où
$$13(x - 800) = 17(-y - 600).$$

**Étape 2 — Utiliser le théorème de Gauss.**
Ainsi $17$ divise le produit $13(x - 800)$. Or $\operatorname{PGCD}(17\,;\,13) = 1$, donc d'après le théorème de Gauss, $17 \mid (x - 800)$. Il existe donc $k \in \mathbb{Z}$ tel que
$$x - 800 = 17k, \qquad \text{soit} \qquad x = 800 + 17k.$$
En reportant dans $13(x - 800) = 17(-y - 600)$ :
$$13 \times 17k = 17(-y - 600).$$
En divisant par $17$ : $13k = -y - 600$, d'où
$$y = -600 - 13k.$$

**Étape 3 — Vérifier la réciproque.**
Pour tout $k \in \mathbb{Z}$,
$$13(800 + 17k) + 17(-600 - 13k) = 10400 + 221k - 10200 - 221k = 200.$$
Ainsi $x_0 = 800$ et $y_0 = -600$, et toutes les solutions de $(E)$ sont $(800 + 17k\,;\,-600 - 13k)$ avec $k \in \mathbb{Z}$.

**Question 4 — Déterminer l'unique solution de $(E)$ en entiers naturels non nuls, puis donner $x + y$.**

**Étape 1 — Imposer $x > 0$.**
On a $800 + 17k > 0$, donc $17k > -800$, soit $k > -\frac{800}{17} \approx -47{,}06$. Comme $k$ est entier :
$$k \ge -47.$$

**Étape 2 — Imposer $y > 0$.**
On a $-600 - 13k > 0$, donc $-13k > 600$, soit en divisant par $-13$ (qui change le sens de l'inégalité) $k < -\frac{600}{13} \approx -46{,}15$. Comme $k$ est entier :
$$k \le -47.$$

**Étape 3 — Déterminer $k$, puis $x$ et $y$.**
Les deux conditions donnent $k \ge -47$ et $k \le -47$, donc $k = -47$ est la seule valeur possible. Alors
$$x = 800 + 17 \times (-47) = 800 - 799 = 1,$$
$$y = -600 - 13 \times (-47) = -600 + 611 = 11.$$
Les entiers $1$ et $11$ sont bien naturels et non nuls. On vérifie :
$$13 \times 1 + 17 \times 11 = 13 + 187 = 200.$$
L'unique solution en entiers naturels non nuls est donc $(1\,;\,11)$.

**Étape 4 — Calculer $x + y$.**
On obtient $x + y = 1 + 11 = 12$.

> **Conclusion.** L'unique solution en entiers naturels non nuls est $(x\,;\,y) = (1\,;\,11)$, et $x + y = \boxed{12}$.
`,
  "exp-arithmetique-bezout-ex15": r`
**Étape 1 — Décomposer $84$ et $126$ en produit de facteurs premiers.**
Pour $84$ : $84 = 4 \times 21 = 2^2 \times 3 \times 7$.
Pour $126$ : $126 = 2 \times 63 = 2 \times 9 \times 7 = 2 \times 3^2 \times 7$.
Ainsi
$$84 = 2^2 \times 3 \times 7, \qquad 126 = 2 \times 3^2 \times 7.$$

**Étape 2 — Appliquer la règle du PGCD.**
Le PGCD de deux entiers est le produit des facteurs premiers présents dans les deux décompositions, chacun affecté du plus petit exposant :
$$\operatorname{PGCD}(84\,;\,126) = 2^{\min(2\,;\,1)} \times 3^{\min(1\,;\,2)} \times 7^{\min(1\,;\,1)} = 2^1 \times 3^1 \times 7^1 = 2 \times 3 \times 7 = 42.$$
On vérifie que $84 = 2 \times 42$ et $126 = 3 \times 42$, et que $2$ et $3$ sont premiers entre eux : le PGCD est bien $42$.

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : $6$. C'est un diviseur commun ($84 = 14 \times 6$, $126 = 21 \times 6$), mais $6 < 42$ : ce n'est pas le plus grand.
- Proposition B : $14$. C'est aussi un diviseur commun ($84 = 6 \times 14$, $126 = 9 \times 14$), mais $42 = 3 \times 14$ est plus grand.
- Proposition C : $21$. De même, $84 = 4 \times 21$ et $126 = 6 \times 21$, mais $42 = 2 \times 21$ est plus grand.
- Proposition D : $42$. C'est le plus grand diviseur commun : la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition D : « $42$ ».
`,
  "exp-arithmetique-bezout-ex16": r`
**Étape 1 — Poser la première division euclidienne.**
On cherche le PGCD de $231$ et $165$. On divise le plus grand par le plus petit :
$$231 = 1 \times 165 + 66,$$
car $231 - 165 = 66$ et $0 \le 66 < 165$.

**Étape 2 — Poursuivre l'algorithme d'Euclide.**
On divise maintenant $165$ par le reste $66$ :
$$165 = 2 \times 66 + 33,$$
car $2 \times 66 = 132$ et $165 - 132 = 33$. Puis on divise $66$ par $33$ :
$$66 = 2 \times 33 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Lire le dernier reste non nul et vérifier.**
Le dernier reste non nul est $33$, donc $\operatorname{PGCD}(231\,;\,165) = 33$. On contrôle : $231 = 7 \times 33$ et $165 = 5 \times 33$ ; comme $7$ et $5$ sont premiers entre eux, le PGCD est bien $33$.

> **Conclusion.** Le PGCD de $231$ et $165$ est $\boxed{33}$.
`,
  "exp-arithmetique-bezout-ex17": r`
**Étape 1 — Calculer le PGCD de $12$ et $18$.**
On applique l'algorithme d'Euclide :
$$18 = 1 \times 12 + 6, \qquad 12 = 2 \times 6 + 0.$$
Le dernier reste non nul est $6$, donc $\operatorname{PGCD}(12\,;\,18) = 6$.

**Étape 2 — Utiliser la relation entre PGCD et PPCM.**
Pour deux entiers strictement positifs $a$ et $b$, on a toujours
$$\operatorname{PGCD}(a\,;\,b) \times \operatorname{PPCM}(a\,;\,b) = a \times b.$$
Ici :
$$\operatorname{PPCM}(12\,;\,18) = \frac{12 \times 18}{\operatorname{PGCD}(12\,;\,18)} = \frac{216}{6} = 36.$$

**Étape 3 — Vérifier par les décompositions en facteurs premiers.**
On a $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$. Le PPCM est le produit des facteurs premiers communs ou non, affectés du plus grand exposant :
$$\operatorname{PPCM}(12\,;\,18) = 2^2 \times 3^2 = 4 \times 9 = 36.$$
On vérifie enfin que $36 = 3 \times 12 = 2 \times 18$ est bien un multiple commun, et que $6 \times 36 = 216 = 12 \times 18$.

> **Conclusion.** Le PPCM de $12$ et $18$ est $\boxed{36}$.
`,
  "exp-arithmetique-bezout-ex18": r`
**Étape 1 — Rappeler la définition du PGCD.**
Le PGCD de deux entiers naturels non nuls $a$ et $b$ est le plus grand de leurs diviseurs communs. Dire que $\operatorname{PGCD}(a\,;\,b) = 1$ signifie donc que le seul diviseur positif commun à $a$ et $b$ est $1$.

**Étape 2 — Donner le vocabulaire.**
On dit alors que les deux entiers $a$ et $b$ sont **premiers entre eux** (ou coprimes). Cette notion ne signifie pas que $a$ et $b$ sont premiers séparément : par exemple $14 = 2 \times 7$ et $15 = 3 \times 5$ ne sont pas premiers, mais ils n'ont aucun facteur premier en commun, donc $\operatorname{PGCD}(14\,;\,15) = 1$ : ils sont premiers entre eux. En revanche, $12$ et $18$ ne sont pas premiers entre eux, car $\operatorname{PGCD}(12\,;\,18) = 6$.

**Étape 3 — Relier au théorème de Bézout.**
D'après le théorème de Bézout, deux entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers relatifs $u$ et $v$ tels que $au + bv = 1$. Par exemple, $15 - 14 = 1$, donc $1 \times 15 + (-1) \times 14 = 1$.

> **Conclusion.** Deux entiers naturels non nuls dont le PGCD est égal à $1$ sont dits **premiers entre eux**.
`,
  "exp-arithmetique-bezout-ex19": r`
**Étape 1 — Rappeler le critère de primalité.**
Un entier $n \ge 2$ est premier s'il n'a aucun diviseur positif autre que $1$ et $n$. Pour montrer que $n$ est premier, il suffit de vérifier qu'aucun nombre premier $p \le \sqrt{n}$ ne le divise. Pour montrer qu'il ne l'est pas, il suffit d'exhiber une factorisation non triviale.

**Étape 2 — Tester chacun des cinq nombres.**
- $21 = 3 \times 7$ : $21$ est composé, donc la proposition A est fausse.
- $29$ : on a $5^2 = 25 \le 29 < 36 = 6^2$, donc il suffit de tester $2$, $3$ et $5$. $29$ est impair, la somme de ses chiffres $2 + 9 = 11$ n'est pas multiple de $3$, et $29$ ne se termine ni par $0$ ni par $5$. Donc $29$ est premier : la proposition B est vraie.
- $37$ : on a $6^2 = 36 \le 37 < 49 = 7^2$, donc il suffit de tester $2$, $3$ et $5$. $37$ est impair, $3 + 7 = 10$ n'est pas multiple de $3$, et $37$ ne se termine ni par $0$ ni par $5$. Donc $37$ est premier : la proposition C est vraie.
- $51$ : la somme des chiffres $5 + 1 = 6$ est multiple de $3$, donc $51 = 3 \times 17$ : $51$ est composé, la proposition D est fausse.
- $91$ : on a $9^2 = 81 \le 91 < 100 = 10^2$, il faut donc tester $2$, $3$, $5$ et $7$. $91$ n'est divisible ni par $2$, ni par $3$, ni par $5$, mais $91 = 7 \times 13$ : $91$ est composé, la proposition E est fausse.

**Étape 3 — Conclure.**
Parmi les cinq nombres, seuls $29$ et $37$ sont premiers.

> **Conclusion.** Les nombres premiers sont $29$ et $37$ : les bonnes réponses sont la proposition B : « $29$ » et la proposition C : « $37$ ».
`,
  "exp-arithmetique-bezout-ex20": r`
**Étape 1 — Réduire $35$ modulo $18$.**
On effectue la division euclidienne de $35$ par $18$ :
$$35 = 1 \times 18 + 17 = 2 \times 18 - 1.$$
Donc $35 \equiv -1 \pmod{18}$.

**Étape 2 — Résoudre la congruence.**
La congruence $35u \equiv 1 \pmod{18}$ devient
$$-u \equiv 1 \pmod{18},$$
soit en multipliant par $-1$ :
$$u \equiv -1 \equiv 17 \pmod{18}.$$
L'unique solution comprise entre $0$ et $17$ est donc $u = 17$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Vérification : $35 \times 17 = 595 = 18 \times 33 + 1$, donc $35 \times 17 \equiv 1 \pmod{18}$.
- Proposition A ($u = 1$) : $35 \times 1 = 35 = 18 \times 1 + 17 \equiv 17 \not\equiv 1 \pmod{18}$.
- Proposition B ($u = 7$) : $35 \times 7 = 245 = 18 \times 13 + 11 \equiv 11 \not\equiv 1 \pmod{18}$.
- Proposition C ($u = 11$) : $35 \times 11 = 385 = 18 \times 21 + 7 \equiv 7 \not\equiv 1 \pmod{18}$.
- Proposition D ($u = 17$) : c'est la solution trouvée.

> **Conclusion.** La bonne réponse est la proposition D : « $17$ ».
`,
  "exp-arithmetique-bezout-ex21": r`
**Étape 1 — Appliquer le petit théorème de Fermat.**
Le nombre $13$ est premier et $13$ ne divise pas $2$. D'après le petit théorème de Fermat,
$$2^{12} \equiv 1 \pmod{13}.$$
On peut le vérifier : $2^{12} = 4096$ et $4096 = 13 \times 315 + 1$.

**Étape 2 — Ramener l'exposant modulo $12$.**
On écrit $14 = 12 + 2$, donc
$$2^{14} = 2^{12} \times 2^2 \equiv 1 \times 4 = 4 \pmod{13}.$$
Comme $0 \le 4 < 13$, le reste de la division euclidienne de $2^{14}$ par $13$ est $4$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Calcul direct : $2^{14} = 16384 = 13 \times 1260 + 4$. Les puissances de $2$ modulo $13$ autour de l'exposant $14$ donnent successivement $2^{12} \equiv 1$, $2^{13} \equiv 2$, $2^{14} \equiv 4$ et $2^{15} \equiv 8$. Ainsi :
- la proposition A ($1$) correspond à $2^{12}$, pas à $2^{14}$ ;
- la proposition B ($2$) correspond à $2^{13}$ ;
- la proposition D ($8$) correspond à $2^{15}$ ;
- seule la proposition C ($4$) est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».
`,
  "exp-arithmetique-bezout-ex22": r`
**Étape 1 — Écrire la première division euclidienne.**
On cherche le PGCD de $1078$ et $112$. On divise le plus grand par le plus petit :
$$1078 = 9 \times 112 + 70,$$
car $9 \times 112 = 1008$ et $1078 - 1008 = 70$, avec $0 \le 70 < 112$.

**Étape 2 — Poursuivre l'algorithme d'Euclide.**
On divise successivement :
$$112 = 1 \times 70 + 42,$$
$$70 = 1 \times 42 + 28,$$
$$42 = 1 \times 28 + 14,$$
$$28 = 2 \times 14 + 0.$$
Le reste est nul : l'algorithme s'arrête.

**Étape 3 — Lire le dernier reste non nul et vérifier.**
Le dernier reste non nul est $14$, donc $\operatorname{PGCD}(1078\,;\,112) = 14$. On vérifie : $1078 = 77 \times 14$ et $112 = 8 \times 14$. Or $77 = 7 \times 11$ et $8 = 2^3$ n'ont aucun facteur premier commun, donc $\operatorname{PGCD}(77\,;\,8) = 1$ et le PGCD de $1078$ et $112$ est bien $14$.

> **Conclusion.** Le PGCD de $1078$ et $112$ est $\boxed{14}$.
`,
  "exp-arithmetique-bezout-ex23": r`
**Étape 1 — Trouver une solution par l'algorithme d'Euclide.**
On cherche l'inverse de $5$ modulo $17$. Les divisions euclidiennes donnent :
$$17 = 3 \times 5 + 2, \qquad 5 = 2 \times 2 + 1, \qquad 2 = 2 \times 1 + 0.$$
En remontant :
$$1 = 5 - 2 \times 2 = 5 - 2(17 - 3 \times 5) = 7 \times 5 - 2 \times 17.$$
Ainsi $5 \times 7 \equiv 1 \pmod{17}$ : la valeur $u = 7$ convient.

**Étape 2 — Vérifier et situer $u$ dans l'intervalle demandé.**
On a $5 \times 7 = 35 = 2 \times 17 + 1$, donc $5u \equiv 1 \pmod{17}$ pour $u = 7$. De plus $1 \le 7 \le 16$, donc $u = 7$ est bien dans l'intervalle $[1\,;\,16]$.

**Étape 3 — Justifier l'unicité.**
Si deux entiers $u$ et $u'$ de $[1\,;\,16]$ vérifiaient $5u \equiv 5u' \equiv 1 \pmod{17}$, alors $17 \mid 5(u - u')$. Comme $\operatorname{PGCD}(17\,;\,5) = 1$, le théorème de Gauss donne $17 \mid (u - u')$. Or $|u - u'| \le 15 < 17$, donc $u - u' = 0$, soit $u = u'$. La solution $u = 7$ est donc l'unique solution dans cet intervalle.

> **Conclusion.** L'entier cherché est $\boxed{7}$.
`,
  "exp-arithmetique-bezout-ex24": r`
**Étape 1 — Raisonner modulo $14$.**
L'équation $9x + 14y = 3$ donne, modulo $14$, puisque $14y \equiv 0 \pmod{14}$ :
$$9x \equiv 3 \pmod{14}.$$
Toute solution entière $(x\,;\,y)$ fournit donc un entier $x$ vérifiant cette congruence ; réciproquement, si $9x \equiv 3 \pmod{14}$, alors $9x - 3$ est divisible par $14$ et il existe un entier $y$ tel que $9x + 14y = 3$.

**Étape 2 — Trouver l'inverse de $9$ modulo $14$.**
On calcule $9 \times 11 = 99 = 7 \times 14 + 1$, donc $9 \times 11 \equiv 1 \pmod{14}$ : l'inverse de $9$ modulo $14$ est $11$. En multipliant les deux membres de $9x \equiv 3 \pmod{14}$ par $11$ :
$$x \equiv 11 \times 3 = 33 \equiv 5 \pmod{14},$$
car $33 = 2 \times 14 + 5$. Les entiers $x$ solutions sont donc ceux de la forme $x = 5 + 14k$ avec $k \in \mathbb{Z}$.

**Étape 3 — Trouver le plus petit $x$ naturel et le $y$ correspondant.**
Les valeurs naturelles de $x$ sont $5, 19, 33, \dots$ : le plus petit entier naturel solution est $x = 5$. Cherchons $y$ :
$$9 \times 5 + 14y = 3 \iff 45 + 14y = 3 \iff 14y = -42 \iff y = -3.$$
L'entier $y = -3$ est bien relatif.

**Étape 4 — Vérifier.**
On contrôle : $9 \times 5 + 14 \times (-3) = 45 - 42 = 3$. Le couple $(5\,;\,-3)$ est bien solution, avec $x = 5$ plus petit entier naturel possible.

> **Conclusion.** Le plus petit entier naturel $x$ solution est $\boxed{5}$ (avec $y = -3$).
`,
  "exp-arithmetique-bezout-ex25": r`
**Étape 1 — Chercher l'inverse de $7$ modulo $10$.**
On veut multiplier la congruence $7x \equiv 3 \pmod{10}$ par l'inverse de $7$ modulo $10$. Or
$$7 \times 3 = 21 = 2 \times 10 + 1 \equiv 1 \pmod{10}.$$
Donc $3$ est l'inverse de $7$ modulo $10$.

**Étape 2 — Multiplier les deux membres par $3$.**
Comme $3$ est inversible modulo $10$, la congruence $7x \equiv 3 \pmod{10}$ est équivalente à
$$3 \times 7x \equiv 3 \times 3 \pmod{10},$$
c'est-à-dire
$$21x \equiv 9 \pmod{10},$$
soit, puisque $21 \equiv 1 \pmod{10}$ :
$$x \equiv 9 \pmod{10}.$$

**Étape 3 — Décrire toutes les solutions.**
Dire que $x \equiv 9 \pmod{10}$ signifie que $x - 9$ est un multiple de $10$ : il existe $n \in \mathbb{Z}$ tel que $x = 9 + 10n$. Les solutions sont donc tous les entiers de la forme $9 + 10n$ où $n$ parcourt $\mathbb{Z}$.

**Étape 4 — Vérifier.**
Pour $x = 9 + 10n$, on a
$$7x = 7(9 + 10n) = 63 + 70n = 3 + 6 \times 10 + 7 \times 10n \equiv 3 \pmod{10}.$$
Donc tout entier de cette forme convient, et ce sont les seuls d'après l'équivalence établie.

> **Conclusion.** Les solutions sont les entiers $x = 9 + 10n$ avec $n \in \mathbb{Z}$, soit $\boxed{9+10n}$.
`,
  "exp-arithmetique-bezout-ex26": r`
**Étape 1 — Utiliser le petit théorème de Fermat.**
Le nombre $17$ est premier et $17$ ne divise pas $3$. D'après le petit théorème de Fermat :
$$3^{16} \equiv 1 \pmod{17}.$$
En effet, pour tout $a$ non divisible par un nombre premier $p$, on a $a^{p-1} \equiv 1 \pmod p$.

**Étape 2 — Décomposer l'exposant $2027$ par $16$.**
On effectue la division euclidienne de $2027$ par $16$ :
$$2027 = 16 \times 126 + 11,$$
car $16 \times 126 = 2016$ et $2027 - 2016 = 11$. Par conséquent,
$$3^{2027} = \left(3^{16}\right)^{126} \times 3^{11} \equiv 1^{126} \times 3^{11} = 3^{11} \pmod{17}.$$

**Étape 3 — Calculer $3^{11}$ par puissances successives.**
On calcule modulo $17$ :
$$3^2 = 9, \qquad 3^4 = 81 = 17 \times 4 + 13 \equiv 13,$$
$$3^8 = \left(3^4\right)^2 \equiv 13^2 = 169 = 17 \times 9 + 16 \equiv -1 \pmod{17}.$$
Ensuite $11 = 8 + 2 + 1$, donc
$$3^{11} = 3^8 \times 3^2 \times 3 \equiv (-1) \times 9 \times 3 = -27 \pmod{17}.$$
On ajoute $2 \times 17 = 34$ : $-27 + 34 = 7$. Comme $0 \le 7 < 17$, le reste est $7$.

**Étape 4 — Vérifier et éliminer les autres propositions.**
Contrôle direct : $3^{11} = 177147$ et $17 \times 10420 = 177140$, donc $3^{11} = 17 \times 10420 + 7$. Parmi les propositions :
- A ($3$) correspondrait à un exposant congru à $1$ modulo $16$ ($3^{17} \equiv 3$), pas à $11$ ;
- B ($7$) est le reste obtenu ;
- C ($9$) correspondrait à $3^2$, d'exposant congru à $2$ modulo $16$ ;
- D ($12$) ne correspond pas au reste calculé, qui est $7$.
Le reste d'une division euclidienne par $17$ étant unique et compris entre $0$ et $16$, seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».
`,
  "exp-arithmetique-bezout-ex27": r`
**Étape 1 — Examiner l'affirmation A.**
« Si $a \mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a \mid c$. » C'est exactement l'énoncé du théorème de Gauss. L'affirmation A est donc vraie.

**Étape 2 — Démontrer l'affirmation B.**
On suppose $\operatorname{PGCD}(a,b)=1$ et $\operatorname{PGCD}(a,c)=1$. D'après le théorème de Bézout, il existe des entiers $u,v,s,t$ tels que
$$au + bv = 1 \qquad \text{et} \qquad as + ct = 1.$$
En multipliant ces deux égalités membre à membre :
$$(au + bv)(as + ct) = 1,$$
soit
$$a(aus + uct + bvs) + bc(vt) = 1.$$
On a donc une relation de Bézout entre $a$ et $bc$ : $\operatorname{PGCD}(a,bc) = 1$. L'affirmation B est vraie.

**Étape 3 — Réfuter l'affirmation C.**
L'affirmation « si $a \mid bc$, alors $a \mid b$ ou $a \mid c$ » est fausse en général : l'hypothèse $\operatorname{PGCD}(a,b)=1$ du théorème de Gauss manque. Prenons $a = 6$, $b = 4$ et $c = 3$. Alors $bc = 12$ et $6 \mid 12$, mais $6$ ne divise ni $4$ ni $3$. L'affirmation C est fausse.

**Étape 4 — Justifier l'affirmation D.**
« Si $\operatorname{PGCD}(a,b)=d$, alors il existe des entiers $u,v$ tels que $au+bv=d$. » C'est le théorème de Bézout sous sa forme générale : si $d = \operatorname{PGCD}(a,b)$, alors $d$ s'écrit comme combinaison linéaire entière de $a$ et $b$. On peut le voir en écrivant $a = da'$, $b = db'$ avec $\operatorname{PGCD}(a',b')=1$ : il existe $u,v$ avec $a'u + b'v = 1$, et en multipliant par $d$ on obtient $au + bv = d$. L'affirmation D est vraie.

**Étape 5 — Réfuter l'affirmation E.**
L'affirmation « si $\operatorname{PGCD}(a,b)=1$, alors $\operatorname{PGCD}(a+b,ab)=ab$ » est fausse. En réalité, lorsque $\operatorname{PGCD}(a,b)=1$, on a $\operatorname{PGCD}(a+b,ab)=1$. En effet, si un nombre premier $p$ divisait $a+b$ et $ab$, il diviserait $a$ ou $b$ (car $p$ est premier). S'il divise $a$, comme il divise $a+b$, il divise aussi $(a+b)-a = b$, ce qui contredit $\operatorname{PGCD}(a,b)=1$. Contre-exemple simple : $a = 2$, $b = 3$, alors $a+b = 5$, $ab = 6$ et $\operatorname{PGCD}(5,6)=1 \neq 6$. L'affirmation E est fausse.

> **Conclusion.** Les affirmations vraies sont la proposition A : « Si $a \mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a \mid c$. », la proposition B : « Si $\operatorname{PGCD}(a,b)=1$ et $\operatorname{PGCD}(a,c)=1$, alors $\operatorname{PGCD}(a,bc)=1$. » et la proposition D : « Si $\operatorname{PGCD}(a,b)=d$, alors il existe des entiers $u,v$ tels que $au+bv=d$. ».
`,
  "exp-arithmetique-bezout-ex28": r`
**Étape 1 — Utiliser le petit théorème de Fermat.**
Le nombre $17$ est premier et $17$ ne divise pas $5$. D'après le petit théorème de Fermat :
$$5^{16} \equiv 1 \pmod{17}.$$

**Étape 2 — Réduire l'exposant modulo $16$.**
On divise $2026$ par $16$ :
$$2026 = 16 \times 126 + 10,$$
car $16 \times 126 = 2016$ et $2026 - 2016 = 10$. Ainsi
$$5^{2026} = \left(5^{16}\right)^{126} \times 5^{10} \equiv 1^{126} \times 5^{10} = 5^{10} \pmod{17}.$$

**Étape 3 — Calculer $5^{10}$ par puissances successives.**
Modulo $17$ :
$$5^2 = 25 = 17 + 8 \equiv 8,$$
$$5^4 \equiv 8^2 = 64 = 17 \times 3 + 13 \equiv 13,$$
$$5^8 \equiv 13^2 = 169 = 17 \times 9 + 16 \equiv -1.$$
Ensuite $10 = 8 + 2$, donc
$$5^{10} = 5^8 \times 5^2 \equiv (-1) \times 8 = -8 \pmod{17}.$$
Or $-8 + 17 = 9$, donc $5^{10} \equiv 9 \pmod{17}$.

**Étape 4 — Vérifier.**
Comme $0 \le 9 < 17$, le reste est bien $9$. On peut contrôler autrement : $5^5 = 3125 = 17 \times 183 + 14$, donc $5^{10} \equiv 14^2 = 196 = 17 \times 11 + 9 \equiv 9 \pmod{17}$.

> **Conclusion.** Le reste de la division euclidienne de $5^{2026}$ par $17$ est $\boxed{9}$.
`,
  "exp-arithmetique-bezout-ex29": r`
**Étape 1 — Exploiter les hypothèses sur $p$.**
$p$ est un nombre premier strictement supérieur à $3$. En particulier, $p$ est impair (le seul nombre premier pair est $2$) et $p$ n'est pas divisible par $3$ (le seul nombre premier divisible par $3$ est $3$).

**Étape 2 — Montrer que $p^2 \equiv 1 \pmod 8$.**
Comme $p$ est impair, il s'écrit $p = 2k + 1$ avec $k \in \mathbb{N}$. Alors
$$p^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1.$$
Parmi les deux entiers consécutifs $k$ et $k + 1$, l'un est pair : leur produit $k(k + 1)$ est divisible par $2$. Il existe donc un entier $m$ tel que $k(k + 1) = 2m$, d'où
$$p^2 = 4 \times 2m + 1 = 8m + 1.$$
Ainsi $p^2 \equiv 1 \pmod 8$, c'est-à-dire que $8$ divise $p^2 - 1$.

**Étape 3 — Montrer que $p^2 \equiv 1 \pmod 3$.**
Comme $p$ n'est pas divisible par $3$, son reste modulo $3$ vaut $1$ ou $2$, c'est-à-dire $p \equiv 1$ ou $p \equiv -1 \pmod 3$. Dans les deux cas, en élevant au carré :
$$p^2 \equiv 1 \pmod 3.$$
Donc $3$ divise $p^2 - 1$.

**Étape 4 — Combiner avec le théorème de Gauss.**
L'entier $p^2 - 1$ est divisible par $8$ et par $3$. Or $\operatorname{PGCD}(3\,;\,8) = 1$. D'après le théorème de Gauss (ou la conséquence du cours pour des diviseurs premiers entre eux), $24 = 3 \times 8$ divise $p^2 - 1$. Ainsi
$$p^2 \equiv 1 \pmod{24}.$$
Comme $0 \le 1 < 24$, le reste de la division euclidienne de $p^2$ par $24$ est $1$.

**Étape 5 — Vérifier sur des exemples.**
Pour $p = 5$ : $p^2 = 25 = 24 + 1$. Pour $p = 7$ : $p^2 = 49 = 2 \times 24 + 1$. Pour $p = 11$ : $p^2 = 121 = 5 \times 24 + 1$. Le reste est bien toujours $1$.

> **Conclusion.** Le reste de la division euclidienne de $p^2$ par $24$ est $\boxed{1}$.
`,
};
