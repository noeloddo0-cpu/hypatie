import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Variables aléatoires n°1.
 * Trois exercices : gain d'un dé et espérance (7 pts) ; tirage simultané de
 * deux boules et transformation affine (6,5 pts) ; jeu équitable à paramètre m
 * avec expression de l'espérance et variance (6,5 pts). Dix questions.
 */
const exam: Exam = {
  id: "llg-1re-variables-aleatoires-1",
  levelId: "premiere",
  chapterId: "1re-variables-aleatoires",
  title: "Devoir type LLG / Henry-IV — Variables aléatoires (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : loi d'un gain associé à un dé, calcul d'espérance et de variance, tirage simultané de deux boules avec variable affine, jeu équitable avec paramètre et expression de l'espérance. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variables aléatoires",
    "Espérance",
    "Variance",
    "Jeu équitable",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Gain d'un dé
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Gain d'un dé et espérance",
      statement: r`On lance un dé cubique parfaitement équilibré. Les règles d'un jeu sont les suivantes :
- si le dé affiche $6$, le joueur gagne $6$ € ;
- si le dé affiche $4$ ou $5$, le joueur gagne $2$ € ;
- si le dé affiche $1$, $2$ ou $3$, le joueur perd $1$ € (c'est-à-dire qu'il gagne $-1$ €).

On note $X$ la variable aléatoire égale au gain algébrique du joueur, exprimé en euros.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la loi de probabilité de $X$, puis calculer $P(X = 2)$ sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.5,
          solution: r`Les valeurs prises par $X$ sont $-1$, $2$ et $6$. Comme le dé est équilibré, les six faces sont équiprobables et
$$P(X = 6) = \frac{1}{6}, \qquad P(X = 2) = \frac{2}{6} = \frac{1}{3}, \qquad P(X = -1) = \frac{3}{6} = \frac{1}{2}.$$
La loi de probabilité de $X$ est donc :

$$\begin{array}{c|ccc}
x_i & -1 & 2 & 6 \\ \hline
P(X = x_i) & \dfrac{1}{2} & \dfrac{1}{3} & \dfrac{1}{6}
\end{array}$$

On vérifie que la somme des probabilités vaut
$$\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3}{6} + \frac{2}{6} + \frac{1}{6} = 1.$$
La valeur demandée est $P(X = 2) = \dfrac{1}{3}$.`,
          skills: ["Loi de probabilité", "Équiprobabilité", "Variable aléatoire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'espérance $E(X)$ de la variable aléatoire $X$ sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 7 / 6 },
          points: 2,
          solution: r`Par définition de l'espérance,
