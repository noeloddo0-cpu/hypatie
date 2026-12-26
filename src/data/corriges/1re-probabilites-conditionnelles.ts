const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-probabilites-conditionnelles` (Probabilités conditionnelles).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-probabilites-conditionnelles-ex1": r`
**Étape 1 — Reconnaître une probabilité conditionnelle.**
On cherche $P_A(B)$, la probabilité que $B$ se réalise sachant que $A$ est réalisé. Par définition, lorsque $P(A) \neq 0$,
$$P_A(B) = \frac{P(A \cap B)}{P(A)}.$$
Ici $P(A) = 0{,}5 \neq 0$, la formule s'applique donc bien.

**Étape 2 — Remplacer par les valeurs données.**
L'énoncé fournit $P(A \cap B) = 0{,}2$ et $P(A) = 0{,}5$, d'où
$$P_A(B) = \frac{0{,}2}{0{,}5} = \frac{2}{5} = 0{,}4.$$

**Étape 3 — Vérifier la cohérence du résultat.**
On peut reconstituer $P(A \cap B)$ : $P(A) \times P_A(B) = 0{,}5 \times 0{,}4 = 0{,}2$, ce qui correspond bien à la donnée. De plus $0 \le P_A(B) \le 1$, comme toute probabilité.

> **Conclusion.** On a $P_A(B) = \boxed{0{,}4}$.
`,
  "1re-probabilites-conditionnelles-ex2": r`
**Étape 1 — Identifier la partition et la formule à utiliser.**
Les événements $A$ et $\overline A$ sont contraires : ils forment une partition de l'univers. La formule des probabilités totales donne donc
$$P(B) = P(A \cap B) + P(\overline A \cap B) = P(A)\,P_A(B) + P(\overline A)\,P_{\overline A}(B).$$

**Étape 2 — Calculer la probabilité manquante.**
On sait que $P(A) = 0{,}3$, donc, puisque $A$ et $\overline A$ sont contraires,
$$P(\overline A) = 1 - P(A) = 1 - 0{,}3 = 0{,}7.$$

**Étape 3 — Appliquer la formule des probabilités totales.**
En remplaçant chaque probabilité par sa valeur :
$$P(B) = 0{,}3 \times 0{,}6 + 0{,}7 \times 0{,}1 = 0{,}18 + 0{,}07 = 0{,}25.$$

**Étape 4 — Vérifier.**
Sur l'arbre pondéré, les deux chemins qui mènent à $B$ ont pour probabilités $0{,}18$ et $0{,}07$ ; la somme vaut bien $0{,}25$, comprise entre $0$ et $1$. Le résultat est cohérent.

> **Conclusion.** On a $P(B) = \boxed{0{,}25}$.
`,
  "1re-probabilites-conditionnelles-ex3": r`
**Étape 1 — Rappeler le critère d'indépendance.**
Deux événements $A$ et $B$ sont indépendants si et seulement si
$$P(A \cap B) = P(A) \times P(B).$$
Il suffit donc de calculer séparément les deux membres et de les comparer.

**Étape 2 — Calculer le produit $P(A) \times P(B)$.**
D'après l'énoncé, $P(A) = 0{,}4$ et $P(B) = 0{,}5$, donc
$$P(A) \times P(B) = 0{,}4 \times 0{,}5 = 0{,}20.$$

**Étape 3 — Comparer avec $P(A \cap B)$.**
L'énoncé donne $P(A \cap B) = 0{,}18$. Or $0{,}18 \neq 0{,}20$, donc
$$P(A \cap B) \neq P(A) \times P(B).$$
Les événements $A$ et $B$ ne sont pas indépendants.

**Étape 4 — Éliminer les autres propositions.**
- A est faux : l'égalité caractéristique de l'indépendance n'est pas vérifiée.
- C est faux : les trois données numériques permettent de trancher.
- D est faux : $A$ et $B$ seraient incompatibles si $P(A \cap B) = 0$, alors qu'ici $P(A \cap B) = 0{,}18 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « Non ».
`,
  "1re-probabilites-conditionnelles-ex4": r`
**Étape 1 — Modéliser la situation.**
On répète $3$ fois de façon indépendante une expérience qui réussit avec la probabilité $p = 0{,}8$ et échoue avec la probabilité $q = 1 - 0{,}8 = 0{,}2$. On cherche la probabilité d'obtenir exactement $2$ réussites.

**Étape 2 — Calculer la probabilité d'une configuration.**
Pour un ordre fixé contenant $2$ réussites et $1$ échec, les tirs étant indépendants, on multiplie les probabilités :
$$0{,}8 \times 0{,}8 \times 0{,}2 = 0{,}8^2 \times 0{,}2 = 0{,}64 \times 0{,}2 = 0{,}128.$$

**Étape 3 — Compter les ordres possibles.**
Les $2$ réussites peuvent occuper $2$ des $3$ positions : il y a $\binom{3}{2} = 3$ emplacements possibles pour l'échec (les configurations sont $RRE$, $RER$ et $ERR$). Ces trois issues sont incompatibles et ont la même probabilité $0{,}128$.

**Étape 4 — Additionner.**
$$P = \binom{3}{2} \times 0{,}8^2 \times 0{,}2 = 3 \times 0{,}128 = 0{,}384.$$
Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La probabilité de toucher exactement $2$ fois sur $3$ tirs est $\boxed{0{,}384}$.
`,
  "1re-probabilites-conditionnelles-ex5": r`
**Étape 1 — Nommer les événements et traduire l'énoncé.**
Notons $R$ l'événement « la boule est rouge », $B$ l'événement « la boule est bleue » et $P$ l'événement « la boule est percée ». On a
$$P(R) = 0{,}4, \quad P(B) = 0{,}6, \quad P_R(P) = 0{,}10, \quad P_B(P) = 0{,}05.$$
On cherche la probabilité inverse $P_P(R)$.

**Étape 2 — Calculer $P(R \cap P)$ et $P(B \cap P)$.**
Par définition d'une probabilité conditionnelle, $P(R \cap P) = P(R) \times P_R(P)$ et $P(B \cap P) = P(B) \times P_B(P)$ :
$$P(R \cap P) = 0{,}4 \times 0{,}10 = 0{,}04, \qquad P(B \cap P) = 0{,}6 \times 0{,}05 = 0{,}03.$$

**Étape 3 — Calculer $P(P)$ par la formule des probabilités totales.**
Les événements $R$ et $B$ forment une partition de l'univers (toute boule est rouge ou bleue), donc
$$P(P) = P(R \cap P) + P(B \cap P) = 0{,}04 + 0{,}03 = 0{,}07.$$

