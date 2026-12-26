const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-vecteurs` (Vecteurs et coordonnées).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-vecteurs-ex1": r`
**Étape 1 — Calculer les coordonnées du vecteur $\overrightarrow{AB}$.**
Pour deux points $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$, on a
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A) = (4 - 1\,;\,6 - 2) = (3\,;\,4).$$

**Étape 2 — Appliquer la formule de la norme.**
Dans un repère orthonormé, la longueur $AB$ est la norme du vecteur $\overrightarrow{AB}$ :
$$AB = \lVert \overrightarrow{AB} \rVert = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$

**Étape 3 — Vérification géométrique.**
Le triangle de côtés $3$ et $4$ est un triangle pythagoricien : $3^2 + 4^2 = 5^2$. Le résultat est cohérent.

> **Conclusion.** La longueur du segment $[AB]$ est $\boxed{5}$.
`,
  "2nde-vecteurs-ex2": r`
**Étape 1 — Tester la colinéarité par le déterminant.**
Les vecteurs $\vec u(2\,;\,-3)$ et $\vec v(-4\,;\,6)$ sont colinéaires si et seulement si
$$\det(\vec u,\vec v) = 2 \times 6 - (-4) \times (-3) = 12 - 12 = 0.$$
Ils sont donc bien colinéaires.

**Étape 2 — Chercher le coefficient de colinéarité.**
On cherche $\lambda$ tel que $\vec v = \lambda \vec u$. En comparant les abscisses : $-4 = \lambda \times 2$, donc $\lambda = -2$. On vérifie avec les ordonnées : $-2 \times (-3) = 6$. Ainsi $\vec v = -2\vec u$.

**Étape 3 — Éliminer les autres propositions.**
- A : $\vec v = 2\vec u$ donnerait $\vec v(4\,;\,-6)$, ce qui est faux.
- C : les vecteurs sont colinéaires, donc l'affirmation est fausse.
- D : $\vec u + \vec v = (2 - 4\,;\,-3 + 6) = (-2\,;\,3) \neq \vec 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $\vec v = -2\vec u$ ».
`,
  "2nde-vecteurs-ex3": r`
**Étape 1 — Rappeler la formule du milieu.**
Le milieu $I$ de $[AB]$ a pour coordonnées
$$x_I = \frac{x_A + x_B}{2}, \qquad y_I = \frac{y_A + y_B}{2}.$$

**Étape 2 — Calculer l'ordonnée.**
Avec $A(-1\,;\,4)$ et $B(5\,;\,2)$ :
$$y_I = \frac{4 + 2}{2} = \frac{6}{2} = 3.$$

**Étape 3 — Vérification avec l'abscisse.**
On a aussi $x_I = \frac{-1 + 5}{2} = \frac{4}{2} = 2$, donc $I(2\,;\,3)$. On contrôle que $I$ est équidistant de $A$ et $B$ : $IA^2 = (2 + 1)^2 + (3 - 4)^2 = 9 + 1 = 10$ et $IB^2 = (2 - 5)^2 + (3 - 2)^2 = 9 + 1 = 10$.

> **Conclusion.** L'ordonnée du milieu de $[AB]$ est $\boxed{3}$.
`,
  "2nde-vecteurs-ex4": r`
**Étape 1 — Écrire la condition de colinéarité.**
Deux vecteurs $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$ sont colinéaires si et seulement si leur déterminant est nul :
$$xy' - x'y = 0.$$

**Étape 2 — Calculer le déterminant.**
Ici $\vec u(3\,;\,y)$ et $\vec v(2\,;\,5)$, donc
$$\det(\vec u,\vec v) = 3 \times 5 - 2 \times y = 15 - 2y.$$

**Étape 3 — Résoudre l'équation.**
La colinéarité impose $15 - 2y = 0$, soit $2y = 15$, d'où $y = \frac{15}{2} = 7{,}5$.

**Étape 4 — Vérification.**
Pour $y = 7{,}5$, $\vec u(3\,;\,7{,}5) = 1{,}5 \times (2\,;\,5) = 1{,}5\,\vec v$ : les deux vecteurs sont bien colinéaires.

> **Conclusion.** La valeur de $y$ est $\boxed{\dfrac{15}{2}}$ (soit $7{,}5$).
`,
  "2nde-vecteurs-ex5": r`
**Étape 1 — Traduire la condition « $ABCD$ parallélogramme ».**
Un quadrilatère $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$ (côtés opposés parallèles, de même longueur et de même sens).

**Étape 2 — Calculer les coordonnées des vecteurs.**
$\overrightarrow{AB} = (2 - 0\,;\,1 - 0) = (2\,;\,1)$.
Si $C$ a pour coordonnées $(x_C\,;\,y_C)$, alors $\overrightarrow{DC} = (x_C - 1\,;\,y_C - 3)$.

