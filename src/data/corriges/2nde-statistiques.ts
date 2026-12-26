const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-statistiques` (Information chiffrée et statistiques).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-statistiques-ex1": r`
**Étape 1 — Traduire la hausse par un coefficient multiplicateur.**
Augmenter une grandeur de $20\,\%$ revient à la multiplier par
$$CM_1 = 1 + \frac{20}{100} = 1 + 0{,}20 = 1{,}20.$$

**Étape 2 — Traduire la baisse par un coefficient multiplicateur.**
Diminuer une grandeur de $10\,\%$ revient à la multiplier par
$$CM_2 = 1 - \frac{10}{100} = 1 - 0{,}10 = 0{,}90.$$

**Étape 3 — Multiplier les coefficients multiplicateurs.**
Pour des évolutions successives, le coefficient multiplicateur global est le produit des coefficients de chaque évolution :
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}2 \times 0{,}9 = 1{,}08.$$
Le prix final vaut donc $1{,}08$ fois le prix de départ.

**Étape 4 — Interpréter le résultat.**
Comme $1{,}08 = 1 + \frac{8}{100}$, le prix a globalement augmenté de $8\,\%$. Ce n'est pas $10\,\%$ : la baisse de $10\,\%$ s'applique au prix déjà augmenté, donc à une somme plus grande que le prix initial. On peut le vérifier sur un prix de $100$ € : il passe à $120$ €, puis à $120 \times 0{,}9 = 108$ €, soit une hausse globale de $8\,\%$.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{1{,}08}$.
`,
  "2nde-statistiques-ex2": r`
**Étape 1 — Déterminer le coefficient multiplicateur.**
Une hausse de $15\,\%$ sur un prix revient à le multiplier par
$$1 + \frac{15}{100} = 1 + 0{,}15 = 1{,}15.$$

**Étape 2 — Calculer le nouveau prix.**
Le prix initial est $80$ €, donc le nouveau prix vaut
$$80 \times 1{,}15 = 80 \times 1 + 80 \times 0{,}15 = 80 + 12 = 92.$$

**Étape 3 — Vérifier par le montant de la hausse.**
La hausse représente $80 \times \frac{15}{100} = 80 \times 0{,}15 = 12$ €. En ajoutant cette hausse au prix initial, on retrouve $80 + 12 = 92$ €. Le nouveau prix est bien supérieur au prix de départ, comme attendu pour une augmentation.

> **Conclusion.** Le nouveau prix de l'article est $\boxed{92}$ euros.
`,
  "2nde-statistiques-ex3": r`
**Étape 1 — Traduire la hausse initiale par un coefficient multiplicateur.**
Augmenter une valeur de $25\,\%$ revient à la multiplier par
$$CM = 1 + \frac{25}{100} = 1 + 0{,}25 = 1{,}25.$$

**Étape 2 — Chercher le coefficient réciproque.**
Pour revenir à la valeur initiale, il faut multiplier par un coefficient $CM'$ tel que $1{,}25 \times CM' = 1$. On a donc
$$CM' = \frac{1}{1{,}25} = \frac{1}{\frac{5}{4}} = \frac{4}{5} = 0{,}8.$$
L'évolution réciproque est donc associée au coefficient multiplicateur $0{,}8$.

**Étape 3 — Traduire ce coefficient en pourcentage de baisse.**
Or $0{,}8 = 1 - 0{,}2 = 1 - \frac{20}{100}$. Un coefficient de $0{,}8$ correspond donc à une baisse de $20\,\%$.
Vérification sur un exemple : une valeur de $100$ devient $100 \times 1{,}25 = 125$ après la hausse, puis $125 \times 0{,}8 = 100$ après la baisse : on retrouve bien la valeur initiale.

**Étape 4 — Éliminer les autres propositions.**
- Proposition A : une baisse de $25\,\%$ correspond à $CM = 0{,}75$, et $1{,}25 \times 0{,}75 = 0{,}9375 \neq 1$. C'est le piège classique : une hausse et une baisse du même pourcentage ne se compensent pas.
- Proposition C : une baisse de $30\,\%$ correspond à $CM = 0{,}7$, et $1{,}25 \times 0{,}7 = 0{,}875 \neq 1$.
- Proposition D : une baisse de $25{,}5\,\%$ correspond à $CM = 0{,}745$, et $1{,}25 \times 0{,}745 = 0{,}93125 \neq 1$.
Seule la proposition B donne un coefficient réciproque exact.

> **Conclusion.** La bonne réponse est la proposition B : « $-20\%$ ».
`,
  "2nde-statistiques-ex4": r`
**Étape 1 — Vérifier l'ordre de la série.**
La série comporte $N = 5$ valeurs : $3\,;\,7\,;\,8\,;\,12\,;\,15$. Elles sont déjà rangées par ordre croissant : $3 \le 7 \le 8 \le 12 \le 15$.

**Étape 2 — Repérer la valeur centrale.**
L'effectif $N = 5$ est impair. La médiane est donc la valeur de rang $\frac{N+1}{2} = \frac{5+1}{2} = 3$, c'est-à-dire la troisième valeur de la série ordonnée. En comptant : rang $1$ : $3$ ; rang $2$ : $7$ ; rang $3$ : $8$ ; rang $4$ : $12$ ; rang $5$ : $15$. Ainsi,
$$Me = 8.$$

**Étape 3 — Interpréter et vérifier.**
La valeur $8$ partage la série en deux groupes de même effectif : les valeurs inférieures ou égales à $8$ sont $3\,;\,7\,;\,8$ (trois valeurs) et les valeurs supérieures ou égales à $8$ sont $8\,;\,12\,;\,15$ (trois valeurs). La médiane est bien $8$.
Remarque : la moyenne vaut $\frac{3+7+8+12+15}{5} = \frac{45}{5} = 9$, qui est différente de la médiane. Cela montre que moyenne et médiane sont deux indicateurs distincts.

> **Conclusion.** La médiane de la série est $\boxed{8}$.
`,
  "2nde-statistiques-ex5": r`
**Étape 1 — Identifier les notes et leurs coefficients.**
L'élève a obtenu les notes $12$ (coefficient $2$), $15$ (coefficient $3$) et $9$ (coefficient $1$). Les coefficients jouent le rôle d'effectifs : la moyenne est une moyenne pondérée.

**Étape 2 — Calculer la somme des produits « note × coefficient ».**
$$12 \times 2 = 24, \qquad 15 \times 3 = 45, \qquad 9 \times 1 = 9.$$
En additionnant :
$$24 + 45 + 9 = 78.$$