**Étape 4 — Calculer la probabilité conditionnelle inverse.**
Sachant que la boule est percée, la probabilité qu'elle soit rouge est
$$P_P(R) = \frac{P(R \cap P)}{P(P)} = \frac{0{,}04}{0{,}07} = \frac{4}{7}.$$

**Étape 5 — Éliminer les autres propositions.**
- B, $\frac{3}{7}$, correspond à $P_P(B) = \frac{0{,}03}{0{,}07}$, c'est-à-dire à la probabilité que la boule percée soit bleue.
- C, $\frac{1}{10}$, est $P_R(P)$, la probabilité qu'une boule rouge soit percée, et non l'inverse.
- D, $\frac{2}{5}$, est $P(R)$, la proportion de boules rouges sans condition.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{4}{7}$ ».
`,
  "1re-probabilites-conditionnelles-ex6": r`
**Étape 1 — Identifier les issues et leurs probabilités.**
Le gain net est une variable aléatoire $G$ qui prend deux valeurs : $+8$ € lorsque le joueur gagne, avec la probabilité $\frac15$, et $-2$ € sinon. La somme des probabilités vaut $1$, donc la probabilité de perdre est
$$P(G = -2) = 1 - \frac15 = \frac45.$$

**Étape 2 — Appliquer la formule de l'espérance.**
L'espérance d'une variable aléatoire est la somme des gains pondérés par leur probabilité :
$$E(G) = 8 \times \frac15 + (-2) \times \frac45 = \frac85 - \frac85 = 0.$$

**Étape 3 — Interpréter le résultat.**
L'espérance du gain net est nulle : en moyenne, sur un grand nombre de parties, le joueur ne gagne ni ne perd d'argent. On dit que le jeu est équitable.

**Étape 4 — Éliminer les autres propositions.**
- B, $-0{,}4$ €, proviendrait de $-2 \times \frac15$, en attribuant à tort la probabilité $\frac15$ à la perte.
- C, $0{,}4$ €, est une erreur de signe ou de pondération : le calcul exact s'annule.
- D, $1{,}6$ €, vaut $8 \times \frac15$ et correspond à l'erreur consistant à oublier la perte de la mise en cas d'échec.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ € ».
`,
  "1re-probabilites-conditionnelles-ex7": r`
**Étape 1 — Écrire la définition.**
On cherche $P(B \mid A)$, la probabilité que $B$ soit réalisé sachant que $A$ est réalisé. Par définition, lorsque $P(A) \neq 0$,
$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$
Ici $P(A) = 0{,}6 \neq 0$, donc la formule s'applique.

**Étape 2 — Effectuer le calcul.**
En remplaçant $P(A \cap B)$ par $0{,}24$ et $P(A)$ par $0{,}6$ :
$$P(B \mid A) = \frac{0{,}24}{0{,}6} = \frac{24}{60} = \frac{2}{5} = 0{,}4.$$

**Étape 3 — Vérifier.**
On contrôle par le produit : $P(A) \times P(B \mid A) = 0{,}6 \times 0{,}4 = 0{,}24 = P(A \cap B)$. Le résultat est de plus compris entre $0$ et $1$.

> **Conclusion.** On a $P(B \mid A) = \boxed{0{,}4}$.
`,
  "1re-probabilites-conditionnelles-ex8": r`
**Étape 1 — Décrire l'expérience par un arbre.**
On choisit d'abord une urne au hasard : chaque urne a la même probabilité d'être choisie, donc
$$P(U_1) = P(U_2) = \frac12.$$
On tire ensuite une boule dans l'urne choisie. Notons $R$ l'événement « la boule est rouge ».

**Étape 2 — Calculer les probabilités conditionnelles.**
- L'urne $U_1$ contient $2$ rouges et $3$ blanches, soit $5$ boules : $P_{U_1}(R) = \frac{2}{5}$.
- L'urne $U_2$ contient $4$ rouges et $1$ blanche, soit $5$ boules : $P_{U_2}(R) = \frac{4}{5}$.

**Étape 3 — Appliquer la formule des probabilités totales.**
Les événements $U_1$ et $U_2$ forment une partition de l'univers, donc
$$P(R) = P(U_1)\,P_{U_1}(R) + P(U_2)\,P_{U_2}(R) = \frac12 \times \frac25 + \frac12 \times \frac45 = \frac15 + \frac25 = \frac35.$$

**Étape 4 — Vérifier.**
On a $\frac35 = 0{,}6$. Le résultat est compris entre $0$ et $1$. En moyenne, les deux urnes contiennent chacune $5$ boules et réunies elles comptent $6$ boules rouges sur $10$, soit $0{,}6$ : le résultat est cohérent.

> **Conclusion.** La probabilité d'obtenir une boule rouge est $\boxed{0{,}6}$.
`,
  "1re-probabilites-conditionnelles-ex9": r`
**Étape 1 — Exploiter l'indépendance.**
Si $A$ et $B$ sont indépendants, alors, par définition,
$$P(A \cap B) = P(A) \times P(B) = 0{,}4 \times 0{,}3 = 0{,}12.$$

**Étape 2 — Appliquer la formule de la réunion.**
Pour deux événements quelconques, on retranche l'intersection comptée deux fois :
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
En remplaçant par les valeurs :
$$P(A \cup B) = 0{,}4 + 0{,}3 - 0{,}12 = 0{,}7 - 0{,}12 = 0{,}58.$$

**Étape 3 — Vérifier la cohérence.**
On doit avoir $P(A \cup B) \ge P(A) = 0{,}4$ et $P(A \cup B) \le 1$ : c'est bien le cas avec $0{,}58$. De plus, $P(A \cup B) < P(A) + P(B) = 0{,}7$, car l'intersection n'est pas vide ($P(A \cap B) = 0{,}12 > 0$).

> **Conclusion.** On a $P(A \cup B) = \boxed{0{,}58}$.
`,
  "1re-probabilites-conditionnelles-ex10": r`
**Étape 1 — Traduire les données.**
Notons $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». La maladie touche $1\,\%$ de la population, donc $P(M) = 0{,}01$ et $P(\overline M) = 0{,}99$. La sensibilité donne $P_M(T) = 0{,}95$. La spécificité de $90\,\%$ signifie que le test est négatif chez $90\,\%$ des personnes saines : $P_{\overline M}(\overline T) = 0{,}90$, donc
$$P_{\overline M}(T) = 1 - 0{,}90 = 0{,}10.$$
On cherche $P_T(M)$, la probabilité d'être malade sachant que le test est positif.

**Étape 2 — Calculer la probabilité d'un vrai positif.**
$$P(M \cap T) = P(M) \times P_M(T) = 0{,}01 \times 0{,}95 = 0{,}0095.$$