**Étape 3 — Résoudre le système.**
L'égalité des coordonnées donne
$$x_C - 1 = 2 \quad\text{et}\quad y_C - 3 = 1,$$
donc $x_C = 3$ et $y_C = 4$. On obtient $C(3\,;\,4)$.

**Étape 4 — Vérifier et éliminer les autres propositions.**
Pour $C(3\,;\,4)$, $\overrightarrow{DC} = (3 - 1\,;\,4 - 3) = (2\,;\,1) = \overrightarrow{AB}$ : c'est correct. Pour B $(1\,;\,2)$, $\overrightarrow{DC} = (0\,;\,-1) \neq \overrightarrow{AB}$ ; pour C $(4\,;\,3)$, $\overrightarrow{DC} = (3\,;\,0) \neq \overrightarrow{AB}$ ; pour D $(3\,;\,2)$, $\overrightarrow{DC} = (2\,;\,-1) \neq \overrightarrow{AB}$.

> **Conclusion.** La bonne réponse est la proposition A : « $(3;4)$ ».
`,
  "2nde-vecteurs-ex6": r`
**Étape 1 — Rappeler la formule de la norme.**
Dans un repère orthonormé, si $\vec u(x\,;\,y)$, alors
$$\lVert \vec u \rVert = \sqrt{x^2 + y^2}.$$

**Étape 2 — Appliquer la formule.**
Pour $\vec u(-3\,;\,4)$ :
$$\lVert \vec u \rVert = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$

**Étape 3 — Vérification.**
La norme est toujours positive ; ici $\sqrt{25} = 5 > 0$. Le triplet $(3\,;\,4\,;\,5)$ est un triplet pythagoricien, le calcul est cohérent.

> **Conclusion.** La norme du vecteur $\vec u$ est $\boxed{5}$.
`,
  "2nde-vecteurs-ex7": r`
**Étape 1 — Reconnaître la relation de Chasles.**
Pour tous points $A$, $B$ et $C$ du plan, la relation de Chasles s'écrit
$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.$$
Le point $B$ est le point intermédiaire : on va de $A$ à $B$, puis de $B$ à $C$, ce qui revient à aller directement de $A$ à $C$.

**Étape 2 — Comparer avec les propositions.**
- A : $\overrightarrow{AC}$ est exactement le résultat de la relation de Chasles.
- B : $\overrightarrow{CA} = -\overrightarrow{AC}$, c'est le vecteur opposé.
- C : $\overrightarrow{BA} = -\overrightarrow{AB}$, ce n'est pas la somme.
- D : $\overrightarrow{CB} = -\overrightarrow{BC}$, ce n'est pas la somme.

**Étape 3 — Vérification sur un exemple.**
Avec $A(0\,;\,0)$, $B(1\,;\,2)$ et $C(3\,;\,1)$ : $\overrightarrow{AB} + \overrightarrow{BC} = (1\,;\,2) + (2\,;\,-1) = (3\,;\,1) = \overrightarrow{AC}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\overrightarrow{AC}$ ».
`,
  "2nde-vecteurs-ex8": r`
**Étape 1 — Identifier les coordonnées des points.**
On a $A(1\,;\,2)$ et $B(4\,;\,6)$. La longueur $AB$ est la distance entre ces deux points dans un repère orthonormé.

**Étape 2 — Calculer le vecteur $\overrightarrow{AB}$.**
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A) = (4 - 1\,;\,6 - 2) = (3\,;\,4).$$

**Étape 3 — Calculer la norme.**
$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$

**Étape 4 — Vérification.**
$AB^2 = 25$ et $3^2 + 4^2 = 25$ : le résultat est cohérent avec la formule de la distance.

> **Conclusion.** La longueur $AB$ vaut $\boxed{5}$.
`,
  "2nde-vecteurs-ex9": r`
**Étape 1 — Écrire la condition de colinéarité.**
Les vecteurs $\vec u(2\,;\,-3)$ et $\vec v(k\,;\,6)$ sont colinéaires si et seulement si leur déterminant est nul :
$$2 \times 6 - k \times (-3) = 0.$$

**Étape 2 — Calculer et résoudre.**
$$12 + 3k = 0 \iff 3k = -12 \iff k = -4.$$

**Étape 3 — Vérifier.**
Pour $k = -4$, $\vec v(-4\,;\,6)$. On a $-2\vec u = (-2 \times 2\,;\,-2 \times (-3)) = (-4\,;\,6) = \vec v$. Les vecteurs sont bien colinéaires.

> **Conclusion.** La valeur de $k$ est $\boxed{-4}$.
`,
  "2nde-vecteurs-ex10": r`
**Étape 1 — Rappeler la formule du milieu.**
Le milieu $I$ de $[AB]$ a pour ordonnée
$$y_I = \frac{y_A + y_B}{2}.$$

