import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et ensembles n°4.
 * Trois exercices : équations, factorisation et raisonnement par équivalences,
 * en réinvestissement du chapitre Calcul littéral et équations (6,5 pts) ;
 * problème long de dénombrement avec un paramètre t et encadrement (8,5 pts) ;
 * énigme logique des chevaliers et des menteurs (5 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-logique-4",
  levelId: "seconde",
  chapterId: "2nde-logique",
  title: "Devoir type LLG / Henry-IV — Logique et ensembles (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : équations et raisonnement par équivalences en réinvestissement du calcul littéral, problème long de dénombrement avec paramètre et encadrement, énigme logique des chevaliers et des menteurs. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équivalences",
    "Calcul littéral",
    "Ensembles",
    "Encadrement",
    "Disjonction de cas",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équations, factorisation et équivalences",
      statement: r`Cet exercice réinvestit le calcul littéral et la résolution d'équations du chapitre précédent, en les éclairant par la notion d'équivalence logique.

On rappelle que deux propositions $P$ et $Q$ sont équivalentes, ce que l'on note $P \iff Q$, lorsqu'elles ont la même valeur de vérité. Pour une équation d'inconnue $x$, transformer l'équation par équivalences signifie que l'ensemble des solutions est conservé à chaque étape. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner l'expression factorisée de $x^2 - 3x$, en fonction de $x$.`,
          answer: { type: "expression", expected: "x*(x-3)", variable: "x" },
          points: 1.5,
          solution: r`Le polynôme $x^2 - 3x$ comporte deux termes, $x^2$ et $-3x$, qui ont le facteur commun $x$. En factorisant par $x$ :
$$x^2 - 3x = x \times x - x \times 3 = x(x - 3).$$

On vérifie en développant : $x(x - 3) = x^2 - 3x$.

L'expression factorisée est donc $x(x - 3)$. Cette factorisation montre que l'équation $x^2 = 3x$, c'est-à-dire $x^2 - 3x = 0$, équivaut à $x(x - 3) = 0$, qui a pour solutions $x = 0$ et $x = 3$. En divisant les deux membres par $x$, on perdrait la solution $x = 0$ : c'est l'erreur classique à éviter.`,
          skills: ["Factorisation", "Calcul littéral", "Équation produit nul"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x - 2)(x + 5) = -10$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.5,
          solution: r`Développons le membre de gauche :
$$(x - 2)(x + 5) = x^2 + 5x - 2x - 10 = x^2 + 3x - 10.$$
L'équation devient donc
$$x^2 + 3x - 10 = -10.$$
En ajoutant $10$ aux deux membres, on obtient une équation équivalente :
$$x^2 + 3x = 0.$$
Factorisons par $x$ :
$$x(x + 3) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x = 0$ ou $x = -3$. L'ensemble des solutions est donc $S = \{-3\,;\,0\}$.

La somme des solutions vaut
$$(-3) + 0 = -3.$$

Remarque : il aurait été faux d'écrire « $x - 2 = -10$ ou $x + 5 = -10$ », car le membre de gauche n'est pas un produit égal à zéro. La somme des solutions est $-3$.`,
          skills: ["Équation", "Développement", "Factorisation", "Équation produit nul"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Laquelle des équivalences suivantes est vraie pour tout réel $x$ ?`,
          options: [
            r`$x^2 = 2x \iff x = 2$`,
            r`$x^2 < 1 \iff -1 < x < 1$`,
            r`$|x| = 3 \iff x = 3$`,
            r`$(x - 1)(x + 2) = 0 \iff x = 1$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Analysons chaque équivalence ; un contre-exemple suffit pour montrer qu'une équivalence est fausse.

- Proposition 1 (fausse) : $x^2 = 2x \iff x^2 - 2x = 0 \iff x(x - 2) = 0 \iff x = 0 \text{ ou } x = 2$. L'équivalence est fausse pour $x = 0$ : on a $0^2 = 2 \times 0$ mais $0 \neq 2$.

- Proposition 2 (vraie) : $x^2 < 1 \iff x^2 - 1 < 0 \iff (x - 1)(x + 1) < 0$. Le produit $(x - 1)(x + 1)$ est négatif strictement lorsque $x$ est strictement compris entre les deux racines $-1$ et $1$ :
$$x^2 < 1 \iff -1 < x < 1.$$
On peut aussi utiliser $x^2 < 1 \iff |x| < 1 \iff -1 < x < 1$.

- Proposition 3 (fausse) : $|x| = 3 \iff x = 3 \text{ ou } x = -3$. L'équivalence est fausse pour $x = -3$.

- Proposition 4 (fausse) : $(x - 1)(x + 2) = 0 \iff x = 1 \text{ ou } x = -2$. L'équivalence est fausse pour $x = -2$.

La seule équivalence vraie pour tout réel $x$ est donc la deuxième proposition.`,
          skills: ["Équivalence", "Équation", "Inéquation", "Valeur absolue", "Contre-exemple"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien de solutions réelles l'équation $\dfrac{x^2 - 1}{x - 1} = 2$ possède-t-elle ?`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.75,
          solution: r`Commençons par déterminer l'ensemble de définition de l'équation : le dénominateur $x - 1$ doit être non nul, donc $x \neq 1$. On travaille sur $\mathbb{R} \setminus \{1\}$.

Pour $x \neq 1$, on peut factoriser le numérateur :
$$x^2 - 1 = (x - 1)(x + 1).$$
L'équation devient alors
$$\dfrac{(x - 1)(x + 1)}{x - 1} = 2.$$
Comme $x \neq 1$, on peut simplifier par $x - 1 \neq 0$ :
$$x + 1 = 2, \qquad \text{soit} \qquad x = 1.$$
Mais la valeur $x = 1$ est précisément la valeur interdite : elle n'appartient pas à l'ensemble de définition. L'équation n'a donc aucune solution réelle.

Attention au piège : la simplification par $x - 1$ n'est valable que si $x \neq 1$ ; la valeur trouvée est une « solution parasite » introduite par la simplification. Le nombre de solutions réelles est donc $0$.

On vérifie qu'aucun autre réel ne peut convenir : pour $x \neq 1$, l'équation équivaut à $x + 1 = 2$, donc à $x = 1$, exclu. L'ensemble des solutions est $\varnothing$.`,
          skills: ["Équation rationnelle", "Ensemble de définition", "Équivalence", "Factorisation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Le sondage sur trois disciplines",
      statement: r`Dans une classe de $30$ élèves, on interroge chaque élève sur ses goûts pour trois disciplines : les mathématiques, la physique et la chimie. Chaque élève peut aimer tout ou partie de ces trois disciplines. On note :
- $M$ l'ensemble des élèves qui aiment les mathématiques ;
- $P$ l'ensemble des élèves qui aiment la physique ;
- $C$ l'ensemble des élèves qui aiment la chimie.

Le sondage donne les résultats suivants :
$$|M| = 18, \quad |P| = 15, \quad |C| = 12,$$
$$|M \cap P| = 8, \quad |P \cap C| = 7, \quad |M \cap C| = 5.$$
En revanche, le nombre d'élèves qui aiment les trois disciplines n'a pas été relevé ; on le note $t$ :
$$t = |M \cap P \cap C|.$$
Toutes les réponses doivent être justifiées ; on pourra s'aider d'un diagramme de Venn.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer, en fonction de $t$, le nombre d'élèves qui aiment les mathématiques et la physique mais pas la chimie.`,
          answer: { type: "expression", expected: "8-t", variable: "t" },
          points: 2,
          solution: r`Les élèves qui aiment les mathématiques et la physique mais pas la chimie forment l'ensemble $(M \cap P) \setminus C$, c'est-à-dire les élèves de $M \cap P$ qui n'appartiennent pas à $C$.

Or les élèves de $M \cap P$ se répartissent en deux catégories disjointes :
- ceux qui aiment aussi la chimie, c'est-à-dire $M \cap P \cap C$, au nombre de $t$ ;
- ceux qui n'aiment pas la chimie, c'est-à-dire l'ensemble cherché.

Ainsi
$$|(M \cap P) \setminus C| = |M \cap P| - |M \cap P \cap C| = 8 - t.$$

Le nombre d'élèves qui aiment les mathématiques et la physique mais pas la chimie est donc $8 - t$.`,
          skills: ["Ensembles", "Diagramme de Venn", "Différence de cardinaux", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose dans cette question que $t = 2$. Combien d'élèves n'aiment aucune des trois disciplines ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.75,
          solution: r`Calculons d'abord le cardinal de $U = M \cup P \cup C$, l'ensemble des élèves qui aiment au moins une des trois disciplines, à l'aide de la formule du crible :
$$|U| = |M| + |P| + |C| - |M \cap P| - |P \cap C| - |M \cap C| + |M \cap P \cap C|.$$
Pour $t = 2$ :
$$|U| = 18 + 15 + 12 - 8 - 7 - 5 + 2 = 45 - 20 + 2 = 27.$$

La classe compte $30$ élèves ; ceux qui n'aiment aucune des trois disciplines sont donc au nombre de
$$30 - |U| = 30 - 27 = 3.$$

On peut vérifier en décomposant en régions disjointes :
- les trois disciplines : $2$ élèves ;
- mathématiques et physique seulement : $8 - 2 = 6$ ;
- physique et chimie seulement : $7 - 2 = 5$ ;
- mathématiques et chimie seulement : $5 - 2 = 3$ ;
- mathématiques seulement : $18 - 6 - 3 - 2 = 7$ ;
- physique seulement : $15 - 6 - 5 - 2 = 2$ ;
- chimie seulement : $12 - 3 - 5 - 2 = 2$.

Total dans $U$ : $2 + 6 + 5 + 3 + 7 + 2 + 2 = 27$, et il reste bien $30 - 27 = 3$ élèves n'aimant aucune des trois disciplines.`,
          skills: ["Formule du crible", "Ensembles", "Cardinal", "Complémentaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la plus grande valeur possible de l'entier $t$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.75,
          solution: r`Toutes les régions du diagramme de Venn doivent avoir des effectifs positifs ou nuls. Exprimons les effectifs des régions en fonction de $t$.

- Les trois disciplines : $t$.
- Mathématiques et physique seulement : $8 - t$.
- Physique et chimie seulement : $7 - t$.
- Mathématiques et chimie seulement : $5 - t$.
- Mathématiques seulement : $18 - (8 - t) - (5 - t) - t = 5 + t$.
- Physique seulement : $15 - (8 - t) - (7 - t) - t = t$.
- Chimie seulement : $12 - (5 - t) - (7 - t) - t = t$.

Chaque effectif doit être positif ou nul. En particulier :
- $8 - t \geqslant 0$ donne $t \leqslant 8$ ;
- $7 - t \geqslant 0$ donne $t \leqslant 7$ ;
- $5 - t \geqslant 0$ donne $t \leqslant 5$.

La contrainte la plus forte est donc $t \leqslant 5$. De plus, $t$ est un entier naturel, donc $t \geqslant 0$.

La valeur $t = 5$ est-elle réellement possible ? Pour $t = 5$, tous les effectifs ci-dessus sont positifs ou nuls : $5$ ; $8 - 5 = 3$ ; $7 - 5 = 2$ ; $5 - 5 = 0$ ; $5 + 5 = 10$ ; $5$ ; $5$. Leur somme vaut
$$5 + 3 + 2 + 0 + 10 + 5 + 5 = 30,$$
ce qui correspond exactement aux $30$ élèves de la classe (aucun élève n'aime aucune discipline). La valeur $t = 5$ est donc compatible avec toutes les données.

La plus grande valeur possible de $t$ est $5$.`,
          skills: ["Encadrement", "Diagramme de Venn", "Contraintes", "Majoration"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies pour toute valeur de $t$ compatible avec les données du sondage.`,
          options: [
            r`$t$ peut prendre la valeur $6$.`,
            r`Si $t = 5$, alors tous les élèves aiment au moins une des trois disciplines.`,
            r`Si $t = 0$, alors exactement $5$ élèves n'aiment aucune des trois disciplines.`,
            r`Pour tout $t \in \{0\,;\,1\,;\,\ldots\,;\,5\}$, le nombre d'élèves qui aiment au moins une discipline vaut $25 + t$.`,
            r`Le nombre d'élèves qui aiment seulement les mathématiques vaut $5 - t$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.75,
          solution: r`Établissons d'abord deux formules générales en fonction de $t$. D'après les calculs de la question 3, la somme des effectifs des régions de $U = M \cup P \cup C$ vaut
$$|U| = (5 + t) + t + t + (8 - t) + (7 - t) + (5 - t) + t = 25 + t.$$
On vérifie avec la formule du crible : $45 - 20 + t = 25 + t$. Le nombre d'élèves qui n'aiment aucune des trois disciplines vaut donc
$$30 - |U| = 30 - (25 + t) = 5 - t.$$
Les contraintes de positivité donnent $0 \leqslant t \leqslant 5$, et toutes les valeurs entières de $t$ comprises entre $0$ et $5$ sont possibles (les effectifs restent alors positifs ou nuls).

- Proposition 1 (fausse) : si $t = 6$, alors $5 - t = -1$, ce qui est impossible (un effectif ne peut pas être négatif) ; d'ailleurs $|M \cap C| = 5 < 6$. Donc $t = 6$ est impossible.

- Proposition 2 (vraie) : si $t = 5$, le nombre d'élèves n'aimant aucune discipline vaut $5 - 5 = 0$ : tous les élèves aiment au moins une des trois disciplines.

- Proposition 3 (vraie) : si $t = 0$, ce nombre vaut $5 - 0 = 5$.

- Proposition 4 (vraie) : on a établi $|U| = 25 + t$, et toutes les valeurs entières de $t$ entre $0$ et $5$ sont compatibles avec les données.

- Proposition 5 (fausse) : l'effectif des élèves qui aiment seulement les mathématiques vaut $18 - (8 - t) - (5 - t) - t = 5 + t$, et non $5 - t$. C'est le nombre d'élèves n'aimant aucune discipline qui vaut $5 - t$.

Les propositions vraies sont les propositions 2, 3 et 4.`,
          skills: ["Ensembles", "Formule du crible", "Encadrement", "Synthèse"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Le nombre d'élèves qui aiment seulement la physique peut-il être égal à $6$ ? Répondre par oui ou par non.`,
          answer: { type: "short", accepted: ["non"] },
          points: 1.25,
          solution: r`D'après la décomposition en régions disjointes de la question 3, le nombre d'élèves qui aiment seulement la physique (c'est-à-dire qui aiment la physique sans aimer les mathématiques ni la chimie) vaut
$$|P \setminus (M \cup C)| = |P| - |M \cap P| - |P \cap C| + |M \cap P \cap C| = 15 - 8 - 7 + t = t.$$

Or, d'après la question 3, la valeur maximale possible de $t$ est $5$ (contrainte $|M \cap C| - t = 5 - t \geqslant 0$). Ainsi le nombre d'élèves qui aiment seulement la physique est au plus $5$ : il ne peut pas être égal à $6$.

Vérifions directement par l'absurde : s'il y avait $6$ élèves aimant seulement la physique, alors il y aurait au moins $6$ élèves dans $P$ n'appartenant ni à $M$ ni à $C$, donc $|M \cap P| + |P \cap C| - |M \cap P \cap C| = |P| - 6 = 9$, soit $8 + 7 - t = 9$, d'où $t = 6$. Mais alors $|M \cap C| = 5 < 6 = t$, ce qui est impossible puisque $M \cap P \cap C \subset M \cap C$.

La réponse est donc « non ».`,
          skills: ["Ensembles", "Cardinal", "Raisonnement par l'absurde", "Encadrement"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — L'île des chevaliers et des menteurs",
      statement: r`Sur une île imaginaire, chaque habitant est soit un **chevalier**, qui dit toujours la vérité, soit un **menteur**, dont chaque déclaration est fausse.

Quatre habitants, nommés $A$, $B$, $C$ et $D$, font chacun une déclaration :
- $A$ déclare : « $B$ est un menteur. »
- $B$ déclare : « $C$ est un menteur. »
- $C$ déclare : « $A$ et $B$ sont de la même espèce. »
- $D$ déclare : « $A$ est un chevalier. »

On note $a$, $b$, $c$, $d$ les « valeurs de vérité » respectives de $A$, $B$, $C$, $D$ : elles valent $1$ si l'habitant est un chevalier et $0$ s'il est un menteur. Une déclaration est vraie si et seulement si son auteur est un chevalier. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'espèce de l'habitant $B$. Répondre par chevalier ou menteur.`,
          answer: { type: "short", accepted: ["chevalier"] },
          points: 1.25,
          solution: r`Traduisons chaque déclaration par une condition sur $a$, $b$, $c$, $d$.

- $A$ dit « $B$ est un menteur », c'est-à-dire « $b = 0$ ». Cette déclaration est vraie si $b = 0$ et fausse si $b = 1$. Comme elle est vraie si et seulement si $a = 1$, on obtient $a = 1 \iff b = 0$, soit $a = 1 - b$.
- $B$ dit « $C$ est un menteur », c'est-à-dire « $c = 0$ ». De même, $b = 1 \iff c = 0$, soit $b = 1 - c$.
- $C$ dit « $A$ et $B$ sont de la même espèce », c'est-à-dire « $a = b$ ». Donc $c = 1 \iff a = b$.
- $D$ dit « $A$ est un chevalier », c'est-à-dire « $a = 1$ ». Donc $d = 1 \iff a = 1$, soit $d = a$.

Des deux premières relations, $a = 1 - b$ et $b = 1 - c$, on déduit $a = 1 - (1 - c) = c$.

Alors $a$ et $b$ ne peuvent pas être de la même espèce : en effet, $b = 1 - a$, donc si $a = 1$ alors $b = 0$, et si $a = 0$ alors $b = 1$. La déclaration de $C$ est donc toujours fausse, ce qui signifie que $C$ est un menteur : $c = 0$.

On en déduit $a = c = 0$ (donc $A$ est un menteur) et $b = 1 - c = 1$ (donc $B$ est un chevalier). Enfin $d = a = 0$ (donc $D$ est un menteur).

$B$ est donc un chevalier.`,
          skills: ["Disjonction de cas", "Implication", "Équivalence", "Logique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'espèce de l'habitant $C$. Répondre par chevalier ou menteur.`,
          answer: { type: "short", accepted: ["menteur"] },
          points: 1.25,
          solution: r`Reprenons les relations établies à la question 1 :
$$a = 1 - b, \qquad b = 1 - c, \qquad c = 1 \iff a = b, \qquad d = a.$$

Supposons un instant que $C$ soit un chevalier, c'est-à-dire $c = 1$. Alors $b = 1 - c = 0$, donc $B$ est un menteur, et $a = 1 - b = 1$, donc $A$ est un chevalier. Mais alors $A$ et $B$ ne sont pas de la même espèce ($a = 1$ et $b = 0$), donc la déclaration de $C$ serait fausse, ce qui contredit l'hypothèse « $C$ est un chevalier ».

Ainsi $C$ ne peut pas être un chevalier : $C$ est un menteur, $c = 0$.

Vérification complète : avec $c = 0$, on obtient $b = 1$, $a = 0$ et $d = 0$. Les déclarations sont alors :
- $A$ (menteur) : « $B$ est un menteur » est fausse, car $B$ est un chevalier ;
- $B$ (chevalier) : « $C$ est un menteur » est vraie ;
- $C$ (menteur) : « $A$ et $B$ sont de la même espèce » est fausse, car $A$ est menteur et $B$ chevalier ;
- $D$ (menteur) : « $A$ est un chevalier » est fausse.

Tout est cohérent : $C$ est un menteur.`,
          skills: ["Raisonnement par l'absurde", "Disjonction de cas", "Vérification"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien d'habitants, parmi $A$, $B$, $C$ et $D$, sont des menteurs ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`D'après les questions 1 et 2, la seule configuration possible est :
$$a = 0, \qquad b = 1, \qquad c = 0, \qquad d = 0.$$
Ainsi $A$, $C$ et $D$ sont des menteurs, tandis que $B$ est un chevalier.

Vérifions une dernière fois la cohérence de cette configuration avec les quatre déclarations :
- $A$ est menteur et dit « $B$ est un menteur » : c'est faux puisque $B$ est chevalier ;
- $B$ est chevalier et dit « $C$ est un menteur » : c'est vrai puisque $C$ est menteur ;
- $C$ est menteur et dit « $A$ et $B$ sont de la même espèce » : c'est faux puisque $A$ est menteur et $B$ chevalier ;
- $D$ est menteur et dit « $A$ est un chevalier » : c'est faux puisque $A$ est menteur.

Il y a donc exactement $3$ menteurs parmi $A$, $B$, $C$ et $D$.`,
          skills: ["Synthèse", "Vérification", "Déduction logique"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$A$ et $C$ sont de la même espèce.`,
            r`$B$ et $D$ sont de la même espèce.`,
            r`Il y a exactement un chevalier parmi $A$, $B$, $C$ et $D$.`,
            r`La déclaration de $C$ est fausse.`,
            r`$D$ dit la vérité.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.25,
          solution: r`D'après l'étude précédente : $A$ est menteur, $B$ est chevalier, $C$ est menteur et $D$ est menteur.

- Proposition 1 (vraie) : $A$ et $C$ sont tous les deux des menteurs, ils sont donc de la même espèce.

- Proposition 2 (fausse) : $B$ est un chevalier tandis que $D$ est un menteur ; ils ne sont pas de la même espèce.

- Proposition 3 (vraie) : $B$ est le seul chevalier parmi les quatre habitants ; il y a donc exactement un chevalier (et trois menteurs).

- Proposition 4 (vraie) : $C$ est un menteur, donc sa déclaration « $A$ et $B$ sont de la même espèce » est fausse. On le vérifie directement : $A$ est menteur et $B$ est chevalier, ils ne sont pas de la même espèce.

- Proposition 5 (fausse) : $D$ est un menteur, sa déclaration « $A$ est un chevalier » est fausse puisque $A$ est un menteur.

Les propositions vraies sont les propositions 1, 3 et 4.`,
          skills: ["Synthèse", "Vérification", "Lecture logique"],
        },
      ],
    },
  ],
};

export default exam;