$$E(X) = \sum_{i} x_i \times P(X = x_i) = (-1)\times\frac{1}{2} + 2\times\frac{1}{3} + 6\times\frac{1}{6}.$$
Calculons chaque terme :
$$(-1)\times\frac{1}{2} = -\frac{1}{2}, \qquad 2\times\frac{1}{3} = \frac{2}{3}, \qquad 6\times\frac{1}{6} = 1.$$
Donc
$$E(X) = -\frac{1}{2} + \frac{2}{3} + 1 = -\frac{3}{6} + \frac{4}{6} + \frac{6}{6} = \frac{7}{6}.$$
L'espérance de $X$ est donc
$$E(X) = \frac{7}{6} \approx 1{,}167.$$
En moyenne, sur un grand nombre de parties, le joueur gagne environ $1{,}17$ € par partie.`,
          skills: ["Espérance", "Loi de probabilité", "Fractions"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(X)$ de $X$ à l'aide de la formule de König-Huygens $V(X) = E(X^2) - (E(X))^2$.`,
          answer: { type: "numeric", value: 233 / 36 },
          points: 2,
          solution: r`Commençons par calculer $E(X^2)$, l'espérance de la variable $X^2$ :
$$E(X^2) = (-1)^2\times\frac{1}{2} + 2^2\times\frac{1}{3} + 6^2\times\frac{1}{6} = \frac{1}{2} + \frac{4}{3} + \frac{36}{6}.$$
Or $\dfrac{36}{6} = 6$, donc
$$E(X^2) = \frac{1}{2} + \frac{4}{3} + 6 = \frac{3}{6} + \frac{8}{6} + \frac{36}{6} = \frac{47}{6}.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = \frac{47}{6} - \left(\frac{7}{6}\right)^2 = \frac{47}{6} - \frac{49}{36}.$$
Mettons au dénominateur $36$ :
$$V(X) = \frac{47\times 6}{36} - \frac{49}{36} = \frac{282 - 49}{36} = \frac{233}{36}.$$
La variance de $X$ vaut donc
$$V(X) = \frac{233}{36} \approx 6{,}47.$$
On peut vérifier que $V(X) > 0$, comme pour toute variable aléatoire non constante.`,
          skills: ["Variance", "König-Huygens", "Espérance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Quelle affirmation concernant ce jeu est vraie ?`,
          options: [
            r`En moyenne, le joueur gagne environ $1{,}17$ € par partie : le jeu lui est favorable.`,
            r`Le jeu est équitable, car les gains et les pertes se compensent.`,
            r`Le joueur est certain de gagner de l'argent à chaque partie.`,
            r`L'espérance de gain est nulle.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`L'espérance calculée à la question 2 vaut $E(X) = \dfrac{7}{6} \approx 1{,}167 > 0$. Rappelons l'interprétation de l'espérance : si l'on répète un grand nombre de fois cette expérience, la moyenne des gains se rapproche de $E(X)$. Le jeu est donc favorable au joueur.

Examinons les affirmations :
- la première est vraie : $E(X) \approx 1{,}17$ € $> 0$, donc le jeu est favorable au joueur ;
- la deuxième est fausse : un jeu est équitable lorsque $E(X) = 0$, ce qui n'est pas le cas ici ($E(X) = \dfrac{7}{6} \neq 0$) ;
- la troisième est fausse : le joueur peut perdre $1$ € lorsqu'il obtient $1$, $2$ ou $3$ ; l'espérance décrit une moyenne sur un grand nombre de parties, pas le résultat certain d'une partie ;
- la quatrième est fausse, puisque $E(X) = \dfrac{7}{6} \neq 0$.

La seule affirmation vraie est donc la première.`,
          skills: ["Espérance", "Interprétation", "Jeu équitable"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Tirage simultané de deux boules
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Tirage simultané et transformation affine",
      statement: r`Une urne contient $4$ boules blanches et $2$ boules noires, indiscernables au toucher. On tire simultanément deux boules de l'urne.

On note $X$ la variable aléatoire égale au nombre de boules blanches tirées, et $Y$ la variable aléatoire définie par $Y = 2 - X$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(X = 1)$, probabilité de tirer exactement une boule blanche et une boule noire.`,
          answer: { type: "numeric", value: 8 / 15 },
          points: 1.5,
          solution: r`L'urne contient $6$ boules et l'on en tire $2$ simultanément. Il y a
$$\binom{6}{2} = \frac{6\times 5}{2} = 15$$
paires de boules possibles, toutes équiprobables.

Pour obtenir exactement une boule blanche et une boule noire, on choisit une boule blanche parmi les $4$ et une boule noire parmi les $2$, soit
$$4\times 2 = 8$$
paires favorables. Ainsi,
$$P(X = 1) = \frac{8}{15}.$$
On peut vérifier les autres valeurs : $P(X = 0) = \dfrac{1}{15}$ (les deux boules noires) et $P(X = 2) = \dfrac{6}{15} = \dfrac{2}{5}$ (les deux boules blanches), et
$$\frac{1}{15} + \frac{8}{15} + \frac{6}{15} = \frac{15}{15} = 1.$$
La valeur demandée est $P(X = 1) = \dfrac{8}{15}$.`,
          skills: ["Dénombrement", "Équiprobabilité", "Loi de probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la loi de probabilité de $X$, puis calculer son espérance $E(X)$.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 2,
          solution: r`La variable $X$ prend les valeurs $0$, $1$ et $2$. D'après la question précédente et le calcul des cas restants,
$$P(X = 0) = \frac{\binom{2}{2}}{\binom{6}{2}} = \frac{1}{15}, \qquad P(X = 1) = \frac{8}{15}, \qquad P(X = 2) = \frac{\binom{4}{2}}{\binom{6}{2}} = \frac{6}{15} = \frac{2}{5}.$$
La loi de $X$ est donc :

$$\begin{array}{c|ccc}
x_i & 0 & 1 & 2 \\ \hline
P(X = x_i) & \dfrac{1}{15} & \dfrac{8}{15} & \dfrac{2}{5}
\end{array}$$

Calculons l'espérance :
$$E(X) = 0\times\frac{1}{15} + 1\times\frac{8}{15} + 2\times\frac{2}{5} = \frac{8}{15} + \frac{4}{5} = \frac{8}{15} + \frac{12}{15} = \frac{20}{15} = \frac{4}{3}.$$
Ainsi,
$$E(X) = \frac{4}{3}.$$
On pouvait aussi remarquer que $E(X) = 2\times\dfrac{4}{6} = \dfrac{4}{3}$, car chaque boule a la même chance d'être tirée.`,
          skills: ["Loi de probabilité", "Espérance", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $E(Y)$, l'espérance de $Y = 2 - X$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`Par linéarité de l'espérance, pour tous réels $a$ et $b$,
$$E(aX + b) = aE(X) + b.$$
Ici $Y = 2 - X = (-1)\times X + 2$, donc
$$E(Y) = -E(X) + 2 = -\frac{4}{3} + 2 = -\frac{4}{3} + \frac{6}{3} = \frac{2}{3}.$$
Ainsi,
$$E(Y) = \frac{2}{3}.$$
On peut vérifier directement : $Y$ prend les valeurs $2$, $1$ et $0$ avec les probabilités $\dfrac{1}{15}$, $\dfrac{8}{15}$ et $\dfrac{2}{5}$, donc
$$E(Y) = 2\times\frac{1}{15} + 1\times\frac{8}{15} + 0\times\frac{2}{5} = \frac{2+8}{15} = \frac{10}{15} = \frac{2}{3}.$$`,
          skills: ["Linéarité de l'espérance", "Transformation affine", "Espérance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$P(X = 2) = \dfrac{2}{5}$.`,
            r`$V(X) = \dfrac{16}{45}$.`,
            r`$V(Y) = -\dfrac{16}{45}$.`,
            r`$\sigma(X) = \dfrac{4}{45}$.`,
            r`$E(3X + 1) = 5$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`Reprenons chaque affirmation.

- $P(X = 2)$ est la probabilité de tirer deux boules blanches : $P(X = 2) = \dfrac{\binom{4}{2}}{\binom{6}{2}} = \dfrac{6}{15} = \dfrac{2}{5}$. L'affirmation 1 est vraie.
- Calculons $E(X^2)$ :
$$E(X^2) = 0^2\times\frac{1}{15} + 1^2\times\frac{8}{15} + 2^2\times\frac{2}{5} = \frac{8}{15} + \frac{8}{5} = \frac{8}{15} + \frac{24}{15} = \frac{32}{15}.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = \frac{32}{15} - \left(\frac{4}{3}\right)^2 = \frac{32}{15} - \frac{16}{9}.$$
Mettons au dénominateur $45$ :
$$V(X) = \frac{96}{45} - \frac{80}{45} = \frac{16}{45}.$$
L'affirmation 2 est vraie.
- Pour $Y = -X + 2$, on sait que $V(aX + b) = a^2V(X)$. Ici $a = -1$, donc $V(Y) = (-1)^2V(X) = V(X) = \dfrac{16}{45} > 0$. Une variance ne peut jamais être négative : l'affirmation 3 est fausse.
- L'écart type est la racine carrée de la variance :
$$\sigma(X) = \sqrt{\frac{16}{45}} = \frac{4}{3\sqrt{5}} = \frac{4\sqrt{5}}{15},$$
et non $\dfrac{4}{45}$. L'affirmation 4 est fausse.
- Par linéarité de l'espérance,
$$E(3X + 1) = 3E(X) + 1 = 3\times\frac{4}{3} + 1 = 4 + 1 = 5.$$
L'affirmation 5 est vraie.

Les affirmations vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Variance", "Écart type", "Linéarité de l'espérance", "König-Huygens"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Jeu équitable avec paramètre m
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Jeu équitable avec paramètre",
      statement: r`On lance un dé cubique équilibré. Un joueur reçoit :
- $6$ € si le dé affiche $6$ ;
- il perd $m$ € si le dé affiche un autre numéro, où $m$ est un réel strictement positif fixé.

On note $X$ la variable aléatoire égale au gain algébrique du joueur, en euros. On dit que le jeu est équitable lorsque $E(X) = 0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer l'espérance $E(X)$ en fonction de $m$ (on utilisera la lettre $m$ comme variable).`,
          answer: { type: "expression", expected: "(6-5*m)/6", variable: "m" },
          points: 2,
          solution: r`La variable aléatoire $X$ prend deux valeurs :
- $6$, lorsque le dé affiche $6$, avec la probabilité $\dfrac{1}{6}$ ;
- $-m$, lorsque le dé affiche un autre numéro, avec la probabilité $\dfrac{5}{6}$.

Par définition de l'espérance,
$$E(X) = 6\times\frac{1}{6} + (-m)\times\frac{5}{6} = 1 - \frac{5m}{6}.$$
En réduisant au même dénominateur,
$$E(X) = \frac{6 - 5m}{6}.$$
L'expression demandée en fonction de $m$ est donc
$$E(X) = \frac{6 - 5m}{6}\quad\left(\text{soit } 1 - \frac{5}{6}m\right).$$
On vérifie que pour $m = 0$, $E(X) = 1$ : le joueur gagne $6$ € avec la probabilité $\dfrac{1}{6}$, ce qui donne bien une espérance de $1$ €.`,
          skills: ["Espérance", "Loi de probabilité", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur de $m$ pour laquelle le jeu est équitable.`,
          answer: { type: "numeric", value: 1.2 },
          points: 1.5,
          solution: r`Le jeu est équitable si et seulement si $E(X) = 0$, c'est-à-dire
$$\frac{6 - 5m}{6} = 0 \iff 6 - 5m = 0 \iff 5m = 6 \iff m = \frac{6}{5} = 1{,}2.$$
Ainsi, le jeu est équitable pour
$$m = \frac{6}{5} = 1{,}2.$$
Vérification :
$$E(X) = 6\times\frac{1}{6} - \frac{6}{5}\times\frac{5}{6} = 1 - 1 = 0.$$
Le joueur perd $1{,}20$ € sur chacune des $5$ faces autres que $6$, et gagne $6$ € sur la face $6$.`,
          skills: ["Jeu équitable", "Équation", "Espérance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On se place dans le cas équitable $m = \dfrac{6}{5}$. Calculer la variance $V(X)$ du gain.`,
          answer: { type: "numeric", value: 7.2 },
          points: 1.5,
          solution: r`Pour $m = \dfrac{6}{5}$, la variable $X$ prend la valeur $6$ avec la probabilité $\dfrac{1}{6}$ et la valeur $-\dfrac{6}{5}$ avec la probabilité $\dfrac{5}{6}$. On sait que $E(X) = 0$.

Calculons $E(X^2)$ :
$$E(X^2) = 6^2\times\frac{1}{6} + \left(-\frac{6}{5}\right)^2\times\frac{5}{6} = 36\times\frac{1}{6} + \frac{36}{25}\times\frac{5}{6}.$$
Or
$$36\times\frac{1}{6} = 6, \qquad \frac{36}{25}\times\frac{5}{6} = \frac{36\times 5}{25\times 6} = \frac{6}{5} = 1{,}2.$$
Donc
$$E(X^2) = 6 + \frac{6}{5} = \frac{30}{5} + \frac{6}{5} = \frac{36}{5}.$$
D'après la formule de König-Huygens, comme $E(X) = 0$,
$$V(X) = E(X^2) - (E(X))^2 = \frac{36}{5} - 0 = \frac{36}{5} = 7{,}2.$$
La variance du gain vaut donc $V(X) = \dfrac{36}{5} = 7{,}2$.`,
          skills: ["Variance", "König-Huygens", "Jeu équitable", "Puissances"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On suppose maintenant que $m = 2$. Quelle affirmation est vraie ?`,
          options: [
            r`L'espérance vaut $-\dfrac{2}{3}$ € : le jeu est défavorable au joueur.`,
            r`L'espérance vaut $\dfrac{2}{3}$ € : le jeu est favorable au joueur.`,
            r`Le jeu est équitable.`,
            r`Le joueur est certain de perdre $2$ €.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour $m = 2$, la formule de la question 1 donne
$$E(X) = \frac{6 - 5\times 2}{6} = \frac{6 - 10}{6} = \frac{-4}{6} = -\frac{2}{3}.$$
Comme $E(X) = -\dfrac{2}{3} < 0$, le jeu est défavorable au joueur : en moyenne, il perd environ $0{,}67$ € par partie.

Examinons les affirmations :
- la première est vraie : $E(X) = -\dfrac{2}{3} < 0$, le jeu est défavorable au joueur ;
- la deuxième est fausse : le signe de l'espérance est négatif et non positif ;
- la troisième est fausse : l'espérance n'est pas nulle ;
- la quatrième est fausse : si le dé affiche $6$, le joueur gagne $6$ € ; l'espérance n'est qu'une moyenne théorique sur un grand nombre de parties.

La seule affirmation vraie est donc la première.`,
          skills: ["Espérance", "Interprétation", "Jeu équitable"],
        },
      ],
    },
  ],
};

export default exam;
