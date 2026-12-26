const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-suites` (Suites numériques).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-suites-ex1": r`
**Étape 1 — Identifier la nature de la suite et ses données.**
$(u_n)$ est une suite arithmétique : chaque terme s'obtient en ajoutant la même raison $r$ au terme précédent, soit $u_{n+1} = u_n + r$ pour tout $n$. Ici, le premier terme est $u_0 = 5$ et la raison vaut $r = 3$.

**Étape 2 — Utiliser la formule du terme général.**
Pour passer de l'indice $0$ à l'indice $n$, on effectue $n$ additions de la raison $r$, donc :
$$u_n = u_0 + n \times r.$$
Cette formule est valable pour tout entier naturel $n$.

**Étape 3 — Calculer $u_{12}$.**
En remplaçant $n$ par $12$, $u_0$ par $5$ et $r$ par $3$ :
$$u_{12} = u_0 + 12 \times r = 5 + 12 \times 3 = 5 + 36 = 41.$$

**Étape 4 — Vérification.**
On peut passer par un terme intermédiaire : $u_5 = 5 + 5 \times 3 = 20$, puis $u_{12} = u_5 + (12 - 5) \times 3 = 20 + 7 \times 3 = 20 + 21 = 41$. On retrouve bien le même résultat.

> **Conclusion.** Le terme de rang $12$ est $u_{12} = \boxed{41}$.
`,
  "1re-suites-ex2": r`
**Étape 1 — Traduire la définition d'une suite géométrique.**
$(v_n)$ est géométrique de raison $q$ : chaque terme s'obtient en multipliant le terme précédent par $q$, c'est-à-dire $v_{n+1} = q \times v_n$ pour tout $n$. On en déduit, comme pour les puissances, que
$$v_n = v_0 \times q^n.$$

**Étape 2 — Traduire l'information $v_3 = 54$.**
Pour $n = 3$ :
$$v_3 = v_0 \times q^3 = 2 \times q^3.$$
L'énoncé donne $v_3 = 54$, donc $2q^3 = 54$.

**Étape 3 — Isoler $q^3$ puis déterminer $q$.**
On divise les deux membres par $2$ :
$$q^3 = \frac{54}{2} = 27.$$
Or $3^3 = 3 \times 3 \times 3 = 27$, donc $q = 3$. C'est la seule solution réelle de l'équation $q^3 = 27$, car l'élévation au cube est strictement croissante sur $\mathbb{R}$ ; la condition « $q$ positive » est donc satisfaite.

**Étape 4 — Vérification.**
Avec $q = 3$ et $v_0 = 2$ : $v_1 = 2 \times 3 = 6$, $v_2 = 6 \times 3 = 18$ et $v_3 = 18 \times 3 = 54$. On retrouve bien la valeur de l'énoncé.

> **Conclusion.** La raison de la suite est $q = \boxed{3}$.
`,
  "1re-suites-ex3": r`
**Étape 1 — Reconnaître une suite arithmétique.**
La somme $1 + 3 + 5 + \dots + 99$ additionne les nombres impairs successifs. Le premier terme est $1$, chaque terme s'obtient en ajoutant $2$ au précédent et le dernier terme est $99$ : c'est la somme de termes consécutifs d'une suite arithmétique de raison $r = 2$.

**Étape 2 — Déterminer le nombre de termes.**
Le terme de rang $n$ (en partant de $n = 0$) vaut $1 + 2n$. Le dernier terme vérifie donc $1 + 2n = 99$, soit $2n = 98$ et $n = 49$. Les indices vont de $0$ à $49$, ce qui fait bien $50$ termes. On peut aussi compter directement : $\frac{99 - 1}{2} + 1 = 49 + 1 = 50$.

**Étape 3 — Appliquer la formule de la somme.**
La somme de termes consécutifs d'une suite arithmétique vaut :
$$S = (\text{nombre de termes}) \times \frac{\text{premier terme} + \text{dernier terme}}{2}.$$
Ici :
$$S = 50 \times \frac{1 + 99}{2} = 50 \times \frac{100}{2} = 50 \times 50 = 2500.$$

