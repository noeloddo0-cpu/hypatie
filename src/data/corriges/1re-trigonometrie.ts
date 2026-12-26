const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-trigonometrie` (Trigonométrie).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-trigonometrie-ex1": r`
**Étape 1 — Se ramener à un angle de référence.**
On reconnaît que $\frac{2\pi}{3}$ est le symétrique de $\frac{\pi}{3}$ par rapport à l'axe des ordonnées :
$$\frac{2\pi}{3} = \pi - \frac{\pi}{3}.$$
Les points associés à $x$ et à $\pi - x$ ont la même ordonnée, donc la fonction sinus est invariante par cette symétrie :
$$\sin(\pi - x) = \sin x.$$

**Étape 2 — Utiliser la valeur remarquable de $\frac{\pi}{3}$.**
Avec $x = \frac{\pi}{3}$, on obtient :
$$\sin\left(\frac{2\pi}{3}\right) = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt3}{2}.$$
On vérifie la cohérence : $\frac{2\pi}{3} \in \left]\frac{\pi}{2}\,;\,\pi\right[$, donc le point associé est dans le deuxième quadrant ; son ordonnée y est positive, ce qui correspond bien à $\frac{\sqrt3}{2} > 0$.

**Étape 3 — Éliminer les propositions fausses.**
- La proposition B, $-\frac{\sqrt3}{2}$, est la valeur de $\sin\left(\frac{4\pi}{3}\right)$ ou de $\sin\left(-\frac{\pi}{3}\right)$ : le signe est faux ici.
- La proposition C, $\frac12$, est la valeur de $\sin\left(\frac{\pi}{6}\right)$ (et de $\sin\left(\frac{5\pi}{6}\right)$), pas de $\sin\left(\frac{2\pi}{3}\right)$.
- La proposition D, $-\frac12$, correspond par exemple à $\sin\left(\frac{7\pi}{6}\right)$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt3}{2}$ ».
`,
  "1re-trigonometrie-ex2": r`
**Étape 1 — Rappeler la proportionnalité entre degrés et radians.**
Un tour complet vaut $360^\circ$, soit $2\pi$ radians. Un angle plat vaut $180^\circ$, soit $\pi$ radians. La correspondance est donc :
$$\text{mesure en radians} = \text{mesure en degrés} \times \frac{\pi}{180}.$$

**Étape 2 — Appliquer la formule à $150^\circ$.**
$$150^\circ = 150 \times \frac{\pi}{180} = \frac{150\pi}{180} \text{ rad}.$$

**Étape 3 — Simplifier la fraction.**
Le numérateur et le dénominateur sont divisibles par $30$ :
$$\frac{150}{180} = \frac{150 \div 30}{180 \div 30} = \frac{5}{6}.$$
On pouvait aussi remarquer directement que $150 = \frac{5}{6} \times 180$. Ainsi
$$150^\circ = \frac{5\pi}{6} \text{ radians}.$$

**Étape 4 — Vérification.**
$\frac{5}{6} \times 180 = 150$, donc la conversion redonne bien $150^\circ$. Par ailleurs $\frac{5\pi}{6} \approx 2{,}618$ rad et $\frac{5\pi}{6} < \pi \approx 3{,}142$ : $150^\circ$ est un angle obtus inférieur à $180^\circ$, ce qui est cohérent.

> **Conclusion.** $150^\circ$ correspond à $\boxed{\frac{5\pi}{6}}$ radians, à saisir sous la forme [code]5*pi/6[/code].
`,
  "1re-trigonometrie-ex3": r`
**Étape 1 — Utiliser la formule fondamentale.**
Pour tout réel $x$, $\cos^2 x + \sin^2 x = 1$. Donc
$$\cos^2 x = 1 - \sin^2 x = 1 - \left(\frac35\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}.$$

**Étape 2 — En déduire les valeurs possibles de $\cos x$.**
Les deux nombres dont le carré vaut $\frac{16}{25}$ sont $\frac45$ et $-\frac45$ :
$$\cos x = \frac45 \quad\text{ou}\quad \cos x = -\frac45.$$

