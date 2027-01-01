import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités conditionnelles n°1.
 * Trois exercices : production et défauts sur deux machines (7 pts) ;
 * transfert de boule entre deux urnes et formule de Bayes (6,5 pts) ;
 * répétition indépendante de trois lancers et expression en fonction de p (6,5 pts).
 */
const exam: Exam = {
  id: "llg-1re-probabilites-conditionnelles-1",
  levelId: "premiere",
  chapterId: "1re-probabilites-conditionnelles",
  title: "Devoir type LLG / Henry-IV — Probabilités conditionnelles (1re spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : arbre pondéré et défauts sur deux machines, transfert entre deux urnes et probabilité inverse, répétition indépendante de trois lancers avec expression littérale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Probabilités conditionnelles",
    "Arbre pondéré",
    "Probabilités totales",
    "Indépendance",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Deux machines et pièces défectueuses
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Deux machines et pièces défectueuses",
      statement: r`Une usine fabrique des plaques métalliques à l'aide de deux machines $A$ et $B$. La machine $A$ assure $60\,\%$ de la production et la machine $B$ le reste. On prélève une plaque au hasard dans la production totale, toutes les plaques ayant la même chance d'être choisies.

Une étude statistique montre que $2\,\%$ des plaques produites par $A$ sont défectueuses, et que $5\,\%$ des plaques produites par $B$ sont défectueuses.

On note :
- $A$ l'événement « la plaque provient de la machine $A$ » ;
- $B$ l'événement « la plaque provient de la machine $B$ » ;
- $D$ l'événement « la plaque est défectueuse ».

On pourra s'aider d'un arbre pondéré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Traduire les données de l'énoncé en probabilités, puis calculer $P(A\cap D)$ sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 3 / 250 },
          points: 1.5,
          solution: r`La machine $A$ produit $60\,\%$ des plaques, donc
$$P(A) = \frac{60}{100} = \frac{3}{5}, \qquad P(B) = 1 - P(A) = \frac{2}{5}.$$
Parmi les plaques issues de $A$, $2\,\%$ sont défectueuses, donc
$$P_A(D) = \frac{2}{100} = \frac{1}{50}, \qquad P_A(\overline{D}) = \frac{49}{50}.$$
De même, parmi les plaques issues de $B$, $5\,\%$ sont défectueuses :
$$P_B(D) = \frac{5}{100} = \frac{1}{20}, \qquad P_B(\overline{D}) = \frac{19}{20}.$$

L'arbre pondéré comporte à la racine deux branches menant à $A$ et $B$, puis deux branches menant à $D$ et $\overline{D}$ depuis chacune.

D'après la formule des probabilités composées,
$$P(A\cap D) = P(A)\times P_A(D) = \frac{3}{5}\times\frac{1}{50} = \frac{3}{250}.$$
La fraction $\dfrac{3}{250}$ est irréductible, donc
$$P(A\cap D) = \frac{3}{250} = 0{,}012.$$`,
          skills: ["Arbre pondéré", "Probabilités composées", "Fraction irréductible"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que $P(D) = \dfrac{4}{125}$, puis interpréter ce résultat en termes de pourcentage de plaques défectueuses.`,
          answer: { type: "numeric", value: 4 / 125 },
          points: 1.75,
          solution: r`Les événements $A$ et $B$ forment une partition de l'univers (toute plaque provient de l'une des deux machines). D'après la formule des probabilités totales,
$$P(D) = P(A\cap D) + P(B\cap D).$$
On a déjà calculé $P(A\cap D) = \dfrac{3}{250}$. De plus, par la formule des probabilités composées,
$$P(B\cap D) = P(B)\times P_B(D) = \frac{2}{5}\times\frac{1}{20} = \frac{2}{100} = \frac{1}{50}.$$
Ainsi,
$$P(D) = \frac{3}{250} + \frac{1}{50} = \frac{3}{250} + \frac{5}{250} = \frac{8}{250} = \frac{4}{125}.$$
Comme $\dfrac{4}{125} = \dfrac{32}{1000} = 0{,}032$, on en déduit que $3{,}2\,\%$ des plaques produites sont défectueuses.`,
          skills: ["Probabilités totales", "Partition", "Interprétation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Une plaque prélevée est défectueuse. Calculer la probabilité $P_D(A)$ qu'elle provienne de la machine $A$.`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.75,
          solution: r`Par définition de la probabilité conditionnelle,
$$P_D(A) = \frac{P(A\cap D)}{P(D)}.$$
En utilisant les résultats des deux questions précédentes,
$$P_D(A) = \frac{\frac{3}{250}}{\frac{4}{125}} = \frac{3}{250}\times\frac{125}{4} = \frac{3\times 125}{250\times 4} = \frac{3}{2\times 4} = \frac{3}{8}.$$
Ainsi,
$$P_D(A) = \frac{3}{8} = 0{,}375.$$
Sachant que la plaque est défectueuse, il y a donc $37{,}5\,\%$ de chances qu'elle provienne de la machine $A$, contre $62{,}5\,\%$ pour la machine $B$.`,
          skills: ["Probabilité conditionnelle", "Bayes", "Calcul de probabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère les événements $A$ et $D$ définis ci-dessus. Quelle affirmation est vraie ?`,
          options: [
            r`Les événements $A$ et $D$ sont indépendants.`,
            r`$P_A(D) < P(D)$.`,
            r`$P(A)\times P(D) = \dfrac{3}{125}$.`,
            r`$P(A\cap D) = P(A)\times P(D)$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Deux événements $A$ et $D$ sont indépendants si et seulement si
$$P(A\cap D) = P(A)\times P(D).$$
Calculons séparément les deux membres. D'une part, d'après la première question,
$$P(A\cap D) = \frac{3}{250} = \frac{12}{1000} = 0{,}012.$$
D'autre part,
$$P(A)\times P(D) = \frac{3}{5}\times\frac{4}{125} = \frac{12}{625} = \frac{19{,}2}{1000} = 0{,}0192.$$
Comme $\dfrac{3}{250} = \dfrac{15}{1250}$ et $\dfrac{12}{625} = \dfrac{24}{1250}$, on a $P(A\cap D)\neq P(A)\times P(D)$ : les événements $A$ et $D$ ne sont pas indépendants.

Examinons les quatre affirmations :
- la première est fausse, puisque $P(A\cap D)\neq P(A)\times P(D)$ ;
- la deuxième est vraie : $P_A(D) = \dfrac{1}{50} = 0{,}02$ et $P(D) = \dfrac{4}{125} = 0{,}032$, donc $P_A(D) < P(D)$ ;
- la troisième est fausse : $P(A)\times P(D) = \dfrac{12}{625}$, et $\dfrac{12}{625} = \dfrac{12}{625}\neq\dfrac{3}{125} = \dfrac{15}{625}$ ;
- la quatrième est fausse, c'est précisément la caractérisation de l'indépendance qui n'est pas vérifiée.

La seule affirmation vraie est donc la deuxième. On retiendra que $P_A(D) = 0{,}02 \neq 0{,}032 = P(D)$ : le risque de défaut dépend de la machine d'origine.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "Analyse de propositions"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Transfert entre deux urnes
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Transfert entre deux urnes",
      statement: r`On dispose de deux urnes $U_1$ et $U_2$ :
- $U_1$ contient $2$ boules blanches et $3$ boules noires ;
- $U_2$ contient $4$ boules blanches et $1$ boule noire.

Toutes les boules sont indiscernables au toucher. On effectue l'expérience suivante :
1. on tire au hasard une boule dans $U_1$ ;
2. on la place dans $U_2$ (sans la remettre dans $U_1$) ;
3. on tire alors au hasard une boule dans $U_2$.

On note $B_1$ l'événement « la boule tirée de $U_1$ est blanche », $N_1$ son contraire, et $B_2$ l'événement « la boule tirée de $U_2$ est blanche ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P_{N_1}(B_2)$, probabilité que la seconde boule tirée soit blanche sachant que la première était noire.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 2,
          solution: r`Si la boule tirée de $U_1$ est noire (événement $N_1$), on la place dans $U_2$. L'urne $U_2$ contient alors les $4$ boules blanches et la boule noire initiales, auxquelles s'ajoute cette boule noire : elle contient donc $4$ boules blanches et $2$ boules noires, soit $6$ boules en tout.

Le tirage dans $U_2$ étant équiprobable,
$$P_{N_1}(B_2) = \frac{4}{6} = \frac{2}{3}.$$
De la même façon, si la première boule est blanche, $U_2$ contient alors $5$ boules blanches et $1$ boule noire, donc
$$P_{B_1}(B_2) = \frac{5}{6}.$$
La probabilité demandée est $P_{N_1}(B_2) = \dfrac{2}{3}$.`,
          skills: ["Probabilité conditionnelle", "Urnes", "Arbre pondéré"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant un arbre pondéré et la formule des probabilités totales, calculer $P(B_2)$.`,
          answer: { type: "numeric", value: 11 / 15 },
          points: 2.25,
          solution: r`Dans $U_1$, il y a $2$ boules blanches sur $5$ boules, donc
$$P(B_1) = \frac{2}{5}, \qquad P(N_1) = \frac{3}{5}.$$
L'arbre pondéré de l'expérience a pour branches :
- $B_1$ de probabilité $\dfrac{2}{5}$, puis $B_2$ de probabilité conditionnelle $\dfrac{5}{6}$ et $\overline{B_2}$ de probabilité $\dfrac{1}{6}$ ;
- $N_1$ de probabilité $\dfrac{3}{5}$, puis $B_2$ de probabilité conditionnelle $\dfrac{2}{3}$ et $\overline{B_2}$ de probabilité $\dfrac{1}{3}$.

Les événements $B_1$ et $N_1$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(B_2) = P(B_1\cap B_2) + P(N_1\cap B_2).$$
Par la formule des probabilités composées,
$$P(B_1\cap B_2) = P(B_1)\times P_{B_1}(B_2) = \frac{2}{5}\times\frac{5}{6} = \frac{10}{30} = \frac{1}{3},$$
$$P(N_1\cap B_2) = P(N_1)\times P_{N_1}(B_2) = \frac{3}{5}\times\frac{2}{3} = \frac{6}{15} = \frac{2}{5}.$$
On en déduit
$$P(B_2) = \frac{1}{3} + \frac{2}{5} = \frac{5}{15} + \frac{6}{15} = \frac{11}{15}.$$
La probabilité que la seconde boule tirée soit blanche vaut donc $\dfrac{11}{15}$.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Probabilités composées"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la probabilité $P_{B_2}(B_1)$ que la première boule tirée ait été blanche, sachant que la seconde est blanche.`,
          answer: { type: "numeric", value: 5 / 11 },
          points: 2.25,
          solution: r`Par définition de la probabilité conditionnelle,
$$P_{B_2}(B_1) = \frac{P(B_1\cap B_2)}{P(B_2)}.$$
D'après les questions précédentes,
$$P(B_1\cap B_2) = \frac{1}{3} \qquad\text{et}\qquad P(B_2) = \frac{11}{15}.$$
Ainsi,
$$P_{B_2}(B_1) = \frac{\frac{1}{3}}{\frac{11}{15}} = \frac{1}{3}\times\frac{15}{11} = \frac{15}{33} = \frac{5}{11}.$$
Sachant que la seconde boule tirée est blanche, la probabilité que la première l'ait été aussi vaut $\dfrac{5}{11}$.

On peut vérifier la cohérence : $P_{B_2}(N_1) = 1 - \dfrac{5}{11} = \dfrac{6}{11}$, et
$$\frac{P(N_1\cap B_2)}{P(B_2)} = \frac{\frac{2}{5}}{\frac{11}{15}} = \frac{2}{5}\times\frac{15}{11} = \frac{6}{11}.$$
Le résultat est cohérent.`,
          skills: ["Bayes", "Probabilité inverse", "Probabilité conditionnelle"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Trois lancers indépendants
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Trois tirs au but indépendants",
      statement: r`Un joueur s'entraîne au tir au but. À chaque tir, la probabilité qu'il marque est $p = \dfrac{4}{5}$, indépendamment des autres tirs. Il effectue trois tirs successifs.

On note $S_k$ l'événement « le joueur marque lors du $k$-ième tir » pour $k \in \{1\,;2\,;3\}$, et $A$ l'événement « le joueur marque au moins une fois lors des trois tirs ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer $A$ à l'aide des événements $S_1$, $S_2$, $S_3$ et de leurs contraires, puis calculer $P(A)$ sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 124 / 125 },
          points: 2,
          solution: r`L'événement $A$ « marquer au moins une fois » est le contraire de l'événement « ne marquer aucune fois », c'est-à-dire
$$\overline{A} = \overline{S_1}\cap\overline{S_2}\cap\overline{S_3}.$$
Pour chaque tir, la probabilité de manquer est
$$P(\overline{S_k}) = 1 - p = 1 - \frac{4}{5} = \frac{1}{5}.$$
Les trois tirs étant indépendants, les événements $\overline{S_1}$, $\overline{S_2}$, $\overline{S_3}$ le sont aussi. Ainsi,
$$P(\overline{A}) = P(\overline{S_1})\times P(\overline{S_2})\times P(\overline{S_3}) = \left(\frac{1}{5}\right)^3 = \frac{1}{125}.$$
On en déduit
$$P(A) = 1 - P(\overline{A}) = 1 - \frac{1}{125} = \frac{124}{125}.$$
La probabilité que le joueur marque au moins une fois en trois tirs vaut donc $\dfrac{124}{125} = 0{,}992$.`,
          skills: ["Indépendance", "Événement contraire", "Répétition indépendante"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose désormais que la probabilité de marquer à chaque tir est un réel $p \in [0\,;1]$, les trois tirs restant indépendants. Exprimer $P(A)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "1-(1-p)^3", variable: "p" },
          points: 2.25,
          solution: r`Pour tout réel $p\in[0\,;1]$, la probabilité de manquer un tir vaut $1-p$. Les trois tirs étant indépendants, la probabilité de manquer les trois tirs est
$$P(\overline{A}) = (1-p)^3.$$
Par passage à l'événement contraire,
$$P(A) = 1 - P(\overline{A}) = 1 - (1-p)^3.$$
L'expression demandée en fonction de $p$ est donc
$$P(A) = 1 - (1-p)^3.$$
En développant, on obtient aussi
$$1-(1-p)^3 = 3p - 3p^2 + p^3,$$
et l'on vérifie que pour $p = \dfrac{4}{5}$,
$$1 - \left(\frac{1}{5}\right)^3 = \frac{124}{125},$$
ce qui est cohérent avec la question précédente.`,
          skills: ["Expression littérale", "Indépendance", "Événement contraire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On revient à $p = \dfrac{4}{5}$. Calculer la probabilité que le joueur marque exactement deux fois lors des trois tirs.`,
          answer: { type: "numeric", value: 48 / 125 },
          points: 2.25,
          solution: r`L'événement « marquer exactement deux fois » est la réunion disjointe des trois événements
$$S_1\cap S_2\cap\overline{S_3}, \qquad S_1\cap\overline{S_2}\cap S_3, \qquad \overline{S_1}\cap S_2\cap S_3.$$
Par indépendance des tirs, chacun de ces trois événements a pour probabilité
$$p^2(1-p) = \left(\frac{4}{5}\right)^2\times\frac{1}{5} = \frac{16}{25}\times\frac{1}{5} = \frac{16}{125}.$$
Ces trois événements étant incompatibles, la probabilité cherchée est la somme de leurs probabilités :
$$3\times\frac{16}{125} = \frac{48}{125}.$$
Ainsi, la probabilité que le joueur marque exactement deux fois vaut $\dfrac{48}{125} = 0{,}384$.`,
          skills: ["Répétition indépendante", "Événements incompatibles", "Dénombrement"],
        },
      ],
    },
  ],
};

export default exam;
