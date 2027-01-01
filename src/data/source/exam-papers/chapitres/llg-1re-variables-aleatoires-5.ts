import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Variables aléatoires n°5.
 * Défi en quatre exercices (12 questions) : propriétés de l'espérance et de la
 * variance avec question pour aller plus loin, comparaison de deux jeux,
 * maximum de deux dés et calculs de sommes, nombre d'essais avant arrêt.
 */
const exam: Exam = {
  id: "llg-1re-variables-aleatoires-5",
  levelId: "premiere",
  chapterId: "1re-variables-aleatoires",
  title: "Devoir type LLG / Henry-IV — Variables aléatoires (1re spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Défi type grands lycées (LLG, Henry-IV) : quatre exercices et douze questions notées séparément (propriétés de l'espérance et de la variance avec question pour aller plus loin, comparaison de deux jeux, maximum de deux dés et sommes, nombre d'essais avant arrêt avec expression littérale). Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Variables aléatoires",
    "Espérance",
    "Variance",
    "Défi",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Propriétés de l'espérance et de la variance
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Propriétés de l'espérance et de la variance",
      statement: r`Soit $X$ une variable aléatoire réelle telle que
$$E(X) = 5 \qquad\text{et}\qquad V(X) = 4.$$
On pose $Y = -3X + 7$. On rappelle que pour tous réels $a$ et $b$, $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^2V(X)$. L'écart type d'une variable aléatoire $Z$ est $\sigma(Z) = \sqrt{V(Z)}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(Y)$ de la variable aléatoire $Y = -3X + 7$.`,
          answer: { type: "numeric", value: -8, tolerance: 0 },
          points: 1.5,
          solution: r`Par linéarité de l'espérance,
$$E(Y) = E(-3X + 7) = -3E(X) + 7.$$
Comme $E(X) = 5$,
$$E(Y) = -3\times 5 + 7 = -15 + 7 = -8.$$
Ainsi,
$$E(Y) = -8.$$
On vérifie que l'ordre des opérations est respecté : on multiplie d'abord l'espérance par $-3$, puis on ajoute $7$.`,
          skills: ["Linéarité de l'espérance", "Transformation affine", "Espérance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la variance $V(Y)$ de $Y = -3X + 7$.`,
          answer: { type: "numeric", value: 36, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tous réels $a$ et $b$, $V(aX + b) = a^2V(X)$. Ici $a = -3$ et $b = 7$, donc
$$V(Y) = (-3)^2\times V(X) = 9\times 4 = 36.$$
Ainsi,
$$V(Y) = 36.$$
On retiendra que l'ajout d'une constante $b$ ne modifie pas la variance (il translate la distribution sans la déformer) et que le coefficient $a$ est élevé au carré, ce qui rend la variance invariante lorsque l'on remplace $a$ par $-a$.`,
          skills: ["Variance", "Transformation affine", "Propriétés de la variance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`**Question pour aller plus loin.** Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$E(X^2) = 29$.`,
            r`Pour tous réels $a$ et $b$, $E(aX + b) = aE(X) + b$.`,
            r`Pour tous réels $a$ et $b$, $V(aX + b) = a^2V(X)$.`,
            r`$\sigma(-3X + 7) = 3\sigma(X)$.`,
            r`$V(X + 3) = V(X) + 9$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 3] },
          points: 2,
          solution: r`Reprenons chaque affirmation.

- D'après la formule de König-Huygens, $V(X) = E(X^2) - (E(X))^2$, donc
$$E(X^2) = V(X) + (E(X))^2 = 4 + 5^2 = 4 + 25 = 29.$$
L'affirmation 1 est vraie.
- L'égalité $E(aX + b) = aE(X) + b$ est la propriété de linéarité de l'espérance, valable pour tous réels $a$ et $b$. L'affirmation 2 est vraie.
- L'égalité $V(aX + b) = a^2V(X)$ est la propriété de transformation affine de la variance. Elle se démontre à partir de la formule de König-Huygens :
$$V(aX + b) = E\bigl((aX + b)^2\bigr) - \bigl(E(aX + b)\bigr)^2.$$
Or $(aX + b)^2 = a^2X^2 + 2abX + b^2$, donc par linéarité
$$E\bigl((aX + b)^2\bigr) = a^2E(X^2) + 2abE(X) + b^2,$$
et $\bigl(E(aX + b)\bigr)^2 = \bigl(aE(X) + b\bigr)^2 = a^2(E(X))^2 + 2abE(X) + b^2$. En soustrayant, les termes $2abE(X)$ et $b^2$ s'éliminent et il reste
$$V(aX + b) = a^2\bigl(E(X^2) - (E(X))^2\bigr) = a^2V(X).$$
L'affirmation 3 est vraie.
- L'écart type vérifie $\sigma(aX + b) = \sqrt{a^2V(X)} = |a|\sigma(X)$. Ici $a = -3$ et $\sigma(X) = \sqrt{4} = 2$, donc
$$\sigma(-3X + 7) = |-3|\times 2 = 3\times 2 = 6 = 3\sigma(X).$$
L'affirmation 4 est vraie.
- Pour $a = 1$ et $b = 3$, la formule donne $V(X + 3) = 1^2\times V(X) = V(X) = 4$, et non $V(X) + 9 = 13$. L'affirmation 5 est fausse.

Les affirmations vraies sont donc les quatre premières.`,
          skills: ["König-Huygens", "Linéarité de l'espérance", "Variance", "Écart type", "Démonstration"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Comparaison de deux jeux
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Comparaison de deux jeux",
      statement: r`Un forain propose deux jeux à un joueur :

**Jeu A.** Le joueur paie $2$ €, lance un dé cubique équilibré et gagne $5$ € si le dé affiche $6$, sinon il ne gagne rien.

**Jeu B.** Le joueur paie $3$ €, lance deux dés cubiques équilibrés et gagne $10$ € si les deux dés affichent le même numéro (un double), sinon il ne gagne rien.

On note $X_A$ le gain net du joueur au jeu A et $X_B$ le gain net du joueur au jeu B, en euros.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'espérance $E(X_A)$ du gain net au jeu A.`,
          answer: { type: "numeric", value: -7 / 6 },
          points: 1.5,
          solution: r`Au jeu A, le joueur gagne $5 - 2 = 3$ € si le dé affiche $6$ (probabilité $\dfrac{1}{6}$) et perd sa mise de $2$ € sinon (probabilité $\dfrac{5}{6}$). Donc
$$E(X_A) = 3\times\frac{1}{6} + (-2)\times\frac{5}{6} = \frac{3}{6} - \frac{10}{6} = -\frac{7}{6}.$$
L'espérance du gain net au jeu A est donc
$$E(X_A) = -\frac{7}{6} \approx -1{,}167 \text{ €}.$$
Le jeu A est défavorable au joueur.`,
          skills: ["Espérance", "Gain net", "Loi de probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer l'espérance $E(X_B)$ du gain net au jeu B.`,
          answer: { type: "numeric", value: -4 / 3 },
          points: 1.5,
          solution: r`Sur les $36$ issues équiprobables du lancer de deux dés, il y a $6$ doubles : $(1\,;1)$, $(2\,;2)$, …, $(6\,;6)$. La probabilité d'obtenir un double est donc
$$\frac{6}{36} = \frac{1}{6}.$$
Au jeu B, le joueur gagne $10 - 3 = 7$ € en cas de double et perd sa mise de $3$ € sinon. Ainsi,
$$E(X_B) = 7\times\frac{1}{6} + (-3)\times\frac{5}{6} = \frac{7}{6} - \frac{15}{6} = -\frac{8}{6} = -\frac{4}{3}.$$
L'espérance du gain net au jeu B est donc
$$E(X_B) = -\frac{4}{3} \approx -1{,}333 \text{ €}.$$
Le jeu B est lui aussi défavorable au joueur.`,
          skills: ["Espérance", "Dénombrement", "Dés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On compare la dispersion des deux jeux. Calculer les variances $V(X_A)$ et $V(X_B)$, puis choisir la proposition vraie parmi les suivantes.`,
          options: [
            r`Le jeu A est préférable au jeu B : son espérance est plus grande et son écart type est plus petit.`,
            r`Le jeu B est préférable au jeu A car on peut y gagner $10$ €.`,
            r`Les deux jeux ont la même espérance.`,
            r`Le jeu A est équitable.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Calculons les variances à l'aide de la formule de König-Huygens.

Pour le jeu A, $X_A$ prend la valeur $3$ avec la probabilité $\dfrac{1}{6}$ et la valeur $-2$ avec la probabilité $\dfrac{5}{6}$. Donc
$$E(X_A^2) = 3^2\times\frac{1}{6} + (-2)^2\times\frac{5}{6} = \frac{9}{6} + \frac{20}{6} = \frac{29}{6}.$$
Ainsi,
$$V(X_A) = E(X_A^2) - (E(X_A))^2 = \frac{29}{6} - \left(-\frac{7}{6}\right)^2 = \frac{29}{6} - \frac{49}{36} = \frac{174}{36} - \frac{49}{36} = \frac{125}{36}.$$
L'écart type est $\sigma(X_A) = \dfrac{5\sqrt{5}}{6} \approx 1{,}863$.

Pour le jeu B, $X_B$ prend la valeur $7$ avec la probabilité $\dfrac{1}{6}$ et la valeur $-3$ avec la probabilité $\dfrac{5}{6}$. Donc
$$E(X_B^2) = 7^2\times\frac{1}{6} + (-3)^2\times\frac{5}{6} = \frac{49}{6} + \frac{45}{6} = \frac{94}{6} = \frac{47}{3}.$$
Ainsi,
$$V(X_B) = E(X_B^2) - (E(X_B))^2 = \frac{47}{3} - \left(-\frac{4}{3}\right)^2 = \frac{47}{3} - \frac{16}{9} = \frac{141}{9} - \frac{16}{9} = \frac{125}{9}.$$
L'écart type est $\sigma(X_B) = \dfrac{5\sqrt{5}}{3} \approx 3{,}727$.

Comparons les deux jeux :
$$E(X_A) = -\frac{7}{6} \approx -1{,}167 > -\frac{4}{3} = -\frac{8}{6} \approx -1{,}333 = E(X_B),$$
donc le jeu A est moins défavorable que le jeu B en moyenne. De plus,
$$\sigma(X_A) = \frac{5\sqrt{5}}{6} < \frac{10\sqrt{5}}{6} = \sigma(X_B),$$
donc le jeu A est aussi moins risqué. Le jeu A est donc préférable.

Examinons les affirmations :
- la première est vraie, d'après les deux comparaisons ci-dessus ;
- la deuxième est fausse : le gain maximal plus élevé du jeu B ne compense pas son espérance plus faible et sa dispersion plus grande ;
- la troisième est fausse : $-\dfrac{7}{6} \neq -\dfrac{4}{3}$ ;
- la quatrième est fausse : $E(X_A) = -\dfrac{7}{6} \neq 0$.

La seule affirmation vraie est donc la première.`,
          skills: ["Variance", "Écart type", "Comparaison", "Jeu équitable"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Maximum de deux dés
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Maximum de deux dés",
      statement: r`On lance deux dés cubiques équilibrés, l'un après l'autre. On note $X$ la variable aléatoire égale au plus grand des deux numéros obtenus (si les deux dés affichent le même numéro, $X$ est ce numéro commun).

Les $36$ issues $(i\,;j)$, avec $1\leqslant i\leqslant 6$ et $1\leqslant j\leqslant 6$, sont équiprobables.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(X = 4)$, probabilité que le plus grand des deux numéros soit égal à $4$.`,
          answer: { type: "numeric", value: 7 / 36 },
          points: 1.5,
          solution: r`Le plus grand des deux numéros est égal à $4$ si et seulement si les deux numéros sont inférieurs ou égaux à $4$ et que l'un au moins des deux est égal à $4$.

Il y a $4\times 4 = 16$ issues avec deux numéros inférieurs ou égaux à $4$, et $3\times 3 = 9$ issues avec deux numéros inférieurs ou égaux à $3$. Par différence, le nombre d'issues réalisant $X = 4$ est
$$16 - 9 = 7.$$
On peut aussi les lister : $(4\,;1)$, $(4\,;2)$, $(4\,;3)$, $(4\,;4)$, $(1\,;4)$, $(2\,;4)$, $(3\,;4)$, soit $7$ issues.

Ainsi,
$$P(X = 4) = \frac{7}{36}.$$
Plus généralement, pour tout $k\in\{1\,;2\,;3\,;4\,;5\,;6\}$, le nombre d'issues vérifiant $X = k$ est $k^2 - (k-1)^2 = 2k - 1$, d'où
$$P(X = k) = \frac{2k - 1}{36}.$$
On retrouve bien pour $k = 4$ : $\dfrac{2\times 4 - 1}{36} = \dfrac{7}{36}$.`,
          skills: ["Dénombrement", "Loi de probabilité", "Dés"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que, pour tout entier $k \in \{1\,;2\,;3\,;4\,;5\,;6\}$, $P(X \leqslant k) = \dfrac{k^2}{36}$. Donner l'expression de $P(X \leqslant k)$ en fonction de $k$.`,
          answer: { type: "expression", expected: "k^2/36", variable: "k" },
          points: 1.5,
          solution: r`L'événement $X \leqslant k$ signifie que les deux numéros obtenus sont inférieurs ou égaux à $k$. Pour chacun des deux dés, il y a $k$ numéros favorables ($1, 2, \ldots, k$), donc le nombre d'issues réalisant $X \leqslant k$ est
$$k\times k = k^2.$$
Parmi les $36$ issues équiprobables,
$$P(X \leqslant k) = \frac{k^2}{36}.$$
L'expression demandée en fonction de $k$ est donc
$$\frac{k^2}{36}.$$
Vérification pour $k = 6$ : $P(X\leqslant 6) = \dfrac{36}{36} = 1$, ce qui est logique puisque $X$ prend toujours une valeur entre $1$ et $6$. Pour $k = 1$ : $P(X\leqslant 1) = \dfrac{1}{36}$, ce qui correspond à l'unique issue $(1\,;1)$.`,
          skills: ["Fonction de répartition", "Expression littérale", "Dénombrement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer l'espérance $E(X)$ de $X$. On pourra utiliser la loi de $X$ établie à la première question.`,
          answer: { type: "numeric", value: 161 / 36 },
          points: 2,
          solution: r`D'après la première question, pour tout $k\in\{1\,;2\,;3\,;4\,;5\,;6\}$,
$$P(X = k) = \frac{2k - 1}{36}.$$
Par définition de l'espérance,
$$E(X) = \sum_{k=1}^{6} k\times\frac{2k - 1}{36} = \frac{1}{36}\sum_{k=1}^{6} (2k^2 - k).$$
Calculons séparément les deux sommes :
$$\sum_{k=1}^{6} k = 1 + 2 + 3 + 4 + 5 + 6 = 21,$$
$$\sum_{k=1}^{6} k^2 = 1 + 4 + 9 + 16 + 25 + 36 = 91.$$
Donc
$$E(X) = \frac{1}{36}\bigl(2\times 91 - 21\bigr) = \frac{182 - 21}{36} = \frac{161}{36}.$$
Ainsi,
$$E(X) = \frac{161}{36} \approx 4{,}472.$$
On vérifie que cette valeur est bien comprise entre $1$ et $6$, et qu'elle est supérieure à l'espérance $3{,}5$ d'un seul dé : prendre le maximum de deux dés a tendance à augmenter le résultat.`,
          skills: ["Espérance", "Sommes", "Loi de probabilité"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Nombre d'essais avant arrêt
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Nombre d'essais avant arrêt",
      statement: r`On répète une expérience aléatoire dont la probabilité de succès est $p$, avec $p \in [0\,;1]$. On arrête l'expérience dès que l'on obtient un premier succès, et au plus tard après le troisième essai. Les essais sont indépendants.

On note $X$ la variable aléatoire égale au nombre d'essais effectués. Ainsi, $X$ prend ses valeurs dans $\{1\,;2\,;3\}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On fixe $p = \dfrac{1}{6}$. Calculer $P(X = 3)$, probabilité que l'expérience s'arrête au troisième essai.`,
          answer: { type: "numeric", value: 25 / 36 },
          points: 1.5,
          solution: r`L'expérience s'arrête au troisième essai si et seulement si les deux premiers essais sont des échecs, que le troisième essai soit un succès ou un échec (car on arrête de toute façon après le troisième essai).

Pour $p = \dfrac{1}{6}$, la probabilité d'un échec est $1 - p = \dfrac{5}{6}$. Les essais étant indépendants,
$$P(X = 3) = (1 - p)^2 = \left(\frac{5}{6}\right)^2 = \frac{25}{36}.$$
Ainsi,
$$P(X = 3) = \frac{25}{36}.$$
On peut vérifier les autres valeurs :
$$P(X = 1) = p = \frac{1}{6} = \frac{6}{36}, \qquad P(X = 2) = (1-p)p = \frac{5}{6}\times\frac{1}{6} = \frac{5}{36},$$
et
$$\frac{6}{36} + \frac{5}{36} + \frac{25}{36} = \frac{36}{36} = 1.$$`,
          skills: ["Répétition indépendante", "Variable aléatoire", "Loi de probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Toujours avec $p = \dfrac{1}{6}$, calculer l'espérance $E(X)$ du nombre d'essais effectués.`,
          answer: { type: "numeric", value: 91 / 36 },
          points: 1.5,
          solution: r`D'après la question précédente, la loi de $X$ pour $p = \dfrac{1}{6}$ est
$$P(X = 1) = \frac{6}{36}, \qquad P(X = 2) = \frac{5}{36}, \qquad P(X = 3) = \frac{25}{36}.$$
Calculons l'espérance :
$$E(X) = 1\times\frac{6}{36} + 2\times\frac{5}{36} + 3\times\frac{25}{36} = \frac{6 + 10 + 75}{36} = \frac{91}{36}.$$
Ainsi,
$$E(X) = \frac{91}{36} \approx 2{,}528.$$
En moyenne, sur un grand nombre de répétitions de l'expérience, le joueur effectuera environ $2{,}53$ essais avant l'arrêt.`,
          skills: ["Espérance", "Loi de probabilité", "Répétition indépendante"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On revient au cas général $p \in [0\,;1]$. Exprimer l'espérance $E(X)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "p^2-3*p+3", variable: "p" },
          points: 2,
          solution: r`Exprimons la loi de $X$ en fonction de $p$. Notons $q = 1 - p$ la probabilité d'échec.
- $X = 1$ : le premier essai est un succès, donc $P(X = 1) = p$.
- $X = 2$ : le premier essai est un échec et le deuxième est un succès, donc $P(X = 2) = q\,p = (1-p)p$.
- $X = 3$ : les deux premiers essais sont des échecs, donc $P(X = 3) = q^2 = (1-p)^2$.

On vérifie que
$$p + (1-p)p + (1-p)^2 = p + p - p^2 + 1 - 2p + p^2 = 1.$$
Par définition de l'espérance,
$$E(X) = 1\times p + 2\times(1-p)p + 3\times(1-p)^2.$$
Développons :
$$(1-p)p = p - p^2, \qquad (1-p)^2 = 1 - 2p + p^2.$$
Donc
$$E(X) = p + 2(p - p^2) + 3(1 - 2p + p^2) = p + 2p - 2p^2 + 3 - 6p + 3p^2.$$
En regroupant les termes,
$$E(X) = p^2 + (1 + 2 - 6)p + 3 = p^2 - 3p + 3.$$
L'expression demandée en fonction de $p$ est donc
$$E(X) = p^2 - 3p + 3.$$
Vérification pour $p = \dfrac{1}{6}$ :
$$E(X) = \frac{1}{36} - \frac{3}{6} + 3 = \frac{1}{36} - \frac{18}{36} + \frac{108}{36} = \frac{91}{36},$$
ce qui est cohérent avec la question 2. Pour $p = 1$, on obtient $E(X) = 1$ (un seul essai suffit toujours), et pour $p = 0$, on obtient $E(X) = 3$ (on épuise les trois essais).`,
          skills: ["Expression littérale", "Espérance", "Loi de probabilité", "Développement"],
        },
      ],
    },
  ],
};

export default exam;
