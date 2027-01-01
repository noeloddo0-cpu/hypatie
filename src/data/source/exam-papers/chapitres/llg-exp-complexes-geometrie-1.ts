import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan n°1.
 * Automatismes sur un triangle du plan complexe, ensembles de points
 * (cercle, médiatrice, droite), similitude directe définie par z' = (1+i)z - i.
 */
const exam: Exam = {
  id: "llg-exp-complexes-geometrie-1",
  levelId: "expertes",
  chapterId: "exp-complexes-geometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : lecture d'une configuration du plan complexe (triangle rectangle isocèle), ensembles de points définis par module ou partie réelle, similitude directe et éléments caractéristiques. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Plan complexe",
    "Ensembles de points",
    "Similitude directe",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : triangle et mesures dans le plan complexe",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(1), \qquad B(2 + i), \qquad C(1 + 2i). $$
On rappelle que si $M(a)$ et $N(b)$ sont deux points d'affixes $a$ et $b$, alors $MN = |b - a|$ et l'angle orienté $\left(\overrightarrow{OM}, \overrightarrow{ON}\right)$ a pour mesure $\arg\left(\dfrac{b}{a}\right)$ lorsque $a \neq 0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la nature précise du triangle $ABC$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$ABC$ est équilatéral.`,
            r`$ABC$ est rectangle isocèle en $B$.`,
            r`$ABC$ est rectangle isocèle en $A$.`,
            r`$ABC$ est isocèle en $A$ mais n'est pas rectangle.`,
          ],
          points: 1.5,
          solution: r`Calculons les trois longueurs à l'aide des affixes :
$$ b - a = (2 + i) - 1 = 1 + i, \qquad c - b = (1 + 2i) - (2 + i) = -1 + i, \qquad c - a = 2i. $$
Donc
$$ AB = |1 + i| = \sqrt{2}, \qquad BC = |-1 + i| = \sqrt{2}, \qquad AC = |2i| = 2. $$
Ainsi $AB = BC$ : le triangle est isocèle en $B$. De plus,
$$ AB^2 + BC^2 = 2 + 2 = 4 = AC^2, $$
donc d'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $B$. Le triangle $ABC$ est donc rectangle isocèle en $B$ : la deuxième proposition est exacte.`,
          skills: ["Plan complexe", "Distance", "Triangle remarquable"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, le triangle $ABC$ est rectangle isocèle en $B$, avec $AB = BC = \sqrt{2}$. Son aire vaut donc
$$ \mathcal{A}(ABC) = \dfrac{AB \times BC}{2} = \dfrac{\sqrt{2} \times \sqrt{2}}{2} = \dfrac{2}{2} = 1. $$
On peut aussi utiliser la formule de l'aire d'un triangle à partir des affixes : si $b - a = 1+i$ et $c - b = -1+i$, le produit $(b-a)(c-b)$ a pour partie imaginaire $\operatorname{Im}\big((1+i)(-1+i)\big) = \operatorname{Im}(-2) = 0$ : les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ sont orthogonaux, ce qui confirme l'aire $\dfrac{AB \times BC}{2} = 1$.`,
          skills: ["Plan complexe", "Aire", "Triangle remarquable"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'affixe $\omega$ du centre $\Omega$ du cercle circonscrit au triangle $ABC$, puis donner la valeur exacte de $|\omega|$.`,
          answer: { type: "numeric", value: Math.sqrt(2) },
          points: 1.5,
          solution: r`Le triangle $ABC$ est rectangle en $B$ : son cercle circonscrit a donc pour diamètre l'hypoténuse $[AC]$, et son centre $\Omega$ est le milieu de $[AC]$. Ainsi
$$ \omega = \dfrac{a + c}{2} = \dfrac{1 + (1 + 2i)}{2} = \dfrac{2 + 2i}{2} = 1 + i. $$
Comme $|\omega| = |1 + i| = \sqrt{1^2 + 1^2} = \sqrt{2}$, on obtient $|\omega| = \sqrt{2}$. On peut vérifier que $\Omega$ est équidistant de $A$, $B$ et $C$ : $\Omega A = |1 - (1+i)| = 1$, $\Omega B = |(2+i) - (1+i)| = 1$ et $\Omega C = |(1+2i) - (1+i)| = 1$ : le rayon du cercle circonscrit vaut bien $1 = \dfrac{AC}{2}$.`,
          skills: ["Plan complexe", "Cercle circonscrit", "Milieu"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la mesure en radians de l'angle orienté $\left(\overrightarrow{AB}, \overrightarrow{AC}\right)$.`,
          answer: { type: "numeric", value: Math.PI / 4 },
          points: 2,
          solution: r`On a $\overrightarrow{AB}$ d'affixe $b - a = 1 + i$ et $\overrightarrow{AC}$ d'affixe $c - a = 2i$. L'angle orienté $\left(\overrightarrow{AB}, \overrightarrow{AC}\right)$ est donc un argument de
$$ \dfrac{c - a}{b - a} = \dfrac{2i}{1 + i} = \dfrac{2i(1 - i)}{(1 + i)(1 - i)} = \dfrac{2i - 2i^2}{2} = \dfrac{2i + 2}{2} = 1 + i. $$
Or $1 + i = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\,e^{i\frac{\pi}{4}}$. Donc
$$ \left(\overrightarrow{AB}, \overrightarrow{AC}\right) \equiv \dfrac{\pi}{4} \pmod{2\pi}. $$
La mesure demandée est donc $\dfrac{\pi}{4}$ radians, soit $45^\circ$. On contrôle la cohérence : dans le triangle rectangle isocèle en $B$, les angles en $A$ et en $C$ mesurent bien $45^\circ$.`,
          skills: ["Plan complexe", "Angle orienté", "Argument"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Ensembles de points définis par une condition complexe",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. À tout nombre complexe $z$, on associe le point $M$ d'affixe $z$. On rappelle que :
- $|z - \alpha|$ est la distance du point $M$ au point d'affixe $\alpha$ ;
- $z + \overline{z} = 2\,\operatorname{Re}(z)$ pour tout $z \in \mathbb{C}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer la nature et les éléments caractéristiques de l'ensemble $E_1$ des points $M$ d'affixe $z$ tels que $|z - 1 - i| = 2$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Le cercle de centre $A(1 + i)$ et de rayon $\sqrt{2}$.`,
            r`Le cercle de centre $A(1 + i)$ et de rayon $2$.`,
            r`La médiatrice du segment d'extrémités $O$ et $A(1 + i)$.`,
            r`La droite d'équation $x + y = 2$.`,
          ],
          points: 2,
          solution: r`L'égalité $|z - 1 - i| = 2$ s'écrit $|z - (1 + i)| = 2$, c'est-à-dire $AM = 2$ où $A$ est le point d'affixe $1 + i$. L'ensemble $E_1$ est donc le cercle de centre $A(1 + i)$ et de rayon $2$. La deuxième proposition est exacte. Les autres sont fausses : le rayon n'est pas $\sqrt{2}$, et une équation de la forme $|z - \alpha| = |z - \beta|$ donnerait une médiatrice, pas $|z - \alpha| = 2$. On peut vérifier que $O$ appartient à $E_1$ : $|0 - 1 - i| = |1 + i| = \sqrt{2} \neq 2$, donc $O$ n'est pas sur le cercle, ce qui est cohérent.`,
          skills: ["Ensemble de points", "Module", "Cercle"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer l'ensemble $E_2$ des points $M$ d'affixe $z$ tels que $|z - 4| = |z + 2i|$, puis donner l'ordonnée à l'origine de la droite $E_2$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2,
          solution: r`Soit $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors
$$ |z - 4|^2 = (x - 4)^2 + y^2, \qquad |z + 2i|^2 = x^2 + (y + 2)^2. $$
Comme les deux membres sont positifs, l'égalité $|z - 4| = |z + 2i|$ équivaut à l'égalité des carrés :
$$ (x - 4)^2 + y^2 = x^2 + (y + 2)^2 \iff x^2 - 8x + 16 + y^2 = x^2 + y^2 + 4y + 4 \iff 4y = -8x + 12, $$
c'est-à-dire
$$ y = -2x + 3. $$
L'ensemble $E_2$ est donc la droite d'équation $y = -2x + 3$ : c'est la médiatrice du segment joignant les points $P(4)$ et $Q(-2i)$. Son ordonnée à l'origine vaut $3$.
Vérification géométrique : le milieu de $[PQ]$ est le point d'affixe $\dfrac{4 - 2i}{2} = 2 - i$, et le vecteur $\overrightarrow{QP}$ a pour affixe $4 + 2i$. La médiatrice passe par $2 - i$ et est perpendiculaire à ce vecteur, de coefficient directeur $\dfrac{2}{4} = \dfrac{1}{2}$ : son coefficient directeur est donc $-2$, et son équation est $y - (-1) = -2(x - 2)$, soit $y = -2x + 3$. L'ordonnée à l'origine est bien $3$.`,
          skills: ["Ensemble de points", "Médiatrice", "Module"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer l'ensemble $E_3$ des points $M$ d'affixe $z$ tels que $z + \overline{z} = 2$.`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`L'axe des ordonnées.`,
            r`La droite d'équation $y = 1$.`,
            r`La droite d'équation $x = 1$.`,
            r`Le cercle de centre $O$ et de rayon $1$.`,
          ],
          points: 2.5,
          solution: r`Soit $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $\overline{z} = x - iy$, donc
$$ z + \overline{z} = (x + iy) + (x - iy) = 2x. $$
L'équation $z + \overline{z} = 2$ équivaut donc à $2x = 2$, c'est-à-dire $x = 1$. L'ensemble $E_3$ est la droite verticale (parallèle à l'axe des ordonnées) d'équation $x = 1$. La troisième proposition est exacte. Les autres sont fausses : l'axe des ordonnées a pour équation $x = 0$, la droite $y = 1$ est horizontale, et le cercle de centre $O$ de rayon $1$ a pour équation $x^2 + y^2 = 1$, qui ne convient pas (par exemple le point d'affixe $1$ y est, mais pas celui d'affixe $1 + 2i$, alors que $z + \overline{z} = 2$ pour $z = 1 + 2i$).`,
          skills: ["Ensemble de points", "Conjugué", "Droite"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Similitude directe définie par une écriture complexe",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. Soit $f$ l'application qui, à tout point $M$ d'affixe $z$, associe le point $M'$ d'affixe
$$ z' = (1 + i)z - i. $$
On rappelle qu'une application de la forme $z \mapsto az + b$ avec $a \in \mathbb{C}^*$ et $b \in \mathbb{C}$ est une similitude directe de rapport $|a|$, d'angle $\arg(a)$, et que son centre éventuel est le point fixe $\Omega$ d'affixe $\omega$ vérifiant $\omega = a\omega + b$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer la nature précise de $f$ et ses éléments caractéristiques.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Similitude directe de centre $\Omega(1)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Similitude directe de centre $\Omega(1)$, de rapport $2$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Similitude directe de centre $\Omega(i)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Rotation de centre $\Omega(1)$ et d'angle $\dfrac{\pi}{4}$.`,
          ],
          points: 2.5,
          solution: r`Ici $a = 1 + i$ et $b = -i$. Puisque $|a| = |1 + i| = \sqrt{2}$ et $a = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\,e^{i\frac{\pi}{4}}$, l'application $f$ est une similitude directe de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.
Cherchons son centre éventuel, point fixe d'affixe $\omega$ :
$$ \omega = (1 + i)\omega - i \iff i\,\omega = i \iff \omega = 1. $$
Le point $\Omega(1)$ est donc le centre de cette similitude directe. Comme le rapport $\sqrt{2}$ est différent de $1$, ce n'est pas une rotation : la première proposition est exacte. Les autres sont fausses (rapport $2$ au lieu de $\sqrt{2}$, centre $i$ au lieu de $1$, ou rapport $1$ pour une rotation).`,
          skills: ["Similitude directe", "Éléments caractéristiques", "Point fixe"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`On note $A'$ l'image par $f$ du point $A(2i)$. Déterminer l'affixe $a'$ de $A'$ et donner sa partie réelle.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 2,
          solution: r`L'affixe de $A$ est $a = 2i$. Son image a pour affixe
$$ a' = (1 + i)(2i) - i = 2i + 2i^2 - i = 2i - 2 - i = -2 + i. $$
La partie réelle de $a'$ vaut donc $-2$. On peut vérifier la cohérence : $A' = f(A)$ vérifie
$$ \dfrac{a' - \omega}{a - \omega} = \dfrac{(-2 + i) - 1}{2i - 1} = \dfrac{-3 + i}{-1 + 2i} = \dfrac{(-3+i)(-1-2i)}{1+4} = \dfrac{3 + 6i - i - 2i^2}{5} = \dfrac{5 + 5i}{5} = 1 + i, $$
ce qui est bien le rapport $a = 1 + i$ de la similitude.`,
          skills: ["Similitude directe", "Image d'un point", "Forme algébrique"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer l'affixe $z$ de l'unique point $M$ tel que $f(M) = O$, puis donner la valeur exacte de $|z|$.`,
          answer: { type: "numeric", value: Math.sqrt(2) / 2 },
          points: 2.5,
          solution: r`Le point $M$ cherché vérifie $z' = 0$, c'est-à-dire
$$ (1 + i)z - i = 0 \iff (1 + i)z = i \iff z = \dfrac{i}{1 + i}. $$
On multiplie par le conjugué $1 - i$ :
$$ z = \dfrac{i(1 - i)}{(1 + i)(1 - i)} = \dfrac{i - i^2}{2} = \dfrac{1 + i}{2}. $$
Le point cherché est donc $M\left(\dfrac{1 + i}{2}\right)$, de module
$$ |z| = \left|\dfrac{1 + i}{2}\right| = \dfrac{\sqrt{2}}{2}. $$
On peut vérifier : $f(M)$ a pour affixe $(1+i)\dfrac{1+i}{2} - i = \dfrac{(1+i)^2}{2} - i = \dfrac{2i}{2} - i = 0$, donc $f(M) = O$.`,
          skills: ["Similitude directe", "Antécédent", "Module"],
        },
      ],
    },
  ],
};

export default exam;
