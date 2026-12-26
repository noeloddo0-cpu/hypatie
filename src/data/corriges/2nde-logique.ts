const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-logique` (Logique, ensembles et raisonnement).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-logique-ex1": r`
**Étape 1 — Identifier la structure de la proposition.**
La proposition à nier est un énoncé universel : elle affirme que pour tout réel $x$, on a $f(x) \le 1$. Elle s'écrit
$$\forall x \in \mathbb{R},\quad f(x) \le 1.$$

**Étape 2 — Appliquer les règles de négation.**
La négation d'un énoncé universel est un énoncé existentiel : le quantificateur « pour tout » devient « il existe », et la propriété est niée. Or la négation de l'inégalité $f(x) \le 1$ est l'inégalité stricte $f(x) > 1$ (et non $f(x) \ge 1$, qui laisse passer l'égalité). On obtient donc
$$\exists x \in \mathbb{R},\quad f(x) > 1,$$
c'est-à-dire : « il existe un réel $x$ tel que $f(x) > 1$ ».

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : le quantificateur « pour tout » n'est pas nié, ce n'est donc pas la négation.
- Proposition C : le quantificateur est bien nié, mais l'inégalité $f(x) \le 1$ est restée identique ; c'est faux.
- Proposition D : le quantificateur reste « pour tout » et $f(x) \ge 1$ n'est pas le contraire de $f(x) \le 1$ ; une valeur telle que $f(x) = 1$ vérifie $f(x) \ge 1$ sans vérifier $f(x) > 1$.

**Étape 4 — Vérification.**
Une proposition et sa négation sont exactement l'une vraie et l'autre fausse. Si l'affirmation « pour tout réel $x$, $f(x) \le 1$ » est fausse, c'est précisément qu'il existe au moins un réel $x$ pour lequel $f(x) > 1$, ce qui est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe un réel $x$ tel que $f(x) > 1$. »
`,
  "2nde-logique-ex2": r`
**Étape 1 — Identifier l'hypothèse et la conclusion.**
L'implication de départ est $P \Rightarrow Q$ avec :
- $P$ : « $n$ est pair » ;
- $Q$ : « $n^2$ est pair ».

**Étape 2 — Écrire la contraposée.**
La contraposée de $P \Rightarrow Q$ est la proposition $\overline{Q} \Rightarrow \overline{P}$ : on inverse l'hypothèse et la conclusion, et on nie les deux. Ici, pour un entier $n$, la négation de « $n^2$ est pair » est « $n^2$ est impair », et la négation de « $n$ est pair » est « $n$ est impair ». La contraposée est donc :
« si $n^2$ est impair, alors $n$ est impair ».

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : « si $n^2$ est pair, alors $n$ est pair » est la réciproque $Q \Rightarrow P$, pas la contraposée.
- Proposition B : « si $n$ est impair, alors $n^2$ est impair » est l'inverse $\overline{P} \Rightarrow \overline{Q}$ (c'est aussi la contraposée de la réciproque) ; elle est vraie, mais ce n'est pas la contraposée demandée.
- Proposition D : elle affirme qu'un entier impair aurait un carré pair, ce qui est faux (par exemple $n = 3$ donne $n^2 = 9$, impair).

**Étape 4 — Vérification.**
L'implication initiale et sa contraposée ont toujours la même valeur de vérité. On sait que si $n$ est pair, $n^2$ est pair ; la contraposée « si $n^2$ est impair, alors $n$ est impair » est donc vraie elle aussi.

> **Conclusion.** La bonne réponse est la proposition C : « Si $n^2$ est impair, alors $n$ est impair. »
`,
  "2nde-logique-ex3": r`
**Étape 1 — Traduire l'inclusion.**
$a \in A \subset B$ signifie que tout élément de $A$ appartient à $B$ : pour tout $x$, $x \in A \Rightarrow x \in B$. On cherche l'égalité d'ensembles équivalente à cette propriété.

**Étape 2 — Montrer que $A \subset B$ entraîne $A \cup B = B$.**
Supposons $A \subset B$. On sait toujours que $B \subset A \cup B$. Réciproquement, soit $x \in A \cup B$ : alors $x \in A$ ou $x \in B$. Dans le premier cas, comme $A \subset B$, on a $x \in B$ ; dans le second cas, $x \in B$ directement. Ainsi $A \cup B \subset B$, d'où l'égalité $A \cup B = B$.

**Étape 3 — Montrer la réciproque.**
Supposons $A \cup B = B$. Or $A \subset A \cup B$ par définition de la réunion, donc $A \subset B$. Les deux propriétés sont donc bien équivalentes.

**Étape 4 — Éliminer les autres propositions.**
- Proposition A : $A \cap B = B$ équivaut à $B \subset A$ (le sens de l'inclusion est inversé).
- Proposition C : $A \cup B = A$ équivaut à $B \subset A$, là encore l'inclusion est inversée.
- Proposition D : $A \cap B = \varnothing$ signifie que $A$ et $B$ sont disjoints, ce qui n'a rien à voir avec une inclusion. Par exemple, avec $A = \{1\}$ et $B = \{2\}$, on a $A \cap B = \varnothing$ alors que $A \not\subset B$.

> **Conclusion.** La bonne réponse est la proposition B : « $A \cup B = B$ »
`,
  "2nde-logique-ex4": r`
**Étape 1 — Comprendre ce qu'est un contre-exemple.**
L'affirmation à réfuter est un énoncé universel : « pour tout réel $x$, $x^2 \ge x$ ». Sa négation est : « il existe un réel $x$ tel que $x^2 < x$ ». Un contre-exemple est donc un réel $x$ pour lequel $x^2$ est strictement plus petit que $x$.

**Étape 2 — Chercher un réel adapté.**
Pour $0 < x < 1$, on a $x^2 = x \times x < x \times 1 = x$ : tout réel strictement compris entre $0$ et $1$ convient. Le plus simple est $x = \dfrac{1}{2}$. Calculons :
$$x^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}
\qquad\text{et}\qquad
x = \frac{1}{2} = \frac{2}{4}.$$

**Étape 3 — Comparer et vérifier.**
Comme $1 < 2$, on a $\dfrac{1}{4} < \dfrac{2}{4}$, donc $x^2 = \dfrac{1}{4} < \dfrac{1}{2} = x$. L'inégalité $x^2 \ge x$ est donc fausse pour $x = \dfrac{1}{2}$ : l'affirmation universelle est bien réfutée.

> **Conclusion.** Un contre-exemple est $x = \frac{1}{2}$ (soit « 1/2 ») : on a $x^2 = \frac{1}{4} < \frac{1}{2} = x$.
`,
  "2nde-logique-ex5": r`
**Étape 1 — Savoir quand une implication est fausse.**
L'implication « $x^2 = 4 \Rightarrow x = 2$ » est de la forme $P \Rightarrow Q$ avec $P$ : « $x^2 = 4$ » et $Q$ : « $x = 2$ ». Elle est fausse pour un réel $x$ précisément lorsque $P$ est vraie et $Q$ est fausse, c'est-à-dire lorsque $x^2 = 4$ et $x \ne 2$.

