const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-calcul` (Calcul algébrique : puissances, racines et factorisation).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-calcul-ex1": r`
**Étape 1 — Identifier l'identité remarquable.**
L'expression $(2x-3)^2$ est le carré d'une différence : on utilise l'identité
$$(a-b)^2 = a^2 - 2ab + b^2.$$
Ici, $a = 2x$ et $b = 3$.

**Étape 2 — Développer chaque terme.**
On calcule séparément :
- $(2x)^2 = 2^2 \times x^2 = 4x^2$ ;
- $2ab = 2 \times (2x) \times 3 = 12x$ ;
- $b^2 = 3^2 = 9$.

**Étape 3 — Regrouper et réduire.**
En remplaçant dans l'identité :
$$(2x-3)^2 = (2x)^2 - 2 \times 2x \times 3 + 3^2 = 4x^2 - 12x + 9.$$
Il n'y a aucun autre terme de même degré à regrouper : le résultat est donc réduit.

**Étape 4 — Vérification.**
Pour $x = 1$, l'expression initiale vaut $(2-3)^2 = (-1)^2 = 1$ et la forme développée vaut $4 - 12 + 9 = 1$. Pour $x = 0$, on obtient $(-3)^2 = 9$ et $0 - 0 + 9 = 9$. Les deux formes coïncident.

> **Conclusion.** Le développement réduit est $\boxed{4x^2-12x+9}$.
`,
  "2nde-calcul-ex2": r`
**Étape 1 — Repérer un facteur commun.**
On écrit chaque terme comme un produit :
$$x^2 = x \times x \qquad\text{et}\qquad 5x = 5 \times x.$$
Le facteur $x$ apparaît dans les deux termes.

**Étape 2 — Mettre $x$ en facteur.**
Par la règle de distributivité $ka + kb = k(a+b)$ avec $k = x$, $a = x$ et $b = -5$ :
$$x^2 - 5x = x \times x - x \times 5 = x(x - 5).$$

**Étape 3 — Vérifier en développant.**
On contrôle le résultat en développant $x(x-5)$ :
$$x(x-5) = x \times x - x \times 5 = x^2 - 5x.$$
On retrouve bien l'expression de départ.

> **Conclusion.** La forme factorisée est $\boxed{x(x-5)}$.
`,
  "2nde-calcul-ex3": r`
**Étape 1 — Reconnaître une différence de deux carrés.**
$4x^2$ est le carré de $2x$ et $9$ est le carré de $3$. On a donc
$$4x^2 - 9 = (2x)^2 - 3^2.$$

**Étape 2 — Appliquer l'identité $a^2 - b^2 = (a-b)(a+b)$.**
Avec $a = 2x$ et $b = 3$ :
$$4x^2 - 9 = (2x)^2 - 3^2 = (2x - 3)(2x + 3).$$

**Étape 3 — Vérifier en développant.**
$$(2x-3)(2x+3) = 4x^2 + 6x - 6x - 9 = 4x^2 - 9.$$
Les termes en $x$ se compensent, on retrouve bien l'expression initiale.

> **Conclusion.** La forme factorisée de $4x^2 - 9$ est $\boxed{(2x-3)(2x+3)}$.
`,
  "2nde-calcul-ex4": r`
**Étape 1 — Décomposer chaque nombre pour faire apparaître un carré parfait.**
On cherche à écrire chaque radicande sous la forme $k^2 \times 2$ :
$$50 = 25 \times 2 = 5^2 \times 2 \qquad\text{et}\qquad 18 = 9 \times 2 = 3^2 \times 2.$$

**Étape 2 — Extraire les racines des carrés parfaits.**
Pour $a, b \ge 0$, $\sqrt{ab} = \sqrt{a}\sqrt{b}$. Ainsi :
$$\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25} \times \sqrt{2} = 5\sqrt{2}$$
et
$$\sqrt{18} = \sqrt{9 \times 2} = \sqrt{9} \times \sqrt{2} = 3\sqrt{2}.$$

**Étape 3 — Additionner les termes semblables.**
Les deux termes sont des multiples de $\sqrt{2}$ : on factorise par $\sqrt{2}$.
$$\sqrt{50} + \sqrt{18} = 5\sqrt{2} + 3\sqrt{2} = (5+3)\sqrt{2} = 8\sqrt{2}.$$

**Étape 4 — Vérification.**
Une valeur approchée : $\sqrt{50} \approx 7{,}071$ et $\sqrt{18} \approx 4{,}243$, leur somme vaut environ $11{,}314$, tandis que $8\sqrt{2} \approx 8 \times 1{,}414 = 11{,}314$. Le résultat est cohérent.

> **Conclusion.** La valeur exacte de la somme est $\boxed{8\sqrt{2}}$ (écriture acceptée : [code]8*sqrt(2)[/code]).
`,
  "2nde-calcul-ex5": r`
**Étape 1 — Calculer le carré sous la racine.**
$$(-5)^2 = (-5) \times (-5) = 25.$$

**Étape 2 — Appliquer la définition de la racine carrée.**
La racine carrée d'un nombre positif $a$ est l'unique nombre positif dont le carré vaut $a$. Ici $\sqrt{25} = 5$, car $5 \ge 0$ et $5^2 = 25$.

