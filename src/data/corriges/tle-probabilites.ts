const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-probabilites` (Combinatoire, loi binomiale et échantillonnage).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-probabilites-ex1": r`
**Étape 1 — Écrire la formule des combinaisons.**
Pour choisir $2$ éléments parmi $6$, sans ordre et sans répétition, le nombre de choix est
$$\binom{6}{2} = \frac{6!}{2!\,(6-2)!} = \frac{6!}{2!\,4!}.$$

**Étape 2 — Simplifier et calculer.**
En développant $6! = 6 \times 5 \times 4!$, le facteur $4!$ se simplifie :
$$\binom{6}{2} = \frac{6 \times 5 \times 4!}{2 \times 1 \times 4!} = \frac{6 \times 5}{2} = \frac{30}{2} = 15.$$

**Étape 3 — Vérifier par un autre point de vue.**
On peut aussi compter les paires non ordonnées : il y a $6 \times 5 = 30$ façons de choisir un premier puis un deuxième élément, et chaque paire est comptée deux fois (dans les deux ordres), d'où $\frac{30}{2} = 15$.

> **Conclusion.** Le coefficient binomial vaut $\boxed{15}$.
`,
  "tle-probabilites-ex2": r`
**Étape 1 — Analyser l'énoncé : ordre et répétition.**
Un code est une suite ordonnée de $4$ chiffres distincts choisis parmi les $10$ chiffres de $0$ à $9$. L'ordre intervient (le code $1234$ diffère de $4321$) et un chiffre ne peut pas être répété : on compte donc des arrangements.

**Étape 2 — Utiliser le principe multiplicatif.**
Pour le premier chiffre, il y a $10$ choix. Pour le deuxième, il reste $9$ chiffres disponibles, puis $8$ pour le troisième et $7$ pour le quatrième :
$$10 \times 9 \times 8 \times 7 = 5040.$$

**Étape 3 — Interpréter avec les combinaisons.**
On peut aussi choisir l'ensemble des $4$ chiffres de $\binom{10}{4} = 210$ façons, puis les ordonner de $4! = 24$ façons : $\binom{10}{4} \times 4! = 210 \times 24 = 5040$.

**Étape 4 — Éliminer les autres propositions.**
- A : $10^4 = 10000$ correspond à des codes où les chiffres peuvent se répéter.
- B : $\binom{10}{4} = 210$ ne tient pas compte de l'ordre des chiffres.
- D : $4! = 24$ est seulement le nombre d'ordres de $4$ chiffres déjà choisis.
Seule la proposition C donne $5040$.

> **Conclusion.** La bonne réponse est la proposition C : « $10 \times 9 \times 8 \times 7$ ».
`,
  "tle-probabilites-ex3": r`
**Étape 1 — Identifier les paramètres de la loi binomiale.**
On a $n = 6$ épreuves indépendantes et $p = 0{,}2$, donc $1 - p = 0{,}8$. Pour $k = 1$, la formule de la loi binomiale donne
$$P(X = 1) = \binom{6}{1} \times 0{,}2^1 \times 0{,}8^{6-1}.$$

**Étape 2 — Calculer chaque facteur.**
On a $\binom{6}{1} = 6$, $0{,}2^1 = 0{,}2$ et $0{,}8^5 = 0{,}32768$. Ainsi
$$P(X = 1) = 6 \times 0{,}2 \times 0{,}32768 = 1{,}2 \times 0{,}32768 = 0{,}393216.$$

**Étape 3 — Arrondir à $10^{-3}$.**
La quatrième décimale est $2$, donc on arrondit par défaut : $P(X = 1) \approx 0{,}393$.

> **Conclusion.** $P(X = 1) \approx \boxed{0{,}393}$.
`,
  "tle-probabilites-ex4": r`
**Étape 1 — Passer à l'événement contraire.**
L'événement $\{X \ge 1\}$ est le contraire de $\{X = 0\}$ (puisque $X$ prend les valeurs entières de $0$ à $10$). Donc
$$P(X \ge 1) = 1 - P(X = 0).$$

**Étape 2 — Calculer $P(X = 0)$.**
Avec $n = 10$ et $p = 0{,}3$, on a $1 - p = 0{,}7$ et
$$P(X = 0) = \binom{10}{0} \times 0{,}3^0 \times 0{,}7^{10} = 1 \times 1 \times 0{,}7^{10} = 0{,}7^{10}.$$

**Étape 3 — En déduire la probabilité cherchée.**
$$P(X \ge 1) = 1 - 0{,}7^{10} \approx 1 - 0{,}0282 = 0{,}9718.$$

