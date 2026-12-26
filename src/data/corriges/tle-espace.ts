const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-espace` (Géométrie dans l'espace).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-espace-ex1": r`
**Étape 1 — Utiliser la condition d'appartenance du point $A$.**
Le point $A(1\,;\,2\,;\,3)$ appartient au plan d'équation $2x - y + 4z + d = 0$. Ses coordonnées doivent donc vérifier cette équation : on remplace $x$ par $1$, $y$ par $2$ et $z$ par $3$.

**Étape 2 — Calculer et résoudre en $d$.**
$$2 \times 1 - 2 + 4 \times 3 + d = 0 \iff 2 - 2 + 12 + d = 0 \iff 12 + d = 0 \iff d = -12.$$
Le plan a donc pour équation $2x - y + 4z - 12 = 0$.

**Étape 3 — Vérifier le résultat.**
En remplaçant $x$, $y$, $z$ par les coordonnées de $A$ : $2 \times 1 - 2 + 4 \times 3 - 12 = 2 - 2 + 12 - 12 = 0$. L'égalité est bien vérifiée, et le vecteur normal $\vec n(2\,;\,-1\,;\,4)$ correspond aux coefficients de $x$, $y$ et $z$.

> **Conclusion.** On a $\boxed{-12}$.
`,
  "tle-espace-ex2": r`
