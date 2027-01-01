import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes n°4.
 * Problème de synthèse : réinvestissement de la géométrie complexe (cercle, rotation, module),
 * octogone régulier et sommes de longueurs, inéquation trigonométrique cos(2x) + cos(x) >= 0.
 */
const exam: Exam = {
  id: "llg-exp-complexes-trigonometrie-4",
  levelId: "expertes",
  chapterId: "exp-complexes-trigonometrie",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : trigonométrie et racines n-ièmes (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement de la géométrie complexe, octogone régulier et sommes de longueurs, inéquation trigonométrique. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Géométrie complexe",
    "Racines de l'unité",
    "Sommes de distances",
    "Inéquation trigonométrique",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : ensembles de points, module et rotation",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. On rappelle que si $M'$ est l'image du point $M$ d'affixe $z$ par la rotation de centre $A$ d'affixe $a$ et d'angle $\theta$, alors l'affixe $z'$ de $M'$ vérifie
$$ z' - a = e^{i\theta}(z - a). $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les propositions suivantes, laquelle décrit exactement l'ensemble des points $M$ d'affixe $z$ tels que $|z - 1 + i| = 2$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Le cercle de centre le point d'affixe $1 - i$ et de rayon $2$.`,
            r`Le cercle de centre le point d'affixe $1 + i$ et de rayon $2$.`,
            r`Le cercle de centre le point d'affixe $1 - i$ et de rayon $4$.`,
            r`La médiatrice du segment d'extrémités les points d'affixes $1$ et $-i$.`,
          ],
          points: 1.5,
          solution: r`Écrivons $|z - 1 + i| = |z - (1 - i)|$. Pour un point $M$ d'affixe $z$ et le point $\Omega$ d'affixe $\omega = 1 - i$, on a
$$ |z - (1 - i)| = |z - \omega| = \Omega M. $$
L'ensemble cherché est donc l'ensemble des points $M$ tels que $\Omega M = 2$, c'est-à-dire le cercle de centre $\Omega(1 - i)$ et de rayon $2$. La première proposition est exacte. Les deuxième et troisième propositions se trompent sur l'affixe du centre ou sur le rayon, et la quatrième décrit l'ensemble $|z - 1| = |z + i|$, qui est une droite et non un cercle.`,
          skills: ["Ensemble de points", "Module", "Cercle", "QCM"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On pose $z = \dfrac{3 + i}{1 - 2i}$. Calculer la valeur exacte de $|z|$.`,
          answer: { type: "numeric", value: Math.SQRT2 },
          points: 1.5,
          solution: r`On utilise la propriété multiplicative du module pour un quotient : pour $z_2 \neq 0$,
$$ \left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}. $$
Ici,
$$ |3 + i| = \sqrt{3^2 + 1^2} = \sqrt{10}, \qquad |1 - 2i| = \sqrt{1^2 + (-2)^2} = \sqrt{5}. $$
Donc
$$ |z| = \dfrac{\sqrt{10}}{\sqrt{5}} = \sqrt{\dfrac{10}{5}} = \sqrt{2}. $$
On peut vérifier en calculant la forme algébrique :
$$ z = \dfrac{(3+i)(1+2i)}{(1-2i)(1+2i)} = \dfrac{3 + 6i + i + 2i^2}{1 + 4} = \dfrac{1 + 7i}{5}, $$
et $\left|\dfrac{1+7i}{5}\right| = \dfrac{\sqrt{1 + 49}}{5} = \dfrac{\sqrt{50}}{5} = \dfrac{5\sqrt{2}}{5} = \sqrt{2}$.`,
          skills: ["Module", "Quotient", "Réinvestissement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $A$ le point d'affixe $1$ et $B$ le point d'affixe $2 + i$. On note $C$ l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$. Déterminer la partie réelle de l'affixe $c$ de $C$.`,
          answer: { type: "numeric", value: (3 - Math.sqrt(3)) / 2 },
          points: 2,
          solution: r`Par définition de la rotation, l'affixe $c$ de $C$ vérifie
$$ c - a = e^{i\frac{\pi}{3}}(b - a), $$
avec $a = 1$ et $b = 2 + i$, donc $b - a = 1 + i$. Or
$$ e^{i\frac{\pi}{3}} = \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} = \dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}. $$
Ainsi
$$ c = 1 + \left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right)(1 + i) = 1 + \dfrac{1}{2} + \dfrac{i}{2} + i\dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{3}}{2}. $$
En regroupant parties réelle et imaginaire :
$$ c = \left(1 + \dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\right) + i\left(\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\right) = \dfrac{3 - \sqrt{3}}{2} + i\,\dfrac{1 + \sqrt{3}}{2}. $$
La partie réelle de $c$ est donc $\operatorname{Re}(c) = \dfrac{3 - \sqrt{3}}{2}$, soit environ $0{,}634$. On peut contrôler que $AC = AB = |1+i| = \sqrt{2}$.`,
          skills: ["Rotation", "Forme algébrique", "Exponentielle imaginaire", "Réinvestissement"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`Pour tout $z \in \mathbb{C}$, $|z|^2 = z\,\overline{z}$.`,
            r`Pour tout $z \in \mathbb{C}$, $z$ est réel si et seulement si $z = \overline{z}$.`,
            r`Pour tout $z \in \mathbb{C}$, $z$ est imaginaire pur si et seulement si $z + \overline{z} = 0$.`,
            r`Pour tous $z, z' \in \mathbb{C}$, $|z + z'| = |z| + |z'|$.`,
            r`Pour tout $z \in \mathbb{C}^*$, $\dfrac{1}{z} = -\dfrac{\overline{z}}{|z|^2}$.`,
          ],
          points: 1.5,
          solution: r`Si $z = x + iy$ avec $x, y \in \mathbb{R}$, alors $\overline{z} = x - iy$ et
$$ z\,\overline{z} = (x+iy)(x-iy) = x^2 + y^2 = |z|^2. $$
La proposition A est vraie. De plus, $z = \overline{z} \iff x + iy = x - iy \iff 2iy = 0 \iff y = 0 \iff z \in \mathbb{R}$. La proposition B est vraie. Ensuite,
$$ z + \overline{z} = 2x = 0 \iff x = 0 \iff z \text{ est imaginaire pur}, $$
donc la proposition C est vraie. Pour la proposition D, prenons $z = 1$ et $z' = -1$ : $|z + z'| = 0$ alors que $|z| + |z'| = 2$, donc D est fausse (l'inégalité triangulaire donne seulement $|z+z'| \leqslant |z| + |z'|$). Enfin, pour $z \neq 0$,
$$ z \times \dfrac{\overline{z}}{|z|^2} = \dfrac{z\overline{z}}{|z|^2} = \dfrac{|z|^2}{|z|^2} = 1, $$
donc $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$ (et non $-\dfrac{\overline{z}}{|z|^2}$) : la proposition E est fausse. Les propositions vraies sont A, B et C.`,
          skills: ["Forme algébrique", "Conjugué", "Module", "Multi"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Octogone régulier : longueurs, produit et sommes",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. Pour $k \in \{0\,;\,1\,;\,\dots\,;\,7\}$, on note $P_k$ le point d'affixe
$$ z_k = e^{ik\frac{\pi}{4}}. $$
Les huit points $P_0, P_1, \dots, P_7$ sont les sommets d'un octogone régulier inscrit dans le cercle trigonométrique. Pour $k \in \{1\,;\,\dots\,;\,7\}$, on pose
$$ d_k = |1 - z_k| = P_0P_k. $$
On rappelle que $z_0 + z_1 + \cdots + z_7 = 0$ et que, pour tous complexes $u$ et $v$, $|u+v|^2 = |u|^2 + |v|^2 + 2\operatorname{Re}(u\overline{v})$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer la valeur exacte de $d_1^2 = |1 - z_1|^2$.`,
          answer: { type: "numeric", value: 2 - Math.SQRT2 },
          points: 1.5,
          solution: r`On a $z_1 = e^{i\frac{\pi}{4}} = \dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}$. Donc
$$ 1 - z_1 = \left(1 - \dfrac{\sqrt{2}}{2}\right) - i\dfrac{\sqrt{2}}{2}. $$
Calculons le carré du module :
$$ d_1^2 = \left(1 - \dfrac{\sqrt{2}}{2}\right)^2 + \left(-\dfrac{\sqrt{2}}{2}\right)^2 = 1 - \sqrt{2} + \dfrac{2}{4} + \dfrac{2}{4} = 1 - \sqrt{2} + 1 = 2 - \sqrt{2}. $$
On pouvait aussi utiliser $|1 - e^{i\theta}|^2 = (1 - e^{i\theta})(1 - e^{-i\theta}) = 2 - 2\cos\theta$ avec $\theta = \dfrac{\pi}{4}$, ce qui redonne $2 - \sqrt{2}$. La valeur exacte est donc $d_1^2 = 2 - \sqrt{2} \approx 0{,}586$.`,
          skills: ["Module", "Racines de l'unité", "Distances"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les propositions suivantes, laquelle donne la valeur exacte du produit $d_1 \times d_3$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$d_1 \times d_3 = \sqrt{2}$`,
            r`$d_1 \times d_3 = 2$`,
            r`$d_1 \times d_3 = 2 - \sqrt{2}$`,
            r`$d_1 \times d_3 = 1$`,
          ],
          points: 1.5,
          solution: r`Comme $z_3 = e^{i\frac{3\pi}{4}} = -\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}$, on a de même
$$ d_3^2 = \left(1 + \dfrac{\sqrt{2}}{2}\right)^2 + \left(-\dfrac{\sqrt{2}}{2}\right)^2 = 1 + \sqrt{2} + \dfrac{1}{2} + \dfrac{1}{2} = 2 + \sqrt{2}. $$
Les nombres $d_1$ et $d_3$ sont positifs, donc
$$ (d_1 d_3)^2 = d_1^2\,d_3^2 = (2 - \sqrt{2})(2 + \sqrt{2}) = 2^2 - (\sqrt{2})^2 = 4 - 2 = 2. $$
Ainsi $d_1 d_3 = \sqrt{2}$. La première proposition est exacte. Interprétation géométrique : $P_0P_1P_2P_3$ est un trapèze inscrit dans le cercle unité et l'on retrouve $\sqrt{2}$ par la puissance de $P_0$.`,
          skills: ["Distances", "Identités remarquables", "Racines de l'unité", "QCM"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Déterminer la valeur exacte du produit $d_1 d_2 d_3 d_4 d_5 d_6 d_7$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Remarquons que $z_k = \left(e^{i\frac{\pi}{4}}\right)^k = \omega^k$ avec $\omega = e^{i\frac{\pi}{4}}$. Les nombres $1, \omega, \omega^2, \dots, \omega^7$ sont les huit racines huitièmes de l'unité, c'est-à-dire les racines du polynôme $x^8 - 1$. On a donc la factorisation
$$ x^8 - 1 = \prod_{k=0}^{7}\left(x - \omega^k\right), $$
et, en divisant par $x - 1 = x - z_0$,
$$ x^7 + x^6 + \cdots + x + 1 = \prod_{k=1}^{7}\left(x - z_k\right). $$
En évaluant en $x = 1$ (aucun $z_k$ pour $k \geqslant 1$ n'est égal à $1$), on obtient
$$ 1 + 1 + \cdots + 1 = 8 = \prod_{k=1}^{7}\left(1 - z_k\right). $$
En passant aux modules et en utilisant $|u_1u_2| = |u_1||u_2|$ :
$$ d_1 d_2 d_3 d_4 d_5 d_6 d_7 = \prod_{k=1}^{7}|1 - z_k| = \left|\prod_{k=1}^{7}(1 - z_k)\right| = |8| = 8. $$
Le produit vaut donc $8$.`,
          skills: ["Racines de l'unité", "Factorisation", "Produit", "Module"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Calculer la somme $S = \displaystyle\sum_{0 \leqslant j < k \leqslant 7} |z_k - z_j|^2$ de tous les carrés de longueurs des segments joignant deux sommets de l'octogone.`,
          answer: { type: "numeric", value: 64, tolerance: 0 },
          points: 2,
          solution: r`Pour tous $j$ et $k$, $|z_k - z_j|^2 = |z_k|^2 + |z_j|^2 - 2\operatorname{Re}(z_k\overline{z_j}) = 2 - 2\operatorname{Re}(z_k\overline{z_j})$, car $|z_k| = |z_j| = 1$. Sommons sur les paires $j < k$ :
$$ S = 2\binom{8}{2} - 2\operatorname{Re}\!\left(\sum_{0 \leqslant j < k \leqslant 7} z_k\overline{z_j}\right) = 56 - 2\operatorname{Re}\!\left(\sum_{j<k} z_k\overline{z_j}\right). $$
Or
$$ \left|\sum_{k=0}^{7} z_k\right|^2 = \sum_{k=0}^{7}|z_k|^2 + 2\operatorname{Re}\!\left(\sum_{j<k} z_k\overline{z_j}\right). $$
Comme $\sum_{k=0}^{7} z_k = 0$ et $|z_k|^2 = 1$, on obtient $0 = 8 + 2\operatorname{Re}\!\left(\sum_{j<k} z_k\overline{z_j}\right)$, donc $2\operatorname{Re}\!\left(\sum_{j<k} z_k\overline{z_j}\right) = -8$. Ainsi
$$ S = 56 - (-8) = 64. $$
Plus généralement, pour $n$ points formant les racines $n$-ièmes de l'unité, la somme des carrés de toutes les distances vaut $n^2$ ; ici $n = 8$ et $n^2 = 64$.`,
          skills: ["Sommes de distances", "Racines de l'unité", "Module", "Calcul algébrique"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer la valeur exacte du produit
$$ Q = \cos\dfrac{\pi}{8}\,\cos\dfrac{3\pi}{8}\,\cos\dfrac{5\pi}{8}\,\cos\dfrac{7\pi}{8}. $$`,
          answer: { type: "numeric", value: 0.125, tolerance: 0 },
          points: 1.5,
          solution: r`On a $\cos\dfrac{5\pi}{8} = \cos\left(\pi - \dfrac{3\pi}{8}\right) = -\cos\dfrac{3\pi}{8}$ et $\cos\dfrac{7\pi}{8} = \cos\left(\pi - \dfrac{\pi}{8}\right) = -\cos\dfrac{\pi}{8}$. Les deux signes moins s'éliminent :
$$ Q = \left(\cos\dfrac{\pi}{8}\,\cos\dfrac{3\pi}{8}\right)^2. $$
Or, d'après la formule $\cos a\cos b = \dfrac{1}{2}\big(\cos(a+b) + \cos(a-b)\big)$,
$$ \cos\dfrac{\pi}{8}\,\cos\dfrac{3\pi}{8} = \dfrac{1}{2}\left(\cos\dfrac{\pi}{2} + \cos\left(-\dfrac{\pi}{4}\right)\right) = \dfrac{1}{2}\left(0 + \dfrac{\sqrt{2}}{2}\right) = \dfrac{\sqrt{2}}{4}. $$
Donc
$$ Q = \left(\dfrac{\sqrt{2}}{4}\right)^2 = \dfrac{2}{16} = \dfrac{1}{8} = 0{,}125. $$
La valeur exacte du produit est donc $\dfrac{1}{8}$.`,
          skills: ["Trigonométrie", "Produits de cosinus", "Racines de l'unité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Inéquation trigonométrique et changement de variable",
      statement: r`Pour tout réel $x$, on pose
$$ h(x) = \cos(2x) + \cos(x). $$
On rappelle que pour tout réel $x$, $\cos(2x) = 2\cos^2 x - 1$, et que sur $[0\,;\,2\pi]$, l'inéquation $\cos x \geqslant \dfrac{1}{2}$ a pour ensemble de solutions $\left[0\,;\,\dfrac{\pi}{3}\right] \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right]$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les propositions suivantes, laquelle donne l'ensemble des solutions dans $[0\,;\,2\pi]$ de l'inéquation $h(x) \geqslant 0$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\left[0\,;\,\dfrac{\pi}{3}\right] \cup \{\pi\} \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right]$`,
            r`$\left[0\,;\,\dfrac{\pi}{3}\right] \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right]$`,
            r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`,
            r`$\{\pi\} \cup \left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`,
          ],
          points: 1.5,
          solution: r`Remplaçons $\cos(2x)$ par $2\cos^2 x - 1$ :
$$ h(x) = 2\cos^2 x + \cos x - 1. $$
Posons $t = \cos x$. Le trinôme $2t^2 + t - 1$ a pour discriminant $\Delta = 1^2 - 4 \times 2 \times (-1) = 9$, donc pour racines $t = \dfrac{-1 + 3}{4} = \dfrac{1}{2}$ et $t = \dfrac{-1 - 3}{4} = -1$. Il se factorise en
$$ 2t^2 + t - 1 = (2t - 1)(t + 1), \qquad \text{donc} \qquad h(x) = (2\cos x - 1)(\cos x + 1). $$
Pour tout réel $x$, $\cos x + 1 \geqslant 0$, avec égalité si et seulement si $\cos x = -1$, c'est-à-dire $x = \pi$ dans $[0\,;\,2\pi]$. Distinguons deux cas :
- si $x = \pi$, alors $h(\pi) = 0 \geqslant 0$, donc $\pi$ est solution ;
- si $x \neq \pi$, alors $\cos x + 1 > 0$ et $h(x) \geqslant 0 \iff 2\cos x - 1 \geqslant 0 \iff \cos x \geqslant \dfrac{1}{2}$, ce qui équivaut à $x \in \left[0\,;\,\dfrac{\pi}{3}\right] \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right]$.

L'ensemble des solutions est donc $\left[0\,;\,\dfrac{\pi}{3}\right] \cup \{\pi\} \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right]$ : la première proposition est exacte.`,
          skills: ["Inéquation trigonométrique", "Factorisation", "Changement de variable", "QCM"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer la longueur totale (en radians) des intervalles formant l'ensemble des solutions de $h(x) \geqslant 0$ dans $[0\,;\,2\pi]$.`,
          answer: { type: "numeric", value: (2 * Math.PI) / 3 },
          points: 2,
          solution: r`D'après la question précédente, l'ensemble des solutions dans $[0\,;\,2\pi]$ est
$$ \mathcal{S} = \left[0\,;\,\dfrac{\pi}{3}\right] \cup \{\pi\} \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right]. $$
Le point isolé $\{\pi\}$ est de longueur nulle. Les deux intervalles ont chacun pour longueur
$$ \dfrac{\pi}{3} - 0 = \dfrac{\pi}{3} \qquad \text{et} \qquad 2\pi - \dfrac{5\pi}{3} = \dfrac{\pi}{3}. $$
La longueur totale vaut donc
$$ \dfrac{\pi}{3} + \dfrac{\pi}{3} = \dfrac{2\pi}{3}. $$
La valeur exacte demandée est $\dfrac{2\pi}{3}$, soit environ $2{,}094$ radians. On remarque que cette longueur est exactement le tiers de la période $2\pi$ de la fonction $h$.`,
          skills: ["Inéquation trigonométrique", "Longueur", "Ensemble de solutions"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Exprimer $h(x)$ en fonction de $\cos x$ (sous forme développée).`,
          answer: { type: "expression", expected: "2*cos(x)^2+cos(x)-1" },
          points: 2,
          solution: r`Pour tout réel $x$, la formule de duplication donne $\cos(2x) = 2\cos^2 x - 1$. En remplaçant dans l'expression de $h(x)$ :
$$ h(x) = \cos(2x) + \cos x = \left(2\cos^2 x - 1\right) + \cos x = 2\cos^2 x + \cos x - 1. $$
On peut vérifier la cohérence avec la forme factorisée obtenue à la question 10 : en posant $t = \cos x$,
$$ (2t - 1)(t + 1) = 2t^2 + 2t - t - 1 = 2t^2 + t - 1, $$
ce qui redonne bien $2\cos^2 x + \cos x - 1$. Par exemple, en $x = 0$ : $h(0) = \cos 0 + \cos 0 = 2$ et $2\cos^2 0 + \cos 0 - 1 = 2 + 1 - 1 = 2$.`,
          skills: ["Formule de duplication", "Expression littérale", "Trigonométrie"],
        },
      ],
    },
  ],
};

export default exam;
