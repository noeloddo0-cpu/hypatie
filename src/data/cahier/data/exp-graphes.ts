import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-graphes (Graphes : structure, chemins et matrice d'adjacence). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-graphes-markov-p0-s0": [
    { title: r`Probabilité manquante sur une arête`, prompt: r`Dans un graphe probabiliste, un sommet est relié à trois autres sommets par des arêtes de probabilités respectives $0{,}35$, $0{,}25$ et $x$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Caractériser une chaîne de Markov`, prompt: r`Parmi les affirmations suivantes, laquelle caractérise une chaîne de Markov ?`, type: "qcm", options: [r`la loi de l'état suivant dépend de tous les états précédents`, r`la loi de l'état suivant ne dépend que de l'état présent`, r`tous les états sont équiprobables à chaque étape`, r`les transitions entre états sont déterministes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Symétrie de la matrice d'adjacence`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe non orienté. La matrice $M$ est-elle toujours symétrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Chemins de longueur 2 dans un chemin`, prompt: r`Dans le graphe non orienté à trois sommets $A$, $B$, $C$ muni des arêtes $AB$ et $BC$, combien de chaînes de longueur $2$ relient $A$ à $C$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Évolution de l'état probabiliste`, prompt: r`Soit $P_n$ la distribution d'un état probabiliste à l'étape $n$ et $A$ la matrice de transition du graphe probabiliste. Quelle relation donne $P_{n+1}$ ?`, type: "qcm", options: [r`$P_{n+1} = A P_n A$`, r`$P_{n+1} = A^{-1} P_n$`, r`$P_{n+1} = P_n A$`, r`$P_{n+1} = P_n + A$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Affirmations sur le graphe complet $K_3$`, prompt: r`On note $M$ la matrice d'adjacence du graphe complet $K_3$ à trois sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`chaque sommet est de degré $2$`, r`le graphe possède $3$ arêtes`, r`$(M^2)_{11} = 2$`, r`$(M^2)_{12} = 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Reconnaître une matrice de transition`, prompt: r`Laquelle de ces matrices peut être la matrice de transition d'un graphe probabiliste à deux états ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}2 & 0{,}7 \\ 0{,}5 & 0{,}5 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}3 & 0{,}8 \\ 0{,}2 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}7 & 0{,}3 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul d'une distribution après une étape`, prompt: r`On a $P_0 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la première coordonnée de $P_1 = P_0 A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.29 }, difficulty: 2 },
    { title: r`Interprétation du coefficient $(A^2)_{ij}$`, prompt: r`Dans un graphe probabiliste de matrice de transition $A$, que représente le coefficient $(A^2)_{ij}$ ?`, type: "qcm", options: [r`la probabilité d'aller de l'état $i$ à l'état $j$ en une seule étape`, r`la probabilité d'être dans l'état $j$ après $2$ étapes en partant de l'état $i$`, r`le nombre de chaînes de longueur $2$ reliant $i$ à $j$`, r`la probabilité d'être dans l'état $i$ après $2$ étapes en partant de l'état $j$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chaînes de longueur 2 dans un cycle`, prompt: r`Dans le cycle $C_4$ à quatre sommets, combien y a-t-il de chaînes de longueur $2$ partant d'un sommet fixé ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 3 },
    { title: r`Propriétés des graphes probabilistes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`dans un graphe probabiliste, la somme des probabilités des arêtes issues d'un sommet vaut $1$`, r`une chaîne de Markov est un graphe probabiliste où la loi de l'état suivant ne dépend que de l'état présent`, r`$(M^k)_{ij}$ est le nombre de chaînes de longueur $k$ allant de $i$ à $j$`, r`pour une distribution ligne $P_n$, on a $P_{n+1} = A P_n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Chaînes de longueur 3 dans un chemin`, prompt: r`Dans le chemin $P_4$ de sommets $1$, $2$, $3$, $4$ reliés dans cet ordre, combien y a-t-il de chaînes de longueur $3$ partant du sommet $1$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$6$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Météo : probabilité après deux jours`, prompt: r`Chaque jour, s'il a fait beau la veille, il fait beau le lendemain avec la probabilité $0{,}8$ ; s'il a plu la veille, il fait beau le lendemain avec la probabilité $0{,}3$. Lundi il fait beau. Quelle est la probabilité qu'il fasse beau mercredi ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 4 },
    { title: r`Carré d'une matrice d'adjacence`, prompt: r`On considère la matrice $M = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Que vaut $M^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`État stable d'une chaîne à deux états`, prompt: r`Une chaîne de Markov a pour matrice de transition $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Son état stable est $P = (x\,;\,1-x)$. Donner la valeur exacte de $x$ sous forme de fraction.`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 4 },
    { title: r`Chaînes fermées de longueur 4 dans $C_4$`, prompt: r`Dans le cycle $C_4$ à quatre sommets, combien y a-t-il de chaînes de longueur $4$ qui partent d'un sommet fixé et reviennent à ce sommet ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Reconnaître l'état stable d'une matrice`, prompt: r`La matrice de transition $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ admet un unique état stable. Lequel ?`, type: "qcm", options: [r`$\left(\dfrac{2}{3}\,;\,\dfrac{1}{3}\right)$`, r`$\left(\dfrac{1}{3}\,;\,\dfrac{2}{3}\right)$`, r`$\left(\dfrac{4}{5}\,;\,\dfrac{1}{5}\right)$`, r`$\left(\dfrac{2}{5}\,;\,\dfrac{3}{5}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Convergence d'une chaîne périodique`, prompt: r`Une chaîne de Markov a pour matrice de transition $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et pour état initial $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. La suite $(P_n)$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Vrai ou faux sur les matrices de transition`, prompt: r`Cocher les affirmations vraies pour une chaîne de Markov de matrice de transition $A$.`, type: "multi", options: [r`chaque ligne de $A$ a pour somme $1$`, r`la suite $(A^n)$ converge toujours vers une matrice dont toutes les lignes sont égales`, r`si $P_n$ est une distribution, alors $P_n A$ est encore une distribution`, r`$(A^n)_{ij}$ est la probabilité d'être en $j$ après $n$ étapes en partant de $i$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Deux étapes dans une chaîne à trois fractions`, prompt: r`Une chaîne de Markov a pour matrice de transition $A = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$. En partant de l'état $1$, quelle est la probabilité d'être dans l'état $1$ après $2$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.4444444444444444 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s0": [
    { title: r`Taille d'un graphe`, prompt: r`Un graphe non orienté possède $8$ sommets et $13$ arêtes. Quelle est la taille de ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Vocabulaire : nombre d'arêtes`, prompt: r`Le nombre d'arêtes d'un graphe $G$ s'appelle la ... de $G$. Donner le mot attendu.`, type: "short", answer: { type: "short", accepted: ["taille"] }, difficulty: 1 },
    { title: r`Reconnaître un graphe simple`, prompt: r`Parmi les descriptions suivantes, laquelle correspond à un graphe simple ?`, type: "qcm", options: [r`un graphe contenant une boucle`, r`un graphe contenant deux arêtes entre les mêmes sommets`, r`un graphe sans boucle ni arête multiple`, r`un graphe dont tous les sommets sont de degré au moins $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre d'arêtes de $K_5$`, prompt: r`Combien d'arêtes possède le graphe complet $K_5$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Nombre d'arêtes du cycle $C_n$`, prompt: r`Combien d'arêtes possède le cycle $C_n$ à $n$ sommets ?`, type: "qcm", options: [r`$n-1$`, r`$n$`, r`$2n$`, r`$\dfrac{n(n-1)}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre d'arêtes de $K_8$`, prompt: r`Combien d'arêtes possède le graphe complet $K_8$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Nombre de sommets de l'étoile $K_{1,7}$`, prompt: r`Combien de sommets possède le graphe étoile $K_{1,7}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Propriété du chemin $P_n$`, prompt: r`Quelle affirmation décrit correctement le chemin $P_n$ à $n$ sommets ?`, type: "qcm", options: [r`il possède $n$ arêtes`, r`chaque sommet y est de degré $2$`, r`il possède $n+1$ sommets`, r`il possède $n-1$ arêtes et ses deux extrémités sont de degré $1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Nombre d'arêtes de $K_{10}$`, prompt: r`Combien d'arêtes possède le graphe complet $K_{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 3 },
    { title: r`Identifier des graphes simples`, prompt: r`Parmi les graphes suivants, cocher ceux qui sont simples.`, type: "multi", options: [r`le cycle $C_5$`, r`le graphe de sommets $1, 2, 3$ muni des arêtes $\{1,2\}$, $\{2,3\}$ et $\{1,2\}$`, r`le chemin $P_4$`, r`le graphe de sommets $1, 2$ muni de l'arête $\{1,1\}$ et de l'arête $\{1,2\}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Nombre d'arêtes de $K_{12}$`, prompt: r`Combien d'arêtes possède le graphe complet $K_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 66 }, difficulty: 3 },
    { title: r`Propriétés du graphe complet $K_n$`, prompt: r`Cocher les affirmations vraies concernant le graphe complet $K_n$ pour $n \ge 2$.`, type: "multi", options: [r`il possède $n$ sommets`, r`il possède $\dfrac{n(n-1)}{2}$ arêtes`, r`chaque sommet est de degré $n-1$`, r`$K_4$ possède $12$ arêtes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Maximum d'arêtes d'un graphe simple`, prompt: r`Un graphe simple possède $6$ sommets. Quel est le nombre maximal d'arêtes qu'il peut avoir ?`, type: "qcm", options: [r`$6$`, r`$12$`, r`$15$`, r`$30$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sommets d'une étoile à $9$ arêtes`, prompt: r`Le graphe étoile $K_{1,n}$ possède exactement $9$ arêtes. Combien de sommets possède-t-il au total ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Ordre et taille d'un graphe`, prompt: r`Un graphe non orienté possède $7$ sommets et $11$ arêtes. Que valent son ordre et sa taille ?`, type: "qcm", options: [r`ordre $7$ et taille $11$`, r`ordre $11$ et taille $7$`, r`ordre $7$ et taille $18$`, r`ordre $18$ et taille $11$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Graphe simple non complet à $7$ sommets`, prompt: r`Un graphe simple à $7$ sommets n'est pas complet. Quel est le nombre maximal d'arêtes qu'il peut posséder ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Retrouver $n$ dans $K_n$`, prompt: r`Le graphe complet $K_n$ possède $36$ arêtes. Que vaut $n$ ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Nombre maximal de sommets`, prompt: r`Un graphe simple possède au plus $45$ arêtes. Quel est le nombre maximal de sommets qu'il peut avoir ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Affirmations sur les graphes usuels`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$K_3$ est le cycle $C_3$`, r`le chemin $P_2$ possède $2$ arêtes`, r`l'étoile $K_{1,4}$ possède $4$ sommets feuilles`, r`$K_5$ possède $10$ arêtes`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Un graphe à $5$ arêtes est-il complet ?`, prompt: r`Un graphe simple possède $4$ sommets et $5$ arêtes. Est-il complet ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s1": [
    { title: r`Degré dans le graphe complet $K_6$`, prompt: r`Quel est le degré de chaque sommet du graphe complet $K_6$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Degré dans le cycle $C_7$`, prompt: r`Quel est le degré de chaque sommet du cycle $C_7$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$6$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Sommet de degré nul`, prompt: r`Un sommet de degré $0$ est dit ... . Donner le mot attendu.`, type: "short", answer: { type: "short", accepted: ["isolé"] }, difficulty: 1 },
    { title: r`Degré d'un sommet relié à tous les autres`, prompt: r`Dans un graphe à $4$ sommets, le sommet $1$ est relié aux sommets $2$, $3$ et $4$, et il n'y a aucune autre arête. Quel est le degré du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Degré d'une extrémité du chemin $P_6$`, prompt: r`Dans le chemin $P_6$, quel est le degré de chacune des deux extrémités ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Degré d'un sommet très connecté`, prompt: r`Un graphe a pour sommets $A$, $B$, $C$, $D$, $E$ et pour arêtes $AB$, $AC$, $AD$, $AE$, $BC$. Quel est le degré du sommet $A$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Degré du centre de l'étoile $K_{1,6}$`, prompt: r`Quel est le degré du sommet central de l'étoile $K_{1,6}$ ?`, type: "qcm", options: [r`$1$`, r`$5$`, r`$7$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Une boucle compte deux fois`, prompt: r`Un graphe a pour sommets $1$ et $2$ et pour arêtes la boucle $\{1,1\}$ et l'arête $\{1,2\}$. Quel est le degré du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Degrés dans le chemin $P_5$`, prompt: r`Cocher les affirmations vraies concernant le chemin $P_5$.`, type: "multi", options: [r`ses deux extrémités sont de degré $1$`, r`ses trois sommets intérieurs sont de degré $2$`, r`il possède $5$ arêtes`, r`son degré maximal vaut $2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Degré dans le graphe complet $K_9$`, prompt: r`Quel est le degré de chaque sommet du graphe complet $K_9$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Degré d'un sommet d'un graphe décrit`, prompt: r`Un graphe a pour sommets $1$, $2$, $3$, $4$, $5$ et pour arêtes $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{3,4\}$, $\{4,5\}$. Quel est le degré du sommet $3$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Feuilles de l'étoile $K_{1,8}$`, prompt: r`Combien de sommets de l'étoile $K_{1,8}$ sont de degré $1$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Degrés possibles dans un graphe simple`, prompt: r`Dans un graphe simple à $6$ sommets, cocher les affirmations vraies.`, type: "multi", options: [r`un sommet peut être de degré $6$`, r`le degré de chaque sommet est au plus $5$`, r`un sommet de degré $0$ est isolé`, r`un sommet de degré $5$ est relié à tous les autres sommets`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Degré d'un sommet et arêtes multiples`, prompt: r`Un graphe a pour sommets $1$, $2$, $3$, $4$, $5$ et pour arêtes $\{1,2\}$, $\{1,3\}$, $\{1,4\}$, $\{1,5\}$, $\{2,3\}$, $\{2,4\}$. Quel est le degré du sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Degré maximal dans un graphe simple`, prompt: r`Dans un graphe simple à $8$ sommets, quel est le degré maximal possible d'un sommet ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$9$`, r`$16$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre maximal d'arêtes avec un sommet de degré $4$`, prompt: r`Un graphe simple à $6$ sommets possède un sommet $v$ de degré $4$. Quel est le nombre maximal d'arêtes que ce graphe peut posséder ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Degrés donnés et nombre d'arêtes`, prompt: r`Un graphe simple à $6$ sommets possède exactement quatre sommets de degré $3$ et deux sommets de degré $1$. Combien d'arêtes possède ce graphe ?`, type: "qcm", options: [r`$6$`, r`$7$`, r`$8$`, r`$14$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Conséquences d'un sommet de degré $4$`, prompt: r`Dans un graphe simple à $5$ sommets, cocher les affirmations vraies.`, type: "multi", options: [r`le graphe possède au plus $10$ arêtes`, r`si un sommet est de degré $4$, il est relié à tous les autres`, r`si un sommet est de degré $4$, aucun autre sommet ne peut être isolé`, r`un sommet peut être de degré $5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Deux sommets de degré $5$`, prompt: r`Un graphe simple à $6$ sommets peut-il posséder exactement deux sommets de degré $5$ et quatre sommets de degré $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Un sommet universel et quatre sommets de degré $2$`, prompt: r`Un graphe simple à $5$ sommets possède un sommet de degré $4$ et les quatre autres sommets sont tous de degré $2$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s2": [
    { title: r`Retrouver le nombre d'arêtes`, prompt: r`Un graphe non orienté a pour degrés de ses quatre sommets $1$, $2$, $2$ et $3$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Énoncé de la somme des degrés`, prompt: r`Dans tout graphe non orienté $G = (S, E)$, la somme des degrés de tous les sommets vaut :`, type: "qcm", options: [r`$|E|$`, r`$2|E|$`, r`$\dfrac{|E|}{2}$`, r`$|S|$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des degrés pour $12$ arêtes`, prompt: r`Un graphe non orienté possède $12$ arêtes. Quelle est la somme des degrés de tous ses sommets ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["24"] }, difficulty: 1 },
    { title: r`Somme des degrés de $K_5$`, prompt: r`Quelle est la somme des degrés de tous les sommets du graphe complet $K_5$ ?`, type: "qcm", options: [r`$10$`, r`$15$`, r`$20$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des degrés du cycle $C_8$`, prompt: r`Quelle est la somme des degrés de tous les sommets du cycle $C_8$ ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["16"] }, difficulty: 2 },
    { title: r`Graphe $4$-régulier à $10$ sommets`, prompt: r`Un graphe non orienté possède $10$ sommets, tous de degré $4$. Combien d'arêtes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Degrés donnés pour six sommets`, prompt: r`Les degrés des six sommets d'un graphe sont $4$, $3$, $3$, $3$, $2$ et $1$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Somme des degrés pour $8$ arêtes`, prompt: r`Un graphe non orienté possède $8$ arêtes. Combien vaut la somme des degrés de ses sommets ?`, type: "qcm", options: [r`$8$`, r`$12$`, r`$16$`, r`$24$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Degré du septième sommet`, prompt: r`Un graphe à $7$ sommets possède $7$ arêtes. Six de ses sommets sont de degré $2$. Quel est le degré du septième sommet ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Suites de degrés réalisables`, prompt: r`Parmi les suites suivantes, cocher celles qui peuvent être la suite des degrés d'un graphe simple.`, type: "multi", options: [r`$2, 2, 2, 2$`, r`$3, 2, 2, 1$`, r`$3, 3, 1, 1$`, r`$4, 2, 1, 1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Graphe $3$-régulier à $8$ sommets`, prompt: r`Un graphe non orienté possède $8$ sommets, tous de degré $3$. Combien d'arêtes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Affirmations sur la somme des degrés`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la somme des degrés de tous les sommets est toujours un nombre pair`, r`pour un graphe simple à $n$ sommets, la somme des degrés est au plus $n(n-1)$`, r`si un graphe possède $6$ arêtes, la somme de ses degrés vaut $6$`, r`la somme des degrés est le double du nombre d'arêtes`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des degrés égale à $30$`, prompt: r`Dans un graphe non orienté, la somme des degrés de tous les sommets vaut $30$. Combien d'arêtes possède ce graphe ?`, type: "qcm", options: [r`$10$`, r`$30$`, r`$60$`, r`$15$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Huit sommets de degré $3$ et deux de degré $2$`, prompt: r`Un graphe non orienté possède $10$ sommets : $8$ sommets de degré $3$ et $2$ sommets de degré $2$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Graphe régulier à $9$ arêtes`, prompt: r`Un graphe simple à $6$ sommets possède $9$ arêtes et tous ses sommets ont le même degré. Quel est ce degré ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Sommets de degré $5$ dans un graphe à $12$ arêtes`, prompt: r`Un graphe simple à $6$ sommets possède $12$ arêtes. Quel est le nombre maximal de sommets de degré $5$ qu'il peut posséder ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Suite $3, 2, 2, 1$ et nombre d'arêtes`, prompt: r`Un graphe simple à $4$ sommets a pour degrés $3$, $2$, $2$ et $1$. Combien d'arêtes possède-t-il ?`, type: "qcm", options: [r`$4$`, r`$3$`, r`$5$`, r`$8$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Graphe $3$-régulier à $15$ arêtes`, prompt: r`Un graphe simple est $3$-régulier (tous ses sommets sont de degré $3$) et possède $15$ arêtes. Combien de sommets possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Vrai ou faux sur les degrés`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`dans tout graphe non orienté, la somme des degrés est un nombre pair`, r`un graphe à $5$ sommets peut avoir exactement $3$ sommets de degré impair`, r`si un graphe possède $7$ arêtes, la somme de ses degrés vaut $14$`, r`si la somme des degrés d'un graphe vaut $20$, ce graphe possède $20$ arêtes`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Cinq sommets de degré $3$ et $8$ arêtes`, prompt: r`Un graphe simple à $6$ sommets possède $8$ arêtes. Cinq de ses sommets sont de degré $3$. Quel est le degré du sixième sommet ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s3": [
    { title: r`Compter les sommets de degré impair`, prompt: r`Les degrés des sommets d'un graphe non orienté sont $4$, $3$, $2$, $2$, $1$. Combien de sommets de ce graphe sont de degré impair ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Somme des degrés pour sept arêtes`, prompt: r`Un graphe non orienté possède exactement $7$ arêtes. Quelle est la somme des degrés de tous ses sommets ?`, type: "qcm", options: [r`$7$`, r`$14$`, r`$21$`, r`$49$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des degrés égale à dix-sept`, prompt: r`La somme des degrés des sommets d'un graphe non orienté vaut $17$. Un tel graphe peut-il exister ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Suites réalisables à quatre sommets`, prompt: r`Parmi les suites suivantes, cocher celles qui peuvent être la suite des degrés d'un graphe simple.`, type: "multi", options: [r`$(2,2,2,2)$`, r`$(3,3,1,1)$`, r`$(3,1,1,1)$`, r`$(4,2,2,2)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Nombre d'arêtes d'après les degrés`, prompt: r`Un graphe simple possède $6$ sommets dont les degrés sont $3$, $3$, $2$, $2$, $2$, $2$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Parité du nombre de sommets impairs`, prompt: r`Dans un graphe non orienté, on compte $9$ arêtes. Combien de sommets de degré impair ce graphe possède-t-il ?`, type: "qcm", options: [r`exactement $9$`, r`un nombre pair`, r`un nombre impair`, r`toujours $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Degrés deux et quatre sur huit sommets`, prompt: r`Un graphe simple possède $8$ sommets : $5$ sommets de degré $2$ et les $3$ autres de degré $4$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Parité de la somme des degrés`, prompt: r`Dans un graphe non orienté, la somme des degrés de tous les sommets vaut $2|E|$, où $|E|$ désigne le nombre d'arêtes. Cette somme est donc toujours un nombre ... Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["pair", "paire"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur la parité`, prompt: r`Cocher les affirmations toujours vraies pour un graphe non orienté simple.`, type: "multi", options: [r`Le nombre de sommets de degré impair est pair.`, r`La somme des degrés est un nombre pair.`, r`Un graphe dont tous les sommets sont de degré pair possède un nombre pair d'arêtes.`, r`Si un graphe possède un nombre impair d'arêtes, il possède un nombre impair de sommets de degré impair.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Sommets impairs du graphe complet K9`, prompt: r`Dans le graphe complet $K_9$, combien de sommets sont de degré impair ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Deux sommets de degré un et trois autres égaux`, prompt: r`Un graphe simple à $5$ sommets possède exactement $2$ sommets de degré $1$, et les $3$ autres sommets ont tous le même degré $d$. Quelle valeur de $d$ est possible ?`, type: "qcm", options: [r`$d=1$`, r`$d=3$`, r`$d=4$`, r`$d=2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Arêtes d'un graphe cubique à n sommets`, prompt: r`Un graphe simple possède $n$ sommets, tous de degré $3$, où $n\ge 4$. Exprimer le nombre d'arêtes de ce graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/2", variable: "n" }, difficulty: 3 },
    { title: r`Poignées de main d'une soirée`, prompt: r`Lors d'une soirée, chaque invité serre la main d'exactement $3$ autres invités. On a compté au total $24$ poignées de main. Combien d'invités étaient présents ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Suites irréalisables par un graphe simple`, prompt: r`Parmi les suites suivantes, cocher celles qui ne peuvent pas être la suite des degrés d'un graphe simple.`, type: "multi", options: [r`$(3,3,1,1)$`, r`$(2,2,2,2)$`, r`$(1,1,1)$`, r`$(4,3,2,1)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Sixième sommet d'un graphe à six sommets`, prompt: r`Dans un graphe simple à $6$ sommets, $5$ sommets sont de degré $3$. Que peut-on affirmer concernant le sixième sommet ?`, type: "qcm", options: [r`il est nécessairement de degré $3$`, r`il est nécessairement de degré pair`, r`il est nécessairement de degré impair`, r`il est nécessairement isolé`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Degrés quatre ou six sur douze sommets`, prompt: r`Un graphe simple possède $12$ sommets et $30$ arêtes. Chaque sommet est de degré $4$ ou de degré $6$. Combien de sommets sont de degré $6$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Poignées de main avec un invité discret`, prompt: r`Dans une assemblée de $n$ personnes, chacune serre la main d'exactement $3$ autres personnes, sauf une qui en serre exactement $2$. On a compté $13$ poignées de main. Combien y a-t-il de personnes ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Synthèse sur les suites de degrés`, prompt: r`Cocher les affirmations vraies concernant les graphes non orientés simples.`, type: "multi", options: [r`Dans tout graphe, le nombre de sommets de degré impair est pair.`, r`Il existe un graphe simple à $4$ sommets dont les degrés sont $3,3,2,1$.`, r`La suite $(3,3,2,2,2)$ est réalisable par un graphe simple.`, r`Un graphe simple à $5$ sommets dont $4$ sommets sont de degré $3$ est nécessairement le graphe complet $K_5$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Nombre d'arêtes avec quatre sommets de degré cinq`, prompt: r`Un graphe simple possède $n$ sommets, où $n\ge 6$. Exactement $4$ sommets sont de degré $5$ et les $n-4$ autres sommets sont de degré $2$. Exprimer le nombre d'arêtes du graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n+6", variable: "n" }, difficulty: 6 },
    { title: r`Onze sommets de degrés trois ou cinq`, prompt: r`Un graphe simple à $11$ sommets dont tous les sommets sont de degré $3$ ou $5$ peut-il exister ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s4": [
    { title: r`Longueur d'une chaîne`, prompt: r`Une chaîne de longueur $5$ entre deux sommets $u$ et $v$ comporte combien d'arêtes ?`, type: "qcm", options: [r`$4$ arêtes`, r`$5$ arêtes`, r`$6$ arêtes`, r`$10$ arêtes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distance dans le chemin P6`, prompt: r`Dans le chemin $P_6$, dont les sommets $1,2,3,4,5,6$ sont reliés dans cet ordre par des arêtes, quelle est la distance entre les sommets $1$ et $6$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nom d'une chaîne fermée simple`, prompt: r`Soit une chaîne de sommets $v_0,v_1,\ldots,v_k$ telle que $v_0=v_k$ et dont tous les autres sommets sont deux à deux distincts. Une telle chaîne fermée simple s'appelle un ... Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["cycle", "un cycle"] }, difficulty: 1 },
    { title: r`Distance entre sommets opposés de C8`, prompt: r`Dans le cycle $C_8$, deux sommets $u$ et $v$ sont séparés par $4$ arêtes sur le cercle. Quelle est la distance $d(u,v)$ ?`, type: "qcm", options: [r`$3$`, r`$8$`, r`$4$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître des chaînes simples`, prompt: r`Dans un graphe dont les arêtes nécessaires existent, cocher les suites de sommets qui décrivent une chaîne simple.`, type: "multi", options: [r`$1,2,3,2$`, r`$1,2,3,4$`, r`$1,2,1,3$`, r`$1,2$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Distance dans le graphe complet K7`, prompt: r`Dans le graphe complet $K_7$, quelle est la distance entre deux sommets distincts ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Sommets et arêtes d'une chaîne de longueur 4`, prompt: r`Une chaîne de longueur $4$ entre deux sommets comporte :`, type: "qcm", options: [r`$4$ arêtes et $5$ sommets`, r`$4$ arêtes et $4$ sommets`, r`$5$ arêtes et $4$ sommets`, r`$5$ arêtes et $5$ sommets`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Distance d'un sommet à lui-même`, prompt: r`Pour tout sommet $u$ d'un graphe, combien vaut la distance $d(u,u)$ ?`, type: "short", answer: { type: "short", accepted: ["0", "zero"] }, difficulty: 2 },
    { title: r`Propriétés des chaînes et de la distance`, prompt: r`Cocher les affirmations vraies concernant les chaînes et la distance dans un graphe non orienté.`, type: "multi", options: [r`Une chaîne de longueur $k$ entre $u$ et $v$ comporte $k+1$ sommets, éventuellement répétés.`, r`La distance $d(u,v)$ est la longueur maximale d'une chaîne allant de $u$ à $v$.`, r`Si $u$ et $v$ sont connectés, alors $v$ et $u$ sont connectés.`, r`Une chaîne de longueur $0$ relie deux sommets distincts.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Distance dans le cycle C10`, prompt: r`Dans le cycle $C_{10}$, dont les sommets $1,2,\ldots,10$ sont disposés dans l'ordre sur le cercle, quelle est la distance entre les sommets $1$ et $4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Distance maximale dans le cycle C9`, prompt: r`Dans le cycle $C_9$, quelle est la valeur maximale de la distance $d(u,v)$ pour deux sommets $u$ et $v$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Distance entre deux sommets de P12`, prompt: r`Dans le chemin $P_{12}$, dont les sommets $1,2,\ldots,12$ sont reliés dans l'ordre, quelle est la distance entre les sommets $3$ et $10$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Vraies affirmations sur le cycle Cn`, prompt: r`Soit $n\ge 3$. Cocher les affirmations vraies concernant le cycle $C_n$.`, type: "multi", options: [r`Chaque sommet de $C_n$ est de degré $2$.`, r`Dans $C_n$, deux sommets distincts sont toujours à distance $1$.`, r`Le cycle $C_n$ possède exactement $n$ arêtes.`, r`Il existe dans $C_3$ une chaîne fermée simple de longueur $2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Chaînes de longueur 5 dans C12`, prompt: r`Dans le cycle $C_{12}$, deux sommets $u$ et $v$ vérifient $d(u,v)=5$. Combien de chaînes de longueur $5$ relient $u$ à $v$ dans ce cycle ?`, type: "qcm", options: [r`$2$`, r`$5$`, r`$12$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Distance dans le cycle C15`, prompt: r`Dans le cycle $C_{15}$, les sommets sont numérotés de $1$ à $15$ dans l'ordre. Quelle est la distance entre les sommets $1$ et $10$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Somme des distances dans C18`, prompt: r`Dans le cycle $C_{18}$, on fixe un sommet $u$. Quelle est la somme des distances $d(u,v)$ lorsque $v$ parcourt tous les sommets du cycle, y compris $v=u$ ?`, type: "numeric", answer: { type: "numeric", value: 81 }, difficulty: 4 },
    { title: r`Sommet à distance m dans C2m`, prompt: r`Soit $m\ge 2$ et considérons le cycle $C_{2m}$. Pour un sommet $u$ fixé, combien de sommets $v$ vérifient $d(u,v)=m$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$m$`, r`$2m$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés de la distance`, prompt: r`Dans un graphe non orienté, cocher les affirmations vraies concernant la distance.`, type: "multi", options: [r`Pour tous sommets connectés $u$ et $v$, on a $d(u,v)=d(v,u)$.`, r`On a $d(u,v)=0$ si et seulement si $u=v$.`, r`La distance $d(u,v)$ peut être strictement inférieure à la longueur de toute chaîne reliant $u$ à $v$.`, r`Si $d(u,v)=2$, alors $u$ et $v$ sont reliés par une arête.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Distance entre deux sommets d'un cycle de longueur 4`, prompt: r`Dans un graphe simple, quatre sommets distincts $a,b,c,d$ forment le cycle $a-b-c-d-a$. Quelle est la distance $d(a,d)$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Paires à distance 50 dans C100`, prompt: r`Dans le cycle $C_{100}$, combien de paires non ordonnées de sommets distincts sont à distance $50$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s5": [
    { title: r`Vocabulaire du graphe relié de bout en bout`, prompt: r`Un graphe non orienté est dit ... lorsque, pour tous sommets $u$ et $v$, il existe une chaîne allant de $u$ à $v$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["connexe"] }, difficulty: 1 },
    { title: r`Reconnaître un graphe certainement connexe`, prompt: r`Parmi les graphes suivants, lequel est certainement connexe ?`, type: "qcm", options: [r`Un graphe à $2$ sommets sans aucune arête`, r`Un graphe à $5$ sommets possédant un sommet isolé`, r`Le graphe complet à $5$ sommets`, r`Un graphe à $5$ sommets possédant seulement $3$ arêtes`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Composantes de quatre sommets isolés`, prompt: r`Un graphe est formé de $4$ sommets isolés, sans aucune arête. Combien de composantes connexes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Graphes connexes parmi quatre exemples`, prompt: r`Cocher les graphes qui sont connexes.`, type: "multi", options: [r`Le chemin $P_4$`, r`Le cycle $C_5$`, r`Le graphe formé de deux arêtes disjointes`, r`L'étoile $K_{1,4}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Minimum d'arêtes pour sept sommets connexes`, prompt: r`Un graphe connexe possède $7$ sommets. Combien d'arêtes possède-t-il au minimum ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Six sommets et quatre arêtes`, prompt: r`Soit $G$ un graphe non orienté possédant $6$ sommets et $4$ arêtes. Que peut-on affirmer ?`, type: "qcm", options: [r`$G$ est certainement connexe.`, r`$G$ n'est pas connexe.`, r`$G$ possède exactement $2$ composantes connexes.`, r`$G$ possède exactement $6$ composantes connexes.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Composantes en forme de triangles`, prompt: r`Un graphe possède $12$ sommets et chacune de ses composantes connexes est un triangle $K_3$, formé de $3$ sommets et $3$ arêtes. Combien de composantes connexes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Une seule composante connexe`, prompt: r`Un graphe non orienté $G$ possède exactement une composante connexe. Est-il connexe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Affirmations sur la connexité`, prompt: r`Cocher les affirmations vraies concernant les graphes non orientés.`, type: "multi", options: [r`Un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes.`, r`Ajouter une arête à un graphe non connexe peut le rendre connexe.`, r`Enlever une arête à un graphe connexe le déconnecte toujours.`, r`Un graphe possède toujours au moins deux composantes connexes.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Suppression d'une arête dans un graphe connexe`, prompt: r`On considère un graphe connexe à $8$ sommets. On supprime une de ses arêtes. Le graphe obtenu :`, type: "qcm", options: [r`est certainement connexe`, r`est certainement non connexe`, r`peut être connexe ou non`, r`n'a plus aucune arête`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimum d'arêtes avec quatre composantes`, prompt: r`Un graphe simple possède $10$ sommets et exactement $4$ composantes connexes. Quel est le nombre minimal d'arêtes que ce graphe peut posséder ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Nombre minimal de composantes avec cinq arêtes`, prompt: r`Un graphe non orienté possède $7$ sommets et $5$ arêtes. Combien de composantes connexes possède-t-il au minimum ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés des composantes connexes`, prompt: r`Cocher les affirmations vraies à propos des composantes connexes d'un graphe non orienté.`, type: "multi", options: [r`Deux composantes connexes distinctes n'ont aucune arête entre elles.`, r`Chaque sommet appartient à exactement une composante connexe.`, r`Une composante connexe peut être réduite à un seul sommet isolé.`, r`Deux composantes connexes distinctes peuvent partager un sommet.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum d'arêtes pour des composantes données`, prompt: r`Un graphe possède $12$ sommets. Ses composantes connexes ont pour nombres de sommets $5$, $4$, $2$ et $1$. Quel est le nombre minimal d'arêtes de ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Ajout d'une arête entre deux composantes`, prompt: r`On ajoute une arête entre deux sommets appartenant à deux composantes connexes distinctes d'un graphe $G$. Que se passe-t-il ?`, type: "qcm", options: [r`Le nombre de composantes connexes augmente de $1$.`, r`Le nombre de composantes connexes diminue de $2$.`, r`Rien ne change.`, r`Les deux composantes fusionnent en une seule composante connexe.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Composantes complètes de tailles 7, 5 et 3`, prompt: r`Un graphe simple possède $15$ sommets et exactement $3$ composantes connexes, qui sont respectivement les graphes complets $K_7$, $K_5$ et $K_3$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 4 },
    { title: r`Encadrement du nombre de composantes`, prompt: r`Un graphe simple possède $8$ sommets, $6$ arêtes et n'est pas connexe. Entre quelles valeurs le nombre de composantes connexes peut-il varier ?`, type: "qcm", options: [r`entre $2$ et $5$`, r`entre $1$ et $8$`, r`exactement $2$`, r`entre $2$ et $4$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Connexité et nombre d'arêtes`, prompt: r`Cocher les affirmations vraies pour un graphe non orienté à $n$ sommets.`, type: "multi", options: [r`Si le graphe est connexe, alors il possède au moins $n-1$ arêtes.`, r`S'il possède au moins $n-1$ arêtes, alors il est connexe.`, r`Un graphe à $n$ sommets sans aucune arête possède $n$ composantes connexes.`, r`Si le graphe n'est pas connexe, il possède au moins deux composantes connexes.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Maximum d'arêtes d'un graphe non connexe`, prompt: r`Quel est le nombre maximal d'arêtes que peut posséder un graphe simple non connexe à $10$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 6 },
    { title: r`Degré minimal et connexité`, prompt: r`Un graphe simple à $6$ sommets est tel que chacun de ses sommets est de degré au moins $3$. Ce graphe est-il nécessairement connexe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p1-s6": [
    { title: r`Coefficient de la matrice d'adjacence`, prompt: r`Dans la matrice d'adjacence $M$ d'un graphe non orienté simple à $n$ sommets, le coefficient $(M)_{ij}$ pour $i\ne j$ vaut :`, type: "qcm", options: [r`le degré du sommet $i$.`, r`$1$ si $\{i,j\}$ est une arête, et $0$ sinon.`, r`toujours $1$.`, r`le nombre de chaînes de longueur $2$ allant de $i$ à $j$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient $(M^2)_{1,3}$ dans un chemin`, prompt: r`Soit $G$ le graphe de sommets $S=\{1,2,3,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$. Que vaut le coefficient $(M^2)_{1,3}$, où $M$ est la matrice d'adjacence de $G$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Coefficient diagonal de la matrice d'adjacence`, prompt: r`Soit $G$ un graphe non orienté simple à $n$ sommets et $M$ sa matrice d'adjacence. Que vaut le coefficient diagonal $(M)_{ii}$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Propriétés de la matrice d'adjacence`, prompt: r`Soit $G$ un graphe non orienté simple à $n$ sommets et $M$ sa matrice d'adjacence. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$M$ est symétrique, à coefficients $0$ ou $1$, avec des $0$ sur la diagonale.`, r`$M$ est une matrice dont tous les coefficients valent $1$ sauf ceux de la diagonale qui sont nuls.`, r`$M$ est antisymétrique : $(M)_{ij}=-(M)_{ji}$ pour tous $i,j$.`, r`$M$ possède des $1$ sur la diagonale et des $0$ ailleurs.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre minimal d'arêtes d'un graphe connexe`, prompt: r`Un graphe non orienté simple connexe à $n$ sommets ($n\ge 2$) possède au moins :`, type: "qcm", options: [r`$n$ arêtes.`, r`$\frac{n(n-1)}{2}$ arêtes.`, r`$n-1$ arêtes.`, r`$n+1$ arêtes.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Chaînes de longueur 3 dans le cycle $C_4$`, prompt: r`Soit $G$ le cycle $C_4$, de sommets $\{1,2,3,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$. Combien y a-t-il de chaînes de longueur $3$ allant du sommet $1$ au sommet $2$, c'est-à-dire que vaut $(M^3)_{1,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Chaînes de longueur 2 entre deux sommets`, prompt: r`Soit $G$ le graphe de sommets $S=\{1,2,3,4,5\}$ et d'arêtes $\{1,2\}$, $\{1,3\}$, $\{1,4\}$, $\{2,3\}$, $\{3,4\}$, $\{4,5\}$. Combien y a-t-il de chaînes de longueur $2$ allant du sommet $2$ au sommet $4$, c'est-à-dire que vaut $(M^2)_{2,4}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Borne sur la longueur dans la propriété`, prompt: r`Soit $G$ un graphe non orienté à $n$ sommets, de matrice d'adjacence $M$. D'après la propriété du cours, $G$ est connexe si et seulement si, pour tout couple de sommets $(i,j)$, il existe un entier $k\le \ldots$ tel que $(M^k)_{ij}>0$. Donner la borne manquante en fonction de $n$.`, type: "short", answer: { type: "short", accepted: ["n-1"] }, difficulty: 2 },
    { title: r`Signification de $(M^2)_{ij}>0$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe non orienté et $i\ne j$ deux sommets. Que signifie l'inégalité $(M^2)_{ij}>0$ ?`, type: "qcm", options: [r`Il existe au moins une chaîne de longueur $2$ entre les sommets $i$ et $j$.`, r`Il existe exactement $2$ chaînes de longueur $2$ entre $i$ et $j$.`, r`Les sommets $i$ et $j$ sont reliés par une arête.`, r`Les sommets $i$ et $j$ possèdent au moins deux voisins communs dans le graphe.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Matrices d'adjacence de graphes simples`, prompt: r`Cocher les matrices qui peuvent être la matrice d'adjacence d'un graphe non orienté simple.`, type: "multi", options: [r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Calcul de $(M^3)_{1,2}$`, prompt: r`Soit $G$ le graphe de sommets $S=\{1,2,3,4\}$ dont la matrice d'adjacence est
$$M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}.$$
Que vaut le coefficient $(M^3)_{1,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Borne sur la longueur $k$`, prompt: r`Soit $G$ un graphe non orienté connexe à $n$ sommets et $M$ sa matrice d'adjacence. D'après la propriété du cours, pour tout couple de sommets $(i,j)$, il existe un entier $k$ tel que $(M^k)_{ij}>0$ avec :`, type: "qcm", options: [r`$k\le n-2$.`, r`$k\ge n$.`, r`$k\ge n-1$.`, r`$k\le n-1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés des puissances de la matrice d'adjacence`, prompt: r`Soit $G$ un graphe non orienté simple à $n$ sommets et $M$ sa matrice d'adjacence. Cocher les affirmations vraies.`, type: "multi", options: [r`Le coefficient $(M^k)_{ij}$ est le nombre de chaînes de longueur $k$ allant de $i$ à $j$.`, r`La matrice $M$ est symétrique.`, r`Si $(M^k)_{ij}>0$, alors la distance $d(i,j)$ est égale à $k$.`, r`Les coefficients de la diagonale de $M$ sont nuls.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Chaînes de longueur 3 dans le cycle $C_5$`, prompt: r`Soit $G$ le cycle $C_5$, de sommets $\{1,2,3,4,5\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,5\}$, $\{5,1\}$. Combien y a-t-il de chaînes de longueur $3$ allant du sommet $1$ au sommet $2$, c'est-à-dire que vaut $(M^3)_{1,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Chaînes de longueur 3 dans le cycle $C_6$`, prompt: r`Soit $G$ le cycle $C_6$, de sommets $\{1,2,3,4,5,6\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,5\}$, $\{5,6\}$, $\{6,1\}$. Que vaut le coefficient $(M^3)_{1,4}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Coefficient $(M^2)_{ij}$ dans le graphe complet $K_n$`, prompt: r`Soit $n\ge 2$ un entier et $G$ le graphe complet $K_n$, de matrice d'adjacence $M$. Pour deux sommets distincts $i$ et $j$, exprimer le coefficient $(M^2)_{ij}$ en fonction de $n$. Donner l'expression développée et réduite.`, type: "expression", answer: { type: "expression", expected: "n-2", variable: "n" }, difficulty: 4 },
    { title: r`Coefficient $(M^4)_{1,3}$ dans le cycle $C_4$`, prompt: r`Soit $G$ le cycle $C_4$, de sommets $\{1,2,3,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$, et $M$ sa matrice d'adjacence. Que vaut le coefficient $(M^4)_{1,3}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Connexité et puissances de $M$`, prompt: r`Soit $G$ un graphe non orienté simple à $n$ sommets et $M$ sa matrice d'adjacence. Cocher les affirmations vraies.`, type: "multi", options: [r`Si $G$ est connexe, alors pour tout couple $(i,j)$ il existe un entier $k\le n-1$ tel que $(M^k)_{ij}>0$.`, r`Si $(M^k)_{ij}>0$ pour un entier $k$, alors la distance entre $i$ et $j$ est égale à $k$.`, r`Si $G$ n'est pas connexe, il existe deux sommets $i$ et $j$ tels que $(M^k)_{ij}=0$ pour tout entier $k\ge 1$.`, r`Si $G$ est connexe, alors $(M^{n-1})_{ij}>0$ pour tout couple de sommets $(i,j)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Matrice d'adjacence d'un graphe non connexe`, prompt: r`Soit $G$ un graphe non orienté non connexe et $M$ sa matrice d'adjacence. Quitte à numéroter les sommets convenablement, en regroupant ceux de chaque composante connexe, la matrice $M$ se présente sous la forme :`, type: "qcm", options: [r`d'une matrice nulle.`, r`d'une matrice diagonale par blocs, chaque bloc étant la matrice d'adjacence d'une composante connexe.`, r`d'une matrice triangulaire supérieure dont tous les coefficients situés au-dessus de la diagonale valent $1$.`, r`d'une matrice dont tous les coefficients hors de la diagonale valent $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Coefficient $(M^4)_{1,2}$ dans le graphe complet $K_4$`, prompt: r`Soit $G$ le graphe complet $K_4$, de sommets $\{1,2,3,4\}$, et $M$ sa matrice d'adjacence. Que vaut le coefficient $(M^4)_{1,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p2-s0": [
    { title: r`Objet composant l'ensemble des arcs`, prompt: r`Dans la définition d'un graphe orienté $G=(S,\mathcal{A})$, chaque élément de l'ensemble $\mathcal{A}$ est :`, type: "qcm", options: [r`une paire non ordonnée de sommets`, r`un couple ordonné de sommets`, r`un sommet isolé du graphe`, r`un nombre réel appelé poids`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre d'arcs d'un graphe donné`, prompt: r`Soit le graphe orienté d'ensemble de sommets $S=\{1,2,3\}$ et d'ensemble d'arcs $\mathcal{A}=\{(1,2),(2,1),(2,3)\}$. Combien ce graphe possède-t-il d'arcs ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Vocabulaire de l'arc $(u,u)$`, prompt: r`On considère un arc de la forme $(u,u)$, où $u$ est un sommet du graphe. Par quel mot appelle-t-on un tel arc ?`, type: "short", answer: { type: "short", accepted: ["boucle", "une boucle"] }, difficulty: 1 },
    { title: r`Extrémité de l'arc $(3,1)$`, prompt: r`Dans un graphe orienté, l'arc $(3,1)$ a pour extrémité :`, type: "qcm", options: [r`le sommet $3$`, r`le couple $\{1,3\}$`, r`le sommet $1$`, r`aucun sommet, un arc n'a pas d'extrémité`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître des graphes orientés simples`, prompt: r`Parmi les graphes orientés suivants, cocher ceux qui sont simples.`, type: "multi", options: [r`$S=\{1,2\}$ et $\mathcal{A}=\{(1,2),(2,1)\}$`, r`$S=\{1,2\}$ et $\mathcal{A}=\{(1,1),(1,2)\}$`, r`$S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(1,2),(2,3)\}$`, r`$S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(2,3),(3,1)\}$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Maximum d'arcs à quatre sommets`, prompt: r`Quel est le nombre maximal d'arcs que peut posséder un graphe orienté simple ayant $4$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Comparaison des arcs $(1,2)$ et $(2,1)$`, prompt: r`Dans un graphe orienté, que peut-on dire des arcs $(1,2)$ et $(2,1)$ ?`, type: "qcm", options: [r`Ils sont identiques car ils relient les mêmes sommets.`, r`Ce sont deux arcs distincts, de sens contraires.`, r`Ils forment ensemble une boucle sur le sommet $1$.`, r`Ils ne peuvent jamais appartenir à un même graphe simple.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Simplicité malgré des arcs multiples`, prompt: r`Un graphe orienté $G=(S,\mathcal{A})$ possède deux arcs distincts allant du même sommet $u$ vers le même sommet $v$, mais aucune boucle. Est-il simple ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Arcs $(i,j)$ avec $i<j$ sur cinq sommets`, prompt: r`Soit $S=\{1,2,3,4,5\}$. On considère le graphe orienté dont les arcs sont tous les couples $(i,j)$ de $S^2$ tels que $i<j$. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Vocabulaire et propriétés d'un graphe orienté`, prompt: r`Cocher les affirmations vraies concernant les graphes orientés.`, type: "multi", options: [r`Dans l'arc $(u,v)$, $u$ est l'origine et $v$ est l'extrémité.`, r`Un graphe orienté simple peut contenir une boucle.`, r`Un graphe orienté simple ne peut pas avoir deux arcs de même origine et de même extrémité.`, r`Dans un graphe orienté, l'arc $(u,v)$ est le même arc que l'arc $(v,u)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Analyser la simplicité d'un graphe à trois sommets`, prompt: r`Soit $S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(1,3),(2,1),(3,1)\}$. Que peut-on dire du graphe orienté $(S,\mathcal{A})$ ?`, type: "qcm", options: [r`Il est simple, car il ne contient ni boucle ni arcs multiples.`, r`Il n'est pas simple, car il contient la boucle $(1,1)$.`, r`Il n'est pas simple, car les arcs $(1,2)$ et $(2,1)$ ont les mêmes extrémités.`, r`Il n'est pas simple, car il possède quatre arcs.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Ajout d'un huitième sommet à un graphe simple`, prompt: r`Un graphe orienté simple à $7$ sommets contient le nombre maximal d'arcs possible. On ajoute un huitième sommet et, dans chaque sens, un arc entre ce nouveau sommet et chacun des sept sommets déjà présents. Combien d'arcs le graphe possède-t-il désormais ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 3 },
    { title: r`Vérifier les caractéristiques d'un graphe à quatre sommets`, prompt: r`Soit $G$ le graphe orienté de sommets $S=\{1,2,3,4\}$ et d'arcs $\mathcal{A}=\{(1,2),(2,3),(3,1),(3,4),(4,2)\}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$(2,1)$ est un arc de $G$.`, r`$G$ est un graphe orienté simple.`, r`Le graphe contient la boucle $(3,3)$.`, r`Le graphe possède exactement $5$ arcs.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Maximum d'arcs en fonction du nombre de sommets`, prompt: r`Soit $n$ un entier tel que $n\ge 2$. Un graphe orienté simple possède $n$ sommets. Donner, en fonction de $n$, le nombre maximal d'arcs que peut contenir ce graphe.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)", variable: "n" }, difficulty: 4 },
    { title: r`Dénombrer les graphes orientés simples à deux sommets`, prompt: r`Combien y a-t-il de graphes orientés simples distincts ayant pour ensemble de sommets $S=\{1,2\}$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dénombrer les graphes orientés simples à trois sommets`, prompt: r`Combien y a-t-il de graphes orientés simples distincts ayant pour ensemble de sommets $S=\{1,2,3\}$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 4 },
    { title: r`Maximum d'arcs à dix sommets`, prompt: r`On considère un graphe orienté simple à $10$ sommets. Quel est le nombre maximal d'arcs de ce graphe ?`, type: "qcm", options: [r`$45$`, r`$90$`, r`$100$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Arcs entre sommets de parités différentes`, prompt: r`Soit $S=\{1,2,3,4\}$. On construit le graphe orienté $G$ dont les arcs sont les couples $(i,j)$ de $S^2$ tels que $i\ne j$ et $i+j$ soit impair. Combien d'arcs possède $G$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Simplicité du graphe des couples distincts`, prompt: r`Soit $S=\{1,2,3\}$ et $\mathcal{A}$ l'ensemble de tous les couples $(i,j)$ de $S^2$ tels que $i\ne j$. Le graphe orienté $(S,\mathcal{A})$ est-il simple ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Comparer $m_n$ à quelques valeurs`, prompt: r`Pour $n\ge 2$, on note $m_n$ le nombre maximal d'arcs d'un graphe orienté simple à $n$ sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`$m_3=6$`, r`$m_4=16$`, r`$m_5=20$`, r`$m_n=2n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p2-s1": [
    { title: r`Définition du degré sortant`, prompt: r`Soit $v$ un sommet d'un graphe orienté $G=(S,\mathcal{A})$. Le degré sortant $d^+(v)$ est :`, type: "qcm", options: [r`le nombre d'arcs dont $v$ est l'extrémité`, r`le nombre d'arcs dont $v$ est l'origine`, r`le nombre de sommets reliés à $v$ par un arc`, r`le nombre total d'arcs du graphe`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Degré sortant d'un sommet`, prompt: r`On considère le graphe orienté de sommets $S=\{1,2,3\}$ et d'arcs $\mathcal{A}=\{(1,2),(1,3),(2,3),(3,1)\}$. Que vaut le degré sortant du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Degré entrant d'un sommet`, prompt: r`Soit le graphe orienté de sommets $S=\{1,2,3,4\}$ et d'arcs $\mathcal{A}=\{(1,2),(3,2),(4,2),(2,1)\}$. Que vaut le degré entrant du sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Somme des degrés sortants d'un graphe à cinq arcs`, prompt: r`Soit $G$ un graphe orienté possédant exactement $5$ arcs. Que vaut la somme des degrés sortants de tous les sommets de $G$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Propriétés des degrés d'un graphe orienté`, prompt: r`Cocher les affirmations vraies pour un graphe orienté quelconque.`, type: "multi", options: [r`Le degré entrant de $v$ compte les arcs dont $v$ est l'origine.`, r`Chaque arc contribue pour $1$ à la somme des degrés sortants.`, r`La somme des degrés sortants peut être différente de la somme des degrés entrants.`, r`Une boucle $(v,v)$ augmente de $1$ le degré sortant et de $1$ le degré entrant de $v$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Somme d'un degré sortant et d'un degré entrant`, prompt: r`Soit le graphe orienté de sommets $S=\{1,2,3,4\}$ et d'arcs $\mathcal{A}=\{(1,2),(1,3),(2,4),(3,2),(4,1),(4,3)\}$. Calculer $d^+(1)+d^-(1)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Somme des degrés sortants pour sept arcs`, prompt: r`Un graphe orienté possède $7$ arcs. Que vaut la somme des degrés sortants de tous ses sommets ?`, type: "qcm", options: [r`$7$`, r`$14$`, r`$3{,}5$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Effet des boucles sur les degrés`, prompt: r`On considère le graphe orienté de sommets $S=\{1,2,3\}$ et d'arcs $\mathcal{A}=\{(1,1),(1,2),(2,1),(2,2),(3,1)\}$. Calculer $d^+(2)+d^-(2)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Rôle d'une boucle dans les degrés`, prompt: r`Cocher les affirmations vraies concernant les degrés d'un graphe orienté.`, type: "multi", options: [r`Une boucle $(v,v)$ compte dans le degré sortant de $v$.`, r`Une boucle $(v,v)$ ne compte pas dans le degré entrant de $v$.`, r`Un arc $(u,v)$ avec $u\ne v$ augmente $d^+(u)$ et $d^-(v)$ chacun de $1$.`, r`La somme des degrés entrants vaut le double du nombre d'arcs.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Égalité des sommes de degrés`, prompt: r`Peut-on trouver un graphe orienté dont la somme des degrés sortants vaut $8$ et la somme des degrés entrants vaut $7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Nombre d'arcs à partir des degrés sortants`, prompt: r`Un graphe orienté possède $5$ sommets dont les degrés sortants sont $3$, $2$, $1$, $0$ et $2$. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Retrouver la somme des degrés sortants`, prompt: r`Dans un graphe orienté, la somme des degrés entrants de tous les sommets vaut $18$. Que vaut la somme des degrés sortants ?`, type: "qcm", options: [r`$9$`, r`$36$`, r`$18$`, r`on ne peut pas la déterminer`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des degrés sortants et entrants réunis`, prompt: r`Un graphe orienté possède exactement $7$ arcs. Calculer la somme $\sum_{v\in S}\big(d^+(v)+d^-(v)\big)$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Somme des degrés sortants d'un graphe complet orienté`, prompt: r`Soit $n\ge 2$. On considère le graphe orienté simple dont l'ensemble des arcs est formé de tous les couples $(u,v)$ de sommets distincts. Donner, en fonction de $n$, la somme des degrés sortants de tous les sommets.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)", variable: "n" }, difficulty: 4 },
    { title: r`Analyse des degrés d'un graphe avec boucle`, prompt: r`Soit le graphe orienté de sommets $S=\{1,2,3,4\}$ et d'arcs $\mathcal{A}=\{(1,2),(2,1),(2,3),(3,4),(4,2),(4,4)\}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$d^+(2)=2$`, r`$d^-(2)=3$`, r`Le graphe possède un sommet isolé.`, r`Le graphe possède une boucle.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Degré sortant commun dans un graphe régulier`, prompt: r`Un graphe orienté simple à $6$ sommets possède exactement $18$ arcs, et tous ses sommets ont le même degré sortant $d$. Calculer $d$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Suites de degrés sortants compatibles`, prompt: r`Dans un graphe orienté simple à $4$ sommets, chaque sommet a un degré sortant compris entre $0$ et $3$. Cocher les suites de degrés sortants qui peuvent être celle d'un tel graphe.`, type: "multi", options: [r`$(3,3,3,3)$`, r`$(4,1,1,0)$`, r`$(3,3,3,1)$`, r`$(4,2,2,2)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Nombre d'arcs d'un graphe régulier à dix sommets`, prompt: r`Un graphe orienté possède $10$ sommets, chacun de degré sortant $3$ et de degré entrant $3$. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 5 },
    { title: r`Graphe simple dont tous les sommets ont le degré sortant maximal`, prompt: r`Soit $n\ge 2$. Dans un graphe orienté simple à $n$ sommets, chaque sommet a le degré sortant maximal possible $n-1$. Combien d'arcs possède le graphe ?`, type: "qcm", options: [r`$\dfrac{n(n-1)}{2}$`, r`$n-1$`, r`$n^2$`, r`$n(n-1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Égalité fondamentale des degrés`, prompt: r`Dans tout graphe orienté $G=(S,\mathcal{A})$, la somme $\sum_{v\in S}d^+(v)$ des degrés sortants est-elle toujours égale à la somme $\sum_{v\in S}d^-(v)$ des degrés entrants ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p2-s2": [
    { title: r`Définition d'un chemin de longueur $k$`, prompt: r`Dans un graphe orienté, un chemin de longueur $k$ de $u$ à $v$ est :`, type: "qcm", options: [r`une suite de $k$ sommets distincts reliant $u$ à $v$`, r`une suite de $k+1$ arcs deux à deux distincts reliant $u$ à $v$`, r`une suite d'arcs $v_0\to v_1\to\cdots\to v_k$ avec $v_0=u$ et $v_k=v$`, r`un circuit passant par les sommets $u$ et $v$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Longueur du plus court chemin`, prompt: r`On considère le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,4)$ et $(4,2)$. Quelle est la longueur du plus court chemin allant de $1$ à $4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Vocabulaire du chemin fermé`, prompt: r`Comment appelle-t-on un chemin $v_0\to v_1\to\cdots\to v_k$ tel que $v_0=v_k$ ? Donner le mot ou l'expression usuelle.`, type: "short", answer: { type: "short", accepted: ["circuit", "un circuit", "chemin ferme"] }, difficulty: 1 },
    { title: r`Longueur d'un circuit dans un triangle`, prompt: r`Le graphe orienté $G$ a pour arcs $(1,2)$, $(2,3)$ et $(3,1)$. Quelle est la longueur du plus court circuit partant du sommet $1$ et y revenant ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Propriétés d'un chemin et d'un circuit`, prompt: r`Cocher les affirmations vraies concernant les chemins d'un graphe orienté.`, type: "multi", options: [r`Dans un chemin, les sommets peuvent se répéter.`, r`Un circuit est un chemin dont l'origine et l'extrémité sont distinctes.`, r`Un chemin de longueur $0$ relie un sommet à lui-même.`, r`La longueur d'un chemin est le nombre de sommets qu'il traverse.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Compter les chemins de longueur $2$`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(1,3)$, $(3,4)$ et $(2,4)$, combien existe-t-il de chemins de longueur $2$ allant de $1$ à $4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Définition de la forte connexité`, prompt: r`Un graphe orienté $G$ est dit fortement connexe si :`, type: "qcm", options: [r`pour tous sommets $u$ et $v$, il existe un chemin de $u$ vers $v$`, r`pour tous sommets $u$ et $v$, il existe un arc de $u$ vers $v$`, r`le graphe obtenu en oubliant l'orientation des arcs est connexe`, r`il possède un circuit passant par tous ses sommets`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reconnaître la forte connexité`, prompt: r`Soit $G$ le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$ et $(3,4)$. Ce graphe est-il fortement connexe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Plus court chemin entre deux sommets`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$, $(1,4)$ et $(4,3)$, quelle est la longueur du plus court chemin allant de $4$ à $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reconnaître des graphes fortement connexes`, prompt: r`Cocher les graphes orientés qui sont fortement connexes.`, type: "multi", options: [r`$S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(2,3),(3,1)\}$`, r`$S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(2,1),(2,3),(3,2)\}$`, r`$S=\{1,2,3,4\}$ et $\mathcal{A}=\{(1,2),(2,3),(3,4)\}$`, r`$S=\{1,2,3,4\}$ et $\mathcal{A}=\{(1,2),(2,1),(3,4),(4,1)\}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Compter les chemins de longueur $3$`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(1,3)$, $(2,3)$, $(2,4)$, $(3,2)$, $(3,4)$ et $(4,2)$, combien existe-t-il de chemins de longueur $3$ allant de $1$ à $4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Connexité faible sans forte connexité`, prompt: r`Soit le graphe orienté d'arcs $(1,2)$, $(2,3)$ et $(1,3)$. Que peut-on dire de sa connexité ?`, type: "qcm", options: [r`Il est fortement connexe.`, r`Il est faiblement connexe mais pas fortement connexe.`, r`Il n'est ni faiblement ni fortement connexe.`, r`Il est fortement connexe car le sommet $3$ est atteignable depuis le sommet $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Implications entre forte et faible connexité`, prompt: r`Cocher les affirmations vraies concernant la connexité d'un graphe orienté.`, type: "multi", options: [r`Tout graphe orienté fortement connexe est faiblement connexe.`, r`Tout graphe orienté faiblement connexe est fortement connexe.`, r`Le graphe orienté d'arcs $(1,2),(2,3),(3,1)$ est fortement connexe.`, r`Dans un graphe fortement connexe à deux sommets, il existe au moins un sommet sans arc entrant.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus court chemin dans un graphe à quatre sommets`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$, $(3,4)$ et $(4,2)$, quelle est la longueur du plus court chemin allant de $4$ à $1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Vérifier la forte connexité par les chemins`, prompt: r`Soit $G$ le graphe orienté de sommets $S=\{1,2,3\}$ et d'arcs $\mathcal{A}=\{(1,2),(2,1),(2,3),(3,2)\}$. Ce graphe est-il fortement connexe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Chemins de longueur $3$ dans un graphe complet orienté`, prompt: r`On considère le graphe orienté simple complet à trois sommets $\{1,2,3\}$ : ses arcs sont tous les couples $(u,v)$ de sommets distincts. Combien existe-t-il de chemins de longueur $3$ allant de $1$ à $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Nombre minimal d'arcs d'un graphe fortement connexe`, prompt: r`Soit $n\ge 2$. Quel est le nombre minimal d'arcs que doit posséder un graphe orienté fortement connexe à $n$ sommets ?`, type: "qcm", options: [r`$n-1$`, r`$\dfrac{n}{2}$`, r`$n$`, r`$n^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Minimum d'arcs pour cinq sommets`, prompt: r`Quel est le nombre minimal d'arcs d'un graphe orienté fortement connexe possédant $5$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Analyser un graphe fortement connexe à quatre sommets`, prompt: r`Soit $G$ le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$, $(3,4)$ et $(4,2)$. Cocher les affirmations vraies.`, type: "multi", options: [r`$G$ est fortement connexe.`, r`Le graphe constitué des arcs $(1,2)$, $(2,3)$, $(3,1)$, $(3,4)$ et $(4,2)$ est faiblement connexe.`, r`Le chemin $1\to 2\to 3\to 1\to 2$ est un circuit.`, r`Le plus court chemin de $4$ à $1$ a pour longueur $2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Sommet sans arc sortant et forte connexité`, prompt: r`Un graphe orienté fortement connexe possédant au moins deux sommets peut-il avoir un sommet $v$ tel que $d^+(v)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p2-s3": [
    { title: r`Signification du coefficient $m_{ij}$`, prompt: r`Soit $G$ un graphe orienté à $r$ sommets numérotés $1,2,\dots,r$, de matrice d'adjacence $M=(m_{ij})$. Le coefficient $m_{ij}$ est :`, type: "qcm", options: [r`le nombre de chemins de longueur $2$ allant de $i$ vers $j$`, r`le nombre d'arcs allant du sommet $i$ vers le sommet $j$`, r`la somme des degrés des sommets $i$ et $j$`, r`le nombre d'arcs allant du sommet $j$ vers le sommet $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Lire un coefficient de la matrice`, prompt: r`Le graphe orienté $G$ a pour sommets $S=\{1,2,3\}$ et pour arcs $(1,2)$, $(2,3)$ et $(3,1)$. Que vaut le coefficient $m_{31}$ de sa matrice d'adjacence ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Coefficient avec arcs multiples`, prompt: r`Le graphe orienté $G$ a pour sommets $S=\{1,2,3\}$ et pour arcs $(1,2)$, $(1,2)$, $(2,1)$ et $(1,3)$. Que vaut le coefficient $m_{12}$ de sa matrice d'adjacence ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Diagonale d'un graphe orienté simple`, prompt: r`Pour un graphe orienté simple, que vaut le coefficient diagonal $m_{ii}$ de la matrice d'adjacence ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Propriétés de la matrice d'un graphe orienté simple`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté simple. Cocher les affirmations vraies.`, type: "multi", options: [r`Tous les coefficients de $M$ sont égaux à $0$ ou à $1$.`, r`La diagonale de $M$ est nulle.`, r`La matrice $M$ est toujours symétrique.`, r`Le coefficient $m_{ij}$ compte les arcs allant de $j$ vers $i$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nombre d'arcs lus dans une matrice donnée`, prompt: r`On considère la matrice $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \end{pmatrix}$, matrice d'adjacence d'un graphe orienté $G$. Combien d'arcs possède $G$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Matrice d'adjacence d'un graphe non orienté simple`, prompt: r`La matrice d'adjacence d'un graphe non orienté simple est :`, type: "qcm", options: [r`symétrique, à coefficients $0$ ou $1$, avec des $1$ sur la diagonale`, r`antisymétrique, à diagonale nulle`, r`symétrique, à coefficients $0$ ou $1$, et de diagonale nulle`, r`quelconque, à diagonale nulle uniquement`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compter les $1$ d'une matrice symétrique`, prompt: r`Un graphe non orienté simple a pour sommets $S=\{1,2,3,4\}$ et pour arêtes $\{1,2\}$, $\{2,3\}$, $\{1,3\}$ et $\{3,4\}$. Combien de coefficients égaux à $1$ comporte sa matrice d'adjacence ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Reconnaître la simplicité d'après la matrice`, prompt: r`Un graphe orienté à deux sommets a pour matrice d'adjacence $M=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. Ce graphe est-il simple ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Matrices de graphes orientés simples`, prompt: r`Cocher les matrices qui peuvent être la matrice d'adjacence d'un graphe orienté simple à trois sommets.`, type: "multi", options: [r`$\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Nombre d'arcs d'un graphe avec boucle`, prompt: r`La matrice $M=\begin{pmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Combien d'arcs possède $G$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Retrouver la matrice d'un graphe orienté`, prompt: r`Le graphe orienté $G$ a pour sommets $S=\{1,2,3\}$ et pour arcs $(1,2)$, $(2,3)$, $(3,1)$ et $(1,3)$. Quelle est sa matrice d'adjacence ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de $1$ dans la matrice d'un graphe non orienté`, prompt: r`Soit $G$ un graphe non orienté simple possédant $m$ arêtes. Combien de coefficients de sa matrice d'adjacence sont égaux à $1$ ?`, type: "expression", answer: { type: "expression", expected: "2*m", variable: "m" }, difficulty: 4 },
    { title: r`Matrice du graphe orienté complet`, prompt: r`On considère le graphe orienté simple complet à $5$ sommets : ses arcs sont tous les couples $(i,j)$ de sommets distincts. Combien de coefficients égaux à $1$ comporte sa matrice d'adjacence ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Lire les arcs d'une matrice donnée`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté $G$ à quatre sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`Le graphe $G$ possède $5$ arcs.`, r`Il existe un arc allant du sommet $3$ vers le sommet $1$.`, r`Le coefficient $m_{24}$ vaut $1$.`, r`Le graphe $G$ possède une boucle.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Compter les $1$ pour un graphe non orienté complet`, prompt: r`Le graphe non orienté complet à $6$ sommets a pour arêtes toutes les paires de sommets distincts. Combien de coefficients égaux à $1$ comporte sa matrice d'adjacence ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Somme des coefficients d'une matrice d'adjacence`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté à $r$ sommets. La somme de tous les coefficients de $M$ est égale à :`, type: "qcm", options: [r`le nombre de sommets du graphe`, r`le nombre de chemins de longueur $2$ du graphe`, r`$r^2$`, r`le nombre d'arcs du graphe`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Dénombrer les matrices d'adjacence à quatre sommets`, prompt: r`Combien y a-t-il de matrices d'adjacence distinctes de graphes orientés simples ayant pour ensemble de sommets $S=\{1,2,3,4\}$ ?`, type: "numeric", answer: { type: "numeric", value: 4096 }, difficulty: 5 },
    { title: r`Matrice d'un graphe avec boucle et arcs multiples`, prompt: r`Soit $G$ le graphe orienté de sommets $S=\{1,2,3\}$ et d'arcs $(1,1)$, $(1,2)$, $(1,2)$ et $(2,3)$. Sa matrice d'adjacence est notée $M=(m_{ij})$. Cocher les affirmations vraies.`, type: "multi", options: [r`$m_{11}=1$`, r`$m_{12}=2$`, r`$M$ est la matrice d'adjacence d'un graphe orienté simple.`, r`La somme de tous les coefficients de $M$ vaut $3$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Dénombrer les graphes non orientés simples à quatre sommets`, prompt: r`Combien y a-t-il de matrices d'adjacence distinctes de graphes non orientés simples ayant pour ensemble de sommets $S=\{1,2,3,4\}$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p2-s4": [
    { title: r`Lecture d'une ligne de la matrice`, prompt: r`Soit $M=(m_{ij})$ la matrice d'adjacence d'un graphe orienté. La somme des coefficients de la ligne $i$, $\sum_{j} m_{ij}$, est égale à :`, type: "qcm", options: [r`le degré entrant $d^-(i)$ du sommet $i$`, r`le degré sortant $d^+(i)$ du sommet $i$`, r`le nombre total d'arcs du graphe`, r`la somme des degrés de tous les sommets`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Degré sortant lu sur une ligne`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Que vaut le degré sortant $d^+(2)$ du sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Degré entrant lu sur une colonne`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Que vaut le degré entrant $d^-(1)$ du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Somme d'une ligne et degré sortant`, prompt: r`Pour un graphe orienté de matrice d'adjacence $M$, la somme des coefficients de la ligne $i$ de $M$ est le degré ... du sommet $i$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["sortant", "degre sortant"] }, difficulty: 1 },
    { title: r`Propriétés de lecture de la matrice`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté $G$. Cocher les affirmations vraies.`, type: "multi", options: [r`La somme de la ligne $i$ de $M$ vaut $d^+(i)$.`, r`La somme de la colonne $j$ de $M$ vaut $d^-(j)$.`, r`La somme de tous les coefficients de $M$ vaut le double du nombre d'arcs.`, r`La somme de la ligne $i$ de $M$ vaut le degré entrant $d^-(i)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nombre total d'arcs par la somme des lignes`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Combien d'arcs possède $G$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Degré d'un sommet d'un graphe non orienté`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe non orienté simple. Le degré du sommet $i$ est égal à :`, type: "qcm", options: [r`la somme des coefficients de la colonne $i$ de $M$`, r`le coefficient diagonal $m_{ii}$ de $M$`, r`la somme des coefficients de la ligne $i$ de $M$`, r`le nombre total de sommets du graphe`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ligne de la transposée`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Le graphe $G'$ obtenu en renversant tous les arcs a pour matrice d'adjacence $M^{\mathsf{T}}$. Que vaut la somme de la ligne $2$ de $M^{\mathsf{T}}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Égalité ligne et colonne pour un graphe non orienté`, prompt: r`Dans un graphe non orienté de matrice d'adjacence $M$, la somme de la ligne $i$ et la somme de la colonne $i$ de $M$ sont-elles toujours égales ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Transposition et lecture des degrés`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M$, et $G'$ le graphe obtenu en renversant tous les arcs, de matrice $M^{\mathsf{T}}$. Cocher les affirmations vraies.`, type: "multi", options: [r`La somme de la ligne $i$ de $M^{\mathsf{T}}$ est égale à la somme de la colonne $i$ de $M$.`, r`Le degré sortant de $i$ dans $G'$ est égal au degré entrant de $i$ dans $G$.`, r`La somme de tous les coefficients de $M^{\mathsf{T}}$ est le double de celle de $M$.`, r`$M^{\mathsf{T}}$ est toujours symétrique.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Écart entre degré sortant et degré entrant`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Calculer $d^+(3)-d^-(3)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Matrice du graphe renversé`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M$. Le graphe obtenu en renversant tous les arcs (chaque arc $i\to j$ devient $j\to i$) a pour matrice d'adjacence :`, type: "qcm", options: [r`$M^{\mathsf{T}}$`, r`$-M$`, r`$M^2$`, r`$M^{-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Coefficient de la matrice transposée`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 2 & 1 \\ 1 & 0 & 0 \\ 2 & 1 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$. Le graphe $G'$ obtenu en renversant tous les arcs a pour matrice $M^{\mathsf{T}}$. Que vaut le coefficient situé ligne $1$, colonne $3$ de $M^{\mathsf{T}}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Sommets où degrés entrant et sortant coïncident`, prompt: r`La matrice $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 1 & 0 \end{pmatrix}$ est la matrice d'adjacence d'un graphe orienté $G$ à quatre sommets. Combien de sommets $v$ vérifient $d^+(v)=d^-(v)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Analyse des degrés d'une matrice`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté $G$ à quatre sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`$d^+(1)=2$`, r`$d^-(3)=2$`, r`Dans le graphe obtenu en renversant tous les arcs, le degré sortant du sommet $3$ vaut $3$.`, r`La somme de la ligne $4$ de $M$ vaut $2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre d'arêtes d'un graphe non orienté`, prompt: r`Un graphe non orienté simple a pour matrice d'adjacence $M$. La somme de tous les coefficients de $M$ vaut $24$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Effet du renversement des arcs sur les lignes`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M$, et $G'$ le graphe obtenu en renversant tous les arcs, de matrice $M'$. Quelle affirmation est toujours vraie ?`, type: "qcm", options: [r`La somme de la ligne $i$ de $M'$ est égale à la somme de la ligne $i$ de $M$.`, r`La somme de la ligne $i$ de $M'$ est égale à la somme de la colonne $i$ de $M$.`, r`Le nombre d'arcs de $G'$ est le double de celui de $G$.`, r`La matrice $M'$ est symétrique.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Degré entrant manquant d'un graphe à cinq sommets`, prompt: r`Un graphe orienté possède $5$ sommets. Les degrés sortants sont $3$, $2$, $2$, $1$ et $0$. Quatre des degrés entrants valent $2$, $2$, $1$ et $1$. Que vaut le cinquième degré entrant ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Renversement des arcs et degrés`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M$, et $G'$ le graphe obtenu en renversant tous les arcs. Cocher les affirmations vraies.`, type: "multi", options: [r`La matrice d'adjacence de $G'$ est $M^{\mathsf{T}}$.`, r`Le degré sortant de $i$ dans $G'$ est égal au degré entrant de $i$ dans $G$.`, r`$G'$ possède strictement moins d'arcs que $G$.`, r`Si la somme de la ligne $i$ de $M$ vaut $2$, alors la somme de la ligne $i$ de $M^{\mathsf{T}}$ vaut aussi $2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Dernière colonne inconnue d'une matrice`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté $G$ à $4$ sommets. La somme de chacune des lignes de $M$ vaut $2$. Les sommes des colonnes $1$, $2$ et $3$ valent respectivement $1$, $2$ et $3$. Que vaut la somme de la colonne $4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p2-s5": [
    { title: r`Lecture d'un coefficient de la matrice des poids`, prompt: r`Dans un graphe pondéré de matrice $W=(w_{ij})$, le coefficient $w_{ij}$ représente :`, type: "qcm", options: [r`le poids de l'arc allant du sommet $j$ vers le sommet $i$`, r`le nombre d'arcs allant du sommet $i$ vers le sommet $j$`, r`le poids de l'arc allant du sommet $i$ vers le sommet $j$`, r`la somme des poids des arcs sortant du sommet $i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Poids de l'arc $2\to 3$`, prompt: r`Un graphe pondéré a pour matrice des poids $W=\begin{pmatrix} 0 & 3 & 0 \\ 0 & 0 & 2 \\ 5 & 0 & 0 \end{pmatrix}$. Quel est le poids de l'arc allant du sommet $2$ vers le sommet $3$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des probabilités sortant d'un sommet`, prompt: r`Dans un graphe probabiliste, la somme des poids des arcs sortant de chaque sommet vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`le nombre de sommets du graphe`, r`cela dépend du sommet`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité manquante d'un graphe probabiliste`, prompt: r`Un graphe probabiliste à deux sommets possède les arcs $1\to 1$, $1\to 2$ et $2\to 1$ de probabilités respectives $0{,}65$, $0{,}35$ et $0{,}4$. Quelle est la probabilité de l'arc $2\to 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Propriétés d'un graphe probabiliste`, prompt: r`Cocher les affirmations vraies concernant un graphe probabiliste.`, type: "multi", options: [r`chaque poids est un réel de l'intervalle $[0,1]$`, r`la somme des poids des arcs sortant de chaque sommet vaut $1$`, r`la somme de tous les poids de la matrice vaut toujours $1$`, r`sa matrice des poids est une matrice de transition`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Poids total des chemins de longueur $2$ de $1$ à $3$`, prompt: r`Un graphe pondéré a pour matrice des poids $W=\begin{pmatrix} 0 & 3 & 1 \\ 0 & 0 & 2 \\ 4 & 5 & 0 \end{pmatrix}$. Quel est le poids total des chemins de longueur $2$ allant du sommet $1$ vers le sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Reconnaître une matrice de transition`, prompt: r`La matrice $W=\begin{pmatrix} 0 & \frac{1}{3} & \frac{2}{3} \\ \frac{1}{2} & \frac{1}{2} & 0 \\ \frac{1}{4} & \frac{1}{4} & \frac{1}{2} \end{pmatrix}$ est-elle la matrice d'un graphe probabiliste ?`, type: "qcm", options: [r`Oui, car chaque coefficient est dans $[0,1]$ et chaque ligne a pour somme $1$.`, r`Non, car la matrice n'est pas symétrique.`, r`Non, car chaque colonne n'a pas pour somme $1$.`, r`Non, car la somme de tous les coefficients vaut $3$ et non $1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité de rester en $1$ après deux étapes`, prompt: r`Un graphe probabiliste a pour matrice de transition $W=\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}4 & 0{,}4 & 0{,}2 \end{pmatrix}$. Quelle est la probabilité, en partant du sommet $1$, d'être encore au sommet $1$ après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 2 },
    { title: r`Poids des chemins dans un graphe à deux sommets`, prompt: r`Soit $W=\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`le poids de l'arc $1\to 2$ est $2$`, r`le poids de l'arc $2\to 1$ est $2$`, r`le poids du chemin $1\to 2\to 1$ est $6$`, r`le coefficient $(W^2)_{11}$ vaut $0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Calculer $(W^2)_{11}$ avec une boucle`, prompt: r`Un graphe pondéré a pour matrice des poids $W=\begin{pmatrix} 1 & 2 & 0 \\ 3 & 0 & 1 \\ 0 & 4 & 2 \end{pmatrix}$. Que vaut le coefficient $(W^2)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Calculer $(W^2)_{13}$`, prompt: r`Un graphe pondéré a pour matrice des poids $W=\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 4 & 0 & 1 \end{pmatrix}$. Que vaut le coefficient $(W^2)_{13}$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité d'aller de $1$ à $2$ en deux étapes`, prompt: r`Un graphe probabiliste a pour matrice de transition $W=\begin{pmatrix} 0{,}1 & 0{,}6 & 0{,}3 \\ 0 & 0{,}4 & 0{,}6 \\ 0{,}5 & 0{,}2 & 0{,}3 \end{pmatrix}$. Quelle est la probabilité, en partant du sommet $1$, d'être au sommet $2$ après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 3 },
    { title: r`Vérifier des coefficients de $W^2$`, prompt: r`Soit $W=\begin{pmatrix} 0 & 2 & 1 \\ 3 & 0 & 0 \\ 0 & 4 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré. Cocher les affirmations vraies.`, type: "multi", options: [r`le coefficient $(W^2)_{11}$ vaut $6$`, r`le coefficient $(W^2)_{23}$ vaut $0$`, r`le coefficient $(W^2)_{31}$ vaut $12$`, r`le coefficient $(W^2)_{12}$ vaut $0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Poids total de tous les chemins de longueur $2$`, prompt: r`Un graphe pondéré a pour matrice des poids $W=\begin{pmatrix} 0 & 2 & 0 \\ 0 & 0 & 5 \\ 3 & 0 & 0 \end{pmatrix}$. Quel est le poids total de tous les chemins de longueur $2$ du graphe, toutes origines et toutes arrivées confondues ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 4 },
    { title: r`Interprétation probabiliste de $(W^2)_{ij}$`, prompt: r`Soit $W$ la matrice de transition d'un graphe probabiliste. Le coefficient $(W^2)_{ij}$ représente :`, type: "qcm", options: [r`la probabilité d'être en $i$ au départ et en $j$ après deux étapes`, r`la somme des probabilités de tous les chemins de longueur $2$ allant de $i$ vers $j$`, r`le nombre de chemins de longueur $2$ allant de $i$ vers $j$`, r`la probabilité de l'arc allant de $i$ vers $j$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`$(W^2)_{11}$ en fonction d'un paramètre`, prompt: r`Soit $a$ un réel de $[0,1]$. La matrice $W=\begin{pmatrix} 0 & a \\ 1-a & 0 \end{pmatrix}$ est la matrice de transition d'un graphe probabiliste à deux sommets. Exprimer le coefficient $(W^2)_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a*(1-a)", variable: "a" }, difficulty: 4 },
    { title: r`Somme de deux coefficients de $W^2$`, prompt: r`Un graphe probabiliste a pour matrice de transition $W=\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}4 & 0{,}1 & 0{,}5 \\ 0{,}3 & 0{,}3 & 0{,}4 \end{pmatrix}$. Calculer $(W^2)_{12}+(W^2)_{21}$.`, type: "numeric", answer: { type: "numeric", value: 0.51 }, difficulty: 5 },
    { title: r`Poids total des chemins de longueur $3$ de $1$ à $4$`, prompt: r`Un graphe pondéré a pour matrice des poids $W=\begin{pmatrix} 0 & 2 & 0 & 1 \\ 3 & 0 & 1 & 0 \\ 0 & 1 & 0 & 2 \\ 4 & 0 & 5 & 0 \end{pmatrix}$. Quel est le poids total des chemins de longueur $3$ allant du sommet $1$ vers le sommet $4$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Reconnaître des matrices de transition`, prompt: r`Cocher les matrices qui sont des matrices de transition d'un graphe probabiliste.`, type: "multi", options: [r`$\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{5} & \frac{4}{5} \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}4 & 0{,}4 \\ 0{,}6 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \\ 0 & \frac{1}{2} & \frac{1}{2} \\ \frac{1}{4} & \frac{1}{4} & \frac{1}{2} \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Rester au sommet $2$ après deux étapes`, prompt: r`Un graphe probabiliste à deux sommets a pour matrice de transition $W=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}6 & 0{,}4 \end{pmatrix}$. Quelle est la probabilité, en partant du sommet $2$, d'être encore au sommet $2$ après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.34 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p3-s0": [
    { title: r`Interprétation du coefficient $(M^k)_{ij}$`, prompt: r`Soit $G$ un graphe à $r$ sommets de matrice d'adjacence $M$. Pour $k\in\mathbb{N}$ et tous sommets $i,j$, le coefficient $(M^k)_{ij}$ est :`, type: "qcm", options: [r`le nombre d'arcs allant de $i$ vers $j$`, r`le poids total des chemins de longueur $k$ allant de $i$ vers $j$`, r`le nombre de chemins de longueur $k$ allant de $i$ vers $j$`, r`le nombre de chemins de longueur $k$ partant de $i$, toutes arrivées confondues`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient $(M^2)_{13}$ par les chemins`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Que vaut $(M^2)_{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Coefficient $(M^3)_{11}$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Que vaut $(M^3)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Chemin vide et puissance nulle`, prompt: r`Pour tout graphe orienté de matrice d'adjacence $M$, que vaut le coefficient diagonal $(M^0)_{ii}$ de la matrice $M^0$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Propriétés du théorème sur les chemins`, prompt: r`Cocher les affirmations vraies concernant les puissances de la matrice d'adjacence $M$ d'un graphe.`, type: "multi", options: [r`$(M^0)_{ij}=1$ si $i=j$ et $0$ sinon.`, r`$(M^1)_{ij}$ est le nombre d'arcs allant de $i$ vers $j$.`, r`$(M^k)_{ij}$ compte les chemins de longueur $k$ dont on interdit que les sommets se répètent.`, r`$(M^2)_{ij}$ est le nombre de chemins de longueur $2$ allant de $i$ vers $j$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Chemins de longueur $3$ dans un graphe non orienté`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe non orienté. Que vaut $(M^3)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Puissance $M^1$ et arcs`, prompt: r`Pour un graphe de matrice d'adjacence $M=(m_{ij})$, le coefficient $(M^1)_{ij}$ est égal à :`, type: "qcm", options: [r`$m_{ij}$, le nombre d'arcs allant de $i$ vers $j$`, r`$1$ si $i=j$ et $0$ sinon`, r`le nombre de chemins de longueur $1$ partant de $i$, toutes arrivées confondues`, r`toujours $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Arcs multiples et puissance $M^2$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté comportant des arcs multiples. Que vaut $(M^2)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Ce que compte une puissance de $M$`, prompt: r`Compléter : le coefficient $(M^k)_{ij}$ compte le nombre de ... de longueur $k$ allant du sommet $i$ vers le sommet $j$.`, type: "short", answer: { type: "short", accepted: ["chemins", "chemin"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les puissances de $M$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté à $r$ sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`$M^0$ est la matrice identité $I_r$.`, r`$(M^2)_{ij}=0$ signifie qu'aucun chemin de longueur $2$ ne relie $i$ à $j$.`, r`Pour tout $k$, $(M^k)_{ij}$ est toujours égal à $0$ ou à $1$.`, r`$(M^k)_{ij}$ peut être supérieur à $1$ si plusieurs chemins conviennent.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre de chemins de longueur $2$ partant d'un sommet`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien de chemins de longueur $2$ partent du sommet $1$ (toutes arrivées confondues) ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeur de la matrice $M^0$`, prompt: r`Pour un graphe à $r$ sommets de matrice d'adjacence $M$, la matrice $M^0$ est :`, type: "qcm", options: [r`la matrice nulle`, r`la matrice identité $I_r$`, r`la matrice $M$ elle-même`, r`la matrice dont tous les coefficients valent $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chemins de longueur $3$ partant du sommet $3$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien de chemins de longueur $3$ partent du sommet $3$ (toutes arrivées confondues) ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Chemins de longueur $2$ partant d'un sommet d'un graphe complet`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien de chemins de longueur $2$ partent du sommet $1$ (toutes arrivées confondues) ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Vérifier des coefficients de $M^2$ et $M^3$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Cocher les affirmations vraies.`, type: "multi", options: [r`$(M^2)_{13}=1$`, r`$(M^2)_{21}=1$`, r`$(M^2)_{12}=1$`, r`$(M^3)_{11}=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Puissance quatrième d'une matrice`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à deux sommets. Calculer le coefficient $(M^4)_{12}$ après avoir déterminé $M^2$ et $M^3$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Rôle du sommet intermédiaire dans la récurrence`, prompt: r`Dans la démonstration du théorème par récurrence, on écrit $(M^{k+1})_{ij}=\sum_{\ell}(M^k)_{i\ell}\,m_{\ell j}$. Le sommet $\ell$ représente :`, type: "qcm", options: [r`le sommet de départ du chemin`, r`le dernier sommet du chemin`, r`un sommet intermédiaire sans rôle particulier`, r`l'avant-dernier sommet du chemin`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Chemins de longueur $3$ dans un graphe complet non orienté`, prompt: r`On considère le graphe non orienté complet à quatre sommets $\{1,2,3,4\}$ : chaque paire de sommets distincts est reliée par une arête. Combien de chemins de longueur $3$ vont de $1$ à $4$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Propriétés générales du théorème`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe. Cocher les affirmations vraies.`, type: "multi", options: [r`Pour $k=0$, $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon.`, r`$(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$, même si les sommets se répètent.`, r`Si $(M^k)_{ij}=0$, aucun chemin de longueur $k$ ne relie $i$ à $j$.`, r`La matrice $M^k$ est toujours symétrique.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Chemins fermés de longueur $4$ dans un graphe complet`, prompt: r`On considère le graphe orienté complet à trois sommets $\{1,2,3\}$ : ses arcs sont tous les couples $(i,j)$ de sommets distincts. Combien de chemins de longueur $4$ partent du sommet $1$ et reviennent au sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p3-s1": [
    { title: r`Somme de la ligne $i$ de $M^k$`, prompt: r`Soit $G$ un graphe à $r$ sommets de matrice d'adjacence $M$. Pour un entier $k$ et un sommet $i$, la somme des coefficients de la ligne $i$ de $M^k$ est égale au nombre de chemins de longueur $k$ :`, type: "qcm", options: [r`arrivant au sommet $i$, toutes origines confondues`, r`partant du sommet $k$, toutes arrivées confondues`, r`partant du sommet $i$, toutes arrivées confondues`, r`fermés partant du sommet $i$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Chemins de longueur $2$ arrivant au sommet $3$`, prompt: r`Un graphe orienté à trois sommets a pour matrice $M^2=\begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{pmatrix}$. Combien de chemins de longueur $2$ arrivent au sommet $3$, toutes origines confondues ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Interprétation du coefficient diagonal $(M^k)_{ii}$`, prompt: r`Soit $i$ un sommet d'un graphe de matrice d'adjacence $M$. Pour $k\ge 1$, le coefficient diagonal $(M^k)_{ii}$ compte :`, type: "qcm", options: [r`les chemins fermés de longueur $k$ partant du sommet $i$ et y revenant`, r`les chemins de longueur $k$ partant de $i$, toutes arrivées confondues`, r`les chemins de longueur $k$ arrivant en $i$, toutes origines confondues`, r`les chemins fermés de longueur $k$ dans tout le graphe`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nom de la somme des coefficients diagonaux`, prompt: r`Pour une matrice carrée $M^k$, la somme de ses coefficients diagonaux $\sum_{i}(M^k)_{ii}$ s'appelle la ... de $M^k$. Donner ce mot.`, type: "short", answer: { type: "short", accepted: ["trace"] }, difficulty: 1 },
    { title: r`Chemins de longueur $3$ partant du sommet $1$`, prompt: r`Un graphe non orienté à trois sommets a pour matrice $M^3=\begin{pmatrix} 2 & 3 & 3 \\ 3 & 2 & 3 \\ 3 & 3 & 2 \end{pmatrix}$. Combien de chemins de longueur $3$ partent du sommet $1$, toutes arrivées confondues ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Trace de $M^2$ pour une chaîne de trois sommets`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe non orienté en chaîne $1-2-3$. Que vaut $\operatorname{Tr}(M^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Symétrie des puissances d'une matrice symétrique`, prompt: r`Soit $G$ un graphe simple non orienté de matrice d'adjacence $M$. Pour tout entier $k\ge 1$, la matrice $M^k$ est :`, type: "qcm", options: [r`antisymétrique`, r`symétrique`, r`diagonale`, r`toujours égale à $M$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ligne, colonne et trace de $M^2$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe non orienté à trois sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`la somme de la ligne $1$ de $M^2$ vaut $4$`, r`la somme de la colonne $2$ de $M^2$ vaut $5$`, r`le nombre total de chemins de longueur $2$ est $12$`, r`$\operatorname{Tr}(M^2)=6$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Nombre total de chemins de longueur $2$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe non orienté en chaîne $1-2-3-4$. Combien y a-t-il de chemins de longueur $2$ au total dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Trace d'une puissance pour un graphe sans circuit`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté acyclique (qui ne possède aucun circuit). Pour un entier $k\ge 1$, que vaut la trace $\operatorname{Tr}(M^k)$ ?`, type: "short", answer: { type: "short", accepted: ["0", "zero"] }, difficulty: 3 },
    { title: r`Total des chemins de longueur $3$ dans un graphe orienté`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à trois sommets. Combien y a-t-il de chemins de longueur $3$ au total dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Chemins fermés de longueur $4$ dans une étoile`, prompt: r`Un graphe non orienté à quatre sommets est en étoile : le sommet $2$ est relié aux sommets $1$, $3$ et $4$, et ce sont les seules arêtes. Sa matrice d'adjacence est $M=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}$. Combien y a-t-il de chemins fermés de longueur $4$ au total dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 3 },
    { title: r`Interprétation de la trace de $M^k$`, prompt: r`Pour un graphe de matrice d'adjacence $M$, la trace $\operatorname{Tr}(M^k)=\sum_{i}(M^k)_{ii}$ compte :`, type: "qcm", options: [r`le nombre total de chemins de longueur $k$ dans le graphe`, r`le nombre de chemins de longueur $k$ partant d'un sommet $i$ fixé`, r`le nombre de chemins fermés de longueur $k$ partant d'un sommet $i$ fixé`, r`le nombre total de chemins fermés de longueur $k$ dans le graphe`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Lecture des lignes, colonnes et de la trace de $M^2$`, prompt: r`Un graphe orienté à trois sommets a pour matrice $M^2=\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`la somme de la ligne $2$ de $M^2$ vaut $2$`, r`la somme de la colonne $1$ de $M^2$ vaut $3$`, r`$\operatorname{Tr}(M^2)=1$`, r`le nombre total de chemins de longueur $2$ est $5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Chemins de longueur $3$ arrivant au sommet $2$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 1 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à trois sommets. Combien de chemins de longueur $3$ arrivent au sommet $2$, toutes origines confondues ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre total de chemins de longueur $4$ dans une chaîne`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe non orienté en chaîne $1-2-3-4$. Combien y a-t-il de chemins de longueur $4$ au total dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 4 },
    { title: r`Nombre total de chemins de longueur $k$ dans un triangle`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe non orienté complet à trois sommets. Pour tout entier $k\ge 1$, exprimer en fonction de $k$ le nombre total de chemins de longueur $k$ dans ce graphe.`, type: "expression", answer: { type: "expression", expected: "3*2^k", variable: "k" }, difficulty: 5 },
    { title: r`Propriétés des puissances d'une matrice symétrique`, prompt: r`Soit $G$ un graphe simple non orienté à $r$ sommets, de matrice d'adjacence $M$. Cocher les affirmations vraies.`, type: "multi", options: [r`$M$ est symétrique`, r`pour tout entier $k\ge 1$, $M^k$ est symétrique`, r`pour tout entier $k\ge 1$ et tous sommets $i,j$, la somme de la ligne $i$ de $M^k$ est égale à la somme de la colonne $i$ de $M^k$`, r`pour tout entier $k\ge 1$, $M^k$ est la matrice d'adjacence d'un graphe simple non orienté`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Puissances d'une matrice de circuit orienté`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe orienté formant le circuit $1\to 2\to 3\to 1$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$M^2$ est symétrique et $(M^2)_{13}=1$.`, r`$M^3=I_3$, donc il y a $3$ chemins fermés de longueur $3$ et $(M^3)_{11}=1$.`, r`$(M^3)_{11}=0$ : le circuit ne possède aucun chemin fermé de longueur $3$.`, r`la somme de la ligne $1$ de $M^2$ vaut $0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Lecture complète de $M^3$ pour une chaîne`, prompt: r`Un graphe non orienté à trois sommets a pour matrice $M^3=\begin{pmatrix} 0 & 2 & 0 \\ 2 & 0 & 2 \\ 0 & 2 & 0 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`il y a $2$ chemins de longueur $3$ partant du sommet $1$`, r`il y a $4$ chemins de longueur $3$ arrivant au sommet $2$`, r`il y a $8$ chemins fermés de longueur $3$ dans le graphe`, r`$\operatorname{Tr}(M^3)=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p3-s2": [
    { title: r`Interprétation du coefficient $(W^k)_{ij}$`, prompt: r`Soit $W=(w_{ij})$ la matrice des poids d'un graphe pondéré à $r$ sommets. Pour tous sommets $i,j$ et tout entier $k$, le coefficient $(W^k)_{ij}$ est :`, type: "qcm", options: [r`le nombre de chemins de longueur $k$ allant de $i$ vers $j$`, r`la somme des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$`, r`le produit des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$`, r`le poids du seul chemin de longueur $k$ allant de $i$ vers $j$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $(W^2)_{11}$`, prompt: r`Soit $W=\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Que vaut le coefficient $(W^2)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Poids d'un chemin de longueur $3$`, prompt: r`Soit $W=\begin{pmatrix} 0 & 2 & 3 \\ 1 & 0 & 4 \\ 5 & 1 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à trois sommets. Quel est le poids du chemin $1\to 2\to 3\to 1$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 1 },
    { title: r`Mot désignant le poids d'un chemin`, prompt: r`Dans un graphe pondéré de matrice des poids $W$, le poids d'un chemin de longueur $k$ est le ... des poids des $k$ arcs qui le composent. Donner ce mot.`, type: "short", answer: { type: "short", accepted: ["produit"] }, difficulty: 1 },
    { title: r`Poids total des chemins partant du sommet $1$`, prompt: r`Un graphe pondéré à deux sommets a pour matrice $W^2=\begin{pmatrix} 6 & 3 \\ 4 & 5 \end{pmatrix}$. Quel est le poids total des chemins de longueur $2$ partant du sommet $1$, toutes arrivées confondues ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Calculer $(W^2)_{12}$`, prompt: r`Soit $W=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Que vaut le coefficient $(W^2)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Expression de $(W^2)_{ij}$`, prompt: r`Soit $W=(w_{ij})$ la matrice des poids d'un graphe pondéré à $r$ sommets. Pour tous sommets $i,j$, le coefficient $(W^2)_{ij}$ s'écrit :`, type: "qcm", options: [r`$\sum_{\ell=1}^{r} w_{i\ell}w_{\ell j}$`, r`$\sum_{\ell=1}^{r}(w_{i\ell}+w_{\ell j})$`, r`$w_{ij}^2$`, r`$w_{ii}w_{jj}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Vérifier des coefficients de $W^2$`, prompt: r`Soit $W=\begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`$(W^2)_{11}=7$ est la somme des poids des chemins $1\to 1\to 1$ et $1\to 2\to 1$`, r`$(W^2)_{12}=4$`, r`$(W^2)_{21}=4$`, r`le poids total des chemins de longueur $2$ partant du sommet $2$ est $13$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Poids total avec des poids décimaux`, prompt: r`Soit $W=\begin{pmatrix} 0{,}2 & 0{,}5 \\ 0{,}4 & 0{,}1 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Quel est le poids total des chemins de longueur $2$ partant du sommet $1$, toutes arrivées confondues ?`, type: "numeric", answer: { type: "numeric", value: 0.39 }, difficulty: 3 },
    { title: r`Coefficient diagonal d'une matrice pondérée symétrique`, prompt: r`Soit $W=\begin{pmatrix} 0 & 2 & 3 \\ 2 & 0 & 1 \\ 3 & 1 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré non orienté à trois sommets. Que vaut le coefficient $(W^2)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Poids total des chemins de longueur $3$ partant du sommet $2$`, prompt: r`Soit $W=\begin{pmatrix} 0 & 2 & 1 \\ 1 & 0 & 3 \\ 2 & 1 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à trois sommets. Quel est le poids total des chemins de longueur $3$ partant du sommet $2$, toutes arrivées confondues ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 3 },
    { title: r`Poids total des chemins fermés de longueur $3$`, prompt: r`Soit $W=\begin{pmatrix} 0 & 2 & 3 \\ 2 & 0 & 1 \\ 3 & 1 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré non orienté à trois sommets. Quel est le poids total des chemins fermés de longueur $3$ dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 3 },
    { title: r`Interprétation de la somme de la ligne $i$ de $W^k$`, prompt: r`Soit $W$ la matrice des poids d'un graphe pondéré à $r$ sommets. Pour un entier $k$ et un sommet $i$, la somme des coefficients de la ligne $i$ de $W^k$ est :`, type: "qcm", options: [r`le nombre de chemins de longueur $k$ partant du sommet $i$`, r`le produit des poids des chemins de longueur $k$ partant du sommet $i$`, r`la somme des poids des chemins de longueur $k$ partant du sommet $i$, toutes arrivées confondues`, r`la somme des poids des chemins de longueur $k$ arrivant au sommet $i$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Vérifier des poids de chemins avec des décimaux`, prompt: r`Soit $W=\begin{pmatrix} 0 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`$(W^2)_{11}=0{,}25$`, r`$(W^2)_{22}=1$`, r`le poids total des chemins de longueur $2$ partant du sommet $2$ est $0{,}75$`, r`le poids total des chemins de longueur $2$ partant du sommet $1$ est $0{,}5$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Poids total des chemins de longueur $3$ dans un graphe à trois sommets`, prompt: r`Soit $W=\begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à trois sommets. Quel est le poids total de tous les chemins de longueur $3$ dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 4 },
    { title: r`Poids total des chemins de longueur $3$ dans un graphe à quatre sommets`, prompt: r`Soit $W=\begin{pmatrix} 0 & 1 & 0 & 2 \\ 0 & 0 & 3 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à quatre sommets. Quel est le poids total de tous les chemins de longueur $3$ dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 4 },
    { title: r`Poids total de longueur $2$ avec un paramètre`, prompt: r`Soit $a$ un réel et $W=\begin{pmatrix} a & 1 \\ 2 & 0 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Exprimer en fonction de $a$ le poids total de tous les chemins de longueur $2$ dans ce graphe.`, type: "expression", answer: { type: "expression", expected: "a^2+3*a+4", variable: "a" }, difficulty: 5 },
    { title: r`Propriétés des puissances d'une matrice des poids`, prompt: r`Soit $W$ la matrice des poids d'un graphe pondéré à $r$ sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`le poids d'un chemin est la somme des poids de ses arcs`, r`$(W^2)_{ij}=\sum_{\ell=1}^{r} w_{i\ell}w_{\ell j}$ pour tous sommets $i,j$`, r`$(W^k)_{ij}$ est la somme des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$`, r`pour $k=1$, $(W^1)_{ij}=w_{ij}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Erreur à repérer dans le calcul de $(W^2)_{12}$`, prompt: r`Soit $W=\begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix}$ la matrice des poids d'un graphe pondéré à deux sommets. Un élève affirme : « comme il n'y a qu'un chemin de longueur $2$ allant du sommet $1$ vers le sommet $2$, on a $(W^2)_{12}=w_{12}\times w_{12}=1$. » Quelle est la bonne explication ?`, type: "qcm", options: [r`L'élève a raison : $(W^2)_{12}=1$.`, r`Il y a deux chemins de longueur $2$ de $1$ vers $2$, $1\to 2\to 1$ et $1\to 1\to 1$, donc $(W^2)_{12}=w_{12}w_{21}+w_{11}w_{11}=1\times 3+2\times 2=7$.`, r`Il faut additionner les poids : $(W^2)_{12}=w_{11}+w_{12}+w_{22}=2+1+4=7$.`, r`Il y a deux chemins de longueur $2$ de $1$ vers $2$, $1\to 1\to 2$ et $1\to 2\to 2$, donc $(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}=2\times 1+1\times 4=6$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Interprétation de la somme de tous les coefficients de $W^k$`, prompt: r`Soit $W$ la matrice des poids d'un graphe pondéré à $r$ sommets et $k\ge 1$. La somme de tous les coefficients de $W^k$ est :`, type: "qcm", options: [r`le nombre total de chemins de longueur $k$ dans le graphe`, r`la somme des poids de tous les chemins de longueur $k$ dans le graphe`, r`le produit des poids de tous les chemins de longueur $k$ dans le graphe`, r`la somme des poids des seuls chemins fermés de longueur $k$ dans le graphe`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p3-s3": [
    { title: r`Interprétation probabiliste de $(A^k)_{ij}$`, prompt: r`Soit $A$ la matrice de transition d'un graphe probabiliste. Pour tous états $i,j$ et tout entier $k\ge 1$, le coefficient $(A^k)_{ij}$ est :`, type: "qcm", options: [r`la probabilité d'être au sommet $i$ après $k$ étapes en partant du sommet $j$`, r`la probabilité d'être au sommet $j$ après $k$ étapes en partant du sommet $i$`, r`le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$`, r`la probabilité de rester au sommet $i$ pendant les $k$ étapes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité de retour en deux étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. En partant du sommet $1$, quelle est la probabilité d'être au sommet $1$ après $2$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.61 }, difficulty: 1 },
    { title: r`Somme d'une ligne de la matrice de transition`, prompt: r`Dans un graphe probabiliste, la somme des coefficients de chaque ligne de la matrice de transition $A$ vaut ... . Donner ce nombre.`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Probabilité d'une transition en une étape`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. En partant du sommet $1$, quelle est la probabilité d'être au sommet $2$ après une étape ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Probabilité d'être au sommet $3$ après deux étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à trois états. En partant du sommet $1$, quelle est la probabilité d'être au sommet $3$ après $2$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Probabilité d'aller en $1$ en partant de $2$`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. En partant du sommet $2$, quelle est la probabilité d'être au sommet $1$ après $2$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.39 }, difficulty: 2 },
    { title: r`Somme d'une ligne de $A^k$`, prompt: r`Soit $A$ la matrice de transition d'un graphe probabiliste à $r$ sommets. Pour un entier $k\ge 1$ et un sommet $i$, la somme des coefficients de la ligne $i$ de $A^k$ vaut :`, type: "qcm", options: [r`$0$`, r`$k$`, r`elle dépend du sommet $i$ et de $k$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifier des probabilités de $A^2$`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à trois états. Cocher les affirmations vraies.`, type: "multi", options: [r`$(A^2)_{13}=0{,}25$`, r`$(A^2)_{21}=0{,}5$`, r`la somme de la ligne $2$ de $A^2$ vaut $1$`, r`$(A^2)_{31}=0{,}5$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Probabilité d'aller de $2$ vers $3$ en deux étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0 & 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à trois états. En partant du sommet $2$, quelle est la probabilité d'être au sommet $3$ après $2$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.45 }, difficulty: 3 },
    { title: r`La matrice de transition est-elle symétrique ?`, prompt: r`Un graphe probabiliste a pour matrice de transition $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. La matrice $A$ est-elle symétrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Probabilité d'être en $2$ après trois étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. En partant du sommet $1$, quelle est la probabilité d'être au sommet $2$ après $3$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.417 }, difficulty: 3 },
    { title: r`Probabilité d'aller de $2$ vers $1$ en trois étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0 & 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à trois états. En partant du sommet $2$, quelle est la probabilité d'être au sommet $1$ après $3$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.158 }, difficulty: 3 },
    { title: r`Symétrie de $A^k$ pour un graphe probabiliste`, prompt: r`Pour un graphe probabiliste de matrice de transition $A$, que peut-on dire en général de la matrice $A^k$ pour $k\ge 1$ ?`, type: "qcm", options: [r`elle est toujours symétrique`, r`elle n'est pas symétrique en général, car la probabilité d'aller de $i$ vers $j$ diffère en général de celle d'aller de $j$ vers $i$`, r`elle est toujours diagonale`, r`tous ses coefficients sont égaux`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Probabilités après deux étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. Cocher les affirmations vraies.`, type: "multi", options: [r`$(A^2)_{12}=0{,}52$`, r`$(A^2)_{21}=0{,}52$`, r`en partant du sommet $2$, la probabilité d'être au sommet $1$ après $2$ étapes vaut $0{,}39$`, r`en partant du sommet $1$, la probabilité d'être au sommet $1$ après $2$ étapes vaut $0{,}48$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Probabilité de rejoindre $3$ en trois étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à trois états. En partant du sommet $2$, quelle est la probabilité d'être au sommet $3$ après $3$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Probabilité après trois étapes avec des poids forts`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. En partant du sommet $2$, quelle est la probabilité d'être au sommet $1$ après $3$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.219 }, difficulty: 4 },
    { title: r`Probabilité de retour en deux étapes en fonction de $a$`, prompt: r`Soit $a$ un réel de $[0\,;\,1]$ et $A=\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ a & 1-a \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. Exprimer en fonction de $a$ la probabilité d'être au sommet $1$ après $2$ étapes en partant du sommet $1$.`, type: "expression", answer: { type: "expression", expected: "a/2+1/4", variable: "a" }, difficulty: 5 },
    { title: r`Cocher les affirmations sur les puissances de $A$`, prompt: r`Soit $A$ la matrice de transition d'un graphe probabiliste à $r$ sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`pour tout $k\ge 1$, la somme des coefficients de chaque ligne de $A^k$ vaut $1$`, r`$(A^k)_{ij}$ est la probabilité d'être au sommet $j$ après $k$ étapes en partant du sommet $i$`, r`$A^k$ est toujours symétrique`, r`$(A^k)_{ij}$ est la somme des probabilités de tous les chemins de longueur $k$ allant de $i$ vers $j$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Probabilité de deux transitions successives`, prompt: r`Soit $A=\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste à deux états. En partant du sommet $1$, quelle est la probabilité d'être au sommet $2$ après $2$ étapes ?`, type: "qcm", options: [r`$0{,}21$`, r`$0{,}28$`, r`$0{,}49$`, r`$0{,}7$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Quelle égalité traduit la somme des probabilités ?`, prompt: r`Soit $A$ la matrice de transition d'un graphe probabiliste. Après $k$ étapes, en partant d'un état donné, on est dans l'un des états du graphe avec la probabilité $1$. Quelle égalité traduit ce fait pour la matrice $A^k$ ?`, type: "qcm", options: [r`la somme des coefficients de chaque ligne de $A^k$ vaut $1$`, r`la somme des coefficients de chaque colonne de $A^k$ vaut $1$`, r`$A^k$ est la matrice identité`, r`la somme de tous les coefficients de $A^k$ vaut $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-matrices-p7-s0": [
    { title: r`Compter les arcs d'un graphe orienté`, prompt: r`Un graphe orienté a pour sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et pour arcs $(1,2)$, $(1,3)$, $(2,4)$, $(3,4)$ et $(4,1)$. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Identifier un arc par son origine et son extrémité`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$ et $(3,2)$, quel arc part du sommet $3$ et arrive au sommet $2$ ?`, type: "qcm", options: [r`$(2,3)$`, r`$(3,2)$`, r`$(3,1)$`, r`$(1,3)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Arc et arc opposé`, prompt: r`Dans un graphe orienté, les arcs $(2,4)$ et $(4,2)$ sont-ils le même arc ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Arcs arrivant en un sommet`, prompt: r`Soit le graphe orienté d'arcs $(1,3)$, $(3,1)$, $(2,3)$, $(3,2)$ et $(1,2)$. Combien d'arcs arrivent au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Signification du couple ordonné $(i,j)$`, prompt: r`Dans un graphe orienté, que représente le couple ordonné $(i,j)$ ?`, type: "qcm", options: [r`Un arc qui part du sommet $i$ et arrive au sommet $j$`, r`Un arc qui part du sommet $j$ et arrive au sommet $i$`, r`Une arête non orientée reliant $i$ et $j$`, r`Deux arcs distincts, l'un de $i$ vers $j$ et l'autre de $j$ vers $i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Arcs partant ou arrivant en un sommet`, prompt: r`Soit le graphe orienté d'arcs $(1,2)$, $(2,1)$, $(2,3)$, $(3,2)$, $(3,4)$, $(4,3)$, $(4,1)$ et $(1,4)$. Combien d'arcs partent du sommet $3$ ou arrivent au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Lecture des arcs d'un triangle orienté`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$ et d'arcs $(1,2)$, $(2,3)$ et $(3,1)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'arc $(2,1)$ fait partie du graphe.`, r`L'arc $(1,2)$ part du sommet $2$.`, r`Le graphe contient l'arc $(3,1)$, qui part du sommet $3$ et arrive au sommet $1$.`, r`Le graphe possède exactement $4$ arcs.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reconnaître les arcs sortant d'un sommet`, prompt: r`Soit le graphe orienté d'arcs $(2,1)$, $(1,2)$, $(2,4)$, $(4,2)$, $(2,3)$ et $(3,1)$. Cocher tous les arcs qui partent du sommet $2$.`, type: "multi", options: [r`$(2,1)$`, r`$(1,2)$`, r`$(2,4)$`, r`$(4,2)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Origine dans un sous-ensemble de sommets`, prompt: r`Soit le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$, $(5,1)$, $(1,3)$ et $(2,4)$. Combien d'arcs ont une origine appartenant à $\{1\,;\,2\,;\,3\}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Origine d'un arc donné`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$ et $(1,3)$, le sommet $3$ est-il l'origine de l'arc $(1,3)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Graphe complet sans boucle`, prompt: r`Un graphe orienté possède $4$ sommets et ses arcs sont tous les couples $(i,j)$ de sommets distincts. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Compter des arcs définis par une inégalité`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ dont les arcs sont tous les couples $(i,j)$ tels que $i \neq j$ et $i + j \le 5$. Combien d'arcs possède ce graphe ?`, type: "qcm", options: [r`$6$`, r`$7$`, r`$9$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vrai ou faux sur un graphe symétrique`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$ et d'arcs $(1,2)$, $(2,1)$, $(2,3)$ et $(3,2)$. Cocher les affirmations vraies.`, type: "multi", options: [r`L'arc $(2,1)$ part du sommet $2$ et arrive au sommet $1$.`, r`Le sommet $1$ est l'origine de deux arcs.`, r`Le graphe contient l'arc $(1,3)$.`, r`Le graphe possède exactement $4$ arcs.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Arcs entre sommets de même parité`, prompt: r`Soit le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,1)$, $(1,4)$, $(4,3)$, $(2,4)$ et $(4,1)$. Combien d'arcs relient deux sommets de même parité (tous deux pairs ou tous deux impairs) ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Extrémité d'un arc boucle`, prompt: r`Dans le graphe orienté d'arcs $(1,2)$, $(2,3)$, $(3,3)$ et $(3,1)$, quel est le sommet d'arrivée de l'arc $(3,3)$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 4 },
    { title: r`Arcs orientés du plus petit vers le plus grand`, prompt: r`Un graphe orienté a pour sommets $S = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$ et pour arcs tous les couples $(i,j)$ tels que $i < j$. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Propriétés générales d'un graphe orienté`, prompt: r`Cocher les affirmations vraies pour un graphe orienté quelconque.`, type: "multi", options: [r`Si $(i,j)$ est un arc du graphe, alors $(j,i)$ est aussi un arc du graphe.`, r`Un arc est entièrement déterminé par son origine et son extrémité.`, r`Un arc peut avoir la même origine et la même extrémité.`, r`Le nombre d'arcs d'un graphe orienté est toujours pair.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Arcs de parité opposée`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ dont les arcs sont tous les couples $(i,j)$ tels que $i \neq j$ et que $i + j$ soit impair. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Retrouver le nombre de sommets`, prompt: r`Un graphe orienté possède $r$ sommets et exactement un arc pour chaque couple ordonné de sommets distincts. Il possède $30$ arcs. Que vaut $r$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Sommet d'origine le plus fréquent`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ et d'arcs $(1,2)$, $(2,3)$, $(2,5)$, $(2,4)$, $(3,4)$, $(3,5)$, $(4,5)$ et $(5,1)$. Quel sommet est l'origine du plus grand nombre d'arcs ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-matrices-p7-s1": [
    { title: r`Lire une ligne de la matrice d'adjacence`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$. Combien d'arcs partent du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Matrice d'adjacence d'un triangle orienté`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$ et d'arcs $(1,2)$, $(2,3)$ et $(3,1)$. Quelle est sa matrice d'adjacence ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient nul de la matrice d'adjacence`, prompt: r`Dans la matrice d'adjacence $M = (m_{ij})$ d'un graphe orienté, que vaut le coefficient $m_{ij}$ lorsqu'aucun arc ne va du sommet $i$ vers le sommet $j$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Lire une colonne de la matrice d'adjacence`, prompt: r`Soit $M = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$. Combien d'arcs arrivent au sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Rôle de la ligne $i$`, prompt: r`La ligne $i$ de la matrice d'adjacence d'un graphe orienté décrit-elle les arcs sortant du sommet $i$ ou les arcs arrivant au sommet $i$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["sortants"] }, difficulty: 2 },
    { title: r`Nombre total d'arcs par les lignes`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Écrire la matrice d'adjacence à quatre sommets`, prompt: r`Soit le graphe orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arcs $(1,2)$, $(2,3)$, $(3,1)$, $(3,2)$ et $(1,4)$. Quelle est sa matrice d'adjacence ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Lire des arcs dans une matrice`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$. Cocher les affirmations vraies.`, type: "multi", options: [r`Le graphe contient un arc du sommet $1$ vers le sommet $2$.`, r`Le graphe contient un arc du sommet $2$ vers le sommet $1$.`, r`Le sommet $3$ est l'origine de deux arcs.`, r`Le graphe possède exactement $4$ arcs.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Arcs arrivant en un sommet`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien d'arcs arrivent au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeurs possibles sans arcs multiples`, prompt: r`Dans un graphe orienté sans arcs multiples, les coefficients $m_{ij}$ de la matrice d'adjacence appartiennent à quel ensemble de nombres ? Donner la réponse sous la forme d'un ensemble entre accolades, par exemple {2;3;4}.`, type: "short", answer: { type: "short", accepted: ["{0;1}"] }, difficulty: 3 },
    { title: r`Somme de tous les coefficients`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Graphe obtenu en inversant tous les arcs`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M \in \mathcal{M}_r(\mathbb{R})$. On construit le graphe $G'$ en inversant le sens de chaque arc de $G$. Quelle est la matrice d'adjacence de $G'$ ?`, type: "qcm", options: [r`$M^2$`, r`$I_r - M$`, r`$M^{\top}$`, r`$M^{-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés d'une matrice d'adjacence cyclique`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$. Cocher les affirmations vraies.`, type: "multi", options: [r`Chaque sommet est l'origine d'exactement un arc.`, r`Chaque sommet est l'extrémité d'exactement un arc.`, r`Le graphe contient l'arc $(1,3)$.`, r`La somme de tous les coefficients de $M$ vaut $3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme de la première colonne`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Combien d'arcs arrivent au sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Coefficient supérieur à un`, prompt: r`Soit $M = \begin{pmatrix} 0 & 2 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté, où des arcs multiples sont autorisés. Combien d'arcs partent du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Nombre total d'arcs avec multiplicités`, prompt: r`Soit $M = \begin{pmatrix} 0 & 2 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 2 \\ 1 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté où des arcs multiples sont autorisés. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Lignes, colonnes et sommes`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté de $r$ sommets. Cocher les affirmations vraies.`, type: "multi", options: [r`La $i$-ème ligne de $M$ décrit les arcs sortant du sommet $i$.`, r`La $j$-ème colonne de $M$ décrit les arcs arrivant au sommet $j$.`, r`La somme des coefficients de la ligne $i$ est le nombre d'arcs arrivant au sommet $i$.`, r`La somme de tous les coefficients de $M$ est le nombre total d'arcs du graphe.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Retrouver le nombre d'arcs par les lignes`, prompt: r`Un graphe orienté sans arcs multiples possède $5$ sommets. Dans sa matrice d'adjacence, chaque ligne contient exactement deux coefficients égaux à $1$ et le coefficient diagonal est nul. Combien d'arcs possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Nombre d'arcs d'une matrice sans arcs multiples`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté sans arcs multiples à $r$ sommets, dont tous les coefficients hors diagonale valent $1$ et tous les coefficients diagonaux valent $0$. Exprimer le nombre total d'arcs du graphe en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "r*(r-1)", variable: "r" }, difficulty: 6 },
    { title: r`Interpréter une matrice à coefficients $2$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 2 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté de sommets $S = \{1\,;\,2\,;\,3\}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Le sommet $1$ est l'origine de deux arcs vers le sommet $2$.`, r`Le sommet $2$ est l'origine d'un seul arc.`, r`Aucun arc n'arrive au sommet $2$.`, r`Le graphe possède exactement $4$ arcs.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-matrices-p7-s2": [
    { title: r`Longueur d'un chemin donné`, prompt: r`Dans un graphe orienté contenant les arcs $1 \to 2$, $2 \to 3$, $3 \to 1$ et $2 \to 4$, quelle est la longueur du chemin $1 \to 2 \to 3 \to 1 \to 2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Définition de la longueur d'un chemin`, prompt: r`Par définition, la longueur d'un chemin $s_0 \to s_1 \to \cdots \to s_k$ est :`, type: "qcm", options: [r`le nombre d'arcs empruntés, soit $k$`, r`le nombre de sommets de la suite, soit $k+1$`, r`le nombre de sommets distincts visités`, r`le nombre d'arcs moins un, soit $k-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nom du chemin de longueur nulle`, prompt: r`Pour $k=0$, comment appelle-t-on l'unique chemin de longueur $0$ allant d'un sommet $i$ vers lui-même ?`, type: "short", answer: { type: "short", accepted: ["vide", "chemin vide"] }, difficulty: 1 },
    { title: r`Unique chemin d'un graphe linéaire`, prompt: r`Un graphe orienté possède exactement les arcs $1 \to 2$, $2 \to 3$ et $3 \to 4$. Combien y a-t-il de chemins de longueur $3$ allant du sommet $1$ vers le sommet $4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Chemin avec répétitions autorisées`, prompt: r`Dans un graphe orienté, comment appelle-t-on un chemin tel que $1 \to 2 \to 1 \to 2$, dont les sommets ou les arcs peuvent être répétés ?`, type: "short", answer: { type: "short", accepted: ["promenade"] }, difficulty: 2 },
    { title: r`Reconnaître un chemin dans un graphe`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $1 \to 3$, $3 \to 2$, $2 \to 4$ et $4 \to 3$. Lequel des chemins suivants est un chemin du sommet $1$ vers le sommet $4$ ?`, type: "qcm", options: [r`$1 \to 3 \to 4$`, r`$1 \to 2 \to 3 \to 4$`, r`$1 \to 3 \to 2 \to 4$`, r`$1 \to 4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compter les chemins de longueur 3`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 1$, $2 \to 3$ et $3 \to 2$. Combien y a-t-il de chemins de longueur $3$ allant du sommet $1$ vers le sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés d'un chemin`, prompt: r`Parmi les affirmations suivantes sur les chemins d'un graphe orienté, cocher celles qui sont vraies.`, type: "multi", options: [r`Un chemin de longueur $3$ comporte exactement $4$ sommets, extrémités comprises.`, r`Un chemin de longueur $1$ est exactement un arc du graphe.`, r`Les sommets d'un chemin sont nécessairement deux à deux distincts.`, r`Un chemin de longueur $0$ peut relier deux sommets distincts.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Plus court chemin d'un graphe orienté`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 3$, $3 \to 4$, $2 \to 4$, $1 \to 3$ et $4 \to 1$. Quelle est la longueur du plus court chemin allant du sommet $3$ vers le sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Chemins de longueur 3 avec une boucle`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 3$, $3 \to 2$ et la boucle $1 \to 1$. Combien y a-t-il de chemins de longueur $3$ allant du sommet $1$ vers le sommet $2$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Promenades de longueur 4`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 1$, $2 \to 3$ et $3 \to 2$. Combien y a-t-il de chemins de longueur $4$ allant du sommet $1$ vers le sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Longueur maximale d'un chemin simple`, prompt: r`Dans un graphe orienté à $5$ sommets, quelle est la longueur maximale d'un chemin simple ?`, type: "qcm", options: [r`$3$`, r`$6$`, r`$5$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Repérer les chemins simples`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 3$, $3 \to 1$, $2 \to 4$ et $4 \to 2$. Cocher les affirmations vraies.`, type: "multi", options: [r`Le chemin $1 \to 2 \to 3 \to 1$ est un chemin simple.`, r`Le chemin $1 \to 2 \to 4$ est un chemin simple.`, r`Le chemin $1 \to 2 \to 3$ est un chemin simple de longueur $2$.`, r`Le chemin $1 \to 2 \to 4 \to 2$ est un chemin simple.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Dénombrer tous les chemins de longueur 2`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 3$, $3 \to 1$, $3 \to 4$ et $2 \to 4$. Combien y a-t-il de chemins de longueur $2$ dans ce graphe, tous départs et toutes arrivées confondus ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Chemin simple dans un graphe à 7 sommets`, prompt: r`Dans un graphe orienté à $7$ sommets, quelle est la longueur maximale possible d'un chemin simple ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Chemins de longueur 3 dans un graphe complet orienté`, prompt: r`On considère le graphe orienté complet sans boucle à $4$ sommets : pour chaque paire de sommets distincts, il existe un arc dans les deux sens. Combien y a-t-il de chemins de longueur $3$ allant du sommet $1$ vers le sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Chemins de longueur 2 dans un graphe complet orienté`, prompt: r`Dans le graphe orienté complet sans boucle à $n$ sommets, combien y a-t-il de chemins de longueur $2$ allant d'un sommet $i$ vers un sommet $j$ distinct de $i$ ?`, type: "qcm", options: [r`$n-1$`, r`$n-2$`, r`$n$`, r`$(n-2)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Chemins vides et chemins simples`, prompt: r`Un graphe orienté possède les arcs $1 \to 2$, $2 \to 3$, $3 \to 1$ et $2 \to 4$. Cocher les affirmations vraies.`, type: "multi", options: [r`Il existe un chemin de longueur $0$ du sommet $1$ vers le sommet $1$.`, r`Il existe un chemin de longueur $0$ du sommet $1$ vers le sommet $2$.`, r`Le chemin $1 \to 2 \to 3 \to 1 \to 2$ est un chemin simple.`, r`Le chemin $1 \to 2 \to 3 \to 1$ est un chemin de longueur $3$ du sommet $1$ vers le sommet $1$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 5 },
    { title: r`Promenades de longueur 4 sur un carré`, prompt: r`Dans le graphe non orienté formé d'un carré de sommets $1, 2, 3, 4$ (arêtes $1-2$, $2-3$, $3-4$, $4-1$), chaque arête peut être parcourue dans les deux sens. Combien y a-t-il de chemins de longueur $4$ allant du sommet $1$ vers le sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Nombre total de chemins de longueur 0`, prompt: r`Pour un graphe orienté à $r$ sommets, combien y a-t-il de chemins de longueur $0$ au total, tous sommets de départ et d'arrivée confondus ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$r$`, r`$r^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-matrices-p7-s3": [
    { title: r`Lire un coefficient de $M^2$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $4$ sommets. Combien y a-t-il de chemins de longueur $2$ allant du sommet $1$ vers le sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Interprétation du coefficient $(M^k)_{ij}$`, prompt: r`Pour un graphe orienté de matrice d'adjacence $M$, le coefficient $(M^k)_{ij}$ est égal :`, type: "qcm", options: [r`au nombre de chemins de longueur $k$ allant du sommet $j$ vers le sommet $i$`, r`au nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$`, r`au nombre de chemins de longueur $i+j$ allant du sommet $k$ vers le sommet $j$`, r`au nombre de chemins allant du sommet $i$ vers le sommet $j$ en au plus $k$ étapes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient hors diagonale de $M^0$`, prompt: r`Pour un graphe orienté à $3$ sommets de matrice d'adjacence $M$, combien vaut le coefficient $(M^0)_{12}$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Calculer un coefficient de $M^2$ par le produit`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $4$ sommets. Que vaut le coefficient $(M^2)_{32}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Coefficient diagonal de $M^0$`, prompt: r`Pour un graphe orienté de matrice d'adjacence $M$, combien vaut le coefficient diagonal $(M^0)_{ii}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 2 },
    { title: r`Coefficient $(M^3)_{22}$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $4$ sommets. Calculer le coefficient $(M^3)_{22}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Nombre total de chemins de longueur 2`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $4$ sommets. Combien y a-t-il de chemins de longueur $2$ dans tout le graphe ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Somme d'une ligne de $M^2$`, prompt: r`Dans un graphe orienté de matrice d'adjacence $M$, la somme des coefficients de la ligne $i$ de $M^2$ est égale :`, type: "qcm", options: [r`au nombre de chemins de longueur $2$ partant du sommet $i$`, r`au nombre de chemins de longueur $2$ arrivant au sommet $i$`, r`au nombre total de chemins de longueur $2$ du graphe`, r`au nombre d'arcs partant du sommet $i$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Lire $M^3$ pour dénombrer`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ et $M^3 = \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 1 & 0 & 0 & 1 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`Il y a exactement $2$ chemins de longueur $3$ allant du sommet $2$ vers le sommet $2$.`, r`Il y a un chemin de longueur $3$ allant du sommet $2$ vers le sommet $1$.`, r`Il y a un chemin de longueur $3$ allant du sommet $4$ vers le sommet $4$.`, r`Le nombre total de chemins de longueur $3$ est $8$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Puissance d'une matrice $2 \times 2$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $2$ sommets (un arc de $1$ vers $2$, un arc de $2$ vers $1$ et une boucle en $2$). Calculer le coefficient $(M^3)_{22}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Chemins de longueur 3 partant du sommet 3`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $4$ sommets. Combien y a-t-il de chemins de longueur $3$ partant du sommet $3$, toutes arrivées confondues ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Somme d'une colonne de $M^k$`, prompt: r`Dans un graphe orienté de matrice d'adjacence $M$, la somme des coefficients de la colonne $j$ de $M^k$ est égale :`, type: "qcm", options: [r`au nombre de chemins de longueur $k$ partant du sommet $j$`, r`au nombre total de chemins de longueur $k$ du graphe`, r`au nombre de chemins de longueur $k$ arrivant au sommet $j$`, r`au nombre de sommets atteints en $k$ étapes depuis le sommet $j$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Exploiter $M^2$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ et $M^2 = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`Il y a un chemin de longueur $2$ du sommet $2$ vers le sommet $4$.`, r`Il y a deux chemins de longueur $2$ du sommet $3$ vers le sommet $2$.`, r`Il y a un chemin de longueur $2$ du sommet $4$ vers le sommet $2$.`, r`Le nombre total de chemins de longueur $2$ est $5$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Nombre total de chemins de longueur 4`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $4$ sommets. Combien y a-t-il de chemins de longueur $4$ dans tout le graphe ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Formule de récurrence de la démonstration`, prompt: r`Dans la démonstration par récurrence du théorème sur le nombre de chemins, quelle formule obtient-on pour $(M^{k+1})_{ij}$ ?`, type: "qcm", options: [r`$(M^{k+1})_{ij} = (M^k)_{ij} + m_{ij}$`, r`$(M^{k+1})_{ij} = \sum_{\ell=1}^{r} m_{\ell i}\,(M^k)_{\ell j}$`, r`$(M^{k+1})_{ij} = \sum_{\ell=1}^{r} (M^k)_{ij}\, m_{\ell\ell}$`, r`$(M^{k+1})_{ij} = \sum_{\ell=1}^{r} (M^k)_{i\ell}\, m_{\ell j}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Chemins de longueur 5 dans un graphe à boucle`, prompt: r`Soit $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $2$ sommets (boucle en $1$, arcs $1 \to 2$ et $2 \to 1$). Combien y a-t-il de chemins de longueur $5$ allant du sommet $1$ vers le sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Expression de $(M^n)_{12}$`, prompt: r`Soit $M = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Pour tout entier $n \ge 1$, exprimer en fonction de $n$ le coefficient $(M^n)_{12}$.`, type: "expression", answer: { type: "expression", expected: "n", variable: "n" }, difficulty: 5 },
    { title: r`Lire $M^4$ pour dénombrer`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ et $M^4 = \begin{pmatrix} 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 2 & 0 & 0 & 2 \\ 0 & 2 & 0 & 0 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`Le coefficient $(M^4)_{13}$ vaut $2$.`, r`Il y a deux chemins de longueur $4$ allant du sommet $1$ vers le sommet $2$.`, r`Le nombre total de chemins de longueur $4$ dans le graphe est $10$.`, r`Il y a un chemin de longueur $4$ allant du sommet $2$ vers le sommet $2$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Chemins de longueur 4 avec arcs multiples`, prompt: r`Soit $M = \begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à $2$ sommets (deux arcs de $1$ vers $2$ et trois arcs de $2$ vers $1$). Combien y a-t-il de chemins de longueur $4$ allant du sommet $1$ vers le sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 6 },
    { title: r`Interprétation d'un terme de la somme`, prompt: r`Dans la démonstration par récurrence du théorème, on décompose un chemin de longueur $k+1$ de $i$ vers $j$ selon son avant-dernier sommet $\ell$. Que représente le produit $(M^k)_{i\ell}\, m_{\ell j}$ ?`, type: "qcm", options: [r`le nombre de chemins de longueur $k+1$ de $i$ vers $j$ dont l'avant-dernier sommet est $\ell$`, r`le nombre de chemins de longueur $k$ de $i$ vers $j$ passant par $\ell$`, r`le nombre d'arcs allant directement de $i$ vers $j$`, r`le nombre de chemins de longueur $k+1$ de $\ell$ vers $j$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-matrices-p7-s4": [
    { title: r`Degré d'un sommet d'après la matrice d'adjacence`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$. Quel est le degré du sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reconnaître la matrice d'un graphe non orienté simple`, prompt: r`Laquelle de ces matrices peut être la matrice d'adjacence d'un graphe non orienté simple ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre d'arêtes d'un graphe non orienté`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe non orienté. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Coefficients diagonaux d'un graphe simple`, prompt: r`Dans la matrice d'adjacence $M = (m_{ij})$ d'un graphe non orienté simple, que vaut chacun des coefficients diagonaux $m_{ii}$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Chaîne de longueur 1 entre deux sommets`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$ et $\{1,3\}$. Combien y a-t-il de chaînes de longueur $1$ entre les sommets $1$ et $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Chaînes de longueur 2 dans un chemin à quatre sommets`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$ et $\{3,4\}$. Combien y a-t-il de chaînes de longueur $2$ au total dans ce graphe, tous points de départ et d'arrivée confondus ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Degré d'un sommet dans un graphe donné par ses arêtes`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$ et $\{1,3\}$. Quel est le degré du sommet $3$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Chaînes de longueur 2 dans un cycle`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$ et $\{4,1\}$. Combien y a-t-il de chaînes de longueur $2$ entre les sommets $1$ et $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés de la matrice d'un graphe non orienté simple`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe non orienté simple. Cocher les affirmations vraies.`, type: "multi", options: [r`La matrice est symétrique : $m_{ij} = m_{ji}$ pour tous $i$ et $j$.`, r`La somme des coefficients de la ligne $i$ est le degré du sommet $i$.`, r`Tous les coefficients diagonaux valent $1$.`, r`La somme de tous les coefficients de la matrice est égale au nombre d'arêtes du graphe.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Symétrie des puissances de la matrice`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe non orienté et $k \in \mathbb{N}$. Pour tous sommets $i$ et $j$, a-t-on $(M^k)_{ij} = (M^k)_{ji}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Chaînes de longueur 2 entre deux sommets voisins`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$ et $\{1,3\}$. Combien y a-t-il de chaînes de longueur $2$ entre les sommets $1$ et $2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Calculer $M^2$ pour un cycle de longueur 4`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe non orienté en cycle de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$. À quoi est égale la matrice $M^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 & 0 & 2 \\ 0 & 2 & 2 & 0 \\ 0 & 2 & 2 & 0 \\ 2 & 0 & 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 2 & 0 & 0 \\ 2 & 2 & 0 & 0 \\ 0 & 0 & 2 & 2 \\ 0 & 0 & 2 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Lire les degrés et les chaînes dans une matrice symétrique`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe non orienté. Cocher les affirmations vraies.`, type: "multi", options: [r`Le graphe possède $5$ arêtes.`, r`Le sommet $2$ est de degré $3$.`, r`Le coefficient $(M^2)_{14}$ est nul.`, r`Le coefficient $(M^2)_{11}$ vaut $2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Chaînes de longueur 2 dans un graphe biparti complet`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\,;\,5\}$ dans lequel chaque sommet de $\{1\,;\,2\}$ est relié à chacun des sommets de $\{3\,;\,4\,;\,5\}$, sans aucune autre arête. Combien y a-t-il de chaînes de longueur $2$ au total dans ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Parité de la somme des degrés`, prompt: r`Dans un graphe non orienté simple à $4$ sommets, la somme des degrés de tous les sommets peut-elle être égale à $7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Chaînes de longueur 2 dans un graphe complet`, prompt: r`Soit $K_n$ le graphe complet non orienté à $n$ sommets, avec $n \ge 2$. Exprimer le nombre total de chaînes de longueur $2$ dans $K_n$, tous points de départ et d'arrivée confondus, en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)^2", variable: "n" }, difficulty: 4 },
    { title: r`Chaînes de longueur 3 fermées dans le graphe complet à quatre sommets`, prompt: r`Soit $K_4$ le graphe complet non orienté à $4$ sommets. Combien y a-t-il de chaînes de longueur $3$ reliant le sommet $1$ à lui-même ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Calculer $M^2$ pour le graphe complet à quatre sommets`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe complet non orienté à $4$ sommets. À quoi est égale la matrice $M^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 3 & 2 & 2 & 2 \\ 2 & 3 & 2 & 2 \\ 2 & 2 & 3 & 2 \\ 2 & 2 & 2 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 3 & 3 & 3 \\ 3 & 2 & 3 & 3 \\ 3 & 3 & 2 & 3 \\ 3 & 3 & 3 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 \\ 1 & 1 & 3 & 1 \\ 1 & 1 & 1 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 2 & 2 & 2 \\ 2 & 0 & 2 & 2 \\ 2 & 2 & 0 & 2 \\ 2 & 2 & 2 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés du graphe complet $K_n$`, prompt: r`Soit $K_n$ le graphe complet non orienté à $n$ sommets, avec $n \ge 2$, et $M$ sa matrice d'adjacence. Cocher les affirmations vraies.`, type: "multi", options: [r`La matrice d'adjacence possède des coefficients diagonaux nuls et des coefficients égaux à $1$ hors de la diagonale.`, r`Chaque sommet est de degré $n - 1$.`, r`Le nombre d'arêtes de $K_n$ vaut $n(n - 1)$.`, r`Tous les coefficients de la matrice $M^2$ sont égaux à $n - 1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Chaînes de longueur 3 dans un graphe non orienté`, prompt: r`Soit le graphe non orienté de sommets $S = \{1\,;\,2\,;\,3\,;\,4\}$ et d'arêtes $\{1,2\}$, $\{1,4\}$, $\{2,3\}$, $\{3,4\}$ et $\{2,4\}$. Combien y a-t-il de chaînes de longueur $3$ reliant le sommet $1$ au sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "exp-matrices-p7-s5": [
    { title: r`Chemins de longueur 2 avec la convention du cours`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Combien y a-t-il de chemins de longueur $2$ du sommet $1$ au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Interpréter le coefficient $m_{ij}$`, prompt: r`Dans la matrice d'adjacence $M = (m_{ij})$ d'un graphe orienté écrite selon la convention du cours, que représente le coefficient $m_{ij}$ ?`, type: "qcm", options: [r`Le nombre d'arcs allant du sommet $j$ vers le sommet $i$.`, r`Le nombre d'arcs allant du sommet $i$ vers le sommet $j$.`, r`Le nombre de chemins de longueur $2$ allant de $i$ vers $j$.`, r`Le nombre de chemins de longueur $i$ reliant le sommet $j$ à lui-même.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ligne ou colonne pour les chemins sortants`, prompt: r`Avec la convention du cours, pour compter les chemins de longueur $k$ qui partent du sommet $i$, faut-il additionner les coefficients de la ligne $i$ ou ceux de la colonne $i$ de la matrice $M^k$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["ligne"] }, difficulty: 1 },
    { title: r`Nombre d'arcs sortant d'un sommet`, prompt: r`Soit $M = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Combien d'arcs partent du sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Chemins de longueur 2 partant d'un sommet`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Combien y a-t-il de chemins de longueur $2$ partant du sommet $2$, quelle que soit leur extrémité ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Matrice écrite en colonnes : le piège de la transposée`, prompt: r`Un élève range les arcs en colonnes : sa matrice $N$ vérifie $n_{ij} =$ nombre d'arcs allant du sommet $j$ vers le sommet $i$, et il a trouvé $N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$. Dans le graphe réel, combien y a-t-il de chemins de longueur $2$ du sommet $1$ au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Repérer l'erreur d'interprétation de $(M^k)_{ij}$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Un élève affirme que $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant du sommet $j$ vers le sommet $i$. Quelle est la bonne explication ?`, type: "qcm", options: [r`Aucune erreur : $(M^k)_{ij}$ compte bien les chemins de longueur $k$ allant de $j$ vers $i$.`, r`Il a inversé les rôles de $i$ et $j$ : $(M^k)_{ij}$ compte les chemins de longueur $k$ allant de $i$ vers $j$.`, r`Il a oublié que la longueur est $k + 1$ et non $k$.`, r`Il a confondu $M^k$ avec la puissance $k$-ième de la transposée de $M$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Lire $(M^2)_{ij}$ et $(M^2)_{ji}$ dans un cycle orienté`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Cocher les affirmations vraies.`, type: "multi", options: [r`$(M^2)_{13} = 1$.`, r`$(M^2)_{31} = 1$.`, r`$(M^2)_{13}$ compte les chemins de longueur $2$ du sommet $1$ au sommet $3$.`, r`$(M^2)_{31}$ est nul.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Arcs arrivant à un sommet`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Combien d'arcs arrivent au sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Convention et graphe non orienté`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe non orienté. Si l'on numérotait les colonnes comme sommets de départ au lieu des lignes, obtiendrait-on la même matrice ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Piège de la transposée sur $(M^2)_{31}$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 2 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Que vaut le coefficient $(M^2)_{31}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Orientation des coefficients de $M^2$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$(M^2)_{13} = 1$ et $(M^2)_{31} = 0$.`, r`$(M^2)_{31} = 1$ et $(M^2)_{13} = 0$.`, r`$(M^2)_{13} = 0$ et $(M^2)_{31} = 0$.`, r`$(M^2)_{13} = 1$ et $(M^2)_{31} = 1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérifier la cohérence des coefficients de $M^2$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Cocher les affirmations vraies.`, type: "multi", options: [r`$(M^2)_{13} = 1$ : il existe un chemin de longueur $2$ du sommet $1$ au sommet $3$.`, r`$(M^2)_{31} = 1$ : il existe un chemin de longueur $2$ du sommet $3$ au sommet $1$.`, r`$(M^2)_{12} = 0$.`, r`$(M^2)_{32} = 1$ : le chemin $3 \to 1 \to 2$ montre qu'il existe un chemin de longueur $2$ du sommet $3$ au sommet $2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Matrice en colonnes et chemins de longueur 2`, prompt: r`Un élève range les arcs en colonnes : sa matrice $N$ vérifie $n_{ij} =$ nombre d'arcs allant du sommet $j$ vers le sommet $i$, et il a trouvé $N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$. Dans le graphe réel, combien y a-t-il de chemins de longueur $2$ du sommet $1$ au sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Matrice non symétrique et égalité $(M^k)_{ij} = (M^k)_{ji}$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté qui n'est pas symétrique. A-t-on nécessairement $(M^k)_{ij} = (M^k)_{ji}$ pour tout $k \in \mathbb{N}$ et tous sommets $i$ et $j$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Puissance d'une matrice et chemins`, prompt: r`Soit $M = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Exprimer le coefficient $(M^k)_{12}$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "2*k", variable: "k" }, difficulty: 4 },
    { title: r`Comparer $(M^3)_{21}$ et $(M^3)_{12}$`, prompt: r`Soit $M = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Que vaut le coefficient $(M^3)_{21}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Matrice qui compte les chemins de $j$ vers $i$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. On cherche une matrice $P$ dont le coefficient $p_{ij}$ est le nombre de chemins de longueur $2$ allant du sommet $j$ vers le sommet $i$. Quelle matrice $P$ convient ?`, type: "qcm", options: [r`$M^2$`, r`$M^{\top} M$`, r`$M + M^{\top}$`, r`$(M^2)^{\top}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Convention, transposée et somme des lignes`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté écrite selon la convention du cours. Cocher les affirmations vraies.`, type: "multi", options: [r`Pour tout $k$, $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant de $i$ vers $j$.`, r`Pour tout $k$, $(M^k)_{ji}$ est le nombre de chemins de longueur $k$ allant de $i$ vers $j$.`, r`Pour $k = 1$, on retrouve $m_{ij}$, nombre d'arcs allant de $i$ vers $j$.`, r`La somme des coefficients de la ligne $i$ de $M^k$ est le nombre de chemins de longueur $k$ arrivant au sommet $i$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Matrice en colonnes et chemins de longueur 2 vers le sommet 3`, prompt: r`Un élève range les arcs en colonnes : sa matrice $N$ vérifie $n_{ij} =$ nombre d'arcs allant du sommet $j$ vers le sommet $i$, et il a trouvé $N = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$. Dans le graphe réel, combien y a-t-il de chemins de longueur $2$ du sommet $1$ au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-graphes-methodes-s0": [
    { title: r`Degré d'un sommet dans un réseau d'associations`, prompt: r`Un réseau d'associations est modélisé par un graphe non orienté dont les sommets sont $A$, $B$, $C$, $D$, $E$, $F$ et dont les arêtes sont $AB$, $AC$, $BC$, $BD$, $CE$, $DE$, $EF$. Quel est le degré du sommet $E$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$, car $E$ est l'extrémité de quatre arêtes du réseau`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre d'arêtes déduit des degrés`, prompt: r`Dans un graphe non orienté, les degrés des six sommets sont $4$, $2$, $3$, $3$, $1$ et $3$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Degré entrant dans un graphe orienté`, prompt: r`Un graphe orienté possède les arcs $A \to B$, $A \to C$, $B \to C$, $C \to A$, $B \to D$ et $D \to A$. Quel est le degré entrant du sommet $A$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Nombre de matchs d'un championnat à n équipes`, prompt: r`Dans un championnat, $n$ équipes s'affrontent : chaque équipe rencontre chaque autre équipe exactement une fois. Exprimer le nombre total de matchs en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" }, difficulty: 1 },
    { title: r`Degré entrant manquant d'un graphe orienté`, prompt: r`Un graphe orienté possède cinq sommets $A$, $B$, $C$, $D$, $E$. Les degrés sortants sont $d^+(A)=2$, $d^+(B)=1$, $d^+(C)=3$, $d^+(D)=1$, $d^+(E)=1$, et les degrés entrants de $A$, $B$, $C$, $D$ valent respectivement $1$, $2$, $1$, $3$. Quelle est la valeur de $d^-(E)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$, car la somme des degrés entrants vaudrait $2\times5=10$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Poignées de main entre douze personnes`, prompt: r`$12$ personnes assistent à une réunion. Chacune serre la main une seule fois à chacune des $11$ autres personnes. Combien de poignées de main sont échangées au total ?`, type: "numeric", answer: { type: "numeric", value: 66 }, difficulty: 2 },
    { title: r`Lecture des degrés d'un graphe orienté`, prompt: r`Un graphe orienté possède les six arcs $A \to B$, $A \to C$, $B \to D$, $C \to B$, $D \to E$ et $E \to D$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le degré sortant de $A$ vaut $2$`, r`Le degré entrant de $B$ vaut $1$`, r`Le degré entrant de $A$ est nul`, r`Le degré entrant de $E$ vaut $2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Nombre d'arcs d'un graphe orienté régulier`, prompt: r`Dans un graphe orienté, chaque sommet a un degré sortant égal à $4$. Le graphe possède $n$ sommets. Exprimer le nombre d'arcs du graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4*n", variable: "n" }, difficulty: 2 },
    { title: r`Liste de degrés réalisable par un graphe simple`, prompt: r`Un graphe non orienté simple possède $5$ sommets : deux sommets distincts sont reliés par au plus une arête, et aucun sommet n'est relié à lui-même. Laquelle des listes suivantes peut être la liste des degrés de ses cinq sommets ?`, type: "qcm", options: [r`$(4\,;\,3\,;\,2\,;\,1\,;\,1)$`, r`$(3\,;\,3\,;\,3\,;\,3\,;\,2)$`, r`$(4\,;\,4\,;\,2\,;\,1\,;\,1)$`, r`$(5\,;\,3\,;\,2\,;\,2\,;\,2)$, car la somme des degrés vaut $14$, qui est paire`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de sommets d'un graphe orienté`, prompt: r`Un graphe orienté possède $14$ arcs. Quatre sommets ont un degré sortant égal à $2$ et tous les autres sommets ont un degré sortant égal à $1$. Combien de sommets possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Degrés entrants et nombre de sommets`, prompt: r`Un graphe orienté possède $12$ arcs. Six sommets ont un degré entrant égal à $1$ et tous les autres sommets ont un degré entrant égal à $2$. Combien de sommets possède ce graphe ?`, type: "short", answer: { type: "short", accepted: ["9"] }, difficulty: 3 },
    { title: r`Nombre d'arêtes avec deux degrés imposés`, prompt: r`Un graphe non orienté possède $n$ sommets de degré $4$ et $2n$ sommets de degré $1$, tous les autres sommets étant de degré nul. Exprimer le nombre d'arêtes du graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n", variable: "n" }, difficulty: 3 },
    { title: r`Nombre maximal d'arêtes sans sommet de degré 7`, prompt: r`Un graphe non orienté simple possède $8$ sommets. Aucun de ses sommets n'est relié aux sept autres sommets. Quel est le nombre maximal d'arêtes que ce graphe peut posséder ?`, type: "qcm", options: [r`$24$`, r`$28$, car le graphe complet à $8$ sommets est le plus dense possible`, r`$21$, car il faut retirer une arête partant de chaque sommet, soit $7$ arêtes`, r`$25$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Poignées de main avec une personne exceptionnelle`, prompt: r`Lors d'une réunion de $15$ personnes, quatorze personnes serrent la main d'exactement $4$ autres personnes, et la dernière serre la main de $6$ personnes. On modélise ces poignées de main par un graphe non orienté. Combien de poignées de main sont échangées au total ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 4 },
    { title: r`Nombre d'arêtes d'un graphe régulier de degré n - 3`, prompt: r`Un graphe non orienté simple possède $n$ sommets, avec $n \ge 4$, et chaque sommet est relié à exactement $n-3$ autres sommets. Exprimer le nombre d'arêtes de ce graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-3)/2", variable: "n" }, difficulty: 4 },
    { title: r`Modélisation des contacts d'une association`, prompt: r`Neuf membres d'une association déclarent le nombre de membres avec lesquels ils sont en contact direct : $4$, $4$, $3$, $3$, $2$, $2$, $2$, $1$, $1$. On modélise ces contacts par un graphe non orienté simple. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le graphe possède $11$ arêtes`, r`La somme des degrés vaut $22$`, r`Un membre peut être en contact avec les huit autres`, r`Ajouter un contact augmente la somme des degrés de $2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Impossibilité d'un graphe presque 2-régulier`, prompt: r`Un graphe non orienté simple possède $2026$ arêtes. Tous ses sommets sont de degré $2$, sauf un seul qui est de degré $3$. Que peut-on affirmer ?`, type: "qcm", options: [r`Le graphe possède $2026$ sommets, car le nombre de sommets égale le nombre d'arêtes`, r`Le graphe possède $2027$ sommets, car la somme des degrés vaut $4053$`, r`Le graphe possède $2025$ sommets, car chaque sommet de degré $2$ compte pour une arête`, r`Un tel graphe n'existe pas, car la somme des degrés vaudrait $4053$, un nombre impair`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Sommets de degré 2 et 3 dans un graphe de 21 arêtes`, prompt: r`Un graphe non orienté simple possède $21$ arêtes. Tous ses sommets sont de degré $2$ ou $3$, et il y a deux fois plus de sommets de degré $2$ que de sommets de degré $3$. Combien de sommets possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 5 },
    { title: r`Propriétés vraies pour tout graphe simple`, prompt: r`Dans un graphe non orienté simple à $n$ sommets, avec $n \ge 2$, quelles affirmations sont toujours vraies ?`, type: "multi", options: [r`La somme des degrés vaut $2\lvert E\rvert$`, r`Le nombre de sommets de degré impair est pair`, r`Si tous les sommets ont le même degré $d$, alors $nd$ est pair`, r`Si $n$ est impair, la somme des degrés est impaire`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre maximal de sommets universels`, prompt: r`Un graphe non orienté simple possède $9$ sommets et $30$ arêtes. Un sommet est dit universel s'il est relié aux huit autres sommets. Quel est le nombre maximal de sommets universels que ce graphe peut posséder ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-graphes-methodes-s1": [
    { title: r`Reconnaître la matrice d'un graphe simple non orienté`, prompt: r`Parmi les matrices suivantes, laquelle peut être la matrice d'adjacence d'un graphe simple non orienté à trois sommets ?`, type: "qcm", options: [r`$\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&0&0\end{pmatrix}$`, r`$\begin{pmatrix}1&1&0\\ 1&1&1\\ 0&1&1\end{pmatrix}$`, r`$\begin{pmatrix}0&1&1\\ 1&0&1\\ 1&1&0\end{pmatrix}$`, r`$\begin{pmatrix}0&2&1\\ 2&0&1\\ 1&1&0\end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Degré d'un sommet lu sur la matrice`, prompt: r`Un graphe non orienté a pour matrice d'adjacence, dans l'ordre des sommets $1,2,3,4$ : $$M=\begin{pmatrix}0&1&0&1\\ 1&0&1&1\\ 0&1&0&0\\ 1&1&0&0\end{pmatrix}.$$ Quel est le degré du sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Nombre d'arêtes d'un graphe non orienté`, prompt: r`Un graphe non orienté à cinq sommets a pour matrice d'adjacence $M=\begin{pmatrix}0&1&0&1&1\\ 1&0&1&0&0\\ 0&1&0&1&1\\ 1&0&1&0&1\\ 1&0&1&1&0\end{pmatrix}$. Combien d'arêtes comporte ce graphe ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Nombre maximal d'arcs d'un graphe orienté simple`, prompt: r`Un graphe orienté simple sans boucle possède $n$ sommets ($n\ge 2$) : sa matrice d'adjacence ne contient que des $0$ et des $1$ et sa diagonale est nulle. Exprimer le nombre maximal d'arcs d'un tel graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)", variable: "n" }, difficulty: 1 },
    { title: r`Matrice d'un graphe orienté décrit par ses arcs`, prompt: r`Un graphe orienté a pour arcs $1\to2$, $1\to3$, $2\to3$, $3\to1$ et $3\to2$. Dans l'ordre des sommets $1,2,3$, quelle est sa matrice d'adjacence ?`, type: "qcm", options: [r`$\begin{pmatrix}0&1&1\\ 1&0&1\\ 1&1&0\end{pmatrix}$`, r`$\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&1&0\end{pmatrix}$`, r`$\begin{pmatrix}0&0&1\\ 1&0&1\\ 1&1&0\end{pmatrix}$`, r`$\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&0&0\end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre d'arcs avec un arc multiple`, prompt: r`Un graphe orienté à trois sommets a pour matrice d'adjacence $M=\begin{pmatrix}0&2&1\\ 1&0&1\\ 0&1&0\end{pmatrix}$ : le coefficient $2$ signifie que deux arcs relient le sommet $1$ au sommet $2$. Combien d'arcs comporte ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Propriétés de la matrice d'un graphe simple non orienté`, prompt: r`Soit $G$ un graphe simple non orienté à $n$ sommets et $M$ sa matrice d'adjacence. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$M$ est symétrique et sa diagonale est nulle.`, r`La somme de tous les coefficients de $M$ est égale au nombre d'arêtes de $G$.`, r`Le degré d'un sommet est la somme de la ligne correspondante de $M$.`, r`La somme de tous les coefficients de $M$ est un entier pair.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Nombre d'arêtes exprimé en fonction du paramètre a`, prompt: r`La matrice $M=\begin{pmatrix}0&1&a\\ 1&0&1\\ a&1&0\end{pmatrix}$, où $a$ est un entier naturel, est la matrice d'adjacence d'un graphe non orienté à trois sommets (plusieurs arêtes entre deux sommets sont possibles). Exprimer le nombre d'arêtes de ce graphe en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a+2", variable: "a" }, difficulty: 2 },
    { title: r`Lire les degrés et le nombre d'arcs d'un graphe orienté`, prompt: r`Un graphe orienté à quatre sommets a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1&0\\ 0&0&1&1\\ 1&0&0&1\\ 0&1&0&0\end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Le graphe comporte $7$ arcs et le sommet $3$ a pour degré entrant $2$.`, r`Le graphe comporte $14$ arcs, car il faut additionner les degrés sortants et entrants.`, r`Le graphe comporte $7$ arêtes, car le graphe est non orienté.`, r`Le graphe comporte $7$ arcs et le sommet $4$ a pour degré sortant $2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre d'arêtes d'un graphe non orienté avec multi-arêtes`, prompt: r`Un graphe non orienté à quatre sommets, dans lequel deux sommets peuvent être reliés par plusieurs arêtes, a pour matrice d'adjacence $M=\begin{pmatrix}0&2&1&1\\ 2&0&1&2\\ 1&1&0&2\\ 1&2&2&0\end{pmatrix}$. Combien d'arêtes comporte ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Degrés et somme des coefficients d'un graphe orienté`, prompt: r`Soit $G$ un graphe orienté sans boucle à $n$ sommets et $M$ sa matrice d'adjacence. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le degré sortant du sommet $i$ est la somme de la ligne $i$ de $M$.`, r`Le degré entrant du sommet $j$ est la somme de la ligne $j$ de $M$.`, r`La somme de tous les coefficients de $M$ est égale au nombre d'arcs de $G$.`, r`La somme des degrés sortants de tous les sommets est égale à la somme des degrés entrants.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Reconnaître un graphe simple à partir de sa matrice`, prompt: r`Un graphe non orienté à quatre sommets a pour matrice d'adjacence $M=\begin{pmatrix}0&1&2&0\\ 1&0&1&1\\ 2&1&0&1\\ 0&1&1&0\end{pmatrix}$. Ce graphe est-il simple ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Déterminer un paramètre connaissant le nombre d'arêtes`, prompt: r`La matrice $M=\begin{pmatrix}0&1&a&1\\ 1&0&1&2\\ a&1&0&1\\ 1&2&1&0\end{pmatrix}$, où $a$ est un entier naturel, est la matrice d'adjacence d'un graphe non orienté à quatre sommets qui possède exactement $9$ arêtes. Que vaut $a$ ?`, type: "qcm", options: [r`$6$, car on obtient $a+12=18$`, r`$3$`, r`$15$, car on obtient $2a=18+12$`, r`$4,5$, soit la moyenne $18\div4$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver le degré commun à huit sommets`, prompt: r`Un graphe simple non orienté possède $9$ sommets et exactement $14$ arêtes. Huit de ses sommets ont le même degré $d$ et le neuvième sommet a pour degré $4$. Que vaut $d$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Nombre d'arêtes d'un graphe régulier de degré 3`, prompt: r`Un graphe simple non orienté possède $n$ sommets et chacun de ses sommets est de degré $3$ (un tel graphe n'existe que pour certaines valeurs de $n$). Exprimer le nombre d'arêtes de ce graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/2", variable: "n" }, difficulty: 4 },
    { title: r`Vrai ou faux sur les matrices d'adjacence`, prompt: r`Quelles affirmations sont vraies pour tout graphe non orienté (plusieurs arêtes entre deux sommets sont possibles) à $n\ge 1$ sommets, de matrice d'adjacence $M$ ?`, type: "multi", options: [r`La somme de tous les coefficients de $M$ est un nombre pair.`, r`Si $M$ ne contient que des $0$ et des $1$ et que sa diagonale est nulle, alors le graphe est simple.`, r`Toute matrice symétrique à coefficients entiers naturels et de diagonale nulle est la matrice d'adjacence d'un graphe non orienté.`, r`Le nombre d'arêtes est la somme de tous les coefficients de $M$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Degrés incompatibles avec un nombre entier d'arêtes`, prompt: r`Un graphe simple non orienté posséderait $2026$ sommets : $2025$ d'entre eux seraient de degré $3$ et le dernier de degré $4$. Quelle proposition est correcte ?`, type: "qcm", options: [r`Le graphe possède $3039$ arêtes.`, r`Le graphe possède $3040$ arêtes.`, r`Le graphe possède $6079$ arêtes.`, r`Un tel graphe n'existe pas, car la somme des degrés est impaire.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Graphe presque complet : nombre d'arêtes en fonction de n`, prompt: r`Un graphe simple non orienté possède $n$ sommets ($n\ge 4$) et exactement $n$ arêtes de moins que le graphe complet de même taille, dans lequel tous les sommets sont reliés deux à deux. Exprimer le nombre d'arêtes de ce graphe en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-3)/2", variable: "n" }, difficulty: 5 },
    { title: r`Degré sortant manquant dans un graphe orienté complet`, prompt: r`Un graphe orienté possède $9$ sommets et, entre deux sommets distincts, il existe toujours exactement un arc (dans l'un des deux sens). Les degrés sortants de huit des sommets sont $2,3,3,4,4,5,5,6$. Quel est le degré sortant du neuvième sommet ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Déterminer un coefficient inconnu d'une matrice orientée`, prompt: r`La matrice $M=\begin{pmatrix}0&1&a&0\\ 0&0&1&1\\ 1&0&0&b\\ 0&1&0&0\end{pmatrix}$, où $a$ et $b$ sont des entiers naturels, est la matrice d'adjacence d'un graphe orienté sans boucle à quatre sommets (plusieurs arcs entre deux sommets sont possibles). Ce graphe possède $13$ arcs et le sommet $3$ a pour degré entrant $4$. Que vaut $b$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$8$, c'est-à-dire $a+b$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-graphes-methodes-s2": [
    { title: r`Chemins de longueur 2 d'un graphe orienté`, prompt: r`On considère le graphe orienté à trois sommets $1,2,3$ dont la matrice d'adjacence est
$$M=\begin{pmatrix}0&1&1\\ 1&0&0\\ 1&0&0\end{pmatrix}.$$
Combien y a-t-il de chemins de longueur $2$ allant du sommet $1$ au sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Interpréter le coefficient (M^3)_{21}`, prompt: r`Soit $G$ un graphe orienté à $n$ sommets, de matrice d'adjacence $M$. Que représente le coefficient $(M^3)_{21}$ de la matrice $M^3$ ?`, type: "qcm", options: [r`Le nombre de chemins de longueur $2$ allant du sommet $1$ au sommet $3$.`, r`Le nombre de chemins de longueur $3$ allant du sommet $2$ au sommet $1$.`, r`Le nombre de chemins de longueur $3$ allant du sommet $1$ au sommet $2$.`, r`Le nombre de chemins de longueur $3$ allant du sommet $2$ au sommet $1$ sans répéter de sommet.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Symétrie de la matrice M^k`, prompt: r`Soit $G$ un graphe non orienté de matrice d'adjacence $M$. Pour tout entier $k\ge1$, la matrice $M^k$ vérifie $(M^k)_{ij}=(M^k)_{ji}$ pour tous sommets $i$ et $j$. Comment appelle-t-on une telle matrice ?`, type: "short", answer: { type: "short", accepted: ["symetrique"] }, difficulty: 1 },
    { title: r`Coefficient (M^2)_{11} en fonction de a`, prompt: r`On considère la matrice $M=\begin{pmatrix}a&1\\ 1&0\end{pmatrix}$, où $a$ est un nombre réel. Exprimer le coefficient $(M^2)_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^2+1", variable: "a" }, difficulty: 1 },
    { title: r`Nombre total de chemins de longueur 2`, prompt: r`On considère le graphe orienté à trois sommets $1,2,3$ de matrice d'adjacence
$$M=\begin{pmatrix}0&1&1\\ 1&0&1\\ 0&1&0\end{pmatrix}.$$
Combien y a-t-il de chemins de longueur $2$ au total dans ce graphe, tous sommets de départ et d'arrivée confondus ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Chaînes de longueur 3 dans le triangle`, prompt: r`On considère le graphe non orienté complet à trois sommets $1,2,3$ (chaque sommet est relié aux deux autres) et sa matrice d'adjacence
$$M=\begin{pmatrix}0&1&1\\ 1&0&1\\ 1&1&0\end{pmatrix}.$$
Combien y a-t-il de chaînes de longueur $3$ allant du sommet $1$ au sommet $2$ ?`, type: "qcm", options: [r`$2$`, r`$4$, le nombre de chaînes de longueur $2$ partant du sommet $1$`, r`$6$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Propriétés des puissances de la matrice`, prompt: r`Soit $G$ un graphe à $n$ sommets de matrice d'adjacence $M$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$M^0=I_n$ : le seul chemin de longueur $0$ va d'un sommet vers lui-même.`, r`Si $G$ est non orienté, alors $M^k$ est symétrique pour tout entier $k\ge1$.`, r`Pour tout sommet $i$, le coefficient $(M^k)_{ii}$ compte les chemins de longueur $k$ de $i$ vers $i$.`, r`Le coefficient $(M^k)_{ij}$ ne compte que les chemins dont les sommets sont deux à deux distincts.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Chemins de longueur 3 dans un graphe orienté`, prompt: r`On considère le graphe orienté à trois sommets $1,2,3$ de matrice d'adjacence
$$M=\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&1&0\end{pmatrix}.$$
Combien y a-t-il de chemins de longueur $3$ allant du sommet $2$ au sommet $3$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2$`, r`$5$, le nombre total d'arcs du graphe`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Chaînes fermées de longueur 4`, prompt: r`On considère le graphe non orienté à quatre sommets $1,2,3,4$ dont les arêtes sont $12$, $23$, $34$, $41$ et $13$ (le cycle $1-2-3-4-1$ complété par la diagonale $13$). Sa matrice d'adjacence est
$$M=\begin{pmatrix}0&1&1&1\\ 1&0&1&0\\ 1&1&0&1\\ 1&0&1&0\end{pmatrix}.$$
Combien y a-t-il de chaînes fermées de longueur $4$ partant du sommet $1$, c'est-à-dire de chaînes de longueur $4$ allant de $1$ à $1$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Calculer (M^4)_{13} à partir de M^2`, prompt: r`On considère le graphe orienté à quatre sommets $1,2,3,4$ de matrice d'adjacence
$$M=\begin{pmatrix}0&1&1&0\\ 0&0&1&1\\ 1&0&0&1\\ 1&0&0&0\end{pmatrix}.$$
Combien y a-t-il de chemins de longueur $4$ allant du sommet $1$ au sommet $3$ ?`, type: "qcm", options: [r`$4$`, r`$2$`, r`$3$`, r`$6$, la somme des coefficients de la première ligne de $M^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Chemins de longueur nulle`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe à $n$ sommets. Pour deux sommets distincts $i$ et $j$, combien y a-t-il de chemins de longueur $0$ allant de $i$ vers $j$ ?`, type: "short", answer: { type: "short", accepted: ["0", "aucun"] }, difficulty: 3 },
    { title: r`Chaînes de longueur 2 dans une étoile`, prompt: r`Soit $n\ge1$ un entier. On considère le graphe non orienté en forme d'étoile formé d'un sommet central relié à $n$ feuilles, sans aucune autre arête. Exprimer en fonction de $n$ le nombre total de chaînes de longueur $2$ dans ce graphe, tous départs et arrivées confondus.`, type: "expression", answer: { type: "expression", expected: "n^2+n", variable: "n" }, difficulty: 3 },
    { title: r`Étape d'hérédité de la démonstration par récurrence`, prompt: r`On démontre par récurrence sur $k\ge1$ que $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ de $i$ vers $j$. Dans l'étape d'hérédité, on suppose la propriété vraie au rang $k$ : un chemin de longueur $k+1$ de $i$ vers $j$ est la concaténation d'un chemin de longueur $k$ de $i$ vers un sommet $\ell$ et d'un arc de $\ell$ vers $j$. Quelle égalité traduit ce dénombrement ?`, type: "qcm", options: [r`$(M^{k+1})_{ij}=(M^k)_{ij}\,m_{ij}$`, r`$(M^{k+1})_{ij}=\sum_{\ell=1}^{n}(M^k)_{i\ell}\,(M^k)_{\ell j}$`, r`$(M^{k+1})_{ij}=\sum_{\ell=1}^{n}(M^k)_{i\ell}\,m_{\ell j}$`, r`$(M^{k+1})_{ij}=\sum_{\ell=1}^{n}(M^k)_{i\ell}\,m_{j\ell}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sommes de lignes et de colonnes`, prompt: r`Soit $G$ un graphe orienté à $n$ sommets de matrice d'adjacence $M$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La somme des coefficients de la ligne $i$ de $M$ est le nombre d'arcs partant du sommet $i$.`, r`La somme des coefficients de la colonne $j$ de $M$ est le nombre d'arcs arrivant au sommet $j$.`, r`Pour tout entier $k\ge1$, la matrice $M^k$ est symétrique.`, r`Pour tout entier $k\ge1$, la somme de tous les coefficients de $M^k$ est le nombre total de chemins de longueur $k$ dans $G$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Chaînes fermées de longueur 3 dans K_n`, prompt: r`Pour $n\ge3$, on considère le graphe complet $K_n$ à $n$ sommets (tous les sommets sont reliés deux à deux) et sa matrice d'adjacence $M$. Exprimer en fonction de $n$ le nombre de chaînes fermées de longueur $3$ partant d'un sommet donné, c'est-à-dire le coefficient $(M^3)_{11}$.`, type: "expression", answer: { type: "expression", expected: "(n-1)*(n-2)", variable: "n" }, difficulty: 4 },
    { title: r`Lecture de M^2 et M^3 sur un graphe orienté`, prompt: r`On considère le graphe orienté à trois sommets $1,2,3$ de matrice d'adjacence
$$M=\begin{pmatrix}0&1&1\\ 1&0&0\\ 0&1&0\end{pmatrix}.$$
Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(M^2)_{13}=0$ : il n'existe aucun chemin de longueur $2$ du sommet $1$ au sommet $3$.`, r`$(M^2)_{21}=1$ : il existe un chemin de longueur $2$ du sommet $2$ au sommet $1$.`, r`Il existe exactement un chemin de longueur $3$ du sommet $1$ au sommet $3$.`, r`Le nombre total de chemins de longueur $2$ dans ce graphe est $5$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Chaînes fermées de longueur 6`, prompt: r`On considère le graphe non orienté à quatre sommets $1,2,3,4$ obtenu en retirant l'arête $34$ au graphe complet $K_4$ : les arêtes sont $12$, $13$, $14$, $23$ et $24$. Sa matrice d'adjacence est
$$M=\begin{pmatrix}0&1&1&1\\ 1&0&1&1\\ 1&1&0&0\\ 1&1&0&0\end{pmatrix}.$$
Combien y a-t-il de chaînes fermées de longueur $6$ partant du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 91 }, difficulty: 5 },
    { title: r`Dénombrer tous les chemins de longueur 3`, prompt: r`Un graphe orienté possède $5$ sommets. Chaque sommet est l'origine d'exactement $2$ arcs et l'extrémité d'exactement $2$ arcs. Combien y a-t-il de chemins de longueur $3$ au total dans ce graphe, tous sommets de départ et d'arrivée confondus ?`, type: "qcm", options: [r`$10$`, r`$40$`, r`$25$`, r`$125$, en calculant $5^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Trajets de longueur 4 dans un réseau`, prompt: r`Une société de livraison dessert quatre entrepôts numérotés $1,2,3,4$. Les liaisons directes à sens unique sont $1\to2$, $1\to4$, $2\to3$, $3\to1$, $3\to4$, $4\to2$ et $4\to3$. La matrice d'adjacence associée est
$$M=\begin{pmatrix}0&1&0&1\\ 0&0&1&0\\ 1&0&0&1\\ 0&1&1&0\end{pmatrix}.$$
Combien y a-t-il de trajets de longueur $4$ (comportant quatre liaisons) allant de l'entrepôt $1$ à l'entrepôt $4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Chaînes de longueur 3 entre deux sommets de K_n`, prompt: r`Pour $n\ge3$, on considère le graphe complet $K_n$ à $n$ sommets et sa matrice d'adjacence $M$. Soient $i$ et $j$ deux sommets distincts. Exprimer en fonction de $n$ le nombre de chaînes de longueur $3$ allant de $i$ vers $j$, c'est-à-dire le coefficient $(M^3)_{ij}$.`, type: "expression", answer: { type: "expression", expected: "n^2-3*n+3", variable: "n" }, difficulty: 6 },
  ],
  "exp-graphes-methodes-s3": [
    { title: r`Caractérisation d'un graphe orienté fortement connexe`, prompt: r`Un graphe orienté $G$ de matrice d'adjacence $M$ est dit fortement connexe lorsque :`, type: "qcm", options: [r`pour tous sommets $i$ et $j$, il existe un chemin allant de $i$ vers $j$`, r`il existe une chaîne reliant deux sommets quelconques du graphe, ce qui suppose que le graphe est non orienté`, r`chaque sommet possède au moins un arc entrant et au moins un arc sortant`, r`sa matrice d'adjacence $M$ est symétrique`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Poids total des chemins de longueur 2 de A à A`, prompt: r`Un graphe pondéré orienté à trois sommets $A$, $B$, $C$ a pour matrice des poids $W=\begin{pmatrix}0&3&1\\ 2&0&4\\ 5&2&0\end{pmatrix}$. Quel est le poids total des chemins de longueur $2$ allant de $A$ vers $A$, c'est-à-dire la valeur de $(W^2)_{AA}$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Coefficient $(W^2)_{11}$ en fonction de a`, prompt: r`On considère le graphe pondéré orienté à deux sommets dont la matrice des poids est $W=\begin{pmatrix}0&a\\ 3&0\end{pmatrix}$, où $a$ est un réel non nul. Exprimer le coefficient $(W^2)_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3*a", variable: "a" }, difficulty: 1 },
    { title: r`Somme des coefficients d'une ligne de transition`, prompt: r`Dans un graphe probabiliste, les coefficients d'une matrice de transition $P$ sont des probabilités rangées par ligne. À quelle valeur est égale la somme des coefficients de chaque ligne de $P$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Critère matriciel de forte connexité`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M$. Quelle condition matricielle caractérise exactement la forte connexité de $G$ ?`, type: "qcm", options: [r`$M$ est une matrice symétrique à coefficients positifs`, r`tous les coefficients de $M$ sont strictement positifs`, r`pour tout couple de sommets $(i,j)$, il existe un entier $k$ tel que $(M^k)_{ij}>0$`, r`il existe un entier $k$ tel que la matrice $M^k$ soit symétrique, ce qui assure l'existence de chemins dans les deux sens`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Poids total des chemins de longueur 2 de B à B`, prompt: r`Un graphe pondéré orienté à trois sommets $A$, $B$, $C$ a pour matrice des poids $W=\begin{pmatrix}0&2&0\\ 1&0&3\\ 4&1&0\end{pmatrix}$. Quel est le poids total des chemins de longueur $2$ allant de $B$ vers $B$, c'est-à-dire $(W^2)_{BB}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Connexité et puissances de la matrice d'adjacence`, prompt: r`Soit $G$ un graphe orienté de matrice d'adjacence $M$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $M^k$ est strictement positive pour un certain entier $k$, alors $G$ est fortement connexe.`, r`Si $G$ est fortement connexe, alors $M^2$ est strictement positive.`, r`Si $G$ est fortement connexe, alors pour tout couple $(i,j)$ il existe un entier $k$ tel que $(M^k)_{ij}>0$.`, r`Si $M$ contient un coefficient nul, alors $G$ n'est pas fortement connexe.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Coefficient $(W^2)_{11}$ en fonction de a (matrice 2 x 2)`, prompt: r`On considère la matrice des poids $W=\begin{pmatrix}a&1\\ 2&0\end{pmatrix}$, où $a$ est un réel. Exprimer le coefficient $(W^2)_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^2+2", variable: "a" }, difficulty: 2 },
    { title: r`Poids total des chemins de longueur 3 de B à C`, prompt: r`Un graphe pondéré orienté à trois sommets $A$, $B$, $C$ a pour matrice des poids $W=\begin{pmatrix}0&2&1\\ 3&0&2\\ 1&4&0\end{pmatrix}$. Quel est le poids total des chemins de longueur $3$ allant de $B$ vers $C$, c'est-à-dire $(W^3)_{BC}$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Plus petite puissance strictement positive`, prompt: r`On considère le graphe orienté de matrice d'adjacence $M=\begin{pmatrix}0&1&0\\ 0&0&1\\ 1&0&1\end{pmatrix}$. Quel est le plus petit entier $k$ tel que tous les coefficients de $M^k$ soient strictement positifs ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$, car il faut dépasser le nombre de sommets du graphe`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Poids total des chemins de longueur 2 de B à B (avec boucle)`, prompt: r`Un graphe pondéré orienté à trois sommets $A$, $B$, $C$ a pour matrice des poids $W=\begin{pmatrix}0&2&1\\ 3&0&4\\ 2&5&1\end{pmatrix}$. Quel est le poids total des chemins de longueur $2$ allant de $B$ vers $B$, c'est-à-dire $(W^2)_{BB}$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 3 },
    { title: r`Probabilité de retour en deux étapes en fonction de a`, prompt: r`On considère un graphe probabiliste à trois sommets dont la matrice de transition est $P=\begin{pmatrix}\frac12&\frac12&0\\ 0&\frac12&\frac12\\ a&0&1-a\end{pmatrix}$, avec $a\in[0;1]$. Exprimer la probabilité de passer de l'état $3$ à l'état $1$ en deux étapes, c'est-à-dire $(P^2)_{31}$, en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3*a/2-a^2", variable: "a" }, difficulty: 3 },
    { title: r`Poids total des chemins de longueur 3 de A à D`, prompt: r`Un graphe pondéré orienté à quatre sommets $A$, $B$, $C$, $D$ a pour matrice des poids $W=\begin{pmatrix}0&2&0&1\\ 1&0&3&0\\ 0&1&0&2\\ 3&0&1&0\end{pmatrix}$. Quel est le poids total des chemins de longueur $3$ allant de $A$ vers $D$, c'est-à-dire $(W^3)_{AD}$ ?`, type: "qcm", options: [r`$17$`, r`$19$`, r`$26$`, r`$22$, en additionnant les chemins qui passent par $B$ et par $C$ sans tenir compte de l'ordre`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Probabilité d'aller de A à C en deux étapes`, prompt: r`Un graphe probabiliste à trois sommets $A$, $B$, $C$ a pour matrice de transition $P=\begin{pmatrix}0{,}5&0{,}25&0{,}25\\ 0&0{,}5&0{,}5\\ 0{,}25&0{,}25&0{,}5\end{pmatrix}$. Quelle est la probabilité de passer de $A$ à $C$ en exactement deux étapes, c'est-à-dire $(P^2)_{AC}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Plus petite puissance strictement positive (matrice 3 x 3)`, prompt: r`On considère le graphe orienté de matrice d'adjacence $M=\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&0&0\end{pmatrix}$. Quel est le plus petit entier $k$ tel que tous les coefficients de $M^k$ soient strictement positifs ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 4 },
    { title: r`Coefficient $(W^3)_{11}$ en fonction de a`, prompt: r`On considère la matrice des poids $W=\begin{pmatrix}a&1&0\\ 1&0&2\\ 0&1&0\end{pmatrix}$, où $a$ est un réel. Exprimer le coefficient $(W^3)_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^3+2*a", variable: "a" }, difficulty: 4 },
    { title: r`Valeur de x pour un poids total de 27`, prompt: r`On considère le graphe pondéré orienté à quatre sommets $A$, $B$, $C$, $D$ de matrice des poids $W(x)=\begin{pmatrix}0&2&0&1\\ 1&0&x&0\\ 0&1&0&2\\ 3&0&1&0\end{pmatrix}$, où $x$ est un réel positif. Pour quelle valeur de $x$ le poids total des chemins de longueur $3$ allant de $A$ vers $D$ vaut-il $27$ ?`, type: "qcm", options: [r`$x=2$, en résolvant $4x+7=15$ au lieu de $27$`, r`$x=3$`, r`$x=4$`, r`$x=5$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Probabilités et puissances d'une matrice de transition`, prompt: r`On considère un graphe probabiliste à trois sommets numérotés $1$, $2$, $3$, de matrice de transition $Q=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}2&0{,}5&0{,}3\\ 0{,}3&0{,}2&0{,}5\end{pmatrix}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La matrice $Q$ est la matrice de transition d'un graphe probabiliste à trois sommets.`, r`$(Q^2)_{13}=0{,}15$.`, r`$(Q^3)_{12}=0{,}5$.`, r`La probabilité de passer de l'état $3$ à l'état $1$ en trois étapes vaut $0{,}333$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Probabilité après trois relais dans un réseau`, prompt: r`Trois serveurs $A$, $B$, $C$ échangent des messages. La matrice de transition est $R=\begin{pmatrix}0{,}6&0{,}3&0{,}1\\ 0{,}2&0{,}5&0{,}3\\ 0{,}1&0{,}3&0{,}6\end{pmatrix}$, les lignes et les colonnes étant rangées dans l'ordre $A$, $B$, $C$. La probabilité qu'un message parti de $A$ arrive en $B$ après exactement trois étapes vaut :`, type: "qcm", options: [r`$0{,}372$`, r`$0{,}36$`, r`$0{,}351$`, r`$0{,}4$, en ne calculant que la matrice $R^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Famille de matrices de transition et forte connexité`, prompt: r`Pour $a\in[0;1]$, on pose $P(a)=\begin{pmatrix}a&1-a&0\\ 0&a&1-a\\ 1-a&0&a\end{pmatrix}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $a\in[0;1]$, $P(a)$ est la matrice de transition d'un graphe probabiliste à trois sommets.`, r`$(P(a)^2)_{13}=(1-a)^2$.`, r`Pour $a=\frac{1}{2}$, la probabilité de passer de l'état $1$ à l'état $2$ en deux étapes vaut $\frac{1}{2}$.`, r`Pour $a=0$, le graphe n'est pas fortement connexe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p10-s0": [
    { title: r`Formule de la somme des degrés`, prompt: r`Dans un graphe non orienté $G=(S,E)$, la somme des degrés de tous les sommets $\sum_{v\in S}\deg(v)$ est égale à :`, type: "qcm", options: [r`$2|E|$`, r`$|E|$`, r`$\frac{|E|}{2}$`, r`$|S|-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des degrés pour cinq arêtes`, prompt: r`Un graphe non orienté possède $5$ arêtes. Quelle est la somme des degrés de ses sommets ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Parité des sommets de degré impair`, prompt: r`Dans un graphe non orienté $G$, le nombre de sommets de degré impair est-il toujours pair ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre d'arêtes d'un arbre à $n$ sommets`, prompt: r`Un arbre possède $n$ sommets, avec $n\ge 2$. Combien d'arêtes possède-t-il ?`, type: "qcm", options: [r`$n$`, r`$n-1$`, r`$n+1$`, r`$2n-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Arêtes du graphe complet $K_6$`, prompt: r`Combien d'arêtes possède le graphe complet $K_6$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Nombre de sommets de degré impair`, prompt: r`Dans un graphe non orienté, que peut-on dire du nombre de sommets de degré impair ?`, type: "qcm", options: [r`Il est toujours impair.`, r`Il est égal au nombre d'arêtes.`, r`Il est toujours pair.`, r`Il est toujours multiple de $3$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Degré commun d'un graphe régulier`, prompt: r`Un graphe non orienté possède $6$ sommets et $9$ arêtes, et tous ses sommets ont le même degré. Quel est ce degré ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Connexe et $n-1$ arêtes`, prompt: r`Un graphe non orienté connexe possède $5$ sommets et $4$ arêtes. Est-ce nécessairement un arbre ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître des arbres parmi quatre graphes`, prompt: r`Parmi les graphes suivants, cocher ceux qui sont des arbres.`, type: "multi", options: [r`le chemin $P_5$ à $5$ sommets`, r`le cycle $C_4$ à $4$ sommets`, r`l'étoile $K_{1,4}$ à $5$ sommets`, r`le graphe complet $K_3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Arêtes d'un arbre à douze sommets`, prompt: r`Un arbre possède $12$ sommets. Combien d'arêtes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Minimum d'arêtes d'un graphe connexe`, prompt: r`Un graphe non orienté connexe possède $8$ sommets. Quel est le nombre minimal d'arêtes qu'il peut avoir ?`, type: "qcm", options: [r`$8$`, r`$7$`, r`$6$`, r`$28$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Taille de $K_n$ connaissant son nombre d'arêtes`, prompt: r`Le graphe complet $K_n$ possède $28$ arêtes. Combien a-t-il de sommets ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Propriétés des arbres`, prompt: r`Cocher les affirmations vraies concernant les arbres.`, type: "multi", options: [r`Tout arbre ayant au moins $2$ sommets possède au moins deux feuilles.`, r`Tout arbre ayant au moins $2$ sommets possède au moins un sommet de degré $1$.`, r`Retirer une arête d'un arbre le rend non connexe.`, r`Un arbre peut contenir un cycle de longueur $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'arêtes de $K_n$ en fonction de $n$`, prompt: r`Pour $n\ge 2$, exprimer en fonction de $n$ le nombre d'arêtes du graphe complet $K_n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" }, difficulty: 4 },
    { title: r`Poignées de main à une réunion`, prompt: r`À une réunion de $12$ personnes, chacune serre exactement la main de $3$ autres personnes. Combien de poignées de main sont échangées au total ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
    { title: r`Graphe $3$-régulier à douze arêtes`, prompt: r`Un graphe non orienté a tous ses sommets de degré $3$ et possède exactement $12$ arêtes. Combien a-t-il de sommets ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Étapes de la démonstration par récurrence`, prompt: r`Dans la démonstration du théorème « un arbre à $n$ sommets possède $n-1$ arêtes » par récurrence, cocher les affirmations vraies.`, type: "multi", options: [r`Le cas de base est $n=1$ : un arbre à un sommet n'a aucune arête.`, r`Supprimer une feuille et son unique arête d'un arbre à $n$ sommets laisse un arbre à $n-1$ sommets.`, r`Un arbre à $n\ge 2$ sommets possède au moins une feuille.`, r`Un graphe connexe à $n$ sommets et $n$ arêtes est nécessairement un arbre.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Compter les feuilles d'un arbre`, prompt: r`Un arbre possède $12$ sommets : $4$ sommets de degré $3$, $2$ sommets de degré $2$, et tous les autres sommets sont des feuilles. Combien cet arbre possède-t-il de feuilles ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Graphe $4$-régulier à vingt arêtes`, prompt: r`Un graphe non orienté a tous ses sommets de degré $4$ et possède exactement $20$ arêtes. Combien a-t-il de sommets ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Somme des degrés d'un arbre à quinze sommets`, prompt: r`Soit $T$ un arbre possédant $15$ sommets. Quelle est la somme des degrés de tous les sommets de $T$ ?`, type: "qcm", options: [r`$14$`, r`$15$`, r`$28$`, r`$30$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p10-s1": [
    { title: r`Nombre chromatique du graphe complet $K_n$`, prompt: r`Pour $n\ge 1$, quelle est la valeur du nombre chromatique $\chi(K_n)$ du graphe complet $K_n$ ?`, type: "qcm", options: [r`$2$`, r`$n-1$`, r`$n$`, r`$n+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coloration du cycle $C_5$`, prompt: r`Combien de couleurs au minimum faut-il pour colorier proprement le cycle $C_5$ à $5$ sommets, c'est-à-dire pour que deux sommets adjacents aient des couleurs différentes ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Graphe biparti et deux couleurs`, prompt: r`Un graphe $G$ est dit biparti. Peut-on toujours colorier ses sommets avec $2$ couleurs de sorte que deux sommets adjacents aient des couleurs différentes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Coloration du chemin $P_6$`, prompt: r`Quel est le nombre chromatique $\chi(P_6)$ du chemin à $6$ sommets ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coloration du cycle pair $C_8$`, prompt: r`Combien de couleurs au minimum faut-il pour colorier proprement le cycle $C_8$ à $8$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Coloration du graphe complet $K_4$`, prompt: r`Combien de couleurs au minimum faut-il pour colorier proprement le graphe complet $K_4$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Coloration du cycle impair $C_7$`, prompt: r`Quel est le nombre chromatique $\chi(C_7)$ du cycle à $7$ sommets ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$7$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Le cycle $C_6$ est-il biparti`, prompt: r`Le cycle $C_6$ à $6$ sommets est-il un graphe biparti ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître les graphes bipartis`, prompt: r`Parmi les graphes suivants, cocher ceux qui sont bipartis.`, type: "multi", options: [r`le chemin $P_4$`, r`le cycle $C_5$`, r`le cycle $C_6$`, r`le graphe complet $K_3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Ensemble indépendant maximal dans $P_5$`, prompt: r`Quelle est la taille maximale $\alpha(P_5)$ d'un ensemble de sommets deux à deux non adjacents dans le chemin $P_5$ à $5$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Borne gloutonne pour $\Delta=4$`, prompt: r`Un graphe $G$ a un degré maximal $\Delta(G)=4$. Quelle borne supérieure entière la preuve gloutonne donne-t-elle pour $\chi(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Quel graphe atteint $\chi=\Delta+1$`, prompt: r`Parmi les graphes suivants, lequel vérifie $\chi(G)=\Delta(G)+1$ ?`, type: "qcm", options: [r`l'étoile $K_{1,4}$`, r`le cycle $C_6$`, r`le chemin $P_4$`, r`le cycle $C_5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minoration $\chi\ge n/\alpha$ pour dix sommets`, prompt: r`Un graphe $G$ possède $10$ sommets et son plus grand ensemble indépendant est de taille $\alpha(G)=4$. Quelle minoration entière $\chi(G)\ge \frac{n}{\alpha(G)}$ obtient-on pour $\chi(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Affirmations sur la coloration`, prompt: r`Cocher les affirmations vraies concernant la coloration des graphes.`, type: "multi", options: [r`$\chi(C_8)=2$`, r`$\chi(C_5)=2$`, r`$\chi(K_4)=4$`, r`Un graphe contenant un triangle $K_3$ peut être colorié avec $2$ couleurs.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Coloration d'une roue à cinq rayons`, prompt: r`On forme le graphe $W$ en ajoutant à un cycle $C_5$ un sommet central relié à chacun des $5$ sommets du cycle. Quel est le nombre chromatique $\chi(W)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Minoration par la clique pour neuf sommets`, prompt: r`Un graphe $G$ possède $9$ sommets et son plus grand ensemble indépendant est de taille $\alpha(G)=3$. Quelle minoration entière obtient-on pour $\chi(G)$ à partir de $\chi(G)\ge \frac{n}{\alpha(G)}$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Coloration de deux graphes complets soudés`, prompt: r`On construit le graphe $G$ en réunissant un triangle $K_3$ et un graphe complet $K_4$ en un unique sommet commun, sans autre arête entre les deux. Quel est le nombre chromatique $\chi(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Caractérisations des graphes bipartis`, prompt: r`Cocher les affirmations vraies concernant les graphes bipartis.`, type: "multi", options: [r`Un graphe est biparti si et seulement s'il ne contient aucun cycle de longueur impaire.`, r`Tout arbre est biparti.`, r`Si $G$ est biparti, alors $\chi(G)\le 2$.`, r`Un graphe biparti peut contenir un triangle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Coloration des cases d'un échiquier $4\times 4$`, prompt: r`On colorie les $16$ cases d'un échiquier $4\times 4$ de sorte que deux cases ayant un côté ou un sommet en commun aient des couleurs différentes. Combien de couleurs au minimum faut-il ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Minoration par $\alpha$ pour sept sommets`, prompt: r`Un graphe $G$ possède $7$ sommets et son plus grand ensemble indépendant est de taille $\alpha(G)=2$. Quelle valeur minimale entière la minoration $\chi(G)\ge \frac{n}{\alpha(G)}$ impose-t-elle pour $\chi(G)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p10-s2": [
    { title: r`Matrice d'adjacence de $K_n$`, prompt: r`Soit $J$ la matrice carrée de taille $n$ dont tous les coefficients valent $1$. Quelle est la matrice d'adjacence $M$ du graphe complet $K_n$ ?`, type: "qcm", options: [r`$J+I_n$`, r`$J-I_n$`, r`$I_n$`, r`$J$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Chemins de longueur $2$ partant d'un sommet de $K_5$`, prompt: r`Dans le graphe complet $K_5$, combien existe-t-il de chemins de longueur $2$ partant d'un sommet fixé ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Symétrie de la matrice d'adjacence`, prompt: r`La matrice d'adjacence $M$ du graphe complet $K_n$ est-elle une matrice symétrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul de $J^2$`, prompt: r`Soit $J$ la matrice carrée de taille $n$ dont tous les coefficients valent $1$. Que vaut $J^2$ ?`, type: "qcm", options: [r`$J$`, r`$n^2J$`, r`$nJ$`, r`$I_n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Chemins fermés de longueur $2$`, prompt: r`Dans le graphe complet $K_n$ avec $n\ge 2$, le nombre de chemins fermés de longueur $2$ partant d'un sommet fixé est-il égal à $n-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Chemins de longueur $2$ entre deux sommets distincts de $K_6$`, prompt: r`Dans le graphe complet $K_6$, combien existe-t-il de chemins de longueur $2$ reliant deux sommets distincts $i$ et $j$ fixés ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Formule des puissances de $M=J-I_n$`, prompt: r`Soit $M=J-I_n$ la matrice d'adjacence de $K_n$. Pour $k\ge 1$, quelle est l'expression de $M^k$ ?`, type: "qcm", options: [r`$(-1)^k I_n + \dfrac{(n-1)^k - 1}{n}J$`, r`$I_n + \dfrac{(n-1)^k}{n}J$`, r`$(-1)^k I_n + \dfrac{(n+1)^k - (-1)^k}{n}J$`, r`$(-1)^k I_n + \dfrac{(n-1)^k - (-1)^k}{n}J$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Chemins fermés de longueur $3$ dans $K_4$`, prompt: r`Dans le graphe complet $K_4$, combien existe-t-il de chemins fermés de longueur $3$ partant d'un sommet fixé et y revenant ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Propriétés de la matrice $J$`, prompt: r`Soit $J$ la matrice carrée de taille $n$ dont tous les coefficients valent $1$. Cocher les affirmations vraies.`, type: "multi", options: [r`$J^2=nJ$`, r`$J^3=n^2J$`, r`$J$ commute avec $I_n$`, r`$J-I_n=I_n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité de $i$ vers $j$ en deux pas sur $K_6$`, prompt: r`On effectue une marche aléatoire simple sur le graphe complet $K_6$. Quelle est la probabilité de partir d'un sommet $i$ et de se retrouver en deux pas en un sommet $j\ne i$ fixé ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 3 },
    { title: r`Chemins de longueur $3$ entre deux sommets distincts de $K_4$`, prompt: r`Dans le graphe complet $K_4$, combien existe-t-il de chemins de longueur $3$ reliant un sommet $i$ à un sommet distinct $j$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Formule des chemins fermés de longueur $k$`, prompt: r`Dans le graphe complet $K_n$, quel est le nombre de chemins fermés de longueur $k$ partant d'un sommet fixé et y revenant ?`, type: "qcm", options: [r`$\dfrac{(n-1)^k+(n-1)(-1)^k}{n}$`, r`$\dfrac{(n-1)^k-(-1)^k}{n}$`, r`$(n-1)^k$`, r`$n^{k-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Chemins fermés de longueur $4$ dans $K_4$`, prompt: r`Dans le graphe complet $K_4$, combien existe-t-il de chemins fermés de longueur $4$ partant d'un sommet fixé et y revenant ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 4 },
    { title: r`Probabilité de retour en deux pas sur $K_n$`, prompt: r`Sur le graphe complet $K_n$ avec $n\ge 2$, la marche aléatoire simple a pour matrice de transition $A=\frac{1}{n-1}M$. Exprimer en fonction de $n$ la probabilité de revenir à son sommet de départ en deux pas, c'est-à-dire $(A^2)_{ii}$.`, type: "expression", answer: { type: "expression", expected: "1/(n-1)", variable: "n" }, difficulty: 4 },
    { title: r`Retour en trois pas sur $K_3$`, prompt: r`On effectue une marche aléatoire simple sur le triangle $K_3$. Quelle est la probabilité de revenir à son sommet de départ après exactement $3$ pas ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Vitesse de convergence sur $K_n$`, prompt: r`Sur le graphe complet $K_n$ avec $n\ge 3$, la distribution après $m$ pas vérifie $P_m=U+\left(-\frac{1}{n-1}\right)^m(P_0-U)$. Quelle est la raison géométrique de cette convergence ?`, type: "qcm", options: [r`$\dfrac{1}{n}$`, r`$-\dfrac{1}{n-1}$`, r`$\dfrac{1}{n-1}$`, r`$n-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Retour en deux pas sur $K_3$`, prompt: r`On effectue une marche aléatoire simple sur le triangle $K_3$. Quelle est la probabilité de revenir à son sommet de départ après exactement $2$ pas ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Propriétés de la marche aléatoire sur $K_n$`, prompt: r`Sur le graphe complet $K_n$ ($n\ge 3$), cocher les affirmations vraies concernant la marche aléatoire simple de matrice de transition $A=\frac{1}{n-1}M$.`, type: "multi", options: [r`La loi uniforme $U=\left(\frac{1}{n}\ \cdots\ \frac{1}{n}\right)$ est stable.`, r`Pour toute distribution initiale $P_0$, on a $P_m=U+\left(-\frac{1}{n-1}\right)^m(P_0-U)$.`, r`La convergence de $P_m$ vers $U$ est monotone, sans oscillation.`, r`Le nombre total de chemins de longueur $k$ partant d'un sommet fixé est $(n-1)^k$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Probabilité en un sommet après trois pas sur $K_5$`, prompt: r`On effectue une marche aléatoire simple sur $K_5$ en partant du sommet $1$. Quelle est la probabilité de se trouver au sommet $1$ après exactement $3$ pas ?`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 6 },
    { title: r`Retrouver $n$ grâce aux chemins fermés de longueur $3$`, prompt: r`Dans le graphe complet $K_n$, le nombre de chemins fermés de longueur $3$ partant d'un sommet fixé et y revenant vaut exactement $12$. Quel est l'entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p11-s0": [
    { title: r`Ordre d'un graphe non orienté`, prompt: r`Soit $G=(S,E)$ un graphe non orienté. Par définition, l'ordre du graphe $G$ est :`, type: "qcm", options: [r`le nombre de sommets $\lvert S\rvert$`, r`le nombre d'arêtes $\lvert E\rvert$`, r`la somme des degrés de tous les sommets`, r`le nombre de composantes connexes du graphe`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre d'arêtes de $K_7$`, prompt: r`Combien d'arêtes possède le graphe complet $K_7$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Degré des sommets de $K_8$`, prompt: r`Dans le graphe complet $K_8$, chaque sommet a-t-il pour degré $7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Boucle dans un graphe simple`, prompt: r`Un graphe non orienté simple $G$ peut-il contenir une boucle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Nombre d'arêtes du cycle $C_9$`, prompt: r`Combien d'arêtes possède le cycle $C_9$ à $9$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Formule de la somme des degrés`, prompt: r`Pour un graphe non orienté $G=(S,E)$, la somme des degrés de tous les sommets vaut :`, type: "qcm", options: [r`$\lvert E\rvert$`, r`$2\lvert E\rvert$`, r`$\lvert S\rvert$`, r`$\frac{\lvert E\rvert}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des degrés pour sept arêtes`, prompt: r`Un graphe non orienté possède exactement $7$ arêtes. Quelle est la somme des degrés de ses sommets ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Nombre d'arêtes du chemin $P_{10}$`, prompt: r`Combien d'arêtes possède le chemin $P_{10}$ à $10$ sommets ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Parité du nombre de sommets de degré impair`, prompt: r`Dans un graphe non orienté, le nombre de sommets de degré impair est :`, type: "qcm", options: [r`toujours impair`, r`égal au nombre d'arêtes`, r`toujours pair`, r`toujours multiple de $4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des degrés de $K_6$`, prompt: r`Quelle est la somme des degrés de tous les sommets du graphe complet $K_6$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Degré moyen d'un graphe`, prompt: r`Un graphe non orienté possède $6$ sommets et $12$ arêtes. Son degré moyen, c'est-à-dire la somme des degrés divisée par le nombre de sommets, vaut-il $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Contribution d'une boucle au degré`, prompt: r`Dans un graphe non orienté, une boucle contribue pour combien au degré du sommet sur lequel elle est placée ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`elle ne compte pas dans le degré`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum d'arêtes d'un graphe connexe à neuf sommets`, prompt: r`Un graphe non orienté connexe possède $9$ sommets. Quel est le nombre minimal d'arêtes qu'il peut posséder ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Propriétés des graphes usuels`, prompt: r`Cocher les affirmations vraies concernant les graphes non orientés usuels.`, type: "multi", options: [r`$K_n$ possède $\frac{n(n-1)}{2}$ arêtes.`, r`$C_n$ possède $n$ arêtes.`, r`$P_n$ possède $n$ arêtes.`, r`Un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Distance entre sommets opposés de $C_{10}$`, prompt: r`Dans le cycle $C_{10}$, quelle est la distance entre deux sommets opposés, c'est-à-dire séparés par $5$ arêtes sur le cycle ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Nombre d'arêtes d'un arbre`, prompt: r`Un arbre possède $8$ sommets. Combien d'arêtes possède-t-il ?`, type: "qcm", options: [r`$8$ arêtes`, r`$7$ arêtes`, r`$9$ arêtes`, r`on ne peut pas le savoir sans plus d'informations`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Arêtes d'un graphe $4$-régulier`, prompt: r`Un graphe non orienté possède $10$ sommets, tous de degré $4$. Combien d'arêtes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 5 },
    { title: r`Reconnaître des graphes connexes`, prompt: r`Parmi les graphes suivants, cocher ceux qui sont connexes.`, type: "multi", options: [r`le chemin $P_4$`, r`la réunion de deux graphes complets $K_2$ disjoints`, r`le cycle $C_5$`, r`le graphe complet $K_3$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Nombre de sommets d'un graphe $2$-régulier`, prompt: r`Un graphe non orienté possède $9$ arêtes et tous ses sommets sont de degré $2$. Combien a-t-il de sommets ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
    { title: r`Taille de $K_n$ connaissant son nombre d'arêtes`, prompt: r`Le graphe complet $K_n$ possède exactement $45$ arêtes. Combien a-t-il de sommets ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p11-s1": [
    { title: r`Signification du coefficient $m_{ij}$`, prompt: r`Dans la matrice d'adjacence $M=(m_{ij})$ d'un graphe orienté, que représente le coefficient $m_{ij}$ ?`, type: "qcm", options: [r`le nombre d'arcs d'origine $i$ et d'extrémité $j$`, r`le nombre d'arcs d'origine $j$ et d'extrémité $i$`, r`le degré sortant du sommet $i$`, r`le degré entrant du sommet $j$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des degrés sortants pour $12$ arcs`, prompt: r`Un graphe orienté possède $12$ arcs. Quelle est la somme des degrés sortants de tous ses sommets ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Somme d'une ligne pour $K_5$`, prompt: r`Dans le graphe non orienté complet $K_5$, que vaut la somme des coefficients de chaque ligne de sa matrice d'adjacence ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Symétrie de la matrice d'un graphe simple`, prompt: r`La matrice d'adjacence $M$ d'un graphe non orienté simple est symétrique et sa diagonale est nulle. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Matrice d'un graphe renversé`, prompt: r`Si l'on renverse tous les arcs d'un graphe orienté de matrice d'adjacence $M$, la matrice d'adjacence du nouveau graphe est :`, type: "qcm", options: [r`$M$`, r`$M^{\mathsf{T}}$`, r`$-M$`, r`$M^{-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre d'arcs à partir des degrés sortants`, prompt: r`Un graphe orienté possède $8$ sommets, dont les degrés sortants sont $2$, $2$, $1$, $3$, $0$, $1$, $2$ et $1$. Quel est le nombre d'arcs de ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Propriétés de la matrice d'un graphe simple`, prompt: r`Pour un graphe non orienté simple de matrice d'adjacence $M$, laquelle de ces propriétés est toujours vérifiée ?`, type: "qcm", options: [r`$M$ est antisymétrique et sa diagonale est nulle.`, r`$M$ est symétrique et tous ses coefficients valent $1$.`, r`$M$ est symétrique et sa diagonale est nulle.`, r`$M$ est triangulaire supérieure.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vrai ou faux sur degrés et lignes de $M$`, prompt: r`Parmi les affirmations suivantes sur un graphe orienté de matrice d'adjacence $M$, lesquelles sont vraies ?`, type: "multi", options: [r`La somme des degrés sortants est égale à la somme des degrés entrants.`, r`Pour tout sommet $i$, on a $d^+(i)=d^-(i)$.`, r`La somme des coefficients de la ligne $i$ de $M$ vaut $d^+(i)$.`, r`La somme des coefficients de la colonne $j$ de $M$ vaut $d^+(j)$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Degré entrant lu dans une matrice $3\times 3$`, prompt: r`Un graphe orienté a pour matrice d'adjacence $M=\begin{pmatrix}0&1&0\\ 1&0&1\\ 0&1&0\end{pmatrix}$. Quel est le degré entrant du sommet $2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Degré sortant après renversement des arcs`, prompt: r`On renverse tous les arcs d'un graphe orienté. Dans le graphe obtenu, le degré sortant d'un sommet $i$ est égal à :`, type: "qcm", options: [r`$d^+(i)$ du graphe initial`, r`$d^-(i)$ du graphe initial`, r`$d^+(i)+d^-(i)$ du graphe initial`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cohérence des sommes de degrés`, prompt: r`Un graphe orienté possède $7$ sommets. La somme des degrés entrants vaut $15$ et la somme des degrés sortants vaut $13$. Un tel graphe peut-il exister ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Interprétation de la transposée $M^{\mathsf{T}}$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté $G$. Que représente la matrice $M^{\mathsf{T}}$ ?`, type: "qcm", options: [r`la matrice d'adjacence de $G$ elle-même`, r`la matrice d'adjacence du graphe obtenu en renversant tous les arcs de $G$`, r`la matrice d'adjacence du graphe obtenu en supprimant les boucles de $G$`, r`une matrice qui n'a pas de sens pour $G$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Coefficients non nuls de la matrice d'un graphe simple`, prompt: r`Un graphe non orienté simple possède $5$ sommets et $8$ arêtes. Combien de coefficients non nuls sa matrice d'adjacence possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Propriétés croisées des matrices d'adjacence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans $M^{\mathsf{T}}$, la somme des coefficients de la ligne $i$ est égale à $d^-(i)$ dans le graphe initial.`, r`Renverser tous les arcs échange, pour chaque sommet, le degré sortant et le degré entrant.`, r`La matrice d'adjacence d'un graphe orienté est toujours symétrique.`, r`Pour un graphe non orienté simple, la somme de la ligne $i$ de $M$ est égale au degré du sommet $i$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme des degrés entrants et sortants`, prompt: r`Dans un graphe orienté, la somme des degrés sortants vaut $S$ et la somme des degrés entrants vaut $E$. Le graphe possède $9$ arcs. Que vaut $S+E$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
    { title: r`Nombre d'arcs lus dans une matrice $3\times 3$`, prompt: r`Le graphe orienté de matrice d'adjacence $M=\begin{pmatrix}0&2&0\\ 1&0&1\\ 2&1&0\end{pmatrix}$ possède combien d'arcs au total ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Nombre de $1$ dans la matrice d'un graphe simple`, prompt: r`Un graphe non orienté simple possède $n$ sommets et $m$ arêtes. Combien de coefficients de sa matrice d'adjacence sont égaux à $1$ ?`, type: "qcm", options: [r`$m$`, r`$n^2-m$`, r`$2m$`, r`$m^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Nombre d'arcs d'un tournoi à $8$ équipes`, prompt: r`Un tournoi est un graphe orienté obtenu en orientant chaque arête du graphe complet $K_8$ dans un sens. Combien d'arcs possède ce tournoi ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 5 },
    { title: r`Synthèse sur la matrice d'adjacence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour un graphe orienté, la somme des coefficients de la ligne $i$ de $M$ vaut $d^+(i)$.`, r`La matrice d'adjacence d'un graphe orienté est toujours symétrique.`, r`Pour un graphe non orienté simple, $M$ est symétrique et sa diagonale est nulle.`, r`La somme de tous les coefficients de $M$ est égale au nombre total d'arcs du graphe orienté.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Matchs d'un championnat modélisés par des arcs`, prompt: r`Un championnat réunit $12$ équipes. Chaque équipe joue exactement $5$ matchs contre des équipes distinctes, et chaque match, gagné par l'une et perdu par l'autre, est représenté par un arc allant du vainqueur au vaincu. Combien d'arcs possède le graphe orienté obtenu ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p11-s2": [
    { title: r`Interprétation du coefficient $(M^k)_{ij}$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté. Que représente le coefficient $(M^k)_{ij}$ ?`, type: "qcm", options: [r`le nombre de chemins de longueur $k$ allant de $i$ vers $j$`, r`le nombre de chemins de longueur $k$ allant de $j$ vers $i$`, r`le nombre de chemins de longueur $i$ allant de $k$ vers $j$`, r`le nombre de chemins de longueur $k$ partant de $i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient hors diagonale de $M^0$`, prompt: r`Si $M$ est la matrice d'adjacence d'un graphe orienté et $i\neq j$, que vaut le coefficient $(M^0)_{ij}$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Trace et chemins fermés`, prompt: r`La somme des coefficients diagonaux de $M^k$ est le nombre de chemins fermés de longueur $k$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient $(M^2)_{11}$ d'une matrice d'échange`, prompt: r`Soit $M=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$. Que vaut le coefficient $(M^2)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Chemins de longueur $1$`, prompt: r`Dans un graphe orienté de matrice d'adjacence $M$, la somme de tous les coefficients de $M$ vaut $7$. Combien y a-t-il de chemins de longueur $1$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Chemins de longueur $2$ partant du sommet $1$`, prompt: r`Un graphe orienté a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1\\ 1&0&0\\ 0&1&0\end{pmatrix}$. Combien y a-t-il de chemins de longueur $2$ partant du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Nombre de chemins fermés de longueur $k$`, prompt: r`Le nombre de chemins fermés de longueur $k$ dans un graphe orienté de matrice d'adjacence $M$ est égal à :`, type: "qcm", options: [r`$\operatorname{Tr}(M)$`, r`$\operatorname{Tr}(M^k)$`, r`la somme de tous les coefficients de $M^k$`, r`$\det(M^k)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Trace de $M^2$ pour un graphe en étoile`, prompt: r`Un graphe orienté a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1\\ 1&0&0\\ 1&0&0\end{pmatrix}$. Quelle est la trace de $M^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Poids des chemins de longueur $2$`, prompt: r`Dans un graphe pondéré de matrice des poids $W=\begin{pmatrix}0&2\\ 3&0\end{pmatrix}$, quelle est la somme des poids des chemins de longueur $2$ allant de $1$ vers $1$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Vrai ou faux sur les puissances de $M$`, prompt: r`Parmi les affirmations suivantes sur la matrice d'adjacence $M$ d'un graphe orienté, lesquelles sont vraies ?`, type: "multi", options: [r`$(M^0)_{ij}$ vaut $1$ si $i=j$ et $0$ sinon.`, r`Le nombre total de chemins de longueur $k$ est la somme de tous les coefficients de $M^k$.`, r`Le nombre de chemins de longueur $k$ partant de $i$ est la somme des coefficients de la colonne $i$ de $M^k$.`, r`$\operatorname{Tr}(M^k)$ compte les chemins fermés de longueur $k$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Coefficient $(M^3)_{12}$ d'un chemin à trois sommets`, prompt: r`Soit $M=\begin{pmatrix}0&1&0\\ 1&0&1\\ 0&1&0\end{pmatrix}$ la matrice d'adjacence d'un graphe orienté. Que vaut le coefficient $(M^3)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Formule du coefficient $(M^2)_{ij}$`, prompt: r`Pour une matrice d'adjacence $M=(m_{ij})$, le coefficient $(M^2)_{ij}$ s'écrit :`, type: "qcm", options: [r`$m_{ij}^2$`, r`$\sum_k m_{ik}m_{kj}$`, r`$\sum_k m_{ik}m_{jk}$`, r`$\sum_k m_{ki}m_{kj}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre total de chemins de longueur $2$`, prompt: r`Un graphe orienté a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&0&0\end{pmatrix}$. Combien y a-t-il de chemins de longueur $2$ au total ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Chemins fermés de longueur $3$ dans un triangle`, prompt: r`Soit $M=\begin{pmatrix}0&1&1\\ 1&0&1\\ 1&1&0\end{pmatrix}$. Combien y a-t-il de chemins fermés de longueur $3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Total des chemins de longueur $2$ dans un graphe à $3$ sommets`, prompt: r`Combien y a-t-il de chemins de longueur $2$ au total dans le graphe orienté de matrice d'adjacence $M=\begin{pmatrix}0&2&1\\ 1&0&1\\ 0&1&0\end{pmatrix}$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Total des chemins de longueur $3$`, prompt: r`Un graphe orienté a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1\\ 1&0&1\\ 0&1&0\end{pmatrix}$. Combien y a-t-il de chemins de longueur $3$ au total ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Repérer l'affirmation fausse sur $M^k$`, prompt: r`Parmi les quatre affirmations suivantes sur la matrice d'adjacence $M$ d'un graphe orienté, laquelle est fausse ?`, type: "qcm", options: [r`$(M^0)_{ij}$ vaut $1$ si $i=j$ et $0$ sinon.`, r`Le coefficient $(M^2)_{ij}$ est le nombre de chemins de longueur $2$ allant de $i$ vers $j$.`, r`$\operatorname{Tr}(M^k)$ est le nombre total de chemins de longueur $k$.`, r`La somme des coefficients de la ligne $i$ de $M^k$ est le nombre de chemins de longueur $k$ partant de $i$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Propriétés des chemins pondérés`, prompt: r`Parmi les affirmations suivantes sur un graphe pondéré de matrice des poids $W$, lesquelles sont vraies ?`, type: "multi", options: [r`Dans un graphe pondéré, le poids d'un chemin est le produit des poids des arcs qui le composent.`, r`$(W^k)_{ij}$ est la somme des poids des chemins de longueur $k$ allant de $i$ vers $j$.`, r`Dans un graphe pondéré, le poids d'un chemin est la somme des poids des arcs qui le composent.`, r`$(W^0)_{ij}=1$ pour tous les sommets $i$ et $j$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Poids des chemins fermés de longueur $3$`, prompt: r`Dans un graphe pondéré de matrice des poids $W=\begin{pmatrix}0&2&1\\ 3&0&0\\ 0&1&0\end{pmatrix}$, quelle est la somme des poids des chemins de longueur $3$ allant du sommet $1$ au sommet $1$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 6 },
    { title: r`Chemins dans un graphe orienté complet`, prompt: r`Un graphe orienté possède $4$ sommets et un arc dans chaque sens entre deux sommets distincts (graphe orienté complet sans boucle). Combien y a-t-il de chemins de longueur $3$ au total ?`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 6 },
  ],
  "exp-matrices-p11-s5": [
    { title: r`Signification du coefficient $(M^2)_{ij}$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté. Que représente le coefficient $(M^2)_{ij}$ ?`, type: "qcm", options: [r`Le nombre d'arcs allant de $i$ vers $j$.`, r`Le nombre de chemins de longueur $2$ allant de $i$ vers $j$.`, r`Le nombre de chemins de longueur $2$ allant de $j$ vers $i$.`, r`Le nombre de sommets intermédiaires entre $i$ et $j$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient $(M^2)_{1,2}$ pour un graphe à deux sommets`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe à deux sommets. Calculer le coefficient $(1,2)$ de $M^2$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Chemins de longueur 1 partant d'un sommet`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe à trois sommets. Calculer le nombre total de chemins de longueur $1$ partant du sommet $2$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Valeur de $(M^0)_{ij}$ pour deux sommets distincts`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe à $n$ sommets, et $i\neq j$. Que vaut $(M^0)_{ij}$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Total des chemins de longueur 2 partant du sommet central`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe à trois sommets. Calculer le nombre total de chemins de longueur $2$ partant du sommet $2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Coefficient diagonal de $M^2$`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe à trois sommets. Calculer le coefficient $(1,1)$ de $M^2$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Chemins de longueur 2 revenant au centre d'une étoile`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 & 1 & 1 \\ 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'une étoile à cinq sommets. Calculer le coefficient $(1,1)$ de $M^2$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Lecture du total des chemins d'une longueur donnée`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe à $n$ sommets. À quoi est égal le nombre total de chemins de longueur $k$ partant du sommet $i$ ?`, type: "qcm", options: [r`À la somme de la ligne $i$ de $M^k$.`, r`À la somme de la colonne $i$ de $M^k$.`, r`À la somme de la ligne $i$ de $M$.`, r`Au coefficient $(M^k)_{ii}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la matrice d'adjacence`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe à $n$ sommets. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le coefficient $(i,j)$ de $M$ est le nombre d'arcs allant de $i$ vers $j$.`, r`La somme de la ligne $i$ de $M$ est le nombre de chemins de longueur $1$ partant de $i$.`, r`Le coefficient $(i,j)$ de $M^2$ est le nombre de chemins de longueur $2$ allant de $j$ vers $i$.`, r`$M^0=I_n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Total des chemins de longueur 2 dans un graphe orienté`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à trois sommets. Calculer le nombre total de chemins de longueur $2$ partant du sommet $1$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Chemins de longueur 3 entre deux sommets`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe à trois sommets. Calculer le coefficient $(1,2)$ de $M^3$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Total des chemins de longueur 3 dans un triangle complet`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence du graphe complet à trois sommets. Calculer le nombre total de chemins de longueur $3$ partant du sommet $1$.`, type: "qcm", options: [r`$6$`, r`$8$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chemins de longueur 3 avec un paramètre`, prompt: r`Soit $M=\begin{pmatrix} 0 & x \\ 1 & 0 \end{pmatrix}$, où $x$ est un réel strictement positif. Exprimer le coefficient $(1,2)$ de $M^3$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2", variable: "x" }, difficulty: 4 },
    { title: r`Formule du coefficient $(M^2)_{ij}$`, prompt: r`Soit $M=(m_{ij})$ la matrice d'adjacence d'un graphe. Quelle expression est égale au coefficient $(M^2)_{ij}$ ?`, type: "qcm", options: [r`$\sum_k m_{ik}m_{jk}$`, r`$m_{ij}^2$`, r`$\sum_k m_{ik}m_{kj}$`, r`$\sum_k m_{ki}m_{kj}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Symétrie de $M^2$ pour un graphe quelconque`, prompt: r`Pour toute matrice d'adjacence $M$ d'un graphe, a-t-on toujours $(M^2)_{ij}=(M^2)_{ji}$ pour tous sommets $i$ et $j$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Chemins de longueur 3 dans un graphe orienté à quatre sommets`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à quatre sommets. Calculer le coefficient $(2,3)$ de $M^3$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Nombre total de chemins de longueur 4 dans un graphe orienté`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe orienté à trois sommets. Calculer le nombre total de chemins de longueur $4$ dans ce graphe, tous sommets de départ confondus.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Interprétation de $(M^k)_{ij}=0$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté et $k\ge1$. Pour deux sommets $i$ et $j$, que signifie l'égalité $(M^k)_{ij}=0$ ?`, type: "qcm", options: [r`Il n'y a aucun arc allant de $i$ vers $j$.`, r`Il y a exactement $k$ chemins allant de $i$ vers $j$.`, r`Les sommets $i$ et $j$ sont confondus.`, r`Il n'y a aucun chemin de longueur $k$ allant de $i$ vers $j$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Lecture des puissances de la matrice d'adjacence`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe à $n$ sommets. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$(M^0)_{ij}=1$ si $i=j$ et $(M^0)_{ij}=0$ si $i\neq j$.`, r`Le nombre de chemins de longueur $k$ partant du sommet $i$ est la somme de la ligne $i$ de $M^k$.`, r`Pour toute matrice d'adjacence $M$, on a $(M^2)_{ij}=(M^2)_{ji}$ pour tous $i,j$.`, r`Le coefficient $(M^k)_{ij}$ compte les chemins de longueur $k$ allant de $j$ vers $i$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Nombre total de chemins de longueur 2 dans un graphe biparti`, prompt: r`Soit $M=\begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$ la matrice d'adjacence d'un graphe à quatre sommets. Calculer le nombre total de chemins de longueur $2$ dans ce graphe, tous sommets de départ et d'arrivée confondus.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-graphes-markov-p0-s0": [
    r`**Étape 1 — Rappeler la propriété d'un graphe probabiliste.**
Dans un graphe probabiliste, la somme des probabilités des arêtes issues de chaque sommet est égale à $1$ : la loi de l'état suivant est une distribution de probabilité.

**Étape 2 — Écrire l'équation.**
Les trois probabilités connues ou cherchées sont $0{,}35$, $0{,}25$ et $x$, donc
$$0{,}35 + 0{,}25 + x = 1.$$
On obtient $0{,}60 + x = 1$, d'où $x = 1 - 0{,}60 = 0{,}40$.

**Étape 3 — Vérifier.**
$0{,}35 + 0{,}25 + 0{,}40 = 1{,}00$ : la somme vaut bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Se remémorer la définition.**
Une chaîne de Markov est un graphe probabiliste dans lequel la probabilité de passer à un état donné à l'étape suivante ne dépend que de l'état présent, et non des états antérieurs : c'est la propriété de Markov (absence de mémoire).

**Étape 2 — Identifier la bonne proposition.**
La proposition B énonce exactement cette propriété : « la loi de l'état suivant ne dépend que de l'état présent ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : elle décrit un processus où tout le passé interviendrait, ce qui est contraire à la définition. La proposition C est fausse : les états n'ont aucune raison d'être équiprobables, leurs probabilités sont données par la distribution $P_n$. La proposition D est fausse : une chaîne de Markov est par nature probabiliste, les transitions ne sont pas déterministes.

> **Conclusion.** La bonne réponse est la proposition B : « la loi de l'état suivant ne dépend que de l'état présent ».`,
    r`**Étape 1 — Définir la matrice d'adjacence.**
Pour un graphe non orienté d'ordre $n$, la matrice d'adjacence $M$ est la matrice $n \times n$ telle que $M_{ij} = 1$ si les sommets $i$ et $j$ sont reliés par une arête, et $M_{ij} = 0$ sinon.

**Étape 2 — Utiliser le caractère non ordonné de l'arête.**
Une arête est une paire non ordonnée $\{i, j\}$ : dire que $i$ est relié à $j$ équivaut exactement à dire que $j$ est relié à $i$. Ainsi, pour tous indices $i$ et $j$, $M_{ij} = M_{ji}$, ce qui signifie que la matrice $M$ est égale à sa transposée.

**Étape 3 — Conclure.**
La matrice d'adjacence d'un graphe non orienté est donc toujours symétrique.

> **Conclusion.** La réponse est « oui » : la matrice d'adjacence d'un graphe non orienté est symétrique.`,
    r`**Étape 1 — Décrire les chaînes possibles.**
Le graphe est le chemin $A - B - C$. Une chaîne de longueur $2$ allant de $A$ à $C$ est une suite $A, v_1, C$ où $v_1$ est relié à la fois à $A$ et à $C$.

**Étape 2 — Chercher le sommet intermédiaire.**
Le seul voisin de $A$ est $B$, donc $v_1 = B$ est imposé. Or $B$ est bien relié à $C$. La seule chaîne de longueur $2$ de $A$ à $C$ est donc $A, B, C$.

**Étape 3 — Vérifier.**
Il n'y a pas d'autre voisin de $A$ qui pourrait servir d'étape intermédiaire, et la chaîne $A, B, C$ est bien de longueur $2$, avec deux arêtes. Le nombre cherché vaut donc $1$.

> **Conclusion.** Le nombre de chaînes de longueur $2$ reliant $A$ à $C$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formule d'évolution.**
L'état probabiliste $P_n$ est une matrice ligne (distribution) dont la somme des coefficients vaut $1$. La matrice de transition $A$ est multipliée à droite par cette ligne : $P_{n+1} = P_n A$.

**Étape 2 — Identifier la proposition correcte.**
La relation attendue est $P_{n+1} = P_n A$, ce qui correspond à la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $P_{n+1} = A P_n A$, n'a pas la bonne forme (le produit $A P_n$ n'est même pas défini de façon générale pour une ligne multipliée à gauche). La proposition B utilise l'inverse de $A$ et un produit à gauche : ce n'est pas la formule du cours. La proposition D est fausse : on n'ajoute pas une matrice à une distribution, on multiplie par la matrice de transition.

> **Conclusion.** La bonne réponse est la proposition C : « $P_{n+1} = P_n A$ ».`,
    r`**Étape 1 — Décrire le graphe complet $K_3$.**
Dans $K_3$, trois sommets sont tous reliés deux à deux : les arêtes sont $\{1,2\}$, $\{1,3\}$ et $\{2,3\}$. Il y a donc $3$ arêtes, et chaque sommet est relié aux deux autres, donc chaque sommet est de degré $2$. Les propositions A et B sont vraies.

**Étape 2 — Calculer les coefficients de $M^2$.**
La matrice d'adjacence est $M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$. Le coefficient $(M^2)_{11} = \sum_k M_{1k} M_{k1} = M_{12}M_{21} + M_{13}M_{31} = 1 + 1 = 2$ : il y a deux chaînes de longueur $2$ de $1$ à $1$, à savoir $1,2,1$ et $1,3,1$. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
$(M^2)_{12} = M_{13}M_{32} = 1$ : la chaîne $1,3,2$ relie $1$ à $2$ en deux étapes, donc $(M^2)_{12} = 1 \ne 0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « chaque sommet est de degré $2$ », la proposition B : « le graphe possède $3$ arêtes » et la proposition C : « $(M^2)_{11} = 2$ ».`,
    r`**Étape 1 — Rappeler les conditions sur une matrice de transition.**
Les coefficients d'une matrice de transition sont des probabilités (positifs ou nuls) et, dans un graphe probabiliste, la somme des probabilités des arêtes issues de chaque sommet vaut $1$ : chaque ligne de la matrice somme donc à $1$.

**Étape 2 — Tester les quatre matrices.**
Pour la matrice A : $0{,}2 + 0{,}7 = 0{,}9 \ne 1$, elle est rejetée. Pour la matrice B : $0{,}3 + 0{,}8 = 1{,}1 \ne 1$, elle est rejetée. Pour la matrice C : $0{,}6 + 0{,}4 = 1$ et $0{,}7 + 0{,}3 = 1$, elle convient. Pour la matrice D : la première ligne somme à $1$ mais $0{,}2 + 0{,}2 = 0{,}4 \ne 1$, elle est rejetée.

**Étape 3 — Conclure.**
Seule la matrice C vérifie la condition de somme $1$ sur chacune de ses lignes.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}7 & 0{,}3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire le produit $P_1 = P_0 A$.**
On a $P_1 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix} \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$.

**Étape 2 — Calculer la première coordonnée.**
La première coordonnée de $P_1$ est obtenue en multipliant la ligne $P_0$ par la première colonne de $A$ :
$$0{,}3 \times 0{,}5 + 0{,}7 \times 0{,}2 = 0{,}15 + 0{,}14 = 0{,}29.$$

**Étape 3 — Vérifier avec la seconde coordonnée.**
La seconde coordonnée vaut $0{,}3 \times 0{,}5 + 0{,}7 \times 0{,}8 = 0{,}15 + 0{,}56 = 0{,}71$. On a bien $0{,}29 + 0{,}71 = 1$ : la distribution conservée est de somme $1$.

> **Conclusion.** La première coordonnée de $P_1$ est $\boxed{0{,}29}$.`,
    r`**Étape 1 — Se replacer dans le graphe probabiliste.**
Le coefficient $A_{ij}$ est la probabilité de passer de l'état $i$ à l'état $j$ en une étape. Par la formule des probabilités totales, pour être en $j$ après deux étapes en partant de $i$, on passe par un état intermédiaire $k$ : $(A^2)_{ij} = \sum_k A_{ik} A_{kj}$.

**Étape 2 — Identifier la proposition correcte.**
Cette somme est exactement la probabilité d'être dans l'état $j$ après $2$ étapes en partant de l'état $i$, ce qui correspond à la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A décrit $A_{ij}$ (une seule étape), pas $(A^2)_{ij}$. La proposition C confond matrice de transition et matrice d'adjacence : dans un graphe probabiliste, les coefficients sont des probabilités, pas des nombres de chaînes. La proposition D inverse les rôles de $i$ et $j$ : $(A^2)_{ij}$ part de $i$ pour aller en $j$.

> **Conclusion.** La bonne réponse est la proposition B : « la probabilité d'être dans l'état $j$ après $2$ étapes en partant de l'état $i$ ».`,
    r`**Étape 1 — Décrire le cycle $C_4$.**
Les sommets $1, 2, 3, 4$ sont disposés en cycle : $1$ est relié à $2$ et à $4$, $2$ à $1$ et $3$, $3$ à $2$ et $4$, $4$ à $3$ et $1$.

**Étape 2 — Lister les chaînes de longueur $2$ partant de $1$.**
Une chaîne de longueur $2$ partant de $1$ est de la forme $1, v_1, v_2$ avec $v_1$ voisin de $1$, puis $v_2$ voisin de $v_1$. Pour $v_1 = 2$, on peut choisir $v_2 = 1$ ou $v_2 = 3$. Pour $v_1 = 4$, on peut choisir $v_2 = 1$ ou $v_2 = 3$. On obtient ainsi les quatre chaînes $1,2,1$, $1,2,3$, $1,4,1$ et $1,4,3$.

**Étape 3 — Conclure.**
Il y a donc $4$ chaînes de longueur $2$ partant du sommet $1$ (on retrouve le calcul de degré $2$ fois degré $2$).

> **Conclusion.** Le nombre de chaînes de longueur $2$ partant d'un sommet fixé du cycle $C_4$ est « 4 ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Dans un graphe probabiliste, les probabilités portées par les arêtes issues d'un sommet forment la loi de l'état suivant : leur somme vaut $1$. La proposition A est vraie.

**Étape 2 — Vérifier B et C.**
La proposition B est la définition même d'une chaîne de Markov : la loi de l'état suivant ne dépend que de l'état présent. Elle est vraie. La proposition C est la propriété de la matrice d'adjacence : $(M^k)_{ij}$ compte les chaînes de longueur $k$ de $i$ à $j$ (en choisissant successivement les étapes intermédiaires). Elle est vraie.

**Étape 3 — Réfuter D.**
La proposition D est fausse : $P_n$ est une matrice ligne et l'évolution s'écrit $P_{n+1} = P_n A$, et non $A P_n$. La matrice de transition se multiplie à droite par la distribution.

> **Conclusion.** Les bonnes réponses sont la proposition A : « dans un graphe probabiliste, la somme des probabilités des arêtes issues d'un sommet vaut $1$ », la proposition B : « une chaîne de Markov est un graphe probabiliste où la loi de l'état suivant ne dépend que de l'état présent » et la proposition C : « $(M^k)_{ij}$ est le nombre de chaînes de longueur $k$ allant de $i$ à $j$ ».`,
    r`**Étape 1 — Décrire le chemin $P_4$.**
Les sommets sont $1, 2, 3, 4$ et les arêtes sont $\{1,2\}$, $\{2,3\}$ et $\{3,4\}$. Le sommet $1$ n'a que le voisin $2$.

**Étape 2 — Construire les chaînes de longueur $3$ partant de $1$.**
La chaîne commence nécessairement par $1, 2$. Ensuite, on peut revenir en $1$ ou avancer en $3$.
- Si le troisième sommet est $1$, le quatrième est forcément $2$ : chaîne $1,2,1,2$.
- Si le troisième sommet est $3$, le quatrième est $2$ ou $4$ : chaînes $1,2,3,2$ et $1,2,3,4$.

**Étape 3 — Compter.**
On obtient exactement $3$ chaînes de longueur $3$ partant de $1$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Identifier la matrice de transition.**
On note $B$ l'état « beau » et $P$ l'état « pluie ». D'après l'énoncé, $P(B \mid B) = 0{,}8$, donc $P(P \mid B) = 0{,}2$, et $P(B \mid P) = 0{,}3$, donc $P(P \mid P) = 0{,}7$. Ainsi
$$A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}.$$

**Étape 2 — Calculer la distribution de lundi puis mardi.**
Lundi, il fait beau : $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Mardi, $P_1 = P_0 A = \begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}$.

**Étape 3 — Calculer la probabilité pour mercredi.**
La probabilité qu'il fasse beau mercredi est la première coordonnée de $P_2 = P_1 A$ :
$$0{,}8 \times 0{,}8 + 0{,}2 \times 0{,}3 = 0{,}64 + 0{,}06 = 0{,}70.$$

> **Conclusion.** La probabilité qu'il fasse beau mercredi est $\boxed{0{,}7}$.`,
    r`**Étape 1 — Effectuer le produit matriciel.**
On a $M^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Le coefficient $(1,1)$ vaut $0 \times 0 + 1 \times 1 = 1$, le coefficient $(1,2)$ vaut $0 \times 1 + 1 \times 0 = 0$.

**Étape 2 — Calculer les deux autres coefficients.**
De même, $(2,1)$ vaut $1 \times 0 + 0 \times 1 = 0$ et $(2,2)$ vaut $1 \times 1 + 0 \times 0 = 1$. Ainsi
$$M^2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Interpréter et choisir.**
Le graphe associé à $M$ a deux sommets reliés par une arête : partir de $1$ et revenir à $1$ en $2$ étapes donne la chaîne $1,2,1$, d'où $(M^2)_{11} = 1$. La matrice obtenue est la matrice identité, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la condition d'état stable.**
Un état stable $P = (x\,;\,1-x)$ vérifie $P A = P$. La première coordonnée de $P A$ est $0{,}8x + 0{,}4(1-x)$.

**Étape 2 — Résoudre l'équation.**
On impose
$$0{,}8x + 0{,}4(1-x) = x \iff 0{,}4x + 0{,}4 = x \iff 0{,}4 = 0{,}6x \iff x = \frac{0{,}4}{0{,}6} = \frac{2}{3}.$$
La seconde coordonnée vaut alors $1 - \frac{2}{3} = \frac{1}{3}$.

**Étape 3 — Vérifier.**
On a $P A = \left(\frac{2}{3} \times 0{,}8 + \frac{1}{3} \times 0{,}4\,;\,\frac{2}{3} \times 0{,}2 + \frac{1}{3} \times 0{,}6\right) = \left(\frac{1{,}6+0{,}4}{3}\,;\,\frac{0{,}4+0{,}6}{3}\right) = \left(\frac{2}{3}\,;\,\frac{1}{3}\right) = P$.

> **Conclusion.** La valeur exacte de $x$ est $\boxed{\frac{2}{3}}$.`,
    r`**Étape 1 — Calculer les coefficients de $M^2$ utiles.**
Dans $C_4$, partant du sommet $1$, les chaînes de longueur $2$ aboutissent en $1$ (deux chaînes : $1,2,1$ et $1,4,1$) ou en $3$ (deux chaînes : $1,2,3$ et $1,4,3$). Ainsi $(M^2)_{11} = 2$, $(M^2)_{13} = 2$ et $(M^2)_{12} = (M^2)_{14} = 0$. De même, en partant de $3$, on a $(M^2)_{31} = 2$.

**Étape 2 — Utiliser $M^4 = M^2 \times M^2$.**
Le coefficient $(M^4)_{11}$ est la somme sur le sommet intermédiaire $k$ des produits $(M^2)_{1k}(M^2)_{k1}$ :
$$(M^4)_{11} = (M^2)_{11}(M^2)_{11} + (M^2)_{13}(M^2)_{31} = 2 \times 2 + 2 \times 2 = 8.$$

**Étape 3 — Interpréter.**
Ce nombre est le nombre de chaînes de longueur $4$ partant de $1$ et y revenant. On peut aussi le voir comme la somme des carrés des coefficients de la première ligne de $M^2$ : $2^2 + 2^2 = 8$.

> **Conclusion.** Le nombre de chaînes fermées de longueur $4$ partant d'un sommet fixé de $C_4$ est $\boxed{8}$.`,
    r`**Étape 1 — Écrire la condition d'état stable.**
On cherche $P = (x\,;\,1-x)$ tel que $P A = P$ avec $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}6 & 0{,}4 \end{pmatrix}$. La première coordonnée de $P A$ vaut $0{,}7x + 0{,}6(1-x)$.

**Étape 2 — Résoudre.**
L'égalité $0{,}7x + 0{,}6 - 0{,}6x = x$ donne $0{,}1x + 0{,}6 = x$, soit $0{,}9x = 0{,}6$, d'où $x = \frac{0{,}6}{0{,}9} = \frac{2}{3}$ et $1 - x = \frac{1}{3}$. L'état stable est donc $\left(\frac{2}{3}\,;\,\frac{1}{3}\right)$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
Pour B, $\left(\frac{1}{3}\,;\,\frac{2}{3}\right)A$ a pour première coordonnée $\frac{0{,}7}{3} + \frac{1{,}2}{3} = \frac{1{,}9}{3} \ne \frac{1}{3}$. Pour C, $\left(\frac{4}{5}\,;\,\frac{1}{5}\right)A$ a pour première coordonnée $0{,}8 \times 0{,}7 + 0{,}2 \times 0{,}6 = 0{,}56 + 0{,}12 = 0{,}68 \ne 0{,}8$. Pour D, la première coordonnée vaut $0{,}4 \times 0{,}7 + 0{,}6 \times 0{,}6 = 0{,}28 + 0{,}36 = 0{,}64 \ne 0{,}4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left(\dfrac{2}{3}\,;\,\dfrac{1}{3}\right)$ ».`,
    r`**Étape 1 — Calculer les premiers états.**
On a $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Alors $P_1 = P_0 A = \begin{pmatrix} 0 & 1 \end{pmatrix}$, puis $P_2 = P_1 A = \begin{pmatrix} 1 & 0 \end{pmatrix} = P_0$.

**Étape 2 — Reconnaître un phénomène périodique.**
La suite alterne donc entre $\begin{pmatrix} 1 & 0 \end{pmatrix}$ pour $n$ pair et $\begin{pmatrix} 0 & 1 \end{pmatrix}$ pour $n$ impair. Elle ne se stabilise pas : deux termes consécutifs ne sont jamais égaux à partir d'un certain rang.

**Étape 3 — Conclure.**
Bien que la chaîne possède un état stable $\left(\frac{1}{2}\,;\,\frac{1}{2}\right)$, la suite $(P_n)$ issue de $P_0$ ne converge pas vers lui : elle oscille indéfiniment. La réponse est donc « non ».

> **Conclusion.** La réponse est « non » : la suite $(P_n)$ alterne entre deux états et ne converge pas.`,
    r`**Étape 1 — Vérifier la proposition A.**
Par définition, la matrice de transition d'un graphe probabiliste a des coefficients positifs ou nuls et chaque ligne correspond à une loi de probabilité, donc a pour somme $1$. La proposition A est vraie.

**Étape 2 — Réfuter B par un contre-exemple.**
La proposition B est fausse : avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, on a $A^2 = I_2$, $A^3 = A$, etc. La suite $(A^n)$ alterne entre $A$ et $I_2$ et ne converge pas. La convergence n'est donc pas automatique.

**Étape 3 — Vérifier C et D.**
Pour C, $P_{n+1} = P_n A$ et la somme de $P_n A$ vaut $\sum_j \sum_i p_i A_{ij} = \sum_i p_i \left(\sum_j A_{ij}\right) = \sum_i p_i \times 1 = 1$ : $P_n A$ est bien une distribution. La proposition C est vraie. La proposition D est l'interprétation probabiliste du coefficient $(A^n)_{ij}$ vue dans le chapitre : elle est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « chaque ligne de $A$ a pour somme $1$ », la proposition C : « si $P_n$ est une distribution, alors $P_n A$ est encore une distribution » et la proposition D : « $(A^n)_{ij}$ est la probabilité d'être en $j$ après $n$ étapes en partant de $i$ ».`,
    r`**Étape 1 — Calculer la distribution après une étape.**
En partant de l'état $1$, $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Donc $P_1 = P_0 A = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$.

**Étape 2 — Calculer la probabilité demandée.**
La probabilité d'être dans l'état $1$ après $2$ étapes est la première coordonnée de $P_2 = P_1 A$, c'est-à-dire aussi $(A^2)_{11}$ :
$$\frac{1}{3} \times \frac{1}{3} + \frac{2}{3} \times \frac{1}{2} = \frac{1}{9} + \frac{1}{3} = \frac{1}{9} + \frac{3}{9} = \frac{4}{9}.$$

**Étape 3 — Vérifier.**
La probabilité d'être dans l'état $2$ après $2$ étapes est $\frac{1}{3} \times \frac{2}{3} + \frac{2}{3} \times \frac{1}{2} = \frac{2}{9} + \frac{1}{3} = \frac{5}{9}$. On a bien $\frac{4}{9} + \frac{5}{9} = 1$.

> **Conclusion.** La probabilité d'être dans l'état $1$ après $2$ étapes est $\boxed{\frac{4}{9}}$.`,
  ],
  "exp-graphes-markov-p1-s0": [
    r`**Étape 1 — Distinguer ordre et taille.**
Dans un graphe non orienté $G = (S, E)$, l'ordre est le nombre de sommets $|S|$ et la taille est le nombre d'arêtes $|E|$.

**Étape 2 — Lire les données.**
L'énoncé donne $8$ sommets, donc l'ordre vaut $8$, et $13$ arêtes, donc la taille vaut $13$.

**Étape 3 — Conclure.**
La taille cherchée est le nombre d'arêtes, soit $13$.

> **Conclusion.** La taille du graphe est $\boxed{13}$.`,
    r`**Étape 1 — Se référer au vocabulaire du cours.**
Un graphe non orienté est un couple $G = (S, E)$ où $S$ est l'ensemble des sommets et $E$ l'ensemble des arêtes.

**Étape 2 — Identifier le terme demandé.**
Le nombre de sommets $|S|$ est l'ordre du graphe ; le nombre d'arêtes $|E|$ est la taille du graphe.

**Étape 3 — Conclure.**
Le nombre d'arêtes d'un graphe s'appelle donc sa taille.

> **Conclusion.** Le mot attendu est « taille ».`,
    r`**Étape 1 — Rappeler la définition d'un graphe simple.**
Un graphe simple est un graphe non orienté $G = (S, E)$ sans boucle (arête reliant un sommet à lui-même) et sans arête multiple (plusieurs arêtes entre les mêmes deux sommets).

**Étape 2 — Identifier la proposition correcte.**
La proposition C énonce exactement cette définition : « un graphe sans boucle ni arête multiple ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A décrit un graphe avec boucle, ce qui exclut la simplicité. La proposition B décrit une arête multiple, également interdite. La proposition D décrit un graphe sans sommet isolé : c'est une condition de degré, sans rapport avec la présence de boucles ou d'arêtes multiples.

> **Conclusion.** La bonne réponse est la proposition C : « un graphe sans boucle ni arête multiple ».`,
    r`**Étape 1 — Utiliser la formule du graphe complet.**
Dans $K_n$, il y a une arête entre chaque paire de sommets distincts. Le nombre d'arêtes est donc le nombre de paires non ordonnées de $n$ sommets : $\binom{n}{2} = \frac{n(n-1)}{2}$.

**Étape 2 — Appliquer avec $n = 5$.**
Pour $K_5$ :
$$\frac{5 \times (5-1)}{2} = \frac{5 \times 4}{2} = \frac{20}{2} = 10.$$

**Étape 3 — Vérifier.**
On peut aussi compter les arêtes depuis chaque sommet : chaque sommet est relié aux $4$ autres, ce qui donne $5 \times 4 = 20$ extrémités d'arêtes, et chaque arête possède $2$ extrémités, donc $20 / 2 = 10$ arêtes.

> **Conclusion.** Le graphe complet $K_5$ possède $\boxed{10}$ arêtes.`,
    r`**Étape 1 — Décrire le cycle $C_n$.**
Le cycle $C_n$ est formé de $n$ sommets disposés en cercle, chaque sommet étant relié au précédent et au suivant. Pour $n \ge 3$, ces arêtes sont toutes distinctes.

**Étape 2 — Compter les arêtes.**
En parcourant le cercle, on rencontre une arête entre chaque sommet et son successeur : il y a donc exactement $n$ arêtes. Cela correspond à la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($n-1$ arêtes) est le nombre d'arêtes du chemin $P_n$, pas du cycle. La proposition C ($2n$) double le comptage. La proposition D ($\frac{n(n-1)}{2}$) est le nombre d'arêtes du graphe complet $K_n$, qui contient beaucoup plus d'arêtes que le cycle dès que $n \ge 4$.

> **Conclusion.** La bonne réponse est la proposition B : « $n$ ».`,
    r`**Étape 1 — Rappeler la formule.**
Le graphe complet $K_n$ possède $\frac{n(n-1)}{2}$ arêtes, une pour chaque paire non ordonnée de sommets.

**Étape 2 — Calculer pour $n = 8$.**
$$\frac{8 \times 7}{2} = \frac{56}{2} = 28.$$

**Étape 3 — Vérifier par un autre comptage.**
Chaque sommet de $K_8$ est relié aux $7$ autres : il y a $8 \times 7 = 56$ extrémités d'arêtes. Chaque arête étant comptée deux fois, on retrouve $56 / 2 = 28$ arêtes.

> **Conclusion.** Le graphe complet $K_8$ possède $\boxed{28}$ arêtes.`,
    r`**Étape 1 — Décrire l'étoile $K_{1,7}$.**
Dans la notation $K_{1,7}$, le premier indice $1$ désigne le sommet central et le second $7$ le nombre de feuilles reliées à ce centre.

**Étape 2 — Compter les sommets.**
L'étoile possède donc $1$ sommet central et $7$ sommets feuilles, soit au total $1 + 7 = 8$ sommets.

**Étape 3 — Vérifier le nombre d'arêtes.**
Chaque feuille est reliée au centre par une arête : il y a donc $7$ arêtes, ce qui est cohérent avec la définition de $K_{1,n}$ qui possède $n$ arêtes et $n+1$ sommets.

> **Conclusion.** L'étoile $K_{1,7}$ possède $\boxed{8}$ sommets.`,
    r`**Étape 1 — Décrire le chemin $P_n$.**
Le chemin $P_n$ est formé de $n$ sommets alignés reliés par des arêtes entre sommets consécutifs.

**Étape 2 — Identifier la bonne proposition.**
Entre $n$ sommets alignés, il y a $n-1$ arêtes. Les deux sommets des extrémités ne sont reliés qu'à un seul voisin, donc ils sont de degré $1$ ; les autres sommets sont de degré $2$. Cela correspond à la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : il y a $n-1$ arêtes et non $n$ (ce serait le cycle $C_n$). B est fausse : les extrémités sont de degré $1$, pas de degré $2$. C est fausse : le chemin $P_n$ possède $n$ sommets, pas $n+1$.

> **Conclusion.** La bonne réponse est la proposition D : « il possède $n-1$ arêtes et ses deux extrémités sont de degré $1$ ».`,
    r`**Étape 1 — Utiliser la formule du graphe complet.**
Le graphe complet $K_{10}$ possède $\binom{10}{2} = \frac{10 \times 9}{2}$ arêtes.

**Étape 2 — Calculer.**
$$\frac{10 \times 9}{2} = \frac{90}{2} = 45.$$

**Étape 3 — Vérifier.**
Chaque sommet est relié à $9$ autres sommets, ce qui donne $10 \times 9 = 90$ extrémités d'arêtes ; chaque arête comptant deux extrémités, il y a $90 / 2 = 45$ arêtes.

> **Conclusion.** Le graphe complet $K_{10}$ possède $\boxed{45}$ arêtes.`,
    r`**Étape 1 — Vérifier le cycle $C_5$.**
Le cycle $C_5$ est un graphe à $5$ sommets disposés en cercle, chaque sommet étant relié au précédent et au suivant. Il ne comporte ni boucle ni arête multiple : c'est un graphe simple.

**Étape 2 — Étudier le deuxième graphe.**
Le graphe proposé contient les arêtes $\{1,2\}$, $\{2,3\}$ et de nouveau $\{1,2\}$ : l'arête $\{1,2\}$ est présente deux fois. C'est une arête multiple, donc ce graphe n'est pas simple.

**Étape 3 — Vérifier les deux derniers.**
Le chemin $P_4$ est simple : ses arêtes relient des sommets consécutifs distincts, sans répétition. En revanche, le graphe contenant l'arête $\{1,1\}$ possède une boucle, donc il n'est pas simple. Les graphes simples sont donc le cycle $C_5$ et le chemin $P_4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le cycle $C_5$ » et la proposition C : « le chemin $P_4$ ».`,
    r`**Étape 1 — Écrire la formule des arêtes de $K_n$.**
Le nombre d'arêtes de $K_n$ est $\binom{n}{2} = \frac{n(n-1)}{2}$.

**Étape 2 — Calculer pour $n = 12$.**
$$\frac{12 \times 11}{2} = \frac{132}{2} = 66.$$

**Étape 3 — Vérifier.**
Chaque sommet de $K_{12}$ est relié aux $11$ autres, soit $12 \times 11 = 132$ extrémités d'arêtes ; en divisant par $2$, on obtient $66$ arêtes.

> **Conclusion.** Le graphe complet $K_{12}$ possède $\boxed{66}$ arêtes.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Par définition, $K_n$ possède $n$ sommets : la proposition A est vraie. Comme chaque paire de sommets est reliée par exactement une arête, le nombre d'arêtes est $\binom{n}{2} = \frac{n(n-1)}{2}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Dans $K_n$, un sommet est relié à chacun des $n-1$ autres sommets : son degré est donc $n-1$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $n = 4$, la formule donne $\frac{4 \times 3}{2} = 6$ arêtes. $K_4$ possède $6$ arêtes et non $12$ : la proposition D est fausse (elle confond degré total $4 \times 3 = 12$ et nombre d'arêtes).

> **Conclusion.** Les bonnes réponses sont la proposition A : « il possède $n$ sommets », la proposition B : « il possède $\dfrac{n(n-1)}{2}$ arêtes » et la proposition C : « chaque sommet est de degré $n-1$ ».`,
    r`**Étape 1 — Majorer par le graphe complet.**
Un graphe simple à $6$ sommets possède au plus une arête entre chaque paire de sommets. Le nombre maximal d'arêtes est donc celui du graphe complet $K_6$.

**Étape 2 — Calculer le nombre d'arêtes de $K_6$.**
$$\binom{6}{2} = \frac{6 \times 5}{2} = \frac{30}{2} = 15.$$

**Étape 3 — Conclure.**
Ce maximum est atteint par le graphe complet $K_6$, donc le nombre maximal d'arêtes est $15$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $15$ ».`,
    r`**Étape 1 — Décrire l'étoile.**
Le graphe étoile $K_{1,n}$ possède un sommet central relié à $n$ sommets feuilles. Chaque arête relie le centre à une feuille : il y a donc $n$ arêtes.

**Étape 2 — Utiliser l'énoncé.**
Ici, $n = 9$ : l'étoile possède $9$ feuilles reliées au centre, donc $1 + 9 = 10$ sommets en tout.

**Étape 3 — Vérifier.**
Avec $9$ arêtes, le centre est de degré $9$ et chaque feuille de degré $1$. Le nombre de sommets est bien $10$.

> **Conclusion.** L'étoile $K_{1,9}$ possède $\boxed{10}$ sommets.`,
    r`**Étape 1 — Rappeler la définition de l'ordre.**
L'ordre d'un graphe est son nombre de sommets. Ici, l'énoncé donne $7$ sommets, donc l'ordre vaut $7$.

**Étape 2 — Rappeler la définition de la taille.**
La taille d'un graphe est son nombre d'arêtes. L'énoncé donne $11$ arêtes, donc la taille vaut $11$.

**Étape 3 — Comparer avec les propositions.**
La proposition A donne ordre $7$ et taille $11$. La proposition B inverse les deux notions. La proposition C additionne sommets et arêtes ($7 + 11 = 18$), et la proposition D associe cet ordre $18$ à la taille $11$, ce qui n'a pas de sens.

> **Conclusion.** La bonne réponse est la proposition A : « ordre $7$ et taille $11$ ».`,
    r`**Étape 1 — Majorer par le graphe complet.**
Un graphe simple à $7$ sommets possède au plus $\binom{7}{2}$ arêtes, le maximum étant atteint par le graphe complet $K_7$.

**Étape 2 — Calculer le maximum.**
$$\binom{7}{2} = \frac{7 \times 6}{2} = 21.$$

**Étape 3 — Tenir compte de l'hypothèse « non complet ».**
Si le graphe n'est pas complet, au moins une des $21$ arêtes possibles manque. Il peut donc avoir au plus $21 - 1 = 20$ arêtes. Ce nombre est atteint par $K_7$ privé d'une seule arête.

> **Conclusion.** Le nombre maximal d'arêtes est $\boxed{20}$.`,
    r`**Étape 1 — Écrire l'équation.**
Le graphe complet $K_n$ possède $\frac{n(n-1)}{2}$ arêtes. On cherche donc l'entier $n \ge 2$ tel que
$$\frac{n(n-1)}{2} = 36.$$

**Étape 2 — Résoudre.**
Cela équivaut à $n(n-1) = 72$. En essayant les entiers voisins : $8 \times 9 = 72$, donc $n = 9$ convient (avec $n-1 = 8$).

**Étape 3 — Vérifier et éliminer les propositions.**
Pour $n = 9$, $\frac{9 \times 8}{2} = 36$ arêtes. Pour $n = 8$, on obtient $28$ arêtes, pour $n = 6$ on obtient $15$ et pour $n = 12$ on obtient $66$. La seule valeur convenable est $n = 9$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Traduire la condition.**
Un graphe simple à $n$ sommets possède au plus $\binom{n}{2} = \frac{n(n-1)}{2}$ arêtes. On cherche le plus grand entier $n$ tel que $\frac{n(n-1)}{2} \le 45$, c'est-à-dire $n(n-1) \le 90$.

**Étape 2 — Tester les valeurs.**
Pour $n = 10$ : $10 \times 9 = 90 \le 90$, donc $\binom{10}{2} = 45$ arêtes, ce qui est possible (c'est $K_{10}$). Pour $n = 11$ : $11 \times 10 = 110 > 90$, donc $\binom{11}{2} = 55 > 45$ arêtes, ce qui est impossible.

**Étape 3 — Conclure.**
Le nombre maximal de sommets est donc $10$.

> **Conclusion.** Le nombre maximal de sommets est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$K_3$ est le graphe complet à $3$ sommets : chaque paire de sommets est reliée, ce qui forme exactement un triangle, c'est-à-dire le cycle $C_3$. La proposition A est vraie. Le chemin $P_2$ possède $2$ sommets reliés par $1$ seule arête, et non $2$ : la proposition B est fausse.

**Étape 2 — Vérifier la proposition C.**
L'étoile $K_{1,4}$ possède un sommet central et $4$ sommets feuilles reliés au centre : elle a bien $4$ feuilles. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $K_5$, le nombre d'arêtes vaut $\frac{5 \times 4}{2} = 10$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $K_3$ est le cycle $C_3$ », la proposition C : « l'étoile $K_{1,4}$ possède $4$ sommets feuilles » et la proposition D : « $K_5$ possède $10$ arêtes ».`,
    r`**Étape 1 — Rappeler le nombre d'arêtes de $K_4$.**
Le graphe complet $K_4$ possède $\frac{4 \times 3}{2} = 6$ arêtes : c'est le nombre maximal d'arêtes d'un graphe simple à $4$ sommets.

**Étape 2 — Comparer avec les données.**
Le graphe considéré possède $5$ arêtes, soit une arête de moins que $K_4$ : il lui manque donc au moins une des arêtes possibles. Il n'est pas complet.

**Étape 3 — Conclure.**
Un graphe simple à $4$ sommets et $5$ arêtes n'est pas complet. La réponse est « non ».

> **Conclusion.** La réponse est « non » : un graphe simple à $4$ sommets et $5$ arêtes n'est pas complet, car $K_4$ en possède $6$.`,
  ],
  "exp-graphes-markov-p1-s1": [
    r`**Étape 1 — Identifier les voisins d'un sommet de $K_6$.**
Dans le graphe complet $K_6$, chaque sommet est relié à chacun des $5$ autres sommets, et il n'y a pas de boucle.

**Étape 2 — Compter les arêtes incidentes.**
Le degré d'un sommet est le nombre d'arêtes dont il est une extrémité. Ici, les $5$ arêtes qui relient ce sommet aux $5$ autres sommets sont exactement les arêtes incidentes.

**Étape 3 — Conclure.**
Chaque sommet de $K_6$ est donc de degré $5$.

> **Conclusion.** Le degré de chaque sommet de $K_6$ est $\boxed{5}$.`,
    r`**Étape 1 — Décrire le cycle $C_7$.**
Le cycle $C_7$ possède $7$ sommets disposés en cercle ; chaque sommet est relié uniquement à son voisin précédent et à son voisin suivant.

**Étape 2 — Compter les arêtes incidentes.**
Un sommet donné est donc l'extrémité de exactement $2$ arêtes : l'arête qui le relie au sommet précédent et celle qui le relie au sommet suivant. Son degré vaut $2$, ce qui correspond à la proposition B.

**Étape 3 — Éliminer les autres propositions.**
$1$ serait le degré d'une extrémité de chemin, pas d'un sommet de cycle. $6$ et $7$ correspondraient à un graphe beaucoup plus connecté (dans $K_7$, le degré serait $6$). Seule la valeur $2$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Rappeler la définition du degré.**
Le degré d'un sommet $v$, noté $\deg(v)$, est le nombre d'arêtes incidentes à $v$.

**Étape 2 — Interpréter un degré nul.**
Si $\deg(v) = 0$, aucune arête n'aboutit en $v$ : ce sommet n'est relié à aucun autre sommet du graphe.

**Étape 3 — Donner le vocabulaire et illustrer.**
Un tel sommet est dit isolé. Par exemple, dans un graphe à $3$ sommets dont la seule arête est $\{1,2\}$, le sommet $3$ est isolé : son degré vaut $0$, tandis que $\deg(1) = \deg(2) = 1$.

> **Conclusion.** Un sommet de degré $0$ est dit « isolé ».`,
    r`**Étape 1 — Repérer les arêtes incidentes au sommet $1$.**
Le sommet $1$ est relié aux sommets $2$, $3$ et $4$ : les arêtes $\{1,2\}$, $\{1,3\}$ et $\{1,4\}$ sont incidentes à $1$.

**Étape 2 — Compter.**
Il y a exactement trois arêtes dont $1$ est une extrémité, et l'énoncé précise qu'il n'y a aucune autre arête dans le graphe.

**Étape 3 — Conclure.**
Le degré du sommet $1$ est donc $3$.

> **Conclusion.** Le degré du sommet $1$ est $\boxed{3}$.`,
    r`**Étape 1 — Décrire le chemin $P_6$.**
Le chemin $P_6$ est formé de $6$ sommets alignés, reliés par $5$ arêtes entre sommets consécutifs. Chaque extrémité n'a qu'un seul voisin.

**Étape 2 — Compter les arêtes incidentes à une extrémité.**
Une extrémité est reliée uniquement au sommet qui la suit (ou la précède) : elle est donc l'extrémité d'une seule arête. Son degré vaut $1$.

**Étape 3 — Choisir la proposition.**
La valeur $1$ correspond à la proposition B. Les valeurs $0$, $2$ et $6$ ne conviennent pas : $2$ est le degré des sommets intérieurs, $0$ celui d'un sommet isolé.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Lister les arêtes incidentes à $A$.**
Les arêtes du graphe sont $AB$, $AC$, $AD$, $AE$ et $BC$. Celles qui contiennent le sommet $A$ sont $AB$, $AC$, $AD$ et $AE$.

**Étape 2 — Compter.**
Il y a $4$ arêtes incidentes à $A$. L'arête $BC$ ne touche pas $A$ et ne compte donc pas dans son degré.

**Étape 3 — Conclure.**
Le degré du sommet $A$ est $4$.

> **Conclusion.** Le degré du sommet $A$ est $\boxed{4}$.`,
    r`**Étape 1 — Décrire l'étoile $K_{1,6}$.**
L'étoile $K_{1,6}$ possède un sommet central relié à $6$ sommets feuilles. Il y a donc $6$ arêtes, toutes issues du sommet central.

**Étape 2 — Compter les arêtes incidentes au centre.**
Le sommet central est l'extrémité de chacune des $6$ arêtes : son degré vaut $6$.

**Étape 3 — Choisir la proposition.**
La valeur $6$ correspond à la proposition D. La valeur $1$ est le degré de chaque feuille, $5$ et $7$ ne correspondent à rien ici.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Appliquer la règle pour une boucle.**
Le degré d'un sommet est le nombre d'arêtes incidentes à ce sommet. Une boucle, c'est-à-dire une arête reliant un sommet à lui-même, compte deux fois dans le degré de ce sommet (une fois pour chaque extrémité).

**Étape 2 — Compter pour le sommet $1$.**
La boucle $\{1,1\}$ apporte $2$ au degré de $1$, et l'arête $\{1,2\}$ apporte $1$ de plus. Ainsi $\deg(1) = 2 + 1 = 3$.

**Étape 3 — Vérifier pour le sommet $2$.**
Le sommet $2$ n'est touché que par l'arête $\{1,2\}$, donc $\deg(2) = 1$. Seul le sommet $1$ était demandé.

> **Conclusion.** Le degré du sommet $1$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le chemin $P_5$ possède $5$ sommets alignés : les deux sommets des extrémités sont reliés à un seul voisin, donc de degré $1$ ; les trois sommets intérieurs sont reliés à deux voisins, donc de degré $2$. Les propositions A et B sont vraies.

**Étape 2 — Réfuter la proposition C.**
Entre $5$ sommets alignés, il y a $5 - 1 = 4$ arêtes et non $5$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Les degrés présents sont $1$ et $2$ : le degré maximal est bien $2$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « ses deux extrémités sont de degré $1$ », la proposition B : « ses trois sommets intérieurs sont de degré $2$ » et la proposition D : « son degré maximal vaut $2$ ».`,
    r`**Étape 1 — Décrire $K_9$.**
Dans le graphe complet $K_9$, il y a $9$ sommets et chaque sommet est relié à chacun des $8$ autres sommets.

**Étape 2 — Compter les arêtes incidentes.**
Le degré d'un sommet est le nombre de ses voisins, car chaque voisin est relié à lui par une arête unique (le graphe est simple). Il y a $9 - 1 = 8$ voisins.

**Étape 3 — Conclure.**
Chaque sommet de $K_9$ est donc de degré $8$.

> **Conclusion.** Le degré de chaque sommet de $K_9$ est $\boxed{8}$.`,
    r`**Étape 1 — Lister les arêtes contenant le sommet $3$.**
Les arêtes du graphe sont $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{3,4\}$ et $\{4,5\}$. Celles qui contiennent $3$ sont $\{1,3\}$, $\{2,3\}$ et $\{3,4\}$.

**Étape 2 — Compter.**
Il y a $3$ arêtes incidentes au sommet $3$, donc $\deg(3) = 3$.

**Étape 3 — Choisir la proposition.**
La valeur $3$ correspond à la proposition C. On vérifie au passage que $\deg(4) = 2$ (arêtes $\{3,4\}$ et $\{4,5\}$) et $\deg(5) = 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Décrire l'étoile $K_{1,8}$.**
L'étoile $K_{1,8}$ possède un sommet central relié à $8$ sommets feuilles. Chaque feuille n'est reliée qu'au centre, par une seule arête.

**Étape 2 — Identifier les sommets de degré $1$.**
Chaque feuille est l'extrémité d'une unique arête : son degré vaut $1$. Le sommet central, lui, est de degré $8$.

**Étape 3 — Compter.**
Il y a donc exactement $8$ sommets de degré $1$.

> **Conclusion.** L'étoile $K_{1,8}$ possède $\boxed{8}$ sommets de degré $1$.`,
    r`**Étape 1 — Réfuter la proposition A.**
Dans un graphe simple à $6$ sommets, un sommet ne peut être relié qu'aux $5$ autres sommets : son degré est au plus $5$. Un degré $6$ est donc impossible. La proposition A est fausse et la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Un sommet de degré $0$ n'est l'extrémité d'aucune arête : il est isolé. C'est la définition même. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Un sommet de degré $5$ dans un graphe à $6$ sommets est relié à $5$ sommets distincts, c'est-à-dire à tous les autres sommets du graphe. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « le degré de chaque sommet est au plus $5$ », la proposition C : « un sommet de degré $0$ est isolé » et la proposition D : « un sommet de degré $5$ est relié à tous les autres sommets ».`,
    r`**Étape 1 — Lister les arêtes contenant le sommet $2$.**
Les arêtes sont $\{1,2\}$, $\{1,3\}$, $\{1,4\}$, $\{1,5\}$, $\{2,3\}$ et $\{2,4\}$. Celles qui contiennent $2$ sont $\{1,2\}$, $\{2,3\}$ et $\{2,4\}$.

**Étape 2 — Compter.**
Il y a $3$ arêtes incidentes au sommet $2$, donc $\deg(2) = 3$. L'arête $\{2,4\}$ est bien présente une seule fois : il n'y a pas d'arête multiple.

**Étape 3 — Conclure.**
Le degré du sommet $2$ vaut $3$.

> **Conclusion.** Le degré du sommet $2$ est $\boxed{3}$.`,
    r`**Étape 1 — Majorer le degré par le nombre d'autres sommets.**
Dans un graphe simple à $8$ sommets, il n'y a pas de boucle et il y a au plus une arête entre un sommet donné et chacun des $7$ autres sommets. Le degré d'un sommet est donc au plus $7$.

**Étape 2 — Montrer que $7$ est atteint.**
Dans le graphe complet $K_8$, chaque sommet est relié aux $7$ autres : son degré vaut exactement $7$.

**Étape 3 — Choisir la proposition.**
Le degré maximal possible est donc $7$, ce qui correspond à la proposition A. Les valeurs $8$, $9$ et $16$ dépassent le nombre d'autres sommets et sont impossibles.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ ».`,
    r`**Étape 1 — Comparer avec le graphe complet $K_6$.**
Le graphe complet $K_6$ possède $\frac{6 \times 5}{2} = 15$ arêtes. Le graphe étudié est simple à $6$ sommets, donc il possède au plus ces $15$ arêtes possibles.

**Étape 2 — Tenir compte du degré de $v$.**
Le sommet $v$ est de degré $4$ : il est relié à $4$ des $5$ autres sommets. Il lui manque donc exactement une arête parmi les $5$ qui devraient le relier à tous les autres. Le graphe possède au plus $15 - 1 = 14$ arêtes.

**Étape 3 — Montrer que $14$ est atteint.**
On obtient $14$ arêtes en prenant $K_6$ et en supprimant une seule arête incidente à $v$ : alors $v$ est bien de degré $4$. Le maximum cherché est donc $14$.

> **Conclusion.** Le nombre maximal d'arêtes est $\boxed{14}$.`,
    r`**Étape 1 — Relier degrés et nombre d'arêtes.**
Chaque arête possède deux extrémités : en additionnant les degrés de tous les sommets, on compte donc chaque arête exactement deux fois. Ainsi le nombre d'arêtes vaut la moitié de la somme des degrés.

**Étape 2 — Calculer la somme des degrés.**
Les degrés sont $3$, $3$, $3$, $3$, $1$ et $1$. Leur somme vaut $4 \times 3 + 2 \times 1 = 12 + 2 = 14$.

**Étape 3 — Diviser par deux.**
Le nombre d'arêtes est $14 / 2 = 7$, ce qui correspond à la proposition B. Les propositions $6$, $8$ et $14$ viennent d'erreurs de division ou d'oubli de division par $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Un graphe simple à $5$ sommets possède au plus $\binom{5}{2} = 10$ arêtes : la proposition A est vraie. Si un sommet est de degré $4$, il est relié à $4$ sommets distincts, soit tous les autres sommets du graphe : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Supposons qu'un sommet $v$ soit de degré $4$. Alors $v$ est relié à tous les autres sommets, en particulier à tout autre sommet $w$. Ce sommet $w$ est donc au moins de degré $1$ et ne peut pas être isolé. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Un sommet ne peut être relié qu'aux $4$ autres sommets : son degré est au plus $4$, donc le degré $5$ est impossible. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le graphe possède au plus $10$ arêtes », la proposition B : « si un sommet est de degré $4$, il est relié à tous les autres » et la proposition C : « si un sommet est de degré $4$, aucun autre sommet ne peut être isolé ».`,
    r`**Étape 1 — Construire un exemple.**
Prenons deux sommets $u$ et $v$, et quatre autres sommets $a$, $b$, $c$, $d$. Relions $u$ et $v$ entre eux, puis relions chacun de $u$ et de $v$ à chacun des quatre sommets $a$, $b$, $c$, $d$.

**Étape 2 — Vérifier les degrés.**
Le sommet $u$ est relié à $v$, $a$, $b$, $c$, $d$ : il est de degré $5$. De même, $v$ est de degré $5$. Chaque sommet $a$, $b$, $c$, $d$ est relié uniquement à $u$ et à $v$ : il est de degré $2$.

**Étape 3 — Conclure.**
Il n'y a ni boucle ni arête multiple : le graphe est simple et possède bien deux sommets de degré $5$ et quatre sommets de degré $2$. C'est donc possible.

> **Conclusion.** La réponse est « oui » : un tel graphe simple existe.`,
    r`**Étape 1 — Analyser le sommet de degré $4$.**
Notons $v$ le sommet de degré $4$ dans ce graphe à $5$ sommets. Il est relié aux quatre autres sommets, ce qui fournit déjà $4$ arêtes.

**Étape 2 — Compléter les degrés des autres sommets.**
Chacun des quatre autres sommets est déjà relié à $v$, donc a déjà un degré de $1$. Pour atteindre le degré $2$, chacun doit être relié à exactement un autre sommet parmi ces quatre. Comme chaque arête supplémentaire fait monter de $1$ le degré de deux sommets, il faut ajouter $4 / 2 = 2$ arêtes entre les quatre sommets (par exemple $\{a,b\}$ et $\{c,d\}$).

**Étape 3 — Compter le total.**
Le graphe possède donc $4$ arêtes issues de $v$ et $2$ arêtes entre les autres sommets, soit $6$ arêtes en tout. On vérifie avec la somme des degrés : $4 + 4 \times 2 = 12$, et $12 / 2 = 6$.

> **Conclusion.** Le graphe possède $\boxed{6}$ arêtes.`,
  ],
  "exp-graphes-markov-p1-s2": [
    r`**Étape 1 — Énoncer le théorème de la somme des degrés.**
Pour tout graphe non orienté $G = (S, E)$, on a $\sum_{v \in S} \deg(v) = 2|E|$.

**Étape 2 — Calculer la somme des degrés.**
Ici, la somme des degrés vaut $1 + 2 + 2 + 3 = 8$.

**Étape 3 — En déduire le nombre d'arêtes et vérifier.**
On a donc $2|E| = 8$, soit $|E| = 8 / 2 = 4$. Le graphe possède $4$ arêtes. On peut retrouver ce résultat sur un exemple : le sommet central d'une étoile $K_{1,3}$ relié à trois feuilles, auxquelles on ajoute l'arête entre deux feuilles, donne les degrés $3$, $2$, $2$ et $1$, et possède bien $4$ arêtes.

> **Conclusion.** Le graphe possède $\boxed{4}$ arêtes.`,
    r`**Étape 1 — Rappeler la démonstration par double comptage.**
On compte les couples $(v, e)$ où $v$ est un sommet et $e$ une arête incidente à $v$. En fixant $v$, il y a $\deg(v)$ tels couples, donc au total $\sum_v \deg(v)$. En fixant l'arête $e$, elle possède deux extrémités, donc elle est comptée deux fois : le total vaut aussi $2|E|$.

**Étape 2 — Identifier la bonne proposition.**
L'égalité obtenue est $\sum_{v \in S} \deg(v) = 2|E|$, ce qui correspond à la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie le facteur $2$ : la somme des degrés compte chaque arête deux fois. La proposition C divise par $2$ au lieu de multiplier : elle donnerait un nombre d'arêtes non entier dès que la somme est impaire, ce qui est impossible. La proposition D confond degrés et nombre de sommets.

> **Conclusion.** La bonne réponse est la proposition B : « $2|E|$ ».`,
    r`**Étape 1 — Appliquer le théorème.**
La somme des degrés de tous les sommets d'un graphe vaut $2|E|$, où $|E|$ est le nombre d'arêtes.

**Étape 2 — Calculer.**
Ici $|E| = 12$, donc la somme des degrés vaut $2 \times 12 = 24$.

**Étape 3 — Vérifier sur un exemple.**
Pour un graphe à $12$ arêtes disjointes (une arête par sommet), chaque arête apporte deux sommets de degré $1$, et $24$ sommets de degré $1$ donnent bien une somme de $24$.

> **Conclusion.** La somme des degrés vaut « 24 ».`,
    r`**Étape 1 — Calculer le degré d'un sommet de $K_5$.**
Dans le graphe complet $K_5$, chaque sommet est relié aux $4$ autres sommets : chaque sommet est donc de degré $4$.

**Étape 2 — Sommer les degrés.**
Il y a $5$ sommets, chacun de degré $4$, donc la somme des degrés vaut $5 \times 4 = 20$.

**Étape 3 — Vérifier par le nombre d'arêtes.**
$K_5$ possède $\frac{5 \times 4}{2} = 10$ arêtes, et $2 \times 10 = 20$ : on retrouve bien la même valeur, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $20$ ».`,
    r`**Étape 1 — Déterminer le degré d'un sommet de $C_8$.**
Dans le cycle $C_8$, chaque sommet est relié à son voisin précédent et à son voisin suivant : chaque sommet est de degré $2$.

**Étape 2 — Sommer.**
Il y a $8$ sommets, chacun de degré $2$, donc la somme des degrés vaut $8 \times 2 = 16$.

**Étape 3 — Vérifier avec le théorème.**
Le cycle $C_8$ possède $8$ arêtes, et $2 \times 8 = 16$. Les deux calculs concordent.

> **Conclusion.** La somme des degrés vaut « 16 ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Le graphe possède $10$ sommets, tous de degré $4$. La somme des degrés vaut donc
$$10 \times 4 = 40.$$

**Étape 2 — Utiliser le théorème.**
Comme la somme des degrés est égale à $2|E|$, on a $2|E| = 40$.

**Étape 3 — Conclure et vérifier l'existence.**
On en déduit $|E| = 40 / 2 = 20$. Le graphe possède $20$ arêtes. Un tel graphe existe : dans le graphe complet biparti $K_{5,5}$, chaque sommet est de degré $5$ et il y a $25$ arêtes ; en retirant un couplage parfait de $5$ arêtes, chaque sommet perd exactement $1$ et devient de degré $4$, avec $25 - 5 = 20$ arêtes.

> **Conclusion.** Le graphe possède $\boxed{20}$ arêtes.`,
    r`**Étape 1 — Additionner les degrés.**
Les degrés donnés sont $4$, $3$, $3$, $3$, $2$ et $1$. Leur somme vaut
$$4 + 3 + 3 + 3 + 2 + 1 = 16.$$

**Étape 2 — Appliquer le théorème de la somme des degrés.**
On sait que $\sum_v \deg(v) = 2|E|$, donc $2|E| = 16$.

**Étape 3 — Conclure et contrôler.**
On obtient $|E| = 16 / 2 = 8$. Le graphe possède $8$ arêtes. Le contrôle est immédiat : la somme des degrés est paire et vaut $16$, donc le nombre d'arêtes $8$ est entier. De plus, les degrés impairs sont $3$ et $1$ (deux sommets), ce qui est bien un nombre pair.

> **Conclusion.** Le graphe possède $\boxed{8}$ arêtes.`,
    r`**Étape 1 — Rappeler la relation.**
Pour un graphe non orienté, la somme des degrés de tous les sommets vaut $2|E|$.

**Étape 2 — Appliquer avec $|E| = 8$.**
La somme vaut $2 \times 8 = 16$.

**Étape 3 — Choisir la proposition.**
La valeur $16$ correspond à la proposition C. La valeur $8$ oublie le facteur $2$, $12$ ne correspond à aucun calcul correct et $24$ triple le nombre d'arêtes.

> **Conclusion.** La bonne réponse est la proposition C : « $16$ ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Six sommets sont de degré $2$, ce qui apporte $6 \times 2 = 12$. Si $k$ est le degré du septième sommet, la somme totale des degrés vaut $12 + k$.

**Étape 2 — Utiliser le nombre d'arêtes.**
Le graphe possède $7$ arêtes, donc la somme des degrés vaut $2 \times 7 = 14$. On a donc $12 + k = 14$.

**Étape 3 — Résoudre.**
On obtient $k = 2$, ce qui correspond à la proposition C. Les valeurs $0$, $1$ et $3$ ne donnent pas une somme égale à $14$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Condition de parité nécessaire.**
D'après le théorème de la somme des degrés, la somme des degrés d'un graphe est toujours égale à $2|E|$, donc paire. La suite $3, 2, 2, 1$ a pour somme $8$, elle est candidate ; la suite $2, 2, 2, 2$ aussi.

**Étape 2 — Construire un graphe pour $2, 2, 2, 2$.**
Le cycle $C_4$ possède $4$ sommets, tous de degré $2$ : la suite $2, 2, 2, 2$ est réalisable.

**Étape 3 — Construire un graphe pour $3, 2, 2, 1$.**
Soient $a, b, c, d$ de degrés respectifs $3, 2, 2, 1$. Relions $a$ à $b$, $c$ et $d$, puis $b$ à $c$. Alors $a$ est de degré $3$, $b$ et $c$ de degré $2$, et $d$ de degré $1$. La suite $3, 2, 2, 1$ est réalisable.

**Étape 4 — Éliminer les deux autres suites.**
Si deux sommets d'un graphe simple à $4$ sommets sont de degré $3$, chacun est relié aux trois autres, donc les deux autres sommets sont reliés à ces deux sommets et sont de degré au moins $2$ : la suite $3, 3, 1, 1$ est impossible. Enfin, dans un graphe simple à $4$ sommets, le degré maximal est $3$ : la suite $4, 2, 1, 1$ est impossible.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2, 2, 2, 2$ » et la proposition B : « $3, 2, 2, 1$ ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Le graphe possède $8$ sommets, tous de degré $3$. La somme des degrés vaut donc $8 \times 3 = 24$.

**Étape 2 — Utiliser le théorème.**
On a $2|E| = 24$, donc $|E| = 24 / 2 = 12$.

**Étape 3 — Conclure et vérifier.**
On obtient bien un nombre entier d'arêtes : $12$. Le graphe possède $12$ arêtes. Ce total est cohérent avec le théorème, puisque la somme des degrés vaut $24 = 2 \times 12$. Un graphe $3$-régulier à $8$ sommets existe par exemple : le graphe cube, dont les $8$ sommets sont de degré $3$ et qui possède $12$ arêtes.

> **Conclusion.** Le graphe possède $\boxed{12}$ arêtes.`,
    r`**Étape 1 — Vérifier la proposition A.**
Par le théorème de la somme des degrés, $\sum_v \deg(v) = 2|E|$, qui est un multiple de $2$. La somme des degrés est donc toujours paire : la proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Dans un graphe simple à $n$ sommets, chaque sommet est relié à au plus $n-1$ autres sommets, donc chaque degré est au plus $n-1$. La somme des $n$ degrés est donc au plus $n(n-1)$. La proposition B est vraie.

**Étape 3 — Réfuter C et vérifier D.**
Si un graphe possède $6$ arêtes, la somme de ses degrés vaut $2 \times 6 = 12$ et non $6$ : la proposition C est fausse. La proposition D est l'énoncé même du théorème : elle est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la somme des degrés de tous les sommets est toujours un nombre pair », la proposition B : « pour un graphe simple à $n$ sommets, la somme des degrés est au plus $n(n-1)$ » et la proposition D : « la somme des degrés est le double du nombre d'arêtes ».`,
    r`**Étape 1 — Écrire la relation entre degrés et arêtes.**
Pour tout graphe non orienté, $\sum_v \deg(v) = 2|E|$.

**Étape 2 — Remplacer par les données.**
Ici la somme des degrés vaut $30$, donc $2|E| = 30$.

**Étape 3 — Calculer.**
On obtient $|E| = 30 / 2 = 15$, ce qui correspond à la proposition D. La valeur $30$ oublie la division par $2$, $10$ et $60$ ne correspondent à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition D : « $15$ ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Il y a $8$ sommets de degré $3$ et $2$ sommets de degré $2$, donc
$$\sum_v \deg(v) = 8 \times 3 + 2 \times 2 = 24 + 4 = 28.$$

**Étape 2 — Appliquer le théorème.**
On a $2|E| = 28$.

**Étape 3 — Conclure et vérifier la parité.**
Donc $|E| = 28 / 2 = 14$ : le graphe possède $14$ arêtes. La somme des degrés est bien paire, et le nombre de sommets de degré impair vaut $8$ (les huit sommets de degré $3$), qui est pair : c'est conforme à la conséquence de parité.

> **Conclusion.** Le graphe possède $\boxed{14}$ arêtes.`,
    r`**Étape 1 — Traduire l'hypothèse « même degré ».**
Soit $d$ le degré commun des $6$ sommets. La somme des degrés vaut alors $6d$.

**Étape 2 — Utiliser le nombre d'arêtes.**
Le graphe possède $9$ arêtes, donc la somme des degrés vaut $2 \times 9 = 18$. On obtient $6d = 18$.

**Étape 3 — Résoudre.**
Ainsi $d = 18 / 6 = 3$. Chaque sommet est de degré $3$ (un tel graphe est par exemple $K_{3,3}$ ou le prisme à base triangulaire).

> **Conclusion.** Le degré commun est $\boxed{3}$.`,
    r`**Étape 1 — Majorer par le nombre de sommets.**
Dans un graphe simple à $6$ sommets, chaque sommet est de degré au plus $5$. Un sommet de degré $5$ est relié à tous les autres sommets.

**Étape 2 — Passer au graphe complémentaire.**
Notons $\overline{G}$ le graphe complémentaire de $G$ : deux sommets sont reliés dans $\overline{G}$ exactement lorsqu'ils ne le sont pas dans $G$. Comme $K_6$ possède $15$ arêtes et $G$ en possède $12$, le complémentaire $\overline{G}$ possède $15 - 12 = 3$ arêtes. Un sommet de $G$ est de degré $5$ exactement lorsqu'il est de degré $0$ dans $\overline{G}$.

**Étape 3 — Compter les sommets isolés de $\overline{G}$.**
Avec seulement $3$ arêtes, le complémentaire peut isoler au plus $3$ sommets : pour isoler $4$ sommets, il faudrait placer les $3$ arêtes sur les $2$ sommets restants, ce qui est impossible dans un graphe simple (au plus une arête entre deux sommets). Le maximum $3$ est atteint quand les $3$ arêtes forment un triangle sur trois sommets et que les trois autres sont isolés.

**Étape 4 — Conclure.**
Le nombre maximal de sommets de degré $5$ est donc $3$.

> **Conclusion.** Le nombre maximal de sommets de degré $5$ est $\boxed{3}$.`,
    r`**Étape 1 — Sommer les degrés donnés.**
Les degrés sont $3$, $2$, $2$ et $1$, de somme $3 + 2 + 2 + 1 = 8$.

**Étape 2 — Appliquer le théorème.**
On a $2|E| = 8$, donc $|E| = 8 / 2 = 4$. La proposition A donne $4$, qui est la bonne valeur.

**Étape 3 — Vérifier que la suite est réalisable.**
Relions le sommet $a$ de degré $3$ aux trois autres $b$, $c$, $d$, puis $b$ à $c$. Les degrés obtenus sont $3$ pour $a$, $2$ pour $b$ et $c$, $1$ pour $d$ : le graphe existe bien et possède $4$ arêtes.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Exprimer la somme des degrés.**
Soit $n$ le nombre de sommets du graphe. Comme chaque sommet est de degré $3$, la somme des degrés vaut $3n$.

**Étape 2 — Utiliser le nombre d'arêtes.**
Le graphe possède $15$ arêtes, donc la somme des degrés vaut $2 \times 15 = 30$. Ainsi $3n = 30$.

**Étape 3 — Résoudre.**
On obtient $n = 30 / 3 = 10$. Le graphe possède $10$ sommets.

> **Conclusion.** Le graphe possède $\boxed{10}$ sommets.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le théorème de la somme des degrés donne $\sum_v \deg(v) = 2|E|$, toujours pair. La proposition A est vraie.

**Étape 2 — Réfuter la proposition B.**
Si un graphe avait exactement $3$ sommets de degré impair, la somme de leurs degrés serait impaire (somme de trois nombres impairs). Les sommets de degré pair apportent une somme paire ; la somme totale des degrés serait donc impaire, ce qui contredit le théorème. La proposition B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
Avec $7$ arêtes, la somme des degrés vaut $2 \times 7 = 14$ : la proposition C est vraie. Si la somme des degrés vaut $20$, le nombre d'arêtes vaut $20 / 2 = 10$ et non $20$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « dans tout graphe non orienté, la somme des degrés est un nombre pair » et la proposition C : « si un graphe possède $7$ arêtes, la somme de ses degrés vaut $14$ ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Le graphe possède $8$ arêtes, donc la somme des degrés de tous les sommets vaut $2 \times 8 = 16$.

**Étape 2 — Isoler le degré inconnu.**
Cinq sommets sont de degré $3$, ce qui apporte $5 \times 3 = 15$. Si $k$ est le degré du sixième sommet, on a $15 + k = 16$.

**Étape 3 — Résoudre et vérifier.**
On obtient $k = 1$. Le degré maximal possible étant $5$, la valeur $1$ est bien compatible avec un graphe simple ; il ne reste qu'à vérifier l'existence, assurée par la construction d'un graphe à $6$ sommets de degrés $3,3,3,3,3,1$.

> **Conclusion.** Le degré du sixième sommet est $\boxed{1}$.`,
  ],
  "exp-graphes-markov-p1-s3": [
    r`**Étape 1 — Repérer les degrés impairs.**
Les degrés donnés sont $4$, $3$, $2$, $2$ et $1$. Les nombres impairs parmi eux sont $3$ et $1$ : ils correspondent à deux sommets de degré impair. Les trois autres sommets ont des degrés pairs.

**Étape 2 — Vérifier la cohérence avec le cours.**
La conséquence de la somme des degrés affirme que le nombre de sommets de degré impair est toujours pair. On trouve bien $2$, qui est pair. De plus la somme des degrés vaut $4+3+2+2+1=12$, donc le graphe aurait $6$ arêtes, ce qui est possible.

> **Conclusion.** Le graphe possède $\boxed{2}$ sommets de degré impair.`,
    r`**Étape 1 — Invoquer le théorème de la somme des degrés.**
Dans tout graphe non orienté, la somme des degrés de tous les sommets est égale à $2|E|$, où $|E|$ est le nombre d'arêtes : chaque arête possède deux extrémités et contribue donc pour $2$ à la somme des degrés.

**Étape 2 — Calculer la somme.**
Ici $|E|=7$, donc la somme des degrés vaut $2\times 7=14$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $7$, oublie le facteur $2$ en confondant somme des degrés et nombre d'arêtes. La proposition C, $21$, correspondrait à $3$ par arête, ce qui n'a pas de sens. La proposition D, $49=7^2$, est sans rapport avec le théorème. Seule la proposition B donne $14$.

> **Conclusion.** La bonne réponse est la proposition B : « $14$ ».`,
    r`**Étape 1 — Utiliser la formule de la somme des degrés.**
Pour tout graphe non orienté $G=(S,E)$, on a $\sum_{v\in S}\deg(v)=2|E|$. Le membre de droite est le double d'un entier : c'est donc un nombre pair. La somme des degrés est donc toujours paire.

**Étape 2 — Appliquer à la valeur proposée.**
L'énoncé annonce une somme des degrés égale à $17$, qui est impair. Cela contredirait l'égalité $\sum_{v\in S}\deg(v)=2|E|$, car aucun entier $|E|$ ne vérifie $2|E|=17$.

**Étape 3 — Conclure.**
Un tel graphe ne peut pas exister.

> **Conclusion.** La réponse est « non » : la somme des degrés d'un graphe est toujours un nombre pair, elle ne peut pas valoir $17$.`,
    r`**Étape 1 — Rappeler le critère de réalisation.**
Une suite de degrés d'un graphe simple doit respecter deux conditions immédiates : chaque degré est inférieur ou égal à $n-1$ pour un graphe à $n$ sommets, et le nombre de termes impairs doit être pair.

**Étape 2 — Examiner chaque suite.**
A : $(2,2,2,2)$ est la suite des degrés du cycle $C_4$, un carré : chaque sommet y est de degré $2$. C'est réalisable. B : $(3,3,1,1)$ avec quatre sommets ; les deux sommets de degré $3$ seraient reliés aux trois autres, donc les deux sommets de degré $1$ auraient au moins deux voisins, contradiction. C : $(3,1,1,1)$ est la suite des degrés de l'étoile $K_{1,3}$, le centre est de degré $3$ et les trois feuilles de degré $1$. D : $(4,2,2,2)$ est impossible car dans un graphe simple à $4$ sommets, le degré maximal est $3$.

**Étape 3 — Conclure.**
Seules les suites A et C sont réalisables.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(2,2,2,2)$ » et la proposition C : « $(3,1,1,1)$ ».`,
    r`**Étape 1 — Faire la somme des degrés.**
Les degrés sont $3$, $3$, $2$, $2$, $2$ et $2$. Leur somme vaut $3+3+2+2+2+2=14$.

**Étape 2 — En déduire le nombre d'arêtes.**
D'après le théorème de la somme des degrés, $\sum \deg(v)=2|E|$. Ici $2|E|=14$, donc $|E|=14/2=7$.

**Étape 3 — Vérifier.**
Le nombre de sommets de degré impair est $2$ (les deux sommets de degré $3$), ce qui est pair et conforme à la conséquence. Le degré maximal $3$ ne dépasse pas $6-1=5$.

> **Conclusion.** Ce graphe possède $\boxed{7}$ arêtes.`,
    r`**Étape 1 — Appliquer la conséquence de parité.**
La somme des degrés d'un graphe vaut $2|E|$, donc elle est toujours paire. La somme des degrés des sommets de degré pair est paire ; il reste que la somme des degrés des sommets de degré impair est paire, ce qui impose que le nombre de sommets de degré impair soit pair.

**Étape 2 — Répondre à la question posée.**
Le nombre de sommets de degré impair est donc nécessairement un nombre pair. Il n'est pas déterminé par le nombre d'arêtes : avec $9$ arêtes, ce nombre pourrait être $0$, $2$, $4$, etc.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : le nombre de sommets de degré impair n'est pas lié au nombre d'arêtes de façon exacte. C est fausse puisqu'un nombre impair contredirait la conséquence. D est fausse car un graphe à $9$ arêtes peut avoir des sommets de degré impair, par exemple un chemin de $9$ arêtes possède deux sommets de degré $1$.

> **Conclusion.** La bonne réponse est la proposition B : « un nombre pair ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Il y a $5$ sommets de degré $2$ et $3$ sommets de degré $4$. La somme des degrés vaut donc $5\times 2+3\times 4=10+12=22$.

**Étape 2 — Diviser par deux.**
Le théorème de la somme des degrés donne $\sum \deg(v)=2|E|$, donc $|E|=22/2=11$. Le graphe possède $11$ arêtes.

**Étape 3 — Vérifier la parité.**
Tous les degrés sont pairs, donc le nombre de sommets de degré impair est $0$, ce qui est pair. Le degré maximal est $4$, bien inférieur à $8-1=7$, donc aucune obstruction simple n'apparaît.

> **Conclusion.** Ce graphe possède $\boxed{11}$ arêtes.`,
    r`**Étape 1 — Se souvenir de la démonstration du théorème.**
Chaque arête possède exactement deux extrémités. En additionnant les degrés de tous les sommets, chaque arête est donc comptée exactement deux fois : $\sum_{v\in S}\deg(v)=2|E|$.

**Étape 2 — Utiliser la parité.**
Le nombre $2|E|$ est le double d'un entier, il est donc pair. La somme des degrés de tous les sommets d'un graphe non orienté est ainsi toujours un nombre pair.

**Étape 3 — Répondre.**
Le mot qui complète la phrase est « pair » (ou « paire » au féminin).

> **Conclusion.** La réponse est « pair » : la somme des degrés d'un graphe est toujours un nombre pair.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est exactement la conséquence de parité du cours : la somme des degrés est $2|E|$, donc paire ; la somme des degrés des sommets de degré impair est donc paire, et le nombre de termes impairs d'une somme paire est nécessairement pair. A est vraie.

**Étape 2 — Vérifier la proposition B.**
La somme des degrés vaut $2|E|$. C'est le double du nombre d'arêtes, donc un nombre pair. B est vraie.

**Étape 3 — Éliminer C et D.**
C est fausse : dans le triangle $K_3$, chaque sommet est de degré $2$, qui est pair, et pourtant le graphe possède $3$ arêtes, nombre impair. D est fausse : le nombre de sommets de degré impair est toujours pair, il ne peut jamais être impair, quel que soit le nombre d'arêtes.

**Étape 4 — Conclure.**
Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le nombre de sommets de degré impair est pair. » et la proposition B : « La somme des degrés est un nombre pair. »`,
    r`**Étape 1 — Calculer le degré d'un sommet de $K_9$.**
Dans le graphe complet $K_9$, chaque sommet est relié à tous les autres sommets, qui sont au nombre de $8$. Chaque sommet est donc de degré $8$.

**Étape 2 — Compter les sommets de degré impair.**
Le degré $8$ est pair : aucun sommet n'est de degré impair. Le nombre de sommets de degré impair est donc $0$.

**Étape 3 — Vérifier la parité.**
La somme des degrés vaut $9\times 8=72=2\times 36$, le graphe $K_9$ possède $36$ arêtes, et $0$ est bien un nombre pair, conforme à la conséquence.

> **Conclusion.** Dans $K_9$, le nombre de sommets de degré impair est $\boxed{0}$.`,
    r`**Étape 1 — Écrire la condition de parité.**
La somme des degrés vaut $1+1+3d=2+3d$. Comme elle doit être paire, $3d$ doit être pair, donc $d$ est pair. De plus, dans un graphe simple à $5$ sommets, $d\le 4$.

**Étape 2 — Tester les valeurs paires possibles.**
Pour $d=2$, la somme des degrés vaut $2+6=8$, soit $4$ arêtes. C'est réalisable : on relie les deux sommets de degré $1$ entre eux, et on forme un triangle avec les trois autres sommets, chacun de degré $2$. Pour $d=4$, chacun des trois sommets devrait être relié aux quatre autres, en particulier aux deux sommets de degré $1$ : ces derniers auraient alors au moins trois voisins, contradiction.

**Étape 3 — Éliminer les autres propositions.**
Pour $d=1$ et $d=3$, la somme $2+3d$ vaut respectivement $5$ et $11$, impaire, donc impossible. Seule la valeur $d=2$, proposée en D, convient.

> **Conclusion.** La bonne réponse est la proposition D : « $d=2$ ».`,
    r`**Étape 1 — Somme des degrés.**
Tous les $n$ sommets sont de degré $3$. La somme des degrés vaut donc $n\times 3=3n$.

**Étape 2 — Exprimer le nombre d'arêtes.**
Par le théorème de la somme des degrés, $2|E|=3n$, donc $|E|=\frac{3n}{2}$. On remarque que $n$ doit être pair pour que ce nombre soit entier, ce qui correspond aussi au fait que le nombre de sommets de degré impair est $n$, lequel doit être pair.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, le graphe complet $K_4$ a tous ses sommets de degré $3$ et possède $6$ arêtes ; la formule donne $\frac{3\times 4}{2}=6$. L'expression $\frac{3n}{2}$ est cohérente.

> **Conclusion.** Le nombre d'arêtes est $\boxed{3n/2}$.`,
    r`**Étape 1 — Traduire l'énoncé en degrés.**
On modélise la soirée par un graphe simple dont les sommets sont les invités et les arêtes les poignées de main. Chaque invité serre la main de $3$ personnes, donc chaque sommet est de degré $3$.

**Étape 2 — Somme des degrés et nombre d'arêtes.**
Le nombre total de poignées de main est le nombre d'arêtes : $|E|=24$. La somme des degrés vaut donc $2|E|=48$.

**Étape 3 — Calculer le nombre d'invités.**
Si $n$ est le nombre d'invités, la somme des degrés vaut aussi $3n$. Ainsi $3n=48$, d'où $n=16$. Le nombre de sommets de degré impair est $16$, qui est pair, ce qui est cohérent.

> **Conclusion.** Il y avait $\boxed{16}$ invités présents.`,
    r`**Étape 1 — Rappeler les deux obstructions.**
Pour qu'une suite soit la suite des degrés d'un graphe simple à $n$ sommets, il faut déjà que chaque terme soit un entier entre $0$ et $n-1$ et que le nombre de termes impairs soit pair. Ces conditions ne suffisent pas toujours.

**Étape 2 — Étudier la suite A $(3,3,1,1)$.**
Les deux sommets de degré $3$ seraient reliés à chacun des trois autres sommets, car un sommet de degré $3$ dans un graphe à $4$ sommets est relié à tous les autres. Les deux sommets de degré $1$ seraient donc tous deux reliés à ces deux sommets de degré $3$, donc auraient un degré au moins égal à $2$, contradiction. A est irréalisable.

**Étape 3 — Étudier B, C et D.**
B : $(2,2,2,2)$ est réalisable par le cycle $C_4$. C : $(1,1,1)$ est impossible car la somme $3$ est impaire. D : $(4,3,2,1)$ est impossible car un graphe simple à $4$ sommets a des degrés au plus égaux à $3$. Les suites A, C et D ne sont donc pas réalisables.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(3,3,1,1)$ », la proposition C : « $(1,1,1)$ » et la proposition D : « $(4,3,2,1)$ ».`,
    r`**Étape 1 — Calculer la contribution des cinq sommets connus.**
Cinq sommets sont de degré $3$, leur somme des degrés vaut $5\times 3=15$. Notons $d$ le degré du sixième sommet. La somme totale des degrés vaut alors $15+d$.

**Étape 2 — Utiliser la parité de la somme totale.**
La somme totale des degrés est $2|E|$, donc paire. Comme $15$ est impair, $d$ doit être impair pour que $15+d$ soit pair. Les valeurs possibles de $d$ dans un graphe simple à $6$ sommets sont $0,1,2,3,4,5$ ; parmi elles, les valeurs impaires sont $1$, $3$ et $5$.

**Étape 3 — Éliminer les autres propositions.**
Le sixième sommet a donc un degré impair, ce qui correspond à la proposition C. A est fausse car $d$ peut valoir $1$ ou $5$. B est fausse car un degré pair rendrait la somme impaire, impossible. D est fausse car $d=0$ est pair et ne peut convenir.

> **Conclusion.** La bonne réponse est la proposition C : « il est nécessairement de degré impair ».`,
    r`**Étape 1 — Établir une équation.**
Notons $x$ le nombre de sommets de degré $6$. Les $12-x$ autres sommets sont de degré $4$. La somme des degrés vaut $6x+4(12-x)=6x+48-4x=2x+48$.

**Étape 2 — Relier au nombre d'arêtes.**
Le graphe possède $30$ arêtes, donc la somme des degrés vaut $2\times 30=60$. On résout $2x+48=60$, soit $2x=12$, d'où $x=6$. Il y a donc $6$ sommets de degré $6$ et $6$ sommets de degré $4$.

**Étape 3 — Vérifier.**
La somme des degrés vaut $6\times 6+6\times 4=36+24=60$, soit bien $30$ arêtes. Le nombre de sommets de degré impair est $0$, qui est pair, donc la condition de parité est respectée.

> **Conclusion.** Le graphe possède $\boxed{6}$ sommets de degré $6$.`,
    r`**Étape 1 — Modéliser la situation.**
Chaque personne est un sommet, chaque poignée de main une arête. Il y a $n$ sommets : $n-1$ personnes serrent la main de $3$ personnes, donc ces sommets sont de degré $3$, et une personne est de degré $2$.

**Étape 2 — Écrire la somme des degrés.**
La somme des degrés vaut $3(n-1)+2=3n-3+2=3n-1$. D'autre part, il y a $13$ poignées de main, donc $13$ arêtes et la somme des degrés vaut $2\times 13=26$.

**Étape 3 — Résoudre et vérifier.**
On obtient $3n-1=26$, soit $3n=27$, d'où $n=9$. Vérification : $8$ personnes de degré $3$ et une de degré $2$ donnent $24+2=26=2\times 13$, et le nombre de sommets de degré impair est $8$, qui est pair.

> **Conclusion.** Il y a $\boxed{9}$ personnes dans l'assemblée.`,
    r`**Étape 1 — Vérifier A.**
La conséquence de parité du théorème de la somme des degrés affirme que, dans tout graphe, le nombre de sommets de degré impair est pair. A est vraie.

**Étape 2 — Vérifier B.**
La somme des degrés vaudrait $3+3+2+1=9$, qui est impair. Or cette somme doit être égale à $2|E|$, toujours paire. Un tel graphe simple n'existe donc pas : B est fausse.

**Étape 3 — Vérifier C.**
Utilisons l'algorithme de Havel-Hakimi sur $(3,3,2,2,2)$. On relie un sommet de degré $3$ aux trois sommets suivants et on retranche $1$ : il reste $(2,1,1,2)$, soit $(2,2,1,1)$. On relie un sommet de degré $2$ aux deux suivants : il reste $(1,0,1)$, soit $(1,1,0)$. On relie les deux sommets de degré $1$ : il reste $(0,0)$. Toutes les étapes donnent des degrés positifs, la suite est donc réalisable. C est vraie.

**Étape 4 — Vérifier D.**
Si quatre sommets sont de degré $3$ et le cinquième de degré $d$, la somme des degrés vaut $12+d$, paire, donc $d$ est pair. De plus, si le graphe était le graphe complet $K_5$, chaque sommet serait de degré $4$, pas $3$. L'affirmation D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans tout graphe, le nombre de sommets de degré impair est pair. » et la proposition C : « La suite $(3,3,2,2,2)$ est réalisable par un graphe simple. »`,
    r`**Étape 1 — Additionner les degrés connus.**
Les $4$ sommets de degré $5$ contribuent pour $4\times 5=20$. Les $n-4$ autres sommets sont de degré $2$, ils contribuent pour $2(n-4)=2n-8$. La somme totale des degrés vaut donc $20+2n-8=2n+12$.

**Étape 2 — Diviser par deux.**
Par le théorème de la somme des degrés, $2|E|=2n+12$, donc $|E|=\frac{2n+12}{2}=n+6$.

**Étape 3 — Vérifier la cohérence.**
Le nombre de sommets de degré impair est $4$ (les quatre sommets de degré $5$), qui est pair, quelle que soit la valeur de $n$. Pour $n=6$, la formule donne $12$ arêtes et la somme des degrés $4\times 5+2\times 2=24=2\times 12$, ce qui est cohérent.

> **Conclusion.** Le nombre d'arêtes est $\boxed{n+6}$.`,
    r`**Étape 1 — Traduire l'hypothèse sur les degrés.**
Tous les sommets ont un degré égal à $3$ ou à $5$ : ces deux nombres sont impairs. Si le graphe existait, ses $11$ sommets seraient donc tous de degré impair. Le nombre de sommets de degré impair vaudrait alors $11$.

**Étape 2 — Utiliser la conséquence de parité.**
Or, dans tout graphe non orienté, le nombre de sommets de degré impair est pair. Le nombre $11$ est impair, ce qui est contradictoire. On peut aussi vérifier par la somme des degrés : si $a$ sommets sont de degré $3$ et $11-a$ sommets de degré $5$, la somme vaut $3a+5(11-a)=55-2a$, qui est toujours impaire, alors qu'elle devrait être égale à $2|E|$, paire.

**Étape 3 — Conclure.**
Aucun graphe simple à $11$ sommets dont tous les degrés valent $3$ ou $5$ ne peut exister.

> **Conclusion.** La réponse est « non » : un tel graphe est impossible car il aurait $11$ sommets de degré impair, un nombre impair.`,
  ],
  "exp-graphes-markov-p1-s4": [
    r`**Étape 1 — Relire la définition de la longueur.**
Une chaîne de longueur $k$ entre deux sommets $u$ et $v$ est une suite de sommets $v_0,v_1,\ldots,v_k$ avec $v_0=u$, $v_k=v$, et pour chaque $t$ compris entre $1$ et $k$, les sommets $v_{t-1}$ et $v_t$ sont reliés par une arête. La longueur de la chaîne est le nombre d'arêtes $k$.

**Étape 2 — Appliquer à $k=5$.**
Une chaîne de longueur $5$ comporte donc $5$ arêtes. Elle fait intervenir $6$ sommets $v_0,\ldots,v_5$, éventuellement répétés. La proposition B est correcte.

**Étape 3 — Éliminer les distracteurs.**
A propose $4$ arêtes, ce qui correspondrait aux $5$ sommets $v_0,\ldots,v_4$ et non aux $5$ arêtes. C propose $6$ arêtes, en confondant le nombre de sommets et la longueur. D propose $10$, qui correspondrait à deux fois la longueur.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ arêtes ».`,
    r`**Étape 1 — Repérer le chemin.**
Le graphe est le chemin $P_6$ : les sommets $1$ et $2$ sont reliés, puis $2$ et $3$, puis $3$ et $4$, puis $4$ et $5$, puis $5$ et $6$. Il y a donc une chaîne $1,2,3,4,5,6$ de longueur $5$ entre $1$ et $6$.

**Étape 2 — Montrer que l'on ne peut pas faire mieux.**
Dans $P_6$, le sommet $1$ n'a qu'un seul voisin, $2$ ; pour aller vers $6$, toute chaîne doit donc traverser successivement les sommets $2,3,4,5$ avant d'atteindre $6$. L'unique chaîne simple de $1$ à $6$ est $1,2,3,4,5,6$, de longueur $5$. Les sommets sont numérotés de $1$ à $6$, et $1$ et $6$ sont aux extrémités.

**Étape 3 — Conclure.**
La distance minimale vaut $6-1=5$.

> **Conclusion.** La distance entre les sommets $1$ et $6$ est $\boxed{5}$.`,
    r`**Étape 1 — Relire la définition du cycle.**
Une chaîne de longueur $k$ est une suite de sommets $v_0,v_1,\ldots,v_k$ où chaque paire de sommets consécutifs est reliée par une arête. Elle est fermée si $v_0=v_k$. Elle est simple si les sommets $v_0,v_1,\ldots,v_k$ sont deux à deux distincts, ce qui impose déjà $v_0\ne v_k$ ; pour une chaîne fermée, on admet que seuls le premier et le dernier sommet coïncident.

**Étape 2 — Identifier le vocabulaire.**
Une chaîne fermée simple s'appelle un cycle. Dans un graphe simple, un cycle a une longueur au moins égale à $3$.

**Étape 3 — Répondre.**
Le mot attendu est « cycle ».

> **Conclusion.** La réponse est « cycle » : une chaîne fermée simple s'appelle un cycle.`,
    r`**Étape 1 — Comprendre la position des sommets.**
Dans le cycle $C_8$, les $8$ sommets sont disposés en cercle, chacun relié au précédent et au suivant. Deux sommets séparés par $4$ arêtes sur le cercle sont diamétralement opposés : il y a deux chaînes le long du cycle, chacune formée de $4$ arêtes.

**Étape 2 — Déterminer la distance.**
La distance $d(u,v)$ est la longueur minimale d'une chaîne allant de $u$ à $v$. Les deux chaînes le long du cercle ont toutes deux la longueur $4$, et toute autre chaîne sur le cycle ferait le tour complet ou emprunterait des détours, donc serait plus longue. Ainsi $d(u,v)=4$.

**Étape 3 — Éliminer les distracteurs.**
A propose $3$, longueur trop courte pour atteindre le sommet opposé. B propose $8$, la longueur du tour complet du cycle. D propose $7$, longueur d'un tour presque complet. Seule C donne $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Rappeler ce qu'est une chaîne simple.**
Une chaîne de longueur $k$ entre deux sommets est une suite $v_0,v_1,\ldots,v_k$ telle que deux sommets consécutifs soient reliés par une arête. Elle est simple lorsque les sommets $v_0,\ldots,v_k$ sont deux à deux distincts, c'est-à-dire qu'aucun sommet n'est répété.

**Étape 2 — Examiner chaque suite.**
A : la suite $1,2,3,2$ répète le sommet $2$ ; elle n'est pas simple. B : la suite $1,2,3,4$ comporte quatre sommets distincts, elle est simple. C : la suite $1,2,1,3$ répète le sommet $1$, elle n'est pas simple. D : la suite $1,2$ comporte deux sommets distincts, elle est simple (chaîne de longueur $1$).

**Étape 3 — Conclure.**
Les chaînes simples sont décrites par B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $1,2,3,4$ » et la proposition D : « $1,2$ ».`,
    r`**Étape 1 — Se placer dans le graphe complet.**
Dans le graphe complet $K_7$, deux sommets distincts $u$ et $v$ sont reliés par une arête, car une arête relie chaque paire de sommets distincts. Il existe donc une chaîne de longueur $1$ entre $u$ et $v$.

**Étape 2 — Utiliser la minimalité.**
La distance $d(u,v)$ est la longueur minimale d'une chaîne entre $u$ et $v$. Comme $u\ne v$, aucune chaîne de longueur $0$ ne relie $u$ à $v$ : la longueur minimale est donc exactement $1$.

**Étape 3 — Vérifier.**
Toutes les paires de sommets distincts sont symétriques dans $K_7$, la distance vaut donc $1$ pour toute paire distincte.

> **Conclusion.** Dans $K_7$, la distance entre deux sommets distincts est $\boxed{1}$.`,
    r`**Étape 1 — Compter les arêtes.**
Par définition, la longueur d'une chaîne est le nombre d'arêtes qui la constituent. Une chaîne de longueur $4$ comporte donc $4$ arêtes.

**Étape 2 — Compter les sommets.**
Une chaîne de longueur $4$ s'écrit $v_0,v_1,v_2,v_3,v_4$ : elle comporte $5$ sommets, éventuellement répétés. Le nombre de sommets dépasse donc d'une unité le nombre d'arêtes.

**Étape 3 — Éliminer les autres propositions.**
B propose $4$ arêtes et $4$ sommets, oubliant le sommet de départ. C et D proposent $5$ arêtes, ce qui correspondrait à une chaîne de longueur $5$ et non $4$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ arêtes et $5$ sommets ».`,
    r`**Étape 1 — Revenir à la définition de la distance.**
La distance $d(u,v)$ est la longueur minimale d'une chaîne allant de $u$ à $v$. En particulier, pour $u=v$, la suite réduite au seul sommet $u$ est une chaîne de longueur $0$ entre $u$ et $u$.

**Étape 2 — Montrer que c'est le minimum.**
Les longueurs de chaînes sont des entiers positifs ou nuls. Puisque la longueur $0$ est atteinte par la chaîne réduite à $u$, aucune longueur plus petite n'est possible. Ainsi $d(u,u)=0$.

**Étape 3 — Répondre.**
La distance d'un sommet à lui-même vaut $0$.

> **Conclusion.** La réponse est « $0$ » : pour tout sommet $u$, on a $d(u,u)=0$.`,
    r`**Étape 1 — Vérifier A.**
Une chaîne de longueur $k$ s'écrit $v_0,v_1,\ldots,v_k$. Elle comporte donc $k+1$ sommets, indices de $0$ à $k$. Ces sommets peuvent être répétés si la chaîne n'est pas simple. A est vraie.

**Étape 2 — Vérifier B et C.**
B est fausse : par définition, la distance $d(u,v)$ est la longueur minimale d'une chaîne allant de $u$ à $v$, et non la longueur maximale. C est vraie : si une chaîne $u=v_0,v_1,\ldots,v_k=v$ relie $u$ à $v$, alors la suite lue en sens inverse $v=v_k,\ldots,v_1,v_0=u$ est une chaîne de même longueur reliant $v$ à $u$, car les arêtes d'un graphe non orienté ne sont pas dirigées.

**Étape 3 — Vérifier D.**
D est fausse : une chaîne de longueur $0$ a pour suite un unique sommet $v_0$ égal à la fois au départ et à l'arrivée, elle ne peut donc pas relier deux sommets distincts.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une chaîne de longueur $k$ entre $u$ et $v$ comporte $k+1$ sommets, éventuellement répétés. » et la proposition C : « Si $u$ et $v$ sont connectés, alors $v$ et $u$ sont connectés. »`,
    r`**Étape 1 — Identifier les deux directions.**
Dans le cycle $C_{10}$, les sommets $1$ et $4$ sont séparés par $3$ arêtes dans un sens : la chaîne $1,2,3,4$ est de longueur $3$. Dans l'autre sens, on passe par $10,9,8,7,6,5,4$, soit $7$ arêtes.

**Étape 2 — Prendre la longueur minimale.**
La distance est la plus petite longueur d'une chaîne entre $1$ et $4$. On compare $3$ et $7$ : le minimum est $3$. Toute autre chaîne sur le cycle ferait un tour supplémentaire et serait plus longue.

**Étape 3 — Vérifier.**
On a bien $3+7=10$, la longueur totale du cycle. La distance est donc $3$.

> **Conclusion.** La distance entre les sommets $1$ et $4$ de $C_{10}$ est $\boxed{3}$.`,
    r`**Étape 1 — Décrire les chaînes dans un cycle.**
Dans le cycle $C_9$, entre deux sommets $u$ et $v$, il y a deux chaînes le long du cercle. Si elles ont pour longueurs $a$ et $b$ avec $a+b=9$, la distance vaut $d(u,v)=\min(a,b)$.

**Étape 2 — Majorer la distance.**
Comme $a+b=9$, l'un au moins des deux nombres $a$ et $b$ est inférieur ou égal à $4$ (car s'ils étaient tous deux supérieurs ou égaux à $5$, leur somme serait au moins $10$). Donc $d(u,v)\le 4$ pour tous sommets $u$ et $v$.

**Étape 3 — Atteindre la borne et éliminer les distracteurs.**
Pour $u$ et $v$ séparés par $4$ arêtes sur le cercle, les deux chaînes ont pour longueurs $4$ et $5$, donc la distance vaut $4$. La valeur $5$ n'est jamais une distance minimale ici, $3$ n'est pas le maximum, et $9$ est la longueur du tour complet. La réponse est $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Se repérer dans le chemin.**
Le chemin $P_{12}$ a pour arêtes $\{1,2\},\{2,3\},\ldots,\{11,12\}$. Entre les sommets $3$ et $10$, on peut suivre la chaîne $3,4,5,6,7,8,9,10$, qui comporte les arêtes de $3$ à $4$ jusqu'à $9$ à $10$.

**Étape 2 — Compter la longueur.**
Le nombre d'arêtes parcourues vaut $10-3=7$. Comme le graphe est un simple chemin sans raccourci, toute chaîne allant de $3$ à $10$ doit traverser successivement les sommets intermédiaires ; c'est donc l'unique chaîne simple et sa longueur est minimale.

**Étape 3 — Vérifier.**
On compte les sommets de la chaîne : $3,4,5,6,7,8,9,10$, soit $8$ sommets et donc $7$ arêtes, ce qui confirme la distance.

> **Conclusion.** La distance entre les sommets $3$ et $10$ est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier A.**
Dans le cycle $C_n$, chaque sommet est relié à son prédécesseur et à son successeur sur le cercle. Ces deux voisins sont distincts puisque $n\ge 3$. Chaque sommet est donc de degré $2$ : A est vraie.

**Étape 2 — Vérifier B et C.**
B est fausse dès que $n\ge 4$ : deux sommets non voisins sur le cercle ne sont pas reliés par une arête, leur distance est au moins $2$. Pour $n=3$, le cycle est $K_3$ et tous les sommets sont effectivement à distance $1$, mais l'affirmation prétend que c'est vrai pour tout $n\ge 3$, ce qui est faux. C est vraie : le cycle $C_n$ est formé de $n$ sommets reliés en boucle par exactement $n$ arêtes.

**Étape 3 — Vérifier D.**
D est fausse : une chaîne fermée simple de longueur $2$ aurait la forme $u,v,u$ avec $u\ne v$, ce qui utiliserait deux fois la même arête $\{u,v\}$ ; de plus un cycle dans un graphe simple a une longueur au moins égale à $3$. Les seules propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque sommet de $C_n$ est de degré $2$. » et la proposition C : « Le cycle $C_n$ possède exactement $n$ arêtes. »`,
    r`**Étape 1 — Situer $u$ et $v$ sur le cycle.**
Dans le cycle $C_{12}$, il y a deux chaînes le long du cercle entre $u$ et $v$. Si l'une a pour longueur $5$, l'autre a pour longueur $12-5=7$. La distance $d(u,v)=5$ signifie que la plus courte des deux mesure $5$, ce qui est bien le cas puisque $5<7$.

**Étape 2 — Chercher toutes les chaînes de longueur 5.**
Une chaîne de longueur $5$ entre $u$ et $v$ doit parcourir $5$ arêtes. Le long du cercle, la chaîne courte $u\to\cdots\to v$ en utilise $5$. L'autre direction en utilise $7$, elle ne convient pas. Peut-on faire des détours ? Sur un cycle, sortir de l'unique trajet reviendrait à faire demi-tour et à répéter une arête, ce qui allongerait la chaîne sans changer les extrémités ; une chaîne de longueur exactement $5$ ne peut donc pas inclure de détour.

**Étape 3 — Conclure et éliminer les distracteurs.**
Il existe une seule chaîne de longueur $5$ entre $u$ et $v$. Les valeurs $2$, $5$ et $12$ ne correspondent pas à un nombre de chaînes : $2$ serait le nombre de chaînes si $u$ et $v$ étaient opposés dans un cycle pair, $5$ est la longueur, $12$ est le nombre de sommets.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Repérer les deux chemins sur le cycle.**
Dans $C_{15}$, les sommets $1$ et $10$ sont séparés par $10-1=9$ arêtes dans un sens, le long de la chaîne $1,2,\ldots,10$. Dans l'autre sens, en passant par $15,14,\ldots,10$, on compte $15-9=6$ arêtes.

**Étape 2 — Prendre le minimum.**
La distance est la plus petite des deux longueurs : $d(1,10)=\min(9,6)=6$. La chaîne la plus courte est $1,15,14,13,12,11,10$, de longueur $6$.

**Étape 3 — Vérifier.**
On a bien $9+6=15$, la longueur du cycle, et $6\le 9$, donc $6$ est la distance minimale.

> **Conclusion.** La distance entre les sommets $1$ et $10$ de $C_{15}$ est $\boxed{6}$.`,
    r`**Étape 1 — Répartir les sommets par distance.**
Dans le cycle $C_{18}$, fixons un sommet $u$. Pour $k$ compris entre $1$ et $8$, il y a exactement $2$ sommets à distance $k$ de $u$ : l'un en avançant de $k$ pas dans un sens, l'autre dans l'autre sens. Le sommet diamétralement opposé, atteint en $9$ pas dans les deux sens, est unique et vérifie $d(u,v)=9$. Enfin $d(u,u)=0$.

**Étape 2 — Calculer la somme.**
La somme cherchée vaut
$$0+2(1+2+\cdots+8)+9.$$
Or $1+2+\cdots+8=\frac{8\times 9}{2}=36$. Donc la somme vaut $2\times 36+9=72+9=81$.

**Étape 3 — Vérifier.**
On a bien compté $1+2\times 8+1=18$ sommets, soit tous les sommets du cycle, et la distance maximale est $9$, comme attendu pour $C_{18}$.

> **Conclusion.** La somme des distances est $\boxed{81}$.`,
    r`**Étape 1 — Analyser les deux directions.**
Dans le cycle $C_{2m}$, fixons un sommet $u$. Pour $1\le k<m$, il y a deux sommets à distance $k$ de $u$, un dans chaque sens. Pour $k=m$, en avançant de $m$ pas dans un sens on atteint un sommet $v$, et en avançant de $m$ pas dans l'autre sens on parcourt les $2m$ arêtes du cycle moins $m$, soit encore $m$ arêtes, et on arrive au même sommet $v$.

**Étape 2 — Conclure sur le nombre de sommets.**
Les deux chemins de longueur $m$ aboutissent au même sommet, diamétralement opposé à $u$. Il y a donc exactement un sommet $v$ tel que $d(u,v)=m$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B, $2$, décrit ce qui se passe pour $k<m$ mais pas pour $k=m$. La proposition C, $m$, est la valeur de la distance et non le nombre de sommets. La proposition D, $2m$, est le nombre total de sommets du cycle. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $u$ et $v$ sont connectés, une chaîne de $u$ à $v$ lue en sens inverse est une chaîne de $v$ à $u$ de même longueur, donc les longueurs minimales coïncident : $d(u,v)=d(v,u)$. A est vraie. B : la chaîne réduite à $u$ donne $d(u,u)=0$. Réciproquement, une chaîne de longueur $0$ ne comporte qu'un seul sommet, son départ : si $d(u,v)=0$, c'est que $u=v$. B est vraie.

**Étape 2 — Éliminer C.**
Par définition, $d(u,v)$ est la longueur minimale d'une chaîne reliant $u$ à $v$. Elle est donc toujours supérieure ou égale à la longueur de n'importe quelle chaîne reliant $u$ à $v$, et ne peut pas être strictement inférieure. C est fausse.

**Étape 3 — Éliminer D.**
Si $d(u,v)=2$, il existe une chaîne $u,w,v$ de longueur $2$ avec $w\ne u$ et $w\ne v$. En particulier, il n'existe pas de chaîne de longueur $1$ entre $u$ et $v$, donc $u$ et $v$ ne sont pas reliés par une arête. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous sommets connectés $u$ et $v$, on a $d(u,v)=d(v,u)$. » et la proposition B : « On a $d(u,v)=0$ si et seulement si $u=v$. »`,
    r`**Étape 1 — Exploiter le cycle donné.**
Le cycle $a-b-c-d-a$ signifie que les arêtes $\{a,b\}$, $\{b,c\}$, $\{c,d\}$ et $\{d,a\}$ sont présentes dans le graphe. En particulier, les sommets $a$ et $d$ sont reliés directement par l'arête $\{d,a\}$.

**Étape 2 — Déterminer la distance.**
Comme $\{a,d\}$ est une arête, il existe une chaîne $a,d$ de longueur $1$ entre $a$ et $d$. Les sommets $a$ et $d$ étant distincts (ce sont quatre sommets distincts), la distance ne peut pas être $0$. La longueur minimale est donc $d(a,d)=1$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B, $2$, correspondrait au chemin $a-b-c$ ou $a-c$ si l'on suivait le cycle sans remarquer l'arête de fermeture $d-a$. Les propositions C et D surestiment la longueur. La valeur correcte est $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Identifier le sommet opposé.**
Dans le cycle $C_{100}$, pour chaque sommet $u$, il existe un unique sommet $v$ à distance $50$ : c'est le sommet diamétralement opposé, atteint en faisant $50$ pas dans un sens ou dans l'autre (les deux chemins ont la même longueur $50$). Pour tout autre sommet, la distance est différente de $50$.

**Étape 2 — Compter les paires non ordonnées.**
Il y a $100$ choix pour $u$, donc $100$ couples ordonnés $(u,v)$ avec $d(u,v)=50$. Mais chaque paire non ordonnée $\{u,v\}$ est comptée deux fois : une fois en partant de $u$, une fois en partant de $v$, puisque la relation est symétrique. Le nombre de paires non ordonnées vaut donc $100/2=50$.

**Étape 3 — Vérifier.**
Les paires sont $\{1,51\}$, $\{2,52\}$, ..., $\{50,100\}$, ce qui fait bien $50$ paires distinctes, et chaque sommet appartient à exactement une de ces paires.

> **Conclusion.** Le nombre de paires non ordonnées à distance $50$ est $\boxed{50}$.`,
  ],
  "exp-graphes-markov-p1-s5": [
    r`**Étape 1 — Relire la définition du cours.**
Un graphe non orienté $G=(S,E)$ est connexe si, pour tous sommets $u$ et $v$ de $S$, il existe une chaîne allant de $u$ à $v$. Autrement dit, on peut passer de n'importe quel sommet à n'importe quel autre en suivant des arêtes.

**Étape 2 — Identifier le mot attendu.**
La phrase de l'énoncé reprend mot pour mot cette définition. Le qualificatif qui convient est « connexe ».

**Étape 3 — Donner un exemple.**
Le graphe complet $K_3$, formé d'un triangle, est connexe : entre deux sommets distincts, une arête suffit, et entre un sommet et lui-même, la chaîne réduite à ce sommet convient. Le mot attendu est donc bien « connexe ».

> **Conclusion.** La réponse est « connexe » : un graphe est connexe si toute paire de sommets est reliée par une chaîne.`,
    r`**Étape 1 — Éliminer A et B.**
A : un graphe à $2$ sommets sans arête possède deux sommets isolés, donc deux composantes connexes distinctes : il n'est pas connexe. B : si un graphe possède un sommet isolé $u$, aucune chaîne ne relie $u$ à un autre sommet, il n'est donc pas connexe.

**Étape 2 — Vérifier C.**
Dans le graphe complet $K_5$, deux sommets distincts sont reliés par une arête, donc par une chaîne de longueur $1$. Pour aller d'un sommet à lui-même, on utilise la chaîne de longueur $0$. Ainsi $K_5$ est connexe.

**Étape 3 — Éliminer D.**
Un graphe connexe à $5$ sommets possède au moins $5-1=4$ arêtes. Un graphe à $5$ sommets et seulement $3$ arêtes ne peut donc pas être connexe. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Le graphe complet à $5$ sommets ».`,
    r`**Étape 1 — Identifier les composantes possibles.**
Un sommet isolé ne possède aucune arête : il ne peut donc être relié à aucun autre sommet. Dans le graphe considéré, les $4$ sommets sont deux à deux sans arête ; chacun constitue à lui seul une composante connexe réduite à un sommet.

**Étape 2 — Compter les composantes.**
Il y a donc une composante par sommet, soit $4$ composantes connexes. Le nombre total de sommets étant $4$ et le nombre d'arêtes $0$, on retrouve bien ce résultat.

**Étape 3 — Vérifier.**
Deux sommets distincts ne peuvent être dans la même composante puisqu'aucune chaîne ne les relie. Chaque sommet est sa propre composante, donc le nombre de composantes vaut exactement $4$.

> **Conclusion.** Le graphe possède $\boxed{4}$ composantes connexes.`,
    r`**Étape 1 — Examiner A.**
Le chemin $P_4$ est formé de $4$ sommets alignés reliés par $3$ arêtes consécutives. Entre deux sommets quelconques, on se déplace le long du chemin : $P_4$ est connexe.

**Étape 2 — Examiner B et D.**
Le cycle $C_5$ est un cercle de $5$ sommets reliés en boucle : en suivant le cercle dans un sens ou dans l'autre, on relie n'importe quelle paire de sommets. $C_5$ est connexe. L'étoile $K_{1,4}$ possède un centre relié à $4$ feuilles : deux feuilles sont reliées par la chaîne feuille-centre-feuille, et le centre est relié à chaque feuille. $K_{1,4}$ est connexe.

**Étape 3 — Examiner C.**
Le graphe formé de deux arêtes disjointes possède $4$ sommets répartis en deux paires. Une arête ne relie que les deux sommets de sa paire ; aucun chemin ne permet de passer d'une paire à l'autre. Il possède deux composantes connexes et n'est pas connexe. Les graphes connexes sont donc A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le chemin $P_4$ », la proposition B : « Le cycle $C_5$ » et la proposition D : « L'étoile $K_{1,4}$ ».`,
    r`**Étape 1 — Utiliser la borne du cours.**
Le cours indique que le nombre d'arêtes d'un graphe connexe à $n$ sommets est au moins $n-1$. Ici $n=7$, donc tout graphe connexe à $7$ sommets possède au moins $6$ arêtes.

**Étape 2 — Montrer que la borne est atteinte.**
Le chemin $P_7$, formé de $7$ sommets reliés en file par $6$ arêtes, est connexe : entre deux sommets, on suit le chemin. Il possède exactement $6$ arêtes. Le minimum est donc bien atteint.

**Étape 3 — Conclure.**
Un graphe connexe à $7$ sommets possède au moins $7-1=6$ arêtes.

> **Conclusion.** Le nombre minimal d'arêtes est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la borne inférieure sur le nombre d'arêtes.**
Un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes. Ici $n=6$, donc un graphe connexe à $6$ sommets posséderait au moins $5$ arêtes. Or $G$ n'en possède que $4$.

**Étape 2 — Conclure à la non-connexité.**
Puisque $4<5$, le graphe $G$ ne peut pas être connexe : la proposition A est fausse et la proposition B est vraie.

**Étape 3 — Éliminer C et D.**
Le nombre exact de composantes n'est pas déterminé par les seules données : avec $6$ sommets et $4$ arêtes, on peut avoir par exemple un triangle et une arête isolée, soit $2$ composantes, ou encore un chemin de $4$ sommets et deux sommets isolés, soit $3$ composantes. C et D, qui annoncent des valeurs exactes, sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $G$ n'est pas connexe. ».`,
    r`**Étape 1 — Regrouper les sommets par composante.**
Chaque composante connexe est un triangle $K_3$, qui possède exactement $3$ sommets. Les composantes sont disjointes : chaque sommet appartient à une et une seule composante, et deux composantes différentes ne partagent aucun sommet.

**Étape 2 — Diviser le nombre total de sommets.**
Le graphe possède $12$ sommets. Le nombre de composantes est donc $12/3=4$. Chacune contient $3$ sommets, et $4\times 3=12$.

**Étape 3 — Vérifier.**
Le graphe possède ainsi $4$ composantes, chacune formée d'un triangle de $3$ arêtes, soit $12$ arêtes au total. Il n'y a aucune arête entre les triangles, puisque les composantes sont distinctes.

> **Conclusion.** Le graphe possède $\boxed{4}$ composantes connexes.`,
    r`**Étape 1 — Rappeler le lien entre composantes et connexité.**
Par définition, les composantes connexes d'un graphe sont les parties maximales de sommets où l'on peut aller de l'un à l'autre par une chaîne. Un graphe $G$ est connexe si et seulement si son nombre de composantes connexes $c(G)$ vaut $1$ : tous les sommets $u$ et $v$ sont alors reliés par une chaîne, donc dans la même partie.

**Étape 2 — Appliquer l'hypothèse.**
L'énoncé indique que le graphe possède exactement une composante connexe. D'après l'équivalence précédente, le graphe est donc connexe.

**Étape 3 — Répondre.**
La réponse est « oui ».

> **Conclusion.** La réponse est « oui » : un graphe ayant exactement une composante connexe est connexe.`,
    r`**Étape 1 — Vérifier A.**
C'est la propriété du cours : un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes. On la retrouve en remarquant qu'il faut au moins $n-1$ arêtes pour relier $n$ sommets entre eux. A est vraie.

**Étape 2 — Vérifier B et C.**
B : si un graphe non connexe possède au moins deux composantes, ajouter une arête entre un sommet de l'une et un sommet de l'autre les fait fusionner ; répéter l'opération permet de le rendre connexe. B est vraie. C : c'est faux en général. Dans le cycle $C_4$, qui est connexe, on peut supprimer une arête : on obtient le chemin $P_4$, qui reste connexe. C est fausse.

**Étape 3 — Vérifier D.**
D est fausse : un graphe connexe possède exactement une composante connexe, et non au moins deux. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes. » et la proposition B : « Ajouter une arête à un graphe non connexe peut le rendre connexe. ».`,
    r`**Étape 1 — Analyser une suppression d'arête.**
Lorsqu'on supprime une arête $\{u,v\}$ d'un graphe connexe, il y a deux possibilités. Si l'arête appartenait à un cycle, on peut encore relier $u$ et $v$ en faisant le tour du cycle par l'autre chemin : le graphe reste connexe. Si l'arête n'appartenait à aucun cycle, le graphe peut se couper en deux composantes : il devient non connexe.

**Étape 2 — Donner des exemples.**
Prenons le cycle $C_8$ : il est connexe à $8$ sommets. Si on lui enlève une arête, on obtient le chemin $P_8$, qui reste connexe. Prenons maintenant un graphe formé de deux cycles reliés par une seule arête (un pont) : en supprimant cette arête, le graphe se sépare en deux composantes et devient non connexe.

**Étape 3 — Éliminer les distracteurs.**
A et B sont fausses car les deux cas sont possibles. D est absurde : un graphe à $8$ sommets initialement connexe possède au moins $7$ arêtes, il en reste au moins $6$ après suppression. La proposition C est donc la seule exacte.

> **Conclusion.** La bonne réponse est la proposition C : « peut être connexe ou non ».`,
    r`**Étape 1 — Raisonner composante par composante.**
Notons $s_1,s_2,s_3,s_4$ les nombres de sommets des $4$ composantes connexes. On a $s_1+s_2+s_3+s_4=10$, avec chaque $s_i\ge 1$. Une composante connexe à $s_i$ sommets possède au moins $s_i-1$ arêtes.

**Étape 2 — Additionner les bornes.**
Le nombre total d'arêtes vérifie donc
$$|E|\ge (s_1-1)+(s_2-1)+(s_3-1)+(s_4-1)=10-4=6.$$
Cette borne est atteinte lorsque chaque composante est un chemin (ou un arbre) sur ses $s_i$ sommets, par exemple avec des tailles $4,2,2,2$ et respectivement $3,1,1,1$ arêtes.

**Étape 3 — Conclure.**
Le nombre minimal d'arêtes est $10-4=6$.

> **Conclusion.** Le nombre minimal d'arêtes est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser le minorant du nombre de composantes.**
Partons de $7$ sommets isolés : le graphe possède alors $7$ composantes connexes. Ajouter une arête entre deux sommets peut au mieux faire diminuer le nombre de composantes de $1$ (en reliant deux composantes distinctes). Avec $5$ arêtes, le nombre de composantes est donc au moins $7-5=2$.

**Étape 2 — Montrer que $2$ est atteignable.**
Construisons un graphe à $7$ sommets et $5$ arêtes ayant exactement $2$ composantes : prenons un chemin de $4$ sommets ($3$ arêtes) et un chemin de $3$ sommets ($2$ arêtes). Les deux composantes sont disjointes et totalisent $3+2=5$ arêtes. Ce graphe n'est pas connexe et possède bien $2$ composantes.

**Étape 3 — Éliminer les distracteurs.**
La valeur $1$ est impossible car un graphe connexe à $7$ sommets exige au moins $6$ arêtes. Les valeurs $3$ et $5$ sont possibles mais ne sont pas minimales. Le minimum est donc $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Vérifier A.**
Si deux composantes connexes distinctes étaient reliées par une arête, alors tous les sommets de l'une seraient reliés à tous ceux de l'autre par une chaîne passant par cette arête ; elles formeraient une seule composante, ce qui contredit leur caractère distinct. A est vraie.

**Étape 2 — Vérifier B et C.**
B : les composantes connexes sont les parties maximales de sommets connectés deux à deux ; chaque sommet est connecté à lui-même par la chaîne de longueur $0$, donc appartient à une composante, et la maximalité rend cette composante unique. B est vraie. C : un sommet isolé, sans aucune arête, forme à lui seul une composante connexe. C est vraie.

**Étape 3 — Vérifier D.**
D est fausse : si deux composantes partageaient un sommet $u$, un sommet $x$ de l'une et un sommet $y$ de l'autre seraient reliés par la chaîne $x\to u\to y$, donc appartiendraient à la même composante, contradiction.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux composantes connexes distinctes n'ont aucune arête entre elles. », la proposition B : « Chaque sommet appartient à exactement une composante connexe. » et la proposition C : « Une composante connexe peut être réduite à un seul sommet isolé. ».`,
    r`**Étape 1 — Appliquer le minimum à chaque composante.**
Une composante connexe de $s$ sommets possède au moins $s-1$ arêtes, avec égalité pour un chemin (ou plus généralement un arbre). Ici les quatre composantes ont pour tailles $5$, $4$, $2$ et $1$. Leurs contributions minimales sont donc $5-1=4$, $4-1=3$, $2-1=1$ et $1-1=0$.

**Étape 2 — Additionner.**
Le nombre minimal total d'arêtes vaut $4+3+1+0=8$. Cette valeur est atteignable : on prend un chemin de $5$ sommets, un chemin de $4$ sommets, une arête reliant les $2$ sommets de la troisième composante, et le dernier sommet isolé.

**Étape 3 — Vérifier.**
La somme des tailles est $5+4+2+1=12$, et il n'y a aucune arête entre composantes. Le graphe possède bien $12$ sommets, $4$ composantes et $8$ arêtes, le minimum possible.

> **Conclusion.** Le nombre minimal d'arêtes est $\boxed{8}$.`,
    r`**Étape 1 — Analyser l'effet de l'arête ajoutée.**
Soient $C_1$ et $C_2$ les deux composantes distinctes contenant les extrémités $u$ et $v$ de la nouvelle arête. Tout sommet de $C_1$ peut désormais rejoindre tout sommet de $C_2$ par une chaîne passant par $u$, l'arête $\{u,v\}$, puis $v$. Les sommets de $C_1$ et $C_2$ forment donc une seule composante connexe.

**Étape 2 — Compter les composantes.**
Les deux composantes $C_1$ et $C_2$ sont remplacées par une seule ; les autres composantes ne changent pas, car la nouvelle arête ne les touche pas. Le nombre total de composantes diminue donc exactement de $1$, et non de $2$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : le nombre de composantes ne peut pas augmenter en ajoutant une arête. B est fausse : on perd une composante et non deux, puisqu'on passe de deux composantes à une seule. C est fausse : la fusion modifie bien le graphe. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « Les deux composantes fusionnent en une seule composante connexe. ».`,
    r`**Étape 1 — Utiliser la formule du cours pour un graphe complet.**
Un graphe complet $K_s$ à $s$ sommets possède une arête entre chaque paire de sommets distincts, soit $\binom{s}{2}=\frac{s(s-1)}{2}$ arêtes. Il n'y a aucune arête entre deux composantes distinctes, donc le nombre total d'arêtes est la somme des nombres d'arêtes de chaque composante.

**Étape 2 — Calculer pour chaque composante.**
Pour $K_7$ : $\frac{7\times 6}{2}=21$ arêtes. Pour $K_5$ : $\frac{5\times 4}{2}=10$ arêtes. Pour $K_3$ : $\frac{3\times 2}{2}=3$ arêtes. Le total vaut $21+10+3=34$.

**Étape 3 — Vérifier le nombre de sommets.**
On a bien $7+5+3=15$ sommets, et $34$ arêtes. Les trois composantes sont disjointes et chacune est connexe, le graphe possède donc exactement $3$ composantes.

> **Conclusion.** Ce graphe possède $\boxed{34}$ arêtes.`,
    r`**Étape 1 — Utiliser la liaison entre arêtes et composantes.**
Un graphe non connexe à $8$ sommets possède au moins $2$ composantes. Plus généralement, si $G$ a $n$ sommets, $m$ arêtes et $c$ composantes connexes, alors $m\ge n-c$, car chaque composante de $s_i$ sommets possède au moins $s_i-1$ arêtes et $\sum(s_i-1)=n-c$.

**Étape 2 — Encadrer $c$ inférieurement et supérieurement.**
Ici $n=8$ et $m=6$. La relation $6\ge 8-c$ donne $c\ge 2$, ce qui est cohérent avec le fait que le graphe n'est pas connexe. Pour majorer $c$, il faut concentrer un maximum d'arêtes sur un petit nombre de sommets : un graphe simple sur $3$ sommets a au plus $3$ arêtes, tandis que sur $4$ sommets on peut atteindre $6$ arêtes avec $K_4$. En prenant $K_4$ et $4$ sommets isolés, on obtient $5$ composantes avec $6$ arêtes. On ne peut pas dépasser $5$, car avec $6$ composantes il faudrait répartir $8$ sommets en $6$ groupes et le maximum d'arêtes serait alors bien inférieur à $6$.

**Étape 3 — Vérifier que toute valeur entre $2$ et $5$ est possible.**
Pour $2$ composantes : deux chemins, l'un de $4$ sommets ($3$ arêtes) et l'autre de $4$ sommets ($3$ arêtes). Pour $5$ : $K_4$ et $4$ sommets isolés. Les valeurs intermédiaires s'obtiennent en coupant une composante. L'encadrement est donc bien entre $2$ et $5$.

> **Conclusion.** La bonne réponse est la proposition A : « entre $2$ et $5$ ».`,
    r`**Étape 1 — Vérifier A.**
C'est la propriété du cours : un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes. A est vraie.

**Étape 2 — Éliminer B par un contre-exemple.**
Anticipons sur la suite. Prenons $n=5$ et un graphe formé d'un triangle sur $3$ sommets et d'une arête isolée sur les $2$ autres sommets. Il possède $3+1=4=n-1$ arêtes, mais il n'est pas connexe : il a deux composantes. B est donc fausse.

**Étape 3 — Vérifier C et D.**
C : sans aucune arête, chaque sommet est isolé et forme sa propre composante connexe ; il y a donc exactement $n$ composantes. C est vraie. D : par définition, un graphe non connexe n'a pas une seule composante ; comme tout graphe possède au moins une composante (ses sommets), il en possède au moins deux. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si le graphe est connexe, alors il possède au moins $n-1$ arêtes. », la proposition C : « Un graphe à $n$ sommets sans aucune arête possède $n$ composantes connexes. » et la proposition D : « Si le graphe n'est pas connexe, il possède au moins deux composantes connexes. ».`,
    r`**Étape 1 — Majorer les arêtes d'un graphe non connexe.**
Si un graphe à $10$ sommets n'est pas connexe, ses sommets se répartissent en au moins deux composantes de tailles $a$ et $10-a$, avec $1\le a\le 9$. Il n'y a aucune arête entre les composantes, donc le nombre d'arêtes est au plus $\binom{a}{2}+\binom{10-a}{2}$.

**Étape 2 — Montrer que le maximum est obtenu pour $a=9$.**
Cette quantité est maximale lorsqu'une composante est la plus grande possible et l'autre la plus petite possible, c'est-à-dire lorsqu'un sommet est isolé et que les $9$ autres sommets forment un graphe complet $K_9$. On obtient alors
$$\binom{9}{2}=\frac{9\times 8}{2}=36$$
arêtes. En effet, diminuer la grande composante pour en augmenter la petite fait perdre plus d'arêtes qu'on n'en gagne.

**Étape 3 — Vérifier.**
Le graphe formé de $K_9$ et d'un sommet isolé possède bien $10$ sommets, $36$ arêtes, et n'est pas connexe puisqu'il a deux composantes. Aucun graphe simple à $10$ sommets ne peut avoir plus d'arêtes que $K_{10}$, qui en a $45$, et imposer la non-connexité fait perdre au moins les $9$ arêtes reliant le sommet isolé aux autres.

> **Conclusion.** Le nombre maximal d'arêtes est $\boxed{36}$.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que le graphe $G$ ne soit pas connexe. Il possède alors au moins deux composantes connexes. Considérons une composante $C$ ayant le plus petit nombre de sommets, disons $s$. Comme les $6$ sommets se répartissent en au moins deux composantes, on a $s\le 3$ (sinon la somme des tailles dépasserait $6$).

**Étape 2 — Majorer le degré dans une petite composante.**
Un sommet de $C$ n'a de voisins que dans $C$, car aucune arête ne relie $C$ à une autre composante. Il y a $s-1$ autres sommets dans $C$, donc tout sommet de $C$ est de degré au plus $s-1\le 2$. Ceci contredit l'hypothèse selon laquelle chaque sommet est de degré au moins $3$.

**Étape 3 — Conclure.**
L'hypothèse « $G$ non connexe » est impossible : le graphe est donc nécessairement connexe.

> **Conclusion.** La réponse est « oui » : un graphe simple à $6$ sommets dont tous les sommets sont de degré au moins $3$ est nécessairement connexe.`,
  ],
  "exp-graphes-markov-p1-s6": [
    r`**Étape 1 — Rappeler la définition de la matrice d'adjacence.**
$M$ est la matrice carrée d'ordre $n$ indexée par les sommets de $G$. Pour $i\ne j$, le coefficient $(M)_{ij}$ vaut $1$ si $\{i,j\}$ est une arête de $G$, et $0$ sinon. Sur la diagonale, $(M)_{ii}=0$ car un graphe simple n'a pas de boucle.

**Étape 2 — Confronter les propositions à la définition.**
Pour $i\ne j$, $(M)_{ij}=1$ exactement quand $i$ et $j$ sont reliés par une arête, et $0$ dans le cas contraire : c'est la proposition B. Le degré du sommet $i$ est la somme de toute la ligne $i$, ce n'est pas un coefficient isolé (A faux). Un coefficient $(M)_{ij}$ peut valoir $0$ (C faux). Le nombre de chaînes de longueur $2$ de $i$ à $j$ est le coefficient $(M^2)_{ij}$, et non $(M)_{ij}$ (D faux).

**Étape 3 — Conclure.**
Seule la proposition B traduit la définition.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ si $\{i,j\}$ est une arête, et $0$ sinon. »`,
    r`**Étape 1 — Interpréter le coefficient $(M^2)_{1,3}$.**
Par la formule du produit matriciel,
$$(M^2)_{1,3}=\sum_{k=1}^{4}(M)_{1,k}(M)_{k,3}.$$
Chaque terme vaut $1$ lorsque $k$ est relié à la fois à $1$ et à $3$, et $0$ sinon. Le coefficient $(M^2)_{1,3}$ compte donc les chaînes de longueur $2$ allant de $1$ à $3$, c'est-à-dire les chaînes $1-k-3$.

**Étape 2 — Calculer.**
Les arêtes sont $\{1,2\}$, $\{2,3\}$ et $\{3,4\}$. Le seul voisin de $1$ est $2$, et les voisins de $3$ sont $2$ et $4$. Le seul sommet intermédiaire possible est donc $k=2$, et
$$(M^2)_{1,3}=(M)_{1,2}(M)_{2,3}=1\times 1=1.$$

**Étape 3 — Vérifier.**
La seule chaîne de longueur $2$ de $1$ à $3$ est $1-2-3$. Le coefficient $(M^2)_{1,3}$ vaut bien $1$.

> **Conclusion.** On a $(M^2)_{1,3}=\boxed{1}$.`,
    r`**Étape 1 — Écrire la définition des coefficients de $M$.**
La matrice d'adjacence $M$ d'un graphe simple vérifie $(M)_{ij}=1$ si $\{i,j\}$ est une arête, et $(M)_{ij}=0$ sinon. Le coefficient diagonal $(M)_{ii}$ correspond au couple $(i,i)$.

**Étape 2 — Utiliser l'absence de boucle.**
Une arête est une paire $\{u,v\}$ de deux sommets distincts. Une « arête » $\{i,i\}$ serait une boucle, interdite dans un graphe simple. Le coefficient $(M)_{ii}$ vaut donc $0$ pour tout sommet $i$.

**Étape 3 — Vérifier sur un exemple.**
Pour le triangle $K_3$, la matrice d'adjacence a des $0$ sur toute sa diagonale et des $1$ ailleurs. La diagonale de $M$ est nulle.

> **Conclusion.** Le coefficient diagonal vaut $(M)_{ii}=0$ : la réponse est $0$.`,
    r`**Étape 1 — Examiner la symétrie.**
Pour tous sommets $i$ et $j$, $\{i,j\}$ est une arête si et seulement si $\{j,i\}$ en est une. Donc $(M)_{ij}=(M)_{ji}$ : la matrice d'adjacence d'un graphe non orienté est symétrique. La proposition C, qui affirme $(M)_{ij}=-(M)_{ji}$, est fausse (elle ne conviendrait qu'à une matrice nulle).

**Étape 2 — Examiner les coefficients et la diagonale.**
Les coefficients de $M$ valent $0$ ou $1$ : $1$ quand la paire est une arête, $0$ sinon. Comme un graphe simple ne possède ni boucle ni arête multiple, la diagonale est nulle. La proposition B est fausse (elle décrit la matrice d'adjacence du graphe complet $K_n$), et la proposition D est fausse (elle décrit la matrice identité).

**Étape 3 — Conclure.**
Seule la proposition A rassemble les trois propriétés : symétrie, coefficients dans $\{0,1\}$, diagonale nulle.

> **Conclusion.** La bonne réponse est la proposition A : « $M$ est symétrique, à coefficients $0$ ou $1$, avec des $0$ sur la diagonale. »`,
    r`**Étape 1 — Rappeler la borne du cours.**
Le cours indique que le nombre d'arêtes d'un graphe connexe à $n$ sommets est au moins $n-1$. On peut le comprendre ainsi : en partant d'un sommet, chaque arête ajoutée permet de rattacher au plus un nouveau sommet à la partie déjà connectée ; pour réunir les $n$ sommets, il faut donc au moins $n-1$ arêtes.

**Étape 2 — Vérifier que la borne est atteinte.**
Le chemin $P_n$, formé de $n$ sommets alignés, est connexe et possède exactement $n-1$ arêtes. Le minimum est donc bien $n-1$ : la proposition C est correcte.

**Étape 3 — Éliminer les autres propositions.**
Pour $n=3$, le chemin $P_3$ possède $2$ arêtes : les valeurs $n=3$, $\frac{n(n-1)}{2}=3$ et $n+1=4$ ne sont donc pas des minima. La proposition B donne le nombre d'arêtes du graphe complet $K_n$, qui est un maximum et non un minimum.

> **Conclusion.** La bonne réponse est la proposition C : « $n-1$ arêtes. »`,
    r`**Étape 1 — Interpréter $(M^3)_{1,2}$.**
Le coefficient $(M^3)_{1,2}$ est le nombre de chaînes de longueur $3$ allant du sommet $1$ au sommet $2$, c'est-à-dire les suites $1-a-b-2$ où chaque couple consécutif est une arête du cycle $C_4$.

**Étape 2 — Calculer par les puissances de $M$.**
Dans $C_4$, les sommets $1$ et $3$ ont les mêmes deux voisins, $2$ et $4$. Ainsi $(M^2)_{1,1}=2$ (chaînes $1-2-1$ et $1-4-1$) et $(M^2)_{1,3}=2$ (chaînes $1-2-3$ et $1-4-3$), les autres coefficients de la ligne $1$ de $M^2$ étant nuls. Donc
$$(M^3)_{1,2}=(M^2)_{1,1}(M)_{1,2}+(M^2)_{1,3}(M)_{3,2}=2\times 1+2\times 1=4.$$

**Étape 3 — Vérifier en listant les chaînes.**
Les quatre chaînes de longueur $3$ de $1$ à $2$ sont $1-2-1-2$, $1-2-3-2$, $1-4-1-2$ et $1-4-3-2$. Il y en a bien $4$.

> **Conclusion.** On a $(M^3)_{1,2}=\boxed{4}$.`,
    r`**Étape 1 — Interpréter le coefficient.**
Le coefficient $(M^2)_{2,4}$ compte les chaînes de longueur $2$ allant de $2$ à $4$. Une telle chaîne s'écrit $2-k-4$, où $k$ est un sommet relié à la fois à $2$ et à $4$, c'est-à-dire un voisin commun de $2$ et de $4$.

**Étape 2 — Chercher les voisins communs.**
Les arêtes sont $\{1,2\}$, $\{1,3\}$, $\{1,4\}$, $\{2,3\}$, $\{3,4\}$ et $\{4,5\}$. Les voisins de $2$ sont $1$ et $3$. Les voisins de $4$ sont $1$, $3$ et $5$. Les voisins communs sont donc $1$ et $3$.

**Étape 3 — Conclure.**
Les deux chaînes de longueur $2$ de $2$ à $4$ sont $2-1-4$ et $2-3-4$. Ainsi $(M^2)_{2,4}=2$.

> **Conclusion.** On a $(M^2)_{2,4}=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la propriété du cours.**
Un graphe non orienté $G$ à $n$ sommets, de matrice d'adjacence $M$, est connexe si et seulement si, pour tout couple de sommets $(i,j)$, il existe un entier $k\le n-1$ tel que $(M^k)_{ij}>0$. La borne manquante est donc $n-1$.

**Étape 2 — Justifier cette borne.**
Si $i$ et $j$ sont connectés, il existe au moins une chaîne de $i$ à $j$. Parmi toutes ces chaînes, choisissons-en une de longueur minimale : elle est simple, car si un sommet s'y répétait, on pourrait supprimer le détour et obtenir une chaîne plus courte. Une chaîne simple utilise des sommets deux à deux distincts, donc au plus $n$ sommets, et sa longueur est au plus $n-1$.

**Étape 3 — Vérifier que la borne est optimale.**
Dans le chemin $P_n$, les deux extrémités sont à distance $n-1$ : il faut bien $k=n-1$ pour relier ces deux sommets. On ne peut donc pas remplacer $n-1$ par une borne plus petite.

> **Conclusion.** La borne manquante est $k\le n-1$, soit la réponse $n-1$.`,
    r`**Étape 1 — Développer $(M^2)_{ij}$.**
Par définition du produit matriciel, $(M^2)_{ij}=\sum_{k=1}^{n}(M)_{ik}(M)_{kj}$. Chaque terme vaut $1$ si $k$ est relié à la fois à $i$ et à $j$, et $0$ sinon. La somme compte donc les sommets $k$ reliés à la fois à $i$ et à $j$, c'est-à-dire les chaînes $i-k-j$ de longueur $2$.

**Étape 2 — Interpréter l'inégalité.**
$(M^2)_{ij}>0$ signifie que ce nombre de chaînes de longueur $2$ est non nul : il existe au moins un sommet $k$ donnant une chaîne $i-k-j$. C'est exactement la proposition A. Ce n'est pas « exactement $2$ » (B faux) : le coefficient peut valoir $1$, $2$, $3$, etc. Ce n'est pas non plus l'existence d'une arête (C faux), qui correspondrait à $(M)_{ij}=1$. Enfin, un seul voisin commun suffit à rendre $(M^2)_{ij}$ strictement positif (D faux).

**Étape 3 — Conclure.**
Seule la proposition A traduit correctement l'inégalité.

> **Conclusion.** La bonne réponse est la proposition A : « Il existe au moins une chaîne de longueur $2$ entre les sommets $i$ et $j$. »`,
    r`**Étape 1 — Énoncer les conditions sur une matrice d'adjacence.**
La matrice d'adjacence d'un graphe non orienté simple doit être symétrique (si $i$ est relié à $j$, alors $j$ est relié à $i$), ne contenir que des $0$ et des $1$, et avoir une diagonale nulle (pas de boucle).

**Étape 2 — Examiner les quatre matrices.**
A : la matrice $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est symétrique, à coefficients $0$ ou $1$, de diagonale nulle : c'est la matrice du graphe à deux sommets reliés par une arête. B : la matrice $3\times 3$ proposée a des $0$ sur la diagonale et des $1$ partout ailleurs : c'est la matrice du graphe complet $K_3$, un triangle. C : le coefficient diagonal $(1,1)$ vaut $1$, ce qui correspondrait à une boucle sur le premier sommet : interdit. D : $(M)_{12}=1$ mais $(M)_{21}=0$, la matrice n'est pas symétrique : les arêtes d'un graphe non orienté seraient orientées.

**Étape 3 — Conclure.**
Seules les matrices A et B conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ » et la proposition B : « $\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Lire la matrice d'adjacence.**
La matrice $M$ est symétrique, de diagonale nulle. Ses coefficients non nuls donnent les arêtes : $(M)_{12}=(M)_{21}=1$, $(M)_{13}=(M)_{31}=1$, $(M)_{23}=(M)_{32}=1$ et $(M)_{34}=(M)_{43}=1$. Le graphe est donc formé du triangle $1,2,3$ et de l'arête $\{3,4\}$.

**Étape 2 — Calculer la ligne 1 de $M^2$.**
Le coefficient $(M^2)_{1,k}$ compte les chaînes de longueur $2$ de $1$ à $k$. On trouve $(M^2)_{1,1}=2$ (chaînes $1-2-1$ et $1-3-1$), $(M^2)_{1,2}=1$ (chaîne $1-3-2$), $(M^2)_{1,3}=1$ (chaîne $1-2-3$) et $(M^2)_{1,4}=0$.

**Étape 3 — Calculer $(M^3)_{1,2}$.**
$$(M^3)_{1,2}=\sum_{k=1}^{4}(M^2)_{1,k}(M)_{k,2}=2\times 1+1\times 0+1\times 1+0\times 0=3.$$
On vérifie en listant les chaînes de longueur $3$ de $1$ à $2$ : $1-2-1-2$, $1-3-1-2$ et $1-2-3-2$.

> **Conclusion.** On a $(M^3)_{1,2}=\boxed{3}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Un graphe connexe à $n$ sommets, de matrice d'adjacence $M$, vérifie : pour tout couple $(i,j)$, il existe un entier $k\le n-1$ tel que $(M^k)_{ij}>0$. La borne est donc $k\le n-1$, ce qui correspond à la proposition D.

**Étape 2 — Justifier la borne.**
Si $i$ et $j$ sont connectés, il existe une chaîne de $i$ à $j$. En choisissant une chaîne de longueur minimale, on obtient une chaîne simple : aucun sommet n'y est répété, sinon on pourrait supprimer le détour. Une chaîne simple traverse au plus $n$ sommets et possède donc au plus $n-1$ arêtes, soit $k\le n-1$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : dans le chemin $P_n$, les extrémités sont à distance $n-1$, qui dépasse $n-2$. B et C sont fausses : la propriété affirme l'existence d'un $k$ assez petit, pas d'un $k$ supérieur à $n$ ou $n-1$. Par exemple, dans un graphe contenant l'arête $\{i,j\}$, on peut prendre $k=1$, qui peut être bien inférieur à $n-1$.

> **Conclusion.** La bonne réponse est la proposition D : « $k\le n-1$. »`,
    r`**Étape 1 — Vérifier la proposition A.**
Par récurrence sur $k$, le coefficient $(M^k)_{ij}$ est la somme, sur toutes les suites de sommets $i=v_0, v_1, \ldots, v_k=j$ dont chaque couple consécutif est une arête, du produit des $(M)_{v_{t-1},v_t}$, qui vaut $1$. Il compte donc exactement les chaînes de longueur $k$ allant de $i$ à $j$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Pour tous $i$ et $j$, $\{i,j\}$ est une arête si et seulement si $\{j,i\}$ en est une : $(M)_{ij}=(M)_{ji}$, la matrice $M$ est symétrique. La proposition B est vraie. Un graphe simple n'a pas de boucle, donc $(M)_{ii}=0$ pour tout $i$ : les coefficients diagonaux de $M$ sont nuls. La proposition D est vraie.

**Étape 3 — Vérifier la proposition C.**
$(M^k)_{ij}>0$ signifie seulement qu'il existe une chaîne de longueur $k$ entre $i$ et $j$, donc que la distance vérifie $d(i,j)\le k$. Elle peut être strictement plus petite : dans le triangle $K_3$, $(M^2)_{12}>0$ grâce à la chaîne $1-3-2$, pourtant $d(1,2)=1$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient $(M^k)_{ij}$ est le nombre de chaînes de longueur $k$ allant de $i$ à $j$. », la proposition B : « La matrice $M$ est symétrique. » et la proposition D : « Les coefficients de la diagonale de $M$ sont nuls. »`,
    r`**Étape 1 — Interpréter $(M^3)_{1,2}$.**
Le coefficient $(M^3)_{1,2}$ est le nombre de chaînes de longueur $3$ allant du sommet $1$ au sommet $2$ dans le cycle $C_5$.

**Étape 2 — Lister les chaînes selon le premier pas.**
Depuis $1$, le premier pas mène à $2$ ou à $5$. Si le premier pas est $1-2$, le deuxième pas mène à $1$ ou à $3$, puis le troisième pas à $2$ : on obtient $1-2-1-2$ et $1-2-3-2$. Si le premier pas est $1-5$, le deuxième mène à $1$ ou à $4$ : $1-5-1-2$ arrive en $2$, tandis que $1-5-4$ ne peut finir qu'en $5$ ou en $3$, pas en $2$. Il y a donc $3$ chaînes.

**Étape 3 — Vérifier par le calcul matriciel.**
La ligne $1$ de $M^2$ vaut $(2,0,1,1,0)$. Alors
$$(M^3)_{1,2}=2\times 1+0\times 0+1\times 1+1\times 0+0\times 0=3.$$

> **Conclusion.** On a $(M^3)_{1,2}=\boxed{3}$.`,
    r`**Étape 1 — Interpréter $(M^3)_{1,4}$.**
Le coefficient $(M^3)_{1,4}$ est le nombre de chaînes de longueur $3$ allant du sommet $1$ au sommet $4$ dans le cycle $C_6$.

**Étape 2 — Lister les chaînes.**
Dans $C_6$, le sommet $4$ est à distance $3$ de $1$ : il y a deux trajets de longueur $3$, à savoir $1-2-3-4$ dans un sens et $1-6-5-4$ dans l'autre. Aucune autre chaîne de longueur $3$ ne relie $1$ à $4$ : tout détour ferait revenir en arrière et ferait aboutir à un autre sommet.

**Étape 3 — Vérifier par le calcul matriciel.**
La ligne $1$ de $M^2$ vaut $(2,0,1,0,1,0)$. Donc
$$(M^3)_{1,4}=(M^2)_{1,3}(M)_{3,4}+(M^2)_{1,5}(M)_{5,4}=1\times 1+1\times 1=2.$$
Les deux chaînes trouvées sont bien $1-2-3-4$ et $1-6-5-4$.

> **Conclusion.** On a $(M^3)_{1,4}=\boxed{2}$.`,
    r`**Étape 1 — Interpréter $(M^2)_{ij}$.**
Le coefficient $(M^2)_{ij}$ compte les chaînes de longueur $2$ allant de $i$ à $j$. Une telle chaîne s'écrit $i-k-j$, où $k$ est un sommet distinct de $i$ et de $j$ relié à la fois à $i$ et à $j$.

**Étape 2 — Compter les sommets intermédiaires dans $K_n$.**
Dans le graphe complet $K_n$, toute paire de sommets distincts est reliée par une arête. Les sommets $k$ qui donnent une chaîne $i-k-j$ sont donc tous les sommets autres que $i$ et $j$ : il y en a $n-2$. Chacun d'eux fournit une chaîne de longueur $2$ distincte, donc
$$(M^2)_{ij}=n-2.$$

**Étape 3 — Vérifier sur de petites valeurs.**
Pour $n=3$, $K_3$ est un triangle : les sommets $i$ et $j$ ont un seul voisin commun, $(M^2)_{ij}=1=3-2$. Pour $n=4$, dans $K_4$, les sommets $i$ et $j$ ont deux voisins communs, $(M^2)_{ij}=2=4-2$. La formule est cohérente.

> **Conclusion.** Pour deux sommets distincts de $K_n$, on a $(M^2)_{ij}=\boxed{n-2}$.`,
    r`**Étape 1 — Calculer $M^2$.**
Dans le cycle $C_4$, chaque sommet a deux voisins. Pour un sommet $i$, $(M^2)_{ii}$ est le nombre de chaînes de longueur $2$ de $i$ à $i$, égal au degré de $i$, soit $2$. Pour deux sommets distincts, $(M^2)_{ij}$ est le nombre de voisins communs : deux sommets opposés ont les mêmes deux voisins ($(M^2)_{13}=(M^2)_{31}=2$), deux sommets adjacents n'ont aucun voisin commun. Ainsi
$$M^2=\begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer $(M^4)_{1,3}=(M^2\times M^2)_{1,3}$.**
$$(M^4)_{1,3}=\sum_{k=1}^{4}(M^2)_{1,k}(M^2)_{k,3}=2\times 2+0\times 0+2\times 2+0\times 0=8.$$

**Étape 3 — Interpréter.**
Une chaîne de longueur $4$ de $1$ à $3$ se coupe en deux chaînes de longueur $2$ : de $1$ à $k$ puis de $k$ à $3$. Pour $k=1$, on combine les $2$ chaînes de $1$ à $1$ avec les $2$ chaînes de $1$ à $3$, soit $4$ chaînes ; pour $k=3$, on en obtient $4$ autres. Le total est bien $8$.

> **Conclusion.** On a $(M^4)_{1,3}=\boxed{8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est la propriété du cours : si $G$ est connexe, pour tout couple $(i,j)$ il existe une chaîne de $i$ à $j$, donc une chaîne simple de longueur $k\le n-1$, et alors $(M^k)_{ij}>0$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
$(M^k)_{ij}>0$ signifie qu'il existe une chaîne de longueur $k$ de $i$ à $j$, donc seulement que $d(i,j)\le k$. L'égalité n'est pas garantie : dans le triangle $K_3$, $(M^2)_{12}>0$ car $1-3-2$ est une chaîne de longueur $2$, mais $d(1,2)=1$. La proposition B est fausse.

**Étape 3 — Vérifier la proposition C.**
Si $G$ n'est pas connexe, il possède au moins deux composantes. Choisissons $i$ et $j$ dans deux composantes différentes : aucune chaîne ne relie $i$ à $j$, donc pour tout $k\ge 1$, il n'existe aucune chaîne de longueur $k$ de $i$ à $j$ et $(M^k)_{ij}=0$. La proposition C est vraie.

**Étape 4 — Vérifier la proposition D.**
L'entier $k$ de la propriété dépend du couple $(i,j)$ : on ne peut pas imposer $k=n-1$ pour tous. Par exemple, dans le chemin $P_3$ à $3$ sommets ($n-1=2$), les sommets $1$ et $2$ sont reliés par une arête, mais n'ont aucun voisin commun : $(M^2)_{12}=0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $G$ est connexe, alors pour tout couple $(i,j)$ il existe un entier $k\le n-1$ tel que $(M^k)_{ij}>0$. » et la proposition C : « Si $G$ n'est pas connexe, il existe deux sommets $i$ et $j$ tels que $(M^k)_{ij}=0$ pour tout entier $k\ge 1$. »`,
    r`**Étape 1 — Regrouper les sommets par composante.**
Notons $C_1, C_2, \ldots, C_r$ les composantes connexes de $G$, avec $r\ge 2$ puisque $G$ n'est pas connexe. Numérotons les sommets en plaçant d'abord ceux de $C_1$, puis ceux de $C_2$, et ainsi de suite.

**Étape 2 — Montrer la structure par blocs.**
Si $i$ appartient à $C_p$ et $j$ à $C_q$ avec $p\ne q$, alors $\{i,j\}$ n'est pas une arête, sinon $i$ et $j$ seraient connectés et les deux composantes n'en formeraient qu'une. Donc $(M)_{ij}=0$ hors des blocs diagonaux. En revanche, à l'intérieur d'un même $C_p$, les coefficients $(M)_{ij}$ donnent exactement la matrice d'adjacence de la composante $C_p$. La matrice $M$ est donc diagonale par blocs.

**Étape 3 — Éliminer les autres propositions.**
A ne décrit que le cas particulier d'un graphe sans aucune arête. D donnerait une matrice symétrique dont tous les coefficients hors diagonale valent $1$, c'est-à-dire la matrice d'adjacence de $K_n$, qui est connexe : exclu. C donnerait aussi une matrice symétrique, et une matrice à la fois symétrique et triangulaire supérieure est diagonale, donc sans arête. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « d'une matrice diagonale par blocs, chaque bloc étant la matrice d'adjacence d'une composante connexe. »`,
    r`**Étape 1 — Calculer $M^2$.**
Dans $K_4$, chaque sommet a $3$ voisins. Le coefficient $(M^2)_{ii}$ est le nombre de chaînes de longueur $2$ de $i$ à $i$, égal au degré de $i$, soit $3$. Pour $i\ne j$, $(M^2)_{ij}$ est le nombre de voisins communs de $i$ et $j$ : les deux autres sommets, donc $2$. Ainsi
$$M^2=\begin{pmatrix} 3 & 2 & 2 & 2 \\ 2 & 3 & 2 & 2 \\ 2 & 2 & 3 & 2 \\ 2 & 2 & 2 & 3 \end{pmatrix}.$$

**Étape 2 — Calculer $(M^4)_{1,2}$ à l'aide de $M^4=(M^2)^2$.**
$$(M^4)_{1,2}=\sum_{k=1}^{4}(M^2)_{1,k}(M^2)_{k,2}=3\times 2+2\times 3+2\times 2+2\times 2=6+6+4+4=20.$$

**Étape 3 — Interpréter.**
Une chaîne de longueur $4$ de $1$ à $2$ se coupe en deux chaînes de longueur $2$ : de $1$ à un sommet $k$, puis de $k$ à $2$. Pour $k=1$, il y a $3$ chaînes de $1$ à $1$ et $2$ chaînes de $1$ à $2$, soit $6$ chaînes ; pour $k=2$, $2\times 3=6$ ; pour $k=3$ et $k=4$, $2\times 2=4$ à chaque fois. Le total est $6+6+4+4=20$.

> **Conclusion.** On a $(M^4)_{1,2}=\boxed{20}$.`,
  ],
  "exp-graphes-markov-p2-s0": [
    r`**Étape 1 — Relire la définition d'un graphe orienté.**
Un graphe orienté est un couple $G=(S,\mathcal{A})$ où $S$ est un ensemble fini de sommets et $\mathcal{A}$ un ensemble de couples ordonnés de sommets, appelés arcs. L'ordre des deux sommets intervient : $(u,v)$ et $(v,u)$ sont deux arcs différents.

**Étape 2 — Éliminer les autres propositions.**
La proposition A décrit une paire non ordonnée, c'est-à-dire une arête d'un graphe non orienté. La proposition C parle d'un sommet isolé, qui est un élément de $S$ et non de $\mathcal{A}$. La proposition D évoque un poids, notion propre aux graphes pondérés. Seule la proposition B correspond à la définition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « un couple ordonné de sommets ».`,
    r`**Étape 1 — Identifier les arcs du graphe.**
L'ensemble des arcs est $\mathcal{A}=\{(1,2),(2,1),(2,3)\}$. Chaque élément de $\mathcal{A}$ est un couple ordonné de sommets, donc un arc.

**Étape 2 — Compter les arcs.**
Les trois couples $(1,2)$, $(2,1)$ et $(2,3)$ sont deux à deux distincts. Le nombre d'arcs est donc le cardinal de $\mathcal{A}$, soit $|\mathcal{A}|=3$.

**Étape 3 — Vérifier.**
On retrouve bien un graphe à $3$ sommets et $3$ arcs : $1\to 2$, $2\to 1$ et $2\to 3$. Aucun autre couple ne figure dans $\mathcal{A}$.

> **Conclusion.** Le graphe possède $\boxed{3}$ arcs.`,
    r`**Étape 1 — Interpréter l'arc $(u,u)$.**
Un arc $(u,u)$ a pour origine le sommet $u$ et pour extrémité ce même sommet $u$. Ses deux extrémités sont donc confondues : la flèche part de $u$ et revient à $u$.

**Étape 2 — Donner le vocabulaire.**
Par définition, un arc dont l'origine et l'extrémité sont égales s'appelle une boucle. Un graphe orienté simple est précisément un graphe qui ne contient ni boucle ni arcs multiples.

**Étape 3 — Répondre.**
Le mot attendu est « boucle ».

> **Conclusion.** La réponse est « boucle » : un arc de la forme $(u,u)$ s'appelle une boucle.`,
    r`**Étape 1 — Identifier origine et extrémité.**
Dans l'arc $(3,1)$, le premier sommet $3$ est l'origine et le second sommet $1$ est l'extrémité. La flèche est donc dirigée de $3$ vers $1$.

**Étape 2 — Comparer avec les propositions.**
La proposition A donne le sommet $3$, qui est l'origine et non l'extrémité. La proposition B écrit l'ensemble $\{1,3\}$, qui ne respecte pas l'ordre du couple. La proposition C donne bien le sommet $1$. La proposition D est contraire à la définition : tout arc possède une origine et une extrémité.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « le sommet $1$ ».`,
    r`**Étape 1 — Rappeler ce qu'est un graphe orienté simple.**
Un graphe orienté est simple s'il ne contient aucune boucle, c'est-à-dire aucun arc $(u,u)$, et aucun arc multiple, c'est-à-dire deux arcs ayant la même origine et la même extrémité.

**Étape 2 — Examiner chaque graphe.**
A : les arcs $(1,2)$ et $(2,1)$ n'ont ni la même origine ni la même extrémité et il n'y a pas de boucle ; le graphe est simple. B : l'arc $(1,1)$ est une boucle ; le graphe n'est pas simple. C : l'arc $(1,2)$ figure deux fois ; il y a des arcs multiples, donc le graphe n'est pas simple. D : les arcs $(1,2)$, $(2,3)$ et $(3,1)$ sont sans boucle et deux à deux distincts de même origine-extrémité ; le graphe est simple.

**Étape 3 — Conclure.**
Seuls les graphes A et D sont simples.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S=\{1,2\}$ et $\mathcal{A}=\{(1,2),(2,1)\}$ » et la proposition D : « $S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(2,3),(3,1)\}$ ».`,
    r`**Étape 1 — Characteriser les arcs possibles.**
Dans un graphe orienté simple à $4$ sommets, un arc est un couple ordonné $(u,v)$ de sommets distincts : il y a $4$ choix pour l'origine $u$, puis $3$ choix pour l'extrémité $v$, différentes de $u$.

**Étape 2 — Calculer le maximum.**
Le nombre d'arcs possibles est donc $4\times 3=12$. Ce maximum est atteint par le graphe dont l'ensemble des arcs est formé de tous les couples $(u,v)$ avec $u\ne v$ : ce graphe n'a ni boucle ni arcs multiples.

**Étape 3 — Vérifier.**
On peut aussi compter par sommet : chaque sommet est l'origine de $3$ arcs au plus, donc au total $4\times 3=12$ arcs au plus. La borne est bien atteinte.

> **Conclusion.** Le nombre maximal d'arcs est $\boxed{12}$.`,
    r`**Étape 1 — Se rappeler qu'un arc est ordonné.**
Un arc est un couple ordonné $(u,v)$ : l'ordre des sommets compte. L'arc $(1,2)$ va de $1$ vers $2$, tandis que l'arc $(2,1)$ va de $2$ vers $1$.

**Étape 2 — Analyser chaque proposition.**
A est fausse : relier les mêmes sommets ne suffit pas, l'ordre est différent. B est exacte : ce sont deux arcs distincts, de sens contraires. C est fausse : une boucle est un arc $(u,u)$, pas la réunion de deux arcs entre sommets différents. D est fausse : un graphe simple interdit les boucles et les arcs multiples, mais pas la présence simultanée de $(1,2)$ et $(2,1)$, qui n'ont ni la même origine ni la même extrémité.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Ce sont deux arcs distincts, de sens contraires. »`,
    r`**Étape 1 — Rappeler la définition d'un graphe simple.**
Un graphe orienté est simple si et seulement s'il ne possède aucune boucle et aucun arc multiple, c'est-à-dire deux arcs ayant la même origine et la même extrémité.

**Étape 2 — Appliquer la définition.**
L'énoncé indique que le graphe possède deux arcs distincts de même origine $u$ et de même extrémité $v$ : ce sont des arcs multiples. L'absence de boucle $(w,w)$ ne suffit donc pas à assurer la simplicité du graphe.

**Étape 3 — Répondre.**
Le graphe n'est pas simple.

> **Conclusion.** La réponse est « non » : la présence d'arcs multiples empêche le graphe d'être simple, même sans boucle.`,
    r`**Étape 1 — Décrire les arcs du graphe.**
Les arcs sont les couples $(i,j)$ d'éléments de $S=\{1,2,3,4,5\}$ vérifiant $i<j$. Pour chaque paire de sommets distincts, un seul des deux ordres convient.

**Étape 2 — Compter les arcs.**
On classe par origine : si $i=1$, $j$ peut valoir $2,3,4,5$ soit $4$ arcs ; si $i=2$, $j$ vaut $3,4,5$ soit $3$ arcs ; si $i=3$, $j$ vaut $4,5$ soit $2$ arcs ; si $i=4$, $j=5$ soit $1$ arc ; $i=5$ ne donne rien. Total : $4+3+2+1=10$. On peut aussi compter les paires de sommets : $\binom{5}{2}=10$.

**Étape 3 — Vérifier.**
Le graphe possède $10$ arcs, tous distincts. Il est simple : il n'y a pas de boucle puisque $i<j$ exclut $i=j$.

> **Conclusion.** Le graphe possède $\boxed{10}$ arcs.`,
    r`**Étape 1 — Vérifier la proposition A.**
Dans un arc $(u,v)$, le premier sommet $u$ est l'origine et le second $v$ est l'extrémité. La proposition A est donc vraie.

**Étape 2 — Examiner les propositions B, C et D.**
B est fausse : un graphe simple est défini sans boucle, donc il ne peut pas contenir d'arc $(u,u)$. C est vraie : c'est exactement la seconde condition de la définition d'un graphe simple. D est fausse : l'arc $(u,v)$ est un couple ordonné, il diffère de $(v,u)$ dès que $u\ne v$.

**Étape 3 — Conclure.**
Les affirmations A et C sont vraies, B et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans l'arc $(u,v)$, $u$ est l'origine et $v$ est l'extrémité. » et la proposition C : « Un graphe orienté simple ne peut pas avoir deux arcs de même origine et de même extrémité. »`,
    r`**Étape 1 — Lister les arcs et repérer les boucles.**
Les arcs sont $(1,2)$, $(1,3)$, $(2,1)$ et $(3,1)$. Aucun n'est de la forme $(u,u)$ : il n'y a pas de boucle.

**Étape 2 — Chercher les arcs multiples.**
Deux arcs multiples auraient la même origine et la même extrémité. Or les quatre couples sont distincts : $(1,2)$, $(1,3)$, $(2,1)$ et $(3,1)$ n'ont pas deux fois le même premier sommet suivi du même second sommet.

**Étape 3 — Éliminer les distracteurs.**
A est correcte : le graphe est simple. B est fausse, car $(1,1)$ n'appartient pas à $\mathcal{A}$. C est fausse : $(1,2)$ et $(2,1)$ ont des origines et des extrémités différentes, l'ordre du couple inversé. D est fausse : le nombre d'arcs n'intervient pas dans la définition de la simplicité.

> **Conclusion.** La bonne réponse est la proposition A : « Il est simple, car il ne contient ni boucle ni arcs multiples. »`,
    r`**Étape 1 — Compter les arcs du graphe initial.**
Un graphe orienté simple à $7$ sommets a pour arcs des couples $(u,v)$ avec $u\ne v$. Son nombre maximal d'arcs est donc $7\times 6=42$. L'énoncé suppose que ce maximum est atteint.

**Étape 2 — Compter les arcs ajoutés.**
Le nouveau sommet est relié à chacun des $7$ sommets existants « dans chaque sens » : pour chaque sommet ancien, on ajoute un arc vers le nouveau et un arc du nouveau vers l'ancien, soit $2$ arcs par sommet ancien. On ajoute donc $2\times 7=14$ arcs.

**Étape 3 — Additionner et vérifier.**
Le graphe possède alors $42+14=56$ arcs. On retrouve bien le maximum pour $8$ sommets : $8\times 7=56$. Le graphe reste simple, car tous les arcs ajoutés sont distincts et aucun ne relie un sommet à lui-même.

> **Conclusion.** Le graphe possède désormais $\boxed{56}$ arcs.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'arc $(2,1)$ ne figure pas dans $\mathcal{A}=\{(1,2),(2,3),(3,1),(3,4),(4,2)\}$. La proposition A est fausse.

**Étape 2 — Vérifier la proposition B.**
Les cinq arcs sont deux à deux distincts et aucun n'est de la forme $(u,u)$ : il n'y a pas de boucle. Le graphe est donc simple. La proposition B est vraie.

**Étape 3 — Vérifier C et D.**
L'arc $(3,3)$ ne figure pas dans $\mathcal{A}$, donc C est fausse. En comptant les éléments de $\mathcal{A}$, on trouve exactement $5$ arcs, donc D est vraie.

**Étape 4 — Conclure.**
Seules les propositions B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $G$ est un graphe orienté simple. » et la proposition D : « Le graphe possède exactement $5$ arcs. »`,
    r`**Étape 1 — Compter les arcs possibles.**
Dans un graphe orienté simple à $n$ sommets, un arc est un couple ordonné $(u,v)$ avec $u\ne v$. Il y a $n$ choix pour l'origine $u$ et, une fois $u$ choisi, $n-1$ choix pour l'extrémité $v$.

**Étape 2 — Montrer que le maximum est atteint.**
Le nombre d'arcs est donc au plus $n(n-1)$. Cette valeur est atteinte par le graphe dont l'ensemble des arcs est l'ensemble de tous les couples $(u,v)$ avec $u\ne v$ : il ne contient aucune boucle et aucun couple n'y apparaît deux fois.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=4$, la formule donne $4\times 3=12$, ce qui correspond aux $12$ couples de sommets distincts.

> **Conclusion.** Le nombre maximal d'arcs est $\boxed{n(n-1)}$.`,
    r`**Étape 1 — Recenser les arcs possibles.**
Avec $S=\{1,2\}$, les seuls couples de sommets distincts sont $(1,2)$ et $(2,1)$. Un graphe orienté simple sur $S$ est entièrement déterminé par le choix, pour chacun de ces deux arcs, de le faire figurer ou non dans $\mathcal{A}$.

**Étape 2 — Dénombrer les choix.**
Pour l'arc $(1,2)$, il y a $2$ possibilités : présent ou absent. De même pour $(2,1)$, indépendamment. Le nombre de graphes est donc $2\times 2=2^2=4$.

**Étape 3 — Vérifier par énumération.**
Les quatre graphes sont : $\mathcal{A}=\varnothing$, $\mathcal{A}=\{(1,2)\}$, $\mathcal{A}=\{(2,1)\}$ et $\mathcal{A}=\{(1,2),(2,1)\}$. Tous sont simples.

> **Conclusion.** Il existe $\boxed{4}$ graphes orientés simples distincts sur $S=\{1,2\}$.`,
    r`**Étape 1 — Compter les arcs possibles.**
Avec $S=\{1,2,3\}$, les arcs d'un graphe orienté simple sont les couples $(u,v)$ avec $u\ne v$. Il y en a $3\times 2=6$ : $(1,2)$, $(1,3)$, $(2,1)$, $(2,3)$, $(3,1)$ et $(3,2)$.

**Étape 2 — Dénombrer les graphes.**
Un graphe orienté simple est entièrement déterminé par le sous-ensemble d'arcs qu'il contient parmi ces $6$ arcs possibles. Pour chacun des $6$ arcs, on choisit de le mettre ou non, indépendamment des autres.

**Étape 3 — Calculer et vérifier.**
Le nombre de graphes est donc $2^6=64$. Pour $2$ sommets, la même méthode donnait $2^2=4$ graphes, ce qui est cohérent avec le calcul précédent.

> **Conclusion.** Il existe $\boxed{64}$ graphes orientés simples distincts sur $S=\{1,2,3\}$.`,
    r`**Étape 1 — Identifier les arcs possibles.**
Dans un graphe orienté simple à $10$ sommets, chaque arc est un couple ordonné $(u,v)$ de sommets distincts. Chaque sommet peut être l'origine d'au plus $9$ arcs, un vers chacun des neuf autres sommets.

**Étape 2 — Calculer le maximum.**
Le nombre total d'arcs est donc au plus $10\times 9=90$. Ce maximum est atteint en mettant tous les arcs $(u,v)$ avec $u\ne v$ : il y a alors un arc dans chaque sens entre deux sommets distincts.

**Étape 3 — Éliminer les distracteurs.**
La proposition A, $45$, correspond au nombre d'arêtes d'un graphe non orienté complet à $10$ sommets, ou à la moitié du bon résultat. La proposition C, $100$, compte aussi les boucles $(u,u)$, interdites dans un graphe simple. La proposition D, $20$, est le double du nombre de sommets.

> **Conclusion.** La bonne réponse est la proposition B : « $90$ ».`,
    r`**Étape 1 — Séparer les sommets selon leur parité.**
Dans $S=\{1,2,3,4\}$, les sommets impairs sont $1$ et $3$, les sommets pairs sont $2$ et $4$. La somme $i+j$ est impaire si et seulement si $i$ et $j$ ont des parités différentes.

**Étape 2 — Construire les arcs.**
Les couples $(i,j)$ avec $i$ impair et $j$ pair sont $(1,2)$, $(1,4)$, $(3,2)$, $(3,4)$ : il y en a $2\times 2=4$. Les couples avec $i$ pair et $j$ impair sont $(2,1)$, $(2,3)$, $(4,1)$, $(4,3)$ : il y en a encore $4$.

**Étape 3 — Additionner et vérifier.**
Le graphe possède donc $4+4=8$ arcs. Tous ces couples ont $i\ne j$ puisque leurs parités diffèrent, donc le graphe est simple. Aucun couple n'est compté deux fois.

> **Conclusion.** Le graphe $G$ possède $\boxed{8}$ arcs.`,
    r`**Étape 1 — Identifier l'ensemble des arcs.**
Les couples $(i,j)$ de $S^2=\{1,2,3\}^2$ avec $i\ne j$ sont au nombre de $3\times 2=6$ : $(1,2)$, $(1,3)$, $(2,1)$, $(2,3)$, $(3,1)$ et $(3,2)$.

**Étape 2 — Vérifier la simplicité.**
Aucun arc n'est de la forme $(u,u)$ puisque $i\ne j$ : il n'y a pas de boucle. Les six couples sont deux à deux distincts, donc il n'y a pas d'arcs multiples. Le graphe satisfait les deux conditions de la définition d'un graphe simple.

**Étape 3 — Répondre.**
Le graphe est simple.

> **Conclusion.** La réponse est « oui » : le graphe $(S,\mathcal{A})$ est simple, car il ne possède ni boucle ni arcs multiples.`,
    r`**Étape 1 — Établir la formule de $m_n$.**
Comme dans les exercices précédents, un graphe orienté simple à $n$ sommets a pour arcs des couples $(u,v)$ avec $u\ne v$. Chaque sommet est l'origine d'au plus $n-1$ arcs, donc $m_n\le n(n-1)$, et l'égalité est atteinte en prenant tous les couples distincts. Ainsi $m_n=n(n-1)$.

**Étape 2 — Calculer les valeurs particulières.**
On a $m_3=3\times 2=6$, donc A est vraie. On a $m_4=4\times 3=12\ne 16$, donc B est fausse. On a $m_5=5\times 4=20$, donc C est vraie.

**Étape 3 — Éliminer la proposition D.**
La formule $m_n=n(n-1)$ n'est pas égale à $2n$ pour tout $n$ : par exemple $m_4=12$ alors que $2\times 4=8$. D est fausse.

**Étape 4 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $m_3=6$ » et la proposition C : « $m_5=20$ ».`,
  ],
  "exp-graphes-markov-p2-s1": [
    r`**Étape 1 — Relire la définition du degré sortant.**
Pour un sommet $v$, le degré sortant $d^+(v)$ est le nombre d'arcs dont $v$ est l'origine, c'est-à-dire le nombre de flèches qui partent de $v$. Le degré entrant $d^-(v)$ compte au contraire les arcs dont $v$ est l'extrémité.

**Étape 2 — Éliminer les autres propositions.**
La proposition A décrit le degré entrant. La proposition C compte des sommets reliés à $v$, ce qui ne correspond pas à la définition. La proposition D donne le nombre total d'arcs du graphe, qui est la somme des degrés sortants de tous les sommets et non le degré sortant du seul sommet $v$. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « le nombre d'arcs dont $v$ est l'origine ».`,
    r`**Étape 1 — Repérer les arcs partant du sommet $1$.**
Le degré sortant $d^+(1)$ compte les arcs dont l'origine est $1$. Parmi les arcs $(1,2)$, $(1,3)$, $(2,3)$ et $(3,1)$, seuls $(1,2)$ et $(1,3)$ partent de $1$.

**Étape 2 — Compter.**
Il y a donc deux arcs sortant de $1$, soit $d^+(1)=2$. L'arc $(3,1)$ arrive en $1$ : il contribue au degré entrant $d^-(1)=1$, pas au degré sortant.

**Étape 3 — Vérifier sur les autres sommets.**
On a $d^+(2)=1$ (l'arc $(2,3)$) et $d^+(3)=1$ (l'arc $(3,1)$). La somme des degrés sortants vaut $2+1+1=4$, ce qui est bien le nombre d'arcs du graphe.

> **Conclusion.** Le degré sortant du sommet $1$ est $\boxed{2}$.`,
    r`**Étape 1 — Repérer les arcs arrivant au sommet $2$.**
Le degré entrant $d^-(2)$ compte les arcs dont l'extrémité est $2$. Dans $\mathcal{A}=\{(1,2),(3,2),(4,2),(2,1)\}$, les arcs $(1,2)$, $(3,2)$ et $(4,2)$ arrivent en $2$.

**Étape 2 — Compter.**
Il y a trois arcs entrants, donc $d^-(2)=3$. L'arc $(2,1)$ part de $2$ : il compte dans $d^+(2)=1$, pas dans $d^-(2)$.

**Étape 3 — Vérifier globalement.**
Les degrés entrants sont $d^-(1)=1$, $d^-(2)=3$ et $d^-(3)=0$, $d^-(4)=0$ ; leur somme vaut $4$, égale au nombre d'arcs. Les degrés sortants sont $d^+(1)=1$, $d^+(2)=1$, $d^+(3)=1$, $d^+(4)=1$, de somme $4$ également.

> **Conclusion.** Le degré entrant du sommet $2$ est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la propriété fondamentale.**
Chaque arc possède une origine et une extrémité. En comptant tous les arcs par leur origine, on obtient la somme des degrés sortants ; il y a donc exactement un arc compté par unité de degré sortant.

**Étape 2 — Appliquer au graphe.**
Le graphe possède $5$ arcs, donc la somme des degrés sortants de tous les sommets vaut exactement $5$. Par le même raisonnement, la somme des degrés entrants vaut aussi $5$.

**Étape 3 — Vérifier sur un exemple.**
Si les $5$ arcs partaient de cinq origines distinctes, chaque sommet correspondant aurait un degré sortant de $1$ et la somme vaudrait $5$. Si un sommet était l'origine de trois arcs, ses degrés sortants se répartiraient en $3+1+1=5$ sur d'autres sommets, par exemple. La somme reste égale au nombre d'arcs.

> **Conclusion.** La somme des degrés sortants vaut $\boxed{5}$.`,
    r`**Étape 1 — Examiner la proposition A.**
Par définition, le degré entrant $d^-(v)$ compte les arcs dont $v$ est l'extrémité, et non l'origine. La proposition A est fausse : elle confond degré entrant et degré sortant.

**Étape 2 — Examiner les propositions B et D.**
Chaque arc possède exactement une origine : il contribue donc pour $1$ à la somme des degrés sortants, et la proposition B est vraie. Une boucle $(v,v)$ a pour origine $v$ et pour extrémité $v$ : elle augmente de $1$ le degré sortant et de $1$ le degré entrant de $v$. La proposition D est vraie.

**Étape 3 — Examiner la proposition C.**
En comptant les arcs par leur origine, la somme des degrés sortants vaut le nombre d'arcs $|\mathcal{A}|$ ; en les comptant par leur extrémité, la somme des degrés entrants vaut aussi $|\mathcal{A}|$. Ces deux sommes sont donc toujours égales, et C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Chaque arc contribue pour $1$ à la somme des degrés sortants. » et la proposition D : « Une boucle $(v,v)$ augmente de $1$ le degré sortant et de $1$ le degré entrant de $v$. »`,
    r`**Étape 1 — Calculer le degré sortant de $1$.**
Les arcs du graphe sont $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(4,1)$ et $(4,3)$. Ceux dont l'origine est $1$ sont $(1,2)$ et $(1,3)$, donc $d^+(1)=2$.

**Étape 2 — Calculer le degré entrant de $1$.**
Les arcs dont l'extrémité est $1$ : seul $(4,1)$ arrive en $1$, donc $d^-(1)=1$.

**Étape 3 — Additionner et vérifier.**
On obtient $d^+(1)+d^-(1)=2+1=3$. Vérifions les sommes globales : les degrés sortants sont $2,1,1,2$ et les degrés entrants $1,2,2,1$, chaque somme valant $6$, le nombre d'arcs.

> **Conclusion.** On a $d^+(1)+d^-(1)=\boxed{3}$.`,
    r`**Étape 1 — Rappeler la propriété de la somme des degrés sortants.**
Chaque arc possède une unique origine. En sommant les degrés sortants de tous les sommets, chaque arc est donc compté exactement une fois : $\sum_{v\in S} d^+(v)=|\mathcal{A}|$.

**Étape 2 — Appliquer avec $|\mathcal{A}|=7$.**
Ici le graphe possède $7$ arcs, donc la somme des degrés sortants vaut $7$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B, $14$, est la somme des degrés sortants et entrants réunis, ou le double du nombre d'arcs, ce qui n'est pas demandé. La proposition C, $3{,}5$, ne peut pas être une somme de nombres entiers de degrés. La proposition D, $0$, ne conviendrait que pour un graphe sans arc. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ ».`,
    r`**Étape 1 — Calculer le degré sortant de $2$.**
Les arcs dont l'origine est $2$ sont $(2,1)$ et la boucle $(2,2)$ : il y en a deux, donc $d^+(2)=2$.

**Étape 2 — Calculer le degré entrant de $2$.**
Les arcs dont l'extrémité est $2$ sont $(1,2)$ et la boucle $(2,2)$ : il y en a encore deux, donc $d^-(2)=2$.

**Étape 3 — Additionner et vérifier.**
On obtient $d^+(2)+d^-(2)=2+2=4$. La boucle $(2,2)$ est comptée une fois dans chaque degré, conformément à la définition : elle a pour origine $2$ et pour extrémité $2$. La somme totale des degrés sortants vaut $d^+(1)+d^+(2)+d^+(3)=1+2+1=4$, égal au nombre d'arcs, et de même pour les degrés entrants $d^-(1)=2$, $d^-(2)=2$, $d^-(3)=0$.

> **Conclusion.** On a $d^+(2)+d^-(2)=\boxed{4}$.`,
    r`**Étape 1 — Examiner la proposition A.**
La boucle $(v,v)$ est un arc dont l'origine est $v$. Elle contribue donc pour $1$ au degré sortant $d^+(v)$. La proposition A est vraie.

**Étape 2 — Examiner les propositions B et C.**
La même boucle $(v,v)$ a pour extrémité $v$ : elle contribue aussi pour $1$ au degré entrant $d^-(v)$. La proposition B est donc fausse. Un arc $(u,v)$ avec $u\ne v$ a pour origine $u$ et pour extrémité $v$ : il augmente $d^+(u)$ de $1$ et $d^-(v)$ de $1$, donc C est vraie.

**Étape 3 — Examiner la proposition D.**
Chaque arc est compté une fois dans la somme des degrés sortants et une fois dans celle des degrés entrants. Chacune de ces sommes vaut donc $|\mathcal{A}|$, et non $2|\mathcal{A}|$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une boucle $(v,v)$ compte dans le degré sortant de $v$. » et la proposition C : « Un arc $(u,v)$ avec $u\ne v$ augmente $d^+(u)$ et $d^-(v)$ chacun de $1$. »`,
    r`**Étape 1 — Appliquer la propriété fondamentale.**
Pour tout graphe orienté $G=(S,\mathcal{A})$, chaque arc possède une origine et une extrémité. En comptant les arcs selon leur origine puis selon leur extrémité :
$$\sum_{v\in S} d^+(v)=|\mathcal{A}|=\sum_{v\in S} d^-(v).$$

**Étape 2 — Répondre à la question.**
Les deux sommes doivent donc toujours être égales. Si l'une valait $8$, l'autre vaudrait nécessairement $8$ également et ne pourrait pas valoir $7$.

**Étape 3 — Conclure.**
Un tel graphe n'existe pas : la réponse est « non ».

> **Conclusion.** La réponse est « non » : dans tout graphe orienté, la somme des degrés sortants est égale à la somme des degrés entrants.`,
    r`**Étape 1 — Utiliser la somme des degrés sortants.**
Pour un graphe orienté, la somme des degrés sortants de tous les sommets est égale au nombre d'arcs : $\sum_{v\in S} d^+(v)=|\mathcal{A}|$.

**Étape 2 — Appliquer aux données.**
Les degrés sortants donnés sont $3$, $2$, $1$, $0$ et $2$. Leur somme vaut $3+2+1+0+2=8$.

**Étape 3 — Vérifier la cohérence.**
Il y a donc $8$ arcs dans le graphe. Le sommet de degré sortant $0$ n'est l'origine d'aucun arc, mais il peut très bien recevoir des arcs, ce qui ne contredit rien. La somme des degrés entrants vaudra elle aussi $8$.

> **Conclusion.** Le graphe possède $\boxed{8}$ arcs.`,
    r`**Étape 1 — Relier les deux sommes.**
On sait que, dans tout graphe orienté, la somme des degrés sortants et la somme des degrés entrants sont toutes deux égales au nombre d'arcs $|\mathcal{A}|$. Elles sont donc égales entre elles.

**Étape 2 — Appliquer la valeur donnée.**
Ici la somme des degrés entrants vaut $18$, donc $|\mathcal{A}|=18$, et la somme des degrés sortants vaut elle aussi $18$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A, $9$, correspondrait à la moitié du nombre d'arcs, sans justification. La proposition B, $36$, est le double de $18$, ce qui confondrait avec la somme des degrés sortants et entrants réunis. La proposition D est fausse puisque la valeur est parfaitement déterminée. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $18$ ».`,
    r`**Étape 1 — Séparer les deux sommes.**
On écrit
$$\sum_{v\in S}\big(d^+(v)+d^-(v)\big)=\sum_{v\in S}d^+(v)+\sum_{v\in S}d^-(v).$$

**Étape 2 — Remplacer chaque somme.**
La somme des degrés sortants vaut le nombre d'arcs, soit $7$, et la somme des degrés entrants vaut également $7$.

**Étape 3 — Calculer et vérifier.**
La somme demandée vaut donc $7+7=14$. On peut aussi retenir que chaque arc est compté deux fois dans cette somme totale, une fois au départ et une fois à l'arrivée, donc le résultat est le double du nombre d'arcs : $2\times 7=14$.

> **Conclusion.** La somme demandée vaut $\boxed{14}$.`,
    r`**Étape 1 — Calculer le degré sortant d'un sommet.**
Dans ce graphe orienté simple complet, un sommet $u$ est l'origine d'un arc vers chacun des $n-1$ autres sommets, et il n'y a pas de boucle. Ainsi $d^+(u)=n-1$ pour chaque sommet.

**Étape 2 — Sommer sur tous les sommets.**
Il y a $n$ sommets, chacun de degré sortant $n-1$. La somme des degrés sortants vaut donc
$$\sum_{v\in S}d^+(v)=n\times(n-1).$$

**Étape 3 — Vérifier le résultat.**
On peut aussi compter les arcs : il y a $n$ choix pour l'origine et $n-1$ choix pour l'extrémité, soit $n(n-1)$ arcs, ce qui correspond bien à la somme des degrés sortants. Pour $n=3$, on obtient $3\times 2=6$ arcs.

> **Conclusion.** La somme des degrés sortants vaut $\boxed{n(n-1)}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Les arcs partant de $2$ sont $(2,1)$ et $(2,3)$, donc $d^+(2)=2$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Les arcs arrivant en $2$ sont $(1,2)$ et $(4,2)$ : la boucle $(4,4)$ n'arrive pas en $2$. Ainsi $d^-(2)=2$ et non $3$. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
Chaque sommet possède au moins un arc incident : $1$ est relié à $2$, $2$ à $1$ et $3$, $3$ à $4$, $4$ à $2$. Il n'y a donc aucun sommet isolé et C est fausse. L'arc $(4,4)$ est une boucle, donc D est vraie.

**Étape 4 — Conclure.**
Les seules propositions vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d^+(2)=2$ » et la proposition D : « Le graphe possède une boucle. »`,
    r`**Étape 1 — Relier le nombre d'arcs aux degrés sortants.**
La somme des degrés sortants de tous les sommets est égale au nombre d'arcs : $\sum_{v\in S}d^+(v)=|\mathcal{A}|$. Ici $|\mathcal{A}|=18$.

**Étape 2 — Exploiter l'égalité des degrés sortants.**
Le graphe possède $6$ sommets, tous de degré sortant $d$. La somme des degrés sortants vaut donc $6d$. On en déduit $6d=18$.

**Étape 3 — Résoudre et vérifier.**
Ainsi $d=18/6=3$. Cette valeur est compatible avec la simplicité du graphe : dans un graphe orienté simple à $6$ sommets, le degré sortant maximal est $5$, et $3\le 5$. La somme des degrés entrants vaut aussi $18$.

> **Conclusion.** Le degré sortant commun est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la contrainte sur chaque degré.**
Dans un graphe orienté simple à $4$ sommets, il n'y a ni boucle ni arcs multiples. Chaque sommet peut donc être l'origine d'au plus un arc vers chacun des $3$ autres sommets : chaque degré sortant est un entier compris entre $0$ et $3$.

**Étape 2 — Éliminer les suites impossibles.**
La suite B contient le degré $4$, impossible puisque le maximum est $3$ : B est exclue. La suite D contient elle aussi le degré $4$ : D est exclue.

**Étape 3 — Justifier l'existence des deux autres suites.**
Pour A, $(3,3,3,3)$ est réalisé par le graphe complet orienté (un arc dans chaque sens entre deux sommets distincts) : chaque sommet a bien $3$ arcs sortants. Pour C, $(3,3,3,1)$ est réalisé en reliant les sommets $1,2,3$ dans les deux sens entre eux et vers $4$, puis en ajoutant un seul arc partant de $4$, par exemple $4\to 1$. On lit alors $d^+(1)=d^+(2)=d^+(3)=3$ et $d^+(4)=1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(3,3,3,3)$ » et la proposition C : « $(3,3,3,1)$ ».`,
    r`**Étape 1 — Utiliser la somme des degrés sortants.**
Chaque sommet a un degré sortant de $3$, et il y a $10$ sommets. La somme des degrés sortants vaut donc $10\times 3=30$.

**Étape 2 — Identifier le nombre d'arcs.**
La somme des degrés sortants est égale au nombre d'arcs : $|\mathcal{A}|=30$.

**Étape 3 — Vérifier avec les degrés entrants.**
Chaque sommet a un degré entrant de $3$, donc la somme des degrés entrants vaut également $10\times 3=30$, en accord avec le résultat. Un tel graphe existe par exemple en reliant chaque sommet $i$ aux sommets $i+1$, $i+2$ et $i+3$ modulo $10$ : chaque sommet y a bien trois arcs sortants et trois arcs entrants.

> **Conclusion.** Le graphe possède $\boxed{30}$ arcs.`,
    r`**Étape 1 — Calculer le degré sortant de chaque sommet.**
Par hypothèse, chaque sommet a le degré sortant maximal $n-1$ dans un graphe orienté simple à $n$ sommets : il est l'origine d'un arc vers chacun des $n-1$ autres sommets.

**Étape 2 — Sommer les degrés sortants.**
Il y a $n$ sommets, chacun de degré sortant $n-1$. La somme des degrés sortants vaut donc $n(n-1)$, et c'est le nombre d'arcs du graphe.

**Étape 3 — Éliminer les distracteurs.**
La proposition A, $\frac{n(n-1)}{2}$, est le nombre d'arêtes d'un graphe non orienté complet, ou la moitié du bon résultat. La proposition B, $n-1$, est le degré sortant d'un seul sommet. La proposition C, $n^2$, compterait aussi les boucles, interdites dans un graphe simple. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $n(n-1)$ ».`,
    r`**Étape 1 — Compter les arcs par leur origine.**
Chaque arc possède exactement une origine. En faisant la somme des degrés sortants de tous les sommets, on compte donc chaque arc une fois et une seule, ni plus ni moins :
$$\sum_{v\in S}d^+(v)=|\mathcal{A}|.$$

**Étape 2 — Compter les arcs par leur extrémité.**
De même, chaque arc possède exactement une extrémité. La somme des degrés entrants compte donc chaque arc une fois :
$$\sum_{v\in S}d^-(v)=|\mathcal{A}|.$$

**Étape 3 — Conclure.**
Les deux sommes sont égales au nombre d'arcs $|\mathcal{A}|$, donc elles sont toujours égales entre elles. C'est la propriété énoncée dans le cours, qui reste vraie même en présence de boucles ou d'arcs multiples.

> **Conclusion.** La réponse est « oui » : dans tout graphe orienté, la somme des degrés sortants est égale à la somme des degrés entrants.`,
  ],
  "exp-graphes-markov-p2-s2": [
    r`**Étape 1 — Relire la définition d'un chemin.**
Un chemin de longueur $k$ de $u$ à $v$ est une suite d'arcs $v_0\to v_1\to\cdots\to v_k$ telle que $v_0=u$ et $v_k=v$. Chaque flèche compte pour une unité de longueur.

**Étape 2 — Éliminer les autres propositions.**
La proposition A impose que les sommets soient distincts, ce qui n'est pas exigé : les sommets et les arcs peuvent se répéter dans un chemin. La proposition B impose des arcs distincts et une longueur en arcs décalée. La proposition D décrit un circuit, cas particulier de chemin fermé, et non un chemin quelconque. La proposition C reproduit exactement la définition.

> **Conclusion.** La bonne réponse est la proposition C : « une suite d'arcs $v_0\to v_1\to\cdots\to v_k$ avec $v_0=u$ et $v_k=v$ ».`,
    r`**Étape 1 — Chercher un chemin de $1$ à $4$.**
Le seul arc partant de $1$ est $(1,2)$, puis le seul arc partant de $2$ est $(2,3)$, puis le seul arc partant de $3$ est $(3,4)$. On obtient le chemin $1\to 2\to 3\to 4$.

**Étape 2 — Compter sa longueur.**
Ce chemin comporte trois arcs, il est donc de longueur $3$.

**Étape 3 — Vérifier qu'on ne peut pas faire mieux.**
Il n'existe pas d'arc direct $(1,4)$. En deux étapes, à partir de $1$, on arrive nécessairement en $3$ puisque $1$ n'a que l'arc vers $2$ et $2$ n'a que l'arc vers $3$. Donc aucun chemin de longueur $1$ ou $2$ ne relie $1$ à $4$. La longueur minimale est bien $3$.

> **Conclusion.** La longueur du plus court chemin de $1$ à $4$ est $\boxed{3}$.`,
    r`**Étape 1 — Relire la définition d'un circuit.**
Un circuit, ou chemin fermé, est un chemin dont le sommet de départ et le sommet d'arrivée coïncident : $v_0=v_k$. Le cas $k=0$ correspond au chemin vide, mais on désigne généralement par circuit un chemin fermé de longueur au moins $1$.

**Étape 2 — Répondre.**
On appelle donc ce chemin un circuit. On peut aussi dire « chemin fermé ».

**Étape 3 — Vérifier le vocabulaire.**
Dans le cours, la définition précise : « Un chemin fermé ($v_0=v_k$) est un circuit (ou chemin fermé). » Le mot attendu est « circuit ».

> **Conclusion.** La réponse est « circuit » : un chemin dont l'origine et l'extrémité sont le même sommet s'appelle un circuit ou chemin fermé.`,
    r`**Étape 1 — Chercher les circuits partant de $1$.**
Les arcs sont $1\to 2$, $2\to 3$ et $3\to 1$. En partant de $1$, on est obligé de suivre $1\to 2$, puis $2\to 3$, puis $3\to 1$ : on revient alors au sommet $1$.

**Étape 2 — Déterminer la longueur minimale.**
Le chemin $1\to 2\to 3\to 1$ comporte trois arcs : c'est un circuit de longueur $3$. Aucun circuit de longueur $1$ n'existe car il n'y a pas de boucle, et aucun circuit de longueur $2$ car il n'y a pas de retour direct vers $1$ depuis $2$.

**Étape 3 — Vérifier.**
La somme des degrés sortants vaut $1+1+1=3$, le graphe est un cycle orienté de longueur $3$. Le plus court circuit partant de $1$ a donc pour longueur $3$.

> **Conclusion.** La longueur du plus court circuit partant de $1$ est $\boxed{3}$.`,
    r`**Étape 1 — Examiner la proposition A.**
Dans un chemin, les sommets et les arcs peuvent se répéter : c'est précisé dans la définition du cours. La proposition A est vraie.

**Étape 2 — Examiner les propositions B et D.**
Un circuit est un chemin fermé, c'est-à-dire que son origine et son extrémité sont égales, et non distinctes : la proposition B est fausse. La longueur d'un chemin est le nombre d'arcs de la suite, et non le nombre de sommets : la proposition D est fausse.

**Étape 3 — Examiner la proposition C.**
Un chemin de longueur $0$ de $u$ à $v$ est une suite réduite au seul sommet $v_0$, avec $v_0=u$ et $v_0=v$. Il n'existe donc que si $u=v$ : c'est le chemin vide d'un sommet vers lui-même. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans un chemin, les sommets peuvent se répéter. » et la proposition C : « Un chemin de longueur $0$ relie un sommet à lui-même. »`,
    r`**Étape 1 — Lister les chemins de longueur $2$ partant de $1$.**
Un chemin de longueur $2$ de $1$ à $4$ est de la forme $1\to x\to 4$, où $x$ est un sommet. Les arcs partant de $1$ sont $(1,2)$ et $(1,3)$, donc $x\in\{2,3\}$.

**Étape 2 — Vérifier l'arrivée en $4$.**
Pour $x=2$, l'arc $(2,4)$ existe : le chemin $1\to 2\to 4$ convient. Pour $x=3$, l'arc $(3,4)$ existe : le chemin $1\to 3\to 4$ convient.

**Étape 3 — Conclure.**
Il existe exactement deux chemins de longueur $2$ allant de $1$ à $4$. Aucun autre sommet intermédiaire n'est possible puisque $1$ n'a que deux arcs sortants.

> **Conclusion.** Il existe $\boxed{2}$ chemins de longueur $2$ allant de $1$ à $4$.`,
    r`**Étape 1 — Relire la définition de la forte connexité.**
Un graphe orienté est fortement connexe si, pour tous sommets $u$ et $v$, il existe un chemin de $u$ à $v$. Les chemins peuvent être de longueur quelconque et se servir de tous les sommets du graphe.

**Étape 2 — Éliminer les autres propositions.**
La proposition B exige un arc direct entre toute paire de sommets, ce qui est beaucoup plus fort que la définition et caractérise le graphe complet orienté. La proposition C définit la connexité faible du graphe non orienté sous-jacent. La proposition D est fausse : un graphe peut être fortement connexe sans posséder un circuit passant par tous les sommets. La proposition A est exactement la définition.

> **Conclusion.** La bonne réponse est la proposition A : « pour tous sommets $u$ et $v$, il existe un chemin de $u$ vers $v$ ».`,
    r`**Étape 1 — Chercher les chemins partant du sommet $4$.**
Le sommet $4$ est l'extrémité de l'arc $(3,4)$ mais n'est l'origine d'aucun arc : son degré sortant est nul. Un chemin partant de $4$ ne peut donc pas avancer vers un autre sommet.

**Étape 2 — Utiliser la définition.**
Pour que le graphe soit fortement connexe, il faudrait en particulier qu'il existe un chemin de $4$ vers $1$. Or aucun chemin de longueur strictement positive ne part de $4$ ; il n'y a donc aucun chemin de $4$ vers $1$.

**Étape 3 — Conclure.**
Le graphe n'est pas fortement connexe. En revanche, en oubliant l'orientation, les arêtes relient $1,2,3,4$ et forment un graphe connexe : il est seulement faiblement connexe.

> **Conclusion.** La réponse est « non » : le graphe n'est pas fortement connexe car aucun chemin ne part du sommet $4$.`,
    r`**Étape 1 — Suivre les arcs depuis $4$.**
L'unique arc partant de $4$ est $(4,3)$, donc tout chemin de $4$ à $2$ commence par $4\to 3$. Depuis $3$, l'unique arc sortant est $(3,1)$, donc le chemin continue par $3\to 1$. Depuis $1$, l'arc $(1,2)$ mène à $2$.

**Étape 2 — Lire la longueur.**
Le chemin $4\to 3\to 1\to 2$ comporte trois arcs. Il n'existe pas de chemin plus court : $4$ n'a qu'un successeur $3$, et $3$ n'a qu'un successeur $1$ qui n'est pas $2$. Un chemin de longueur $1$ ou $2$ de $4$ à $2$ est donc impossible.

**Étape 3 — Vérifier.**
Les arcs utilisés appartiennent bien au graphe : $(4,3)$, $(3,1)$ et $(1,2)$. La longueur minimale est $3$.

> **Conclusion.** La longueur du plus court chemin de $4$ à $2$ est $\boxed{3}$.`,
    r`**Étape 1 — Examiner le graphe A.**
Il s'agit du cycle orienté $1\to 2\to 3\to 1$. De tout sommet on peut rejoindre les deux autres en suivant le cycle, donc ce graphe est fortement connexe.

**Étape 2 — Examiner le graphe B.**
On a $1\leftrightarrow 2$ et $2\leftrightarrow 3$. Pour aller de $1$ à $3$, on emprunte $1\to 2\to 3$ ; pour aller de $3$ à $1$, on emprunte $3\to 2\to 1$. Toutes les paires sont reliées par un chemin : le graphe est fortement connexe.

**Étape 3 — Examiner les graphes C et D.**
Dans C, les arcs $1\to 2\to 3\to 4$ ne vont que dans un sens : de $4$, on ne peut atteindre aucun autre sommet, donc C n'est pas fortement connexe. Dans D, à partir de $2$ on ne peut aller qu'en $1$ (arc $2\to 1$), puis de $1$ uniquement en $2$ : les sommets $3$ et $4$ sont inaccessibles depuis $2$. D n'est pas fortement connexe.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(2,3),(3,1)\}$ » et la proposition B : « $S=\{1,2,3\}$ et $\mathcal{A}=\{(1,2),(2,1),(2,3),(3,2)\}$ ».`,
    r`**Étape 1 — Lister les chemins de longueur $2$ partant de $1$.**
Les arcs partant de $1$ mènent en $2$ et en $3$.
Depuis $2$, on peut aller en $3$ ou en $4$ : chemins $1\to 2\to 3$ et $1\to 2\to 4$.
Depuis $3$, on peut aller en $2$ ou en $4$ : chemins $1\to 3\to 2$ et $1\to 3\to 4$.

**Étape 2 — Prolonger d'un arc pour finir en $4$.**
On prolonge chacun de ces quatre chemins par un arc aboutissant en $4$. Depuis $3$, l'arc $(3,4)$ existe : $1\to 2\to 3\to 4$ et $1\to 3\to ?$ Attention, le chemin $1\to 3\to 2$ est en $2$, qui possède l'arc $(2,4)$ : $1\to 3\to 2\to 4$. Le chemin $1\to 2\to 4$ est en $4$, qui n'a pas de boucle ; le chemin $1\to 3\to 4$ est en $4$ également.

**Étape 3 — Conclure.**
Les seuls chemins de longueur $3$ de $1$ à $4$ sont $1\to 2\to 3\to 4$ et $1\to 3\to 2\to 4$. Il y en a donc $2$.

> **Conclusion.** Il existe $\boxed{2}$ chemins de longueur $3$ allant de $1$ à $4$.`,
    r`**Étape 1 — Analyser les arcs.**
Les arcs sont $1\to 2$, $2\to 3$ et $1\to 3$. Les déplacements se font uniquement de $1$ vers $2$ ou $3$, et de $2$ vers $3$. Le sommet $3$ n'a aucun arc sortant.

**Étape 2 — Étudier la forte connexité.**
Pour être fortement connexe, il faudrait un chemin de $3$ vers $1$ par exemple. Or aucun arc ne part de $3$, donc un tel chemin n'existe pas. Le graphe n'est pas fortement connexe : la proposition A est fausse.

**Étape 3 — Étudier la faible connexité et conclure.**
En oubliant l'orientation, les arêtes sont $\{1,2\}$, $\{2,3\}$ et $\{1,3\}$ : le graphe non orienté obtenu est connexe. Le graphe est donc faiblement connexe mais pas fortement connexe, ce qui est la proposition B. La proposition C est fausse et la proposition D confond « $3$ atteignable depuis $1$ » avec la forte connexité, qui exige tous les sens.

> **Conclusion.** La bonne réponse est la proposition B : « Il est faiblement connexe mais pas fortement connexe. »`,
    r`**Étape 1 — Examiner la proposition A.**
Si un graphe orienté est fortement connexe, pour tous sommets $u$ et $v$ il existe un chemin de $u$ vers $v$. En oubliant l'orientation, ce chemin devient une chaîne reliant $u$ à $v$ : le graphe non orienté sous-jacent est donc connexe. La proposition A est vraie.

**Étape 2 — Examiner les propositions B et C.**
La réciproque est fausse : le graphe $1\to 2\to 3$ est faiblement connexe mais pas fortement connexe, car aucun chemin ne va de $3$ vers $1$. La proposition B est fausse. Le graphe $1\to 2\to 3\to 1$ est un cycle orienté : de chaque sommet on atteint les autres en suivant le cycle, il est fortement connexe. La proposition C est vraie.

**Étape 3 — Examiner la proposition D.**
Dans un graphe fortement connexe à deux sommets $\{1,2\}$, il existe un chemin de $1$ à $2$ et un chemin de $2$ à $1$, donc au moins un arc entrant en chaque sommet. Aucun sommet n'est sans arc entrant. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout graphe orienté fortement connexe est faiblement connexe. » et la proposition C : « Le graphe orienté d'arcs $(1,2),(2,3),(3,1)$ est fortement connexe. »`,
    r`**Étape 1 — Suivre les arcs à partir de $4$.**
L'unique arc partant de $4$ est $(4,2)$. Depuis $2$, l'unique arc sortant est $(2,3)$. Depuis $3$, on peut aller en $1$ ou en $4$ ; pour rejoindre $1$, on choisit l'arc $(3,1)$. On obtient le chemin $4\to 2\to 3\to 1$.

**Étape 2 — Lire la longueur et vérifier la minimalité.**
Ce chemin comporte trois arcs. Il n'existe pas de chemin plus court : depuis $4$, on arrive en $2$ en un pas, puis en $3$ en deux pas, et $3\ne 1$ ; il faut donc au moins un troisième arc pour atteindre $1$.

**Étape 3 — Conclure.**
La longueur minimale d'un chemin de $4$ à $1$ est $3$.

> **Conclusion.** La longueur du plus court chemin allant de $4$ à $1$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les déplacements depuis chaque sommet.**
Les arcs sont $1\leftrightarrow 2$ et $2\leftrightarrow 3$. Depuis $1$, on atteint $2$ directement puis $3$ par $1\to 2\to 3$. Depuis $3$, on atteint $2$ directement puis $1$ par $3\to 2\to 1$. Depuis $2$, on atteint $1$ et $3$ directement.

**Étape 2 — Conclure à la forte connexité.**
Pour toute paire de sommets $u,v$, il existe un chemin de $u$ à $v$ : le sommet $2$ sert de relais entre $1$ et $3$. Le graphe est donc fortement connexe.

**Étape 3 — Vérifier la connexité faible.**
Le graphe non orienté sous-jacent est le triangle $1-2-3$, qui est connexe ; c'est cohérent avec la forte connexité.

> **Conclusion.** La réponse est « oui » : le graphe est fortement connexe car tout sommet permet de rejoindre les deux autres.`,
    r`**Étape 1 — Décrire les chemins de longueur $3$ de $1$ à $2$.**
Un tel chemin s'écrit $1\to x\to y\to 2$ avec $x\ne 1$, $y\ne x$ et $2\ne y$, car il n'y a pas de boucle dans ce graphe simple complet.

**Étape 2 — Examiner les choix de $x$.**
Si $x=2$, alors $y$ peut être $1$ ou $3$ : cela donne $1\to 2\to 1\to 2$ et $1\to 2\to 3\to 2$. Si $x=3$, alors $y$ peut être $1$ ou $2$ ; $y=2$ est interdit car l'arc final $2\to 2$ n'existe pas, donc seul $y=1$ convient : $1\to 3\to 1\to 2$.

**Étape 3 — Compter et vérifier.**
On trouve exactement trois chemins : $1\to 2\to 1\to 2$, $1\to 2\to 3\to 2$ et $1\to 3\to 1\to 2$. Les autres choix de $x$ ou $y$ conduiraient à une boucle, impossible dans ce graphe.

> **Conclusion.** Il existe $\boxed{3}$ chemins de longueur $3$ allant de $1$ à $2$.`,
    r`**Étape 1 — Montrer la minoration par $n$ arcs.**
Soit $G$ un graphe orienté fortement connexe à $n$ sommets, avec $n\ge 2$. Pour un sommet $v$, il existe un chemin de $v$ vers un autre sommet $w$ : ce chemin commence par un arc dont l'origine est $v$. Ainsi $d^+(v)\ge 1$ pour chaque sommet $v$.

**Étape 2 — Sommer les degrés sortants.**
On en déduit
$$|\mathcal{A}|=\sum_{v\in S}d^+(v)\ge \sum_{v\in S}1=n.$$
Un graphe fortement connexe à $n$ sommets possède donc au moins $n$ arcs.

**Étape 3 — Montrer que la borne est atteinte.**
Le cycle orienté $1\to 2\to\cdots\to n\to 1$ possède exactement $n$ arcs et il est fortement connexe : de tout sommet on rejoint tout autre sommet en suivant le cycle. Le minimum vaut donc bien $n$.

**Étape 4 — Éliminer les distracteurs.**
La valeur $n-1$ correspond à un arbre non orienté, insuffisant pour revenir ; $n/2$ n'est pas entier en général ; $n^2$ est bien trop grand.

> **Conclusion.** La bonne réponse est la proposition C : « $n$ ».`,
    r`**Étape 1 — Utiliser la minoration générale.**
Un graphe orienté fortement connexe à $n$ sommets possède au moins $n$ arcs : chaque sommet doit avoir un degré sortant au moins égal à $1$, sinon on ne pourrait pas quitter ce sommet, et la somme des degrés sortants vaut le nombre d'arcs.

**Étape 2 — Appliquer avec $n=5$.**
Pour $n=5$, le nombre d'arcs est donc au moins $5$.

**Étape 3 — Vérifier que $5$ est atteint.**
Le cycle orienté $1\to 2\to 3\to 4\to 5\to 1$ possède exactement $5$ arcs. De tout sommet, on atteint n'importe quel autre en suivant le cycle dans le sens des flèches : ce graphe est fortement connexe.

> **Conclusion.** Le nombre minimal d'arcs est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Partons de $4$ : on a $4\to 2\to 3\to 1$, donc $4$ atteint $1$. On vérifie les autres paires : $1\to 2\to 3$, $2\to 3\to 1$, $3\to 1\to 2$, et pour atteindre $4$ on passe par $3\to 4$ (par exemple $1\to 2\to 3\to 4$). Tous les sommets communiquent : $G$ est fortement connexe. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Un graphe fortement connexe est toujours faiblement connexe, d'après le lien entre les deux notions. La proposition B est donc vraie.

**Étape 3 — Vérifier les propositions C et D.**
Le chemin $1\to 2\to 3\to 1\to 2$ part de $1$ et arrive en $2$ : ses extrémités sont différentes, ce n'est pas un circuit. La proposition C est fausse. Le chemin $4\to 2\to 3\to 1$ comporte trois arcs et aucun chemin de longueur $2$ ne relie $4$ à $1$, car $4$ n'a que l'arc vers $2$ et $2$ n'a pas d'arc vers $1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $G$ est fortement connexe. » et la proposition B : « Le graphe constitué des arcs $(1,2)$, $(2,3)$, $(3,1)$, $(3,4)$ et $(4,2)$ est faiblement connexe. »`,
    r`**Étape 1 — Supposer qu'un sommet $v$ a un degré sortant nul.**
Si $d^+(v)=0$, aucun arc ne part de $v$. Il n'existe donc aucun chemin de longueur strictement positive partant de $v$. Le seul chemin partant de $v$ est le chemin vide, qui reste en $v$.

**Étape 2 — Contredire la forte connexité.**
Le graphe possède au moins deux sommets ; choisissons un sommet $w\ne v$. Pour que le graphe soit fortement connexe, il faudrait un chemin de $v$ vers $w$, ce qui est impossible puisque aucun chemin ne quitte $v$.

**Étape 3 — Conclure.**
Un graphe fortement connexe à au moins deux sommets ne peut donc pas posséder de sommet de degré sortant nul : chaque sommet a un degré sortant au moins égal à $1$.

> **Conclusion.** La réponse est « non » : un graphe fortement connexe à au moins deux sommets ne peut pas avoir de sommet de degré sortant nul.`,
  ],
  "exp-graphes-markov-p2-s3": [
    r`**Étape 1 — Relire la définition de la matrice d'adjacence.**
Pour un graphe orienté $G$ à $r$ sommets numérotés $1,2,\dots,r$, la matrice d'adjacence $M=(m_{ij})$ est définie par : $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. La ligne $i$ correspond donc au sommet de départ $i$ et la colonne $j$ au sommet d'arrivée $j$.

**Étape 2 — Éliminer les autres propositions.**
La proposition A évoque des chemins de longueur $2$, qui seront comptés par les puissances de la matrice et non par $M$ elle-même. La proposition C mélange degrés et coefficients. La proposition D inverse l'ordre des indices : elle décrit $m_{ji}$ et non $m_{ij}$. Seule la proposition B correspond à la définition.

> **Conclusion.** La bonne réponse est la proposition B : « le nombre d'arcs allant du sommet $i$ vers le sommet $j$ ».`,
    r`**Étape 1 — Identifier ligne et colonne.**
Le coefficient $m_{31}$ se lit à la ligne $3$ et à la colonne $1$ de la matrice d'adjacence. Il compte les arcs dont l'origine est le sommet $3$ et l'extrémité le sommet $1$.

**Étape 2 — Compter les arcs correspondants.**
Parmi les arcs $(1,2)$, $(2,3)$ et $(3,1)$, l'arc $(3,1)$ relie précisément le sommet $3$ au sommet $1$. Il y en a un seul, donc $m_{31}=1$.

**Étape 3 — Vérifier les autres coefficients.**
On a $m_{12}=1$, $m_{23}=1$, et tous les autres coefficients sont nuls. La matrice d'adjacence est donc
$$M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}.$$

> **Conclusion.** Le coefficient $m_{31}$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Repérer la signification de $m_{12}$.**
Le coefficient $m_{12}$ est le coefficient situé à la ligne $1$ et à la colonne $2$ : il compte le nombre d'arcs allant du sommet $1$ vers le sommet $2$. Les arcs multiples sont autorisés puisqu'il s'agit du nombre d'arcs, pas seulement de leur présence.

**Étape 2 — Compter les arcs de $1$ vers $2$.**
Dans la liste $(1,2)$, $(1,2)$, $(2,1)$, $(1,3)$, l'arc $(1,2)$ apparaît deux fois. Le coefficient vaut donc $m_{12}=2$.

**Étape 3 — Vérifier les autres coefficients.**
On a $m_{21}=1$ (l'arc $(2,1)$), $m_{13}=1$ (l'arc $(1,3)$) et tous les autres coefficients nuls. La matrice est
$$M=\begin{pmatrix} 0 & 2 & 1 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$

> **Conclusion.** Le coefficient $m_{12}$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Se rappeler la définition.**
Pour un graphe orienté, $m_{ii}$ est le nombre d'arcs allant du sommet $i$ vers lui-même, c'est-à-dire le nombre de boucles $(i,i)$.

**Étape 2 — Utiliser la simplicité du graphe.**
Un graphe orienté simple ne contient ni boucle ni arcs multiples. En particulier, il n'y a aucune boucle $(i,i)$, donc aucun arc ne relie $i$ à lui-même.

**Étape 3 — Conclure.**
On a donc $m_{ii}=0$ pour tout sommet $i$ : la diagonale de la matrice d'adjacence d'un graphe orienté simple est nulle.

> **Conclusion.** La réponse est $\boxed{0}$ : pour un graphe orienté simple, tous les coefficients diagonaux $m_{ii}$ sont nuls.`,
    r`**Étape 1 — Examiner la proposition A.**
Dans un graphe orienté simple, entre deux sommets $i$ et $j$ donnés, il existe au plus un arc de $i$ vers $j$. Le coefficient $m_{ij}$ vaut donc $0$ s'il n'y a pas d'arc et $1$ s'il y en a un. La proposition A est vraie.

**Étape 2 — Examiner les propositions B et C.**
L'absence de boucle impose $m_{ii}=0$ pour tout $i$ : la diagonale est nulle et la proposition B est vraie. La matrice n'est pas nécessairement symétrique : si le graphe contient l'arc $(1,2)$ sans l'arc $(2,1)$, alors $m_{12}=1$ et $m_{21}=0$. La proposition C est fausse.

**Étape 3 — Examiner la proposition D.**
Par convention, $m_{ij}$ compte les arcs allant de $i$ vers $j$, et non de $j$ vers $i$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tous les coefficients de $M$ sont égaux à $0$ ou à $1$. » et la proposition B : « La diagonale de $M$ est nulle. »`,
    r`**Étape 1 — Relier les coefficients au nombre d'arcs.**
Chaque coefficient $m_{ij}$ compte les arcs allant du sommet $i$ vers le sommet $j$. En sommant tous les coefficients de la matrice, on compte donc chaque arc une fois et une seule, par son origine et son extrémité. La somme de tous les coefficients de $M$ est donc égale au nombre d'arcs du graphe.

**Étape 2 — Additionner les coefficients.**
Ligne $1$ : $0+1+1+0=2$. Ligne $2$ : $0+0+0+1=1$. Ligne $3$ : $0+1+0+0=1$. Ligne $4$ : $1+1+0+0=2$. La somme totale vaut $2+1+1+2=6$.

**Étape 3 — Vérifier.**
On peut aussi relire les arcs : $1\to 2$, $1\to 3$, $2\to 4$, $3\to 2$, $4\to 1$, $4\to 2$, soit $6$ arcs. Le résultat est cohérent.

> **Conclusion.** Le graphe $G$ possède $\boxed{6}$ arcs.`,
    r`**Étape 1 — Caractériser la symmetricité.**
Pour un graphe non orienté, l'arête $\{i,j\}$ est la même que l'arête $\{j,i\}$. Elle donne donc un $1$ à la ligne $i$, colonne $j$, et aussi un $1$ à la ligne $j$, colonne $i$ : les coefficients vérifient $m_{ij}=m_{ji}$, et la matrice est symétrique.

**Étape 2 — Examiner diagonale et coefficients.**
Un graphe non orienté simple n'a ni boucle ni arête multiple : il n'y a pas d'arête $\{i,i\}$, donc $m_{ii}=0$ pour tout $i$, et chaque coefficient vaut $0$ ou $1$. La proposition C réunit exactement ces trois propriétés.

**Étape 3 — Éliminer les distracteurs.**
La proposition A est fausse car elle autorise des $1$ sur la diagonale, ce qui correspondrait à des boucles. La proposition B est fausse : une matrice antisymétrique à diagonale nulle aurait $m_{ij}=-m_{ji}$, donc seulement des $0$ pour un graphe simple. La proposition D oublie la symmetricité et la condition sur les coefficients.

> **Conclusion.** La bonne réponse est la proposition C : « symétrique, à coefficients $0$ ou $1$, et de diagonale nulle ».`,
    r`**Étape 1 — Relier les arêtes aux coefficients de la matrice.**
Pour un graphe non orienté simple, chaque arête $\{i,j\}$ avec $i\ne j$ donne deux coefficients égaux à $1$ : $m_{ij}=1$ et $m_{ji}=1$. Le coefficient $m_{ij}$ vaut $0$ sinon, et la diagonale est nulle.

**Étape 2 — Compter.**
Le graphe possède $4$ arêtes, donc la matrice comporte $2\times 4=8$ coefficients égaux à $1$.

**Étape 3 — Vérifier.**
Détaillons : l'arête $\{1,2\}$ donne $m_{12}=m_{21}=1$ ; $\{2,3\}$ donne $m_{23}=m_{32}=1$ ; $\{1,3\}$ donne $m_{13}=m_{31}=1$ ; $\{3,4\}$ donne $m_{34}=m_{43}=1$. Cela fait bien $8$ coefficients égaux à $1$.

> **Conclusion.** La matrice d'adjacence comporte $\boxed{8}$ coefficients égaux à $1$.`,
    r`**Étape 1 — Lire la matrice.**
La matrice $M=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ indique $m_{12}=2$ et $m_{11}=m_{21}=m_{22}=0$. Le coefficient $m_{12}=2$ signifie qu'il existe deux arcs allant du sommet $1$ vers le sommet $2$.

**Étape 2 — Appliquer la définition de la simplicité.**
Un graphe orienté simple ne possède pas d'arcs multiples, c'est-à-dire plusieurs arcs ayant la même origine et la même extrémité. Ici, les deux arcs de $1$ vers $2$ sont des arcs multiples.

**Étape 3 — Conclure.**
Le graphe n'est donc pas simple, même si sa diagonale est nulle et même s'il n'y a pas de boucle.

> **Conclusion.** La réponse est « non » : le coefficient $m_{12}=2$ traduit la présence d'arcs multiples, donc le graphe n'est pas simple.`,
    r`**Étape 1 — Rappeler les conditions sur une matrice d'adjacence.**
Dans un graphe orienté simple à trois sommets, chaque coefficient vaut $0$ ou $1$, car il y a au plus un arc d'un sommet vers un autre, et la diagonale est nulle, car il n'y a pas de boucle. En revanche, la présence simultanée d'un arc $i\to j$ et d'un arc $j\to i$ est permise, donc la matrice n'a pas à être symétrique.

**Étape 2 — Examiner chaque matrice.**
La matrice A a des coefficients $0$ ou $1$ et une diagonale nulle : elle convient. La matrice B vérifie aussi ces conditions : elle correspond aux arcs $(1,2)$, $(1,3)$, $(2,3)$ et $(3,1)$. La matrice C a un $1$ en position $(1,1)$ : elle comporterait une boucle, donc elle ne convient pas. La matrice D a un coefficient $2$ en position $(1,2)$ : elle traduirait des arcs multiples, donc elle ne convient pas.

**Étape 3 — Conclure.**
Seules les matrices A et B conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ » et la proposition B : « $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Relier la somme des coefficients au nombre d'arcs.**
Comme pour tout graphe orienté, chaque arc contribue pour $1$ au coefficient $m_{ij}$ correspondant à son origine $i$ et à son extrémité $j$. La somme de tous les coefficients de la matrice est donc égale au nombre total d'arcs.

**Étape 2 — Additionner les coefficients de $M$.**
Ligne $1$ : $1+1+0=2$. Ligne $2$ : $0+0+1=1$. Ligne $3$ : $1+0+0=1$. La somme totale vaut $2+1+1=4$.

**Étape 3 — Vérifier en listant les arcs.**
La matrice donne les arcs $1\to 1$ (la boucle), $1\to 2$, $2\to 3$ et $3\to 1$, soit $4$ arcs. Le graphe n'est pas simple à cause de la boucle, mais le comptage reste valable.

> **Conclusion.** Le graphe $G$ possède $\boxed{4}$ arcs.`,
    r`**Étape 1 — Construire les lignes de la matrice.**
Rappelons que $m_{ij}$ est le nombre d'arcs de $i$ vers $j$.
- Ligne $1$ : arcs partant de $1$ : $1\to 2$ et $1\to 3$, donc la ligne est $(0,1,1)$.
- Ligne $2$ : arc $2\to 3$ seulement, donc la ligne est $(0,0,1)$.
- Ligne $3$ : arc $3\to 1$ seulement, donc la ligne est $(1,0,0)$.

**Étape 2 — Assembler la matrice.**
On obtient
$$M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}.$$

**Étape 3 — Éliminer les distracteurs.**
La proposition B omet l'arc $(1,3)$ et ajoute l'arc $(3,2)$ : $m_{13}=0$ et $m_{32}=1$ y sont faux. La proposition C place $1$ en $(1,3)$ au lieu de $(1,2)$ et ajoute $(2,1)$, ce qui ne correspond pas aux arcs. La proposition D ajoute l'arc $(3,2)$, donc $m_{32}=1$ à tort. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Lire chaque arête dans la matrice.**
Pour un graphe non orienté simple, une arête $\{i,j\}$ avec $i\ne j$ donne deux coefficients égaux à $1$ : $m_{ij}=1$ et $m_{ji}=1$. Les autres coefficients sont nuls et la diagonale est nulle.

**Étape 2 — Compter les coefficients égaux à $1$.**
Le graphe possède $m$ arêtes, et chaque arête produit exactement deux coefficients égaux à $1$. Le nombre de coefficients égaux à $1$ est donc $2m$.

**Étape 3 — Vérifier sur un exemple.**
Si $m=3$ arêtes, par exemple $\{1,2\}$, $\{2,3\}$, $\{1,3\}$, la matrice comporte $6$ coefficients égaux à $1$, ce qui correspond à $2\times 3=6$.

> **Conclusion.** Le nombre de coefficients égaux à $1$ est $\boxed{2m}$.`,
    r`**Étape 1 — Compter les arcs du graphe complet orienté.**
Dans le graphe orienté simple complet à $5$ sommets, il y a un arc de $i$ vers $j$ pour chaque couple $(i,j)$ de sommets distincts. Il y a $5$ choix pour l'origine $i$ puis $4$ choix pour l'extrémité $j\ne i$, soit $5\times 4=20$ arcs.

**Étape 2 — Relier au nombre de $1$ dans la matrice.**
Chaque arc donne exactement un coefficient égal à $1$ dans la matrice d'adjacence, à la ligne de son origine et à la colonne de son extrémité. Aucun coefficient n'est égal à $2$ car le graphe est simple.

**Étape 3 — Conclure.**
La matrice comporte donc $20$ coefficients égaux à $1$. On peut aussi dire que ce sont tous les coefficients hors de la diagonale, qui sont au nombre de $5^2-5=20$.

> **Conclusion.** La matrice comporte $\boxed{20}$ coefficients égaux à $1$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le nombre d'arcs est la somme de tous les coefficients de $M$. Ligne $1$ : $0+1+0+1=2$. Ligne $2$ : $0+0+1+0=1$. Ligne $3$ : $1+0+0+0=1$. Ligne $4$ : $0+0+1+0=1$. Total : $2+1+1+1=5$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Le coefficient $m_{31}$ se lit ligne $3$, colonne $1$ : il vaut $1$. Il existe donc bien un arc du sommet $3$ vers le sommet $1$. La proposition B est vraie.

**Étape 3 — Vérifier les propositions C et D.**
Le coefficient $m_{24}$ se lit ligne $2$, colonne $4$ : il vaut $0$, donc la proposition C est fausse. Les coefficients diagonaux $m_{11}$, $m_{22}$, $m_{33}$, $m_{44}$ sont tous nuls : il n'y a aucune boucle, la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le graphe $G$ possède $5$ arcs. » et la proposition B : « Il existe un arc allant du sommet $3$ vers le sommet $1$. »`,
    r`**Étape 1 — Compter les arêtes du graphe complet.**
Dans un graphe non orienté complet à $6$ sommets, chaque sommet est relié aux $5$ autres, et chaque arête est comptée deux fois si l'on part des sommets. Il y a donc $6\times 5/2=15$ arêtes. On peut aussi écrire $\binom{6}{2}=15$.

**Étape 2 — Traduire en coefficients de la matrice.**
La matrice d'adjacence est symétrique, à diagonale nulle : chaque arête $\{i,j\}$ donne deux coefficients égaux à $1$, $m_{ij}$ et $m_{ji}$. Le nombre de $1$ est donc $2\times 15=30$.

**Étape 3 — Vérifier directement.**
La matrice est de taille $6\times 6$, soit $36$ coefficients. Les $6$ coefficients diagonaux sont nuls, et tous les autres, au nombre de $36-6=30$, sont égaux à $1$.

> **Conclusion.** La matrice d'adjacence comporte $\boxed{30}$ coefficients égaux à $1$.`,
    r`**Étape 1 — Relier la somme des coefficients aux arcs.**
Chaque coefficient $m_{ij}$ compte les arcs allant de $i$ vers $j$. En faisant la somme de tous les coefficients de la matrice, on additionne le nombre d'arcs pour tous les couples $(i,j)$ : chaque arc est donc compté exactement une fois. Cette somme est égale au nombre d'arcs du graphe.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est fausse : le nombre de sommets est le nombre de lignes (et de colonnes) de $M$, pas la somme de ses coefficients. La proposition B anticipe le théorème sur les puissances de $M$ : les chemins de longueur $2$ sont comptés par $M^2$, pas par $M$. La proposition C, $r^2$, est le nombre total de coefficients de la matrice, pas leur somme. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « le nombre d'arcs du graphe ».`,
    r`**Étape 1 — Caractériser une matrice d'adjacence de graphe orienté simple.**
Pour un graphe orienté simple à $4$ sommets, chaque coefficient $m_{ij}$ vaut $0$ ou $1$ et la diagonale est nulle : $m_{ii}=0$ pour $i=1,2,3,4$. Tous les autres coefficients, c'est-à-dire ceux situés hors de la diagonale, peuvent être choisis librement égaux à $0$ ou $1$.

**Étape 2 — Compter les coefficients libres.**
La matrice a $4\times 4=16$ coefficients, dont $4$ sont imposés nuls sur la diagonale. Il reste $16-4=12$ coefficients à choisir, soit les $4\times 3=12$ couples ordonnés $(i,j)$ avec $i\ne j$.

**Étape 3 — Dénombrer les choix.**
Pour chacun de ces $12$ coefficients, il y a $2$ possibilités indépendantes : $0$ ou $1$. Le nombre de matrices distinctes est donc $2^{12}=4096$. Chaque matrice correspond à un unique graphe orienté simple sur $S$.

> **Conclusion.** Il existe $\boxed{4096}$ matrices d'adjacence distinctes de graphes orientés simples sur $S=\{1,2,3,4\}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La matrice vérifie $m_{11}=1$ puisque la boucle $(1,1)$ est dans la liste des arcs. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
L'arc $(1,2)$ apparaît deux fois dans la liste. Le coefficient $m_{12}$ compte les arcs de $1$ vers $2$, donc $m_{12}=2$. La proposition B est vraie.

**Étape 3 — Vérifier les propositions C et D.**
La présence d'une boucle $(1,1)$ et d'arcs multiples $(1,2)$ montre que le graphe n'est pas simple : la proposition C est fausse. La somme de tous les coefficients compte tous les arcs : la boucle $(1,1)$ donne $1$, les deux arcs $(1,2)$ donnent $2$ et l'arc $(2,3)$ donne $1$, soit un total de $4$ et non de $3$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $m_{11}=1$ » et la proposition B : « $m_{12}=2$ ».`,
    r`**Étape 1 — Identifier les coefficients d'une matrice de graphe non orienté simple.**
Pour un graphe non orienté simple à $4$ sommets, la matrice d'adjacence est symétrique, à coefficients $0$ ou $1$, et sa diagonale est nulle. Les coefficients situés strictement au-dessus de la diagonale correspondent aux paires $\{i,j\}$ avec $i<j$, au nombre de $\binom{4}{2}=6$.

**Étape 2 — Compter les matrices possibles.**
Chaque arête $\{i,j\}$ est présente ou absente, ce qui donne $2$ choix pour le coefficient $m_{ij}$ et le même choix pour $m_{ji}$ par symétrie. Il y a donc $6$ choix binaires indépendants, d'où $2^6=64$ matrices distinctes.

**Étape 3 — Vérifier.**
On peut aussi partir des $12$ coefficients hors diagonale d'une matrice $4\times4$ et imposer la symétrie $m_{ij}=m_{ji}$ : il reste $6$ coefficients libres, donc $2^6=64$ matrices. Chaque matrice correspond à un unique graphe non orienté simple sur $S$.

> **Conclusion.** Il existe $\boxed{64}$ matrices d'adjacence distinctes de graphes non orientés simples sur $S=\{1,2,3,4\}$.`,
  ],
  "exp-graphes-markov-p2-s4": [
    r`**Étape 1 — Relire la règle de lecture des lignes.**
Pour un graphe orienté de matrice d'adjacence $M=(m_{ij})$, le coefficient $m_{ij}$ compte les arcs allant du sommet $i$ vers le sommet $j$. En fixant $i$ et en sommant sur $j$, on compte donc tous les arcs dont l'origine est $i$ : c'est le degré sortant $d^+(i)$.

**Étape 2 — Éliminer les autres propositions.**
La proposition A décrit la lecture d'une colonne : $\sum_i m_{ij}$ est le degré entrant $d^-(j)$. La proposition C donnerait la somme de toutes les lignes, pas d'une seule. La proposition D n'a pas de sens pour une seule ligne. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « le degré sortant $d^+(i)$ du sommet $i$ ».`,
    r`**Étape 1 — Identifier la ligne à lire.**
Le degré sortant $d^+(2)$ est la somme des coefficients de la ligne $2$ de la matrice d'adjacence. La ligne $2$ de $M$ est $(0,0,1,1)$.

**Étape 2 — Additionner.**
On obtient $0+0+1+1=2$, donc $d^+(2)=2$. Concrètement, les arcs partant du sommet $2$ sont $2\to 3$ et $2\to 4$.

**Étape 3 — Vérifier.**
La somme de la ligne $2$ est bien $2$. Les autres degrés sortants sont $d^+(1)=2$, $d^+(3)=2$ et $d^+(4)=1$, de somme $7$, qui est le nombre total d'arcs du graphe.

> **Conclusion.** Le degré sortant du sommet $2$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier la colonne à lire.**
Le degré entrant $d^-(1)$ est la somme des coefficients de la colonne $1$ de la matrice d'adjacence. La colonne $1$ de $M$ est formée des coefficients $m_{11}=0$, $m_{21}=1$ et $m_{31}=0$.

**Étape 2 — Additionner.**
On obtient $0+1+0=1$, donc $d^-(1)=1$. Le seul arc arrivant en $1$ est l'arc $2\to 1$.

**Étape 3 — Vérifier.**
La somme de la colonne $1$ vaut $1$. Cette matrice est en fait symétrique : les degrés entrants sont égaux aux degrés sortants, et l'on a bien $d^+(1)=1$ pour la ligne $1$, $(0,1,0)$.

> **Conclusion.** Le degré entrant du sommet $1$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Se rappeler la définition du degré sortant.**
Le degré sortant $d^+(i)$ compte les arcs dont l'origine est le sommet $i$. Dans la matrice d'adjacence, ces arcs correspondent aux coefficients de la ligne $i$ : chaque arc de $i$ vers $j$ compte pour $1$ dans $m_{ij}$.

**Étape 2 — Conclure.**
En sommant les coefficients de la ligne $i$, on compte tous les arcs sortant de $i$, donc on obtient $d^+(i)$. Le mot manquant est « sortant ».

**Étape 3 — Vérifier.**
Symétriquement, la somme de la colonne $j$ compte les arcs dont l'extrémité est $j$, c'est-à-dire le degré entrant $d^-(j)$. La lecture de la matrice distingue donc bien les deux notions.

> **Conclusion.** La réponse est « sortant » : la somme de la ligne $i$ de $M$ est le degré sortant $d^+(i)$ du sommet $i$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La ligne $i$ rassemble les coefficients $m_{ij}$, qui comptent les arcs partant de $i$ : leur somme vaut $d^+(i)$. La proposition A est vraie. La colonne $j$ rassemble les coefficients $m_{ij}$ pour $i$ variable, qui comptent les arcs arrivant en $j$ : leur somme vaut $d^-(j)$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La somme de tous les coefficients compte chaque arc une seule fois, par son origine et son extrémité. Elle vaut donc le nombre d'arcs $|\mathcal{A}|$, et non son double. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La somme de la ligne $i$ vaut $d^+(i)$, pas $d^-(i)$ : c'est la colonne $i$ qui donne le degré entrant. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme de la ligne $i$ de $M$ vaut $d^+(i)$. » et la proposition B : « La somme de la colonne $j$ de $M$ vaut $d^-(j)$. »`,
    r`**Étape 1 — Relier le nombre d'arcs à la somme des coefficients.**
Chaque coefficient $m_{ij}$ compte les arcs de $i$ vers $j$. En sommant tous les coefficients de la matrice, on compte chaque arc une fois : le nombre d'arcs est égal à la somme de tous les coefficients de $M$, c'est-à-dire à la somme des sommes des lignes.

**Étape 2 — Calculer la somme de chaque ligne.**
Ligne $1$ : $0+1+1+0=2$. Ligne $2$ : $0+0+1+1=2$. Ligne $3$ : $1+0+0+1=2$. Ligne $4$ : $0+1+0+0=1$.

**Étape 3 — Additionner.**
Le nombre total d'arcs vaut $2+2+2+1=7$. On peut vérifier par les colonnes : $1+2+2+2=7$.

> **Conclusion.** Le graphe $G$ possède $\boxed{7}$ arcs.`,
    r`**Étape 1 — Interpréter les coefficients dans le cas non orienté.**
Pour un graphe non orienté simple, $m_{ij}=1$ si $\{i,j\}$ est une arête et $0$ sinon. La ligne $i$ contient donc un $1$ en colonne $j$ chaque fois qu'une arête relie $i$ à $j$ : c'est exactement une arête incidente à $i$.

**Étape 2 — Faire le lien avec le degré.**
La somme des coefficients de la ligne $i$ compte donc le nombre d'arêtes incidentes au sommet $i$, c'est-à-dire son degré $\deg(i)$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A est vraie aussi, car $M$ est symétrique : la colonne $i$ donne le même résultat. Toutefois, l'énoncé du cours retient la lecture par la ligne, et la proposition C est formulée ainsi. La proposition B, $m_{ii}$, vaut $0$ car le graphe est simple sans boucle. La proposition D n'a pas de rapport avec le degré. La proposition C est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition C : « la somme des coefficients de la ligne $i$ de $M$ ».`,
    r`**Étape 1 — Lire la ligne $2$ de la transposée.**
La matrice $M^{\mathsf{T}}$ s'obtient en échangeant lignes et colonnes de $M$ : le coefficient $(i,j)$ de $M^{\mathsf{T}}$ est $m_{ji}$. La ligne $2$ de $M^{\mathsf{T}}$ est donc formée des coefficients $m_{12}$, $m_{22}$ et $m_{32}$.

**Étape 2 — Calculer la somme.**
Dans $M$, la colonne $2$ est $(1,0,1)$. Sa somme vaut $1+0+1=2$. La somme de la ligne $2$ de $M^{\mathsf{T}}$ est donc $2$.

**Étape 3 — Vérifier.**
Le graphe $G$ a pour arcs $1\to 2$, $2\to 3$ et $3\to 2$. En renversant les arcs, on obtient $2\to 1$, $3\to 2$ et $2\to 3$ : le sommet $2$ est l'origine de deux arcs dans $G'$, donc le degré sortant de $2$ dans $G'$ vaut $2$, ce qui est bien la somme de la ligne $2$ de $M^{\mathsf{T}}$.

> **Conclusion.** La somme de la ligne $2$ de $M^{\mathsf{T}}$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la symmetricité de $M$.**
Pour un graphe non orienté, la matrice d'adjacence vérifie $m_{ij}=m_{ji}$ pour tous $i,j$ : elle est symétrique. Or la somme de la ligne $i$ est $\sum_j m_{ij}$ et la somme de la colonne $i$ est $\sum_j m_{ji}$.

**Étape 2 — Comparer les deux sommes.**
Comme $m_{ij}=m_{ji}$ pour chaque $j$, les deux sommes sont égales. Les deux valent d'ailleurs le degré du sommet $i$.

**Étape 3 — Répondre.**
La réponse est « oui ».

> **Conclusion.** La réponse est « oui » : dans un graphe non orienté, la matrice d'adjacence est symétrique, donc la somme de la ligne $i$ et celle de la colonne $i$ sont égales.`,
    r`**Étape 1 — Examiner la proposition A.**
Le coefficient $(i,j)$ de $M^{\mathsf{T}}$ est $m_{ji}$. La somme de la ligne $i$ de $M^{\mathsf{T}}$ vaut donc $\sum_j m_{ji}$, qui est la somme de la colonne $i$ de $M$. La proposition A est vraie.

**Étape 2 — Examiner la proposition B.**
Dans $G'$, le degré sortant de $i$ est la somme de la ligne $i$ de $M^{\mathsf{T}}$, donc la somme de la colonne $i$ de $M$, qui est le degré entrant de $i$ dans $G$. La proposition B est vraie.

**Étape 3 — Examiner les propositions C et D.**
Renverser les arcs ne change pas leur nombre : la somme de tous les coefficients de $M^{\mathsf{T}}$ est la même que celle de $M$. La proposition C est fausse. Enfin $M^{\mathsf{T}}$ n'est pas toujours symétrique : si $G$ contient $1\to 2$ sans $2\to 1$, alors $M^{\mathsf{T}}$ contient $2\to 1$ sans $1\to 2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme de la ligne $i$ de $M^{\mathsf{T}}$ est égale à la somme de la colonne $i$ de $M$. » et la proposition B : « Le degré sortant de $i$ dans $G'$ est égal au degré entrant de $i$ dans $G$. »`,
    r`**Étape 1 — Calculer $d^+(3)$.**
Le degré sortant $d^+(3)$ est la somme de la ligne $3$ de $M$, soit $(1,1,0)$. On obtient $d^+(3)=1+1+0=2$.

**Étape 2 — Calculer $d^-(3)$.**
Le degré entrant $d^-(3)$ est la somme de la colonne $3$ de $M$. La colonne $3$ est $(0,1,0)$, donc $d^-(3)=0+1+0=1$.

**Étape 3 — Calculer la différence et vérifier.**
On a $d^+(3)-d^-(3)=2-1=1$. Les arcs correspondants sont $3\to 1$, $3\to 2$ pour le départ, et $2\to 3$ pour l'arrivée.

> **Conclusion.** On a $d^+(3)-d^-(3)=\boxed{1}$.`,
    r`**Étape 1 — Relier les arcs renversés aux coefficients.**
Dans $G$, le coefficient $m_{ij}$ compte les arcs allant de $i$ vers $j$. Dans le graphe $G'$ obtenu en renversant tous les arcs, les arcs allant de $i$ vers $j$ sont exactement les arcs de $G$ allant de $j$ vers $i$, en même nombre.

**Étape 2 — Traduire matriciellement.**
Ainsi le coefficient $(i,j)$ de la matrice de $G'$ vaut $m_{ji}$, ce qui est la définition du coefficient $(i,j)$ de la transposée $M^{\mathsf{T}}$. La matrice de $G'$ est donc $M^{\mathsf{T}}$.

**Étape 3 — Éliminer les distracteurs.**
$-M$ aurait des coefficients négatifs, ce qui n'a pas de sens pour une matrice d'adjacence. $M^2$ interviendra pour les chemins de longueur $2$ et pas pour le renversement des arcs. $M^{-1}$ n'existe pas nécessairement et ne décrit pas le renversement. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $M^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Identifier le coefficient demandé.**
Le coefficient situé ligne $1$, colonne $3$ de $M^{\mathsf{T}}$ est le coefficient situé ligne $3$, colonne $1$ de $M$, c'est-à-dire $m_{31}$.

**Étape 2 — Lire $m_{31}$ dans $M$.**
La matrice $M$ a pour ligne $3$ le triplet $(2,1,0)$. Donc $m_{31}=2$.

**Étape 3 — Vérifier concrètement.**
Dans $G$, il y a deux arcs allant de $3$ vers $1$. En renversant les arcs, ces deux arcs vont de $1$ vers $3$ : le coefficient $(1,3)$ de la matrice de $G'$ vaut bien $2$. La matrice transposée de $M$ a pour ligne $1$ le triplet $(0,1,2)$.

> **Conclusion.** Le coefficient ligne $1$, colonne $3$ de $M^{\mathsf{T}}$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer les degrés sortants.**
Les degrés sortants sont les sommes des lignes de $M$ :
$d^+(1)=0+1+1+0=2$, $d^+(2)=0+0+0+1=1$, $d^+(3)=1+0+0+1=2$, $d^+(4)=0+2+1+0=3$.

**Étape 2 — Calculer les degrés entrants.**
Les degrés entrants sont les sommes des colonnes :
$d^-(1)=0+0+1+0=1$, $d^-(2)=1+0+0+2=3$, $d^-(3)=1+0+0+1=2$, $d^-(4)=0+1+1+0=2$.

**Étape 3 — Comparer sommet par sommet.**
Pour $1$ : $2\ne 1$. Pour $2$ : $1\ne 3$. Pour $3$ : $2=2$. Pour $4$ : $3\ne 2$. Un seul sommet, le sommet $3$, vérifie $d^+(v)=d^-(v)$.

> **Conclusion.** Il y a $\boxed{1}$ sommet tel que $d^+(v)=d^-(v)$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La somme de la ligne $1$ de $M$ est $0+1+1+0=2$, donc $d^+(1)=2$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
La somme de la colonne $3$ de $M$ est $m_{13}+m_{23}+m_{33}+m_{43}=1+1+0+1=3$. Ainsi $d^-(3)=3$ et non $2$. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
Dans le graphe renversé, le degré sortant du sommet $3$ est la somme de la ligne $3$ de $M^{\mathsf{T}}$, c'est-à-dire la somme de la colonne $3$ de $M$, qui vaut $3$. La proposition C est vraie. La somme de la ligne $4$ de $M$ vaut $0+0+1+0=1$, donc la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d^+(1)=2$ » et la proposition C : « Dans le graphe obtenu en renversant tous les arcs, le degré sortant du sommet $3$ vaut $3$. »`,
    r`**Étape 1 — Relier la somme des coefficients au nombre d'arêtes.**
Pour un graphe non orienté simple, chaque arête $\{i,j\}$ donne deux coefficients égaux à $1$ dans la matrice : $m_{ij}=1$ et $m_{ji}=1$. La somme de tous les coefficients de $M$ est donc le double du nombre d'arêtes.

**Étape 2 — Appliquer la donnée.**
Cette somme vaut $24$, donc le nombre d'arêtes est $24/2=12$.

**Étape 3 — Vérifier par une autre lecture.**
La somme de toutes les lignes est la somme des degrés des sommets. Pour un graphe à $12$ arêtes, la somme des degrés vaut $2\times 12=24$, ce qui est cohérent. On peut aussi dire que la somme des coefficients de la matrice est $\sum_i \deg(i)=24$.

> **Conclusion.** Le graphe possède $\boxed{12}$ arêtes.`,
    r`**Étape 1 — Relier la ligne de $M'$ à la colonne de $M$.**
Le graphe $G'$ est obtenu en renversant les arcs, donc sa matrice est $M'=M^{\mathsf{T}}$. La somme de la ligne $i$ de $M'$ est donc $\sum_j (M^{\mathsf{T}})_{ij}=\sum_j m_{ji}$, c'est-à-dire la somme de la colonne $i$ de $M$.

**Étape 2 — Interpréter en termes de degrés.**
Cette somme est le degré entrant $d^-(i)$ de $i$ dans $G$, et c'est aussi le degré sortant de $i$ dans $G'$. La proposition B traduit exactement cette égalité.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse en général : la somme de la ligne $i$ de $M$ vaut $d^+(i)$, qui n'est pas toujours égal à $d^-(i)$. La proposition C est fausse car renverser les arcs conserve leur nombre. La proposition D est fausse : $M^{\mathsf{T}}$ n'est pas toujours symétrique.

> **Conclusion.** La bonne réponse est la proposition B : « La somme de la ligne $i$ de $M'$ est égale à la somme de la colonne $i$ de $M$. »`,
    r`**Étape 1 — Utiliser l'égalité des sommes de degrés.**
Dans tout graphe orienté, la somme des degrés sortants est égale à la somme des degrés entrants, et toutes deux valent le nombre d'arcs $|\mathcal{A}|$.

**Étape 2 — Calculer la somme des degrés sortants.**
Les degrés sortants donnés sont $3$, $2$, $2$, $1$ et $0$, de somme $3+2+2+1+0=8$. Le graphe possède donc $8$ arcs, et la somme des degrés entrants vaut $8$.

**Étape 3 — Trouver le degré entrant manquant.**
Les quatre degrés entrants connus ont pour somme $2+2+1+1=6$. Le cinquième degré entrant vaut donc $8-6=2$.

> **Conclusion.** Le cinquième degré entrant vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
En renversant tous les arcs, chaque arc $i\to j$ devient $j\to i$ : le coefficient $(i,j)$ de la nouvelle matrice est l'ancien coefficient $(j,i)$, donc la matrice de $G'$ est $M^{\mathsf{T}}$. La proposition A est vraie. De plus, le degré sortant de $i$ dans $G'$ est la somme de la ligne $i$ de $M^{\mathsf{T}}$, soit la somme de la colonne $i$ de $M$, qui est le degré entrant de $i$ dans $G$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le renversement des arcs est une bijection entre les arcs de $G$ et ceux de $G'$ : le nombre d'arcs est inchangé. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La somme de la ligne $i$ de $M^{\mathsf{T}}$ est la somme de la colonne $i$ de $M$, c'est-à-dire $d^-(i)$. Elle n'est pas nécessairement égale à $d^+(i)$ : si le sommet $i$ reçoit trois arcs et n'en envoie que deux, on a $d^-(i)=3$ et non $2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La matrice d'adjacence de $G'$ est $M^{\mathsf{T}}$. » et la proposition B : « Le degré sortant de $i$ dans $G'$ est égal au degré entrant de $i$ dans $G$. »`,
    r`**Étape 1 — Calculer le nombre total d'arcs par les lignes.**
Chaque ligne de $M$ a pour somme $2$, et il y a $4$ sommets. La somme de tous les coefficients de $M$ vaut donc $4\times 2=8$. C'est le nombre d'arcs du graphe.

**Étape 2 — Utiliser les colonnes.**
La somme de tous les coefficients d'une matrice est aussi égale à la somme des sommes de ses colonnes. Notons $x$ la somme de la colonne $4$. On a
$$1+2+3+x=8.$$

**Étape 3 — Résoudre.**
On obtient $6+x=8$, donc $x=2$. La somme de la colonne $4$ vaut donc $2$, ce qui correspond au degré entrant du sommet $4$.

> **Conclusion.** La somme de la colonne $4$ vaut $\boxed{2}$.`,
  ],
  "exp-graphes-markov-p2-s5": [
    r`**Étape 1 — Relire la définition d'un graphe pondéré.**
Dans un graphe pondéré, chaque arc porte un nombre réel appelé poids. La matrice $W=(w_{ij})$ a pour coefficient $w_{ij}$ le poids de l'arc allant du sommet $i$ vers le sommet $j$, et $0$ s'il n'y a pas d'arc. La ligne est le départ, la colonne l'arrivée.

**Étape 2 — Éliminer les distracteurs.**
La proposition A compte le poids de l'arc de $j$ vers $i$, c'est-à-dire le coefficient $w_{ji}$ de la transposée. La proposition B décrit la matrice d'adjacence du graphe non pondéré, qui compte les arcs. La proposition D est la somme de la ligne $i$, qui donne le poids total sortant du sommet $i$ et non un coefficient isolé. La proposition C est la définition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « le poids de l'arc allant du sommet $i$ vers le sommet $j$ ».`,
    r`**Étape 1 — Localiser le coefficient dans la matrice.**
Le poids de l'arc allant du sommet $2$ vers le sommet $3$ est le coefficient $w_{23}$, situé à la ligne $2$ et à la colonne $3$ de $W$.

**Étape 2 — Lire la matrice.**
La ligne $2$ de $W$ est $(0,0,2)$. Son troisième coefficient est $w_{23}=2$. Le poids de l'arc $2\to 3$ est donc $2$. Les autres coefficients de la ligne $2$ valent $0$, donc il n'y a pas d'arc de $2$ vers $1$ ni de boucle en $2$.

**Étape 3 — Éliminer les distracteurs.**
La valeur $0$ correspondrait à l'absence d'arc. La valeur $3$ est $w_{12}$, le poids de l'arc $1\to 2$. La valeur $5$ est $w_{31}$, le poids de l'arc $3\to 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Relire la définition d'un graphe probabiliste.**
Dans un graphe probabiliste, chaque arc $i\to j$ porte une probabilité $p_{ij}$ appartenant à l'intervalle $[0,1]$, et la somme des probabilités des arcs sortant de chaque sommet $i$ vaut $1$ : $\sum_j p_{ij}=1$. C'est le cas d'école du chapitre : la matrice $W$ est alors une matrice de transition.

**Étape 2 — Éliminer les distracteurs.**
La proposition A, $0$, est impossible puisque les probabilités sortant d'un sommet sont positives ou nulles et ont pour somme $1$. La proposition C, le nombre de sommets, est fausse : la somme vaut $1$ pour chaque sommet. La proposition D est fausse : la propriété doit être vérifiée pour tous les sommets, sans exception. La proposition B est exacte.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Écrire la somme des probabilités sortant du sommet $2$.**
Dans un graphe probabiliste, la somme des poids des arcs sortant de chaque sommet vaut $1$. Pour le sommet $2$, seuls deux arcs sortent : $2\to 1$ et $2\to 2$. Donc $p_{21}+p_{22}=1$.

**Étape 2 — Remplacer et calculer.**
On sait que $p_{21}=0{,}4$. Ainsi $p_{22}=1-0{,}4=0{,}6$. La probabilité de l'arc $2\to 2$ est donc $0{,}6$.

**Étape 3 — Vérifier l'autre sommet.**
Pour le sommet $1$, les probabilités des arcs $1\to 1$ et $1\to 2$ valent $0{,}65$ et $0{,}35$, et $0{,}65+0{,}35=1$. Les deux lignes de la matrice de transition ont bien pour somme $1$.

> **Conclusion.** La probabilité de l'arc $2\to 2$ est $\boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Dans un graphe probabiliste, chaque arc $i\to j$ porte une probabilité $p_{ij}$ telle que $0\le p_{ij}\le 1$, ce qui donne des coefficients dans $[0,1]$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
La définition impose que la somme des probabilités des arcs sortant de chaque sommet $i$ soit égale à $1$ : $\sum_j p_{ij}=1$. C'est exactement la condition pour que la matrice soit une matrice de transition, dont chaque ligne a pour somme $1$. Les propositions B et D sont vraies.

**Étape 3 — Réfuter la proposition C.**
La somme de tous les coefficients de la matrice est la somme des sommes des lignes. Comme il y a $r$ lignes (une par sommet) et que chacune somme à $1$, la somme totale vaut $r$, le nombre de sommets, et non $1$ en général. Par exemple, pour un graphe probabiliste à $3$ sommets, la somme totale des coefficients vaut $3$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « chaque poids est un réel de l'intervalle $[0,1]$ », la proposition B : « la somme des poids des arcs sortant de chaque sommet vaut $1$ » et la proposition D : « sa matrice des poids est une matrice de transition ».`,
    r`**Étape 1 — Repérer les chemins de longueur $2$ de $1$ à $3$.**
Un chemin de longueur $2$ de $1$ à $3$ est de la forme $1\to \ell\to 3$ pour un sommet intermédiaire $\ell$. D'après les coefficients de $W$, les arcs partant de $1$ sont $1\to 2$ (poids $3$) et $1\to 3$ (poids $1$) ; les arcs arrivant en $3$ sont $2\to 3$ (poids $2$) et $1\to 3$ (poids $1$).

**Étape 2 — Calculer le poids de chaque chemin.**
Le seul chemin de longueur $2$ de $1$ à $3$ qui utilise deux arcs existants est $1\to 2\to 3$, de poids $3\times 2=6$. Les autres possibilités font intervenir un arc absent, de poids $0$.

**Étape 3 — Retrouver par la formule de $W^2$.**
On a $(W^2)_{13}=w_{11}w_{13}+w_{12}w_{23}+w_{13}w_{33}=0\times 1+3\times 2+1\times 0=6$. Le poids total est bien $6$.

> **Conclusion.** Le poids total des chemins de longueur $2$ de $1$ à $3$ est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier les coefficients.**
Tous les coefficients de $W$ sont dans $[0,1]$ : on lit $0$, $\frac{1}{3}$, $\frac{2}{3}$, $\frac{1}{2}$, $\frac{1}{4}$. La première condition d'un graphe probabiliste est remplie.

**Étape 2 — Vérifier les sommes des lignes.**
Ligne $1$ : $0+\frac{1}{3}+\frac{2}{3}=1$. Ligne $2$ : $\frac{1}{2}+\frac{1}{2}+0=1$. Ligne $3$ : $\frac{1}{4}+\frac{1}{4}+\frac{1}{2}=1$. Chaque somme des poids sortant d'un sommet vaut $1$ : la matrice est bien une matrice de transition. La proposition A est exacte.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : une matrice de transition n'a aucune raison d'être symétrique, et ce n'est pas une condition demandée. C est fausse : la condition porte sur les lignes (départ), pas sur les colonnes (arrivée). D est fausse : la somme totale vaut $3$, ce qui est normal puisqu'il y a $3$ lignes de somme $1$ ; ce n'est pas un critère de refus.

> **Conclusion.** La bonne réponse est la proposition A : « Oui, car chaque coefficient est dans $[0,1]$ et chaque ligne a pour somme $1$. ».`,
    r`**Étape 1 — Interpréter le coefficient $(W^2)_{11}$.**
Le coefficient $(W^2)_{11}$ est la somme des poids des chemins de longueur $2$ allant de $1$ vers $1$. Un tel chemin est de la forme $1\to \ell\to 1$ : il passe par $\ell=1$, $\ell=2$ ou $\ell=3$. Le poids de chaque chemin est le produit des poids de ses arcs.

**Étape 2 — Calculer chaque terme.**
Par $\ell=1$ : $1\to 1\to 1$ a pour poids $0{,}2\times 0{,}2=0{,}04$.
Par $\ell=2$ : $1\to 2\to 1$ a pour poids $0{,}5\times 0{,}1=0{,}05$.
Par $\ell=3$ : $1\to 3\to 1$ a pour poids $0{,}3\times 0{,}4=0{,}12$.

**Étape 3 — Additionner.**
On obtient $(W^2)_{11}=0{,}04+0{,}05+0{,}12=0{,}21$. C'est la probabilité, en partant du sommet $1$, de se retrouver au sommet $1$ après deux étapes.

> **Conclusion.** La probabilité demandée est $\boxed{0{,}21}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le coefficient $w_{ij}$ est le poids de l'arc allant de $i$ vers $j$. Ici $w_{12}=2$ : le poids de l'arc $1\to 2$ est $2$, donc A est vraie. En revanche $w_{21}=3$ et non $2$ : le poids de l'arc $2\to 1$ vaut $3$, donc B est fausse.

**Étape 2 — Vérifier la proposition C.**
Le chemin $1\to 2\to 1$ emprunte l'arc $1\to 2$ de poids $2$, puis l'arc $2\to 1$ de poids $3$. Son poids est le produit $2\times 3=6$. La proposition C est vraie.

**Étape 3 — Calculer $(W^2)_{11}$.**
On a $(W^2)_{11}=w_{11}w_{11}+w_{12}w_{21}=0\times 0+2\times 3=6$, qui est le poids total du seul chemin de longueur $2$ allant de $1$ à $1$. Ce n'est pas $0$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le poids de l'arc $1\to 2$ est $2$ » et la proposition C : « le poids du chemin $1\to 2\to 1$ est $6$ ».`,
    r`**Étape 1 — Identifier les chemins de longueur $2$ de $1$ à $1$.**
Un tel chemin est de la forme $1\to \ell\to 1$. D'après $W$, les arcs partant de $1$ sont la boucle $1\to 1$ de poids $1$ et l'arc $1\to 2$ de poids $2$. Les arcs arrivant en $1$ sont la boucle $1\to 1$ de poids $1$ et l'arc $3\to 1$ de poids $0$ (absent).

**Étape 2 — Calculer le poids de chaque chemin.**
Chemin $1\to 1\to 1$ : poids $1\times 1=1$. Chemin $1\to 2\to 1$ : poids $2\times 3=6$ (l'arc $2\to 1$ a pour poids $w_{21}=3$). Chemin $1\to 3\to 1$ : l'arc $1\to 3$ est absent (poids $0$), donc le poids est $0$.

**Étape 3 — Additionner.**
On obtient $(W^2)_{11}=1+6+0=7$. On retrouve aussi ce résultat par le produit de matrices : $(W^2)_{11}=w_{11}w_{11}+w_{12}w_{21}+w_{13}w_{31}=1\times 1+2\times 3+0\times 0=7$.

> **Conclusion.** On a $(W^2)_{11}=\boxed{7}$.`,
    r`**Étape 1 — Écrire la formule du coefficient $(W^2)_{13}$.**
Le coefficient $(W^2)_{13}$ est la somme des poids des chemins de longueur $2$ allant de $1$ vers $3$. Par la formule du produit, $(W^2)_{13}=w_{11}w_{13}+w_{12}w_{23}+w_{13}w_{33}$.

**Étape 2 — Lire les coefficients utiles.**
Dans $W$, on lit $w_{11}=1$, $w_{13}=0$, $w_{12}=2$, $w_{23}=3$ et $w_{33}=1$. Le chemin $1\to 2\to 3$ a pour poids $2\times 3=6$ ; les chemins passant par $1$ ou par $3$ utilisent l'arc $1\to 3$ ou la boucle $3\to 3$ avec un poids nul pour l'un des tronçons.

**Étape 3 — Calculer et éliminer.**
$(W^2)_{13}=1\times 0+2\times 3+0\times 1=0+6+0=6$. La proposition D est la bonne. La valeur $2$ est $w_{12}$, la valeur $3$ est $w_{23}$, et $5$ ne correspond à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Interpréter $(W^2)_{12}$.**
Le coefficient $(W^2)_{12}$ est la somme des poids des chemins de longueur $2$ allant de $1$ vers $2$, c'est-à-dire la probabilité d'être au sommet $2$ après deux étapes en partant de $1$. Les chemins passent par un intermédiaire $\ell=1,2,3$.

**Étape 2 — Calculer chaque terme.**
$(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}+w_{13}w_{32}$.
On lit $w_{11}=0{,}1$, $w_{12}=0{,}6$, $w_{22}=0{,}4$, $w_{13}=0{,}3$ et $w_{32}=0{,}2$.
Donc $(W^2)_{12}=0{,}1\times 0{,}6+0{,}6\times 0{,}4+0{,}3\times 0{,}2=0{,}06+0{,}24+0{,}06$.

**Étape 3 — Additionner.**
On obtient $(W^2)_{12}=0{,}36$. La probabilité, en partant de $1$, d'être en $2$ après deux étapes est donc $0{,}36$.

> **Conclusion.** La probabilité demandée est $\boxed{0{,}36}$.`,
    r`**Étape 1 — Calculer $(W^2)_{11}$.**
On a $(W^2)_{11}=w_{11}w_{11}+w_{12}w_{21}+w_{13}w_{31}$. Avec $W=\begin{pmatrix} 0 & 2 & 1 \\ 3 & 0 & 0 \\ 0 & 4 & 0 \end{pmatrix}$, on obtient $0\times 0+2\times 3+1\times 0=6$. La proposition A est vraie.

**Étape 2 — Calculer $(W^2)_{23}$ et $(W^2)_{31}$.**
$(W^2)_{23}=w_{21}w_{13}+w_{22}w_{23}+w_{23}w_{33}=3\times 1+0\times 0+0\times 0=3$, et non $0$ : la proposition B est fausse.
$(W^2)_{31}=w_{31}w_{11}+w_{32}w_{21}+w_{33}w_{31}=0\times 0+4\times 3+0\times 0=12$. La proposition C est vraie.

**Étape 3 — Calculer $(W^2)_{12}$.**
$(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}+w_{13}w_{32}=0\times 2+2\times 0+1\times 4=4$, et non $0$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le coefficient $(W^2)_{11}$ vaut $6$ » et la proposition C : « le coefficient $(W^2)_{31}$ vaut $12$ ».`,
    r`**Étape 1 — Recenser les chemins de longueur $2$.**
La matrice $W=\begin{pmatrix} 0 & 2 & 0 \\ 0 & 0 & 5 \\ 3 & 0 & 0 \end{pmatrix}$ correspond aux arcs $1\to 2$ (poids $2$), $2\to 3$ (poids $5$) et $3\to 1$ (poids $3$). Chaque sommet a un seul arc sortant, donc il y a exactement trois chemins de longueur $2$.

**Étape 2 — Calculer le poids de chaque chemin.**
$1\to 2\to 3$ : poids $2\times 5=10$.
$2\to 3\to 1$ : poids $5\times 3=15$.
$3\to 1\to 2$ : poids $3\times 2=6$.

**Étape 3 — Additionner.**
Le poids total de tous les chemins de longueur $2$ vaut $10+15+6=31$. On peut aussi calculer $W^2=\begin{pmatrix} 0 & 0 & 10 \\ 15 & 0 & 0 \\ 0 & 6 & 0 \end{pmatrix}$ et sommer tous ses coefficients : $10+15+6=31$.

> **Conclusion.** Le poids total de tous les chemins de longueur $2$ est $\boxed{31}$.`,
    r`**Étape 1 — Interpréter $(W^2)_{ij}$ dans un graphe probabiliste.**
Dans un graphe probabiliste de matrice de transition $W$, le coefficient $w_{i\ell}$ est la probabilité de l'arc $i\to \ell$. Le coefficient $(W^2)_{ij}=\sum_\ell w_{i\ell}w_{\ell j}$ est la somme des produits $w_{i\ell}w_{\ell j}$, c'est-à-dire la somme des probabilités de tous les chemins de longueur $2$ allant de $i$ vers $j$.

**Étape 2 — Relier à une probabilité d'état.**
Chaque chemin $i\to\ell\to j$ a pour probabilité le produit des probabilités de ses arcs. En sommant sur les intermédiaires $\ell$, on obtient la probabilité d'être en $j$ après deux étapes en partant de $i$. La proposition B est exacte.

**Étape 3 — Éliminer les distracteurs.**
La proposition A est mal formulée : « être en $i$ au départ et en $j$ après deux étapes » ne correspond pas à une probabilité conditionnelle de départ $i$. La proposition C est fausse : $(W^2)_{ij}$ est une somme de probabilités, pas un nombre de chemins (c'est le rôle de la matrice d'adjacence non pondérée). La proposition D est fausse : la probabilité de l'arc $i\to j$ est $w_{ij}$, pas $(W^2)_{ij}$.

> **Conclusion.** La bonne réponse est la proposition B : « la somme des probabilités de tous les chemins de longueur $2$ allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Écrire $(W^2)_{11}$.**
Pour $W=\begin{pmatrix} 0 & a \\ 1-a & 0 \end{pmatrix}$, le coefficient $(W^2)_{11}$ est la somme des poids des chemins de longueur $2$ allant de $1$ vers $1$. Par la formule du produit, $(W^2)_{11}=w_{11}w_{11}+w_{12}w_{21}$.

**Étape 2 — Remplacer par les coefficients.**
On a $w_{11}=0$, $w_{12}=a$ et $w_{21}=1-a$. Donc $(W^2)_{11}=0\times 0+a(1-a)=a(1-a)$. Le seul chemin de longueur $2$ de $1$ à $1$ est $1\to 2\to 1$, de poids $a\times(1-a)$.

**Étape 3 — Vérifier sur une valeur.**
Pour $a=\frac{1}{2}$, la matrice est $W=\begin{pmatrix} 0 & \frac{1}{2} \\ \frac{1}{2} & 0 \end{pmatrix}$ et $W^2=\begin{pmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{4} \end{pmatrix}$. La formule donne $a(1-a)=\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$, ce qui est cohérent.

> **Conclusion.** On a $(W^2)_{11}=\boxed{a(1-a)}$.`,
    r`**Étape 1 — Calculer $(W^2)_{12}$.**
On a $(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}+w_{13}w_{32}$. Avec la première ligne $(0{,}2,\,0{,}5,\,0{,}3)$ et la deuxième colonne $(0{,}5,\,0{,}1,\,0{,}3)$, on obtient $0{,}2\times 0{,}5+0{,}5\times 0{,}1+0{,}3\times 0{,}3=0{,}1+0{,}05+0{,}09=0{,}24$.

**Étape 2 — Calculer $(W^2)_{21}$.**
On a $(W^2)_{21}=w_{21}w_{11}+w_{22}w_{21}+w_{23}w_{31}$. Avec la deuxième ligne $(0{,}4,\,0{,}1,\,0{,}5)$ et la première colonne $(0{,}2,\,0{,}4,\,0{,}3)$, on obtient $0{,}4\times 0{,}2+0{,}1\times 0{,}4+0{,}5\times 0{,}3=0{,}08+0{,}04+0{,}15=0{,}27$.

**Étape 3 — Additionner.**
On obtient $(W^2)_{12}+(W^2)_{21}=0{,}24+0{,}27=0{,}51$. Ce n'est pas la même valeur que $(W^2)_{12}$ seul, car $W^2$ n'a pas de raison d'être symétrique.

> **Conclusion.** On a $(W^2)_{12}+(W^2)_{21}=\boxed{0{,}51}$.`,
    r`**Étape 1 — Recenser les chemins de longueur $3$ de $1$ à $4$.**
La matrice $W$ donne les arcs : $1\to 2$ (poids $2$), $1\to 4$ (poids $1$), $2\to 1$ (poids $3$), $2\to 3$ (poids $1$), $3\to 2$ (poids $1$), $3\to 4$ (poids $2$), $4\to 1$ (poids $4$) et $4\to 3$ (poids $5$). Un chemin de longueur $3$ de $1$ à $4$ est de la forme $1\to a\to b\to 4$. Les possibilités sont $a\in\{2,4\}$ et $b\in\{1,3\}$, ce qui donne quatre chemins.

**Étape 2 — Calculer le poids de chaque chemin.**
$1\to 2\to 1\to 4$ : $2\times 3\times 1=6$.
$1\to 2\to 3\to 4$ : $2\times 1\times 2=4$.
$1\to 4\to 1\to 4$ : $1\times 4\times 1=4$.
$1\to 4\to 3\to 4$ : $1\times 5\times 2=10$.

**Étape 3 — Additionner.**
Le poids total vaut $6+4+4+10=24$. On peut aussi calculer $W^2$ puis multiplier par $W$ : les coefficients $(W^2)_{11}=10$ et $(W^2)_{13}=7$ donnent $(W^3)_{14}=10\times 1+7\times 2=24$.

> **Conclusion.** Le poids total des chemins de longueur $3$ de $1$ à $4$ est $\boxed{24}$.`,
    r`**Étape 1 — Rappeler le critère.**
Une matrice est une matrice de transition d'un graphe probabiliste si tous ses coefficients sont dans $[0,1]$ et si la somme des coefficients de chacune de ses lignes vaut $1$.

**Étape 2 — Tester chaque matrice.**
A : ligne $1$ : $\frac{1}{2}+\frac{1}{2}=1$ ; ligne $2$ : $\frac{1}{5}+\frac{4}{5}=1$, tous les coefficients sont dans $[0,1]$ : A convient.
B : ligne $1$ : $0{,}4+0{,}4=0{,}8\ne 1$ et ligne $2$ : $0{,}6+0{,}6=1{,}2$ : B ne convient pas.
C : ligne $1$ : $\frac{1}{3}+\frac{1}{3}+\frac{1}{3}=1$ ; ligne $2$ : $0+\frac{1}{2}+\frac{1}{2}=1$ ; ligne $3$ : $\frac{1}{4}+\frac{1}{4}+\frac{1}{2}=1$ : C convient.
D : le coefficient $2$ n'appartient pas à $[0,1]$ (et la seconde ligne somme à $2$) : D ne convient pas.

**Étape 3 — Conclure.**
Seules les matrices A et C sont des matrices de transition.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{5} & \frac{4}{5} \end{pmatrix}$ » et la proposition C : « $\begin{pmatrix} \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \\ 0 & \frac{1}{2} & \frac{1}{2} \\ \frac{1}{4} & \frac{1}{4} & \frac{1}{2} \end{pmatrix}$ ».`,
    r`**Étape 1 — Interpréter $(W^2)_{22}$.**
Le coefficient $(W^2)_{22}$ est la somme des poids des chemins de longueur $2$ allant de $2$ vers $2$. Il représente la probabilité, en partant du sommet $2$, d'être encore au sommet $2$ après deux étapes. Un tel chemin est de la forme $2\to \ell\to 2$.

**Étape 2 — Calculer chaque terme.**
En passant par $\ell=1$ : le chemin $2\to 1\to 2$ a pour poids $w_{21}\times w_{12}=0{,}6\times 0{,}3=0{,}18$.
En passant par $\ell=2$ : le chemin $2\to 2\to 2$ a pour poids $w_{22}\times w_{22}=0{,}4\times 0{,}4=0{,}16$.

**Étape 3 — Additionner et vérifier.**
On obtient $(W^2)_{22}=0{,}18+0{,}16=0{,}34$. On contrôle aussi que la ligne $2$ de $W$ a pour somme $0{,}6+0{,}4=1$, donc $W$ est bien une matrice de transition.

> **Conclusion.** La probabilité demandée est $\boxed{0{,}34}$.`,
  ],
  "exp-graphes-markov-p3-s0": [
    r`**Étape 1 — Énoncer le théorème.**
Soit $G$ un graphe à $r$ sommets de matrice d'adjacence $M$. Pour tout entier $k\in\mathbb{N}$ et tous sommets $i,j$, le coefficient $(M^k)_{ij}$ est égal au nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. Les sommets et les arcs peuvent se répéter dans ces chemins.

**Étape 2 — Éliminer les autres propositions.**
La proposition A décrit le cas $k=1$ seulement. La proposition B parle de poids, ce qui concerne les graphes pondérés et non le nombre de chemins. La proposition D compte les chemins partant de $i$ sans fixer l'arrivée : c'est la somme de la ligne $i$ de $M^k$, pas un coefficient isolé. Seule la proposition C correspond au théorème.

> **Conclusion.** La bonne réponse est la proposition C : « le nombre de chemins de longueur $k$ allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Interpréter $(M^2)_{13}$.**
D'après le théorème, $(M^2)_{13}$ est le nombre de chemins de longueur $2$ allant du sommet $1$ vers le sommet $3$. Les arcs du graphe se lisent dans $M$ : $1\to 2$, $1\to 3$, $2\to 3$ et $3\to 1$.

**Étape 2 — Lister les chemins de longueur $2$ de $1$ à $3$.**
Un tel chemin s'écrit $1\to \ell\to 3$. Depuis $1$, on peut aller en $2$ ou en $3$.
- $1\to 2\to 3$ : l'arc $2\to 3$ existe, donc ce chemin convient.
- $1\to 3\to 3$ : il n'y a pas de boucle en $3$, donc ce chemin n'existe pas.

**Étape 3 — Vérifier par le calcul.**
$(M^2)_{13}=m_{11}m_{13}+m_{12}m_{23}+m_{13}m_{33}=0\times 1+1\times 1+1\times 0=1$. Il y a bien un seul chemin.

> **Conclusion.** On a $(M^2)_{13}=\boxed{1}$.`,
    r`**Étape 1 — Interpréter $(M^3)_{11}$.**
Le coefficient $(M^3)_{11}$ est le nombre de chemins de longueur $3$ allant de $1$ à $1$, c'est-à-dire de circuits de longueur $3$ passant par $1$. Les arcs sont $1\to 2$, $1\to 3$, $2\to 3$ et $3\to 1$.

**Étape 2 — Chercher les circuits.**
En partant de $1$, suivons $1\to 2$ : depuis $2$, l'unique arc est $2\to 3$, puis depuis $3$ l'unique arc est $3\to 1$. On obtient le circuit $1\to 2\to 3\to 1$. Si l'on part par $1\to 3$, on revient en $1$ en un pas, puis il reste un arc à parcourir pour revenir en $1$ : c'est impossible car il n'y a pas de boucle.

**Étape 3 — Vérifier par $M^2$.**
On calcule $M^2=\begin{pmatrix} 1 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, puis $(M^3)_{11}=1\times 0+0\times 0+1\times 1=1$. Un seul chemin convient : $1\to 2\to 3\to 1$.

> **Conclusion.** On a $(M^3)_{11}=\boxed{1}$.`,
    r`**Étape 1 — Calculer $M^0$.**
Pour $k=0$, le théorème indique que $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon : la matrice $M^0$ est la matrice identité $I_r$. En effet, $M^0$ est le produit vide de matrices, égal à l'identité.

**Étape 2 — Interpréter le coefficient diagonal.**
$(M^0)_{ii}=1$ compte l'unique chemin de longueur $0$ allant de $i$ à $i$, c'est-à-dire le chemin vide réduit au seul sommet $i$.

**Étape 3 — Répondre.**
Le coefficient diagonal $(M^0)_{ii}$ vaut donc $1$ pour tout sommet $i$.

> **Conclusion.** La réponse est « 1 » : pour tout sommet $i$, $(M^0)_{ii}=1$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $k=0$, $M^0=I_r$ et le coefficient de l'identité vaut $1$ si $i=j$ et $0$ sinon. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Pour $k=1$, $(M^1)_{ij}=m_{ij}$ est le nombre d'arcs allant de $i$ vers $j$, donc la proposition B est vraie. Pour $k=2$, le théorème donne $(M^2)_{ij}$ égal au nombre de chemins de longueur $2$ de $i$ vers $j$ : la proposition D est vraie.

**Étape 3 — Vérifier la proposition C.**
Dans le théorème, les sommets et les arcs d'un chemin peuvent se répéter : c'est écrit dans la définition d'un chemin. La proposition C est donc fausse, car elle ajoute une interdiction qui n'existe pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon. », la proposition B : « $(M^1)_{ij}$ est le nombre d'arcs allant de $i$ vers $j$. » et la proposition D : « $(M^2)_{ij}$ est le nombre de chemins de longueur $2$ allant de $i$ vers $j$. »`,
    r`**Étape 1 — Interpréter $(M^3)_{12}$.**
D'après le théorème, $(M^3)_{12}$ est le nombre de chemins de longueur $3$ allant de $1$ à $2$. Le graphe étant non orienté, les arêtes sont $\{1,2\}$ et $\{2,3\}$, et la matrice est symétrique.

**Étape 2 — Lister les chemins de longueur $3$ de $1$ à $2$.**
Un chemin $1\to v_1\to v_2\to 2$ doit arriver en $2$ : son avant-dernier sommet $v_2$ est voisin de $2$, donc $v_2=1$ ou $v_2=3$.
- Si $v_2=1$ : il faut un chemin de longueur $2$ de $1$ à $1$, qui est $1\to 2\to 1$. On obtient $1\to 2\to 1\to 2$.
- Si $v_2=3$ : il faut un chemin de longueur $2$ de $1$ à $3$, qui est $1\to 2\to 3$. On obtient $1\to 2\to 3\to 2$.
Il y a donc $2$ chemins.

**Étape 3 — Vérifier par le calcul.**
On a $M^2=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}$ et $(M^3)_{12}=1\times 1+0\times 0+1\times 1=2$.

> **Conclusion.** On a $(M^3)_{12}=\boxed{2}$.`,
    r`**Étape 1 — Appliquer le théorème au rang $k=1$.**
Pour $k=1$, le coefficient $(M^1)_{ij}$ est le nombre de chemins de longueur $1$ allant de $i$ vers $j$. Un chemin de longueur $1$ est exactement un arc reliant $i$ à $j$.

**Étape 2 — Identifier ce nombre.**
Par définition de la matrice d'adjacence, le nombre d'arcs allant de $i$ vers $j$ est $m_{ij}$. On a donc simplement $(M^1)_{ij}=m_{ij}$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B décrit la matrice identité $M^0$, pas $M^1$. La proposition C compte tous les chemins partant de $i$, ce qui correspond à la somme de la ligne $i$ de $M$. La proposition D est fausse : si aucun arc ne relie $i$ à $j$, alors $m_{ij}=0$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $m_{ij}$, le nombre d'arcs allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Interpréter $(M^2)_{11}$.**
Le coefficient $(M^2)_{11}$ est le nombre de chemins de longueur $2$ allant de $1$ à $1$, en tenant compte du nombre d'arcs entre chaque paire de sommets. Ici $m_{12}=2$ : il y a deux arcs allant de $1$ vers $2$, et $m_{21}=1$ : un arc de $2$ vers $1$.

**Étape 2 — Compter les chemins.**
Un chemin de longueur $2$ de $1$ à $1$ est de la forme $1\to \ell\to 1$. Le seul sommet intermédiaire possible est $\ell=2$ (pas de boucle en $1$). Pour chaque choix du premier arc parmi les $2$ arcs $1\to 2$, il y a $1$ choix pour l'arc $2\to 1$. Il y a donc $2\times 1=2$ chemins.

**Étape 3 — Vérifier par le calcul.**
$(M^2)_{11}=m_{11}m_{11}+m_{12}m_{21}=0\times 0+2\times 1=2$. La matrice $M=\begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$ donne $M^2=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$.

> **Conclusion.** On a $(M^2)_{11}=\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour tout entier $k\in\mathbb{N}$ et tous sommets $i,j$, le coefficient $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant de $i$ vers $j$. Un chemin de longueur $k$ est une suite d'arcs $v_0\to v_1\to\cdots\to v_k$ avec $v_0=i$ et $v_k=j$.

**Étape 2 — Répondre.**
Le mot qui complète la phrase est « chemins ».

**Étape 3 — Vérifier sur un exemple.**
Pour $k=2$ et le graphe d'arcs $1\to 2$, $2\to 3$, $1\to 3$, on a $(M^2)_{13}=1$ car un seul chemin de longueur $2$ va de $1$ à $3$, le chemin $1\to 2\to 3$.

> **Conclusion.** La réponse est « chemins » : $(M^k)_{ij}$ compte le nombre de chemins de longueur $k$ allant de $i$ vers $j$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $k=0$, le théorème donne $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon : c'est exactement la matrice identité $I_r$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
$(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$. S'il n'y en a aucun, ce nombre vaut $0$ : la proposition B est vraie. En revanche, plusieurs chemins distincts peuvent relier $i$ à $j$, et le coefficient les compte tous : il peut donc être supérieur à $1$. La proposition D est vraie et la proposition C est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M^0$ est la matrice identité $I_r$. », la proposition B : « $(M^2)_{ij}=0$ signifie qu'aucun chemin de longueur $2$ ne relie $i$ à $j$. » et la proposition D : « $(M^k)_{ij}$ peut être supérieur à $1$ si plusieurs chemins conviennent. »`,
    r`**Étape 1 — Relier le nombre demandé à la matrice.**
Le nombre de chemins de longueur $2$ partant du sommet $1$, toutes arrivées confondues, est la somme des coefficients de la ligne $1$ de $M^2$ : $(M^2)_{11}+(M^2)_{12}+(M^2)_{13}$.

**Étape 2 — Calculer $M^2$.**
Avec $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$, on obtient
$$M^2=\begin{pmatrix} 1 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}.$$
Par exemple $(M^2)_{11}=m_{13}m_{31}=1$ et $(M^2)_{13}=m_{12}m_{23}=1$.

**Étape 3 — Sommer la ligne $1$ et vérifier.**
La somme vaut $1+0+1=2$. Concrètement, les chemins de longueur $2$ partant de $1$ sont $1\to 3\to 1$ et $1\to 2\to 3$.

> **Conclusion.** Il y a $\boxed{2}$ chemins de longueur $2$ partant du sommet $1$.`,
    r`**Étape 1 — Appliquer le théorème pour $k=0$.**
Pour $k=0$, $(M^0)_{ij}$ vaut $1$ si $i=j$ et $0$ sinon, car il existe un unique chemin vide de $i$ vers $i$ et aucun de $i$ vers $j$ si $i\ne j$. Cette matrice est la matrice identité $I_r$.

**Étape 2 — Reconnaître la bonne proposition.**
La matrice identité $I_r$ est la proposition B. La matrice nulle (A) ne conviendrait pas car ses coefficients diagonaux sont nuls. La matrice $M$ (C) correspond à $M^1$, pas à $M^0$. La matrice toute remplie de $1$ (D) ne correspond à aucune puissance en général.

> **Conclusion.** La bonne réponse est la proposition B : « la matrice identité $I_r$ ».`,
    r`**Étape 1 — Relier le nombre demandé à la matrice.**
Le nombre de chemins de longueur $3$ partant du sommet $3$, toutes arrivées confondues, est la somme des coefficients de la ligne $3$ de $M^3$.

**Étape 2 — Calculer $M^2$ puis $M^3$.**
Avec $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 1 & 0 \end{pmatrix}$, on trouve
$$M^2=\begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix},$$
puis
$$M^3=M^2M=\begin{pmatrix} 1 & 2 & 2 \\ 2 & 1 & 0 \\ 2 & 2 & 1 \end{pmatrix}.$$
La ligne $3$ de $M^3$ est donc $(2,2,1)$.

**Étape 3 — Sommer et vérifier.**
La somme vaut $2+2+1=5$. Concrètement, les cinq chemins de longueur $3$ partant de $3$ sont $3\to 1\to 2\to 1$, $3\to 1\to 3\to 1$, $3\to 1\to 3\to 2$, $3\to 2\to 1\to 2$ et $3\to 2\to 1\to 3$.

> **Conclusion.** Il y a $\boxed{5}$ chemins de longueur $3$ partant du sommet $3$.`,
    r`**Étape 1 — Relier le nombre demandé à la matrice.**
Le nombre de chemins de longueur $2$ partant du sommet $1$ est la somme de la ligne $1$ de $M^2$.

**Étape 2 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$, on obtient
$$M^2=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}.$$
En effet, $(M^2)_{11}=m_{12}m_{21}+m_{13}m_{31}=1+1=2$ et $(M^2)_{12}=m_{11}m_{12}+m_{12}m_{22}+m_{13}m_{32}=0+0+1=1$.

**Étape 3 — Sommer la ligne $1$.**
La somme vaut $2+1+1=4$. Les chemins correspondants sont $1\to 2\to 1$, $1\to 3\to 1$, $1\to 2\to 3$ et $1\to 3\to 2$.

> **Conclusion.** Il y a $\boxed{4}$ chemins de longueur $2$ partant du sommet $1$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On a $(M^2)_{13}=m_{11}m_{13}+m_{12}m_{23}+m_{13}m_{33}=0\times 1+1\times 1+1\times 0=1$. Cela correspond au chemin $1\to 2\to 3$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
$(M^2)_{21}=m_{21}m_{11}+m_{22}m_{21}+m_{23}m_{31}=0+0+1\times 1=1$, ce qui correspond au chemin $2\to 3\to 1$. La proposition B est vraie. En revanche, $(M^2)_{12}=m_{11}m_{12}+m_{12}m_{22}+m_{13}m_{32}=0+0+1\times 0=0$ : aucun chemin de longueur $2$ ne va de $1$ à $2$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
On a calculé $M^2$ : sa première ligne est $(1,0,1)$. Alors $(M^3)_{11}=1\times m_{11}+0\times m_{21}+1\times m_{31}=1\times 0+0\times 0+1\times 1=1$. Cela correspond au circuit $1\to 2\to 3\to 1$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(M^2)_{13}=1$ », la proposition B : « $(M^2)_{21}=1$ » et la proposition D : « $(M^3)_{11}=1$ ».`,
    r`**Étape 1 — Calculer $M^2$.**
On a
$$M^2=\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer $M^3$.**
En multipliant $M^2$ par $M$ :
$$M^3=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}.$$

**Étape 3 — Calculer $M^4$ et lire le coefficient.**
$$M^4=M^3M=\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}.$$
Le coefficient $(M^4)_{12}$ vaut donc $3$. Interprétation : il y a $3$ chemins de longueur $4$ allant de $1$ à $2$.

> **Conclusion.** On a $(M^4)_{12}=\boxed{3}$.`,
    r`**Étape 1 — Relire l'hérédité de la démonstration.**
On suppose que, pour un entier $k\ge 1$, $(M^k)_{i\ell}$ compte les chemins de longueur $k$ de $i$ vers $\ell$. Un chemin de longueur $k+1$ de $i$ vers $j$ s'écrit $i=s_0\to s_1\to\cdots\to s_k\to s_{k+1}=j$.

**Étape 2 — Identifier le rôle de $\ell$.**
Le sommet $s_k=\ell$ est le sommet situé juste avant l'arrivée $j$ : c'est l'avant-dernier sommet du chemin. Le chemin se scinde de façon unique en un chemin de longueur $k$ de $i$ vers $\ell$, suivi de l'arc $\ell\to j$.

**Étape 3 — Conclure.**
Le nombre de chemins pour un $\ell$ fixé est $(M^k)_{i\ell}\,m_{\ell j}$, et la somme sur $\ell$ donne $(M^{k+1})_{ij}$. Le sommet $\ell$ est donc l'avant-dernier sommet du chemin.

> **Conclusion.** La bonne réponse est la proposition D : « l'avant-dernier sommet du chemin ».`,
    r`**Étape 1 — Écrire la matrice d'adjacence.**
Dans le graphe non orienté complet à quatre sommets, chaque sommet est relié aux trois autres. La matrice d'adjacence est donc $M=J-I_4$, où $J$ est la matrice $4\times4$ dont tous les coefficients valent $1$.

**Étape 2 — Calculer $M^2$.**
On a $M^2=(J-I_4)^2=J^2-2J+I_4$. Or $J^2=4J$, donc $M^2=4J-2J+I_4=2J+I_4$. Ainsi les coefficients diagonaux de $M^2$ valent $3$ et les autres valent $2$.

**Étape 3 — Calculer $M^3$ et lire le coefficient.**
On a $M^3=M^2M=(2J+I_4)(J-I_4)=2J^2-2J+J-I_4=8J-2J+J-I_4=7J-I_4$. Les coefficients hors diagonale valent donc $7$, en particulier $(M^3)_{14}=7$.

**Étape 4 — Vérifier par la récurrence.**
On peut aussi écrire $(M^3)_{14}=\sum_\ell (M^2)_{1\ell}m_{\ell 4}$. La colonne $4$ de $M$ vaut $(1,1,1,0)$, donc seuls $\ell=1,2,3$ contribuent : $(M^3)_{14}=3\times 1+2\times 1+2\times 1=7$, en utilisant $(M^2)_{11}=3$ et $(M^2)_{12}=(M^2)_{13}=2$.

> **Conclusion.** Il existe $\boxed{7}$ chemins de longueur $3$ allant de $1$ à $4$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $k=0$, le théorème donne $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon, ce qui est la matrice identité. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
$(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$ ; comme dans la définition d'un chemin, les sommets peuvent se répéter, par exemple $i\to j\to i$ si les arcs existent. La proposition B est vraie. Le coefficient $(M^k)_{ij}$ est un nombre de chemins : s'il est nul, c'est qu'aucun chemin de longueur $k$ ne relie $i$ à $j$. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
La matrice $M$ n'est pas nécessairement symétrique : pour un graphe orienté, si $i\to j$ existe sans $j\to i$, alors $(M^k)_{ij}$ peut différer de $(M^k)_{ji}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $k=0$, $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon. », la proposition B : « $(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$, même si les sommets se répètent. » et la proposition C : « Si $(M^k)_{ij}=0$, aucun chemin de longueur $k$ ne relie $i$ à $j$. »`,
    r`**Étape 1 — Écrire la matrice d'adjacence.**
Le graphe orienté complet à trois sommets a pour arcs tous les couples de sommets distincts. Sa matrice est
$$M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $M^2$.**
On obtient
$$M^2=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix},$$
car $(M^2)_{11}=1\times 1+1\times 1=2$ et, pour $i\ne j$, $(M^2)_{ij}=1\times 0+1\times 1=1$.

**Étape 3 — Calculer $(M^4)_{11}$.**
Le coefficient $(M^4)_{11}$ est le coefficient $(1,1)$ du carré de $M^2$ :
$$(M^4)_{11}=2\times 2+1\times 1+1\times 1=4+1+1=6.$$
Ainsi il y a $6$ chemins de longueur $4$ partant de $1$ et revenant en $1$.

**Étape 4 — Vérifier par énumération.**
Les chemins $1\to a\to b\to c\to 1$ ont $a,c\in\{2,3\}$, avec $b\ne a$ et $c\ne b$. Si $a=2$ : pour $b=1$, $c$ vaut $2$ ou $3$ (deux chemins) ; pour $b=3$, $c$ doit être différent de $3$ et appartenir à $\{2,3\}$, donc $c=2$ (un chemin). Cela donne $3$ chemins. Par symétrie, $a=3$ en donne $3$ autres, soit $6$ au total.

> **Conclusion.** Il existe $\boxed{6}$ chemins de longueur $4$ partant de $1$ et revenant à $1$.`,
  ],
  "exp-graphes-markov-p3-s1": [
    r`**Étape 1 — Traduire chaque coefficient de la ligne $i$.**
D'après le théorème du nombre de chemins, $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. La somme des coefficients de la ligne $i$ de $M^k$ est donc $S_i=\sum_{j=1}^{r}(M^k)_{ij}$.

**Étape 2 — Interpréter la somme.**
On additionne, pour chaque sommet d'arrivée $j$, le nombre de chemins de longueur $k$ qui partent de $i$ et arrivent en $j$. Tout chemin de longueur $k$ partant de $i$ arrive en un unique sommet $j$ et est compté exactement une fois. Ainsi $S_i$ est le nombre de chemins de longueur $k$ partant du sommet $i$, toutes arrivées confondues : c'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A décrit la somme de la colonne $i$, soit $\sum_{j}(M^k)_{ji}$ : ce sont les chemins qui arrivent en $i$. B confond la longueur $k$ avec un sommet : « partant du sommet $k$ » n'a pas de sens ici. D ne compte que les chemins qui reviennent au sommet de départ $i$, c'est-à-dire le seul coefficient diagonal $(M^k)_{ii}$, et non toute la ligne.

> **Conclusion.** La bonne réponse est la proposition C : « partant du sommet $i$, toutes arrivées confondues ».`,
    r`**Étape 1 — Reconnaître le corollaire à utiliser.**
Le nombre de chemins de longueur $2$ qui arrivent au sommet $j$, toutes origines confondues, est la somme des coefficients de la colonne $j$ de $M^2$. Ici $j=3$ : il faut additionner les coefficients de la troisième colonne de la matrice donnée.

**Étape 2 — Lire la colonne $3$ et additionner.**
La matrice $M^2=\begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ a pour troisième colonne $(2,1,0)$. Donc $(M^2)_{13}+(M^2)_{23}+(M^2)_{33}=2+1+0=3$.

**Étape 3 — Vérifier par les origines.**
Le sommet $3$ est atteint par $2$ chemins partant du sommet $1$ (coefficient $(M^2)_{13}=2$), par $1$ chemin partant du sommet $2$ et par aucun chemin partant de lui-même ($(M^2)_{33}=0$). Le total est bien $2+1+0=3$.

> **Conclusion.** Il y a $\boxed{3}$ chemins de longueur $2$ qui arrivent au sommet $3$.`,
    r`**Étape 1 — Appliquer le théorème avec $i=j$.**
Pour tous sommets $i$ et $j$, $(M^k)_{ij}$ compte les chemins de longueur $k$ allant de $i$ vers $j$. En prenant $j=i$, le coefficient diagonal $(M^k)_{ii}$ compte les chemins de longueur $k$ qui partent du sommet $i$ et y reviennent : ce sont les chemins fermés de longueur $k$ partant de $i$. La proposition A est exacte.

**Étape 2 — Éliminer les distracteurs.**
La proposition B décrit la somme de la ligne $i$ de $M^k$, soit $\sum_j (M^k)_{ij}$, et non le seul coefficient diagonal. La proposition C décrit la somme de la colonne $i$, soit $\sum_j (M^k)_{ji}$. La proposition D décrit la trace $\operatorname{Tr}(M^k)=\sum_i (M^k)_{ii}$, qui additionne les chemins fermés de longueur $k$ de tous les sommets de départ, et non ceux qui partent du seul sommet $i$.

**Étape 3 — Illustrer sur un exemple.**
Dans le triangle $1-2-3$, $(M^2)_{11}=2$ : les chemins fermés de longueur $2$ partant de $1$ sont $1\to 2\to 1$ et $1\to 3\to 1$. La trace de $M^2$ vaut $6$ : elle compte les deux chemins fermés partant de chacun des trois sommets.

> **Conclusion.** La bonne réponse est la proposition A : « les chemins fermés de longueur $k$ partant du sommet $i$ et y revenant ».`,
    r`**Étape 1 — Se reporter au corollaire sur les chemins fermés.**
Pour une matrice carrée, les coefficients diagonaux sont les coefficients $(M^k)_{ii}$. Leur somme $\sum_{i=1}^{r}(M^k)_{ii}$ s'appelle la trace de la matrice $M^k$, notée $\operatorname{Tr}(M^k)$.

**Étape 2 — Relier cette somme aux chemins.**
Chaque coefficient diagonal $(M^k)_{ii}$ compte les chemins fermés de longueur $k$ partant du sommet $i$. En sommant sur tous les sommets $i$, la trace de $M^k$ compte tous les chemins fermés de longueur $k$ du graphe.

**Étape 3 — Donner le mot attendu.**
Le mot qui désigne la somme des coefficients diagonaux est « trace ». Par exemple, pour $M^2=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, on a $\operatorname{Tr}(M^2)=2+2+2=6$.

> **Conclusion.** La réponse est « trace » : la somme des coefficients diagonaux de $M^k$ est la trace de $M^k$, notée $\operatorname{Tr}(M^k)$.`,
    r`**Étape 1 — Identifier la ligne à utiliser.**
Le nombre de chemins de longueur $k$ partant d'un sommet $i$, toutes arrivées confondues, est la somme des coefficients de la ligne $i$ de $M^k$. Ici $k=3$ et $i=1$ : on additionne les coefficients de la première ligne de la matrice $M^3$ donnée.

**Étape 2 — Calculer la somme de la ligne $1$.**
La première ligne de $M^3=\begin{pmatrix} 2 & 3 & 3 \\ 3 & 2 & 3 \\ 3 & 3 & 2 \end{pmatrix}$ est $(2,3,3)$. Ainsi $(M^3)_{11}+(M^3)_{12}+(M^3)_{13}=2+3+3=8$.

**Étape 3 — Vérifier la cohérence.**
Les $8$ chemins partant du sommet $1$ se répartissent en $2$ chemins qui reviennent au sommet $1$, $3$ chemins qui arrivent au sommet $2$ et $3$ chemins qui arrivent au sommet $3$. La somme $2+3+3$ redonne bien $8$.

> **Conclusion.** Il y a $\boxed{8}$ chemins de longueur $3$ partant du sommet $1$.`,
    r`**Étape 1 — Calculer $M^2$.**
La matrice $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ est celle de la chaîne $1-2-3$. En multipliant $M$ par elle-même, on obtient $M^2=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}$.

**Étape 2 — Sommer les coefficients diagonaux.**
La trace de $M^2$ est la somme de ses coefficients diagonaux : $\operatorname{Tr}(M^2)=(M^2)_{11}+(M^2)_{22}+(M^2)_{33}=1+2+1=4$.

**Étape 3 — Interpréter.**
La trace compte les chemins fermés de longueur $2$. Partant de $1$, le seul chemin fermé de longueur $2$ est $1\to 2\to 1$. Partant de $2$, il y en a deux : $2\to 1\to 2$ et $2\to 3\to 2$. Partant de $3$, le seul est $3\to 2\to 3$. On retrouve $1+2+1=4$ chemins fermés de longueur $2$.

> **Conclusion.** On a $\operatorname{Tr}(M^2)=\boxed{4}$.`,
    r`**Étape 1 — Utiliser la symétrie de $M$.**
Dans un graphe simple non orienté, il n'y a ni boucle ni arête multiple, et chaque arête entre $i$ et $j$ donne $m_{ij}=m_{ji}=1$. La matrice $M$ est donc symétrique : $M^{T}=M$.

**Étape 2 — Transposer la puissance.**
Pour toutes matrices $A,B$, on a $(AB)^{T}=B^{T}A^{T}$, donc par récurrence $(M^k)^{T}=(M^{T})^k=M^k$ : la matrice $M^k$ est symétrique. La proposition B est exacte. On peut aussi le voir sur les chemins : renverser un chemin de longueur $k$ de $i$ vers $j$ donne un chemin de longueur $k$ de $j$ vers $i$, donc $(M^k)_{ij}=(M^k)_{ji}$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : une matrice antisymétrique vérifie $a_{ji}=-a_{ij}$, donc sa diagonale est nulle, alors que $(M^2)_{ii}$ est le nombre de voisins de $i$, non nul dès qu'il y a une arête. C est fausse : dans le triangle, $M$ n'est pas diagonale, ni $M^2$. D est fausse : dans le triangle, $(M^2)_{11}=2\ne m_{11}=0$, donc $M^2\ne M$.

> **Conclusion.** La bonne réponse est la proposition B : « symétrique ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour la matrice d'adjacence du triangle $1-2-3$, $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$, le produit donne $M^2=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$.

**Étape 2 — Vérifier les propositions A, C et D.**
La somme de la ligne $1$ de $M^2$ vaut $2+1+1=4$ : A est vraie. La somme de tous les coefficients de $M^2$ vaut $4+4+4=12$ : il y a $12$ chemins de longueur $2$ au total, donc C est vraie. La trace vaut $(M^2)_{11}+(M^2)_{22}+(M^2)_{33}=2+2+2=6$ : D est vraie.

**Étape 3 — Réfuter B.**
La colonne $2$ de $M^2$ est $(1,2,1)$, de somme $1+2+1=4$, et non $5$. La proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la somme de la ligne $1$ de $M^2$ vaut $4$ », la proposition C : « le nombre total de chemins de longueur $2$ est $12$ » et la proposition D : « $\operatorname{Tr}(M^2)=6$ ».`,
    r`**Étape 1 — Se rappeler le corollaire sur le total.**
Le nombre total de chemins de longueur $2$ dans le graphe est la somme de tous les coefficients de $M^2$. Il s'obtient aussi en additionnant les sommes des lignes de $M^2$, c'est-à-dire le nombre de chemins partant de chaque sommet.

**Étape 2 — Calculer $M^2$.**
Pour la chaîne $1-2-3-4$, $M=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ donne $M^2=\begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 2 & 0 & 1 \\ 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}$.

**Étape 3 — Sommer tous les coefficients.**
Les sommes des lignes $1$ à $4$ valent respectivement $2$, $3$, $3$ et $2$. Le nombre total de chemins de longueur $2$ est donc $2+3+3+2=10$. On peut le vérifier à la main : il part $2$ chemins de $1$, $3$ de $2$, $3$ de $3$ et $2$ de $4$.

> **Conclusion.** Il y a $\boxed{10}$ chemins de longueur $2$ au total dans cette chaîne.`,
    r`**Étape 1 — Relier la trace aux chemins fermés.**
La trace $\operatorname{Tr}(M^k)=\sum_{i}(M^k)_{ii}$ compte tous les chemins fermés de longueur $k$ du graphe : chaque $(M^k)_{ii}$ compte ceux qui partent du sommet $i$ et y reviennent.

**Étape 2 — Utiliser l'absence de circuit.**
Un chemin fermé de longueur $k\ge 1$ part d'un sommet, emprunte $k$ arcs et revient à son point de départ. Il contient donc un circuit : le trajet entre le départ et le premier retour au même sommet. Si le graphe est acyclique, aucun circuit n'existe, donc aucun chemin fermé de longueur $k\ge 1$ n'existe.

**Étape 3 — Conclure coefficient par coefficient.**
Pour chaque sommet $i$, $(M^k)_{ii}=0$. Par exemple, pour le graphe orienté $1\to 2\to 3$, on a $M^2=\begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ : sa diagonale est nulle. La trace est la somme de coefficients nuls, donc $\operatorname{Tr}(M^k)=0$.

> **Conclusion.** La réponse est « 0 » : pour un graphe orienté sans circuit et $k\ge 1$, $\operatorname{Tr}(M^k)=0$.`,
    r`**Étape 1 — Calculer $M^2$.**
La matrice $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ décrit les arcs $1\to 2$, $2\to 1$, $2\to 3$ et $3\to 1$. On calcule $M^2=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 0 \end{pmatrix}$.

**Étape 2 — Calculer $M^3=M^2M$.**
En multipliant, on obtient $M^3=\begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$. Par exemple, $(M^3)_{12}=1\times 1+0\times 0+1\times 0=1$.

**Étape 3 — Sommer tous les coefficients.**
Le nombre total de chemins de longueur $3$ est la somme de tous les coefficients de $M^3$ : la ligne $1$ donne $1+1+0=2$, la ligne $2$ donne $1+1+1=3$ et la ligne $3$ donne $1+0+1=2$. Le total vaut $2+3+2=7$.

> **Conclusion.** Il y a $\boxed{7}$ chemins de longueur $3$ au total dans ce graphe.`,
    r`**Étape 1 — Calculer $M^2$.**
La matrice d'adjacence de l'étoile est $M=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}$. En multipliant, on obtient $M^2=\begin{pmatrix} 1 & 0 & 1 & 1 \\ 0 & 3 & 0 & 0 \\ 1 & 0 & 1 & 1 \\ 1 & 0 & 1 & 1 \end{pmatrix}$.

**Étape 2 — Calculer la diagonale de $M^4$.**
Comme $M^4=M^2M^2$ et que $M^2$ est symétrique, le coefficient $(M^4)_{ii}$ est la somme des carrés des coefficients de la ligne $i$ de $M^2$. Donc $(M^4)_{11}=1^2+0^2+1^2+1^2=3$, $(M^4)_{22}=0^2+3^2+0^2+0^2=9$, $(M^4)_{33}=3$ et $(M^4)_{44}=3$.

**Étape 3 — Sommer la diagonale.**
La trace de $M^4$ vaut $\operatorname{Tr}(M^4)=3+9+3+3=18$. Elle compte les chemins fermés de longueur $4$ : $9$ partent du centre $2$ (on choisit une feuille, on revient en $2$, on choisit une feuille, on revient en $2$) et $3$ partent de chacune des trois feuilles (feuille, puis $2$, puis une feuille, puis $2$, puis la feuille initiale), soit $9+3\times 3=18$.

> **Conclusion.** Il y a $\boxed{18}$ chemins fermés de longueur $4$ au total dans ce graphe.`,
    r`**Étape 1 — Décomposer la trace.**
Pour $k\in\mathbb{N}$, la trace de $M^k$ est $\operatorname{Tr}(M^k)=\sum_{i=1}^{r}(M^k)_{ii}$. D'après le théorème du nombre de chemins, chaque coefficient diagonal $(M^k)_{ii}$ compte les chemins de longueur $k$ allant du sommet $i$ vers lui-même, c'est-à-dire les chemins fermés de longueur $k$ partant de $i$.

**Étape 2 — Interpréter la somme.**
Tout chemin fermé de longueur $k$ part d'un unique sommet $i$ et est compté dans le terme $(M^k)_{ii}$. En sommant sur tous les sommets $i$, la trace compte donc tous les chemins fermés de longueur $k$ du graphe, sans distinguer leur sommet de départ. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A décrit la somme de tous les coefficients de $M^k$, qui compte tous les chemins de longueur $k$ (fermés ou non). B décrit la somme de la ligne $i$ de $M^k$, qui compte les chemins partant de $i$ et arrivant n'importe où. C décrit le seul coefficient diagonal $(M^k)_{ii}$.

> **Conclusion.** La bonne réponse est la proposition D : « le nombre total de chemins fermés de longueur $k$ dans le graphe ».`,
    r`**Étape 1 — Lire les sommes de ligne et de colonne.**
La matrice $M^2=\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ a pour lignes $(0,0,1)$, $(1,0,1)$ et $(1,1,1)$, et pour colonnes $(0,1,1)$, $(0,0,1)$ et $(1,1,1)$.

**Étape 2 — Vérifier chaque proposition.**
La somme de la ligne $2$ vaut $1+0+1=2$ : A est vraie. La somme de la colonne $1$ vaut $0+1+1=2$, et non $3$ : B est fausse. La trace vaut $(M^2)_{11}+(M^2)_{22}+(M^2)_{33}=0+0+1=1$ : C est vraie.

**Étape 3 — Calculer le nombre total de chemins.**
Le nombre total de chemins de longueur $2$ est la somme de tous les coefficients de $M^2$ : les sommes des lignes valent $1$, $2$ et $3$, donc le total est $1+2+3=6$, et non $5$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la somme de la ligne $2$ de $M^2$ vaut $2$ » et la proposition C : « $\operatorname{Tr}(M^2)=1$ ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 1 \end{pmatrix}$, le produit $M^2=MM$ donne $M^2=\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $M^3$.**
En multipliant $M^2$ par $M$ : $M^3=\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 2 \end{pmatrix}$.

**Étape 3 — Sommer la colonne $2$.**
Le nombre de chemins de longueur $3$ arrivant au sommet $2$ est la somme de la colonne $2$ de $M^3$ : $(M^3)_{12}+(M^3)_{22}+(M^3)_{32}=0+1+1=2$.

> **Conclusion.** Il y a $\boxed{2}$ chemins de longueur $3$ arrivant au sommet $2$.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour la chaîne $1-2-3-4$, $M=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ donne $M^2=\begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 2 & 0 & 1 \\ 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $M^4=M^2M^2$.**
Le produit de $M^2$ par elle-même fournit $M^4=\begin{pmatrix} 2 & 0 & 3 & 0 \\ 0 & 5 & 0 & 3 \\ 3 & 0 & 5 & 0 \\ 0 & 3 & 0 & 2 \end{pmatrix}$. Par exemple, $(M^4)_{22}=0\times 0+2\times 2+0\times 0+1\times 1=5$.

**Étape 3 — Sommer tous les coefficients.**
Les sommes des lignes de $M^4$ valent $2+0+3+0=5$, $0+5+0+3=8$, $3+0+5+0=8$ et $0+3+0+2=5$. Le nombre total de chemins de longueur $4$ est donc $5+8+8+5=26$.

> **Conclusion.** Il y a $\boxed{26}$ chemins de longueur $4$ au total dans cette chaîne.`,
    r`**Étape 1 — Compter les chemins partant d'un sommet.**
La matrice du triangle est $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$. La somme de chaque ligne de $M$ vaut $2$ : depuis n'importe quel sommet, il y a $2$ choix d'arc à chaque étape. Notons $\mathbf{1}$ le vecteur colonne dont tous les coefficients valent $1$ ; alors $M\mathbf{1}=2\mathbf{1}$.

**Étape 2 — En déduire les sommes des lignes de $M^k$.**
On montre par récurrence que $M^k\mathbf{1}=2^k\mathbf{1}$ pour tout $k\ge 1$ : c'est vrai pour $k=1$, et si $M^k\mathbf{1}=2^k\mathbf{1}$, alors $M^{k+1}\mathbf{1}=M(2^k\mathbf{1})=2^kM\mathbf{1}=2^{k+1}\mathbf{1}$. La somme de la ligne $i$ de $M^k$ est donc $2^k$ : il y a $2^k$ chemins de longueur $k$ partant de chaque sommet.

**Étape 3 — Additionner sur les trois sommets.**
Le nombre total de chemins de longueur $k$ est la somme des sommes des trois lignes de $M^k$, soit $3\times 2^k$. Pour $k=1$ on obtient $6$ arcs, pour $k=2$ on obtient $12$ chemins, ce qui est cohérent.

> **Conclusion.** Le nombre total de chemins de longueur $k$ est $\boxed{3\times 2^k}$.`,
    r`**Étape 1 — Justifier la symétrie de $M$.**
Dans un graphe simple non orienté, chaque arête entre deux sommets $i$ et $j$ donne $m_{ij}=1$ et $m_{ji}=1$, et il n'y a ni boucle ni arête multiple. Ainsi $m_{ij}=m_{ji}$ pour tous $i,j$ : la matrice $M$ est symétrique. A est vraie.

**Étape 2 — Montrer que les puissances sont symétriques.**
Pour toutes matrices $A,B$, on a $(AB)^{T}=B^{T}A^{T}$. Par récurrence sur $k\ge 1$, $(M^k)^{T}=(M^{T})^k=M^k$ : $M^k$ est symétrique. B est vraie. La somme de la ligne $i$ de $M^k$ est $\sum_j (M^k)_{ij}$ ; comme $(M^k)_{ij}=(M^k)_{ji}$, elle est égale à $\sum_j (M^k)_{ji}$, qui est la somme de la colonne $i$. C est vraie.

**Étape 3 — Réfuter D par un contre-exemple.**
Dans le triangle $1-2-3$, $M^2=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. La diagonale de $M^2$ n'est pas nulle et ses coefficients ne valent pas seulement $0$ ou $1$ : $M^2$ n'est pas la matrice d'adjacence d'un graphe simple. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M$ est symétrique », la proposition B : « pour tout entier $k\ge 1$, $M^k$ est symétrique » et la proposition C : « pour tout entier $k\ge 1$ et tous sommets $i,j$, la somme de la ligne $i$ de $M^k$ est égale à la somme de la colonne $i$ de $M^k$ ».`,
    r`**Étape 1 — Calculer $M^2$ et $M^3$.**
Pour le circuit $1\to 2\to 3\to 1$, $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$. On trouve $M^2=\begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ et $M^3=\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}=I_3$.

**Étape 2 — Vérifier la proposition B.**
On a $(M^3)_{11}=(M^3)_{22}=(M^3)_{33}=1$, donc $\operatorname{Tr}(M^3)=3$ : il y a trois chemins fermés de longueur $3$, à savoir $1\to 2\to 3\to 1$, $2\to 3\to 1\to 2$ et $3\to 1\to 2\to 3$. La proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $(M^2)_{13}=1$ mais $(M^2)_{31}=0$, donc $M^2$ n'est pas symétrique. C est fausse car $(M^3)_{11}=1\ne 0$. D est fausse : la ligne $1$ de $M^2$ est $(0,0,1)$, de somme $1$, et non $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $M^3=I_3$, donc il y a $3$ chemins fermés de longueur $3$ et $(M^3)_{11}=1$ ».`,
    r`**Étape 1 — Lire les sommes de ligne.**
La matrice $M^3=\begin{pmatrix} 0 & 2 & 0 \\ 2 & 0 & 2 \\ 0 & 2 & 0 \end{pmatrix}$ a pour lignes $(0,2,0)$, $(2,0,2)$ et $(0,2,0)$. Le nombre de chemins de longueur $3$ partant du sommet $1$ est la somme de la ligne $1$, soit $0+2+0=2$ : A est vraie. De même, il part $4$ chemins du sommet $2$ et $2$ du sommet $3$.

**Étape 2 — Lire la somme de la colonne $2$.**
La colonne $2$ de $M^3$ est $(2,0,2)$, de somme $2+0+2=4$ : il y a $4$ chemins de longueur $3$ arrivant au sommet $2$. B est vraie.

**Étape 3 — Calculer trace et total.**
La trace vaut $\operatorname{Tr}(M^3)=0+0+0=0$ : aucun chemin fermé de longueur $3$ n'existe, car le graphe est une chaîne et un chemin de longueur impaire ne revient pas à son point de départ. C est fausse : $8$ est le nombre total de chemins, et non le nombre de chemins fermés. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « il y a $2$ chemins de longueur $3$ partant du sommet $1$ », la proposition B : « il y a $4$ chemins de longueur $3$ arrivant au sommet $2$ » et la proposition D : « $\operatorname{Tr}(M^3)=0$ ».`,
  ],
  "exp-graphes-markov-p3-s2": [
    r`**Étape 1 — Relire l'énoncé du cours.**
Pour un graphe pondéré de matrice des poids $W=(w_{ij})$, le théorème s'étend tel quel : pour tout entier $k$ et tous sommets $i,j$, le coefficient $(W^k)_{ij}$ est la somme des poids de tous les chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. Le poids d'un chemin est le produit des poids de ses arcs.

**Étape 2 — Reconnaître la bonne proposition.**
La proposition B énonce exactement ce résultat. Par exemple, avec $W=\begin{pmatrix} 2 & 2 \\ 1 & 1 \end{pmatrix}$, $(W^2)_{11}=2\times 2+2\times 1=6$ : c'est la somme du poids $2\times 2=4$ du chemin $1\to 1\to 1$ et du poids $2\times 1=2$ du chemin $1\to 2\to 1$.

**Étape 3 — Éliminer les distracteurs.**
A décrit le coefficient de la matrice d'adjacence d'un graphe non pondéré, où chaque arc compte pour $1$, et non le coefficient de $W^k$. C remplace la somme des poids par leur produit. D suppose qu'il n'existe qu'un seul chemin de longueur $k$ de $i$ vers $j$, ce qui est faux en général : il faut sommer sur tous les chemins.

> **Conclusion.** La bonne réponse est la proposition B : « la somme des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Écrire le coefficient $(W^2)_{11}$.**
Par la formule du cours, $(W^2)_{11}=\sum_{\ell=1}^{2} w_{1\ell}w_{\ell 1}$. La première ligne de $W=\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ est $(2,1)$ et la première colonne est $(2,1)$.

**Étape 2 — Calculer.**
$(W^2)_{11}=2\times 2+1\times 1=4+1=5$.

**Étape 3 — Interpréter par les chemins.**
Les chemins de longueur $2$ allant de $1$ à $1$ sont $1\to 1\to 1$, de poids $2\times 2=4$, et $1\to 2\to 1$, de poids $1\times 1=1$. La somme de leurs poids vaut $4+1=5$.

> **Conclusion.** On a $(W^2)_{11}=\boxed{5}$.`,
    r`**Étape 1 — Relire la définition du poids d'un chemin.**
La matrice $W=\begin{pmatrix} 0 & 2 & 3 \\ 1 & 0 & 4 \\ 5 & 1 & 0 \end{pmatrix}$ donne les poids des arcs : $w_{12}=2$, $w_{23}=4$ et $w_{31}=5$. Le chemin $1\to 2\to 3\to 1$ comporte trois arcs, de poids respectifs $2$, $4$ et $5$.

**Étape 2 — Multiplier les poids des arcs.**
Le poids d'un chemin est le produit des poids des arcs qui le composent : $w_{12}\times w_{23}\times w_{31}=2\times 4\times 5=40$.

**Étape 3 — Vérifier.**
On calcule $2\times 4=8$ puis $8\times 5=40$. Ce nombre est le poids de ce chemin, et non une somme : on ne remplace pas le produit par $2+4+5=11$.

> **Conclusion.** Le poids du chemin $1\to 2\to 3\to 1$ est $\boxed{40}$.`,
    r`**Étape 1 — Relire la définition.**
Dans un graphe pondéré, chaque arc possède un poids $w_{ij}$. Le poids d'un chemin de longueur $k$ est le produit des poids des $k$ arcs qui le composent : si le chemin est $i=s_0\to s_1\to\cdots\to s_k=j$, son poids vaut $w_{s_0s_1}\times w_{s_1s_2}\times\cdots\times w_{s_{k-1}s_k}$.

**Étape 2 — Relier à la puissance $W^k$.**
Le coefficient $(W^k)_{ij}$ additionne les poids de tous les chemins de longueur $k$ allant de $i$ vers $j$. Chaque poids est donc un produit, et c'est la somme de ces produits qui apparaît dans $W^k$.

**Étape 3 — Donner le mot attendu.**
Par exemple, avec $W=\begin{pmatrix} 1 & 3 \\ 2 & 1 \end{pmatrix}$, le chemin $1\to 2\to 1$ a pour poids $3\times 2=6$. Le mot attendu est « produit ».

> **Conclusion.** La réponse est « produit » : le poids d'un chemin est le produit des poids de ses arcs, et $(W^k)_{ij}$ est la somme de ces poids.`,
    r`**Étape 1 — Identifier la ligne à sommer.**
Le poids total des chemins de longueur $2$ partant du sommet $1$, toutes arrivées confondues, est la somme de la ligne $1$ de $W^2$ : $(W^2)_{11}+(W^2)_{12}$.

**Étape 2 — Lire la matrice donnée.**
La matrice $W^2=\begin{pmatrix} 6 & 3 \\ 4 & 5 \end{pmatrix}$ a pour première ligne $(6,3)$. La somme vaut $6+3=9$.

**Étape 3 — Interpréter.**
Il y a un poids total de $6$ pour les chemins de longueur $2$ allant de $1$ vers $1$ et de $3$ pour ceux allant de $1$ vers $2$. Le poids total de tous les chemins de longueur $2$ partant de $1$ est donc $6+3=9$.

> **Conclusion.** Le poids total des chemins de longueur $2$ partant du sommet $1$ est $\boxed{9}$.`,
    r`**Étape 1 — Écrire $(W^2)_{12}$.**
Pour $W=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, on a $(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}$. La première ligne de $W$ est $(1,2)$ et la deuxième colonne est $(2,4)$.

**Étape 2 — Calculer.**
$(W^2)_{12}=w_{11}\times w_{12}+w_{12}\times w_{22}=1\times 2+2\times 4=2+8=10$. On peut aussi écrire la matrice entière : $W^2=\begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}$.

**Étape 3 — Interpréter.**
Les deux chemins de longueur $2$ allant de $1$ à $2$ sont $1\to 1\to 2$, de poids $1\times 2=2$, et $1\to 2\to 2$, de poids $2\times 4=8$. La somme de leurs poids est $2+8=10$.

> **Conclusion.** On a $(W^2)_{12}=\boxed{10}$.`,
    r`**Étape 1 — Développer le produit matriciel.**
Par définition du produit de deux matrices, le coefficient $(W^2)_{ij}$ est le produit de la ligne $i$ de $W$ par la colonne $j$ de $W$ : $(W^2)_{ij}=\sum_{\ell=1}^{r} w_{i\ell}\,w_{\ell j}$. C'est la proposition A.

**Étape 2 — Interpréter chaque terme.**
Le terme $w_{i\ell}w_{\ell j}$ est le produit des poids des arcs $i\to\ell$ et $\ell\to j$ : c'est le poids du chemin $i\to\ell\to j$, de longueur $2$. La somme sur $\ell$ additionne donc les poids de tous les chemins de longueur $2$ allant de $i$ vers $j$.

**Étape 3 — Éliminer les distracteurs.**
B additionne les poids au lieu de les multiplier puis de les sommer. C ne considère que le chemin $i\to j\to j$ et oublie l'intermédiaire $\ell$. D ne retient que les boucles aux extrémités et omet tous les intermédiaires possibles.

> **Conclusion.** La bonne réponse est la proposition A : « $\sum_{\ell=1}^{r} w_{i\ell}w_{\ell j}$ ».`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}$, on obtient $W^2=\begin{pmatrix} 1\times 1+2\times 3 & 1\times 2+2\times 1 \\ 3\times 1+1\times 3 & 3\times 2+1\times 1 \end{pmatrix}=\begin{pmatrix} 7 & 4 \\ 6 & 7 \end{pmatrix}$.

**Étape 2 — Vérifier les propositions A et B.**
$(W^2)_{11}=7$ est la somme des poids du chemin $1\to 1\to 1$ ($1\times 1=1$) et du chemin $1\to 2\to 1$ ($2\times 3=6$) : A est vraie. $(W^2)_{12}=4$ : B est vraie.

**Étape 3 — Vérifier C et D.**
$(W^2)_{21}=6\ne 4$ : C est fausse. Le poids total des chemins de longueur $2$ partant du sommet $2$ est la somme de la ligne $2$ de $W^2$, soit $6+7=13$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(W^2)_{11}=7$ est la somme des poids des chemins $1\to 1\to 1$ et $1\to 2\to 1$ », la proposition B : « $(W^2)_{12}=4$ » et la proposition D : « le poids total des chemins de longueur $2$ partant du sommet $2$ est $13$ ».`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 0{,}2 & 0{,}5 \\ 0{,}4 & 0{,}1 \end{pmatrix}$, le coefficient $(W^2)_{11}$ vaut $0{,}2\times 0{,}2+0{,}5\times 0{,}4=0{,}04+0{,}20=0{,}24$. Le coefficient $(W^2)_{12}$ vaut $0{,}2\times 0{,}5+0{,}5\times 0{,}1=0{,}10+0{,}05=0{,}15$.

**Étape 2 — Sommer la ligne $1$.**
Le poids total des chemins de longueur $2$ partant du sommet $1$ est la somme de la ligne $1$ de $W^2$ : $(W^2)_{11}+(W^2)_{12}=0{,}24+0{,}15=0{,}39$.

**Étape 3 — Vérifier.**
Les chemins de longueur $2$ partant de $1$ sont $1\to 1\to 1$ (poids $0{,}04$), $1\to 1\to 2$ (poids $0{,}10$), $1\to 2\to 1$ (poids $0{,}20$) et $1\to 2\to 2$ (poids $0{,}05$). Leur somme est $0{,}04+0{,}10+0{,}20+0{,}05=0{,}39$.

> **Conclusion.** Le poids total des chemins de longueur $2$ partant du sommet $1$ est $\boxed{0{,}39}$.`,
    r`**Étape 1 — Écrire $(W^2)_{11}$.**
Pour la matrice symétrique $W=\begin{pmatrix} 0 & 2 & 3 \\ 2 & 0 & 1 \\ 3 & 1 & 0 \end{pmatrix}$, on a $(W^2)_{11}=\sum_{\ell=1}^{3} w_{1\ell}w_{\ell 1}=w_{11}^2+w_{12}w_{21}+w_{13}w_{31}$.

**Étape 2 — Calculer.**
$(W^2)_{11}=0^2+2\times 2+3\times 3=0+4+9=13$.

**Étape 3 — Interpréter.**
Les chemins de longueur $2$ fermés partant du sommet $1$ sont $1\to 2\to 1$, de poids $2\times 2=4$, et $1\to 3\to 1$, de poids $3\times 3=9$. Le chemin $1\to 1\to 1$ est de poids $0$ car il n'y a pas de boucle en $1$. La somme vaut $4+9=13$.

> **Conclusion.** On a $(W^2)_{11}=\boxed{13}$.`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 0 & 2 & 1 \\ 1 & 0 & 3 \\ 2 & 1 & 0 \end{pmatrix}$, on obtient $W^2=\begin{pmatrix} 4 & 1 & 6 \\ 6 & 5 & 1 \\ 1 & 4 & 5 \end{pmatrix}$. Par exemple, $(W^2)_{21}=1\times 0+0\times 1+3\times 2=6$.

**Étape 2 — Calculer la ligne $2$ de $W^3=W^2W$.**
$(W^3)_{21}=6\times 0+5\times 1+1\times 2=7$, $(W^3)_{22}=6\times 2+5\times 0+1\times 1=13$ et $(W^3)_{23}=6\times 1+5\times 3+1\times 0=21$. La ligne $2$ de $W^3$ est donc $(7,13,21)$.

**Étape 3 — Sommer la ligne $2$.**
Le poids total des chemins de longueur $3$ partant du sommet $2$ est $7+13+21=41$.

> **Conclusion.** Le poids total des chemins de longueur $3$ partant du sommet $2$ est $\boxed{41}$.`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 0 & 2 & 3 \\ 2 & 0 & 1 \\ 3 & 1 & 0 \end{pmatrix}$, on obtient $W^2=\begin{pmatrix} 13 & 3 & 2 \\ 3 & 5 & 6 \\ 2 & 6 & 10 \end{pmatrix}$. Par exemple, $(W^2)_{11}=2\times 2+3\times 3=13$.

**Étape 2 — Calculer les coefficients diagonaux de $W^3=W^2W$.**
$(W^3)_{11}=13\times 0+3\times 2+2\times 3=12$ ; $(W^3)_{22}=3\times 2+5\times 0+6\times 1=12$ ; $(W^3)_{33}=2\times 3+6\times 1+10\times 0=12$.

**Étape 3 — Sommer la diagonale.**
Le poids total des chemins fermés de longueur $3$ est la trace de $W^3$ : $\operatorname{Tr}(W^3)=12+12+12=36$. On peut le vérifier directement : depuis chaque sommet, les deux chemins fermés de longueur $3$ sont les deux tours du triangle, de poids $2\times 1\times 3=6$ et $3\times 1\times 2=6$, soit $12$ par sommet.

> **Conclusion.** Le poids total des chemins fermés de longueur $3$ dans ce graphe est $\boxed{36}$.`,
    r`**Étape 1 — Décomposer la somme de la ligne $i$.**
La somme des coefficients de la ligne $i$ de $W^k$ est $\sum_{j=1}^{r}(W^k)_{ij}$. Or $(W^k)_{ij}$ est la somme des poids des chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$.

**Étape 2 — Interpréter.**
En additionnant sur tous les sommets d'arrivée $j$, on totalise les poids de tous les chemins de longueur $k$ partant de $i$, quelle que soit leur arrivée. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A compte les chemins sans tenir compte de leurs poids : c'est la somme de la ligne $i$ de la matrice d'adjacence, pas de $W^k$. B remplace la somme par un produit. D décrit la somme de la colonne $i$ de $W^k$, qui totalise les chemins arrivant en $i$.

> **Conclusion.** La bonne réponse est la proposition C : « la somme des poids des chemins de longueur $k$ partant du sommet $i$, toutes arrivées confondues ».`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 0 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$, on obtient $(W^2)_{11}=0\times 0+0{,}5\times 0{,}5=0{,}25$, $(W^2)_{12}=0\times 0{,}5+0{,}5\times 0{,}5=0{,}25$, $(W^2)_{21}=0{,}5\times 0+0{,}5\times 0{,}5=0{,}25$ et $(W^2)_{22}=0{,}5\times 0{,}5+0{,}5\times 0{,}5=0{,}5$. Donc $W^2=\begin{pmatrix} 0{,}25 & 0{,}25 \\ 0{,}25 & 0{,}5 \end{pmatrix}$.

**Étape 2 — Vérifier A et B.**
$(W^2)_{11}=0{,}25$ : A est vraie. $(W^2)_{22}=0{,}5$, et non $1$ : B est fausse.

**Étape 3 — Vérifier C et D.**
Le poids total des chemins de longueur $2$ partant du sommet $2$ est la somme de la ligne $2$ de $W^2$, soit $0{,}25+0{,}5=0{,}75$ : C est vraie. Le poids total des chemins de longueur $2$ partant du sommet $1$ est la somme de la ligne $1$, soit $0{,}25+0{,}25=0{,}5$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(W^2)_{11}=0{,}25$ », la proposition C : « le poids total des chemins de longueur $2$ partant du sommet $2$ est $0{,}75$ » et la proposition D : « le poids total des chemins de longueur $2$ partant du sommet $1$ est $0{,}5$ ».`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}$, on obtient $W^2=\begin{pmatrix} 4 & 3 & 3 \\ 3 & 1 & 6 \\ 3 & 1 & 1 \end{pmatrix}$. Par exemple, $(W^2)_{23}=0\times 0+1\times 3+3\times 1=6$.

**Étape 2 — Calculer $W^3=W^2W$.**
En multipliant, on trouve $W^3=\begin{pmatrix} 11 & 7 & 12 \\ 12 & 4 & 9 \\ 7 & 4 & 4 \end{pmatrix}$. Par exemple, $(W^3)_{11}=4\times 2+3\times 0+3\times 1=11$.

**Étape 3 — Sommer tous les coefficients.**
Les sommes des lignes de $W^3$ valent $11+7+12=30$, $12+4+9=25$ et $7+4+4=15$. Le poids total de tous les chemins de longueur $3$ dans le graphe est donc $30+25+15=70$.

> **Conclusion.** Le poids total de tous les chemins de longueur $3$ dans ce graphe est $\boxed{70}$.`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} 0 & 1 & 0 & 2 \\ 0 & 0 & 3 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 \end{pmatrix}$, on obtient $W^2=\begin{pmatrix} 0 & 4 & 3 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 6 & 0 \end{pmatrix}$. Par exemple, $(W^2)_{12}=0\times 1+1\times 0+0\times 0+2\times 2=4$.

**Étape 2 — Calculer $W^3=W^2W$.**
En multipliant, on trouve $W^3=\begin{pmatrix} 3 & 0 & 12 & 0 \\ 0 & 3 & 0 & 6 \\ 0 & 4 & 3 & 0 \\ 6 & 0 & 0 & 0 \end{pmatrix}$. Par exemple, $(W^3)_{13}=0\times 0+4\times 3+3\times 0+0\times 0=12$.

**Étape 3 — Sommer tous les coefficients.**
Les sommes des lignes de $W^3$ valent $3+0+12+0=15$, $0+3+0+6=9$, $0+4+3+0=7$ et $6+0+0+0=6$. Le poids total de tous les chemins de longueur $3$ est donc $15+9+7+6=37$.

> **Conclusion.** Le poids total de tous les chemins de longueur $3$ dans ce graphe est $\boxed{37}$.`,
    r`**Étape 1 — Calculer $W^2$.**
Pour $W=\begin{pmatrix} a & 1 \\ 2 & 0 \end{pmatrix}$, on a $(W^2)_{11}=a\times a+1\times 2=a^2+2$, $(W^2)_{12}=a\times 1+1\times 0=a$, $(W^2)_{21}=2\times a+0\times 2=2a$ et $(W^2)_{22}=2\times 1+0\times 0=2$. Donc $W^2=\begin{pmatrix} a^2+2 & a \\ 2a & 2 \end{pmatrix}$.

**Étape 2 — Sommer tous les coefficients.**
Le poids total de tous les chemins de longueur $2$ est la somme des quatre coefficients de $W^2$ : $(a^2+2)+a+2a+2=a^2+3a+4$.

**Étape 3 — Vérifier pour $a=1$.**
Pour $a=1$, $W=\begin{pmatrix} 1 & 1 \\ 2 & 0 \end{pmatrix}$ et $W^2=\begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$, dont la somme des coefficients vaut $3+1+2+2=8$. La formule donne $1^2+3\times 1+4=8$, ce qui est cohérent.

> **Conclusion.** Le poids total de tous les chemins de longueur $2$ est $\boxed{a^2+3a+4}$.`,
    r`**Étape 1 — Relire la définition du poids d'un chemin.**
Dans un graphe pondéré, le poids d'un chemin de longueur $k$ est le produit des poids des $k$ arcs qui le composent. La proposition A, qui parle de somme, est donc fausse.

**Étape 2 — Vérifier les propositions B et C.**
Par le produit matriciel, $(W^2)_{ij}=\sum_{\ell=1}^{r} w_{i\ell}w_{\ell j}$ : c'est la somme des poids $w_{i\ell}w_{\ell j}$ des chemins $i\to\ell\to j$, donc B est vraie. Plus généralement, la démonstration par récurrence du cours s'applique mot pour mot aux poids : $(W^k)_{ij}$ est la somme des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$. C est vraie.

**Étape 3 — Vérifier D.**
Pour $k=1$, $W^1=W$, donc $(W^1)_{ij}=w_{ij}$ : un chemin de longueur $1$ est un unique arc et son poids est $w_{ij}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(W^2)_{ij}=\sum_{\ell=1}^{r} w_{i\ell}w_{\ell j}$ pour tous sommets $i,j$ », la proposition C : « $(W^k)_{ij}$ est la somme des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$ » et la proposition D : « pour $k=1$, $(W^1)_{ij}=w_{ij}$ ».`,
    r`**Étape 1 — Lister les chemins de longueur $2$ allant de $1$ à $2$.**
Pour $W=\begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix}$, un chemin de longueur $2$ allant de $1$ à $2$ passe par un intermédiaire $\ell\in\{1,2\}$. Il y en a deux : $1\to 1\to 2$, de poids $w_{11}w_{12}=2\times 1=2$, et $1\to 2\to 2$, de poids $w_{12}w_{22}=1\times 4=4$.

**Étape 2 — Sommer leurs poids.**
$(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}=2+4=6$. L'élève a calculé $w_{12}\times w_{12}=1$, ce qui ne correspond à aucun chemin : il a multiplié le poids de l'arc $1\to 2$ par lui-même et oublié les deux chemins réels. La proposition D donne la bonne correction.

**Étape 3 — Éliminer les autres propositions.**
A reprend l'erreur. B décrit les chemins $1\to 1\to 1$ et $1\to 2\to 1$, qui arrivent en $1$ et non en $2$, et calcule $(W^2)_{11}=2\times 2+1\times 3=7$. C additionne les poids des arcs au lieu de les multiplier puis de sommer.

> **Conclusion.** La bonne réponse est la proposition D : « Il y a deux chemins de longueur $2$ de $1$ vers $2$, $1\to 1\to 2$ et $1\to 2\to 2$, donc $(W^2)_{12}=w_{11}w_{12}+w_{12}w_{22}=2\times 1+1\times 4=6$. ».`,
    r`**Étape 1 — Décomposer la somme totale.**
La somme de tous les coefficients de $W^k$ est $\sum_{i=1}^{r}\sum_{j=1}^{r}(W^k)_{ij}$. Or $(W^k)_{ij}$ est la somme des poids des chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$.

**Étape 2 — Interpréter.**
En additionnant sur tous les couples $(i,j)$, on totalise les poids de tous les chemins de longueur $k$ du graphe, quels que soient leur départ et leur arrivée. C'est la proposition B. Par exemple, pour $W=\begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}$, on a $W^2=\begin{pmatrix} 7 & 4 \\ 6 & 7 \end{pmatrix}$ et la somme de tous les coefficients vaut $7+4+6+7=24$, qui est bien le poids total des chemins de longueur $2$.

**Étape 3 — Éliminer les distracteurs.**
A compte les chemins sans tenir compte de leurs poids. C prend le produit des poids au lieu de leur somme. D ne garde que les coefficients diagonaux, c'est-à-dire les seuls chemins fermés : c'est la trace de $W^k$.

> **Conclusion.** La bonne réponse est la proposition B : « la somme des poids de tous les chemins de longueur $k$ dans le graphe ».`,
  ],
  "exp-graphes-markov-p3-s3": [
    r`**Étape 1 — Relire la conséquence du cours.**
Dans un graphe probabiliste de matrice de transition $A$, le coefficient $(A^k)_{ij}$ est la somme des probabilités de tous les chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. C'est donc la probabilité d'être au sommet $j$ après $k$ étapes si l'on part du sommet $i$.

**Étape 2 — Reconnaître la bonne proposition.**
La proposition B traduit exactement cette lecture : départ en $i$, arrivée en $j$ après $k$ étapes. Par exemple, si $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, alors $(A^2)_{12}=0{,}7\times 0{,}3+0{,}3\times 0{,}6=0{,}39$ est la probabilité d'être en $2$ après $2$ étapes en partant de $1$.

**Étape 3 — Éliminer les distracteurs.**
A inverse les rôles des états de départ et d'arrivée : il s'agit de $(A^k)_{ji}$. C compte des chemins sans tenir compte des probabilités : c'est le rôle de la matrice d'adjacence du graphe sous-jacent. D ne décrit que le cas particulier d'un retour au sommet $i$.

> **Conclusion.** La bonne réponse est la proposition B : « la probabilité d'être au sommet $j$ après $k$ étapes en partant du sommet $i$ ».`,
    r`**Étape 1 — Écrire $(A^2)_{11}$.**
Pour $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on a $(A^2)_{11}=a_{11}a_{11}+a_{12}a_{21}$. C'est la probabilité d'être au sommet $1$ après $2$ étapes en partant du sommet $1$.

**Étape 2 — Calculer.**
$(A^2)_{11}=0{,}7\times 0{,}7+0{,}3\times 0{,}4=0{,}49+0{,}12=0{,}61$.

**Étape 3 — Interpréter par les chemins.**
Les deux chemins de longueur $2$ revenant en $1$ sont $1\to 1\to 1$, de probabilité $0{,}7\times 0{,}7=0{,}49$, et $1\to 2\to 1$, de probabilité $0{,}3\times 0{,}4=0{,}12$. La somme vaut $0{,}61$.

> **Conclusion.** On a $(A^2)_{11}=\boxed{0{,}61}$.`,
    r`**Étape 1 — Se rappeler la définition d'une matrice de transition.**
Dans un graphe probabiliste, la matrice de transition $A$ est telle que chaque coefficient $a_{ij}$ est la probabilité de passer du sommet $i$ au sommet $j$ en une étape. Pour un sommet $i$ fixé, les événements « la prochaine étape mène en $j$ », pour $j=1,\ldots,r$, sont exhaustifs et incompatibles.

**Étape 2 — Sommer la ligne $i$.**
La somme des coefficients de la ligne $i$ est donc la probabilité de passer de $i$ vers l'un des $r$ sommets, c'est-à-dire la probabilité certaine de faire une transition : elle vaut $1$.

**Étape 3 — Vérifier sur un exemple.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, la première ligne donne $0{,}6+0{,}4=1$ et la deuxième donne $0{,}3+0{,}7=1$. Le nombre attendu est $1$.

> **Conclusion.** La réponse est « 1 » : dans un graphe probabiliste, la somme des coefficients de chaque ligne de la matrice de transition vaut $1$.`,
    r`**Étape 1 — Identifier la probabilité demandée.**
La probabilité de passer du sommet $1$ au sommet $2$ en une étape est le coefficient $a_{12}$ de la matrice de transition $A=(a_{ij})$. Cette probabilité correspond à $(A^1)_{12}$.

**Étape 2 — Lire le coefficient.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, la première ligne est $(0{,}6,0{,}4)$, donc $a_{12}=0{,}4$.

**Étape 3 — Vérifier la cohérence.**
La somme de la ligne $1$ vaut $0{,}6+0{,}4=1$ : la probabilité de rester en $1$ est $0{,}6$ et celle d'aller en $2$ est $0{,}4$, ce qui est cohérent.

> **Conclusion.** La probabilité d'être au sommet $2$ après une étape en partant du sommet $1$ est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Écrire $(A^2)_{13}$.**
Pour $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}$, on a $(A^2)_{13}=a_{11}a_{13}+a_{12}a_{23}+a_{13}a_{33}=0{,}5\times 0+0{,}5\times 0{,}5+0\times 0{,}5=0{,}25$.

**Étape 2 — Interpréter.**
Le coefficient $(A^2)_{13}$ est la somme des probabilités des chemins de longueur $2$ allant de $1$ vers $3$. Le seul chemin possible est $1\to 2\to 3$, de probabilité $0{,}5\times 0{,}5=0{,}25$ (le chemin $1\to 1\to 3$ est de probabilité nulle car $a_{13}=0$).

**Étape 3 — Conclure.**
La probabilité d'être au sommet $3$ après $2$ étapes en partant du sommet $1$ vaut $0{,}25$.

> **Conclusion.** Cette probabilité vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Repérer la probabilité demandée.**
En partant du sommet $2$, la probabilité d'être au sommet $1$ après $2$ étapes est le coefficient $(A^2)_{21}$.

**Étape 2 — Calculer $(A^2)_{21}$.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, on a $(A^2)_{21}=a_{21}a_{11}+a_{22}a_{21}=0{,}3\times 0{,}6+0{,}7\times 0{,}3=0{,}18+0{,}21=0{,}39$.

**Étape 3 — Interpréter par les chemins.**
Les deux chemins de longueur $2$ allant de $2$ à $1$ sont $2\to 1\to 1$, de probabilité $0{,}3\times 0{,}6=0{,}18$, et $2\to 2\to 1$, de probabilité $0{,}7\times 0{,}3=0{,}21$. Leur somme vaut $0{,}39$.

> **Conclusion.** Cette probabilité vaut $\boxed{0{,}39}$.`,
    r`**Étape 1 — Traduire la somme de la ligne $i$.**
La somme des coefficients de la ligne $i$ de $A^k$ est $\sum_{j=1}^{r}(A^k)_{ij}$. Or $(A^k)_{ij}$ est la probabilité d'être au sommet $j$ après $k$ étapes en partant du sommet $i$.

**Étape 2 — Utiliser la loi des probabilités totales.**
Pour un départ fixé en $i$, les événements « être au sommet $j$ après $k$ étapes », pour $j=1,\ldots,r$, sont incompatibles et exhaustifs. La somme de leurs probabilités vaut donc $1$ : $\sum_{j=1}^{r}(A^k)_{ij}=1$. C'est la proposition D.

**Étape 3 — Éliminer les distracteurs et vérifier.**
A est faux : une somme de probabilités exhaustives n'est pas nulle. B est faux : la somme ne croît pas avec $k$, elle reste égale à $1$ à chaque étape. C est faux : le résultat $1$ ne dépend ni de $i$ ni de $k$. Sur l'exemple $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on a $A^2=\begin{pmatrix} 0{,}61 & 0{,}39 \\ 0{,}52 & 0{,}48 \end{pmatrix}$ : chaque ligne somme bien à $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
Pour $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}$, le produit $A^2$ vaut $\begin{pmatrix} 0{,}25 & 0{,}5 & 0{,}25 \\ 0{,}25 & 0{,}25 & 0{,}5 \\ 0{,}5 & 0{,}25 & 0{,}25 \end{pmatrix}$. Par exemple, $(A^2)_{13}=0{,}5\times 0+0{,}5\times 0{,}5+0\times 0{,}5=0{,}25$.

**Étape 2 — Vérifier A, C et D.**
$(A^2)_{13}=0{,}25$ : A est vraie. La somme de la ligne $2$ de $A^2$ vaut $0{,}25+0{,}25+0{,}5=1$ : C est vraie. $(A^2)_{31}=0{,}5$ : D est vraie.

**Étape 3 — Réfuter B.**
$(A^2)_{21}=0{,}25$, et non $0{,}5$ : B est fausse. On remarque aussi que $A^2$ n'est pas symétrique, puisque $(A^2)_{12}=0{,}5\ne (A^2)_{21}=0{,}25$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(A^2)_{13}=0{,}25$ », la proposition C : « la somme de la ligne $2$ de $A^2$ vaut $1$ » et la proposition D : « $(A^2)_{31}=0{,}5$ ».`,
    r`**Étape 1 — Écrire $(A^2)_{23}$.**
Pour $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0 & 0{,}4 & 0{,}6 \end{pmatrix}$, on a $(A^2)_{23}=a_{21}a_{13}+a_{22}a_{23}+a_{23}a_{33}$.

**Étape 2 — Calculer.**
$(A^2)_{23}=0{,}2\times 0+0{,}3\times 0{,}5+0{,}5\times 0{,}6=0+0{,}15+0{,}30=0{,}45$.

**Étape 3 — Interpréter.**
Les chemins de longueur $2$ allant de $2$ à $3$ sont $2\to 1\to 3$ (probabilité nulle car $a_{13}=0$), $2\to 2\to 3$, de probabilité $0{,}3\times 0{,}5=0{,}15$, et $2\to 3\to 3$, de probabilité $0{,}5\times 0{,}6=0{,}30$. La probabilité totale est $0{,}45$.

> **Conclusion.** La probabilité d'être au sommet $3$ après $2$ étapes en partant du sommet $2$ est $\boxed{0{,}45}$.`,
    r`**Étape 1 — Écrire la condition de symétrie.**
Une matrice $A=(a_{ij})$ est symétrique si $a_{ij}=a_{ji}$ pour tous $i,j$. Ici $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, donc $a_{12}=0{,}3$ et $a_{21}=0{,}4$.

**Étape 2 — Comparer.**
Comme $0{,}3\ne 0{,}4$, on a $a_{12}\ne a_{21}$ : la matrice $A$ n'est pas symétrique.

**Étape 3 — Interpréter.**
La probabilité de passer de $1$ à $2$ en une étape vaut $0{,}3$, tandis que celle de passer de $2$ à $1$ vaut $0{,}4$. Rien n'oblige ces deux probabilités à être égales dans un graphe probabiliste. La réponse est donc « non ».

> **Conclusion.** La réponse est « non » : la matrice $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ n'est pas symétrique car $a_{12}=0{,}3\ne a_{21}=0{,}4$.`,
    r`**Étape 1 — Calculer $A^2$.**
Pour $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on obtient $(A^2)_{11}=0{,}7\times 0{,}7+0{,}3\times 0{,}4=0{,}61$ et $(A^2)_{12}=0{,}7\times 0{,}3+0{,}3\times 0{,}6=0{,}39$. Donc $A^2=\begin{pmatrix} 0{,}61 & 0{,}39 \\ 0{,}52 & 0{,}48 \end{pmatrix}$.

**Étape 2 — Calculer $(A^3)_{12}$.**
En multipliant la ligne $1$ de $A^2$ par la colonne $2$ de $A$, on a $(A^3)_{12}=(A^2)_{11}a_{12}+(A^2)_{12}a_{22}=0{,}61\times 0{,}3+0{,}39\times 0{,}6=0{,}183+0{,}234=0{,}417$.

**Étape 3 — Vérifier par la somme de la ligne $1$.**
On calcule de même $(A^3)_{11}=0{,}61\times 0{,}7+0{,}39\times 0{,}4=0{,}427+0{,}156=0{,}583$. La somme de la ligne $1$ de $A^3$ vaut $0{,}583+0{,}417=1$, ce qui est cohérent.

> **Conclusion.** La probabilité d'être au sommet $2$ après $3$ étapes en partant du sommet $1$ est $\boxed{0{,}417}$.`,
    r`**Étape 1 — Calculer la ligne $2$ de $A^2$.**
Pour $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0 & 0{,}4 & 0{,}6 \end{pmatrix}$, on a $(A^2)_{21}=0{,}2\times 0{,}5+0{,}3\times 0{,}2+0{,}5\times 0=0{,}16$, $(A^2)_{22}=0{,}2\times 0{,}5+0{,}3\times 0{,}3+0{,}5\times 0{,}4=0{,}39$ et $(A^2)_{23}=0{,}45$. La ligne $2$ de $A^2$ est donc $(0{,}16,0{,}39,0{,}45)$.

**Étape 2 — Multiplier par la colonne $1$ de $A$.**
$(A^3)_{21}=(A^2)_{21}a_{11}+(A^2)_{22}a_{21}+(A^2)_{23}a_{31}=0{,}16\times 0{,}5+0{,}39\times 0{,}2+0{,}45\times 0=0{,}08+0{,}078=0{,}158$.

**Étape 3 — Vérifier par les chemins.**
Les chemins de longueur $3$ allant de $2$ à $1$ sont $2\to 1\to 1\to 1$, $2\to 1\to 2\to 1$, $2\to 2\to 1\to 1$, $2\to 2\to 2\to 1$ et $2\to 3\to 2\to 1$, de probabilités respectives $0{,}05$, $0{,}02$, $0{,}03$, $0{,}018$ et $0{,}04$. Leur somme vaut $0{,}158$.

> **Conclusion.** La probabilité d'être au sommet $1$ après $3$ étapes en partant du sommet $2$ est $\boxed{0{,}158}$.`,
    r`**Étape 1 — Rappeler la signification des coefficients de $A^k$.**
Pour un graphe probabiliste de matrice de transition $A$, le coefficient $(A^k)_{ij}$ est la probabilité d'être au sommet $j$ après $k$ étapes en partant du sommet $i$. Le coefficient symétrique $(A^k)_{ji}$ est la probabilité d'effectuer le trajet inverse. Rien n'impose que ces deux probabilités soient égales.

**Étape 2 — Reconnaître la proposition B.**
La proposition B énonce que $A^k$ n'est pas symétrique en général, car la probabilité d'aller de $i$ vers $j$ diffère en général de celle d'aller de $j$ vers $i$. C'est exactement ce que traduit l'absence de symétrie de la matrice de transition.

**Étape 3 — Éliminer les distracteurs et vérifier sur un exemple.**
Avec $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on a $a_{12}=0{,}3\ne a_{21}=0{,}4$, donc $A$ n'est pas symétrique. De plus $A^2=\begin{pmatrix} 0{,}61 & 0{,}39 \\ 0{,}52 & 0{,}48 \end{pmatrix}$ n'est pas symétrique non plus, car $0{,}39\ne 0{,}52$. A est donc fausse. C est fausse car $A^2$ possède des coefficients non nuls hors de sa diagonale. D est fausse car les coefficients de $A^2$ sont différents les uns des autres.

> **Conclusion.** La bonne réponse est la proposition B : « elle n'est pas symétrique en général, car la probabilité d'aller de $i$ vers $j$ diffère en général de celle d'aller de $j$ vers $i$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, on obtient $(A^2)_{11}=0{,}6\times 0{,}6+0{,}4\times 0{,}3=0{,}36+0{,}12=0{,}48$, $(A^2)_{12}=0{,}6\times 0{,}4+0{,}4\times 0{,}7=0{,}24+0{,}28=0{,}52$, $(A^2)_{21}=0{,}3\times 0{,}6+0{,}7\times 0{,}3=0{,}18+0{,}21=0{,}39$ et $(A^2)_{22}=0{,}3\times 0{,}4+0{,}7\times 0{,}7=0{,}12+0{,}49=0{,}61$. Donc $A^2=\begin{pmatrix} 0{,}48 & 0{,}52 \\ 0{,}39 & 0{,}61 \end{pmatrix}$.

**Étape 2 — Vérifier les propositions A et B.**
$(A^2)_{12}=0{,}52$ : la proposition A est vraie. $(A^2)_{21}=0{,}39$, et non $0{,}52$ : la proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
En partant du sommet $2$, la probabilité d'être au sommet $1$ après $2$ étapes est $(A^2)_{21}=0{,}39$ : la proposition C est vraie. En partant du sommet $1$, la probabilité d'être au sommet $1$ après $2$ étapes est $(A^2)_{11}=0{,}48$ : la proposition D est vraie. On vérifie au passage que chaque ligne de $A^2$ somme à $1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(A^2)_{12}=0{,}52$ », la proposition C : « en partant du sommet $2$, la probabilité d'être au sommet $1$ après $2$ étapes vaut $0{,}39$ » et la proposition D : « en partant du sommet $1$, la probabilité d'être au sommet $1$ après $2$ étapes vaut $0{,}48$ ».`,
    r`**Étape 1 — Calculer la ligne $2$ de $A^2$.**
Pour $A=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}$, on a $(A^2)_{21}=0\times 0{,}5+0{,}5\times 0+0{,}5\times 0{,}5=0{,}25$, $(A^2)_{22}=0\times 0{,}5+0{,}5\times 0{,}5+0{,}5\times 0=0{,}25$ et $(A^2)_{23}=0\times 0+0{,}5\times 0{,}5+0{,}5\times 0{,}5=0{,}5$. La ligne $2$ de $A^2$ est donc $(0{,}25,0{,}25,0{,}5)$.

**Étape 2 — Multiplier par la colonne $3$ de $A$.**
$(A^3)_{23}=(A^2)_{21}a_{13}+(A^2)_{22}a_{23}+(A^2)_{23}a_{33}=0{,}25\times 0+0{,}25\times 0{,}5+0{,}5\times 0{,}5=0+0{,}125+0{,}25=0{,}375$.

**Étape 3 — Vérifier la ligne complète de $A^3$.**
On calcule aussi $(A^3)_{21}=0{,}25\times 0{,}5+0{,}25\times 0+0{,}5\times 0{,}5=0{,}375$ et $(A^3)_{22}=0{,}25\times 0{,}5+0{,}25\times 0{,}5+0{,}5\times 0=0{,}25$. La ligne $2$ de $A^3$ vaut $(0{,}375,0{,}25,0{,}375)$, dont la somme est bien $1$.

> **Conclusion.** La probabilité d'être au sommet $3$ après $3$ étapes en partant du sommet $2$ est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Calculer la ligne $2$ de $A^2$.**
Pour $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}9 \end{pmatrix}$, on a $(A^2)_{21}=0{,}1\times 0{,}8+0{,}9\times 0{,}1=0{,}08+0{,}09=0{,}17$ et $(A^2)_{22}=0{,}1\times 0{,}2+0{,}9\times 0{,}9=0{,}02+0{,}81=0{,}83$. La ligne $2$ de $A^2$ est donc $(0{,}17,0{,}83)$.

**Étape 2 — Calculer $(A^3)_{21}$.**
En multipliant la ligne $2$ de $A^2$ par la colonne $1$ de $A$, on obtient $(A^3)_{21}=(A^2)_{21}a_{11}+(A^2)_{22}a_{21}=0{,}17\times 0{,}8+0{,}83\times 0{,}1=0{,}136+0{,}083=0{,}219$.

**Étape 3 — Vérifier la ligne $2$ de $A^3$.**
On calcule de même $(A^3)_{22}=0{,}17\times 0{,}2+0{,}83\times 0{,}9=0{,}034+0{,}747=0{,}781$. La somme de la ligne $2$ de $A^3$ vaut $0{,}219+0{,}781=1$, ce qui confirme le calcul.

> **Conclusion.** La probabilité d'être au sommet $1$ après $3$ étapes en partant du sommet $2$ est $\boxed{0{,}219}$.`,
    r`**Étape 1 — Écrire $(A^2)_{11}$ en fonction de $a$.**
Pour $A=\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ a & 1-a \end{pmatrix}$, la probabilité d'être au sommet $1$ après $2$ étapes en partant du sommet $1$ est le coefficient $(A^2)_{11}=a_{11}a_{11}+a_{12}a_{21}$.

**Étape 2 — Remplacer et réduire.**
$(A^2)_{11}=\frac{1}{2}\times\frac{1}{2}+\frac{1}{2}\times a=\frac{1}{4}+\frac{a}{2}$, soit $a/2+1/4$.

**Étape 3 — Vérifier pour deux valeurs de $a$.**
Pour $a=0$, $A=\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 0 & 1 \end{pmatrix}$ et $(A^2)_{11}=\frac{1}{4}$ ; la formule donne $0/2+1/4=\frac{1}{4}$. Pour $a=1$, $A=\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 1 & 0 \end{pmatrix}$ et $(A^2)_{11}=\frac{1}{4}+\frac{1}{2}=\frac{3}{4}$ ; la formule donne $1/2+1/4=\frac{3}{4}$. Les deux vérifications concordent.

> **Conclusion.** La probabilité cherchée est $\boxed{a/2+1/4}$, c'est-à-dire $\frac{a}{2}+\frac{1}{4}$.`,
    r`**Étape 1 — Justifier la proposition A.**
Partons d'un sommet $i$ et fixons $k\ge 1$. Après $k$ étapes, le marcheur est nécessairement dans l'un des $r$ sommets du graphe. Les événements « être au sommet $j$ après $k$ étapes » pour $j=1,\ldots,r$ sont incompatibles et exhaustifs, donc la somme de leurs probabilités vaut $1$. Or ces probabilités sont les coefficients $(A^k)_{i1},\ldots,(A^k)_{ir}$ : la somme de la ligne $i$ de $A^k$ vaut $1$. La proposition A est vraie.

**Étape 2 — Justifier les propositions B et D.**
Par la conséquence du cours, $(A^k)_{ij}$ est la somme des probabilités de tous les chemins de longueur $k$ allant de $i$ vers $j$ : la proposition D est vraie. En regroupant les chemins de longueur $k$ partant de $i$ selon leur sommet d'arrivée $j$, on obtient la probabilité d'être au sommet $j$ après $k$ étapes en partant de $i$ : la proposition B est vraie.

**Étape 3 — Réfuter la proposition C.**
La symétrie n'est pas conservée en général. Avec $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, on a $A^2=\begin{pmatrix} 0{,}48 & 0{,}52 \\ 0{,}39 & 0{,}61 \end{pmatrix}$, qui n'est pas symétrique puisque $0{,}52\ne 0{,}39$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $k\ge 1$, la somme des coefficients de chaque ligne de $A^k$ vaut $1$ », la proposition B : « $(A^k)_{ij}$ est la probabilité d'être au sommet $j$ après $k$ étapes en partant du sommet $i$ » et la proposition D : « $(A^k)_{ij}$ est la somme des probabilités de tous les chemins de longueur $k$ allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Écrire $(A^2)_{12}$.**
Pour $A=\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$, la probabilité d'être au sommet $2$ après $2$ étapes en partant du sommet $1$ est le coefficient $(A^2)_{12}=a_{11}a_{12}+a_{12}a_{22}$.

**Étape 2 — Calculer.**
$(A^2)_{12}=0{,}3\times 0{,}7+0{,}7\times 0{,}4=0{,}21+0{,}28=0{,}49$. La bonne proposition est donc la proposition C.

**Étape 3 — Interpréter et éliminer les distracteurs.**
Les deux chemins de longueur $2$ allant de $1$ à $2$ sont $1\to 1\to 2$, de probabilité $0{,}3\times 0{,}7=0{,}21$, et $1\to 2\to 2$, de probabilité $0{,}7\times 0{,}4=0{,}28$. La proposition A ne retient que le premier chemin et la proposition B que le second. La proposition D, $0{,}7$, est la probabilité d'aller de $1$ à $2$ en une seule étape et oublie la seconde étape.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}49$ ».`,
    r`**Étape 1 — Traduire l'énoncé en égalité matricielle.**
Fixons un état de départ $i$ et un nombre d'étapes $k$. Après $k$ étapes, on est dans l'un des $r$ états du graphe avec la probabilité $1$. Or la probabilité d'être au sommet $j$ après $k$ étapes en partant de $i$ est le coefficient $(A^k)_{ij}$. Donc $\sum_{j=1}^{r}(A^k)_{ij}=1$ : la somme des coefficients de la ligne $i$ de $A^k$ vaut $1$. C'est la proposition A.

**Étape 2 — Vérifier sur un exemple.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, on a $A^2=\begin{pmatrix} 0{,}48 & 0{,}52 \\ 0{,}39 & 0{,}61 \end{pmatrix}$. Les sommes des lignes valent $0{,}48+0{,}52=1$ et $0{,}39+0{,}61=1$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : ce sont les lignes de $A^k$ qui somment à $1$, pas les colonnes en général (ici la colonne $1$ de $A^2$ somme à $0{,}87$). C est fausse : $A^k$ n'est pas la matrice identité en général, comme le montre l'exemple ci-dessus. D est fausse : la somme de tous les coefficients de $A^k$ vaut $r$, puisque chacune des $r$ lignes somme à $1$, et non $1$.

> **Conclusion.** La bonne réponse est la proposition A : « la somme des coefficients de chaque ligne de $A^k$ vaut $1$ ».`,
  ],
  "exp-matrices-p7-s0": [
    r`**Étape 1 — Relire la définition d'un arc.**
Un arc d'un graphe orienté est un couple ordonné $(i,j)$ de sommets : il part de $i$ (origine) et arrive en $j$ (extrémité). Ici l'ensemble des arcs est donné explicitement par la liste $(1,2)$, $(1,3)$, $(2,4)$, $(3,4)$ et $(4,1)$.

**Étape 2 — Compter les arcs.**
Ces cinq couples ordonnés sont deux à deux distincts : on vérifie que ni les origines ni les extrémités ne créent de répétition. Le graphe possède donc exactement $5$ arcs.

**Étape 3 — Remarque.**
Les sommets sont au nombre de $4$ ($1$, $2$, $3$ et $4$), tandis que le nombre d'arcs vaut $5$ : dans un graphe orienté, le nombre d'arcs n'est pas lié au nombre de sommets par une formule simple, il dépend des arcs choisis.

> **Conclusion.** Le graphe possède $\boxed{5}$ arcs.`,
    r`**Étape 1 — Rappeler la lecture d'un arc.**
L'arc $(i,j)$ est l'arc qui part du sommet $i$ et arrive au sommet $j$ : la première coordonnée est l'origine, la seconde est l'extrémité.

**Étape 2 — Chercher l'arc demandé.**
On cherche un arc dont l'origine est $3$ et l'extrémité est $2$, c'est-à-dire le couple ordonné $(3,2)$. En parcourant la liste $(1,2)$, $(2,3)$, $(3,1)$, $(3,2)$, on trouve bien l'arc $(3,2)$ : c'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
$(2,3)$ est l'arc opposé : il part de $2$ et arrive en $3$. $(3,1)$ part bien de $3$ mais arrive en $1$. Enfin $(1,3)$ ne fait pas partie des arcs du graphe.

> **Conclusion.** La bonne réponse est la proposition B : « $(3,2)$ ».`,
    r`**Étape 1 — Définition d'un arc.**
Un arc est un couple ordonné $(i,j)$ : l'ordre des deux sommets a une importance. L'arc $(2,4)$ part du sommet $2$ et arrive au sommet $4$.

**Étape 2 — Comparer les deux arcs.**
L'arc $(4,2)$ part du sommet $4$ et arrive au sommet $2$. Son origine est $4$ et son extrémité est $2$, alors que pour $(2,4)$ l'origine est $2$ et l'extrémité est $4$. Les couples ordonnés $(2,4)$ et $(4,2)$ sont différents.

**Étape 3 — Conclure.**
Les arcs $(2,4)$ et $(4,2)$ sont deux arcs opposés : ils ne sont pas égaux. Ils peuvent d'ailleurs exister tous les deux dans un même graphe, formant alors un aller-retour entre $2$ et $4$.

> **Conclusion.** La réponse est « non » : les arcs $(2,4)$ et $(4,2)$ sont deux arcs distincts.`,
    r`**Étape 1 — Identifier les arcs qui arrivent au sommet $3$.**
Un arc $(i,j)$ arrive au sommet $3$ si et seulement si son extrémité est $3$, c'est-à-dire $j = 3$. On parcourt la liste $(1,3)$, $(3,1)$, $(2,3)$, $(3,2)$, $(1,2)$.

**Étape 2 — Sélectionner les arcs.**
Les arcs dont la seconde coordonnée vaut $3$ sont $(1,3)$ et $(2,3)$. Les arcs $(3,1)$ et $(3,2)$ ont pour extrémité $1$ et $2$ : ils partent de $3$, mais n'arrivent pas en $3$. L'arc $(1,2)$ n'est pas concerné.

**Étape 3 — Compter.**
Il y a donc exactement deux arcs qui arrivent au sommet $3$ : les arcs $(1,3)$ et $(2,3)$.

> **Conclusion.** Le nombre d'arcs arrivant au sommet $3$ est $\boxed{2}$.`,
    r`**Étape 1 — Relire la définition du cours.**
Un graphe orienté est la donnée d'un ensemble fini de sommets $S$ et d'un ensemble d'arcs, chaque arc étant un couple ordonné $(i,j)$ que l'on représente par une flèche allant de $i$ vers $j$.

**Étape 2 — Interpréter les coordonnées.**
Dans le couple ordonné $(i,j)$, le premier sommet $i$ est l'origine et le second sommet $j$ est l'extrémité. Le couple $(i,j)$ représente donc l'arc qui part de $i$ et arrive en $j$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B inverse origine et extrémité : c'est le couple $(j,i)$ qui part de $j$ vers $i$. C décrit une arête non orientée, alors qu'un arc est orienté. D décrit deux arcs à la fois, alors qu'un couple ordonné ne désigne qu'un seul arc.

> **Conclusion.** La bonne réponse est la proposition A : « Un arc qui part du sommet $i$ et arrive au sommet $j$ ».`,
    r`**Étape 1 — Repérer les arcs qui partent du sommet $3$.**
Un arc part de $3$ si son origine vaut $3$, c'est-à-dire si son couple est de la forme $(3,j)$. Dans la liste, ce sont $(3,2)$ et $(3,4)$.

**Étape 2 — Repérer les arcs qui arrivent au sommet $3$.**
Un arc arrive en $3$ si son extrémité vaut $3$, c'est-à-dire si son couple est de la forme $(i,3)$. Dans la liste, ce sont $(2,3)$ et $(4,3)$.

**Étape 3 — Réunir et compter.**
Les quatre arcs $(3,2)$, $(3,4)$, $(2,3)$ et $(4,3)$ sont deux à deux distincts (le graphe ne contient pas d'arc $(3,3)$ qui compterait dans les deux catégories). Le nombre total demandé est donc $2 + 2 = 4$.

> **Conclusion.** Le nombre d'arcs demandé est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'arc $(2,1)$ ne figure pas dans la liste $(1,2)$, $(2,3)$, $(3,1)$. La proposition A est fausse : le graphe contient l'arc $(1,2)$, pas son opposé $(2,1)$.

**Étape 2 — Vérifier B et D.**
L'arc $(1,2)$ a pour origine $1$ et pour extrémité $2$ : il part du sommet $1$, pas du sommet $2$. B est fausse. Le graphe est donné avec exactement trois arcs, donc D est fausse.

**Étape 3 — Vérifier C.**
L'arc $(3,1)$ fait bien partie de la liste des arcs. Son origine est $3$ et son extrémité est $1$ : il part donc du sommet $3$ et arrive au sommet $1$. C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « Le graphe contient l'arc $(3,1)$, qui part du sommet $3$ et arrive au sommet $1$. ».`,
    r`**Étape 1 — Critère de sélection.**
Un arc $(i,j)$ part du sommet $2$ si et seulement si sa première coordonnée est $i = 2$. On examine chaque arc de la liste $(2,1)$, $(1,2)$, $(2,4)$, $(4,2)$, $(2,3)$, $(3,1)$.

**Étape 2 — Trier les arcs.**
Parmi les propositions :
- $(2,1)$ part de $2$ et arrive en $1$ : oui.
- $(1,2)$ part de $1$ et arrive en $2$ : non, c'est un arc entrant en $2$.
- $(2,4)$ part de $2$ et arrive en $4$ : oui.
- $(4,2)$ part de $4$ et arrive en $2$ : non.

**Étape 3 — Conclure.**
Les arcs qui partent du sommet $2$ sont $(2,1)$, $(2,4)$ et aussi $(2,3)$, qui n'est pas proposé. Parmi les quatre propositions, seules $(2,1)$ et $(2,4)$ conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(2,1)$ » et la proposition C : « $(2,4)$ ».`,
    r`**Étape 1 — Repérer les arcs d'origine $1$, $2$ ou $3$.**
On parcourt la liste $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$, $(5,1)$, $(1,3)$, $(2,4)$ et on regarde la première coordonnée de chaque arc.

**Étape 2 — Compter par origine.**
- Origine $1$ : les arcs $(1,2)$ et $(1,3)$, soit $2$ arcs.
- Origine $2$ : les arcs $(2,3)$ et $(2,4)$, soit $2$ arcs.
- Origine $3$ : l'arc $(3,4)$ seulement (l'arc $(3,5)$ n'existe pas), soit $1$ arc.
- Les arcs $(4,5)$ et $(5,1)$ ont pour origines $4$ et $5$, qui ne conviennent pas.

**Étape 3 — Totaliser.**
On additionne : $2 + 2 + 1 = 5$. Les cinq arcs concernés sont $(1,2)$, $(1,3)$, $(2,3)$, $(2,4)$ et $(3,4)$.

> **Conclusion.** Le nombre d'arcs demandé est $\boxed{5}$.`,
    r`**Étape 1 — Lire l'arc $(1,3)$.**
L'arc $(1,3)$ est le couple ordonné dont l'origine est le premier sommet, $1$, et l'extrémité est le second sommet, $3$. Il part donc du sommet $1$ et arrive au sommet $3$.

**Étape 2 — Répondre à la question.**
La question demande si le sommet $3$ est l'origine de cet arc. Or $3$ est l'extrémité de l'arc $(1,3)$, pas son origine : l'origine est le sommet $1$. La réponse est donc non.

**Étape 3 — Remarque.**
L'arc opposé $(3,1)$ existe aussi dans ce graphe, et c'est lui qui a pour origine $3$ et pour extrémité $1$. Il ne faut pas confondre les deux arcs, car l'ordre du couple est essentiel dans un graphe orienté.

> **Conclusion.** La réponse est « non » : l'origine de l'arc $(1,3)$ est le sommet $1$, et $3$ en est l'extrémité.`,
    r`**Étape 1 — Compter les arcs par origine.**
Pour chaque sommet d'origine $i$ parmi les $4$ sommets, les extrémités possibles sont les $3$ autres sommets, puisque $i \neq j$. Il y a donc $3$ arcs partant de chaque sommet.

**Étape 2 — Multiplier par le nombre de sommets.**
Les $4$ sommets fournissent chacun $3$ arcs, et chaque arc a une origine unique, donc on ne compte aucun arc deux fois :
$$4 \times 3 = 12.$$
Les arcs sont tous les couples ordonnés distincts, par exemple $(1,2)$, $(1,3)$, $(1,4)$, $(2,1)$, etc.

**Étape 3 — Interpréter.**
Il s'agit du graphe orienté complet sans boucle à $4$ sommets : chaque paire non ordonnée de sommets donne deux arcs opposés, soit $2 \times \binom{4}{2} = 2 \times 6 = 12$, ce qui confirme le résultat.

> **Conclusion.** Le graphe possède $\boxed{12}$ arcs.`,
    r`**Étape 1 — Fixer l'origine $i$ et tester les extrémités.**
On parcourt les sommets $i \in \{1\,;\,2\,;\,3\,;\,4\}$ et, pour chacun, on compte les sommets $j \neq i$ tels que $i + j \le 5$.

**Étape 2 — Faire le décompte.**
- $i = 1$ : $j \in \{2\,;\,3\,;\,4\}$ (car $1 + 4 = 5$) donne $3$ arcs : $(1,2)$, $(1,3)$, $(1,4)$.
- $i = 2$ : $j \neq 2$ et $j \le 3$, donc $j \in \{1\,;\,3\}$ : $2$ arcs.
- $i = 3$ : $j \le 2$ et $j \neq 3$, donc $j \in \{1\,;\,2\}$ : $2$ arcs.
- $i = 4$ : $j \le 1$, donc $j = 1$ : $1$ arc.
Le total vaut $3 + 2 + 2 + 1 = 8$, ce qui correspond à la proposition D.

**Étape 3 — Éliminer les autres propositions.**
Les valeurs $6$, $7$ et $9$ ne correspondent à aucun décompte cohérent : on a bien listé les huit arcs $(1,2)$, $(1,3)$, $(1,4)$, $(2,1)$, $(2,3)$, $(3,1)$, $(3,2)$, $(4,1)$. La proposition D est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Vérifier A.**
L'arc $(2,1)$ figure bien dans la liste des arcs et son couple est $(2,1)$ : son origine est $2$ et son extrémité est $1$. A est vraie.

**Étape 2 — Vérifier B, C et D.**
Les arcs d'origine $1$ sont ceux de la forme $(1,j)$ : seul $(1,2)$ convient. Le sommet $1$ est donc l'origine d'un seul arc, pas de deux : B est fausse. Aucun arc $(1,3)$ ne figure dans la liste : C est fausse. Enfin la liste contient exactement quatre arcs, $(1,2)$, $(2,1)$, $(2,3)$ et $(3,2)$ : D est vraie.

**Étape 3 — Conclure.**
Les propositions A et D sont vraies, les propositions B et C sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'arc $(2,1)$ part du sommet $2$ et arrive au sommet $1$. » et la proposition D : « Le graphe possède exactement $4$ arcs. ».`,
    r`**Étape 1 — Comprendre « même parité ».**
Deux sommets ont la même parité s'ils sont tous les deux pairs ou tous les deux impairs. Ici les sommets pairs sont $2$ et $4$, les sommets impairs sont $1$ et $3$.

**Étape 2 — Tester chaque arc.**
On parcourt la liste $(1,2)$, $(2,3)$, $(3,1)$, $(1,4)$, $(4,3)$, $(2,4)$, $(4,1)$ :
- $(1,2)$ : $1$ impair, $2$ pair, parités différentes.
- $(2,3)$ : $2$ pair, $3$ impair, parités différentes.
- $(3,1)$ : $3$ et $1$ sont impairs, même parité : on compte $1$.
- $(1,4)$ : parités différentes.
- $(4,3)$ : parités différentes.
- $(2,4)$ : $2$ et $4$ sont pairs, même parité : on compte $2$.
- $(4,1)$ : parités différentes.

**Étape 3 — Conclure.**
Seuls les arcs $(3,1)$ et $(2,4)$ relient deux sommets de même parité.

> **Conclusion.** Le nombre d'arcs demandé est $\boxed{2}$.`,
    r`**Étape 1 — Lire l'arc $(3,3)$.**
Un arc est un couple ordonné $(i,j)$ : son origine est $i$ et son extrémité est $j$. Pour l'arc $(3,3)$, les deux coordonnées sont égales à $3$.

**Étape 2 — Identifier le sommet d'arrivée.**
Le sommet d'arrivée est la seconde coordonnée du couple, c'est-à-dire l'extrémité. Ici, l'extrémité vaut $3$. L'arc $(3,3)$ est donc un arc qui part du sommet $3$ et revient au sommet $3$.

**Étape 3 — Remarque.**
La définition du cours ne l'interdit pas : un arc peut relier un sommet à lui-même. Dans ce graphe, l'arc $(3,3)$ a pour origine $3$ et pour extrémité $3$.

> **Conclusion.** Le sommet d'arrivée de l'arc $(3,3)$ est le sommet « 3 ».`,
    r`**Étape 1 — Compter les arcs par origine.**
Les arcs sont les couples $(i,j)$ avec $i < j$. Pour un sommet d'origine $i$, l'extrémité $j$ peut être n'importe quel sommet strictement plus grand que $i$ parmi $1, \dots, 6$.

**Étape 2 — Faire le décompte.**
- $i = 1$ : $j \in \{2\,;\,3\,;\,4\,;\,5\,;\,6\}$ donne $5$ arcs.
- $i = 2$ : $j \in \{3\,;\,4\,;\,5\,;\,6\}$ donne $4$ arcs.
- $i = 3$ : $j \in \{4\,;\,5\,;\,6\}$ donne $3$ arcs.
- $i = 4$ : $j \in \{5\,;\,6\}$ donne $2$ arcs.
- $i = 5$ : $j = 6$ donne $1$ arc.
- $i = 6$ : aucun $j > 6$, donc $0$ arc.

**Étape 3 — Totaliser.**
La somme vaut $5 + 4 + 3 + 2 + 1 = 15$. On retrouve aussi $\binom{6}{2} = 15$ : chaque paire non ordonnée de sommets distincts donne exactement un arc, orienté du plus petit vers le plus grand.

> **Conclusion.** Le graphe possède $\boxed{15}$ arcs.`,
    r`**Étape 1 — Vérifier A.**
La définition n'impose pas la présence de l'arc opposé : si $(i,j)$ est un arc, $(j,i)$ n'est pas nécessairement un arc. Par exemple, le graphe réduit à l'arc $(1,2)$ ne contient pas $(2,1)$. A est fausse.

**Étape 2 — Vérifier B et C.**
Un arc est un couple ordonné $(i,j)$ : sa donnée est exactement son origine $i$ et son extrémité $j$. B est vraie. La définition du cours parle de couple ordonné de sommets sans exclure $i = j$ : un arc tel que $(3,3)$ est possible, son origine et son extrémité coïncident. C est vraie.

**Étape 3 — Réfuter D.**
Un graphe orienté peut avoir un nombre impair d'arcs : le graphe d'arcs $(1,2)$, $(2,3)$ et $(3,1)$ possède $3$ arcs. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Un arc est entièrement déterminé par son origine et son extrémité. » et la proposition C : « Un arc peut avoir la même origine et la même extrémité. ».`,
    r`**Étape 1 — Traduire la condition de parité.**
Un entier est impair si et seulement s'il est de parité opposée à un entier pair. Ici les sommets impairs sont $1$ et $3$, les sommets pairs sont $2$ et $4$. La condition $i \neq j$ est automatiquement vérifiée quand $i + j$ est impair, puisque deux nombres de parité opposée ne peuvent pas être égaux.

**Étape 2 — Compter les deux sens.**
- Origine impaire et extrémité paire : $2$ choix pour $i$ ($1$ ou $3$) et $2$ choix pour $j$ ($2$ ou $4$), soit $2 \times 2 = 4$ arcs : $(1,2)$, $(1,4)$, $(3,2)$, $(3,4)$.
- Origine paire et extrémité impaire : $2$ choix pour $i$ et $2$ choix pour $j$, soit $4$ arcs : $(2,1)$, $(2,3)$, $(4,1)$, $(4,3)$.

**Étape 3 — Totaliser.**
Les deux catégories sont disjointes et couvrent tous les arcs du graphe : le total est $4 + 4 = 8$.

> **Conclusion.** Le graphe possède $\boxed{8}$ arcs.`,
    r`**Étape 1 — Compter les arcs en fonction de $r$.**
Pour chaque sommet d'origine $i$ parmi les $r$ sommets, l'extrémité $j$ peut être n'importe lequel des $r - 1$ autres sommets. Le nombre total d'arcs est donc $r(r - 1)$, car chaque arc est compté une seule fois par son origine.

**Étape 2 — Poser et résoudre l'équation.**
On sait que ce nombre vaut $30$, donc
$$r(r - 1) = 30 \iff r^2 - r - 30 = 0.$$
Le discriminant vaut $\Delta = (-1)^2 - 4 \times 1 \times (-30) = 121$, de racine $11$. Les solutions sont $r = \frac{1 + 11}{2} = 6$ et $r = \frac{1 - 11}{2} = -5$.

**Étape 3 — Éliminer la solution négative.**
Un nombre de sommets est un entier positif, donc $r = -5$ est exclu. On vérifie $6 \times 5 = 30$.

> **Conclusion.** Le nombre de sommets est $\boxed{6}$.`,
    r`**Étape 1 — Compter les arcs partant de chaque sommet.**
On relève pour chaque sommet le nombre d'arcs dont il est l'origine (première coordonnée) :
- sommet $1$ : $(1,2)$, soit $1$ arc ;
- sommet $2$ : $(2,3)$, $(2,5)$, $(2,4)$, soit $3$ arcs ;
- sommet $3$ : $(3,4)$, $(3,5)$, soit $2$ arcs ;
- sommet $4$ : $(4,5)$, soit $1$ arc ;
- sommet $5$ : $(5,1)$, soit $1$ arc.

**Étape 2 — Comparer.**
Le plus grand nombre d'arcs partants est $3$, atteint uniquement par le sommet $2$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
Les sommets $1$ et $5$ n'ont qu'un seul arc sortant, et le sommet $3$ en a deux : aucune de ces valeurs n'atteint $3$. Les propositions A, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
  ],
  "exp-matrices-p7-s1": [
    r`**Étape 1 — Interpréter la première ligne.**
Dans la matrice d'adjacence $M = (m_{ij})$, le coefficient $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. La ligne $1$ vaut $(0\,;\,1\,;\,1)$ : les arcs sortant du sommet $1$ sont donc $(1,2)$ et $(1,3)$.

**Étape 2 — Sommer la ligne.**
Le nombre d'arcs partant du sommet $1$ est la somme des coefficients de la ligne $1$ :
$$m_{11} + m_{12} + m_{13} = 0 + 1 + 1 = 2.$$

**Étape 3 — Vérification.**
Les colonnes confirment : le graphe a pour arcs $(1,2)$, $(1,3)$, $(2,1)$ et $(3,1)$. Ceux dont l'origine est $1$ sont bien au nombre de deux.

> **Conclusion.** Le nombre d'arcs partant du sommet $1$ est $\boxed{2}$.`,
    r`**Étape 1 — Construire la première ligne.**
La ligne $i$ décrit les arcs qui partent du sommet $i$. Depuis le sommet $1$, il y a un seul arc, $(1,2)$ : la ligne $1$ est donc $(0\,;\,1\,;\,0)$.

**Étape 2 — Construire les autres lignes.**
Depuis le sommet $2$, le seul arc est $(2,3)$ : la ligne $2$ vaut $(0\,;\,0\,;\,1)$. Depuis le sommet $3$, le seul arc est $(3,1)$ : la ligne $3$ vaut $(1\,;\,0\,;\,0)$. On obtient
$$M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix},$$
soit la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est la transposée de la bonne matrice (elle décrit les arcs inversés). La proposition C contient un $1$ supplémentaire en ligne $2$, colonne $1$, qui correspondrait à un arc $(2,1)$ absent du graphe. La proposition D contient un $1$ supplémentaire en ligne $3$, colonne $2$, qui correspondrait à un arc $(3,2)$ absent.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Relire la définition.**
La matrice d'adjacence $M = (m_{ij})$ d'un graphe orienté est définie par : $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$.

**Étape 2 — Appliquer la définition dans le cas sans arc.**
Si aucun arc ne va de $i$ vers $j$, le nombre d'arcs allant de $i$ vers $j$ est nul. On a donc $m_{ij} = 0$.

**Étape 3 — Remarque.**
Dans un graphe sans arcs multiples, tous les coefficients valent $0$ ou $1$ : $m_{ij} = 1$ exactement lorsqu'il existe un arc de $i$ vers $j$. Le coefficient $0$ traduit donc l'absence d'arc dans ce sens, sans rien dire du sens inverse.

> **Conclusion.** La réponse est « 0 » : le coefficient $m_{ij}$ vaut $0$ lorsqu'aucun arc ne va de $i$ vers $j$.`,
    r`**Étape 1 — Interpréter la colonne $2$.**
La $j$-ème colonne de $M$ décrit les arcs arrivant au sommet $j$ : le coefficient $m_{ij}$ compte les arcs allant de $i$ vers $j$. Ici la colonne $2$ est formée des coefficients $m_{12} = 0$, $m_{22} = 0$ et $m_{32} = 1$.

**Étape 2 — Sommer la colonne.**
Le nombre d'arcs arrivant au sommet $2$ est la somme de la colonne $2$ :
$$m_{12} + m_{22} + m_{32} = 0 + 0 + 1 = 1.$$

**Étape 3 — Vérification.**
Le graphe a pour arcs $(1,3)$, $(2,1)$, $(2,3)$ et $(3,2)$. Le seul arc dont l'extrémité est $2$ est $(3,2)$ : il y en a bien un seul.

> **Conclusion.** Le nombre d'arcs arrivant au sommet $2$ est $\boxed{1}$.`,
    r`**Étape 1 — Se souvenir de la lecture de $M$.**
Dans la matrice d'adjacence $M = (m_{ij})$, $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. Le premier indice $i$ est donc l'origine de l'arc.

**Étape 2 — En déduire le rôle de la ligne.**
En fixant $i$, les coefficients $m_{i1}, m_{i2}, \dots, m_{ir}$ de la ligne $i$ comptent les arcs qui partent du sommet $i$ vers chacun des sommets. La ligne $i$ décrit donc les arcs sortant du sommet $i$.

**Étape 3 — Comparer avec la colonne.**
La colonne $j$ rassemble les coefficients $m_{ij}$ pour $i$ variable, c'est-à-dire les arcs dont l'extrémité est $j$ : elle décrit les arcs arrivant au sommet $j$. La réponse demandée est donc « sortants ».

> **Conclusion.** La réponse est « sortants » : la ligne $i$ décrit les arcs sortant du sommet $i$.`,
    r`**Étape 1 — Relier les arcs au nombre de sorties.**
La somme des coefficients de la ligne $i$ de $M$ est le nombre d'arcs sortant du sommet $i$. Le nombre total d'arcs est donc la somme de toutes les lignes, c'est-à-dire la somme de tous les coefficients de la matrice.

**Étape 2 — Calculer ligne par ligne.**
- Ligne $1$ : $0 + 1 + 0 + 1 = 2$.
- Ligne $2$ : $1 + 0 + 1 + 0 = 2$.
- Ligne $3$ : $0 + 1 + 0 + 1 = 2$.
- Ligne $4$ : $1 + 0 + 1 + 0 = 2$.

**Étape 3 — Totaliser.**
Le nombre total d'arcs vaut $2 + 2 + 2 + 2 = 8$. On peut aussi compter les $1$ de la matrice : il y en a deux par ligne, soit huit au total.

> **Conclusion.** Le graphe possède $\boxed{8}$ arcs.`,
    r`**Étape 1 — Construire ligne par ligne.**
- Ligne $1$ : arcs $(1,2)$ et $(1,4)$, donc $(0\,;\,1\,;\,0\,;\,1)$.
- Ligne $2$ : arc $(2,3)$, donc $(0\,;\,0\,;\,1\,;\,0)$.
- Ligne $3$ : arcs $(3,1)$ et $(3,2)$, donc $(1\,;\,1\,;\,0\,;\,0)$.
- Ligne $4$ : aucun arc ne part de $4$, donc $(0\,;\,0\,;\,0\,;\,0)$.

**Étape 2 — Assembler la matrice.**
$$M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A ajoute un $1$ en ligne $4$, colonne $4$, qui correspondrait à un arc $(4,4)$ absent. La proposition B ajoute un $1$ en ligne $2$, colonne $1$, soit un arc $(2,1)$ absent. La proposition D est la transposée de la bonne matrice : elle décrit les arcs inversés.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Lire les arcs d'origine $1$ et $2$.**
$m_{12} = 1$ signifie qu'il existe un arc du sommet $1$ vers le sommet $2$ : A est vraie. $m_{21} = 1$ signifie qu'il existe un arc du sommet $2$ vers le sommet $1$ : B est vraie.

**Étape 2 — Lire la ligne $3$ et totaliser.**
La ligne $3$ est nulle : aucun arc ne part du sommet $3$. C est donc fausse. La somme de la ligne $1$ vaut $2$, celle de la ligne $2$ vaut $2$ et celle de la ligne $3$ vaut $0$. Le nombre total d'arcs est $2 + 2 + 0 = 4$ : D est vraie.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies, la proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le graphe contient un arc du sommet $1$ vers le sommet $2$. », la proposition B : « Le graphe contient un arc du sommet $2$ vers le sommet $1$. » et la proposition D : « Le graphe possède exactement $4$ arcs. ».`,
    r`**Étape 1 — Repérer la colonne $3$.**
Les arcs qui arrivent au sommet $3$ sont comptés par les coefficients de la colonne $3$ : $m_{13}$, $m_{23}$, $m_{33}$ et $m_{43}$. Dans la matrice donnée, cette colonne vaut $(0\,;\,1\,;\,0\,;\,1)$.

**Étape 2 — Sommer la colonne.**
Le nombre d'arcs arrivant au sommet $3$ est
$$m_{13} + m_{23} + m_{33} + m_{43} = 0 + 1 + 0 + 1 = 2.$$

**Étape 3 — Vérification.**
Les arcs correspondants sont $(2,3)$ et $(4,3)$, lus respectivement en ligne $2$ et en ligne $4$. Il y en a bien deux.

> **Conclusion.** Le nombre d'arcs arrivant au sommet $3$ est $\boxed{2}$.`,
    r`**Étape 1 — Relire la définition.**
Pour un graphe orienté sans arcs multiples, $m_{ij} = 1$ s'il existe un arc du sommet $i$ vers le sommet $j$, et $m_{ij} = 0$ sinon. Il n'y a pas d'autre valeur possible puisque deux sommets sont reliés par au plus un arc dans chaque sens.

**Étape 2 — Écrire l'ensemble.**
Les coefficients de la matrice d'adjacence appartiennent donc à l'ensemble $\{0\,;\,1\}$, formé des deux entiers $0$ et $1$.

**Étape 3 — Remarque.**
Si des arcs multiples sont autorisés, un coefficient peut être supérieur à $1$ : il compte alors le nombre d'arcs allant de $i$ vers $j$. C'est pourquoi l'hypothèse « sans arcs multiples » est importante ici.

> **Conclusion.** La réponse est « {0;1} » : les coefficients valent $0$ ou $1$.`,
    r`**Étape 1 — Relier le total d'arcs à la matrice.**
Chaque arc possède une origine $i$ et une extrémité $j$ : il est compté exactement une fois dans le coefficient $m_{ij}$. Le nombre total d'arcs est donc la somme de tous les coefficients de $M$, que l'on peut calculer en sommant les lignes.

**Étape 2 — Sommer chaque ligne.**
- Ligne $1$ : $0 + 1 + 1 + 0 = 2$.
- Ligne $2$ : $1 + 0 + 0 + 1 = 2$.
- Ligne $3$ : $0 + 1 + 0 + 0 = 1$.
- Ligne $4$ : $0 + 0 + 1 + 0 = 1$.

**Étape 3 — Totaliser.**
Le nombre total d'arcs vaut $2 + 2 + 1 + 1 = 6$. On peut aussi lister les arcs : $(1,2)$, $(1,3)$, $(2,1)$, $(2,4)$, $(3,2)$ et $(4,3)$, soit six arcs.

> **Conclusion.** Le graphe possède $\boxed{6}$ arcs.`,
    r`**Étape 1 — Traduire l'inversion des arcs.**
Dans $G$, le coefficient $m_{ij}$ compte les arcs allant de $i$ vers $j$. Dans le graphe $G'$ obtenu en inversant chaque arc, un arc de $i$ vers $j$ devient un arc de $j$ vers $i$.

**Étape 2 — Exprimer la nouvelle matrice.**
Notons $M' = (m'_{ij})$ la matrice d'adjacence de $G'$. Le coefficient $m'_{ij}$ compte les arcs de $G'$ allant de $i$ vers $j$, c'est-à-dire les arcs de $G$ allant de $j$ vers $i$ : $m'_{ij} = m_{ji}$. La matrice $M'$ est donc la transposée de $M$, notée $M^{\top}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
$M^2$ intervient dans le dénombrement des chemins de longueur $2$, pas dans l'inversion des arcs. $I_r - M$ n'a pas de sens combinatoire ici (ses coefficients peuvent être négatifs). $M^{-1}$ n'existe pas toujours et ne décrit pas le graphe inversé.

> **Conclusion.** La bonne réponse est la proposition C : « $M^{\top}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Chaque ligne de $M$ contient un seul $1$ : chaque sommet est donc l'origine d'exactement un arc. A est vraie. Chaque colonne contient aussi un seul $1$ : chaque sommet est l'extrémité d'exactement un arc. B est vraie.

**Étape 2 — Vérifier C et D.**
$m_{13} = 0$ : il n'y a pas d'arc $(1,3)$, donc C est fausse. La matrice contient trois coefficients égaux à $1$ (un par ligne), donc la somme de tous ses coefficients vaut $3$ : D est vraie. Les arcs sont $(1,2)$, $(2,3)$ et $(3,1)$.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies, la proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque sommet est l'origine d'exactement un arc. », la proposition B : « Chaque sommet est l'extrémité d'exactement un arc. » et la proposition D : « La somme de tous les coefficients de $M$ vaut $3$. ».`,
    r`**Étape 1 — Repérer les arcs arrivant au sommet $1$.**
Un arc arrive au sommet $1$ si son extrémité est $1$, c'est-à-dire si son coefficient est de la forme $m_{i1}$. Ces coefficients forment la première colonne de $M$ : $(0\,;\,1\,;\,1\,;\,0)$.

**Étape 2 — Sommer la colonne.**
Le nombre d'arcs arrivant au sommet $1$ vaut
$$m_{11} + m_{21} + m_{31} + m_{41} = 0 + 1 + 1 + 0 = 2.$$

**Étape 3 — Vérification.**
Les arcs correspondants sont $(2,1)$ et $(3,1)$, qui figurent bien dans la matrice en positions $(2,1)$ et $(3,1)$. Les deux autres coefficients de la colonne sont nuls.

> **Conclusion.** Le nombre d'arcs arrivant au sommet $1$ est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter les coefficients de la ligne $1$.**
La ligne $1$ de $M$ vaut $(0\,;\,2\,;\,1)$. Le coefficient $m_{12} = 2$ signifie qu'il y a deux arcs (multiples) allant du sommet $1$ vers le sommet $2$. Le coefficient $m_{13} = 1$ signifie qu'il y a un arc allant du sommet $1$ vers le sommet $3$.

**Étape 2 — Sommer la ligne $1$.**
Le nombre d'arcs partant du sommet $1$ est la somme des coefficients de la ligne $1$ :
$$m_{11} + m_{12} + m_{13} = 0 + 2 + 1 = 3.$$

**Étape 3 — Remarque.**
Le coefficient $m_{12} = 2$ montre que, lorsque les arcs multiples sont autorisés, la matrice ne se contente pas d'indiquer la présence d'un arc : elle en donne le nombre. C'est pourquoi la somme de la ligne vaut ici $3$ et non $2$.

> **Conclusion.** Le nombre d'arcs partant du sommet $1$ est $\boxed{3}$.`,
    r`**Étape 1 — Comprendre la somme des coefficients.**
Chaque arc du graphe est compté exactement une fois dans le coefficient $m_{ij}$ correspondant à son origine $i$ et à son extrémité $j$. Le nombre total d'arcs est donc la somme de tous les coefficients de $M$. Ici les coefficients $2$ comptent pour deux arcs chacun.

**Étape 2 — Sommer ligne par ligne.**
- Ligne $1$ : $0 + 2 + 0 + 1 = 3$.
- Ligne $2$ : $1 + 0 + 1 + 0 = 2$.
- Ligne $3$ : $0 + 0 + 0 + 2 = 2$.
- Ligne $4$ : $1 + 1 + 0 + 0 = 2$.

**Étape 3 — Totaliser.**
Le nombre total d'arcs vaut $3 + 2 + 2 + 2 = 9$. On peut vérifier en sommant les colonnes : $2 + 3 + 1 + 3 = 9$, ce qui est cohérent.

> **Conclusion.** Le graphe possède $\boxed{9}$ arcs.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. La ligne $i$ rassemble les $m_{ij}$ pour $j$ variable : elle décrit les arcs sortant de $i$. A est vraie. La colonne $j$ rassemble les $m_{ij}$ pour $i$ variable : elle décrit les arcs arrivant en $j$. B est vraie.

**Étape 2 — Réfuter C.**
La somme des coefficients de la ligne $i$ est $\sum_j m_{ij}$, c'est-à-dire le nombre d'arcs dont l'origine est $i$, donc les arcs sortant de $i$, et non les arcs arrivant en $i$. Les arcs arrivant en $i$ sont comptés par la somme de la colonne $i$. C est fausse.

**Étape 3 — Vérifier D.**
Chaque arc est compté une et une seule fois dans le coefficient $m_{ij}$ associé à son couple origine-extrémité. La somme de tous les coefficients de $M$ est donc le nombre total d'arcs. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La $i$-ème ligne de $M$ décrit les arcs sortant du sommet $i$. », la proposition B : « La $j$-ème colonne de $M$ décrit les arcs arrivant au sommet $j$. » et la proposition D : « La somme de tous les coefficients de $M$ est le nombre total d'arcs du graphe. ».`,
    r`**Étape 1 — Interpréter les lignes de la matrice.**
La somme des coefficients de la ligne $i$ de la matrice d'adjacence est le nombre d'arcs sortant du sommet $i$. Ici, chaque ligne contient exactement deux coefficients égaux à $1$, donc chaque sommet est l'origine de deux arcs.

**Étape 2 — Additionner sur les cinq sommets.**
Comme il y a $5$ sommets et que chacun est l'origine de $2$ arcs, le nombre total d'arcs est
$$5 \times 2 = 10.$$
Chaque arc est compté une seule fois, dans la ligne de son origine.

**Étape 3 — Remarque sur la diagonale.**
Le coefficient diagonal nul signifie qu'il n'y a pas d'arc d'un sommet vers lui-même ; cela ne change pas le décompte, puisque les deux arcs sortant de chaque sommet partent vers d'autres sommets. La matrice contient donc exactement $10$ coefficients égaux à $1$.

> **Conclusion.** Le graphe possède $\boxed{10}$ arcs.`,
    r`**Étape 1 — Compter les arcs d'origine $i$.**
Fixons un sommet d'origine $i$. Les extrémités possibles sont les $r - 1$ autres sommets (la diagonale est nulle, donc pas d'arc de $i$ vers $i$). Chacun de ces couples $(i,j)$ avec $j \neq i$ a pour coefficient $1$, donc l'origine $i$ fournit $r - 1$ arcs.

**Étape 2 — Sommer sur les $r$ origines.**
Il y a $r$ choix pour l'origine $i$, et pour chacun $r - 1$ arcs sortants. Le nombre total d'arcs est donc
$$r(r - 1).$$
Chaque arc est compté une seule fois, par son origine.

**Étape 3 — Vérification sur un exemple.**
Pour $r = 4$, la formule donne $4 \times 3 = 12$ arcs : c'est bien le nombre de couples ordonnés de sommets distincts parmi $4$ sommets. Pour $r = 2$, elle donne $2$ arcs, $(1,2)$ et $(2,1)$.

> **Conclusion.** Le nombre total d'arcs est $\boxed{r(r-1)}$, c'est-à-dire $r \times (r-1)$.`,
    r`**Étape 1 — Lire les coefficients de la première ligne.**
La ligne $1$ vaut $(0\,;\,2\,;\,0)$. Le coefficient $m_{12} = 2$ signifie qu'il y a deux arcs allant du sommet $1$ vers le sommet $2$. La proposition A est donc vraie.

**Étape 2 — Vérifier les autres propositions.**
La ligne $2$ vaut $(1\,;\,0\,;\,1)$ : sa somme vaut $2$, donc le sommet $2$ est l'origine de deux arcs et non d'un seul. B est fausse. La colonne $2$ vaut $(2\,;\,0\,;\,1)$ : sa somme vaut $3$, donc trois arcs arrivent au sommet $2$. C est fausse. Enfin la somme de toutes les lignes vaut $2 + 2 + 1 = 5$ : le graphe possède $5$ arcs, pas $4$. D est fausse.

**Étape 3 — Conclure.**
Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Le sommet $1$ est l'origine de deux arcs vers le sommet $2$. ».`,
  ],
  "exp-matrices-p7-s2": [
    r`**Étape 1 — Relire la définition de la longueur.**
La longueur d'un chemin $s_0 \to s_1 \to \cdots \to s_k$ est le nombre d'arcs empruntés, c'est-à-dire l'entier $k$. Ce n'est donc pas le nombre de sommets de la suite.

**Étape 2 — Compter les arcs du chemin proposé.**
Le chemin $1 \to 2 \to 3 \to 1 \to 2$ emprunte successivement les arcs $1 \to 2$, $2 \to 3$, $3 \to 1$ puis $1 \to 2$. Cela fait $4$ arcs, tous présents dans le graphe.

**Étape 3 — Contrôler avec le nombre de sommets.**
La suite compte $5$ sommets : $1, 2, 3, 1, 2$. Or un chemin de longueur $k$ comporte $k+1$ sommets, donc $k = 5 - 1 = 4$.

> **Conclusion.** La longueur du chemin est $\boxed{4}$.`,
    r`**Étape 1 — Donner la définition.**
Un chemin de longueur $k$ est une suite d'arcs $s_0 \to s_1 \to s_2 \to \cdots \to s_k$. Sa longueur est le nombre d'arcs empruntés, soit exactement $k$.

**Étape 2 — Écarter les autres propositions.**
La proposition B compte les sommets de la suite : il y en a $k+1$, ce n'est pas la longueur. La proposition C parle de sommets distincts : un chemin peut répéter des sommets, et sa longueur ne dépend pas de leur nombre. La proposition D retire $1$ au nombre d'arcs, ce qui donnerait la longueur d'un chemin à $k-1$ arcs.

**Étape 3 — Conclure.**
La seule définition correcte est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre d'arcs empruntés, soit $k$ ».`,
    r`**Étape 1 — Relire le cas $k=0$.**
La définition d'un chemin de longueur $k$ s'étend à $k=0$ : le chemin ne comporte aucun arc et se réduit à son sommet de départ, qui est aussi son sommet d'arrivée.

**Étape 2 — Identifier ce chemin.**
Pour aller d'un sommet $i$ vers lui-même sans emprunter d'arc, la seule possibilité est la suite réduite au seul sommet $i$. On l'appelle le chemin vide (de longueur $0$).

**Étape 3 — Conclure.**
Il n'existe qu'un tel chemin pour chaque sommet $i$, et aucun si le départ et l'arrivée sont distincts.

> **Conclusion.** La réponse est « chemin vide » (ou « vide ») : c'est l'unique chemin de longueur $0$ d'un sommet vers lui-même.`,
    r`**Étape 1 — Comprendre la contrainte du graphe.**
Le graphe ne possède que les trois arcs $1 \to 2$, $2 \to 3$ et $3 \to 4$. Un chemin de longueur $3$ allant de $1$ vers $4$ doit donc être une suite de trois arcs, chacune partant du sommet où arrive la précédente.

**Étape 2 — Construire le chemin.**
Partant de $1$, le seul arc disponible est $1 \to 2$. Depuis $2$, le seul arc est $2 \to 3$. Depuis $3$, le seul arc est $3 \to 4$. La suite $1 \to 2 \to 3 \to 4$ est donc un chemin de longueur $3$ de $1$ vers $4$.

**Étape 3 — Vérifier l'unicité.**
À chaque étape, aucun choix n'est possible : il n'existe pas d'autre arc sortant des sommets $1$, $2$ et $3$. Il y a donc exactement un chemin de longueur $3$ de $1$ vers $4$.

> **Conclusion.** Le nombre de chemins de longueur $3$ allant de $1$ vers $4$ est $\boxed{1}$.`,
    r`**Étape 1 — Distinguer les deux notions.**
Dans la définition du cours, les sommets et les arcs d'un chemin peuvent être répétés. On parle alors de promenade (ou de chemin au sens large).

**Étape 2 — Préciser le vocabulaire.**
Lorsque l'on interdit les répétitions, on précise explicitement « chemin simple » : tous les sommets de la suite sont alors distincts, et donc les arcs aussi. Le mot demandé, qui autorise les répétitions, est « promenade ».

**Étape 3 — Illustration.**
Par exemple, dans un graphe contenant $1 \to 2$ et $2 \to 1$, la suite $1 \to 2 \to 1 \to 2$ est une promenade de longueur $3$ : elle répète les sommets $1$ et $2$ ainsi que l'arc $1 \to 2$.

> **Conclusion.** La réponse est « promenade » : c'est un chemin dont les sommets ou les arcs peuvent être répétés.`,
    r`**Étape 1 — Rappeler ce qu'est un chemin de $1$ vers $4$.**
Un chemin de $1$ vers $4$ est une suite d'arcs $s_0 \to s_1 \to \cdots \to s_k$ avec $s_0 = 1$, $s_k = 4$, et chaque arc doit figurer dans la liste du graphe.

**Étape 2 — Tester chaque proposition.**
A : $1 \to 3$ existe, mais $3 \to 4$ n'existe pas. B : $1 \to 2$ existe, mais $2 \to 3$ n'existe pas. C : $1 \to 3$, $3 \to 2$ et $2 \to 4$ existent tous les trois : c'est un chemin de longueur $3$. D : l'arc direct $1 \to 4$ n'existe pas.

**Étape 3 — Conclure.**
Seule la suite de la proposition C est un chemin de $1$ vers $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $1 \to 3 \to 2 \to 4$ ».`,
    r`**Étape 1 — Lister les chemins partant de $1$.**
Le sommet $1$ ne possède qu'un arc sortant : $1 \to 2$. Tout chemin de longueur $3$ partant de $1$ commence donc par $1 \to 2$.

**Étape 2 — Développer les deux étapes restantes.**
Depuis $2$, on peut aller en $1$ ou en $3$.
- Si l'on va en $1$, il reste l'arc $1 \to 2$ pour finir en $2$ : on obtient $1 \to 2 \to 1 \to 2$.
- Si l'on va en $3$, le seul arc sortant de $3$ est $3 \to 2$ : on obtient $1 \to 2 \to 3 \to 2$.

**Étape 3 — Vérifier qu'il n'y en a pas d'autres.**
Les deux choix depuis le sommet $2$ ont été examinés, et les sommets d'arrivée sont bien $2$ dans les deux cas. Il y a donc exactement deux chemins.

> **Conclusion.** Le nombre de chemins de longueur $3$ allant de $1$ vers $2$ est $\boxed{2}$.`,
    r`**Étape 1 — Analyser la longueur.**
Un chemin $s_0 \to s_1 \to \cdots \to s_k$ de longueur $k$ comporte $k+1$ sommets, en comptant le sommet de départ et le sommet d'arrivée. Pour $k=3$, il y a donc $4$ sommets : la proposition A est vraie.

**Étape 2 — Vérifier la longueur 1.**
Pour $k=1$, un chemin est une suite $s_0 \to s_1$ formée d'un seul arc du graphe. La proposition B est donc vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : la définition autorise les répétitions, et un chemin qui répète un sommet s'appelle une promenade. D est fausse : pour $k=0$, le seul chemin est le chemin vide d'un sommet vers lui-même ; il n'existe aucun chemin de longueur $0$ entre deux sommets distincts.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un chemin de longueur $3$ comporte exactement $4$ sommets, extrémités comprises. » et la proposition B : « Un chemin de longueur $1$ est exactement un arc du graphe. ».`,
    r`**Étape 1 — Chercher un chemin direct.**
On part du sommet $3$. Les arcs sortants de $3$ sont $3 \to 4$ uniquement (d'après la liste : $1 \to 2$, $2 \to 3$, $3 \to 4$, $2 \to 4$, $1 \to 3$, $4 \to 1$). Il n'y a donc pas d'arc $3 \to 1$ : aucun chemin de longueur $1$ ne convient.

**Étape 2 — Chercher un chemin de longueur 2.**
Depuis $4$, l'arc $4 \to 1$ existe. La suite $3 \to 4 \to 1$ est donc un chemin de longueur $2$ allant de $3$ vers $1$.

**Étape 3 — Conclure.**
On a trouvé un chemin de longueur $2$ et il n'en existe pas de longueur $1$ : la longueur minimale est $2$.

> **Conclusion.** La longueur du plus court chemin de $3$ vers $1$ est $\boxed{2}$.`,
    r`**Étape 1 — Partir de $1$ et avancer jusqu'au bout.**
Les arcs utiles sont $1 \to 2$, $2 \to 3$, $3 \to 2$ et $1 \to 1$. Depuis $1$, on peut soit rester en $1$ par la boucle, soit aller en $2$.

**Étape 2 — Explorer les deux cas.**
- Si le premier pas est $1 \to 1$, il reste deux pas à faire pour finir en $2$. Le seul moyen est de rester encore en $1$ puis d'emprunter $1 \to 2$ : on obtient $1 \to 1 \to 1 \to 2$.
- Si le premier pas est $1 \to 2$, on doit repartir de $2$ : le seul arc sortant est $2 \to 3$, puis $3 \to 2$ permet de finir en $2$. On obtient $1 \to 2 \to 3 \to 2$.

**Étape 3 — Compter.**
Il y a donc exactement deux chemins de longueur $3$ allant de $1$ vers $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Structurer l'exploration.**
Partant de $1$, le seul arc est $1 \to 2$. Ensuite, depuis $2$, on peut aller en $1$ (arc $2 \to 1$) ou en $3$ (arc $2 \to 3$). Depuis $3$, le seul arc est $3 \to 2$, et depuis $1$, le seul arc est $1 \to 2$.

**Étape 2 — Lister les promenades de longueur 4 revenant en 1.**
Pour finir en $1$ au quatrième pas, il faut nécessairement être en $2$ au troisième pas puis emprunter $2 \to 1$. Les deux premières étapes forment donc un chemin de longueur 2 de $1$ vers $2$ :
- $1 \to 2 \to 1$, prolongé par $2 \to 1$ : $1 \to 2 \to 1 \to 2 \to 1$ ;
- $1 \to 2 \to 3$, prolongé par $3 \to 2$ puis $2 \to 1$ : $1 \to 2 \to 3 \to 2 \to 1$.

**Étape 3 — Vérifier.**
Ces deux suites utilisent bien des arcs du graphe et reviennent en $1$ en $4$ arcs. Il n'y a pas d'autre choix possible depuis $2$.

> **Conclusion.** Le nombre de chemins de longueur $4$ allant de $1$ vers $1$ est $\boxed{2}$.`,
    r`**Étape 1 — Comprendre « chemin simple ».**
Un chemin simple est un chemin dont tous les sommets sont deux à deux distincts (les arcs le sont alors aussi). Dans un graphe à $5$ sommets, un tel chemin visite donc au plus $5$ sommets différents.

**Étape 2 — Relier le nombre de sommets à la longueur.**
Un chemin qui visite $5$ sommets comporte $4$ arcs : sa longueur est $4$. Une longueur plus grande obligerait à visiter au moins $6$ sommets, ce qui est impossible ici.

**Étape 3 — Vérifier que la borne est atteinte.**
Un graphe complet à $5$ sommets permet par exemple le chemin simple $1 \to 2 \to 3 \to 4 \to 5$, de longueur $4$. La longueur maximale est donc bien $4$ : c'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Definir un chemin simple.**
Un chemin simple est un chemin dont les sommets sont deux à deux distincts. Pour vérifier qu'un chemin est simple, il suffit donc de contrôler qu'aucun sommet n'apparaît deux fois dans la suite.

**Étape 2 — Tester chaque proposition.**
A : le chemin $1 \to 2 \to 3 \to 1$ répète le sommet $1$ : il n'est pas simple. B : $1 \to 2 \to 4$ comporte les trois sommets distincts $1, 2, 4$ et les arcs existent : il est simple. C : $1 \to 2 \to 3$ comporte les sommets distincts $1, 2, 3$ et deux arcs : c'est un chemin simple de longueur $2$. D : $1 \to 2 \to 4 \to 2$ répète le sommet $2$ : il n'est pas simple.

**Étape 3 — Conclure.**
Seules les propositions B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Le chemin $1 \to 2 \to 4$ est un chemin simple. » et la proposition C : « Le chemin $1 \to 2 \to 3$ est un chemin simple de longueur $2$. ».`,
    r`**Étape 1 — Recenser les chemins de longueur 2 par sommet de départ.**
Un chemin de longueur $2$ est de la forme $i \to k \to j$ : on choisit un premier arc sortant de $i$, puis un arc sortant de $k$.

**Étape 2 — Compter pour chaque sommet de départ.**
- Depuis $1$ : $1 \to 2$, puis $2 \to 3$ ou $2 \to 4$, soit $2$ chemins.
- Depuis $2$ : $2 \to 3$ puis $3 \to 1$ ou $3 \to 4$, soit $2$ chemins ; l'arc $2 \to 4$ n'aboutit à rien car $4$ n'a aucun arc sortant.
- Depuis $3$ : $3 \to 1$ puis $1 \to 2$, soit $1$ chemin ; $3 \to 4$ n'a pas de suite.
- Depuis $4$ : aucun arc sortant, donc $0$ chemin.

**Étape 3 — Totaliser.**
On obtient $2 + 2 + 1 + 0 = 5$ chemins de longueur $2$ au total.

> **Conclusion.** Le nombre total de chemins de longueur $2$ est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la borne d'un chemin simple.**
Un chemin simple ne peut pas répéter de sommet : il visite donc au plus autant de sommets que le graphe en possède. Ici le graphe possède $7$ sommets, donc un chemin simple comporte au plus $7$ sommets.

**Étape 2 — En déduire la longueur maximale.**
Un chemin qui comporte $7$ sommets est formé de $7 - 1 = 6$ arcs. Sa longueur est donc au plus $6$. Une longueur $7$ exigerait $8$ sommets distincts, ce qui est impossible dans un graphe à $7$ sommets.

**Étape 3 — Conclusion.**
La longueur maximale possible est $6$, atteinte lorsque le graphe contient un chemin passant par ses $7$ sommets.

> **Conclusion.** La longueur maximale d'un chemin simple est $\boxed{6}$.`,
    r`**Étape 1 — Décomposer un chemin de longueur 3.**
Un chemin de longueur $3$ de $1$ vers $2$ s'écrit $1 \to a \to b \to 2$. Dans le graphe complet orienté sans boucle, tous les arcs entre sommets distincts existent, mais aucun sommet ne peut être suivi de lui-même.

**Étape 2 — Compter selon le choix de $a$.**
On doit avoir $a \ne 1$, $b \ne a$ et $b \ne 2$.
- Si $a = 2$ : alors $b \in \{1, 3, 4\}$, soit $3$ choix.
- Si $a = 3$ : alors $b \in \{1, 4\}$ (ni $3$, ni $2$), soit $2$ choix.
- Si $a = 4$ : alors $b \in \{1, 3\}$, soit $2$ choix.

**Étape 3 — Additionner et vérifier.**
Le nombre total de chemins est $3 + 2 + 2 = 7$. Chaque choix de $(a,b)$ donne bien un arc $1 \to a$, un arc $a \to b$ et un arc $b \to 2$, tous valides.

> **Conclusion.** Le nombre de chemins de longueur $3$ allant de $1$ vers $2$ est $\boxed{7}$.`,
    r`**Étape 1 — Écrire la forme d'un chemin de longueur 2.**
Un chemin de longueur $2$ allant de $i$ vers $j$ s'écrit $i \to \ell \to j$, où $\ell$ est un sommet intermédiaire. Il faut donc que $i \to \ell$ et $\ell \to j$ soient des arcs du graphe.

**Étape 2 — Utiliser l'absence de boucle.**
Dans le graphe complet orienté sans boucle, un arc relie deux sommets distincts. La condition $i \to \ell$ impose donc $\ell \ne i$, et la condition $\ell \to j$ impose $\ell \ne j$. Comme $i \ne j$, le sommet $\ell$ peut être n'importe lequel des $n$ sommets sauf $i$ et $j$.

**Étape 3 — Conclure.**
Il reste $n - 2$ choix possibles pour $\ell$, donc $n - 2$ chemins de longueur $2$ de $i$ vers $j$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $n-2$ ».`,
    r`**Étape 1 — Analyser les chemins de longueur 0.**
Pour $k=0$, le seul chemin d'un sommet $i$ vers lui-même est le chemin vide, formé du seul sommet $i$. Il n'existe aucun chemin de longueur $0$ entre deux sommets distincts.

**Étape 2 — Vérifier chaque proposition.**
A est vraie : le chemin vide de $1$ vers $1$ existe. B est fausse : il n'y a pas de chemin vide de $1$ vers $2$. C est fausse : le chemin $1 \to 2 \to 3 \to 1 \to 2$ répète les sommets $1$ et $2$, ce n'est donc pas un chemin simple. D est vraie : $1 \to 2 \to 3 \to 1$ est une suite de $3$ arcs du graphe, de longueur $3$, qui part de $1$ et revient en $1$.

**Étape 3 — Conclure.**
Les propositions A et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe un chemin de longueur $0$ du sommet $1$ vers le sommet $1$. » et la proposition D : « Le chemin $1 \to 2 \to 3 \to 1$ est un chemin de longueur $3$ du sommet $1$ vers le sommet $1$. ».`,
    r`**Étape 1 — Suivre les promenades par catégories de sommets.**
Sur le carré, notons $a_k$ le nombre de chemins de longueur $k$ de $1$ vers $1$, $b_k$ le nombre de chemins de longueur $k$ de $1$ vers $2$ (ou vers $4$, par symétrie) et $c_k$ le nombre de chemins de longueur $k$ de $1$ vers $3$. On a $a_0 = 1$, $b_0 = 0$, $c_0 = 0$.

**Étape 2 — Établir les relations de passage.**
Pour revenir en $1$ au pas $k+1$, il faut être en $2$ ou en $4$ au pas $k$, d'où $a_{k+1} = 2b_k$. Pour atteindre $2$ ou $4$, il faut être en $1$ ou en $3$ : $b_{k+1} = a_k + c_k$. Enfin, pour atteindre $3$, il faut être en $2$ ou en $4$ : $c_{k+1} = 2b_k$.

**Étape 3 — Calculer de proche en proche.**
- $k=1$ : $a_1 = 0$, $b_1 = 1$, $c_1 = 0$.
- $k=2$ : $a_2 = 2$, $b_2 = 0$, $c_2 = 2$.
- $k=3$ : $a_3 = 0$, $b_3 = 4$, $c_3 = 0$.
- $k=4$ : $a_4 = 2 \times 4 = 8$.

> **Conclusion.** Le nombre de chemins de longueur $4$ allant de $1$ vers $1$ est $\boxed{8}$.`,
    r`**Étape 1 — Se souvenir de $M^0$.**
Pour tout graphe orienté à $r$ sommets de matrice d'adjacence $M$, la matrice $M^0$ est la matrice identité $I_r$ : son coefficient $(i,j)$ vaut $1$ si $i=j$ et $0$ sinon.

**Étape 2 — Interpréter le nombre de chemins.**
Le coefficient $(I_r)_{ii} = 1$ correspond à l'unique chemin vide de longueur $0$ du sommet $i$ vers lui-même. Pour $i \ne j$, $(I_r)_{ij} = 0$ car aucun chemin de longueur $0$ ne relie deux sommets distincts.

**Étape 3 — Additionner.**
Le nombre total de chemins de longueur $0$ est donc la somme des coefficients de $I_r$, c'est-à-dire la somme de $r$ termes égaux à $1$. On obtient $r$, ce qui correspond à la proposition C. La proposition A oublie les chemins vides, la proposition B n'en compte qu'un et la proposition D compte $r$ chemins par sommet de départ.

> **Conclusion.** La bonne réponse est la proposition C : « $r$ ».`,
  ],
  "exp-matrices-p7-s3": [
    r`**Étape 1 — Appliquer le théorème.**
Le coefficient $(M^2)_{13}$ compte les chemins de longueur $2$ allant du sommet $1$ vers le sommet $3$. On le calcule en multipliant la ligne $1$ de $M$ par la colonne $3$ de $M$.

**Étape 2 — Faire le calcul.**
La ligne $1$ de $M$ est $(0, 1, 0, 0)$ et la colonne $3$ est $(0, 1, 0, 0)^{\mathsf{T}}$ (seul $m_{23} = 1$ est non nul). Ainsi
$$(M^2)_{13} = 0 \times 0 + 1 \times 1 + 0 \times 0 + 0 \times 0 = 1.$$

**Étape 3 — Vérifier sur le graphe.**
Le seul chemin de longueur $2$ de $1$ vers $3$ est $1 \to 2 \to 3$ : l'arc $1 \to 2$ existe et l'arc $2 \to 3$ aussi. Il y en a donc bien un seul.

> **Conclusion.** Le nombre de chemins de longueur $2$ allant de $1$ vers $3$ est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le théorème du cours.**
Pour tout $k \in \mathbb{N}$ et tous sommets $i, j$, le coefficient $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$.

**Étape 2 — Identifier la bonne proposition.**
Cette formulation correspond exactement à la proposition B. L'ordre des indices est essentiel : le premier indice donne le sommet de départ (la ligne) et le second le sommet d'arrivée (la colonne).

**Étape 3 — Éliminer les distracteurs.**
La proposition A inverse départ et arrivée : elle décrit $(M^k)_{ji}$ et non $(M^k)_{ij}$. La proposition C mélange les rôles de $k$ et des indices $i, j$. La proposition D compte des chemins de longueur au plus $k$ ($k=0,1,\ldots,k$), ce qui correspondrait à une somme de puissances et non au seul coefficient de $M^k$.

> **Conclusion.** La bonne réponse est la proposition B : « au nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$ ».`,
    r`**Étape 1 — Se rappeler de $M^0$.**
Par convention, pour un graphe à $r$ sommets, $M^0 = I_r$ est la matrice identité. Son coefficient $(i,j)$ vaut $1$ si $i = j$ et $0$ si $i \ne j$.

**Étape 2 — Appliquer à l'indice demandé.**
Ici $r = 3$ et l'on demande le coefficient $(M^0)_{12}$. Comme $1 \ne 2$, ce coefficient est nul : $(M^0)_{12} = 0$.

**Étape 3 — Interpréter.**
Cela signifie qu'il n'existe aucun chemin de longueur $0$ allant du sommet $1$ vers le sommet $2$ : le seul chemin de longueur $0$ partant de $1$ est le chemin vide qui arrive en $1$ lui-même.

> **Conclusion.** La réponse est « 0 » : $(M^0)_{12} = 0$.`,
    r`**Étape 1 — Écrire la formule du produit.**
Pour $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$, le coefficient $(M^2)_{32}$ est le produit de la ligne $3$ de $M$ par la colonne $2$ de $M$ :
$$(M^2)_{32} = \sum_{\ell=1}^{4} m_{3\ell}\, m_{\ell 2}.$$

**Étape 2 — Développer terme à terme.**
La ligne $3$ vaut $(1, 0, 0, 1)$ et la colonne $2$ vaut $(1, 0, 0, 1)^{\mathsf{T}}$. Donc
$$(M^2)_{32} = 1 \times 1 + 0 \times 0 + 0 \times 0 + 1 \times 1 = 2.$$

**Étape 3 — Vérifier par les chemins.**
Les deux chemins de longueur $2$ de $3$ vers $2$ sont $3 \to 1 \to 2$ et $3 \to 4 \to 2$. Les arcs $3 \to 1$, $1 \to 2$, $3 \to 4$ et $4 \to 2$ figurent bien dans la matrice.

> **Conclusion.** Le coefficient $(M^2)_{32}$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Définir $M^0$.**
Pour un graphe orienté à $r$ sommets de matrice d'adjacence $M$, la puissance $M^0$ est la matrice identité $I_r$. Ses coefficients diagonaux valent donc tous $1$ et ses autres coefficients $0$.

**Étape 2 — Interpréter le coefficient diagonal.**
$(M^0)_{ii} = 1$ correspond à l'unique chemin de longueur $0$ allant du sommet $i$ vers lui-même : le chemin vide, réduit au sommet $i$, sans aucun arc emprunté.

**Étape 3 — Vérifier sur la définition.**
La définition du cours précise que pour $k = 0$, il n'y a qu'un chemin vide de $i$ vers $i$ et aucun de $i$ vers $j$ si $i \ne j$. Le coefficient diagonal $(M^0)_{ii}$ vaut donc bien $1$.

> **Conclusion.** La réponse est « 1 » : $(M^0)_{ii} = 1$.`,
    r`**Étape 1 — Calculer d'abord $M^2$.**
En multipliant $M = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{pmatrix}$ par elle-même, on obtient
$$M^2 = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}.$$

**Étape 2 — Multiplier par $M$ pour avoir $(M^3)_{22}$.**
Le coefficient $(M^3)_{22} = (M^2 M)_{22}$ est le produit de la ligne $2$ de $M^2$, soit $(1, 0, 0, 1)$, par la colonne $2$ de $M$, soit $(1, 0, 0, 1)^{\mathsf{T}}$ :
$$(M^3)_{22} = 1 \times 1 + 0 \times 0 + 0 \times 0 + 1 \times 1 = 2.$$

**Étape 3 — Vérifier par les chemins.**
Les deux chemins de longueur $3$ revenant en $2$ sont $2 \to 3 \to 1 \to 2$ et $2 \to 3 \to 4 \to 2$.

> **Conclusion.** Le coefficient $(M^3)_{22}$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Se ramener à la somme des coefficients de $M^2$.**
D'après le théorème, chaque coefficient $(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$. La somme de tous les coefficients de $M^2$ compte donc tous les chemins de longueur $2$, quels que soient leur départ et leur arrivée.

**Étape 2 — Calculer $M^2$.**
On trouve
$$M^2 = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}.$$

**Étape 3 — Additionner les coefficients.**
Ligne par ligne : $1 + 2 + 2 + 1 = 6$. Le graphe comporte donc $6$ chemins de longueur $2$ au total. On peut aussi les lister : $1 \to 2 \to 3$, $2 \to 3 \to 1$, $2 \to 3 \to 4$, $3 \to 1 \to 2$, $3 \to 4 \to 2$, $4 \to 2 \to 3$.

> **Conclusion.** Le nombre total de chemins de longueur $2$ est $\boxed{6}$.`,
    r`**Étape 1 — Écrire la somme d'une ligne.**
La somme des coefficients de la ligne $i$ de $M^2$ vaut $\sum_{j} (M^2)_{ij}$. D'après le théorème, $(M^2)_{ij}$ est le nombre de chemins de longueur $2$ allant de $i$ vers $j$.

**Étape 2 — Interpréter la somme.**
En sommant sur tous les sommets d'arrivée $j$, on compte tous les chemins de longueur $2$ dont le sommet de départ est $i$, sans restriction sur l'arrivée. C'est donc le nombre de chemins de longueur $2$ partant du sommet $i$.

**Étape 3 — Identifier la proposition.**
C'est la proposition A. La proposition B correspond à la somme de la colonne $i$, la proposition C à la somme de tous les coefficients de $M^2$ et la proposition D à la somme de la ligne $i$ de $M$ (chemins de longueur $1$).

> **Conclusion.** La bonne réponse est la proposition A : « au nombre de chemins de longueur $2$ partant du sommet $i$ ».`,
    r`**Étape 1 — Lire les coefficients de $M^3$.**
Le coefficient $(M^3)_{ij}$ compte les chemins de longueur $3$ de $i$ vers $j$. Dans la matrice donnée : $(M^3)_{22} = 2$, $(M^3)_{21} = 0$, $(M^3)_{44} = 1$.

**Étape 2 — Vérifier chaque proposition.**
A est vraie : $(M^3)_{22} = 2$. B est fausse : $(M^3)_{21} = 0$, donc aucun chemin de longueur $3$ ne va de $2$ vers $1$. C est vraie : $(M^3)_{44} = 1$. Pour D, on additionne tous les coefficients : ligne 1 : $1 + 1 = 2$, ligne 2 : $2$, ligne 3 : $2$, ligne 4 : $1 + 1 = 2$, soit $2 + 2 + 2 + 2 = 8$ : D est vraie.

**Étape 3 — Conclure.**
Les propositions A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il y a exactement $2$ chemins de longueur $3$ allant du sommet $2$ vers le sommet $2$. », la proposition C : « Il y a un chemin de longueur $3$ allant du sommet $4$ vers le sommet $4$. » et la proposition D : « Le nombre total de chemins de longueur $3$ est $8$. ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ :
$$M^2 = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer $M^3 = M^2 M$.**
$$M^3 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}.$$
Le coefficient $(3,2)$ de $M^3$ est donc $3$.

**Étape 3 — Vérifier par les chemins.**
Depuis $2$, on peut aller en $1$ ou rester en $2$ par la boucle ; depuis $1$, le seul arc mène en $2$. Les trois chemins de longueur $3$ allant de $2$ vers $2$ sont donc $2 \to 1 \to 2 \to 2$, $2 \to 2 \to 1 \to 2$ et $2 \to 2 \to 2 \to 2$.

> **Conclusion.** Le coefficient $(M^3)_{22}$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Relier la question à $M^3$.**
Le nombre de chemins de longueur $3$ partant du sommet $3$, toutes arrivées confondues, est la somme des coefficients de la ligne $3$ de $M^3$.

**Étape 2 — Calculer la ligne 3 de $M^3$.**
On a $M^2 = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}$, donc la ligne $3$ de $M^3 = M^2 M$ est la ligne $3$ de $M^2$, soit $(0, 2, 0, 0)$, multipliée par $M$ :
$$(0, 2, 0, 0)\, M = 2 \times \text{ligne } 2 \text{ de } M = 2 \times (0, 0, 1, 0) = (0, 0, 2, 0).$$

**Étape 3 — Additionner.**
La somme de la ligne $3$ de $M^3$ vaut $0 + 0 + 2 + 0 = 2$. Les deux chemins sont $3 \to 1 \to 2 \to 3$ et $3 \to 4 \to 2 \to 3$.

> **Conclusion.** Le nombre de chemins de longueur $3$ partant du sommet $3$ est $\boxed{2}$.`,
    r`**Étape 1 — Écrire la somme d'une colonne.**
La somme des coefficients de la colonne $j$ de $M^k$ est $\sum_{i} (M^k)_{ij}$. Or $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant de $i$ vers $j$.

**Étape 2 — Interpréter la somme.**
En sommant sur tous les sommets de départ $i$, on compte tous les chemins de longueur $k$ qui arrivent au sommet $j$, quel que soit leur point de départ. C'est donc le nombre de chemins de longueur $k$ arrivant au sommet $j$.

**Étape 3 — Identifier la proposition.**
C'est la proposition C. La proposition A décrit la somme de la ligne $j$, la proposition B la somme de tous les coefficients de $M^k$, et la proposition D n'a pas d'interprétation correcte en termes de chemins comptés avec multiplicité.

> **Conclusion.** La bonne réponse est la proposition C : « au nombre de chemins de longueur $k$ arrivant au sommet $j$ ».`,
    r`**Étape 1 — Lire les coefficients utiles de $M^2$.**
D'après le théorème, $(M^2)_{ij}$ est le nombre de chemins de longueur $2$ de $i$ vers $j$. La matrice donnée fournit $(M^2)_{24} = 1$, $(M^2)_{32} = 2$, $(M^2)_{42} = 0$.

**Étape 2 — Vérifier les propositions A et B.**
A est vraie : $(M^2)_{24} = 1$, il y a un chemin de longueur $2$ de $2$ vers $4$. B est vraie : $(M^2)_{32} = 2$, il y a deux chemins de longueur $2$ de $3$ vers $2$.

**Étape 3 — Réfuter C et D.**
C est fausse : $(M^2)_{42} = 0$. Pour D, on additionne tous les coefficients de $M^2$ : ligne 1 : $1$, ligne 2 : $2$, ligne 3 : $2$, ligne 4 : $1$, soit $1 + 2 + 2 + 1 = 6$ chemins et non $5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il y a un chemin de longueur $2$ du sommet $2$ vers le sommet $4$. » et la proposition B : « Il y a deux chemins de longueur $2$ du sommet $3$ vers le sommet $2$. ».`,
    r`**Étape 1 — Utiliser la puissance précédente.**
On a déjà calculé
$$M^3 = \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 1 & 0 & 0 & 1 \end{pmatrix}.$$
Le nombre total de chemins de longueur $4$ est la somme de tous les coefficients de $M^4 = M^3 M$.

**Étape 2 — Calculer $M^4$.**
En multipliant $M^3$ par $M$, on obtient
$$M^4 = \begin{pmatrix} 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 2 & 0 & 0 & 2 \\ 0 & 2 & 0 & 0 \end{pmatrix}.$$

**Étape 3 — Additionner les coefficients.**
Ligne par ligne : $2 + 2 + 4 + 2 = 10$. Il y a donc $10$ chemins de longueur $4$ dans tout le graphe.

> **Conclusion.** Le nombre total de chemins de longueur $4$ est $\boxed{10}$.`,
    r`**Étape 1 — Rappeler la démonstration.**
Dans la démonstration par récurrence, un chemin de longueur $k+1$ de $i$ vers $j$ se décompose de façon unique en un chemin de longueur $k$ de $i$ vers un sommet intermédiaire $\ell$, suivi d'un arc de $\ell$ vers $j$.

**Étape 2 — Traduire en coefficients.**
Pour un $\ell$ fixé, il y a $(M^k)_{i\ell}$ chemins de longueur $k$ de $i$ vers $\ell$ et $m_{\ell j}$ arcs de $\ell$ vers $j$. Le nombre de chemins de longueur $k+1$ dont l'avant-dernier sommet est $\ell$ vaut donc $(M^k)_{i\ell}\, m_{\ell j}$. En sommant sur $\ell$, on reconnaît le produit matriciel :
$$(M^{k+1})_{ij} = (M^k M)_{ij} = \sum_{\ell=1}^{r} (M^k)_{i\ell}\, m_{\ell j}.$$

**Étape 3 — Éliminer les autres formules.**
A additionne un coefficient de $M^k$ et un coefficient de $M$, ce qui n'a pas de sens combinatoire. B échange l'ordre des indices du produit et ne correspond pas à la décomposition. C multiplie $(M^k)_{ij}$ par la somme des coefficients diagonaux de $M$, sans rapport avec les chemins.

> **Conclusion.** La bonne réponse est la proposition D : « $(M^{k+1})_{ij} = \sum_{\ell=1}^{r} (M^k)_{i\ell}\, m_{\ell j}$ ».`,
    r`**Étape 1 — Calculer les premières puissances de $M$.**
Pour $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ :
$$M^2 = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad M^3 = \begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix}, \qquad M^4 = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer $M^5 = M^4 M$.**
$$M^5 = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 8 & 5 \\ 5 & 3 \end{pmatrix}.$$
Le coefficient $(M^5)_{11}$ vaut donc $8$.

**Étape 3 — Interpréter.**
Il y a $8$ chemins de longueur $5$ allant de $1$ vers $1$ : on retrouve le nombre de Fibonacci canonique associé aux chemins sur ce graphe à boucle. Le coefficient $(M^5)_{11}$ est bien le nombre demandé par le théorème.

> **Conclusion.** Le nombre de chemins de longueur $5$ allant de $1$ vers $1$ est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $M^2$ et conjecturer.**
On a $M = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et
$$M^2 = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}.$$
On conjecture que pour tout $n \ge 1$, $M^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Démontrer par récurrence.**
Initialisation : pour $n = 1$, $M^1 = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, ce qui correspond à la formule avec $n = 1$. Hérédité : si $M^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$, alors
$$M^{n+1} = M^n M = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & n+1 \\ 0 & 1 \end{pmatrix}.$$
La propriété est donc vraie pour tout $n \ge 1$.

**Étape 3 — Lire le coefficient demandé.**
Le coefficient situé en ligne $1$, colonne $2$ de $M^n$ est donc $n$. On peut aussi voir qu'il compte les chemins de longueur $n$ de $1$ vers $2$ : rester en $1$ grâce à la boucle $n-1$ fois puis emprunter $1 \to 2$ une fois, d'où $n$ chemins.

> **Conclusion.** Le coefficient $(M^n)_{12}$ vaut $\boxed{n}$.`,
    r`**Étape 1 — Lire les coefficients de $M^4$.**
La matrice $M^4 = \begin{pmatrix} 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 2 & 0 & 0 & 2 \\ 0 & 2 & 0 & 0 \end{pmatrix}$ donne directement, par le théorème, les nombres de chemins de longueur $4$ entre tous les couples de sommets.

**Étape 2 — Vérifier chaque proposition.**
A : $(M^4)_{13} = 0$ et non $2$, donc A est fausse. B : $(M^4)_{12} = 2$, donc B est vraie. C : on additionne tous les coefficients : ligne 1 : $2$, ligne 2 : $2$, ligne 3 : $4$, ligne 4 : $2$, soit $2 + 2 + 4 + 2 = 10$ : C est vraie. D : $(M^4)_{22} = 0$, donc aucun chemin de longueur $4$ ne va de $2$ vers $2$ : D est fausse.

**Étape 3 — Conclure.**
Seules les propositions B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Il y a deux chemins de longueur $4$ allant du sommet $1$ vers le sommet $2$. » et la proposition C : « Le nombre total de chemins de longueur $4$ dans le graphe est $10$. ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M = \begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$ :
$$M^2 = \begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix} = \begin{pmatrix} 2 \times 3 & 0 \\ 0 & 3 \times 2 \end{pmatrix} = \begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}.$$

**Étape 2 — Élever au carré pour obtenir $M^4$.**
$$M^4 = (M^2)^2 = \begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix} = \begin{pmatrix} 36 & 0 \\ 0 & 36 \end{pmatrix}.$$

**Étape 3 — Interpréter.**
Le coefficient $(M^4)_{11} = 36$ est le nombre de chemins de longueur $4$ allant de $1$ vers $1$. Concrètement, un tel chemin fait deux allers-retours : $1 \to 2$ (2 choix) puis $2 \to 1$ (3 choix) puis $1 \to 2$ (2 choix) puis $2 \to 1$ (3 choix), soit $2 \times 3 \times 2 \times 3 = 36$ chemins.

> **Conclusion.** Le nombre de chemins de longueur $4$ allant de $1$ vers $1$ est $\boxed{36}$.`,
    r`**Étape 1 — Analyser un chemin de longueur $k+1$.**
Un chemin de longueur $k+1$ de $i$ vers $j$ s'écrit $i = s_0 \to s_1 \to \cdots \to s_k \to s_{k+1} = j$. Son avant-dernier sommet est $\ell = s_k$, et le dernier arc est $\ell \to j$.

**Étape 2 — Compter les chemins pour un $\ell$ fixé.**
Pour un $\ell$ fixé, la première partie $i \to \cdots \to \ell$ est un chemin de longueur $k$ de $i$ vers $\ell$ : il y en a $(M^k)_{i\ell}$. La dernière étape est un arc de $\ell$ vers $j$ : il y en a $m_{\ell j}$. Le choix de la première partie et celui du dernier arc étant indépendants, il y a $(M^k)_{i\ell}\, m_{\ell j}$ chemins dont l'avant-dernier sommet est exactement $\ell$.

**Étape 3 — Éliminer les autres propositions.**
B compte des chemins de longueur $k$ entre $i$ et $j$ qui passeraient par $\ell$, ce qui n'est pas le produit écrit. C oublie les chemins de longueur $k$ et ne compte que les arcs directs. D remplace le sommet de départ $i$ par $\ell$, ce qui ne correspond pas au préfixe.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre de chemins de longueur $k+1$ de $i$ vers $j$ dont l'avant-dernier sommet est $\ell$ ».`,
  ],
  "exp-matrices-p7-s4": [
    r`**Étape 1 — Lire le degré dans la matrice.**
Dans la matrice d'adjacence d'un graphe non orienté, le degré du sommet $i$ est la somme des coefficients de la ligne $i$ (c'est aussi la somme de la colonne $i$, car la matrice est symétrique). Ici la ligne $3$ vaut $(1\,;\,1\,;\,0\,;\,1)$.

**Étape 2 — Additionner la ligne $3$.**
$$1 + 1 + 0 + 1 = 3.$$
Les trois coefficients égaux à $1$ de cette ligne correspondent aux arêtes $\{1,3\}$, $\{2,3\}$ et $\{3,4\}$.

**Étape 3 — Vérifier sur le graphe.**
Le sommet $3$ est donc relié aux sommets $1$, $2$ et $4$, et à aucun autre : son degré est bien $3$. On peut aussi compter les $1$ de la colonne $3$, qui vaut $(1\,;\,1\,;\,0\,;\,1)$.

> **Conclusion.** Le degré du sommet $3$ est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler les deux conditions.**
La matrice d'adjacence d'un graphe non orienté simple est symétrique ($m_{ij} = m_{ji}$) et possède une diagonale nulle ($m_{ii} = 0$), car il n'y a ni orientation des arêtes ni boucle.

**Étape 2 — Éliminer les propositions fautives.**
La proposition A n'est pas symétrique : $m_{12} = 1$ alors que $m_{21} = 0$. La proposition B possède un coefficient diagonal non nul : $m_{11} = 1$. La proposition D n'est pas symétrique ($m_{23} = 0$ mais $m_{32} = 1$) et son coefficient $m_{33}$ vaut $1$.

**Étape 3 — Vérifier la proposition C.**
La matrice $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ est symétrique, sa diagonale est nulle et ses coefficients valent $0$ ou $1$ : elle décrit le graphe non orienté d'arêtes $\{1,2\}$ et $\{2,3\}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Sommer les lignes.**
Le nombre d'arêtes d'un graphe non orienté est la moitié de la somme de tous les coefficients de sa matrice d'adjacence, car chaque arête $\{i,j\}$ est comptée deux fois : une fois dans $m_{ij}$ et une fois dans $m_{ji}$.

**Étape 2 — Calculer la somme des coefficients.**
- Ligne $1$ : $0 + 1 + 1 + 0 = 2$.
- Ligne $2$ : $1 + 0 + 1 + 1 = 3$.
- Ligne $3$ : $1 + 1 + 0 + 0 = 2$.
- Ligne $4$ : $0 + 1 + 0 + 0 = 1$.
La somme totale vaut $2 + 3 + 2 + 1 = 8$.

**Étape 3 — Diviser par deux.**
Le graphe possède donc $8 / 2 = 4$ arêtes. On peut les lister pour vérifier : $\{1,2\}$, $\{1,3\}$, $\{2,3\}$ et $\{2,4\}$.

> **Conclusion.** Le graphe possède $\boxed{4}$ arêtes.`,
    r`**Étape 1 — Interpréter le coefficient diagonal.**
Le coefficient $m_{ii}$ compte le nombre d'arêtes reliant le sommet $i$ à lui-même. Dans un graphe non orienté simple, une arête relie toujours deux sommets distincts : il n'y a pas de boucle.

**Étape 2 — En déduire la valeur.**
Aucune arête ne relie $i$ à $i$, donc $m_{ii} = 0$ pour tout sommet $i$. Tous les coefficients diagonaux de la matrice sont nuls.

**Étape 3 — Remarque.**
En revanche, les coefficients hors de la diagonale peuvent valoir $1$ (arête présente) ou $0$ (arête absente). Si l'on autorisait les boucles, un coefficient diagonal pourrait valoir $1$, mais ce n'est pas le cas dans un graphe simple.

> **Conclusion.** La réponse est « 0 » : chacun des coefficients diagonaux $m_{ii}$ est nul.`,
    r`**Étape 1 — Traduire « chaîne de longueur 1 ».**
Une chaîne de longueur $1$ entre le sommet $1$ et le sommet $3$ est une suite $1 \to 3$ formée d'une seule arête : elle existe si et seulement si $\{1,3\}$ est une arête du graphe.

**Étape 2 — Chercher l'arête.**
La liste des arêtes est $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$ et $\{1,3\}$. L'arête $\{1,3\}$ y figure bien, c'est la dernière.

**Étape 3 — Compter.**
Il n'y a qu'une seule façon de relier $1$ à $3$ en un pas, en empruntant l'arête $\{1,3\}$. Le nombre de chaînes de longueur $1$ entre $1$ et $3$ vaut donc $1$.

> **Conclusion.** Le nombre de chaînes de longueur $1$ entre les sommets $1$ et $3$ est $\boxed{1}$.`,
    r`**Étape 1 — Compter par sommet du milieu.**
Une chaîne de longueur $2$ s'écrit $a \to b \to c$ : le sommet $b$ est le milieu. Pour un sommet $b$ fixé, il y a autant de choix pour $a$ que de voisins de $b$, et autant pour $c$. Le nombre de chaînes de milieu $b$ vaut donc $(\deg b)^2$.

**Étape 2 — Relever les degrés.**
Dans ce graphe : $\deg 1 = 1$, $\deg 2 = 2$, $\deg 3 = 2$ et $\deg 4 = 1$.

**Étape 3 — Sommer les carrés.**
$$1^2 + 2^2 + 2^2 + 1^2 = 1 + 4 + 4 + 1 = 10.$$
On retrouve aussi ce résultat en calculant $M^2$ et en sommant ses coefficients.

> **Conclusion.** Le graphe possède $\boxed{10}$ chaînes de longueur $2$ au total.`,
    r`**Étape 1 — Rappeler la définition du degré.**
Le degré d'un sommet est le nombre d'arêtes qui lui sont incidentes, c'est-à-dire le nombre de ses voisins dans un graphe simple.

**Étape 2 — Lister les voisins du sommet $3$.**
Les arêtes du graphe sont $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$ et $\{1,3\}$. Celles qui contiennent le sommet $3$ sont $\{2,3\}$, $\{3,4\}$ et $\{1,3\}$ : le sommet $3$ est donc relié à $2$, à $4$ et à $1$.

**Étape 3 — Conclure.**
Le sommet $3$ possède $3$ voisins, donc son degré vaut $3$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Décomposer la chaîne.**
Une chaîne de longueur $2$ de $1$ à $3$ s'écrit $1 \to a \to 3$, où $a$ est un voisin commun de $1$ et de $3$.

**Étape 2 — Chercher les voisins communs.**
Dans le cycle $1 - 2 - 3 - 4 - 1$, le sommet $1$ a pour voisins $2$ et $4$, et le sommet $3$ a aussi pour voisins $2$ et $4$. Les sommets $a$ possibles sont donc $2$ et $4$.

**Étape 3 — Lister les chaînes.**
On obtient les deux chaînes $1 \to 2 \to 3$ et $1 \to 4 \to 3$. Il y en a exactement $2$.

> **Conclusion.** Le nombre de chaînes de longueur $2$ entre les sommets $1$ et $3$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Dans un graphe non orienté, l'arête $\{i,j\}$ est la même que $\{j,i\}$, donc $m_{ij} = m_{ji}$ : la matrice est symétrique. A est vraie. La somme de la ligne $i$ compte les arêtes incidentes au sommet $i$, c'est-à-dire son degré : B est vraie.

**Étape 2 — Réfuter C.**
Un graphe simple ne comporte pas de boucle, donc les coefficients diagonaux sont nuls et non égaux à $1$. C est fausse.

**Étape 3 — Réfuter D.**
Chaque arête $\{i,j\}$ apparaît deux fois dans la matrice, en $m_{ij}$ et en $m_{ji}$. La somme de tous les coefficients vaut donc le double du nombre d'arêtes, et non le nombre d'arêtes. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La matrice est symétrique : $m_{ij} = m_{ji}$ pour tous $i$ et $j$. » et la proposition B : « La somme des coefficients de la ligne $i$ est le degré du sommet $i$. ».`,
    r`**Étape 1 — Utiliser la symétrie de $M$.**
La matrice d'adjacence $M$ est symétrique, donc $M^{\top} = M$. On en déduit, pour tout $k \in \mathbb{N}$, $(M^k)^{\top} = (M^{\top})^k = M^k$ : la matrice $M^k$ est elle aussi symétrique.

**Étape 2 — Traduire sur les coefficients.**
La symétrie de $M^k$ signifie exactement $(M^k)_{ij} = (M^k)_{ji}$ pour tous sommets $i$ et $j$.

**Étape 3 — Interpréter.**
Le coefficient $(M^k)_{ij}$ compte les chaînes de longueur $k$ entre $i$ et $j$. Dans un graphe non orienté, une chaîne se parcourt dans les deux sens : il y a autant de chaînes de $i$ à $j$ que de $j$ à $i$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout $k$, on a $(M^k)_{ij} = (M^k)_{ji}$.`,
    r`**Étape 1 — Décomposer la chaîne.**
Une chaîne de longueur $2$ de $1$ à $2$ s'écrit $1 \to a \to 2$, avec $a$ voisin de $1$ et voisin de $2$. Il faut donc chercher les voisins communs de $1$ et de $2$.

**Étape 2 — Déterminer les voisins.**
Les arêtes sont $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,1\}$ et $\{1,3\}$. Le sommet $1$ a pour voisins $2$, $4$ et $3$. Le sommet $2$ a pour voisins $1$ et $3$.

**Étape 3 — Intersection et conclusion.**
Les voisins communs sont $\{2,4,3\} \cap \{1,3\} = \{3\}$. La seule chaîne de longueur $2$ de $1$ à $2$ est donc $1 \to 3 \to 2$. Remarquons que l'arête $\{1,2\}$ ne donne pas de chaîne de longueur $2$, mais une chaîne de longueur $1$.

> **Conclusion.** Le nombre de chaînes de longueur $2$ entre les sommets $1$ et $2$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la matrice et calculer $M^2$.**
Pour le cycle $1 - 2 - 3 - 4 - 1$,
$$M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}.$$
La ligne $1$ de $M^2$ s'obtient en multipliant $(0\,;\,1\,;\,0\,;\,1)$ par chaque colonne de $M$ : on trouve $(2\,;\,0\,;\,2\,;\,0)$. En effet $(M^2)_{11} = 2$ (les deux allers-retours $1 \to 2 \to 1$ et $1 \to 4 \to 1$) et $(M^2)_{13} = 2$ (les deux chaînes $1 \to 2 \to 3$ et $1 \to 4 \to 3$).

**Étape 2 — Compléter les autres lignes.**
Par symétrie du cycle, les lignes $2$ et $4$ sont $(0\,;\,2\,;\,0\,;\,2)$ et la ligne $3$ est $(2\,;\,0\,;\,2\,;\,0)$.

**Étape 3 — Identifier la bonne matrice.**
On obtient
$$M^2 = \begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix},$$
soit la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Lire le graphe décrit par $M$.**
La matrice est symétrique à diagonale nulle : elle décrit un graphe non orienté simple. Les coefficients égaux à $1$ donnent les arêtes $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{2,4\}$ et $\{3,4\}$.

**Étape 2 — Vérifier A et B.**
Il y a $5$ arêtes dans la liste : A est vraie. La ligne $2$ vaut $(1\,;\,0\,;\,1\,;\,1)$, sa somme vaut $3$, donc le sommet $2$ est de degré $3$ : B est vraie.

**Étape 3 — Vérifier C et D.**
$(M^2)_{14}$ est le produit de la ligne $1$, $(0\,;\,1\,;\,1\,;\,0)$, par la colonne $4$, $(0\,;\,1\,;\,1\,;\,0)$ : on obtient $1 + 1 = 2$, et non $0$. C est fausse. $(M^2)_{11} = 0 \times 0 + 1 \times 1 + 1 \times 1 + 0 \times 0 = 2$, qui est le degré du sommet $1$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le graphe possède $5$ arêtes. », la proposition B : « Le sommet $2$ est de degré $3$. » et la proposition D : « Le coefficient $(M^2)_{11}$ vaut $2$. ».`,
    r`**Étape 1 — Compter par sommet central.**
Une chaîne de longueur $2$ s'écrit $a \to b \to c$ avec $b$ sommet central. Pour un sommet $b$ fixé, il y a $\deg(b)$ choix pour $a$ et $\deg(b)$ choix pour $c$, soit $(\deg b)^2$ chaînes de milieu $b$.

**Étape 2 — Relever les degrés.**
Chaque sommet de $\{1\,;\,2\}$ est relié aux trois sommets de $\{3\,;\,4\,;\,5\}$ : $\deg 1 = \deg 2 = 3$. Chaque sommet de $\{3\,;\,4\,;\,5\}$ est relié aux deux sommets de $\{1\,;\,2\}$ : $\deg 3 = \deg 4 = \deg 5 = 2$.

**Étape 3 — Sommer les carrés.**
$$9 + 9 + 4 + 4 + 4 = 30.$$
Le graphe compte donc $30$ chaînes de longueur $2$ au total.

> **Conclusion.** Le nombre total de chaînes de longueur $2$ est $\boxed{30}$.`,
    r`**Étape 1 — Relier la somme des degrés au nombre d'arêtes.**
Chaque arête $\{i,j\}$ contribue pour $1$ au degré de $i$ et pour $1$ au degré de $j$. En sommant les degrés de tous les sommets, chaque arête est donc comptée exactement deux fois : la somme des degrés vaut $2 \times$ le nombre d'arêtes.

**Étape 2 — Utiliser la parité.**
La somme des degrés est donc toujours un nombre pair, égal au double d'un entier. Or $7$ est impair.

**Étape 3 — Conclure.**
Aucun graphe non orienté simple à $4$ sommets ne peut avoir une somme de degrés égale à $7$ : ce serait le double du nombre d'arêtes, qui doit être pair. La réponse est non.

> **Conclusion.** La réponse est « non » : la somme des degrés est toujours un nombre pair.`,
    r`**Étape 1 — Compter les chaînes par point de départ.**
Dans le graphe complet $K_n$, chaque sommet est relié à tous les autres : chaque sommet a pour degré $n - 1$. Pour construire une chaîne de longueur $2$, on choisit d'abord le sommet de départ ($n$ choix), puis le sommet du milieu parmi les $n - 1$ autres, puis le sommet d'arrivée parmi les $n - 1$ autres que le milieu (le retour au départ est permis).

**Étape 2 — Multiplier les choix.**
Le nombre total de chaînes de longueur $2$ est donc
$$n \times (n - 1) \times (n - 1) = n(n - 1)^2.$$

**Étape 3 — Vérification.**
Pour $n = 3$, on obtient $3 \times 2^2 = 12$ : c'est bien la somme des coefficients de $M^2$ pour le triangle (trois coefficients diagonaux égaux à $2$ et six coefficients non diagonaux égaux à $1$, soit $6 + 6 = 12$).

> **Conclusion.** Le nombre total de chaînes de longueur $2$ dans $K_n$ est $\boxed{n(n-1)^2}$.`,
    r`**Étape 1 — Décomposer la chaîne.**
Une chaîne de longueur $3$ de $1$ à $1$ s'écrit $1 \to a \to b \to 1$. Les sommets $a$ et $b$ doivent être distincts de $1$ (pas de boucle dans $K_4$), et $a \neq b$ car il n'y a pas de boucle non plus. Dans $K_4$, tous les sommets distincts sont reliés.

**Étape 2 — Compter les choix.**
Le sommet $a$ peut être n'importe lequel des $3$ sommets autres que $1$. Une fois $a$ choisi, $b$ peut être n'importe lequel des $2$ sommets autres que $1$ et $a$. Il y a donc
$$3 \times 2 = 6$$
chaînes de ce type.

**Étape 3 — Vérification matricielle.**
Pour $K_4$, on a $M^2 = 2J + I_4$ (coefficients diagonaux $3$, hors diagonale $2$), d'où $(M^3)_{11} = 3 \times 0 + 2 \times 1 + 2 \times 1 + 2 \times 1 = 6$. Les deux méthodes concordent.

> **Conclusion.** Le nombre de chaînes de longueur $3$ reliant le sommet $1$ à lui-même est $\boxed{6}$.`,
    r`**Étape 1 — Interpréter les coefficients de $M^2$.**
Le coefficient $(M^2)_{ii}$ est le nombre de chaînes de longueur $2$ de $i$ vers $i$. Dans $K_4$, le sommet $i$ a $3$ voisins, donc $(M^2)_{ii} = 3$ (un aller-retour par voisin). Pour $i \neq j$, $(M^2)_{ij}$ compte les sommets intermédiaires $k$ reliés à la fois à $i$ et à $j$ : il y en a $2$, les deux sommets autres que $i$ et $j$.

**Étape 2 — Écrire la matrice.**
On a donc $3$ sur la diagonale et $2$ partout ailleurs :
$$M^2 = \begin{pmatrix} 3 & 2 & 2 & 2 \\ 2 & 3 & 2 & 2 \\ 2 & 2 & 3 & 2 \\ 2 & 2 & 2 & 3 \end{pmatrix}.$$
On peut aussi écrire $M = J - I_4$ avec $J$ la matrice dont tous les coefficients valent $1$, puis $M^2 = 4J - 2J + I_4 = 2J + I_4$.

**Étape 3 — Identifier la proposition.**
La matrice trouvée est la proposition A. Les autres propositions ont des coefficients non diagonaux égaux à $3$, à $1$ ou des coefficients diagonaux nuls, ce qui ne correspond pas au décompte.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 3 & 2 & 2 & 2 \\ 2 & 3 & 2 & 2 \\ 2 & 2 & 3 & 2 \\ 2 & 2 & 2 & 3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Dans $K_n$, deux sommets distincts sont toujours reliés et aucun sommet n'est relié à lui-même : la matrice d'adjacence a donc des coefficients diagonaux nuls et des coefficients égaux à $1$ ailleurs. A est vraie. Chaque sommet est relié aux $n - 1$ autres, donc son degré vaut $n - 1$. B est vraie.

**Étape 2 — Réfuter C.**
Le nombre d'arêtes de $K_n$ est le nombre de paires non ordonnées de sommets distincts, soit $\frac{n(n-1)}{2}$. La proposition C propose $n(n-1)$, qui compte chaque arête deux fois : elle est fausse.

**Étape 3 — Réfuter D.**
Le coefficient diagonal $(M^2)_{ii}$ vaut le degré de $i$, soit $n - 1$. Mais pour $i \neq j$, $(M^2)_{ij}$ compte les sommets intermédiaires reliés à $i$ et à $j$ : il y en a $n - 2$ (tous sauf $i$ et $j$). Les coefficients de $M^2$ ne sont donc pas tous égaux à $n - 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La matrice d'adjacence possède des coefficients diagonaux nuls et des coefficients égaux à $1$ hors de la diagonale. » et la proposition B : « Chaque sommet est de degré $n - 1$. ».`,
    r`**Étape 1 — Écrire la matrice d'adjacence.**
Les arêtes sont $\{1,2\}$, $\{1,4\}$, $\{2,3\}$, $\{3,4\}$ et $\{2,4\}$, donc
$$M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{pmatrix}.$$
Le nombre cherché est $(M^3)_{12}$.

**Étape 2 — Calculer la première ligne de $M^2$.**
$(M^2)_{11} = 0 + 1 + 0 + 1 = 2$, $(M^2)_{12} = 0 + 0 + 0 + 1 = 1$, $(M^2)_{13} = 0 + 1 + 0 + 1 = 2$, $(M^2)_{14} = 0 + 1 + 0 + 0 = 1$. La ligne $1$ de $M^2$ est donc $(2\,;\,1\,;\,2\,;\,1)$.

**Étape 3 — Multiplier par la colonne $2$ de $M$.**
La colonne $2$ de $M$ vaut $(1\,;\,0\,;\,1\,;\,1)$, donc
$$(M^3)_{12} = 2 \times 1 + 1 \times 0 + 2 \times 1 + 1 \times 1 = 5.$$
On vérifie à la main : $1 \to 2 \to 1 \to 2$, $1 \to 2 \to 3 \to 2$, $1 \to 2 \to 4 \to 2$, $1 \to 4 \to 1 \to 2$ et $1 \to 4 \to 3 \to 2$, soit $5$ chaînes.

> **Conclusion.** Le nombre de chaînes de longueur $3$ reliant le sommet $1$ au sommet $2$ est $\boxed{5}$.`,
  ],
  "exp-matrices-p7-s5": [
    r`**Étape 1 — Lire les arcs dans la matrice.**
Avec la convention du cours, $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. La matrice donne $m_{12} = 1$, $m_{23} = 1$ et $m_{32} = 1$ : les arcs sont donc $1 \to 2$, $2 \to 3$ et $3 \to 2$.

**Étape 2 — Construire les chemins depuis le sommet $1$.**
Un chemin de longueur $2$ partant de $1$ commence par l'unique arc sortant de $1$, à savoir $1 \to 2$. Depuis $2$, l'unique arc sortant est $2 \to 3$. On obtient l'unique chemin $1 \to 2 \to 3$.

**Étape 3 — Vérifier par le produit matriciel.**
$$(M^2)_{13} = m_{11}m_{13} + m_{12}m_{23} + m_{13}m_{33} = 0 \times 0 + 1 \times 1 + 0 \times 0 = 1.$$

> **Conclusion.** Le nombre de chemins de longueur $2$ du sommet $1$ au sommet $3$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la convention.**
La matrice d'adjacence est construite ainsi : $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. La ligne $i$ décrit donc les arcs sortant du sommet $i$, et la colonne $j$ les arcs arrivant au sommet $j$.

**Étape 2 — Comparer avec les propositions.**
La proposition B énonce exactement cette définition. La proposition A inverse les rôles de $i$ et de $j$ : elle décrit le coefficient $m_{ji}$, pas $m_{ij}$. La proposition C décrit le coefficient $(M^2)_{ij}$, qui compte les chemins de longueur $2$. La proposition D n'a pas de sens : l'indice $i$ est un numéro de sommet, pas une longueur.

**Étape 3 — Vérifier sur un exemple.**
Si le graphe possède un arc $1 \to 2$ et aucun arc $2 \to 1$, alors $m_{12} = 1$ et $m_{21} = 0$ : la convention est bien « ligne vers colonne ».

> **Conclusion.** La bonne réponse est la proposition B : « Le nombre d'arcs allant du sommet $i$ vers le sommet $j$. ».`,
    r`**Étape 1 — Interpréter le coefficient $(M^k)_{ij}$.**
D'après le théorème, $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. Le premier indice $i$ est donc le sommet de départ.

**Étape 2 — Fixer le départ et sommer.**
Pour compter tous les chemins de longueur $k$ partant du sommet $i$, on fixe $i$ et on fait varier le sommet d'arrivée $j$ : on additionne donc les coefficients $(M^k)_{i1}$, $(M^k)_{i2}$, etc., c'est-à-dire les coefficients de la ligne $i$ de $M^k$.

**Étape 3 — Comparer avec la colonne.**
La somme des coefficients de la colonne $i$ de $M^k$ compterait les chemins de longueur $k$ qui arrivent au sommet $i$, et non ceux qui en partent. Avec la convention du cours, la réponse attendue est donc « ligne ».

> **Conclusion.** La réponse est « ligne » : on additionne les coefficients de la ligne $i$ de $M^k$.`,
    r`**Étape 1 — Relire la ligne du sommet $2$.**
Avec la convention du cours, les arcs sortant du sommet $2$ sont comptés dans la ligne $2$ de la matrice. Ici la ligne $2$ vaut $(1\,;\,0\,;\,1)$.

**Étape 2 — Interpréter les coefficients.**
$m_{21} = 1$ signifie qu'il y a un arc $2 \to 1$, $m_{22} = 0$ aucun arc $2 \to 2$, et $m_{23} = 1$ un arc $2 \to 3$. Il y a donc exactement deux arcs partant du sommet $2$.

**Étape 3 — Vérifier.**
Les arcs du graphe sont $1 \to 3$, $2 \to 1$, $2 \to 3$ et $3 \to 2$ : ceux dont l'origine est $2$ sont bien $2 \to 1$ et $2 \to 3$.

> **Conclusion.** Le nombre d'arcs partant du sommet $2$ est $\boxed{2}$.`,
    r`**Étape 1 — Lire les arcs sortant du sommet $2$.**
La ligne $2$ de $M$ vaut $(1\,;\,0\,;\,1)$ : les arcs sortant de $2$ sont donc $2 \to 1$ et $2 \to 3$.

**Étape 2 — Prolonger chaque arc d'un pas.**
- Après $2 \to 1$, on peut enchaîner avec les arcs sortant de $1$, qui sont $1 \to 2$ et $1 \to 3$ (ligne $1$ égale à $(0\,;\,1\,;\,1)$) : cela donne les chemins $2 \to 1 \to 2$ et $2 \to 1 \to 3$.
- Après $2 \to 3$, l'unique arc sortant de $3$ est $3 \to 1$ (ligne $3$ égale à $(1\,;\,0\,;\,0)$) : cela donne le chemin $2 \to 3 \to 1$.

**Étape 3 — Totaliser et vérifier.**
On obtient $2 + 1 = 3$ chemins. Par le calcul, la ligne $2$ de $M^2$ vaut $(1\,;\,1\,;\,1)$, dont la somme est $3$.

> **Conclusion.** Le nombre de chemins de longueur $2$ partant du sommet $2$ est $\boxed{3}$.`,
    r`**Étape 1 — Retrouver les vrais arcs.**
La matrice $N$ est écrite à l'envers : $n_{ij}$ compte les arcs allant de $j$ vers $i$. Les coefficients non nuls sont $n_{12} = 1$ (arc $2 \to 1$), $n_{23} = 1$ (arc $3 \to 2$) et $n_{31} = 1$ (arc $1 \to 3$). Les vrais arcs sont donc $1 \to 3$, $2 \to 1$ et $3 \to 2$.

**Étape 2 — Chercher les chemins de $1$ à $3$ en deux pas.**
Depuis $1$, l'unique arc est $1 \to 3$. Depuis $3$, l'unique arc est $3 \to 2$. Le seul chemin de longueur $2$ partant de $1$ est $1 \to 3 \to 2$, qui arrive au sommet $2$ et non au sommet $3$.

**Étape 3 — Expliquer le piège.**
La matrice réelle est $M = N^{\top}$. Le calcul naïf $(N^2)_{13} = 1$ compte le chemin $1 \to 2 \to 3$ du graphe transposé, qui n'existe pas ici. Le coefficient correct est $(M^2)_{13} = 0$.

> **Conclusion.** Le nombre de chemins de longueur $2$ du sommet $1$ au sommet $3$ est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer la règle correcte.**
Avec la convention du cours, $M = (m_{ij})$ où $m_{ij}$ est le nombre d'arcs de $i$ vers $j$. Le théorème du cours donne : $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. Le premier indice est le départ, le second l'arrivée.

**Étape 2 — Identifier l'erreur.**
L'élève lit $(M^k)_{ij}$ comme « de $j$ vers $i$ » : il a échangé les rôles de $i$ et de $j$. En réalité, le nombre de chemins de longueur $k$ allant de $j$ vers $i$ est le coefficient $(M^k)_{ji}$. La bonne explication est donc la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A nie l'erreur, ce qui est faux. La proposition C invente une histoire de longueur $k + 1$ sans rapport. La proposition D évoque la transposée : or $(M^k)^{\top} = ((M^{\top})^k)$, et non $M^k$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « Il a inversé les rôles de $i$ et $j$ : $(M^k)_{ij}$ compte les chemins de longueur $k$ allant de $i$ vers $j$. ».`,
    r`**Étape 1 — Interpréter les arcs.**
La matrice décrit le cycle orienté $1 \to 2 \to 3 \to 1$ : $m_{12} = m_{23} = m_{31} = 1$, tous les autres coefficients sont nuls. Pour tout $i$ et tout $j$, $(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$.

**Étape 2 — Calculer $M^2$.**
$$M^2 = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}.$$
Ainsi $(M^2)_{13} = 1$ et $(M^2)_{31} = 0$.

**Étape 3 — Vérifier chaque proposition.**
A : $(M^2)_{13} = 1$ est vraie (chemin $1 \to 2 \to 3$). B : $(M^2)_{31} = 1$ est fausse, ce coefficient vaut $0$. C : $(M^2)_{13}$ compte bien les chemins de longueur $2$ de $1$ vers $3$ par le théorème : vraie. D : $(M^2)_{31} = 0$ : vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(M^2)_{13} = 1$. », la proposition C : « $(M^2)_{13}$ compte les chemins de longueur $2$ du sommet $1$ au sommet $3$. » et la proposition D : « $(M^2)_{31}$ est nul. ».`,
    r`**Étape 1 — Repérer la colonne du sommet $2$.**
Les arcs qui arrivent au sommet $2$ sont comptés dans la colonne $2$ de la matrice : ce sont les coefficients $m_{12}$, $m_{22}$ et $m_{32}$. Ici la colonne $2$ vaut $(1\,;\,0\,;\,0)$.

**Étape 2 — Sommer la colonne $2$.**
$$m_{12} + m_{22} + m_{32} = 1 + 0 + 0 = 1.$$
Le seul arc arrivant au sommet $2$ est donc $1 \to 2$.

**Étape 3 — Vérifier par les arcs.**
Les arcs du graphe, lus ligne par ligne, sont $1 \to 2$, $1 \to 3$, $2 \to 3$ et $3 \to 1$. Celui dont l'extrémité est $2$ est uniquement $1 \to 2$.

> **Conclusion.** Le nombre d'arcs arrivant au sommet $2$ est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la symétrie de la matrice.**
Pour un graphe non orienté, la matrice d'adjacence $M$ est symétrique : $m_{ij} = m_{ji}$ pour tous $i$ et $j$. Cela traduit le fait que l'arête $\{i,j\}$ est la même que l'arête $\{j,i\}$.

**Étape 2 — Comparer les deux conventions.**
Si l'on numérotait les colonnes comme sommets de départ, le coefficient placé en $(i,j)$ serait le nombre d'arêtes allant du sommet $j$ vers le sommet $i$, c'est-à-dire $m_{ji}$. La nouvelle matrice $N$ vérifierait donc $n_{ij} = m_{ji}$, soit $N = M^{\top}$.

**Étape 3 — Conclure.**
Comme $M$ est symétrique, $M^{\top} = M$ et donc $N = M$. Les deux conventions donnent exactement la même matrice : il n'y a pas d'ambiguïté pour un graphe non orienté. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour un graphe non orienté, la matrice est symétrique et les deux conventions coïncident.`,
    r`**Étape 1 — Calculer le coefficient demandé.**
Le coefficient $(M^2)_{31}$ s'obtient par le produit de la ligne $3$, $(1\,;\,0\,;\,0)$, par la colonne $1$, $(0\,;\,0\,;\,1)$ :
$$(M^2)_{31} = 1 \times 0 + 0 \times 0 + 0 \times 1 = 0.$$

**Étape 2 — Interpréter par les chemins.**
$(M^2)_{31}$ compte les chemins de longueur $2$ du sommet $3$ au sommet $1$. Depuis $3$, l'unique arc est $3 \to 1$. Depuis $1$, les arcs sortants sont $1 \to 2$ et $1 \to 3$ : les chemins $3 \to 1 \to 2$ et $3 \to 1 \to 3$ n'arrivent pas au sommet $1$. Il n'y a donc aucun chemin de longueur $2$ de $3$ à $1$.

**Étape 3 — Repérer le piège.**
Le coefficient $(M^2)_{13}$ vaut $2$ (chemins $1 \to 2 \to 3$, avec les deux arcs parallèles $2 \to 3$). Un élève qui lit la matrice à l'envers répondrait $2$ au lieu de $0$ : il faut bien partir de la ligne $3$ et arriver à la colonne $1$.

> **Conclusion.** Le coefficient $(M^2)_{31}$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Lire les arcs.**
La matrice donne $m_{12} = 1$ (arc $1 \to 2$), $m_{23} = 1$ (arc $2 \to 3$) et $m_{32} = 1$ (arc $3 \to 2$). Il n'y a pas d'autre arc.

**Étape 2 — Calculer $M^2$.**
$$M^2 = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$
On lit $(M^2)_{13} = 1$ et $(M^2)_{31} = 0$.

**Étape 3 — Vérifier par les chemins.**
De $1$ à $3$ en deux pas : $1 \to 2 \to 3$, un seul chemin. De $3$ à $1$ en deux pas : $3 \to 2 \to 3$, qui revient à $3$, donc aucun chemin de $3$ à $1$. La proposition A est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $(M^2)_{13} = 1$ et $(M^2)_{31} = 0$. ».`,
    r`**Étape 1 — Lire les arcs et calculer $M^2$.**
Les arcs sont $1 \to 2$, $1 \to 3$, $2 \to 3$ et $3 \to 1$ (lignes $(0\,;\,1\,;\,1)$, $(0\,;\,0\,;\,1)$ et $(1\,;\,0\,;\,0)$). En multipliant :
$$M^2 = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}.$$

**Étape 2 — Vérifier chaque proposition.**
- A : $(M^2)_{13} = 1$, vrai : le chemin $1 \to 2 \to 3$ relie $1$ à $3$ en deux pas.
- B : $(M^2)_{31} = 0$ et non $1$, faux : depuis $3$, on va en $1$ puis en $2$ ou en $3$, jamais en $1$ en deux pas.
- C : $(M^2)_{12} = 0$, vrai : depuis $1$, on arrive en $3$ ou en $1$ après deux pas.
- D : $(M^2)_{32} = 1$, vrai : la ligne $3$ de $M^2$ est $(0\,;\,1\,;\,1)$ et le chemin $3 \to 1 \to 2$ le confirme.

**Étape 3 — Conclure.**
Les propositions A, C et D sont vraies, la proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(M^2)_{13} = 1$ : il existe un chemin de longueur $2$ du sommet $1$ au sommet $3$. », la proposition C : « $(M^2)_{12} = 0$. » et la proposition D : « $(M^2)_{32} = 1$ : le chemin $3 \to 1 \to 2$ montre qu'il existe un chemin de longueur $2$ du sommet $3$ au sommet $2$. ».`,
    r`**Étape 1 — Retrouver les vrais arcs.**
$N$ est écrite en colonnes : $n_{ij}$ compte les arcs du sommet $j$ vers le sommet $i$. Les coefficients non nuls sont $n_{12} = 1$ (arc $2 \to 1$), $n_{23} = 1$ (arc $3 \to 2$) et $n_{31} = 1$ (arc $1 \to 3$). Les vrais arcs sont donc $1 \to 3$, $2 \to 1$ et $3 \to 2$.

**Étape 2 — Construire les chemins de $1$ à $2$.**
Depuis $1$, on emprunte l'unique arc $1 \to 3$. Depuis $3$, l'unique arc sortant est $3 \to 2$. Le chemin $1 \to 3 \to 2$ relie bien $1$ à $2$ en deux pas, et c'est le seul possible.

**Étape 3 — Éviter le piège.**
La matrice réelle est $M = N^{\top}$, donc $(M^2)_{12} = (N^2)_{21}$. Le calcul direct sur $N$ donnerait $(N^2)_{12} = 0$, valeur fausse pour le graphe réel. Ici $(M^2)_{12} = 1$.

> **Conclusion.** Le nombre de chemins de longueur $2$ du sommet $1$ au sommet $2$ est $\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple simple.**
Si $M$ n'est pas symétrique, il existe des sommets $i$ et $j$ tels que $m_{ij} \neq m_{ji}$. Prenons le graphe d'arcs $1 \to 2$ et $2 \to 3$ : sa matrice vérifie $m_{12} = 1$ et $m_{21} = 0$, elle n'est pas symétrique.

**Étape 2 — Calculer $M^2$ pour ce graphe.**
Ici $M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ et $M^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$. On lit $(M^2)_{13} = 1$ mais $(M^2)_{31} = 0$.

**Étape 3 — Conclure.**
L'égalité $(M^k)_{ij} = (M^k)_{ji}$ n'est donc pas garantie pour une matrice non symétrique : elle traduirait l'existence d'autant de chemins de $i$ à $j$ que de $j$ à $i$, ce qui est faux dans un graphe orienté quelconque. La réponse est non.

> **Conclusion.** La réponse est « non » : si $M$ n'est pas symétrique, on n'a pas nécessairement $(M^k)_{ij} = (M^k)_{ji}$.`,
    r`**Étape 1 — Décomposer la matrice.**
On écrit $M = I_2 + N$ avec $N = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. On vérifie que $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ : la matrice $N$ est nilpotente d'ordre $2$.

**Étape 2 — Calculer $M^k$.**
Comme $I_2$ et $N$ commutent, la formule du binôme s'applique et tous les termes contenant $N^2$ ou une puissance supérieure sont nuls :
$$M^k = (I_2 + N)^k = I_2 + k N = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient et interpréter.**
On lit $(M^k)_{12} = 2k$. Le graphe possède deux arcs de $1$ vers $2$ et une boucle en chaque sommet : un chemin de longueur $k$ de $1$ à $2$ choisit à quelle étape on emprunte l'un des deux arcs $1 \to 2$, soit $k$ étapes possibles et $2k$ chemins.

> **Conclusion.** Le coefficient $(M^k)_{12}$ vaut $\boxed{2k}$.`,
    r`**Étape 1 — Lire les arcs.**
La matrice donne $m_{12} = 1$, $m_{13} = 1$, $m_{23} = 1$ et $m_{31} = 1$ : les arcs sont $1 \to 2$, $1 \to 3$, $2 \to 3$ et $3 \to 1$.

**Étape 2 — Chercher les chemins de longueur 3 de $2$ à $1$.**
Depuis $2$, l'unique arc sortant est $2 \to 3$. Depuis $3$, l'unique arc sortant est $3 \to 1$. Après deux pas, on est donc en $1$. Le troisième pas doit repartir de $1$ vers $2$ ou vers $3$ : on termine en $2$ ou en $3$, jamais en $1$. Il n'y a donc aucun chemin de longueur $3$ de $2$ à $1$.

**Étape 3 — Vérifier par le calcul et repérer le piège.**
En calculant, on trouve $(M^3)_{21} = 0$, alors que $(M^3)_{12} = 1$ (chemin $1 \to 3 \to 1 \to 2$). Un élève qui lit la matrice à l'envers aurait répondu $1$ : le coefficient $(M^3)_{21}$ se lit bien de la ligne $2$ vers la colonne $1$.

> **Conclusion.** Le coefficient $(M^3)_{21}$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Traduire la condition sur $P$.**
On veut $p_{ij}$ égal au nombre de chemins de longueur $2$ allant du sommet $j$ vers le sommet $i$. Par le théorème du cours, ce nombre est le coefficient $(M^2)_{ji}$.

**Étape 2 — Faire apparaître $i$ en premier indice.**
Or le coefficient de la transposée vérifie $((M^2)^{\top})_{ij} = (M^2)_{ji}$. La matrice cherchée est donc $P = (M^2)^{\top}$.

**Étape 3 — Éliminer les autres propositions.**
$M^2$ donne $(M^2)_{ij}$, soit les chemins de $i$ vers $j$ : c'est la convention du cours, pas celle demandée. $M^{\top} M$ et $M + M^{\top}$ n'ont pas cette signification combinatoire. La seule réponse correcte est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $(M^2)^{\top}$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A est l'énoncé même du théorème : pour tout $k$, $(M^k)_{ij}$ compte les chemins de longueur $k$ allant de $i$ vers $j$. A est vraie. Pour $k = 1$, $M^1 = M$ et $m_{ij}$ est par définition le nombre d'arcs allant de $i$ vers $j$ : C est vraie et c'est le contrôle de cohérence de la convention.

**Étape 2 — Réfuter B.**
$(M^k)_{ji}$ compte les chemins de longueur $k$ allant de $j$ vers $i$, et non de $i$ vers $j$ : les indices sont inversés. B est fausse. Cette égalité ne vaudrait que si la matrice était symétrique.

**Étape 3 — Réfuter D.**
La somme des coefficients de la ligne $i$ de $M^k$ est $\sum_j (M^k)_{ij}$, le nombre de chemins de longueur $k$ qui partent du sommet $i$. Les chemins qui arrivent au sommet $i$ sont comptés par la somme de la colonne $i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $k$, $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ allant de $i$ vers $j$. » et la proposition C : « Pour $k = 1$, on retrouve $m_{ij}$, nombre d'arcs allant de $i$ vers $j$. ».`,
    r`**Étape 1 — Retrouver les vrais arcs.**
La matrice $N$ est écrite en colonnes : $n_{ij}$ compte les arcs du sommet $j$ vers le sommet $i$. Les coefficients non nuls de $N = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ sont $n_{13} = 1$ (arc $3 \to 1$), $n_{21} = 1$ (arc $1 \to 2$), $n_{23} = 1$ (arc $3 \to 2$) et $n_{32} = 1$ (arc $2 \to 3$). Les vrais arcs sont donc $3 \to 1$, $3 \to 2$, $1 \to 2$ et $2 \to 3$.

**Étape 2 — Construire les chemins de longueur 2 de $1$ à $3$.**
Depuis $1$, l'unique arc sortant est $1 \to 2$. Depuis $2$, l'unique arc sortant est $2 \to 3$. On obtient l'unique chemin $1 \to 2 \to 3$.

**Étape 3 — Vérifier et éviter le piège.**
La matrice réelle est $M = N^{\top}$, donc $(M^2)_{13} = (N^2)_{31}$. Le calcul direct sur $N$ donnerait $(N^2)_{13} = 0$, ce qui est faux pour le graphe réel : il faut d'abord transposer pour revenir à la convention du cours. Ici $(M^2)_{13} = 1$.

> **Conclusion.** Le nombre de chemins de longueur $2$ du sommet $1$ au sommet $3$ est $\boxed{1}$.`,
  ],
  "exp-graphes-methodes-s0": [
    r`**Étape 1 — Repérer les arêtes incidentes à $E$.**
Dans un graphe non orienté, le degré d'un sommet est le nombre d'arêtes qui lui sont incidentes. Les arêtes qui contiennent $E$ sont $CE$, $DE$ et $EF$.
**Étape 2 — Compter les arêtes.**
Il y en a exactement $3$, donc $\deg(E)=3$.
**Étape 3 — Écarter les distracteurs.**
La proposition A compte une seule arête, comme si $E$ n'était relié qu'à $F$. La proposition B oublie l'arête $EF$. La proposition D attribue à $E$ quatre arêtes alors que seules trois le concernent. La bonne réponse est donc la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Additionner les degrés.**
La somme des degrés des six sommets vaut $4+2+3+3+1+3=16$.
**Étape 2 — Utiliser la propriété du cours.**
Dans un graphe non orienté, chaque arête est comptée deux fois dans la somme des degrés, une fois à chacune de ses extrémités. Ainsi la somme des degrés est égale à $2\lvert E\rvert$.
**Étape 3 — Calculer le nombre d'arêtes.**
On obtient $2\lvert E\rvert=16$, donc $\lvert E\rvert=8$. La somme des degrés étant paire, le résultat est cohérent avec une modélisation correcte.

> **Conclusion.** Le graphe possède $\boxed{8}$ arêtes.`,
    r`**Étape 1 — Identifier les arcs qui arrivent en $A$.**
Le degré entrant $d^-(A)$ est le nombre d'arcs dont l'extrémité terminale est $A$, c'est-à-dire les arcs du type $X \to A$.
**Étape 2 — Lire la liste des arcs.**
Parmi les six arcs, seuls $C \to A$ et $D \to A$ arrivent en $A$. Les arcs $A \to B$ et $A \to C$ partent de $A$ et comptent pour son degré sortant, pas pour son degré entrant.
**Étape 3 — Conclure.**
On a donc $d^-(A)=2$.

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Modéliser par un graphe.**
On crée un sommet par équipe et une arête entre deux équipes qui jouent l'une contre l'autre. Comme chaque paire d'équipes joue exactement une fois, le graphe obtenu est le graphe complet à $n$ sommets.
**Étape 2 — Calculer la somme des degrés.**
Chaque équipe affronte les $n-1$ autres équipes, donc chaque sommet est de degré $n-1$. La somme des degrés vaut $n(n-1)$.
**Étape 3 — En déduire le nombre d'arêtes.**
Comme la somme des degrés est le double du nombre d'arêtes, le nombre de matchs est $\dfrac{n(n-1)}{2}$.

> **Conclusion.** Le nombre de matchs est $\boxed{\dfrac{n(n-1)}{2}}$, soit [code]n*(n-1)/2[/code].`,
    r`**Étape 1 — Calculer le nombre d'arcs.**
Dans un graphe orienté, la somme des degrés sortants est égale au nombre d'arcs. Ici elle vaut $2+1+3+1+1=8$, donc le graphe possède $8$ arcs.
**Étape 2 — Utiliser la somme des degrés entrants.**
La somme des degrés entrants est elle aussi égale au nombre d'arcs, soit $8$. Les quatre degrés entrants connus donnent $1+2+1+3=7$.
**Étape 3 — Trouver le degré manquant.**
On a donc $d^-(E)=8-7=1$. La proposition A vaut $0$, la proposition C vaut $2$ et la proposition D confond la somme des degrés entrants avec un double du nombre de sommets.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Traduire la situation en graphe.**
On considère un graphe non orienté dont les sommets sont les douze personnes et dont les arêtes sont les poignées de main. Deux personnes se serrent la main au plus une fois, donc le graphe est simple.
**Étape 2 — Calculer la somme des degrés.**
Chaque personne serre la main de $11$ autres personnes : chaque sommet est de degré $11$. La somme des degrés vaut donc $12 \times 11 = 132$.
**Étape 3 — Diviser par deux.**
Chaque poignée de main est comptée deux fois dans cette somme, une fois pour chacune des deux personnes. Le nombre de poignées de main est $132 \div 2 = 66$.

> **Conclusion.** Le nombre total de poignées de main est $\boxed{66}$.`,
    r`**Étape 1 — Dresser le tableau des degrés.**
On compte pour chaque sommet les arcs sortants et les arcs entrants. Pour $A$ : $A \to B$ et $A \to C$ sortent, aucun arc n'entre. Pour $B$ : $A \to B$ et $C \to B$ entrent, $B \to D$ sort.
**Étape 2 — Finir les comptes.**
Pour $C$ : $A \to C$ entre, $C \to B$ sort. Pour $D$ : $B \to D$ et $E \to D$ entrent, $D \to E$ sort. Pour $E$ : $D \to E$ entre, $E \to D$ sort.
**Étape 3 — Vérifier les affirmations.**
A est vraie car $d^+(A)=2$. B est fausse car $d^-(B)=2$ et non $1$. C est vraie car $d^-(A)=0$. D est fausse car $d^-(E)=1$. On vérifie que la somme des degrés sortants vaut $2+1+1+1+1=6$, le nombre d'arcs.

> **Conclusion.** La proposition A : « Le degré sortant de $A$ vaut $2$ » est vraie et la proposition C : « Le degré entrant de $A$ est nul » est vraie.`,
    r`**Étape 1 — Relier degrés sortants et arcs.**
Dans un graphe orienté, chaque arc part d'un unique sommet et contribue donc pour $1$ à la somme des degrés sortants. Ainsi la somme des degrés sortants est égale au nombre total d'arcs.
**Étape 2 — Calculer la somme des degrés sortants.**
Il y a $n$ sommets et chacun a un degré sortant égal à $4$. La somme des degrés sortants vaut donc $4n$.
**Étape 3 — Conclure.**
Le nombre d'arcs du graphe est donc $4n$. Pour $n=3$, on obtient $12$ arcs, ce qui est cohérent.

> **Conclusion.** Le nombre d'arcs est $\boxed{4n}$, soit [code]4*n[/code].`,
    r`**Étape 1 — Utiliser la parité de la somme des degrés.**
Dans un graphe non orienté, la somme des degrés vaut $2\lvert E\rvert$, donc elle est paire. La liste A donne $4+3+2+1+1=11$, impair : elle est impossible.
**Étape 2 — Écarter les degrés trop grands.**
Dans un graphe simple à $5$ sommets, un sommet est relié à au plus $4$ autres sommets, donc son degré est au plus $4$. La liste D contient un degré $5$, elle est impossible.
**Étape 3 — Étudier la liste C puis valider B.**
Dans la liste C, les deux sommets de degré $4$ sont reliés à tous les autres, donc les trois derniers sommets sont au moins de degré $2$, ce qui contredit le degré $1$. La liste B est réalisable : un cycle à $5$ sommets auquel on ajoute deux cordes disjointes donne les degrés $3,3,3,3,2$.

> **Conclusion.** La bonne réponse est la proposition B : « $(3\,;\,3\,;\,3\,;\,3\,;\,2)$ ».`,
    r`**Étape 1 — Relier degrés sortants et arcs.**
Dans un graphe orienté, la somme des degrés sortants est égale au nombre d'arcs. Ici le graphe possède $14$ arcs, donc la somme des degrés sortants vaut $14$.
**Étape 2 — Compter les contributions.**
Quatre sommets de degré sortant $2$ contribuent pour $4 \times 2 = 8$. Soit $k$ le nombre des autres sommets, chacun de degré sortant $1$ : ils contribuent pour $k$.
**Étape 3 — Résoudre.**
On a $8+k=14$, donc $k=6$. Le graphe possède $4+6=10$ sommets.

> **Conclusion.** Le graphe possède $\boxed{10}$ sommets.`,
    r`**Étape 1 — Relier degrés entrants et arcs.**
Dans un graphe orienté, la somme des degrés entrants est égale au nombre d'arcs. Le graphe possède $12$ arcs, donc la somme des degrés entrants vaut $12$.
**Étape 2 — Compter les contributions.**
Six sommets de degré entrant $1$ contribuent pour $6$. Soit $k$ le nombre des autres sommets, chacun de degré entrant $2$ : ils contribuent pour $2k$.
**Étape 3 — Résoudre et vérifier.**
On a $6+2k=12$, donc $2k=6$ et $k=3$. Le graphe possède $6+3=9$ sommets. On contrôle que la somme des degrés entrants vaut bien $6\times1+3\times2=12$.

> **Conclusion.** La réponse est « 9 ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Les $n$ sommets de degré $4$ contribuent pour $4n$. Les $2n$ sommets de degré $1$ contribuent pour $2n$. Les autres sommets étant de degré nul, la somme des degrés vaut $4n+2n=6n$.
**Étape 2 — Utiliser la propriété du cours.**
Dans un graphe non orienté, la somme des degrés est égale au double du nombre d'arêtes, c'est-à-dire que la somme des degrés vaut $2\lvert E\rvert$.
**Étape 3 — Diviser par deux.**
On a donc $2\lvert E\rvert=6n$, soit $\lvert E\rvert=3n$. Pour $n=4$, on obtient $12$ arêtes, ce qui est cohérent.

> **Conclusion.** Le nombre d'arêtes est $\boxed{3n}$, soit [code]3*n[/code].`,
    r`**Étape 1 — Partir du graphe complet.**
Le graphe complet à $8$ sommets possède $\dfrac{8\times7}{2}=28$ arêtes, et chacun de ses sommets est de degré $7$. C'est le plus grand nombre d'arêtes possible sans contrainte.
**Étape 2 — Traduire la contrainte.**
Dire qu'aucun sommet n'est relié aux sept autres signifie qu'aucun sommet n'est de degré $7$ : chaque sommet doit donc manquer au moins une arête par rapport au graphe complet. Les arêtes retirées doivent couvrir les $8$ sommets.
**Étape 3 — Optimiser.**
Une arête retirée couvre deux sommets, il faut donc retirer au moins $4$ arêtes. En retirant les $4$ arêtes d'un couplage parfait, on obtient $28-4=24$ arêtes et chaque sommet est de degré $6$. Le maximum est donc $24$.

> **Conclusion.** La bonne réponse est la proposition A : « $24$ ».`,
    r`**Étape 1 — Modéliser.**
On construit un graphe non orienté dont les sommets sont les $15$ personnes et dont les arêtes sont les poignées de main échangées. Le degré d'un sommet est le nombre de personnes avec qui cette personne a serré la main.
**Étape 2 — Calculer la somme des degrés.**
Quatorze personnes ont un degré égal à $4$ et la dernière a un degré égal à $6$. La somme des degrés vaut donc $14\times4+6=56+6=62$.
**Étape 3 — Diviser par deux.**
Chaque poignée de main est comptée deux fois dans la somme des degrés. Le nombre de poignées de main est donc $62\div2=31$.

> **Conclusion.** Le nombre de poignées de main est $\boxed{31}$.`,
    r`**Étape 1 — Calculer la somme des degrés.**
Chaque sommet est relié à exactement $n-3$ autres sommets, donc chaque sommet est de degré $n-3$. Comme il y a $n$ sommets, la somme des degrés vaut $n(n-3)$.
**Étape 2 — Appliquer la propriété du cours.**
Dans un graphe non orienté, la somme des degrés est égale au double du nombre d'arêtes : elle vaut $2\lvert E\rvert$.
**Étape 3 — Conclure et contrôler.**
On obtient $2\lvert E\rvert=n(n-3)$, d'où $\lvert E\rvert=\dfrac{n(n-3)}{2}$. Pour $n=4$, chaque sommet est de degré $1$ et le graphe possède $2$ arêtes, ce qui correspond à $\frac{4\times1}{2}=2$.

> **Conclusion.** Le nombre d'arêtes est $\boxed{\dfrac{n(n-3)}{2}}$, soit [code]n*(n-3)/2[/code].`,
    r`**Étape 1 — Additionner les degrés déclarés.**
La somme des degrés vaut $4+4+3+3+2+2+2+1+1=22$ : la proposition B est vraie.
**Étape 2 — En déduire le nombre d'arêtes.**
Chaque arête est comptée deux fois, donc la somme des degrés vaut $2\lvert E\rvert$. Ainsi $2\lvert E\rvert=22$ et $\lvert E\rvert=11$ : la proposition A est vraie.
**Étape 3 — Examiner les deux autres propositions.**
Le plus grand degré déclaré est $4$, donc aucun membre n'est en contact avec les huit autres : C est fausse. Ajouter une arête augmente le degré de ses deux extrémités de $1$ chacune, donc la somme des degrés augmente de $2$ : D est vraie.

> **Conclusion.** La proposition A : « Le graphe possède $11$ arêtes » est vraie, la proposition B : « La somme des degrés vaut $22$ » est vraie et la proposition D : « Ajouter un contact augmente la somme des degrés de $2$ » est vraie.`,
    r`**Étape 1 — Compter les degrés.**
Notons $n$ le nombre de sommets du graphe. Il y a $n-1$ sommets de degré $2$ et un sommet de degré $3$. La somme des degrés vaut donc $2(n-1)+3=2n+1$, qui est un nombre impair.
**Étape 2 — Comparer à la propriété du cours.**
Dans tout graphe non orienté, la somme des degrés est égale à $2\lvert E\rvert$, donc elle est toujours paire. Or le graphe annoncé aurait $2026$ arêtes, soit une somme des degrés égale à $2\times2026=4052$, un nombre pair.
**Étape 3 — Conclure.**
Un nombre impair ne peut pas être égal à $4052$ : un tel graphe n'existe pas. Les propositions A, B et C proposent des nombres de sommets incompatibles avec la parité de la somme des degrés.

> **Conclusion.** La bonne réponse est la proposition D : « Un tel graphe n'existe pas, car la somme des degrés vaudrait $4053$, un nombre impair ».`,
    r`**Étape 1 — Poser une inconnue.**
Soit $a$ le nombre de sommets de degré $3$. Comme il y a deux fois plus de sommets de degré $2$ que de sommets de degré $3$, il y a $2a$ sommets de degré $2$.
**Étape 2 — Traduire les données par une équation.**
La somme des degrés vaut $3a+2\times2a=3a+4a=7a$. D'autre part, le graphe possède $21$ arêtes, donc la somme des degrés vaut $2\times21=42$. On obtient $7a=42$, soit $a=6$.
**Étape 3 — Calculer le nombre total de sommets.**
Il y a $6$ sommets de degré $3$ et $12$ sommets de degré $2$, soit $6+12=18$ sommets. Ce nombre est cohérent : la somme des degrés vaut $18+24=42=2\times21$.

> **Conclusion.** Le graphe possède $\boxed{18}$ sommets.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Chaque arête est comptée deux fois dans la somme des degrés, qui vaut donc $2\lvert E\rvert$ : A est vraie. Cette somme paire a la même parité que le nombre de ses termes impairs : le nombre de sommets de degré impair est pair, B est vraie.
**Étape 2 — Vérifier la proposition C.**
Si tous les sommets ont le même degré $d$, la somme des degrés vaut $nd=2\lvert E\rvert$, qui est pair : C est vraie.
**Étape 3 — Réfuter la proposition D.**
Un cycle à $5$ sommets a $n=5$ impair, mais tous ses sommets sont de degré $2$, donc la somme des degrés vaut $10$, pair : D est fausse.

> **Conclusion.** La proposition A : « La somme des degrés vaut $2\lvert E\rvert$ » est vraie, la proposition B : « Le nombre de sommets de degré impair est pair » est vraie et la proposition C : « Si tous les sommets ont le même degré $d$, alors $nd$ est pair » est vraie.`,
    r`**Étape 1 — Compter les arêtes imposées par les sommets universels.**
Si le graphe possède $k$ sommets universels, ces $k$ sommets sont reliés entre eux et à chacun des $9-k$ autres sommets. Ils imposent donc au moins $\dfrac{k(k-1)}{2}+k(9-k)$ arêtes.
**Étape 2 — Montrer que $k=6$ est impossible.**
Pour $k=6$, ce minimum vaut $\dfrac{6\times5}{2}+6\times3=15+18=33$, ce qui dépasse les $30$ arêtes disponibles. Donc $k\le 5$.
**Étape 3 — Réaliser $k=5$.**
Pour $k=5$, le minimum vaut $\dfrac{5\times4}{2}+5\times4=10+20=30$ exactement. On relie donc les $5$ sommets universels entre eux et aux $4$ autres sommets, sans aucune arête entre ces derniers : on obtient bien $30$ arêtes et $5$ sommets universels. Le maximum est $5$.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
  ],
  "exp-graphes-methodes-s1": [
    r`**Étape 1 — Rappeler les conditions.**
Pour un graphe simple non orienté, la matrice d'adjacence est symétrique, sa diagonale est nulle et tous ses coefficients valent $0$ ou $1$.
**Étape 2 — Tester les quatre propositions.**
A n'est pas symétrique ($m_{12}=1$ mais $m_{21}=0$) : elle décrit un graphe orienté. B possède des $1$ sur la diagonale, ce qui correspondrait à des boucles. D contient un coefficient $2$, donc deux arêtes entre les sommets $1$ et $2$ : le graphe ne serait pas simple. C est symétrique, de diagonale nulle et ne contient que des $0$ et des $1$.
**Étape 3 — Vérifier.**
C décrit le triangle sur trois sommets : chaque sommet est relié aux deux autres, soit $3$ arêtes et des degrés égaux à $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix}0&1&1\\ 1&0&1\\ 1&1&0\end{pmatrix}$ ».`,
    r`**Étape 1 — Relire le degré sur la matrice.**
Dans un graphe non orienté, le degré du sommet $i$ est la somme des coefficients de la ligne $i$ (ou de la colonne $i$, puisque $M$ est symétrique).
**Étape 2 — Calculer pour le sommet 2.**
La ligne $2$ de $M$ est $(1\ ;\ 0\ ;\ 1\ ;\ 1)$. Sa somme vaut $1+0+1+1=3$. La colonne $2$, égale à $(1\ ;\ 0\ ;\ 1\ ;\ 1)$, donne le même résultat.
**Étape 3 — Contrôler les autres degrés.**
Les sommes de lignes valent $2$, $3$, $1$ et $2$, soit un total de $8$. Le nombre d'arêtes est donc $8\div2=4$, ce qui est cohérent.

> **Conclusion.** Le degré du sommet $2$ est $\boxed{3}$.`,
    r`**Étape 1 — Additionner tous les coefficients.**
Dans un graphe non orienté, chaque arête est comptée deux fois dans la somme totale des coefficients : une fois sur la ligne de chacune de ses extrémités. On additionne les sommes des lignes de $M$ :
$$3+2+3+3+3=14.$$
**Étape 2 — Diviser par deux.**
Le nombre d'arêtes vaut la moitié de la somme totale : $14\div2=7$.
**Étape 3 — Vérifier avec les degrés.**
Les degrés des cinq sommets sont $3,2,3,3,3$ ; leur somme est bien $14=2\times7$. La réponse est donc $7$.

> **Conclusion.** Le graphe comporte $\boxed{7}$ arêtes, donc la réponse est « 7 ».`,
    r`**Étape 1 — Compter les arcs sortant d'un sommet.**
Dans la ligne $i$ de la matrice, le coefficient diagonal $m_{ii}$ est nul et les $n-1$ autres coefficients valent $0$ ou $1$. La somme de la ligne $i$, c'est-à-dire le degré sortant du sommet $i$, est donc au plus $n-1$.
**Étape 2 — Additionner sur les n sommets.**
La somme de tous les coefficients est égale au nombre total d'arcs. Elle est majorée par $n\times(n-1)$.
**Étape 3 — Montrer que le maximum est atteint.**
On l'atteint en mettant un arc pour chaque couple ordonné de sommets distincts, c'est-à-dire en remplissant tous les coefficients hors diagonale par $1$. Pour $n=3$, on obtient $3\times2=6$ arcs.

> **Conclusion.** Le nombre maximal d'arcs est $\boxed{n(n-1)}$, soit [code]n*(n-1)[/code].`,
    r`**Étape 1 — Traduire chaque arc en coefficient.**
Le coefficient $m_{ij}$ compte les arcs allant du sommet $i$ vers le sommet $j$. On remplit la matrice ligne par ligne, en lisant les arcs qui partent de chaque sommet.
**Étape 2 — Construire les trois lignes.**
Depuis $1$ : arcs vers $2$ et $3$, donc la ligne $1$ est $(0\ ;\ 1\ ;\ 1)$. Depuis $2$ : arc vers $3$ seulement, donc la ligne $2$ est $(0\ ;\ 0\ ;\ 1)$. Depuis $3$ : arcs vers $1$ et $2$, donc la ligne $3$ est $(1\ ;\ 1\ ;\ 0)$.
**Étape 3 — Contrôler et écarter les distracteurs.**
A est symétrique, comme si le graphe était non orienté ; C est la transposée (arcs inversés) ; D oublie l'arc $3\to2$. B contient bien $5$ coefficients égaux à $1$, donc $5$ arcs.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&1&0\end{pmatrix}$ ».`,
    r`**Étape 1 — Additionner les coefficients.**
Dans un graphe orienté, le nombre d'arcs est la somme de tous les coefficients de la matrice, sans division par deux : chaque arc de $i$ vers $j$ est compté une seule fois, dans le coefficient $m_{ij}$.
**Étape 2 — Calculer par lignes.**
La somme de la ligne $1$ vaut $0+2+1=3$ ; le coefficient $2$ compte deux arcs de $1$ vers $2$. La ligne $2$ donne $1+0+1=2$ et la ligne $3$ donne $0+1+0=1$.
**Étape 3 — Totaliser.**
Le nombre d'arcs est $3+2+1=6$. On vérifie avec les degrés entrants, sommes des colonnes : $1$, $3$ et $2$, dont le total vaut aussi $6$.

> **Conclusion.** Le graphe comporte $\boxed{6}$ arcs.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour un graphe simple non orienté, il y a au plus une arête entre deux sommets et aucune boucle : $M$ est symétrique et sa diagonale est nulle, donc A est vraie. Le degré d'un sommet est le nombre d'arêtes qui lui sont incidentes, c'est-à-dire la somme de sa ligne (ou de sa colonne) : C est vraie.
**Étape 2 — Vérifier les propositions B et D.**
Chaque arête est comptée deux fois dans la somme totale des coefficients, une fois à chaque extrémité. Cette somme vaut donc deux fois le nombre d'arêtes : B est fausse et D est vraie (c'est un entier pair).
**Étape 3 — Exemple de contrôle.**
Pour le triangle, la somme des six $1$ hors diagonale vaut $6$, pair, pour $3$ arêtes.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer la somme totale des coefficients.**
Les coefficients de $M$ sont $0$, $1$, $a$ sur la première ligne, $1$, $0$, $1$ sur la deuxième et $a$, $1$, $0$ sur la troisième. Leur somme vaut $(1+a)+2+(a+1)=2a+4$.
**Étape 2 — Diviser par deux.**
Le graphe est non orienté : chaque arête est comptée deux fois dans la somme totale, y compris lorsqu'il y a plusieurs arêtes entre deux sommets. Le nombre d'arêtes est donc $\frac{2a+4}{2}=a+2$.
**Étape 3 — Contrôler sur deux valeurs.**
Pour $a=0$, la somme vaut $4$ et le graphe a $2$ arêtes (les arêtes $1$-$2$ et $2$-$3$), ce qui donne bien $a+2=2$. Pour $a=1$, on obtient le triangle avec $3$ arêtes, et $a+2=3$.

> **Conclusion.** Le nombre d'arêtes est $\boxed{a+2}$, soit [code]a+2[/code].`,
    r`**Étape 1 — Compter les arcs.**
Dans un graphe orienté, le nombre d'arcs est la somme de tous les coefficients de $M$. Les sommes de lignes valent $2$, $2$, $2$ et $1$, donc le total est $7$ : il y a $7$ arcs. La proposition B est fausse (elle double ce total) et C confond arcs et arêtes d'un graphe non orienté.
**Étape 2 — Lire le degré entrant du sommet 3.**
Le degré entrant du sommet $j$ est la somme de la colonne $j$. La colonne $3$ vaut $(1\ ;\ 1\ ;\ 0\ ;\ 0)$, de somme $2$. Donc le sommet $3$ a pour degré entrant $2$.
**Étape 3 — Écarter D.**
Le degré sortant du sommet $4$ est la somme de la ligne $4$, égale à $(0\ ;\ 1\ ;\ 0\ ;\ 0)$, soit $1$ et non $2$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Le graphe comporte $7$ arcs et le sommet $3$ a pour degré entrant $2$. »`,
    r`**Étape 1 — Additionner les coefficients.**
Comme le graphe est non orienté, sa matrice est symétrique et chaque arête est comptée deux fois dans la somme totale, y compris chaque arête d'un couple relié par plusieurs arêtes.
**Étape 2 — Calculer par lignes.**
Les sommes de lignes valent $2+1+1=4$, $2+1+2=5$, $1+1+2=4$ et $1+2+2=5$. La somme totale est $4+5+4+5=18$.
**Étape 3 — Diviser par deux et vérifier.**
Le nombre d'arêtes vaut $18\div2=9$. Les degrés sont $4,5,4,5$, de somme $18$, et le coefficient $2$ situé par exemple en position $(1,2)$ compte bien pour deux arêtes entre les sommets $1$ et $2$.

> **Conclusion.** Le graphe comporte $\boxed{9}$ arêtes.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Dans un graphe orienté, les arcs qui partent du sommet $i$ sont comptés dans la ligne $i$ de $M$ : le degré sortant $d^+(i)$ est la somme de la ligne $i$, donc A est vraie. Les arcs qui arrivent au sommet $j$ sont comptés dans la colonne $j$ : $d^-(j)$ est la somme de la colonne $j$, pas de la ligne $j$. B est fausse.
**Étape 2 — Vérifier les propositions C et D.**
Chaque arc $i\to j$ contribue une fois, dans $m_{ij}$, à la somme de tous les coefficients : cette somme est le nombre d'arcs, C est vraie. La somme de tous les coefficients est aussi la somme des sommes de lignes, c'est-à-dire des degrés sortants, et la somme des sommes de colonnes, c'est-à-dire des degrés entrants : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Vérifier la symétrie et la diagonale.**
La matrice $M$ est symétrique et tous ses coefficients diagonaux sont nuls : le graphe est non orienté et ne comporte pas de boucle.
**Étape 2 — Chercher des arêtes multiples.**
Pour un graphe simple, tous les coefficients devraient valoir $0$ ou $1$. Or $m_{13}=m_{31}=2$ : il y a deux arêtes entre les sommets $1$ et $3$. Le graphe n'est donc pas simple.
**Étape 3 — Contrôler les degrés.**
Les sommes de lignes valent $3,3,4,2$, de total $12$, ce qui correspond à $6$ arêtes : il y a bien une arête « en double » par rapport à un graphe simple.

> **Conclusion.** La réponse est « non » : le graphe n'est pas simple.`,
    r`**Étape 1 — Exprimer la somme totale en fonction de a.**
La matrice est symétrique : les six coefficients hors diagonale sont $1$, $a$, $1$, $1$, $2$, $1$ et chacun apparaît deux fois. La somme de tous les coefficients vaut donc $2(1+a+1+1+2+1)=2a+12$.
**Étape 2 — Utiliser le nombre d'arêtes.**
Le graphe est non orienté et possède $9$ arêtes, donc la somme totale des coefficients vaut $2\times9=18$. On résout $2a+12=18$, soit $2a=6$, d'où $a=3$.
**Étape 3 — Vérifier et écarter les distracteurs.**
Pour $a=3$, les sommes de lignes sont $5,4,5,4$, de total $18$, donc $9$ arêtes. A oublie que $a$ figure deux fois dans la matrice ; C ajoute $12$ au lieu de le retrancher ; D divise la somme totale par le nombre de sommets.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Relier arêtes et somme des degrés.**
Dans un graphe non orienté, la somme des degrés de tous les sommets est égale à deux fois le nombre d'arêtes, car chaque arête est comptée à ses deux extrémités. Ici, le graphe possède $14$ arêtes, donc la somme des degrés vaut $2\times14=28$.
**Étape 2 — Mettre en équation.**
Les huit sommets de degré $d$ apportent $8d$ et le neuvième apporte $4$. On a donc $8d+4=28$.
**Étape 3 — Résoudre et vérifier.**
$8d=24$, d'où $d=3$. Les degrés sont alors huit fois $3$ et une fois $4$, de somme $24+4=28$, ce qui redonne bien $14$ arêtes.

> **Conclusion.** On obtient $d=\boxed{3}$.`,
    r`**Étape 1 — Somme des degrés.**
Le graphe possède $n$ sommets et chacun a pour degré $3$. La somme de tous les degrés vaut donc $3n$.
**Étape 2 — Passer aux arêtes.**
Dans un graphe non orienté, chaque arête est comptée deux fois dans la somme des degrés, une fois à chacune de ses extrémités. Le nombre d'arêtes est donc la moitié de la somme des degrés, soit $\frac{3n}{2}$.
**Étape 3 — Contrôler et interpréter.**
Pour $n=4$, on obtient $\frac{12}{2}=6$ arêtes : c'est le graphe complet $K_4$, où chaque sommet est bien relié aux trois autres. La matrice d'adjacence a alors une somme totale de coefficients égale à $12$, et $12\div2=6$.

> **Conclusion.** Le nombre d'arêtes est $\boxed{\frac{3n}{2}}$, soit [code]3*n/2[/code].`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Chaque arête est comptée deux fois dans la somme totale des coefficients, une fois pour chacune de ses extrémités. Cette somme vaut donc deux fois le nombre d'arêtes : elle est paire, A est vraie, et le nombre d'arêtes en est la moitié, donc D est fausse.
**Étape 2 — Vérifier les propositions B et C.**
Si les coefficients valent $0$ ou $1$, il y a au plus une arête entre deux sommets, et la diagonale nulle exclut les boucles : le graphe est simple, B est vraie. Réciproquement, une matrice symétrique à coefficients entiers naturels et de diagonale nulle décrit un graphe non orienté sans boucle : en mettant $m_{ij}$ arêtes entre $i$ et $j$, on obtient un graphe d'adjacence $M$. C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer la somme des degrés.**
Les $2025$ sommets de degré $3$ apportent $2025\times3=6075$ et le dernier sommet apporte $4$. La somme de tous les degrés vaut donc $6075+4=6079$.
**Étape 2 — Utiliser la parité.**
Dans un graphe non orienté, la somme des degrés est égale à deux fois le nombre d'arêtes, car chaque arête est comptée à ses deux extrémités. Cette somme doit donc être un nombre pair. Or $6079$ est impair : un tel graphe n'existe pas.
**Étape 3 — Écarter les distracteurs.**
A et B proviennent d'une division approximative de $6079$ par $2$, qui ne donne pas un entier ; C oublie de diviser par $2$ et prend la somme des degrés pour le nombre d'arêtes.

> **Conclusion.** La bonne réponse est la proposition D : « Un tel graphe n'existe pas, car la somme des degrés est impaire. »`,
    r`**Étape 1 — Compter les arêtes du graphe complet.**
Dans le graphe complet à $n$ sommets, chaque sommet est relié aux $n-1$ autres : la somme de tous les degrés vaut $n(n-1)$. Chaque arête étant comptée deux fois, le graphe complet possède $\frac{n(n-1)}{2}$ arêtes.
**Étape 2 — Retrancher les n arêtes manquantes.**
Le graphe étudié possède $n$ arêtes de moins, donc son nombre d'arêtes est $\frac{n(n-1)}{2}-n$.
**Étape 3 — Simplifier.**
On met $n$ au même dénominateur : $\frac{n(n-1)-2n}{2}=\frac{n(n-1-2)}{2}=\frac{n(n-3)}{2}$. Pour $n=4$, on obtient $2$ arêtes, contre $6$ pour le graphe complet, soit bien $4$ arêtes de moins.

> **Conclusion.** Le nombre d'arêtes est $\boxed{\frac{n(n-3)}{2}}$, soit [code]n*(n-3)/2[/code].`,
    r`**Étape 1 — Compter tous les arcs du graphe.**
Entre deux sommets distincts, il y a exactement un arc, dans un sens ou dans l'autre. Le nombre total d'arcs est donc le nombre de paires de sommets, soit $\frac{9\times8}{2}=36$.
**Étape 2 — Relier arcs et degrés sortants.**
Chaque arc part d'un unique sommet : la somme des degrés sortants de tous les sommets est égale au nombre total d'arcs, donc à $36$.
**Étape 3 — Trouver le degré manquant.**
La somme des huit degrés connus vaut $2+3+3+4+4+5+5+6=32$. Le neuvième sommet a donc pour degré sortant $36-32=4$. On peut vérifier que $4$ est un entier compris entre $0$ et $8$, donc cohérent.

> **Conclusion.** Le degré sortant du neuvième sommet est $\boxed{4}$.`,
    r`**Étape 1 — Lire le degré entrant du sommet 3.**
Le degré entrant du sommet $3$ est la somme de la colonne $3$ de $M$ : $d^-(3)=a+1+0+0=a+1$. Comme ce degré vaut $4$, on obtient $a+1=4$, soit $a=3$.
**Étape 2 — Exprimer le nombre d'arcs.**
Dans un graphe orienté, le nombre d'arcs est la somme de tous les coefficients. Les sommes de lignes valent $1+a$, $2$, $1+b$ et $1$, donc le total vaut $a+b+5$.
**Étape 3 — Résoudre et vérifier.**
Le graphe possède $13$ arcs, donc $a+b+5=13$. Avec $a=3$, il vient $b+8=13$, d'où $b=5$. Pour $a=3$ et $b=5$, les degrés sortants sont $4,2,6,1$, de somme $13$. A est la valeur de $a$, B celle de $a+1$, D celle de $a+b$.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
  ],
  "exp-graphes-methodes-s2": [
    r`**Étape 1 — Calculer le coefficient $(M^2)_{11}$.**
Le coefficient $(M^2)_{11}$ est le produit de la ligne $1$ de $M$ par la colonne $1$ de $M$ :
$$(M^2)_{11}=0\times0+1\times1+1\times1=2.$$
**Étape 2 — Vérifier en listant les chemins.**
Un chemin de longueur $2$ de $1$ vers $1$ passe par un sommet intermédiaire $\ell$ tel que $1\to\ell$ et $\ell\to1$. Or $1$ est relié à $2$ et à $3$, et réciproquement : les deux chemins sont $1\to2\to1$ et $1\to3\to1$.
**Étape 3 — Contrôler avec la matrice $M^2$.**
On obtient $M^2=\begin{pmatrix}2&0&0\\ 0&1&1\\ 0&1&1\end{pmatrix}$ : le coefficient $(1,1)$ vaut bien $2$, ce qui confirme le dénombrement direct.

> **Conclusion.** Le nombre de chemins de longueur $2$ allant de $1$ vers $1$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la règle de lecture.**
Pour une matrice d'adjacence $M$, $(M^k)_{ij}$ compte les chemins de longueur $k$ allant du sommet $i$ (ligne) au sommet $j$ (colonne). Ici $k=3$, $i=2$ et $j=1$ : $(M^3)_{21}$ compte les chemins de longueur $3$ de $2$ vers $1$.
**Étape 2 — Identifier la bonne proposition.**
C'est exactement la proposition B : « Le nombre de chemins de longueur $3$ allant du sommet $2$ au sommet $1$. »
**Étape 3 — Écarter les autres propositions.**
La proposition A décrit $(M^2)_{13}$ (longueur $2$, indices inversés). La proposition C décrit $(M^3)_{12}$ : ligne et colonne sont échangées. La proposition D ajoute « sans répéter de sommet », condition fausse : $M^k$ compte tous les chemins, répétitions autorisées.

> **Conclusion.** La bonne réponse est la proposition B : « Le nombre de chemins de longueur $3$ allant du sommet $2$ au sommet $1$. »`,
    r`**Étape 1 — Utiliser la symétrie de la matrice d'adjacence.**
Dans un graphe non orienté, chaque arête entre $i$ et $j$ donne $m_{ij}=m_{ji}=1$, donc $M$ est symétrique : $M^{\mathsf{T}}=M$.
**Étape 2 — Transposer la puissance.**
Pour toutes matrices carrées $A$ et $B$, $(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$. Par récurrence, $(M^k)^{\mathsf{T}}=(M^{\mathsf{T}})^k=M^k$. Ainsi $M^k$ est symétrique pour tout $k\ge1$.
**Étape 3 — Interpréter le résultat.**
L'égalité $(M^k)_{ij}=(M^k)_{ji}$ signifie que le nombre de chaînes de longueur $k$ de $i$ vers $j$ est égal au nombre de chaînes de $j$ vers $i$ : on peut parcourir toute chaîne à l'envers.

> **Conclusion.** La matrice $M^k$ est dite « symétrique ».`,
    r`**Étape 1 — Écrire le coefficient comme un produit ligne-colonne.**
$(M^2)_{11}$ est le produit de la ligne $1$ de $M$, égale à $(a\ ;\ 1)$, par la colonne $1$ de $M$, égale à $\begin{pmatrix}a\\ 1\end{pmatrix}$.
**Étape 2 — Calculer.**
$$(M^2)_{11}=a\times a+1\times1=a^2+1.$$
On peut aussi écrire la matrice entière : $M^2=\begin{pmatrix}a^2+1&a\\ a&1\end{pmatrix}$.
**Étape 3 — Contrôler sur un exemple.**
Pour $a=2$, $M=\begin{pmatrix}2&1\\ 1&0\end{pmatrix}$ donne $M^2=\begin{pmatrix}5&2\\ 2&1\end{pmatrix}$, dont le coefficient $(1,1)$ vaut $5=2^2+1$.

> **Conclusion.** On obtient $(M^2)_{11}=\boxed{a^2+1}$, soit [code]a^2+1[/code].`,
    r`**Étape 1 — Calculer la matrice $M^2$.**
On multiplie $M$ par elle-même :
$$M^2=\begin{pmatrix}0&1&1\\ 1&0&1\\ 0&1&0\end{pmatrix}\begin{pmatrix}0&1&1\\ 1&0&1\\ 0&1&0\end{pmatrix}=\begin{pmatrix}1&1&1\\ 0&2&1\\ 1&0&1\end{pmatrix}.$$
**Étape 2 — Additionner tous les coefficients.**
Le nombre total de chemins de longueur $2$ est la somme de tous les coefficients de $M^2$ :
$$1+1+1+0+2+1+1+0+1=8.$$
**Étape 3 — Vérifier par le dénombrement direct.**
Depuis $1$ : $1\to2\to1$, $1\to2\to3$, $1\to3\to2$ (trois chemins). Depuis $2$ : $2\to1\to2$, $2\to1\to3$, $2\to3\to2$ (trois chemins). Depuis $3$ : $3\to2\to1$, $3\to2\to3$ (deux chemins). On retrouve $3+3+2=8$.

> **Conclusion.** Le nombre total de chemins de longueur $2$ est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour le triangle $K_3$, chaque sommet est relié aux deux autres :
$$M^2=\begin{pmatrix}2&1&1\\ 1&2&1\\ 1&1&2\end{pmatrix}.$$
**Étape 2 — Calculer le coefficient $(M^3)_{12}$.**
$(M^3)_{12}$ est le produit de la ligne $1$ de $M^2$, $(2\ ;\ 1\ ;\ 1)$, par la colonne $2$ de $M$, $(1\ ;\ 0\ ;\ 1)$ :
$$(M^3)_{12}=2\times1+1\times0+1\times1=3.$$
**Étape 3 — Vérifier et écarter les distracteurs.**
Les chaînes de longueur $3$ de $1$ vers $2$ sont $1-2-1-2$, $1-2-3-2$ et $1-3-1-2$ : il y en a bien $3$, proposition D. La valeur $2$ est $(M^3)_{11}$ (chaînes fermées), $4$ est le nombre de chaînes de longueur $2$ partant de $1$, et $6$ est le nombre de coefficients non nuls de $M$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$M^0=I_n$ : pour $i=j$, $(M^0)_{ii}=1$ et le chemin de longueur $0$ reste sur place ; pour $i\ne j$, $(M^0)_{ij}=0$. La proposition A est vraie. Si le graphe est non orienté, $M$ est symétrique et toute puissance de $M$ l'est aussi : la proposition B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$(M^k)_{ii}$ compte les chemins de longueur $k$ qui partent de $i$ et reviennent en $i$, donc les chaînes fermées : la proposition C est vraie. En revanche, $M^k$ compte les chemins avec répétitions autorisées (par exemple $1\to2\to1\to2$), donc la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer $M^2$.**
$$M^2=\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&1&0\end{pmatrix}\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&1&0\end{pmatrix}=\begin{pmatrix}1&1&1\\ 1&1&0\\ 0&1&2\end{pmatrix}.$$
**Étape 2 — Calculer le coefficient $(M^3)_{23}$.**
On multiplie la ligne $2$ de $M^2$, $(1\ ;\ 1\ ;\ 0)$, par la colonne $3$ de $M$, $(1\ ;\ 1\ ;\ 0)$ :
$$(M^3)_{23}=1\times1+1\times1+0\times0=2.$$
**Étape 3 — Vérifier et écarter les distracteurs.**
Les chemins de longueur $3$ de $2$ vers $3$ sont $2\to3\to1\to3$ et $2\to3\to2\to3$ : il y en a $2$, proposition C. La valeur $1$ est $(M^3)_{22}$, $3$ est la somme de la ligne $2$ de $M^3$, et $5$ est le nombre total d'arcs du graphe.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer la matrice $M^2$.**
En multipliant $M$ par elle-même, on obtient
$$M^2=\begin{pmatrix}3&1&2&1\\ 1&2&1&2\\ 2&1&3&1\\ 1&2&1&2\end{pmatrix}.$$
**Étape 2 — Exprimer $(M^4)_{11}$ à l'aide de $M^2$.**
Comme $M^4=M^2\times M^2$, on a
$$(M^4)_{11}=\sum_{j=1}^{4}(M^2)_{1j}(M^2)_{j1}.$$
Le graphe étant non orienté, $M^2$ est symétrique : $(M^2)_{j1}=(M^2)_{1j}$. Donc $(M^4)_{11}=3^2+1^2+2^2+1^2$.
**Étape 3 — Conclure.**
$3^2+1^2+2^2+1^2=9+1+4+1=15$. Le coefficient $(M^4)_{11}$ compte bien les chaînes fermées de longueur $4$ partant du sommet $1$.

> **Conclusion.** Le nombre de chaînes fermées de longueur $4$ partant du sommet $1$ est $\boxed{15}$.`,
    r`**Étape 1 — Calculer $M^2$.**
$$M^2=\begin{pmatrix}1&0&1&2\\ 2&0&0&1\\ 1&1&1&0\\ 0&1&1&0\end{pmatrix}.$$
**Étape 2 — Calculer $(M^4)_{13}$ avec $M^4=M^2\times M^2$.**
$(M^4)_{13}$ est le produit de la ligne $1$ de $M^2$, $(1\ ;\ 0\ ;\ 1\ ;\ 2)$, par la colonne $3$ de $M^2$, $(1\ ;\ 0\ ;\ 1\ ;\ 1)$ :
$$(M^4)_{13}=1\times1+0\times0+1\times1+2\times1=4.$$
**Étape 3 — Écarter les distracteurs.**
La valeur $2$ est $(M^2)_{14}$, la valeur $3$ est $(M^3)_{11}$ et $6$ est la somme de la ligne $1$ de $M^3$ : aucune ne répond à la question. La bonne réponse est donc $4$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Se rappeler la convention $M^0=I_n$.**
Par convention, $M^0$ est la matrice identité $I_n$ : ses coefficients diagonaux valent $1$ et tous les autres valent $0$. On a donc $(M^0)_{ii}=1$ et $(M^0)_{ij}=0$ pour $i\ne j$.
**Étape 2 — Interpréter en termes de chemins.**
Un chemin de longueur $0$ de $i$ vers $j$ est une suite réduite au seul sommet de départ $i$, sans aucune arête. Il ne peut donc arriver en $j$ que si $j=i$. Pour deux sommets distincts, il n'existe aucun chemin de longueur $0$ : le coefficient correspondant est nul.
**Étape 3 — Conclure.**
Ainsi, pour $i\ne j$, $(M^0)_{ij}=0$, ce qui prolonge la formule donnant $(M^k)_{ij}$ pour $k\ge1$ par la convention $M^0=I_n$.

> **Conclusion.** Pour $i\ne j$, on a $(M^0)_{ij}=\boxed{0}$ : la réponse est « 0 ».`,
    r`**Étape 1 — Identifier les degrés.**
Notons $c$ le sommet central et $f_1,\dots,f_n$ les feuilles. Le centre est relié aux $n$ feuilles, donc $d(c)=n$. Chaque feuille n'est reliée qu'au centre, donc $d(f_i)=1$.
**Étape 2 — Dénombrer les chaînes par leur sommet central.**
Une chaîne de longueur $2$ est déterminée par son sommet intermédiaire $x$ et deux voisins de $x$ (éventuellement égaux). Si $x=c$, il y a $n$ choix pour le départ et $n$ pour l'arrivée, soit $n^2$ chaînes. Si $x=f_i$, départ et arrivée sont $c$ : une chaîne par feuille, soit $n$ chaînes.
**Étape 3 — Conclure et vérifier.**
Le nombre total de chaînes de longueur $2$ vaut $n^2+n$. Pour $n=1$, le graphe est une seule arête et les chaînes sont $c-f_1-c$ et $f_1-c-f_1$, soit $2=1^2+1$.

> **Conclusion.** Le nombre total de chaînes de longueur $2$ est $\boxed{n^2+n}$, soit [code]n^2+n[/code].`,
    r`**Étape 1 — Traduire l'étape d'hérédité.**
Un chemin de longueur $k+1$ de $i$ vers $j$ s'écrit $i=v_0\to\cdots\to v_k=\ell\to j$ : c'est un chemin de longueur $k$ de $i$ vers $\ell$, suivi d'un arc $\ell\to j$. Les chemins de longueur $k$ de $i$ vers $\ell$ sont comptés par $(M^k)_{i\ell}$ et les arcs de $\ell$ vers $j$ par $m_{\ell j}$.
**Étape 2 — Sommer sur les intermédiaires.**
En sommant sur tous les sommets $\ell$, on obtient $(M^{k+1})_{ij}=\sum_{\ell=1}^{n}(M^k)_{i\ell}\,m_{\ell j}$ : proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A omet la somme sur les intermédiaires. La proposition B calcule $(M^{2k})_{ij}$ et non $(M^{k+1})_{ij}$. La proposition D utilise $m_{j\ell}$ (arc $j\to\ell$) au lieu de $m_{\ell j}$ : le sens est inversé.

> **Conclusion.** La bonne réponse est la proposition C : « $(M^{k+1})_{ij}=\sum_{\ell=1}^{n}(M^k)_{i\ell}\,m_{\ell j}$ ».`,
    r`**Étape 1 — Interpréter les sommes de lignes et de colonnes.**
La ligne $i$ de $M$ contient les $m_{ij}$ valant $1$ quand $i\to j$ : sa somme compte les arcs partant de $i$ (degré sortant), donc A est vraie. La colonne $j$ contient les $m_{ij}$ valant $1$ quand $i\to j$ : sa somme compte les arcs arrivant en $j$ (degré entrant), donc B est vraie.
**Étape 2 — Étudier la symétrie et la somme totale.**
Dans un graphe orienté, $M$ n'est pas toujours symétrique : avec le seul arc $1\to2$, $m_{12}=1$ et $m_{21}=0$, donc C est fausse. Enfin, sommer tous les coefficients de $M^k$ additionne les $(M^k)_{ij}$ sur tous les couples $(i,j)$, donc compte tous les chemins de longueur $k$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Traduire $(M^3)_{11}$.**
Dans $K_n$, deux sommets distincts sont toujours reliés. Une chaîne fermée de longueur $3$ partant du sommet $1$ s'écrit $1\to u\to v\to 1$, où $u$ et $v$ sont des voisins de $1$, c'est-à-dire n'importe quels sommets distincts de $1$.
**Étape 2 — Compter les choix de $u$ et de $v$.**
Le sommet $u$ peut être n'importe lequel des $n-1$ sommets autres que $1$. Une fois $u$ choisi, $v$ doit être un voisin de $1$ différent de $u$ (car il n'y a pas de boucle $u\to u$) : il reste $n-2$ choix.
**Étape 3 — Conclure et vérifier.**
On obtient $(M^3)_{11}=(n-1)(n-2)$. Pour $n=3$ (triangle), cela donne $2$ : les chaînes $1-2-3-1$ et $1-3-2-1$. Pour $n=4$, on obtient $3\times2=6$.

> **Conclusion.** On obtient $(M^3)_{11}=\boxed{(n-1)(n-2)}$, soit [code](n-1)*(n-2)[/code].`,
    r`**Étape 1 — Calculer $M^2$.**
$$M^2=\begin{pmatrix}0&1&1\\ 1&0&0\\ 0&1&0\end{pmatrix}\begin{pmatrix}0&1&1\\ 1&0&0\\ 0&1&0\end{pmatrix}=\begin{pmatrix}1&1&0\\ 0&1&1\\ 1&0&0\end{pmatrix}.$$
Ainsi $(M^2)_{13}=0$ et $(M^2)_{21}=0$ : la proposition A est vraie, la proposition B est fausse. La somme de tous les coefficients de $M^2$ vaut $1+1+0+0+1+1+1=5$, donc la proposition D est vraie.
**Étape 2 — Calculer $M^3$.**
$$M^3=M^2\times M=\begin{pmatrix}1&1&1\\ 1&1&0\\ 0&1&1\end{pmatrix}.$$
Le coefficient $(M^3)_{13}=1$ : il existe exactement un chemin de longueur $3$ de $1$ vers $3$, le chemin $1\to2\to1\to3$. La proposition C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Utiliser $M^6=M^3\times M^3$.**
Le coefficient $(M^6)_{11}$ est le produit de la ligne $1$ de $M^3$ par la colonne $1$ de $M^3$. Comme le graphe est non orienté, $M^3$ est symétrique, donc $(M^3)_{j1}=(M^3)_{1j}$ et
$$(M^6)_{11}=\sum_{j=1}^{4}((M^3)_{1j})^2.$$
**Étape 2 — Calculer la ligne $1$ de $M^3$.**
La ligne $1$ de $M^2$ vaut $(3\ ;\ 2\ ;\ 1\ ;\ 1)$. En multipliant par $M$, on obtient $(M^3)_{11}=4$, $(M^3)_{12}=5$, $(M^3)_{13}=5$ et $(M^3)_{14}=5$.
**Étape 3 — Sommer les carrés.**
$(M^6)_{11}=4^2+5^2+5^2+5^2=16+25+25+25=91$.

> **Conclusion.** Le nombre de chaînes fermées de longueur $6$ partant du sommet $1$ est $\boxed{91}$.`,
    r`**Étape 1 — Traduire l'hypothèse sur les lignes.**
Chaque sommet est l'origine d'exactement $2$ arcs : dans la matrice $M$, la somme de chaque ligne vaut $2$. Le nombre de chemins de longueur $3$ partant d'un sommet fixé $i$ est la somme des coefficients de la ligne $i$ de $M^3$.
**Étape 2 — Compter les chemins à partir d'un sommet.**
Pour un chemin de longueur $3$ partant de $i$, on choisit l'extrémité de chacun des $3$ arcs : $2$ choix à chaque étape, soit $2^3=8$ chemins par sommet de départ.
**Étape 3 — Multiplier par le nombre de départs.**
Il y a $5$ sommets de départ possibles, donc $5\times8=40$ chemins au total. L'hypothèse sur les arcs entrants (colonnes) est inutile ici. Les valeurs $10$, $25$ et $125$ correspondent à $2\times5$, $5^2$ et $5^3$.

> **Conclusion.** La bonne réponse est la proposition B : « $40$ ».`,
    r`**Étape 1 — Calculer $M^2$.**
En multipliant $M$ par elle-même, on obtient
$$M^2=\begin{pmatrix}0&1&2&0\\ 1&0&0&1\\ 0&2&1&1\\ 1&0&1&1\end{pmatrix}.$$
**Étape 2 — Calculer $(M^4)_{14}$ avec $M^4=M^2\times M^2$.**
$(M^4)_{14}$ est le produit de la ligne $1$ de $M^2$, $(0\ ;\ 1\ ;\ 2\ ;\ 0)$, par la colonne $4$ de $M^2$, $(0\ ;\ 1\ ;\ 1\ ;\ 1)$ :
$$(M^4)_{14}=0\times0+1\times1+2\times1+0\times1=3.$$
**Étape 3 — Vérifier en explicitant les trajets.**
Les trois trajets de longueur $4$ de $1$ à $4$ sont $1\to2\to3\to1\to4$, $1\to4\to2\to3\to4$ et $1\to4\to3\to1\to4$. On retrouve bien $3$ trajets.

> **Conclusion.** Le nombre de trajets de longueur $4$ allant de l'entrepôt $1$ à l'entrepôt $4$ est $\boxed{3}$.`,
    r`**Étape 1 — Écrire $(M^3)_{ij}$ à l'aide de $M^2$.**
On a
$$(M^3)_{ij}=\sum_{\ell=1}^{n}(M^2)_{i\ell}\,m_{\ell j}.$$
Dans $K_n$, pour $i\ne j$, on a $m_{\ell j}=1$ lorsque $\ell\ne j$ et $m_{jj}=0$ : seuls les termes $\ell\ne j$ contribuent.
**Étape 2 — Distinguer $\ell=i$ et $\ell\ne i,j$.**
Pour $\ell=i$, $(M^2)_{ii}=n-1$ (les voisins de $i$). Pour $\ell\ne i,j$, $(M^2)_{i\ell}=n-2$ : les sommets reliés à la fois à $i$ et à $\ell$ sont tous les sommets sauf $i$ et $\ell$. Il y a $n-2$ tels sommets $\ell$.
**Étape 3 — Additionner et simplifier.**
$$(M^3)_{ij}=(n-1)+(n-2)\times(n-2)=n^2-3n+3.$$
Pour $n=3$, on retrouve $3$ : c'est bien le nombre de chaînes de longueur $3$ entre deux sommets distincts du triangle.

> **Conclusion.** On obtient $(M^3)_{ij}=\boxed{n^2-3n+3}$, soit [code]n^2-3*n+3[/code].`,
  ],
  "exp-graphes-methodes-s3": [
    r`**Étape 1 — Rappeler la définition.**
Un graphe orienté est fortement connexe lorsque, pour tous sommets $i$ et $j$, il existe un chemin allant de $i$ vers $j$. Il s'agit de chemins orientés, et non de simples chaînes non orientées.
**Étape 2 — Écarter les distracteurs.**
La proposition B décrit la connexité d'un graphe non orienté. La proposition C donne une condition locale (un arc entrant et un arc sortant par sommet) qui ne garantit pas l'existence d'un chemin entre deux sommets quelconques. La proposition D est fausse : un graphe orienté fortement connexe n'a aucune raison d'avoir une matrice symétrique.
**Étape 3 — Conclure.**
Seule la proposition A traduit exactement la définition.

> **Conclusion.** La bonne réponse est la proposition A : « pour tous sommets $i$ et $j$, il existe un chemin allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Interpréter le coefficient.**
$(W^2)_{AA}$ est le coefficient $(1,1)$ de $W^2$ : c'est la somme des poids des chemins de longueur $2$ allant de $A$ vers $A$.
**Étape 2 — Calculer le produit ligne-colonne.**
La première ligne de $W$ est $(0\ ;\ 3\ ;\ 1)$ et la première colonne est $(0\ ;\ 2\ ;\ 5)$. Ainsi $(W^2)_{AA}=0\times0+3\times2+1\times5=6+5=11$.
**Étape 3 — Vérifier par les chemins.**
Les deux chemins de longueur $2$ de $A$ vers $A$ sont $A\to B\to A$, de poids $3\times2=6$, et $A\to C\to A$, de poids $1\times5=5$. Leur somme vaut bien $11$.

> **Conclusion.** On obtient $(W^2)_{AA}=\boxed{11}$.`,
    r`**Étape 1 — Écrire la formule du coefficient.**
$(W^2)_{11}$ est le produit de la ligne $1$ de $W$, $(0\ ;\ a)$, par la colonne $1$ de $W$, $\begin{pmatrix}0\\ 3\end{pmatrix}$.
**Étape 2 — Calculer.**
$(W^2)_{11}=0\times0+a\times3=3a$.
**Étape 3 — Contrôler.**
En calculant toute la matrice, $W^2=\begin{pmatrix}3a&0\\ 0&3a\end{pmatrix}$ : le coefficient $(1,1)$ est bien $3a$. Pour $a=2$, on obtient $6$, ce qui est cohérent.

> **Conclusion.** On obtient $(W^2)_{11}=\boxed{3a}$, soit [code]3*a[/code].`,
    r`**Étape 1 — Rappeler la définition d'un graphe probabiliste.**
Dans un graphe probabiliste, chaque sommet $i$ est relié aux autres par des arcs dont les poids sont des probabilités de transition. La matrice $P$ rassemble ces probabilités rangées par ligne : le coefficient $p_{ij}$ est la probabilité de passer de $i$ à $j$ en une étape.
**Étape 2 — Utiliser la loi des probabilités totales.**
Depuis un sommet $i$, les événements « être à l'état $j$ après une étape » pour les différents sommets $j$ forment une partition de l'univers. La somme des probabilités correspondantes vaut donc $1$ : $p_{i1}+p_{i2}+\cdots+p_{in}=1$.
**Étape 3 — Conclure.**
Chaque ligne de la matrice $P$ somme donc à $1$.

> **Conclusion.** La somme des coefficients de chaque ligne vaut « 1 ».`,
    r`**Étape 1 — Traduire la forte connexité.**
Pour tous sommets $i$ et $j$, il doit exister un chemin de $i$ vers $j$. Or un chemin de longueur $k$ de $i$ vers $j$ correspond à un coefficient $(M^k)_{ij}$ non nul, donc strictement positif pour une matrice d'adjacence.
**Étape 2 — Formuler le critère.**
Ainsi, $G$ est fortement connexe si et seulement si, pour tout couple $(i,j)$, il existe un entier $k$ (qui peut dépendre du couple) tel que $(M^k)_{ij}>0$. C'est exactement la proposition C.
**Étape 3 — Écarter les distracteurs.**
La symétrie de $M$ n'est pas nécessaire et $M$ elle-même peut contenir des zéros : un cycle orienté à trois sommets est fortement connexe sans que sa matrice soit symétrique ni strictement positive. Les propositions A, B et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « pour tout couple de sommets $(i,j)$, il existe un entier $k$ tel que $(M^k)_{ij}>0$ ».`,
    r`**Étape 1 — Repérer le coefficient.**
$(W^2)_{BB}$ est le coefficient $(2,2)$ de $W^2$ : il somme les poids des chemins de longueur $2$ de $B$ vers $B$.
**Étape 2 — Calculer.**
La ligne $2$ de $W$ est $(1\ ;\ 0\ ;\ 3)$ et la colonne $2$ est $(2\ ;\ 0\ ;\ 1)$. Donc $(W^2)_{BB}=1\times2+0\times0+3\times1=2+3=5$.
**Étape 3 — Vérifier par les chemins.**
Les chemins de longueur $2$ de $B$ vers $B$ sont $B\to A\to B$ (poids $1\times2=2$) et $B\to C\to B$ (poids $3\times1=3$). La somme vaut $5$.

> **Conclusion.** On obtient $(W^2)_{BB}=\boxed{5}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Si $M^k$ est strictement positive, alors pour tout couple $(i,j)$, $(M^k)_{ij}>0$ : il existe un chemin de longueur $k$ de $i$ vers $j$. Le graphe est donc fortement connexe : la proposition A est vraie.
**Étape 2 — Analyser les propositions B et C.**
La réciproque de A ne donne pas nécessairement $k=2$ : un graphe fortement connexe peut avoir une matrice $M^2$ contenant des zéros, donc la proposition B est fausse. Le critère exact est couple par couple : pour tout $(i,j)$, il existe un entier $k$ (éventuellement différent selon le couple) tel que $(M^k)_{ij}>0$. La proposition C est vraie.
**Étape 3 — Analyser la proposition D.**
Un coefficient nul dans $M$ peut simplement signifier l'absence d'une boucle ou d'un arc direct ; cela n'empêche pas la forte connexité. Par exemple, un cycle orienté à trois sommets est fortement connexe avec une diagonale nulle. La proposition D est fausse.

> **Conclusion.** La proposition A (« Si $M^k$ est strictement positive pour un certain entier $k$, alors $G$ est fortement connexe. ») est vraie, la proposition C (« Si $G$ est fortement connexe, alors pour tout couple $(i,j)$ il existe un entier $k$ tel que $(M^k)_{ij}>0$. ») est vraie ; la proposition B (« Si $G$ est fortement connexe, alors $M^2$ est strictement positive. ») est fausse et la proposition D (« Si $M$ contient un coefficient nul, alors $G$ n'est pas fortement connexe. ») est fausse.`,
    r`**Étape 1 — Écrire le coefficient.**
$(W^2)_{11}$ est le produit de la ligne $1$ de $W$, $(a\ ;\ 1)$, par la colonne $1$ de $W$, $\begin{pmatrix}a\\ 2\end{pmatrix}$.
**Étape 2 — Calculer.**
$(W^2)_{11}=a\times a+1\times2=a^2+2$.
**Étape 3 — Contrôler.**
Le produit complet vaut $W^2=\begin{pmatrix}a^2+2&a\\ 2a&2\end{pmatrix}$ : le coefficient $(1,1)$ est bien $a^2+2$. Pour $a=1$, on obtient $3$.

> **Conclusion.** On obtient $(W^2)_{11}=\boxed{a^2+2}$, soit [code]a^2+2[/code].`,
    r`**Étape 1 — Calculer la matrice $W^2$.**
$W^2=\begin{pmatrix}7&4&4\\ 2&14&3\\ 12&2&9\end{pmatrix}$.
**Étape 2 — Isoler le coefficient $(W^3)_{BC}$.**
$(W^3)_{BC}$ est le produit de la ligne $B$ de $W^2$, $(2\ ;\ 14\ ;\ 3)$, par la colonne $C$ de $W$, $\begin{pmatrix}1\\ 2\\ 0\end{pmatrix}$.
**Étape 3 — Calculer et vérifier.**
$(W^3)_{BC}=2\times1+14\times2+3\times0=2+28=30$. On peut contrôler avec la matrice complète $W^3=\begin{pmatrix}16&30&15\\ 45&16&30\\ 15&60&16\end{pmatrix}$, dont le coefficient $(2,3)$ vaut bien $30$.

> **Conclusion.** On obtient $(W^3)_{BC}=\boxed{30}$.`,
    r`**Étape 1 — Calculer les premières puissances.**
$M=\begin{pmatrix}0&1&0\\ 0&0&1\\ 1&0&1\end{pmatrix}$, $M^2=\begin{pmatrix}0&0&1\\ 1&0&1\\ 1&1&1\end{pmatrix}$, $M^3=\begin{pmatrix}1&0&1\\ 1&1&1\\ 1&1&2\end{pmatrix}$.
**Étape 2 — Constater la présence de zéros.**
$M$, $M^2$ et $M^3$ contiennent encore des coefficients nuls : aucune de ces puissances n'est strictement positive.
**Étape 3 — Calculer $M^4$.**
$M^4=M^3M=\begin{pmatrix}1&1&1\\ 1&1&2\\ 2&1&3\end{pmatrix}$, matrice dont tous les coefficients sont strictement positifs. Le plus petit entier cherché est donc $4$, proposition C. Les valeurs $2$ et $3$ sont trop petites et $5$ n'est pas minimal.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Repérer le coefficient.**
$(W^2)_{BB}$ est le coefficient $(2,2)$ de $W^2$ : il totalise les poids des chemins de longueur $2$ de $B$ vers $B$.
**Étape 2 — Calculer.**
La ligne $2$ de $W$ est $(3\ ;\ 0\ ;\ 4)$ et la colonne $2$ est $(2\ ;\ 0\ ;\ 5)$. Donc $(W^2)_{BB}=3\times2+0\times0+4\times5=6+20=26$.
**Étape 3 — Vérifier par les chemins.**
Les chemins de longueur $2$ de $B$ vers $B$ sont $B\to A\to B$ (poids $3\times2=6$) et $B\to C\to B$ (poids $4\times5=20$). La somme vaut bien $26$.

> **Conclusion.** On obtient $(W^2)_{BB}=\boxed{26}$.`,
    r`**Étape 1 — Écrire le coefficient comme un produit ligne-colonne.**
$(P^2)_{31}$ est le produit de la ligne $3$ de $P$, $(a\ ;\ 0\ ;\ 1-a)$, par la colonne $1$ de $P$, $\begin{pmatrix}\frac{1}{2}\\ 0\\ a\end{pmatrix}$.
**Étape 2 — Développer.**
$(P^2)_{31}=a\times\frac{1}{2}+0\times0+(1-a)\times a=\frac{a}{2}+a-a^2=\frac{3a}{2}-a^2$.
**Étape 3 — Contrôler.**
Pour $a=\frac{1}{2}$, on obtient $\frac{3}{4}-\frac{1}{4}=\frac{1}{2}$. En effet, la ligne $3$ de $P$ vaut $(\frac{1}{2}\ ;\ 0\ ;\ \frac{1}{2})$ et la colonne $1$ vaut $(\frac{1}{2}\ ;\ 0\ ;\ \frac{1}{2})$, leur produit vaut $\frac{1}{4}+\frac{1}{4}=\frac{1}{2}$.

> **Conclusion.** On obtient $(P^2)_{31}=\boxed{\frac{3a}{2}-a^2}$, soit [code]3*a/2-a^2[/code].`,
    r`**Étape 1 — Calculer $W^2$.**
$W^2=\begin{pmatrix}5&0&7&0\\ 0&5&0&7\\ 7&0&5&0\\ 0&7&0&5\end{pmatrix}$.
**Étape 2 — Isoler le coefficient $(W^3)_{AD}$.**
$(W^3)_{AD}$ est le produit de la ligne $A$ de $W^2$, $(5\ ;\ 0\ ;\ 7\ ;\ 0)$, par la colonne $D$ de $W$, $(1\ ;\ 0\ ;\ 2\ ;\ 0)$.
**Étape 3 — Calculer.**
$(W^3)_{AD}=5\times1+0\times0+7\times2+0\times0=5+14=19$, proposition B. Le coefficient $17$ est $(W^3)_{AB}$, $26$ est $(W^3)_{BA}$ et $22$ est $(W^3)_{DA}$.

> **Conclusion.** La bonne réponse est la proposition B : « $19$ ».`,
    r`**Étape 1 — Écrire le coefficient.**
$(P^2)_{AC}$ est le produit de la ligne $A$ de $P$, $(0{,}5\ ;\ 0{,}25\ ;\ 0{,}25)$, par la colonne $C$ de $P$, $(0{,}25\ ;\ 0{,}5\ ;\ 0{,}5)$.
**Étape 2 — Calculer.**
$(P^2)_{AC}=0{,}5\times0{,}25+0{,}25\times0{,}5+0{,}25\times0{,}5=0{,}125+0{,}125+0{,}125=0{,}375$.
**Étape 3 — Interpréter et contrôler.**
$0{,}375=\frac{3}{8}$ : c'est la probabilité d'être en $C$ après deux étapes en partant de $A$. On peut aussi calculer toute la matrice $P^2$ : sa première ligne vaut $(0{,}3125\ ;\ 0{,}3125\ ;\ 0{,}375)$.

> **Conclusion.** On obtient $(P^2)_{AC}=\boxed{0{,}375}$.`,
    r`**Étape 1 — Calculer les puissances successives.**
$M=\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&0&0\end{pmatrix}$, $M^2=\begin{pmatrix}1&0&1\\ 1&0&0\\ 0&1&1\end{pmatrix}$, $M^3=\begin{pmatrix}1&1&1\\ 0&1&1\\ 1&0&1\end{pmatrix}$.
**Étape 2 — Poursuivre jusqu'à obtenir une matrice strictement positive.**
$M^4=\begin{pmatrix}1&1&2\\ 1&0&1\\ 1&1&1\end{pmatrix}$ contient encore un zéro, tandis que $M^5=\begin{pmatrix}2&1&2\\ 1&1&1\\ 1&1&2\end{pmatrix}$ n'a que des coefficients strictement positifs.
**Étape 3 — Conclure sur le minimum.**
Les puissances $M$, $M^2$, $M^3$ et $M^4$ possèdent au moins un coefficient nul : le plus petit entier $k$ tel que $M^k$ soit strictement positive est donc $5$.

> **Conclusion.** La réponse est « 5 ».`,
    r`**Étape 1 — Calculer $W^2$.**
$W^2=\begin{pmatrix}a^2+1&a&2\\ a&1&0\\ 1&0&2\end{pmatrix}$.
**Étape 2 — Isoler $(W^3)_{11}$.**
$(W^3)_{11}$ est le produit de la ligne $1$ de $W^2$, $(a^2+1\ ;\ a\ ;\ 2)$, par la colonne $1$ de $W$, $(a\ ;\ 1\ ;\ 0)$.
**Étape 3 — Développer.**
$(W^3)_{11}=(a^2+1)\times a+a\times1+2\times0=a^3+a+a=a^3+2a$.
**Étape 4 — Contrôler.**
Pour $a=2$, la formule donne $8+4=12$ ; le calcul direct de $W^3$ avec $a=2$ donne bien $12$ au coefficient $(1,1)$.

> **Conclusion.** On obtient $(W^3)_{11}=\boxed{a^3+2a}$, soit [code]a^3+2*a[/code].`,
    r`**Étape 1 — Calculer $W(x)^2$.**
$W(x)^2=\begin{pmatrix}5&0&2x+1&0\\ 0&x+2&0&2x+1\\ 7&0&x+2&0\\ 0&7&0&5\end{pmatrix}$.
**Étape 2 — Exprimer $(W(x)^3)_{AD}$.**
On multiplie la ligne $A$ de $W(x)^2$, $(5\ ;\ 0\ ;\ 2x+1\ ;\ 0)$, par la colonne $D$ de $W(x)$, $(1\ ;\ 0\ ;\ 2\ ;\ 0)$. Ainsi $(W(x)^3)_{AD}=5\times1+(2x+1)\times2=4x+7$.
**Étape 3 — Résoudre l'équation.**
$4x+7=27$ équivaut à $4x=20$, donc $x=5$. La proposition D est la seule correcte : $x=2$ donne $15$, $x=3$ donne $19$ et $x=4$ donne $23$.

> **Conclusion.** La bonne réponse est la proposition D : « $x=5$ ».`,
    r`**Étape 1 — Vérifier la matrice de transition.**
Les coefficients de $Q$ sont compris entre $0$ et $1$, et chaque ligne somme à $1$ : $0{,}5+0{,}5+0=1$, $0{,}2+0{,}5+0{,}3=1$, $0{,}3+0{,}2+0{,}5=1$. La proposition A est vraie.
**Étape 2 — Calculer $Q^2$.**
$Q^2=\begin{pmatrix}0{,}35&0{,}5&0{,}15\\ 0{,}29&0{,}41&0{,}3\\ 0{,}34&0{,}35&0{,}31\end{pmatrix}$. Le coefficient $(1,3)$ vaut bien $0{,}15$ : la proposition B est vraie.
**Étape 3 — Calculer $Q^3$ et vérifier C et D.**
$Q^3=\begin{pmatrix}0{,}32&0{,}455&0{,}225\\ 0{,}317&0{,}41&0{,}273\\ 0{,}333&0{,}407&0{,}26\end{pmatrix}$. Donc $(Q^3)_{12}=0{,}455\ne0{,}5$ : la proposition C est fausse. En revanche $(Q^3)_{31}=0{,}333$ : la proposition D est vraie.

> **Conclusion.** La proposition A (« La matrice $Q$ est la matrice de transition d'un graphe probabiliste à trois sommets. ») est vraie, la proposition B (« $(Q^2)_{13}=0{,}15$. ») est vraie et la proposition D (« La probabilité de passer de l'état $3$ à l'état $1$ en trois étapes vaut $0{,}333$. ») est vraie ; la proposition C (« $(Q^3)_{12}=0{,}5$. ») est fausse.`,
    r`**Étape 1 — Calculer $R^2$.**
$R^2=\begin{pmatrix}0{,}43&0{,}36&0{,}21\\ 0{,}25&0{,}4&0{,}35\\ 0{,}18&0{,}36&0{,}46\end{pmatrix}$.
**Étape 2 — Calculer le coefficient $(R^3)_{AB}$.**
$(R^3)_{AB}$ est le produit de la ligne $A$ de $R^2$, $(0{,}43\ ;\ 0{,}36\ ;\ 0{,}21)$, par la colonne $B$ de $R$, $(0{,}3\ ;\ 0{,}5\ ;\ 0{,}3)$.
**Étape 3 — Calculer et interpréter.**
$(R^3)_{AB}=0{,}43\times0{,}3+0{,}36\times0{,}5+0{,}21\times0{,}3=0{,}129+0{,}18+0{,}063=0{,}372$, proposition A. Le coefficient $0{,}36$ est $(R^2)_{AB}$ (il manque une étape), $0{,}351$ est $(R^3)_{AA}$ et $0{,}4$ est $(R^2)_{BB}$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}372$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $a\in[0;1]$, les coefficients $a$ et $1-a$ sont dans $[0;1]$, et chaque ligne de $P(a)$ somme à $a+(1-a)+0=1$. La matrice $P(a)$ est donc une matrice de transition : la proposition A est vraie.
**Étape 2 — Calculer $P(a)^2$ et vérifier B et C.**
$P(a)^2=\begin{pmatrix}a^2&2a(1-a)&(1-a)^2\\ (1-a)^2&a^2&2a(1-a)\\ 2a(1-a)&(1-a)^2&a^2\end{pmatrix}$. Ainsi $(P(a)^2)_{13}=(1-a)^2$ : la proposition B est vraie. Pour $a=\frac{1}{2}$, $(P(a)^2)_{12}=2\times\frac{1}{2}\times\frac{1}{2}=\frac{1}{2}$ : la proposition C est vraie.
**Étape 3 — Vérifier la proposition D.**
Pour $a=0$, $P(0)=\begin{pmatrix}0&1&0\\ 0&0&1\\ 1&0&0\end{pmatrix}$. Les arcs forment le cycle orienté $1\to2\to3\to1$ : de tout sommet on peut rejoindre tout autre en suivant le cycle, donc le graphe est fortement connexe. La proposition D est fausse.

> **Conclusion.** La proposition A (« Pour tout réel $a\in[0;1]$, $P(a)$ est la matrice de transition d'un graphe probabiliste à trois sommets. ») est vraie, la proposition B (« $(P(a)^2)_{13}=(1-a)^2$. ») est vraie et la proposition C (« Pour $a=\frac{1}{2}$, la probabilité de passer de l'état $1$ à l'état $2$ en deux étapes vaut $\frac{1}{2}$. ») est vraie ; la proposition D (« Pour $a=0$, le graphe n'est pas fortement connexe. ») est fausse.`,
  ],
  "exp-graphes-markov-p10-s0": [
    r`**Étape 1 — Compter de deux façons les couples (sommet, arête incidente).**
Chaque arête possède deux extrémités et contribue donc $2$ au total des degrés. En additionnant le degré de chaque sommet, on compte chaque arête exactement deux fois.

**Étape 2 — Écrire l'égalité.**
On obtient donc $\sum_{v\in S}\deg(v)=2|E|$.

**Étape 3 — Éliminer les distracteurs.**
$|E|$ oublie que chaque arête a deux extrémités, $|E|/2$ divise au lieu de multiplier, et $|S|-1$ est une propriété des arbres, pas une identité générale.

> **Conclusion.** La bonne réponse est la proposition A : « $2|E|$ ».`,
    r`**Étape 1 — Énoncer le lemme des poignées de main.**
Pour tout graphe non orienté, la somme des degrés vaut $\sum_{v}\deg(v)=2|E|$, car chaque arête est comptée deux fois, une fois à chacune de ses extrémités.

**Étape 2 — Calculer.**
Ici $|E|=5$, donc $\sum_{v}\deg(v)=2\times 5=10$.

**Étape 3 — Vérifier sur un exemple.**
Si le graphe est une étoile à $5$ arêtes, le centre est de degré $5$ et les cinq feuilles de degré $1$ : la somme vaut $5+5=10$, ce qui confirme le résultat.

> **Conclusion.** La somme des degrés vaut $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la somme des degrés.**
On a $\sum_{v}\deg(v)=2|E|$, qui est un nombre pair.

**Étape 2 — Isoler les degrés impairs.**
Séparons les sommets de degré pair et ceux de degré impair : la somme des degrés pairs est paire, donc la somme des degrés impairs doit être paire pour que le total le soit. Une somme de nombres impairs est paire si et seulement si le nombre de termes est pair.

**Étape 3 — Conclure.**
Le nombre de sommets de degré impair est donc toujours pair : par exemple, dans $K_4$, les quatre sommets sont de degré $3$ et $4$ est pair.

> **Conclusion.** La réponse est « oui » : le nombre de sommets de degré impair est toujours pair.`,
    r`**Étape 1 — Rappeler le théorème.**
Un arbre à $n$ sommets possède exactement $n-1$ arêtes. On le démontre par récurrence en supprimant une feuille.

**Étape 2 — Vérifier sur des exemples.**
Le chemin $P_3$ a $3$ sommets et $2$ arêtes ; l'étoile à $4$ sommets a $3$ arêtes ; l'arbre à $2$ sommets a $1$ arête.

**Étape 3 — Éliminer les distracteurs.**
$n$ est la valeur pour un graphe connexe contenant un cycle, $n+1$ et $2n-1$ ne correspondent à aucun cas général d'arbre.

> **Conclusion.** La bonne réponse est la proposition B : « $n-1$ ».`,
    r`**Étape 1 — Compter les paires de sommets.**
Dans $K_6$, tous les sommets sont reliés deux à deux. Chaque arête correspond à une paire de sommets distincts parmi $6$.

**Étape 2 — Calculer.**
Le nombre d'arêtes est donc $\binom{6}{2}=\frac{6\times 5}{2}=15$.

**Étape 3 — Vérifier par les degrés.**
Chaque sommet est de degré $5$, donc la somme des degrés vaut $6\times 5=30$, et $|E|=30/2=15$. Les deux méthodes concordent.

> **Conclusion.** Le graphe complet $K_6$ possède $\boxed{15}$ arêtes.`,
    r`**Étape 1 — Utiliser le lemme des poignées de main.**
On sait que $\sum_v\deg(v)=2|E|$ est un nombre pair.

**Étape 2 — Raisonner sur la parité.**
La somme des degrés pairs est paire. Pour que la somme totale soit paire, il faut que la somme des degrés impairs soit paire elle aussi. Or une somme d'entiers impairs est paire exactement quand le nombre de termes est pair.

**Étape 3 — Éliminer les distracteurs.**
Le nombre de sommets de degré impair peut valoir $0$ (tous les degrés sont pairs), il n'est pas lié au nombre d'arêtes et n'est pas forcément multiple de $3$.

> **Conclusion.** La bonne réponse est la proposition C : « Il est toujours pair. ».`,
    r`**Étape 1 — Écrire la somme des degrés.**
Notons $d$ le degré commun des $6$ sommets. La somme des degrés vaut $\sum_v\deg(v)=6d$.

**Étape 2 — Égaler à $2|E|$.**
Le graphe a $|E|=9$ arêtes, donc $6d=2\times 9=18$.

**Étape 3 — Résoudre et vérifier.**
On obtient $d=\frac{18}{6}=3$. On peut vérifier que la somme des degrés vaut alors $6\times 3=18=2\times 9$, ce qui est cohérent. Par ailleurs un graphe $3$-régulier à $6$ sommets existe bien, par exemple le graphe biparti complet $K_{3,3}$ : chacun de ses sommets est relié aux $3$ sommets de l'autre partie et il possède $\frac{6\times 3}{2}=9$ arêtes.

> **Conclusion.** Le degré commun des sommets est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la caractérisation des arbres.**
Un graphe non orienté à $n\ge 1$ sommets est un arbre si et seulement s'il est connexe et possède $n-1$ arêtes.

**Étape 2 — Appliquer au graphe de l'énoncé.**
Ici $n=5$ et le graphe est connexe avec $5-1=4$ arêtes. Par la réciproque du théorème, il est sans cycle : c'est un arbre.

**Étape 3 — Justifier la réciproque.**
Si un graphe connexe à $n$ sommets et $n-1$ arêtes contenait un cycle, on pourrait retirer une arête de ce cycle en restant connexe, donc obtenir un graphe connexe à $n-2$ arêtes, impossible car tout graphe connexe a au moins $n-1$ arêtes.

> **Conclusion.** La réponse est « oui » : un graphe connexe à $5$ sommets et $4$ arêtes est un arbre.`,
    r`**Étape 1 — Examiner A et B.**
A : le chemin $P_5$ est connexe et possède $5-1=4$ arêtes, sans cycle : c'est un arbre. B : le cycle $C_4$ est connexe mais possède un cycle, ce n'est donc pas un arbre.

**Étape 2 — Examiner C et D.**
C : l'étoile $K_{1,4}$ a un centre relié à quatre feuilles, elle est connexe sans cycle : c'est un arbre. D : $K_3$ est un cycle de longueur $3$, donc pas un arbre.

**Étape 3 — Conclure.**
Les seuls arbres sont le chemin $P_5$ et l'étoile $K_{1,4}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le chemin $P_5$ à $5$ sommets » et la proposition C : « l'étoile $K_{1,4}$ à $5$ sommets ».`,
    r`**Étape 1 — Appliquer le théorème des arbres.**
Un arbre à $n$ sommets possède exactement $n-1$ arêtes, résultat démontré par récurrence en retirant une feuille.

**Étape 2 — Calculer pour $n=12$.**
On obtient $|E|=12-1=11$.

**Étape 3 — Vérifier.**
Par exemple, un chemin $P_{12}$ a $11$ arêtes ; une étoile à $12$ sommets a $1$ centre de degré $11$ et $11$ feuilles, soit $11$ arêtes également.

> **Conclusion.** L'arbre possède $\boxed{11}$ arêtes.`,
    r`**Étape 1 — Utiliser l'arbre couvrant.**
Tout graphe connexe à $n$ sommets contient un arbre couvrant : on retire des arêtes des cycles sans détruire la connexité jusqu'à obtenir un arbre sur les $n$ sommets.

**Étape 2 — Compter les arêtes.**
Cet arbre couvrant possède $n-1$ arêtes, donc le graphe de départ en possède au moins $n-1$.

**Étape 3 — Appliquer et éliminer.**
Pour $n=8$, le minimum est $7$, atteint par l'arbre $P_8$ ou l'étoile $K_{1,7}$. La valeur $6$ est trop petite, $8$ suppose un cycle et $28$ est le nombre d'arêtes de $K_8$.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Écrire le nombre d'arêtes de $K_n$.**
Le graphe complet $K_n$ possède une arête par paire de sommets, soit $\frac{n(n-1)}{2}$ arêtes.

**Étape 2 — Résoudre l'équation.**
On cherche $n\ge 2$ tel que $\frac{n(n-1)}{2}=28$, c'est-à-dire $n(n-1)=56$.

**Étape 3 — Trouver la solution.**
On a $8\times 7=56$, donc $n=8$. L'équation $n^2-n-56=0$ a pour solutions $8$ et $-7$ ; seule $8$ est un nombre de sommets acceptable.

> **Conclusion.** Le graphe complet a $\boxed{8}$ sommets.`,
    r`**Étape 1 — Vérifier A et B.**
A : soit $T$ un arbre à $n\ge 2$ sommets. En prenant une chaîne la plus longue, ses deux extrémités n'ont qu'un seul voisin sur la chaîne, donc sont des feuilles : il y a au moins deux feuilles. B est donc vraie aussi, de façon immédiate.

**Étape 2 — Vérifier C.**
C : si l'on retirait une arête $uv$ d'un arbre sans le déconnecter, il existerait un autre chemin de $u$ à $v$, qui formerait avec $uv$ un cycle, contradiction. Donc C est vraie.

**Étape 3 — Réfuter D.**
D : un arbre est acyclique par définition, il ne peut contenir aucun cycle, en particulier pas de cycle de longueur $3$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout arbre ayant au moins $2$ sommets possède au moins deux feuilles. », la proposition B : « Tout arbre ayant au moins $2$ sommets possède au moins un sommet de degré $1$. » et la proposition C : « Retirer une arête d'un arbre le rend non connexe. ».`,
    r`**Étape 1 — Compter par les sommets.**
Dans $K_n$, chaque sommet est relié à chacun des $n-1$ autres, donc il y a $n(n-1)$ couples ordonnés de sommets distincts.

**Étape 2 — Diviser par deux.**
Chaque arête correspond à deux couples ordonnés, $(u,v)$ et $(v,u)$. Le nombre d'arêtes est donc $\frac{n(n-1)}{2}$.

**Étape 3 — Vérifier.**
Pour $n=4$, on obtient $\frac{4\times 3}{2}=6$ arêtes, ce qui est bien le nombre d'arêtes de $K_4$. L'expression est $n*(n-1)/2$.

> **Conclusion.** Le nombre d'arêtes de $K_n$ est $\boxed{n*(n-1)/2}$.`,
    r`**Étape 1 — Modéliser par un graphe.**
Chaque personne est un sommet et chaque poignée de main est une arête entre deux sommets. Chaque sommet est de degré $3$ et il y a $12$ sommets.

**Étape 2 — Appliquer le lemme des poignées de main.**
La somme des degrés vaut $12\times 3=36$. Comme elle est égale à $2|E|$, on a $|E|=\frac{36}{2}=18$.

**Étape 3 — Vérifier.**
Chaque poignée de main est comptée deux fois dans $12\times 3$, une fois par chacune des deux personnes. Le nombre de poignées de main est donc bien $18$.

> **Conclusion.** Le nombre total de poignées de main est $\boxed{18}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Tous les sommets ont degré $3$ et il y a $|E|=12$ arêtes. Si $n$ est le nombre de sommets, la somme des degrés vaut $3n$.

**Étape 2 — Écrire l'équation.**
Par le lemme des poignées de main, $3n=2|E|=2\times 12=24$.

**Étape 3 — Résoudre et vérifier.**
Donc $n=\frac{24}{3}=8$. Le graphe du cube, à $8$ sommets et $12$ arêtes, est bien $3$-régulier et confirme que la configuration existe.

> **Conclusion.** Le graphe possède $\boxed{8}$ sommets.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : pour $n=1$, l'arbre n'a aucune arête, or $1-1=0$ : le cas de base est vrai. B : si $v$ est une feuille, retirer $v$ et son arête laisse un graphe connexe (aucun chemin entre deux autres sommets ne passe par $v$) et acyclique, donc un arbre à $n-1$ sommets. C : un arbre à $n\ge 2$ sommets a au moins une feuille, sinon en partant d'un sommet on pourrait construire un chemin infini sans se bloquer, donc un cycle, contradiction.

**Étape 2 — Réfuter D.**
D : c'est faux. Un graphe connexe à $n$ sommets et $n$ arêtes contient un cycle ; par exemple $C_3$ est connexe à $3$ sommets et $3$ arêtes mais n'est pas un arbre. La caractérisation correcte est « connexe et $n-1$ arêtes ».

**Étape 3 — Conclure.**
Seules A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le cas de base est $n=1$ : un arbre à un sommet n'a aucune arête. », la proposition B : « Supprimer une feuille et son unique arête d'un arbre à $n$ sommets laisse un arbre à $n-1$ sommets. » et la proposition C : « Un arbre à $n\ge 2$ sommets possède au moins une feuille. ».`,
    r`**Étape 1 — Compter les sommets déjà connus.**
L'arbre possède $12$ sommets : $4$ de degré $3$, $2$ de degré $2$, soit $6$ sommets. Les autres sont des feuilles, de degré $1$ ; notons $f$ leur nombre. On a donc $f=12-6=6$.

**Étape 2 — Vérifier avec la somme des degrés.**
La somme des degrés vaut $4\times 3+2\times 2+f\times 1=12+4+f$. Comme l'arbre a $12-1=11$ arêtes, cette somme doit valoir $2\times 11=22$, d'où $f=22-16=6$.

**Étape 3 — Conclure.**
Les deux raisonnements donnent $f=6$, ce qui est cohérent.

> **Conclusion.** L'arbre possède $\boxed{6}$ feuilles.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Tous les sommets ont degré $4$, et le graphe possède $|E|=20$ arêtes. Si $n$ est le nombre de sommets, la somme des degrés est $4n$.

**Étape 2 — Écrire l'équation.**
Le lemme des poignées de main donne $4n=2|E|=2\times 20=40$.

**Étape 3 — Résoudre.**
On obtient $n=\frac{40}{4}=10$. Un tel graphe existe, par exemple le graphe biparti complet $K_{5,5}$ est $5$-régulier, et le graphe $4$-régulier à $10$ sommets a bien $20$ arêtes.

> **Conclusion.** Le graphe possède $\boxed{10}$ sommets.`,
    r`**Étape 1 — Utiliser le théorème des arbres.**
Un arbre à $n$ sommets possède exactement $n-1$ arêtes. Pour $n=15$, l'arbre $T$ possède donc $14$ arêtes.

**Étape 2 — Appliquer le lemme des poignées de main.**
La somme des degrés vaut $2|E|=2\times 14=28$.

**Étape 3 — Éliminer les distracteurs.**
$14$ est le nombre d'arêtes et non la somme des degrés ; $15$ et $30$ sont des valeurs sans rapport. La bonne valeur est bien le double de $14$.

> **Conclusion.** La bonne réponse est la proposition C : « $28$ ».`,
  ],
  "exp-graphes-markov-p10-s1": [
    r`**Étape 1 — Montrer la minoration.**
Dans $K_n$, tous les sommets sont deux à deux adjacents. Deux sommets adjacents ne pouvant recevoir la même couleur, les $n$ sommets doivent recevoir $n$ couleurs distinctes. Donc $\chi(K_n)\ge n$.

**Étape 2 — Montrer que $n$ couleurs suffisent.**
En donnant à chaque sommet une couleur différente, deux sommets adjacents ont bien des couleurs différentes : $\chi(K_n)\le n$.

**Étape 3 — Éliminer les distracteurs.**
$2$ ne convient que pour $n\le 2$, $n-1$ est insuffisant pour $n\ge 2$ et $n+1$ dépasse le besoin.

> **Conclusion.** La bonne réponse est la proposition C : « $n$ ».`,
    r`**Étape 1 — Montrer que $2$ couleurs ne suffisent pas.**
Dans un cycle $C_5$, si l'on colorie les sommets alternativement avec deux couleurs, le cinquième sommet est adjacent au quatrième et au premier, qui ont déjà les deux couleurs. Il faudrait donc une troisième couleur : $\chi(C_5)\ge 3$.

**Étape 2 — Montrer que $3$ couleurs suffisent.**
On colorie les sommets $1,2,3,4,5$ avec les couleurs $A,B,A,B,C$ : les sommets adjacents ont des couleurs différentes, y compris la paire $5$-$1$ (couleurs $C$ et $A$).

**Étape 3 — Conclure.**
Ainsi $\chi(C_5)=3$.

> **Conclusion.** Il faut au minimum $\boxed{3}$ couleurs pour colorier le cycle $C_5$.`,
    r`**Étape 1 — Relire la définition d'un graphe biparti.**
Un graphe $G$ est biparti s'il existe une partition de ses sommets en deux ensembles $A$ et $B$ telle que toute arête relie un sommet de $A$ à un sommet de $B$.

**Étape 2 — En déduire une coloration.**
En coloriant tous les sommets de $A$ avec la couleur $1$ et tous ceux de $B$ avec la couleur $2$, chaque arête a des extrémités de couleurs différentes. La coloration est donc propre.

**Étape 3 — Conclure.**
Un graphe biparti est bien $2$-colorable : la réponse est oui.

> **Conclusion.** La réponse est « oui » : tout graphe biparti peut être colorié avec $2$ couleurs.`,
    r`**Étape 1 — Montrer que $2$ couleurs suffisent.**
Le chemin $P_6$ a pour sommets $v_1,\ldots,v_6$ avec les arêtes $v_iv_{i+1}$. On colorie les sommets alternativement : $v_1,v_3,v_5$ en couleur $1$ et $v_2,v_4,v_6$ en couleur $2$. Chaque arête relie deux couleurs différentes.

**Étape 2 — Montrer que $1$ couleur ne suffit pas.**
Le chemin $P_6$ possède des arêtes, par exemple $v_1v_2$ : deux sommets adjacents ne peuvent pas recevoir une seule et même couleur.

**Étape 3 — Conclure et éliminer.**
$\chi(P_6)=2$ ; les valeurs $3$ et $6$ sont trop grandes, $1$ est insuffisante.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Montrer que $2$ couleurs suffisent.**
Le cycle $C_8$ a $8$ sommets, un nombre pair. On colorie les sommets alternativement avec deux couleurs : le huitième sommet reçoit une couleur différente de la première, et il est bien adjacent à des sommets de l'autre couleur.

**Étape 2 — Montrer que $1$ couleur ne suffit pas.**
Le cycle possède des arêtes, donc deux couleurs au moins sont nécessaires.

**Étape 3 — Conclure.**
On a $\chi(C_8)=2$, résultat général pour un cycle pair : $\chi(C_n)=2$ si $n$ est pair.

> **Conclusion.** Il faut au minimum $\boxed{2}$ couleurs pour colorier le cycle $C_8$.`,
    r`**Étape 1 — Montrer la minoration.**
Dans $K_4$, les $4$ sommets sont deux à deux adjacents : ils forment une clique de taille $4$. Deux sommets adjacents ne pouvant partager une couleur, il faut au moins $4$ couleurs : $\chi(K_4)\ge 4$.

**Étape 2 — Montrer que $4$ couleurs suffisent.**
En attribuant une couleur différente à chacun des $4$ sommets, toute paire de sommets adjacents a des couleurs distinctes.

**Étape 3 — Conclure.**
Ainsi $\chi(K_4)=4$, conformément à $\chi(K_n)=n$.

> **Conclusion.** Il faut au minimum $\boxed{4}$ couleurs pour colorier $K_4$.`,
    r`**Étape 1 — Montrer que $2$ couleurs ne suffisent pas.**
Le cycle $C_7$ est impair. Si on le coloriait avec deux couleurs, la couleur devrait changer à chaque arête, donc après $7$ changements on reviendrait au sommet de départ avec la couleur opposée, contradiction. Ainsi $\chi(C_7)\ge 3$.

**Étape 2 — Montrer que $3$ couleurs suffisent.**
On colorie les sommets $1,2,3,4,5,6,7$ avec les couleurs $A,B,A,B,A,B,C$ : les sommets adjacents diffèrent, et la paire $7$-$1$ a bien deux couleurs différentes ($C$ et $A$).

**Étape 3 — Conclure.**
Donc $\chi(C_7)=3$ : c'est la règle $\chi(C_n)=3$ pour $n$ impair.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Construire une partition.**
Numérotons les sommets du cycle $C_6$ par $1,2,3,4,5,6$ dans l'ordre. Posons $A=\{1,3,5\}$ et $B=\{2,4,6\}$. Les arêtes sont les paires $\{i,i+1\}$ et $\{6,1\}$ : chacune relie un sommet impair à un sommet pair.

**Étape 2 — Reconnaître la définition.**
Il existe donc une partition des sommets en deux ensembles tels que toute arête aille de l'un à l'autre : le graphe est biparti.

**Étape 3 — Conclure.**
De façon équivalente, $C_6$ n'a aucun cycle impair (son seul cycle est de longueur $6$).

> **Conclusion.** La réponse est « oui » : le cycle $C_6$ est biparti.`,
    r`**Étape 1 — Appliquer la caractérisation.**
Un graphe est biparti si et seulement s'il ne contient aucun cycle de longueur impaire. Un graphe est $2$-colorable si et seulement s'il est biparti.

**Étape 2 — Examiner chaque graphe.**
A : le chemin $P_4$ n'a aucun cycle, il est biparti. B : $C_5$ est un cycle de longueur $5$, impaire : il n'est pas biparti. C : $C_6$ est un cycle de longueur $6$, paire : il est biparti. D : $K_3$ est un cycle de longueur $3$, impaire : il n'est pas biparti.

**Étape 3 — Conclure.**
Seuls $P_4$ et $C_6$ sont bipartis.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le chemin $P_4$ » et la proposition C : « le cycle $C_6$ ».`,
    r`**Étape 1 — Représenter le chemin.**
Le chemin $P_5$ a pour sommets $1-2-3-4-5$. Deux sommets sont adjacents s'ils sont consécutifs dans cette liste.

**Étape 2 — Construire un ensemble indépendant de taille $3$.**
Prenons $\{1,3,5\}$ : ces trois sommets sont deux à deux non adjacents. Donc $\alpha(P_5)\ge 3$.

**Étape 3 — Montrer qu'on ne peut pas dépasser $3$.**
Le chemin se recouvre par les deux arêtes $\{1,2\}$ et $\{3,4\}$ plus le sommet $5$ : dans un ensemble indépendant, on prend au plus un sommet dans chaque arête et au plus un sommet isolé, donc au plus $3$. Ainsi $\alpha(P_5)=3$.

> **Conclusion.** La taille maximale d'un ensemble indépendant de $P_5$ est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la borne gloutonne.**
Pour tout graphe $G$ de degré maximal $\Delta$, on range les sommets dans un ordre quelconque et on colorie chacun avec la plus petite couleur non utilisée par ses voisins déjà coloriés.

**Étape 2 — Justifier la borne.**
À chaque étape, le sommet courant a au plus $\Delta$ voisins déjà coloriés, donc au plus $\Delta$ couleurs sont interdites. Avec $\Delta+1$ couleurs disponibles, il en reste toujours au moins une : $\chi(G)\le \Delta+1$.

**Étape 3 — Appliquer.**
Pour $\Delta=4$, la borne donne $\chi(G)\le 5$.

> **Conclusion.** La borne gloutonne donne $\chi(G)\le\boxed{5}$.`,
    r`**Étape 1 — Calculer $\Delta$ et $\chi$ pour chaque graphe.**
Pour l'étoile $K_{1,4}$ : $\Delta=4$ et $\chi=2$, donc $\chi\ne\Delta+1$. Pour $C_6$ : $\Delta=2$ et $\chi=2$. Pour $P_4$ : $\Delta=2$ et $\chi=2$.

**Étape 2 — Examiner $C_5$.**
Pour le cycle $C_5$, chaque sommet a degré $2$, donc $\Delta=2$. On a vu que $\chi(C_5)=3$ : le cycle impair ne peut pas être colorié avec deux couleurs.

**Étape 3 — Conclure.**
Ainsi $\chi(C_5)=3=2+1=\Delta(C_5)+1$ : c'est le graphe demandé.

> **Conclusion.** La bonne réponse est la proposition D : « le cycle $C_5$ ».`,
    r`**Étape 1 — Rappeler la minoration.**
Les classes d'une coloration à $k$ couleurs sont des ensembles indépendants de taille au plus $\alpha(G)$. Les $n$ sommets sont donc répartis en $k$ paquets de taille au plus $\alpha(G)$, d'où $n\le k\,\alpha(G)$ et $\chi(G)\ge \frac{n}{\alpha(G)}$.

**Étape 2 — Calculer.**
Ici $\frac{n}{\alpha(G)}=\frac{10}{4}=2{,}5$.

**Étape 3 — Prendre la borne entière.**
Comme $\chi(G)$ est un entier supérieur ou égal à $2{,}5$, on a $\chi(G)\ge 3$.

> **Conclusion.** La minoration entière donne $\chi(G)\ge\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $C_8$ est un cycle de longueur paire, donc $\chi(C_8)=2$ : A est vraie. B : $C_5$ est un cycle impair, donc $\chi(C_5)=3\ne 2$ : B est fausse.

**Étape 2 — Vérifier C et D.**
C : $K_4$ est un graphe complet à $4$ sommets, donc $\chi(K_4)=4$ : C est vraie. D : un triangle $K_3$ est une clique de taille $3$, il faut $3$ couleurs pour ses sommets deux à deux adjacents : D est fausse.

**Étape 3 — Conclure.**
Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\chi(C_8)=2$ » et la proposition C : « $\chi(K_4)=4$ ».`,
    r`**Étape 1 — Montrer que $4$ couleurs sont nécessaires.**
Le cycle $C_5$ est impair : ses $5$ sommets nécessitent déjà $3$ couleurs. Le sommet central est adjacent à chacun des $5$ sommets du cycle. Il ne peut donc recevoir aucune des couleurs utilisées sur le cycle, en particulier les $3$ couleurs nécessaires au cycle. Il faut une quatrième couleur : $\chi(W)\ge 4$.

**Étape 2 — Montrer que $4$ couleurs suffisent.**
On colorie le cycle avec $3$ couleurs comme $A,B,A,B,C$, puis le sommet central avec la couleur $D$. Toutes les arêtes ont des extrémités de couleurs différentes.

**Étape 3 — Conclure.**
Ainsi $\chi(W)=4$.

> **Conclusion.** Le nombre chromatique de la roue est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la minoration.**
Les $n$ sommets se répartissent en $\chi(G)$ classes indépendantes de taille au plus $\alpha(G)$, donc $\chi(G)\ge \frac{n}{\alpha(G)}$.

**Étape 2 — Calculer et éliminer les distracteurs.**
Ici $\frac{9}{3}=3$, donc $\chi(G)\ge 3$. La valeur $2$ est inférieure à cette borne, $4$ est une majoration possible mais pas la minoration obtenue, et $9$ correspond à $K_9$.

**Étape 3 — Conclure.**
La minoration entière est $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Colorier le triangle.**
Le triangle $K_3$ est une clique de taille $3$ : ses trois sommets ont des couleurs deux à deux différentes, disons $A,B,C$. Notons $s$ le sommet commun aux deux graphes complets.

**Étape 2 — Colorier le $K_4$.**
Le graphe complet $K_4$ contient $s$ et trois autres sommets tous reliés entre eux et à $s$. Ces quatre sommets forment une clique de taille $4$ : il faut $4$ couleurs distinctes, $\chi(G)\ge 4$.

**Étape 3 — Montrer que $4$ couleurs suffisent.**
On colorie le $K_4$ avec $4$ couleurs, $s$ recevant par exemple $A$. Les deux autres sommets du triangle, reliés à $s$ et entre eux, peuvent recevoir deux des autres couleurs, par exemple $B$ et $C$. Aucune arête ne relie le triangle au reste du $K_4$, donc la coloration est propre. Ainsi $\chi(G)=4$.

> **Conclusion.** Le nombre chromatique est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A.**
Si $G$ est biparti, toute chaîne fermée a une longueur paire, donc il n'y a aucun cycle impair. Réciproquement, s'il n'y a pas de cycle impair, on colorie chaque sommet par la parité de la longueur d'une chaîne depuis une racine : cette parité est bien définie et deux sommets adjacents reçoivent des couleurs différentes. A est vraie.

**Étape 2 — Vérifier B et C.**
B : un arbre est sans cycle, donc sans cycle impair : il est biparti. C : un graphe biparti se colorie avec deux couleurs, donc $\chi(G)\le 2$. B et C sont vraies.

**Étape 3 — Réfuter D.**
D : un triangle est un cycle de longueur $3$, impair ; un graphe biparti n'en contient pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un graphe est biparti si et seulement s'il ne contient aucun cycle de longueur impaire. », la proposition B : « Tout arbre est biparti. » et la proposition C : « Si $G$ est biparti, alors $\chi(G)\le 2$. ».`,
    r`**Étape 1 — Modéliser le problème.**
Les $16$ cases sont les sommets d'un graphe, deux cases étant adjacentes lorsqu'elles ont un côté ou un sommet commun. Colorier proprement revient à trouver le nombre chromatique de ce graphe.

**Étape 2 — Montrer qu'il faut au moins $4$ couleurs.**
Considérons un bloc de $2\times 2$ cases : chaque case touche les trois autres par un côté ou un sommet. Ces quatre cases forment donc un graphe complet $K_4$, qui exige $4$ couleurs : $\chi\ge 4$.

**Étape 3 — Montrer que $4$ couleurs suffisent.**
Numérotons les lignes et colonnes de $1$ à $4$ et colorions la case $(i,j)$ par le couple de parités $(i\bmod 2,\,j\bmod 2)$, ce qui donne $4$ couleurs. Deux cases adjacentes par un côté ou un sommet ont des lignes ou des colonnes qui diffèrent d'au plus $1$, et pas les deux de parité égale simultanément : leurs couleurs diffèrent. Ainsi $\chi=4$.

> **Conclusion.** Il faut au minimum $\boxed{4}$ couleurs.`,
    r`**Étape 1 — Rappeler la minoration.**
Si $\chi(G)=k$, les $n$ sommets sont répartis en $k$ ensembles indépendants de taille au plus $\alpha(G)$, donc $n\le k\,\alpha(G)$, soit $\chi(G)\ge \frac{n}{\alpha(G)}$.

**Étape 2 — Calculer.**
Ici $n=7$ et $\alpha(G)=2$, donc $\frac{n}{\alpha(G)}=\frac{7}{2}=3{,}5$.

**Étape 3 — Prendre la borne entière.**
Comme $\chi(G)$ est entier et vérifie $\chi(G)\ge 3{,}5$, on obtient $\chi(G)\ge 4$.

> **Conclusion.** La minoration impose $\chi(G)\ge\boxed{4}$.`,
  ],
  "exp-graphes-markov-p10-s2": [
    r`**Étape 1 — Identifier les coefficients de $M$.**
Dans $K_n$, deux sommets distincts sont reliés par une arête, et un sommet n'est pas relié à lui-même. Donc $m_{ij}=1$ si $i\ne j$ et $m_{ii}=0$.

**Étape 2 — Traduire avec $J$ et $I_n$.**
La matrice $J$ a tous ses coefficients égaux à $1$, y compris sur la diagonale. Pour annuler les coefficients diagonaux, on retire $I_n$ : $M=J-I_n$.

**Étape 3 — Éliminer les distracteurs.**
$J+I_n$ aurait des $2$ sur la diagonale, $I_n$ ne représente aucune arête et $J$ ferait apparaître des boucles.

> **Conclusion.** La bonne réponse est la proposition B : « $J-I_n$ ».`,
    r`**Étape 1 — Compter les choix à chaque pas.**
Dans $K_5$, chaque sommet est relié aux $4$ autres sommets. Un chemin de longueur $2$ partant d'un sommet fixé se choisit en deux étapes : un premier pas vers l'un des $4$ autres sommets, puis un second pas vers l'un des $4$ voisins de ce sommet.

**Étape 2 — Calculer.**
Le nombre de chemins est donc $4\times 4=4^2=16$. On retrouve la formule générale $(n-1)^k$ avec $n=5$ et $k=2$.

**Étape 3 — Vérifier avec la matrice.**
La matrice $M$ de $K_5$ vérifie $M^2=I_5+3J$ : chaque ligne de $M^2$ a un coefficient diagonal égal à $4$ et des coefficients non diagonaux égaux à $3$. La somme de chaque ligne vaut donc $4+4\times 3=16$, ce qui confirme le total de $4^2=16$ chemins.

> **Conclusion.** Il existe $\boxed{16}$ chemins de longueur $2$ partant d'un sommet fixé de $K_5$.`,
    r`**Étape 1 — Écrire les coefficients de $M$.**
Deux sommets distincts sont reliés dans les deux sens : pour $i\ne j$, $m_{ij}=1$ et $m_{ji}=1$. Sur la diagonale, $m_{ii}=0$.

**Étape 2 — Comparer avec la transposée.**
La transposée $M^{\mathsf{T}}$ a pour coefficient en position $(i,j)$ le coefficient $m_{ji}$. Comme $m_{ji}=m_{ij}$ pour tous $i,j$, on a $M^{\mathsf{T}}=M$.

**Étape 3 — Conclure.**
La matrice d'adjacence de $K_n$ est symétrique pour tout $n$, car le graphe n'est pas orienté.

> **Conclusion.** La réponse est « oui » : la matrice $M$ du graphe complet $K_n$ est symétrique.`,
    r`**Étape 1 — Calculer le coefficient $(i,j)$ de $J^2$.**
Le coefficient $(i,j)$ de $J^2$ est la somme sur $k=1,\ldots,n$ de $J_{ik}J_{kj}$. Or $J_{ik}=1$ et $J_{kj}=1$ pour tout $k$, donc cette somme vaut $n$.

**Étape 2 — Identifier la matrice obtenue.**
Tous les coefficients de $J^2$ valent $n$, donc $J^2=nJ$. Plus généralement $J^j=n^{j-1}J$ pour $j\ge 1$.

**Étape 3 — Éliminer les distracteurs.**
$J$ correspondrait à $J^2=J$ (faux car $n\ge 2$), $n^2J$ compte un facteur $n$ en trop, $I_n$ n'a pas la bonne forme.

> **Conclusion.** La bonne réponse est la proposition C : « $nJ$ ».`,
    r`**Étape 1 — Construire les chemins fermés de longueur $2$.**
Un chemin fermé de longueur $2$ partant de $i$ est de la forme $i\to k\to i$. Le sommet intermédiaire $k$ doit être un voisin de $i$ dans $K_n$.

**Étape 2 — Compter les choix.**
Dans $K_n$, le sommet $i$ possède exactement $n-1$ voisins, donc il y a $n-1$ choix pour $k$. Le nombre de chemins fermés de longueur $2$ partant de $i$ est bien $n-1$.

**Étape 3 — Vérifier par la formule.**
Pour $k=2$, $\frac{(n-1)^2+(n-1)(-1)^2}{n}=\frac{(n-1)(n-1+1)}{n}=n-1$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : il y a $n-1$ chemins fermés de longueur $2$ partant d'un sommet fixé de $K_n$.`,
    r`**Étape 1 — Décrire les chemins de longueur $2$.**
Un chemin de longueur $2$ de $i$ à $j$ est de la forme $i\to k\to j$. Il est entièrement déterminé par le sommet intermédiaire $k$.

**Étape 2 — Imposer $k\ne i$ et $k\ne j$.**
Dans $K_6$, le sommet $k$ doit être adjacent à $i$ et à $j$ : on ne peut pas prendre $k=i$ (pas de boucle) ni $k=j$ (pas de boucle). Il reste donc $6-2=4$ choix.

**Étape 3 — Vérifier avec la formule.**
Pour $k=2$, $\frac{(n-1)^2-(-1)^2}{n}=\frac{(n-1)^2-1}{n}=n-2$. Pour $n=6$, on obtient bien $4$.

> **Conclusion.** Il existe $\boxed{4}$ chemins de longueur $2$ reliant deux sommets distincts fixés de $K_6$.`,
    r`**Étape 1 — Développer par la formule du binôme.**
Comme $M=J-I_n$ et que $J$ commute avec $I_n$, on peut développer :
$$M^k=\sum_{j=0}^{k}\binom{k}{j}J^j(-1)^{k-j}I_n.$$

**Étape 2 — Utiliser $J^j=n^{j-1}J$ pour $j\ge 1$.**
Le terme $j=0$ vaut $(-1)^kI_n$. Pour $j\ge 1$, $J^j=n^{j-1}J$, et la somme des termes en $J$ vaut
$$\frac{1}{n}\sum_{j=1}^{k}\binom{k}{j}n^j(-1)^{k-j}=\frac{(n-1)^k-(-1)^k}{n}.$$

**Étape 3 — Éliminer les distracteurs.**
A remplace $(-1)^k$ par $1$ dans le numérateur, B et C modifient la base ou le signe. Seule D redonne la formule exacte, vérifiée pour $k=1$ : $-I_n+\frac{n}{n}J=J-I_n$.

> **Conclusion.** La bonne réponse est la proposition D : « $(-1)^k I_n + \dfrac{(n-1)^k - (-1)^k}{n}J$ ».`,
    r`**Étape 1 — Utiliser la formule des chemins fermés.**
Le nombre de chemins fermés de longueur $k$ partant d'un sommet fixé de $K_n$ est $\frac{(n-1)^k+(n-1)(-1)^k}{n}$.

**Étape 2 — Calculer pour $n=4$ et $k=3$.**
On obtient $\frac{3^3+3\times(-1)^3}{4}=\frac{27-3}{4}=6$.

**Étape 3 — Vérifier directement.**
Un chemin fermé de longueur $3$ partant de $1$ est de la forme $1\to a\to b\to 1$ avec $a,b$ distincts de $1$ et $a\ne b$ : il y a $3$ choix pour $a$ puis $2$ choix pour $b$, soit $6$ chemins. Le résultat est confirmé.

> **Conclusion.** Il existe $\boxed{6}$ chemins fermés de longueur $3$ partant d'un sommet de $K_4$.`,
    r`**Étape 1 — Vérifier A et B.**
A : le coefficient de $J^2$ est la somme de $n$ termes égaux à $1$, donc $J^2=nJ$ : A est vraie. B : $J^3=J^2J=nJ^2=n\times nJ=n^2J$ : B est vraie.

**Étape 2 — Vérifier C et D.**
C : $JI_n=J=I_nJ$, donc $J$ commute avec $I_n$ : C est vraie. D : $J-I_n=I_n$ équivaudrait à $J=2I_n$, ce qui est faux dès que $n\ge 2$ car $J$ n'a aucun coefficient nul sur la diagonale.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $J^2=nJ$ », la proposition B : « $J^3=n^2J$ » et la proposition C : « $J$ commute avec $I_n$ ».`,
    r`**Étape 1 — Compter les chemins de longueur $2$.**
Un chemin de $i$ à $j$ ($j\ne i$) en deux pas passe par un intermédiaire $k$ distinct de $i$ et de $j$. Dans $K_6$, il y a $6-2=4$ choix, donc $4$ chemins favorables.

**Étape 2 — Compter tous les chemins de longueur $2$.**
Partant de $i$, chaque pas a $5$ issue possible puisque $K_6$ est $5$-régulier. Le nombre total de chemins de longueur $2$ partant de $i$ est $5^2=25$.

**Étape 3 — Calculer la probabilité.**
La probabilité vaut $\frac{4}{25}=0{,}16$. On retrouve la formule $\frac{n-2}{(n-1)^2}$ pour $n=6$.

> **Conclusion.** La probabilité est $\boxed{0{,}16}$.`,
    r`**Étape 1 — Utiliser la formule des chemins entre deux sommets distincts.**
Le nombre de chemins de longueur $k$ de $i$ à $j$ dans $K_n$, avec $i\ne j$, vaut $\frac{(n-1)^k-(-1)^k}{n}$.

**Étape 2 — Calculer pour $n=4$ et $k=3$.**
On obtient $\frac{3^3-(-1)^3}{4}=\frac{27+1}{4}=7$.

**Étape 3 — Vérifier.**
Le total des chemins de longueur $3$ partant de $i$ est $3^3=27$. On peut retrouver $7$ en comptant les chemins qui arrivent en $j$ : $i\to a\to b\to j$ avec $a\ne i$, $b\ne j$. Le calcul via la formule est direct et cohérent avec les $6$ chemins fermés.

> **Conclusion.** Il existe $\boxed{7}$ chemins de longueur $3$ reliant $i$ à $j$ dans $K_4$.`,
    r`**Étape 1 — Partir de $M^k$.**
On sait que $M^k=(-1)^kI_n+\frac{(n-1)^k-(-1)^k}{n}J$. Les coefficients diagonaux de $M^k$ sont les nombres de chemins fermés cherchés.

**Étape 2 — Calculer un coefficient diagonal.**
Pour $i$ fixé, $(M^k)_{ii}=(-1)^k+\frac{(n-1)^k-(-1)^k}{n}=\frac{n(-1)^k+(n-1)^k-(-1)^k}{n}=\frac{(n-1)^k+(n-1)(-1)^k}{n}$.

**Étape 3 — Éliminer les distracteurs.**
B est le nombre de chemins entre deux sommets distincts, C est le nombre total de chemins partant d'un sommet fixé, D est sans rapport. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{(n-1)^k+(n-1)(-1)^k}{n}$ ».`,
    r`**Étape 1 — Appliquer la formule des chemins fermés.**
Le nombre de chemins fermés de longueur $k$ partant d'un sommet fixé de $K_n$ vaut $\frac{(n-1)^k+(n-1)(-1)^k}{n}$.

**Étape 2 — Calculer pour $n=4$ et $k=4$.**
On obtient $\frac{3^4+3\times(-1)^4}{4}=\frac{81+3}{4}=\frac{84}{4}=21$.

**Étape 3 — Vérifier par la matrice.**
La matrice $M^4$ de $K_4$ a pour coefficients diagonaux $21$ : en effet $(-1)^4+\frac{3^4-1}{4}=1+\frac{80}{4}=1+20=21$. Le calcul est confirmé.

> **Conclusion.** Il existe $\boxed{21}$ chemins fermés de longueur $4$ partant d'un sommet de $K_4$.`,
    r`**Étape 1 — Calculer $(M^2)_{ii}$.**
Dans $K_n$, $M=J-I_n$ et $M^2=(-1)^2I_n+\frac{(n-1)^2-1}{n}J=I_n+(n-2)J$. Le coefficient diagonal vaut donc $1+(n-2)=n-1$.

**Étape 2 — Passer à la matrice de transition.**
Comme $A=\frac{1}{n-1}M$, on a $A^2=\frac{1}{(n-1)^2}M^2$, donc $(A^2)_{ii}=\frac{n-1}{(n-1)^2}=\frac{1}{n-1}$.

**Étape 3 — Interpréter.**
Après un premier pas, on est sur l'un des $n-1$ autres sommets et la probabilité de revenir au départ au pas suivant vaut $\frac{1}{n-1}$. L'expression attendue est 1/(n-1).

> **Conclusion.** La probabilité de retour en deux pas est $\boxed{1/(n-1)}$.`,
    r`**Étape 1 — Utiliser la formule de $A^3$ pour $n=3$.**
Pour $K_3$, $A=\frac12M$ et $A^3=\left(-\frac12\right)^3I_3+\frac{1-(-1/2)^3}{3}J=-\frac18I_3+\frac{3/8}{3}J=-\frac18I_3+\frac18J$.

**Étape 2 — Lire le coefficient diagonal.**
Le coefficient $(1,1)$ de $A^3$ vaut $-\frac18+\frac18=\frac14$. C'est la probabilité de revenir au sommet de départ après $3$ pas.

**Étape 3 — Vérifier.**
Directement : pour revenir en $1$ après $3$ pas sur un triangle, il faut visiter les deux autres sommets, $2$ puis $3$ ou $3$ puis $2$, soit $2$ chemins favorables. Chaque pas a $2$ issues, donc il y a $2^3=8$ chemins équiprobables : la probabilité vaut $\frac{2}{8}=\frac14$. Le calcul matriciel confirme $\frac14$.

> **Conclusion.** La probabilité de revenir au départ après $3$ pas est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Lire la formule de convergence.**
On a $P_m=U+\left(-\frac{1}{n-1}\right)^m(P_0-U)$. Le terme d'écart à la loi uniforme est multiplié par $-\frac{1}{n-1}$ à chaque pas.

**Étape 2 — Identifier la raison.**
La convergence est donc géométrique de raison $\left|-\frac{1}{n-1}\right|=\frac{1}{n-1}$. Le signe négatif explique les oscillations amorties d'un pas sur l'autre.

**Étape 3 — Éliminer les distracteurs.**
$\frac1n$ serait la loi uniforme elle-même, $-\frac{1}{n-1}$ est la valeur propre signée et non la raison positive de l'amplitude, $n-1>1$ donnerait une divergence.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{n-1}$ ».`,
    r`**Étape 1 — Écrire $A^2$ pour $n=3$.**
Pour $K_3$, $A^2=\left(-\frac12\right)^2I_3+\frac{1-(-1/2)^2}{3}J=\frac14I_3+\frac{1-1/4}{3}J=\frac14I_3+\frac14J$.

**Étape 2 — Lire le coefficient diagonal.**
Le coefficient $(1,1)$ de $A^2$ vaut $\frac14+\frac14=\frac12$. C'est la probabilité de revenir au sommet de départ après $2$ pas.

**Étape 3 — Vérifier directement.**
En deux pas sur un triangle, on part de $1$, on va sur $2$ ou $3$ (probabilité $1$), puis on revient en $1$ avec la probabilité $\frac12$ : le résultat est $\frac12$.

> **Conclusion.** La probabilité de revenir au départ après $2$ pas est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la marche sur $K_n$ est régulière et non orientée, chaque sommet a la même probabilité $\frac1n$ sous $U$, donc $UA=U$ : la loi uniforme est stable. B : c'est la formule explicite $P_m=U+\left(-\frac{1}{n-1}\right)^m(P_0-U)$, obtenue en écrivant $A^m=\left(-\frac{1}{n-1}\right)^mI_n+\frac{1-(-1/(n-1))^m}{n}J$. A et B sont vraies.

**Étape 2 — Réfuter C.**
C : la raison étant négative, $-\frac{1}{n-1}<0$, les écarts changent de signe à chaque pas : la convergence est alternée, avec des oscillations amorties. C est fausse.

**Étape 3 — Vérifier D.**
D : à chaque pas, partant d'un sommet, il y a $n-1$ choix de sommet suivant, donc $(n-1)^k$ chemins de longueur $k$ au total. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La loi uniforme $U=\left(\frac{1}{n}\ \cdots\ \frac{1}{n}\right)$ est stable. », la proposition B : « Pour toute distribution initiale $P_0$, on a $P_m=U+\left(-\frac{1}{n-1}\right)^m(P_0-U)$. » et la proposition D : « Le nombre total de chemins de longueur $k$ partant d'un sommet fixé est $(n-1)^k$. ».`,
    r`**Étape 1 — Écrire la formule de $P_m$.**
Pour $K_5$, on a $n-1=4$ et $U=\left(\frac15\ \frac15\ \frac15\ \frac15\ \frac15\right)$. Partant de $P_0=(1\ 0\ 0\ 0\ 0)$, la première coordonnée de $P_m$ vaut
$$\frac15+\left(-\frac14\right)^m\left(1-\frac15\right)=\frac15+\left(-\frac14\right)^m\frac45.$$

**Étape 2 — Calculer pour $m=3$.**
On obtient $\frac15-\frac{1}{64}\times\frac45=\frac15-\frac{1}{80}=\frac{16}{80}-\frac{1}{80}=\frac{15}{80}=\frac{3}{16}$.

**Étape 3 — Vérifier.**
$\frac{3}{16}=0{,}1875$ est compris entre $0$ et $1$, et proche de $\frac15=0{,}2$ avec une légère oscillation, ce qui est cohérent.

> **Conclusion.** La probabilité de se trouver au sommet $1$ après $3$ pas est $\boxed{0{,}1875}$.`,
    r`**Étape 1 — Utiliser la formule des chemins fermés.**
Le nombre de chemins fermés de longueur $3$ partant d'un sommet fixé de $K_n$ vaut
$$\frac{(n-1)^3+(n-1)(-1)^3}{n}=\frac{(n-1)\big((n-1)^2-1\big)}{n}=\frac{(n-1)(n-2)n}{n}=(n-1)(n-2).$$

**Étape 2 — Résoudre l'équation.**
On cherche $n\ge 2$ tel que $(n-1)(n-2)=12$. En essayant les entiers, $n=5$ donne $4\times 3=12$.

**Étape 3 — Vérifier.**
L'équation $n^2-3n-10=0$ a pour solutions $5$ et $-2$ ; seule $5$ convient. Pour $n=5$, la formule initiale donne $\frac{64-4}{5}=12$, ce qui est correct.

> **Conclusion.** L'entier cherché est $\boxed{5}$.`,
  ],
  "exp-graphes-markov-p11-s0": [
    r`**Étape 1 — Relire la définition.**
Un graphe non orienté est un couple $G=(S,E)$ où $S$ est l'ensemble des sommets et $E$ l'ensemble des arêtes. L'ordre du graphe est le nombre de ses sommets, soit $|S|$.

**Étape 2 — Éliminer les distracteurs.**
$|E|$ est la taille du graphe, la somme des degrés vaut $2|E|$ et n'est pas l'ordre, le nombre de composantes connexes est une autre caractéristique.

**Étape 3 — Conclure.**
L'ordre est donc le cardinal de l'ensemble des sommets.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre de sommets $\lvert S\rvert$ ».`,
    r`**Étape 1 — Compter les paires de sommets.**
Dans $K_7$, chaque paire de sommets distincts est reliée par une arête. Le nombre d'arêtes est donc $\binom{7}{2}$.

**Étape 2 — Calculer.**
$$\binom{7}{2}=\frac{7\times 6}{2}=21.$$

**Étape 3 — Vérifier par les degrés.**
Chaque sommet est de degré $6$, donc la somme des degrés vaut $7\times 6=42$ et $|E|=\frac{42}{2}=21$. Les deux méthodes concordent.

> **Conclusion.** Le graphe complet $K_7$ possède $\boxed{21}$ arêtes.`,
    r`**Étape 1 — Identifier les voisins d'un sommet.**
Dans $K_8$, un sommet est relié à tous les autres sommets du graphe, et il n'est pas relié à lui-même.

**Étape 2 — Compter.**
Il y a $8$ sommets en tout, donc chaque sommet possède $8-1=7$ voisins : son degré est $7$.

**Étape 3 — Vérifier.**
La somme des degrés vaut $8\times 7=56$, soit $2|E|$ avec $|E|=\frac{8\times 7}{2}=28$ arêtes. C'est cohérent avec la formule de $K_n$.

> **Conclusion.** La réponse est « oui » : dans $K_8$, chaque sommet est de degré $7$.`,
    r`**Étape 1 — Rappeler la définition d'un graphe simple.**
Un graphe non orienté est simple s'il ne comporte ni boucle, ni arêtes multiples. Une boucle est une arête de la forme $\{u,u\}$, qui relie un sommet $u$ à lui-même.

**Étape 2 — Appliquer.**
Par définition, un graphe simple n'admet aucune boucle : ses arêtes sont des paires $\{u,v\}$ avec $u\ne v$, toutes distinctes. Un graphe contenant une boucle est donc non simple.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : un graphe non orienté simple ne peut pas contenir de boucle.`,
    r`**Étape 1 — Décrire le cycle $C_9$.**
Le cycle $C_9$ est formé de $9$ sommets disposés en boucle, chacun relié à deux voisins, avec une arête entre chaque sommet consécutif et une dernière entre le neuvième et le premier.

**Étape 2 — Compter les arêtes.**
Il y a une arête par sommet dans un cycle : $C_9$ possède donc $9$ arêtes.

**Étape 3 — Vérifier par les degrés.**
Chaque sommet est de degré $2$, la somme des degrés vaut $9\times 2=18$, donc $|E|=\frac{18}{2}=9$. Le résultat est confirmé.

> **Conclusion.** Le cycle $C_9$ possède $\boxed{9}$ arêtes.`,
    r`**Étape 1 — Compter les couples (sommet, arête incidente).**
Chaque arête possède deux extrémités : en additionnant les degrés, chaque arête est donc comptée deux fois, une fois pour chacun de ses deux sommets.

**Étape 2 — Écrire la formule.**
On en déduit $\sum_{v\in S}\deg(v)=2|E|$.

**Étape 3 — Éliminer les distracteurs.**
$|E|$ oublie le facteur $2$, $|S|$ est l'ordre du graphe, $\frac{|E|}{2}$ divise au lieu de multiplier. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2\lvert E\rvert$ ».`,
    r`**Étape 1 — Utiliser le lemme des poignées de main.**
Pour tout graphe non orienté, la somme des degrés vaut $\sum_v\deg(v)=2|E|$.

**Étape 2 — Remplacer $|E|$.**
Ici $|E|=7$, donc la somme vaut $2\times 7=14$.

**Étape 3 — Vérifier.**
Si le graphe est un cycle $C_7$, chaque sommet est de degré $2$ et la somme vaut $7\times 2=14$, ce qui correspond bien. Le résultat $14$ est pair, comme l'exige la formule générale.

> **Conclusion.** La somme des degrés vaut $\boxed{14}$.`,
    r`**Étape 1 — Rappeler la formule du chemin.**
Le chemin $P_n$ a $n$ sommets alignés reliés par $n-1$ arêtes.

**Étape 2 — Appliquer pour $n=10$.**
$P_{10}$ possède donc $10-1=9$ arêtes.

**Étape 3 — Vérifier par les degrés.**
Dans $P_{10}$, il y a $2$ sommets de degré $1$ (les extrémités) et $10-2=8$ sommets de degré $2$ : la somme des degrés vaut $2\times 1+8\times 2=2+16=18$, donc $|E|=\frac{18}{2}=9$. Le résultat $n-1=9$ est bien confirmé.

> **Conclusion.** Le chemin $P_{10}$ possède $\boxed{9}$ arêtes.`,
    r`**Étape 1 — Séparer les degrés selon leur parité.**
La somme $\sum_v\deg(v)=2|E|$ est paire. La somme des degrés pairs est paire, donc la somme des degrés impairs est paire elle aussi.

**Étape 2 — Conclure sur le nombre de termes.**
Une somme d'entiers impairs est paire si et seulement si le nombre de termes est pair. Le nombre de sommets de degré impair est donc toujours pair.

**Étape 3 — Éliminer les distracteurs.**
Ce nombre vaut par exemple $0$ dans un cycle, $2$ dans un chemin, $4$ dans $K_4$ : il n'est pas toujours impair, ni égal au nombre d'arêtes, ni multiple de $4$.

> **Conclusion.** La bonne réponse est la proposition C : « toujours pair ».`,
    r`**Étape 1 — Calculer le degré de chaque sommet.**
Dans $K_6$, chaque sommet est relié aux $5$ autres sommets : chaque sommet est de degré $5$.

**Étape 2 — Sommer les degrés.**
Il y a $6$ sommets, donc la somme des degrés vaut $6\times 5=30$.

**Étape 3 — Vérifier.**
On a aussi $|E|=\frac{6\times 5}{2}=15$ arêtes, et $2|E|=30$ : le résultat est cohérent avec la formule de la somme des degrés.

> **Conclusion.** La somme des degrés de $K_6$ vaut $\boxed{30}$.`,
    r`**Étape 1 — Calculer la somme des degrés.**
Le graphe possède $|E|=12$ arêtes, donc la somme des degrés vaut $2|E|=2\times 12=24$.

**Étape 2 — Calculer le degré moyen.**
Le degré moyen est la somme des degrés divisée par le nombre de sommets : $\frac{24}{6}=4$.

**Étape 3 — Conclure.**
Le degré moyen vaut bien $4$ : la réponse est oui.

> **Conclusion.** La réponse est « oui » : le degré moyen de ce graphe vaut $4$.`,
    r`**Étape 1 — Comprendre le comptage des degrés.**
Le degré d'un sommet est le nombre d'arêtes qui lui sont incidentes. Une boucle a ses deux extrémités sur le même sommet.

**Étape 2 — Compter la contribution.**
Dans la somme $\sum_v\deg(v)=2|E|$, chaque arête est comptée deux fois. Une boucle étant une arête, elle contribue donc pour $2$ au degré du sommet qui la porte.

**Étape 3 — Éliminer les distracteurs.**
$0$ et $1$ oublient une extrémité de la boucle, C contredit la définition. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Utiliser l'arbre couvrant.**
Tout graphe connexe à $n$ sommets contient un arbre couvrant sur ces $n$ sommets, obtenu en retirant des arêtes des cycles sans perdre la connexité.

**Étape 2 — Compter les arêtes de cet arbre.**
Un arbre à $n$ sommets possède $n-1$ arêtes. Le graphe initial possède donc au moins $n-1$ arêtes.

**Étape 3 — Appliquer.**
Pour $n=9$, le minimum est $9-1=8$ arêtes, atteint par le chemin $P_9$ ou l'étoile à $9$ sommets.

> **Conclusion.** Le nombre minimal d'arêtes est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $K_n$ a une arête par paire de sommets, soit $\binom{n}{2}=\frac{n(n-1)}{2}$ : A est vraie. B : le cycle $C_n$ a une arête entre chaque sommet consécutif et une entre le dernier et le premier, soit $n$ arêtes : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C : $P_n$ possède $n-1$ arêtes et non $n$ : C est fausse. D : un graphe connexe à $n$ sommets contient un arbre couvrant à $n-1$ arêtes : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $K_n$ possède $\frac{n(n-1)}{2}$ arêtes. », la proposition B : « $C_n$ possède $n$ arêtes. » et la proposition D : « Un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes. ».`,
    r`**Étape 1 — Représenter le cycle $C_{10}$.**
Dans $C_{10}$, les sommets sont numérotés $1,2,\ldots,10$ en cercle. Deux sommets opposés sont séparés par $5$ arêtes le long du cycle, par exemple $1$ et $6$.

**Étape 2 — Calculer la distance.**
La distance est la longueur minimale d'une chaîne entre ces deux sommets. Les deux chemins le long du cycle ont chacun $5$ arêtes, il n'y a pas de raccourci.

**Étape 3 — Conclure.**
La distance vaut donc $5$.

> **Conclusion.** La distance entre deux sommets opposés de $C_{10}$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Appliquer le théorème des arbres.**
Un arbre est un graphe non orienté connexe et sans cycle. Un arbre à $n$ sommets possède exactement $n-1$ arêtes.

**Étape 2 — Calculer pour $n=8$.**
On obtient $|E|=8-1=7$ arêtes.

**Étape 3 — Éliminer les distracteurs.**
$8$ est le nombre de sommets, $9$ est trop grand, D est faux car le nombre d'arêtes d'un arbre ne dépend que du nombre de sommets. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ arêtes ».`,
    r`**Étape 1 — Calculer la somme des degrés.**
Le graphe a $10$ sommets et chacun est de degré $4$, donc la somme des degrés vaut $10\times 4=40$.

**Étape 2 — Appliquer la formule.**
Comme $\sum_v\deg(v)=2|E|$, on a $2|E|=40$, donc $|E|=\frac{40}{2}=20$.

**Étape 3 — Vérifier.**
Chaque arête est comptée deux fois dans $10\times 4=40$ ; le nombre d'arêtes est donc bien $20$. On peut aussi retenir la formule générale $|E|=\frac{n\times d}{2}$ pour un graphe $d$-régulier à $n$ sommets : ici $\frac{10\times 4}{2}=20$.

> **Conclusion.** Le graphe possède $\boxed{20}$ arêtes.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : le chemin $P_4$ relie tous ses sommets les uns à la suite des autres : il est connexe. C : le cycle $C_5$ forme une boucle fermée contenant tous ses sommets : il est connexe. D : $K_3$ est complet donc toute paire de sommets est reliée : il est connexe.

**Étape 2 — Réfuter B.**
B : la réunion de deux graphes complets $K_2$ disjoints possède deux composantes sans arête entre elles ; aucun chemin ne relie un sommet de l'un à un sommet de l'autre : le graphe n'est pas connexe.

**Étape 3 — Conclure.**
Les graphes A, C et D sont connexes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le chemin $P_4$ », la proposition C : « le cycle $C_5$ » et la proposition D : « le graphe complet $K_3$ ».`,
    r`**Étape 1 — Écrire la somme des degrés.**
Soit $n$ le nombre de sommets. Chaque sommet est de degré $2$, donc la somme des degrés vaut $2n$.

**Étape 2 — Utiliser le nombre d'arêtes.**
On sait que $\sum_v\deg(v)=2|E|=2\times 9=18$. Ainsi $2n=18$.

**Étape 3 — Résoudre.**
On obtient $n=9$. Un tel graphe existe : par exemple le cycle $C_9$ est $2$-régulier et possède $9$ arêtes.

> **Conclusion.** Le graphe possède $\boxed{9}$ sommets.`,
    r`**Étape 1 — Écrire le nombre d'arêtes de $K_n$.**
Le graphe complet $K_n$ possède $\frac{n(n-1)}{2}$ arêtes, une par paire de sommets distincts.

**Étape 2 — Résoudre l'équation.**
On cherche $n\ge 2$ tel que $\frac{n(n-1)}{2}=45$, c'est-à-dire $n(n-1)=90$.

**Étape 3 — Trouver la solution.**
On a $10\times 9=90$, donc $n=10$. L'équation $n^2-n-90=0$ a pour solutions $10$ et $-9$ ; seule $10$ est un nombre de sommets valide.

> **Conclusion.** Le graphe complet a $\boxed{10}$ sommets.`,
  ],
  "exp-graphes-markov-p11-s1": [
    r`**Étape 1 — Relire la définition de la matrice d'adjacence.**
Pour un graphe orienté dont les sommets sont numérotés de $1$ à $n$, la matrice d'adjacence $M=(m_{ij})$ est la matrice carrée d'ordre $n$ telle que $m_{ij}$ est le nombre d'arcs d'origine $i$ et d'extrémité $j$.

**Étape 2 — Éliminer les distracteurs.**
B inverse origine et extrémité, ce qui correspond à $m_{ji}$. C et D décrivent des sommes de toute une ligne ou de toute une colonne, pas un coefficient isolé. Seule A traduit la définition.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre d'arcs d'origine $i$ et d'extrémité $j$ ».`,
    r`**Étape 1 — Compter les arcs par leur origine.**
Chaque arc possède une unique origine. En additionnant les degrés sortants $d^+(i)$ de tous les sommets, on compte donc chaque arc exactement une fois.

**Étape 2 — Conclure.**
On obtient
$$\sum_{i} d^+(i)=\text{nombre total d'arcs}.$$
Le graphe possède $12$ arcs, donc la somme des degrés sortants vaut $12$. De même, la somme des degrés entrants vaudrait $12$.

> **Conclusion.** La somme des degrés sortants de tous les sommets vaut $\boxed{12}$.`,
    r`**Étape 1 — Se placer dans un graphe non orienté.**
Pour un graphe non orienté simple, $m_{ij}=1$ lorsque les sommets $i$ et $j$ sont reliés par une arête, et $m_{ij}=0$ sinon. La matrice est symétrique et sa diagonale est nulle.

**Étape 2 — Interpréter la somme d'une ligne.**
La somme des coefficients de la ligne $i$ est le nombre de sommets reliés au sommet $i$, c'est-à-dire son degré $\deg(i)$.

**Étape 3 — Appliquer à $K_5$.**
Dans le graphe complet $K_5$, chaque sommet est relié aux $4$ autres, donc chaque ligne contient quatre $1$ et un $0$ : sa somme vaut $4$.

> **Conclusion.** Dans $K_5$, la somme des coefficients de chaque ligne de la matrice d'adjacence vaut $\boxed{4}$.`,
    r`**Étape 1 — Analyser la symétrie.**
Un graphe non orienté simple n'a ni boucle ni arête multiple. Pour $i\neq j$, $m_{ij}=1$ si et seulement si $m_{ji}=1$ : la matrice est donc symétrique.

**Étape 2 — Analyser la diagonale.**
Comme le graphe est simple, aucune boucle ne relie un sommet à lui-même, donc $m_{ii}=0$ pour tout $i$.

**Étape 3 — Conclure.**
Les deux propriétés annoncées sont bien vérifiées. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai » : pour un graphe non orienté simple, $M$ est symétrique et sa diagonale est nulle.`,
    r`**Étape 1 — Effet du renversement sur les arcs.**
Renverser tous les arcs signifie que chaque arc $i\to j$ devient un arc $j\to i$. Le nombre d'arcs de $i$ vers $j$ dans le nouveau graphe est donc le nombre d'arcs de $j$ vers $i$ dans l'ancien graphe.

**Étape 2 — Traduire matriciellement.**
Le nouveau coefficient d'indice $(i,j)$ vaut $m^{\,\prime}_{ij}=m_{ji}$ pour tous $i,j$. C'est exactement la définition de la matrice transposée $M^{\mathsf{T}}$.

**Étape 3 — Éliminer les distracteurs.**
A correspondrait à un graphe inchangé, C à des coefficients négatifs, D n'a pas de sens ici. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $M^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Relier la somme des degrés sortants au nombre d'arcs.**
Chaque arc a une seule origine. La somme des degrés sortants de tous les sommets compte donc chaque arc une fois, d'où
$$\sum_{i} d^+(i)=\lvert E\rvert.$$

**Étape 2 — Additionner les degrés donnés.**
$$2+2+1+3+0+1+2+1=12.$$
Le graphe possède donc $12$ arcs.

**Étape 3 — Contrôler.**
Le degré sortant $0$ correspond à un sommet sans arc sortant, ce qui est possible. La somme des degrés entrants vaudrait également $12$.

> **Conclusion.** Le graphe possède $\boxed{12}$ arcs.`,
    r`**Étape 1 — Caractériser la matrice d'un graphe non orienté simple.**
Pour un tel graphe, $m_{ij}=1$ si $i$ et $j$ sont reliés par une arête, et $m_{ij}=0$ sinon. On a toujours $m_{ij}=m_{ji}$ et $m_{ii}=0$.

**Étape 2 — Vérifier les propositions.**
A est fausse car la matrice n'est pas antisymétrique (elle est symétrique). B est fausse car la diagonale est nulle et tous les coefficients ne valent pas $1$ (un graphe simple n'est pas nécessairement complet). D est fausse car la matrice n'est pas triangulaire en général.

**Étape 3 — Conclure.**
Seule C énonce les deux propriétés correctes : symétrie et diagonale nulle.

> **Conclusion.** La bonne réponse est la proposition C : « $M$ est symétrique et sa diagonale est nulle. ».`,
    r`**Étape 1 — Vérifier A.**
La somme des degrés sortants compte chaque arc par son origine, la somme des degrés entrants le compte par son extrémité. Les deux valent le nombre total d'arcs : A est vraie.

**Étape 2 — Réfuter B et D.**
Rien n'oblige un sommet à avoir autant d'arcs sortants qu'entrants : B est fausse. La colonne $j$ compte les arcs qui arrivent en $j$, donc sa somme vaut $d^-(j)$ et non $d^+(j)$ : D est fausse.

**Étape 3 — Vérifier C.**
La ligne $i$ contient tous les arcs d'origine $i$, donc sa somme vaut $d^+(i)$ : C est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « La somme des degrés sortants est égale à la somme des degrés entrants. » et la proposition C : « La somme des coefficients de la ligne $i$ de $M$ vaut $d^+(i)$. ».`,
    r`**Étape 1 — Lire la colonne du sommet $2$.**
Le degré entrant du sommet $j$ est la somme de la colonne $j$ de $M$. Pour $j=2$, la colonne $2$ est formée des coefficients $m_{12}=1$, $m_{22}=0$ et $m_{32}=1$.

**Étape 2 — Calculer.**
$$d^-(2)=m_{12}+m_{22}+m_{32}=1+0+1=2.$$
Il y a donc deux arcs arrivant au sommet $2$ : l'arc $1\to 2$ et l'arc $3\to 2$.

**Étape 3 — Contrôler.**
Le sommet $2$ a pour degré sortant la somme de la ligne $2$, soit $1+0+1=2$. Dans ce graphe, chaque sommet a bien un degré entrant égal à la somme de sa colonne.

> **Conclusion.** Le degré entrant du sommet $2$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Relier degrés et renversement.**
Renverser tous les arcs transforme chaque arc $i\to j$ en arc $j\to i$. Les arcs qui sortaient du sommet $i$ deviennent donc des arcs qui y entrent, et réciproquement.

**Étape 2 — Identifier le nouveau degré sortant.**
Dans le graphe obtenu, le degré sortant de $i$ est le nombre d'arcs arrivant à $i$ dans le graphe initial, c'est-à-dire $d^-(i)$.

**Étape 3 — Éliminer les distracteurs.**
A donne l'ancien degré sortant, C surestime en ajoutant les deux, D est absurde. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $d^-(i)$ du graphe initial ».`,
    r`**Étape 1 — Rappeler l'égalité fondamentale.**
Dans tout graphe orienté, la somme des degrés sortants et la somme des degrés entrants valent toutes deux le nombre total d'arcs :
$$\sum_i d^+(i)=\sum_i d^-(i).$$

**Étape 2 — Comparer les valeurs données.**
Ici la somme des degrés entrants vaut $15$ et celle des degrés sortants vaut $13$. Comme $15\neq 13$, les deux sommes ne peuvent pas être égales.

**Étape 3 — Conclure.**
Un tel graphe n'existe pas. La réponse est « non ».

> **Conclusion.** La réponse est « non » : un graphe orienté doit avoir des sommes de degrés entrants et sortants égales.`,
    r`**Étape 1 — Lire les coefficients de $M^{\mathsf{T}}$.**
Par définition de la transposée, le coefficient d'indice $(i,j)$ de $M^{\mathsf{T}}$ est $m_{ji}$, c'est-à-dire le nombre d'arcs allant de $j$ vers $i$ dans $G$.

**Étape 2 — Interpréter comme un renversement.**
Dans le graphe obtenu en renversant tous les arcs de $G$, le nombre d'arcs allant de $i$ vers $j$ est précisément le nombre d'arcs allant de $j$ vers $i$ dans $G$. C'est donc $m_{ji}$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait $M$ elle-même, ce qui n'est pas vrai en général ; C décrit un graphe privé de ses boucles ; D est faux, la transposée a bien un sens. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « la matrice d'adjacence du graphe obtenu en renversant tous les arcs de $G$ ».`,
    r`**Étape 1 — Compter les $1$ de la matrice.**
Pour un graphe non orienté simple, chaque arête entre $i$ et $j$ donne deux coefficients égaux à $1$ dans la matrice : $m_{ij}=1$ et $m_{ji}=1$. Les autres coefficients sont nuls.

**Étape 2 — Appliquer au graphe donné.**
Le graphe possède $8$ arêtes, chacune produisant deux $1$, donc le nombre de coefficients non nuls est
$$2\times 8=16.$$

**Étape 3 — Vérifier.**
La matrice est d'ordre $5$, donc elle possède $25$ coefficients dont $5$ sur la diagonale. Les $20$ coefficients hors diagonale se répartissent en paires symétriques, et $16$ d'entre eux valent $1$, ce qui est cohérent.

> **Conclusion.** La matrice d'adjacence possède $\boxed{16}$ coefficients non nuls.`,
    r`**Étape 1 — Vérifier A.**
Dans $M^{\mathsf{T}}$, la somme de la ligne $i$ est la somme de la colonne $i$ de $M$, c'est-à-dire le nombre d'arcs arrivant à $i$ dans le graphe initial, soit $d^-(i)$. A est vraie.

**Étape 2 — Vérifier B et C.**
Renverser les arcs transforme les arcs sortant de $i$ en arcs entrant en $i$ et inversement : $d^+$ et $d^-$ sont échangés. B est vraie. En revanche, un graphe orienté n'a pas de raison d'être symétrique : C est fausse.

**Étape 3 — Vérifier D.**
Pour un graphe non orienté simple, la ligne $i$ comptabilise les arêtes incidentes au sommet $i$, donc sa somme vaut $\deg(i)$. D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Dans $M^{\mathsf{T}}$, la somme des coefficients de la ligne $i$ est égale à $d^-(i)$ dans le graphe initial. », la proposition B : « Renverser tous les arcs échange, pour chaque sommet, le degré sortant et le degré entrant. » et la proposition D : « Pour un graphe non orienté simple, la somme de la ligne $i$ de $M$ est égale au degré du sommet $i$. ».`,
    r`**Étape 1 — Exprimer $S$ et $E$.**
Chaque arc est compté une fois dans $S=\sum d^+(i)$ et une fois dans $E=\sum d^-(i)$. Ainsi
$$S=E=\lvert E_{\text{arcs}}\rvert.$$

**Étape 2 — Calculer $S+E$.**
Le graphe possède $9$ arcs, donc $S=9$ et $E=9$. Par suite
$$S+E=9+9=18.$$

**Étape 3 — Contrôler.**
On peut aussi écrire $S+E=\sum_i\big(d^+(i)+d^-(i)\big)$, qui compte deux fois chaque arc, soit $2\times 9=18$.

> **Conclusion.** On a $S+E=\boxed{18}$.`,
    r`**Étape 1 — Relier le nombre d'arcs à la somme des coefficients.**
Dans la matrice d'adjacence d'un graphe orienté, chaque coefficient $m_{ij}$ compte les arcs d'origine $i$ et d'extrémité $j$. La somme de tous les coefficients de $M$ est donc le nombre total d'arcs.

**Étape 2 — Additionner les lignes.**
Ligne $1$ : $0+2+0=2$. Ligne $2$ : $1+0+1=2$. Ligne $3$ : $2+1+0=3$. La somme totale vaut
$$2+2+3=7.$$

**Étape 3 — Vérifier.**
Les degrés sortants sont $2$, $2$ et $3$, et $2+2+3=7$. Le graphe possède donc bien $7$ arcs.

> **Conclusion.** Le graphe possède $\boxed{7}$ arcs.`,
    r`**Étape 1 — Décrire les coefficients d'un graphe simple.**
Pour un graphe non orienté simple, la matrice d'adjacence $M$ ne contient que des $0$ et des $1$, avec $m_{ii}=0$ et $m_{ij}=m_{ji}$.

**Étape 2 — Compter les $1$ provenant des arêtes.**
Chaque arête reliant deux sommets $i$ et $j$ donne exactement deux coefficients égaux à $1$ : $m_{ij}$ et $m_{ji}$. Elle ne modifie pas la diagonale. Avec $m$ arêtes, il y a donc
$$2m$$
coefficients égaux à $1$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la symétrie, B compte les $0$ dans le cas complet, D n'a pas de sens dimensionnel. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2m$ ».`,
    r`**Étape 1 — Lien entre tournoi et graphe complet.**
Un tournoi sur $8$ sommets s'obtient en remplaçant chaque arête non orientée de $K_8$ par un unique arc, dans l'un des deux sens possibles. Le nombre d'arcs du tournoi est donc égal au nombre d'arêtes de $K_8$.

**Étape 2 — Calculer.**
Le graphe complet $K_8$ possède
$$\frac{8\times 7}{2}=28$$
arêtes. Le tournoi possède donc $28$ arcs.

**Étape 3 — Vérifier.**
Chaque sommet du tournoi est de degré sortant augmenté de son degré entrant égal à $7$, et la somme $d^++d^-$ sur les $8$ sommets vaut $8\times 7=56$, soit bien deux fois le nombre d'arcs.

> **Conclusion.** Le tournoi possède $\boxed{28}$ arcs.`,
    r`**Étape 1 — Vérifier A.**
La ligne $i$ de $M$ regroupe tous les arcs dont l'origine est $i$ : la somme de ses coefficients vaut $d^+(i)$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
Un graphe orienté n'est pas en général symétrique (par exemple un unique arc $1\to 2$ donne une matrice non symétrique) : B est fausse. Pour un graphe non orienté simple, $m_{ij}=m_{ji}$ et $m_{ii}=0$ : C est vraie.

**Étape 3 — Vérifier D.**
La somme de tous les coefficients de $M$ additionne les degrés sortants de tous les sommets, c'est-à-dire le nombre total d'arcs : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Pour un graphe orienté, la somme des coefficients de la ligne $i$ de $M$ vaut $d^+(i)$. », la proposition C : « Pour un graphe non orienté simple, $M$ est symétrique et sa diagonale est nulle. » et la proposition D : « La somme de tous les coefficients de $M$ est égale au nombre total d'arcs du graphe orienté. ».`,
    r`**Étape 1 — Compter les matchs.**
Chaque équipe joue $5$ matchs. En additionnant sur les $12$ équipes, on compte $12\times 5=60$ participations à un match. Chaque match fait intervenir deux équipes, il est donc compté deux fois.

**Étape 2 — En déduire le nombre de matchs.**
Le nombre de matchs est
$$\frac{12\times 5}{2}=30.$$

**Étape 3 — Lien avec le graphe orienté.**
Chaque match est représenté par un unique arc, orienté du vainqueur vers le vaincu. Le graphe orienté possède donc autant d'arcs que de matchs, soit $30$. On peut vérifier que pour chaque équipe, $d^+(i)+d^-(i)=5$, donc la somme des degrés sortants et entrants vaut $60$, d'où $30$ arcs.

> **Conclusion.** Le graphe orienté possède $\boxed{30}$ arcs.`,
  ],
  "exp-graphes-markov-p11-s2": [
    r`**Étape 1 — Rappeler le théorème des puissances.**
Pour la matrice d'adjacence $M$ d'un graphe orienté, le coefficient $(M^k)_{ij}$ compte les chemins de longueur $k$ dont le sommet de départ est $i$ et le sommet d'arrivée est $j$. On le démontre par récurrence en utilisant $(M^{k+1})_{ij}=\sum_\ell (M^k)_{i\ell}m_{\ell j}$.

**Étape 2 — Éliminer les distracteurs.**
B inverse départ et arrivée (il s'agit de $(M^k)_{ji}$). C mélange les rôles des indices. D décrit la somme de la ligne $i$ de $M^k$, qui compte tous les chemins partant de $i$, quelle que soit l'extrémité. Seule A correspond à la définition.

> **Conclusion.** La bonne réponse est la proposition A : « le nombre de chemins de longueur $k$ allant de $i$ vers $j$ ».`,
    r`**Étape 1 — Définir $M^0$.**
Par convention, $M^0$ est la matrice identité $I_n$ : ses coefficients diagonaux valent $1$ et tous les autres valent $0$.

**Étape 2 — Interpréter $(M^0)_{ij}$.**
Pour $i\neq j$, on a donc $(M^0)_{ij}=0$. Cela correspond au fait qu'il n'existe aucun chemin de longueur $0$ (chemin vide) reliant deux sommets distincts : un chemin de longueur $0$ reste sur place.

> **Conclusion.** Pour $i\neq j$, on a $(M^0)_{ij}=$ « 0 ».`,
    r`**Étape 1 — Relier diagonale et chemins fermés.**
Un chemin de longueur $k$ allant de $i$ vers $j$ est compté par $(M^k)_{ij}$. Un chemin fermé de longueur $k$ part d'un sommet $i$ et revient à ce même sommet $i$ : il est donc compté par le coefficient diagonal $(M^k)_{ii}$.

**Étape 2 — Sommer sur tous les sommets.**
Le nombre total de chemins fermés de longueur $k$ est la somme des $(M^k)_{ii}$ pour tous les sommets $i$, c'est-à-dire la somme des coefficients diagonaux de $M^k$.

**Étape 3 — Conclure.**
L'affirmation est donc exacte. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai » : la somme des coefficients diagonaux de $M^k$ compte les chemins fermés de longueur $k$.`,
    r`**Étape 1 — Calculer $M^2$.**
On a
$$M^2=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}\begin{pmatrix}0&1\\ 1&0\end{pmatrix}=\begin{pmatrix}0\times 0+1\times 1&0\times 1+1\times 0\\ 1\times 0+0\times 1&1\times 1+0\times 0\end{pmatrix}=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}.$$

**Étape 2 — Lire le coefficient demandé.**
Le coefficient $(M^2)_{11}$ est le coefficient situé ligne $1$, colonne $1$ de $M^2$, soit $1$. On peut aussi l'interpréter : le seul chemin de longueur $2$ de $1$ vers $1$ est $1\to 2\to 1$.

> **Conclusion.** On a $(M^2)_{11}=\boxed{1}$.`,
    r`**Étape 1 — Interpréter $M$.**
La matrice $M$ est la matrice d'adjacence du graphe orienté. Le coefficient $m_{ij}$ compte les arcs de $i$ vers $j$, c'est-à-dire les chemins de longueur $1$ de $i$ vers $j$.

**Étape 2 — Sommer tous les coefficients.**
La somme de tous les coefficients de $M$ additionne donc tous les chemins de longueur $1$, en partant de tous les sommets possibles et en arrivant à tous les sommets possibles. C'est aussi le nombre total d'arcs du graphe, car $M^1=M$.

**Étape 3 — Conclure.**
Cette somme vaut $7$, donc il y a $7$ chemins de longueur $1$.

> **Conclusion.** Il y a $\boxed{7}$ chemins de longueur $1$.`,
    r`**Étape 1 — Écrire $M^2$.**
Le nombre de chemins de longueur $2$ partant du sommet $1$ est la somme des coefficients de la ligne $1$ de $M^2$. Calculons le coefficient $(M^2)_{1j}=\sum_k m_{1k}m_{kj}$ pour chaque arrivée $j$.

**Étape 2 — Calculer les coefficients.**
La ligne $1$ de $M$ est $(0\,;\,1\,;\,1)$.
Pour $j=1$ : $m_{12}m_{21}+m_{13}m_{31}=1\times 1+1\times 0=1$.
Pour $j=2$ : $m_{12}m_{22}+m_{13}m_{32}=1\times 0+1\times 1=1$.
Pour $j=3$ : $m_{12}m_{23}+m_{13}m_{33}=1\times 0+1\times 0=0$.
La ligne $1$ de $M^2$ est donc $(1\,;\,1\,;\,0)$.

**Étape 3 — Sommer et vérifier.**
La somme vaut $1+1+0=2$. Les deux chemins sont $1\to 2\to 1$ et $1\to 3\to 2$.

> **Conclusion.** Il y a $\boxed{2}$ chemins de longueur $2$ partant du sommet $1$.`,
    r`**Étape 1 — Lire les chemins fermés sur la diagonale.**
Les chemins fermés de longueur $k$ partent d'un sommet $i$ et reviennent en $i$. Ils sont donc comptés par les coefficients diagonaux $(M^k)_{ii}$.

**Étape 2 — Sommer la diagonale.**
Le nombre total de chemins fermés de longueur $k$ est
$$(M^k)_{11}+(M^k)_{22}+\cdots+(M^k)_{nn}=\operatorname{Tr}(M^k).$$

**Étape 3 — Éliminer les distracteurs.**
A donne la trace de $M$, qui ne compte que les boucles (chemins fermés de longueur $1$). C compte tous les chemins de longueur $k$, fermés ou non. D n'a pas de lien avec un comptage de chemins. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{Tr}(M^k)$ ».`,
    r`**Étape 1 — Relier la trace a un comptage de chemins.**
On sait que $(M^2)_{ii}$ est le nombre de chemins de longueur $2$ partant de $i$ et revenant à $i$. Donc $\operatorname{Tr}(M^2)$ est le nombre total de chemins fermés de longueur $2$ : ce sont les allers-retours $i\to j\to i$ le long de deux arcs opposés.

**Étape 2 — Les recenser directement.**
Les arcs sont $1\to 2$, $1\to 3$, $2\to 1$ et $3\to 1$. Les allers-retours sont
$$1\to 2\to 1,\quad 1\to 3\to 1,\quad 2\to 1\to 2,\quad 3\to 1\to 3,$$
soit $4$ chemins fermés de longueur $2$.

**Étape 3 — Vérifier par le calcul.**
$(M^2)_{11}=m_{12}m_{21}+m_{13}m_{31}=1+1=2$, $(M^2)_{22}=m_{21}m_{12}=1$, $(M^2)_{33}=m_{31}m_{13}=1$. La trace vaut $2+1+1=4$.

> **Conclusion.** On a $\operatorname{Tr}(M^2)=\boxed{4}$.`,
    r`**Étape 1 — Identifier les chemins de longueur $2$ de $1$ vers $1$.**
Un chemin de longueur $2$ allant de $1$ à $1$ est de la forme $1\to j\to 1$. Les arcs disponibles sont $1\to 2$ (poids $2$) et $2\to 1$ (poids $3$). Le seul chemin possible est donc $1\to 2\to 1$.

**Étape 2 — Calculer le poids de ce chemin.**
Le poids d'un chemin est le produit des poids des arcs qui le composent :
$$2\times 3=6.$$

**Étape 3 — Vérifier par le produit matriciel.**
On a
$$W^2=\begin{pmatrix}0&2\\ 3&0\end{pmatrix}\begin{pmatrix}0&2\\ 3&0\end{pmatrix}=\begin{pmatrix}6&0\\ 0&6\end{pmatrix},$$
donc $(W^2)_{11}=6$.

> **Conclusion.** La somme des poids des chemins de longueur $2$ allant de $1$ vers $1$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Vérifier A.**
$M^0$ est la matrice identité : $(M^0)_{ij}=1$ si $i=j$ et $0$ sinon. A est vraie.

**Étape 2 — Vérifier B et D.**
La somme de tous les coefficients de $M^k$ additionne les $(M^k)_{ij}$ pour tous les couples $(i,j)$, c'est-à-dire tous les chemins de longueur $k$ : B est vraie. La somme des coefficients diagonaux de $M^k$ est $\operatorname{Tr}(M^k)$, qui compte les chemins fermés de longueur $k$ : D est vraie.

**Étape 3 — Réfuter C.**
Le nombre de chemins de longueur $k$ partant de $i$ est la somme des $(M^k)_{ij}$ sur $j$, c'est-à-dire la somme de la ligne $i$, et non de la colonne $i$. C est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $(M^0)_{ij}$ vaut $1$ si $i=j$ et $0$ sinon. », la proposition B : « Le nombre total de chemins de longueur $k$ est la somme de tous les coefficients de $M^k$. » et la proposition D : « $\operatorname{Tr}(M^k)$ compte les chemins fermés de longueur $k$. ».`,
    r`**Étape 1 — Écrire les colonnes de $M$.**
On a $M=\begin{pmatrix}0&1&0\\ 1&0&1\\ 0&1&0\end{pmatrix}$. Ses colonnes sont $c_1=(0\,;\,1\,;\,0)$, $c_2=(1\,;\,0\,;\,1)$ et $c_3=(0\,;\,1\,;\,0)$.

**Étape 2 — Calculer $M^2$.**
Ligne $1$ $(0\,;\,1\,;\,0)$ : produits scalaires avec $c_1,c_2,c_3$ : $1$, $0$, $1$.
Ligne $2$ $(1\,;\,0\,;\,1)$ : $0$, $2$, $0$.
Ligne $3$ $(0\,;\,1\,;\,0)$ : $1$, $0$, $1$.
Ainsi
$$M^2=\begin{pmatrix}1&0&1\\ 0&2&0\\ 1&0&1\end{pmatrix}.$$

**Étape 3 — Calculer $M^3=M^2M$ et lire $(M^3)_{12}$.**
La colonne $2$ de $M$ est $(1\,;\,0\,;\,1)$. Donc $(M^3)_{12}=1\times 1+0\times 0+1\times 1=2$. Les chemins correspondants sont $1\to 2\to 1\to 2$ et $1\to 2\to 3\to 2$.

> **Conclusion.** On a $(M^3)_{12}=\boxed{2}$.`,
    r`**Étape 1 — Écrire le coefficient du produit.**
Par définition du produit matriciel, pour $M^2=M\times M$,
$$(M^2)_{ij}=\sum_{k=1}^{n} m_{ik}m_{kj}.$$

**Étape 2 — Interpréter chaque terme.**
Le terme $m_{ik}m_{kj}$ compte les chemins de longueur $2$ allant de $i$ à $j$ en passant par le sommet intermédiaire $k$ : on choisit un arc de $i$ vers $k$, puis un arc de $k$ vers $j$. La somme sur $k$ comptabilise tous les intermédiaires possibles.

**Étape 3 — Éliminer les distracteurs.**
A est faux car le coefficient n'est pas un carré en général. C utilise $m_{jk}$ au lieu de $m_{kj}$, ce qui ne correspond pas au produit matriciel. D utilise la colonne $i$ au lieu de la ligne $i$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sum_k m_{ik}m_{kj}$ ».`,
    r`**Étape 1 — Écrire la matrice et calculer $M^2$.**
On a $M=\begin{pmatrix}0&1&1\\ 0&0&1\\ 1&0&0\end{pmatrix}$. Les colonnes sont $c_1=(0\,;\,0\,;\,1)$, $c_2=(1\,;\,0\,;\,0)$ et $c_3=(1\,;\,1\,;\,0)$.
Ligne $1$ $(0\,;\,1\,;\,1)$ : produit scalaire avec $c_1$, $c_2$, $c_3$ donne $1$, $0$, $1$.
Ligne $2$ $(0\,;\,0\,;\,1)$ : on obtient $1$, $0$, $0$.
Ligne $3$ $(1\,;\,0\,;\,0)$ : on obtient $0$, $1$, $1$.
Ainsi
$$M^2=\begin{pmatrix}1&0&1\\ 1&0&0\\ 0&1&1\end{pmatrix}.$$

**Étape 2 — Sommer tous les coefficients.**
La somme de tous les coefficients de $M^2$ vaut
$$(1+0+1)+(1+0+0)+(0+1+1)=2+1+2=5.$$

**Étape 3 — Éliminer les distracteurs.**
Les valeurs $4$, $6$ et $7$ ne correspondent pas à la somme trouvée. Seule la proposition B donne $5$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Relier les chemins fermés à la trace.**
Les chemins fermés de longueur $3$ partant d'un sommet $i$ sont comptés par $(M^3)_{ii}$. Leur nombre total est donc $\operatorname{Tr}(M^3)$.

**Étape 2 — Calculer $M^2$ puis $M^3$.**
La matrice $M$ est la matrice d'adjacence du triangle orienté dans les deux sens. Chaque sommet a $2$ voisins sortants. On calcule
$$M^2=\begin{pmatrix}2&1&1\\ 1&2&1\\ 1&1&2\end{pmatrix}.$$
Puis, pour la diagonale de $M^3=M^2M$, on a par exemple
$$(M^3)_{11}=2\times 0+1\times 1+1\times 1=2.$$
Par symétrie, $(M^3)_{22}=(M^3)_{33}=2$.

**Étape 3 — Sommer et vérifier.**
$$\operatorname{Tr}(M^3)=2+2+2=6.$$
On peut aussi énumérer : depuis chaque sommet, il y a exactement $2$ façons de faire un tour complet de longueur $3$ (sens horaire ou antihoraire), soit $3\times 2=6$.

> **Conclusion.** Il y a $\boxed{6}$ chemins fermés de longueur $3$.`,
    r`**Étape 1 — Compter les chemins de longueur $2$ par intermédiaire.**
Un chemin de longueur $2$ est un triplet $i\to k\to j$. Pour un intermédiaire $k$ fixé, on choisit un arc entrant dans $k$ (il y en a $d^-(k)$) puis un arc sortant de $k$ (il y en a $d^+(k)$). Le nombre total de chemins de longueur $2$ est donc
$$\sum_k d^-(k)\,d^+(k).$$

**Étape 2 — Lire les degrés dans la matrice.**
La matrice est $M=\begin{pmatrix}0&2&1\\ 1&0&1\\ 0&1&0\end{pmatrix}$.
Degrés sortants (sommes des lignes) : $d^+(1)=3$, $d^+(2)=2$, $d^+(3)=1$.
Degrés entrants (sommes des colonnes) : $d^-(1)=1$, $d^-(2)=3$, $d^-(3)=2$.

**Étape 3 — Calculer la somme.**
$$\sum_k d^-(k)d^+(k)=1\times 3+3\times 2+2\times 1=3+6+2=11.$$

> **Conclusion.** Il y a $\boxed{11}$ chemins de longueur $2$ au total.`,
    r`**Étape 1 — Écrire $M$ et ses colonnes.**
On a $M=\begin{pmatrix}0&1&1\\ 1&0&1\\ 0&1&0\end{pmatrix}$. Ses colonnes sont $c_1=(0\,;\,1\,;\,0)$, $c_2=(1\,;\,0\,;\,1)$ et $c_3=(1\,;\,1\,;\,0)$.

**Étape 2 — Calculer $M^2$.**
Ligne $1$ $(0\,;\,1\,;\,1)$ : produits scalaires avec $c_1,c_2,c_3$ : $1$, $1$, $1$.
Ligne $2$ $(1\,;\,0\,;\,1)$ : $0$, $2$, $1$.
Ligne $3$ $(0\,;\,1\,;\,0)$ : $1$, $0$, $1$.
Donc
$$M^2=\begin{pmatrix}1&1&1\\ 0&2&1\\ 1&0&1\end{pmatrix}.$$

**Étape 3 — Calculer $M^3=M^2M$ et sommer.**
Ligne $1$ de $M^2$ $(1\,;\,1\,;\,1)$ : $(1\,;\,2\,;\,2)$.
Ligne $2$ $(0\,;\,2\,;\,1)$ : $(2\,;\,1\,;\,2)$.
Ligne $3$ $(1\,;\,0\,;\,1)$ : $(0\,;\,2\,;\,1)$.
La somme de tous les coefficients de $M^3$ vaut $(1+2+2)+(2+1+2)+(0+2+1)=5+5+3=13$.

> **Conclusion.** Il y a $\boxed{13}$ chemins de longueur $3$ au total.`,
    r`**Étape 1 — Vérifier A et B.**
$M^0$ est la matrice identité : A est vraie. Le coefficient $(M^2)_{ij}$ compte par définition les chemins de longueur $2$ de $i$ vers $j$ : B est vraie.

**Étape 2 — Vérifier D.**
La somme de la ligne $i$ de $M^k$ est $\sum_j (M^k)_{ij}$, qui additionne les chemins de longueur $k$ partant de $i$ et arrivant à n'importe quel sommet $j$. D est vraie.

**Étape 3 — Réfuter C.**
$\operatorname{Tr}(M^k)$ est la somme des coefficients diagonaux de $M^k$ : il ne compte que les chemins fermés de longueur $k$, et non tous les chemins de longueur $k$. Le nombre total de chemins est la somme de tous les coefficients de $M^k$. C est donc l'affirmation fausse.

> **Conclusion.** La proposition fausse est la proposition C : « $\operatorname{Tr}(M^k)$ est le nombre total de chemins de longueur $k$. ».`,
    r`**Étape 1 — Vérifier A.**
Dans un graphe pondéré, chaque arc porte un poids. Le poids d'un chemin est défini comme le produit des poids des arcs qui le constituent : A est vraie.

**Étape 2 — Vérifier B.**
Par définition, $(W^k)_{ij}$ est la somme des poids de tous les chemins de longueur $k$ allant de $i$ vers $j$, le poids d'un chemin étant le produit des poids de ses arcs. On le retrouve par la formule du produit matriciel, le produit des poids apparaissant naturellement. B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : le poids d'un chemin est un produit, pas une somme (sauf pour les chemins de longueur $1$). D est fausse : comme pour toute matrice, $W^0$ est la matrice identité, donc $(W^0)_{ij}=0$ lorsque $i\neq j$.

> **Conclusion.** La bonne réponse est la proposition A : « Dans un graphe pondéré, le poids d'un chemin est le produit des poids des arcs qui le composent. » et la proposition B : « $(W^k)_{ij}$ est la somme des poids des chemins de longueur $k$ allant de $i$ vers $j$. ».`,
    r`**Étape 1 — Recenser les chemins de longueur $3$ de $1$ vers $1$.**
Les arcs sont $1\to 2$ (poids $2$), $1\to 3$ (poids $1$), $2\to 1$ (poids $3$) et $3\to 2$ (poids $1$).
Un chemin de longueur $3$ de $1$ vers $1$ doit partir de $1$ et revenir à $1$. Essayons les départs : $1\to 2\to 1$ revient en $1$ en $2$ étapes, puis le troisième arc mène à $2$ ou $3$, pas à $1$. En revanche, $1\to 3\to 2\to 1$ revient bien à $1$.

**Étape 2 — Calculer le poids de ce chemin.**
Le poids est le produit des poids des trois arcs :
$$1\times 1\times 3=3.$$

**Étape 3 — Vérifier par le produit matriciel.**
On calcule $W^2$ : sa première ligne est $(6\,;\,1\,;\,0)$, donc $(W^2)_{12}=1$. Puis $(W^3)_{11}=(W^2)_{11}w_{11}+(W^2)_{12}w_{21}+(W^2)_{13}w_{31}=6\times 0+1\times 3+0\times 0=3$.

> **Conclusion.** La somme des poids des chemins de longueur $3$ allant de $1$ à $1$ est « 3 ».`,
    r`**Étape 1 — Compter les chemins partant d'un sommet fixé.**
Dans le graphe orienté complet sans boucle à $4$ sommets, chaque sommet est relié à chacun des $3$ autres par un arc. Pour construire un chemin de longueur $3$ partant d'un sommet donné, on choisit à chaque étape l'un des $3$ autres sommets. Il y a donc
$$3^3=27$$
chemins de longueur $3$ partant de ce sommet.

**Étape 2 — Multiplier par le nombre de départs.**
Il y a $4$ sommets de départ possibles, donc le nombre total de chemins de longueur $3$ vaut
$$4\times 27=108.$$

**Étape 3 — Contrôler avec la matrice.**
La matrice d'adjacence est $M=J-I_4$. Chaque ligne de $M$ a pour somme $3$, et par récurrence chaque ligne de $M^3$ a pour somme $3^3=27$. La somme de tous les coefficients de $M^3$ vaut donc $4\times 27=108$.

> **Conclusion.** Il y a $\boxed{108}$ chemins de longueur $3$ au total.`,
  ],
  "exp-matrices-p11-s5": [
    r`**Étape 1 — Rappeler la règle des chemins.**
Pour la matrice d'adjacence $M$ d'un graphe, le coefficient $(M^k)_{ij}$ compte le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. Pour $k=2$, $(M^2)_{ij}$ compte donc les chemins formés de deux arcs successifs $i\to k\to j$.

**Étape 2 — Éliminer les distracteurs.**
A décrit le coefficient $(M)_{ij}$ de $M$ elle-même, c'est-à-dire les chemins de longueur $1$, pas ceux de $M^2$. C inverse le sens du trajet : il s'agit de $i$ vers $j$, et non de $j$ vers $i$ (les deux nombres coïncident seulement dans un graphe symétrique). D n'a pas de sens : le nombre de chemins ne se réduit pas au nombre de sommets intermédiaires.

**Étape 3 — Conclure.**
Seule la proposition B traduit correctement $(M^2)_{ij}$.

> **Conclusion.** La bonne réponse est la proposition B : « Le nombre de chemins de longueur $2$ allant de $i$ vers $j$. ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 0\times0+1\times1 & 0\times1+1\times0 \\ 1\times0+0\times1 & 1\times1+0\times0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$

**Étape 2 — Lire le coefficient.**
Le coefficient $(1,2)$ de $M^2$ est $0$.

**Étape 3 — Interpréter.**
Les chemins de longueur $2$ partant du sommet $1$ sont $1\to2\to1$ (le seul possible, car il n'y a pas de boucle). Aucun chemin de longueur $2$ ne va de $1$ vers $2$, ce qui confirme le coefficient nul.

> **Conclusion.** Le coefficient $(1,2)$ de $M^2$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la règle du total.**
Le nombre total de chemins de longueur $1$ partant du sommet $i$ est la somme de la ligne $i$ de $M^1=M$. Chaque coefficient $m_{ij}$ de cette ligne compte les arcs allant de $i$ vers $j$.

**Étape 2 — Lire la ligne $2$ de $M$.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$, la ligne $2$ est $(1\ 0\ 0)$.

**Étape 3 — Sommer.**
$$1+0+0=1.$$
Le sommet $2$ possède donc un seul arc sortant, l'arc $2\to1$.

> **Conclusion.** Le nombre total de chemins de longueur $1$ partant du sommet $2$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la convention des puissances.**
Pour toute matrice d'adjacence $M$ d'un graphe à $n$ sommets, on pose $M^0=I_n$, la matrice identité d'ordre $n$.

**Étape 2 — Lire le coefficient.**
Le coefficient $(i,j)$ de $I_n$ vaut $1$ si $i=j$ et $0$ si $i\neq j$. Ici $i\neq j$, donc $(M^0)_{ij}=0$. On peut aussi l'interpréter ainsi : un chemin de longueur $0$ ne relie un sommet qu'à lui-même.

**Étape 3 — Conclure.**
La réponse est le nombre $0$.

> **Conclusion.** Pour $i\neq j$, on a $(M^0)_{ij}=0$ : la réponse est 0.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}.$$
Par exemple, $(M^2)_{2,2}=m_{21}m_{12}+m_{22}m_{22}+m_{23}m_{32}=1\times1+0\times0+1\times1=2$.

**Étape 2 — Sommer la ligne $2$.**
La ligne $2$ de $M^2$ est $(0\ 2\ 0)$, de somme $0+2+0=2$. Il y a donc $2$ chemins de longueur $2$ partant du sommet $2$ : $2\to1\to2$ et $2\to3\to2$.

**Étape 3 — Conclure.**
Le nombre total de chemins de longueur $2$ partant du sommet $2$ vaut $2$.

> **Conclusion.** Le nombre total de chemins de longueur $2$ partant du sommet $2$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule du produit.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$, le coefficient $(1,1)$ de $M^2$ vaut
$$(M^2)_{1,1}=\sum_{k=1}^{3} m_{1k}m_{k1}=m_{11}m_{11}+m_{12}m_{21}+m_{13}m_{31}.$$

**Étape 2 — Calculer.**
On lit $m_{11}=0$, $m_{12}=1$, $m_{13}=1$, $m_{21}=1$ et $m_{31}=1$, donc
$$(M^2)_{1,1}=0\times0+1\times1+1\times1=2.$$

**Étape 3 — Interpréter.**
Les deux chemins de longueur $2$ partant du sommet $1$ et y revenant sont $1\to2\to1$ et $1\to3\to1$. Le résultat est cohérent.

> **Conclusion.** Le coefficient $(1,1)$ de $M^2$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la formule du coefficient diagonal.**
Pour la matrice $M$ de l'étoile à cinq sommets, de centre $1$ :
$$(M^2)_{1,1}=\sum_{k=1}^{5}m_{1k}m_{k1}=m_{12}m_{21}+m_{13}m_{31}+m_{14}m_{41}+m_{15}m_{51},$$
car $m_{11}=0$. Chaque autre sommet $k\in\{2,3,4,5\}$ vérifie $m_{1k}=1$ (arc du centre vers la feuille) et $m_{k1}=1$ (arc de la feuille vers le centre).

**Étape 2 — Calculer.**
$$(M^2)_{1,1}=1\times1+1\times1+1\times1+1\times1=4.$$

**Étape 3 — Interpréter.**
Les chemins de longueur $2$ partant de $1$ et revenant à $1$ sont $1\to2\to1$, $1\to3\to1$, $1\to4\to1$ et $1\to5\to1$ : il y en a bien $4$.

> **Conclusion.** Le coefficient $(1,1)$ de $M^2$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Interpréter les coefficients de $M^k$.**
Le coefficient $(M^k)_{ij}$ compte les chemins de longueur $k$ allant de $i$ vers $j$. Pour un sommet de départ $i$ fixé, les chemins de longueur $k$ partant de $i$ se répartissent selon leur sommet d'arrivée $j$ : il y en a $(M^k)_{i1}$ vers $1$, $(M^k)_{i2}$ vers $2$, et ainsi de suite.

**Étape 2 — Sommer la bonne ligne.**
Le nombre total de chemins de longueur $k$ partant de $i$ est donc
$$(M^k)_{i1}+(M^k)_{i2}+\cdots+(M^k)_{in},$$
c'est-à-dire la somme de la ligne $i$ de $M^k$.

**Étape 3 — Éliminer les distracteurs.**
B somme la colonne $i$, ce qui compte les chemins arrivant en $i$. C somme la ligne $i$ de $M$, donc seulement les chemins de longueur $1$. D ne garde que les chemins revenant au point de départ. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « À la somme de la ligne $i$ de $M^k$. ».`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la définition de la matrice d'adjacence : $m_{ij}$ est le nombre d'arcs allant de $i$ vers $j$. B est vraie : pour $k=1$, le total des chemins de longueur $1$ partant de $i$ est la somme de la ligne $i$ de $M^1=M$. D est la convention $M^0=I_n$.

**Étape 2 — Réfuter C.**
Le coefficient $(M^2)_{ij}$ compte les chemins de longueur $2$ allant de $i$ vers $j$, et non de $j$ vers $i$. Dans un graphe orienté non symétrique, ces deux nombres peuvent différer. C est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Le coefficient $(i,j)$ de $M$ est le nombre d'arcs allant de $i$ vers $j$. », la proposition B : « La somme de la ligne $i$ de $M$ est le nombre de chemins de longueur $1$ partant de $i$. » et la proposition D : « $M^0=I_n$. ».`,
    r`**Étape 1 — Calculer la première ligne de $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$, on a
$$(M^2)_{1,1}=0\times0+1\times1+1\times0=1,$$
$$(M^2)_{1,2}=0\times1+1\times0+1\times1=1,\qquad (M^2)_{1,3}=0\times1+1\times1+1\times0=1.$$
La ligne $1$ de $M^2$ est donc $(1\ 1\ 1)$.

**Étape 2 — Sommer la ligne $1$.**
$1+1+1=3$. Il y a donc $3$ chemins de longueur $2$ partant du sommet $1$ : $1\to2\to1$, $1\to2\to3$ et $1\to3\to2$.

**Étape 3 — Conclure.**
Le nombre total de chemins de longueur $2$ partant du sommet $1$ vaut $3$.

> **Conclusion.** Le nombre total de chemins de longueur $2$ partant du sommet $1$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}.$$
En effet, $(M^2)_{1,1}=m_{12}m_{21}+m_{13}m_{31}=1+1=2$ et $(M^2)_{2,2}=m_{21}m_{12}=1$.

**Étape 2 — Calculer $M^3=M^2M$.**
La première ligne de $M^3$ s'obtient en multipliant la première ligne $(2\ 0\ 0)$ de $M^2$ par $M$ :
$$(M^3)_{1,2}=2\times m_{12}+0\times m_{22}+0\times m_{32}=2\times1=2.$$

**Étape 3 — Interpréter.**
Les deux chemins de longueur $3$ allant de $1$ à $2$ sont $1\to2\to1\to2$ et $1\to3\to1\to2$.

> **Conclusion.** Le coefficient $(1,2)$ de $M^3$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}.$$
Par exemple, $(M^2)_{1,1}=m_{12}m_{21}+m_{13}m_{31}=1+1=2$ et $(M^2)_{1,2}=m_{11}m_{12}+m_{12}m_{22}+m_{13}m_{32}=0+0+1=1$.

**Étape 2 — Calculer la première ligne de $M^3$.**
La ligne $1$ de $M^3$ est le produit de la ligne $1$ $(2\ 1\ 1)$ de $M^2$ par $M$ :
$$(M^3)_{1,1}=2\times0+1\times1+1\times1=2,$$
$$(M^3)_{1,2}=2\times1+1\times0+1\times1=3,\qquad (M^3)_{1,3}=2\times1+1\times1+1\times0=3.$$

**Étape 3 — Sommer la ligne $1$.**
$2+3+3=8$. Le total des chemins de longueur $3$ partant du sommet $1$ vaut donc $8$. A donne $6$, C donne $9$ et D donne $12$ : seule la valeur $8$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & x \\ 1 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 0 & x \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & x \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} x & 0 \\ 0 & x \end{pmatrix}=xI_2.$$

**Étape 2 — Calculer $M^3$.**
$$M^3=M^2M=xI_2\begin{pmatrix} 0 & x \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 0 & x^2 \\ x & 0 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1,2)$.**
Le coefficient $(1,2)$ de $M^3$ vaut $x^2$. On peut le vérifier directement : $(M^3)_{1,2}=(M^2)_{11}m_{12}+(M^2)_{12}m_{22}=x\times x+0\times0=x^2$.

> **Conclusion.** Le coefficient $(1,2)$ de $M^3$ est $\boxed{x^2}$.`,
    r`**Étape 1 — Écrire le produit matriciel.**
Par définition du produit de matrices, le coefficient $(i,j)$ de $M^2$ est
$$(M^2)_{ij}=\sum_{k} (M)_{ik}(M)_{kj}=\sum_k m_{ik}m_{kj}.$$

**Étape 2 — Interpréter chaque terme.**
Le produit $m_{ik}m_{kj}$ compte les chemins $i\to k\to j$ passant par le sommet intermédiaire $k$ : $m_{ik}$ choix du premier arc, $m_{kj}$ choix du second. En sommant sur $k$, on obtient tous les chemins de longueur $2$ allant de $i$ à $j$.

**Étape 3 — Éliminer les distracteurs.**
A somme $m_{ik}m_{jk}$ (deux arcs arrivant en $k$), ce qui ne correspond pas au produit matriciel. B donne $m_{ij}^2$, qui ne tient pas compte des sommets intermédiaires. D somme $m_{ki}m_{kj}$ (deux arcs partant de $k$). Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sum_k m_{ik}m_{kj}$ ».`,
    r`**Étape 1 — Se demander si l'égalité est générale.**
$M$ est la matrice d'adjacence d'un graphe orienté. Rien n'oblige le graphe à être symétrique : on peut avoir un arc de $i$ vers $j$ sans avoir l'arc de $j$ vers $i$.

**Étape 2 — Chercher un contre-exemple.**
Prenons le graphe orienté à trois sommets ayant pour seuls arcs $1\to2$ et $2\to3$. Sa matrice est $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$. Alors $(M^2)_{1,3}=1$ (chemin $1\to2\to3$), mais $(M^2)_{3,1}=0$ (aucun arc ne part du sommet $3$).

**Étape 3 — Conclure.**
L'égalité n'est donc pas vraie pour tout graphe : la réponse est non.

> **Conclusion.** L'égalité $(M^2)_{ij}=(M^2)_{ji}$ n'est pas vraie pour tout graphe : la réponse est non.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$, on obtient
$$M^2=\begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 2 & 1 & 1 \\ 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}.$$
Par exemple, $(M^2)_{2,2}=m_{21}m_{12}+m_{23}m_{32}=1\times1+1\times1=2$.

**Étape 2 — Calculer le coefficient $(2,3)$ de $M^3$.**
La ligne $2$ de $M^2$ est $(0\ 2\ 1\ 1)$ et la colonne $3$ de $M$ est $(1\ 1\ 0\ 1)$. Donc
$$(M^3)_{2,3}=0\times1+2\times1+1\times0+1\times1=3.$$

**Étape 3 — Interpréter.**
Il y a $3$ chemins de longueur $3$ allant du sommet $2$ au sommet $3$. On peut les retrouver à la main en suivant les arcs du graphe.

> **Conclusion.** Le coefficient $(2,3)$ de $M^3$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 0 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $M^3$ puis $M^4$.**
$$M^3=M^2M=\begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix},\qquad M^4=M^3M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}.$$

**Étape 3 — Sommer tous les coefficients de $M^4$.**
Le nombre total de chemins de longueur $4$ dans le graphe est la somme de tous les coefficients de $M^4$ :
$$(0+1+1)+(1+1+1)+(1+2+1)=2+3+4=9.$$

> **Conclusion.** Le nombre total de chemins de longueur $4$ dans le graphe vaut $\boxed{9}$.`,
    r`**Étape 1 — Rappeler la signification de $(M^k)_{ij}$.**
Le coefficient $(M^k)_{ij}$ compte le nombre de chemins de longueur $k$ allant du sommet $i$ vers le sommet $j$. C'est un entier naturel.

**Étape 2 — Interpréter l'égalité $(M^k)_{ij}=0$.**
Dire que ce nombre est nul signifie qu'il n'existe aucun chemin de longueur $k$ allant de $i$ vers $j$.

**Étape 3 — Éliminer les distracteurs.**
A confond longueur $k$ et longueur $1$ : $(M^k)_{ij}=0$ n'interdit pas un arc direct si $k\ge2$. B est absurde : un nombre de chemins nul ne signifie pas qu'il y en a $k$. C est faux : $i$ et $j$ peuvent être distincts sans qu'aucun chemin de longueur $k$ ne les relie. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Il n'y a aucun chemin de longueur $k$ allant de $i$ vers $j$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A est la convention $M^0=I_n$ : le coefficient vaut $1$ sur la diagonale et $0$ ailleurs. B est la règle du total : le nombre de chemins de longueur $k$ partant de $i$ s'obtient en sommant la ligne $i$ de $M^k$. A et B sont vraies.

**Étape 2 — Réfuter C.**
C affirme que $M^2$ est toujours symétrique. C'est faux pour un graphe orienté : avec les seuls arcs $1\to2$ et $2\to3$, on a $(M^2)_{13}=1$ (chemin $1\to2\to3$) mais $(M^2)_{31}=0$. C est fausse.

**Étape 3 — Réfuter D.**
D inverse le sens du trajet : $(M^k)_{ij}$ compte les chemins de $i$ vers $j$, et non de $j$ vers $i$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $(M^0)_{ij}=1$ si $i=j$ et $(M^0)_{ij}=0$ si $i\neq j$. » et la proposition B : « Le nombre de chemins de longueur $k$ partant du sommet $i$ est la somme de la ligne $i$ de $M^k$. ».`,
    r`**Étape 1 — Calculer $M^2$.**
Pour $M=\begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$ :
$$M^2=\begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}.$$
En effet, $(M^2)_{1,1}=m_{12}m_{21}+m_{14}m_{41}=1+1=2$ et $(M^2)_{1,2}=m_{11}m_{12}+m_{13}m_{32}+m_{14}m_{42}=0$.

**Étape 2 — Sommer tous les coefficients.**
Chaque ligne de $M^2$ a pour somme $4$. Il y a quatre lignes, donc le total est
$$4\times4=16.$$

**Étape 3 — Interpréter.**
Chaque sommet a deux voisins, et chacun de ces voisins a lui-même deux voisins : il y a $2\times2=4$ chemins de longueur $2$ partant de chaque sommet, donc $4\times4=16$ au total.

> **Conclusion.** Le nombre total de chemins de longueur $2$ dans ce graphe vaut $\boxed{16}$.`,
  ],
};