**Étape 3 — Choisir le signe grâce à l'intervalle.**
On sait que $x \in \left[\frac{\pi}{2}\,;\,\pi\right[$. De plus, $\sin\frac{\pi}{2} = 1 \neq \frac35$, donc $x \neq \frac{\pi}{2}$ et en réalité $x \in \left]\frac{\pi}{2}\,;\,\pi\right[$. Le point associé est alors strictement dans le deuxième quadrant : son abscisse est strictement négative, donc $\cos x < 0$. La seule possibilité est donc
$$\cos x = -\frac45.$$

**Étape 4 — Éliminer les propositions fausses.**
- A : $\frac45$ est positif, donc impossible dans le deuxième quadrant.
- C : $\frac45$ ou $-\frac45$ oublie la contrainte de l'intervalle ; le signe n'est pas indéterminé ici, il est imposé par la position de $x$.
- D : $-\frac34$ ne vérifie pas $\cos^2 x = \frac{16}{25}$, car $\left(-\frac34\right)^2 = \frac{9}{16} \neq \frac{16}{25}$.

On vérifie enfin : $\left(-\frac45\right)^2 + \left(\frac35\right)^2 = \frac{16}{25} + \frac{9}{25} = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac45$ ».
`,
  "1re-trigonometrie-ex4": r`
**Étape 1 — Reconnaître un angle associé.**
On remarque que $\frac{5\pi}{6}$ est le symétrique de $\frac{\pi}{6}$ par rapport à l'axe des ordonnées :
$$\frac{5\pi}{6} = \pi - \frac{\pi}{6}.$$
Or, pour tout réel $x$, $\cos(\pi - x) = -\cos x$ : les points associés à $x$ et à $\pi - x$ ont des abscisses opposées.

**Étape 2 — Calculer.**
Avec $x = \frac{\pi}{6}$ :
$$\cos\left(\frac{5\pi}{6}\right) = \cos\left(\pi - \frac{\pi}{6}\right) = -\cos\left(\frac{\pi}{6}\right) = -\frac{\sqrt3}{2}.$$

**Étape 3 — Contrôler le signe.**
$\frac{5\pi}{6} \in \left]\frac{\pi}{2}\,;\,\pi\right[$ : le point est dans le deuxième quadrant, où l'abscisse est négative. Le résultat $-\frac{\sqrt3}{2} \approx -0{,}866$ est cohérent.

**Étape 4 — Éliminer les propositions fausses.**
- A : $+\frac{\sqrt3}{2}$ est $\cos\left(\frac{\pi}{6}\right)$, pas $\cos\left(\frac{5\pi}{6}\right)$ : erreur de signe.
- C : $\frac12$ est $\sin\left(\frac{5\pi}{6}\right)$ ou $\cos\left(\frac{\pi}{3}\right)$.
- D : $-\frac12$ est $\cos\left(\frac{2\pi}{3}\right)$ ou $\sin\left(\frac{7\pi}{6}\right)$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{\sqrt3}{2}$ ».
`,
  "1re-trigonometrie-ex5": r`
**Étape 1 — Résoudre l'équation de référence $\sin x = \frac12$.**
Sur le cercle trigonométrique, les points d'ordonnée $\frac12$ sont les deux points symétriques par rapport à l'axe des ordonnées. Le premier correspond à l'angle dont le sinus vaut $\frac12$, à savoir $\frac{\pi}{6}$ (soit $30^\circ$). Le second est son image par la symétrie $\pi - x$, donc d'abscisse curviligne :
$$\pi - \frac{\pi}{6} = \frac{5\pi}{6}.$$
Les solutions générales sont donc $x = \frac{\pi}{6} + 2k\pi$ ou $x = \frac{5\pi}{6} + 2k\pi$, avec $k \in \mathbb{Z}$.

**Étape 2 — Restreindre à l'intervalle $[0\,;\,2\pi]$.**
- Pour $k = 0$ : $x = \frac{\pi}{6}$ et $x = \frac{5\pi}{6}$ appartiennent à $[0\,;\,2\pi]$.
- Pour $k \ge 1$ ou $k \le -1$, les valeurs obtenues sortent de l'intervalle : par exemple $\frac{\pi}{6} + 2\pi = \frac{13\pi}{6} > 2\pi$ et $\frac{5\pi}{6} - 2\pi = -\frac{7\pi}{6} < 0$.

**Étape 3 — Compter et vérifier.**
Il y a donc exactement $2$ solutions : $\frac{\pi}{6}$ et $\frac{5\pi}{6}$. On contrôle que $\sin\frac{\pi}{6} = \frac12$ et $\sin\frac{5\pi}{6} = \sin\left(\pi - \frac{\pi}{6}\right) = \frac12$. Les bords $0$ et $2\pi$, où le sinus vaut $0$, ne sont pas solutions.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions dans $[0\,;\,2\pi]$.
`,
  "1re-trigonometrie-ex6": r`
**Étape 1 — Écrire la formule d'addition.**
Pour tous réels $a$ et $b$ :
$$\cos(a+b) = \cos a\cos b - \sin a\sin b.$$
On applique cette formule avec $a = \frac{\pi}{3}$ et $b = \frac{\pi}{4}$, puisque $\frac{7\pi}{12} = \frac{\pi}{3} + \frac{\pi}{4}$.

**Étape 2 — Remplacer par les valeurs remarquables.**
On a $\cos\frac{\pi}{3} = \frac12$, $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, $\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$ et $\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$. Donc
$$\cos\left(\frac{7\pi}{12}\right) = \frac12 \times \frac{\sqrt2}{2} - \frac{\sqrt3}{2} \times \frac{\sqrt2}{2} = \frac{\sqrt2}{4} - \frac{\sqrt6}{4} = \frac{\sqrt2 - \sqrt6}{4}.$$

**Étape 3 — Contrôler le signe et éliminer les distracteurs.**
L'angle $\frac{7\pi}{12}$ est compris entre $\frac{\pi}{2}$ et $\pi$ : son cosinus doit être négatif. Or $\sqrt2 < \sqrt6$, donc $\frac{\sqrt2 - \sqrt6}{4} < 0$, ce qui est cohérent.
- B : $\frac{\sqrt6 + \sqrt2}{4} = \cos\frac{\pi}{12} > 0$, de signe faux.
- C : $\frac{\sqrt6 - \sqrt2}{4} = \sin\frac{\pi}{12} > 0$, c'est l'opposé de la bonne valeur.
- D : $-\frac{\sqrt2 + \sqrt6}{4} = -\cos\frac{\pi}{12}$, le signe est bon mais la valeur est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt2 - \sqrt6}{4}$ ».
`,
  "1re-trigonometrie-ex7": r`
**Étape 1 — Convertir en degrés pour reconnaître l'angle.**
On sait que $\pi$ radians correspondent à $180^\circ$. Donc
$$\frac{\pi}{3} \text{ rad} = \frac{180^\circ}{3} = 60^\circ.$$

**Étape 2 — Donner la valeur exacte du cosinus.**
Dans un triangle équilatéral de côté $1$, la hauteur issue d'un sommet mesure $\frac{\sqrt3}{2}$ et coupe la base en son milieu : elle partage le triangle en deux triangles rectangles dont l'angle au sommet vaut $30^\circ$ et l'angle à la base $60^\circ$. Le côté adjacent à l'angle de $60^\circ$ mesure $\frac12$, l'hypoténuse mesure $1$, donc
$$\cos 60^\circ = \frac{\text{côté adjacent}}{\text{hypoténuse}} = \frac12.$$
Ainsi $\cos\frac{\pi}{3} = \frac12$.

**Étape 3 — Passer à l'écriture décimale.**
$$\frac12 = 0{,}5.$$
On retrouve bien la valeur $\cos\frac{\pi}{3} = 0{,}5$, qui est aussi le sinus de $\frac{\pi}{6}$.

> **Conclusion.** La valeur exacte de $\cos\frac{\pi}{3}$ est $\frac12$, soit $\boxed{0{,}5}$.
`,
  "1re-trigonometrie-ex8": r`
**Étape 1 — Isoler $\sin^2 x$ avec la formule fondamentale.**
Pour tout réel $x$, $\cos^2 x + \sin^2 x = 1$. Donc
$$\sin^2 x = 1 - \cos^2 x = 1 - \left(\frac35\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}.$$

**Étape 2 — Trouver les valeurs possibles de $\sin x$.**
Les deux réels dont le carré vaut $\frac{16}{25}$ sont $\frac45$ et $-\frac45$, donc
$$\sin x = \frac45 \quad\text{ou}\quad \sin x = -\frac45.$$

**Étape 3 — Déterminer le signe sur l'intervalle donné.**
On sait que $x \in \left]0\,;\,\frac{\pi}{2}\right[$. Le point associé au réel $x$ est alors strictement dans le premier quadrant du cercle trigonométrique : son abscisse et son ordonnée sont strictement positives. En particulier $\sin x > 0$. On élimine donc $-\frac45$ et il reste
$$\sin x = \frac45.$$

**Étape 4 — Vérification.**
$$\left(\frac35\right)^2 + \left(\frac45\right)^2 = \frac{9}{25} + \frac{16}{25} = \frac{25}{25} = 1.$$
L'égalité fondamentale est satisfaite et $\sin x = \frac45 > 0$ est bien compatible avec $x \in \left]0\,;\,\frac{\pi}{2}\right[$.

> **Conclusion.** On a $\sin x = \frac45$, soit la valeur décimale $\boxed{0{,}8}$.
`,
  "1re-trigonometrie-ex9": r`
**Étape 1 — Faire apparaître un angle associé.**
On coupe $\frac{5\pi}{6}$ en utilisant l'angle de référence $\frac{\pi}{6}$ :
$$\frac{5\pi}{6} = \frac{6\pi}{6} - \frac{\pi}{6} = \pi - \frac{\pi}{6}.$$

**Étape 2 — Appliquer la formule $\sin(\pi - x) = \sin x$.**
Les points associés à $x$ et à $\pi - x$ sont symétriques par rapport à l'axe des ordonnées : ils ont la même ordonnée, donc le même sinus. Avec $x = \frac{\pi}{6}$ :
$$\sin\left(\frac{5\pi}{6}\right) = \sin\left(\pi - \frac{\pi}{6}\right) = \sin\left(\frac{\pi}{6}\right) = \frac12.$$

**Étape 3 — Contrôler et éliminer les propositions fausses.**
L'angle $\frac{5\pi}{6}$ appartient à $\left]\frac{\pi}{2}\,;\,\pi\right[$ : son sinus est positif, ce qui exclut C et D.
- A : $\frac12$ est cohérent et correspond à $\sin\frac{\pi}{6}$.
- B : $\frac{\sqrt3}{2}$ est $\sin\frac{\pi}{3}$ ou $\sin\frac{2\pi}{3}$, pas $\sin\frac{5\pi}{6}$.
- C : $-\frac12$ est $\sin\left(-\frac{\pi}{6}\right)$ ou $\sin\frac{7\pi}{6}$.
- D : $-\frac{\sqrt3}{2}$ est $\sin\frac{4\pi}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac12$ ».
`,
  "1re-trigonometrie-ex10": r`
**Étape 1 — Poser le changement de variable.**
L'équation $2\sin^2 x - 3\sin x + 1 = 0$ est du second degré en $\sin x$. On pose $t = \sin x$. Elle devient
$$2t^2 - 3t + 1 = 0.$$
On reconnaît une factorisation : $2t^2 - 3t + 1 = (2t - 1)(t - 1)$. En effet, en développant, $(2t-1)(t-1) = 2t^2 - 2t - t + 1 = 2t^2 - 3t + 1$.

**Étape 2 — Résoudre en $t$.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$2t - 1 = 0 \quad\text{ou}\quad t - 1 = 0,$$
soit $t = \frac12$ ou $t = 1$. Les deux valeurs sont dans $[-1\,;\,1]$, donc sont compatibles avec $t = \sin x$.

**Étape 3 — Revenir à $x$ et résoudre $\sin x = \frac12$.**
Sur $[0\,;\,2\pi[$, $\sin x = \frac12$ donne deux solutions : $x = \frac{\pi}{6}$ et $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.

**Étape 4 — Résoudre $\sin x = 1$ et conclure.**
Sur $[0\,;\,2\pi[$, le sinus vaut $1$ uniquement en $x = \frac{\pi}{2}$ (au sommet du cercle trigonométrique). Au total, l'ensemble des solutions est
$$S = \left\{\frac{\pi}{6}\,;\,\frac{\pi}{2}\,;\,\frac{5\pi}{6}\right\},$$
qui contient $3$ éléments deux à deux distincts.

> **Conclusion.** L'équation admet $\boxed{3}$ solutions dans $[0\,;\,2\pi[$.
`,
  "1re-trigonometrie-ex11": r`
**Étape 1 — Transformer le premier terme.**
Pour tout réel $x$, $\cos\left(\frac{\pi}{2} + x\right) = -\sin x$. On le voit sur le cercle trigonométrique : le point associé à $\frac{\pi}{2} + x$ s'obtient en faisant tourner le point associé à $x$ d'un quart de tour, et son abscisse est l'opposé de l'ordonnée du point de départ. On peut aussi appliquer la formule d'addition :
$$\cos\left(\frac{\pi}{2} + x\right) = \cos\frac{\pi}{2}\cos x - \sin\frac{\pi}{2}\sin x = 0 \times \cos x - 1 \times \sin x = -\sin x.$$

**Étape 2 — Transformer le second terme.**
De même, $\sin(\pi - x) = \sin x$ : les points associés à $x$ et à $\pi - x$ sont symétriques par rapport à l'axe des ordonnées et ont donc la même ordonnée.

**Étape 3 — Additionner et simplifier.**
En remplaçant dans l'expression :
$$\cos\left(\frac{\pi}{2} + x\right) + \sin(\pi - x) = -\sin x + \sin x = 0.$$
Les deux termes s'annulent pour tout réel $x$.

**Étape 4 — Vérification sur des exemples.**
Pour $x = 0$ : $\cos\frac{\pi}{2} + \sin\pi = 0 + 0 = 0$. Pour $x = \frac{\pi}{2}$ : $\cos\pi + \sin\frac{\pi}{2} = -1 + 1 = 0$. Pour $x = \frac{\pi}{4}$ : $\cos\frac{3\pi}{4} + \sin\frac{3\pi}{4} = -\frac{\sqrt2}{2} + \frac{\sqrt2}{2} = 0$. La simplification est cohérente.

> **Conclusion.** Pour tout réel $x$, $\cos\left(\frac{\pi}{2} + x\right) + \sin(\pi - x) = \boxed{0}$.
`,
  "1re-trigonometrie-ex12": r`
**Étape 1 — Énoncer la formule d'Al-Kashi.**
Dans un triangle $ABC$, le carré du côté opposé à l'angle $\widehat{A}$ vaut
$$BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC}.$$
Ici $AB = 5$, $AC = 7$ et $\widehat{BAC} = \frac{\pi}{3}$.

**Étape 2 — Calculer les carrés et le cosinus.**
$$AB^2 = 5^2 = 25, \qquad AC^2 = 7^2 = 49, \qquad \cos\frac{\pi}{3} = \frac12.$$

**Étape 3 — Remplacer et calculer $BC^2$.**
$$BC^2 = 25 + 49 - 2 \times 5 \times 7 \times \frac12 = 74 - 70 \times \frac12 = 74 - 35 = 39.$$

**Étape 4 — Vérification de cohérence.**
On a $BC = \sqrt{39} \approx 6{,}24$. Le triangle est bien constructible : le côté le plus long, $AC = 7$, est inférieur à $AB + BC \approx 11{,}24$. De plus, $BC^2 = 39 < AB^2 + AC^2 = 74$, ce qui correspond à un angle $\widehat{BAC}$ aigu ($\frac{\pi}{3} = 60^\circ < 90^\circ$) : avec un angle aigu, le terme soustrait dans la formule d'Al-Kashi est bien positif.

> **Conclusion.** On obtient $BC^2 = \boxed{39}$.
`,
  "1re-trigonometrie-ex13": r`
**Question 1 — Résoudre l'équation $2X^2 - 3X + 1 = 0$.**

**Étape 1 — Calculer le discriminant.**
Pour $2X^2 - 3X + 1 = 0$, on a $a = 2$, $b = -3$ et $c = 1$.
$$\Delta = b^2 - 4ac = (-3)^2 - 4 \times 2 \times 1 = 9 - 8 = 1.$$

**Étape 2 — Calculer les deux racines.**
Comme $\Delta = 1 > 0$, il y a deux solutions réelles :
$$X_1 = \frac{-b - \sqrt{\Delta}}{2a} = \frac{3 - 1}{4} = \frac{2}{4} = \frac12, \qquad X_2 = \frac{-b + \sqrt{\Delta}}{2a} = \frac{3 + 1}{4} = \frac{4}{4} = 1.$$
Ainsi $2X^2 - 3X + 1 = 2\left(X - \frac12\right)(X - 1)$, ce que l'on vérifie en développant.

**Question 2 — En déduire les équations en $\sin x$.**

**Étape 1 — Remplacer $X$ par $\sin x$.**
L'équation initiale s'écrit $2(\sin x)^2 - 3\sin x + 1 = 0$, c'est-à-dire $2X^2 - 3X + 1 = 0$ avec $X = \sin x$.

**Étape 2 — Utiliser la factorisation.**
D'après la question 1 :
$$2(\sin x)^2 - 3\sin x + 1 = 2\left(\sin x - \frac12\right)(\sin x - 1).$$
Un produit est nul si et seulement si l'un de ses facteurs est nul (le facteur $2$ ne s'annule jamais), donc
$$2\sin^2 x - 3\sin x + 1 = 0 \iff \sin x = \frac12 \quad\text{ou}\quad \sin x = 1.$$

**Question 3 — Résoudre dans $[0\,;\,2\pi[$ et donner l'ensemble $S$.**

**Étape 1 — Résoudre $\sin x = \frac12$.**
Dans $[0\,;\,2\pi[$, les points du cercle d'ordonnée $\frac12$ correspondent à $x = \frac{\pi}{6}$ et à son symétrique $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.

**Étape 2 — Résoudre $\sin x = 1$.**
Le seul point du cercle d'ordonnée $1$ est le sommet $(0\,;\,1)$, associé à $x = \frac{\pi}{2}$. Il n'y a pas d'autre solution dans $[0\,;\,2\pi[$ (notamment pas $x = \frac{\pi}{2} + 2\pi$, hors intervalle).

**Étape 3 — Rassembler les solutions.**
Les trois valeurs $\frac{\pi}{6}$, $\frac{\pi}{2}$ et $\frac{5\pi}{6}$ sont distinctes et appartiennent à $[0\,;\,2\pi[$, donc
$$S = \left\{\frac{\pi}{6}\,;\,\frac{\pi}{2}\,;\,\frac{5\pi}{6}\right\}.$$

**Question 4 — Calculer la somme des éléments de $S$ divisée par $\pi$.**

**Étape 1 — Additionner les éléments de $S$.**
$$\frac{\pi}{6} + \frac{\pi}{2} + \frac{5\pi}{6} = \frac{\pi}{6} + \frac{3\pi}{6} + \frac{5\pi}{6} = \frac{9\pi}{6} = \frac{3\pi}{2}.$$

**Étape 2 — Diviser par $\pi$ et donner la valeur décimale.**
$$\frac{1}{\pi} \times \frac{3\pi}{2} = \frac32 = 1{,}5.$$

> **Conclusion.** La somme des solutions divisée par $\pi$ vaut $\boxed{1{,}5}$.
`,
  "1re-trigonometrie-ex14": r`
**Question 1 — Justifier que $\sin x = \frac45$.**

**Étape 1 — Utiliser la formule fondamentale.**
Pour tout réel $x$, $\cos^2 x + \sin^2 x = 1$, donc
$$\sin^2 x = 1 - \cos^2 x = 1 - \left(\frac35\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}.$$

**Étape 2 — Choisir le signe.**
On sait que $x \in [0\,;\,\pi]$. Sur cet intervalle, $\sin x \ge 0$. De plus, $\cos x = \frac35 > 0$ impose même $x \in \left[0\,;\,\frac{\pi}{2}\right[$, où $\sin x > 0$. Ainsi $\sin x = \sqrt{\frac{16}{25}} = \frac45$.

**Question 2 — Calculer $\cos(2x)$ et $\sin(2x)$.**

**Étape 1 — Appliquer la formule de duplication pour le cosinus.**
$$\cos(2x) = 2\cos^2 x - 1 = 2 \times \left(\frac35\right)^2 - 1 = 2 \times \frac{9}{25} - 1 = \frac{18}{25} - \frac{25}{25} = -\frac{7}{25}.$$

**Étape 2 — Appliquer la formule de duplication pour le sinus.**
$$\sin(2x) = 2\sin x\cos x = 2 \times \frac45 \times \frac35 = \frac{24}{25}.$$

**Question 3 — Établir l'expression de $\sin(3x)$ et calculer sa valeur exacte.**

**Étape 1 — Développer $\sin(2x + x)$.**
Avec la formule $\sin(a+b) = \sin a\cos b + \cos a\sin b$ et $a = 2x$, $b = x$ :
$$\sin(3x) = \sin(2x + x) = \sin(2x)\cos x + \cos(2x)\sin x.$$

**Étape 2 — Remplacer par les valeurs exactes.**
$$\sin(3x) = \frac{24}{25} \times \frac35 + \left(-\frac{7}{25}\right) \times \frac45 = \frac{72}{125} - \frac{28}{125} = \frac{44}{125}.$$

**Question 4 — Donner la valeur décimale de $\sin(3x)$.**

**Étape 1 — Effectuer la division.**
$$\frac{44}{125} = \frac{44 \times 8}{125 \times 8} = \frac{352}{1000} = 0{,}352.$$
On peut vérifier l'ordre de grandeur : $\cos x = 0{,}6$ donne $x \approx 53{,}13^\circ$, donc $3x \approx 159{,}39^\circ$ et $\sin(3x) \approx \sin 20{,}61^\circ \approx 0{,}352$, ce qui est cohérent.

> **Conclusion.** La valeur décimale de $\sin(3x)$ est $\boxed{0{,}352}$.
`,
  "1re-trigonometrie-ex15": r`
**Étape 1 — Situer $\frac{4\pi}{5}$ par rapport aux angles repères.**
Les angles repères du cercle trigonométrique sont $0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$ et $2\pi$. Mettons tout au même dénominateur $10$ :
$$\frac{\pi}{2} = \frac{5\pi}{10}, \qquad \frac{4\pi}{5} = \frac{8\pi}{10}, \qquad \pi = \frac{10\pi}{10}.$$
On a donc bien
$$\frac{\pi}{2} < \frac{4\pi}{5} < \pi.$$

**Étape 2 — Identifier le quadrant.**
En partant de $0$ et en tournant dans le sens trigonométrique (anti-horaire) :
- de $0$ à $\frac{\pi}{2}$ : premier quadrant ;
- de $\frac{\pi}{2}$ à $\pi$ : deuxième quadrant ;
- de $\pi$ à $\frac{3\pi}{2}$ : troisième quadrant ;
- de $\frac{3\pi}{2}$ à $2\pi$ : quatrième quadrant.

Comme $\frac{4\pi}{5}$ est compris strictement entre $\frac{\pi}{2}$ et $\pi$, le point associé se trouve dans le deuxième quadrant.

**Étape 3 — Vérifier par les signes.**
Dans le deuxième quadrant, l'abscisse du point est négative et son ordonnée est positive :
$$\cos\left(\frac{4\pi}{5}\right) < 0 \quad\text{et}\quad \sin\left(\frac{4\pi}{5}\right) > 0.$$
C'est cohérent avec $\frac{4\pi}{5} = \pi - \frac{\pi}{5}$ : $\cos\left(\frac{4\pi}{5}\right) = -\cos\frac{\pi}{5} < 0$ et $\sin\left(\frac{4\pi}{5}\right) = \sin\frac{\pi}{5} > 0$. Les propositions A, C et D sont donc exclues.

> **Conclusion.** La bonne réponse est la proposition B : « Deuxième quadrant ».
`,
  "1re-trigonometrie-ex16": r`
**Étape 1 — Rappeler la correspondance degrés – radians.**
Un angle plat mesure $180^\circ$, soit $\pi$ radians. On convertit donc un angle en degrés en le multipliant par $\frac{\pi}{180}$ :
$$\text{radians} = \text{degrés} \times \frac{\pi}{180}.$$

**Étape 2 — Appliquer la conversion à $240^\circ$.**
$$240^\circ = 240 \times \frac{\pi}{180} = \frac{240\pi}{180} \text{ rad}.$$

**Étape 3 — Simplifier la fraction.**
On divise le numérateur et le dénominateur par $60$ :
$$\frac{240}{180} = \frac{240 \div 60}{180 \div 60} = \frac{4}{3}.$$
Ainsi
$$240^\circ = \frac{4\pi}{3} \text{ radians}.$$

**Étape 4 — Vérification.**
On peut retrouver le résultat par étapes : $240^\circ = 180^\circ + 60^\circ$, donc en radians $\pi + \frac{\pi}{3} = \frac{3\pi}{3} + \frac{\pi}{3} = \frac{4\pi}{3}$. De plus $\frac{4}{3} \times 180 = 240$, la conversion inverse redonne bien l'angle de départ.

> **Conclusion.** $240^\circ$ correspond à $\boxed{\frac{4\pi}{3}}$ radians, à saisir sous la forme [code]4*pi/3[/code].
`,
  "1re-trigonometrie-ex17": r`
**Étape 1 — Reconnaître l'angle remarquable.**
On sait que $\pi$ radians correspondent à $180^\circ$, donc
$$\frac{\pi}{6} \text{ rad} = \frac{180^\circ}{6} = 30^\circ.$$

**Étape 2 — Donner la valeur exacte du cosinus.**
Dans un triangle équilatéral de côté $1$, la hauteur issue d'un sommet partage le triangle en deux triangles rectangles dont l'angle en ce sommet vaut $30^\circ$. Dans l'un de ces triangles, le côté adjacent à l'angle de $30^\circ$ est la hauteur, qui mesure $\frac{\sqrt3}{2}$, et l'hypoténuse mesure $1$. Donc
$$\cos 30^\circ = \frac{\sqrt3}{2}, \qquad\text{soit}\qquad \cos\left(\frac{\pi}{6}\right) = \frac{\sqrt3}{2}.$$

**Étape 3 — Calculer la valeur décimale et arrondir.**
On sait que $\sqrt3 \approx 1{,}73205$, donc
$$\frac{\sqrt3}{2} \approx \frac{1{,}73205}{2} = 0{,}866025.$$
La quatrième décimale est un $0$, donc l'arrondi à $10^{-3}$ est
$$\cos\left(\frac{\pi}{6}\right) \approx 0{,}866.$$

**Étape 4 — Vérification.**
$0{,}866^2 + 0{,}5^2 = 0{,}749956 + 0{,}25 = 0{,}999956 \approx 1$ : on retrouve bien $\cos^2\frac{\pi}{6} + \sin^2\frac{\pi}{6} = 1$, ce qui valide la valeur.

> **Conclusion.** Arrondie à $10^{-3}$, la valeur décimale de $\cos\left(\frac{\pi}{6}\right)$ est $\boxed{0{,}866}$.
`,
  "1re-trigonometrie-ex18": r`
**Étape 1 — Connaître les valeurs remarquables.**
- $\frac{\pi}{6}$ radians correspond à $30^\circ$, et $\sin 30^\circ = \frac12$, donc $\sin\left(\frac{\pi}{6}\right) = \frac12$.
- $\frac{\pi}{3}$ radians correspond à $60^\circ$, et $\cos 60^\circ = \frac12$, donc $\cos\left(\frac{\pi}{3}\right) = \frac12$.

**Étape 2 — Additionner les deux valeurs.**
$$\sin\left(\frac{\pi}{6}\right) + \cos\left(\frac{\pi}{3}\right) = \frac12 + \frac12 = 1.$$

**Étape 3 — Éliminer les propositions fausses.**
- B : $\frac12$ est la valeur de chaque terme pris séparément, pas de leur somme.
- C : $\frac{\sqrt3}{2}$ est $\cos\frac{\pi}{6}$ ou $\sin\frac{\pi}{3}$, ce n'est pas la somme demandée (on a additionné deux fois $\frac12$).
- D : $\sqrt2 \approx 1{,}414$ ne correspond à aucune valeur remarquable usuelle de sinus ou de cosinus ici ; la somme exacte est $1$.

**Étape 4 — Vérification numérique.**
$\sin\frac{\pi}{6} = 0{,}5$ et $\cos\frac{\pi}{3} = 0{,}5$ ; leur somme vaut $1$, ce qui confirme le calcul exact.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».
`,
  "1re-trigonometrie-ex19": r`
**Étape 1 — Ramener l'angle à un angle connu.**
On écrit
$$\frac{4\pi}{5} = \frac{5\pi}{5} - \frac{\pi}{5} = \pi - \frac{\pi}{5}.$$
Les points associés à $x$ et à $\pi - x$ sont symétriques par rapport à l'axe des ordonnées : ils ont la même ordonnée, donc le même sinus. Ainsi
$$\sin\left(\frac{4\pi}{5}\right) = \sin\left(\pi - \frac{\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right).$$

**Étape 2 — Déterminer le signe de $\sin\left(\frac{\pi}{5}\right)$.**
On a $0 < \frac{\pi}{5} < \frac{\pi}{2}$. Le point associé à $\frac{\pi}{5}$ est donc dans le premier quadrant, sur la partie supérieure du cercle trigonométrique : son ordonnée est strictement positive. Ainsi
$$\sin\left(\frac{\pi}{5}\right) > 0.$$

**Étape 3 — Conclure pour $\frac{4\pi}{5}$.**
Par égalité des deux sinus, $\sin\left(\frac{4\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right) > 0$. On peut le vérifier autrement : $\frac{4\pi}{5} \in \left]\frac{\pi}{2}\,;\,\pi\right[$, intervalle sur lequel le sinus est strictement positif.

> **Conclusion.** Le réel $\sin\left(\frac{4\pi}{5}\right)$ est strictement positif ; la réponse est « positif ».
`,
  "1re-trigonometrie-ex20": r`
**Étape 1 — Résoudre l'équation $\sin x = \sin\alpha$ en général.**
Pour $\alpha = \frac{\pi}{5}$, les réels $x$ tels que $\sin x = \sin\frac{\pi}{5}$ sont ceux dont le point associé a la même ordonnée que le point associé à $\frac{\pi}{5}$, c'est-à-dire :
$$x = \frac{\pi}{5} + 2k\pi \quad\text{ou}\quad x = \pi - \frac{\pi}{5} + 2k\pi = \frac{4\pi}{5} + 2k\pi, \qquad k \in \mathbb{Z}.$$

**Étape 2 — Examiner chaque proposition.**
- A : $\frac{4\pi}{5} = \pi - \frac{\pi}{5}$, donc $\sin\left(\frac{4\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right)$. Cette proposition convient (cas $k = 0$ de la seconde famille).
- B : $\frac{11\pi}{5} = 2\pi + \frac{\pi}{5}$. La fonction sinus est $2\pi$-périodique, donc $\sin\left(\frac{11\pi}{5}\right) = \sin\left(\frac{\pi}{5}\right)$. Cette proposition convient (cas $k = 1$ de la première famille).
- C : $\frac{6\pi}{5} = \pi + \frac{\pi}{5}$, donc $\sin\left(\frac{6\pi}{5}\right) = -\sin\left(\frac{\pi}{5}\right) \neq \sin\left(\frac{\pi}{5}\right)$ car $\sin\frac{\pi}{5} > 0$. Elle ne convient pas.
- D : $-\frac{\pi}{5}$ : la fonction sinus est impaire, donc $\sin\left(-\frac{\pi}{5}\right) = -\sin\left(\frac{\pi}{5}\right) \neq \sin\left(\frac{\pi}{5}\right)$. Elle ne convient pas.
- E : $\frac{9\pi}{5} = 2\pi - \frac{\pi}{5}$, donc $\sin\left(\frac{9\pi}{5}\right) = \sin\left(-\frac{\pi}{5}\right) = -\sin\left(\frac{\pi}{5}\right)$. Elle ne convient pas.

**Étape 3 — Vérifier par les signes.**
$\sin\frac{\pi}{5} > 0$. Les propositions C, D et E donnent un sinus négatif, tandis que A et B donnent un sinus positif égal à $\sin\frac{\pi}{5}$. Seules A et B répondent donc à la question.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{4\pi}{5}$ » et la proposition B : « $\frac{11\pi}{5}$ ».
`,
  "1re-trigonometrie-ex21": r`
**Étape 1 — Vérifier la proposition A.**
Pour tout réel $x$, le point $M(\cos x\,;\,\sin x)$ appartient au cercle trigonométrique de centre $O$ et de rayon $1$. Donc $OM^2 = 1$, c'est-à-dire
$$\cos^2 x + \sin^2 x = 1.$$
La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
La fonction cosinus est paire : pour tout réel $x$, $\cos(-x) = \cos x$. L'égalité $\cos(-x) = -\cos x$ n'est vraie que lorsque $\cos x = 0$. La proposition B est donc fausse en général.

**Étape 3 — Vérifier les propositions C et D.**
- Les points associés à $x$ et à $\pi - x$ sont symétriques par rapport à l'axe des ordonnées : ils ont la même ordonnée, d'où $\sin(\pi - x) = \sin x$. La proposition C est vraie.
- Le point associé à $\pi + x$ est le point diamétralement opposé à celui associé à $x$ : ses coordonnées sont les opposées. Donc $\cos(\pi + x) = -\cos x$ et non $\cos x$. La proposition D est fausse.

**Étape 4 — Vérifier la proposition E.**
Avec le même argument du point diamétralement opposé, $\sin(\pi + x) = -\sin x$, ce qui s'écrit aussi $\sin(x + \pi) = -\sin x$. La proposition E est vraie.

**Étape 5 — Bilan.**
Les égalités vraies pour tout réel $x$ sont donc A, C et E.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos^2 x + \sin^2 x = 1$ », la proposition C : « $\sin(\pi - x) = \sin x$ » et la proposition E : « $\sin(x + \pi) = -\sin x$ ».
`,
  "1re-trigonometrie-ex22": r`
**Étape 1 — Utiliser la formule fondamentale.**
Pour tout réel $x$, $\cos^2 x + \sin^2 x = 1$. On en tire
$$\cos^2 x = 1 - \sin^2 x = 1 - \left(-\frac{12}{13}\right)^2 = 1 - \frac{144}{169} = \frac{169 - 144}{169} = \frac{25}{169}.$$

**Étape 2 — Trouver les valeurs possibles de $\cos x$.**
Les deux réels dont le carré vaut $\frac{25}{169}$ sont $\frac{5}{13}$ et $-\frac{5}{13}$ :
$$\cos x = \frac{5}{13} \quad\text{ou}\quad \cos x = -\frac{5}{13}.$$

**Étape 3 — Choisir le signe dans le troisième quadrant.**
On sait que $x \in \left]\pi\,;\,\frac{3\pi}{2}\right[$. Le point associé est dans le troisième quadrant (ni sur l'axe des abscisses, ni sur celui des ordonnées) : son abscisse est strictement négative. Donc $\cos x < 0$ et
$$\cos x = -\frac{5}{13}.$$

**Étape 4 — Donner la valeur décimale arrondie.**
En effectuant la division : $5 \div 13 \approx 0{,}384615$, donc
$$\cos x = -\frac{5}{13} \approx -0{,}384615.$$
La quatrième décimale est un $6$, donc l'arrondi à $10^{-3}$ est $\cos x \approx -0{,}385$. On vérifie au passage : $\left(-\frac{5}{13}\right)^2 + \left(-\frac{12}{13}\right)^2 = \frac{25}{169} + \frac{144}{169} = 1$.

> **Conclusion.** À $10^{-3}$ près, $\cos x \approx \boxed{-0{,}385}$.
`,
  "1re-trigonometrie-ex23": r`
**Étape 1 — Résoudre $\cos x = 0$ dans $\mathbb{R}$.**
Sur le cercle trigonométrique, $\cos x = 0$ signifie que l'abscisse du point associé est nulle : le point est sur l'axe des ordonnées, au sommet $(0\,;\,1)$ ou au point $(0\,;\,-1)$. Les réels correspondants sont donc
$$x = \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}.$$

**Étape 2 — Encadrer $x$ pour trouver les entiers $k$.**
On cherche les solutions dans $[-\pi\,;\,2\pi]$, c'est-à-dire :
$$-\pi \le \frac{\pi}{2} + k\pi \le 2\pi.$$
En divisant chaque membre par $\pi > 0$ :
$$-1 \le \frac12 + k \le 2.$$
En retranchant $\frac12$ partout :
$$-\frac32 \le k \le \frac32.$$

**Étape 3 — Lister les valeurs entières de $k$.**
Les entiers $k$ vérifiant $-\frac32 \le k \le \frac32$ sont $k = -1$, $k = 0$ et $k = 1$. Ils donnent :
- $k = -1$ : $x = \frac{\pi}{2} - \pi = -\frac{\pi}{2}$ ;
- $k = 0$ : $x = \frac{\pi}{2}$ ;
- $k = 1$ : $x = \frac{\pi}{2} + \pi = \frac{3\pi}{2}$.

**Étape 4 — Vérifier l'appartenance à l'intervalle.**
$-\pi \le -\frac{\pi}{2} < \frac{\pi}{2} < \frac{3\pi}{2} \le 2\pi$ : les trois solutions sont bien dans $[-\pi\,;\,2\pi]$. Pour $k = -2$, on obtient $-\frac{3\pi}{2} < -\pi$ (hors intervalle) et pour $k = 2$, $\frac{5\pi}{2} > 2\pi$ (hors intervalle). Il y a donc exactement $3$ solutions.

> **Conclusion.** L'équation $\cos x = 0$ admet $\boxed{3}$ solutions dans $[-\pi\,;\,2\pi]$.
`,
  "1re-trigonometrie-ex24": r`
**Étape 1 — Écrire la formule $\sin(a-b)$.**
Pour tous réels $a$ et $b$ :
$$\sin(a-b) = \sin a\cos b - \cos a\sin b.$$
On l'applique à $a = \frac{\pi}{3}$ et $b = \frac{\pi}{4}$, car $\frac{\pi}{3} - \frac{\pi}{4} = \frac{4\pi - 3\pi}{12} = \frac{\pi}{12}$.

**Étape 2 — Remplacer par les valeurs remarquables.**
Avec $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, $\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, $\cos\frac{\pi}{3} = \frac12$ et $\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$ :
$$\sin\left(\frac{\pi}{12}\right) = \frac{\sqrt3}{2} \times \frac{\sqrt2}{2} - \frac12 \times \frac{\sqrt2}{2} = \frac{\sqrt6}{4} - \frac{\sqrt2}{4} = \frac{\sqrt6 - \sqrt2}{4}.$$

**Étape 3 — Contrôler le signe et éliminer les propositions fausses.**
L'angle $\frac{\pi}{12}$ est compris entre $0$ et $\frac{\pi}{2}$ : son sinus est positif. Comme $\sqrt6 > \sqrt2$, on a bien $\frac{\sqrt6 - \sqrt2}{4} > 0$, et numériquement $\frac{\sqrt6 - \sqrt2}{4} \approx 0{,}259$, ce qui est cohérent avec $\sin 15^\circ$.
- B : $\frac{\sqrt6 + \sqrt2}{4} \approx 0{,}966$ est $\cos\frac{\pi}{12}$ (ou $\sin\frac{5\pi}{12}$) : c'est la somme au lieu de la différence.
- C : $\frac{\sqrt2 - \sqrt6}{4}$ est l'opposé de la bonne valeur, donc négatif : impossible pour un angle du premier quadrant.
- D : $\frac{\sqrt3 - \sqrt2}{4} \approx 0{,}079$ ne provient pas des valeurs remarquables de $\frac{\pi}{3}$ et $\frac{\pi}{4}$ et ne vaut pas $\sin\frac{\pi}{12}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6 - \sqrt2}{4}$ ».
`,
  "1re-trigonometrie-ex25": r`
**Étape 1 — Récrire l'équation avec la formule de duplication.**
On reconnaît dans $2\cos^2 x - 1$ la formule de duplication du cosinus :
$$\cos(2x) = 2\cos^2 x - 1 \qquad\text{pour tout réel } x.$$
L'équation $2\cos^2 x - 1 = 0$ équivaut donc à
$$\cos(2x) = 0.$$

**Étape 2 — Résoudre $\cos X = 0$.**
Sur le cercle trigonométrique, $\cos X = 0$ lorsque le point associé est sur l'axe des ordonnées, c'est-à-dire
$$X = \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}.$$
En posant $X = 2x$, on obtient
$$2x = \frac{\pi}{2} + k\pi \iff x = \frac{\pi}{4} + \frac{k\pi}{2}, \qquad k \in \mathbb{Z}.$$

**Étape 3 — Vérifier les solutions sur un exemple.**
Pour $k = 0$, $x = \frac{\pi}{4}$ : $2\cos^2\frac{\pi}{4} - 1 = 2 \times \frac12 - 1 = 0$. Pour $k = 1$, $x = \frac{3\pi}{4}$ : $2\cos^2\frac{3\pi}{4} - 1 = 2 \times \frac12 - 1 = 0$. Pour $k = 2$, $x = \frac{5\pi}{4}$ et pour $k = 3$, $x = \frac{7\pi}{4}$ : on retrouve bien les quatre solutions de $[0\,;\,2\pi[$.

**Étape 4 — Éliminer les autres propositions.**
- A : $x = \frac{\pi}{4} + k\pi$ ne donne que $\frac{\pi}{4}$ et $\frac{5\pi}{4}$ dans $[0\,;\,2\pi[$ ; il manque $\frac{3\pi}{4}$ et $\frac{7\pi}{4}$.
- C : $x = \frac{\pi}{2} + k\pi$ donne $\cos x = 0$, donc $2\cos^2 x - 1 = -1 \neq 0$ : aucune de ces valeurs n'est solution.
- D : $x = \frac{\pi}{2} + \frac{k\pi}{2}$ donne $2x = \pi + k\pi$, donc $\cos(2x) = \pm 1 \neq 0$ : aucune de ces valeurs n'est solution.

> **Conclusion.** La bonne réponse est la proposition B : « $x = \frac{\pi}{4} + \frac{k\pi}{2}$, avec $k \in \mathbb{Z}$ ».
`,
  "1re-trigonometrie-ex26": r`
**Étape 1 — Utiliser la formule fondamentale.**
Pour tout réel $x$, $\cos^2 x + \sin^2 x = 1$. Donc
$$\sin^2 x = 1 - \cos^2 x = 1 - \left(\frac{8}{17}\right)^2 = 1 - \frac{64}{289} = \frac{289 - 64}{289} = \frac{225}{289}.$$

**Étape 2 — Trouver les valeurs possibles de $\sin x$.**
Les deux réels dont le carré vaut $\frac{225}{289}$ sont $\frac{15}{17}$ et $-\frac{15}{17}$ :
$$\sin x = \frac{15}{17} \quad\text{ou}\quad \sin x = -\frac{15}{17}.$$

**Étape 3 — Choisir le signe dans le quatrième quadrant.**
On sait que $x \in \left]\frac{3\pi}{2}\,;\,2\pi\right[$. Le point associé est dans le quatrième quadrant : son ordonnée est strictement négative. Donc $\sin x < 0$ et
$$\sin x = -\frac{15}{17}.$$

**Étape 4 — Donner la valeur décimale arrondie.**
En effectuant la division : $15 \div 17 \approx 0{,}882353$, donc
$$\sin x = -\frac{15}{17} \approx -0{,}882353.$$
La quatrième décimale est un $3$, donc l'arrondi à $10^{-3}$ est $\sin x \approx -0{,}882$. On vérifie : $\left(\frac{8}{17}\right)^2 + \left(-\frac{15}{17}\right)^2 = \frac{64}{289} + \frac{225}{289} = 1$.

> **Conclusion.** À $10^{-3}$ près, $\sin x \approx \boxed{-0{,}882}$.
`,
  "1re-trigonometrie-ex27": r`
**Étape 1 — Relier $\sin x\cos x$ à $\sin x + \cos x$.**
On élève l'égalité $\sin x + \cos x = \frac75$ au carré. En utilisant l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$ :
$$\left(\sin x + \cos x\right)^2 = \sin^2 x + 2\sin x\cos x + \cos^2 x.$$
Or $\sin^2 x + \cos^2 x = 1$, donc
$$\left(\sin x + \cos x\right)^2 = 1 + 2\sin x\cos x.$$

**Étape 2 — Calculer $\sin x\cos x$.**
D'une part $\left(\frac75\right)^2 = \frac{49}{25}$, d'autre part le carré vaut $1 + 2\sin x\cos x$. Donc
$$1 + 2\sin x\cos x = \frac{49}{25} \implies 2\sin x\cos x = \frac{49}{25} - 1 = \frac{24}{25} \implies \sin x\cos x = \frac{12}{25}.$$

**Étape 3 — Factoriser la somme des cubes.**
Pour tous réels $a$ et $b$, $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$. Avec $a = \sin x$ et $b = \cos x$ :
$$\sin^3 x + \cos^3 x = (\sin x + \cos x)\left(\sin^2 x - \sin x\cos x + \cos^2 x\right).$$
Comme $\sin^2 x + \cos^2 x = 1$, le second facteur vaut $1 - \sin x\cos x = 1 - \frac{12}{25} = \frac{13}{25}$.

**Étape 4 — Calculer la valeur numérique.**
$$\sin^3 x + \cos^3 x = \frac75 \times \frac{13}{25} = \frac{91}{125} = 0{,}728.$$
L'hypothèse est réalisable : $\frac75 = 1{,}4 \le \sqrt2 \approx 1{,}414$, donc il existe bien des réels $x$ tels que $\sin x + \cos x = \frac75$.

> **Conclusion.** On obtient $\sin^3 x + \cos^3 x = \frac{91}{125} = \boxed{0{,}728}$.
`,
  "1re-trigonometrie-ex28": r`
**Étape 1 — Factoriser le membre de gauche.**
L'expression $2\cos^2 x - \cos x$ a deux termes qui contiennent le facteur $\cos x$ :
$$2\cos^2 x - \cos x = \cos x \times (2\cos x - 1).$$

**Étape 2 — Séparer les deux équations.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$\cos x\,(2\cos x - 1) = 0 \iff \cos x = 0 \quad\text{ou}\quad 2\cos x - 1 = 0,$$
c'est-à-dire
$$\cos x = 0 \quad\text{ou}\quad \cos x = \frac12.$$

**Étape 3 — Résoudre $\cos x = 0$ sur $[-\pi\,;\,\pi]$.**
Les solutions générales sont $x = \frac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$. Dans $[-\pi\,;\,\pi]$, on obtient $x = -\frac{\pi}{2}$ (pour $k = -1$) et $x = \frac{\pi}{2}$ (pour $k = 0$). Les valeurs $x = -\frac{3\pi}{2}$ et $x = \frac{3\pi}{2}$ sont hors de l'intervalle. Cela fait $2$ solutions.

**Étape 4 — Résoudre $\cos x = \frac12$ sur $[-\pi\,;\,\pi]$.**
Les solutions générales sont $x = \frac{\pi}{3} + 2k\pi$ ou $x = -\frac{\pi}{3} + 2k\pi$. Dans $[-\pi\,;\,\pi]$, on obtient $x = \frac{\pi}{3}$ et $x = -\frac{\pi}{3}$. Cela fait $2$ nouvelles solutions.

**Étape 5 — Rassembler et compter.**
L'ensemble des solutions est $\left\{-\frac{\pi}{2}\,;\,-\frac{\pi}{3}\,;\,\frac{\pi}{3}\,;\,\frac{\pi}{2}\right\}$. Ces quatre nombres sont deux à deux distincts et appartiennent tous à $[-\pi\,;\,\pi]$, et les bords $-\pi$ et $\pi$ ne sont pas solutions (car $\cos(\pm\pi) = -1$). Il y a donc $4$ solutions.

> **Conclusion.** L'équation admet $\boxed{4}$ solutions dans $[-\pi\,;\,\pi]$.
`,
  "1re-trigonometrie-ex29": r`
**Étape 1 — Interpréter la symétrie sur le cercle trigonométrique.**
Soit $M$ le point du cercle trigonométrique associé au réel $x$, de coordonnées $(\cos x\,;\,\sin x)$. Le point $M'$ associé à $\pi - x$ est le symétrique de $M$ par rapport à l'axe des ordonnées : ses coordonnées sont $(-\cos x\,;\,\sin x)$.

**Étape 2 — Lire l'abscisse de $M'$.**
L'abscisse de $M'$ est par définition $\cos(\pi - x)$. D'après ce qui précède, elle vaut $-\cos x$ :
$$\cos(\pi - x) = -\cos x.$$

**Étape 3 — Retrouver le résultat avec la formule d'addition.**
On peut aussi écrire $\cos(\pi - x) = \cos(\pi + (-x))$ et appliquer $\cos(a+b) = \cos a\cos b - \sin a\sin b$ avec $a = \pi$ et $b = -x$ :
$$\cos(\pi - x) = \cos\pi\cos(-x) - \sin\pi\sin(-x) = (-1) \times \cos x - 0 \times (-\sin x) = -\cos x.$$

**Étape 4 — Vérification sur un exemple.**
Pour $x = \frac{\pi}{3}$ : $\cos\left(\pi - \frac{\pi}{3}\right) = \cos\frac{2\pi}{3} = -\frac12$ et $-\cos\frac{\pi}{3} = -\frac12$. Pour $x = 0$ : $\cos\pi = -1$ et $-\cos 0 = -1$. La formule est cohérente.

> **Conclusion.** L'expression la plus simple est $\cos(\pi - x) = \boxed{-\cos x}$, soit la réponse « -cos x ».
`,
};
