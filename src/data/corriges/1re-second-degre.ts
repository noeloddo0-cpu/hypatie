const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-second-degre` (Second degré : trinômes et paraboles).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-second-degre-ex1": r`
**Étape 1 — Identifier les coefficients.**
L'équation $x^2 - 3x - 10 = 0$ est une équation du second degré de la forme $ax^2 + bx + c = 0$ avec $a = 1$, $b = -3$ et $c = -10$.

**Étape 2 — Calculer le discriminant.**
$$\Delta = b^2 - 4ac = (-3)^2 - 4 \times 1 \times (-10) = 9 + 40 = 49.$$
Comme $\Delta = 49 > 0$, l'équation admet deux solutions réelles distinctes.

**Étape 3 — Calculer les deux solutions.**
On a $\sqrt{\Delta} = \sqrt{49} = 7$, donc
$$x_1 = \frac{-b - \sqrt{\Delta}}{2a} = \frac{3 - 7}{2} = \frac{-4}{2} = -2, \qquad x_2 = \frac{-b + \sqrt{\Delta}}{2a} = \frac{3 + 7}{2} = \frac{10}{2} = 5.$$
Les solutions sont donc $-2$ et $5$.

**Étape 4 — Vérifier et choisir la plus grande solution.**
On remplace dans le membre de gauche : $(-2)^2 - 3 \times (-2) - 10 = 4 + 6 - 10 = 0$ et $5^2 - 3 \times 5 - 10 = 25 - 15 - 10 = 0$. Les deux valeurs sont bien solutions ; la plus grande est $5$.

> **Conclusion.** La plus grande solution de l'équation est $\boxed{5}$.
`,
  "1re-second-degre-ex2": r`
**Étape 1 — Reconnaître le début d'un carré.**
On cherche à écrire $x^2 - 4x + 7$ sous la forme $(x - \alpha)^2 + \beta$. Or, en développant une identité remarquable,
$$(x - 2)^2 = x^2 - 4x + 4.$$
Le terme en $x$ est bien $-4x$, ce qui suggère $\alpha = 2$.

**Étape 2 — Ajuster le terme constant.**
On isole $x^2 - 4x$ :
$$x^2 - 4x = (x - 2)^2 - 4.$$
En ajoutant $7$ aux deux membres :
$$x^2 - 4x + 7 = (x - 2)^2 - 4 + 7 = (x - 2)^2 + 3.$$
On identifie ainsi $\alpha = 2$ et $\beta = 3$.

**Étape 3 — Calculer $\alpha + \beta$ et vérifier.**
$$\alpha + \beta = 2 + 3 = 5.$$
Contrôle en développant : $(x - 2)^2 + 3 = x^2 - 4x + 4 + 3 = x^2 - 4x + 7$, ce qui redonne bien le trinôme de départ.

> **Conclusion.** On a $\alpha + \beta = \boxed{5}$.
`,
  "1re-second-degre-ex3": r`
**Étape 1 — Identifier le trinôme et son coefficient dominant.**
On résout l'inéquation $x^2 - x - 6 \le 0$. Le trinôme $x^2 - x - 6$ a pour coefficients $a = 1$, $b = -1$ et $c = -6$. Comme $a = 1 > 0$, la parabole est tournée vers le haut.

**Étape 2 — Trouver les racines.**
Le discriminant vaut
$$\Delta = (-1)^2 - 4 \times 1 \times (-6) = 1 + 24 = 25, \qquad \sqrt{\Delta} = 5.$$
Les racines sont
$$x_1 = \frac{1 - 5}{2} = -2 \qquad\text{et}\qquad x_2 = \frac{1 + 5}{2} = 3.$$
On vérifie : $(x - 3)(x + 2) = x^2 - x - 6$.

**Étape 3 — Étudier le signe et conclure.**
Un trinôme de coefficient dominant positif est négatif entre ses racines et positif à l'extérieur. Comme l'inégalité est large ($\le 0$), les racines sont incluses :
$$x^2 - x - 6 \le 0 \iff x \in [-2\,;\,3].$$

**Étape 4 — Éliminer les autres propositions.**
- La proposition A donne $[-2\,;\,3]$ : c'est la bonne.
- La proposition B correspond aux valeurs où le trinôme est positif ou nul ($x \le -2$ ou $x \ge 3$).
- La proposition C permute les racines : $-3$ et $2$ ne sont pas racines, car $(-3)^2 - (-3) - 6 = 6 \neq 0$.
- La proposition D cumule l'erreur de signe sur les racines et le mauvais intervalle (extérieur).

> **Conclusion.** La bonne réponse est la proposition A : « $[-2\,;\,3]$ ».
`,
  "1re-second-degre-ex4": r`
**Étape 1 — Traduire « solution double ».**
L'équation $x^2 + mx + 9 = 0$ est du second degré avec $a = 1$, $b = m$ et $c = 9$. Une équation du second degré admet une solution double si et seulement si son discriminant est nul.

**Étape 2 — Calculer le discriminant et le résoudre.**
$$\Delta = b^2 - 4ac = m^2 - 4 \times 1 \times 9 = m^2 - 36.$$
On résout $\Delta = 0$ :
$$m^2 - 36 = 0 \iff m^2 = 36 \iff m = 6 \quad\text{ou}\quad m = -6.$$

**Étape 3 — Choisir la valeur positive et vérifier.**
La valeur positive demandée est $m = 6$. Pour $m = 6$, l'équation devient $x^2 + 6x + 9 = 0$, soit $(x + 3)^2 = 0$, qui admet bien la solution double $x = -3$. (Pour $m = -6$, on obtient $(x - 3)^2 = 0$, de solution double $x = 3$.)

> **Conclusion.** L'équation admet une solution double pour la valeur positive $\boxed{6}$.
`,
  "1re-second-degre-ex5": r`
**Étape 1 — Identifier les coefficients du trinôme.**
Soit $f(x) = 2x^2 + 4x - 6$. On cherche les réels $x$ tels que $f(x) = 0$, avec $a = 2$, $b = 4$ et $c = -6$.

**Étape 2 — Calculer le discriminant et les racines.**
$$\Delta = b^2 - 4ac = 4^2 - 4 \times 2 \times (-6) = 16 + 48 = 64, \qquad \sqrt{\Delta} = 8.$$
Les racines sont
$$x_1 = \frac{-4 - 8}{2 \times 2} = \frac{-12}{4} = -3 \qquad\text{et}\qquad x_2 = \frac{-4 + 8}{4} = \frac{4}{4} = 1.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
On contrôle : $f(1) = 2 + 4 - 6 = 0$ et $f(-3) = 2 \times 9 + 4 \times (-3) - 6 = 18 - 12 - 6 = 0$.
- La proposition A ($1$) et la proposition B ($-3$) sont les deux racines : ce sont les bonnes réponses.
- La proposition C ($3$) donne $f(3) = 18 + 12 - 6 = 24 \neq 0$.
- La proposition D ($-1$) donne $f(-1) = 2 - 4 - 6 = -8 \neq 0$.
- La proposition E ($\frac32$) donne $f\left(\frac32\right) = 2 \times \frac94 + 4 \times \frac32 - 6 = \frac92 + 6 - 6 = \frac92 \neq 0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$ » et la proposition B : « $-3$ ».
`,
  "1re-second-degre-ex6": r`
