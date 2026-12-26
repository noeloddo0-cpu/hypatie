const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-droites` (Droites du plan et systèmes).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-droites-ex1": r`
**Étape 1 — Identifier les coefficients de l'équation cartésienne.**
La droite a pour équation cartésienne $2x - 3y + 1 = 0$, de la forme $ax + by + c = 0$ avec $a = 2$, $b = -3$ et $c = 1$. Un vecteur normal à cette droite est donc $\vec n(a\,;\,b) = (2\,;\,-3)$.

**Étape 2 — Construire un vecteur directeur.**
Pour une équation $ax + by + c = 0$, le vecteur $\vec u(-b\,;\,a)$ est un vecteur directeur. Ici :
$$\vec u(-b\,;\,a) = (3\,;\,2).$$
On vérifie que $\vec u$ est orthogonal au vecteur normal :
$$\vec n \cdot \vec u = 2 \times 3 + (-3) \times 2 = 6 - 6 = 0.$$

**Étape 3 — Éliminer les autres propositions.**
- A $(2\,;\,-3)$ est le vecteur normal $\vec n$, pas un vecteur directeur : $\vec n \cdot \vec n = 2^2 + (-3)^2 = 13 \ne 0$.
- B $(3\,;\,2)$ convient : c'est bien le vecteur $\vec u$ calculé.
- C $(-3\,;\,2)$ : $2 \times (-3) + (-3) \times 2 = -6 - 6 = -12 \ne 0$.
- D $(2\,;\,3)$ : $2 \times 2 + (-3) \times 3 = 4 - 9 = -5 \ne 0$.

**Étape 4 — Vérification sur deux points.**
Si $x = 0$, alors $-3y + 1 = 0$, donc $y = \frac{1}{3}$ : le point $\left(0\,;\,\frac{1}{3}\right)$ est sur la droite. Si $x = 3$, alors $6 - 3y + 1 = 0$, donc $y = \frac{7}{3}$. Le déplacement de $\left(0\,;\,\frac{1}{3}\right)$ à $\left(3\,;\,\frac{7}{3}\right)$ vaut $(3\,;\,2)$, ce qui confirme le vecteur directeur.

> **Conclusion.** La bonne réponse est la proposition B : « $(3;2)$ ».
`,
  "2nde-droites-ex2": r`
**Étape 1 — Rappeler la formule de la pente.**
Pour deux points distincts $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ avec $x_A \ne x_B$, le coefficient directeur de la droite $(AB)$ est
$$m = \frac{y_B - y_A}{x_B - x_A}.$$

**Étape 2 — Appliquer la formule avec $A(1\,;\,2)$ et $B(3\,;\,8)$.**
$$m = \frac{8 - 2}{3 - 1} = \frac{6}{2} = 3.$$
La droite a donc pour équation $y = 3x + b$ ; comme $A(1\,;\,2)$ est sur la droite, $2 = 3 \times 1 + b$, soit $b = -1$, d'où $y = 3x - 1$.

**Étape 3 — Éliminer les autres propositions.**
- B $\frac{1}{3}$ est l'inverse de la pente : on a divisé la variation des abscisses par celle des ordonnées, au lieu de diviser la variation des ordonnées par celle des abscisses.
- C $6$ est seulement la variation des ordonnées $y_B - y_A$ ; il faut encore diviser par $x_B - x_A = 2$.
- D $-3$ correspondrait à une droite décroissante, alors qu'ici l'ordonnée augmente quand l'abscisse augmente.

**Étape 4 — Vérification.**
On contrôle que $B(3\,;\,8)$ appartient à $y = 3x - 1$ : $3 \times 3 - 1 = 9 - 1 = 8$. Les deux points donnent bien la même équation, donc la pente est $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».
`,
  "2nde-droites-ex3": r`
**Étape 1 — Trouver un vecteur normal.**
Le vecteur $\vec u(1\,;\,-1)$ est directeur. Or le vecteur $\vec n(1\,;\,1)$ vérifie
$$\vec n \cdot \vec u = 1 \times 1 + 1 \times (-1) = 0.$$
$\vec n$ est donc un vecteur normal à la droite. L'équation cartésienne est alors de la forme $x + y + c = 0$.

**Étape 2 — Déterminer $c$ avec le point $A(1\,;\,2)$.**
Comme $A$ appartient à la droite :
$$1 + 2 + c = 0 \iff c = -3.$$
Une équation cartésienne est donc $x + y - 3 = 0$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
- A $x + y - 3 = 0$ : on a $1 + 2 - 3 = 0$, donc $A$ est sur la droite ; un vecteur directeur est $(-b\,;\,a) = (-1\,;\,1) = -\vec u$, colinéaire à $\vec u$. C'est correct.
- B $x - y + 1 = 0$ : elle passe par $A$ ($1 - 2 + 1 = 0$), mais son vecteur directeur est $(1\,;\,1)$, non colinéaire à $\vec u(1\,;\,-1)$.
- C $x + y + 3 = 0$ : le vecteur normal $(1\,;\,1)$ convient, mais $A$ ne vérifie pas l'équation ($1 + 2 + 3 = 6 \ne 0$).
- D $2x - y = 0$ : elle passe par $A$ ($2 - 2 = 0$), mais son vecteur directeur est $(1\,;\,2)$, non colinéaire à $(1\,;\,-1)$.

**Étape 4 — Vérification par un second point.**
Sur $x + y - 3 = 0$, si $x = 0$, alors $y = 3$, donc $(0\,;\,3)$ est sur la droite. Le déplacement de $(0\,;\,3)$ à $A(1\,;\,2)$ est $(1\,;\,-1) = \vec u$ : tout est cohérent.

> **Conclusion.** La bonne réponse est la proposition A : « $x+y-3 = 0$ ».
`,
  "2nde-droites-ex4": r`