**Étape 4 — Éliminer les autres propositions.**
- B : $0{,}7^{10}$ est $P(X = 0)$, et non $P(X \ge 1)$.
- C : $1 - 0{,}3^{10}$ inverse les rôles de $p$ et de $1-p$ dans le calcul de $P(X = 0)$.
- D : $10 \times 0{,}3 = 3$ est l'espérance $E(X) = np$, ce n'est pas une probabilité.

> **Conclusion.** La bonne réponse est la proposition A : « $1 - 0{,}7^{10}$ ».
`,
  "tle-probabilites-ex5": r`
**Étape 1 — Écrire la formule du rayon.**
Le rayon de l'intervalle de fluctuation asymptotique au seuil de $95\,\%$ est
$$r = 1{,}96\sqrt{\frac{p(1-p)}{n}}.$$
Ici $p = 0{,}5$, donc $p(1-p) = 0{,}5 \times 0{,}5 = 0{,}25$, et $n = 100$.

**Étape 2 — Calculer sous la racine puis la racine.**
$$\frac{p(1-p)}{n} = \frac{0{,}25}{100} = 0{,}0025, \qquad \sqrt{0{,}0025} = 0{,}05.$$

**Étape 3 — Calculer le rayon.**
$$r = 1{,}96 \times 0{,}05 = 0{,}098.$$
L'intervalle de fluctuation est donc $[0{,}5 - 0{,}098\,;\,0{,}5 + 0{,}098] = [0{,}402\,;\,0{,}598]$.

> **Conclusion.** Le rayon de l'intervalle est $\boxed{0{,}098}$.
`,
  "tle-probabilites-ex6": r`
**Étape 1 — Écrire l'intervalle de confiance.**
Au niveau $95\,\%$, l'intervalle de confiance de la proportion $p$ est
$$\left[f - \frac{1}{\sqrt{n}}\,;\,f + \frac{1}{\sqrt{n}}\right].$$
Ici $n = 400$ et $f = 0{,}6$.

**Étape 2 — Calculer la demi-largeur.**
$$\sqrt{400} = 20, \qquad \frac{1}{\sqrt{400}} = \frac{1}{20} = 0{,}05.$$

**Étape 3 — Déterminer les bornes.**
Les bornes sont $0{,}6 - 0{,}05 = 0{,}55$ et $0{,}6 + 0{,}05 = 0{,}65$. L'intervalle est donc $[0{,}55\,;\,0{,}65]$. La borne inférieure demandée est $0{,}55$.

> **Conclusion.** La borne inférieure de l'intervalle de confiance est $\boxed{0{,}55}$.
`,
  "tle-probabilites-ex7": r`
**Étape 1 — Écrire la formule.**
Pour $0 \le k \le n$, on a $\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$. Ici $n = 10$ et $k = 3$ :
$$\binom{10}{3} = \frac{10!}{3!\,7!}.$$

**Étape 2 — Simplifier les factorielles.**
En écrivant $10! = 10 \times 9 \times 8 \times 7!$, le facteur $7!$ se simplifie :
$$\binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = \frac{720}{6} = 120.$$

**Étape 3 — Vérifier par la relation de Pascal.**
On a $\binom{10}{3} = \binom{9}{3} + \binom{9}{2} = 84 + 36 = 120$, ce qui confirme le calcul.

> **Conclusion.** $\binom{10}{3} = \boxed{120}$.
`,
  "tle-probabilites-ex8": r`
**Étape 1 — Analyser les lettres du mot.**
Le mot SUCCES comporte $6$ lettres : $S$, $U$, $C$, $C$, $E$, $S$. Certaines sont répétées : le $C$ apparaît $2$ fois et le $S$ apparaît $2$ fois ; $U$ et $E$ apparaissent une seule fois.

**Étape 2 — Compter les permutations sans tenir compte des répétitions.**
Si les $6$ lettres étaient toutes différentes, il y aurait $6! = 720$ mots. Mais échanger les deux $C$ identiques ne change pas le mot obtenu, et échanger les deux $S$ identiques non plus.

**Étape 3 — Diviser par les permutations des lettres identiques.**
Chaque anagramme distincte est comptée $2!$ fois à cause des $C$ et $2!$ fois à cause des $S$. Le nombre d'anagrammes est donc
$$\frac{6!}{2!\,2!} = \frac{720}{2 \times 2} = \frac{720}{4} = 180.$$

**Étape 4 — Vérifier l'ordre de grandeur.**
On divise $720$ par $4$, ce qui donne bien l'entier $180$ : le résultat est cohérent.

> **Conclusion.** Le nombre d'anagrammes du mot SUCCES est $\boxed{180}$.
`,
  "tle-probabilites-ex9": r`
**Étape 1 — Écrire la formule de la loi binomiale.**
Avec $n = 8$, $p = 0{,}25$ (donc $1-p = 0{,}75$) et $k = 3$ :
$$P(X = 3) = \binom{8}{3} \times 0{,}25^3 \times 0{,}75^{8-3}.$$