**Étape 1 — Énoncer la formule du produit scalaire en coordonnées.**
Dans un repère orthonormé, pour $\vec u(x\,;\,y\,;\,z)$ et $\vec v(x'\,;\,y'\,;\,z')$ :
$$\vec u \cdot \vec v = xx' + yy' + zz'.$$

**Étape 2 — Appliquer avec les coordonnées données.**
Ici $x = 1$, $y = -2$, $z = 3$ et $x' = 4$, $y' = 1$, $z' = -2$, donc
$$\vec u \cdot \vec v = 1 \times 4 + (-2) \times 1 + 3 \times (-2) = 4 - 2 - 6 = -4.$$

**Étape 3 — Contrôler le signe.**
Le produit scalaire est négatif : l'angle entre $\vec u$ et $\vec v$ est obtus. C'est cohérent car les coordonnées des deux vecteurs ont des signes opposés sur deux axes (l'axe des $y$ et celui des $z$).

> **Conclusion.** On a $\vec u \cdot \vec v = \boxed{-4}$.
`,
  "tle-espace-ex3": r`
**Étape 1 — Identifier la formule de la distance d'un point à un plan.**
Pour un plan $\mathcal{P}$ d'équation $ax + by + cz + d = 0$ et un point $M(x_0\,;\,y_0\,;\,z_0)$, dans un repère orthonormé :
$$d(M\,;\,\mathcal{P}) = \frac{\lvert ax_0 + by_0 + cz_0 + d \rvert}{\sqrt{a^2 + b^2 + c^2}}.$$

**Étape 2 — Calculer le numérateur.**
Ici $a = 2$, $b = -2$, $c = 1$, $d = 3$ et $M(1\,;\,1\,;\,1)$ :
$$2 \times 1 + (-2) \times 1 + 1 \times 1 + 3 = 2 - 2 + 1 + 3 = 4, \qquad \lvert 4 \rvert = 4.$$

**Étape 3 — Calculer le dénominateur puis la distance.**
$$\sqrt{a^2 + b^2 + c^2} = \sqrt{2^2 + (-2)^2 + 1^2} = \sqrt{4 + 4 + 1} = \sqrt{9} = 3.$$
Ainsi
$$d(M\,;\,\mathcal{P}) = \frac{4}{3} \approx 1{,}333.$$

**Étape 4 — Vérifier la cohérence.**
Le vecteur normal $\vec n(2\,;\,-2\,;\,1)$ est bien de norme $3$, et le numérateur vaut $4$. La valeur approchée demandée, arrondie à $10^{-3}$, est donc $1{,}333$.

> **Conclusion.** La distance vaut $\boxed{\frac{4}{3} \approx 1{,}333}$.
`,
  "tle-espace-ex4": r`
**Étape 1 — Relier orthogonalité d'une droite et d'un plan.**
Une droite de vecteur directeur $\vec u$ est orthogonale à un plan $\mathcal{P}$ si et seulement si $\vec u$ est un vecteur normal de $\mathcal{P}$. Un vecteur normal d'un plan orthogonal à cette droite doit donc être colinéaire à $\vec u(1\,;\,2\,;\,-1)$.

**Étape 2 — Tester chaque proposition.**
- A : $(2\,;\,1\,;\,1)$ n'est pas colinéaire à $(1\,;\,2\,;\,-1)$ : les rapports $2/1$, $1/2$ et $1/(-1)$ ne sont pas égaux.
- B : $(1\,;\,2\,;\,-1)$ est exactement $\vec u$, donc colinéaire (coefficient $1$) : c'est un vecteur normal valable.
- C : $(1\,;\,-2\,;\,1)$ n'est pas colinéaire à $(1\,;\,2\,;\,-1)$ : $1/1 = 1$ mais $(-2)/2 = -1$.
- D : $(1\,;\,1\,;\,1)$ n'est pas colinéaire à $(1\,;\,2\,;\,-1)$ : $1/1 = 1$ mais $1/2 \ne 1$.

**Étape 3 — Conclure.**
Seule la proposition B coïncide avec $\vec u$ : le plan qu'elle définit admet $\vec u$ pour vecteur normal, donc il est orthogonal à la droite.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;\,2\,;\,-1)$ ».
`,
  "tle-espace-ex5": r`
**Étape 1 — Traduire l'appartenance à la droite et au plan.**
Un point de la droite $\mathcal{D}$ a pour coordonnées $(1 + t\,;\,2t\,;\,-1 + t)$. Il appartient au plan $\mathcal{P}$ si et seulement si ses coordonnées vérifient l'équation $x + y + z = 3$.

**Étape 2 — Remplacer et résoudre en $t$.**
$$(1 + t) + 2t + (-1 + t) = 3 \iff 1 + t + 2t - 1 + t = 3 \iff 4t = 3 \iff t = \frac{3}{4} = 0{,}75.$$

**Étape 3 — Vérifier le point d'intersection.**
Pour $t = \frac{3}{4}$ : $x = 1 + \frac{3}{4} = \frac{7}{4}$, $y = 2 \times \frac{3}{4} = \frac{3}{2}$ et $z = -1 + \frac{3}{4} = -\frac{1}{4}$. On contrôle dans le plan :
$$\frac{7}{4} + \frac{3}{2} - \frac{1}{4} = \frac{7 + 6 - 1}{4} = \frac{12}{4} = 3.$$
Le point appartient bien au plan.

> **Conclusion.** La droite coupe le plan pour $\boxed{0{,}75}$ (soit $\frac{3}{4}$).
`,
  "tle-espace-ex6": r`
**Étape 1 — Lire les vecteurs normaux des deux plans.**
Le plan $x - 2y + 3z + 1 = 0$ a pour vecteur normal $\vec n_1(1\,;\,-2\,;\,3)$. Le plan $2x - 4y + 6z - 5 = 0$ a pour vecteur normal $\vec n_2(2\,;\,-4\,;\,6) = 2\,\vec n_1$.

**Étape 2 — En déduire que les plans sont parallèles.**
Les vecteurs normaux sont colinéaires, donc les deux plans sont parallèles. Il reste à savoir s'ils sont confondus ou strictement parallèles.

**Étape 3 — Comparer les équations complètes.**
En multipliant la première équation par $2$ :
$$2x - 4y + 6z + 2 = 0,$$
alors que le second plan a pour équation $2x - 4y + 6z - 5 = 0$. Les premiers membres sont identiques mais les constantes diffèrent ($2 \ne -5$) : les équations ne sont pas proportionnelles. Les plans n'ont donc aucun point commun.

**Étape 4 — Éliminer les autres propositions.**
- A : sécants suivant une droite — faux, les plans sont parallèles.
- B : confondus — faux, les termes constants $+1$ et $-5$ ne sont pas dans le rapport $2$.
- D : orthogonaux — faux : $\vec n_1 \cdot \vec n_2 = 1 \times 2 + (-2) \times (-4) + 3 \times 6 = 2 + 8 + 18 = 28 \ne 0$, donc les vecteurs normaux ne sont pas orthogonaux.

> **Conclusion.** La bonne réponse est la proposition C : « Strictement parallèles ».
`,
  "tle-espace-ex7": r`
**Étape 1 — Écrire la condition d'appartenance de $A$ au plan.**
Le plan $\mathcal{P}$ passe par $A(1\,;\,2\,;\,3)$ : les coordonnées de $A$ vérifient son équation $2x - y + z + d = 0$.

**Étape 2 — Remplacer et résoudre en $d$.**
$$2 \times 1 - 2 + 3 + d = 0 \iff 2 - 2 + 3 + d = 0 \iff 3 + d = 0 \iff d = -3.$$
L'équation du plan est donc $2x - y + z - 3 = 0$.

**Étape 3 — Vérifier.**
Pour $A$ : $2 \times 1 - 2 + 3 - 3 = 2 - 2 + 3 - 3 = 0$. De plus, le vecteur normal $\vec n(2\,;\,-1\,;\,1)$ correspond bien aux coefficients de $x$, $y$ et $z$ annoncés dans l'énoncé.

> **Conclusion.** On a $\boxed{-3}$.
`,
  "tle-espace-ex8": r`
**Étape 1 — Rappeler la formule de la distance d'un point à un plan.**
Pour $\mathcal{P} : ax + by + cz + d = 0$ et $A(x_A\,;\,y_A\,;\,z_A)$ dans un repère orthonormé :
$$d(A\,;\,\mathcal{P}) = \frac{\lvert ax_A + by_A + cz_A + d \rvert}{\sqrt{a^2 + b^2 + c^2}}.$$

**Étape 2 — Calculer le numérateur.**
Ici $a = 1$, $b = 2$, $c = -2$, $d = 3$ et $A(1\,;\,2\,;\,3)$ :
$$1 \times 1 + 2 \times 2 + (-2) \times 3 + 3 = 1 + 4 - 6 + 3 = 2.$$

**Étape 3 — Calculer le dénominateur et la distance.**
$$\sqrt{a^2 + b^2 + c^2} = \sqrt{1^2 + 2^2 + (-2)^2} = \sqrt{1 + 4 + 4} = \sqrt{9} = 3, \qquad d(A\,;\,\mathcal{P}) = \frac{2}{3}.$$

**Étape 4 — Arrondir à $10^{-3}$.**
Comme $\frac{2}{3} = 0{,}666\,666\ldots$, la quatrième décimale est $6$ (chiffre $\ge 5$), donc l'arrondi à $10^{-3}$ est $0{,}667$.

> **Conclusion.** La distance vaut $\boxed{\frac{2}{3} \approx 0{,}667}$.
`,
  "tle-espace-ex9": r`
**Étape 1 — Écrire la condition d'intersection.**
Un point de la droite $d$ de paramètre $t$ a pour coordonnées $(1 + t\,;\,2 - t\,;\,3 + 2t)$. Il appartient au plan $\mathcal{P}$ si et seulement si $x + y + z = 6$.

**Étape 2 — Remplacer et résoudre en $t$.**
$$(1 + t) + (2 - t) + (3 + 2t) = 6 \iff 1 + t + 2 - t + 3 + 2t = 6 \iff 6 + 2t = 6 \iff 2t = 0 \iff t = 0.$$

**Étape 3 — Déterminer le point d'intersection.**
Pour $t = 0$ : $x = 1$, $y = 2$ et $z = 3$. Le point d'intersection est donc $M(1\,;\,2\,;\,3)$.

**Étape 4 — Vérifier.**
Son ordonnée est bien $y_M = 2$, ce qui correspond à l'énoncé, et sa cote vaut $z_M = 3$. Contrôle dans l'équation du plan : $1 + 2 + 3 = 6$.

> **Conclusion.** La cote du point d'intersection est $\boxed{3}$.
`,
  "tle-espace-ex10": r`
**Étape 1 — Traduire l'orthogonalité par le produit scalaire.**
Dans un repère orthonormé, deux vecteurs $\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u \cdot \vec v = 0$.

**Étape 2 — Calculer le produit scalaire en fonction de $k$.**
Avec $\vec u(1\,;\,2\,;\,-1)$ et $\vec v(2\,;\,k\,;\,3)$ :
$$\vec u \cdot \vec v = 1 \times 2 + 2 \times k + (-1) \times 3 = 2 + 2k - 3 = 2k - 1.$$

**Étape 3 — Résoudre l'équation.**
$$2k - 1 = 0 \iff 2k = 1 \iff k = \frac{1}{2} = 0{,}5.$$

**Étape 4 — Vérifier.**
Pour $k = 0{,}5$, $\vec v(2\,;\,0{,}5\,;\,3)$ et $\vec u \cdot \vec v = 1 \times 2 + 2 \times 0{,}5 + (-1) \times 3 = 2 + 1 - 3 = 0$. Les vecteurs sont bien orthogonaux.

> **Conclusion.** On a $\boxed{k = 0{,}5}$ (soit $\frac{1}{2}$).
`,
  "tle-espace-ex11": r`
**Étape 1 — Repérer une configuration simple.**
Les points $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(0\,;\,2\,;\,0)$ et $D(0\,;\,0\,;\,3)$ sont placés sur les axes de coordonnées. Les vecteurs
$$\overrightarrow{AB}(1\,;\,0\,;\,0), \qquad \overrightarrow{AC}(0\,;\,2\,;\,0), \qquad \overrightarrow{AD}(0\,;\,0\,;\,3)$$
sont deux à deux orthogonaux : le trièdre est rectangle en $A$.

**Étape 2 — Calculer le volume par le déterminant.**
Pour un tétraèdre $ABCD$ :
$$V = \frac{1}{6} \left\lvert \det(\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}) \right\rvert.$$
Ici le déterminant se réduit au produit des termes diagonaux : $1 \times 2 \times 3 = 6$. Donc
$$V = \frac{6}{6} = 1.$$

**Étape 3 — Retrouver le résultat par la hauteur.**
Le triangle $ABC$ est rectangle en $A$, d'aire $\frac{AB \times AC}{2} = \frac{1 \times 2}{2} = 1$. La hauteur issue de $D$ mesure $AD = 3$, donc
$$V = \frac{1}{3} \times \mathcal{A}_{ABC} \times AD = \frac{1}{3} \times 1 \times 3 = 1.$$

**Étape 4 — Contrôler l'unité.**
Dans un repère orthonormé, le volume est exprimé en unités de volume ; le résultat $1$ est cohérent avec des longueurs $1$, $2$ et $3$.

> **Conclusion.** Le volume du tétraèdre $ABCD$ vaut $\boxed{1}$.
`,
  "tle-espace-ex12": r`
**Étape 1 — Écrire l'équation de la sphère.**
Une sphère de centre $I(1\,;\,2\,;\,-1)$ et de rayon $R = 3$ a pour équation
$$(x - 1)^2 + (y - 2)^2 + (z + 1)^2 = 3^2 = 9.$$

**Étape 2 — Développer chaque carré.**
On utilise $(a + b)^2 = a^2 + 2ab + b^2$ :
$$(x - 1)^2 = x^2 - 2x + 1, \quad (y - 2)^2 = y^2 - 4y + 4, \quad (z + 1)^2 = z^2 + 2z + 1.$$

**Étape 3 — Regrouper les termes.**
La somme vaut $x^2 + y^2 + z^2 - 2x - 4y + 2z + 6$. L'équation devient
$$x^2 + y^2 + z^2 - 2x - 4y + 2z + 6 = 9 \iff x^2 + y^2 + z^2 - 2x - 4y + 2z + 6 - 9 = 0,$$
soit
$$x^2 + y^2 + z^2 - 2x - 4y + 2z - 3 = 0.$$

**Étape 4 — Identifier $c$ et vérifier.**
En comparant avec l'équation de l'énoncé, on lit $c = -3$. Contrôle par la formule du centre : $c = x_I^2 + y_I^2 + z_I^2 - R^2 = 1^2 + 2^2 + (-1)^2 - 3^2 = 1 + 4 + 1 - 9 = -3$.

> **Conclusion.** On a $\boxed{c = -3}$.
`,
  "tle-espace-ex13": r`
**Question 1 — Calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis montrer que $\vec n(1\,;\,1\,;\,1)$ est normal au plan $(ABC)$.**

**Étape 1 — Calculer les coordonnées des vecteurs.**
Pour $A(1\,;\,0\,;\,0)$, $B(0\,;\,1\,;\,0)$ et $C(0\,;\,0\,;\,1)$ :
$$\overrightarrow{AB} = (0 - 1\,;\,1 - 0\,;\,0 - 0) = (-1\,;\,1\,;\,0), \qquad \overrightarrow{AC} = (0 - 1\,;\,0 - 0\,;\,1 - 0) = (-1\,;\,0\,;\,1).$$

**Étape 2 — Vérifier l'orthogonalité de $\vec n$ avec ces deux vecteurs.**
$$\vec n \cdot \overrightarrow{AB} = 1 \times (-1) + 1 \times 1 + 1 \times 0 = 0, \qquad \vec n \cdot \overrightarrow{AC} = 1 \times (-1) + 1 \times 0 + 1 \times 1 = 0.$$

**Étape 3 — Conclure que $\vec n$ est normal au plan.**
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires : s'ils l'étaient, on aurait $\overrightarrow{AC} = k\,\overrightarrow{AB}$ ; la première coordonnée impose $k = 1$, mais la deuxième donnerait alors $0 = 1$, ce qui est impossible. Ils définissent donc le plan $(ABC)$. Un vecteur orthogonal à deux vecteurs non colinéaires de ce plan est normal à $(ABC)$ : $\vec n(1\,;\,1\,;\,1)$ est bien un vecteur normal du plan.

**Question 2 — En déduire une équation cartésienne du plan $(ABC)$.**

**Étape 1 — Écrire la forme générale de l'équation.**
Comme $\vec n(1\,;\,1\,;\,1)$ est normal à $(ABC)$, le plan admet une équation de la forme
$$x + y + z + d = 0.$$

**Étape 2 — Déterminer $d$ avec le point $A$.**
Le point $A(1\,;\,0\,;\,0)$ appartient au plan : $1 + 0 + 0 + d = 0$, donc $d = -1$. Ainsi
$$(ABC) : x + y + z - 1 = 0.$$
Contrôle avec $B$ : $0 + 1 + 0 - 1 = 0$ ; avec $C$ : $0 + 0 + 1 - 1 = 0$.

**Question 3 — Calculer la distance du point $O(0\,;\,0\,;\,0)$ au plan $(ABC)$.**

**Étape 1 — Appliquer la formule de la distance.**
$$d(O\,;\,(ABC)) = \frac{\lvert 0 + 0 + 0 - 1 \rvert}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{1}{\sqrt{3}}.$$

**Étape 2 — Écrire le résultat sous forme simplifiée.**
En multipliant numérateur et dénominateur par $\sqrt{3}$ :
$$d(O\,;\,(ABC)) = \frac{\sqrt{3}}{3} \approx 0{,}577.$$

**Question 4 — Calculer le volume du tétraèdre $OABC$ et en donner une valeur approchée à $10^{-3}$.**

**Étape 1 — Calculer l'aire du triangle $ABC$.**
On calcule les longueurs des trois côtés :
$$AB = \lVert \overrightarrow{AB} \rVert = \sqrt{(-1)^2 + 1^2 + 0^2} = \sqrt{2}, \qquad AC = \lVert \overrightarrow{AC} \rVert = \sqrt{(-1)^2 + 0^2 + 1^2} = \sqrt{2},$$
$$\overrightarrow{BC} = (0\,;\,-1\,;\,1) \quad \text{et} \quad BC = \sqrt{0^2 + (-1)^2 + 1^2} = \sqrt{2}.$$
Le triangle $ABC$ est équilatéral de côté $\sqrt{2}$. Son aire vaut
$$\mathcal{A}_{ABC} = \frac{\sqrt{3}}{4} \times (\sqrt{2})^2 = \frac{\sqrt{3}}{4} \times 2 = \frac{\sqrt{3}}{2}.$$

**Étape 2 — Utiliser le volume d'une pyramide.**
Le tétraèdre $OABC$ est une pyramide de base $ABC$ et de hauteur $d(O\,;\,(ABC)) = \frac{1}{\sqrt{3}}$, donc
$$V = \frac{1}{3} \times \mathcal{A}_{ABC} \times d(O\,;\,(ABC)) = \frac{1}{3} \times \frac{\sqrt{3}}{2} \times \frac{1}{\sqrt{3}} = \frac{1}{6}.$$

**Étape 3 — Donner la valeur approchée et vérifier.**
$$\frac{1}{6} = 0{,}166\,66\ldots \approx 0{,}167 \quad \text{(arrondi a 0,001)}.$$
Contrôle : les arêtes $[OA]$, $[OB]$ et $[OC]$ sont deux à deux orthogonales et mesurent $1$, donc $V = \frac{1}{6} \times 1 \times 1 \times 1 = \frac{1}{6}$, ce qui confirme le résultat.

> **Conclusion.** Le volume du tétraèdre $OABC$ vaut $\boxed{\frac{1}{6} \approx 0{,}167}$ unité de volume.
`,
  "tle-espace-ex14": r`
**Question 1 — Donner un vecteur normal au plan $P$ et un vecteur directeur de la droite $d$.**

**Étape 1 — Lire le vecteur normal dans l'équation du plan.**
Le plan $P : x + y + z - 4 = 0$ est de la forme $ax + by + cz + d = 0$ avec $a = 1$, $b = 1$, $c = 1$ et $d = -4$. Un vecteur normal à $P$ est donc
$$\vec n(1\,;\,1\,;\,1).$$

**Étape 2 — Lire le vecteur directeur dans la représentation paramétrique.**
La droite $d$ a pour représentation paramétrique $x = 1 + t$, $y = 1 - t$, $z = 1 + 2t$. Les coefficients de $t$ donnent un vecteur directeur :
$$\vec u(1\,;\,-1\,;\,2).$$
Vérification : le point $A(1\,;\,1\,;\,1)$ correspond bien à $t = 0$.

**Question 2 — Montrer que le point d'intersection $I$ de $d$ et $P$ correspond à $t = \frac{1}{2}$, puis déterminer les coordonnées de $I$.**

**Étape 1 — Écrire la condition d'appartenance à $P$.**
Un point de $d$ de paramètre $t$ a pour coordonnées $(1 + t\,;\,1 - t\,;\,1 + 2t)$. Il appartient à $P$ si et seulement si
$$(1 + t) + (1 - t) + (1 + 2t) - 4 = 0.$$

**Étape 2 — Simplifier et résoudre.**
$$1 + t + 1 - t + 1 + 2t - 4 = 0 \iff 3 + 2t - 4 = 0 \iff 2t - 1 = 0 \iff t = \frac{1}{2}.$$

**Étape 3 — Calculer les coordonnées de $I$.**
Pour $t = \frac{1}{2}$ :
$$x = 1 + \frac{1}{2} = \frac{3}{2}, \qquad y = 1 - \frac{1}{2} = \frac{1}{2}, \qquad z = 1 + 2 \times \frac{1}{2} = 2.$$
Donc $I\left(\frac{3}{2}\,;\,\frac{1}{2}\,;\,2\right)$. Contrôle dans $P$ : $\frac{3}{2} + \frac{1}{2} + 2 - 4 = 2 + 2 - 4 = 0$.

**Question 3 — Calculer la distance du point $A$ au plan $P$.**

**Étape 1 — Appliquer la formule de la distance.**
Pour $A(1\,;\,1\,;\,1)$ et $P : x + y + z - 4 = 0$ :
$$d(A\,;\,P) = \frac{\lvert 1 \times 1 + 1 \times 1 + 1 \times 1 - 4 \rvert}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{\lvert 3 - 4 \rvert}{\sqrt{3}} = \frac{1}{\sqrt{3}}.$$

**Étape 2 — Simplifier le résultat.**
$$d(A\,;\,P) = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}.$$