**Étape 2 — Résoudre l'équation $x^2 = 4$.**
On a $x^2 - 4 = 0$, soit $(x - 2)(x + 2) = 0$. Les deux solutions sont donc $x = 2$ et $x = -2$. Le réel $x = -2$ vérifie $x^2 = (-2)^2 = 4$ sans être égal à $2$ : c'est un contre-exemple.

**Étape 3 — Éliminer les autres propositions.**
- Proposition A, $x = 0$ : $0^2 = 0 \ne 4$, l'hypothèse est fausse, donc $x = 0$ ne réfute rien.
- Proposition C, $x = \dfrac{1}{2}$ : $\left(\dfrac{1}{2}\right)^2 = \dfrac{1}{4} \ne 4$, l'hypothèse est encore fausse.
- Proposition D, $x = 4$ : $4^2 = 16 \ne 4$, l'hypothèse est fausse également.

Seul $x = -2$ rend l'hypothèse vraie et la conclusion fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $x = -2$ »
`,
  "2nde-logique-ex6": r`
**Étape 1 — Écrire un entier impair.**
Tout entier impair $n$ s'écrit $n = 2k + 1$ avec $k \in \mathbb{Z}$. Cette écriture traduit exactement le fait que $n$ n'est pas divisible par $2$.

**Étape 2 — Développer $n^2$.**
En utilisant l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$ :
$$n^2 = (2k + 1)^2 = (2k)^2 + 2 \times (2k) \times 1 + 1^2 = 4k^2 + 4k + 1.$$

**Étape 3 — Faire apparaître une division par $4$.**
On factorise les deux premiers termes par $4$ :
$$n^2 = 4(k^2 + k) + 1 = 4m + 1
\qquad\text{avec}\qquad m = k^2 + k \in \mathbb{Z}.$$
On a bien $0 \le 1 < 4$. Cette écriture est donc la division euclidienne de $n^2$ par $4$ : le quotient est $m = k^2 + k$ et le reste est $1$.

**Étape 4 — Vérification sur des exemples.**
- Pour $n = 3$ (soit $k = 1$) : $n^2 = 9 = 4 \times 2 + 1$, reste $1$.
- Pour $n = 5$ (soit $k = 2$) : $n^2 = 25 = 4 \times 6 + 1$, reste $1$.
- Pour $n = 1$ (soit $k = 0$) : $n^2 = 1 = 4 \times 0 + 1$, reste $1$.

Le reste de la division euclidienne de $n^2$ par $4$ est donc toujours $1$.

> **Conclusion.** Le reste de la division euclidienne de $n^2$ par $4$ est $\boxed{1}$.
`,
  "2nde-logique-ex7": r`
**Étape 1 — Identifier la structure de la proposition.**
La proposition à nier est un énoncé existentiel : il existe un réel $x$ dont le carré vaut $2$. On l'écrit
$$\exists x \in \mathbb{R},\quad x^2 = 2.$$

**Étape 2 — Appliquer les règles de négation.**
La négation d'un énoncé existentiel est un énoncé universel : « il existe » devient « pour tout », et l'égalité $x^2 = 2$ est niée en $x^2 \ne 2$. On obtient donc
$$\forall x \in \mathbb{R},\quad x^2 \ne 2,$$
c'est-à-dire : « pour tout réel $x$, $x^2 \ne 2$ ».

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : le quantificateur « il existe » n'est pas nié ; c'est faux.
- Proposition C : le quantificateur est nié, mais l'égalité $x^2 = 2$ n'a pas été niée ; c'est faux.
- Proposition D : « il n'existe aucun réel $x$ tel que $x^2 \ge 2$ » équivaut à « pour tout réel $x$, $x^2 < 2$ », ce qui n'est pas la négation demandée (on a remplacé $x^2 = 2$ par $x^2 \ge 2$, puis nié cette autre inégalité). Par exemple, $x = 2$ vérifie $x^2 = 4 \ne 2$ mais pas $x^2 < 2$.

**Étape 4 — Vérification.**
La négation obtenue est bien « pour tout réel $x$, $x^2 \ne 2$ ». Elle est fausse, car $x = \sqrt{2}$ vérifie $x^2 = 2$ : cela confirme que la proposition initiale « il existe un réel $x$ tel que $x^2 = 2$ » était vraie.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout réel $x$, $x^2 \ne 2$. »
`,
  "2nde-logique-ex8": r`
**Étape 1 — Étudier la proposition A : $x^2 \ge 0$.**
Pour tout réel $x$, le carré $x^2 = x \times x$ est positif ou nul : c'est une propriété fondamentale des réels. On a $x^2 = 0$ seulement lorsque $x = 0$, et $x^2 > 0$ sinon. La proposition A est donc vraie pour tout réel $x$.

**Étape 2 — Étudier la proposition B : $x^2 \ge x$.**
Cette proposition est fausse. Il suffit d'un contre-exemple : pour $x = \dfrac{1}{2}$, on a
$$x^2 = \frac{1}{4} \qquad\text{et}\qquad x = \frac{1}{2} = \frac{2}{4},$$
donc $x^2 = \dfrac{1}{4} < \dfrac{1}{2} = x$. L'inégalité $x^2 \ge x$ n'est pas vraie pour tout réel $x$.

**Étape 3 — Étudier la proposition C : $(x+1)^2 \ge 0$.**
Pour tout réel $x$, le nombre $x + 1$ est un réel, et le carré de tout réel est positif ou nul. Donc $(x+1)^2 \ge 0$ pour tout réel $x$ (avec égalité seulement si $x = -1$). La proposition C est vraie.