**Étape 2 — Appliquer la formule.**
Avec $A(-1\,;\,3)$ et $B(5\,;\,-1)$ :
$$y_I = \frac{3 + (-1)}{2} = \frac{3 - 1}{2} = \frac{2}{2} = 1.$$

**Étape 3 — Vérification avec l'abscisse.**
On a aussi $x_I = \frac{-1 + 5}{2} = 2$, donc $I(2\,;\,1)$. On vérifie que $I$ est équidistant de $A$ et $B$ : $IA^2 = (2 + 1)^2 + (1 - 3)^2 = 9 + 4 = 13$ et $IB^2 = (2 - 5)^2 + (1 + 1)^2 = 9 + 4 = 13$.

> **Conclusion.** L'ordonnée du milieu de $[AB]$ est $\boxed{1}$.
`,
  "2nde-vecteurs-ex11": r`
**Étape 1 — Traduire l'égalité vectorielle.**
Soit $D(x\,;\,y)$. L'égalité $2\overrightarrow{AD} + \overrightarrow{BD} = \vec 0$ s'écrit, avec l'origine $A$ :
$$2(x - 2\,;\,y - 3) + (x - 5\,;\,y - 1) = (0\,;\,0).$$

**Étape 2 — Calculer l'abscisse.**
En projetant sur l'axe des abscisses :
$$2(x - 2) + (x - 5) = 0 \iff 2x - 4 + x - 5 = 0 \iff 3x - 9 = 0 \iff x = 3.$$
Donc l'abscisse de $D$ est $3$.

**Étape 3 — Calculer l'ordonnée (vérification).**
En projetant sur l'axe des ordonnées :
$$2(y - 3) + (y - 1) = 0 \iff 3y - 7 = 0 \iff y = \frac{7}{3}.$$
Ainsi $D\left(3\,;\,\frac{7}{3}\right)$.

**Étape 4 — Vérifier dans l'égalité initiale.**
$\overrightarrow{AD} = \left(1\,;\,\frac{7}{3} - 3\right) = \left(1\,;\,-\frac{2}{3}\right)$ et $\overrightarrow{BD} = \left(-2\,;\,\frac{7}{3} - 1\right) = \left(-2\,;\,\frac{4}{3}\right)$. Alors $2\overrightarrow{AD} + \overrightarrow{BD} = \left(2 - 2\,;\,-\frac{4}{3} + \frac{4}{3}\right) = (0\,;\,0)$.

> **Conclusion.** L'abscisse de $D$ est $\boxed{3}$.
`,
  "2nde-vecteurs-ex12": r`
**Étape 1 — Calculer le vecteur somme.**
$$\vec u + \vec v = (3 + 1\,;\,-2 + 4) = (4\,;\,2).$$

**Étape 2 — Appliquer la formule de la norme au carré.**
Pour un vecteur $\vec w(x\,;\,y)$, $\lVert \vec w \rVert^2 = x^2 + y^2$. Ici :
$$\lVert \vec u + \vec v \rVert^2 = 4^2 + 2^2 = 16 + 4 = 20.$$

**Étape 3 — Vérification.**
La norme elle-même vaut $\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$, dont le carré est bien $(2\sqrt{5})^2 = 4 \times 5 = 20$.

> **Conclusion.** La norme au carré de $\vec u + \vec v$ est $\boxed{20}$.
`,
  "2nde-vecteurs-ex13": r`
**Étape 1 — Calculer les longueurs au carré.**
$$\overrightarrow{AB}(2\,;\,4), \qquad \overrightarrow{AC}(4\,;\,1), \qquad \overrightarrow{BC}(4 - 2\,;\,1 - 4) = (2\,;\,-3).$$
Donc
$$AB^2 = 2^2 + 4^2 = 20, \qquad AC^2 = 4^2 + 1^2 = 17, \qquad BC^2 = 2^2 + (-3)^2 = 13.$$

**Étape 2 — Tester si le triangle est isocèle.**
Les trois longueurs au carré sont différentes ($20$, $17$, $13$), donc $AB \neq AC$, $AB \neq BC$ et $AC \neq BC$ : le triangle n'est isocèle en aucun sommet. La proposition C est fausse.

**Étape 3 — Tester si le triangle est rectangle.**
Le plus grand côté est $[AB]$, car $AB^2 = 20$ est le plus grand des trois carrés. Le triangle serait rectangle en $C$ si et seulement si $AC^2 + BC^2 = AB^2$ (réciproque du théorème de Pythagore). Or $AC^2 + BC^2 = 17 + 13 = 30 \neq 20 = AB^2$. Il n'est donc pas rectangle en $C$, et il ne peut pas l'être en $A$ ou en $B$ puisque le plus grand côté ne serait pas l'hypoténuse. Les propositions A et B sont fausses.