**Question 4 — Donner la valeur de cette distance arrondie à $10^{-3}$.**

**Étape 1 — Calculer une valeur approchée.**
On a $\sqrt{3} \approx 1{,}732\,05$, donc
$$\frac{1}{\sqrt{3}} \approx \frac{1}{1{,}732\,05} \approx 0{,}577\,35.$$

**Étape 2 — Arrondir à $10^{-3}$.**
La quatrième décimale est $3$ (chiffre inférieur à $5$), donc on arrondit à $0{,}577$.

> **Conclusion.** La distance du point $A$ au plan $P$ vaut $\frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3} \approx \boxed{0{,}577}$ à $10^{-3}$ près.
`,
  "tle-espace-ex15": r`
**Étape 1 — Reconnaître la forme d'une équation cartésienne de plan.**
Dans un repère orthonormé, une équation cartésienne de plan s'écrit $ax + by + cz + d = 0$, et un vecteur normal à ce plan est $\vec n(a\,;\,b\,;\,c)$.

**Étape 2 — Lire les coefficients.**
Pour $\mathcal{P} : 2x + 3y - z + 4 = 0$, on a $a = 2$, $b = 3$, $c = -1$ et $d = 4$. Attention au signe : le terme $-z$ s'écrit $(-1) \times z$. Un vecteur normal est donc $\vec n(2\,;\,3\,;\,-1)$.

