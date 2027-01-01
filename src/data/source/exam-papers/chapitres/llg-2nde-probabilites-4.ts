import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités n°4.
 * Trois exercices : gain moyen d'un jeu et fonction du second degré, en
 * réinvestissement du chapitre Fonctions (6 pts) ; protocole de deux tests
 * de dépistage et formule de Bayes (8 pts) ; manches successives, arbre et
 * conditionnement (6 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-probabilites-4",
  levelId: "seconde",
  chapterId: "2nde-probabilites",
  title: "Devoir type LLG / Henry-IV — Probabilités (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : espérance d'un gain et fonction du second degré en réinvestissement du chapitre Fonctions, protocole de deux tests de dépistage et formule de Bayes, manches successives et probabilité conditionnelle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Espérance",
    "Fonctions du second degré",
    "Formule de Bayes",
    "Arbre pondéré",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Gain moyen et fonction du second degré",
      statement: r`On lance un dé cubique équilibré dont les faces sont numérotées de $1$ à $6$, et on note $R$ le résultat obtenu. Avant le lancer, un nombre réel $x$ est fixé. Le joueur reçoit alors un gain, en euros, égal à $(x - R)^2$.

Pour une valeur de $x$ donnée, on appelle **gain moyen** (ou espérance du gain) la somme des gains possibles pondérés par leurs probabilités :
$$G(x) = \sum_{r=1}^{6} (x - r)^2 \times P(R = r).$$
Cet exercice réinvestit le calcul littéral et l'étude des fonctions polynômes du second degré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer le gain moyen $G(x)$ en fonction de $x$. On donnera l'expression développée et réduite.`,
          answer: { type: "expression", expected: "x^2-7*x+91/6", variable: "x" },
          points: 2,
          solution: r`Le dé est équilibré, donc chaque face $r \in \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ a la même probabilité $\dfrac{1}{6}$. Ainsi
$$G(x) = \dfrac{1}{6}\sum_{r=1}^{6} (x - r)^2.$$

Développons chaque terme à l'aide de l'identité $(x - r)^2 = x^2 - 2xr + r^2$ :
$$\sum_{r=1}^{6} (x - r)^2 = \sum_{r=1}^{6} x^2 - 2x \sum_{r=1}^{6} r + \sum_{r=1}^{6} r^2.$$
Or
$$\sum_{r=1}^{6} x^2 = 6x^2, \qquad \sum_{r=1}^{6} r = 1 + 2 + 3 + 4 + 5 + 6 = 21,$$
et
$$\sum_{r=1}^{6} r^2 = 1 + 4 + 9 + 16 + 25 + 36 = 91.$$
Par conséquent
$$\sum_{r=1}^{6} (x - r)^2 = 6x^2 - 42x + 91,$$
puis, en divisant par $6$ :
$$G(x) = x^2 - 7x + \dfrac{91}{6}.$$

On peut vérifier avec $x = 3$ : $G(3) = 9 - 21 + \dfrac{91}{6} = \dfrac{54 - 126 + 91}{6} = \dfrac{19}{6}$, et directement
$$\dfrac{1}{6}\big((3-1)^2 + (3-2)^2 + (3-3)^2 + (3-4)^2 + (3-5)^2 + (3-6)^2\big) = \dfrac{4 + 1 + 0 + 1 + 4 + 9}{6} = \dfrac{19}{6}.$$

L'expression cherchée est $G(x) = x^2 - 7x + \dfrac{91}{6}$.`,
          skills: ["Espérance", "Développement", "Somme de carrés"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour quelle valeur de $x$ le gain moyen $G(x)$ est-il minimal ?`,
          answer: { type: "numeric", value: 3.5, tolerance: 0 },
          points: 1.25,
          solution: r`Mettons $G(x)$ sous forme canonique pour faire apparaître son minimum. On a
$$G(x) = x^2 - 7x + \dfrac{91}{6} = \left(x - \dfrac{7}{2}\right)^2 - \left(\dfrac{7}{2}\right)^2 + \dfrac{91}{6}.$$
Or $\left(\dfrac{7}{2}\right)^2 = \dfrac{49}{4}$, donc
$$G(x) = \left(x - \dfrac{7}{2}\right)^2 - \dfrac{49}{4} + \dfrac{91}{6} = \left(x - \dfrac{7}{2}\right)^2 + \dfrac{-147 + 182}{12} = \left(x - \dfrac{7}{2}\right)^2 + \dfrac{35}{12}.$$

Pour tout réel $x$, le carré $\left(x - \dfrac{7}{2}\right)^2$ est positif ou nul, et il s'annule si et seulement si $x = \dfrac{7}{2}$. Le gain moyen $G(x)$ est donc minimal pour
$$x = \dfrac{7}{2} = 3{,}5.$$

Interprétation : $x = 3{,}5$ est la moyenne des six faces du dé, $\dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5$ ; le gain moyen $(x - R)^2$ mesure l'écart quadratique moyen entre $x$ et le résultat, minimal au centre. La valeur cherchée est $x = \dfrac{7}{2}$.`,
          skills: ["Forme canonique", "Minimum", "Fonctions du second degré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur exacte de ce gain moyen minimal.`,
          answer: { type: "numeric", value: 35 / 12 },
          points: 1.25,
          solution: r`D'après la forme canonique établie à la question 2,
$$G(x) = \left(x - \dfrac{7}{2}\right)^2 + \dfrac{35}{12}.$$
Le minimum est atteint lorsque le carré est nul, c'est-à-dire pour $x = \dfrac{7}{2}$, et sa valeur est alors
$$G\left(\dfrac{7}{2}\right) = 0 + \dfrac{35}{12} = \dfrac{35}{12}.$$

Vérifions par un calcul direct : pour $x = 3{,}5$,
$$\sum_{r=1}^{6} (3{,}5 - r)^2 = 2{,}5^2 + 1{,}5^2 + 0{,}5^2 + 0{,}5^2 + 1{,}5^2 + 2{,}5^2 = 6{,}25 + 2{,}25 + 0{,}25 + 0{,}25 + 2{,}25 + 6{,}25 = 17{,}5.$$
En divisant par $6$ : $G(3{,}5) = \dfrac{17{,}5}{6} = \dfrac{35}{12}$.

Le gain moyen minimal vaut donc $\dfrac{35}{12}$ euro, soit environ $2{,}92$ euros.`,
          skills: ["Minimum", "Forme canonique", "Calcul exact"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On fixe désormais $x = 3$. Quelle est la probabilité que le gain reçu soit supérieur ou égal à $4$ euros ?`,
          options: [
            r`$\dfrac{1}{6}$`,
            r`$\dfrac{1}{3}$`,
            r`$\dfrac{1}{2}$`,
            r`$\dfrac{2}{3}$`,
            r`$\dfrac{5}{6}$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Pour $x = 3$, le gain reçu vaut $(3 - R)^2$, où $R \in \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$. Le gain est supérieur ou égal à $4$ euros lorsque
$$(3 - R)^2 \geqslant 4 \iff |3 - R| \geqslant 2.$$

Or $|3 - R|$ est la distance entre $R$ et $3$. Les réels $R$ situés à une distance d'au moins $2$ de $3$ vérifient $R \leqslant 1$ ou $R \geqslant 5$. Parmi les résultats possibles du dé, les valeurs convenables sont donc $R = 1$, $R = 5$ et $R = 6$.

Vérifions les gains correspondants :
- $R = 1$ : $(3 - 1)^2 = 4 \geqslant 4$ ;
- $R = 2$ : $(3 - 2)^2 = 1 < 4$ ;
- $R = 3$ : $0 < 4$ ;
- $R = 4$ : $1 < 4$ ;
- $R = 5$ : $(3 - 5)^2 = 4 \geqslant 4$ ;
- $R = 6$ : $(3 - 6)^2 = 9 \geqslant 4$.

Trois résultats sur les six équiprobables conviennent, donc la probabilité cherchée vaut
$$P\big((3 - R)^2 \geqslant 4\big) = \dfrac{3}{6} = \dfrac{1}{2}.$$
La bonne réponse est la troisième proposition.`,
          skills: ["Inéquation", "Valeur absolue", "Équiprobabilité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Un protocole de deux tests de dépistage",
      statement: r`Dans une région, $5\,\%$ des donneurs de sang sont porteurs d'une infection $M$ (événement noté $M$). Pour limiter les risques, on soumet chaque donneur à un premier test $T_1$ :
- $90\,\%$ des donneurs infectés ont un test $T_1$ positif ;
- $95\,\%$ des donneurs sains ont un test $T_1$ négatif.

Lorsque le test $T_1$ est positif, le donneur est soumis à un second test $T_2$ :
- $80\,\%$ des donneurs infectés ont un test $T_2$ positif ;
- $90\,\%$ des donneurs sains ont un test $T_2$ négatif.

On admet que, chez les donneurs infectés comme chez les donneurs sains, le résultat du test $T_2$ est indépendant du résultat du test $T_1$. Un donneur est déclaré « confirmé » lorsque ses deux tests sont positifs. On note $T_1$ l'événement « le test $T_1$ est positif » et $T_2$ l'événement « le test $T_2$ est positif ». Toutes les proportions sont supposées exactes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(T_1)$ qu'un donneur ait un premier test positif. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 37 / 400 },
          points: 1.5,
          solution: r`Traduisons les données :
$$P(M) = \dfrac{5}{100} = \dfrac{1}{20}, \qquad P(T_1 \mid M) = \dfrac{90}{100} = \dfrac{9}{10}.$$
Comme $95\,\%$ des donneurs sains ont un test négatif, $5\,\%$ des donneurs sains ont un test positif :
$$P(T_1 \mid \overline{M}) = 1 - \dfrac{95}{100} = \dfrac{5}{100} = \dfrac{1}{20}.$$

La formule des probabilités totales donne alors
$$P(T_1) = P(M \cap T_1) + P(\overline{M} \cap T_1) = P(M) \times P(T_1 \mid M) + P(\overline{M}) \times P(T_1 \mid \overline{M}).$$
Or $P(\overline{M}) = 1 - \dfrac{1}{20} = \dfrac{19}{20}$ et
$$P(M \cap T_1) = \dfrac{1}{20} \times \dfrac{9}{10} = \dfrac{9}{200}, \qquad P(\overline{M} \cap T_1) = \dfrac{19}{20} \times \dfrac{1}{20} = \dfrac{19}{400}.$$
Ainsi
$$P(T_1) = \dfrac{9}{200} + \dfrac{19}{400} = \dfrac{18}{400} + \dfrac{19}{400} = \dfrac{37}{400}.$$

La probabilité qu'un premier test soit positif est donc $P(T_1) = \dfrac{37}{400} = 0{,}0925$.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Test de dépistage"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité $P(M \mid T_1)$ qu'un donneur dont le premier test est positif soit infecté. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 18 / 37 },
          points: 1.5,
          solution: r`Par la formule de Bayes,
$$P(M \mid T_1) = \dfrac{P(M \cap T_1)}{P(T_1)} = \dfrac{\frac{9}{200}}{\frac{37}{400}} = \dfrac{9}{200} \times \dfrac{400}{37} = \dfrac{18}{37}.$$

Donc, parmi les donneurs dont le premier test est positif, environ $48{,}6\,\%$ sont réellement infectés. C'est déjà mieux que les $5\,\%$ de départ, mais un test positif au premier test ne permet pas encore de conclure : environ un donneur positif sur deux est sain, victime d'un faux positif.

La probabilité cherchée est $\dfrac{18}{37}$.`,
          skills: ["Formule de Bayes", "Probabilité conditionnelle", "Interprétation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la probabilité $P(T_1 \cap T_2)$ qu'un donneur ait ses deux tests positifs. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 163 / 4000 },
          points: 1.5,
          solution: r`Un donneur a ses deux tests positifs soit parce qu'il est infecté et que ses deux tests sont positifs, soit parce qu'il est sain et que ses deux tests sont positifs (deux faux positifs). Ces deux éventualités sont incompatibles, donc
$$P(T_1 \cap T_2) = P(M \cap T_1 \cap T_2) + P(\overline{M} \cap T_1 \cap T_2).$$

Chez les donneurs infectés, les résultats de $T_1$ et $T_2$ sont indépendants, donc
$$P(M \cap T_1 \cap T_2) = P(M) \times P(T_1 \mid M) \times P(T_2 \mid M) = \dfrac{1}{20} \times \dfrac{9}{10} \times \dfrac{4}{5} = \dfrac{36}{1000} = \dfrac{9}{250}.$$
Chez les donneurs sains, $10\,\%$ ont un test $T_2$ positif (car $90\,\%$ ont un test $T_2$ négatif), donc $P(T_2 \mid \overline{M}) = \dfrac{1}{10}$, et
$$P(\overline{M} \cap T_1 \cap T_2) = \dfrac{19}{20} \times \dfrac{1}{20} \times \dfrac{1}{10} = \dfrac{19}{4000}.$$
Par conséquent
$$P(T_1 \cap T_2) = \dfrac{9}{250} + \dfrac{19}{4000} = \dfrac{144}{4000} + \dfrac{19}{4000} = \dfrac{163}{4000}.$$

La probabilité qu'un donneur soit confirmé (deux tests positifs) est donc $\dfrac{163}{4000} = 0{,}04075$, soit environ $4{,}1\,\%$.`,
          skills: ["Probabilités totales", "Indépendance conditionnelle", "Arbre pondéré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer la probabilité $P(M \mid T_1 \cap T_2)$ qu'un donneur confirmé (deux tests positifs) soit réellement infecté. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 144 / 163 },
          points: 1.75,
          solution: r`Par la formule de Bayes,
$$P(M \mid T_1 \cap T_2) = \dfrac{P(M \cap T_1 \cap T_2)}{P(T_1 \cap T_2)}.$$
D'après la question 3, $P(M \cap T_1 \cap T_2) = \dfrac{9}{250} = \dfrac{144}{4000}$ et $P(T_1 \cap T_2) = \dfrac{163}{4000}$. Donc
$$P(M \mid T_1 \cap T_2) = \dfrac{\frac{144}{4000}}{\frac{163}{4000}} = \dfrac{144}{163}.$$

Le nombre $163$ est premier (il n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, ni par $11$, car $11^2 = 121 < 163 < 169 = 13^2$) et ne divise pas $144$, donc la fraction est irréductible. Numériquement, $P(M \mid T_1 \cap T_2) \approx 0{,}883$ : près de $88\,\%$ des donneurs confirmés sont infectés.

Le protocole en deux tests fait ainsi passer la probabilité d'infection d'un donneur positif de $\dfrac{18}{37} \approx 48{,}6\,\%$ à $\dfrac{144}{163} \approx 88{,}3\,\%$. La probabilité cherchée est $\dfrac{144}{163}$.`,
          skills: ["Formule de Bayes", "Test de dépistage", "Comparaison de protocoles"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`Les événements $M$ et $T_1$ sont indépendants.`,
            r`$P(M \mid T_1) = \dfrac{18}{37}$.`,
            r`$P(M \cap T_1) = \dfrac{9}{200}$.`,
            r`Sachant que le premier test est négatif, la probabilité que le donneur soit infecté est $\dfrac{2}{363}$.`,
            r`$P(T_1) = \dfrac{9}{200}$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.75,
          solution: r`Reprenons les valeurs établies : $P(M) = \dfrac{1}{20}$, $P(T_1) = \dfrac{37}{400}$, $P(M \cap T_1) = \dfrac{9}{200}$ et $P(M \mid T_1) = \dfrac{18}{37}$.

- Proposition 1 (fausse) : $P(M) \times P(T_1) = \dfrac{1}{20} \times \dfrac{37}{400} = \dfrac{37}{8000}$, tandis que $P(M \cap T_1) = \dfrac{9}{200} = \dfrac{360}{8000}$. Les événements $M$ et $T_1$ ne sont pas indépendants : le test apporte bien une information.

- Proposition 2 (vraie) : c'est le résultat de la question 2.

- Proposition 3 (vraie) : $P(M \cap T_1) = P(M) \times P(T_1 \mid M) = \dfrac{1}{20} \times \dfrac{9}{10} = \dfrac{9}{200}$.

- Proposition 4 (vraie) : calculons la probabilité d'être infecté sachant que le premier test est négatif. On a
$$P(M \cap \overline{T_1}) = P(M) \times P(\overline{T_1} \mid M) = \dfrac{1}{20} \times \dfrac{1}{10} = \dfrac{1}{200},$$
car $10\,\%$ des donneurs infectés ont un test négatif. De plus, $P(\overline{T_1}) = 1 - P(T_1) = 1 - \dfrac{37}{400} = \dfrac{363}{400}$. Donc
$$P(M \mid \overline{T_1}) = \dfrac{\frac{1}{200}}{\frac{363}{400}} = \dfrac{1}{200} \times \dfrac{400}{363} = \dfrac{2}{363}.$$
Un premier test négatif fait bien chuter la probabilité d'infection de $5\,\%$ à environ $0{,}55\,\%$.

- Proposition 5 (fausse) : $\dfrac{9}{200}$ est $P(M \cap T_1)$ et non $P(T_1)$ ; on a $P(T_1) = \dfrac{37}{400}$.

Les propositions vraies sont donc les propositions 2, 3 et 4.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "Test de dépistage", "Synthèse"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Un jeu en deux manches",
      statement: r`Un jeu télévisé se déroule au maximum en deux manches. À chaque manche, le candidat doit répondre à une question. La probabilité qu'il réponde correctement à une manche est $\dfrac{2}{3}$, et les résultats aux différentes manches sont indépendants les uns des autres.

- Si le candidat répond correctement à la première manche, il marque $3$ points et le jeu s'arrête.
- S'il se trompe à la première manche, il joue une seconde manche : s'il répond correctement, il marque $1$ point ; s'il se trompe, il ne marque aucun point.

On note $X$ le nombre de points marqués par le candidat à l'issue du jeu.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(X = 0)$ que le candidat ne marque aucun point. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 1 / 9 },
          points: 1.5,
          solution: r`Le candidat ne marque aucun point lorsqu'il se trompe à la première manche et qu'il se trompe aussi à la seconde manche.

La probabilité de se tromper à une manche est $1 - \dfrac{2}{3} = \dfrac{1}{3}$. Les résultats des deux manches étant indépendants,
$$P(X = 0) = \dfrac{1}{3} \times \dfrac{1}{3} = \dfrac{1}{9}.$$

On peut représenter la situation par un arbre : la branche « erreur » a pour probabilité $\dfrac{1}{3}$ à chaque niveau, et le chemin « erreur puis erreur » a pour probabilité $\dfrac{1}{3} \times \dfrac{1}{3} = \dfrac{1}{9}$.

La probabilité cherchée est $\dfrac{1}{9}$.`,
          skills: ["Arbre pondéré", "Indépendance", "Formule du produit"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité $P(X = 1)$ que le candidat marque exactement un point. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 9 },
          points: 1.5,
          solution: r`Le candidat marque exactement $1$ point lorsqu'il se trompe à la première manche (probabilité $\dfrac{1}{3}$) puis répond correctement à la seconde (probabilité $\dfrac{2}{3}$). Ces deux manches sont indépendantes, donc
$$P(X = 1) = \dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{2}{9}.$$

Vérifions la cohérence de la loi de $X$. Le candidat marque $3$ points lorsqu'il répond correctement dès la première manche, donc
$$P(X = 3) = \dfrac{2}{3}.$$
La somme des probabilités des trois issues possibles vaut
$$P(X = 0) + P(X = 1) + P(X = 3) = \dfrac{1}{9} + \dfrac{2}{9} + \dfrac{6}{9} = \dfrac{9}{9} = 1.$$
La loi de $X$ est donc bien cohérente. La probabilité cherchée est $\dfrac{2}{9}$.`,
          skills: ["Arbre pondéré", "Loi de probabilité", "Indépendance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la probabilité que le candidat marque au moins un point. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 8 / 9 },
          points: 1.5,
          solution: r`L'événement « le candidat marque au moins un point » est le contraire de l'événement « le candidat ne marque aucun point », c'est-à-dire $X = 0$. D'après la question 1,
$$P(X \geqslant 1) = 1 - P(X = 0) = 1 - \dfrac{1}{9} = \dfrac{8}{9}.$$

On peut aussi décomposer : le candidat marque au moins un point lorsqu'il réussit la première manche, ou lorsqu'il échoue à la première puis réussit la seconde. Ces deux événements sont incompatibles, donc
$$P(X \geqslant 1) = \dfrac{2}{3} + \dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{6}{9} + \dfrac{2}{9} = \dfrac{8}{9}.$$

Les deux méthodes donnent le même résultat : la probabilité cherchée est $\dfrac{8}{9}$.`,
          skills: ["Événement contraire", "Réunion incompatible", "Calcul de probabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Sachant que le candidat a marqué au moins un point, quelle est la probabilité qu'il ait réussi la première manche ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 3 / 4 },
          points: 1.5,
          solution: r`Notons $A$ l'événement « le candidat a marqué au moins un point » et $R_1$ l'événement « il a réussi la première manche ». On cherche $P(R_1 \mid A)$.

Réussir la première manche entraîne que le candidat marque $3$ points, donc qu'il marque au moins un point : $R_1 \subset A$. Ainsi $R_1 \cap A = R_1$ et $P(R_1 \cap A) = P(R_1) = \dfrac{2}{3}$.

D'après la question 3, $P(A) = \dfrac{8}{9}$. Par définition,
$$P(R_1 \mid A) = \dfrac{P(R_1 \cap A)}{P(A)} = \dfrac{\frac{2}{3}}{\frac{8}{9}} = \dfrac{2}{3} \times \dfrac{9}{8} = \dfrac{18}{24} = \dfrac{3}{4}.$$

Interprétation : parmi les candidats qui marquent au moins un point, trois sur quatre ont réussi dès la première manche (et marqué $3$ points) ; les autres ont marqué $1$ point à la seconde manche. La probabilité cherchée est $\dfrac{3}{4}$.`,
          skills: ["Probabilité conditionnelle", "Événement contenu dans un autre", "Interprétation"],
        },
      ],
    },
  ],
};

export default exam;