**Étape 4 — Étudier la proposition D : $x^2 + 1 \ge 2x$.**
On fait passer $2x$ dans le membre de gauche :
$$x^2 + 1 \ge 2x \iff x^2 - 2x + 1 \ge 0 \iff (x - 1)^2 \ge 0.$$
Or $(x-1)^2 \ge 0$ est vrai pour tout réel $x$ (carré d'un réel). Comme les inégalités sont équivalentes, $x^2 + 1 \ge 2x$ est vraie pour tout réel $x$. La proposition D est vraie.

**Étape 5 — Bilan.**
Les propositions A, C et D sont vraies pour tout réel $x$ ; seule la proposition B est réfutée par $x = \dfrac{1}{2}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 \ge 0$ », la proposition C : « $(x+1)^2 \ge 0$ » et la proposition D : « $x^2 + 1 \ge 2x$ ».
`,
  "2nde-logique-ex9": r`
**Étape 1 — Traduire la double inégalité.**
On cherche les entiers relatifs $x$ tels que $-3 \le x < 4$. Cela signifie que $x$ est supérieur ou égal à $-3$ et strictement inférieur à $4$.

**Étape 2 — Lister les entiers qui conviennent.**
Les entiers compris entre $-3$ et $4$ sont, dans l'ordre croissant :
$$-3\,;\, -2\,;\, -1\,;\, 0\,;\, 1\,;\, 2\,;\, 3\,;\, 4.$$
La borne $-3$ est incluse car l'inégalité est large ($\le$). En revanche, la borne $4$ est exclue car l'inégalité est stricte ($<$). On garde donc :
$$-3\,;\, -2\,;\, -1\,;\, 0\,;\, 1\,;\, 2\,;\, 3.$$

**Étape 3 — Compter et vérifier.**
On compte les entiers de la liste : $-3$ (1), $-2$ (2), $-1$ (3), $0$ (4), $1$ (5), $2$ (6), $3$ (7). On retrouve le compte par la formule : de $-3$ à $3$ inclus, il y a $3 - (-3) + 1 = 3 + 3 + 1 = 7$ entiers. Vérifions les bornes : $-3$ convient car $-3 \le -3 < 4$, $3$ convient car $-3 \le 3 < 4$, et $4$ ne convient pas car $4 < 4$ est faux.

> **Conclusion.** Il y a $\boxed{7}$ entiers relatifs $x$ qui vérifient $-3 \le x < 4$.
`,
  "2nde-logique-ex10": r`
**Étape 1 — Identifier l'implication et sa contraposée.**
On veut démontrer $P \Rightarrow Q$ avec $P$ : « $n^2$ est divisible par $3$ » et $Q$ : « $n$ est divisible par $3$ ». La contraposée est $\overline{Q} \Rightarrow \overline{P}$ :
« si $n$ n'est pas divisible par $3$, alors $n^2$ n'est pas divisible par $3$ ». Une rédaction correcte par contraposée doit donc partir de « $n$ n'est pas divisible par $3$ ».

**Étape 2 — Traiter les deux restes possibles.**
Par la division euclidienne par $3$, tout entier $n$ s'écrit $n = 3k + r$ avec $r \in \{0\,;\,1\,;\,2\}$. Dire que $n$ n'est pas divisible par $3$ signifie que $r = 1$ ou $r = 2$, donc $n = 3k + 1$ ou $n = 3k + 2$.

**Étape 3 — Développer le premier cas.**
Si $n = 3k + 1$, alors
$$n^2 = (3k+1)^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1.$$
Le reste de la division de $n^2$ par $3$ est $1$, donc $n^2$ n'est pas divisible par $3$.

**Étape 4 — Développer le second cas.**
Si $n = 3k + 2$, alors
$$n^2 = (3k+2)^2 = 9k^2 + 12k + 4 = 9k^2 + 12k + 3 + 1 = 3(3k^2 + 4k + 1) + 1.$$
Le reste est encore $1$, donc $n^2$ n'est pas divisible par $3$. Dans tous les cas, la contraposée est vraie, donc l'implication initiale est vraie.

**Étape 5 — Éliminer les autres rédactions.**
- Proposition B : elle part de « $n$ est divisible par $3$ » et prouve que $n^2$ l'est : c'est la réciproque, pas la contraposée.
- Proposition C : elle part de « $n^2$ n'est pas divisible par $3$ », qui est la conclusion de la contraposée cherchée, pour prouver « $n$ n'est pas divisible par $3$ » : ce n'est pas la bonne implication (c'est la contraposée de la réciproque) et la déduction finale n'est pas justifiée.
- Proposition D : elle ne traite que le cas $n = 3k + 1$ et oublie le cas $n = 3k + 2$ ; de plus le développement est faux car $(3k+1)^2 = 9k^2 + 6k + 1$ et non $9k^2 + 3k + 1$.

> **Conclusion.** La bonne réponse est la proposition A : « Si $n$ n'est pas divisible par $3$, alors $n = 3k+1$ ou $n = 3k+2$. Dans le premier cas $n^2 = 9k^2+6k+1 = 3(3k^2+2k)+1$ ; dans le second $n^2 = 9k^2+12k+4 = 3(3k^2+4k+1)+1$. Donc $n^2$ n'est pas divisible par $3$. »
`,
  "2nde-logique-ex11": r`
**Étape 1 — Démontrer la première loi de De Morgan (proposition A).**
Soit $x \in E$. Dire que $x \in \overline{A \cap B}$ signifie que $x \notin A \cap B$, c'est-à-dire que $x$ n'appartient pas à la fois à $A$ et à $B$ : donc $x \notin A$ ou $x \notin B$. Cela équivaut à $x \in \overline{A}$ ou $x \in \overline{B}$, soit $x \in \overline{A} \cup \overline{B}$. Ainsi
$$\overline{A \cap B} = \overline{A} \cup \overline{B}.$$
La proposition A est vraie.

**Étape 2 — Démontrer la seconde loi de De Morgan (proposition B).**
De même, $x \in \overline{A \cup B}$ signifie que $x \notin A \cup B$, c'est-à-dire que $x$ n'est ni dans $A$ ni dans $B$ : donc $x \notin A$ et $x \notin B$. Cela équivaut à $x \in \overline{A} \cap \overline{B}$. Ainsi
$$\overline{A \cup B} = \overline{A} \cap \overline{B}.$$
La proposition B est vraie.

**Étape 3 — Réfuter la proposition C.**
La proposition C affirme $\overline{A \cup B} = \overline{A} \cup \overline{B}$. Prenons $E = \{1\,;\,2\}$, $A = \{1\}$ et $B = \{2\}$. Alors $A \cup B = E$, donc $\overline{A \cup B} = \varnothing$. Mais $\overline{A} = \{2\}$ et $\overline{B} = \{1\}$, d'où $\overline{A} \cup \overline{B} = \{1\,;\,2\} \ne \varnothing$. La proposition C est fausse en général.

**Étape 4 — Réfuter la proposition D.**
La vraie distributivité est $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$, avec $A \cap C$ et non $C$. Avec $E = \{1\,;\,2\}$, $A = \varnothing$, $B = \{1\}$ et $C = \{1\}$, le membre de gauche vaut $A \cap (B \cup C) = \varnothing$, tandis que le membre de droite vaut $(A \cap B) \cup C = \varnothing \cup \{1\} = \{1\}$. Les deux membres diffèrent : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overline{A \cap B} = \overline{A} \cup \overline{B}$ » et la proposition B : « $\overline{A \cup B} = \overline{A} \cap \overline{B}$ ».
`,
  "2nde-logique-ex12": r`
**Étape 1 — Repérer les quantificateurs et leur ordre.**
La proposition s'écrit
$$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ \lvert u_n - \ell \rvert \le \varepsilon.$$
Elle enchaîne trois quantificateurs : $\forall \varepsilon > 0$, puis $\exists N \in \mathbb{N}$, puis $\forall n \ge N$.

