import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités conditionnelles n°3.
 * Quatre exercices équilibrés de 5 points (12 questions) : arbre paramétré et
 * probabilité totale, indépendance de deux événements avec deux dés, formule de
 * Bayes avec trois ateliers, tirages sans remise et indépendance.
 */
const exam: Exam = {
  id: "llg-1re-probabilites-conditionnelles-3",
  levelId: "premiere",
  chapterId: "1re-probabilites-conditionnelles",
  title: "Devoir type LLG / Henry-IV — Probabilités conditionnelles (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Épreuve équilibrée en quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : arbre pondéré avec paramètre, indépendance de deux événements avec deux dés, formule de Bayes avec trois ateliers, tirages sans remise. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Arbre pondéré",
    "Indépendance",
    "Bayes",
    "Tirages sans remise",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Deux imprimantes, paramètre x
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Deux imprimantes et taux de défaut inconnu",
      statement: r`Une association édite des affiches à l'aide de deux imprimantes $A$ et $B$. L'imprimante $A$ réalise $60\,\%$ des impressions et l'imprimante $B$ réalise les $40\,\%$ restants. Une étude interne indique que $3\,\%$ des impressions de $A$ sont défectueuses. Le taux de défaut de l'imprimante $B$ est inconnu : on le note $x$, avec $x \in [0\,;1]$.

On prélève une affiche au hasard dans l'ensemble de la production. On note :
- $A$ l'événement « l'affiche a été imprimée par $A$ » ;
- $B$ l'événement « l'affiche a été imprimée par $B$ » ;
- $D$ l'événement « l'affiche est défectueuse ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer $P(D)$ en fonction de $x$ (on utilisera la lettre $x$ comme variable).`,
          answer: { type: "expression", expected: "0.018+0.4*x", variable: "x" },
          points: 2,
          solution: r`On a $P(A) = 0{,}6$, $P(B) = 0{,}4$ et $P_A(D) = 0{,}03$. Par ailleurs, l'énoncé donne $P_B(D) = x$.

Les événements $A$ et $B$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(D) = P(A\cap D) + P(B\cap D) = P(A)\times P_A(D) + P(B)\times P_B(D).$$
En remplaçant par les données,
$$P(D) = 0{,}6\times 0{,}03 + 0{,}4\times x = 0{,}018 + 0{,}4x.$$
L'expression demandée est donc
$$P(D) = 0{,}018 + 0{,}4x\quad\left(\text{soit }\frac{9}{500}+\frac{2}{5}x\right).$$
On vérifie que si $x = 0$, on retrouve $P(D) = 0{,}018$ : seules les impressions de $A$ peuvent alors être défectueuses.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On observe que $5\,\%$ des affiches produites sont défectueuses. En déduire la valeur de $x$, c'est-à-dire le taux de défaut de l'imprimante $B$.`,
          answer: { type: "numeric", value: 0.08 },
          points: 1.5,
          solution: r`L'observation donne $P(D) = 0{,}05$. D'après la question précédente,
$$0{,}018 + 0{,}4x = 0{,}05.$$
On résout cette équation :
$$0{,}4x = 0{,}05 - 0{,}018 = 0{,}032,$$
$$x = \frac{0{,}032}{0{,}4} = 0{,}08.$$
Le taux de défaut de l'imprimante $B$ est donc
$$x = 0{,}08 = 8\,\%.$$
On vérifie : $0{,}6\times 0{,}03 + 0{,}4\times 0{,}08 = 0{,}018 + 0{,}032 = 0{,}05$.`,
          skills: ["Équation", "Probabilités totales", "Interprétation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Avec la valeur $x = 0{,}08$ trouvée à la question précédente, une affiche prélevée est défectueuse. Calculer la probabilité qu'elle ait été imprimée par l'imprimante $A$.`,
          answer: { type: "numeric", value: 9 / 25 },
          points: 1.5,
          solution: r`Par définition de la probabilité conditionnelle,
$$P_D(A) = \frac{P(A\cap D)}{P(D)}.$$
On connaît $P(D) = 0{,}05$ et
$$P(A\cap D) = P(A)\times P_A(D) = 0{,}6\times 0{,}03 = 0{,}018.$$
Ainsi,
$$P_D(A) = \frac{0{,}018}{0{,}05} = \frac{18}{50} = \frac{9}{25} = 0{,}36.$$
Sachant que l'affiche est défectueuse, la probabilité qu'elle provienne de l'imprimante $A$ vaut
$$P_D(A) = \frac{9}{25}.$$
On peut vérifier que $P_D(B) = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, ce qui est cohérent avec
$$\frac{P(B\cap D)}{P(D)} = \frac{0{,}4\times 0{,}08}{0{,}05} = \frac{0{,}032}{0{,}05} = \frac{16}{25}.$$`,
          skills: ["Bayes", "Probabilité conditionnelle", "Calcul de probabilité"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Deux dés et indépendance
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Deux dés et indépendance d'événements",
      statement: r`On lance deux dés cubiques équilibrés, l'un après l'autre, et on note les numéros obtenus. On considère les événements :
- $A$ : « les deux dés affichent le même numéro » ;
- $B$ : « la somme des deux numéros est égale à $6$ » ;
- $C$ : « la somme des deux numéros est paire ».

Les $36$ issues $(i\,;j)$, avec $1\leqslant i\leqslant 6$ et $1\leqslant j\leqslant 6$, sont équiprobables.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(A\cap B)$ et $P(A)$.`,
          answer: { type: "numeric", value: 1 / 36 },
          points: 1,
          solution: r`L'événement $A\cap B$ est réalisé lorsque les deux dés affichent le même numéro et que la somme vaut $6$. Si les deux dés affichent $k$, la somme vaut $2k$ ; elle vaut $6$ si et seulement si $k = 3$. La seule issue favorable est donc $(3\,;3)$.

Parmi les $36$ issues équiprobables,
$$P(A\cap B) = \frac{1}{36}.$$
L'événement $A$ est réalisé par les $6$ issues $(1\,;1)$, $(2\,;2)$, …, $(6\,;6)$, donc
$$P(A) = \frac{6}{36} = \frac{1}{6}.$$
La valeur demandée est $P(A\cap B) = \dfrac{1}{36}$.`,
          skills: ["Dénombrement", "Équiprobabilité", "Intersection"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P_A(B)$, probabilité que la somme vaille $6$ sachant que les deux dés affichent le même numéro.`,
          answer: { type: "numeric", value: 1 / 6 },
          points: 1.25,
          solution: r`Par définition,
$$P_A(B) = \frac{P(A\cap B)}{P(A)} = \frac{\frac{1}{36}}{\frac{6}{36}} = \frac{1}{6}.$$
On peut aussi raisonner directement : sachant que les deux dés affichent le même numéro, les $6$ issues possibles sont $(1\,;1)$, $(2\,;2)$, …, $(6\,;6)$, et une seule, $(3\,;3)$, donne une somme égale à $6$.
Ainsi,
$$P_A(B) = \frac{1}{6}.$$
On note que $P(B) = \dfrac{5}{36}$ (les issues $(1\,;5)$, $(2\,;4)$, $(3\,;3)$, $(4\,;2)$, $(5\,;1)$), donc $P_A(B)\neq P(B)$.`,
          skills: ["Probabilité conditionnelle", "Dénombrement", "Dés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`La somme des deux numéros est paire. Calculer $P_C(A)$, probabilité que les deux dés affichent le même numéro sachant que la somme est paire.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.5,
          solution: r`Une somme est paire lorsque les deux numéros ont la même parité : soit les deux sont pairs, soit les deux sont impairs. Il y a $3$ numéros pairs et $3$ numéros impairs, donc le nombre d'issues réalisant $C$ est
$$3\times 3 + 3\times 3 = 9 + 9 = 18.$$
Ainsi,
$$P(C) = \frac{18}{36} = \frac{1}{2}.$$
L'événement $A\cap C$ est réalisé lorsque les deux dés affichent le même numéro (la somme $2k$ est alors toujours paire) : les $6$ issues $(k\,;k)$ conviennent, donc
$$P(A\cap C) = \frac{6}{36} = \frac{1}{6}.$$
Par définition de la probabilité conditionnelle,
$$P_C(A) = \frac{P(A\cap C)}{P(C)} = \frac{\frac{1}{6}}{\frac{1}{2}} = \frac{1}{6}\times 2 = \frac{1}{3}.$$
La probabilité demandée est donc $P_C(A) = \dfrac{1}{3}$.`,
          skills: ["Probabilité conditionnelle", "Parité", "Dénombrement"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes, quelle est la seule vraie ?`,
          options: [
            r`Les événements $A$ et $B$ sont indépendants.`,
            r`$P_A(B) = \dfrac{5}{36}$.`,
            r`$P(A) = P_A(B)$.`,
            r`$P(A\cap B) = \dfrac{1}{18}$.`,
            r`$P_C(A) = \dfrac{1}{6}$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Reprenons les calculs.
- Indépendance de $A$ et $B$ : $P(A)\times P(B) = \dfrac{1}{6}\times\dfrac{5}{36} = \dfrac{5}{216}$, tandis que $P(A\cap B) = \dfrac{1}{36} = \dfrac{6}{216}$. Les deux nombres sont différents, donc $A$ et $B$ ne sont pas indépendants. L'affirmation 1 est fausse.
- On a calculé $P_A(B) = \dfrac{1}{6}$, et non $\dfrac{5}{36}$. L'affirmation 2 est fausse.
- On a $P(A) = \dfrac{1}{6}$ et, d'après la question 2, $P_A(B) = \dfrac{1}{6}$ : l'affirmation 3 est vraie.
- $P(A\cap B) = \dfrac{1}{36}$, et non $\dfrac{1}{18}$. L'affirmation 4 est fausse.
- D'après la question 3, $P_C(A) = \dfrac{1}{3}$, et non $\dfrac{1}{6}$. L'affirmation 5 est fausse. On vérifie au passage que $A$ et $C$ ne sont pas indépendants : $P(A\cap C) = \dfrac{1}{6}$ (les issues $(k\,;k)$ donnent une somme paire), alors que $P(A)\times P(C) = \dfrac{1}{6}\times\dfrac{1}{2} = \dfrac{1}{12}$.

La seule affirmation vraie est donc la troisième : $P(A) = P_A(B)$.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "Analyse de propositions"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Trois ateliers et contrôle qualité
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Trois ateliers et pièce défectueuse",
      statement: r`Une entreprise fabrique des pièces mécaniques dans trois ateliers $A$, $B$ et $C$ :
- l'atelier $A$ produit $50\,\%$ des pièces, et $1\,\%$ de sa production est défectueuse ;
- l'atelier $B$ produit $30\,\%$ des pièces, et $4\,\%$ de sa production est défectueuse ;
- l'atelier $C$ produit $20\,\%$ des pièces, et $5\,\%$ de sa production est défectueuse.

On prélève une pièce au hasard dans la production totale. On note $D$ l'événement « la pièce est défectueuse ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que la probabilité qu'une pièce soit défectueuse est $P(D) = \dfrac{27}{1000}$.`,
          answer: { type: "numeric", value: 27 / 1000 },
          points: 1.75,
          solution: r`Les ateliers $A$, $B$ et $C$ produisent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces, donc
$$P(A) = 0{,}5, \qquad P(B) = 0{,}3, \qquad P(C) = 0{,}2.$$
Les événements $A$, $B$ et $C$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(D) = P(A\cap D) + P(B\cap D) + P(C\cap D).$$
Par la formule des probabilités composées,
$$P(A\cap D) = 0{,}5\times 0{,}01 = 0{,}005,$$
$$P(B\cap D) = 0{,}3\times 0{,}04 = 0{,}012,$$
$$P(C\cap D) = 0{,}2\times 0{,}05 = 0{,}010.$$
On en déduit
$$P(D) = 0{,}005 + 0{,}012 + 0{,}010 = 0{,}027 = \frac{27}{1000}.$$
Il y a donc $2{,}7\,\%$ de pièces défectueuses dans la production totale.`,
          skills: ["Probabilités totales", "Partition", "Arbre pondéré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Une pièce prélevée est défectueuse. Calculer la probabilité $P_D(B)$ qu'elle provienne de l'atelier $B$.`,
          answer: { type: "numeric", value: 4 / 9 },
          points: 1.75,
          solution: r`Par définition de la probabilité conditionnelle,
$$P_D(B) = \frac{P(B\cap D)}{P(D)}.$$
On a calculé $P(B\cap D) = 0{,}012$ et $P(D) = 0{,}027$. Donc
$$P_D(B) = \frac{0{,}012}{0{,}027} = \frac{12}{27} = \frac{4}{9}.$$
Sachant que la pièce est défectueuse, la probabilité qu'elle provienne de l'atelier $B$ vaut
$$P_D(B) = \frac{4}{9} \approx 0{,}444.$$`,
          skills: ["Bayes", "Probabilité conditionnelle", "Calcul de probabilité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est l'atelier le plus probable à l'origine d'une pièce défectueuse ?`,
          options: [
            r`L'atelier $A$.`,
            r`L'atelier $B$.`,
            r`L'atelier $C$.`,
            r`Les ateliers $A$ et $C$ à égalité.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Calculons les trois probabilités conditionnelles :
$$P_D(A) = \frac{P(A\cap D)}{P(D)} = \frac{0{,}005}{0{,}027} = \frac{5}{27},$$
$$P_D(B) = \frac{0{,}012}{0{,}027} = \frac{12}{27} = \frac{4}{9},$$
$$P_D(C) = \frac{0{,}010}{0{,}027} = \frac{10}{27}.$$
On vérifie que
$$\frac{5}{27} + \frac{12}{27} + \frac{10}{27} = \frac{27}{27} = 1.$$
Comparons les numérateurs : $12 > 10 > 5$, donc
$$P_D(B) > P_D(C) > P_D(A).$$
L'atelier $B$ est le plus probable à l'origine d'une pièce défectueuse, avec une probabilité $\dfrac{12}{27} = \dfrac{4}{9}$. La bonne réponse est donc la deuxième proposition.`,
          skills: ["Bayes", "Comparaison", "Interprétation"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Deux boules sans remise
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Deux tirages sans remise dans une urne",
      statement: r`Une urne contient $3$ boules rouges et $2$ boules vertes, indiscernables au toucher. On tire successivement deux boules, sans remise.

On note :
- $R_1$ l'événement « la première boule tirée est rouge » ;
- $R_2$ l'événement « la seconde boule tirée est rouge ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité que les deux boules tirées soient de la même couleur.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.5,
          solution: r`L'événement « les deux boules sont de la même couleur » est la réunion disjointe des événements « les deux boules sont rouges » et « les deux boules sont vertes ».

Pour les deux boules rouges :
$$P(R_1\cap R_2) = P(R_1)\times P_{R_1}(R_2) = \frac{3}{5}\times\frac{2}{4} = \frac{6}{20} = \frac{3}{10}.$$
Pour les deux boules vertes :
$$P(\overline{R_1}\cap\overline{R_2}) = P(\overline{R_1})\times P_{\overline{R_1}}(\overline{R_2}) = \frac{2}{5}\times\frac{1}{4} = \frac{2}{20} = \frac{1}{10}.$$
Ces deux événements étant incompatibles,
$$P(\text{même couleur}) = \frac{3}{10} + \frac{1}{10} = \frac{4}{10} = \frac{2}{5}.$$
La probabilité demandée est donc $\dfrac{2}{5}$.`,
          skills: ["Tirages sans remise", "Arbre pondéré", "Probabilités composées"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P(R_2)$, probabilité que la seconde boule tirée soit rouge.`,
          answer: { type: "numeric", value: 3 / 5 },
          points: 1.75,
          solution: r`Les événements $R_1$ et $\overline{R_1}$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(R_2) = P(R_1\cap R_2) + P(\overline{R_1}\cap R_2).$$
On a déjà $P(R_1\cap R_2) = \dfrac{3}{10}$. Pour le second terme, si la première boule est verte, l'urne contient encore $3$ boules rouges et $1$ boule verte, soit $4$ boules, donc
$$P_{\overline{R_1}}(R_2) = \frac{3}{4}.$$
Ainsi,
$$P(\overline{R_1}\cap R_2) = P(\overline{R_1})\times P_{\overline{R_1}}(R_2) = \frac{2}{5}\times\frac{3}{4} = \frac{6}{20} = \frac{3}{10}.$$
On en déduit
$$P(R_2) = \frac{3}{10} + \frac{3}{10} = \frac{6}{10} = \frac{3}{5}.$$
La probabilité que la seconde boule tirée soit rouge vaut donc $\dfrac{3}{5}$, ce qui est égal à $P(R_1)$ : c'est le principe de symétrie des tirages sans remise.`,
          skills: ["Probabilités totales", "Tirages sans remise", "Symétrie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$R_1$ et $R_2$ sont indépendants.`,
            r`$P(R_2) = P(R_1)$.`,
            r`$P_{R_1}(R_2) = \dfrac{1}{2}$.`,
            r`$P(R_1\cap R_2) = \dfrac{9}{25}$.`,
            r`$P_{R_1}(R_2) = P(R_2)$.`,
          ],
          answer: { type: "multi", correct: [1, 2] },
          points: 1.75,
          solution: r`Reprenons chaque affirmation.
- Deux événements $R_1$ et $R_2$ sont indépendants si et seulement si $P(R_1\cap R_2) = P(R_1)\times P(R_2)$. Or $P(R_1\cap R_2) = \dfrac{3}{10} = 0{,}3$ et
$$P(R_1)\times P(R_2) = \frac{3}{5}\times\frac{3}{5} = \frac{9}{25} = 0{,}36.$$
Comme $0{,}3 \neq 0{,}36$, les événements $R_1$ et $R_2$ ne sont pas indépendants : l'affirmation 1 est fausse.
- D'après les questions 1 et 2, $P(R_1) = \dfrac{3}{5}$ et $P(R_2) = \dfrac{3}{5}$ : l'affirmation 2 est vraie.
- Si la première boule est rouge, il reste $2$ boules rouges sur $4$ boules, donc $P_{R_1}(R_2) = \dfrac{2}{4} = \dfrac{1}{2}$ : l'affirmation 3 est vraie.
- On a calculé $P(R_1\cap R_2) = \dfrac{3}{10}$, et non $\dfrac{9}{25}$ : l'affirmation 4 est fausse.
- $P_{R_1}(R_2) = \dfrac{1}{2}$ alors que $P(R_2) = \dfrac{3}{5}$ : ces probabilités sont différentes, l'affirmation 5 est fausse. C'est d'ailleurs cohérent avec la non-indépendance de $R_1$ et $R_2$.

Les affirmations vraies sont donc la deuxième et la troisième.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "Tirages sans remise"],
        },
      ],
    },
  ],
};

export default exam;
