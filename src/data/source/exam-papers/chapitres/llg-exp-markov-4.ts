import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires n°4.
 * Trois exercices : réinvestissement du chapitre Matrices et suites (diagonalisation
 * et puissances de la matrice de transition), chaîne des urnes (répartition de trois
 * boules entre deux urnes, état stable et périodicité), problème de synthèse sur les
 * parts de marché de deux plateformes (suite arithmético-géométrique, seuil).
 */
const exam: Exam = {
  id: "llg-exp-markov-4",
  levelId: "expertes",
  chapterId: "exp-markov",
  title: "Devoir type LLG / Henry-IV — Chaînes de Markov et marches aléatoires (Expertes) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : puissances d'une matrice de transition et réinvestissement des matrices, urnes et périodicité, problème de synthèse sur l'évolution de parts de marché. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Chaînes de Markov", "Matrices", "État stable", "Problème de synthèse"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : puissances d'une matrice de transition",
      statement: r`On considère la matrice
$$ M = \begin{pmatrix} \dfrac{4}{5} & \dfrac{1}{5} \\[4pt] \dfrac{3}{5} & \dfrac{2}{5} \end{pmatrix}, \qquad \text{ainsi que} \qquad P = \begin{pmatrix} 1 & 1 \\ 1 & -3 \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 \\ 0 & \dfrac{1}{5} \end{pmatrix}, \qquad I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
La matrice $M$ est la matrice de transition d'une chaîne de Markov à deux états, numérotés $1$ et $2$. Pour tout entier naturel $n$, on note $M^n$ la puissance $n$-ième de $M$ (avec $M^0 = I$) et $m_{1,1}^{(n)}$ le coefficient situé sur la première ligne et la première colonne de $M^n$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $M^2$ et vérifier que $M^2 = \dfrac{6}{5}M - \dfrac{1}{5}I$. Quelle est la valeur exacte du coefficient $m_{1,1}^{(2)}$ ?`,
          answer: { type: "numeric", value: 19 / 25 },
          points: 1.25,
          solution: r`Calculons le produit $M^2 = M \times M$ :
$$ M^2 = \begin{pmatrix} \dfrac{4}{5} & \dfrac{1}{5} \\[4pt] \dfrac{3}{5} & \dfrac{2}{5} \end{pmatrix}\begin{pmatrix} \dfrac{4}{5} & \dfrac{1}{5} \\[4pt] \dfrac{3}{5} & \dfrac{2}{5} \end{pmatrix} = \begin{pmatrix} \dfrac{16}{25} + \dfrac{3}{25} & \dfrac{4}{25} + \dfrac{2}{25} \\[4pt] \dfrac{12}{25} + \dfrac{6}{25} & \dfrac{3}{25} + \dfrac{4}{25} \end{pmatrix} = \begin{pmatrix} \dfrac{19}{25} & \dfrac{6}{25} \\[4pt] \dfrac{18}{25} & \dfrac{7}{25} \end{pmatrix}. $$
Par ailleurs,
$$ \dfrac{6}{5}M - \dfrac{1}{5}I = \begin{pmatrix} \dfrac{24}{25} & \dfrac{6}{25} \\[4pt] \dfrac{18}{25} & \dfrac{12}{25} \end{pmatrix} - \begin{pmatrix} \dfrac{5}{25} & 0 \\[4pt] 0 & \dfrac{5}{25} \end{pmatrix} = \begin{pmatrix} \dfrac{19}{25} & \dfrac{6}{25} \\[4pt] \dfrac{18}{25} & \dfrac{7}{25} \end{pmatrix}. $$
On a donc bien $M^2 = \frac{6}{5}M - \frac{1}{5}I$. En particulier, le coefficient $(1,1)$ de $M^2$ vaut $m_{1,1}^{(2)} = \frac{19}{25} = 0{,}76$.`,
          skills: ["Matrices", "Produit matriciel", "Puissance de matrice"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que $P$ est inversible, calculer $P^{-1}$, puis vérifier que $M = PDP^{-1}$. Quelle est la valeur du coefficient $(1,1)$ de $P^{-1}$ ?`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 1.25,
          solution: r`Pour une matrice $2 \times 2$ de la forme $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, le déterminant vaut $ad - bc$. Ici
$$ \det(P) = 1 \times (-3) - 1 \times 1 = -4 \neq 0, $$
donc $P$ est inversible, et
$$ P^{-1} = \dfrac{1}{-4}\begin{pmatrix} -3 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} \dfrac{3}{4} & \dfrac{1}{4} \\[4pt] \dfrac{1}{4} & -\dfrac{1}{4} \end{pmatrix}. $$
Vérifions par exemple $P P^{-1} = I$ :
$$ P P^{-1} = \begin{pmatrix} 1 & 1 \\ 1 & -3 \end{pmatrix}\begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{4} & -\frac{1}{4} \end{pmatrix} = \begin{pmatrix} \frac{3}{4} + \frac{1}{4} & \frac{1}{4} - \frac{1}{4} \\ \frac{3}{4} - \frac{3}{4} & \frac{1}{4} + \frac{3}{4} \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}. $$
Calculons maintenant $PDP^{-1}$. D'abord
$$ PD = \begin{pmatrix} 1 & 1 \\ 1 & -3 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{5} \end{pmatrix} = \begin{pmatrix} 1 & \frac{1}{5} \\ 1 & -\frac{3}{5} \end{pmatrix}, $$
puis
$$ PDP^{-1} = \begin{pmatrix} 1 & \frac{1}{5} \\ 1 & -\frac{3}{5} \end{pmatrix}\begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{4} & -\frac{1}{4} \end{pmatrix} = \begin{pmatrix} \frac{3}{4} + \frac{1}{20} & \frac{1}{4} - \frac{1}{20} \\ \frac{3}{4} - \frac{3}{20} & \frac{1}{4} + \frac{3}{20} \end{pmatrix} = \begin{pmatrix} \frac{4}{5} & \frac{1}{5} \\ \frac{3}{5} & \frac{2}{5} \end{pmatrix} = M. $$
Ainsi $M = PDP^{-1}$, et le coefficient $(1,1)$ de $P^{-1}$ vaut $\frac{3}{4} = 0{,}75$.`,
          skills: ["Matrices", "Inverse", "Déterminant", "Réinvestissement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que, pour tout entier naturel $n$, $M^n = PD^nP^{-1}$, puis exprimer le coefficient $m_{1,1}^{(n)}$ en fonction de $n$.`,
          answer: { type: "expression", expected: "(3+(1/5)^n)/4", variable: "n" },
          points: 2.25,
          solution: r`Procédons par récurrence sur $n$. Pour $n = 0$, $PD^0P^{-1} = PIP^{-1} = PP^{-1} = I = M^0$ (car $D^0 = I$). Supposons que $M^n = PD^nP^{-1}$ pour un certain entier naturel $n$. Alors
$$ M^{n+1} = M^n M = PD^nP^{-1} \cdot PDP^{-1} = PD^n\,(P^{-1}P)\,DP^{-1} = PD^nDP^{-1} = PD^{n+1}P^{-1}, $$
car $P^{-1}P = I$ et $D^nD = D^{n+1}$. La propriété est donc vraie pour tout entier naturel $n$.

Comme $D = \operatorname{diag}\left(1\ ;\ \frac{1}{5}\right)$, on a $D^n = \begin{pmatrix} 1 & 0 \\ 0 & (1/5)^n \end{pmatrix}$. Par conséquent,
$$ M^n = PD^nP^{-1} = \begin{pmatrix} 1 & (1/5)^n \\ 1 & -3(1/5)^n \end{pmatrix}\begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{4} & -\frac{1}{4} \end{pmatrix}. $$
Le coefficient $(1,1)$ de $M^n$ est le produit de la première ligne de $PD^n$ par la première colonne de $P^{-1}$ :
$$ m_{1,1}^{(n)} = 1 \times \dfrac{3}{4} + \left(\dfrac{1}{5}\right)^n \times \dfrac{1}{4} = \dfrac{3 + (1/5)^n}{4}. $$
On peut vérifier $n = 0$ : $\frac{3+1}{4} = 1$ ; $n = 1$ : $\frac{3 + 1/5}{4} = \frac{16/5}{4} = \frac{4}{5}$ ; $n = 2$ : $\frac{3 + 1/25}{4} = \frac{76}{100} = \frac{19}{25}$, ce qui correspond bien à la question 1. L'expression demandée est donc $m_{1,1}^{(n)} = \frac{3 + (1/5)^n}{4}$.`,
          skills: ["Matrices", "Récurrence", "Puissances", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère la chaîne de Markov de matrice de transition $M$, de distribution initiale $P_0 = \left(\dfrac{2}{3}\ ;\ \dfrac{1}{3}\right)$. Exprimer la probabilité $p_n$ d'être dans l'état $1$ après $n$ étapes en fonction de $n$, puis déterminer $\lim\limits_{n \to +\infty} p_n$.`,
          answer: { type: "numeric", value: 3 / 4 },
          points: 1.75,
          solution: r`On a $P_n = P_0 M^n = \frac{2}{3} \times (\text{première ligne de } M^n) + \frac{1}{3} \times (\text{deuxième ligne de } M^n)$. La probabilité d'être dans l'état $1$ est donc
$$ p_n = \dfrac{2}{3}\,m_{1,1}^{(n)} + \dfrac{1}{3}\,m_{2,1}^{(n)}. $$
D'après la question 3, $m_{1,1}^{(n)} = \frac{3 + (1/5)^n}{4}$. Calculons de même $m_{2,1}^{(n)}$ : c'est le produit de la deuxième ligne de $PD^n$, qui vaut $\left(1\ ;\ -3(1/5)^n\right)$, par la première colonne de $P^{-1}$ :
$$ m_{2,1}^{(n)} = 1 \times \dfrac{3}{4} - 3\left(\dfrac{1}{5}\right)^n \times \dfrac{1}{4} = \dfrac{3\left(1 - (1/5)^n\right)}{4}. $$
Ainsi
$$ p_n = \dfrac{2}{3} \times \dfrac{3 + (1/5)^n}{4} + \dfrac{1}{3} \times \dfrac{3 - 3(1/5)^n}{4} = \dfrac{2\left(3 + (1/5)^n\right) + 3\left(1 - (1/5)^n\right)}{12}. $$
En développant le numérateur :
$$ p_n = \dfrac{6 + 2(1/5)^n + 3 - 3(1/5)^n}{12} = \dfrac{9 - (1/5)^n}{12} = \dfrac{3}{4} - \dfrac{1}{12}\left(\dfrac{1}{5}\right)^n. $$
Comme $0 < \frac{1}{5} < 1$, on a $\left(\frac{1}{5}\right)^n \xrightarrow[n \to +\infty]{} 0$, donc
$$ \lim_{n \to +\infty} p_n = \dfrac{3}{4}. $$
On retrouve ainsi l'état stable $\left(\frac{3}{4}\ ;\ \frac{1}{4}\right)$ de la chaîne : en effet, $\left(\frac{3}{4}\ ;\ \frac{1}{4}\right)M = \left(\frac{3}{4} \times \frac{4}{5} + \frac{1}{4} \times \frac{3}{5}\ ;\ \frac{3}{4} \times \frac{1}{5} + \frac{1}{4} \times \frac{2}{5}\right) = \left(\frac{3}{4}\ ;\ \frac{1}{4}\right)$. La limite demandée est $\frac{3}{4}$.`,
          skills: ["Chaînes de Markov", "Puissances de matrice", "Limite", "État stable"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Les urnes : répartition de trois boules",
      statement: r`Trois boules numérotées $1$, $2$ et $3$ sont réparties entre deux urnes $U$ et $V$. À chaque étape, on tire au hasard une des trois boules (chacune a la probabilité $\dfrac{1}{3}$ d'être tirée) et on la change d'urne : si elle était dans $U$, on la place dans $V$, et réciproquement.

Pour tout entier naturel $n$, on note $X_n$ le nombre de boules contenues dans l'urne $U$ après $n$ étapes ; ainsi $X_n \in \{0\,;\,1\,;\,2\,;\,3\}$. On note $P_n$ la loi de $X_n$, matrice ligne à quatre composantes rangées dans l'ordre $0, 1, 2, 3$, et $T$ la matrice de transition de cette chaîne de Markov. À l'instant $0$, l'urne $U$ contient exactement deux boules, donc $P_0 = (0\ \ 0\ \ 1\ \ 0)$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Écrire la matrice $T$, puis calculer $P_1$ et $P_2$. Quelle est la probabilité $p_2(0)$ que l'urne $U$ soit vide après deux étapes ?`,
          answer: { type: "numeric", value: 2 / 9 },
          points: 1.75,
          solution: r`Si l'urne $U$ contient $k$ boules (avec $k \in \{0,1,2,3\}$), une boule tirée appartient à $U$ avec la probabilité $\frac{k}{3}$, auquel cas $X$ diminue de $1$ ; elle appartient à $V$ avec la probabilité $\frac{3-k}{3}$, auquel cas $X$ augmente de $1$. La matrice de transition est donc
$$ T = \begin{pmatrix} 0 & 1 & 0 & 0 \\[3pt] \dfrac{1}{3} & 0 & \dfrac{2}{3} & 0 \\[4pt] 0 & \dfrac{2}{3} & 0 & \dfrac{1}{3} \\[4pt] 0 & 0 & 1 & 0 \end{pmatrix}. $$
Chaque ligne somme à $1$.

Comme $P_0 = (0\ \ 0\ \ 1\ \ 0)$, $P_1$ est la troisième ligne de $T$ :
$$ P_1 = \left(0\ ;\ \dfrac{2}{3}\ ;\ 0\ ;\ \dfrac{1}{3}\right). $$
Puis $P_2 = P_1 T = \frac{2}{3} \times (\text{ligne } 1) + \frac{1}{3} \times (\text{ligne } 3)$ :
$$ P_2 = \dfrac{2}{3}\left(\dfrac{1}{3}\ ;\ 0\ ;\ \dfrac{2}{3}\ ;\ 0\right) + \dfrac{1}{3}\left(0\ ;\ 0\ ;\ 1\ ;\ 0\right) = \left(\dfrac{2}{9}\ ;\ 0\ ;\ \dfrac{4}{9} + \dfrac{1}{3}\ ;\ 0\right). $$
Ainsi
$$ P_2 = \left(\dfrac{2}{9}\ ;\ 0\ ;\ \dfrac{7}{9}\ ;\ 0\right), $$
dont la somme vaut $1$. La probabilité que l'urne $U$ soit vide après deux étapes est donc $p_2(0) = \frac{2}{9}$ (l'urne $V$ contenait initialement une boule, il faut tirer cette boule à la première étape, puis l'une des deux boules de $V$ à la deuxième étape, d'où $\frac{1}{3} \times \frac{2}{3} = \frac{2}{9}$).`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Modélisation"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Déterminer l'état stable $\pi = (\pi_0\ ;\ \pi_1\ ;\ \pi_2\ ;\ \pi_3)$ de la chaîne. Quelle est la valeur de $\pi_1$, probabilité stationnaire que l'urne $U$ contienne exactement une boule ?`,
          answer: { type: "numeric", value: 3 / 8 },
          points: 1.75,
          solution: r`Cherchons $\pi = (\pi_0\ ;\ \pi_1\ ;\ \pi_2\ ;\ \pi_3)$ tel que $\pi T = \pi$ et $\pi_0 + \pi_1 + \pi_2 + \pi_3 = 1$. Les équations coordonnée par coordonnée sont :
$$ \begin{cases} \dfrac{1}{3}\pi_1 = \pi_0 \\[4pt] \pi_0 + \dfrac{2}{3}\pi_2 = \pi_1 \\[4pt] \dfrac{2}{3}\pi_1 + \pi_3 = \pi_2 \\[4pt] \dfrac{1}{3}\pi_2 = \pi_3. \end{cases} $$
La première équation donne $\pi_1 = 3\pi_0$ et la quatrième $\pi_3 = \frac{1}{3}\pi_2$. En reportant $\pi_1 = 3\pi_0$ dans la deuxième équation :
$$ \pi_0 + \dfrac{2}{3}\pi_2 = 3\pi_0 \iff \dfrac{2}{3}\pi_2 = 2\pi_0 \iff \pi_2 = 3\pi_0. $$
Alors $\pi_3 = \frac{1}{3} \times 3\pi_0 = \pi_0$. La troisième équation est bien vérifiée : $\frac{2}{3} \times 3\pi_0 + \pi_0 = 2\pi_0 + \pi_0 = 3\pi_0 = \pi_2$. La condition de normalisation donne
$$ \pi_0 + 3\pi_0 + 3\pi_0 + \pi_0 = 8\pi_0 = 1 \iff \pi_0 = \dfrac{1}{8}. $$
Ainsi
$$ \pi = \left(\dfrac{1}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{1}{8}\right), $$
et en particulier $\pi_1 = \frac{3}{8}$.

**Remarque.** On reconnaît les probabilités binomiales $\pi_k = \binom{3}{k}\left(\frac{1}{2}\right)^3$ : dans l'état stationnaire, chaque boule se trouve dans $U$ ou dans $V$ avec la probabilité $\frac{1}{2}$, de façon indépendante.`,
          skills: ["Chaînes de Markov", "État stable", "Système linéaire", "Loi binomiale"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          answer: { type: "qcm", correct: [1] },
          options: [
            r`Pour toute distribution initiale, la suite $(P_n)$ converge vers l'état stable $\pi = \left(\dfrac{1}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{1}{8}\right)$.`,
            r`L'état stable est $\pi = \left(\dfrac{1}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{3}{8}\ ;\ \dfrac{1}{8}\right)$ et, si la distribution initiale vaut $\pi$, alors $P_n = \pi$ pour tout entier naturel $n$.`,
            r`La chaîne n'admet aucun état stable car elle est périodique.`,
            r`La chaîne est apériodique car on peut revenir à un état donné en deux étapes.`,
          ],
          points: 1.75,
          solution: r`**Affirmation 1 (fausse) et affirmation 2 (vraie).** La question 6 a établi que $\pi = \left(\frac{1}{8}\ ;\ \frac{3}{8}\ ;\ \frac{3}{8}\ ;\ \frac{1}{8}\right)$ est un état stable : $\pi T = \pi$. Si la distribution initiale est $\pi$, alors $P_1 = \pi T = \pi$, puis $P_2 = P_1 T = \pi T = \pi$, et par récurrence $P_n = \pi$ pour tout $n$. En revanche, la suite $(P_n)$ ne converge pas vers $\pi$ pour toute distribution initiale : par exemple, avec $P_0 = (0\ ;\ 0\ ;\ 1\ ;\ 0)$, on a $P_2 = \left(\frac{2}{9}\ ;\ 0\ ;\ \frac{7}{9}\ ;\ 0\right)$, dont les composantes impaires sont nulles, alors que $\pi_1 = \pi_3 = \frac{3}{8} > 0$.

En effet, à chaque étape, le nombre $X_n$ de boules dans $U$ change de $+1$ ou de $-1$ : sa parité change à chaque étape. Ainsi, si $X_0$ est pair, alors $X_n$ est pair pour $n$ pair et impair pour $n$ impair. La suite $(P_n)$ alterne entre des distributions portées par les états pairs $\{0, 2\}$ et des distributions portées par les états impairs $\{1, 3\}$. Comme $\pi$ charge les quatre états, $(P_n)$ ne peut pas converger vers $\pi$. La chaîne est périodique de période $2$.

**Affirmation 3 (fausse).** La périodicité n'empêche pas l'existence d'un état stable : nous venons d'en exhiber un. C'est la *convergence* de $(P_n)$ vers $\pi$ qui est empêchée, pas l'existence de $\pi$.

**Affirmation 4 (fausse).** Pouvoir revenir à un état en deux étapes ne suffit pas à garantir l'apériodicité : ici tous les retours se font en un nombre pair d'étapes, puisque la parité de $X_n$ change à chaque étape. Le pgcd des temps de retour est $2$ : la chaîne est périodique de période $2$.

La seule affirmation vraie est donc la deuxième.`,
          skills: ["Chaînes de Markov", "État stable", "Convergence", "Chaîne périodique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : l'évolution des parts de marché de deux plateformes",
      statement: r`Deux plateformes de musique en ligne, notées $A$ et $B$, se partagent l'ensemble des abonnés d'un pays (on suppose qu'il n'y a ni arrivées ni départs d'abonnés). Une enquête montre que, d'un mois sur l'autre :
- un abonné de la plateforme $A$ reste chez $A$ avec la probabilité $\dfrac{3}{4}$ et passe chez $B$ avec la probabilité $\dfrac{1}{4}$ ;
- un abonné de la plateforme $B$ reste chez $B$ avec la probabilité $\dfrac{2}{3}$ et passe chez $A$ avec la probabilité $\dfrac{1}{3}$.

Au départ (mois $0$), les deux plateformes se partagent le marché à parts égales. Pour tout entier naturel $n$, on note $p_n$ la part de marché de la plateforme $A$ au bout de $n$ mois, et $q_n = 1 - p_n$ la part de marché de $B$. Ainsi $p_0 = \frac{1}{2}$. On note $M$ la matrice de transition de cette chaîne de Markov, lignes et colonnes rangées dans l'ordre $A$, $B$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Écrire la matrice $M$, puis calculer $p_1$ et $p_2$.`,
          answer: { type: "numeric", value: 161 / 288 },
          points: 1.5,
          solution: r`La matrice de transition, lignes et colonnes rangées dans l'ordre $A$, $B$, est
$$ M = \begin{pmatrix} \dfrac{3}{4} & \dfrac{1}{4} \\[4pt] \dfrac{1}{3} & \dfrac{2}{3} \end{pmatrix}. $$
Ses lignes somment à $1$. La distribution au mois $n$ est $P_n = (p_n\ \ q_n)$ et vérifie $P_{n+1} = P_n M$. Pour la première coordonnée :
$$ p_{n+1} = \dfrac{3}{4}p_n + \dfrac{1}{3}q_n = \dfrac{3}{4}p_n + \dfrac{1}{3}(1 - p_n) = \dfrac{1}{3} + \dfrac{5}{12}p_n. $$
Avec $p_0 = \frac{1}{2}$ :
$$ p_1 = \dfrac{1}{3} + \dfrac{5}{12} \times \dfrac{1}{2} = \dfrac{1}{3} + \dfrac{5}{24} = \dfrac{8}{24} + \dfrac{5}{24} = \dfrac{13}{24}, $$
puis
$$ p_2 = \dfrac{1}{3} + \dfrac{5}{12} \times \dfrac{13}{24} = \dfrac{1}{3} + \dfrac{65}{288} = \dfrac{96}{288} + \dfrac{65}{288} = \dfrac{161}{288}. $$
Contrôle direct : $p_1 = \frac{1}{2} \times \frac{3}{4} + \frac{1}{2} \times \frac{1}{3} = \frac{3}{8} + \frac{1}{6} = \frac{13}{24}$, puis $p_2 = \frac{13}{24} \times \frac{3}{4} + \frac{11}{24} \times \frac{1}{3} = \frac{39}{96} + \frac{11}{72} = \frac{117 + 44}{288} = \frac{161}{288}$. La part de marché de $A$ au bout de deux mois est donc $p_2 = \frac{161}{288}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Probabilités totales"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que la suite $(p_n)$ est arithmético-géométrique, puis exprimer $p_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "4/7-(1/14)*(5/12)^n", variable: "n" },
          points: 2,
          solution: r`La question 8 a montré que, pour tout entier naturel $n$,
$$ p_{n+1} = \dfrac{5}{12}p_n + \dfrac{1}{3}. $$
La suite $(p_n)$ est donc arithmético-géométrique. Cherchons son point fixe $\ell$ :
$$ \ell = \dfrac{5}{12}\ell + \dfrac{1}{3} \iff \dfrac{7}{12}\ell = \dfrac{1}{3} \iff \ell = \dfrac{1}{3} \times \dfrac{12}{7} = \dfrac{4}{7}. $$
Posons $u_n = p_n - \frac{4}{7}$. En retranchant l'égalité $\frac{4}{7} = \frac{5}{12} \times \frac{4}{7} + \frac{1}{3}$ de la relation de récurrence, on obtient
$$ u_{n+1} = p_{n+1} - \dfrac{4}{7} = \dfrac{5}{12}\left(p_n - \dfrac{4}{7}\right) = \dfrac{5}{12}u_n. $$
La suite $(u_n)$ est donc géométrique de raison $\frac{5}{12}$ et de premier terme
$$ u_0 = p_0 - \dfrac{4}{7} = \dfrac{1}{2} - \dfrac{4}{7} = \dfrac{7 - 8}{14} = -\dfrac{1}{14}. $$
Ainsi, pour tout entier naturel $n$,
$$ u_n = -\dfrac{1}{14}\left(\dfrac{5}{12}\right)^n, \qquad \text{d'où} \qquad p_n = \dfrac{4}{7} - \dfrac{1}{14}\left(\dfrac{5}{12}\right)^n. $$
Contrôle : $p_0 = \frac{4}{7} - \frac{1}{14} = \frac{8}{14} - \frac{1}{14} = \frac{1}{2}$ ; $p_1 = \frac{4}{7} - \frac{1}{14} \times \frac{5}{12} = \frac{4}{7} - \frac{5}{168} = \frac{96 - 5}{168} = \frac{91}{168} = \frac{13}{24}$ ; $p_2 = \frac{4}{7} - \frac{1}{14} \times \frac{25}{144} = \frac{4}{7} - \frac{25}{2016} = \frac{1152 - 25}{2016} = \frac{1127}{2016} = \frac{161}{288}$. L'expression demandée est donc $p_n = \frac{4}{7} - \frac{1}{14}\left(\frac{5}{12}\right)^n$.`,
          skills: ["Chaînes de Markov", "Suite arithmético-géométrique", "Expression littérale"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer l'état stable de la chaîne et en déduire $\lim\limits_{n \to +\infty} p_n$. Quelle est cette limite ?`,
          answer: { type: "numeric", value: 4 / 7 },
          points: 1.5,
          solution: r`Cherchons l'état stable $\pi = (\pi_A\ ;\ \pi_B)$ vérifiant $\pi M = \pi$ et $\pi_A + \pi_B = 1$. La première équation donne
$$ \dfrac{3}{4}\pi_A + \dfrac{1}{3}\pi_B = \pi_A \iff \dfrac{1}{3}\pi_B = \dfrac{1}{4}\pi_A \iff \pi_A = \dfrac{4}{3}\pi_B. $$
Avec $\pi_A + \pi_B = 1$, on obtient $\frac{4}{3}\pi_B + \pi_B = \frac{7}{3}\pi_B = 1$, donc $\pi_B = \frac{3}{7}$ et $\pi_A = \frac{4}{7}$. L'état stable est donc $\pi = \left(\frac{4}{7}\ ;\ \frac{3}{7}\right)$. Vérification : $\left(\frac{4}{7}\ ;\ \frac{3}{7}\right)M = \left(\frac{4}{7} \times \frac{3}{4} + \frac{3}{7} \times \frac{1}{3}\ ;\ \frac{4}{7} \times \frac{1}{4} + \frac{3}{7} \times \frac{2}{3}\right) = \left(\frac{3}{7} + \frac{1}{7}\ ;\ \frac{1}{7} + \frac{2}{7}\right) = \left(\frac{4}{7}\ ;\ \frac{3}{7}\right)$.

D'après la question 9, $p_n = \frac{4}{7} - \frac{1}{14}\left(\frac{5}{12}\right)^n$. Comme $0 < \frac{5}{12} < 1$, on a $\left(\frac{5}{12}\right)^n \xrightarrow[n \to +\infty]{} 0$, donc
$$ \lim_{n \to +\infty} p_n = \dfrac{4}{7}. $$
La part de marché de $A$ tend vers $\frac{4}{7}$ (soit environ $57{,}1\,\%$) et celle de $B$ vers $\frac{3}{7}$ : la distribution $P_n = (p_n\ \ 1 - p_n)$ converge bien vers l'état stable $\pi$. La limite demandée est $\frac{4}{7}$.`,
          skills: ["Chaînes de Markov", "État stable", "Convergence", "Limite"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $\left|p_n - \dfrac{4}{7}\right| < 10^{-3}$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.75,
          solution: r`D'après la question 9, $\left|p_n - \frac{4}{7}\right| = \frac{1}{14}\left(\frac{5}{12}\right)^n$. La condition demandée équivaut donc à
$$ \dfrac{1}{14}\left(\dfrac{5}{12}\right)^n < 10^{-3} \iff \left(\dfrac{5}{12}\right)^n < \dfrac{14}{1000} = \dfrac{7}{500}. $$
Comme $0 < \frac{5}{12} < 1$, la fonction $x \mapsto \left(\frac{5}{12}\right)^x$ est strictement décroissante ; en appliquant le logarithme népérien (strictement croissant) aux deux membres positifs :
$$ n \ln\dfrac{5}{12} < \ln\dfrac{7}{500} \iff n > \dfrac{\ln(7/500)}{\ln(5/12)}, $$
car $\ln\frac{5}{12} < 0$ (le sens de l'inégalité change). Or $\ln\frac{7}{500} \approx \ln(0{,}014) \approx -4{,}2687$ et $\ln\frac{5}{12} \approx -0{,}8755$, donc
$$ \dfrac{\ln(7/500)}{\ln(5/12)} \approx \dfrac{-4{,}2687}{-0{,}8755} \approx 4{,}88. $$
Le plus petit entier naturel strictement supérieur à $4{,}88$ est $n = 5$.

Vérifions directement :
- pour $n = 4$ : $\frac{1}{14}\left(\frac{5}{12}\right)^4 = \frac{625}{290304} \approx 2{,}15 \times 10^{-3} > 10^{-3}$ ;
- pour $n = 5$ : $\frac{1}{14}\left(\frac{5}{12}\right)^5 = \frac{3125}{3483648} \approx 8{,}97 \times 10^{-4} < 10^{-3}$.

Le plus petit entier naturel convenable est donc $n = 5$.`,
          skills: ["Chaînes de Markov", "Logarithme népérien", "Inéquation", "Seuil"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          answer: { type: "multi", correct: [0, 1, 3] },
          options: [
            r`Pour tout entier naturel $n$, $p_n \leqslant \dfrac{4}{7}$.`,
            r`La suite $(p_n)$ est strictement croissante.`,
            r`La suite $(p_n)$ converge vers $\dfrac{3}{7}$.`,
            r`La suite de terme général $p_n - \dfrac{4}{7}$ est géométrique de raison $\dfrac{5}{12}$.`,
            r`La part de marché de $B$ converge vers $\dfrac{4}{7}$.`,
          ],
          points: 1.5,
          solution: r`D'après la question 9, $p_n = \frac{4}{7} - \frac{1}{14}\left(\frac{5}{12}\right)^n$ pour tout entier naturel $n$.

**Affirmation 1 (vraie).** Pour tout $n$, $\left(\frac{5}{12}\right)^n > 0$, donc $p_n = \frac{4}{7} - \frac{1}{14}\left(\frac{5}{12}\right)^n < \frac{4}{7}$. En particulier $p_n \leqslant \frac{4}{7}$ (l'inégalité est stricte).

**Affirmation 2 (vraie).** Pour tout entier naturel $n$,
$$ p_{n+1} - p_n = -\dfrac{1}{14}\left(\dfrac{5}{12}\right)^{n+1} + \dfrac{1}{14}\left(\dfrac{5}{12}\right)^n = \dfrac{1}{14}\left(\dfrac{5}{12}\right)^n\left(1 - \dfrac{5}{12}\right) = \dfrac{1}{24}\left(\dfrac{5}{12}\right)^n > 0. $$
La suite $(p_n)$ est donc strictement croissante : la part de marché de $A$ progresse chaque mois vers sa limite.

**Affirmation 3 (fausse).** La question 10 a montré que $\lim_{n \to +\infty} p_n = \frac{4}{7}$, et non $\frac{3}{7}$. Le nombre $\frac{3}{7}$ est la part de marché stationnaire de $B$.

**Affirmation 4 (vraie).** La question 9 a établi que $p_n - \frac{4}{7} = -\frac{1}{14}\left(\frac{5}{12}\right)^n$. La suite de terme général $p_n - \frac{4}{7}$ est donc géométrique de raison $\frac{5}{12}$ et de premier terme $-\frac{1}{14}$.

**Affirmation 5 (fausse).** La part de marché de $B$ est $q_n = 1 - p_n = 1 - \frac{4}{7} + \frac{1}{14}\left(\frac{5}{12}\right)^n = \frac{3}{7} + \frac{1}{14}\left(\frac{5}{12}\right)^n$, qui converge vers $\frac{3}{7}$ et non vers $\frac{4}{7}$.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Chaînes de Markov", "Convergence", "Suites géométriques", "Variations"],
        },
      ],
    },
  ],
};

export default exam;