**Étape 4 — Conclure.**
Le triangle n'est ni rectangle ni isocèle : seule la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Il n'est ni rectangle ni isocèle. »
`,
  "2nde-vecteurs-ex14": r`
**Question 1 — Traduire la condition et déterminer $D$.**

**Étape 1 — Choisir l'égalité vectorielle.**
Dans le parallélogramme $ABCD$, les sommets sont donnés dans l'ordre : les côtés opposés $[AB]$ et $[DC]$ sont parallèles, de même longueur et de même sens. Donc
$$\overrightarrow{AB} = \overrightarrow{DC}.$$

**Étape 2 — Calculer $\overrightarrow{AB}$.**
$$\overrightarrow{AB} = (4 - 1\,;\,0 - 2) = (3\,;\,-2).$$

**Étape 3 — Résoudre avec $D(x_D\,;\,y_D)$.**
On a $\overrightarrow{DC} = (2 - x_D\,;\,5 - y_D)$. L'égalité des coordonnées donne
$$2 - x_D = 3 \quad\text{et}\quad 5 - y_D = -2,$$
d'où $x_D = -1$ et $y_D = 7$. Ainsi $D(-1\,;\,7)$.

**Étape 4 — Vérifier.**
$\overrightarrow{DC} = (2 - (-1)\,;\,5 - 7) = (3\,;\,-2) = \overrightarrow{AB}$. On peut aussi retenir la formule $D = A + C - B = (1 + 2 - 4\,;\,2 + 5 - 0) = (-1\,;\,7)$.

**Question 2 — Calculer $\overrightarrow{BD}$ et la longueur $BD$.**

**Étape 1 — Calculer le vecteur $\overrightarrow{BD}$.**
$$\overrightarrow{BD} = (x_D - x_B\,;\,y_D - y_B) = (-1 - 4\,;\,7 - 0) = (-5\,;\,7).$$

**Étape 2 — Calculer la norme.**
$$BD = \sqrt{(-5)^2 + 7^2} = \sqrt{25 + 49} = \sqrt{74}.$$

**Question 3 — Étudier la nature du parallélogramme.**

**Étape 1 — Calculer $AB$ et $AD$.**
$AB = \sqrt{3^2 + (-2)^2} = \sqrt{13}$. Pour $AD$, $\overrightarrow{AD} = (-1 - 1\,;\,7 - 2) = (-2\,;\,5)$, donc $AD = \sqrt{(-2)^2 + 5^2} = \sqrt{29}$.

**Étape 2 — Tester le rectangle.**
Le parallélogramme serait un rectangle si l'angle en $A$ était droit, c'est-à-dire si $\overrightarrow{AB} \cdot \overrightarrow{AD} = 0$. Or
$$\overrightarrow{AB} \cdot \overrightarrow{AD} = 3 \times (-2) + (-2) \times 5 = -6 - 10 = -16 \neq 0.$$
L'angle en $A$ n'est pas droit : ce n'est pas un rectangle. On peut aussi vérifier que $AB^2 + AD^2 = 13 + 29 = 42 \neq 74 = BD^2$.

**Étape 3 — Tester le losange.**
Un parallélogramme est un losange si deux côtés consécutifs ont la même longueur. Ici $AB = \sqrt{13}$ et $AD = \sqrt{29}$, donc $AB \neq AD$ : ce n'est pas un losange.

**Question 4 — Donner une valeur approchée de $BD$ à $10^{-3}$.**

**Étape 1 — Encadrer $\sqrt{74}$.**
On a $8{,}602^2 \approx 73{,}994$ et $8{,}603^2 \approx 74{,}012$, donc $\sqrt{74}$ est compris entre $8{,}602$ et $8{,}603$. Plus précisément, $\sqrt{74} \approx 8{,}602325$ : la quatrième décimale est $3$, donc l'arrondi à $10^{-3}$ est $8{,}602$.

**Étape 2 — Conclure.**
La longueur $BD$ vaut environ $8{,}602$.

> **Conclusion.** La longueur $BD$ vaut $\sqrt{74} \approx 8{,}602$, donc la réponse à saisir est $\boxed{8.602}$.
`,
  "2nde-vecteurs-ex15": r`
**Question 1 — Calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$ en fonction de $k$.**

**Étape 1 — Calculer $\overrightarrow{AB}$.**
$$\overrightarrow{AB} = (1 - (-2)\,;\,3 - 1) = (3\,;\,2).$$

**Étape 2 — Calculer $\overrightarrow{AC}$.**
$$\overrightarrow{AC} = (4 - (-2)\,;\,k - 1) = (6\,;\,k - 1).$$

**Question 2 — Montrer que $A$, $B$ et $C$ sont alignés si et seulement si $3k - 15 = 0$.**

**Étape 1 — Traduire l'alignement.**
Les points $A$, $B$ et $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ (qui ont la même origine $A$) sont colinéaires, c'est-à-dire si leur déterminant est nul.