**Étape 3 — Éliminer les autres propositions.**
- B : $(2\,;\,3\,;\,1)$ — la troisième coordonnée a le mauvais signe (le coefficient de $z$ est $-1$ et non $1$).
- C : $(-2\,;\,3\,;\,-1)$ — la première coordonnée a le mauvais signe ; les rapports avec $(2\,;\,3\,;\,-1)$ valent $-1$, $1$ et $1$, ils ne sont pas égaux, donc le vecteur n'est pas colinéaire.
- D : $(2\,;\,-3\,;\,1)$ — les rapports avec $(2\,;\,3\,;\,-1)$ valent $1$, $-1$ et $-1$, ils ne sont pas égaux : ce vecteur n'est pas colinéaire.

**Étape 4 — Vérifier.**
Le vecteur $\vec n(2\,;\,3\,;\,-1)$ correspond bien à la proposition A, et c'est le vecteur normal lu directement dans l'équation.

> **Conclusion.** La bonne réponse est la proposition A : « $\vec n(2\,;\,3\,;\,-1)$ ».
`,
  "tle-espace-ex16": r`
**Étape 1 — Calculer les coordonnées du vecteur $\overrightarrow{AB}$.**
Pour $A(1\,;\,-2\,;\,0)$ et $B(3\,;\,1\,;\,6)$ :
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A) = (3 - 1\,;\,1 - (-2)\,;\,6 - 0) = (2\,;\,3\,;\,6).$$

