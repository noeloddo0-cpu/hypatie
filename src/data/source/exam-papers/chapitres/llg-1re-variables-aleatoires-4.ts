import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Variables aléatoires n°4.
 * Problème de synthèse en trois exercices (12 questions) réinvestissant le
 * second degré : dé truqué et calcul de moments (6,5 pts), fonction
 * f(x) = E((X-x)^2) et optimisation (7 pts), jeu à deux étapes et jeu équitable (6,5 pts).
 */
const exam: Exam = {
  id: "llg-1re-variables-aleatoires-4",
  levelId: "premiere",
  chapterId: "1re-variables-aleatoires",
  title: "Devoir type LLG / Henry-IV — Variables aléatoires (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Problème de synthèse : trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : dé truqué et moments, fonction de la moyenne des carrés et optimisation par le second degré, jeu en deux étapes et prix d'équité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variables aléatoires",
    "Espérance",
    "Variance",
    "Second degré",
    "Synthèse",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Dé truqué et moments
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Dé truqué et calcul de moments",
      statement: r`On considère un dé cubique truqué dont les faces sont numérotées de $1$ à $6$. Pour tout entier $k \in \{1\,;2\,;3\,;4\,;5\,;6\}$, la probabilité d'obtenir la face numérotée $k$ est proportionnelle à $k$ :
$$P(X = k) = \frac{k}{21},$$
où $X$ désigne la variable aléatoire égale au numéro obtenu.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Vérifier que la loi de probabilité de $X$ est bien définie, puis calculer l'espérance $E(X)$.`,
          answer: { type: "numeric", value: 13 / 3 },
          points: 1.75,
          solution: r`Vérifions d'abord que la somme des probabilités vaut $1$ :
$$\sum_{k=1}^{6} P(X = k) = \frac{1 + 2 + 3 + 4 + 5 + 6}{21} = \frac{21}{21} = 1.$$
Comme de plus chaque probabilité est positive, la loi est bien définie.

Calculons l'espérance :
$$E(X) = \sum_{k=1}^{6} k\times P(X = k) = \sum_{k=1}^{6} \frac{k^2}{21} = \frac{1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2}{21}.$$
Or
$$1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2 = 1 + 4 + 9 + 16 + 25 + 36 = 91.$$
Ainsi,
$$E(X) = \frac{91}{21} = \frac{13}{3}.$$
L'espérance du numéro obtenu est donc $E(X) = \dfrac{13}{3} \approx 4{,}333$. On remarque qu'elle est bien supérieure à $3{,}5$, l'espérance d'un dé équilibré, ce qui est cohérent avec le fait que les grandes faces sont favorisées.`,
          skills: ["Loi de probabilité", "Espérance", "Somme des carrés"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(X)$ de $X$.`,
          answer: { type: "numeric", value: 20 / 9 },
          points: 1.75,
          solution: r`Commençons par calculer $E(X^2)$ :
$$E(X^2) = \sum_{k=1}^{6} k^2\times P(X = k) = \sum_{k=1}^{6} \frac{k^3}{21} = \frac{1^3 + 2^3 + 3^3 + 4^3 + 5^3 + 6^3}{21}.$$
Or
$$1 + 8 + 27 + 64 + 125 + 216 = 441,$$
donc
$$E(X^2) = \frac{441}{21} = 21.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = 21 - \left(\frac{13}{3}\right)^2 = 21 - \frac{169}{9} = \frac{189}{9} - \frac{169}{9} = \frac{20}{9}.$$
Ainsi,
$$V(X) = \frac{20}{9}.$$
On peut vérifier que $V(X) > 0$, ce qui est normal puisque $X$ n'est pas constante.`,
          skills: ["Variance", "König-Huygens", "Somme des cubes"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer l'écart type $\sigma(X)$ de $X$ et donner sa valeur exacte.`,
          answer: { type: "numeric", value: (2 * Math.sqrt(5)) / 3 },
          points: 1.5,
          solution: r`L'écart type est la racine carrée de la variance :
$$\sigma(X) = \sqrt{V(X)} = \sqrt{\frac{20}{9}} = \frac{\sqrt{20}}{3} = \frac{2\sqrt{5}}{3}.$$
Ainsi,
$$\sigma(X) = \frac{2\sqrt{5}}{3} \approx 1{,}491.$$
On peut vérifier que $\sigma(X)^2 = \dfrac{4\times 5}{9} = \dfrac{20}{9} = V(X)$. L'écart type mesure la dispersion autour de l'espérance : il est du même ordre de grandeur que celui d'un dé équilibré, dont l'écart type vaut environ $1{,}708$.`,
          skills: ["Écart type", "Variance", "Racine carrée"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On pose $Y = 2X - 5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$P(X = 3) = \dfrac{1}{3}$.`,
            r`$E(Y) = \dfrac{11}{3}$.`,
            r`$V(Y) = \dfrac{40}{9}$.`,
            r`$\sigma(Y) = \dfrac{4\sqrt{5}}{3}$.`,
            r`$E(X^2) = 21$.`,
          ],
          answer: { type: "multi", correct: [1, 3, 4] },
          points: 1.5,
          solution: r`Reprenons les résultats des questions précédentes : $E(X) = \dfrac{13}{3}$, $E(X^2) = 21$, $V(X) = \dfrac{20}{9}$ et $\sigma(X) = \dfrac{2\sqrt{5}}{3}$.

- $P(X = 3) = \dfrac{3}{21} = \dfrac{1}{7}$, et non $\dfrac{1}{3}$. L'affirmation 1 est fausse.
- Par linéarité de l'espérance,
$$E(Y) = E(2X - 5) = 2E(X) - 5 = 2\times\frac{13}{3} - 5 = \frac{26}{3} - \frac{15}{3} = \frac{11}{3}.$$
L'affirmation 2 est vraie.
- Pour la variance, $V(aX + b) = a^2V(X)$ avec $a = 2$, donc
$$V(Y) = 2^2\times V(X) = 4\times\frac{20}{9} = \frac{80}{9}.$$
L'affirmation 3, qui propose $\dfrac{40}{9}$, est fausse.
- L'écart type est $\sigma(Y) = |2|\times\sigma(X) = 2\times\dfrac{2\sqrt{5}}{3} = \dfrac{4\sqrt{5}}{3}$. On vérifie que $\sigma(Y)^2 = \dfrac{16\times 5}{9} = \dfrac{80}{9} = V(Y)$. L'affirmation 4 est vraie.
- D'après la question 2, $E(X^2) = 21$. L'affirmation 5 est vraie.

Les affirmations vraies sont donc la deuxième, la quatrième et la cinquième.`,
          skills: ["Linéarité de l'espérance", "Variance", "Écart type", "Transformation affine"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Fonction f(x) = E((X-x)^2)
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Autour de la fonction f(x) = E((X − x)²)",
      statement: r`Soit $X$ une variable aléatoire dont la loi de probabilité est la suivante :

$$\begin{array}{c|ccc}
x_i & 0 & 2 & 4 \\ \hline
P(X = x_i) & \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{4}
\end{array}$$

Pour tout réel $x$, on pose
$$f(x) = E\bigl((X - x)^2\bigr).$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que, pour tout réel $x$, $f(x) = x^2 - 4x + 6$. Donner l'expression développée de $f(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2-4*x+6", variable: "x" },
          points: 1.75,
          solution: r`Par définition de l'espérance d'une fonction de $X$,
$$f(x) = (0 - x)^2\times\frac{1}{4} + (2 - x)^2\times\frac{1}{2} + (4 - x)^2\times\frac{1}{4}.$$
Développons chaque terme :
$$(0 - x)^2\times\frac{1}{4} = \frac{x^2}{4},$$
$$(2 - x)^2\times\frac{1}{2} = \frac{1}{2}(4 - 4x + x^2) = 2 - 2x + \frac{x^2}{2},$$
$$(4 - x)^2\times\frac{1}{4} = \frac{1}{4}(16 - 8x + x^2) = 4 - 2x + \frac{x^2}{4}.$$
En additionnant,
$$f(x) = \frac{x^2}{4} + 2 - 2x + \frac{x^2}{2} + 4 - 2x + \frac{x^2}{4} = \left(\frac{1}{4} + \frac{1}{2} + \frac{1}{4}\right)x^2 - 4x + 6.$$
Or $\dfrac{1}{4} + \dfrac{1}{2} + \dfrac{1}{4} = 1$, donc
$$f(x) = x^2 - 4x + 6.$$
L'expression demandée est donc $f(x) = x^2 - 4x + 6$.

On peut aussi vérifier ce résultat à l'aide de l'identité
$$f(x) = E(X^2) - 2xE(X) + x^2.$$
Ici $E(X) = 0\times\dfrac{1}{4} + 2\times\dfrac{1}{2} + 4\times\dfrac{1}{4} = 1 + 1 = 2$ et $E(X^2) = 0 + 4\times\dfrac{1}{2} + 16\times\dfrac{1}{4} = 2 + 4 = 6$, d'où $f(x) = x^2 - 4x + 6$.`,
          skills: ["Espérance", "Développement", "Second degré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le minimum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Mettons $f(x) = x^2 - 4x + 6$ sous forme canonique. On reconnaît le début du développement de $(x - 2)^2$ :
$$(x - 2)^2 = x^2 - 4x + 4.$$
Donc
$$f(x) = x^2 - 4x + 6 = (x^2 - 4x + 4) + 2 = (x - 2)^2 + 2.$$
Pour tout réel $x$, $(x - 2)^2 \geqslant 0$, donc
$$f(x) = (x - 2)^2 + 2 \geqslant 2,$$
avec égalité si et seulement si $x = 2$. Le minimum de $f$ sur $\mathbb{R}$ vaut donc
$$\min_{x\in\mathbb{R}} f(x) = 2.$$
On peut aussi calculer $V(X)$ : $E(X) = 2$, $E(X^2) = 6$, donc $V(X) = 6 - 4 = 2$, et l'on retrouve $f(x) = V(X) + (x - E(X))^2 = 2 + (x - 2)^2 \geqslant 2$.`,
          skills: ["Forme canonique", "Minimum", "Second degré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour quelle valeur de $x$ ce minimum est-il atteint ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la forme canonique
$$f(x) = (x - 2)^2 + 2,$$
on a $f(x) = 2$ si et seulement si $(x - 2)^2 = 0$, c'est-à-dire $x = 2$.

Le minimum de $f$ est donc atteint pour
$$x = 2.$$
On peut vérifier que ce nombre est bien l'espérance de $X$ : $E(X) = 2$ ; c'est un résultat général, puisque
$$f(x) = V(X) + \bigl(x - E(X)\bigr)^2 \geqslant V(X),$$
avec égalité lorsque $x = E(X)$. La meilleure approximation de $X$ au sens des moindres carrés est donc son espérance.`,
          skills: ["Minimum", "Espérance", "Second degré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre l'équation $f(x) = 6$. Quel est l'ensemble des solutions ?`,
          options: [
            r`$\{0\,;4\}$`,
            r`$\{2\}$`,
            r`$\{-4\,;0\}$`,
            r`$\{0\,;2\}$`,
            r`$\{4\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.25,
          solution: r`En utilisant l'expression $f(x) = x^2 - 4x + 6$,
$$f(x) = 6 \iff x^2 - 4x + 6 = 6 \iff x^2 - 4x = 0 \iff x(x - 4) = 0.$$
Les solutions sont donc $x = 0$ et $x = 4$. Vérifions :
$$f(0) = 0^2 - 4\times 0 + 6 = 6, \qquad f(4) = 4^2 - 4\times 4 + 6 = 16 - 16 + 6 = 6.$$
L'ensemble des solutions de l'équation $f(x) = 6$ est donc
$$S = \{0\,;4\}.$$
La bonne réponse est la première proposition.

On peut aussi utiliser la forme canonique : $f(x) = 6 \iff (x - 2)^2 + 2 = 6 \iff (x - 2)^2 = 4 \iff x - 2 = 2$ ou $x - 2 = -2$, d'où $x = 4$ ou $x = 0$. Les autres propositions correspondent à des erreurs : $x = 2$ donne $f(2) = 2$, $x = -4$ donne $f(-4) = 38$ et $x = 2$ n'est pas solution.`,
          skills: ["Équation", "Factorisation", "Second degré"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Jeu en deux étapes et prix d'équité
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Jeu en deux étapes et prix d'équité",
      statement: r`On considère le jeu suivant. On lance d'abord une pièce de monnaie équilibrée :
- si elle affiche pile, on tire une boule dans l'urne $U$ qui contient $3$ boules rouges et $2$ boules noires ;
- si elle affiche face, on tire une boule dans l'urne $V$ qui contient $1$ boule rouge et $4$ boules noires.

Si la boule tirée est rouge, le joueur reçoit $10$ € ; si elle est noire, il ne reçoit rien. Le joueur paie une mise $m$ (en euros) avant de jouer. On note $X$ la variable aléatoire égale au gain net du joueur, c'est-à-dire au gain éventuel diminué de la mise $m$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(R)$ que la boule tirée soit rouge.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.5,
          solution: r`Notons $P$ l'événement « la pièce affiche pile » et $F$ l'événement « la pièce affiche face ». La pièce étant équilibrée,
$$P(P) = P(F) = \frac{1}{2}.$$
Dans l'urne $U$, il y a $3$ boules rouges sur $5$, donc $P_P(R) = \dfrac{3}{5}$. Dans l'urne $V$, il y a $1$ boule rouge sur $5$, donc $P_F(R) = \dfrac{1}{5}$.

Les événements $P$ et $F$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(R) = P(P)\times P_P(R) + P(F)\times P_F(R) = \frac{1}{2}\times\frac{3}{5} + \frac{1}{2}\times\frac{1}{5} = \frac{3}{10} + \frac{1}{10} = \frac{4}{10} = \frac{2}{5}.$$
La probabilité que la boule tirée soit rouge est donc
$$P(R) = \frac{2}{5}.$$`,
          skills: ["Probabilités totales", "Arbre pondéré", "Probabilités conditionnelles"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer l'espérance $E(X)$ du gain net en fonction de la mise $m$ (on utilisera la lettre $m$ comme variable).`,
          answer: { type: "expression", expected: "4-m", variable: "m" },
          points: 1.5,
          solution: r`La variable aléatoire $X$ prend deux valeurs :
- $10 - m$ si la boule tirée est rouge, avec la probabilité $\dfrac{2}{5}$ ;
- $0 - m = -m$ si la boule tirée est noire, avec la probabilité $1 - \dfrac{2}{5} = \dfrac{3}{5}$.

Par définition de l'espérance,
$$E(X) = (10 - m)\times\frac{2}{5} + (-m)\times\frac{3}{5} = \frac{20 - 2m - 3m}{5} = \frac{20 - 5m}{5} = 4 - m.$$
L'expression demandée en fonction de $m$ est donc
$$E(X) = 4 - m.$$
On vérifie que pour $m = 0$, $E(X) = 4$ : le gain moyen brut est bien $10\times\dfrac{2}{5} = 4$ €.`,
          skills: ["Espérance", "Variable aléatoire", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la mise $m$ pour laquelle le jeu est équitable.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Le jeu est équitable si et seulement si $E(X) = 0$, c'est-à-dire
$$4 - m = 0 \iff m = 4.$$
La mise d'équité est donc
$$m = 4 \text{ €}.$$
Vérification : avec $m = 4$, le gain net vaut $10 - 4 = 6$ € avec la probabilité $\dfrac{2}{5}$ et $-4$ € avec la probabilité $\dfrac{3}{5}$, donc
$$E(X) = 6\times\frac{2}{5} - 4\times\frac{3}{5} = \frac{12}{5} - \frac{12}{5} = 0.$$
Le jeu est bien équitable pour une mise de $4$ €.`,
          skills: ["Jeu équitable", "Équation", "Espérance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On fixe la mise $m = 4$ €. Calculer la variance $V(X)$ du gain net.`,
          answer: { type: "numeric", value: 24, tolerance: 0 },
          points: 1.75,
          solution: r`Pour $m = 4$, la variable $X$ prend la valeur $10 - 4 = 6$ avec la probabilité $\dfrac{2}{5}$ et la valeur $-4$ avec la probabilité $\dfrac{3}{5}$. On sait que le jeu est équitable, donc $E(X) = 0$.

Calculons $E(X^2)$ :
$$E(X^2) = 6^2\times\frac{2}{5} + (-4)^2\times\frac{3}{5} = 36\times\frac{2}{5} + 16\times\frac{3}{5} = \frac{72}{5} + \frac{48}{5} = \frac{120}{5} = 24.$$
D'après la formule de König-Huygens,
$$V(X) = E(X^2) - (E(X))^2 = 24 - 0^2 = 24.$$
La variance du gain net vaut donc
$$V(X) = 24.$$
L'écart type vaut $\sigma(X) = \sqrt{24} = 2\sqrt{6} \approx 4{,}899$ : les gains nets possibles ($6$ € et $-4$ €) sont assez dispersés autour de l'espérance nulle.`,
          skills: ["Variance", "König-Huygens", "Jeu équitable"],
        },
      ],
    },
  ],
};

export default exam;