**Étape 2 — Calculer le déterminant.**
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 3(k - 1) - 6 \times 2 = 3k - 3 - 12 = 3k - 15.$$
Ainsi $A$, $B$ et $C$ sont alignés si et seulement si $3k - 15 = 0$.

**Question 3 — En déduire la valeur de $k$.**

**Étape 1 — Résoudre l'équation.**
$$3k - 15 = 0 \iff 3k = 15 \iff k = 5.$$

**Étape 2 — Vérifier pour $k = 5$.**
Alors $C(4\,;\,5)$ et $\overrightarrow{AC} = (6\,;\,4) = 2 \times (3\,;\,2) = 2\overrightarrow{AB}$. Les vecteurs sont colinéaires, donc les points $A$, $B$ et $C$ sont bien alignés.

**Question 4 — Pour cette valeur de $k$, calculer le rapport $\frac{AB}{AC}$.**

**Étape 1 — Utiliser la colinéarité.**
Pour $k = 5$, on a $\overrightarrow{AC} = 2\overrightarrow{AB}$. En prenant les normes : $AC = 2\,AB$ (le coefficient $2$ est positif, donc il ne change pas la norme en valeur absolue).

**Étape 2 — Calculer le rapport.**
$$\frac{AB}{AC} = \frac{AB}{2\,AB} = \frac{1}{2}.$$
On peut vérifier directement : $AB = \sqrt{3^2 + 2^2} = \sqrt{13}$ et $AC = \sqrt{6^2 + 4^2} = \sqrt{52} = 2\sqrt{13}$, donc le rapport vaut bien $\frac{1}{2}$. Le point $B$ est le milieu de $[AC]$.

> **Conclusion.** Les points $A$, $B$ et $C$ sont alignés pour $\boxed{5}$.
`,
  "2nde-vecteurs-ex16": r`
**Étape 1 — Rappeler la formule des coordonnées d'un vecteur.**
Pour $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ :
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A).$$

**Étape 2 — Calculer les coordonnées.**
Avec $A(-3\,;\,5)$ et $B(2\,;\,-1)$ :
$$\overrightarrow{AB} = (2 - (-3)\,;\,-1 - 5) = (5\,;\,-6).$$

**Étape 3 — Lire l'ordonnée et vérifier.**
L'ordonnée de $\overrightarrow{AB}$ est la seconde coordonnée, soit $-6$ (son abscisse vaut $5$). On contrôle : en partant de $A(-3\,;\,5)$ et en ajoutant $(5\,;\,-6)$, on arrive à $(-3 + 5\,;\,5 - 6) = (2\,;\,-1) = B$.

> **Conclusion.** L'ordonnée du vecteur $\overrightarrow{AB}$ est $\boxed{-6}$.
`,
  "2nde-vecteurs-ex17": r`
**Étape 1 — Rappeler la définition de la norme.**
Dans un repère orthonormé, pour $\vec u(x\,;\,y)$ :
$$\lVert \vec u \rVert = \sqrt{x^2 + y^2}.$$

**Étape 2 — Calculer.**
Pour $\vec u(8\,;\,-6)$ :
$$\lVert \vec u \rVert = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = \sqrt{100} = 10.$$

**Étape 3 — Vérification.**
$10^2 = 100$ et $8^2 + (-6)^2 = 64 + 36 = 100$ : le résultat est cohérent. Remarquer que le signe de l'ordonnée n'importe pas, puisque $-6$ est élevé au carré.

> **Conclusion.** La norme du vecteur $\vec u$ est $\boxed{10}$.
`,
  "2nde-vecteurs-ex18": r`
**Étape 1 — Utiliser les propriétés du parallélogramme.**
Dans un parallélogramme $ABCD$, les côtés opposés sont parallèles et de même longueur. De plus, les vecteurs qui les représentent dans le même sens sont égaux : $\overrightarrow{AB} = \overrightarrow{DC}$ et $\overrightarrow{AD} = \overrightarrow{BC}$.

**Étape 2 — Vérifier la proposition A.**
$\overrightarrow{AB}$ et $\overrightarrow{DC}$ ont même direction, même sens et même norme, donc $\overrightarrow{AB} = \overrightarrow{DC}$ : la proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
- B : $\overrightarrow{CD} = -\overrightarrow{DC} = -\overrightarrow{AB} \neq \overrightarrow{AB}$ (pour un parallélogramme non aplati), donc $\overrightarrow{AB} = \overrightarrow{CD}$ est faux.
- C : on a $\overrightarrow{AD} = \overrightarrow{BC}$ et $\overrightarrow{CB} = -\overrightarrow{BC}$, donc $\overrightarrow{AD} = \overrightarrow{CB}$ est faux.
- D : $\overrightarrow{AB}$ et $\overrightarrow{BC}$ sont portés par deux côtés consécutifs qui n'ont pas la même direction dans un parallélogramme non aplati : ils ne peuvent pas être égaux.

