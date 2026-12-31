import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Maths expertes n°1.
 * Quatre exercices : nombres complexes (quotient, module, argument, puissance),
 * complexes et géométrie (triangle équilatéral, rotation), arithmétique
 * (système de congruences, restes chinois, puissance) et matrices
 * (calcul, diagonalisation, suites récurrentes).
 */
export const grandExp1: Exam = {
  id: "grand-exp-1",
  levelId: "expertes",
  title: "Devoir type LLG / Henry-IV — Maths expertes n°1",
  kind: "grand",
  durationMin: 180,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) : nombres complexes, géométrie complexe, arithmétique et matrices. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Nombres complexes",
    "Géométrie complexe",
    "Arithmétique",
    "Matrices",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Nombres complexes : quotient, module et puissances",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère le nombre complexe
$$ z = \dfrac{\sqrt{3} + i}{1 - i}. $$
On rappelle que pour tout réel $\theta$, $e^{i\theta} = \cos\theta + i\sin\theta$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la forme algébrique de $z$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\dfrac{\sqrt{3}-1}{2} + i\,\dfrac{\sqrt{3}+1}{2}$`,
            r`$\dfrac{\sqrt{3}+1}{2} + i\,\dfrac{\sqrt{3}-1}{2}$`,
            r`$\dfrac{\sqrt{3}-1}{2} - i\,\dfrac{\sqrt{3}+1}{2}$`,
            r`$\sqrt{3} - 1 + i(\sqrt{3} + 1)$`,
          ],
          points: 1,
          solution: r`On multiplie le numérateur et le dénominateur par le conjugué $1 + i$ de $1 - i$ :
$$ z = \dfrac{(\sqrt{3}+i)(1+i)}{(1-i)(1+i)} = \dfrac{\sqrt{3} + i\sqrt{3} + i + i^2}{1^2 + 1^2} = \dfrac{(\sqrt{3}-1) + i(\sqrt{3}+1)}{2}. $$
Ainsi
$$ z = \dfrac{\sqrt{3}-1}{2} + i\,\dfrac{\sqrt{3}+1}{2}. $$
La partie réelle de $z$ vaut $\dfrac{\sqrt{3}-1}{2}$ et sa partie imaginaire vaut $\dfrac{\sqrt{3}+1}{2}$. Seule la première proposition correspond à cette forme algébrique.`,
          skills: ["Nombres complexes", "Forme algébrique", "Quotient"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le module $|z|$ de $z$. On donnera sa valeur exacte.`,
          answer: { type: "numeric", value: Math.SQRT2 },
          points: 1,
          solution: r`On utilise la propriété $\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$ pour $z_2 \neq 0$ :
$$ |z| = \dfrac{|\sqrt{3}+i|}{|1-i|}. $$
Or
$$ |\sqrt{3}+i| = \sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{3+1} = \sqrt{4} = 2 $$
et
$$ |1-i| = \sqrt{1^2 + (-1)^2} = \sqrt{2}. $$
Donc
$$ |z| = \dfrac{2}{\sqrt{2}} = \sqrt{2}. $$
On peut vérifier ce résultat sur la forme algébrique obtenue à la question précédente :
$$ |z|^2 = \left(\dfrac{\sqrt{3}-1}{2}\right)^2 + \left(\dfrac{\sqrt{3}+1}{2}\right)^2 = \dfrac{(4 - 2\sqrt{3}) + (4 + 2\sqrt{3})}{4} = \dfrac{8}{4} = 2, $$
d'où $|z| = \sqrt{2}$. Le module de $z$ est donc $|z| = \sqrt{2}$.`,
          skills: ["Nombres complexes", "Module", "Quotient"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer un argument de $z$, puis justifier que $z = \sqrt{2}\,e^{i\frac{5\pi}{12}}$. En déduire la valeur exacte de $z^{12}$.`,
          answer: { type: "numeric", value: -64, tolerance: 0 },
          points: 1.5,
          solution: r`Écrivons séparément le numérateur et le dénominateur sous forme exponentielle.
- Le nombre $\sqrt{3}+i$ a pour module $2$ et pour argument $\dfrac{\pi}{6}$, car $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$. Donc $\sqrt{3}+i = 2e^{i\frac{\pi}{6}}$.
- Le nombre $1-i$ a pour module $\sqrt{2}$ et pour argument $-\dfrac{\pi}{4}$, car $\cos\left(-\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}$ et $\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}$. Donc $1-i = \sqrt{2}\,e^{-i\frac{\pi}{4}}$.

