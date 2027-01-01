import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires n°2.
 * Trois exercices : un exercice guidé (serveur informatique, suite arithmético-géométrique),
 * un exercice classique (abeille butineuse sur trois fleurs, état stable) et un problème
 * (nidification nord/sud, convergence géométrique et seuil).
 */
const exam: Exam = {
  id: "llg-exp-markov-2",
  levelId: "expertes",
  chapterId: "exp-markov",
  title: "Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires (Expertes) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : un exercice guidé sur un serveur informatique, une chaîne à trois états (abeille butineuse) et un problème de nidification avec seuil de convergence. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Chaînes de Markov", "État stable", "Convergence"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Exercice guidé : le serveur informatique",
      statement: r`Un serveur informatique peut se trouver dans deux états : l'état $V$ (« en veille ») et l'état $A$ (« en activité »). Chaque minute, son état est mis à jour :
- s'il est en veille, il reste en veille avec la probabilité $\dfrac{2}{3}$ et passe en activité avec la probabilité $\dfrac{1}{3}$ ;
- s'il est en activité, il reste en activité avec la probabilité $\dfrac{1}{2}$ et repasse en veille avec la probabilité $\dfrac{1}{2}$.

À l'instant $0$, le serveur est en veille. Pour tout entier naturel $n$, on note $P_n = (v_n\ \ p_n)$ la distribution de son état après $n$ minutes, où $v_n$ est la probabilité qu'il soit en veille et $p_n$ la probabilité qu'il soit en activité. Ainsi $P_0 = (1\ \ 0)$. On note $M$ la matrice de transition de cette chaîne, lignes et colonnes rangées dans l'ordre $V$, $A$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre matrices suivantes, laquelle est la matrice de transition $M$ ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`$M = \begin{pmatrix} \dfrac{2}{3} & \dfrac{1}{2} \\[4pt] \dfrac{1}{3} & \dfrac{1}{2} \end{pmatrix}$`,
            r`$M = \begin{pmatrix} \dfrac{2}{3} & \dfrac{1}{3} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} \end{pmatrix}$`,
            r`$M = \begin{pmatrix} \dfrac{1}{3} & \dfrac{2}{3} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} \end{pmatrix}$`,
            r`$M = \begin{pmatrix} \dfrac{2}{3} & \dfrac{1}{3} \\[4pt] \dfrac{1}{2} & \dfrac{1}{3} \end{pmatrix}$`,
          ],
          points: 1.25,
          solution: r`La matrice de transition a pour lignes les distributions conditionnelles de l'état suivant, sachant l'état présent. La ligne correspondant à l'état $V$ (départ en veille) est $\left(\frac{2}{3}\ ;\ \frac{1}{3}\right)$ : rester en veille avec la probabilité $\frac{2}{3}$, passer en activité avec la probabilité $\frac{1}{3}$. La ligne correspondant à l'état $A$ (départ en activité) est $\left(\frac{1}{2}\ ;\ \frac{1}{2}\right)$ : repasser en veille avec la probabilité $\frac{1}{2}$, rester en activité avec la probabilité $\frac{1}{2}$. Ainsi
$$ M = \begin{pmatrix} \dfrac{2}{3} & \dfrac{1}{3} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} \end{pmatrix}. $$