**Étape 3 — Calculer la probabilité d'un faux positif.**
$$P(\overline M \cap T) = P(\overline M) \times P_{\overline M}(T) = 0{,}99 \times 0{,}10 = 0{,}099.$$

**Étape 4 — Calculer $P(T)$ par la formule des probabilités totales.**
Les événements $M$ et $\overline M$ forment une partition de l'univers, donc
$$P(T) = P(M \cap T) + P(\overline M \cap T) = 0{,}0095 + 0{,}099 = 0{,}1085.$$

**Étape 5 — Calculer la probabilité conditionnelle inverse.**
$$P_T(M) = \frac{P(M \cap T)}{P(T)} = \frac{0{,}0095}{0{,}1085} = \frac{95}{1085} = \frac{19}{217} \approx 0{,}0876.$$
Arrondi à $10^{-3}$, on obtient $0{,}088$.

**Étape 6 — Interpréter.**
Malgré le test positif, la probabilité d'être réellement malade reste inférieure à $9\,\%$. Les personnes saines étant très nombreuses, les faux positifs ($0{,}099$) sont bien plus probables que les vrais positifs ($0{,}0095$).

> **Conclusion.** La probabilité que la personne soit réellement malade sachant que le test est positif vaut environ $\boxed{0{,}088}$.
`,
  "1re-probabilites-conditionnelles-ex11": r`
**Étape 1 — Déterminer la probabilité de chaque tirage.**
L'urne contient $4 + 6 = 10$ boules. La probabilité d'obtenir une boule rouge est donc
$$p = \frac{4}{10} = 0{,}4,$$
et celle d'obtenir une boule noire est $q = 1 - 0{,}4 = 0{,}6$. Comme on remet la boule après chaque tirage, les trois tirages sont indépendants et ces probabilités restent inchangées.

**Étape 2 — Calculer la probabilité d'une issue favorable.**
Considérons par exemple l'ordre rouge, rouge, noir. Par indépendance :
$$0{,}4 \times 0{,}4 \times 0{,}6 = 0{,}4^2 \times 0{,}6 = 0{,}16 \times 0{,}6 = 0{,}096.$$

**Étape 3 — Compter les issues favorables.**
La boule noire peut être tirée en $1$re, $2$e ou $3$e position : il y a $\binom32 = 3$ façons de placer les $2$ boules rouges parmi les $3$ tirages. Ces issues sont incompatibles et ont la même probabilité.

**Étape 4 — Additionner et vérifier.**
$$P = \binom32 \times 0{,}4^2 \times 0{,}6 = 3 \times 0{,}096 = 0{,}288.$$
On reconnaît la loi binomiale $\mathcal B(3\,;\,0{,}4)$ : le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La probabilité d'obtenir exactement $2$ boules rouges est $\boxed{0{,}288}$.
`,
  "1re-probabilites-conditionnelles-ex12": r`
**Étape 1 — Modéliser le lancer de deux dés.**
L'univers est formé des $36$ couples $(i\,;\,j)$ avec $1 \le i \le 6$ et $1 \le j \le 6$, où $i$ est le résultat du premier dé et $j$ celui du second. Les dés sont équilibrés, donc les $36$ issues sont équiprobables.

**Étape 2 — Calculer $P(A)$.**
La somme vaut $7$ pour les couples $(1\,;\,6)$, $(2\,;\,5)$, $(3\,;\,4)$, $(4\,;\,3)$, $(5\,;\,2)$ et $(6\,;\,1)$, soit $6$ issues. Ainsi
$$P(A) = \frac{6}{36} = \frac16.$$

**Étape 3 — Calculer $P(B)$.**
Le premier dé fait $4$ pour les $6$ couples $(4\,;\,1)$, $(4\,;\,2)$, ..., $(4\,;\,6)$, donc
$$P(B) = \frac{6}{36} = \frac16.$$

**Étape 4 — Calculer $P(A \cap B)$.**
Pour que le premier dé fasse $4$ et que la somme vaille $7$, le second dé doit faire $3$ : une seule issue, $(4\,;\,3)$. Donc
$$P(A \cap B) = \frac{1}{36}.$$

**Étape 5 — Tester l'indépendance.**
$$P(A) \times P(B) = \frac16 \times \frac16 = \frac{1}{36} = P(A \cap B).$$
L'égalité caractéristique est vérifiée : $A$ et $B$ sont indépendants.

**Étape 6 — Éliminer les autres propositions.**
- B est faux : $P(A \cap B) = \frac{1}{36}$ et non $\frac16$.
- C est faux : l'indépendance n'exige pas $P(A) = P(B)$. De plus, ici $P(A) = P(B) = \frac16$.
- D est faux : le calcul sur les $36$ issues équiprobables suffit à trancher.

> **Conclusion.** La bonne réponse est la proposition A : « Ils sont indépendants, car $P(A \cap B) = P(A) \times P(B) = \frac{1}{36}$. »
`,
  "1re-probabilites-conditionnelles-ex13": r`
**Question 1 — Compléter l'arbre pondéré.**

**Étape 1 — Placer les branches issues de la racine.**
La machine $A$ fournit $60\,\%$ de la production, donc $P(A) = 0{,}60$. La machine $B$ fournit le reste, soit $P(B) = 1 - 0{,}60 = 0{,}40$. L'arbre a donc deux premières branches : $A$ avec la probabilité $0{,}60$ et $B$ avec la probabilité $0{,}40$.

**Étape 2 — Placer les branches issues de $A$.**
Parmi les ampoules produites par $A$, $2\,\%$ sont défectueuses : $P_A(D) = 0{,}02$. L'événement contraire est « l'ampoule n'est pas défectueuse », donc $P_A(\overline D) = 1 - 0{,}02 = 0{,}98$. De $A$ partent donc $D$ ($0{,}02$) et $\overline D$ ($0{,}98$).

**Étape 3 — Placer les branches issues de $B$.**
De même, $P_B(D) = 0{,}05$ et $P_B(\overline D) = 1 - 0{,}05 = 0{,}95$. De $B$ partent donc $D$ ($0{,}05$) et $\overline D$ ($0{,}95$).

**Étape 4 — Vérifier les nœuds.**
À chaque nœud, la somme des probabilités des branches vaut $1$ : $0{,}60 + 0{,}40 = 1$, $0{,}02 + 0{,}98 = 1$ et $0{,}05 + 0{,}95 = 1$. L'arbre est correctement complété.

**Question 2 — Calculer $P(A \cap D)$, $P(B \cap D)$, puis $P(D)$.**

**Étape 1 — Utiliser la formule des probabilités composées.**
Le long d'une branche, on multiplie les probabilités :
$$P(A \cap D) = P(A) \times P_A(D) = 0{,}60 \times 0{,}02 = 0{,}012.$$