**Étape 1 — Traduire la condition d'intersection.**
Un point $M(x\,;\,y)$ appartient aux deux droites si et seulement si ses coordonnées vérifient les deux équations :
$$\begin{cases} y = 2x + 1 \\ y = -x + 7 \end{cases}$$

**Étape 2 — Égaliser les deux expressions de $y$.**
Puisque les deux expressions désignent la même ordonnée au point d'intersection :
$$2x + 1 = -x + 7.$$

**Étape 3 — Résoudre l'équation en $x$.**
On ajoute $x$ aux deux membres puis on retranche $1$ :
$$3x = 6 \iff x = \frac{6}{3} = 2.$$
L'abscisse du point d'intersection est donc $2$.

**Étape 4 — Vérification.**
Pour $x = 2$, la première droite donne $y = 2 \times 2 + 1 = 5$ et la seconde donne $y = -2 + 7 = 5$. Les deux droites se coupent bien au point $(2\,;\,5)$, d'abscisse $2$.

> **Conclusion.** L'abscisse du point d'intersection est $\boxed{2}$.
`,
  "2nde-droites-ex5": r`
**Étape 1 — Écrire le système et repérer la méthode.**
On résout
$$\begin{cases} 2x + y = 7 & (1) \\ x - y = 2 & (2) \end{cases}$$
Les coefficients de $y$ sont opposés ($1$ et $-1$) : en additionnant membre à membre les deux équations, $y$ s'élimine.

**Étape 2 — Additionner les deux équations.**
$$(2x + y) + (x - y) = 7 + 2 \iff 3x = 9 \iff x = 3.$$

**Étape 3 — Trouver $y$.**
On remplace $x = 3$ dans l'équation $(2)$ : $3 - y = 2$, d'où $y = 3 - 2 = 1$. La solution du système est le couple $(3\,;\,1)$.

**Étape 4 — Vérification.**
Dans $(1)$ : $2 \times 3 + 1 = 6 + 1 = 7$. Dans $(2)$ : $3 - 1 = 2$. Les deux équations sont satisfaites, donc $y = 1$.

> **Conclusion.** La valeur de $y$ est $\boxed{1}$.
`,
  "2nde-droites-ex6": r`
**Étape 1 — Identifier les vecteurs normaux.**
Pour $d_1 : 2x - y + 1 = 0$, un vecteur normal est $\vec n_1(2\,;\,-1)$. Pour $d_2 : -4x + 2y - 5 = 0$, un vecteur normal est $\vec n_2(-4\,;\,2)$.

**Étape 2 — Comparer les directions.**
On remarque que $\vec n_2 = -2\vec n_1$. Les vecteurs normaux sont colinéaires, donc les deux droites sont parallèles. Leur déterminant est d'ailleurs nul : $2 \times 2 - (-1) \times (-4) = 4 - 4 = 0$.

**Étape 3 — Distinguer parallèles distinctes et confondues.**
Si les droites étaient confondues, l'équation de $d_2$ serait un multiple de celle de $d_1$. Or, en multipliant $2x - y + 1 = 0$ par $-2$, on obtient $-4x + 2y - 2 = 0$, alors que $d_2$ a pour équation $-4x + 2y - 5 = 0$. Les termes constants $-2$ et $-5$ sont différents : les droites sont strictement parallèles.

**Étape 4 — Éliminer les autres propositions.**
- A « Sécantes » est faux : deux droites parallèles distinctes ne se rencontrent pas.
- C « Confondues » est faux : la différence des deux équations donne $(-4x + 2y - 2) - (-4x + 2y - 5) = 3 \ne 0$.
- D « Perpendiculaires » est faux : le produit scalaire $\vec n_1 \cdot \vec n_2 = 2 \times (-4) + (-1) \times 2 = -10 \ne 0$, les vecteurs normaux ne sont pas orthogonaux.

> **Conclusion.** La bonne réponse est la proposition B : « Parallèles distinctes ».
`,
  "2nde-droites-ex7": r`
**Étape 1 — Caractériser les points de la droite $x = 3$.**
La droite d'équation $x = 3$ est l'ensemble des points dont l'abscisse vaut $3$ : ce sont les points de la forme $(3\,;\,y)$ où $y$ est un réel quelconque, par exemple $(3\,;\,0)$ et $(3\,;\,2)$.

**Étape 2 — En déduire son orientation.**
Tous les points ont la même abscisse $3$ et des ordonnées variables : la droite est verticale, parallèle à l'axe des ordonnées.

**Étape 3 — Justifier l'absence de pente.**
Une droite de pente $m$ a une équation réduite de la forme $y = mx + p$ : à chaque abscisse $x$, elle associe une unique ordonnée $y$. Ici, pour $x = 3$, il y a une infinité d'ordonnées possibles. La droite $x = 3$ ne peut donc pas s'écrire $y = mx + p$ : son coefficient directeur n'existe pas.

**Étape 4 — Éliminer les autres propositions.**
- A est faux : une droite horizontale a pour équation $y = k$, tous ses points ont la même ordonnée, ce qui n'est pas le cas ici.
- C est faux : une pente de $3$ correspondrait à une équation du type $y = 3x + p$, qui n'est pas $x = 3$.
- D est faux : le point origine $O(0\,;\,0)$ ne vérifie pas $x = 3$.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est verticale et n'a pas de pente. »
`,
  "2nde-droites-ex8": r`
**Étape 1 — Reconnaître la forme de l'équation.**
La droite est donnée sous forme d'équation réduite $y = ax + b$, avec ici $a = -2$ et $b = 7$.

**Étape 2 — Identifier le coefficient directeur.**
Dans l'écriture $y = ax + b$, le coefficient directeur est le nombre $a$, c'est-à-dire le coefficient qui multiplie $x$. Ici, $a = -2$. Le nombre $b = 7$ est l'ordonnée à l'origine, pas le coefficient directeur.