**Étape 2 — Calculer la combinaison et les puissances.**
$$\binom{8}{3} = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56, \qquad 0{,}25^3 = \frac{1}{64}, \qquad 0{,}75^5 = \frac{243}{1024}.$$

**Étape 3 — Multiplier les facteurs.**
$$P(X = 3) = 56 \times \frac{1}{64} \times \frac{243}{1024} = \frac{56 \times 243}{64 \times 1024} = \frac{13608}{65536} \approx 0{,}207642.$$
La quatrième décimale est $6$, donc l'arrondi à $10^{-4}$ est $0{,}2076$.

> **Conclusion.** $P(X = 3) \approx \boxed{0{,}2076}$.
`,
  "tle-probabilites-ex10": r`
**Étape 1 — Utiliser l'événement contraire.**
Pour $X \sim \mathcal{B}(20\,;\,0{,}1)$, l'événement $\{X \ge 1\}$ est le contraire de $\{X = 0\}$ :
$$P(X \ge 1) = 1 - P(X = 0).$$

**Étape 2 — Calculer $P(X = 0)$.**
$$P(X = 0) = \binom{20}{0} \times 0{,}1^0 \times 0{,}9^{20} = 0{,}9^{20} \approx 0{,}121577.$$

**Étape 3 — En déduire $P(X \ge 1)$ et arrondir.**
$$P(X \ge 1) = 1 - 0{,}9^{20} \approx 1 - 0{,}121577 = 0{,}878423 \approx 0{,}878.$$

> **Conclusion.** $P(X \ge 1) \approx \boxed{0{,}878}$.
`,
  "tle-probabilites-ex11": r`
**Étape 1 — Exprimer l'amplitude.**
L'intervalle $I_n = \left[p - 1{,}96\sqrt{\frac{p(1-p)}{n}}\,;\,p + 1{,}96\sqrt{\frac{p(1-p)}{n}}\right]$ a pour amplitude la différence entre ses deux bornes :
$$\text{amplitude} = 2 \times 1{,}96\sqrt{\frac{p(1-p)}{n}}.$$

**Étape 2 — Calculer la quantité sous la racine.**
Avec $p = 0{,}5$ et $n = 400$ :
$$\frac{p(1-p)}{n} = \frac{0{,}5 \times 0{,}5}{400} = \frac{0{,}25}{400} = 0{,}000625.$$

**Étape 3 — Calculer la racine puis l'amplitude.**
$$\sqrt{0{,}000625} = 0{,}025, \qquad \text{amplitude} = 2 \times 1{,}96 \times 0{,}025 = 3{,}92 \times 0{,}025 = 0{,}098.$$
Le rayon vaut la moitié de l'amplitude, soit $0{,}049$, et l'intervalle est $[0{,}451\,;\,0{,}549]$.

> **Conclusion.** L'amplitude de l'intervalle de fluctuation est $\boxed{0{,}098}$.
`,
  "tle-probabilites-ex12": r`
**Étape 1 — Écrire la borne inférieure.**
L'intervalle de confiance est $\left[f - \frac{1}{\sqrt{n}}\,;\,f + \frac{1}{\sqrt{n}}\right]$, donc sa borne inférieure vaut $f - \frac{1}{\sqrt{n}}$ avec $f = 0{,}56$ et $n = 200$.

**Étape 2 — Calculer $\frac{1}{\sqrt{200}}$.**
On a $\sqrt{200} = \sqrt{100 \times 2} = 10\sqrt{2} \approx 14{,}142$, donc
$$\frac{1}{\sqrt{200}} = \frac{\sqrt{2}}{20} \approx 0{,}070711.$$

**Étape 3 — Calculer la borne et arrondir.**
$$0{,}56 - 0{,}070711 = 0{,}489289 \approx 0{,}489.$$
La borne supérieure est $0{,}56 + 0{,}070711 \approx 0{,}631$, d'où l'intervalle $[0{,}489\,;\,0{,}631]$.

> **Conclusion.** La borne inférieure de l'intervalle de confiance est $\boxed{0{,}489}$.
`,
  "tle-probabilites-ex13": r`
**Question 1 — Justifier la loi binomiale et donner ses paramètres.**

**Étape 1 — Vérifier les conditions d'un schéma de Bernoulli.**
On prélève $6$ pièces de façon assimilable à des tirages avec remise : les $6$ prélèvements sont indépendants et identiques. Chaque prélèvement n'a que deux issues : « la pièce est défectueuse » (succès), de probabilité $p = 0{,}25$, ou « la pièce est conforme », de probabilité $1 - p = 0{,}75$.

**Étape 2 — Identifier la loi du nombre de succès.**
La variable $X$ compte le nombre de succès (pièces défectueuses) sur ces $6$ épreuves répétées : $X$ suit donc la loi binomiale de paramètres $n = 6$ et $p = 0{,}25$, notée $\mathcal{B}(6\,;\,0{,}25)$.