**Étape 2 — Calculer $P(B \cap D)$.**
$$P(B \cap D) = P(B) \times P_B(D) = 0{,}40 \times 0{,}05 = 0{,}020.$$

**Étape 3 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $B$ forment une partition de l'univers, donc
$$P(D) = P(A \cap D) + P(B \cap D) = 0{,}012 + 0{,}020 = 0{,}032.$$

**Question 3 — Calculer $P_D(A)$.**

**Étape 1 — Écrire la définition.**
Sachant que l'ampoule est défectueuse, la probabilité qu'elle provienne de $A$ est
$$P_D(A) = \frac{P(A \cap D)}{P(D)}.$$
Ici $P(D) = 0{,}032 \neq 0$, la formule s'applique.

**Étape 2 — Remplacer et simplifier.**
$$P_D(A) = \frac{0{,}012}{0{,}032} = \frac{12}{32} = \frac{3}{8}.$$

**Étape 3 — Vérifier.**
De même, $P_D(B) = \frac{0{,}020}{0{,}032} = \frac{20}{32} = \frac{5}{8}$, et $\frac38 + \frac58 = 1$. On peut aussi vérifier $0{,}032 \times \frac38 = 0{,}012$.

**Question 4 — Donner la valeur exacte de $P_D(A)$.**

**Étape 1 — Passer à l'écriture décimale.**
$$\frac38 = 3 \div 8 = 0{,}375.$$
C'est une valeur décimale exacte.

> **Conclusion.** La probabilité cherchée est $P_D(A) = \frac38 = \boxed{0{,}375}$.
`,
  "1re-probabilites-conditionnelles-ex14": r`
**Question 1 — Justifier que $X$ suit une loi binomiale et préciser ses paramètres.**

**Étape 1 — Identifier l'épreuve de Bernoulli.**
Chaque lancer est une épreuve à deux issues : le succès « obtenir un $6$ », de probabilité $p = \frac16$, et l'échec « ne pas obtenir de $6$ », de probabilité $1 - p = \frac56$.

**Étape 2 — Reconnaître le schéma binomial.**
On répète cette épreuve $n = 3$ fois de façon identique et indépendante, et $X$ compte le nombre de succès (nombre de fois où le $6$ apparaît). Donc $X$ suit la loi binomiale de paramètres $n = 3$ et $p = \frac16$ :
$$X \sim \mathcal B\left(3\,;\,\frac16\right).$$

**Question 2 — Calculer $P(X = 0)$, $P(X = 2)$ et $P(X \ge 1)$.**

**Étape 1 — Écrire la formule générale.**
Pour $k \in \{0\,;\,1\,;\,2\,;\,3\}$ :
$$P(X = k) = \binom{3}{k} \left(\frac16\right)^k \left(\frac56\right)^{3-k}.$$

**Étape 2 — Calculer $P(X = 0)$.**
$$P(X = 0) = \left(\frac56\right)^3 = \frac{125}{216}.$$

**Étape 3 — Calculer $P(X = 2)$.**
$$P(X = 2) = \binom32 \left(\frac16\right)^2 \frac56 = 3 \times \frac{1}{36} \times \frac56 = \frac{15}{216} = \frac{5}{72}.$$

**Étape 4 — Calculer $P(X \ge 1)$.**
L'événement contraire de $\{X \ge 1\}$ est $\{X = 0\}$, donc
$$P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{125}{216} = \frac{91}{216}.$$

**Question 3 — Montrer que la probabilité conditionnelle vaut $\frac{P(X = 2)}{P(X \ge 1)}$.**

**Étape 1 — Comparer les événements.**
Si le $6$ est apparu exactement $2$ fois, il est apparu au moins $1$ fois : $\{X = 2\} \subset \{X \ge 1\}$. Donc
$$\{X = 2\} \cap \{X \ge 1\} = \{X = 2\}.$$

**Étape 2 — Appliquer la définition.**
Sachant que le $6$ est apparu au moins une fois, la probabilité qu'il soit apparu exactement $2$ fois est
$$P_{\{X \ge 1\}}(X = 2) = \frac{P(X = 2 \cap X \ge 1)}{P(X \ge 1)} = \frac{P(X = 2)}{P(X \ge 1)}.$$
C'est bien la formule demandée, et $P(X \ge 1) = \frac{91}{216} \neq 0$.

**Étape 3 — Calculer la valeur exacte.**
$$P_{\{X \ge 1\}}(X = 2) = \frac{5/72}{91/216} = \frac{5}{72} \times \frac{216}{91} = \frac{5 \times 3}{91} = \frac{15}{91}.$$

**Question 4 — Donner la valeur arrondie à $10^{-3}$.**

**Étape 1 — Calculer le quotient.**
$$\frac{15}{91} \approx 0{,}164835.$$

**Étape 2 — Arrondir à $10^{-3}$.**
La quatrième décimale est $8$, donc la troisième décimale est arrondie à l'entier supérieur : $\frac{15}{91} \approx 0{,}165$.

> **Conclusion.** La probabilité que le $6$ soit apparu exactement deux fois sachant qu'il est apparu au moins une fois vaut $\frac{15}{91} \approx \boxed{0{,}165}$.
`,
  "1re-probabilites-conditionnelles-ex15": r`
**Étape 1 — Repérer le chemin sur l'arbre.**
L'événement $A \cap B$ correspond au chemin qui part de la racine, passe par la branche $A$, puis par la branche $B$. Le long d'un chemin, on multiplie les probabilités rencontrées :
$$P(A \cap B) = P(A) \times P_A(B).$$

**Étape 2 — Effectuer le calcul.**
Avec $P(A) = 0{,}65$ et $P_A(B) = 0{,}4$ :
$$P(A \cap B) = 0{,}65 \times 0{,}4 = 0{,}26.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
- La proposition B, $0{,}39$, est $P(A) \times P_A(\overline B) = 0{,}65 \times (1 - 0{,}4) = 0{,}65 \times 0{,}6 = 0{,}39$, c'est-à-dire $P(A \cap \overline B)$ et non $P(A \cap B)$.
- La proposition C, $0{,}105$, vaut $P(\overline A) \times P_{\overline A}(B) = (1 - 0{,}65) \times 0{,}3 = 0{,}35 \times 0{,}3 = 0{,}105$, soit $P(\overline A \cap B)$ : la donnée $P_{\overline A}(B)$ ne sert pas à calculer $P(A \cap B)$.
- La proposition D, $0{,}65$, est simplement $P(A)$.
- Enfin $0 \le 0{,}26 \le 1$, le résultat est cohérent.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}26$ ».
`,
  "1re-probabilites-conditionnelles-ex16": r`