**Étape 4 — Vérification par un autre raisonnement.**
En regroupant les termes deux par deux (le premier avec le dernier, le deuxième avec l'avant-dernier, etc.) : $1 + 99 = 100$, $3 + 97 = 100$, et ainsi de suite. Il y a $25$ paires de ce type, donc $S = 25 \times 100 = 2500$. On retrouve le résultat classique : la somme des $n$ premiers nombres impairs vaut $n^2$, ici $50^2 = 2500$.

> **Conclusion.** La somme vaut $1 + 3 + 5 + \dots + 99 = \boxed{2500}$.
`,
  "1re-suites-ex4": r`
**Étape 1 — Rappeler la définition d'une suite géométrique.**
Une suite $(u_n)$ est géométrique lorsqu'il existe un réel $q$ constant tel que $u_{n+1} = q \times u_n$ pour tout $n$. En pratique, quand les termes sont non nuls, on calcule le quotient $\frac{u_{n+1}}{u_n}$ : il doit être le même pour tout $n$.

**Étape 2 — Étudier la proposition B.**
Pour $u_n = 3 \times 2^n$ :
$$\frac{u_{n+1}}{u_n} = \frac{3 \times 2^{n+1}}{3 \times 2^n} = 2^{n+1-n} = 2.$$
Le quotient est constant, égal à $2$ : la suite est géométrique de raison $2$ (et de premier terme $u_0 = 3$). La proposition B est vraie.

**Étape 3 — Éliminer la proposition A.**
Pour $u_n = n^2$ : $u_0 = 0$, $u_1 = 1$, $u_2 = 4$ et $u_3 = 9$. Si la suite était géométrique de raison $q$, on aurait $u_1 = q \times u_0 = 0$, ce qui contredit $u_1 = 1$. De plus $\frac{u_2}{u_1} = 4$ alors que $\frac{u_3}{u_2} = \frac{9}{4} \neq 4$. La proposition A est fausse.

**Étape 4 — Éliminer la proposition C.**
Pour $u_n = 2n+3$ : $u_0 = 3$, $u_1 = 5$, $u_2 = 7$. On a $\frac{u_1}{u_0} = \frac{5}{3}$ et $\frac{u_2}{u_1} = \frac{7}{5}$ ; ces quotients diffèrent puisque $5 \times 5 = 25$ et $3 \times 7 = 21$. La suite est en fait arithmétique de raison $2$. La proposition C est fausse.

**Étape 5 — Éliminer la proposition D.**
Pour $u_n = \frac{1}{n+1}$ : $u_0 = 1$, $u_1 = \frac{1}{2}$, $u_2 = \frac{1}{3}$. Les quotients valent $\frac{u_1}{u_0} = \frac{1}{2}$ puis $\frac{u_2}{u_1} = \frac{2}{3} \neq \frac{1}{2}$. Plus généralement $\frac{u_{n+1}}{u_n} = \frac{n+1}{n+2}$, qui dépend de $n$. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n = 3 \times 2^n$ ».
`,
  "1re-suites-ex5": r`
**Étape 1 — Modéliser l'évolution du capital.**
Notons $C_n$ la valeur du capital, en euros, après $n$ années, avec $C_0 = 2000$. Augmenter de $4\,\%$ revient à multiplier par $1 + \frac{4}{100} = 1{,}04$. Chaque année, le capital est donc multiplié par $1{,}04$ :
$$C_{n+1} = 1{,}04 \times C_n.$$
La suite $(C_n)$ est géométrique de raison $q = 1{,}04$.

**Étape 2 — Écrire le terme général.**
Pour une suite géométrique de premier terme $C_0$ et de raison $q$ :
$$C_n = C_0 \times q^n = 2000 \times 1{,}04^n.$$
Ici $n$ est le nombre d'années écoulées.

**Étape 3 — Calculer le capital après $2$ ans.**
$$C_2 = 2000 \times 1{,}04^2 = 2000 \times 1{,}0816 = 2163{,}2.$$
En effet, $1{,}04^2 = 1{,}04 \times 1{,}04 = 1{,}0816$.

**Étape 4 — Vérification année par année.**
Première année : $C_1 = 2000 \times 1{,}04 = 2080$ euros (les intérêts sont de $80$ euros). Deuxième année : $C_2 = 2080 \times 1{,}04 = 2163{,}2$ euros (les intérêts sont de $83{,}20$ euros). On retrouve bien le même résultat.

> **Conclusion.** Après $2$ ans, le capital vaut $\boxed{2163{,}2}$ euros.
`,
  "1re-suites-ex6": r`
**Étape 1 — Reconnaître une suite géométrique.**
La somme $1 + 2 + 4 + 8 + \dots + 2^{10}$ additionne les puissances de $2$ de $2^0$ à $2^{10}$. Chaque terme s'obtient en multipliant le précédent par $2$ : c'est la somme de termes consécutifs d'une suite géométrique de premier terme $u_0 = 1$ et de raison $q = 2$.

**Étape 2 — Compter les termes.**
Les indices vont de $0$ à $10$, soit $10 - 0 + 1 = 11$ termes. On peut vérifier le décompte : $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, et le dernier terme est $2^{10}$.

**Étape 3 — Appliquer la formule de la somme.**
Pour une suite géométrique de raison $q \neq 1$, la somme de $N$ termes consécutifs à partir du premier terme $u_0$ vaut :
$$S = u_0 \times \frac{1 - q^{N}}{1 - q}.$$
Ici $u_0 = 1$, $q = 2$ et $N = 11$ :
$$S = 1 \times \frac{1 - 2^{11}}{1 - 2} = \frac{1 - 2048}{-1} = 2048 - 1 = 2047.$$

**Étape 4 — Vérification sur un cas plus petit.**
La même formule pour $1 + 2 + 4 + 8 + 16$ (soit $5$ termes) donne $\frac{1 - 2^5}{1 - 2} = 31$, et en effet $1 + 2 + 4 + 8 + 16 = 31$. Le mécanisme est bien compris, et $2^{10} = 1024$ est vérifié ($2^{11} = 2 \times 1024 = 2048$).

> **Conclusion.** La somme vaut $1 + 2 + 4 + \dots + 2^{10} = \boxed{2047}$.
`,
  "1re-suites-ex7": r`
**Étape 1 — Se ramener au signe de la différence.**
Pour connaître le sens de variation d'une suite, on étudie le signe de $u_{n+1} - u_n$ : si cette différence est strictement négative pour tout $n$, la suite est strictement décroissante. Ici $u_n = \frac{1}{2^n} = \left(\frac{1}{2}\right)^n$ pour $n \ge 0$.

**Étape 2 — Calculer $u_{n+1} - u_n$.**
On met au même dénominateur $2^{n+1}$, en remarquant que $2^{n+1} = 2 \times 2^n$ :
$$u_{n+1} - u_n = \frac{1}{2^{n+1}} - \frac{1}{2^n} = \frac{1}{2^{n+1}} - \frac{2}{2^{n+1}} = \frac{1 - 2}{2^{n+1}} = -\frac{1}{2^{n+1}}.$$

**Étape 3 — Étudier le signe.**
Pour tout entier $n \ge 0$, $2^{n+1} > 0$, donc $-\frac{1}{2^{n+1}} < 0$. Ainsi $u_{n+1} < u_n$ pour tout $n \ge 0$ : la suite est strictement décroissante. Autre point de vue : $u_{n+1} = \frac{1}{2} u_n$, avec $u_n > 0$ et $0 < \frac{1}{2} < 1$, donc les termes diminuent.

**Étape 4 — Éliminer les autres propositions.**
- A est fausse : $u_0 = 1$ et $u_1 = \frac{1}{2}$, donc $u_1 < u_0$ ; la suite n'est pas croissante.
- C est fausse : $u_1 = \frac{1}{2} \neq 1 = u_0$, la suite n'est pas constante.
- D est fausse : la suite est monotone, puisqu'elle est décroissante.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est décroissante. »
`,
  "1re-suites-ex8": r`
**Étape 1 — Identifier les données.**
$(u_n)$ est une suite arithmétique de premier terme $u_0 = 2$ et de raison $r = 5$. Chaque terme s'obtient en ajoutant $5$ au précédent : $u_{n+1} = u_n + 5$.

**Étape 2 — Appliquer la formule du terme général.**
Pour une suite arithmétique de premier terme $u_0$ et de raison $r$, on a $u_n = u_0 + n \times r$ pour tout entier naturel $n$ (il y a $n$ pas de raison entre l'indice $0$ et l'indice $n$).

**Étape 3 — Calculer $u_{10}$.**
$$u_{10} = u_0 + 10 \times r = 2 + 10 \times 5 = 2 + 50 = 52.$$

**Étape 4 — Vérification par un terme intermédiaire.**
On calcule $u_5 = 2 + 5 \times 5 = 27$. Il y a $5$ pas entre $u_5$ et $u_{10}$, donc $u_{10} = u_5 + 5 \times 5 = 27 + 25 = 52$. Le résultat est confirmé.

> **Conclusion.** Le terme de rang $10$ est $u_{10} = \boxed{52}$.
`,
  "1re-suites-ex9": r`
**Étape 1 — Traduire la définition d'une suite arithmétique.**
$(u_n)$ est arithmétique de raison $r$ : pour tout entier naturel $n$, $u_{n+1} = u_n + r$. Ainsi, pour passer de l'indice $0$ à l'indice $5$, on ajoute $5$ fois la raison $r$ :
$$u_5 = u_0 + 5r.$$
Le nombre de pas de raison est bien $5 - 0 = 5$.

**Étape 2 — Remplacer par les valeurs connues.**
L'énoncé donne $u_0 = 3$ et $u_5 = 33$ :
$$33 = 3 + 5r.$$

**Étape 3 — Résoudre l'équation.**
On retranche $3$ aux deux membres :
$$5r = 33 - 3 = 30,$$
puis on divise par $5$ :
$$r = \frac{30}{5} = 6.$$

**Étape 4 — Vérification.**
En partant de $u_0 = 3$ et en ajoutant $6$ à chaque étape : $u_1 = 9$, $u_2 = 15$, $u_3 = 21$, $u_4 = 27$, $u_5 = 33$. On retrouve bien la valeur donnée par l'énoncé.

> **Conclusion.** La raison de la suite est $r = \boxed{6}$.
`,
  "1re-suites-ex10": r`
**Étape 1 — Identifier la structure de la somme.**
Les termes $u_1, u_2, \dots, u_7$ sont des termes consécutifs d'une suite arithmétique. La somme comporte les termes d'indices $1$ à $7$, soit $7 - 1 + 1 = 7$ termes. Le premier terme de la somme est $u_1 = 4$ et le dernier est $u_7 = 22$.

**Étape 2 — Appliquer la formule de la somme.**
La somme de termes consécutifs d'une suite arithmétique vaut :
$$S = (\text{nombre de termes}) \times \frac{\text{premier terme} + \text{dernier terme}}{2}.$$
Ici :
$$S = 7 \times \frac{u_1 + u_7}{2} = 7 \times \frac{4 + 22}{2} = 7 \times \frac{26}{2} = 7 \times 13 = 91.$$

**Étape 3 — Vérification par le calcul de la raison.**
On a $u_7 = u_1 + (7 - 1)r$, soit $22 = 4 + 6r$, donc $6r = 18$ et $r = 3$. Les termes sont alors $4$, $7$, $10$, $13$, $16$, $19$, $22$. Leur somme vaut $4 + 7 + 10 + 13 + 16 + 19 + 22 = 91$. Le résultat est confirmé.

> **Conclusion.** La somme vaut $u_1 + u_2 + \dots + u_7 = \boxed{91}$.
`,
  "1re-suites-ex11": r`
**Étape 1 — Comprendre la relation de récurrence.**
La suite est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = u_n + 2n$. Pour calculer un terme, on ajoute au terme précédent $2n$, où $n$ est l'indice du terme de départ.

**Étape 2 — Calculer les termes successifs jusqu'à $u_5$.**
- Pour $n = 0$ : $u_1 = u_0 + 2 \times 0 = 1 + 0 = 1$.
- Pour $n = 1$ : $u_2 = u_1 + 2 \times 1 = 1 + 2 = 3$.
- Pour $n = 2$ : $u_3 = u_2 + 2 \times 2 = 3 + 4 = 7$.
- Pour $n = 3$ : $u_4 = u_3 + 2 \times 3 = 7 + 6 = 13$.
- Pour $n = 4$ : $u_5 = u_4 + 2 \times 4 = 13 + 8 = 21$.

**Étape 3 — Vérification par la formule générale.**
En ajoutant les égalités $u_{k+1} - u_k = 2k$ pour $k$ allant de $0$ à $n-1$, les termes intermédiaires se compensent :
$$u_n = u_0 + 2(0 + 1 + \dots + (n-1)) = 1 + 2 \times \frac{n(n-1)}{2} = 1 + n(n-1).$$
Pour $n = 5$ : $u_5 = 1 + 5 \times 4 = 1 + 20 = 21$. Le résultat est confirmé.

> **Conclusion.** On a $u_5 = \boxed{21}$.
`,
  "1re-suites-ex12": r`
**Étape 1 — Identifier la somme à calculer.**
$(u_n)$ est géométrique de premier terme $u_0 = 16$ et de raison $q = \frac{1}{2}$. La somme $u_0 + u_1 + \dots + u_5$ comporte les termes d'indices $0$ à $5$, soit $5 - 0 + 1 = 6$ termes.

**Étape 2 — Écrire la formule de la somme.**
Pour une suite géométrique de raison $q \neq 1$, la somme de $N$ termes consécutifs à partir du premier terme $u_0$ vaut :
$$S = u_0 \times \frac{1 - q^N}{1 - q}.$$
Ici $N = 6$, $u_0 = 16$ et $q = \frac{1}{2}$.

**Étape 3 — Effectuer le calcul.**
On a $q^6 = \left(\frac{1}{2}\right)^6 = \frac{1}{64}$ et $1 - q = \frac{1}{2}$, donc :
$$S = 16 \times \frac{1 - \frac{1}{64}}{\frac{1}{2}} = 16 \times 2 \times \frac{63}{64} = 32 \times \frac{63}{64} = \frac{63}{2} = 31{,}5.$$
En effet, $1 - \frac{1}{64} = \frac{63}{64}$ et diviser par $\frac{1}{2}$ revient à multiplier par $2$.

**Étape 4 — Vérification terme par terme.**
Les termes sont $u_0 = 16$, $u_1 = 8$, $u_2 = 4$, $u_3 = 2$, $u_4 = 1$ et $u_5 = \frac{1}{2} = 0{,}5$. Leur somme vaut $16 + 8 + 4 + 2 + 1 + 0{,}5 = 31{,}5$. On retrouve bien $\frac{63}{2}$.

> **Conclusion.** La somme vaut $u_0 + u_1 + \dots + u_5 = \boxed{\dfrac{63}{2}} = 31{,}5$.
`,
  "1re-suites-ex13": r`
**Étape 1 — Chercher le point fixe de la relation.**
L'idée est de trouver un réel $\ell$ tel que $\ell = 3\ell - 4$, pour faire apparaître une suite géométrique en décalant les termes. On résout :
$$\ell = 3\ell - 4 \iff 2\ell = 4 \iff \ell = 2.$$
On pose alors $v_n = u_n - 2$ pour tout entier naturel $n$.

**Étape 2 — Montrer que $(v_n)$ est géométrique.**
Pour tout $n$ :
$$v_{n+1} = u_{n+1} - 2 = (3u_n - 4) - 2 = 3u_n - 6 = 3(u_n - 2) = 3v_n.$$
La suite $(v_n)$ est donc géométrique de raison $3$. Son premier terme est $v_0 = u_0 - 2 = 5 - 2 = 3$.

**Étape 3 — Exprimer $v_n$ puis $u_n$ en fonction de $n$.**
Pour une suite géométrique : $v_n = v_0 \times 3^n = 3 \times 3^n = 3^{n+1}$. Comme $u_n = v_n + 2$, on obtient :
$$u_n = 3^{n+1} + 2.$$

**Étape 4 — Résoudre $u_n = 245$.**
$$3^{n+1} + 2 = 245 \iff 3^{n+1} = 243.$$
Or $3^5 = 3 \times 3 \times 3 \times 3 \times 3 = 243$, donc $n + 1 = 5$, c'est-à-dire $n = 4$. L'unicité vient de ce que les puissances de $3$ sont strictement croissantes : $3^1 = 3$, $3^2 = 9$, $3^3 = 27$, $3^4 = 81$, $3^5 = 243$.

**Étape 5 — Vérification.**
En calculant les termes : $u_1 = 3 \times 5 - 4 = 11$, $u_2 = 3 \times 11 - 4 = 29$, $u_3 = 3 \times 29 - 4 = 83$, $u_4 = 3 \times 83 - 4 = 245$. On retrouve bien $u_4 = 245$.

> **Conclusion.** L'entier recherché est $n = \boxed{4}$.
`,
  "1re-suites-ex14": r`
**Question 1 — Calculer $u_1$, $u_2$ et $u_3$.**

**Étape 1 — Calculer $u_1$.**
La relation $u_{n+1} = 2u_n + 3$ est valable pour tout entier naturel $n$. Pour $n = 0$ :
$$u_1 = 2u_0 + 3 = 2 \times 1 + 3 = 5.$$

**Étape 2 — Calculer $u_2$ puis $u_3$.**
Pour $n = 1$ : $u_2 = 2u_1 + 3 = 2 \times 5 + 3 = 13$.
Pour $n = 2$ : $u_3 = 2u_2 + 3 = 2 \times 13 + 3 = 29$.
On a donc $u_1 = 5$, $u_2 = 13$ et $u_3 = 29$.

**Question 2 — Déterminer $\ell$.**

**Étape 1 — Résoudre l'équation $\ell = 2\ell + 3$.**
On regroupe les $\ell$ dans le membre de gauche :
$$\ell = 2\ell + 3 \iff \ell - 2\ell = 3 \iff -\ell = 3 \iff \ell = -3.$$
Le réel cherché est donc $\ell = -3$.

**Question 3 — Montrer que $(v_n)$ est géométrique, préciser raison et premier terme, exprimer $v_n$.**

**Étape 1 — Montrer la relation $v_{n+1} = 2v_n$.**
Avec $\ell = -3$, on a $v_n = u_n - \ell = u_n + 3$. Pour tout entier naturel $n$ :
$$v_{n+1} = u_{n+1} + 3 = (2u_n + 3) + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n.$$
La suite $(v_n)$ est donc géométrique de raison $2$.

**Étape 2 — Préciser le premier terme et le terme général.**
Le premier terme est $v_0 = u_0 + 3 = 1 + 3 = 4$. Ainsi :
$$v_n = v_0 \times 2^n = 4 \times 2^n = 2^2 \times 2^n = 2^{n+2}.$$

**Question 4 — Exprimer $u_n$ en fonction de $n$, puis calculer $u_{10}$.**

**Étape 1 — Exprimer $u_n$.**
Comme $v_n = u_n + 3$, on a $u_n = v_n - 3$, donc :
$$u_n = 4 \times 2^n - 3 \qquad \left(\text{soit } u_n = 2^{n+2} - 3\right).$$

**Étape 2 — Calculer $u_{10}$.**
On sait que $2^{10} = 1024$, donc :
$$u_{10} = 4 \times 2^{10} - 3 = 4 \times 1024 - 3 = 4096 - 3 = 4093.$$

**Étape 3 — Vérification.**
La formule redonne les premiers termes : pour $n = 3$, $u_3 = 4 \times 2^3 - 3 = 32 - 3 = 29$, ce qui correspond au calcul direct. De plus, $2u_n + 3 = 2(4 \times 2^n - 3) + 3 = 4 \times 2^{n+1} - 6 + 3 = 4 \times 2^{n+1} - 3 = u_{n+1}$, ce qui confirme la formule.

> **Conclusion.** On a $u_n = 4 \times 2^n - 3$ et, en particulier, $u_{10} = \boxed{4093}$.
`,
  "1re-suites-ex15": r`
**Question 1 — Calculer $S_{10}$ et $S_{100}$.**

**Étape 1 — Calculer $S_{10}$ par regroupement.**
On écrit $S_{10} = 1 + 2 + \dots + 10$ et on associe les termes deux à deux : $1 + 10 = 11$, $2 + 9 = 11$, $3 + 8 = 11$, $4 + 7 = 11$ et $5 + 6 = 11$. On obtient $5$ paires de somme $11$ :
$$S_{10} = 5 \times 11 = 55.$$

**Étape 2 — Calculer $S_{100}$ de la même façon.**
On associe $1$ avec $100$, $2$ avec $99$, etc. Chaque paire vaut $101$ : en effet, le $k$-ième terme $k$ s'associe au terme $101 - k$ et $k + (101 - k) = 101$. Les $100$ termes forment $50$ paires :
$$S_{100} = 50 \times 101 = 5050.$$

**Question 2 — Montrer que $S_n = \frac{n(n+1)}{2}$.**

**Étape 1 — Écrire $S_n$ dans les deux ordres.**
$$S_n = 1 + 2 + \dots + (n-1) + n,$$
$$S_n = n + (n-1) + \dots + 2 + 1.$$

**Étape 2 — Additionner les deux égalités terme à terme.**
En colonne, le $k$-ième terme de la première somme ($k$) et le $k$-ième terme de la seconde ($n + 1 - k$) ont pour somme $k + (n + 1 - k) = n + 1$. Il y a $n$ colonnes, donc :
$$2S_n = n(n+1), \qquad\text{d'où}\qquad S_n = \frac{n(n+1)}{2}.$$

**Question 3 — Justifier que $(S_n)$ est strictement croissante.**

**Étape 1 — Calculer la différence $S_{n+1} - S_n$.**
Par définition, $S_{n+1} = 1 + 2 + \dots + n + (n+1) = S_n + (n+1)$. Donc, pour tout entier $n \ge 1$ :
$$S_{n+1} - S_n = n + 1.$$
Comme $n + 1 > 0$, on a $S_{n+1} > S_n$ pour tout $n \ge 1$ : la suite $(S_n)$ est strictement croissante.

**Question 4 — Déterminer l'entier $n$ tel que $S_n = 210$.**

**Étape 1 — Transformer l'équation.**
$$S_n = 210 \iff \frac{n(n+1)}{2} = 210 \iff n(n+1) = 420 \iff n^2 + n - 420 = 0.$$

**Étape 2 — Résoudre l'équation du second degré.**
Le discriminant vaut :
$$\Delta = 1^2 - 4 \times 1 \times (-420) = 1 + 1680 = 1681 = 41^2.$$
Les deux racines sont :
$$n_1 = \frac{-1 - 41}{2} = -21 \qquad\text{et}\qquad n_2 = \frac{-1 + 41}{2} = 20.$$

**Étape 3 — Retenir la solution valable et vérifier.**
L'entier $n$ doit être un entier naturel non nul, donc $n \ge 1$ : la racine $-21$ est rejetée et la seule solution est $n = 20$. On vérifie : $S_{20} = \frac{20 \times 21}{2} = 10 \times 21 = 210$. De plus, la stricte croissance de $(S_n)$ assure l'unicité de cette solution.

> **Conclusion.** L'entier recherché est $n = \boxed{20}$.
`,
  "1re-suites-ex16": r`
**Étape 1 — Rappeler le critère pour une suite arithmétique.**
Une suite $(u_n)$ est arithmétique si la différence $u_{n+1} - u_n$ est constante, égale à un réel $r$ indépendant de $n$ (la raison). Il faut donc calculer cette différence pour $u_n = 3n - 7$.

**Étape 2 — Calculer $u_{n+1} - u_n$.**
Pour tout entier naturel $n$ :
$$u_{n+1} - u_n = \bigl(3(n+1) - 7\bigr) - (3n - 7) = 3n + 3 - 7 - 3n + 7 = 3.$$
La différence est constante, égale à $3$, indépendante de $n$. La suite $(u_n)$ est donc arithmétique de raison $3$. Son premier terme est $u_0 = 3 \times 0 - 7 = -7$.

**Étape 3 — Examiner les propositions.**
- La proposition A est vraie : la suite est arithmétique de raison $3$.
- La proposition B est fausse : $-7$ est le premier terme $u_0$, pas la raison. D'ailleurs $u_1 - u_0 = -4 - (-7) = 3 \neq -7$.
- Les propositions C et D sont fausses. Vérifions que la suite n'est pas géométrique : $u_0 = -7$, $u_1 = -4$, $u_2 = -1$. Les quotients valent $\frac{u_1}{u_0} = \frac{4}{7}$ et $\frac{u_2}{u_1} = \frac{1}{4}$ ; ils sont différents, donc la suite n'est pas géométrique. Elle est bien arithmétique, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est arithmétique de raison 3 ».
`,
  "1re-suites-ex17": r`
**Étape 1 — Réécrire le terme général sous la forme $c \times q^n$.**
On utilise la règle des puissances $2^{n+1} = 2 \times 2^n$. Ainsi, pour tout entier naturel $n$ :
$$u_n = \frac{2^{n+1}}{3} = \frac{2 \times 2^n}{3} = \frac{2}{3} \times 2^n.$$
C'est de la forme $c \times q^n$ avec $c = \frac{2}{3}$ et $q = 2$ : la suite est donc géométrique de raison $2$ et de premier terme $u_0 = \frac{2}{3}$.

**Étape 2 — Contrôler avec le quotient de deux termes consécutifs.**
Pour tout entier naturel $n$ :
$$\frac{u_{n+1}}{u_n} = \frac{2^{n+2}/3}{2^{n+1}/3} = \frac{2^{n+2}}{2^{n+1}} = 2^{(n+2)-(n+1)} = 2^1 = 2.$$
Tous les termes sont strictement positifs, donc non nuls, et le quotient est constant, égal à $2$. La proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
- B et C sont fausses : $\frac{2}{3}$ est le premier terme, pas la raison. En effet $u_1 = \frac{4}{3}$, donc $\frac{u_1}{u_0} = \frac{4/3}{2/3} = 2$, et non $\frac{2}{3}$ (ni $\frac{1}{3}$).
- D est fausse : $u_1 - u_0 = \frac{4}{3} - \frac{2}{3} = \frac{2}{3}$, mais $u_2 - u_1 = \frac{8}{3} - \frac{4}{3} = \frac{4}{3} \neq \frac{2}{3}$. La différence n'est pas constante, la suite n'est pas arithmétique.

> **Conclusion.** La bonne réponse est la proposition A : « Géométrique de raison $2$ ».
`,
  "1re-suites-ex18": r`
**Étape 1 — Calculer le dernier terme de la somme.**
La suite est arithmétique de premier terme $u_0 = -4$ et de raison $r = 5$, donc $u_n = u_0 + n \times r$. Pour $n = 9$ :
$$u_9 = u_0 + 9 \times r = -4 + 9 \times 5 = -4 + 45 = 41.$$

**Étape 2 — Compter les termes et appliquer la formule de la somme.**
La somme $S = u_0 + u_1 + \dots + u_9$ comporte les termes d'indices $0$ à $9$, soit $9 - 0 + 1 = 10$ termes. La somme de termes consécutifs d'une suite arithmétique vaut :
$$S = (\text{nombre de termes}) \times \frac{\text{premier terme} + \text{dernier terme}}{2}.$$
Donc :
$$S = 10 \times \frac{u_0 + u_9}{2} = 10 \times \frac{-4 + 41}{2} = 10 \times \frac{37}{2} = 5 \times 37 = 185.$$
La proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
- B ($205$) : c'est $10 \times \frac{0 + 41}{2}$, on a oublié le premier terme $u_0 = -4$ dans la moyenne.
- C ($370$) : c'est $10 \times (-4 + 41) = 10 \times 37$, on a oublié de diviser par $2$.
- D ($165$) : c'est $10 \times \frac{-4 + 37}{2} = 5 \times 33$, obtenu avec un dernier terme erroné ($37$ au lieu de $41$).
La proposition D est fausse, et la proposition A est la seule correcte.

**Étape 4 — Vérification en listant les termes.**
Les termes sont $-4$, $1$, $6$, $11$, $16$, $21$, $26$, $31$, $36$, $41$. En les regroupant en paires : $(-4 + 41) = 37$, $(1 + 36) = 37$, $(6 + 31) = 37$, $(11 + 26) = 37$, $(16 + 21) = 37$. On obtient bien $5 \times 37 = 185$.

> **Conclusion.** La bonne réponse est la proposition A : « $185$ ».
`,
  "1re-suites-ex19": r`
**Étape 1 — Exprimer $u_{n+1}$ en fonction de $3^n$.**
Par définition de la suite, pour tout entier naturel $n$ :
$$u_{n+1} = \frac{3^{n+1} - 1}{2} = \frac{3 \times 3^n - 1}{2}.$$

**Étape 2 — Exprimer $3^n$ en fonction de $u_n$.**
On a $u_n = \frac{3^n - 1}{2}$, donc $2u_n = 3^n - 1$, c'est-à-dire $3^n = 2u_n + 1$.

**Étape 3 — Remplacer dans l'expression de $u_{n+1}$.**
$$u_{n+1} = \frac{3(2u_n + 1) - 1}{2} = \frac{6u_n + 3 - 1}{2} = \frac{6u_n + 2}{2} = 3u_n + 1.$$
La proposition A est donc vraie.

**Étape 4 — Éliminer les autres propositions par un contre-exemple.**
Les premiers termes se calculent directement : $u_0 = \frac{1 - 1}{2} = 0$, $u_1 = \frac{3 - 1}{2} = 1$, $u_2 = \frac{9 - 1}{2} = 4$ et $u_3 = \frac{27 - 1}{2} = 13$.
- Proposition B : $3u_1 = 3 \neq 4 = u_2$, donc fausse.
- Proposition C : $3u_1 - 1 = 2 \neq 4 = u_2$, donc fausse.
- Proposition D : $2u_1 + 1 = 3 \neq 4 = u_2$, donc fausse.
La proposition A est bien vérifiée : $3u_0 + 1 = 1 = u_1$, $3u_1 + 1 = 4 = u_2$ et $3u_2 + 1 = 13 = u_3$.

> **Conclusion.** La bonne réponse est la proposition A : « $u_{n+1} = 3u_n + 1$ ».
`,
  "1re-suites-ex20": r`
**Étape 1 — Rappeler le critère.**
Une suite est géométrique lorsque son terme général s'écrit $c \times q^n$ avec $c$ et $q$ constants, ou, ce qui est équivalent, lorsque tous les termes sont non nuls et que le quotient $\frac{u_{n+1}}{u_n}$ est constant. Examinons chaque proposition.

**Étape 2 — La proposition A.**
$u_n = 5 \times 2^n$ est de la forme $c \times q^n$ avec $c = 5$ et $q = 2$. Le quotient $\frac{u_{n+1}}{u_n} = \frac{5 \times 2^{n+1}}{5 \times 2^n} = 2$ est constant : $(u_n)$ est géométrique de raison $2$. La proposition A est correcte.

**Étape 3 — La proposition C.**
$w_n = \frac{3^n}{4} = \frac{1}{4} \times 3^n$ est de la forme $c \times q^n$ avec $c = \frac{1}{4}$ et $q = 3$. Le quotient $\frac{w_{n+1}}{w_n} = \frac{3^{n+1}}{3^n} = 3$ est constant : $(w_n)$ est géométrique de raison $3$. La proposition C est correcte.

**Étape 4 — La proposition E.**
$z_n = \frac{(-2)^n}{5} = \frac{1}{5} \times (-2)^n$ est de la forme $c \times q^n$ avec $c = \frac{1}{5}$ et $q = -2$. Tous les termes sont non nuls et $\frac{z_{n+1}}{z_n} = \frac{(-2)^{n+1}}{(-2)^n} = -2$ : $(z_n)$ est géométrique de raison $-2$. La proposition E est correcte.

**Étape 5 — Éliminer les propositions B et D.**
- $v_n = n^2$ : $v_0 = 0$, $v_1 = 1$, $v_2 = 4$, $v_3 = 9$. Le quotient $\frac{v_1}{v_0}$ n'existe pas. De plus, si $(v_n)$ était géométrique de raison $q$, on aurait $v_1 = q \times v_0 = 0$, ce qui contredit $v_1 = 1$. La proposition B est fausse.
- $t_n = 2n + 1$ : $t_0 = 1$, $t_1 = 3$, $t_2 = 5$. On a $\frac{t_1}{t_0} = 3$ mais $\frac{t_2}{t_1} = \frac{5}{3} \neq 3$ : le quotient n'est pas constant. La proposition D est fausse (c'est une suite arithmétique de raison $2$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u_n = 5 \times 2^n$ », C : « $w_n = \frac{3^n}{4}$ » et E : « $z_n = \frac{(-2)^n}{5}$ ».
`,
  "1re-suites-ex21": r`
**Étape 1 — Tester la proposition A.**
Pour $n = 0$ :
$$u_0 = \frac{2 \times 0 - 1}{0 + 1} = \frac{-1}{1} = -1.$$
La proposition A est vraie.

**Étape 2 — Tester la proposition B en réduisant au même dénominateur.**
Pour tout $n \in \mathbb{N}$ (donc $n + 1 \neq 0$) :
$$2 - \frac{3}{n+1} = \frac{2(n+1) - 3}{n+1} = \frac{2n + 2 - 3}{n+1} = \frac{2n - 1}{n+1} = u_n.$$
L'égalité est vraie pour tout $n \in \mathbb{N}$. La proposition B est vraie.

**Étape 3 — Tester la proposition C : sens de variation.**
Calculons la différence de deux termes consécutifs. On a $u_{n+1} = \frac{2(n+1) - 1}{(n+1) + 1} = \frac{2n+1}{n+2}$, donc :
$$u_{n+1} - u_n = \frac{(2n+1)(n+1) - (2n-1)(n+2)}{(n+1)(n+2)}.$$
Or $(2n+1)(n+1) = 2n^2 + 3n + 1$ et $(2n-1)(n+2) = 2n^2 + 3n - 2$, d'où :
$$u_{n+1} - u_n = \frac{3}{(n+1)(n+2)} > 0.$$
La suite est donc strictement croissante (par exemple $u_0 = -1$ et $u_1 = \frac{1}{2}$). La proposition C, qui affirme qu'elle est décroissante, est fausse.

**Étape 4 — Tester la proposition D.**
Pour tout $n \in \mathbb{N}$, $n + 1 > 0$, donc $\frac{3}{n+1} > 0$. En utilisant l'écriture de la proposition B :
$$u_n = 2 - \frac{3}{n+1} < 2.$$
La proposition D est vraie. (Les termes s'approchent de $2$ sans jamais l'atteindre.)

**Étape 5 — Tester la proposition E.**
$$u_{10} = \frac{2 \times 10 - 1}{10 + 1} = \frac{19}{11} \neq 2.$$
En effet, $2 - u_{10} = \frac{3}{11} \neq 0$. La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u_0 = -1$ », B : « $u_n = 2 - \frac{3}{n+1}$ pour tout $n \in \mathbb{N}$ » et D : « Pour tout $n \in \mathbb{N}$, $u_n < 2$. ».
`,
  "1re-suites-ex22": r`
**Étape 1 — Calculer $u_1$ à partir de $u_0$.**
La relation de récurrence est $u_{n+1} = 2u_n - 1$ pour tout $n \in \mathbb{N}$. Pour $n = 0$ :
$$u_1 = 2u_0 - 1 = 2 \times 3 - 1 = 5.$$

**Étape 2 — Calculer $u_2$ puis $u_3$.**
Pour $n = 1$ : $u_2 = 2u_1 - 1 = 2 \times 5 - 1 = 9$.
Pour $n = 2$ : $u_3 = 2u_2 - 1 = 2 \times 9 - 1 = 17$.

**Étape 3 — Vérification par une formule explicite.**
Posons $v_n = u_n - 1$. Alors :
$$v_{n+1} = u_{n+1} - 1 = 2u_n - 2 = 2(u_n - 1) = 2v_n,$$
avec $v_0 = 3 - 1 = 2$. La suite $(v_n)$ est géométrique de raison $2$, donc $v_n = 2 \times 2^n = 2^{n+1}$ et $u_n = 2^{n+1} + 1$. Pour $n = 3$ : $u_3 = 2^4 + 1 = 16 + 1 = 17$. On peut aussi vérifier que $u_4 = 2 \times 17 - 1 = 33 = 2^5 + 1$.

> **Conclusion.** On a $u_3 = \boxed{17}$.
`,
  "1re-suites-ex23": r`
**Étape 1 — Compter les pas de raison entre $u_1$ et $u_4$.**
Pour une suite géométrique de raison $q$, on a $u_n = u_p \times q^{n-p}$ : de l'indice $p$ à l'indice $n$, on multiplie $n - p$ fois par la raison. Ici $p = 1$, $n = 4$ et $q = 2$, donc il y a $4 - 1 = 3$ pas :
$$u_4 = u_1 \times q^{4-1} = u_1 \times 2^3.$$

**Étape 2 — Calculer $u_4$.**
$$u_4 = 5 \times 2^3 = 5 \times 8 = 40.$$

**Étape 3 — Vérification en calculant les termes un par un.**
$u_1 = 5$, $u_2 = 5 \times 2 = 10$, $u_3 = 10 \times 2 = 20$, $u_4 = 20 \times 2 = 40$. Autre contrôle : le terme précédent est $u_0 = \frac{u_1}{q} = \frac{5}{2}$, et $u_4 = u_0 \times q^4 = \frac{5}{2} \times 16 = 40$. Les deux méthodes donnent le même résultat.

> **Conclusion.** On a $u_4 = \boxed{40}$.
`,
  "1re-suites-ex24": r`
**Étape 1 — Utiliser la formule entre deux indices.**
Pour une suite arithmétique de raison $r$, on a $u_n = u_p + (n - p)r$. Avec $p = 3$ et $n = 8$, il y a $8 - 3 = 5$ pas de raison entre $u_3$ et $u_8$ :
$$u_8 = u_3 + (8 - 3)r = u_3 + 5r.$$

**Étape 2 — Remplacer par les valeurs et résoudre.**
L'énoncé donne $u_3 = 11$ et $u_8 = 31$ :
$$31 = 11 + 5r, \qquad\text{donc}\qquad 5r = 31 - 11 = 20, \qquad\text{soit}\qquad r = \frac{20}{5} = 4.$$

**Étape 3 — Vérification.**
On retrouve le premier terme : $u_0 = u_3 - 3r = 11 - 3 \times 4 = 11 - 12 = -1$. Alors $u_8 = u_0 + 8r = -1 + 8 \times 4 = -1 + 32 = 31$, ce qui correspond bien à la valeur de l'énoncé. Les termes intermédiaires sont $u_4 = 15$, $u_5 = 19$, $u_6 = 23$, $u_7 = 27$.

> **Conclusion.** La raison de la suite est $r = \boxed{4}$.
`,
  "1re-suites-ex25": r`
**Étape 1 — Écrire le terme général de la suite.**
$(u_n)$ est géométrique de premier terme $u_0 = 64$ et de raison $q = \frac{1}{2}$, donc pour tout entier naturel $n$ :
$$u_n = u_0 \times q^n = 64 \times \left(\frac{1}{2}\right)^n = \frac{64}{2^n}.$$
En effet, $\left(\frac{1}{2}\right)^n = \frac{1}{2^n}$.

**Étape 2 — Résoudre l'équation $u_n = 2$.**
$$\frac{64}{2^n} = 2 \iff 64 = 2 \times 2^n \iff 2^n = \frac{64}{2} = 32.$$
Or $32 = 2^5$, donc $n = 5$. L'unicité vient de ce que les puissances de $2$ sont strictement croissantes : $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$.

**Étape 3 — Vérification en listant les termes.**
$u_0 = 64$, $u_1 = 32$, $u_2 = 16$, $u_3 = 8$, $u_4 = 4$ et $u_5 = 2$. On retrouve bien $u_5 = 2$, donc $n = 5$ est la bonne réponse.

> **Conclusion.** L'entier recherché est $n = \boxed{5}$.
`,
  "1re-suites-ex26": r`
**Étape 1 — Modéliser la baisse annuelle.**
Notons $S_n$ la surface de la forêt, en hectares, dans $n$ années, avec $S_0 = 4000$. Diminuer de $5\,\%$ revient à multiplier par $1 - \frac{5}{100} = 1 - 0{,}05 = 0{,}95$. Donc, pour tout entier naturel $n$ :
$$S_{n+1} = 0{,}95 \times S_n.$$
La suite $(S_n)$ est géométrique de premier terme $S_0 = 4000$ et de raison $q = 0{,}95$.

**Étape 2 — Écrire le terme général.**
$$S_n = S_0 \times q^n = 4000 \times 0{,}95^n.$$

**Étape 3 — Calculer la surface dans $3$ ans.**
On a $0{,}95^2 = 0{,}9025$ et $0{,}95^3 = 0{,}9025 \times 0{,}95 = 0{,}857\,375$, donc :
$$S_3 = 4000 \times 0{,}857\,375 = 3429{,}5.$$

**Étape 4 — Vérification année par année et remarque.**
Dans $1$ an : $4000 \times 0{,}95 = 3800$ hectares. Dans $2$ ans : $3800 \times 0{,}95 = 3610$ hectares. Dans $3$ ans : $3610 \times 0{,}95 = 3429{,}5$ hectares. Remarque : on ne peut pas retrancher $3 \times 5\,\%$ de $4000$ (ce qui donnerait $3400$), car chaque baisse de $5\,\%$ porte sur la surface de l'année précédente, et non sur la surface initiale.

> **Conclusion.** Dans $3$ ans, la forêt couvrira $\boxed{3429{,}5}$ hectares.
`,
  "1re-suites-ex27": r`
**Étape 1 — Transformer la relation en somme de nombres impairs.**
Pour tout $k \in \mathbb{N}$, on a $u_{k+1} - u_k = 2k + 1$. En additionnant ces égalités pour $k$ allant de $0$ à $n - 1$, les termes intermédiaires se compensent (somme télescopique) :
$$u_n - u_0 = \sum_{k=0}^{n-1}(2k+1) = 1 + 3 + 5 + \dots + (2n-1).$$

**Étape 2 — Calculer la somme des $n$ premiers nombres impairs.**
On utilise l'identité $(k+1)^2 - k^2 = 2k + 1$. En sommant pour $k$ de $0$ à $n-1$, la somme est télescopique :
$$\sum_{k=0}^{n-1}(2k+1) = \sum_{k=0}^{n-1}\bigl((k+1)^2 - k^2\bigr) = n^2 - 0^2 = n^2.$$
La somme des $n$ premiers nombres impairs vaut donc $n^2$.

**Étape 3 — En déduire $u_n$ puis $u_{10}$.**
Comme $u_0 = 1$, on obtient $u_n = u_0 + n^2 = 1 + n^2$. Pour $n = 10$ :
$$u_{10} = 1 + 10^2 = 1 + 100 = 101.$$

**Étape 4 — Vérification sur les premiers termes.**
$u_1 = u_0 + 2 \times 0 + 1 = 2 = 1 + 1^2$ ; $u_2 = u_1 + 3 = 5 = 1 + 2^2$ ; $u_3 = u_2 + 5 = 10 = 1 + 3^2$. La formule $u_n = 1 + n^2$ est bien cohérente avec la relation de récurrence.

> **Conclusion.** On a $u_{10} = \boxed{101}$.
`,
  "1re-suites-ex28": r`
**Étape 1 — Utiliser la formule du terme général à partir de $u_1$.**
Pour une suite arithmétique de raison $r$, on a, pour tout entier $n \ge 1$ :
$$u_n = u_1 + (n - 1)r.$$
Le décalage $n - 1$ vient du fait qu'il y a $n - 1$ pas de raison entre l'indice $1$ et l'indice $n$.

**Étape 2 — Remplacer $u_1 = 5$ et $r = 3$.**
$$u_n = 5 + (n - 1) \times 3 = 5 + 3n - 3 = 3n + 2.$$

**Étape 3 — Vérification.**
$u_1 = 3 \times 1 + 2 = 5$ (conforme à l'énoncé) ; $u_2 = 3 \times 2 + 2 = 8 = 5 + 3$ ; $u_3 = 3 \times 3 + 2 = 11 = 8 + 3$. On peut aussi retrouver le terme de rang $0$ : $u_0 = u_1 - r = 5 - 3 = 2$, d'où $u_n = u_0 + nr = 2 + 3n$, ce qui est bien la même expression.

> **Conclusion.** Pour tout entier $n \ge 1$, on a $u_n = \boxed{3n+2}$.
`,
  "1re-suites-ex29": r`
**Étape 1 — Traduire la relation de récurrence.**
La relation $u_{n+1} = u_n + 4$ équivaut, pour tout entier naturel $n$, à :
$$u_{n+1} - u_n = 4.$$

**Étape 2 — Reconnaître la définition d'une suite arithmétique.**
La différence entre deux termes consécutifs est constante, égale à $4$, indépendamment de $n$. Par définition, une suite dont la différence $u_{n+1} - u_n$ est constante est une suite arithmétique, et cette constante est sa raison. La suite $(u_n)$ est donc arithmétique de raison $4$. On peut aussi l'écrire explicitement : $u_n = u_0 + 4n$.

**Étape 3 — Écarter les autres possibilités.**
Ce n'est pas une suite géométrique : une suite géométrique vérifierait $u_{n+1} = q \times u_n$ avec $q$ constant, donc $u_{n+1} - u_n = (q - 1)u_n$ dépendrait de $n$ en général. Par exemple, avec $u_0 = 1$, on a $u_1 = 5$ et $u_2 = 9$, d'où $\frac{u_1}{u_0} = 5$ mais $\frac{u_2}{u_1} = \frac{9}{5} \neq 5$. Ce n'est pas non plus une suite constante, car $u_{n+1} - u_n = 4 \neq 0$.

> **Conclusion.** La suite $(u_n)$ est **arithmétique** de raison $4$ (réponse : arithmétique).
`,
  "1re-suites-ex30": r`
**Étape 1 — Écrire les premiers termes.**
Pour $n \ge 1$, $u_n = \frac{1}{n} - \frac{1}{n+1}$. Ainsi :
$$u_1 = 1 - \frac{1}{2}, \quad u_2 = \frac{1}{2} - \frac{1}{3}, \quad u_3 = \frac{1}{3} - \frac{1}{4}, \quad \dots, \quad u_{10} = \frac{1}{10} - \frac{1}{11}.$$

**Étape 2 — Sommer et faire apparaître le télescopage.**
$$S = u_1 + u_2 + \dots + u_{10} = \left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{4}\right) + \dots + \left(\frac{1}{10} - \frac{1}{11}\right).$$
Dans cette somme, chaque terme $-\frac{1}{k}$ (pour $2 \le k \le 10$) s'annule avec le terme $+\frac{1}{k}$ du terme suivant : c'est un télescopage. Il ne reste que le premier terme et le dernier :
$$S = 1 - \frac{1}{11} = \frac{11}{11} - \frac{1}{11} = \frac{10}{11}.$$

**Étape 3 — Irréductibilité et vérification.**
La fraction $\frac{10}{11}$ est irréductible car $11$ est premier et ne divise pas $10$ (ses seuls diviseurs sont $1$ et $11$). Contrôle sur un cas plus petit : pour $n = 2$, $u_1 + u_2 = 1 - \frac{1}{3} = \frac{2}{3}$, ce qui correspond bien à la formule générale $\frac{n}{n+1}$ avec $n = 2$.

> **Conclusion.** La somme vaut $\boxed{\frac{10}{11}}$, soit la fraction irréductible « 10/11 ».
`,
};