**Étape 2 — Appliquer la formule de la norme.**
Dans un repère orthonormé, la longueur $AB$ est la norme de $\overrightarrow{AB}$ :
$$AB = \lVert \overrightarrow{AB} \rVert = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7.$$

**Étape 3 — Vérifier.**
On a bien $AB^2 = 49 = 7^2$, et les trois coordonnées du vecteur donnent $4 + 9 + 36 = 49$. La longueur est donc exactement $7$ (valeur entière, sans unité).

> **Conclusion.** La longueur $AB$ vaut $\boxed{7}$.
`,
  "tle-espace-ex17": r`
**Étape 1 — Énoncer la formule du produit scalaire.**
Dans un repère orthonormé, pour $\vec u(x\,;\,y\,;\,z)$ et $\vec v(x'\,;\,y'\,;\,z')$ :
$$\vec u \cdot \vec v = xx' + yy' + zz'.$$

**Étape 2 — Appliquer avec les coordonnées données.**
Ici $\vec u(3\,;\,-2\,;\,1)$ et $\vec v(2\,;\,5\,;\,-4)$, donc
$$\vec u \cdot \vec v = 3 \times 2 + (-2) \times 5 + 1 \times (-4) = 6 - 10 - 4 = -8.$$

**Étape 3 — Contrôler le résultat.**
On peut regrouper autrement : $6 - 10 = -4$, puis $-4 - 4 = -8$. Le produit scalaire est négatif, donc l'angle entre $\vec u$ et $\vec v$ est obtus, ce qui est cohérent avec les signes opposés des coordonnées.

> **Conclusion.** On a $\vec u \cdot \vec v = \boxed{-8}$.
`,
  "tle-espace-ex18": r`
**Étape 1 — Énoncer le critère d'orthogonalité.**
Dans un repère orthonormé, deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul. On calcule donc $\vec u \cdot \vec x$ pour chacun des vecteurs proposés, avec $\vec u(1\,;\,2\,;\,-1)$.

**Étape 2 — Calculer pour $\vec a$ et $\vec b$.**
- $\vec u \cdot \vec a = 1 \times 2 + 2 \times (-1) + (-1) \times 0 = 2 - 2 + 0 = 0$, donc $\vec a$ est orthogonal à $\vec u$.
- $\vec u \cdot \vec b = 1 \times 1 + 2 \times 1 + (-1) \times 3 = 1 + 2 - 3 = 0$, donc $\vec b$ est orthogonal à $\vec u$.

**Étape 3 — Calculer pour $\vec c$, $\vec d$ et $\vec e$.**
- $\vec u \cdot \vec c = 1 \times 3 + 2 \times 0 + (-1) \times 2 = 3 + 0 - 2 = 1 \ne 0$, donc $\vec c$ n'est pas orthogonal à $\vec u$.
- $\vec u \cdot \vec d = 1 \times (-1) + 2 \times 1 + (-1) \times 1 = -1 + 2 - 1 = 0$, donc $\vec d$ est orthogonal à $\vec u$.
- $\vec u \cdot \vec e = 1 \times 2 + 2 \times 1 + (-1) \times 3 = 2 + 2 - 3 = 1 \ne 0$, donc $\vec e$ n'est pas orthogonal à $\vec u$.

**Étape 4 — Récapituler.**
Les produits scalaires nuls correspondent exactement aux propositions A, B et D ; les propositions C et E sont fausses puisque leur produit scalaire vaut $1$.

> **Conclusion.** La bonne réponse regroupe la proposition A : « $\vec a(2\,;\,-1\,;\,0)$ », la proposition B : « $\vec b(1\,;\,1\,;\,3)$ » et la proposition D : « $\vec d(-1\,;\,1\,;\,1)$ ».
`,
  "tle-espace-ex19": r`
**Étape 1 — Énoncer le critère d'appartenance d'un point à un plan.**
Un point $A(x_A\,;\,y_A\,;\,z_A)$ appartient au plan $\mathcal{P}$ d'équation $x + 2y - z - 1 = 0$ si et seulement si ses coordonnées vérifient l'égalité $x_A + 2y_A - z_A - 1 = 0$.

**Étape 2 — Remplacer par les coordonnées de $A$.**
Pour $A(2\,;\,-1\,;\,1)$, on calcule le membre de gauche :
$$x_A + 2y_A - z_A - 1 = 2 + 2 \times (-1) - 1 - 1 = 2 - 2 - 1 - 1 = -2.$$

**Étape 3 — Conclure.**
On obtient $-2 \ne 0$ : les coordonnées de $A$ ne vérifient pas l'équation du plan. Le point $A$ n'appartient donc pas à $\mathcal{P}$.

> **Conclusion.** Le point $A$ n'appartient pas à $\mathcal{P}$ : la réponse est « non ».
`,
  "tle-espace-ex20": r`
**Étape 1 — Calculer le produit scalaire du vecteur directeur et du vecteur normal.**
La droite $d$ a pour vecteur directeur $\vec u(2\,;\,-1\,;\,3)$ et le plan $\mathcal{P}$ a pour vecteur normal $\vec n(1\,;\,2\,;\,0)$ :
$$\vec u \cdot \vec n = 2 \times 1 + (-1) \times 2 + 3 \times 0 = 2 - 2 + 0 = 0.$$

**Étape 2 — Interpréter ce résultat.**
Le vecteur directeur $\vec u$ est orthogonal au vecteur normal $\vec n$ : c'est la condition pour que la droite $d$ soit parallèle au plan $\mathcal{P}$. Selon la position d'un point de $d$, la droite peut être strictement parallèle à $\mathcal{P}$ ou entièrement contenue dans $\mathcal{P}$. Sans point de $d$ précisé, on ne peut pas trancher entre ces deux cas : seule l'affirmation « $d$ est parallèle à $\mathcal{P}$ (elle peut être contenue dans $\mathcal{P}$) » est toujours vraie.

**Étape 3 — Éliminer les autres propositions.**
- A : $d$ serait orthogonale à $\mathcal{P}$ si $\vec u$ était colinéaire à $\vec n$ ; ici $\vec u \cdot \vec n = 0$ avec $\vec u \ne \vec 0$ et $\vec n \ne \vec 0$, donc $\vec u$ et $\vec n$ ne sont pas colinéaires. Faux.
- B : « strictement parallèle » suppose que $d$ n'a aucun point commun avec $\mathcal{P}$, ce que l'on ne peut pas garantir sans connaître un point de $d$. Faux.
- D : si $d$ coupait $\mathcal{P}$ en un point, $\vec u \cdot \vec n$ serait non nul ; or il vaut $0$. Faux.

> **Conclusion.** La bonne réponse est la proposition C : « La droite $d$ est parallèle au plan $\mathcal{P}$ (elle peut être contenue dans $\mathcal{P}$). »
`,
  "tle-espace-ex21": r`
**Étape 1 — Rappeler la formule de la distance d'un point à un plan.**
Pour $\mathcal{P} : ax + by + cz + d = 0$ et $A(x_A\,;\,y_A\,;\,z_A)$ dans un repère orthonormé :
$$d(A\,;\,\mathcal{P}) = \frac{\lvert ax_A + by_A + cz_A + d \rvert}{\sqrt{a^2 + b^2 + c^2}}.$$

**Étape 2 — Calculer le numérateur.**
Ici $a = 2$, $b = -1$, $c = 2$, $d = 5$ et $A(3\,;\,1\,;\,0)$ :
$$2 \times 3 + (-1) \times 1 + 2 \times 0 + 5 = 6 - 1 + 0 + 5 = 10.$$

**Étape 3 — Calculer le dénominateur et la distance.**
$$\sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3, \qquad d(A\,;\,\mathcal{P}) = \frac{10}{3}.$$

**Étape 4 — Arrondir à $10^{-3}$.**
On a $\frac{10}{3} = 3{,}333\,333\ldots$, donc la distance arrondie à $10^{-3}$ vaut $3{,}333$.

> **Conclusion.** La distance de $A$ à $\mathcal{P}$ vaut $\boxed{\frac{10}{3} \approx 3{,}333}$.
`,
  "tle-espace-ex22": r`
**Étape 1 — Écrire la condition d'intersection.**
Un point de $d$ de paramètre $t$ a pour coordonnées $(1 + t\,;\,-1 + 2t\,;\,2 - t)$. Il appartient à $\mathcal{P}$ si et seulement si $x - y + z = 5$, c'est-à-dire
$$(1 + t) - (-1 + 2t) + (2 - t) = 5.$$

**Étape 2 — Simplifier et résoudre en $t$.**
En retirant les parenthèses (attention au signe moins devant $-1 + 2t$) :
$$1 + t + 1 - 2t + 2 - t = 5 \iff 4 - 2t = 5 \iff -2t = 1 \iff t = -\frac{1}{2}.$$

**Étape 3 — Calculer l'ordonnée $y_I$.**
On reporte $t = -\frac{1}{2}$ dans l'expression de $y$ :
$$y_I = -1 + 2 \times \left(-\frac{1}{2}\right) = -1 - 1 = -2.$$

**Étape 4 — Vérifier le point d'intersection.**
Pour $t = -\frac{1}{2}$ : $x_I = 1 - \frac{1}{2} = \frac{1}{2}$ et $z_I = 2 - \left(-\frac{1}{2}\right) = \frac{5}{2}$. Contrôle dans le plan : $\frac{1}{2} - (-2) + \frac{5}{2} = \frac{1}{2} + 2 + \frac{5}{2} = 5$. Le point $I\left(\frac{1}{2}\,;\,-2\,;\,\frac{5}{2}\right)$ convient bien.

> **Conclusion.** L'ordonnée du point d'intersection est $\boxed{-2}$.
`,
  "tle-espace-ex23": r`
**Étape 1 — Traduire l'orthogonalité.**
Deux vecteurs $\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u \cdot \vec v = 0$.

**Étape 2 — Calculer le produit scalaire en fonction de $k$.**
Avec $\vec u(1\,;\,-2\,;\,3)$ et $\vec v(4\,;\,k\,;\,2)$ :
$$\vec u \cdot \vec v = 1 \times 4 + (-2) \times k + 3 \times 2 = 4 - 2k + 6 = 10 - 2k.$$

**Étape 3 — Résoudre l'équation.**
$$10 - 2k = 0 \iff 2k = 10 \iff k = 5.$$

**Étape 4 — Vérifier et éliminer les autres propositions.**
Pour $k = 5$ : $\vec u \cdot \vec v = 4 - 2 \times 5 + 6 = 4 - 10 + 6 = 0$, les vecteurs sont bien orthogonaux.
- A : $k = 2$ donne $10 - 4 = 6 \ne 0$.
- C : $k = -5$ donne $10 + 10 = 20 \ne 0$.
- D : $k = 10$ donne $10 - 20 = -10 \ne 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $k = 5$ ».
`,
  "tle-espace-ex24": r`
**Étape 1 — Énoncer le critère d'appartenance.**
Un point appartient au plan $\mathcal{P}$ d'équation $2x - y + 3z - 4 = 0$ si et seulement si ses coordonnées vérifient cette égalité. On remplace donc $x$, $y$, $z$ pour chaque point.

**Étape 2 — Tester $A$, $B$ et $C$.**
- Pour $A(1\,;\,1\,;\,1)$ : $2 \times 1 - 1 + 3 \times 1 - 4 = 2 - 1 + 3 - 4 = 0$, donc $A \in \mathcal{P}$.
- Pour $B(0\,;\,2\,;\,-1)$ : $2 \times 0 - 2 + 3 \times (-1) - 4 = 0 - 2 - 3 - 4 = -9 \ne 0$, donc $B \notin \mathcal{P}$.
- Pour $C(2\,;\,0\,;\,0)$ : $2 \times 2 - 0 + 3 \times 0 - 4 = 4 - 4 = 0$, donc $C \in \mathcal{P}$.

**Étape 3 — Tester $D$ et $E$.**
- Pour $D(-1\,;\,-3\,;\,1)$ : $2 \times (-1) - (-3) + 3 \times 1 - 4 = -2 + 3 + 3 - 4 = 0$, donc $D \in \mathcal{P}$.
- Pour $E(0\,;\,0\,;\,1)$ : $2 \times 0 - 0 + 3 \times 1 - 4 = 0 - 0 + 3 - 4 = -1 \ne 0$, donc $E \notin \mathcal{P}$.

**Étape 4 — Récapituler.**
Les points qui appartiennent à $\mathcal{P}$ sont $A$, $C$ et $D$ ; les points $B$ et $E$ n'y appartiennent pas.

> **Conclusion.** La bonne réponse regroupe la proposition A : « $A(1\,;\,1\,;\,1)$ », la proposition C : « $C(2\,;\,0\,;\,0)$ » et la proposition D : « $D(-1\,;\,-3\,;\,1)$ ».
`,
  "tle-espace-ex25": r`
**Étape 1 — Écrire la formule de la norme au carré.**
Dans un repère orthonormé, pour $\vec u(x\,;\,y\,;\,z)$ :
$$\lVert \vec u \rVert^2 = x^2 + y^2 + z^2.$$

**Étape 2 — Remplacer par les coordonnées de $\vec u$.**
Ici $\vec u(x\,;\,2\,;\,-1)$, donc
$$\lVert \vec u \rVert^2 = x^2 + 2^2 + (-1)^2 = x^2 + 4 + 1 = x^2 + 5.$$

**Étape 3 — Vérifier sur des valeurs.**
Pour $x = 0$ : $\vec u(0\,;\,2\,;\,-1)$ a pour norme $\sqrt{0 + 4 + 1} = \sqrt{5}$, donc $\lVert \vec u \rVert^2 = 5$, ce que donne bien $0^2 + 5 = 5$. Pour $x = 1$ : $\vec u(1\,;\,2\,;\,-1)$ a pour norme au carré $1 + 4 + 1 = 6 = 1^2 + 5$.

> **Conclusion.** L'expression cherchée est $\boxed{x^2+5}$.
`,
  "tle-espace-ex26": r`
**Étape 1 — Calculer la distance du centre $A$ au plan $\mathcal{P}$.**
Pour $A(1\,;\,0\,;\,1)$ et $\mathcal{P} : x + 2y - 2z + 3 = 0$ :
$$d(A\,;\,\mathcal{P}) = \frac{\lvert 1 \times 1 + 2 \times 0 + (-2) \times 1 + 3 \rvert}{\sqrt{1^2 + 2^2 + (-2)^2}} = \frac{\lvert 1 + 0 - 2 + 3 \rvert}{\sqrt{1 + 4 + 4}} = \frac{2}{3}.$$

**Étape 2 — Comparer cette distance au rayon.**
Le rayon de la sphère est $R = 2$. On a $0 \le \frac{2}{3} < 2$, donc la distance du centre au plan est strictement inférieure au rayon : le plan coupe la sphère suivant un cercle. Le rayon de ce cercle vaut $\sqrt{R^2 - d^2} = \sqrt{4 - \frac{4}{9}} = \sqrt{\frac{32}{9}} = \frac{4\sqrt{2}}{3}$.

**Étape 3 — Éliminer les autres propositions.**
- A : le plan serait disjoint de la sphère si $d(A\,;\,\mathcal{P}) > R$, or $\frac{2}{3} < 2$. Faux.
- B : le plan serait tangent si $d(A\,;\,\mathcal{P}) = R = 2$, or $\frac{2}{3} \ne 2$. Faux.
- D : le plan passerait par le centre si $d(A\,;\,\mathcal{P}) = 0$, or $\frac{2}{3} \ne 0$. Faux.

> **Conclusion.** La bonne réponse est la proposition C : « Le plan $\mathcal{P}$ coupe la sphère $\mathcal{S}$ suivant un cercle. »
`,
  "tle-espace-ex27": r`
**Étape 1 — Calculer les vecteurs issus de $A$.**
Pour $A(1\,;\,0\,;\,0)$, $B(0\,;\,2\,;\,0)$, $C(0\,;\,0\,;\,1)$ et $D(1\,;\,1\,;\,1)$ :
$$\overrightarrow{AB} = (0 - 1\,;\,2 - 0\,;\,0 - 0) = (-1\,;\,2\,;\,0),$$
$$\overrightarrow{AC} = (0 - 1\,;\,0 - 0\,;\,1 - 0) = (-1\,;\,0\,;\,1),$$
$$\overrightarrow{AD} = (1 - 1\,;\,1 - 0\,;\,1 - 0) = (0\,;\,1\,;\,1).$$

**Étape 2 — Développer le déterminant.**
Pour $\vec u(x_1\,;\,y_1\,;\,z_1)$, $\vec v(x_2\,;\,y_2\,;\,z_2)$ et $\vec w(x_3\,;\,y_3\,;\,z_3)$ :
$$\det(\vec u,\vec v,\vec w) = x_1(y_2 z_3 - z_2 y_3) - y_1(x_2 z_3 - z_2 x_3) + z_1(x_2 y_3 - y_2 x_3).$$
Avec $\vec u = \overrightarrow{AB}$, $\vec v = \overrightarrow{AC}$ et $\vec w = \overrightarrow{AD}$ :
$$\det = (-1)(0 \times 1 - 1 \times 1) - 2((-1) \times 1 - 1 \times 0) + 0((-1) \times 1 - 0 \times 0).$$
On obtient
$$\det = (-1) \times (-1) - 2 \times (-1) + 0 = 1 + 2 = 3.$$

**Étape 3 — Calculer le volume.**
$$V = \frac{1}{6} \left\lvert \det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}) \right\rvert = \frac{\lvert 3 \rvert}{6} = \frac{1}{2} = 0{,}5.$$