**Étape 3 — Examiner les propositions.**
- Proposition A : $-5$ est faux, une racine carrée est toujours positive ou nulle.
- Proposition B : $5$ est la valeur exacte de $\sqrt{25}$ : c'est la bonne réponse.
- Proposition C : $25$ est la valeur de $(-5)^2$, pas celle de sa racine carrée.
- Proposition D : $-25$ est faux, un nombre négatif n'a pas de racine carrée.

**Étape 4 — Retenir la règle générale.**
Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$. Ici $\sqrt{(-5)^2} = \lvert -5 \rvert = 5$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».
`,
  "2nde-calcul-ex6": r`
**Étape 1 — Appliquer la règle du produit de puissances.**
Pour tout réel $a \ne 0$ et tous entiers $m, n$ : $a^m \times a^n = a^{m+n}$. Ainsi
$$2^3 \times 2^{-5} = 2^{3 + (-5)} = 2^{-2}.$$

**Étape 2 — Passer à un exposant positif.**
Pour tout $a \ne 0$ et tout entier $n > 0$, $a^{-n} = \dfrac{1}{a^n}$. Donc
$$2^{-2} = \frac{1}{2^2} = \frac{1}{4}.$$

**Étape 3 — Donner l'écriture décimale.**
$$\frac{1}{4} = 0{,}25.$$

**Étape 4 — Vérification.**
$2^3 = 8$ et $2^{-5} = \dfrac{1}{32}$, donc le produit vaut $\dfrac{8}{32} = \dfrac{1}{4} = 0{,}25$.

> **Conclusion.** La valeur de $2^3 \times 2^{-5}$ est $\boxed{\dfrac{1}{4} = 0{,}25}$.
`,
  "2nde-calcul-ex7": r`
**Étape 1 — Choisir un dénominateur commun.**
Les dénominateurs sont $x-1$ et $x+1$. Leur produit $(x-1)(x+1)$ est un multiple commun ; comme $x \ne 1$ et $x \ne -1$, il est non nul.

**Étape 2 — Ramener les deux fractions au même dénominateur.**
On multiplie numérateur et dénominateur de la première fraction par $x+1$, et ceux de la seconde par $x-1$ :
$$\frac{1}{x-1} - \frac{1}{x+1} = \frac{x+1}{(x-1)(x+1)} - \frac{x-1}{(x+1)(x-1)}.$$

**Étape 3 — Regrouper et réduire le numérateur.**
$$= \frac{(x+1) - (x-1)}{(x-1)(x+1)} = \frac{x + 1 - x + 1}{(x-1)(x+1)} = \frac{2}{(x-1)(x+1)}.$$
Attention à bien distribuer le signe moins sur $x-1$ : $-(x-1) = -x+1$.

**Étape 4 — Reconnaître l'identité au dénominateur.**
$(x-1)(x+1) = x^2 - 1$, donc
$$\frac{1}{x-1} - \frac{1}{x+1} = \frac{2}{x^2 - 1}.$$

**Étape 5 — Vérification.**
Pour $x = 2$ : $\dfrac{1}{1} - \dfrac{1}{3} = \dfrac{2}{3}$ et $\dfrac{2}{2^2-1} = \dfrac{2}{3}$. Le résultat est cohérent.

> **Conclusion.** Pour $x \ne 1$ et $x \ne -1$, la différence est égale à $\boxed{\dfrac{2}{x^2-1}}$, c'est-à-dire $2/(x^2-1)$.
`,
  "2nde-calcul-ex8": r`
**Étape 1 — Identifier la forme du produit.**
$(x+3)(x-3)$ est du type $(a+b)(a-b)$ avec $a = x$ et $b = 3$.

**Étape 2 — Appliquer l'identité remarquable.**
Pour tous réels $a$ et $b$ :
$$(a+b)(a-b) = a^2 - b^2.$$
On obtient donc
$$(x+3)(x-3) = x^2 - 3^2 = x^2 - 9.$$

**Étape 3 — Vérifier par la double distributivité.**
$$(x+3)(x-3) = x^2 - 3x + 3x - 9 = x^2 - 9.$$
Les termes $-3x$ et $+3x$ s'annulent, ce qui confirme le résultat. On contrôle aussi avec $x = 2$ : $(5)(-1) = -5$ et $2^2 - 9 = -5$.

> **Conclusion.** L'expression développée et réduite est $\boxed{x^2-9}$.
`,
  "2nde-calcul-ex9": r`
**Étape 1 — Repérer l'identité remarquable.**
$(2x-1)^2$ est le carré d'une différence. On utilise
$$(a-b)^2 = a^2 - 2ab + b^2$$
avec $a = 2x$ et $b = 1$.

**Étape 2 — Développer chaque terme.**
- $a^2 = (2x)^2 = 4x^2$ ;
- $2ab = 2 \times (2x) \times 1 = 4x$ ;
- $b^2 = 1^2 = 1$.

**Étape 3 — Regrouper.**
$$(2x-1)^2 = (2x)^2 - 2 \times 2x \times 1 + 1^2 = 4x^2 - 4x + 1.$$

**Étape 4 — Vérification.**
Pour $x = 2$ : $(4-1)^2 = 3^2 = 9$ et $4 \times 4 - 4 \times 2 + 1 = 16 - 8 + 1 = 9$. Le développement est correct.

> **Conclusion.** L'expression développée et réduite est $\boxed{4x^2-4x+1}$.
`,
  "2nde-calcul-ex10": r`
