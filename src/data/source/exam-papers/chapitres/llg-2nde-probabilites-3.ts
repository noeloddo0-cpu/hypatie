import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités n°3.
 * Quatre exercices équilibrés : vrai/faux sur les événements (4 pts) ;
 * arbre pondéré avec paramètre et indépendance (6,5 pts) ;
 * test de dépistage et formule de Bayes (5 pts) ;
 * épreuves indépendantes et session de rattrapage (4,5 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-probabilites-3",
  levelId: "seconde",
  chapterId: "2nde-probabilites",
  title: "Devoir type LLG / Henry-IV — Probabilités (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : événements et indépendance, arbre pondéré avec un paramètre, test de dépistage et formule de Bayes, épreuves indépendantes et rattrapage. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Indépendance",
    "Probabilités totales",
    "Formule de Bayes",
    "Test de dépistage",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Vrai ou faux : événements et probabilités",
      statement: r`Cet exercice porte sur les généralités des probabilités : réunion, intersection, complémentaire, incompatibilité et indépendance. Sauf mention contraire, $A$ et $B$ désignent deux événements d'une même expérience aléatoire, de probabilités non nulles. Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Soient $A$ et $B$ deux événements tels que $P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \cap B) = 0{,}2$. Parmi les quatre propositions suivantes, laquelle est vraie ?`,
          options: [
            r`Les événements $A$ et $B$ sont indépendants.`,
            r`$P(A \cup B) = 0{,}9$.`,
            r`$P(A \cap \overline{B}) = 0{,}1$.`,
            r`$P(\overline{A} \cap \overline{B}) = 0{,}1$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Calculons les différentes probabilités.

- $P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$.
- $P(A \cap \overline{B}) = P(A) - P(A \cap B) = 0{,}4 - 0{,}2 = 0{,}2$.
- D'après les lois de De Morgan, $\overline{A} \cap \overline{B} = \overline{A \cup B}$, donc $P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B) = 1 - 0{,}7 = 0{,}3$.
- Enfin, $P(A) \times P(B) = 0{,}4 \times 0{,}5 = 0{,}2 = P(A \cap B)$.

Ainsi $P(A \cap B) = P(A) \times P(B)$ : les événements $A$ et $B$ sont indépendants. La première proposition est donc vraie. Les propositions 2, 3 et 4 sont fausses d'après les calculs ci-dessus ($0{,}7 \neq 0{,}9$, $0{,}2 \neq 0{,}1$ et $0{,}3 \neq 0{,}1$).

Remarquons que $A$ et $B$ sont indépendants sans être incompatibles, puisque $P(A \cap B) = 0{,}2 \neq 0$. La bonne réponse est la première proposition.`,
          skills: ["Indépendance", "Formule de la réunion", "Lois de De Morgan"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq affirmations suivantes, cocher celles qui sont toujours vraies, pour tous événements $A$ et $B$ d'une expérience aléatoire.`,
          options: [
            r`Si $A$ et $B$ sont incompatibles, alors $P(A \cup B) = P(A) + P(B)$.`,
            r`Si $P(A \cap B) = P(A) \times P(B)$, alors $A$ et $B$ sont indépendants.`,
            r`Si $A$ et $B$ sont indépendants, alors $A$ et $B$ sont incompatibles.`,
            r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
            r`Si $P(A) = 0{,}6$ et $P(B) = 0{,}7$, alors $A$ et $B$ peuvent être incompatibles.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Reprenons chaque affirmation.

- Affirmation 1 (vraie) : si $A$ et $B$ sont incompatibles, alors $A \cap B = \varnothing$, donc $P(A \cap B) = 0$, et la formule générale $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ donne bien $P(A \cup B) = P(A) + P(B)$.

- Affirmation 2 (vraie) : c'est la définition de l'indépendance de deux événements de probabilités non nulles : $A$ et $B$ sont indépendants lorsque $P(A \cap B) = P(A) \times P(B)$.

- Affirmation 3 (fausse) : deux événements indépendants ne sont en général pas incompatibles. Contre-exemple : on lance deux fois une pièce équilibrée, $A$ = « pile au premier lancer », $B$ = « pile au second lancer ». Alors $P(A) = P(B) = \dfrac{1}{2}$, $P(A \cap B) = \dfrac{1}{4} = P(A) \times P(B)$ : les événements sont indépendants, mais $P(A \cap B) = \dfrac{1}{4} \neq 0$, donc ils ne sont pas incompatibles.

- Affirmation 4 (vraie) : c'est la formule de la réunion, valable pour tous événements $A$ et $B$.

- Affirmation 5 (fausse) : si $A$ et $B$ étaient incompatibles, on aurait $P(A \cup B) = P(A) + P(B) = 0{,}6 + 0{,}7 = 1{,}3 > 1$, ce qui est impossible puisque toute probabilité est inférieure ou égale à $1$. Donc $A$ et $B$ ne peuvent pas être incompatibles.

Les affirmations toujours vraies sont les affirmations 1, 2 et 4.`,
          skills: ["Incompatibilité", "Indépendance", "Contre-exemple", "Majoration"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Deux événements $A$ et $B$ vérifient $P(A) > 0$, $P(B) > 0$ et $P(A \cap B) = P(A) \times P(B)$. Comment appelle-t-on de tels événements ? Donner le mot attendu (un seul mot).`,
          answer: {
            type: "short",
            accepted: ["indépendants", "indépendant", "independants", "independant", "événements indépendants"],
          },
          points: 1,
          solution: r`Par définition, deux événements $A$ et $B$ de probabilités non nulles sont dits **indépendants** lorsque
$$P(A \cap B) = P(A) \times P(B).$$
Cette égalité signifie que la réalisation de l'un ne modifie pas la probabilité de réalisation de l'autre : en effet, si $P(A) > 0$, l'égalité équivaut à
$$P(B \mid A) = \dfrac{P(A \cap B)}{P(A)} = P(B).$$
Le mot attendu est donc « indépendants ».

Attention à ne pas confondre avec « incompatibles » : deux événements incompatibles vérifient $P(A \cap B) = 0$ et ne sont indépendants que dans le cas dégénéré où l'un des deux est de probabilité nulle.`,
          skills: ["Indépendance", "Vocabulaire", "Probabilité conditionnelle"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Une pièce truquée et deux urnes",
      statement: r`On dispose de deux urnes :
- l'urne $A$ contient $3$ boules rouges et $1$ boule noire ;
- l'urne $B$ contient $2$ boules rouges et $3$ boules noires.

Toutes les boules sont indiscernables au toucher. On lance une pièce de monnaie truquée qui donne « pile » avec la probabilité $x$, où $x$ est un réel fixé tel que $0 \leqslant x \leqslant 1$, et « face » avec la probabilité $1 - x$. Si la pièce donne « pile », on tire une boule dans l'urne $A$ ; si elle donne « face », on tire une boule dans l'urne $B$.

On note $A$ l'événement « la pièce donne pile » et $R$ l'événement « la boule tirée est rouge ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer la probabilité $P(R)$ que la boule tirée soit rouge en fonction de $x$.`,
          answer: { type: "expression", expected: "7*x/20+2/5", variable: "x" },
          points: 2,
          solution: r`Construisons l'arbre pondéré de l'expérience.

- Premier niveau : $P(A) = x$ et $P(\overline{A}) = 1 - x$.
- Deuxième niveau : sachant $A$, on tire dans l'urne $A$ qui contient $3$ boules rouges sur $4$, donc $P(R \mid A) = \dfrac{3}{4}$. Sachant $\overline{A}$, on tire dans l'urne $B$ qui contient $2$ boules rouges sur $5$, donc $P(R \mid \overline{A}) = \dfrac{2}{5}$.

Par la formule du produit :
$$P(A \cap R) = x \times \dfrac{3}{4} = \dfrac{3x}{4}, \qquad P(\overline{A} \cap R) = (1 - x) \times \dfrac{2}{5} = \dfrac{2(1-x)}{5}.$$
Les événements $A \cap R$ et $\overline{A} \cap R$ sont incompatibles et leur réunion vaut $R$. La formule des probabilités totales donne donc
$$P(R) = \dfrac{3x}{4} + \dfrac{2(1-x)}{5} = \dfrac{15x}{20} + \dfrac{8 - 8x}{20} = \dfrac{7x + 8}{20} = \dfrac{7x}{20} + \dfrac{2}{5}.$$

Ainsi $P(R) = \dfrac{7x}{20} + \dfrac{2}{5}$. Vérifions les cas extrêmes : pour $x = 0$, on tire toujours dans $B$ et $P(R) = \dfrac{2}{5}$ ; pour $x = 1$, on tire toujours dans $A$ et $P(R) = \dfrac{7}{20} + \dfrac{8}{20} = \dfrac{15}{20} = \dfrac{3}{4}$. C'est cohérent.`,
          skills: ["Arbre pondéré", "Probabilités totales", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour quelle valeur de $x$ a-t-on $P(R) = \dfrac{1}{2}$ ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 7 },
          points: 1.5,
          solution: r`D'après la question 1, l'équation $P(R) = \dfrac{1}{2}$ s'écrit
$$\dfrac{7x}{20} + \dfrac{2}{5} = \dfrac{1}{2}.$$
Soustrayons $\dfrac{2}{5}$ aux deux membres :
$$\dfrac{7x}{20} = \dfrac{1}{2} - \dfrac{2}{5} = \dfrac{5}{10} - \dfrac{4}{10} = \dfrac{1}{10}.$$
En multipliant par $20$ :
$$7x = \dfrac{20}{10} = 2, \qquad \text{d'où} \qquad x = \dfrac{2}{7}.$$

Cette valeur appartient bien à l'intervalle $[0\,;\,1]$, donc elle est acceptable. Vérification : $P(R) = \dfrac{7}{20} \times \dfrac{2}{7} + \dfrac{2}{5} = \dfrac{2}{20} + \dfrac{8}{20} = \dfrac{10}{20} = \dfrac{1}{2}$.

La valeur cherchée est $x = \dfrac{2}{7}$.`,
          skills: ["Équation du premier degré", "Probabilités totales", "Validation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose désormais que $x = \dfrac{1}{2}$ (la pièce est équilibrée). Calculer $P(A \mid R)$, la probabilité que la pièce ait donné « pile » sachant que la boule tirée est rouge. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 15 / 23 },
          points: 1.75,
          solution: r`Par définition,
$$P(A \mid R) = \dfrac{P(A \cap R)}{P(R)}.$$
Pour $x = \dfrac{1}{2}$, d'après la question 1,
$$P(R) = \dfrac{7}{20} \times \dfrac{1}{2} + \dfrac{2}{5} = \dfrac{7}{40} + \dfrac{16}{40} = \dfrac{23}{40}.$$
Par ailleurs,
$$P(A \cap R) = P(A) \times P(R \mid A) = \dfrac{1}{2} \times \dfrac{3}{4} = \dfrac{3}{8} = \dfrac{15}{40}.$$
On en déduit
$$P(A \mid R) = \dfrac{\frac{15}{40}}{\frac{23}{40}} = \dfrac{15}{23}.$$

Interprétation : sachant que la boule est rouge, la probabilité que la pièce ait donné « pile » vaut $\dfrac{15}{23} \approx 0{,}652$, ce qui est supérieur à $\dfrac{1}{2}$ : l'urne $A$ contenant une plus forte proportion de boules rouges ($\dfrac{3}{4}$ contre $\dfrac{2}{5}$), le tirage d'une boule rouge favorise l'hypothèse « pile ».

La probabilité cherchée est $\dfrac{15}{23}$.`,
          skills: ["Formule de Bayes", "Probabilité conditionnelle", "Arbre pondéré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On conserve $x = \dfrac{1}{2}$. Les événements $A$ et $R$ sont-ils indépendants ?`,
          options: [
            r`Non, car $P(A \cap R) = \dfrac{3}{8}$ et $P(A) \times P(R) = \dfrac{23}{80}$.`,
            r`Oui, car $P(R \mid A) = \dfrac{3}{4}$.`,
            r`Non, car $A$ et $R$ sont incompatibles.`,
            r`Oui, car $P(A) = \dfrac{1}{2}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Deux événements $A$ et $R$ sont indépendants si et seulement si $P(A \cap R) = P(A) \times P(R)$.

Pour $x = \dfrac{1}{2}$ :
- $P(A) = \dfrac{1}{2}$ ;
- d'après la question 3, $P(R) = \dfrac{23}{40}$ ;
- $P(A \cap R) = P(A) \times P(R \mid A) = \dfrac{1}{2} \times \dfrac{3}{4} = \dfrac{3}{8}$.

Calculons le produit :
$$P(A) \times P(R) = \dfrac{1}{2} \times \dfrac{23}{40} = \dfrac{23}{80}, \qquad P(A \cap R) = \dfrac{3}{8} = \dfrac{30}{80}.$$
Comme $\dfrac{30}{80} \neq \dfrac{23}{80}$, les événements $A$ et $R$ ne sont pas indépendants : la première proposition est vraie.

Les autres propositions sont fausses : la deuxième confond indépendance et valeur de $P(R \mid A)$ (d'ailleurs $P(R \mid A) = \dfrac{3}{4} \neq P(R) = \dfrac{23}{40}$) ; la troisième est absurde car $A$ et $R$ peuvent se réaliser simultanément (tirer une boule rouge dans l'urne $A$), donc ils ne sont pas incompatibles ; la quatrième ne justifie rien. La bonne réponse est la première proposition.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "QCM justifié"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Un test de dépistage",
      statement: r`Dans une population, une maladie est présente chez $1\,\%$ des personnes. On dispose d'un test de dépistage dont on sait que :
- $95\,\%$ des personnes malades obtiennent un test positif ;
- $90\,\%$ des personnes saines obtiennent un test négatif.

On choisit une personne au hasard dans la population et on lui fait passer le test. On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». On suppose que les pourcentages sont exacts et que la population est assez grande pour que le choix d'une personne au hasard donne exactement ces proportions.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(T)$ qu'une personne choisie au hasard ait un test positif. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 217 / 2000 },
          points: 1.5,
          solution: r`Traduisons l'énoncé en probabilités :
$$P(M) = \dfrac{1}{100} = 0{,}01, \qquad P(T \mid M) = \dfrac{95}{100} = \dfrac{19}{20}, \qquad P(\overline{T} \mid \overline{M}) = \dfrac{90}{100} = \dfrac{9}{10}.$$
Comme $P(\overline{T} \mid \overline{M}) = \dfrac{9}{10}$, on a $P(T \mid \overline{M}) = 1 - \dfrac{9}{10} = \dfrac{1}{10}$. C'est la probabilité d'un « faux positif » chez une personne saine.

Calculons les probabilités des intersections :
$$P(M \cap T) = P(M) \times P(T \mid M) = \dfrac{1}{100} \times \dfrac{19}{20} = \dfrac{19}{2000},$$
$$P(\overline{M} \cap T) = P(\overline{M}) \times P(T \mid \overline{M}) = \dfrac{99}{100} \times \dfrac{1}{10} = \dfrac{99}{1000} = \dfrac{198}{2000}.$$
Les événements $M \cap T$ et $\overline{M} \cap T$ sont incompatibles et leur réunion est $T$. La formule des probabilités totales donne
$$P(T) = \dfrac{19}{2000} + \dfrac{198}{2000} = \dfrac{217}{2000}.$$

La probabilité qu'un test soit positif est donc $P(T) = \dfrac{217}{2000} = 0{,}1085$.`,
          skills: ["Probabilités totales", "Test de dépistage", "Arbre pondéré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité $P(M \mid T)$ qu'une personne ayant un test positif soit réellement malade. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 19 / 217 },
          points: 1.75,
          solution: r`Par la formule de Bayes,
$$P(M \mid T) = \dfrac{P(M \cap T)}{P(T)}.$$
D'après la question 1, $P(M \cap T) = \dfrac{19}{2000}$ et $P(T) = \dfrac{217}{2000}$. Ainsi
$$P(M \mid T) = \dfrac{\frac{19}{2000}}{\frac{217}{2000}} = \dfrac{19}{217}.$$

Le nombre $19$ est premier et ne divise pas $217 = 7 \times 31$, donc la fraction est irréductible. Numériquement, $P(M \mid T) \approx 0{,}0876$ : environ $8{,}8\,\%$ des personnes testées positives sont réellement malades.

Ce résultat peut surprendre : la maladie étant rare ($1\,\%$), les faux positifs ($10\,\%$ des personnes saines, soit une très grande majorité de la population) sont beaucoup plus nombreux que les vrais positifs. La probabilité cherchée est $\dfrac{19}{217}$.`,
          skills: ["Formule de Bayes", "Test de dépistage", "Interprétation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$P(T \mid M) = \dfrac{19}{20}$.`,
            r`$P(\overline{M} \cap T) = \dfrac{99}{1000}$.`,
            r`Les événements $M$ et $T$ sont indépendants.`,
            r`$P(M \mid T) > P(M)$.`,
            r`$P(M \mid T) = \dfrac{19}{20}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.75,
          solution: r`Reprenons les données et les résultats précédents : $P(M) = \dfrac{1}{100}$, $P(T \mid M) = \dfrac{95}{100} = \dfrac{19}{20}$, $P(M \cap T) = \dfrac{19}{2000}$, $P(T) = \dfrac{217}{2000}$ et $P(M \mid T) = \dfrac{19}{217}$.

- Proposition 1 (vraie) : c'est la sensibilité du test donnée par l'énoncé, $P(T \mid M) = \dfrac{19}{20}$.

- Proposition 2 (vraie) : $P(\overline{M} \cap T) = P(\overline{M}) \times P(T \mid \overline{M}) = \dfrac{99}{100} \times \dfrac{1}{10} = \dfrac{99}{1000}$. C'est la probabilité d'un faux positif.

- Proposition 3 (fausse) : comparons $P(M \cap T)$ et $P(M) \times P(T)$. On a $P(M \cap T) = \dfrac{19}{2000}$ et
$$P(M) \times P(T) = \dfrac{1}{100} \times \dfrac{217}{2000} = \dfrac{217}{200000},$$
ce qui est très différent de $\dfrac{19}{2000} = \dfrac{1900}{200000}$. Les événements $M$ et $T$ ne sont pas indépendants (heureusement pour le test !).

- Proposition 4 (vraie) : $P(M \mid T) = \dfrac{19}{217} \approx 0{,}0876$, tandis que $P(M) = 0{,}01$. Un test positif multiplie donc par près de $9$ la probabilité d'être malade, même si elle reste faible.

- Proposition 5 (fausse) : $\dfrac{19}{20}$ est $P(T \mid M)$, la probabilité d'un test positif sachant que la personne est malade, et non l'inverse $P(M \mid T) = \dfrac{19}{217}$. Confondre $P(T \mid M)$ et $P(M \mid T)$ est l'erreur classique du « renversement de conditionnement ».

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Test de dépistage", "Indépendance", "Renversement du conditionnement"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Deux épreuves et une session de rattrapage",
      statement: r`Un concours comporte deux épreuves, notées $E_1$ et $E_2$. Les résultats aux deux épreuves sont indépendants l'un de l'autre. Un candidat réussit l'épreuve $E_1$ avec la probabilité $\dfrac{3}{5}$ et réussit l'épreuve $E_2$ avec la probabilité $\dfrac{2}{3}$. Pour être admis, un candidat doit réussir les deux épreuves.

On note $S_1$ l'événement « le candidat réussit $E_1$ » et $S_2$ l'événement « le candidat réussit $E_2$ ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité qu'un candidat soit admis. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.5,
          solution: r`Un candidat est admis lorsque les événements $S_1$ et $S_2$ sont tous deux réalisés : la probabilité cherchée est $P(S_1 \cap S_2)$.

Comme les résultats aux deux épreuves sont indépendants,
$$P(S_1 \cap S_2) = P(S_1) \times P(S_2) = \dfrac{3}{5} \times \dfrac{2}{3} = \dfrac{6}{15} = \dfrac{2}{5}.$$

La probabilité qu'un candidat soit admis est donc $\dfrac{2}{5} = 0{,}4$.`,
          skills: ["Indépendance", "Formule du produit", "Modélisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Sachant qu'un candidat n'a pas été admis, quelle est la probabilité qu'il ait échoué à l'épreuve $E_2$ ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 5 / 9 },
          points: 1.5,
          solution: r`Notons $N = \overline{S_1 \cap S_2}$ l'événement « le candidat n'est pas admis » et $F_2 = \overline{S_2}$ l'événement « il échoue à $E_2$ ». On cherche $P(F_2 \mid N)$.

Calculons d'abord $P(N)$ :
$$P(N) = 1 - P(S_1 \cap S_2) = 1 - \dfrac{2}{5} = \dfrac{3}{5}.$$
L'événement $F_2 \cap N$ signifie que le candidat échoue à $E_2$ et n'est pas admis. Or, s'il échoue à $E_2$, il n'est certainement pas admis : donc $F_2 \subset N$ et $F_2 \cap N = F_2$. De plus, $P(F_2) = 1 - P(S_2) = 1 - \dfrac{2}{3} = \dfrac{1}{3}$.

Ainsi
$$P(F_2 \mid N) = \dfrac{P(F_2 \cap N)}{P(N)} = \dfrac{\frac{1}{3}}{\frac{3}{5}} = \dfrac{1}{3} \times \dfrac{5}{3} = \dfrac{5}{9}.$$

Remarque : on peut retrouver ce résultat en découpant l'événement $N$ selon l'épreuve $E_1$. Le candidat n'est pas admis soit parce qu'il échoue à $E_2$ (probabilité $\dfrac{1}{3}$, qu'il réussisse ou non $E_1$), soit parce qu'il réussit $E_2$ mais échoue à $E_1$ (probabilité $\dfrac{2}{3} \times \dfrac{2}{5} = \dfrac{4}{15}$). On vérifie bien que $\dfrac{1}{3} + \dfrac{4}{15} = \dfrac{5}{15} + \dfrac{4}{15} = \dfrac{9}{15} = \dfrac{3}{5} = P(N)$.

La probabilité cherchée est donc $\dfrac{5}{9}$.`,
          skills: ["Probabilité conditionnelle", "Événement contraire", "Décomposition par cas"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Les candidats non admis à la première session sont autorisés à repasser les deux épreuves lors d'une session de rattrapage. On suppose que, pour un candidat donné, les résultats aux deux épreuves restent indépendants et gardent les mêmes probabilités $\dfrac{3}{5}$ et $\dfrac{2}{3}$, et que les résultats de la session de rattrapage sont indépendants de ceux de la première session.

Calculer la probabilité qu'un candidat soit admis à l'issue de l'une au moins des deux sessions. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 16 / 25 },
          points: 1.5,
          solution: r`Pour une session donnée, la probabilité d'être admis est, d'après la question 1,
$$p = \dfrac{3}{5} \times \dfrac{2}{3} = \dfrac{2}{5},$$
et la probabilité de ne pas être admis à cette session est donc
$$q = 1 - p = 1 - \dfrac{2}{5} = \dfrac{3}{5}.$$

Les résultats des deux sessions étant indépendants, la probabilité de n'être admis à aucune des deux sessions est
$$q \times q = \left(\dfrac{3}{5}\right)^2 = \dfrac{9}{25}.$$

L'événement « être admis à l'issue de l'une au moins des deux sessions » est le contraire de « n'être admis à aucune session ». Sa probabilité vaut donc
$$1 - \dfrac{9}{25} = \dfrac{25}{25} - \dfrac{9}{25} = \dfrac{16}{25}.$$

On peut aussi décomposer : admis à la première session ($\dfrac{2}{5}$), ou recalé puis admis au rattrapage ($\dfrac{3}{5} \times \dfrac{2}{5} = \dfrac{6}{25}$), ce qui donne
$$\dfrac{2}{5} + \dfrac{6}{25} = \dfrac{10}{25} + \dfrac{6}{25} = \dfrac{16}{25}.$$

La probabilité cherchée est $\dfrac{16}{25} = 0{,}64$.`,
          skills: ["Événement contraire", "Indépendance", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
