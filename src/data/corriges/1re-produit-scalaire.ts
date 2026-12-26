const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-produit-scalaire` (Produit scalaire dans le plan).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-produit-scalaire-ex1": r`
**Étape 1 — Repérer la formule du produit scalaire en coordonnées.**
Dans un repère orthonormé, si $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$, alors
$$\vec u \cdot \vec v = xx' + yy'.$$

**Étape 2 — Appliquer avec les coordonnées données.**
Ici $x = 2$, $y = 3$, $x' = 4$ et $y' = -1$, donc
$$\vec u \cdot \vec v = 2 \times 4 + 3 \times (-1) = 8 - 3 = 5.$$

**Étape 3 — Vérification.**
Le résultat est positif, donc l'angle entre $\vec u$ et $\vec v$ est aigu, ce qui est cohérent avec les directions des deux vecteurs.

> **Conclusion.** Le produit scalaire vaut $\boxed{5}$.
`,
  "1re-produit-scalaire-ex2": r`
**Étape 1 — Traduire l'orthogonalité.**
Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.

**Étape 2 — Calculer le produit scalaire en fonction de $t$.**
Avec $\vec u(3\,;\,t)$ et $\vec v(2\,;\,-5)$ :
$$\vec u \cdot \vec v = 3 \times 2 + t \times (-5) = 6 - 5t.$$

**Étape 3 — Résoudre l'équation.**
L'orthogonalité équivaut à $6 - 5t = 0$, soit $5t = 6$, donc
$$t = \frac{6}{5} = 1{,}2.$$

**Étape 4 — Vérification.**
Pour $t = 1{,}2$, on a $\vec u(3\,;\,1{,}2)$ et $\vec u \cdot \vec v = 3 \times 2 + 1{,}2 \times (-5) = 6 - 6 = 0$. Les vecteurs sont bien orthogonaux.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}2}$ (soit $\dfrac{6}{5}$).
`,
  "1re-produit-scalaire-ex3": r`
**Étape 1 — Identifier la formule à utiliser.**
On connaît $\|\vec u\|$, $\|\vec v\|$ et $\vec u \cdot \vec v$ : on calcule $\|\vec u + \vec v\|^2$ avec l'identité remarquable
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u \cdot \vec v + \|\vec v\|^2.$$

**Étape 2 — Calculer.**
$$\|\vec u + \vec v\|^2 = 2^2 + 2 \times 0 + 3^2 = 4 + 0 + 9 = 13.$$

**Étape 3 — Passer à la norme.**
Une norme est positive, donc $\|\vec u + \vec v\| = \sqrt{13}$.

**Étape 4 — Éliminer les autres propositions.**
- A : $5$ est la valeur de $\|\vec u\| + \|\vec v\| = 2 + 3$, ce qui ne correspond pas à la norme d'une somme de vecteurs orthogonaux.
- C : $\sqrt{5}$ ne correspond pas au calcul ; le carré de la norme vaut $13$ et non $5$.
- D : $13$ est la valeur du carré de la norme, pas celle de la norme elle-même.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{13}$ ».
`,
  "1re-produit-scalaire-ex4": r`
**Étape 1 — Calculer les coordonnées des vecteurs issus de $B$.**
Pour tester l'angle en un sommet, on calcule le produit scalaire des deux vecteurs issus de ce sommet. Ici :
$$\overrightarrow{BA} = (1 - 4\,;\,2 - 3) = (-3\,;\,-1), \qquad \overrightarrow{BC} = (3 - 4\,;\,6 - 3) = (-1\,;\,3).$$

**Étape 2 — Calculer le produit scalaire $\overrightarrow{BA} \cdot \overrightarrow{BC}$.**
$$\overrightarrow{BA} \cdot \overrightarrow{BC} = (-3) \times (-1) + (-1) \times 3 = 3 - 3 = 0.$$
Les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ sont orthogonaux : les droites $(BA)$ et $(BC)$ sont perpendiculaires en $B$. Le triangle est rectangle en $B$.

**Étape 3 — Vérifier les autres sommets.**
- En $C$ : $\overrightarrow{CA} = (-2\,;\,-4)$ et $\overrightarrow{CB} = (1\,;\,-3)$, donc $\overrightarrow{CA} \cdot \overrightarrow{CB} = (-2) \times 1 + (-4) \times (-3) = -2 + 12 = 10 \neq 0$ : pas d'angle droit en $C$.
- En $A$ : $\overrightarrow{AB} = (3\,;\,1)$ et $\overrightarrow{AC} = (2\,;\,4)$, donc $\overrightarrow{AB} \cdot \overrightarrow{AC} = 3 \times 2 + 1 \times 4 = 10 \neq 0$ : pas d'angle droit en $A$.

**Étape 4 — Éliminer les autres propositions.**
Les propositions A et C sont donc fausses, et la proposition D aussi puisque l'angle en $B$ est droit.

> **Conclusion.** La bonne réponse est la proposition B : « Rectangle en B ».
`,
  "1re-produit-scalaire-ex5": r`
**Étape 1 — Reconnaître la configuration d'Al-Kashi.**
Dans le triangle $ABC$, on connaît deux côtés et l'angle compris : $AB = 5$, $AC = 4$ et $\widehat{BAC} = 60^\circ$. Le théorème d'Al-Kashi donne
$$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Remplacer par les valeurs.**
On sait que $\cos 60^\circ = \frac12$. Donc
$$BC^2 = 5^2 + 4^2 - 2 \times 5 \times 4 \times \frac12 = 25 + 16 - 20 = 21.$$