**Étape 1 — Factoriser le dénominateur.**
$x^2 - 1 = x^2 - 1^2$ est une différence de deux carrés. Avec $a^2-b^2 = (a-b)(a+b)$ :
$$x^2 - 1 = (x-1)(x+1).$$

**Étape 2 — Écrire la fraction sous forme factorisée.**
$$\frac{x-1}{x^2-1} = \frac{x-1}{(x-1)(x+1)}.$$
Cette écriture n'a de sens que si le dénominateur est non nul, c'est-à-dire $x \ne 1$ et $x \ne -1$ (l'énoncé exclut $x = 1$ ; la valeur $x = -1$ est également à exclure).

**Étape 3 — Simplifier par le facteur commun.**
Pour $x \ne 1$, le facteur $x-1$ est non nul et peut être simplifié au numérateur et au dénominateur :
$$\frac{x-1}{(x-1)(x+1)} = \frac{1}{x+1}.$$

**Étape 4 — Vérification.**
Pour $x = 2$ : $\dfrac{2-1}{2^2-1} = \dfrac{1}{3}$ et $\dfrac{1}{2+1} = \dfrac{1}{3}$. L'égalité est vérifiée.

> **Conclusion.** Pour $x \ne 1$ et $x \ne -1$, la fraction simplifiée est $\boxed{\dfrac{1}{x+1}}$, c'est-à-dire $1/(x+1)$.
`,
  "2nde-calcul-ex11": r`
**Étape 1 — Simplifier l'intérieur de la parenthèse.**
Pour des puissances de $10$ : $10^m \times 10^n = 10^{m+n}$. Ainsi
$$10^3 \times 10^{-5} = 10^{3 + (-5)} = 10^{-2}.$$

**Étape 2 — Élever à la puissance 2.**
Pour tout entier $m$ et tout entier $n$ : $(10^m)^n = 10^{m \times n}$. On obtient
$$\left(10^{-2}\right)^2 = 10^{-2 \times 2} = 10^{-4}.$$

**Étape 3 — Passer à l'écriture décimale.**
$$10^{-4} = \frac{1}{10^4} = \frac{1}{10000} = 0{,}0001.$$

**Étape 4 — Vérification.**
$10^3 \times 10^{-5} = 1000 \times 0{,}00001 = 0{,}01 = 10^{-2}$, puis $(0{,}01)^2 = 0{,}0001$. Le calcul est cohérent.

> **Conclusion.** La valeur exacte est $\boxed{\dfrac{1}{10000} = 0{,}0001}$.
`,
  "2nde-calcul-ex12": r`
**Étape 1 — Écrire le cube comme un produit.**
$$(2x+1)^3 = (2x+1)(2x+1)^2.$$

**Étape 2 — Développer le carré.**
Avec $(a+b)^2 = a^2+2ab+b^2$ et $a = 2x$, $b = 1$ :
$$(2x+1)^2 = (2x)^2 + 2 \times 2x \times 1 + 1^2 = 4x^2 + 4x + 1.$$

**Étape 3 — Multiplier par $(2x+1)$.**
On développe le produit $(4x^2 + 4x + 1)(2x + 1)$ :
$$(4x^2+4x+1)(2x+1) = 4x^2 \times 2x + 4x^2 \times 1 + 4x \times 2x + 4x \times 1 + 1 \times 2x + 1 \times 1.$$
Soit
$$8x^3 + 4x^2 + 8x^2 + 4x + 2x + 1.$$

**Étape 4 — Réduire et vérifier.**
En regroupant les termes de même degré :
$$8x^3 + (4+8)x^2 + (4+2)x + 1 = 8x^3 + 12x^2 + 6x + 1.$$
Pour $x = 1$ : $(2+1)^3 = 27$ et $8 + 12 + 6 + 1 = 27$. Le résultat est confirmé.

> **Conclusion.** Le développement réduit est $\boxed{8x^3+12x^2+6x+1}$.
`,
  "2nde-calcul-ex13": r`
**Étape 1 — Transformer l'expression pour faire apparaître $x-1$.**
On remarque que
$$x^2 - 2x = x^2 - 2x + 1 - 1 = (x-1)^2 - 1,$$
car $(x-1)^2 = x^2 - 2x + 1$.

**Étape 2 — Calculer $x-1$.**
Avec $x = 1 + \sqrt{2}$ :
$$x - 1 = \left(1 + \sqrt{2}\right) - 1 = \sqrt{2}.$$

**Étape 3 — Calculer $(x-1)^2$ puis l'expression.**
$$(x-1)^2 = (\sqrt{2})^2 = 2.$$
Donc
$$x^2 - 2x = (x-1)^2 - 1 = 2 - 1 = 1.$$

**Étape 4 — Vérification directe.**
On développe $(1+\sqrt{2})^2 = 1 + 2\sqrt{2} + 2 = 3 + 2\sqrt{2}$, puis
$$x^2 - 2x = (3 + 2\sqrt{2}) - 2(1+\sqrt{2}) = 3 + 2\sqrt{2} - 2 - 2\sqrt{2} = 1.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** Pour $x = 1+\sqrt{2}$, on a $x^2 - 2x = \boxed{1}$.
`,
  "2nde-calcul-ex14": r`
**Question 1 — Développer et réduire $A(x)$.**

**Étape 1 — Développer les deux carrés.**
Avec $(a-b)^2 = a^2-2ab+b^2$ : $(3x-2)^2 = 9x^2 - 12x + 4$.
Avec $(a+b)^2 = a^2+2ab+b^2$ : $(x+5)^2 = x^2 + 10x + 25$.
On a donc
$$A(x) = (9x^2 - 12x + 4) - (x^2 + 10x + 25).$$

**Étape 2 — Distribuer le signe moins et réduire.**
$$A(x) = 9x^2 - 12x + 4 - x^2 - 10x - 25 = 8x^2 - 22x - 21.$$

**Question 2 — Factoriser $A(x)$.**

**Étape 1 — Reconnaître une différence de deux carrés.**
$A(x)$ est de la forme $a^2 - b^2$ avec $a = 3x-2$ et $b = x+5$. Or $a^2 - b^2 = (a-b)(a+b)$.

**Étape 2 — Simplifier chaque facteur.**
- $a - b = (3x-2) - (x+5) = 3x - 2 - x - 5 = 2x - 7$ ;
- $a + b = (3x-2) + (x+5) = 3x - 2 + x + 5 = 4x + 3$.

Ainsi
$$A(x) = (2x-7)(4x+3).$$

**Étape 3 — Vérification par développement.**
$$(2x-7)(4x+3) = 8x^2 + 6x - 28x - 21 = 8x^2 - 22x - 21.$$
On retrouve bien l'expression développée.

**Question 3 — Résoudre $A(x) = 0$.**

**Étape 1 — Utiliser la forme factorisée.**
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul :
$$(2x-7)(4x+3) = 0 \iff 2x - 7 = 0 \quad\text{ou}\quad 4x + 3 = 0.$$

**Étape 2 — Résoudre chaque équation.**
- $2x - 7 = 0$ donne $2x = 7$, soit $x = \dfrac{7}{2}$ ;
- $4x + 3 = 0$ donne $4x = -3$, soit $x = -\dfrac{3}{4}$.

L'ensemble des solutions est $S = \left\{-\dfrac{3}{4}\,;\,\dfrac{7}{2}\right\}$.

**Question 4 — Calculer la somme des solutions.**

**Étape 1 — Additionner les deux solutions.**
$$\frac{7}{2} + \left(-\frac{3}{4}\right) = \frac{7}{2} - \frac{3}{4} = \frac{14}{4} - \frac{3}{4} = \frac{11}{4}.$$

**Étape 2 — Donner la valeur décimale.**
$$\frac{11}{4} = 2{,}75.$$

**Étape 3 — Vérification.**
Avec la forme développée, la somme des solutions de $8x^2 - 22x - 21 = 0$ vaut $-\dfrac{b}{a} = \dfrac{22}{8} = \dfrac{11}{4} = 2{,}75$. Le résultat est confirmé.

> **Conclusion.** La somme des solutions de l'équation $A(x) = 0$ est $\boxed{\dfrac{11}{4} = 2{,}75}$.
`,
  "2nde-calcul-ex15": r`
**Question 1 — Calculer $(1+\sqrt{2})^2$ et $(1-\sqrt{2})^2$.**

**Étape 1 — Développer le premier carré.**
Avec $(a+b)^2 = a^2 + 2ab + b^2$ et $a = 1$, $b = \sqrt{2}$ :
$$(1+\sqrt{2})^2 = 1^2 + 2 \times 1 \times \sqrt{2} + (\sqrt{2})^2 = 1 + 2\sqrt{2} + 2 = 3 + 2\sqrt{2}.$$

**Étape 2 — Développer le second carré.**
Avec $(a-b)^2 = a^2 - 2ab + b^2$ :
$$(1-\sqrt{2})^2 = 1^2 - 2 \times 1 \times \sqrt{2} + (\sqrt{2})^2 = 1 - 2\sqrt{2} + 2 = 3 - 2\sqrt{2}.$$

**Question 2 — Justifier les signes et simplifier les racines.**

**Étape 1 — Étudier le signe de $1+\sqrt{2}$.**
$1 > 0$ et $\sqrt{2} > 0$, donc leur somme $1+\sqrt{2}$ est strictement positive.

**Étape 2 — Étudier le signe de $1-\sqrt{2}$.**
On a $\sqrt{2} \approx 1{,}414 > 1$, donc $1 - \sqrt{2} < 0$ (en effet $1^2 < 2$, donc $1 < \sqrt{2}$).

**Étape 3 — Utiliser $\sqrt{x^2} = \lvert x \rvert$.**
Pour tout réel $x$, $\sqrt{x^2} = \lvert x \rvert$. Comme $3+2\sqrt{2} = (1+\sqrt{2})^2$ et $1+\sqrt{2} > 0$ :
$$\sqrt{3+2\sqrt{2}} = \sqrt{(1+\sqrt{2})^2} = \lvert 1+\sqrt{2} \rvert = 1+\sqrt{2}.$$
De même, $3-2\sqrt{2} = (1-\sqrt{2})^2$ et $1-\sqrt{2} < 0$, donc $\lvert 1-\sqrt{2} \rvert = -(1-\sqrt{2}) = \sqrt{2}-1$ :
$$\sqrt{3-2\sqrt{2}} = \sqrt{(1-\sqrt{2})^2} = \lvert 1-\sqrt{2} \rvert = \sqrt{2}-1.$$

**Question 3 — Calculer $B$, puis $B^2$.**

**Étape 1 — Simplifier $B$.**
$$B = (1+\sqrt{2}) + (\sqrt{2}-1) = 1 + \sqrt{2} + \sqrt{2} - 1 = 2\sqrt{2}.$$

**Étape 2 — Calculer $B^2$.**
$$B^2 = (2\sqrt{2})^2 = 2^2 \times (\sqrt{2})^2 = 4 \times 2 = 8.$$

**Étape 3 — Vérification numérique.**
$B = 2\sqrt{2} \approx 2{,}828$, donc $B^2 \approx 7{,}999 \approx 8$. Le résultat est cohérent.

> **Conclusion.** La valeur de $B^2$ est $\boxed{8}$.
`,
  "2nde-calcul-ex16": r`
**Étape 1 — Appliquer les règles de priorité.**
Dans l'écriture $-3^4$, l'exposant $4$ ne porte que sur le nombre $3$, pas sur le signe moins. La puissance est donc calculée d'abord, puis on applique le signe :
$$-3^4 = -(3^4).$$

**Étape 2 — Calculer la puissance.**
$$3^4 = 3 \times 3 \times 3 \times 3 = 81.$$
Donc
$$-3^4 = -81.$$

**Étape 3 — Examiner chaque proposition.**
- Proposition A : $-81$ correspond au calcul correct : c'est la bonne réponse.
- Proposition B : $81$ est la valeur de $(-3)^4$, où le signe moins est compris dans la base élevée à la puissance $4$.
- Proposition C : $-12$ confondrait la puissance avec la multiplication $3 \times 4$.
- Proposition D : $12$ est la valeur de $3 \times 4$, sans rapport avec la puissance.

**Étape 4 — Vérification avec l'autre écriture.**
$(-3)^4 = (-3) \times (-3) \times (-3) \times (-3) = 81$, ce qui montre bien que le signe compte selon la place des parenthèses.

> **Conclusion.** La bonne réponse est la proposition A : « $-81$ ».
`,
  "2nde-calcul-ex17": r`
**Étape 1 — Utiliser la règle des exposants négatifs.**
Pour tout réel $a \ne 0$ et tout entier $n > 0$ : $a^{-n} = \dfrac{1}{a^n}$. Avec $a = \dfrac{2}{3}$ et $n = 2$ :
$$\left(\frac{2}{3}\right)^{-2} = \frac{1}{\left(\frac{2}{3}\right)^2}.$$

**Étape 2 — Élever la fraction au carré.**
$$\left(\frac{2}{3}\right)^2 = \frac{2^2}{3^2} = \frac{4}{9}.$$

**Étape 3 — Prendre l'inverse.**
$$\frac{1}{\frac{4}{9}} = \frac{9}{4}.$$

**Étape 4 — Donner la valeur décimale et vérifier.**
$$\frac{9}{4} = 2{,}25.$$
Autre méthode : $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$. Le résultat est confirmé.

> **Conclusion.** La valeur de $\left(\frac{2}{3}\right)^{-2}$ est $\boxed{\dfrac{9}{4} = 2{,}25}$.
`,
  "2nde-calcul-ex18": r`
**Étape 1 — Chercher le plus grand carré parfait divisant 75.**
On décompose $75$ en produit de facteurs : $75 = 3 \times 25 = 3 \times 5^2$. Le plus grand carré parfait qui divise $75$ est donc $25$.

**Étape 2 — Utiliser la règle du produit des racines.**
Pour $a, b \ge 0$, $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$. Ainsi
$$\sqrt{75} = \sqrt{25 \times 3} = \sqrt{25} \times \sqrt{3} = 5\sqrt{3}.$$

**Étape 3 — Conclure sur la forme demandée.**
On a obtenu $\sqrt{75} = a\sqrt{b}$ avec $a = 5$ et $b = 3$. Comme $3$ n'est divisible par aucun carré parfait autre que $1$, $b = 3$ est le plus petit entier $b > 1$ possible.

**Étape 4 — Vérification.**
$(5\sqrt{3})^2 = 25 \times 3 = 75$, donc $5\sqrt{3}$ est bien la racine carrée positive de $75$ (et $5\sqrt{3} \approx 8{,}66$).

> **Conclusion.** La réponse est « 5sqrt3 », c'est-à-dire $\boxed{5\sqrt{3}}$.
`,
  "2nde-calcul-ex19": r`
**Étape 1 — Rappeler les règles sur les racines carrées.**
Pour $a, b \ge 0$ : $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ et $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$ (avec $b > 0$). En revanche, il n'existe pas de règle pour $\sqrt{a+b}$. De plus, $\sqrt{x^2} = \lvert x \rvert$ et $(\sqrt{x})^2 = x$ pour $x \ge 0$.

**Étape 2 — Tester chaque égalité.**
- A : $\sqrt{16 \times 9} = \sqrt{144} = 12$ et $\sqrt{16} \times \sqrt{9} = 4 \times 3 = 12$. L'égalité est vraie.
- B : $\sqrt{4+9} = \sqrt{13}$ alors que $\sqrt{4}+\sqrt{9} = 2+3 = 5$. Or $\sqrt{13} \ne 5$ (car $13 \ne 25$). L'égalité est fausse.
- C : $(\sqrt{7})^2 = 7$ par définition de la racine carrée de $7 \ge 0$. L'égalité est vraie.
- D : $\sqrt{(-7)^2} = \sqrt{49} = 7 = \lvert -7 \rvert \ne -7$. L'égalité est fausse.
- E : $\sqrt{\dfrac{16}{25}} = \dfrac{\sqrt{16}}{\sqrt{25}} = \dfrac{4}{5}$. L'égalité est vraie.

**Étape 3 — Conclure.**
Les seules égalités vraies sont les propositions A, C et E.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{16 \times 9} = \sqrt{16} \times \sqrt{9}$ », la proposition C : « $(\sqrt{7})^2 = 7$ » et la proposition E : « $\sqrt{\frac{16}{25}} = \frac{4}{5}$ ».
`,
  "2nde-calcul-ex20": r`
**Étape 1 — Simplifier le numérateur.**
Pour tout $a \ne 0$ et tous entiers $m, n$ : $a^m \times a^n = a^{m+n}$. Donc
$$2^{-3} \times 2^5 = 2^{-3+5} = 2^2.$$

**Étape 2 — Simplifier le quotient.**
Pour tout $a \ne 0$ et tous entiers $m, n$ : $\dfrac{a^m}{a^n} = a^{m-n}$. Avec $m = 2$ et $n = -1$ :
$$\frac{2^2}{2^{-1}} = 2^{2 - (-1)} = 2^{2+1} = 2^3.$$

**Étape 3 — Calculer la valeur.**
$$2^3 = 8.$$

**Étape 4 — Vérification directe.**
$2^{-3} = \dfrac{1}{8}$ et $2^5 = 32$, donc le numérateur vaut $4$. Le dénominateur $2^{-1}$ vaut $\dfrac{1}{2}$, et $\dfrac{4}{\frac{1}{2}} = 8$. Le résultat est confirmé.

> **Conclusion.** La valeur de l'expression est $\boxed{8}$.
`,
  "2nde-calcul-ex21": r`
**Étape 1 — Mettre $x$ en facteur commun.**
Les deux termes $x^3 = x \times x^2$ et $9x = 9 \times x$ contiennent le facteur $x$ :
$$x^3 - 9x = x(x^2 - 9).$$

**Étape 2 — Factoriser $x^2 - 9$.**
$x^2 - 9 = x^2 - 3^2$ est une différence de deux carrés. Avec $a^2 - b^2 = (a-b)(a+b)$ :
$$x^2 - 9 = (x-3)(x+3).$$
La factorisation complète est donc
$$x^3 - 9x = x(x-3)(x+3).$$

**Étape 3 — Examiner les propositions.**
- A : $x(x-3)(x+3)$ est exactement la forme obtenue : c'est la bonne réponse.
- B : $x(x-3)^2 = x(x^2 - 6x + 9) = x^3 - 6x^2 + 9x$, ce n'est pas $x^3 - 9x$.
- C : $(x-3)(x+3) = x^2 - 9$ : il manque le facteur $x$.
- D : $x(x+3)^2 = x(x^2 + 6x + 9) = x^3 + 6x^2 + 9x$, différent de l'expression de départ.

**Étape 4 — Vérification.**
En développant la proposition A : $x(x-3)(x+3) = x(x^2 - 9) = x^3 - 9x$. Le résultat est confirmé.

> **Conclusion.** La bonne réponse est la proposition A : « $x(x-3)(x+3)$ ».
`,
  "2nde-calcul-ex22": r`
**Étape 1 — Reconnaître l'identité remarquable.**
$(2+\sqrt{3})(2-\sqrt{3})$ est de la forme $(a+b)(a-b)$ avec $a = 2$ et $b = \sqrt{3}$. On utilise
$$(a+b)(a-b) = a^2 - b^2.$$

**Étape 2 — Calculer chaque carré.**
$$a^2 = 2^2 = 4 \qquad\text{et}\qquad b^2 = (\sqrt{3})^2 = 3.$$

**Étape 3 — Soustraire.**
$$(2+\sqrt{3})(2-\sqrt{3}) = 2^2 - (\sqrt{3})^2 = 4 - 3 = 1.$$

**Étape 4 — Vérification par développement direct.**
$$(2+\sqrt{3})(2-\sqrt{3}) = 4 - 2\sqrt{3} + 2\sqrt{3} - 3 = 1.$$
Les termes en $\sqrt{3}$ s'annulent, on retrouve bien $1$.

> **Conclusion.** Le produit vaut $\boxed{1}$.
`,
  "2nde-calcul-ex23": r`
**Étape 1 — Calculer les inverses.**
Pour tout $a \ne 0$ : $a^{-1} = \dfrac{1}{a}$. Donc $2^{-1} = \dfrac{1}{2}$ et $3^{-1} = \dfrac{1}{3}$.

**Étape 2 — Réduire la différence au même dénominateur.**
Le dénominateur commun de $2$ et $3$ est $6$ :
$$2^{-1} - 3^{-1} = \frac{1}{2} - \frac{1}{3} = \frac{3}{6} - \frac{2}{6} = \frac{3-2}{6} = \frac{1}{6}.$$

**Étape 3 — Prendre l'inverse du résultat.**
Pour tout $a \ne 0$ : $(a^{-1})^{-1} = a$. Ici
$$\left(\frac{1}{6}\right)^{-1} = \frac{1}{\frac{1}{6}} = 6.$$

**Étape 4 — Vérification.**
On contrôle que $6 \times \left(\dfrac{1}{2} - \dfrac{1}{3}\right) = 6 \times \dfrac{1}{6} = 1$, ce qui est cohérent avec la définition de l'inverse.

> **Conclusion.** La valeur de $\left(2^{-1}-3^{-1}\right)^{-1}$ est $\boxed{6}$.
`,
  "2nde-calcul-ex24": r`
**Étape 1 — Développer la proposition A.**
$$(x-4)(x+2) = x^2 + 2x - 4x - 8 = x^2 - 2x - 8.$$
L'expression A est égale à $x^2 - 2x - 8$ : elle convient.

**Étape 2 — Développer la proposition B.**
$$(x+4)(x-2) = x^2 - 2x + 4x - 8 = x^2 + 2x - 8.$$
Le terme en $x$ est $+2x$ et non $-2x$ : B ne convient pas.

**Étape 3 — Développer les propositions C et D.**
Pour C, avec $(x-1)^2 = x^2 - 2x + 1$ :
$$(x-1)^2 - 9 = x^2 - 2x + 1 - 9 = x^2 - 2x - 8.$$
C convient.
Pour D, avec $(x-2)^2 = x^2 - 4x + 4$ :
$$(x-2)^2 - 4 = x^2 - 4x + 4 - 4 = x^2 - 4x.$$
D ne convient pas.

**Étape 4 — Développer la proposition E.**
$$(x-4)(x-2) = x^2 - 2x - 4x + 8 = x^2 - 6x + 8.$$
E ne convient pas.

**Étape 5 — Recouper par la factorisation.**
Chercher deux nombres de somme $-2$ et de produit $-8$ donne $-4$ et $2$, donc $x^2 - 2x - 8 = (x-4)(x+2)$, ce qui confirme A. La forme C s'obtient en complétant le carré : $x^2 - 2x - 8 = (x-1)^2 - 1 - 8 = (x-1)^2 - 9$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-4)(x+2)$ » et la proposition C : « $(x-1)^2 - 9$ ».
`,
  "2nde-calcul-ex25": r`
**Étape 1 — Appliquer la double distributivité.**
Pour tous réels $a,b,c,d$ : $(a+b)(c+d) = ac + ad + bc + bd$. Avec $a = 2x$, $b = 5$, $c = 3x$ et $d = -1$ :
$$(2x+5)(3x-1) = 2x \times 3x + 2x \times (-1) + 5 \times 3x + 5 \times (-1).$$

**Étape 2 — Calculer chaque produit.**
$$2x \times 3x = 6x^2, \qquad 2x \times (-1) = -2x, \qquad 5 \times 3x = 15x, \qquad 5 \times (-1) = -5.$$

**Étape 3 — Regrouper les termes semblables.**
$$(2x+5)(3x-1) = 6x^2 - 2x + 15x - 5 = 6x^2 + 13x - 5.$$

**Étape 4 — Vérification.**
Pour $x = 1$ : $(2+5)(3-1) = 7 \times 2 = 14$ et $6 + 13 - 5 = 14$. Pour $x = 0$ : $5 \times (-1) = -5$ et $-5$. Le développement est correct.

> **Conclusion.** Le développement réduit est $\boxed{6x^2+13x-5}$.
`,
  "2nde-calcul-ex26": r`
**Étape 1 — Factoriser le numérateur.**
$x^2 - 4 = x^2 - 2^2$ est une différence de deux carrés. Avec $a^2 - b^2 = (a-b)(a+b)$ :
$$x^2 - 4 = (x-2)(x+2).$$

**Étape 2 — Remplacer dans la fraction.**
Pour $x \ne 2$, le dénominateur $x-2$ est non nul :
$$\frac{x^2-4}{x-2} = \frac{(x-2)(x+2)}{x-2}.$$

**Étape 3 — Simplifier par le facteur commun.**
Le facteur $x-2$ est non nul, on peut le simplifier au numérateur et au dénominateur :
$$\frac{(x-2)(x+2)}{x-2} = x+2.$$

**Étape 4 — Vérification.**
Pour $x = 3$ : $\dfrac{9-4}{3-2} = \dfrac{5}{1} = 5$ et $3+2 = 5$. Pour $x = 0$ : $\dfrac{-4}{-2} = 2$ et $0+2 = 2$. L'égalité est vérifiée.

> **Conclusion.** Pour $x \ne 2$, l'expression simplifiée est $\boxed{x+2}$ (réponse acceptée : « x+2 »).
`,
  "2nde-calcul-ex27": r`
**Étape 1 — Faire apparaître $\sqrt{3}$ dans chaque racine.**
On décompose chaque radicande en produit d'un carré parfait par $3$ :
$$12 = 4 \times 3 = 2^2 \times 3, \qquad 27 = 9 \times 3 = 3^2 \times 3, \qquad 48 = 16 \times 3 = 4^2 \times 3.$$
Ainsi, pour $a, b \ge 0$, $\sqrt{ab} = \sqrt{a}\sqrt{b}$ donne
$$\sqrt{12} = 2\sqrt{3}, \qquad \sqrt{27} = 3\sqrt{3}, \qquad \sqrt{48} = 4\sqrt{3}.$$

**Étape 2 — Remplacer et regrouper les termes semblables.**
$$\sqrt{12} + \sqrt{27} - \sqrt{48} = 2\sqrt{3} + 3\sqrt{3} - 4\sqrt{3} = (2+3-4)\sqrt{3} = \sqrt{3}.$$

**Étape 3 — Examiner les propositions.**
- A : $\sqrt{3}$ est le résultat obtenu : c'est la bonne réponse.
- B : $-\sqrt{3}$ aurait le mauvais signe (le coefficient vaut $+1$).
- C : $5\sqrt{3}$ correspondrait à $2+3=5$ en oubliant de soustraire $4\sqrt{3}$.
- D : $9\sqrt{3}$ correspondrait à la somme $2+3+4=9$ des coefficients, sans tenir compte des signes.

**Étape 4 — Vérification numérique.**
$\sqrt{12} \approx 3{,}464$, $\sqrt{27} \approx 5{,}196$ et $\sqrt{48} \approx 6{,}928$. La somme vaut environ $3{,}464 + 5{,}196 - 6{,}928 = 1{,}732 \approx \sqrt{3}$. Le résultat est cohérent.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{3}$ ».
`,
  "2nde-calcul-ex28": r`
**Étape 1 — Choisir le dénominateur commun.**
Les dénominateurs sont $x+1$ et $x-2$, supposés non nuls car $x \ne -1$ et $x \ne 2$. Le dénominateur commun est $(x+1)(x-2)$.

**Étape 2 — Ramener au même dénominateur.**
On multiplie le numérateur et le dénominateur de la première fraction par $x-2$, et ceux de la seconde par $x+1$ :
$$\frac{2}{x+1} + \frac{3}{x-2} = \frac{2(x-2) + 3(x+1)}{(x+1)(x-2)}.$$

**Étape 3 — Développer et réduire le numérateur.**
$$2(x-2) + 3(x+1) = 2x - 4 + 3x + 3 = 5x - 1.$$
D'où
$$\frac{2}{x+1} + \frac{3}{x-2} = \frac{5x-1}{(x+1)(x-2)}.$$

**Étape 4 — Écarter les autres propositions.**
- A : $\dfrac{5x-1}{(x+1)(x-2)}$ est le résultat obtenu : c'est la bonne réponse.
- B : $\dfrac{5}{(x+1)(x-2)}$ additionnerait les numérateurs sans les multiplier par les bons facteurs.
- C : $\dfrac{5x-7}{(x+1)(x-2)}$ s'obtiendrait avec $2(x-2)+3(x-1) = 5x-7$, soit une erreur de signe dans le facteur $x+1$.
- D : $\dfrac{5x+1}{(x+1)(x-2)}$ ne correspond pas à $5x-1$ (par exemple $2(x+2)+3(x-1) = 5x+1$, avec des signes erronés).

**Étape 5 — Vérification.**
Pour $x = 0$ : $\dfrac{2}{1} + \dfrac{3}{-2} = 2 - 1{,}5 = 0{,}5$ et $\dfrac{5 \times 0 - 1}{(1)(-2)} = \dfrac{-1}{-2} = 0{,}5$. Le résultat est cohérent.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5x-1}{(x+1)(x-2)}$ ».
`,
  "2nde-calcul-ex29": r`