**Étape 1 — Chercher une racine évidente.**
Soit $P(x) = 3x^2 - 7x + 2$. On teste $x = 2$ :
$$P(2) = 3 \times 2^2 - 7 \times 2 + 2 = 12 - 14 + 2 = 0.$$
Donc $2$ est une racine de $P$.

**Étape 2 — Calculer le discriminant et la seconde racine.**
$$\Delta = (-7)^2 - 4 \times 3 \times 2 = 49 - 24 = 25, \qquad \sqrt{\Delta} = 5.$$
Les deux racines sont
$$x_1 = \frac{7 - 5}{2 \times 3} = \frac{2}{6} = \frac13 \qquad\text{et}\qquad x_2 = \frac{7 + 5}{6} = \frac{12}{6} = 2.$$
On peut aussi retrouver la seconde racine par le produit : $x_1 x_2 = \frac{c}{a} = \frac23$, donc $x_1 = \frac{2/3}{2} = \frac13$.

**Étape 3 — Factoriser et vérifier.**
Pour un trinôme de racines $x_1$ et $x_2$, on a $P(x) = a(x - x_1)(x - x_2)$ :
$$3x^2 - 7x + 2 = 3\left(x - \frac13\right)(x - 2) = (3x - 1)(x - 2).$$
En effet, $3\left(x - \frac13\right) = 3x - 1$. On contrôle en développant : $(x - 2)(3x - 1) = 3x^2 - x - 6x + 2 = 3x^2 - 7x + 2$.

> **Conclusion.** Pour tout réel $x$, $3x^2 - 7x + 2 = \boxed{(x - 2)(3x - 1)}$.
`,
  "1re-second-degre-ex7": r`
**Étape 1 — Choisir l'inconnue et exprimer les dimensions.**
Notons $x$ la largeur de l'enclos (les deux côtés perpendiculaires au mur) et $L$ la longueur parallèle au mur. Le grillage couvre trois côtés : deux largeurs et une longueur, donc
$$2x + L = 20 \iff L = 20 - 2x.$$
Pour que les dimensions soient strictement positives, il faut $x > 0$ et $20 - 2x > 0$, soit $0 < x < 10$.

**Étape 2 — Exprimer l'aire.**
L'aire du rectangle est
$$A(x) = x \times L = x(20 - 2x) = 20x - 2x^2 = -2x^2 + 20x.$$
C'est un trinôme du second degré avec $a = -2 < 0$ : la parabole est tournée vers le bas, l'aire admet donc un maximum.

**Étape 3 — Mettre $A(x)$ sous forme canonique.**
On factorise par $-2$ :
$$A(x) = -2(x^2 - 10x) = -2\bigl((x - 5)^2 - 25\bigr) = -2(x - 5)^2 + 50.$$

**Étape 4 — Lire le maximum.**
Comme $(x - 5)^2 \ge 0$ pour tout réel $x$, on a $-2(x - 5)^2 \le 0$, donc $A(x) \le 50$, avec égalité si et seulement si $x = 5$. Cette valeur est bien dans l'intervalle $]0\,;\,10[$. Pour $x = 5$ m, la longueur vaut $L = 20 - 2 \times 5 = 10$ m, qui est positive.

> **Conclusion.** L'aire maximale possible est $\boxed{50}$ m².
`,
  "1re-second-degre-ex8": r`
**Étape 1 — Factoriser le trinôme.**
On résout $x^2 - 5x + 6 = 0$. On cherche deux nombres de somme $5$ et de produit $6$ : ce sont $2$ et $3$. Ainsi
$$x^2 - 5x + 6 = (x - 2)(x - 3).$$
On peut aussi calculer $\Delta = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1$, d'où les racines $x_1 = \frac{5 - 1}{2} = 2$ et $x_2 = \frac{5 + 1}{2} = 3$.

**Étape 2 — Calculer la somme des solutions.**
Les deux solutions réelles sont $2$ et $3$, leur somme vaut $2 + 3 = 5$.

**Étape 3 — Contrôler avec la somme des racines.**
Pour $ax^2 + bx + c = 0$, la somme des racines vaut $-\frac{b}{a}$. Ici $a = 1$ et $b = -5$, donc
$$x_1 + x_2 = -\frac{-5}{1} = 5.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** La somme des deux solutions est $\boxed{5}$.
`,
  "1re-second-degre-ex9": r`
**Étape 1 — Identifier les coefficients.**
Le trinôme $3x^2 - 5x + 2$ est de la forme $ax^2 + bx + c$ avec $a = 3$, $b = -5$ et $c = 2$.

**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta = b^2 - 4ac = (-5)^2 - 4 \times 3 \times 2 = 25 - 24 = 1.$$
Attention au signe de $b$ : $(-5)^2 = 25$ et non $-25$.

**Étape 3 — Interpréter et vérifier.**
Comme $\Delta = 1 > 0$, le trinôme admet deux racines réelles distinctes. On peut le vérifier : $\sqrt{\Delta} = 1$, donc les racines sont $\frac{5 - 1}{6} = \frac23$ et $\frac{5 + 1}{6} = 1$ ; on contrôle $3 \times 1^2 - 5 \times 1 + 2 = 0$.

> **Conclusion.** Le discriminant du trinôme est $\boxed{1}$.
`,
  "1re-second-degre-ex10": r`
**Étape 1 — Reconnaître le début d'un carré.**
On cherche la forme canonique de $x^2 - 6x + 11$. Le terme en $x$ est $-6x$, donc on pense à $(x - 3)^2$ :
$$(x - 3)^2 = x^2 - 6x + 9.$$

**Étape 2 — Ajuster le terme constant.**
On isole $x^2 - 6x$ :
$$x^2 - 6x = (x - 3)^2 - 9.$$
En ajoutant $11$ :
$$x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2.$$
La forme canonique est donc $(x - 3)^2 + 2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
En développant : $(x - 3)^2 + 2 = x^2 - 6x + 9 + 2 = x^2 - 6x + 11$, ce qui convient : la proposition A est la bonne.
- La proposition B, $(x - 3)^2 - 2$, se développe en $x^2 - 6x + 7$.
- La proposition C, $(x + 3)^2 + 2$, se développe en $x^2 + 6x + 11$ (signe du terme en $x$ faux).
- La proposition D, $(x - 3)^2 + 9$, se développe en $x^2 - 6x + 18$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-3)^2 + 2$ ».
`,
  "1re-second-degre-ex11": r`
**Étape 1 — Traduire la condition sur le signe.**
On cherche les entiers relatifs $m$ tels que $x^2 + mx + 9 > 0$ pour tout réel $x$. Ici $a = 1 > 0$ : la parabole est tournée vers le haut. Un trinôme de coefficient dominant positif est strictement positif sur $\mathbb{R}$ si et seulement s'il n'a aucune racine réelle, c'est-à-dire si et seulement si $\Delta < 0$. (Si $\Delta = 0$, le trinôme s'annule en une valeur et n'est donc pas strictement positif partout.)

