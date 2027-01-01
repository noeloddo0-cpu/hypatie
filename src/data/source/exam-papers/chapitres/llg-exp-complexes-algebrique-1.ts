import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations n°1.
 * Automatismes de calcul dans C (produit, quotient, module, puissance) ;
 * équation mêlant z et son conjugué ; majoration du module et cas d'égalité.
 */
const exam: Exam = {
  id: "llg-exp-complexes-algebrique-1",
  levelId: "expertes",
  chapterId: "exp-complexes-algebrique",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : calculs dans C (produit, quotient, module, puissance), équation mêlant z et son conjugué, majoration du module et cas d'égalité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Forme algébrique",
    "Conjugué",
    "Module",
    "Équations dans C",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes : calculs dans C",
      statement: r`On pose
$$ a = 2 - 3i, \qquad b = 1 + 2i. $$
On rappelle que pour tout $z = x + iy$ avec $x, y \in \mathbb{R}$, le module de $z$ est $|z| = \sqrt{x^2 + y^2}$ et que le module d'un quotient non nul vérifie $\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$. Les réponses de cet exercice sont exactes et brèves justifications à l'appui.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la forme algébrique du produit $ab$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$8 + i$`,
            r`$8 - i$`,
            r`$-4 + i$`,
            r`$-4 - 7i$`,
          ],
          points: 1.5,
          solution: r`On développe en utilisant $i^2 = -1$ :
$$ ab = (2 - 3i)(1 + 2i) = 2 + 4i - 3i - 6i^2 = 2 + i + 6 = 8 + i. $$
La partie réelle du produit est $8$ et sa partie imaginaire est $1$. Seule la première proposition correspond à cette forme algébrique.`,
          skills: ["Forme algébrique", "Produit", "Puissances de i"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur exacte du module $\left|\dfrac{a}{b}\right|$.`,
          answer: { type: "numeric", value: Math.sqrt(13 / 5) },
          points: 1.5,
          solution: r`On utilise la multiplicativité du module pour les quotients :
$$ \left|\dfrac{a}{b}\right| = \dfrac{|a|}{|b|}. $$
Or
$$ |a| = |2 - 3i| = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13} $$
et
$$ |b| = |1 + 2i| = \sqrt{1^2 + 2^2} = \sqrt{5}. $$
Donc
$$ \left|\dfrac{a}{b}\right| = \dfrac{\sqrt{13}}{\sqrt{5}} = \sqrt{\dfrac{13}{5}}. $$
On peut le vérifier directement : $\dfrac{a}{b} = \dfrac{(2-3i)(1-2i)}{5} = \dfrac{-4 - 7i}{5}$, de module $\dfrac{\sqrt{16+49}}{5} = \dfrac{\sqrt{65}}{5} = \sqrt{\dfrac{65}{25}} = \sqrt{\dfrac{13}{5}}$.`,
          skills: ["Module", "Quotient", "Forme algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $(1 + i)^8$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.5,
          solution: r`On commence par élever $1 + i$ au carré :
