import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Probabilités n°2.
 * Trois exercices : dé et urnes, arbre guidé et indépendance (7 pts) ;
 * tirages sans remise, probabilités totales et conditionnement (6 pts) ;
 * jeu équitable, gain moyen et expression littérale (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-probabilites-2",
  levelId: "seconde",
  chapterId: "2nde-probabilites",
  title: "Devoir type LLG / Henry-IV — Probabilités (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : dé et urnes avec arbre pondéré, tirages sans remise et probabilités totales, jeu équitable et expression du gain moyen en fonction d'un paramètre. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Arbre pondéré",
    "Probabilités totales",
    "Tirage sans remise",
    "Indépendance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un dé, deux urnes",
      statement: r`On dispose d'un dé cubique parfaitement équilibré dont les faces sont numérotées de $1$ à $6$, et de deux urnes :
- l'urne $U_1$ contient $3$ boules rouges et $2$ boules noires ;
- l'urne $U_2$ contient $1$ boule rouge et $4$ boules noires.

Les boules sont indiscernables au toucher. On lance le dé une fois. Si le dé affiche $6$, on tire une boule dans l'urne $U_1$ ; sinon, on tire une boule dans l'urne $U_2$.

On note $S$ l'événement « le dé affiche $6$ » et $R$ l'événement « la boule tirée est rouge ». Cet exercice est guidé : chaque question peut être traitée indépendamment des précédentes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(S \cap R)$ que le dé affiche $6$ et que la boule tirée soit rouge.`,
          answer: { type: "numeric", value: 1 / 10 },
          points: 1.5,
          solution: r`L'expérience se déroule en deux étapes : le lancer du dé, puis le tirage dans l'urne choisie par le résultat du dé. On peut la représenter par un arbre pondéré.

Première branche : le dé est équilibré, donc $P(S) = \dfrac{1}{6}$ et $P(\overline{S}) = \dfrac{5}{6}$.

Seconde branche, sachant que le dé a affiché $6$ : on tire dans l'urne $U_1$, qui contient $3$ boules rouges sur $5$ boules au total, donc
$$P(R \mid S) = \dfrac{3}{5}.$$

La formule du produit (ou la multiplication des probabilités le long du chemin $S$ puis $R$) donne
$$P(S \cap R) = P(S) \times P(R \mid S) = \dfrac{1}{6} \times \dfrac{3}{5} = \dfrac{3}{30} = \dfrac{1}{10}.$$

La probabilité cherchée est donc $P(S \cap R) = \dfrac{1}{10}$.`,
          skills: ["Arbre pondéré", "Formule du produit", "Probabilité conditionnelle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité $P(R)$ que la boule tirée soit rouge. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 4 / 15 },
          points: 1.75,
          solution: r`L'événement $R$ peut se produire selon deux scénarios incompatibles : soit le dé affiche $6$ et la boule est rouge ($S \cap R$), soit le dé n'affiche pas $6$ et la boule est rouge ($\overline{S} \cap R$). Ainsi
$$R = (S \cap R) \cup (\overline{S} \cap R),$$
réunion de deux événements incompatibles.

Calculons la deuxième intersection. On a $P(\overline{S}) = \dfrac{5}{6}$. Sachant que le dé n'a pas affiché $6$, on tire dans l'urne $U_2$, qui contient $1$ boule rouge sur $5$, donc $P(R \mid \overline{S}) = \dfrac{1}{5}$. Par la formule du produit :
$$P(\overline{S} \cap R) = P(\overline{S}) \times P(R \mid \overline{S}) = \dfrac{5}{6} \times \dfrac{1}{5} = \dfrac{1}{6}.$$

La formule des probabilités totales donne alors
$$P(R) = P(S \cap R) + P(\overline{S} \cap R) = \dfrac{1}{10} + \dfrac{1}{6} = \dfrac{3}{30} + \dfrac{5}{30} = \dfrac{8}{30} = \dfrac{4}{15}.$$
La probabilité cherchée est donc $P(R) = \dfrac{4}{15}$.`,
          skills: ["Probabilités totales", "Arbre pondéré", "Événements incompatibles"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Sachant que la boule tirée est rouge, calculer la probabilité $P(S \mid R)$ que le dé ait affiché $6$.`,
          answer: { type: "numeric", value: 3 / 8 },
          points: 1.75,
          solution: r`Par définition de la probabilité conditionnelle,
$$P(S \mid R) = \dfrac{P(S \cap R)}{P(R)}.$$
D'après les questions 1 et 2, $P(S \cap R) = \dfrac{1}{10}$ et $P(R) = \dfrac{4}{15}$. Donc
$$P(S \mid R) = \dfrac{\frac{1}{10}}{\frac{4}{15}} = \dfrac{1}{10} \times \dfrac{15}{4} = \dfrac{15}{40} = \dfrac{3}{8}.$$

Interprétation : sachant que la boule est rouge, la probabilité que le dé ait affiché $6$ vaut $\dfrac{3}{8} = 0{,}375$, ce qui est supérieur à $\dfrac{1}{6}$ : le tirage d'une boule rouge rend le résultat $6$ plus vraisemblable, car l'urne $U_1$ est plus riche en boules rouges que $U_2$.

La probabilité cherchée est $P(S \mid R) = \dfrac{3}{8}$.`,
          skills: ["Formule de Bayes", "Probabilité conditionnelle", "Arbre pondéré"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$P(R \mid S) = \dfrac{3}{5}$.`,
            r`Les événements $S$ et $R$ sont indépendants.`,
            r`$P(R) = \dfrac{4}{15}$.`,
            r`$P(S \mid R) = \dfrac{5}{8}$.`,
            r`$P(S \cap R) = \dfrac{1}{10}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Reprenons les probabilités établies : $P(S) = \dfrac{1}{6}$, $P(R) = \dfrac{4}{15}$, $P(S \cap R) = \dfrac{1}{10}$ et $P(S \mid R) = \dfrac{3}{8}$.

- Proposition 1 (vraie) : sachant que le dé a affiché $6$, on tire dans l'urne $U_1$ qui contient $3$ boules rouges sur $5$, donc $P(R \mid S) = \dfrac{3}{5}$.

- Proposition 2 (fausse) : calculons séparément les deux membres de la caractérisation de l'indépendance :
$$P(S) \times P(R) = \dfrac{1}{6} \times \dfrac{4}{15} = \dfrac{4}{90} = \dfrac{2}{45}, \qquad P(S \cap R) = \dfrac{1}{10} = \dfrac{9}{90}.$$
Comme $\dfrac{4}{90} \neq \dfrac{9}{90}$, les événements $S$ et $R$ ne sont pas indépendants.

- Proposition 3 (vraie) : c'est le résultat de la question 2, $P(R) = \dfrac{4}{15}$.

- Proposition 4 (fausse) : on a établi $P(S \mid R) = \dfrac{3}{8}$. Le nombre $\dfrac{5}{8}$ est en fait $P(\overline{S} \mid R) = 1 - P(S \mid R)$.

- Proposition 5 (vraie) : c'est le résultat de la question 1, $P(S \cap R) = \dfrac{1}{10}$.

Les propositions vraies sont donc les propositions 1, 3 et 5.`,
          skills: ["Indépendance", "Probabilité conditionnelle", "Synthèse"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Deux tirages sans remise",
      statement: r`Une urne contient $7$ jetons indiscernables au toucher : $4$ jetons rouges et $3$ jetons bleus. On tire successivement deux jetons au hasard, sans remettre le premier jeton tiré dans l'urne.

On note $R_1$ l'événement « le premier jeton tiré est rouge », $R_2$ l'événement « le deuxième jeton tiré est rouge », et de même $B_1$ et $B_2$ pour les jetons bleus. On pourra s'aider d'un arbre pondéré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la probabilité $P(R_2)$ que le deuxième jeton tiré soit rouge. Que remarque-t-on par rapport à $P(R_1)$ ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 4 / 7 },
          points: 2,
          solution: r`Construisons l'arbre pondéré du tirage sans remise.

- Premier tirage : l'urne contient $4$ jetons rouges sur $7$, donc $P(R_1) = \dfrac{4}{7}$, et $P(B_1) = 1 - \dfrac{4}{7} = \dfrac{3}{7}$.
- Deuxième tirage, sachant que $R_1$ est réalisé : il reste $6$ jetons, dont $3$ rouges, donc $P(R_2 \mid R_1) = \dfrac{3}{6} = \dfrac{1}{2}$.
- Deuxième tirage, sachant que $B_1$ est réalisé : il reste $6$ jetons, dont $4$ rouges, donc $P(R_2 \mid B_1) = \dfrac{4}{6} = \dfrac{2}{3}$.

L'événement $R_2$ se réalise selon les deux scénarios incompatibles $R_1 \cap R_2$ et $B_1 \cap R_2$. Par la formule du produit :
$$P(R_1 \cap R_2) = \dfrac{4}{7} \times \dfrac{1}{2} = \dfrac{2}{7}, \qquad P(B_1 \cap R_2) = \dfrac{3}{7} \times \dfrac{2}{3} = \dfrac{2}{7}.$$
La formule des probabilités totales donne alors
$$P(R_2) = P(R_1 \cap R_2) + P(B_1 \cap R_2) = \dfrac{2}{7} + \dfrac{2}{7} = \dfrac{4}{7}.$$

On retrouve bien $P(R_2) = P(R_1) = \dfrac{4}{7}$ : à l'aveugle, chaque jeton a la même probabilité d'être tiré en premier ou en deuxième. La probabilité cherchée est $\dfrac{4}{7}$.`,
          skills: ["Tirage sans remise", "Arbre pondéré", "Probabilités totales"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P(R_1 \mid R_2)$, la probabilité que le premier jeton tiré ait été rouge sachant que le deuxième est rouge.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 2,
          solution: r`Par la formule de Bayes,
$$P(R_1 \mid R_2) = \dfrac{P(R_1 \cap R_2)}{P(R_2)}.$$
D'après la question 1, $P(R_1 \cap R_2) = \dfrac{4}{7} \times \dfrac{1}{2} = \dfrac{2}{7}$ et $P(R_2) = \dfrac{4}{7}$. On obtient donc
$$P(R_1 \mid R_2) = \dfrac{\frac{2}{7}}{\frac{4}{7}} = \dfrac{2}{4} = \dfrac{1}{2}.$$

On peut vérifier ce résultat par un raisonnement de symétrie : sachant que le deuxième jeton tiré est rouge, le premier jeton a été tiré parmi les $6$ jetons restants, qui comprenaient les $3$ autres jetons rouges et les $3$ jetons bleus ; il avait donc autant de chances d'être rouge que bleu.

La probabilité cherchée est $P(R_1 \mid R_2) = \dfrac{1}{2}$.`,
          skills: ["Formule de Bayes", "Tirage sans remise", "Symétrie"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          options: [
            r`Les événements $R_1$ et $R_2$ sont indépendants.`,
            r`$P(R_1 \cap R_2) = \dfrac{1}{7}$.`,
            r`$P(B_1 \cap B_2) = \dfrac{1}{7}$.`,
            r`$P(R_1 \cap R_2) = P(R_1) \times P(R_2)$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Calculons les probabilités utiles.

- $P(R_1 \cap R_2) = P(R_1) \times P(R_2 \mid R_1) = \dfrac{4}{7} \times \dfrac{3}{6} = \dfrac{12}{42} = \dfrac{2}{7}$.
- $P(B_1 \cap B_2) = P(B_1) \times P(B_2 \mid B_1) = \dfrac{3}{7} \times \dfrac{2}{6} = \dfrac{6}{42} = \dfrac{1}{7}$.
- $P(R_1) = P(R_2) = \dfrac{4}{7}$, donc $P(R_1) \times P(R_2) = \dfrac{16}{49}$.

Examinons chaque affirmation.

- Affirmation 1 (fausse) : $P(R_1 \cap R_2) = \dfrac{2}{7} = \dfrac{14}{49}$ tandis que $P(R_1) \times P(R_2) = \dfrac{16}{49}$. Les événements $R_1$ et $R_2$ ne sont pas indépendants : tirer une rouge au premier tirage diminue la proportion de rouges dans l'urne.
- Affirmation 2 (fausse) : $P(R_1 \cap R_2) = \dfrac{2}{7}$, et non $\dfrac{1}{7}$.
- Affirmation 3 (vraie) : $P(B_1 \cap B_2) = \dfrac{1}{7}$.
- Affirmation 4 (fausse) : c'est précisément la caractérisation de l'indépendance, qui n'est pas vérifiée ici.

La seule affirmation vraie est la troisième.`,
          skills: ["Indépendance", "Tirage sans remise", "QCM justifié"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Le jeu du forain",
      statement: r`Un forain propose le jeu suivant. Le joueur paie une mise de $m$ euros, puis lance un dé cubique équilibré dont les faces sont numérotées de $1$ à $6$.

- S'il obtient $1$ ou $2$, il reçoit un gain de $x$ euros, où $x$ est un nombre réel positif fixé par le forain.
- S'il obtient $3$ ou $4$, il tire une boule dans une urne contenant $2$ boules gagnantes et $3$ boules perdantes, indiscernables au toucher ; il reçoit $10$ euros si la boule est gagnante, et $0$ euro sinon.
- S'il obtient $5$ ou $6$, il ne reçoit rien.

On appelle espérance du gain reçu, notée $E(x)$, la somme des gains possibles pondérés par leurs probabilités :
$$E(x) = \sum_{g} g \times P(\text{gain} = g).$$
Le jeu est dit équitable lorsque l'espérance du gain reçu est égale à la mise $m$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer l'espérance $E(x)$ du gain reçu par le joueur en fonction de $x$.`,
          answer: { type: "expression", expected: "x/3+4/3", variable: "x" },
          points: 2,
          solution: r`Déterminons la loi du gain reçu, c'est-à-dire les gains possibles et leurs probabilités.

- Gain $x$ euros : il est obtenu lorsque le dé affiche $1$ ou $2$. Deux faces sur six conviennent, donc
$$P(\text{gain} = x) = \dfrac{2}{6} = \dfrac{1}{3}.$$
- Gain $10$ euros : il faut obtenir $3$ ou $4$ (probabilité $\dfrac{2}{6} = \dfrac{1}{3}$), puis tirer une boule gagnante dans l'urne qui en contient $2$ sur $5$ (probabilité $\dfrac{2}{5}$). Par la formule du produit :
$$P(\text{gain} = 10) = \dfrac{1}{3} \times \dfrac{2}{5} = \dfrac{2}{15}.$$
- Gain $0$ euro : c'est le cas dans toutes les autres situations, de probabilité
$$1 - \dfrac{1}{3} - \dfrac{2}{15} = \dfrac{15}{15} - \dfrac{5}{15} - \dfrac{2}{15} = \dfrac{8}{15}.$$

L'espérance du gain reçu vaut donc
$$E(x) = x \times \dfrac{1}{3} + 10 \times \dfrac{2}{15} + 0 \times \dfrac{8}{15} = \dfrac{x}{3} + \dfrac{20}{15} = \dfrac{x}{3} + \dfrac{4}{3}.$$

L'espérance du gain reçu est donc $E(x) = \dfrac{x}{3} + \dfrac{4}{3}$, ce que l'on peut écrire $E(x) = \dfrac{x+4}{3}$.`,
          skills: ["Espérance", "Loi de probabilité", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Le forain fixe la mise à $m = 4$ euros. Pour quelle valeur de $x$ le jeu est-il équitable ?`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Le jeu est équitable lorsque l'espérance du gain reçu est égale à la mise, c'est-à-dire lorsque
$$E(x) = m, \qquad \text{soit} \qquad \dfrac{x}{3} + \dfrac{4}{3} = 4.$$
Multiplions par $3$ les deux membres :
$$x + 4 = 12, \qquad \text{d'où} \qquad x = 8.$$

Vérifions : pour $x = 8$, l'espérance vaut $\dfrac{8}{3} + \dfrac{4}{3} = \dfrac{12}{3} = 4$, ce qui est bien égal à la mise. Le jeu est donc équitable pour $x = 8$ euros.

La valeur cherchée est $x = 8$.`,
          skills: ["Équité", "Équation du premier degré", "Espérance"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Dans cette question et la suivante, on fixe $x = 5$. Calculer la probabilité que le joueur reçoive un gain strictement positif. On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 7 / 15 },
          points: 1.75,
          solution: r`Pour $x = 5$, les gains possibles sont $5$ euros, $10$ euros et $0$ euro. Le gain est strictement positif lorsque le joueur reçoit $5$ euros ou $10$ euros ; ces deux événements sont incompatibles.

- La probabilité de recevoir $5$ euros est $\dfrac{1}{3}$ (obtenir $1$ ou $2$ au dé).
- La probabilité de recevoir $10$ euros est $\dfrac{2}{15}$, comme établi à la question 1.

Par additivité de la probabilité pour des événements incompatibles :
$$P(\text{gain} > 0) = \dfrac{1}{3} + \dfrac{2}{15} = \dfrac{5}{15} + \dfrac{2}{15} = \dfrac{7}{15}.$$

On peut aussi passer par l'événement contraire : le gain est nul avec la probabilité $\dfrac{8}{15}$, d'où $P(\text{gain} > 0) = 1 - \dfrac{8}{15} = \dfrac{7}{15}$.

La probabilité cherchée est donc $\dfrac{7}{15}$.`,
          skills: ["Réunion d'événements incompatibles", "Événement contraire", "Probabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On fixe toujours $x = 5$. Sachant que le joueur a reçu un gain strictement positif, quelle est la probabilité qu'il ait reçu exactement $10$ euros ? On donnera la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 2 / 7 },
          points: 1.75,
          solution: r`Notons $G$ l'événement « le joueur reçoit exactement $10$ euros » et $H$ l'événement « le joueur reçoit un gain strictement positif ». On cherche $P(G \mid H)$.

Par définition de la probabilité conditionnelle,
$$P(G \mid H) = \dfrac{P(G \cap H)}{P(H)}.$$
Or l'événement $G$ « recevoir $10$ euros » est contenu dans $H$ « recevoir un gain strictement positif » : donc $G \cap H = G$ et $P(G \cap H) = P(G) = \dfrac{2}{15}$.

D'après la question 3, $P(H) = \dfrac{7}{15}$. Ainsi
$$P(G \mid H) = \dfrac{\frac{2}{15}}{\frac{7}{15}} = \dfrac{2}{7}.$$

Interprétation : parmi les parties où le joueur gagne quelque chose, un peu moins d'une sur trois (environ $28{,}6\,\%$) lui rapporte $10$ euros ; les autres rapportent $5$ euros. La probabilité cherchée est $\dfrac{2}{7}$.`,
          skills: ["Probabilité conditionnelle", "Événement contenu dans un autre", "Modélisation"],
        },
      ],
    },
  ],
};

export default exam;
