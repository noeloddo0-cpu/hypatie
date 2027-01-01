import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires n°3.
 * Quatre exercices équilibrés : navette à trois terminus (matrice, état stable),
 * chaîne à paramètre (état stable en fonction de p), marche aléatoire sur un
 * graphe non régulier (triangle et sommet pendant), états stables multiples
 * et chaîne périodique sur un carré.
 */
const exam: Exam = {
  id: "llg-exp-markov-3",
  levelId: "expertes",
  chapterId: "exp-markov",
  title: "Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires (Expertes) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : chaîne à trois états et état stable, état stable d'une chaîne dépendant d'un paramètre, marche aléatoire sur un graphe non régulier, états stables multiples et chaîne périodique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Chaînes de Markov", "Marche aléatoire", "État stable", "Convergence"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — La navette autonome entre trois terminus",
      statement: r`Une navette autonome circule entre trois terminus notés $A$, $B$ et $C$. À chaque trajet, elle part du terminus où elle se trouve vers l'un des trois terminus selon les règles suivantes :
- depuis $A$, elle rejoint $B$ ou $C$ avec la probabilité $\dfrac{1}{2}$ pour chacun ;
- depuis $B$, elle reste en $B$ avec la probabilité $\dfrac{1}{2}$, rejoint $A$ avec la probabilité $\dfrac{1}{2}$ et ne rejoint jamais $C$ directement ;
- depuis $C$, elle reste en $C$ avec la probabilité $\dfrac{1}{2}$, rejoint $A$ avec la probabilité $\dfrac{1}{4}$ et $B$ avec la probabilité $\dfrac{1}{4}$.

Pour tout entier naturel $n$, on note $P_n = \bigl(a_n\ \ b_n\ \ c_n\bigr)$ la distribution de la position de la navette après $n$ trajets, et $M$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$. La navette part de $A$, donc $P_0 = (1\ \ 0\ \ 0)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Donner la matrice $M$, puis calculer $P_1$ et $P_2$. Quelle est la probabilité $b_2$ que la navette se trouve en $B$ après deux trajets ?`,
          answer: { type: "numeric", value: 3 / 8 },
          points: 1.75,
          solution: r`En lisant les règles de déplacement, on obtient la matrice de transition
$$ M = \begin{pmatrix} 0 & \dfrac{1}{2} & \dfrac{1}{2} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} & 0 \\[4pt] \dfrac{1}{4} & \dfrac{1}{4} & \dfrac{1}{2} \end{pmatrix}. $$
Chaque ligne a pour somme $1$ : $0 + \frac{1}{2} + \frac{1}{2} = 1$, $\frac{1}{2} + \frac{1}{2} + 0 = 1$ et $\frac{1}{4} + \frac{1}{4} + \frac{1}{2} = 1$.

Comme $P_0 = (1\ \ 0\ \ 0)$, on a $P_1 = P_0 M$, première ligne de $M$ :
$$ P_1 = \left(0\ ;\ \dfrac{1}{2}\ ;\ \dfrac{1}{2}\right). $$
Puis $P_2 = P_1 M = \frac{1}{2} \times (\text{ligne } B) + \frac{1}{2} \times (\text{ligne } C)$ :
$$ P_2 = \dfrac{1}{2}\left(\dfrac{1}{2}\ ;\ \dfrac{1}{2}\ ;\ 0\right) + \dfrac{1}{2}\left(\dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{2}\right) = \left(\dfrac{1}{4} + \dfrac{1}{8}\ ;\ \dfrac{1}{4} + \dfrac{1}{8}\ ;\ 0 + \dfrac{1}{4}\right). $$
Ainsi
$$ P_2 = \left(\dfrac{3}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{1}{4}\right), $$
dont la somme des coefficients vaut $1$. La probabilité que la navette se trouve en $B$ après deux trajets est donc $b_2 = \frac{3}{8}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "État probabiliste"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ de cette chaîne de Markov. Quelle est la valeur exacte de $\pi_B$ ?`,
          answer: { type: "numeric", value: 3 / 7 },
          points: 1.75,
          solution: r`L'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ vérifie $\pi M = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Écrivons les trois équations coordonnée par coordonnée :
$$ \begin{cases} \dfrac{1}{2}\pi_B + \dfrac{1}{4}\pi_C = \pi_A \\[4pt] \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_B + \dfrac{1}{4}\pi_C = \pi_B \\[4pt] \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_C = \pi_C \\[4pt] \pi_A + \pi_B + \pi_C = 1. \end{cases} $$
La troisième équation donne $\frac{1}{2}\pi_A = \frac{1}{2}\pi_C$, donc $\pi_C = \pi_A$. En reportant dans la première équation :
$$ \pi_A = \dfrac{1}{2}\pi_B + \dfrac{1}{4}\pi_A \iff \dfrac{3}{4}\pi_A = \dfrac{1}{2}\pi_B \iff \pi_B = \dfrac{3}{2}\pi_A. $$
La condition de normalisation donne alors
$$ \pi_A + \dfrac{3}{2}\pi_A + \pi_A = \dfrac{7}{2}\pi_A = 1 \iff \pi_A = \dfrac{2}{7}. $$
Ainsi $\pi_A = \pi_C = \frac{2}{7}$ et $\pi_B = \frac{3}{2} \times \frac{2}{7} = \frac{3}{7}$. L'état stable est donc
$$ \pi = \left(\dfrac{2}{7}\ ;\ \dfrac{3}{7}\ ;\ \dfrac{2}{7}\right). $$
Vérification de la deuxième coordonnée : $\frac{1}{2} \times \frac{2}{7} + \frac{1}{2} \times \frac{3}{7} + \frac{1}{4} \times \frac{2}{7} = \frac{1}{7} + \frac{3}{14} + \frac{1}{14} = \frac{2 + 3 + 1}{14} = \frac{6}{14} = \frac{3}{7} = \pi_B$. En particulier, $\pi_B = \frac{3}{7}$.`,
          skills: ["Chaînes de Markov", "État stable", "Système linéaire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [2] },
          options: [
            r`La matrice $M$ est doublement stochastique : la somme de chaque colonne vaut $1$.`,
            r`L'état stable de la chaîne est la distribution uniforme $\left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right)$.`,
            r`Si la navette part de $A$, elle a autant de chances d'être en $A$ qu'en $B$ après deux trajets.`,
            r`La chaîne n'admet pas d'état stable car $M$ n'est pas symétrique.`,
          ],
          points: 1.5,
          solution: r`**Affirmation 1 (fausse).** Calculons la somme des coefficients de chaque colonne de $M$ :
- colonne $A$ : $0 + \frac{1}{2} + \frac{1}{4} = \frac{3}{4} \neq 1$ ;
- colonne $B$ : $\frac{1}{2} + \frac{1}{2} + \frac{1}{4} = \frac{5}{4} \neq 1$ ;
- colonne $C$ : $\frac{1}{2} + 0 + \frac{1}{2} = 1$.

La matrice $M$ n'est donc pas doublement stochastique.

**Affirmation 2 (fausse).** L'état stable trouvé à la question 2 est $\left(\frac{2}{7}\ ;\ \frac{3}{7}\ ;\ \frac{2}{7}\right)$, qui n'est pas la distribution uniforme. On peut le voir directement : la transformée de la distribution uniforme par $M$ a pour première coordonnée $\frac{1}{3}\left(0 + \frac{1}{2} + \frac{1}{4}\right) = \frac{1}{4} \neq \frac{1}{3}$.

**Affirmation 3 (vraie).** D'après la question 1, $P_2 = \left(\frac{3}{8}\ ;\ \frac{3}{8}\ ;\ \frac{1}{4}\right)$. Les probabilités d'être en $A$ et en $B$ après deux trajets valent toutes deux $\frac{3}{8}$ : elles sont égales.

**Affirmation 4 (fausse).** La symétrie de $M$ n'est pas nécessaire à l'existence d'un état stable : la question 2 en a exhibé un pour la matrice $M$, qui n'est pas symétrique (par exemple $M_{1,2} = \frac{1}{2}$ tandis que $M_{2,1} = \frac{1}{2}$, mais $M_{1,3} = \frac{1}{2}$ tandis que $M_{3,1} = \frac{1}{4}$).

La seule affirmation vraie est donc la troisième.`,
          skills: ["Chaînes de Markov", "Matrice stochastique", "État stable", "Distribution uniforme"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Une chaîne à trois états dépendant d'un paramètre",
      statement: r`Soit $p$ un nombre réel fixé tel que $0 < p < 1$. Un mobile se déplace sur les trois sommets $A$, $B$ et $C$ d'un triangle selon les règles suivantes :
- depuis $A$, il va en $B$ avec la probabilité $p$ et en $C$ avec la probabilité $1 - p$ ;
- depuis $B$, il va en $A$ avec la probabilité $\dfrac{1}{2}$ et en $C$ avec la probabilité $\dfrac{1}{2}$ ;
- depuis $C$, il va en $A$ avec la probabilité $\dfrac{1}{2}$ et en $B$ avec la probabilité $\dfrac{1}{2}$.

On note $T_p$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$. On admet que, pour tout $p \in ]0\,;\,1[$, cette chaîne possède un unique état stable $\pi(p) = \bigl(\pi_A(p)\ ;\ \pi_B(p)\ ;\ \pi_C(p)\bigr)$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Écrire la matrice $T_p$. Pour $p = \dfrac{1}{4}$, déterminer l'état stable $\pi\left(\dfrac{1}{4}\right)$ et donner la valeur exacte de $\pi_B\left(\dfrac{1}{4}\right)$.`,
          answer: { type: "numeric", value: 5 / 18 },
          points: 1.75,
          solution: r`En lisant les règles de déplacement, on obtient
$$ T_p = \begin{pmatrix} 0 & p & 1 - p \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} & 0 \end{pmatrix}. $$
Chaque ligne somme à $1$. Pour $p = \frac{1}{4}$, la matrice vaut
$$ T_{1/4} = \begin{pmatrix} 0 & \dfrac{1}{4} & \dfrac{3}{4} \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} & 0 \end{pmatrix}. $$
Cherchons l'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ vérifiant $\pi T_{1/4} = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. La première équation donne
$$ \dfrac{1}{2}\pi_B + \dfrac{1}{2}\pi_C = \pi_A. $$
Comme $\pi_B + \pi_C = 1 - \pi_A$, cela s'écrit $\frac{1}{2}(1 - \pi_A) = \pi_A$, soit $1 - \pi_A = 2\pi_A$, donc $3\pi_A = 1$ et $\pi_A = \frac{1}{3}$. Alors $\pi_B + \pi_C = \frac{2}{3}$. La deuxième équation donne
$$ \dfrac{1}{4}\pi_A + \dfrac{1}{2}\pi_C = \pi_B \implies \dfrac{1}{12} + \dfrac{1}{2}\pi_C = \pi_B. $$
En remplaçant $\pi_C = \frac{2}{3} - \pi_B$, on obtient $\frac{1}{12} + \frac{1}{3} - \frac{1}{2}\pi_B = \pi_B$, soit $\frac{5}{12} = \frac{3}{2}\pi_B$, d'où $\pi_B = \frac{5}{12} \times \frac{2}{3} = \frac{5}{18}$. Enfin $\pi_C = \frac{2}{3} - \frac{5}{18} = \frac{12}{18} - \frac{5}{18} = \frac{7}{18}$. L'état stable est donc
$$ \pi\left(\dfrac{1}{4}\right) = \left(\dfrac{1}{3}\ ;\ \dfrac{5}{18}\ ;\ \dfrac{7}{18}\right), $$
et $\pi_B\left(\frac{1}{4}\right) = \frac{5}{18}$. Vérification : $\frac{1}{3} + \frac{5}{18} + \frac{7}{18} = \frac{6 + 5 + 7}{18} = 1$, et la troisième équation $\frac{3}{4} \times \frac{1}{3} + \frac{1}{2} \times \frac{5}{18} = \frac{1}{4} + \frac{5}{36} = \frac{14}{36} = \frac{7}{18} = \pi_C$ est bien satisfaite.`,
          skills: ["Chaînes de Markov", "État stable", "Système linéaire"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer, pour tout $p \in ]0\,;\,1[$, l'état stable $\pi(p)$ en fonction de $p$. Exprimer $\pi_B(p)$ en fonction de $p$.`,
          answer: { type: "expression", expected: "2*(p+1)/9", variable: "p" },
          points: 2,
          solution: r`Cherchons $\pi(p) = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ tel que $\pi T_p = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Les équations coordonnée par coordonnée sont :
$$ \begin{cases} \dfrac{1}{2}\pi_B + \dfrac{1}{2}\pi_C = \pi_A \\[4pt] p\,\pi_A + \dfrac{1}{2}\pi_C = \pi_B \\[4pt] (1 - p)\pi_A + \dfrac{1}{2}\pi_B = \pi_C \\[4pt] \pi_A + \pi_B + \pi_C = 1. \end{cases} $$
La première équation s'écrit $\pi_A = \frac{1}{2}(\pi_B + \pi_C)$. Comme $\pi_B + \pi_C = 1 - \pi_A$, on obtient $\pi_A = \frac{1}{2}(1 - \pi_A)$, donc $3\pi_A = 1$ et
$$ \pi_A = \dfrac{1}{3}, $$
valeur indépendante de $p$. On a donc $\pi_B + \pi_C = \frac{2}{3}$. La deuxième équation donne $\pi_B = \frac{p}{3} + \frac{1}{2}\pi_C$. En reportant $\pi_C = \frac{2}{3} - \pi_B$ :
$$ \pi_B = \dfrac{p}{3} + \dfrac{1}{2}\left(\dfrac{2}{3} - \pi_B\right) = \dfrac{p}{3} + \dfrac{1}{3} - \dfrac{1}{2}\pi_B, $$
d'où $\frac{3}{2}\pi_B = \frac{p + 1}{3}$, soit
$$ \pi_B = \dfrac{2(p + 1)}{9}. $$
Enfin
$$ \pi_C = \dfrac{2}{3} - \dfrac{2(p + 1)}{9} = \dfrac{6 - 2p - 2}{9} = \dfrac{2(2 - p)}{9}. $$
Vérifions la troisième équation :
$$ (1 - p)\pi_A + \dfrac{1}{2}\pi_B = \dfrac{1 - p}{3} + \dfrac{p + 1}{9} = \dfrac{3 - 3p + p + 1}{9} = \dfrac{4 - 2p}{9} = \dfrac{2(2 - p)}{9} = \pi_C. $$
Ainsi, pour tout $p \in ]0\,;\,1[$,
$$ \pi(p) = \left(\dfrac{1}{3}\ ;\ \dfrac{2(p + 1)}{9}\ ;\ \dfrac{2(2 - p)}{9}\right). $$
Pour $p = \frac{1}{4}$, on retrouve bien $\pi_B = \frac{2 \times 5/4}{9} = \frac{5}{18}$. L'expression demandée est $\pi_B(p) = \frac{2(p+1)}{9}$.`,
          skills: ["Chaînes de Markov", "État stable", "Expression littérale", "Paramètre"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les cinq affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`Pour tout $p \in ]0\,;\,1[$, la composante $\pi_A(p)$ de l'état stable vaut $\dfrac{1}{3}$.`,
            r`La fonction $p \mapsto \pi_B(p)$ est décroissante sur $]0\,;\,1[$.`,
            r`Pour $p = \dfrac{1}{4}$, l'état stable est $\left(\dfrac{1}{3}\ ;\ \dfrac{7}{18}\ ;\ \dfrac{5}{18}\right)$.`,
            r`Pour $p = \dfrac{1}{2}$, l'état stable n'est pas la distribution uniforme.`,
            r`Lorsque $p$ tend vers $1$, $\pi_B(p)$ tend vers $\dfrac{1}{2}$.`,
          ],
          points: 1.5,
          solution: r`D'après la question 5, $\pi(p) = \left(\frac{1}{3}\ ;\ \frac{2(p + 1)}{9}\ ;\ \frac{2(2 - p)}{9}\right)$ pour tout $p \in ]0\,;\,1[$.

**Affirmation 1 (vraie).** La résolution a montré que $\pi_A = \frac{1}{3}$ quelle que soit la valeur de $p$. En effet, la première équation $\pi_A = \frac{1}{2}(\pi_B + \pi_C) = \frac{1}{2}(1 - \pi_A)$ ne fait pas intervenir $p$.

**Affirmation 2 (fausse).** $\pi_B(p) = \frac{2(p+1)}{9} = \frac{2}{9}p + \frac{2}{9}$ est une fonction affine de coefficient directeur $\frac{2}{9} > 0$ : elle est strictement croissante sur $]0\,;\,1[$.

**Affirmation 3 (fausse).** Pour $p = \frac{1}{4}$, la question 4 donne $\pi_B = \frac{5}{18}$ et $\pi_C = \frac{7}{18}$. La proposition intervertit les deux dernières composantes.

**Affirmation 4 (fausse).** Pour $p = \frac{1}{2}$,
$$ \pi\left(\dfrac{1}{2}\right) = \left(\dfrac{1}{3}\ ;\ \dfrac{2 \times 3/2}{9}\ ;\ \dfrac{2 \times 3/2}{9}\right) = \left(\dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right), $$
qui est bien la distribution uniforme. D'ailleurs, pour $p = \frac{1}{2}$, la matrice $T_{1/2}$ est symétrique à diagonale nulle, donc doublement stochastique, et la distribution uniforme est stable.

**Affirmation 5 (fausse).** $\pi_B(p) = \frac{2(p+1)}{9} \xrightarrow[p \to 1]{} \frac{2 \times 2}{9} = \frac{4}{9}$, et non $\frac{1}{2}$. De même, $\pi_C(p) \to \frac{2}{9}$.

La seule affirmation vraie est donc la première.`,
          skills: ["Chaînes de Markov", "État stable", "Paramètre", "Variations"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Marche aléatoire sur un graphe non régulier",
      statement: r`On considère le graphe non orienté formé d'un triangle $ABC$ et d'un sommet $D$ relié uniquement à $A$ : les arêtes sont $AB$, $AC$, $BC$ et $AD$. Un marcheur se déplace sur les sommets de ce graphe de la façon suivante : depuis le sommet où il se trouve, il choisit au hasard, de façon équiprobable, l'un des voisins de ce sommet, et s'y rend.

Pour tout entier naturel $n$, on note $X_n$ le sommet occupé après $n$ étapes et $P_n$ la loi de $X_n$, matrice ligne à quatre composantes rangées dans l'ordre $A$, $B$, $C$, $D$. On note $T$ la matrice de transition de cette chaîne de Markov.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Écrire la matrice $T$. Le marcheur part de $B$ : calculer $P_1$, $P_2$ et $P_3$, puis donner la probabilité qu'il se trouve en $A$ après trois étapes.`,
          answer: { type: "numeric", value: 11 / 24 },
          points: 1.5,
          solution: r`Les degrés des sommets sont $\deg(A) = 3$ (voisins $B$, $C$, $D$), $\deg(B) = 2$ (voisins $A$, $C$), $\deg(C) = 2$ (voisins $A$, $B$) et $\deg(D) = 1$ (voisin $A$). Depuis chaque sommet, on choisit uniformément l'un de ses voisins, donc
$$ T = \begin{pmatrix} 0 & \dfrac{1}{3} & \dfrac{1}{3} & \dfrac{1}{3} \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} & 0 \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} & 0 & 0 \\[4pt] 1 & 0 & 0 & 0 \end{pmatrix}. $$
Chaque ligne somme à $1$.

Partant de $B$, $P_0 = (0\ \ 1\ \ 0\ \ 0)$, donc $P_1$ est la deuxième ligne de $T$ :
$$ P_1 = \left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\ ;\ 0\right). $$
Ensuite $P_2 = \frac{1}{2} \times (\text{ligne } A) + \frac{1}{2} \times (\text{ligne } C)$ :
$$ P_2 = \dfrac{1}{2}\left(0\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\ ;\ \dfrac{1}{3}\right) + \dfrac{1}{2}\left(\dfrac{1}{2}\ ;\ \dfrac{1}{2}\ ;\ 0\ ;\ 0\right) = \left(\dfrac{1}{4}\ ;\ \dfrac{5}{12}\ ;\ \dfrac{1}{6}\ ;\ \dfrac{1}{6}\right). $$
Enfin $P_3 = \frac{1}{4} \times (\text{ligne } A) + \frac{5}{12} \times (\text{ligne } B) + \frac{1}{6} \times (\text{ligne } C) + \frac{1}{6} \times (\text{ligne } D)$. Coordonnée par coordonnée :
$$ a_3 = \dfrac{1}{4} \times 0 + \dfrac{5}{12} \times \dfrac{1}{2} + \dfrac{1}{6} \times \dfrac{1}{2} + \dfrac{1}{6} \times 1 = \dfrac{5}{24} + \dfrac{2}{24} + \dfrac{4}{24} = \dfrac{11}{24}, $$
$$ b_3 = \dfrac{1}{4} \times \dfrac{1}{3} + \dfrac{5}{12} \times 0 + \dfrac{1}{6} \times \dfrac{1}{2} + 0 = \dfrac{1}{12} + \dfrac{1}{12} = \dfrac{1}{6}, $$
$$ c_3 = \dfrac{1}{4} \times \dfrac{1}{3} + \dfrac{5}{12} \times \dfrac{1}{2} + 0 + 0 = \dfrac{1}{12} + \dfrac{5}{24} = \dfrac{7}{24}, $$
$$ d_3 = \dfrac{1}{4} \times \dfrac{1}{3} + 0 + 0 + 0 = \dfrac{1}{12}. $$
Ainsi
$$ P_3 = \left(\dfrac{11}{24}\ ;\ \dfrac{1}{6}\ ;\ \dfrac{7}{24}\ ;\ \dfrac{1}{12}\right), $$
dont la somme vaut $\frac{11 + 4 + 7 + 2}{24} = 1$. La probabilité que le marcheur soit en $A$ après trois étapes est donc $\frac{11}{24}$.`,
          skills: ["Marche aléatoire", "Matrice de transition", "Graphe", "État probabiliste"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Déterminer l'état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C\ ;\ \pi_D)$ de cette marche aléatoire. Quelle est la valeur de $\pi_A$ ?`,
          answer: { type: "numeric", value: 3 / 8 },
          points: 1.75,
          solution: r`Cherchons $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C\ ;\ \pi_D)$ tel que $\pi T = \pi$ et $\pi_A + \pi_B + \pi_C + \pi_D = 1$. Écrivons les équations coordonnée par coordonnée :
$$ \begin{cases} \dfrac{1}{2}\pi_B + \dfrac{1}{2}\pi_C + \pi_D = \pi_A \\[4pt] \dfrac{1}{3}\pi_A + \dfrac{1}{2}\pi_C = \pi_B \\[4pt] \dfrac{1}{3}\pi_A + \dfrac{1}{2}\pi_B = \pi_C \\[4pt] \dfrac{1}{3}\pi_A = \pi_D. \end{cases} $$
La quatrième équation donne $\pi_D = \frac{1}{3}\pi_A$. En soustrayant les troisième et deuxième équations, on obtient
$$ \pi_C - \pi_B = \dfrac{1}{2}\pi_B - \dfrac{1}{2}\pi_C \iff \dfrac{3}{2}(\pi_C - \pi_B) = 0 \iff \pi_B = \pi_C. $$
Notons $x = \pi_B = \pi_C$. La deuxième équation donne $x = \frac{1}{3}\pi_A + \frac{1}{2}x$, donc $\frac{1}{2}x = \frac{1}{3}\pi_A$ et $x = \frac{2}{3}\pi_A$. Ainsi $\pi_B = \pi_C = \frac{2}{3}\pi_A$ et $\pi_D = \frac{1}{3}\pi_A$. La normalisation donne alors
$$ \pi_A + \dfrac{2}{3}\pi_A + \dfrac{2}{3}\pi_A + \dfrac{1}{3}\pi_A = \dfrac{8}{3}\pi_A = 1 \iff \pi_A = \dfrac{3}{8}. $$
On en déduit $\pi_B = \pi_C = \frac{2}{3} \times \frac{3}{8} = \frac{1}{4}$ et $\pi_D = \frac{1}{3} \times \frac{3}{8} = \frac{1}{8}$. L'état stable est donc
$$ \pi = \left(\dfrac{3}{8}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{8}\right). $$
Vérification de la première équation : $\frac{1}{2} \times \frac{1}{4} + \frac{1}{2} \times \frac{1}{4} + \frac{1}{8} = \frac{1}{8} + \frac{1}{8} + \frac{1}{8} = \frac{3}{8} = \pi_A$.

**Interprétation.** Ce résultat illustre la formule de la marche aléatoire simple sur un graphe non orienté : la probabilité stationnaire d'un sommet est proportionnelle à son degré, $\pi_i = \frac{\deg(i)}{\sum_k \deg(k)}$. Ici $\deg(A) = 3$, $\deg(B) = \deg(C) = 2$, $\deg(D) = 1$, la somme des degrés vaut $8 = 2 \times 4$ (quatre arêtes), et l'on retrouve bien $\pi = \left(\frac{3}{8}\ ;\ \frac{2}{8}\ ;\ \frac{2}{8}\ ;\ \frac{1}{8}\right)$. En particulier, $\pi_A = \frac{3}{8}$.`,
          skills: ["Marche aléatoire", "État stable", "Graphe", "Degrés"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les cinq affirmations suivantes, quelles sont celles qui sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 2] },
          options: [
            r`L'état stable de la marche est $\left(\dfrac{3}{8}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{8}\right)$.`,
            r`Si le marcheur part de $B$, il a pour probabilité $\dfrac{11}{24}$ de se trouver en $A$ après trois étapes.`,
            r`Dans l'état stable, la probabilité d'un sommet est proportionnelle à son degré.`,
            r`La matrice de transition $T$ est symétrique.`,
            r`La marche aléatoire est périodique de période $2$.`,
          ],
          points: 2,
          solution: r`**Affirmation 1 (vraie).** C'est le résultat de la question 8 : $\pi = \left(\frac{3}{8}\ ;\ \frac{1}{4}\ ;\ \frac{1}{4}\ ;\ \frac{1}{8}\right)$ vérifie $\pi T = \pi$ et la somme de ses coefficients vaut $1$.

**Affirmation 2 (vraie).** La question 7 a donné $P_3 = \left(\frac{11}{24}\ ;\ \frac{1}{6}\ ;\ \frac{7}{24}\ ;\ \frac{1}{12}\right)$ partant de $B$, donc la probabilité d'être en $A$ après trois étapes est $\frac{11}{24}$.

**Affirmation 3 (vraie).** Les degrés sont $3, 2, 2, 1$ et l'état stable est proportionnel à ces degrés : $\left(\frac{3}{8}\ ;\ \frac{2}{8}\ ;\ \frac{2}{8}\ ;\ \frac{1}{8}\right)$. On peut le vérifier de façon générale : si $\pi_i = \frac{\deg(i)}{2|E|}$ et si $a_{ij} = \frac{1}{\deg(i)}$ lorsque $i$ et $j$ sont voisins, alors
$$ (\pi T)_j = \sum_{i \sim j} \dfrac{\deg(i)}{2|E|} \times \dfrac{1}{\deg(i)} = \sum_{i \sim j} \dfrac{1}{2|E|} = \dfrac{\deg(j)}{2|E|} = \pi_j, $$
car le sommet $j$ possède exactement $\deg(j)$ voisins.

**Affirmation 4 (fausse).** $T$ n'est pas symétrique : par exemple le coefficient $(A,B)$ vaut $\frac{1}{3}$ (trois voisins pour $A$) tandis que le coefficient $(B,A)$ vaut $\frac{1}{2}$ (deux voisins pour $B$).

**Affirmation 5 (fausse).** La marche n'est pas périodique de période $2$. En effet, le graphe contient un triangle $A$-$B$-$C$-$A$ : partant de $A$, le marcheur peut revenir en $A$ en $3$ étapes ($A \to B \to C \to A$ ou $A \to C \to B \to A$), mais aussi en $2$ étapes ($A \to B \to A$, $A \to C \to A$ ou $A \to D \to A$). Les temps de retour en $A$ ont donc pour pgcd $1$ (ils admettent $2$ et $3$), et la marche est apériodique. C'est cohérent avec l'existence d'un unique état stable vers lequel la distribution converge.

Les affirmations vraies sont donc les affirmations 1, 2 et 3.`,
          skills: ["Marche aléatoire", "État stable", "Graphe", "Aperiodicité", "Degrés"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Deux comportements limites : états stables multiples et chaîne périodique",
      statement: r`**Partie I.** Un livre circule entre trois lieux : $A$ (chez un premier lecteur), $B$ (chez un second lecteur) et $C$ (à la bibliothèque). Chaque semaine :
- si le livre est en $A$, il reste en $A$ avec la probabilité $\dfrac{1}{2}$ et passe en $B$ avec la probabilité $\dfrac{1}{2}$ ;
- si le livre est en $B$, il reste en $B$ avec la probabilité $\dfrac{1}{2}$ et revient en $A$ avec la probabilité $\dfrac{1}{2}$ ;
- si le livre est à la bibliothèque $C$, il y reste avec la probabilité $1$.

On note $N$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$.

**Partie II.** On considère maintenant un mobile se déplaçant sur les quatre sommets $A$, $B$, $C$, $D$ d'un carré, disposés dans cet ordre autour du carré. À chaque étape, le mobile rejoint l'un des deux sommets voisins du sien, avec la probabilité $\dfrac{1}{2}$ pour chacun. On note $R$ la matrice de transition de cette marche aléatoire, lignes et colonnes rangées dans l'ordre $A$, $B$, $C$, $D$.`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Partie I. Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La chaîne associée à $N$ possède une infinité d'états stables.`,
            r`La chaîne associée à $N$ possède un unique état stable.`,
            r`La chaîne associée à $N$ ne possède aucun état stable.`,
            r`La distribution $\left(\dfrac{2}{5}\ ;\ \dfrac{1}{5}\ ;\ \dfrac{2}{5}\right)$ est un état stable de cette chaîne.`,
          ],
          points: 1.5,
          solution: r`Écrivons la matrice $N$ :
$$ N = \begin{pmatrix} \dfrac{1}{2} & \dfrac{1}{2} & 0 \\[4pt] \dfrac{1}{2} & \dfrac{1}{2} & 0 \\[4pt] 0 & 0 & 1 \end{pmatrix}. $$
Cherchons un état stable $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C)$ vérifiant $\pi N = \pi$ et $\pi_A + \pi_B + \pi_C = 1$. Les équations sont :
$$ \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_B = \pi_A, \qquad \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_B = \pi_B, \qquad \pi_C = \pi_C. $$
Les deux premières équations donnent la même condition : $\pi_B = \pi_A$. La troisième est automatiquement vérifiée. En posant $\pi_A = \pi_B = t$, la normalisation donne $2t + \pi_C = 1$, soit $\pi_C = 1 - 2t$. Les états stables sont donc exactement les matrices lignes
$$ \pi^{(t)} = (t\ ;\ t\ ;\ 1 - 2t), \qquad t \in \left[0\,;\,\dfrac{1}{2}\right] $$
(la condition $t \in [0\,;\,\frac{1}{2}]$ assurant $\pi_C \geqslant 0$). Il y en a donc une infinité.

**Affirmation 1 (vraie)** et **affirmations 2 et 3 (fausses)** : il n'y a ni unicité ni absence d'état stable. **Affirmation 4 (fausse)** : pour $\left(\frac{2}{5}\ ;\ \frac{1}{5}\ ;\ \frac{2}{5}\right)$, on a $\pi_A \neq \pi_B$ ; en calculant $\pi N$, la première coordonnée vaut $\frac{1}{2} \times \frac{2}{5} + \frac{1}{2} \times \frac{1}{5} = \frac{3}{10} \neq \frac{2}{5}$. Cette distribution n'est pas stable.

La seule affirmation vraie est donc la première.`,
          skills: ["Chaînes de Markov", "État stable", "Système linéaire", "Non-unicité"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Partie I. On a vu que les états stables de la chaîne sont les matrices $\pi^{(t)} = (t\ ;\ t\ ;\ 1 - 2t)$. Quelle est la plus grande valeur possible de $t$ ?`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Un état stable est une distribution de probabilité : ses trois coefficients doivent être dans $[0\,;\,1]$. Les conditions sont donc
$$ t \geqslant 0, \qquad t \geqslant 0, \qquad 1 - 2t \geqslant 0. $$
La dernière inéquation donne $2t \leqslant 1$, soit $t \leqslant \frac{1}{2}$. Réciproquement, pour tout $t \in \left[0\,;\,\frac{1}{2}\right]$, on a bien $t \geqslant 0$, $1 - 2t \geqslant 0$, et la somme $t + t + (1 - 2t) = 1$ : la distribution $\pi^{(t)}$ est bien un état stable, comme le montre le calcul $\pi^{(t)} N = \pi^{(t)}$ (les deux premières coordonnées valent $\frac{1}{2}(t + t) = t$ et la troisième vaut $1 - 2t$).

La plus grande valeur possible de $t$ est donc $t = \frac{1}{2}$, obtenue pour l'état stable $\left(\frac{1}{2}\ ;\ \frac{1}{2}\ ;\ 0\right)$. Interprétation : si le livre est initialement chez l'un des deux lecteurs, il reste indéfiniment chez eux (les états $A$ et $B$ forment une classe fermée) et n'atteint jamais la bibliothèque.`,
          skills: ["Chaînes de Markov", "État stable", "Inégalités", "Interprétation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Partie II. La marche sur le carré part du sommet $A$. Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [0] },
          options: [
            r`La marche possède un unique état stable $\left(\dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{4}\right)$, mais la suite des distributions partant de $A$ ne converge pas.`,
            r`La marche ne possède aucun état stable.`,
            r`La suite des distributions partant de $A$ converge vers $\left(\dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{4}\ ;\ \dfrac{1}{4}\right)$.`,
            r`La suite des distributions partant de $A$ converge vers $\left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\ ;\ 0\right)$.`,
          ],
          points: 1.75,
          solution: r`La matrice de transition de la marche sur le carré $A$-$B$-$C$-$D$-$A$ est
$$ R = \begin{pmatrix} 0 & \dfrac{1}{2} & 0 & \dfrac{1}{2} \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} & 0 \\[4pt] 0 & \dfrac{1}{2} & 0 & \dfrac{1}{2} \\[4pt] \dfrac{1}{2} & 0 & \dfrac{1}{2} & 0 \end{pmatrix}. $$
Elle est symétrique et chaque ligne (comme chaque colonne) a pour somme $1$ : $R$ est doublement stochastique. La distribution uniforme $u = \left(\frac{1}{4}\ ;\ \frac{1}{4}\ ;\ \frac{1}{4}\ ;\ \frac{1}{4}\right)$ vérifie donc $uR = u$ : c'est un état stable.

Montrons que c'est le seul. Soit $\pi = (\pi_A\ ;\ \pi_B\ ;\ \pi_C\ ;\ \pi_D)$ un état stable. Les équations $\pi R = \pi$ donnent :
$$ \pi_A = \dfrac{1}{2}\pi_B + \dfrac{1}{2}\pi_D, \qquad \pi_B = \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_C, \qquad \pi_C = \dfrac{1}{2}\pi_B + \dfrac{1}{2}\pi_D, \qquad \pi_D = \dfrac{1}{2}\pi_A + \dfrac{1}{2}\pi_C. $$
On en déduit immédiatement $\pi_A = \pi_C$ (première et troisième équations) et $\pi_B = \pi_D$ (deuxième et quatrième équations). La deuxième équation devient alors $\pi_B = \frac{1}{2}\pi_A + \frac{1}{2}\pi_A = \pi_A$. Ainsi $\pi_A = \pi_B = \pi_C = \pi_D$, et la normalisation donne $4\pi_A = 1$, soit $\pi_A = \frac{1}{4}$. L'unique état stable est donc bien $u = \left(\frac{1}{4}\ ;\ \frac{1}{4}\ ;\ \frac{1}{4}\ ;\ \frac{1}{4}\right)$.

Cependant, partant de $A$, la distribution initiale est $P_0 = (1\ ;\ 0\ ;\ 0\ ;\ 0)$. Calculons les premières distributions :
$$ P_1 = \left(0\ ;\ \dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\right), \qquad P_2 = \left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\ ;\ 0\right), $$
puis $P_3 = P_2 R = P_1$ et $P_4 = P_2$. En effet, à chaque étape, le mobile change de couleur si l'on colorie $A$ et $C$ en rouge et $B$ et $D$ en bleu : il alterne donc entre les deux paires de sommets. Plus précisément, pour tout $n \geqslant 1$,
$$ P_{2n} = \left(\dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\ ;\ 0\right), \qquad P_{2n+1} = \left(0\ ;\ \dfrac{1}{2}\ ;\ 0\ ;\ \dfrac{1}{2}\right). $$
Les suites extraites paires et impaires convergent vers deux limites différentes : la suite $(P_n)$ ne converge pas (elle est périodique de période $2$), et ne converge donc pas vers l'état stable $u$ ni vers $\left(\frac{1}{2}\ ;\ 0\ ;\ \frac{1}{2}\ ;\ 0\right)$ (cette dernière valeur n'est d'ailleurs pas un état stable : elle ne vérifie pas $\pi R = \pi$).

Ainsi, l'existence d'un unique état stable n'entraîne pas la convergence de toutes les distributions vers celui-ci : c'est la première affirmation qui est vraie. Les affirmations 2, 3 et 4 sont fausses.`,
          skills: ["Marche aléatoire", "État stable", "Convergence", "Chaîne périodique", "Matrice doublement stochastique"],
        },
      ],
    },
  ],
};

export default exam;