**Question 2 — Calculer $P(X = 0)$, puis $P(X \ge 1)$.**

**Étape 1 — Calculer $P(X = 0)$.**
$$P(X = 0) = \binom{6}{0} \times 0{,}25^0 \times 0{,}75^6 = 1 \times 1 \times \left(\frac{3}{4}\right)^6 = \frac{729}{4096} \approx 0{,}177979.$$

**Étape 2 — Passer à l'événement contraire.**
L'événement $\{X \ge 1\}$ est le contraire de $\{X = 0\}$, donc
$$P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{729}{4096} = \frac{3367}{4096} \approx 0{,}822021.$$

**Question 3 — Calculer $P(X = 2)$.**

**Étape 1 — Appliquer la formule avec $k = 2$.**
$$P(X = 2) = \binom{6}{2} \times 0{,}25^2 \times 0{,}75^{6-2} = 15 \times \left(\frac{1}{4}\right)^2 \times \left(\frac{3}{4}\right)^4.$$

**Étape 2 — Effectuer le produit.**
$$\binom{6}{2} = 15, \qquad 0{,}25^2 = \frac{1}{16}, \qquad 0{,}75^4 = \frac{81}{256},$$
d'où
$$P(X = 2) = 15 \times \frac{1}{16} \times \frac{81}{256} = \frac{1215}{4096}.$$

**Question 4 — Donner $P(X = 2)$ arrondie à $10^{-3}$.**

**Étape 1 — Calculer le quotient et arrondir.**
$$\frac{1215}{4096} \approx 0{,}296631.$$
La quatrième décimale est $6$, donc on arrondit à $0{,}297$.

> **Conclusion.** La probabilité d'obtenir exactement deux pièces défectueuses vaut $\frac{1215}{4096} \approx 0{,}297$, soit $\boxed{0{,}297}$ arrondi à $10^{-3}$.
`,
  "tle-probabilites-ex14": r`
**Question 1 — Compter les tirages possibles.**

**Étape 1 — Reconnaître un tirage simultané.**
On tire $3$ boules en même temps parmi les $8$ boules de l'urne : l'ordre du tirage n'intervient pas et une boule ne peut pas être tirée deux fois. Un tirage correspond donc à une combinaison de $3$ boules parmi $8$.

**Étape 2 — Calculer.**
$$\binom{8}{3} = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = \frac{336}{6} = 56.$$
Il y a $56$ tirages possibles, tous équiprobables puisque les boules sont indiscernables au toucher.

**Question 2 — Compter les tirages avec exactement $2$ boules rouges et $1$ boule blanche.**

**Étape 1 — Choisir les boules rouges.**
Il y a $5$ boules rouges ; on en choisit $2$ : $\binom{5}{2} = \frac{5 \times 4}{2} = 10$ choix.

**Étape 2 — Choisir la boule blanche et multiplier.**
Il y a $3$ boules blanches ; on en choisit $1$ : $\binom{3}{1} = 3$ choix. Par le principe multiplicatif, le nombre de tirages favorables est
$$\binom{5}{2} \times \binom{3}{1} = 10 \times 3 = 30.$$

**Question 3 — Calculer la probabilité de l'événement.**

**Étape 1 — Diviser les cas favorables par les cas possibles.**
La probabilité vaut
$$P = \frac{30}{56} = \frac{15}{28}.$$
En effet, on simplifie par $2$ : $\frac{30}{56} = \frac{15}{28}$.

**Question 4 — Donner la valeur arrondie à $10^{-3}$.**

**Étape 1 — Calculer le quotient et arrondir.**
$$\frac{15}{28} \approx 0{,}535714.$$
La quatrième décimale est $7$, donc on arrondit à $0{,}536$.

> **Conclusion.** La probabilité d'obtenir exactement $2$ boules rouges et $1$ boule blanche vaut $\frac{15}{28} \approx 0{,}536$, soit $\boxed{0{,}536}$ arrondi à $10^{-3}$.
`,
  "tle-probabilites-ex15": r`
**Étape 1 — Écrire la formule des combinaisons.**
Pour $n = 9$ et $k = 4$ :
$$\binom{9}{4} = \frac{9!}{4!\,(9-4)!} = \frac{9!}{4!\,5!} = \frac{9 \times 8 \times 7 \times 6 \times 5!}{4 \times 3 \times 2 \times 1 \times 5!}.$$

**Étape 2 — Simplifier puis calculer.**
En simplifiant par $5!$ :
$$\binom{9}{4} = \frac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = \frac{3024}{24} = 126.$$
On peut aussi simplifier avant de multiplier : $\frac{9 \times 8 \times 7 \times 6}{24} = 9 \times 7 \times 2 = 126$.

