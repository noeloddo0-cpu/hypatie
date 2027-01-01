import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles n°2.
 * Trois exercices : équation du second degré avec paramètre m, guidée
 * (7 pts) ; relations somme-produit et puissances des racines (6 pts) ;
 * problème de géométrie plane sur les dimensions d'un jardin (7 pts).
 * Douze questions notées séparément.
 */
const exam: Exam = {
  id: "llg-1re-second-degre-2",
  levelId: "premiere",
  chapterId: "1re-second-degre",
  title: "Devoir type LLG / Henry-IV — Second degré : trinômes et paraboles (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : discussion d'une équation du second degré avec paramètre, relations somme-produit et calcul de puissances des racines, problème de géométrie sur les dimensions et l'aire maximale d'un jardin rectangulaire. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Paramètre",
    "Racines et coefficients",
    "Optimisation",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Équation du second degré avec paramètre, guidée
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Une équation du second degré avec paramètre, guidée",
      statement: r`Pour tout réel $m$, on considère l'équation
$$(E_m) : mx^2 - 2(m + 1)x + m + 3 = 0.$$
On s'intéresse, suivant les valeurs du paramètre réel $m$, au nombre de solutions réelles de cette équation, puis à deux cas particuliers.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour $m \neq 0$, le discriminant de l'équation $(E_m)$ vaut $\Delta(m) = 4(1 - m)$. Donner l'expression de $\Delta(m)$ en fonction de $m$ (on utilisera la lettre $m$ comme variable).`,
          answer: { type: "expression", expected: "4*(1-m)", variable: "m" },
          points: 1.5,
          solution: r`Soit $m \neq 0$. L'équation $(E_m)$ est une équation du second degré de coefficients
$$a = m, \qquad b = -2(m + 1), \qquad c = m + 3.$$
Son discriminant est donné par $\Delta = b^2 - 4ac$ :
$$\Delta(m) = \left(-2(m + 1)\right)^2 - 4 \times m \times (m + 3) = 4(m + 1)^2 - 4m(m + 3).$$
Développons chaque terme :
$$4(m + 1)^2 = 4(m^2 + 2m + 1) = 4m^2 + 8m + 4, \qquad 4m(m + 3) = 4m^2 + 12m.$$
Par soustraction,
$$\Delta(m) = \left(4m^2 + 8m + 4\right) - \left(4m^2 + 12m\right) = 4 - 4m = 4(1 - m).$$
L'expression demandée est donc $\Delta(m) = 4(1 - m)$, soit $4*(1-m)$.
Vérification pour $m = -3$ : $\Delta(-3) = 4(1 + 3) = 16$, ce qui est bien un carré.`,
          skills: ["Discriminant", "Paramètre", "Calcul littéral"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre affirmations suivantes sur le nombre de solutions réelles de $(E_m)$, laquelle est vraie ?`,
          options: [
            r`Si $m > 1$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
            r`Si $m < 1$ et $m \neq 0$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
            r`Si $m = 1$, l'équation $(E_m)$ n'admet aucune solution réelle.`,
            r`Si $m = 0$, l'équation $(E_m)$ admet deux solutions réelles distinctes.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Étudions séparément le cas $m = 0$, puis le cas $m \neq 0$.

**Cas $m = 0$.** L'équation $(E_0)$ s'écrit $0 \times x^2 - 2(0 + 1)x + 0 + 3 = 0$, soit
$$-2x + 3 = 0 \iff x = \dfrac{3}{2}.$$
C'est une équation du premier degré, qui admet une unique solution : $x = \dfrac{3}{2}$. La proposition 4 est donc fausse.

**Cas $m \neq 0$.** D'après la question 1, $\Delta(m) = 4(1 - m)$, dont le signe est celui de $1 - m$ :
- si $m < 1$ (et $m \neq 0$), alors $1 - m > 0$, donc $\Delta(m) > 0$ : l'équation admet deux solutions réelles distinctes ;
- si $m = 1$, alors $\Delta(1) = 0$ : l'équation admet une unique solution (racine double) ;
- si $m > 1$, alors $\Delta(m) < 0$ : l'équation n'admet aucune solution réelle.

Analysons les propositions :
- la proposition 1 est fausse : pour $m > 1$, $\Delta(m) < 0$, il n'y a aucune solution ;
- la proposition 2 est vraie : pour $m < 1$ et $m \neq 0$, $\Delta(m) > 0$ et $a = m \neq 0$, donc il y a deux solutions distinctes ;
- la proposition 3 est fausse : pour $m = 1$, $\Delta(1) = 0$, l'équation admet une solution double (et non aucune) ;
- la proposition 4 est fausse, comme on l'a vu avec le cas $m = 0$.

La seule proposition vraie est donc la deuxième.`,
          skills: ["Discriminant", "Discussion paramétrique", "Cas limite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre l'équation $(E_1)$ et donner sa solution (unique).`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $m = 1$, l'équation $(E_1)$ s'écrit
$$1 \times x^2 - 2(1 + 1)x + 1 + 3 = 0,$$
c'est-à-dire
$$x^2 - 4x + 4 = 0.$$
On reconnaît une identité remarquable :
$$x^2 - 4x + 4 = (x - 2)^2.$$
Ainsi, $(E_1)$ équivaut à $(x - 2)^2 = 0$, qui admet pour unique solution $x = 2$ (racine double). On retrouve d'ailleurs le résultat de la question 1 : $\Delta(1) = 4(1 - 1) = 0$, et la racine double vaut
$$x = -\dfrac{b}{2a} = -\dfrac{-2(1 + 1)}{2 \times 1} = \dfrac{4}{2} = 2.$$
La solution demandée est donc $x = 2$.`,
          skills: ["Équation du second degré", "Racine double", "Identités remarquables"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour $m = -3$, l'équation $(E_{-3})$ admet deux solutions réelles. Calculer leur somme. Donner la valeur exacte de cette somme.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 2,
          solution: r`Pour $m = -3$, l'équation $(E_{-3})$ s'écrit
$$-3x^2 - 2(-3 + 1)x + (-3) + 3 = 0,$$
soit
$$-3x^2 + 4x = 0.$$
On factorise par $x$ :
$$x(-3x + 4) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc
$$x = 0 \qquad \text{ou} \qquad -3x + 4 = 0 \iff x = \dfrac{4}{3}.$$
Les deux solutions de $(E_{-3})$ sont donc $0$ et $\dfrac{4}{3}$, et leur somme vaut
$$0 + \dfrac{4}{3} = \dfrac{4}{3}.$$
On peut vérifier avec la formule de la somme des racines : lorsque $m \neq 0$ et $\Delta(m) > 0$,
$$x_1 + x_2 = -\dfrac{b}{a} = \dfrac{2(m + 1)}{m}.$$
Pour $m = -3$ (qui vérifie bien $m < 1$ et $m \neq 0$), on obtient $\dfrac{2 \times (-2)}{-3} = \dfrac{4}{3}$.
La somme demandée est donc $\dfrac{4}{3}$.`,
          skills: ["Racines", "Somme des racines", "Factorisation", "Paramètre"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Somme, produit et puissances des racines
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Somme, produit et puissances des racines",
      statement: r`On considère l'équation
$$2x^2 - 6x + 1 = 0.$$
On note $x_1$ et $x_2$ ses deux racines réelles, avec $x_1 < x_2$. L'objectif est de calculer diverses expressions symétriques en $x_1$ et $x_2$ sans jamais avoir à écrire leurs valeurs exactes.`,
      questions: [
        {
          id: "5",
          label: "1.",
          prompt: r`Parmi les cinq propositions suivantes concernant l'équation $2x^2 - 6x + 1 = 0$ et ses racines $x_1 < x_2$, lesquelles sont vraies ?`,
          options: [
            r`Le discriminant de cette équation vaut $\Delta = 28$.`,
            r`L'équation admet deux solutions réelles distinctes.`,
            r`$x_1 + x_2 = 3$.`,
            r`$x_1 x_2 = -\dfrac{1}{2}$.`,
            r`$x_1 + x_2 = -3$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`L'équation $2x^2 - 6x + 1 = 0$ a pour coefficients $a = 2$, $b = -6$ et $c = 1$. Son discriminant vaut
$$\Delta = b^2 - 4ac = (-6)^2 - 4 \times 2 \times 1 = 36 - 8 = 28.$$
La proposition 1 est donc vraie. Comme $\Delta = 28 > 0$, l'équation admet deux solutions réelles distinctes :
$$x_1 = \dfrac{6 - \sqrt{28}}{4} = \dfrac{3 - \sqrt{7}}{2}, \qquad x_2 = \dfrac{6 + \sqrt{28}}{4} = \dfrac{3 + \sqrt{7}}{2}.$$
La proposition 2 est vraie.

Pour les relations somme-produit, on utilise les formules $x_1 + x_2 = -\dfrac{b}{a}$ et $x_1 x_2 = \dfrac{c}{a}$ :
$$x_1 + x_2 = -\dfrac{-6}{2} = 3, \qquad x_1 x_2 = \dfrac{1}{2}.$$
La proposition 3 est vraie, la proposition 4 est fausse (le produit vaut $+\dfrac{1}{2}$ et non $-\dfrac{1}{2}$), et la proposition 5 est fausse (la somme vaut $3$ et non $-3$).

Vérification directe : $x_1 + x_2 = \dfrac{(3 - \sqrt{7}) + (3 + \sqrt{7})}{2} = \dfrac{6}{2} = 3$ et $x_1 x_2 = \dfrac{(3 - \sqrt{7})(3 + \sqrt{7})}{4} = \dfrac{9 - 7}{4} = \dfrac{1}{2}$.
Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Discriminant", "Somme et produit des racines", "Racines"],
        },
        {
          id: "6",
          label: "2.",
          prompt: r`Calculer $x_1^2 + x_2^2$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, $x_1 + x_2 = 3$ et $x_1 x_2 = \dfrac{1}{2}$. On utilise l'identité remarquable
$$(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2,$$
que l'on réécrit
$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2.$$
En remplaçant par les valeurs connues :
$$x_1^2 + x_2^2 = 3^2 - 2 \times \dfrac{1}{2} = 9 - 1 = 8.$$
La valeur demandée est donc $x_1^2 + x_2^2 = 8$.
Vérification directe : $x_1^2 + x_2^2 = \dfrac{(3 - \sqrt{7})^2 + (3 + \sqrt{7})^2}{4} = \dfrac{(9 - 6\sqrt{7} + 7) + (9 + 6\sqrt{7} + 7)}{4} = \dfrac{32}{4} = 8$.`,
          skills: ["Racines et coefficients", "Identités remarquables", "Calcul littéral"],
        },
        {
          id: "7",
          label: "3.",
          prompt: r`Calculer $x_1^3 + x_2^3$. Donner la valeur exacte.`,
          answer: { type: "numeric", value: 22.5, tolerance: 0 },
          points: 1.5,
          solution: r`Développons $(x_1 + x_2)^3$ :
$$(x_1 + x_2)^3 = x_1^3 + 3x_1^2 x_2 + 3x_1 x_2^2 + x_2^3 = x_1^3 + x_2^3 + 3x_1 x_2(x_1 + x_2).$$
On en déduit
$$x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2).$$
En utilisant $x_1 + x_2 = 3$ et $x_1 x_2 = \dfrac{1}{2}$ :
$$x_1^3 + x_2^3 = 3^3 - 3 \times \dfrac{1}{2} \times 3 = 27 - \dfrac{9}{2} = \dfrac{54}{2} - \dfrac{9}{2} = \dfrac{45}{2} = 22,5.$$
La valeur demandée est donc $x_1^3 + x_2^3 = \dfrac{45}{2} = 22,5$.`,
          skills: ["Racines et coefficients", "Identités remarquables", "Puissances"],
        },
        {
          id: "8",
          label: "4.",
          prompt: r`Montrer que $\dfrac{1}{x_1} + \dfrac{1}{x_2} = 6$ et que $\dfrac{1}{x_1} \times \dfrac{1}{x_2} = 2$. En déduire une équation du second degré dont les solutions sont $\dfrac{1}{x_1}$ et $\dfrac{1}{x_2}$, sous forme développée et réduite en fonction de $x$ (on utilisera la lettre $x$ comme variable).`,
          answer: { type: "expression", expected: "x^2-6*x+2", variable: "x" },
          points: 1.5,
          solution: r`Les racines $x_1$ et $x_2$ sont non nulles car leur produit vaut $\dfrac{1}{2} \neq 0$. On réduit au même dénominateur :
$$\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{x_2 + x_1}{x_1 x_2} = \dfrac{x_1 + x_2}{x_1 x_2} = \dfrac{3}{\dfrac{1}{2}} = 3 \times 2 = 6.$$
De même,
$$\dfrac{1}{x_1} \times \dfrac{1}{x_2} = \dfrac{1}{x_1 x_2} = \dfrac{1}{\dfrac{1}{2}} = 2.$$
Notons $s = 6$ la somme et $p = 2$ le produit de $\dfrac{1}{x_1}$ et $\dfrac{1}{x_2}$. Deux réels de somme $s$ et de produit $p$ sont les racines du trinôme $x^2 - sx + p$. Ici, $\dfrac{1}{x_1}$ et $\dfrac{1}{x_2}$ sont donc les solutions de l'équation
$$x^2 - 6x + 2 = 0.$$
Vérification : son discriminant vaut $\Delta = (-6)^2 - 4 \times 1 \times 2 = 36 - 8 = 28 > 0$, elle admet bien deux solutions réelles dont la somme vaut $6$ et le produit $2$. Les solutions sont d'ailleurs $\dfrac{1}{x_1} = \dfrac{2}{3 - \sqrt{7}} = \dfrac{2(3 + \sqrt{7})}{9 - 7} = 3 + \sqrt{7}$ et $\dfrac{1}{x_2} = \dfrac{2}{3 + \sqrt{7}} = 3 - \sqrt{7}$, qui sont bien les deux racines de $x^2 - 6x + 2$ (leur somme vaut $6$ et leur produit $9 - 7 = 2$).
L'expression demandée est donc $x^2 - 6x + 2$, soit $x^2-6*x+2$.`,
          skills: ["Racines et coefficients", "Équation du second degré", "Fractions"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Le jardin rectangulaire
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Le jardin rectangulaire",
      statement: r`Un paysagiste souhaite réaliser un jardin rectangulaire de périmètre $58$ mètres et d'aire $180$ mètres carrés. On note $x$ et $y$ les dimensions de ce jardin, en mètres, avec $x \geqslant y > 0$. On rappelle que le périmètre d'un rectangle de dimensions $x$ et $y$ vaut $2(x + y)$ et que son aire vaut $xy$.`,
      questions: [
        {
          id: "9",
          label: "1.",
          prompt: r`Justifier que $x + y = 29$, puis exprimer l'aire du jardin en fonction de $x$ (on utilisera la lettre $x$ comme variable).`,
          answer: { type: "expression", expected: "x*(29-x)", variable: "x" },
          points: 1.5,
          solution: r`Le périmètre du jardin vaut $58$ mètres, donc
$$2(x + y) = 58 \iff x + y = 29.$$
On en déduit $y = 29 - x$. L'aire du rectangle vaut alors
$$\mathcal{A} = xy = x(29 - x) = 29x - x^2.$$
L'expression demandée en fonction de $x$ est donc $x(29 - x)$, soit $x*(29-x)$.
Remarquons que, comme $x \geqslant y > 0$ et $x + y = 29$, on a $14,5 \leqslant x < 29$ (la condition $x \geqslant y$ équivaut à $x \geqslant 29 - x$, soit $2x \geqslant 29$).`,
          skills: ["Modélisation", "Périmètre et aire", "Calcul littéral"],
        },
        {
          id: "10",
          label: "2.",
          prompt: r`Montrer que $x$ est solution de l'équation $x^2 - 29x + 180 = 0$, résoudre cette équation et donner la plus grande dimension du jardin.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 2,
          solution: r`L'aire du jardin vaut $180$ m$^2$, donc
$$x(29 - x) = 180 \iff 29x - x^2 = 180 \iff x^2 - 29x + 180 = 0.$$
Résolvons cette équation du second degré. Son discriminant vaut
$$\Delta = (-29)^2 - 4 \times 1 \times 180 = 841 - 720 = 121 = 11^2 > 0.$$
Elle admet donc deux solutions réelles distinctes :
$$x_1 = \dfrac{29 - 11}{2} = \dfrac{18}{2} = 9, \qquad x_2 = \dfrac{29 + 11}{2} = \dfrac{40}{2} = 20.$$
On vérifie que les deux valeurs conviennent : si $x = 20$, alors $y = 29 - 20 = 9$ et l'aire vaut $20 \times 9 = 180$ m$^2$ ; si $x = 9$, alors $y = 20$, ce qui contredit $x \geqslant y$. Compte tenu de la convention $x \geqslant y$, la seule solution acceptable est donc $x = 20$ et $y = 9$.
La plus grande dimension du jardin est donc $20$ mètres (l'autre vaut $9$ mètres).`,
          skills: ["Équation du second degré", "Discriminant", "Modélisation"],
        },
        {
          id: "11",
          label: "3.",
          prompt: r`Le paysagiste peut-il réaliser un jardin rectangulaire de périmètre $58$ m et d'aire $220$ m$^2$ ?`,
          options: [
            r`Oui : un rectangle de dimensions $22$ m et $7$ m convient.`,
            r`Non : pour un périmètre de $58$ m, l'aire maximale vaut $210,25$ m$^2$, donc $220$ m$^2$ est impossible.`,
            r`Oui : un rectangle de dimensions $20$ m et $11$ m convient.`,
            r`Non : pour un périmètre de $58$ m, l'aire maximale vaut $180$ m$^2$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Pour un périmètre de $58$ m, on a $x + y = 29$ et l'aire vaut
$$\mathcal{A}(x) = x(29 - x) = 29x - x^2.$$
Mettons ce trinôme sous forme canonique. On a $a = -1$, $b = 29$, donc l'abscisse du sommet vaut
$$\alpha = -\dfrac{b}{2a} = -\dfrac{29}{-2} = \dfrac{29}{2} = 14,5,$$
et la valeur maximale de l'aire est
$$\mathcal{A}(14,5) = 14,5 \times (29 - 14,5) = 14,5^2 = 210,25.$$
Plus précisément,
$$\mathcal{A}(x) = 210,25 - (x - 14,5)^2 \leqslant 210,25,$$
avec égalité lorsque $x = y = 14,5$ m (le jardin est alors un carré). L'aire maximale d'un rectangle de périmètre $58$ m est donc $210,25$ m$^2$ : une aire de $220$ m$^2$ est impossible.

Vérifions les autres propositions :
- la proposition 1 est fausse : un rectangle de dimensions $22$ m et $7$ m a pour périmètre $2(22 + 7) = 58$ m mais pour aire $22 \times 7 = 154$ m$^2 \neq 220$ m$^2$ ;
- la proposition 3 est fausse : un rectangle de dimensions $20$ m et $11$ m a pour périmètre $2(20 + 11) = 62$ m $\neq 58$ m ;
- la proposition 4 est fausse : $180$ m$^2$ est l'aire du jardin de la question 2, pas l'aire maximale.

La seule proposition vraie est donc la deuxième.`,
          skills: ["Forme canonique", "Maximum", "Optimisation", "Modélisation"],
        },
        {
          id: "12",
          label: "4.",
          prompt: r`Parmi tous les jardins rectangulaires de périmètre $58$ m, quel est celui dont l'aire est maximale ? Donner la valeur exacte de cette aire maximale, en mètres carrés.`,
          answer: { type: "numeric", value: 210.25, tolerance: 0 },
          points: 2,
          solution: r`Reprenons l'étude commencée à la question précédente : pour un rectangle de dimensions $x$ et $y$ telles que $x + y = 29$, l'aire vaut
$$\mathcal{A}(x) = x(29 - x) = 29x - x^2 = 210,25 - (x - 14,5)^2.$$
Cette écriture montre que, pour tout réel $x$,
$$\mathcal{A}(x) \leqslant 210,25,$$
avec égalité si et seulement si $x - 14,5 = 0$, c'est-à-dire $x = 14,5$. On a alors $y = 29 - x = 14,5$ également : le rectangle d'aire maximale est donc le carré de côté $14,5$ m.
Son aire vaut
$$\mathcal{A}(14,5) = 14,5^2 = \left(\dfrac{29}{2}\right)^2 = \dfrac{841}{4} = 210,25.$$
La valeur exacte demandée est donc $\dfrac{841}{4} = 210,25$ m$^2$.`,
          skills: ["Forme canonique", "Maximum", "Optimisation", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
