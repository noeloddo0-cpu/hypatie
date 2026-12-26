const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-equations` (Équations, inéquations et tableaux de signes).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-equations-ex1": r`
**Étape 1 — Regrouper les termes en $x$ dans le membre de gauche.**
On commence par soustraire $3x$ aux deux membres :
$$5x - 7 - 3x = 3x + 5 - 3x \iff 2x - 7 = 5.$$

**Étape 2 — Isoler le terme en $x$.**
On ajoute $7$ aux deux membres :
$$2x - 7 + 7 = 5 + 7 \iff 2x = 12.$$
En divisant les deux membres par $2 \neq 0$, on obtient
$$x = \frac{12}{2} = 6.$$

**Étape 3 — Vérifier la solution.**
Dans le membre de gauche : $5 \times 6 - 7 = 30 - 7 = 23$.
Dans le membre de droite : $3 \times 6 + 5 = 18 + 5 = 23$.
Les deux membres sont égaux, donc $6$ est bien solution et $S = \{6\}$.

> **Conclusion.** L'équation admet pour solution $\boxed{6}$.
`,
  "2nde-equations-ex2": r`
**Étape 1 — Appliquer la règle du produit nul.**
Un produit de deux facteurs est nul si et seulement si l'un au moins des facteurs est nul. Ici
$$(x-2)(3x+1) = 0 \iff x-2 = 0 \quad\text{ou}\quad 3x+1 = 0.$$

**Étape 2 — Résoudre les deux équations du premier degré.**
- $x - 2 = 0 \iff x = 2$.
- $3x + 1 = 0 \iff 3x = -1 \iff x = -\dfrac{1}{3}$.

L'ensemble des solutions est donc $S = \left\{-\dfrac{1}{3}\,;\,2\right\}$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $x = 2$ : $(2-2)(3 \times 2 + 1) = 0 \times 7 = 0$. Pour $x = -\dfrac{1}{3}$ : $\left(-\dfrac{1}{3}-2\right)\left(3 \times \left(-\dfrac{1}{3}\right)+1\right) = \left(-\dfrac{7}{3}\right) \times 0 = 0$.
La proposition A donne $-2$ et $\frac{1}{3}$ (erreurs de signe), la proposition C garde $\frac{1}{3}$ au lieu de $-\frac{1}{3}$, et la proposition D donne deux valeurs négatives. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{2\,;\,-\frac13\}$ ».
`,
  "2nde-equations-ex3": r`
**Étape 1 — Se ramener à une différence de carrés.**
On retranche $9$ aux deux membres :
$$x^2 = 9 \iff x^2 - 9 = 0.$$
Or $9 = 3^2$ et $x^2 - 3^2 = (x - 3)(x + 3)$ d'après l'identité $a^2 - b^2 = (a-b)(a+b)$. Donc
$$x^2 = 9 \iff (x - 3)(x + 3) = 0.$$

**Étape 2 — Résoudre avec la règle du produit nul.**
$$(x-3)(x+3) = 0 \iff x - 3 = 0 \quad\text{ou}\quad x + 3 = 0 \iff x = 3 \quad\text{ou}\quad x = -3.$$
On peut aussi écrire directement : $x^2 = 9 \iff x = \sqrt{9} = 3$ ou $x = -\sqrt{9} = -3$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
$3^2 = 9$ et $(-3)^2 = 9$, donc $-3$ et $3$ sont bien solutions. La proposition A oublie la solution négative, la proposition B oublie la solution positive, et la proposition D affirme à tort qu'il n'y a aucune solution : seule la proposition C donne les deux racines.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-3\,;\,3\}$ ».
`,
  "2nde-equations-ex4": r`
**Étape 1 — Regrouper les termes en $x$ dans le membre de gauche.**
On soustrait $5x$ aux deux membres :
$$2x - 3 - 5x > 5x + 6 - 5x \iff -3x - 3 > 6.$$

**Étape 2 — Isoler le terme en $x$.**
On ajoute $3$ aux deux membres :
$$-3x - 3 + 3 > 6 + 3 \iff -3x > 9.$$

**Étape 3 — Diviser par un nombre strictement négatif.**
On divise les deux membres par $-3 < 0$ : le sens de l'inégalité change.
$$-3x > 9 \iff x < \frac{9}{-3} = -3.$$
L'ensemble des solutions est donc $S = ]-\infty\,;\,-3[$.