**Étape 3 — En déduire $BC$.**
Une longueur est positive, donc $BC = \sqrt{21}$.

**Étape 4 — Éliminer les autres propositions.**
- B : $\sqrt{41}$ correspondrait à $25 + 16$, c'est-à-dire à un angle droit et non à $60^\circ$.
- C : $\sqrt{61}$ correspondrait à $25 + 16 + 20$, soit un cosinus égal à $-1$ (angle plat), impossible ici.
- D : $3$ ne convient pas car $3^2 = 9 \neq 21$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{21}$ ».
`,
  "1re-produit-scalaire-ex6": r`
**Étape 1 — Caractériser le cercle de diamètre $[AB]$.**
Un point $M$ appartient au cercle de diamètre $[AB]$ si et seulement si $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ (angle droit en $M$). Le centre est le milieu $I$ de $[AB]$ et le rayon vaut $R = \frac{AB}{2}$.

**Étape 2 — Calculer le centre et le rayon.**
$I\left(\frac{0+4}{2}\,;\,\frac{0+2}{2}\right) = (2\,;\,1)$. De plus $AB^2 = (4-0)^2 + (2-0)^2 = 20$, donc $AB = \sqrt{20} = 2\sqrt{5}$ et $R = \frac{AB}{2} = \sqrt{5}$, d'où $R^2 = 5$. Le cercle a pour équation $(x-2)^2 + (y-1)^2 = 5$.

**Étape 3 — Tester chaque proposition.**
- A, $M(1\,;\,3)$ : $(1-2)^2 + (3-1)^2 = 1 + 4 = 5$, donc $M \in \mathcal{C}$.
- B, $M(3\,;\,1)$ : $(3-2)^2 + (1-1)^2 = 1 + 0 = 1 \neq 5$.
- C, $M(2\,;\,2)$ : $(2-2)^2 + (2-1)^2 = 0 + 1 = 1 \neq 5$.
- D, $M(4\,;\,4)$ : $(4-2)^2 + (4-1)^2 = 4 + 9 = 13 \neq 5$, donc ce point n'appartient pas au cercle.

**Étape 4 — Vérifier par le produit scalaire et conclure.**
Pour $M(1\,;\,3)$ (proposition A) : $\overrightarrow{MA} = (-1\,;\,-3)$ et $\overrightarrow{MB} = (3\,;\,-1)$, donc $\overrightarrow{MA} \cdot \overrightarrow{MB} = (-1) \times 3 + (-3) \times (-1) = -3 + 3 = 0$ : l'angle $\widehat{AMB}$ est droit. Les propositions B, C et D ne vérifient pas l'équation du cercle : seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $M(1\,;\,3)$ ».
`,
  "1re-produit-scalaire-ex7": r`
**Étape 1 — Énoncer la formule.**
Dans un repère orthonormé, pour $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$ :
$$\vec u \cdot \vec v = xx' + yy'.$$

**Étape 2 — Effectuer le calcul.**
Ici $x = 2$, $y = 1$, $x' = 3$ et $y' = -4$ :
$$\vec u \cdot \vec v = 2 \times 3 + 1 \times (-4) = 6 - 4 = 2.$$

**Étape 3 — Contrôle de cohérence.**
Le produit scalaire est positif, l'angle est donc aigu. En effet, $\vec u$ pointe vers le haut à droite et $\vec v$ vers le bas à droite : leur angle est inférieur à $90^\circ$, ce qui confirme le signe du résultat.

> **Conclusion.** Le produit scalaire vaut $\boxed{2}$.
`,
  "1re-produit-scalaire-ex8": r`
**Étape 1 — Rappeler la définition avec le cosinus.**
Pour deux vecteurs de même origine,
$$\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Remplacer par les données.**
On sait que $AB = 3$, $AC = 4$ et $\overrightarrow{AB} \cdot \overrightarrow{AC} = 6$, donc
$$6 = 3 \times 4 \times \cos\widehat{BAC} = 12\cos\widehat{BAC}.$$

**Étape 3 — Isoler le cosinus.**
$$\cos\widehat{BAC} = \frac{6}{12} = \frac12 = 0{,}5.$$

**Étape 4 — Vérification.**
Le produit scalaire est positif, donc l'angle est aigu : $\cos\widehat{BAC} = 0{,}5 > 0$ est cohérent. L'angle vaut d'ailleurs $60^\circ$ (soit $\frac{\pi}{3}$).

> **Conclusion.** On a $\cos\widehat{BAC} = \boxed{0{,}5}$.
`,
  "1re-produit-scalaire-ex9": r`
**Étape 1 — Écrire la condition d'orthogonalité.**
Dans un repère orthonormé, $\vec u(1\,;\,-2)$ et $\vec v(k\,;\,3)$ sont orthogonaux si et seulement si $\vec u \cdot \vec v = 0$.

**Étape 2 — Calculer le produit scalaire en fonction de $k$.**
$$\vec u \cdot \vec v = 1 \times k + (-2) \times 3 = k - 6.$$

**Étape 3 — Résoudre l'équation.**
$$k - 6 = 0 \iff k = 6.$$