**Étape 3 — Vérifier par la relation de Pascal.**
On a $\binom{9}{4} = \binom{8}{4} + \binom{8}{3} = 70 + 56 = 126$, ce qui confirme le résultat.

> **Conclusion.** $\binom{9}{4} = \boxed{126}$.
`,
  "tle-probabilites-ex16": r`
**Étape 1 — Reconnaître les paramètres.**
La variable $X$ suit la loi binomiale $\mathcal{B}(40\,;\,0{,}3)$ : on a donc $n = 40$ et $p = 0{,}3$.

**Étape 2 — Appliquer la formule de l'espérance.**
Pour $X \sim \mathcal{B}(n\,;\,p)$,
$$E(X) = n \times p = 40 \times 0{,}3 = 12.$$

**Étape 3 — Éliminer les autres propositions.**
- B : $28 = 40 \times 0{,}7$ correspond à $n(1-p)$, pas à $np$.
- C : $8{,}4 = 40 \times 0{,}3 \times 0{,}7$ est la variance $V(X) = np(1-p)$.
- D : $0{,}3$ est la probabilité $p$ d'un succès, pas l'espérance.

> **Conclusion.** La bonne réponse est la proposition A : « $12$ ».
`,
  "tle-probabilites-ex17": r`
**Étape 1 — Identifier les paramètres.**
$X$ suit la loi binomiale $\mathcal{B}(3\,;\,0{,}2)$ : $n = 3$, $p = 0{,}2$ et $1 - p = 0{,}8$. Pour $k = 0$, la formule donne
$$P(X = 0) = \binom{3}{0} \times 0{,}2^0 \times 0{,}8^{3-0}.$$

**Étape 2 — Calculer chaque facteur.**
On a $\binom{3}{0} = 1$, $0{,}2^0 = 1$ et $0{,}8^3 = 0{,}8 \times 0{,}8 \times 0{,}8 = 0{,}512$. Donc
$$P(X = 0) = 1 \times 1 \times 0{,}512 = 0{,}512.$$

**Étape 3 — Interpréter.**
Obtenir $0$ succès signifie que les $3$ épreuves échouent toutes, de probabilité $0{,}8$ chacune : $0{,}8^3 = 0{,}512$, ce qui est cohérent.

> **Conclusion.** $P(X = 0) = \boxed{0{,}512}$.
`,
  "tle-probabilites-ex18": r`
**Étape 1 — Rappeler la formule de l'espérance.**
Si $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$, alors $E(X) = n \times p$. Ici $n$ est un entier naturel non nul quelconque et le second paramètre vaut $p = 0{,}4$.

**Étape 2 — Appliquer la formule.**
En remplaçant $p$ par sa valeur :
$$E(X) = n \times 0{,}4 = 0{,}4n.$$
On peut aussi l'écrire sous forme fractionnaire : $0{,}4 = \frac{2}{5}$, donc $E(X) = \frac{2n}{5}$.

**Étape 3 — Vérifier sur une valeur.**
Pour $n = 10$, la formule donne $E(X) = 0{,}4 \times 10 = 4$, ce qui correspond bien à $10$ épreuves de probabilité de succès $0{,}4$.

> **Conclusion.** L'expression de l'espérance en fonction de $n$ est $\boxed{0{,}4n}$, soit $0.4n$ (ou $\frac{2n}{5}$).
`,
  "tle-probabilites-ex19": r`
**Étape 1 — Identifier la situation.**
On répète $n$ fois la même épreuve, de façon indépendante ; chaque répétition n'a que deux issues : succès de probabilité $p$ ou échec de probabilité $1 - p$. On est exactement dans le cadre d'un schéma de Bernoulli de paramètres $n$ et $p$.

**Étape 2 — Reconnaître la loi du nombre de succès.**
La variable aléatoire $X$ égale au nombre de succès obtenus sur ces $n$ répétitions suit la loi binomiale de paramètres $n$ et $p$, notée $\mathcal{B}(n\,;\,p)$. Sa loi est donnée par
$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k} \quad \text{pour } k = 0, 1, \dots, n.$$

**Étape 3 — Conclure.**
La loi de probabilité cherchée est donc la loi binomiale.

> **Conclusion.** La variable $X$ suit la loi binomiale $\mathcal{B}(n\,;\,p)$ : la réponse est « loi binomiale ».
`,
  "tle-probabilites-ex20": r`
**Étape 1 — Rappeler le critère de la loi binomiale.**
Une situation est modélisée par une loi binomiale si l'on compte le nombre de succès dans la répétition d'un nombre fixé d'épreuves identiques, indépendantes, à deux issues (succès de probabilité $p$, échec de probabilité $1-p$).

