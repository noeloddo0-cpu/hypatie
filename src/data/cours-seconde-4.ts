import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Seconde, chapitres « Droites du plan et systèmes » et
 * « Fonctions, image, antécédent et fonctions de référence ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursSeconde4: Record<string, CoursePack> = {
  "2nde-droites": {
    objectives: [
      "Reconnaître et utiliser l'équation réduite $y = mx + p$ d'une droite, ainsi que le cas des droites verticales",
      "Déterminer une équation cartésienne ou réduite de droite à partir d'un point et d'un vecteur directeur, ou de deux points",
      "Lire un vecteur directeur, un vecteur normal et le coefficient directeur à partir d'une équation",
      "Étudier la position relative de deux droites : sécantes, parallèles, confondues ou perpendiculaires",
      "Déterminer les coordonnées du point d'intersection de deux droites sécantes",
      "Résoudre un système linéaire $2 \\times 2$ par substitution ou par combinaison linéaire",
      "Discuter un système à l'aide de son déterminant et interpréter chaque cas géométriquement",
    ],
    sections: [
      {
        title: "Introduction : de la droite géométrique à l'équation",
        body: r`Une droite est d'abord un objet géométrique : une ligne infinie, sans épaisseur, entièrement déterminée par deux points distincts. L'objectif de ce chapitre est de la décrire **par une équation**, c'est-à-dire par une condition algébrique portant sur les coordonnées $x$ et $y$ de ses points. On passe ainsi d'une figure à un calcul : le parallélisme devient une égalité de coefficients, une intersection devient la solution d'un système, et une droite inconnue se détermine à partir de données numériques.

**Prérequis.** Repère du plan et coordonnées d'un point ; vecteurs, coordonnées et déterminant (chapitre 6) ; équations du premier degré et systèmes étudiés au collège.

**Ce que tu dois savoir faire à la fin du chapitre.** Traduire un énoncé géométrique en équation, lire immédiatement une équation de droite, résoudre un système sans erreur de signe et interpréter le nombre de solutions d'un système comme une position relative de deux droites.

Les grands lycées attendent une **rédaction rigoureuse** : on annonce la forme cherchée, on justifie l'appartenance d'un point par un calcul, on conclut par une phrase. Une équation de droite fausse d'un signe fait échouer tout le reste de l'exercice : la vérification systématique est la meilleure assurance.`,
      },
      {
        title: "1. Équation réduite d'une droite",
        body: r`Travaillons dans un repère du plan muni d'un repère $(O;\vec\imath,\vec\jmath)$. Pour une droite $d$ **non parallèle à l'axe des ordonnées** (on dit aussi non verticale), il existe un unique couple de réels $(m;p)$ tel que :
$$d : y = mx + p.$$
C'est l'**équation réduite** de $d$. Le réel $m$ est le **coefficient directeur** (ou la **pente**) de $d$ ; le réel $p$ est son **ordonnée à l'origine**.

**Pourquoi l'unicité ?** La droite $d$ coupe l'axe des ordonnées en un point unique : deux points distincts de $d$ ne peuvent pas avoir la même abscisse $0$, sinon $d$ serait la droite verticale $x = 0$. L'ordonnée de ce point est donc $p$. Ensuite, la droite coupe la droite $x = 1$ en un point unique d'ordonnée $m + p$, ce qui fixe $m$. Ainsi $m$ et $p$ sont bien déterminés par $d$.

**Cas particuliers.**
- Si $m = 0$, l'équation est $y = p$ : la droite est **horizontale**.
- Une droite **verticale** a une équation de la forme $x = k$ (tous ses points ont la même abscisse $k$). Elle n'a **pas de coefficient directeur** : on ne peut pas l'écrire $y = mx + p$.

**Deux points donnent l'équation.** Si $A(x_A;y_A)$ et $B(x_B;y_B)$ sont deux points distincts de $d$ avec $x_A \ne x_B$ :
$$m = \frac{y_B - y_A}{x_B - x_A}, \qquad p = y_A - m x_A.$$
En effet, $A$ et $B$ vérifient $y_A = m x_A + p$ et $y_B = m x_B + p$ ; en soustrayant, $y_B - y_A = m(x_B - x_A)$, donc $m$ est le quotient annoncé, puis $p = y_A - m x_A$.

**Exemple.** $A(1;2)$ et $B(3;8)$ : $m = \frac{8-2}{3-1} = \frac{6}{2} = 3$, puis $p = 2 - 3 \times 1 = -1$. Donc $(AB) : y = 3x - 1$. On vérifie avec $B$ : $3 \times 3 - 1 = 8$.

**Exemple.** $A(-1;3)$ et $B(2;-3)$ : $m = \frac{-3-3}{2-(-1)} = \frac{-6}{3} = -2$, $p = 3 - (-2) \times (-1) = 3 - 2 = 1$. Donc $(AB) : y = -2x + 1$.

**Exemple.** $A(2;1)$ et $B(2;5)$ ont la même abscisse : la droite $(AB)$ est verticale et son équation est $x = 2$.

> **Erreur classique.** Écrire $y = mx + p$ pour une droite verticale, ou croire qu'une droite horizontale n'a pas de coefficient directeur : une droite horizontale a pour coefficient directeur $0$, tandis qu'une droite verticale n'en a pas.`,
      },
      {
        title: "2. Équation cartésienne d'une droite",
        body: r`Soient $a, b, c$ trois réels tels que $(a;b) \ne (0;0)$, c'est-à-dire $a \ne 0$ ou $b \ne 0$. L'équation
$$ax + by + c = 0$$
est une **équation cartésienne** de la droite $d$ formée des points $M(x;y)$ tels que $ax + by + c = 0$.

**Théorème.** Toute droite du plan admet une équation cartésienne de cette forme, et réciproquement l'ensemble des solutions de $ax + by + c = 0$ avec $(a;b) \ne (0;0)$ est une droite.

**Démonstration.** Soient $A(x_A;y_A)$ et $B(x_B;y_B)$ deux points distincts de $d$. Un point $M(x;y)$ appartient à $(AB)$ si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AM}$ sont colinéaires, c'est-à-dire si et seulement si leur déterminant est nul :
$$(x_B - x_A)(y - y_A) - (y_B - y_A)(x - x_A) = 0.$$
En développant :
$$-(y_B - y_A)\,x + (x_B - x_A)\,y + (y_B - y_A)x_A - (x_B - x_A)y_A = 0.$$
C'est bien de la forme $ax + by + c = 0$ avec $a = -(y_B - y_A)$ et $b = x_B - x_A$. Comme $A \ne B$, les réels $a$ et $b$ ne sont pas tous deux nuls.

Réciproquement, si $b \ne 0$, l'équation équivaut à $y = -\frac{a}{b}x - \frac{c}{b}$ : c'est une droite non verticale, de coefficient directeur $-\frac{a}{b}$ et d'ordonnée à l'origine $-\frac{c}{b}$. Si $b = 0$, alors $a \ne 0$ et l'équation équivaut à $x = -\frac{c}{a}$ : c'est une droite verticale. Dans les deux cas, on obtient bien une droite.

**Lien avec l'équation réduite.** Si $b \ne 0$ :
$$ax + by + c = 0 \iff y = -\frac{a}{b}x - \frac{c}{b}, \qquad m = -\frac{a}{b}, \quad p = -\frac{c}{b}.$$
Si $b = 0$, la droite est verticale et son équation réduite n'existe pas.

**Exemple.** $2x - 3y + 1 = 0$ : ici $b = -3 \ne 0$, donc $y = \frac{2}{3}x + \frac{1}{3}$. Le coefficient directeur est $\frac{2}{3}$ et l'ordonnée à l'origine est $\frac{1}{3}$.

**Exemple.** $3x + 2 = 0$ équivaut à $x = -\frac{2}{3}$ : droite verticale. $2y - 5 = 0$ équivaut à $y = \frac{5}{2}$ : droite horizontale.

**Équations proportionnelles.** Si on multiplie les trois coefficients d'une équation cartésienne par un même réel $\lambda \ne 0$, on obtient une équation équivalente, qui décrit la même droite. Par exemple $x - 2y + 1 = 0$ et $-3x + 6y - 3 = 0$ sont proportionnelles (la seconde est $-3$ fois la première) et représentent la même droite. En revanche, $2x - y + 1 = 0$ et $-4x + 2y - 5 = 0$ ne sont pas proportionnelles : les deux premiers coefficients sont dans le rapport $-2$, mais $-2 \times 1 = -2 \ne -5$.

> **À retenir.** Une équation cartésienne n'est pas unique : seule la **proportionnalité** des trois coefficients caractérise une même droite.`,
      },
      {
        title: "3. Vecteurs directeurs et vecteurs normaux",
        body: r`**Définition.** Un **vecteur directeur** d'une droite $d$ est un vecteur non nul $\vec u$ tel que, pour tous points $A$ et $B$ de $d$ distincts, $\overrightarrow{AB}$ est colinéaire à $\vec u$. Autrement dit, $\vec u$ donne la **direction** de $d$.

**Théorème.** La droite $d : ax + by + c = 0$, avec $(a;b) \ne (0;0)$, admet pour vecteur directeur
$$\vec u(-b\,;\,a).$$

**Démonstration.** Choisissons un point $A(x_A;y_A)$ de $d$ et posons $B = A + \vec u$, c'est-à-dire $B(x_A - b\,;\,y_A + a)$. Alors
$$a(x_A - b) + b(y_A + a) + c = ax_A + by_A + c - ab + ab = 0,$$
donc $B$ appartient à $d$. Ainsi $\overrightarrow{AB} = \vec u$ est bien un vecteur directeur de $d$. De plus $\vec u \ne \vec 0$ puisque $(a;b) \ne (0;0)$.

**Propriété.** Si $\vec u$ est un vecteur directeur de $d$, alors les vecteurs directeurs de $d$ sont exactement les vecteurs $\lambda \vec u$ avec $\lambda \ne 0$. En particulier, un vecteur directeur n'est jamais unique : on peut le multiplier par n'importe quel réel non nul, et le changer en son opposé.

**Exemple.** Pour $2x - 3y + 1 = 0$, on a $a = 2$ et $b = -3$, donc $\vec u(-b\,;\,a) = (3\,;\,2)$ est un vecteur directeur. Vérification : $2 \times 3 - 3 \times 2 = 0$.

**Vecteur directeur et pente.** La droite $y = mx + p$ s'écrit $mx - y + p = 0$ : le vecteur $(1\,;\,m)$ est directeur. Interprétation : lorsqu'on augmente l'abscisse de $1$, l'ordonnée augmente de $m$.

**Vecteur normal.** Dans un repère **orthonormé**, on dit qu'un vecteur non nul $\vec n$ est **normal** à $d$ s'il est orthogonal à tout vecteur directeur de $d$. Pour $d : ax + by + c = 0$, le vecteur
$$\vec n(a\,;\,b)$$
est normal à $d$. En effet, avec $\vec u(-b\,;\,a)$, on a $a \times (-b) + b \times a = 0$ ; le critère d'orthogonalité est démontré dans l'approfondissement.

**Exemple.** Pour $3x + 4y - 5 = 0$ : $\vec u(-4\,;\,3)$ est directeur et $\vec n(3\,;\,4)$ est normal. On vérifie $3 \times (-4) + 4 \times 3 = 0$.

> **Piège fréquent.** Pour $ax + by + c = 0$, le couple $(a\,;\,b)$ est un vecteur **normal**, pas un vecteur directeur. Le vecteur directeur est $(-b\,;\,a)$ (ou $(b\,;-a)$). Pour $2x - 3y + 1 = 0$, $(2\,;-3)$ n'est pas directeur : $2 \times 2 - 3 \times (-3) = 13 \ne 0$.

> **Remarque.** La formule $\vec u(-b\,;\,a)$ reste vraie dans tout repère. En revanche, la notion de vecteur normal au sens géométrique (orthogonalité) suppose un repère orthonormé.`,
      },
      {
        title: "4. Coefficient directeur et lecture graphique",
        body: r`Dans un repère du plan, le **coefficient directeur** d'une droite non verticale est le réel $m$ de son équation réduite $y = mx + p$. Pour deux points distincts $A$ et $B$ de la droite avec $x_A \ne x_B$ :
$$m = \frac{y_B - y_A}{x_B - x_A} = \frac{\Delta y}{\Delta x}.$$
Le quotient ne dépend pas des points choisis, précisément parce que la droite a une équation $y = mx + p$.

**Interprétation graphique.** Dans un repère où l'axe des abscisses est orienté vers la droite et l'axe des ordonnées vers le haut :
- si $m > 0$, la droite « monte » : $y$ augmente quand $x$ augmente ;
- si $m < 0$, la droite « descend » : $y$ diminue quand $x$ augmente ;
- si $m = 0$, la droite est horizontale.

En effet, si deux points de la droite ont pour abscisses $x$ et $x + 1$, la différence de leurs ordonnées vaut $m(x+1) + p - (mx + p) = m$.

**Ordonnée à l'origine.** $p = f(0)$ est l'ordonnée du point d'intersection de la droite avec l'axe des ordonnées : la droite passe par $(0\,;\,p)$. L'**abscisse à l'origine** (intersection avec l'axe des abscisses) vaut $-\frac{p}{m}$ lorsque $m \ne 0$, car $mx + p = 0$ équivaut à $x = -\frac{p}{m}$.

**Exemple.** $d : y = -2x + 1$. Coefficient directeur $-2$, ordonnée à l'origine $1$. La droite passe par $(0\,;\,1)$ et, pour $x = 1$, par $(1\,;-1)$. Abscisse à l'origine : $-2x + 1 = 0$ donne $x = \frac{1}{2}$.

**Exemple.** $d : 3x + 4y - 5 = 0$ donne $y = -\frac{3}{4}x + \frac{5}{4}$ : coefficient directeur $-\frac{3}{4}$, ordonnée à l'origine $\frac{5}{4}$.

**Exemple de lecture.** $A(-1\,;\,3)$ et $B(2\,;\,-3)$ sont sur $d$ : $m = \frac{-3-3}{2-(-1)} = -2$ et $p = 3 - (-2) \times (-1) = 1$, donc $d : y = -2x + 1$.

**Deux droites et un même coefficient.** Deux droites non verticales ont le même coefficient directeur si et seulement si elles sont parallèles (c'est le critère du paragraphe 5). En particulier, pour trouver l'équation de la parallèle à $d : y = mx + p$ passant par $A(x_A;y_A)$, on écrit $y = mx + p'$ et on détermine $p'$ avec les coordonnées de $A$ : $p' = y_A - m x_A$.

> **Attention.** Le coefficient directeur dépend du repère et des unités choisies sur les axes : il mesure une variation d'ordonnée pour une variation d'abscisse, pas un angle en degrés. Une droite verticale n'a pas de coefficient directeur : on ne parle pas de « pente infinie ».`,
      },
      {
        title: "5. Positions relatives de deux droites",
        body: r`Soient $d : ax + by + c = 0$ et $d' : a'x + b'y + c' = 0$ deux droites, avec $(a;b) \ne (0;0)$ et $(a';b') \ne (0;0)$.

**Définitions.** Deux droites sont **sécantes** lorsqu'elles ont un unique point commun. Elles sont **parallèles** lorsqu'elles ont la même direction, c'est-à-dire lorsque leurs vecteurs directeurs sont colinéaires. Deux droites parallèles sont soit **strictement parallèles** (aucun point commun), soit **confondues** (mêmes points, donc une infinité de points communs).

**Théorème (parallélisme).** $d$ et $d'$ sont parallèles si et seulement si
$$a b' - a' b = 0.$$

**Démonstration.** Des vecteurs directeurs sont $\vec u(-b\,;\,a)$ et $\vec u'(-b'\,;\,a')$. Les droites sont parallèles si et seulement si $\vec u$ et $\vec u'$ sont colinéaires, c'est-à-dire si et seulement si leur déterminant est nul :
$$\det(\vec u,\vec u') = (-b) \times a' - (-b') \times a = a b' - a' b = 0.$$

En particulier, pour deux droites non verticales $y = mx + p$ et $y = m'x + p'$ : elles sont parallèles si et seulement si $m = m'$. De plus :
- si $m = m'$ et $p = p'$, les droites sont **confondues** ;
- si $m = m'$ et $p \ne p'$, elles sont **strictement parallèles**.

**Exemple.** $d : 3x - 2y + 1 = 0$ et $d' : -6x + 4y - 3 = 0$. On calcule $a b' - a' b = 3 \times 4 - (-6) \times (-2) = 12 - 12 = 0$ : les droites sont parallèles. Les coefficients $(a';b')$ valent $-2(a;b)$ ; comme $-2 \times 1 = -2 \ne -3$, les équations ne sont pas proportionnelles : les droites sont strictement parallèles.

**Exemple.** $x - 2y + 1 = 0$ et $-3x + 6y - 3 = 0$ : la seconde équation est $-3$ fois la première, les droites sont confondues.

**Droites perpendiculaires.** Dans un repère **orthonormé**, deux droites non verticales $y = mx + p$ et $y = m'x + p'$ sont **perpendiculaires** si et seulement si
$$m m' = -1.$$
Plus généralement, $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont perpendiculaires si et seulement si
$$a a' + b b' = 0.$$
En effet, le critère d'orthogonalité des vecteurs (voir approfondissement) appliqué aux vecteurs directeurs $(-b\,;\,a)$ et $(-b'\,;\,a')$ donne $(-b)(-b') + a a' = a a' + b b' = 0$. Pour les équations réduites, les vecteurs directeurs $(1\,;\,m)$ et $(1\,;\,m')$ donnent $1 + m m' = 0$.

**Exemple.** $2x - 3y + 1 = 0$ et $3x + 2y - 5 = 0$ : $a a' + b b' = 2 \times 3 + (-3) \times 2 = 0$, les droites sont perpendiculaires. Ce critère couvre aussi le cas d'une droite verticale et d'une droite horizontale : $x = k$ et $y = p$ donnent $1 \times 0 + 0 \times 1 = 0$.

> **Attention.** La condition $m m' = -1$ suppose que les deux droites ont un coefficient directeur. Elle ne s'applique pas à une droite verticale. De plus, les deux coefficients directeurs doivent être **non nuls et de signes opposés** : si $m = 2$, alors $m' = -\frac{1}{2}$, et non $\frac{1}{2}$.`,
      },
      {
        title: "6. Intersection de deux droites et systèmes linéaires",
        body: r`Soient $d : ax + by + c = 0$ et $d' : a'x + b'y + c' = 0$. Dire que $M(x;y)$ appartient à la fois à $d$ et à $d'$ équivaut à dire que le couple $(x;y)$ vérifie **les deux équations** :
$$\begin{cases} ax + by + c = 0 \\ a'x + b'y + c' = 0 \end{cases}$$
On est donc ramené à la résolution d'un **système de deux équations linéaires à deux inconnues** $x$ et $y$.

> **Théorème (trois cas).** Deux droites du plan sont dans l'une et une seule des situations suivantes :
> - elles sont sécantes : le système admet un **unique** couple solution $(x_0;y_0)$ ;
> - elles sont strictement parallèles : le système n'admet **aucune** solution ;
> - elles sont confondues : le système admet une **infinité** de solutions (tous les points de la droite commune).

**Justification géométrique.** Si $d$ et $d'$ ne sont pas parallèles, elles se coupent en un unique point (résultat admis de la géométrie du collège), d'où l'unique solution. Si elles sont strictement parallèles, aucun point commun, donc aucune solution. Si elles sont confondues, tout point de cette droite est solution : il y a une infinité de couples solutions.

**Exemple (sécantes).** $d : y = 3x - 2$ et $d' : y = -x + 6$. Un point commun vérifie $3x - 2 = -x + 6$, donc $4x = 8$, $x = 2$, puis $y = 3 \times 2 - 2 = 4$. L'unique point d'intersection est $(2\,;\,4)$. On vérifie aussi dans $d'$ : $-2 + 6 = 4$.

**Exemple (confondues).** $2x - y + 1 = 0$ et $4x - 2y + 2 = 0$ : la seconde équation est le double de la première, les droites sont confondues. Les solutions sont tous les couples $(x\,;\,2x+1)$ avec $x \in \mathbb{R}$.

**Exemple (strictement parallèles).** $2x - y + 1 = 0$ et $4x - 2y - 2 = 0$ : la seconde est le double de la première sauf pour le terme constant ($-2 \ne 2 \times 1$). Les droites sont strictement parallèles, le système n'a aucune solution.

**Méthode de résolution.** On peut toujours :
- **substituer** : exprimer une inconnue en fonction de l'autre à partir d'une équation, puis remplacer dans l'autre ;
- **combiner** : multiplier les équations par des constantes non nulles et les additionner pour éliminer une inconnue.

Le paragraphe suivant détaille ces deux méthodes, et le paragraphe 8 donne la méthode universelle du déterminant.

> **Piège.** Résoudre le système, ce n'est pas seulement trouver $x$ : il faut trouver le **couple** $(x\,;\,y)$ et vérifier que ce couple satisfait bien les deux équations de départ.`,
      },
      {
        title: "7. Résolution d'un système : substitution et combinaison",
        body: r`Écrivons le système sous la forme
$$\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$$
(les éventuels termes constants ont été passés à droite ; si les équations sont données sous la forme $ax+by+c=0$, on écrit $ax+by = -c$).

**Substitution.** On isole une inconnue dans l'équation la plus simple, puis on reporte l'expression obtenue dans l'autre équation.

**Exemple.** $\begin{cases} x + 2y = 5 \\ 3x - y = 1 \end{cases}$. La seconde équation donne $y = 3x - 1$. En remplaçant dans la première : $x + 2(3x - 1) = 5$, soit $7x - 2 = 5$, donc $7x = 7$ et $x = 1$. Alors $y = 3 \times 1 - 1 = 2$. La solution est $(1\,;\,2)$. Vérification : $1 + 2 \times 2 = 5$ et $3 - 2 = 1$.

**Combinaison linéaire.** On multiplie chaque équation par un réel bien choisi, puis on additionne (ou soustrait) pour éliminer une inconnue.

**Exemple.** $\begin{cases} 3x + 2y = 12 \\ 2x - 3y = -5 \end{cases}$. Pour éliminer $y$, on multiplie la première par $3$ et la seconde par $2$ :
$$\begin{cases} 9x + 6y = 36 \\ 4x - 6y = -10 \end{cases}$$
En additionnant : $13x = 26$, donc $x = 2$. On reporte dans $3x + 2y = 12$ : $6 + 2y = 12$, donc $y = 3$. La solution est $(2\,;\,3)$. Vérification dans la seconde : $2 \times 2 - 3 \times 3 = 4 - 9 = -5$.

**Pourquoi ces opérations sont-elles légitimes ?** Multiplier une équation par un réel non nul ne modifie pas son ensemble de solutions. Remplacer une équation par la somme de cette équation et d'un multiple non nul de l'autre est une transformation **réversible** : on récupère le système de départ en soustrayant le même multiple. Ainsi on ne perd ni n'ajoute aucune solution. En particulier, il ne faut jamais multiplier une équation par $0$.

**Systèmes sans solution unique.** Reprenons $\begin{cases} 2x - y = 1 \\ 6x - 3y = 4 \end{cases}$. En multipliant la première par $3$ : $6x - 3y = 3$. En la soustrayant à la seconde, on obtient $0 = 1$, qui est impossible : le système n'a pas de solution (droites strictement parallèles).

Avec $\begin{cases} 2x - y = 1 \\ 6x - 3y = 3 \end{cases}$, la seconde est le triple de la première : les deux équations disent la même chose. Les solutions sont tous les couples $(x\,;\,2x - 1)$ avec $x \in \mathbb{R}$ (droites confondues).

> **Rédaction attendue.** On écrit les équivalences : $\iff$, puis on conclut par « l'ensemble des solutions est $S = \{(2\,;\,3)\}$ ». Pour un système qui a une infinité de solutions, on donne la forme générale $S = \{(t\,;\,2t-1) \mid t \in \mathbb{R}\}$.`,
      },
      {
        title: "8. Déterminant et discussion complète d'un système",
        body: r`Pour le système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, on appelle **déterminant du système** le nombre
$$D = a b' - a' b.$$
On pose aussi
$$D_x = c b' - c' b, \qquad D_y = a c' - a' c.$$

> **Théorème (règle de Cramer).** Si $D \ne 0$, le système admet une unique solution :
> $$x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}.$$

**Démonstration.** Multiplions la première équation par $b'$ et la deuxième par $b$ :
$$a b' x + b b' y = c b', \qquad a' b x + b b' y = c' b.$$
En soustrayant la seconde de la première, on obtient $(a b' - a' b)x = c b' - c' b$, c'est-à-dire $D x = D_x$. Si $D \ne 0$, alors $x = \frac{D_x}{D}$. De la même façon, en multipliant la première par $a'$ et la deuxième par $a$ puis en soustrayant, on obtient $D y = D_y$, d'où $y = \frac{D_y}{D}$.

Il reste à vérifier que ce couple est bien solution. D'une part :
$$a D_x + b D_y = a(c b' - c' b) + b(a c' - a' c) = c(ab' - a'b) = c D,$$
donc $ax + by = \frac{a D_x + b D_y}{D} = c$. D'autre part :
$$a' D_x + b' D_y = a'(c b' - c' b) + b'(a c' - a' c) = c'(a b' - a' b) = c' D,$$
donc $a'x + b'y = c'$. Le couple proposé est donc bien l'unique solution.

**Exemple.** $\begin{cases} 3x - 2y = 5 \\ 4x + y = 14 \end{cases}$. On a $D = 3 \times 1 - 4 \times (-2) = 3 + 8 = 11$, $D_x = 5 \times 1 - 14 \times (-2) = 5 + 28 = 33$, $D_y = 3 \times 14 - 4 \times 5 = 42 - 20 = 22$. Donc $x = \frac{33}{11} = 3$ et $y = \frac{22}{11} = 2$. Solution : $(3\,;\,2)$. Vérification : $9 - 4 = 5$ et $12 + 2 = 14$.

**Cas $D = 0$.** Si $D = 0$, alors $ab' = a'b$, ce qui signifie que les vecteurs directeurs des deux droites sont colinéaires : les droites sont parallèles. Deux sous-cas :
- si $D_x \ne 0$ ou $D_y \ne 0$, le système est **incompatible** (aucune solution) : les droites sont strictement parallèles. En effet, si une solution existait, on aurait $D x = D_x$, soit $0 = D_x$, contradiction.
- si $D = D_x = D_y = 0$, les deux équations sont proportionnelles : les droites sont **confondues** et le système a une infinité de solutions.

**Exemple (incompatible).** $\begin{cases} 2x - y = 1 \\ 6x - 3y = 4 \end{cases}$ : $D = 2 \times (-3) - 6 \times (-1) = 0$ et $D_x = 1 \times (-3) - 4 \times (-1) = 1 \ne 0$. Aucune solution.

**Exemple (infinité de solutions).** $\begin{cases} 2x - y = 1 \\ 6x - 3y = 3 \end{cases}$ : $D = 0$, $D_x = -3 + 3 = 0$, $D_y = 2 \times 3 - 6 \times 1 = 0$. Les droites sont confondues et $S = \{(t\,;\,2t-1) \mid t \in \mathbb{R}\}$.

**Interprétation géométrique.** $D = 0$ signifie que les droites sont parallèles ; $D \ne 0$ qu'elles sont sécantes ; parmi les cas $D = 0$, $D_x \ne 0$ ou $D_y \ne 0$ correspond aux droites strictement parallèles, et $D = D_x = D_y = 0$ aux droites confondues.

> **À retenir.** $D = 0$ ne veut pas dire « pas de solution » : cela veut dire « pas de solution unique ». Il faut ensuite regarder $D_x$ et $D_y$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Donner une équation réduite à une droite verticale.** $x = k$ n'équivaut jamais à $y = mx + p$. Une droite verticale n'a pas de coefficient directeur ; une droite horizontale a un coefficient directeur nul.
- **Confondre vecteur directeur et vecteur normal.** Pour $ax+by+c=0$, un vecteur directeur est $(-b\,;\,a)$ et un vecteur normal est $(a\,;\,b)$. Pour $2x - 3y + 1 = 0$, $(2\,;-3)$ est normal et $(3\,;\,2)$ est directeur.
- **Se tromper de signe dans le vecteur directeur.** $u(-b\,;\,a)$ et $u(b\,;-a)$ sont tous deux directeurs (ils sont opposés), mais $(b\,;\,a)$ ou $(a\,;\,b)$ ne le sont pas en général.
- **Mal appliquer la formule du coefficient directeur.** $m = \frac{y_B - y_A}{x_B - x_A}$ : les différences doivent être prises dans le même ordre en haut et en bas. Écrire $\frac{y_A - y_B}{x_B - x_A}$ donne l'opposé de la pente.
- **Oublier le cas $x_A = x_B$.** Deux points de même abscisse définissent une droite verticale, pas une droite de coefficient directeur infini.
- **Confondre « parallèles » et « confondues ».** Il faut vérifier aussi les termes constants. $2x - y + 1 = 0$ et $-4x + 2y - 2 = 0$ sont confondues, tandis que $2x - y + 1 = 0$ et $-4x + 2y - 5 = 0$ sont strictement parallèles.
- **Croire que $D = 0$ implique l'absence de solution.** Avec $D = 0$, il y a soit aucune solution, soit une infinité ; seul un $D_x$ ou un $D_y$ non nul permet de conclure à l'absence de solution.
- **Inverser les formules de Cramer.** Pour $ax + by = c$ et $a'x + b'y = c'$, on a $D = ab' - a'b$, $D_x = cb' - c'b$, $D_y = ac' - a'c$. Une erreur de signe dans $D$ ou dans $D_x$ faux le résultat.
- **Ne pas vérifier la solution.** Un couple solution doit vérifier les **deux** équations de départ ; la vérification détecte la plupart des erreurs de calcul.
- **Oublier le cas $b = 0$ dans une équation cartésienne.** $ax + c = 0$ est une droite verticale, pas une droite de pente $-a$.
- **Croire que $mm' = -1$ est une condition de parallélisme.** $mm' = -1$ caractérise l'orthogonalité (pour deux droites non verticales) ; le parallélisme est $m = m'$.
- **Multiplier une équation par $x$ ou par une expression contenant l'inconnue.** Cette opération n'est pas réversible et introduit ou supprime des solutions.

> **Réflexe.** Avant de conclure, demande-toi : ai-je traité le cas vertical ? Ai-je vérifié que mes coefficients ne sont pas tous nuls ? Ma solution vérifie-t-elle les équations de départ ?`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent parfois le programme strict de Seconde, mais ils sont accessibles et reviennent régulièrement dans les devoirs des grands lycées. Chaque résultat est démontré.

**A. Équation cartésienne à partir d'un point et d'un vecteur directeur.** Soit $d$ la droite passant par $A(x_A;y_A)$ et de vecteur directeur $\vec u(p\,;\,q) \ne (0\,;\,0)$. Un point $M(x;y)$ est sur $d$ si et seulement si $\overrightarrow{AM}(x-x_A\,;\,y-y_A)$ est colinéaire à $\vec u$, c'est-à-dire si et seulement si
$$p(y - y_A) - q(x - x_A) = 0.$$
En développant : $-qx + py + qx_A - py_A = 0$. Donc $d$ a pour équation cartésienne
$$-qx + py + (qx_A - py_A) = 0,$$
c'est-à-dire $a = -q$, $b = p$, $c = qx_A - py_A$. Cette formule fonctionne aussi lorsque $p = 0$ (droite verticale). *Exemple.* $A(2\,;\,-1)$ et $\vec u(-1\,;\,3)$, donc $p = -1$ et $q = 3$. On obtient $a = -q = -3$, $b = p = -1$ et $c = qx_A - py_A = 3 \times 2 - (-1) \times (-1) = 6 - 1 = 5$. L'équation est $-3x - y + 5 = 0$, soit $3x + y - 5 = 0$ en multipliant par $-1$. Vérifications : $3 \times 2 + (-1) - 5 = 0$, et un vecteur directeur est $(-b\,;\,a) = (-1\,;\,3) = \vec u$.

**B. Unicité à proportionnalité près.** Si $ax + by + c = 0$ et $a'x + b'y + c' = 0$ décrivent la même droite $d$, alors les triplets $(a;b;c)$ et $(a';b';c')$ sont proportionnels. *Démonstration.* Soit $\vec u(p;q)$ un vecteur directeur de $d$. Les deux équations sont vérifiées par $A$ et $A + \vec u$, donc en soustrayant : $ap + bq = 0$ et $a'p + b'q = 0$. Si $q \ne 0$, alors $b = -a\frac{p}{q}$ et $(a;b) = \frac{a}{q}(q;-p)$, de même $(a';b') = \frac{a'}{q}(q;-p)$ ; si $a \ne 0$, $(a';b') = \mu(a;b)$ avec $\mu = \frac{a'}{a}$. Si $a = 0$, alors $b \ne 0$ et les deux équations donnent $x = -\frac{c}{b}$ et $x = -\frac{c'}{b'}$, donc les triplets sont encore proportionnels. Dans tous les cas, $(a';b';c') = \mu(a;b;c)$ : en écrivant l'égalité des équations en un point de $d$, on obtient $c' = \mu c$.

**C. Orthogonalité et produit scalaire (en germe).** Pour deux vecteurs $\vec u(p;q)$ et $\vec v(p';q')$, posons $\vec u \cdot \vec v = pp' + qq'$. Dans un repère orthonormé, $\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u \cdot \vec v = 0$. *Démonstration (théorème de Pythagore).* Soient $O$ l'origine, $U$ le point de coordonnées $(p;q)$ et $V$ celui de coordonnées $(p';q')$. Le triangle $OUV$ est rectangle en $O$ si et seulement si $UV^2 = OU^2 + OV^2$ (réciproque du théorème de Pythagore). Or
$$UV^2 = (p'-p)^2 + (q'-q)^2 = p^2 + q^2 + p'^2 + q'^2 - 2(pp' + qq'),$$
tandis que $OU^2 + OV^2 = p^2 + q^2 + p'^2 + q'^2$. L'égalité $UV^2 = OU^2 + OV^2$ équivaut donc à $pp' + qq' = 0$. On en déduit le critère pour les droites : $ax+by+c=0$ et $a'x+b'y+c'=0$ sont perpendiculaires si et seulement si $aa' + bb' = 0$, car leurs vecteurs directeurs sont $(-b;a)$ et $(-b';a')$ et $(-b)(-b') + aa' = aa' + bb'$.

**D. Le déterminant, les droites et les systèmes.** Pour les droites $ax+by+c=0$ et $a'x+b'y+c'=0$, le nombre $D = ab' - a'b$ est le déterminant des vecteurs normaux $(a\,;\,b)$ et $(a'\,;\,b')$, et aussi celui des vecteurs directeurs $(-b\,;\,a)$ et $(-b'\,;\,a')$, car $(-b)a' - (-b')a = ab' - a'b$. Géométriquement :
- si $D \ne 0$ : un seul point d'intersection ;
- si $D = 0$ et que les triplets $(a;b;c)$ et $(a';b';c')$ sont proportionnels : droites confondues ;
- si $D = 0$ et que les triplets ne sont pas proportionnels : droites strictement parallèles.

Pour un système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, les formules de Cramer donnent, quand $D \ne 0$ :
$$x = \frac{cb' - c'b}{ab' - a'b}, \qquad y = \frac{ac' - a'c}{ab' - a'b}.$$
*Exemple avec paramètre.* Discutons $\begin{cases} mx + y = 1 \\ 4x + my = 2 \end{cases}$ selon $m \in \mathbb{R}$. On a $D = m^2 - 4 = (m-2)(m+2)$.
- Si $m \ne 2$ et $m \ne -2$ : $D \ne 0$, et $D_x = m - 2$, $D_y = 2m - 4 = 2(m-2)$, donc $x = \frac{1}{m+2}$ et $y = \frac{2}{m+2}$. Solution unique : $\left(\frac{1}{m+2}\,;\,\frac{2}{m+2}\right)$.
- Si $m = 2$ : le système devient $2x + y = 1$ et $4x + 2y = 2$, deux équations équivalentes. Infinité de solutions : $\{(t\,;\,1-2t) \mid t \in \mathbb{R}\}$.
- Si $m = -2$ : le système devient $-2x + y = 1$ et $4x - 2y = 2$. En multipliant la première par $-2$ : $4x - 2y = -2$, incompatible avec $4x - 2y = 2$. Aucune solution.

**E. Alignement et familles de droites.** Trois points $A, B, C$ sont alignés si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AC}) = 0$. *Exemple.* $A(1;2)$, $B(3;8)$, $C(0;-1)$ : $\overrightarrow{AB}(2;6)$ et $\overrightarrow{AC}(-1;-3)$ donnent $\det = 2 \times (-3) - (-1) \times 6 = 0$ : les points sont alignés (ils sont sur $y = 3x - 1$).

Une **famille de droites** dépendant d'un paramètre $m$ peut passer par un point fixe. Soit $d_m : (m-1)x + (m+2)y + 3 = 0$. Cherchons un point $(x;y)$ indépendant de $m$ : regroupons en $m(x+y) + (-x + 2y + 3) = 0$. Pour que cette égalité vaille pour tout $m$, il faut $x + y = 0$ et $-x + 2y + 3 = 0$. La première donne $x = -y$, la seconde $y + 2y + 3 = 0$, donc $y = -1$ et $x = 1$. Toutes les droites $d_m$ passent par $(1\,;\,-1)$. De plus, pour tout $m$, $(m-1;m+2) \ne (0;0)$ : la droite $d_m$ existe bien pour tout $m$. Enfin, la droite $x + y = 0$ n'appartient pas à cette famille (son terme constant serait nul), ce qui montre qu'une famille de droites passant par un point fixe ne contient pas nécessairement toutes les droites passant par ce point.

> **Conseil niveau LLG.** Entraîne-toi à rédiger les démonstrations d'unicité et les discussions avec paramètre : ce sont les questions qui séparent les bonnes copies des excellentes copies.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Équations d'une droite.**
- Droite non verticale : $y = mx + p$ ; $m$ = coefficient directeur (pente), $p$ = ordonnée à l'origine. La droite passe par $(0\,;\,p)$.
- Droite verticale : $x = k$ ; pas de coefficient directeur.
- Équation cartésienne : $ax + by + c = 0$ avec $(a;b) \ne (0;0)$.
- Si $b \ne 0$ : $m = -\frac{a}{b}$ et $p = -\frac{c}{b}$.
- Par deux points $A, B$ avec $x_A \ne x_B$ : $m = \frac{y_B - y_A}{x_B - x_A}$ et $p = y_A - m x_A$.
- Par un point $A(x_A;y_A)$ et un vecteur directeur $\vec u(p;q)$ : $-qx + py + (qx_A - py_A) = 0$.

**Vecteurs liés à une droite $ax + by + c = 0$.**
- Vecteur directeur : $\vec u(-b\,;\,a)$ (ou tout multiple non nul).
- Vecteur normal (repère orthonormé) : $\vec n(a\,;\,b)$.
- Pour $y = mx + p$ : $\vec u(1\,;\,m)$ et $\vec n(m\,;-1)$.
- Abscisse à l'origine (si $m \ne 0$) : $-\frac{p}{m}$.

**Positions relatives de $d : ax+by+c=0$ et $d' : a'x+b'y+c'=0$.**
- Parallèles : $ab' - a'b = 0$. Confondues si de plus les triplets $(a;b;c)$ et $(a';b';c')$ sont proportionnels ; strictement parallèles sinon.
- Pour $y = mx+p$ et $y = m'x+p'$ : parallèles si $m = m'$ ; confondues si $m = m'$ et $p = p'$.
- Perpendiculaires (repère orthonormé) : $aa' + bb' = 0$ ; pour deux droites non verticales : $mm' = -1$.

**Système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$.**
- Déterminant : $D = ab' - a'b$ ; $D_x = cb' - c'b$ ; $D_y = ac' - a'c$.
- Si $D \ne 0$ : solution unique $x = \frac{D_x}{D}$, $y = \frac{D_y}{D}$ (droites sécantes).
- Si $D = 0$ et $D_x \ne 0$ ou $D_y \ne 0$ : aucune solution (droites strictement parallèles).
- Si $D = D_x = D_y = 0$ : infinité de solutions (droites confondues).
- Méthodes : substitution (isoler une inconnue, reporter) ou combinaison linéaire (éliminer une inconnue par addition après multiplication).

**Points de vigilance.**
- $D = 0$ signifie « pas de solution unique », pas « pas de solution ».
- $mm' = -1$ : orthogonalité, jamais parallélisme.
- Toujours vérifier le couple solution dans les deux équations de départ.`,
      },
    ],
    methods: [
      {
        title: "Déterminer l'équation réduite par deux points",
        body: r`1. Vérifier que les abscisses des deux points sont différentes. Si $x_A = x_B$, la droite est verticale : $x = x_A$, et il n'y a pas d'équation réduite.
2. Calculer le coefficient directeur $m = \frac{y_B - y_A}{x_B - x_A}$.
3. Calculer $p = y_A - m x_A$ (ou $p = y_B - m x_B$).
4. Écrire $y = mx + p$ et vérifier avec les deux points.

**Exemple.** $A(-1\,;\,3)$ et $B(2\,;\,-3)$. On a $x_A \ne x_B$, et $m = \frac{-3 - 3}{2 - (-1)} = \frac{-6}{3} = -2$. Puis $p = 3 - (-2) \times (-1) = 3 - 2 = 1$. Donc $(AB) : y = -2x + 1$. Vérification avec $B$ : $-2 \times 2 + 1 = -3$.`,
      },
      {
        title: "Déterminer une équation cartésienne par un point et un vecteur directeur",
        body: r`1. Écrire que $M(x;y)$ appartient à la droite si et seulement si $\overrightarrow{AM}$ et $\vec u(p;q)$ sont colinéaires.
2. Traduire la colinéarité par $\det(\overrightarrow{AM},\vec u) = 0$ (ou utiliser $a = -q$, $b = p$, $c = qx_A - py_A$).
3. Développer et réduire pour obtenir $ax + by + c = 0$.
4. Vérifier avec le point $A$ et avec le vecteur directeur $(-b\,;\,a)$ colinéaire à $\vec u$.

**Exemple.** $A(2\,;\,-1)$ et $\vec u(-1\,;\,3)$. Pour $M(x;y)$, $\overrightarrow{AM}(x-2\,;\,y+1)$ est colinéaire à $\vec u(-1\,;\,3)$ si et seulement si
$$3(x - 2) - (-1)(y + 1) = 0 \iff 3x - 6 + y + 1 = 0 \iff 3x + y - 5 = 0.$$
Vérification : $3 \times 2 + (-1) - 5 = 0$ et un vecteur directeur est $(-1\,;\,3) = \vec u$.`,
      },
      {
        title: "Lire vecteur directeur, vecteur normal et coefficient directeur",
        body: r`1. Mettre l'équation sous la forme $ax + by + c = 0$ et repérer $a$, $b$, $c$.
2. Un vecteur directeur est $\vec u(-b\,;\,a)$ ; un vecteur normal (repère orthonormé) est $\vec n(a\,;\,b)$.
3. Si $b \ne 0$, le coefficient directeur vaut $m = -\frac{a}{b}$ et l'ordonnée à l'origine $p = -\frac{c}{b}$.
4. Si $b = 0$, la droite est verticale : $x = -\frac{c}{a}$, pas de coefficient directeur.

**Exemple.** $d : 3x + 4y - 5 = 0$. Ici $a = 3$, $b = 4$, $c = -5$. Donc $\vec u(-4\,;\,3)$ est directeur, $\vec n(3\,;\,4)$ est normal, $m = -\frac{3}{4}$ et $p = \frac{5}{4}$. Équation réduite : $y = -\frac{3}{4}x + \frac{5}{4}$.`,
      },
      {
        title: "Étudier la position relative de deux droites",
        body: r`1. Si les droites sont sous forme réduite, comparer les coefficients directeurs et les ordonnées à l'origine.
2. Sinon, calculer $ab' - a'b$. Si ce nombre est non nul, les droites sont sécantes.
3. S'il est nul, tester si les triplets $(a;b;c)$ et $(a';b';c')$ sont proportionnels : si oui, les droites sont confondues ; sinon, strictement parallèles.
4. Pour l'orthogonalité (repère orthonormé), calculer $aa' + bb'$.

**Exemple.** $d : 3x - 2y + 1 = 0$ et $d' : -6x + 4y - 3 = 0$. On a $ab' - a'b = 3 \times 4 - (-6) \times (-2) = 0$ : les droites sont parallèles. Comme $(a';b') = -2(a;b)$ mais $-3 \ne -2 \times 1$, les triplets ne sont pas proportionnels : $d$ et $d'$ sont strictement parallèles.`,
      },
      {
        title: "Déterminer le point d'intersection de deux droites",
        body: r`1. Écrire le système formé par les équations des deux droites.
2. Résoudre ce système par substitution ou par combinaison linéaire.
3. Écrire le couple solution sous la forme d'un point $I(x_0\,;\,y_0)$.
4. Vérifier que $I$ appartient bien aux deux droites.

**Exemple.** $d : 2x - y + 1 = 0$ et $d' : x + y - 4 = 0$. En additionnant les deux équations : $3x - 3 = 0$, donc $x = 1$. Alors $1 + y - 4 = 0$ donne $y = 3$. Le point d'intersection est $I(1\,;\,3)$. Vérification : $2 \times 1 - 3 + 1 = 0$ et $1 + 3 - 4 = 0$.`,
      },
      {
        title: "Résoudre un système par combinaison linéaire",
        body: r`1. Écrire le système sous la forme $ax + by = c$ et $a'x + b'y = c'$.
2. Choisir l'inconnue à éliminer et multiplier les équations par des coefficients non nuls pour que les coefficients de cette inconnue soient opposés.
3. Additionner les deux équations obtenues pour obtenir une équation à une inconnue, puis résoudre.
4. Reporter la valeur trouvée dans l'une des équations de départ pour trouver l'autre inconnue.
5. Conclure par le couple solution et vérifier dans les deux équations de départ.

**Exemple.** $\begin{cases} 3x + 2y = 12 \\ 2x - 3y = -5 \end{cases}$. Pour éliminer $y$, on multiplie la première par $3$ et la seconde par $2$ : $9x + 6y = 36$ et $4x - 6y = -10$. En additionnant : $13x = 26$, donc $x = 2$. Alors $3 \times 2 + 2y = 12$ donne $y = 3$. Solution : $(2\,;\,3)$. Vérification : $2 \times 2 - 3 \times 3 = -5$.`,
      },
      {
        title: "Résoudre et discuter un système avec son déterminant",
        body: r`1. Écrire le système sous la forme $ax + by = c$, $a'x + b'y = c'$.
2. Calculer $D = ab' - a'b$. Si $D \ne 0$, calculer $D_x = cb' - c'b$ et $D_y = ac' - a'c$, puis $x = \frac{D_x}{D}$ et $y = \frac{D_y}{D}$.
3. Si $D = 0$, calculer $D_x$ et $D_y$ : si l'un des deux est non nul, il n'y a aucune solution ; si $D_x = D_y = 0$, exprimer une inconnue en fonction de l'autre pour décrire toutes les solutions.
4. Conclure géométriquement : droites sécantes, strictement parallèles ou confondues.

**Exemple.** $\begin{cases} 3x - 2y = 5 \\ 4x + y = 14 \end{cases}$. On a $D = 3 \times 1 - 4 \times (-2) = 11 \ne 0$, $D_x = 5 \times 1 - 14 \times (-2) = 33$, $D_y = 3 \times 14 - 4 \times 5 = 22$. Donc $x = \frac{33}{11} = 3$ et $y = \frac{22}{11} = 2$ : le point d'intersection est $(3\,;\,2)$.`,
      },
    ],
  },
  "2nde-fonctions": {
    objectives: [
      "Calculer l'image d'un réel par une fonction et vérifier qu'un point appartient à sa courbe représentative",
      "Déterminer un ou plusieurs antécédents d'un réel en résolvant une équation, en tenant compte de l'ensemble de définition",
      "Déterminer l'ensemble de définition d'une fonction définie par une expression (dénominateur, racine carrée, réunion de conditions)",
      "Reconnaître et tracer les courbes des fonctions de référence : affine, carré, inverse, racine carrée, cube et valeur absolue",
      "Exploiter les symétries et la parité d'une fonction pour lire ou compléter une courbe",
      "Décrire le sens de variation d'une fonction affine ou d'une fonction de référence sur un intervalle",
      "Résoudre graphiquement une équation $f(x) = k$ ou $f(x) = g(x)$",
      "Résoudre graphiquement une inéquation $f(x) \\le k$ ou $f(x) < g(x)$ et donner l'ensemble des solutions sous forme d'intervalles",
    ],
    sections: [
      {
        title: "Introduction : la fonction, objet central de l'analyse",
        body: r`Jusqu'en Troisième, une fonction était surtout un « programme de calcul » : on entre un nombre, il sort un nombre. En Seconde, on change de point de vue : une fonction devient un **objet mathématique** à part entière, que l'on représente par une courbe, que l'on décrit par son ensemble de définition, ses variations, ses symétries, et dont on étudie le comportement global.

Ce chapitre installe le **vocabulaire** (image, antécédent, ensemble de définition, courbe représentative) et les **fonctions de référence** (affine, carré, inverse, racine carrée, cube, valeur absolue) qui serviront toute l'année et au-delà. Il apprend aussi à **lire un graphique** : une équation $f(x) = k$ se résout par des intersections, une inéquation $f(x) \le g(x)$ par une comparaison de positions.

**Prérequis.** Repère du plan et lecture de coordonnées ; équations et inéquations du premier degré ; carrés, racines carrées et valeur absolue (chapitres 2 et 4) ; proportionnalité et fonctions linéaires vues au collège.

**Attentes des grands lycées.** Une rigueur constante sur l'ensemble de définition, la distinction entre une fonction $f$ et le nombre $f(x)$, et des conclusions écrites sous forme d'ensembles d'abscisses. Un DS de grand lycée contient presque toujours une question de lecture graphique et une question de calcul d'antécédents : ce sont des points faciles si le vocabulaire est parfaitement maîtrisé.

**Attention au vocabulaire de base.** « $f$ est la fonction », « $f(x)$ est l'image de $x$ par $f$ », « $x$ est un antécédent de $f(x)$ ». On n'écrit jamais « $f$ est croissante sur $\mathbb{R}$ » pour dire que $f(x)$ augmente quand $x$ augmente sans avoir défini la notion de variation, et on n'écrit jamais « $f(x) = 2x$ » pour dire « $f$ est égale à $2x$ » sans préciser l'ensemble de définition.`,
      },
      {
        title: "1. Notion de fonction : image, antécédent, vocabulaire",
        body: r`**Définition.** Une **fonction** $f$ définie sur une partie $D_f$ de $\mathbb{R}$ associe à chaque réel $x \in D_f$ **un unique** réel, noté $f(x)$. On note :
$$f : D_f \to \mathbb{R}, \qquad x \mapsto f(x).$$
L'ensemble $D_f$ est l'**ensemble de définition** de $f$ : c'est l'ensemble des réels $x$ pour lesquels $f(x)$ existe.

**Image et antécédent.**
- Pour $x \in D_f$, le nombre $f(x)$ est l'**image** de $x$ par $f$.
- Pour $a, b \in \mathbb{R}$, on dit que $a$ est un **antécédent** de $b$ par $f$ lorsque $a \in D_f$ et $f(a) = b$.

Attention au sens : l'image de $x$ est **unique**, mais un nombre $b$ peut avoir **zéro, un ou plusieurs antécédents**.

**Exemple.** $f(x) = x^2$, définie sur $\mathbb{R}$. L'image de $3$ est $f(3) = 9$. L'image de $-3$ est aussi $9$ : les antécédents de $9$ par $f$ sont $3$ et $-3$ (il y en a deux). Le nombre $-1$ n'a aucun antécédent, car $x^2 \ge 0$ pour tout réel $x$. Le nombre $0$ a un unique antécédent : $0$.

**Exemple.** $f(x) = 2x^2 - 3$, définie sur $\mathbb{R}$. On calcule $f(-2) = 2 \times (-2)^2 - 3 = 2 \times 4 - 3 = 5$. Les antécédents de $5$ vérifient $2x^2 - 3 = 5$, donc $2x^2 = 8$, $x^2 = 4$, $x = 2$ ou $x = -2$. Les antécédents de $5$ sont donc $-2$ et $2$.

**Exemple.** $g(x) = \frac{1}{x}$ est définie sur $\mathbb{R}^* = \mathbb{R} \setminus \{0\}$. L'antécédent de $5$ est $\frac{1}{5}$, l'antécédent de $-\frac{1}{2}$ est $-2$. Le nombre $0$ n'a aucun antécédent, car $\frac{1}{x}$ n'est jamais nul.

**Fonctions et expressions.** Deux fonctions sont **égales** si et seulement si elles ont le même ensemble de définition et prennent la même valeur en chaque réel de cet ensemble. Ainsi $f(x) = \frac{x^2 - 4}{x - 2}$ et $g(x) = x + 2$ ne sont pas égales : $D_f = \mathbb{R} \setminus \{2\}$ tandis que $D_g = \mathbb{R}$. En revanche, pour tout $x \ne 2$,
$$\frac{x^2 - 4}{x - 2} = \frac{(x-2)(x+2)}{x-2} = x + 2.$$
La simplification est valable uniquement sur $D_f$ : l'ensemble de définition se détermine **avant** toute simplification.

**Fonctions sans formule.** Une fonction peut être donnée par un tableau de valeurs, par un graphique ou par un algorithme. Par exemple, la température extérieure en fonction de l'heure est une fonction du temps : à chaque instant correspond une unique température. Une fonction n'est donc pas nécessairement donnée par une expression algébrique.

> **Piège.** « $f(x)$ » se lit « $f$ de $x$ » : ce n'est pas un produit $f \times x$. De plus, $f(3)$ est un nombre, pas une fonction : on n'écrit pas « $f(3)(x)$ » pour désigner l'image d'un réel.`,
      },
      {
        title: "2. Courbe représentative et lecture graphique",
        body: r`Dans un repère du plan, la **courbe représentative** (ou **graphe**) d'une fonction $f$ est l'ensemble
$$\mathcal{C}_f = \{M(x\,;\,f(x)) \mid x \in D_f\}.$$
Elle est donc formée des points dont l'abscisse $x$ est dans l'ensemble de définition et dont l'ordonnée vaut $f(x)$.

**Appartenance d'un point.** Un point $M(a\,;\,b)$ appartient à $\mathcal{C}_f$ si et seulement si
$$a \in D_f \quad \text{et} \quad b = f(a).$$
**Exemple.** $f(x) = x^2 - 3x + 1$. Le point $M(2\,;\,-1)$ vérifie $f(2) = 4 - 6 + 1 = -1$ : il appartient à $\mathcal{C}_f$. Le point $N(1\,;\,2)$ vérifie $f(1) = 1 - 3 + 1 = -1 \ne 2$ : il n'appartient pas à $\mathcal{C}_f$.

**Propriété graphique fondamentale.** Deux points de $\mathcal{C}_f$ ne peuvent pas avoir la même abscisse : si $M(x\,;\,y)$ et $M'(x\,;\,y')$ sont sur $\mathcal{C}_f$, alors $y = f(x)$ et $y' = f(x)$, donc $y = y'$. Autrement dit, **toute droite verticale coupe $\mathcal{C}_f$ en au plus un point**. Une courbe qui possède deux points de même abscisse (un cercle, par exemple) n'est pas la courbe représentative d'une fonction de $x$.

**Lecture graphique.**
- L'**image** de $x$ se lit comme l'ordonnée du point de $\mathcal{C}_f$ d'abscisse $x$.
- Les **antécédents** d'un réel $b$ sont les abscisses des points de $\mathcal{C}_f$ d'ordonnée $b$ : on trace la droite horizontale d'équation $y = b$ et on relève les abscisses de ses points d'intersection avec la courbe.

**Exemple de lecture.** Sur un graphique, la courbe $\mathcal{C}_f$ passe par les points $A(0\,;\,1)$, $B(2\,;\,3)$ et $C(4\,;\,1)$, et elle est tracée sur $[-1\,;\,5]$ sans autre point d'ordonnée $1$ que $A$ et $C$. Alors $f(2) = 3$, et les antécédents de $1$ par $f$ sont $0$ et $4$. Les antécédents de $5$, si la courbe ne dépasse pas $y = 3$, n'existent pas.

**Conséquence sur les variations.** « La courbe monte » signifie que l'ordonnée augmente quand l'abscisse augmente : on parle de fonction croissante. « La courbe descend » signifie que l'ordonnée diminue quand l'abscisse augmente : on parle de fonction décroissante. Cette lecture graphique sera précisée au chapitre sur les variations.

> **Erreur classique.** Confondre abscisse et ordonnée. Pour lire l'image de $2$, on se place à $x = 2$ sur l'axe des abscisses, on rejoint la courbe verticalement, puis on lit l'ordonnée. Pour lire les antécédents de $3$, on se place à $y = 3$ sur l'axe des ordonnées, on rejoint la courbe horizontalement, puis on lit les abscisses.`,
      },
      {
        title: "3. Ensemble de définition d'une fonction",
        body: r`L'**ensemble de définition** $D_f$ d'une fonction $f$ est l'ensemble de tous les réels $x$ pour lesquels $f(x)$ peut être calculé. En Seconde, les seules opérations interdites sont :
- la **division par zéro** : un dénominateur doit être non nul ;
- la **racine carrée d'un nombre strictement négatif** : l'expression sous une racine carrée doit être positive ou nulle.

Quand plusieurs conditions se présentent, on prend leur **intersection**.

**Exemples.**
- $f(x) = \frac{1}{x-2}$ : le dénominateur s'annule en $x = 2$, donc $D_f = \mathbb{R} \setminus \{2\} = ]-\infty\,;\,2[ \cup ]2\,;\,+\infty[$.
- $g(x) = \sqrt{x-2}$ : il faut $x - 2 \ge 0$, donc $D_g = [2\,;\,+\infty[$.
- $h(x) = \frac{1}{x^2 - 4}$ : on résout $x^2 - 4 \ne 0$, soit $(x-2)(x+2) \ne 0$, donc $D_h = \mathbb{R} \setminus \{-2\,;\,2\}$.
- $k(x) = \frac{1}{x^2 + 1}$ : pour tout réel $x$, $x^2 \ge 0$ donc $x^2 + 1 \ge 1 > 0$. Le dénominateur ne s'annule jamais : $D_k = \mathbb{R}$.
- $\ell(x) = \sqrt{2x + 6}$ : $2x + 6 \ge 0 \iff x \ge -3$, donc $D_\ell = [-3\,;\,+\infty[$.
- $m(x) = \frac{x+1}{x-3} + \sqrt{5 - x}$ : le dénominateur impose $x \ne 3$ et la racine impose $5 - x \ge 0$, soit $x \le 5$. Ainsi $D_m = ]-\infty\,;\,3[ \cup ]3\,;\,5]$.
- $n(x) = \frac{\sqrt{x+1}}{x-2}$ : la racine impose $x + 1 \ge 0$, soit $x \ge -1$, et le dénominateur impose $x \ne 2$. Donc $D_n = [-1\,;\,2[ \cup ]2\,;\,+\infty[$.

**Racine carrée d'un carré.** Pour tout réel $x$, $x^2 \ge 0$, donc la fonction $x \mapsto \sqrt{x^2}$ est définie sur $\mathbb{R}$. De plus, pour tout $x \in \mathbb{R}$,
$$\sqrt{x^2} = |x|.$$
En effet, si $x \ge 0$, $\sqrt{x^2} = x = |x|$ ; si $x \le 0$, $\sqrt{x^2} = -x = |x|$.

**Ne pas simplifier trop vite.** La fonction $p(x) = \frac{x^2 - 9}{x - 3}$ n'est pas définie en $x = 3$ : $D_p = \mathbb{R} \setminus \{3\}$. Pour $x \ne 3$, $p(x) = \frac{(x-3)(x+3)}{x-3} = x + 3$. La simplification $p(x) = x+3$ ne vaut que sur $D_p$.

**Rédaction.** On conclut toujours par une phrase du type : « L'ensemble de définition de $f$ est $D_f = \dots$ ». Un ensemble de définition s'écrit sous forme d'intervalle ou de réunion d'intervalles, ou avec la notation $\mathbb{R} \setminus \{\dots\}$.

> **Piège.** $\sqrt{x-2}$ est définie pour $x \ge 2$, pas pour $x \ge -2$. L'inégalité porte sur l'expression **entière** située sous la racine. De même, $x^2 - 4$ s'annule en $2$ **et** en $-2$ : il ne faut pas oublier la solution négative.`,
      },
      {
        title: "4. La fonction affine et la fonction linéaire",
        body: r`**Définition.** Une **fonction affine** est une fonction de la forme
$$f(x) = ax + b, \qquad a \in \mathbb{R},\ b \in \mathbb{R}.$$
Le réel $a$ est le **coefficient directeur** et $b$ l'**ordonnée à l'origine**. Si $b = 0$, $f(x) = ax$ est une **fonction linéaire** (elle traduit une situation de proportionnalité). Si $a = 0$, $f(x) = b$ est une fonction **constante**. Toute fonction affine est définie sur $\mathbb{R}$.

**Courbe représentative.** La courbe de $f(x) = ax + b$ est la droite d'équation $y = ax + b$. Cette droite passe par le point $(0\,;\,b)$ : en effet, lorsque $x = 0$, $y = b$. Lorsque $x = 1$, $y = a + b$. Deux points suffisent donc pour tracer la droite : $(0\,;\,b)$ et $(1\,;\,a+b)$.

**Sens de variation.** Soient $x_1 < x_2$ deux réels. Alors
$$f(x_2) - f(x_1) = (ax_2 + b) - (ax_1 + b) = a(x_2 - x_1).$$
Comme $x_2 - x_1 > 0$, le signe de $f(x_2) - f(x_1)$ est celui de $a$. On en déduit :
- si $a > 0$, $f$ est **strictement croissante** sur $\mathbb{R}$ : $x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$ ;
- si $a < 0$, $f$ est **strictement décroissante** sur $\mathbb{R}$ : $x_1 < x_2 \Rightarrow f(x_1) > f(x_2)$ ;
- si $a = 0$, $f$ est constante sur $\mathbb{R}$.

**Signe de $ax + b$.** Si $a \ne 0$, l'équation $ax + b = 0$ admet une unique solution, $x = -\frac{b}{a}$. Pour $x \ne -\frac{b}{a}$,
$$ax + b = a\left(x + \frac{b}{a}\right) = a\left(x - \left(-\frac{b}{a}\right)\right).$$
Le signe de $ax + b$ est donc :
- si $a > 0$ : négatif sur $]-\infty\,;\,-\frac{b}{a}[$, nul en $-\frac{b}{a}$, positif sur $]-\frac{b}{a}\,;\,+\infty[$ ;
- si $a < 0$ : positif sur $]-\infty\,;\,-\frac{b}{a}[$, nul en $-\frac{b}{a}$, négatif sur $]-\frac{b}{a}\,;\,+\infty[$.

**Exemple.** $f(x) = 2x - 3$ : $a = 2 > 0$, donc $f$ est strictement croissante sur $\mathbb{R}$. La droite passe par $(0\,;\,-3)$ et $(2\,;\,1)$. $f$ s'annule en $x = \frac{3}{2}$. En listant les valeurs : pour $x = -1$, $f(x) = -5$ ; pour $x = 0$, $f(x) = -3$ ; pour $x = 1$, $f(x) = -1$ ; pour $x = 2$, $f(x) = 1$ ; pour $x = 3$, $f(x) = 3$. On lit que $f(x) \le 0$ pour $x \le \frac{3}{2}$.

**Exemple.** $g(x) = -\frac{1}{2}x + 4$ : $a = -\frac{1}{2} < 0$, $g$ est strictement décroissante sur $\mathbb{R}$. $g(0) = 4$, $g(4) = 2$, $g(8) = 0$. Le signe : $g(x) > 0$ pour $x < 8$, $g(x) < 0$ pour $x > 8$.

**Taux de variation constant.** Pour tous réels $u \ne v$, le quotient $\frac{f(v)-f(u)}{v-u}$ vaut $a$. Réciproquement, si ce quotient est constant égal à $a$, alors en prenant $u = 0$ on obtient $f(v) = av + f(0)$ : la fonction est affine. Une fonction affine est donc exactement une fonction dont le **taux de variation est constant** : c'est le pont entre ce chapitre et les droites (chapitre 7).

**Déterminer une fonction affine.** Si $f$ est affine et que $f(x_1) = y_1$, $f(x_2) = y_2$ avec $x_1 \ne x_2$, alors
$$a = \frac{y_2 - y_1}{x_2 - x_1}, \qquad b = y_1 - a x_1.$$
**Exemple.** $f(1) = 2$ et $f(3) = 8$ : $a = \frac{8-2}{3-1} = 3$, $b = 2 - 3 \times 1 = -1$, donc $f(x) = 3x - 1$.

**Modélisation.** Un taxi facture $3$ € de prise en charge plus $2$ € par kilomètre parcouru. Pour $x$ kilomètres, le prix est $f(x) = 2x + 3$ : c'est une fonction affine avec $a = 2$ et $b = 3$.

> **Piège.** Une fonction affine n'est pas nécessairement linéaire : $x \mapsto 2x + 3$ n'est pas proportionnelle, car $f(0) = 3 \ne 0$. Le coefficient directeur $a$ donne la variation, pas la valeur de départ : $b$ est la valeur pour $x = 0$.`,
      },
      {
        title: "5. La fonction carré",
        body: r`**Définition.** La fonction carré est la fonction $f : x \mapsto x^2$, définie sur $\mathbb{R}$. Sa courbe représentative $\mathcal{C}_f$ est une **parabole** de sommet $O(0\,;\,0)$, d'axe de symétrie l'axe des ordonnées, tournée vers le haut.

**Valeurs utiles.** $f(0) = 0$, $f(1) = f(-1) = 1$, $f(2) = f(-2) = 4$, $f(3) = f(-3) = 9$, $f\left(\frac{1}{2}\right) = f\left(-\frac{1}{2}\right) = \frac{1}{4}$, $f(\sqrt{2}) = 2$.

**Positivité.** Pour tout réel $x$, $x^2 \ge 0$, et $x^2 = 0$ si et seulement si $x = 0$. En effet, si $x > 0$, le produit $x \times x$ de deux réels strictement positifs est strictement positif ; si $x < 0$, alors $-x > 0$ et $x^2 = (-x) \times (-x) > 0$ ; si $x = 0$, $x^2 = 0$.

**Parité.** Pour tout réel $x$, $(-x)^2 = x^2$. La fonction carré est **paire** : sa courbe est symétrique par rapport à l'axe des ordonnées. Les points $M(x\,;\,x^2)$ et $M'(-x\,;\,x^2)$ ont la même ordonnée et sont symétriques par rapport à cet axe.

**Variations.** La fonction carré est **strictement décroissante** sur $]-\infty\,;\,0]$ et **strictement croissante** sur $[0\,;\,+\infty[$.
- Si $0 \le a < b$, alors $b - a > 0$ et $b + a > 0$, donc $b^2 - a^2 = (b-a)(b+a) > 0$ : $f$ est strictement croissante sur $[0\,;\,+\infty[$.
- Si $a < b \le 0$, alors $b - a > 0$ et $b + a < 0$, donc $b^2 - a^2 = (b-a)(b+a) < 0$ : $f$ est strictement décroissante sur $]-\infty\,;\,0]$.

**Minimum.** Pour tout réel $x$, $x^2 \ge 0 = f(0)$. La fonction carré admet donc un **minimum** égal à $0$, atteint en $x = 0$. Elle n'a pas de maximum : pour tout réel $M > 0$, il existe un réel $x$ tel que $x^2 > M$ (par exemple $x = M + 1$, car $(M+1)^2 > M$).

**Résolution d'équations et d'inéquations.** Pour $k > 0$ :
$$x^2 = k \iff x = \sqrt{k} \text{ ou } x = -\sqrt{k}, \qquad x^2 \le k \iff -\sqrt{k} \le x \le \sqrt{k}, \qquad x^2 \ge k \iff x \le -\sqrt{k} \text{ ou } x \ge \sqrt{k}.$$
Pour $k = 0$ : $x^2 = 0 \iff x = 0$ et $x^2 \le 0 \iff x = 0$. Pour $k < 0$ : l'équation $x^2 = k$ n'a pas de solution et l'inéquation $x^2 \le k$ n'a pas de solution, tandis que $x^2 \ge k$ est toujours vrai.

**Exemple.** $x^2 = 9 \iff x = 3$ ou $x = -3$, donc $S = \{-3\,;\,3\}$. $x^2 < 9 \iff x^2 - 9 < 0 \iff (x-3)(x+3) < 0$. Le produit est négatif entre ses racines, donc $S = ]-3\,;\,3[$. De même $x^2 \ge 4 \iff x \le -2$ ou $x \ge 2$, donc $S = ]-\infty\,;\,-2] \cup [2\,;\,+\infty[$.

**Comparaison de carrés.** Pour tous réels $x$ et $y$ :
$$x^2 = y^2 \iff x = y \text{ ou } x = -y \iff |x| = |y|, \qquad x^2 \le y^2 \iff |x| \le |y|.$$
Cela se déduit de $x^2 - y^2 = (x-y)(x+y)$ (signe du produit) ou de la croissance du carré sur les réels positifs appliquée à $|x|$ et $|y|$.

**Contre-exemple.** Comparer $(x+1)^2$ et $x^2$ : la différence vaut $(x+1)^2 - x^2 = 2x + 1$. Elle est positive pour $x > -\frac{1}{2}$, nulle pour $x = -\frac{1}{2}$, négative pour $x < -\frac{1}{2}$. On ne peut donc pas dire que $(x+1)^2 \ge x^2$ pour tout réel $x$ : pour $x = -2$, $(x+1)^2 = 1 < 4 = x^2$.

> **Piège.** $(-x)^2 = x^2$, mais $-x^2 = -(x^2)$ est l'opposé de $x^2$ : pour $x = 3$, $(-3)^2 = 9$ alors que $-3^2 = -9$.`,
      },
      {
        title: "6. La fonction inverse",
        body: r`**Définition.** La fonction inverse est la fonction $f : x \mapsto \frac{1}{x}$, définie sur
$$D_f = \mathbb{R}^* = \mathbb{R} \setminus \{0\} = ]-\infty\,;\,0[ \cup ]0\,;\,+\infty[.$$
Sa courbe représentative est une **hyperbole** formée de deux branches. L'axe des abscisses et l'axe des ordonnées sont des **asymptotes** à la courbe : quand $x$ devient très grand ou très petit, ou quand $x$ s'approche de $0$, la courbe s'approche indéfiniment de l'un des axes sans le toucher.

**Valeurs utiles.** $f(1) = 1$, $f(-1) = -1$, $f(2) = \frac{1}{2}$, $f(-2) = -\frac{1}{2}$, $f\left(\frac{1}{2}\right) = 2$, $f\left(\frac{1}{3}\right) = 3$, $f(10) = 0{,}1$.

**Signe.** Pour tout $x \ne 0$, $\frac{1}{x}$ a le même signe que $x$ : positif si $x > 0$, négatif si $x < 0$. En particulier, $\frac{1}{x}$ n'est **jamais nul** : l'équation $\frac{1}{x} = 0$ n'a pas de solution.

**Parité.** Pour tout $x \ne 0$, $\frac{1}{-x} = -\frac{1}{x}$. La fonction inverse est **impaire** : sa courbe est symétrique par rapport à l'origine $O$.

**Variations.** La fonction inverse est **strictement décroissante** sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$. En effet, pour $a$ et $b$ non nuls et $a < b$ :
$$\frac{1}{b} - \frac{1}{a} = \frac{a - b}{ab}.$$
- Si $0 < a < b$, alors $a - b < 0$ et $ab > 0$, donc $\frac{1}{b} - \frac{1}{a} < 0$ : $\frac{1}{b} < \frac{1}{a}$.
- Si $a < b < 0$, alors $a - b < 0$ et $ab > 0$, donc de même $\frac{1}{b} < \frac{1}{a}$.

En revanche, la fonction inverse **n'est pas décroissante sur $\mathbb{R}^*$ tout entier**. En effet, $-1 < 1$ mais $\frac{1}{-1} = -1 < 1 = \frac{1}{1}$ : l'ordre est conservé et non renversé, à cause du saut de part et d'autre de $0$. On retient donc : la fonction inverse est décroissante sur chacun des deux intervalles qui composent son ensemble de définition, mais pas sur leur réunion.

**Antécédents.** Pour $y \ne 0$, l'équation $\frac{1}{x} = y$ a pour unique solution $x = \frac{1}{y}$. Pour $y = 0$, aucune solution. *Exemple.* Les antécédents de $5$ par la fonction inverse sont $\frac{1}{5}$ ; ceux de $-\frac{1}{2}$ sont $-2$.

**Comparaison.** Pour $0 < a < b$, on a $\frac{1}{a} > \frac{1}{b}$ : la fonction inverse renverse l'ordre sur les réels strictement positifs. Pour deux réels négatifs $a < b < 0$, on a également $\frac{1}{a} > \frac{1}{b}$ : plus un réel négatif est proche de $0$, plus son inverse est grand en valeur absolue... mais reste négatif.

**Exemple de résolution.** Résolvons $\frac{1}{x} \le 1$ sur $\mathbb{R}^*$.
- Si $x < 0$, alors $\frac{1}{x} < 0 \le 1$ : l'inégalité est vraie.
- Si $x > 0$, on peut multiplier par $x > 0$ sans changer le sens : $\frac{1}{x} \le 1 \iff 1 \le x$.
Ainsi l'ensemble des solutions est $S = ]-\infty\,;\,0[ \cup [1\,;\,+\infty[$.

**Exemple de comparaison.** Pour $x \in ]0\,;\,1[$, comparons $\frac{1}{x}$ et $\frac{1}{x^2}$ :
$$\frac{1}{x} - \frac{1}{x^2} = \frac{x - 1}{x^2}.$$
Or $x - 1 < 0$ et $x^2 > 0$, donc cette différence est strictement négative : $\frac{1}{x} < \frac{1}{x^2}$ pour $x \in ]0\,;\,1[$.

> **Piège.** On ne peut pas multiplier une inéquation par $x$ sans discuter le signe de $x$. Pour $\frac{1}{x} \le 1$, multiplier naïvement par $x$ donnerait $1 \le x$ et ferait perdre toutes les solutions négatives.`,
      },
      {
        title: "7. Racine carrée, cube et valeur absolue",
        body: r`**La fonction racine carrée.** La fonction $f : x \mapsto \sqrt{x}$ est définie sur $[0\,;\,+\infty[$. Pour $a \ge 0$, $\sqrt{a}$ est l'unique réel positif ou nul dont le carré vaut $a$. Sa courbe est une **demi-parabole** d'axe horizontal, de sommet $O$, contenue dans le quart de plan $x \ge 0$, $y \ge 0$.
- Valeurs : $\sqrt{0} = 0$, $\sqrt{1} = 1$, $\sqrt{4} = 2$, $\sqrt{9} = 3$, $\sqrt{\frac{1}{4}} = \frac{1}{2}$.
- Positivité : $\sqrt{x} \ge 0$ pour tout $x \ge 0$, et $\sqrt{x} = 0 \iff x = 0$.
- Croissance : $f$ est strictement croissante sur $[0\,;\,+\infty[$. En effet, pour $0 \le a < b$ :
$$\sqrt{b} - \sqrt{a} = \frac{b - a}{\sqrt{b} + \sqrt{a}} > 0,$$
car $b - a > 0$ et $\sqrt{b} + \sqrt{a} > 0$. Donc $\sqrt{a} < \sqrt{b}$.
- Équation $\sqrt{x} = k$ : si $k < 0$, aucune solution ; si $k \ge 0$, $x = k^2$ est l'unique solution. *Exemple.* $\sqrt{x} = 3 \iff x = 9$ ; $\sqrt{x-2} = 4 \iff x - 2 = 16 \iff x = 18$ (et $18 \ge 2$, donc la solution est valide).
- Lien avec la valeur absolue : pour tout $x \in \mathbb{R}$, $\sqrt{x^2} = |x|$. En particulier, $\sqrt{x^2} = x$ seulement si $x \ge 0$.

**La fonction cube.** La fonction $f : x \mapsto x^3$ est définie sur $\mathbb{R}$. Sa courbe passe par $(-2\,;\,-8)$, $(-1\,;\,-1)$, $(0\,;\,0)$, $(1\,;\,1)$, $(2\,;\,8)$ et elle est symétrique par rapport à l'origine.
- Parité : pour tout réel $x$, $(-x)^3 = -x^3$ : la fonction cube est **impaire**.
- Signe : $x^3$ a le même signe que $x$ ; $x^3 = 0 \iff x = 0$.
- Croissance : pour $a < b$, $b^3 - a^3 = (b-a)(b^2 + ab + a^2)$. Or
$$b^2 + ab + a^2 = \left(a + \frac{b}{2}\right)^2 + \frac{3b^2}{4} \ge 0,$$
et cette expression ne peut être nulle que si $a = 0$ et $b = 0$, ce qui est impossible puisque $a < b$. Donc $b^3 - a^3 > 0$ : la fonction cube est strictement croissante sur $\mathbb{R}$.

**La fonction valeur absolue.** La fonction $f : x \mapsto |x|$ est définie sur $\mathbb{R}$ par
$$|x| = \begin{cases} x & \text{si } x \ge 0 \\ -x & \text{si } x < 0 \end{cases}$$
Sa courbe est une ligne brisée en forme de « V », formée des demi-droites d'équations $y = x$ pour $x \ge 0$ et $y = -x$ pour $x \le 0$, qui se rejoignent en $O$.
- Interprétation : $|x|$ est la distance entre $x$ et $0$ sur la droite numérique ; plus généralement, $|x - y|$ est la distance entre $x$ et $y$.
- Propriétés : $|x| \ge 0$ ; $|x| = 0 \iff x = 0$ ; $|-x| = |x|$ (fonction paire) ; $|x|^2 = x^2$ ; $\sqrt{x^2} = |x|$.
- Variations : $|x|$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$ ; son minimum vaut $0$ en $x = 0$.
- Équations et inéquations : pour $k > 0$, $|x| = k \iff x = k$ ou $x = -k$ ; $|x| \le k \iff -k \le x \le k$ ; $|x| \ge k \iff x \le -k$ ou $x \ge k$. Pour $k < 0$, $|x| = k$ et $|x| \le k$ n'ont pas de solution, tandis que $|x| \ge k$ est toujours vrai.
- *Exemples.* $|x| = 5 \iff x = 5$ ou $x = -5$ ; $|x| \le 3 \iff x \in [-3\,;\,3]$ ; $|x| > 2 \iff x \in ]-\infty\,;\,-2[ \cup ]2\,;\,+\infty[$.

**À ne jamais écrire.** « $|x| = -x$ pour tout $x$ » est faux : $|-3| = 3$ et non $-3$. L'écriture $|x| = -x$ n'est valable que pour $x \le 0$. De même, « $\sqrt{x^2} = x$ » est faux pour $x < 0$ : $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$.`,
      },
      {
        title: "8. Résolution graphique d'équations et d'inéquations",
        body: r`On considère une fonction $f$ définie sur $D_f$, sa courbe $\mathcal{C}_f$, et éventuellement une fonction $g$ de courbe $\mathcal{C}_g$, tracées dans un même repère.

**Équations.**
- $f(x) = k$ (où $k$ est un réel fixé) : les solutions sont les abscisses des points d'intersection de $\mathcal{C}_f$ avec la droite horizontale d'équation $y = k$. Le nombre de solutions est donc le nombre de ces points d'intersection.
- $f(x) = g(x)$ : les solutions sont les abscisses des points d'intersection de $\mathcal{C}_f$ et de $\mathcal{C}_g$.
- Si la droite $y = k$ ne coupe pas $\mathcal{C}_f$, l'équation n'a pas de solution. Si les courbes $\mathcal{C}_f$ et $\mathcal{C}_g$ n'ont aucun point commun, l'équation $f(x) = g(x)$ n'a pas de solution.

**Inéquations.** Pour $f(x) \le k$ : on cherche les abscisses des points de $\mathcal{C}_f$ dont l'ordonnée est inférieure ou égale à $k$, c'est-à-dire les points de $\mathcal{C}_f$ situés **sur ou sous** la droite $y = k$. De même :
- $f(x) < k$ : points de $\mathcal{C}_f$ strictement **sous** la droite $y = k$ ;
- $f(x) \ge k$ : points de $\mathcal{C}_f$ **sur ou au-dessus** de la droite $y = k$ ;
- $f(x) > g(x)$ : points de $\mathcal{C}_f$ strictement **au-dessus** de $\mathcal{C}_g$ (mêmes abscisses) ; $f(x) < g(x)$ : points de $\mathcal{C}_f$ strictement **en dessous** de $\mathcal{C}_g$.

**Méthode de lecture.** On repère les abscisses $x_1 < x_2 < \dots$ des points d'intersection. Elles partagent l'axe des abscisses en intervalles sur lesquels l'une des courbes est toujours au-dessus de l'autre. Sur chaque intervalle, on écrit l'inégalité correspondante. Aux points d'intersection, les deux membres sont égaux : ces abscisses sont incluses pour les inégalités **larges** ($\le$, $\ge$) et exclues pour les inégalités **strictes** ($<$, $>$).

**Exemple entièrement rédigé.** Résolvons graphiquement, puis par le calcul, l'inéquation $x^2 \le x + 2$. Les courbes sont la parabole $\mathcal{C}_1 : y = x^2$ et la droite $\mathcal{C}_2 : y = x + 2$. Les abscisses des points d'intersection vérifient
$$x^2 = x + 2 \iff x^2 - x - 2 = 0 \iff (x-2)(x+1) = 0,$$
donc $x = -1$ ou $x = 2$. Les points d'intersection sont $(-1\,;\,1)$ et $(2\,;\,4)$. Graphiquement, la parabole est en dessous de la droite entre ces deux abscisses, et au-dessus à l'extérieur. Donc :
$$x^2 \le x + 2 \iff x \in [-1\,;\,2], \qquad x^2 > x + 2 \iff x \in ]-\infty\,;\,-1[ \cup ]2\,;\,+\infty[.$$
Vérification : pour $x = 0$, $0 \le 2$ (vrai) ; pour $x = 3$, $9 \le 5$ (faux).

**Exemple avec $f(x) = k$.** La fonction carré vérifie $x^2 \le 4 \iff x \in [-2\,;\,2]$ : la parabole est située sous la droite $y = 4$ entre les abscisses $-2$ et $2$, points d'intersection inclus puisque l'inégalité est large.

**Valeurs exactes et valeurs approchées.** Une lecture graphique fournit en général des valeurs approchées, avec la précision que permet le graphique. Pour des valeurs exactes, on résout l'équation ou l'inéquation par le calcul, puis on utilise le graphique pour contrôler la cohérence du résultat.

**Équation $f(x) = 0$.** Résoudre $f(x) = 0$, c'est chercher les abscisses des points d'intersection de $\mathcal{C}_f$ avec l'axe des abscisses. Résoudre $f(x) > 0$, c'est chercher les abscisses des points de $\mathcal{C}_f$ situés strictement au-dessus de l'axe des abscisses.

> **Erreurs classiques.** Donner des ordonnées au lieu d'abscisses ; oublier d'inclure ou d'exclure les abscisses des points d'intersection selon que l'inégalité est large ou stricte ; confondre « $\mathcal{C}_f$ en dessous de $\mathcal{C}_g$ » avec « $f(x) \ge g(x)$ ».`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre $f$ et $f(x)$.** $f$ est la fonction, $f(x)$ est un nombre : l'image de $x$ par $f$. Écrire « $f = 2x$ » sans préciser l'ensemble de définition est une maladresse régulièrement sanctionnée.
- **Croire que $f(x) = f(y)$ implique $x = y$.** C'est faux pour la fonction carré : $f(-2) = f(2) = 4$. Seule une fonction strictement monotone sur son ensemble de définition possède cette propriété.
- **Croire que $f(-x) = -f(x)$ est toujours vrai.** C'est la définition d'une fonction impaire, pas une propriété générale. Pour $f(x) = x^2$, $f(-2) = 4$ tandis que $-f(2) = -4$.
- **Se tromper sur le signe de $(-x)^2$ et de $-x^2$.** On a $(-3)^2 = 9$, mais $-3^2 = -(3^2) = -9$. De même, $f(-1)$ pour $f(x) = -x^2 + 3$ vaut $-((-1)^2) + 3 = 2$.
- **Oublier une condition du domaine de définition.** Pour $f(x) = \frac{\sqrt{x+1}}{x-2}$, il faut à la fois $x \ge -1$ et $x \ne 2$ : $D_f = [-1\,;\,2[ \cup ]2\,;\,+\infty[$.
- **Simplifier avant de déterminer l'ensemble de définition.** $\frac{x^2 - 1}{x - 1} = x + 1$ seulement pour $x \ne 1$ ; la fonction de départ n'est pas définie en $1$.
- **Écrire $\sqrt{x^2} = x$.** C'est faux lorsque $x < 0$ : $\sqrt{x^2} = |x|$. De même, $\sqrt{x-2}$ est définie pour $x \ge 2$ et non pour $x \ge -2$.
- **Écrire $|x| = -x$ pour tout $x$.** $|-5| = 5$, pas $-5$. La formule $|x| = -x$ ne vaut que pour $x \le 0$.
- **Croire que $\frac{1}{x}$ est décroissante sur $\mathbb{R}^*$.** Elle l'est sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais $-1 < 1$ donne $\frac{1}{-1} = -1 < 1 = \frac{1}{1}$ : elle n'est pas décroissante sur la réunion.
- **Multiplier une inéquation par $x$ sans discuter le signe.** Pour $\frac{1}{x} \le 1$, la multiplication par $x$ donne un résultat faux si $x < 0$.
- **Oublier le cas $k < 0$.** L'équation $x^2 = k$ ou $\frac{1}{x} = k$ n'a pas de solution pour $k < 0$ ; l'équation $|x| = k$ non plus.
- **Mal résoudre $x^2 < 9$.** La solution est $]-3\,;\,3[$ et non $]-\infty\,;\,3[$ : l'inégalité $x < 3$ ne suffit pas, il faut aussi $x > -3$.
- **En résolution graphique, donner des ordonnées ou oublier les bornes.** Les solutions d'une équation ou d'une inéquation en $x$ sont des **abscisses**. Les abscisses des points d'intersection sont incluses pour $\le$ et exclues pour $<$.
- **Tracer une droite avec un seul point.** Une droite affine se trace avec deux points ; vérifier le second point sur la droite évite les erreurs de pente.
- **Confondre coefficient directeur et ordonnée à l'origine.** Dans $f(x) = ax + b$, $a$ est le coefficient directeur, $b$ est l'ordonnée à l'origine ; le sens de variation dépend du signe de $a$, pas de celui de $b$.

> **Réflexe.** Pour chaque question sur une fonction, commence par écrire son ensemble de définition, puis vérifie la cohérence de ta réponse : une solution graphique doit être une abscisse, et un antécédent doit appartenir à l'ensemble de définition.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous dépassent parfois le programme strict de Seconde, mais ils sont accessibles et régulièrement utiles dans les devoirs des grands lycées. Tous les résultats énoncés sont démontrés.

**A. Ensembles de définition : méthode rigoureuse et cas guides.** Pour déterminer $D_f$, on écrit les conditions de définition sous forme d'inégalités ou de « $\ne$ », on résout chacune, puis on prend l'intersection.
- $f(x) = \sqrt{\frac{x-1}{x+2}}$ : il faut $x \ne -2$ et $\frac{x-1}{x+2} \ge 0$. Un quotient est positif ou nul lorsque numérateur et dénominateur ont le même signe (numérateur nul autorisé, dénominateur nul interdit). Le numérateur s'annule en $1$, le dénominateur en $-2$ (valeur interdite) : le quotient est positif sur $]-\infty\,;\,-2[$ et sur $[1\,;\,+\infty[$. Donc $D_f = ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[$.
- $g(x) = \sqrt{x^2 - 4}$ : il faut $x^2 - 4 \ge 0$, soit $(x-2)(x+2) \ge 0$. Le produit est positif à l'extérieur des racines $-2$ et $2$ : $D_g = ]-\infty\,;\,-2] \cup [2\,;\,+\infty[$.
- $h(x) = \frac{\sqrt{x^2 + 1}}{x^2 - 1}$ : pour tout $x$, $x^2 + 1 \ge 1 > 0$, donc la racine ne restreint rien. Le dénominateur s'annule en $x = 1$ et $x = -1$ : $D_h = \mathbb{R} \setminus \{-1\,;\,1\}$.
- $k(x) = \frac{1}{\sqrt{x - 3}}$ : il faut $x - 3 \ge 0$ et $x - 3 \ne 0$, soit $x > 3$. Donc $D_k = ]3\,;\,+\infty[$.
- $p(x) = \sqrt{x^2 - 2x + 1}$ : pour tout $x$, $x^2 - 2x + 1 = (x-1)^2 \ge 0$, donc $D_p = \mathbb{R}$ et $p(x) = \sqrt{(x-1)^2} = |x-1|$.

**B. Fonctions affines : démonstrations utiles.** Soit $f(x) = ax + b$.
- Pour tous réels $u \ne v$, $\frac{f(v) - f(u)}{v - u} = a$. Réciproquement, si ce quotient est constant égal à $a$ pour tous $u \ne v$, alors avec $u = 0$ on obtient $\frac{f(v) - f(0)}{v} = a$, donc $f(v) = av + f(0)$ : $f$ est affine.
- Si $a > 0$, $f$ est strictement croissante ; si $a < 0$, strictement décroissante ; si $a = 0$, constante. Cela résulte de $f(x_2) - f(x_1) = a(x_2 - x_1)$.
- Si $a \ne 0$, $f$ s'annule en $x_0 = -\frac{b}{a}$ et $f(x) = a(x - x_0)$. Le signe de $f(x)$ est donc le signe de $a$ après $x_0$, et le signe opposé avant.
- *Exemple.* $f(x) = (m-1)x + 3 - m$ avec $m \ne 1$. Le coefficient directeur $m-1$ est positif si $m > 1$, négatif si $m < 1$. $f$ s'annule en $x = -\frac{3-m}{m-1} = \frac{m-3}{m-1}$. Pour $m = 2$ : $f(x) = x + 1$, croissante, s'annule en $-1$.

**C. Transformations de courbes.** Soit $f$ une fonction et $\mathcal{C}_f$ sa courbe.
- **Translation verticale.** Si $g(x) = f(x) + k$, alors $\mathcal{C}_g$ est l'image de $\mathcal{C}_f$ par la translation de vecteur $(0\,;\,k)$ : chaque point $(x\,;\,f(x))$ devient $(x\,;\,f(x)+k)$.
- **Translation horizontale.** Si $g(x) = f(x - a)$, alors $x \in D_g \iff x - a \in D_f$, donc $D_g = \{x + a \mid x \in D_f\}$. Le point $(x\,;\,f(x))$ de $\mathcal{C}_f$ donne le point $(x + a\,;\,f(x+a)) = (x+a\,;\,f(x))$ de $\mathcal{C}_g$ : $\mathcal{C}_g$ est l'image de $\mathcal{C}_f$ par la translation de vecteur $(a\,;\,0)$. Attention : $g(x) = f(x-2)$ décale la courbe de $2$ vers la **droite** ; $g(x) = f(x+2)$ la décale de $2$ vers la gauche.
- **Symétrie par rapport à l'axe des abscisses.** Si $g(x) = -f(x)$, alors $\mathcal{C}_g$ est la symétrique de $\mathcal{C}_f$ par rapport à l'axe des abscisses.
- **Transformation verticale.** Si $g(x) = k f(x)$ avec $k > 0$, chaque ordonnée est multipliée par $k$ : si $k > 1$, la courbe est étirée verticalement ; si $0 < k < 1$, elle est aplatie verticalement.
- *Exemple.* La courbe de $h(x) = (x-2)^2 + 3$ est la parabole d'équation $y = x^2$ translatée de vecteur $(2\,;\,3)$. Son sommet est $(2\,;\,3)$, son axe de symétrie est la droite d'équation $x = 2$, et $h(x) \ge 3$ pour tout réel $x$, avec égalité en $x = 2$.
- *Exemple.* $h(x) = \sqrt{x-1} + 2$ : $D_h = [1\,;\,+\infty[$ ; la courbe est la demi-parabole $y = \sqrt{x}$ translatée de vecteur $(1\,;\,2)$. On a $h(1) = 2$ et $h(5) = \sqrt{4} + 2 = 4$.
- *Piège.* $(x-2)^2$ n'est pas $x^2 - 2^2$ : $(x-2)^2 = x^2 - 4x + 4$. La translation horizontale agit sur l'abscisse, pas sur la valeur de $f$.

**D. Fonctions paires et impaires.** On dit qu'une fonction $f$ est **paire** si $D_f$ est symétrique par rapport à $0$ (pour tout $x \in D_f$, $-x \in D_f$) et si, pour tout $x \in D_f$,
$$f(-x) = f(x).$$
Elle est **impaire** si $D_f$ est symétrique par rapport à $0$ et si, pour tout $x \in D_f$,
$$f(-x) = -f(x).$$
- **Interprétation graphique.** Si $f$ est paire, pour tout point $M(x\,;\,f(x))$ de $\mathcal{C}_f$, le point $M'(-x\,;\,f(x)) = (-x\,;\,f(-x))$ appartient aussi à $\mathcal{C}_f$ : $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées. Si $f$ est impaire, $M'(-x\,;\,-f(x)) = (-x\,;\,f(-x))$ appartient à $\mathcal{C}_f$ : $\mathcal{C}_f$ est symétrique par rapport à l'origine $O$.
- **Exemples.** $x \mapsto x^2$, $x \mapsto |x|$, $x \mapsto x^2 + 1$, $x \mapsto \frac{x^2}{x^2+1}$ (définie sur $\mathbb{R}$) sont paires. $x \mapsto x^3$, $x \mapsto \frac{1}{x}$, $x \mapsto x^3 + x$, $x \mapsto \frac{x}{x^2+1}$ sont impaires. En revanche, $h(x) = x^2 + x$ n'est ni paire ni impaire : $h(-1) = 0$, $h(1) = 2$, donc $h(-1) \ne h(1)$ et $h(-1) \ne -h(1)$.
- **Condition de symétrie du domaine.** La condition sur $D_f$ est indispensable : la fonction $f(x) = \frac{1}{x-1}$, définie sur $\mathbb{R} \setminus \{1\}$, n'est ni paire ni impaire, car $-2 \in D_f$ mais $2 \notin D_f$.
- **Cas remarquable.** Une fonction à la fois paire et impaire est nécessairement la fonction nulle sur son ensemble de définition : pour tout $x \in D_f$, $f(-x) = f(x)$ et $f(-x) = -f(x)$, donc $f(x) = -f(x)$, d'où $2f(x) = 0$ et $f(x) = 0$.

**E. Lecture et résolution graphiques : aller plus loin.** Pour résoudre $|x| \le -x + 2$, on compare la courbe en « V » de la valeur absolue et la droite $y = -x + 2$. Par le calcul, on distingue deux cas.
- Si $x \ge 0$, $|x| = x$ et l'inéquation devient $x \le -x + 2$, soit $2x \le 2$, $x \le 1$. Sur $[0\,;\,+\infty[$, les solutions sont $[0\,;\,1]$.
- Si $x < 0$, $|x| = -x$ et l'inéquation devient $-x \le -x + 2$, soit $0 \le 2$, toujours vrai. Les solutions sur $]-\infty\,;\,0[$ sont tous les réels négatifs.
Par réunion, l'ensemble des solutions est $S = ]-\infty\,;\,1]$. L'équation $|x| = -x + 2$ n'a, elle, que la solution $x = 1$ : sur $x < 0$, l'équation donnerait $0 = 2$, impossible. Graphiquement, la demi-droite $y = -x$ (pour $x \le 0$) est parallèle à la droite $y = -x + 2$ : elles ne se coupent pas, tandis que la demi-droite $y = x$ coupe la droite en $(1\,;\,1)$.

**F. Taux de variation : ouverture vers la Première.** Pour une fonction $f$ et deux réels $a \ne b$ de $D_f$, on appelle **taux de variation** de $f$ entre $a$ et $b$ le nombre
$$\tau(a\,;\,b) = \frac{f(b) - f(a)}{b - a}.$$
C'est le coefficient directeur de la droite (appelée sécante) qui passe par les points $A(a\,;\,f(a))$ et $B(b\,;\,f(b))$ de $\mathcal{C}_f$. En effet, ce coefficient directeur vaut $\frac{y_B - y_A}{x_B - x_A} = \frac{f(b) - f(a)}{b - a}$. Calculons-le pour les fonctions de référence :
- **Affine** $f(x) = px + q$ : $\tau(a\,;\,b) = \frac{p(b-a)}{b-a} = p$. Le taux de variation est constant, égal au coefficient directeur.
- **Carré** $f(x) = x^2$ : $\tau(a\,;\,b) = \frac{b^2 - a^2}{b - a} = a + b$. Par exemple, entre $1$ et $3$ : $\tau(1\,;\,3) = 4$ ; entre $-2$ et $1$ : $\tau(-2\,;\,1) = -1$.
- **Cube** $f(x) = x^3$ : $\tau(a\,;\,b) = \frac{b^3 - a^3}{b - a} = a^2 + ab + b^2$. Cette quantité est strictement positive pour $a \ne b$ (voir la démonstration de la croissance du cube), ce qui redonne la stricte croissance de la fonction cube.
- **Inverse** $f(x) = \frac{1}{x}$ ($a, b \ne 0$) : $\tau(a\,;\,b) = \frac{\frac{1}{b} - \frac{1}{a}}{b - a} = \frac{a - b}{ab(b-a)} = -\frac{1}{ab}$.
- **Racine carrée** $f(x) = \sqrt{x}$ ($0 \le a < b$) : $\tau(a\,;\,b) = \frac{\sqrt{b} - \sqrt{a}}{b - a} = \frac{1}{\sqrt{b} + \sqrt{a}}$.
Le signe du taux de variation $\frac{f(b)-f(a)}{b-a}$ est celui de $f(b) - f(a)$ puisque $b - a > 0$ : c'est exactement ce qui sert à démontrer les variations. En Première, l'étude des taux de variation (et du nombre dérivé, limite de $\tau(a\,;\,b)$ quand $b$ tend vers $a$) devient l'outil central de l'analyse.

> **Conseil niveau LLG.** Sache démontrer la parité, la symétrie et la variation des fonctions de référence sans les recopier du cours : ce sont des questions classiques d'interrogation orale.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Notion de fonction.**
- $f : D_f \to \mathbb{R}$, $x \mapsto f(x)$ ; $f(x)$ est l'image de $x$ ; $a$ est un antécédent de $b$ par $f$ si $a \in D_f$ et $f(a) = b$.
- Un nombre a zéro, un ou plusieurs antécédents ; une image est unique.
- $M(a\,;\,b) \in \mathcal{C}_f \iff a \in D_f$ et $b = f(a)$.
- Toute droite verticale coupe $\mathcal{C}_f$ en au plus un point.
- $f = g \iff D_f = D_g$ et $f(x) = g(x)$ pour tout $x \in D_f$.

**Ensembles de définition de référence.**
- Affine $ax + b$, carré $x^2$, cube $x^3$, valeur absolue $|x|$ : $D_f = \mathbb{R}$.
- Inverse $\frac{1}{x}$ : $D_f = \mathbb{R}^* = \mathbb{R} \setminus \{0\}$.
- Racine carrée $\sqrt{x}$ : $D_f = [0\,;\,+\infty[$.
- Dénominateur : « dénominateur $\ne 0$ » ; racine carrée : « radicande $\ge 0$ » ; intersection des conditions.
- $\sqrt{x^2} = |x|$ pour tout réel $x$.

**Fonctions de référence.**
- **Affine** $f(x) = ax + b$ : droite ; $a$ = coefficient directeur, $b$ = ordonnée à l'origine ; croissante si $a > 0$, décroissante si $a < 0$, constante si $a = 0$ ; $f(x) = 0 \iff x = -\frac{b}{a}$ (si $a \ne 0$).
- **Carré** $f(x) = x^2$ : parabole de sommet $O$, paire ; $x^2 \ge 0$ ; décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,+\infty[$ ; minimum $0$ en $0$.
- **Inverse** $f(x) = \frac{1}{x}$ : hyperbole, impaire ; positive sur $]0\,;\,+\infty[$, négative sur $]-\infty\,;\,0[$ ; décroissante sur chaque intervalle $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$.
- **Racine carrée** $f(x) = \sqrt{x}$ : demi-parabole, définie sur $[0\,;\,+\infty[$, positive, croissante.
- **Cube** $f(x) = x^3$ : impaire ; même signe que $x$ ; strictement croissante sur $\mathbb{R}$.
- **Valeur absolue** $f(x) = |x|$ : en forme de « V », paire ; $|x| \ge 0$ ; décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,+\infty[$ ; minimum $0$ en $0$.

**Parité et transformations.**
- $f$ paire : $D_f$ symétrique et $f(-x) = f(x)$ ; courbe symétrique par rapport à l'axe des ordonnées.
- $f$ impaire : $D_f$ symétrique et $f(-x) = -f(x)$ ; courbe symétrique par rapport à l'origine.
- $g(x) = f(x) + k$ : translation de vecteur $(0\,;\,k)$.
- $g(x) = f(x - a)$ : translation de vecteur $(a\,;\,0)$.
- $g(x) = -f(x)$ : symétrie par rapport à l'axe des abscisses.
- $g(x) = k f(x)$ avec $k > 0$ : ordonnées multipliées par $k$.

**Équations et inéquations usuelles.**
- $x^2 = k$ : si $k > 0$, $x = \sqrt{k}$ ou $x = -\sqrt{k}$ ; si $k = 0$, $x = 0$ ; si $k < 0$, aucune solution.
- $x^2 \le k$ : si $k \ge 0$, $x \in [-\sqrt{k}\,;\,\sqrt{k}]$ ; si $k < 0$, aucune solution.
- $\frac{1}{x} = y$ : si $y \ne 0$, $x = \frac{1}{y}$ ; si $y = 0$, aucune solution.
- $\sqrt{x} = k$ : si $k \ge 0$, $x = k^2$ ; si $k < 0$, aucune solution.
- $|x| = k$ : si $k > 0$, $x = k$ ou $x = -k$ ; si $k = 0$, $x = 0$ ; si $k < 0$, aucune solution.
- $|x| \le k \iff -k \le x \le k$ ($k \ge 0$).

**Résolution graphique.**
- $f(x) = k$ : abscisses des intersections de $\mathcal{C}_f$ avec la droite $y = k$.
- $f(x) = g(x)$ : abscisses des intersections de $\mathcal{C}_f$ et $\mathcal{C}_g$.
- $f(x) < k$ (resp. $f(x) \le k$) : abscisses des points de $\mathcal{C}_f$ strictement sous (resp. sur ou sous) la droite $y = k$.
- $f(x) < g(x)$ : abscisses des points de $\mathcal{C}_f$ strictement en dessous de $\mathcal{C}_g$.
- $f(x) = 0$ : abscisses des intersections de $\mathcal{C}_f$ avec l'axe des abscisses.
- Bornes incluses pour $\le$ et $\ge$, exclues pour $<$ et $>$.

**Taux de variation (approfondissement).**
- $\tau(a\,;\,b) = \frac{f(b) - f(a)}{b - a}$ : coefficient directeur de la sécante.
- Carré : $\tau(a\,;\,b) = a + b$ ; cube : $\tau(a\,;\,b) = a^2 + ab + b^2$ ; inverse : $\tau(a\,;\,b) = -\frac{1}{ab}$ ; racine carrée ($0 \le a < b$) : $\tau(a\,;\,b) = \frac{1}{\sqrt{a} + \sqrt{b}}$.`,
      },
    ],
    methods: [
      {
        title: "Calculer une image",
        body: r`1. Vérifier que le réel $x$ appartient à l'ensemble de définition de $f$.
2. Remplacer $x$ par sa valeur dans l'expression de $f(x)$, en mettant des parenthèses autour des valeurs négatives.
3. Respecter les priorités : puissances et racines, puis multiplications, puis additions.
4. Conclure par une phrase : « L'image de $x$ par $f$ est … ».

**Exemple.** $f(x) = 3x^2 - 1$, définie sur $\mathbb{R}$. $f(-2) = 3 \times (-2)^2 - 1 = 3 \times 4 - 1 = 11$. De même $f\left(\frac{1}{2}\right) = 3 \times \left(\frac{1}{2}\right)^2 - 1 = \frac{3}{4} - 1 = -\frac{1}{4}$, et $f(\sqrt{2}) = 3 \times 2 - 1 = 5$.`,
      },
      {
        title: "Déterminer les antécédents d'un réel",
        body: r`1. Écrire l'équation $f(x) = y$ et rappeler l'ensemble de définition de $f$.
2. Résoudre l'équation : pour une fonction affine, isoler $x$ ; pour la fonction carré, obtenir $x^2 = k$ puis distinguer $k > 0$, $k = 0$, $k < 0$.
3. Vérifier que chaque solution appartient à l'ensemble de définition.
4. Conclure en donnant l'ensemble des antécédents.

**Exemple.** Soit $f(x) = 2x^2 - 3$ sur $\mathbb{R}$. Les antécédents de $5$ vérifient $2x^2 - 3 = 5 \iff 2x^2 = 8 \iff x^2 = 4 \iff x = 2$ ou $x = -2$. Les antécédents de $5$ sont $-2$ et $2$. L'équation $f(x) = -5$ donne $2x^2 = -2$, soit $x^2 = -1$ : aucune solution, donc $-5$ n'a pas d'antécédent par $f$.`,
      },
      {
        title: "Déterminer un ensemble de définition",
        body: r`1. Repérer les dénominateurs (à rendre non nuls) et les racines carrées (dont le contenu doit être positif ou nul).
2. Résoudre chaque condition séparément.
3. Prendre l'intersection de toutes les conditions.
4. Écrire $D_f$ sous forme d'intervalles ou de réunion d'intervalles.

**Exemple.** $f(x) = \frac{x+1}{x-3} + \sqrt{5 - x}$. Le dénominateur impose $x - 3 \ne 0$, soit $x \ne 3$. La racine impose $5 - x \ge 0$, soit $x \le 5$. Les réels qui vérifient à la fois $x \le 5$ et $x \ne 3$ forment $D_f = ]-\infty\,;\,3[ \cup ]3\,;\,5]$.`,
      },
      {
        title: "Déterminer une fonction affine à partir de deux valeurs",
        body: r`1. Traduire les données par $f(x_1) = y_1$ et $f(x_2) = y_2$, avec $x_1 \ne x_2$.
2. Calculer le coefficient directeur $a = \frac{y_2 - y_1}{x_2 - x_1}$.
3. Calculer $b = y_1 - a x_1$.
4. Écrire $f(x) = ax + b$ et vérifier avec le second point.
5. En déduire le sens de variation selon le signe de $a$.

**Exemple.** $f$ est affine et vérifie $f(1) = 2$ et $f(3) = 8$. Alors $a = \frac{8-2}{3-1} = \frac{6}{2} = 3$, puis $b = 2 - 3 \times 1 = -1$. Donc $f(x) = 3x - 1$. Vérification : $f(3) = 9 - 1 = 8$. Comme $a = 3 > 0$, $f$ est strictement croissante sur $\mathbb{R}$.`,
      },
      {
        title: "Étudier la parité d'une fonction",
        body: r`1. Déterminer l'ensemble de définition $D_f$ et vérifier qu'il est symétrique par rapport à $0$ : pour tout $x \in D_f$, $-x \in D_f$.
2. Calculer $f(-x)$ en remplaçant $x$ par $-x$ dans l'expression, avec des parenthèses.
3. Comparer $f(-x)$ à $f(x)$ et à $-f(x)$ : si $f(-x) = f(x)$, $f$ est paire ; si $f(-x) = -f(x)$, $f$ est impaire.
4. Si aucune des deux égalités n'est vraie pour tout $x \in D_f$, $f$ n'est ni paire ni impaire ; un contre-exemple suffit à l'établir.
5. Interpréter graphiquement : symétrie par rapport à l'axe des ordonnées (paire) ou par rapport à l'origine (impaire).

**Exemple.** $f(x) = \frac{x}{x^2 + 1}$, définie sur $\mathbb{R}$ (car $x^2 + 1 \ne 0$ pour tout réel $x$). Pour tout $x \in \mathbb{R}$,
$$f(-x) = \frac{-x}{(-x)^2 + 1} = \frac{-x}{x^2 + 1} = -f(x).$$
La fonction $f$ est donc impaire et sa courbe est symétrique par rapport à l'origine $O$.`,
      },
      {
        title: "Résoudre graphiquement une équation ou une inéquation",
        body: r`1. Repérer sur le graphique les points d'intersection de $\mathcal{C}_f$ avec la droite $y = k$ (ou avec $\mathcal{C}_g$), et relever leurs abscisses.
2. Pour une équation, l'ensemble des solutions est l'ensemble de ces abscisses.
3. Pour une inéquation, déterminer sur chaque intervalle si $\mathcal{C}_f$ est au-dessus ou en dessous de la droite (ou de $\mathcal{C}_g$).
4. Écrire l'ensemble des solutions sous forme d'intervalles, avec les bornes incluses pour $\le$ et $\ge$, exclues pour $<$ et $>$.

**Exemple.** Sur un graphique, la courbe $\mathcal{C}_f$ coupe la droite $y = 3$ aux points d'abscisses $-1$ et $4$ ; elle est située sous cette droite pour $x \in ]-1\,;\,4[$ et au-dessus pour $x \in [-5\,;\,-1[ \cup ]4\,;\,5]$, le graphique étant tracé sur $[-5\,;\,5]$. Alors $f(x) = 3$ a pour solutions $\{-1\,;\,4\}$ ; $f(x) < 3$ a pour solutions $]-1\,;\,4[$ ; $f(x) \ge 3$ a pour solutions $[-5\,;\,-1] \cup [4\,;\,5]$.`,
      },
      {
        title: "Comparer deux fonctions par le signe de leur différence",
        body: r`1. Calculer $f(x) - g(x)$ et réduire au même dénominateur si nécessaire.
2. Factoriser l'expression obtenue pour déterminer son signe.
3. Dresser le raisonnement sur le signe (facteurs, signe d'un carré, d'un quotient) sur l'intervalle considéré.
4. Conclure : si $f(x) - g(x) \le 0$, alors $f(x) \le g(x)$ ; si $f(x) - g(x) < 0$, alors $f(x) < g(x)$.

**Exemple.** Pour $x \in [1\,;\,+\infty[$, comparons $x^2$ et $x$. On a $x^2 - x = x(x - 1)$. Comme $x \ge 1 > 0$ et $x - 1 \ge 0$, ce produit est positif ou nul, donc $x^2 \ge x$ pour tout $x \ge 1$, avec égalité en $x = 1$.

**Exemple.** Pour $x \in ]0\,;\,1[$, comparons $\frac{1}{x}$ et $\frac{1}{x^2}$ :
$$\frac{1}{x} - \frac{1}{x^2} = \frac{x - 1}{x^2} < 0,$$
car $x - 1 < 0$ et $x^2 > 0$. Donc $\frac{1}{x} < \frac{1}{x^2}$ pour tout $x \in ]0\,;\,1[$.`,
      },
    ],
  },
};
