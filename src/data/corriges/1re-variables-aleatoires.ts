const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-variables-aleatoires` (Variables aléatoires et loi binomiale).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-variables-aleatoires-ex1": r`
**Étape 1 — Repérer la loi de probabilité.**
La variable $X$ prend les valeurs $x_1 = 1$, $x_2 = 3$ et $x_3 = 5$, avec les probabilités respectives $p_1 = 0{,}2$, $p_2 = 0{,}5$ et $p_3 = 0{,}3$. On vérifie au préalable que la loi est bien complète : $0{,}2 + 0{,}5 + 0{,}3 = 1$.

**Étape 2 — Appliquer la définition de l'espérance.**
L'espérance d'une variable aléatoire discrète est la moyenne pondérée de ses valeurs par leurs probabilités :
$$E(X) = \sum_i x_i\,p_i = x_1p_1 + x_2p_2 + x_3p_3.$$
En remplaçant par les valeurs de l'énoncé :
$$E(X) = 1 \times 0{,}2 + 3 \times 0{,}5 + 5 \times 0{,}3 = 0{,}2 + 1{,}5 + 1{,}5.$$

**Étape 3 — Additionner et vérifier.**
On obtient $E(X) = 0{,}2 + 3 = 3{,}2$. Ce résultat est cohérent : il est compris entre la plus petite valeur $1$ et la plus grande valeur $5$.

> **Conclusion.** L'espérance vaut $\boxed{3{,}2}$.
`,
  "1re-variables-aleatoires-ex2": r`
**Étape 1 — Justifier une loi binomiale.**
On tire une boule, on la remet dans l'urne, puis on recommence : les $5$ tirages sont identiques et indépendants. Chaque tirage n'a que deux issues utiles : le succès « obtenir une boule rouge », de probabilité $p = \frac{3}{10} = 0{,}3$, et l'échec « obtenir une boule blanche », de probabilité $1 - p = 0{,}7$. La variable $X$ compte le nombre de succès sur les $5$ tirages : elle suit donc la loi binomiale $\mathcal B(5\,;\,0{,}3)$.

**Étape 2 — Écrire la formule pour $k = 2$.**
Pour une loi $\mathcal B(n\,;\,p)$ et un entier $k$ compris entre $0$ et $n$ :
$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}.$$
Ici $n = 5$, $p = 0{,}3$ et $k = 2$, donc
$$P(X = 2) = \binom{5}{2} \times 0{,}3^2 \times 0{,}7^{5-2} = 10 \times 0{,}3^2 \times 0{,}7^3.$$

**Étape 3 — Effectuer le calcul.**
On a $\binom{5}{2} = 10$, $0{,}3^2 = 0{,}09$ et $0{,}7^3 = 0{,}343$. Donc
$$P(X = 2) = 10 \times 0{,}09 \times 0{,}343 = 0{,}9 \times 0{,}343 = 0{,}3087.$$
Le résultat est bien un nombre compris entre $0$ et $1$.

> **Conclusion.** On a $P(X = 2) = \boxed{0{,}3087}$.
`,
  "1re-variables-aleatoires-ex3": r`
**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale $\mathcal B(40\,;\,0{,}25)$ : le nombre d'épreuves est $n = 40$ et la probabilité de succès à chaque épreuve est $p = 0{,}25$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour une variable $X$ suivant une loi binomiale $\mathcal B(n\,;\,p)$, l'espérance vaut $E(X) = np$. Ainsi
$$E(X) = 40 \times 0{,}25 = 40 \times \frac{1}{4} = 10.$$

**Étape 3 — Vérifier la cohérence.**
L'espérance $10$ est bien comprise entre $0$ et $n = 40$ : sur $40$ épreuves réussissant avec une probabilité d'un quart, on attend en moyenne $10$ succès.

> **Conclusion.** On a $E(X) = \boxed{10}$.
`,
  "1re-variables-aleatoires-ex4": r`
**Étape 1 — Modéliser la situation.**
On lance $4$ fois un dé équilibré de façon indépendante. Pour chaque lancer, appelons succès l'issue « obtenir un $6$ » : sa probabilité est $p = \frac{1}{6}$ et celle de l'échec est $1 - p = \frac{5}{6}$. Le nombre $X$ de $6$ obtenus suit donc la loi binomiale $\mathcal B\left(4\,;\,\frac{1}{6}\right)$.

**Étape 2 — Passer par l'événement contraire.**
L'événement « obtenir au moins un $6$ » est le contraire de « n'obtenir aucun $6$ », c'est-à-dire $X = 0$. Donc
$$P(X \ge 1) = 1 - P(X = 0) = 1 - \left(\frac{5}{6}\right)^4.$$
En effet, $P(X = 0) = \binom{4}{0}\left(\frac{1}{6}\right)^0\left(\frac{5}{6}\right)^4 = \left(\frac{5}{6}\right)^4$. On peut calculer : $\left(\frac{5}{6}\right)^4 = \frac{625}{1296}$, donc $P(X \ge 1) = \frac{671}{1296} \approx 0{,}518$.

**Étape 3 — Éliminer les autres propositions.**
- **A.** $\left(\frac{1}{6}\right)^4$ est la probabilité d'obtenir un $6$ à chacun des quatre lancers, donc exactement quatre $6$, et non au moins un.
- **C.** $4 \times \frac{1}{6} = \frac{2}{3} \approx 0{,}667$ additionne quatre fois la probabilité d'un $6$ sans tenir compte des intersections : c'est une surévaluation, différente de la valeur exacte $\frac{671}{1296}$.
- **D.** $\left(\frac{5}{6}\right)^4$ est la probabilité de n'obtenir aucun $6$, c'est-à-dire l'événement contraire de celui demandé.

La proposition B est donc la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1 - \left(\frac{5}{6}\right)^4$ ».
`,
  "1re-variables-aleatoires-ex5": r`
**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale $\mathcal B(20\,;\,0{,}4)$ : $n = 20$ et $p = 0{,}4$. On a donc $1 - p = 0{,}6$.

