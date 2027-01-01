import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie repérée n°3.
 * Quatre exercices et treize questions : équation cartésienne et droite
 * perpendiculaire, projeté orthogonal, distances et droites perpendiculaires,
 * cercle développé et position d'une droite, optimisation d'une distance.
 */
const exam: Exam = {
  id: "llg-1re-geometrie-reperee-3",
  levelId: "premiere",
  chapterId: "1re-geometrie-reperee",
  title: "Devoir type LLG / Henry-IV — Géométrie repérée (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Épreuve équilibrée : quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : vecteur normal et droite perpendiculaire, projeté orthogonal et distance, reconnaissance d'un cercle et test d'intersection, minimisation d'une distance par le second degré. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Géométrie repérée",
    "Distance",
    "Cercle",
    "Optimisation",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équation cartésienne et droite perpendiculaire",
      statement: r`Le plan est muni d'un repère orthonormé $(O\ ;\ \vec i,\vec j)$. On considère les points
$$A(-1\ ;\ 2), \qquad B(3\ ;\ 4), \qquad C(1\ ;\ 0).$$
On rappelle que si $\vec n(a\ ;\ b)$ est un vecteur normal à une droite passant par $A(x_A\ ;\ y_A)$, une équation cartésienne de cette droite est $a(x - x_A) + b(y - y_A) = 0$, et que deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est une équation cartésienne de la droite $(AB)$ ?`,
          options: [
            r`$x - 2y + 5 = 0$`,
            r`$2x - y + 4 = 0$`,
            r`$x + 2y - 3 = 0$`,
            r`$x - 2y - 5 = 0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons le vecteur $\overrightarrow{AB}$ :
$$\overrightarrow{AB} = (3 - (-1)\ ;\ 4 - 2) = (4\ ;\ 2) = 2(2\ ;\ 1).$$
Un vecteur normal $\vec n(a\ ;\ b)$ à $(AB)$ vérifie $\vec n\cdot(2\ ;\ 1) = 0$, soit $2a + b = 0$. En choisissant $a = 1$, on obtient $b = -2$ : le vecteur $\vec n(1\ ;\ -2)$ est normal à $(AB)$.

La droite $(AB)$ passe par $A(-1\ ;\ 2)$, donc son équation est
$$1(x - (-1)) - 2(y - 2) = 0 \iff x + 1 - 2y + 4 = 0 \iff x - 2y + 5 = 0.$$
Vérifions avec $B(3\ ;\ 4)$ : $3 - 2\times 4 + 5 = 3 - 8 + 5 = 0$. L'équation $x - 2y + 5 = 0$ convient.

Analysons les propositions :
- $x - 2y + 5 = 0$ : c'est l'équation trouvée, proposition correcte ;
- $2x - y + 4 = 0$ : elle passe par $A$ ($-2 - 2 + 4 = 0$) mais son vecteur normal $(2\ ;\ -1)$ n'est pas orthogonal à $(2\ ;\ 1)$ car $2\times 2 + (-1)\times 1 = 3 \neq 0$ : fausse ;
- $x + 2y - 3 = 0$ : elle passe par $A$ ($-1 + 4 - 3 = 0$) mais son vecteur normal $(1\ ;\ 2)$ donne $(1\ ;\ 2)\cdot(2\ ;\ 1) = 4 \neq 0$ : fausse ;
- $x - 2y - 5 = 0$ : elle ne passe pas par $A$ car $-1 - 4 - 5 = -10 \neq 0$ : fausse.

La bonne réponse est donc $x - 2y + 5 = 0$.`,
          skills: ["Équation cartésienne", "Vecteur normal", "Vecteurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la distance du point $O(0\ ;\ 0)$ à la droite $(AB)$ d'équation $x - 2y + 5 = 0$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`La distance de $O(0\ ;\ 0)$ à la droite $(AB)\colon x - 2y + 5 = 0$ vaut
$$\mathrm{dist}(O,(AB)) = \frac{|1\times 0 - 2\times 0 + 5|}{\sqrt{1^2 + (-2)^2}} = \frac{|5|}{\sqrt{5}} = \frac{5}{\sqrt{5}} = \sqrt{5}.$$

**Contrôle par le projeté orthogonal.** La droite $(AB)$ a pour vecteur normal $\vec n(1\ ;\ -2)$. Le projeté orthogonal $H$ de $O$ sur $(AB)$ s'écrit $H = O + t\vec n = (t\ ;\ -2t)$ et appartient à $(AB)$ lorsque
$$t - 2(-2t) + 5 = 0 \iff 5t + 5 = 0 \iff t = -1.$$
Ainsi $H(-1\ ;\ 2)$, qui n'est autre que le point $A$ de l'énoncé. On vérifie que $OA = \sqrt{(-1)^2 + 2^2} = \sqrt{5}$ : le point $A$ est le pied de la perpendiculaire menée de $O$ à $(AB)$, et la distance demandée est
$$\mathrm{dist}(O,(AB)) = \sqrt{5}.$$`,
          skills: ["Distance point-droite", "Projeté orthogonal", "Formule"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quelle est une équation cartésienne de la droite $\Delta$ perpendiculaire à $(AB)$ passant par $C(1\ ;\ 0)$ ?`,
          options: [
            r`$2x + y - 2 = 0$`,
            r`$x - 2y - 1 = 0$`,
            r`$2x - y - 2 = 0$`,
            r`$x + 2y - 1 = 0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La droite $\Delta$ est perpendiculaire à $(AB)$. Un vecteur directeur de $(AB)$ est $\overrightarrow{AB}(4\ ;\ 2)$, ou plus simplement $(2\ ;\ 1)$. Or un vecteur directeur de $(AB)$ est normal à toute droite perpendiculaire à $(AB)$. Ainsi $\Delta$, perpendiculaire à $(AB)$, admet le vecteur $\vec n(2\ ;\ 1)$ pour vecteur normal.

Comme $\Delta$ passe par $C(1\ ;\ 0)$, son équation est
$$2(x - 1) + 1(y - 0) = 0 \iff 2x - 2 + y = 0 \iff 2x + y - 2 = 0.$$

Analysons les propositions :
- $2x + y - 2 = 0$ : elle passe par $C(1\ ;\ 0)$ car $2 - 2 = 0$, et son vecteur normal $(2\ ;\ 1)$ est colinéaire à $\overrightarrow{AB}$ : elle est bien perpendiculaire à $(AB)$, proposition correcte ;
- $x - 2y - 1 = 0$ : son vecteur normal $(1\ ;\ -2)$ est colinéaire à celui de $(AB)$, donc cette droite est parallèle à $(AB)$ et non perpendiculaire : fausse ;
- $2x - y - 2 = 0$ : elle passe par $C$ ($2 - 0 - 2 = 0$) mais son vecteur normal $(2\ ;\ -1)$ donne $(2\ ;\ -1)\cdot(2\ ;\ 1) = 4 - 1 = 3 \neq 0$, donc elle n'est pas perpendiculaire à $(AB)$ : fausse ;
- $x + 2y - 1 = 0$ : elle passe par $C$ ($1 - 1 = 0$) mais son vecteur normal $(1\ ;\ 2)$ donne $(1\ ;\ 2)\cdot(2\ ;\ 1) = 4 \neq 0$ : fausse.

La bonne réponse est donc $2x + y - 2 = 0$.`,
          skills: ["Droites perpendiculaires", "Vecteur normal", "Équation cartésienne"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Projeté orthogonal, distances et orthogonalité",
      statement: r`Le plan est muni d'un repère orthonormé. On considère la droite $d$ d'équation $x + 2y - 5 = 0$, le point $M(5\ ;\ 5)$ et le point $A(-1\ ;\ 2)$. On note $H$ le projeté orthogonal de $M$ sur $d$.

On rappelle que la distance de $P(x_0\ ;\ y_0)$ à $d\colon ax + by + c = 0$ vaut $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$ et que deux droites sont perpendiculaires si et seulement si le produit scalaire de leurs vecteurs normaux est nul.`,
      questions: [
        {
          id: "4",
          label: "1.",
          prompt: r`Quel est le projeté orthogonal $H$ de $M(5\ ;\ 5)$ sur la droite $d$ d'équation $x + 2y - 5 = 0$ ?`,
          options: [
            r`$H(3\ ;\ 1)$`,
            r`$H(1\ ;\ 2)$`,
            r`$H(5\ ;\ 0)$`,
            r`$H(3\ ;\ -1)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La droite $d\colon x + 2y - 5 = 0$ a pour vecteur normal $\vec n(1\ ;\ 2)$. Le point courant de la perpendiculaire à $d$ passant par $M$ s'écrit
$$M + t\vec n = (5 + t\ ;\ 5 + 2t), \qquad t \in \mathbb{R}.$$
Imposons que ce point appartienne à $d$ :
$$(5 + t) + 2(5 + 2t) - 5 = 0 \iff 5 + t + 10 + 4t - 5 = 0 \iff 5t + 10 = 0 \iff t = -2.$$
Le projeté orthogonal est donc
$$H = (5 - 2\ ;\ 5 - 4) = (3\ ;\ 1).$$
Vérifions : $3 + 2\times 1 - 5 = 0$, donc $H \in d$, et $\overrightarrow{MH} = (3 - 5\ ;\ 1 - 5) = (-2\ ;\ -4) = -2(1\ ;\ 2)$ est colinéaire à $\vec n$ : $(MH) \perp d$.

Analysons les propositions :
- $H(3\ ;\ 1)$ est le point trouvé : proposition correcte ;
- $H(1\ ;\ 2)$ appartient à $d$ ($1 + 4 - 5 = 0$) mais $\overrightarrow{MH} = (-4\ ;\ -3)$ n'est pas colinéaire à $(1\ ;\ 2)$ : faux ;
- $H(5\ ;\ 0)$ appartient à $d$ ($5 + 0 - 5 = 0$) mais $\overrightarrow{MH} = (0\ ;\ -5)$ n'est pas colinéaire à $(1\ ;\ 2)$ : faux ;
- $H(3\ ;\ -1)$ n'appartient pas à $d$ car $3 - 2 - 5 = -4 \neq 0$ : faux.

La bonne réponse est donc $H(3\ ;\ 1)$.`,
          skills: ["Projeté orthogonal", "Vecteur normal", "Équation de droite"],
        },
        {
          id: "5",
          label: "2.",
          prompt: r`Calculer la distance $MH$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question précédente, $M(5\ ;\ 5)$ et $H(3\ ;\ 1)$, donc
$$\overrightarrow{MH} = (3 - 5\ ;\ 1 - 5) = (-2\ ;\ -4).$$
La longueur $MH$ vaut donc
$$MH = \sqrt{(-2)^2 + (-4)^2} = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt{5}.$$

**Contrôle par la formule de la distance.** Avec $M(5\ ;\ 5)$ et $d\colon x + 2y - 5 = 0$ :
$$\mathrm{dist}(M,d) = \frac{|5 + 2\times 5 - 5|}{\sqrt{1^2 + 2^2}} = \frac{|10|}{\sqrt{5}} = \frac{10}{\sqrt{5}} = 2\sqrt{5}.$$
On retrouve bien $MH = \mathrm{dist}(M,d)$. La distance demandée est donc
$$MH = 2\sqrt{5}.$$`,
          skills: ["Distance", "Projeté orthogonal", "Racine carrée"],
        },
        {
          id: "6",
          label: "3.",
          prompt: r`Calculer la distance du point $A(-1\ ;\ 2)$ à la droite $d$ d'équation $x + 2y - 5 = 0$.`,
          answer: { type: "numeric", value: 2 / Math.sqrt(5) },
          points: 1.5,
          solution: r`Appliquons la formule de la distance d'un point à une droite avec $A(-1\ ;\ 2)$, $a = 1$, $b = 2$ et $c = -5$ :
$$\mathrm{dist}(A,d) = \frac{|1\times(-1) + 2\times 2 - 5|}{\sqrt{1^2 + 2^2}} = \frac{|-1 + 4 - 5|}{\sqrt{5}} = \frac{|-2|}{\sqrt{5}} = \frac{2}{\sqrt{5}}.$$
On peut écrire ce nombre sans radical au dénominateur :
$$\frac{2}{\sqrt{5}} = \frac{2\sqrt{5}}{5}.$$

**Contrôle par le projeté orthogonal.** Le projeté $K$ de $A$ sur $d$ s'écrit $K = A + t\vec n = (-1 + t\ ;\ 2 + 2t)$ avec $t$ tel que
$$(-1 + t) + 2(2 + 2t) - 5 = 0 \iff -1 + t + 4 + 4t - 5 = 0 \iff 5t - 2 = 0 \iff t = \frac{2}{5}.$$
Ainsi $K\left(-\dfrac{3}{5}\ ;\ \dfrac{14}{5}\right)$ et
$$AK = \sqrt{\left(\frac{2}{5}\right)^2 + \left(\frac{4}{5}\right)^2} = \sqrt{\frac{4 + 16}{25}} = \frac{\sqrt{20}}{5} = \frac{2\sqrt{5}}{5} = \frac{2}{\sqrt{5}},$$
ce qui confirme le résultat. La distance demandée est
$$\mathrm{dist}(A,d) = \frac{2}{\sqrt{5}} = \frac{2\sqrt{5}}{5}.$$`,
          skills: ["Distance point-droite", "Projection", "Racine carrée"],
        },
        {
          id: "7",
          label: "4.",
          prompt: r`Parmi les droites suivantes, lesquelles sont perpendiculaires à la droite $d$ d'équation $x + 2y - 5 = 0$ ?`,
          options: [
            r`$\Delta_1\colon 2x - y + 1 = 0$`,
            r`$\Delta_2\colon x + 2y + 3 = 0$`,
            r`$\Delta_3\colon -4x + 2y - 7 = 0$`,
            r`$\Delta_4\colon 3x + 6y - 1 = 0$`,
            r`$\Delta_5\colon x - 2y + 4 = 0$`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 1.5,
          solution: r`La droite $d\colon x + 2y - 5 = 0$ a pour vecteur normal $\vec n(1\ ;\ 2)$. Une droite est perpendiculaire à $d$ si et seulement si son vecteur normal est orthogonal à $\vec n$, c'est-à-dire si le produit scalaire des deux vecteurs normaux est nul.

**Droite $\Delta_1\colon 2x - y + 1 = 0$.** Son vecteur normal est $\vec n_1(2\ ;\ -1)$ et $\vec n\cdot\vec n_1 = 1\times 2 + 2\times(-1) = 2 - 2 = 0$. Donc $\Delta_1 \perp d$.

**Droite $\Delta_2\colon x + 2y + 3 = 0$.** Son vecteur normal est $\vec n_2(1\ ;\ 2) = \vec n$, colinéaire à $\vec n$. Donc $\Delta_2 \parallel d$ (droites parallèles distinctes), et non perpendiculaire.

**Droite $\Delta_3\colon -4x + 2y - 7 = 0$.** Son vecteur normal est $\vec n_3(-4\ ;\ 2) = -2(2\ ;\ -1)$, colinéaire à $\vec n_1$. Ainsi $\vec n\cdot\vec n_3 = -4 + 4 = 0$, donc $\Delta_3 \perp d$.

**Droite $\Delta_4\colon 3x + 6y - 1 = 0$.** Son vecteur normal est $\vec n_4(3\ ;\ 6) = 3(1\ ;\ 2)$, colinéaire à $\vec n$. Donc $\Delta_4 \parallel d$, et non perpendiculaire.

**Droite $\Delta_5\colon x - 2y + 4 = 0$.** Son vecteur normal est $\vec n_5(1\ ;\ -2)$ et $\vec n\cdot\vec n_5 = 1\times 1 + 2\times(-2) = 1 - 4 = -3 \neq 0$. Donc $\Delta_5$ n'est pas perpendiculaire à $d$ (elle n'est pas non plus parallèle, car $\vec n_5$ n'est pas colinéaire à $\vec n$).

Les droites perpendiculaires à $d$ sont donc $\Delta_1$ et $\Delta_3$, c'est-à-dire les propositions 1 et 3.`,
          skills: ["Droites perpendiculaires", "Vecteur normal", "Produit scalaire", "Référence"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Cercle développé et position d'une droite",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le cercle $\mathcal{C}$ d'équation
$$x^2 + y^2 + 2x - 4y = 0$$
et la droite $\Delta$ d'équation $x - 2y + 6 = 0$.

On rappelle que l'équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ devient, en regroupant les carrés,
$$\left(x + \frac{\alpha}{2}\right)^2 + \left(y + \frac{\beta}{2}\right)^2 = \frac{\alpha^2 + \beta^2 - 4\gamma}{4},$$
et que pour une droite $\Delta$ et un cercle $\mathcal{C}$ de centre $\Omega$ et de rayon $r$ : si $\mathrm{dist}(\Omega,\Delta) < r$, la droite coupe le cercle en deux points ; si $\mathrm{dist}(\Omega,\Delta) = r$, elle est tangente ; si $\mathrm{dist}(\Omega,\Delta) > r$, ils n'ont aucun point commun.`,
      questions: [
        {
          id: "8",
          label: "1.",
          prompt: r`Quels sont le centre $\Omega$ et le rayon $r$ du cercle $\mathcal{C}$ d'équation $x^2 + y^2 + 2x - 4y = 0$ ?`,
          options: [
            r`$\Omega(-1\ ;\ 2)$ et $r = \sqrt{5}$`,
            r`$\Omega(1\ ;\ -2)$ et $r = \sqrt{5}$`,
            r`$\Omega(-1\ ;\ 2)$ et $r = 5$`,
            r`$\Omega(1\ ;\ -2)$ et $r = 5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Regroupons les termes en $x$ et les termes en $y$ pour faire apparaître des carrés :
$$x^2 + 2x + y^2 - 4y = (x + 1)^2 - 1 + (y - 2)^2 - 4 = 0.$$
Ainsi,
$$(x + 1)^2 + (y - 2)^2 = 1 + 4 = 5.$$
Cette équation est de la forme $(x - x_\Omega)^2 + (y - y_\Omega)^2 = r^2$ avec $x_\Omega = -1$, $y_\Omega = 2$ et $r^2 = 5$. Le cercle $\mathcal{C}$ a donc pour centre $\Omega(-1\ ;\ 2)$ et pour rayon $r = \sqrt{5}$.

Avec la formule du cours : $\alpha = 2$, $\beta = -4$, $\gamma = 0$, donc le centre est $\left(-\dfrac{\alpha}{2}\ ;\ -\dfrac{\beta}{2}\right) = (-1\ ;\ 2)$ et $\delta = \alpha^2 + \beta^2 - 4\gamma = 4 + 16 = 20$, d'où $r = \dfrac{\sqrt{20}}{2} = \sqrt{5}$.

Analysons les propositions :
- $\Omega(-1\ ;\ 2)$ et $r = \sqrt{5}$ : proposition correcte ;
- $\Omega(1\ ;\ -2)$ et $r = \sqrt{5}$ : signes opposés pour le centre, faux ;
- $\Omega(-1\ ;\ 2)$ et $r = 5$ : on a confondu $r$ et $r^2 = 5$, faux ;
- $\Omega(1\ ;\ -2)$ et $r = 5$ : deux erreurs à la fois, faux.

La bonne réponse est donc $\Omega(-1\ ;\ 2)$ et $r = \sqrt{5}$.`,
          skills: ["Équation de cercle", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "9",
          label: "2.",
          prompt: r`Calculer la distance du centre $\Omega(-1\ ;\ 2)$ à la droite $\Delta$ d'équation $x - 2y + 6 = 0$.`,
          answer: { type: "numeric", value: 1 / Math.sqrt(5) },
          points: 1.5,
          solution: r`La distance de $\Omega(-1\ ;\ 2)$ à la droite $\Delta\colon x - 2y + 6 = 0$ vaut
$$\mathrm{dist}(\Omega,\Delta) = \frac{|1\times(-1) - 2\times 2 + 6|}{\sqrt{1^2 + (-2)^2}} = \frac{|-1 - 4 + 6|}{\sqrt{5}} = \frac{1}{\sqrt{5}}.$$
On peut écrire ce résultat sans radical au dénominateur :
$$\frac{1}{\sqrt{5}} = \frac{\sqrt{5}}{5}.$$

**Contrôle par le projeté orthogonal.** Le projeté $K$ de $\Omega$ sur $\Delta$ s'écrit $K = \Omega + t\vec n = (-1 + t\ ;\ 2 - 2t)$ avec $\vec n(1\ ;\ -2)$ et $t$ tel que
$$(-1 + t) - 2(2 - 2t) + 6 = 0 \iff -1 + t - 4 + 4t + 6 = 0 \iff 5t + 1 = 0 \iff t = -\frac{1}{5}.$$
Alors $K\left(-\dfrac{6}{5}\ ;\ \dfrac{12}{5}\right)$ et
$$\Omega K = \sqrt{\left(-\frac{1}{5}\right)^2 + \left(\frac{2}{5}\right)^2} = \sqrt{\frac{1 + 4}{25}} = \frac{\sqrt{5}}{5} = \frac{1}{\sqrt{5}},$$
ce qui confirme le résultat. La distance demandée est
$$\mathrm{dist}(\Omega,\Delta) = \frac{1}{\sqrt{5}} = \frac{\sqrt{5}}{5}.$$`,
          skills: ["Distance point-droite", "Application numérique", "Projeté orthogonal"],
        },
        {
          id: "10",
          label: "3.",
          prompt: r`Quelle est la position relative de la droite $\Delta$ et du cercle $\mathcal{C}$ ?`,
          options: [
            r`La droite $\Delta$ coupe le cercle $\mathcal{C}$ en deux points distincts.`,
            r`La droite $\Delta$ est tangente au cercle $\mathcal{C}$.`,
            r`La droite $\Delta$ et le cercle $\mathcal{C}$ n'ont aucun point commun.`,
            r`On ne peut pas conclure sans calculer les coordonnées des points d'intersection.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`D'après les questions précédentes, le cercle $\mathcal{C}$ a pour centre $\Omega(-1\ ;\ 2)$ et pour rayon $r = \sqrt{5}$, et la distance de $\Omega$ à $\Delta$ vaut
$$\mathrm{dist}(\Omega,\Delta) = \frac{1}{\sqrt{5}}.$$
Comparons cette distance au rayon $r = \sqrt{5}$. Les deux nombres sont positifs ; en élevant au carré :
$$\mathrm{dist}(\Omega,\Delta)^2 = \frac{1}{5} \qquad\text{et}\qquad r^2 = 5.$$
Comme $\dfrac{1}{5} < 5$, on a $\mathrm{dist}(\Omega,\Delta) < r$. La droite $\Delta$ coupe donc le cercle $\mathcal{C}$ en deux points distincts.

Analysons les propositions :
- « $\Delta$ coupe $\mathcal{C}$ en deux points distincts » : c'est la conclusion, proposition correcte ;
- « $\Delta$ est tangente à $\mathcal{C}$ » : ce serait le cas si $\mathrm{dist}(\Omega,\Delta) = r$, soit $\dfrac{1}{\sqrt{5}} = \sqrt{5}$, c'est-à-dire $1 = 5$, ce qui est faux ;
- « $\Delta$ et $\mathcal{C}$ n'ont aucun point commun » : ce serait le cas si $\mathrm{dist}(\Omega,\Delta) > r$, ce qui est faux ici ;
- « On ne peut pas conclure sans calculer les points d'intersection » : la comparaison de la distance au rayon suffit, donc faux.

La bonne réponse est donc la première proposition.`,
          skills: ["Position droite-cercle", "Distance", "Comparaison", "Cercle"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Distance minimale d'un point à une droite",
      statement: r`Le plan est muni d'un repère orthonormé. On considère le point $A(0\ ;\ 3)$ et la droite $\Delta$ d'équation $y = x$. Pour tout réel $t$, on note $M(t\ ;\ t)$ le point de $\Delta$ d'abscisse $t$.

On rappelle que la distance de $A(0\ ;\ 3)$ à la droite $\Delta\colon x - y = 0$ vaut $\dfrac{|0 - 3|}{\sqrt{1^2 + (-1)^2}} = \dfrac{3}{\sqrt{2}}$, et que le point de $\Delta$ le plus proche de $A$ est le projeté orthogonal de $A$ sur $\Delta$.`,
      questions: [
        {
          id: "11",
          label: "1.",
          prompt: r`Soit $M(t\ ;\ t)$ un point de la droite $\Delta$ d'équation $y = x$. Exprimer $AM^2$ en fonction de $t$.`,
          answer: { type: "expression", expected: "2*t^2-6*t+9", variable: "t" },
          points: 1.5,
          solution: r`Le point $A$ a pour coordonnées $(0\ ;\ 3)$ et le point $M$ a pour coordonnées $(t\ ;\ t)$. La distance au carré vaut
$$AM^2 = (x_M - x_A)^2 + (y_M - y_A)^2 = (t - 0)^2 + (t - 3)^2.$$
Développons le second terme :
$$(t - 3)^2 = t^2 - 6t + 9.$$
Ainsi,
$$AM^2 = t^2 + (t^2 - 6t + 9) = 2t^2 - 6t + 9.$$

**Contrôles.** Pour $t = 0$, $AM^2 = 9$ et $AM = 3$ : c'est bien la distance de $A(0\ ;\ 3)$ à $M(0\ ;\ 0)$. Pour $t = 3$, $AM^2 = 18 - 18 + 9 = 9$ et $AM = 3$ : le point $M(3\ ;\ 3)$ est bien à distance $3$ de $A$. Pour $t = 1$, $AM^2 = 2 - 6 + 9 = 5$, ce qui correspond à $AM = \sqrt{(1-0)^2 + (1-3)^2} = \sqrt{5}$.

L'expression demandée est donc
$$AM^2 = 2t^2 - 6t + 9.$$`,
          skills: ["Distance", "Expression algébrique", "Développement"],
        },
        {
          id: "12",
          label: "2.",
          prompt: r`En déduire la distance minimale du point $A(0\ ;\ 3)$ à la droite $\Delta$ d'équation $y = x$.`,
          answer: { type: "numeric", value: 3 / Math.sqrt(2) },
          points: 1.5,
          solution: r`D'après la question précédente, pour $M(t\ ;\ t)$ sur $\Delta$,
$$AM^2 = 2t^2 - 6t + 9.$$
Mettons ce trinôme sous forme canonique. On factorise par $2$ :
$$2t^2 - 6t + 9 = 2\left(t^2 - 3t\right) + 9 = 2\left[\left(t - \frac{3}{2}\right)^2 - \frac{9}{4}\right] + 9.$$
Ainsi,
$$AM^2 = 2\left(t - \frac{3}{2}\right)^2 - \frac{9}{2} + 9 = 2\left(t - \frac{3}{2}\right)^2 + \frac{9}{2}.$$
Comme $2\left(t - \dfrac{3}{2}\right)^2 \geqslant 0$ pour tout réel $t$, on a
$$AM^2 \geqslant \frac{9}{2},$$
avec égalité si et seulement si $t = \dfrac{3}{2}$. La distance $AM$ est donc minimale lorsque $M = \left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right)$, et cette distance minimale vaut
$$AM_{\min} = \sqrt{\frac{9}{2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}.$$

**Contrôle.** C'est bien la distance de $A(0\ ;\ 3)$ à $\Delta\colon x - y = 0$, à savoir $\dfrac{|0 - 3|}{\sqrt{2}} = \dfrac{3}{\sqrt{2}}$, et le point trouvé $\left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right)$ est le projeté orthogonal de $A$ sur $\Delta$. La distance minimale demandée est donc
$$\frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}.$$`,
          skills: ["Second degré", "Forme canonique", "Minimum", "Distance"],
        },
        {
          id: "13",
          label: "3.",
          prompt: r`Quel est le point de la droite $\Delta$ d'équation $y = x$ le plus proche de $A(0\ ;\ 3)$ ?`,
          options: [
            r`$M\left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right)$`,
            r`$M(3\ ;\ 3)$`,
            r`$M(1\ ;\ 1)$`,
            r`$M(0\ ;\ 0)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`D'après la question 2, $AM^2 = 2\left(t - \dfrac{3}{2}\right)^2 + \dfrac{9}{2}$ est minimal lorsque $t = \dfrac{3}{2}$. Le point de $\Delta$ le plus proche de $A$ est donc le point de coordonnées $\left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right)$. C'est le projeté orthogonal de $A$ sur $\Delta$, ce que l'on retrouve aussi par le calcul : le vecteur $\overrightarrow{AM} = \left(\dfrac{3}{2}\ ;\ -\dfrac{3}{2}\right)$ est bien orthogonal au vecteur directeur $(1\ ;\ 1)$ de $\Delta$, puisque $\dfrac{3}{2}\times 1 + \left(-\dfrac{3}{2}\right)\times 1 = 0$.

Analysons les propositions en comparant les distances à $A(0\ ;\ 3)$ :
- pour $M\left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right)$ : $AM^2 = \dfrac{9}{4} + \dfrac{9}{4} = \dfrac{9}{2}$, c'est le minimum trouvé : proposition correcte ;
- pour $M(3\ ;\ 3)$ : $AM^2 = (3 - 0)^2 + (3 - 3)^2 = 9 > \dfrac{9}{2}$ : faux ;
- pour $M(1\ ;\ 1)$ : $AM^2 = 1^2 + (1 - 3)^2 = 1 + 4 = 5 > \dfrac{9}{2}$ : faux ;
- pour $M(0\ ;\ 0)$ : $AM^2 = 0^2 + (0 - 3)^2 = 9 > \dfrac{9}{2}$ : faux.

La bonne réponse est donc $M\left(\dfrac{3}{2}\ ;\ \dfrac{3}{2}\right)$.`,
          skills: ["Projeté orthogonal", "Orthogonalité", "Minimum", "Distance"],
        },
      ],
    },
  ],
};

export default exam;