**Étape 2 — Calculer et résoudre $\Delta < 0$.**
$$\Delta = b^2 - 4ac = m^2 - 4 \times 1 \times 9 = m^2 - 36.$$
$$\Delta < 0 \iff m^2 - 36 < 0 \iff m^2 < 36 \iff -6 < m < 6.$$
En effet, $m^2 < 36$ équivaut à $\lvert m \rvert < 6$.

**Étape 3 — Dénombrer les entiers relatifs.**
Les entiers $m$ strictement compris entre $-6$ et $6$ sont
$$-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5.$$
Il y en a $5$ négatifs, $1$ nul et $5$ positifs, soit $5 + 1 + 5 = 11$. Les bornes $-6$ et $6$ sont exclues, car pour elles $\Delta = 0$ et le trinôme s'annule (par exemple pour $m = 6$, $x^2 + 6x + 9 = (x + 3)^2$ s'annule en $-3$).

> **Conclusion.** Il y a $\boxed{11}$ entiers relatifs $m$ qui conviennent.
`,
  "1re-second-degre-ex12": r`
**Étape 1 — Se ramener à une comparaison avec $0$.**
On résout $(x - 1)^2 > 4$, ce qui équivaut à $(x - 1)^2 - 4 > 0$. On reconnaît une différence de carrés :
$$(x - 1)^2 - 4 = (x - 1)^2 - 2^2 = (x - 1 - 2)(x - 1 + 2) = (x - 3)(x + 1).$$

**Étape 2 — Étudier le signe du produit.**
Le produit $(x - 3)(x + 1)$ s'annule en $x = -1$ et $x = 3$. C'est un trinôme de coefficient dominant $1 > 0$, il est donc positif à l'extérieur de ses racines :
$$(x - 1)^2 > 4 \iff x < -1 \quad\text{ou}\quad x > 3.$$
On retrouve le même résultat avec la valeur absolue : $\sqrt{(x-1)^2} = \lvert x - 1 \rvert$, donc $(x - 1)^2 > 4 \iff \lvert x - 1 \rvert > 2 \iff x - 1 < -2$ ou $x - 1 > 2$.