**Étape 3 — Vérification graphique.**
Quand $x$ augmente de $1$, la quantité $-2x$ diminue de $2$ : la droite descend de $2$ unités par unité vers la droite. C'est bien le comportement d'une droite de coefficient directeur $-2$. On vérifie aussi sur deux points : pour $x = 0$, $y = 7$ ; pour $x = 1$, $y = -2 + 7 = 5$, et $\frac{5 - 7}{1 - 0} = -2$.

> **Conclusion.** Le coefficient directeur de la droite est $\boxed{-2}$.
`,
  "2nde-droites-ex9": r`
**Étape 1 — Calculer le coefficient directeur.**
La droite passe par $A(1\,;\,2)$ et $B(3\,;\,8)$, donc
$$a = \frac{y_B - y_A}{x_B - x_A} = \frac{8 - 2}{3 - 1} = \frac{6}{2} = 3.$$
Son équation réduite est de la forme $y = 3x + b$.

**Étape 2 — Déterminer $b$ avec le point $A$.**
Comme $A(1\,;\,2)$ appartient à la droite, ses coordonnées vérifient l'équation :
$$2 = 3 \times 1 + b \iff 2 = 3 + b \iff b = -1.$$
L'équation réduite est donc $y = 3x - 1$.

**Étape 3 — Vérification avec le point $B$.**
Pour $x = 3$, on obtient $y = 3 \times 3 - 1 = 8$, ce qui correspond bien à l'ordonnée de $B(3\,;\,8)$. L'ordonnée à l'origine, c'est-à-dire la valeur de $y$ pour $x = 0$, vaut bien $b = -1$.

> **Conclusion.** L'ordonnée à l'origine de la droite est $\boxed{-1}$.
`,
  "2nde-droites-ex10": r`
**Étape 1 — Mettre $d_2$ sous forme réduite.**
On a $d_2 : 6x - 2y + 5 = 0$. En isolant $-2y$ puis en divisant par $-2$ :
$$-2y = -6x - 5 \iff y = 3x + \frac{5}{2} = 3x + 2{,}5.$$
Ainsi $d_2 : y = 3x + 2{,}5$.

**Étape 2 — Comparer les coefficients directeurs.**
$d_1 : y = 3x + 1$ et $d_2 : y = 3x + 2{,}5$ ont le même coefficient directeur $3$. Elles ont donc la même direction : elles sont parallèles.

**Étape 3 — Comparer les ordonnées à l'origine.**
L'ordonnée à l'origine de $d_1$ vaut $1$, celle de $d_2$ vaut $2{,}5$. Comme $1 \ne 2{,}5$, les deux droites ne sont pas confondues : elles sont strictement parallèles et n'ont aucun point commun.

**Étape 4 — Éliminer les autres propositions.**
- A « sécantes en un unique point » est faux : deux droites parallèles distinctes ne se coupent pas.
- C « confondues » est faux : leurs ordonnées à l'origine diffèrent.
- D « perpendiculaires » est faux : le produit de leurs coefficients directeurs vaut $3 \times 3 = 9 \ne -1$ (et deux droites perpendiculaires sont sécantes).

> **Conclusion.** La bonne réponse est la proposition B : « Elles sont parallèles et distinctes. »
`,
  "2nde-droites-ex11": r`
**Étape 1 — Exprimer $y$ en fonction de $x$.**
Le système est
$$\begin{cases} 2x + 3y = 7 & (1) \\ 5x - y = 9 & (2) \end{cases}$$
L'équation $(2)$ donne $-y = 9 - 5x$, soit $y = 5x - 9$.

**Étape 2 — Substituer dans la première équation.**
On remplace $y$ par $5x - 9$ dans $(1)$ :
$$2x + 3(5x - 9) = 7.$$
En développant :
$$2x + 15x - 27 = 7 \iff 17x = 34 \iff x = \frac{34}{17} = 2.$$

**Étape 3 — Vérification.**
Avec $x = 2$, on obtient $y = 5 \times 2 - 9 = 1$. On contrôle les deux équations : $2 \times 2 + 3 \times 1 = 4 + 3 = 7$ et $5 \times 2 - 1 = 10 - 1 = 9$. Le couple solution est $(2\,;\,1)$, donc $x = 2$.

> **Conclusion.** La valeur de $x$ est $\boxed{2}$.
`,
  "2nde-droites-ex12": r`
**Étape 1 — Traduire « intersection avec l'axe des abscisses ».**
L'axe des abscisses est la droite d'équation $y = 0$. Un point de cet axe a donc des coordonnées de la forme $(x\,;\,0)$. Le point d'intersection de $d$ avec cet axe vérifie à la fois l'équation de $d$ et $y = 0$.

**Étape 2 — Remplacer $y$ par $0$ dans l'équation de $d$.**
La droite $d$ a pour équation $3x - 4y + 12 = 0$. En posant $y = 0$ :
$$3x - 4 \times 0 + 12 = 0 \iff 3x + 12 = 0.$$

**Étape 3 — Résoudre en $x$.**
$$3x = -12 \iff x = \frac{-12}{3} = -4.$$
Le point d'intersection est donc $(-4\,;\,0)$.

**Étape 4 — Vérification.**
On remplace dans l'équation de $d$ : $3 \times (-4) - 4 \times 0 + 12 = -12 + 12 = 0$. Le point $(-4\,;\,0)$ appartient bien à $d$ et à l'axe des abscisses : son abscisse est $-4$.

> **Conclusion.** L'abscisse du point d'intersection avec l'axe des abscisses est $\boxed{-4}$.
`,
  "2nde-droites-ex13": r`
**Étape 1 — Interpréter le coefficient directeur.**
Le coefficient directeur $-\frac{3}{2}$ signifie que, lorsque l'abscisse augmente de $1$, l'ordonnée varie de $-\frac{3}{2}$ (elle diminue de $\frac{3}{2}$).

**Étape 2 — Calculer la variation d'abscisse.**
Pour passer de l'abscisse de $A$, qui vaut $2$, à l'abscisse $6$, la variation est
$$\Delta x = 6 - 2 = 4.$$