**Étape 2 — Nier de gauche à droite.**
Pour nier une proposition quantifiée, on conserve l'ordre des quantificateurs, on remplace chaque $\forall$ par $\exists$ et chaque $\exists$ par $\forall$, puis on nie le dernier énoncé.
- $\forall \varepsilon > 0$ devient $\exists \varepsilon > 0$ ;
- $\exists N \in \mathbb{N}$ devient $\forall N \in \mathbb{N}$ ;
- $\forall n \ge N$ devient $\exists n \ge N$ ;
- l'inégalité $\lvert u_n - \ell \rvert \le \varepsilon$ devient $\lvert u_n - \ell \rvert > \varepsilon$ (le contraire de $\le$ est $>$, pas $\ge$).

**Étape 3 — Écrire la négation obtenue.**
On obtient :
$$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ \lvert u_n - \ell \rvert > \varepsilon.$$

**Étape 4 — Éliminer les autres propositions.**
- Proposition B : elle garde $\forall \varepsilon > 0$ et $\exists N$ ; les deux premiers quantificateurs ne sont pas niés.
- Proposition C : elle garde $\exists N$ et remplace $\le$ par $\ge$, ce qui n'est pas la négation de $\le$.
- Proposition D : les quantificateurs sont bien inversés ($\exists \varepsilon$, puis $\forall N$, puis $\exists n$), mais la dernière inégalité est $\lvert u_n - \ell \rvert \ge \varepsilon$ au lieu de $\lvert u_n - \ell \rvert > \varepsilon$. Or la négation de $\le$ est strictement $>$, pas $\ge$ : si $\lvert u_n - \ell \rvert = \varepsilon$, l'inégalité $\le$ est vraie et sa négation doit être fausse, alors que $\ge$ est vraie. La proposition D n'est donc pas la négation.

Seule la proposition A suit exactement les règles.

> **Conclusion.** La bonne réponse est la proposition A : « $\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ |u_n - \ell| > \varepsilon$ »
`,
  "2nde-logique-ex13": r`
**Question 1 — Compter les éléments de $A$ et de $B$.**

**Étape 1 — Multiples de $3$ dans $E$.**
Les multiples de $3$ appartenant à $E = \{1\,;\,2\,;\,\dots\,;\,30\}$ sont $3 \times 1$, $3 \times 2$, ..., $3 \times 10 = 30$. Comme $30 = 3 \times 10$, il y en a exactement $10$ :
$$A = \{3\,;\,6\,;\,9\,;\,12\,;\,15\,;\,18\,;\,21\,;\,24\,;\,27\,;\,30\}, \qquad \operatorname{Card}(A) = 10.$$

**Étape 2 — Multiples de $5$ dans $E$.**
Les multiples de $5$ de $E$ sont $5 \times 1$, $5 \times 2$, ..., $5 \times 6 = 30$. Comme $30 = 5 \times 6$, il y en a $6$ :
$$B = \{5\,;\,10\,;\,15\,;\,20\,;\,25\,;\,30\}, \qquad \operatorname{Card}(B) = 6.$$

**Question 2 — Déterminer $A \cap B$ et en déduire $\operatorname{Card}(A \cup B)$.**

**Étape 1 — Caractériser les éléments de $A \cap B$.**
Un entier appartient à $A \cap B$ s'il est divisible à la fois par $3$ et par $5$. Comme $3$ et $5$ sont premiers entre eux ($\operatorname{PGCD}(3,5) = 1$), cela équivaut à être divisible par $3 \times 5 = 15$. Les multiples de $15$ dans $E$ sont $15$ et $30$ :
$$A \cap B = \{15\,;\,30\}, \qquad \operatorname{Card}(A \cap B) = 2.$$

**Étape 2 — Appliquer la formule du crible.**
Pour deux ensembles finis $A$ et $B$, on a
$$\operatorname{Card}(A \cup B) = \operatorname{Card}(A) + \operatorname{Card}(B) - \operatorname{Card}(A \cap B).$$
Ici :
$$\operatorname{Card}(A \cup B) = 10 + 6 - 2 = 14.$$

**Question 3 — Compter les entiers divisibles ni par $3$ ni par $5$.**

**Étape 1 — Passer au complémentaire.**
Les entiers de $E$ qui sont divisibles par $3$ ou par $5$ sont exactement les éléments de $A \cup B$, au nombre de $14$. Les entiers qui ne sont divisibles ni par $3$ ni par $5$ sont ceux de $E$ qui n'appartiennent pas à $A \cup B$. Leur nombre est donc
$$30 - 14 = 16.$$

**Étape 2 — Vérifier en listant les entiers.**
Les entiers de $E$ ni multiples de $3$ ni multiples de $5$ sont :
$$1\,;\,2\,;\,4\,;\,7\,;\,8\,;\,11\,;\,13\,;\,14\,;\,16\,;\,17\,;\,19\,;\,22\,;\,23\,;\,26\,;\,28\,;\,29.$$
On en compte bien $16$, ce qui confirme le calcul.

> **Conclusion.** Le nombre d'entiers de $E$ divisibles ni par $3$ ni par $5$ est $\boxed{16}$.
`,
  "2nde-logique-ex14": r`
**Question 1 — Le trésor est dans $A$.**

**Étape 1 — Traduire les trois inscriptions.**
- Inscription de $A$ : « le trésor n'est pas dans $A$ ».
- Inscription de $B$ : « le trésor est dans $A$ ».
- Inscription de $C$ : « le trésor n'est pas dans $B$ ».

**Étape 2 — Évaluer chaque inscription si le trésor est dans $A$.**
- Inscription de $A$ : fausse, puisque le trésor est justement dans $A$.
- Inscription de $B$ : vraie, puisque le trésor est dans $A$.
- Inscription de $C$ : vraie, car le trésor étant dans $A$, il n'est pas dans $B$.

**Étape 3 — Conclure pour ce cas.**
Il y a $2$ inscriptions vraies. Or l'énoncé impose qu'exactement une inscription soit vraie : ce cas est donc incompatible avec l'énoncé.

**Question 2 — Le trésor est dans $B$.**

**Étape 1 — Évaluer chaque inscription si le trésor est dans $B$.**
- Inscription de $A$ : vraie, car le trésor est dans $B$ et non dans $A$.
- Inscription de $B$ : fausse, car le trésor n'est pas dans $A$.
- Inscription de $C$ : fausse, car le trésor est dans $B$.

**Étape 2 — Conclure pour ce cas.**
Il y a exactement $1$ inscription vraie (celle de $A$). Ce cas est donc compatible avec l'énoncé.

**Question 3 — En déduire où se trouve le trésor et choisir la bonne proposition.**