**Étape 2 — Appliquer la formule de la variance.**
Pour une loi binomiale $\mathcal B(n\,;\,p)$, la variance vaut $V(X) = np(1-p)$. Ici :
$$V(X) = 20 \times 0{,}4 \times 0{,}6 = 8 \times 0{,}6 = 4{,}8.$$

**Étape 3 — Contrôler par l'écart type.**
L'écart type est $\sigma(X) = \sqrt{V(X)} = \sqrt{4{,}8} \approx 2{,}19$. Cette valeur est bien positive et cohérente avec une variable qui prend ses valeurs entre $0$ et $20$.

> **Conclusion.** On a $V(X) = \boxed{4{,}8}$.
`,
  "1re-variables-aleatoires-ex6": r`
**Étape 1 — Modéliser par une loi binomiale.**
Pour chaque question, l'élève répond au hasard : la probabilité de trouver la bonne réponse est $p = \frac{1}{4} = 0{,}25$ et celle de se tromper vaut $1 - p = \frac{3}{4} = 0{,}75$. Les $5$ réponses sont indépendantes et $X$, nombre de bonnes réponses, suit la loi binomiale $\mathcal B(5\,;\,0{,}25)$.

**Étape 2 — Traduire « au moins $3$ bonnes réponses ».**
Les événements $\{X = 3\}$, $\{X = 4\}$ et $\{X = 5\}$ sont incompatibles, donc
$$P(X \ge 3) = P(X = 3) + P(X = 4) + P(X = 5).$$
Avec $P(X = k) = \binom{5}{k} \times 0{,}25^k \times 0{,}75^{5-k}$, on obtient :
$$P(X = 3) = \binom{5}{3} \times 0{,}25^3 \times 0{,}75^2 = 10 \times 0{,}015625 \times 0{,}5625 \approx 0{,}08789,$$
$$P(X = 4) = \binom{5}{4} \times 0{,}25^4 \times 0{,}75 = 5 \times 0{,}00390625 \times 0{,}75 \approx 0{,}01465,$$
$$P(X = 5) = \binom{5}{5} \times 0{,}25^5 = 1 \times 0{,}0009765625 \approx 0{,}00098.$$

**Étape 3 — Additionner et arrondir.**
$$P(X \ge 3) \approx 0{,}08789 + 0{,}01465 + 0{,}00098 = 0{,}10352.$$
Plus précisément, la valeur exacte est $\frac{106}{1024} = \frac{53}{512} \approx 0{,}10352$, qui s'arrondit à $10^{-3}$ en $0{,}104$.

> **Conclusion.** La probabilité d'obtenir au moins $3$ bonnes réponses est $\boxed{0{,}104}$.
`,
  "1re-variables-aleatoires-ex7": r`
**Étape 1 — Repérer les paramètres de la loi.**
$X$ suit la loi binomiale $\mathcal B(20\,;\,0{,}3)$ : il y a $n = 20$ épreuves indépendantes et identiques, chacune réussissant avec la probabilité $p = 0{,}3$.

**Étape 2 — Calculer l'espérance.**
Pour une loi binomiale, $E(X) = np$. On obtient donc
$$E(X) = 20 \times 0{,}3 = 6.$$

**Étape 3 — Vérifier.**
En moyenne, sur $20$ épreuves réussissant avec la probabilité $0{,}3$, on compte $6$ succès. Cette valeur est bien comprise entre $0$ et $20$.

> **Conclusion.** L'espérance est $E(X) = \boxed{6}$.
`,
  "1re-variables-aleatoires-ex8": r`
**Étape 1 — Vérifier la loi de probabilité.**
La variable $X$ prend les valeurs $-1$, $0$ et $2$ avec les probabilités respectives $0{,}2$, $0{,}5$ et $0{,}3$. On contrôle que la somme des probabilités vaut $0{,}2 + 0{,}5 + 0{,}3 = 1$.

**Étape 2 — Appliquer la définition de l'espérance.**
$$E(X) = (-1) \times 0{,}2 + 0 \times 0{,}5 + 2 \times 0{,}3.$$
On calcule chaque terme : $(-1) \times 0{,}2 = -0{,}2$, $0 \times 0{,}5 = 0$ et $2 \times 0{,}3 = 0{,}6$.

**Étape 3 — Additionner et vérifier.**
$$E(X) = -0{,}2 + 0 + 0{,}6 = 0{,}4.$$
Le résultat est bien compris entre la plus petite valeur $-1$ et la plus grande valeur $2$.

> **Conclusion.** On a $E(X) = \boxed{0{,}4}$.
`,
  "1re-variables-aleatoires-ex9": r`
**Étape 1 — Calculer d'abord l'espérance.**
Avec la loi de $X$ donnée par $P(X = -1) = 0{,}2$, $P(X = 0) = 0{,}5$ et $P(X = 2) = 0{,}3$ :
$$E(X) = (-1) \times 0{,}2 + 0 \times 0{,}5 + 2 \times 0{,}3 = -0{,}2 + 0 + 0{,}6 = 0{,}4.$$

**Étape 2 — Calculer $E(X^2)$.**
La variable $X^2$ prend les valeurs $(-1)^2 = 1$, $0^2 = 0$ et $2^2 = 4$, avec les mêmes probabilités. Donc
$$E(X^2) = 1 \times 0{,}2 + 0 \times 0{,}5 + 4 \times 0{,}3 = 0{,}2 + 0 + 1{,}2 = 1{,}4.$$

**Étape 3 — Appliquer la formule de König-Huygens.**
$$V(X) = E(X^2) - \bigl(E(X)\bigr)^2 = 1{,}4 - 0{,}4^2 = 1{,}4 - 0{,}16 = 1{,}24.$$