**Étape 1 — Traduire les pourcentages en probabilités.**
L'élève est choisi au hasard dans le lycée. On a
$$P(A) = 0{,}60 \qquad\text{et}\qquad P(A \cap L) = 0{,}25,$$
puisque $60\,\%$ des élèves suivent l'anglais et $25\,\%$ suivent les deux langues.

**Étape 2 — Calculer $P_A(L)$.**
Par définition d'une probabilité conditionnelle, avec $P(A) = 0{,}60 \neq 0$ :
$$P_A(L) = \frac{P(A \cap L)}{P(A)} = \frac{0{,}25}{0{,}60} = \frac{25}{60} = \frac{5}{12}.$$
La proposition A est donc vraie.

**Étape 3 — Éliminer les autres propositions.**
- B : $\frac14 = 0{,}25$ est $P(A \cap L)$, la proportion d'élèves suivant les deux langues, et non la proportion parmi ceux qui suivent l'anglais.
- D : $\frac35 = 0{,}60$ est $P(A)$, la proportion d'élèves suivant l'anglais.
- C : $P_L(A) = \frac{P(A \cap L)}{P(L)} = \frac{0{,}25}{P(L)}$. Si $P_L(A)$ valait $\frac14$, on aurait $P(L) = 1$, donc $P(A \cap L) = P(A) = 0{,}60$, ce qui contredit $P(A \cap L) = 0{,}25$.

> **Conclusion.** La bonne réponse est la proposition A : « $P_A(L)=\frac{5}{12}$ ».
`,
  "1re-probabilites-conditionnelles-ex17": r`
**Étape 1 — Calculer $P_A(B)$.**
Par définition d'une probabilité conditionnelle, avec $P(A) = 0{,}8 \neq 0$ :
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{0{,}2}{0{,}8} = 0{,}25.$$

**Étape 2 — Passer à l'événement contraire.**
Sachant $A$, l'événement $B$ et son contraire $\overline B$ sont les deux issues possibles et ont des probabilités qui se complètent à $1$ :
$$P_A(\overline B) = 1 - P_A(B) = 1 - 0{,}25 = 0{,}75.$$

**Étape 3 — Vérifier par une autre méthode.**
L'événement $A$ se partage en $A \cap B$ et $A \cap \overline B$, donc
$$P(A \cap \overline B) = P(A) - P(A \cap B) = 0{,}8 - 0{,}2 = 0{,}6.$$
On retrouve alors $P_A(\overline B) = \frac{0{,}6}{0{,}8} = 0{,}75$, ce qui confirme le résultat.

> **Conclusion.** On a $P_A(\overline B) = \boxed{0{,}75}$.
`,
  "1re-probabilites-conditionnelles-ex18": r`
**Étape 1 — Traduire les données.**
Notons $P$ l'événement « l'article est en promotion » et $L$ l'événement « l'article est proposé en ligne ». L'énoncé donne
$$P(P) = 0{,}35, \qquad P_P(L) = 0{,}60, \qquad P_{\overline P}(L) = 0{,}20.$$
On cherche $P(L)$.

**Étape 2 — Calculer la probabilité de l'événement contraire.**
Les événements $P$ et $\overline P$ sont contraires, donc
$$P(\overline P) = 1 - P(P) = 1 - 0{,}35 = 0{,}65.$$

**Étape 3 — Appliquer la formule des probabilités totales.**
Les événements $P$ et $\overline P$ forment une partition de l'univers :
$$P(L) = P(P \cap L) + P(\overline P \cap L) = P(P)\,P_P(L) + P(\overline P)\,P_{\overline P}(L).$$
En remplaçant par les valeurs :
$$P(L) = 0{,}35 \times 0{,}60 + 0{,}65 \times 0{,}20 = 0{,}21 + 0{,}13 = 0{,}34.$$

**Étape 4 — Vérifier.**
Sur l'arbre, les deux chemins qui aboutissent à $L$ ont pour probabilités $0{,}21$ et $0{,}13$. Leur somme $0{,}34$ est bien comprise entre $0$ et $1$. On peut aussi vérifier que la probabilité de « pas en ligne » vaut $0{,}35 \times 0{,}40 + 0{,}65 \times 0{,}80 = 0{,}14 + 0{,}52 = 0{,}66 = 1 - 0{,}34$.

> **Conclusion.** La probabilité qu'un article choisi au hasard soit proposé en ligne est $\boxed{0{,}34}$.
`,
  "1re-probabilites-conditionnelles-ex19": r`
**Étape 1 — Calculer le produit $P(A) \times P(B)$.**
D'après l'énoncé, $P(A) = 0{,}5$ et $P(B) = 0{,}6$, donc
$$P(A) \times P(B) = 0{,}5 \times 0{,}6 = 0{,}30.$$

**Étape 2 — Comparer avec $P(A \cap B)$.**
L'énoncé donne $P(A \cap B) = 0{,}3 = 0{,}30$. Ainsi
$$P(A \cap B) = P(A) \times P(B).$$
C'est exactement la définition de l'indépendance : les événements $A$ et $B$ sont indépendants.

**Étape 3 — Interpréter le résultat.**
On peut le vérifier avec une probabilité conditionnelle : $P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{0{,}3}{0{,}5} = 0{,}6 = P(B)$. Savoir que $A$ est réalisé ne modifie donc pas la probabilité de $B$.

> **Conclusion.** Les événements $A$ et $B$ sont **indépendants**.
`,
  "1re-probabilites-conditionnelles-ex20": r`
**Étape 1 — Identifier la partition et les données.**
Notons $A$, $B$, $C$ les événements « la pièce provient de l'atelier $A$, $B$, $C$ » et $D$ l'événement « la pièce est défectueuse ». Les trois ateliers forment une partition de l'univers :
$$P(A) = 0{,}50, \quad P(B) = 0{,}30, \quad P(C) = 0{,}20.$$
Les proportions de pièces défectueuses donnent
$$P_A(D) = 0{,}02, \quad P_B(D) = 0{,}05, \quad P_C(D) = 0{,}01.$$

**Étape 2 — Calculer les trois intersections.**
Par la formule des probabilités composées :
$$P(A \cap D) = 0{,}50 \times 0{,}02 = 0{,}010,$$
$$P(B \cap D) = 0{,}30 \times 0{,}05 = 0{,}015,$$
$$P(C \cap D) = 0{,}20 \times 0{,}01 = 0{,}002.$$

**Étape 3 — Calculer $P(D)$ par la formule des probabilités totales.**
$$P(D) = P(A \cap D) + P(B \cap D) + P(C \cap D) = 0{,}010 + 0{,}015 + 0{,}002 = 0{,}027.$$

**Étape 4 — Calculer la probabilité inverse $P_D(B)$.**
Sachant que la pièce est défectueuse, la probabilité qu'elle provienne de l'atelier $B$ est
$$P_D(B) = \frac{P(B \cap D)}{P(D)} = \frac{0{,}015}{0{,}027} = \frac{15}{27} = \frac{5}{9} \approx 0{,}556.$$