**Étape 4 — Vérification.**
Pour $k = 6$, on a $\vec v(6\,;\,3)$ et $\vec u \cdot \vec v = 1 \times 6 + (-2) \times 3 = 6 - 6 = 0$. La condition est bien vérifiée.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.
`,
  "1re-produit-scalaire-ex10": r`
**Étape 1 — Traduire la condition avec les coordonnées.**
Soit $M(x\,;\,y)$. Alors
$$MA^2 = (x - 1)^2 + y^2 \qquad\text{et}\qquad MB^2 = (x + 1)^2 + y^2.$$

**Étape 2 — Développer la somme.**
$$MA^2 + MB^2 = (x^2 - 2x + 1 + y^2) + (x^2 + 2x + 1 + y^2) = 2x^2 + 2y^2 + 2.$$
Les termes en $x$ se compensent : $-2x + 2x = 0$.

**Étape 3 — Écrire l'équation et la réduire.**
$$2x^2 + 2y^2 + 2 = 10 \iff 2x^2 + 2y^2 = 8 \iff x^2 + y^2 = 4.$$

**Étape 4 — Reconnaître un cercle.**
L'équation $x^2 + y^2 = 4 = 2^2$ est celle du cercle de centre $O(0\,;\,0)$ et de rayon $2$. L'ensemble cherché est bien un cercle, comme annoncé.

> **Conclusion.** Le rayon de ce cercle est $\boxed{2}$.
`,
  "1re-produit-scalaire-ex11": r`
**Étape 1 — Utiliser l'identité remarquable de la norme.**
Pour tous vecteurs $\vec u$ et $\vec v$,
$$\|\vec u + \vec v\|^2 = (\vec u + \vec v) \cdot (\vec u + \vec v) = \|\vec u\|^2 + 2\,\vec u \cdot \vec v + \|\vec v\|^2.$$

**Étape 2 — Remplacer par les valeurs données.**
Avec $\|\vec u\| = 2$, $\|\vec v\| = 3$ et $\vec u \cdot \vec v = -3$ :
$$\|\vec u + \vec v\|^2 = 2^2 + 2 \times (-3) + 3^2 = 4 - 6 + 9 = 7.$$

**Étape 3 — Contrôle de cohérence.**
On obtient bien un résultat positif, indispensable pour un carré de norme. De plus $\|\vec u + \vec v\| = \sqrt{7} \approx 2{,}65$ : les vecteurs font un angle obtus ($\vec u \cdot \vec v < 0$), ils se compensent en partie, donc la norme de la somme est plus petite que $\|\vec u\| + \|\vec v\| = 5$.

> **Conclusion.** On a $\|\vec u + \vec v\|^2 = \boxed{7}$.
`,
  "1re-produit-scalaire-ex12": r`
**Étape 1 — Interpréter géométriquement la condition.**
$\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ signifie que les vecteurs $\overrightarrow{MA}$ et $\overrightarrow{MB}$ sont orthogonaux : le triangle $AMB$ est rectangle en $M$. D'après la propriété du cercle de diamètre, $M$ appartient au cercle de diamètre $[AB]$.

**Étape 2 — Calculer $AB^2$.**
$$AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2 = (4 - 1)^2 + (-2 - 2)^2 = 3^2 + (-4)^2 = 9 + 16 = 25.$$
Donc $AB = \sqrt{25} = 5$.

**Étape 3 — En déduire le rayon et son carré.**
Le rayon du cercle est $R = \frac{AB}{2} = \frac{5}{2} = 2{,}5$, donc
$$R^2 = \left(\frac{5}{2}\right)^2 = \frac{25}{4} = 6{,}25.$$

**Étape 4 — Vérification.**
Le centre est le milieu $I$ de $[AB]$ : $I\left(\frac{1+4}{2}\,;\,\frac{2-2}{2}\right) = (2{,}5\,;\,0)$. La distance de $I$ à $A$ est $\sqrt{(1-2{,}5)^2 + (2-0)^2} = \sqrt{2{,}25 + 4} = \sqrt{6{,}25} = 2{,}5$. Le rayon est cohérent.

> **Conclusion.** Le carré du rayon vaut $\boxed{6{,}25}$ (soit $\frac{25}{4}$).
`,
  "1re-produit-scalaire-ex13": r`
**Question 1 — Montrer que $BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$.**

**Étape 1 — Exprimer $\overrightarrow{BC}$ avec $\overrightarrow{AB}$ et $\overrightarrow{AC}$.**
Par la relation de Chasles :
$$\overrightarrow{BC} = \overrightarrow{BA} + \overrightarrow{AC} = -\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AC} - \overrightarrow{AB}.$$

**Étape 2 — Élever au carré et développer.**
$$BC^2 = \|\overrightarrow{BC}\|^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2 = \|\overrightarrow{AC}\|^2 - 2\,\overrightarrow{AC}\cdot\overrightarrow{AB} + \|\overrightarrow{AB}\|^2.$$
Or $\overrightarrow{AC}\cdot\overrightarrow{AB} = \overrightarrow{AB}\cdot\overrightarrow{AC}$ (symétrie), $\|\overrightarrow{AC}\|^2 = AC^2$ et $\|\overrightarrow{AB}\|^2 = AB^2$. D'où
$$BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$

**Question 2 — En déduire le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.**

**Étape 1 — Remplacer par les longueurs connues.**
On a $AB = 5$, $AC = 3$ et $BC = 7$, donc
$$49 = 5^2 + 3^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 25 + 9 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 34 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$