**Étape 4 — Vérifier par la définition.**
On peut aussi calculer $V(X) = \sum_i (x_i - E(X))^2 p_i$ :
$$V(X) = (-1 - 0{,}4)^2 \times 0{,}2 + (0 - 0{,}4)^2 \times 0{,}5 + (2 - 0{,}4)^2 \times 0{,}3 = 0{,}392 + 0{,}08 + 0{,}768 = 1{,}24.$$
Les deux méthodes concordent.

> **Conclusion.** On a $V(X) = \boxed{1{,}24}$.
`,
  "1re-variables-aleatoires-ex10": r`
**Étape 1 — Reconnaître la loi et l'événement contraire.**
$X$ suit la loi binomiale $\mathcal B(10\,;\,0{,}2)$ : $n = 10$ et $p = 0{,}2$, donc $1 - p = 0{,}8$. L'événement $\{X \ge 1\}$ est le contraire de $\{X = 0\}$ (aucun succès), d'où
$$P(X \ge 1) = 1 - P(X = 0).$$

**Étape 2 — Calculer $P(X = 0)$.**
D'après la formule de la loi binomiale :
$$P(X = 0) = \binom{10}{0} \times 0{,}2^0 \times 0{,}8^{10} = 1 \times 1 \times 0{,}8^{10} = 0{,}8^{10}.$$
Le calcul donne $0{,}8^{10} = 0{,}1073741824$.

**Étape 3 — En déduire $P(X \ge 1)$ et arrondir.**
$$P(X \ge 1) = 1 - 0{,}1073741824 = 0{,}8926258176.$$
La quatrième décimale est $6$, donc l'arrondi à $10^{-3}$ est $0{,}893$.

> **Conclusion.** On a $P(X \ge 1) \approx \boxed{0{,}893}$.
`,
  "1re-variables-aleatoires-ex11": r`
**Étape 1 — Définir la variable aléatoire de gain.**
On note $G$ le gain algébrique du joueur, en euros. S'il tire un as, il gagne $10$ € ; sinon il perd $1$ €, ce qui correspond à un gain de $-1$ €.

**Étape 2 — Écrire la loi de probabilité de $G$.**
Le jeu contient $4$ as sur $32$ cartes, donc la probabilité de tirer un as est $\frac{4}{32} = \frac{1}{8}$, et celle de ne pas tirer d'as est $\frac{28}{32} = \frac{7}{8}$. Ainsi :
$$P(G = 10) = \frac{1}{8} \qquad\text{et}\qquad P(G = -1) = \frac{7}{8}.$$
On vérifie que $\frac{1}{8} + \frac{7}{8} = 1$.

**Étape 3 — Calculer l'espérance.**
$$E(G) = 10 \times \frac{1}{8} + (-1) \times \frac{7}{8} = \frac{10}{8} - \frac{7}{8} = \frac{3}{8} = 0{,}375.$$

**Étape 4 — Interpréter.**
Comme $E(G) = 0{,}375 > 0$, le jeu est favorable au joueur : sur un grand nombre de parties, il gagne en moyenne $0{,}375$ € par partie.

> **Conclusion.** L'espérance de gain vaut $\boxed{0{,}375}$ euro.
`,
  "1re-variables-aleatoires-ex12": r`
**Étape 1 — Décrire une épreuve de Bernoulli.**
À chaque tirage, il y a deux issues utiles : « tirer un as », de probabilité $p = \frac{4}{32} = \frac{1}{8}$, et « ne pas tirer d'as », de probabilité $1 - p = \frac{28}{32} = \frac{7}{8}$.

**Étape 2 — Modéliser les trois tirages.**
La carte est remise dans le jeu après chaque tirage : les $3$ tirages sont donc identiques et indépendants. Le nombre $X$ d'as obtenus suit la loi binomiale $\mathcal B\left(3\,;\,\frac{1}{8}\right)$.

**Étape 3 — Passer par l'événement contraire.**
« Obtenir au moins un as » est le contraire de « n'obtenir aucun as », c'est-à-dire $X = 0$. Donc
$$P(X \ge 1) = 1 - P(X = 0) = 1 - \left(\frac{7}{8}\right)^3.$$
On calcule $\left(\frac{7}{8}\right)^3 = \frac{343}{512}$, d'où
$$P(X \ge 1) = 1 - \frac{343}{512} = \frac{512 - 343}{512} = \frac{169}{512} \approx 0{,}330.$$

**Étape 4 — Vérifier et arrondir.**
La probabilité obtenue est bien comprise entre $0$ et $1$. Sa valeur décimale $\frac{169}{512} = 0{,}330078\ldots$ s'arrondit à $10^{-3}$ en $0{,}330$.

> **Conclusion.** La probabilité d'obtenir au moins un as est $\boxed{0{,}330}$ (soit $\frac{169}{512}$).
`,
  "1re-variables-aleatoires-ex13": r`
**Question 1 — Justifier que $X$ suit une loi binomiale et préciser ses paramètres.**

**Étape 1 — Vérifier les hypothèses du schéma de Bernoulli.**
On répète $5$ fois la même expérience, de façon indépendante. Chaque expérience n'a que deux issues : le succès (réussite), de probabilité $p = \frac{1}{3}$, et l'échec, de probabilité $1 - p = \frac{2}{3}$. La variable $X$ compte le nombre de réussites.

**Étape 2 — Conclure sur la loi.**
Les conditions d'un schéma de Bernoulli à $n = 5$ épreuves de paramètre $p = \frac{1}{3}$ sont réunies : $X$ suit donc la loi binomiale
$$X \sim \mathcal B\left(5\,;\,\frac{1}{3}\right).$$

**Question 2 — Calculer la probabilité $P(X = 0)$, puis en déduire $P(X \ge 1)$.**

**Étape 1 — Calculer $P(X = 0)$.**
Pour $n = 5$ et $p = \frac{1}{3}$ :
$$P(X = 0) = \binom{5}{0}\left(\frac{1}{3}\right)^0\left(\frac{2}{3}\right)^5 = 1 \times 1 \times \frac{2^5}{3^5} = \frac{32}{243}.$$