**Étape 3 — Calculer la variation d'ordonnée.**
La variation correspondante de l'ordonnée vaut
$$\Delta y = -\frac{3}{2} \times 4 = -6.$$
Comme $A$ a pour ordonnée $1$, l'ordonnée du point d'abscisse $6$ est
$$y = 1 + \Delta y = 1 - 6 = -5.$$

**Étape 4 — Vérification avec l'équation de la droite.**
L'équation de $\Delta$ est $y = -\frac{3}{2}(x - 2) + 1$. Pour $x = 6$ :
$$y = -\frac{3}{2} \times 4 + 1 = -6 + 1 = -5.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** L'ordonnée du point de $\Delta$ d'abscisse $6$ est $\boxed{-5}$.
`,
  "2nde-droites-ex14": r`
**Question 1 — Déterminer le point d'intersection $I$ de $d_1$ et $d_2$.**

**Étape 1 — Écrire la condition d'appartenance à $d_1$ et à $d_2$.**
Le point $I(x\,;\,y)$ appartient aux deux droites si et seulement si
$$\begin{cases} y = 2x - 3 \\ y = -x + 6 \end{cases}$$

**Étape 2 — Résoudre par égalisation des ordonnées.**
On a $2x - 3 = -x + 6$, donc $3x = 9$ et $x = 3$. Alors $y = 2 \times 3 - 3 = 3$. On vérifie dans $d_2$ : $-3 + 6 = 3$. Ainsi $I(3\,;\,3)$.

**Question 2 — Déterminer une équation de $d_3$.**

**Étape 1 — Utiliser le parallélisme.**
$d_3$ est parallèle à $d_1 : y = 2x - 3$, donc $d_3$ a le même coefficient directeur $2$ et une équation de la forme $y = 2x + b$.

**Étape 2 — Déterminer $b$ avec le point $A(0\,;\,5)$.**
Comme $A$ appartient à $d_3$, on remplace : $5 = 2 \times 0 + b$, donc $b = 5$. Ainsi $d_3 : y = 2x + 5$.

**Question 3 — Déterminer le point d'intersection $J$ de $d_3$ et de $d_2$.**

**Étape 1 — Égaliser les ordonnées.**
Un point commun à $d_3$ et à $d_2$ vérifie $2x + 5 = -x + 6$, donc $3x = 1$, soit $x = \frac{1}{3}$.

**Étape 2 — Calculer l'ordonnée.**
On remplace dans $d_3$ : $y = 2 \times \frac{1}{3} + 5 = \frac{2}{3} + \frac{15}{3} = \frac{17}{3}$. On vérifie dans $d_2$ : $-\frac{1}{3} + 6 = -\frac{1}{3} + \frac{18}{3} = \frac{17}{3}$. Donc $J\left(\frac{1}{3}\,;\,\frac{17}{3}\right)$.

**Question 4 — Donner l'ordonnée de $J$.**

**Étape 1 — Calculer une valeur approchée.**
L'ordonnée exacte de $J$ est $\frac{17}{3}$. Or $17 \div 3 = 5{,}6666\ldots$, donc à $10^{-3}$ près :
$$\frac{17}{3} \approx 5{,}667.$$

**Étape 2 — Vérifier par l'équation de $d_2$.**
Avec $x_J = \frac{1}{3}$, on retrouve $y_J = -x_J + 6 = -\frac{1}{3} + 6 = \frac{17}{3}$, ce qui confirme l'ordonnée.

> **Conclusion.** L'ordonnée du point $J$ est $\boxed{\dfrac{17}{3} \approx 5{,}667}$.
`,
  "2nde-droites-ex15": r`
**Question 1 — Montrer que le coefficient directeur de $\Delta$ est $3$, puis que $\Delta : y = 3x + 1$.**

**Étape 1 — Calculer le coefficient directeur.**
Avec $A(1\,;\,4)$ et $B(3\,;\,10)$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{10 - 4}{3 - 1} = \frac{6}{2} = 3.$$

**Étape 2 — Déterminer l'ordonnée à l'origine.**
L'équation de $\Delta$ est de la forme $y = 3x + b$. Comme $A(1\,;\,4)$ appartient à $\Delta$ : $4 = 3 \times 1 + b$, donc $b = 1$. Ainsi $\Delta : y = 3x + 1$. On vérifie avec $B$ : $3 \times 3 + 1 = 10$.

**Question 2 — Déterminer les points d'intersection $C$ et $D$ avec les axes.**

**Étape 1 — Intersection avec l'axe des abscisses.**
Sur l'axe des abscisses, $y = 0$. L'équation $3x + 1 = 0$ donne $x = -\frac{1}{3}$. Donc $C\left(-\frac{1}{3}\,;\,0\right)$.

**Étape 2 — Intersection avec l'axe des ordonnées.**
Sur l'axe des ordonnées, $x = 0$. Alors $y = 3 \times 0 + 1 = 1$. Donc $D(0\,;\,1)$.

**Question 3 — Calculer l'aire du triangle $OCD$.**

**Étape 1 — Identifier la nature du triangle.**
Les axes du repère sont perpendiculaires, donc le triangle $OCD$ est rectangle en $O(0\,;\,0)$. Ses côtés de l'angle droit sont $[OC]$ et $[OD]$.

**Étape 2 — Calculer les longueurs puis l'aire.**
On a $OC = \left\lvert -\frac{1}{3} \right\rvert = \frac{1}{3}$ et $OD = \lvert 1 \rvert = 1$, d'où
$$\mathcal{A} = \frac{1}{2} \times OC \times OD = \frac{1}{2} \times \frac{1}{3} \times 1 = \frac{1}{6}.$$

**Question 4 — Donner la valeur de cette aire.**