**Étape 2 — Examiner chaque situation.**
- A : les $10$ lancers d'un dé équilibré sont indépendants ; chaque lancer donne « $6$ » avec la probabilité $\frac{1}{6}$ ou ne le donne pas. Le nombre de $6$ suit $\mathcal{B}\left(10\,;\,\frac{1}{6}\right)$ : convient.
- B : les $5$ boules sont tirées simultanément, donc sans remise. La probabilité d'obtenir une boule noire change à chaque tirage : les tirages ne sont pas indépendants. Ce n'est pas une loi binomiale (la loi obtenue est hypergéométrique) : ne convient pas.
- C : les $100$ personnes sont choisies de façon indépendante et avec remise, chacune favorable avec la probabilité $0{,}4$. Le nombre de personnes favorables suit $\mathcal{B}(100\,;\,0{,}4)$ : convient.
- D : on s'arrête au premier « face » ; le nombre de lancers effectués n'est pas borné par un nombre fixé à l'avance (il peut prendre toute valeur entière $\ge 1$) : c'est une loi géométrique, pas une binomiale : ne convient pas.
- E : les $8$ appels sont indépendants, chacun est un appel de détresse avec la probabilité $0{,}3$. Le nombre d'appels de détresse suit $\mathcal{B}(8\,;\,0{,}3)$ : convient.

**Étape 3 — Sélectionner les propositions.**
Les situations modélisées par une loi binomiale sont donc les situations A, C et E.

> **Conclusion.** Les propositions correctes sont la proposition A : « On lance $10$ fois un dé équilibré et on compte le nombre de $6$ obtenus. », la proposition C : « On interroge $100$ personnes choisies de façon indépendante et avec remise ; chacune est favorable à un projet avec probabilité $0{,}4$ et on compte les personnes favorables. » et la proposition E : « Un standard reçoit $8$ appels indépendants ; chaque appel est un appel de détresse avec probabilité $0{,}3$ et on compte les appels de détresse. »
`,
  "tle-probabilites-ex21": r`
**Étape 1 — Identifier $n$, $p$ et $k$.**
Pour $X \sim \mathcal{B}(7\,;\,0{,}3)$, on a $n = 7$, $p = 0{,}3$ et $1 - p = 0{,}7$. On cherche $P(X = 2)$, donc $k = 2$.

**Étape 2 — Appliquer la formule de la loi binomiale.**
$$P(X = 2) = \binom{7}{2} \times 0{,}3^2 \times (1 - 0{,}3)^{7-2} = \binom{7}{2} \times 0{,}3^2 \times 0{,}7^5.$$

**Étape 3 — Calculer le coefficient binomial.**
$$\binom{7}{2} = \frac{7 \times 6}{2 \times 1} = \frac{42}{2} = 21.$$
Ainsi $P(X = 2) = 21 \times 0{,}3^2 \times 0{,}7^5$ (environ $0{,}318$).

**Étape 4 — Éliminer les autres propositions.**
- B : $21 \times 0{,}3^2 \times 0{,}7^7$ utilise l'exposant $n = 7$ au lieu de $n - k = 5$.
- C : $7 \times 0{,}3^2 \times 0{,}7^5$ prend $7$ comme coefficient au lieu de $\binom{7}{2} = 21$.
- D : $42 \times 0{,}3^2 \times 0{,}7^5$ utilise $7 \times 6 = 42$ sans diviser par $2! = 2$.

> **Conclusion.** La bonne réponse est la proposition A : « $21 \times 0{,}3^2 \times 0{,}7^5$ ».
`,
  "tle-probabilites-ex22": r`
**Étape 1 — Décomposer l'événement.**
Pour $X \sim \mathcal{B}(12\,;\,0{,}25)$, l'événement $\{X \le 1\}$ est la réunion des événements disjoints $\{X = 0\}$ et $\{X = 1\}$. Donc
$$P(X \le 1) = P(X = 0) + P(X = 1).$$
On a $p = 0{,}25$ et $1 - p = 0{,}75$.

**Étape 2 — Calculer $P(X = 0)$.**
$$P(X = 0) = \binom{12}{0} \times 0{,}25^0 \times 0{,}75^{12} = 0{,}75^{12} \approx 0{,}031676.$$

**Étape 3 — Calculer $P(X = 1)$.**
$$P(X = 1) = \binom{12}{1} \times 0{,}25^1 \times 0{,}75^{11} = 12 \times 0{,}25 \times 0{,}75^{11} = 3 \times 0{,}75^{11} \approx 0{,}126705.$$

**Étape 4 — Additionner et arrondir.**
$$P(X \le 1) \approx 0{,}031676 + 0{,}126705 = 0{,}158381.$$
La quatrième décimale est $3$, donc l'arrondi à $10^{-3}$ est $0{,}158$.

