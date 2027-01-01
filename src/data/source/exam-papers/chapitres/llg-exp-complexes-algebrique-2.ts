import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations n°2.
 * Calculs guidés (quotient, module, puissance, conjugaison) ;
 * système linéaire dans C ; équation avec conjugué dépendant d'un paramètre réel.
 */
const exam: Exam = {
  id: "llg-exp-complexes-algebrique-2",
  levelId: "expertes",
  chapterId: "exp-complexes-algebrique",
  title: "Devoir type LLG / Henry-IV — Nombres complexes : forme algébrique et équations (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : calculs guidés dans C (quotient, module, puissance, conjugaison), système linéaire à coefficients complexes, équation mêlant z et son conjugué avec paramètre réel. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Quotient",
    "Conjugué",
    "Système dans C",
    "Paramètre réel",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes guidés : quotient, puissance et conjugaison",
      statement: r`Cet exercice comporte quatre questions indépendantes. Les réponses sont exactes et justifiées brièvement. On rappelle que $\overline{z + z'} = \overline{z} + \overline{z'}$, $\overline{zz'} = \overline{z}\,\overline{z'}$ et que $\overline{z^n} = (\overline{z})^n$ pour tout $n \in \mathbb{N}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la forme algébrique du quotient $z = \dfrac{3 + 4i}{1 - 2i}$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$z = -1 + 2i$`,
            r`$z = -1 - 2i$`,
            r`$z = \dfrac{11 + 10i}{5}$`,
            r`$z = 1 - 2i$`,
          ],
          points: 1.5,
          solution: r`On multiplie le numérateur et le dénominateur par le conjugué $1 + 2i$ de $1 - 2i$ :
$$ z = \dfrac{(3 + 4i)(1 + 2i)}{(1 - 2i)(1 + 2i)} = \dfrac{3 + 6i + 4i + 8i^2}{1^2 + 2^2}. $$
Comme $i^2 = -1$, le numérateur vaut $3 + 10i - 8 = -5 + 10i$, et le dénominateur vaut $5$. Ainsi
$$ z = \dfrac{-5 + 10i}{5} = -1 + 2i. $$
La forme algébrique est donc $z = -1 + 2i$ : seule la première proposition est exacte.`,
          skills: ["Forme algébrique", "Quotient", "Conjugué"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant la question 1, ou directement, donner la valeur exacte du module $|z|$ de $z = \dfrac{3 + 4i}{1 - 2i}$.`,
          answer: { type: "numeric", value: Math.sqrt(5) },
          points: 1.5,
          solution: r`D'après la question 1, $z = -1 + 2i$, donc
$$ |z| = \sqrt{(-1)^2 + 2^2} = \sqrt{1 + 4} = \sqrt{5}. $$
On peut aussi utiliser la multiplicativité du module :
$$ |z| = \dfrac{|3 + 4i|}{|1 - 2i|} = \dfrac{\sqrt{3^2 + 4^2}}{\sqrt{1^2 + (-2)^2}} = \dfrac{\sqrt{25}}{\sqrt{5}} = \dfrac{5}{\sqrt{5}} = \sqrt{5}. $$
Les deux méthodes donnent bien $|z| = \sqrt{5}$.`,
          skills: ["Module", "Quotient", "Forme algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $(1 + i\sqrt{3})^6$.`,
          answer: { type: "numeric", value: 64, tolerance: 0 },
          points: 2,
          solution: r`Posons $u = 1 + i\sqrt{3}$. Son module vaut
$$ |u| = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{1 + 3} = 2. $$
On peut écrire $u = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 2e^{i\frac{\pi}{3}}$. Ainsi
$$ u^6 = 2^6\,e^{i\,6 \times \frac{\pi}{3}} = 64\,e^{2i\pi} = 64. $$
On peut aussi calculer $u^3$ : $u^2 = 1 + 2i\sqrt{3} - 3 = -2 + 2i\sqrt{3}$, puis
$$ u^3 = (-2 + 2i\sqrt{3})(1 + i\sqrt{3}) = -2 - 2i\sqrt{3} + 2i\sqrt{3} + 2i^2 \times 3 = -2 - 6 = -8, $$
d'où $u^6 = (-8)^2 = 64$. Le résultat est bien $64$.`,
          skills: ["Puissance", "Module", "Forme exponentielle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Que peut-on dire du nombre complexe $w = (1 + i)^4 - (1 - i)^4$ ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$w$ est un réel nul.`,
            r`$w$ est un réel non nul.`,
            r`$w$ est un imaginaire pur non nul.`,
            r`$w$ n'est ni réel ni imaginaire pur.`,
          ],
          points: 1.5,
          solution: r`Commençons par calculer $(1 + i)^2 = 1 + 2i + i^2 = 2i$, donc
$$ (1 + i)^4 = (2i)^2 = 4i^2 = -4. $$
Comme $1 - i = \overline{1 + i}$, on a $(1 - i)^4 = \overline{(1 + i)^4} = \overline{-4} = -4$. Ainsi
$$ w = -4 - (-4) = 0. $$
On peut aussi remarquer directement que $w = (1+i)^4 - \overline{(1+i)^4} = 2i\,\operatorname{Im}\big((1+i)^4\big) = 0$. Le nombre $w$ est donc un réel nul : seule la première proposition est exacte.`,
          skills: ["Conjugué", "Puissance", "Nature d'un nombre"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Système linéaire à coefficients complexes",
      statement: r`On considère le système de deux équations à deux inconnues complexes $z$ et $w$ :
$$ (S) : \qquad \begin{cases} z + i\,w = 2 + 3i \\[2mm] (1 + i)\,z - w = -2 + 3i \end{cases} $$
On rappelle que deux nombres complexes sont égaux si et seulement si leurs parties réelle et imaginaire sont égales, et que les règles de calcul dans $\mathbb{C}$ sont les mêmes que dans $\mathbb{R}$ avec en plus $i^2 = -1$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre le système $(S)$ et donner le couple solution $(z\,;\,w)$.`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$(z\,;\,w) = (1 - i\,;\,2 + i)$`,
            r`$(z\,;\,w) = (1 + i\,;\,2 - i)$`,
            r`$(z\,;\,w) = (2 - i\,;\,1 + i)$`,
            r`$(z\,;\,w) = (1 + i\,;\,2 + i)$`,
          ],
          points: 2.5,
          solution: r`La première équation donne $z = 2 + 3i - i\,w$. Reportons dans la seconde :
$$ (1+i)(2 + 3i - i\,w) - w = -2 + 3i. $$
Développons $(1+i)(2+3i) = 2 + 3i + 2i + 3i^2 = 2 + 5i - 3 = -1 + 5i$, puis
$$ (1+i)(-i\,w) = (-i - i^2)w = (1 - i)w. $$
La seconde équation devient donc
$$ -1 + 5i + (1 - i)w - w = -2 + 3i, $$
c'est-à-dire
$$ -1 + 5i - i\,w = -2 + 3i. $$
Ainsi $-i\,w = -1 - 2i$, donc en multipliant par $i$ (car $i \times (-i) = 1$) :
$$ w = i(-1 - 2i) = -i - 2i^2 = 2 - i. $$
On en déduit
$$ z = 2 + 3i - i(2 - i) = 2 + 3i - 2i + i^2 = 2 + 3i - 2i - 1 = 1 + i. $$
Vérification : $z + iw = 1 + i + i(2-i) = 1+i+2i+1 = 2+3i$ et $(1+i)z - w = (1+i)^2 - (2-i) = 2i - 2 + i = -2 + 3i$. Le couple solution est donc $(z\,;\,w) = (1+i\,;\,2-i)$ : la deuxième proposition est exacte.`,
          skills: ["Système dans C", "Substitution", "Forme algébrique"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Avec les solutions $z = 1+i$ et $w = 2-i$ du système $(S)$, déterminer la valeur exacte de $|zw|$.`,
          answer: { type: "numeric", value: Math.sqrt(10) },
          points: 1.5,
          solution: r`Par multiplicativité du module,
$$ |zw| = |z| \times |w|. $$
Or $|z| = |1 + i| = \sqrt{1^2 + 1^2} = \sqrt{2}$ et $|w| = |2 - i| = \sqrt{2^2 + (-1)^2} = \sqrt{5}$. Donc
$$ |zw| = \sqrt{2} \times \sqrt{5} = \sqrt{10}. $$
On peut vérifier en calculant le produit : $zw = (1+i)(2-i) = 2 - i + 2i - i^2 = 3 + i$, de module $\sqrt{9+1} = \sqrt{10}$.`,
          skills: ["Module", "Produit", "Système dans C"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Toujours avec $z = 1+i$ et $w = 2-i$, déterminer la forme algébrique du quotient $\dfrac{z}{w}$.`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$\dfrac{z}{w} = \dfrac{1}{5} + \dfrac{3}{5}i$`,
            r`$\dfrac{z}{w} = \dfrac{1}{5} - \dfrac{3}{5}i$`,
            r`$\dfrac{z}{w} = \dfrac{3}{5} + \dfrac{1}{5}i$`,
            r`$\dfrac{z}{w} = 1 + 3i$`,
          ],
          points: 2.5,
          solution: r`On multiplie par le conjugué $2 + i$ de $w = 2 - i$ :
$$ \dfrac{z}{w} = \dfrac{1 + i}{2 - i} = \dfrac{(1 + i)(2 + i)}{(2 - i)(2 + i)} = \dfrac{2 + i + 2i + i^2}{2^2 + 1^2} = \dfrac{2 + 3i - 1}{5} = \dfrac{1 + 3i}{5}. $$
Ainsi
$$ \dfrac{z}{w} = \dfrac{1}{5} + \dfrac{3}{5}i. $$
On vérifie la cohérence des modules : $\left|\dfrac{z}{w}\right| = \dfrac{\sqrt{2}}{\sqrt{5}} = \sqrt{\dfrac{2}{5}}$ et $\left|\dfrac{1+3i}{5}\right| = \dfrac{\sqrt{10}}{5} = \sqrt{\dfrac{10}{25}} = \sqrt{\dfrac{2}{5}}$. La première proposition est exacte.`,
          skills: ["Quotient", "Conjugué", "Forme algébrique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Équation avec conjugué et paramètre réel",
      statement: r`Pour tout réel $m$, on considère l'équation d'inconnue $z \in \mathbb{C}$ :
$$ (E_m) : \qquad z + m\,\overline{z} = m + 2i. $$
On écrit $z = x + iy$ avec $x, y \in \mathbb{R}$. L'objectif est de discuter l'existence et l'unicité des solutions de $(E_m)$ selon la valeur de $m$, puis de calculer quelques grandeurs pour une valeur particulière de $m$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Pour quelles valeurs du réel $m$ l'équation $(E_m)$ admet-elle une unique solution ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Pour $m \in \mathbb{R} \setminus \{-1\,;\,1\}$`,
            r`Pour $m \in \mathbb{R} \setminus \{1\}$`,
            r`Pour $m \in \mathbb{R} \setminus \{-1\}$`,
            r`Pour tout $m \in \mathbb{R}$`,
          ],
          points: 2,
          solution: r`Posons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $\overline{z} = x - iy$ et
$$ z + m\overline{z} = (x + iy) + m(x - iy) = (1 + m)x + i(1 - m)y. $$
L'équation $(E_m)$ équivaut donc au système
$$ \begin{cases} (1 + m)x = m \\ (1 - m)y = 2 \end{cases} $$
- Si $m \notin \{-1\,;\,1\}$, alors $1 + m \neq 0$ et $1 - m \neq 0$ : le système admet l'unique solution $x = \dfrac{m}{1+m}$, $y = \dfrac{2}{1-m}$, donc $(E_m)$ a une unique solution.
- Si $m = 1$, la seconde équation devient $0 \times y = 2$, impossible : $(E_1)$ n'a aucune solution.
- Si $m = -1$, la première équation devient $0 \times x = -1$, impossible : $(E_{-1})$ n'a aucune solution.

L'équation $(E_m)$ admet donc une unique solution si et seulement si $m \in \mathbb{R} \setminus \{-1\,;\,1\}$ : la première proposition est exacte.`,
          skills: ["Équation avec conjugué", "Disjonction de cas", "Système"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour $m = 2$, déterminer la partie imaginaire de l'unique solution de $(E_2)$.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`D'après l'étude de la question 8, pour $m \neq \pm 1$, la solution de $(E_m)$ a pour parties réelle et imaginaire
$$ x = \dfrac{m}{1 + m}, \qquad y = \dfrac{2}{1 - m}. $$
Pour $m = 2$ :
$$ x = \dfrac{2}{1 + 2} = \dfrac{2}{3}, \qquad y = \dfrac{2}{1 - 2} = \dfrac{2}{-1} = -2. $$
La solution est donc $z = \dfrac{2}{3} - 2i$, de partie imaginaire $-2$. Vérification directe : $z + 2\overline{z} = \left(\frac{2}{3} - 2i\right) + 2\left(\frac{2}{3} + 2i\right) = 2 + 2i$, ce qui est bien $m + 2i$ pour $m = 2$.`,
          skills: ["Équation avec conjugué", "Parties réelle et imaginaire", "Substitution"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour $m = 2$, calculer $|z|^2$, où $z$ est l'unique solution de $(E_2)$.`,
          answer: { type: "numeric", value: 40 / 9 },
          points: 1.5,
          solution: r`Pour $m = 2$, la solution est $z = \dfrac{2}{3} - 2i$. Son module au carré vaut
$$ |z|^2 = \left(\dfrac{2}{3}\right)^2 + (-2)^2 = \dfrac{4}{9} + 4 = \dfrac{4}{9} + \dfrac{36}{9} = \dfrac{40}{9}. $$
On peut aussi écrire $|z|^2 = z\,\overline{z}$, avec $\overline{z} = \dfrac{2}{3} + 2i$ :
$$ z\,\overline{z} = \left(\dfrac{2}{3}\right)^2 + 2^2 = \dfrac{40}{9}. $$
Ainsi $|z|^2 = \dfrac{40}{9}$, soit $|z| = \dfrac{2\sqrt{10}}{3}$.`,
          skills: ["Module", "Conjugué", "Calcul exact"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour $m \in \mathbb{R} \setminus \{-1\,;\,1\}$, exprimer la partie réelle de l'unique solution $z_m$ de $(E_m)$ en fonction de $m$.`,
          answer: { type: "expression", expected: "m/(1+m)", variable: "m" },
          points: 2,
          solution: r`Reprenons $z_m = x + iy$ avec $x, y \in \mathbb{R}$. L'équation $(E_m)$ donne
$$ (1 + m)x = m \qquad \text{et} \qquad (1 - m)y = 2. $$
Pour $m \in \mathbb{R} \setminus \{-1\,;\,1\}$, on a $1 + m \neq 0$, donc la première équation donne
$$ x = \operatorname{Re}(z_m) = \dfrac{m}{1 + m}. $$
La seconde donne $y = \operatorname{Im}(z_m) = \dfrac{2}{1 - m}$. Ainsi
$$ z_m = \dfrac{m}{1 + m} + i\,\dfrac{2}{1 - m}, $$
dont la partie réelle est $\dfrac{m}{1 + m}$. On vérifie pour $m = 2$ : $\dfrac{2}{3}$, conformément à la question 9.`,
          skills: ["Équation avec conjugué", "Paramètre réel", "Expression littérale"],
        },
      ],
    },
  ],
};

export default exam;