**Étape 5 — Vérifier.**
La valeur $\frac{5}{9}$ est comprise entre $0$ et $1$, et $0{,}027 \times \frac{5}{9} = 0{,}015 = P(B \cap D)$. Le résultat est cohérent.

> **Conclusion.** La probabilité que la pièce défectueuse provienne de l'atelier $B$ est $P_D(B) = \boxed{\frac{5}{9}} \approx 0{,}556$.
`,
  "1re-probabilites-conditionnelles-ex21": r`
**Étape 1 — Décrire l'univers.**
Le dé est cubique et équilibré : l'univers est $\Omega = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, muni de l'équiprobabilité. Chaque issue a pour probabilité $\frac16$.

**Étape 2 — Calculer $P(A)$.**
Les numéros pairs sont $2$, $4$ et $6$, donc $A = \{2\,;\,4\,;\,6\}$ et
$$P(A) = \frac{3}{6} = \frac12.$$

**Étape 3 — Calculer $P(B)$.**
Les multiples de $3$ sont $3$ et $6$, donc $B = \{3\,;\,6\}$ et
$$P(B) = \frac{2}{6} = \frac13.$$

**Étape 4 — Calculer $P(A \cap B)$ et tester l'indépendance.**
L'intersection est $A \cap B = \{6\}$, donc $P(A \cap B) = \frac16$. Par ailleurs,
$$P(A) \times P(B) = \frac12 \times \frac13 = \frac16 = P(A \cap B).$$
L'égalité caractéristique est vérifiée : $A$ et $B$ sont indépendants.

**Étape 5 — Éliminer les autres propositions.**
- B est faux : $A \cap B = \{6\} \neq \varnothing$, les événements ne sont pas incompatibles ; de plus l'incompatibilité n'entraînerait pas l'indépendance.
- C est faux : on vient de vérifier que $P(A \cap B) = P(A) \times P(B)$.
- D est faux : l'indépendance n'exige nullement $P(A) = P(B)$.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont indépendants, car $P(A\cap B)=\frac16=P(A)\times P(B)$. »
`,
  "1re-probabilites-conditionnelles-ex22": r`
**Étape 1 — Analyser l'affirmation A.**
Si $A$ et $B$ sont indépendants, alors $P(A \cap B) = P(A) \times P(B)$. Comme $P(A) > 0$,
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{P(A) \times P(B)}{P(A)} = P(B).$$
L'affirmation A est vraie.

**Étape 2 — Analyser l'affirmation B.**
Si $A$ et $B$ sont indépendants, $P(A \cap B) = P(A)P(B)$. D'après les lois de De Morgan, $\overline A \cap \overline B = \overline{A \cup B}$, donc
$$P(\overline A \cap \overline B) = 1 - P(A \cup B) = 1 - \bigl(P(A) + P(B) - P(A)P(B)\bigr).$$
En développant :
$$P(\overline A \cap \overline B) = 1 - P(A) - P(B) + P(A)P(B) = \bigl(1 - P(A)\bigr)\bigl(1 - P(B)\bigr) = P(\overline A)P(\overline B).$$
Donc $\overline A$ et $\overline B$ sont indépendants : B est vraie.

**Étape 3 — Analyser l'affirmation C.**
Si $A$ et $B$ sont incompatibles, alors $P(A \cap B) = 0$. Mais $P(A) > 0$ et $P(B) > 0$, donc $P(A) \times P(B) > 0$. Ainsi $P(A \cap B) \neq P(A) \times P(B)$ : $A$ et $B$ ne sont pas indépendants. C est fausse.

**Étape 4 — Analyser l'affirmation D.**
L'égalité $P(A \cap B) = P(A) \times P(B)$ est exactement la définition de l'indépendance de deux événements. D est vraie.

**Étape 5 — Analyser l'affirmation E.**
Si $A$ et $B$ sont indépendants, la formule de la réunion donne
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = P(A) + P(B) - P(A)P(B).$$
Or $P(A)P(B) > 0$, donc $P(A \cup B) < P(A) + P(B)$ : E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont indépendants, alors $P_A(B)=P(B)$. », la proposition B : « Si $A$ et $B$ sont indépendants, alors $\overline A$ et $\overline B$ sont indépendants. » et la proposition D : « Si $P(A\cap B)=P(A)\times P(B)$, alors $A$ et $B$ sont indépendants. »
`,
  "1re-probabilites-conditionnelles-ex23": r`
**Étape 1 — Nommer les événements.**
Notons $N_1$ l'événement « la première boule tirée est noire », $B_1$ l'événement « la première boule est blanche » et $B_2$ l'événement « la deuxième boule est blanche ». L'urne contient $8$ boules : $5$ blanches et $3$ noires, donc
$$P(N_1) = \frac38 \qquad\text{et}\qquad P(B_1) = \frac58.$$

**Étape 2 — Calculer $P(N_1 \cap B_2)$.**
On tire sans remise. Si la première boule est noire, il reste $7$ boules dont $5$ blanches, donc $P_{N_1}(B_2) = \frac57$. Ainsi
$$P(N_1 \cap B_2) = P(N_1) \times P_{N_1}(B_2) = \frac38 \times \frac57 = \frac{15}{56}.$$

**Étape 3 — Calculer $P(B_2)$ par la formule des probabilités totales.**
Les événements $B_1$ et $N_1$ forment une partition de l'univers. Si la première boule est blanche, il reste $7$ boules dont $4$ blanches, donc $P_{B_1}(B_2) = \frac47$. Ainsi
$$P(B_2) = P(B_1) \times P_{B_1}(B_2) + P(N_1) \times P_{N_1}(B_2) = \frac58 \times \frac47 + \frac38 \times \frac57 = \frac{20}{56} + \frac{15}{56} = \frac{35}{56} = \frac58.$$

**Étape 4 — Calculer la probabilité conditionnelle inverse.**
$$P_{B_2}(N_1) = \frac{P(N_1 \cap B_2)}{P(B_2)} = \frac{15/56}{5/8} = \frac{15}{56} \times \frac85 = \frac{15}{35} = \frac37 \approx 0{,}429.$$

**Étape 5 — Vérifier.**
On a bien $0 \le \frac37 \le 1$, et $\frac37 \times \frac58 = \frac{15}{56}$. Le résultat est cohérent.

> **Conclusion.** La probabilité que la première boule tirée soit noire sachant que la deuxième est blanche vaut $\boxed{\frac{3}{7}} \approx 0{,}429$.
`,
  "1re-probabilites-conditionnelles-ex24": r`