> **Conclusion.** $P(X \le 1) \approx \boxed{0{,}158}$.
`,
  "tle-probabilites-ex23": r`
**Étape 1 — Compter tous les tirages possibles.**
On tire simultanément $2$ jetons parmi $10$ : l'ordre n'intervient pas, donc il y a
$$\binom{10}{2} = \frac{10 \times 9}{2 \times 1} = 45$$
tirages possibles, tous équiprobables.

**Étape 2 — Compter les tirages favorables.**
Obtenir deux jetons rouges revient à choisir $2$ jetons parmi les $4$ rouges :
$$\binom{4}{2} = \frac{4 \times 3}{2 \times 1} = 6.$$

**Étape 3 — Calculer la probabilité et arrondir.**
$$p = \frac{6}{45} = \frac{2}{15} \approx 0{,}133333.$$
La quatrième décimale est $3$, donc l'arrondi à $10^{-3}$ est $0{,}133$.

> **Conclusion.** La probabilité d'obtenir deux jetons rouges est $\boxed{0{,}133}$.
`,
  "tle-probabilites-ex24": r`
**Étape 1 — Analyser la construction d'une chaîne.**
Les lettres sont toutes distinctes et l'ordre compte : la chaîne $ABCDE$ est différente de $BACDE$. De plus, une lettre ne peut pas être utilisée deux fois. On compte donc des arrangements de $5$ lettres parmi $7$.

**Étape 2 — Utiliser le principe multiplicatif.**
Pour la première lettre il y a $7$ choix ; pour la deuxième, $6$ ; pour la troisième, $5$ ; pour la quatrième, $4$ ; pour la cinquième, $3$. D'où
$$7 \times 6 \times 5 \times 4 \times 3 = 2520.$$

**Étape 3 — Vérifier avec la formule des arrangements.**
Le nombre d'arrangements vaut $\frac{7!}{(7-5)!} = \frac{7!}{2!} = \frac{5040}{2} = 2520$. Les deux méthodes donnent le même résultat.

> **Conclusion.** On peut former $\boxed{2520}$ chaînes de $5$ lettres distinctes.
`,
  "tle-probabilites-ex25": r`
**Étape 1 — Reconnaître les paramètres.**
$X$ suit la loi binomiale $\mathcal{B}(30\,;\,0{,}2)$ : $n = 30$, $p = 0{,}2$ et $1 - p = 0{,}8$.

**Étape 2 — Appliquer la formule de la variance.**
Pour $X \sim \mathcal{B}(n\,;\,p)$,
$$V(X) = n \times p \times (1-p) = 30 \times 0{,}2 \times 0{,}8 = 6 \times 0{,}8 = 4{,}8.$$

**Étape 3 — Éliminer les autres propositions.**
- B : $6 = 30 \times 0{,}2$ est l'espérance $E(X) = np$, pas la variance.
- C : $24 = 30 \times 0{,}8$ vaut $n(1-p)$, intermédiaire sans multiplication par $p$.
- D : $0{,}8$ est $1-p$, pas la variance.

> **Conclusion.** La bonne réponse est la proposition A : « $4{,}8$ ».
`,
  "tle-probabilites-ex26": r`
**Étape 1 — Calculer la fréquence observée.**
Sur $n = 400$ observations, on a $88$ succès :
$$f = \frac{88}{400} = 0{,}22.$$

**Étape 2 — Vérifier les conditions d'approximation.**
On a $n = 400 \ge 30$, $np = 400 \times 0{,}2 = 80 \ge 5$ et $n(1-p) = 400 \times 0{,}8 = 320 \ge 5$. Les conditions d'utilisation de l'intervalle de fluctuation asymptotique sont réunies.

**Étape 3 — Calculer l'intervalle de fluctuation asymptotique au seuil de $95\,\%$.**
$$\sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0{,}2 \times 0{,}8}{400}} = \sqrt{\frac{0{,}16}{400}} = \sqrt{0{,}0004} = 0{,}02.$$
La demi-amplitude vaut $1{,}96 \times 0{,}02 = 0{,}0392$, d'où
$$I_{400} = [0{,}2 - 0{,}0392\,;\,0{,}2 + 0{,}0392] = [0{,}1608\,;\,0{,}2392].$$

**Étape 4 — Prendre la décision et éliminer les autres propositions.**
Comme $0{,}1608 \le 0{,}22 \le 0{,}2392$, la fréquence observée appartient à l'intervalle de fluctuation : on ne rejette pas l'hypothèse $p = 0{,}2$ au seuil de $5\,\%$.
- A : rejeter sous prétexte que $0{,}22 > 0{,}2$ est faux, c'est l'appartenance à l'intervalle qui décide.
- C : rejeter parce que l'échantillon serait trop petit est faux : $n = 400$ et les conditions $np \ge 5$, $n(1-p) \ge 5$ sont vérifiées.
- D : on n'exige jamais que la fréquence observée soit exactement égale à $p$.