**Étape 1 — Passer à la valeur décimale.**
On a $1 \div 6 = 0{,}1666\ldots$, donc l'aire vaut environ $0{,}167$ unité d'aire à $10^{-3}$ près :
$$\frac{1}{6} \approx 0{,}167.$$

**Étape 2 — Vérification.**
En reprenant les longueurs, $OC = \frac{1}{3}$ et $OD = 1$, donc $\frac{1}{2} \times \frac{1}{3} \times 1 = \frac{1}{6} \approx 0{,}167$ : le résultat est cohérent.

> **Conclusion.** L'aire du triangle $OCD$ est $\boxed{\dfrac{1}{6} \approx 0{,}167}$ unité d'aire.
`,
  "2nde-droites-ex16": r`
**Étape 1 — Isoler le terme en $y$.**
On part de $3x + 2y - 8 = 0$. On ajoute $8$ puis on retranche $3x$ :
$$2y = -3x + 8.$$

**Étape 2 — Diviser par le coefficient de $y$.**
On divise les deux membres de l'égalité par $2$ :
$$y = \frac{-3x + 8}{2} = -\frac{3}{2}x + 4.$$
L'équation réduite est donc $y = -\frac{3}{2}x + 4$ : le coefficient directeur vaut $-\frac{3}{2}$ et l'ordonnée à l'origine vaut $4$.

**Étape 3 — Éliminer les autres propositions.**
- B $y = \frac{3}{2}x - 4$ : les deux signes sont inversés. Pour $x = 0$, elle donne $y = -4$, or $3 \times 0 + 2 \times (-4) - 8 = -16 \ne 0$.
- C $y = -\frac{3}{2}x - 4$ : le coefficient directeur est bon mais l'ordonnée à l'origine est fausse. Pour $x = 0$, on obtient $y = -4$, qui ne vérifie pas $3x + 2y - 8 = 0$.
- D $y = -\frac{2}{3}x + 4$ : le coefficient directeur est l'inverse de $-\frac{3}{2}$ ; en $x = 3$, elle donne $y = 2$ et $3 \times 3 + 2 \times 2 - 8 = 9 + 4 - 8 = 5 \ne 0$.

**Étape 4 — Vérification.**
En multipliant $y = -\frac{3}{2}x + 4$ par $2$, on retrouve $2y = -3x + 8$, soit $3x + 2y - 8 = 0$. De plus, le point $(0\,;\,4)$ de la droite vérifie bien l'équation initiale : $0 + 8 - 8 = 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $y = -\frac32 x + 4$ ».
`,
  "2nde-droites-ex17": r`
**Étape 1 — Rappeler la formule du coefficient directeur.**
Pour deux points $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ distincts avec $x_A \ne x_B$,
$$m = \frac{y_B - y_A}{x_B - x_A}.$$

**Étape 2 — Appliquer la formule.**
Ici $A(-2\,;\,1)$ et $B(4\,;\,13)$, donc
$$m = \frac{13 - 1}{4 - (-2)} = \frac{12}{4 + 2} = \frac{12}{6} = 2.$$

**Étape 3 — Retrouver l'équation réduite et vérifier.**
La droite s'écrit $y = 2x + b$. Avec $A(-2\,;\,1)$ : $1 = 2 \times (-2) + b$, donc $b = 1 + 4 = 5$. L'équation est $y = 2x + 5$. On vérifie :
- pour $A$ : $2 \times (-2) + 5 = -4 + 5 = 1$ ;
- pour $B$ : $2 \times 4 + 5 = 8 + 5 = 13$.

> **Conclusion.** Le coefficient directeur de la droite est $\boxed{2}$.
`,
  "2nde-droites-ex18": r`
**Étape 1 — Reconnaître une droite horizontale.**
Une droite horizontale est parallèle à l'axe des abscisses : tous ses points ont la même ordonnée. Son équation réduite est donc de la forme $y = k$, où $k$ est une constante (son coefficient directeur vaut $0$).

**Étape 2 — Déterminer $k$ avec le point $A(3\,;\,-5)$.**
Comme la droite passe par $A(3\,;\,-5)$, l'ordonnée de $A$ doit être égale à $k$. Ainsi $k = -5$, et l'équation est
$$y = -5.$$

**Étape 3 — Vérification.**
On peut écrire cette équation sous la forme réduite $y = 0 \times x - 5$ : le coefficient directeur est bien $0$. Le point $A(3\,;\,-5)$ vérifie $y = -5$, et tous les points de la droite ont pour ordonnée $-5$, quelle que soit leur abscisse.

> **Conclusion.** L'équation réduite de la droite est $\boxed{y = -5}$.
`,
  "2nde-droites-ex19": r`
**Étape 1 — Énoncer le critère d'appartenance.**
Un point $M(x\,;\,y)$ appartient à la droite d'équation $y = 3x - 2$ si et seulement si ses coordonnées vérifient l'égalité $y = 3x - 2$. On substitue donc l'abscisse de chaque point dans le membre de droite et on compare au résultat l'ordonnée proposée.

**Étape 2 — Tester les points un par un.**
- A $(0\,;\,-2)$ : $3 \times 0 - 2 = -2$, ce qui est bien l'ordonnée de $A$. Donc $A$ appartient à la droite.
- B $(1\,;\,1)$ : $3 \times 1 - 2 = 3 - 2 = 1$. Donc $B$ appartient à la droite.
- C $(2\,;\,4)$ : $3 \times 2 - 2 = 6 - 2 = 4$. Donc $C$ appartient à la droite.
- D $(-1\,;\,-4)$ : $3 \times (-1) - 2 = -3 - 2 = -5 \ne -4$. Donc $D$ n'appartient pas à la droite.
- E $(2\,;\,5)$ : $3 \times 2 - 2 = 4 \ne 5$. Donc $E$ n'appartient pas à la droite.

