import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan n°2.
 * Carré et rotation d'un quart de tour, triangle rectangle isocèle et cocyclicité,
 * rotation définie par z' = iz + 1 + i et ensemble de points associé.
 */
const exam: Exam = {
  id: "llg-exp-complexes-geometrie-2",
  levelId: "expertes",
  chapterId: "exp-complexes-geometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : carré du plan complexe et rotation d'un quart de tour, triangle rectangle isocèle, alignement et cocyclicité, rotation d'écriture complexe z' = iz + 1 + i et ensemble de points image. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Rotation",
    "Triangle remarquable",
    "Cocyclicité",
    "Ensemble de points",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Carré et rotation d'un quart de tour",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les quatre points
$$ A(1 + i), \qquad B(-1 + i), \qquad C(-1 - i), \qquad D(1 - i). $$
On rappelle que la rotation de centre $O$ et d'angle $\dfrac{\pi}{2}$ associe au point d'affixe $z$ le point d'affixe $iz$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la nature précise du quadrilatère $ABCD$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$ABCD$ est un carré de centre $O$ et de côté $2$.`,
            r`$ABCD$ est un carré de centre $O$ et de côté $2\sqrt{2}$.`,
            r`$ABCD$ est un rectangle non carré de centre $O$.`,
            r`$ABCD$ est un losange de centre $O$ dont les diagonales mesurent $2$.`,
          ],
          points: 1.5,
          solution: r`Calculons les côtés et les diagonales à l'aide des affixes :
$$ b - a = (-1 + i) - (1 + i) = -2, \qquad c - b = (-1 - i) - (-1 + i) = -2i, $$
$$ d - c = (1 - i) - (-1 - i) = 2, \qquad a - d = (1 + i) - (1 - i) = 2i. $$
Ainsi $AB = BC = CD = DA = 2$ : $ABCD$ est un losange. De plus, les diagonales valent
$$ AC = |c - a| = |-2 - 2i| = 2\sqrt{2}, \qquad BD = |d - b| = |2 - 2i| = 2\sqrt{2}. $$
Un losange dont les diagonales sont de même longueur est un carré. Son centre est le milieu de $[AC]$, d'affixe $\dfrac{(1+i) + (-1-i)}{2} = 0$, donc $O$ est le centre du carré. Le côté mesure $2$ (et non $2\sqrt{2}$, qui est la longueur des diagonales). La première proposition est exacte.`,
          skills: ["Plan complexe", "Distance", "Carré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'aire du carré $ABCD$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, le côté du carré mesure $AB = 2$. Son aire vaut donc
$$ \mathcal{A}(ABCD) = AB^2 = 2^2 = 4. $$
On peut aussi relire l'aire à partir des diagonales : pour un carré de diagonale $d = AC = 2\sqrt{2}$, l'aire vaut $\dfrac{d^2}{2} = \dfrac{(2\sqrt{2})^2}{2} = \dfrac{8}{2} = 4$. Le résultat est bien $4$ unités d'aire.`,
          skills: ["Plan complexe", "Aire", "Carré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $E$ l'image de $D$ par la rotation de centre $O$ et d'angle $\dfrac{\pi}{2}$. Déterminer l'affixe de $E$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$e = 1 + i$ (le point $E$ est confondu avec $A$)`,
            r`$e = -1 + i$ (le point $E$ est confondu avec $B$)`,
            r`$e = 1 - i$ (le point $E$ est confondu avec $D$)`,
            r`$e = 2$`,
          ],
          points: 1.5,
          solution: r`L'affixe de $D$ est $d = 1 - i$. La rotation de centre $O$ et d'angle $\dfrac{\pi}{2}$ lui associe le point d'affixe
$$ e = i\,d = i(1 - i) = i - i^2 = i + 1 = 1 + i. $$
Or $1 + i$ est l'affixe du point $A$ : ainsi $E = A$. On pouvait aussi le voir directement sur la figure : $ABCD$ est un carré de centre $O$ et la rotation de centre $O$ d'angle $\dfrac{\pi}{2}$ fait tourner chaque sommet d'un cran, donc $D$ a pour image $A$. La première proposition est exacte.`,
          skills: ["Rotation", "Forme algébrique", "Carré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la valeur exacte de la longueur $AC$.`,
          answer: { type: "numeric", value: 2 * Math.SQRT2 },
          points: 2,
          solution: r`Les affixes de $A$ et $C$ sont $a = 1 + i$ et $c = -1 - i$. Donc
$$ c - a = (-1 - i) - (1 + i) = -2 - 2i. $$
La longueur $AC$ est le module de $c - a$ :
$$ AC = |-2 - 2i| = \sqrt{(-2)^2 + (-2)^2} = \sqrt{4 + 4} = \sqrt{8} = 2\sqrt{2}. $$
On retrouve la diagonale du carré de côté $2$, qui mesure bien $2\sqrt{2}$.`,
          skills: ["Plan complexe", "Distance", "Module"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Triangle rectangle isocèle, alignement et cocyclicité",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(1), \qquad B(3 + i), \qquad C(2i). $$
On rappelle que trois points $A$, $B$, $C$ d'affixes distinctes $a, b, c$ forment un triangle rectangle isocèle en $A$ si et seulement si $\dfrac{c - a}{b - a} = \pm i$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer la nature précise du triangle $ABC$.`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`$ABC$ est équilatéral.`,
            r`$ABC$ est rectangle isocèle en $B$.`,
            r`$ABC$ est rectangle isocèle en $A$.`,
            r`$ABC$ est isocèle en $A$ mais n'est pas rectangle.`,
          ],
          points: 1.5,
          solution: r`Calculons les affixes des vecteurs :
$$ b - a = (3 + i) - 1 = 2 + i, \qquad c - a = 2i - 1 = -1 + 2i. $$
Formons le quotient :
$$ \dfrac{c - a}{b - a} = \dfrac{-1 + 2i}{2 + i} = \dfrac{(-1 + 2i)(2 - i)}{(2 + i)(2 - i)} = \dfrac{-2 + i + 4i - 2i^2}{4 + 1} = \dfrac{5i}{5} = i. $$
Ainsi $c - a = i(b - a)$ : le vecteur $\overrightarrow{AC}$ est l'image de $\overrightarrow{AB}$ par la rotation d'angle $\dfrac{\pi}{2}$, donc $AB = AC$ et $\left(\overrightarrow{AB}, \overrightarrow{AC}\right) \equiv \dfrac{\pi}{2} \pmod{2\pi}$. Le triangle $ABC$ est donc rectangle isocèle en $A$ : la troisième proposition est exacte. On peut vérifier les longueurs : $AB = |2+i| = \sqrt{5}$, $AC = |-1+2i| = \sqrt{5}$ et $BC = |c-b| = |-3+i| = \sqrt{10} = AB\sqrt{2}$.`,
          skills: ["Triangle remarquable", "Argument", "Rotation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 2.5, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 5, le triangle $ABC$ est rectangle isocèle en $A$ avec $AB = AC = \sqrt{5}$. Son aire vaut donc
$$ \mathcal{A}(ABC) = \dfrac{AB \times AC}{2} = \dfrac{\sqrt{5} \times \sqrt{5}}{2} = \dfrac{5}{2} = 2{,}5. $$
On peut aussi utiliser la base $BC = \sqrt{10}$ et la hauteur issue de $A$ : dans un triangle rectangle isocèle, la hauteur issue du sommet de l'angle droit mesure la moitié de l'hypoténuse, soit $\dfrac{\sqrt{10}}{2}$, et $\dfrac{1}{2} \times \sqrt{10} \times \dfrac{\sqrt{10}}{2} = \dfrac{10}{4} = 2{,}5$.`,
          skills: ["Triangle remarquable", "Aire", "Distance"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`On considère le point $D$ d'affixe $d = 5 + 2i$. Déterminer le réel $k$ tel que $d = a + k(b - a)$. Que peut-on en déduire géométriquement ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`On a $a = 1$, $b - a = 2 + i$ et $d = 5 + 2i$. L'égalité $d = a + k(b - a)$ équivaut à
$$ 5 + 2i = 1 + k(2 + i) = (1 + 2k) + ik. $$
En identifiant parties réelle et imaginaire :
$$ \begin{cases} 1 + 2k = 5 \\ k = 2 \end{cases} $$
Les deux équations donnent bien $k = 2$. Ainsi $d - a = 2(b - a)$, ce qui signifie que les vecteurs $\overrightarrow{AD}$ et $\overrightarrow{AB}$ sont colinéaires (de même sens) : les points $A$, $B$ et $D$ sont alignés, et $B$ est le milieu de $[AD]$ puisque $k = 2$. Le réel cherché est $k = 2$.`,
          skills: ["Alignement", "Affixe", "Colinéarité"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les points suivants, lequel appartient au cercle circonscrit au triangle $ABC$ ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$F(3 - i)$`,
            r`$E(1 + 3i)$`,
            r`$G(2 + 2i)$`,
            r`$H(0)$`,
          ],
          points: 2,
          solution: r`Le triangle $ABC$ est rectangle en $A$ : son cercle circonscrit a donc pour diamètre l'hypoténuse $[BC]$. Son centre $\Omega$ est le milieu de $[BC]$, d'affixe
$$ \omega = \dfrac{b + c}{2} = \dfrac{(3 + i) + 2i}{2} = \dfrac{3}{2} + \dfrac{3}{2}i, $$
et son rayon vaut
$$ R = \dfrac{BC}{2} = \dfrac{|c - b|}{2} = \dfrac{|-3 + i|}{2} = \dfrac{\sqrt{10}}{2}. $$
Un point d'affixe $z$ appartient à ce cercle si et seulement si $|z - \omega|^2 = R^2 = \dfrac{10}{4} = \dfrac{5}{2}$. Testons les quatre points proposés :
- pour $F(3 - i)$ : $|3 - i - \omega|^2 = \left(\dfrac{3}{2}\right)^2 + \left(-\dfrac{5}{2}\right)^2 = \dfrac{9 + 25}{4} = \dfrac{34}{4} \neq \dfrac{10}{4}$ ;
- pour $E(1 + 3i)$ : $|1 + 3i - \omega|^2 = \left(-\dfrac{1}{2}\right)^2 + \left(\dfrac{3}{2}\right)^2 = \dfrac{1 + 9}{4} = \dfrac{10}{4} = R^2$ : $E$ appartient au cercle ;
- pour $G(2 + 2i)$ : $|2 + 2i - \omega|^2 = \left(\dfrac{1}{2}\right)^2 + \left(\dfrac{1}{2}\right)^2 = \dfrac{2}{4} \neq \dfrac{10}{4}$ ;
- pour $H(0)$ : $|-\omega|^2 = \dfrac{18}{4} \neq \dfrac{10}{4}$.

Le seul point qui appartient au cercle circonscrit est donc $E(1 + 3i)$. On peut le vérifier par la cocyclicité : $A$, $B$, $C$, $E$ sont cocycliques. La deuxième proposition est exacte.`,
          skills: ["Cercle circonscrit", "Cocyclicité", "Module"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Rotation et ensemble de points image",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. Soit $r$ l'application qui, à tout point $M$ d'affixe $z$, associe le point $M'$ d'affixe
$$ z' = iz + 1 + i. $$
On rappelle qu'une application de la forme $z \mapsto az + b$ avec $|a| = 1$ est une rotation, d'angle $\arg(a)$, et que son centre éventuel est son unique point fixe.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer la nature précise de $r$ et ses éléments caractéristiques.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Rotation de centre $\Omega(i)$ et d'angle $\dfrac{\pi}{2}$.`,
            r`Rotation de centre $\Omega(1 + i)$ et d'angle $\dfrac{\pi}{2}$.`,
            r`Rotation de centre $\Omega(i)$ et d'angle $\pi$.`,
            r`Translation de vecteur d'affixe $1 + i$.`,
          ],
          points: 2,
          solution: r`Ici $a = i$ et $b = 1 + i$. Comme $|i| = 1$, l'application $r$ est une rotation, d'angle $\arg(i) \equiv \dfrac{\pi}{2} \pmod{2\pi}$.
Déterminons son centre éventuel, c'est-à-dire son point fixe d'affixe $\omega$ :
$$ \omega = i\omega + 1 + i \iff (1 - i)\omega = 1 + i \iff \omega = \dfrac{1 + i}{1 - i}. $$
Or
$$ \dfrac{1 + i}{1 - i} = \dfrac{(1 + i)^2}{(1 - i)(1 + i)} = \dfrac{1 + 2i + i^2}{2} = \dfrac{2i}{2} = i. $$
Le centre est donc $\Omega(i)$ et $r$ est la rotation de centre $\Omega(i)$ et d'angle $\dfrac{\pi}{2}$. Vérification : $r(i) = i \times i + 1 + i = -1 + 1 + i = i$. La première proposition est exacte.`,
          skills: ["Rotation", "Point fixe", "Éléments caractéristiques"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`On note $A'$ l'image par $r$ du point $A(1)$. Déterminer l'affixe de $A'$, puis donner sa partie imaginaire.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 2.5,
          solution: r`L'affixe de $A$ est $1$. Son image a pour affixe
$$ a' = i \times 1 + 1 + i = 1 + 2i. $$
La partie imaginaire de $a'$ vaut donc $2$. On peut vérifier que $r$ est bien la rotation de centre $\Omega(i)$ et d'angle $\dfrac{\pi}{2}$ :
$$ \dfrac{a' - \omega}{a - \omega} = \dfrac{(1 + 2i) - i}{1 - i} = \dfrac{1 + i}{1 - i} = i, $$
ce qui confirme que $\overrightarrow{\Omega A'}$ est l'image de $\overrightarrow{\Omega A}$ par le quart de tour direct.`,
          skills: ["Rotation", "Image d'un point", "Forme algébrique"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer l'ensemble $\Gamma$ des points $M$ d'affixe $z$ tels que $|r(z) - i| = 2$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Le cercle de centre $O$ et de rayon $2$.`,
            r`Le cercle de centre $\Omega(i)$ et de rayon $2$.`,
            r`Le cercle de centre $\Omega(i)$ et de rayon $4$.`,
            r`La droite d'équation $y = 2$.`,
          ],
          points: 2.5,
          solution: r`Calculons $r(z) - i$ :
$$ r(z) - i = iz + 1 + i - i = iz + 1 = i\left(z + \dfrac{1}{i}\right) = i(z - i), $$
car $\dfrac{1}{i} = -i$. Comme $|i| = 1$, on a
$$ |r(z) - i| = |i| \times |z - i| = |z - i|. $$
La condition $|r(z) - i| = 2$ équivaut donc à $|z - i| = 2$, c'est-à-dire $M\Omega = 2$ où $\Omega$ est le point d'affixe $i$. L'ensemble $\Gamma$ est donc le cercle de centre $\Omega(i)$ et de rayon $2$. La deuxième proposition est exacte. Géométriquement, $r$ est une rotation de centre $\Omega$ : elle conserve la distance à $\Omega$, donc l'ensemble des points dont l'image est à distance $2$ de $\Omega$ est le cercle de centre $\Omega$ et de rayon $2$.`,
          skills: ["Ensemble de points", "Rotation", "Module"],
        },
      ],
    },
  ],
};

export default exam;
