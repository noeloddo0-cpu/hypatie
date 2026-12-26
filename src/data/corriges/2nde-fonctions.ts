const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-fonctions` (Fonctions, image, antécédent et fonctions de référence).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-fonctions-ex1": r`
**Étape 1 — Identifier la fonction et la valeur à substituer.**
La fonction est définie par $f(x) = 2x^2 - 3$. Calculer $f(-2)$ signifie que l'on remplace $x$ par $-2$ dans l'expression, en gardant les parenthèses autour de $-2$.

**Étape 2 — Calculer le carré de $-2$.**
Le carré porte sur toute la parenthèse : $(-2)^2 = (-2) \times (-2) = 4$. On obtient donc
$$f(-2) = 2 \times (-2)^2 - 3 = 2 \times 4 - 3.$$

**Étape 3 — Effectuer la multiplication puis la soustraction.**
La multiplication est prioritaire sur la soustraction : $2 \times 4 = 8$, puis $8 - 3 = 5$. Ainsi $f(-2) = 5$.

**Étape 4 — Vérifier et interpréter.**
Le point de coordonnées $(-2\,;\,5)$ appartient à la courbe de $f$. L'erreur à éviter était d'écrire $-2^2 = -4$ au lieu de $(-2)^2 = 4$.

> **Conclusion.** L'image de $-2$ par $f$ est $\boxed{5}$.
`,
  "2nde-fonctions-ex2": r`
**Étape 1 — Traduire « antécédent de $9$ ».**
Chercher les antécédents de $9$ par la fonction carré $x \mapsto x^2$, c'est résoudre l'équation $x^2 = 9$.

**Étape 2 — Résoudre l'équation $x^2 = 9$.**
On ramène tout dans le membre de gauche : $x^2 - 9 = 0$, puis on reconnaît une différence de deux carrés :
$$x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x = 3$ ou $x = -3$.

**Étape 3 — Analyser les propositions.**
- A : « $3$ seulement » est faux, car $(-3)^2 = 9$ aussi.
- B : « $-3$ et $3$ » est vrai : ce sont les deux solutions trouvées.
- C : « $81$ » confond l'antécédent avec le carré de $9$ ; de plus $81^2 \ne 9$.
- D : « $-3$ seulement » est faux, car $3^2 = 9$ également.

**Étape 4 — Vérifier.**
On contrôle : $3^2 = 9$ et $(-3)^2 = (-3) \times (-3) = 9$. Les deux nombres sont bien des antécédents de $9$.

> **Conclusion.** La bonne réponse est la proposition B : « $-3$ et $3$ ».
`,
  "2nde-fonctions-ex3": r`
**Étape 1 — Rappeler la condition d'existence d'une racine carrée.**
La racine carrée $\sqrt{X}$ existe dans $\mathbb{R}$ si et seulement si $X \ge 0$. Ici $X = x - 2$, donc $f(x) = \sqrt{x - 2}$ est définie lorsque $x - 2 \ge 0$.

**Étape 2 — Résoudre l'inéquation.**
En ajoutant $2$ aux deux membres :
$$x - 2 \ge 0 \iff x \ge 2.$$
L'ensemble de définition est donc l'ensemble des réels supérieurs ou égaux à $2$, soit l'intervalle $[2\,;\,+\infty[$.

**Étape 3 — Justifier les bornes.**
La borne $2$ est incluse car $f(2) = \sqrt{2 - 2} = \sqrt{0} = 0$ existe. On ne peut pas inclure $+\infty$, qui n'est pas un réel : l'intervalle est donc ouvert à droite. Pour $x = 1$ par exemple, $\sqrt{-1}$ n'existe pas.

**Étape 4 — Éliminer les autres propositions.**
- B : $]-2\,;\,+\infty[$ est faux : en $x = 0$, qui appartient à cet intervalle, $\sqrt{0 - 2} = \sqrt{-2}$ n'existe pas.
- C : $]-\infty\,;\,2]$ est faux : les valeurs inférieures à $2$ donnent un radicande négatif.
- D : $\mathbb{R}$ est faux, car $f$ n'est pas définie pour $x < 2$.