**Étape 3 — Diviser par la somme des coefficients.**
La somme des coefficients vaut $2 + 3 + 1 = 6$. La moyenne pondérée est donc
$$\bar{x} = \frac{12 \times 2 + 15 \times 3 + 9 \times 1}{2 + 3 + 1} = \frac{78}{6} = 13.$$

**Étape 4 — Vérifier la cohérence du résultat.**
La moyenne $13$ est bien comprise entre la plus petite note ($9$) et la plus grande ($15$). Sans les coefficients, la moyenne des trois notes vaudrait $\frac{12 + 15 + 9}{3} = 12$ ; la note $15$, affectée du coefficient le plus élevé, tire la moyenne vers le haut, ce qui explique le résultat $13 > 12$.

> **Conclusion.** La moyenne de l'élève est $\boxed{13}$.
`,
  "2nde-statistiques-ex6": r`
**Étape 1 — Traduire la situation avec des lettres.**
Notons $N$ l'effectif de la série et $\bar{x}$ sa moyenne. Par définition de la moyenne, la somme des valeurs de la série vaut $S = N\bar{x}$. On ajoute à la série une nouvelle valeur égale à $\bar{x}$.

**Étape 2 — Calculer la moyenne de la nouvelle série.**
Après cet ajout, l'effectif devient $N + 1$ et la somme des valeurs devient $N\bar{x} + \bar{x}$. La nouvelle moyenne vaut donc
$$\bar{x}' = \frac{N\bar{x} + \bar{x}}{N+1} = \frac{(N+1)\bar{x}}{N+1} = \bar{x}.$$
La moyenne est donc inchangée : la proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
- Proposition B : la moyenne n'augmente pas, elle reste exactement égale à $\bar{x}$.
- Proposition C : la moyenne ne diminue pas non plus, elle reste égale à $\bar{x}$.
- Proposition D : c'est faux. En ajoutant une valeur égale à la moyenne, cette valeur a un écart nul à la moyenne : la somme des carrés des écarts ne change pas, mais on la divise par $N+1$ au lieu de $N$. La variance devient $V' = \frac{N}{N+1}V$, donc l'écart type diminue (ou reste nul si toutes les valeurs sont égales). Il n'augmente jamais.

**Étape 4 — Vérifier sur un exemple.**
Prenons la série $4\,;\,8\,;\,12$, de moyenne $\frac{24}{3} = 8$. En ajoutant la valeur $8$, on obtient $4\,;\,8\,;\,12\,;\,8$, de somme $32$ et d'effectif $4$ : la moyenne vaut $\frac{32}{4} = 8$, inchangée. L'écart type, lui, passe d'environ $3{,}27$ à environ $2{,}83$ : il diminue bien.

> **Conclusion.** La bonne réponse est la proposition A : « La moyenne reste inchangée. »
`,
  "2nde-statistiques-ex7": r`
**Étape 1 — Rappeler ce que mesure l'écart type.**
L'écart type $\sigma$ est la racine carrée de la variance, c'est-à-dire la moyenne des carrés des écarts à la moyenne. Il mesure la dispersion des valeurs autour de la moyenne : plus $\sigma$ est grand, plus les valeurs s'éloignent de la moyenne.

**Étape 2 — Comparer les deux classes.**
Les deux classes ont la même moyenne. Leurs écarts types sont $\sigma_A = 2$ pour la classe A et $\sigma_B = 5$ pour la classe B. Comme $5 > 2$, les notes de la classe B s'écartent en moyenne davantage de leur moyenne que celles de la classe A : elles sont plus dispersées. La proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
- Proposition A : faux, c'est la classe B qui a le plus grand écart type, donc la plus grande dispersion, et non la classe A.
- Proposition C : faux. L'écart type mesure une dispersion autour de la moyenne, il ne dit rien sur la position de chaque note. Les deux classes ayant la même moyenne, la classe B n'a pas toutes ses notes plus grandes.
- Proposition D : faux. Les deux classes ont précisément la même moyenne ; la classe A n'a donc pas une meilleure moyenne. Le critère qui diffère ici est la dispersion, pas la position centrale.

**Étape 4 — Interpréter concrètement.**
Autour d'une même moyenne, les notes de A sont regroupées dans un intervalle plus étroit (dispersion $2$) que celles de B (dispersion $5$). On ne peut pas en déduire la valeur de la moyenne commune : seule la dispersion est comparée ici.

> **Conclusion.** La bonne réponse est la proposition B : « Les notes de la classe B sont plus dispersées autour de la moyenne. »
`,
  "2nde-statistiques-ex8": r`
**Étape 1 — Déterminer le coefficient multiplicateur d'une hausse de $20\,\%$.**
Augmenter une grandeur de $20\,\%$ revient à la multiplier par
$$1 + \frac{20}{100} = 1 + 0{,}20 = 1{,}20.$$

**Étape 2 — Appliquer ce coefficient au prix de l'article.**
Le prix initial est $250$ €. Son nouveau prix vaut
$$250 \times 1{,}20 = 250 \times 1 + 250 \times 0{,}20 = 250 + 50 = 300.$$

**Étape 3 — Vérifier par le calcul de la hausse.**
La hausse vaut $250 \times \frac{20}{100} = 50$ €. En ajoutant cette hausse au prix de départ, on obtient $250 + 50 = 300$ €. Le nouveau prix est bien plus grand que l'ancien, ce qui est cohérent avec une augmentation.

> **Conclusion.** Le nouveau prix de l'article est $\boxed{300}$ euros.
`,
  "2nde-statistiques-ex9": r`
**Étape 1 — Associer un coefficient à chaque évolution.**
Une hausse de $10\,\%$ correspond à $CM_1 = 1 + \frac{10}{100} = 1{,}10$. Une baisse de $10\,\%$ correspond à $CM_2 = 1 - \frac{10}{100} = 0{,}90$.

**Étape 2 — Calculer le coefficient multiplicateur global.**
Pour des évolutions successives, les coefficients se multiplient :
$$CM_{\text{global}} = 1{,}10 \times 0{,}90 = 0{,}99.$$

**Étape 3 — Passer du coefficient global au taux d'évolution global.**
Le taux d'évolution global, en pourcentage, est donné par
$$t = (CM_{\text{global}} - 1) \times 100 = (0{,}99 - 1) \times 100 = -0{,}01 \times 100 = -1.$$
Le prix a donc globalement diminué de $1\,\%$, et le taux d'évolution global vaut $-1\,\%$.