**Étape 2 — Isoler le produit scalaire.**
$$2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = 34 - 49 = -15, \qquad\text{donc}\qquad \overrightarrow{AB}\cdot\overrightarrow{AC} = -\frac{15}{2} = -7{,}5.$$

**Question 3 — Calculer $\cos\widehat{BAC}$ puis la mesure de l'angle $\widehat{BAC}$.**

**Étape 1 — Utiliser la définition par le cosinus.**
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC} = 5 \times 3 \times \cos\widehat{BAC} = 15\cos\widehat{BAC}.$$

**Étape 2 — Isoler le cosinus.**
$$\cos\widehat{BAC} = \frac{-7{,}5}{15} = -\frac12.$$

**Étape 3 — Déterminer l'angle.**
Dans $[0\,;\,\pi]$, l'unique angle dont le cosinus vaut $-\frac12$ est $\frac{2\pi}{3}$ (soit $120^\circ$). Le signe négatif confirme que l'angle est obtus.

**Question 4 — Donner la valeur du produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.**

**Étape 1 — Rappeler le résultat de la question 2.**
Le produit scalaire a déjà été calculé : $\overrightarrow{AB}\cdot\overrightarrow{AC} = -\frac{15}{2} = -7{,}5$.

**Étape 2 — Vérifier par une autre méthode.**
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC} = 15 \times \left(-\frac12\right) = -\frac{15}{2} = -7{,}5.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** Le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$ vaut $\boxed{-7{,}5}$ (soit $-\frac{15}{2}$).
`,
  "1re-produit-scalaire-ex14": r`
**Question 1 — Calculer $\overrightarrow{AB}$, $\overrightarrow{AC}$, leur produit scalaire et en déduire la nature du triangle $ABC$.**

**Étape 1 — Calculer les coordonnées des vecteurs.**
$$\overrightarrow{AB} = (4 - 1\,;\,1 - 2) = (3\,;\,-1), \qquad \overrightarrow{AC} = (2 - 1\,;\,5 - 2) = (1\,;\,3).$$

**Étape 2 — Calculer le produit scalaire.**
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 3 \times 1 + (-1) \times 3 = 3 - 3 = 0.$$
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux : le triangle $ABC$ est rectangle en $A$.

**Étape 3 — Préciser la nature du triangle.**
$$AB = \sqrt{3^2 + (-1)^2} = \sqrt{10}, \qquad AC = \sqrt{1^2 + 3^2} = \sqrt{10}.$$
Donc $AB = AC$ : le triangle est isocèle en $A$. Finalement, $ABC$ est rectangle et isocèle en $A$.

**Question 2 — Calculer les longueurs $AB$ et $AC$, puis l'aire du triangle $ABC$.**

**Étape 1 — Calculer les longueurs.**
D'après la question 1, $AB = AC = \sqrt{10}$.

**Étape 2 — Calculer l'aire.**
Comme le triangle est rectangle en $A$, les côtés $[AB]$ et $[AC]$ sont perpendiculaires :
$$\mathcal{A} = \frac{AB \times AC}{2} = \frac{\sqrt{10} \times \sqrt{10}}{2} = \frac{10}{2} = 5.$$

**Question 3 — Montrer que le milieu $O$ de $[BC]$ est le centre du cercle circonscrit et calculer le rayon $R$.**

**Étape 1 — Calculer les coordonnées de $O$.**
$$O\left(\frac{4 + 2}{2}\,;\,\frac{1 + 5}{2}\right) = (3\,;\,3).$$

**Étape 2 — Vérifier que $O$ est équidistant de $A$, $B$ et $C$.**
$$OA = \sqrt{(1 - 3)^2 + (2 - 3)^2} = \sqrt{4 + 1} = \sqrt{5},$$
$$OB = \sqrt{(4 - 3)^2 + (1 - 3)^2} = \sqrt{1 + 4} = \sqrt{5},$$
$$OC = \sqrt{(2 - 3)^2 + (5 - 3)^2} = \sqrt{1 + 4} = \sqrt{5}.$$
Les trois sommets sont à la même distance $\sqrt{5}$ de $O$ : $O$ est bien le centre du cercle circonscrit. C'est conforme à la propriété : dans un triangle rectangle, le milieu de l'hypoténuse est le centre du cercle circonscrit.

**Étape 3 — Donner le rayon.**
Le rayon est cette distance commune : $R = \sqrt{5}$.

**Question 4 — Donner la valeur exacte de $R^2$.**

**Étape 1 — Élever le rayon au carré.**
$$R^2 = (\sqrt{5})^2 = 5.$$
On contrôle avec le diamètre $BC$ : $BC^2 = (2 - 4)^2 + (5 - 1)^2 = 4 + 16 = 20$, donc $BC = \sqrt{20} = 2\sqrt{5}$ et $R = \frac{BC}{2} = \sqrt{5}$.

> **Conclusion.** On a $R^2 = \boxed{5}$.
`,
  "1re-produit-scalaire-ex15": r`
**Étape 1 — Rappeler l'expression du produit scalaire avec l'angle.**
Pour deux vecteurs non nuls,
$$\vec u \cdot \vec v = \|\vec u\| \times \|\vec v\| \times \cos(\vec u,\vec v).$$