> **Conclusion.** La bonne réponse est la proposition A : « $[2\,;\,+\infty[$ ».
`,
  "2nde-fonctions-ex4": r`
**Étape 1 — Traduire la condition $f(x) = 11$.**
Avec $f(x) = 3x - 4$, l'équation $f(x) = 11$ s'écrit
$$3x - 4 = 11.$$
Résoudre cette équation revient à chercher l'antécédent de $11$ par $f$.

**Étape 2 — Isoler le terme en $x$.**
On ajoute $4$ aux deux membres de l'égalité :
$$3x - 4 + 4 = 11 + 4 \iff 3x = 15.$$

**Étape 3 — Diviser par le coefficient $3$.**
On divise les deux membres par $3 \ne 0$ :
$$x = \frac{15}{3} = 5.$$

**Étape 4 — Vérifier.**
On remplace $x$ par $5$ dans l'expression de $f$ : $f(5) = 3 \times 5 - 4 = 15 - 4 = 11$. L'égalité est bien vérifiée.

> **Conclusion.** La valeur de $x$ qui vérifie $f(x) = 11$ est $\boxed{5}$.
`,
  "2nde-fonctions-ex5": r`
**Étape 1 — Rappeler la définition d'une fonction paire.**
Une fonction $f$ définie sur un ensemble de définition $D$ est paire si, pour tout $x \in D$, on a $-x \in D$ et $f(-x) = f(x)$. Sa courbe est alors symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Tester la fonction carré (proposition A).**
Pour $f(x) = x^2$, le domaine est $\mathbb{R}$, stable par $x \mapsto -x$. Pour tout réel $x$ :
$$f(-x) = (-x)^2 = (-x) \times (-x) = x^2 = f(x).$$
La fonction carré est donc paire : la proposition A est la bonne réponse.

**Étape 3 — Éliminer les autres propositions.**
- B : pour $f(x) = x^3$, $f(-x) = (-x)^3 = -x^3 = -f(x)$ : la fonction cube est impaire, pas paire.
- C : pour $f(x) = x + 1$, $f(-x) = -x + 1$ et $f(x) = x + 1$. Ils sont différents dès que $x \ne 0$ (par exemple $f(1) = 2$ et $f(-1) = 0$) : la fonction n'est ni paire ni impaire.
- D : $f(x) = \sqrt{x}$ n'est définie que sur $[0\,;\,+\infty[$ ; pour $x = 4$, $-4$ n'est pas dans le domaine de définition, donc la fonction n'est pas paire.

> **Conclusion.** La bonne réponse est la proposition A : « $x \mapsto x^2$ ».
`,
  "2nde-fonctions-ex6": r`
**Étape 1 — Identifier la fonction inverse.**
La fonction inverse est la fonction $f$ définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac1x$. Son ensemble de définition exclut $0$, car la division par $0$ n'existe pas.

**Étape 2 — Décrire l'allure de sa courbe.**
Pour $x > 0$, $\dfrac1x > 0$ : la courbe est dans le premier quadrant et s'approche des deux axes sans jamais les toucher. Pour $x < 0$, $\dfrac1x < 0$ : elle est dans le troisième quadrant. La courbe est donc formée de deux branches.

**Étape 3 — Nommer la courbe et écarter les distracteurs.**
Cette courbe n'est ni une droite (ce n'est pas une fonction affine) ni une parabole (la fonction n'est pas du second degré). C'est une **hyperbole**, plus précisément l'hyperbole d'équation $y = \dfrac1x$, dont les asymptotes sont les axes du repère.

> **Conclusion.** La courbe représentative de la fonction inverse est une **hyperbole**.
`,
  "2nde-fonctions-ex7": r`
**Étape 1 — Rappeler la définition d'une fonction décroissante.**
Une fonction $f$ est décroissante sur un intervalle $I$ si, pour tous $a, b \in I$ tels que $a < b$, on a $f(a) \ge f(b)$. Ici, $I = ]0\,;\,+\infty[$.

**Étape 2 — Étudier la fonction inverse (proposition B).**
Soient $0 < a < b$. En divisant l'inégalité $a < b$ par le produit positif $ab$, on obtient $\dfrac{1}{b} < \dfrac1a$, c'est-à-dire $\dfrac1a > \dfrac1b$. La fonction $x \mapsto \dfrac1x$ est donc décroissante sur $]0\,;\,+\infty[$ : la proposition B est correcte.

**Étape 3 — Éliminer les autres propositions.**
- A : la fonction carré $x \mapsto x^2$ est strictement croissante sur $[0\,;\,+\infty[$, donc sur $]0\,;\,+\infty[$.
- C : la fonction racine carrée $x \mapsto \sqrt x$ est strictement croissante sur $[0\,;\,+\infty[$.
- D : la fonction cube $x \mapsto x^3$ est strictement croissante sur $\mathbb{R}$, donc aussi sur $]0\,;\,+\infty[$.

**Étape 4 — Vérifier sur un exemple.**
Pour $1 < 2$, on a $\dfrac11 = 1 > \dfrac12 = 0{,}5$ : la fonction inverse diminue bien quand $x$ augmente. Pour la fonction carré, $1^2 = 1 < 2^2 = 4$ : elle augmente.

> **Conclusion.** La bonne réponse est la proposition B : « $x \mapsto \frac1x$ ».
`,
  "2nde-fonctions-ex8": r`
**Étape 1 — Identifier l'expression de $f$.**
La fonction $f$ est définie sur $\mathbb{R}$ par $f(x) = (x - 3)^2 + 2$. Pour calculer $f(5)$, on remplace $x$ par $5$ dans cette expression.

**Étape 2 — Calculer d'abord la parenthèse.**
Les parenthèses sont prioritaires : $5 - 3 = 2$. On obtient donc
$$f(5) = (5 - 3)^2 + 2 = 2^2 + 2.$$

**Étape 3 — Calculer le carré puis additionner.**
Le carré est prioritaire sur l'addition : $2^2 = 4$, puis
$$f(5) = 4 + 2 = 6.$$

**Étape 4 — Vérifier la cohérence.**
Le point $(5\,;\,6)$ appartient à la courbe de $f$. On peut contrôler avec un autre réel : $f(3) = 0^2 + 2 = 2$, ce qui correspond bien au minimum de l'expression $(x - 3)^2 + 2$, toujours supérieure ou égale à $2$.

> **Conclusion.** On a $f(5) = \boxed{6}$.
`,
  "2nde-fonctions-ex9": r`
**Étape 1 — Traduire la recherche d'antécédents.**
Chercher les antécédents de $-3$ par $g(x) = x^2 - 4x$, c'est résoudre l'équation $g(x) = -3$, soit
$$x^2 - 4x = -3.$$

**Étape 2 — Se ramener à une équation du second degré.**
On ajoute $3$ aux deux membres :
$$x^2 - 4x + 3 = 0.$$

**Étape 3 — Factoriser le trinôme.**
On remarque que $1$ est une solution évidente : $1^2 - 4 \times 1 + 3 = 1 - 4 + 3 = 0$. On peut donc factoriser par $(x - 1)$ :
$$x^2 - 4x + 3 = (x - 1)(x - 3).$$
En effet, en développant : $(x - 1)(x - 3) = x^2 - 3x - x + 3 = x^2 - 4x + 3$.

**Étape 4 — Résoudre et choisir le plus grand antécédent.**
L'équation $(x - 1)(x - 3) = 0$ donne $x = 1$ ou $x = 3$. Les antécédents de $-3$ sont donc $1$ et $3$, et le plus grand est $3$.

**Étape 5 — Vérifier.**
$g(1) = 1 - 4 = -3$ et $g(3) = 9 - 12 = -3$. Les deux antécédents sont corrects.

> **Conclusion.** Le plus grand antécédent de $-3$ par $g$ est $\boxed{3}$.
`,
  "2nde-fonctions-ex10": r`
**Étape 1 — Identifier les valeurs interdites.**
La fonction $f(x) = \dfrac{2x+1}{x^2-9}$ est un quotient. Elle est définie pour tout réel $x$ tel que le dénominateur soit non nul :
$$x^2 - 9 \ne 0.$$

**Étape 2 — Résoudre $x^2 - 9 = 0$.**
On factorise la différence de deux carrés :
$$x^2 - 9 = (x - 3)(x + 3) = 0 \iff x = 3 \text{ ou } x = -3.$$
Le dénominateur s'annule donc en $-3$ et en $3$ : ces deux valeurs sont interdites. Toutes les autres sont autorisées, car le quotient d'un réel par un dénominateur non nul existe toujours.

**Étape 3 — Écrire l'ensemble de définition.**
On retire seulement $-3$ et $3$ de $\mathbb{R}$ :
$$D_f = \mathbb{R} \setminus \{-3\,;\,3\}.$$

**Étape 4 — Éliminer les autres propositions.**
- A : $\mathbb{R}$ est faux, car $f(-3)$ et $f(3)$ n'existent pas.
- C : $\mathbb{R} \setminus \{9\}$ est faux : en $x = 3$, le dénominateur vaut $0$, et $9$ n'est pas interdit (le dénominateur y vaut $72 \ne 0$).
- D : $[-3\,;\,3]$ est faux, car cet intervalle contient $-3$ et $3$ et exclut tous les réels plus grands que $3$ ou plus petits que $-3$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R} \setminus \{-3\,;\,3\}$ ».
`,
  "2nde-fonctions-ex11": r`
**Étape 1 — Poser l'équation et préciser la condition.**
Pour $x \ne 1$, $f(x) = x$ équivaut à
$$\frac{x+1}{x-1} = x.$$
La valeur $1$ est interdite : elle ne peut pas être solution.

**Étape 2 — Multiplier par le dénominateur.**
Pour $x \ne 1$, on multiplie les deux membres par $x - 1$ :
$$\frac{x+1}{x-1} = x \iff x + 1 = x(x - 1) \iff x + 1 = x^2 - x.$$

**Étape 3 — Se ramener à une équation du second degré.**
En regroupant tous les termes dans le membre de gauche :
$$x^2 - x - x - 1 = 0 \iff x^2 - 2x - 1 = 0.$$
On a ici $a = 1$, $b = -2$ et $c = -1$.

**Étape 4 — Calculer le discriminant.**
$$\Delta = b^2 - 4ac = (-2)^2 - 4 \times 1 \times (-1) = 4 + 4 = 8.$$
Comme $\Delta = 8 > 0$, l'équation admet deux solutions réelles distinctes :
$$x_1 = \frac{2 - \sqrt{8}}{2} = \frac{2 - 2\sqrt2}{2} = 1 - \sqrt2$$
et
$$x_2 = \frac{2 + \sqrt{8}}{2} = \frac{2 + 2\sqrt2}{2} = 1 + \sqrt2.$$

**Étape 5 — Vérifier la condition $x \ne 1$ et compter.**
Ni $1 - \sqrt2$ ni $1 + \sqrt2$ n'est égal à $1$, puisque $\sqrt2 \ne 0$. Les deux solutions sont donc acceptées : l'équation admet bien $2$ solutions.

> **Conclusion.** L'équation $f(x) = x$ possède $\boxed{2}$ solutions.
`,
  "2nde-fonctions-ex12": r`
**Étape 1 — Commencer la forme canonique.**
On considère $f(x) = 2x^2 - 8x + 3$. On factorise par $2$ les termes qui contiennent $x$ :
$$f(x) = 2(x^2 - 4x) + 3.$$

**Étape 2 — Faire apparaître un carré parfait.**
On sait que $(x - 2)^2 = x^2 - 4x + 4$. Donc $x^2 - 4x = (x - 2)^2 - 4$. En remplaçant :
$$f(x) = 2\big((x - 2)^2 - 4\big) + 3 = 2(x - 2)^2 - 8 + 3 = 2(x - 2)^2 - 5.$$

**Étape 3 — Encadrer $f(x)$.**
Pour tout réel $x$, $(x - 2)^2 \ge 0$, donc en multipliant par $2 > 0$ : $2(x - 2)^2 \ge 0$. En retranchant $5$ :
$$f(x) = 2(x - 2)^2 - 5 \ge -5.$$

**Étape 4 — Atteindre la borne et conclure.**
Pour $x = 2$, $f(2) = 2 \times 0^2 - 5 = -5$ : la borne $-5$ est atteinte. La valeur minimale de $f$ sur $\mathbb{R}$ est donc $-5$, atteinte en $x = 2$.

**Étape 5 — Vérifier.**
On contrôle avec la forme développée : $f(2) = 2 \times 4 - 8 \times 2 + 3 = 8 - 16 + 3 = -5$. Et pour $x = 0$, $f(0) = 3 \ge -5$.

> **Conclusion.** La valeur minimale de $f$ sur $\mathbb{R}$ est $\boxed{-5}$, atteinte pour $x = 2$.
`,
  "2nde-fonctions-ex13": r`
**Étape 1 — Relier le système au trinôme $t^2 - 5t + 6$.**
On cherche les couples de réels $(x\,;\,y)$ tels que $x + y = 5$ et $xy = 6$. Pour un tel couple, $x$ et $y$ ont pour somme $5$ et pour produit $6$ : ils sont donc les deux racines (éventuellement confondues) de l'équation
$$t^2 - 5t + 6 = 0,$$
car $(t - x)(t - y) = t^2 - (x+y)t + xy = t^2 - 5t + 6$.

**Étape 2 — Résoudre l'équation en $t$.**
On factorise : $(t - 2)(t - 3) = t^2 - 3t - 2t + 6 = t^2 - 5t + 6$. Les solutions sont donc $t = 2$ et $t = 3$.

**Étape 3 — Former les couples solutions.**
Les deux nombres de l'ensemble $\{x\,;\,y\}$ sont donc $2$ et $3$. Attention, l'ordre compte dans un couple : on obtient
$$(x\,;\,y) = (2\,;\,3) \qquad\text{ou}\qquad (x\,;\,y) = (3\,;\,2).$$

**Étape 4 — Vérifier chaque couple.**
Pour $(2\,;\,3)$ : $2 + 3 = 5$ et $2 \times 3 = 6$. Pour $(3\,;\,2)$ : $3 + 2 = 5$ et $3 \times 2 = 6$. Les deux couples conviennent, et il n'y en a pas d'autres puisque le trinôme n'a que deux racines.

> **Conclusion.** Il existe $\boxed{2}$ couples solutions : $(2\,;\,3)$ et $(3\,;\,2)$.
`,
  "2nde-fonctions-ex14": r`
**Question 1 — Déterminer l'ensemble de définition de $f$.**

**Étape 1 — Repérer la valeur interdite.**
$f(x) = \dfrac{2x - 1}{x + 2}$ est un quotient. Il existe si et seulement si son dénominateur est non nul :
$$x + 2 \ne 0 \iff x \ne -2.$$
Le numérateur peut, lui, s'annuler sans problème. Ainsi
$$D_f = \mathbb{R} \setminus \{-2\}.$$

**Question 2 — Calculer $f(0)$ et $f(2)$.**

**Étape 1 — Calculer $f(0)$.**
On remplace $x$ par $0$ :
$$f(0) = \frac{2 \times 0 - 1}{0 + 2} = \frac{-1}{2} = -\frac12.$$

**Étape 2 — Calculer $f(2)$.**
On remplace $x$ par $2$ :
$$f(2) = \frac{2 \times 2 - 1}{2 + 2} = \frac{4 - 1}{4} = \frac34.$$
Les deux valeurs sont bien définies puisque $0 \ne -2$ et $2 \ne -2$.

**Question 3 — Résoudre l'équation $f(x) = 3$.**

**Étape 1 — Écrire l'équation et multiplier par le dénominateur.**
Pour $x \ne -2$ :
$$\frac{2x - 1}{x + 2} = 3 \iff 2x - 1 = 3(x + 2).$$

**Étape 2 — Développer et résoudre.**
$$2x - 1 = 3x + 6 \iff 2x - 3x = 6 + 1 \iff -x = 7 \iff x = -7.$$
La solution trouvée est différente de la valeur interdite $-2$, donc elle est acceptée.

**Étape 3 — Vérifier.**
$f(-7) = \dfrac{2 \times (-7) - 1}{-7 + 2} = \dfrac{-15}{-5} = 3$. L'ensemble des solutions est $S = \{-7\}$.

**Question 4 — Montrer que $f(x) \le 1$ équivaut à $\frac{x-3}{x+2} \le 0$, puis résoudre.**

**Étape 1 — Ramener à une comparaison avec $0$.**
Pour $x \ne -2$ :
$$f(x) \le 1 \iff f(x) - 1 \le 0.$$
Or
$$f(x) - 1 = \frac{2x - 1}{x + 2} - 1 = \frac{2x - 1}{x + 2} - \frac{x + 2}{x + 2} = \frac{2x - 1 - (x + 2)}{x + 2} = \frac{x - 3}{x + 2}.$$
Ainsi $f(x) \le 1 \iff \dfrac{x - 3}{x + 2} \le 0$.

**Étape 2 — Étudier le signe du quotient.**
- Sur $]-\infty\,;\,-2[$ : $x - 3 < 0$ et $x + 2 < 0$, le quotient de deux nombres négatifs est positif.
- En $x = -2$ : le quotient n'est pas défini (valeur interdite).
- Sur $]-2\,;\,3[$ : $x - 3 < 0$ et $x + 2 > 0$, le quotient est négatif.
- En $x = 3$ : le quotient vaut $0$, donc l'inégalité $\le 0$ est vérifiée.
- Sur $]3\,;\,+\infty[$ : $x - 3 > 0$ et $x + 2 > 0$, le quotient est positif.

**Étape 3 — Conclure pour l'inéquation.**
Le quotient est négatif ou nul exactement sur $]-2\,;\,3]$. L'ensemble des solutions est donc
$$S = ]-2\,;\,3].$$

**Question 5 — Compter les entiers relatifs solutions.**

**Étape 1 — Lister les entiers de l'intervalle.**
Les entiers relatifs $x$ tels que $-2 < x \le 3$ sont
$$-1\,;\quad 0\,;\quad 1\,;\quad 2\,;\quad 3.$$
Les bornes : $-2$ est exclu (valeur interdite) et $3$ est inclus (le quotient y vaut $0 \le 0$).

**Étape 2 — Compter et vérifier.**
Il y a $5$ entiers. On peut le vérifier rapidement : $f(-1) = -3 \le 1$, $f(0) = -\frac12 \le 1$, $f(1) = \frac13 \le 1$, $f(2) = \frac34 \le 1$, $f(3) = 1 \le 1$.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs $x$ tels que $f(x) \le 1$.
`,
  "2nde-fonctions-ex15": r`
**Question 1 — Montrer que $f(x) = (x - 2)^2 - 3$.**

**Étape 1 — Développer le carré.**
On reconnaît l'identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 2$ :
$$(x - 2)^2 = x^2 - 2 \times x \times 2 + 2^2 = x^2 - 4x + 4.$$

**Étape 2 — Retrancher $3$.**
$$(x - 2)^2 - 3 = (x^2 - 4x + 4) - 3 = x^2 - 4x + 1 = f(x).$$
L'égalité est donc démontrée pour tout réel $x$.

**Question 2 — Résoudre $f(x) = 0$.**

**Étape 1 — Utiliser la forme canonique.**
D'après la question 1 :
$$f(x) = 0 \iff (x - 2)^2 - 3 = 0 \iff (x - 2)^2 = 3.$$

**Étape 2 — Résoudre l'équation $X^2 = 3$.**
Comme $3 > 0$, les solutions de $X^2 = 3$ sont $X = \sqrt3$ et $X = -\sqrt3$. Donc
$$x - 2 = \sqrt3 \qquad\text{ou}\qquad x - 2 = -\sqrt3,$$
soit
$$x = 2 + \sqrt3 \qquad\text{ou}\qquad x = 2 - \sqrt3.$$

**Étape 3 — Conclure.**
L'ensemble des solutions est $S_1 = \{2 - \sqrt3\,;\,2 + \sqrt3\}$. On peut vérifier une valeur approchée : $2 - \sqrt3 \approx 0{,}268$ et $2 + \sqrt3 \approx 3{,}732$.

**Question 3 — Résoudre $f(x) = 6$.**

**Étape 1 — Se ramener à un carré égal à $9$.**
$$f(x) = 6 \iff (x - 2)^2 - 3 = 6 \iff (x - 2)^2 = 9.$$

**Étape 2 — Résoudre $(x - 2)^2 = 9$.**
Les nombres dont le carré vaut $9$ sont $3$ et $-3$, donc
$$x - 2 = 3 \qquad\text{ou}\qquad x - 2 = -3,$$
d'où $x = 5$ ou $x = -1$. L'ensemble des solutions est $S_2 = \{-1\,;\,5\}$.

**Étape 3 — Vérifier.**
$f(5) = 25 - 20 + 1 = 6$ et $f(-1) = 1 + 4 + 1 = 6$. Les deux solutions sont bien correctes.

**Question 4 — Calculer le produit des solutions de $f(x) = 6$.**

**Étape 1 — Identifier les solutions.**
D'après la question 3, les solutions de $f(x) = 6$ sont $-1$ et $5$.

**Étape 2 — Calculer le produit.**
$$(-1) \times 5 = -5.$$
Le produit des solutions vaut donc $-5$.

> **Conclusion.** Le produit des solutions de l'équation $f(x) = 6$ est $\boxed{-5}$.
`,
  "2nde-fonctions-ex16": r`
**Étape 1 — Remplacer $x$ par $-1$ avec des parenthèses.**
La fonction est $f(x) = x^2 - 3x$. Pour calculer $f(-1)$, on remplace chaque $x$ par $-1$ en gardant les parenthèses :
$$f(-1) = (-1)^2 - 3 \times (-1).$$

**Étape 2 — Calculer chaque terme avec les priorités.**
Le carré est prioritaire : $(-1)^2 = (-1) \times (-1) = 1$. Pour le second terme, le produit de deux nombres négatifs est positif : $-3 \times (-1) = +3$. Ainsi
$$f(-1) = 1 + 3 = 4.$$

**Étape 3 — Analyser les propositions.**
- A : $4$ correspond au calcul exact : c'est la bonne réponse.
- B : $-4$ pourrait venir d'une erreur de signe sur le carré de $-1$, qui est positif.
- C : $-2$ s'obtient en écrivant $-3 \times (-1) = -3$, ce qui donnerait $1 - 3 = -2$ : erreur classique de signe.
- D : $2$ est faux : il ne correspond ni au carré $1$, ni au produit $+3$, ni à leur somme $4$.

**Étape 4 — Vérifier.**
Avec la forme factorisée $f(x) = x(x - 3)$, on obtient $f(-1) = (-1) \times (-1 - 3) = (-1) \times (-4) = 4$. Le résultat est confirmé.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».
`,
  "2nde-fonctions-ex17": r`
**Étape 1 — Traduire « image de $-2$ ».**
L'image de $-2$ par $f$ est le nombre $f(-2)$. Avec $f(x) = 3x^2 - 5x + 1$, on remplace $x$ par $-2$ en mettant $-2$ entre parenthèses.

**Étape 2 — Calculer le carré et le produit.**
Le carré est prioritaire sur la multiplication :
$$(-2)^2 = (-2) \times (-2) = 4,$$
donc $3 \times (-2)^2 = 3 \times 4 = 12$. Pour le second terme, $-5 \times (-2) = +10$ (produit de deux nombres négatifs). Ainsi
$$f(-2) = 3 \times (-2)^2 - 5 \times (-2) + 1 = 12 + 10 + 1.$$

**Étape 3 — Additionner.**
$$f(-2) = 12 + 10 + 1 = 23.$$

**Étape 4 — Vérifier.**
On peut contrôler avec une autre valeur : $f(0) = 1$, ce qui est cohérent avec le terme constant. L'image de $-2$ est bien $23$.

> **Conclusion.** L'image de $-2$ par $f$ est $\boxed{23}$.
`,
  "2nde-fonctions-ex18": r`
**Étape 1 — Traduire la recherche d'un antécédent.**
Chercher l'antécédent de $12$ par $f(x) = 5x - 3$, c'est chercher le réel $x$ tel que $f(x) = 12$ :
$$5x - 3 = 12.$$

**Étape 2 — Isoler le terme en $x$.**
On ajoute $3$ aux deux membres :
$$5x - 3 + 3 = 12 + 3 \iff 5x = 15.$$

**Étape 3 — Diviser par $5$.**
$$x = \frac{15}{5} = 3.$$

**Étape 4 — Vérifier.**
On remplace $x$ par $3$ dans $f$ : $f(3) = 5 \times 3 - 3 = 15 - 3 = 12$. L'égalité est vérifiée.

> **Conclusion.** L'antécédent de $12$ par $f$ est $\boxed{3}$.
`,
  "2nde-fonctions-ex19": r`
**Étape 1 — Rappeler la condition d'existence.**
La fonction $f(x) = \sqrt{x + 4}$ est définie si et seulement si l'expression sous la racine carrée est positive ou nulle :
$$x + 4 \ge 0.$$

**Étape 2 — Résoudre l'inéquation.**
En retranchant $4$ aux deux membres :
$$x + 4 \ge 0 \iff x \ge -4.$$
L'ensemble de définition est donc l'ensemble des réels $x$ tels que $x \ge -4$.

**Étape 3 — Écrire sous forme d'intervalle.**
- La borne $-4$ est incluse, car $f(-4) = \sqrt{-4 + 4} = \sqrt{0} = 0$ existe.
- $+\infty$ n'est pas un nombre réel, l'intervalle est donc ouvert à droite.

On obtient
$$D_f = [-4\,;\,+\infty[.$$

**Étape 4 — Vérifier sur des exemples.**
Pour $x = -3 \ge -4$, $f(-3) = \sqrt1 = 1$ existe. Pour $x = -5 < -4$, on a $x + 4 = -1 < 0$ et $\sqrt{-1}$ n'existe pas dans $\mathbb{R}$.

> **Conclusion.** L'ensemble de définition de $f$ est $\boxed{[-4\,;\,+\infty[}$.
`,
  "2nde-fonctions-ex20": r`
**Étape 1 — Identifier le domaine de la fonction racine carrée.**
La fonction $x \mapsto \sqrt x$ est définie sur $[0\,;\,+\infty[$ : sa courbe ne comporte des points que pour $x \ge 0$.

**Étape 2 — Relier $y = \sqrt x$ à une équation de parabole.**
Un point $M(x\,;\,y)$ appartient à la courbe si et seulement si $y = \sqrt x$. Pour $x \ge 0$ et $y \ge 0$, cette égalité équivaut à $x = y^2$. L'ensemble cherché est donc la portion de la parabole d'équation $x = y^2$ formée des points d'ordonnée $y \ge 0$.

**Étape 3 — Reconnaître la nature de la courbe.**
La parabole d'équation $x = y^2$ a pour axe de symétrie l'axe des abscisses (axe horizontal) et pour sommet l'origine $O(0\,;\,0)$. On n'en garde que la moitié située dans le demi-plan supérieur $y \ge 0$ : c'est une demi-parabole d'axe horizontal.

**Étape 4 — Éliminer les autres propositions.**
- B : « Une parabole complète » est faux, car la courbe ne contient que la moitié de la parabole (les points d'ordonnée négative sont exclus).
- C : « Une hyperbole » est faux : c'est la courbe de la fonction inverse $x \mapsto \frac1x$.
- D : « Une droite » est faux : la représentation graphique d'une droite correspond à une fonction affine, pas à la racine carrée.

> **Conclusion.** La bonne réponse est la proposition A : « Une demi-parabole d'axe horizontal ».
`,
  "2nde-fonctions-ex21": r`
**Étape 1 — Poser la condition d'existence.**
La fonction $f(x) = \sqrt{5 - 2x}$ est définie si et seulement si l'expression sous la racine est positive ou nulle :
$$5 - 2x \ge 0.$$

**Étape 2 — Résoudre l'inéquation.**
En retranchant $5$ aux deux membres :
$$-2x \ge -5.$$
On divise ensuite par $-2 < 0$, ce qui inverse le sens de l'inégalité :
$$x \le \frac{-5}{-2} = \frac52.$$
L'ensemble de définition est donc $]-\infty\,;\,\frac52]$.

**Étape 3 — Vérifier la borne.**
La borne $\frac52$ est incluse, car $5 - 2 \times \frac52 = 5 - 5 = 0$ et $\sqrt0 = 0$ existe. Pour $x = 3 > \frac52$, $5 - 2 \times 3 = -1 < 0$ : la racine n'existe pas.

**Étape 4 — Éliminer les autres propositions.**
- B : $[\frac52\,;\,+\infty[$ est faux, car pour $x = 3$ par exemple, $5 - 2x$ est négatif.
- C : $]-\infty\,;\,-\frac52]$ est faux : la valeur limite est $+\frac52$, pas $-\frac52$ (erreur de signe en divisant par $-2$).
- D : $\mathbb{R}$ est faux, car la racine n'est pas définie pour les réels supérieurs à $\frac52$.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,\frac52]$ ».
`,
  "2nde-fonctions-ex22": r`
**Étape 1 — Traduire la recherche d'antécédents.**
Chercher les antécédents de $8$ par $g(x) = x^2 - 2x$, c'est résoudre
$$g(x) = 8 \iff x^2 - 2x = 8 \iff x^2 - 2x - 8 = 0.$$

**Étape 2 — Factoriser le trinôme.**
On remarque que $4$ est une solution évidente : $4^2 - 2 \times 4 - 8 = 16 - 8 - 8 = 0$. On peut donc factoriser par $(x - 4)$ :
$$(x - 4)(x + 2) = x^2 + 2x - 4x - 8 = x^2 - 2x - 8.$$

**Étape 3 — Résoudre l'équation produit.**
$$(x - 4)(x + 2) = 0 \iff x - 4 = 0 \text{ ou } x + 2 = 0 \iff x = 4 \text{ ou } x = -2.$$
Les antécédents de $8$ sont donc $-2$ et $4$.

**Étape 4 — Vérifier et choisir le plus grand.**
$g(4) = 4^2 - 2 \times 4 = 16 - 8 = 8$ et $g(-2) = (-2)^2 - 2 \times (-2) = 4 + 4 = 8$. Le plus grand des deux antécédents est $4$.

> **Conclusion.** Le plus grand antécédent de $8$ par $g$ est $\boxed{4}$.
`,
  "2nde-fonctions-ex23": r`
**Étape 1 — Poser l'équation.**
On cherche les réels $x$ tels que $f(x) = 9$, avec $f(x) = (x + 2)^2$ :
$$(x + 2)^2 = 9.$$

**Étape 2 — Résoudre l'équation du type $X^2 = 9$.**
Les deux nombres dont le carré vaut $9$ sont $3$ et $-3$. Donc
$$x + 2 = 3 \qquad\text{ou}\qquad x + 2 = -3.$$
On en déduit $x = 3 - 2 = 1$ ou $x = -3 - 2 = -5$.

**Étape 3 — Vérifier les deux solutions.**
$f(1) = (1 + 2)^2 = 3^2 = 9$ et $f(-5) = (-5 + 2)^2 = (-3)^2 = 9$. Les deux valeurs sont bien des antécédents de $9$.

**Étape 4 — Choisir le plus petit réel.**
Les antécédents sont $-5$ et $1$. Comme $-5 < 1$, le plus petit réel vérifiant $f(x) = 9$ est $-5$.

> **Conclusion.** Le plus petit réel $x$ tel que $f(x) = 9$ est $\boxed{-5}$.
`,
  "2nde-fonctions-ex24": r`
**Étape 1 — Rappeler le critère d'appartenance à une courbe.**
Un point $M(x\,;\,y)$ appartient à la courbe représentative de $f$ si et seulement si son ordonnée est l'image de son abscisse : $y = f(x)$. Ici, $A(2\,;\,-3)$ a pour abscisse $2$ et pour ordonnée $-3$ : il faut donc calculer $f(2)$ et le comparer à $-3$.

**Étape 2 — Calculer $f(2)$.**
Avec $f(x) = x^2 - 4x + 1$ :
$$f(2) = 2^2 - 4 \times 2 + 1 = 4 - 8 + 1 = -3.$$

**Étape 3 — Comparer et conclure.**
On obtient $f(2) = -3$, ce qui est exactement l'ordonnée du point $A$. L'égalité $y = f(x)$ est donc vérifiée : le point $A(2\,;\,-3)$ appartient à la courbe représentative de $f$.

**Étape 4 — Contrôle par un autre point.**
Pour $x = 0$, $f(0) = 1$ : le point $(0\,;\,1)$ est sur la courbe. Le point $A$ vérifie bien la condition d'appartenance.

> **Conclusion.** La réponse est « oui » : le point $A(2\,;\,-3)$ appartient à la courbe représentative de $f$.
`,
  "2nde-fonctions-ex25": r`
**Étape 1 — Rappeler le critère d'appartenance.**
Soit $f(x) = x^2 - 2x$. Un point $M(x\,;\,y)$ appartient à la courbe de $f$ si et seulement si $y = f(x)$. On calcule donc l'image de l'abscisse de chaque point et on la compare à son ordonnée.

**Étape 2 — Tester le point $A(1\,;\,-1)$.**
$$f(1) = 1^2 - 2 \times 1 = 1 - 2 = -1.$$
On a bien $f(1) = -1$ : le point $A$ appartient à la courbe.

**Étape 3 — Tester le point $B(2\,;\,1)$.**
$$f(2) = 2^2 - 2 \times 2 = 4 - 4 = 0.$$
Or $0 \ne 1$ : le point $B$ n'appartient pas à la courbe.

**Étape 4 — Tester le point $C(-1\,;\,3)$.**
$$f(-1) = (-1)^2 - 2 \times (-1) = 1 + 2 = 3.$$
On a bien $f(-1) = 3$ : le point $C$ appartient à la courbe.

**Étape 5 — Tester le point $D(3\,;\,4)$.**
$$f(3) = 3^2 - 2 \times 3 = 9 - 6 = 3.$$
Or $3 \ne 4$ : le point $D$ n'appartient pas à la courbe.

**Étape 6 — Tester le point $E(0\,;\,0)$.**
$$f(0) = 0^2 - 2 \times 0 = 0.$$
On a bien $f(0) = 0$ : le point $E$ appartient à la courbe.

**Étape 7 — Rassembler les résultats.**
Les points qui appartiennent à la courbe sont $A(1\,;\,-1)$, $C(-1\,;\,3)$ et $E(0\,;\,0)$. Les points $B$ et $D$ sont éliminés.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(1\,;\,-1)$ », la proposition C : « $C(-1\,;\,3)$ » et la proposition E : « $E(0\,;\,0)$ ».
`,
  "2nde-fonctions-ex26": r`
**Étape 1 — Reconnaître une différence de deux carrés.**
On a $f(x) = (x - 2)^2 - 9$. Or $9 = 3^2$, donc
$$f(x) = (x - 2)^2 - 3^2.$$
C'est une différence de deux carrés de la forme $A^2 - B^2$, avec $A = x - 2$ et $B = 3$.

**Étape 2 — Appliquer l'identité $A^2 - B^2 = (A - B)(A + B)$.**
$$f(x) = \big((x - 2) - 3\big)\big((x - 2) + 3\big).$$

**Étape 3 — Simplifier chaque facteur.**
- Premier facteur : $(x - 2) - 3 = x - 2 - 3 = x - 5$.
- Second facteur : $(x - 2) + 3 = x - 2 + 3 = x + 1$.

Ainsi
$$f(x) = (x - 5)(x + 1).$$

**Étape 4 — Vérifier en développant.**
$$(x - 5)(x + 1) = x^2 + x - 5x - 5 = x^2 - 4x - 5.$$
Et d'autre part :
$$(x - 2)^2 - 9 = x^2 - 4x + 4 - 9 = x^2 - 4x - 5.$$
Les deux expressions coïncident : la factorisation est correcte. On peut aussi vérifier avec $x = 0$ : $f(0) = (-2)^2 - 9 = -5$ et $(0 - 5)(0 + 1) = -5$.

> **Conclusion.** La forme factorisée est $f(x) = \boxed{(x-5)(x+1)}$.
`,
  "2nde-fonctions-ex27": r`
**Étape 1 — Calculer $f(-1)$.**
Avec $f(x) = x^2 - 2x + 3$ :
$$f(-1) = (-1)^2 - 2 \times (-1) + 3 = 1 + 2 + 3 = 6.$$

**Étape 2 — Écrire l'équation $f(x) = f(-1)$.**
L'équation devient
$$x^2 - 2x + 3 = 6 \iff x^2 - 2x + 3 - 6 = 0 \iff x^2 - 2x - 3 = 0.$$

**Étape 3 — Factoriser et résoudre.**
On remarque que $-1$ est solution, puisque $(-1)^2 - 2 \times (-1) - 3 = 1 + 2 - 3 = 0$. Donc $(x + 1)$ est un facteur :
$$(x + 1)(x - 3) = x^2 - 3x + x - 3 = x^2 - 2x - 3.$$
L'équation équivaut à $(x + 1)(x - 3) = 0$, d'où $x = -1$ ou $x = 3$.

**Étape 4 — Vérifier et éliminer les autres propositions.**
$f(3) = 9 - 6 + 3 = 6 = f(-1)$. Les deux valeurs $-1$ et $3$ conviennent. La proposition A est correcte ; B oublie la solution évidente $x = -1$, C oublie $x = 3$, D oublie $x = -1$.

**Étape 5 — Interpréter graphiquement.**
La droite horizontale d'équation $y = 6$ coupe la parabole de $f$ en deux points d'abscisses $-1$ et $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $x = -1$ ou $x = 3$ ».
`,
  "2nde-fonctions-ex28": r`
**Étape 1 — Poser l'équation avec la valeur interdite.**
Pour $x \ne -1$, $f(x) = x$ équivaut à
$$\frac{2x - 3}{x + 1} = x.$$
La valeur $-1$ est exclue du domaine de définition.

**Étape 2 — Multiplier par $x + 1$.**
Pour $x \ne -1$, on multiplie les deux membres par $x + 1 \ne 0$ :
$$2x - 3 = x(x + 1) \iff 2x - 3 = x^2 + x.$$

**Étape 3 — Ramener à un trinôme nul.**
En regroupant dans le membre de gauche :
$$x^2 + x - 2x + 3 = 0 \iff x^2 - x + 3 = 0.$$
Ici $a = 1$, $b = -1$ et $c = 3$.

**Étape 4 — Calculer le discriminant.**
$$\Delta = b^2 - 4ac = (-1)^2 - 4 \times 1 \times 3 = 1 - 12 = -11.$$
Comme $\Delta = -11 < 0$, le trinôme $x^2 - x + 3$ ne s'annule pour aucun réel $x$ : l'équation n'a aucune solution.

**Étape 5 — Tenir compte de la valeur interdite.**
La seule valeur qui aurait pu être écartée est $-1$ ; elle ne figure de toute façon pas parmi les solutions. L'équation n'admet donc aucun réel solution.

> **Conclusion.** L'équation $f(x) = x$ admet $\boxed{0}$ solution.
`,
  "2nde-fonctions-ex29": r`
**Étape 1 — Analyser la proposition A.**
« Un réel peut avoir plusieurs antécédents par une fonction. » C'est vrai : par exemple, $9$ a deux antécédents par la fonction carré, $-3$ et $3$. Un nombre peut donc avoir zéro, un ou plusieurs antécédents. La proposition A est vraie.

**Étape 2 — Analyser la proposition B.**
« L'image d'un réel par une fonction est toujours unique. » C'est vrai : par définition, une fonction associe à chaque réel de son ensemble de définition un unique réel. La proposition B est vraie.

**Étape 3 — Analyser la proposition C.**
« Pour la fonction carré, tout réel positif ou nul admet exactement deux antécédents. » C'est faux : si $y > 0$, il existe bien deux antécédents, $\sqrt y$ et $-\sqrt y$, mais $0$ n'a qu'un seul antécédent, $0$ lui-même. La proposition C est fausse.

**Étape 4 — Analyser la proposition D.**
« Le point $(3\,;\,2)$ appartient à la courbe de $f$ si et seulement si $f(3) = 2$. » C'est vrai : par définition, la courbe de $f$ est l'ensemble des points $(x\,;\,f(x))$. La proposition D est vraie.

**Étape 5 — Analyser la proposition E.**
« La fonction inverse $x \mapsto \frac1x$ est définie en $0$. » C'est faux : la division par $0$ n'existe pas, le domaine de la fonction inverse est $\mathbb{R} \setminus \{0\}$. La proposition E est fausse.

**Étape 6 — Rassembler les réponses.**
Les affirmations vraies sont A, B et D ; les affirmations C et E sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un réel peut avoir plusieurs antécédents par une fonction. », la proposition B : « L'image d'un réel par une fonction est toujours unique. » et la proposition D : « Le point $(3\,;\,2)$ appartient à la courbe de $f$ si et seulement si $f(3) = 2$. »
`,
  "2nde-fonctions-ex30": r`
**Étape 1 — Ramener tous les termes dans le membre de gauche.**
On veut résoudre $x^2 < 2x + 3$. En retranchant $2x + 3$ aux deux membres :
$$x^2 - 2x - 3 < 0.$$

**Étape 2 — Factoriser le trinôme.**
On cherche deux nombres dont la somme vaut $-2$ et le produit $-3$ : ce sont $-3$ et $1$. Ainsi
$$x^2 - 2x - 3 = (x - 3)(x + 1).$$
On vérifie : $(x - 3)(x + 1) = x^2 + x - 3x - 3 = x^2 - 2x - 3$.

**Étape 3 — Étudier le signe du produit.**
Les racines sont $-1$ et $3$. Le produit $(x - 3)(x + 1)$ est du signe de $a = 1 > 0$ à l'extérieur des racines et du signe opposé entre les racines :
- pour $x < -1$ : les deux facteurs sont négatifs, le produit est positif ;
- pour $x = -1$ ou $x = 3$ : le produit est nul ;
- pour $-1 < x < 3$ : $x - 3 < 0$ et $x + 1 > 0$, le produit est négatif ;
- pour $x > 3$ : les deux facteurs sont positifs, le produit est positif.

Donc
$$x^2 - 2x - 3 < 0 \iff x \in ]-1\,;\,3[.$$

**Étape 4 — Lister les entiers relatifs solutions.**
Les entiers relatifs strictement compris entre $-1$ et $3$ sont $0$, $1$ et $2$. Les bornes $-1$ et $3$ sont exclues car elles donnent l'égalité, pas une inégalité stricte.

**Étape 5 — Vérifier.**
- $x = 0$ : $0^2 = 0 < 2 \times 0 + 3 = 3$, vrai.
- $x = 1$ : $1 < 2 + 3 = 5$, vrai.
- $x = 2$ : $4 < 4 + 3 = 7$, vrai.
- $x = -1$ : $1 < -2 + 3 = 1$, faux (égalité).
- $x = 3$ : $9 < 6 + 3 = 9$, faux (égalité).
- $x = 4$ : $16 < 8 + 3 = 11$, faux.

Il y a donc bien $3$ entiers solutions.

> **Conclusion.** Il existe $\boxed{3}$ entiers relatifs $x$ vérifiant $x^2 < 2x + 3$.
`,
};