> **Conclusion.** La bonne réponse est la proposition A : « $\overrightarrow{AB} = \overrightarrow{DC}$ ».
`,
  "2nde-vecteurs-ex19": r`
**Étape 1 — Identifier les outils.**
On utilise la relation de Chasles $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, la définition du vecteur opposé $\overrightarrow{BA} = -\overrightarrow{AB}$ et le fait que $\overrightarrow{AA} = \vec 0$.

**Étape 2 — Tester chaque égalité.**
- A : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ est la relation de Chasles : vrai.
- B : $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CB}$ par Chasles, et non $\overrightarrow{BC}$ : faux.
- C : $\overrightarrow{BA} = -\overrightarrow{AB}$, car ces vecteurs ont même norme, même direction et sont de sens opposés : vrai.
- D : avec $A(0\,;\,0)$, $B(1\,;\,0)$ et $C(0\,;\,1)$, $\overrightarrow{AB} + \overrightarrow{AC} = (1\,;\,1)$ alors que $\overrightarrow{BC} = (-1\,;\,1)$ : faux.
- E : $\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AB} - \overrightarrow{AB} = \vec 0$ (ou $\overrightarrow{AA} = \vec 0$ par Chasles) : vrai.

**Étape 3 — Rassembler les réponses.**
Les égalités vraies sont A, C et E ; les égalités B et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ », la proposition C : « $\overrightarrow{BA} = -\overrightarrow{AB}$ » et la proposition E : « $\overrightarrow{AB} + \overrightarrow{BA} = \vec{0}$ ».
`,
  "2nde-vecteurs-ex20": r`
**Étape 1 — Écrire le critère de colinéarité.**
Deux vecteurs $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$ sont colinéaires si et seulement si
$$\det(\vec u,\vec v) = xy' - x'y = 0.$$

**Étape 2 — Calculer le déterminant.**
Avec $\vec u(2\,;\,-5)$ et $\vec v(-4\,;\,10)$ :
$$\det(\vec u,\vec v) = 2 \times 10 - (-4) \times (-5) = 20 - 20 = 0.$$
Le déterminant est nul, donc les vecteurs sont colinéaires.

**Étape 3 — Expliciter le coefficient et vérifier.**
On remarque que $-2\vec u = (-2 \times 2\,;\,-2 \times (-5)) = (-4\,;\,10) = \vec v$. Les vecteurs sont bien colinéaires.

> **Conclusion.** Les vecteurs sont colinéaires : la réponse est oui.
`,
  "2nde-vecteurs-ex21": r`
**Étape 1 — Utiliser la formule du milieu.**
$I$ est le milieu de $[AB]$, donc pour les ordonnées :
$$y_I = \frac{y_A + y_B}{2}.$$

**Étape 2 — Résoudre l'équation.**
Avec $y_I = 4$ et $y_A = -2$ :
$$4 = \frac{-2 + y_B}{2} \iff 8 = -2 + y_B \iff y_B = 10.$$

**Étape 3 — Vérification avec l'abscisse.**
On a aussi $-1 = \frac{3 + x_B}{2}$, donc $x_B = -5$. Ainsi $B(-5\,;\,10)$, et le milieu de $[AB]$ est bien $\left(\frac{3 - 5}{2}\,;\,\frac{-2 + 10}{2}\right) = (-1\,;\,4) = I$.

> **Conclusion.** L'ordonnée du point $B$ est $\boxed{10}$.
`,
  "2nde-vecteurs-ex22": r`
**Étape 1 — Calculer $2\vec u$.**
$$2\vec u = (2 \times 1\,;\,2 \times (-3)) = (2\,;\,-6).$$

**Étape 2 — Soustraire $\vec v$.**
Soustraire un vecteur revient à ajouter son opposé :
$$2\vec u - \vec v = (2\,;\,-6) - (-2\,;\,5) = (2 - (-2)\,;\,-6 - 5) = (4\,;\,-11).$$

**Étape 3 — Éliminer les autres propositions.**
- B $(0\,;\,-1)$ est le résultat de $2\vec u + \vec v = (2 - 2\,;\,-6 + 5) = (0\,;\,-1)$ : erreur de signe.
- C $(4\,;\,-1)$ a la bonne abscisse mais une ordonnée fausse ($-6 + 5 = -1$ au lieu de $-6 - 5 = -11$).
- D $(-4\,;\,11)$ est l'opposé de $2\vec u - \vec v$, soit $\vec v - 2\vec u$.

> **Conclusion.** La bonne réponse est la proposition A : « $(4\,;\,-11)$ ».
`,
  "2nde-vecteurs-ex23": r`
