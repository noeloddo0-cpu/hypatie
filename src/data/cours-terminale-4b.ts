import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Terminale spécialité, nouveau programme (rentrée 2027).
 * Chapitre « Combinatoire, loi binomiale et échantillonnage ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, démonstrations,
 * méthodes types, approfondissements et formulaire. Rédaction originale.
 */
export const coursTerminale4b: Record<string, CoursePack> = {
  "tle-probabilites": {
    objectives: [
      "Distinguer listes, arrangements, permutations et combinaisons, et choisir le bon outil de dénombrement",
      "Démontrer et utiliser la relation de Pascal, la formule du binôme de Newton et les sommes de coefficients binomiaux",
      "Reconnaître un schéma de Bernoulli et justifier qu'une variable aléatoire suit une loi binomiale",
      "Calculer une probabilité binomiale et une probabilité d'événement du type « au moins » ou « entre deux bornes »",
      "Établir et utiliser l'espérance et la variance d'une variable aléatoire de loi binomiale",
      "Déterminer un intervalle de fluctuation asymptotique et prendre une décision au seuil de 5 %",
      "Construire, interpréter et critiquer un intervalle de confiance d'une proportion inconnue",
      "Simuler une expérience aléatoire et utiliser la loi des grands nombres pour contrôler un modèle",
    ],
    sections: [
      {
        title: "Introduction : compter, modéliser, décider",
        body: r`Ce chapitre est le point d'aboutissement des probabilités du lycée. En Première, on a appris à calculer des probabilités conditionnelles, à reconnaître des situations d'indépendance et à manipuler une variable aléatoire, son espérance et sa variance. En Terminale, on franchit trois marches : on apprend à **compter** sans énumérer (combinatoire), à **modéliser** des expériences répétées (loi binomiale), puis à **décider** et **estimer** à partir d'un échantillon (intervalles de fluctuation et de confiance).

Les trois blocs du chapitre se répondent. La combinatoire fournit la formule de la loi binomiale, la loi binomiale fournit le modèle des sondages et des contrôles qualité, et l'étude de la fréquence $F_n = X_n/n$ permet de passer du connu (la proportion $p$ supposée) à l'inconnu (la proportion $p$ à estimer). C'est aussi un chapitre où l'on **prouve** : la plupart des formules s'obtiennent par un raisonnement combinatoire ou par récurrence, et les grands lycées demandent de savoir les redémontrer, pas seulement les citer.

**Prérequis indispensables.**
- Notion d'ensemble fini, de partie, de cardinal ; opérations sur les événements ($\cup$, $\cap$, complémentaire) et formules de probabilité de Première.
- Probabilité conditionnelle $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ pour $P(B) > 0$ ; indépendance de deux événements.
- Variable aléatoire finie : loi, espérance $E(X)$, variance $V(X)$, écart type $\sigma(X)$ ; linéarité de l'espérance.
- Signalons une notation utile : $\binom nk$ se lit « $k$ parmi $n$ » (et non « $n$ parmi $k$ ») ; $\mathbb{P}$ ou $P$ désignent indifféremment une probabilité.

**Ce que les grands lycées attendent à la fin du chapitre.**
1. Savoir **choisir et justifier** un modèle de dénombrement (avec un ordre ou non, avec remise ou non).
2. Savoir **énoncer les hypothèses** d'un schéma de Bernoulli avant d'écrire « $X$ suit la loi binomiale $\mathcal B(n;p)$ » : c'est ce point, souvent oublié, qui rapporte ou coûte des points.
3. Savoir **démontrer** la formule de la loi binomiale, les formules de Pascal et du binôme, puis $E(X) = np$ et $V(X) = np(1-p)$.
4. Savoir **rédiger une décision statistique** en trois temps : hypothèse, calcul de l'intervalle, comparaison et conclusion prudente.
5. Savoir **distinguer** sans hésiter l'intervalle de fluctuation (la proportion $p$ est supposée connue) et l'intervalle de confiance (la proportion $p$ est inconnue).`,
      },
      {
        title: "1. Dénombrement : listes, arrangements, permutations et combinaisons",
        body: r`Compter sans lister est le premier réflexe à acquérir : les questions de probabilités commencent presque toujours par un dénombrement. Tout repose sur deux principes élémentaires.

**Principe additif.** Si $A$ et $B$ sont deux ensembles finis **disjoints** ($A \cap B = \varnothing$), alors
$$\operatorname{Card}(A \cup B) = \operatorname{Card}(A) + \operatorname{Card}(B).$$
Plus généralement, si $A_1, \dots, A_m$ sont deux à deux disjoints, le cardinal de leur réunion est la somme des cardinaux. C'est ce qu'on utilise dès qu'on partitionne les issues en cas : « soit l'objet vérifie ceci, soit il vérifie cela ».

**Principe multiplicatif.** Si $A$ et $B$ sont deux ensembles finis, alors $\operatorname{Card}(A \times B) = \operatorname{Card}(A) \times \operatorname{Card}(B)$. Pour chaque choix d'un premier élément ($\operatorname{Card}(A)$ possibilités), il y a $\operatorname{Card}(B)$ choix du second : on forme $\operatorname{Card}(A)$ paquets disjoints de $\operatorname{Card}(B)$ couples, et le principe additif donne le produit. Par récurrence, une expérience se déroulant en $k$ étapes (avec $n_i$ possibilités à l'étape $i$, indépendamment des choix précédents) admet $n_1 \times n_2 \times \cdots \times n_k$ issues.

**1) Les $k$-listes (ou $k$-uplets) d'un ensemble à $n$ éléments.** On choisit $k$ éléments, dans un ordre précis, en autorisant les répétitions : il y a $n$ choix pour chaque emplacement, donc $n^k$ listes. *Exemple.* Les mots de 3 lettres sur l'alphabet $\{A,B,C\}$ (répétitions autorisées) sont au nombre de $3^3 = 27$ ; les codes de 4 chiffres sont au nombre de $10^4$.

**2) Les arrangements (listes sans répétition).** Soient $n \ge 1$ et $0 \le k \le n$. Un **arrangement** de $k$ éléments parmi $n$ est une liste ordonnée de $k$ éléments distincts choisis parmi $n$. Le nombre d'arrangements est
$$A_n^k = n(n-1)(n-2)\cdots(n-k+1) = \frac{n!}{(n-k)!}.$$
En effet, on a $n$ choix pour le premier élément, $n-1$ pour le second (le premier étant interdit), et ainsi de suite jusqu'au $k$-ième élément, pour lequel il reste $n-k+1$ choix ; le principe multiplicatif donne le produit. On note $n! = n \times (n-1) \times \cdots \times 2 \times 1$ la **factorielle** de $n$, avec la convention $0! = 1$. *Exemples.* Un podium de 3 personnes parmi 10 : $10 \times 9 \times 8 = 720$ arrangements. Un code de 4 chiffres distincts : $10 \times 9 \times 8 \times 7 = 5040$.

**3) Les permutations.** Une permutation de $n$ objets distincts est un arrangement des $n$ objets : il y en a
$$A_n^n = n!$$
(par exemple $5! = 120$ façons d'aligner 5 personnes). *Exemple.* Le nombre d'anagrammes du mot ANANAS : le mot comporte 6 lettres dont 3 A et 2 N. Chaque mot obtenu est compté $3! \times 2!$ fois si l'on distingue les A et les N entre eux (trois A « étiquetés » dans 3 positions, deux N « étiquetés » dans 2 positions). Il y a donc
$$\frac{6!}{3!\,2!} = \frac{720}{6 \times 2} = 60$$
anagrammes distincts.

**4) Les combinaisons.** Soient $n \ge 0$ et $0 \le k \le n$. Une **combinaison** de $k$ éléments parmi $n$ est une partie (un sous-ensemble non ordonné) de cardinal $k$ d'un ensemble $E$ à $n$ éléments. Son nombre est le **coefficient binomial**
$$\binom nk = \frac{n!}{k!(n-k)!} = \frac{A_n^k}{k!}.$$
**Démonstration.** Toutes les listes ordonnées de $k$ éléments distincts de $E$ (il y en a $A_n^k$) s'obtiennent en choisissant d'abord une partie $S$ de cardinal $k$ (il y en a $\binom nk$), puis en ordonnant ses $k$ éléments (il y a $k!$ ordres possibles). Donc $A_n^k = \binom nk \times k!$, d'où la formule.

**Propriétés immédiates.**
- $\binom n0 = \binom nn = 1$, $\binom n1 = n$ ; $\binom nk = 0$ si $k < 0$ ou $k > n$.
- **Symétrie** : $\binom nk = \binom{n}{n-k}$ (choisir une partie de $k$ éléments revient à choisir son complémentaire).
- $\binom nk$ est toujours un entier, bien que la formule s'écrive avec des factorielles.
- Pour $k = 2$ : $\binom n2 = \frac{n(n-1)}{2}$ ; pour $n = 5$ : $1,\,5,\,10,\,10,\,5,\,1$.

**Exemples résolus.**
- *Délégués.* Parmi 30 élèves, choisir un délégué et son adjoint : $30 \times 29 = 870$ (l'ordre compte : arrêt). Choisir un comité de 2 élèves : $\binom{30}{2} = \frac{30 \times 29}{2} = 435$ (l'ordre ne compte pas : combinaison). Choisir un comité de 3 élèves : $\binom{30}{3} = \frac{30 \times 29 \times 28}{6} = 4060$.
- *Nombres à quatre chiffres distincts.* Le premier chiffre ne peut pas être 0 : 9 choix ; le deuxième chiffre est quelconque parmi 0–9 sauf le premier : 9 choix ; puis 8, puis 7. Soit $9 \times 9 \times 8 \times 7 = 4536$. Si l'on autorise le 0 en tête (codes), on trouve $10 \times 9 \times 8 \times 7 = 5040$.
- *Mains de cartes.* Un jeu de 32 cartes. Le nombre de mains de 5 cartes est $\binom{32}{5} = \frac{32 \times 31 \times 30 \times 29 \times 28}{120} = 201\,376$. Le nombre de mains contenant exactement un as est $\binom41 \binom{28}{4} = 4 \times 20\,475 = 81\,900$ : on choisit l'as (4 façons) puis 4 cartes hors des as ($\binom{28}{4}$ façons). Le nombre de mains contenant au moins un as est le total diminué des mains sans aucun as : $\binom{32}{5} - \binom{28}{5} = 201\,376 - 98\,280 = 103\,096$.

**Deux stratégies complémentaires.** Pour « au moins un », on passe par le complémentaire (« aucun »). Pour un ensemble compliqué, on **partitionne** les issues en cas disjoints (par exemple selon le premier chiffre, ou selon la présence de 0) et on applique le principe additif. Un dénombrement se résume donc toujours à la même question : *les cas que je compte sont-ils disjoints, et ai-je bien traité les $k$ étapes ?*

> **Erreur classique.** Confondre $\binom{20}{3} = 1140$ (choisir 3 délégués sans rôle) et $20 \times 19 \times 18 = 6840$ (désigner un président, un trésorier et un secrétaire). Le mot « parmi » sans rôle appelle une combinaison ; dès que les places sont nommées ou que l'ordre intervient, on utilise un arrangement.`,
      },
      {
        title: "2. Coefficients binomiaux : relation de Pascal et formule du binôme",
        body: r`**Relation de Pascal.** Pour tous entiers $n \ge 1$ et $1 \le k \le n-1$ :
$$\binom nk = \binom{n-1}{k} + \binom{n-1}{k-1}.$$
Avec la convention $\binom nk = 0$ hors des bornes, elle reste vraie pour $0 \le k \le n$ : pour $k = 0$ elle dit $\binom n0 = \binom{n-1}{0} = 1$, pour $k = n$ elle dit $\binom nn = \binom{n-1}{n-1} = 1$.

**Démonstration combinatoire.** Soit $E$ un ensemble à $n$ éléments et $a \in E$ un élément fixé. Une partie $S$ de $E$ à $k$ éléments vérifie exactement l'une des deux propriétés :
- soit $a \notin S$ : $S$ est une partie à $k$ éléments de $E \setminus \{a\}$, qui possède $n-1$ éléments : $\binom{n-1}{k}$ possibilités ;
- soit $a \in S$ : alors $S \setminus \{a\}$ est une partie à $k-1$ éléments de $E \setminus \{a\}$ : $\binom{n-1}{k-1}$ possibilités.

Ces deux cas sont disjoints et exhaustifs ; le principe additif donne la relation.

**Conséquence (formule d'itération).** Pour $1 \le k \le n$,
$$\binom nk = \frac nk \binom{n-1}{k-1}.$$
*Démonstration.* $\binom nk = \frac{n!}{k!(n-k)!} = \frac nk \cdot \frac{(n-1)!}{(k-1)!(n-k)!} = \frac nk \binom{n-1}{k-1}$. *Exemple.* $\binom{10}{3} = \frac{10}{3}\binom92 = \frac{10}{3} \times 36 = 120$ ; par symétrie $\binom{10}{7} = \binom{10}{3} = 120$.

**Triangle de Pascal.** Chaque ligne s'obtient en additionnant deux termes voisins de la ligne précédente :
- ligne 0 : $1$ ;
- ligne 1 : $1 \quad 1$ ;
- ligne 2 : $1 \quad 2 \quad 1$ ;
- ligne 3 : $1 \quad 3 \quad 3 \quad 1$ ;
- ligne 4 : $1 \quad 4 \quad 6 \quad 4 \quad 1$ ;
- ligne 5 : $1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1$ ;
- ligne 6 : $1 \quad 6 \quad 15 \quad 20 \quad 15 \quad 6 \quad 1$.

**Théorème (formule du binôme de Newton).** Pour tout entier $n \ge 0$ et tous réels $a, b$ :
$$(a+b)^n = \sum_{k=0}^{n} \binom nk a^k b^{\,n-k}.$$
Les nombres $\binom nk$ sont appelés les **coefficients binomiaux** parce qu'ils apparaissent dans le développement de la puissance d'un binôme.

**Démonstration par récurrence sur $n$.** Pour $n = 0$, les deux membres valent $1$. Supposons la formule vraie au rang $n$. Alors
$$(a+b)^{n+1} = (a+b)\sum_{k=0}^{n}\binom nk a^k b^{n-k} = \sum_{k=0}^{n}\binom nk a^{k+1} b^{n-k} + \sum_{k=0}^{n}\binom nk a^k b^{n+1-k}.$$
Dans la première somme, posons $j = k+1$ :
$$\sum_{k=0}^{n}\binom nk a^{k+1} b^{n-k} = \sum_{j=1}^{n+1}\binom{n}{j-1} a^j b^{n+1-j}.$$
En réunissant les deux sommes, le terme d'exposant $j = 0$ vaut $\binom n0 b^{n+1} = b^{n+1}$ et le terme $j = n+1$ vaut $\binom nn a^{n+1} = a^{n+1}$. Pour $1 \le j \le n$, le coefficient de $a^j b^{n+1-j}$ est
$$\binom{n}{j-1} + \binom{n}{j} = \binom{n+1}{j}$$
d'après la relation de Pascal. Donc $(a+b)^{n+1} = \sum_{j=0}^{n+1}\binom{n+1}{j} a^j b^{n+1-j}$, ce qui achève la récurrence.

**Conséquences à connaître par cœur.**
- En prenant $a = b = 1$ : $\sum_{k=0}^{n}\binom nk = 2^n$. C'est aussi le nombre total de parties d'un ensemble à $n$ éléments (on choisit pour chaque élément : dans la partie ou hors de la partie).
- En prenant $a = 1$, $b = -1$ : $\sum_{k=0}^{n}(-1)^k \binom nk = 0$ pour $n \ge 1$. Autrement dit $\binom n0 + \binom n2 + \binom n4 + \cdots = \binom n1 + \binom n3 + \cdots$ : pour $n \ge 1$, il y a autant de parties de cardinal pair que de cardinal impair, à savoir $2^{n-1}$ chacune.
- Pour $n \ge 1$ : $\sum_{k=0}^{n} k\binom nk = n\,2^{n-1}$. *Démonstration.* Pour $k \ge 1$, $k\binom nk = n\binom{n-1}{k-1}$ ; donc
$$\sum_{k=0}^{n} k\binom nk = n\sum_{k=1}^{n}\binom{n-1}{k-1} = n\sum_{j=0}^{n-1}\binom{n-1}{j} = n\,2^{n-1}.$$
Interprétation : on compte de deux façons les couples $(S, x)$ où $S$ est une partie de $E$ et $x \in S$.

**Exemples résolus.**
- *Développement.* $(2x+1)^4 = \sum_{k=0}^{4}\binom 4k (2x)^k = 1 + 4(2x) + 6(4x^2) + 4(8x^3) + 16x^4 = 16x^4 + 32x^3 + 24x^2 + 8x + 1$. Vérification : pour $x = 1$, les deux membres valent $81 = 3^4$.
- *Coefficient d'un terme.* Le coefficient de $x^2$ dans $\left(x + \frac1x\right)^8$ s'obtient par le terme général :
$$\left(x+\frac1x\right)^8 = \sum_{k=0}^{8}\binom 8k x^k \left(\frac1x\right)^{8-k} = \sum_{k=0}^{8}\binom 8k x^{2k-8}.$$
L'exposant vaut $2$ lorsque $2k - 8 = 2$, soit $k = 5$ : le coefficient est $\binom85 = 56$.
- *Parité.* $\binom{10}{0} + \binom{10}{2} + \cdots + \binom{10}{10} = 2^9 = 512$.`,
      },
      {
        title: "3. Probabilités finies et variables aléatoires : les outils du modèle binomial",
        body: r`**Univers et événements.** Une expérience aléatoire finie a pour ensemble des issues (ou univers) $\Omega = \{\omega_1, \dots, \omega_m\}$. Un **événement** $A$ est une partie de $\Omega$ ; il est réalisé lorsque l'issue appartient à $A$. L'événement impossible est $\varnothing$, l'événement certain est $\Omega$. Pour deux événements $A, B$ : $A \cup B$ signifie « $A$ ou $B$ », $A \cap B$ signifie « $A$ et $B$ », $\overline A$ est l'événement contraire, et $A$ et $B$ sont **incompatibles** lorsque $A \cap B = \varnothing$.

**Loi de probabilité.** Une loi de probabilité sur $\Omega$ associe à chaque événement une probabilité $P(A)$ telle que :
- $P(\Omega) = 1$ et $P(\varnothing) = 0$ ;
- pour deux événements incompatibles $A$ et $B$, $P(A \cup B) = P(A) + P(B)$ (additivité) ;
- plus généralement, la probabilité d'une réunion d'événements deux à deux incompatibles est la somme de leurs probabilités.

En particulier $P(\overline A) = 1 - P(A)$ (car $A$ et $\overline A$ sont incompatibles et de réunion $\Omega$), et $0 \le P(A) \le 1$.

**Formule de réunion.** Pour tous événements $A$ et $B$ :
$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
*Démonstration.* On écrit $B = (B \cap A) \cup (B \cap \overline A)$, réunion disjointe, donc $P(B \cap \overline A) = P(B) - P(A \cap B)$. Or $A \cup B = A \cup (B \cap \overline A)$, réunion disjointe, d'où $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. On en déduit aussi que si $A \subset B$, alors $P(A) \le P(B)$.

**Équiprobabilité.** Lorsque toutes les issues ont la même probabilité (loi uniforme), chaque issue a pour probabilité $\frac{1}{\operatorname{Card}(\Omega)}$ et, pour tout événement $A$,
$$P(A) = \frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}.$$
Cette formule n'est valable **que** sous l'hypothèse d'équiprobabilité. *Contre-exemple.* Un dé truqué vérifie $P(1) = \frac12$ et $P(2) = P(3) = P(4) = P(5) = P(6) = \frac{1}{10}$ (la somme vaut bien $1$). Pour $A = \{2\,;\,4\,;\,6\}$ (résultat pair), $P(A) = \frac{3}{10}$, alors que $\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)} = \frac{3}{6} = \frac12$. Avant d'utiliser la formule du cardinal, il faut donc justifier l'équiprobabilité (symétrie du dé, des boules identiques, tirage au hasard…).

**Indépendance de deux événements.** $A$ et $B$ sont indépendants lorsque
$$P(A \cap B) = P(A) \times P(B).$$
Ne pas confondre avec « incompatibles ». Si $P(A) > 0$ et $P(B) > 0$, deux événements incompatibles ne sont pas indépendants, car $P(A \cap B) = 0 \ne P(A)P(B)$.

**Variables aléatoires.** Une variable aléatoire $X$ sur $\Omega$ associe un réel à chaque issue. Si $X$ prend les valeurs $x_1, \dots, x_r$, sa loi est la donnée des $P(X = x_i)$, avec $P(X = x_i) \ge 0$ et $\sum_{i=1}^{r} P(X = x_i) = 1$. On définit :
$$E(X) = \sum_{i=1}^{r} x_i\,P(X = x_i), \qquad V(X) = E\big((X - E(X))^2\big) = \sum_{i=1}^{r} (x_i - E(X))^2 P(X = x_i), \qquad \sigma(X) = \sqrt{V(X)}.$$
L'espérance est la valeur moyenne pondérée de $X$ ; la variance et l'écart type mesurent la dispersion autour de cette moyenne.

**Formule de Koenig (calcul de la variance).**
$$V(X) = E(X^2) - \big(E(X)\big)^2.$$
*Démonstration.* Par linéarité de l'espérance (voir ci-dessous), $V(X) = E\big(X^2 - 2E(X)X + (E(X))^2\big) = E(X^2) - 2E(X)E(X) + (E(X))^2 = E(X^2) - (E(X))^2$.

**Linéarité et transformation affine.** Pour toutes variables $X, Y$ et tous réels $a, b$ :
$$E(X+Y) = E(X) + E(Y), \qquad E(aX+b) = aE(X) + b.$$
Pour la variance, le coefficient $a$ intervient au carré et la constante $b$ n'intervient pas :
$$V(aX+b) = a^2 V(X), \qquad \sigma(aX+b) = |a|\,\sigma(X).$$
*Démonstration.* $aX + b - E(aX+b) = a\,(X - E(X))$, donc $V(aX+b) = E\big(a^2(X-E(X))^2\big) = a^2 V(X)$. En particulier $V(-X) = V(X)$ : changer de signe ne change pas la dispersion.

**Indépendance de deux variables et variance de la somme.** Deux variables $X$ et $Y$ sont **indépendantes** lorsque, pour tous réels $x$ et $y$,
$$P(X = x \text{ et } Y = y) = P(X = x) \times P(Y = y).$$
Alors $E(XY) = E(X)E(Y)$ : dans la somme $E(XY) = \sum_{x,y} xy\,P(X=x)P(Y=y)$, on sépare les variables en produit de deux sommes. On en déduit que **si $X$ et $Y$ sont indépendantes**, alors
$$V(X+Y) = V(X) + V(Y).$$
En effet, $V(X+Y) = E(X^2) + 2E(XY) + E(Y^2) - \big(E(X)+E(Y)\big)^2 = V(X) + V(Y) + 2\big(E(XY) - E(X)E(Y)\big)$, et le dernier terme est nul. **Cette additivité est fausse sans hypothèse d'indépendance.** *Contre-exemple.* Si $X$ suit une loi de Bernoulli de paramètre $p \in\,]0\,;\,1[$ et si $Y = 1 - X$, alors $X + Y = 1$, donc $V(X+Y) = 0$, tandis que $V(X) + V(Y) = 2p(1-p) > 0$.

**Variable de Bernoulli.** Une variable $X$ à valeurs dans $\{0\,;\,1\}$, telle que $P(X=1) = p$ et $P(X=0) = 1-p$, suit la loi de Bernoulli de paramètre $p$. Comme $X^2 = X$, on a $E(X^2) = E(X) = p$, donc
$$E(X) = p, \qquad V(X) = p - p^2 = p(1-p).$$

**Exemples résolus.**
- *Gain à un jeu.* On lance un dé équilibré. On gagne 10 € si l'on obtient un 6, on perd 3 € sinon. Le gain $G$ prend les valeurs $10$ (probabilité $\frac16$) et $-3$ (probabilité $\frac56$). Alors
$$E(G) = 10 \times \frac16 - 3 \times \frac56 = \frac{10 - 15}{6} = -\frac56 \approx -0,83,$$
donc le jeu est défavorable au joueur (il perd en moyenne environ 0,83 € par partie). Par ailleurs $E(G^2) = 100 \times \frac16 + 9 \times \frac56 = \frac{145}{6}$, donc $V(G) = \frac{145}{6} - \frac{25}{36} = \frac{845}{36} \approx 23,47$ et $\sigma(G) \approx 4,84$.
- *Somme de deux dés.* Soient $X$ et $Y$ les résultats de deux dés équilibrés indépendants. $E(X) = E(Y) = \frac{1+2+\cdots+6}{6} = \frac72$ et $E(X^2) = \frac{1+4+9+16+25+36}{6} = \frac{91}{6}$, donc $V(X) = \frac{91}{6} - \frac{49}{4} = \frac{35}{12}$. Ainsi $E(X+Y) = 7$ et, par indépendance, $V(X+Y) = \frac{35}{6} \approx 5,83$, d'où $\sigma(X+Y) \approx 2,42$.`,
      },
      {
        title: "4. Épreuve de Bernoulli et schéma de Bernoulli",
        body: r`**Épreuve de Bernoulli.** Une épreuve aléatoire est une **épreuve de Bernoulli** lorsqu'elle n'a que deux issues possibles : le **succès** (noté $S$), de probabilité $p \in [0\,;\,1]$, et l'**échec**, de probabilité $1-p$. La variable aléatoire égale à $1$ en cas de succès et à $0$ en cas d'échec suit la loi de Bernoulli $\mathcal B(1\,;\,p)$. *Exemples.* Tirer une boule dans une urne et regarder si elle est rouge ; lancer une pièce et regarder si l'on obtient pile ; prélever une pièce fabriquée et vérifier si elle est conforme.

**Schéma de Bernoulli.** Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli **identiques** (même probabilité de succès $p$) et **indépendantes**. L'indépendance signifie ici que, pour tout choix d'issues $e_1, e_2, \dots, e_n$ (succès ou échec à chaque étape),
$$P(e_1 \cap e_2 \cap \cdots \cap e_n) = P(e_1) \times P(e_2) \times \cdots \times P(e_n).$$
Par conséquent, une suite précise comportant $k$ succès et $n-k$ échecs a pour probabilité
$$p^k (1-p)^{n-k},$$
quel que soit l'ordre des succès et des échecs.

**Exemple.** Une urne contient 10 boules : 3 rouges et 7 bleues. On tire 4 fois de suite une boule **en la remettant** dans l'urne après chaque tirage. Chaque tirage est une épreuve de Bernoulli de paramètre $p = 0,3$ (succès : « la boule est rouge »). L'urne est reconstituée à l'identique et les tirages s'effectuent dans les mêmes conditions : les quatre tirages sont indépendants. On a donc bien un schéma de Bernoulli de paramètres $n = 4$ et $p = 0,3$.
- La probabilité d'obtenir la suite rouge-rouge-bleu-bleu, **dans cet ordre**, est $0,3^2 \times 0,7^2 = 0,0441$.
- La probabilité d'obtenir **exactement deux** boules rouges (sans se préoccuper de l'ordre) est $6 \times 0,0441 = 0,2646$, car il y a $\binom42 = 6$ suites comportant deux rouges et deux bleues : RRBB, RBRB, RBBR, BRRB, BRBR, BBRR. Ces six événements sont disjoints et ont tous la même probabilité.

**Contre-exemple (tirage sans remise).** Reprenons la même urne mais extrayons 4 boules **simultanément** (ou successivement sans remise). Après une boule rouge, l'urne ne contient plus que 2 rouges sur 9 boules : la probabilité d'obtenir une rouge au deuxième tirage, sachant que le premier tirage a donné une rouge, vaut $\frac29$, et non $\frac{3}{10}$. Les épreuves ne sont pas indépendantes : ce n'est pas un schéma de Bernoulli. Le décompte réel donne, pour $X$ le nombre de boules rouges,
$$P(X = 2) = \frac{\binom32\binom72}{\binom{10}{4}} = \frac{3 \times 21}{210} = \frac{63}{210} = 0,3,$$
alors que le modèle binomial $\mathcal B(4\,;\,0,3)$ donnerait $\binom42(0,3)^2(0,7)^2 = 0,2646$. De même, $P(X = 3) = \frac{\binom33\binom71}{\binom{10}{4}} = \frac{7}{210} = \frac{1}{30} \approx 0,0333$, contre $\binom43(0,3)^3(0,7) = 0,0756$ pour la loi binomiale. Les deux modèles ne se confondent pas.

**Exemple (au moins un succès).** On lance quatre fois de suite un dé équilibré. Les lancers sont indépendants et chaque lancer est une épreuve de Bernoulli de paramètre $p = \frac16$ (succès : « obtenir un 6 »). La probabilité de n'obtenir aucun 6 est $\left(\frac56\right)^4 = \frac{625}{1296}$ ; donc la probabilité d'obtenir au moins un 6 vaut
$$1 - \left(\frac56\right)^4 = \frac{1296 - 625}{1296} = \frac{671}{1296} \approx 0,518.$$
Retenir le réflexe : « au moins un » se calcule presque toujours par le complémentaire (« aucun »), dont la probabilité est un produit simple.

**Les quatre conditions à vérifier.** Pour pouvoir parler de schéma de Bernoulli, il faut :
1. un nombre $n$ fixé à l'avance d'épreuves ;
2. exactement deux issues à chaque épreuve (succès / échec) ;
3. la **même** probabilité $p$ de succès à chaque épreuve ;
4. l'**indépendance** des épreuves.

Lorsque $n$ n'est pas fixé à l'avance (on répète jusqu'au premier succès), on sort du cadre du schéma de Bernoulli. De même, un tirage sans remise n'est pas un schéma de Bernoulli ; si la population est très grande devant l'échantillon (taille de la population au moins dix fois supérieure à celle de l'échantillon), on peut **approximer** les tirages sans remise par des tirages indépendants, mais c'est une approximation qu'il faut signaler.`,
      },
      {
        title: "5. Loi binomiale : définition, formule et calculs de probabilités",
        body: r`**Définition.** Soit un schéma de Bernoulli de paramètres $n$ et $p$ (donc $n \ge 1$ et $0 \le p \le 1$). On appelle **variable aléatoire binomiale** la variable $X$ égale au nombre de succès obtenus au cours des $n$ épreuves. On dit que $X$ suit la **loi binomiale** de paramètres $n$ et $p$, et l'on note
$$X \sim \mathcal B(n\,;\,p).$$
La variable $X$ prend ses valeurs dans $\{0\,;\,1\,;\,\dots\,;\,n\}$.

**Théorème (loi de probabilité binomiale).** Si $X \sim \mathcal B(n\,;\,p)$, alors pour tout entier $k \in \{0\,;\,\dots\,;\,n\}$,
$$P(X = k) = \binom nk p^k (1-p)^{n-k}.$$

**Démonstration.** Fixons $k \in \{0\,;\,\dots\,;\,n\}$. Pour chaque partie $I$ de $\{1\,;\,2\,;\,\dots\,;\,n\}$ de cardinal $k$, notons $E_I$ l'événement : « les épreuves dont l'indice appartient à $I$ donnent un succès, et les autres donnent un échec ». Dire que $X = k$, c'est dire que l'ensemble des indices des épreuves qui donnent un succès est une partie de cardinal $k$ : ainsi
$$\{X = k\} = \bigcup_{\operatorname{Card}(I) = k} E_I.$$
- Il y a $\binom nk$ parties $I$ de cardinal $k$.
- Deux parties distinctes $I$ et $J$ donnent des événements $E_I$ et $E_J$ **incompatibles** : une même expérience ne peut pas avoir simultanément des succès exactement aux indices de $I$ et exactement à ceux de $J$.
- Pour chaque $I$, l'indépendance des épreuves donne $P(E_I) = p^k(1-p)^{n-k}$ : $k$ facteurs $p$ et $n-k$ facteurs $1-p$.

Par additivité pour des événements deux à deux incompatibles,
$$P(X = k) = \sum_{\operatorname{Card}(I) = k} P(E_I) = \binom nk p^k(1-p)^{n-k}.$$

**Vérification (la loi est bien normalisée).** Pour $0 \le p \le 1$, chaque probabilité est positive ou nulle. De plus, par la formule du binôme avec $a = p$ et $b = 1-p$,
$$\sum_{k=0}^{n} P(X = k) = \sum_{k=0}^{n}\binom nk p^k(1-p)^{n-k} = \big(p + (1-p)\big)^n = 1.$$

**Cas particulier $p = \frac12$.** Alors $P(X = k) = \frac{\binom nk}{2^n}$. La symétrie $\binom nk = \binom{n}{n-k}$ donne $P(X = k) = P(X = n-k)$ : la loi est symétrique autour de $\frac n2$. Par exemple, si $X \sim \mathcal B(10\,;\,0,5)$,
$$P(X = 7) = P(X = 3) = \frac{\binom{10}{3}}{2^{10}} = \frac{120}{1024} = \frac{15}{128} \approx 0,1172.$$

**Exemple guidé : table complète de $\mathcal B(5\,;\,0,3)$.** Ici $n = 5$, $p = 0,3$ et $1-p = 0,7$, avec $\binom50 = 1$, $\binom51 = 5$, $\binom52 = 10$, $\binom53 = 10$, $\binom54 = 5$, $\binom55 = 1$.
- $P(X = 0) = 0,7^5 = 0,16807$.
- $P(X = 1) = 5 \times 0,3 \times 0,7^4 = 5 \times 0,3 \times 0,2401 = 0,36015$.
- $P(X = 2) = 10 \times 0,3^2 \times 0,7^3 = 10 \times 0,09 \times 0,343 = 0,3087$.
- $P(X = 3) = 10 \times 0,3^3 \times 0,7^2 = 10 \times 0,027 \times 0,49 = 0,1323$.
- $P(X = 4) = 5 \times 0,3^4 \times 0,7 = 5 \times 0,0081 \times 0,7 = 0,02835$.
- $P(X = 5) = 0,3^5 = 0,00243$.

Somme : $0,16807 + 0,36015 + 0,3087 + 0,1323 + 0,02835 + 0,00243 = 1$. On en déduit
$$P(X \le 2) = 0,16807 + 0,36015 + 0,3087 = 0,83692, \qquad P(X \ge 1) = 1 - P(X = 0) = 0,83193,$$
$$P(2 \le X \le 3) = 0,3087 + 0,1323 = 0,441, \qquad P(X \ge 3) = 1 - P(X \le 2) = 0,16308.$$

**Événements usuels.** Pour $0 \le a \le b \le n$ :
$$P(X \le a) = \sum_{k=0}^{a}\binom nk p^k(1-p)^{n-k}, \qquad P(X \ge a) = 1 - P(X \le a-1),$$
$$P(a \le X \le b) = P(X \le b) - P(X \le a-1), \qquad P(X \ge 1) = 1 - (1-p)^n.$$
En particulier, « au moins un succès » se calcule toujours par le complémentaire « aucun succès ».

**Exemple (lancers francs).** Un basketteur réussit un lancer franc avec la probabilité $0,8$ ; on suppose les lancers identiques et indépendants. Sur 10 lancers, le nombre $X$ de réussites suit $\mathcal B(10\,;\,0,8)$. Alors
$$P(X = 8) = \binom{10}{8} 0,8^8 \times 0,2^2 = 45 \times 0,16777216 \times 0,04 = 0,301989888 \approx 0,3020,$$
$$P(X \ge 9) = P(X = 9) + P(X = 10) = 10 \times 0,8^9 \times 0,2 + 0,8^{10} = 0,268435456 + 0,1073741824 = 0,3758096384 \approx 0,3758.$$

**Erreur à ne pas commettre.** Un QCM comporte 4 questions, avec 5 réponses possibles par question ; un élève répond au hasard à chaque question, indépendamment. Le nombre $X$ de bonnes réponses suit $\mathcal B(4\,;\,0,2)$ et
$$P(X = 2) = \binom42 \times 0,2^2 \times 0,8^2 = 6 \times 0,04 \times 0,64 = 0,1536.$$
Oublier le coefficient $\binom42 = 6$ (les six façons de placer les deux bonnes réponses parmi les quatre questions) donnerait $0,0256$, six fois trop petit.

**Remarques de rédaction.**
- Écrire les hypothèses **avant** la loi : « les lancers sont indépendants et ont la même probabilité de succès, donc $X$ suit $\mathcal B(10\,;\,0,8)$ ».
- Ne jamais oublier le coefficient binomial ni le facteur $(1-p)^{n-k}$.
- À la main, on privilégie le complémentaire pour $P(X \ge a)$ ; les sommes complètes se font à la calculatrice ou au logiciel. On donne une valeur exacte (fraction ou expression) ou une valeur arrondie en précisant l'arrondi.
- La formule $P(X = k) = \binom nk p^k(1-p)^{n-k}$ n'est valable que dans un schéma de Bernoulli : épreuves indépendantes, deux issues, même paramètre $p$. Pour un tirage sans remise, on utilise un autre modèle (hypergéométrique), pas la loi binomiale.`,
      },
      {
        title: "6. Espérance et variance de la loi binomiale",
        body: r`**Théorème.** Si $X \sim \mathcal B(n\,;\,p)$, alors
$$E(X) = np, \qquad V(X) = np(1-p), \qquad \sigma(X) = \sqrt{np(1-p)}.$$

**Démonstration 1 (variables indicatrices).** Pour $i \in \{1\,;\,\dots\,;\,n\}$, soit $X_i$ la variable égale à $1$ si la $i$-ième épreuve donne un succès et à $0$ sinon. Alors $X_i$ suit la loi de Bernoulli de paramètre $p$, donc $E(X_i) = p$ et $V(X_i) = p(1-p)$. De plus,
$$X = X_1 + X_2 + \cdots + X_n,$$
puisque le nombre de succès est la somme des indicateurs de succès. Par linéarité de l'espérance,
$$E(X) = \sum_{i=1}^{n} E(X_i) = np.$$
Les variables $X_1, \dots, X_n$ sont indépendantes (c'est précisément l'hypothèse d'indépendance des épreuves). La variance d'une somme de variables indépendantes est la somme des variances, d'où
$$V(X) = \sum_{i=1}^{n} V(X_i) = n\,p(1-p).$$

**Démonstration 2 (calcul direct, sans additivité de la variance).** On utilise l'identité $k\binom nk = n\binom{n-1}{k-1}$ pour $k \ge 1$. D'une part,
$$E(X) = \sum_{k=0}^{n} k\binom nk p^k(1-p)^{n-k} = n\sum_{k=1}^{n}\binom{n-1}{k-1} p^k(1-p)^{n-k} = np\sum_{j=0}^{n-1}\binom{n-1}{j} p^j(1-p)^{n-1-j} = np.$$
D'autre part, pour $k \ge 2$, $k(k-1)\binom nk = n(n-1)\binom{n-2}{k-2}$ ; en effet,
$$k(k-1)\binom nk = k(k-1)\frac{n!}{k!(n-k)!} = \frac{n!}{(k-2)!(n-k)!} = n(n-1)\frac{(n-2)!}{(k-2)!(n-k)!} = n(n-1)\binom{n-2}{k-2}.$$
Pour $n \ge 2$, on en déduit
$$E\big(X(X-1)\big) = \sum_{k=2}^{n} n(n-1)\binom{n-2}{k-2} p^k(1-p)^{n-k} = n(n-1)p^2\sum_{j=0}^{n-2}\binom{n-2}{j} p^j(1-p)^{n-2-j} = n(n-1)p^2.$$
Comme $X^2 = X(X-1) + X$, on a $E(X^2) = n(n-1)p^2 + np$. La formule de Koenig donne alors
$$V(X) = E(X^2) - \big(E(X)\big)^2 = n(n-1)p^2 + np - n^2p^2 = np - np^2 = np(1-p).$$
Le cas $n = 1$ est la loi de Bernoulli, déjà traité. La démonstration 2 a l'avantage de ne pas utiliser l'additivité de la variance.

**Interprétation.** L'espérance $np$ est le **nombre moyen de succès** : si l'on répète un grand nombre de fois un schéma de Bernoulli de paramètres $n$ et $p$, la moyenne des nombres de succès observés se rapproche de $np$. L'écart type $\sigma(X) = \sqrt{np(1-p)}$ donne l'ordre de grandeur de l'écart entre $X$ et $np$. Pour $n$ fixé,
$$p(1-p) = \frac14 - \left(p - \frac12\right)^2 \le \frac14,$$
avec égalité si et seulement si $p = \frac12$ : la dispersion est maximale quand le succès et l'échec sont équiprobables.

**Exemples résolus.**
- *$X \sim \mathcal B(50\,;\,0,2)$.* $E(X) = 50 \times 0,2 = 10$ ; $V(X) = 50 \times 0,2 \times 0,8 = 8$ ; $\sigma(X) = \sqrt 8 = 2\sqrt 2 \approx 2,828$. En moyenne 10 succès sur 50 épreuves, avec des écarts typiques de l'ordre de 2,8.
- *$X \sim \mathcal B(400\,;\,0,5)$.* $E(X) = 400 \times 0,5 = 200$ ; $V(X) = 400 \times 0,5 \times 0,5 = 100$ ; $\sigma(X) = 10$.
- *Transformation affine.* Soit $X \sim \mathcal B(20\,;\,0,4)$ et $Y = 3X - 2$. Alors $E(X) = 20 \times 0,4 = 8$ et $V(X) = 20 \times 0,4 \times 0,6 = 4,8$. Donc
$$E(Y) = 3 \times 8 - 2 = 22, \qquad V(Y) = 3^2 \times 4,8 = 43,2, \qquad \sigma(Y) = \sqrt{43,2} \approx 6,573.$$
Piège : $V(3X-2) \ne 3V(X)$ et la constante $-2$ ne modifie pas la variance.
- *Fréquence.* Si $X_n \sim \mathcal B(n\,;\,p)$ et $F_n = \frac{X_n}{n}$, alors
$$E(F_n) = \frac{np}{n} = p, \qquad V(F_n) = \frac{1}{n^2}\,np(1-p) = \frac{p(1-p)}{n}, \qquad \sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}.$$
La fréquence $F_n$ est une estimation sans biais de $p$ : en moyenne, elle vaut $p$, et sa dispersion diminue comme $\frac{1}{\sqrt n}$. C'est le point de départ de la section 7.

**Contre-exemple à l'additivité de la variance.** La formule $V(X+Y) = V(X) + V(Y)$ exige l'indépendance. Si $X \sim \mathcal B(1\,;\,p)$ et $Y = 1 - X$, alors $X + Y = 1$ est constante, donc $V(X+Y) = 0$, tandis que $V(X) + V(Y) = 2p(1-p) > 0$ pour $0 < p < 1$. Ici $X$ et $Y$ ne sont pas indépendantes.`,
      },
      {
        title: "7. Loi des grands nombres, intervalle de fluctuation asymptotique et prise de décision",
        body: r`**Cadre.** On considère un schéma de Bernoulli de paramètres $n$ et $p$, on note $X_n$ le nombre de succès et $F_n = \frac{X_n}{n}$ la fréquence des succès. Alors $X_n \sim \mathcal B(n\,;\,p)$ et, d'après la section 6,
$$E(F_n) = p, \qquad V(F_n) = \frac{p(1-p)}{n}, \qquad \sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}.$$

**Loi des grands nombres (version faible, admise en Terminale).** Pour tout réel $\varepsilon > 0$,
$$\lim_{n \to +\infty} P\big(|F_n - p| \ge \varepsilon\big) = 0.$$
Autrement dit, quand on répète un grand nombre de fois une expérience aléatoire indépendante, la fréquence observée d'un événement se stabilise autour de sa probabilité $p$. La démonstration par l'inégalité de Bienaymé–Tchebychev figure dans l'approfondissement. La loi des grands nombres ne dit pas que $F_n$ est toujours proche de $p$ : elle dit que la probabilité de s'en écarter de plus de $\varepsilon$ tend vers $0$. En simulation, sur $10\,000$ lancers d'une pièce équilibrée, l'écart type de $F_n$ vaut $\frac{0,5}{\sqrt{10\,000}} = 0,005$ : la fréquence observée est très probablement proche de $0,5$.

**Approximation normale (théorème de Moivre–Laplace, admis).** Pour $X_n \sim \mathcal B(n\,;\,p)$, posons
$$Z_n = \frac{X_n - np}{\sqrt{np(1-p)}} = \frac{F_n - p}{\sqrt{\frac{p(1-p)}{n}}}.$$
Alors, pour tous réels $a < b$,
$$\lim_{n \to +\infty} P(a \le Z_n \le b) = P(a \le Z \le b),$$
où $Z$ suit la loi normale centrée réduite $\mathcal N(0\,;\,1)$. En d'autres termes, pour $n$ assez grand, la loi binomiale a une allure de « cloche » symétrique autour de $np$, d'écart type $\sqrt{np(1-p)}$. Les quantiles utiles de la loi normale centrée réduite sont :
$$P(|Z| \le 1,96) \approx 0,95, \qquad P(|Z| \le 1,645) \approx 0,90, \qquad P(|Z| \le 2,576) \approx 0,99.$$
La valeur $1,96$ est le réel $u$ tel que $P(-u \le Z \le u) = 0,95$ à $10^{-2}$ près. On la remplace parfois par $2$ pour un calcul mental, mais on garde $1,96$ dans ce cours.

**Définition (intervalle de fluctuation asymptotique au seuil $1-\alpha$).** Soit $\alpha \in\,]0\,;\,1[$ et $u_\alpha$ le réel tel que $P(-u_\alpha \le Z \le u_\alpha) = 1-\alpha$. L'intervalle de fluctuation asymptotique de $F_n$ au seuil $1-\alpha$ est
$$I_n = \left[p - u_\alpha\sqrt{\frac{p(1-p)}{n}}\,;\,p + u_\alpha\sqrt{\frac{p(1-p)}{n}}\right].$$
Au seuil de $95\,\%$ ($\alpha = 0,05$, $u_\alpha = 1,96$) :
$$I_n = \left[p - 1,96\sqrt{\frac{p(1-p)}{n}}\,;\,p + 1,96\sqrt{\frac{p(1-p)}{n}}\right].$$

**Justification.** $F_n \in I_n$ équivaut à $|F_n - p| \le u_\alpha\sqrt{\frac{p(1-p)}{n}}$, c'est-à-dire à
$$\frac{F_n - p}{\sqrt{\frac{p(1-p)}{n}}} \le u_\alpha \quad \text{et} \quad \frac{F_n - p}{\sqrt{\frac{p(1-p)}{n}}} \ge -u_\alpha,$$
soit $|Z_n| \le u_\alpha$. Par le théorème de Moivre–Laplace,
$$\lim_{n\to+\infty} P(F_n \in I_n) = \lim_{n\to+\infty} P(|Z_n| \le u_\alpha) = P(|Z| \le u_\alpha) = 1-\alpha.$$

**Remarque capitale.** Le rayon de l'intervalle dépend de $p$. On parle d'intervalle de fluctuation **asymptotique** : c'est une approximation valable pour $n$ grand, et elle n'a de sens que si $p$ est **connue**.

**Conditions d'application usuelles.** On utilise $I_n$ lorsque
$$n \ge 30, \qquad np \ge 5, \qquad n(1-p) \ge 5.$$
Ces conditions classiques assurent que l'approximation normale est raisonnable. Si elles ne sont pas vérifiées, on revient à la loi binomiale exacte (calculatrice ou tableau). La condition $np \ge 5$ exprime qu'on attend au moins 5 succès en moyenne : la loi n'est pas écrasée contre $0$.

**Prise de décision au seuil de 5 %.** On souhaite tester l'hypothèse $H_0$ : « la proportion vraie est $p$ ». On dispose d'un échantillon de taille $n$ modélisable par un schéma de Bernoulli et l'on observe une fréquence $f$.
1. Calculer $f = \frac{\text{nombre de succès observés}}{n}$.
2. Vérifier les conditions $n \ge 30$, $np \ge 5$, $n(1-p) \ge 5$.
3. Calculer l'intervalle de fluctuation asymptotique $I_n$ au seuil de 95 % sous l'hypothèse $H_0$.
4. Décider :
- si $f \in I_n$, on **ne rejette pas** $H_0$ : la valeur $p$ est compatible avec l'échantillon observé (cela ne prouve pas qu'elle est vraie) ;
- si $f \notin I_n$, on **rejette** $H_0$ au seuil de 5 % : l'écart entre $f$ et $p$ est trop grand pour être raisonnablement attribué au seul hasard de l'échantillonnage.

**Justification du risque.** Sous $H_0$ (la proportion vaut vraiment $p$), la probabilité de rejeter $H_0$ à tort est $P(F_n \notin I_n)$, qui tend vers $\alpha = 0,05$ quand $n$ tend vers l'infini. Pour $n$ assez grand, rejeter $H_0$ à tort arrive donc dans environ 5 % des échantillons. À l'inverse, ne pas rejeter $H_0$ alors qu'elle est fausse est possible : c'est le risque de deuxième espèce, que l'on ne quantifie pas ici. Un test statistique ne « prouve » jamais $H_0$ : il mesure la compatibilité des données avec $H_0$.

**Exemple conduit.** Dans une population, la proportion d'un caractère vaut $p = 0,4$. On prélève un échantillon de taille $n = 200$ dans des conditions assimilables à des tirages indépendants. Vérifions : $n = 200 \ge 30$, $np = 80 \ge 5$, $n(1-p) = 120 \ge 5$. Le rayon vaut
$$1,96\sqrt{\frac{0,4 \times 0,6}{200}} = 1,96\sqrt{0,0012} = 1,96 \times 0,034641 \approx 0,0679.$$
D'où $I_{200} \approx [0,3321\,;\,0,4679]$, soit $[0,332\,;\,0,468]$ à $10^{-3}$ près.
- Si l'on observe $86$ succès, $f = \frac{86}{200} = 0,43 \in I_{200}$ : on ne rejette pas $H_0$ au seuil de 5 %.
- Si l'on observe $100$ succès, $f = \frac{100}{200} = 0,50 \notin I_{200}$ : on rejette $H_0$ au seuil de 5 %.

**Exemple (pièce équilibrée).** Pour $p = 0,5$ et $n = 400$, le rayon vaut $1,96\sqrt{\frac{0,25}{400}} = 1,96 \times 0,025 = 0,049$, donc $I_{400} = [0,451\,;\,0,549]$. Obtenir 240 « pile » donne $f = \frac{240}{400} = 0,6 \notin I_{400}$ : on rejette l'hypothèse d'une pièce équilibrée au seuil de 5 %.

**Effet de la taille de l'échantillon.** Le rayon de $I_n$ est proportionnel à $\frac{1}{\sqrt n}$. Pour le diviser par $2$, il faut multiplier $n$ par $4$. Pour obtenir un rayon inférieur ou égal à $0,02$ avec $p = 0,5$, il faut $1,96 \times \frac{0,5}{\sqrt n} \le 0,02$, soit $\sqrt n \ge 49$, donc $n \ge 2401$.`,
      },
      {
        title: "8. Estimation d'une proportion inconnue et intervalle de confiance",
        body: r`**Le problème de l'estimation.** Dans la section 7, la proportion $p$ était supposée connue et l'on prédisait la fréquence $F_n$. Dans la pratique, c'est souvent l'inverse : on ne connaît pas $p$ (proportion de votants pour un candidat, de pièces défectueuses, de personnes satisfaites) et l'on observe une fréquence $f$ sur un échantillon de taille $n$ pour **estimer** $p$. On ne peut alors pas calculer l'intervalle de fluctuation, qui dépend de $p$.

**Estimateur et propriétés.** La fréquence $F_n = \frac{X_n}{n}$, où $X_n$ est le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$, est l'estimateur naturel de $p$. On a $E(F_n) = p$ (estimateur sans biais) et
$$V(F_n) = \frac{p(1-p)}{n} \le \frac{1}{4n},$$
car $p(1-p) \le \frac14$. L'écart type de $F_n$ est donc au plus $\frac{1}{2\sqrt n}$ : plus $n$ est grand, plus $F_n$ est concentrée autour de $p$.

**Définition (intervalle de confiance au niveau 95 %).** Soit un échantillon de taille $n$ dans les conditions d'un schéma de Bernoulli (tirages indépendants et de même probabilité $p$) et soit $f$ la fréquence observée. On appelle **intervalle de confiance au niveau (approximatif) 95 %** l'intervalle
$$IC = \left[f - \frac{1}{\sqrt n}\,;\,f + \frac{1}{\sqrt n}\right].$$
On l'écrit aussi en fonction de la fréquence aléatoire : $\left[F_n - \frac{1}{\sqrt n}\,;\,F_n + \frac{1}{\sqrt n}\right]$.

**Justification (niveau de confiance).** Avant l'échantillonnage, la fréquence $F_n$ est aléatoire. Pour $n$ assez grand, montrons que
$$P\left(p \in \left[F_n - \frac{1}{\sqrt n}\,;\,F_n + \frac{1}{\sqrt n}\right]\right) \ge 0,95.$$
Or $p \in \left[F_n - \frac{1}{\sqrt n}\,;\,F_n + \frac{1}{\sqrt n}\right]$ équivaut à $|F_n - p| \le \frac{1}{\sqrt n}$. Pour tout $p \in [0\,;\,1]$, on a $\sqrt{p(1-p)} \le \frac12$, donc
$$1,96\sqrt{\frac{p(1-p)}{n}} \le \frac{1,96}{2\sqrt n} = \frac{0,98}{\sqrt n} \le \frac{1}{\sqrt n}.$$
Par conséquent, l'événement $\left\{|F_n - p| \le 1,96\sqrt{\frac{p(1-p)}{n}}\right\}$ est **inclus** dans l'événement $\left\{|F_n - p| \le \frac{1}{\sqrt n}\right\}$. En passant aux probabilités et en utilisant le théorème de Moivre–Laplace de la section 7,
$$P\left(|F_n - p| \le \frac{1}{\sqrt n}\right) \ge P\left(|F_n - p| \le 1,96\sqrt{\frac{p(1-p)}{n}}\right) \xrightarrow[n\to+\infty]{} 0,95.$$
L'intervalle de confiance simplifié est donc **légèrement conservateur** : son niveau réel est au moins égal à 95 % pour $n$ assez grand, et tend vers 95 %.

**Interprétation (à savoir rédiger).** $p$ est un nombre fixe, inconnu : il n'est pas aléatoire. L'aléa porte sur l'échantillon, donc sur $F_n$, donc sur l'intervalle $IC$. Dire « intervalle de confiance au niveau 95 % », c'est dire : si l'on répétait un très grand nombre de fois le prélèvement d'un échantillon de taille $n$ dans les mêmes conditions, environ 95 % des intervalles obtenus contiendraient $p$. Pour l'intervalle **particulier** obtenu à partir de l'échantillon observé, on dit « on peut estimer $p$ avec un niveau de confiance de 95 % par l'intervalle… », et jamais « $p$ a une probabilité $0,95$ d'être dans cet intervalle ».

**Exemples résolus.**
- *$n = 400$, $f = 0,6$.* $\frac{1}{\sqrt{400}} = \frac{1}{20} = 0,05$, donc $IC = [0,55\,;\,0,65]$.
- *$n = 1000$, $f = 0,52$.* $\sqrt{1000} \approx 31,623$, donc $\frac{1}{\sqrt{1000}} \approx 0,03162$. $IC \approx [0,4884\,;\,0,5516]$, soit $[0,488\,;\,0,552]$ à $10^{-3}$ près. L'intervalle contient $0,5$ : à ce niveau de confiance, on ne peut pas trancher entre « $p < 0,5$ » et « $p > 0,5$ ».
- *$n = 800$, $f = 0,46$.* $\sqrt{800} \approx 28,284$, donc $\frac{1}{\sqrt{800}} \approx 0,03536$ et $IC \approx [0,4246\,;\,0,4954]$. L'intervalle est entièrement inférieur à $0,5$ : au niveau de confiance 95 %, on peut conclure que $p < 0,5$ (l'hypothèse $p = 0,5$ serait aussi rejetée au seuil de 5 %).

**Précision et taille de l'échantillon.** La demi-largeur de l'intervalle de confiance est $\frac{1}{\sqrt n}$ : elle ne dépend pas de $f$ observée. Pour obtenir une demi-largeur inférieure ou égale à $d$ (marge d'erreur), il faut
$$\frac{1}{\sqrt n} \le d \iff \sqrt n \ge \frac1d \iff n \ge \frac{1}{d^2}.$$
- Pour $d = 0,05$ (marge de 5 points de pourcentage) : $n \ge \frac{1}{0,0025} = 400$.
- Pour $d = 0,02$ : $n \ge \frac{1}{0,0004} = 2500$.
- Pour $d = 0,01$ : $n \ge \frac{1}{0,0001} = 10\,000$.

Diviser la marge d'erreur par $2$ oblige donc à multiplier la taille de l'échantillon par $4$ : ce sont les rendements décroissants de l'échantillonnage.

**Limites et conditions de validité.** L'intervalle de confiance simplifié n'a de sens que si :
- l'échantillon est **aléatoire** et représentatif de la population (sélection non biaisée) ;
- les tirages peuvent être modélisés par un schéma de Bernoulli (indépendants, même probabilité $p$), ou proviennent d'une population très grande devant $n$ (tirage sans remise « assimilable » à un tirage avec remise) ;
- la taille $n$ est **suffisamment grande** pour que l'approximation normale s'applique (conditions usuelles : $n \ge 30$, $nf \ge 5$, $n(1-f) \ge 5$).

Un sondage réalisé auprès de volontaires, ou sur un échantillon non aléatoire, peut donner un intervalle court et pourtant très éloigné de la vérité : la taille de l'échantillon ne corrige pas un biais de sélection. Par ailleurs, augmenter le niveau de confiance (par exemple à 99 %) élargit l'intervalle à taille d'échantillon fixée ; le niveau de 95 % avec le rayon $\frac{1}{\sqrt n}$ est un compromis classique.

**Fluctuation ou confiance ? Ne pas confondre.**
- Intervalle de **fluctuation** : $p$ est **connue** ; on prévoit la fréquence $F_n$ d'un échantillon à venir ; le rayon vaut $u_\alpha\sqrt{\frac{p(1-p)}{n}}$.
- Intervalle de **confiance** : $p$ est **inconnue** ; on estime $p$ à partir de la fréquence $f$ observée ; le rayon vaut $\frac{1}{\sqrt n}$ au niveau 95 %.

Le premier est centré en $p$, le second en $f$. Tous deux se rétrécissent comme $\frac{1}{\sqrt n}$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre les quatre modèles de dénombrement.** Poser à chaque fois les deux questions : l'ordre compte-t-il ? la répétition est-elle autorisée ? Un code de 4 chiffres donne $10^4$ si les répétitions sont permises et $10 \times 9 \times 8 \times 7$ sinon ; une main de 5 cartes donne $\binom{32}{5}$, jamais $A_{32}^5$.
- **Oublier le $k!$ ou diviser par le mauvais coefficient.** $\binom nk = \frac{A_n^k}{k!}$, pas $\frac{A_n^k}{n-k}$ ; le résultat est toujours un entier.
- **Croire que « tirage sans remise » est un schéma de Bernoulli.** Sans remise, la probabilité de succès change après chaque tirage et les tirages ne sont pas indépendants : la loi binomiale est fausse (sauf approximation à justifier).
- **Écrire « $X$ suit $\mathcal B(n\,;\,p)$ » sans vérifier les hypothèses.** Il faut : $n$ épreuves identiques, deux issues, même probabilité $p$, indépendance des épreuves. Un contre-exemple est souvent demandé à l'oral.
- **Oublier le coefficient binomial ou le facteur $(1-p)^{n-k}$.** En général $P(X = k) \ne p^k(1-p)^{n-k}$ ; pour le QCM à 4 questions, on trouve $0,1536$ et non $0,0256$.
- **Mal traiter « au moins » ou « au plus ».** $P(X \ge a) = 1 - P(X \le a-1)$ et non $1 - P(X \le a)$ ; $P(X \ge 1) = 1 - (1-p)^n$ ; « au moins un » passe par le complémentaire « aucun ».
- **Confondre $E(X)$ et $V(X)$, ou $p$ et $1-p$.** Pour $\mathcal B(n\,;\,p)$ : $E(X) = np$ et $V(X) = np(1-p)$ ; on n'écrit ni $V(X) = np$ ni $V(X) = np^2$.
- **Oublier que $V(aX+b) = a^2V(X)$.** La variance est multipliée par $a^2$ (l'écart type par $|a|$) ; ajouter $b$ ne change ni l'espérance ni la variance. De plus $V(X+Y) = V(X) + V(Y)$ seulement si $X$ et $Y$ sont indépendantes.
- **Appliquer la formule du cardinal sans équiprobabilité.** $P(A) = \frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ exige que les issues soient équiprobables ; un dé truqué ou des boules de tailles différentes le démentent.
- **Confondre intervalle de fluctuation et intervalle de confiance.** Le premier suppose $p$ connue et est centré en $p$ ; le second sert à estimer une proportion $p$ inconnue et est centré en la fréquence observée $f$.
- **Utiliser l'intervalle de fluctuation asymptotique sans vérifier ses conditions.** Il faut $p$ connue et $n \ge 30$, $np \ge 5$, $n(1-p) \ge 5$ ; sinon le calcul binomial exact s'impose.
- **Interpréter l'intervalle de confiance comme une probabilité portant sur $p$.** $p$ est fixe ; on parle de « niveau de confiance de 95 % » et on l'interprète par la répétition des échantillons. De même, rejeter $H_0$ au seuil de 5 % ne « prouve » pas que $H_0$ est fausse : on dit seulement que les données sont incompatibles avec $H_0$ à ce seuil.
- **Arrondir trop tôt.** Garder les valeurs exactes (ou $0,98 = 1,96 \times 0,5$) jusqu'au bout, puis arrondir à la fin avec une précision suffisante : un rayon de fluctuation est souvent sensible à $10^{-3}$.
- **Oublier la constante $0,98$ qui relie fluctuation et confiance.** Le rayon $1,96\sqrt{\frac{p(1-p)}{n}}$ est majoré par $\frac{1}{\sqrt n}$, car $1,96 \times 0,5 = 0,98 \le 1$ : c'est cette majoration, valable pour tout $p$, qui permet de construire l'intervalle de confiance sans connaître $p$.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent le programme strict de Terminale, mais ils sont classiques dans les devoirs des grands lycées, aux oraux et dans les concours. Chaque résultat est énoncé puis démontré avec les seuls outils du chapitre. Ils sont signalés comme **hors programme strict** : le jour du bac, on peut les utiliser à condition de les redémontrer ou de citer le résultat du cours dont ils découlent.

**A. Dénombrement : principes, injections et double comptage.**
Le principe multiplicatif se démontre par récurrence sur le nombre d'étapes : si $A_1, \dots, A_k$ sont des ensembles finis, alors
$$\operatorname{Card}(A_1 \times \cdots \times A_k) = \operatorname{Card}(A_1)\times\cdots\times \operatorname{Card}(A_k).$$
Pour $k = 1$ c'est évident ; pour le pas, on écrit $A_1\times\cdots\times A_{k+1} = (A_1\times\cdots\times A_k)\times A_{k+1}$ et on applique le cas de deux ensembles.

Soit $E$ un ensemble à $n$ éléments et $k \ge 0$.
- **Applications** de $\{1,\dots,k\}$ dans $E$ : une application est entièrement déterminée par la liste $(f(1),\dots,f(k)) \in E^k$ ; il y en a donc $n^k$.
- **Injections** de $\{1,\dots,k\}$ dans $E$ : $f(1)$ a $n$ choix, $f(2)$ a $n-1$ choix (distinct de $f(1)$), et ainsi de suite, $f(k)$ a $n-k+1$ choix ; d'où $A_n^k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$ si $k \le n$, et $0$ sinon.
- **Bijections** de $E$ sur lui-même (permutations) : $n!$.
- **Parties de cardinal $k$** : $\binom nk = \frac{A_n^k}{k!}$.

**Principe du double comptage.** Si l'on dénombre un même ensemble fini de deux façons différentes, on obtient la même valeur. *Exemple.* Soit $E$ un ensemble à $n$ éléments ; comptons les couples $(A,B)$ de parties de $E$ telles que $A \subset B$. Pour chaque élément de $E$, il y a trois possibilités exclusives : être dans $A$ (donc dans $B$), être dans $B \setminus A$, ou ne pas être dans $B$. D'où $3^n$ couples. Autre comptage : on choisit d'abord $B$ de cardinal $j$ ($\binom nj$ choix), puis $A \subset B$ ($2^j$ choix), donc le nombre de couples vaut
$$\sum_{j=0}^{n}\binom nj 2^j = (1+2)^n = 3^n,$$
ce qui redonne la formule du binôme. Le double comptage fournit souvent la seule preuve accessible de certaines identités.

**Exemple (applications surjectives).** Combien d'applications de $E = \{1,\dots,5\}$ dans $F = \{a,b,c\}$ sont surjectives (tout élément de $F$ a au moins un antécédent) ? Il y a $3^5 = 243$ applications. Notons $A_a$ (resp. $A_b$, $A_c$) l'ensemble des applications qui ne prennent jamais la valeur $a$ (resp. $b$, $c$). Une application qui évite $a$ arrive dans $\{b,c\}$ : $2^5$ applications. Une application qui évite $a$ et $b$ arrive dans $\{c\}$ : $1$ application. Une application qui évite les trois valeurs n'existe pas. Par le principe d'inclusion-exclusion (ci-dessous),
$$|A_a \cup A_b \cup A_c| = 3 \times 2^5 - 3 \times 1^5 + 0 = 96 - 3 = 93,$$
donc le nombre d'applications surjectives vaut $243 - 93 = 150$.

**Principe d'inclusion-exclusion.** Pour des parties $A_1, \dots, A_m$ d'un ensemble fini $\Omega$,
$$\left|\bigcup_{i=1}^{m} A_i\right| = \sum_{j=1}^{m} (-1)^{j-1}\sum_{1 \le i_1 < \cdots < i_j \le m} |A_{i_1} \cap \cdots \cap A_{i_j}|.$$
*Démonstration.* Soit $x \in \Omega$ appartenant à exactement $r$ des ensembles $A_i$ ($r \ge 0$). Sa contribution au membre de droite vaut
$$\sum_{j=1}^{r}(-1)^{j-1}\binom rj = 1 - \sum_{j=0}^{r}(-1)^j \binom rj.$$
Si $r = 0$, cette quantité est nulle ; si $r \ge 1$, on a $\sum_{j=0}^{r}(-1)^j\binom rj = (1-1)^r = 0$, donc la contribution vaut $1$. Ainsi le membre de droite compte exactement les éléments de la réunion, chacun une fois. (On a utilisé la formule du binôme avec $a = 1$, $b = -1$.)

**Application classique : le problème des chapeaux (dérangements).** On range $n$ chapeaux sur $n$ porte-manteaux numérotés, au hasard : combien de rangements n'ont aucun chapeau à sa place ? Soit $A_i$ l'ensemble des permutations qui laissent le chapeau $i$ à la place $i$. Pour une partie $I$ de $\{1,\dots,n\}$ de cardinal $j$, les permutations qui fixent tous les éléments de $I$ sont au nombre de $(n-j)!$ (on permute librement les $n-j$ autres). L'inclusion-exclusion donne
$$D_n = n! - \sum_{j=1}^{n}(-1)^{j-1}\binom nj (n-j)! = \sum_{j=0}^{n}(-1)^j \binom nj (n-j)! = n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}.$$
Pour $n = 4$ : $D_4 = 24 - 24 + 12 - 4 + 1 = 9$. La somme $\sum_{j=0}^{n}\frac{(-1)^j}{j!}$ est une somme finie, pas la série infinie : le calcul est entièrement exact.

**B. Coefficients binomiaux : triangle de Pascal, sommes et identités.**
Le triangle de Pascal (section 2) se lit ligne par ligne : la ligne $n$ comporte $n+1$ coefficients $\binom n0, \dots, \binom nn$, symétriques ($\binom nk = \binom{n}{n-k}$), de somme $2^n$.

**Identité de la crosse de hockey.** Pour $0 \le k \le n$,
$$\sum_{j=k}^{n}\binom jk = \binom{n+1}{k+1}.$$
*Démonstration par récurrence sur $n$.* Pour $n = k$, les deux membres valent $1$. Si l'identité est vraie au rang $n$, alors
$$\sum_{j=k}^{n+1}\binom jk = \binom{n+1}{k+1} + \binom{n+1}{k} = \binom{n+2}{k+1}$$
par la relation de Pascal. *Exemple.* $\binom33 + \binom43 + \binom53 + \binom63 + \binom73 + \binom83 = 1 + 4 + 10 + 20 + 35 + 56 = 126 = \binom94$.

**Formule de Vandermonde.** Pour tous entiers $r, s \ge 0$ et $0 \le n \le r+s$,
$$\sum_{k=0}^{n}\binom rk\binom{s}{n-k} = \binom{r+s}{n}.$$
(Dans la somme, les termes avec $k > r$ ou $n-k > s$ sont nuls.) *Démonstration combinatoire.* Soient $E$ et $F$ deux ensembles disjoints de cardinaux respectifs $r$ et $s$. Le membre de droite compte les parties de $E \cup F$ à $n$ éléments. Pour une telle partie, notons $k$ le nombre de ses éléments qui appartiennent à $E$ : $k$ varie de $0$ à $n$, on choisit ces $k$ éléments dans $E$ ($\binom rk$ façons) puis les $n-k$ autres dans $F$ ($\binom{s}{n-k}$ façons). Le principe additif donne la somme. En prenant $r = s = n$ :
$$\sum_{k=0}^{n}\binom nk^2 = \binom{2n}{n}.$$

**Autres identités utiles.** Pour $n \ge 1$,
$$\sum_{k=0}^{n} k\binom nk = n2^{n-1},$$
et pour $n \ge 2$,
$$\sum_{k=0}^{n} k^2\binom nk = n(n+1)2^{n-2}.$$
La première est démontrée en section 2. Pour la seconde, on écrit $k^2 = k(k-1) + k$, puis $k(k-1)\binom nk = n(n-1)\binom{n-2}{k-2}$ et l'on somme :
$$\sum_{k=0}^{n} k(k-1)\binom nk = n(n-1)\sum_{k=2}^{n}\binom{n-2}{k-2} = n(n-1)2^{n-2},$$
d'où le résultat en ajoutant $\sum k\binom nk = n2^{n-1}$. Signalons aussi l'identité plus fine
$$\sum_{k=0}^{n} k\binom nk^2 = n\binom{2n-1}{n-1},$$
qui s'obtient en écrivant $k\binom nk = n\binom{n-1}{k-1}$, puis en appliquant Vandermonde avec $r = n-1$, $s = n$ et $n-1$ à la place de $n$.

**Formule du binôme : seconde démonstration.** On développe le produit de $n$ facteurs
$$(a+b)^n = \underbrace{(a+b)(a+b)\cdots(a+b)}_{n \text{ facteurs}}.$$
En développant, on choisit dans chaque facteur soit $a$, soit $b$ : une contribution est indexée par une partie $I \subset \{1,\dots,n\}$ (les facteurs où l'on a choisi $a$). Si $|I| = k$, la contribution est $a^k b^{n-k}$, et il y a $\binom nk$ parties $I$ de cardinal $k$. Ainsi
$$(a+b)^n = \sum_{k=0}^{n}\binom nk a^k b^{n-k}.$$
C'est la même formule que celle démontrée par récurrence en section 2, obtenue ici par un comptage.

**C. Loi binomiale : récurrence et mode.**
**Démonstration par récurrence de la loi binomiale.** Soit $X_n$ le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Pour $n = 0$, $X_0 = 0$ et la formule est triviale. Pour $n \ge 0$ et $0 \le k \le n+1$, séparons selon l'issue de la $(n+1)$-ième épreuve :
$$P(X_{n+1} = k) = P(X_n = k)(1-p) + P(X_n = k-1)p,$$
les deux événements étant incompatibles (avec la convention $P(X_n = j) = 0$ si $j \notin \{0,\dots,n\}$). En supposant la formule vraie au rang $n$,
$$P(X_{n+1} = k) = \binom nk p^k(1-p)^{n+1-k} + \binom{n}{k-1} p^k (1-p)^{n+1-k} = \binom{n+1}{k} p^k(1-p)^{n+1-k}$$
par la relation de Pascal. La propriété est donc vraie au rang $n+1$.

**Mode de la loi binomiale.** Pour $p \in\,]0\,;\,1[$ et $0 \le k \le n-1$,
$$\frac{P(X = k+1)}{P(X = k)} = \frac{n-k}{k+1}\cdot\frac{p}{1-p}.$$
Ce rapport est supérieur à $1$ si et seulement si $(n-k)p > (k+1)(1-p)$, c'est-à-dire $np > k+1-p$, soit $k+1 < (n+1)p$. La suite des $P(X = k)$ est donc croissante jusqu'à $k = \lfloor (n+1)p \rfloor$ puis décroissante : elle est **unimodale**, et son maximum est atteint en $k_0 = \lfloor (n+1)p \rfloor$ (si $(n+1)p$ est entier, les deux valeurs $k = (n+1)p - 1$ et $k = (n+1)p$ donnent le même maximum).
*Exemples.* Pour $\mathcal B(5\,;\,0,3)$, $(n+1)p = 1,8$, le maximum est en $k = 1$ (valeur $0,36015$) ; pour $\mathcal B(10\,;\,0,5)$, $(n+1)p = 5,5$, le maximum est en $k = 5$ (valeur $\frac{252}{1024} \approx 0,2461$).

**D. Espérance, variance et inégalités de concentration (ouverture).**

**Inégalité de Markov.** Soit $Z$ une variable aléatoire finie à valeurs positives et $a > 0$. Alors
$$P(Z \ge a) \le \frac{E(Z)}{a}.$$
*Démonstration.* Pour chaque issue $\omega$, on a $Z(\omega) \ge a\,\mathbf 1_{\{Z \ge a\}}(\omega)$ : si $Z(\omega) \ge a$, les deux membres valent $Z(\omega)$ et $a$ avec $Z(\omega) \ge a$ ; sinon, le membre de droite vaut $0$. En prenant l'espérance et en utilisant la croissance et la linéarité de l'espérance, $E(Z) \ge a\,P(Z \ge a)$, d'où l'inégalité.

**Inégalité de Bienaymé–Tchebychev.** Pour toute variable aléatoire finie $X$ et tout réel $t > 0$,
$$P\big(|X - E(X)| \ge t\big) \le \frac{V(X)}{t^2}.$$
*Démonstration.* On applique l'inégalité de Markov à $Z = (X - E(X))^2 \ge 0$ et à $a = t^2 > 0$. Comme $E(Z) = V(X)$ et que $(X - E(X))^2 \ge t^2$ équivaut à $|X - E(X)| \ge t$, on obtient $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$.

**Démonstration de la loi des grands nombres.** Soit $F_n = \frac{X_n}{n}$ avec $X_n \sim \mathcal B(n\,;\,p)$. Pour tout $\varepsilon > 0$, l'inégalité de Bienaymé–Tchebychev appliquée à $X = F_n$ et $t = \varepsilon$ donne
$$P\big(|F_n - p| \ge \varepsilon\big) \le \frac{V(F_n)}{\varepsilon^2} = \frac{p(1-p)}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}.$$
Le membre de droite tend vers $0$ quand $n \to +\infty$ (à $\varepsilon$ fixé), donc $\lim_{n\to+\infty} P(|F_n - p| \ge \varepsilon) = 0$. C'est la loi faible des grands nombres, démontrée.

**Ordre de grandeur.** La majoration de Tchebychev est très grossière mais elle a le mérite d'être explicite et de ne demander aucune approximation. Pour garantir $P(|F_n - p| \ge \varepsilon) \le 0,05$, il suffit que $\frac{1}{4n\varepsilon^2} \le 0,05$, soit $n \ge \frac{5}{\varepsilon^2}$ : pour $\varepsilon = 0,01$, cela donne $n \ge 50\,000$. En réalité, avec $n = 10\,000$ et $p = 0,5$, la probabilité $P(|F_n - p| \ge 0,01)$ vaut environ $0,0455$ (approximation normale), bien en dessous de la borne $0,25$ donnée par Tchebychev : l'inégalité est correcte mais très pessimiste.

**Théorème (inégalité de Hoeffding, hors programme).** Soit $Y_1, \dots, Y_n$ des variables de Bernoulli indépendantes de même paramètre $p$, $X_n = Y_1 + \cdots + Y_n$ et $F_n = \frac{X_n}{n}$. Pour tout $\varepsilon > 0$,
$$P\big(|F_n - p| \ge \varepsilon\big) \le 2\,e^{-2n\varepsilon^2}.$$
*Démonstration complète.* On pose $S_n = X_n - np = \sum_{i=1}^{n}(Y_i - p)$. Pour tout réel $t$, l'indépendance des $Y_i$ donne
$$E\big(e^{tS_n}\big) = \prod_{i=1}^{n} E\big(e^{t(Y_i - p)}\big) = \left((1-p)e^{-pt} + p\,e^{(1-p)t}\right)^n.$$
Posons $\varphi_p(t) = \ln\left((1-p)e^{-pt} + p\,e^{(1-p)t}\right) = -pt + \ln(1-p+pe^t)$. Alors $\varphi_p(0) = 0$, et
$$\varphi_p'(t) = -p + \frac{pe^t}{1-p+pe^t}, \qquad \varphi_p'(0) = 0.$$
En posant $u(t) = \frac{pe^t}{1-p+pe^t} \in\,]0\,;\,1[$, on calcule
$$\varphi_p''(t) = u'(t) = u(t)\big(1 - u(t)\big) = \frac14 - \left(u(t) - \frac12\right)^2 \le \frac14.$$
Comme $\varphi_p(0) = \varphi_p'(0) = 0$, deux intégrations successives donnent, pour tout réel $t$,
$$\varphi_p(t) \le \frac{t^2}{8}.$$
(Pour $t \ge 0$ : $\varphi_p'(t) = \int_0^t \varphi_p''(s)\,ds \le \frac t4$, puis $\varphi_p(t) = \int_0^t \varphi_p'(s)\,ds \le \frac{t^2}{8}$ ; pour $t \le 0$, on intègre de $t$ à $0$ et le sens des inégalités se retourne deux fois, avec le même résultat.)

Ainsi $E(e^{tS_n}) = e^{n\varphi_p(t)} \le e^{nt^2/8}$. Pour $a > 0$ et $t > 0$, l'inégalité de Markov appliquée à $e^{tS_n} > 0$ donne
$$P(S_n \ge a) = P\big(e^{tS_n} \ge e^{ta}\big) \le e^{-ta}E\big(e^{tS_n}\big) \le e^{-ta + nt^2/8}.$$
Le choix $t = \frac{4a}{n}$ (qui annule la dérivée de l'exposant) fournit
$$-ta + \frac{nt^2}{8} = -\frac{4a^2}{n} + \frac{2a^2}{n} = -\frac{2a^2}{n}, \qquad \text{donc} \qquad P(S_n \ge a) \le e^{-2a^2/n}.$$
En remplaçant chaque $Y_i$ par $1 - Y_i$ (variables de Bernoulli de paramètre $1-p$), on obtient de même $P(S_n \le -a) \le e^{-2a^2/n}$. Enfin,
$$P(|S_n| \ge a) = P(S_n \ge a) + P(S_n \le -a) \le 2\,e^{-2a^2/n}.$$
En prenant $a = n\varepsilon$, c'est-à-dire $|F_n - p| \ge \varepsilon \iff |S_n| \ge n\varepsilon$, il vient
$$P\big(|F_n - p| \ge \varepsilon\big) \le 2\,e^{-2n\varepsilon^2}.$$
L'inégalité de Hoeffding décroît **exponentiellement** en $n$, alors que celle de Tchebychev ne décroît que comme $\frac{1}{n}$ : c'est un énorme gain pour les grandes déviations.

**Comparaison sur un exemple.** Pour $n = 100$, $p = 0,5$ et $\varepsilon = 0,1$ :
- Tchebychev : $P(|F_n - p| \ge 0,1) \le \frac{1}{4 \times 100 \times 0,01} = 0,25$ ;
- Hoeffding : $P(|F_n - p| \ge 0,1) \le 2e^{-2} \approx 0,2707$ ;
- valeur exacte (loi binomiale) : $P(|X_n - 50| \ge 10) = 2 \times P(X_n \ge 60) \approx 0,0569$.

Pour $\varepsilon = 0,2$ : Tchebychev donne $0,0625$, Hoeffding donne $2e^{-8} \approx 0,00067$, et la valeur exacte vaut environ $0,0000785$. Hoeffding devient bien plus fine que Tchebychev dès que $n\varepsilon^2$ est assez grand : pour $\varepsilon = 0,2$ et $n = 100$, on a $n\varepsilon^2 = 4$, et la borne de Hoeffding ($0,00067$) est environ cent fois plus petite que celle de Tchebychev ($0,0625$). Ces inégalités de concentration (Markov, Tchebychev, Hoeffding, Chernoff) forment le cœur de la théorie moderne de l'échantillonnage et des probabilités, bien au-delà du lycée.

**E. Intervalle de fluctuation asymptotique et intervalle de confiance : compléments.**
**Pourquoi $1,96$ ?** Pour la loi normale centrée réduite $Z$, les quantiles bilatéraux usuels sont les réels $u_\alpha$ tels que $P(-u_\alpha \le Z \le u_\alpha) = 1-\alpha$ :
- niveau $1-\alpha = 0,90$ : $u_\alpha \approx 1,645$ ;
- niveau $1-\alpha = 0,95$ : $u_\alpha \approx 1,960$ ;
- niveau $1-\alpha = 0,99$ : $u_\alpha \approx 2,576$.

Le théorème de Moivre–Laplace affirme que le niveau réel de l'intervalle $I_n$ au seuil $1-\alpha$ tend vers $1-\alpha$ : autrement dit, $P(F_n \in I_n) = 1-\alpha + o(1)$. Il ne dit pas que cette probabilité vaut exactement $1-\alpha$ pour $n$ fini ; l'intervalle est un outil asymptotique. L'approximation normale est d'autant meilleure que $np$ et $n(1-p)$ sont grands, ce qui explique les conditions usuelles $np \ge 5$ et $n(1-p) \ge 5$.

**Dualité entre fluctuation et confiance.** Pour un niveau $1-\alpha$ fixé, l'intervalle de confiance *asymptotique* fondé sur la fréquence observée est
$$IC_n(\alpha) = \left[f - u_\alpha\sqrt{\frac{f(1-f)}{n}}\,;\,f + u_\alpha\sqrt{\frac{f(1-f)}{n}}\right].$$
En effet, $F_n$ prend ses valeurs dans $[0\,;\,1]$ et $F_n(1-F_n)$ converge en probabilité vers $p(1-p)$ quand $n \to +\infty$ (voir ci-dessous), de sorte que $P(p \in IC_n(\alpha)) \to 1-\alpha$ : on dit que $IC_n(\alpha)$ est l'intervalle de confiance « de Wald ». Sa justification complète (théorème de Slutsky) dépasse le lycée ; on retient que le rayon peut être estimé par $u_\alpha\sqrt{\frac{f(1-f)}{n}}$ au lieu du rayon majoré $\frac{u_\alpha}{2\sqrt n} \le \frac{1}{\sqrt n}$ (pour $\alpha = 0,05$).

**Pourquoi $F_n(1-F_n)$ approche $p(1-p)$.** La fonction $x \mapsto x(1-x)$ est continue sur $[0\,;\,1]$. Par la loi des grands nombres, pour tout $\delta > 0$, $P(|F_n - p| > \delta) \to 0$. Sur l'événement $|F_n - p| \le \delta$, la continuité donne $|F_n(1-F_n) - p(1-p)| \le \eta$ pour $\delta$ assez petit, d'où $P(|F_n(1-F_n) - p(1-p)| > \eta) \le P(|F_n - p| > \delta) \to 0$. C'est la convergence en probabilité utilisée par le théorème de Slutsky.

**Le lien simple à retenir.** L'intervalle de confiance au niveau 95 % du programme, $[f - \frac{1}{\sqrt n}\,;\,f + \frac{1}{\sqrt n}]$, est exactement l'intervalle de fluctuation du programme retourné : dire que $p \in [F_n - \frac{1}{\sqrt n}\,;\,F_n + \frac{1}{\sqrt n}]$ équivaut à $F_n \in [p - \frac{1}{\sqrt n}\,;\,p + \frac{1}{\sqrt n}]$. La constante $1$ du rayon vient de la majoration $1,96 \times \frac12 = 0,98 \le 1$, valable pour tout $p$ : c'est ce qui rend l'intervalle de confiance utilisable sans connaître $p$.

**Précision et niveau de confiance.** Pour un niveau $1-\alpha$ quelconque, le rayon asymptotique (en utilisant $p(1-p) \le \frac14$) est au plus $\frac{u_\alpha}{2\sqrt n}$ : au niveau 95 %, il vaut $\frac{0,98}{\sqrt n} \le \frac{1}{\sqrt n}$ ; au niveau 99 %, $\frac{2,576}{2\sqrt n} = \frac{1,288}{\sqrt n}$. Diviser le rayon par $2$ coûte donc un facteur $4$ sur la taille de l'échantillon, exactement comme pour l'intervalle de fluctuation. Augmenter le niveau de confiance oblige aussi à augmenter $n$ si l'on veut garder la même précision.

**Limite de l'intervalle de Wald.** L'intervalle $f \pm u_\alpha\sqrt{\frac{f(1-f)}{n}}$ a une faiblesse : lorsque $f$ est proche de $0$ ou de $1$, $f(1-f)$ est très petit et l'intervalle peut être trop étroit (il peut même dépasser $[0\,;\,1]$). C'est pourquoi on préfère parfois l'intervalle simplifié $f \pm \frac{1}{\sqrt n}$, plus prudent, ou des méthodes dites « exactes » fondées sur la loi binomiale. Dans tous les cas, un intervalle de confiance ne corrige ni un biais de sélection, ni un échantillon non aléatoire.

**F. Échantillonnage, sondages et simulations.**

**Population et échantillon.** Une population est un ensemble fini ou infini d'individus sur lesquels on étudie un caractère à deux modalités (succès / échec). La proportion de succès dans la population est $p$. Un échantillon de taille $n$ est la liste des individus prélevés ; la statistique observée est le nombre de succès $X_n$ ou la fréquence $F_n = \frac{X_n}{n}$.

**Deux modèles d'échantillonnage.**
- *Tirage avec remise* (ou tirages indépendants et identiques) : $X_n \sim \mathcal B(n\,;\,p)$. C'est le modèle du schéma de Bernoulli, exact lorsque chaque individu est remis en place avant le tirage suivant, ou lorsque la population est infinie ou très grande.
- *Tirage sans remise* dans une population finie de $N$ individus dont $K$ succès (proportion $p = \frac KN$) : la loi de $X_n$ est la loi **hypergéométrique**,
$$P(X_n = k) = \frac{\binom Kk \binom{N-K}{n-k}}{\binom Nn}.$$
On vérifie que $E(X_n) = n\frac KN = np$ et que $V(X_n) = np(1-p)\frac{N-n}{N-1}$ : le facteur correctif $\frac{N-n}{N-1}$ (inférieur à $1$) traduit le fait que tirer sans remise donne légèrement moins de dispersion que tirer avec remise. Lorsque $N$ est grand devant $n$ (en pratique $N \ge 10n$), ce facteur est voisin de $1$ et la loi hypergéométrique est approchée par $\mathcal B(n\,;\,p)$.

*Exemple.* Avec $N = 10$, $K = 3$ et $n = 4$ :
$$P(X_4 = 2) = \frac{\binom32\binom72}{\binom{10}{4}} = \frac{3 \times 21}{210} = 0,3,$$
à comparer à $\binom42(0,3)^2(0,7)^2 = 0,2646$ pour la loi binomiale.

**Sondages : ce qui compte vraiment.** Un sondage n'est utile que si l'échantillon est **aléatoire** : tirage au sort de $n$ individus dans une liste exhaustive de la population (sondage aléatoire simple), éventuellement après division de la population en catégories et tirage dans chaque catégorie (sondage stratifié). Un échantillon de convenance (volontaires, personnes faciles à joindre, échantillon en ligne non contrôlé) est exposé à des **biais de sélection** que le calcul de l'intervalle de confiance ne peut pas mesurer. De même, les non-réponses constituent une source de biais. La formule $f \pm \frac{1}{\sqrt n}$ suppose un échantillon aléatoire et des tirages indépendants (ou une population très grande devant $n$) : ces hypothèses doivent être discutées avant tout calcul.

**Simulation d'un schéma de Bernoulli.** Un générateur pseudo-aléatoire fournit des nombres $u \in [0\,;\,1[$ répartis « comme au hasard ». Pour simuler une épreuve de Bernoulli de paramètre $p$, on tire un nombre $u$ et l'on déclare le succès obtenu si $u < p$. On simule ainsi un schéma de Bernoulli de paramètres $n$ et $p$, puis on compte les succès.

[code]
ALGORITHME simuler_binomiale(n, p)
  X <- 0
  Pour i allant de 1 à n faire
    U <- nombre pseudo-aléatoire dans [0 ; 1[
    Si U < p alors
      X <- X + 1
    Fin Si
  Fin Pour
  Renvoyer X
[/code]

Pour estimer la probabilité $P(X = k)$ ou une probabilité du type $P(X \ge a)$, on répète la simulation un grand nombre $N$ de fois et l'on calcule la fréquence des fois où l'événement se produit. Par exemple, pour estimer $P(X \ge 60)$ avec $n = 100$ et $p = 0,5$, on compte la proportion des simulations donnant au moins 60 succès ; la dispersion typique de cette proportion est mesurée par son écart type $\sqrt{\frac{p(1-p)}{N}} \le \frac{1}{2\sqrt N}$, soit au plus $0,005$ pour $N = 10\,000$. Un intervalle de confiance de niveau 95 % pour la probabilité estimée est $\left[\hat f - \frac{1}{\sqrt N}\,;\,\hat f + \frac{1}{\sqrt N}\right]$, où $\hat f$ est la fréquence simulée.

**Ce que la simulation permet — et ne permet pas.** La simulation permet de **conjecturer** une probabilité, de contrôler un modèle ou un calcul, et d'étudier des phénomènes trop compliqués pour un calcul exact. Elle ne remplace jamais une démonstration : les valeurs numériques obtenues sont approchées et dépendent du générateur. Pour de petits $n$, on préfère le calcul exact avec les coefficients binomiaux ; pour de grands $n$, on peut comparer la valeur simulée à l'intervalle de fluctuation asymptotique. Enfin, les générateurs réels étant déterministes (on fixe une « graine » pour rendre une simulation reproductible), ils ne produisent qu'une illusion de hasard, contrôlée par des tests statistiques.

**Pour finir : trois réflexes de niveau LLG.**
1. Avant tout calcul de probabilité, **écrire le modèle** : univers, hypothèses, loi de la variable.
2. Pour toute formule, savoir la **redémontrer** en trois lignes : dénombrement pour la loi binomiale, indicatrices ou calcul direct pour $E$ et $V$, majoration $p(1-p) \le \frac14$ pour l'intervalle de confiance.
3. Après tout calcul numérique, **vérifier l'ordre de grandeur** : une probabilité dans $[0\,;\,1]$, une espérance de fréquence égale à $p$, un rayon d'intervalle qui diminue quand $n$ augmente.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Dénombrement.**
- Principe additif : si $A \cap B = \varnothing$, alors $\operatorname{Card}(A \cup B) = \operatorname{Card}(A) + \operatorname{Card}(B)$.
- Principe multiplicatif : une expérience en $k$ étapes avec $n_1, \dots, n_k$ possibilités admet $n_1 n_2 \cdots n_k$ issues.
- $k$-listes d'un ensemble à $n$ éléments (ordre, répétitions autorisées) : $n^k$.
- Arrangements de $k$ parmi $n$ (ordre, sans répétition) : $A_n^k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$.
- Permutations de $n$ objets : $n!$ ; convention $0! = 1$.
- Combinaisons de $k$ parmi $n$ (sans ordre, sans répétition) : $\binom nk = \frac{n!}{k!(n-k)!} = \frac{A_n^k}{k!}$.
- $\binom n0 = \binom nn = 1$, $\binom n1 = n$, $\binom nk = \binom{n}{n-k}$.

**Coefficients binomiaux et binôme.**
- Relation de Pascal : $\binom nk = \binom{n-1}{k} + \binom{n-1}{k-1}$ pour $1 \le k \le n-1$.
- Itération : $\binom nk = \frac nk \binom{n-1}{k-1}$ pour $1 \le k \le n$.
- Formule du binôme : $(a+b)^n = \sum_{k=0}^{n}\binom nk a^k b^{n-k}$.
- $\sum_{k=0}^{n}\binom nk = 2^n$ ; $\sum_{k=0}^{n}(-1)^k\binom nk = 0$ pour $n \ge 1$ ; $\sum_{k=0}^{n} k\binom nk = n\,2^{n-1}$ pour $n \ge 1$.
- Triangle de Pascal : ligne 0 : $1$ ; ligne 1 : $1\ 1$ ; ligne 2 : $1\ 2\ 1$ ; ligne 3 : $1\ 3\ 3\ 1$ ; ligne 4 : $1\ 4\ 6\ 4\ 1$ ; ligne 5 : $1\ 5\ 10\ 10\ 5\ 1$ ; ligne 6 : $1\ 6\ 15\ 20\ 15\ 6\ 1$.

**Probabilités et variables aléatoires.**
- Équiprobabilité : $P(A) = \frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$ (uniquement si les issues sont équiprobables).
- $P(\overline A) = 1 - P(A)$ ; $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- Indépendance : $P(A \cap B) = P(A)P(B)$.
- $E(X) = \sum x\,P(X = x)$ ; $V(X) = E(X^2) - (E(X))^2$ ; $\sigma(X) = \sqrt{V(X)}$.
- $E(aX+b) = aE(X)+b$ ; $V(aX+b) = a^2V(X)$ ; si $X$ et $Y$ sont indépendantes, $E(XY) = E(X)E(Y)$ et $V(X+Y) = V(X)+V(Y)$.
- Loi de Bernoulli : $E(X) = p$, $V(X) = p(1-p)$.

**Schéma de Bernoulli et loi binomiale.**
- Schéma de Bernoulli : $n$ épreuves de Bernoulli identiques (paramètre $p$) et indépendantes ; $X$ = nombre de succès suit $\mathcal B(n\,;\,p)$.
- Loi : $P(X = k) = \binom nk p^k(1-p)^{n-k}$ pour $k \in \{0\,;\,\dots\,;\,n\}$.
- $P(X \ge a) = 1 - P(X \le a-1)$ ; $P(X \ge 1) = 1 - (1-p)^n$ ; $P(a \le X \le b) = P(X \le b) - P(X \le a-1)$.
- Espérance et variance : $E(X) = np$, $V(X) = np(1-p)$, $\sigma(X) = \sqrt{np(1-p)}$.
- Si $p = \frac12$ : $P(X = k) = P(X = n-k) = \frac{\binom nk}{2^n}$.

**Fréquence, fluctuation, décision.**
- $F_n = \frac{X_n}{n}$ : $E(F_n) = p$, $V(F_n) = \frac{p(1-p)}{n}$, $\sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}$.
- Loi des grands nombres : pour tout $\varepsilon > 0$, $P(|F_n - p| \ge \varepsilon) \to 0$ quand $n \to +\infty$.
- Approximation normale : $Z_n = \frac{F_n - p}{\sqrt{\frac{p(1-p)}{n}}}$ tend vers $\mathcal N(0\,;\,1)$ ; $P(|Z| \le 1,96) \approx 0,95$, $P(|Z| \le 1,645) \approx 0,90$, $P(|Z| \le 2,576) \approx 0,99$.
- Intervalle de fluctuation asymptotique au seuil 95 % : $I_n = \left[p - 1,96\sqrt{\frac{p(1-p)}{n}}\,;\,p + 1,96\sqrt{\frac{p(1-p)}{n}}\right]$.
- Conditions usuelles : $n \ge 30$, $np \ge 5$, $n(1-p) \ge 5$.
- Décision : si $f \in I_n$, on ne rejette pas l'hypothèse $p$ au seuil de 5 % ; si $f \notin I_n$, on la rejette au seuil de 5 %.

**Estimation et intervalle de confiance.**
- $p$ inconnue, fréquence observée $f$ sur un échantillon de taille $n$.
- Intervalle de confiance au niveau (approximatif) 95 % : $IC = \left[f - \frac{1}{\sqrt n}\,;\,f + \frac{1}{\sqrt n}\right]$.
- Demi-largeur $\frac{1}{\sqrt n}$ ; demi-largeur $\le d \iff n \ge \frac{1}{d^2}$.
- Niveau de confiance : environ 95 % des intervalles obtenus en répétant l'échantillonnage contiennent $p$.
- Ne pas confondre : fluctuation = $p$ connue, intervalle centré en $p$ ; confiance = $p$ inconnue, intervalle centré en $f$.

**Approfondissements (hors programme strict).**
- Double comptage ; inclusion-exclusion : $\left|\bigcup_{i=1}^{m} A_i\right| = \sum_{j=1}^{m}(-1)^{j-1}\sum_{i_1 < \cdots < i_j}|A_{i_1}\cap\cdots\cap A_{i_j}|$.
- Crosse de hockey : $\sum_{j=k}^{n}\binom jk = \binom{n+1}{k+1}$ ; Vandermonde : $\sum_{k=0}^{n}\binom rk\binom{s}{n-k} = \binom{r+s}{n}$.
- Markov : $P(Z \ge a) \le \frac{E(Z)}{a}$ pour $Z \ge 0$ et $a > 0$ ; Bienaymé–Tchebychev : $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$.
- Hoeffding : $P(|F_n - p| \ge \varepsilon) \le 2e^{-2n\varepsilon^2}$.`,
      },
    ],
    methods: [
      {
        title: "Choisir le bon modèle de dénombrement",
        body: r`1. Poser la question de l'**ordre** : un résultat différent est-il obtenu en changeant l'ordre des éléments (places nommées, classement, code) ou non (main de cartes, comité) ?
2. Poser la question de la **répétition** : peut-on choisir plusieurs fois le même élément ? Si oui, on utilise les listes ($n^k$). Sinon, on choisit des éléments distincts.
3. Choisir le modèle :
- liste sans contrainte : $n^k$ ;
- ordre et éléments distincts : arrangement $A_n^k = \frac{n!}{(n-k)!}$ ;
- ordre et tous les éléments : permutation $n!$ ;
- pas d'ordre (partie de $k$ éléments) : combinaison $\binom nk = \frac{n!}{k!(n-k)!}$.
4. Découper éventuellement en étapes successives ou en cas disjoints (principe multiplicatif ou additif) ; pour « au moins un », passer par le complémentaire.
5. Vérifier l'ordre de grandeur et le fait que le résultat est un entier.

**Exemple.** Dans une classe de 30 élèves, on élit un délégué et un adjoint, puis on constitue un comité de 3 élèves. Combien de situations (duo + comité) peut-on obtenir ?
- Délégué et adjoint : l'ordre compte (rôles différents), sans répétition : $30 \times 29 = 870$ choix.
- Comité de 3 : l'ordre ne compte pas : $\binom{30}{3} = \frac{30 \times 29 \times 28}{3 \times 2 \times 1} = 4060$ choix.
- Chaque choix du duo se combine avec chaque comité : $870 \times 4060 = 3\,532\,200$ situations.`,
      },
      {
        title: "Calculer un coefficient binomial et développer une puissance",
        body: r`1. Pour calculer $\binom nk$ : utiliser la définition $\frac{n!}{k!(n-k)!}$, ou la symétrie $\binom nk = \binom{n}{n-k}$ si $k > \frac n2$, ou la formule d'itération $\binom nk = \frac nk \binom{n-1}{k-1}$ (la plus efficace à la main).
2. Pour développer $(a+b)^n$ : appliquer $\sum_{k=0}^{n}\binom nk a^k b^{n-k}$, en faisant attention à l'ordre des termes et aux signes si $b$ est négatif.
3. Pour trouver le coefficient d'un terme en $x^p$ : écrire le terme général, regrouper les puissances de $x$, puis résoudre l'équation « exposant $= p$ ».
4. Contrôler le résultat sur un cas simple (somme des coefficients, valeur en $x = 1$, terme constant ou dominant).

**Exemple.** Quel est le coefficient de $x^3$ dans $(2x-3)^6$ ?
Le terme d'indice $k$ vaut $\binom6k (2x)^k (-3)^{6-k} = \binom6k 2^k (-3)^{6-k} x^k$. Pour obtenir $x^3$, il faut $k = 3$ :
$$\binom63 \times 2^3 \times (-3)^3 = 20 \times 8 \times (-27) = -4320.$$
Contrôles : le terme dominant est $(2x)^6 = 64x^6$, le terme constant est $(-3)^6 = 729$, et la somme de tous les coefficients vaut $(2-3)^6 = 1$. Par ailleurs $\binom{10}{3} = \frac{10}{3}\binom92 = \frac{10}{3} \times 36 = 120$.`,
      },
      {
        title: "Calculer des probabilités avec une loi binomiale",
        body: r`1. Identifier $n$ (nombre d'épreuves), $p$ (probabilité de succès à une épreuve) et $X$ (nombre de succès) ; vérifier les hypothèses du schéma de Bernoulli.
2. Traduire l'événement demandé en conditions sur $X$ : $X = k$, $X \le a$, $X \ge a$ ou $a \le X \le b$.
3. Pour $P(X = k)$, appliquer la formule $P(X = k) = \binom nk p^k(1-p)^{n-k}$.
4. Pour une somme, utiliser le complémentaire dès que c'est plus court : $P(X \ge 1) = 1 - (1-p)^n$ et $P(X \ge a) = 1 - P(X \le a-1)$.
5. Contrôler l'ordre de grandeur (résultat dans $[0\,;\,1]$) et arrondir seulement à la fin.

**Exemple.** $X \sim \mathcal B(8\,;\,0,25)$. Calculons $P(X = 3)$ puis $P(X \ge 1)$.
$$P(X = 3) = \binom83 (0,25)^3(0,75)^5 = 56 \times \frac{1}{64} \times \frac{243}{1024} = \frac{13608}{65536} \approx 0,2076.$$
$$P(X \ge 1) = 1 - P(X = 0) = 1 - 0,75^8 = 1 - \frac{6561}{65536} = \frac{58975}{65536} \approx 0,8999.$$
Ici $P(X \ge 1)$ se lit « au moins un succès » : le complémentaire « aucun succès » coûte un seul terme.`,
      },
      {
        title: "Justifier une loi binomiale (ou la réfuter)",
        body: r`1. Repérer l'épreuve élémentaire répétée $n$ fois et vérifier qu'elle a exactement deux issues (succès / échec). Si $n$ n'est pas fixé à l'avance ou s'il y a plus de deux issues, on s'arrête.
2. Vérifier que la probabilité de succès $p$ est la même à chaque épreuve (même urne reconstituée, même dé, même machine réglée).
3. Vérifier l'indépendance des épreuves : tirage avec remise, ou tirage sans remise dans une population très grande devant $n$ (le modèle binomial est alors une approximation à signaler).
4. Définir $X$ comme le nombre de succès et conclure : $X \sim \mathcal B(n\,;\,p)$.
5. Pour **réfuter** le modèle binomial, exhiber le mécanisme qui fait varier $p$ ou crée une dépendance (tirage sans remise), puis comparer si besoin une probabilité exacte à la valeur donnée par la loi binomiale.

**Exemple.** Une urne contient 10 boules : 3 rouges et 7 bleues. On tire 4 boules ; soit $X$ le nombre de boules rouges.
- *Avec remise.* L'urne est reconstituée à chaque tirage : les tirages sont indépendants et $p = \frac{3}{10} = 0,3$ reste constant. Donc $X \sim \mathcal B(4\,;\,0,3)$ et
$$P(X = 2) = \binom42 (0,3)^2(0,7)^2 = 6 \times 0,09 \times 0,49 = 0,2646.$$
- *Sans remise.* Après une boule rouge, il ne reste que 2 rouges sur 9 boules : $P(\text{rouge au 2e} \mid \text{rouge au 1er}) = \frac29 \ne 0,3$. Les épreuves ne sont pas indépendantes, donc $X$ ne suit pas une loi binomiale. Le calcul exact donne
$$P(X = 2) = \frac{\binom32\binom72}{\binom{10}{4}} = \frac{3 \times 21}{210} = 0,3 \ne 0,2646.$$`,
      },
      {
        title: "Calculer espérance et variance d'une loi binomiale",
        body: r`1. Reconnaître $X \sim \mathcal B(n\,;\,p)$ et écrire $n$ et $p$.
2. Calculer $E(X) = np$, $V(X) = np(1-p)$, puis $\sigma(X) = \sqrt{V(X)}$.
3. Pour $Y = aX + b$ : appliquer $E(Y) = aE(X) + b$, $V(Y) = a^2V(X)$ et $\sigma(Y) = |a|\,\sigma(X)$.
4. Se souvenir que si $X_1 \sim \mathcal B(n_1\,;\,p)$ et $X_2 \sim \mathcal B(n_2\,;\,p)$ sont indépendantes, alors $X_1 + X_2 \sim \mathcal B(n_1+n_2\,;\,p)$ : espérances et variances s'additionnent.
5. Interpréter : $E(X)$ est le nombre moyen de succès ; $\sigma(X)$ donne l'ordre de grandeur de l'écart à cette moyenne.

**Exemple.** Soit $X \sim \mathcal B(40\,;\,0,35)$ et $Y = 2X + 5$. Alors
$$E(X) = 40 \times 0,35 = 14, \qquad V(X) = 40 \times 0,35 \times 0,65 = 9,1, \qquad \sigma(X) = \sqrt{9,1} \approx 3,0166.$$
Pour $Y$ :
$$E(Y) = 2 \times 14 + 5 = 33, \qquad V(Y) = 2^2 \times 9,1 = 36,4, \qquad \sigma(Y) = \sqrt{36,4} \approx 6,0332.$$
La variance a été multipliée par $2^2 = 4$, l'écart type par $|2| = 2$ (et non par $2^2$), et la constante $+5$ n'a modifié que l'espérance.`,
      },
      {
        title: "Déterminer un intervalle de fluctuation asymptotique et décider",
        body: r`1. Identifier la proportion de référence $p$ (connue, c'est l'hypothèse $H_0$), la taille $n$ de l'échantillon et la fréquence observée $f$.
2. Vérifier les conditions : $n \ge 30$, $np \ge 5$, $n(1-p) \ge 5$. Sinon, calculer avec la loi binomiale exacte.
3. Calculer le rayon $r = 1,96\sqrt{\frac{p(1-p)}{n}}$ (seuil de 95 %).
4. Écrire $I_n = [p - r\,;\,p + r]$.
5. Comparer $f$ aux bornes :
- si $f \in I_n$, on ne rejette pas $H_0$ au seuil de 5 % ;
- si $f \notin I_n$, on rejette $H_0$ au seuil de 5 %.
6. Conclure par une phrase prudente, en rappelant le seuil et sans écrire que $H_0$ est « prouvée ».

**Exemple.** On suppose que la proportion de personnes favorables à un projet vaut $p = 0,6$. Sur un échantillon de $n = 150$ personnes tirées au hasard, on observe $f = 0,56$ (84 personnes favorables). Vérifions : $n = 150 \ge 30$, $np = 90 \ge 5$, $n(1-p) = 60 \ge 5$. Le rayon vaut
$$r = 1,96\sqrt{\frac{0,6 \times 0,4}{150}} = 1,96\sqrt{0,0016} = 1,96 \times 0,04 = 0,0784.$$
Donc $I_{150} = [0,5216\,;\,0,6784]$. Comme $0,56 \in I_{150}$, on ne rejette pas l'hypothèse $p = 0,6$ au seuil de 5 %. En revanche, si l'on avait observé 75 personnes favorables ($f = 0,50$), on aurait eu $0,50 \notin I_{150}$ et l'on aurait rejeté $p = 0,6$ au seuil de 5 %.`,
      },
      {
        title: "Construire et interpréter un intervalle de confiance",
        body: r`1. Identifier la taille $n$ de l'échantillon et la fréquence observée $f = \frac{k}{n}$ ; ici la proportion $p$ est inconnue.
2. Vérifier les conditions : échantillon aléatoire, tirages indépendants (ou population très grande devant $n$), $n$ assez grand ($n \ge 30$, $nf \ge 5$, $n(1-f) \ge 5$).
3. Calculer le rayon $\frac{1}{\sqrt n}$.
4. Écrire $IC = \left[f - \frac{1}{\sqrt n}\,;\,f + \frac{1}{\sqrt n}\right]$ (quitte à arrondir ou à restreindre à $[0\,;\,1]$).
5. Interpréter : au niveau de confiance 95 %, environ 95 % des échantillons de cette taille conduiraient à un intervalle contenant $p$. Ne jamais attribuer une probabilité à $p$ ni écrire que $p$ varie d'un échantillon à l'autre.
6. Si une marge $d$ est imposée, dimensionner : $n \ge \frac{1}{d^2}$.

**Exemple.** Sur 600 personnes interrogées au hasard, 252 déclarent voter pour le candidat A. Alors $f = \frac{252}{600} = 0,42$ et
$$\frac{1}{\sqrt{600}} \approx 0,040825.$$
Donc $IC \approx [0,3792\,;\,0,4608]$, soit $[0,379\,;\,0,461]$ à $10^{-3}$ près : on peut estimer la proportion de votants pour A, avec un niveau de confiance de 95 %, entre 37,9 % et 46,1 %. Comme $0,45$ appartient à l'intervalle, $p = 0,45$ reste compatible avec les données ; comme $0,5$ n'y appartient pas, l'hypothèse $p = 0,5$ serait rejetée au seuil de 5 %. Pour obtenir une marge d'erreur d'au plus $0,025$, il faudrait $n \ge \frac{1}{0,025^2} = 1600$ personnes.`,
      },
    ],
  },
};
