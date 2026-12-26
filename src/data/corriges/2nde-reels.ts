const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-reels` (Nombres réels, intervalles et valeur absolue).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-reels-ex1": r`
**Étape 1 — Définition de la distance entre deux réels.**
La distance entre deux nombres réels $a$ et $b$ est la valeur absolue de leur différence :
$$d(a\,;\,b) = |b - a| = |a - b|.$$
Ici, il s'agit de la distance entre $-3$ et $5$, c'est-à-dire $d(-3\,;\,5) = |5 - (-3)|$.

**Étape 2 — Calculer la différence puis la valeur absolue.**
En retranchant $-3$, on ajoute $3$ :
$$|5 - (-3)| = |5 + 3| = |8| = 8.$$
On obtient le même résultat en inversant l'ordre : $|-3 - 5| = |-8| = 8$.

**Étape 3 — Vérification sur la droite graduée.**
Pour aller de $-3$ à $5$, on parcourt $3$ unités de $-3$ à $0$, puis $5$ unités de $0$ à $5$, soit $3 + 5 = 8$ unités. La distance est bien positive.

> **Conclusion.** La distance entre $-3$ et $5$ est $\boxed{8}$.
`,
  "2nde-reels-ex2": r`
**Étape 1 — Traduire la valeur absolue en encadrement.**
Pour un réel $u$ et un réel $a > 0$, on a $|u| \le a$ si et seulement si $-a \le u \le a$. En posant $u = x - 3$ et $a = 5$ :
$$|x - 3| \le 5 \iff -5 \le x - 3 \le 5.$$

**Étape 2 — Isoler $x$.**
On ajoute $3$ à chacun des trois membres, ce qui ne change pas le sens des inégalités :
$$-5 + 3 \le x \le 5 + 3, \qquad\text{soit}\qquad -2 \le x \le 8.$$
L'ensemble des solutions réelles est donc $S = [-2\,;\,8]$.

**Étape 3 — Déterminer le plus grand entier solution.**
Les entiers solutions sont tous les entiers compris entre $-2$ et $8$ inclus, soit $-2, -1, 0, 1, \dots, 8$. La borne $8$ est incluse car l'inégalité est large. Le plus grand est donc $8$.

**Étape 4 — Vérification.**
Pour $x = 8$, $|8 - 3| = |5| = 5 \le 5$. Pour l'entier suivant, $x = 9$, $|9 - 3| = |6| = 6 > 5$, donc $9$ n'est pas solution.

> **Conclusion.** Le plus grand entier solution est $\boxed{8}$.
`,
  "2nde-reels-ex3": r`
**Étape 1 — Interpréter la valeur absolue comme une distance.**
On écrit $|x + 2| = |x - (-2)|$ : c'est la distance entre $x$ et $-2$. L'inégalité $|x + 2| < 3$ signifie donc que $x$ est à une distance strictement inférieure à $3$ du nombre $-2$.