**Étape 1 — Calculer $\overrightarrow{AB}$.**
On soustrait les coordonnées de l'origine $A$ à celles de l'extrémité $B$ :
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A) = (3 - (-2)\,;\,8 - (-4)) = (5\,;\,12).$$
Attention aux signes : soustraire $-2$ revient à ajouter $2$, et soustraire $-4$ revient à ajouter $4$.

**Étape 2 — Calculer la longueur.**
Dans un repère orthonormé, $AB$ est la norme de $\overrightarrow{AB}$ :
$$AB = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13.$$

**Étape 3 — Vérification.**
$13^2 = 169$ et $5^2 + 12^2 = 25 + 144 = 169$. Les nombres $5$, $12$ et $13$ forment un triplet pythagoricien, le résultat est cohérent. De plus, $B$ est bien à droite et au-dessus de $A$, ce qui correspond aux coordonnées positives $(5\,;\,12)$ du vecteur.

> **Conclusion.** La longueur $AB$ vaut $\boxed{13}$.
`,
  "2nde-vecteurs-ex24": r`
**Étape 1 — Écrire la condition de colinéarité.**
Pour $\vec u(-3\,;\,4)$ et $\vec v(6\,;\,k)$, le déterminant est
$$\det(\vec u,\vec v) = (-3) \times k - 6 \times 4 = -3k - 24.$$
Les vecteurs sont colinéaires si et seulement si ce déterminant est nul.

**Étape 2 — Résoudre l'équation.**
$$-3k - 24 = 0 \iff -3k = 24 \iff k = -8.$$

**Étape 3 — Vérifier.**
Pour $k = -8$, $\vec v(6\,;\,-8)$. Or $-2\vec u = (-2 \times (-3)\,;\,-2 \times 4) = (6\,;\,-8) = \vec v$. Les vecteurs sont bien colinéaires.

> **Conclusion.** La valeur de $k$ est $\boxed{-8}$.
`,
  "2nde-vecteurs-ex25": r`
**Étape 1 — Calculer les coordonnées de $\overrightarrow{AB}$.**
Avec $A(1\,;\,2)$ et $B(x\,;\,5)$ :
$$\overrightarrow{AB} = (x - 1\,;\,5 - 2) = (x - 1\,;\,3).$$

**Étape 2 — Écrire $AB^2$ avec la norme.**
Dans un repère orthonormé,
$$AB^2 = \lVert \overrightarrow{AB} \rVert^2 = (x - 1)^2 + 3^2 = (x - 1)^2 + 9.$$

**Étape 3 — Développer et réduire.**
On développe $(x - 1)^2 = x^2 - 2x + 1$ (identité remarquable), puis :
$$AB^2 = x^2 - 2x + 1 + 9 = x^2 - 2x + 10.$$

**Étape 4 — Vérification.**
Pour $x = 4$, $B(4\,;\,5)$ et $AB^2 = (4 - 1)^2 + 9 = 9 + 9 = 18$. La formule donne $4^2 - 2 \times 4 + 10 = 16 - 8 + 10 = 18$, ce qui confirme le développement.

> **Conclusion.** La longueur $AB$ au carré vaut $\boxed{x^2 - 2x + 10}$.
`,
  "2nde-vecteurs-ex26": r`
**Étape 1 — Calculer les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.**
$$\overrightarrow{AB} = (2 - 0\,;\,3 - 1) = (2\,;\,2), \qquad \overrightarrow{AC} = (4 - 0\,;\,5 - 1) = (4\,;\,4).$$

**Étape 2 — Calculer le déterminant.**
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 2 \times 4 - 2 \times 4 = 8 - 8 = 0.$$
Le déterminant est nul, donc les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.

**Étape 3 — Conclure sur l'alignement.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont la même origine $A$ et sont colinéaires : les points $A$, $B$ et $C$ sont alignés. On a même $\overrightarrow{AC} = 2\overrightarrow{AB}$.

> **Conclusion.** Les points $A$, $B$ et $C$ sont alignés : la réponse est alignés.
`,
  "2nde-vecteurs-ex27": r`
**Étape 1 — Tester la proposition A.**
$$\vec u + \vec v = (2 + (-1)\,;\,-1 + 3) = (1\,;\,2).$$
La proposition A est vraie.

**Étape 2 — Tester la proposition B.**
$$2\vec u - \vec v = (4\,;\,-2) - (-1\,;\,3) = (4 + 1\,;\,-2 - 3) = (5\,;\,-5).$$
La proposition B est vraie.

**Étape 3 — Tester la proposition C.**
$$\lVert \vec u \rVert = \sqrt{2^2 + (-1)^2} = \sqrt{5}, \qquad \lVert \vec v \rVert = \sqrt{(-1)^2 + 3^2} = \sqrt{10}.$$
Comme $\sqrt{5} \neq \sqrt{10}$, les normes ne sont pas égales : la proposition C est fausse.