**Étape 4 — Vérifier et éliminer les distracteurs.**
Pour $x = -4$ : $2 \times (-4) - 3 = -11$ et $5 \times (-4) + 6 = -14$, et $-11 > -14$ est vrai. Pour $x = 0$ : $-3 > 6$ est faux, donc $0$ n'est pas solution, ce qui exclut $]3\,;\,+\infty[$ et $]-\infty\,;\,3[$. La proposition A correspond à $x > -3$ (sens non inversé) et la proposition C à $x > 3$ (signe de $9$ oublié).

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-3[$ ».
`,
  "2nde-equations-ex5": r`
**Étape 1 — Déterminer la valeur interdite.**
Le quotient $\frac{x-1}{x+2}$ est défini si et seulement si son dénominateur est non nul :
$$x + 2 \neq 0 \iff x \neq -2.$$
Donc $-2$ est une valeur interdite, à exclure de tout intervalle de solutions.

**Étape 2 — Étudier le signe du numérateur et du dénominateur.**
- $x - 1$ s'annule en $1$ et est négatif pour $x < 1$, positif pour $x > 1$.
- $x + 2$ s'annule en $-2$ et est négatif pour $x < -2$, positif pour $x > -2$.

**Étape 3 — Dresser le tableau de signes du quotient.**
- Sur $]-\infty\,;\,-2[$ : numérateur négatif et dénominateur négatif, le quotient est positif.
- Sur $]-2\,;\,1[$ : numérateur négatif et dénominateur positif, le quotient est négatif.
- En $x = 1$ : le quotient vaut $0$, donc $1$ est solution de l'inégalité large.
- Sur $]1\,;\,+\infty[$ : les deux facteurs sont positifs, le quotient est positif.

**Étape 4 — Conclure et éliminer les distracteurs.**
En réunissant les intervalles où le quotient est positif ou nul, et en excluant la valeur interdite $-2$ :
$$S = ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[.$$
La proposition A contient la valeur interdite $-2$ et donne le mauvais signe entre les racines ; la proposition C oublie d'exclure $-2$ et se trompe de signe ; la proposition D inclut $-2$.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-2[ \cup [1\,;\,+\infty[$ ».
`,
  "2nde-equations-ex6": r`
**Étape 1 — Poser la condition de définition.**
La fonction $f(x) = \frac{1}{x^2-4}$ existe si et seulement si son dénominateur est non nul :
$$x^2 - 4 \neq 0.$$

**Étape 2 — Factoriser et résoudre l'équation auxiliaire.**
On reconnaît une différence de deux carrés : $x^2 - 4 = x^2 - 2^2 = (x-2)(x+2)$. Ainsi
$$x^2 - 4 = 0 \iff (x-2)(x+2) = 0 \iff x = 2 \quad\text{ou}\quad x = -2.$$
Les valeurs interdites sont donc $2$ et $-2$.

**Étape 3 — Conclure et éliminer les distracteurs.**
L'ensemble de définition est $\mathbb{R}$ privé de $-2$ et $2$ :
$$D_f = \mathbb{R} \setminus \{-2\,;\,2\}.$$
La proposition A est fausse car $f$ n'est pas définie en $\pm 2$ ; la proposition C est l'intervalle où $x^2 - 4 < 0$, ce n'est pas un ensemble de définition ; la proposition D oublie la valeur interdite $-2$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R} \setminus \{-2\,;\,2\}$ ».
`,
  "2nde-equations-ex7": r`
**Étape 1 — Utiliser la racine évidente $1$.**
Si $1$ est racine du polynôme $P(x) = x^2 + 2x - 3$, alors $P(x)$ se factorise par $(x - 1)$. Il existe donc un réel $a$ tel que
$$x^2 + 2x - 3 = (x - 1)(x + a).$$

**Étape 2 — Développer et identifier le coefficient $a$.**
On développe le membre de droite :
$$(x - 1)(x + a) = x^2 + ax - x - a = x^2 + (a - 1)x - a.$$
En identifiant avec $x^2 + 2x - 3$, on obtient $a - 1 = 2$ et $-a = -3$, c'est-à-dire $a = 3$ dans les deux cas. Donc
$$x^2 + 2x - 3 = (x - 1)(x + 3).$$

**Étape 3 — Vérifier en développant.**
$$(x - 1)(x + 3) = x^2 + 3x - x - 3 = x^2 + 2x - 3.$$
On retrouve bien le polynôme de départ ; les racines sont $1$ et $-3$.

> **Conclusion.** La forme factorisée est $\boxed{(x-1)(x+3)}$.
`,
  "2nde-equations-ex8": r`
**Étape 1 — Regrouper les termes en $x$ dans le membre de gauche.**
On soustrait $5x$ aux deux membres :
$$3x - 7 - 5x = 5x + 1 - 5x \iff -2x - 7 = 1.$$
On ajoute ensuite $7$ aux deux membres :
$$-2x - 7 + 7 = 1 + 7 \iff -2x = 8.$$
On pouvait aussi écrire directement $3x - 5x = 1 + 7$.

**Étape 2 — Diviser par le coefficient de $x$.**
On divise les deux membres par $-2 \neq 0$ :
$$x = \frac{8}{-2} = -4.$$
L'ensemble des solutions est $S = \{-4\}$.

**Étape 3 — Vérifier la solution.**
Dans le membre de gauche : $3 \times (-4) - 7 = -12 - 7 = -19$.
Dans le membre de droite : $5 \times (-4) + 1 = -20 + 1 = -19$.
Les deux membres sont égaux, donc $-4$ est bien la solution de l'équation.

> **Conclusion.** La solution de l'équation est $\boxed{-4}$.
`,
  "2nde-equations-ex9": r`
**Étape 1 — Déterminer la valeur interdite et la racine du numérateur.**
Le quotient existe si et seulement si $x + 1 \neq 0$, soit $x \neq -1$ : $-1$ est valeur interdite. Le numérateur $x - 2$ s'annule en $x = 2$.

**Étape 2 — Étudier le signe de chaque facteur.**
- $x + 1 < 0$ pour $x < -1$ et $x + 1 > 0$ pour $x > -1$.
- $x - 2 < 0$ pour $x < 2$ et $x - 2 > 0$ pour $x > 2$.

**Étape 3 — Dresser le tableau de signes du quotient.**
- Sur $]-\infty\,;\,-1[$ : numérateur négatif et dénominateur négatif, le quotient est positif.
- Sur $]-1\,;\,2[$ : numérateur négatif et dénominateur positif, le quotient est négatif.
- En $x = 2$ : le quotient s'annule.
- Sur $]2\,;\,+\infty[$ : numérateur positif et dénominateur positif, le quotient est positif.

**Étape 4 — Conclure et éliminer les distracteurs.**
On veut $\frac{x-2}{x+1} \ge 0$ : on garde les zones où le quotient est positif ou nul, donc
$$S = ]-\infty\,;\,-1[ \cup [2\,;\,+\infty[.$$
La proposition A contient la valeur interdite $-1$ et correspond à la zone négative ; la proposition C inclut $-1$ ; la proposition D inclut $-1$ et exclut $2$, alors que $2$ est solution puisque le quotient s'y annule.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-1[ \cup [2\,;\,+\infty[$ ».
`,
  "2nde-equations-ex10": r`
**Étape 1 — Factoriser par $x$.**
Tous les termes contiennent $x$, donc
$$x^3 - 4x = x(x^2 - 4).$$

**Étape 2 — Reconnaître une différence de deux carrés.**
On a $x^2 - 4 = x^2 - 2^2 = (x - 2)(x + 2)$, d'où la factorisation complète
$$x^3 - 4x = x(x - 2)(x + 2).$$

**Étape 3 — Appliquer la règle du produit nul.**
$$x^3 - 4x = 0 \iff x(x - 2)(x + 2) = 0 \iff x = 0 \quad\text{ou}\quad x = 2 \quad\text{ou}\quad x = -2.$$

**Étape 4 — Compter et vérifier les solutions.**
L'équation admet donc trois solutions réelles distinctes : $-2$, $0$ et $2$. On vérifie : $(-2)^3 - 4(-2) = -8 + 8 = 0$, $0^3 - 4 \times 0 = 0$ et $2^3 - 4 \times 2 = 8 - 8 = 0$.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions réelles.
`,
  "2nde-equations-ex11": r`
**Étape 1 — Calculer le discriminant.**
L'équation $x^2 + mx + 4 = 0$ est du second degré avec $a = 1$, $b = m$ et $c = 4$. Son discriminant vaut
$$\Delta = b^2 - 4ac = m^2 - 4 \times 1 \times 4 = m^2 - 16.$$

**Étape 2 — Traduire « aucune solution réelle ».**
Une équation du second degré n'admet aucune solution réelle si et seulement si $\Delta < 0$. Il faut donc
$$m^2 - 16 < 0 \iff m^2 < 16.$$

**Étape 3 — Résoudre l'inéquation en $m$.**
$m^2 - 16 = (m - 4)(m + 4)$, donc
$$m^2 < 16 \iff (m - 4)(m + 4) < 0 \iff -4 < m < 4.$$
Ainsi $m \in ]-4\,;\,4[$.

**Étape 4 — Éliminer les distracteurs.**
La proposition B inclut $m = -4$ et $m = 4$, pour lesquels $\Delta = 0$ et l'équation possède une solution double, donc pas « aucune solution ». La proposition C correspond à $\Delta > 0$, donc à deux solutions réelles. La proposition D ne retient que les $m$ positifs : elle oublie par exemple $m = 0$, pour lequel $x^2 + 4 = 0$ n'a aucune solution réelle.

> **Conclusion.** La bonne réponse est la proposition A : « $m \in ]-4\,;\,4[$ ».
`,
  "2nde-equations-ex12": r`
**Étape 1 — Étudier le signe du produit.**
Le produit $(n - 2)(n - 5)$ a pour racines $2$ et $5$. Le premier facteur est négatif avant $2$, positif après ; le second est négatif avant $5$, positif après. Le produit est donc positif sur $]-\infty\,;\,2[$, nul en $2$ et en $5$, et négatif sur $]2\,;\,5[$.

**Étape 2 — Résoudre l'inéquation dans $\mathbb{R}$.**
$$(n - 2)(n - 5) \le 0 \iff n \in [2\,;\,5].$$

**Étape 3 — Restreindre aux entiers naturels.**
Les entiers naturels appartenant à $[2\,;\,5]$ sont $2$, $3$, $4$ et $5$, soit quatre valeurs.

**Étape 4 — Vérifier chaque valeur.**
- $n = 2$ : $(0)(-3) = 0 \le 0$, vrai.
- $n = 3$ : $(1)(-2) = -2 \le 0$, vrai.
- $n = 4$ : $(2)(-1) = -2 \le 0$, vrai.
- $n = 5$ : $(3)(0) = 0 \le 0$, vrai.
- $n = 1$ : $(-1)(-4) = 4 > 0$, faux ; $n = 6$ : $(4)(1) = 4 > 0$, faux.

> **Conclusion.** Il y a $\boxed{4}$ entiers naturels solutions.
`,
  "2nde-equations-ex13": r`
**Étape 1 — Mettre le problème en équations.**
Soient $l$ et $L$ les longueurs des deux côtés du rectangle, en cm, avec $0 < l \le L$. Le périmètre donne
$$2(l + L) = 28 \iff l + L = 14,$$
et l'aire donne $l \times L = 45$.

**Étape 2 — Former une équation du second degré.**
On tire $L = 14 - l$ de la première relation et on reporte dans la seconde :
$$l(14 - l) = 45 \iff 14l - l^2 = 45 \iff l^2 - 14l + 45 = 0.$$

**Étape 3 — Résoudre l'équation du second degré.**
$$\Delta = (-14)^2 - 4 \times 1 \times 45 = 196 - 180 = 16, \qquad \sqrt{\Delta} = 4.$$
Les deux solutions sont
$$l_1 = \frac{14 - 4}{2} = 5 \qquad\text{et}\qquad l_2 = \frac{14 + 4}{2} = 9.$$
Si $l = 5$, alors $L = 9$ ; si $l = 9$, alors $L = 5$. Les dimensions sont donc $5$ cm et $9$ cm.

**Étape 4 — Vérifier et éliminer les distracteurs.**
Périmètre : $2(9 + 5) = 28$ cm. Aire : $9 \times 5 = 45$ cm². La proposition B a bien une somme de $14$ mais une aire de $40$ ; la proposition C une aire de $24$ ; la proposition D une aire de $48$.

> **Conclusion.** La bonne réponse est la proposition A : « $9$ cm et $5$ cm ».
`,
  "2nde-equations-ex14": r`
**Question 1 — Préciser la valeur interdite.**

**Étape 1 — Identifier la condition d'existence du quotient.**
Le quotient $\frac{2x - 3}{x + 1}$ n'est défini que si son dénominateur est non nul :
$$x + 1 \neq 0 \iff x \neq -1.$$
La valeur interdite est donc $-1$.

**Question 2 — Montrer que l'inéquation équivaut à $\frac{x - 4}{x + 1} \le 0$.**

**Étape 1 — Retrancher $1$ aux deux membres.**
Pour $x \neq -1$, soustraire un même nombre aux deux membres conserve le sens de l'inégalité :
$$\frac{2x - 3}{x + 1} \le 1 \iff \frac{2x - 3}{x + 1} - 1 \le 0.$$

**Étape 2 — Mettre au même dénominateur.**
$$\frac{2x - 3}{x + 1} - 1 = \frac{2x - 3}{x + 1} - \frac{x + 1}{x + 1} = \frac{2x - 3 - (x + 1)}{x + 1} = \frac{2x - 3 - x - 1}{x + 1} = \frac{x - 4}{x + 1}.$$
Donc, pour $x \neq -1$, l'inéquation équivaut bien à $\frac{x - 4}{x + 1} \le 0$.

**Question 3 — Dresser le tableau de signes de $\frac{x - 4}{x + 1}$ et résoudre.**

**Étape 1 — Étudier le signe de chaque facteur.**
Le numérateur $x - 4$ s'annule en $4$, est négatif pour $x < 4$ et positif pour $x > 4$. Le dénominateur $x + 1$ s'annule en $-1$ (valeur interdite), est négatif pour $x < -1$ et positif pour $x > -1$.

**Étape 2 — Dresser le tableau de signes du quotient.**
- Sur $]-\infty\,;\,-1[$ : négatif divisé par négatif, le quotient est positif.
- Sur $]-1\,;\,4[$ : négatif divisé par positif, le quotient est négatif.
- En $x = 4$ : le quotient s'annule.
- Sur $]4\,;\,+\infty[$ : positif divisé par positif, le quotient est positif.

**Étape 3 — Conclure.**
On cherche les valeurs pour lesquelles le quotient est négatif ou nul : $4$ est solution, $-1$ est exclue. Donc
$$S = ]-1\,;\,4].$$

**Question 4 — Compter les entiers relatifs solutions.**

**Étape 1 — Lister les entiers de $S$.**
Les entiers relatifs appartenant à $]-1\,;\,4]$ sont $0$, $1$, $2$, $3$ et $4$.