**Étape 1 — Écarter le dernier cas possible : le trésor dans $C$.**
Si le trésor est dans $C$ :
- inscription de $A$ : vraie (le trésor n'est pas dans $A$) ;
- inscription de $B$ : fausse (le trésor n'est pas dans $A$) ;
- inscription de $C$ : vraie (le trésor n'est pas dans $B$).

Il y a $2$ inscriptions vraies, ce qui est exclu.

**Étape 2 — Éliminer les propositions.**
- Proposition A : le trésor dans $A$ donne $2$ inscriptions vraies, ce n'est pas compatible.
- Proposition C : le trésor dans $C$ donne aussi $2$ inscriptions vraies, ce n'est pas compatible.
- Proposition D : les trois emplacements possibles ont été étudiés de façon exhaustive, et un seul convient ; on peut donc savoir où se trouve le trésor.
- Proposition B : le trésor dans $B$ donne exactement $1$ inscription vraie ; c'est le seul cas possible.

> **Conclusion.** La bonne réponse est la proposition B : « Le trésor est dans $B$. »
`,
  "2nde-logique-ex15": r`
**Étape 1 — Identifier l'hypothèse et la conclusion.**
L'implication est $P \Rightarrow Q$ avec :
- $P$ : « $ABCD$ est un carré » ;
- $Q$ : « les diagonales de $ABCD$ ont la même longueur ».

**Étape 2 — Utiliser la négation d'une implication.**
L'implication $P \Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ est fausse. Sa négation est donc $P$ et $\overline{Q}$ :
« $ABCD$ est un carré et ses diagonales n'ont pas la même longueur ». C'est exactement la proposition C.

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : « si $ABCD$ n'est pas un carré, alors ses diagonales n'ont pas la même longueur » est l'inverse de l'implication (contraposée de la réciproque) ; ce n'est pas sa négation. De plus, un rectangle non carré a des diagonales de même longueur, donc cette proposition est fausse.
- Proposition B : « si les diagonales n'ont pas la même longueur, alors $ABCD$ n'est pas un carré » est la contraposée de l'implication. Elle est équivalente à l'implication, donc vraie, et ne peut pas être sa négation.
- Proposition D : « $ABCD$ n'est pas un carré et ses diagonales ont la même longueur » n'est pas la négation : un quadrilatère non carré peut avoir des diagonales de même longueur (par exemple un rectangle non carré), donc cette situation ne contredit pas l'implication. La négation exige « $ABCD$ est un carré ».

**Étape 4 — Vérification.**
Si $ABCD$ est un carré, ses diagonales ont bien la même longueur : l'implication initiale est vraie. Sa négation, qui affirme qu'un carré aurait des diagonales de longueurs différentes, est donc fausse, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition C : « $ABCD$ est un carré et ses diagonales n'ont pas la même longueur. »
`,
  "2nde-logique-ex16": r`
**Étape 1 — Identifier la forme de l'implication.**
L'implication est $P \Rightarrow Q$ avec :
- $P$ : « $n^2$ est impair » ;
- $Q$ : « $n$ est pair ».

Pour montrer qu'une implication est fausse, il suffit de trouver un entier $n$ pour lequel $P$ est vraie et $Q$ est fausse, c'est-à-dire un entier $n$ tel que $n^2$ soit impair et $n$ ne soit pas pair.

**Étape 2 — Chercher un contre-exemple.**
Prenons $n = 3$. Alors $n^2 = 3^2 = 9$, qui est un entier impair : l'hypothèse $P$ est vraie. En revanche, $n = 3$ est impair, donc il n'est pas pair : la conclusion $Q$ est fausse. L'implication est donc fausse pour cet entier $n$, qui est un contre-exemple.

**Étape 3 — Vérifier et éviter un mauvais exemple.**
Bien sûr, $n = 2$ ne réfute rien : $n^2 = 4$ est pair, donc l'hypothèse « $n^2$ est impair » est fausse et l'implication n'est pas mise en défaut. En réalité, pour tout entier impair $n$, $n^2$ est impair et $n$ n'est pas pair : l'implication est donc fausse pour tous les entiers impairs.

> **Conclusion.** L'implication est **fausse** : le cas $n = 3$ la réfute, car $3^2 = 9$ est impair alors que $3$ n'est pas pair.
`,
  "2nde-logique-ex17": r`
**Étape 1 — Rappeler la signification des opérations.**
Pour $A = [-3\,;\,2]$ et $B = ]-1\,;\,5]$ :
- $x \in A \cap B$ signifie que $x$ appartient à la fois à $A$ et à $B$ ;
- $x \in A \cup B$ signifie que $x$ appartient à $A$ ou à $B$ (au moins l'un des deux).

**Étape 2 — Déterminer l'intersection $A \cap B$.**
Les conditions sont $-3 \le x \le 2$ et $-1 < x \le 5$. Comme $-1 > -3$ et $2 < 5$, les conditions les plus restrictives sont $-1 < x \le 2$. Ainsi :
$$A \cap B = ]-1\,;\,2].$$
Vérifions les bornes : $-1$ est exclu de $B$ (crochet ouvert), donc exclu de l'intersection ; $2$ appartient à $A$ et à $B$ (car $-1 < 2 \le 5$), donc inclus. La proposition A est vraie ; la proposition C est fausse car elle inclut $-1$, qui n'appartient pas à $B$.

**Étape 3 — Déterminer la réunion $A \cup B$.**
La réunion relie les deux intervalles. Ils se chevauchent sur $]-1\,;\,2]$, donc il n'y a aucun « trou » entre eux. La plus petite valeur est $-3$, qui appartient à $A$ (crochet fermé) ; la plus grande est $5$, qui appartient à $B$ (crochet fermé). On a donc :
$$A \cup B = [-3\,;\,5].$$
La proposition B est vraie ; la proposition D est fausse car elle exclut $-3$ et $5$, qui appartiennent respectivement à $A$ et à $B$.

**Étape 4 — Vérification croisée.**
On peut tester quelques valeurs : $0 \in A \cap B$ et $0 \in ]-1\,;\,2]$ ; $-1 \notin B$ donc $-1 \notin A \cap B$ ; $4 \in B$ donc $4 \in A \cup B$ ; $-3 \in A$ donc $-3 \in A \cup B$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \cap B = ]-1\,;\,2]$ » et la proposition B : « $A \cup B = [-3\,;\,5]$ ».
`,
  "2nde-logique-ex18": r`
**Étape 1 — Déterminer les éléments de $A$.**
L'ensemble $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$ contient les entiers de $1$ à $8$. Les éléments de $A$ sont ceux qui sont pairs :
$$A = \{2\,;\,4\,;\,6\,;\,8\}, \qquad \operatorname{Card}(A) = 4.$$

**Étape 2 — Déterminer le complémentaire $\overline{A}$.**
Le complémentaire de $A$ dans $E$ est l'ensemble des éléments de $E$ qui n'appartiennent pas à $A$, c'est-à-dire les entiers impairs de $E$ :
$$\overline{A} = E \setminus A = \{1\,;\,3\,;\,5\,;\,7\}.$$
On compte $4$ éléments. On pouvait aussi calculer directement :
$$\operatorname{Card}(\overline{A}) = \operatorname{Card}(E) - \operatorname{Card}(A) = 8 - 4 = 4.$$