**Étape 4 — Vérifier sur un exemple et interpréter.**
Un prix de $100$ € devient $100 \times 1{,}10 = 110$ € après la hausse, puis $110 \times 0{,}90 = 99$ € après la baisse. Il a bien perdu $1$ € sur $100$, soit $1\,\%$. Ce n'est pas $0\,\%$ : la baisse de $10\,\%$ s'applique à un prix plus élevé que le prix initial, donc son effet en euros est plus grand que celui de la hausse.

> **Conclusion.** Le taux d'évolution global, en pourcentage, est $\boxed{-1}$.
`,
  "2nde-statistiques-ex10": r`
**Étape 1 — Vérifier que la série est ordonnée et compter les valeurs.**
La série est $4\,;\,7\,;\,7\,;\,9\,;\,12\,;\,15$. Elle est déjà rangée par ordre croissant et comporte $N = 6$ valeurs, un nombre pair.

**Étape 2 — Repérer les deux valeurs centrales.**
Comme $N$ est pair, la médiane est la moyenne des deux valeurs centrales, de rangs $\frac{N}{2} = 3$ et $\frac{N}{2} + 1 = 4$. En comptant : rang $1$ : $4$ ; rang $2$ : $7$ ; rang $3$ : $7$ ; rang $4$ : $9$ ; rang $5$ : $12$ ; rang $6$ : $15$. Les deux valeurs centrales sont donc $7$ et $9$.

**Étape 3 — Calculer la médiane.**
$$Me = \frac{7 + 9}{2} = \frac{16}{2} = 8.$$

**Étape 4 — Interpréter et vérifier.**
Au moins trois valeurs ($4\,;\,7\,;\,7$) sont inférieures ou égales à $8$, et au moins trois valeurs ($9\,;\,12\,;\,15$) sont supérieures ou égales à $8$. La médiane vaut bien $8$. Remarquons que $8$ n'appartient pas à la série : c'est normal, la médiane d'une série d'effectif pair peut être « entre » deux valeurs. La moyenne, elle, vaut $\frac{4+7+7+9+12+15}{6} = \frac{54}{6} = 9$, ce qui confirme que médiane et moyenne sont différentes ici.

> **Conclusion.** La médiane de la série est $\boxed{8}$.
`,
  "2nde-statistiques-ex11": r`
**Étape 1 — Calculer la somme des cinq valeurs initiales.**
$$4 + 6 + 8 + 10 + 12 = 40.$$

**Étape 2 — Exprimer la somme de la nouvelle série de deux façons.**
En ajoutant la valeur $m$, la nouvelle série comporte $6$ valeurs et sa somme vaut $40 + m$.
D'autre part, sa moyenne est égale à $9$, donc sa somme vaut aussi $6 \times 9 = 54$.

**Étape 3 — Résoudre l'équation obtenue.**
On a donc
$$40 + m = 54,$$
d'où, en retranchant $40$ de chaque côté :
$$m = 54 - 40 = 14.$$

**Étape 4 — Vérifier.**
La nouvelle série est $4\,;\,6\,;\,8\,;\,10\,;\,12\,;\,14$. Sa somme vaut $40 + 14 = 54$ et son effectif est $6$, donc sa moyenne est $\frac{54}{6} = 9$. La valeur trouvée convient bien.

> **Conclusion.** La valeur à ajouter est $\boxed{14}$.
`,
  "2nde-statistiques-ex12": r`
**Étape 1 — Calculer la moyenne de la série.**
La série comporte $5$ valeurs : $2\,;\,4\,;\,6\,;\,8\,;\,10$. Leur somme vaut $2 + 4 + 6 + 8 + 10 = 30$, donc
$$\bar{x} = \frac{30}{5} = 6.$$

**Étape 2 — Calculer les écarts à la moyenne.**
On soustrait la moyenne $6$ à chaque valeur :
$$2 - 6 = -4, \quad 4 - 6 = -2, \quad 6 - 6 = 0, \quad 8 - 6 = 2, \quad 10 - 6 = 4.$$

**Étape 3 — Élever les écarts au carré et additionner.**
Les carrés des écarts sont
$$(-4)^2 = 16, \quad (-2)^2 = 4, \quad 0^2 = 0, \quad 2^2 = 4, \quad 4^2 = 16.$$
Leur somme vaut $16 + 4 + 0 + 4 + 16 = 40$.

**Étape 4 — Diviser par l'effectif pour obtenir la variance.**
La variance est la moyenne de ces carrés :
$$V = \frac{16 + 4 + 0 + 4 + 16}{5} = \frac{40}{5} = 8.$$
On peut vérifier avec la formule $V = \frac{1}{N}\sum x_i^2 - \bar{x}^2$ : la moyenne des carrés vaut $\frac{4+16+36+64+100}{5} = \frac{220}{5} = 44$, et $44 - 6^2 = 44 - 36 = 8$.

> **Conclusion.** La variance de la série est $\boxed{8}$.
`,
  "2nde-statistiques-ex13": r`
**Étape 1 — Étudier l'effet de la multiplication par $3$.**
Notons $x_1\,;\,\dots\,;\,x_N$ les valeurs de la série, $\bar{x}$ leur moyenne et $\sigma$ leur écart type. Après multiplication par $3$, les valeurs deviennent $y_i = 3x_i$. Leur moyenne est $3\bar{x}$ et les écarts à la moyenne deviennent
$$y_i - 3\bar{x} = 3x_i - 3\bar{x} = 3(x_i - \bar{x}).$$
Les écarts sont donc multipliés par $3$, ainsi que leurs carrés : la variance est multipliée par $9$ et l'écart type par $\sqrt{9} = 3$.

**Étape 2 — Étudier l'effet de l'ajout de $2$.**
Les valeurs finales sont $z_i = 3x_i + 2$. Leur moyenne vaut $3\bar{x} + 2$, et les écarts à la moyenne sont
$$z_i - (3\bar{x} + 2) = 3x_i + 2 - 3\bar{x} - 2 = 3(x_i - \bar{x}).$$
Ajouter $2$ à toutes les valeurs décale la moyenne de $2$ mais ne change pas les écarts : l'écart type n'est pas modifié par cette étape.

**Étape 3 — Conclure sur l'écart type.**
Au total, l'écart type de la série transformée vaut $\sigma' = 3\sigma$ : il est multiplié par $3$. La proposition A est donc vraie.