**Étape 2 — Compter.**
Il y en a $5$ : la réponse à saisir est le nombre d'entiers relatifs solutions.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs solutions de l'inéquation.
`,
  "2nde-equations-ex15": r`
**Question 1 — Développer $(x + y)^2$ et en déduire la valeur de $xy$.**

**Étape 1 — Développer le carré.**
D'après l'identité remarquable,
$$(x + y)^2 = x^2 + 2xy + y^2 = (x^2 + y^2) + 2xy.$$

**Étape 2 — Remplacer par les données.**
On sait que $x + y = 12$, donc $(x + y)^2 = 144$, et que $x^2 + y^2 = 80$. Ainsi
$$144 = 80 + 2xy \iff 2xy = 64 \iff xy = 32.$$

**Question 2 — Montrer que $x$ et $y$ sont les deux solutions de l'équation $t^2 - 12t + 32 = 0$.**

**Étape 1 — Factoriser $(t - x)(t - y)$.**
En développant,
$$(t - x)(t - y) = t^2 - (x + y)t + xy = t^2 - 12t + 32.$$

**Étape 2 — Conclure.**
Pour $t = x$ comme pour $t = y$, le produit $(t - x)(t - y)$ est nul : $x$ et $y$ annulent donc le trinôme $t^2 - 12t + 32$. Réciproquement, un trinôme du second degré a au plus deux racines, et $x$, $y$ en sont, donc ce sont exactement les deux solutions de l'équation.

