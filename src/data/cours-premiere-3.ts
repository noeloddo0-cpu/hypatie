import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Première, chapitres « Trigonométrie » et « Produit scalaire ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursPremiere3: Record<string, CoursePack> = {
  "1re-trigonometrie": {
    objectives: [
      "Enrouler la droite réelle sur le cercle trigonométrique et convertir degrés et radians",
      "Lire le cosinus et le sinus d'un réel sur le cercle et utiliser les valeurs remarquables",
      "Exploiter la parité, la périodicité et les symétries pour calculer un angle associé",
      "Appliquer la formule fondamentale $\\cos^2 x + \\sin^2 x = 1$ et déterminer un signe selon le quadrant",
      "Résoudre une équation $\\cos x = a$ ou $\\sin x = a$ sur $\\mathbb{R}$ et sur un intervalle",
      "Démontrer une égalité trigonométrique et simplifier une expression à l'aide des angles associés",
      "Utiliser les formules d'addition, de duplication et la forme $a\\cos x + b\\sin x = R\\cos(x-\\varphi)$",
      "Étudier les fonctions sinus et cosinus et résoudre une inéquation trigonométrique simple",
    ],
    sections: [
      {
        title: "Introduction : la trigonométrie, langage des angles et du cercle",
        body: r`La trigonométrie est née de l'astronomie et de la géométrie du triangle, mais elle est devenue au lycée l'étude d'une **fonction du réel** : à chaque nombre $x$ on associe deux nombres $\cos x$ et $\sin x$. Ce passage du triangle au cercle est le cœur du chapitre. Une fois compris, il explique aussi bien le mouvement d'une roue que la représentation des courbes par la physique.

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) insistent sur trois exigences :
- **la visualisation exacte** : savoir placer un angle sur le cercle trigonométrique sans hésiter et lire immédiatement les signes ;
- **la rigueur des équivalences** : une équation trigonométrique ne se résout pas « en degrés » mais en radians, avec les $+2k\pi$, $k \in \mathbb{Z}$ ;
- **l'autonomie dans les formules** : les formules d'addition ne se récitent pas au hasard, elles se retrouvent à partir du cercle et de la symétrie.

**Prérequis de Seconde.** Théorème de Pythagore, triangles semblables, projeté orthogonal, repérage dans le plan, valeur absolue et intervalles de $\mathbb{R}$, notion de fonction et de courbe représentative.

**Attendu de fin de chapitre.** Savoir transformer un réel en point du cercle, en déduire cosinus et sinus, et revenir au réel pour résoudre une équation ou étudier un signe. Le formulaire et l'approfondissement en fin de chapitre donnent la vision d'ensemble et les extensions classiques.`,
      },
      {
        title: "1. Cercle trigonométrique et mesure des angles en radians",
        body: r`Soit $(O;I;J)$ un repère orthonormé direct du plan, c'est-à-dire que le quart de tour de $I$ vers $J$ est le sens positif. Le **cercle trigonométrique** $\mathcal{C}$ est le cercle de centre $O$ et de rayon $1$.

**Enroulement de la droite réelle.** Sur la droite des réels, tangente à $\mathcal{C}$ en $I$, on reporte une origine en $I$ et une unité égale au rayon. On enroule cette droite sur $\mathcal{C}$ : à chaque réel $x$ correspond un unique point $M(x)$ du cercle, obtenu en parcourant à partir de $I$ un arc de longueur $|x|$ dans le sens positif si $x \ge 0$, dans le sens négatif si $x < 0$. Les points $x$ et $x + 2k\pi$ ($k \in \mathbb{Z}$) donnent le même point, et ce sont les seuls : le tour complet du cercle a pour longueur $2\pi$, et l'on ne revient en $M$ qu'après un nombre entier de tours.

**Définition (cosinus et sinus).** Pour tout réel $x$, $\cos x$ et $\sin x$ sont l'abscisse et l'ordonnée du point $M(x)$ dans le repère $(O;I;J)$ :
$$M(x) = (\cos x\,;\,\sin x), \qquad \cos^2 x + \sin^2 x = 1 \text{ car } OM^2 = 1.$$
Cette dernière égalité n'est rien d'autre que Pythagore dans le triangle rectangle dont $M$ est le sommet.

**Degrés et radians.** Le radian est la mesure d'un angle qui intercepte un arc de longueur $1$ sur le cercle de rayon $1$. Un tour vaut $2\pi$ radians et $360^\circ$, donc :
$$\pi \text{ rad} = 180^\circ, \qquad 1 \text{ rad} = \frac{180}{\pi}^\circ, \qquad x^\circ = x \times \frac{\pi}{180} \text{ rad}.$$
**Exemples.** $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$, $150^\circ = \frac{5\pi}{6}$, $-60^\circ = -\frac{\pi}{3}$. Pour calculer avec des radians en trigonométrie, on **écrit toujours les angles en radians**, même si l'énoncé les donne en degrés.

**Repère de lecture.** Les points remarquables du cercle placent les quadrants : sur $]0;\frac{\pi}{2}[$, $\cos x > 0$ et $\sin x > 0$ ; sur $]\frac{\pi}{2};\pi[$, $\cos x < 0$ et $\sin x > 0$ ; sur $]\pi;\frac{3\pi}{2}[$, les deux sont négatifs ; sur $]\frac{3\pi}{2};2\pi[$, $\cos x > 0$ et $\sin x < 0$. Sur les axes, l'une des deux coordonnées est nulle. Des deux nombres, l'un au moins peut être négatif, mais jamais sa valeur absolue ne dépasse $1$.

> **Point de méthode.** Ne jamais « mélanger » degrés et radians dans une même formule : $\cos(60)$ sans symbole désigne le cosinus de $60$ radians. Écrire $\cos\frac{\pi}{3}$ et non $\cos 60$.`,
      },
      {
        title: "2. Cosinus et sinus d'un réel : propriétés de base",
        body: r`Pour tout réel $x$, le point $M(x)$ est sur le cercle unité, donc ses coordonnées vérifient $-1 \le \cos x \le 1$ et $-1 \le \sin x \le 1$. Plus précisément, les réels $x$ tels que $\cos x = 1$ sont $x \equiv 0 \pmod{2\pi}$, ceux tels que $\cos x = -1$ sont $x \equiv \pi \pmod{2\pi}$, ceux tels que $\sin x = 0$ sont $x \equiv 0 \pmod{\pi}$.

**Formula fondamentale.** Pour tout $x \in \mathbb{R}$ :
$$\cos^2 x + \sin^2 x = 1.$$
**Conséquence utile.** Si $|\sin x| = \frac35$, alors $\cos^2 x = 1 - \frac{9}{25} = \frac{16}{25}$, donc $\cos x = \frac45$ ou $\cos x = -\frac45$. La donnée du quadrant (ou de l'appartenance à un intervalle) fixe le signe : sur $]\frac{\pi}{2};\pi[$, $\cos x < 0$ donc $\cos x = -\frac45$.

**Symétrie par rapport à l'axe des abscisses : parité.** Les points $M(x)$ et $M(-x)$ ont même abscisse et des ordonnées opposées. Donc
$$\cos(-x) = \cos x \quad (\cos \text{ est paire}), \qquad \sin(-x) = -\sin x \quad (\sin \text{ est impaire}).$$
**Symétrie par rapport à l'axe des ordonnées.** Les points $M(x)$ et $M(\pi - x)$ sont symétriques par rapport à l'axe des ordonnées, d'où
$$\cos(\pi - x) = -\cos x, \qquad \sin(\pi - x) = \sin x.$$
**Demi-tour.** $M(x + \pi)$ est le point diamétralement opposé à $M(x)$, donc
$$\cos(x + \pi) = -\cos x, \qquad \sin(x + \pi) = -\sin x.$$
**Rotation d'un quart de tour.** Le point $M(x + \frac{\pi}{2})$ s'obtient à partir de $M(x)$ en tournant d'un quart de tour positif : dans le repère, $(X;Y) \mapsto (-Y;X)$. Ainsi
$$\cos\left(x + \frac{\pi}{2}\right) = -\sin x, \qquad \sin\left(x + \frac{\pi}{2}\right) = \cos x.$$
En remplaçant $x$ par $-x$ on obtient les formules avec $\frac{\pi}{2} - x$ :
$$\cos\left(\frac{\pi}{2} - x\right) = \sin x, \qquad \sin\left(\frac{\pi}{2} - x\right) = \cos x.$$

> **Erreur classique.** $\sin(\pi - x) = \sin x$ mais $\sin(\pi + x) = -\sin x$ : le signe change pour une demi-tour, pas pour une symétrie par rapport à l'axe des ordonnées. Seule la parité de $\cos$ justifie $\cos(-x) = \cos x$ ; pour $\sin$, $\sin(-x) = -\sin x$.`,
      },
      {
        title: "3. Valeurs remarquables et angles associés",
        body: r`**Valeurs remarquables du premier quadrant.** Elles se déduisent de deux triangles : le triangle équilatéral coupé en deux (angles $\frac{\pi}{6}$ et $\frac{\pi}{3}$) et le triangle rectangle isocèle (angle $\frac{\pi}{4}$).

- $x = 0$ : $\cos 0 = 1$, $\sin 0 = 0$.
- $x = \frac{\pi}{6}$ : $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, $\sin\frac{\pi}{6} = \frac12$.
- $x = \frac{\pi}{4}$ : $\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, $\sin\frac{\pi}{4} = \frac{\sqrt2}{2}$.
- $x = \frac{\pi}{3}$ : $\cos\frac{\pi}{3} = \frac12$, $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$.
- $x = \frac{\pi}{2}$ : $\cos\frac{\pi}{2} = 0$, $\sin\frac{\pi}{2} = 1$.
- $x = \pi$ : $\cos\pi = -1$, $\sin\pi = 0$.
- $x = \frac{3\pi}{2}$ : $\cos\frac{3\pi}{2} = 0$, $\sin\frac{3\pi}{2} = -1$.

Retenir le **quadrillage** : dans le premier quadrant, le cosinus décroît de $1$ à $0$ et le sinus croît de $0$ à $1$ ; l'ordre $\frac{\sqrt2}{2} < \frac{\sqrt3}{2}$ s'obtient en comparant les carrés $\frac12 < \frac34$.

**Méthode des angles associés.** Pour calculer la valeur exacte d'un cosinus ou d'un sinus hors du premier quadrant, on écrit l'angle sous l'une des formes $\pi - a$, $\pi + a$, $2\pi - a$ ou $-a$, avec $a$ dans $[0;\frac{\pi}{2}]$, puis on applique les formules de symétrie.

**Exemples rédigés.**
- $\cos\frac{2\pi}{3} = \cos\left(\pi - \frac{\pi}{3}\right) = -\cos\frac{\pi}{3} = -\frac12$ ; $\sin\frac{2\pi}{3} = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\frac{\pi}{3} = \frac{\sqrt3}{2}$.
- $\cos\frac{5\pi}{6} = \cos\left(\pi - \frac{\pi}{6}\right) = -\frac{\sqrt3}{2}$ ; $\sin\frac{5\pi}{6} = \frac12$.
- $\cos\frac{4\pi}{3} = \cos\left(\pi + \frac{\pi}{3}\right) = -\frac12$ ; $\sin\frac{4\pi}{3} = -\frac{\sqrt3}{2}$.
- $\sin\frac{5\pi}{4} = \sin\left(2\pi - \frac{3\pi}{4}\right)$ : plus simplement $\frac{5\pi}{4} = \pi + \frac{\pi}{4}$, donc $\sin\frac{5\pi}{4} = -\sin\frac{\pi}{4} = -\frac{\sqrt2}{2}$.
- $\cos\left(-\frac{\pi}{6}\right) = \cos\frac{\pi}{6} = \frac{\sqrt3}{2}$ ; $\sin\left(-\frac{\pi}{6}\right) = -\frac12$.

**Astuce de tableau.** Pour $x$ de la forme $\frac{k\pi}{6}$, les valeurs sont $0, \pm\frac12, \pm\frac{\sqrt2}{2}$ (pour $k$ impair), $\pm\frac{\sqrt3}{2}, \pm1$ ; pour $\frac{k\pi}{4}$, elles sont $0, \pm\frac{\sqrt2}{2}, \pm1$. On place l'angle sur le cercle, on repère le quadrant, puis on donne le signe.

> **Contre-exemple.** $\sin\frac{5\pi}{6} \ne -\frac12$ : l'angle $\frac{5\pi}{6}$ est dans le deuxième quadrant, où le sinus est positif. C'est le cosinus qui vaut $-\frac{\sqrt3}{2}$.`,
      },
      {
        title: "4. Résolution des équations cos x = a et sin x = a",
        body: r`Soit $a \in [-1;1]$. Sur le cercle trigonométrique, $\cos x = a$ signifie que le point $M(x)$ a pour abscisse $a$ : c'est l'intersection du cercle avec la droite verticale d'équation $X = a$, qui coupe le cercle en deux points symétriques par rapport à l'axe des abscisses. De même, $\sin x = b$ coupe le cercle par la droite horizontale $Y = b$ en deux points symétriques par rapport à l'axe des ordonnées.

**Théorème (équations de référence).** Si $\alpha$ est un réel tel que $\cos\alpha = a$ (avec $a \in [-1;1]$), alors
$$\cos x = a \iff x = \alpha + 2k\pi \quad \text{ou} \quad x = -\alpha + 2k\pi, \qquad k \in \mathbb{Z}.$$
Si $\beta$ est un réel tel que $\sin\beta = b$ (avec $b \in [-1;1]$), alors
$$\sin x = b \iff x = \beta + 2k\pi \quad \text{ou} \quad x = \pi - \beta + 2k\pi, \qquad k \in \mathbb{Z}.$$
**Démonstration.** Traitons le cas du cosinus. Notons $\alpha$ une solution. Les points du cercle d'abscisse $a$ sont $M(\alpha)$ et son symétrique par rapport à l'axe des abscisses, qui est $M(-\alpha)$ (car $(-\alpha)$ a même abscisse et une ordonnée opposée). Les seuls réels donnant un point donné sont de la forme $\theta + 2k\pi$ ; on obtient donc exactement les deux familles annoncées. Le cas du sinus est identique avec la symétrie par rapport à l'axe des ordonnées, qui échange $\beta$ et $\pi - \beta$ car $\sin(\pi - \beta) = \sin\beta$.

**Cas particuliers à connaître.**
- $\cos x = 1 \iff x = 2k\pi$ ; $\cos x = -1 \iff x = \pi + 2k\pi$ ; $\cos x = 0 \iff x = \frac{\pi}{2} + k\pi$.
- $\sin x = 0 \iff x = k\pi$ ; $\sin x = 1 \iff x = \frac{\pi}{2} + 2k\pi$ ; $\sin x = -1 \iff x = -\frac{\pi}{2} + 2k\pi$.
- $\cos x = \sin y \iff x \equiv \frac{\pi}{2} - y \pmod{2\pi}$.

**Exemples rédigés.**
1. Résoudre $2\cos x - \sqrt3 = 0$ sur $\mathbb{R}$. On a $\cos x = \frac{\sqrt3}{2} = \cos\frac{\pi}{6}$, donc
$$x = \frac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = -\frac{\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}.$$
2. Résoudre $\sin x = -\frac{\sqrt2}{2}$ sur $\mathbb{R}$. On repère $\sin\left(-\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$, donc
$$x = -\frac{\pi}{4} + 2k\pi \quad \text{ou} \quad x = \pi - \left(-\frac{\pi}{4}\right) + 2k\pi = \frac{5\pi}{4} + 2k\pi, \qquad k \in \mathbb{Z}.$$
3. Sur $[0;2\pi]$, $\sin x = \frac12$ a pour solutions $\frac{\pi}{6}$ et $\frac{5\pi}{6}$ (on a pris $k = 0$ dans chaque famille et vérifié qu'aucun autre $k$ ne tombe dans l'intervalle).
4. L'équation $\cos x = 2$ n'a aucune solution, car $\cos x \le 1$ pour tout réel $x$.

> **Piège.** L'écriture $x = \pm\frac{\pi}{6} + 2k\pi$ est correcte pour le cosinus, mais $x = \pm\frac{\pi}{6} + k\pi$ serait fausse : le $+2k\pi$ est une conséquence du fait que la période de $\cos$ est $2\pi$, pas $\pi$. Pour le sinus, ce n'est pas $\pm\beta$ mais $\beta$ et $\pi - \beta$.`,
      },
      {
        title: "5. Formules d'addition et de duplication",
        body: r`**Théorème (formules d'addition).** Pour tous réels $a$ et $b$ :
$$\cos(a+b) = \cos a\cos b - \sin a\sin b, \qquad \cos(a-b) = \cos a\cos b + \sin a\sin b,$$
$$\sin(a+b) = \sin a\cos b + \cos a\sin b, \qquad \sin(a-b) = \sin a\cos b - \cos a\sin b.$$
**Idée de démonstration.** On se place dans le repère orthonormé direct $(O;I;J)$ et on note $A$ le point de $\mathcal{C}$ d'angle $a$ et $B$ celui d'angle $a+b$. En écrivant le produit scalaire des vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ de deux manières — par les coordonnées et par l'angle $b$ — on obtient exactement $\cos(a+b)$ ; la rotation d'un quart de tour transforme le cosinus en sinus et donne la seconde formule. Les formules avec $a - b$ s'obtiennent en remplaçant $b$ par $-b$ et en utilisant la parité et l'imparité.

**Formules de duplication.** En prenant $b = a$ :
$$\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a, \qquad \sin 2a = 2\sin a\cos a.$$
Les trois écritures de $\cos 2a$ se déduisent de $\cos^2 a + \sin^2 a = 1$. On en tire aussi, en remplaçant $a$ par $\frac{x}{2}$ :
$$\cos^2 x = \frac{1 + \cos 2x}{2}, \qquad \sin^2 x = \frac{1 - \cos 2x}{2}.$$
**Exemple rédigé : angle moitié.** Calculons $\cos\frac{\pi}{12}$ et $\sin\frac{\pi}{12}$. On écrit $\frac{\pi}{12} = \frac{\pi}{3} - \frac{\pi}{4}$ :
$$\cos\frac{\pi}{12} = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac12 \cdot \frac{\sqrt2}{2} + \frac{\sqrt3}{2} \cdot \frac{\sqrt2}{2} = \frac{\sqrt2 + \sqrt6}{4} = \frac{\sqrt6 + \sqrt2}{4}.$$
$$\sin\frac{\pi}{12} = \sin\frac{\pi}{3}\cos\frac{\pi}{4} - \cos\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{\sqrt3}{2}\cdot\frac{\sqrt2}{2} - \frac12\cdot\frac{\sqrt2}{2} = \frac{\sqrt6 - \sqrt2}{4}.$$
On vérifie la cohérence : $(\sqrt6+\sqrt2)^2 = 8 + 4\sqrt3$ et $(\sqrt6-\sqrt2)^2 = 8 - 4\sqrt3$, donc $\cos^2\frac{\pi}{12} + \sin^2\frac{\pi}{12} = \frac{(8+4\sqrt3)+(8-4\sqrt3)}{16} = \frac{16}{16} = 1$.

**Autres exemples.** $\cos\frac{7\pi}{12} = \cos\left(\frac{\pi}{3} + \frac{\pi}{4}\right) = \frac{\sqrt2 - \sqrt6}{4}$ par $\cos(a+b)$ ; $\sin\frac{5\pi}{12} = \sin\left(\frac{\pi}{6} + \frac{\pi}{4}\right) = \frac{\sqrt2 + \sqrt6}{4}$.

**Formules de produit (hors programme strict, mais utiles).** En additionnant et en soustrayant les formules d'addition :
$$\cos a\cos b = \frac{\cos(a+b) + \cos(a-b)}{2}, \qquad \sin a\sin b = \frac{\cos(a-b) - \cos(a+b)}{2},$$
$$\sin a\cos b = \frac{\sin(a+b) + \sin(a-b)}{2}.$$

> **Signe d'addition.** Dans $\cos(a+b)$, c'est un **moins** ; dans $\cos(a-b)$, un **plus** ; pour le sinus, c'est l'ordre inverse. Une erreur de signe sur $\cos(a+b)$ change tout le résultat.`,
      },
      {
        title: "6. Tangente et forme a cos x + b sin x",
        body: r`**Définition (tangente).** Pour $x \not\equiv \frac{\pi}{2} \pmod{\pi}$, on pose
$$\tan x = \frac{\sin x}{\cos x}.$$
La tangente est la pente de la droite $(OM(x))$ ; dans le triangle rectangle de référence, $\tan x = \frac{\text{côté opposé}}{\text{côté adjacent}}$. Voici les valeurs remarquables :
$$\tan 0 = 0, \quad \tan\frac{\pi}{6} = \frac{1}{\sqrt3} = \frac{\sqrt3}{3}, \quad \tan\frac{\pi}{4} = 1, \quad \tan\frac{\pi}{3} = \sqrt3.$$
**Propriétés.** La tangente est impaire, $\tan(x + \pi) = \tan x$ (période $\pi$), et pour tous $a, b$ tels que les tangentes soient définies et $1 - \tan a\tan b \ne 0$ :
$$\tan(a+b) = \frac{\tan a + \tan b}{1 - \tan a\tan b}, \qquad \tan(a-b) = \frac{\tan a - \tan b}{1 + \tan a\tan b}, \qquad \tan 2a = \frac{2\tan a}{1 - \tan^2 a}.$$
On démontre la première en écrivant $\tan(a+b) = \frac{\sin(a+b)}{\cos(a+b)}$ puis en divisant numérateur et dénominateur par $\cos a\cos b$. Enfin, la formule fondamentale se divise par $\cos^2 x$ :
$$1 + \tan^2 x = \frac{1}{\cos^2 x} \quad (\cos x \ne 0).$$

**Équation $\tan x = k$.** Si $\tan\alpha = k$, alors $\tan x = \tan\alpha \iff x = \alpha + k\pi$, $k \in \mathbb{Z}$ : la période est $\pi$ et non $2\pi$. Exemple : $\tan x = \sqrt3 \iff x = \frac{\pi}{3} + k\pi$.

**Forme $a\cos x + b\sin x$.** Soit $a, b$ deux réels non tous nuls et $R = \sqrt{a^2 + b^2}$. Posons $\cos\varphi = \frac{a}{R}$ et $\sin\varphi = \frac{b}{R}$ : un tel réel $\varphi$ existe car $\left(\frac{a}{R}\right)^2 + \left(\frac{b}{R}\right)^2 = 1$. Alors la formule d'addition donne
$$a\cos x + b\sin x = R(\cos\varphi\cos x + \sin\varphi\sin x) = R\cos(x - \varphi).$$
On a aussi $a\cos x + b\sin x = R\sin(x + \psi)$ avec $\cos\psi = \frac{b}{R}$ et $\sin\psi = \frac{a}{R}$.

**Conséquence sur les équations.** $a\cos x + b\sin x = c$ équivaut à $\cos(x - \varphi) = \frac{c}{R}$. Cette équation admet des solutions si et seulement si $|c| \le R$, c'est-à-dire $c^2 \le a^2 + b^2$.

**Exemple rédigé.** Résoudre $\cos x + \sqrt3\sin x = \sqrt2$. Ici $R = \sqrt{1 + 3} = 2$. On écrit $\cos x + \sqrt3\sin x = 2\left(\frac12\cos x + \frac{\sqrt3}{2}\sin x\right) = 2\cos\left(x - \frac{\pi}{3}\right)$. L'équation devient $\cos\left(x - \frac{\pi}{3}\right) = \frac{\sqrt2}{2}$, donc
$$x - \frac{\pi}{3} = \frac{\pi}{4} + 2k\pi \quad \text{ou} \quad x - \frac{\pi}{3} = -\frac{\pi}{4} + 2k\pi,$$
soit $x = \frac{7\pi}{12} + 2k\pi$ ou $x = \frac{\pi}{12} + 2k\pi$, $k \in \mathbb{Z}$.

> **Erreur classique.** Oublier que $R$ est **positif** et que $\varphi$ est défini à $2\pi$ près : on fixe $\varphi$ par ses deux coordonnées $\cos\varphi$ et $\sin\varphi$, pas par le seul cosinus. Et l'équation $\cos(x-\varphi) = \frac{c}{R}$ n'a pas de solution dès que $|c| > R$.`,
      },
      {
        title: "7. Fonctions sinus et cosinus : périodicité, parité, courbes",
        body: r`Les fonctions $\sin$ et $\cos$ sont définies sur $\mathbb{R}$ tout entier et à valeurs dans $[-1;1]$.

**Périodicité.** Pour tout $x$, $\cos(x + 2\pi) = \cos x$ et $\sin(x + 2\pi) = \sin x$ : les fonctions sont $2\pi$-périodiques. De plus $2\pi$ est la plus petite période strictement positive de chacune (pour $\cos$, si $T > 0$ vérifie $\cos(x+T) = \cos x$ pour tout $x$, alors en $x = 0$ on a $\cos T = 1$, donc $T \in 2\pi\mathbb{N}$, et la plus petite valeur positive est $2\pi$ ; même argument pour $\sin$ avec $\sin\frac{\pi}{2} = 1$).

**Parité.** $\cos$ est paire, $\sin$ est impaire. Les courbes sont donc symétriques : celle de $\cos$ par rapport à l'axe des ordonnées, celle de $\sin$ par rapport à l'origine.

**Conséquence pour l'étude.** On peut restreindre l'étude à un intervalle de longueur $2\pi$, par exemple $[-\pi;\pi]$ ou $[0;2\pi]$, puis reproduire la courbe par translation de vecteur $2\pi\vec i$. Pour $\cos$, la parité permet même d'étudier seulement $[0;\pi]$ puis de symétriser.

**Tableau de variations et courbes.** Sur $[0;\pi]$ :
- $\cos$ décroît de $1$ (en $0$) à $-1$ (en $\pi$), en passant par $0$ en $\frac{\pi}{2}$.
- $\sin$ croît de $0$ (en $0$) à $1$ (en $\frac{\pi}{2}$), puis décroît de $1$ à $0$ (en $\pi$).

Les courbes sont des **sinusoïdes** translatées l'une de l'autre : $\sin x = \cos\left(x - \frac{\pi}{2}\right)$, ce qui s'obtient par la formule $\cos\left(\frac{\pi}{2} - u\right) = \sin u$ avec $u = x - \frac{\pi}{2}$ — plus directement $\cos\left(x - \frac{\pi}{2}\right) = \cos\left(\frac{\pi}{2} - x\right) = \sin x$ car $\cos$ est paire.

**Exemple de lecture graphique.** Sur $[0;2\pi]$, résoudre $\cos x \ge \frac12$. La droite verticale d'abscisse $\frac12$ coupe le cercle aux angles $\frac{\pi}{3}$ et $\frac{5\pi}{3}$ ; le cosinus est supérieur ou égal à $\frac12$ sur la portion du cercle qui va de $-\frac{\pi}{3}$ à $\frac{\pi}{3}$ autour de $I$. Sur $[0;2\pi]$, l'ensemble des solutions est donc $\left[0;\frac{\pi}{3}\right] \cup \left[\frac{5\pi}{3};2\pi\right]$. Sur $\mathbb{R}$, c'est la réunion des intervalles $\left[-\frac{\pi}{3} + 2k\pi;\frac{\pi}{3} + 2k\pi\right]$, $k \in \mathbb{Z}$.

**Exemple de lecture du sinus.** Sur $[0;2\pi]$, $\sin x > \frac{\sqrt2}{2}$ équivaut à $x \in \left]\frac{\pi}{4};\frac{3\pi}{4}\right[$ : ce sont les points du cercle situés strictement au-dessus de la droite horizontale d'ordonnée $\frac{\sqrt2}{2}$.

> **Point de vigilance.** Une inéquation trigonométrique se résout **sur le cercle** ou avec la courbe, jamais en « simplifiant » par $\cos$ ou $\sin$ : la fonction $\cos$ n'est pas croissante sur $\mathbb{R}$ et change de sens de variation.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Mélanger degrés et radians.** Dans $\cos\frac{\pi}{3}$, l'angle est en radians ; écrire $\cos 60$ désigne $60$ radians. Convertir systématiquement : $x^\circ = \frac{\pi x}{180}$.
- **Oublier la période $2\pi$.** Les solutions de $\cos x = \frac12$ sont $x = \pm\frac{\pi}{3} + 2k\pi$ et non $\pm\frac{\pi}{3} + k\pi$. Pour $\tan$, en revanche, la période est $\pi$.
- **Confondre les deux familles du sinus.** $\sin x = \sin\alpha$ donne $x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$ ; écrire $x = -\alpha + 2k\pi$ est faux en général (c'est la formule du cosinus).
- **Inverser les signes des angles associés.** $\cos(\pi - x) = -\cos x$ mais $\sin(\pi - x) = +\sin x$ ; $\sin(\pi + x) = -\sin x$. Pour $\cos\left(\frac{\pi}{2} - x\right) = \sin x$, la fonction change de nom.
- **Oublier le signe de la racine.** De $\cos^2 x = \frac{16}{25}$ on tire $\cos x = \pm\frac45$ : c'est le quadrant qui tranche. Écrire directement $\cos x = \frac45$ sans justifier le signe est une faute.
- **Appliquer les formules d'addition avec le mauvais signe.** $\cos(a+b) = \cos a\cos b - \sin a\sin b$ (moins), $\sin(a+b) = \sin a\cos b + \cos a\sin b$ (plus).
- **Écrire $\cos 2a = 2\cos a$ ou $\cos 2a = \cos^2 a$.** La duplication est $\cos 2a = 2\cos^2 a - 1 = 1 - 2\sin^2 a = \cos^2 a - \sin^2 a$.
- **Confondre $\cos^2 x$ et $\cos(x^2)$.** $\cos^2 x$ signifie $(\cos x)^2$, jamais $\cos(x^2)$.
- **Résoudre une inéquation comme une équation.** $\cos x \ge \frac12$ ne donne pas $x \ge \frac{\pi}{3}$ : sur $[0;2\pi]$, les solutions forment deux intervalles $\left[0;\frac{\pi}{3}\right] \cup \left[\frac{5\pi}{3};2\pi\right]$.
- **Oublier le domaine de la tangente.** $\tan x$ n'existe pas lorsque $\cos x = 0$, donc $\tan 2a = \frac{2\tan a}{1 - \tan^2 a}$ exige $a \not\equiv \frac{\pi}{2} \pmod{\pi}$ et $\tan a \ne \pm1$.

> **Réflexe de vérification.** Placer l'angle sur le cercle et contrôler le signe et l'ordre de grandeur ($|\cos x|, |\sin x| \le 1$) ; pour une équation, tester une solution trouvée dans l'équation de départ.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent parfois le programme strict de Première, mais ils sont classiques dans les devoirs des grands lycées, aux olympiades et dans la préparation de Terminale. Ils se démontrent avec les seuls outils du chapitre.

**A. Pourquoi le radian ? Dérivabilité et limite de référence.** Pour $h$ petit, la longueur de l'arc $\sin h$ est proche de $h$. Plus précisément, pour tout $h \in \left]0;\frac{\pi}{2}\right[$ : $\sin h < h < \tan h$. On en déduit, en divisant par $\sin h > 0$ :
$$1 < \frac{h}{\sin h} < \frac{1}{\cos h}, \qquad \text{donc} \qquad \cos h < \frac{\sin h}{h} < 1.$$
Comme $\cos h \to 1$ quand $h \to 0$, le théorème des gendarmes donne
$$\lim_{h \to 0} \frac{\sin h}{h} = 1, \qquad \text{puis} \qquad \lim_{h \to 0} \frac{\cos h - 1}{h} = 0$$
(en écrivant $\cos h - 1 = -2\sin^2\frac{h}{2}$). On en déduit les dérivées :
$$\sin' x = \cos x, \qquad \cos' x = -\sin x.$$
En effet, $\frac{\sin(x+h) - \sin x}{h} = \frac{\sin x(\cos h - 1) + \cos x\sin h}{h} \to \cos x$ ; de même pour $\cos$. C'est l'une des raisons pour lesquelles on mesure les angles en radians : en degrés, les dérivées seraient multipliées par $\frac{\pi}{180}$.

**B. Inégalités trigonométriques classiques.** Pour tout réel $x$ :
- $\sin x \le x$ pour $x \ge 0$, et $x \le \sin x$ pour $x \le 0$ ; plus généralement $|\sin x| \le |x|$.
- $|\sin x| \le 1$ et $|\cos x| \le 1$, avec égalité respectivement en $x \equiv \frac{\pi}{2} \pmod{\pi}$ et $x \equiv 0 \pmod{\pi}$.
- Pour $x \in \left[0;\frac{\pi}{2}\right]$, $\sin x \le x \le \tan x$, et $1 - \frac{x^2}{2} \le \cos x \le 1 - \frac{x^2}{2} + \frac{x^4}{24}$.
- Inégalité de concavité du sinus : pour $a, b \in [0;\pi]$, $\sin\frac{a+b}{2} \ge \frac{\sin a + \sin b}{2}$.
La première inégalité se démontre par l'étude de $f(x) = x - \sin x$ : $f'(x) = 1 - \cos x \ge 0$, donc $f$ croît et $f(x) \ge f(0) = 0$ pour $x \ge 0$.

**C. Formules de l'angle moitié et linéarisation.** Pour $x \not\equiv \pi \pmod{2\pi}$ :
$$\tan\frac{x}{2} = \frac{\sin x}{1 + \cos x} = \frac{1 - \cos x}{\sin x}.$$
Démonstration : $\frac{\sin x}{1+\cos x} = \frac{2\sin\frac{x}{2}\cos\frac{x}{2}}{2\cos^2\frac{x}{2}} = \tan\frac{x}{2}$ ; la seconde égalité s'obtient en multipliant numérateur et dénominateur par $1 - \cos x$ et en utilisant $\sin^2 x = 1 - \cos^2 x$. La linéarisation utilise $\cos^2 x = \frac{1+\cos 2x}{2}$ et $\sin 2x = 2\sin x\cos x$ pour transformer un produit en somme, technique essentielle pour les intégrales en Terminale.

**D. Les valeurs de $\cos\frac{\pi}{5}$ et le pentagone régulier.** Posons $\theta = \frac{\pi}{5}$, de sorte que $5\theta = \pi$ et $2\theta = \pi - 3\theta$. En prenant le cosinus : $\cos 2\theta = -\cos 3\theta$. Avec $\cos 2\theta = 2\cos^2\theta - 1$ et $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ (obtenue en appliquant deux fois la duplication), en posant $c = \cos\theta$ :
$$2c^2 - 1 = -(4c^3 - 3c) \iff 4c^3 + 2c^2 - 3c - 1 = 0 \iff (c + 1)(4c^2 - 2c - 1) = 0.$$
Comme $c \ne -1$, $4c^2 - 2c - 1 = 0$, et comme $c > 0$ : $\cos\frac{\pi}{5} = \frac{1+\sqrt5}{4}$. C'est la construction du pentagone régulier liée au nombre d'or.

**E. Théorème de Pythagore trigonométrique et $\cos\frac{\pi}{12}$ par duplication.** En appliquant $\cos 2a = 2\cos^2 a - 1$ avec $a = \frac{\pi}{12}$ et en sachant que $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$ : $\cos^2\frac{\pi}{12} = \frac{1 + \frac{\sqrt3}{2}}{2} = \frac{2 + \sqrt3}{4}$. Or $\frac{2 + \sqrt3}{4} = \frac{8 + 4\sqrt3}{16} = \frac{(\sqrt6 + \sqrt2)^2}{16}$, ce qui redonne $\cos\frac{\pi}{12} = \frac{\sqrt6 + \sqrt2}{4}$. Cette identité typique des DS — reconnaître un carré parfait contenant des racines — mérite d'être maîtrisée.

**F. Forme complexe d'un angle (aperçu pour Terminale).** Pour $\theta \in \mathbb{R}$, $e^{i\theta} = \cos\theta + i\sin\theta$. Les formules d'addition deviennent $e^{i(a+b)} = e^{ia}e^{ib}$, et la formule de Moivre : $\cos n\theta + i\sin n\theta = (\cos\theta + i\sin\theta)^n$. C'est la façon la plus rapide de retrouver les formules d'addition, de duplication et même de linéarisation.

**G. Exercice type LLG (résumé).** Montrer que pour tout réel $x$, $\sin^6 x + \cos^6 x = 1 - 3\sin^2 x\cos^2 x$. Si $u = \sin^2 x$ et $v = \cos^2 x$, alors $u + v = 1$ et $uv = \sin^2 x\cos^2 x$, donc $u^3 + v^3 = (u+v)^3 - 3uv(u+v) = 1 - 3uv$. Cette identité se retrouve par $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$ avec $u + v = 1$.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Cercle et radians.**
- $M(x) = (\cos x\,;\,\sin x)$ sur le cercle de centre $O$ et de rayon $1$.
- $\cos^2 x + \sin^2 x = 1$ ; $-1 \le \cos x \le 1$ ; $-1 \le \sin x \le 1$.
- $\pi$ rad $= 180^\circ$ ; $x^\circ = \frac{\pi x}{180}$ rad.
- Période : $\cos(x + 2k\pi) = \cos x$ ; $\sin(x + 2k\pi) = \sin x$ ; $\tan(x + k\pi) = \tan x$.

**Valeurs remarquables.**
- $\cos 0 = 1$, $\sin 0 = 0$ ; $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$, $\sin\frac{\pi}{6} = \frac12$ ; $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{\sqrt2}{2}$ ; $\cos\frac{\pi}{3} = \frac12$, $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$ ; $\cos\frac{\pi}{2} = 0$, $\sin\frac{\pi}{2} = 1$.
- $\cos\pi = -1$, $\sin\pi = 0$ ; $\cos\frac{3\pi}{2} = 0$, $\sin\frac{3\pi}{2} = -1$.
- $\tan\frac{\pi}{6} = \frac{\sqrt3}{3}$ ; $\tan\frac{\pi}{4} = 1$ ; $\tan\frac{\pi}{3} = \sqrt3$.

**Angles associés.**
- $\cos(-x) = \cos x$, $\sin(-x) = -\sin x$ (parité).
- $\cos(\pi - x) = -\cos x$, $\sin(\pi - x) = \sin x$.
- $\cos(\pi + x) = -\cos x$, $\sin(\pi + x) = -\sin x$.
- $\cos\left(\frac{\pi}{2} - x\right) = \sin x$, $\sin\left(\frac{\pi}{2} - x\right) = \cos x$.
- $\cos\left(\frac{\pi}{2} + x\right) = -\sin x$, $\sin\left(\frac{\pi}{2} + x\right) = \cos x$.
- $\cos(2\pi - x) = \cos x$, $\sin(2\pi - x) = -\sin x$.

**Équations.**
- $\cos x = \cos\alpha \iff x = \alpha + 2k\pi$ ou $x = -\alpha + 2k\pi$, $k \in \mathbb{Z}$.
- $\sin x = \sin\alpha \iff x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$, $k \in \mathbb{Z}$.
- $\tan x = \tan\alpha \iff x = \alpha + k\pi$, $k \in \mathbb{Z}$.
- $\cos x = 0 \iff x = \frac{\pi}{2} + k\pi$ ; $\sin x = 0 \iff x = k\pi$.

**Formules d'addition.**
- $\cos(a+b) = \cos a\cos b - \sin a\sin b$ ; $\cos(a-b) = \cos a\cos b + \sin a\sin b$.
- $\sin(a+b) = \sin a\cos b + \cos a\sin b$ ; $\sin(a-b) = \sin a\cos b - \cos a\sin b$.
- $\tan(a+b) = \frac{\tan a + \tan b}{1 - \tan a\tan b}$ ; $\tan(a-b) = \frac{\tan a - \tan b}{1 + \tan a\tan b}$.

**Duplication et produits.**
- $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$ ; $\sin 2a = 2\sin a\cos a$.
- $\cos^2 a = \frac{1 + \cos 2a}{2}$ ; $\sin^2 a = \frac{1 - \cos 2a}{2}$.
- $\tan 2a = \frac{2\tan a}{1 - \tan^2 a}$ ; $1 + \tan^2 x = \frac{1}{\cos^2 x}$.
- $\cos a\cos b = \frac{\cos(a-b) + \cos(a+b)}{2}$ ; $\sin a\sin b = \frac{\cos(a-b) - \cos(a+b)}{2}$ ; $\sin a\cos b = \frac{\sin(a+b) + \sin(a-b)}{2}$.

**Forme linéaire.**
- $a\cos x + b\sin x = R\cos(x - \varphi)$ avec $R = \sqrt{a^2 + b^2}$, $\cos\varphi = \frac{a}{R}$, $\sin\varphi = \frac{b}{R}$.
- $a\cos x + b\sin x = c$ a des solutions si et seulement si $c^2 \le a^2 + b^2$.

**Fonctions (approfondissement).**
- $\sin' x = \cos x$, $\cos' x = -\sin x$.
- $\lim_{h \to 0}\frac{\sin h}{h} = 1$, $\lim_{h \to 0}\frac{\cos h - 1}{h} = 0$.
- $\cos\frac{\pi}{12} = \frac{\sqrt6 + \sqrt2}{4}$, $\sin\frac{\pi}{12} = \frac{\sqrt6 - \sqrt2}{4}$.
- $\cos\frac{\pi}{5} = \frac{1 + \sqrt5}{4}$.`,
      },
    ],
    methods: [
      {
        title: "Placer un angle et déterminer cosinus, sinus et signes",
        body: r`1. Écrire l'angle en radians et le décomposer par rapport à $\pi$ : par exemple $\frac{4\pi}{3} = \pi + \frac{\pi}{3}$.
2. Repérer le point sur le cercle trigonométrique : $\frac{\pi}{3}$ est dans le premier quadrant, $\pi + \frac{\pi}{3}$ est son symétrique par rapport à $O$, donc dans le troisième quadrant.
3. En déduire les signes : dans le troisième quadrant, $\cos < 0$ et $\sin < 0$.
4. Calculer les valeurs absolues à partir de l'angle de référence $\frac{\pi}{3}$ : $\cos\frac{4\pi}{3} = -\frac12$ et $\sin\frac{4\pi}{3} = -\frac{\sqrt3}{2}$.

**Exemple.** Pour $x = \frac{7\pi}{6}$ : $\frac{7\pi}{6} = \pi + \frac{\pi}{6}$, point du troisième quadrant, donc $\cos\frac{7\pi}{6} = -\frac{\sqrt3}{2}$ et $\sin\frac{7\pi}{6} = -\frac12$.`,
      },
      {
        title: "Calculer une valeur exacte par les angles associés",
        body: r`1. Si l'angle est négatif, utiliser la parité : $\cos(-a) = \cos a$, $\sin(-a) = -\sin a$.
2. Si l'angle dépasse $2\pi$, retirer un multiple entier de $2\pi$ pour le ramener dans $[0;2\pi[$.
3. Écrire l'angle sous la forme $\pi - a$, $\pi + a$ ou $2\pi - a$ avec $a \in [0;\frac{\pi}{2}]$.
4. Appliquer la formule de symétrie correspondante et remplacer par la valeur remarquable.

**Exemple.** Calculons $\cos\frac{11\pi}{6}$ et $\sin\frac{11\pi}{6}$. On a $\frac{11\pi}{6} = 2\pi - \frac{\pi}{6}$. Donc $\cos\frac{11\pi}{6} = \cos\frac{\pi}{6} = \frac{\sqrt3}{2}$ et $\sin\frac{11\pi}{6} = -\sin\frac{\pi}{6} = -\frac12$. Le point est bien dans le quatrième quadrant.`,
      },
      {
        title: "Résoudre cos x = a sur ℝ puis sur un intervalle",
        body: r`1. Vérifier que $a \in [-1;1]$ ; sinon l'équation n'a aucune solution.
2. Chercher un angle $\alpha$ dont le cosinus vaut $a$ (souvent une valeur remarquable).
3. Écrire toutes les solutions : $x = \alpha + 2k\pi$ ou $x = -\alpha + 2k\pi$, $k \in \mathbb{Z}$.
4. Si l'énoncé impose un intervalle $I$, sélectionner les valeurs de $k$ qui donnent $x \in I$ et présenter les solutions dans l'ordre croissant.

**Exemple.** Résoudre $\cos x = -\frac{\sqrt3}{2}$ sur $[0;2\pi]$. On a $\cos\frac{5\pi}{6} = -\frac{\sqrt3}{2}$. Les solutions générales sont $x = \frac{5\pi}{6} + 2k\pi$ ou $x = -\frac{5\pi}{6} + 2k\pi$. Sur $[0;2\pi]$ : $k = 0$ donne $\frac{5\pi}{6}$ ; pour la seconde famille, $k = 1$ donne $2\pi - \frac{5\pi}{6} = \frac{7\pi}{6}$. L'ensemble des solutions est $\left\{\frac{5\pi}{6};\frac{7\pi}{6}\right\}$.`,
      },
      {
        title: "Résoudre sin x = a sur ℝ puis sur un intervalle",
        body: r`1. Vérifier $a \in [-1;1]$ et chercher $\beta$ tel que $\sin\beta = a$.
2. Écrire les deux familles : $x = \beta + 2k\pi$ ou $x = \pi - \beta + 2k\pi$, $k \in \mathbb{Z}$.
3. Sur un intervalle donné, tester les valeurs de $k$ (souvent $-1, 0, 1$ suffisent).
4. Vérifier chaque solution en la replaçant sur le cercle.

**Exemple.** Résoudre $\sin x = -\frac12$ sur $[-\pi;\pi]$. On a $\sin\left(-\frac{\pi}{6}\right) = -\frac12$, donc $x = -\frac{\pi}{6} + 2k\pi$ ou $x = \pi + \frac{\pi}{6} + 2k\pi = \frac{7\pi}{6} + 2k\pi$. Dans $[-\pi;\pi]$ : la première famille donne $-\frac{\pi}{6}$ (pour $k = 0$) ; la seconde donne $\frac{7\pi}{6} - 2\pi = -\frac{5\pi}{6}$ (pour $k = -1$). Solutions : $\left\{-\frac{5\pi}{6};-\frac{\pi}{6}\right\}$.`,
      },
      {
        title: "Démontrer ou simplifier une expression trigonométrique",
        body: r`1. Écrire l'objectif : transformer un membre pour obtenir l'autre, ou réduire l'expression.
2. Remplacer les angles associés ($\pi - x$, $\pi + x$, $\frac{\pi}{2} - x$, $-x$) par leurs expressions en $x$.
3. Utiliser $\cos^2 x + \sin^2 x = 1$, les formules d'addition ou de duplication selon les angles présents.
4. Factoriser si possible et conclure en précisant le domaine de validité (dénominateurs non nuls).

**Exemple.** Simplifions $A = \sin(\pi - x) + \cos\left(\frac{\pi}{2} + x\right) + \sin(\pi + x)$. On a $\sin(\pi - x) = \sin x$, $\cos\left(\frac{\pi}{2} + x\right) = -\sin x$ et $\sin(\pi + x) = -\sin x$. Donc $A = \sin x - \sin x - \sin x = -\sin x$.`,
      },
      {
        title: "Calculer cos 2x, sin 2x ou un angle moitié",
        body: r`1. Repérer si l'angle demandé est le double ou la moitié d'un angle connu.
2. Pour un double : utiliser $\cos 2a = 2\cos^2 a - 1$ (ou $1 - 2\sin^2 a$) et $\sin 2a = 2\sin a\cos a$.
3. Pour une moitié : utiliser $\cos^2 a = \frac{1+\cos 2a}{2}$ et $\sin^2 a = \frac{1-\cos 2a}{2}$, puis fixer le signe grâce au quadrant.
4. Contrôler la cohérence avec $\cos^2 + \sin^2 = 1$.

**Exemple.** Calculons $\cos\frac{\pi}{8}$. On a $\frac{\pi}{8} = \frac12 \cdot \frac{\pi}{4}$, donc $\cos^2\frac{\pi}{8} = \frac{1 + \cos\frac{\pi}{4}}{2} = \frac{1 + \frac{\sqrt2}{2}}{2} = \frac{2 + \sqrt2}{4}$. Comme $\frac{\pi}{8} \in \left]0;\frac{\pi}{2}\right[$, $\cos\frac{\pi}{8} > 0$, d'où $\cos\frac{\pi}{8} = \frac{\sqrt{2 + \sqrt2}}{2}$.`,
      },
      {
        title: "Résoudre a cos x + b sin x = c",
        body: r`1. Calculer $R = \sqrt{a^2 + b^2}$ et conclure immédiatement si $|c| > R$ : aucune solution.
2. Diviser par $R$ et reconnaître $\cos\varphi = \frac{a}{R}$, $\sin\varphi = \frac{b}{R}$ pour un angle $\varphi$ que l'on identifie (souvent une valeur remarquable).
3. Écrire $R\cos(x - \varphi) = c$, soit $\cos(x - \varphi) = \frac{c}{R}$.
4. Résoudre en $x - \varphi$ puis ajouter $\varphi$ pour obtenir $x$.
5. Donner les solutions sous la forme $x = \ldots + 2k\pi$, $k \in \mathbb{Z}$.

**Exemple.** Résoudre $\sqrt3\cos x + \sin x = \sqrt3$. Ici $R = \sqrt{3+1} = 2$ et $\frac{\sqrt3\cos x + \sin x}{2} = \frac{\sqrt3}{2}\cos x + \frac12\sin x = \cos\left(x - \frac{\pi}{6}\right)$. L'équation devient $\cos\left(x - \frac{\pi}{6}\right) = \frac{\sqrt3}{2} = \cos\frac{\pi}{6}$. Donc $x - \frac{\pi}{6} = \pm\frac{\pi}{6} + 2k\pi$, soit $x = \frac{\pi}{3} + 2k\pi$ ou $x = 2k\pi$, $k \in \mathbb{Z}$.`,
      },
    ],
  },
  "1re-produit-scalaire": {
    objectives: [
      "Définir le produit scalaire de deux vecteurs par l'angle, la projection et les normes",
      "Utiliser les propriétés de bilinéarité, de symétrie et la positivité du produit scalaire",
      "Calculer un produit scalaire dans un repère orthonormé par $xx' + yy'$ et en déduire une norme",
      "Caractériser l'orthogonalité de deux vecteurs ou de deux droites et calculer un angle",
      "Appliquer le théorème d'Al-Kashi et le théorème de la médiane à un triangle",
      "Déterminer l'ensemble des points $M$ tels que $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = k$",
      "Reconnaître et déterminer l'équation d'un cercle et celle d'une droite par un vecteur normal",
    ],
    sections: [
      {
        title: "Introduction : mesurer un angle avec un nombre",
        body: r`Le produit scalaire est l'outil qui traduit en **calcul algébrique** ce que la géométrie dit avec des angles et des longueurs. Il répond à une question simple : comment mesurer « à quel point » deux vecteurs pointent dans la même direction ? La réponse est un nombre réel, positif quand l'angle est aigu, négatif quand il est obtus, nul quand les vecteurs sont perpendiculaires.

En Première, cette notion unifie des résultats connus : le théorème de Pythagore et sa réciproque, le théorème de la médiane, la relation d'Al-Kashi, l'équation d'un cercle. Les grands lycées y voient surtout un **outil de calcul** : savoir choisir entre les coordonnées, l'angle et les normes, et rédiger une démonstration où chaque produit scalaire est justifié.

**Prérequis de Seconde.** Vecteurs et opérations, coordonnées dans un repère, norme d'un vecteur, projeté orthogonal, théorème de Pythagore, trigonométrie dans le triangle rectangle, équations de droites.

**Attendu de fin de chapitre.** Savoir calculer un produit scalaire de trois façons et passer de l'une à l'autre, démontrer l'orthogonalité, calculer une longueur ou un angle, et décrire un ensemble de points par une équation.`,
      },
      {
        title: "1. Définitions du produit scalaire : angle et projection",
        body: r`Soit $\vec u$ et $\vec v$ deux vecteurs du plan. On note $\|\vec u\|$ et $\|\vec v\|$ leurs normes et $(\vec u, \vec v)$ l'angle orienté ou non entre les vecteurs ; pour le produit scalaire, on utilise la mesure de cet angle dans $[0;\pi]$.

**Définition 1 (par l'angle).** Le **produit scalaire** de $\vec u$ et $\vec v$, noté $\vec u \cdot \vec v$, est le réel défini par :
- $\vec u \cdot \vec v = \|\vec u\| \,\|\vec v\| \cos(\vec u, \vec v)$ lorsque $\vec u$ et $\vec v$ sont tous deux non nuls ;
- $\vec u \cdot \vec v = 0$ si $\vec u = \vec 0$ ou $\vec v = \vec 0$.

C'est un **nombre réel**, jamais un vecteur. Le produit scalaire de deux vecteurs non nuls est :
- strictement positif si l'angle est aigu ;
- nul si l'angle est droit ;
- strictement négatif si l'angle est obtus.

**Exemple.** Si $\|\vec u\| = 3$, $\|\vec v\| = 5$ et $(\vec u, \vec v) = \frac{\pi}{3}$, alors
$$\vec u \cdot \vec v = 3 \times 5 \times \cos\frac{\pi}{3} = 15 \times \frac12 = \frac{15}{2}.$$
Si l'angle vaut $\frac{2\pi}{3}$, le cosinus vaut $-\frac12$ et le produit scalaire vaut $-\frac{15}{2}$.

**Définition 2 (par la projection).** Soient $\vec u = \overrightarrow{AB}$ et $\vec v = \overrightarrow{AC}$, et $H$ le projeté orthogonal de $C$ sur la droite $(AB)$. Alors
$$\vec u \cdot \vec v = \overline{AB} \times \overline{AH},$$
où $\overline{AB}$ et $\overline{AH}$ sont les mesures algébriques le long de la droite orientée par $\vec u$ : $\overline{AH} > 0$ si $H$ est du côté de $B$, $\overline{AH} < 0$ sinon. En effet, dans le triangle rectangle $AHC$, $\overline{AH} = \|\vec v\| \cos(\vec u, \vec v)$, et le résultat suit de la définition 1.

**Exemple.** $AB = 3$, $AC = 5$, $\widehat{BAC} = \frac{2\pi}{3}$. Le projeté de $C$ sur $(AB)$ tombe du côté opposé à $B$, donc $\overline{AH} = 5 \times \cos\frac{2\pi}{3} = -\frac52$, et $\vec u \cdot \vec v = 3 \times \left(-\frac52\right) = -\frac{15}{2}$ : on retrouve le calcul par l'angle.

**Symétrie.** L'angle entre $\vec u$ et $\vec v$ ne dépend pas de l'ordre, donc
$$\vec u \cdot \vec v = \vec v \cdot \vec u.$$
**Remarque.** Le signe du produit scalaire ne dit rien sur la longueur des vecteurs, seulement sur l'allure de l'angle. Un produit scalaire nul avec des vecteurs non nuls signifie exactement que les vecteurs sont **orthogonaux**.

> **Erreur classique.** Écrire $\vec u \cdot \vec v = \|\vec u\|\|\vec v\|\cos$ sans parenthèses sur l'angle, ou oublier que la mesure de l'angle doit être prise dans $[0;\pi]$. En particulier $(\vec u, -\vec v) = \pi - (\vec u, \vec v)$ et le produit change de signe.`,
      },
      {
        title: "2. Produit scalaire et normes : les identités remarquables",
        body: r`Le produit scalaire permet d'exprimer une norme à partir de lui-même : pour tout vecteur $\vec u$,
$$\vec u \cdot \vec u = \|\vec u\|^2 \ge 0,$$
avec égalité si et seulement si $\vec u = \vec 0$. On note aussi $\vec u^2 = \vec u \cdot \vec u$.

**Théorème (développements).** Pour tous vecteurs $\vec u$ et $\vec v$ :
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u \cdot \vec v + \|\vec v\|^2, \qquad \|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u \cdot \vec v + \|\vec v\|^2.$$
**Démonstration.** En développant par distributivité et symétrie :
$$\|\vec u + \vec v\|^2 = (\vec u + \vec v)\cdot(\vec u + \vec v) = \vec u\cdot\vec u + \vec u\cdot\vec v + \vec v\cdot\vec u + \vec v\cdot\vec v = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2.$$
La seconde formule s'obtient en remplaçant $\vec v$ par $-\vec v$, ou directement par le même développement.

**Identités de polarisation.** On isole $\vec u \cdot \vec v$ :
$$\vec u \cdot \vec v = \frac12\left(\|\vec u + \vec v\|^2 - \|\vec u\|^2 - \|\vec v\|^2\right) = \frac14\left(\|\vec u + \vec v\|^2 - \|\vec u - \vec v\|^2\right).$$
La seconde égalité s'obtient en soustrayant les deux développements. Ce sont les formules qui permettent de **calculer un produit scalaire sans connaître l'angle**, uniquement avec des longueurs.

**Identité du parallélogramme.** En additionnant les deux développements, les termes en $\vec u \cdot \vec v$ disparaissent :
$$\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 2\left(\|\vec u\|^2 + \|\vec v\|^2\right).$$
Traduction géométrique : dans un parallélogramme construit sur $\vec u$ et $\vec v$, la somme des carrés des diagonales égale la somme des carrés des quatre côtés.

**Exemple rédigé.** On sait $\|\vec u\| = 3$, $\|\vec v\| = 5$ et $\vec u \cdot \vec v = 6$. Alors
$$\|\vec u + \vec v\|^2 = 9 + 2 \times 6 + 25 = 46, \qquad \|\vec u - \vec v\|^2 = 9 - 12 + 25 = 22.$$
On vérifie l'identité du parallélogramme : $46 + 22 = 68 = 2(9 + 25)$.

**Exemple inverse.** Si $\|\vec u\| = 3$, $\|\vec v\| = 5$ et $\|\vec u + \vec v\| = 7$, alors $49 = 9 + 2\,\vec u\cdot\vec v + 25$, d'où $\vec u \cdot \vec v = \frac{15}{2}$. On en déduit $\|\vec u - \vec v\|^2 = 49 - 4 \times \frac{15}{2} = 19$.

> **Attention.** Il n'y a pas de formule simple pour $\|\vec u + \vec v\|$ : il faut **élever au carré** et passer par le produit scalaire. Écrire $\|\vec u + \vec v\| = \|\vec u\| + \|\vec v\|$ est faux en général (c'est l'inégalité triangulaire, avec égalité seulement si les vecteurs sont colinéaires de même sens).`,
      },
      {
        title: "3. Expression analytique dans un repère orthonormé",
        body: r`Soit $(O;\vec i;\vec j)$ un repère **orthonormé** (les vecteurs $\vec i$ et $\vec j$ sont orthogonaux et de norme $1$). Si $\vec u(x;y)$ et $\vec v(x';y')$, alors
$$\vec u \cdot \vec v = xx' + yy'.$$
**Démonstration.** On écrit $\vec u = x\vec i + y\vec j$ et $\vec v = x'\vec i + y'\vec j$, puis on développe grâce à la distributivité et à la symétrie :
$$\vec u \cdot \vec v = xx'\,\vec i\cdot\vec i + xy'\,\vec i\cdot\vec j + yx'\,\vec j\cdot\vec i + yy'\,\vec j\cdot\vec j.$$
Or $\vec i\cdot\vec i = \|\vec i\|^2 = 1$, $\vec j\cdot\vec j = 1$ et $\vec i\cdot\vec j = 0$ puisque le repère est orthonormé. Il reste $\vec u\cdot\vec v = xx' + yy'$.

**Conséquences immédiates.** Dans un repère orthonormé :
- $\|\vec u\|^2 = \vec u\cdot\vec u = x^2 + y^2$, donc $\|\vec u\| = \sqrt{x^2 + y^2}$ (formule de la distance).
- $\vec u \perp \vec v \iff xx' + yy' = 0$.
- Si $A(x_A;y_A)$ et $B(x_B;y_B)$, alors $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.

**Exemple.** Dans un repère orthonormé, $\vec u(2;-3)$ et $\vec v(-1;5)$. Alors $\vec u\cdot\vec v = 2 \times (-1) + (-3) \times 5 = -2 - 15 = -17$. Le produit est négatif, donc l'angle entre $\vec u$ et $\vec v$ est obtus. Les normes valent $\|\vec u\| = \sqrt{4 + 9} = \sqrt{13}$ et $\|\vec v\| = \sqrt{1 + 25} = \sqrt{26}$.

**Exemple d'orthogonalité.** Pour $\vec a(1;2)$ et $\vec b(t;-3)$, on a $\vec a\cdot\vec b = t - 6$. Les vecteurs sont orthogonaux si et seulement si $t = 6$.

**Contre-exemple : repère non orthonormé.** Si $\vec i\cdot\vec i = 4$ ou $\vec i\cdot\vec j \ne 0$, la formule $xx' + yy'$ est fausse. C'est pourquoi on précise toujours « dans un repère orthonormé ».

> **Piège classique.** La formule $xx' + yy'$ est une formule de **produit scalaire**, pas de produit de vecteurs : ne jamais écrire $(xx'; yy')$. Et l'ordre des coordonnées compte : $xy' + yx'$ n'apparaît que dans le produit $(x\vec i + y\vec j)\cdot(x'\vec i + y'\vec j)$ avant simplification, jamais dans le résultat final.`,
      },
      {
        title: "4. Orthogonalité, angles et triangles rectangles",
        body: r`**Théorème (caractérisation de l'orthogonalité).** Pour tous vecteurs $\vec u$ et $\vec v$ :
$$\vec u \perp \vec v \iff \vec u \cdot \vec v = 0.$$
**Démonstration.** Si $\vec u = \vec 0$ ou $\vec v = \vec 0$, les deux membres sont vrais (par convention le vecteur nul est orthogonal à tout vecteur). Sinon, $\vec u\cdot\vec v = \|\vec u\|\|\vec v\|\cos(\vec u,\vec v)$ avec $\|\vec u\|\|\vec v\| \ne 0$, donc le produit est nul si et seulement si $\cos(\vec u,\vec v) = 0$, c'est-à-dire si l'angle vaut $\frac{\pi}{2}$.

**Calcul d'un angle.** Pour $\vec u \ne \vec 0$ et $\vec v \ne \vec 0$ :
$$\cos(\vec u, \vec v) = \frac{\vec u \cdot \vec v}{\|\vec u\|\,\|\vec v\|}, \qquad \text{avec } (\vec u, \vec v) \in [0;\pi].$$
Ainsi l'angle est entièrement déterminé par le cosinus : sa valeur exacte se lit dans le cercle trigonométrique.

**Exemple rédigé.** Soient $\vec u(1;2)$ et $\vec v(3;1)$ dans un repère orthonormé. Alors $\vec u\cdot\vec v = 1 \times 3 + 2 \times 1 = 5$, $\|\vec u\| = \sqrt5$ et $\|\vec v\| = \sqrt{10}$. Donc
$$\cos(\vec u,\vec v) = \frac{5}{\sqrt5\,\sqrt{10}} = \frac{5}{\sqrt{50}} = \frac{5}{5\sqrt2} = \frac{1}{\sqrt2} = \frac{\sqrt2}{2},$$
d'où $(\vec u,\vec v) = \frac{\pi}{4}$.

**Triangle rectangle.** Dans un triangle $ABC$, le triangle est rectangle en $A$ si et seulement si $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$. Plus généralement, pour montrer qu'un triangle est rectangle en un sommet, on calcule le produit scalaire des deux vecteurs issus de ce sommet.

**Exemple.** $A(0;0)$, $B(2;3)$ et $C(-3;2)$. On a $\overrightarrow{AB}(2;3)$ et $\overrightarrow{AC}(-3;2)$, donc
$$\overrightarrow{AB}\cdot\overrightarrow{AC} = 2 \times (-3) + 3 \times 2 = -6 + 6 = 0.$$
Le triangle est rectangle en $A$. De plus $AB = \sqrt{4 + 9} = \sqrt{13}$ et $AC = \sqrt{9 + 4} = \sqrt{13}$ : il est rectangle et isocèle en $A$.

**Angle entre deux droites.** Pour deux droites de vecteurs directeurs $\vec u$ et $\vec v$, l'angle aigu entre les droites a pour cosinus $\frac{|\vec u\cdot\vec v|}{\|\vec u\|\|\vec v\|}$. Pour l'angle géométrique d'un triangle, on garde le signe : un cosinus négatif signale un angle obtus.

> **Confusion fréquente.** « Orthogonal » qualifie deux vecteurs ou deux droites qui se coupent à angle droit ; on ne dit pas qu'un vecteur est « perpendiculaire à un nombre ». Et $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$ donne l'angle droit en $A$, tandis que $\overrightarrow{AB}\cdot\overrightarrow{BC} = 0$ donne l'angle droit en $B$ : il faut que les deux vecteurs partent du même sommet.`,
      },
      {
        title: "5. Longueurs dans un triangle : Al-Kashi et médiane",
        body: r`**Théorème d'Al-Kashi (Pythagore généralisé).** Soit $ABC$ un triangle, avec $a = BC$, $b = CA$, $c = AB$. Alors
$$a^2 = b^2 + c^2 - 2bc\cos\widehat A, \qquad b^2 = a^2 + c^2 - 2ac\cos\widehat B, \qquad c^2 = a^2 + b^2 - 2ab\cos\widehat C.$$
**Démonstration.** On utilise $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$ (ou $\overrightarrow{BC} = \overrightarrow{BA} + \overrightarrow{AC}$). En élevant au carré :
$$BC^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2 = AC^2 + AB^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC} = b^2 + c^2 - 2bc\cos\widehat A.$$
Les deux autres formules s'obtiennent par permutation circulaire des sommets.

**Cas particulier.** Si $\widehat A = \frac{\pi}{2}$, alors $\cos\widehat A = 0$ et $a^2 = b^2 + c^2$ : c'est le théorème de Pythagore. Si $\widehat A$ est obtus, $\cos\widehat A < 0$, donc $a^2 > b^2 + c^2$ ; si $\widehat A$ est aigu, $a^2 < b^2 + c^2$.

**Exemple direct.** $AB = 5$, $AC = 4$ et $\widehat{BAC} = \frac{\pi}{3}$. Alors
$$BC^2 = 5^2 + 4^2 - 2 \times 5 \times 4 \times \cos\frac{\pi}{3} = 25 + 16 - 40 \times \frac12 = 41 - 20 = 21,$$
donc $BC = \sqrt{21}$.

**Exemple inverse : calcul d'un angle.** Dans un triangle de côtés $BC = 7$, $CA = 5$, $AB = 3$ :
$$\cos\widehat A = \frac{AB^2 + AC^2 - BC^2}{2 \times AB \times AC} = \frac{9 + 25 - 49}{2 \times 3 \times 5} = \frac{-15}{30} = -\frac12,$$
donc $\widehat A = \frac{2\pi}{3}$. Le triangle existe bien car $3 + 5 > 7$.

**Théorème de la médiane.** Soit $I$ le milieu de $[BC]$. Alors
$$AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$
**Démonstration.** Comme $I$ est le milieu de $[BC]$, $\overrightarrow{IB} + \overrightarrow{IC} = \vec 0$ et $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$. En élevant au carré :
$$4AI^2 = \|\overrightarrow{AB} + \overrightarrow{AC}\|^2 = AB^2 + AC^2 + 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$
D'autre part, $BC^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$. En additionnant les deux égalités, les produits scalaires disparaissent :
$$4AI^2 + BC^2 = 2(AB^2 + AC^2), \qquad \text{soit} \qquad AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}.$$

**Exemple.** $AB = 4$, $AC = 6$, $BC = 8$, et $I$ milieu de $[BC]$. Alors $16 + 36 = 2AI^2 + \frac{64}{2}$, donc $52 = 2AI^2 + 32$, d'où $AI^2 = 10$ et $AI = \sqrt{10}$.

**Aire d'un triangle.** $S_{ABC} = \frac12 AB \times AC \times \sin\widehat A = \frac12 \|\overrightarrow{AB}\|\,\|\overrightarrow{AC}\|\sin\widehat A$. On la retrouve en écrivant que la hauteur issue de $C$ vaut $AC\sin\widehat A$.

> **Piège.** Dans Al-Kashi, le côté isolé est **opposé** à l'angle utilisé, et le signe est **moins** devant $2bc\cos\widehat A$. Pour un angle obtus, $\cos\widehat A < 0$ et le terme $-2bc\cos\widehat A$ devient positif : le côté opposé est plus grand que dans le cas rectangle.`,
      },
      {
        title: "6. Ensembles de points définis par MA · MB = k",
        body: r`Soient $A$ et $B$ deux points distincts, $I$ le milieu de $[AB]$, et $k \in \mathbb{R}$ un réel fixé. On cherche l'ensemble $\mathcal{E}_k$ des points $M$ du plan tels que
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = k.$$
**Théorème (réduction au milieu).** Pour tout point $M$ :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}.$$
**Démonstration.** Par la relation de Chasles, $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$. Comme $I$ est le milieu de $[AB]$, $\overrightarrow{IB} = -\overrightarrow{IA}$. En développant :
$$\overrightarrow{MA}\cdot\overrightarrow{MB} = \overrightarrow{MI}\cdot\overrightarrow{MI} + \overrightarrow{MI}\cdot\overrightarrow{IB} + \overrightarrow{IA}\cdot\overrightarrow{MI} + \overrightarrow{IA}\cdot\overrightarrow{IB}.$$
Or $(\overrightarrow{MI}\cdot\overrightarrow{IB}) + (\overrightarrow{IA}\cdot\overrightarrow{MI}) = \overrightarrow{MI}\cdot(\overrightarrow{IB} + \overrightarrow{IA}) = \vec 0$, et $\overrightarrow{IA}\cdot\overrightarrow{IB} = \overrightarrow{IA}\cdot(-\overrightarrow{IA}) = -IA^2 = -\frac{AB^2}{4}$. D'où l'égalité.

**Description de $\mathcal{E}_k$.** L'équation devient $MI^2 = k + \frac{AB^2}{4}$.
- Si $k < -\frac{AB^2}{4}$ : impossibilité, $\mathcal{E}_k = \varnothing$.
- Si $k = -\frac{AB^2}{4}$ : $MI = 0$, donc $\mathcal{E}_k = \{I\}$.
- Si $k > -\frac{AB^2}{4}$ : $\mathcal{E}_k$ est le **cercle de centre $I$ et de rayon** $\sqrt{k + \frac{AB^2}{4}}$.

**Cas particulier $k = 0$.** L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est le **cercle de diamètre $[AB]$**. En effet, pour $M \ne A$ et $M \ne B$, la condition signifie $(MA) \perp (MB)$, c'est-à-dire que le triangle $AMB$ est rectangle en $M$. Le cercle de diamètre $[AB]$ est bien le cercle de centre $I$ et de rayon $\frac{AB}{2}$.

**Exemple.** $A(0;0)$, $B(4;0)$ et $k = 5$. Alors $I(2;0)$, $AB^2 = 16$ et le rayon vérifie $r^2 = 5 + \frac{16}{4} = 9$, donc $r = 3$. L'ensemble cherché est le cercle de centre $I(2;0)$ et de rayon $3$, d'équation $(x - 2)^2 + y^2 = 9$. Vérification : pour $M(5;0)$, $\overrightarrow{MA} = (-5;0)$ et $\overrightarrow{MB} = (-1;0)$, le produit vaut $5 = k$.

**Exemple avec coordonnées.** Pour $A(1;2)$, $B(5;4)$, $I(3;3)$ et $AB^2 = 16 + 4 = 20$. L'ensemble $\overrightarrow{MA}\cdot\overrightarrow{MB} = -3$ est le cercle de centre $I$ et de rayon $\sqrt{-3 + 5} = \sqrt2$, car $\frac{AB^2}{4} = 5$.

> **Erreur classique.** Confondre le produit scalaire $\overrightarrow{MA}\cdot\overrightarrow{MB}$ avec le produit des longueurs $MA \times MB$ : le premier est un réel qui peut être négatif, le second est toujours positif. Et pour $k = 0$, l'ensemble est un **cercle** (privé éventuellement de $A$ et $B$ dans une rédaction naïve, mais la convention $\overrightarrow{AA}\cdot\overrightarrow{AB} = 0$ montre que $A$ et $B$ conviennent aussi).`,
      },
      {
        title: "7. Orthogonalité et géométrie analytique : droites et cercles",
        body: r`Dans un repère orthonormé, le produit scalaire donne deux outils essentiels de la géométrie analytique.

**A. Vecteur normal et équation d'une droite.** Un vecteur $\vec n(a;b)$ non nul est **normal** à une droite $d$ s'il est orthogonal à tout vecteur directeur de $d$. Un vecteur directeur de $d$ est alors $\vec u(-b;a)$ (ou $(b;-a)$), et $\vec n\cdot\vec u = -ab + ab = 0$.

La droite $d$ passant par $A(x_A;y_A)$ et de vecteur normal $\vec n(a;b)$ est l'ensemble des points $M(x;y)$ tels que $\overrightarrow{AM}\cdot\vec n = 0$, c'est-à-dire
$$a(x - x_A) + b(y - y_A) = 0, \qquad \text{soit} \qquad ax + by + c = 0.$$
Réciproquement, tout $ax + by + c = 0$ avec $(a;b) \ne (0;0)$ est l'équation d'une droite de vecteur normal $\vec n(a;b)$.

**Exemple.** La droite passant par $A(1;2)$ et de vecteur normal $\vec n(3;-1)$ a pour équation $3(x - 1) - (y - 2) = 0$, soit $3x - y - 1 = 0$. Un vecteur directeur est $\vec u(1;3)$ : en effet $(3;-1)\cdot(1;3) = 3 - 3 = 0$.

**B. Équation cartésienne d'un cercle.** Le cercle $\mathcal{C}$ de centre $\Omega(a;b)$ et de rayon $r > 0$ est l'ensemble des points $M(x;y)$ tels que $\Omega M^2 = r^2$, donc
$$(x - a)^2 + (y - b)^2 = r^2.$$
En développant : $x^2 + y^2 - 2ax - 2by + a^2 + b^2 - r^2 = 0$, de la forme
$$x^2 + y^2 + \alpha x + \beta y + \gamma = 0.$$
**Reconnaître un cercle.** Pour $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$, on regroupe en deux carrés complets :
$$(x + \tfrac{\alpha}{2})^2 + (y + \tfrac{\beta}{2})^2 = \tfrac{\alpha^2 + \beta^2}{4} - \gamma.$$
C'est un cercle de centre $\Omega\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)$ et de rayon $r = \sqrt{\frac{\alpha^2 + \beta^2}{4} - \gamma}$ si le second membre est strictement positif ; un point si c'est un singleton ; l'ensemble vide s'il est strictement négatif.

**Exemple.** L'équation $x^2 + y^2 - 4x + 2y - 4 = 0$ s'écrit
$$(x - 2)^2 + (y + 1)^2 - 5 - 4 = 0, \qquad \text{soit} \qquad (x - 2)^2 + (y + 1)^2 = 9.$$
C'est le cercle de centre $\Omega(2;-1)$ et de rayon $3$. Le point $M(2;2)$ vérifie $(2-2)^2 + (2+1)^2 = 9$, donc il appartient au cercle.

**C. Position d'une droite par rapport à un cercle.** Pour une droite $d$ et un cercle de centre $\Omega$ et de rayon $r$, on compare la distance de $\Omega$ à $d$ avec $r$. La distance d'un point $\Omega(x_0;y_0)$ à la droite $ax + by + c = 0$ est
$$d(\Omega, d) = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.$$
Si $d(\Omega, d) < r$, la droite coupe le cercle en deux points ; si $d(\Omega, d) = r$, la droite est tangente ; si $d(\Omega, d) > r$, il n'y a pas de point commun.

**Exemple.** Le cercle $(x - 2)^2 + y^2 = 4$ et la droite $y = x$, d'équation $x - y = 0$. Le centre est $\Omega(2;0)$, donc $d(\Omega, d) = \frac{|2 - 0|}{\sqrt{2}} = \sqrt2 < 2 = r$ : la droite coupe le cercle en deux points.

> **Vigilance.** L'équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ n'est un cercle que si le second membre après regroupement est strictement positif. Par exemple $x^2 + y^2 = -1$ n'a aucune solution. Et une équation de cercle exige toujours un repère orthonormé.`,
      },
      {
        title: "8. Synthèse : les quatre visages du produit scalaire et le choix de l'outil",
        body: r`Pour calculer un même produit scalaire, le chapitre offre plusieurs voies. Savoir choisir est l'essentiel des épreuves.

- **Voie 1 : l'angle.** $\vec u\cdot\vec v = \|\vec u\|\|\vec v\|\cos(\vec u,\vec v)$. À utiliser quand les longueurs et l'angle sont donnés, ou pour déterminer un angle.
- **Voie 2 : la projection.** $\vec u\cdot\vec v = \overline{AB}\times\overline{AH}$. À utiliser quand un projeté orthogonal apparaît naturellement dans la figure.
- **Voie 3 : les coordonnées.** $\vec u\cdot\vec v = xx' + yy'$ dans un repère orthonormé. À utiliser dès que des coordonnées sont fournies : c'est la méthode la plus rapide et la moins sujette aux erreurs.
- **Voie 4 : les normes.** $\vec u\cdot\vec v = \frac12(\|\vec u + \vec v\|^2 - \|\vec u\|^2 - \|\vec v\|^2)$. À utiliser quand seules des longueurs sont connues, ou pour démontrer une égalité de longueurs.

**Bilan des applications.**
- Orthogonalité : $\vec u\cdot\vec v = 0$.
- Longueurs : $AB^2 = \|\overrightarrow{AB}\|^2$, Al-Kashi, théorème de la médiane.
- Angle : $\cos\theta = \frac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.
- Ensembles de points : $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$.
- Géométrie analytique : équation de cercle $(x-a)^2 + (y-b)^2 = r^2$, droite par vecteur normal.

**Choisir sans se tromper.** On regarde l'objet connu : coordonnées ? on calcule $xx' + yy'$ ; longueurs et angle dans un triangle ? on utilise $\|\vec u\|\|\vec v\|\cos$ ou Al-Kashi ; longueurs seules ? on utilise les normes ou la médiane ; points sur un cercle ? on pense au produit scalaire nul $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$.

**Exemple de changement de registre.** Soit $ABC$ un triangle tel que $AB = 3$, $AC = 4$ et $BC = 5$. On reconnaît $3^2 + 4^2 = 5^2$ : le triangle est rectangle en $A$ par la réciproque du théorème de Pythagore. Le produit scalaire le confirme : d'après Al-Kashi, $\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac{AB^2 + AC^2 - BC^2}{2} = \frac{9 + 16 - 25}{2} = 0$. L'angle $\widehat{BAC}$ vaut donc $\frac{\pi}{2}$. Pour l'angle $\widehat{ABC}$, on peut aussi écrire $\overrightarrow{BA}\cdot\overrightarrow{BC} = \overrightarrow{BA}\cdot(\overrightarrow{BA} + \overrightarrow{AC}) = BA^2 + \overrightarrow{BA}\cdot\overrightarrow{AC} = 9$ car $(BA) \perp (AC)$, et comme ce produit vaut aussi $BA \times BC \times \cos\widehat B = 15\cos\widehat B$, on retrouve $\cos\widehat B = \frac{9}{15} = \frac35$.

> **Conseil de rédaction.** Annoncer la voie choisie (« Dans le repère orthonormé… » ou « Par la formule des normes… »), écrire la formule générale, puis remplacer. Les correcteurs de grands lycées apprécient les calculs organisés et une phrase de conclusion.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre produit scalaire et produit de longueurs.** $\vec u\cdot\vec v$ est un réel signé ; $\|\vec u\|\|\vec v\|$ est positif. Un produit scalaire négatif ne signifie pas une erreur, mais un angle obtus.
- **Oublier les valeurs absolues dans l'angle entre droites.** Pour deux droites, on utilise $\cos\theta = \frac{|\vec u\cdot\vec v|}{\|\vec u\|\|\vec v\|}$ avec $\theta \in [0;\frac{\pi}{2}]$ ; pour l'angle d'un triangle, le signe du produit donne l'angle obtus ou aigu.
- **Utiliser la formule des coordonnées dans un repère non orthonormé.** $xx' + yy'$ suppose $\vec i\cdot\vec j = 0$ et $\|\vec i\| = \|\vec j\| = 1$.
- **Écrire $\|\vec u + \vec v\| = \|\vec u\| + \|\vec v\|$.** C'est faux en général ; il faut développer $\|\vec u + \vec v\|^2$.
- **Oublier le facteur $2$ dans le développement.** $\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\vec u\cdot\vec v + \|\vec v\|^2$ et non $+ \vec u\cdot\vec v$.
- **Se tromper de sommet pour un triangle rectangle.** $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$ donne l'angle droit en $A$ ; pour l'angle en $B$, il faut $\overrightarrow{BA}\cdot\overrightarrow{BC} = 0$.
- **Inverser les rôles dans Al-Kashi.** Le côté isolé $a = BC$ est opposé à l'angle $\widehat A$ : $a^2 = b^2 + c^2 - 2bc\cos\widehat A$.
- **Se tromper de signe dans l'ensemble de points.** $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$ et non $+$ ; le rayon vérifie $r^2 = k + \frac{AB^2}{4}$, et il faut discuter le signe avant de parler de cercle.
- **Oublier l'ensemble vide ou le point.** Pour $k < -\frac{AB^2}{4}$, l'ensemble est vide ; pour $k = -\frac{AB^2}{4}$, c'est le milieu $I$.
- **Inverser centre et rayon dans une équation de cercle.** $(x - a)^2 + (y - b)^2 = r^2$ a pour centre $(a;b)$ et rayon $r$, pas $r^2$. Dans $x^2 + y^2 - 4x + 2y - 4 = 0$, le centre est $(2;-1)$ : les signes sont ceux de $x - 2$ et $y + 1$.
- **Écrire $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ sans vérifier que c'est un cercle.** Il faut que le second membre complété soit strictement positif.

> **Réflexe.** Sur une figure, vérifier la vraisemblance du signe (angle aigu ou obtus) et, pour un calcul analytique, contrôler qu'un point donné vérifie l'équation obtenue.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent parfois le programme strict de Première, mais ils constituent le paysage classique des devoirs des grands lycées et préparent utilement Terminale et les concours.

**A. Bilinéarité et structures.** Le produit scalaire est **bilinéaire** : pour tous vecteurs $\vec u, \vec v, \vec w$ et tout réel $\lambda$,
$$(\vec u + \lambda \vec w)\cdot\vec v = \vec u\cdot\vec v + \lambda\,(\vec w\cdot\vec v), \qquad \vec u\cdot(\vec v + \mu\vec w) = \vec u\cdot\vec v + \mu\,(\vec u\cdot\vec w).$$
La distributivité se démontre avec la définition par les normes ou par l'expression analytique $xx' + yy'$, qui rend la bilinéarité évidente. Le produit scalaire est donc une **forme bilinéaire symétrique définie positive** : symétrique ($\vec u\cdot\vec v = \vec v\cdot\vec u$), positive ($\vec u\cdot\vec u \ge 0$) et définie ($\vec u\cdot\vec u = 0$ entraîne $\vec u = \vec 0$).

**B. Inégalité de Cauchy-Schwarz.** Pour tous vecteurs $\vec u$ et $\vec v$ :
$$|\vec u\cdot\vec v| \le \|\vec u\|\,\|\vec v\|,$$
avec égalité si et seulement si $\vec u$ et $\vec v$ sont colinéaires.
**Démonstration.** Si $\vec v = \vec 0$, l'égalité est vraie. Sinon, pour tout réel $t$,
$$0 \le \|\vec u + t\vec v\|^2 = \|\vec v\|^2 t^2 + 2(\vec u\cdot\vec v)t + \|\vec u\|^2.$$
Ce trinôme en $t$ est positif ou nul pour tout $t$, donc son discriminant est négatif ou nul :
$$4(\vec u\cdot\vec v)^2 - 4\|\vec u\|^2\|\vec v\|^2 \le 0,$$
d'où $(\vec u\cdot\vec v)^2 \le \|\vec u\|^2\|\vec v\|^2$ et l'inégalité annoncée en prenant les racines carrées. Il y a égalité si et seulement si le discriminant est nul, c'est-à-dire si le trinôme s'annule pour un certain $t$, ce qui signifie $\vec u + t\vec v = \vec 0$ : les vecteurs sont colinéaires. On retrouve aussi l'inégalité directement avec $|\cos\theta| \le 1$.

**C. Inégalité triangulaire.** Pour tous vecteurs :
$$\|\vec u + \vec v\| \le \|\vec u\| + \|\vec v\|.$$
**Démonstration.** Les deux membres sont positifs ; en élevant au carré :
$$\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\vec u\cdot\vec v + \|\vec v\|^2 \le \|\vec u\|^2 + 2\|\vec u\|\|\vec v\| + \|\vec v\|^2 = (\|\vec u\| + \|\vec v\|)^2$$
par Cauchy-Schwarz. L'égalité a lieu si et seulement si $\vec u\cdot\vec v = \|\vec u\|\|\vec v\|$, c'est-à-dire si les vecteurs sont colinéaires de même sens. On obtient aussi la seconde inégalité triangulaire $\big|\|\vec u\| - \|\vec v\|\big| \le \|\vec u + \vec v\|$.

**D. Formule de polarisation et preuve de l'identité de la médiane.** L'identité de polarisation
$$\vec u\cdot\vec v = \frac14\left(\|\vec u + \vec v\|^2 - \|\vec u - \vec v\|^2\right)$$
montre que la donnée des normes détermine entièrement le produit scalaire. C'est le sens du théorème de la médiane : dans un parallélogramme, on connaît les diagonales donc le produit scalaire des côtés. Avec $I$ milieu de $[BC]$, $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$ et $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$, donc
$$4\overrightarrow{AB}\cdot\overrightarrow{AC} = \|2\overrightarrow{AI}\|^2 - \|\overrightarrow{CB}\|^2 = 4AI^2 - BC^2.$$
On en déduit immédiatement $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$ en utilisant $AB^2 + AC^2 = \|\overrightarrow{AB}+\overrightarrow{AC}\|^2 - 2\overrightarrow{AB}\cdot\overrightarrow{AC}$ — calcul laissé au lecteur, qui retrouve bien l'identité.

**E. Loi des sinus (hors programme strict).** Dans un triangle $ABC$ d'aire $S$, de côtés $a = BC$, $b = CA$, $c = AB$ et de rayon du cercle circonscrit $R$ :
$$\frac{a}{\sin\widehat A} = \frac{b}{\sin\widehat B} = \frac{c}{\sin\widehat C} = 2R.$$
**Démonstration.** L'aire s'écrit $S = \frac12 bc\sin\widehat A = \frac12 ca\sin\widehat B = \frac12 ab\sin\widehat C$. En divisant par $abc$ : $\frac{\sin\widehat A}{a} = \frac{\sin\widehat B}{b} = \frac{\sin\widehat C}{c} = \frac{2S}{abc}$, d'où les deux premiers rapports égaux. Pour montrer qu'ils valent $2R$, on joint $A$ au centre $O$ du cercle circonscrit : l'angle au centre $\widehat{BOC}$ vaut $2\widehat A$ (ou $2\pi - 2\widehat A$), et dans le triangle isocèle $BOC$ on obtient $BC = a = 2R\sin\widehat A$.

**F. Distance d'un point à une droite par Cauchy-Schwarz.** Soit $d$ la droite $ax + by + c = 0$ et $\Omega(x_0;y_0)$. Pour tout point $M(x;y)$ de $d$, le vecteur $\vec n(a;b)$ est normal à $d$, donc $\vec n\cdot\overrightarrow{\Omega M} = ax + by - (ax_0 + by_0) = -c - (ax_0 + by_0) = -(ax_0 + by_0 + c)$ (si $M \in d$, $ax + by = -c$). Par Cauchy-Schwarz :
$$|ax_0 + by_0 + c| = |\vec n\cdot\overrightarrow{\Omega M}| \le \|\vec n\|\,\|\Omega M\|,$$
donc $\Omega M \ge \frac{|ax_0 + by_0 + c|}{\sqrt{a^2+b^2}}$. L'égalité est atteinte lorsque $\overrightarrow{\Omega M}$ est colinéaire à $\vec n$, c'est-à-dire au pied de la perpendiculaire. On obtient ainsi la formule de la distance.

**G. Orthocentre et produit scalaire.** Dans un triangle $ABC$ non aplati, soit $H$ son orthocentre. Alors
$$\overrightarrow{HA}\cdot\overrightarrow{HB} = \overrightarrow{HB}\cdot\overrightarrow{HC} = \overrightarrow{HC}\cdot\overrightarrow{HA}.$$
**Démonstration.** $\overrightarrow{HA}\cdot\overrightarrow{HB} - \overrightarrow{HB}\cdot\overrightarrow{HC} = \overrightarrow{HB}\cdot(\overrightarrow{HA} - \overrightarrow{HC}) = \overrightarrow{HB}\cdot\overrightarrow{CA} = 0$ car la hauteur issue de $B$ est perpendiculaire à $(AC)$, donc $(HB) \perp (CA)$. Les deux autres égalités suivent par permutation. De plus, si $O$ est le centre du cercle circonscrit et $G$ le centre de gravité, on a la relation d'Euler $\overrightarrow{OH} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\overrightarrow{OG}$.

**H. Invariance par isométrie.** Un produit scalaire est conservé par toute rotation et toute translation : si $R$ est une rotation, $(R\vec u)\cdot(R\vec v) = \vec u\cdot\vec v$. Cela explique pourquoi la formule analytique $xx' + yy'$ ne dépend pas du choix du repère orthonormé direct.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Définitions.**
- $\vec u\cdot\vec v = \|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ (vecteurs non nuls) ; $\vec u\cdot\vec v = 0$ si l'un est nul.
- Projection : si $\vec u = \overrightarrow{AB}$, $\vec v = \overrightarrow{AC}$ et $H$ est le projeté de $C$ sur $(AB)$, alors $\vec u\cdot\vec v = \overline{AB}\times\overline{AH}$.
- Coordonnées dans un repère orthonormé : $\vec u(x;y)\cdot\vec v(x';y') = xx' + yy'$.
- Norme : $\|\vec u\| = \sqrt{x^2 + y^2}$ ; $\|\vec u\|^2 = \vec u\cdot\vec u$.

**Propriétés.**
- Symétrie : $\vec u\cdot\vec v = \vec v\cdot\vec u$.
- Bilinéarité : $(\vec u + \lambda\vec w)\cdot\vec v = \vec u\cdot\vec v + \lambda\,\vec w\cdot\vec v$.
- Positivité : $\vec u\cdot\vec u \ge 0$, avec égalité si et seulement si $\vec u = \vec 0$.
- $\vec u\cdot\vec v = 0 \iff \vec u \perp \vec v$.
- Signe : $\vec u\cdot\vec v > 0$ si l'angle est aigu, $< 0$ s'il est obtus.

**Identités de normes.**
- $\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2$.
- $\|\vec u - \vec v\|^2 = \|\vec u\|^2 - 2\,\vec u\cdot\vec v + \|\vec v\|^2$.
- $\vec u\cdot\vec v = \frac12\left(\|\vec u + \vec v\|^2 - \|\vec u\|^2 - \|\vec v\|^2\right) = \frac14\left(\|\vec u + \vec v\|^2 - \|\vec u - \vec v\|^2\right)$.
- $\|\vec u + \vec v\|^2 + \|\vec u - \vec v\|^2 = 2(\|\vec u\|^2 + \|\vec v\|^2)$ (parallélogramme).
- $\|\vec u + \vec v\| \le \|\vec u\| + \|\vec v\|$ ; $|\vec u\cdot\vec v| \le \|\vec u\|\|\vec v\|$ (Cauchy-Schwarz).

**Angle et orthogonalité.**
- $\cos(\vec u,\vec v) = \frac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$, angle dans $[0;\pi]$.
- En coordonnées : $\vec u\perp\vec v \iff xx' + yy' = 0$.
- Triangle rectangle en $A$ : $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$.

**Triangle.**
- Al-Kashi : $BC^2 = AB^2 + AC^2 - 2\,AB\cdot AC\cos\widehat A$ ; plus généralement $a^2 = b^2 + c^2 - 2bc\cos\widehat A$.
- $\cos\widehat A = \frac{AB^2 + AC^2 - BC^2}{2\,AB\cdot AC}$.
- Médiane : si $I$ est le milieu de $[BC]$, $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$.
- Aire : $S = \frac12 AB\cdot AC\sin\widehat A$.
- Loi des sinus : $\frac{a}{\sin\widehat A} = \frac{b}{\sin\widehat B} = \frac{c}{\sin\widehat C} = 2R$.

**Ensembles de points.** Avec $I$ milieu de $[AB]$ :
- $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$.
- $\overrightarrow{MA}\cdot\overrightarrow{MB} = k$ : ensemble vide si $k < -\frac{AB^2}{4}$, point $I$ si $k = -\frac{AB^2}{4}$, cercle de centre $I$ et de rayon $\sqrt{k + \frac{AB^2}{4}}$ si $k > -\frac{AB^2}{4}$.
- $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0 \iff M$ sur le cercle de diamètre $[AB]$.

**Géométrie analytique (repère orthonormé).**
- Droite passant par $A(x_A;y_A)$ et de vecteur normal $\vec n(a;b)$ : $a(x - x_A) + b(y - y_A) = 0$ ; forme $ax + by + c = 0$, vecteur directeur $(-b;a)$.
- Cercle de centre $\Omega(a;b)$ et de rayon $r$ : $(x - a)^2 + (y - b)^2 = r^2$.
- $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ : centre $\left(-\frac{\alpha}{2};-\frac{\beta}{2}\right)$, rayon $\sqrt{\frac{\alpha^2 + \beta^2}{4} - \gamma}$ (si la quantité est positive).
- Distance de $(x_0;y_0)$ à $ax + by + c = 0$ : $\frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.`,
      },
    ],
    methods: [
      {
        title: "Calculer un produit scalaire avec les coordonnées",
        body: r`1. Vérifier que le repère est orthonormé (sinon revenir à la définition ou à une figure).
2. Déterminer les coordonnées des deux vecteurs : $\vec u(x;y)$ et $\vec v(x';y')$. Si les points sont donnés, calculer par exemple $\overrightarrow{AB}(x_B - x_A; y_B - y_A)$.
3. Appliquer $\vec u\cdot\vec v = xx' + yy'$ et effectuer le calcul.
4. Conclure : signe du résultat, orthogonalité si le résultat est nul, ou angle via $\cos\theta = \frac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.

**Exemple.** $A(1;-1)$, $B(4;1)$, $C(0;3)$. On a $\overrightarrow{AB}(3;2)$ et $\overrightarrow{AC}(-1;4)$, donc $\overrightarrow{AB}\cdot\overrightarrow{AC} = 3 \times (-1) + 2 \times 4 = -3 + 8 = 5$. Le produit est positif : l'angle $\widehat{BAC}$ est aigu. On peut préciser : $AB = \sqrt{13}$, $AC = \sqrt{17}$, donc $\cos\widehat{BAC} = \frac{5}{\sqrt{221}}$.`,
      },
      {
        title: "Calculer un produit scalaire par l'angle ou la projection",
        body: r`1. Identifier les vecteurs et leur origine commune ; nommer l'angle entre eux.
2. Si l'angle et les longueurs sont connus, appliquer $\vec u\cdot\vec v = \|\vec u\|\|\vec v\|\cos\theta$.
3. Si un projeté orthogonal $H$ apparaît, utiliser $\vec u\cdot\vec v = \overline{AB}\times\overline{AH}$ en faisant attention au signe de $\overline{AH}$.
4. Remplacer par les valeurs exactes (cosinus remarquables) et conclure.

**Exemple.** Dans un triangle $ABC$, $AB = 6$, $AC = 2$ et $\widehat{BAC} = \frac{3\pi}{4}$. Alors $\overrightarrow{AB}\cdot\overrightarrow{AC} = 6 \times 2 \times \cos\frac{3\pi}{4} = 12 \times \left(-\frac{\sqrt2}{2}\right) = -6\sqrt2$. Le signe négatif confirme que l'angle est obtus.`,
      },
      {
        title: "Montrer que deux vecteurs ou deux droites sont orthogonaux",
        body: r`1. Choisir un repère orthonormé ou travailler directement avec les vecteurs de la figure.
2. Déterminer les coordonnées des deux vecteurs concernés (pour des droites : leur vecteur directeur, ou leur vecteur normal).
3. Calculer le produit scalaire.
4. Conclure : si le produit scalaire est nul, les vecteurs sont orthogonaux (donc les droites perpendiculaires) ; sinon, elles ne le sont pas.

**Exemple.** $A(2;1)$, $B(5;2)$ et $C(1;5)$. On a $\overrightarrow{AB}(3;1)$ et $\overrightarrow{AC}(-1;4)$, donc $\overrightarrow{AB}\cdot\overrightarrow{AC} = -3 + 4 = 1 \ne 0$ : le triangle n'est pas rectangle en $A$. En revanche $\overrightarrow{BC}(-4;3)$ et $\overrightarrow{BA}(-3;-1)$ donnent $12 - 3 = 9 \ne 0$. Pour la droite $(AB)$, un vecteur normal est $\vec n(-1;3)$ puisque $\vec n\cdot\overrightarrow{AB} = -3 + 3 = 0$ ; son équation est $-1(x-2)+3(y-1) = 0$, soit $x - 3y + 1 = 0$.`,
      },
      {
        title: "Calculer une longueur ou un angle avec Al-Kashi",
        body: r`1. Faire un schéma et nommer les sommets et les longueurs connues.
2. Pour une longueur : appliquer $a^2 = b^2 + c^2 - 2bc\cos\widehat A$ en choisissant l'angle dont les deux côtés adjacents sont connus.
3. Pour un angle : isoler $\cos\widehat A = \frac{b^2 + c^2 - a^2}{2bc}$, puis reconnaître une valeur remarquable de cosinus.
4. Vérifier la vraisemblance : côté le plus long opposé au plus grand angle, signe du cosinus cohérent avec aigu ou obtus.

**Exemple.** Dans un triangle $ABC$, $AB = 7$, $AC = 3$ et $\widehat{BAC} = \frac{2\pi}{3}$. Alors
$$BC^2 = 49 + 9 - 2 \times 7 \times 3 \times \cos\frac{2\pi}{3} = 58 - 42 \times \left(-\frac12\right) = 58 + 21 = 79,$$
donc $BC = \sqrt{79}$. Le côté $BC$ est bien le plus long, car il est opposé à l'angle obtus.`,
      },
      {
        title: "Prouver une égalité de longueurs par le produit scalaire",
        body: r`1. Traduire chaque longueur au carré comme une norme de vecteur : $AB^2 = \|\overrightarrow{AB}\|^2$.
2. Exprimer les vecteurs à l'aide de vecteurs de référence (par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$, ou en introduisant un milieu).
3. Développer les carrés avec $\|\vec u \pm \vec v\|^2$ et laisser les produits scalaires apparents.
4. Utiliser une hypothèse (orthogonalité, milieu, égalité de longueurs) pour simplifier, puis conclure.

**Exemple (théorème de la médiane).** Soit $I$ le milieu de $[BC]$. Alors $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$, donc
$$4AI^2 = AB^2 + AC^2 + 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}.$$
D'autre part $BC^2 = AB^2 + AC^2 - 2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$. En additionnant : $4AI^2 + BC^2 = 2(AB^2 + AC^2)$, d'où $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$.`,
      },
      {
        title: "Déterminer un ensemble de points défini par MA · MB = k",
        body: r`1. Introduire le milieu $I$ de $[AB]$ et écrire $\overrightarrow{MA}\cdot\overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$.
2. Calculer $AB^2$ (par les coordonnées ou les longueurs) et en déduire $\frac{AB^2}{4}$.
3. Écrire $MI^2 = k + \frac{AB^2}{4}$ et discuter le signe du second membre.
4. Conclure selon le cas : ensemble vide, point $I$, ou cercle de centre $I$ de rayon $\sqrt{k + \frac{AB^2}{4}}$ ; donner l'équation si un repère est fourni.

**Exemple.** $A(1;1)$, $B(5;3)$ et $k = -1$. Le milieu est $I(3;2)$ et $AB^2 = 16 + 4 = 20$, donc $\frac{AB^2}{4} = 5$. L'équation devient $MI^2 = -1 + 5 = 4$, donc $MI = 2$. L'ensemble est le cercle de centre $I(3;2)$ et de rayon $2$, d'équation $(x-3)^2 + (y-2)^2 = 4$.`,
      },
      {
        title: "Déterminer l'équation d'un cercle ou son centre et son rayon",
        body: r`1. Selon les données : centre et rayon connus, écrire directement $(x-a)^2+(y-b)^2 = r^2$.
2. Si une équation développée est donnée, regrouper les termes en $x$ et en $y$ : $x^2 + \alpha x = (x + \frac{\alpha}{2})^2 - \frac{\alpha^2}{4}$, de même pour $y$.
3. Écrire $(x-a)^2 + (y-b)^2 = R$ et identifier le centre $(a;b)$.
4. Conclure : si $R > 0$, cercle de rayon $\sqrt{R}$ ; si $R = 0$, point ; si $R < 0$, ensemble vide.
5. Si on cherche un cercle de diamètre $[AB]$, utiliser le centre $I$ milieu de $[AB]$ et $r = \frac{AB}{2}$, ou l'équation $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$.

**Exemple.** L'équation $x^2 + y^2 - 6x + 4y - 3 = 0$ devient
$$(x^2 - 6x) + (y^2 + 4y) = 3 \iff (x-3)^2 - 9 + (y+2)^2 - 4 = 3 \iff (x-3)^2 + (y+2)^2 = 16.$$
C'est le cercle de centre $(3;-2)$ et de rayon $4$. Vérification : le point $(3;2)$ doit appartenir au cercle : $(3-3)^2 + (2+2)^2 = 16$, ce qui est exact.`,
      },
    ],
  },
};