**Étape 4 — Éliminer les autres propositions et vérifier sur un exemple.**
- Proposition B : $5 = 3 + 2$ ; on additionne à tort l'effet de la multiplication et celui de l'ajout, alors que l'ajout d'une constante ne modifie pas la dispersion.
- Proposition C : ajouter $2$ aux valeurs augmente la moyenne de $2$, mais laisse les écarts inchangés ; l'écart type n'augmente pas de $2$.
- Proposition D : faux, car la multiplication par $3$ change l'échelle des écarts.
Vérification : la série $1\,;\,3\,;\,5$ a pour moyenne $3$ et pour variance $\frac{4+0+4}{3} = \frac{8}{3}$. Après transformation, elle devient $5\,;\,11\,;\,17$, de moyenne $11$, de variance $\frac{36+0+36}{3} = 24 = 9 \times \frac{8}{3}$ : l'écart type a bien été multiplié par $3$.

> **Conclusion.** La bonne réponse est la proposition A : « Il est multiplié par $3$. »
`,
  "2nde-statistiques-ex14": r`
**Question 1 — Calculer la moyenne $\bar{x}$ de la série.**

**Étape 1 — Additionner les six valeurs.**
$$4 + 7 + 9 + 11 + 14 + 15 = 60.$$
En détail : $4 + 7 = 11$, puis $11 + 9 = 20$, puis $20 + 11 = 31$, puis $31 + 14 = 45$, puis $45 + 15 = 60$.

**Étape 2 — Diviser par l'effectif.**
La série comporte $6$ valeurs, donc
$$\bar{x} = \frac{60}{6} = 10.$$

**Question 2 — Déterminer la médiane de la série.**

**Étape 1 — Repérer les valeurs centrales.**
La série est déjà ordonnée : $4 \le 7 \le 9 \le 11 \le 14 \le 15$. Son effectif $N = 6$ est pair. La médiane est donc la moyenne des valeurs de rangs $3$ et $4$, c'est-à-dire $9$ et $11$.

**Étape 2 — Calculer la médiane.**
$$Me = \frac{9 + 11}{2} = \frac{20}{2} = 10.$$
Au moins trois valeurs ($4\,;\,7\,;\,9$) sont inférieures ou égales à $10$ et au moins trois valeurs ($11\,;\,14\,;\,15$) sont supérieures ou égales à $10$. Ici, la médiane coïncide avec la moyenne, mais c'est une coïncidence : ces deux indicateurs sont de nature différente.

**Question 3 — Calculer la variance $V$ et l'écart type $\sigma$.**

**Étape 1 — Calculer les écarts à la moyenne.**
La moyenne est $\bar{x} = 10$. On soustrait $10$ à chaque valeur :
$$4 - 10 = -6, \quad 7 - 10 = -3, \quad 9 - 10 = -1,$$
$$11 - 10 = 1, \quad 14 - 10 = 4, \quad 15 - 10 = 5.$$

**Étape 2 — Élever les écarts au carré et additionner.**
Les carrés sont $36\,;\,9\,;\,1\,;\,1\,;\,16\,;\,25$. Leur somme vaut
$$36 + 9 + 1 + 1 + 16 + 25 = 88.$$

**Étape 3 — Diviser par l'effectif $n = 6$ pour obtenir la variance.**
$$V = \frac{88}{6} = \frac{44}{3} \approx 14{,}67.$$
La variance vaut donc environ $14{,}67$ (arrondi à $10^{-2}$ près).

**Étape 4 — Prendre la racine carrée pour obtenir l'écart type.**
$$\sigma = \sqrt{V} = \sqrt{\frac{44}{3}} \approx \sqrt{14{,}6667} \approx 3{,}83.$$
L'écart type vaut donc environ $3{,}83$ (arrondi à $10^{-2}$ près).

**Question 4 — Trouver la valeur $a$ à ajouter pour obtenir une moyenne de $11$.**

**Étape 1 — Exprimer la somme de la nouvelle série.**
La somme des six valeurs initiales vaut $60$. En ajoutant $a$, la nouvelle série comporte $7$ valeurs et sa somme vaut $60 + a$.

**Étape 2 — Mettre en équation la nouvelle moyenne.**
Pour que la moyenne des sept valeurs soit égale à $11$, il faut
$$\frac{60 + a}{7} = 11.$$

**Étape 3 — Résoudre l'équation.**
On multiplie les deux membres par $7$ :
$$60 + a = 11 \times 7 = 77,$$
puis on retranche $60$ :
$$a = 77 - 60 = 17.$$

**Étape 4 — Vérifier.**
Avec $a = 17$, la somme des sept valeurs vaut $60 + 17 = 77$ et la moyenne vaut $\frac{77}{7} = 11$. La valeur trouvée est correcte.

> **Conclusion.** La valeur à ajouter pour que la moyenne des sept valeurs soit égale à $11$ est $\boxed{17}$.
`,
  "2nde-statistiques-ex15": r`
**Question 1 — Calculer la moyenne pondérée actuelle.**

**Étape 1 — Calculer la somme des produits « note × coefficient ».**
$$8 \times 2 = 16, \qquad 12 \times 3 = 36, \qquad 15 \times 2 = 30.$$
En additionnant :
$$16 + 36 + 30 = 82.$$

**Étape 2 — Calculer la somme des coefficients.**
$$2 + 3 + 2 = 7.$$

**Étape 3 — Diviser et arrondir.**
La moyenne pondérée vaut
$$\bar{x} = \frac{82}{7} \approx 11{,}714.$$
Arrondie à $10^{-2}$ près, elle vaut $11{,}71$. Ce résultat est cohérent : il est compris entre la plus petite note ($8$) et la plus grande ($15$).

**Question 2 — Montrer que la nouvelle moyenne vaut $\frac{82 + 3x}{10}$.**

**Étape 1 — Exprimer la nouvelle somme pondérée.**
Le quatrième devoir a pour note $x$ et pour coefficient $3$. Il ajoute donc $3x$ à la somme des produits. La nouvelle somme des produits vaut
$$82 + 3x.$$

**Étape 2 — Exprimer le nouveau total des coefficients.**
Les coefficients sont maintenant $2$, $3$, $2$ et $3$, de somme
$$2 + 3 + 2 + 3 = 10.$$

**Étape 3 — Former le quotient et conclure.**
La moyenne pondérée est la somme des produits divisée par la somme des coefficients, donc la nouvelle moyenne vaut bien
$$\frac{82 + 3x}{10}.$$

**Question 3 — Trouver la note $x$ pour que la moyenne soit égale à $13$.**