**Étape 3 — Conclure sur les propositions.**
Les points qui conviennent sont $A$, $B$ et $C$, soit les propositions aux indices 0, 1 et 2. Les points $D$ et $E$ ne conviennent pas : pour $D$, l'ordonnée attendue est $-5$ et non $-4$ ; pour $E$, elle est $4$ et non $5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(0\,;\,-2)$ », la proposition B : « $B(1\,;\,1)$ » et la proposition C : « $C(2\,;\,4)$ ».
`,
  "2nde-droites-ex20": r`
**Étape 1 — Traduire la condition « coupe l'axe des abscisses ».**
L'axe des abscisses est la droite d'équation $y = 0$. Le point d'intersection de la droite $y = -2x + 6$ avec cet axe a donc une ordonnée nulle. Son abscisse $x$ vérifie $y = 0$.

**Étape 2 — Résoudre l'équation.**
On pose
$$-2x + 6 = 0 \iff -2x = -6 \iff x = \frac{-6}{-2} = 3.$$

**Étape 3 — Vérification.**
Pour $x = 3$, la droite donne $y = -2 \times 3 + 6 = -6 + 6 = 0$. Le point d'intersection est donc $(3\,;\,0)$, qui appartient bien à l'axe des abscisses. Son abscisse est $3$.

> **Conclusion.** L'abscisse du point d'intersection avec l'axe des abscisses est $\boxed{3}$.
`,
  "2nde-droites-ex21": r`
**Étape 1 — Identifier le coefficient directeur de $d$.**
La droite $d$ a pour équation réduite $y = 4x - 3$. Son coefficient directeur est $4$ et son ordonnée à l'origine est $-3$.

**Étape 2 — Énoncer la condition de parallélisme strict.**
Deux droites sont strictement parallèles si et seulement si elles ont le même coefficient directeur et des ordonnées à l'origine différentes. Une droite strictement parallèle à $d$ a donc une équation de la forme $y = 4x + b$ avec $b \ne -3$.

**Étape 3 — Tester les quatre propositions.**
- A $y = 4x + 7$ : coefficient directeur $4$ et ordonnée à l'origine $7 \ne -3$. C'est la bonne réponse.
- B $y = -4x - 3$ : coefficient directeur $-4 \ne 4$, donc elle n'est pas parallèle à $d$ (elle la coupe, ici au point d'abscisse $0$ et d'ordonnée $-3$).
- C $y = \frac{1}{4}x - 3$ : coefficient directeur $\frac{1}{4} \ne 4$ ; elle coupe $d$ au point $(0\,;\,-3)$.
- D $y = -\frac{1}{4}x + 7$ : coefficient directeur $-\frac{1}{4} \ne 4$ ; de plus $4 \times \left(-\frac{1}{4}\right) = -1$, ces deux droites sont perpendiculaires, pas parallèles.

**Étape 4 — Vérification.**
Les droites $y = 4x - 3$ et $y = 4x + 7$ ont le même coefficient directeur et ne peuvent pas coïncider puisque $-3 \ne 7$ : elles sont bien strictement parallèles.

> **Conclusion.** La bonne réponse est la proposition A : « $y = 4x + 7$ ».
`,
  "2nde-droites-ex22": r`
**Étape 1 — Exprimer $y$ en fonction de $x$.**
Le système est
$$\begin{cases} 3x + y = 5 & (1) \\ x - 2y = 4 & (2) \end{cases}$$
De $(1)$, on tire $y = 5 - 3x$.

**Étape 2 — Substituer dans la deuxième équation.**
On remplace $y$ par $5 - 3x$ dans $(2)$ :
$$x - 2(5 - 3x) = 4 \iff x - 10 + 6x = 4 \iff 7x = 14 \iff x = 2.$$

**Étape 3 — Calculer $y$ et vérifier.**
Alors $y = 5 - 3 \times 2 = 5 - 6 = -1$. On contrôle les deux équations : $3 \times 2 + (-1) = 6 - 1 = 5$ et $2 - 2 \times (-1) = 2 + 2 = 4$. Le couple solution est donc $(2\,;\,-1)$.

**Étape 4 — Éliminer les autres propositions.**
- B $(-1\,;\,2)$ : $3 \times (-1) + 2 = -1 \ne 5$.
- C $(2\,;\,1)$ : $3 \times 2 + 1 = 7 \ne 5$.
- D $(1\,;\,-2)$ : $3 \times 1 + (-2) = 1 \ne 5$.

> **Conclusion.** La bonne réponse est la proposition A : « $(2\,;\,-1)$ ».
`,
  "2nde-droites-ex23": r`
**Étape 1 — Isoler $y$ dans la deuxième équation.**
Le système est
$$\begin{cases} 3x + 2y = 12 & (1) \\ 2x - y = 1 & (2) \end{cases}$$
De $(2)$, on obtient $y = 2x - 1$.

**Étape 2 — Substituer dans la première équation.**
$$3x + 2(2x - 1) = 12 \iff 3x + 4x - 2 = 12 \iff 7x = 14 \iff x = 2.$$

**Étape 3 — Calculer $y$ et vérifier.**
On remplace $x = 2$ dans $y = 2x - 1$ :
$$y = 2 \times 2 - 1 = 4 - 1 = 3.$$
Vérification : $3 \times 2 + 2 \times 3 = 6 + 6 = 12$ et $2 \times 2 - 3 = 4 - 3 = 1$. Le couple solution est $(2\,;\,3)$, donc $y = 3$.

> **Conclusion.** L'ordonnée du couple solution est $\boxed{3}$.
`,
  "2nde-droites-ex24": r`
**Étape 1 — Identifier les coefficients et un vecteur normal.**
La droite $d$ a pour équation cartésienne $5x - 2y + 1 = 0$, de la forme $ax + by + c = 0$ avec $a = 5$, $b = -2$ et $c = 1$. Un vecteur normal à $d$ est donc $\vec n(a\,;\,b) = (5\,;\,-2)$.