**Étape 2 — Étudier le signe.**
Comme $\vec u$ et $\vec v$ sont non nuls, $\|\vec u\| > 0$ et $\|\vec v\| > 0$. Le signe de $\vec u \cdot \vec v$ est donc celui de $\cos(\vec u,\vec v)$. Ici $\vec u \cdot \vec v = -6 < 0$, donc $\cos(\vec u,\vec v) < 0$.

**Étape 3 — En déduire la nature de l'angle.**
Pour un angle $(\vec u,\vec v)$ appartenant à $[0\,;\,\pi]$, un cosinus strictement négatif correspond à un angle obtus, c'est-à-dire strictement compris entre $\frac{\pi}{2}$ et $\pi$.

**Étape 4 — Éliminer les autres propositions.**
- A : un angle aigu a un cosinus positif, donc un produit scalaire positif.
- B : un angle droit donnerait $\cos(\vec u,\vec v) = 0$, donc $\vec u \cdot \vec v = 0$ et non $-6$.
- D : un angle nul donnerait $\cos(\vec u,\vec v) = 1$, donc un produit scalaire égal à $\|\vec u\| \times \|\vec v\| > 0$.

> **Conclusion.** La bonne réponse est la proposition C : « Il est obtus ».
`,
  "1re-produit-scalaire-ex16": r`
**Étape 1 — Identifier la formule du produit scalaire dans un repère orthonormé.**
Si $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$, alors
$$\vec u \cdot \vec v = xx' + yy'.$$

**Étape 2 — Appliquer aux coordonnées données.**
Ici $x = -3$, $y = 2$, $x' = 4$ et $y' = 5$, donc
$$\vec u \cdot \vec v = (-3) \times 4 + 2 \times 5 = -12 + 10 = -2.$$

**Étape 3 — Contrôle du signe.**
Le produit scalaire est négatif, donc l'angle entre $\vec u$ et $\vec v$ est obtus : c'est cohérent, $\vec u$ pointe vers la gauche et le haut tandis que $\vec v$ pointe vers la droite et le haut, l'écart dépasse $90^\circ$.

> **Conclusion.** Le produit scalaire vaut $\boxed{-2}$.
`,
  "1re-produit-scalaire-ex17": r`
**Étape 1 — Interpréter $\vec u \cdot \vec u$.**
Pour tout vecteur $\vec u$, $\vec u \cdot \vec u = \|\vec u\|^2$. Avec les coordonnées dans un repère orthonormé, $\vec u(x\,;\,y)$ donne $\vec u \cdot \vec u = x^2 + y^2$.

**Étape 2 — Calculer avec les coordonnées.**
Pour $\vec u(4\,;\,-7)$ :
$$\vec u \cdot \vec u = 4 \times 4 + (-7) \times (-7) = 16 + 49 = 65.$$

**Étape 3 — Vérification par la norme.**
$$\|\vec u\| = \sqrt{4^2 + (-7)^2} = \sqrt{16 + 49} = \sqrt{65}, \qquad \|\vec u\|^2 = (\sqrt{65})^2 = 65.$$
On retrouve bien le même résultat.

> **Conclusion.** On a $\vec u \cdot \vec u = \boxed{65}$.
`,
  "1re-produit-scalaire-ex18": r`
**Étape 1 — Utiliser la définition du produit scalaire par l'angle.**
$$\vec u \cdot \vec v = \|\vec u\| \times \|\vec v\| \times \cos(\vec u,\vec v).$$

**Étape 2 — Remplacer par les valeurs.**
Avec $\|\vec u\| = 4$, $\|\vec v\| = 6$ et $(\vec u,\vec v) = \frac{\pi}{3}$ :
$$\vec u \cdot \vec v = 4 \times 6 \times \cos\frac{\pi}{3}.$$

**Étape 3 — Calculer le cosinus.**
$\frac{\pi}{3}$ radians correspond à $60^\circ$, et $\cos\frac{\pi}{3} = \frac12$. Donc
$$\vec u \cdot \vec v = 24 \times \frac12 = 12.$$

**Étape 4 — Éliminer les autres propositions.**
- A : $24$ est le produit $\|\vec u\| \times \|\vec v\|$, obtenu en oubliant le cosinus.
- B : $12\sqrt{3}$ correspondrait à $\cos(\vec u,\vec v) = \frac{\sqrt{3}}{2}$, donc à un angle de $\frac{\pi}{6}$ et non de $\frac{\pi}{3}$.
- D : $6$ ne correspond à aucun calcul correct (il faudrait $\cos(\vec u,\vec v) = \frac14$).

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».
`,
  "1re-produit-scalaire-ex19": r`
**Étape 1 — Rappeler la formule de la norme.**
Dans un repère orthonormé, la norme de $\vec u(x\,;\,y)$ est
$$\|\vec u\| = \sqrt{x^2 + y^2}.$$

**Étape 2 — Appliquer avec les coordonnées de $\vec u$.**
Pour $\vec u(9\,;\,12)$ :
$$\|\vec u\| = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225}.$$

**Étape 3 — Calculer la racine carrée.**
On reconnaît $225 = 15^2$, donc $\|\vec u\| = 15$.

**Étape 4 — Vérification.**
Le triplet $(9\,;\,12\,;\,15)$ est proportionnel au triplet pythagoricien $(3\,;\,4\,;\,5)$ (coefficient $3$) : on a bien $9^2 + 12^2 = 15^2$. De plus, le carré de la norme est le produit scalaire $\vec u \cdot \vec u = 81 + 144 = 225 = 15^2$.