**Étape 1 — Écrire l'équation.**
On cherche $x$ tel que
$$\frac{82 + 3x}{10} = 13.$$

**Étape 2 — Multiplier par $10$.**
En multipliant les deux membres par $10$ :
$$82 + 3x = 130.$$

**Étape 3 — Isoler $x$.**
On retranche $82$ : $3x = 130 - 82 = 48$. Puis on divise par $3$ :
$$x = \frac{48}{3} = 16.$$

**Question 4 — Vérifier que cette note est possible et conclure.**

**Étape 1 — Vérifier la condition sur la note.**
Une note sur $20$ doit être un nombre compris entre $0$ et $20$. Or $0 \le 16 \le 20$ : la note $16$ est donc possible.

**Étape 2 — Vérifier le résultat.**
Si l'élève obtient $16$ au quatrième devoir, la nouvelle moyenne vaut
$$\frac{82 + 3 \times 16}{10} = \frac{82 + 48}{10} = \frac{130}{10} = 13.$$
L'objectif est bien atteint.

> **Conclusion.** L'élève doit obtenir la note $\boxed{16}$ pour que sa moyenne devienne exactement $13$.
`,
  "2nde-statistiques-ex16": r`
**Étape 1 — Traduire « doubler » par un coefficient multiplicateur.**
Doubler une grandeur signifie la multiplier par $2$ : le coefficient multiplicateur associé vaut donc $2$.

**Étape 2 — Relier ce coefficient à un taux de hausse.**
Une hausse de $t\,\%$ correspond au coefficient multiplicateur $1 + \frac{t}{100}$. On cherche donc $t$ tel que
$$1 + \frac{t}{100} = 2.$$
En retranchant $1$ : $\frac{t}{100} = 1$, puis en multipliant par $100$ :
$$t = 100.$$
Doubler revient donc à subir une hausse de $100\,\%$.

**Étape 3 — Vérifier.**
Une hausse de $100\,\%$ fait passer une valeur de $50$ à $50 \times \left(1 + \frac{100}{100}\right) = 50 \times 2 = 100$ : la valeur a bien été doublée.

**Étape 4 — Éliminer les autres propositions.**
- Proposition A : une hausse de $50\,\%$ correspond à $CM = 1{,}5$ ; on obtient $50 \times 1{,}5 = 75$, soit une multiplication par $1{,}5$ et non par $2$.
- Proposition C : une hausse de $200\,\%$ correspond à $CM = 1 + 2 = 3$ ; la grandeur est triplée, pas doublée. C'est l'erreur fréquente qui consiste à confondre « augmenté de $100\,\%$ » et « augmenté de $200\,\%$ ».
- Proposition D : une hausse de $2\,\%$ correspond à $CM = 1{,}02$ ; la grandeur augmente très légèrement, elle n'est pas doublée.
Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $100\,\%$ ».
`,
  "2nde-statistiques-ex17": r`
**Étape 1 — Traduire la remise par un coefficient multiplicateur.**
Une remise de $30\,\%$ revient à multiplier le prix par
$$1 - \frac{30}{100} = 1 - 0{,}30 = 0{,}70.$$

**Étape 2 — Calculer le prix soldé.**
Le prix initial est $60$ €. Le prix soldé vaut
$$60 \times 0{,}70 = 42.$$

**Étape 3 — Vérifier par le montant de la remise.**
La remise s'élève à $60 \times \frac{30}{100} = 60 \times 0{,}30 = 18$ €. Le prix soldé est donc $60 - 18 = 42$ €. On obtient bien le même résultat, et le prix payé est inférieur au prix initial, comme attendu pour une remise.

> **Conclusion.** Le prix soldé du pull est $\boxed{42}$ euros.
`,
  "2nde-statistiques-ex18": r`
**Étape 1 — Rappeler la définition de l'étendue.**
L'étendue d'une série statistique est la différence entre sa plus grande valeur et sa plus petite valeur :
$$\text{étendue} = \text{maximum} - \text{minimum}.$$

**Étape 2 — Repérer les valeurs extrêmes.**
La série est $12\,;\,15\,;\,11\,;\,20\,;\,14\,;\,18$. En la rangeant par ordre croissant, on obtient $11\,;\,12\,;\,14\,;\,15\,;\,18\,;\,20$. La plus petite valeur est donc $11$ et la plus grande est $20$.

**Étape 3 — Calculer l'étendue.**
$$\text{étendue} = 20 - 11 = 9.$$

**Étape 4 — Éliminer les autres propositions.**
- Proposition A : $7 = 18 - 11$ correspond à l'écart entre la deuxième plus grande valeur et la plus petite, ce n'est pas l'étendue.
- Proposition C : $11$ est la plus petite valeur de la série, pas une différence.
- Proposition D : $20$ est la plus grande valeur de la série, pas une différence.
Seule la proposition B donne l'étendue $9$.

> **Conclusion.** La bonne réponse est la proposition B : « $9$ ».
`,
  "2nde-statistiques-ex19": r`
**Étape 1 — Identifier l'indicateur décrit.**
La différence entre la plus grande valeur et la plus petite valeur d'une série statistique s'écrit $\text{maximum} - \text{minimum}$. C'est la définition de l'étendue.

**Étape 2 — La distinguer des autres indicateurs de dispersion.**
- L'écart interquartile vaut $Q_3 - Q_1$ : il mesure la dispersion du cœur de la série et ne dépend pas seulement des valeurs extrêmes.
- La variance est la moyenne des carrés des écarts à la moyenne ; l'écart type est sa racine carrée. Ces deux indicateurs utilisent toutes les valeurs de la série, pas seulement le maximum et le minimum.
L'étendue est donc bien l'indicateur de dispersion le plus simple, qui ne dépend que des deux valeurs extrêmes.

**Étape 3 — Vérifier sur un exemple.**
Pour la série $12\,;\,15\,;\,11\,;\,20\,;\,14\,;\,18$, le maximum est $20$ et le minimum est $11$. La différence vaut $20 - 11 = 9$ : l'étendue de cette série est $9$.

> **Conclusion.** La réponse est « l'étendue ».
`,
  "2nde-statistiques-ex20": r`
**Étape 1 — Rappeler la formule du coefficient multiplicateur d'une baisse.**
Une baisse de $t\,\%$ revient à multiplier une grandeur par
$$CM = 1 - \frac{t}{100}.$$

**Étape 2 — Appliquer la formule avec $t = 15$.**
$$CM = 1 - \frac{15}{100} = 1 - 0{,}15 = 0{,}85.$$
Une baisse de $15\,\%$ correspond donc au coefficient multiplicateur $0{,}85$.