> **Conclusion.** La bonne réponse est la proposition B : « On ne rejette pas l'hypothèse $p = 0{,}2$, car la fréquence observée $0{,}22$ appartient à l'intervalle de fluctuation asymptotique au seuil de $95\,\%$. »
`,
  "tle-probabilites-ex27": r`
**Étape 1 — Calculer la fréquence observée.**
Sur $n = 100$ individus, $45$ sont porteurs du caractère :
$$f = \frac{45}{100} = 0{,}45.$$
L'affirmation A est donc vraie.

**Étape 2 — Calculer la demi-largeur de l'intervalle de confiance.**
Comme $\sqrt{100} = 10$,
$$\frac{1}{\sqrt{n}} = \frac{1}{10} = 0{,}1.$$

**Étape 3 — Déterminer l'intervalle de confiance au niveau $95\,\%$.**
Les bornes sont $0{,}45 - 0{,}1 = 0{,}35$ et $0{,}45 + 0{,}1 = 0{,}55$, d'où
$$[0{,}35\,;\,0{,}55].$$
Les affirmations B et D sont vraies.

**Étape 4 — Examiner l'affirmation C.**
Un intervalle de confiance ne donne pas une valeur certaine de $p$ : avant le tirage, la fréquence fluctue et l'intervalle est aléatoire. Après observation, il fournit une plage de valeurs plausibles au niveau $95\,\%$, pas une certitude que $p = 0{,}45$. L'affirmation C est fausse.

**Étape 5 — Examiner l'affirmation E.**
L'amplitude de l'intervalle est $\frac{2}{\sqrt{n}}$. Si la taille est multipliée par $4$, elle devient
$$\frac{2}{\sqrt{4n}} = \frac{2}{2\sqrt{n}} = \frac{1}{\sqrt{n}},$$
donc l'amplitude est divisée par $2$, et non par $4$. L'affirmation E est fausse.

> **Conclusion.** Les affirmations vraies sont la proposition A : « La fréquence observée est $f = 0{,}45$. », la proposition B : « L'intervalle de confiance au niveau $95\,\%$ est $[0{,}35\,;\,0{,}55]$. » et la proposition D : « La borne supérieure de l'intervalle de confiance est $0{,}55$. »
`,
  "tle-probabilites-ex28": r`
**Étape 1 — Écrire l'inéquation.**
On veut que l'amplitude $\frac{2}{\sqrt{n}}$ soit inférieure ou égale à $0{,}1$ :
$$\frac{2}{\sqrt{n}} \le 0{,}1.$$
Comme $n \ge 1$, on a $\sqrt{n} > 0$ et on peut multiplier les deux membres par $\sqrt{n}$ :
$$2 \le 0{,}1\sqrt{n}.$$

**Étape 2 — Isoler $\sqrt{n}$.**
En divisant par $0{,}1 > 0$ :
$$\sqrt{n} \ge \frac{2}{0{,}1} = 20.$$

**Étape 3 — Élever au carré.**
Les deux membres étant positifs, la fonction carré est croissante sur $[0\,;\,+\infty[$ :
$$n \ge 20^2 = 400.$$

**Étape 4 — Vérifier la valeur limite.**
Pour $n = 400$, $\sqrt{400} = 20$ et l'amplitude vaut $\frac{2}{20} = 0{,}1$, exactement la valeur imposée. Pour $n = 399$, l'amplitude est supérieure à $0{,}1$. La plus petite taille entière qui convient est donc bien $400$.

> **Conclusion.** La taille minimale de l'échantillon est $\boxed{400}$.
`,
  "tle-probabilites-ex29": r`
**Étape 1 — Calculer la fréquence observée.**
Sur $n = 200$ pièces, on observe $80$ pièces conformes :
$$f = \frac{80}{200} = 0{,}4.$$

**Étape 2 — Comparer la fréquence observée à l'intervalle de fluctuation.**
L'intervalle de fluctuation asymptotique au seuil de $95\,\%$ sous l'hypothèse $p = 0{,}5$ est $[0{,}431\,;\,0{,}569]$. Or
$$0{,}4 < 0{,}431,$$
la fréquence observée est donc à l'extérieur de l'intervalle de fluctuation (en dessous de la borne inférieure).

**Étape 3 — Appliquer la règle de décision.**
Au seuil de $5\,\%$, on rejette l'hypothèse $p = 0{,}5$ : la fréquence observée $0{,}4$ s'écarte trop de $0{,}5$ pour être attribuée aux seules fluctuations d'échantillonnage.

> **Conclusion.** Au seuil de $5\,\%$, on rejette l'hypothèse $p = 0{,}5$ : la réponse est « on rejette ».
`,
};