**Étape 1 — Développer $(1-\sqrt{3})^2$.**
Avec $(a-b)^2 = a^2 - 2ab + b^2$, $a = 1$ et $b = \sqrt{3}$ :
$$(1-\sqrt{3})^2 = 1^2 - 2 \times 1 \times \sqrt{3} + (\sqrt{3})^2 = 1 - 2\sqrt{3} + 3 = 4 - 2\sqrt{3}.$$

**Étape 2 — Ajouter $2\sqrt{3}$.**
$$(1-\sqrt{3})^2 + 2\sqrt{3} = (4 - 2\sqrt{3}) + 2\sqrt{3} = 4.$$
Les termes $-2\sqrt{3}$ et $+2\sqrt{3}$ s'annulent.

**Étape 3 — Vérification.**
On peut contrôler par une valeur approchée : $1-\sqrt{3} \approx -0{,}732$, son carré vaut environ $0{,}536$, et $2\sqrt{3} \approx 3{,}464$ ; la somme vaut environ $4{,}000$. Le résultat exact est bien $4$.

> **Conclusion.** La valeur de l'expression est $\boxed{4}$.
`,
  "2nde-calcul-ex30": r`
**Étape 1 — Calculer l'inverse de $x$.**
On multiplie le numérateur et le dénominateur par l'expression conjuguée $3+2\sqrt{2}$ :
$$\frac{1}{3-2\sqrt{2}} = \frac{3+2\sqrt{2}}{(3-2\sqrt{2})(3+2\sqrt{2})}.$$

**Étape 2 — Calculer le dénominateur.**
Avec $(a-b)(a+b) = a^2 - b^2$ :
$$(3-2\sqrt{2})(3+2\sqrt{2}) = 3^2 - (2\sqrt{2})^2 = 9 - 4 \times 2 = 9 - 8 = 1.$$
Ainsi
$$\frac{1}{x} = \frac{3+2\sqrt{2}}{1} = 3+2\sqrt{2}.$$

**Étape 3 — Additionner $x$ et son inverse.**
$$x + \frac{1}{x} = (3-2\sqrt{2}) + (3+2\sqrt{2}) = 6.$$

**Étape 4 — Vérification.**
$x = 3-2\sqrt{2} \approx 0{,}172$ et $\dfrac{1}{x} \approx 5{,}828$ ; la somme vaut environ $6{,}000$. De plus $x \ne 0$ car $3-2\sqrt{2} > 0$ (puisque $9 > 8$), donc l'inverse existe bien.

> **Conclusion.** Pour $x = 3-2\sqrt{2}$, on a $x + \frac{1}{x} = \boxed{6}$.
`,
};
