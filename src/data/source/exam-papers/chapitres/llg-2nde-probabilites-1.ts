import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités n°1.
 * Trois exercices : urne, événements et probabilités conditionnelles (6,5 pts) ;
 * arbre pondéré, probabilités totales et formule de Bayes (6 pts) ;
 * tableau croisé, indépendance et complémentaire (7,5 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-probabilites-1",
  levelId: "seconde",
  chapterId: "2nde-probabilites",
  title: "Devoir type LLG / Henry-IV — Probabilités (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : tirage dans une urne et probabilités conditionnelles, arbre pondéré, probabilités totales et formule de Bayes, tableau croisé et indépendance. Sujet original, non officiel.",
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
    {
      id: "ex1",
      title: "Exercice 1 — Une urne, trois couleurs et des numéros",
      statement: r`Une urne contient $15$ boules indiscernables au toucher, réparties ainsi :
- $6$ boules rouges numérotées $1$, $2$, $3$, $4$, $5$, $6$ ;
- $5$ boules bleues numérotées $1$, $2$, $3$, $4$, $5$ ;
- $4$ boules vertes numérotées $1$, $2$, $3$, $4$.

On tire une boule au hasard dans l'urne. Chaque boule a la même probabilité d'être tirée. On note :
- $R$ l'événement « la boule tirée est rouge » ;
- $E$ l'événement « la boule tirée porte un numéro pair ».

Pour un événement $A$, on note $\overline{A}$ son événement contraire et $P(A)$ sa probabilité. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(R \cup E)$ que la boule tirée soit rouge ou porte un numéro pair. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`L'urne contient $15$ boules indiscernables au toucher : les $15$ issues sont équiprobables.

- Il y a $6$ boules rouges, donc $P(R) = \dfrac{6}{15} = \dfrac{2}{5}$.
- Comptons les boules portant un numéro pair : $3$ rouges ($2$, $4$, $6$), $2$ bleues ($2$, $4$) et $2$ vertes ($2$, $4$), soit $3 + 2 + 2 = 7$ boules. Ainsi $P(E) = \dfrac{7}{15}$.
- Les boules qui sont à la fois rouges et portent un numéro pair sont les boules rouges $2$, $4$ et $6$ : il y en a $3$, donc $P(R \cap E) = \dfrac{3}{15} = \dfrac{1}{5}$.

La formule de la réunion donne alors
$$P(R \cup E) = P(R) + P(E) - P(R \cap E) = \dfrac{6}{15} + \dfrac{7}{15} - \dfrac{3}{15} = \dfrac{10}{15} = \dfrac{2}{3}.$$
On peut aussi compter directement les boules favorables : les $6$ boules rouges et les $4$ boules non rouges portant un numéro pair (les bleues $2$, $4$ et les vertes $2$, $4$), soit $10$ boules sur $15$. La probabilité cherchée est donc $\dfrac{2}{3}$.`,
          skills: ["Équiprobabilité", "Formule de la réunion", "Intersection"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Sachant que la boule tirée est rouge, quelle est la probabilité qu'elle porte un numéro pair ? Autrement dit, calculer $P(E \mid R)$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.5,
          solution: r`Par définition de la probabilité conditionnelle, pourvu que $P(R) \neq 0$,
$$P(E \mid R) = \dfrac{P(E \cap R)}{P(R)}.$$
D'après la question 1, $P(E \cap R) = \dfrac{3}{15}$ et $P(R) = \dfrac{6}{15}$. On obtient donc
$$P(E \mid R) = \dfrac{\frac{3}{15}}{\frac{6}{15}} = \dfrac{3}{6} = \dfrac{1}{2}.$$

On peut aussi raisonner directement : sachant que la boule est rouge, on choisit au hasard l'une des $6$ boules rouges, qui sont équiprobables. Trois d'entre elles ($2$, $4$ et $6$) portent un numéro pair, d'où une probabilité de $\dfrac{3}{6} = \dfrac{1}{2}$.

Ainsi $P(E \mid R) = \dfrac{1}{2} = 0{,}5$.`,
          skills: ["Probabilité conditionnelle", "Équiprobabilité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sachant que la boule tirée porte un numéro pair, quelle est la probabilité qu'elle soit rouge ? Autrement dit, calculer $P(R \mid E)$. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 3 / 7 },
          points: 1.75,
          solution: r`De même,
$$P(R \mid E) = \dfrac{P(R \cap E)}{P(E)}.$$
D'après la question 1, $P(R \cap E) = \dfrac{3}{15}$ et $P(E) = \dfrac{7}{15}$. Par conséquent
$$P(R \mid E) = \dfrac{\frac{3}{15}}{\frac{7}{15}} = \dfrac{3}{7}.$$

Contrôlons par un raisonnement direct : sachant que le numéro est pair, la boule tirée est l'une des $7$ boules portant un numéro pair, toutes équiprobables ; parmi elles, $3$ sont rouges ($2$, $4$, $6$). La probabilité vaut donc $\dfrac{3}{7}$.

Remarquons que $P(E \mid R) = \dfrac{1}{2}$ et $P(R \mid E) = \dfrac{3}{7}$ sont différentes : les deux conditionnements ne donnent pas le même résultat. La probabilité cherchée est $\dfrac{3}{7}$.`,
          skills: ["Probabilité conditionnelle", "Conditionnement inverse"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$P(R \cap E) = \dfrac{1}{5}$.`,
            r`Les événements $R$ et $E$ sont indépendants.`,
            r`Les événements $R$ et $E$ sont incompatibles.`,
            r`$P(\overline{R} \cap \overline{E}) = \dfrac{1}{3}$.`,
            r`$P(R \cup E) = P(R) + P(E)$.`,
          ],
          answer: { type: "multi", correct: [0, 3] },
          points: 1.75,
          solution: r`Reprenons les valeurs obtenues : $P(R) = \dfrac{6}{15} = \dfrac{2}{5}$, $P(E) = \dfrac{7}{15}$, $P(R \cap E) = \dfrac{3}{15} = \dfrac{1}{5}$ et $P(R \cup E) = \dfrac{2}{3}$.

- Proposition 1 (vraie) : $P(R \cap E) = \dfrac{3}{15} = \dfrac{1}{5}$.

- Proposition 2 (fausse) : comparons $P(R \cap E)$ et $P(R) \times P(E)$. On a
$$P(R) \times P(E) = \dfrac{2}{5} \times \dfrac{7}{15} = \dfrac{14}{75}, \qquad P(R \cap E) = \dfrac{1}{5} = \dfrac{15}{75}.$$
Comme $\dfrac{15}{75} \neq \dfrac{14}{75}$, les événements $R$ et $E$ ne sont pas indépendants.

- Proposition 3 (fausse) : deux événements incompatibles n'ont aucune issue commune, c'est-à-dire $P(R \cap E) = 0$. Or $P(R \cap E) = \dfrac{1}{5} \neq 0$ : les événements ne sont pas incompatibles.

- Proposition 4 (vraie) : d'après les lois de De Morgan, $\overline{R} \cap \overline{E} = \overline{R \cup E}$. Donc
$$P(\overline{R} \cap \overline{E}) = 1 - P(R \cup E) = 1 - \dfrac{2}{3} = \dfrac{1}{3}.$$

- Proposition 5 (fausse) : la formule générale est $P(R \cup E) = P(R) + P(E) - P(R \cap E)$. L'égalité $P(R \cup E) = P(R) + P(E)$ n'est vraie que si $P(R \cap E) = 0$, c'est-à-dire si les événements sont incompatibles, ce qui n'est pas le cas ici. Numériquement, $P(R) + P(E) = \dfrac{13}{15} \neq \dfrac{2}{3}$.

Les propositions vraies sont donc les propositions 1 et 4.`,
          skills: ["Indépendance", "Événements incompatibles", "Lois de De Morgan"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Deux ateliers, un arbre pondéré",
      statement: r`Une entreprise fabrique des pièces électroniques dans deux ateliers $A$ et $B$. L'atelier $A$ assure $60\,\%$ de la production totale et l'atelier $B$ le reste. Une étude statistique montre que $2\,\%$ des pièces produites par l'atelier $A$ sont défectueuses et que $5\,\%$ des pièces produites par l'atelier $B$ sont défectueuses.

On prélève une pièce au hasard dans la production totale, supposée suffisamment importante pour que les proportions soient exactement celles indiquées. On note $A$ l'événement « la pièce provient de l'atelier $A$ », $B$ l'événement « la pièce provient de l'atelier $B$ » et $D$ l'événement « la pièce est défectueuse ». On pourra s'aider d'un arbre pondéré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(D)$ qu'une pièce prélevée au hasard soit défectueuse. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 4 / 125 },
          points: 2,
          solution: r`Traduisons les données en probabilités. Comme l'atelier $A$ assure $60\,\%$ de la production, $P(A) = 0{,}6 = \dfrac{3}{5}$, et donc $P(B) = 1 - 0{,}6 = 0{,}4 = \dfrac{2}{5}$.

Les taux de pièces défectueuses donnent les probabilités conditionnelles :
$$P(D \mid A) = 0{,}02 = \dfrac{1}{50}, \qquad P(D \mid B) = 0{,}05 = \dfrac{1}{20}.$$
On en déduit les probabilités des intersections à l'aide de la formule du produit :
$$P(A \cap D) = P(A) \times P(D \mid A) = 0{,}6 \times 0{,}02 = 0{,}012,$$
$$P(B \cap D) = P(B) \times P(D \mid B) = 0{,}4 \times 0{,}05 = 0{,}02.$$

Les événements $A \cap D$ et $B \cap D$ sont incompatibles (une pièce ne provient pas à la fois de $A$ et de $B$) et leur réunion est l'événement $D$ : une pièce défectueuse vient nécessairement de l'un des deux ateliers. La formule des probabilités totales donne donc
$$P(D) = P(A \cap D) + P(B \cap D) = 0{,}012 + 0{,}020 = 0{,}032.$$
En fraction irréductible, $P(D) = \dfrac{32}{1000} = \dfrac{4}{125}$.

La probabilité qu'une pièce soit défectueuse est donc $\dfrac{4}{125}$ (soit $3{,}2\,\%$).`,
          skills: ["Arbre pondéré", "Probabilités totales", "Formule du produit"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Sachant que la pièce prélevée est défectueuse, calculer la probabilité $P(A \mid D)$ qu'elle provienne de l'atelier $A$.`,
          answer: { type: "numeric", value: 3 / 8, tolerance: 0 },
          points: 2,
          solution: r`Par définition de la probabilité conditionnelle,
$$P(A \mid D) = \dfrac{P(A \cap D)}{P(D)}.$$
D'après la question 1, $P(A \cap D) = 0{,}012$ et $P(D) = 0{,}032$. Ainsi
$$P(A \mid D) = \dfrac{0{,}012}{0{,}032} = \dfrac{12}{32} = \dfrac{3}{8} = 0{,}375.$$

Interprétation : parmi les pièces défectueuses, $37{,}5\,\%$ proviennent de l'atelier $A$, alors que cet atelier produit $60\,\%$ des pièces. L'atelier $B$, moins important en volume, fabrique proportionnellement plus de pièces défectueuses, ce qui « sur-représente » $B$ parmi les pièces défectueuses.

La probabilité cherchée est donc $P(A \mid D) = \dfrac{3}{8}$.`,
          skills: ["Formule de Bayes", "Probabilité conditionnelle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sachant que la pièce prélevée est défectueuse, quelle est la probabilité qu'elle provienne de l'atelier $B$ ?`,
          options: [
            r`$\dfrac{5}{8}$`,
            r`$\dfrac{3}{8}$`,
            r`$\dfrac{1}{20}$`,
            r`$\dfrac{1}{25}$`,
            r`$\dfrac{2}{5}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`On cherche $P(B \mid D)$. Par définition,
$$P(B \mid D) = \dfrac{P(B \cap D)}{P(D)} = \dfrac{0{,}02}{0{,}032} = \dfrac{20}{32} = \dfrac{5}{8} = 0{,}625.$$

On pouvait aussi utiliser le fait que, sachant que la pièce est défectueuse, elle provient soit de $A$, soit de $B$, donc
$$P(B \mid D) = 1 - P(A \mid D) = 1 - \dfrac{3}{8} = \dfrac{5}{8}.$$

Vérifions les autres propositions : $\dfrac{3}{8}$ est $P(A \mid D)$ (et non $P(B \mid D)$) ; $\dfrac{1}{20}$ est $P(D \mid B)$ ; $\dfrac{1}{25}$ n'intervient pas ici ; $\dfrac{2}{5}$ est $P(B)$, la proportion de pièces produites par $B$ avant tout conditionnement. La bonne réponse est donc $\dfrac{5}{8}$, c'est-à-dire la première proposition.`,
          skills: ["Formule de Bayes", "Complémentaire", "Interprétation"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — L'école de musique et son tableau croisé",
      statement: r`Une école de musique compte $240$ élèves. Chaque élève pratique exactement un instrument parmi deux, le piano ou le violon, et appartient à l'un des deux niveaux, débutant ou avancé. Le tableau suivant donne la répartition des élèves :

| | Débutant | Avancé | Total |
|:--|:--:|:--:|:--:|
| Piano | $90$ | $60$ | $150$ |
| Violon | $30$ | $60$ | $90$ |
| Total | $120$ | $120$ | $240$ |

On choisit un élève au hasard parmi les $240$ élèves de l'école. On note $P$ l'événement « l'élève choisi joue du piano » et $A$ l'événement « l'élève choisi est avancé ». Toutes les réponses devront être justifiées à partir du tableau.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(A \mid P)$ qu'un élève soit avancé sachant qu'il joue du piano. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.75,
          solution: r`On demande $P(A \mid P)$ : on se place parmi les élèves qui jouent du piano. D'après le tableau, il y a $150$ pianistes, dont $60$ sont avancés. Donc
$$P(A \mid P) = \dfrac{P(A \cap P)}{P(P)} = \dfrac{\frac{60}{240}}{\frac{150}{240}} = \dfrac{60}{150} = \dfrac{2}{5} = 0{,}4.$$

Directement dans le tableau : sur la ligne « Piano », la proportion d'élèves avancés est $\dfrac{60}{150} = \dfrac{2}{5}$.

La probabilité cherchée est donc $\dfrac{2}{5}$.`,
          skills: ["Tableau croisé", "Probabilité conditionnelle", "Lecture de données"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité $P(P \mid A)$ qu'un élève avancé joue du piano. On donnera la valeur exacte.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.75,
          solution: r`Cette fois, on se place parmi les élèves avancés. D'après le tableau, il y a $120$ élèves avancés, dont $60$ pianistes. Ainsi
$$P(P \mid A) = \dfrac{P(P \cap A)}{P(A)} = \dfrac{\frac{60}{240}}{\frac{120}{240}} = \dfrac{60}{120} = \dfrac{1}{2} = 0{,}5.$$

Directement dans la colonne « Avancé » : la proportion de pianistes est $\dfrac{60}{120} = \dfrac{1}{2}$.

Remarquons que $P(A \mid P) = \dfrac{2}{5}$ et $P(P \mid A) = \dfrac{1}{2}$ sont différentes : là encore, le conditionnement n'est pas symétrique. La probabilité cherchée est $\dfrac{1}{2}$.`,
          skills: ["Tableau croisé", "Probabilité conditionnelle", "Conditionnement inverse"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Les événements $P$ et $A$ sont-ils indépendants ?`,
          options: [
            r`Non, car $P(P \cap A) = \dfrac{1}{4}$ et $P(P) \times P(A) = \dfrac{5}{16}$.`,
            r`Oui, car $P(P \cap A) = P(P) \times P(A) = \dfrac{1}{4}$.`,
            r`Non, car les événements $P$ et $A$ ne sont pas incompatibles.`,
            r`Oui, car $P(P \mid A) = P(P)$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Deux événements $P$ et $A$ de probabilités non nulles sont indépendants si et seulement si
$$P(P \cap A) = P(P) \times P(A).$$

Calculons chaque membre à partir du tableau.
- Les élèves à la fois pianistes et avancés sont au nombre de $60$, donc $P(P \cap A) = \dfrac{60}{240} = \dfrac{1}{4}$.
- $150$ élèves sur $240$ jouent du piano, donc $P(P) = \dfrac{150}{240} = \dfrac{5}{8}$.
- $120$ élèves sur $240$ sont avancés, donc $P(A) = \dfrac{120}{240} = \dfrac{1}{2}$.

Ainsi
$$P(P) \times P(A) = \dfrac{5}{8} \times \dfrac{1}{2} = \dfrac{5}{16}, \qquad P(P \cap A) = \dfrac{1}{4} = \dfrac{4}{16}.$$
Comme $\dfrac{4}{16} \neq \dfrac{5}{16}$, les événements $P$ et $A$ ne sont pas indépendants : la première proposition est vraie.

Les autres propositions sont fausses : la deuxième affirme à tort l'égalité ; la troisième confond non-indépendance et non-incompatibilité (deux événements peuvent être incompatibles et non indépendants, ou le contraire) ; la quatrième est fausse car $P(P \mid A) = \dfrac{1}{2}$ tandis que $P(P) = \dfrac{5}{8}$. La bonne réponse est la première proposition.`,
          skills: ["Indépendance", "Tableau croisé", "Contre-exemple"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la probabilité $P(\overline{P} \cap \overline{A})$ que l'élève choisi ne joue pas du piano et ne soit pas avancé. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 1 / 8 },
          points: 2,
          solution: r`L'événement $\overline{P} \cap \overline{A}$ est réalisé par les élèves qui ne jouent pas du piano (donc jouent du violon) et qui sont débutants. D'après le tableau, il y en a $30$ sur $240$, donc
$$P(\overline{P} \cap \overline{A}) = \dfrac{30}{240} = \dfrac{1}{8}.$$

On peut retrouver ce résultat par les lois de De Morgan :
$$\overline{P} \cap \overline{A} = \overline{P \cup A}, \qquad P(\overline{P} \cap \overline{A}) = 1 - P(P \cup A).$$
Or, par la formule de la réunion,
$$P(P \cup A) = P(P) + P(A) - P(P \cap A) = \dfrac{150}{240} + \dfrac{120}{240} - \dfrac{60}{240} = \dfrac{210}{240} = \dfrac{7}{8}.$$
D'où $P(\overline{P} \cap \overline{A}) = 1 - \dfrac{7}{8} = \dfrac{1}{8}$.

Les deux méthodes concordent : la probabilité cherchée est $\dfrac{1}{8}$.`,
          skills: ["Lois de De Morgan", "Complémentaire", "Tableau croisé"],
        },
      ],
    },
  ],
};

export default exam;
