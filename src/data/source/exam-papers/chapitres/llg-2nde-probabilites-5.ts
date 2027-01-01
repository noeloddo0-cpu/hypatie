import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités n°5.
 * Quatre exercices : indépendance, complémentaire et sommes (4,5 pts) ;
 * dé truqué avec paramètre et équation du second degré (6 pts) ;
 * bornes de P(A ∩ B), cas limite et « pour aller plus loin » (5,5 pts) ;
 * trois urnes et tirages successifs avec remise (4 pts). Quatorze questions.
 */
const exam: Exam = {
  id: "llg-2nde-probabilites-5",
  levelId: "seconde",
  chapterId: "2nde-probabilites",
  title: "Devoir type LLG / Henry-IV — Probabilités (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : indépendance et complémentaire, dé truqué et équation du second degré, encadrement de la probabilité d'une intersection avec une question pour aller plus loin, trois urnes et tirages successifs. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Indépendance",
    "Majoration",
    "Équation du second degré",
    "Probabilités totales",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Indépendance, complémentaire et somme",
      statement: r`Dans tout l'exercice, $A$ et $B$ désignent deux événements d'une même expérience aléatoire, de probabilités strictement positives. On rappelle que $A$ et $B$ sont indépendants lorsque $P(A \cap B) = P(A) \times P(B)$, et que $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre implications suivantes, laquelle est toujours vraie ?`,
          options: [
            r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ sont indépendants.`,
            r`Si $A$ et $B$ sont incompatibles, alors $A$ et $B$ sont indépendants.`,
            r`Si $A$ et $B$ sont indépendants, alors $A$ et $B$ sont incompatibles.`,
            r`Si $A$ et $B$ sont indépendants, alors $P(A \cup B) = 1$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Examinons chaque implication.

- Implication 1 (vraie) : supposons $A$ et $B$ indépendants, c'est-à-dire $P(A \cap B) = P(A) \times P(B)$. L'événement $A$ se partage en deux événements incompatibles : $A \cap B$ et $A \cap \overline{B}$. Donc
$$P(A \cap \overline{B}) = P(A) - P(A \cap B) = P(A) - P(A) \times P(B) = P(A)\big(1 - P(B)\big) = P(A) \times P(\overline{B}).$$
Ainsi $A$ et $\overline{B}$ sont indépendants.

- Implication 2 (fausse) : si $A$ et $B$ sont incompatibles, alors $P(A \cap B) = 0$. Or, comme $P(A) > 0$ et $P(B) > 0$, on a $P(A) \times P(B) > 0$, donc $P(A \cap B) \neq P(A) \times P(B)$. Des événements incompatibles de probabilités non nulles ne sont jamais indépendants.

- Implication 3 (fausse) : deux événements indépendants de probabilités non nulles vérifient $P(A \cap B) = P(A)P(B) > 0$, donc ils ne sont pas incompatibles. Contre-exemple : deux lancers successifs d'une pièce équilibrée, avec $A$ = « pile au premier lancer » et $B$ = « pile au second lancer ».

- Implication 4 (fausse) : contre-exemple avec deux dés équilibrés, $A$ = « le premier dé affiche $1$ » et $B$ = « le second dé affiche $1$ ». Ces événements sont indépendants, $P(A) = P(B) = \dfrac{1}{6}$, et
$$P(A \cup B) = \dfrac{1}{6} + \dfrac{1}{6} - \dfrac{1}{36} = \dfrac{11}{36} \neq 1.$$

La seule implication toujours vraie est la première.`,
          skills: ["Indépendance", "Complémentaire", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On lance deux dés cubiques équilibrés, numérotés de $1$ à $6$. On note $A$ l'événement « le premier dé affiche $1$ ou $2$ » et $B$ l'événement « la somme des deux dés vaut $7$ ». Les événements $A$ et $B$ sont-ils indépendants ? Répondre par oui ou par non.`,
          answer: { type: "short", accepted: ["oui"] },
          points: 1.5,
          solution: r`L'univers est constitué des $36$ couples $(a\,;\,b)$ de résultats, équiprobables.

- Le premier dé affiche $1$ ou $2$ pour les $12$ couples tels que $a = 1$ ou $a = 2$, donc $P(A) = \dfrac{12}{36} = \dfrac{1}{3}$.
- La somme vaut $7$ pour les couples $(1\,;\,6)$, $(2\,;\,5)$, $(3\,;\,4)$, $(4\,;\,3)$, $(5\,;\,2)$ et $(6\,;\,1)$ : il y en a $6$, donc $P(B) = \dfrac{6}{36} = \dfrac{1}{6}$.
- L'événement $A \cap B$ est réalisé par les couples qui satisfont à la fois $a \in \{1\,;\,2\}$ et $a + b = 7$, c'est-à-dire $(1\,;\,6)$ et $(2\,;\,5)$. Ainsi $P(A \cap B) = \dfrac{2}{36} = \dfrac{1}{18}$.

Calculons le produit :
$$P(A) \times P(B) = \dfrac{1}{3} \times \dfrac{1}{6} = \dfrac{1}{18} = P(A \cap B).$$
La condition d'indépendance est vérifiée : les événements $A$ et $B$ sont indépendants. La réponse est « oui ».`,
          skills: ["Indépendance", "Deux dés", "Équiprobabilité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose maintenant que $A$ et $B$ sont indépendants, avec $P(A) = 0{,}4$ et $P(B) = 0{,}3$. Calculer $P(A \cup B)$.`,
          answer: { type: "numeric", value: 0.58 },
          points: 1.5,
          solution: r`Comme $A$ et $B$ sont indépendants,
$$P(A \cap B) = P(A) \times P(B) = 0{,}4 \times 0{,}3 = 0{,}12.$$
La formule de la réunion donne alors
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0{,}4 + 0{,}3 - 0{,}12 = 0{,}58.$$

On peut aussi écrire $P(A \cup B) = \dfrac{4}{10} + \dfrac{3}{10} - \dfrac{12}{100} = \dfrac{40 + 30 - 12}{100} = \dfrac{58}{100} = \dfrac{29}{50}$.

La probabilité cherchée est donc $P(A \cup B) = 0{,}58$.`,
          skills: ["Indépendance", "Formule de la réunion", "Calcul décimal"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un dé truqué et deux lancers",
      statement: r`Un dé cubique truqué est tel que :
- la face $6$ a pour probabilité $x$ ;
- chacune des cinq autres faces ($1$, $2$, $3$, $4$, $5$) a la même probabilité $\dfrac{1 - x}{5}$,

où $x$ est un nombre réel appartenant à l'intervalle $[0\,;\,1]$. On lance ce dé deux fois de suite, de façon indépendante, et on note $R$ l'événement « un $6$ est sorti au moins une fois » et $E$ l'événement « exactement un $6$ est sorti ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer la probabilité $P(R)$ qu'au moins un $6$ sorte en deux lancers en fonction de $x$. On donnera l'expression développée et réduite.`,
          answer: { type: "expression", expected: "2*x-x^2", variable: "x" },
          points: 2,
          solution: r`Il est plus simple de passer par l'événement contraire. L'événement $\overline{R}$ signifie qu'aucun $6$ n'est sorti lors des deux lancers.

À un lancer, la probabilité de ne pas obtenir $6$ est
$$1 - x.$$
Les deux lancers étant indépendants,
$$P(\overline{R}) = (1 - x)^2.$$
On en déduit
$$P(R) = 1 - P(\overline{R}) = 1 - (1 - x)^2 = 1 - (1 - 2x + x^2) = 2x - x^2.$$

On peut vérifier les cas extrêmes : si $x = 0$, le dé ne donne jamais $6$ et $P(R) = 0$ ; si $x = 1$, le dé donne toujours $6$ et $P(R) = 1$. De plus, pour $x = \dfrac{1}{3}$, on obtient $P(R) = \dfrac{2}{3} - \dfrac{1}{9} = \dfrac{5}{9}$, ce qui est cohérent avec $1 - \left(\dfrac{2}{3}\right)^2 = 1 - \dfrac{4}{9} = \dfrac{5}{9}$.

Ainsi $P(R) = 2x - x^2$.`,
          skills: ["Événement contraire", "Indépendance", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour quelle valeur de $x$ a-t-on $P(R) = \dfrac{1}{2}$ ? On donnera la valeur exacte.`,
          answer: { type: "numeric", value: 1 - Math.sqrt(2) / 2 },
          points: 1.5,
          solution: r`D'après la question 1, l'équation $P(R) = \dfrac{1}{2}$ s'écrit
$$2x - x^2 = \dfrac{1}{2}.$$
Multiplions par $-1$ et regroupons :
$$x^2 - 2x + \dfrac{1}{2} = 0.$$
Faisons apparaître un carré parfait :
$$x^2 - 2x + \dfrac{1}{2} = (x - 1)^2 - 1 + \dfrac{1}{2} = (x - 1)^2 - \dfrac{1}{2}.$$
L'équation équivaut donc à
$$(x - 1)^2 = \dfrac{1}{2}, \qquad \text{soit} \qquad x - 1 = \pm \dfrac{1}{\sqrt{2}} = \pm \dfrac{\sqrt{2}}{2}.$$
On obtient deux solutions :
$$x_1 = 1 - \dfrac{\sqrt{2}}{2} \approx 0{,}293 \qquad \text{et} \qquad x_2 = 1 + \dfrac{\sqrt{2}}{2} \approx 1{,}707.$$
Or $x$ doit appartenir à $[0\,;\,1]$ : comme $\dfrac{\sqrt{2}}{2} \approx 0{,}707$, on a $x_1 \in [0\,;\,1]$ mais $x_2 > 1$, donc $x_2$ est à rejeter.

La solution cherchée est donc
$$x = 1 - \dfrac{\sqrt{2}}{2} = \dfrac{2 - \sqrt{2}}{2}.$$
Vérification : pour cette valeur, $1 - x = \dfrac{\sqrt{2}}{2}$, donc $P(\overline{R}) = \left(\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{1}{2}$ et $P(R) = 1 - \dfrac{1}{2} = \dfrac{1}{2}$.`,
          skills: ["Équation du second degré", "Forme canonique", "Contrainte sur l'inconnue"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose désormais que $x = \dfrac{1}{3}$. Calculer la probabilité $P(E)$ qu'exactement un $6$ sorte en deux lancers. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 4 / 9 },
          points: 1.25,
          solution: r`Pour $x = \dfrac{1}{3}$, la probabilité de ne pas obtenir $6$ à un lancer vaut $1 - \dfrac{1}{3} = \dfrac{2}{3}$.

Exactement un $6$ sort en deux lancers dans deux cas incompatibles :
- un $6$ au premier lancer et pas de $6$ au second : probabilité $\dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{2}{9}$ ;
- pas de $6$ au premier lancer et un $6$ au second : probabilité $\dfrac{2}{3} \times \dfrac{1}{3} = \dfrac{2}{9}$.

Les lancers étant indépendants, on additionne ces deux probabilités :
$$P(E) = \dfrac{2}{9} + \dfrac{2}{9} = \dfrac{4}{9}.$$

On peut aussi écrire $P(E) = 2x(1 - x) = 2 \times \dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{4}{9}$. La probabilité cherchée est $\dfrac{4}{9}$.`,
          skills: ["Indépendance", "Événements incompatibles", "Exactement un"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On conserve $x = \dfrac{1}{3}$. Sachant qu'exactement un $6$ est sorti en deux lancers, quelle est la probabilité que ce $6$ soit sorti au premier lancer ?`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Notons $E_1$ l'événement « un $6$ au premier lancer et pas de $6$ au second », et $E_2$ l'événement « pas de $6$ au premier lancer et un $6$ au second ». Alors $E = E_1 \cup E_2$, réunion d'événements incompatibles, et on cherche $P(E_1 \mid E)$.

D'après la question 3, $P(E_1) = \dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{2}{9}$ et $P(E) = \dfrac{4}{9}$. Donc
$$P(E_1 \mid E) = \dfrac{P(E_1 \cap E)}{P(E)} = \dfrac{P(E_1)}{P(E)} = \dfrac{\frac{2}{9}}{\frac{4}{9}} = \dfrac{1}{2}.$$

On peut aussi remarquer que, pour $x = \dfrac{1}{3}$, les deux événements $E_1$ et $E_2$ ont la même probabilité $\dfrac{2}{9}$ : par symétrie, sachant qu'exactement un $6$ est sorti, il y a autant de chances que ce soit au premier ou au second lancer.

La probabilité cherchée est $\dfrac{1}{2}$.`,
          skills: ["Probabilité conditionnelle", "Symétrie", "Événements incompatibles"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Encadrer la probabilité d'une intersection",
      statement: r`Soient $A$ et $B$ deux événements d'une même expérience aléatoire tels que
$$P(A) = 0{,}6 \qquad \text{et} \qquad P(B) = 0{,}7.$$
On rappelle que $0 \leqslant P(A \cap B) \leqslant P(A)$ et que $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, avec $P(A \cup B) \leqslant 1$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la plus petite valeur possible de $P(A \cap B)$. On donnera cette valeur exacte.`,
          answer: { type: "numeric", value: 0.3 },
          points: 1.25,
          solution: r`Partons de la formule de la réunion :
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
que l'on réécrit
$$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}6 + 0{,}7 - P(A \cup B) = 1{,}3 - P(A \cup B).$$

Or toute probabilité est inférieure ou égale à $1$ : $P(A \cup B) \leqslant 1$. En multipliant par $-1$ et en ajoutant $1{,}3$ :
$$P(A \cap B) \geqslant 1{,}3 - 1 = 0{,}3.$$

Cette borne inférieure est atteinte lorsque $P(A \cup B) = 1$ : on dit alors que $A$ et $B$ sont « presque complémentaires ». Par exemple, avec un dé équilibré à $10$ faces, si $A$ est l'événement « obtenir une face parmi $1$, \ldots, $6$ » et $B$ l'événement « obtenir une face parmi $4$, \ldots, $10$ », alors $P(A) = 0{,}6$, $P(B) = 0{,}7$, $A \cup B$ est l'univers tout entier et $P(A \cap B) = 0{,}3$.

La plus petite valeur possible de $P(A \cap B)$ est donc $0{,}3$.`,
          skills: ["Majoration", "Formule de la réunion", "Borne atteignable"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose que $P(A \cap B) = 0{,}3$. Quelle est alors la probabilité qu'aucun des deux événements $A$ et $B$ ne se réalise ?`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1,
          solution: r`L'événement « ni $A$ ni $B$ ne se réalise » est $\overline{A} \cap \overline{B}$. D'après les lois de De Morgan,
$$\overline{A} \cap \overline{B} = \overline{A \cup B}, \qquad \text{donc} \qquad P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B).$$

Calculons $P(A \cup B)$ lorsque $P(A \cap B) = 0{,}3$ :
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0{,}6 + 0{,}7 - 0{,}3 = 1.$$
Ainsi $P(\overline{A} \cap \overline{B}) = 1 - 1 = 0$.

Interprétation : dans ce cas limite, $P(A \cup B) = 1$, donc l'événement $A \cup B$ est certain (presque sûr) et il est impossible que ni $A$ ni $B$ ne se réalise. La probabilité demandée est $0$.`,
          skills: ["Lois de De Morgan", "Complémentaire", "Cas limite"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour quelle valeur de $P(A \cap B)$ les événements $A$ et $B$ sont-ils indépendants ? On donnera cette valeur exacte.`,
          answer: { type: "numeric", value: 0.42 },
          points: 1.5,
          solution: r`Les événements $A$ et $B$ sont indépendants si et seulement si
$$P(A \cap B) = P(A) \times P(B).$$
Ici,
$$P(A) \times P(B) = 0{,}6 \times 0{,}7 = 0{,}42.$$

Vérifions que cette valeur est compatible avec l'encadrement possible de $P(A \cap B)$. On sait que $P(A \cap B) \leqslant \min\big(P(A)\,;\,P(B)\big) = 0{,}6$ et, d'après la question 1, $P(A \cap B) \geqslant 0{,}3$. Or $0{,}3 \leqslant 0{,}42 \leqslant 0{,}6$ : la valeur $0{,}42$ est donc bien possible.

Les événements $A$ et $B$ sont indépendants lorsque $P(A \cap B) = 0{,}42$.`,
          skills: ["Indépendance", "Compatibilité avec les bornes", "Calcul décimal"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`**Pour aller plus loin.** On suppose désormais que $A$ et $B$ sont indépendants et que $P(A) = P(B) = x$, où $x$ est un réel de $[0\,;\,1]$. Exprimer la probabilité $P(\overline{A} \cap \overline{B})$ qu'aucun des deux événements ne se réalise, en fonction de $x$.`,
          answer: { type: "expression", expected: "(1-x)^2", variable: "x" },
          points: 1.75,
          solution: r`D'après les lois de De Morgan, $\overline{A} \cap \overline{B} = \overline{A \cup B}$, donc
$$P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B).$$
Or, $A$ et $B$ étant indépendants, $P(A \cap B) = P(A) \times P(B) = x^2$. La formule de la réunion donne
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = x + x - x^2 = 2x - x^2.$$
Ainsi
$$P(\overline{A} \cap \overline{B}) = 1 - (2x - x^2) = 1 - 2x + x^2 = (1 - x)^2.$$

On pouvait aussi raisonner directement : si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants (c'est l'implication démontrée à la question 1 de l'exercice 1, appliquée deux fois : $A$ et $B$ indépendants donne $A$ et $\overline{B}$ indépendants, puis $\overline{B}$ et $A$ indépendants donne $\overline{B}$ et $\overline{A}$ indépendants). Donc
$$P(\overline{A} \cap \overline{B}) = P(\overline{A}) \times P(\overline{B}) = (1 - x)^2.$$

Contrôle : pour $x = \dfrac{1}{2}$, la formule donne $\left(\dfrac{1}{2}\right)^2 = \dfrac{1}{4}$, ce qui correspond à « obtenir pile aux deux lancers » pour $A$ = « pile au premier lancer » et $B$ = « pile au second lancer ». L'expression cherchée est $(1 - x)^2$.`,
          skills: ["Indépendance", "Lois de De Morgan", "Expression littérale", "Pour aller plus loin"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Trois urnes et deux tirages",
      statement: r`Trois urnes ont la même apparence extérieure. L'une d'elles contient deux boules rouges ; les deux autres contiennent chacune une boule rouge et une boule noire. On ne sait pas laquelle est l'urne à deux boules rouges. Toutes les boules sont indiscernables au toucher.

On choisit une urne au hasard (chacune des trois urnes a la probabilité $\dfrac{1}{3}$ d'être choisie), puis on tire une boule au hasard dans cette urne. On remet ensuite la boule dans l'urne choisie, et on effectue un second tirage dans la même urne, dans les mêmes conditions.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité que la boule tirée lors du premier tirage soit rouge. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.25,
          solution: r`Notons $U$ l'événement « l'urne choisie est celle qui contient deux boules rouges » et $R_1$ l'événement « la boule tirée au premier tirage est rouge ».

- Si l'urne choisie est l'urne à deux boules rouges, la boule tirée est certainement rouge : $P(R_1 \mid U) = 1$.
- Sinon (les deux autres urnes), l'urne contient une boule rouge et une boule noire, donc $P(R_1 \mid \overline{U}) = \dfrac{1}{2}$.

Comme $P(U) = \dfrac{1}{3}$ et $P(\overline{U}) = \dfrac{2}{3}$, la formule des probabilités totales donne
$$P(R_1) = P(U) \times P(R_1 \mid U) + P(\overline{U}) \times P(R_1 \mid \overline{U}) = \dfrac{1}{3} \times 1 + \dfrac{2}{3} \times \dfrac{1}{2} = \dfrac{1}{3} + \dfrac{1}{3} = \dfrac{2}{3}.$$

La probabilité que le premier tirage soit rouge est donc $\dfrac{2}{3}$.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Urnes"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Sachant que la boule tirée lors du premier tirage est rouge, quelle est la probabilité que l'urne choisie soit celle qui contient deux boules rouges ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`On cherche $P(U \mid R_1)$. Par la formule de Bayes,
$$P(U \mid R_1) = \dfrac{P(U \cap R_1)}{P(R_1)}.$$
Or $P(U \cap R_1) = P(U) \times P(R_1 \mid U) = \dfrac{1}{3} \times 1 = \dfrac{1}{3}$, et la question 1 donne $P(R_1) = \dfrac{2}{3}$. Donc
$$P(U \mid R_1) = \dfrac{\frac{1}{3}}{\frac{2}{3}} = \dfrac{1}{2}.$$

Ainsi, après avoir observé une boule rouge, la probabilité que l'urne choisie soit l'urne à deux boules rouges passe de $\dfrac{1}{3}$ à $\dfrac{1}{2}$ : l'observation d'une boule rouge rend cette urne plus vraisemblable, sans permettre de trancher.

La probabilité cherchée est $\dfrac{1}{2}$.`,
          skills: ["Formule de Bayes", "Probabilité conditionnelle", "Urnes"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sachant que le premier tirage a donné une boule rouge, quelle est la probabilité que le second tirage donne lui aussi une boule rouge ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 3 / 4 },
          points: 1.5,
          solution: r`Notons $R_2$ l'événement « la boule tirée au second tirage est rouge ». On cherche $P(R_2 \mid R_1)$.

Sachant que le premier tirage a donné une boule rouge, l'urne choisie est :
- l'urne à deux boules rouges avec la probabilité $P(U \mid R_1) = \dfrac{1}{2}$ (question 2) ; dans ce cas, la boule remise en place, le second tirage donne certainement une boule rouge : $P(R_2 \mid U \cap R_1) = 1$ ;
- une urne à une boule rouge et une boule noire avec la probabilité $P(\overline{U} \mid R_1) = 1 - \dfrac{1}{2} = \dfrac{1}{2}$ ; dans ce cas, le second tirage donne une boule rouge avec la probabilité $\dfrac{1}{2}$.

La formule des probabilités totales, conditionnée par $R_1$, donne alors
$$P(R_2 \mid R_1) = \dfrac{1}{2} \times 1 + \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}.$$

On peut vérifier autrement : $P(R_1 \cap R_2) = \dfrac{1}{3} \times 1^2 + \dfrac{2}{3} \times \left(\dfrac{1}{2}\right)^2 = \dfrac{1}{3} + \dfrac{1}{6} = \dfrac{1}{2}$, donc
$$P(R_2 \mid R_1) = \dfrac{P(R_1 \cap R_2)}{P(R_1)} = \dfrac{\frac{1}{2}}{\frac{2}{3}} = \dfrac{3}{4}.$$

La probabilité cherchée est $\dfrac{3}{4}$.`,
          skills: ["Probabilités totales conditionnelles", "Formule de Bayes", "Tirages avec remise"],
        },
      ],
    },
  ],
};

export default exam;