**Question 3 — Résoudre cette équation et déterminer les deux nombres.**

**Étape 1 — Calculer le discriminant.**
$$\Delta = (-12)^2 - 4 \times 1 \times 32 = 144 - 128 = 16, \qquad \sqrt{\Delta} = 4.$$

**Étape 2 — Calculer les racines.**
$$t_1 = \frac{12 - 4}{2} = 4 \qquad\text{et}\qquad t_2 = \frac{12 + 4}{2} = 8.$$
Les deux nombres sont donc $4$ et $8$.

**Étape 3 — Vérifier.**
On a bien $4 + 8 = 12$ et $4^2 + 8^2 = 16 + 64 = 80$.

**Question 4 — Donner le plus grand des deux nombres.**

**Étape 1 — Comparer les deux valeurs.**
Les deux nombres sont $4$ et $8$, et $8 > 4$.

> **Conclusion.** Le plus grand des deux nombres est $\boxed{8}$.
`,
  "2nde-equations-ex16": r`
**Étape 1 — Regrouper les termes en $x$ à gauche et les constantes à droite.**
On ajoute $1$ et on retranche $\frac{1}{2}x$ aux deux membres :
$$\frac{2}{3}x - 1 = \frac{1}{2}x + 2 \iff \frac{2}{3}x - \frac{1}{2}x = 2 + 1 \iff \left(\frac{2}{3} - \frac{1}{2}\right)x = 3.$$