**Étape 3 — Vérification.**
Les ensembles $A$ et $\overline{A}$ sont disjoints et leur réunion vaut $E$ : $A \cap \overline{A} = \varnothing$ et $A \cup \overline{A} = E$. On vérifie bien $4 + 4 = 8 = \operatorname{Card}(E)$.

> **Conclusion.** Le complémentaire $\overline{A}$ possède $\boxed{4}$ éléments.
`,
  "2nde-logique-ex19": r`
**Étape 1 — Déterminer l'union par listage.**
On a $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\,;\,7\}$. L'union $A \cup B$ rassemble tous les éléments de $A$ et de $B$, sans répéter ceux qui sont dans les deux :
$$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}.$$
En comptant, on trouve $7$ éléments.

**Étape 2 — Vérifier avec la formule du crible.**
On a $\operatorname{Card}(A) = 4$ et $\operatorname{Card}(B) = 5$. L'intersection est
$$A \cap B = \{3\,;\,4\}, \qquad \operatorname{Card}(A \cap B) = 2.$$
La formule du crible donne :
$$\operatorname{Card}(A \cup B) = \operatorname{Card}(A) + \operatorname{Card}(B) - \operatorname{Card}(A \cap B) = 4 + 5 - 2 = 7.$$

**Étape 3 — Contrôle par catégories.**
Les éléments propres à $A$ sont $1$ et $2$ ($2$ éléments) ; ceux propres à $B$ sont $5$, $6$ et $7$ ($3$ éléments) ; les éléments communs sont $3$ et $4$ ($2$ éléments). Au total : $2 + 3 + 2 = 7$. Les deux méthodes concordent.

> **Conclusion.** L'ensemble $A \cup B$ possède $\boxed{7}$ éléments.
`,
  "2nde-logique-ex20": r`
**Étape 1 — Étudier l'implication de départ.**
L'implication est $P \Rightarrow Q$ avec $P$ : « $x = 2$ » et $Q$ : « $x^2 = 4$ ». Si $x = 2$, alors $x^2 = 2^2 = 4$ : cette implication est vraie.