On en déduit, en utilisant les règles de division des nombres complexes écrits sous forme exponentielle,
$$ z = \dfrac{2e^{i\frac{\pi}{6}}}{\sqrt{2}\,e^{-i\frac{\pi}{4}}} = \sqrt{2}\,e^{i\left(\frac{\pi}{6} + \frac{\pi}{4}\right)} = \sqrt{2}\,e^{i\frac{5\pi}{12}}, $$
car $\dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{2\pi}{12} + \dfrac{3\pi}{12} = \dfrac{5\pi}{12}$. Un argument de $z$ est donc $\dfrac{5\pi}{12}$ (modulo $2\pi$).

Élevons maintenant à la puissance $12$ :
$$ z^{12} = (\sqrt{2})^{12}\left(e^{i\frac{5\pi}{12}}\right)^{12} = 2^6\,e^{i\,5\pi} = 64 \times (-1) = -64, $$
car $(\sqrt{2})^2 = 2$ donc $(\sqrt{2})^{12} = 2^6 = 64$, et $e^{i5\pi} = e^{i\pi} = -1$. Ainsi $z^{12} = -64$.`,
          skills: ["Nombres complexes", "Argument", "Forme exponentielle", "Puissance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$, on pose $w = x + i\sqrt{3}$. Exprimer la partie réelle de $w^3$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^3-9x" },
          points: 1.5,
          solution: r`On développe $w^3$ avec la formule du binôme de Newton, en utilisant $i^2 = -1$ et $i^3 = -i$ :