**Étape 2 — Calculer le coefficient de $x$.**
On met les deux fractions au même dénominateur $6$ :
$$\frac{2}{3} - \frac{1}{2} = \frac{4}{6} - \frac{3}{6} = \frac{1}{6}.$$
L'équation devient donc $\frac{1}{6}x = 3$.

**Étape 3 — Isoler $x$.**
On multiplie les deux membres par $6$ :
$$x = 3 \times 6 = 18.$$
L'ensemble des solutions est $S = \{18\}$.

**Étape 4 — Vérifier la solution.**
Dans le membre de gauche : $\frac{2}{3} \times 18 - 1 = 12 - 1 = 11$.
Dans le membre de droite : $\frac{1}{2} \times 18 + 2 = 9 + 2 = 11$.
Les deux membres sont égaux, donc $18$ est bien la solution.

> **Conclusion.** La solution de l'équation est $\boxed{18}$.
`,
  "2nde-equations-ex17": r`
**Étape 1 — Isoler $x^2$.**
On retranche $16$ aux deux membres :
$$x^2 + 16 = 0 \iff x^2 = -16.$$

**Étape 2 — Utiliser la positivité du carré.**
Pour tout réel $x$, on a $x^2 \ge 0$. Comme $-16 < 0$, aucun réel $x$ ne peut vérifier $x^2 = -16$. L'équation n'admet donc aucune solution réelle :
$$S = \varnothing.$$

**Étape 3 — Éliminer les distracteurs.**
La proposition B teste $x = 4$ ou $x = -4$ : $4^2 + 16 = 32 \neq 0$ et $(-4)^2 + 16 = 32 \neq 0$. La proposition C teste $x = 4$, qui donne $32 \neq 0$, et la proposition D teste $x = -4$, qui donne également $32 \neq 0$. Ces propositions confondent $x^2 = -16$ avec $x^2 = 16$ ou oublient qu'un carré est positif ou nul.

> **Conclusion.** La bonne réponse est la proposition A : « $\varnothing$ ».
`,
  "2nde-equations-ex18": r`
**Étape 1 — Isoler le terme en $x$.**
On retranche $4$ aux deux membres :
$$-3x + 4 \le 10 \iff -3x \le 10 - 4 \iff -3x \le 6.$$

