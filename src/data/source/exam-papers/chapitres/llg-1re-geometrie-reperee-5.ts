import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie repérée n°5.
 * Défi en quatre exercices et quatorze questions : cercle, droite sécante et
 * corde, parabole et droite paramétrée par le discriminant, ensemble de points
 * MA² + MB² = k, tangentes à un cercle issues d'un point extérieur (question
 * « pour aller plus loin »).
 */
const exam: Exam = {
  id: "llg-1re-geometrie-reperee-5",
  levelId: "premiere",
  chapterId: "1re-geometrie-reperee",
  title: "Devoir type LLG / Henry-IV — Géométrie repérée (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Défi grand lycée : quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : cercle, droite sécante et corde, parabole et droite paramétrée par le discriminant, ensemble de points défini par MA² + MB² = k, tangentes à un cercle menées depuis un point extérieur (question pour aller plus loin). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Géométrie repérée",
    "Cercle",
    "Parabole",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Cercle, droite sécante et corde",
      statement: r`Le plan est muni d'un repère orthonormé $(O\ ;\ \vec i,\vec j)$. On considère le cercle $\mathcal{C}$ d'équation
$$x^2 + y^2 - 6x + 8y = 0$$
et la droite $\Delta$ d'équation $3x + 4y - 13 = 0$. On note $I$ le centre du cercle $\mathcal{C}$ et $r$ son rayon.

On rappelle que l'équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ s'écrit $\left(x + \dfrac{\alpha}{2}\right)^2 + \left(y + \dfrac{\beta}{2}\right)^2 = \dfrac{\alpha^2 + \beta^2 - 4\gamma}{4}$, que la distance de $I(x_I\ ;\ y_I)$ à $\Delta\colon ax + by + c = 0$ vaut $\dfrac{|ax_I + by_I + c|}{\sqrt{a^2 + b^2}}$, et que la longueur d'une corde d'un cercle de rayon $r$ dont la distance au centre vaut $d$ (avec $d < r$) est $2\sqrt{r^2 - d^2}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quels sont le centre $I$ et le rayon $r$ du cercle $\mathcal{C}$ d'équation $x^2 + y^2 - 6x + 8y = 0$ ?`,
          options: [
            r`$I(3\ ;\ -4)$ et $r = 5$`,
            r`$I(-3\ ;\ 4)$ et $r = 5$`,
            r`$I(3\ ;\ -4)$ et $r = 25$`,
            r`$I(3\ ;\ 4)$ et $r = 5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Regroupons les termes en $x$ et les termes en $y$ afin de faire apparaître des carrés :
$$x^2 - 6x + y^2 + 8y = (x - 3)^2 - 9 + (y + 4)^2 - 16 = 0.$$
Ainsi,
$$(x - 3)^2 + (y + 4)^2 = 9 + 16 = 25.$$
Cette équation est de la forme $(x - x_I)^2 + (y - y_I)^2 = r^2$ avec $x_I = 3$, $y_I = -4$ et $r^2 = 25$. Le cercle $\mathcal{C}$ a donc pour centre $I(3\ ;\ -4)$ et pour rayon $r = \sqrt{25} = 5$.

On pouvait aussi appliquer la formule du cours avec $\alpha = -6$, $\beta = 8$ et $\gamma = 0$ : le centre est $\left(-\dfrac{\alpha}{2}\ ;\ -\dfrac{\beta}{2}\right) = (3\ ;\ -4)$ et $\delta = \alpha^2 + \beta^2 - 4\gamma = 36 + 64 = 100$, d'où $r = \dfrac{\sqrt{100}}{2} = 5$.

Analysons les propositions :
- $I(3\ ;\ -4)$ et $r = 5$ : c'est le résultat obtenu, proposition correcte ;
- $I(-3\ ;\ 4)$ et $r = 5$ : les signes du centre sont opposés à ceux trouvés, proposition fausse ;
- $I(3\ ;\ -4)$ et $r = 25$ : on a confondu le rayon $r$ avec $r^2 = 25$, proposition fausse ;
- $I(3\ ;\ 4)$ et $r = 5$ : l'ordonnée du centre a le mauvais signe, proposition fausse.

La bonne réponse est donc $I(3\ ;\ -4)$ et $r = 5$.`,
          skills: ["Équation de cercle", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la distance du centre $I$ à la droite $\Delta$ d'équation $3x + 4y - 13 = 0$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Le centre du cercle est $I(3\ ;\ -4)$. La distance de $I$ à la droite $\Delta\colon 3x + 4y - 13 = 0$ vaut
$$\mathrm{dist}(I,\Delta) = \frac{|3x_I + 4y_I - 13|}{\sqrt{3^2 + 4^2}}.$$
Calculons le numérateur :
$$3\times 3 + 4\times(-4) - 13 = 9 - 16 - 13 = -20, \qquad |-20| = 20.$$
Le dénominateur vaut $\sqrt{9 + 16} = \sqrt{25} = 5$. Ainsi,
$$\mathrm{dist}(I,\Delta) = \frac{20}{5} = 4.$$

**Contrôle par le projeté orthogonal.** Un vecteur normal de $\Delta$ est $\vec n(3\ ;\ 4)$. Le projeté orthogonal $H$ de $I$ sur $\Delta$ s'écrit $H = I + t\vec n = (3 + 3t\ ;\ -4 + 4t)$ avec
$$3(3 + 3t) + 4(-4 + 4t) - 13 = 0 \iff 9 + 9t - 16 + 16t - 13 = 0 \iff 25t - 20 = 0 \iff t = \frac{4}{5}.$$
Donc $H\left(\dfrac{27}{5}\ ;\ -\dfrac{4}{5}\right)$ et
$$IH^2 = \left(\frac{12}{5}\right)^2 + \left(-\frac{16}{5}\right)^2 = \frac{144 + 256}{25} = \frac{400}{25} = 16,$$
d'où $IH = 4$, ce qui confirme le résultat. La distance demandée est donc
$$\mathrm{dist}(I,\Delta) = 4.$$`,
          skills: ["Distance point-droite", "Projeté orthogonal", "Application numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quelle est la position relative de la droite $\Delta$ et du cercle $\mathcal{C}$ ?`,
          options: [
            r`La droite $\Delta$ coupe le cercle $\mathcal{C}$ en deux points distincts.`,
            r`La droite $\Delta$ est tangente au cercle $\mathcal{C}$.`,
            r`La droite $\Delta$ et le cercle $\mathcal{C}$ n'ont aucun point commun.`,
            r`La droite $\Delta$ passe par le centre $I$ du cercle $\mathcal{C}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`D'après les questions précédentes, le cercle $\mathcal{C}$ a pour centre $I(3\ ;\ -4)$ et pour rayon $r = 5$, et la distance de $I$ à la droite $\Delta$ vaut
$$\mathrm{dist}(I,\Delta) = 4.$$
Comparons cette distance au rayon : $4 < 5$, c'est-à-dire $\mathrm{dist}(I,\Delta) < r$. La droite $\Delta$ coupe donc le cercle $\mathcal{C}$ en deux points distincts.

Analysons les propositions :
- « $\Delta$ coupe $\mathcal{C}$ en deux points distincts » : c'est la conclusion, proposition correcte ;
- « $\Delta$ est tangente à $\mathcal{C}$ » : ce serait le cas si $\mathrm{dist}(I,\Delta) = r$, c'est-à-dire $4 = 5$, ce qui est faux ;
- « $\Delta$ et $\mathcal{C}$ n'ont aucun point commun » : ce serait le cas si $\mathrm{dist}(I,\Delta) > r$, soit $4 > 5$, ce qui est faux ;
- « $\Delta$ passe par le centre $I$ » : testons $I(3\ ;\ -4)$ dans l'équation de $\Delta$ : $3\times 3 + 4\times(-4) - 13 = -20 \neq 0$, donc $I \notin \Delta$, proposition fausse.

La bonne réponse est donc la première proposition : $\Delta$ coupe $\mathcal{C}$ en deux points distincts.`,
          skills: ["Position droite-cercle", "Distance", "Comparaison", "Cercle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la longueur de la corde d'extrémités les deux points d'intersection de $\Delta$ et de $\mathcal{C}$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Notons $P$ et $Q$ les deux points d'intersection de $\Delta$ et de $\mathcal{C}$, et $H$ le projeté orthogonal de $I$ sur $\Delta$. D'après les questions 2 et 3, $IH = \mathrm{dist}(I,\Delta) = 4$ et le rayon du cercle vaut $r = 5$. Le triangle $IHP$ est rectangle en $H$, car $H$ est le pied de la perpendiculaire menée de $I$ à $\Delta$ et $P \in \Delta$. Le théorème de Pythagore donne
$$IP^2 = IH^2 + HP^2, \qquad\text{soit}\qquad 5^2 = 4^2 + HP^2,$$
d'où $HP^2 = 25 - 16 = 9$ et $HP = 3$. Par symétrie, $H$ est le milieu de la corde $[PQ]$, donc
$$PQ = 2\,HP = 2\times 3 = 6.$$

**Contrôle par les coordonnées.** Avec $H\left(\dfrac{27}{5}\ ;\ -\dfrac{4}{5}\right)$ et le vecteur directeur $(-4\ ;\ 3)$ de $\Delta$, un vecteur directeur unitaire est $\vec u\left(-\dfrac{4}{5}\ ;\ \dfrac{3}{5}\right)$. Ainsi,
$$P = H + 3\vec u = \left(\frac{27}{5} - \frac{12}{5}\ ;\ -\frac{4}{5} + \frac{9}{5}\right) = (3\ ;\ 1), \qquad Q = H - 3\vec u = \left(\frac{39}{5}\ ;\ -\frac{13}{5}\right).$$
On vérifie que $P(3\ ;\ 1)$ appartient au cercle : $9 + 1 - 18 + 8 = 0$, et à $\Delta$ : $9 + 4 - 13 = 0$. De même, $PQ = \sqrt{\left(\dfrac{39}{5} - 3\right)^2 + \left(-\dfrac{13}{5} - 1\right)^2} = \sqrt{\dfrac{576}{25} + \dfrac{324}{25}} = \sqrt{\dfrac{900}{25}} = \sqrt{36} = 6$. La longueur de la corde est donc
$$PQ = 6.$$`,
          skills: ["Cercle", "Corde", "Théorème de Pythagore", "Coordonnées"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Parabole et droite paramétrée par le discriminant",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la parabole $\mathcal{P}$ d'équation
$$y = x^2 - 2x + 3$$
et, pour tout réel $m$, la droite $\Delta_m$ d'équation $y = x + m$.

Pour déterminer les points d'intersection de $\mathcal{P}$ et de $\Delta_m$, on résout l'équation $x^2 - 2x + 3 = x + m$, qui se ramène à une équation du second degré. Le nombre de points d'intersection est donné par le signe du discriminant : aucun point si le discriminant est strictement négatif, un unique point (droite tangente) s'il est nul, deux points distincts (droite sécante) s'il est strictement positif.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Parmi les points suivants, lesquels appartiennent à la parabole $\mathcal{P}$ d'équation $y = x^2 - 2x + 3$ ?`,
          options: [
            r`$A(0\ ;\ 3)$`,
            r`$B(1\ ;\ 2)$`,
            r`$C(2\ ;\ 3)$`,
            r`$D(-1\ ;\ 5)$`,
            r`$E(3\ ;\ 7)$`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Un point $M(x\ ;\ y)$ appartient à $\mathcal{P}$ si et seulement si $y = x^2 - 2x + 3$. Notons $f(x) = x^2 - 2x + 3$ et testons chaque point.

**Point $A(0\ ;\ 3)$.** $f(0) = 0^2 - 2\times 0 + 3 = 3 = y_A$. Donc $A \in \mathcal{P}$.

**Point $B(1\ ;\ 2)$.** $f(1) = 1^2 - 2\times 1 + 3 = 1 - 2 + 3 = 2 = y_B$. Donc $B \in \mathcal{P}$.

**Point $C(2\ ;\ 3)$.** $f(2) = 2^2 - 2\times 2 + 3 = 4 - 4 + 3 = 3 = y_C$. Donc $C \in \mathcal{P}$.

**Point $D(-1\ ;\ 5)$.** $f(-1) = (-1)^2 - 2\times(-1) + 3 = 1 + 2 + 3 = 6 \neq 5 = y_D$. Donc $D \notin \mathcal{P}$.

**Point $E(3\ ;\ 7)$.** $f(3) = 3^2 - 2\times 3 + 3 = 9 - 6 + 3 = 6 \neq 7 = y_E$. Donc $E \notin \mathcal{P}$.

Les points qui appartiennent à $\mathcal{P}$ sont donc $A$, $B$ et $C$, c'est-à-dire les propositions 1, 2 et 3.`,
          skills: ["Parabole", "Appartenance", "Calcul d'image"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`La droite $\Delta_1$ d'équation $y = x + 1$ coupe la parabole $\mathcal{P}$ en deux points $P$ et $Q$. Calculer la longueur $PQ$.`,
          answer: { type: "numeric", value: Math.sqrt(2) },
          points: 1.5,
          solution: r`Un point $M(x\ ;\ y)$ appartient à la fois à $\mathcal{P}$ et à $\Delta_1$ si et seulement si
$$y = x^2 - 2x + 3 \qquad\text{et}\qquad y = x + 1.$$
En égalant les deux expressions de $y$ :
$$x^2 - 2x + 3 = x + 1 \iff x^2 - 3x + 2 = 0.$$
Le trinôme se factorise : $x^2 - 3x + 2 = (x - 1)(x - 2)$, donc les solutions sont $x = 1$ et $x = 2$.
- Pour $x = 1$ : $y = 1 + 1 = 2$, d'où $P(1\ ;\ 2)$. Vérification : $1 - 2 + 3 = 2$.
- Pour $x = 2$ : $y = 2 + 1 = 3$, d'où $Q(2\ ;\ 3)$. Vérification : $4 - 4 + 3 = 3$.

La longueur $PQ$ vaut donc
$$PQ = \sqrt{(x_Q - x_P)^2 + (y_Q - y_P)^2} = \sqrt{(2 - 1)^2 + (3 - 2)^2} = \sqrt{1^2 + 1^2} = \sqrt{2}.$$
La longueur demandée est donc
$$PQ = \sqrt{2}.$$`,
          skills: ["Intersection", "Second degré", "Distance", "Parabole"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Déterminer la valeur du réel $m$ pour laquelle la droite $\Delta_m$ d'équation $y = x + m$ est tangente à la parabole $\mathcal{P}$.`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 1.5,
          solution: r`Un point $M(x\ ;\ y)$ appartient à la fois à $\mathcal{P}$ et à $\Delta_m$ si et seulement si
$$x^2 - 2x + 3 = x + m \iff x^2 - 3x + 3 - m = 0.$$
Posons $a = 1$, $b = -3$ et $c = 3 - m$. Le discriminant de cette équation du second degré vaut
$$\Delta = b^2 - 4ac = (-3)^2 - 4\times 1\times(3 - m) = 9 - 12 + 4m = 4m - 3.$$
La droite $\Delta_m$ est tangente à $\mathcal{P}$ si et seulement si cette équation admet une unique solution, c'est-à-dire si et seulement si $\Delta = 0$ :
$$4m - 3 = 0 \iff m = \frac{3}{4}.$$
Pour $m = \dfrac{3}{4}$, l'équation devient $x^2 - 3x + \dfrac{9}{4} = 0$, soit $\left(x - \dfrac{3}{2}\right)^2 = 0$ : le point de contact a pour abscisse $\dfrac{3}{2}$ et pour ordonnée $\left(\dfrac{3}{2}\right)^2 - 2\times\dfrac{3}{2} + 3 = \dfrac{9}{4} = 2{,}25$. On vérifie que ce point appartient aussi à $\Delta_{3/4}$ : $\dfrac{3}{2} + \dfrac{3}{4} = \dfrac{9}{4}$. La valeur demandée est donc
$$m = \frac{3}{4} = 0{,}75.$$`,
          skills: ["Discriminant", "Tangence", "Parabole", "Équation du second degré"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Pour quelles valeurs du réel $m$ la droite $\Delta_m$ d'équation $y = x + m$ coupe-t-elle la parabole $\mathcal{P}$ en deux points distincts ?`,
          options: [
            r`$m > \dfrac{3}{4}$`,
            r`$m < \dfrac{3}{4}$`,
            r`$m \geqslant \dfrac{3}{4}$`,
            r`$m = \dfrac{3}{4}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Reprenons l'équation obtenue à la question précédente : $M(x\ ;\ y)$ appartient à $\mathcal{P} \cap \Delta_m$ si et seulement si
$$x^2 - 3x + 3 - m = 0.$$
Son discriminant est $\Delta = 4m - 3$. La droite $\Delta_m$ coupe la parabole $\mathcal{P}$ en deux points distincts si et seulement si cette équation admet deux solutions distinctes, c'est-à-dire si et seulement si $\Delta > 0$ :
$$4m - 3 > 0 \iff 4m > 3 \iff m > \frac{3}{4}.$$

Analysons les propositions :
- $m > \dfrac{3}{4}$ : c'est bien la condition $\Delta > 0$, proposition correcte ;
- $m < \dfrac{3}{4}$ : alors $\Delta = 4m - 3 < 0$, l'équation n'a aucune solution et la droite ne coupe pas $\mathcal{P}$, proposition fausse ;
- $m \geqslant \dfrac{3}{4}$ : cette condition inclut $m = \dfrac{3}{4}$, pour lequel $\Delta = 0$ et la droite est tangente (un seul point d'intersection), donc elle ne garantit pas deux points distincts, proposition fausse ;
- $m = \dfrac{3}{4}$ : on a $\Delta = 0$, la droite est tangente et possède un unique point commun avec $\mathcal{P}$, proposition fausse.

La bonne réponse est donc $m > \dfrac{3}{4}$.`,
          skills: ["Discriminant", "Inéquation", "Intersection", "Parabole"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Ensemble de points défini par une somme de carrés",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points $A(-1\ ;\ 1)$ et $B(3\ ;\ 3)$, et on note $I$ le milieu du segment $[AB]$. On appelle $\mathcal{E}$ l'ensemble des points $M$ du plan tels que
$$MA^2 + MB^2 = 12.$$
On rappelle l'identité du parallélogramme : pour tout point $M$ et tout segment $[AB]$ de milieu $I$,
$$MA^2 + MB^2 = 2\,MI^2 + \frac{AB^2}{2}.$$`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Soit $y$ un réel et $M(2\ ;\ y)$ le point de la droite d'équation $x = 2$ d'ordonnée $y$. Exprimer $MA^2 + MB^2$ en fonction de $y$.`,
          answer: { type: "expression", expected: "2*y^2-8*y+20", variable: "y" },
          points: 1.5,
          solution: r`Le point $M$ a pour coordonnées $(2\ ;\ y)$, le point $A$ a pour coordonnées $(-1\ ;\ 1)$ et le point $B$ a pour coordonnées $(3\ ;\ 3)$. Calculons séparément $MA^2$ et $MB^2$ :
$$MA^2 = (x_M - x_A)^2 + (y_M - y_A)^2 = (2 - (-1))^2 + (y - 1)^2 = 9 + (y^2 - 2y + 1) = y^2 - 2y + 10,$$
$$MB^2 = (x_M - x_B)^2 + (y_M - y_B)^2 = (2 - 3)^2 + (y - 3)^2 = 1 + (y^2 - 6y + 9) = y^2 - 6y + 10.$$
En additionnant :
$$MA^2 + MB^2 = (y^2 - 2y + 10) + (y^2 - 6y + 10) = 2y^2 - 8y + 20.$$

**Contrôles.** Pour $y = 0$ : la formule donne $20$ ; directement, $MA^2 = 9 + 1 = 10$ et $MB^2 = 1 + 9 = 10$, soit $20$. Pour $y = 1$ : la formule donne $2 - 8 + 20 = 14$ ; directement, $MA^2 = 9 + 0 = 9$ et $MB^2 = 1 + 4 = 5$, soit $14$. Pour $y = 2$ : la formule donne $8 - 16 + 20 = 12$ ; directement, $MA^2 = 9 + 1 = 10$ et $MB^2 = 1 + 1 = 2$, soit $12$.

L'expression demandée est donc
$$MA^2 + MB^2 = 2y^2 - 8y + 20.$$`,
          skills: ["Distance", "Expression algébrique", "Développement"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Quel est l'ensemble $\mathcal{E}$ des points $M$ tels que $MA^2 + MB^2 = 12$ ?`,
          options: [
            r`Le cercle de centre $I(1\ ;\ 2)$ et de rayon $1$`,
            r`Le cercle de centre $I(1\ ;\ 2)$ et de rayon $\sqrt{2}$`,
            r`Le cercle de centre $I(1\ ;\ 2)$ et de rayon $2$`,
            r`La médiatrice du segment $[AB]$`,
            r`Le cercle de centre $O(0\ ;\ 0)$ et de rayon $1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons d'abord les coordonnées du milieu $I$ de $[AB]$ :
$$I\left(\frac{-1 + 3}{2}\ ;\ \frac{1 + 3}{2}\right) = (1\ ;\ 2).$$
Calculons ensuite $AB^2$ :
$$AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2 = (3 - (-1))^2 + (3 - 1)^2 = 4^2 + 2^2 = 16 + 4 = 20.$$
D'après l'identité du parallélogramme,
$$MA^2 + MB^2 = 2\,MI^2 + \frac{AB^2}{2} = 2\,MI^2 + \frac{20}{2} = 2\,MI^2 + 10.$$
Ainsi,
$$M \in \mathcal{E} \iff 2\,MI^2 + 10 = 12 \iff 2\,MI^2 = 2 \iff MI^2 = 1 \iff MI = 1.$$
L'ensemble $\mathcal{E}$ est donc le cercle de centre $I(1\ ;\ 2)$ et de rayon $1$.

Analysons les propositions :
- cercle de centre $I(1\ ;\ 2)$ et de rayon $1$ : c'est le résultat obtenu, proposition correcte ;
- cercle de centre $I(1\ ;\ 2)$ et de rayon $\sqrt{2}$ : cela correspondrait à $MI^2 = 2$, donc $MA^2 + MB^2 = 2\times 2 + 10 = 14 \neq 12$, proposition fausse ;
- cercle de centre $I(1\ ;\ 2)$ et de rayon $2$ : cela correspondrait à $MI^2 = 4$, donc $MA^2 + MB^2 = 2\times 4 + 10 = 18 \neq 12$, proposition fausse ;
- médiatrice de $[AB]$ : c'est l'ensemble des points tels que $MA = MB$. Ce n'est pas le même ensemble : par exemple $I$ appartient à la médiatrice, mais pour $M = I$ on a $MA^2 + MB^2 = 0 + 10 = 10 \neq 12$, proposition fausse ;
- cercle de centre $O(0\ ;\ 0)$ et de rayon $1$ : le point $(1\ ;\ 0)$ appartient à ce cercle, or pour ce point $MA^2 + MB^2 = (1 + 1)^2 + (0 - 1)^2 + (1 - 3)^2 + (0 - 3)^2 = 5 + 13 = 18 \neq 12$, proposition fausse.

La bonne réponse est donc le cercle de centre $I(1\ ;\ 2)$ et de rayon $1$.`,
          skills: ["Identité du parallélogramme", "Lieu de points", "Cercle", "Référence"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Déterminer l'ordonnée maximale des points de l'ensemble $\mathcal{E}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 2, l'ensemble $\mathcal{E}$ est le cercle de centre $I(1\ ;\ 2)$ et de rayon $1$. Un point $M(x\ ;\ y)$ appartient à $\mathcal{E}$ si et seulement si
$$(x - 1)^2 + (y - 2)^2 = 1.$$
Or $(x - 1)^2 \geqslant 0$, donc
$$(y - 2)^2 = 1 - (x - 1)^2 \leqslant 1, \qquad\text{soit}\qquad |y - 2| \leqslant 1.$$
Cette inégalité équivaut à $-1 \leqslant y - 2 \leqslant 1$, c'est-à-dire
$$1 \leqslant y \leqslant 3.$$
L'ordonnée $y = 3$ est atteinte lorsque $(x - 1)^2 = 0$, c'est-à-dire $x = 1$ : le point $(1\ ;\ 3)$ appartient bien à $\mathcal{E}$ car $(1 - 1)^2 + (3 - 2)^2 = 1$. Géométriquement, c'est le point du cercle situé sur la verticale passant par le centre, au-dessus de celui-ci.

L'ordonnée maximale demandée est donc
$$y_{\max} = 3.$$`,
          skills: ["Cercle", "Inégalité", "Maximum", "Coordonnées"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Tangentes à un cercle menées depuis un point extérieur",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le cercle $\mathcal{C}$ d'équation
$$x^2 + y^2 - 6x - 8y + 16 = 0$$
et le point $O(0\ ;\ 0)$.

On rappelle qu'une droite d'équation $ax + by + c = 0$ et un cercle de centre $I$ et de rayon $r$ sont tangents si et seulement si la distance de $I$ à la droite vaut exactement $r$, et que cette distance vaut $\dfrac{|ax_I + by_I + c|}{\sqrt{a^2 + b^2}}$.`,
      questions: [
        {
          id: "12",
          label: "1.",
          prompt: r`Quels sont le centre $I$ et le rayon $r$ du cercle $\mathcal{C}$ d'équation $x^2 + y^2 - 6x - 8y + 16 = 0$ ?`,
          options: [
            r`$I(3\ ;\ 4)$ et $r = 3$`,
            r`$I(-3\ ;\ -4)$ et $r = 3$`,
            r`$I(3\ ;\ 4)$ et $r = 9$`,
            r`$I(3\ ;\ -4)$ et $r = 3$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Regroupons les termes en $x$ et les termes en $y$ :
$$x^2 - 6x + y^2 - 8y + 16 = (x - 3)^2 - 9 + (y - 4)^2 - 16 + 16 = 0.$$
Ainsi,
$$(x - 3)^2 + (y - 4)^2 = 9 + 16 - 16 = 9.$$
Cette équation est de la forme $(x - x_I)^2 + (y - y_I)^2 = r^2$ avec $x_I = 3$, $y_I = 4$ et $r^2 = 9$. Le cercle $\mathcal{C}$ a donc pour centre $I(3\ ;\ 4)$ et pour rayon $r = \sqrt{9} = 3$.

Avec la formule du cours : $\alpha = -6$, $\beta = -8$, $\gamma = 16$, donc le centre est $\left(-\dfrac{\alpha}{2}\ ;\ -\dfrac{\beta}{2}\right) = (3\ ;\ 4)$ et $\delta = \alpha^2 + \beta^2 - 4\gamma = 36 + 64 - 64 = 36$, d'où $r = \dfrac{\sqrt{36}}{2} = 3$.

Analysons les propositions :
- $I(3\ ;\ 4)$ et $r = 3$ : c'est le résultat obtenu, proposition correcte ;
- $I(-3\ ;\ -4)$ et $r = 3$ : les signes du centre sont opposés, proposition fausse ;
- $I(3\ ;\ 4)$ et $r = 9$ : on a confondu $r$ et $r^2 = 9$, proposition fausse ;
- $I(3\ ;\ -4)$ et $r = 3$ : l'ordonnée du centre a le mauvais signe, proposition fausse.

La bonne réponse est donc $I(3\ ;\ 4)$ et $r = 3$.`,
          skills: ["Équation de cercle", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "13",
          label: "2.",
          prompt: r`Calculer la distance du point $O$ au centre $I$ du cercle $\mathcal{C}$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1,
          solution: r`Le point $O$ a pour coordonnées $(0\ ;\ 0)$ et le centre du cercle est $I(3\ ;\ 4)$. La distance $OI$ vaut
$$OI = \sqrt{(x_I - x_O)^2 + (y_I - y_O)^2} = \sqrt{(3 - 0)^2 + (4 - 0)^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$

**Interprétation.** Le rayon du cercle est $r = 3$, donc comme $OI = 5 > 3 = r$, le point $O$ est strictement extérieur au cercle $\mathcal{C}$. On peut aussi vérifier que $O$ n'appartient pas à $\mathcal{C}$ : pour $x = y = 0$, l'équation donne $0 + 0 - 0 - 0 + 16 = 16 \neq 0$. Un point extérieur à un cercle permet de mener exactement deux tangentes à ce cercle.

La distance demandée est donc
$$OI = 5.$$`,
          skills: ["Distance", "Cercle", "Position d'un point", "Coordonnées"],
        },
        {
          id: "14",
          label: "3.",
          prompt: r`**Pour aller plus loin.** Le point $O$ est extérieur au cercle $\mathcal{C}$ : il existe donc deux droites passant par $O$ et tangentes à $\mathcal{C}$. L'une d'elles est l'axe des ordonnées, d'équation $x = 0$. Déterminer le coefficient directeur de l'autre tangente.`,
          answer: { type: "numeric", value: 7 / 24 },
          points: 2,
          solution: r`**Étape 1 : vérifier que l'axe des ordonnées est tangent.** La droite $x = 0$ a pour équation $1\cdot x + 0\cdot y + 0 = 0$, soit $a = 1$, $b = 0$, $c = 0$. La distance de $I(3\ ;\ 4)$ à cette droite vaut
$$\frac{|1\times 3 + 0\times 4 + 0|}{\sqrt{1^2 + 0^2}} = \frac{3}{1} = 3 = r.$$
La droite $x = 0$ est donc bien tangente au cercle $\mathcal{C}$.

**Étape 2 : écrire l'équation de l'autre tangente.** L'autre tangente passe par $O(0\ ;\ 0)$ et n'est pas verticale (il n'y a qu'une seule verticale passant par $O$, l'axe des ordonnées). Elle admet donc une équation réduite de la forme $y = mx$, où $m$ est son coefficient directeur, soit encore
$$mx - y = 0.$$

**Étape 3 : traduire la tangence.** La droite $mx - y = 0$ est tangente à $\mathcal{C}$ si et seulement si la distance de $I(3\ ;\ 4)$ à cette droite est égale à $r = 3$ :
$$\frac{|3m - 4|}{\sqrt{m^2 + 1}} = 3.$$
Les deux membres sont positifs, on peut donc élever au carré :
$$(3m - 4)^2 = 9(m^2 + 1).$$
Développons :
$$9m^2 - 24m + 16 = 9m^2 + 9.$$
Les termes $9m^2$ s'annulent :
$$-24m + 16 = 9 \iff -24m = -7 \iff m = \frac{7}{24}.$$
L'autre tangente a donc pour équation $y = \dfrac{7}{24}x$.

**Étape 4 : contrôle du point de contact.** En reportant $y = \dfrac{7}{24}x$ dans l'équation du cercle, on obtient $\dfrac{625}{576}x^2 - \dfrac{25}{3}x + 16 = 0$, dont le discriminant est nul et dont la racine double est $x = \dfrac{96}{25}$. Le point de contact est donc $T\left(\dfrac{96}{25}\ ;\ \dfrac{28}{25}\right)$, et l'on vérifie que
$$IT^2 = \left(\frac{96}{25} - 3\right)^2 + \left(\frac{28}{25} - 4\right)^2 = \left(\frac{21}{25}\right)^2 + \left(-\frac{72}{25}\right)^2 = \frac{441 + 5184}{625} = \frac{5625}{625} = 9 = r^2,$$
et que la droite $(OT)$ a bien pour coefficient directeur $\dfrac{28/25}{96/25} = \dfrac{28}{96} = \dfrac{7}{24}$.

Le coefficient directeur de l'autre tangente est donc
$$\frac{7}{24}.$$`,
          skills: ["Tangente à un cercle", "Distance point-droite", "Équation réduite", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
