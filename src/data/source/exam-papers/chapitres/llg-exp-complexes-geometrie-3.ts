import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan n°3.
 * Épreuve équilibrée en quatre exercices : triangle équilatéral inscrit dans un cercle,
 * construction d'un triangle équilatéral direct par rotation, similitude directe
 * et image d'un cercle, orthogonalité, alignement et cocyclicité.
 */
const exam: Exam = {
  id: "llg-exp-complexes-geometrie-3",
  levelId: "expertes",
  chapterId: "exp-complexes-geometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : triangle équilatéral et cercle circonscrit, construction d'un triangle équilatéral direct, similitude directe et image d'un cercle, orthogonalité, alignement et cocyclicité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Triangle équilatéral",
    "Similitude directe",
    "Rotation",
    "Cocyclicité",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Triangle équilatéral et cercle circonscrit",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(1 + i\sqrt{3}), \qquad B(-2), \qquad C(1 - i\sqrt{3}). $$
On rappelle que $|1 + i\sqrt{3}| = 2$ et que $1 + i\sqrt{3} = 2e^{i\frac{\pi}{3}}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le centre et le rayon du cercle circonscrit au triangle $ABC$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Centre $O$ et rayon $2$`,
            r`Centre $O$ et rayon $\sqrt{3}$`,
            r`Centre d'affixe $i$ et rayon $2$`,
            r`Centre $O$ et rayon $4$`,
          ],
          points: 1.5,
          solution: r`Calculons les modules des trois affixes :
$$ |a| = |1 + i\sqrt{3}| = \sqrt{1 + 3} = 2, \qquad |b| = |-2| = 2, \qquad |c| = |1 - i\sqrt{3}| = \sqrt{1 + 3} = 2. $$
Les trois points $A$, $B$, $C$ sont donc situés sur le cercle de centre $O$ et de rayon $2$. Montrons que le triangle est équilatéral :
$$ b - a = -3 - i\sqrt{3} \implies AB = \sqrt{9 + 3} = \sqrt{12} = 2\sqrt{3}, $$
$$ c - b = 3 - i\sqrt{3} \implies BC = \sqrt{9 + 3} = 2\sqrt{3}, $$
$$ a - c = 2i\sqrt{3} \implies CA = 2\sqrt{3}. $$
Le triangle $ABC$ est équilatéral. Son cercle circonscrit est l'unique cercle passant par $A$, $B$, $C$ : c'est donc le cercle de centre $O$ et de rayon $2$. La première proposition est exacte.`,
          skills: ["Cercle circonscrit", "Triangle équilatéral", "Module"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la longueur du côté du triangle $ABC$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(3) },
          points: 1.5,
          solution: r`D'après la question 1,
$$ b - a = -2 - (1 + i\sqrt{3}) = -3 - i\sqrt{3}, $$
donc
$$ AB = |-3 - i\sqrt{3}| = \sqrt{(-3)^2 + (-\sqrt{3})^2} = \sqrt{9 + 3} = \sqrt{12} = 2\sqrt{3}. $$
On vérifie de même que $BC = |c - b| = |3 - i\sqrt{3}| = 2\sqrt{3}$ et $CA = |a - c| = |2i\sqrt{3}| = 2\sqrt{3}$. Le côté du triangle équilatéral mesure donc $2\sqrt{3}$. On peut aussi le calculer à partir du rayon $R = 2$ du cercle circonscrit : le côté d'un triangle équilatéral inscrit dans un cercle de rayon $R$ vaut $R\sqrt{3}$, soit $2\sqrt{3}$.`,
          skills: ["Distance", "Triangle équilatéral", "Module"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 3 * Math.sqrt(3) },
          points: 2,
          solution: r`Le triangle $ABC$ est équilatéral de côté $s = 2\sqrt{3}$. L'aire d'un triangle équilatéral de côté $s$ vaut $\dfrac{\sqrt{3}}{4}s^2$, donc
$$ \mathcal{A}(ABC) = \dfrac{\sqrt{3}}{4} \times \big(2\sqrt{3}\big)^2 = \dfrac{\sqrt{3}}{4} \times 12 = 3\sqrt{3}. $$
On peut vérifier avec la formule $\mathcal{A} = \dfrac{abc}{4R}$ : ici $a = b = c = 2\sqrt{3}$ et $R = 2$, donc
$$ \mathcal{A}(ABC) = \dfrac{(2\sqrt{3})^3}{4 \times 2} = \dfrac{8 \times 3\sqrt{3}}{8} = 3\sqrt{3}. $$
L'aire exacte est bien $3\sqrt{3}$, soit environ $5{,}196$ unités d'aire.`,
          skills: ["Aire", "Triangle équilatéral", "Cercle circonscrit"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Construction d'un triangle équilatéral direct",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points $A(1)$ et $B(3)$. On souhaite construire le point $C$ tel que le triangle $ABC$ soit équilatéral direct, c'est-à-dire que $C$ soit l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$. On rappelle que
$$ e^{i\frac{\pi}{3}} = \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} = \dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}. $$`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer l'affixe $c$ du point $C$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$c = 2 + i\sqrt{3}$`,
            r`$c = 2 - i\sqrt{3}$`,
            r`$c = 4 + i\sqrt{3}$`,
            r`$c = 1 + i\sqrt{3}$`,
          ],
          points: 2,
          solution: r`Le point $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$ :
$$ c - a = e^{i\frac{\pi}{3}}(b - a). $$
Ici $a = 1$, $b = 3$, donc $b - a = 2$ et
$$ c - 1 = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 1 + i\sqrt{3}. $$
Ainsi
$$ c = 1 + 1 + i\sqrt{3} = 2 + i\sqrt{3}. $$
La première proposition est exacte. On peut vérifier que $ABC$ est équilatéral : $AB = |3 - 1| = 2$, $AC = |c - a| = |1 + i\sqrt{3}| = 2$ et $BC = |c - b| = |{-1} + i\sqrt{3}| = 2$. Comme de plus $\operatorname{Im}\left(\dfrac{c-a}{b-a}\right) = \operatorname{Im}\left(e^{i\frac{\pi}{3}}\right) = \dfrac{\sqrt{3}}{2} > 0$, le triangle est direct.`,
          skills: ["Rotation", "Triangle équilatéral", "Forme algébrique"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: Math.sqrt(3) },
          points: 1.5,
          solution: r`D'après la question 4, le triangle $ABC$ est équilatéral de côté $AB = |3 - 1| = 2$. Son aire vaut donc
$$ \mathcal{A}(ABC) = \dfrac{\sqrt{3}}{4} \times AB^2 = \dfrac{\sqrt{3}}{4} \times 2^2 = \sqrt{3}. $$
On peut aussi calculer la hauteur issue de $C$ : dans un triangle équilatéral de côté $2$, elle vaut $\sqrt{3}$ (c'est d'ailleurs la partie imaginaire de $c - a = 1 + i\sqrt{3}$), et $\mathcal{A} = \dfrac{2 \times \sqrt{3}}{2} = \sqrt{3}$.`,
          skills: ["Aire", "Triangle équilatéral", "Rotation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Donner la valeur exacte de la partie imaginaire de l'affixe $c$.`,
          answer: { type: "numeric", value: Math.sqrt(3) },
          points: 1.5,
          solution: r`D'après la question 4, $c = 2 + i\sqrt{3}$. Sa partie réelle est $2$ et sa partie imaginaire est
$$ \operatorname{Im}(c) = \sqrt{3}. $$
Géométriquement, cela signifie que le point $C$ est situé à une distance $\sqrt{3}$ de l'axe des abscisses ; comme $A$ et $B$ sont sur l'axe réel, $\sqrt{3}$ est exactement la hauteur du triangle équilatéral $ABC$ issue de $C$.`,
          skills: ["Forme algébrique", "Rotation", "Triangle équilatéral"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Similitude directe et image d'un cercle",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. Soit $f$ l'application qui, à tout point $M$ d'affixe $z$, associe le point $M'$ d'affixe
$$ z' = (1 - i)z + 2i. $$
On rappelle que l'écriture complexe d'une similitude directe de rapport $k > 0$, d'angle $\theta$ et de centre $\Omega(\omega)$ est
$$ z' - \omega = k\,e^{i\theta}(z - \omega). $$`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer la nature précise de $f$ et ses éléments caractéristiques.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Similitude directe de centre $\Omega(2)$, de rapport $\sqrt{2}$ et d'angle $-\dfrac{\pi}{4}$.`,
            r`Similitude directe de centre $\Omega(2)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Similitude directe de centre $\Omega(-2)$, de rapport $2$ et d'angle $-\dfrac{\pi}{4}$.`,
            r`Rotation de centre $\Omega(2)$ et d'angle $-\dfrac{\pi}{4}$.`,
          ],
          points: 2,
          solution: r`Ici $a = 1 - i$ et $b = 2i$. On a
$$ |a| = |1 - i| = \sqrt{1^2 + (-1)^2} = \sqrt{2}, \qquad a = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} - i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\,e^{-i\frac{\pi}{4}}. $$
L'application $f$ est donc une similitude directe de rapport $\sqrt{2}$ et d'angle $-\dfrac{\pi}{4}$. Cherchons son centre, point fixe d'affixe $\omega$ :
$$ \omega = (1 - i)\omega + 2i \iff \omega - \omega + i\omega = 2i \iff i\omega = 2i \iff \omega = 2. $$
Le centre est donc $\Omega(2)$. La première proposition est exacte (le rapport n'est pas $2$, le centre n'est pas $-2$ et une rotation aurait un rapport $1$).`,
          skills: ["Similitude directe", "Éléments caractéristiques", "Point fixe"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`On note $B'$ l'image par $f$ du point $B(i)$. Calculer la valeur exacte de $|b'|$, où $b'$ est l'affixe de $B'$.`,
          answer: { type: "numeric", value: Math.sqrt(10) },
          points: 1.5,
          solution: r`L'affixe de $B$ est $b = i$. Donc
$$ b' = (1 - i)i + 2i = i - i^2 + 2i = i + 1 + 2i = 1 + 3i. $$
Son module vaut
$$ |b'| = |1 + 3i| = \sqrt{1^2 + 3^2} = \sqrt{10}. $$
On peut vérifier la cohérence avec la similitude : $|b' - 2| = |1 + 3i - 2| = |-1 + 3i| = \sqrt{10}$ et $|b - 2| = |i - 2| = \sqrt{5}$, d'où $|b' - 2| = \sqrt{2}\,|b - 2| = \sqrt{2} \times \sqrt{5} = \sqrt{10}$, ce qui est bien le rapport $\sqrt{2}$ de $f$.`,
          skills: ["Similitude directe", "Image d'un point", "Module"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Soit $\Gamma$ le cercle de centre $\Omega(2)$ et de rayon $3$. Déterminer l'image de $\Gamma$ par $f$.`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`Le cercle de centre $\Omega(2)$ et de rayon $3$.`,
            r`Le cercle de centre $\Omega(2)$ et de rayon $6$.`,
            r`Le cercle de centre $\Omega(2)$ et de rayon $3\sqrt{2}$.`,
            r`Le cercle de centre $\Omega(4)$ et de rayon $3\sqrt{2}$.`,
          ],
          points: 1.5,
          solution: r`Comme $f$ a pour centre $\Omega(2)$, son écriture complexe se met sous la forme
$$ z' - 2 = (1 - i)(z - 2). $$
En prenant les modules, pour tout point $M$ d'affixe $z$ et son image $M'$ d'affixe $z'$ :
$$ |z' - 2| = |1 - i| \times |z - 2| = \sqrt{2}\,|z - 2|. $$
Un point $M$ appartient au cercle $\Gamma$ de centre $\Omega(2)$ et de rayon $3$ si et seulement si $|z - 2| = 3$, ce qui équivaut à $|z' - 2| = 3\sqrt{2}$. L'image de $\Gamma$ par $f$ est donc le cercle de centre $\Omega(2)$ et de rayon $3\sqrt{2}$. La troisième proposition est exacte : les autres sont fausses car elles proposent le rayon $3$ (le cercle de départ), le rayon $6$ ou le centre $4$.`,
          skills: ["Similitude directe", "Image d'un cercle", "Module"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Orthogonalité, alignement et cocyclicité",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(1 + i), \qquad B(2 - i). $$
On rappelle que :
- deux droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\dfrac{c - a}{b - a}$ est un imaginaire pur ;
- trois points $A$, $B$, $M$ sont alignés si et seulement si $\dfrac{m - a}{b - a}$ est réel ;
- quatre points d'affixes distinctes $a, b, c, d$ sont cocycliques ou alignés si et seulement si $\dfrac{(c-a)(d-b)}{(c-b)(d-a)}$ est réel.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Soit $C$ le point d'affixe réelle $x$ tel que les droites $(AB)$ et $(AC)$ soient perpendiculaires. Déterminer $x$.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`On a $b - a = (2 - i) - (1 + i) = 1 - 2i$ et $c - a = x - (1 + i) = (x - 1) - i$. Calculons le quotient :
$$ \dfrac{c - a}{b - a} = \dfrac{(x - 1) - i}{1 - 2i} = \dfrac{\big((x - 1) - i\big)(1 + 2i)}{(1 - 2i)(1 + 2i)} = \dfrac{(x - 1) + 2i(x - 1) - i - 2i^2}{1 + 4}. $$
Comme $-2i^2 = 2$, le numérateur vaut $\big((x - 1) + 2\big) + i\big(2(x - 1) - 1\big) = (x + 1) + i(2x - 3)$. Donc
$$ \dfrac{c - a}{b - a} = \dfrac{x + 1}{5} + i\,\dfrac{2x - 3}{5}. $$
Ce quotient est un imaginaire pur si et seulement si sa partie réelle est nulle, c'est-à-dire $x + 1 = 0$, soit $x = -1$. Ainsi $C(-1)$, et on vérifie alors $\dfrac{c-a}{b-a} = \dfrac{0 + i(-5)}{5} = -i$, bien imaginaire pur.`,
          skills: ["Orthogonalité", "Argument", "Quotient"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Avec $C(-1)$, parmi les points suivants, lequel appartient au cercle circonscrit au triangle $ABC$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$D(2)$`,
            r`$F(3i)$`,
            r`$G(2 + 2i)$`,
            r`$H(0)$`,
          ],
          points: 2,
          solution: r`Cherchons une équation du cercle $\mathcal{C}$ passant par $A(1 + i)$, $B(2 - i)$ et $C(-1)$. Un cercle a une équation de la forme $x^2 + y^2 + ux + vy + w = 0$. En reportant les coordonnées des trois points :
- pour $A(1\,;\,1)$ : $2 + u + v + w = 0$ ;
- pour $B(2\,;\,-1)$ : $5 + 2u - v + w = 0$ ;
- pour $C(-1\,;\,0)$ : $1 - u + w = 0$, soit $w = u - 1$.

En reportant $w = u - 1$ dans les deux premières équations : $1 + 2u + v = 0$ et $4 + 3u - v = 0$. En additionnant : $5 + 5u = 0$, donc $u = -1$, puis $v = 1$ et $w = -2$. Le cercle $\mathcal{C}$ a donc pour équation
$$ x^2 + y^2 - x + y - 2 = 0. $$
Testons les points proposés :
- $D(2\,;\,0)$ : $4 + 0 - 2 + 0 - 2 = 0$ : $D$ appartient à $\mathcal{C}$ ;
- $F(0\,;\,3)$ : $9 + 3 - 2 = 10 \neq 0$ ;
- $G(2\,;\,2)$ : $4 + 4 - 2 + 2 - 2 = 6 \neq 0$ ;
- $H(0\,;\,0)$ : $-2 \neq 0$.

Le seul point qui appartient au cercle circonscrit est donc $D(2)$. La première proposition est exacte.`,
          skills: ["Cocyclicité", "Cercle circonscrit", "Équation de cercle"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Déterminer la valeur exacte du rayon du cercle circonscrit au triangle $ABC$.`,
          answer: { type: "numeric", value: Math.sqrt(10) / 2 },
          points: 1.5,
          solution: r`À partir de l'équation $x^2 + y^2 - x + y - 2 = 0$ obtenue à la question 11, on reconnaît le centre $\Omega$ du cercle :
$$ \omega = \left(\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right), \quad \text{soit } \omega = \dfrac{1}{2} - \dfrac{1}{2}i. $$
En effet, $x^2 - x = \left(x - \frac{1}{2}\right)^2 - \frac{1}{4}$ et $y^2 + y = \left(y + \frac{1}{2}\right)^2 - \frac{1}{4}$, donc l'équation devient
$$ \left(x - \frac{1}{2}\right)^2 + \left(y + \frac{1}{2}\right)^2 = 2 + \frac{1}{4} + \frac{1}{4} = \frac{5}{2}. $$
Le rayon vaut donc $R = \sqrt{\dfrac{5}{2}} = \dfrac{\sqrt{10}}{2}$. On peut vérifier avec la distance $\Omega A$ :
$$ \Omega A = \left|(1 + i) - \left(\dfrac{1}{2} - \dfrac{1}{2}i\right)\right| = \left|\dfrac{1}{2} + \dfrac{3}{2}i\right| = \sqrt{\dfrac{1}{4} + \dfrac{9}{4}} = \sqrt{\dfrac{10}{4}} = \dfrac{\sqrt{10}}{2}. $$
Le rayon du cercle circonscrit est bien $\dfrac{\sqrt{10}}{2}$.`,
          skills: ["Cercle circonscrit", "Module", "Équation de cercle"],
        },
      ],
    },
  ],
};

export default exam;