**Étape 4 — Vérifier.**
Le déterminant est non nul, donc les points $A$, $B$, $C$ et $D$ ne sont pas coplanaires : le tétraèdre est bien un solide de volume non nul. Le volume vaut $\frac{1}{2}$ unité de volume.

> **Conclusion.** Le volume du tétraèdre $ABCD$ vaut $\boxed{\frac{1}{2} = 0{,}5}$.
`,
  "tle-espace-ex28": r`
**Étape 1 — Vérifier que les plans sont parallèles.**
Les plans $\mathcal{P}_1 : 2x - y + 2z - 3 = 0$ et $\mathcal{P}_2 : 2x - y + 2z + 6 = 0$ ont le même vecteur normal $\vec n(2\,;\,-1\,;\,2)$. Ils sont donc parallèles, et comme les termes constants $-3$ et $6$ sont différents, ils sont strictement parallèles.

**Étape 2 — Choisir un point de $\mathcal{P}_1$.**
Prenons $x = 0$ et $y = 0$ dans l'équation de $\mathcal{P}_1$ : $2z - 3 = 0$, donc $z = \frac{3}{2}$. Ainsi $M\left(0\,;\,0\,;\,\frac{3}{2}\right)$ appartient à $\mathcal{P}_1$.

**Étape 3 — Calculer la distance de $M$ à $\mathcal{P}_2$.**
La distance entre deux plans parallèles est la distance de tout point de l'un à l'autre plan :
$$d = d(M\,;\,\mathcal{P}_2) = \frac{\left\lvert 2 \times 0 - 0 + 2 \times \frac{3}{2} + 6 \right\rvert}{\sqrt{2^2 + (-1)^2 + 2^2}} = \frac{\lvert 0 - 0 + 3 + 6 \rvert}{\sqrt{9}} = \frac{9}{3} = 3.$$