**Étape 2 — Utiliser l'événement contraire.**
Les événements $\{X = 0\}$ et $\{X \ge 1\}$ sont contraires, donc
$$P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{32}{243} = \frac{243 - 32}{243} = \frac{211}{243}.$$

**Question 3 — Calculer l'espérance $E(X)$ et la variance $V(X)$.**

**Étape 1 — Calculer l'espérance.**
Pour une loi binomiale, $E(X) = np$, soit
$$E(X) = 5 \times \frac{1}{3} = \frac{5}{3}.$$

**Étape 2 — Calculer la variance.**
De même, $V(X) = np(1-p)$, soit
$$V(X) = 5 \times \frac{1}{3} \times \frac{2}{3} = \frac{10}{9}.$$

**Question 4 — Donner la valeur de $P(X \ge 1)$ arrondie à $10^{-3}$.**

**Étape 1 — Calculer la valeur décimale.**
D'après la question 2, $P(X \ge 1) = \frac{211}{243}$. Or $\frac{211}{243} \approx 0{,}868312\ldots$

**Étape 2 — Arrondir à $10^{-3}$.**
La quatrième décimale est $3$, donc l'arrondi demandé est $0{,}868$.

> **Conclusion.** La valeur finale est $P(X \ge 1) \approx \boxed{0{,}868}$.
`,
  "1re-variables-aleatoires-ex14": r`
**Question 1 — Quelles sont les valeurs possibles de $G$ ?**

**Étape 1 — Exprimer le gain en fonction des boules tirées.**
Le joueur tire deux boules simultanément. Chaque boule rouge rapporte $3$ € et chaque boule noire coûte $1$ € (soit un gain de $-1$ €).

**Étape 2 — Dresser les trois cas possibles.**
- Deux boules rouges : $G = 2 \times 3 = 6$.
- Une boule rouge et une boule noire : $G = 3 - 1 = 2$.
- Deux boules noires : $G = 2 \times (-1) = -2$.

Les valeurs possibles de $G$ sont donc $-2$, $2$ et $6$.

**Question 2 — Montrer que $P(G = 6) = \frac{1}{10}$, $P(G = 2) = \frac{3}{5}$ et $P(G = -2) = \frac{3}{10}$.**

**Étape 1 — Dénombrer tous les tirages.**
Dans l'urne de $5$ boules ($2$ rouges et $3$ noires), tirer simultanément $2$ boules revient à choisir un ensemble de $2$ boules parmi $5$. Il y a donc
$$\binom{5}{2} = \frac{5 \times 4}{2} = 10$$
paires possibles, toutes équiprobables.

**Étape 2 — Compter les paires favorables à chaque gain.**
- Pour $G = 6$ (deux rouges) : il faut choisir les $2$ boules rouges parmi les $2$ existantes, soit $\binom{2}{2} = 1$ paire. Donc $P(G = 6) = \frac{1}{10}$.
- Pour $G = 2$ (une rouge et une noire) : il y a $2$ choix pour la rouge et $3$ choix pour la noire, soit $2 \times 3 = 6$ paires. Donc $P(G = 2) = \frac{6}{10} = \frac{3}{5}$.
- Pour $G = -2$ (deux noires) : il faut choisir $2$ boules parmi les $3$ noires, soit $\binom{3}{2} = 3$ paires. Donc $P(G = -2) = \frac{3}{10}$.

**Étape 3 — Vérifier la loi de probabilité.**
$$\frac{1}{10} + \frac{6}{10} + \frac{3}{10} = \frac{10}{10} = 1.$$
La loi de probabilité de $G$ est bien complète.

**Question 3 — Calculer l'espérance $E(G)$. Le jeu est-il favorable au joueur ?**

**Étape 1 — Calculer l'espérance.**
$$E(G) = 6 \times \frac{1}{10} + 2 \times \frac{6}{10} + (-2) \times \frac{3}{10} = \frac{6}{10} + \frac{12}{10} - \frac{6}{10} = \frac{12}{10} = \frac{6}{5} = 1{,}2.$$

**Étape 2 — Interpréter le résultat.**
$E(G) = 1{,}2 > 0$ : sur un grand nombre de parties, le joueur gagne en moyenne $1{,}20$ € par partie. Le jeu est donc favorable au joueur.

**Question 4 — Donner la valeur exacte (fraction ou décimale) de $E(G)$.**

**Étape 1 — Conclure sur la valeur exacte.**
D'après la question 3, $E(G) = \frac{12}{10} = \frac{6}{5} = 1{,}2$. La valeur exacte est donc $1{,}2$ (ou $\frac{6}{5}$).

> **Conclusion.** L'espérance exacte du gain est $E(G) = \boxed{1{,}2}$ (soit $\frac{6}{5}$).
`,
  "1re-variables-aleatoires-ex15": r`
**Étape 1 — Contrôler la loi de probabilité.**
$X$ prend les valeurs $0$, $1$, $2$ et $3$ avec les probabilités respectives $0{,}1$, $0{,}4$, $0{,}3$ et $0{,}2$. La somme vaut $0{,}1 + 0{,}4 + 0{,}3 + 0{,}2 = 1$ : c'est bien une loi de probabilité.

**Étape 2 — Appliquer la définition de l'espérance.**
$$E(X) = 0 \times 0{,}1 + 1 \times 0{,}4 + 2 \times 0{,}3 + 3 \times 0{,}2.$$
On détaille les produits : $0 \times 0{,}1 = 0$, $1 \times 0{,}4 = 0{,}4$, $2 \times 0{,}3 = 0{,}6$ et $3 \times 0{,}2 = 0{,}6$.

**Étape 3 — Additionner et vérifier.**
$$E(X) = 0 + 0{,}4 + 0{,}6 + 0{,}6 = 1{,}6.$$
Le résultat est cohérent : $1{,}6$ est compris entre la plus petite valeur $0$ et la plus grande valeur $3$.