**Étape 2 — Traduire en encadrement et isoler $x$.**
Pour $a > 0$, $|u| < a \iff -a < u < a$. Ici :
$$|x + 2| < 3 \iff -3 < x + 2 < 3 \iff -3 - 2 < x < 3 - 2 \iff -5 < x < 1.$$
L'ensemble des solutions est donc l'intervalle ouvert $]-5\,;\,1[$. Les bornes $-5$ et $1$ sont exclues car l'inégalité est stricte.

**Étape 3 — Comparer aux propositions.**
La proposition A donne exactement $]-5\,;\,1[$. La proposition B, $]-1\,;\,5[$, correspondrait à $|x - 1| < 3$ (centre $1$ et non $-2$). La proposition C, $]-5\,;\,5[$, correspondrait à $|x| < 5$ (centre $0$). La proposition D décrit l'extérieur de l'intervalle, c'est-à-dire $|x + 2| > 3$, et non l'intérieur. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $]-5\,;\,1[$ ».
`,
  "2nde-reels-ex4": r`
**Étape 1 — Rappeler la définition de la valeur absolue.**
Pour tout réel $a$, $|a| = a$ si $a \ge 0$, et $|a| = -a$ si $a \le 0$. Pour simplifier $|\sqrt2 - 1|$, il faut donc déterminer le signe de $\sqrt2 - 1$.

**Étape 2 — Comparer $\sqrt2$ et $1$.**
On sait que $2 > 1$. La fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$, donc $\sqrt2 > \sqrt1 = 1$. On peut aussi s'appuyer sur l'ordre de grandeur $\sqrt2 \approx 1{,}414 > 1$. Ainsi $\sqrt2 - 1 > 0$.

**Étape 3 — Supprimer la valeur absolue.**
Comme le nombre à l'intérieur de la valeur absolue est positif, sa valeur absolue est égale à lui-même :
$$|\sqrt2 - 1| = \sqrt2 - 1.$$
On vérifie que la valeur obtenue est bien positive ($\approx 0{,}414$) ; écrire $1 - \sqrt2$ serait faux car ce nombre est négatif.

> **Conclusion.** La valeur exacte demandée est $\boxed{\sqrt2 - 1}$.
`,
  "2nde-reels-ex5": r`
**Étape 1 — Utiliser l'identité $\sqrt{a^2} = |a|$.**
Pour tout réel $a$, $\sqrt{a^2} = |a|$. En prenant $a = 3 - \sqrt5$, on obtient :
$$\sqrt{(3 - \sqrt5)^2} = |3 - \sqrt5|.$$

**Étape 2 — Déterminer le signe de $3 - \sqrt5$.**
On compare $3$ et $\sqrt5$. Comme $3 = \sqrt9$ et que $9 > 5$, la stricte croissance de la racine carrée donne $\sqrt9 > \sqrt5$, donc $3 > \sqrt5$. Ainsi $3 - \sqrt5 > 0$ (sa valeur approchée est $0{,}764$).

**Étape 3 — Conclure.**
Le nombre $3 - \sqrt5$ étant positif, sa valeur absolue est lui-même :
$$\sqrt{(3 - \sqrt5)^2} = |3 - \sqrt5| = 3 - \sqrt5.$$
L'écriture $\sqrt5 - 3$ serait incorrecte car elle est négative.

> **Conclusion.** La forme simplifiée est $\boxed{3 - \sqrt5}$.
`,
  "2nde-reels-ex6": r`
**Étape 1 — Interpréter l'équation comme une distance.**
$|x - 1| = 3$ signifie que la distance entre $x$ et $1$ vaut $3$. Sur la droite graduée, il existe deux points situés à distance $3$ de $1$ : l'un à gauche, $1 - 3 = -2$, l'autre à droite, $1 + 3 = 4$.

**Étape 2 — Résoudre algébriquement.**
Pour $a > 0$, $|u| = a \iff u = a$ ou $u = -a$. On écrit donc :
$$x - 1 = 3 \quad\text{ou}\quad x - 1 = -3,$$
ce qui donne $x = 4$ ou $x = -2$. L'ensemble des solutions est $S = \{-2\,;\,4\}$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $x = 4$, $|4 - 1| = 3$ ; pour $x = -2$, $|-2 - 1| = |-3| = 3$. La proposition A est correcte. La proposition B oublie la solution $-2$. La proposition C, $\{-4\,;\,2\}$, correspondrait à $|x + 1| = 3$ (erreur de signe sur le centre). La proposition D, $\{-2\,;\,-4\}$, ne convient pas : $|-4 - 1| = 5 \ne 3$, et elle omet $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-2\,;\,4\}$ ».
`,
  "2nde-reels-ex7": r`
**Étape 1 — Traduire l'équation en distances.**
$|x - 2| = 5$ signifie que la distance entre $x$ et $2$ est égale à $5$. Les deux points à distance $5$ de $2$ sont donc $2 - 5 = -3$ et $2 + 5 = 7$.

**Étape 2 — Résoudre algébriquement.**
Pour $a > 0$, $|u| = a \iff u = a$ ou $u = -a$. Ainsi :
$$x - 2 = 5 \quad\text{ou}\quad x - 2 = -5,$$
d'où $x = 7$ ou $x = -3$. L'ensemble des solutions est $S = \{-3\,;\,7\}$.

**Étape 3 — Vérifier et choisir la plus grande solution.**
On contrôle : $|7 - 2| = |5| = 5$ et $|-3 - 2| = |-5| = 5$. Les deux nombres trouvés sont bien solutions ; le plus grand est $7$.

> **Conclusion.** La plus grande solution de l'équation est $\boxed{7}$.
`,
  "2nde-reels-ex8": r`
**Étape 1 — Identifier le centre de l'intervalle.**
On écrit $|x + 1| = |x - (-1)|$ : c'est la distance entre $x$ et $-1$. L'inégalité $|x + 1| \le 3$ signifie donc que $x$ est à distance inférieure ou égale à $3$ de $-1$.

**Étape 2 — Encadrer $x$.**
Pour $a > 0$, $|u| \le a \iff -a \le u \le a$. Ainsi :
$$|x + 1| \le 3 \iff -3 \le x + 1 \le 3 \iff -3 - 1 \le x \le 3 - 1 \iff -4 \le x \le 2.$$
L'ensemble des solutions est $S = [-4\,;\,2]$.

**Étape 3 — Vérifier le sens et éliminer les distracteurs.**
L'inégalité étant large, les bornes $-4$ et $2$ sont incluses : on vérifie $|-4 + 1| = 3 \le 3$ et $|2 + 1| = 3 \le 3$. La proposition A, $[-4\,;\,2]$, est donc correcte. La proposition B, $[-2\,;\,4]$, correspondrait à $|x - 1| \le 3$ (centre $1$). La proposition C exclut les bornes à tort. La proposition D, $[-3\,;\,3]$, correspondrait à $|x| \le 3$ (centre $0$).

> **Conclusion.** La bonne réponse est la proposition A : « $[-4\,;\,2]$ ».
`,
  "2nde-reels-ex9": r`
**Étape 1 — Traduire l'inégalité en encadrement.**
Pour $a > 0$, $|u| \le a \iff -a \le u \le a$. Avec $u = n - 7$ et $a = 3$ :
$$|n - 7| \le 3 \iff -3 \le n - 7 \le 3.$$
En ajoutant $7$ à chaque membre, on obtient $4 \le n \le 10$.

**Étape 2 — Dénombrer les entiers naturels solutions.**
Les entiers naturels compris entre $4$ et $10$ inclus sont $4, 5, 6, 7, 8, 9, 10$. Ils sont tous positifs (donc bien dans $\mathbb{N}$). Il y en a $10 - 4 + 1 = 7$.

**Étape 3 — Vérifier les bornes.**
Pour $n = 4$, $|4 - 7| = |-3| = 3 \le 3$ ; pour $n = 10$, $|10 - 7| = |3| = 3 \le 3$. En revanche, pour $n = 3$, $|3 - 7| = 4 > 3$, et pour $n = 11$, $|11 - 7| = 4 > 3$. Il y a donc exactement $7$ entiers solutions.

> **Conclusion.** Il y a $\boxed{7}$ entiers naturels solution.
`,
  "2nde-reels-ex10": r`
**Étape 1 — Déterminer le signe de $\sqrt3 - 2$.**
On a $3 < 4$, donc, par stricte croissance de la racine carrée, $\sqrt3 < \sqrt4 = 2$. Ainsi $\sqrt3 - 2 < 0$ (en effet $\sqrt3 \approx 1{,}732$). Par définition de la valeur absolue :
$$|\sqrt3 - 2| = -(\sqrt3 - 2) = 2 - \sqrt3.$$

**Étape 2 — Déterminer le signe de $\sqrt3 + 2$.**
Comme $\sqrt3 > 0$ et $2 > 0$, leur somme est strictement positive : $\sqrt3 + 2 > 0$. Donc
$$|\sqrt3 + 2| = \sqrt3 + 2.$$

**Étape 3 — Additionner les deux expressions obtenues.**
$$|\sqrt3 - 2| + |\sqrt3 + 2| = (2 - \sqrt3) + (\sqrt3 + 2) = 2 - \sqrt3 + \sqrt3 + 2 = 4.$$
Les termes en $\sqrt3$ s'annulent : le résultat est un entier, exactement $4$.

**Étape 4 — Vérification numérique.**
$|\sqrt3 - 2| \approx 0{,}268$ et $|\sqrt3 + 2| \approx 3{,}732$, dont la somme vaut bien environ $4$.

> **Conclusion.** La valeur exacte de l'expression est $\boxed{4}$.
`,
  "2nde-reels-ex11": r`
**Étape 1 — Donner une interprétation géométrique.**
Pour tout réel $x$, $|x - 1|$ est la distance entre $x$ et $1$, et $|x + 2| = |x - (-2)|$ est la distance entre $x$ et $-2$. L'expression $|x - 1| + |x + 2|$ est donc la somme des distances de $x$ aux points d'abscisses $-2$ et $1$.

**Étape 2 — Montrer que la somme vaut au moins $3$.**
La distance entre les points $-2$ et $1$ vaut $|1 - (-2)| = 3$. Pour tout réel $x$, le chemin de $-2$ à $1$ en passant par $x$ est au moins aussi long que le trajet direct (inégalité triangulaire) :
$$|x - 1| + |x + 2| = |x - 1| + |x - (-2)| \ge |1 - (-2)| = 3.$$

**Étape 3 — Étudier le cas d'égalité.**
Si $x \in [-2\,;\,1]$, alors $x - 1 \le 0$ et $x + 2 \ge 0$, donc
$$|x - 1| + |x + 2| = (1 - x) + (x + 2) = 3.$$
Si $x > 1$, la somme vaut $(x - 1) + (x + 2) = 2x + 1 > 3$. Si $x < -2$, elle vaut $(1 - x) + (-x - 2) = -2x - 1 > 3$. Le minimum $3$ est donc atteint exactement pour tout $x \in [-2\,;\,1]$.

**Étape 4 — Vérification.**
Pour $x = 0 \in [-2\,;\,1]$, $|0 - 1| + |0 + 2| = 1 + 2 = 3$.

> **Conclusion.** La valeur minimale de $|x - 1| + |x + 2|$ sur $\mathbb{R}$ est $\boxed{3}$.
`,
  "2nde-reels-ex12": r`
**Étape 1 — Montrer que l'égalité n'est pas toujours vraie.**
L'inégalité triangulaire $|x + y| \le |x| + |y|$ est toujours vraie, mais l'égalité n'est pas systématique. Avec $x = 1$ et $y = -2$ : $|x + y| = |-1| = 1$, tandis que $|x| + |y| = 1 + 2 = 3$. L'égalité est donc fausse ici, ce qui élimine la proposition A.

**Étape 2 — Établir la condition d'égalité.**
Si $xy \ge 0$, alors $x$ et $y$ ont le même signe ou l'un des deux est nul. S'ils sont tous deux positifs, $|x + y| = x + y = |x| + |y|$. S'ils sont tous deux négatifs, $|x + y| = -(x + y) = (-x) + (-y) = |x| + |y|$. Si l'un est nul, l'égalité est encore vraie. Si $xy < 0$, les nombres sont non nuls et de signes contraires ; l'un des termes $x$, $y$ a une valeur absolue strictement plus grande que l'autre et l'égalité n'a pas lieu (par exemple $x = 1$, $y = -2$). L'égalité équivaut donc à $xy \ge 0$.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est correcte. La proposition C, $xy \le 0$, est fausse : avec $x = 1$ et $y = -2$, on a bien $xy = -2 \le 0$ mais $1 \ne 3$. La proposition D, $x = y$, n'est pas une condition nécessaire et suffisante : si $x = 1$ et $y = 2$, l'égalité $|1 + 2| = |1| + |2|$ est vraie alors que $x \ne y$.

> **Conclusion.** La bonne réponse est la proposition B : « Si et seulement si $xy \ge 0$. »
`,
  "2nde-reels-ex13": r`
**Question 1 — Rappeler les définitions de $|x - 2|$ et $|x + 3|$ selon la position de $x$.**

**Étape 1 — Énoncer la définition de la valeur absolue.**
Pour tout réel $u$, $|u| = u$ si $u \ge 0$, et $|u| = -u$ si $u \le 0$. On applique cette définition à $u = x - 2$ puis à $u = x + 3$.

**Étape 2 — Étudier le signe de chaque expression.**
$x - 2 \ge 0 \iff x \ge 2$. Donc $|x - 2| = x - 2$ si $x \ge 2$, et $|x - 2| = -(x - 2) = 2 - x$ si $x \le 2$.
De même, $x + 3 \ge 0 \iff x \ge -3$. Donc $|x + 3| = x + 3$ si $x \ge -3$, et $|x + 3| = -(x + 3) = -x - 3$ si $x \le -3$.
Les points de rupture sont $-3$ et $2$ : ils partagent $\mathbb{R}$ en trois intervalles $]-\infty\,;\,-3]$, $[-3\,;\,2]$ et $[2\,;\,+\infty[$.

**Question 2 — Résoudre l'équation sur chacun des trois intervalles.**

**Étape 1 — Cas $x \in ]-\infty\,;\,-3]$.**
Ici $x \le -3 < 2$, donc $|x - 2| = 2 - x$ et $|x + 3| = -x - 3$. L'équation $|x - 2| + |x + 3| = 9$ devient :
$$(2 - x) + (-x - 3) = 9 \iff -2x - 1 = 9 \iff -2x = 10 \iff x = -5.$$
Or $-5 \le -3$, donc $-5$ appartient bien à l'intervalle étudié. Vérification : $|-5 - 2| + |-5 + 3| = |-7| + |-2| = 7 + 2 = 9$.