**Étape 2 — Construire un vecteur directeur.**
Pour l'équation $ax + by + c = 0$, le vecteur $\vec u(-b\,;\,a)$ est directeur. Ici :
$$\vec u(-b\,;\,a) = (2\,;\,5).$$
On vérifie l'orthogonalité avec le vecteur normal :
$$\vec n \cdot \vec u = 5 \times 2 + (-2) \times 5 = 10 - 10 = 0.$$

**Étape 3 — Vérification et généralité.**
Tout vecteur colinéaire non nul à $(2\,;\,5)$ est aussi un vecteur directeur : $k(2\,;\,5)$ pour $k \ne 0$ convient. On peut aussi vérifier sur deux points : pour $x = 0$, $-2y + 1 = 0$ donne $y = \frac{1}{2}$ ; pour $x = 2$, $10 - 2y + 1 = 0$ donne $y = \frac{11}{2}$. Le déplacement correspondant est $\left(2\,;\,\frac{11}{2} - \frac{1}{2}\right) = (2\,;\,5)$.

> **Conclusion.** Les coordonnées d'un vecteur directeur de $d$ sont $\boxed{(2\,;\,5)}$.
`,
  "2nde-droites-ex25": r`
**Étape 1 — Calculer le coefficient directeur.**
Un vecteur directeur $\vec u(1\,;\,4)$ indique que, quand l'abscisse augmente de $1$, l'ordonnée augmente de $4$. Le coefficient directeur est donc
$$m = \frac{\Delta y}{\Delta x} = \frac{4}{1} = 4.$$

**Étape 2 — Écrire l'équation réduite.**
La droite $d$ a donc une équation de la forme $y = 4x + b$, où $b$ est l'ordonnée à l'origine que l'on cherche.

**Étape 3 — Déterminer $b$ avec $A(2\,;\,-1)$.**
Comme $A$ appartient à $d$ :
$$-1 = 4 \times 2 + b \iff -1 = 8 + b \iff b = -1 - 8 = -9.$$
Ainsi $d : y = 4x - 9$.

**Étape 4 — Vérification.**
Le point $A(2\,;\,-1)$ vérifie $4 \times 2 - 9 = -1$. Pour le vecteur directeur, en passant de $x = 2$ à $x = 3$, l'ordonnée passe de $-1$ à $4 \times 3 - 9 = 3$, soit une variation de $3 - (-1) = 4$ : le déplacement est bien $(1\,;\,4)$.

> **Conclusion.** L'ordonnée à l'origine de la droite $d$ est $\boxed{-9}$.
`,
  "2nde-droites-ex26": r`
**Étape 1 — Calculer le coefficient directeur.**
Avec $A(-1\,;\,4)$ et $B(3\,;\,0)$ :
$$a = \frac{y_B - y_A}{x_B - x_A} = \frac{0 - 4}{3 - (-1)} = \frac{-4}{3 + 1} = \frac{-4}{4} = -1.$$
L'équation réduite est donc de la forme $y = -x + b$.

**Étape 2 — Déterminer $b$ avec le point $B(3\,;\,0)$.**
Comme $B$ appartient à la droite :
$$0 = -3 + b \iff b = 3.$$
L'équation réduite est donc $y = -x + 3$.

**Étape 3 — Vérification avec $A$ et $B$.**
Pour $A(-1\,;\,4)$ : $-(-1) + 3 = 1 + 3 = 4$. Pour $B(3\,;\,0)$ : $-3 + 3 = 0$. Les deux points vérifient bien l'équation $y = -x + 3$.

**Étape 4 — Répondre à la question posée.**
L'énoncé demande uniquement l'expression $ax + b$ en fonction de $x$, c'est-à-dire le membre de droite sans écrire « $y = $ ». L'expression à saisir est $-x + 3$.

> **Conclusion.** L'équation réduite est $y = -x + 3$, donc l'expression à saisir est $\boxed{-x+3}$.
`,
  "2nde-droites-ex27": r`
**Étape 1 — Repérer une combinaison simple des deux équations.**
Le système est
$$\begin{cases} 2x - 3y = 5 & (1) \\ -4x + 6y = 3 & (2) \end{cases}$$
Les coefficients de $(x\,;\,y)$ dans $(2)$ valent $-4$ et $6$, soit $-2$ fois ceux de $(1)$ : $(-4\,;\,6) = -2 \times (2\,;\,-3)$.

**Étape 2 — Multiplier la première équation par $-2$.**
En multipliant les deux membres de $(1)$ par $-2$ :
$$-2(2x - 3y) = -2 \times 5 \iff -4x + 6y = -10.$$

**Étape 3 — Mettre en évidence la contradiction.**
Le système équivaut donc à
$$\begin{cases} -4x + 6y = -10 \\ -4x + 6y = 3 \end{cases}$$
Les deux équations imposeraient simultanément $-4x + 6y = -10$ et $-4x + 6y = 3$, donc $-10 = 3$, ce qui est impossible. Le système n'admet aucune solution.

**Étape 4 — Interprétation géométrique et élimination des autres propositions.**
Les droites $2x - 3y - 5 = 0$ et $-4x + 6y - 3 = 0$ ont des couples de coefficients $(a\,;\,b)$ proportionnels (rapport $-2$), mais pas les termes constants : elles sont strictement parallèles. Ainsi :
- A « une unique solution » est faux : deux droites parallèles distinctes ne se coupent pas ;
- C « exactement deux solutions » est faux : un système linéaire ne peut pas avoir exactement deux solutions ;
- D « une infinité de solutions » est faux, car les droites seraient alors confondues, ce qui imposerait que la seconde équation soit un multiple complet de la première (en particulier $-2 \times 5 = 3$, faux).

> **Conclusion.** La bonne réponse est la proposition B : « Il n'admet aucune solution. »
`,
  "2nde-droites-ex28": r`
**Étape 1 — Exprimer $x$ en fonction de $y$.**
Le système formé par les deux équations cartésiennes est
$$\begin{cases} 3x - 2y + 4 = 0 & (1) \\ x + 4y - 14 = 0 & (2) \end{cases}$$
De $(2)$, on tire $x = 14 - 4y$.