> **Conclusion.** On a $E(X) = \boxed{1{,}6}$.
`,
  "1re-variables-aleatoires-ex16": r`
**Étape 1 — Écrire la définition du coefficient binomial.**
Pour deux entiers naturels $n$ et $k$ tels que $0 \le k \le n$ :
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$
Ici $n = 7$ et $k = 3$, donc
$$\binom{7}{3} = \frac{7!}{3!\,(7-3)!} = \frac{7!}{3!\,4!}.$$

**Étape 2 — Simplifier avant de calculer.**
En développant $7! = 7 \times 6 \times 5 \times 4!$, le facteur $4!$ se simplifie avec le dénominateur :
$$\binom{7}{3} = \frac{7 \times 6 \times 5 \times 4!}{3 \times 2 \times 1 \times 4!} = \frac{7 \times 6 \times 5}{6} = \frac{210}{6} = 35.$$

**Étape 3 — Éliminer les autres propositions.**
- **A.** $35 = \binom{7}{3}$ : c'est la bonne valeur.
- **B.** $21 = \binom{7}{2} = \binom{7}{5}$ : c'est le coefficient avec $k = 2$ ou $k = 5$, et non $k = 3$.
- **C.** $210 = 7 \times 6 \times 5$ : on a oublié de diviser par $3! = 6$.
- **D.** $840 = 7 \times 6 \times 5 \times 4 = \frac{7!}{3!}$ : on n'a divisé que par $3!$ et pas par $4!$.

> **Conclusion.** La bonne réponse est la proposition A : « $35$ ».
`,
  "1re-variables-aleatoires-ex17": r`
**Étape 1 — Identifier la loi.**
$X$ suit la loi binomiale $\mathcal B(4\,;\,0{,}3)$ : $n = 4$ et $p = 0{,}3$, donc $1 - p = 0{,}7$.

**Étape 2 — Appliquer la formule pour $k = 0$.**
$$P(X = 0) = \binom{4}{0} \times 0{,}3^0 \times 0{,}7^{4-0} = 1 \times 1 \times 0{,}7^4.$$
On a utilisé $\binom{4}{0} = 1$ et $0{,}3^0 = 1$.

**Étape 3 — Calculer la puissance.**
On sait que $0{,}7^2 = 0{,}49$, donc
$$0{,}7^4 = (0{,}7^2)^2 = 0{,}49^2 = 0{,}2401.$$
Ainsi $P(X = 0) = 0{,}2401$, un nombre bien compris entre $0$ et $1$.

> **Conclusion.** On a $P(X = 0) = \boxed{0{,}2401}$.
`,
  "1re-variables-aleatoires-ex18": r`
**Étape 1 — Identifier les trois conditions d'un schéma de Bernoulli.**
On répète $6$ fois le même lancer de dé équilibré, de façon indépendante. Pour chaque lancer, on distingue deux issues : le succès « obtenir un numéro supérieur ou égal à $5$ » (donc $5$ ou $6$) et l'échec « obtenir $1$, $2$, $3$ ou $4$ ». Enfin, $X$ compte le nombre de succès sur les $6$ lancers.

**Étape 2 — Calculer la probabilité du succès.**
Sur les $6$ faces équiprobables, $2$ conviennent ($5$ et $6$), donc
$$p = \frac{2}{6} = \frac{1}{3} \qquad\text{et}\qquad 1 - p = \frac{4}{6} = \frac{2}{3}.$$
Ainsi $X$ suit la loi binomiale $\mathcal B\left(6\,;\,\frac{1}{3}\right)$.

**Étape 3 — Éliminer les autres propositions.**
- **A.** $\mathcal B\left(6\,;\,\frac{1}{3}\right)$ : c'est la loi trouvée.
- **B.** $\mathcal B\left(6\,;\,\frac{2}{3}\right)$ : on a confondu la probabilité de succès avec celle de l'échec.
- **C.** $\mathcal B\left(6\,;\,\frac{1}{6}\right)$ : cela correspondrait à une seule face favorable, par exemple obtenir exactement $6$.
- **D.** « $X$ ne suit pas une loi binomiale » : c'est faux, les conditions du schéma de Bernoulli sont bien réunies.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathcal B\left(6\,;\,\frac{1}{3}\right)$ ».
`,
  "1re-variables-aleatoires-ex19": r`
**Étape 1 — Repérer les paramètres.**
$X$ suit la loi binomiale $\mathcal B(60\,;\,0{,}35)$ : $n = 60$ épreuves et $p = 0{,}35$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour une loi binomiale, $E(X) = np$. Ici :
$$E(X) = 60 \times 0{,}35 = 60 \times \frac{35}{100} = \frac{2100}{100} = 21.$$
On peut aussi calculer de tête $60 \times 0{,}35 = 6 \times 3{,}5 = 21$.

**Étape 3 — Vérifier.**
$21$ est compris entre $0$ et $60$, ce qui est cohérent pour une espérance de loi binomiale : en moyenne, $21$ épreuves sur $60$ réussissent lorsque la probabilité de succès est $0{,}35$.

> **Conclusion.** On a $E(X) = \boxed{21}$.
`,
  "1re-variables-aleatoires-ex20": r`
**Étape 1 — Calculer l'espérance $E(X)$.**
La loi de $X$ est donnée par $P(X = 0) = 0{,}2$, $P(X = 1) = 0{,}3$, $P(X = 2) = 0{,}4$ et $P(X = 3) = 0{,}1$. On vérifie que $0{,}2 + 0{,}3 + 0{,}4 + 0{,}1 = 1$, puis
$$E(X) = 0 \times 0{,}2 + 1 \times 0{,}3 + 2 \times 0{,}4 + 3 \times 0{,}1 = 0 + 0{,}3 + 0{,}8 + 0{,}3 = 1{,}4.$$