> **Conclusion.** La norme vaut $\boxed{15}$ (soit « quinze »).
`,
  "1re-produit-scalaire-ex20": r`
**Étape 1 — Identifier le centre et le rayon du cercle.**
L'équation $(x - 2)^2 + (y + 1)^2 = 25$ est de la forme $(x - a)^2 + (y - b)^2 = R^2$ avec $a = 2$, $b = -1$ et $R^2 = 25$. Le cercle $\mathcal{C}$ a donc pour centre $\Omega(2\,;\,-1)$ et pour rayon $R = 5$.

**Étape 2 — Tester le point $A(5\,;\,3)$.**
$$(5 - 2)^2 + (3 + 1)^2 = 3^2 + 4^2 = 9 + 16 = 25.$$
L'égalité est vérifiée : $A \in \mathcal{C}$.

**Étape 3 — Tester les autres points.**
- $B(2\,;\,5)$ : $(2 - 2)^2 + (5 + 1)^2 = 0 + 36 = 36 \neq 25$.
- $C(-1\,;\,-3)$ : $(-1 - 2)^2 + (-3 + 1)^2 = (-3)^2 + (-2)^2 = 9 + 4 = 13 \neq 25$.
- $D(6\,;\,1)$ : $(6 - 2)^2 + (1 + 1)^2 = 4^2 + 2^2 = 16 + 4 = 20 \neq 25$.

**Étape 4 — Conclure.**
Seul $A$ vérifie l'équation. On peut aussi dire que $\Omega A = \sqrt{3^2 + 4^2} = 5 = R$, tandis que $\Omega B = 6$, $\Omega C = \sqrt{13}$ et $\Omega D = \sqrt{20}$.

> **Conclusion.** La bonne réponse est la proposition A : « $A(5\,;\,3)$ ».
`,
  "1re-produit-scalaire-ex21": r`
**Étape 1 — Rappeler la condition d'orthogonalité.**
Dans un repère orthonormé, deux vecteurs $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$ sont orthogonaux si et seulement si
$$\vec u \cdot \vec v = xx' + yy' = 0.$$
On calcule donc le produit scalaire pour chacun des cinq couples.

**Étape 2 — Calculer pour chaque proposition.**
- A : $\vec u(2\,;\,3)$ et $\vec v(3\,;\,-2)$ : $2 \times 3 + 3 \times (-2) = 6 - 6 = 0$. Orthogonaux.
- B : $\vec u(1\,;\,-4)$ et $\vec v(4\,;\,1)$ : $1 \times 4 + (-4) \times 1 = 4 - 4 = 0$. Orthogonaux.
- C : $\vec u(3\,;\,5)$ et $\vec v(2\,;\,-1)$ : $3 \times 2 + 5 \times (-1) = 6 - 5 = 1 \neq 0$. Non orthogonaux.
- D : $\vec u(-2\,;\,6)$ et $\vec v(3\,;\,1)$ : $(-2) \times 3 + 6 \times 1 = -6 + 6 = 0$. Orthogonaux.
- E : $\vec u(4\,;\,1)$ et $\vec v(-2\,;\,3)$ : $4 \times (-2) + 1 \times 3 = -8 + 3 = -5 \neq 0$. Non orthogonaux.

**Étape 3 — Conclure.**
Les couples orthogonaux sont ceux des propositions A, B et D ; les propositions C et E sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u(2\,;\,3)$ et $\vec v(3\,;\,-2)$ », la proposition B : « $\vec u(1\,;\,-4)$ et $\vec v(4\,;\,1)$ » et la proposition D : « $\vec u(-2\,;\,6)$ et $\vec v(3\,;\,1)$ ».
`,
  "1re-produit-scalaire-ex22": r`
**Étape 1 — Examiner la proposition A.**
Avec $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$ : $\vec u \cdot \vec v = xx' + yy' = x'x + y'y = \vec v \cdot \vec u$. Le produit scalaire est symétrique : la proposition A est vraie quels que soient $\vec u$ et $\vec v$.

**Étape 2 — Examiner la proposition B.**
En développant avec la bilinéarité :
$$\|\vec u + \vec v\|^2 = (\vec u + \vec v) \cdot (\vec u + \vec v) = \vec u \cdot \vec u + \vec u \cdot \vec v + \vec v \cdot \vec u + \vec v \cdot \vec v = \|\vec u\|^2 + 2\,\vec u \cdot \vec v + \|\vec v\|^2.$$
La proposition B est vraie.

**Étape 3 — Examiner les propositions C et D (fausses).**
- C : on a $\vec u \cdot \vec v = \|\vec u\| \times \|\vec v\| \times \cos(\vec u,\vec v)$, et le cosinus n'est pas toujours égal à $1$. Contre-exemple : $\vec u(1\,;\,0)$ et $\vec v(0\,;\,1)$ donnent $\vec u \cdot \vec v = 0$, alors que $\|\vec u\| \times \|\vec v\| = 1 \times 1 = 1$.
- D : avec le même contre-exemple, $\|\vec u + \vec v\| = \|(1\,;\,1)\| = \sqrt{2}$, alors que $\|\vec u\| + \|\vec v\| = 1 + 1 = 2$. L'égalité n'a lieu que si $\vec u$ et $\vec v$ sont colinéaires de même sens.

**Étape 4 — Examiner la proposition E.**
Par distributivité (linéarité) du produit scalaire par rapport à l'addition :
$$\vec u \cdot (\vec v + \vec w) = \vec u \cdot \vec v + \vec u \cdot \vec w.$$
La proposition E est vraie.