**Étape 3 — Vérifier.**
Une valeur de $100$ devient $100 \times 0{,}85 = 85$, soit une baisse de $15$ sur $100$, c'est-à-dire $15\,\%$. Le coefficient $0{,}85$ conserve donc bien $85\,\%$ de la valeur initiale.

**Étape 4 — Éliminer les autres propositions.**
- Proposition A : $0{,}15$ est la part perdue exprimée en décimal ($15\,\% = 0{,}15$), pas le coefficient qui permet de calculer la valeur restante ; une baisse de $15\,\%$ ne laisse pas $15\,\%$ de la valeur mais $85\,\%$.
- Proposition B : $1{,}15 = 1 + \frac{15}{100}$ est le coefficient d'une hausse de $15\,\%$, pas d'une baisse.
- Proposition D : $-0{,}85$ est négatif ; multiplier une grandeur positive par $-0{,}85$ donnerait un résultat négatif, ce qui n'a pas de sens pour un prix ou une quantité. De plus, le coefficient d'une baisse de $15\,\%$ est $0{,}85$, pas $-0{,}85$.
Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}85$ ».
`,
  "2nde-statistiques-ex21": r`
**Étape 1 — Traduire la baisse de $20\,\%$ par un coefficient multiplicateur.**
Une baisse de $20\,\%$ correspond à
$$CM = 1 - \frac{20}{100} = 1 - 0{,}20 = 0{,}8.$$
Après cette baisse, le prix vaut donc $0{,}8$ fois le prix initial.

**Étape 2 — Chercher le coefficient réciproque.**
Pour revenir exactement au prix initial, il faut multiplier le prix réduit par un coefficient $CM'$ tel que $0{,}8 \times CM' = 1$. Ainsi
$$CM' = \frac{1}{0{,}8} = \frac{10}{8} = 1{,}25.$$

**Étape 3 — Traduire ce coefficient en pourcentage de hausse.**
On écrit $1{,}25 = 1 + 0{,}25 = 1 + \frac{25}{100}$. Le coefficient $1{,}25$ correspond donc à une hausse de $25\,\%$.

**Étape 4 — Vérifier et éviter le piège.**
Sur un prix de $100$ € : après la baisse de $20\,\%$, il vaut $80$ € ; après la hausse de $25\,\%$, il vaut $80 \times 1{,}25 = 100$ €. On revient bien au prix initial. Attention, il ne faut pas répondre $20\,\%$ : $80 \times 1{,}20 = 96 \neq 100$, car la hausse s'applique à un prix plus petit que le prix de départ.

> **Conclusion.** Le pourcentage d'augmentation nécessaire est $\boxed{25}$ (c'est-à-dire $25\,\%$).
`,
  "2nde-statistiques-ex22": r`
**Étape 1 — Calculer l'effectif total du groupe.**
Le groupe compte $2 + 5 + 3 = 10$ élèves.

**Étape 2 — Calculer la somme des notes pondérées par les effectifs.**
Chaque note est comptée autant de fois qu'il y a d'élèves l'ayant obtenue :
$$8 \times 2 = 16, \qquad 11 \times 5 = 55, \qquad 15 \times 3 = 45.$$
La somme de toutes les notes vaut donc
$$16 + 55 + 45 = 116.$$

**Étape 3 — Diviser par l'effectif total.**
La moyenne du groupe est
$$\bar{x} = \frac{116}{10} = 11{,}6.$$

**Étape 4 — Vérifier la cohérence.**
La moyenne $11{,}6$ est bien comprise entre la plus petite note ($8$) et la plus grande ($15$). Elle est proche de $11$, ce qui est logique puisque la note $11$ est la plus fréquente (obtenue par $5$ élèves sur $10$).

> **Conclusion.** La moyenne du groupe est $\boxed{11{,}6}$.
`,
  "2nde-statistiques-ex23": r`
**Étape 1 — Repérer l'effectif et la position des valeurs.**
La série comporte $N = 12$ valeurs et elle est déjà rangée par ordre croissant :
$$2\,;\,3\,;\,5\,;\,6\,;\,8\,;\,9\,;\,10\,;\,11\,;\,13\,;\,14\,;\,16\,;\,18.$$
Dans l'ordre, $2$ est la 1re valeur, $3$ la 2e, $5$ la 3e, $6$ la 4e, $8$ la 5e, $9$ la 6e, $10$ la 7e, $11$ la 8e, $13$ la 9e, $14$ la 10e, $16$ la 11e et $18$ la 12e.

**Étape 2 — Déterminer le premier quartile $Q_1$.**
On calcule $\frac{N}{4} = \frac{12}{4} = 3$. Le nombre $3$ est entier : $Q_1$ est la 3e valeur de la série ordonnée.
$$Q_1 = 5.$$
On vérifie que $3$ valeurs sur $12$ ($2\,;\,3\,;\,5$), soit $25\,\%$, sont inférieures ou égales à $5$.

**Étape 3 — Déterminer le troisième quartile $Q_3$.**
On calcule $\frac{3N}{4} = \frac{3 \times 12}{4} = 9$. Le nombre $9$ est entier : $Q_3$ est la 9e valeur de la série ordonnée.
$$Q_3 = 13.$$
On vérifie que $9$ valeurs sur $12$, soit $75\,\%$, sont inférieures ou égales à $13$.

**Étape 4 — Calculer l'écart interquartile.**
$$\text{écart interquartile} = Q_3 - Q_1 = 13 - 5 = 8.$$

**Étape 5 — Interpréter le résultat.**
L'écart interquartile vaut $8$ : la moitié centrale des valeurs de la série (entre $Q_1$ et $Q_3$) s'étend sur $8$ unités. Pour comparaison, l'étendue totale vaut $18 - 2 = 16$ : l'écart interquartile en est la moitié, ce qui est cohérent avec une série régulièrement étalée.

> **Conclusion.** L'écart interquartile de la série est $\boxed{8}$.
`,
  "2nde-statistiques-ex24": r`
**Étape 1 — Rappeler la formule du cours.**
Pour un taux d'évolution $t$ exprimé en pourcentage, augmenter une grandeur de $t\,\%$ revient à la multiplier par le coefficient multiplicateur
$$CM = 1 + \frac{t}{100}.$$

