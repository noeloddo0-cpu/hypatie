const r = String.raw;

/**
 * Corrigés détaillés — chapitre `exp-complexes-geometrie` (Nombres complexes : trigonométrie et géométrie).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "exp-complexes-geometrie-ex1": r`
**Étape 1 — Repérer la partie réelle et la partie imaginaire.**
Le nombre $z = 1 + i\sqrt3$ est écrit sous forme algébrique $z = a + ib$, avec $a = 1$ et $b = \sqrt3$ (des nombres réels).

**Étape 2 — Appliquer la formule du module.**
Pour tout complexe $z = a + ib$, on a $|z| = \sqrt{a^2 + b^2}$. Ici,
$$|z| = \sqrt{1^2 + (\sqrt3)^2} = \sqrt{1 + 3} = \sqrt4 = 2.$$

**Étape 3 — Contrôler avec la forme trigonométrique.**
En factorisant par le module, $z = 2\left(\frac12 + i\frac{\sqrt3}{2}\right)$. On reconnaît $\cos\frac{\pi}{3} = \frac12$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, donc $z = 2e^{i\pi/3}$. Le module est bien le nombre positif $2$.

> **Conclusion.** Le module de $z = 1 + i\sqrt3$ est $\boxed{2}$.
`,
  "exp-complexes-geometrie-ex2": r`
**Étape 1 — Situer le point dans le plan complexe.**
Pour $z = -1 + i$, la partie réelle est $-1 < 0$ et la partie imaginaire est $1 > 0$. Le point $M(-1\,;\,1)$ est donc dans le deuxième quadrant : son argument principal $\theta \in ]-\pi\,;\,\pi]$ appartient à $\left]\frac{\pi}{2}\,;\,\pi\right[$.

**Étape 2 — Calculer le module.**
$$|z| = \sqrt{(-1)^2 + 1^2} = \sqrt{1 + 1} = \sqrt2.$$

**Étape 3 — Factoriser par le module pour trouver l'argument.**
$$z = \sqrt2\left(-\frac{1}{\sqrt2} + i\frac{1}{\sqrt2}\right) = \sqrt2\left(-\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right).$$
Or $\cos\frac{3\pi}{4} = -\frac{\sqrt2}{2}$ et $\sin\frac{3\pi}{4} = \frac{\sqrt2}{2}$. Ainsi $z = \sqrt2\,e^{i3\pi/4}$ : l'argument principal est $\theta = \frac{3\pi}{4}$.

**Étape 4 — Éliminer les autres propositions.**
- La proposition A, $\frac{\pi}{4}$, correspond à un point du premier quadrant ($\cos > 0$ et $\sin > 0$).
- La proposition C, $-\frac{3\pi}{4}$, donne $\sin\left(-\frac{3\pi}{4}\right) = -\frac{\sqrt2}{2} < 0$, donc une partie imaginaire négative.
- La proposition D, $-\frac{\pi}{4}$, correspond à un point du quatrième quadrant.
Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3\pi}{4}$ ».
`,
  "exp-complexes-geometrie-ex3": r`
**Étape 1 — Écrire $1 + i$ sous forme exponentielle.**
Son module vaut $\sqrt{1^2 + 1^2} = \sqrt2$, et $1 + i = \sqrt2\left(\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2\,e^{i\pi/4}$, car $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{\sqrt2}{2}$.

**Étape 2 — Appliquer la formule de Moivre.**
Pour $z = re^{i\theta}$ et $n \in \mathbb{N}$, on a $z^n = r^n e^{in\theta}$. Avec $n = 8$ :
$$(1 + i)^8 = (\sqrt2)^8\,e^{i \times 8 \times \pi/4} = (\sqrt2)^8\,e^{i2\pi}.$$

**Étape 3 — Simplifier chacun des deux facteurs.**
D'une part $(\sqrt2)^8 = \left((\sqrt2)^2\right)^4 = 2^4 = 16$. D'autre part $e^{i2\pi} = \cos(2\pi) + i\sin(2\pi) = 1 + 0i = 1$. Donc $(1 + i)^8 = 16 \times 1 = 16$.

> **Conclusion.** Le réel $(1 + i)^8$ vaut $\boxed{16}$.
`,
  "exp-complexes-geometrie-ex4": r`
**Étape 1 — Déterminer les racines quatrièmes de l'unité.**
On cherche les $z$ tels que $z^4 = 1$. Sous forme exponentielle, $z = e^{i\theta}$ convient lorsque $4\theta \equiv 0 \pmod{2\pi}$, soit $\theta = \frac{k\pi}{2}$ avec $k = 0, 1, 2, 3$. Les quatre racines sont donc
$$1, \quad i, \quad -1, \quad -i.$$

**Étape 2 — Additionner les quatre racines.**
$$1 + i + (-1) + (-i) = (1 - 1) + (i - i) = 0.$$

**Étape 3 — Retrouver le résultat par une somme géométrique.**
Ces racines sont les premiers termes d'une suite géométrique de raison $i \ne 1$ : la somme des $4$ premiers termes vaut
$$1 + i + i^2 + i^3 = \frac{1 - i^4}{1 - i} = \frac{1 - 1}{1 - i} = 0.$$
On retrouve bien la valeur nulle.

> **Conclusion.** La somme des racines quatrièmes de l'unité est $\boxed{0}$.
`,
  "exp-complexes-geometrie-ex5": r`
**Étape 1 — Traduire la rotation par une égalité entre affixes.**
Soit $a = 1 + 2i$ l'affixe du centre $A$. Pour une rotation de centre $A$ et d'angle $\frac{\pi}{2}$, un point d'affixe $z$ a pour image un point d'affixe $z'$ vérifiant
$$z' - a = e^{i\pi/2}(z - a) = i(z - a).$$

**Étape 2 — Appliquer cette relation au point $O$ d'affixe $0$.**
Le point $B$, image de $O$, vérifie donc
$$z_B - (1 + 2i) = i\bigl(0 - (1 + 2i)\bigr) = i(-1 - 2i) = -i - 2i^2 = -i + 2 = 2 - i.$$

**Étape 3 — Isoler l'affixe de $B$.**
$$z_B = (1 + 2i) + (2 - i) = (1 + 2) + (2i - i) = 3 + i.$$
Ainsi $B$ a pour coordonnées $(3\,;\,1)$.

**Étape 4 — Vérifier que la transformation est bien la rotation attendue.**
On a $|z_B - a| = |2 - i| = \sqrt{2^2 + (-1)^2} = \sqrt5$ et $|0 - a| = |-1 - 2i| = \sqrt{(-1)^2 + (-2)^2} = \sqrt5$ : les distances à $A$ sont égales. De plus,
$$\frac{z_B - a}{0 - a} = \frac{2 - i}{-1 - 2i} = \frac{(2 - i)(-1 + 2i)}{(-1)^2 + (-2)^2} = \frac{5i}{5} = i = e^{i\pi/2},$$
ce qui confirme une rotation de centre $A$ et d'angle $\frac{\pi}{2}$. Les autres propositions sont donc fausses : la proposition A, $-1 + 3i$, correspond à l'angle opposé $-\frac{\pi}{2}$, et les propositions B et C ne donnent pas le bon module ni le bon argument. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $3+i$ ».
`,
  "exp-complexes-geometrie-ex6": r`
**Étape 1 — Traduire « triangle équilatéral direct » en rotation.**
Le triangle $ABC$ est équilatéral direct de sens $A \to B \to C$ : le point $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $+\frac{\pi}{3}$. En affixes, avec $a = 0$ et $b = 1$ :
$$c - a = e^{i\pi/3}(b - a).$$

**Étape 2 — Calculer l'affixe $c$.**
$$c = e^{i\pi/3}(1 - 0) = \cos\frac{\pi}{3} + i\sin\frac{\pi}{3} = \frac12 + i\frac{\sqrt3}{2}.$$

**Étape 3 — Lire la partie imaginaire et éliminer les autres propositions.**
La partie imaginaire de $c$ est $\frac{\sqrt3}{2}$. La proposition B, $-\frac{\sqrt3}{2}$, correspondrait à un triangle équilatéral indirect (point $C$ en dessous de l'axe). La proposition C, $\frac12$, est la partie réelle de $c$ et non sa partie imaginaire. La proposition D, $\sqrt3$, vaut le double de la valeur cherchée (c'est la hauteur d'un triangle équilatéral de côté $2$, pas de côté $1$). Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt3}{2}$ ».
`,
  "exp-complexes-geometrie-ex7": r`
**Étape 1 — Identifier la forme algébrique.**
On a $z = 1 + i\sqrt3$, donc la partie réelle est $a = 1$ et la partie imaginaire est $b = \sqrt3$ (le coefficient de $i$).

**Étape 2 — Appliquer la définition du module.**
Pour $z = a + ib$, le module au carré vaut $|z|^2 = a^2 + b^2$. Ici,
$$|z|^2 = 1^2 + (\sqrt3)^2 = 1 + 3 = 4, \qquad\text{donc}\qquad |z| = \sqrt4 = 2,$$
car un module est toujours un nombre réel positif ou nul.

**Étape 3 — Vérifier par la forme trigonométrique.**
On factorise par $2$ : $z = 2\left(\frac12 + i\frac{\sqrt3}{2}\right) = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right) = 2e^{i\pi/3}$. On retrouve bien le module $2$.

> **Conclusion.** Le module de $z$ est $|z| = \boxed{2}$.
`,
  "exp-complexes-geometrie-ex8": r`
**Étape 1 — Placer le point et choisir le bon intervalle d'argument.**
Pour $z = -1 + i$, on a $\operatorname{Re}(z) = -1 < 0$ et $\operatorname{Im}(z) = 1 > 0$ : le point est dans le deuxième quadrant. Son argument principal $\theta \in ]-\pi\,;\,\pi]$ vérifie donc $\theta \in \left]\frac{\pi}{2}\,;\,\pi\right[$.

**Étape 2 — Calculer le module.**
$$r = |z| = \sqrt{(-1)^2 + 1^2} = \sqrt2.$$

**Étape 3 — Déterminer l'argument exact.**
On écrit
$$z = \sqrt2\left(-\frac{1}{\sqrt2} + i\frac{1}{\sqrt2}\right) = \sqrt2\left(-\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right).$$
Donc $z = \sqrt2\,e^{i3\pi/4}$ ; comme $\frac{3\pi}{4} \in ]-\pi\,;\,\pi]$, c'est l'argument principal.

**Étape 4 — Arrondir en radians.**
$$\theta = \frac{3\pi}{4} \approx \frac{3 \times 3{,}14159}{4} \approx 2{,}35619.$$
Arrondi à $10^{-3}$ radian, l'argument principal vaut $2{,}356$.

> **Conclusion.** L'argument principal est $\frac{3\pi}{4} \approx \boxed{2{,}356}$ rad.
`,
  "exp-complexes-geometrie-ex9": r`
**Étape 1 — Écrire la rotation sous forme complexe.**
La rotation de centre $O$ et d'angle $\frac{\pi}{2}$ transforme un point d'affixe $z$ en un point d'affixe $z' = e^{i\pi/2}z = iz$.

**Étape 2 — Calculer l'affixe de $B$.**
Avec $z_A = 2 + i$ :
$$z_B = i(2 + i) = 2i + i^2 = 2i - 1 = -1 + 2i.$$

**Étape 3 — Lire l'abscisse et vérifier.**
Le point $B$ a pour coordonnées $(-1\,;\,2)$, donc son abscisse est $-1$. On contrôle que $|z_B| = \sqrt{(-1)^2 + 2^2} = \sqrt5 = |z_A|$ et que $z_B = iz_A$ : le quart de tour est bien respecté.

> **Conclusion.** L'abscisse du point $B$ est $\boxed{-1}$.
`,
  "exp-complexes-geometrie-ex10": r`
**Étape 1 — Reconnaître la somme des termes d'une suite géométrique.**
Avec $\omega = e^{2i\pi/5}$, on a
$$S = 1 + \omega + \omega^2 + \omega^3 + \omega^4 = \sum_{k=0}^{4}\omega^k,$$
somme des $5$ premiers termes de la suite géométrique de raison $\omega$ et de premier terme $1$.

**Étape 2 — Vérifier que la raison est différente de $1$.**
$\omega = e^{2i\pi/5}$ a pour argument $\frac{2\pi}{5}$, qui n'est pas un multiple de $2\pi$ : $\omega \ne 1$ (en effet $\sin\frac{2\pi}{5} \ne 0$). La formule de la somme s'applique :
$$S = \frac{1 - \omega^5}{1 - \omega}.$$

**Étape 3 — Calculer $\omega^5$.**
$$\omega^5 = \left(e^{2i\pi/5}\right)^5 = e^{i \times 5 \times 2\pi/5} = e^{i2\pi} = \cos(2\pi) + i\sin(2\pi) = 1.$$

**Étape 4 — Conclure.**
Le numérateur vaut $1 - 1 = 0$ et le dénominateur $1 - \omega \ne 0$, donc $S = 0$. Géométriquement, les affixes $1, \omega, \omega^2, \omega^3, \omega^4$ sont les sommets d'un pentagone régulier centré en $O$ : leur somme vectorielle est nulle.

> **Conclusion.** $S = \boxed{0}$.
`,
  "exp-complexes-geometrie-ex11": r`
**Étape 1 — Calculer la longueur du côté $AB$.**
Les points $A(1\,;\,0)$ et $B(2\,;\,0)$ sont sur l'axe des abscisses, donc $AB = 2 - 1 = 1$.

**Étape 2 — Utiliser la hauteur d'un triangle équilatéral.**
Dans un triangle équilatéral de côté $a$, la hauteur vaut $h = \frac{\sqrt3}{2}a$. Ici $a = 1$, donc $h = \frac{\sqrt3}{2}$. Le point $C$ est sur la médiatrice de $[AB]$, d'abscisse $\frac{1 + 2}{2} = \frac32$ ; comme son ordonnée est positive, $C\left(\frac32\,;\,\frac{\sqrt3}{2}\right)$.

**Étape 3 — Retrouver le résultat avec les complexes.**
Le triangle $ABC$ équilatéral direct vérifie $z_C - z_A = e^{i\pi/3}(z_B - z_A) = e^{i\pi/3} \times 1 = \frac12 + i\frac{\sqrt3}{2}$. Donc $z_C = 1 + \frac12 + i\frac{\sqrt3}{2} = \frac32 + i\frac{\sqrt3}{2}$ : on retrouve l'abscisse $\frac32$ et l'ordonnée $\frac{\sqrt3}{2}$.

**Étape 4 — Donner la valeur approchée demandée.**
$$\frac{\sqrt3}{2} \approx \frac{1{,}73205}{2} \approx 0{,}86603.$$
Arrondie à $10^{-3}$, l'ordonnée vaut $0{,}866$.

> **Conclusion.** L'ordonnée de $C$ est $\frac{\sqrt3}{2} \approx \boxed{0{,}866}$.
`,
  "exp-complexes-geometrie-ex12": r`
**Étape 1 — Poser $z = x + iy$.**
Soit $z = x + iy$ avec $x$ et $y$ réels. On a $z - 1 = (x - 1) + iy$ et $z + i = x + i(y + 1)$.

**Étape 2 — Traduire l'égalité par les modules au carré.**
Les modules étant positifs, l'égalité $|z - 1| = |z + i|$ équivaut à $|z - 1|^2 = |z + i|^2$, c'est-à-dire
$$(x - 1)^2 + y^2 = x^2 + (y + 1)^2.$$

**Étape 3 — Développer et réduire.**
$$x^2 - 2x + 1 + y^2 = x^2 + y^2 + 2y + 1.$$
En retranchant $x^2 + y^2 + 1$ aux deux membres, il reste $-2x = 2y$, soit
$$y = -x.$$

**Étape 4 — Interpréter la droite obtenue.**
L'ensemble cherché est la droite d'équation $y = -x$ : elle passe par l'origine et son coefficient directeur est $-1$. C'est bien la médiatrice du segment d'extrémités les points d'affixes $1$ et $-i$, de coordonnées $(1\,;\,0)$ et $(0\,;\,-1)$ : son milieu $(0{,}5\,;\,-0{,}5)$ vérifie $y = -x$, et le segment a pour direction $(1\,;\,1)$, perpendiculaire à la droite de direction $(1\,;\,-1)$.

> **Conclusion.** Le coefficient directeur de cette droite est $\boxed{-1}$.
`,
  "exp-complexes-geometrie-ex13": r`
**Question 1 — Justifier l'égalité $c - a = e^{i\pi/3}(b - a)$.**

**Étape 1 — Identifier la rotation qui envoie $B$ sur $C$.**
Le triangle $ABC$ est équilatéral direct et $A \to B \to C$ est le sens trigonométrique. Ainsi $AB = AC$ et l'angle orienté $\left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right)$ vaut $+\frac{\pi}{3}$. Le point $C$ est donc l'image de $B$ par la rotation de centre $A$ et d'angle $\frac{\pi}{3}$.

**Étape 2 — Traduire cette rotation en affixes.**
La rotation de centre $A$ d'affixe $a$ et d'angle $\frac{\pi}{3}$ transforme un point d'affixe $z$ en un point d'affixe $z'$ tel que $z' - a = e^{i\pi/3}(z - a)$. En prenant $z = b$ et $z' = c$, on obtient
$$c - a = e^{i\pi/3}(b - a).$$

**Question 2 — Calculer $c$ sous forme algébrique, puis les coordonnées de $C$.**

**Étape 1 — Calculer $b - a$.**
$$b - a = 3 - 1 = 2.$$

**Étape 2 — Calculer $e^{i\pi/3}(b - a)$.**
$$e^{i\pi/3} = \cos\frac{\pi}{3} + i\sin\frac{\pi}{3} = \frac12 + i\frac{\sqrt3}{2},$$
donc
$$c - a = 2\left(\frac12 + i\frac{\sqrt3}{2}\right) = 1 + i\sqrt3.$$

**Étape 3 — Isoler $c$ et lire les coordonnées.**
$$c = a + (c - a) = 1 + 1 + i\sqrt3 = 2 + i\sqrt3.$$
Le point $C$ a donc pour coordonnées $(2\,;\,\sqrt3)$.

**Question 3 — Calculer l'aire du triangle $ABC$.**

**Étape 1 — Calculer la longueur $AB$.**
$AB = |b - a| = |2| = 2$.

**Étape 2 — Déterminer la hauteur issue de $C$.**
Les points $A(1\,;\,0)$ et $B(3\,;\,0)$ sont sur l'axe des abscisses : la droite $(AB)$ est cet axe et la hauteur issue de $C$ a pour longueur l'ordonnée de $C$, soit $\sqrt3$. On retrouve la formule $h = \frac{\sqrt3}{2} \times AB = \frac{\sqrt3}{2} \times 2 = \sqrt3$.

**Étape 3 — Calculer l'aire.**
$$\mathcal{A} = \frac12 \times AB \times h = \frac12 \times 2 \times \sqrt3 = \sqrt3.$$

**Question 4 — Donner la valeur de cette aire arrondie à $10^{-3}$.**

**Étape 1 — Arrondir $\sqrt3$.**
On sait que $\sqrt3 \approx 1{,}7320508$. Le chiffre des dix-millièmes est $0$, donc l'arrondi à $10^{-3}$ est $1{,}732$.

**Étape 2 — Conclure.**
L'aire du triangle $ABC$ arrondie à $10^{-3}$ vaut $1{,}732$.

> **Conclusion.** L'aire du triangle $ABC$ vaut $\sqrt3$, soit environ $\boxed{1{,}732}$ à $10^{-3}$ près.
`,
  "exp-complexes-geometrie-ex14": r`
**Question 1 — Calculer $\frac{c - a}{b - a}$ et en déduire que $ABC$ est rectangle isocèle en $A$.**

**Étape 1 — Calculer $c - a$ et $b - a$.**
$$c - a = (1 + 3i) - (1 + i) = 2i, \qquad b - a = (3 + i) - (1 + i) = 2.$$

**Étape 2 — Calculer le quotient.**
$$\frac{c - a}{b - a} = \frac{2i}{2} = i.$$

**Étape 3 — Interpréter module et argument.**
Le nombre $i$ a pour module $|i| = 1$ et pour argument $\frac{\pi}{2}$. Donc
$$\frac{AC}{AB} = \left\lvert \frac{c - a}{b - a} \right\rvert = 1 \qquad\text{et}\qquad \left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right) \equiv \arg(i) \equiv \frac{\pi}{2} \pmod{2\pi}.$$
Ainsi $AC = AB$ et le triangle est rectangle en $A$ : il est rectangle isocèle en $A$.

**Question 2 — Déterminer l'affixe $\omega$ du milieu $\Omega$ de $[BC]$, puis calculer $|\omega - a|$.**

**Étape 1 — Calculer $\omega$.**
$$\omega = \frac{b + c}{2} = \frac{(3 + i) + (1 + 3i)}{2} = \frac{4 + 4i}{2} = 2 + 2i.$$

**Étape 2 — Calculer $\omega - a$ puis son module.**
$$\omega - a = (2 + 2i) - (1 + i) = 1 + i,$$
donc
$$|\omega - a| = \sqrt{1^2 + 1^2} = \sqrt2.$$

**Question 3 — Justifier que $\Omega$ est le centre du cercle circonscrit au triangle $ABC$ et donner le rayon $R$.**

**Étape 1 — Reconnaître l'hypoténuse.**
Le triangle $ABC$ est rectangle en $A$, donc son hypoténuse est le côté opposé à $A$, c'est-à-dire $[BC]$. Or $\Omega$ est le milieu de $[BC]$.

**Étape 2 — Utiliser la propriété du triangle rectangle.**
Dans un triangle rectangle, le milieu de l'hypoténuse est équidistant des trois sommets : c'est le centre du cercle circonscrit. Ici, $\Omega A = |\omega - a| = \sqrt2$. On vérifie :
$$|\omega - b| = |(2 + 2i) - (3 + i)| = |-1 + i| = \sqrt2, \qquad |\omega - c| = |(2 + 2i) - (1 + 3i)| = |1 - i| = \sqrt2.$$
Les trois sommets sont donc sur le cercle de centre $\Omega$ et de rayon $R = \sqrt2$.

**Question 4 — Donner la valeur exacte de $R^2$.**

**Étape 1 — Calculer $R^2$.**
$$R^2 = (\sqrt2)^2 = 2.$$
On peut contrôler avec l'hypoténuse : $BC = |c - b| = |(1 + 3i) - (3 + i)| = |-2 + 2i| = \sqrt8$, donc $BC^2 = 8$ et $R^2 = \frac{BC^2}{4} = \frac84 = 2$.

> **Conclusion.** La valeur exacte de $R^2$ est $\boxed{2}$.
`,
  "exp-complexes-geometrie-ex15": r`
**Étape 1 — Calculer le module.**
$$|z| = \sqrt{(-\sqrt3)^2 + 1^2} = \sqrt{3 + 1} = \sqrt4 = 2.$$

**Étape 2 — Factoriser par le module.**
$$z = 2\left(-\frac{\sqrt3}{2} + \frac{i}{2}\right) = 2\left(-\frac{\sqrt3}{2} + i \times \frac12\right).$$

**Étape 3 — Reconnaître un argument.**
On sait que $\cos\frac{5\pi}{6} = -\frac{\sqrt3}{2}$ et $\sin\frac{5\pi}{6} = \frac12$. Donc
$$z = 2\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = 2e^{i5\pi/6}.$$
Le nombre $\frac{5\pi}{6}$ est un argument de $z$ ; comme il appartient à $]-\pi\,;\,\pi]$, c'est l'argument principal.

**Étape 4 — Éliminer les autres propositions.**
- B $\frac{2\pi}{3}$ : $\cos\frac{2\pi}{3} = -\frac12 \ne -\frac{\sqrt3}{2}$.
- C $\frac{\pi}{6}$ : $\cos\frac{\pi}{6} = \frac{\sqrt3}{2} > 0$, ce qui donnerait une partie réelle positive.
- D $-\frac{5\pi}{6}$ : $\sin\left(-\frac{5\pi}{6}\right) = -\frac12 < 0$, donc une partie imaginaire négative.
Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{5\pi}{6}$ ».
`,
  "exp-complexes-geometrie-ex16": r`
**Étape 1 — Rappeler la règle de multiplication des exponentielles imaginaires.**
Pour tous réels $a$ et $b$, $e^{ia} \times e^{ib} = e^{i(a + b)}$ : on additionne les arguments.

**Étape 2 — Additionner les arguments.**
$$\frac{\pi}{5} + \frac{9\pi}{5} = \frac{10\pi}{5} = 2\pi,$$
donc
$$z = e^{i\pi/5} \times e^{i9\pi/5} = e^{i2\pi}.$$

**Étape 3 — Simplifier $e^{i2\pi}$.**
$$e^{i2\pi} = \cos(2\pi) + i\sin(2\pi) = 1 + 0i = 1.$$
Le résultat est bien un réel égal à $1$ : son module vaut $1$ et son argument est $0$ modulo $2\pi$.

> **Conclusion.** $z = \boxed{1}$.
`,
  "exp-complexes-geometrie-ex17": r`
**Étape 1 — Passer de la forme exponentielle à la forme algébrique.**
Pour $z = re^{i\theta}$ avec $r > 0$ réel, on a $z = r(\cos\theta + i\sin\theta)$, donc $\operatorname{Re}(z) = r\cos\theta$ et $\operatorname{Im}(z) = r\sin\theta$. Ici $r = 3$ et $\theta = \frac{5\pi}{6}$.

**Étape 2 — Calculer la partie réelle exacte.**
$$\operatorname{Re}(z) = 3\cos\frac{5\pi}{6} = 3 \times \left(-\frac{\sqrt3}{2}\right) = -\frac{3\sqrt3}{2}.$$
La partie imaginaire vaut $3\sin\frac{5\pi}{6} = 3 \times \frac12 = \frac32 > 0$, ce qui est cohérent avec un point du deuxième quadrant.

**Étape 3 — Donner la valeur approchée demandée.**
Avec $\sqrt3 \approx 1{,}73205$,
$$-\frac{3\sqrt3}{2} \approx -2{,}59808.$$
Arrondie à $10^{-3}$, la partie réelle vaut $-2{,}598$.

> **Conclusion.** La partie réelle de $z$ est $-\frac{3\sqrt3}{2} \approx \boxed{-2{,}598}$.
`,
  "exp-complexes-geometrie-ex18": r`
**Étape 1 — Utiliser la formule d'Euler.**
Pour tout réel $\theta$, $e^{i\theta} = \cos\theta + i\sin\theta$.

**Étape 2 — Appliquer avec $\theta = \frac{\pi}{2}$.**
On sait que $\cos\frac{\pi}{2} = 0$ et $\sin\frac{\pi}{2} = 1$, donc
$$e^{i\pi/2} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = 0 + i \times 1 = i.$$

**Étape 3 — Contrôler le résultat.**
Le nombre $i$ est l'affixe du point de coordonnées $(0\,;\,1)$ : son module vaut $\sqrt{0^2 + 1^2} = 1$ et son argument vaut $\frac{\pi}{2}$, ce qui correspond bien à $e^{i\pi/2}$.

> **Conclusion.** La forme algébrique de $e^{i\pi/2}$ est $\boxed{i}$.
`,
  "exp-complexes-geometrie-ex19": r`
**Étape 1 — Développer $e^{i\pi/4}$.**
On a $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, donc
$$e^{i\pi/4} = \cos\frac{\pi}{4} + i\sin\frac{\pi}{4} = \frac{\sqrt2}{2} + i\frac{\sqrt2}{2}.$$

**Étape 2 — Multiplier par $2$.**
$$z = 2e^{i\pi/4} = 2\left(\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2 + i\sqrt2.$$

**Étape 3 — Vérifier module et argument.**
$|z| = \sqrt{(\sqrt2)^2 + (\sqrt2)^2} = \sqrt{2 + 2} = 2$, et la partie réelle comme la partie imaginaire valent $\sqrt2 > 0$ : l'argument est bien $\frac{\pi}{4}$. Le résultat est cohérent.

**Étape 4 — Éliminer les autres propositions.**
- B $2 + 2i$ : son module vaut $\sqrt{4 + 4} = \sqrt8 = 2\sqrt2 \ne 2$.
- C $1 + i$ : son module vaut $\sqrt2 \ne 2$.
- D $\sqrt2 - i\sqrt2$ : sa partie imaginaire est négative, son argument est $-\frac{\pi}{4}$ (c'est le conjugué de $z$).
Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt2 + i\sqrt2$ ».
`,
  "exp-complexes-geometrie-ex20": r`
**Étape 1 — Vérifier la proposition A (produit).**
$$zz' = \left(re^{i\theta}\right)\left(r'e^{i\theta'}\right) = rr'\,e^{i(\theta + \theta')}.$$
La proposition A est vraie : on multiplie les modules et on additionne les arguments.

**Étape 2 — Vérifier la proposition B (conjugué).**
Comme $r > 0$ est réel, $\bar z = r\,\overline{e^{i\theta}} = r(\cos\theta - i\sin\theta) = re^{-i\theta}$. La proposition B est vraie.

**Étape 3 — Vérifier la proposition C (quotient).**
En divisant les modules et en retranchant les arguments,
$$\frac{z}{z'} = \frac{r}{r'}\,e^{i(\theta - \theta')},$$
qui n'est pas égal à $\frac{r}{r'}\,e^{i(\theta + \theta')}$ en général (sauf cas particulier $\theta' \equiv 0 \pmod{\pi}$). La proposition C est fausse : elle confond quotient et produit.

**Étape 4 — Vérifier la proposition D (puissance).**
Par récurrence (ou par la formule de Moivre), pour tout $n \in \mathbb{N}$, $z^n = r^n e^{in\theta}$. C'est vrai, y compris pour $n = 0$ puisque $z^0 = 1$ et $r^0 e^0 = 1$.

**Étape 5 — Vérifier la proposition E (module de $e^{i\theta}$).**
$$|e^{i\theta}| = |\cos\theta + i\sin\theta| = \sqrt{\cos^2\theta + \sin^2\theta} = \sqrt1 = 1.$$
Or $e^{i\theta}$ n'est pas toujours égal au réel $1$ : par exemple $|e^{i\pi/2}| = |i| = 1$ alors que $e^{i\pi/2} = i \ne 1$. La proposition E est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $zz' = rr'e^{i(\theta+\theta')}$ », la proposition B : « $\bar z = re^{-i\theta}$ » et la proposition D : « $z^n = r^n e^{in\theta}$ pour tout $n \in \mathbb{N}$ ».
`,
  "exp-complexes-geometrie-ex21": r`
**Étape 1 — Résoudre $z^3 = 1$ sous forme exponentielle.**
Écrivons $z = re^{i\theta}$ avec $r > 0$. Alors $z^3 = r^3e^{i3\theta} = 1 = e^{i0}$, donc $r^3 = 1$ d'où $r = 1$, et $3\theta \equiv 0 \pmod{2\pi}$, soit $\theta = \frac{2k\pi}{3}$ avec $k \in \mathbb{Z}$.

**Étape 2 — Lister les racines.**
Les valeurs de $k$ modulo $3$ donnent trois racines distinctes :
- $k = 0$ : $\omega_0 = e^{i0} = 1$ ;
- $k = 1$ : $\omega_1 = e^{i2\pi/3}$ ;
- $k = 2$ : $\omega_2 = e^{i4\pi/3}$.
Ce sont exactement les propositions A, B et D.

**Étape 3 — Vérifier qu'elles conviennent.**
$$1^3 = 1, \qquad \left(e^{i2\pi/3}\right)^3 = e^{i2\pi} = 1, \qquad \left(e^{i4\pi/3}\right)^3 = e^{i4\pi} = 1.$$

**Étape 4 — Éliminer les autres propositions.**
- C $i$ : $i^3 = i^2 \times i = -i \ne 1$.
- E $-1$ : $(-1)^3 = -1 \ne 1$ (c'est une racine cubique de $-1$, pas de $1$).
Seules les propositions A, B et D sont solutions.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$ », la proposition B : « $e^{i2\pi/3}$ » et la proposition D : « $e^{i4\pi/3}$ ».
`,
  "exp-complexes-geometrie-ex22": r`
**Étape 1 — Calculer le module de $1 - i\sqrt3$.**
$$|1 - i\sqrt3| = \sqrt{1^2 + (-\sqrt3)^2} = \sqrt{1 + 3} = \sqrt4 = 2.$$

**Étape 2 — Écrire $1 - i\sqrt3$ sous forme exponentielle.**
$$1 - i\sqrt3 = 2\left(\frac12 - i\frac{\sqrt3}{2}\right) = 2\left(\cos\left(-\frac{\pi}{3}\right) + i\sin\left(-\frac{\pi}{3}\right)\right) = 2e^{-i\pi/3}.$$

**Étape 3 — Appliquer la formule de Moivre.**
Pour $z = re^{i\theta}$ et $n \in \mathbb{N}$, $z^n = r^n e^{in\theta}$. Ainsi
$$(1 - i\sqrt3)^6 = 2^6\,e^{i \times 6 \times (-\pi/3)} = 64\,e^{-i2\pi}.$$

**Étape 4 — Simplifier et vérifier.**
$e^{-i2\pi} = \cos(-2\pi) + i\sin(-2\pi) = 1$, donc $(1 - i\sqrt3)^6 = 64$. C'est bien un nombre réel positif, comme attendu puisque l'argument multiplié par $6$ vaut $-2\pi$, multiple de $2\pi$.

> **Conclusion.** $(1 - i\sqrt3)^6 = \boxed{64}$.
`,
  "exp-complexes-geometrie-ex23": r`
**Étape 1 — Écrire $\cos x$ avec la formule d'Euler.**
Pour tout réel $x$,
$$\cos x = \frac{e^{ix} + e^{-ix}}{2}.$$

**Étape 2 — Élever au carré.**
$$\cos^2 x = \left(\frac{e^{ix} + e^{-ix}}{2}\right)^2 = \frac{e^{2ix} + 2e^{ix}e^{-ix} + e^{-2ix}}{4}.$$
Or $e^{ix}e^{-ix} = e^{ix - ix} = e^0 = 1$, donc
$$\cos^2 x = \frac{e^{2ix} + 2 + e^{-2ix}}{4} = \frac{\left(e^{2ix} + e^{-2ix}\right) + 2}{4}.$$

**Étape 3 — Reconnaître $\cos(2x)$.**
Toujours par la formule d'Euler, $e^{2ix} + e^{-2ix} = 2\cos(2x)$. En remplaçant :
$$\cos^2 x = \frac{2\cos(2x) + 2}{4} = \frac{2(\cos(2x) + 1)}{4} = \frac{1 + \cos(2x)}{2}.$$

**Étape 4 — Contrôler sur deux valeurs.**
Pour $x = 0$ : $\cos^2 0 = 1$ et $\frac{1 + \cos 0}{2} = \frac{1 + 1}{2} = 1$. Pour $x = \frac{\pi}{2}$ : $\cos^2\frac{\pi}{2} = 0$ et $\frac{1 + \cos\pi}{2} = \frac{1 - 1}{2} = 0$. La formule est cohérente.

> **Conclusion.** On obtient $\cos^2 x = \boxed{\frac{1 + \cos(2x)}{2}}$, soit (1+cos(2x))/2.
`,
  "exp-complexes-geometrie-ex24": r`
**Étape 1 — Écrire le numérateur et le dénominateur sous forme exponentielle.**
Pour $1 + i$ : le module vaut $\sqrt{1^2 + 1^2} = \sqrt2$ et l'argument vaut $\frac{\pi}{4}$, donc $1 + i = \sqrt2\,e^{i\pi/4}$.
Pour $1 - i\sqrt3$ : le module vaut $\sqrt{1^2 + (-\sqrt3)^2} = 2$ et
$$1 - i\sqrt3 = 2\left(\frac12 - i\frac{\sqrt3}{2}\right) = 2e^{-i\pi/3}.$$

**Étape 2 — Calculer le quotient.**
En divisant les modules et en retranchant les arguments,
$$z = \frac{\sqrt2\,e^{i\pi/4}}{2e^{-i\pi/3}} = \frac{\sqrt2}{2}\,e^{i\left(\frac{\pi}{4} - \left(-\frac{\pi}{3}\right)\right)} = \frac{\sqrt2}{2}\,e^{i\left(\frac{\pi}{4} + \frac{\pi}{3}\right)}.$$
Or $\frac{\pi}{4} + \frac{\pi}{3} = \frac{3\pi}{12} + \frac{4\pi}{12} = \frac{7\pi}{12}$, donc
$$z = \frac{\sqrt2}{2}\,e^{i7\pi/12}.$$

**Étape 3 — Identifier l'argument principal.**
Comme $-\pi < \frac{7\pi}{12} \le \pi$ (en fait $\frac{7\pi}{12} < \pi$), $\frac{7\pi}{12}$ est l'argument principal de $z$. Le module est $\frac{\sqrt2}{2} = \frac{1}{\sqrt2}$.

**Étape 4 — Donner la valeur approchée en radians.**
$$\frac{7\pi}{12} \approx \frac{7 \times 3{,}1415927}{12} \approx 1{,}83260.$$
Arrondi à $10^{-3}$ radian, cela donne $1{,}833$.

> **Conclusion.** L'argument principal de $z$ est $\frac{7\pi}{12} \approx \boxed{1{,}833}$ rad.
`,
  "exp-complexes-geometrie-ex25": r`
**Étape 1 — Mettre l'expression sous la forme $|z - \omega|$.**
On a $z - 1 + 2i = z - (1 - 2i)$. L'équation s'écrit donc
$$\lvert z - (1 - 2i) \rvert = 3.$$

**Étape 2 — Interpréter géométriquement.**
Pour $\omega = 1 - 2i$, point $\Omega$ de coordonnées $(1\,;\,-2)$, le module $\lvert z - \omega \rvert$ est la distance entre le point $M$ d'affixe $z$ et le point $\Omega$. L'ensemble cherché est donc le cercle de centre $\Omega(1\,;\,-2)$ et de rayon $3$.

**Étape 3 — Lire l'affixe du centre et éviter la confusion de signe.**
Le centre a pour affixe $\omega = 1 - 2i$. Attention : l'équation $\lvert z - (1 + 2i) \rvert = 3$ aurait donné le centre $1 + 2i$ ; ici le $+2i$ de l'énoncé, associé au signe moins de $z$, donne bien $-2i$ pour le centre. Le rayon $3$ ne modifie pas l'affixe du centre.

> **Conclusion.** L'affixe du centre du cercle est $\boxed{1-2i}$.
`,
  "exp-complexes-geometrie-ex26": r`
**Étape 1 — Écrire la rotation en affixes.**
La rotation de centre $\Omega$ d'affixe $\omega$ et d'angle $\frac{\pi}{2}$ transforme un point d'affixe $z$ en un point d'affixe $z'$ tel que
$$z' - \omega = e^{i\pi/2}(z - \omega) = i(z - \omega).$$
Ici $z' = z_B$, $z = z_A$ et $\omega = 1 + i$.

**Étape 2 — Calculer $z_A - \omega$.**
$$z_A - \omega = (2 + i) - (1 + i) = 1.$$

**Étape 3 — Calculer $z_B$.**
$$z_B - \omega = i \times 1 = i, \qquad z_B = \omega + i = (1 + i) + i = 1 + 2i.$$

**Étape 4 — Vérifier et éliminer les autres propositions.**
On a $\lvert z_B - \omega \rvert = \lvert i \rvert = 1 = \lvert z_A - \omega \rvert$ et
$$\frac{z_B - \omega}{z_A - \omega} = \frac{i}{1} = i = e^{i\pi/2} :$$
c'est bien la rotation attendue. Le centre $\Omega$ d'affixe $1 + i$ est fixe (proposition C), mais ce n'est pas l'image de $A$. La proposition B, $2 + 2i$, et la proposition D, $2i$, ne vérifient pas la relation $z_B - \omega = i(z_A - \omega)$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1+2i$ ».
`,
  "exp-complexes-geometrie-ex27": r`
**Étape 1 — Calculer $b - a$ et $c - a$.**
$$b - a = (3 + i) - (1 + i) = 2,$$
$$c - a = 2 + i(1 + \sqrt3) - (1 + i) = 1 + i(1 + \sqrt3 - 1) = 1 + i\sqrt3.$$

**Étape 2 — Calculer le quotient $\frac{c - a}{b - a}$.**
$$\frac{c - a}{b - a} = \frac{1 + i\sqrt3}{2} = \frac12 + i\frac{\sqrt3}{2}.$$

**Étape 3 — Interpréter module et argument.**
$$\left\lvert \frac{c - a}{b - a} \right\rvert = \sqrt{\left(\frac12\right)^2 + \left(\frac{\sqrt3}{2}\right)^2} = \sqrt{\frac14 + \frac34} = \sqrt1 = 1,$$
donc $AC = AB$. De plus $\frac12 = \cos\frac{\pi}{3}$ et $\frac{\sqrt3}{2} = \sin\frac{\pi}{3}$, donc
$$\frac{c - a}{b - a} = e^{i\pi/3} \qquad\text{et}\qquad \left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right) \equiv \frac{\pi}{3} \pmod{2\pi}.$$
Ainsi $AB = AC$ et l'angle en $A$ mesure $\frac{\pi}{3}$ : le triangle est équilatéral. L'angle orienté positif montre qu'il est équilatéral direct ($C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac{\pi}{3}$).

**Étape 4 — Éliminer les autres propositions.**
- B « Équilatéral indirect » : le quotient aurait pour argument $-\frac{\pi}{3}$, ce qui placerait $C$ de l'autre côté de la droite $(AB)$.
- C « Rectangle isocèle en $A$ » : le quotient serait $i$ ou $-i$, d'argument $\pm\frac{\pi}{2}$.
- D « Isocèle en $A$ mais non équilatéral » : contredit $AB = AC$ et l'angle de $\frac{\pi}{3}$ (la loi des cosinus donne alors $BC^2 = AB^2 + AC^2 - 2\,AB \times AC\cos\frac{\pi}{3} = AB^2$, donc $BC = AB$).
Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Équilatéral direct ».
`,
  "exp-complexes-geometrie-ex28": r`
**Étape 1 — Calculer $b - a$ et $c - a$.**
$$b - a = (3 + 5i) - (1 + 2i) = 2 + 3i,$$
$$c - a = (t + 8i) - (1 + 2i) = (t - 1) + 6i.$$

**Étape 2 — Traduire l'alignement.**
Comme $b \ne a$, les points $A$, $B$, $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c'est-à-dire si et seulement si le quotient $\frac{c - a}{b - a}$ est un nombre réel. Sa partie imaginaire doit donc être nulle.

**Étape 3 — Calculer le quotient en multipliant par le conjugué du dénominateur.**
$$\frac{c - a}{b - a} = \frac{(t - 1) + 6i}{2 + 3i} = \frac{\bigl((t - 1) + 6i\bigr)(2 - 3i)}{2^2 + 3^2}.$$
Développons le numérateur :
$$\bigl((t - 1) + 6i\bigr)(2 - 3i) = 2(t - 1) - 3(t - 1)i + 12i - 18i^2 = \bigl(2(t - 1) + 18\bigr) + i\bigl(12 - 3(t - 1)\bigr).$$
Ainsi
$$\frac{c - a}{b - a} = \frac{2(t - 1) + 18 + i\bigl(12 - 3(t - 1)\bigr)}{13}.$$

**Étape 4 — Résoudre la condition de partie imaginaire nulle.**
$$12 - 3(t - 1) = 0 \iff 3(t - 1) = 12 \iff t - 1 = 4 \iff t = 5.$$

**Étape 5 — Vérifier.**
Pour $t = 5$, $c - a = 4 + 6i = 2(2 + 3i) = 2(b - a)$ : les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, donc $A$, $B$ et $C$ sont bien alignés.

> **Conclusion.** Les points $A$, $B$ et $C$ sont alignés pour $t = \boxed{5}$.
`,
  "exp-complexes-geometrie-ex29": r`
**Étape 1 — Poser $z = x + iy$ et écrire les modules.**
Soit $z = x + iy$ avec $x$ et $y$ réels. Alors $\lvert z - 3 \rvert^2 = (x - 3)^2 + y^2$ et $\lvert z - 4i \rvert^2 = x^2 + (y - 4)^2$.

**Étape 2 — Élever au carré et développer.**
Les modules sont positifs, donc l'égalité $\lvert z - 3 \rvert = \lvert z - 4i \rvert$ équivaut à
$$(x - 3)^2 + y^2 = x^2 + (y - 4)^2.$$
En développant :
$$x^2 - 6x + 9 + y^2 = x^2 + y^2 - 8y + 16.$$
En retranchant $x^2 + y^2$ aux deux membres : $-6x + 9 = -8y + 16$, soit $-6x + 8y - 7 = 0$, ou encore
$$\mathcal{D} : 6x - 8y + 7 = 0.$$

**Étape 3 — Reconnaître la droite.**
L'ensemble $\mathcal{D}$ est la médiatrice du segment d'extrémités les points d'affixes $3$ et $4i$, de coordonnées $(3\,;\,0)$ et $(0\,;\,4)$ : son milieu $(1{,}5\,;\,2)$ vérifie $6 \times 1{,}5 - 8 \times 2 + 7 = 9 - 16 + 7 = 0$, et le vecteur normal $(6\,;\,-8)$ est colinéaire au vecteur $(-3\,;\,4)$ du segment.

**Étape 4 — Calculer la distance de l'origine à la droite.**
Pour une droite $ax + by + c = 0$ et un point $(x_0\,;\,y_0)$, la distance vaut $\frac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2 + b^2}}$. Ici $a = 6$, $b = -8$, $c = 7$ et $O(0\,;\,0)$ :
$$d(O\,;\,\mathcal{D}) = \frac{\lvert 7 \rvert}{\sqrt{6^2 + (-8)^2}} = \frac{7}{\sqrt{36 + 64}} = \frac{7}{\sqrt{100}} = \frac{7}{10} = 0{,}7.$$

> **Conclusion.** La distance de l'origine à la droite $\mathcal{D}$ est $\boxed{0{,}7}$.
`,
};