$$ (1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i. $$
On en déduit successivement
$$ (1 + i)^4 = \big((1 + i)^2\big)^2 = (2i)^2 = 4i^2 = -4, $$
puis
$$ (1 + i)^8 = \big((1 + i)^4\big)^2 = (-4)^2 = 16. $$
Le résultat est un nombre réel positif : $(1 + i)^8 = 16$.`,
          skills: ["Puissance", "Forme algébrique", "Puissances de i"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer la partie imaginaire de $(a + b)^2$.`,
          answer: { type: "numeric", value: -6, tolerance: 0 },
          points: 2,
          solution: r`On calcule d'abord $a + b$ :
$$ a + b = (2 - 3i) + (1 + 2i) = 3 - i. $$
Puis on développe le carré :
$$ (a + b)^2 = (3 - i)^2 = 3^2 - 2 \times 3 \times i + i^2 = 9 - 6i - 1 = 8 - 6i. $$
La partie réelle vaut $8$ et la partie imaginaire vaut $-6$. Ainsi
$$ \operatorname{Im}\big((a+b)^2\big) = -6. $$
On peut aussi développer directement : $a^2 + 2ab + b^2$, avec $a^2 = -5 - 12i$, $2ab = 16 + 2i$ et $b^2 = -3 + 4i$, ce qui redonne bien $8 - 6i$.`,
          skills: ["Forme algébrique", "Carré", "Partie imaginaire"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équation mêlant z et son conjugué",
      statement: r`On considère dans $\mathbb{C}$ l'équation
$$ (E) : \qquad z + 2i\,\overline{z} = 4 + 5i. $$
On rappelle qu'un nombre complexe $z$ s'écrit de façon unique $z = x + iy$ avec $x, y \in \mathbb{R}$, et que deux nombres complexes sont égaux si et seulement si leurs parties réelles et leurs parties imaginaires sont égales.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre l'équation $(E)$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = 2 + i$`,
            r`$z = 2 - i$`,
            r`$z = 1 + 2i$`,
            r`$z = -2 + i$`,
          ],
          points: 2.5,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $\overline{z} = x - iy$, donc
$$ 2i\,\overline{z} = 2i(x - iy) = 2ix - 2i^2 y = 2y + 2ix. $$
Ainsi
$$ z + 2i\,\overline{z} = (x + iy) + (2y + 2ix) = (x + 2y) + i(2x + y). $$
L'équation $(E)$ équivaut donc au système
$$ \begin{cases} x + 2y = 4 \\ 2x + y = 5 \end{cases} $$
En multipliant la première équation par $2$ et en lui retranchant la seconde, on obtient $3y = 8 - 5 = 3$, donc $y = 1$. La première équation donne alors $x = 4 - 2 = 2$. La solution est donc unique :
$$ z = 2 + i. $$
Vérification : $z + 2i\overline{z} = 2 + i + 2i(2 - i) = 2 + i + 4i + 2 = 4 + 5i$. Seule la première proposition est exacte.`,
          skills: ["Équation avec conjugué", "Parties réelle et imaginaire", "Système"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`En utilisant la solution de la question 5, déterminer la valeur exacte de $|z|$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question 5, la solution de $(E)$ est $z = 2 + i$. Son module vaut
$$ |z| = \sqrt{2^2 + 1^2} = \sqrt{4 + 1} = \sqrt{5}. $$
On peut aussi calculer $|z|^2 = z\,\overline{z} = (2+i)(2-i) = 4 - i^2 = 5$, d'où $|z| = \sqrt{5}$.`,
          skills: ["Module", "Conjugué", "Équation avec conjugué"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Toujours pour la solution $z$ de $(E)$, déterminer la forme algébrique de $z^2$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z^2 = 3 + 4i$`,
            r`$z^2 = 5 + 4i$`,
            r`$z^2 = 3 - 4i$`,
            r`$z^2 = 5$`,
          ],
          points: 2.5,
          solution: r`Avec $z = 2 + i$, on développe :
$$ z^2 = (2 + i)^2 = 2^2 + 2 \times 2 \times i + i^2 = 4 + 4i - 1 = 3 + 4i. $$
On vérifie la cohérence avec le module : $|z^2| = |z|^2 = 5$, et $|3 + 4i| = \sqrt{9 + 16} = \sqrt{25} = 5$. La forme algébrique correcte est donc $z^2 = 3 + 4i$ : seule la première proposition convient.`,
          skills: ["Forme algébrique", "Carré", "Module"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Majoration du module et cas d'égalité",
      statement: r`Pour tout nombre complexe $z$, on pose
$$ f(z) = z^3 + 2\,\overline{z} - 1. $$
On rappelle l'inégalité triangulaire : pour tous nombres complexes $z_1$ et $z_2$, $|z_1 + z_2| \leqslant |z_1| + |z_2|$. On rappelle également que si $z_1, z_2, z_3$ sont trois nombres complexes non nuls, l'égalité $|z_1 + z_2 + z_3| = |z_1| + |z_2| + |z_3|$ est atteinte si et seulement si $z_1$, $z_2$ et $z_3$ ont le même argument.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Montrer que pour tout nombre complexe $z$ tel que $|z| \leqslant 1$, on a $|f(z)| \leqslant 4$. Justifier ensuite que la valeur $4$ est la plus grande valeur possible de $|f(z)|$ sur le disque $|z| \leqslant 1$. Donner cette valeur maximale.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`Soit $z$ un nombre complexe tel que $|z| \leqslant 1$. On a $|\overline{z}| = |z|$ et $|z^3| = |z|^3$. Par inégalité triangulaire,
$$ |f(z)| = |z^3 + 2\overline{z} - 1| \leqslant |z^3| + |2\overline{z}| + |-1| = |z|^3 + 2|z| + 1. $$
Comme $0 \leqslant |z| \leqslant 1$, on a $|z|^3 \leqslant 1$, puis
$$ |f(z)| \leqslant 1 + 2 \times 1 + 1 = 4. $$
La borne $4$ est atteinte : pour $z = -1$, on a $|z| = 1$ et
$$ f(-1) = (-1)^3 + 2(-1) - 1 = -1 - 2 - 1 = -4, $$
donc $|f(-1)| = 4$. La plus grande valeur possible de $|f(z)|$ sur le disque unité est donc exactement $4$.`,
          skills: ["Module", "Inégalité triangulaire", "Majoration"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Déterminer tous les nombres complexes $z$ de module $1$ tels que $|f(z)| = 4$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = -1$ uniquement`,
            r`$z = 1$ uniquement`,
            r`$z = -1$ et $z = 1$`,
            r`Aucun nombre complexe`,
          ],
          points: 1.5,
          solution: r`Si $|z| = 1$ et $|f(z)| = 4$, l'inégalité triangulaire est une égalité :
$$ |z^3 + 2\overline{z} + (-1)| = |z^3| + |2\overline{z}| + |-1| = 1 + 2 + 1 = 4. $$
Les trois nombres complexes non nuls $z^3$, $2\overline{z}$ et $-1$ doivent donc avoir le même argument. Comme $-1$ a pour argument $\pi$, on en déduit que $2\overline{z}$ a pour argument $\pi$, donc que $\overline{z}$ est un réel strictement négatif. Comme $|\overline{z}| = 1$, il vient $\overline{z} = -1$, c'est-à-dire $z = -1$. Réciproquement, pour $z = -1$, on a bien $|z| = 1$ et $|f(-1)| = 4$. Le seul nombre complexe qui convient est donc $z = -1$.`,
          skills: ["Inégalité triangulaire", "Cas d'égalité", "Argument"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer la valeur exacte de $|f(2i)|$.`,
          answer: { type: "numeric", value: Math.sqrt(145) },
          points: 1.5,
          solution: r`Calculons $f(2i)$ en utilisant $(2i)^2 = -4$ et $(2i)^3 = -8i$ :
$$ f(2i) = (2i)^3 + 2\,\overline{2i} - 1 = -8i + 2(-2i) - 1 = -1 - 12i. $$
Son module vaut
$$ |f(2i)| = \sqrt{(-1)^2 + (-12)^2} = \sqrt{1 + 144} = \sqrt{145}. $$
On a bien $|f(2i)| = \sqrt{145} \approx 12{,}04$, ce qui ne contredit pas la majoration de la question 8 puisque $|2i| = 2 > 1$.`,
          skills: ["Module", "Forme algébrique", "Conjugué"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Soit $y \in \mathbb{R}$ et $z = iy$. Exprimer $|f(iy)|^2$ en fonction de $y$.`,
          answer: { type: "expression", expected: "y^6+4*y^4+4*y^2+1", variable: "y" },
          points: 2,
          solution: r`Pour $z = iy$ avec $y \in \mathbb{R}$, on a $(iy)^2 = -y^2$, $(iy)^3 = -iy^3$ et $\overline{z} = -iy$. Donc
$$ f(iy) = -iy^3 + 2(-iy) - 1 = -1 - i(y^3 + 2y). $$
La partie réelle de $f(iy)$ est $-1$ et sa partie imaginaire est $-(y^3 + 2y)$. Ainsi
$$ |f(iy)|^2 = (-1)^2 + \big(y^3 + 2y\big)^2 = 1 + y^6 + 4y^4 + 4y^2. $$
On obtient donc, pour tout réel $y$,
$$ |f(iy)|^2 = y^6 + 4y^4 + 4y^2 + 1. $$
On peut vérifier pour $y = 2$ : on retrouve $64 + 64 + 16 + 1 = 145 = |f(2i)|^2$.`,
          skills: ["Module", "Forme algébrique", "Calcul littéral"],
        },
      ],
    },
  ],
};

export default exam;