**Étape 2 — Étudier la réciproque.**
La réciproque est $Q \Rightarrow P$ : « si $x^2 = 4$, alors $x = 2$ ». Cette implication est fausse : pour $x = -2$, on a $x^2 = (-2)^2 = 4$, mais $x = -2 \ne 2$. Ainsi la proposition A est vraie (elle énonce correctement la réciproque et affirme qu'elle est fausse), tandis que la proposition C est fausse.

**Étape 3 — Étudier la contraposée.**
La contraposée de $P \Rightarrow Q$ est $\overline{Q} \Rightarrow \overline{P}$ : « si $x^2 \ne 4$, alors $x \ne 2$ ». Elle est équivalente à l'implication initiale, donc vraie. On peut aussi le vérifier directement : si $x^2 \ne 4$ et si l'on avait $x = 2$, alors $x^2 = 4$, ce qui contredit $x^2 \ne 4$. Donc la proposition B est vraie et la proposition D est fausse.

**Étape 4 — Bilan.**
Les affirmations vraies sont A et B ; C est fausse car la réciproque n'est pas vraie, et D est fausse car la contraposée est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sa réciproque est « si $x^2 = 4$, alors $x = 2$ » et elle est fausse. » et la proposition B : « Sa contraposée est « si $x^2 \ne 4$, alors $x \ne 2$ » et elle est vraie. »
`,
  "2nde-logique-ex21": r`
**Étape 1 — Repérer la structure de la proposition.**
La proposition à nier s'écrit
$$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y > 0.$$
Elle commence par un quantificateur existentiel $\exists x \in \mathbb{R}$, suivi d'un quantificateur universel $\forall y \in \mathbb{R}$.

**Étape 2 — Nier les quantificateurs dans l'ordre.**
La règle de négation est : $\exists$ devient $\forall$, $\forall$ devient $\exists$, sans changer l'ordre des quantificateurs.
- $\exists x \in \mathbb{R}$ devient $\forall x \in \mathbb{R}$ ;
- $\forall y \in \mathbb{R}$ devient $\exists y \in \mathbb{R}$ ;
- l'inégalité $x + y > 0$ devient $x + y \le 0$ (le contraire de l'inégalité stricte $>$ est l'inégalité large $\le$).

**Étape 3 — Écrire la négation.**
On obtient :
$$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \le 0.$$
C'est exactement la proposition A.

**Étape 4 — Éliminer les autres propositions.**
- Proposition B : elle garde $\forall y$ au lieu de $\exists y$, donc le second quantificateur n'est pas nié.
- Proposition C : elle garde $\exists x$ au lieu de $\forall x$, donc le premier quantificateur n'est pas nié.
- Proposition D : elle garde $\exists x$ et enchaîne avec $\forall y$, ce qui n'inverse pas les quantificateurs correctement.

**Étape 5 — Vérification.**
La négation obtenue est d'ailleurs vraie : pour tout réel $x$, on peut choisir $y = -x$, et alors $x + y = x - x = 0 \le 0$. Cela confirme que la proposition initiale $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y > 0$ est fausse (pour tout $x$ fixé, $y = -x - 1$ donne $x + y = -1 \le 0$).

> **Conclusion.** La bonne réponse est la proposition A : « $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \le 0$ »
`,
  "2nde-logique-ex22": r`
**Étape 1 — Remplacer $n$ par son expression.**
Un entier pair s'écrit $n = 2x$ avec $x \in \mathbb{Z}$. On remplace $n$ par $2x$ dans $n^2 + 2n$ :
$$n^2 + 2n = (2x)^2 + 2 \times (2x).$$

**Étape 2 — Développer chaque terme.**
D'une part, $(2x)^2 = 2^2 \times x^2 = 4x^2$. D'autre part, $2 \times (2x) = (2 \times 2)x = 4x$. On obtient donc :
$$n^2 + 2n = 4x^2 + 4x.$$

**Étape 3 — Vérification sur un exemple.**
Prenons $x = 3$, donc $n = 2 \times 3 = 6$. Directement : $n^2 + 2n = 6^2 + 2 \times 6 = 36 + 12 = 48$. Avec l'expression trouvée : $4x^2 + 4x = 4 \times 3^2 + 4 \times 3 = 4 \times 9 + 12 = 36 + 12 = 48$. Les deux résultats concordent.

**Étape 4 — Remarque (hors réponse demandée).**
On peut factoriser $4x^2 + 4x = 4x(x + 1)$. Comme $x(x+1)$ est le produit de deux entiers consécutifs, il est pair ; ainsi $n^2 + 2n$ est toujours divisible par $8$. La forme développée demandée reste $4x^2 + 4x$.

> **Conclusion.** L'expression développée est $n^2 + 2n = \boxed{4x^2 + 4x}$.
`,
  "2nde-logique-ex23": r`
**Étape 1 — Comprendre ce qu'est une partie de $E$.**
Une partie (ou sous-ensemble) de $E = \{a\,;\,b\,;\,c\,;\,d\,;\,e\}$ est un ensemble formé d'éléments de $E$. Pour la construire, on examine chacun des $5$ éléments de $E$ et on décide, de façon indépendante, s'il appartient à la partie ou non.

**Étape 2 — Compter les choix.**
Pour l'élément $a$, il y a $2$ possibilités : il est dans la partie ou il n'y est pas. De même pour $b$, pour $c$, pour $d$ et pour $e$. Le nombre total de parties est donc le produit de ces choix :
$$2 \times 2 \times 2 \times 2 \times 2 = 2^5 = 32.$$

**Étape 3 — Vérification par le nombre d'éléments.**
On peut aussi classer les parties selon leur nombre d'éléments :
- $0$ élément : $1$ partie (l'ensemble vide $\varnothing$) ;
- $1$ élément : $5$ parties ;
- $2$ éléments : $10$ parties ;
- $3$ éléments : $10$ parties ;
- $4$ éléments : $5$ parties ;
- $5$ éléments : $1$ partie ($E$ lui-même).

Il y a bien $1 + 5 + 10 + 10 + 5 + 1 = 32$ parties au total.

> **Conclusion.** L'ensemble $E$ possède $\boxed{32}$ parties.
`,
  "2nde-logique-ex24": r`
**Étape 1 — Modéliser la situation avec des ensembles.**
Notons $M$ l'ensemble des élèves qui font de la musique et $S$ l'ensemble des élèves qui font du sport, parmi les $60$ élèves. L'énoncé donne :
$$\operatorname{Card}(M) = 35, \qquad \operatorname{Card}(S) = 28, \qquad \operatorname{Card}(M \cap S) = 12.$$

**Étape 2 — Compter les élèves qui pratiquent au moins une activité.**
Les élèves qui font de la musique ou du sport forment l'ensemble $M \cup S$. La formule du crible donne :
$$\operatorname{Card}(M \cup S) = \operatorname{Card}(M) + \operatorname{Card}(S) - \operatorname{Card}(M \cap S) = 35 + 28 - 12 = 63 - 12 = 51.$$
On retire $12$ car les élèves qui pratiquent les deux activités ont été comptés deux fois, une fois dans $M$ et une fois dans $S$.

**Étape 3 — Compter les élèves qui ne pratiquent ni l'un ni l'autre.**
Ces élèves sont ceux qui n'appartiennent pas à $M \cup S$. Leur nombre est donc :
$$60 - 51 = 9.$$

**Étape 4 — Vérification par catégories.**
- Musique seulement : $35 - 12 = 23$ élèves.
- Sport seulement : $28 - 12 = 16$ élèves.
- Les deux : $12$ élèves.
- Ni l'un ni l'autre : $9$ élèves.

On vérifie que $23 + 16 + 12 + 9 = 60$, ce qui confirme le résultat.

> **Conclusion.** Il y a $\boxed{9}$ élèves qui ne pratiquent ni la musique ni le sport.
`,
  "2nde-logique-ex25": r`
**Étape 1 — Tester $n = 40$.**
Calculons la valeur de $n^2 + n + 41$ pour $n = 40$ :
$$40^2 + 40 + 41 = 1600 + 40 + 41 = 1681.$$
Or on peut factoriser :
$$40^2 + 40 + 41 = 40 \times 40 + 40 + 41 = 40 \times 41 + 41 = 41 \times (40 + 1) = 41 \times 41 = 41^2.$$
Donc $40^2 + 40 + 41 = 1681 = 41^2$ n'est pas un nombre premier : $n = 40$ réfute la propriété.

**Étape 2 — Vérifier que $n = 40$ est bien le plus petit contre-exemple.**
Pour $n = 0\,;\,1\,;\,2\,;\,\dots\,;\,39$, on vérifie que $n^2 + n + 41$ est un nombre premier. Par exemple :
- $n = 0$ : $41$ ;
- $n = 1$ : $1 + 1 + 41 = 43$ ;
- $n = 2$ : $4 + 2 + 41 = 47$ ;
- $n = 3$ : $9 + 3 + 41 = 53$.

Plus généralement, pour $0 \le n \le 39$, la valeur $n^2 + n + 41$ est comprise entre $41$ et $39^2 + 39 + 41 = 1521 + 80 = 1601$. Un contrôle systématique des divisions par les nombres premiers $2\,;\,3\,;\,5\,;\,7\,;\,11\,;\,13\,;\,17\,;\,19\,;\,23\,;\,29\,;\,31$ et $37$ (les seuls diviseurs premiers possibles jusqu'à $\sqrt{1601} < 41$) montre qu'aucun ne divise ces valeurs : elles sont donc toutes premières. Le plus petit entier qui réfute la propriété est ainsi $n = 40$.

**Étape 3 — Remarque sur $n = 41$.**
Pour $n = 41$, on obtient $41^2 + 41 + 41 = 41 \times (41 + 1 + 1) = 41 \times 43 = 1763$, qui est composite lui aussi, mais $41 > 40$. Le plus petit contre-exemple reste bien $n = 40$.

> **Conclusion.** La plus petite valeur de $n$ qui réfute la propriété est $\boxed{40}$.
`,
  "2nde-logique-ex26": r`
**Étape 1 — Écrire la proposition avec ses quantificateurs.**
La proposition « il existe un entier $n_0$ tel que pour tout entier $n \ge n_0$, $u_n > 0$ » s'écrit :
$$\exists n_0 \in \mathbb{Z},\ \forall n \ge n_0,\ u_n > 0.$$
Elle comporte un quantificateur existentiel $\exists n_0$, puis un quantificateur universel $\forall n \ge n_0$.

**Étape 2 — Nier de gauche à droite.**
- « il existe un entier $n_0$ » devient « pour tout entier $n_0$ » ;
- « pour tout entier $n \ge n_0$ » devient « il existe un entier $n \ge n_0$ » ;
- l'inégalité $u_n > 0$ devient $u_n \le 0$ (le contraire de $>$ est $\le$, et non $<$ : la valeur $0$ doit être autorisée).

On obtient :
$$\forall n_0 \in \mathbb{Z},\ \exists n \ge n_0,\ u_n \le 0,$$
c'est-à-dire : « pour tout entier $n_0$, il existe un entier $n \ge n_0$ tel que $u_n \le 0$ ».

**Étape 3 — Éliminer les autres propositions.**
- Proposition B : elle garde « il existe un entier $n_0$ » et « pour tout entier $n \ge n_0$ » sans les nier ; les quantificateurs sont donc faux, même si l'inégalité $u_n \le 0$ est bien la négation de $u_n > 0$.
- Proposition C : elle remplace le second quantificateur par « pour tout entier $n \ge n_0$ » au lieu de « il existe », donc elle ne nie pas correctement $\forall n \ge n_0$.
- Proposition D : elle garde « il existe un entier $n_0$ » et remplace $u_n > 0$ par $u_n < 0$ ; la négation de $u_n > 0$ est $u_n \le 0$, car le cas $u_n = 0$ doit être inclus.

**Étape 4 — Vérification.**
La négation de « $\exists n_0,\ \forall n \ge n_0,\ u_n > 0$ » est bien « $\forall n_0,\ \exists n \ge n_0,\ u_n \le 0$ » : pour chaque rang $n_0$ proposé, on peut trouver un rang $n$ au moins égal à $n_0$ où la suite n'est pas strictement positive. C'est exactement la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout entier $n_0$, il existe un entier $n \ge n_0$ tel que $u_n \le 0$. »
`,
  "2nde-logique-ex27": r`
**Étape 1 — Poser l'hypothèse et obtenir une première équation.**
On raisonne par l'absurde : supposons que $\sqrt{3}$ soit rationnel. Alors il s'écrit $\sqrt{3} = \dfrac{p}{q}$ avec $p, q \in \mathbb{N}^*$ et $\operatorname{PGCD}(p,q) = 1$ (fraction irréductible). En élevant au carré :
$$3 = \frac{p^2}{q^2}, \qquad\text{donc}\qquad p^2 = 3q^2.$$
Ainsi $3$ divise $p^2$.

**Étape 2 — Montrer que $3$ divise $p$.**
Tout entier $p$ est congru à $0$, $1$ ou $2$ modulo $3$.
- Si $p \equiv 1 \pmod 3$, alors $p^2 \equiv 1^2 = 1 \pmod 3$.
- Si $p \equiv 2 \pmod 3$, alors $p^2 \equiv 2^2 = 4 \equiv 1 \pmod 3$.

Dans les deux cas, $p^2$ n'est pas divisible par $3$, ce qui contredit $p^2 = 3q^2$. Donc $p \equiv 0 \pmod 3$ : il existe $p' \in \mathbb{N}^*$ tel que $p = 3p'$.

**Étape 3 — Reporter et montrer que $3$ divise $q$.**
On remplace $p$ par $3p'$ dans $p^2 = 3q^2$ :
$$(3p')^2 = 3q^2, \qquad\text{soit}\qquad 9p'^2 = 3q^2, \qquad\text{d'où}\qquad q^2 = 3p'^2.$$
Ainsi $3$ divise $q^2$. Par le même raisonnement que pour $p$, on en déduit que $3$ divise $q$ : il existe $q' \in \mathbb{N}^*$ tel que $q = 3q'$.

**Étape 4 — Aboutir à une contradiction et conclure.**
On a donc $p = 3p'$ et $q = 3q'$ : $p$ et $q$ sont tous deux multiples de $3$. Leur plus grand commun diviseur est alors au moins égal à $3$, ce qui contredit $\operatorname{PGCD}(p,q) = 1$. L'hypothèse est absurde, donc $\sqrt{3}$ n'est pas rationnel. C'est la conclusion de la proposition C.

**Étape 5 — Éliminer les autres propositions.**
- Proposition A : l'égalité $3pq = 3p'q'$ n'a aucune raison d'être et ne découle pas des calculs.
- Proposition B : la parité (pairs et impairs) intervient dans le raisonnement classique sur $\sqrt{2}$, pas ici où l'on travaille avec la divisibilité par $3$.
- Proposition D : rien ne montre que $p'q'$ est multiple de $9$, et cette affirmation ne contredit pas directement $\operatorname{PGCD}(p,q) = 1$ ; c'est l'aboutissement sur $p$ et $q$ multiples de $3$ qui produit la contradiction.

> **Conclusion.** La bonne réponse est la proposition C : « $p$ et $q$ sont tous deux multiples de $3$, ce qui contredit $\operatorname{PGCD}(p,q) = 1$. »
`,
  "2nde-logique-ex28": r`
**Étape 1 — Utiliser une loi de De Morgan.**
Dans l'ensemble $E$, le complémentaire de $A \cup B$ est l'intersection des complémentaires. D'après la loi de De Morgan :
$$\overline{A \cup B} = \overline{A} \cap \overline{B}.$$
Or $\overline{A} \cap \overline{B}$ est exactement l'ensemble dont on cherche le cardinal.

**Étape 2 — Calculer le cardinal du complémentaire.**
Les éléments de $\overline{A \cup B}$ sont les éléments de $E$ qui n'appartiennent pas à $A \cup B$. Donc :
$$\operatorname{Card}(\overline{A} \cap \overline{B}) = \operatorname{Card}(\overline{A \cup B}) = \operatorname{Card}(E) - \operatorname{Card}(A \cup B) = 100 - 80 = 20.$$

**Étape 3 — Vérifier la cohérence des données.**
On peut calculer $\operatorname{Card}(A \cap B)$ avec la formule du crible :
$$\operatorname{Card}(A \cap B) = \operatorname{Card}(A) + \operatorname{Card}(B) - \operatorname{Card}(A \cup B) = 42 + 57 - 80 = 19.$$
Ce nombre est bien positif. De plus les quatre catégories ont des effectifs cohérents : $A$ seul $= 42 - 19 = 23$, $B$ seul $= 57 - 19 = 38$, les deux $= 19$, aucun des deux $= 20$. Leur somme vaut $23 + 38 + 19 + 20 = 100 = \operatorname{Card}(E)$.

> **Conclusion.** $\operatorname{Card}(\overline{A} \cap \overline{B}) = \boxed{20}$.
`,
  "2nde-logique-ex29": r`
**Étape 1 — Exprimer le nombre de parties d'un ensemble fini.**
Soit $n$ le nombre d'éléments de $E$. Pour construire une partie de $E$, on choisit pour chacun des $n$ éléments s'il y figure ou non : il y a donc $2$ choix par élément, soit $2^n$ parties au total.

**Étape 2 — Retirer la partie vide.**
Parmi ces $2^n$ parties, une seule est vide : l'ensemble vide $\varnothing$, obtenu en ne choisissant aucun élément. Le nombre de parties non vides est donc
$$2^n - 1.$$
L'énoncé indique que ce nombre vaut $63$, d'où l'équation
$$2^n - 1 = 63 \iff 2^n = 64.$$

**Étape 3 — Résoudre l'équation.**
On reconnaît les puissances de $2$ : $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$, $2^6 = 64$. Ainsi $64 = 2^6$, et l'équation $2^n = 2^6$ donne $n = 6$. Cette solution est unique car la fonction $n \mapsto 2^n$ est strictement croissante sur $\mathbb{N}$.

**Étape 4 — Vérification.**
Si $E$ possède $6$ éléments, il possède $2^6 = 64$ parties, dont une seule est vide : il y a donc $64 - 1 = 63$ parties non vides, ce qui correspond bien à l'énoncé.

> **Conclusion.** L'ensemble $E$ possède $\boxed{6}$ éléments.
`,
};
