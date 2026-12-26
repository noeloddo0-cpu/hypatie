const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-derivation` (Dérivation et tangentes).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-derivation-ex1": r`
**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = 3x^3 - 2x^2 + 5$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$. Par linéarité de la dérivation, on dérive chaque terme en utilisant $(k x^n)' = k \times n x^{n-1}$ et le fait que la dérivée d'une constante est nulle :
- $(3x^3)' = 3 \times 3x^2 = 9x^2$ ;
- $(-2x^2)' = -2 \times 2x = -4x$ ;
- $(5)' = 0$.

**Étape 2 — Additionner et simplifier.**
En regroupant les dérivées des trois termes, on obtient
$$f'(x) = 9x^2 - 4x + 0 = 9x^2 - 4x.$$
Le terme constant $5$ disparaît : il ne modifie pas la pente des tangentes à la courbe.

**Étape 3 — Vérification par le taux d'accroissement.**
Calculons $f(x+h)-f(x)$ pour $h \neq 0$ :
$$f(x+h)-f(x) = 3\big((x+h)^3-x^3\big) - 2\big((x+h)^2-x^2\big) = h(9x^2-4x) + h^2(9x-2) + 3h^3.$$
En divisant par $h$, on obtient $\frac{f(x+h)-f(x)}{h} = 9x^2 - 4x + h(9x-2+3h)$, qui tend vers $9x^2 - 4x$ quand $h$ tend vers $0$. On retrouve bien la dérivée calculée.

> **Conclusion.** La dérivée de $f$ est $\boxed{9x^2 - 4x}$.
`,
  "1re-derivation-ex2": r`
**Étape 1 — Calculer l'image de $2$ par $f$.**
On a $f(x) = x^2 - 3x$, donc
$$f(2) = 2^2 - 3 \times 2 = 4 - 6 = -2.$$
Le point de tangence est donc $A(2\,;\,-2)$.

**Étape 2 — Calculer le nombre dérivé $f'(2)$.**
La fonction $f$ est un polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x) = 2x - 3, \qquad f'(2) = 2 \times 2 - 3 = 1.$$
Le coefficient directeur de la tangente en $A$ vaut donc $1$.

**Étape 3 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $2$ a pour équation $y = f'(2)(x - 2) + f(2)$, soit
$$y = 1 \times (x - 2) + (-2) = x - 2 - 2 = x - 4.$$
Sous la forme $y = mx + p$, on lit $m = 1$ et $p = -4$ : l'ordonnée à l'origine est $-4$. La tangente coupe l'axe des ordonnées au point $(0\,;\,-4)$.

**Étape 4 — Vérification.**
La droite $y = x - 4$ passe bien par $A(2\,;\,-2)$ puisque $2 - 4 = -2$, et son coefficient directeur $1$ coïncide avec $f'(2)$. De plus, en $x = 0$, on obtient $y = -4$.

> **Conclusion.** L'ordonnée à l'origine de la tangente est $\boxed{-4}$.
`,
  "1re-derivation-ex3": r`
**Étape 1 — Développer le carré.**
Pour tout réel $x$, l'identité $(a-b)^2 = a^2 - 2ab + b^2$ donne
$$(2x - 1)^2 = (2x)^2 - 2 \times 2x \times 1 + 1^2 = 4x^2 - 4x + 1.$$

**Étape 2 — Développer $f(x)$.**
En multipliant par $x$ :
$$f(x) = x(4x^2 - 4x + 1) = 4x^3 - 4x^2 + x.$$
Ainsi $f$ est un polynôme, dérivable sur $\mathbb{R}$.

**Étape 3 — Dériver terme à terme.**
$$f'(x) = 4 \times 3x^2 - 4 \times 2x + 1 = 12x^2 - 8x + 1.$$
En remplaçant $x$ par $1$ :
$$f'(1) = 12 \times 1^2 - 8 \times 1 + 1 = 12 - 8 + 1 = 5.$$

**Étape 4 — Vérification par la formule du produit.**
Posons $u(x) = x$ et $v(x) = (2x-1)^2$, de sorte que $u'(x) = 1$ et $v'(x) = 2 \times 2 \times (2x-1) = 4(2x-1)$. Alors
$$f'(x) = u'(x)v(x) + u(x)v'(x) = (2x-1)^2 + 4x(2x-1).$$
En $x = 1$ : $f'(1) = 1^2 + 4 \times 1 \times 1 = 1 + 4 = 5$. On retrouve bien le même résultat.

> **Conclusion.** On a $f'(1) = \boxed{5}$.
`,
  "1re-derivation-ex4": r`
**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
La fonction $f$ est du type $\frac{u}{v}$ avec $u(x) = 2x + 1$ et $v(x) = x - 1$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, et $v$ s'annule en $x = 1$. Donc $f$ est dérivable sur $\mathbb{R} \setminus \{1\}$, avec
$$u'(x) = 2 \qquad \text{et} \qquad v'(x) = 1.$$

**Étape 2 — Appliquer la formule du quotient.**
Pour tout $x \neq 1$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{2(x - 1) - (2x + 1) \times 1}{(x - 1)^2}.$$
Le signe moins porte sur tout le produit $(2x+1) \times 1$ : les parenthèses sont indispensables.

**Étape 3 — Simplifier le numérateur.**
En développant :
$$2(x - 1) - (2x + 1) = 2x - 2 - 2x - 1 = -3.$$
Ainsi, pour tout $x \neq 1$,
$$f'(x) = \frac{-3}{(x - 1)^2}.$$

**Étape 4 — Éliminer les autres propositions.**
- La proposition A, $\frac{3}{(x-1)^2}$, est l'opposé du résultat : c'est une erreur de signe.
- La proposition C, $\frac{2}{(x-1)^2}$, et la proposition D, $\frac{1}{(x-1)^2}$, ne correspondent pas au numérateur obtenu, qui vaut $-3$.
Seule la proposition B est correcte.

**Étape 5 — Vérification par une autre écriture.**
On peut écrire $f(x) = \frac{2(x-1)+3}{x-1} = 2 + \frac{3}{x-1}$. La dérivée de la constante $2$ est nulle et celle de $\frac{3}{x-1}$ vaut $\frac{-3}{(x-1)^2}$ : on retrouve le même résultat. On observe aussi que $f'(x) < 0$ pour tout $x \neq 1$, ce qui est cohérent avec une fonction décroissante sur chaque intervalle de son domaine.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{-3}{(x-1)^2}$ ».
`,
  "1re-derivation-ex5": r`
**Étape 1 — Dériver la fonction.**
La fonction $f(x) = x^2 - 4x + 1$ est un polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x) = 2x - 4.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
On résout l'inéquation $f'(x) \ge 0$ :
$$2x - 4 \ge 0 \iff 2x \ge 4 \iff x \ge 2.$$
Ainsi $f'(x)$ est négatif sur $]-\infty\,;\,2[$, s'annule en $2$ et est positif sur $]2\,;\,+\infty[$.

**Étape 3 — En déduire les variations de $f$.**
Par le lien entre le signe de la dérivée et les variations, $f$ est décroissante sur $]-\infty\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. L'intervalle de croissance est donc $[2\,;\,+\infty[$. On peut vérifier que $f$ atteint son minimum en $2$ : $f(2) = 4 - 8 + 1 = -3$.

