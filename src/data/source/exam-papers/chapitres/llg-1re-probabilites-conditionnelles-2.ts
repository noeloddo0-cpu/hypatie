import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités conditionnelles n°2.
 * Trois exercices : tableau à double entrée et indépendance (7 pts) ;
 * test de dépistage et formule de Bayes avec paramètre (6,5 pts) ;
 * trois lancers de dé et indépendance (6,5 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-1re-probabilites-conditionnelles-2",
  levelId: "premiere",
  chapterId: "1re-probabilites-conditionnelles",
  title: "Devoir type LLG / Henry-IV — Probabilités conditionnelles (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : tableau à double entrée et indépendance, test de dépistage et probabilité inverse, trois lancers de dé indépendants et test d'indépendance. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Tableau à double entrée",
    "Bayes",
    "Indépendance",
    "Répétition indépendante",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Langues vivantes dans un lycée
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Tableau à double entrée et indépendance",
      statement: r`Dans un lycée de $400$ élèves, on recense le choix de la première langue vivante :
- $240$ élèves sont des filles et $160$ sont des garçons ;
- parmi les filles, $90$ étudient l'espagnol et $150$ l'allemand ;
- parmi les garçons, $70$ étudient l'espagnol et $90$ l'allemand.

On choisit un élève au hasard parmi les $400$ élèves du lycée. On note :
- $F$ l'événement « l'élève choisi est une fille » ;
- $E$ l'événement « l'élève choisi étudie l'espagnol ».

Tous les élèves ayant la même probabilité d'être choisis, on travaille en situation d'équiprobabilité.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Recopier et compléter un tableau à double entrée donnant les effectifs, puis calculer $P(F\cap E)$ sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 9 / 40 },
          points: 1.5,
          solution: r`Le tableau à double entrée des effectifs est le suivant :

$$\begin{array}{c|ccc|c}
 & \text{Espagnol} & \text{Allemand} & \text{Total} & \\ \hline
\text{Filles} & 90 & 150 & 240 \\
\text{Garçons} & 70 & 90 & 160 \\ \hline
\text{Total} & 160 & 240 & 400
\end{array}$$

L'événement $F\cap E$ correspond aux élèves qui sont à la fois des filles et étudient l'espagnol : il y en a $90$. En situation d'équiprobabilité,
$$P(F\cap E) = \frac{90}{400} = \frac{9}{40} = 0{,}225.$$
La fraction $\dfrac{9}{40}$ est irréductible, donc $P(F\cap E) = \dfrac{9}{40}$.`,
          skills: ["Tableau à double entrée", "Équiprobabilité", "Intersection"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité conditionnelle $P_F(E)$ que l'élève étudie l'espagnol sachant que c'est une fille.`,
          answer: { type: "numeric", value: 0.375, tolerance: 0 },
          points: 1.75,
          solution: r`Sachant que l'élève choisi est une fille, on restreint l'univers aux $240$ filles du lycée. Parmi elles, $90$ étudient l'espagnol. Ainsi,
$$P_F(E) = \frac{P(F\cap E)}{P(F)} = \frac{\frac{90}{400}}{\frac{240}{400}} = \frac{90}{240} = \frac{3}{8}.$$
On pouvait aussi lire directement le résultat dans le tableau : $90$ filles espagnol sur $240$ filles.
La probabilité demandée est donc
$$P_F(E) = \frac{3}{8} = 0{,}375.$$`,
          skills: ["Probabilité conditionnelle", "Tableau à double entrée", "Restriction de l'univers"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la probabilité $P_{\overline{F}}(E)$ que l'élève étudie l'espagnol sachant que c'est un garçon.`,
          answer: { type: "numeric", value: 7 / 16 },
          points: 1.75,
          solution: r`L'événement $\overline{F}$ est l'événement « l'élève choisi est un garçon ». Il y a $160$ garçons, dont $70$ étudient l'espagnol. Donc
$$P_{\overline{F}}(E) = \frac{P(\overline{F}\cap E)}{P(\overline{F})} = \frac{\frac{70}{400}}{\frac{160}{400}} = \frac{70}{160} = \frac{7}{16}.$$
Ainsi,
$$P_{\overline{F}}(E) = \frac{7}{16} = 0{,}4375.$$
On remarque que $P_F(E) = 0{,}375$ et $P_{\overline{F}}(E) = 0{,}4375$ sont différents : la pratique de l'espagnol dépend du sexe de l'élève dans ce lycée.`,
          skills: ["Probabilité conditionnelle", "Événement contraire", "Tableau à double entrée"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$P_E(F) = \dfrac{9}{16}$.`,
            r`$P(F)\times P(E) = \dfrac{6}{25}$.`,
            r`Les événements $F$ et $E$ sont indépendants.`,
            r`$P(F\cup E) = \dfrac{31}{40}$.`,
            r`$P_{\overline{F}}(E) = \dfrac{1}{4}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Calculons d'abord les probabilités utiles. Il y a $240$ filles, $160$ élèves qui étudient l'espagnol et $90$ élèves qui sont des filles étudiant l'espagnol, donc
$$P(F) = \frac{240}{400} = \frac{3}{5} = 0{,}6, \qquad P(E) = \frac{160}{400} = \frac{2}{5} = 0{,}4,$$
$$P(F\cap E) = \frac{90}{400} = \frac{9}{40} = 0{,}225.$$

Analysons chaque affirmation.
- $P_E(F) = \dfrac{P(F\cap E)}{P(E)} = \dfrac{\frac{9}{40}}{\frac{2}{5}} = \dfrac{9}{40}\times\dfrac{5}{2} = \dfrac{45}{80} = \dfrac{9}{16}$. L'affirmation 1 est vraie.
- $P(F)\times P(E) = \dfrac{3}{5}\times\dfrac{2}{5} = \dfrac{6}{25} = 0{,}24$. L'affirmation 2 est vraie.
- On a $P(F\cap E) = 0{,}225$ alors que $P(F)\times P(E) = 0{,}24$. Ces nombres sont différents, donc $F$ et $E$ ne sont pas indépendants. L'affirmation 3 est fausse.
- D'après la formule du crible,
$$P(F\cup E) = P(F) + P(E) - P(F\cap E) = \frac{3}{5} + \frac{2}{5} - \frac{9}{40} = 1 - \frac{9}{40} = \frac{31}{40}.$$
L'affirmation 4 est vraie.
- D'après la question 3, $P_{\overline{F}}(E) = \dfrac{7}{16} \neq \dfrac{1}{4}$. L'affirmation 5 est fausse.

Les affirmations vraies sont donc la première, la deuxième et la quatrième.`,
          skills: ["Indépendance", "Formule du crible", "Probabilité conditionnelle"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Test de dépistage
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Test de dépistage et probabilité inverse",
      statement: r`Dans une population, une maladie $M$ touche $4\,\%$ des individus. Un test de dépistage est proposé à tous les individus de la population :
- si l'individu est malade, le test est positif dans $95\,\%$ des cas ;
- si l'individu n'est pas malade, le test est positif dans $10\,\%$ des cas (faux positif).

On choisit un individu au hasard dans la population et on lui fait passer le test. On note :
- $M$ l'événement « l'individu est malade » ;
- $T$ l'événement « le test est positif ».`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(M\cap T)$ qu'un individu soit malade et ait un test positif, sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 19 / 500 },
          points: 1.5,
          solution: r`La maladie touche $4\,\%$ de la population, donc
$$P(M) = \frac{4}{100} = \frac{1}{25}, \qquad P(\overline{M}) = \frac{96}{100} = \frac{24}{25}.$$
Sachant que l'individu est malade, le test est positif avec la probabilité
$$P_M(T) = \frac{95}{100} = \frac{19}{20}.$$
D'après la formule des probabilités composées,
$$P(M\cap T) = P(M)\times P_M(T) = \frac{1}{25}\times\frac{19}{20} = \frac{19}{500}.$$
Ainsi, $P(M\cap T) = \dfrac{19}{500} = 0{,}038$.`,
          skills: ["Probabilités composées", "Arbre pondéré", "Test de dépistage"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer que la probabilité qu'un individu ait un test positif est $P(T) = \dfrac{67}{500}$.`,
          answer: { type: "numeric", value: 67 / 500 },
          points: 1.75,
          solution: r`Les événements $M$ et $\overline{M}$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(T) = P(M\cap T) + P(\overline{M}\cap T).$$
On a déjà $P(M\cap T) = \dfrac{19}{500}$. D'autre part, sachant que l'individu n'est pas malade, le test est positif avec la probabilité $P_{\overline{M}}(T) = \dfrac{10}{100} = \dfrac{1}{10}$, donc
$$P(\overline{M}\cap T) = P(\overline{M})\times P_{\overline{M}}(T) = \frac{24}{25}\times\frac{1}{10} = \frac{24}{250} = \frac{48}{500}.$$
Ainsi,
$$P(T) = \frac{19}{500} + \frac{48}{500} = \frac{67}{500} = 0{,}134.$$
La probabilité qu'un individu ait un test positif vaut donc $\dfrac{67}{500}$.`,
          skills: ["Probabilités totales", "Partition", "Arbre pondéré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Un individu a un test positif. Calculer la probabilité $P_T(M)$ qu'il soit réellement malade.`,
          answer: { type: "numeric", value: 19 / 67 },
          points: 1.75,
          solution: r`Par définition de la probabilité conditionnelle,
$$P_T(M) = \frac{P(M\cap T)}{P(T)}.$$
En utilisant les résultats précédents,
$$P_T(M) = \frac{\frac{19}{500}}{\frac{67}{500}} = \frac{19}{67}.$$
Sachant que le test est positif, la probabilité que l'individu soit malade est donc
$$P_T(M) = \frac{19}{67} \approx 0{,}284.$$
Ce résultat peut surprendre : malgré un test sensible, moins d'un tiers des tests positifs correspondent à des individus réellement malades, car la maladie est rare et les faux positifs nombreux. C'est l'effet de base de la formule de Bayes.`,
          skills: ["Bayes", "Probabilité inverse", "Interprétation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On suppose maintenant que la proportion d'individus malades est un réel $p \in [0\,;1]$, les caractéristiques du test restant inchangées ($P_M(T) = 0{,}95$ et $P_{\overline{M}}(T) = 0{,}10$). Exprimer $P(T)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "0.1+0.85*p", variable: "p" },
          points: 1.5,
          solution: r`La proportion d'individus malades est $p$, donc
$$P(M) = p, \qquad P(\overline{M}) = 1-p.$$
D'après la formule des probabilités totales,
$$P(T) = P(M)\times P_M(T) + P(\overline{M})\times P_{\overline{M}}(T).$$
En remplaçant par les valeurs de l'énoncé,
$$P(T) = p\times 0{,}95 + (1-p)\times 0{,}10 = 0{,}95p + 0{,}10 - 0{,}10p = 0{,}10 + 0{,}85p.$$
L'expression demandée est donc
$$P(T) = 0{,}1 + 0{,}85p.$$
On vérifie que pour $p = 0{,}04$, on retrouve $0{,}1 + 0{,}85\times 0{,}04 = 0{,}1 + 0{,}034 = 0{,}134 = \dfrac{67}{500}$.`,
          skills: ["Probabilités totales", "Calcul littéral", "Paramètre"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Trois lancers de dé
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Trois lancers de dé et indépendance",
      statement: r`On lance trois fois de suite un dé cubique équilibré, de façon indépendante. On note :
- $E_1$ l'événement « le premier lancer donne $6$ » ;
- $A$ l'événement « au moins un des trois lancers donne $6$ ».

Les trois lancers sont modélisés par une répétition d'expériences identiques et indépendantes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $P(\overline{A})$, probabilité qu'aucun des trois lancers ne donne $6$.`,
          answer: { type: "numeric", value: 125 / 216 },
          points: 1.5,
          solution: r`Pour un lancer, la probabilité de ne pas obtenir $6$ est
$$P(\overline{E_1}) = \frac{5}{6}$$
(et de même pour les deuxième et troisième lancers). Les trois lancers étant indépendants, les événements « ne pas obtenir $6$ au lancer $k$ » sont indépendants. Ainsi,
$$P(\overline{A}) = \left(\frac{5}{6}\right)^3 = \frac{5^3}{6^3} = \frac{125}{216}.$$
La probabilité qu'aucun des trois lancers ne donne $6$ vaut donc $\dfrac{125}{216}$.`,
          skills: ["Répétition indépendante", "Événement contraire", "Indépendance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire $P(A)$, probabilité d'obtenir au moins un $6$ lors des trois lancers.`,
          answer: { type: "numeric", value: 91 / 216 },
          points: 1.75,
          solution: r`L'événement $A$ « au moins un $6$ » est le contraire de l'événement $\overline{A}$ « aucun $6$ ». Donc
$$P(A) = 1 - P(\overline{A}) = 1 - \frac{125}{216} = \frac{216 - 125}{216} = \frac{91}{216}.$$
La probabilité d'obtenir au moins un $6$ en trois lancers est donc
$$P(A) = \frac{91}{216} \approx 0{,}421.$$
On vérifie que ce résultat est bien inférieur à $1$ et supérieur à la probabilité d'obtenir $6$ en un seul lancer, $\dfrac{1}{6} \approx 0{,}167$.`,
          skills: ["Événement contraire", "Répétition indépendante", "Calcul de probabilité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la probabilité que les trois lancers donnent exactement deux fois le numéro $6$.`,
          answer: { type: "numeric", value: 5 / 72 },
          points: 1.5,
          solution: r`Obtenir exactement deux fois le numéro $6$ signifie que deux lancers donnent $6$ et que le troisième donne un autre numéro. Les trois scénarios possibles sont
$$(6,6,\overline{6}), \qquad (6,\overline{6},6), \qquad (\overline{6},6,6).$$
Chacun de ces événements a pour probabilité
$$\left(\frac{1}{6}\right)^2\times\frac{5}{6} = \frac{5}{216}.$$
Ces trois événements sont incompatibles, donc la probabilité cherchée est
$$3\times\frac{5}{216} = \frac{15}{216} = \frac{5}{72}.$$
La probabilité d'obtenir exactement deux fois le numéro $6$ vaut donc $\dfrac{5}{72}$.`,
          skills: ["Répétition indépendante", "Événements incompatibles", "Dénombrement"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes concernant les événements $E_1$ et $A$, quelle est la seule vraie ?`,
          options: [
            r`$E_1$ et $A$ sont indépendants.`,
            r`$P_{E_1}(A) = \dfrac{91}{216}$.`,
            r`$P(A\cap E_1) = \dfrac{1}{36}$.`,
            r`$P_{E_1}(A) = 1$.`,
          ],
          answer: { type: "qcm", correct: [3] },
          points: 1.75,
          solution: r`Si le premier lancer donne $6$, alors il y a au moins un $6$ parmi les trois lancers : l'événement $E_1$ est inclus dans $A$. Par conséquent,
$$E_1\cap A = E_1 \qquad\text{et}\qquad P_{E_1}(A) = \frac{P(E_1\cap A)}{P(E_1)} = \frac{P(E_1)}{P(E_1)} = 1.$$
L'affirmation 4 est vraie, et l'affirmation 2 est fausse.

Comme $P(A) = \dfrac{91}{216} \neq 1$, on a $P_{E_1}(A) = 1 \neq P(A)$ : les événements $E_1$ et $A$ ne sont pas indépendants. L'affirmation 1 est fausse. (On peut aussi vérifier que $P(E_1)\times P(A) = \dfrac{1}{6}\times\dfrac{91}{216} = \dfrac{91}{1296}$, alors que $P(E_1\cap A) = P(E_1) = \dfrac{1}{6} = \dfrac{216}{1296}$.)

Enfin, $P(A\cap E_1) = P(E_1) = \dfrac{1}{6}$, et non $\dfrac{1}{36}$. L'affirmation 3 est fausse.

La seule affirmation vraie est donc la quatrième : $P_{E_1}(A) = 1$.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "Événements inclus"],
        },
      ],
    },
  ],
};

export default exam;