**Étape 2 — Substituer dans la première équation.**
$$3(14 - 4y) - 2y + 4 = 0.$$
En développant :
$$42 - 12y - 2y + 4 = 0 \iff 46 - 14y = 0 \iff 14y = 46 \iff y = \frac{46}{14} = \frac{23}{7}.$$

**Étape 3 — Calculer l'abscisse $x$.**
On remplace $y = \frac{23}{7}$ dans $x = 14 - 4y$ :
$$x = 14 - 4 \times \frac{23}{7} = \frac{98}{7} - \frac{92}{7} = \frac{6}{7}.$$

**Étape 4 — Vérification et valeur approchée.**
Dans $d_1$ : $3 \times \frac{6}{7} - 2 \times \frac{23}{7} + 4 = \frac{18}{7} - \frac{46}{7} + \frac{28}{7} = 0$. Dans $d_2$ : $\frac{6}{7} + 4 \times \frac{23}{7} - 14 = \frac{6}{7} + \frac{92}{7} - \frac{98}{7} = 0$. Le point d'intersection est $M\left(\frac{6}{7}\,;\,\frac{23}{7}\right)$. Or $6 \div 7 = 0{,}857142\ldots$, donc $x_M = \frac{6}{7} \approx 0{,}857$.

> **Conclusion.** L'abscisse du point $M$ est $\boxed{\dfrac{6}{7} \approx 0{,}857}$.
`,
  "2nde-droites-ex29": r`
**Étape 1 — Traduire « aucune solution » en termes de droites.**
Le système
$$\begin{cases} 2x + 3y = 4 \\ mx - 6y = 1 \end{cases}$$
représente deux droites d'équations cartésiennes $2x + 3y - 4 = 0$ et $mx - 6y - 1 = 0$. Un système de deux équations à deux inconnues n'a aucune solution lorsque ces droites sont strictement parallèles : leurs vecteurs normaux $(2\,;\,3)$ et $(m\,;\,-6)$ doivent être colinéaires, sans que les équations soient proportionnelles en entier.

**Étape 2 — Écrire la condition de colinéarité.**
Les couples $(2\,;\,3)$ et $(m\,;\,-6)$ sont colinéaires si et seulement si leur déterminant est nul :
$$2 \times (-6) - 3 \times m = 0 \iff -12 - 3m = 0 \iff -3m = 12 \iff m = -4.$$

**Étape 3 — Vérifier que les droites ne sont pas confondues pour $m = -4$.**
Pour $m = -4$, le système devient
$$\begin{cases} 2x + 3y = 4 \\ -4x - 6y = 1 \end{cases}$$
En multipliant la première équation par $-2$, on obtient $-4x - 6y = -8$. La seconde imposerait $-4x - 6y = 1$, donc $-8 = 1$, ce qui est impossible. Les droites sont bien strictement parallèles et le système n'a aucune solution.

**Étape 4 — Contrôler les autres valeurs de $m$.**
Si $m \ne -4$, le déterminant $2 \times (-6) - 3m = -12 - 3m$ est non nul : les droites ne sont pas parallèles, elles se coupent en un unique point et le système admet une unique solution. La seule valeur qui donne aucune solution est donc $m = -4$.

> **Conclusion.** La valeur du paramètre est $\boxed{-4}$.
`,
  "2nde-droites-ex30": r`
**Étape 1 — Analyser l'affirmation A.**
« Si deux droites ont le même coefficient directeur, alors elles sont parallèles. » Deux droites qui ont le même coefficient directeur ont la même direction ; elles sont donc parallèles (au sens large, c'est-à-dire parallèles ou confondues). L'affirmation A est vraie.

**Étape 2 — Analyser l'affirmation B.**
« Deux droites parallèles ont nécessairement la même ordonnée à l'origine. » C'est faux : les droites $y = 2x + 1$ et $y = 2x + 3$ ont le même coefficient directeur $2$, donc elles sont parallèles, mais leurs ordonnées à l'origine sont $1$ et $3$, qui sont différentes. Deux droites parallèles qui ont la même ordonnée à l'origine sont en fait confondues.

**Étape 3 — Analyser l'affirmation C.**
Pour la droite $3x + 2y - 1 = 0$, on a $a = 3$ et $b = 2$. Un vecteur directeur est $\vec u(-b\,;\,a) = (-2\,;\,3)$. Or $(2\,;\,-3) = -1 \times (-2\,;\,3)$ : ce vecteur est colinéaire à $\vec u$ et non nul, donc c'est aussi un vecteur directeur. On vérifie avec le vecteur normal $\vec n(3\,;\,2)$ : $3 \times 2 + 2 \times (-3) = 6 - 6 = 0$. L'affirmation C est vraie.

**Étape 4 — Analyser l'affirmation D.**
« Les droites $y = 2x + 1$ et $y = 2x + 3$ sont sécantes. » Elles ont le même coefficient directeur $2$ et des ordonnées à l'origine différentes ($1 \ne 3$) : elles sont strictement parallèles. D'ailleurs $2x + 1 = 2x + 3$ donnerait $1 = 3$, impossible. L'affirmation D est fausse.

**Étape 5 — Analyser l'affirmation E.**
Le point $(1\,;\,2)$ appartient à la droite $2x - y = 0$ si et seulement si ses coordonnées vérifient l'équation : $2 \times 1 - 2 = 2 - 2 = 0$. C'est vrai, donc l'affirmation E est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si deux droites ont le même coefficient directeur, alors elles sont parallèles. », la proposition C : « Le vecteur $(2\,;\,-3)$ est un vecteur directeur de la droite d'équation $3x + 2y - 1 = 0$. » et la proposition E : « Le point $(1\,;\,2)$ appartient à la droite d'équation $2x - y = 0$. »
`,
};