**Étape 5 — Conclure.**
Les égalités toujours vraies sont donc les propositions A, B et E.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\vec u \cdot \vec v = \vec v \cdot \vec u$ », la proposition B : « $\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2$ » et la proposition E : « $\vec u \cdot (\vec v + \vec w) = \vec u\cdot\vec v + \vec u\cdot\vec w$ ».
`,
  "1re-produit-scalaire-ex23": r`
**Étape 1 — Écrire la formule du produit scalaire en coordonnées.**
Dans un repère orthonormé, pour $\vec u(x\,;\,y)$ et $\vec v(x'\,;\,y')$ :
$$\vec u \cdot \vec v = x x' + y y'.$$
Ici $\vec u(x\,;\,2)$ et $\vec v(3\,;\,x - 1)$, donc $x' = 3$ et $y' = x - 1$.

**Étape 2 — Remplacer et développer.**
$$\vec u \cdot \vec v = x \times 3 + 2 \times (x - 1) = 3x + 2x - 2 = 5x - 2.$$

**Étape 3 — Vérification.**
Test avec $x = 0$ : $\vec u(0\,;\,2)$, $\vec v(3\,;\,-1)$ et $\vec u \cdot \vec v = 0 \times 3 + 2 \times (-1) = -2$, ce que donne aussi $5 \times 0 - 2 = -2$. Test avec $x = 1$ : $\vec u(1\,;\,2)$, $\vec v(3\,;\,0)$ et $\vec u \cdot \vec v = 3$, ce que donne $5 \times 1 - 2 = 3$. La formule est validée.

> **Conclusion.** On a $\vec u \cdot \vec v = \boxed{5x - 2}$.
`,
  "1re-produit-scalaire-ex24": r`
**Étape 1 — Calculer le produit scalaire.**
$$\vec u \cdot \vec v = 1 \times 2 + 3 \times 1 = 2 + 3 = 5.$$

**Étape 2 — Calculer les normes.**
$$\|\vec u\| = \sqrt{1^2 + 3^2} = \sqrt{10}, \qquad \|\vec v\| = \sqrt{2^2 + 1^2} = \sqrt{5}.$$

**Étape 3 — Calculer le cosinus de l'angle.**
$$\cos(\vec u,\vec v) = \frac{\vec u \cdot \vec v}{\|\vec u\| \times \|\vec v\|} = \frac{5}{\sqrt{10} \times \sqrt{5}} = \frac{5}{\sqrt{50}}.$$
Or $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$, donc
$$\cos(\vec u,\vec v) = \frac{5}{5\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}.$$

**Étape 4 — Déterminer l'angle.**
L'angle géométrique $(\vec u,\vec v)$ appartient à $[0\,;\,\pi]$. Le seul angle de cet intervalle dont le cosinus vaut $\frac{\sqrt{2}}{2}$ est $\frac{\pi}{4}$, soit $45^\circ$.

> **Conclusion.** La mesure de l'angle est $\boxed{45}$ degrés.
`,
  "1re-produit-scalaire-ex25": r`
**Étape 1 — Énoncer le théorème de la médiane.**
Dans un triangle $ABC$ de médiane $[AI]$ (où $I$ est le milieu de $[BC]$), le théorème de la médiane donne
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
On le retrouve en écrivant $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$ et $\overrightarrow{AC} = \overrightarrow{AI} + \overrightarrow{IC}$ avec $\overrightarrow{IC} = -\overrightarrow{IB}$, puis en développant les carrés : les termes croisés s'annulent.

**Étape 2 — Remplacer par les données.**
Avec $AB = 6$, $AC = 4$ et $BC = 8$ :
$$6^2 + 4^2 = 2AI^2 + \frac{8^2}{2}, \qquad\text{soit}\qquad 36 + 16 = 2AI^2 + \frac{64}{2} = 2AI^2 + 32.$$

**Étape 3 — Résoudre.**
$$52 = 2AI^2 + 32 \iff 2AI^2 = 52 - 32 = 20 \iff AI^2 = 10.$$

**Étape 4 — Contrôle.**
On a $AI = \sqrt{10} \approx 3{,}16$. Le triangle est obtus en $A$ car $AB^2 + AC^2 = 52 < 64 = BC^2$, et la médiane issue de $A$ est bien plus courte que les côtés adjacents ($6$ et $4$), ce qui est cohérent.

> **Conclusion.** On a $AI^2 = \boxed{10}$.
`,
  "1re-produit-scalaire-ex26": r`
**Étape 1 — Regrouper les termes en $x$ et en $y$.**
L'équation du cercle est
$$x^2 - 6x + y^2 + 4y - 3 = 0.$$

**Étape 2 — Faire apparaître la forme canonique.**
On reconnaît le début d'un carré parfait :
$$x^2 - 6x = (x - 3)^2 - 9, \qquad y^2 + 4y = (y + 2)^2 - 4.$$
En effet, $(x - 3)^2 = x^2 - 6x + 9$ et $(y + 2)^2 = y^2 + 4y + 4$.

