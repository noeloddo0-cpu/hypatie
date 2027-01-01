import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires n°1.
 * Trois exercices : graphe probabiliste d'un robot livreur (matrice de transition,
 * état après deux étapes, état stable), marche aléatoire asymétrique sur un triangle,
 * chaîne à deux états d'une machine (suite géométrique, convergence).
 */
const exam: Exam = {
  id: "llg-exp-markov-1",
  levelId: "expertes",
  chapterId: "exp-markov",
  title: "Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires (Expertes) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : graphe probabiliste et matrice de transition, marche aléatoire sur un triangle, chaîne à deux états et convergence vers l'état stable. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Chaînes de Markov", "Graphe probabiliste", "État stable"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Le graphe probabiliste d'un robot livreur",
      statement: r`Un robot livreur se déplace entre trois zones d'un entrepôt, notées $A$, $B$ et $C$. À chaque déplacement, il quitte la zone où il se trouve pour l'une des trois zones selon les règles suivantes :
- s'il est en $A$, il reste en $A$ avec la probabilité $\dfrac{1}{2}$, va en $B$ avec la probabilité $\dfrac{1}{3}$ et en $C$ avec la probabilité $\dfrac{1}{6}$ ;
- s'il est en $B$, il reste en $B$ avec la probabilité $\dfrac{1}{2}$, va en $A$ avec la probabilité $\dfrac{1}{4}$ et en $C$ avec la probabilité $\dfrac{1}{4}$ ;
- s'il est en $C$, il reste en $C$ avec la probabilité $\dfrac{1}{2}$, va en $A$ avec la probabilité $\dfrac{1}{6}$ et en $B$ avec la probabilité $\dfrac{1}{3}$.

Pour tout entier naturel $n$, on note $P_n = \bigl(a_n\ \ b_n\ \ c_n\bigr)$ la distribution de la position du robot après $n$ déplacements, où $a_n$, $b_n$ et $c_n$ sont respectivement les probabilités qu'il se trouve en $A$, en $B$ et en $C$. On range les zones dans l'ordre $A$, $B$, $C$ et l'on note $M$ la matrice de transition de cette chaîne de Markov, de sorte que $P_{n+1} = P_n M$. À l'instant initial, le robot est en $A$ avec la probabilité $\dfrac{1}{2}$ et en $C$ avec la probabilité $\dfrac{1}{2}$, si bien que
$$ P_0 = \begin{pmatrix} \dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix}. $$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre matrices suivantes, laquelle est la matrice de transition $M$ de cette chaîne de Markov ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`$M = \begin{pmatrix} \dfrac{1}{2} & \dfrac{1}{3} & \dfrac{1}{6} \\[2pt] \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{4} \\[2pt] \dfrac{1}{6} & \dfrac{1}{3} & \dfrac{1}{2} \end{pmatrix}$`,
            r`$M = \begin{pmatrix} \dfrac{1}{2} & \dfrac{1}{4} & \dfrac{1}{6} \\[2pt] \dfrac{1}{3} & \dfrac{1}{2} & \dfrac{1}{3} \\[2pt] \dfrac{1}{6} & \dfrac{1}{4} & \dfrac{1}{2} \end{pmatrix}$`,
            r`$M = \begin{pmatrix} \dfrac{1}{2} & \dfrac{1}{3} & \dfrac{1}{6} \\[2pt] \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{3} \\[2pt] \dfrac{1}{6} & \dfrac{1}{4} & \dfrac{1}{2} \end{pmatrix}$`,
            r`$M = \begin{pmatrix} \dfrac{1}{6} & \dfrac{1}{3} & \dfrac{1}{2} \\[2pt] \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{4} \\[2pt] \dfrac{1}{2} & \dfrac{1}{3} & \dfrac{1}{6} \end{pmatrix}$`,
          ],
          points: 1.5,
          solution: r`Le coefficient situé sur la ligne $i$ et la colonne $j$ de la matrice de transition est la probabilité de passer de la zone $i$ à la zone $j$ en un déplacement. La première ligne décrit donc les destinations possibles depuis $A$, dans l'ordre $A$, $B$, $C$ :
$$ \left(\dfrac{1}{2}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{6}\right). $$
La deuxième ligne décrit les destinations depuis $B$ : $\left(\dfrac{1}{4}\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{4}\right)$. La troisième ligne décrit les destinations depuis $C$ : $\left(\dfrac{1}{6}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{2}\right)$. Ainsi
$$ M = \begin{pmatrix} \dfrac{1}{2} & \dfrac{1}{3} & \dfrac{1}{6} \\[2pt] \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{4} \\[2pt] \dfrac{1}{6} & \dfrac{1}{3} & \dfrac{1}{2} \end{pmatrix}. $$
On vérifie que chaque ligne a pour somme $1$ : $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = 1$, $\frac{1}{4} + \frac{1}{2} + \frac{1}{4} = 1$ et $\frac{1}{6} + \frac{1}{3} + \frac{1}{2} = 1$.

La deuxième proposition est la transposée de $M$ (elle est obtenue erronément en mettant les probabilités de départ en colonnes). La troisième a une deuxième ligne de somme $\frac{1}{4} + \frac{1}{2} + \frac{1}{3} = \frac{13}{12} \neq 1$ : ce n'est pas une matrice stochastique. La quatrième est la matrice obtenue en inversant l'ordre des zones. Seule la première proposition convient.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Graphe probabiliste"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $P_1$ et $P_2$. En déduire la probabilité $b_2$ que le robot se trouve en $B$ après deux déplacements.`,
          answer: { type: "numeric", value: 7 / 18 },
          points: 1.75,
          solution: r`On calcule $P_1 = P_0 M$ en combinant les lignes $A$ et $C$ de $M$, affectées des coefficients $\frac{1}{2}$ et $\frac{1}{2}$ :
$$ P_1 = \dfrac{1}{2}\left(\dfrac{1}{2}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{6}\right) + \dfrac{1}{2}\left(\dfrac{1}{6}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{2}\right) = \dfrac{1}{2}\left(\dfrac{1}{2} + \dfrac{1}{6}\ ;\ \dfrac{1}{3} + \dfrac{1}{3}\ ;\ \dfrac{1}{6} + \dfrac{1}{2}\right). $$
Or $\frac{1}{2} + \frac{1}{6} = \frac{2}{3}$ et $\frac{1}{6} + \frac{1}{2} = \frac{2}{3}$, donc
$$ P_1 = \dfrac{1}{2}\left(\dfrac{2}{3}\ ;\ \dfrac{2}{3}\ ;\ \dfrac{2}{3}\right) = \left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right). $$
La distribution est donc uniforme après un déplacement.

Calculons ensuite $P_2 = P_1 M$ :
$$ P_2 = \dfrac{1}{3}\Bigl[\left(\dfrac{1}{2}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{6}\right) + \left(\dfrac{1}{4}\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{4}\right) + \left(\dfrac{1}{6}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{2}\right)\Bigr]. $$
Coordonnée par coordonnée :
$$ a_2 = \dfrac{1}{3}\left(\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{6}\right) = \dfrac{1}{3} \times \dfrac{6 + 3 + 2}{12} = \dfrac{11}{36}, $$
$$ b_2 = \dfrac{1}{3}\left(\dfrac{1}{3} + \dfrac{1}{2} + \dfrac{1}{3}\right) = \dfrac{1}{3} \times \dfrac{7}{6} = \dfrac{7}{18}, $$
$$ c_2 = \dfrac{1}{3}\left(\dfrac{1}{6} + \dfrac{1}{4} + \dfrac{1}{2}\right) = \dfrac{1}{3} \times \dfrac{11}{12} = \dfrac{11}{36}. $$
On vérifie que $a_2 + b_2 + c_2 = \frac{11}{36} + \frac{14}{36} + \frac{11}{36} = 1$. Ainsi $P_2 = \left(\frac{11}{36}\ ;\ \frac{7}{18}\ ;\ \frac{11}{36}\right)$ et la probabilité que le robot se trouve en $B$ après deux déplacements est $b_2 = \frac{7}{18}$.`,
          skills: ["Chaînes de Markov", "État probabiliste", "Produit matriciel"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ de cette chaîne de Markov. Quelle est la valeur de $\pi_B$ ?`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.5,
          solution: r`Un état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ vérifie $\pi M = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Écrivons les équations coordonnée par coordonnée.

Première coordonnée :
$$ \dfrac{1}{2}\pi_A + \dfrac{1}{4}\pi_B + \dfrac{1}{6}\pi_C = \pi_A \iff -\dfrac{1}{2}\pi_A + \dfrac{1}{4}\pi_B + \dfrac{1}{6}\pi_C = 0. $$
Deuxième coordonnée :
$$ \dfrac{1}{3}\pi_A + \dfrac{1}{2}\pi_B + \dfrac{1}{3}\pi_C = \pi_B \iff \dfrac{1}{3}\pi_A - \dfrac{1}{2}\pi_B + \dfrac{1}{3}\pi_C = 0. $$
Troisième coordonnée : $\frac{1}{6}\pi_A + \frac{1}{4}\pi_B + \frac{1}{2}\pi_C = \pi_C$. Les trois équations ne sont pas indépendantes (la somme des trois membres de gauche de $\pi M$ vaut $\pi_A + \pi_B + \pi_C$). Multiplions les deux premières par $12$ :
$$ \begin{cases} -6\pi_A + 3\pi_B + 2\pi_C = 0 \\ 4\pi_A - 6\pi_B + 4\pi_C = 0 \\ \pi_A + \pi_B + \pi_C = 1. \end{cases} $$
La deuxième équation donne $2\pi_A - 3\pi_B + 2\pi_C = 0$, soit $3\pi_B = 2\pi_A + 2\pi_C$, d'où $\pi_B = \frac{2}{3}(\pi_A + \pi_C)$. Comme $\pi_A + \pi_C = 1 - \pi_B$, il vient $\pi_B = \frac{2}{3}(1 - \pi_B)$, donc $3\pi_B = 2 - 2\pi_B$, soit $5\pi_B = 2$ et $\pi_B = \frac{2}{5}$.

Reportons $\pi_C = 1 - \pi_A - \frac{2}{5} = \frac{3}{5} - \pi_A$ dans la première équation $-6\pi_A + 3 \times \frac{2}{5} + 2\left(\frac{3}{5} - \pi_A\right) = 0$ :
$$ -8\pi_A + \dfrac{6}{5} + \dfrac{6}{5} = 0 \iff 8\pi_A = \dfrac{12}{5} \iff \pi_A = \dfrac{3}{10}. $$
Alors $\pi_C = \frac{3}{5} - \frac{3}{10} = \frac{3}{10}$. L'état stable est donc
$$ \pi = \left(\dfrac{3}{10}\ ;\ \dfrac{2}{5}\ ;\ \dfrac{3}{10}\right). $$
Vérification : $\pi M$ a pour première coordonnée $\frac{3}{10} \times \frac{1}{2} + \frac{2}{5} \times \frac{1}{4} + \frac{3}{10} \times \frac{1}{6} = \frac{3}{20} + \frac{1}{10} + \frac{1}{20} = \frac{3}{10}$, pour deuxième coordonnée $\frac{1}{10} + \frac{1}{5} + \frac{1}{10} = \frac{2}{5}$ et pour troisième coordonnée $\frac{1}{20} + \frac{1}{10} + \frac{3}{20} = \frac{3}{10}$. On a bien $\pi M = \pi$. En particulier, $\pi_B = \frac{2}{5}$.`,
          skills: ["Chaînes de Markov", "État stable", "Système linéaire"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 2, 4] },
          options: [
            r`Chaque ligne de $M$ a pour somme $1$ : $M$ est une matrice stochastique.`,
            r`La matrice $M$ est symétrique.`,
            r`Si le robot part avec la distribution $\left(\dfrac{3}{10}\ ;\ \dfrac{2}{5}\ ;\ \dfrac{3}{10}\right)$, alors sa distribution reste égale à celle-ci après chaque déplacement.`,
            r`Si le robot part de $A$, la probabilité qu'il soit de nouveau en $A$ après deux déplacements est $\dfrac{1}{2}$.`,
            r`La probabilité de rester dans la même zone lors d'un déplacement vaut $\dfrac{1}{2}$ quelle que soit la zone où se trouve le robot.`,
          ],
          points: 1.75,
          solution: r`Étudions chacune des cinq affirmations.

**Affirmation 1 (vraie).** Par construction, chaque ligne de $M$ est une distribution de probabilité : $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = 1$, $\frac{1}{4} + \frac{1}{2} + \frac{1}{4} = 1$ et $\frac{1}{6} + \frac{1}{3} + \frac{1}{2} = 1$. Les coefficients sont positifs ou nuls et chaque ligne somme à $1$ : $M$ est bien une matrice stochastique.

**Affirmation 2 (fausse).** Le coefficient $(1,2)$ de $M$ vaut $\frac{1}{3}$ tandis que le coefficient $(2,1)$ vaut $\frac{1}{4}$. Comme $\frac{1}{3} \neq \frac{1}{4}$, la matrice $M$ n'est pas symétrique.

**Affirmation 3 (vraie).** La distribution $\pi = \left(\frac{3}{10}\ ;\ \frac{2}{5}\ ;\ \frac{3}{10}\right)$ est l'état stable de la chaîne, établi à la question 3 : elle vérifie $\pi M = \pi$. Si la distribution initiale est $\pi$, alors $P_1 = \pi M = \pi$, puis $P_2 = P_1 M = \pi M = \pi$, et par récurrence $P_n = \pi$ pour tout $n$. La distribution reste constante.

**Affirmation 4 (fausse).** La probabilité demandée est le coefficient $(1,1)$ de $M^2$. Calculons la première ligne de $M^2$ : le coefficient $(1,1)$ vaut
$$ (M^2)_{1,1} = \dfrac{1}{2} \times \dfrac{1}{2} + \dfrac{1}{3} \times \dfrac{1}{4} + \dfrac{1}{6} \times \dfrac{1}{6} = \dfrac{1}{4} + \dfrac{1}{12} + \dfrac{1}{36} = \dfrac{9 + 3 + 1}{36} = \dfrac{13}{36}. $$
En partant de $A$, le robot revient donc en $A$ après deux déplacements avec la probabilité $\frac{13}{36}$, et non $\frac{1}{2}$. (On peut le vérifier aussi par les chemins : $A \to A \to A$, $A \to B \to A$, $A \to C \to A$ ont pour probabilités $\frac{1}{4}$, $\frac{1}{12}$ et $\frac{1}{36}$, de somme $\frac{13}{36}$.)

**Affirmation 5 (vraie).** Les coefficients diagonaux de $M$ sont $M_{1,1} = M_{2,2} = M_{3,3} = \frac{1}{2}$ : depuis n'importe quelle zone, le robot reste dans cette zone avec la probabilité $\frac{1}{2}$.

Les affirmations vraies sont donc les affirmations 1, 3 et 5.`,
          skills: ["Chaînes de Markov", "Matrice stochastique", "Puissance de matrice", "État stable"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Marche aléatoire asymétrique sur un triangle",
      statement: r`Une fourmi se déplace sur les trois sommets $A$, $B$ et $C$ d'un triangle. À chaque étape, elle quitte le sommet où elle se trouve et rejoint l'un des deux autres sommets, selon les probabilités suivantes :
- depuis $A$, elle va en $B$ avec la probabilité $\dfrac{1}{3}$ et en $C$ avec la probabilité $\dfrac{2}{3}$ ;
- depuis $B$, elle va en $A$ avec la probabilité $\dfrac{1}{2}$ et en $C$ avec la probabilité $\dfrac{1}{2}$ ;
- depuis $C$, elle va en $A$ avec la probabilité $\dfrac{1}{4}$ et en $B$ avec la probabilité $\dfrac{3}{4}$.

On note $X_n$ le sommet occupé par la fourmi après $n$ étapes, et $L_n$ la loi de $X_n$, représentée par la matrice ligne $L_n = \bigl(a_n\ \ b_n\ \ c_n\bigr)$ où $a_n = \mathbb{P}(X_n = A)$, $b_n = \mathbb{P}(X_n = B)$ et $c_n = \mathbb{P}(X_n = C)$. La fourmi part du sommet $A$, donc $L_0 = (1\ \ 0\ \ 0)$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer $L_1$ et $L_2$. En déduire la probabilité $b_2$ que la fourmi se trouve en $B$ après deux étapes.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 2,
          solution: r`La matrice de transition $T$ de cette marche, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$, est
$$ T = \begin{pmatrix} 0 & \dfrac{1}{3} & \dfrac{2}{3} \\[2pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} \\[2pt] \dfrac{1}{4} & \dfrac{3}{4} & 0 \end{pmatrix}. $$
Chaque ligne a bien pour somme $1$.

Partant de $A$, on a $L_1 = L_0 T$, c'est-à-dire la première ligne de $T$ :
$$ L_1 = \left(0\ ;\ \dfrac{1}{3}\ ;\ \dfrac{2}{3}\right). $$
Ensuite $L_2 = L_1 T$ : comme $a_1 = 0$, seules les lignes $B$ et $C$ de $T$ interviennent :
$$ L_2 = \dfrac{1}{3}\left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\right) + \dfrac{2}{3}\left(\dfrac{1}{4}\ ;\ \dfrac{3}{4}\ ;\ 0\right). $$
On obtient coordonnée par coordonnée :
$$ a_2 = \dfrac{1}{3} \times \dfrac{1}{2} + \dfrac{2}{3} \times \dfrac{1}{4} = \dfrac{1}{6} + \dfrac{1}{6} = \dfrac{1}{3}, $$
$$ b_2 = \dfrac{1}{3} \times 0 + \dfrac{2}{3} \times \dfrac{3}{4} = \dfrac{1}{2}, \qquad c_2 = \dfrac{1}{3} \times \dfrac{1}{2} + \dfrac{2}{3} \times 0 = \dfrac{1}{6}. $$
Ainsi $L_2 = \left(\frac{1}{3}\ ;\ \frac{1}{2}\ ;\ \frac{1}{6}\right)$, dont la somme des coefficients vaut bien $1$. La probabilité que la fourmi soit en $B$ après deux étapes est donc $b_2 = \frac{1}{2}$ (elle est passée par $A \to B \to C$ ou $A \to C \to B$).`,
          skills: ["Marche aléatoire", "Chaînes de Markov", "Matrice de transition"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer l'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ de cette marche aléatoire. Quelle est la valeur de $\pi_A$ ?`,
          answer: { type: "numeric", value: 3 / 11 },
          points: 2.25,
          solution: r`Cherchons $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ tel que $\pi T = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Les équations coordonnée par coordonnée s'écrivent :
$$ \begin{cases} \dfrac{1}{2}\pi_B + \dfrac{1}{4}\pi_C = \pi_A \\[4pt] \dfrac{1}{3}\pi_A + \dfrac{3}{4}\pi_C = \pi_B \\[4pt] \dfrac{2}{3}\pi_A + \dfrac{1}{2}\pi_B = \pi_C \\[4pt] \pi_A + \pi_B + \pi_C = 1. \end{cases} $$
Commençons par les deux premières équations. La première donne $\pi_C = 4\pi_A - 2\pi_B$. En la reportant dans la troisième équation (ou en résolvant le système des deux premières avec la troisième) :
$$ \dfrac{1}{3}\pi_A + \dfrac{3}{4}(4\pi_A - 2\pi_B) = \pi_B \iff \dfrac{1}{3}\pi_A + 3\pi_A - \dfrac{3}{2}\pi_B = \pi_B \iff \dfrac{10}{3}\pi_A = \dfrac{5}{2}\pi_B. $$
Ainsi $\pi_B = \dfrac{4}{3}\pi_A$. Alors
$$ \pi_C = 4\pi_A - 2 \times \dfrac{4}{3}\pi_A = \dfrac{12 - 8}{3}\pi_A = \dfrac{4}{3}\pi_A. $$
On vérifie que la troisième équation est satisfaite : $\frac{2}{3}\pi_A + \frac{1}{2} \times \frac{4}{3}\pi_A = \frac{2}{3}\pi_A + \frac{2}{3}\pi_A = \frac{4}{3}\pi_A = \pi_C$. La condition de normalisation donne alors
$$ \pi_A + \dfrac{4}{3}\pi_A + \dfrac{4}{3}\pi_A = \dfrac{11}{3}\pi_A = 1 \iff \pi_A = \dfrac{3}{11}. $$
On en déduit $\pi_B = \pi_C = \frac{4}{11}$. L'état stable est donc
$$ \pi = \left(\dfrac{3}{11}\ ;\ \dfrac{4}{11}\ ;\ \dfrac{4}{11}\right). $$
Vérification : $\pi T$ a pour première coordonnée $\frac{1}{2} \times \frac{4}{11} + \frac{1}{4} \times \frac{4}{11} = \frac{2}{11} + \frac{1}{11} = \frac{3}{11}$, pour deuxième coordonnée $\frac{1}{3} \times \frac{3}{11} + \frac{3}{4} \times \frac{4}{11} = \frac{1}{11} + \frac{3}{11} = \frac{4}{11}$ et pour troisième coordonnée $\frac{2}{3} \times \frac{3}{11} + \frac{1}{2} \times \frac{4}{11} = \frac{2}{11} + \frac{2}{11} = \frac{4}{11}$. Ainsi $\pi T = \pi$, et en particulier $\pi_A = \frac{3}{11}$.`,
          skills: ["Marche aléatoire", "État stable", "Système linéaire"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La chaîne possède un unique état stable, qui est $\pi = \left(\dfrac{3}{11}\ ;\ \dfrac{4}{11}\ ;\ \dfrac{4}{11}\right)$.`,
            r`La chaîne possède un unique état stable, qui est $\pi = \left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right)$.`,
            r`Si la fourmi part de $A$, elle a plus de chances d'être en $C$ qu'en $B$ après deux étapes.`,
            r`La chaîne n'admet pas d'état stable car la matrice $T$ n'est pas symétrique.`,
          ],
          points: 2.25,
          solution: r`La question 2 a établi que $\pi = \left(\frac{3}{11}\ ;\ \frac{4}{11}\ ;\ \frac{4}{11}\right)$ est un état stable. Pour montrer l'unicité, reprenons la résolution : les équations $\pi T = \pi$ imposent $\pi_B = \frac{4}{3}\pi_A$ et $\pi_C = \frac{4}{3}\pi_A$ ; la condition $\pi_A + \pi_B + \pi_C = 1$ donne alors $\frac{11}{3}\pi_A = 1$, donc $\pi_A = \frac{3}{11}$ de façon unique. La première affirmation est donc vraie.

La deuxième affirmation est fausse : la distribution uniforme $\left(\frac{1}{3}\ ;\ \frac{1}{3}\ ;\ \frac{1}{3}\right)$ n'est pas stable. En effet, sa transformée par $T$ a pour première coordonnée $\frac{1}{3}\left(0 + \frac{1}{2} + \frac{1}{4}\right) = \frac{1}{4} \neq \frac{1}{3}$ (les colonnes de $T$ ne somment pas à $1$, la marche n'est pas symétrique).

La troisième affirmation est fausse : d'après la question 1, $L_2 = \left(\frac{1}{3}\ ;\ \frac{1}{2}\ ;\ \frac{1}{6}\right)$. La probabilité d'être en $C$ après deux étapes vaut $\frac{1}{6}$, tandis que celle d'être en $B$ vaut $\frac{1}{2}$. C'est donc en $B$ que la fourmi a le plus de chances de se trouver, et non en $C$.

La quatrième affirmation est fausse : la symétrie de la matrice n'est pas une condition nécessaire à l'existence d'un état stable ; nous venons précisément d'en exhiber un pour la matrice non symétrique $T$.

La seule affirmation vraie est donc la première.`,
          skills: ["Marche aléatoire", "État stable", "Matrice de transition"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Une machine tantôt en marche, tantôt en panne",
      statement: r`Une machine industrielle peut se trouver dans deux états : l'état $F$ (« en fonctionnement ») et l'état $P$ (« en panne »). Chaque jour, son état est observé au début de la journée :
- si la machine est en fonctionnement un jour donné, elle est encore en fonctionnement le lendemain avec la probabilité $\dfrac{3}{4}$ et tombe en panne avec la probabilité $\dfrac{1}{4}$ ;
- si la machine est en panne un jour donné, elle est réparée et fonctionne le lendemain avec la probabilité $\dfrac{1}{2}$, et reste en panne avec la probabilité $\dfrac{1}{2}$.

On suppose la machine en fonctionnement le premier jour. Pour tout entier naturel $n$, on note $p_n$ la probabilité que la machine soit en fonctionnement au bout de $n$ jours (ainsi $p_0 = 1$) et $q_n = 1 - p_n$ la probabilité qu'elle soit en panne. On note $A$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $F$, $P$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Écrire la matrice $A$, puis calculer $p_1$ et $p_2$.`,
          answer: { type: "numeric", value: 11 / 16 },
          points: 2,
          solution: r`La matrice de transition, lignes et colonnes rangées dans l'ordre $F$, $P$, est
$$ A = \begin{pmatrix} \dfrac{3}{4} & \dfrac{1}{4} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} \end{pmatrix}. $$
Chaque ligne a pour somme $1$. La distribution initiale est $P_0 = (1\ \ 0)$, donc $P_n = (p_n\ \ q_n)$ vérifie $P_{n+1} = P_n A$. Pour la première coordonnée :
$$ p_{n+1} = \dfrac{3}{4}p_n + \dfrac{1}{2}q_n = \dfrac{3}{4}p_n + \dfrac{1}{2}(1 - p_n) = \dfrac{1}{2} + \dfrac{1}{4}p_n. $$
Ainsi $p_1 = \frac{1}{2} + \frac{1}{4} \times 1 = \frac{3}{4}$ (ce qui était direct : la machine fonctionne le lendemain avec la probabilité $\frac{3}{4}$), puis
$$ p_2 = \dfrac{1}{2} + \dfrac{1}{4} \times \dfrac{3}{4} = \dfrac{1}{2} + \dfrac{3}{16} = \dfrac{8}{16} + \dfrac{3}{16} = \dfrac{11}{16}. $$
On peut aussi calculer $P_1 = \left(\frac{3}{4}\ ;\ \frac{1}{4}\right)$ et $P_2 = P_1 A$, dont la première coordonnée est $\frac{3}{4} \times \frac{3}{4} + \frac{1}{4} \times \frac{1}{2} = \frac{9}{16} + \frac{2}{16} = \frac{11}{16}$. La probabilité que la machine fonctionne au bout de deux jours est donc $p_2 = \frac{11}{16}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Probabilités totales"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que la suite $(p_n)$ vérifie $p_{n+1} = \dfrac{1}{4}p_n + \dfrac{1}{2}$ pour tout entier naturel $n$, puis exprimer $p_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2/3+(1/3)*(1/4)^n", variable: "n" },
          points: 2.5,
          solution: r`Pour tout entier naturel $n$, la formule des probabilités totales (ou le produit $P_n A$) donne
$$ p_{n+1} = \mathbb{P}(X_{n+1} = F) = \dfrac{3}{4}p_n + \dfrac{1}{2}q_n = \dfrac{3}{4}p_n + \dfrac{1}{2}(1 - p_n) = \dfrac{1}{4}p_n + \dfrac{1}{2}. $$
La suite $(p_n)$ est donc arithmético-géométrique. Cherchons son point fixe $\ell$ : $\ell = \frac{1}{4}\ell + \frac{1}{2}$ équivaut à $\frac{3}{4}\ell = \frac{1}{2}$, soit $\ell = \frac{2}{3}$. Posons alors $u_n = p_n - \frac{2}{3}$. En retranchant l'égalité $\frac{2}{3} = \frac{1}{4} \times \frac{2}{3} + \frac{1}{2}$ de la relation de récurrence, on obtient
$$ p_{n+1} - \dfrac{2}{3} = \dfrac{1}{4}\left(p_n - \dfrac{2}{3}\right), \qquad \text{c'est-à-dire} \qquad u_{n+1} = \dfrac{1}{4}u_n. $$
La suite $(u_n)$ est donc géométrique de raison $\frac{1}{4}$ et de premier terme $u_0 = p_0 - \frac{2}{3} = 1 - \frac{2}{3} = \frac{1}{3}$. Ainsi, pour tout entier naturel $n$,
$$ u_n = \dfrac{1}{3}\left(\dfrac{1}{4}\right)^n, \qquad \text{d'où} \qquad p_n = \dfrac{2}{3} + \dfrac{1}{3}\left(\dfrac{1}{4}\right)^n. $$
Contrôle : pour $n = 0$, on retrouve $1$ ; pour $n = 1$, $\frac{2}{3} + \frac{1}{12} = \frac{3}{4}$ ; pour $n = 2$, $\frac{2}{3} + \frac{1}{48} = \frac{33}{48} = \frac{11}{16}$. L'expression demandée est donc $p_n = \frac{2}{3} + \frac{1}{3}\left(\frac{1}{4}\right)^n$.`,
          skills: ["Chaînes de Markov", "Suite arithmético-géométrique", "Récurrence"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer l'état stable de la chaîne, puis étudier la convergence de la suite $(p_n)$. Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La suite $(p_n)$ est décroissante et converge vers $\dfrac{2}{3}$.`,
            r`L'état stable de la chaîne est $\left(\dfrac{3}{4}\ ;\ \dfrac{1}{4}\right)$.`,
            r`La suite $(p_n)$ est croissante et converge vers $\dfrac{2}{3}$.`,
            r`La suite $(p_n)$ n'admet pas de limite.`,
          ],
          points: 2.5,
          solution: r`Cherchons l'état stable $\pi = (\pi_F\ ;\ \pi_P)$ tel que $\pi A = \pi$ et $\pi_F + \pi_P = 1$. La première coordonnée donne
$$ \dfrac{3}{4}\pi_F + \dfrac{1}{2}\pi_P = \pi_F \iff \dfrac{1}{2}\pi_P = \dfrac{1}{4}\pi_F \iff \pi_F = 2\pi_P. $$
Avec $\pi_F + \pi_P = 1$, on obtient $3\pi_P = 1$, donc $\pi_P = \frac{1}{3}$ et $\pi_F = \frac{2}{3}$. L'état stable est donc $\pi = \left(\frac{2}{3}\ ;\ \frac{1}{3}\right)$, ce qui montre que la deuxième affirmation est fausse.

D'après la question 2, $p_n = \frac{2}{3} + \frac{1}{3}\left(\frac{1}{4}\right)^n$. Comme $0 < \frac{1}{4} < 1$, on a $\lim_{n \to +\infty}\left(\frac{1}{4}\right)^n = 0$, donc
$$ \lim_{n \to +\infty} p_n = \dfrac{2}{3}. $$
La suite converge vers la probabilité $\pi_F = \frac{2}{3}$ de l'état stable : c'est cohérent avec le fait que la distribution $P_n = (p_n\ \ 1 - p_n)$ converge vers $\pi$. De plus, pour tout $n$, $p_{n+1} - p_n = \frac{1}{3}\left(\frac{1}{4}\right)^{n+1} - \frac{1}{3}\left(\frac{1}{4}\right)^n = \frac{1}{3}\left(\frac{1}{4}\right)^n\left(\frac{1}{4} - 1\right) = -\frac{1}{4}\left(\frac{1}{4}\right)^n < 0$ : la suite $(p_n)$ est strictement décroissante. La première affirmation est donc vraie, la troisième est fausse (la suite décroît) et la quatrième est fausse (la suite converge).

La seule affirmation vraie est la première.`,
          skills: ["Chaînes de Markov", "État stable", "Convergence", "Suite géométrique"],
        },
      ],
    },
  ],
};

export default exam;