**Étape 2 — Remplacer $t$ par $x$.**
Ici le taux de hausse est $x\,\%$, où $x$ est un nombre réel. En remplaçant $t$ par $x$ dans la formule précédente, le coefficient multiplicateur associé à cette hausse est
$$CM(x) = 1 + \frac{x}{100}.$$

**Étape 3 — Vérifier sur des exemples.**
- Pour $x = 20$, on obtient $1 + \frac{20}{100} = 1 + 0{,}20 = 1{,}20$, ce qui correspond bien à une hausse de $20\,\%$.
- Pour $x = 50$, on obtient $1 + \frac{50}{100} = 1{,}50$, ce qui correspond à une hausse de $50\,\%$.
- Pour $x = 0$, on obtient $1$ : une hausse de $0\,\%$ ne modifie pas la valeur.

**Étape 4 — Conclure sur la forme de l'expression.**
L'expression cherchée est $1 + \frac{x}{100}$. Elle peut aussi s'écrire $1 + 0{,}01x$ ou, pour la saisie dans l'application, 1+x/100.

> **Conclusion.** Le coefficient multiplicateur est $\boxed{1+\frac{x}{100}}$, soit 1+x/100.
`,
  "2nde-statistiques-ex25": r`
**Étape 1 — Analyser la proposition A.**
« La médiane est toujours égale à la moyenne. » C'est faux. Prenons la série ordonnée $1\,;\,2\,;\,3\,;\,4\,;\,100$. Elle comporte $5$ valeurs, donc sa médiane est la 3e valeur : $Me = 3$. Sa moyenne vaut
$$\bar{x} = \frac{1 + 2 + 3 + 4 + 100}{5} = \frac{110}{5} = 22.$$
Ici $Me = 3 \neq 22 = \bar{x}$. Moyenne et médiane peuvent coïncider pour certaines séries, mais ce n'est pas toujours le cas.

**Étape 2 — Analyser la proposition B.**
« Ajouter une valeur très grande à une série peut faire augmenter fortement la moyenne. » C'est vrai. Reprenons la série $1\,;\,2\,;\,3\,;\,4$, de moyenne $\frac{10}{4} = 2{,}5$. En lui ajoutant la valeur $100$, la somme passe à $110$ et l'effectif à $5$, donc la nouvelle moyenne vaut $\frac{110}{5} = 22$, contre $2{,}5$ auparavant. Une valeur très grande tire la moyenne vers le haut, car elle entre en compte dans la somme des valeurs.

**Étape 3 — Analyser la proposition C.**
« L'écart interquartile est peu sensible aux valeurs extrêmes. » C'est vrai. L'écart interquartile vaut $Q_3 - Q_1$ : il ne dépend que des premier et troisième quartiles, qui sont déterminés par le « cœur » de la série ordonnée (les valeurs centrales). Remplacer la plus grande valeur par une valeur encore plus grande, ou la plus petite par une valeur encore plus petite, ne modifie ni $Q_1$ ni $Q_3$. C'est une mesure de dispersion robuste, contrairement à l'étendue.

**Étape 4 — Analyser la proposition D.**
« L'étendue est toujours inférieure ou égale à l'écart type. » C'est faux. Pour la série $0\,;\,10$, l'étendue vaut $10 - 0 = 10$. La moyenne vaut $5$, la variance vaut
$$V = \frac{(0-5)^2 + (10-5)^2}{2} = \frac{25 + 25}{2} = 25,$$
donc l'écart type vaut $\sigma = \sqrt{25} = 5$. On a bien $10 > 5$ : l'étendue peut être très supérieure à l'écart type.

**Étape 5 — Analyser la proposition E.**
« La moyenne d'une série est toujours comprise entre sa plus petite et sa plus grande valeur. » C'est vrai. Notons $m$ la plus petite valeur de la série et $M$ la plus grande. Pour chaque valeur $x_i$, on a $m \le x_i \le M$. En sommant ces inégalités pour les $N$ valeurs : $N m \le \sum_{i=1}^{N} x_i \le N M$. En divisant par $N > 0$ : $m \le \bar{x} \le M$. La moyenne est donc bien toujours comprise entre le minimum et le maximum.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Ajouter une valeur très grande à une série peut faire augmenter fortement la moyenne. », la proposition C : « L'écart interquartile est peu sensible aux valeurs extrêmes. » et la proposition E : « La moyenne d'une série est toujours comprise entre sa plus petite et sa plus grande valeur. »
`,
  "2nde-statistiques-ex26": r`
**Étape 1 — Rappeler la définition de la variance.**
Pour une série de $N$ valeurs $x_1\,;\,\dots\,;\,x_N$ de moyenne $\bar{x}$, la variance est la moyenne des carrés des écarts à la moyenne :
$$V = \frac{1}{N}\sum_{i=1}^{N} (x_i - \bar{x})^2.$$
C'est exactement la grandeur décrite dans la question : « la moyenne des carrés des écarts à la moyenne ».

**Étape 2 — Faire le lien avec l'écart type.**
L'écart type est la racine carrée de la variance : $\sigma = \sqrt{V}$. C'est donc la variance, et non l'étendue ou l'écart interquartile, qui est définie comme la moyenne des carrés des écarts à la moyenne.

**Étape 3 — Illustrer sur un exemple.**
Pour la série $2\,;\,4\,;\,6\,;\,8\,;\,10$, la moyenne vaut $\frac{30}{5} = 6$. Les écarts à la moyenne sont $-4\,;\,-2\,;\,0\,;\,2\,;\,4$, leurs carrés valent $16\,;\,4\,;\,0\,;\,4\,;\,16$, de somme $40$. La variance vaut donc $V = \frac{40}{5} = 8$, et l'écart type $\sigma = \sqrt{8} = 2\sqrt{2} \approx 2{,}83$.

> **Conclusion.** La réponse est « variance » (la variance).
`,
  "2nde-statistiques-ex27": r`
**Étape 1 — Traduire chaque hausse par un coefficient multiplicateur.**
Une hausse de $t\,\%$ revient à multiplier le prix par
$$CM = 1 + \frac{t}{100}.$$
Comme les deux hausses sont successives et ont le même taux, le coefficient multiplicateur global est
$$CM_{\text{global}} = \left(1 + \frac{t}{100}\right) \times \left(1 + \frac{t}{100}\right) = \left(1 + \frac{t}{100}\right)^2.$$

**Étape 2 — Traduire la hausse globale de $21\,\%$.**
Une hausse globale de $21\,\%$ correspond au coefficient multiplicateur
$$1 + \frac{21}{100} = 1{,}21.$$
On obtient donc l'équation
$$\left(1 + \frac{t}{100}\right)^2 = 1{,}21.$$

