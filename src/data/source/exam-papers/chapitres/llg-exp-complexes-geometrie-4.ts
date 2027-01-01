import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan n°4.
 * Problème de synthèse : ensemble défini par |z² - z| = |z - 1| (réinvestissement
 * de la forme algébrique et du module), losange formé de deux triangles équilatéraux,
 * étude du quotient (z - i)/(z + 1) et lieux géométriques (cercle, médiatrice, droite).
 */
const exam: Exam = {
  id: "llg-exp-complexes-geometrie-4",
  levelId: "expertes",
  chapterId: "exp-complexes-geometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : géométrie du plan (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : ensemble défini par une égalité de modules en réinvestissement du calcul algébrique, losange formé de deux triangles équilatéraux, étude du quotient (z - i)/(z + 1) et lieux géométriques associés. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Ensemble de points",
    "Triangle équilatéral",
    "Quotient",
    "Synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un ensemble défini par une égalité de modules",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère le point $A(1)$ et, pour tout nombre complexe $z$, le nombre
$$ f(z) = z^2 - z. $$
On note $\mathcal{E}$ l'ensemble des points $M$ d'affixe $z$ tels que
$$ |z^2 - z| = |z - 1|. $$
On rappelle que pour tous nombres complexes $u$ et $v$, $|uv| = |u| \times |v|$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte de $|f(2i)|$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(5) },
          points: 1.5,
          solution: r`Calculons $f(2i)$ en utilisant $(2i)^2 = -4$ :
$$ f(2i) = (2i)^2 - 2i = -4 - 2i. $$
Son module vaut
$$ |f(2i)| = |-4 - 2i| = \sqrt{(-4)^2 + (-2)^2} = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5}. $$
On peut aussi utiliser la factorisation $f(z) = z(z - 1)$ :
$$ |f(2i)| = |2i| \times |2i - 1| = 2 \times \sqrt{(-1)^2 + 2^2} = 2\sqrt{5}. $$
Les deux calculs donnent le même résultat.`,
          skills: ["Module", "Forme algébrique", "Réinvestissement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'ensemble $\mathcal{E}$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Le cercle de centre $O$ et de rayon $1$.`,
            r`Le cercle de centre $O$ et de rayon $1$ privé du point $A(1)$.`,
            r`La droite d'équation $x = 1$ tout entière.`,
            r`Le disque de centre $O$ et de rayon $1$.`,
          ],
          points: 2,
          solution: r`Remarquons que $f(z) = z^2 - z = z(z - 1)$. Par multiplicativité du module,
$$ |z^2 - z| = |z(z - 1)| = |z| \times |z - 1|. $$
L'égalité définissant $\mathcal{E}$ s'écrit donc
$$ |z| \times |z - 1| = |z - 1| \iff |z - 1|\big(|z| - 1\big) = 0. $$
Un produit de réels est nul si et seulement si l'un de ses facteurs est nul :
- soit $|z - 1| = 0$, c'est-à-dire $z = 1$ : le point $A(1)$ appartient à $\mathcal{E}$ ;
- soit $|z| - 1 = 0$, c'est-à-dire $|z| = 1$ : le point $M$ appartient au cercle $\mathcal{C}$ de centre $O$ et de rayon $1$.

Ainsi $\mathcal{E} = \mathcal{C} \cup \{A\}$. Or $A(1)$ vérifie $|1| = 1$, donc $A$ appartient déjà à $\mathcal{C}$. Par conséquent $\mathcal{E} = \mathcal{C}$ : l'ensemble $\mathcal{E}$ est exactement le cercle de centre $O$ et de rayon $1$. La première proposition est exacte. Les autres sont fausses : $A(1)$ appartient bien à $\mathcal{E}$ (donc $\mathcal{C} \setminus \{A\}$ ne convient pas), la droite $x = 1$ contient par exemple $1 + i$ qui n'est pas sur le cercle unité, et le disque contient par exemple $\tfrac{1}{2}$ qui ne vérifie pas $|z| = 1$.`,
          skills: ["Module", "Ensemble de points", "Cercle", "Factorisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le point $M$ de $\mathcal{E}$ tel que $z + \overline{z} = 1$ et $\operatorname{Im}(z) > 0$, puis donner la valeur exacte de $\operatorname{Im}(z)$.`,
          answer: { type: "numeric", value: Math.sqrt(3) / 2 },
          points: 1.5,
          solution: r`Soit $z = x + iy$ avec $x, y \in \mathbb{R}$. La condition $z + \overline{z} = 1$ s'écrit $2x = 1$, soit $x = \dfrac{1}{2}$.
D'après la question 2, le point $M$ appartient au cercle de centre $O$ et de rayon $1$, donc $|z| = 1$, c'est-à-dire
$$ x^2 + y^2 = 1. $$
En remplaçant $x$ par $\dfrac{1}{2}$ :
$$ \dfrac{1}{4} + y^2 = 1 \iff y^2 = \dfrac{3}{4} \iff y = \pm\dfrac{\sqrt{3}}{2}. $$
La condition $\operatorname{Im}(z) > 0$ sélectionne $y = \dfrac{\sqrt{3}}{2}$. Le point cherché a donc pour affixe $z = \dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$, et
$$ \operatorname{Im}(z) = \dfrac{\sqrt{3}}{2}. $$
On vérifie que $|z|^2 = \dfrac{1}{4} + \dfrac{3}{4} = 1$ : ce point est bien sur le cercle unité.`,
          skills: ["Ensemble de points", "Module", "Conjugué"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$, exprimer $|(x + i)^2 - (x + i)|^2$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^4-2*x^3+3*x^2-2*x+2", variable: "x" },
          points: 1.5,
          solution: r`Posons $z = x + i$ avec $x \in \mathbb{R}$. Alors $z - 1 = (x - 1) + i$ et, par factorisation,
$$ |z^2 - z|^2 = |z|^2 \times |z - 1|^2. $$
Or
$$ |z|^2 = |x + i|^2 = x^2 + 1, \qquad |z - 1|^2 = |(x - 1) + i|^2 = (x - 1)^2 + 1 = x^2 - 2x + 2. $$
Donc
$$ |(x + i)^2 - (x + i)|^2 = (x^2 + 1)(x^2 - 2x + 2). $$
En développant :
$$ (x^2 + 1)(x^2 - 2x + 2) = x^4 - 2x^3 + 2x^2 + x^2 - 2x + 2 = x^4 - 2x^3 + 3x^2 - 2x + 2. $$
On peut vérifier pour $x = 0$ : la formule donne $2$, et directement $|(i)^2 - i|^2 = |-1 - i|^2 = 2$.`,
          skills: ["Module", "Calcul littéral", "Expression algébrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Losange formé de deux triangles équilatéraux",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(2), \qquad B(1 + i\sqrt{3}), \qquad C(3 + i\sqrt{3}). $$
On rappelle que $1 + i\sqrt{3} = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 2e^{i\frac{\pi}{3}}$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer la nature précise du quadrilatère $OACB$.`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`Un carré.`,
            r`Un rectangle non carré.`,
            r`Un losange formé de deux triangles équilatéraux $OAB$ et $ABC$.`,
            r`Un parallélogramme non losange.`,
          ],
          points: 1.5,
          solution: r`Calculons les affixes des vecteurs :
$$ c - a = (3 + i\sqrt{3}) - 2 = 1 + i\sqrt{3} = b - o, \qquad c - b = (3 + i\sqrt{3}) - (1 + i\sqrt{3}) = 2 = a - o. $$
Ainsi $\overrightarrow{OC} = \overrightarrow{OB} + \overrightarrow{OA}$ : le quadrilatère $OACB$ est un parallélogramme. De plus,
$$ OA = |2| = 2, \qquad OB = |1 + i\sqrt{3}| = \sqrt{1 + 3} = 2, $$
donc $OA = OB$ : ce parallélogramme est un losange.
Enfin, $AB = |b - a| = |{-1} + i\sqrt{3}| = \sqrt{1 + 3} = 2 = OA = OB$, donc le triangle $OAB$ est équilatéral. Le triangle $ABC$ lui est symétrique par rapport au milieu de $[AB]$ (car $OACB$ est un parallélogramme) : il est donc aussi équilatéral de côté $2$. Le quadrilatère est un losange formé de deux triangles équilatéraux : la troisième proposition est exacte. Ce n'est pas un carré car ses angles ne sont pas droits (par exemple l'angle en $O$ mesure $60^\circ$).`,
          skills: ["Plan complexe", "Triangle équilatéral", "Losange"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer l'aire du quadrilatère $OACB$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(3) },
          points: 1.5,
          solution: r`D'après la question 5, le quadrilatère $OACB$ est la réunion de deux triangles équilatéraux $OAB$ et $ABC$ de côté $2$. L'aire d'un triangle équilatéral de côté $s$ vaut $\dfrac{\sqrt{3}}{4}s^2$, donc
$$ \mathcal{A}(OACB) = 2 \times \dfrac{\sqrt{3}}{4} \times 2^2 = 2\sqrt{3}. $$
On peut vérifier avec les diagonales d'un losange : les diagonales sont $[OC]$ et $[AB]$, de longueurs
$$ OC = |3 + i\sqrt{3}| = \sqrt{9 + 3} = \sqrt{12} = 2\sqrt{3}, \qquad AB = |b - a| = 2. $$
L'aire du losange vaut donc $\dfrac{OC \times AB}{2} = \dfrac{2\sqrt{3} \times 2}{2} = 2\sqrt{3}$.`,
          skills: ["Aire", "Losange", "Triangle équilatéral"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer la mesure en radians de l'angle orienté $\left(\overrightarrow{OA}, \overrightarrow{OC}\right)$.`,
          answer: { type: "numeric", value: Math.PI / 6 },
          points: 2,
          solution: r`L'angle orienté $\left(\overrightarrow{OA}, \overrightarrow{OC}\right)$ est un argument de $\dfrac{c}{a}$. Or
$$ \dfrac{c}{a} = \dfrac{3 + i\sqrt{3}}{2}. $$
Le module de ce quotient vaut
$$ \left|\dfrac{3 + i\sqrt{3}}{2}\right| = \dfrac{\sqrt{9 + 3}}{2} = \dfrac{2\sqrt{3}}{2} = \sqrt{3}, $$
et sa forme algébrique s'écrit
$$ \dfrac{c}{a} = \sqrt{3}\left(\dfrac{3}{2\sqrt{3}} + i\dfrac{\sqrt{3}}{2\sqrt{3}}\right) = \sqrt{3}\left(\dfrac{\sqrt{3}}{2} + i\dfrac{1}{2}\right). $$
On reconnaît $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$, donc $\dfrac{c}{a} = \sqrt{3}\,e^{i\frac{\pi}{6}}$. Ainsi
$$ \left(\overrightarrow{OA}, \overrightarrow{OC}\right) \equiv \dfrac{\pi}{6} \pmod{2\pi}. $$
Géométriquement, $\overrightarrow{OC}$ est la diagonale du losange et bissecte l'angle en $O$ de $60^\circ$ : l'angle avec $\overrightarrow{OA}$ mesure bien $30^\circ$, soit $\dfrac{\pi}{6}$ radians.`,
          skills: ["Angle orienté", "Argument", "Losange"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Quelle rotation transforme le point $B$ en le point $A$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La rotation de centre $O$ et d'angle $-\dfrac{\pi}{3}$.`,
            r`La rotation de centre $O$ et d'angle $\dfrac{\pi}{3}$.`,
            r`La rotation de centre $A$ et d'angle $-\dfrac{\pi}{3}$.`,
            r`La rotation de centre $B$ et d'angle $\dfrac{\pi}{3}$.`,
          ],
          points: 1.5,
          solution: r`Le point $A$ est l'image de $B$ par la rotation de centre $O$ et d'angle $\theta$ si et seulement si
$$ a - 0 = e^{i\theta}(b - 0), \qquad \text{c'est-à-dire} \qquad e^{i\theta} = \dfrac{a}{b}. $$
Or $a = 2 = 2e^{i\times 0}$ et $b = 2e^{i\frac{\pi}{3}}$, donc
$$ \dfrac{a}{b} = \dfrac{2}{2e^{i\frac{\pi}{3}}} = e^{-i\frac{\pi}{3}}. $$
Ainsi $a = e^{-i\frac{\pi}{3}} b$ : $A$ est l'image de $B$ par la rotation de centre $O$ et d'angle $-\dfrac{\pi}{3}$. C'est cohérent avec le fait que $OAB$ est équilatéral direct : l'angle $\left(\overrightarrow{OB}, \overrightarrow{OA}\right)$ mesure $-\dfrac{\pi}{3}$. La première proposition est exacte.`,
          skills: ["Rotation", "Argument", "Forme exponentielle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Étude du quotient (z - i)/(z + 1) et lieux géométriques",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(i) \qquad \text{et} \qquad B(-1). $$
À tout point $M$ d'affixe $z \neq -1$, on associe le nombre complexe
$$ Z(z) = \dfrac{z - i}{z + 1}. $$
On rappelle que :
- $|Z(z)| = \dfrac{MA}{MB}$ ;
- $\arg Z(z) \equiv \left(\overrightarrow{BM}, \overrightarrow{AM}\right) \pmod{2\pi}$ lorsque $M \neq A$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $z = 1$, calculer $Z(1)$ et donner la valeur exacte de $|Z(1)|$.`,
          answer: { type: "numeric", value: Math.sqrt(2) / 2 },
          points: 1.5,
          solution: r`Pour $z = 1$ :
$$ Z(1) = \dfrac{1 - i}{1 + 1} = \dfrac{1 - i}{2} = \dfrac{1}{2} - \dfrac{1}{2}i. $$
Son module vaut
$$ |Z(1)| = \sqrt{\left(\dfrac{1}{2}\right)^2 + \left(-\dfrac{1}{2}\right)^2} = \sqrt{\dfrac{1}{4} + \dfrac{1}{4}} = \sqrt{\dfrac{1}{2}} = \dfrac{\sqrt{2}}{2}. $$
On peut vérifier géométriquement : $M(1)$, $A(i)$, $B(-1)$, donc $MA = |1 - i| = \sqrt{2}$ et $MB = |1 - (-1)| = 2$, d'où $\dfrac{MA}{MB} = \dfrac{\sqrt{2}}{2}$.`,
          skills: ["Quotient", "Module", "Distance"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Caractériser l'ensemble des points $M$ d'affixe $z \neq -1$ tels que $Z(z)$ soit réel.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La droite $(AB)$ privée de $B$.`,
            r`Le cercle de diamètre $[AB]$ privé de $B$.`,
            r`La médiatrice du segment $[AB]$.`,
            r`Le cercle de centre $O$ et de rayon $1$, privé de $B$.`,
          ],
          points: 2,
          solution: r`Soit $M$ un point d'affixe $z \neq -1$ (donc $M \neq B$). Le nombre $z - i$ est l'affixe du vecteur $\overrightarrow{AM}$ et $z + 1 = z - (-1)$ celle du vecteur $\overrightarrow{BM}$. Par conséquent $Z(z)$ est le quotient de ces deux affixes, et
$$ \arg Z(z) \equiv \left(\overrightarrow{BM}, \overrightarrow{AM}\right) \pmod{2\pi}. $$
Le nombre $Z(z)$ est réel si et seulement si son argument est congru à $0$ ou $\pi$ modulo $2\pi$, c'est-à-dire si et seulement si les vecteurs $\overrightarrow{BM}$ et $\overrightarrow{AM}$ sont colinéaires. Cela équivaut à l'alignement des points $A$, $B$ et $M$.
Comme $z \neq -1$, le point $B$ est exclu. L'ensemble cherché est donc la droite $(AB)$ privée de $B$ : la première proposition est exacte. Les autres décrivent respectivement le cercle de diamètre $[AB]$ (qui correspond à $Z$ imaginaire pur), la médiatrice de $[AB]$ (qui correspond à $|Z| = 1$) et un cercle sans rapport.`,
          skills: ["Quotient", "Alignement", "Argument", "Ensemble de points"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Caractériser l'ensemble des points $M$ d'affixe $z \neq -1$ tels que $Z(z)$ soit imaginaire pur.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`La droite $(AB)$ privée de $B$.`,
            r`Le cercle de diamètre $[AB]$ privé de $B$.`,
            r`La médiatrice du segment $[AB]$.`,
            r`Le cercle de centre $A$ et de rayon $AB$, privé de $B$.`,
          ],
          points: 2,
          solution: r`Soit $M$ d'affixe $z \neq -1$. Le nombre $Z(z)$ est imaginaire pur si et seulement si sa partie réelle est nulle, ce qui équivaut à $\arg Z(z) \equiv \dfrac{\pi}{2}$ ou $-\dfrac{\pi}{2} \pmod{2\pi}$, ou encore $Z(z) = 0$ (cas $M = A$).
Or $\arg Z(z) \equiv \left(\overrightarrow{BM}, \overrightarrow{AM}\right) \pmod{2\pi}$. La condition signifie donc que les droites $(BM)$ et $(AM)$ sont perpendiculaires : $\left(\overrightarrow{BM}, \overrightarrow{AM}\right) \equiv \pm\dfrac{\pi}{2} \pmod{2\pi}$. D'après le théorème de l'angle inscrit (ou la caractérisation du cercle de diamètre), l'ensemble des points $M$ tels que $(MA) \perp (MB)$ est le cercle de diamètre $[AB]$. Le point $A$ lui-même convient (puisque $Z(i) = 0$) et le point $B$ est exclu car $z \neq -1$. L'ensemble cherché est donc le cercle de diamètre $[AB]$ privé de $B$ : la deuxième proposition est exacte.
Vérification algébrique : écrivons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors
$$ Z(z) = \dfrac{(z - i)(\overline{z} + 1)}{|z + 1|^2} = \dfrac{|z|^2 + z - i\overline{z} - i}{|z + 1|^2}. $$
La partie réelle du numérateur est $|z|^2 + \operatorname{Re}(z - i\overline{z}) = x^2 + y^2 + x - y$, car $-i\overline{z} = -i(x - iy) = -y - ix$. Ainsi $Z(z)$ est imaginaire pur si et seulement si
$$ x^2 + y^2 + x - y = 0 \iff \left(x + \dfrac{1}{2}\right)^2 + \left(y - \dfrac{1}{2}\right)^2 = \dfrac{1}{2}, $$
ce qui est bien l'équation du cercle de centre le milieu de $[AB]$ (d'affixe $\tfrac{1}{2}(i - 1)$) et de rayon $\dfrac{\sqrt{2}}{2} = \dfrac{AB}{2}$.`,
          skills: ["Quotient", "Orthogonalité", "Cercle", "Ensemble de points"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Caractériser l'ensemble des points $M$ d'affixe $z \neq -1$ tels que $|Z(z)| = 1$.`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`Le cercle de diamètre $[AB]$ privé de $B$.`,
            r`La droite $(AB)$ privée de $B$.`,
            r`La médiatrice du segment $[AB]$.`,
            r`Le cercle de centre $O$ et de rayon $1$.`,
          ],
          points: 1.5,
          solution: r`Pour $z \neq -1$, on a $|Z(z)| = \dfrac{|z - i|}{|z + 1|} = \dfrac{MA}{MB}$. La condition $|Z(z)| = 1$ équivaut donc à
$$ MA = MB, $$
c'est-à-dire au fait que $M$ est équidistant de $A$ et de $B$. L'ensemble cherché est donc la médiatrice du segment $[AB]$. Le point $B$ n'appartient pas à cette médiatrice (car $BA \neq BB$), la condition $z \neq -1$ n'enlève donc aucun point.
On peut le vérifier par le calcul : $A(i)$ et $B(-1)$, donc $[AB]$ a pour milieu le point d'affixe $\dfrac{i - 1}{2}$ et pour vecteur directeur $b - a = -1 - i$. La médiatrice passe par ce milieu et est perpendiculaire à $(AB)$ : son équation est $y = -x$ (elle passe par $O$ puisque $OA = OB = 1$). La troisième proposition est exacte.`,
          skills: ["Quotient", "Module", "Médiatrice", "Ensemble de points"],
        },
      ],
    },
  ],
};

export default exam;