**Étape 2 — Calculer le moment d'ordre $2$, $E(X^2)$.**
La variable $X^2$ prend les valeurs $0$, $1$, $4$ et $9$ avec les mêmes probabilités :
$$E(X^2) = 0^2 \times 0{,}2 + 1^2 \times 0{,}3 + 2^2 \times 0{,}4 + 3^2 \times 0{,}1 = 0 + 0{,}3 + 1{,}6 + 0{,}9 = 2{,}8.$$

**Étape 3 — Appliquer la formule de König-Huygens.**
$$V(X) = E(X^2) - \bigl(E(X)\bigr)^2 = 2{,}8 - 1{,}4^2 = 2{,}8 - 1{,}96 = 0{,}84.$$

**Étape 4 — Vérifier.**
On a bien $1{,}4^2 = 1{,}96$ et $2{,}8 - 1{,}96 = 0{,}84 > 0$ : la variance obtenue est positive, comme attendu.

> **Conclusion.** On a $V(X) = \boxed{0{,}84}$.
`,
  "1re-variables-aleatoires-ex21": r`
**Étape 1 — Calculer la variance et l'écart type de $X$.**
$X$ suit la loi binomiale $\mathcal B(16\,;\,0{,}25)$, donc $n = 16$ et $p = 0{,}25$. Ainsi
$$V(X) = np(1-p) = 16 \times 0{,}25 \times 0{,}75 = 4 \times 0{,}75 = 3,$$
et $\sigma(X) = \sqrt{V(X)} = \sqrt{3}$.

**Étape 2 — Utiliser les propriétés de l'écart type pour $Y = 2X + 5$.**
Pour tous réels $a$ et $b$, on sait que $V(aX + b) = a^2V(X)$ et donc $\sigma(aX+b) = \lvert a \rvert\,\sigma(X)$ : l'ajout de $b$ ne modifie pas l'écart type, et la multiplication par $a$ le multiplie par $\lvert a \rvert$. Ici $a = 2$ et $b = 5$, donc
$$\sigma(Y) = \sigma(2X+5) = \lvert 2 \rvert \times \sigma(X) = 2\sqrt{3}.$$

**Étape 3 — Vérifier directement.**
On a $V(Y) = 2^2V(X) = 4 \times 3 = 12$, donc $\sigma(Y) = \sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$. Les deux méthodes concordent.

**Étape 4 — Éliminer les autres propositions.**
- **A.** $2\sqrt{3}$ : c'est la valeur obtenue.
- **B.** $\sqrt{3}$ : c'est $\sigma(X)$, on a oublié de multiplier par $2$.
- **C.** $4\sqrt{3}$ : on a multiplié par $a^2 = 4$ au lieu de $\lvert a \rvert = 2$ (confusion avec la variance).
- **D.** $2\sqrt{3} + 5$ : on a ajouté $5$, alors que l'ajout d'une constante ne change pas l'écart type.

> **Conclusion.** La bonne réponse est la proposition A : « $2\sqrt{3}$ ».
`,
  "1re-variables-aleatoires-ex22": r`
**Étape 1 — Identifier la loi et écrire la formule.**
$X$ suit la loi binomiale $\mathcal B(6\,;\,0{,}4)$, donc $n = 6$, $p = 0{,}4$ et $1 - p = 0{,}6$. Pour $k = 2$ :
$$P(X = 2) = \binom{6}{2} \times 0{,}4^2 \times 0{,}6^{6-2} = 15 \times 0{,}16 \times 0{,}6^4.$$

**Étape 2 — Calculer chaque facteur.**
On a $\binom{6}{2} = \frac{6 \times 5}{2} = 15$ et $0{,}4^2 = 0{,}16$. Pour $0{,}6^4$, on écrit $0{,}6^2 = 0{,}36$, puis
$$0{,}6^4 = (0{,}6^2)^2 = 0{,}36^2 = 0{,}1296.$$

**Étape 3 — Multiplier et vérifier.**
$$P(X = 2) = 15 \times 0{,}16 \times 0{,}1296 = 2{,}4 \times 0{,}1296 = 0{,}31104.$$
Le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** On a $P(X = 2) = \boxed{0{,}31104}$.
`,
  "1re-variables-aleatoires-ex23": r`
**Étape 1 — Définir le gain brut et sa loi.**
Notons $B$ le gain brut reçu, avant déduction de la mise. Les données donnent :
$$P(B = 15) = 0{,}1, \qquad P(B = 5) = 0{,}3, \qquad P(B = 0) = 0{,}6.$$
On vérifie : $0{,}1 + 0{,}3 + 0{,}6 = 1$.

**Étape 2 — Calculer l'espérance du gain brut.**
$$E(B) = 15 \times 0{,}1 + 5 \times 0{,}3 + 0 \times 0{,}6 = 1{,}5 + 1{,}5 + 0 = 3.$$

**Étape 3 — Exprimer le gain net et imposer l'équité.**
Le joueur paie la mise $m$, donc son gain net est $G = B - m$. Par linéarité de l'espérance,
$$E(G) = E(B - m) = E(B) - m = 3 - m.$$
Le jeu est équitable lorsque $E(G) = 0$, c'est-à-dire
$$3 - m = 0 \iff m = 3.$$

**Étape 4 — Vérifier.**
Avec $m = 3$, les gains nets possibles sont $12$ (probabilité $0{,}1$), $2$ (probabilité $0{,}3$) et $-3$ (probabilité $0{,}6$). Leur espérance vaut $12 \times 0{,}1 + 2 \times 0{,}3 - 3 \times 0{,}6 = 1{,}2 + 0{,}6 - 1{,}8 = 0$.

> **Conclusion.** Le jeu est équitable pour une mise $m = \boxed{3}$ euros.
`,
  "1re-variables-aleatoires-ex24": r`
**Étape 1 — Rappeler les conditions d'une loi binomiale.**
Une variable $X$ suit une loi binomiale lorsqu'elle compte le nombre de succès dans la répétition de $n$ épreuves identiques et indépendantes, chacune n'ayant que deux issues (succès de probabilité $p$, échec de probabilité $1-p$), avec $n$ fixé à l'avance.

