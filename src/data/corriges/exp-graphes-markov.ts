const r = String.raw;

/**
 * Corrigés détaillés — chapitre `exp-graphes-markov` (Graphes et chaînes de Markov).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "exp-graphes-markov-ex1": r`
**Étape 1 — Comprendre la formule du cours.**
Dans un graphe non orienté, chaque arête relie deux sommets. En additionnant les degrés de tous les sommets, chaque arête est donc comptée deux fois : une fois à chacune de ses extrémités. Ainsi, si le graphe possède $m$ arêtes,
$$\sum_{s} \deg(s) = 2m.$$

**Étape 2 — Calculer la somme des degrés.**
Les cinq degrés donnés sont $3$, $2$, $2$, $1$ et $2$, donc
$$3 + 2 + 2 + 1 + 2 = 10.$$

**Étape 3 — En déduire le nombre d'arêtes et vérifier.**
On a $2m = 10$, d'où $m = \dfrac{10}{2} = 5$. La somme des degrés est bien un nombre pair, ce qui est cohérent avec l'existence d'un tel graphe (par exemple, un graphe où un sommet de degré $3$ est relié à trois sommets, complété par deux arêtes bien choisies).

> **Conclusion.** Le graphe possède $\boxed{5}$ arêtes.
`,
  "exp-graphes-markov-ex2": r`
**Étape 1 — Rappeler la lecture d'une matrice de transition.**
Dans un graphe probabiliste à deux états numérotés $1$ et $2$, la matrice de transition $A$ est une matrice $2 \times 2$ dont le coefficient $a_{ij}$ situé ligne $i$, colonne $j$ est la probabilité de passer de l'état $i$ à l'état $j$ en une étape.

**Étape 2 — Repérer le coefficient demandé.**
Ici
$$A = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}4 & 0{,}6 \end{pmatrix}.$$
Le coefficient de la ligne $2$ et de la colonne $1$ est donc
$$a_{21} = 0{,}4.$$
Il représente la probabilité de passer de l'état $2$ à l'état $1$.

**Étape 3 — Vérifier les conditions d'une matrice de transition.**
Tous les coefficients sont positifs ou nuls et chaque ligne somme à $1$ : $0{,}9 + 0{,}1 = 1$ et $0{,}4 + 0{,}6 = 1$. La matrice $A$ est bien une matrice de transition.

> **Conclusion.** Le coefficient ligne $2$, colonne $1$ vaut $\boxed{0{,}4}$.
`,
  "exp-graphes-markov-ex3": r`
**Étape 1 — Poser le produit matriciel.**
L'état probabiliste $P_0$ est une matrice ligne à deux coefficients, et $A$ est la matrice de transition. L'état après une étape est $P_1 = P_0 A$, soit
$$P_1 = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix} \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}.$$

**Étape 2 — Calculer les deux coefficients.**
Le premier coefficient est le produit de la ligne $P_0$ par la colonne $1$ de $A$ :
$$0{,}5 \times 0{,}8 + 0{,}5 \times 0{,}4 = 0{,}4 + 0{,}2 = 0{,}6.$$
Le second coefficient est le produit de $P_0$ par la colonne $2$ de $A$ :
$$0{,}5 \times 0{,}2 + 0{,}5 \times 0{,}6 = 0{,}1 + 0{,}3 = 0{,}4.$$
Donc $P_1 = (0{,}6\ \ 0{,}4)$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
La somme des coefficients vaut $0{,}6 + 0{,}4 = 1$, ce qui est cohérent pour une loi de probabilité. La proposition A donne bien $(0{,}6\ \ 0{,}4)$ : c'est la bonne.
- B donne $(0{,}4\ \ 0{,}6)$ : c'est l'ordre inversé.
- C donne $(0{,}8\ \ 0{,}2)$ : c'est la première ligne de $A$, pas le produit $P_0A$.
- D redonne $P_0$ : l'état n'aurait pas évolué.

> **Conclusion.** La bonne réponse est la proposition A : « $(0{,}6\ \ 0{,}4)$ ».
`,
  "exp-graphes-markov-ex4": r`
**Étape 1 — Traduire la définition d'état stable.**
Un état probabiliste $P = (p\ \ 1-p)$ est stable pour la matrice de transition $A$ si et seulement si $PA = P$. La première composante du produit $PA$ est le produit de $(p\ \ 1-p)$ par la première colonne de $A$ :
$$p \times 0{,}9 + (1-p) \times 0{,}4.$$

**Étape 2 — Résoudre l'équation.**
L'égalité des premières composantes donne
$$p = 0{,}9p + 0{,}4(1-p) \iff p = 0{,}9p + 0{,}4 - 0{,}4p \iff p = 0{,}5p + 0{,}4 \iff 0{,}5p = 0{,}4 \iff p = \frac{0{,}4}{0{,}5} = 0{,}8.$$
On en déduit $1 - p = 0{,}2$, donc l'état stable est $(0{,}8\ \ 0{,}2)$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
On contrôle la deuxième composante :
$$0{,}8 \times 0{,}1 + 0{,}2 \times 0{,}6 = 0{,}08 + 0{,}12 = 0{,}2 = 1 - p.$$
Donc $PA = P$ : la proposition A est correcte.
- B $(0{,}2\ \ 0{,}8)$ inverse les deux probabilités.
- C $(0{,}9\ \ 0{,}1)$ est la première ligne de $A$, ce n'est pas un état stable.
- D $(0{,}4\ \ 0{,}6)$ est la deuxième ligne de $A$.

> **Conclusion.** La bonne réponse est la proposition A : « $(0{,}8\ \ 0{,}2)$ ».
`,
  "exp-graphes-markov-ex5": r`
**Étape 1 — Calculer $A^2$.**
On a $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. En multipliant $A$ par elle-même :
$$A^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 \times 0 + 1 \times 1 & 0 \times 1 + 1 \times 0 \\ 1 \times 0 + 0 \times 1 & 1 \times 1 + 0 \times 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I.$$

**Étape 2 — En déduire $A^3$.**
Par associativité du produit matriciel,
$$A^3 = A^2 \times A = I \times A = A.$$
Ici $A$ échange les deux états : deux échanges successifs ramènent à l'état de départ, et trois échanges équivalent donc à un seul.

**Étape 3 — Éliminer les autres propositions.**
- A : $A^3 = I$ est faux, c'est $A^2$ qui vaut $I$.
- B : $A^3 = A$, ce qui est vrai.
- C : $A^3 = A^2$ est faux, car $A^2 = I \neq A$.
- D : la matrice nulle est fausse, $A$ n'a aucun coefficient nul.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ ».
`,
  "exp-graphes-markov-ex6": r`
**Étape 1 — Construire le graphe probabiliste et sa matrice.**
Il y a deux états : $1$ et $2$. Depuis $1$, on reste en $1$ avec probabilité $0{,}6$, donc on va en $2$ avec probabilité $1 - 0{,}6 = 0{,}4$. Depuis $2$, on reste en $2$ avec probabilité $0{,}8$, donc on va en $1$ avec probabilité $1 - 0{,}8 = 0{,}2$. La matrice de transition est donc
$$A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}.$$
Chaque ligne somme bien à $1$.

**Étape 2 — Écrire l'état initial.**
Le mobile part de $1$ avec certitude : l'état probabiliste initial est $P_0 = (1\ \ 0)$.

**Étape 3 — Calculer l'état après une étape.**
$$P_1 = P_0 A = (1\ \ 0) \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix} = (1 \times 0{,}6 + 0 \times 0{,}2\ \ ;\ \ 1 \times 0{,}4 + 0 \times 0{,}8) = (0{,}6\ \ 0{,}4).$$
La probabilité d'être en $2$ après une étape est le deuxième coefficient de $P_1$, soit $0{,}4$. On peut aussi le lire directement : c'est le coefficient $(1,2)$ de $A$, c'est-à-dire la probabilité d'aller de $1$ vers $2$.

> **Conclusion.** La probabilité d'être en $2$ après une étape est $\boxed{0{,}4}$.
`,
  "exp-graphes-markov-ex7": r`
**Étape 1 — Compter les arêtes à partir d'un sommet.**
Dans le graphe complet $K_6$, chaque sommet est relié à chacun des $5$ autres sommets. En partant d'un sommet donné, il y a donc $5$ arêtes possibles.

**Étape 2 — Éviter le double comptage.**
Si l'on multiplie par le nombre de sommets, $6 \times 5 = 30$, chaque arête est comptée deux fois : une fois à partir de chacune de ses deux extrémités. Le nombre d'arêtes est donc
$$\frac{6 \times 5}{2} = 15.$$
Plus généralement, $K_n$ possède $\binom{n}{2} = \dfrac{n(n-1)}{2}$ arêtes, ce qui correspond au choix d'une paire non ordonnée de sommets parmi $n$.

**Étape 3 — Vérifier avec les degrés.**
Dans $K_6$, chaque sommet a pour degré $5$. La somme des degrés vaut $6 \times 5 = 30$, et comme elle est égale au double du nombre d'arêtes, le graphe possède bien $\dfrac{30}{2} = 15$ arêtes.

> **Conclusion.** Le graphe complet $K_6$ possède $\boxed{15}$ arêtes.
`,
  "exp-graphes-markov-ex8": r`
**Étape 1 — Identifier les données.**
La matrice de transition est
$$P = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix},$$
et l'état probabiliste initial, écrit en ligne, est $P_0 = (0{,}5\ \ 0{,}5)$. On cherche la probabilité d'être en $A$ après une étape, c'est-à-dire la première composante de $P_1 = P_0 P$.

**Étape 2 — Calculer $P_1 = P_0 P$.**
La première composante est le produit de $P_0$ par la première colonne de $P$ :
$$0{,}5 \times 0{,}8 + 0{,}5 \times 0{,}3 = 0{,}4 + 0{,}15 = 0{,}55.$$
La deuxième composante est le produit de $P_0$ par la deuxième colonne de $P$ :
$$0{,}5 \times 0{,}2 + 0{,}5 \times 0{,}7 = 0{,}1 + 0{,}35 = 0{,}45.$$
Ainsi $P_1 = (0{,}55\ \ 0{,}45)$.

**Étape 3 — Vérifier.**
Les deux coefficients sont positifs et $0{,}55 + 0{,}45 = 1$ : $P_1$ est bien un état probabiliste. La probabilité d'être en $A$ après une étape est donc $0{,}55$.

> **Conclusion.** La probabilité d'être en $A$ après une étape est $\boxed{0{,}55}$.
`,
  "exp-graphes-markov-ex9": r`
**Étape 1 — Écrire l'état stable.**
Un état probabiliste à deux états s'écrit $\pi = (a\ \ 1-a)$ avec $0 \le a \le 1$, où $a$ est la probabilité de $A$. Il est stable si et seulement si $\pi P = \pi$.

**Étape 2 — Traduire $\pi P = \pi$ sur la première composante.**
La première composante de $\pi P$ est $a \times 0{,}9 + (1-a) \times 0{,}2$, donc
$$a = 0{,}9a + 0{,}2(1-a) \iff a = 0{,}9a + 0{,}2 - 0{,}2a \iff a = 0{,}7a + 0{,}2 \iff 0{,}3a = 0{,}2 \iff a = \frac{0{,}2}{0{,}3} = \frac{2}{3}.$$
Ainsi $\pi = \left(\dfrac{2}{3}\ \ \dfrac{1}{3}\right)$.

**Étape 3 — Vérifier et arrondir.**
Contrôlons la deuxième composante : $\dfrac{2}{3} \times 0{,}1 + \dfrac{1}{3} \times 0{,}8 = \dfrac{0{,}2 + 0{,}8}{3} = \dfrac{1}{3}$, ce qui redonne bien $1 - a$. L'état stable est donc exact. La probabilité de $A$ vaut $\dfrac{2}{3} \approx 0{,}667$ (valeur arrondie à $10^{-3}$).

> **Conclusion.** Dans l'état stable, la probabilité de $A$ vaut $\boxed{0{,}667}$ (plus précisément $\frac{2}{3}$).
`,
  "exp-graphes-markov-ex10": r`
**Étape 1 — Interpréter « de $A$ à $A$ en deux étapes ».**
Le coefficient $(i,j)$ de $P^2$ donne la probabilité d'aller de l'état $i$ à l'état $j$ en deux étapes. La probabilité cherchée est donc le coefficient $(1,1)$ de $P^2$, où
$$P = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}.$$

**Étape 2 — Calculer $(P^2)_{11}$.**
Par la formule du produit matriciel,
$$(P^2)_{11} = p_{11}p_{11} + p_{12}p_{21} = 0{,}8 \times 0{,}8 + 0{,}2 \times 0{,}3 = 0{,}64 + 0{,}06 = 0{,}70.$$

**Étape 3 — Retrouver le résultat par les chemins.**
Pour aller de $A$ à $A$ en deux étapes, deux scénarios disjoints sont possibles :
- $A \to A \to A$, de probabilité $0{,}8 \times 0{,}8 = 0{,}64$ ;
- $A \to B \to A$, de probabilité $0{,}2 \times 0{,}3 = 0{,}06$.
La formule des probabilités totales donne $0{,}64 + 0{,}06 = 0{,}70$.

> **Conclusion.** La probabilité de passer de $A$ à $A$ en exactement deux étapes est $\boxed{0{,}7}$.
`,
  "exp-graphes-markov-ex11": r`
**Étape 1 — Décrire le graphe en étoile.**
Le graphe possède $4$ sommets : le centre $C$ et $3$ feuilles. Le centre est relié aux $3$ feuilles, donc $\deg(C) = 3$. Chaque feuille n'est reliée qu'au centre, donc chaque feuille a pour degré $1$.

**Étape 2 — Utiliser la propriété de la marche aléatoire.**
Pour une marche aléatoire sur un graphe non orienté connexe où l'on choisit uniformément un voisin, la probabilité stationnaire d'un sommet est proportionnelle à son degré :
$$\pi(v) = \frac{\deg(v)}{\sum_{w} \deg(w)}.$$
La somme des degrés vaut $3 + 1 + 1 + 1 = 6$, donc
$$\pi(C) = \frac{3}{6} = \frac{1}{2} = 0{,}5.$$

**Étape 3 — Vérifier par le calcul direct.**
Notons $c$ la probabilité stationnaire du centre et $L$ la probabilité stationnaire globale des feuilles. Depuis le centre, on va toujours vers une feuille (probabilité $1$), et depuis une feuille on retourne toujours au centre (probabilité $1$). À l'équilibre, on a donc $L = c$. La condition de somme donne $c + L = 1$, soit $2c = 1$ et $c = \dfrac{1}{2}$. On retrouve bien $\pi(C) = 0{,}5$.

> **Conclusion.** La probabilité stationnaire d'être au centre $C$ est $\boxed{0{,}5}$.
`,
  "exp-graphes-markov-ex12": r`
**Étape 1 — Rappeler la condition.**
Une matrice est une matrice de transition d'une chaîne de Markov si et seulement si tous ses coefficients sont positifs ou nuls et si la somme des coefficients de chaque ligne vaut exactement $1$.

**Étape 2 — Tester chaque proposition.**
- A : $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}7 \end{pmatrix}$. La première ligne somme à $0{,}5 + 0{,}5 = 1$, mais la deuxième somme à $0{,}2 + 0{,}7 = 0{,}9 \neq 1$. Ce n'est pas une matrice de transition.
- B : $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Les coefficients sont positifs et $0{,}5 + 0{,}5 = 1$, $0{,}3 + 0{,}7 = 1$. Cette matrice convient.
- C : $\begin{pmatrix} 1{,}2 & -0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. Elle contient un coefficient négatif, $-0{,}2$ : ce n'est pas une matrice de transition.
- D : $\begin{pmatrix} 0{,}6 & 0{,}5 \\ 0{,}4 & 0{,}5 \end{pmatrix}$. La première ligne somme à $0{,}6 + 0{,}5 = 1{,}1 \neq 1$. Ce n'est pas une matrice de transition.

**Étape 3 — Conclure.**
Une seule matrice vérifie les deux conditions : celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ ».
`,
  "exp-graphes-markov-ex13": r`
**Question 1 — Écrire le système vérifié par la distribution stationnaire.**

**Étape 1 — Traduire $\pi P = \pi$.**
Pour la matrice ligne $\pi = (\pi_A\ \ \pi_B)$, la première composante de $\pi P$ est $\pi_A \times 0{,}8 + \pi_B \times 0{,}4$ et la seconde est $\pi_A \times 0{,}2 + \pi_B \times 0{,}6$. L'égalité $\pi P = \pi$ donne donc
$$\begin{cases} 0{,}8\pi_A + 0{,}4\pi_B = \pi_A \\ 0{,}2\pi_A + 0{,}6\pi_B = \pi_B. \end{cases}$$

**Étape 2 — Ajouter la condition de somme.**
Comme $\pi$ est une distribution de probabilité, on impose aussi $\pi_A + \pi_B = 1$. Le système cherché est donc
$$\begin{cases} 0{,}8\pi_A + 0{,}4\pi_B = \pi_A \\ 0{,}2\pi_A + 0{,}6\pi_B = \pi_B \\ \pi_A + \pi_B = 1. \end{cases}$$
Les deux premières équations sont en fait équivalentes : la première s'écrit $0{,}2\pi_A = 0{,}4\pi_B$ et la seconde aussi, car la somme de chaque ligne de $P$ vaut $1$.

**Question 2 — Résoudre le système.**

**Étape 1 — Exprimer $\pi_A$ en fonction de $\pi_B$.**
De $0{,}8\pi_A + 0{,}4\pi_B = \pi_A$ on tire
$$0{,}4\pi_B = \pi_A - 0{,}8\pi_A = 0{,}2\pi_A, \qquad\text{donc}\qquad \pi_A = \frac{0{,}4}{0{,}2}\pi_B = 2\pi_B.$$

**Étape 2 — Utiliser $\pi_A + \pi_B = 1$.**
En remplaçant $\pi_A$ par $2\pi_B$ :
$$2\pi_B + \pi_B = 1 \iff 3\pi_B = 1 \iff \pi_B = \frac{1}{3},$$
puis $\pi_A = 2\pi_B = \dfrac{2}{3}$.

**Étape 3 — Vérifier.**
On contrôle $\pi P = \pi$ : $\dfrac{2}{3} \times 0{,}8 + \dfrac{1}{3} \times 0{,}4 = \dfrac{1{,}6 + 0{,}4}{3} = \dfrac{2}{3} = \pi_A$ et $\dfrac{2}{3} \times 0{,}2 + \dfrac{1}{3} \times 0{,}6 = \dfrac{0{,}4 + 0{,}6}{3} = \dfrac{1}{3} = \pi_B$. La distribution stationnaire est donc $\pi = \left(\dfrac{2}{3}\ ;\ \dfrac{1}{3}\right)$.

**Question 3 — Calculer $P^2$ et comparer sa première ligne à $\pi$.**

**Étape 1 — Calculer $P^2$.**
$$P^2 = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix} \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix} = \begin{pmatrix} 0{,}8 \times 0{,}8 + 0{,}2 \times 0{,}4 & 0{,}8 \times 0{,}2 + 0{,}2 \times 0{,}6 \\ 0{,}4 \times 0{,}8 + 0{,}6 \times 0{,}4 & 0{,}4 \times 0{,}2 + 0{,}6 \times 0{,}6 \end{pmatrix} = \begin{pmatrix} 0{,}72 & 0{,}28 \\ 0{,}56 & 0{,}44 \end{pmatrix}.$$

**Étape 2 — Comparer les écarts à $\pi$.**
La première ligne de $P$ est $(0{,}8\ ;\ 0{,}2)$, celle de $P^2$ est $(0{,}72\ ;\ 0{,}28)$, et $\pi = \left(\dfrac{2}{3}\ ;\ \dfrac{1}{3}\right)$. Pour la première composante :
$$\left|0{,}8 - \frac{2}{3}\right| = \left|\frac{12}{15} - \frac{10}{15}\right| = \frac{2}{15} \qquad\text{et}\qquad \left|0{,}72 - \frac{2}{3}\right| = \left|\frac{18}{25} - \frac{2}{3}\right| = \frac{54 - 50}{75} = \frac{4}{75}.$$
Pour la seconde composante :
$$\left|0{,}2 - \frac{1}{3}\right| = \left|\frac{1}{5} - \frac{1}{3}\right| = \frac{2}{15} \qquad\text{et}\qquad \left|0{,}28 - \frac{1}{3}\right| = \left|\frac{7}{25} - \frac{1}{3}\right| = \frac{25 - 21}{75} = \frac{4}{75}.$$
Or $\dfrac{4}{75} \approx 0{,}053$ et $\dfrac{2}{15} = \dfrac{10}{75} \approx 0{,}133$ : la première ligne de $P^2$ est plus proche de $\pi$ que celle de $P$. On observe le début de la convergence vers l'état stable.

**Question 4 — Donner la valeur exacte de $\pi_A$.**

**Étape 1 — Conclure.**
D'après la question 2, $\pi_A = \dfrac{2}{3}$, et la question 3 confirme la convergence vers cet état stable. La valeur exacte est $\dfrac{2}{3}$, dont l'arrondi à $10^{-3}$ est $0{,}667$.

> **Conclusion.** La valeur exacte de $\pi_A$ est $\boxed{\dfrac{2}{3} \approx 0{,}667}$.
`,
  "exp-graphes-markov-ex14": r`
**Question 1 — Donner $M$, calculer $M^2$ et interpréter $(M^2)_{1,1}$.**

**Étape 1 — Écrire la matrice d'adjacence.**
Les sommets $1,2,3,4$ sont disposés en cycle : $1$ est relié à $2$ et $4$, $2$ à $1$ et $3$, $3$ à $2$ et $4$, $4$ à $3$ et $1$. Le coefficient $m_{ij}$ vaut $1$ si $i$ et $j$ sont reliés, $0$ sinon (et $m_{ii} = 0$, le graphe étant simple). Ainsi
$$M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $M^2$.**
En utilisant $(M^2)_{ij} = \sum_{k=1}^{4} m_{ik}m_{kj}$ :
$$M^2 = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}.$$
Par exemple, $(M^2)_{1,1} = 0 \times 0 + 1 \times 1 + 0 \times 0 + 1 \times 1 = 2$.

**Étape 3 — Interpréter $(M^2)_{1,1}$.**
Le coefficient $(M^2)_{1,1}$ compte les chemins de longueur $2$ partant du sommet $1$ et revenant au sommet $1$. Ici il y en a $2$ : $1 \to 2 \to 1$ et $1 \to 4 \to 1$.

**Question 2 — Montrer qu'il y a $8$ promenades de longueur $4$ qui reviennent en $1$.**

**Étape 1 — Dénombrer toutes les promenades.**
Depuis n'importe quel sommet du cycle, il y a exactement $2$ choix (les deux voisins). Une promenade de longueur $4$ partant de $1$ correspond donc à une suite de $4$ choix, chacun valant $+1$ (sens $1 \to 2 \to 3 \to 4 \to 1$) ou $-1$ (sens inverse). Il y a donc $2^4 = 16$ promenades possibles, toutes équiprobables.

**Étape 2 — Caractériser le retour en $1$.**
En numérotant les sommets modulo $4$, la position finale est $1$ si et seulement si la somme $S$ des $4$ pas est congrue à $0$ modulo $4$. Or $S$ est un entier compris entre $-4$ et $4$, de même parité que $4$ : $S \in \{-4\,;\,-2\,;\,0\,;\,2\,;\,4\}$. Les valeurs divisibles par $4$ sont $-4$, $0$ et $4$.

**Étape 3 — Compter les suites favorables.**
- $S = 4$ : les quatre pas valent $+1$, soit $1$ suite.
- $S = -4$ : les quatre pas valent $-1$, soit $1$ suite.
- $S = 0$ : il faut exactement deux $+1$ et deux $-1$ ; le nombre de suites est $\binom{4}{2} = 6$.
Les valeurs $S = 2$ et $S = -2$ ne conviennent pas. Au total, $1 + 1 + 6 = 8$ promenades reviennent en $1$, sur les $16$ possibles.

**Question 3 — En déduire la probabilité de retour après $4$ étapes.**

**Étape 1 — Calculer le quotient.**
Les $16$ promenades étant équiprobables (chaque pas vaut $+1$ ou $-1$ avec probabilité $\frac{1}{2}$), la probabilité cherchée est
$$\frac{\text{nombre de promenades favorables}}{\text{nombre total de promenades}} = \frac{8}{16} = \frac{1}{2}.$$

**Question 4 — Donner la valeur de cette probabilité.**

**Étape 1 — Conclure.**
La probabilité que le mobile soit revenu au sommet $1$ après $4$ étapes vaut $\dfrac{1}{2} = 0{,}5$.

> **Conclusion.** La probabilité de retour au sommet $1$ après $4$ étapes est $\boxed{0{,}5}$.
`,
  "exp-graphes-markov-ex15": r`
**Étape 1 — Rappeler la formule de la somme des degrés.**
Dans un graphe non orienté, chaque arête possède deux extrémités. En additionnant les degrés de tous les sommets, chaque arête est donc comptée exactement deux fois. Si le graphe possède $E$ arêtes, alors
$$\sum_{s} \deg(s) = 2E.$$

**Étape 2 — Calculer la somme des degrés.**
Les six sommets ont pour degrés $3$, $3$, $3$, $3$, $2$ et $2$, donc
$$3 + 3 + 3 + 3 + 2 + 2 = 4 \times 3 + 2 \times 2 = 12 + 4 = 16.$$

**Étape 3 — En déduire le nombre d'arêtes.**
On a $2E = 16$, donc $E = \dfrac{16}{2} = 8$. La proposition C est la bonne.

**Étape 4 — Éliminer les autres propositions et vérifier.**
- A ($16$) est la somme des degrés : c'est un oubli de la division par $2$.
- B ($10$) et D ($7$) ne correspondent à aucun calcul cohérent.
- Un tel graphe existe bien : prenons deux triangles $1$-$2$-$3$ et $4$-$5$-$6$ reliés par les arêtes $1$-$4$, $2$-$5$, $3$-$6$ ; chaque sommet est alors de degré $3$. En supprimant l'arête $3$-$6$, les sommets $3$ et $6$ passent au degré $2$ tandis que les quatre autres restent de degré $3$ : on obtient exactement les degrés $3,3,3,3,2,2$.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».
`,
  "exp-graphes-markov-ex16": r`
**Étape 1 — Rappeler la définition de la matrice d'adjacence.**
Pour un graphe orienté à $5$ sommets numérotés $1, \dots, 5$, la matrice d'adjacence $M$ est une matrice $5 \times 5$ telle que le coefficient $m_{ij}$ est le nombre d'arcs qui partent du sommet $i$ et arrivent au sommet $j$.

**Étape 2 — Relier la somme des coefficients au nombre d'arcs.**
Comme il n'y a pas d'arcs multiples, chaque arc $i \to j$ contribue pour exactement $1$ au coefficient $m_{ij}$. En sommant tous les coefficients de la matrice, on additionne donc $1$ pour chaque arc, une seule fois. La somme de tous les coefficients de $M$ est donc égale au nombre total d'arcs du graphe :
$$\sum_{i=1}^{5} \sum_{j=1}^{5} m_{ij} = 12.$$

**Étape 3 — Vérifier que le nombre de sommets n'intervient pas.**
Le nombre de sommets, $5$, fixe seulement la taille de la matrice ; ce qui compte est le nombre d'arcs. La somme des coefficients de la ligne $i$ donne le nombre d'arcs sortant du sommet $i$, et la somme de ces cinq nombres vaut le nombre total d'arcs, soit $12$.

> **Conclusion.** La somme de tous les coefficients de la matrice d'adjacence vaut $\boxed{12}$.
`,
  "exp-graphes-markov-ex17": r`
**Étape 1 — Lire la matrice de transition.**
La matrice est
$$P = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}25 & 0{,}75 \end{pmatrix}.$$
Le coefficient $p_{ij}$ situé ligne $i$, colonne $j$ est la probabilité de passer de l'état $i$ à l'état $j$ en une étape, c'est-à-dire la probabilité d'aller en $j$ sachant qu'on est en $i$.

**Étape 2 — Repérer le coefficient demandé.**
Rester dans l'état $2$ sachant qu'on est dans l'état $2$ est la probabilité d'aller de $2$ vers $2$. Elle se lit à la ligne $2$ et à la colonne $2$ :
$$p_{22} = 0{,}75.$$

**Étape 3 — Vérifier.**
La deuxième ligne est bien une loi de probabilité : $0{,}25 + 0{,}75 = 1$ (et la première aussi : $0{,}7 + 0{,}3 = 1$). La probabilité demandée est donc $0{,}75$.

> **Conclusion.** La probabilité de rester dans l'état $2$ sachant qu'on y est vaut $\boxed{0{,}75}$.
`,
  "exp-graphes-markov-ex18": r`
**Étape 1 — Calculer l'état probabiliste après une étape.**
On a $P_0 = (1\ \ 0)$, donc
$$P_1 = P_0 A = (1\ \ 0) \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix} = (0{,}6\ \ 0{,}4).$$
C'est logique : partant de l'état $1$, la probabilité d'être en $2$ après un pas est $0{,}4$.

**Étape 2 — Calculer l'état après deux étapes.**
$$P_2 = P_1 A = (0{,}6\ \ 0{,}4) \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}.$$
Première composante : $0{,}6 \times 0{,}6 + 0{,}4 \times 0{,}3 = 0{,}36 + 0{,}12 = 0{,}48$.
Deuxième composante : $0{,}6 \times 0{,}4 + 0{,}4 \times 0{,}7 = 0{,}24 + 0{,}28 = 0{,}52$.
Ainsi $P_2 = (0{,}48\ \ 0{,}52)$ : la probabilité d'être dans l'état $2$ après deux étapes est $0{,}52$.

**Étape 3 — Retrouver le résultat avec $A^2$ et éliminer les autres propositions.**
On peut vérifier que
$$A^2 = \begin{pmatrix} 0{,}48 & 0{,}52 \\ 0{,}39 & 0{,}61 \end{pmatrix},$$
et le coefficient $(1,2)$ donne bien la probabilité de passer de $1$ à $2$ en deux étapes, soit $0{,}52$. La proposition B est correcte.
- A ($0{,}4$) est la probabilité d'être en $2$ après une seule étape.
- C ($0{,}61$) est le coefficient $(2,2)$ de $A^2$, soit la probabilité de rester en $2$ en deux étapes.
- D ($0{,}48$) est la probabilité d'être en $1$ après deux étapes.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}52$ ».
`,
  "exp-graphes-markov-ex19": r`
**Étape 1 — Examiner la proposition A.**
Dans un graphe non orienté, chaque arête a deux extrémités et est donc comptée deux fois dans la somme des degrés. La proposition A est vraie : la somme des degrés de tous les sommets est égale au double du nombre d'arêtes.

**Étape 2 — Examiner la proposition B.**
Dans la matrice de transition d'une chaîne de Markov, la ligne $i$ regroupe les probabilités de tous les états accessibles depuis l'état $i$ en une étape : ces probabilités sont positives ou nulles et leur somme vaut $1$. La proposition B est vraie.

**Étape 3 — Examiner la proposition C.**
L'état probabiliste est une matrice ligne et on le multiplie à droite par la matrice de transition : $P_{n+1} = P_n A$. Par récurrence, $P_n = P_0 A^n$ et non $A^n P_0$. De plus, le produit $A^n P_0$ n'a pas de sens en général (matrice $2 \times 2$ fois matrice $1 \times 2$). La proposition C est fausse.

**Étape 4 — Examiner la proposition D.**
Si $M$ est la matrice d'adjacence d'un graphe orienté, le coefficient $(M^2)_{ij}$ vaut $\sum_k m_{ik}m_{kj}$. Le terme $m_{ik}m_{kj}$ compte les chemins $i \to k \to j$, et la somme sur $k$ compte donc tous les chemins de longueur $2$ du sommet $i$ vers le sommet $j$. La proposition D est vraie.

**Étape 5 — Examiner la proposition E.**
Toute chaîne de Markov n'a pas un unique état stable. Par exemple, avec la matrice de transition $A = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, tout état probabiliste $(p\ \ 1-p)$ vérifie $(p\ \ 1-p)A = (p\ \ 1-p)$ : il y a une infinité d'états stables. La proposition E est fausse.

> **Conclusion.** Les propositions vraies sont la proposition A : « Dans un graphe non orienté, la somme des degrés de tous les sommets est égale au double du nombre d'arêtes. », la proposition B : « Dans la matrice de transition d'une chaîne de Markov, la somme des coefficients de chaque ligne vaut $1$. » et la proposition D : « Si $M$ est la matrice d'adjacence d'un graphe orienté, le coefficient $(M^2)_{ij}$ est le nombre de chemins de longueur $2$ allant du sommet $i$ vers le sommet $j$. »
`,
  "exp-graphes-markov-ex20": r`
**Étape 1 — Relier le nombre de chemins à la matrice d'adjacence.**
Le coefficient $(M^2)_{ij}$ de la matrice $M^2$ donne le nombre de chemins de longueur $2$ allant du sommet $i$ au sommet $j$. On cherche donc $(M^2)_{11}$ avec
$$M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $(M^2)_{11}$.**
Par définition du produit matriciel,
$$(M^2)_{11} = m_{11}m_{11} + m_{12}m_{21} + m_{13}m_{31} = 0 \times 0 + 1 \times 1 + 1 \times 1 = 0 + 1 + 1 = 2.$$

**Étape 3 — Vérifier en explicitant les chemins.**
Un chemin de longueur $2$ de $1$ vers $1$ passe par un sommet intermédiaire $k \in \{1,2,3\}$. Le sommet $1$ ne porte pas de boucle, donc $k \neq 1$. Il reste $k = 2$ et $k = 3$, ce qui donne les deux chemins $1 \to 2 \to 1$ et $1 \to 3 \to 1$. On peut aussi calculer toute la matrice $M^2 = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, dont le coefficient $(1,1)$ vaut bien $2$.

> **Conclusion.** Il y a $\boxed{2}$ chemins de longueur $2$ allant du sommet $1$ au sommet $1$.
`,
  "exp-graphes-markov-ex21": r`
**Étape 1 — Écrire la distribution stationnaire.**
Une distribution stationnaire à deux états s'écrit $\pi = (\pi_1\ \ \pi_2) = (p\ \ 1-p)$ avec $0 \le p \le 1$. Elle vérifie $\pi A = \pi$, où
$$A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}.$$

**Étape 2 — Traduire $\pi A = \pi$ sur la première composante.**
La première composante de $\pi A$ vaut
$$p \times 0{,}5 + (1-p) \times 0{,}2 = 0{,}5p + 0{,}2 - 0{,}2p = 0{,}3p + 0{,}2.$$
L'égalité avec $\pi_1 = p$ donne
$$0{,}3p + 0{,}2 = p \iff 0{,}2 = 0{,}7p \iff p = \frac{0{,}2}{0{,}7} = \frac{2}{7}.$$
Donc $\pi_1 = \dfrac{2}{7}$ et $\pi_2 = 1 - \dfrac{2}{7} = \dfrac{5}{7}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
La deuxième composante de $\pi A$ vaut $\dfrac{2}{7} \times 0{,}5 + \dfrac{5}{7} \times 0{,}8 = \dfrac{1}{7} + \dfrac{4}{7} = \dfrac{5}{7} = \pi_2$ : la distribution $\left(\dfrac{2}{7}\ \ \dfrac{5}{7}\right)$ est bien stationnaire.
- A $\left(\dfrac{5}{7}\ \ \dfrac{2}{7}\right)$ inverse les deux probabilités : elle ne convient pas.
- B $\left(\dfrac{1}{2}\ \ \dfrac{1}{2}\right)$ donnerait $\left(\dfrac{1}{2}\ \ \dfrac{1}{2}\right)A = (0{,}35\ \ 0{,}65) \neq \left(\dfrac{1}{2}\ \ \dfrac{1}{2}\right)$.
- D $\left(\dfrac{1}{5}\ \ \dfrac{4}{5}\right)$ donnerait $\left(\dfrac{1}{5}\ \ \dfrac{4}{5}\right)A = (0{,}26\ \ 0{,}74) \neq \left(\dfrac{1}{5}\ \ \dfrac{4}{5}\right)$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left(\frac27\ \ \frac57\right)$ ».
`,
  "exp-graphes-markov-ex22": r`
**Étape 1 — Rappeler la notion de composante connexe.**
Dans un graphe non orienté, deux sommets appartiennent à la même composante connexe s'il existe une chaîne qui les relie. Un sommet isolé (de degré $0$) forme à lui seul une composante connexe.

**Étape 2 — Regrouper les sommets reliés.**
Le graphe a pour sommets $1,2,3,4,5,6$ et pour arêtes $1$-$2$, $2$-$3$ et $4$-$5$.
- Les sommets $1$, $2$ et $3$ sont reliés par la chaîne $1$-$2$-$3$ : ils forment ensemble une première composante connexe.
- Les sommets $4$ et $5$ sont reliés par l'arête $4$-$5$ : ils forment une deuxième composante connexe.
- Le sommet $6$ n'apparaît dans aucune arête : il est isolé et forme une troisième composante connexe.

**Étape 3 — Conclure.**
On a donc trois composantes connexes : $\{1,2,3\}$, $\{4,5\}$ et $\{6\}$. Le graphe n'est pas connexe.

> **Conclusion.** Le graphe possède $\boxed{3}$ composantes connexes.
`,
  "exp-graphes-markov-ex23": r`
**Étape 1 — Choisir une méthode.**
On peut soit calculer $A^2$ puis $P_2 = P_0 A^2$, soit calculer successivement $P_1 = P_0 A$ puis $P_2 = P_1 A$. Faisons les deux pour contrôler le résultat.

**Étape 2 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix} \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix} = \begin{pmatrix} 0{,}49 + 0{,}12 & 0{,}21 + 0{,}18 \\ 0{,}28 + 0{,}24 & 0{,}12 + 0{,}36 \end{pmatrix} = \begin{pmatrix} 0{,}61 & 0{,}39 \\ 0{,}52 & 0{,}48 \end{pmatrix}.$$

**Étape 3 — Calculer $P_2 = P_0 A^2$.**
$$P_2 = (0{,}2\ \ 0{,}8) \begin{pmatrix} 0{,}61 & 0{,}39 \\ 0{,}52 & 0{,}48 \end{pmatrix} = (0{,}2 \times 0{,}61 + 0{,}8 \times 0{,}52\ \ ;\ \ 0{,}2 \times 0{,}39 + 0{,}8 \times 0{,}48).$$
Soit $P_2 = (0{,}122 + 0{,}416\ \ ;\ \ 0{,}078 + 0{,}384) = (0{,}538\ \ 0{,}462)$. La probabilité d'être dans l'état $1$ après deux transitions est donc $0{,}538$.

**Étape 4 — Vérifier pas à pas.**
$$P_1 = P_0 A = (0{,}2 \times 0{,}7 + 0{,}8 \times 0{,}4\ \ ;\ \ 0{,}2 \times 0{,}3 + 0{,}8 \times 0{,}6) = (0{,}46\ \ 0{,}54).$$
Puis la première composante de $P_1 A$ vaut $0{,}46 \times 0{,}7 + 0{,}54 \times 0{,}4 = 0{,}322 + 0{,}216 = 0{,}538$. On retrouve bien $0{,}538$.

> **Conclusion.** La probabilité d'être dans l'état $1$ après deux transitions est $\boxed{0{,}538}$.
`,
  "exp-graphes-markov-ex24": r`
**Étape 1 — Examiner l'affirmation A.**
Si $A$ est une matrice de transition, ses coefficients sont positifs ou nuls et chaque ligne somme à $1$. Les coefficients de $A^2$ sont des sommes de produits de coefficients positifs ou nuls, donc positifs ou nuls. Pour la ligne $i$ :
$$\sum_j (A^2)_{ij} = \sum_j \sum_k a_{ik}a_{kj} = \sum_k a_{ik} \left(\sum_j a_{kj}\right) = \sum_k a_{ik} \times 1 = 1.$$
Donc $A^2$ est une matrice de transition : l'affirmation A est vraie.

**Étape 2 — Examiner l'affirmation B.**
Si $A$ n'a aucun coefficient nul, alors tous ses coefficients sont strictement positifs. Le coefficient $(A^2)_{ij} = a_{i1}a_{1j} + a_{i2}a_{2j}$ est alors une somme de produits strictement positifs, donc strictement positif : $A^2$ aussi n'a aucun zéro. Le cours assure qu'une matrice de transition dont une puissance n'a aucun coefficient nul est convergente : la suite $(P_n)$ converge vers l'état stable, quel que soit l'état initial $P_0$. L'affirmation B est vraie.

**Étape 3 — Examiner l'affirmation C.**
Par définition, l'état probabiliste évolue par $P_{n+1} = P_n A$ : c'est la multiplication à droite par la matrice de transition. L'affirmation C est vraie.

**Étape 4 — Examiner l'affirmation D.**
L'état stable $\pi$, écrit en ligne, vérifie $\pi A = \pi$. L'écriture $A\pi = \pi$ correspondrait à une matrice colonne et n'est pas la bonne relation. L'affirmation D est fausse.

**Étape 5 — Examiner l'affirmation E.**
Le coefficient $m_{ij}$ de la matrice d'adjacence compte les arcs, c'est-à-dire les chemins de longueur $1$, du sommet $i$ vers le sommet $j$. Les chemins de longueur $2$ sont comptés par le coefficient $(M^2)_{ij}$. L'affirmation E est fausse.

> **Conclusion.** Les affirmations vraies sont la proposition A : « Si $A$ est une matrice de transition, alors $A^2$ est aussi une matrice de transition. », la proposition B : « Si une matrice de transition $A$ de taille $2\times2$ n'a aucun coefficient nul, alors la suite des états probabilistes $(P_n)$ converge vers l'état stable quel que soit l'état initial $P_0$. » et la proposition C : « Pour une chaîne de Markov d'état probabiliste $P_n$ et de matrice de transition $A$, on a $P_{n+1}=P_nA$. »
`,
  "exp-graphes-markov-ex25": r`
**Étape 1 — Poser l'état stable.**
Soit $\pi = (a\ \ b\ \ c)$ avec $a + b + c = 1$. La condition d'état stable est $\pi A = \pi$, ce qui donne, composante par composante :
$$\begin{cases} 0{,}4a + 0{,}2b + 0{,}1c = a \\ 0{,}4a + 0{,}5b + 0{,}3c = b \\ 0{,}2a + 0{,}3b + 0{,}6c = c. \end{cases}$$

**Étape 2 — Exprimer $c$ puis $b$ en fonction de $a$.**
La première équation donne
$$0{,}2b + 0{,}1c = a - 0{,}4a = 0{,}6a.$$
En multipliant par $10$ : $2b + c = 6a$, d'où $c = 6a - 2b$.
La deuxième équation donne $0{,}4a - 0{,}5b + 0{,}3c = 0$, soit, après multiplication par $10$ : $4a - 5b + 3c = 0$. En remplaçant $c$ par $6a - 2b$ :
$$4a - 5b + 3(6a - 2b) = 0 \iff 4a - 5b + 18a - 6b = 0 \iff 22a = 11b \iff b = 2a.$$
Alors $c = 6a - 2(2a) = 2a$.

**Étape 3 — Utiliser la somme des probabilités.**
$$a + b + c = a + 2a + 2a = 5a = 1 \iff a = \frac{1}{5} = 0{,}2.$$
Ainsi $b = 0{,}4$, $c = 0{,}4$, et $\pi = (0{,}2\ \ 0{,}4\ \ 0{,}4)$.

**Étape 4 — Vérifier.**
On contrôle les trois composantes de $\pi A$ :
- $0{,}4 \times 0{,}2 + 0{,}2 \times 0{,}4 + 0{,}1 \times 0{,}4 = 0{,}08 + 0{,}08 + 0{,}04 = 0{,}2$ ;
- $0{,}4 \times 0{,}2 + 0{,}5 \times 0{,}4 + 0{,}3 \times 0{,}4 = 0{,}08 + 0{,}20 + 0{,}12 = 0{,}4$ ;
- $0{,}2 \times 0{,}2 + 0{,}3 \times 0{,}4 + 0{,}6 \times 0{,}4 = 0{,}04 + 0{,}12 + 0{,}24 = 0{,}4$.
On retrouve bien $\pi$. La probabilité de l'état $1$ est donc $a = 0{,}2$.

> **Conclusion.** Dans l'état stable, la probabilité de l'état $1$ est $\boxed{0{,}2}$.
`,
  "exp-graphes-markov-ex26": r`
**Étape 1 — Relier les chemins de longueur $4$ à $M^4$.**
Le coefficient $(M^4)_{ij}$ de la matrice $M^4$ est le nombre de chemins de longueur $4$ allant du sommet $i$ au sommet $j$. On cherche donc $(M^4)_{22}$, avec
$$M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $M^2$.**
$$M^2 = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 1 & 0 & 1 \end{pmatrix}.$$
Par exemple, le coefficient $(1,1)$ vaut $0 \times 0 + 1 \times 1 + 1 \times 0 = 1$ et le coefficient $(2,2)$ vaut $1 \times 1 + 0 \times 0 + 1 \times 1 = 2$.

**Étape 3 — Calculer $M^4 = (M^2)^2$.**
$$M^4 = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 1 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 1 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 3 & 3 \\ 1 & 4 & 3 \\ 2 & 1 & 2 \end{pmatrix}.$$
En particulier, $(M^4)_{22}$ s'obtient avec la ligne $2$ de $M^2$, $(0\ \ 2\ \ 1)$, et la colonne $2$ de $M^2$, $(1\ \ 2\ \ 0)$ :
$$(M^4)_{22} = 0 \times 1 + 2 \times 2 + 1 \times 0 = 4.$$

**Étape 4 — Vérifier en comptant les chemins.**
Les arcs du graphe sont $1 \to 2$, $1 \to 3$, $2 \to 1$, $2 \to 3$ et $3 \to 2$. Un chemin de longueur $4$ de $2$ à $2$ passe par un sommet $k$ au bout de $2$ pas : le nombre de chemins vaut $\sum_k (M^2)_{2k}(M^2)_{k2} = 0 \times 1 + 2 \times 2 + 1 \times 0 = 4$. Il y a donc bien $4$ chemins.

> **Conclusion.** Il y a $\boxed{4}$ chemins de longueur $4$ allant du sommet $2$ au sommet $2$.
`,
  "exp-graphes-markov-ex27": r`
**Étape 1 — Calculer $M^2$.**
On a $M = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$, donc
$$M^2 = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 \times 0 + 2 \times 1 & 0 \times 2 + 2 \times 0 \\ 1 \times 0 + 0 \times 1 & 1 \times 2 + 0 \times 0 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2I_2.$$

**Étape 2 — En déduire $M^{2n}$.**
Pour tout entier naturel $n$, en utilisant $(M^2)^n = M^{2n}$ et la règle de calcul sur les matrices multipliées par un scalaire :
$$M^{2n} = (M^2)^n = (2I_2)^n = 2^n I_2 = \begin{pmatrix} 2^n & 0 \\ 0 & 2^n \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1,1)$ et vérifier.**
Le nombre de chemins de longueur $2n$ du sommet $1$ au sommet $1$ est le coefficient $(1,1)$ de $M^{2n}$, soit $2^n$. Interprétation combinatoire : en deux pas, pour revenir en $1$, il faut emprunter l'un des $2$ arcs de $1$ vers $2$, puis l'unique arc de $2$ vers $1$, ce qui donne $2$ choix par bloc de $2$ pas ; $n$ blocs donnent $2^n$ chemins. Pour $n = 0$, on retrouve $2^0 = 1$, le chemin vide de longueur $0$.

> **Conclusion.** Le nombre de chemins de longueur $2n$ du sommet $1$ au sommet $1$ est $\boxed{2^n}$.
`,
  "exp-graphes-markov-ex28": r`
**Étape 1 — Lister les chemins possibles de $A$ à $E$ et leur longueur.**
Le graphe est orienté et pondéré : la longueur d'un chemin est la somme des poids de ses arcs. Partant de $A$, on peut aller en $B$ (poids $4$) ou en $C$ (poids $2$). Voici tous les chemins de $A$ à $E$ :
- $A \to B \to E$ : $4 + 10 = 14$ ;
- $A \to B \to D \to E$ : $4 + 3 + 2 = 9$ ;
- $A \to C \to E$ : $2 + 9 = 11$ ;
- $A \to C \to D \to E$ : $2 + 6 + 2 = 10$ ;
- $A \to C \to B \to E$ : $2 + 1 + 10 = 13$ ;
- $A \to C \to B \to D \to E$ : $2 + 1 + 3 + 2 = 8$.

**Étape 2 — Comparer les longueurs.**
La plus petite longueur est $8$, obtenue par le chemin $A \to C \to B \to D \to E$. Remarquons que passer par $C$ puis $B$ est plus court que l'arc direct $A \to B$ : $2 + 1 = 3 < 4$, et ce détour permet ensuite la suite la plus économique vers $E$.

**Étape 3 — Vérifier avec les longueurs minimales cumulées.**
On calcule de proche en proche la plus courte longueur pour atteindre chaque sommet depuis $A$ :
- $C$ : $2$ ; $B$ : $\min(4\ ;\ 2 + 1) = 3$ ; $D$ : $\min(2 + 6\ ;\ 3 + 3) = 6$ ;
- $E$ : $\min(2 + 9\ ;\ 3 + 10\ ;\ 6 + 2) = \min(11\ ;\ 13\ ;\ 8) = 8$.
La longueur du plus court chemin de $A$ à $E$ est donc bien $8$.

> **Conclusion.** La longueur du plus court chemin allant de $A$ à $E$ est $\boxed{8}$.
`,
  "exp-graphes-markov-ex29": r`
**Étape 1 — Étudier le cycle de longueur $5$.**
Le cycle $v_1 v_2 v_3 v_4 v_5 v_1$ est de longueur $5$, impaire. Deux couleurs ne suffisent pas : en alternant deux couleurs le long du cycle, $v_1$ et $v_5$ recevraient la même couleur alors qu'ils sont adjacents. Il faut donc au moins $3$ couleurs pour le cycle. Trois couleurs suffisent : par exemple $v_1$ et $v_3$ en couleur $1$, $v_2$ et $v_4$ en couleur $2$, $v_5$ en couleur $3$.

**Étape 2 — Tenir compte du sommet central.**
Le sommet $c$ est adjacent à chacun des cinq sommets du cycle. Dans tout coloriage du cycle, trois couleurs sont nécessaires (sinon on colorierait le cycle avec $2$ couleurs). La couleur de $c$ doit donc être différente de ces trois couleurs : il faut une quatrième couleur. Ainsi le nombre chromatique est au moins $4$.

**Étape 3 — Montrer qu'un coloriage à $4$ couleurs existe et éliminer les autres propositions.**
Le coloriage suivant convient : $v_1$ et $v_3$ en couleur $1$, $v_2$ et $v_4$ en couleur $2$, $v_5$ en couleur $3$, et $c$ en couleur $4$. Deux sommets adjacents ont bien toujours des couleurs différentes, donc le nombre chromatique vaut $4$.
- A ($2$) est impossible à cause du cycle impair.
- B ($3$) est le nombre chromatique du seul cycle, mais $c$ est adjacent aux trois couleurs utilisées.
- D ($5$) n'est pas minimal puisqu'un coloriage à $4$ couleurs existe.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».
`,
};