**Étape 2 — Diviser par un nombre strictement négatif.**
On divise les deux membres par $-3 < 0$ : le sens de l'inégalité change.
$$-3x \le 6 \iff x \ge \frac{6}{-3} = -2.$$
L'ensemble des solutions est donc
$$S = [-2\,;\,+\infty[.$$

**Étape 3 — Vérifier.**
Pour $x = -2$ : $-3 \times (-2) + 4 = 6 + 4 = 10 \le 10$, vrai. Pour $x = 0$ : $4 \le 10$, vrai. Pour $x = -3$ : $9 + 4 = 13 \le 10$, faux : on confirme que les solutions sont les réels supérieurs ou égaux à $-2$.

**Étape 4 — Éliminer les distracteurs.**
La proposition B correspond à $x \le -2$ (sens non inversé lors de la division par $-3$) ; la proposition C à $x \ge 2$ (erreur de signe dans $\frac{6}{-3}$) ; la proposition D cumule les deux erreurs.

> **Conclusion.** La bonne réponse est la proposition A : « $[-2\,;\,+\infty[$ ».
`,
  "2nde-equations-ex19": r`
**Étape 1 — Appliquer la règle du produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$(2x + 3)(x - 5) = 0 \iff 2x + 3 = 0 \quad\text{ou}\quad x - 5 = 0.$$

**Étape 2 — Résoudre chaque équation du premier degré.**
- $2x + 3 = 0 \iff 2x = -3 \iff x = -\dfrac{3}{2}$.
- $x - 5 = 0 \iff x = 5$.

L'ensemble des solutions est donc $S = \left\{-\dfrac{3}{2}\,;\,5\right\}$.

**Étape 3 — Calculer la somme des solutions.**
$$-\frac{3}{2} + 5 = -\frac{3}{2} + \frac{10}{2} = \frac{7}{2} = 3{,}5.$$

**Étape 4 — Vérifier.**
Pour $x = -\frac{3}{2}$ : $2 \times \left(-\frac{3}{2}\right) + 3 = -3 + 3 = 0$, le produit est nul. Pour $x = 5$ : $5 - 5 = 0$, le produit est nul. La somme vaut bien $3{,}5$.

> **Conclusion.** La somme des solutions est $\boxed{\dfrac{7}{2}}$, c'est-à-dire $3{,}5$.
`,
  "2nde-equations-ex20": r`
**Étape 1 — Isoler le terme en $x$.**
On ajoute $6$ aux deux membres :
$$3x - 6 < 0 \iff 3x < 6.$$

**Étape 2 — Diviser par $3$.**
On divise les deux membres par $3 > 0$ : le sens de l'inégalité ne change pas.
$$3x < 6 \iff x < \frac{6}{3} = 2.$$

**Étape 3 — Écrire l'ensemble des solutions et vérifier.**
L'ensemble des solutions est $S = ]-\infty\,;\,2[$. Par exemple, $x = 0$ donne $3 \times 0 - 6 = -6 < 0$, vrai, tandis que $x = 3$ donne $9 - 6 = 3 < 0$, faux : seuls les réels strictement inférieurs à $2$ conviennent.

> **Conclusion.** La solution est : $x < 2$ ; l'ensemble des solutions est $S = ]-\infty\,;\,2[$.
`,
  "2nde-equations-ex21": r`
**Étape 1 — Reconnaître une équation du type $X^2 = a$.**
Posons $X = 2x - 1$. L'équation devient $X^2 = 25$. Or $25 = 5^2$ et, pour $a > 0$, $X^2 = a \iff X = \sqrt{a}$ ou $X = -\sqrt{a}$. Donc
$$(2x - 1)^2 = 25 \iff 2x - 1 = 5 \quad\text{ou}\quad 2x - 1 = -5.$$

**Étape 2 — Résoudre le premier cas.**
$$2x - 1 = 5 \iff 2x = 6 \iff x = 3.$$

**Étape 3 — Résoudre le second cas.**
$$2x - 1 = -5 \iff 2x = -4 \iff x = -2.$$
Les solutions sont donc $-2$ et $3$.

**Étape 4 — Calculer la somme et vérifier.**
La somme vaut $-2 + 3 = 1$. On vérifie : $(2 \times 3 - 1)^2 = 5^2 = 25$ et $(2 \times (-2) - 1)^2 = (-5)^2 = 25$.

> **Conclusion.** La somme des solutions est $\boxed{1}$.
`,
  "2nde-equations-ex22": r`
**Étape 1 — Identifier les racines de chaque facteur.**
$x + 1$ s'annule en $x = -1$ et $x - 4$ s'annule en $x = 4$.

**Étape 2 — Dresser le tableau de signes du produit.**
- Sur $]-\infty\,;\,-1[$ : $x + 1 < 0$ et $x - 4 < 0$, les deux facteurs sont négatifs, donc le produit est positif.
- Sur $]-1\,;\,4[$ : $x + 1 > 0$ et $x - 4 < 0$, donc le produit est strictement négatif.
- Sur $]4\,;\,+\infty[$ : les deux facteurs sont positifs, donc le produit est positif.
- En $x = -1$ et $x = 4$ : le produit est nul.

**Étape 3 — Conclure pour l'inégalité stricte.**
On veut $(x + 1)(x - 4) < 0$. Seule la zone où le produit est strictement négatif convient ; les bornes sont exclues car le produit y est nul :
$$S = ]-1\,;\,4[.$$

**Étape 4 — Éliminer les distracteurs.**
La proposition B inclut $-1$ et $4$, pour lesquels le produit vaut $0$ et non un nombre strictement négatif. La proposition C correspond aux zones extérieures où le produit est positif. La proposition D cumule les deux erreurs (extérieur et bornes incluses).

> **Conclusion.** La bonne réponse est la proposition A : « $]-1\,;\,4[$ ».
`,
  "2nde-equations-ex23": r`
**Étape 1 — Tester la proposition A : $3x - 5 = x - 1$.**
Pour $x = 2$ : $3 \times 2 - 5 = 1$ et $2 - 1 = 1$, l'égalité est vraie. (En résolvant : $3x - x = -1 + 5$, soit $2x = 4$, donc $x = 2$.) La proposition A est correcte.

**Étape 2 — Tester la proposition B : $(x - 2)(x + 7) = 0$.**
Pour $x = 2$ : $(2 - 2)(2 + 7) = 0 \times 9 = 0$. La proposition B est correcte.

**Étape 3 — Tester la proposition C : $x^2 = 4$.**
Pour $x = 2$ : $2^2 = 4$, l'égalité est vraie. La proposition C est correcte.

**Étape 4 — Tester la proposition D : $\frac{1}{x - 2} = 0$.**
Pour $x = 2$, le dénominateur $x - 2$ est nul : le quotient n'est pas défini, donc $2$ ne peut pas être solution. Plus généralement, un quotient est nul si et seulement si son numérateur est nul et son dénominateur non nul ; ici le numérateur vaut $1 \neq 0$, donc l'équation n'a aucune solution. La proposition D est fausse.

**Étape 5 — Tester la proposition E : $5x - 3 = 2x + 1$.**
Pour $x = 2$ : $5 \times 2 - 3 = 7$ et $2 \times 2 + 1 = 5$. Comme $7 \neq 5$, $2$ n'est pas solution. (En résolvant : $3x = 4$, donc $x = \frac{4}{3}$.) La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x - 5 = x - 1$ », la proposition B : « $(x-2)(x+7) = 0$ » et la proposition C : « $x^2 = 4$ ».
`,
  "2nde-equations-ex24": r`
**Étape 1 — Regrouper les termes en $x$ dans le membre de gauche.**
On retranche $7x$ et on ajoute $9$ aux deux membres :
$$4x - 9 > 7x + 3 \iff 4x - 7x > 3 + 9 \iff -3x > 12.$$

**Étape 2 — Diviser par $-3$ en changeant le sens.**
On divise les deux membres par $-3 < 0$ :
$$-3x > 12 \iff x < \frac{12}{-3} = -4.$$
L'ensemble des solutions est $S = ]-\infty\,;\,-4[$.

**Étape 3 — Chercher le plus grand entier relatif solution.**
Comme l'inégalité est stricte, $-4$ n'est pas solution. En effet, $4 \times (-4) - 9 = -25$ et $7 \times (-4) + 3 = -25$ : les deux membres sont égaux, donc $-25 > -25$ est faux. L'entier relatif immédiatement inférieur est $-5$ : $4 \times (-5) - 9 = -29$ et $7 \times (-5) + 3 = -32$, et $-29 > -32$ est vrai. Ainsi $-5$ est solution et c'est le plus grand entier relatif solution.

> **Conclusion.** Le plus grand entier relatif solution est $\boxed{-5}$.
`,
  "2nde-equations-ex25": r`
**Étape 1 — Poser la condition d'existence.**
Le quotient $\frac{x + 3}{x - 1}$ est défini si et seulement si son dénominateur est non nul :
$$x - 1 \neq 0 \iff x \neq 1.$$
La valeur interdite est donc $1$.

**Étape 2 — Appliquer la règle du quotient nul.**
Un quotient est nul si et seulement si son numérateur est nul et son dénominateur est non nul :
$$\frac{x + 3}{x - 1} = 0 \iff x + 3 = 0 \quad\text{et}\quad x - 1 \neq 0 \iff x = -3 \quad\text{et}\quad x \neq 1.$$

**Étape 3 — Vérifier la solution.**
La valeur $x = -3$ est différente de la valeur interdite $1$. En remplaçant :
$$\frac{-3 + 3}{-3 - 1} = \frac{0}{-4} = 0.$$
La solution est bien $x = -3$ et l'ensemble des solutions est $S = \{-3\}$.

> **Conclusion.** La solution s'écrit « x = -3 », soit $\boxed{x = -3}$.
`,
  "2nde-equations-ex26": r`
**Étape 1 — Déterminer la valeur interdite et la racine du numérateur.**
Le quotient $\frac{x - 5}{x + 2}$ existe si et seulement si $x + 2 \neq 0$, soit $x \neq -2$ : la valeur interdite est $-2$. Le numérateur $x - 5$ s'annule en $x = 5$.

**Étape 2 — Étudier le signe du quotient.**
Sur son domaine de définition, le quotient a le même signe que le produit $(x - 5)(x + 2)$, car $x + 2$ et $\frac{1}{x + 2}$ ont le même signe.
- Pour $x < -2$ : $x - 5 < 0$ et $x + 2 < 0$, le quotient est positif.
- Pour $-2 < x < 5$ : $x - 5 < 0$ et $x + 2 > 0$, le quotient est négatif.
- En $x = 5$ : le quotient s'annule.
- Pour $x > 5$ : les deux facteurs sont positifs, le quotient est positif.

**Étape 3 — Résoudre l'inégalité.**
On garde les valeurs pour lesquelles le quotient est négatif ou nul : la borne $5$ est incluse (le numérateur s'annule) et la borne $-2$ est exclue (valeur interdite). Donc
$$S = ]-2\,;\,5].$$

**Étape 4 — Compter les entiers relatifs solutions.**
Les entiers relatifs appartenant à $]-2\,;\,5]$ sont $-1$, $0$, $1$, $2$, $3$, $4$ et $5$, soit $7$ entiers.

> **Conclusion.** Il y a $\boxed{7}$ entiers relatifs solutions de l'inéquation.
`,
  "2nde-equations-ex27": r`
**Étape 1 — Changer de variable.**
Posons $X = x - 2$. L'inéquation $(x - 2)^2 \ge 9$ devient
$$X^2 \ge 9.$$

**Étape 2 — Résoudre $X^2 \ge 9$.**
On reconnaît une différence de carrés : $X^2 - 9 = (X - 3)(X + 3)$. Le produit est positif ou nul à l'extérieur des racines $-3$ et $3$, donc
$$X^2 \ge 9 \iff X \le -3 \quad\text{ou}\quad X \ge 3.$$
En effet, les nombres dont le carré est au moins $9$ sont ceux qui sont assez éloignés de $0$.

**Étape 3 — Revenir à la variable $x$.**
- $X \le -3 \iff x - 2 \le -3 \iff x \le -1$.
- $X \ge 3 \iff x - 2 \ge 3 \iff x \ge 5$.

Comme les inégalités sont larges, les bornes $-1$ et $5$ sont incluses. On obtient
$$S = ]-\infty\,;\,-1] \cup [5\,;\,+\infty[.$$

**Étape 4 — Éliminer les distracteurs.**
La proposition B, $[-1\,;\,5]$, est la zone où $(x - 2)^2 \le 9$ : c'est l'inégalité inverse. La proposition C, $]-\infty\,;\,-5] \cup [1\,;\,+\infty[$, correspond à un décalage dans le mauvais sens (racines de $(x+2)^2 = 9$). La proposition D, $[5\,;\,+\infty[$, oublie toute la branche $X \le -3$, c'est-à-dire $x \le -1$.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,-1] \cup [5\,;\,+\infty[$ ».
`,
  "2nde-equations-ex28": r`
**Étape 1 — Analyser la proposition A.**
Le seul réel qui annule le dénominateur $x + 3$ est $-3$. Donc le quotient $\frac{x - 1}{x + 3}$ est défini pour tout réel $x \ne -3$. La proposition A est vraie.

**Étape 2 — Analyser la proposition B.**
Le produit $(x - 2)(x + 5)$ est positif à l'extérieur de ses racines $-5$ et $2$, c'est-à-dire sur $]-\infty\,;\,-5[ \cup ]2\,;\,+\infty[$. Sur $]-5\,;\,2[$, il est négatif (par exemple en $x = 0$, le produit vaut $-10$). La proposition B est fausse.

**Étape 3 — Analyser la proposition C.**
La fonction racine carrée est croissante sur $[0\,;\,+\infty[$, donc
$$x^2 \le 7 \iff \sqrt{x^2} \le \sqrt{7} \iff \lvert x \rvert \le \sqrt{7} \iff -\sqrt{7} \le x \le \sqrt{7}.$$
Ainsi $x \in [-\sqrt{7}\,;\,\sqrt{7}]$. La proposition C est vraie.

**Étape 4 — Analyser la proposition D.**
On divise les deux membres de $-2x > 6$ par $-2 < 0$, ce qui change le sens :
$$-2x > 6 \iff x < -3.$$
Par exemple $x = -4$ donne $8 > 6$, vrai, alors que $-4 > -3$ est faux. La proposition D est fausse.

**Étape 5 — Analyser la proposition E.**
Si $A(x) = -1$ et $B(x) = -2$, alors $A(x)B(x) = 2 \ge 0$ sans que $A(x)$ ni $B(x)$ ne soient positifs. Un produit est positif ou nul aussi lorsque les deux facteurs sont négatifs. La proposition E est fausse.

> **Conclusion.** Les seules affirmations vraies sont la proposition A : « Le quotient $\frac{x-1}{x+3}$ est défini pour tout réel $x \ne -3$. » et la proposition C : « $x^2 \le 7$ équivaut à $x \in [-\sqrt{7}\,;\,\sqrt{7}]$. »
`,
  "2nde-equations-ex29": r`
**Étape 1 — Étudier le signe du carré.**
Pour tout réel $x$, on a $(x - 1)^2 \ge 0$. Ce carré s'annule uniquement en $x = 1$.

**Étape 2 — Étudier le signe du produit.**
- Si $x \neq 1$, alors $(x - 1)^2 > 0$. Multiplier par un nombre strictement positif ne change pas le signe : le produit $(x - 1)^2(x + 4)$ a le même signe que $x + 4$.
- Si $x = 1$, le produit vaut $0 \times 5 = 0$, donc l'inégalité $(x - 1)^2(x + 4) \ge 0$ est vérifiée.

**Étape 3 — Résoudre l'inéquation.**
Le produit est positif ou nul lorsque $x + 4 \ge 0$, c'est-à-dire $x \ge -4$ ; le cas $x = 1$ est déjà compris dans cet intervalle. Donc
$$S = [-4\,;\,+\infty[.$$
Vérification : en $x = -4$, le produit vaut $25 \times 0 = 0$ ; en $x = 0$, il vaut $1 \times 4 = 4 \ge 0$ ; en $x = -5$, il vaut $36 \times (-1) = -36 < 0$.

**Étape 4 — Compter les entiers relatifs dans $[-6\,;\,6]$.**
L'intersection $S \cap [-6\,;\,6]$ est l'intervalle $[-4\,;\,6]$. Ses entiers relatifs sont $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$, $4$, $5$ et $6$. Il y en a
$$6 - (-4) + 1 = 11.$$

> **Conclusion.** Il y a $\boxed{11}$ entiers relatifs solutions dans l'intervalle $[-6\,;\,6]$.
`,
  "2nde-equations-ex30": r`
**Étape 1 — Choisir le dénominateur commun.**
Les dénominateurs $x - 1$ et $x + 2$ sont distincts et non proportionnels ; le dénominateur commun le plus simple est donc $(x - 1)(x + 2)$. Pour $x \neq 1$ et $x \neq -2$, ce dénominateur est non nul.

**Étape 2 — Réduire au même dénominateur.**
On multiplie le numérateur et le dénominateur de chaque fraction par le facteur qui manque :
$$\frac{3}{x - 1} = \frac{3(x + 2)}{(x - 1)(x + 2)} \qquad\text{et}\qquad \frac{2}{x + 2} = \frac{2(x - 1)}{(x - 1)(x + 2)}.$$
On soustrait ensuite les numérateurs :
$$\frac{3}{x - 1} - \frac{2}{x + 2} = \frac{3(x + 2) - 2(x - 1)}{(x - 1)(x + 2)}.$$

**Étape 3 — Développer et réduire le numérateur.**
$$3(x + 2) - 2(x - 1) = 3x + 6 - 2x + 2 = x + 8.$$
La fraction obtenue est donc $\frac{x + 8}{(x - 1)(x + 2)}$.

**Étape 4 — Vérifier sur un exemple.**
Pour $x = 0$, valeur autorisée : $\frac{3}{0 - 1} - \frac{2}{0 + 2} = -3 - 1 = -4$. Avec la fraction réduite : $\frac{0 + 8}{(0 - 1)(0 + 2)} = \frac{8}{-2} = -4$. Les deux expressions coïncident.

> **Conclusion.** La forme réduite est $\boxed{\frac{x+8}{(x-1)(x+2)}}$, soit (x+8)/((x-1)(x+2)).
`,
};