**Étape 3 — Restreindre à la branche $x < 1$ et chercher le plus grand entier.**
Les solutions réelles de l'inéquation sont les réels de $]-\infty\,;\,-1[ \cup ]3\,;\,+\infty[$. L'énoncé impose de plus $x < 1$ : seuls les réels de $]-\infty\,;\,-1[$ conviennent donc (la branche $]3\,;\,+\infty[$ est entièrement au-dessus de $1$). Les entiers solutions sont donc
$$\dots, -5, -4, -3, -2.$$
En effet, $x = -2$ donne $(-2 - 1)^2 = (-3)^2 = 9 > 4$, tandis que $x = -1$ donne $(-1 - 1)^2 = (-2)^2 = 4$, valeur exclue car l'inégalité est stricte. Tout entier plus petit que $-2$ convient aussi, mais le plus grand d'entre eux est $-2$.

**Étape 4 — Vérifier.**
Pour $x = -2$ : $x < 1$ et $(x - 1)^2 = 9 > 4$. Pour $x = -1$ : $(x - 1)^2 = 4$, qui n'est pas strictement supérieur à $4$. Le plus grand entier relatif strictement inférieur à $1$ qui vérifie $(x - 1)^2 > 4$ est donc bien $-2$.

> **Conclusion.** Le plus grand entier relatif $x < 1$ tel que $(x - 1)^2 > 4$ est $\boxed{-2}$.
`,
  "1re-second-degre-ex13": r`
**Étape 1 — Relier $\lvert a - b \rvert$ à $(a - b)^2$.**
Pour tout réel $t$, $\lvert t \rvert = \sqrt{t^2}$. En particulier $\lvert a - b \rvert = \sqrt{(a - b)^2}$. On cherche donc d'abord la valeur de $(a - b)^2$.

**Étape 2 — Exprimer $(a - b)^2$ avec la somme et le produit.**
On développe :
$$(a - b)^2 = a^2 - 2ab + b^2.$$
D'autre part,
$$(a + b)^2 = a^2 + 2ab + b^2.$$
En retranchant $4ab$ à cette dernière égalité :
$$(a + b)^2 - 4ab = a^2 + 2ab + b^2 - 4ab = a^2 - 2ab + b^2 = (a - b)^2.$$
Ainsi $(a - b)^2 = (a + b)^2 - 4ab$.

**Étape 3 — Remplacer par les valeurs données.**
On sait que $a + b = 7$ et $ab = -8$ :
$$(a - b)^2 = 7^2 - 4 \times (-8) = 49 + 32 = 81.$$

**Étape 4 — En déduire $\lvert a - b \rvert$.**
Comme $(a - b)^2 = 81 > 0$,
$$\lvert a - b \rvert = \sqrt{81} = 9.$$
Contrôle : $a$ et $b$ sont les racines de $t^2 - 7t - 8 = 0$, qui se factorise en $(t - 8)(t + 1)$ ; on peut prendre $a = 8$ et $b = -1$, et alors $\lvert 8 - (-1) \rvert = 9$.

> **Conclusion.** On a $\lvert a - b \rvert = \boxed{9}$.
`,
  "1re-second-degre-ex14": r`
**Question 1 — Montrer que $f(x) = 4 - (x - 1)^2$.**

**Étape 1 — Développer le carré.**
On développe $(x - 1)^2$ avec l'identité remarquable :
$$(x - 1)^2 = x^2 - 2 \times x \times 1 + 1^2 = x^2 - 2x + 1.$$

**Étape 2 — Calculer $4 - (x - 1)^2$ et conclure.**
$$4 - (x - 1)^2 = 4 - (x^2 - 2x + 1) = 4 - x^2 + 2x - 1 = -x^2 + 2x + 3 = f(x).$$
L'égalité est donc vraie pour tout réel $x$.

**Question 2 — Résoudre $f(x) = 0$, puis $f(x) \ge 0$.**

**Étape 1 — Résoudre $f(x) = 0$.**
En utilisant la forme de la question 1 :
$$f(x) = 0 \iff 4 - (x - 1)^2 = 0 \iff (x - 1)^2 = 4.$$
Un réel $u$ vérifie $u^2 = 4$ si et seulement si $u = 2$ ou $u = -2$, donc
$$x - 1 = 2 \quad\text{ou}\quad x - 1 = -2 \iff x = 3 \quad\text{ou}\quad x = -1.$$
L'ensemble des solutions est $S_0 = \{-1\,;\,3\}$.

**Étape 2 — Résoudre $f(x) \ge 0$.**
$$f(x) \ge 0 \iff 4 - (x - 1)^2 \ge 0 \iff (x - 1)^2 \le 4 \iff \lvert x - 1 \rvert \le 2.$$
Or $\lvert x - 1 \rvert \le 2 \iff -2 \le x - 1 \le 2 \iff -1 \le x \le 3$. Donc l'ensemble des solutions est $[-1\,;\,3]$.
On contrôle avec la règle du signe : le trinôme $-x^2 + 2x + 3$ a pour coefficient dominant $-1 < 0$, il est donc positif entre ses racines $-1$ et $3$ et négatif à l'extérieur.

**Question 3 — Discuter le nombre de solutions de $f(x) = a$ selon $a$.**

**Étape 1 — Se ramener à une équation du type $X^2 = k$.**
$$f(x) = a \iff 4 - (x - 1)^2 = a \iff (x - 1)^2 = 4 - a.$$
Posons $k = 4 - a$. Le nombre de solutions de $(x - 1)^2 = k$ est le nombre de réels $u = x - 1$ tels que $u^2 = k$ :
- si $k < 0$, aucun réel n'a de carré négatif : $0$ solution ;
- si $k = 0$, $u = 0$ est l'unique solution : $1$ solution ;
- si $k > 0$, $u = \sqrt{k}$ ou $u = -\sqrt{k}$ : $2$ solutions.

**Étape 2 — Traduire selon les valeurs de $a$.**
Comme $k = 4 - a$ :
- Si $a > 4$, alors $4 - a < 0$ : l'équation n'a aucune solution.
- Si $a = 4$, alors $(x - 1)^2 = 0$, donc $x = 1$ : une seule solution.
- Si $a < 4$, alors $4 - a > 0$ et l'équation admet deux solutions : $x = 1 - \sqrt{4 - a}$ et $x = 1 + \sqrt{4 - a}$.
On peut relire ce résultat sur la parabole : son sommet est $S(1\,;\,4)$ et elle est tournée vers le bas ; la droite horizontale d'équation $y = a$ coupe la courbe en deux points si $a < 4$, en un seul point (le sommet) si $a = 4$, et ne la coupe pas si $a > 4$.

**Question 4 — Trouver le plus grand entier relatif $a$ donnant exactement deux solutions.**

**Étape 1 — Utiliser la discussion précédente.**
D'après la question 3, l'équation $f(x) = a$ admet exactement deux solutions si et seulement si $a < 4$.

**Étape 2 — Chercher le plus grand entier relatif strictement inférieur à $4$.**
Les entiers relatifs inférieurs à $4$ sont $3, 2, 1, 0, -1, \dots$ ; le plus grand d'entre eux est $3$.
Contrôle : pour $a = 3$, $(x - 1)^2 = 1$ donne $x = 0$ ou $x = 2$, soit bien deux solutions ; pour $a = 4$, une seule solution ; pour $a = 5$, aucune.

> **Conclusion.** La plus grande valeur entière de $a$ pour laquelle l'équation $f(x) = a$ admet exactement deux solutions est $\boxed{3}$.
`,
  "1re-second-degre-ex15": r`
**Question 1 — Justifier que $x$ et $y$ sont les deux solutions de $t^2 - 6t + 4 = 0$, puis résoudre cette équation.**

**Étape 1 — Développer $(t - x)(t - y)$.**
Pour tout réel $t$,
$$(t - x)(t - y) = t^2 - ty - xt + xy = t^2 - (x + y)t + xy.$$
Or $x + y = 6$ et $xy = 4$, donc
$$(t - x)(t - y) = t^2 - 6t + 4.$$

**Étape 2 — Justifier le lien avec l'équation.**
Un produit de deux facteurs est nul si et seulement si l'un des facteurs est nul :
$$t^2 - 6t + 4 = 0 \iff (t - x)(t - y) = 0 \iff t = x \quad\text{ou}\quad t = y.$$
Les réels $x$ et $y$ sont donc exactement les deux solutions (éventuellement égales) de l'équation $t^2 - 6t + 4 = 0$. On peut aussi le voir par les relations coefficients-racines : dans $t^2 - 6t + 4$, la somme des racines vaut $-\frac{-6}{1} = 6$ et le produit vaut $\frac41 = 4$.

**Étape 3 — Résoudre $t^2 - 6t + 4 = 0$.**
$$\Delta = (-6)^2 - 4 \times 1 \times 4 = 36 - 16 = 20 > 0, \qquad \sqrt{\Delta} = \sqrt{20} = 2\sqrt5.$$
Les solutions sont
$$t = \frac{6 - 2\sqrt5}{2} = 3 - \sqrt5 \qquad\text{et}\qquad t = \frac{6 + 2\sqrt5}{2} = 3 + \sqrt5.$$
Ainsi $\{x\,;\,y\} = \{3 - \sqrt5\,;\,3 + \sqrt5\}$ (sans savoir lequel est $x$ et lequel est $y$).

**Question 2 — Calculer $x^2 + y^2$.**

**Étape 1 — Utiliser une identité remarquable.**
$$(x + y)^2 = x^2 + 2xy + y^2 \iff x^2 + y^2 = (x + y)^2 - 2xy.$$

**Étape 2 — Remplacer par les valeurs données.**
$$x^2 + y^2 = 6^2 - 2 \times 4 = 36 - 8 = 28.$$
Contrôle avec $x = 3 + \sqrt5$ et $y = 3 - \sqrt5$ : $x^2 = 14 + 6\sqrt5$ et $y^2 = 14 - 6\sqrt5$, la somme vaut bien $28$.

**Question 3 — Montrer que $x^3 + y^3 = (x + y)^3 - 3xy(x + y)$, puis calculer $x^3 + y^3$.**

**Étape 1 — Développer $(x + y)^3$.**
$$(x + y)^3 = (x + y)(x + y)^2 = (x + y)(x^2 + 2xy + y^2) = x^3 + 2x^2y + xy^2 + x^2y + 2xy^2 + y^3,$$
soit
$$(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3.$$

**Étape 2 — Factoriser les termes croisés.**
$$3x^2y + 3xy^2 = 3xy(x + y).$$
Donc
$$(x + y)^3 = x^3 + y^3 + 3xy(x + y).$$
En isolant $x^3 + y^3$ :
$$x^3 + y^3 = (x + y)^3 - 3xy(x + y).$$

**Étape 3 — Calculer $x^3 + y^3$.**
Avec $x + y = 6$ et $xy = 4$ :
$$x^3 + y^3 = 6^3 - 3 \times 4 \times 6 = 216 - 72 = 144.$$

**Question 4 — Donner la valeur de $x^3 + y^3$.**

**Étape 1 — Conclure et vérifier par le calcul direct.**
La question 3 donne $x^3 + y^3 = 144$. On peut le contrôler avec $x = 3 + \sqrt5$ :
$$(3 + \sqrt5)^3 = (3 + \sqrt5)(14 + 6\sqrt5) = 42 + 18\sqrt5 + 14\sqrt5 + 30 = 72 + 32\sqrt5.$$
De même, en remplaçant $\sqrt5$ par $-\sqrt5$, $(3 - \sqrt5)^3 = 72 - 32\sqrt5$. La somme vaut bien $72 + 72 = 144$.

> **Conclusion.** On obtient $x^3 + y^3 = \boxed{144}$.
`,
  "1re-second-degre-ex16": r`
**Étape 1 — Identifier les coefficients.**
L'équation $2x^2 + 3x + 4 = 0$ est du second degré avec $a = 2$, $b = 3$ et $c = 4$.

**Étape 2 — Calculer le discriminant.**
$$\Delta = b^2 - 4ac = 3^2 - 4 \times 2 \times 4 = 9 - 32 = -23.$$

**Étape 3 — Interpréter le signe de $\Delta$.**
Comme $\Delta = -23 < 0$, l'équation n'admet aucune solution réelle.
On peut le vérifier avec la forme canonique :
$$2x^2 + 3x + 4 = 2\left(x + \frac34\right)^2 + \frac{23}{8}.$$
En effet, $2\left(x^2 + \frac32 x\right) + 4 = 2\left[\left(x + \frac34\right)^2 - \frac{9}{16}\right] + 4 = 2\left(x + \frac34\right)^2 - \frac98 + \frac{32}{8} = 2\left(x + \frac34\right)^2 + \frac{23}{8}$.
Comme $2\left(x + \frac34\right)^2 \ge 0$, le trinôme est toujours supérieur ou égal à $\frac{23}{8} > 0$ : il ne s'annule jamais.

**Étape 4 — Éliminer les autres propositions.**
- La proposition A (« Aucune ») est correcte.
- La proposition B (« Une seule ») correspondrait à $\Delta = 0$.
- La proposition C (« Deux ») correspondrait à $\Delta > 0$.
- La proposition D (« Une infinité ») est impossible : un trinôme non nul a au plus deux racines.

> **Conclusion.** La bonne réponse est la proposition A : « Aucune ».
`,
  "1re-second-degre-ex17": r`
**Étape 1 — Mettre $-1$ en facteur devant les termes en $x$.**
Pour $f(x) = -x^2 + 4x + 1$, on factorise par $-1$ les deux premiers termes :
$$f(x) = -(x^2 - 4x) + 1.$$
Attention : en factorisant par $-1$, le signe de $4x$ change.

**Étape 2 — Faire apparaître le début d'un carré.**
On sait que $(x - 2)^2 = x^2 - 4x + 4$, donc
$$x^2 - 4x = (x - 2)^2 - 4.$$
En remplaçant dans $f(x)$ :
$$f(x) = -\bigl((x - 2)^2 - 4\bigr) + 1 = -(x - 2)^2 + 4 + 1 = -(x - 2)^2 + 5.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
On développe pour contrôler :
$$-(x - 2)^2 + 5 = -(x^2 - 4x + 4) + 5 = -x^2 + 4x - 4 + 5 = -x^2 + 4x + 1 = f(x).$$
La proposition A, $-(x - 2)^2 + 5$, est donc la bonne. On lit aussi que le sommet de la parabole est $S(2\,;\,5)$.
- La proposition B, $(x - 2)^2 + 5$, se développe en $x^2 - 4x + 9$ (coefficient de $x^2$ faux).
- La proposition C, $-(x + 2)^2 + 5$, se développe en $-x^2 - 4x + 1$ (signe du terme en $x$ faux).
- La proposition D, $-(x - 2)^2 - 3$, se développe en $-x^2 + 4x - 7$.

> **Conclusion.** La bonne réponse est la proposition A : « $-(x-2)^2 + 5$ ».
`,
  "1re-second-degre-ex18": r`
**Étape 1 — Identifier le trinôme.**
On résout l'inéquation stricte $x^2 + 4x + 1 < 0$. Le trinôme a pour coefficients $a = 1$, $b = 4$ et $c = 1$, avec $a = 1 > 0$.

**Étape 2 — Calculer le discriminant.**
$$\Delta = b^2 - 4ac = 4^2 - 4 \times 1 \times 1 = 16 - 4 = 12 > 0.$$
Donc $\sqrt{\Delta} = \sqrt{12} = \sqrt{4 \times 3} = 2\sqrt3$, et le trinôme admet deux racines réelles distinctes.

**Étape 3 — Calculer les racines.**
$$x_1 = \frac{-4 - 2\sqrt3}{2} = -2 - \sqrt3 \qquad\text{et}\qquad x_2 = \frac{-4 + 2\sqrt3}{2} = -2 + \sqrt3.$$
On a bien $x_1 < x_2$ car $\sqrt3 > 0$.

**Étape 4 — Dresser le tableau de signes et conclure.**
Comme $a = 1 > 0$, le trinôme est positif à l'extérieur des racines et négatif entre les racines. L'inégalité est stricte, donc les racines sont exclues :
$$S = \left]-2 - \sqrt3\,;\,-2 + \sqrt3\right[.$$
Contrôle numérique : $\sqrt3 \approx 1{,}732$, donc $x_1 \approx -3{,}732$ et $x_2 \approx -0{,}268$. Pour $x = -2$, le trinôme vaut $4 - 8 + 1 = -3 < 0$ : $-2$ est bien solution.
Élimination des autres propositions :
- La proposition A correspond à l'intervalle ouvert entre les racines : c'est la bonne réponse.
- La proposition B utilise des crochets fermés, or les racines annulent le trinôme et ne conviennent pas pour une inégalité stricte.
- La proposition C correspond aux valeurs où le trinôme est strictement positif ($x < x_1$ ou $x > x_2$).
- La proposition D donne l'intervalle entre les racines de $x^2 - 3$, sans rapport avec $x^2 + 4x + 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left]-2-\sqrt3\,;\,-2+\sqrt3\right[$ ».
`,
  "1re-second-degre-ex19": r`
**Étape 1 — Préciser le domaine et poser le changement de variable.**
L'expression $\frac{1}{x^2}$ n'a pas de sens pour $x = 0$, donc $0$ n'est pas solution. Pour $x \neq 0$, on pose $X = x^2$. Alors $X > 0$ et $\frac{1}{x^2} = \frac{1}{X}$. L'équation devient
$$X + \frac{1}{X} = 3.$$

**Étape 2 — Se ramener à une équation du second degré.**
Comme $X > 0$, on multiplie les deux membres par $X$ :
$$X^2 + 1 = 3X \iff X^2 - 3X + 1 = 0.$$
Le discriminant vaut
$$\Delta = (-3)^2 - 4 \times 1 \times 1 = 9 - 4 = 5 > 0.$$
Les solutions sont
$$X_1 = \frac{3 - \sqrt5}{2} \qquad\text{et}\qquad X_2 = \frac{3 + \sqrt5}{2}.$$

**Étape 3 — Vérifier que $X_1$ et $X_2$ sont strictement positifs.**
On a $\sqrt5 < \sqrt9 = 3$, donc $3 - \sqrt5 > 0$ et $X_1 > 0$ ; de même $X_2 > 0$. Les deux valeurs conviennent. (Numériquement, $X_1 \approx 0{,}382$ et $X_2 \approx 2{,}618$.)

**Étape 4 — Revenir à $x$ et compter les solutions.**
Pour chaque $X > 0$, l'équation $x^2 = X$ admet exactement deux solutions réelles distinctes : $x = \sqrt{X}$ et $x = -\sqrt{X}$.
- Pour $X_1 = \frac{3 - \sqrt5}{2}$ : $x = \sqrt{X_1}$ ou $x = -\sqrt{X_1}$.
- Pour $X_2 = \frac{3 + \sqrt5}{2}$ : $x = \sqrt{X_2}$ ou $x = -\sqrt{X_2}$.
Comme $X_1 \neq X_2$, leurs racines carrées sont différentes, et les quatre nombres $\pm\sqrt{X_1}$, $\pm\sqrt{X_2}$ sont deux à deux distincts (deux positifs distincts, deux négatifs distincts). L'équation admet donc exactement $4$ solutions réelles.

**Étape 5 — Éliminer les autres propositions.**
- La proposition A ($0$ solution) est fausse : on vient d'en trouver quatre.
- Les propositions B ($1$ solution) et C ($2$ solutions) correspondent à l'oubli du signe $\pm$ ou d'une des deux valeurs de $X$.
- La proposition D ($4$ solutions) est la bonne réponse.
Contrôle : pour $X = 1$, $X + \frac1X = 2 < 3$, et pour $X = 2$, $X + \frac1X = 2{,}5 < 3$ ; pour $X = 3$, $3 + \frac13 \approx 3{,}33 > 3$. La fonction $X \mapsto X + \frac1X$ passe donc par la valeur $3$ pour deux valeurs de $X$ positives, ce qui confirme les quatre solutions en $x$.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».
`,
  "1re-second-degre-ex20": r`
**Étape 1 — Principe : remplacer $x$ par $2$ dans chaque trinôme.**
Un trinôme s'annule pour $x = 2$ si et seulement si la valeur obtenue en remplaçant $x$ par $2$ est égale à $0$.

**Étape 2 — Calculer la valeur de chaque trinôme en $x = 2$.**
- Proposition A : $x^2 - 5x + 6$ donne $2^2 - 5 \times 2 + 6 = 4 - 10 + 6 = 0$. Elle s'annule en $2$.
- Proposition B : $2x^2 - 3x - 2$ donne $2 \times 2^2 - 3 \times 2 - 2 = 8 - 6 - 2 = 0$. Elle s'annule en $2$.
- Proposition C : $x^2 - 3x + 5$ donne $2^2 - 3 \times 2 + 5 = 4 - 6 + 5 = 3 \neq 0$. Elle ne convient pas (on peut aussi noter que $\Delta = 9 - 20 = -11 < 0$, ce trinôme ne s'annule jamais).
- Proposition D : $3x^2 - 5x - 2$ donne $3 \times 2^2 - 5 \times 2 - 2 = 12 - 10 - 2 = 0$. Elle s'annule en $2$.
- Proposition E : $x^2 + x - 4$ donne $2^2 + 2 - 4 = 4 + 2 - 4 = 2 \neq 0$. Elle ne convient pas.

**Étape 3 — Vérifier par la factorisation.**
Les trinômes qui s'annulent en $2$ se factorisent par $(x - 2)$ :
- $x^2 - 5x + 6 = (x - 2)(x - 3)$ ;
- $2x^2 - 3x - 2 = (x - 2)(2x + 1)$, car $(x - 2)(2x + 1) = 2x^2 + x - 4x - 2 = 2x^2 - 3x - 2$ ;
- $3x^2 - 5x - 2 = (x - 2)(3x + 1)$, car $(x - 2)(3x + 1) = 3x^2 + x - 6x - 2 = 3x^2 - 5x - 2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 - 5x + 6$ », la proposition B : « $2x^2 - 3x - 2$ » et la proposition D : « $3x^2 - 5x - 2$ ».
`,
  "1re-second-degre-ex21": r`
**Étape 1 — Calculer le discriminant et les racines.**
Soit $f(x) = 2x^2 - 8x + 6$, avec $a = 2$, $b = -8$ et $c = 6$.
$$\Delta = (-8)^2 - 4 \times 2 \times 6 = 64 - 48 = 16, \qquad \sqrt{\Delta} = 4.$$
Les racines sont
$$x_1 = \frac{8 - 4}{2 \times 2} = \frac{4}{4} = 1 \qquad\text{et}\qquad x_2 = \frac{8 + 4}{4} = \frac{12}{4} = 3.$$

**Étape 2 — Étudier la proposition A.**
Pour un trinôme de racines $x_1$ et $x_2$, on a $f(x) = a(x - x_1)(x - x_2)$. Ici, pour tout réel $x$,
$$f(x) = 2(x - 1)(x - 3).$$
La proposition A est vraie.

**Étape 3 — Étudier la proposition B.**
Développons $2(x - 2)^2 - 2$ :
$$2(x - 2)^2 - 2 = 2(x^2 - 4x + 4) - 2 = 2x^2 - 8x + 8 - 2 = 2x^2 - 8x + 6 = f(x).$$
La proposition B est vraie. On pouvait aussi calculer $\alpha = -\frac{b}{2a} = 2$ et $\beta = f(2) = 8 - 16 + 6 = -2$.

**Étape 4 — Étudier la proposition C.**
La proposition C affirme $f(x) > 0$ pour tout réel $x$. Or $f(2) = 2 \times 4 - 16 + 6 = -2 < 0$, donc c'est faux. Plus précisément, comme $a = 2 > 0$, le trinôme est négatif entre ses racines, c'est-à-dire sur $]1\,;\,3[$.

**Étape 5 — Étudier la proposition D.**
De la forme canonique $f(x) = 2(x - 2)^2 - 2$, on tire $2(x - 2)^2 \ge 0$, donc $f(x) \ge -2$ pour tout réel $x$, avec égalité si et seulement si $x - 2 = 0$, c'est-à-dire $x = 2$. Le minimum de $f$ sur $\mathbb{R}$ vaut bien $-2$, atteint en $x = 2$. La proposition D est vraie.

**Étape 6 — Étudier la proposition E.**
L'équation $f(x) = 0$ a pour solutions $x_1 = 1$ et $x_2 = 3$ (puisque $\Delta = 16 > 0$). Elle admet deux solutions et non une seule : la proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = 2(x-1)(x-3)$ pour tout réel $x$ », la proposition B : « La forme canonique de $f$ est $f(x) = 2(x-2)^2 - 2$ » et la proposition D : « Le minimum de $f$ sur $\mathbb{R}$ vaut $-2$, atteint en $x = 2$ ».
`,
  "1re-second-degre-ex22": r`
**Étape 1 — Identifier les coefficients et la formule de l'abscisse du sommet.**
Soit $f(x) = 2x^2 + 8x + 3$, avec $a = 2$, $b = 8$ et $c = 3$. Pour un trinôme $ax^2 + bx + c$ ($a \neq 0$), l'abscisse du sommet de la parabole est
$$\alpha = -\frac{b}{2a}.$$

**Étape 2 — Calculer l'abscisse du sommet.**
$$\alpha = -\frac{8}{2 \times 2} = -\frac{8}{4} = -2.$$

**Étape 3 — Calculer l'ordonnée du sommet.**
L'ordonnée est $\beta = f(\alpha) = f(-2)$ :
$$\beta = 2 \times (-2)^2 + 8 \times (-2) + 3 = 2 \times 4 - 16 + 3 = 8 - 16 + 3 = -5.$$

**Étape 4 — Vérifier par la forme canonique.**
Mettons $f$ sous forme canonique :
$$f(x) = 2(x^2 + 4x) + 3 = 2\bigl((x + 2)^2 - 4\bigr) + 3 = 2(x + 2)^2 - 8 + 3 = 2(x + 2)^2 - 5.$$
On lit bien le sommet $S(-2\,;\,-5)$.

> **Conclusion.** L'ordonnée du sommet de la parabole est $\boxed{-5}$.
`,
  "1re-second-degre-ex23": r`
**Étape 1 — Identifier les coefficients.**
Le trinôme $3x^2 + 15x - 7$ a pour coefficients $a = 3$, $b = 15$ et $c = -7$. L'énoncé affirme qu'il admet deux racines réelles ; on peut le vérifier rapidement.

**Étape 2 — Vérifier que les deux racines sont réelles.**
$$\Delta = b^2 - 4ac = 15^2 - 4 \times 3 \times (-7) = 225 + 84 = 309 > 0.$$
Le trinôme admet donc bien deux racines réelles distinctes, notées $x_1$ et $x_2$.

**Étape 3 — Appliquer la formule de la somme des racines.**
Pour $ax^2 + bx + c = 0$, on a $x_1 + x_2 = -\frac{b}{a}$. Ici
$$x_1 + x_2 = -\frac{15}{3} = -5.$$
Aucun calcul de racine n'est nécessaire.

**Étape 4 — Contrôler avec les formules explicites.**
Les racines sont $x_1 = \frac{-15 - \sqrt{309}}{6}$ et $x_2 = \frac{-15 + \sqrt{309}}{6}$. Leur somme vaut
$$\frac{-15 - \sqrt{309} - 15 + \sqrt{309}}{6} = \frac{-30}{6} = -5,$$
ce qui confirme le résultat.

> **Conclusion.** La somme des deux racines est $\boxed{-5}$.
`,
  "1re-second-degre-ex24": r`
**Étape 1 — Factoriser le trinôme.**
Soit $P(x) = x^2 - 5x + 4$. On cherche deux nombres de somme $5$ et de produit $4$ : ce sont $1$ et $4$. Donc
$$x^2 - 5x + 4 = (x - 1)(x - 4).$$
On vérifie : $(x - 1)(x - 4) = x^2 - 4x - x + 4 = x^2 - 5x + 4$.

**Étape 2 — Déterminer l'intervalle solution.**
Le trinôme admet les racines $1$ et $4$, et son coefficient dominant est $a = 1 > 0$. Il est donc strictement négatif entre ses racines :
$$x^2 - 5x + 4 < 0 \iff 1 < x < 4 \iff x \in ]1\,;\,4[.$$

**Étape 3 — Compter les entiers relatifs solutions.**
Les entiers strictement compris entre $1$ et $4$ sont $2$ et $3$. Il y en a donc $2$.
Vérification : $P(2) = 4 - 10 + 4 = -2 < 0$, $P(3) = 9 - 15 + 4 = -2 < 0$ ; en revanche $P(1) = 0$ et $P(4) = 0$, et l'inégalité est stricte, donc $1$ et $4$ ne conviennent pas. De même $P(0) = 4 > 0$ et $P(5) = 25 - 25 + 4 = 4 > 0$.

> **Conclusion.** Il existe $\boxed{2}$ entiers relatifs solutions de l'inéquation ($x = 2$ et $x = 3$).
`,
  "1re-second-degre-ex25": r`
**Étape 1 — Exprimer le produit en fonction d'une seule variable.**
De $x + y = 12$ on tire $y = 12 - x$. Le produit vaut alors
$$P(x) = xy = x(12 - x) = 12x - x^2 = -x^2 + 12x.$$
Ici $x$ peut être n'importe quel réel, donc $P$ est définie sur $\mathbb{R}$.

**Étape 2 — Mettre $P(x)$ sous forme canonique.**
On factorise par $-1$ :
$$P(x) = -(x^2 - 12x).$$
Or $(x - 6)^2 = x^2 - 12x + 36$, donc $x^2 - 12x = (x - 6)^2 - 36$. Ainsi
$$P(x) = -\bigl((x - 6)^2 - 36\bigr) = 36 - (x - 6)^2.$$

**Étape 3 — Lire le maximum.**
Pour tout réel $x$, $(x - 6)^2 \ge 0$, donc $-(x - 6)^2 \le 0$ et $P(x) = 36 - (x - 6)^2 \le 36$.
Il y a égalité si et seulement si $(x - 6)^2 = 0$, c'est-à-dire $x = 6$. Alors $y = 12 - 6 = 6$, et le produit vaut bien $xy = 6 \times 6 = 36$.

> **Conclusion.** La valeur maximale possible du produit $xy$ est $\boxed{36}$.
`,
  "1re-second-degre-ex26": r`
**Étape 1 — Traduire « solution double » en condition sur le discriminant.**
L'équation $x^2 - (m + 1)x + 4 = 0$ est du second degré avec $a = 1$, $b = -(m + 1)$ et $c = 4$. Elle admet une solution double si et seulement si son discriminant est nul.

**Étape 2 — Calculer le discriminant.**
$$\Delta = b^2 - 4ac = \bigl(-(m + 1)\bigr)^2 - 4 \times 1 \times 4 = (m + 1)^2 - 16.$$
En effet, le carré d'un nombre est le même que celui de son opposé : $\bigl(-(m + 1)\bigr)^2 = (m + 1)^2$.

**Étape 3 — Résoudre $\Delta = 0$.**
$$(m + 1)^2 - 16 = 0 \iff (m + 1)^2 = 16 \iff m + 1 = 4 \quad\text{ou}\quad m + 1 = -4.$$
On obtient $m = 3$ ou $m = -5$.

**Étape 4 — Vérifier et choisir la plus grande valeur.**
- Pour $m = 3$ : l'équation devient $x^2 - 4x + 4 = 0$, soit $(x - 2)^2 = 0$, de solution double $x = 2$.
- Pour $m = -5$ : l'équation devient $x^2 + 4x + 4 = 0$, soit $(x + 2)^2 = 0$, de solution double $x = -2$.
Les deux valeurs conviennent ; la plus grande est $3$.

> **Conclusion.** La plus grande valeur de $m$ donnant une solution double est $\boxed{3}$.
`,
  "1re-second-degre-ex27": r`
**Étape 1 — Poser un changement de variable.**
L'équation $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$ fait apparaître deux fois la même expression $x^2 - 3x$. Posons
$$X = x^2 - 3x.$$
L'équation devient
$$X^2 - 2X - 8 = 0.$$

**Étape 2 — Résoudre l'équation en $X$.**
$$\Delta = (-2)^2 - 4 \times 1 \times (-8) = 4 + 32 = 36, \qquad \sqrt{\Delta} = 6.$$
Les solutions sont
$$X_1 = \frac{2 - 6}{2} = -2 \qquad\text{et}\qquad X_2 = \frac{2 + 6}{2} = 4.$$
On pouvait aussi factoriser : $X^2 - 2X - 8 = (X - 4)(X + 2)$.

**Étape 3 — Traiter le cas $X = 4$.**
$$x^2 - 3x = 4 \iff x^2 - 3x - 4 = 0.$$
Le discriminant de cette équation en $x$ vaut $\Delta = (-3)^2 - 4 \times 1 \times (-4) = 9 + 16 = 25$, donc
$$x = \frac{3 - 5}{2} = -1 \qquad\text{ou}\qquad x = \frac{3 + 5}{2} = 4.$$
Ce cas donne deux solutions : $-1$ et $4$.

**Étape 4 — Traiter le cas $X = -2$.**
$$x^2 - 3x = -2 \iff x^2 - 3x + 2 = 0.$$
Le discriminant vaut $\Delta = (-3)^2 - 4 \times 1 \times 2 = 9 - 8 = 1$, donc
$$x = \frac{3 - 1}{2} = 1 \qquad\text{ou}\qquad x = \frac{3 + 1}{2} = 2.$$
Ce cas donne deux solutions : $1$ et $2$.

**Étape 5 — Compter les solutions et vérifier.**
Les quatre nombres $-1$, $4$, $1$ et $2$ sont deux à deux distincts ; l'équation admet donc exactement $4$ solutions réelles. On contrôle par exemple $x = 4$ : $x^2 - 3x = 16 - 12 = 4$, donc $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 16 - 8 - 8 = 0$. Pour $x = 2$ : $x^2 - 3x = 4 - 6 = -2$, donc $(-2)^2 - 2 \times (-2) - 8 = 4 + 4 - 8 = 0$.

> **Conclusion.** L'équation admet $\boxed{4}$ solutions réelles ($-1$, $1$, $2$ et $4$).
`,
  "1re-second-degre-ex28": r`
**Étape 1 — Identifier les coefficients et calculer le discriminant.**
Soit $P(x) = -2x^2 + 5x + 3$, avec $a = -2$, $b = 5$ et $c = 3$.
$$\Delta = b^2 - 4ac = 5^2 - 4 \times (-2) \times 3 = 25 + 24 = 49.$$
Comme $\Delta = 49 > 0$, le trinôme admet deux racines réelles distinctes et se factorise.

**Étape 2 — Calculer les deux racines.**
$$\sqrt{\Delta} = 7, \qquad x_1 = \frac{-5 - 7}{2 \times (-2)} = \frac{-12}{-4} = 3, \qquad x_2 = \frac{-5 + 7}{-4} = \frac{2}{-4} = -\frac12.$$
On vérifie : $P(3) = -2 \times 9 + 15 + 3 = -18 + 18 = 0$ et $P\left(-\frac12\right) = -2 \times \frac14 + 5 \times \left(-\frac12\right) + 3 = -\frac12 - \frac52 + 3 = 0$.

**Étape 3 — Factoriser avec des coefficients entiers.**
La formule de factorisation donne
$$-2x^2 + 5x + 3 = -2(x - 3)\left(x + \frac12\right).$$
On distribue le $-2$ dans le facteur $\left(x + \frac12\right)$ :
$$-2\left(x + \frac12\right) = -2x - 1 = -(2x + 1).$$
Ainsi
$$-2x^2 + 5x + 3 = (x - 3)\bigl(-(2x + 1)\bigr) = (3 - x)(2x + 1).$$

**Étape 4 — Vérifier en développant.**
$$(3 - x)(2x + 1) = 6x + 3 - 2x^2 - x = -2x^2 + 5x + 3.$$
L'égalité est bien vérifiée pour tout réel $x$.

> **Conclusion.** Pour tout réel $x$, $-2x^2 + 5x + 3 = \boxed{(3 - x)(2x + 1)}$.
`,
  "1re-second-degre-ex29": r`
**Étape 1 — Mettre $f(x)$ sous forme canonique.**
Soit $f(x) = 3x^2 - 12x + 1$. On factorise par $3$ devant les termes en $x$ :
$$f(x) = 3(x^2 - 4x) + 1.$$
Or $(x - 2)^2 = x^2 - 4x + 4$, donc $x^2 - 4x = (x - 2)^2 - 4$. En remplaçant :
$$f(x) = 3\bigl((x - 2)^2 - 4\bigr) + 1 = 3(x - 2)^2 - 12 + 1 = 3(x - 2)^2 - 11.$$

**Étape 2 — Identifier le sommet et le sens de variation.**
On lit la forme canonique $f(x) = 3(x - 2)^2 - 11$ : le sommet de la parabole est $S(2\,;\,-11)$ et le coefficient $a = 3 > 0$, donc la parabole est tournée vers le haut.
Une fonction du second degré avec $a > 0$ est décroissante sur $]-\infty\,;\,\alpha]$ et croissante sur $[\alpha\,;\,+\infty[$, où $\alpha$ est l'abscisse du sommet. Ici $\alpha = 2$.

**Étape 3 — Conclure sur l'intervalle demandé et vérifier.**
L'intervalle $]-\infty\,;\,2]$ est exactement situé à gauche du sommet, donc $f$ y est décroissante (et même strictement décroissante : pour $x_1 < x_2 \le 2$, on a $(x_1 - 2)^2 > (x_2 - 2)^2$, donc $f(x_1) > f(x_2)$).
Contrôle avec la dérivée : $f'(x) = 6x - 12 = 6(x - 2)$, qui est strictement négatif pour $x < 2$ et nul en $x = 2$.

> **Conclusion.** La réponse est « décroissante » : la fonction $f$ est décroissante sur $]-\infty\,;\,2]$.
`,
  "1re-second-degre-ex30": r`
**Étape 1 — Étudier le signe de chaque facteur.**
L'inéquation est $(x - 1)(x - 5) < 0$. Le produit s'annule pour $x = 1$ et $x = 5$, valeurs exclues car l'inégalité est stricte. Le facteur $x - 1$ est positif pour $x > 1$ et négatif pour $x < 1$ ; le facteur $x - 5$ est positif pour $x > 5$ et négatif pour $x < 5$.

**Étape 2 — Dresser le tableau de signes.**
On distingue trois intervalles :
- Si $x < 1$ : $x - 1 < 0$ et $x - 5 < 0$, donc le produit de deux nombres négatifs est positif.
- Si $1 < x < 5$ : $x - 1 > 0$ et $x - 5 < 0$, donc le produit est négatif.
- Si $x > 5$ : $x - 1 > 0$ et $x - 5 > 0$, donc le produit est positif.
En $x = 1$ et $x = 5$, le produit vaut $0$, ce qui ne vérifie pas l'inégalité stricte.

**Étape 3 — Donner l'ensemble des solutions.**
Le produit est strictement négatif exactement lorsque $1 < x < 5$. Les bornes $1$ et $5$ sont exclues :
$$S = ]1\,;\,5[.$$
On peut aussi le voir comme un trinôme : $(x - 1)(x - 5) = x^2 - 6x + 5$ a pour coefficient dominant $1 > 0$, il est donc négatif entre ses racines $1$ et $5$.

> **Conclusion.** L'ensemble des solutions est $S = \boxed{\left]1\,;\,5\right[}$, c'est-à-dire « ]1;5[ ».
`,
};
