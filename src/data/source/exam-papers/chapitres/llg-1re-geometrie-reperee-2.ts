import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie repérée n°2.
 * Trois exercices et douze questions : équations cartésiennes et médiatrice,
 * projeté orthogonal, distance et symétrique par rapport à une droite,
 * reconnaissance d'un cercle et distance du centre à l'origine.
 */
const exam: Exam = {
  id: "llg-1re-geometrie-reperee-2",
  levelId: "premiere",
  chapterId: "1re-geometrie-reperee",
  title: "Devoir type LLG / Henry-IV — Géométrie repérée (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Entraînement : trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : équation cartésienne et médiatrice, ordonnée d'un point d'une droite, projeté orthogonal, distance et symétrique, reconnaissance d'un cercle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Géométrie repérée",
    "Médiatrice",
    "Projeté orthogonal",
    "Cercle",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équation cartésienne, médiatrice et droite parallèle",
      statement: r`Le plan est muni d'un repère orthonormé $(O\ ;\ \vec i,\vec j)$. On considère les points
$$A(-1\ ;\ 3), \qquad B(3\ ;\ 1)$$
et la droite $\Delta$ d'équation $2x - y = 0$. On note $I$ le milieu du segment $[AB]$.

On rappelle qu'une droite d'équation $ax + by + c = 0$ admet pour vecteur normal $\vec n(a\ ;\ b)$, que deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux, et que la médiatrice de $[AB]$ est la droite perpendiculaire à $(AB)$ passant par le milieu $I$ de $[AB]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est une équation cartésienne de la droite $(AB)$ ?`,
          options: [
            r`$x + 2y - 5 = 0$`,
            r`$2x - y + 5 = 0$`,
            r`$x - 2y + 7 = 0$`,
            r`$2x + y - 1 = 0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons les coordonnées du vecteur $\overrightarrow{AB}$ :
$$\overrightarrow{AB} = (x_B - x_A\ ;\ y_B - y_A) = (3 - (-1)\ ;\ 1 - 3) = (4\ ;\ -2).$$
Un vecteur normal $\vec n(a\ ;\ b)$ à la droite $(AB)$ doit vérifier $\vec n\cdot\overrightarrow{AB} = 0$, soit $4a - 2b = 0$, c'est-à-dire $b = 2a$. En choisissant $a = 1$, on obtient $b = 2$, donc $\vec n(1\ ;\ 2)$ est un vecteur normal de $(AB)$.

La droite $(AB)$ passe par $A(-1\ ;\ 3)$, son équation est donc
$$1(x - (-1)) + 2(y - 3) = 0 \iff x + 1 + 2y - 6 = 0 \iff x + 2y - 5 = 0.$$
Vérifions avec $B(3\ ;\ 1)$ : $3 + 2\times 1 - 5 = 0$. L'équation $x + 2y - 5 = 0$ convient.

Analysons les propositions :
- $x + 2y - 5 = 0$ : c'est l'équation obtenue, proposition correcte ;
- $2x - y + 5 = 0$ : elle passe par $A$ ($-2 - 3 + 5 = 0$) mais son vecteur normal $(2\ ;\ -1)$ est colinéaire à $\overrightarrow{AB}$, pas orthogonal : fausse ;
- $x - 2y + 7 = 0$ : elle passe par $A$ ($-1 - 6 + 7 = 0$) mais son vecteur normal $(1\ ;\ -2)$ donne $(1\ ;\ -2)\cdot(4\ ;\ -2) = 4 + 4 = 8 \neq 0$ : fausse ;
- $2x + y - 1 = 0$ : elle passe par $A$ ($-2 + 3 - 1 = 0$) mais son vecteur normal $(2\ ;\ 1)$ donne $(2\ ;\ 1)\cdot(4\ ;\ -2) = 8 - 2 = 6 \neq 0$ : fausse.

La bonne réponse est donc $x + 2y - 5 = 0$.`,
          skills: ["Équation cartésienne", "Vecteur normal", "Vecteurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la distance du point $O(0\ ;\ 0)$ à la droite $(AB)$ d'équation $x + 2y - 5 = 0$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`La distance de $O(0\ ;\ 0)$ à la droite $(AB)\colon x + 2y - 5 = 0$ vaut
$$\mathrm{dist}(O,(AB)) = \frac{|1\times 0 + 2\times 0 - 5|}{\sqrt{1^2 + 2^2}} = \frac{|-5|}{\sqrt{5}} = \frac{5}{\sqrt{5}}.$$
Or $\dfrac{5}{\sqrt{5}} = \dfrac{5\sqrt{5}}{5} = \sqrt{5}$. Donc
$$\mathrm{dist}(O,(AB)) = \sqrt{5}.$$

**Contrôle.** Le projeté orthogonal $H$ de $O$ sur $(AB)$ s'écrit $H = O + t\vec n = (t\ ;\ 2t)$ avec $\vec n(1\ ;\ 2)$, et la condition $H \in (AB)$ donne $t + 4t - 5 = 0$, soit $t = 1$. Ainsi $H(1\ ;\ 2)$ et $OH = \sqrt{1^2 + 2^2} = \sqrt{5}$, ce qui confirme le résultat. La valeur demandée est
$$\mathrm{dist}(O,(AB)) = \sqrt{5}.$$`,
          skills: ["Distance point-droite", "Projeté orthogonal", "Formule"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Que représente la droite $\Delta$ d'équation $2x - y = 0$ pour le segment $[AB]$ ?`,
          options: [
            r`C'est la médiatrice du segment $[AB]$.`,
            r`C'est la droite $(AB)$.`,
            r`C'est la parallèle à $(AB)$ passant par l'origine $O$.`,
            r`C'est la perpendiculaire à $(AB)$ passant par $A$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons d'abord les coordonnées du milieu $I$ de $[AB]$ :
$$I\left(\frac{-1 + 3}{2}\ ;\ \frac{3 + 1}{2}\right) = (1\ ;\ 2).$$
Vérifions que $I$ appartient à $\Delta$ : $2\times 1 - 2 = 0$, donc $I \in \Delta$.

Déterminons ensuite un vecteur normal de $\Delta$ : l'équation $2x - y = 0$ donne $\vec n_\Delta(2\ ;\ -1)$, et un vecteur directeur de $\Delta$ est $(1\ ;\ 2)$. Or le vecteur $\overrightarrow{AB}(4\ ;\ -2)$ est colinéaire à $(2\ ;\ -1) = \vec n_\Delta$ (car $\overrightarrow{AB} = 2\vec n_\Delta$). Ainsi le vecteur directeur $(1\ ;\ 2)$ de $\Delta$ est orthogonal à $\overrightarrow{AB}$ : en effet $(1\ ;\ 2)\cdot(4\ ;\ -2) = 4 - 4 = 0$. La droite $\Delta$ est donc perpendiculaire à $(AB)$ et passe par le milieu $I$ de $[AB]$ : c'est la médiatrice de $[AB]$.

Analysons les propositions :
- « $\Delta$ est la médiatrice de $[AB]$ » : c'est la conclusion, proposition correcte ;
- « $\Delta = (AB)$ » : faux, car $(AB)$ a pour équation $x + 2y - 5 = 0$ et $A \notin \Delta$ ($2\times(-1) - 3 = -5 \neq 0$) ;
- « $\Delta$ est la parallèle à $(AB)$ passant par $O$ » : une parallèle à $(AB)$ aurait pour vecteur normal $(1\ ;\ 2)$ et non $(2\ ;\ -1)$ ; de plus $\Delta$ est perpendiculaire à $(AB)$ : faux ;
- « $\Delta$ est la perpendiculaire à $(AB)$ passant par $A$ » : $\Delta$ est bien perpendiculaire à $(AB)$ mais passe par $I(1\ ;\ 2)$ et non par $A(-1\ ;\ 3)$ : faux.

La bonne réponse est donc la première proposition : $\Delta$ est la médiatrice de $[AB]$.`,
          skills: ["Médiatrice", "Orthogonalité", "Milieu", "Vecteur normal"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $M$ un point de la droite $(AB)$ d'abscisse $t$. Exprimer l'ordonnée de $M$ en fonction de $t$.`,
          answer: { type: "expression", expected: "(5-t)/2", variable: "t" },
          points: 1.5,
          solution: r`La droite $(AB)$ a pour équation $x + 2y - 5 = 0$. Un point $M$ de $(AB)$ dont l'abscisse est $t$ a donc pour coordonnées $(t\ ;\ y)$ avec
$$t + 2y - 5 = 0.$$
Isolons $y$ :
$$2y = 5 - t \iff y = \frac{5 - t}{2}.$$
Ainsi, tout point de $(AB)$ s'écrit
$$M\left(t\ ;\ \frac{5 - t}{2}\right), \qquad t \in \mathbb{R}.$$

**Contrôles.** Pour $t = -1$ (point $A$), on obtient $y = \dfrac{5 - (-1)}{2} = \dfrac{6}{2} = 3$, ce qui redonne $A(-1\ ;\ 3)$. Pour $t = 3$ (point $B$), on obtient $y = \dfrac{5 - 3}{2} = 1$, ce qui redonne $B(3\ ;\ 1)$. Pour $t = 1$ (milieu $I$), on obtient $y = 2$, ce qui redonne $I(1\ ;\ 2)$.

L'ordonnée demandée est donc
$$y = \frac{5 - t}{2}.$$`,
          skills: ["Équation de droite", "Expression algébrique", "Coordonnées"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Soit $d'$ la droite parallèle à $(AB)$ passant par $C(2\ ;\ -1)$. Calculer l'ordonnée du point de $d'$ d'abscisse $4$.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`Deux droites parallèles ont des vecteurs normaux colinéaires. La droite $(AB)$ a pour vecteur normal $\vec n(1\ ;\ 2)$, donc $d'$ admet aussi $\vec n(1\ ;\ 2)$ pour vecteur normal. Comme $d'$ passe par $C(2\ ;\ -1)$, son équation est
$$1(x - 2) + 2(y - (-1)) = 0 \iff x - 2 + 2y + 2 = 0 \iff x + 2y = 0.$$
Ainsi $d'$ a pour équation $x + 2y = 0$.

Le point de $d'$ d'abscisse $4$ a donc pour ordonnée $y$ telle que
$$4 + 2y = 0 \iff 2y = -4 \iff y = -2.$$
Ce point est donc $M'(4\ ;\ -2)$.

**Contrôle.** La droite $d'$ a bien le même vecteur normal que $(AB)$, donc elle est parallèle à $(AB)$, et elle passe par $C(2\ ;\ -1)$ car $2 + 2\times(-1) = 0$. De plus $M'(4\ ;\ -2)$ vérifie $4 + 2\times(-2) = 0$. L'ordonnée demandée est donc
$$y = -2.$$`,
          skills: ["Droites parallèles", "Équation cartésienne", "Vecteur normal"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Projeté orthogonal, distance et symétrique",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la droite $d$ d'équation $x + y - 5 = 0$ et le point $M(0\ ;\ 2)$. On note $H$ le projeté orthogonal de $M$ sur $d$ et $M'$ le symétrique de $M$ par rapport à la droite $d$.

On rappelle que $H$ est le point d'intersection de $d$ avec la droite perpendiculaire à $d$ passant par $M$, que $H$ est le milieu de $[MM']$ et que la distance de $M(x_0\ ;\ y_0)$ à $d\colon ax + by + c = 0$ vaut $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.`,
      questions: [
        {
          id: "6",
          label: "1.",
          prompt: r`Quel est le projeté orthogonal $H$ de $M(0\ ;\ 2)$ sur la droite $d$ d'équation $x + y - 5 = 0$ ?`,
          options: [
            r`$H\left(\dfrac{3}{2}\ ;\ \dfrac{7}{2}\right)$`,
            r`$H\left(\dfrac{5}{2}\ ;\ \dfrac{5}{2}\right)$`,
            r`$H(2\ ;\ 3)$`,
            r`$H\left(\dfrac{7}{2}\ ;\ \dfrac{3}{2}\right)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La droite $d\colon x + y - 5 = 0$ a pour vecteur normal $\vec n(1\ ;\ 1)$. La perpendiculaire à $d$ passant par $M$ est donc dirigée par $\vec n$, et tout point de cette perpendiculaire s'écrit
$$M + t\vec n = (t\ ;\ 2 + t), \qquad t \in \mathbb{R}.$$
Le projeté orthogonal $H$ est le point de cette droite qui appartient aussi à $d$ :
$$t + (2 + t) - 5 = 0 \iff 2t - 3 = 0 \iff t = \frac{3}{2}.$$
On obtient donc
$$H\left(\frac{3}{2}\ ;\ 2 + \frac{3}{2}\right) = \left(\frac{3}{2}\ ;\ \frac{7}{2}\right).$$
Vérifions : $\dfrac{3}{2} + \dfrac{7}{2} - 5 = \dfrac{10}{2} - 5 = 0$, donc $H \in d$, et $\overrightarrow{MH} = \left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right) = \dfrac{3}{2}\vec n$ est bien normal à $d$.

Analysons les propositions :
- $H\left(\dfrac{3}{2}\ ;\ \dfrac{7}{2}\right)$ est le point calculé : proposition correcte ;
- $\left(\dfrac{5}{2}\ ;\ \dfrac{5}{2}\right)$ appartient à $d$ mais $\overrightarrow{MN} = \left(\dfrac{5}{2}\ ;\ \dfrac{1}{2}\right)$ n'est pas colinéaire à $(1\ ;\ 1)$ : ce n'est pas le projeté orthogonal ;
- $N(2\ ;\ 3)$ appartient à $d$ ($2 + 3 - 5 = 0$) mais $\overrightarrow{MN} = (2\ ;\ 1)$ n'est pas colinéaire à $(1\ ;\ 1)$ : faux ;
- $\left(\dfrac{7}{2}\ ;\ \dfrac{3}{2}\right)$ appartient à $d$ mais $\overrightarrow{MN} = \left(\dfrac{7}{2}\ ;\ -\dfrac{1}{2}\right)$ n'est pas colinéaire à $(1\ ;\ 1)$ : faux (c'est le point symétrique de $H$ par rapport à la droite $y = x$, pas le projeté de $M$).

La bonne réponse est donc $H\left(\dfrac{3}{2}\ ;\ \dfrac{7}{2}\right)$.`,
          skills: ["Projeté orthogonal", "Vecteur normal", "Système"],
        },
        {
          id: "7",
          label: "2.",
          prompt: r`Calculer la distance $MH$.`,
          answer: { type: "numeric", value: 3 / Math.sqrt(2) },
          points: 1.5,
          solution: r`D'après la question précédente, $M(0\ ;\ 2)$ et $H\left(\dfrac{3}{2}\ ;\ \dfrac{7}{2}\right)$, donc
$$\overrightarrow{MH} = \left(\frac{3}{2} - 0\ ;\ \frac{7}{2} - 2\right) = \left(\frac{3}{2}\ ;\ \frac{3}{2}\right).$$
La longueur $MH$ vaut donc
$$MH = \sqrt{\left(\frac{3}{2}\right)^2 + \left(\frac{3}{2}\right)^2} = \sqrt{\frac{9}{4} + \frac{9}{4}} = \sqrt{\frac{18}{4}} = \frac{\sqrt{18}}{2} = \frac{3\sqrt{2}}{2} = \frac{3}{\sqrt{2}}.$$

**Contrôle par la formule de la distance.** Avec $x_M = 0$, $y_M = 2$ et $d\colon x + y - 5 = 0$ :
$$\mathrm{dist}(M,d) = \frac{|0 + 2 - 5|}{\sqrt{1^2 + 1^2}} = \frac{|-3|}{\sqrt{2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}.$$
On retrouve bien $MH = \mathrm{dist}(M,d)$. La distance demandée est donc
$$MH = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}.$$`,
          skills: ["Distance", "Projeté orthogonal", "Racine carrée"],
        },
        {
          id: "8",
          label: "3.",
          prompt: r`Déterminer les coordonnées du symétrique $M'$ de $M$ par rapport à la droite $d$. Donner l'ordonnée de $M'$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $H$ est le milieu du segment $[MM']$, donc $\overrightarrow{MM'} = 2\overrightarrow{MH}$, ou encore
$$M' = 2H - M.$$
Avec $H\left(\dfrac{3}{2}\ ;\ \dfrac{7}{2}\right)$ et $M(0\ ;\ 2)$, on obtient
$$x_{M'} = 2\times\frac{3}{2} - 0 = 3, \qquad y_{M'} = 2\times\frac{7}{2} - 2 = 7 - 2 = 5.$$
Ainsi $M'(3\ ;\ 5)$.

**Contrôles.** Le milieu de $[MM']$ est bien
$$\left(\frac{0 + 3}{2}\ ;\ \frac{2 + 5}{2}\right) = \left(\frac{3}{2}\ ;\ \frac{7}{2}\right) = H,$$
et le vecteur $\overrightarrow{MM'}(3\ ;\ 3)$ est colinéaire au vecteur normal $(1\ ;\ 1)$ de $d$, donc le segment $[MM']$ est perpendiculaire à $d$. La symétrie est donc correcte.

L'ordonnée de $M'$ est
$$y_{M'} = 5.$$`,
          skills: ["Symétrie axiale", "Milieu", "Projeté orthogonal", "Vecteurs"],
        },
        {
          id: "9",
          label: "4.",
          prompt: r`Soit $\mathcal{C}$ le cercle de centre $M(0\ ;\ 2)$ et de rayon $2$. Quelle est la position relative de la droite $d$ et du cercle $\mathcal{C}$ ?`,
          options: [
            r`La droite $d$ et le cercle $\mathcal{C}$ n'ont aucun point commun.`,
            r`La droite $d$ est tangente au cercle $\mathcal{C}$.`,
            r`La droite $d$ coupe le cercle $\mathcal{C}$ en deux points distincts.`,
            r`La droite $d$ passe par le centre du cercle $\mathcal{C}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Pour déterminer la position relative de la droite $d$ et du cercle $\mathcal{C}$ de centre $M$ et de rayon $r = 2$, comparons la distance de $M$ à $d$ avec le rayon $r$.

D'après la question 2,
$$\mathrm{dist}(M,d) = MH = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}.$$
Majorons ou comparons : $\dfrac{3}{\sqrt{2}} > 2$ équivaut, en élevant au carré (les deux membres sont positifs), à $\dfrac{9}{2} > 4$, c'est-à-dire $4{,}5 > 4$, ce qui est vrai. Numériquement, $\dfrac{3}{\sqrt{2}} \approx 2{,}12 > 2$. La distance du centre $M$ à la droite $d$ est donc strictement supérieure au rayon $r = 2$ : le cercle $\mathcal{C}$ et la droite $d$ n'ont aucun point commun.

Analysons les propositions :
- « $d$ et $\mathcal{C}$ n'ont aucun point commun » : c'est la conclusion, proposition correcte ;
- « $d$ est tangente à $\mathcal{C}$ » : ce serait le cas si $\mathrm{dist}(M,d) = 2$, mais ici $\mathrm{dist}(M,d) = \dfrac{3}{\sqrt{2}} \approx 2{,}12 \neq 2$ : faux ;
- « $d$ coupe $\mathcal{C}$ en deux points distincts » : ce serait le cas si $\mathrm{dist}(M,d) < 2$, ce qui est faux ici : proposition fausse ;
- « $d$ passe par le centre $M$ » : $M(0\ ;\ 2)$ ne vérifie pas $x + y - 5 = 0$ puisque $0 + 2 - 5 = -3 \neq 0$ : faux.

La bonne réponse est donc la première proposition.`,
          skills: ["Position droite-cercle", "Distance", "Comparaison", "Cercle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Reconnaissance d'un cercle et distance à l'origine",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le cercle $\mathcal{C}$ d'équation
$$x^2 + y^2 - 6x + 2y + 6 = 0$$
et les cinq points
$$A(1\ ;\ -1),\quad B(3\ ;\ 1),\quad C'(2\ ;\ 0),\quad D(4\ ;\ 0),\quad E(5\ ;\ -1).$$
On rappelle que l'équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ devient, après regroupement des carrés,
$$\left(x + \frac{\alpha}{2}\right)^2 + \left(y + \frac{\beta}{2}\right)^2 = \frac{\alpha^2 + \beta^2 - 4\gamma}{4}.$$
Lorsque le second membre est strictement positif, l'ensemble est un cercle dont on lit le centre et le rayon.`,
      questions: [
        {
          id: "10",
          label: "1.",
          prompt: r`Quels sont le centre $\Omega$ et le rayon $r$ du cercle $\mathcal{C}$ d'équation $x^2 + y^2 - 6x + 2y + 6 = 0$ ?`,
          options: [
            r`$\Omega(3\ ;\ -1)$ et $r = 2$`,
            r`$\Omega(-3\ ;\ 1)$ et $r = 2$`,
            r`$\Omega(3\ ;\ -1)$ et $r = 4$`,
            r`$\Omega(3\ ;\ 1)$ et $r = 2$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Regroupons les termes en $x$ et les termes en $y$ :
$$x^2 - 6x + y^2 + 2y + 6 = (x - 3)^2 - 9 + (y + 1)^2 - 1 + 6 = 0.$$
Ainsi,
$$(x - 3)^2 + (y + 1)^2 = 9 + 1 - 6 = 4.$$
Cette équation est de la forme $(x - x_\Omega)^2 + (y - y_\Omega)^2 = r^2$ avec $x_\Omega = 3$, $y_\Omega = -1$ et $r^2 = 4$. Le cercle $\mathcal{C}$ a donc pour centre $\Omega(3\ ;\ -1)$ et pour rayon $r = \sqrt{4} = 2$.

Avec la formule du cours : $\alpha = -6$, $\beta = 2$, $\gamma = 6$, donc le centre est $\left(-\dfrac{\alpha}{2}\ ;\ -\dfrac{\beta}{2}\right) = (3\ ;\ -1)$ et $\delta = \alpha^2 + \beta^2 - 4\gamma = 36 + 4 - 24 = 16 > 0$, d'où $r = \dfrac{\sqrt{16}}{2} = 2$.

Analysons les propositions :
- $\Omega(3\ ;\ -1)$ et $r = 2$ : proposition correcte ;
- $\Omega(-3\ ;\ 1)$ et $r = 2$ : signes opposés pour le centre, faux ;
- $\Omega(3\ ;\ -1)$ et $r = 4$ : on a confondu $r$ et $r^2 = 4$, faux ;
- $\Omega(3\ ;\ 1)$ et $r = 2$ : ordonnée du centre de signe contraire, faux.

La bonne réponse est donc $\Omega(3\ ;\ -1)$ et $r = 2$.`,
          skills: ["Équation de cercle", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "11",
          label: "2.",
          prompt: r`Parmi les points $A$, $B$, $C'$, $D$ et $E$ suivants, lesquels appartiennent au cercle $\mathcal{C}$ ?`,
          options: [
            r`$A(1\ ;\ -1)$`,
            r`$B(3\ ;\ 1)$`,
            r`$C'(2\ ;\ 0)$`,
            r`$D(4\ ;\ 0)$`,
            r`$E(5\ ;\ -1)$`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 2,
          solution: r`D'après la question 1, le cercle $\mathcal{C}$ a pour centre $\Omega(3\ ;\ -1)$ et pour rayon $2$, donc
$$M(x\ ;\ y) \in \mathcal{C} \iff (x - 3)^2 + (y + 1)^2 = 4.$$
Testons chaque point.

**Point $A(1\ ;\ -1)$.** $(1 - 3)^2 + (-1 + 1)^2 = (-2)^2 + 0 = 4$. Donc $A \in \mathcal{C}$.

**Point $B(3\ ;\ 1)$.** $(3 - 3)^2 + (1 + 1)^2 = 0 + 2^2 = 4$. Donc $B \in \mathcal{C}$.

**Point $C'(2\ ;\ 0)$.** $(2 - 3)^2 + (0 + 1)^2 = 1 + 1 = 2 \neq 4$. Donc $C' \notin \mathcal{C}$.

**Point $D(4\ ;\ 0)$.** $(4 - 3)^2 + (0 + 1)^2 = 1 + 1 = 2 \neq 4$. Donc $D \notin \mathcal{C}$.

**Point $E(5\ ;\ -1)$.** $(5 - 3)^2 + (-1 + 1)^2 = 2^2 + 0 = 4$. Donc $E \in \mathcal{C}$.

Les points qui appartiennent à $\mathcal{C}$ sont donc $A$, $B$ et $E$, c'est-à-dire les propositions 1, 2 et 5.`,
          skills: ["Appartenance", "Cercle", "Distance", "Test"],
        },
        {
          id: "12",
          label: "3.",
          prompt: r`Calculer la distance du point $O(0\ ;\ 0)$ au centre $\Omega$ du cercle $\mathcal{C}$.`,
          answer: { type: "numeric", value: Math.sqrt(10) },
          points: 2,
          solution: r`Le centre du cercle est $\Omega(3\ ;\ -1)$. La distance de $O(0\ ;\ 0)$ à $\Omega(3\ ;\ -1)$ vaut
$$O\Omega = \sqrt{(x_\Omega - x_O)^2 + (y_\Omega - y_O)^2} = \sqrt{(3 - 0)^2 + (-1 - 0)^2} = \sqrt{9 + 1} = \sqrt{10}.$$

**Interprétation.** Le rayon du cercle est $r = 2$, donc $r^2 = 4$. Comme $O\Omega^2 = 10 > 4 = r^2$, on a $O\Omega > r$ : le point $O$ est strictement extérieur au cercle $\mathcal{C}$. On peut aussi le vérifier directement dans l'équation développée : pour $x = y = 0$, $x^2 + y^2 - 6x + 2y + 6 = 6 \neq 0$, donc $O \notin \mathcal{C}$.

La distance demandée est donc
$$O\Omega = \sqrt{10}.$$`,
          skills: ["Distance", "Cercle", "Coordonnées"],
        },
      ],
    },
  ],
};

export default exam;
