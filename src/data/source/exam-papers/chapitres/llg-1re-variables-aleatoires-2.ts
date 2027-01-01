import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Variables aléatoires n°2.
 * Trois exercices (12 questions) : trois lancers de pièce équilibrée (7 pts) ;
 * deux tirages sans remise dans une urne et variable affine (6,5 pts) ;
 * urne paramétrée, espérance en fonction de n et jeu équitable (6,5 pts).
 */
const exam: Exam = {
  id: "llg-1re-variables-aleatoires-2",
  levelId: "premiere",
  chapterId: "1re-variables-aleatoires",
  title: "Devoir type LLG / Henry-IV — Variables aléatoires (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : loi du nombre de piles sur trois lancers, espérance et variance, tirages sans remise et variable affine, urne paramétrée avec expression de l'espérance et seuil d'équité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variables aléatoires",
    "Espérance",
    "Variance",
    "König-Huygens",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Trois lancers de pièce équilibrée
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Trois lancers de pièce équilibrée",
      statement: r`On lance trois fois de suite une pièce de monnaie équilibrée, de façon indépendante. On note $X$ la variable aléatoire égale au nombre de « pile » obtenus à l'issue des trois lancers.

Les huit résultats possibles (PPP, PPF, PFP, FPP, PFF, FPF, FFP, FFF) sont équiprobables.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(X = 2)$, probabilité d'obtenir exactement deux fois « pile ».`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.5,
          solution: r`Les issues donnant exactement deux fois « pile » sont PPF, PFP et FPP : il y en a $3$. Comme les $8$ issues sont équiprobables,
$$P(X = 2) = \frac{3}{8}.$$
On peut aussi utiliser un arbre pondéré : chaque chemin a pour probabilité $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$, et il y a $3$ chemins favorables.
Ainsi,
$$P(X = 2) = \frac{3}{8} = 0{,}375.$$`,
          skills: ["Loi de probabilité", "Équiprobabilité", "Arbre pondéré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la loi de probabilité de $X$, puis calculer son espérance $E(X)$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.75,
          solution: r`La variable $X$ prend les valeurs $0$, $1$, $2$ et $3$.
- $X = 0$ correspond à l'issue FFF : $P(X = 0) = \dfrac{1}{8}$.
- $X = 1$ correspond aux issues PFF, FPF, FFP : $P(X = 1) = \dfrac{3}{8}$.
- $X = 2$ correspond aux issues PPF, PFP, FPP : $P(X = 2) = \dfrac{3}{8}$.
- $X = 3$ correspond à l'issue PPP : $P(X = 3) = \dfrac{1}{8}$.

La loi de $X$ est donc :

$$\begin{array}{c|cccc}
x_i & 0 & 1 & 2 & 3 \\ \hline
P(X = x_i) & \dfrac{1}{8} & \dfrac{3}{8} & \dfrac{3}{8} & \dfrac{1}{8}
\end{array}$$

On vérifie : $\dfrac{1+3+3+1}{8} = \dfrac{8}{8} = 1$. Par définition de l'espérance,
$$E(X) = 0\times\frac{1}{8} + 1\times\frac{3}{8} + 2\times\frac{3}{8} + 3\times\frac{1}{8} = \frac{3}{8} + \frac{6}{8} + \frac{3}{8} = \frac{12}{8} = \frac{3}{2}.$$
Ainsi,
$$E(X) = \frac{3}{2} = 1{,}5.$$`,
          skills: ["Loi de probabilité", "Espérance", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(X)$ de $X$.`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 1.75,
          solution: r`Calculons d'abord $E(X^2)$ :
$$E(X^2) = 0^2\times\frac{1}{8} + 1^2\times\frac{3}{8} + 2^2\times\frac{3}{8} + 3^2\times\frac{1}{8} = \frac{3}{8} + \frac{12}{8} + \frac{9}{8} = \frac{24}{8} = 3.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = 3 - \left(\frac{3}{2}\right)^2 = 3 - \frac{9}{4} = \frac{12}{4} - \frac{9}{4} = \frac{3}{4}.$$
La variance de $X$ vaut donc
$$V(X) = \frac{3}{4} = 0{,}75.$$
L'écart type vaut $\sigma(X) = \sqrt{\dfrac{3}{4}} = \dfrac{\sqrt{3}}{2} \approx 0{,}866$.`,
          skills: ["Variance", "König-Huygens", "Écart type"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`L'écart type de $X$ est $\dfrac{\sqrt{3}}{2}$.`,
            r`$V(X) = \dfrac{9}{4}$.`,
            r`$P(X \geqslant 2) = \dfrac{1}{2}$.`,
            r`$E(2X - 1) = 2$.`,
            r`$X$ ne peut pas prendre la valeur $0$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2,
          solution: r`Reprenons les résultats précédents : $E(X) = \dfrac{3}{2}$ et $V(X) = \dfrac{3}{4}$.

- L'écart type est $\sigma(X) = \sqrt{V(X)} = \sqrt{\dfrac{3}{4}} = \dfrac{\sqrt{3}}{2}$. L'affirmation 1 est vraie.
- On a $V(X) = \dfrac{3}{4}$ et non $\dfrac{9}{4}$ (c'est $(E(X))^2$ qui vaut $\dfrac{9}{4}$). L'affirmation 2 est fausse.
- $P(X\geqslant 2) = P(X = 2) + P(X = 3) = \dfrac{3}{8} + \dfrac{1}{8} = \dfrac{4}{8} = \dfrac{1}{2}$. L'affirmation 3 est vraie.
- Par linéarité de l'espérance,
$$E(2X - 1) = 2E(X) - 1 = 2\times\frac{3}{2} - 1 = 3 - 1 = 2.$$
L'affirmation 4 est vraie.
- $X = 0$ lorsque la pièce donne trois fois « face », ce qui a pour probabilité $\dfrac{1}{8} > 0$. L'affirmation 5 est fausse.

Les affirmations vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Écart type", "Variance", "Linéarité de l'espérance", "Loi de probabilité"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Deux tirages sans remise
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Deux tirages sans remise et variable affine",
      statement: r`Une urne contient $3$ boules rouges et $2$ boules bleues, indiscernables au toucher. On tire successivement deux boules, sans remise.

On note $X$ la variable aléatoire égale au nombre de boules rouges tirées, et l'on pose $Y = 5X - 2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la probabilité $P(X = 1)$ ?`,
          options: [
            r`$\dfrac{1}{5}$`,
            r`$\dfrac{3}{10}$`,
            r`$\dfrac{3}{5}$`,
            r`$\dfrac{2}{5}$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`La variable $X$ compte le nombre de boules rouges parmi les deux boules tirées.
- $X = 2$ : les deux boules sont rouges, donc
$$P(X = 2) = \frac{3}{5}\times\frac{2}{4} = \frac{6}{20} = \frac{3}{10}.$$
- $X = 0$ : les deux boules sont bleues, donc
$$P(X = 0) = \frac{2}{5}\times\frac{1}{4} = \frac{2}{20} = \frac{1}{10}.$$
- $X = 1$ : exactement une boule rouge et une boule bleue (dans un ordre ou dans l'autre). Donc
$$P(X = 1) = 1 - P(X = 0) - P(X = 2) = 1 - \frac{1}{10} - \frac{3}{10} = \frac{6}{10} = \frac{3}{5}.$$
On peut aussi calculer directement :
$$P(RB) + P(BR) = \frac{3}{5}\times\frac{2}{4} + \frac{2}{5}\times\frac{3}{4} = \frac{6}{20} + \frac{6}{20} = \frac{12}{20} = \frac{3}{5}.$$
La bonne réponse est donc la troisième proposition : $P(X = 1) = \dfrac{3}{5}$.`,
          skills: ["Tirages sans remise", "Loi de probabilité", "Événement contraire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'espérance $E(X)$.`,
          answer: { type: "numeric", value: 6 / 5 },
          points: 1.75,
          solution: r`La loi de $X$ est donnée par
$$P(X = 0) = \frac{1}{10}, \qquad P(X = 1) = \frac{3}{5} = \frac{6}{10}, \qquad P(X = 2) = \frac{3}{10}.$$
Par définition de l'espérance,
$$E(X) = 0\times\frac{1}{10} + 1\times\frac{3}{5} + 2\times\frac{3}{10} = \frac{3}{5} + \frac{6}{10} = \frac{6}{10} + \frac{6}{10} = \frac{12}{10} = \frac{6}{5}.$$
Ainsi,
$$E(X) = \frac{6}{5} = 1{,}2.$$
On peut vérifier ce résultat par un raisonnement de symétrie : chaque boule a la même chance d'être tirée au premier comme au deuxième tirage, donc le nombre moyen de boules rouges tirées vaut $2\times\dfrac{3}{5} = \dfrac{6}{5}$.`,
          skills: ["Espérance", "Loi de probabilité", "Symétrie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la variance $V(X)$.`,
          answer: { type: "numeric", value: 9 / 25 },
          points: 1.75,
          solution: r`Calculons d'abord $E(X^2)$ :
$$E(X^2) = 0^2\times\frac{1}{10} + 1^2\times\frac{3}{5} + 2^2\times\frac{3}{10} = \frac{3}{5} + \frac{12}{10} = \frac{6}{10} + \frac{12}{10} = \frac{18}{10} = \frac{9}{5}.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = \frac{9}{5} - \left(\frac{6}{5}\right)^2 = \frac{9}{5} - \frac{36}{25} = \frac{45}{25} - \frac{36}{25} = \frac{9}{25}.$$
Ainsi,
$$V(X) = \frac{9}{25} = 0{,}36.$$
On remarque que l'écart type vaut $\sigma(X) = \sqrt{\dfrac{9}{25}} = \dfrac{3}{5} = 0{,}6$.`,
          skills: ["Variance", "König-Huygens", "Écart type"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On pose $Y = 5X - 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$E(Y) = 4$.`,
            r`$V(Y) = 9$.`,
            r`$\sigma(Y) = 3$.`,
            r`$E(Y) = 6$.`,
            r`$V(Y) = 45$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`On sait que $E(X) = \dfrac{6}{5}$ et $V(X) = \dfrac{9}{25}$.

- Par linéarité de l'espérance,
$$E(Y) = E(5X - 2) = 5E(X) - 2 = 5\times\frac{6}{5} - 2 = 6 - 2 = 4.$$
L'affirmation 1 est vraie et l'affirmation 4 est fausse.
- Pour la variance, on utilise la propriété $V(aX + b) = a^2V(X)$ pour tous réels $a$ et $b$. Ici $a = 5$ et $b = -2$, donc
$$V(Y) = 5^2\times V(X) = 25\times\frac{9}{25} = 9.$$
L'affirmation 2 est vraie et l'affirmation 5 est fausse (on aurait $V(Y) = 45$ si l'on avait multiplié par $5$ au lieu de $25$).
- L'écart type est la racine carrée de la variance :
$$\sigma(Y) = \sqrt{V(Y)} = \sqrt{9} = 3.$$
L'affirmation 3 est vraie. On vérifie aussi que $\sigma(Y) = |5|\sigma(X) = 5\times\dfrac{3}{5} = 3$.

Les affirmations vraies sont donc la première, la deuxième et la troisième.`,
          skills: ["Linéarité de l'espérance", "Variance", "Écart type", "Transformation affine"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Urne paramétrée et jeu équitable
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Urne paramétrée et jeu équitable",
      statement: r`Soit $n$ un entier naturel non nul. Une urne contient $3$ jetons gagnants et $n$ jetons perdants, indiscernables au toucher. On tire un jeton au hasard dans l'urne.

Si le jeton est gagnant, le joueur reçoit $5$ € ; s'il est perdant, il perd $1$ €. On note $X_n$ la variable aléatoire égale au gain algébrique du joueur, en euros.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer l'espérance $E(X_n)$ en fonction de $n$ (on utilisera la lettre $n$ comme variable).`,
          answer: { type: "expression", expected: "(15-n)/(n+3)", variable: "n" },
          points: 2,
          solution: r`L'urne contient $3$ jetons gagnants et $n$ jetons perdants, soit $n + 3$ jetons en tout. Donc
$$P(X_n = 5) = \frac{3}{n+3}, \qquad P(X_n = -1) = \frac{n}{n+3}.$$
Par définition de l'espérance,
$$E(X_n) = 5\times\frac{3}{n+3} + (-1)\times\frac{n}{n+3} = \frac{15}{n+3} - \frac{n}{n+3} = \frac{15 - n}{n+3}.$$
L'expression demandée en fonction de $n$ est donc
$$E(X_n) = \frac{15 - n}{n+3}.$$
On vérifie que pour $n = 3$, $E(X_3) = \dfrac{12}{6} = 2$ : il y a alors autant de jetons gagnants que de perdants, et $E(X_3) = \dfrac{1}{2}\times 5 - \dfrac{1}{2}\times 1 = 2$.`,
          skills: ["Espérance", "Expression littérale", "Urne"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'entier naturel non nul $n$ pour lequel le jeu est équitable.`,
          answer: { type: "numeric", value: 15, tolerance: 0 },
          points: 1.5,
          solution: r`Le jeu est équitable si et seulement si $E(X_n) = 0$, c'est-à-dire
$$\frac{15 - n}{n+3} = 0.$$
Comme $n + 3 > 0$ pour tout entier $n \geqslant 1$, cette équation équivaut à
$$15 - n = 0 \iff n = 15.$$
Ainsi, le jeu est équitable pour
$$n = 15.$$
Vérification : pour $n = 15$, il y a $3$ jetons gagnants et $15$ jetons perdants sur $18$ jetons, donc
$$E(X_{15}) = 5\times\frac{3}{18} - 1\times\frac{15}{18} = \frac{15}{18} - \frac{15}{18} = 0.$$
Le jeu est bien équitable.`,
          skills: ["Jeu équitable", "Équation", "Espérance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour $n = 15$, calculer la variance $V(X_{15})$ du gain.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $n = 15$, l'urne contient $3$ jetons gagnants et $15$ jetons perdants, soit $18$ jetons. Ainsi,
$$P(X_{15} = 5) = \frac{3}{18} = \frac{1}{6}, \qquad P(X_{15} = -1) = \frac{15}{18} = \frac{5}{6}.$$
On a déjà vérifié que $E(X_{15}) = 0$. Calculons $E(X_{15}^2)$ :
$$E(X_{15}^2) = 5^2\times\frac{1}{6} + (-1)^2\times\frac{5}{6} = \frac{25}{6} + \frac{5}{6} = \frac{30}{6} = 5.$$
D'après la formule de König-Huygens,
$$V(X_{15}) = E(X_{15}^2) - (E(X_{15}))^2 = 5 - 0^2 = 5.$$
La variance du gain vaut donc
$$V(X_{15}) = 5.$$
L'écart type vaut $\sigma(X_{15}) = \sqrt{5} \approx 2{,}236$.`,
          skills: ["Variance", "König-Huygens", "Jeu équitable"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On suppose maintenant que $n = 12$. Quelle affirmation est vraie ?`,
          options: [
            r`$E(X_{12}) = \dfrac{1}{5} > 0$ : le jeu est favorable au joueur.`,
            r`$E(X_{12}) = -\dfrac{1}{5} < 0$ : le jeu est défavorable au joueur.`,
            r`Le jeu est équitable pour $n = 12$.`,
            r`$E(X_{12}) = \dfrac{1}{5}$ et le jeu est défavorable au joueur.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour $n = 12$, la formule de la question 1 donne
$$E(X_{12}) = \frac{15 - 12}{12 + 3} = \frac{3}{15} = \frac{1}{5} = 0{,}2.$$
Comme $E(X_{12}) = \dfrac{1}{5} > 0$, le jeu est favorable au joueur : en moyenne, il gagne $0{,}20$ € par partie.

Examinons les affirmations :
- la première est vraie : $E(X_{12}) = \dfrac{1}{5} > 0$, donc le jeu est favorable au joueur ;
- la deuxième est fausse : le signe de l'espérance est positif, pas négatif ;
- la troisième est fausse : le jeu n'est équitable que pour $n = 15$ ;
- la quatrième est fausse : la valeur de l'espérance est juste, mais l'interprétation est inversée.

La seule affirmation vraie est donc la première.`,
          skills: ["Espérance", "Interprétation", "Jeu équitable"],
        },
      ],
    },
  ],
};

export default exam;