**Étape 2 — Cas $x \in [-3\,;\,2]$.**
Ici $x - 2 \le 0$ et $x + 3 \ge 0$, donc $|x - 2| = 2 - x$ et $|x + 3| = x + 3$. La somme vaut :
$$(2 - x) + (x + 3) = 5.$$
Elle est constante et ne peut jamais être égale à $9$. Il n'y a donc aucune solution dans cet intervalle.

**Étape 3 — Cas $x \in [2\,;\,+\infty[$.**
Ici $x \ge 2 > -3$, donc $|x - 2| = x - 2$ et $|x + 3| = x + 3$. L'équation devient :
$$(x - 2) + (x + 3) = 9 \iff 2x + 1 = 9 \iff 2x = 8 \iff x = 4.$$
Or $4 \ge 2$, donc $4$ appartient bien à l'intervalle étudié. Vérification : $|4 - 2| + |4 + 3| = 2 + 7 = 9$.

**Question 3 — En déduire l'ensemble des solutions et la somme des solutions.**

**Étape 1 — Réunir les solutions des trois cas.**
Les trois intervalles recouvrent $\mathbb{R}$. Les seules solutions trouvées sont $x = -5$ (dans le premier intervalle) et $x = 4$ (dans le troisième). L'ensemble des solutions est donc $S = \{-5\,;\,4\}$.

**Étape 2 — Calculer la somme des solutions.**
La somme des deux solutions vaut :
$$-5 + 4 = -1.$$

> **Conclusion.** L'ensemble des solutions est $S = \{-5\,;\,4\}$ et la somme des solutions vaut $\boxed{-1}$.
`,
  "2nde-reels-ex14": r`
**Question 1 — Montrer que $\frac53 \le x \le \frac73$.**

**Étape 1 — Traduire l'inégalité avec la valeur absolue.**
Pour $a > 0$, $|u| \le a \iff -a \le u \le a$. Avec $u = x - 2$ et $a = \frac13$ :
$$|x - 2| \le \frac13 \iff -\frac13 \le x - 2 \le \frac13.$$

**Étape 2 — Isoler $x$.**
On ajoute $2$ à chaque membre, ce qui conserve le sens des inégalités :
$$2 - \frac13 \le x \le 2 + \frac13 \iff \frac63 - \frac13 \le x \le \frac63 + \frac13 \iff \frac53 \le x \le \frac73.$$

**Question 2 — Justifier que pour $1 \le u < v$, on a $\frac1u > \frac1v$.**

**Étape 1 — Vérifier le signe des nombres.**
Comme $1 \le u < v$, on a en particulier $u > 0$ et $v > 0$. Leur produit $uv$ est donc strictement positif, et les quotients $\frac1u$ et $\frac1v$ existent.

**Étape 2 — Comparer les inverses.**
En divisant l'inégalité $u < v$ par le nombre strictement positif $uv$, on conserve le sens :
$$\frac{u}{uv} < \frac{v}{uv}, \qquad\text{soit}\qquad \frac1v < \frac1u.$$
Ainsi $\frac1u > \frac1v$ : la fonction inverse est strictement décroissante sur $[1\,;\,+\infty[$.

**Question 3 — Montrer que $f(x) = x + \frac1x$ est croissante sur $[1\,;\,+\infty[$, puis sur $[\frac53\,;\,\frac73]$.**

**Étape 1 — Croissance sur $[1\,;\,+\infty[$.**
Soient deux réels $u$ et $v$ tels que $1 \le u < v$. D'une part $u < v$. D'autre part, d'après la question 2, $\frac1u > \frac1v$. En additionnant membre à membre ces deux inégalités de même sens :
$$u + \frac1u < v + \frac1v, \qquad\text{c'est-à-dire}\qquad f(u) < f(v).$$
La fonction $f$ est donc strictement croissante sur $[1\,;\,+\infty[$.

**Étape 2 — Restriction à $[\frac53\,;\,\frac73]$.**
On a $\frac53 > 1$, donc l'intervalle $[\frac53\,;\,\frac73]$ est entièrement contenu dans $[1\,;\,+\infty[$. La stricte croissance sur $[1\,;\,+\infty[$ entraîne la stricte croissance sur ce sous-intervalle.

**Question 4 — Quelle est la plus grande valeur possible de $x + \frac1x$ lorsque $|x - 2| \le \frac13$ ?**

**Étape 1 — Se ramener à l'intervalle d'étude.**
D'après la question 1, $|x - 2| \le \frac13$ équivaut à $x \in [\frac53\,;\,\frac73]$. Comme $f$ est croissante sur cet intervalle, on a, pour tout $x \in [\frac53\,;\,\frac73]$ :
$$f\left(\frac53\right) \le f(x) \le f\left(\frac73\right).$$
La plus grande valeur possible est donc atteinte pour le plus grand $x$, c'est-à-dire $x = \frac73$.

**Étape 2 — Calculer cette valeur.**
$$f\left(\frac73\right) = \frac73 + \frac{1}{\frac73} = \frac73 + \frac37 = \frac{49}{21} + \frac{9}{21} = \frac{58}{21} \approx 2{,}762.$$
La valeur exacte est $\frac{58}{21}$ ; sa valeur approchée à $10^{-3}$ près est $2{,}762$.

> **Conclusion.** La plus grande valeur possible de $x + \frac1x$ est $\boxed{\frac{58}{21} \approx 2,762}$.
`,
  "2nde-reels-ex15": r`
**Étape 1 — Rappeler ce qu'est un nombre rationnel.**
Un nombre est rationnel lorsqu'il peut s'écrire sous la forme $\frac{p}{q}$ avec $p$ entier et $q$ entier non nul. Un nombre irrationnel n'admet pas une telle écriture ; en particulier, il n'est ni entier, ni décimal.

**Étape 2 — Examiner les propositions A, B et D.**
A : $\sqrt9 = 3 = \frac31$ est un entier, donc un rationnel.
B : $\frac{22}{7}$ est le quotient de deux entiers, donc un rationnel. Son écriture décimale est infinie mais périodique ($3{,}142857\dots$), ce qui ne l'empêche pas d'être rationnel.
D : $0{,}125 = \frac{125}{1000} = \frac18$ est un décimal, donc un rationnel.

**Étape 3 — Montrer que $\sqrt{12}$ est irrationnel.**
On décompose $12 = 4 \times 3$, donc $\sqrt{12} = \sqrt4 \times \sqrt3 = 2\sqrt3$. Montrons que $\sqrt3$ est irrationnel. Supposons par l'absurde $\sqrt3 = \frac{p}{q}$ avec $p$ et $q$ entiers premiers entre eux. Alors $p^2 = 3q^2$, donc $3$ divise $p^2$ ; comme $3$ est premier, $3$ divise $p$. On écrit $p = 3k$, d'où $9k^2 = 3q^2$, soit $q^2 = 3k^2$. Ainsi $3$ divise $q$, ce qui contredit le fait que $p$ et $q$ sont premiers entre eux. Donc $\sqrt3$ est irrationnel. Si $\sqrt{12}$ était rationnel, alors $\sqrt3 = \frac{\sqrt{12}}{2}$ le serait aussi, contradiction. Ainsi $\sqrt{12}$ est irrationnel.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{12}$ ».
`,
  "2nde-reels-ex16": r`
**Étape 1 — Interpréter la valeur absolue.**
$|x - 4|$ est la distance entre $x$ et $4$. L'inégalité $|x - 4| < 2$ signifie que $x$ se trouve à une distance strictement inférieure à $2$ du nombre $4$.

**Étape 2 — Traduire en encadrement et isoler $x$.**
Pour $a > 0$, $|u| < a \iff -a < u < a$. On obtient :
$$|x - 4| < 2 \iff -2 < x - 4 < 2 \iff -2 + 4 < x < 2 + 4 \iff 2 < x < 6.$$
L'ensemble des solutions est donc $]2\,;\,6[$.

**Étape 3 — Justifier les bornes et éliminer les distracteurs.**
L'inégalité étant stricte, les bornes $2$ et $6$ sont exclues : pour $x = 2$, $|2 - 4| = 2$ n'est pas strictement inférieur à $2$ ; de même pour $x = 6$, $|6 - 4| = 2$. La proposition A, $[2\,;\,6]$, est donc fausse car ses bornes sont incluses. La proposition B, $]2\,;\,6[$, est correcte. La proposition C, $]-2\,;\,6[$, vient d'une erreur d'isolement (on n'a pas ajouté $4$ à gauche). La proposition D décrit les réels vérifiant $|x - 4| > 2$, à l'extérieur de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition B : « $]2\,;\,6[$ ».
`,
  "2nde-reels-ex17": r`
**Étape 1 — Étudier le signe de $x - 2$ sur l'intervalle.**
Pour tout $x \in [-1\,;\,2]$, on a $x \le 2$, donc $x - 2 \le 0$. Par définition de la valeur absolue :
$$|x - 2| = -(x - 2) = 2 - x.$$

**Étape 2 — Étudier le signe de $x + 1$ sur l'intervalle.**
Pour tout $x \in [-1\,;\,2]$, on a $x \ge -1$, donc $x + 1 \ge 0$. Ainsi :
$$|x + 1| = x + 1.$$

**Étape 3 — Additionner les deux expressions.**
Sur $[-1\,;\,2]$ :
$$|x - 2| + |x + 1| = (2 - x) + (x + 1) = 3.$$
Les termes en $x$ s'annulent : la somme est constante et vaut $3$.

**Étape 4 — Vérifier et éliminer les distracteurs.**
Aux bornes : pour $x = -1$, $|-1 - 2| + |-1 + 1| = 3 + 0 = 3$ ; pour $x = 2$, $|2 - 2| + |2 + 1| = 0 + 3 = 3$. La proposition A est donc correcte. Les propositions B ($2x - 1$), C ($1 - 2x$) et D ($2x + 3$) dépendent de $x$ et ne valent pas $3$ pour tout $x$ de l'intervalle : par exemple en $x = 0$, elles valent respectivement $-1$, $1$ et $3$ (seule D coïncide en ce point), et en $x = 2$, D vaut $7 \ne 3$. Aucune n'est égale à la somme pour tout $x \in [-1\,;\,2]$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».
`,
  "2nde-reels-ex18": r`
**Étape 1 — Rappeler le critère de décimalité.**
Une fraction irréductible $\frac{a}{b}$ est un nombre décimal si et seulement si le dénominateur $b$ n'a que des facteurs premiers $2$ et $5$, c'est-à-dire $b = 2^m \times 5^n$ avec $m, n$ entiers naturels. Tout nombre décimal est rationnel : $\mathbb{D} \subset \mathbb{Q}$.

**Étape 2 — Décomposer le dénominateur $40$.**
On a $40 = 8 \times 5 = 2^3 \times 5$. Le numérateur $7$ est premier et ne divise pas $40$ ; la fraction $\frac{7}{40}$ est donc irréductible. Son dénominateur ne contient que les facteurs $2$ et $5$, donc $\frac{7}{40}$ est un nombre décimal.

**Étape 3 — Expliciter l'écriture décimale.**
Pour obtenir un dénominateur égal à $1000 = 10^3$, on multiplie numérateur et dénominateur par $25$ (car $40 \times 25 = 1000$) :
$$\frac{7}{40} = \frac{7 \times 25}{40 \times 25} = \frac{175}{1000} = 0{,}175.$$
L'écriture décimale est finie : $\frac{7}{40} \in \mathbb{D}$.

**Étape 4 — Éliminer les autres propositions.**
La proposition A est vraie. La proposition B est fausse puisque $\frac{7}{40}$ appartient bien à $\mathbb{D}$. La proposition C est fausse : $\frac{7}{40}$ est le quotient de deux entiers, donc il appartient à $\mathbb{Q}$. La proposition D est fausse pour la même raison.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{7}{40} \in \mathbb{D}$ ».
`,
  "2nde-reels-ex19": r`
**Étape 1 — Examiner les propositions A, B et E.**
A : $\sqrt9 = 3$, donc $\frac{\sqrt9}{4} = \frac34$. C'est le quotient de deux entiers, donc un rationnel (et même un décimal : $0{,}75$).
B : $\frac73$ est le quotient de deux entiers ($3 \ne 0$), donc par définition un rationnel. Son écriture décimale est infinie périodique, ce qui ne l'empêche pas d'être rationnelle.
E : $\sqrt4 = 2$, donc $\frac{1}{\sqrt4} = \frac12 = 0{,}5$, qui est rationnel.

**Étape 2 — Montrer que $\sqrt5$ est irrationnel.**
Supposons par l'absurde que $\sqrt5 = \frac{p}{q}$ avec $p$ et $q$ entiers premiers entre eux. Alors $p^2 = 5q^2$, donc $5$ divise $p^2$ ; comme $5$ est premier, $5$ divise $p$. En écrivant $p = 5k$, on obtient $25k^2 = 5q^2$, soit $q^2 = 5k^2$. Ainsi $5$ divise $q$, ce qui contredit le fait que $p$ et $q$ sont premiers entre eux. Donc $\sqrt5$ est irrationnel : la proposition C est fausse.

**Étape 3 — Écarter la proposition D.**
Le nombre $\pi$ est irrationnel (c'est un résultat classique : il n'est pas quotient de deux entiers). La proposition D est donc fausse. Finalement, seules les propositions A, B et E désignent des nombres rationnels.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{\sqrt{9}}{4}$ », la proposition B : « $\frac{7}{3}$ » et la proposition E : « $\frac{1}{\sqrt{4}}$ ».
`,
  "2nde-reels-ex20": r`
**Étape 1 — Vérifier la proposition B.**
Pour tous réels $x$ et $y$, $|x - y| = |-(y - x)| = |-1| \times |y - x| = |y - x|$. C'est aussi la symétrie de la distance entre $x$ et $y$. La proposition B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
La valeur absolue est compatible avec le produit : $|xy| = |x| \times |y|$ pour tous réels $x$ et $y$ (on vérifie selon les signes). La proposition C est vraie. De plus, l'inégalité triangulaire $|x + y| \le |x| + |y|$ est vraie pour tous réels $x$ et $y$. La proposition D est vraie.

**Étape 3 — Réfuter les propositions A et E.**
A : l'égalité $|x + y| = |x| + |y|$ n'est pas vraie pour tous réels. Contre-exemple : $x = 1$ et $y = -2$ donnent $|x + y| = |-1| = 1$, alors que $|x| + |y| = 1 + 2 = 3$. La proposition A est fausse.
E : pour tout réel $x$, $\sqrt{x^2} = |x|$, et non $x$ lorsque $x < 0$. Contre-exemple : $x = -3$ donne $\sqrt{(-3)^2} = \sqrt9 = 3 \ne -3$. La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $|x - y| = |y - x|$ », la proposition C : « $|xy| = |x| \times |y|$ » et la proposition D : « $|x + y| \le |x| + |y|$ ».
`,
  "2nde-reels-ex21": r`
**Étape 1 — Calculer chaque valeur absolue séparément.**
Premièrement, $|-5| = 5$ car $-5 < 0$.
Deuxièmement, on effectue le calcul à l'intérieur de la valeur absolue : $3 - 8 = -5$, donc $|3 - 8| = |-5| = 5$.
Troisièmement, $2 \times (-3) = -6$, donc $|2 \times (-3)| = |-6| = 6$.

**Étape 2 — Remplacer dans l'expression et calculer de gauche à droite.**
$$|-5| + |3 - 8| - |2 \times (-3)| = 5 + 5 - 6 = 10 - 6 = 4.$$
On respecte l'ordre des opérations : les valeurs absolues d'abord, puis additions et soustraction de gauche à droite.

**Étape 3 — Vérification.**
Les trois valeurs absolues sont positives ($5$, $5$ et $6$) et le résultat final $4$ est cohérent avec $10 - 6$.

> **Conclusion.** L'expression vaut $\boxed{4}$.
`,
  "2nde-reels-ex22": r`
**Étape 1 — Utiliser la décomposition du dénominateur.**
On a $8 = 2^3$ : le dénominateur ne contient que le facteur premier $2$, donc la fraction $\frac58$ admet une écriture décimale finie, avec au plus $3$ décimales. Pour la faire apparaître, on multiplie numérateur et dénominateur par $125$ afin d'obtenir le dénominateur $1000$ :
$$\frac58 = \frac{5 \times 125}{8 \times 125} = \frac{625}{1000} = 0{,}625.$$

**Étape 2 — Vérification par la division.**
On peut aussi effectuer la division décimale de $5$ par $8$ : $8 \times 0{,}6 = 4{,}8$, il reste $0{,}2$ ; puis $8 \times 0{,}02 = 0{,}16$, il reste $0{,}04$ ; enfin $8 \times 0{,}005 = 0{,}04$, il reste $0$. Le quotient exact est bien $0{,}625$.

**Étape 3 — Contrôle.**
$8 \times 0{,}625 = 8 \times \frac{625}{1000} = \frac{5000}{1000} = 5$. Le résultat est correct.

> **Conclusion.** L'écriture décimale exacte de $\frac58$ est $\boxed{0,625}$.
`,
  "2nde-reels-ex23": r`
**Étape 1 — Traduire l'inégalité en encadrement.**
Pour $a > 0$, $|u| \le a \iff -a \le u \le a$. Avec $u = 2x - 3$ et $a = 5$ :
$$|2x - 3| \le 5 \iff -5 \le 2x - 3 \le 5.$$

**Étape 2 — Isoler $x$.**
On ajoute $3$ à chaque membre de l'encadrement :
$$-5 + 3 \le 2x \le 5 + 3 \iff -2 \le 2x \le 8.$$
On divise ensuite chaque membre par $2$, qui est strictement positif, donc le sens des inégalités ne change pas :
$$\frac{-2}{2} \le x \le \frac{8}{2} \iff -1 \le x \le 4.$$
L'ensemble des solutions réelles est $[-1\,;\,4]$.

**Étape 3 — Compter les entiers relatifs solutions.**
Les entiers relatifs compris entre $-1$ et $4$ inclus sont $-1, 0, 1, 2, 3, 4$. Leur nombre est $4 - (-1) + 1 = 6$.

**Étape 4 — Vérifier les bornes.**
Pour $x = -1$, $|2(-1) - 3| = |-5| = 5 \le 5$ ; pour $x = 4$, $|2 \times 4 - 3| = |5| = 5 \le 5$. Les bornes conviennent. Pour $x = -2$, $|-4 - 3| = 7 > 5$, et pour $x = 5$, $|10 - 3| = 7 > 5$. Il y a donc bien $6$ entiers.

> **Conclusion.** Il y a $\boxed{6}$ entiers relatifs solutions.
`,
  "2nde-reels-ex24": r`
**Étape 1 — Déterminer l'intersection de $A$ et $B$.**
On a $A = ]-4\,;\,1]$ et $B = [0\,;\,5[$. Un réel appartient à $A \cap B$ si et seulement si $-4 < x \le 1$ et $0 \le x < 5$, c'est-à-dire $0 \le x \le 1$. Donc $A \cap B = [0\,;\,1]$, qui est non vide : les deux intervalles se chevauchent.

**Étape 2 — Écrire la réunion.**
Puisque les intervalles se chevauchent, leur réunion est un intervalle unique. La borne inférieure est celle de $A$, $-4$, qui est exclue (elle n'appartient ni à $A$ ni à $B$). La borne supérieure est celle de $B$, $5$, qui est exclue (elle n'appartient ni à $A$ ni à $B$). Ainsi :
$$A \cup B = ]-4\,;\,5[.$$
On peut vérifier que les intervalles recouvrent bien tout l'espace entre $-4$ et $5$ grâce au chevauchement $[0\,;\,1]$.

**Étape 3 — Lister et compter les entiers relatifs.**
Les entiers relatifs appartenant à $]-4\,;\,5[$ sont :
$$-3, -2, -1, 0, 1, 2, 3, 4.$$
Les bornes $-4$ et $5$ sont exclues. De $-3$ à $4$, il y a $4 - (-3) + 1 = 8$ entiers.

> **Conclusion.** Il y a $\boxed{8}$ entiers relatifs dans $A \cup B$.
`,
  "2nde-reels-ex25": r`
**Étape 1 — Utiliser la règle $|A| = |B|$.**
Pour tous réels $A$ et $B$, $|A| = |B|$ équivaut à $A = B$ ou $A = -B$. En posant $A = 2x - 1$ et $B = x + 3$, l'équation devient :
$$2x - 1 = x + 3 \quad\text{ou}\quad 2x - 1 = -(x + 3).$$

**Étape 2 — Résoudre le premier cas.**
$$2x - 1 = x + 3 \iff 2x - x = 3 + 1 \iff x = 4.$$

**Étape 3 — Résoudre le second cas.**
$$2x - 1 = -x - 3 \iff 2x + x = -3 + 1 \iff 3x = -2 \iff x = -\frac23.$$

**Étape 4 — Vérifier les deux solutions.**
Pour $x = 4$ : $|2 \times 4 - 1| = |7| = 7$ et $|4 + 3| = |7| = 7$. Pour $x = -\frac23$ : $\left|2 \times \left(-\frac23\right) - 1\right| = \left|-\frac43 - \frac33\right| = \left|-\frac73\right| = \frac73$ et $\left|-\frac23 + 3\right| = \left|-\frac23 + \frac93\right| = \frac73$. Les deux solutions sont donc $4$ et $-\frac23$.

**Étape 5 — Calculer le produit des solutions.**
$$4 \times \left(-\frac23\right) = -\frac83 \approx -2{,}667.$$

> **Conclusion.** Le produit des solutions vaut $\boxed{\dfrac{-8}{3} \approx -2,667}$.
`,
  "2nde-reels-ex26": r`
**Étape 1 — Réécrire le membre de droite.**
Pour tout réel $x$, $2|x| = |2x|$ car $2 > 0$. L'équation $|x + 4| = 2|x|$ équivaut donc à $|x + 4| = |2x|$.

**Étape 2 — Utiliser $|A| = |B|$.**
Pour tous réels $A$ et $B$, $|A| = |B| \iff A = B$ ou $A = -B$. On résout donc :
$$x + 4 = 2x \quad\text{ou}\quad x + 4 = -2x.$$

**Étape 3 — Résoudre les deux cas.**
Premier cas : $x + 4 = 2x \iff 4 = 2x - x \iff x = 4$.
Second cas : $x + 4 = -2x \iff 3x = -4 \iff x = -\frac43$.
L'ensemble des solutions est donc $S = \left\{-\frac43\,;\,4\right\}$.

**Étape 4 — Vérifier les solutions.**
Pour $x = 4$ : $|4 + 4| = 8$ et $2|4| = 8$. Pour $x = -\frac43$ : $\left|-\frac43 + 4\right| = \left|\frac83\right| = \frac83$ et $2\left|-\frac43\right| = 2 \times \frac43 = \frac83$. Les deux solutions conviennent ; la plus grande est $4$.

> **Conclusion.** La plus grande solution de l'équation est $\boxed{4}$.
`,
  "2nde-reels-ex27": r`
**Étape 1 — Déterminer le signe de $x^2 - 4$ pour $x \ge 2$.**
Pour $x \ge 2$, on a $x \ge 0$. La fonction carré est strictement croissante sur $[0\,;\,+\infty[$ : de $x \ge 2$ on déduit $x^2 \ge 2^2 = 4$. Par conséquent $x^2 - 4 \ge 0$.

**Étape 2 — Supprimer la valeur absolue.**
Pour tout réel $u \ge 0$, $|u| = u$. En appliquant cette propriété à $u = x^2 - 4$, qui est positif ou nul lorsque $x \ge 2$, on obtient :
$$|x^2 - 4| = x^2 - 4.$$

**Étape 3 — Vérification.**
Pour $x = 3$, $|3^2 - 4| = |9 - 4| = 5$ et $3^2 - 4 = 9 - 4 = 5$. Pour $x = 2$, $|2^2 - 4| = |0| = 0$ et $2^2 - 4 = 0$. La formule $x^2 - 4$ convient pour tout $x \ge 2$.

> **Conclusion.** Pour tout réel $x \ge 2$, l'expression simplifiée est $\boxed{x^2 - 4}$.
`,
  "2nde-reels-ex28": r`
**Étape 1 — Rappeler la propriété fondamentale de la valeur absolue.**
Pour tout réel $x$, la valeur absolue $|x|$ est la distance entre $x$ et $0$ sur la droite réelle. Une distance est toujours positive ou nulle : $|x| \ge 0$.

**Étape 2 — Montrer qu'aucun réel ne peut vérifier l'égalité.**
On cherche les réels $x$ tels que $|x| = -3$. Or $-3 < 0$. D'après l'étape 1, le membre de gauche $|x|$ est toujours positif ou nul, tandis que le membre de droite vaut $-3$, qui est strictement négatif. Une quantité positive ou nulle ne peut pas être égale à un nombre strictement négatif.

**Étape 3 — Décrire l'ensemble des solutions.**
Aucun réel $x$ ne satisfait l'équation : l'ensemble des solutions ne contient aucun élément.

> **Conclusion.** L'équation $|x| = -3$ n'a aucune solution : $S$ est l'ensemble vide, $S = \varnothing$.
`,
  "2nde-reels-ex29": r`
**Étape 1 — Traduire l'inégalité en encadrement.**
Pour $a > 0$, $|u| < a \iff -a < u < a$. Avec $u = x - 2$ et $a = 1$ :
$$|x - 2| < 1 \iff -1 < x - 2 < 1.$$

**Étape 2 — Isoler $x$.**
On ajoute $2$ à chacun des trois membres :
$$-1 + 2 < x < 1 + 2 \iff 1 < x < 3.$$
L'ensemble des solutions est donc l'intervalle ouvert $]1\,;\,3[$.

**Étape 3 — Déterminer le signe de $x$.**
Tout réel $x \in ]1\,;\,3[$ vérifie $x > 1$, et comme $1 > 0$, on a $x > 0$ (et même $x > 1$). Ainsi $x$ est strictement positif : il ne peut pas être nul ni négatif.

**Étape 4 — Vérification.**
Pour $x = 2$, $|2 - 2| = 0 < 1$ et $2 > 0$. Pour $x = 1{,}5$, $|1{,}5 - 2| = 0{,}5 < 1$ et $1{,}5 > 0$. Le signe obtenu est bien positif.

> **Conclusion.** Comme $1 < x < 3$, le réel $x$ est strictement positif.
`,
};