**Étape 1 — Reconnaître la loi de $X$.**
On répète $4$ fois de façon identique et indépendante le lancer d'une pièce équilibrée : c'est un schéma de Bernoulli de paramètres $n = 4$ et $p = \frac12$. La variable $X$, nombre de « pile » obtenus, suit donc la loi binomiale
$$X \sim \mathcal B\left(4\,;\,\frac12\right).$$

**Étape 2 — Calculer les probabilités utiles.**
Pour $k \in \{0\,;\,1\,;\,2\,;\,3\,;\,4\}$ :
$$P(X = k) = \binom4k \left(\frac12\right)^k \left(\frac12\right)^{4-k} = \frac{\binom4k}{16}.$$
On en déduit
$$P(X = 2) = \frac{\binom42}{16} = \frac{6}{16}, \quad P(X = 3) = \frac{\binom43}{16} = \frac{4}{16}, \quad P(X = 4) = \frac{\binom44}{16} = \frac{1}{16}.$$

**Étape 3 — Calculer $P(X \ge 2)$.**
Les événements $\{X = 2\}$, $\{X = 3\}$ et $\{X = 4\}$ sont incompatibles, donc
$$P(X \ge 2) = P(X = 2) + P(X = 3) + P(X = 4) = \frac{6}{16} + \frac{4}{16} + \frac{1}{16} = \frac{11}{16}.$$

**Étape 4 — Conditionner par $\{X \ge 2\}$.**
L'événement $\{X = 2\}$ est inclus dans $\{X \ge 2\}$, donc $\{X = 2\} \cap \{X \ge 2\} = \{X = 2\}$ et
$$P_{\{X \ge 2\}}(X = 2) = \frac{P(X = 2)}{P(X \ge 2)} = \frac{6/16}{11/16} = \frac{6}{11} \approx 0{,}545.$$

**Étape 5 — Vérifier.**
On contrôle $P(X \ge 2)$ par le complémentaire : $P(X = 0) = \frac{1}{16}$ et $P(X = 1) = \frac{4}{16}$, donc $P(X \ge 2) = 1 - \frac{5}{16} = \frac{11}{16}$. Le résultat $\frac{6}{11}$ est bien compris entre $0$ et $1$.

> **Conclusion.** Sachant que $X \ge 2$, la probabilité que $X = 2$ vaut $\boxed{\frac{6}{11}} \approx 0{,}545$.
`,
  "1re-probabilites-conditionnelles-ex25": r`
**Étape 1 — Traduire les données.**
Notons $E$ l'événement « la copie contient au moins une erreur » et $S$ l'événement « la copie est signalée par le correcteur ». On a
$$P(E) = 0{,}05, \quad P(\overline E) = 1 - 0{,}05 = 0{,}95, \quad P_E(S) = 0{,}92, \quad P_{\overline E}(S) = 0{,}08.$$
On cherche $P_S(E)$, la probabilité qu'une copie signalée contienne réellement une erreur.

**Étape 2 — Calculer la probabilité d'un signalement à juste titre.**
$$P(E \cap S) = P(E) \times P_E(S) = 0{,}05 \times 0{,}92 = 0{,}046.$$

**Étape 3 — Calculer la probabilité d'un faux positif.**
$$P(\overline E \cap S) = P(\overline E) \times P_{\overline E}(S) = 0{,}95 \times 0{,}08 = 0{,}076.$$

**Étape 4 — Calculer $P(S)$ par la formule des probabilités totales.**
Les événements $E$ et $\overline E$ forment une partition de l'univers, donc
$$P(S) = P(E \cap S) + P(\overline E \cap S) = 0{,}046 + 0{,}076 = 0{,}122.$$

**Étape 5 — Calculer la probabilité conditionnelle inverse.**
$$P_S(E) = \frac{P(E \cap S)}{P(S)} = \frac{0{,}046}{0{,}122} = \frac{46}{122} = \frac{23}{61} \approx 0{,}377.$$

**Étape 6 — Interpréter et vérifier.**
Parmi les copies signalées, il y a davantage de faux positifs ($0{,}076$) que de vraies erreurs signalées ($0{,}046$) : la probabilité qu'une copie signalée soit réellement erronée est donc inférieure à $0{,}5$, ce que confirme $\frac{23}{61} \approx 0{,}377$.

> **Conclusion.** La probabilité qu'une copie signalée contienne réellement une erreur est $P_S(E) = \boxed{\frac{23}{61}} \approx 0{,}377$.
`,
  "1re-probabilites-conditionnelles-ex26": r`
**Étape 1 — Exprimer la probabilité de l'événement contraire.**
On sait que $P(A) = x$ avec $0 < x < 1$. Les événements $A$ et $\overline A$ sont contraires, donc
$$P(\overline A) = 1 - P(A) = 1 - x.$$
Comme $x < 1$, on a bien $P(\overline A) > 0$.

**Étape 2 — Appliquer la formule des probabilités totales.**
Les événements $A$ et $\overline A$ forment une partition de l'univers :
$$P(B) = P(A)\,P_A(B) + P(\overline A)\,P_{\overline A}(B) = x \times \frac34 + (1 - x) \times \frac15.$$

**Étape 3 — Développer et réduire.**
$$P(B) = \frac34 x + \frac15 - \frac15 x = \left(\frac34 - \frac15\right)x + \frac15.$$
On met les coefficients au même dénominateur :
$$\frac34 - \frac15 = \frac{15}{20} - \frac{4}{20} = \frac{11}{20}.$$
Ainsi
$$P(B) = \frac{11}{20}x + \frac15.$$

**Étape 4 — Passer à l'écriture décimale.**
Comme $\frac{11}{20} = 0{,}55$ et $\frac15 = 0{,}2$, on obtient aussi
$$P(B) = 0{,}55x + 0{,}2 = 0{,}2 + 0{,}55x.$$

**Étape 5 — Vérifier sur les cas limites.**
Si $x$ tend vers $0$, $P(B)$ tend vers $\frac15 = P_{\overline A}(B)$ ; si $x$ tend vers $1$, $P(B)$ tend vers $\frac34 = P_A(B)$. Les deux cas limites sont cohérents avec la formule trouvée.

> **Conclusion.** La forme développée et réduite est $P(B) = \boxed{0.2 + 0.55x}$, soit aussi $P(B) = \frac{11}{20}x + \frac15$.
`,
  "1re-probabilites-conditionnelles-ex27": r`
**Étape 1 — Analyser l'affirmation A.**
Posons $q = P_A(B) = P_{\overline A}(B)$. Comme $A$ et $\overline A$ forment une partition de l'univers, la formule des probabilités totales donne
$$P(B) = P(A)\,P_A(B) + P(\overline A)\,P_{\overline A}(B) = q\bigl(P(A) + P(\overline A)\bigr) = q.$$
Ainsi $P_A(B) = P(B)$, donc $P(A \cap B) = P(A)\,P_A(B) = P(A)\,P(B)$ : $A$ et $B$ sont indépendants. L'affirmation A est vraie.