**Étape 3 — Résoudre l'équation.**
Le nombre $1 + \frac{t}{100}$ est strictement positif (le prix a augmenté, donc le coefficient est supérieur à $1$). Les deux membres étant positifs, on peut prendre la racine carrée :
$$1 + \frac{t}{100} = \sqrt{1{,}21} = 1{,}1,$$
car $1{,}1^2 = 1{,}21$. On en déduit
$$\frac{t}{100} = 1{,}1 - 1 = 0{,}1, \qquad \text{puis} \qquad t = 0{,}1 \times 100 = 10.$$

**Étape 4 — Vérifier.**
Deux hausses successives de $10\,\%$ multiplient le prix par $1{,}1 \times 1{,}1 = 1{,}21$, soit une hausse globale de $21\,\%$. On remarque que deux hausses de $10\,\%$ ne donnent pas $20\,\%$ mais $21\,\%$, à cause de la seconde hausse qui s'applique au prix déjà augmenté.

> **Conclusion.** La valeur de $t$ est $\boxed{10}$ (deux hausses successives de $10\,\%$).
`,
  "2nde-statistiques-ex28": r`
**Étape 1 — Calculer la moyenne de la série.**
La somme des valeurs vaut
$$3 + 6 + 7 + 9 + 10 + 13 = 48.$$
La série comporte $6$ valeurs, donc
$$\bar{x} = \frac{48}{6} = 8.$$

**Étape 2 — Calculer les écarts à la moyenne.**
On soustrait $8$ à chaque valeur :
$$3 - 8 = -5, \quad 6 - 8 = -2, \quad 7 - 8 = -1,$$
$$9 - 8 = 1, \quad 10 - 8 = 2, \quad 13 - 8 = 5.$$

**Étape 3 — Élever les écarts au carré et additionner.**
Les carrés des écarts sont
$$25\,;\,4\,;\,1\,;\,1\,;\,4\,;\,25.$$
Leur somme vaut
$$25 + 4 + 1 + 1 + 4 + 25 = 60.$$

**Étape 4 — Calculer la variance.**
La variance est la moyenne de ces carrés :
$$V = \frac{60}{6} = 10.$$

**Étape 5 — Calculer l'écart type et arrondir.**
L'écart type est la racine carrée de la variance :
$$\sigma = \sqrt{V} = \sqrt{10} \approx 3{,}162.$$
Arrondi à $10^{-2}$ près, l'écart type vaut $3{,}16$ (le chiffre des millièmes est $2$, donc on arrondit vers le bas). Vérification : $3{,}16^2 = 9{,}9856$, valeur proche de $10$.

> **Conclusion.** L'écart type de la série est $\boxed{3{,}16}$.
`,
  "2nde-statistiques-ex29": r`
**Étape 1 — Analyser la proposition A.**
« La classe B a une moyenne supérieure à celle de la classe A. » C'est vrai : la moyenne de la classe B vaut $12$ et celle de la classe A vaut $11$, or $12 > 11$.

**Étape 2 — Analyser la proposition B.**
« Au moins la moitié des élèves de la classe B ont une note supérieure ou égale à $13$. » C'est vrai. Par définition de la médiane, au moins $50\,\%$ des valeurs d'une série sont inférieures ou égales à la médiane et au moins $50\,\%$ sont supérieures ou égales à la médiane. Comme la médiane de la classe B vaut $13$, au moins la moitié des élèves de B ont une note supérieure ou égale à $13$.

**Étape 3 — Analyser la proposition C.**
« Les notes de la classe A sont plus regroupées que celles de la classe B. » C'est faux. L'étendue mesure l'étalement total de la série : celle de la classe A vaut $8$ et celle de la classe B vaut $4$. Les notes de B sont donc plus resserrées (plus regroupées) que celles de A ; c'est la classe B qui est la plus regroupée.

**Étape 4 — Analyser la proposition D.**
« La médiane $13$ de la classe B signifie que tous les élèves de B ont au moins $13$. » C'est faux. La médiane ne donne aucune information sur le minimum de la série : elle indique seulement qu'au moins la moitié des notes atteignent $13$. L'autre moitié des élèves peut très bien avoir des notes inférieures à $13$ (par exemple $8$ ou $9$).

**Étape 5 — Analyser la proposition E.**
« L'étendue de la classe B est deux fois plus petite que celle de la classe A. » C'est vrai : l'étendue de B vaut $4$, celle de A vaut $8$, et $4 = \frac{8}{2}$. L'étendue de B est bien la moitié de celle de A.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La classe B a une moyenne supérieure à celle de la classe A. », la proposition B : « Au moins la moitié des élèves de la classe B ont une note supérieure ou égale à $13$. » et la proposition E : « L'étendue de la classe B est deux fois plus petite que celle de la classe A. »
`,
  "2nde-statistiques-ex30": r`
**Étape 1 — Retrouver la somme des $8$ notes.**
La moyenne des $8$ notes vaut $12$, donc leur somme est
$$S = 8 \times 12 = 96.$$

**Étape 2 — Calculer la somme des $7$ notes restantes.**
On retire la note $16$. La somme des $7$ notes restantes vaut donc
$$96 - 16 = 80.$$

**Étape 3 — Calculer la nouvelle moyenne et arrondir.**
La moyenne des $7$ notes restantes est
$$\frac{80}{7} \approx 11{,}4286.$$
Le chiffre des centièmes est $2$ et celui des millièmes est $8$ : en arrondissant au centième, on obtient $11{,}43$.

**Étape 4 — Éliminer les autres propositions.**
- Proposition A : $10{,}86$ correspondrait par exemple à $(96 - 20)/7 \approx 10{,}86$, c'est-à-dire en retirant $20$ au lieu de $16$ ; ce n'est pas le bon calcul.
- Proposition C : $12$ est la moyenne initiale des $8$ notes. En retirant une note $16$ supérieure à la moyenne, la moyenne des notes restantes diminue nécessairement ; elle ne peut pas rester égale à $12$.
- Proposition D : $13{,}33$ correspondrait à $80/6 \approx 13{,}33$ : on aurait divisé par $6$ au lieu de $7$ notes restantes.
Seule la proposition B est cohérente avec le calcul. On vérifie d'ailleurs que $11{,}43 < 12$, ce qui est logique puisque la note retirée ($16$) était supérieure à la moyenne.

> **Conclusion.** La bonne réponse est la proposition B : « $11{,}43$ ».
`,
};