**Étape 2 — Analyser chaque situation.**
- **A.** On lance $10$ fois une pièce équilibrée : les lancers sont identiques et indépendants, chaque lancer donne « face » avec la probabilité $p = \frac{1}{2}$ ou « pile », et $X$ compte les « face ». Donc $X$ suit $\mathcal B\left(10\,;\,\frac{1}{2}\right)$ : c'est une loi binomiale.
- **B.** Les $3$ boules sont tirées simultanément, donc sans remise : les tirages ne sont pas indépendants et la probabilité d'obtenir une boule blanche change d'un tirage à l'autre. Ce n'est pas une répétition d'épreuves identiques et indépendantes : $X$ ne suit pas une loi binomiale (c'est une loi hypergéométrique).
- **C.** On lance le dé jusqu'à obtenir un $6$ : le nombre de lancers n'est pas fixé à l'avance, il est aléatoire. $X$ ne suit pas une loi binomiale (c'est une loi géométrique).
- **D.** Les $4$ prélèvements sont faits avec remise : ils sont identiques et indépendants, chaque pièce est défectueuse avec la probabilité $p = 0{,}05$, et $X$ compte les pièces défectueuses. Donc $X$ suit $\mathcal B(4\,;\,0{,}05)$ : c'est une loi binomiale.
- **E.** Répondre au hasard à chaque question est une expérience à deux issues, la bonne réponse ayant la probabilité $p = \frac{1}{4}$, et les $8$ réponses sont indépendantes. Donc $X$ suit $\mathcal B\left(8\,;\,\frac{1}{4}\right)$ : c'est une loi binomiale.

**Étape 3 — Conclure sur les bonnes propositions.**
Les situations qui donnent une loi binomiale sont A, D et E ; les situations B et C sont à écarter.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On lance $10$ fois une pièce équilibrée et on compte le nombre de “face” obtenus. », la proposition D : « On prélève $4$ pièces avec remise dans un lot dont $5\,\%$ des pièces sont défectueuses et on compte les pièces défectueuses. » et la proposition E : « On répond au hasard à $8$ questions d'un QCM à $4$ choix (une seule bonne réponse par question) et on compte les bonnes réponses. »
`,
  "1re-variables-aleatoires-ex25": r`
**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale $\mathcal B(5\,;\,x)$ : le nombre d'épreuves est $n = 5$ et la probabilité de succès à chaque épreuve est $p = x$, où $x \in ]0\,;\,1[$.

**Étape 2 — Appliquer la formule de la loi binomiale.**
Pour tout entier $k$ compris entre $0$ et $5$ :
$$P(X = k) = \binom{5}{k} x^k (1-x)^{5-k}.$$
Pour $k = 2$ :
$$P(X = 2) = \binom{5}{2} x^2 (1-x)^{5-2} = 10\,x^2(1-x)^3.$$

**Étape 3 — Vérifier le calcul.**
On a $\binom{5}{2} = \frac{5 \times 4}{2} = 10$. Pour $x = \frac{1}{2}$, la formule donne $10 \times \frac{1}{4} \times \frac{1}{8} = \frac{10}{32} = \frac{5}{16}$, ce qui correspond bien à $P(X = 2)$ pour une loi $\mathcal B\left(5\,;\,\frac{1}{2}\right)$.

> **Conclusion.** L'expression demandée est $P(X = 2) = \boxed{10x^2(1-x)^3}$.
`,
  "1re-variables-aleatoires-ex26": r`
**Étape 1 — Modéliser la situation.**
On prélève $500$ composants de façon indépendante (tirages avec remise). Pour chaque composant, on considère comme succès l'issue « le composant est défectueux », de probabilité $p = 0{,}002$, et comme échec l'issue « le composant est conforme », de probabilité $1 - p = 0{,}998$. La variable $X$, nombre de composants défectueux parmi les $500$ prélevés, suit donc la loi binomiale $\mathcal B(500\,;\,0{,}002)$.

**Étape 2 — Passer par l'événement contraire.**
L'événement « au moins un composant est défectueux » est le contraire de « aucun composant n'est défectueux », c'est-à-dire $X = 0$. Donc
$$P(X \ge 1) = 1 - P(X = 0).$$
D'après la formule de la loi binomiale :
$$P(X = 0) = \binom{500}{0} \times 0{,}002^0 \times 0{,}998^{500} = 1 \times 1 \times 0{,}998^{500} = 0{,}998^{500}.$$

**Étape 3 — Calculer et arrondir.**
Le calcul donne $0{,}998^{500} \approx 0{,}367511$, d'où
$$P(X \ge 1) \approx 1 - 0{,}367511 = 0{,}632489.$$
Arrondi à $10^{-3}$, on obtient $0{,}632$.

**Étape 4 — Vérifier l'ordre de grandeur.**
En moyenne, il y a $500 \times 0{,}002 = 1$ composant défectueux par lot de $500$. La probabilité de n'en avoir aucun ($\approx 0{,}368$) est donc proche de celle d'en avoir au moins un ($\approx 0{,}632$) : le résultat est plausible.

> **Conclusion.** La probabilité qu'au moins un composant soit défectueux est $\boxed{0{,}632}$.
`,
  "1re-variables-aleatoires-ex27": r`
**Étape 1 — Rappeler les propriétés de l'espérance et de la variance.**
Pour toute variable aléatoire $X$ et tous réels $a$ et $b$ :
$$E(aX+b) = aE(X) + b, \qquad V(aX+b) = a^2V(X), \qquad \sigma(aX+b) = \lvert a \rvert\,\sigma(X).$$
De plus, la variance est toujours positive ou nulle : $V(X) \ge 0$.