$$ w^3 = x^3 + 3x^2(i\sqrt{3}) + 3x(i\sqrt{3})^2 + (i\sqrt{3})^3. $$
Or $(i\sqrt{3})^2 = i^2 \times 3 = -3$ et $(i\sqrt{3})^3 = -3i\sqrt{3}$. Donc
$$ w^3 = x^3 + 3i\sqrt{3}\,x^2 - 9x - 3i\sqrt{3} = (x^3 - 9x) + 3i\sqrt{3}(x^2 - 1). $$
La partie imaginaire de $w^3$ est $3\sqrt{3}(x^2 - 1)$ et sa partie réelle est
$$ \operatorname{Re}(w^3) = x^3 - 9x. $$
Ainsi, pour tout réel $x$, la partie réelle de $w^3$ est $x^3 - 9x$.`,
          skills: ["Nombres complexes", "Binôme de Newton", "Partie réelle"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Complexes et géométrie : triangle équilatéral",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O; \vec{u}, \vec{v})$. On considère les points
$$ A(1+i), \qquad B(1+\sqrt{3}+2i), \qquad C(1+3i). $$
On rappelle que si $M'$ est l'image du point $M$ d'affixe $z$ par la rotation de centre $A$ d'affixe $a$ et d'angle $\theta$, alors l'affixe $z'$ de $M'$ vérifie $z' - a = e^{i\theta}(z - a)$. On rappelle également que le triangle $ABC$ est orienté dans le sens direct lorsque $\operatorname{Im}\left(\dfrac{c-a}{b-a}\right) > 0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$. Que peut-on alors affirmer sur le triangle $ABC$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$ABC$ est équilatéral et le triangle est orienté dans le sens direct.`,
            r`$ABC$ est équilatéral et le triangle est orienté dans le sens indirect.`,
            r`$ABC$ est isocèle en $A$ mais n'est pas équilatéral.`,
            r`$ABC$ est rectangle isocèle en $A$.`,
          ],
          points: 1.25,
          solution: r`Calculons le rapport $\dfrac{c-a}{b-a}$ :
$$ c - a = (1+3i) - (1+i) = 2i, \qquad b - a = (1+\sqrt{3}+2i) - (1+i) = \sqrt{3} + i. $$
Donc
$$ \dfrac{c-a}{b-a} = \dfrac{2i}{\sqrt{3}+i} = \dfrac{2i(\sqrt{3}-i)}{(\sqrt{3}+i)(\sqrt{3}-i)} = \dfrac{2\sqrt{3}\,i - 2i^2}{3 + 1} = \dfrac{2 + 2i\sqrt{3}}{4} = \dfrac{1}{2} + i\,\dfrac{\sqrt{3}}{2}. $$
On reconnaît $e^{i\frac{\pi}{3}} = \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} = \dfrac{1}{2} + i\,\dfrac{\sqrt{3}}{2}$. Ainsi
$$ c - a = e^{i\frac{\pi}{3}}(b-a), $$
ce qui signifie exactement que $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$.

Une rotation conserve les longueurs, donc $AC = AB$. De plus, l'angle géométrique $\widehat{BAC}$ mesure $\dfrac{\pi}{3} = 60^\circ$. Le triangle $ABC$ est donc isocèle en $A$ et possède un angle de $60^\circ$ : il est équilatéral. Enfin, $\operatorname{Im}\left(\dfrac{c-a}{b-a}\right) = \dfrac{\sqrt{3}}{2} > 0$, donc le triangle $ABC$ est orienté dans le sens direct. Seule la première proposition est exacte.`,
          skills: ["Nombres complexes", "Rotation", "Triangle équilatéral"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On note $D$ l'image de $B$ par la rotation de centre $A$ et d'angle $-\dfrac{\pi}{3}$, et $d$ son affixe. Montrer que $d$ est un nombre réel et déterminer sa valeur exacte.`,
          answer: { type: "numeric", value: 1 + Math.sqrt(3) },
          points: 1.25,
          solution: r`L'image de $B$ par la rotation de centre $A$ et d'angle $-\dfrac{\pi}{3}$ a pour affixe
$$ d = a + e^{-i\frac{\pi}{3}}(b-a), \qquad \text{avec } a = 1+i \text{ et } b-a = \sqrt{3}+i. $$
Or $e^{-i\frac{\pi}{3}} = \cos\left(-\dfrac{\pi}{3}\right) + i\sin\left(-\dfrac{\pi}{3}\right) = \dfrac{1}{2} - i\,\dfrac{\sqrt{3}}{2}$. Ainsi
$$ e^{-i\frac{\pi}{3}}(b-a) = \left(\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right)(\sqrt{3}+i) = \dfrac{\sqrt{3}}{2} + \dfrac{i}{2} - \dfrac{3i}{2} - i^2\dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{3}}{2} - i = \sqrt{3} - i. $$
On en déduit
$$ d = (1+i) + (\sqrt{3} - i) = 1 + \sqrt{3}. $$
La partie imaginaire de $d$ est nulle, donc $d$ est un nombre réel : le point $D$ appartient à l'axe des abscisses. Sa valeur exacte est $d = 1 + \sqrt{3}$, soit environ $2{,}732$.`,
          skills: ["Nombres complexes", "Rotation", "Géométrie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la longueur $AB$, puis, en utilisant le résultat de la question 1, déterminer la valeur exacte de l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: Math.sqrt(3) },
          points: 1.25,
          solution: r`On a $b - a = \sqrt{3} + i$, donc
$$ AB = |b-a| = \sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{3+1} = 2. $$
D'après la question 1, le triangle $ABC$ est équilatéral : son côté mesure donc $AB = 2$. On peut le vérifier directement :
$$ AC = |c-a| = |2i| = 2, \qquad BC = |c-b| = |(1+3i)-(1+\sqrt{3}+2i)| = |-\sqrt{3}+i| = \sqrt{3+1} = 2. $$
L'aire d'un triangle équilatéral de côté $s$ vaut $\dfrac{\sqrt{3}}{4}\,s^2$. Ici $s = 2$, donc
$$ \mathcal{A}(ABC) = \dfrac{\sqrt{3}}{4} \times 2^2 = \sqrt{3}. $$
L'aire exacte du triangle $ABC$ est donc $\sqrt{3}$, soit environ $1{,}732$ unités d'aire.`,
          skills: ["Géométrie complexe", "Longueurs", "Aire"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $M$ un point du plan d'affixe $z = x + iy$, où $x$ et $y$ sont réels. En utilisant la condition d'alignement des points $A$, $B$ et $M$, exprimer $y$ en fonction de $x$ pour les points $M$ situés sur la droite $(AB)$.`,
          answer: { type: "expression", expected: "(x-1)/sqrt(3)+1" },
          points: 1.25,
          solution: r`Les points $A$ et $B$ ont pour affixes $a = 1+i$ et $b = 1+\sqrt{3}+2i$, donc
$$ b - a = \sqrt{3} + i \neq 0. $$
Un point $M$ d'affixe $z = x+iy$ appartient à la droite $(AB)$ si et seulement si les points $A$, $B$ et $M$ sont alignés, c'est-à-dire si et seulement si le quotient $\dfrac{z-a}{b-a}$ est un nombre réel. Or
$$ \dfrac{z-a}{b-a} = \dfrac{(x-1) + i(y-1)}{\sqrt{3}+i} = \dfrac{\big((x-1) + i(y-1)\big)(\sqrt{3}-i)}{(\sqrt{3}+i)(\sqrt{3}-i)} = \dfrac{\big((x-1) + i(y-1)\big)(\sqrt{3}-i)}{4}. $$
Développons le numérateur :
$$ \big((x-1) + i(y-1)\big)(\sqrt{3}-i) = \sqrt{3}(x-1) + (y-1) + i\big(\sqrt{3}(y-1) - (x-1)\big). $$
La partie imaginaire du quotient vaut donc $\dfrac{\sqrt{3}(y-1) - (x-1)}{4}$. Le quotient est réel si et seulement si cette partie imaginaire est nulle :
$$ \sqrt{3}(y-1) - (x-1) = 0 \iff y - 1 = \dfrac{x-1}{\sqrt{3}} \iff y = \dfrac{x-1}{\sqrt{3}} + 1. $$
On vérifie que cette droite passe par $A(1\,;\,1)$ et par $B(1+\sqrt{3}\,;\,2)$. Ainsi, pour les points de la droite $(AB)$,
$$ y = \dfrac{x-1}{\sqrt{3}} + 1 = \dfrac{x}{\sqrt{3}} + 1 - \dfrac{\sqrt{3}}{3}. $$`,
          skills: ["Nombres complexes", "Alignement", "Équation de droite"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Arithmétique : système de congruences et puissance",
      statement: r`On considère le système de congruences suivant, où $n$ désigne un entier relatif :
$$ (S) : \qquad \begin{cases} n \equiv 3 \pmod{5} \\ n \equiv 5 \pmod{7} \\ n \equiv 7 \pmod{9} \end{cases} $$
On rappelle que les entiers $5$, $7$ et $9$ sont deux à deux premiers entre eux.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le plus petit entier naturel non nul $n$ vérifiant les deux premières congruences : $n \equiv 3 \pmod{5}$ et $n \equiv 5 \pmod{7}$.`,
          answer: { type: "numeric", value: 33, tolerance: 0 },
          points: 1.25,
          solution: r`On résout par substitutions successives. La congruence $n \equiv 5 \pmod{7}$ signifie qu'il existe $k \in \mathbb{Z}$ tel que
$$ n = 5 + 7k. $$
Reportons dans la première congruence :
$$ 5 + 7k \equiv 3 \pmod{5} \iff 2k \equiv 3 \pmod{5}, $$
car $5 \equiv 0 \pmod{5}$ et $7 \equiv 2 \pmod{5}$. Comme $2 \times 3 = 6 \equiv 1 \pmod{5}$, l'entier $3$ est l'inverse de $2$ modulo $5$. En multipliant les deux membres par $3$ :
$$ k \equiv 3 \times 3 = 9 \equiv 4 \pmod{5}. $$
Il existe donc $t \in \mathbb{Z}$ tel que $k = 4 + 5t$, d'où
$$ n = 5 + 7(4 + 5t) = 5 + 28 + 35t = 33 + 35t. $$
Les entiers vérifiant les deux premières congruences sont donc exactement les entiers de la forme $33 + 35t$, avec $t \in \mathbb{Z}$. Le plus petit entier naturel non nul est obtenu pour $t = 0$ : c'est $n = 33$.
Vérification : $33 = 6 \times 5 + 3$, donc $33 \equiv 3 \pmod{5}$, et $33 = 4 \times 7 + 5$, donc $33 \equiv 5 \pmod{7}$.`,
          skills: ["Arithmétique", "Congruences", "Substitution"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant le résultat de la question 1 (ou en procédant par substitution), déterminer le plus petit entier naturel non nul $n$ solution du système $(S)$.`,
          answer: { type: "numeric", value: 313, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1, la condition « $n \equiv 3 \pmod{5}$ et $n \equiv 5 \pmod{7}$ » équivaut à $n \equiv 33 \pmod{35}$ : il existe $s \in \mathbb{Z}$ tel que
$$ n = 33 + 35s. $$
Reportons cette expression dans la troisième congruence du système $(S)$ :
$$ 33 + 35s \equiv 7 \pmod{9}. $$
Or $33 = 3 \times 9 + 6 \equiv 6 \pmod{9}$ et $35 = 3 \times 9 + 8 \equiv 8 \equiv -1 \pmod{9}$. Donc
$$ 6 - s \equiv 7 \pmod{9} \iff -s \equiv 1 \pmod{9} \iff s \equiv -1 \equiv 8 \pmod{9}. $$
Il existe donc $u \in \mathbb{Z}$ tel que $s = 8 + 9u$, et
$$ n = 33 + 35(8 + 9u) = 33 + 280 + 315u = 313 + 315u. $$
Les solutions de $(S)$ sont donc exactement les entiers $n \equiv 313 \pmod{315}$. Le plus petit entier naturel non nul solution est $n = 313$ (pour $u = 0$).
Vérification : $313 = 62 \times 5 + 3$, donc $313 \equiv 3 \pmod{5}$ ; $313 = 44 \times 7 + 5$, donc $313 \equiv 5 \pmod{7}$ ; $313 = 34 \times 9 + 7$, donc $313 \equiv 7 \pmod{9}$.
Comme $5$, $7$ et $9$ sont deux à deux premiers entre eux, le théorème des restes chinois confirme que le système admet une unique solution modulo $5 \times 7 \times 9 = 315$, à savoir $313$.`,
          skills: ["Arithmétique", "Congruences", "Théorème des restes chinois"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus grand entier naturel $n \leqslant 2026$ solution du système $(S)$.`,
          answer: { type: "numeric", value: 1888, tolerance: 0 },
          points: 1,
          solution: r`D'après la question 2, les solutions de $(S)$ sont les entiers $n = 313 + 315u$ avec $u \in \mathbb{Z}$. On cherche le plus grand d'entre eux vérifiant $n \leqslant 2026$. Pour $u \leqslant -1$, on a $n \leqslant 313 - 315 = -2 < 0$, donc les solutions naturelles correspondent à $u \geqslant 0$. La condition $n \leqslant 2026$ donne
$$ 313 + 315u \leqslant 2026 \iff 315u \leqslant 1713 \iff u \leqslant \dfrac{1713}{315}. $$
Or $1713 = 5 \times 315 + 138$, donc $\dfrac{1713}{315} = 5 + \dfrac{138}{315}$, d'où $u \leqslant 5$ puisque $u$ est entier. Le plus grand entier solution est donc obtenu pour $u = 5$ :
$$ n = 313 + 315 \times 5 = 313 + 1575 = 1888. $$
L'entier suivant serait $1888 + 315 = 2203 > 2026$. Le plus grand entier naturel $n \leqslant 2026$ solution de $(S)$ est donc $1888$.`,
          skills: ["Arithmétique", "Congruences", "Encadrement"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que tout entier $n$ solution de $(S)$ vérifie $n \equiv -2 \pmod{315}$. En déduire le reste de la division euclidienne de $n^{2026}$ par $315$.`,
          answer: { type: "numeric", value: 79, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 2, tout entier $n$ solution de $(S)$ vérifie $n \equiv 313 \pmod{315}$. Or $313 = 315 - 2$, donc
$$ n \equiv -2 \pmod{315}. $$
Élevons cette congruence à la puissance $2026$ : comme $2026$ est pair,
$$ n^{2026} \equiv (-2)^{2026} = 2^{2026} \pmod{315}. $$
Il reste à calculer $2^{2026}$ modulo $315$. Remarquons que
$$ 2^{12} = 4096 = 13 \times 315 + 1, $$
donc $2^{12} \equiv 1 \pmod{315}$. La division euclidienne de $2026$ par $12$ donne $2026 = 12 \times 168 + 10$. Ainsi
$$ 2^{2026} = \left(2^{12}\right)^{168} \times 2^{10} \equiv 1^{168} \times 2^{10} = 1024 \pmod{315}. $$
Enfin, $1024 = 3 \times 315 + 79$ avec $0 \leqslant 79 < 315$. Donc
$$ n^{2026} \equiv 79 \pmod{315}. $$
Le reste de la division euclidienne de $n^{2026}$ par $315$ est donc $79$, pour tout entier $n$ solution de $(S)$.`,
          skills: ["Arithmétique", "Congruences", "Puissances"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Matrices : diagonalisation et suites récurrentes",
      statement: r`On considère les matrices
$$ A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad D = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}. $$
On note $A^n$ la puissance $n$-ième de la matrice $A$ pour $n \in \mathbb{N}^*$, et $I$ la matrice identité d'ordre $2$. Pour une matrice $M$, on note $m_{i,j}$ le coefficient situé sur la ligne $i$ et la colonne $j$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $A^2$ et vérifier que $A^2 = 4A - 3I$. En déduire la valeur exacte du coefficient $(1,1)$ de la matrice $A^3$.`,
          answer: { type: "numeric", value: 14, tolerance: 0 },
          points: 1.25,
          solution: r`On calcule
$$ A^2 = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2\times 2 + 1\times 1 & 2\times 1 + 1\times 2 \\ 1\times 2 + 2\times 1 & 1\times 1 + 2\times 2 \end{pmatrix} = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}. $$
Par ailleurs,
$$ 4A - 3I = \begin{pmatrix} 8 & 4 \\ 4 & 8 \end{pmatrix} - \begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}. $$
On a donc bien $A^2 = 4A - 3I$.

En multipliant cette égalité par $A$ et en utilisant la distributivité du produit matriciel,
$$ A^3 = A \times A^2 = 4A^2 - 3A = 4(4A - 3I) - 3A = 16A - 12I - 3A = 13A - 12I. $$
Le coefficient $(1,1)$ de $A^3$ est donc
$$ (A^3)_{1,1} = 13 \times 2 - 12 \times 1 = 26 - 12 = 14. $$
On peut vérifier directement que $A^3 = A \times A^2 = \begin{pmatrix} 14 & 13 \\ 13 & 14 \end{pmatrix}$. La valeur exacte demandée est $14$.`,
          skills: ["Matrices", "Puissances", "Calcul matriciel"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout réel $x$, exprimer le déterminant de la matrice $A + xI$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2+4x+3" },
          points: 1.25,
          solution: r`La matrice $A + xI$ vaut
$$ A + xI = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} + \begin{pmatrix} x & 0 \\ 0 & x \end{pmatrix} = \begin{pmatrix} 2+x & 1 \\ 1 & 2+x \end{pmatrix}. $$
Le déterminant d'une matrice $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ est $ad - bc$. Donc
$$ \det(A + xI) = (2+x)(2+x) - 1 \times 1 = (x^2 + 4x + 4) - 1 = x^2 + 4x + 3. $$
On peut aussi factoriser ce résultat : $x^2 + 4x + 3 = (x+1)(x+3)$. Ainsi, pour tout réel $x$,
$$ \det(A + xI) = x^2 + 4x + 3. $$`,
          skills: ["Matrices", "Déterminant", "Calcul littéral"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`$P^2 = 2I$, donc $P$ est inversible et $P^{-1} = \dfrac{1}{2}P$.`,
            r`$AP = PD$.`,
            r`Pour tout entier $n \geqslant 1$, $A^n = \dfrac{1}{2}\begin{pmatrix} 3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1 \end{pmatrix}$.`,
            r`La matrice $P$ n'est pas inversible car $\det(P) = 0$.`,
            r`Pour tout entier $n \geqslant 1$, $A^n = D^n$.`,
          ],
          points: 1.25,
          solution: r`Calculons d'abord $P^2$ :
$$ P^2 = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 1+1 & 1-1 \\ 1-1 & 1+1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2I. $$
On en déduit $P \times \dfrac{1}{2}P = I$, donc $P$ est inversible et $P^{-1} = \dfrac{1}{2}P$. La proposition A est vraie. Par ailleurs, $\det(P) = 1 \times (-1) - 1 \times 1 = -2 \neq 0$, ce qui confirme que $P$ est inversible : la proposition D est fausse.

Ensuite,
$$ AP = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix}, \qquad PD = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix}. $$
Donc $AP = PD$. En multipliant à droite par $P^{-1}$, on obtient $A = PDP^{-1}$. La proposition B est vraie.

Montrons par récurrence que, pour tout entier $n \geqslant 1$, $A^n = PD^nP^{-1}$. Pour $n = 1$, c'est l'égalité $A = PDP^{-1}$ que l'on vient d'établir. Si $A^n = PD^nP^{-1}$, alors
$$ A^{n+1} = A \times A^n = PDP^{-1} \times PD^nP^{-1} = PD\,(P^{-1}P)\,D^nP^{-1} = PD^{n+1}P^{-1}. $$
La propriété est donc vraie pour tout $n \geqslant 1$. Comme $D^n = \begin{pmatrix} 3^n & 0 \\ 0 & 1 \end{pmatrix}$ et $P^{-1} = \dfrac{1}{2}P$, il vient
$$ A^n = \dfrac{1}{2}PD^nP = \dfrac{1}{2}\begin{pmatrix} 3^n & 1 \\ 3^n & -1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \dfrac{1}{2}\begin{pmatrix} 3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1 \end{pmatrix}. $$
La proposition C est vraie.

Enfin, $A$ et $D$ ne sont pas égales (par exemple $(1,2)$ vaut $1$ dans $A$ et $0$ dans $D$), donc $A^1 \neq D^1$ : la proposition E est fausse. Les propositions vraies sont donc A, B et C.`,
          skills: ["Matrices", "Diagonalisation", "Récurrence", "Inverse"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On définit les suites $(u_n)$ et $(v_n)$ par $u_0 = 1$, $v_0 = 0$ et, pour tout entier $n \geqslant 0$,
$$ \begin{cases} u_{n+1} = 2u_n + v_n \\ v_{n+1} = u_n + 2v_n \end{cases} $$
En admettant que, pour tout entier $n \geqslant 1$,
$$ A^n = \dfrac{1}{2}\begin{pmatrix} 3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1 \end{pmatrix}, $$
déterminer la valeur exacte de $u_5$.`,
          answer: { type: "numeric", value: 122, tolerance: 0 },
          points: 1.25,
          solution: r`Posons, pour tout entier $n \geqslant 0$, le vecteur colonne $X_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$. Les relations de récurrence s'écrivent, pour tout $n \geqslant 0$,
$$ X_{n+1} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} X_n = A X_n. $$
On en déduit, par récurrence, que $X_n = A^n X_0$ pour tout $n \geqslant 1$, avec $X_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. D'après la formule admise,
$$ X_n = A^n \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \dfrac{1}{2}\begin{pmatrix} 3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \dfrac{1}{2}\begin{pmatrix} 3^n+1 \\ 3^n-1 \end{pmatrix}. $$
Ainsi, pour tout entier $n \geqslant 1$,
$$ u_n = \dfrac{3^n+1}{2} \qquad \text{et} \qquad v_n = \dfrac{3^n-1}{2}. $$
Pour $n = 5$, on obtient
$$ u_5 = \dfrac{3^5 + 1}{2} = \dfrac{243 + 1}{2} = \dfrac{244}{2} = 122. $$
On peut vérifier les premiers termes : $u_1 = 2$, $u_2 = 5$, $u_3 = 14$, $u_4 = 41$, $u_5 = 122$. La valeur exacte de $u_5$ est donc $122$.`,
          skills: ["Matrices", "Suites", "Puissances", "Récurrence"],
        },
      ],
    },
  ],
};