**Étape 3 — Réécrire l'équation.**
$$(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0 \iff (x - 3)^2 + (y + 2)^2 = 16.$$

**Étape 4 — Identifier le centre et le rayon.**
Cette équation est de la forme $(x - a)^2 + (y - b)^2 = R^2$ avec $a = 3$, $b = -2$ et $R^2 = 16$. Le centre est $\Omega(3\,;\,-2)$ et le rayon est $R = \sqrt{16} = 4$.

**Étape 5 — Éliminer les autres propositions.**
- B et D proposent le centre $(-3\,;\,2)$ : dans $(x - a)^2 + (y - b)^2$, les coordonnées du centre sont les nombres retranchés à $x$ et à $y$, donc $a = 3$ et $b = -2$ (et non leurs opposés).
- C donne le bon centre mais prend $16$ pour le rayon : $16 = R^2$ est le carré du rayon, pas le rayon lui-même.

> **Conclusion.** La bonne réponse est la proposition A : « Centre $(3\,;\,-2)$, rayon $4$ ».
`,
  "1re-produit-scalaire-ex27": r`
**Étape 1 — Énoncer le théorème d'Al-Kashi.**
Dans le triangle $ABC$, avec l'angle $\widehat{BAC}$ compris entre $[AB]$ et $[AC]$ :
$$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC}.$$

**Étape 2 — Calculer le cosinus de l'angle obtus.**
$120^\circ = 180^\circ - 60^\circ$, donc
$$\cos 120^\circ = -\cos 60^\circ = -\frac12.$$

**Étape 3 — Remplacer et calculer.**
$$BC^2 = 7^2 + 5^2 - 2 \times 7 \times 5 \times \left(-\frac12\right) = 49 + 25 + 35 = 109.$$
Le signe « moins » devant le cosinus devient « plus » puisque $\cos 120^\circ$ est négatif.

**Étape 4 — Contrôle.**
Comme l'angle en $A$ est obtus, le côté opposé $[BC]$ doit être le plus long : $BC = \sqrt{109} \approx 10{,}44$, ce qui est bien supérieur à $AB = 7$ et $AC = 5$. De plus, $AB^2 + AC^2 = 74 < 109 = BC^2$ confirme que le triangle est obtus en $A$.

> **Conclusion.** On a $BC^2 = \boxed{109}$.
`,
  "1re-produit-scalaire-ex28": r`
**Étape 1 — Introduire le milieu $I$ de $[AB]$.**
Ses coordonnées sont
$$I\left(\frac{2 + 6}{2}\,;\,\frac{1 + 3}{2}\right) = (4\,;\,2).$$

**Étape 2 — Décomposer les vecteurs.**
$$\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}, \qquad \overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB},$$
avec $\overrightarrow{IB} = -\overrightarrow{IA}$ puisque $I$ est le milieu de $[AB]$.

**Étape 3 — Développer le produit scalaire.**
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = \left(\overrightarrow{MI} + \overrightarrow{IA}\right) \cdot \left(\overrightarrow{MI} - \overrightarrow{IA}\right) = \|\overrightarrow{MI}\|^2 - \|\overrightarrow{IA}\|^2 = MI^2 - IA^2.$$

**Étape 4 — Calculer $IA^2$.**
$$\overrightarrow{AB} = (6 - 2\,;\,3 - 1) = (4\,;\,2), \qquad AB^2 = 4^2 + 2^2 = 20.$$
Comme $I$ est le milieu de $[AB]$, $IA = \frac{AB}{2}$, donc $IA^2 = \frac{AB^2}{4} = \frac{20}{4} = 5$.

**Étape 5 — Résoudre et reconnaître le cercle.**
L'équation devient $MI^2 - 5 = 3$, soit $MI^2 = 8$. L'ensemble cherché est le cercle de centre $I(4\,;\,2)$ et de rayon $\sqrt{8} = 2\sqrt{2}$. Le carré de son rayon vaut donc $8$.

> **Conclusion.** Le carré du rayon de ce cercle est $\boxed{8}$.
`,
  "1re-produit-scalaire-ex29": r`
**Étape 1 — Calculer les coordonnées des vecteurs partant de $A$.**
$$\overrightarrow{AB} = (5 - 1\,;\,2 - 1) = (4\,;\,1), \qquad \overrightarrow{AC} = (0 - 1\,;\,5 - 1) = (-1\,;\,4).$$

**Étape 2 — Calculer leur produit scalaire.**
$$\overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times (-1) + 1 \times 4 = -4 + 4 = 0.$$
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux : les droites $(AB)$ et $(AC)$ sont perpendiculaires en $A$. Le triangle $ABC$ est donc rectangle en $A$.

**Étape 3 — Comparer les longueurs des côtés de l'angle droit.**
$$AB^2 = 4^2 + 1^2 = 17, \qquad AC^2 = (-1)^2 + 4^2 = 17.$$
Donc $AB = AC = \sqrt{17}$ : le triangle est aussi isocèle en $A$.

**Étape 4 — Vérification avec l'hypoténuse.**
$$BC^2 = (0 - 5)^2 + (5 - 2)^2 = 25 + 9 = 34 = 17 + 17 = AB^2 + AC^2.$$
Le théorème de Pythagore est bien vérifié, ce qui confirme l'angle droit en $A$.

**Étape 5 — Conclure.**
Le triangle $ABC$ est rectangle et isocèle en $A$ : on répond « rectangle isocèle en A », ce qui contient aussi « rectangle en A ».

> **Conclusion.** Le triangle $ABC$ est un triangle rectangle isocèle en $A$ : la réponse est « rectangle isocèle en A ».
`,
};