**Étape 2 — Examiner chaque affirmation.**
- **A.** $E(aX+b) = aE(X) + b$ est la propriété de linéarité de l'espérance : c'est vrai.
- **B.** $V(aX+b) = a^2V(X) + b$ est faux : la bonne formule est $V(aX+b) = a^2V(X)$. Le coefficient $a$ est élevé au carré et l'ajout de $b$ ne modifie pas la variance (il décale toutes les valeurs sans changer leur dispersion).
- **C.** Si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$, alors $E(X) = np$ et $V(X) = np(1-p)$ : c'est le résultat du cours, vrai.
- **D.** $\sigma(2X) = 2\sigma(X)$ est vrai, car $\sigma(aX) = \lvert a \rvert\,\sigma(X)$ avec $a = 2$ et $\lvert 2 \rvert = 2$. On vérifie : $V(2X) = 4V(X)$, donc $\sigma(2X) = \sqrt{4V(X)} = 2\sqrt{V(X)} = 2\sigma(X)$ puisque $\sigma(X) \ge 0$.
- **E.** « La variance est toujours strictement positive » est faux : elle peut être nulle. Par exemple, si $X$ est la variable constante égale à $3$, alors $P(X = 3) = 1$, $E(X) = 3$ et $V(X) = (3-3)^2 \times 1 = 0$.

**Étape 3 — Conclure sur les affirmations vraies.**
Les affirmations vraies sont A, C et D ; B et E sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(aX+b)=aE(X)+b$ », la proposition C : « Si $X$ suit la loi binomiale $\mathcal B(n\,;\,p)$, alors $E(X)=np$ et $V(X)=np(1-p)$. » et la proposition D : « $\sigma(2X)=2\sigma(X)$ ».
`,
  "1re-variables-aleatoires-ex28": r`
**Étape 1 — Calculer $E(X)$.**
$X$ suit la loi binomiale $\mathcal B(4\,;\,0{,}5)$, donc
$$E(X) = np = 4 \times 0{,}5 = 2.$$

**Étape 2 — Traduire l'événement $X > E(X)$.**
$X$ prend les valeurs entières $0$, $1$, $2$, $3$ et $4$. L'événement $X > E(X)$ s'écrit donc $X > 2$, c'est-à-dire $X = 3$ ou $X = 4$. Ces deux événements sont incompatibles, d'où
$$P(X > E(X)) = P(X = 3) + P(X = 4).$$

**Étape 3 — Calculer les probabilités.**
Pour $k \in \{0\,;\,1\,;\,2\,;\,3\,;\,4\}$,
$$P(X = k) = \binom{4}{k}\left(\frac{1}{2}\right)^k\left(\frac{1}{2}\right)^{4-k} = \binom{4}{k}\left(\frac{1}{2}\right)^4 = \frac{\binom{4}{k}}{16}.$$
Ainsi
$$P(X = 3) = \frac{\binom{4}{3}}{16} = \frac{4}{16} \qquad\text{et}\qquad P(X = 4) = \frac{\binom{4}{4}}{16} = \frac{1}{16}.$$
D'où
$$P(X > E(X)) = \frac{4}{16} + \frac{1}{16} = \frac{5}{16}.$$

**Étape 4 — Éliminer les autres propositions.**
- **A.** $\frac{5}{16}$ : c'est la valeur obtenue, la proposition correcte.
- **B.** $\frac{3}{8} = \frac{6}{16}$ : c'est $P(X = 2)$, la probabilité d'être exactement égal à l'espérance, et non strictement supérieur.
- **C.** $\frac{1}{2} = \frac{8}{16}$ : cela ne correspond pas à la somme $\frac{5}{16}$ (c'est par exemple $\frac{4+4}{16}$, en ajoutant à tort $P(X = 1)$ à $P(X = 3)$).
- **D.** $\frac{11}{16}$ : c'est $P(X \ge 2) = \frac{6 + 4 + 1}{16}$, où l'on a inclus à tort le cas $X = 2$ (égalité et non supériorité stricte).

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{5}{16}$ ».
`,
  "1re-variables-aleatoires-ex29": r`
**Étape 1 — Décrire l'univers des possibles.**
On lance deux dés cubiques équilibrés : il y a $6 \times 6 = 36$ couples de résultats équiprobables $(d_1\,;\,d_2)$, où $d_1$ et $d_2$ sont des entiers compris entre $1$ et $6$. Notons $S = d_1 + d_2$ la somme obtenue.

**Étape 2 — Calculer $P(S = 7)$.**
La somme vaut $7$ pour les couples $(1\,;\,6)$, $(2\,;\,5)$, $(3\,;\,4)$, $(4\,;\,3)$, $(5\,;\,2)$ et $(6\,;\,1)$, soit $6$ couples favorables. Donc
$$P(S = 7) = \frac{6}{36} = \frac{1}{6}.$$

**Étape 3 — Calculer $P(S = 11)$.**
La somme vaut $11$ pour les seuls couples $(5\,;\,6)$ et $(6\,;\,5)$, soit $2$ couples favorables. Donc
$$P(S = 11) = \frac{2}{36} = \frac{1}{18}.$$
Les événements $\{S = 7\}$ et $\{S = 11\}$ sont incompatibles.

**Étape 4 — Calculer l'espérance du gain brut.**
Notons $B$ le gain brut reçu, avant déduction de la mise. Les gains nuls ne contribuent pas à l'espérance, donc
$$E(B) = 15 \times P(S = 7) + 9 \times P(S = 11) + 0 \times P(S \notin \{7\,;\,11\}) = 15 \times \frac{1}{6} + 9 \times \frac{1}{18} = 2{,}5 + 0{,}5 = 3.$$

**Étape 5 — Déterminer la mise équitable.**
Le gain net est $G = B - m$, donc par linéarité de l'espérance $E(G) = E(B) - m = 3 - m$. Le jeu est équitable lorsque $E(G) = 0$, soit
$$3 - m = 0 \iff m = 3.$$
Ainsi, une mise de $3$ € rend le jeu équitable : en moyenne, le joueur reçoit $3$ € de gain brut pour une mise de $3$ €.

> **Conclusion.** La mise doit être $m = \boxed{3}$ euros pour que le jeu soit équitable.
`,
};