**Étape 2 — Analyser l'affirmation B.**
Si $A$ et $B$ sont indépendants, alors $P_A(B) = P(B)$. De plus, comme $P(\overline A) = 1 - P(A) > 0$, on a aussi $P_{\overline A}(B) = P(B)$. Donc
$$P_A(B) + P_{\overline A}(B) = 2P(B),$$
qui vaut $1$ seulement lorsque $P(B) = \frac12$. Par exemple, avec $P(B) = 0{,}3$, la somme vaut $0{,}6 \neq 1$. L'affirmation B est fausse.

**Étape 3 — Analyser l'affirmation C.**
Si $A$ et $B$ sont incompatibles, alors $P(A \cap B) = 0$. Comme $P(A) > 0$ et $P(B) > 0$,
$$P_A(B) = \frac{P(A \cap B)}{P(A)} = 0 \qquad\text{et}\qquad P_B(A) = \frac{P(A \cap B)}{P(B)} = 0.$$
L'affirmation C est vraie.

**Étape 4 — Analyser l'affirmation D.**
L'événement $A$ se décompose en deux événements incompatibles : $A = (A \cap B) \cup (A \cap \overline B)$. Donc
$$P(A \cap \overline B) = P(A) - P(A \cap B).$$
Si $A$ et $B$ sont indépendants, $P(A \cap B) = P(A)P(B)$, d'où
$$P(A \cap \overline B) = P(A) - P(A)\,P(B) = P(A)\bigl(1 - P(B)\bigr).$$
L'affirmation D est vraie.

**Étape 5 — Analyser l'affirmation E.**
Si $A$ et $B$ sont indépendants, alors $P(A \cap B) = P(A) \times P(B)$. Comme $P(A) > 0$ et $P(B) > 0$, ce produit est strictement positif : $A \cap B \neq \varnothing$, donc $A$ et $B$ ne sont pas incompatibles. L'affirmation E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $P_A(B)=P_{\overline A}(B)$, alors $A$ et $B$ sont indépendants. », la proposition C : « Si $A$ et $B$ sont incompatibles, alors $P_A(B)=P_B(A)=0$. » et la proposition D : « Si $A$ et $B$ sont indépendants, alors $P(A\cap\overline B)=P(A)\,(1-P(B))$. »
`,
  "1re-probabilites-conditionnelles-ex28": r`
**Étape 1 — Construire l'univers des deux naissances.**
On note $G$ « garçon » et $F$ « fille », et on ordonne les issues par âge (aîné puis cadet). Chaque enfant a la probabilité $\frac12$ d'être un garçon, et les sexes sont indépendants. L'univers est donc
$$\Omega = \{GG\,;\,GF\,;\,FG\,;\,FF\},$$
les quatre issues étant équiprobables, chacune de probabilité $\frac14$.

**Étape 2 — Traduire le conditionnement.**
Notons $C$ l'événement « au moins un des deux enfants est un garçon ». Il est réalisé pour les issues $GG$, $GF$ et $FG$, donc
$$P(C) = \frac34.$$
Notons $D$ l'événement « les deux enfants sont des garçons » : $D = \{GG\}$, donc $P(D) = \frac14$. Comme $D \subset C$, on a $C \cap D = D$ et $P(C \cap D) = \frac14$.

**Étape 3 — Calculer la probabilité conditionnelle.**
Sachant qu'au moins un enfant est un garçon, la probabilité que les deux le soient est
$$P_C(D) = \frac{P(C \cap D)}{P(C)} = \frac{1/4}{3/4} = \frac13.$$

**Étape 4 — Éliminer les autres propositions.**
- B, $\frac12$, est l'erreur classique qui oublie que $GF$ et $FG$ sont deux issues distinctes (c'est la réponse que l'on obtient si l'on conditionne par « l'aîné est un garçon »).
- C, $\frac14$, est $P(D)$ sans tenir compte du conditionnement.
- D, $\frac23$, est $1 - \frac13$ et ne correspond à aucune probabilité conditionnelle demandée ici.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac13$ ».
`,
  "1re-probabilites-conditionnelles-ex29": r`
**Étape 1 — Décrire l'univers.**
On lance deux dés équilibrés : il y a $36$ couples $(i\,;\,j)$ avec $1 \le i \le 6$ et $1 \le j \le 6$, tous équiprobables.

**Étape 2 — Calculer $P(A)$.**
L'événement $A$ « la somme est supérieure ou égale à $10$ » contient :
- somme $10$ : $(4\,;\,6)$, $(5\,;\,5)$, $(6\,;\,4)$ ;
- somme $11$ : $(5\,;\,6)$, $(6\,;\,5)$ ;
- somme $12$ : $(6\,;\,6)$.
Soit $6$ couples, donc
$$P(A) = \frac{6}{36} = \frac16.$$

**Étape 3 — Calculer $P(B)$.**
L'événement $B$ « au moins un dé affiche $6$ » contient les $6$ couples dont le premier dé vaut $6$, les $6$ couples dont le second vaut $6$, en retranchant $(6\,;\,6)$ compté deux fois :
$$P(B) = \frac{6 + 6 - 1}{36} = \frac{11}{36}.$$

**Étape 4 — Calculer $P(A \cap B)$.**
Parmi les couples de $A$, ceux qui contiennent au moins un $6$ sont $(4\,;\,6)$, $(6\,;\,4)$, $(5\,;\,6)$, $(6\,;\,5)$ et $(6\,;\,6)$, soit $5$ couples :
$$P(A \cap B) = \frac{5}{36}.$$

**Étape 5 — Comparer $P(A \cap B)$ et $P(A) \times P(B)$.**
$$P(A) \times P(B) = \frac16 \times \frac{11}{36} = \frac{11}{216}, \qquad P(A \cap B) = \frac{5}{36} = \frac{30}{216}.$$
Comme $\frac{11}{216} \neq \frac{30}{216}$, on a $P(A \cap B) \neq P(A) \times P(B)$ : les événements $A$ et $B$ ne sont pas indépendants.

**Étape 6 — Interpréter.**
Sachant que $B$ est réalisé, $P_B(A) = \frac{5/36}{11/36} = \frac{5}{11} \approx 0{,}455$, bien différent de $P(A) = \frac16 \approx 0{,}167$ : la présence d'un $6$ augmente fortement la probabilité d'obtenir une somme au moins égale à $10$.

> **Conclusion.** **Non**, les événements $A$ et $B$ ne sont pas indépendants.
`,
};