**Étape 4 — Tester la proposition D.**
$$\det(\vec u,\vec v) = 2 \times 3 - (-1) \times (-1) = 6 - 1 = 5 \neq 0.$$
Les vecteurs ne sont pas colinéaires : la proposition D est fausse.

**Étape 5 — Tester la proposition E.**
$$3\vec v = (3 \times (-1)\,;\,3 \times 3) = (-3\,;\,9).$$
La proposition E est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u + \vec v = (1\,;\,2)$ », la proposition B : « $2\vec u - \vec v = (5\,;\,-5)$ » et la proposition E : « $3\vec v = (-3\,;\,9)$ ».
`,
  "2nde-vecteurs-ex28": r`
**Étape 1 — Calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$.**
$$\overrightarrow{AB} = (1 - (-1)\,;\,5 - 2) = (2\,;\,3), \qquad \overrightarrow{AC} = (3 - (-1)\,;\,k - 2) = (4\,;\,k - 2).$$

**Étape 2 — Écrire la condition d'alignement.**
Les points $A$, $B$ et $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, donc si
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 2(k - 2) - 4 \times 3 = 0.$$

**Étape 3 — Résoudre l'équation.**
$$2k - 4 - 12 = 0 \iff 2k - 16 = 0 \iff 2k = 16 \iff k = 8.$$

**Étape 4 — Vérifier et éliminer les autres propositions.**
Pour $k = 8$, $\overrightarrow{AC} = (4\,;\,6) = 2\overrightarrow{AB}$ : les points sont alignés. Pour $k = 4$, le déterminant vaut $2 \times 4 - 16 = -8 \neq 0$ ; pour $k = 6$, il vaut $-4$ ; pour $k = 10$, il vaut $4$. Seule la valeur $k = 8$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $k = 8$ ».
`,
  "2nde-vecteurs-ex29": r`
**Étape 1 — Calculer les longueurs au carré.**
$$\overrightarrow{AB} = (4\,;\,0), \qquad \overrightarrow{AC} = (2\,;\,2), \qquad \overrightarrow{BC} = (-2\,;\,2).$$
Donc
$$AB^2 = 4^2 + 0^2 = 16, \qquad AC^2 = 2^2 + 2^2 = 8, \qquad BC^2 = (-2)^2 + 2^2 = 8.$$

**Étape 2 — Montrer que le triangle est isocèle en $C$.**
On a $AC^2 = BC^2 = 8$, donc $AC = BC$ : le triangle est isocèle en $C$. En revanche $AB^2 = 16 \neq 8 = AC^2$, donc $AB \neq AC$ : il n'est isocèle ni en $A$ ni en $B$.

**Étape 3 — Montrer qu'il est rectangle en $C$.**
Le plus grand côté est $[AB]$, et
$$AC^2 + BC^2 = 8 + 8 = 16 = AB^2.$$
D'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $C$.

**Étape 4 — Éliminer les autres propositions.**
- B : il n'est pas équilatéral car $AB^2 = 16 \neq 8 = AC^2$.
- C : il n'est pas rectangle en $A$, car $AB^2 + AC^2 = 16 + 8 = 24 \neq 8 = BC^2$.
- D : il n'est pas isocèle en $A$, car $AB \neq AC$.

> **Conclusion.** La bonne réponse est la proposition A : « Il est rectangle isocèle en $C$. »
`,
  "2nde-vecteurs-ex30": r`
**Étape 1 — Calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$.**
$$\overrightarrow{AB} = (4 - 1\,;\,-1 - 3) = (3\,;\,-4), \qquad \overrightarrow{AC} = (-2 - 1\,;\,5 - 3) = (-3\,;\,2).$$

**Étape 2 — Calculer $2\overrightarrow{AB} + \overrightarrow{AC}$.**
$$2\overrightarrow{AB} + \overrightarrow{AC} = 2(3\,;\,-4) + (-3\,;\,2) = (6 - 3\,;\,-8 + 2) = (3\,;\,-6).$$

**Étape 3 — Identifier $D$ par $\overrightarrow{AD}$.**
Comme $\overrightarrow{AD} = (x_D - 1\,;\,y_D - 3)$ et $\overrightarrow{AD} = (3\,;\,-6)$, on obtient
$$x_D - 1 = 3 \implies x_D = 4, \qquad y_D - 3 = -6 \implies y_D = -3.$$
Donc $D(4\,;\,-3)$.

**Étape 4 — Vérification.**
$\overrightarrow{AD} = (4 - 1\,;\,-3 - 3) = (3\,;\,-6)$, ce qui correspond bien à $2\overrightarrow{AB} + \overrightarrow{AC}$. L'ordonnée de $D$ est donc $-3$.

> **Conclusion.** L'ordonnée du point $D$ est $\boxed{-3}$.
`,
};
