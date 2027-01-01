import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan n°5.
 * Défi grand lycée : composition de deux similitudes directes, construction de deux
 * triangles équilatéraux sur un segment, orthogonalité par le produit scalaire complexe,
 * rotation d'angle 2π/3 et triangle équilatéral inscrit dans le cercle unité.
 */
const exam: Exam = {
  id: "llg-exp-complexes-geometrie-5",
  levelId: "expertes",
  chapterId: "exp-complexes-geometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan (Expertes) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : composition de similitudes directes, losange formé de deux triangles équilatéraux, orthogonalité et produit scalaire complexe, triangle équilatéral construit par rotation d'angle 2π/3. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Similitude directe",
    "Triangle équilatéral",
    "Rotation",
    "Défi",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Composition de deux similitudes directes",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les applications $f$ et $g$ qui, à tout point $M$ d'affixe $z$, associent respectivement les points $M_1$ et $M_2$ d'affixes
$$ f(z) = (1 + i)z + 1, \qquad g(z) = (1 - i)z + i. $$
On rappelle que la composée $f \circ g$ est définie par $(f \circ g)(z) = f\big(g(z)\big)$ et que toute application de la forme $z \mapsto az + b$ avec $a \neq 0$ est une similitude directe de rapport $|a|$ et d'angle $\arg(a)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la nature précise de $f$ et ses éléments caractéristiques.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Similitude directe de centre $\Omega(1)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Similitude directe de centre $\Omega(i)$, de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Similitude directe de centre $\Omega(i)$, de rapport $2$ et d'angle $\dfrac{\pi}{4}$.`,
            r`Rotation de centre $\Omega(i)$ et d'angle $\dfrac{\pi}{4}$.`,
          ],
          points: 1.5,
          solution: r`Ici $a = 1 + i$ et $b = 1$. On a $|a| = |1 + i| = \sqrt{2}$ et
$$ a = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}\right) = \sqrt{2}\,e^{i\frac{\pi}{4}}. $$
L'application $f$ est donc une similitude directe de rapport $\sqrt{2}$ et d'angle $\dfrac{\pi}{4}$.
Cherchons son centre, point fixe d'affixe $\omega$ :
$$ \omega = (1 + i)\omega + 1 \iff \omega - \omega - i\omega = 1 \iff -i\omega = 1 \iff \omega = \dfrac{1}{-i} = i. $$
Le centre est donc $\Omega(i)$. Comme le rapport $\sqrt{2}$ est différent de $1$, ce n'est pas une rotation. La deuxième proposition est exacte : la première donne le mauvais centre, la troisième le mauvais rapport, la quatrième le mauvais rapport.`,
          skills: ["Similitude directe", "Éléments caractéristiques", "Point fixe"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la nature précise de la composée $f \circ g$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Homothétie de centre $\Omega(-i)$ et de rapport $2$.`,
            r`Homothétie de centre $\Omega(i)$ et de rapport $2$.`,
            r`Similitude directe de centre $\Omega(-i)$, de rapport $2$ et d'angle $\dfrac{\pi}{2}$.`,
            r`Translation de vecteur d'affixe $i$.`,
          ],
          points: 2,
          solution: r`Calculons l'écriture complexe de $f \circ g$. Pour tout $z \in \mathbb{C}$ :
$$ (f \circ g)(z) = f\big(g(z)\big) = (1 + i)\big((1 - i)z + i\big) + 1 = (1 + i)(1 - i)z + i(1 + i) + 1. $$
Or $(1 + i)(1 - i) = 1 - i^2 = 2$ et $i(1 + i) = i + i^2 = i - 1$. Donc
$$ (f \circ g)(z) = 2z + (i - 1) + 1 = 2z + i. $$
L'application $f \circ g$ est donc de la forme $z \mapsto az + b$ avec $a = 2$ et $b = i$. Comme $a = 2$ est un réel strictement positif, c'est une homothétie de rapport $2$ (angle $0$). Son centre est son point fixe d'affixe $\omega$ :
$$ \omega = 2\omega + i \iff -\omega = i \iff \omega = -i. $$
La composée $f \circ g$ est donc l'homothétie de centre $\Omega(-i)$ et de rapport $2$. La première proposition est exacte.`,
          skills: ["Composition", "Homothétie", "Similitude directe"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur exacte de $|(f \circ g)(1)|$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question 2, $(f \circ g)(z) = 2z + i$. Pour $z = 1$ :
$$ (f \circ g)(1) = 2 \times 1 + i = 2 + i. $$
Son module vaut
$$ |(f \circ g)(1)| = |2 + i| = \sqrt{2^2 + 1^2} = \sqrt{5}. $$
On peut vérifier en passant par les étapes : $g(1) = (1-i) + i = 1$, puis $f(1) = (1+i) \times 1 + 1 = 2 + i$, de module $\sqrt{5}$.`,
          skills: ["Composition", "Module", "Forme algébrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Deux triangles équilatéraux sur un même segment",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(1 + i), \qquad B(3 + i). $$
On note $C$ l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$, et $D$ l'image de $B$ par la rotation de centre $A$ et d'angle $-\dfrac{\pi}{3}$. On rappelle que
$$ e^{i\frac{\pi}{3}} = \dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}, \qquad e^{-i\frac{\pi}{3}} = \dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}. $$`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer l'affixe $c$ du point $C$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$c = 2 + i(1 + \sqrt{3})$`,
            r`$c = 2 + i(\sqrt{3} - 1)$`,
            r`$c = 2 + i\sqrt{3}$`,
            r`$c = 3 + i\sqrt{3}$`,
          ],
          points: 1.5,
          solution: r`Le point $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$ :
$$ c - a = e^{i\frac{\pi}{3}}(b - a). $$
Or $a = 1 + i$, $b = 3 + i$, donc $b - a = 2$. Ainsi
$$ c - a = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 1 + i\sqrt{3}, $$
d'où
$$ c = (1 + i) + (1 + i\sqrt{3}) = 2 + i(1 + \sqrt{3}). $$
La première proposition est exacte. On peut vérifier que le triangle $ABC$ est équilatéral direct : $AB = 2$ et $AC = |c - a| = |1 + i\sqrt{3}| = 2$.`,
          skills: ["Rotation", "Forme algébrique", "Triangle équilatéral"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la valeur exacte de la longueur $CD$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(3) },
          points: 1.5,
          solution: r`De façon analogue à la question 4, $D$ est l'image de $B$ par la rotation de centre $A$ et d'angle $-\dfrac{\pi}{3}$, donc
$$ d - a = 2\left(\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right) = 1 - i\sqrt{3}, $$
d'où
$$ d = (1 + i) + (1 - i\sqrt{3}) = 2 + i(1 - \sqrt{3}). $$
Ainsi
$$ c - d = \big(2 + i(1 + \sqrt{3})\big) - \big(2 + i(1 - \sqrt{3})\big) = 2i\sqrt{3}, $$
et
$$ CD = |c - d| = |2i\sqrt{3}| = 2\sqrt{3}. $$
Géométriquement, les points $C$ et $D$ ont la même abscisse $2$ et sont symétriques par rapport à la droite $(AB)$ (qui est horizontale d'ordonnée $1$) : la distance $CD$ vaut bien deux fois la hauteur d'un triangle équilatéral de côté $2$, soit $2\sqrt{3}$.`,
          skills: ["Rotation", "Distance", "Module"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer la nature précise du quadrilatère $ACBD$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Un carré de côté $2$.`,
            r`Un losange formé de deux triangles équilatéraux, avec un angle de $120^\circ$ en $A$.`,
            r`Un rectangle non carré.`,
            r`Un parallélogramme non losange.`,
          ],
          points: 1.5,
          solution: r`Calculons les côtés du quadrilatère $ACBD$ :
$$ AC = |c - a| = |1 + i\sqrt{3}| = 2, \qquad AD = |d - a| = |1 - i\sqrt{3}| = 2, $$
$$ BC = |c - b| = |{-1} + i\sqrt{3}| = 2, \qquad BD = |d - b| = |{-1} - i\sqrt{3}| = 2. $$
Les quatre côtés ont la même longueur $2$ : $ACBD$ est un losange. De plus, $AB = |b - a| = 2$, donc les triangles $ABC$ et $ABD$ sont équilatéraux de côté $2$ ; le losange $ACBD$ est la réunion de ces deux triangles. Enfin, l'angle $\widehat{CAD}$ vaut $60^\circ + 60^\circ = 120^\circ$, car $C$ et $D$ sont de part et d'autre de la droite $(AB)$. La deuxième proposition est exacte. Ce n'est pas un carré, ses angles mesurant $60^\circ$ et $120^\circ$.`,
          skills: ["Losange", "Triangle équilatéral", "Rotation"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer l'aire du quadrilatère $ACBD$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(3) },
          points: 2,
          solution: r`D'après la question 6, $ACBD$ est un losange réunion de deux triangles équilatéraux de côté $2$. Chaque triangle équilatéral de côté $2$ a pour aire
$$ \dfrac{\sqrt{3}}{4} \times 2^2 = \sqrt{3}. $$
L'aire du losange $ACBD$ vaut donc
$$ \mathcal{A}(ACBD) = 2\sqrt{3}. $$
On peut aussi utiliser ses diagonales : $AB = |b - a| = 2$ et $CD = |c - d| = 2\sqrt{3}$ (question 5) ; elles sont perpendiculaires (l'une est horizontale, l'autre verticale), donc
$$ \mathcal{A}(ACBD) = \dfrac{AB \times CD}{2} = \dfrac{2 \times 2\sqrt{3}}{2} = 2\sqrt{3}. $$
Les deux méthodes donnent le même résultat.`,
          skills: ["Aire", "Losange", "Diagonales"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Orthogonalité et produit scalaire complexe",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. À tout vecteur $\vec{v}$ d'affixe $z$, on associe sa norme $\|\vec{v}\| = |z|$. On rappelle que deux vecteurs d'affixes $z$ et $w$ (non nuls) sont orthogonaux si et seulement si
$$ \operatorname{Re}\big(z\,\overline{w}\big) = 0, $$
et que pour tous $z = x + iy$ et $w = x' + iy'$ (avec $x, y, x', y' \in \mathbb{R}$), $\operatorname{Re}(z\overline{w}) = xx' + yy'$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer le réel $x$ tel que le vecteur d'affixe $x + i$ soit orthogonal au vecteur d'affixe $1 - 2i$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Posons $z = x + i$ et $w = 1 - 2i$. Alors $\overline{w} = 1 + 2i$, donc
$$ z\,\overline{w} = (x + i)(1 + 2i) = x + 2ix + i + 2i^2 = (x - 2) + i(2x + 1). $$
Ainsi $\operatorname{Re}(z\overline{w}) = x - 2$. La condition d'orthogonalité est donc
$$ x - 2 = 0 \iff x = 2. $$
Vérification : pour $x = 2$, $z = 2 + i$ et $w = 1 - 2i$ ; le produit scalaire vaut $2 \times 1 + 1 \times (-2) = 0$. Le réel cherché est $x = 2$.`,
          skills: ["Orthogonalité", "Produit scalaire complexe", "Conjugué"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Soit $z$ un nombre complexe non nul et $M$ le point d'affixe $z$. On note $M'$ le point d'affixe $iz$. Quelle est la nature du triangle $OMM'$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Rectangle isocèle en $O$.`,
            r`Rectangle isocèle en $M$.`,
            r`Équilatéral.`,
            r`Isocèle en $M'$ mais non rectangle.`,
          ],
          points: 1.5,
          solution: r`On a $OM = |z|$ et $OM' = |iz| = |i| \times |z| = |z|$, donc $OM = OM'$ : le triangle $OMM'$ est isocèle en $O$.
De plus, $M'$ est l'image de $M$ par la rotation de centre $O$ et d'angle $\dfrac{\pi}{2}$, puisque $iz = e^{i\frac{\pi}{2}}z$. Ainsi l'angle géométrique $\widehat{MOM'}$ mesure $\dfrac{\pi}{2}$ (soit $90^\circ$) : le triangle $OMM'$ est rectangle en $O$.
Il est donc rectangle isocèle en $O$. On peut aussi le vérifier par le théorème de Pythagore : $MM' = |iz - z| = |z|\,|i - 1| = |z|\sqrt{2}$, donc $MM'^2 = 2|z|^2 = OM^2 + OM'^2$. La première proposition est exacte.`,
          skills: ["Rotation", "Module", "Triangle remarquable"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`On considère les points $A(1 + i)$, $B(2 - i)$ et $C$ d'affixe $iy$ avec $y \in \mathbb{R}$. Déterminer le réel $y$ tel que le triangle $ABC$ soit rectangle en $A$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`Le triangle $ABC$ est rectangle en $A$ si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont orthogonaux. Leurs affixes sont
$$ b - a = (2 - i) - (1 + i) = 1 - 2i, \qquad c - a = iy - (1 + i) = -1 + i(y - 1). $$
La condition d'orthogonalité est $\operatorname{Re}\big((c - a)\overline{(b - a)}\big) = 0$. Or $\overline{b - a} = 1 + 2i$, donc
$$ (c - a)\overline{(b - a)} = \big(-1 + i(y - 1)\big)(1 + 2i) = -1 - 2i + i(y - 1) + 2i^2(y - 1). $$
Comme $2i^2(y - 1) = -2(y - 1)$, la partie réelle vaut
$$ -1 - 2(y - 1) = -1 - 2y + 2 = 1 - 2y. $$
Ainsi $1 - 2y = 0 \iff y = \dfrac{1}{2}$. Vérification : pour $y = \dfrac{1}{2}$, $c - a = -1 - \dfrac{1}{2}i$ et le produit scalaire vaut $(-1) \times 1 + \left(-\dfrac{1}{2}\right) \times (-2) = -1 + 1 = 0$. Le réel cherché est $y = \dfrac{1}{2} = 0{,}5$.`,
          skills: ["Orthogonalité", "Produit scalaire complexe", "Triangle rectangle"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Rotation d'angle 2π/3 et triangle équilatéral inscrit",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On pose
$$ j = -\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}. $$
On rappelle que $j = e^{i\frac{2\pi}{3}}$, de sorte que la multiplication par $j$ correspond à la rotation de centre $O$ et d'angle $\dfrac{2\pi}{3}$.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Calculer $j^3$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1,
          solution: r`Commençons par calculer $j^2$ :
$$ j^2 = \left(-\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right)^2 = \dfrac{1}{4} - \dfrac{3}{4} - i\dfrac{\sqrt{3}}{2} = -\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}. $$
Puis
$$ j^3 = j^2 \times j = \left(-\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right)\left(-\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = \left(-\dfrac{1}{2}\right)^2 + \left(\dfrac{\sqrt{3}}{2}\right)^2 = \dfrac{1}{4} + \dfrac{3}{4} = 1. $$
On peut aussi écrire $j^3 = \left(e^{i\frac{2\pi}{3}}\right)^3 = e^{2i\pi} = 1$. Ainsi $j^3 = 1$.`,
          skills: ["Puissance", "Forme algébrique", "Rotation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Soit $z$ un nombre complexe non nul. Quelle est la nature du triangle dont les sommets ont pour affixes $z$, $jz$ et $j^2z$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Un triangle équilatéral de centre $O$.`,
            r`Un triangle rectangle isocèle en $O$.`,
            r`Un triangle équilatéral de centre le point d'affixe $z$.`,
            r`Un triangle aplati.`,
          ],
          points: 1.5,
          solution: r`Notons $P(z)$, $Q(jz)$ et $R(j^2z)$ les trois points. La multiplication par $j$ est la rotation de centre $O$ et d'angle $\dfrac{2\pi}{3}$ :
$$ Q = r(O, \tfrac{2\pi}{3})(P) \qquad \text{et} \qquad R = r(O, \tfrac{2\pi}{3})(Q), $$
puisque $j^2 z = j(jz)$ et que $j^3z = z$ ramène $R$ sur $P$. Ainsi la rotation de centre $O$ et d'angle $\dfrac{2\pi}{3}$ permute cycliquement les trois sommets $P$, $Q$, $R$.
Par conséquent $OP = OQ = OR = |z|$ : les trois points sont sur le cercle de centre $O$ et de rayon $|z|$. De plus,
$$ \arg\dfrac{q}{p} = \arg(j) \equiv \dfrac{2\pi}{3} \pmod{2\pi}, \qquad \arg\dfrac{r}{q} = \arg(j) \equiv \dfrac{2\pi}{3} \pmod{2\pi}, $$
donc les angles au centre $\left(\overrightarrow{OP}, \overrightarrow{OQ}\right)$ et $\left(\overrightarrow{OQ}, \overrightarrow{OR}\right)$ mesurent tous deux $\dfrac{2\pi}{3}$ : les trois points $P$, $Q$, $R$ partagent le cercle en trois arcs égaux, donc $PQ = QR = RP$. Le triangle $PQR$ est équilatéral et son centre est $O$. La première proposition est exacte ; les autres sont fausses (le triangle n'est pas rectangle et n'est pas aplati puisque $z \neq 0$).`,
          skills: ["Rotation", "Triangle équilatéral", "Racines de l'unité"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`On considère les points $A(1)$, $B(j)$ et $C(j^2)$. Calculer la valeur exacte de l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 3 * Math.sqrt(3) / 4 },
          points: 1.5,
          solution: r`D'après la question 12 appliquée avec $z = 1$, le triangle $ABC$ est équilatéral de centre $O$ et inscrit dans le cercle unité (de rayon $1$). Calculons son côté, par exemple
$$ AB = |j - 1| = \left|-\dfrac{3}{2} + i\dfrac{\sqrt{3}}{2}\right| = \sqrt{\dfrac{9}{4} + \dfrac{3}{4}} = \sqrt{\dfrac{12}{4}} = \sqrt{3}. $$
L'aire d'un triangle équilatéral de côté $\sqrt{3}$ vaut
$$ \mathcal{A}(ABC) = \dfrac{\sqrt{3}}{4} \times \big(\sqrt{3}\big)^2 = \dfrac{\sqrt{3}}{4} \times 3 = \dfrac{3\sqrt{3}}{4}. $$
On peut aussi vérifier avec la formule $\mathcal{A} = \dfrac{abc}{4R}$ : ici $abc = (\sqrt{3})^3 = 3\sqrt{3}$ et $R = 1$, donc $\mathcal{A} = \dfrac{3\sqrt{3}}{4}$. L'aire exacte est bien $\dfrac{3\sqrt{3}}{4}$, soit environ $1{,}299$ unité d'aire.`,
          skills: ["Triangle équilatéral", "Aire", "Racines de l'unité"],
        },
      ],
    },
  ],
};

export default exam;