Les autres propositions sont fausses. La première est la transposée de $M$ (les colonnes de $M$ ne somment pas à $1$ : la première somme à $\frac{7}{6}$). La troisième intervertit les rôles de la veille et de l'activité au départ de $V$ : sa première ligne est $\left(\frac{1}{3}\ ;\ \frac{2}{3}\right)$, ce qui donnerait une probabilité $\frac{1}{3}$ de rester en veille, contraire à l'énoncé. La quatrième n'est pas stochastique : sa deuxième ligne a pour somme $\frac{1}{2} + \frac{1}{3} = \frac{5}{6} \neq 1$. La seule matrice correcte est donc la deuxième.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Graphe probabiliste"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P_1$ et $P_2$. En déduire la probabilité $p_2$ que le serveur soit en activité après deux minutes.`,
          answer: { type: "numeric", value: 7 / 18 },
          points: 1.5,
          solution: r`On a $P_1 = P_0 M = (1\ \ 0)M$, donc $P_1$ est la première ligne de $M$ :
$$ P_1 = \left(\dfrac{2}{3}\ ;\ \dfrac{1}{3}\right). $$
Ensuite $P_2 = P_1 M = \frac{2}{3} \times (\text{ligne } V) + \frac{1}{3} \times (\text{ligne } A)$, soit
$$ P_2 = \left(\dfrac{2}{3} \times \dfrac{2}{3} + \dfrac{1}{3} \times \dfrac{1}{2}\ ;\ \dfrac{2}{3} \times \dfrac{1}{3} + \dfrac{1}{3} \times \dfrac{1}{2}\right). $$
Calculons chaque coordonnée :
$$ v_2 = \dfrac{4}{9} + \dfrac{1}{6} = \dfrac{8 + 3}{18} = \dfrac{11}{18}, \qquad p_2 = \dfrac{2}{9} + \dfrac{1}{6} = \dfrac{4 + 3}{18} = \dfrac{7}{18}. $$
On vérifie que $v_2 + p_2 = \frac{11}{18} + \frac{7}{18} = 1$. Ainsi $P_2 = \left(\frac{11}{18}\ ;\ \frac{7}{18}\right)$ et la probabilité que le serveur soit en activité après deux minutes est $p_2 = \frac{7}{18}$.`,
          skills: ["Chaînes de Markov", "État probabiliste", "Produit matriciel"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Établir que, pour tout entier naturel $n$, $p_{n+1} = \dfrac{1}{6}p_n + \dfrac{1}{3}$, puis exprimer $p_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2/5*(1-(1/6)^n)", variable: "n" },
          points: 2,
          solution: r`Pour tout entier naturel $n$, on a $P_n = (1 - p_n\ \ p_n)$ et $P_{n+1} = P_n M$. La deuxième coordonnée du produit $P_n M$ vaut
$$ p_{n+1} = (1 - p_n) \times \dfrac{1}{3} + p_n \times \dfrac{1}{2} = \dfrac{1}{3} - \dfrac{1}{3}p_n + \dfrac{1}{2}p_n = \dfrac{1}{6}p_n + \dfrac{1}{3}. $$
La suite $(p_n)$ est arithmético-géométrique. Cherchons son point fixe $\ell$ : $\ell = \frac{1}{6}\ell + \frac{1}{3}$ donne $\frac{5}{6}\ell = \frac{1}{3}$, soit $\ell = \frac{2}{5}$. Posons $u_n = p_n - \frac{2}{5}$. En retranchant $\frac{2}{5} = \frac{1}{6} \times \frac{2}{5} + \frac{1}{3}$ de la relation de récurrence, on obtient
$$ u_{n+1} = p_{n+1} - \dfrac{2}{5} = \dfrac{1}{6}\left(p_n - \dfrac{2}{5}\right) = \dfrac{1}{6}u_n. $$
La suite $(u_n)$ est géométrique de raison $\frac{1}{6}$ et de premier terme $u_0 = p_0 - \frac{2}{5} = 0 - \frac{2}{5} = -\frac{2}{5}$. Par conséquent, pour tout entier naturel $n$,
$$ u_n = -\dfrac{2}{5}\left(\dfrac{1}{6}\right)^n, \qquad \text{puis} \qquad p_n = \dfrac{2}{5} - \dfrac{2}{5}\left(\dfrac{1}{6}\right)^n = \dfrac{2}{5}\left(1 - \left(\dfrac{1}{6}\right)^n\right). $$
Contrôle : $p_0 = 0$, $p_1 = \frac{2}{5} \times \frac{5}{6} = \frac{1}{3}$ et $p_2 = \frac{2}{5} \times \frac{35}{36} = \frac{7}{18}$, ce qui correspond bien aux calculs de la question 2. L'expression demandée est donc $p_n = \frac{2}{5}\left(1 - \left(\frac{1}{6}\right)^n\right)$.`,
          skills: ["Chaînes de Markov", "Suite arithmético-géométrique", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`La suite $(p_n)$ est croissante et converge vers $\dfrac{2}{5}$.`,
            r`L'état stable de la chaîne est $\left(\dfrac{3}{5}\ ;\ \dfrac{2}{5}\right)$.`,
            r`Pour tout entier naturel $n$, $p_n \leqslant \dfrac{2}{5}$.`,
            r`La suite $(p_n)$ converge vers $\dfrac{1}{3}$.`,
            r`La probabilité que le serveur soit en veille après $n$ minutes est $\dfrac{3}{5} - \dfrac{2}{5}\left(\dfrac{1}{6}\right)^n$.`,
          ],
          points: 1.75,
          solution: r`D'après la question 3, $p_n = \frac{2}{5} - \frac{2}{5}\left(\frac{1}{6}\right)^n$ pour tout entier naturel $n$.

**Affirmation 1 (vraie).** Pour tout $n$, $p_{n+1} - p_n = -\frac{2}{5}\left(\frac{1}{6}\right)^{n+1} + \frac{2}{5}\left(\frac{1}{6}\right)^n = \frac{2}{5}\left(\frac{1}{6}\right)^n\left(1 - \frac{1}{6}\right) = \frac{1}{3}\left(\frac{1}{6}\right)^n > 0$. La suite $(p_n)$ est donc strictement croissante. Comme $0 < \frac{1}{6} < 1$, on a $\left(\frac{1}{6}\right)^n \xrightarrow[n \to +\infty]{} 0$, donc $p_n \xrightarrow[n \to +\infty]{} \frac{2}{5}$.

**Affirmation 2 (vraie).** Cherchons l'état stable $\pi = (\pi_V\ ;\ \pi_A)$. La condition $\pi M = \pi$ donne pour la première coordonnée $\frac{2}{3}\pi_V + \frac{1}{2}\pi_A = \pi_V$, soit $\frac{1}{2}\pi_A = \frac{1}{3}\pi_V$, donc $\pi_V = \frac{3}{2}\pi_A$. Avec $\pi_V + \pi_A = 1$, on obtient $\frac{5}{2}\pi_A = 1$, donc $\pi_A = \frac{2}{5}$ et $\pi_V = \frac{3}{5}$. L'état stable est bien $\left(\frac{3}{5}\ ;\ \frac{2}{5}\right)$, ce que confirme la limite de $P_n = (1 - p_n\ \ p_n)$.

**Affirmation 3 (vraie).** Pour tout entier naturel $n$, $\left(\frac{1}{6}\right)^n > 0$, donc $p_n = \frac{2}{5} - \frac{2}{5}\left(\frac{1}{6}\right)^n < \frac{2}{5}$. En particulier $p_n \leqslant \frac{2}{5}$ (l'inégalité est même stricte).

**Affirmation 4 (fausse).** La limite de $(p_n)$ est $\frac{2}{5}$ et non $\frac{1}{3}$. La valeur $\frac{1}{3}$ est seulement $p_1$, la probabilité d'être en activité après une minute.

**Affirmation 5 (fausse).** La probabilité d'être en veille est $v_n = 1 - p_n = 1 - \frac{2}{5} + \frac{2}{5}\left(\frac{1}{6}\right)^n = \frac{3}{5} + \frac{2}{5}\left(\frac{1}{6}\right)^n$. La proposition donnée comporte un signe « $-$ » erroné ; dès $n = 0$, elle vaudrait $\frac{1}{5}$ au lieu de $v_0 = 1$.

Les affirmations vraies sont donc les affirmations 1, 2 et 3.`,
          skills: ["Chaînes de Markov", "Convergence", "État stable", "Suites"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Une abeille butineuse sur trois fleurs",
      statement: r`Une abeille butine trois fleurs $A$, $B$ et $C$ d'un jardin. À chaque étape, elle quitte la fleur où elle se trouve pour l'une des trois fleurs, selon les règles suivantes :
- depuis $A$, elle va en $B$ ou en $C$ avec la probabilité $\dfrac{1}{2}$ pour chacune ;
- depuis $B$, elle reste en $B$ avec la probabilité $\dfrac{1}{2}$, va en $A$ avec la probabilité $\dfrac{1}{4}$ et en $C$ avec la probabilité $\dfrac{1}{4}$ ;
- depuis $C$, elle reste en $C$ avec la probabilité $\dfrac{1}{2}$, va en $A$ avec la probabilité $\dfrac{1}{2}$ et ne va jamais directement en $B$.

L'abeille part de la fleur $A$. Pour tout entier naturel $n$, on note $X_n$ la fleur occupée à l'étape $n$ et $L_n = \bigl(a_n\ \ b_n\ \ c_n\bigr)$ la loi de $X_n$, avec $a_n = \mathbb{P}(X_n = A)$, $b_n = \mathbb{P}(X_n = B)$ et $c_n = \mathbb{P}(X_n = C)$. On note $T$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Écrire la matrice $T$, puis calculer $L_1$ et $L_2$. Quelle est la probabilité $c_2$ que l'abeille se trouve en $C$ après deux étapes ?`,
          answer: { type: "numeric", value: 3 / 8 },
          points: 1.5,
          solution: r`En lisant les règles de déplacement, la matrice de transition est
$$ T = \begin{pmatrix} 0 & \dfrac{1}{2} & \dfrac{1}{2} \\[4pt] \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{4} \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix}. $$
Chaque ligne a bien pour somme $1$ : $0 + \frac{1}{2} + \frac{1}{2} = 1$, $\frac{1}{4} + \frac{1}{2} + \frac{1}{4} = 1$ et $\frac{1}{2} + 0 + \frac{1}{2} = 1$.

Comme $L_0 = (1\ \ 0\ \ 0)$, $L_1 = L_0 T$ est la première ligne de $T$ :
$$ L_1 = \left(0\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{2}\right). $$
Puis $L_2 = L_1 T = \frac{1}{2} \times (\text{ligne } B) + \frac{1}{2} \times (\text{ligne } C)$, soit
$$ L_2 = \dfrac{1}{2}\left(\dfrac{1}{4}\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{4}\right) + \dfrac{1}{2}\left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\right) = \left(\dfrac{1}{8} + \dfrac{1}{4}\ ;\ \dfrac{1}{4} + 0\ ;\ \dfrac{1}{8} + \dfrac{1}{4}\right). $$
Ainsi
$$ L_2 = \left(\dfrac{3}{8}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{3}{8}\right), $$
dont la somme des coefficients vaut $\frac{3}{8} + \frac{2}{8} + \frac{3}{8} = 1$. La probabilité que l'abeille se trouve en $C$ après deux étapes est donc $c_2 = \frac{3}{8}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "État probabiliste"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer l'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ de cette chaîne de Markov. Quelle est la valeur de $\pi_C$ ?`,
          answer: { type: "numeric", value: 3 / 7 },
          points: 1.75,
          solution: r`L'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ vérifie $\pi T = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Écrivons les équations coordonnée par coordonnée :
$$ \begin{cases} \dfrac{1}{4}\pi_B + \dfrac{1}{2}\pi_C = \pi_A \\[4pt] \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_B = \pi_B \\[4pt] \dfrac{1}{2}\pi_A + \dfrac{1}{4}\pi_B + \dfrac{1}{2}\pi_C = \pi_C \\[4pt] \pi_A + \pi_B + \pi_C = 1. \end{cases} $$
La deuxième équation est la plus simple : $\frac{1}{2}\pi_A + \frac{1}{2}\pi_B = \pi_B$ équivaut à $\frac{1}{2}\pi_A = \frac{1}{2}\pi_B$, donc $\pi_B = \pi_A$. Reportons dans la première équation :
$$ \pi_A = \dfrac{1}{4}\pi_A + \dfrac{1}{2}\pi_C \iff \dfrac{3}{4}\pi_A = \dfrac{1}{2}\pi_C \iff \pi_C = \dfrac{3}{2}\pi_A. $$
La condition de normalisation donne alors
$$ \pi_A + \pi_A + \dfrac{3}{2}\pi_A = \dfrac{7}{2}\pi_A = 1 \iff \pi_A = \dfrac{2}{7}. $$
On en déduit $\pi_B = \frac{2}{7}$ et $\pi_C = \frac{3}{2} \times \frac{2}{7} = \frac{3}{7}$. L'état stable est donc
$$ \pi = \left(\dfrac{2}{7}\ ;\ \dfrac{2}{7}\ ;\ \dfrac{3}{7}\right). $$
Vérification : la troisième coordonnée de $\pi T$ vaut $\frac{1}{2} \times \frac{2}{7} + \frac{1}{4} \times \frac{2}{7} + \frac{1}{2} \times \frac{3}{7} = \frac{1}{7} + \frac{1}{14} + \frac{3}{14} = \frac{2 + 1 + 3}{14} = \frac{3}{7} = \pi_C$. En particulier, $\pi_C = \frac{3}{7}$.`,
          skills: ["Chaînes de Markov", "État stable", "Système linéaire"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les cinq affirmations suivantes, quelles sont celles qui sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`$T$ est une matrice stochastique.`,
            r`Si l'abeille part de $A$, la probabilité qu'elle soit en $C$ après deux étapes vaut $\dfrac{3}{8}$.`,
            r`La distribution $\left(\dfrac{2}{7}\ ;\ \dfrac{2}{7}\ ;\ \dfrac{3}{7}\right)$ est stable.`,
            r`La probabilité que l'abeille, étant en $B$, reste en $B$ à l'étape suivante vaut $\dfrac{1}{4}$.`,
            r`La matrice $T$ est doublement stochastique : la somme de chaque colonne vaut également $1$.`,
          ],
          points: 1.75,
          solution: r`**Affirmation 1 (vraie).** Les coefficients de $T$ sont positifs ou nuls et chaque ligne somme à $1$ : $T$ est bien une matrice stochastique.

**Affirmation 2 (vraie).** C'est le résultat de la question 5 : $L_2 = \left(\frac{3}{8}\ ;\ \frac{1}{4}\ ;\ \frac{3}{8}\right)$, donc la probabilité d'être en $C$ après deux étapes est $c_2 = \frac{3}{8}$.

**Affirmation 3 (vraie).** La question 6 a montré que $\pi = \left(\frac{2}{7}\ ;\ \frac{2}{7}\ ;\ \frac{3}{7}\right)$ vérifie $\pi T = \pi$ et que la somme de ses coefficients vaut $1$ : c'est un état stable.

**Affirmation 4 (fausse).** La probabilité de rester en $B$ est le coefficient diagonal $T_{2,2}$, qui vaut $\frac{1}{2}$ et non $\frac{1}{4}$. Le coefficient $\frac{1}{4}$ est la probabilité, depuis $B$, d'aller en $A$ (ou en $C$).

**Affirmation 5 (fausse).** Calculons la somme des coefficients de chaque colonne de $T$ :
- colonne $A$ : $0 + \frac{1}{4} + \frac{1}{2} = \frac{3}{4} \neq 1$ ;
- colonne $B$ : $\frac{1}{2} + \frac{1}{2} + 0 = 1$ ;
- colonne $C$ : $\frac{1}{2} + \frac{1}{4} + \frac{1}{2} = \frac{5}{4} \neq 1$.

La matrice $T$ n'est donc pas doublement stochastique. C'est cohérent avec le fait que l'état stable n'est pas la distribution uniforme.

Les affirmations vraies sont donc les affirmations 1, 2 et 3.`,
          skills: ["Chaînes de Markov", "Matrice stochastique", "État stable", "Matrice doublement stochastique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : la nidification des oiseaux d'une île",
      statement: r`Sur une île, une population d'oiseaux niche chaque année au nord ($N$) ou au sud ($S$). Une étude montre que, d'une année sur l'autre :
- un oiseau qui a niché au nord reste au nord avec la probabilité $\dfrac{2}{3}$ et part nicher au sud avec la probabilité $\dfrac{1}{3}$ ;
- un oiseau qui a niché au sud choisit le nord avec la probabilité $\dfrac{1}{4}$ et reste au sud avec la probabilité $\dfrac{3}{4}$.

On suit un oiseau particulier, qui a niché au nord l'année $0$. Pour tout entier naturel $n$, on note $p_n$ la probabilité qu'il niche au nord l'année $n$, et $q_n = 1 - p_n$ la probabilité qu'il niche au sud. Ainsi $p_0 = 1$. On note $M$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $N$, $S$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Écrire la matrice $M$, puis calculer $p_1$ et $p_2$.`,
          answer: { type: "numeric", value: 19 / 36 },
          points: 2,
          solution: r`La matrice de transition, lignes et colonnes rangées dans l'ordre $N$, $S$, est
$$ M = \begin{pmatrix} \dfrac{2}{3} & \dfrac{1}{3} \\[4pt] \dfrac{1}{4} & \dfrac{3}{4} \end{pmatrix}. $$
Ses lignes somment à $1$ : $\frac{2}{3} + \frac{1}{3} = 1$ et $\frac{1}{4} + \frac{3}{4} = 1$.

La distribution à l'année $n$ est $P_n = (p_n\ \ q_n)$, avec $P_{n+1} = P_n M$. Pour la première coordonnée :
$$ p_{n+1} = \dfrac{2}{3}p_n + \dfrac{1}{4}q_n = \dfrac{2}{3}p_n + \dfrac{1}{4}(1 - p_n) = \dfrac{1}{4} + \dfrac{5}{12}p_n. $$
On en déduit $p_1 = \frac{1}{4} + \frac{5}{12} \times 1 = \frac{3}{12} + \frac{5}{12} = \frac{8}{12} = \frac{2}{3}$. Ensuite
$$ p_2 = \dfrac{1}{4} + \dfrac{5}{12} \times \dfrac{2}{3} = \dfrac{1}{4} + \dfrac{10}{36} = \dfrac{9}{36} + \dfrac{10}{36} = \dfrac{19}{36}. $$
Contrôle par le produit matriciel : $P_1 = \left(\frac{2}{3}\ ;\ \frac{1}{3}\right)$, donc la première coordonnée de $P_2 = P_1 M$ est $\frac{2}{3} \times \frac{2}{3} + \frac{1}{3} \times \frac{1}{4} = \frac{4}{9} + \frac{1}{12} = \frac{16 + 3}{36} = \frac{19}{36}$. Ainsi $p_2 = \frac{19}{36}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Probabilités totales"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que la suite $(p_n)$ est arithmético-géométrique et exprimer $p_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "3/7+(4/7)*(5/12)^n", variable: "n" },
          points: 2.25,
          solution: r`La question 8 a établi que, pour tout entier naturel $n$,
$$ p_{n+1} = \dfrac{5}{12}p_n + \dfrac{1}{4}. $$
La suite $(p_n)$ est donc arithmético-géométrique. Déterminons son point fixe $\ell$ :
$$ \ell = \dfrac{5}{12}\ell + \dfrac{1}{4} \iff \dfrac{7}{12}\ell = \dfrac{1}{4} \iff \ell = \dfrac{1}{4} \times \dfrac{12}{7} = \dfrac{3}{7}. $$
Posons $u_n = p_n - \frac{3}{7}$. En retranchant l'égalité $\frac{3}{7} = \frac{5}{12} \times \frac{3}{7} + \frac{1}{4}$ de la relation de récurrence, on obtient
$$ u_{n+1} = p_{n+1} - \dfrac{3}{7} = \dfrac{5}{12}\left(p_n - \dfrac{3}{7}\right) = \dfrac{5}{12}u_n. $$
La suite $(u_n)$ est géométrique de raison $\frac{5}{12}$ et de premier terme
$$ u_0 = p_0 - \dfrac{3}{7} = 1 - \dfrac{3}{7} = \dfrac{4}{7}. $$
Ainsi, pour tout entier naturel $n$,
$$ u_n = \dfrac{4}{7}\left(\dfrac{5}{12}\right)^n, \qquad \text{d'où} \qquad p_n = \dfrac{3}{7} + \dfrac{4}{7}\left(\dfrac{5}{12}\right)^n. $$
Contrôle : $p_0 = \frac{3}{7} + \frac{4}{7} = 1$, $p_1 = \frac{3}{7} + \frac{4}{7} \times \frac{5}{12} = \frac{3}{7} + \frac{5}{21} = \frac{14}{21} = \frac{2}{3}$ et $p_2 = \frac{3}{7} + \frac{4}{7} \times \frac{25}{144} = \frac{3}{7} + \frac{25}{252} = \frac{108 + 25}{252} = \frac{133}{252} = \frac{19}{36}$. L'expression demandée est donc $p_n = \frac{3}{7} + \frac{4}{7}\left(\frac{5}{12}\right)^n$.`,
          skills: ["Chaînes de Markov", "Suite arithmético-géométrique", "Expression littérale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $p_n - \dfrac{3}{7} < 10^{-2}$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2,
          solution: r`D'après la question 9, $p_n - \frac{3}{7} = \frac{4}{7}\left(\frac{5}{12}\right)^n$, quantité strictement positive. La condition $p_n - \frac{3}{7} < 10^{-2}$ équivaut donc à
$$ \dfrac{4}{7}\left(\dfrac{5}{12}\right)^n < \dfrac{1}{100} \iff \left(\dfrac{5}{12}\right)^n < \dfrac{7}{400}. $$
Comme $0 < \frac{5}{12} < 1$, la fonction $x \mapsto \ln\left(\frac{5}{12}\right)^x = x\ln\frac{5}{12}$ est strictement décroissante. En appliquant le logarithme népérien (qui est croissant) aux deux membres positifs :
$$ n \ln\dfrac{5}{12} < \ln\dfrac{7}{400} \iff n > \dfrac{\ln(7/400)}{\ln(5/12)}, $$
le sens de l'inégalité change car $\ln\frac{5}{12} < 0$. Or $\ln\frac{7}{400} = \ln 7 - \ln 400 \approx 1{,}9459 - 5{,}9915 = -4{,}0456$ et $\ln\frac{5}{12} = \ln 5 - \ln 12 \approx 1{,}6094 - 2{,}4849 = -0{,}8755$, d'où
$$ \dfrac{\ln(7/400)}{\ln(5/12)} \approx \dfrac{-4{,}0456}{-0{,}8755} \approx 4{,}62. $$
Le plus petit entier naturel $n$ vérifiant $n > 4{,}62$ est donc $n = 5$.

On peut le vérifier directement :
- pour $n = 4$ : $\frac{4}{7}\left(\frac{5}{12}\right)^4 = \frac{4}{7} \times \frac{625}{20736} \approx 0{,}0172 > 0{,}01$ ;
- pour $n = 5$ : $\frac{4}{7}\left(\frac{5}{12}\right)^5 = \frac{4}{7} \times \frac{3125}{248832} \approx 0{,}00718 < 0{,}01$.

Le plus petit entier convenable est donc $n = 5$.`,
          skills: ["Chaînes de Markov", "Logarithme népérien", "Inéquation", "Seuil"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Si l'oiseau a niché au nord l'année $0$, la suite $(p_n)$ est croissante et majorée par $\dfrac{3}{7}$.`,
            r`Si l'oiseau a niché au nord l'année $0$, la suite $(p_n)$ est décroissante et converge vers $\dfrac{3}{7}$.`,
            r`Dans tous les cas, la suite $(p_n)$ converge vers $\dfrac{4}{7}$.`,
            r`La convergence de $(p_n)$ est géométrique de raison $\dfrac{4}{7}$.`,
          ],
          points: 2.25,
          solution: r`D'après la question 9, $p_n = \frac{3}{7} + \frac{4}{7}\left(\frac{5}{12}\right)^n$. Comme $0 < \frac{5}{12} < 1$, on a $\left(\frac{5}{12}\right)^n \xrightarrow[n \to +\infty]{} 0$, donc
$$ \lim_{n \to +\infty} p_n = \dfrac{3}{7}. $$
De plus, pour tout entier naturel $n$,
$$ p_{n+1} - p_n = \dfrac{4}{7}\left(\frac{5}{12}\right)^n\left(\dfrac{5}{12} - 1\right) = -\dfrac{7}{12} \times \dfrac{4}{7}\left(\frac{5}{12}\right)^n = -\dfrac{1}{3}\left(\frac{5}{12}\right)^n < 0. $$
La suite $(p_n)$ est donc strictement décroissante, et comme $\left(\frac{5}{12}\right)^n > 0$, on a $p_n > \frac{3}{7}$ pour tout $n$ : la suite est minorée par $\frac{3}{7}$ (et non majorée par $\frac{3}{7}$, puisque $p_0 = 1 > \frac{3}{7}$). La première affirmation est fausse et la deuxième est vraie.

La troisième affirmation est fausse : la limite est $\frac{3}{7}$ (probabilité stationnaire de nicher au nord), et non $\frac{4}{7}$. Plus précisément, si l'oiseau avait niché au sud l'année $0$, on aurait $p_0 = 0$, $u_0 = -\frac{3}{7}$ et $p_n = \frac{3}{7} - \frac{3}{7}\left(\frac{5}{12}\right)^n$ : la suite serait alors croissante et convergerait encore vers $\frac{3}{7}$. Dans tous les cas, la limite est $\frac{3}{7}$, ce qui montre que la distribution $P_n = (p_n\ \ 1 - p_n)$ converge vers l'état stable $\pi = \left(\frac{3}{7}\ ;\ \frac{4}{7}\right)$.

La quatrième affirmation est fausse : l'écart $p_n - \frac{3}{7} = \frac{4}{7}\left(\frac{5}{12}\right)^n$ est géométrique de raison $\frac{5}{12}$, et non $\frac{4}{7}$. Le nombre $\frac{4}{7}$ est la valeur initiale de cet écart.

La seule affirmation vraie est donc la deuxième.`,
          skills: ["Chaînes de Markov", "Convergence", "État stable", "Suites géométriques"],
        },
      ],
    },
  ],
};

export default exam;