**Étape 4 — Vérifier par la formule directe.**
Avec $\vec n(2\,;\,-1\,;\,2)$ de norme $\lVert \vec n \rVert = 3$, la distance vaut aussi $\frac{\lvert 6 - (-3) \rvert}{\lVert \vec n \rVert} = \frac{9}{3} = 3$.

> **Conclusion.** La distance entre les deux plans est $\boxed{3}$.
`,
  "tle-espace-ex29": r`
**Étape 1 — Montrer que $\mathcal{P}$ et $\mathcal{Q}$ sont sécants.**
Les vecteurs normaux de $\mathcal{P} : x + y + z = 1$ et $\mathcal{Q} : x - y + 2z = 3$ sont $\vec n_1(1\,;\,1\,;\,1)$ et $\vec n_2(1\,;\,-1\,;\,2)$. Ils ne sont pas colinéaires (les rapports $1/1$, $1/(-1)$ et $1/2$ ne sont pas égaux). Les plans $\mathcal{P}$ et $\mathcal{Q}$ sont donc sécants suivant une droite $\Delta$.

**Étape 2 — Combiner les équations de $\mathcal{P}$ et $\mathcal{Q}$.**
En additionnant membre à membre les équations de $\mathcal{P}$ et de $\mathcal{Q}$ :
$$(x + y + z) + (x - y + 2z) = 1 + 3 \iff 2x + 3z = 4.$$
On reconnaît exactement l'équation du plan $\mathcal{R}$.

**Étape 3 — En déduire l'intersection des trois plans.**
Tout point de $\Delta = \mathcal{P} \cap \mathcal{Q}$ vérifie les équations de $\mathcal{P}$ et $\mathcal{Q}$, donc aussi leur somme, c'est-à-dire l'équation de $\mathcal{R}$. La droite $\Delta$ est donc entièrement contenue dans $\mathcal{R}$, et
$$\mathcal{P} \cap \mathcal{Q} \cap \mathcal{R} = \mathcal{P} \cap \mathcal{Q} = \Delta.$$

**Étape 4 — Conclure.**
L'ensemble $\mathcal{P} \cap \mathcal{Q} \cap \mathcal{R}$ est une droite (et non un point, un plan ou l'ensemble vide).

> **Conclusion.** L'ensemble $\mathcal{P} \cap \mathcal{Q} \cap \mathcal{R}$ est une droite : la réponse est « une droite ».
`,
};