**Étape 4 — Éliminer les autres propositions.**
- A propose $]-\infty\,;\,2]$, qui est l'intervalle de décroissance de $f$.
- C propose $\mathbb{R}$ : c'est faux, car $f(0) = 1$, $f(2) = -3$ et $f(4) = 1$ ; la fonction ne peut pas être croissante sur $\mathbb{R}$ entier.
- D propose $[0\,;\,4]$ : sur cet intervalle, $f(0) = f(4) = 1$ alors que $f(2) = -3 < 1$, donc $f$ n'y est pas croissante.

> **Conclusion.** La bonne réponse est la proposition B : « $[2\,;\,+\infty[$ ».
`,
  "1re-derivation-ex6": r`
**Étape 1 — Traduire la condition de parallélisme.**
Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur. La droite $y = 9x + 1$ a pour coefficient directeur $9$. La tangente à la courbe de $f$ au point d'abscisse $x$ a pour coefficient directeur $f'(x)$. Elle est donc parallèle à cette droite si et seulement si
$$f'(x) = 9.$$

**Étape 2 — Dériver $f$.**
La fonction $f(x) = x^3 - 3x$ est un polynôme, donc dérivable sur $\mathbb{R}$, avec
$$f'(x) = 3x^2 - 3.$$

**Étape 3 — Résoudre l'équation $f'(x) = 9$.**
$$3x^2 - 3 = 9 \iff 3x^2 = 12 \iff x^2 = 4 \iff x = 2 \quad \text{ou} \quad x = -2.$$
Il existe donc deux points où la tangente est parallèle à la droite donnée, d'abscisses $2$ et $-2$.

**Étape 4 — Choisir l'abscisse positive et vérifier.**
L'abscisse demandée est positive : c'est $x = 2$. L'ordonnée correspondante vaut $f(2) = 2^3 - 3 \times 2 = 8 - 6 = 2$, donc le point est $(2\,;\,2)$. Vérifions l'équation de la tangente :
$$y = f'(2)(x - 2) + f(2) = 9(x - 2) + 2 = 9x - 16.$$
Son coefficient directeur est bien $9$ : elle est parallèle à $y = 9x + 1$, sans être confondue avec elle (les ordonnées à l'origine $-16$ et $1$ diffèrent). En $x = -2$, on aurait le point $(-2\,;\,-2)$, d'abscisse négative, donc écarté.

> **Conclusion.** Le point cherché a pour abscisse $\boxed{2}$ (le point est $(2\,;\,2)$).
`,
  "1re-derivation-ex7": r`
**Étape 1 — Dériver chaque terme.**
La fonction $f(x) = 3x^2 - 5x + 1$ est un polynôme, donc dérivable sur $\mathbb{R}$. On dérive terme à terme :
- $(3x^2)' = 3 \times 2x = 6x$ ;
- $(-5x)' = -5$ ;
- $(1)' = 0$, car la dérivée d'une constante est nulle.

**Étape 2 — Additionner les dérivées.**
En utilisant la linéarité de la dérivation,
$$f'(x) = 6x - 5 + 0 = 6x - 5.$$

**Étape 3 — Vérification par le taux d'accroissement.**
Pour $h \neq 0$,
$$f(x+h) - f(x) = 3\big((x+h)^2 - x^2\big) - 5h = 3(2xh + h^2) - 5h = h(6x - 5 + 3h).$$
Donc $\frac{f(x+h)-f(x)}{h} = 6x - 5 + 3h$, qui tend vers $6x - 5$ quand $h$ tend vers $0$. On retrouve bien l'expression de $f'(x)$.

> **Conclusion.** La dérivée est $\boxed{6x - 5}$.
`,
  "1re-derivation-ex8": r`
**Étape 1 — Relier le coefficient directeur au nombre dérivé.**
Le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$ est le nombre dérivé $f'(a)$. Ici $a = 2$, il faut donc calculer $f'(2)$.

**Étape 2 — Dériver $f$.**
La fonction $f(x) = x^3 - 3x$ est un polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x) = 3x^2 - 3.$$

**Étape 3 — Calculer $f'(2)$.**
$$f'(2) = 3 \times 2^2 - 3 = 3 \times 4 - 3 = 12 - 3 = 9.$$
Le coefficient directeur de la tangente cherchée est donc $9$.

**Étape 4 — Vérification par le taux d'accroissement.**
Calculons directement la limite du taux d'accroissement en $2$. On a $f(2) = 2^3 - 3 \times 2 = 8 - 6 = 2$, et
$$f(2+h) - f(2) = (2+h)^3 - 3(2+h) - 2 = 8 + 12h + 6h^2 + h^3 - 6 - 3h - 2 = 9h + 6h^2 + h^3.$$
Ainsi $\frac{f(2+h)-f(2)}{h} = 9 + 6h + h^2$, qui tend vers $9$ quand $h$ tend vers $0$. On retrouve $f'(2) = 9$.

> **Conclusion.** Le coefficient directeur de la tangente vaut $\boxed{9}$.
`,
  "1re-derivation-ex9": r`
**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
La fonction $f(x) = x^2$ est un polynôme dérivable sur $\mathbb{R}$, de dérivée $f'(x) = 2x$. On a donc
$$f(1) = 1^2 = 1 \qquad \text{et} \qquad f'(1) = 2 \times 1 = 2.$$
Le point de tangence est $A(1\,;\,1)$ et le coefficient directeur de la tangente vaut $2$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $1$ a pour équation $y = f'(1)(x - 1) + f(1)$, soit
$$y = 2(x - 1) + 1 = 2x - 2 + 1 = 2x - 1.$$

**Étape 3 — Lire l'ordonnée à l'origine et vérifier.**
Sous la forme $y = mx + p$, on lit $m = 2$ et $p = -1$. L'ordonnée à l'origine de la tangente est donc $-1$ : elle coupe l'axe des ordonnées au point $(0\,;\,-1)$. On vérifie que la droite passe par $A(1\,;\,1)$ : $2 \times 1 - 1 = 1$, et que sa pente $2$ coïncide avec $f'(1)$.

> **Conclusion.** L'ordonnée à l'origine de la tangente est $\boxed{-1}$.
`,
  "1re-derivation-ex10": r`
**Étape 1 — Dériver $f$ sur $]0\,;\,+\infty[$.**
On a $f(x) = x + \frac{1}{x}$. La dérivée de $x$ est $1$ et la dérivée de $\frac{1}{x}$ est $-\frac{1}{x^2}$, formule valable pour $x \neq 0$. Ainsi, pour tout $x > 0$,
$$f'(x) = 1 - \frac{1}{x^2}.$$

**Étape 2 — Calculer $f(2)$ et $f'(2)$.**
$$f(2) = 2 + \frac{1}{2} = \frac{4}{2} + \frac{1}{2} = \frac{5}{2}, \qquad f'(2) = 1 - \frac{1}{2^2} = 1 - \frac{1}{4} = \frac{3}{4}.$$
Le point de tangence est donc $A\left(2\,;\,\frac{5}{2}\right)$ et le coefficient directeur de la tangente vaut $\frac{3}{4}$.

**Étape 3 — Écrire l'équation de la tangente.**
$$y = f'(2)(x - 2) + f(2) = \frac{3}{4}(x - 2) + \frac{5}{2} = \frac{3}{4}x - \frac{3}{2} + \frac{5}{2} = \frac{3}{4}x + 1.$$
En effet, $-\frac{3}{2} + \frac{5}{2} = \frac{2}{2} = 1$.

**Étape 4 — Lire l'ordonnée à l'origine et vérifier.**
Dans $y = \frac{3}{4}x + 1$, l'ordonnée à l'origine vaut $p = 1$. La tangente passe bien par $A$ : $\frac{3}{4} \times 2 + 1 = \frac{3}{2} + 1 = \frac{5}{2} = f(2)$.

> **Conclusion.** L'ordonnée à l'origine de la tangente est $\boxed{1}$.
`,
  "1re-derivation-ex11": r`
**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
La fonction $f$ est du type $\frac{u}{v}$ avec $u(x) = x^2 + 1$ et $v(x) = x$. Les fonctions $u$ et $v$ sont des polynômes dérivables sur $\mathbb{R}$, et $v$ s'annule en $0$. Donc $f$ est dérivable sur $\mathbb{R} \setminus \{0\}$, avec
$$u'(x) = 2x \qquad \text{et} \qquad v'(x) = 1.$$

**Étape 2 — Appliquer la formule du quotient.**
Pour tout $x \neq 0$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{2x \times x - (x^2 + 1) \times 1}{x^2}.$$

**Étape 3 — Simplifier le numérateur.**
$$2x \times x - (x^2 + 1) = 2x^2 - x^2 - 1 = x^2 - 1,$$
donc $f'(x) = \frac{x^2 - 1}{x^2}$ pour tout $x \neq 0$.

**Étape 4 — Réécrire et vérifier par une autre méthode.**
En séparant les deux termes du numérateur :
$$f'(x) = \frac{x^2}{x^2} - \frac{1}{x^2} = 1 - \frac{1}{x^2}.$$
On peut aussi écrire $f(x) = \frac{x^2 + 1}{x} = x + \frac{1}{x}$, dont la dérivée est $1 - \frac{1}{x^2}$. Les deux méthodes donnent le même résultat.

> **Conclusion.** On obtient $\boxed{1 - 1/x^2}$, c'est-à-dire $f'(x) = 1 - \frac{1}{x^2}$ pour tout $x \neq 0$.
`,
  "1re-derivation-ex12": r`
**Étape 1 — Dériver $f$.**
La fonction $f(x) = x^3 - 3x^2 + 2$ est un polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x) = 3x^2 - 6x.$$

**Étape 2 — Traduire la condition de parallélisme.**
La droite d'équation $y = 9x + 1$ a pour coefficient directeur $9$. La tangente à la courbe au point d'abscisse $x$ a pour coefficient directeur $f'(x)$. Elle est parallèle à cette droite si et seulement si
$$f'(x) = 9 \iff 3x^2 - 6x = 9.$$

**Étape 3 — Résoudre l'équation du second degré.**
En divisant les deux membres par $3$ :
$$3x^2 - 6x - 9 = 0 \iff x^2 - 2x - 3 = 0.$$
Le discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times (-3) = 4 + 12 = 16$. Les deux solutions sont
$$x_1 = \frac{2 - \sqrt{16}}{2} = \frac{2 - 4}{2} = -1 \qquad \text{et} \qquad x_2 = \frac{2 + 4}{2} = \frac{6}{2} = 3.$$
On pouvait aussi factoriser : $x^2 - 2x - 3 = (x - 3)(x + 1)$.

**Étape 4 — Conclure et vérifier.**
L'équation $f'(x) = 9$ admet deux solutions distinctes, $-1$ et $3$. Vérifions : $f'(-1) = 3 + 6 = 9$ et $f'(3) = 27 - 18 = 9$. Les points correspondants sont $(-1\,;\,-2)$ et $(3\,;\,2)$ : leurs tangentes ont pour équations $y = 9x + 7$ et $y = 9x - 25$, toutes deux parallèles à $y = 9x + 1$. Il y a donc exactement deux points solutions.

> **Conclusion.** Il y a $\boxed{2}$ points de la courbe dont la tangente est parallèle à la droite donnée.
`,
  "1re-derivation-ex13": r`
**Question 1 — Calculer $f'(x)$, étudier son signe et dresser le tableau de variations de $f$.**

**Étape 1 — Calculer la dérivée.**
La fonction $f(x) = x^3 - 3x + 2$ est un polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Le facteur $3$ est positif. Le produit $(x - 1)(x + 1)$ s'annule en $x = 1$ et $x = -1$, et il est du signe de son coefficient dominant $+1$ à l'extérieur des racines. Ainsi :
- $f'(x) > 0$ sur $]-\infty\,;\,-1[$ ;
- $f'(x) < 0$ sur $]-1\,;\,1[$ ;
- $f'(x) > 0$ sur $]1\,;\,+\infty[$ ;
- $f'(-1) = f'(1) = 0$.

**Étape 3 — Dresser le tableau de variations.**
Comme $f' > 0$ sur $]-\infty\,;\,-1[$, $f$ est strictement croissante sur $]-\infty\,;\,-1]$ ; comme $f' < 0$ sur $]-1\,;\,1[$, $f$ est strictement décroissante sur $[-1\,;\,1]$ ; comme $f' > 0$ sur $]1\,;\,+\infty[$, $f$ est strictement croissante sur $[1\,;\,+\infty[$. On calcule les valeurs utiles :
$$f(-1) = (-1)^3 - 3(-1) + 2 = -1 + 3 + 2 = 4, \qquad f(1) = 1^3 - 3 \times 1 + 2 = 1 - 3 + 2 = 0.$$
De plus, $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$ (terme dominant $x^3$). Le tableau de variations se lit donc ainsi : $f$ croît de $-\infty$ jusqu'à $4$ en $x = -1$ (maximum local), redescend de $4$ jusqu'à $0$ en $x = 1$ (minimum local), puis remonte de $0$ jusqu'à $+\infty$.

**Question 2 — Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $2$.**

**Étape 1 — Calculer $f(2)$.**
$$f(2) = 2^3 - 3 \times 2 + 2 = 8 - 6 + 2 = 4.$$
Le point de tangence est donc $(2\,;\,4)$.

**Étape 2 — Calculer $f'(2)$.**
$$f'(2) = 3 \times 2^2 - 3 = 3 \times 4 - 3 = 12 - 3 = 9.$$

**Étape 3 — Écrire l'équation de la tangente.**
La tangente en $2$ a pour équation
$$y = f'(2)(x - 2) + f(2) = 9(x - 2) + 4 = 9x - 18 + 4 = 9x - 14.$$
Donc $T : y = 9x - 14$.

**Question 3 — Montrer que, pour tout réel $x$, $f(x) - (9x - 14) = (x - 2)^2(x + 4)$.**

**Étape 1 — Développer le membre de gauche.**
$$f(x) - (9x - 14) = x^3 - 3x + 2 - 9x + 14 = x^3 - 12x + 16.$$

**Étape 2 — Développer le membre de droite.**
On a d'abord $(x - 2)^2 = x^2 - 4x + 4$. Puis
$$(x - 2)^2(x + 4) = (x^2 - 4x + 4)(x + 4) = x^3 + 4x^2 - 4x^2 - 16x + 4x + 16 = x^3 - 12x + 16.$$

**Étape 3 — Conclure.**
Les deux expressions sont égales à $x^3 - 12x + 16$, donc
$$f(x) - (9x - 14) = (x - 2)^2(x + 4)$$
pour tout réel $x$.

**Question 4 — En déduire l'abscisse de l'autre point d'intersection de $T$ et de $\mathcal{C}$.**

**Étape 1 — Traduire l'intersection par une équation.**
Un point de $T \cap \mathcal{C}$ a une abscisse $x$ telle que $f(x) = 9x - 14$, c'est-à-dire $f(x) - (9x - 14) = 0$. D'après la question 3, cette condition équivaut à
$$(x - 2)^2(x + 4) = 0.$$

**Étape 2 — Résoudre et identifier les points.**
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul : $(x - 2)^2 = 0$ donne $x = 2$, et $x + 4 = 0$ donne $x = -4$. La racine $x = 2$ est double : c'est le point de tangence, où $T$ touche la courbe. L'autre point d'intersection a donc pour abscisse $-4$. Son ordonnée vaut $9 \times (-4) - 14 = -50$, et on vérifie que $f(-4) = -64 + 12 + 2 = -50$. C'est le point $(-4\,;\,-50)$.

> **Conclusion.** L'autre point d'intersection de $T$ et de $\mathcal{C}$ a pour abscisse $\boxed{-4}$.
`,
  "1re-derivation-ex14": r`
**Question 1 — Montrer que, pour tout $x \ge 0$, $f'(x) = \frac{-2(x + 2)(x - 1)}{(x^2 + 2)^2}$.**

**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
Posons $u(x) = 2x + 1$ et $v(x) = x^2 + 2$. Ces deux polynômes sont dérivables sur $\mathbb{R}$, avec
$$u'(x) = 2 \qquad \text{et} \qquad v'(x) = 2x.$$
De plus, pour tout réel $x$, $x^2 + 2 \ge 2 > 0$, donc $v$ ne s'annule jamais et $f$ est dérivable sur $[0\,;\,+\infty[$.

**Étape 2 — Appliquer la formule du quotient.**
Pour tout $x \ge 0$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{2(x^2 + 2) - (2x + 1)(2x)}{(x^2 + 2)^2}.$$

**Étape 3 — Développer et réduire le numérateur.**
$$2(x^2 + 2) - (2x + 1)(2x) = 2x^2 + 4 - (4x^2 + 2x) = 2x^2 + 4 - 4x^2 - 2x = -2x^2 - 2x + 4.$$

**Étape 4 — Factoriser le numérateur.**
On factorise par $-2$ : $-2x^2 - 2x + 4 = -2(x^2 + x - 2)$. Or $(x + 2)(x - 1) = x^2 + 2x - x - 2 = x^2 + x - 2$. Donc
$$f'(x) = \frac{-2(x + 2)(x - 1)}{(x^2 + 2)^2}.$$

**Question 2 — Étudier le signe de $f'(x)$ sur $[0\,;\,+\infty[$ et dresser le tableau de variations de $f$.**

**Étape 1 — Étudier le signe de chaque facteur.**
Pour tout $x \ge 0$ :
- $(x^2 + 2)^2 > 0$ ;
- $x + 2 \ge 2 > 0$ ;
- $-2 < 0$.
Le signe de $f'(x)$ est donc l'opposé de celui de $x - 1$ : $f'(x) > 0$ pour $0 \le x < 1$, $f'(1) = 0$ et $f'(x) < 0$ pour $x > 1$.

**Étape 2 — Dresser le tableau de variations.**
$f$ est strictement croissante sur $[0\,;\,1]$ et strictement décroissante sur $[1\,;\,+\infty[$. On calcule
$$f(0) = \frac{1}{2}, \qquad f(1) = \frac{2 \times 1 + 1}{1^2 + 2} = \frac{3}{3} = 1.$$
De plus, pour $x > 0$, en divisant numérateur et dénominateur par $x^2$ :
$$f(x) = \frac{\frac{2}{x} + \frac{1}{x^2}}{1 + \frac{2}{x^2}} \xrightarrow[x \to +\infty]{} \frac{0}{1} = 0.$$
Comme $2x + 1 > 0$ et $x^2 + 2 > 0$, on a $f(x) > 0$ pour tout $x \ge 0$. Ainsi $f$ part de $f(0) = \frac{1}{2}$, croît jusqu'au maximum $f(1) = 1$, puis décroît vers $0$ sans l'atteindre.

**Question 3 — Résoudre l'équation $f(x) = 1$.**

**Étape 1 — Se ramener à une équation polynomiale.**
Pour $x \ge 0$, on a $x^2 + 2 > 0$. En multipliant les deux membres par $x^2 + 2$ :
$$f(x) = 1 \iff \frac{2x + 1}{x^2 + 2} = 1 \iff 2x + 1 = x^2 + 2.$$

**Étape 2 — Résoudre et vérifier.**
$$2x + 1 = x^2 + 2 \iff x^2 - 2x + 1 = 0 \iff (x - 1)^2 = 0 \iff x = 1.$$
La seule solution est $x = 1$, et elle appartient bien à $[0\,;\,+\infty[$. On vérifie que $f(1) = 1$. Ce résultat est cohérent avec le tableau de variations : $1$ est le maximum de $f$, atteint en $x = 1$.

**Question 4 — Quelle est la valeur maximale de $f$ sur $[0\,;\,+\infty[$ ?**

**Étape 1 — Utiliser le tableau de variations.**
Si $0 \le x \le 1$, alors $f(x) \le f(1)$ car $f$ est croissante sur $[0\,;\,1]$. Si $x \ge 1$, alors $f(x) \le f(1)$ car $f$ est décroissante sur $[1\,;\,+\infty[$. Ainsi, pour tout $x \ge 0$,
$$f(x) \le f(1) = 1,$$
avec égalité si et seulement si $x = 1$. La fonction $f$ admet donc bien un maximum sur $[0\,;\,+\infty[$, et ce maximum vaut $1$.

> **Conclusion.** La valeur maximale de $f$ sur $[0\,;\,+\infty[$ est $\boxed{1}$, atteinte en $x = 1$.
`,
  "1re-derivation-ex15": r`
**Étape 1 — Calculer $f(2 + h)$.**
On a $f(x) = x^2 + 3x$, donc
$$f(2 + h) = (2 + h)^2 + 3(2 + h) = 4 + 4h + h^2 + 6 + 3h = 10 + 7h + h^2.$$

**Étape 2 — Calculer $f(2)$ puis le taux d'accroissement.**
$$f(2) = 2^2 + 3 \times 2 = 4 + 6 = 10.$$
Pour tout $h \neq 0$,
$$\frac{f(2 + h) - f(2)}{h} = \frac{(10 + 7h + h^2) - 10}{h} = \frac{7h + h^2}{h} = \frac{h(7 + h)}{h} = 7 + h.$$
La simplification par $h$ est légitime car $h \neq 0$.

**Étape 3 — Interpréter la limite.**
Quand $h$ tend vers $0$, le taux d'accroissement tend vers $7$. C'est le nombre dérivé $f'(2)$ : en effet $f'(x) = 2x + 3$, donc $f'(2) = 7$. Mais pour $h \neq 0$, le taux d'accroissement n'est pas la constante $7$ : il vaut $7 + h$.

**Étape 4 — Vérifier et éliminer les autres propositions.**
Prenons $h = 1$ : le taux d'accroissement vaut $f(3) - f(2) = (9 + 9) - 10 = 8$. La proposition A donne $7 + 1 = 8$ : elle est correcte. La proposition B donne $7$, qui est la limite et non le taux pour $h \neq 0$. La proposition C donne $4 + 1 = 5$ et la proposition D donne $10 + 1 = 11$ : toutes deux sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $7 + h$ ».
`,
  "1re-derivation-ex16": r`
**Étape 1 — Écrire le taux d'accroissement en $2$.**
La fonction $f(x) = \frac{1}{x}$ est définie sur $\mathbb{R} \setminus \{0\}$. Pour $h \neq 0$ et $2 + h \neq 0$,
$$\frac{f(2 + h) - f(2)}{h} = \frac{\frac{1}{2 + h} - \frac{1}{2}}{h}.$$

**Étape 2 — Mettre au même dénominateur.**
$$\frac{1}{2 + h} - \frac{1}{2} = \frac{2 - (2 + h)}{2(2 + h)} = \frac{-h}{2(2 + h)}.$$
En divisant par $h$ :
$$\frac{f(2 + h) - f(2)}{h} = \frac{-h}{2(2 + h)} \times \frac{1}{h} = \frac{-1}{2(2 + h)},$$
car $h \neq 0$.

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$, $2 + h$ tend vers $2$, donc le taux d'accroissement tend vers
$$-\frac{1}{2 \times 2} = -\frac{1}{4}.$$
Ainsi $f'(2) = -\frac{1}{4}$.

**Étape 4 — Vérifier par la formule et éliminer les autres propositions.**
La dérivée de $\frac{1}{x}$ est $-\frac{1}{x^2}$, donc $f'(2) = -\frac{1}{2^2} = -\frac{1}{4}$ : on retrouve le résultat. La proposition A, $-\frac{1}{4}$, est correcte. La proposition B, $\frac{1}{4}$, est l'opposé (erreur de signe). La proposition C, $-\frac{1}{2}$, et la proposition D, $-2$, ne correspondent pas au nombre dérivé calculé. Contrôle numérique : pour $h = 0{,}1$, le taux vaut $-\frac{1}{2 \times 2{,}1} = -\frac{1}{4{,}2} \approx -0{,}238$, proche de $-0{,}25$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{4}$ ».
`,
  "1re-derivation-ex17": r`
**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = 2x^3 - x^2 + 4x - 7$ est un polynôme, donc dérivable sur $\mathbb{R}$. On utilise $(kx^n)' = k \times n x^{n-1}$ et la dérivée d'une constante nulle :
- $(2x^3)' = 2 \times 3x^2 = 6x^2$ ;
- $(-x^2)' = -2x$ ;
- $(4x)' = 4$ ;
- $(-7)' = 0$.

Ainsi
$$f'(x) = 6x^2 - 2x + 4.$$

**Étape 2 — Remplacer $x$ par $-1$.**
$$f'(-1) = 6 \times (-1)^2 - 2 \times (-1) + 4 = 6 \times 1 + 2 + 4 = 12.$$
Attention aux signes : $(-1)^2 = 1$ et $-2 \times (-1) = +2$.

**Étape 3 — Vérification par le taux d'accroissement.**
On a $f(-1) = 2(-1)^3 - (-1)^2 + 4(-1) - 7 = -2 - 1 - 4 - 7 = -14$. Pour $h \neq 0$,
$$f(-1 + h) = 2(-1 + h)^3 - (-1 + h)^2 + 4(-1 + h) - 7 = -14 + 12h - 7h^2 + 2h^3.$$
Donc $\frac{f(-1 + h) - f(-1)}{h} = 12 - 7h + 2h^2$, qui tend vers $12$ quand $h$ tend vers $0$. On retrouve bien $f'(-1) = 12$.

> **Conclusion.** On a $f'(-1) = \boxed{12}$.
`,
  "1re-derivation-ex18": r`
**Étape 1 — Écrire l'équation générale de la tangente.**
Si $f$ est dérivable en $a$, la tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation
$$y = f'(a)(x - a) + f(a).$$

**Étape 2 — Exploiter la condition $f'(a) = 0$.**
En remplaçant $f'(a)$ par $0$, l'équation devient
$$y = 0 \times (x - a) + f(a) = f(a).$$
L'ordonnée $y$ est constante : la tangente est la droite d'équation $y = f(a)$, parallèle à l'axe des abscisses et passant par le point $(a\,;\,f(a))$. Elle est donc horizontale.

**Étape 3 — Écarter la réponse « verticale ».**
Une droite verticale a pour équation $x = a$ : ce n'est pas la représentation d'une fonction affine $y = mx + p$, et son coefficient directeur n'est pas défini. Ici, l'équation $y = f(a)$ décrit bien une droite horizontale. Exemple : pour $f(x) = x^2$ en $a = 0$, on a $f'(0) = 0$ et la tangente est la droite $y = 0$, c'est-à-dire l'axe des abscisses.

> **Conclusion.** La tangente est **horizontale**.
`,
  "1re-derivation-ex19": r`
**Étape 1 — Calculer $f(3)$.**
On a $f(x) = x^2 - 5x + 2$, donc
$$f(3) = 3^2 - 5 \times 3 + 2 = 9 - 15 + 2 = -4.$$
Le point de tangence est $A(3\,;\,-4)$.

**Étape 2 — Calculer $f'(3)$.**
La fonction $f$ est un polynôme, donc dérivable sur $\mathbb{R}$, et
$$f'(x) = 2x - 5, \qquad f'(3) = 2 \times 3 - 5 = 6 - 5 = 1.$$

**Étape 3 — Écrire l'équation de la tangente.**
$$y = f'(3)(x - 3) + f(3) = 1 \times (x - 3) + (-4) = x - 3 - 4 = x - 7.$$

**Étape 4 — Lire l'ordonnée à l'origine et vérifier.**
Sous la forme $y = mx + p$, on lit $p = -7$ : la tangente coupe l'axe des ordonnées au point $(0\,;\,-7)$. On vérifie qu'elle passe par $A(3\,;\,-4)$ : $3 - 7 = -4$.

> **Conclusion.** L'ordonnée à l'origine de la tangente est $\boxed{-7}$.
`,
  "1re-derivation-ex20": r`
**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
Posons $u(x) = 2x - 1$ et $v(x) = x^2 + 3$. Ces deux polynômes sont dérivables sur $\mathbb{R}$, avec
$$u'(x) = 2 \qquad \text{et} \qquad v'(x) = 2x.$$

**Étape 2 — Appliquer la formule du produit.**
$$f'(x) = u'(x)v(x) + u(x)v'(x) = 2(x^2 + 3) + (2x - 1)(2x).$$

**Étape 3 — Développer et réduire.**
$$2(x^2 + 3) = 2x^2 + 6, \qquad (2x - 1)(2x) = 4x^2 - 2x.$$
En additionnant :
$$f'(x) = 2x^2 + 6 + 4x^2 - 2x = 6x^2 - 2x + 6.$$

**Étape 4 — Vérification par développement préalable.**
On peut développer d'abord $f$ :
$$f(x) = (2x - 1)(x^2 + 3) = 2x^3 + 6x - x^2 - 3 = 2x^3 - x^2 + 6x - 3.$$
En dérivant ce polynôme, on obtient $f'(x) = 6x^2 - 2x + 6$ : le résultat est confirmé.

> **Conclusion.** L'expression développée de la dérivée est $\boxed{6x^2 - 2x + 6}$.
`,
  "1re-derivation-ex21": r`
**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
Posons $u(x) = 3x + 2$ et $v(x) = x^2 + 1$. Pour tout réel $x$, $v(x) = x^2 + 1 \ge 1 > 0$, donc $v$ ne s'annule jamais et $f$ est dérivable sur $\mathbb{R}$. On a
$$u'(x) = 3 \qquad \text{et} \qquad v'(x) = 2x.$$

**Étape 2 — Appliquer la formule du quotient.**
Pour tout réel $x$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{3(x^2 + 1) - (3x + 2)(2x)}{(x^2 + 1)^2}.$$

**Étape 3 — Développer et réduire le numérateur.**
$$3(x^2 + 1) - (3x + 2)(2x) = 3x^2 + 3 - (6x^2 + 4x) = 3x^2 + 3 - 6x^2 - 4x = -3x^2 - 4x + 3.$$
Ainsi
$$f'(x) = \frac{-3x^2 - 4x + 3}{(x^2 + 1)^2}.$$

**Étape 4 — Calculer $f'(1)$.**
$$f'(1) = \frac{-3 \times 1^2 - 4 \times 1 + 3}{(1^2 + 1)^2} = \frac{-3 - 4 + 3}{2^2} = \frac{-4}{4} = -1.$$

**Étape 5 — Vérification par le taux d'accroissement.**
On a $f(1) = \frac{5}{2}$ et, pour $h \neq 0$,
$$f(1 + h) - f(1) = \frac{5 + 3h}{2 + 2h + h^2} - \frac{5}{2} = \frac{2(5 + 3h) - 5(2 + 2h + h^2)}{2(2 + 2h + h^2)} = \frac{h(-4 - 5h)}{2(2 + 2h + h^2)}.$$
En divisant par $h$ puis en faisant tendre $h$ vers $0$, on obtient $\frac{-4}{2 \times 2} = -1$. Le calcul est confirmé.

> **Conclusion.** On a $f'(1) = \boxed{-1}$.
`,
  "1re-derivation-ex22": r`
**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
Posons $u(x) = 2x - 3$ et $v(x) = \sqrt{x}$. Sur $]0\,;\,+\infty[$, ces fonctions sont dérivables, avec
$$u'(x) = 2 \qquad \text{et} \qquad v'(x) = \frac{1}{2\sqrt{x}}.$$

**Étape 2 — Appliquer la formule du produit.**
Pour tout $x > 0$,
$$f'(x) = u'(x)v(x) + u(x)v'(x) = 2\sqrt{x} + (2x - 3) \times \frac{1}{2\sqrt{x}}.$$

**Étape 3 — Calculer $f'(4)$.**
On a $\sqrt{4} = 2$, donc
$$f'(4) = 2 \times 2 + \frac{2 \times 4 - 3}{2 \times 2} = 4 + \frac{8 - 3}{4} = 4 + \frac{5}{4} = \frac{16}{4} + \frac{5}{4} = \frac{21}{4}.$$
Comme $\frac{21}{4} = 5{,}25$, on obtient $f'(4) = 5{,}25$.

**Étape 4 — Vérification en regroupant les termes.**
En réduisant au même dénominateur $2\sqrt{x}$ :
$$f'(x) = \frac{4x + 2x - 3}{2\sqrt{x}} = \frac{6x - 3}{2\sqrt{x}} = \frac{3(2x - 1)}{2\sqrt{x}}.$$
En $x = 4$ : $f'(4) = \frac{3 \times 7}{2 \times 2} = \frac{21}{4}$. On retrouve bien le même résultat.

> **Conclusion.** On a $f'(4) = \boxed{\frac{21}{4} = 5{,}25}$.
`,
  "1re-derivation-ex23": r`
**Étape 1 — Analyser la proposition A.**
Si $f$ est dérivable en $a$, alors $f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$. C'est le coefficient directeur de la tangente à la courbe de $f$ au point de coordonnées $(a\,;\,f(a))$. La proposition A est **vraie**.

**Étape 2 — Analyser la proposition B.**
Pour $h \neq 0$, le taux d'accroissement de $f$ entre $a$ et $a+h$ est par définition $\frac{f(a+h)-f(a)}{(a+h)-a} = \frac{f(a+h)-f(a)}{h}$. La proposition B est **vraie**.

**Étape 3 — Analyser la proposition C.**
La condition $f'(a) = 0$ ne suffit pas à garantir un extremum local. Contre-exemple : $f(x) = x^3$. On a $f'(x) = 3x^2$, donc $f'(0) = 0$. Pourtant, pour tous réels $a < b$, $a^3 < b^3$ : $f$ est strictement croissante sur $\mathbb{R}$ et n'admet aucun extremum en $0$. Sa courbe traverse sa tangente horizontale en $0$ (point d'inflexion). La proposition C est **fausse**.

**Étape 4 — Analyser la proposition D.**
La tangente au point d'abscisse $a$ a pour équation
$$y = f'(a)(x - a) + f(a) = f'(a)x + f(a) - a f'(a).$$
L'équation proposée $y = f'(a)x + f(a)$ oublie le terme $-a f'(a)$. Contre-exemple : $f(x) = x^2$ en $a = 1$. On a $f(1) = 1$ et $f'(1) = 2$, donc la tangente est $y = 2(x - 1) + 1 = 2x - 1$, et non $y = 2x + 1$. La proposition D est **fausse**.

**Étape 5 — Analyser la proposition E.**
Le cours énonce que si $f$ est dérivable en $a$, alors $f$ est continue en $a$. C'est un théorème. La réciproque est fausse : la fonction $x \mapsto \lvert x \rvert$ est continue en $0$ mais n'y est pas dérivable. La proposition E est **vraie**.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable en $a$, alors $f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$. », la proposition B : « Le taux d'accroissement de $f$ entre $a$ et $a+h$ est $\frac{f(a+h)-f(a)}{h}$. » et la proposition E : « Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. »
`,
  "1re-derivation-ex24": r`
**Étape 1 — Calculer $f'(x)$.**
Posons $u(x) = 2x - 1$ et $v(x) = x + 2$. Alors $u'(x) = 2$ et $v'(x) = 1$. Pour tout $x \neq -2$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{2(x + 2) - (2x - 1) \times 1}{(x + 2)^2} = \frac{2x + 4 - 2x + 1}{(x + 2)^2} = \frac{5}{(x + 2)^2}.$$
La proposition A est donc **vraie**, et la proposition B, qui donne l'opposé $-5$, est **fausse**.

**Étape 2 — Calculer $f'(0)$.**
En remplaçant $x$ par $0$ dans l'expression précédente :
$$f'(0) = \frac{5}{(0 + 2)^2} = \frac{5}{4}.$$
La proposition C est **vraie**.

**Étape 3 — Étudier la proposition D.**
Pour tout $x \neq -2$, $(x + 2)^2 > 0$, donc $f'(x) = \frac{5}{(x + 2)^2} > 0$. La fonction $f$ est donc strictement croissante sur $]-\infty\,;\,-2[$ et sur $]-2\,;\,+\infty[$ séparément. En revanche, elle n'est pas croissante sur leur réunion : $f(-3) = \frac{-6 - 1}{-3 + 2} = \frac{-7}{-1} = 7$ et $f(0) = \frac{-1}{2}$, or $-3 < 0$ tandis que $f(-3) = 7 > -\frac{1}{2} = f(0)$. La valeur interdite $-2$ sépare les deux branches. La proposition D est **fausse**.

**Étape 4 — Étudier la proposition E.**
On a $f(0) = \frac{2 \times 0 - 1}{0 + 2} = -\frac{1}{2}$ et $f'(0) = \frac{5}{4}$. La tangente au point d'abscisse $0$ a pour équation
$$y = f'(0)(x - 0) + f(0) = \frac{5}{4}x - \frac{1}{2}.$$
La proposition E est **vraie**.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\neq -2$, $f'(x)=\frac{5}{(x+2)^2}$. », la proposition C : « $f'(0)=\frac54$. » et la proposition E : « La tangente à la courbe de $f$ au point d'abscisse $0$ a pour équation $y=\frac54x-\frac12$. »
`,
  "1re-derivation-ex25": r`
**Étape 1 — Calculer $f(1)$.**
$$f(1) = \frac{2 \times 1 + 3}{1 + 1} = \frac{5}{2}.$$
Le point de tangence est $A\left(1\,;\,\frac{5}{2}\right)$.

**Étape 2 — Calculer $f'(x)$.**
Posons $u(x) = 2x + 3$ et $v(x) = x + 1$. Alors $u'(x) = 2$, $v'(x) = 1$ et, pour $x \neq -1$,
$$f'(x) = \frac{2(x + 1) - (2x + 3) \times 1}{(x + 1)^2} = \frac{2x + 2 - 2x - 3}{(x + 1)^2} = \frac{-1}{(x + 1)^2}.$$

**Étape 3 — Calculer $f'(1)$ et l'équation de la tangente.**
$$f'(1) = \frac{-1}{(1 + 1)^2} = -\frac{1}{4}.$$
La tangente en $A$ a pour équation
$$y = f'(1)(x - 1) + f(1) = -\frac{1}{4}(x - 1) + \frac{5}{2} = -\frac{1}{4}x + \frac{1}{4} + \frac{10}{4} = -\frac{1}{4}x + \frac{11}{4}.$$

**Étape 4 — Chercher l'intersection avec l'axe des abscisses.**
La tangente coupe l'axe des abscisses lorsque $y = 0$ :
$$-\frac{1}{4}x + \frac{11}{4} = 0 \iff -x + 11 = 0 \iff x = 11.$$
Le point d'intersection est donc $(11\,;\,0)$. On vérifie : $-\frac{11}{4} + \frac{11}{4} = 0$.

**Étape 5 — Éliminer les autres propositions.**
En $x = -11$, l'ordonnée de la tangente vaut $\frac{11}{4} + \frac{11}{4} = \frac{11}{2} \neq 0$ : la proposition B est fausse. La valeur $\frac{11}{4}$ est l'ordonnée à l'origine de la tangente (pour $x = 0$), pas l'abscisse de son intersection avec l'axe des abscisses : la proposition C est fausse. Enfin, en $x = \frac{4}{11}$, l'ordonnée vaut $-\frac{1}{11} + \frac{11}{4} = \frac{117}{44} \neq 0$ : la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $11$ ».
`,
  "1re-derivation-ex26": r`
**Étape 1 — Énoncer le théorème du cours.**
Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$. Plus généralement, le signe de la dérivée donne le sens de variation : $f' \ge 0$ sur $I$ équivaut à $f$ croissante sur $I$, et une dérivée strictement positive impose la stricte croissance.

**Étape 2 — Comprendre pourquoi la stricte positivité suffit.**
Le nombre dérivé $f'(x)$ est le coefficient directeur de la tangente au point d'abscisse $x$. Si $f'(x) > 0$ en tout point de $I$, toutes les tangentes sont dirigées vers le haut : la courbe ne peut ni présenter de palier horizontal, ni redescendre. Plus précisément, pour $a < b$ dans $I$, le taux d'accroissement $\frac{f(b)-f(a)}{b-a}$ reste positif, donc $f(b) - f(a) > 0$, c'est-à-dire $f(a) < f(b)$ : l'ordre est conservé, la fonction est strictement croissante.

**Étape 3 — Préciser le vocabulaire et la réciproque.**
La phrase « $f$ est strictement ... sur $I$ » attend l'adjectif **croissante** (au féminin, pour la fonction $f$). À l'inverse, si $f'(x) < 0$ sur $I$, $f$ est strictement décroissante ; si $f' = 0$ sur $I$, $f$ est constante. Attention, la réciproque de l'énoncé est fausse : $f(x) = x^3$ est strictement croissante sur $\mathbb{R}$ alors que $f'(0) = 0$.

> **Conclusion.** Si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement **croissante** sur $I$.
`,
  "1re-derivation-ex27": r`
**Étape 1 — Écrire l'équation de la tangente en un point d'abscisse $a$.**
La fonction $f(x) = x^2$ vérifie $f(a) = a^2$ et $f'(x) = 2x$, donc $f'(a) = 2a$. La tangente au point d'abscisse $a$ a pour équation
$$y = f'(a)(x - a) + f(a) = 2a(x - a) + a^2 = 2ax - 2a^2 + a^2 = 2ax - a^2.$$
Son coefficient directeur est $2a$.

**Étape 2 — Traduire le passage par $A(1\,;\,-3)$.**
La tangente passe par $A(1\,;\,-3)$ si et seulement si les coordonnées de $A$ vérifient l'équation de la tangente :
$$-3 = 2a \times 1 - a^2 \iff a^2 - 2a - 3 = 0.$$

**Étape 3 — Résoudre l'équation du second degré.**
Le discriminant vaut
$$\Delta = (-2)^2 - 4 \times 1 \times (-3) = 4 + 12 = 16.$$
Comme $\Delta > 0$, l'équation admet deux solutions :
$$a_1 = \frac{2 - \sqrt{16}}{2} = \frac{2 - 4}{2} = -1 \qquad \text{et} \qquad a_2 = \frac{2 + 4}{2} = \frac{6}{2} = 3.$$

**Étape 4 — Calculer les coefficients directeurs et leur somme.**
Les points de tangence ont pour abscisses $a_1 = -1$ et $a_2 = 3$. Les coefficients directeurs correspondants sont $f'(-1) = 2 \times (-1) = -2$ et $f'(3) = 2 \times 3 = 6$ ; leurs tangentes sont $y = -2x - 1$ et $y = 6x - 9$. On vérifie qu'elles passent bien par $A$ : $-2 \times 1 - 1 = -3$ et $6 \times 1 - 9 = -3$. Leur somme vaut
$$-2 + 6 = 4.$$
(On pouvait aussi remarquer que la somme des coefficients directeurs vaut $2(a_1 + a_2) = 2 \times \frac{2}{1} = 4$.)

> **Conclusion.** La somme des coefficients directeurs des deux tangentes est $\boxed{4}$.
`,
  "1re-derivation-ex28": r`
**Étape 1 — Calculer $f'(x)$.**
Posons $u(x) = x^2 + 1$ et $v(x) = x + 1$. Alors $u'(x) = 2x$ et $v'(x) = 1$. Pour tout $x \neq -1$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{2x(x + 1) - (x^2 + 1) \times 1}{(x + 1)^2} = \frac{2x^2 + 2x - x^2 - 1}{(x + 1)^2} = \frac{x^2 + 2x - 1}{(x + 1)^2}.$$

**Étape 2 — Traduire « tangente horizontale ».**
La tangente à la courbe au point d'abscisse $x$ est horizontale si et seulement si son coefficient directeur est nul, c'est-à-dire $f'(x) = 0$. Pour $x \neq -1$, le dénominateur $(x + 1)^2$ est strictement positif, donc
$$f'(x) = 0 \iff x^2 + 2x - 1 = 0.$$

**Étape 3 — Résoudre l'équation.**
Le discriminant vaut $\Delta = 2^2 - 4 \times 1 \times (-1) = 4 + 4 = 8 > 0$, avec $\sqrt{8} = 2\sqrt{2}$. Les deux solutions sont
$$x_1 = \frac{-2 - 2\sqrt{2}}{2} = -1 - \sqrt{2} \qquad \text{et} \qquad x_2 = \frac{-2 + 2\sqrt{2}}{2} = -1 + \sqrt{2}.$$
Aucune n'est égale à $-1$, car $\pm\sqrt{2} \neq 0$ : toutes deux appartiennent au domaine de définition de $f$. La courbe admet donc bien deux tangentes horizontales.

**Étape 4 — Calculer la somme des abscisses.**
$$x_1 + x_2 = (-1 - \sqrt{2}) + (-1 + \sqrt{2}) = -2.$$
On pouvait aussi utiliser directement la somme des racines du trinôme $x^2 + 2x - 1$ : $x_1 + x_2 = -\frac{b}{a} = -\frac{2}{1} = -2$. Les abscisses valent environ $-2{,}41$ et $0{,}41$, de somme $-2$.

> **Conclusion.** La somme des abscisses des deux tangentes horizontales est $\boxed{-2}$.
`,
  "1re-derivation-ex29": r`
**Étape 1 — Calculer $f'(x)$.**
Posons $u(x) = x + 1$ et $v(x) = x - 1$. Alors $u'(x) = 1$, $v'(x) = 1$ et, pour tout $x \neq 1$,
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{1 \times (x - 1) - (x + 1) \times 1}{(x - 1)^2} = \frac{x - 1 - x - 1}{(x - 1)^2} = \frac{-2}{(x - 1)^2}.$$

**Étape 2 — Traduire la condition de parallélisme.**
La droite d'équation $y = -x$ a pour coefficient directeur $-1$. La tangente au point d'abscisse $x$ est parallèle à cette droite si et seulement si $f'(x) = -1$, c'est-à-dire
$$\frac{-2}{(x - 1)^2} = -1 \iff (x - 1)^2 = 2,$$
en multipliant les deux membres par $(x - 1)^2 \neq 0$.

**Étape 3 — Résoudre et vérifier l'appartenance au domaine.**
L'équation $(x - 1)^2 = 2$ équivaut à $x - 1 = \sqrt{2}$ ou $x - 1 = -\sqrt{2}$, soit
$$x = 1 + \sqrt{2} \qquad \text{ou} \qquad x = 1 - \sqrt{2}.$$
Ces deux valeurs sont différentes de $1$ (car $\pm\sqrt{2} \neq 0$), donc elles appartiennent au domaine de définition de $f$. Elles sont distinctes : il y a exactement deux points solutions, de coordonnées $(1 + \sqrt{2}\,;\,1 + \sqrt{2})$ et $(1 - \sqrt{2}\,;\,1 - \sqrt{2})$. Leurs tangentes, d'équations $y = -x + 2 + 2\sqrt{2}$ et $y = -x + 2 - 2\sqrt{2}$, sont bien parallèles à $y = -x$ sans être confondues avec elle.

**Étape 4 — Éliminer les autres propositions.**
L'équation $(x - 1)^2 = 2$ admet deux solutions : la proposition A ($0$ point) et la proposition B ($1$ point) sous-estiment le nombre de points. La proposition D ($4$ points) correspondrait à une équation de degré supérieur ; ici $(x - 1)^2 = 2$ est de degré $2$ et a deux racines. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».
`,
};
