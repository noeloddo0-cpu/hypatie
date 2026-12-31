import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-markov (Chaînes de Markov et marches aléatoires). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-graphes-markov-p4-s0": [
    { title: r`Somme des probabilités des arcs sortants`, prompt: r`Dans un graphe probabiliste, pour chaque sommet $i$, la somme des probabilités des arcs sortant de $i$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`le nombre de sommets du graphe`, r`un nombre qui dépend du sommet $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité de la boucle manquante`, prompt: r`Un graphe probabiliste possède trois sommets. Depuis le sommet $1$, il y a un arc vers $2$ de probabilité $0{,}35$, un arc vers $3$ de probabilité $0{,}25$ et une boucle sur $1$ de probabilité $p$. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Vocabulaire de l'arc qui revient au départ`, prompt: r`Dans un graphe probabiliste, comment appelle-t-on un arc qui part d'un sommet $i$ et arrive sur ce même sommet $i$ ?`, type: "short", answer: { type: "short", accepted: ["boucle", "une boucle"] }, difficulty: 1 },
    { title: r`Intervalle des probabilités d'un arc`, prompt: r`La probabilité $a_{ij}$ associée à un arc $i \to j$ d'un graphe probabiliste appartient à :`, type: "qcm", options: [r`$[-1\,;\,1]$`, r`$]0\,;\,1[$`, r`$[0\,;\,1]$`, r`$\{0\,;\,1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reconnaître des graphes probabilistes`, prompt: r`Parmi les descriptions suivantes, cocher celles qui définissent un graphe probabiliste.`, type: "multi", options: [r`3 sommets ; de 1 : vers 2 ($0{,}5$) et vers 3 ($0{,}5$) ; de 2 : boucle ($1$) ; de 3 : vers 1 ($0{,}4$) et vers 2 ($0{,}6$).`, r`2 sommets ; de 1 : vers 2 ($0{,}7$) ; de 2 : vers 1 ($0{,}2$) et boucle ($0{,}7$).`, r`2 sommets ; de 1 : boucle ($0{,}6$) et vers 2 ($0{,}4$) ; de 2 : vers 1 ($0{,}3$) et boucle ($0{,}7$).`, r`3 sommets ; de 1 : vers 2 ($0{,}8$) ; de 2 : vers 3 ($0{,}5$) ; de 3 : vers 1 ($0{,}2$) et vers 2 ($0{,}7$).`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Boucle d'un sommet à quatre issues`, prompt: r`Un graphe probabiliste à quatre sommets vérifie : depuis le sommet $1$, les arcs vers $2$, $3$ et $4$ ont pour probabilités respectives $0{,}22$, $0{,}31$ et $0{,}19$, et la boucle sur $1$ a pour probabilité $p$. Calculer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.28 }, difficulty: 2 },
    { title: r`Traitement d'un arc de probabilité nulle`, prompt: r`Dans un graphe probabiliste, que fait-on d'un arc dont la probabilité est nulle ?`, type: "qcm", options: [r`On le dessine en pointillés.`, r`On ne le dessine pas.`, r`On le dessine en lui donnant le poids $0$.`, r`On le remplace par une boucle sur le sommet d'origine.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme de tous les arcs d'un graphe à quatre sommets`, prompt: r`Dans un graphe probabiliste à $4$ sommets, quelle est la somme des probabilités de tous les arcs du graphe, boucles comprises ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Probabilité commune en fonction du nombre de sommets`, prompt: r`Un graphe probabiliste possède $r$ sommets, où $r \ge 2$. Depuis chaque sommet, il n'y a pas de boucle et tous les arcs sortants ont la même probabilité $p$. Exprimer $p$ en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "1/(r-1)", variable: "r" }, difficulty: 3 },
    { title: r`Vrai ou faux sur les graphes probabilistes`, prompt: r`Cocher les affirmations vraies concernant les graphes probabilistes.`, type: "multi", options: [r`La somme des probabilités des arcs entrants en un sommet vaut toujours $1$.`, r`Un sommet peut porter une boucle de probabilité non nulle.`, r`Les arcs de probabilité nulle ne sont pas dessinés.`, r`Il existe forcément un arc entre deux sommets distincts.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Paramètre x sur un sommet à trois issues`, prompt: r`Depuis le sommet $2$ d'un graphe probabiliste, il n'y a ni boucle ni arc vers un autre sommet que $1$, $3$ et $4$. Les arcs sortants vont vers $1$ avec la probabilité $0{,}25$, vers $3$ avec la probabilité $2x$ et vers $4$ avec la probabilité $x$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Repérer le graphe qui n'est pas probabiliste`, prompt: r`Lequel de ces quatre graphes n'est pas un graphe probabiliste ?`, type: "qcm", options: [r`2 sommets ; de 1 : boucle $0{,}4$ et vers 2 $0{,}6$ ; de 2 : vers 1 $0{,}5$ et boucle $0{,}5$.`, r`2 sommets ; de 1 : vers 2 $1$ ; de 2 : vers 1 $0{,}3$ et boucle $0{,}7$.`, r`3 sommets ; de 1 : vers 2 $0{,}5$ et vers 3 $0{,}5$ ; de 2 : boucle $1$ ; de 3 : vers 1 $0{,}2$ et vers 2 $0{,}7$.`, r`3 sommets ; de 1 : boucle $0{,}3$ et vers 2 $0{,}7$ ; de 2 : vers 3 $1$ ; de 3 : vers 1 $0{,}4$ et boucle $0{,}6$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compter les arcs réellement dessinés`, prompt: r`Un graphe probabiliste à $4$ sommets vérifie : depuis chaque sommet, la boucle a pour probabilité $0{,}25$, deux arcs vers d'autres sommets ont chacun pour probabilité $0{,}375$, et le troisième arc sortant a une probabilité non précisée. Sachant que les arcs de probabilité nulle ne sont pas dessinés, combien d'arcs ce graphe comporte-t-il ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Rôle des boucles dans un graphe probabiliste`, prompt: r`Cocher les affirmations vraies concernant les boucles d'un graphe probabiliste.`, type: "multi", options: [r`Une boucle sur le sommet $i$ a pour probabilité $a_{ii}$.`, r`Une boucle a toujours une probabilité nulle.`, r`La probabilité d'une boucle compte dans la somme des probabilités des arcs sortant de son sommet.`, r`Un graphe probabiliste ne peut contenir aucune boucle.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Trajet en deux étapes sur un graphe à trois sommets`, prompt: r`Un graphe probabiliste à trois sommets est décrit ainsi : de $1$, vers $2$ ($0{,}3$) et vers $3$ ($0{,}7$) ; de $2$, vers $1$ ($0{,}6$) et boucle ($0{,}4$) ; de $3$, boucle ($0{,}1$) et vers $2$ ($0{,}9$). Un mobile part du sommet $1$. Quelle est la probabilité qu'il se trouve au sommet $3$ après exactement deux étapes ?`, type: "qcm", options: [r`$0{,}07$`, r`$0{,}1$`, r`$0{,}49$`, r`$0{,}63$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Boucle triple d'un graphe à deux sommets`, prompt: r`Un graphe probabiliste à deux sommets vérifie : depuis le sommet $1$, la probabilité de rester en $1$ est le triple de celle de passer en $2$ ; depuis le sommet $2$, la probabilité de passer en $1$ est le double de celle de rester en $2$. Quelle est la probabilité de rester en $2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 4 },
    { title: r`Graphe symétrique à quatre sommets`, prompt: r`Un graphe probabiliste à $4$ sommets est tel que, depuis chaque sommet, la boucle a pour probabilité $0{,}1$ et chacun des arcs vers les trois autres sommets a la même probabilité $p$. Calculer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 5 },
    { title: r`Somme des poids d'un graphe régulier à six sommets`, prompt: r`Un graphe probabiliste possède $6$ sommets. Chaque sommet est l'origine d'exactement $3$ arcs, tous de même probabilité. La somme des probabilités de tous les arcs du graphe vaut :`, type: "qcm", options: [r`$2$`, r`$3$`, r`$6$`, r`$18$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Graphe probabiliste sans arc entre les deux sommets`, prompt: r`Peut-il exister un graphe probabiliste à deux sommets $1$ et $2$ dont aucun arc ne relie $1$ à $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur les graphes probabilistes`, prompt: r`Cocher les affirmations vraies concernant les graphes probabilistes.`, type: "multi", options: [r`Dans un graphe probabiliste, la somme des probabilités des arcs sortant de chaque sommet vaut $1$.`, r`La somme des probabilités de tous les arcs d'un graphe probabiliste à $r$ sommets vaut $r$.`, r`Un graphe probabiliste contient forcément un arc entre deux sommets distincts.`, r`Une boucle peut avoir une probabilité strictement comprise entre $0$ et $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p4-s1": [
    { title: r`Lecture du coefficient $a_{ij}$`, prompt: r`Dans la matrice de transition d'un graphe probabiliste à $r$ sommets, le coefficient $a_{ij}$ situé en ligne $i$ et colonne $j$ représente :`, type: "qcm", options: [r`la probabilité de l'arc $j \to i$`, r`la probabilité de l'arc $i \to j$`, r`le nombre d'arcs allant de $i$ vers $j$`, r`la probabilité de rester sur le sommet $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité de transition lue dans une matrice`, prompt: r`Un graphe probabiliste à deux sommets a pour matrice de transition $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la probabilité de passer de l'état $2$ à l'état $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Reconnaître une matrice de transition`, prompt: r`Laquelle des matrices suivantes peut être la matrice de transition d'un graphe probabiliste à deux sommets ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}8 & 0{,}3 \\ 0{,}1 & 0{,}9 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}7 & 0{,}4 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient manquant d'une matrice de transition`, prompt: r`La matrice de transition d'un graphe probabiliste à trois sommets est $A = \begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}4 & x & 0{,}3 \end{pmatrix}$. Déterminer la valeur de $x$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Repérer des matrices stochastiques`, prompt: r`Cocher les matrices qui sont stochastiques.`, type: "multi", options: [r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}5 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0{,}3 & 0{,}7 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}2 & 0{,}9 \\ 0{,}4 & 0{,}4 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Lire un coefficient d'arc dans la matrice`, prompt: r`Un graphe probabiliste à trois sommets est décrit ainsi : de $1$, boucle $0{,}4$ et vers $2$ ($0{,}6$) ; de $2$, vers $1$ ($0{,}1$), boucle $0{,}4$ et vers $3$ ($0{,}5$) ; de $3$, vers $2$ ($0{,}8$) et boucle $0{,}2$. Dans la matrice de transition $A$ associée, quelle est la valeur du coefficient $a_{23}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Lignes ou colonnes de somme 1`, prompt: r`Dans la matrice de transition d'un graphe probabiliste, ce sont les éléments de chaque ... qui ont pour somme $1$.`, type: "qcm", options: [r`colonne`, r`ligne`, r`diagonale principale`, r`anti-diagonale`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient d'un carré de matrice de transition`, prompt: r`Soit $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ la matrice de transition d'un graphe probabiliste. Calculer le coefficient $(1,2)$ de la matrice $A^2$.`, type: "numeric", answer: { type: "numeric", value: 0.56 }, difficulty: 2 },
    { title: r`Vocabulaire des matrices à lignes de somme 1`, prompt: r`Une matrice carrée à coefficients positifs ou nuls dont chaque ligne a pour somme $1$ est dite ... Donner l'adjectif attendu.`, type: "short", answer: { type: "short", accepted: ["stochastique", "matrice stochastique"] }, difficulty: 3 },
    { title: r`Expression d'un coefficient de $A^2$`, prompt: r`Soit $x \in [0\,;\,1]$ et $A = \begin{pmatrix} 1-x & x \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Calculer le coefficient $(2,1)$ de la matrice $A^2$ et donner son expression développée et réduite en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "0.64-0.4*x", variable: "x" }, difficulty: 3 },
    { title: r`Produit de matrices à trois états`, prompt: r`On considère la matrice de transition $A = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Calculer le coefficient $(1,3)$ de la matrice $A^2$.`, type: "numeric", answer: { type: "numeric", value: 0.31 }, difficulty: 3 },
    { title: r`Repérer la matrice non stochastique`, prompt: r`Laquelle de ces matrices n'est pas une matrice stochastique ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}4 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}2 & 0{,}8 \\ 0{,}1 & 0{,}9 \end{pmatrix}$`, r`$\begin{pmatrix} 1{,}2 & -0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des coefficients d'un carré sans calcul`, prompt: r`Soit $A = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}4 & 0{,}2 & 0{,}4 \end{pmatrix}$ une matrice de transition. Sans calculer $A^2$, déterminer la somme de tous les coefficients de la matrice $A^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés de la matrice de transition`, prompt: r`Cocher les affirmations vraies concernant la matrice de transition $A$ d'un graphe probabiliste.`, type: "multi", options: [r`Tous les coefficients de $A$ sont positifs ou nuls.`, r`La somme des coefficients de chaque colonne de $A$ vaut $1$.`, r`La somme des coefficients de chaque ligne de $A$ vaut $1$.`, r`La matrice $A$ est nécessairement symétrique.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Matrice d'un cycle à trois sommets`, prompt: r`On considère la matrice $A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A$ est stochastique et son graphe associé est le cycle $1 \to 3 \to 2 \to 1$.`, r`$A$ n'est pas stochastique car ses coefficients diagonaux sont nuls.`, r`$A$ est stochastique et son graphe associé est le cycle $1 \to 2 \to 3 \to 1$.`, r`$A$ n'est pas stochastique car l'un de ses coefficients vaut $1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Cube d'une matrice de transition à deux états`, prompt: r`Soit $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Calculer le coefficient $(2,2)$ de la matrice $A^3$.`, type: "numeric", answer: { type: "numeric", value: 0.688 }, difficulty: 4 },
    { title: r`Coefficient de $A^2 + A$`, prompt: r`Soit $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ une matrice de transition. Calculer le coefficient $(1,2)$ de la matrice $A^2 + A$.`, type: "numeric", answer: { type: "numeric", value: 0.46 }, difficulty: 5 },
    { title: r`Opérations conservant le caractère stochastique`, prompt: r`Soit $A$ une matrice stochastique de taille $r \ge 2$ et $I_r$ la matrice identité. Laquelle des matrices suivantes est nécessairement stochastique ?`, type: "qcm", options: [r`$A - I_r$`, r`$2A$`, r`$A^2$`, r`$A^T$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Propriétés globales d'une matrice stochastique`, prompt: r`Soit $A$ une matrice stochastique de taille $2 \times 2$. Cocher les affirmations toujours vraies.`, type: "multi", options: [r`Tous les coefficients de $A$ appartiennent à l'intervalle $[0\,;\,1]$.`, r`La somme de tous les coefficients de $A$ vaut $2$.`, r`La somme des coefficients de chaque colonne de $A$ vaut $1$.`, r`La matrice $A$ est inversible.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Coefficient de $2A - A^2$`, prompt: r`Soit $A = \begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ et $B = 2A - A^2$. Calculer le coefficient $(1,1)$ de la matrice $B$.`, type: "numeric", answer: { type: "numeric", value: 0.09 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p4-s2": [
    { title: r`Interprétation du coefficient $a_{ij}$`, prompt: r`Pour une chaîne décrite par la matrice de transition $A = (a_{ij})$, le coefficient $a_{ij}$ est égal à :`, type: "qcm", options: [r`$\mathbb{P}(X_n = j \mid X_{n+1} = i)$`, r`$\mathbb{P}(X_{n+1} = j \mid X_n = i)$`, r`$\mathbb{P}(X_n = i \text{ et } X_{n+1} = j)$`, r`$\mathbb{P}(X_{n+1} = i \mid X_n = j)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité de rester dans l'état 2`, prompt: r`Une chaîne homogène à deux états a pour matrice de transition $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Sachant que le système est dans l'état $2$, quelle est la probabilité qu'il reste dans l'état $2$ à l'étape suivante ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Vocabulaire d'une loi de transition constante`, prompt: r`Comment qualifie-t-on une chaîne de Markov dont la loi de transition ne dépend pas de l'étape $n$ ? Donner l'adjectif.`, type: "short", answer: { type: "short", accepted: ["homogène"] }, difficulty: 1 },
    { title: r`Somme de la première colonne d'une matrice`, prompt: r`On considère $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'une chaîne à deux états. Quelle est la somme des coefficients de la première colonne de $A$ ?`, type: "qcm", options: [r`$0{,}9$`, r`$0$`, r`$1{,}1$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire les transitions d'une matrice à deux états`, prompt: r`Soit $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'une chaîne homogène. Cocher les affirmations vraies.`, type: "multi", options: [r`Depuis l'état $1$, on reste en $1$ avec la probabilité $0{,}8$.`, r`Depuis l'état $2$, on passe en $1$ avec la probabilité $0{,}3$.`, r`La somme des coefficients de la deuxième colonne vaut $1$.`, r`Depuis l'état $1$, on passe en $2$ avec la probabilité $0{,}3$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Retour au point de départ sur un triangle`, prompt: r`Un mobile se déplace sur les trois sommets d'un triangle : à chaque étape, il choisit au hasard, avec la même probabilité $\dfrac{1}{2}$, l'un des deux autres sommets. Sachant qu'il part du sommet $1$, quelle est la probabilité qu'il soit de nouveau au sommet $1$ après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Coefficient diagonal de la marche sur un triangle`, prompt: r`Un mobile se déplace sur les trois sommets d'un triangle : depuis chaque sommet, il rejoint chacun des deux autres sommets avec la probabilité $\dfrac{1}{2}$. Dans la matrice de transition $A$ de cette marche, que vaut le coefficient $a_{11}$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{3}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Transition en deux étapes vers l'état 2`, prompt: r`Soit $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ la matrice de transition d'une chaîne homogène. Calculer $\mathbb{P}(X_2 = 2 \mid X_0 = 1)$.`, type: "numeric", answer: { type: "numeric", value: 0.56 }, difficulty: 2 },
    { title: r`Interpréter une matrice de transition à trois états`, prompt: r`On considère la matrice $A = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0{,}1 & 0{,}1 & 0{,}8 \end{pmatrix}$ d'une chaîne homogène à trois états. Cocher les affirmations vraies.`, type: "multi", options: [r`Depuis l'état $1$, la probabilité de rester en $1$ vaut $0{,}5$.`, r`Depuis l'état $3$, la probabilité d'aller en $2$ vaut $0{,}8$.`, r`La somme des coefficients de la ligne $2$ vaut $1$.`, r`Depuis l'état $2$, la probabilité de rester en $2$ vaut $0{,}3$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Compléter une matrice de transition à deux états`, prompt: r`Dans une chaîne homogène à deux états, on sait que depuis l'état $1$ on passe en $2$ avec la probabilité $0{,}35$, et que depuis l'état $2$ on reste en $2$ avec la probabilité $0{,}6$. Quelle est la probabilité de rester en $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 3 },
    { title: r`Rester en 2 après deux étapes`, prompt: r`Une chaîne homogène à deux états a pour matrice de transition $A = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Un mobile part de l'état $2$. Quelle est la probabilité qu'il soit encore dans l'état $2$ après deux étapes ?`, type: "qcm", options: [r`$0{,}36$`, r`$0{,}6$`, r`$0{,}4$`, r`$0{,}1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retour au départ avec possibilité de rester`, prompt: r`Un mobile se déplace sur les trois sommets d'un triangle. Depuis chaque sommet, il reste sur place avec la probabilité $\dfrac{1}{4}$ et rejoint chacun des deux autres sommets avec la probabilité $\dfrac{3}{8}$. Quelle est la probabilité qu'il revienne à son point de départ après deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.34375 }, difficulty: 3 },
    { title: r`Deux étapes sur la marche du triangle`, prompt: r`Un mobile se déplace sur un triangle en choisissant à chaque étape l'un des deux autres sommets avec la probabilité $\dfrac{1}{2}$. Sa matrice de transition est $A = \begin{pmatrix} 0 & \dfrac{1}{2} & \dfrac{1}{2} \\ \dfrac{1}{2} & 0 & \dfrac{1}{2} \\ \dfrac{1}{2} & \dfrac{1}{2} & 0 \end{pmatrix}$. Que vaut le coefficient $(1,2)$ de $A^2$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{1}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Trois étapes d'une chaîne à deux états`, prompt: r`Soit $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'une chaîne homogène. Calculer $\mathbb{P}(X_3 = 1 \mid X_0 = 2)$.`, type: "numeric", answer: { type: "numeric", value: 0.444 }, difficulty: 4 },
    { title: r`Vrai ou faux sur l'interprétation probabiliste`, prompt: r`Cocher les affirmations vraies concernant l'interprétation probabiliste d'une chaîne homogène.`, type: "multi", options: [r`$a_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i)$.`, r`La ligne $i$ décrit le comportement du système lorsqu'il se trouve dans l'état $i$.`, r`Dans une chaîne homogène, la loi de transition dépend de l'étape $n$.`, r`La somme des coefficients de la colonne $j$ vaut $1$ pour tout $j$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Trois étapes vers l'état 1 d'une chaîne asymétrique`, prompt: r`Soit $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ la matrice de transition d'une chaîne homogène. Calculer $\mathbb{P}(X_3 = 1 \mid X_0 = 2)$.`, type: "numeric", answer: { type: "numeric", value: 0.666 }, difficulty: 4 },
    { title: r`Parité de la marche sur un carré`, prompt: r`Un mobile se déplace sur les quatre sommets d'un carré : depuis chaque sommet, il rejoint chacun des deux sommets voisins avec la probabilité $\dfrac{1}{2}$. Un mobile part du sommet $1$. Quelle est la probabilité qu'il soit de nouveau au sommet $1$ après exactement trois étapes ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{1}{4}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{3}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Quatre étapes vers l'état 2`, prompt: r`Soit $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ la matrice de transition d'une chaîne homogène. Calculer $\mathbb{P}(X_4 = 2 \mid X_0 = 1)$.`, type: "numeric", answer: { type: "numeric", value: 0.6496 }, difficulty: 5 },
    { title: r`Probabilités conditionnelles en deux étapes`, prompt: r`Soit $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'une chaîne homogène $(X_n)$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\mathbb{P}(X_1 = 2 \mid X_0 = 1) = 0{,}2$`, r`$\mathbb{P}(X_2 = 1 \mid X_0 = 1) = 0{,}7$`, r`$\mathbb{P}(X_2 = 1 \mid X_0 = 2) = 0{,}7$`, r`$\mathbb{P}(X_1 = 1 \mid X_0 = 2) = 0{,}3$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Existence d'une colonne de somme 0,5`, prompt: r`Peut-on trouver une matrice de transition à trois états dont une colonne a pour somme $0{,}5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p4-s3": [
    { title: r`Nature matricielle d'un état probabiliste`, prompt: r`Un état probabiliste sur $r$ états est une matrice :`, type: "qcm", options: [r`colonne à $r$ lignes dont les coefficients somment à $1$`, r`ligne à $r$ colonnes dont les coefficients somment à $1$`, r`carrée de taille $r \times r$ dont chaque ligne somme à $1$`, r`ligne à $r$ colonnes dont les coefficients somment à $r$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des coefficients d'un état probabiliste`, prompt: r`Quelle est la somme des coefficients d'un état probabiliste sur $5$ états ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe des coefficients d'un état probabiliste`, prompt: r`Un état probabiliste $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ peut-il posséder un coefficient strictement négatif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Reconnaître un état probabiliste sur trois états`, prompt: r`Parmi les matrices lignes suivantes, laquelle est un état probabiliste sur $3$ états ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}4 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}5 & -0{,}1 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire la probabilité d'un état dans une distribution`, prompt: r`On considère l'état probabiliste $P = \begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$ sur trois états. Quelle est la probabilité que le système soit dans l'état $2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Repérer plusieurs états probabilistes`, prompt: r`Cocher les matrices lignes qui sont des états probabilistes.`, type: "multi", options: [r`$\begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}3 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}5 & 0 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Coefficient manquant d'un état à quatre états`, prompt: r`Un état probabiliste sur quatre états est $P = \begin{pmatrix} 0{,}1 & 0{,}4 & x & 0{,}2 \end{pmatrix}$. Déterminer la valeur de $x$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Expression du troisième coefficient`, prompt: r`Soit $x$ un réel tel que $P = \begin{pmatrix} x & 2x & 1-3x \end{pmatrix}$ soit un état probabiliste sur trois états. Exprimer la probabilité du troisième état en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1-3*x", variable: "x" }, difficulty: 2 },
    { title: r`État certain $E_2$ sur quatre états`, prompt: r`On considère quatre états numérotés $1$, $2$, $3$, $4$. Quelle matrice ligne représente l'état probabiliste certain $E_2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 & 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}25 & 0{,}25 & 0{,}25 & 0{,}25 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés générales d'un état probabiliste`, prompt: r`Soit $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ un état probabiliste. Cocher les affirmations vraies.`, type: "multi", options: [r`Chaque coefficient $p_i$ est positif ou nul.`, r`La somme des coefficients vaut $1$.`, r`Chaque coefficient $p_i$ est inférieur ou égal à $1$.`, r`Au moins deux coefficients sont strictement positifs.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité du premier état d'une distribution`, prompt: r`Un état probabiliste sur trois états est $P = \begin{pmatrix} 2x & x & 0{,}25 \end{pmatrix}$. Quelle est la probabilité du premier état ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Probabilité de l'événement contraire`, prompt: r`Soit $P = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \end{pmatrix}$ un état probabiliste sur trois états. Quelle est la probabilité que le système ne soit pas dans l'état $1$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}2$`, r`$0{,}5$`, r`$0{,}8$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compléter une distribution à quatre états`, prompt: r`Un état probabiliste sur quatre états est $P = \begin{pmatrix} 0{,}15 & 0{,}25 & 0{,}35 & x \end{pmatrix}$. Déterminer $x$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Tester des états probabilistes à trois états`, prompt: r`Parmi les matrices lignes suivantes, cocher celles qui définissent un état probabiliste sur $3$ états.`, type: "multi", options: [r`$\begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}5 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}6 & 0{,}5 & -0{,}1 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}1 & 0{,}1 & 0{,}1 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Troisième coefficient en fonction de $x$`, prompt: r`Un état probabiliste sur trois états s'écrit $P = \begin{pmatrix} x & 3x & y \end{pmatrix}$. Exprimer $y$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1-4*x", variable: "x" }, difficulty: 4 },
    { title: r`Valeur commune dans un état équiprobable`, prompt: r`Un état probabiliste sur $r$ états possède tous ses coefficients égaux. Exprimer la valeur commune de ces coefficients en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "1/r", variable: "r" }, difficulty: 4 },
    { title: r`Coefficient égal à son carré dans une distribution`, prompt: r`Un état probabiliste sur trois états s'écrit $P = \begin{pmatrix} x & x^2 & 0{,}25 \end{pmatrix}$ avec $x > 0$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Distribution uniforme sur trois états`, prompt: r`Un état probabiliste sur trois états vérifie $p_1 = p_2 = p_3$. Quelle est la probabilité de l'état $2$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$\dfrac{1}{3}$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Synthèse sur les états probabilistes`, prompt: r`Cocher les affirmations vraies concernant les états probabilistes.`, type: "multi", options: [r`Un état probabiliste sur $4$ états peut avoir un coefficient égal à $1$.`, r`La somme des coefficients d'un état probabiliste sur $r$ états vaut $r$.`, r`Tous les coefficients d'un état probabiliste sont compris entre $0$ et $1$.`, r`L'état certain $E_1$ sur deux états est la matrice ligne $\begin{pmatrix} 1 & 0 \end{pmatrix}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Trois coefficients supérieurs au tiers`, prompt: r`Un état probabiliste sur trois états peut-il avoir ses trois coefficients strictement supérieurs à $\dfrac{1}{3}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p4-s4": [
    { title: r`Calculer l'état probabiliste suivant`, prompt: r`On considère l'état probabiliste $P_0 = \begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}$ et la matrice de transition $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quel est l'état probabiliste $P_1$ ?`, type: "qcm", options: [r`$(0{,}38\,;\,0{,}62)$`, r`$(0{,}50\,;\,0{,}44)$`, r`$(0{,}30\,;\,0{,}32)$`, r`$(0{,}62\,;\,0{,}38)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité d'être dans l'état 2 après un pas`, prompt: r`Un système a pour état initial $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et pour matrice de transition $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Quelle est la probabilité $p_{1,2}$ d'être dans l'état $2$ à l'étape $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Premier coefficient d'un produit à trois états`, prompt: r`Soit $P = \begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}5 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}6 & 0{,}2 \\ 0{,}1 & 0{,}1 & 0{,}8 \end{pmatrix}$. Calculer le premier coefficient $(PA)_1$ du produit $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.21 }, difficulty: 1 },
    { title: r`Formule d'évolution correcte`, prompt: r`Soit $P_n$ l'état probabiliste à l'étape $n$ (matrice ligne) et $A$ la matrice de transition. Quelle relation donne l'état probabiliste à l'étape $n+1$ ?`, type: "qcm", options: [r`$P_{n+1} = A P_n$`, r`$P_{n+1} = P_n A$`, r`$P_{n+1} = P_n + A$`, r`$P_{n+1} = A^{-1} P_n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Affirmations sur la formule $P_{n+1}=P_nA$`, prompt: r`Soit $P_n = \begin{pmatrix} p_{n,1} & \cdots & p_{n,r} \end{pmatrix}$ un état probabiliste et $A=(a_{ij})$ la matrice de transition. Cocher les affirmations vraies.`, type: "multi", options: [r`Le coefficient d'indice $j$ de $P_nA$ vaut $\sum_{i=1}^{r} p_{n,i}\,a_{ij}$.`, r`$P_n$ est multiplié à droite par $A$.`, r`On obtient $P_{n+1}$ en multipliant $P_n$ à gauche par $A$.`, r`Le coefficient d'indice $j$ de $P_nA$ ne dépend que de $p_{n,j}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Deux étapes successives de calcul`, prompt: r`On donne $P_0 = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. En calculant $P_1 = P_0A$ puis $P_2 = P_1A$, déterminer le deuxième coefficient $p_{2,2}$ de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.425 }, difficulty: 2 },
    { title: r`État probabiliste après un pas, avec une distribution mixte`, prompt: r`Un système se trouve initialement dans l'état $1$ avec probabilité $0{,}25$ et dans l'état $2$ avec probabilité $0{,}75$. Sa matrice de transition est $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Quel est l'état probabiliste $P_1$ ?`, type: "qcm", options: [r`$(0{,}525\,;\,0{,}475)$`, r`$(0{,}4\,;\,0{,}6)$`, r`$(0{,}475\,;\,0{,}525)$`, r`$(0{,}5\,;\,0{,}5)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Expression de $4(PA)_1$ en fonction de $p$`, prompt: r`Soit $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ où $p \in [0,1]$, et $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{4} & \frac{3}{4} \end{pmatrix}$. Donner l'expression de $4(PA)_1$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p+1", variable: "p" }, difficulty: 2 },
    { title: r`Côté de multiplication par la matrice de transition`, prompt: r`Soit $P_n$ une matrice ligne et $A$ la matrice de transition. Pour obtenir $P_{n+1} = P_nA$, de quel côté multiplie-t-on $P_n$ par $A$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["droite", "à droite"] }, difficulty: 3 },
    { title: r`Ingrédients de la démonstration du théorème`, prompt: r`Dans la démonstration de $P_{n+1}=P_nA$, on fixe un état $j$ et on décompose l'événement « être en $j$ à l'étape $n+1$ » selon l'état occupé à l'étape $n$. Cocher les affirmations vraies.`, type: "multi", options: [r`Les événements « être en $i$ à l'étape $n$ », pour $i=1,\dots,r$, forment un système complet d'événements.`, r`$a_{ij}$ est la probabilité de passer de l'état $i$ à l'état $j$ en une étape.`, r`Pour $i$ fixé, la somme des $a_{ij}$ sur tous les états $j$ vaut $1$.`, r`$P_n$ est une matrice colonne.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Distribution après trois étapes`, prompt: r`Une chaîne part de l'état $1$ : $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Sa matrice de transition est $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. En calculant $P_1$, $P_2$ puis $P_3$, déterminer la probabilité $p_{3,1}$ d'être dans l'état $1$ à l'étape $3$.`, type: "numeric", answer: { type: "numeric", value: 0.583 }, difficulty: 3 },
    { title: r`Troisième coefficient d'un produit à trois états`, prompt: r`Soit $P_0 = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}4 & 0{,}6 & 0 \\ 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}1 & 0{,}8 \end{pmatrix}$. Quelle est la valeur du troisième coefficient de $P_1 = P_0A$ ?`, type: "qcm", options: [r`$0{,}28$`, r`$0{,}47$`, r`$0{,}16$`, r`$0{,}25$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vérifier deux étapes d'évolution`, prompt: r`On donne $P_0 = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$P_1 = (0{,}55\,;\,0{,}45)$`, r`$p_{2,2} = 0{,}425$`, r`$P_2 = (0{,}425\,;\,0{,}575)$`, r`$p_{2,1} = 0{,}425$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Retrouver un coefficient de la matrice de transition`, prompt: r`Soit $P = \begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$ et $A = \begin{pmatrix} a & 1-a \\ 0{,}2 & 0{,}8 \end{pmatrix}$ où $a \in [0,1]$. On sait que le premier coefficient de $PA$ vaut $0{,}44$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 4 },
    { title: r`Expression de $4(PA)_2$ en fonction de $p$`, prompt: r`Soit $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ avec $p \in [0,1]$, et $A = \begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$. Donner l'expression de $4(PA)_2$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "2-p", variable: "p" }, difficulty: 4 },
    { title: r`Distribution initiale invariante en un pas`, prompt: r`Soit $a \in [0,1]$ et $P_0 = \begin{pmatrix} a & 1-a \end{pmatrix}$. La matrice de transition est $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Pour quelle valeur de $a$ a-t-on $P_1 = P_0$ ?`, type: "qcm", options: [r`$a = \frac{3}{7}$`, r`$a = \frac{1}{2}$`, r`$a = \frac{4}{7}$`, r`$a = \frac{1}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés du produit $PA$`, prompt: r`Soit $P = \begin{pmatrix} p_1 & p_2 \end{pmatrix}$ un état probabiliste et $A = \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$ une matrice stochastique. Cocher les affirmations vraies.`, type: "multi", options: [r`$(PA)_1 = p_1a_{11} + p_2a_{21}$`, r`$(PA)_2 = p_1a_{21} + p_2a_{22}$`, r`La somme des coefficients de $PA$ vaut $1$.`, r`Si $P_1 = P_0A$ et $P_2 = P_1A$, alors $P_2 = P_0A^2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Probabilité de retour après deux étapes, en fonction de $a$`, prompt: r`Une chaîne à deux états part de l'état $1$ : $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Sa matrice de transition est $A = \begin{pmatrix} a & 1-a \\ 1-a & a \end{pmatrix}$ avec $a \in [0,1]$. Donner l'expression de $p_{2,1}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "2*a^2-2*a+1", variable: "a" }, difficulty: 5 },
    { title: r`Évolution d'une marche à trois états`, prompt: r`Soit $P_0 = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}3 & 0{,}2 & 0{,}5 \\ 0{,}5 & 0{,}3 & 0{,}2 \end{pmatrix}$. Calculer $P_1 = P_0A$ puis $P_2 = P_1A$, et donner le premier coefficient $p_{2,1}$ de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.339 }, difficulty: 6 },
    { title: r`Formule des probabilités utilisée dans la démonstration`, prompt: r`Quelle formule des probabilités permet de justifier l'égalité $p_{n+1,j} = \sum_{i=1}^{r} p_{n,i}\,a_{ij}$ ? Répondre en deux mots.`, type: "short", answer: { type: "short", accepted: ["probabilités totales", "formule des probabilités totales"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p4-s5": [
    { title: r`Condition pour que $PA$ reste un état probabiliste`, prompt: r`Soit $P$ un état probabiliste. Quelle condition sur la matrice carrée $A$ garantit que $PA$ est encore un état probabiliste ?`, type: "qcm", options: [r`ses coefficients sont positifs et chaque ligne de $A$ somme à $1$`, r`chaque colonne de $A$ somme à $1$ et ses coefficients sont positifs ou nuls`, r`elle est inversible et son déterminant est non nul`, r`elle est symétrique et ses coefficients appartiennent à $[0,1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Stabilité de la somme : vrai ou faux`, prompt: r`Soit $P$ un état probabiliste et $A$ une matrice stochastique. L'affirmation « $PA$ est encore un état probabiliste » est-elle vraie ou fausse ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Premier coefficient d'un produit stochastique`, prompt: r`Soit $P = \begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}75 & 0{,}25 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. Calculer le premier coefficient $(PA)_1$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Étapes de la preuve de stabilité`, prompt: r`Soit $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ un état probabiliste et $A = (a_{ij})$ une matrice stochastique. Cocher les affirmations vraies.`, type: "multi", options: [r`Les coefficients de $PA$ sont positifs ou nuls, car ce sont des sommes de produits de nombres positifs ou nuls.`, r`On peut écrire $\sum_{j=1}^{r} (PA)_j = \sum_{i=1}^{r} p_i \left(\sum_{j=1}^{r} a_{ij}\right)$.`, r`La démonstration nécessite que les colonnes de $A$ somment à $1$.`, r`On obtient $\sum_{j=1}^{r} (PA)_j = \sum_{i=1}^{r} p_i = 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Justification de la simplification dans la somme`, prompt: r`Dans le calcul $\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i \sum_{j=1}^{r} a_{ij} = \sum_{i=1}^{r} p_i$, par quoi remplace-t-on $\sum_{j=1}^{r} a_{ij}$ ?`, type: "qcm", options: [r`par la somme des coefficients de $P$, qui vaut $1$`, r`par la somme de la colonne $i$ de $A$`, r`par $1$, car chaque ligne de $A$ somme à $1$`, r`par $0$, car les coefficients de $A$ se compensent`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul du troisième coefficient puis contrôle de la somme`, prompt: r`Soit $P = \begin{pmatrix} 0{,}1 & 0{,}2 & 0{,}7 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}2 & 0{,}6 & 0{,}2 \\ 0{,}1 & 0{,}4 & 0{,}5 \end{pmatrix}$. Calculer le troisième coefficient $(PA)_3$, puis vérifier que la somme des coefficients de $PA$ vaut $1$.`, type: "numeric", answer: { type: "numeric", value: 0.41 }, difficulty: 2 },
    { title: r`Repérer la matrice non stochastique`, prompt: r`Parmi les matrices suivantes, laquelle n'est pas stochastique ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}1 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}9 & 0{,}1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0{,}5 & 0{,}5 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés d'un produit calculé`, prompt: r`Soit $P = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$PA$ est un état probabiliste.`, r`La somme des coefficients de $PA$ vaut $1$.`, r`$(PA)_1 = 0{,}4$`, r`$PA$ n'est pas un état probabiliste car $A$ n'est pas symétrique.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Rendre une matrice stochastique`, prompt: r`Déterminer la valeur de $x$ pour que la matrice $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ x & 0{,}8 \end{pmatrix}$ soit stochastique.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Expression de $6(PA)_1$ en fonction de $p$`, prompt: r`Soit $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ avec $p \in [0,1]$, et $A = \begin{pmatrix} \frac{2}{3} & \frac{1}{3} \\ \frac{1}{6} & \frac{5}{6} \end{pmatrix}$. Donner l'expression de $6(PA)_1$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "3*p+1", variable: "p" }, difficulty: 3 },
    { title: r`Retrouver la distribution initiale à partir de $PA$`, prompt: r`Soit $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ un état probabiliste et $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}1 & 0{,}9 \end{pmatrix}$. On sait que le premier coefficient de $PA$ vaut $0{,}26$. Déterminer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Reconnaître les matrices stochastiques`, prompt: r`Cocher les matrices qui sont stochastiques.`, type: "multi", options: [r`$\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}5 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 1{,}2 & -0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Deux étapes d'évolution et stabilité de la somme`, prompt: r`Soit $P_0 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. En calculant $P_1 = P_0A$ puis $P_2 = P_1A$, déterminer le premier coefficient $p_{2,1}$ de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.608 }, difficulty: 4 },
    { title: r`Expression de $4(PA)_1$ avec une matrice symétrique`, prompt: r`Soit $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ avec $p \in [0,1]$, et $A = \begin{pmatrix} \frac{1}{4} & \frac{3}{4} \\ \frac{3}{4} & \frac{1}{4} \end{pmatrix}$. Donner l'expression de $4(PA)_1$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "3-2*p", variable: "p" }, difficulty: 4 },
    { title: r`Traduction matricielle de la formule des probabilités totales`, prompt: r`Soit $P$ un état probabiliste et $A$ une matrice stochastique. La multiplication à droite par $A$ transforme $P$ en distribution $PA$ : c'est la traduction matricielle de la formule des ... (compléter en deux mots).`, type: "short", answer: { type: "short", accepted: ["probabilités totales", "formule des probabilités totales"] }, difficulty: 4 },
    { title: r`Erreur dans un raisonnement de stabilité`, prompt: r`Un élève écrit : « Les coefficients de $PA$ sont positifs ou nuls, donc $PA$ est un état probabiliste. » Que manque-t-il à ce raisonnement ?`, type: "qcm", options: [r`Rien ne manque : la positivité des coefficients suffit pour que la somme vaille $1$.`, r`Il faut aussi vérifier que la somme des coefficients de $PA$ vaut $1$.`, r`Il faut aussi vérifier que $A$ est une matrice symétrique.`, r`Il faut aussi vérifier que la matrice $PA$ est inversible.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Deux étapes d'une marche à trois états`, prompt: r`Soit $P_0 = \begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}25 & 0{,}5 & 0{,}25 \\ 0{,}1 & 0{,}3 & 0{,}6 \\ 0{,}5 & 0{,}2 & 0{,}3 \end{pmatrix}$. Calculer $P_1 = P_0A$ puis $P_2 = P_1A$, et donner le premier coefficient $p_{2,1}$ de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.3135 }, difficulty: 5 },
    { title: r`Expression de $3(PA)_1$ en fonction de $p$`, prompt: r`Soit $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ avec $p \in [0,1]$, et $A = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \\ \frac{2}{3} & \frac{1}{3} \end{pmatrix}$. Donner l'expression de $3(PA)_1$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "2-p", variable: "p" }, difficulty: 5 },
    { title: r`Portée exacte du corollaire de stabilité`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Pour tout état probabiliste $P$ et toute matrice stochastique $A$, $PA$ est un état probabiliste.`, r`Si $P$ est un état probabiliste et $A$ une matrice quelconque, alors $PA$ est un état probabiliste.`, r`Les coefficients de $PA$ s'écrivent $(PA)_j = \sum_{i=1}^{r} p_i a_{ij}$.`, r`Pour toute matrice stochastique $A$, $\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i \sum_{j=1}^{r} a_{ij}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Produit par une matrice aux colonnes de somme 1`, prompt: r`Soit $P = \begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}$ et $A = \begin{pmatrix} 0{,}7 & 0{,}2 \\ 0{,}3 & 0{,}8 \end{pmatrix}$, dont les colonnes somment à $1$ mais pas les lignes. Calculer la somme des coefficients de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.94 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p4-s6": [
    { title: r`Premier coefficient du carré d'une matrice`, prompt: r`Soit $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Calculer le coefficient $(A^2)_{11}$.`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 1 },
    { title: r`Interprétation du coefficient $(A^k)_{ij}$`, prompt: r`Soit $A$ la matrice de transition d'un graphe probabiliste à $r$ états. Que représente le coefficient $(A^k)_{ij}$ pour $k \ge 1$ ?`, type: "qcm", options: [r`La probabilité de passer de l'état $i$ à l'état $j$ en exactement une étape, lue directement dans $A$.`, r`La probabilité d'aller de l'état $i$ à l'état $j$ en $k$ étapes.`, r`Le nombre de chemins de longueur $k$ reliant $i$ à $j$.`, r`La probabilité que $A^k$ soit une matrice stochastique.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Puissance d'une matrice stochastique`, prompt: r`Soit $A$ une matrice stochastique et $k$ un entier tel que $k \ge 1$. Que peut-on dire de $A^k$ ?`, type: "qcm", options: [r`Elle est stochastique seulement pour $k = 1$, car seul $A$ est donné au départ.`, r`Elle n'est jamais stochastique, sauf si $A$ est la matrice identité.`, r`Elle est stochastique pour tout entier $k \ge 1$.`, r`Elle est stochastique seulement lorsque $k$ est pair.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conséquences de la propriété des puissances`, prompt: r`Soit $A$ une matrice stochastique à $r$ états. Cocher les affirmations vraies.`, type: "multi", options: [r`Pour tout entier $k \ge 1$, la matrice $A^k$ est stochastique.`, r`Le coefficient $(A^2)_{ij}$ est la probabilité d'aller de $i$ à $j$ en deux étapes.`, r`Si $A$ est stochastique, alors $A^2$ l'est aussi.`, r`La somme de tous les coefficients de $A^2$ vaut $r^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nature d'une puissance de matrice stochastique`, prompt: r`Compléter : toute puissance $A^k$, avec $k \ge 1$, d'une matrice stochastique $A$ est encore une matrice ... .`, type: "short", answer: { type: "short", accepted: ["stochastique"] }, difficulty: 2 },
    { title: r`Second coefficient diagonal de $A^2$`, prompt: r`Soit $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Calculer le coefficient $(A^2)_{22}$.`, type: "numeric", answer: { type: "numeric", value: 0.74 }, difficulty: 2 },
    { title: r`Calcul d'un coefficient de $A^3$`, prompt: r`Soit $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}9 \end{pmatrix}$. En calculant $A^2$ puis $A^3 = A^2A$, déterminer le coefficient $(A^3)_{11}$.`, type: "numeric", answer: { type: "numeric", value: 0.562 }, difficulty: 2 },
    { title: r`Première ligne de $A^2$`, prompt: r`Soit $A = \begin{pmatrix} 0{,}4 & 0{,}6 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Quelle est la première ligne de la matrice $A^2$ ?`, type: "qcm", options: [r`$(0{,}33\,;\,0{,}67)$`, r`$(0{,}34\,;\,0{,}66)$`, r`$(0{,}16\,;\,0{,}42)$`, r`$(0{,}58\,;\,0{,}42)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vérifier le carré d'une matrice stochastique`, prompt: r`Soit $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$A^2 = \begin{pmatrix} 0{,}375 & 0{,}625 \\ 0{,}3125 & 0{,}6875 \end{pmatrix}$`, r`$(A^2)_{12} = 0{,}625$`, r`$(A^2)_{21} = 0{,}625$`, r`$A^2$ n'est pas stochastique car ses coefficients ne sont pas tous égaux.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Expression de $2(A^2)_{21}$ en fonction de $p$`, prompt: r`Soit $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ p & 1-p \end{pmatrix}$ avec $p \in [0,1]$. Donner l'expression de $2(A^2)_{21}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "3*p-2*p^2", variable: "p" }, difficulty: 3 },
    { title: r`Coefficient de $A^3$ par étapes`, prompt: r`Soit $A = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Calculer $A^2$, puis déterminer le coefficient $(A^3)_{22}$ de $A^3 = A^2A$.`, type: "numeric", answer: { type: "numeric", value: 0.412 }, difficulty: 3 },
    { title: r`Probabilité d'aller de 1 à 3 en deux étapes`, prompt: r`Soit $A = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}5 & 0{,}3 \\ 0 & 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'une chaîne à trois états. Que vaut la probabilité d'aller de l'état $1$ à l'état $3$ en deux étapes, c'est-à-dire $(A^2)_{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 3 },
    { title: r`Simplification dans la démonstration par récurrence`, prompt: r`Pour démontrer que $A^{k+1} = A^kA$ est stochastique, on écrit que la somme de la ligne $i$ de $A^{k+1}$ vaut $\sum_{j}\sum_{\ell}(A^k)_{i\ell}\,a_{\ell j}$. Quelle hypothèse permet de remplacer $\sum_{j} a_{\ell j}$ par $1$ ?`, type: "qcm", options: [r`le fait que les lignes de $A$ somment à $1$`, r`le fait que les colonnes de $A$ somment à $1$`, r`le fait que les lignes de $A^k$ somment à $1$`, r`le fait que la matrice $A^k$ est inversible`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés des puissances d'une matrice stochastique`, prompt: r`Soit $A$ une matrice stochastique à trois états. Cocher les affirmations vraies.`, type: "multi", options: [r`$A^2$ est une matrice stochastique.`, r`Pour tout entier $k \ge 1$, chaque ligne de $A^k$ a une somme égale à $1$.`, r`Le coefficient $(A^3)_{ij}$ est la probabilité d'aller de $i$ à $j$ en trois étapes.`, r`$A^k$ est stochastique seulement lorsque $k$ est pair.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Puissances d'une matrice à lignes identiques`, prompt: r`Soit $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$. Que vaut $A^k$ pour tout entier $k \ge 1$ ?`, type: "qcm", options: [r`$A^k = I_2$ pour tout $k \ge 1$`, r`$A^k = A$ pour tout $k \ge 1$`, r`$A^k = \frac{1}{2}A$ pour tout $k \ge 1$`, r`$A^2 = 0$ et donc $A^k = 0$ pour $k \ge 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Repérer une confusion sur les coefficients de $A^2$`, prompt: r`Un élève affirme : « Comme $A$ est stochastique, $A^2$ est stochastique, donc chaque coefficient de $A^2$ est supérieur ou égal à $\frac{1}{2}$. » Quelle est l'erreur commise ?`, type: "qcm", options: [r`Aucune : chaque coefficient de $A^2$ est bien supérieur ou égal à $\frac{1}{2}$.`, r`L'erreur est de croire que $A^2$ est définie : il faudrait considérer $A^3$.`, r`L'erreur est d'utiliser $A^2$ au lieu de $A$ : seule la matrice $A$ est stochastique.`, r`Il confond « la somme des coefficients d'une ligne vaut $1$ » avec « chaque coefficient vaut au moins $\frac{1}{2}$ » : les coefficients sont seulement positifs ou nuls.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les puissances`, prompt: r`Cocher les affirmations vraies concernant une matrice stochastique $A$ et ses puissances.`, type: "multi", options: [r`Pour tout entier $k \ge 1$, $A^k$ est stochastique.`, r`Si $A^2$ est stochastique, alors $A$ est nécessairement stochastique.`, r`Pour tout entier $k \ge 1$, chaque coefficient $(A^k)_{ij}$ appartient à $[0,1]$.`, r`Pour tous entiers $k,m \ge 1$, $A^kA^m = A^{k+m}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Coefficient de $A^3$ pour une marche à trois états`, prompt: r`Soit $A = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Calculer $A^2$, puis le coefficient $(A^3)_{23}$ de $A^3 = A^2A$.`, type: "numeric", answer: { type: "numeric", value: 0.397 }, difficulty: 5 },
    { title: r`Expression de $(A^2)_{12}$ en fonction de $p$`, prompt: r`Soit $A = \begin{pmatrix} p & 1-p \\ 1 & 0 \end{pmatrix}$ avec $p \in [0,1]$. Donner l'expression de $(A^2)_{12}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p-p^2", variable: "p" }, difficulty: 6 },
    { title: r`Raisonnement démontrant la stabilité des puissances`, prompt: r`Quel type de raisonnement permet de démontrer que toute puissance $A^k$ d'une matrice stochastique est stochastique ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["récurrence", "par récurrence"] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p5-s0": [
    { title: r`Signification de la propriété de Markov`, prompt: r`Pour une chaîne de Markov, la propriété de Markov signifie que :`, type: "qcm", options: [r`les états successifs sont indépendants les uns des autres`, r`l'état futur dépend uniquement de l'état présent, le passé n'apporte aucune information supplémentaire`, r`l'état futur dépend de tous les états passés`, r`la loi de transition change à chaque étape`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rester dans l'état 1`, prompt: r`Depuis l'état $1$ d'une chaîne de Markov à trois états, on passe à l'état $2$ avec la probabilité $0{,}3$ et à l'état $3$ avec la probabilité $0{,}55$. Quelle est la probabilité de rester dans l'état $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 1 },
    { title: r`Vocabulaire de la matrice de transition`, prompt: r`La matrice de transition d'une chaîne de Markov homogène est une matrice dont chaque ligne somme à $1$ : elle est dite ... Compléter par un seul mot.`, type: "short", answer: { type: "short", accepted: ["stochastique"] }, difficulty: 1 },
    { title: r`Ce que désigne le temps $n$`, prompt: r`Dans une chaîne de Markov $(X_n)_{n\in\mathbb{N}}$, le temps $n$ désigne :`, type: "qcm", options: [r`le nombre d'états de la chaîne`, r`le nombre de transitions effectuées depuis le départ`, r`l'indice de l'étape, qui vaut $0, 1, 2, \ldots$`, r`la probabilité de l'état courant`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire une distribution initiale`, prompt: r`Soit $(X_n)$ une chaîne de Markov de distribution initiale $P_0=(0{,}2\,;\,0{,}5\,;\,0{,}3)$. Quelle est la valeur de $\mathbb{P}(X_0=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Vocabulaire d'une chaîne de Markov`, prompt: r`Cocher toutes les affirmations vraies concernant une chaîne de Markov homogène.`, type: "multi", options: [r`les nombres $a_{ij}$ sont appelés probabilités de transition`, r`toute chaîne de Markov homogène se représente par un graphe probabiliste`, r`la distribution initiale $P_0$ est une matrice colonne`, r`l'espace des états $S$ est un ensemble fini`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Compléter une ligne de transition`, prompt: r`Dans une chaîne de Markov homogène à trois états, on donne $a_{12}=0{,}25$ et $a_{13}=0{,}5$. Quelle est la valeur de $a_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Nature de la distribution initiale`, prompt: r`La distribution initiale $P_0$ d'une chaîne de Markov $(X_n)$ est :`, type: "qcm", options: [r`la matrice ligne $\big(\mathbb{P}(X_0=1)\ \cdots\ \mathbb{P}(X_0=r)\big)$`, r`la première ligne de la matrice de transition $A$`, r`la matrice regroupant toutes les probabilités de transition de la chaîne`, r`la distribution de $X_n$ à une étape quelconque $n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Départ certain dans l'état 2`, prompt: r`Une chaîne de Markov démarre de façon certaine dans l'état $2$ parmi trois états. Combien de coefficients de la distribution initiale $P_0$ sont nuls ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Distribution initiale d'un départ certain`, prompt: r`Lorsque le système démarre de façon certaine dans l'état $s$, la distribution initiale vérifie $P_0=E_s$. Vrai ou faux ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Probabilité manquante depuis l'état 2`, prompt: r`Une chaîne de Markov homogène à trois états vérifie $a_{21}=0{,}4$ et $a_{22}=0{,}35$. Quelle est la valeur de $a_{23}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Interpréter l'égalité de la propriété de Markov`, prompt: r`Dans la définition d'une chaîne de Markov homogène, l'égalité $\mathbb{P}(X_{n+1}=j \mid X_0=i_0,\dots,X_n=i)=\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$ signifie que :`, type: "qcm", options: [r`le futur est indépendant de tout, y compris de l'état présent`, r`la probabilité $a_{ij}$ dépend des états antérieurs $i_0,\dots,i_{n-1}$`, r`les variables $X_n$ sont deux à deux indépendantes`, r`le futur ne dépend que de l'état présent, le passé n'apporte rien de plus`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Déterminer un paramètre de transition`, prompt: r`Dans une chaîne de Markov homogène à deux états, on a $a_{12}=p$, $a_{21}=3p$ et $a_{11}=a_{22}+0{,}1$, où $p$ est un réel. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 4 },
    { title: r`Coefficient diagonal en fonction de $p$`, prompt: r`Dans une chaîne de Markov homogène à trois états, on a $a_{12}=p$, $a_{13}=2p$ et $a_{21}=p$. Exprimer $a_{11}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-3*p", variable: "p" }, difficulty: 4 },
    { title: r`Égalité caractéristique de la propriété de Markov`, prompt: r`Parmi ces égalités, laquelle caractérise la propriété de Markov d'une chaîne homogène ?`, type: "qcm", options: [r`$\mathbb{P}(X_{n+1}=j \mid X_n=i)=\mathbb{P}(X_{n+1}=j)$ pour tous états $i$ et $j$`, r`$\mathbb{P}(X_{n+1}=j \mid X_0=i_0,\dots,X_n=i)=\mathbb{P}(X_{n+1}=j \mid X_n=i)$`, r`$\mathbb{P}(X_{n+1}=j \mid X_n=i)$ dépend du numéro d'étape $n$`, r`$\mathbb{P}(X_{n+1}=j \mid X_0=i_0,\dots,X_n=i)=\mathbb{P}(X_0=i_0)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre sur quatre états`, prompt: r`Une chaîne de Markov homogène à quatre états vérifie $a_{31}=x$, $a_{32}=2x$, $a_{33}=3x$ et $a_{34}=0{,}4$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 4 },
    { title: r`Deux contraintes sur une ligne de transition`, prompt: r`Dans une chaîne de Markov homogène à deux états, on a $a_{12}=0{,}2+p$, $a_{21}=3p$ et $a_{11}=a_{22}+0{,}3$, où $p$ est un réel. Quelle est la valeur de $p$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Vocabulaire complet d'une chaîne`, prompt: r`Soit $(X_n)$ une chaîne de Markov homogène d'espace des états $S=\{1,2,3\}$ et de matrice de transition $A=(a_{ij})$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`pour tout $n$ et tous états $i,j$ tels que $\mathbb{P}(X_n=i)>0$, $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$`, r`les nombres $a_{ij}$ ne dépendent ni de $n$ ni des états antérieurs`, r`la distribution de $X_n$ est la matrice ligne $\big(\mathbb{P}(X_n=1)\ \mathbb{P}(X_n=2)\ \mathbb{P}(X_n=3)\big)$`, r`la somme des coefficients de la ligne $i$ de $A$ vaut $3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Deux relations dans une ligne de transition`, prompt: r`Dans une chaîne de Markov homogène à trois états, on a $a_{11}=2a_{12}$ et $a_{13}=a_{11}-0{,}4$. Quelle est la valeur de $a_{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16 }, difficulty: 6 },
    { title: r`Urne sans remise et propriété de Markov`, prompt: r`On tire des boules sans remise dans une urne contenant des boules rouges et bleues, et $X_n$ est la couleur de la $n$-ième boule tirée. Pourquoi ce processus n'est-il pas une chaîne de Markov homogène ?`, type: "qcm", options: [r`la probabilité de la couleur suivante dépend du nombre de boules déjà tirées, et non de la seule couleur $X_n$`, r`parce que $X_n$ n'est pas à valeurs dans un ensemble fini`, r`parce que les tirages sont sans remise, donc le processus n'a pas de loi`, r`parce que la loi de transition est la même à chaque étape`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p5-s1": [
    { title: r`Relation d'évolution de la distribution`, prompt: r`Soit $P_n$ la distribution de $X_n$ et $A$ la matrice de transition d'une chaîne de Markov homogène. Quelle relation donne la distribution à l'étape $n+1$ ?`, type: "qcm", options: [r`$P_{n+1}=A\,P_n$`, r`$P_{n+1}=P_n+A$`, r`$P_{n+1}=P_nA$`, r`$P_{n+1}=A\,P_nA$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Premier coefficient après une étape`, prompt: r`On donne $P_n=(0{,}3\,;\,0{,}7)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la valeur de $p_{n+1,1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.29 }, difficulty: 1 },
    { title: r`Règle des probabilités utilisée`, prompt: r`Quelle règle des probabilités permet d'écrire $p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$ ? Donner le nom de la formule.`, type: "short", answer: { type: "short", accepted: ["probabilités totales", "formule des probabilités totales"] }, difficulty: 1 },
    { title: r`Origine de la formule $p_{n+1,j}$`, prompt: r`La formule $p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$ s'obtient en appliquant :`, type: "qcm", options: [r`la formule des probabilités totales au système complet d'événements $\{X_n=i\}$, pour $i=1,\dots,r$`, r`la formule de Bayes`, r`l'indépendance des variables $X_n$ et $X_{n+1}$`, r`la formule des probabilités composées`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deuxième coefficient après une étape`, prompt: r`On donne $P_n=(0{,}6\,;\,0{,}4)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Quelle est la valeur de $p_{n+1,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.58 }, difficulty: 2 },
    { title: r`Formules d'évolution correctes`, prompt: r`Soit $P_n=(p_{n,1}\ \cdots\ p_{n,r})$ la distribution à l'étape $n$ et $A=(a_{ij})$ la matrice de transition. Cocher toutes les formules correctes.`, type: "multi", options: [r`$P_{n+1}=P_nA$`, r`$p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$`, r`$P_{n+1}=A\,P_n$`, r`$p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ji}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Premier coefficient avec 0,25 et 0,75`, prompt: r`On donne $P_n=(0{,}25\,;\,0{,}75)$ et $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Quelle est la valeur de $p_{n+1,1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Pourquoi la somme sur les états de départ`, prompt: r`Pourquoi peut-on écrire $p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$ ?`, type: "qcm", options: [r`parce que les événements $\{X_n=i\}$ et $\{X_{n+1}=j\}$ sont indépendants`, r`parce que les événements $\{X_n=i\}$ forment un système complet et que $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$`, r`parce que la matrice $A$ est symétrique`, r`parce que $p_{n,i}=p_{n+1,i}$ pour tout $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Premier coefficient sur trois états`, prompt: r`On donne $P_n=(0{,}1\,;\,0{,}2\,;\,0{,}7)$ et $A=\begin{pmatrix} 0{,}6 & 0{,}3 & 0{,}1 \\ 0{,}1 & 0{,}7 & 0{,}2 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Quelle est la valeur de $p_{n+1,1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.22 }, difficulty: 3 },
    { title: r`Vrai ou faux sur la relation d'évolution`, prompt: r`Vrai ou faux : si $P_n$ est la distribution de $X_n$ et $A$ la matrice de transition, alors $P_{n+1}=P_nA$. Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Deuxième coefficient sur trois états`, prompt: r`On donne $P_n=(0{,}3\,;\,0{,}2\,;\,0{,}5)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \\ 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}1 & 0{,}8 \end{pmatrix}$. Quelle est la valeur de $p_{n+1,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.225 }, difficulty: 3 },
    { title: r`Distribution après une étape`, prompt: r`On donne $P_n=(0{,}4\,;\,0{,}6)$ et $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Que vaut $P_{n+1}$ ?`, type: "qcm", options: [r`$(0{,}48\,;\,0{,}52)$`, r`$(0{,}55\,;\,0{,}45)$`, r`$(0{,}52\,;\,0{,}36)$`, r`$(0{,}52\,;\,0{,}48)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Troisième coefficient sur trois états`, prompt: r`On donne $P_n=(0{,}2\,;\,0{,}3\,;\,0{,}5)$ et $A=\begin{pmatrix} 0{,}4 & 0{,}4 & 0{,}2 \\ 0{,}1 & 0{,}7 & 0{,}2 \\ 0{,}3 & 0{,}2 & 0{,}5 \end{pmatrix}$. Quelle est la valeur de $p_{n+1,3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 4 },
    { title: r`Premier coefficient en fonction de $p$`, prompt: r`Soit $P_n=(p\,;\,1-p)$ la distribution à l'étape $n$ et $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Exprimer $p_{n+1,1}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "0.2+0.4*p", variable: "p" }, difficulty: 4 },
    { title: r`Deuxième coefficient à l'étape 2`, prompt: r`On donne $P_0=(0{,}5\,;\,0{,}3\,;\,0{,}2)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Quelle est la valeur de $p_{2,2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.38 }, difficulty: 4 },
    { title: r`Paramètre pour obtenir 0,5`, prompt: r`On donne $P_0=(0{,}2\,;\,0{,}8)$ et $A=\begin{pmatrix} 1-p & p \\ p & 1-p \end{pmatrix}$, où $p\in[0\,;\,1]$. Pour quelle valeur de $p$ la probabilité $p_{1,1}$ vaut-elle $0{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Erreur $P_{n+1}=A\,P_n$`, prompt: r`Un élève écrit $P_{n+1}=A\,P_n$, où $P_n$ est une matrice ligne et $A$ la matrice de transition. Que peut-on dire ?`, type: "qcm", options: [r`c'est correct, car $A$ est une matrice carrée`, r`c'est faux en général : $P_n$ est une matrice ligne et le produit $A\,P_n$ n'est pas défini`, r`c'est équivalent à $P_{n+1}=P_nA$ car $A$ est stochastique`, r`c'est vrai uniquement lorsque la chaîne possède deux états`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Développer le produit pour deux états`, prompt: r`On note $P_n=(p_{n,1}\,;\,p_{n,2})$ et $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$. Cocher toutes les égalités vraies.`, type: "multi", options: [r`$p_{n+1,1}=p_{n,1}\,a+p_{n,2}\,c$`, r`$p_{n+1,2}=p_{n,1}\,b+p_{n,2}\,d$`, r`$p_{n+1,1}=p_{n,1}\,a+p_{n,2}\,b$`, r`$p_{n+1,2}=p_{n,1}\,c+p_{n,2}\,d$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Premier coefficient à l'étape 2 sur trois états`, prompt: r`On donne $P_0=(0{,}5\,;\,0{,}3\,;\,0{,}2)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Quelle est la valeur de $p_{2,1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.259 }, difficulty: 6 },
    { title: r`Deuxième coefficient à l'étape 2 en fonction de $p$`, prompt: r`Soit $P_0=(p\,;\,1-p)$ la distribution initiale et $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. Exprimer $p_{2,2}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "0.35-0.09*p", variable: "p" }, difficulty: 6 },
  ],
  "exp-graphes-markov-p5-s2": [
    { title: r`Formule de la distribution à l'étape $n$`, prompt: r`Soit $P_0$ la distribution initiale d'une chaîne de Markov et $A$ sa matrice de transition. Pour tout entier $n\ge 0$, la distribution de $X_n$ est :`, type: "qcm", options: [r`$P_n=A^nP_0$`, r`$P_n=P_0A^n$`, r`$P_n=P_0+nA$`, r`$P_n=P_0A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deuxième coefficient de $P_1$`, prompt: r`On donne $P_0=(1\,;\,0)$ et $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la valeur du deuxième coefficient de $P_1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 1 },
    { title: r`Nom de la matrice $I_r$`, prompt: r`Dans la démonstration du théorème $P_n=P_0A^n$, on utilise la matrice $A^0=I_r$. Comment appelle-t-on la matrice $I_r$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["identité"] }, difficulty: 1 },
    { title: r`Valeur de $P_0A^0$`, prompt: r`Pour une matrice de transition $A$ d'ordre $r$ et une distribution initiale $P_0$, que vaut $P_0A^0$ ?`, type: "qcm", options: [r`la matrice nulle`, r`$P_0A$`, r`$P_0$`, r`$A$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Deuxième coefficient de $P_1$ avec 0,5`, prompt: r`On donne $P_0=(0{,}5\,;\,0{,}5)$ et $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Quelle est la valeur du deuxième coefficient de $P_1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Écritures correctes de $P_n$`, prompt: r`Soit $(P_n)$ la suite des distributions d'une chaîne de Markov de matrice de transition $A$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$P_n=P_0A^n$ pour tout entier $n\ge 0$`, r`$P_1=P_0A$`, r`$P_2=P_0A^2$`, r`$P_n=A^nP_0$ pour tout entier $n\ge 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Premier coefficient de $P_2$`, prompt: r`On donne $P_0=(1\,;\,0)$ et $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Quelle est la valeur du premier coefficient de $P_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.61 }, difficulty: 2 },
    { title: r`Étape d'hérédité de la récurrence`, prompt: r`Dans la démonstration par récurrence du théorème $P_n=P_0A^n$, quelle est l'étape d'hérédité ?`, type: "qcm", options: [r`on suppose $P_n=P_0A^n$ et on écrit $P_{n+1}=P_nA=(P_0A^n)A=P_0A^{n+1}$`, r`on remplace $n$ par $0$ dans l'égalité`, r`on vérifie que $P_0A^0=P_0I_r=P_0$`, r`on écrit $P_{n+1}=A\,P_n=P_0A^{n+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Premier coefficient de $P_2$ avec 0,2 et 0,8`, prompt: r`On donne $P_0=(0{,}2\,;\,0{,}8)$ et $A=\begin{pmatrix} 0{,}75 & 0{,}25 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. Quelle est la valeur du premier coefficient de $P_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6375 }, difficulty: 3 },
    { title: r`Vrai ou faux sur $P_n=P_0A^n$`, prompt: r`Vrai ou faux : pour tout entier $n\ge 0$, la distribution de $X_n$ vérifie $P_n=P_0A^n$. Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Deuxième coefficient de $P_3$`, prompt: r`On donne $P_0=(0{,}4\,;\,0{,}6)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la valeur du deuxième coefficient de $P_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7112 }, difficulty: 3 },
    { title: r`Calculer $P_2$`, prompt: r`On donne $P_0=(1\,;\,0)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}$. Que vaut $P_2=P_0A^2$ ?`, type: "qcm", options: [r`$(0{,}625\,;\,0{,}375)$`, r`$(0{,}5\,;\,0{,}5)$`, r`$(0{,}4375\,;\,0{,}5625)$`, r`$(0{,}375\,;\,0{,}625)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deuxième coefficient de $P_2$ pour 0,25 et 0,75`, prompt: r`On donne $P_0=(0{,}25\,;\,0{,}75)$ et $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la valeur du deuxième coefficient de $P_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.68 }, difficulty: 4 },
    { title: r`Premier coefficient de $P_2$ en fonction de $p$`, prompt: r`Soit $P_0=(1\,;\,0)$ et $A=\begin{pmatrix} 1-p & p \\ 1 & 0 \end{pmatrix}$, où $0\le p\le 1$. Exprimer le premier coefficient de $P_2$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-p+p^2", variable: "p" }, difficulty: 4 },
    { title: r`Premier coefficient de $P_3$ avec 0,5`, prompt: r`On donne $P_0=(0{,}5\,;\,0{,}5)$ et $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Quelle est la valeur du premier coefficient de $P_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4305 }, difficulty: 4 },
    { title: r`Première étape sous le seuil 0,7`, prompt: r`On donne $P_0=(1\,;\,0)$ et $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Pour quel entier $n$ le premier coefficient de $P_n$ devient-il strictement inférieur à $0{,}7$ pour la première fois ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Distribution $P_5$ pour une matrice constante`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ et $P_0=(1\,;\,0)$. Que vaut $P_5$ ?`, type: "qcm", options: [r`$(0{,}03125\,;\,0{,}96875)$`, r`$(1\,;\,0)$`, r`$(0{,}5\,;\,0{,}5)$`, r`$(0{,}25\,;\,0{,}75)$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Propriétés de la suite des distributions`, prompt: r`Soit $(P_n)$ la suite des distributions d'une chaîne de Markov de matrice de transition $A$, de distribution initiale $P_0$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$P_n=P_0A^n$ pour tout entier $n\ge 0$`, r`$P_n=P_0A^n$ seulement pour $n\ge 1$, car $A^0$ n'existe pas`, r`$P_2=P_0A^2$`, r`$P_{n+1}=P_nA$ pour tout entier $n\ge 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Premier coefficient de $P_3$ sur trois états`, prompt: r`On donne $P_0=(0{,}2\,;\,0{,}5\,;\,0{,}3)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Quelle est la valeur du premier coefficient de $P_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2274 }, difficulty: 6 },
    { title: r`Cas de base de la récurrence`, prompt: r`Dans la démonstration par récurrence du théorème $P_n=P_0A^n$, pourquoi le cas $n=0$ est-il vrai ?`, type: "qcm", options: [r`parce que $A^0=I_r$, donc $P_0A^0=P_0I_r=P_0$`, r`parce que $P_0$ est un état probabiliste`, r`parce que la matrice $A$ est stochastique`, r`parce que $P_0=P_1$ pour toute chaîne`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p5-s3": [
    { title: r`Distribution conditionnelle partant de l'état $i$`, prompt: r`Soit $(X_n)$ une chaîne de Markov de matrice de transition $A$. Si la chaîne part de l'état $i$, c'est-à-dire $P_0=E_i$, alors la distribution de $X_n$ est :`, type: "qcm", options: [r`la $i$-ème ligne de $A^n$`, r`la $i$-ème colonne de $A^n$`, r`la $i$-ème ligne de $A$`, r`la matrice ligne $E_i$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Probabilité conditionnelle en une étape`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ la matrice de transition d'une chaîne de Markov. Quelle est la valeur de $\mathbb{P}(X_1=2 \mid X_0=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Numéro de la ligne`, prompt: r`La chaîne démarre de façon certaine dans l'état $2$. La distribution de $X_n$ est alors la ligne numéro ... de la matrice $A^n$. Compléter par un nombre.`, type: "short", answer: { type: "short", accepted: ["2", "deux"] }, difficulty: 1 },
    { title: r`Valeur du produit $E_iA^n$`, prompt: r`Si $P_0=E_i$, que vaut le produit $E_iA^n$ ?`, type: "qcm", options: [r`la matrice $A^n$ tout entière`, r`la $i$-ème colonne de $A^n$`, r`la matrice ligne $E_i$`, r`la $i$-ème ligne de $A^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Transition de l'état 2 vers l'état 3`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. Quelle est la valeur de $\mathbb{P}(X_1=3 \mid X_0=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Affirmations sur la loi conditionnelle`, prompt: r`Soit $A$ la matrice de transition d'une chaîne de Markov et $i,j$ deux états. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`si $P_0=E_i$, la distribution de $X_n$ est la $i$-ème ligne de $A^n$`, r`$\mathbb{P}(X_n=j \mid X_0=i)=\big(A^n\big)_{ij}$`, r`$E_iA^n$ est la $i$-ème colonne de $A^n$`, r`$\mathbb{P}(X_n=j \mid X_0=i)=\big(A^n\big)_{ji}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Retour à l'état 1 en deux étapes depuis l'état 2`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. La chaîne part de l'état $2$ de façon certaine. Quelle est la valeur de $\mathbb{P}(X_2=1 \mid X_0=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.39 }, difficulty: 2 },
    { title: r`Loi de $X_1$ partant de l'état 2`, prompt: r`On donne $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. Partant de l'état $2$, quelle est la loi de $X_1$ ?`, type: "qcm", options: [r`$(0{,}8\,;\,0{,}2)$`, r`$(0{,}5\,;\,0{,}5)$`, r`$(0{,}2\,;\,0{,}8)$`, r`$(0{,}5\,;\,0{,}8)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Aller de l'état 3 à l'état 1 en deux étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}2 & 0{,}1 \\ 0{,}1 & 0{,}8 & 0{,}1 \\ 0{,}3 & 0{,}3 & 0{,}4 \end{pmatrix}$. La chaîne part de l'état $3$. Quelle est la valeur de $\mathbb{P}(X_2=1 \mid X_0=3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 3 },
    { title: r`Vrai ou faux sur la ligne de $A^n$`, prompt: r`Vrai ou faux : si la chaîne part de l'état $i$, la distribution de $X_n$ est la $i$-ème ligne de $A^n$. Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Atteindre l'état 2 en deux étapes depuis l'état 1`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. La chaîne part de l'état $1$ de façon certaine. Quelle est la valeur de $\mathbb{P}(X_2=2 \mid X_0=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.56 }, difficulty: 3 },
    { title: r`Probabilité de retour dans l'état 2`, prompt: r`On donne $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Partant de l'état $1$, que vaut $\mathbb{P}(X_2=2 \mid X_0=1)$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}44$`, r`$0{,}56$`, r`$0{,}64$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Trajet de l'état 2 à l'état 3 en deux étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \\ 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}1 & 0{,}8 \end{pmatrix}$. La chaîne part de l'état $2$. Quelle est la valeur de $\mathbb{P}(X_2=3 \mid X_0=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.44 }, difficulty: 4 },
    { title: r`Retour en 1 en deux étapes en fonction de $p$`, prompt: r`Soit $A=\begin{pmatrix} 1-p & p \\ p & 1-p \end{pmatrix}$, où $0\le p\le 1$. La chaîne part de l'état $1$. Exprimer $\mathbb{P}(X_2=1 \mid X_0=1)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-2*p+2*p^2", variable: "p" }, difficulty: 4 },
    { title: r`Rester dans l'état 2 après trois étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}2 & 0{,}1 \\ 0{,}1 & 0{,}8 & 0{,}1 \\ 0{,}3 & 0{,}3 & 0{,}4 \end{pmatrix}$. La chaîne part de l'état $2$. Quelle est la valeur de $\mathbb{P}(X_3=2 \mid X_0=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.627 }, difficulty: 4 },
    { title: r`Retour dans l'état 1 après trois étapes`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}$. La chaîne part de l'état $1$ de façon certaine. Quelle est la valeur de $\mathbb{P}(X_3=1 \mid X_0=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.34375 }, difficulty: 4 },
    { title: r`Distribution $P_2$ partant de l'état 1`, prompt: r`On donne $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ et $P_0=E_1$. Que vaut $P_2$ ?`, type: "qcm", options: [r`$(0{,}6\,;\,0{,}4)$`, r`$(0{,}56\,;\,0{,}44)$`, r`$(0{,}28\,;\,0{,}72)$`, r`$(0{,}44\,;\,0{,}56)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Lire les coefficients de $A^2$`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`partant de l'état $1$, $\mathbb{P}(X_2=2 \mid X_0=1)=0{,}56$`, r`partant de l'état $2$, $\mathbb{P}(X_2=1 \mid X_0=2)=0{,}28$`, r`partant de l'état $2$, $\mathbb{P}(X_2=2 \mid X_0=2)=0{,}64$`, r`partant de l'état $1$, $\mathbb{P}(X_2=1 \mid X_0=1)=0{,}36$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Atteindre l'état 3 en trois étapes depuis l'état 1`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}$. La chaîne part de l'état $1$. Quelle est la valeur de $\mathbb{P}(X_3=3 \mid X_0=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.361 }, difficulty: 6 },
    { title: r`Retour en 1 en trois étapes en fonction de $p$`, prompt: r`Soit $A=\begin{pmatrix} 1-p & p \\ p & 1-p \end{pmatrix}$, où $0\le p\le 1$. La chaîne part de l'état $1$. Exprimer $\mathbb{P}(X_3=1 \mid X_0=1)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-3*p+6*p^2-4*p^3", variable: "p" }, difficulty: 6 },
  ],
  "exp-graphes-markov-p5-s4": [
    { title: r`Énoncé de l'équation de Chapman-Kolmogorov`, prompt: r`Quelle égalité traduit l'équation de Chapman-Kolmogorov pour une chaîne de Markov homogène de matrice de transition $A$ d'ordre $r$ ?`, type: "qcm", options: [r`$(A^{n+m})_{ij} = (A^n)_{ij} + (A^m)_{ij}$`, r`$(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{jk}$`, r`$(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$`, r`$(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ki}(A^m)_{kj}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $(A^3)_{12}$ avec $A^2$ connue`, prompt: r`On considère une chaîne de Markov de matrice de transition $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, dont on sait que $A^2 = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}45 & 0{,}55 \end{pmatrix}$. En utilisant l'équation de Chapman-Kolmogorov avec $n=2$ et $m=1$, calculer $(A^3)_{12}$.`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Formes valides de Chapman-Kolmogorov`, prompt: r`Soit $(X_n)$ une chaîne de Markov homogène de matrice de transition $A$ d'ordre $r$. Cocher les égalités ou affirmations vraies.`, type: "multi", options: [r`Pour tous $n,m \in \mathbb{N}$, $A^{n+m} = A^nA^m$.`, r`Pour tous états $i,j$, $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$.`, r`Dans cette somme, $k$ parcourt tous les états de l'espace des états.`, r`Pour tous états $i,j$, $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{jk}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Chapman-Kolmogorov sur trois états`, prompt: r`Soit une chaîne de Markov de matrice de transition $B = \begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \\ 0{,}2 & 0{,}6 & 0{,}2 \\ 0{,}1 & 0{,}3 & 0{,}6 \end{pmatrix}$. En appliquant l'équation de Chapman-Kolmogorov avec $n=m=1$, calculer $(B^2)_{23}$.`, type: "numeric", answer: { type: "numeric", value: 0.29 }, difficulty: 1 },
    { title: r`Rôle de l'état intermédiaire $k$`, prompt: r`Dans l'équation de Chapman-Kolmogorov $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$, l'indice $k$ désigne l'état ... de la chaîne à l'étape $n$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["intermédiaire"] }, difficulty: 2 },
    { title: r`Interprétation probabiliste de la décomposition`, prompt: r`Pour une chaîne de Markov homogène de matrice de transition $A$, cocher les affirmations vraies concernant l'équation de Chapman-Kolmogorov.`, type: "multi", options: [r`Pour aller de $i$ à $j$ en $n+m$ étapes, la chaîne se trouve dans un unique état $k$ à l'étape $n$.`, r`Conditionnellement à $X_n=k$, la fin du trajet est indépendante du passé (propriété de Markov).`, r`Cette équation est la traduction matricielle de $A^{n+m} = A^nA^m$.`, r`La somme sur $k$ ne porte que sur les états $k$ égaux à $i$ ou à $j$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Probabilité en trois étapes par décomposition`, prompt: r`Soit une chaîne de Markov de matrice de transition $A = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. En décomposant le trajet à l'étape $2$ (équation de Chapman-Kolmogorov avec $n=2$ et $m=1$), calculer $\mathbb{P}(X_3=2 \mid X_0=1) = (A^3)_{12}$.`, type: "numeric", answer: { type: "numeric", value: 0.175 }, difficulty: 2 },
    { title: r`Expression de $(A^3)_{12}$ avec un paramètre`, prompt: r`Soit $p \in [0,1]$ et $A = \begin{pmatrix} p & 1-p \\ 1 & 0 \end{pmatrix}$ la matrice de transition d'une chaîne de Markov à deux états. En décomposant $(A^3)_{12}$ par l'équation de Chapman-Kolmogorov avec $n=2$ et $m=1$, donner l'expression développée de $(A^3)_{12}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "-p^3+2*p^2-2*p+1", variable: "p" }, difficulty: 2 },
    { title: r`Lire $(C^3)_{21}$ à partir de $C^2$`, prompt: r`Soit $C = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}6 & 0{,}4 \end{pmatrix}$, de sorte que $C^2 = \begin{pmatrix} 0{,}67 & 0{,}33 \\ 0{,}66 & 0{,}34 \end{pmatrix}$. En utilisant l'équation de Chapman-Kolmogorov, que vaut $(C^3)_{21}$ ?`, type: "qcm", options: [r`$0{,}660$`, r`$0{,}334$`, r`$0{,}670$`, r`$0{,}666$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer $(A^4)_{11}$ par $A^2$ au carré`, prompt: r`Soit $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ une matrice de transition. En écrivant $A^4 = A^2A^2$ (Chapman-Kolmogorov avec $n=m=2$), calculer $(A^4)_{11}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Pourquoi la formule de Chapman-Kolmogorov est vraie`, prompt: r`Quelle est la justification de l'équation de Chapman-Kolmogorov $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$ ?`, type: "qcm", options: [r`Les matrices stochastiques commutent, donc $A^{n+m} = A^nA^m$.`, r`Pour aller de $i$ à $j$ en $n+m$ étapes, la chaîne passe par un unique état $k$ à l'étape $n$, et la propriété de Markov permet de multiplier les probabilités.`, r`Les états $i$ et $j$ sont nécessairement distincts, ce qui permet de sommer sur $k$.`, r`Chaque ligne de $A$ somme à $1$, ce qui autorise le produit des deux matrices $A^n$ et $A^m$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Distribution non certaine et décomposition en deux temps`, prompt: r`Une chaîne de Markov a pour matrice de transition $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ et pour distribution initiale $P_0 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}$. En calculant $P_1 = P_0A$ puis $P_2 = P_1A$, déterminer $\mathbb{P}(X_2=1)$.`, type: "numeric", answer: { type: "numeric", value: 0.287 }, difficulty: 3 },
    { title: r`Égalités correctes pour $(A^3)$`, prompt: r`Soit $A = (a_{ij})$ une matrice de transition à deux états. En appliquant l'équation de Chapman-Kolmogorov, cocher les égalités vraies.`, type: "multi", options: [r`$(A^3)_{11} = (A^2)_{11}a_{11} + (A^2)_{12}a_{21}$`, r`$(A^3)_{12} = (A^2)_{11}a_{12} + (A^2)_{12}a_{22}$`, r`$(A^3)_{11} = (A^2)_{11}a_{11} + (A^2)_{21}a_{21}$`, r`$(A^3)_{21} = (A^2)_{21}a_{11} + (A^2)_{22}a_{21}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Expression de $8(A^3)_{22}$ en fonction de $p$`, prompt: r`Soit $p \in [0,1]$ et $A = \begin{pmatrix} p & 1-p \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$ une matrice de transition à deux états. En utilisant deux fois l'équation de Chapman-Kolmogorov, donner l'expression de $8(A^3)_{22}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "5-4*p^2", variable: "p" }, difficulty: 4 },
    { title: r`Trois états et décomposition à l'étape 1`, prompt: r`Soit une chaîne de Markov de matrice de transition $B = \begin{pmatrix} 0{,}4 & 0{,}3 & 0{,}3 \\ 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}3 & 0{,}6 \end{pmatrix}$. En décomposant à l'étape $1$ (Chapman-Kolmogorov avec $n=1$, $m=2$), calculer $\mathbb{P}(X_3=3 \mid X_0=1) = (B^3)_{13}$.`, type: "numeric", answer: { type: "numeric", value: 0.417 }, difficulty: 4 },
    { title: r`Puissances d'une même matrice de transition`, prompt: r`L'égalité $A^{n+m} = A^nA^m$, valable pour tous entiers $n,m \ge 0$, montre que les puissances d'une même matrice de transition ... entre elles. Compléter par un verbe conjugué.`, type: "short", answer: { type: "short", accepted: ["commutent"] }, difficulty: 4 },
    { title: r`Vrai ou faux sur $(A^{2n})_{ij}$`, prompt: r`Soit $A$ la matrice de transition d'une chaîne de Markov homogène. Un élève affirme que, pour tout $n \in \mathbb{N}$ et tous états $i,j$, $(A^{2n})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^n)_{kj}$. Que peut-on dire de cette affirmation ?`, type: "qcm", options: [r`Elle est vraie : c'est l'équation de Chapman-Kolmogorov avec $n=m$.`, r`Elle est fausse : il faudrait écrire $(A^n)_{ik}(A^n)_{jk}$.`, r`Elle est vraie seulement lorsque $i=j$.`, r`Elle est fausse : Chapman-Kolmogorov ne s'applique qu'aux exposants $1$ et $1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Propriétés d'une chaîne symétrique à deux états`, prompt: r`Soit $p \in [0,1]$ et $A = \begin{pmatrix} 1-p & p \\ p & 1-p \end{pmatrix}$ la matrice de transition d'une chaîne de Markov homogène. Cocher les affirmations vraies.`, type: "multi", options: [r`$A^2 = \begin{pmatrix} (1-p)^2+p^2 & 2p(1-p) \\ 2p(1-p) & (1-p)^2+p^2 \end{pmatrix}$`, r`$(A^{n+m})_{12} = (A^n)_{12} + (A^m)_{12}$`, r`Pour tout $n \ge 1$, $A^n$ est de la forme $\begin{pmatrix} a_n & 1-a_n \\ 1-a_n & a_n \end{pmatrix}$.`, r`$(A^{n+m})_{11} = (A^n)_{11}(A^m)_{11} + (A^n)_{12}(A^m)_{21}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Expression de $8(A^3)_{11}$ en fonction de $p$`, prompt: r`Soit $p \in [0,1]$ et $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ p & 1-p \end{pmatrix}$ la matrice de transition d'une chaîne de Markov à deux états. En décomposant deux fois par l'équation de Chapman-Kolmogorov, donner l'expression de $8(A^3)_{11}$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1+8*p-4*p^2", variable: "p" }, difficulty: 6 },
    { title: r`Distribution initiale et Chapman-Kolmogorov`, prompt: r`Soit une chaîne de Markov de matrice de transition $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ et de distribution initiale $P_0 = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \end{pmatrix}$. En calculant $A^2$ par Chapman-Kolmogorov, déterminer $\mathbb{P}(X_2=2)$.`, type: "qcm", options: [r`$0{,}260$`, r`$0{,}350$`, r`$0{,}305$`, r`$0{,}610$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p5-s5": [
    { title: r`Lignes égales : valeur de $P_{n+1}$`, prompt: r`Soit $(X_n)$ une chaîne de Markov homogène dont la matrice de transition $A$ a toutes ses lignes égales à une même distribution $v$. Pour toute distribution $P_n$ de $X_n$, que vaut $P_{n+1} = P_nA$ ?`, type: "qcm", options: [r`$P_{n+1} = P_n$`, r`$P_{n+1} = v$`, r`$P_{n+1} = \frac{1}{r}v$`, r`$P_{n+1} = v$ uniquement si $P_n = v$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distribution après une étape avec lignes égales`, prompt: r`Soit une chaîne de Markov de matrice de transition $A = \begin{pmatrix} 0{,}25 & 0{,}75 \\ 0{,}25 & 0{,}75 \end{pmatrix}$ et de distribution initiale $P_0 = \begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}$. Calculer $\mathbb{P}(X_1 = 1)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Reconnaître les matrices à lignes égales`, prompt: r`Parmi les matrices suivantes, cocher celles pour lesquelles la distribution de $X_1$ est la même quelle que soit la distribution initiale $P_0$.`, type: "multi", options: [r`$A_1 = \begin{pmatrix} 0{,}4 & 0{,}6 \\ 0{,}4 & 0{,}6 \end{pmatrix}$`, r`$A_2 = \begin{pmatrix} 0{,}4 & 0{,}6 \\ 0{,}6 & 0{,}4 \end{pmatrix}$`, r`$A_3 = \begin{pmatrix} \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \end{pmatrix}$`, r`$A_4 = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Nature des variables lorsque les lignes sont égales`, prompt: r`Lorsque toutes les lignes de la matrice de transition $A$ sont égales à une même distribution $v$, les variables $X_1, X_2, \ldots$ sont ... entre elles (et de même loi $v$). Compléter par un adjectif.`, type: "short", answer: { type: "short", accepted: ["indépendantes"] }, difficulty: 1 },
    { title: r`Trois états et lignes égales`, prompt: r`Soit une chaîne de Markov dont la matrice de transition a ses trois lignes égales à $\begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \end{pmatrix}$, et de distribution initiale $P_0 = \begin{pmatrix} 0{,}1 & 0{,}3 & 0{,}6 \end{pmatrix}$. Calculer $\mathbb{P}(X_3 = 1)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Deux étapes de calcul avant de conclure`, prompt: r`Soit une chaîne de Markov de matrice de transition $A = \begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ et de distribution initiale $P_0 = \begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}$. En calculant $P_1$ puis $P_2$, déterminer $\mathbb{P}(X_2 = 1)$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Propriétés d'une matrice dont les lignes sont égales`, prompt: r`Soit $A$ la matrice de transition d'une chaîne de Markov homogène, dont toutes les lignes sont égales à une même distribution $v$. Cocher les affirmations vraies.`, type: "multi", options: [r`$A^2 = A$.`, r`Pour toute distribution initiale $P_0$, $P_1 = v$.`, r`Pour tout $n \ge 2$, $P_n$ dépend encore de $P_0$.`, r`Pour tout $n \ge 1$, $P_n = v$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Urne sans remise : chaîne de Markov ou non ?`, prompt: r`On tire sans remise des boules d'une urne contenant des boules rouges et des boules bleues, et $X_n$ désigne la couleur de la $n$-ième boule tirée. Ce processus $(X_n)$ est-il une chaîne de Markov homogène sur l'espace des états $\{R, B\}$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Urne sans remise : après deux rouges`, prompt: r`Une urne contient $4$ boules rouges et $2$ boules bleues. On tire sans remise trois boules et on note $X_1, X_2, X_3$ leurs couleurs. Calculer $\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = R)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Expression de $\mathbb{P}(X_2 = 1)$ en fonction de $p$`, prompt: r`Soit $p \in [0,1]$ et $A = \begin{pmatrix} p & 1-p \\ p & 1-p \end{pmatrix}$ la matrice de transition d'une chaîne de Markov à deux états, de distribution initiale $P_0 = \begin{pmatrix} \frac{1}{4} & \frac{3}{4} \end{pmatrix}$. Donner l'expression de $\mathbb{P}(X_2 = 1)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p", variable: "p" }, difficulty: 3 },
    { title: r`Pourquoi les tirages sans remise ne sont pas markoviens`, prompt: r`Pourquoi le processus « couleur de la $n$-ième boule tirée sans remise dans une urne » n'est-il pas une chaîne de Markov homogène sur les états $\{R, B\}$ ?`, type: "qcm", options: [r`Parce que les boules rouges et bleues ne sont pas équiprobables à chaque tirage.`, r`Parce que la matrice de transition n'est pas stochastique.`, r`Parce que la probabilité que la boule suivante soit rouge dépend du nombre de boules rouges déjà tirées, et pas seulement de la couleur de la dernière boule.`, r`Parce que le nombre d'états de l'urne augmente à chaque tirage.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Urne avec remise : tirage conditionné`, prompt: r`Une urne contient $6$ boules rouges et $4$ boules bleues. On tire une boule, on note sa couleur, puis on la remet dans l'urne avant le tirage suivant. Calculer $\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = B)$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Reconnaître les processus markoviens homogènes`, prompt: r`Cocher les processus qui sont des chaînes de Markov homogènes.`, type: "multi", options: [r`Tirer des boules avec remise dans une urne et noter la couleur de chaque tirage.`, r`Tirer des boules sans remise dans une urne et noter la couleur de chaque tirage.`, r`Répéter des tirages indépendants de même loi et noter le résultat de chaque tirage.`, r`Un processus dont la loi de transition change à chaque étape.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Urne sans remise : après bleu puis rouge`, prompt: r`Une urne contient $6$ boules rouges et $4$ boules bleues. On tire sans remise trois boules et on note $X_1, X_2, X_3$ leurs couleurs. Calculer $\mathbb{P}(X_3 = R \mid X_1 = B,\ X_2 = R)$.`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 4 },
    { title: r`Expression de $\mathbb{P}(X_3 = 2)$ pour trois états`, prompt: r`Soit $p \in \left[0, \frac{1}{2}\right]$ et $A = \begin{pmatrix} p & 1-2p & p \\ p & 1-2p & p \\ p & 1-2p & p \end{pmatrix}$ la matrice de transition d'une chaîne de Markov à trois états. Donner l'expression de $\mathbb{P}(X_3 = 2)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-2*p", variable: "p" }, difficulty: 4 },
    { title: r`Urne sans remise : probabilité d'une suite de couleurs`, prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues. On tire trois boules sans remise et on note $X_1, X_2, X_3$ leurs couleurs. Calculer la probabilité $\mathbb{P}(X_1 = R,\ X_2 = B,\ X_3 = R)$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
    { title: r`Indépendance des variables lorsque les lignes sont égales`, prompt: r`Soit $(X_n)$ une chaîne de Markov homogène dont la matrice de transition $A$ a toutes ses lignes égales à une même distribution $v$, et soit $X_0$ de loi quelconque. Que peut-on dire des variables $X_1, X_2, \ldots$ ?`, type: "qcm", options: [r`Elles forment une suite de variables indépendantes de même loi $v$, et indépendantes de $X_0$.`, r`Elles sont indépendantes de $X_0$ mais pas indépendantes entre elles.`, r`Elles ne sont pas indépendantes puisque $P_n = v$ pour tout $n \ge 1$.`, r`Elles sont deux à deux indépendantes mais pas mutuellement indépendantes.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Mémoire et propriété de Markov`, prompt: r`Soit $(X_n)$ la suite des couleurs obtenues en tirant des boules sans remise dans une urne contenant des boules rouges et bleues. Cocher les affirmations vraies.`, type: "multi", options: [r`$\mathbb{P}(X_{n+1}=R \mid X_0=i_0, \ldots, X_n=R)$ dépend du nombre total de boules rouges déjà tirées, pas seulement de $X_n=R$.`, r`Il existe un état $R$ et deux histoires différentes aboutissant à $X_n=R$ qui donnent des probabilités différentes pour $X_{n+1}=R$.`, r`Le processus vérifie la propriété de Markov, car la composition de l'urne à l'étape $n$ est aléatoire.`, r`Si l'on remet chaque boule tirée dans l'urne, les tirages deviennent indépendants et le processus est une chaîne de Markov homogène.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Expression d'une conditionnelle dans une urne sans remise`, prompt: r`Une urne contient $4$ boules rouges et $n$ boules bleues, où $n$ est un entier strictement positif. On tire deux boules sans remise et on note $X_1, X_2$ leurs couleurs. Donner l'expression de $\mathbb{P}(X_2 = R \mid X_1 = R)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3/(n+3)", variable: "n" }, difficulty: 6 },
    { title: r`Ce qui détermine entièrement une chaîne de Markov`, prompt: r`Pour déterminer toutes les distributions $P_n$ d'une chaîne de Markov homogène, il suffit de connaître :`, type: "qcm", options: [r`sa seule matrice de transition $A$, car elle contient toute l'information`, r`sa distribution initiale $P_0$ et l'étape $n$ à laquelle on se trouve`, r`la suite complète des distributions $P_0, P_1, \ldots$ pour tout $n$`, r`sa distribution initiale $P_0$ et sa matrice de transition $A$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p6-s0": [
    { title: r`Paramètre $\pi$ pour une matrice à deux états`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix}$, écrite sous la forme $\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$. Calculer $\pi=\dfrac{b}{a+b}$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Formule de récurrence de la première coordonnée`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ et $P_n=\begin{pmatrix}p_n&1-p_n\end{pmatrix}$ avec $P_{n+1}=P_nA$. En posant $\lambda=1-a-b$, à quoi est égale $p_{n+1}$ ?`, type: "qcm", options: [r`$\lambda p_n$`, r`$\lambda p_n+b$`, r`$\lambda p_n+a$`, r`$\lambda p_0+b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Première étape par produit matriciel`, prompt: r`Un mobile suit une chaîne de Markov à deux états de matrice $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}2&0{,}8\end{pmatrix}$. Sa distribution initiale est $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Calculer la probabilité $p_1$ d'être dans l'état $1$ à l'étape $1$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Lecture du paramètre $b$ sur une matrice`, prompt: r`Dans la matrice $A=\begin{pmatrix}0{,}65&0{,}35\\ 0{,}25&0{,}75\end{pmatrix}=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$, que vaut $b$, probabilité de passer de l'état $2$ à l'état $1$ ?`, type: "qcm", options: [r`$0{,}25$`, r`$0{,}75$`, r`$0{,}35$`, r`$0{,}65$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Relations vraies pour une matrice à deux états`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$, $\lambda=1-a-b$ et $\pi=\dfrac{b}{a+b}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\lambda=1-a-b$`, r`$p_{n+1}=(1-a)p_n+a(1-p_n)$`, r`$p_n=\pi+\lambda^n(p_0-\pi)$`, r`$\pi=\dfrac{a}{a+b}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Calcul de $p_2$ par la formule explicite`, prompt: r`On considère $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}3&0{,}7\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Calculer $p_2$, première coordonnée de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.48 }, difficulty: 2 },
    { title: r`Formule explicite de $p_n$ en fonction de $n$`, prompt: r`On considère $A=\begin{pmatrix}0{,}5&0{,}5\\ 0{,}25&0{,}75\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. À l'aide de $\lambda=1-a-b$ et $\pi=\dfrac{b}{a+b}$, exprimer $p_n$ en fonction de $n$ pour tout $n\in\mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "1/3+2/(3*4^n)", variable: "n" }, difficulty: 2 },
    { title: r`Reconnaître une suite arithmético-géométrique`, prompt: r`Une suite $(p_n)$ vérifie $p_{n+1}=0{,}6p_n+0{,}2$ et $p_0=1$. Quelle est son expression explicite ?`, type: "qcm", options: [r`$p_n=0{,}5-0{,}5\times 0{,}6^n$`, r`$p_n=0{,}2+0{,}8\times 0{,}6^n$`, r`$p_n=0{,}5+0{,}5\times 0{,}4^n$`, r`$p_n=0{,}5+0{,}5\times 0{,}6^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Troisième état par la formule explicite`, prompt: r`On considère $A=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}45&0{,}55\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Calculer $p_3$, première coordonnée de $P_3$.`, type: "numeric", answer: { type: "numeric", value: 0.766 }, difficulty: 3 },
    { title: r`Vérifier une formule explicite proposée`, prompt: r`On considère $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$p_1=0{,}7$`, r`$p_n=0{,}25+0{,}75\times 0{,}6^n$`, r`$\lambda=0{,}4$`, r`$\pi=0{,}75$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Rang où la probabilité dépasse un seuil`, prompt: r`On considère $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}4&0{,}6\end{pmatrix}$ et $P_0=\begin{pmatrix}0&1\end{pmatrix}$. Déterminer le plus petit entier $n$ tel que $p_n\ge 0{,}6$, où $p_n$ est la première coordonnée de $P_n$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Identifier la formule exacte d'une distribution`, prompt: r`On considère $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}35&0{,}65\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Quelle est l'expression exacte de $p_n$, première coordonnée de $P_n$ ?`, type: "qcm", options: [r`$p_n=\dfrac{8}{15}+\dfrac{7}{15}\left(\dfrac14\right)^n$`, r`$p_n=\dfrac{7}{15}+\dfrac{8}{15}\left(\dfrac34\right)^n$`, r`$p_n=\dfrac{7}{15}+\dfrac{8}{15}\left(\dfrac14\right)^n$`, r`$p_n=\dfrac{7}{15}-\dfrac{8}{15}\left(\dfrac14\right)^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Puissance d'une matrice triangulaire`, prompt: r`On considère $A=\begin{pmatrix}\frac12&\frac12\\ 0&1\end{pmatrix}$. Montrer par récurrence que $A^n=\begin{pmatrix}\left(\frac12\right)^n&1-\left(\frac12\right)^n\\ 0&1\end{pmatrix}$ pour tout $n\ge 1$, puis donner l'expression du coefficient situé ligne $1$, colonne $2$ de $A^n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1-(1/2)^n", variable: "n" }, difficulty: 4 },
    { title: r`Évolution sur un triangle à trois sommets`, prompt: r`Sur un triangle de sommets $1,2,3$, la matrice de transition est $A=\begin{pmatrix}0&\frac12&\frac12\\ \frac12&0&\frac12\\ \frac12&\frac12&0\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$. Calculer la première coordonnée de $P_4$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Étapes de la démonstration de la formule`, prompt: r`Soit $(p_n)$ la suite des probabilités de l'état $1$ d'une chaîne à deux états, avec $p_{n+1}=\lambda p_n+b$ et $\pi$ vérifiant $\pi=\lambda\pi+b$. Cocher les affirmations vraies.`, type: "multi", options: [r`$p_{n+1}-\pi=\lambda(p_n-\pi)$`, r`la suite $(p_n-\pi)$ est géométrique de raison $\lambda$`, r`la suite $(p_n)$ est géométrique de raison $\lambda$`, r`$\pi=\lambda\pi+b$ s'écrit aussi $\pi(1-\lambda)=b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Formule explicite pour une matrice symétrique`, prompt: r`On considère $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}3&0{,}7\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Calculer $\lambda$ et $\pi$, puis donner l'expression de $p_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/2+1/2*(2/5)^n", variable: "n" }, difficulty: 4 },
    { title: r`Quatrième état avec une distribution initiale concentrée`, prompt: r`On considère $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix}$ et $P_0=\begin{pmatrix}0&1\end{pmatrix}$. Calculer $p_4$, première coordonnée de $P_4$.`, type: "numeric", answer: { type: "numeric", value: 0.5625 }, difficulty: 5 },
    { title: r`Égalité caractéristique de la suite des probabilités`, prompt: r`Pour $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$, $P_0=\begin{pmatrix}p_0&1-p_0\end{pmatrix}$, $\lambda=1-a-b$ et $\pi=\dfrac{b}{a+b}$, quelle égalité est vraie pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$p_n-\pi=\lambda^n(p_0-\pi)$`, r`$p_n-\pi=\lambda(p_0-\pi)^n$`, r`$p_n=\lambda^n p_0+\pi$`, r`$p_n=\pi+\lambda^n p_0$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Puissances de la matrice du triangle`, prompt: r`Sur un triangle de sommets $1,2,3$, on pose $J=\begin{pmatrix}1&1&1\\ 1&1&1\\ 1&1&1\end{pmatrix}$ et $A=\frac12(J-I_3)$. Cocher les affirmations vraies.`, type: "multi", options: [r`$A^2=\frac14(J+I_3)$`, r`pour $P_0=\begin{pmatrix}0&1&0\end{pmatrix}$, on a $P_1=\begin{pmatrix}\frac12&0&\frac12\end{pmatrix}$`, r`pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, la première coordonnée de $P_n$ vaut $\frac13+\frac23\left(-\frac12\right)^n$`, r`$A^n=\left(-\frac12\right)^n I_3+\frac13\left(1+\left(-\frac12\right)^n\right)J$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver la distribution initiale`, prompt: r`Une chaîne de Markov à deux états a pour matrice de transition $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}4&0{,}6\end{pmatrix}$. La distribution à l'étape $1$ est $P_1=\begin{pmatrix}0{,}6&0{,}4\end{pmatrix}$. Déterminer $p_0$, probabilité d'être dans l'état $1$ à l'étape $0$.`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p6-s1": [
    { title: r`Valeur de $\pi$ pour une matrice donnée`, prompt: r`Une chaîne de Markov à deux états a pour matrice de transition $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}1&0{,}9\end{pmatrix}$, écrite sous la forme $\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$. Son état stable est $\begin{pmatrix}\pi&1-\pi\end{pmatrix}$ avec $\pi=\dfrac{b}{a+b}$. Calculer $\pi$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Seconde coordonnée de l'état stable`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$. La distribution $P_n$ converge vers l'état stable $\begin{pmatrix}\pi&1-\pi\end{pmatrix}$ où $\pi=\dfrac{b}{a+b}$. À quoi est égale la seconde coordonnée $1-\pi$ de cet état stable ?`, type: "qcm", options: [r`$\dfrac{b}{a+b}$`, r`$\dfrac{a}{a+b}$`, r`$\dfrac{a}{b}$`, r`$\dfrac{1-a}{a+b}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul du paramètre $\lambda$`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}65&0{,}35\\ 0{,}15&0{,}85\end{pmatrix}=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$. Calculer $\lambda=1-a-b$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Condition d'oscillation autour de la limite`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$ et $\lambda=1-a-b$. Dans quel cas les coordonnées de $P_n$ oscillent-elles autour de leur limite ?`, type: "qcm", options: [r`$a+b<1$`, r`$a+b=1$`, r`$a+b>1$`, r`$a=b$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Affirmations vraies sur l'état stable`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$, $\lambda=1-a-b$ et $\pi=\dfrac{b}{a+b}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\pi=\dfrac{b}{a+b}$`, r`la limite de $P_n$ dépend de la distribution initiale $P_0$`, r`$(\pi\;\;1-\pi)A=(\pi\;\;1-\pi)$`, r`plus $a+b$ est proche de $1$, plus la convergence est rapide`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Limite d'une chaîne avec distribution initiale`, prompt: r`Une chaîne de Markov à deux états a pour matrice $A=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}35&0{,}65\end{pmatrix}$ et pour distribution initiale $P_0=\begin{pmatrix}0&1\end{pmatrix}$. Sans calculer $P_n$, déterminer la limite de la probabilité $p_n$ d'être dans l'état $1$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Nature de la convergence d'une suite oscillante`, prompt: r`On considère $A=\begin{pmatrix}0{,}3&0{,}7\\ 0{,}5&0{,}5\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$. Que peut-on dire de la suite $(p_n)$ ?`, type: "qcm", options: [r`elle converge vers $\dfrac{5}{12}$ en oscillant autour de cette limite`, r`elle converge de façon monotone vers $\dfrac{5}{12}$`, r`elle converge de façon monotone vers $\dfrac{7}{12}$`, r`elle diverge car $\lambda<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Convergence en une seule étape`, prompt: r`On considère $A=\begin{pmatrix}0{,}4&0{,}6\\ 0{,}4&0{,}6\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Calculer $p_1$, première coordonnée de $P_1$.`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Formule explicite avec distribution initiale $(0;1)$`, prompt: r`On considère $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}4&0{,}6\end{pmatrix}$ et $P_0=\begin{pmatrix}0&1\end{pmatrix}$. Exprimer $p_n$, première coordonnée de $P_n$, en fonction de $n$ pour tout $n\in\mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "2/3-2/3*(2/5)^n", variable: "n" }, difficulty: 3 },
    { title: r`Convergence monotone et état stable`, prompt: r`On considère $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}15&0{,}85\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\lambda=0{,}6$`, r`$(p_n)$ converge vers $\dfrac38$`, r`$(p_n)$ est croissante`, r`$(p_n)$ oscille autour de sa limite`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Rang pour une précision de $10^{-2}$`, prompt: r`On considère $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}2&0{,}8\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$ et $\pi$ sa limite. Déterminer le plus petit entier $n$ tel que $\lvert p_n-\pi\rvert<10^{-2}$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Écart à la limite pour une suite oscillante`, prompt: r`On considère $A=\begin{pmatrix}0{,}2&0{,}8\\ 0{,}3&0{,}7\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$ et $\pi$ sa limite. Quelle égalité est vraie pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$p_n-\pi=\dfrac{8}{11}\times 0{,}1^n$`, r`$p_n-\pi=(-1)^n\dfrac{8}{11}\times 0{,}1^n$`, r`$p_n-\pi=-(-1)^n\dfrac{8}{11}\times 0{,}1^n$`, r`$\pi=\dfrac{8}{11}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver $b$ connaissant l'état stable et $\lambda$`, prompt: r`Une chaîne de Markov à deux états a pour matrice $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$. Son état stable est $\begin{pmatrix}0{,}4&0{,}6\end{pmatrix}$ et l'on sait que $\lambda=1-a-b=0{,}5$. Calculer $b$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 4 },
    { title: r`Convergence sur un triangle`, prompt: r`Sur un triangle de sommets $1,2,3$, la matrice de transition est $A=\dfrac12(J-I_3)$, où $J$ est la matrice $3\times3$ dont tous les coefficients valent $1$. Cocher les affirmations vraies.`, type: "multi", options: [r`pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, la distribution $P_n$ converge vers $\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$`, r`pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, cette convergence est monotone`, r`pour toute distribution initiale $P_0$, $P_n$ converge vers $\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$`, r`pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, l'écart $\lvert p_n-\frac13\rvert$ vaut $\frac23\times\left(\frac12\right)^n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Monotone ou oscillante ?`, prompt: r`On considère $A=\begin{pmatrix}0{,}4&0{,}6\\ 0{,}6&0{,}4\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. La convergence de la suite des distributions $P_n$ vers l'état stable est-elle monotone ou oscillante ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["oscillante", "oscillant", "oscillation"] }, difficulty: 4 },
    { title: r`Rang pour une précision de $10^{-3}$`, prompt: r`On considère $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}5&0{,}5\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$ et $\pi$ sa limite. Déterminer le plus petit entier $n$ tel que $\lvert p_n-\pi\rvert<10^{-3}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Formule explicite avec des coefficients fractionnaires`, prompt: r`On considère $A=\begin{pmatrix}\frac23&\frac13\\ \frac12&\frac12\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$. Donner l'expression explicite de $p_n$, première coordonnée de $P_n$, en fonction de $n$ pour tout $n\in\mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "3/5+2/5*(1/6)^n", variable: "n" }, difficulty: 5 },
    { title: r`Propriétés générales de convergence`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$, $\lambda=1-a-b$ et $\pi=\dfrac{b}{a+b}$. Pour une chaîne de Markov de matrice $A$ et de distribution initiale quelconque $P_0$, cocher les affirmations vraies.`, type: "multi", options: [r`$\lvert\lambda\rvert<1$`, r`si $a+b=1$, alors $P_1$ est l'état stable quelle que soit $P_0$`, r`si $a+b>1$ et $P_0=\begin{pmatrix}1&0\end{pmatrix}$, alors $(p_n)$ est décroissante`, r`$P_n$ converge vers $(\pi\;\;1-\pi)$ pour toute distribution initiale $P_0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Comparaison de deux vitesses de convergence`, prompt: r`Deux chaînes de Markov à deux états ont des paramètres $a,b\in]0;1[$. Pour la première, $a+b=0{,}2$ ; pour la seconde, $a+b=1{,}8$. Que peut-on dire de la vitesse de convergence de leurs distributions vers leur état stable ?`, type: "qcm", options: [r`la première converge plus vite car $\lambda>0$`, r`la seconde converge plus vite car $\lambda<0$`, r`on ne peut pas comparer sans connaître les distributions initiales`, r`les deux convergent à la même vitesse géométrique, avec $\lvert\lambda\rvert=0{,}8$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Rang de proximité sur un triangle`, prompt: r`Sur un triangle de sommets $1,2,3$, la matrice de transition est $A=\frac12(J-I_3)$ et la distribution initiale est $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$. La première coordonnée de $P_n$ est $p_n=\frac13+\frac23\left(-\frac12\right)^n$. Déterminer le plus petit entier $n$ tel que $\lvert p_n-\frac13\rvert<\frac1{1000}$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p7-s0": [
    { title: r`Ce dont dépend la loi du saut suivant`, prompt: r`Dans une marche aléatoire $(X_n)_{n\in\mathbb{N}}$ sur un graphe, la loi de $X_{n+1}$ connaissant $X_0,\dots,X_n$ dépend :`, type: "qcm", options: [r`de toute la trajectoire passée`, r`uniquement de la position courante $X_n$`, r`uniquement de la position initiale $X_0$`, r`du nombre total de sommets du graphe`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier saut depuis le sommet 1`, prompt: r`Depuis le sommet $1$ d'un graphe probabiliste, un mobile peut aller vers le sommet $2$ avec le poids $0{,}4$ ou vers le sommet $3$ avec le poids $0{,}6$. Partant du sommet $1$, calculer la probabilité qu'il soit en $3$ à l'étape $1$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Nom de la propriété sans mémoire`, prompt: r`Comment qualifie-t-on la propriété d'un processus discret $(X_n)$ pour lequel la loi de $X_{n+1}$ ne dépend que de la position courante $X_n$ ?`, type: "short", answer: { type: "short", accepted: ["Markov", "propriété de Markov"] }, difficulty: 1 },
    { title: r`Somme des poids sortant d'un sommet`, prompt: r`Dans un graphe probabiliste décrivant une marche aléatoire, la somme des poids des arcs issus d'un sommet donné vaut :`, type: "qcm", options: [r`$0$`, r`le degré du sommet`, r`$1$`, r`le nombre de sommets du graphe`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compléter un poids manquant`, prompt: r`Depuis le sommet $2$, un mobile peut aller en $1$ avec le poids $0{,}15$, en $3$ avec le poids $0{,}55$, ou en $4$ avec un poids inconnu. Calculer ce poids manquant.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 2 },
    { title: r`Probabilité en l'état 2 à l'étape 2`, prompt: r`Une marche aléatoire sur trois états a pour matrice de transition $A=\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0{,}6 & 0{,}4 & 0 \end{pmatrix}$. Partant de l'état $1$, calculer la probabilité de se trouver en l'état $2$ à l'étape $2$.`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 2 },
    { title: r`Lecture du coefficient $a_{ij}$`, prompt: r`Dans la matrice de transition $A=(a_{ij})$ d'une marche aléatoire, le coefficient $a_{ij}$ (ligne $i$, colonne $j$) représente :`, type: "qcm", options: [r`la probabilité de passer de l'état $i$ à l'état $j$ en une étape`, r`la probabilité de passer de l'état $j$ à l'état $i$ en une étape`, r`le nombre d'arcs allant de $i$ vers $j$`, r`la probabilité d'être dans l'état $i$ à l'étape $n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la matrice de transition`, prompt: r`Cocher les affirmations vraies pour la matrice de transition $A$ d'une marche aléatoire sur un graphe à $r$ sommets.`, type: "multi", options: [r`tous les coefficients de $A$ sont dans $[0,1]$`, r`la somme des coefficients de chaque ligne de $A$ vaut $1$`, r`la matrice $A$ est toujours symétrique`, r`la somme des coefficients de chaque colonne de $A$ vaut $1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Retour au sommet initial à l'étape 3`, prompt: r`Un mobile se déplace sur trois sommets : depuis $1$, il va en $2$ ou en $3$ avec probabilité $\frac12$ chacune ; depuis $2$, il va en $1$ avec probabilité $1$ ; depuis $3$, il va en $2$ avec probabilité $1$. Partant de $1$, calculer la probabilité d'être revenu en $1$ à l'étape $3$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Probabilité d'un trajet en trois étapes`, prompt: r`Une marche aléatoire a pour matrice $A=\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}4 & 0 & 0{,}6 \\ 0{,}1 & 0{,}7 & 0{,}2 \end{pmatrix}$. Partant de l'état $1$, calculer la probabilité que la trajectoire soit $1\to 3\to 2\to 3$.`, type: "numeric", answer: { type: "numeric", value: 0.126 }, difficulty: 3 },
    { title: r`Marche sans demi-tour et propriété de Markov`, prompt: r`Un mobile se déplace sur un graphe et, à chaque étape, choisit son prochain sommet uniquement parmi les voisins autres que celui d'où il vient (il ne revient jamais immédiatement en arrière). Peut-on modéliser sa trajectoire par une marche aléatoire sur les sommets du graphe ?`, type: "qcm", options: [r`Oui, car il se déplace toujours d'un sommet vers un voisin.`, r`Oui, car le choix reste aléatoire à chaque étape.`, r`Non, car la loi du prochain sommet dépend aussi du sommet précédent.`, r`Non, car le mobile ne peut jamais visiter deux fois le même sommet.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ne pas se trouver au sommet de départ`, prompt: r`Une marche aléatoire sur trois états a pour matrice $A=\begin{pmatrix} 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}5 & 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}4 & 0{,}2 \end{pmatrix}$. Partant de l'état $1$, calculer la probabilité de ne pas être en l'état $1$ à l'étape $2$.`, type: "numeric", answer: { type: "numeric", value: 0.57 }, difficulty: 3 },
    { title: r`Quatrième poids en fonction du paramètre`, prompt: r`Depuis un sommet d'un graphe probabiliste, un mobile peut emprunter quatre arcs de poids respectifs $p$, $2p$, $p$ et $x$, avec $0<p<0{,}25$. Exprimer $x$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "1-4*p", variable: "p" }, difficulty: 4 },
    { title: r`Situations modélisables par une marche aléatoire`, prompt: r`Cocher les situations qui peuvent être modélisées par une marche aléatoire sur un graphe, c'est-à-dire dont la loi de l'état suivant ne dépend que de l'état présent.`, type: "multi", options: [r`Un mobile sur un graphe dont la probabilité d'aller de $i$ à $j$ ne dépend que de $i$ et de $j$.`, r`Un automate qui, à chaque étape, saute vers un voisin tiré au sort, indépendamment de tout le passé.`, r`Un marcheur qui, à chaque carrefour, choisit sa direction en fonction de la météo observée depuis son départ.`, r`Un système dont la loi de l'état suivant dépend de l'état présent et de l'état de l'avant-veille.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Probabilité en l'état 3 à l'étape 3`, prompt: r`Soit $A=\begin{pmatrix} 0{,}1 & 0{,}5 & 0{,}4 \\ 0{,}2 & 0{,}6 & 0{,}2 \\ 0{,}5 & 0{,}1 & 0{,}4 \end{pmatrix}$ la matrice de transition d'une marche aléatoire. Partant de l'état $1$, calculer la probabilité de se trouver en l'état $3$ à l'étape $3$.`, type: "numeric", answer: { type: "numeric", value: 0.322 }, difficulty: 4 },
    { title: r`Modélisation d'une marche sans demi-tour`, prompt: r`Une fourmi se déplace sur un graphe sans jamais rester sur place ni revenir immédiatement sur ses pas. Pour que sa position soit une chaîne de Markov, quels états faut-il choisir ?`, type: "qcm", options: [r`Les sommets, car la position courante suffit toujours à déterminer la loi du saut suivant.`, r`Les arêtes non orientées, car chaque déplacement emprunte une arête.`, r`Les couples (départ, arrivée) de la première étape seulement.`, r`Les arcs orientés (sommet précédent, sommet courant), car le choix du suivant dépend de l'arête qui vient d'être parcourue.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Propriétés d'une trajectoire de Markov`, prompt: r`Cocher les affirmations vraies pour une marche aléatoire de matrice de transition $A=(a_{ij})$ sur un graphe fini.`, type: "multi", options: [r`La probabilité du trajet $i_0\to i_1\to\cdots\to i_n$ vaut $a_{i_0i_1}a_{i_1i_2}\cdots a_{i_{n-1}i_n}$.`, r`La loi de $X_2$ partant de $i$ est la ligne $i$ de la matrice $A^2$.`, r`Pour déterminer la loi de $X_{n+1}$, il faut connaître toute la trajectoire $X_0,\dots,X_n$.`, r`Deux marches aléatoires sur le même graphe ont forcément la même matrice de transition.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Conditionnement par l'étape intermédiaire`, prompt: r`Soit $A=\begin{pmatrix} 0{,}3 & 0{,}3 & 0{,}4 \\ 0{,}5 & 0{,}1 & 0{,}4 \\ 0{,}5 & 0{,}3 & 0{,}2 \end{pmatrix}$. Partant de l'état $1$, on sait qu'à l'étape $2$ le mobile est en l'état $3$. Calculer la probabilité qu'il ait été en l'état $1$ à l'étape $1$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 5 },
    { title: r`Retour en l'état 2 avec un paramètre`, prompt: r`Une marche aléatoire sur trois états a pour matrice $A=\begin{pmatrix} 0 & 1 & 0 \\ p & 0 & 1-p \\ 1/2 & 1/2 & 0 \end{pmatrix}$ avec $0\le p\le 1$. Partant de l'état $2$, exprimer la probabilité de se retrouver en l'état $2$ à l'étape $2$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "(1+p)/2", variable: "p" }, difficulty: 6 },
    { title: r`Trois étapes sur un graphe à quatre sommets`, prompt: r`Soit $A=\begin{pmatrix} 0 & 0{,}4 & 0{,}6 & 0 \\ 0{,}5 & 0 & 0{,}25 & 0{,}25 \\ 0{,}25 & 0{,}5 & 0 & 0{,}25 \\ 0 & 0{,}5 & 0{,}5 & 0 \end{pmatrix}$. Partant de l'état $1$, calculer la probabilité de se trouver en l'état $4$ à l'étape $3$.`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p7-s1": [
    { title: r`Probabilité d'un voisin donné depuis un sommet de degré 4`, prompt: r`Dans un graphe non orienté, un sommet $i$ est de degré $4$. En marche aléatoire simple, la probabilité de sauter depuis $i$ sur un voisin donné est :`, type: "qcm", options: [r`$1$`, r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier saut sur le cycle $C_6$`, prompt: r`On considère le cycle $C_6$ de sommets $1,2,3,4,5,6$ reliés dans cet ordre en boucle. En marche aléatoire simple, partant du sommet $1$, calculer la probabilité d'être au sommet $2$ à l'étape $1$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Coefficient de transition entre deux sommets voisins`, prompt: r`Dans la matrice de transition $A=(a_{ij})$ de la marche aléatoire simple sur un graphe non orienté, si $i$ et $j$ sont reliés par une arête, alors :`, type: "qcm", options: [r`$a_{ij}=0$`, r`$a_{ij}=\frac{1}{\deg(j)}$`, r`$a_{ij}=\frac{1}{\deg(i)}$`, r`$a_{ij}=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Saut du centre d'une étoile à trois feuilles`, prompt: r`Le graphe $G$ a pour sommets $1,2,3,4$ et pour arêtes $\{1,2\}$, $\{1,3\}$, $\{1,4\}$. En marche aléatoire simple, partant du sommet $1$, calculer la probabilité d'être au sommet $2$ à l'étape $1$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 1 },
    { title: r`Vocabulaire des graphes à degrés constants`, prompt: r`Comment appelle-t-on un graphe non orienté dont tous les sommets ont le même degré $k$ ?`, type: "short", answer: { type: "short", accepted: ["régulier", "graphe régulier"] }, difficulty: 2 },
    { title: r`Probabilité en le sommet 2 à l'étape 3 sur un chemin`, prompt: r`On considère le chemin à quatre sommets $1-2-3-4$, c'est-à-dire les arêtes $\{1,2\}$, $\{2,3\}$ et $\{3,4\}$. En marche aléatoire simple, partant du sommet $1$, calculer la probabilité d'être au sommet $2$ à l'étape $3$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Matrice de transition d'un graphe régulier`, prompt: r`Soit $G$ un graphe non orienté $k$-régulier à $r$ sommets, de matrice d'adjacence $M$. La matrice de transition de la marche aléatoire simple sur $G$ est :`, type: "qcm", options: [r`$\frac{1}{k}M$`, r`$kM$`, r`$M$`, r`$\frac{1}{r}M$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la matrice d'une marche simple`, prompt: r`Cocher les affirmations vraies pour la matrice de transition $A$ de la marche aléatoire simple sur un graphe non orienté sans sommet isolé.`, type: "multi", options: [r`la matrice $A$ est toujours symétrique`, r`la somme des coefficients de chaque ligne de $A$ vaut $1$`, r`pour deux sommets voisins $i$ et $j$, on a $a_{ij}=\frac{1}{\deg(i)}$`, r`la somme des coefficients de chaque colonne de $A$ vaut toujours $1$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Probabilité en le sommet 2 à l'étape 2 sur le triangle`, prompt: r`Sur le triangle $K_3$ de sommets $1,2,3$ (toutes les paires sont reliées), en marche aléatoire simple, partant du sommet $1$, calculer la probabilité d'être au sommet $2$ à l'étape $2$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Deux étapes sur le graphe complet $K_4$`, prompt: r`Sur le graphe complet $K_4$ de sommets $1,2,3,4$, en marche aléatoire simple, partant du sommet $1$, calculer la probabilité d'être au sommet $2$ à l'étape $2$.`, type: "numeric", answer: { type: "numeric", value: 0.2222222222222222 }, difficulty: 3 },
    { title: r`Comportement de la marche sur le cycle $C_4$`, prompt: r`Sur le cycle $C_4$, partant d'un sommet, que peut-on dire de la suite des distributions $(P_n)$ de la marche aléatoire simple ?`, type: "qcm", options: [r`Elle converge vers la loi uniforme.`, r`Elle est constante.`, r`Elle alterne entre deux distributions sans converger.`, r`Elle converge vers une distribution concentrée sur deux sommets.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retour sur une feuille d'une étoile à quatre feuilles`, prompt: r`Le graphe $G$ a pour sommets $1,2,3,4,5$ et pour arêtes $\{1,2\}$, $\{1,3\}$, $\{1,4\}$, $\{1,5\}$. En marche aléatoire simple, partant de la feuille $2$, calculer la probabilité de revenir en $2$ à l'étape $2$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Reconnaître les graphes bipartis`, prompt: r`Cocher les graphes qui sont bipartis.`, type: "multi", options: [r`le cycle $C_4$`, r`le triangle $K_3$`, r`le chemin à $4$ sommets`, r`le cycle $C_5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Traverser un chemin de cinq sommets en quatre étapes`, prompt: r`On considère le chemin à cinq sommets $1-2-3-4-5$, avec les arêtes $\{1,2\}$, $\{2,3\}$, $\{3,4\}$ et $\{4,5\}$. En marche aléatoire simple, partant du sommet $1$, calculer la probabilité de se trouver au sommet $5$ à l'étape $4$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Caractérisation des graphes bipartis`, prompt: r`Un graphe non orienté est biparti si et seulement si :`, type: "qcm", options: [r`toutes ses chaînes fermées sont de longueur paire`, r`il possède un cycle de longueur impaire`, r`tous ses sommets ont le même degré`, r`il est connexe`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Retour au départ à l'étape 3 sur $K_5$`, prompt: r`Sur le graphe complet $K_5$ de sommets $1,2,3,4,5$, en marche aléatoire simple, partant du sommet $1$, calculer la probabilité d'être revenu au sommet $1$ à l'étape $3$.`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 4 },
    { title: r`Marche simple sur un graphe biparti connexe`, prompt: r`Sur un graphe biparti connexe possédant au moins une arête, la marche aléatoire simple partant d'un sommet :`, type: "qcm", options: [r`converge toujours vers la loi uniforme`, r`alterne entre les deux classes de sommets et ne converge pas`, r`n'admet aucun état stable`, r`reste constante`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Affirmations sur la marche simple et les graphes réguliers`, prompt: r`Cocher les affirmations vraies concernant la marche aléatoire simple sur un graphe non orienté.`, type: "multi", options: [r`Si le graphe est connexe, biparti et possède au moins une arête, la distribution partant d'un sommet ne converge pas.`, r`Si le graphe est $k$-régulier, chaque transition le long d'une arête vaut $\frac{1}{k}$.`, r`Sur un graphe biparti connexe, il n'existe aucun état stable.`, r`Un graphe $k$-régulier à $r$ sommets possède $\frac{kr}{2}$ arêtes.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Probabilité d'atteindre un sommet donné de $K_n$ en deux étapes`, prompt: r`Sur le graphe complet $K_n$ à $n\ge 2$ sommets, en marche aléatoire simple, partant d'un sommet $i$, exprimer en fonction de $n$ la probabilité d'être en un sommet $j$ distinct de $i$ à l'étape $2$.`, type: "expression", answer: { type: "expression", expected: "(n-2)/(n-1)^2", variable: "n" }, difficulty: 6 },
    { title: r`Retour au sommet de degré 3 d'un triangle avec pendentif`, prompt: r`Le graphe $G$ a pour sommets $1,2,3,4$ et pour arêtes $\{1,2\}$, $\{1,3\}$, $\{2,3\}$ et $\{1,4\}$. En marche aléatoire simple, partant du sommet $1$, calculer la probabilité de revenir au sommet $1$ à l'étape $2$.`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p7-s2": [
    { title: r`Conditionnement utilisé dans l'analyse au premier pas`, prompt: r`Dans la méthode de l'analyse au premier pas, pour calculer une probabilité $\mathbb{P}(E\mid X_0=i)$ portant sur l'avenir de la marche, on conditionne par :`, type: "qcm", options: [r`le dernier saut`, r`le premier saut`, r`l'état final`, r`le nombre total d'étapes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appliquer la formule $u_2=0{,}3u_1+0{,}7u_3$`, prompt: r`On considère une marche aléatoire sur $\{1,2,3\}$ où $1$ et $3$ sont absorbants, et où depuis $2$ le mobile va en $1$ avec probabilité $0{,}3$ et en $3$ avec probabilité $0{,}7$. On note $u_i$ la probabilité d'atteindre $3$ avant $1$ en partant de $i$. En écrivant $u_2=0{,}3u_1+0{,}7u_3$, calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Nom de la méthode du premier saut`, prompt: r`Quel nom donne-t-on à la méthode qui consiste à écrire $\mathbb{P}(E\mid X_0=i)=\sum_j a_{ij}\mathbb{P}(E\mid X_1=j)$ en conditionnant sur le premier saut ?`, type: "short", answer: { type: "short", accepted: ["analyse au premier pas", "premier pas"] }, difficulty: 1 },
    { title: r`Valeurs aux bornes absorbantes`, prompt: r`Sur le chemin $1-2-3$, les états $1$ et $3$ sont absorbants et, partant de $2$, le mobile va en $1$ ou en $3$ avec la même probabilité $\frac12$. On note $u_i$ la probabilité d'être absorbé en $3$ en partant de $i$. Que valent $u_1$ et $u_3$ ?`, type: "qcm", options: [r`$u_1=1$ et $u_3=0$`, r`$u_1=0$ et $u_3=1$`, r`$u_1=u_3=\frac12$`, r`$u_1=0$ et $u_3=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre une équation du premier pas donnée`, prompt: r`Soit $(u_i)$ des probabilités d'absorption vérifiant $u_2=\frac13u_1+\frac12u_2+\frac16u_3$, avec $u_1=0$ et $u_3=1$. Calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 2 },
    { title: r`Absorption en l'état 1 dans une chaîne à trois états`, prompt: r`Dans un graphe probabiliste à trois états, $1$ et $3$ sont absorbants. Depuis $2$, le mobile va en $1$ avec probabilité $0{,}15$, reste en $2$ avec probabilité $0{,}25$ et va en $3$ avec probabilité $0{,}60$. Calculer la probabilité d'être absorbé en $1$ en partant de $2$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Équation du premier pas avec un séjour sur place`, prompt: r`Sur le chemin $1-2-3$ avec $1$ et $3$ absorbants, on note $u_i$ la probabilité d'être absorbé en $3$ partant de $i$. Depuis $2$, le mobile va en $1$, reste en $2$ ou va en $3$ avec la probabilité $\frac13$ chacune. Quelle équation l'analyse au premier pas donne-t-elle pour $u_2$ ?`, type: "qcm", options: [r`$u_2=\frac13u_2+\frac13$`, r`$u_2=\frac13u_2$`, r`$u_2=\frac13$`, r`$u_2=\frac23u_2+\frac13$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Absorption en l'état 3 avec des fractions`, prompt: r`Dans un graphe probabiliste à trois états, $1$ et $3$ sont absorbants. Depuis $2$, le mobile va en $1$ avec probabilité $\frac16$, reste en $2$ avec probabilité $\frac13$ et va en $3$ avec probabilité $\frac12$. Calculer la probabilité d'être absorbé en $3$ en partant de $2$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Affirmations sur un chemin à deux états absorbants`, prompt: r`Sur le chemin $1-2-3$ avec $1$ et $3$ absorbants, depuis $2$ le mobile va en $1$ avec probabilité $p$ et en $3$ avec probabilité $1-p$, où $0<p<1$. On note $u_i$ la probabilité d'être absorbé en $3$ partant de $i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$u_1=0$ et $u_3=1$`, r`$u_2=p$`, r`$u_2=1-p$`, r`$u_2=\frac12$ pour tout $p$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Calcul direct d'une moyenne pondérée`, prompt: r`On a $u_2=\frac12u_1+\frac12u_3$ avec $u_1=0$ et $u_3=1$. Que vaut $u_2$ ?`, type: "qcm", options: [r`$0$`, r`$\frac14$`, r`$1$`, r`$\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Probabilité d'absorption sur un chemin à quatre sommets`, prompt: r`Sur le chemin à quatre sommets $1-2-3-4$, les états $1$ et $4$ sont absorbants. Depuis $2$, le mobile va en $1$ avec probabilité $\frac14$ et en $3$ avec probabilité $\frac34$ ; depuis $3$, il va en $2$ avec probabilité $\frac12$ et en $4$ avec probabilité $\frac12$. On note $u_i$ la probabilité d'être absorbé en $4$ partant de $i$. Calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Propriétés des probabilités d'absorption`, prompt: r`Soit $G$ un graphe probabiliste fini possédant deux états absorbants $A$ et $B$, tous les autres états permettant d'atteindre $A$ ou $B$. On note $h_i$ la probabilité d'être absorbé en $A$ en partant de $i$. Cocher les affirmations vraies.`, type: "multi", options: [r`$h_A=1$ et $h_B=0$`, r`pour tout autre état $i$, $h_i=\sum_j a_{ij}h_j$`, r`$h_i=1$ pour tout état $i$`, r`$0\le h_i\le 1$ pour tout état $i$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Deux états intérieurs aux sauts équiprobables`, prompt: r`Sur le chemin à quatre sommets $1-2-3-4$, les états $1$ et $4$ sont absorbants. Depuis chacun des sommets intérieurs $2$ et $3$, le mobile saute sur chacun de ses deux voisins avec probabilité $\frac12$. On note $u_i$ la probabilité d'être absorbé en $4$ partant de $i$. Calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 4 },
    { title: r`Certitude de l'absorption`, prompt: r`Sur le chemin $1-2-3$ avec $1$ et $3$ absorbants, partant de $2$ le mobile va en $1$ avec probabilité $0{,}4$ et en $3$ avec probabilité $0{,}6$. Quelle est la probabilité que le mobile finisse par être absorbé, en $1$ ou en $3$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}6$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Probabilité d'absorption en fonction d'un paramètre`, prompt: r`Sur le chemin $1-2-3$ avec $1$ et $3$ absorbants, depuis $2$ le mobile va en $1$ avec probabilité $p$, reste en $2$ avec probabilité $\frac13$ et va en $3$ avec probabilité $\frac23-p$, où $0\le p\le\frac23$. On note $u_2$ la probabilité d'être absorbé en $3$ partant de $2$. Exprimer $u_2$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "(2-3*p)/2", variable: "p" }, difficulty: 4 },
    { title: r`Probabilité d'absorption en 4 partant de 3`, prompt: r`Dans un graphe probabiliste à quatre états, $1$ et $4$ sont absorbants. Depuis $2$, le mobile va en $1$ avec probabilité $0{,}2$, reste en $2$ avec probabilité $0{,}2$ et va en $3$ avec probabilité $0{,}6$. Depuis $3$, il va en $2$ avec probabilité $0{,}4$, reste en $3$ avec probabilité $0{,}2$ et va en $4$ avec probabilité $0{,}4$. On note $u_i$ la probabilité d'être absorbé en $4$ partant de $i$. Calculer $u_3$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 4 },
    { title: r`Unicité de la solution du système d'absorption`, prompt: r`Soit $G$ un graphe probabiliste fini tel que, depuis tout état non absorbant, l'absorption en $A$ ou en $B$ finit par se produire avec probabilité $1$. On note $u_i$ la probabilité d'être absorbé en $A$ partant de $i$. Le système formé des équations $u_i=\sum_j a_{ij}u_j$ pour les états non absorbants, avec $u_A=1$ et $u_B=0$ :`, type: "qcm", options: [r`n'admet aucune solution`, r`admet une unique solution`, r`admet exactement deux solutions`, r`admet une infinité de solutions`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Fondements de l'analyse au premier pas`, prompt: r`Cocher les affirmations vraies concernant la méthode de l'analyse au premier pas.`, type: "multi", options: [r`Elle repose sur la propriété de Markov et la formule des probabilités totales.`, r`Elle conduit à un système linéaire dont les inconnues sont les probabilités cherchées.`, r`Pour la cible absorbante $A$, la probabilité d'absorption en $A$ partant de $A$ vaut $1$.`, r`Elle ne s'applique qu'aux chaînes possédant exactement deux états.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Absorption en 5 sur un chemin à cinq sommets`, prompt: r`Sur le chemin à cinq sommets $1-2-3-4-5$, les états $1$ et $5$ sont absorbants. Depuis chacun des sommets intérieurs $2$, $3$ et $4$, le mobile saute sur chacun de ses deux voisins avec probabilité $\frac12$. On note $u_i$ la probabilité d'être absorbé en $5$ partant de $i$. Calculer $u_2$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Absorption indépendante d'un paramètre`, prompt: r`Sur le chemin $1-2-3$ avec $1$ et $3$ absorbants, depuis $2$ le mobile va en $1$ avec probabilité $p$, en $3$ avec probabilité $2p$ et reste en $2$ avec probabilité $1-3p$, où $0<p<\frac13$. On note $u_2$ la probabilité d'être absorbé en $3$ partant de $2$. Que vaut $u_2$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac23$`, r`$p$`, r`$1-3p$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p7-s3": [
    { title: r`Loi de la position après un seul saut`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Quelle est la loi de $X_1$ ?`, type: "qcm", options: [r`$X_1$ vaut $1$ avec certitude`, r`$X_1$ prend les valeurs $-1$ et $1$, chacune avec probabilité $\frac12$`, r`$X_1$ prend les valeurs $-1$, $0$ et $1$ avec probabilité $\frac13$`, r`$X_1$ prend les valeurs $0$ et $1$ avec probabilité $\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité d'atteindre 2 en deux étapes`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Calculer $\mathbb{P}(X_2=2)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Probabilité d'être en 1 à l'étape 3`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Calculer $\mathbb{P}(X_3=1)$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 1 },
    { title: r`Parité de la position à l'étape 4`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Peut-on avoir $X_4=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Probabilité d'être en 1 à l'étape 4`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Que vaut $\mathbb{P}(X_4=1)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{16}$`, r`$\frac{1}{4}$`, r`$\frac{1}{8}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Probabilité d'être en 1 à l'étape 5`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Calculer $\mathbb{P}(X_5=1)$.`, type: "numeric", answer: { type: "numeric", value: 0.3125 }, difficulty: 2 },
    { title: r`Formule générale de la loi de $X_n$`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Pour $n$ et $j$ de même parité, $\mathbb{P}(X_n=j)$ vaut :`, type: "qcm", options: [r`$\binom{n}{j}2^{-n}$`, r`$\binom{2n}{n+j}2^{-n}$`, r`$\binom{n}{(n+j)/2}2^{-n}$`, r`$\binom{n}{(n+j)/2}2^{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compter les trajectoires menant à 3 en cinq étapes`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et effectue $5$ sauts de $+1$ ou de $-1$. Combien de trajectoires (suites de $5$ sauts) conduisent de $0$ à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Propriétés de la loi de $X_n$ sur $\mathbb{Z}$`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Cocher les affirmations vraies.`, type: "multi", options: [r`$X_n$ a la même parité que $n$.`, r`$\mathbb{P}(X_n=j)=0$ si $n$ et $j$ n'ont pas la même parité.`, r`$X_n$ suit la loi uniforme sur $\{-n,-n+2,\dots,n\}$.`, r`La loi de $X_n$ est donnée par la formule du binôme.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Probabilité d'être en 2 à l'étape 10`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Calculer $\mathbb{P}(X_{10}=2)$.`, type: "numeric", answer: { type: "numeric", value: 0.205078125 }, difficulty: 3 },
    { title: r`Probabilité d'être en 2 à l'étape 6`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Calculer $\mathbb{P}(X_6=2)$.`, type: "numeric", answer: { type: "numeric", value: 0.234375 }, difficulty: 3 },
    { title: r`Probabilité de revenir en 0 à l'étape $2m$`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Pour $m\ge 1$, la probabilité $\mathbb{P}(X_{2m}=0)$ vaut :`, type: "qcm", options: [r`$\binom{2m}{m}2^{-m}$`, r`$\binom{m}{2m}2^{-2m}$`, r`$2^{-2m}$`, r`$\binom{2m}{m}2^{-2m}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus petit $n$ tel que $\mathbb{P}(X_n=n)<0{,}01$`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Quel est le plus petit entier $n\ge 1$ tel que $\mathbb{P}(X_n=n)<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Probabilité d'être en $n$ à l'étape $n$`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Exprimer $\mathbb{P}(X_n=n)$ en fonction de $n$ pour $n\ge 1$.`, type: "expression", answer: { type: "expression", expected: "(1/2)^n", variable: "n" }, difficulty: 4 },
    { title: r`Comportement de la marche sur $\mathbb{Z}$ quand $n$ augmente`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Cocher les affirmations vraies.`, type: "multi", options: [r`L'état $X_n$ ne se stabilise pas.`, r`L'écart typique $\lvert X_n\rvert$ est de l'ordre de $\sqrt{n}$.`, r`La probabilité $\mathbb{P}(X_n=0)$ tend vers $1$.`, r`La marche sur $\mathbb{Z}$ possède un unique état stable.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Probabilité de revenir en 0 à l'étape 8`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Calculer $\mathbb{P}(X_8=0)$.`, type: "numeric", answer: { type: "numeric", value: 0.2734375 }, difficulty: 4 },
    { title: r`Limite de $\mathbb{P}(X_{2m}=0)$ quand $m$ augmente`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. Comment se comporte $\mathbb{P}(X_{2m}=0)$ quand $m$ tend vers $+\infty$ ?`, type: "qcm", options: [r`elle tend vers $0$`, r`elle tend vers $1$`, r`elle reste égale à $\frac12$`, r`elle tend vers $\frac12$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Distribution limite et structure du graphe`, prompt: r`D'après l'ouverture du cours sur le cas de la droite réelle, cocher les affirmations vraies.`, type: "multi", options: [r`Toute chaîne de Markov possède une distribution limite.`, r`L'existence d'une distribution limite dépend de la structure du graphe (connexité, périodicité, hasard).`, r`Sur $\mathbb{Z}$, la marche diffuse et l'état ne se stabilise pas.`, r`Un arc de probabilité nulle figure dans le graphe probabiliste.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Nombre de trajectoires de retour en 10 étapes`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et effectue $10$ sauts de $+1$ ou de $-1$. Combien de trajectoires (suites de $10$ sauts) reviennent en $0$ à l'étape $10$ ?`, type: "numeric", answer: { type: "numeric", value: 252 }, difficulty: 6 },
    { title: r`Comportement de la distribution $P_n$ sur $\mathbb{Z}$`, prompt: r`Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou de $-1$ avec la probabilité $\frac12$ chacune. On note $P_n$ la loi de $X_n$. Que peut-on dire de la suite $(P_n)$ ?`, type: "qcm", options: [r`$P_n$ est à support dans $\{-n,\dots,n\}$ et ne converge vers aucune distribution quand $n\to+\infty$.`, r`$P_n$ converge vers la loi uniforme sur $\mathbb{Z}$.`, r`$P_n$ est constante égale à $\frac{1}{2n+1}$ sur $\{-n,\dots,n\}$.`, r`$P_n$ converge vers la mesure de Dirac en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p8-s0": [
    { title: r`Définition d'un état stable`, prompt: r`Soit $A$ une matrice de transition à $r$ états et $P=\begin{pmatrix}p_1&\cdots&p_r\end{pmatrix}$ un état probabiliste. $P$ est un état stable de $A$ si et seulement si :`, type: "qcm", options: [r`$AP=P$ avec $p_i\ge 0$ et $\sum p_i=1$`, r`$PA=P$ sans condition sur la somme des coordonnées`, r`$PA=P$ avec $p_i\ge 0$ et $\sum p_i=1$`, r`$P^{\mathsf{T}}A=P^{\mathsf{T}}$ avec $\sum p_i=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer la première coordonnée de $PA$`, prompt: r`Soit $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}4&0{,}6\end{pmatrix}$ et $P=\begin{pmatrix}0{,}8&0{,}2\end{pmatrix}$. Calculer la première coordonnée de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Valeur propre associée à un état stable`, prompt: r`Si $P$ est un état stable de la matrice de transition $A$, alors $P^{\mathsf{T}}$ est un vecteur propre de $A^{\mathsf{T}}$. À quelle valeur propre est-il associé ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Distribution constante à partir d'un état stable`, prompt: r`Soit $P$ un état stable de $A$. Si la distribution initiale est $P_0=P$, alors pour tout entier $n\ge 0$ :`, type: "qcm", options: [r`$P_n=P$`, r`$P_n=0$`, r`$P_n=A^n$`, r`$P_n$ converge seulement vers $P$ sans lui être égale`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Vérifier la stabilité par le produit $PA$`, prompt: r`Soit $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}25&0{,}75\end{pmatrix}$ et $P=\begin{pmatrix}0{,}5&0{,}5\end{pmatrix}$. Calculer la première coordonnée de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Reconnaître l'état stable parmi quatre vecteurs`, prompt: r`Parmi les vecteurs suivants, lequel est un état stable de $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}2&0{,}8\end{pmatrix}$ ?`, type: "qcm", options: [r`$\begin{pmatrix}\frac23&\frac13\end{pmatrix}$`, r`$\begin{pmatrix}\frac12&\frac12\end{pmatrix}$`, r`$\begin{pmatrix}0{,}4&0{,}6\end{pmatrix}$`, r`$\begin{pmatrix}\frac13&\frac23\end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Déterminer le paramètre d'un état stable`, prompt: r`Soit $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$. On cherche $p\in[0,1]$ tel que $P=\begin{pmatrix}p&1-p\end{pmatrix}$ soit un état stable de $A$. Calculer $p$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Traduction matricielle de la condition $PA=P$`, prompt: r`Soit $A$ une matrice de transition à $r$ états et $P$ un état probabiliste. La condition « $P$ est un état stable de $A$ » équivaut à :`, type: "qcm", options: [r`$(A-I_r)P^{\mathsf{T}}=0$ et $\sum p_i=1$`, r`$(A^{\mathsf{T}}-I_r)P^{\mathsf{T}}=0$ avec $p_i\ge 0$ et $\sum p_i=1$`, r`$(A^{\mathsf{T}}+I_r)P^{\mathsf{T}}=0$ avec $\sum p_i=1$`, r`$AP^{\mathsf{T}}=0$ avec $\sum p_i=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Conséquences de la stabilité`, prompt: r`Soit $P$ un état stable de la matrice de transition $A$. Cocher les affirmations vraies.`, type: "multi", options: [r`$PA=P$`, r`$PA^2=P$`, r`$P$ est un vecteur propre à droite de $A$ pour la valeur propre $1$`, r`les coefficients de $P$ sont positifs ou nuls et leur somme vaut $1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Produit $PA$ avec deux lignes identiques`, prompt: r`Soit $A=\begin{pmatrix}0{,}2&0{,}8\\ 0{,}2&0{,}8\end{pmatrix}$ et $P=\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}$. Calculer la première coordonnée de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Combinaison de deux états stables`, prompt: r`Soit $P$ et $Q$ deux états stables d'une même matrice de transition $A$, et $\lambda\in[0,1]$. Alors $\lambda P+(1-\lambda)Q$ est :`, type: "qcm", options: [r`jamais un état stable`, r`seulement un état stable si $\lambda=0$ ou $\lambda=1$`, r`toujours un état stable`, r`seulement un état stable si $P=Q$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Stabilité de la loi uniforme sur le triangle`, prompt: r`Soit $A=\begin{pmatrix}0&\frac12&\frac12\\ \frac12&0&\frac12\\ \frac12&\frac12&0\end{pmatrix}$ et $P=\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$. Calculer la première coordonnée de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 3 },
    { title: r`Conditions nécessaires pour un état stable`, prompt: r`Soit $A$ une matrice de transition à trois états. Cocher les conditions qui sont nécessaires pour que $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ soit un état stable de $A$.`, type: "multi", options: [r`$p_1+p_2+p_3=1$`, r`$p_1\ge 0$, $p_2\ge 0$ et $p_3\ge 0$`, r`$PA=P$`, r`$p_1=p_2=p_3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Troisième coordonnée de $PA$ pour un état stable`, prompt: r`Soit $A=\begin{pmatrix}0{,}6&0{,}25&0{,}15\\ 0{,}1&0{,}75&0{,}15\\ 0{,}1&0{,}25&0{,}65\end{pmatrix}$ et $P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\end{pmatrix}$. Calculer la troisième coordonnée de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Vecteur propre de $A^{\mathsf{T}}$`, prompt: r`Pour une matrice de transition $A$, un état probabiliste $P$ est stable si et seulement si $P^{\mathsf{T}}$ est un vecteur propre de $A^{\mathsf{T}}$ pour la valeur propre :`, type: "qcm", options: [r`$0$`, r`$-1$`, r`$1$`, r`le nombre d'états $r$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre d'états stables d'une matrice à trois états`, prompt: r`Soit $A=\begin{pmatrix}0&1&0\\ 1&0&0\\ 0&0&1\end{pmatrix}$. Combien cette matrice de transition possède-t-elle d'états stables ?`, type: "qcm", options: [r`aucun`, r`exactement un`, r`exactement deux`, r`une infinité`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Troisième coordonnée de $PA$ dans un cas non stable`, prompt: r`Soit $A=\begin{pmatrix}0{,}6&0{,}2&0{,}2\\ 0{,}1&0{,}7&0{,}2\\ 0{,}1&0{,}3&0{,}6\end{pmatrix}$ et $P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\end{pmatrix}$. Calculer la troisième coordonnée de $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.32 }, difficulty: 5 },
    { title: r`Propriétés d'un état stable`, prompt: r`Soit $P$ un état stable de la matrice de transition $A$. Cocher les affirmations vraies.`, type: "multi", options: [r`$PA^n=P$ pour tout entier $n\ge 1$`, r`$P^{\mathsf{T}}$ est vecteur propre de $A^{\mathsf{T}}$ pour la valeur propre $1$`, r`$P$ est forcément la loi uniforme`, r`si $Q$ est un autre état stable de $A$, alors $\frac12(P+Q)$ est encore un état stable`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Vérifier qu'un vecteur est un état stable`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}5&0{,}5&0\\ 0&0&1\end{pmatrix}$ et $P=\begin{pmatrix}0{,}2&0{,}2&0{,}6\end{pmatrix}$. Le vecteur $P$ est-il un état stable de $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Repérer le vecteur qui n'est pas stable`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}5&0{,}5&0\\ 0&0&1\end{pmatrix}$. Parmi les vecteurs suivants, lequel n'est pas un état stable de $A$ ?`, type: "qcm", options: [r`$\begin{pmatrix}0{,}1&0{,}1&0{,}8\end{pmatrix}$`, r`$\begin{pmatrix}0{,}2&0{,}2&0{,}6\end{pmatrix}$`, r`$\begin{pmatrix}0{,}3&0{,}3&0{,}4\end{pmatrix}$`, r`$\begin{pmatrix}0{,}2&0{,}4&0{,}4\end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p8-s1": [
    { title: r`État stable d'une matrice à deux états`, prompt: r`Soit $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}1&0{,}9\end{pmatrix}$. En résolvant $PA=P$ avec $P=\begin{pmatrix}p_1&p_2\end{pmatrix}$ et $p_1+p_2=1$, déterminer la première coordonnée $p_1$ de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Nombre d'équations indépendantes de $PA=P$`, prompt: r`Soit $A$ une matrice de transition à $r$ états. Combien d'équations scalaires de $PA=P$ sont indépendantes au plus ?`, type: "qcm", options: [r`$r+1$`, r`$r$`, r`$r-1$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre $PA=P$ pour une matrice donnée`, prompt: r`Soit $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}4&0{,}6\end{pmatrix}$. Déterminer la première coordonnée de l'état stable $P=\begin{pmatrix}p_1&p_2\end{pmatrix}$ de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Condition ajoutée aux équations de stabilité`, prompt: r`Lorsqu'on résout $PA=P$, quelle condition ajoute-t-on aux équations pour que $P$ soit un état probabiliste ? Donner le nom de cette condition en un mot.`, type: "short", answer: { type: "short", accepted: ["normalisation", "condition de normalisation"] }, difficulty: 1 },
    { title: r`État stable avec un état absorbant`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}2&0{,}6&0{,}2\\ 0&0&1\end{pmatrix}$. Déterminer la première coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`État stable d'une matrice à deux états (deuxième calcul)`, prompt: r`Soit $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}45&0{,}55\end{pmatrix}$. Déterminer la première coordonnée de l'état stable $P=\begin{pmatrix}p_1&p_2\end{pmatrix}$ de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Choisir la bonne équation pour $p$`, prompt: r`Soit $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}4&0{,}6\end{pmatrix}$ et $P=\begin{pmatrix}p&1-p\end{pmatrix}$. La condition $PA=P$ donne pour $p$ l'équation :`, type: "qcm", options: [r`$0{,}75p+0{,}25(1-p)=p$`, r`$0{,}4p+0{,}6(1-p)=p$`, r`$0{,}75p+0{,}4(1-p)=p$`, r`$0{,}25p+0{,}6(1-p)=p$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`État stable d'une matrice à trois états`, prompt: r`Soit $A=\begin{pmatrix}0{,}75&0{,}15&0{,}1\\ 0{,}25&0{,}65&0{,}1\\ 0{,}25&0{,}15&0{,}6\end{pmatrix}$. Déterminer la troisième coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Formule de l'état stable à deux états`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in]0;1[$. La première coordonnée de l'état stable de $A$ est :`, type: "qcm", options: [r`$\frac{a}{a+b}$`, r`$\frac{b}{a+b}$`, r`$\frac{1}{a+b}$`, r`$\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Matrices ayant la loi uniforme pour état stable`, prompt: r`Cocher les matrices de transition dont $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$ est un état stable.`, type: "multi", options: [r`$\begin{pmatrix}0{,}7&0{,}3\\ 0{,}3&0{,}7\end{pmatrix}$`, r`$\begin{pmatrix}0{,}8&0{,}2\\ 0{,}5&0{,}5\end{pmatrix}$`, r`$\begin{pmatrix}0{,}6&0{,}4\\ 0{,}4&0{,}6\end{pmatrix}$`, r`$\begin{pmatrix}0{,}9&0{,}1\\ 0{,}2&0{,}8\end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Résolution pas à pas d'un système à trois états`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}25&0{,}25\\ 0{,}1&0{,}8&0{,}1\\ 0{,}3&0{,}15&0{,}55\end{pmatrix}$. Déterminer la deuxième coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Pourquoi une équation de $PA=P$ est redondante`, prompt: r`Pour une matrice de transition $A$ à $r$ états, pourquoi peut-on se contenter de $r-1$ équations parmi les $r$ équations de $PA=P$ ?`, type: "qcm", options: [r`La dernière équation est automatiquement vérifiée si les $r-1$ autres et $\sum p_i=1$ le sont, car les deux membres ont la même somme.`, r`La dernière coordonnée de $P$ est toujours nulle.`, r`La matrice $A$ est toujours symétrique.`, r`Parce qu'un état stable est toujours unique.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`État stable d'une matrice symétrique paramétrée`, prompt: r`Soit $a\in]0;1[$ et $A=\begin{pmatrix}1-a&a\\ a&1-a\end{pmatrix}$. Exprimer la première coordonnée de l'état stable de $A$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1/2", variable: "a" }, difficulty: 4 },
    { title: r`Bonne pratique de résolution de $PA=P$`, prompt: r`Pour déterminer l'état stable d'une matrice de transition à $r$ états, cocher les affirmations vraies.`, type: "multi", options: [r`On peut choisir n'importe lesquelles des $r-1$ équations parmi les $r$ équations de $PA=P$.`, r`Il faut résoudre les $r$ équations de $PA=P$ sans ajouter la normalisation.`, r`On ajoute la condition $\sum p_i=1$.`, r`On vérifie à la fin que les coefficients sont dans $[0,1]$ et que $PA=P$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Deuxième coordonnée d'un état stable à trois états`, prompt: r`Soit $A=\begin{pmatrix}0{,}6&0{,}3&0{,}1\\ 0{,}2&0{,}5&0{,}3\\ 0{,}1&0{,}1&0{,}8\end{pmatrix}$. Déterminer la première coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Résolution d'un système à trois états avec dixièmes`, prompt: r`Soit $A=\begin{pmatrix}0{,}65&0{,}25&0{,}1\\ 0{,}15&0{,}75&0{,}1\\ 0{,}15&0{,}25&0{,}6\end{pmatrix}$. Déterminer la première coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Troisième coordonnée de l'état stable`, prompt: r`Soit $A=\begin{pmatrix}0{,}52&0{,}18&0{,}3\\ 0{,}12&0{,}58&0{,}3\\ 0{,}12&0{,}18&0{,}7\end{pmatrix}$. On note $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ l'état stable de $A$. Que vaut $p_3$ ?`, type: "qcm", options: [r`$0{,}2$`, r`$0{,}3$`, r`$0{,}4$`, r`$0{,}5$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Dépendance des équations de $PA=P$`, prompt: r`Soit $A$ une matrice de transition à $r$ états et $P$ son état stable. Cocher les affirmations vraies.`, type: "multi", options: [r`Les $r$ équations scalaires de $PA=P$ sont liées : en sommant les coordonnées, on obtient toujours $1=1$.`, r`Si $r-1$ des équations de $PA=P$ sont vérifiées et si $\sum p_i=1$, alors la dernière l'est aussi.`, r`Les $r$ équations de $PA=P$ sont indépendantes.`, r`L'état stable, s'il est unique, a forcément tous ses coefficients strictement positifs.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`État stable d'une matrice à trois états par symétrie`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}25&0{,}5&0{,}25\\ 0&0{,}5&0{,}5\end{pmatrix}$. Déterminer la troisième coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`État stable d'une matrice à trois états (calcul complet)`, prompt: r`Soit $A=\begin{pmatrix}0{,}7&0{,}15&0{,}15\\ 0{,}2&0{,}65&0{,}15\\ 0{,}2&0{,}15&0{,}65\end{pmatrix}$. Déterminer la première coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p8-s2": [
    { title: r`Hypothèse du théorème de convergence`, prompt: r`Le théorème de convergence du programme suppose que la matrice de transition $A$ vérifie :`, type: "qcm", options: [r`tous les coefficients de $A$ sont nuls`, r`il existe un entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs`, r`la matrice $A$ est symétrique`, r`tous les coefficients de $A^k$ sont positifs ou nuls pour tout entier $k\ge 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nom d'une matrice dont une puissance est strictement positive`, prompt: r`On dit qu'une matrice de transition $A$ est ... si elle possède une puissance $A^k$ ($k\ge 1$) dont tous les coefficients sont strictement positifs. Donner ce qualificatif.`, type: "short", answer: { type: "short", accepted: ["primitive", "irréductible et apériodique"] }, difficulty: 1 },
    { title: r`Calcul d'un coefficient de $A^2$`, prompt: r`Soit $A=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$. Calculer le coefficient situé ligne 1, colonne 1 de $A^2$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Plus petite puissance strictement positive`, prompt: r`Soit $A=\begin{pmatrix}\frac12&\frac12\\ \frac12&\frac12\end{pmatrix}$. Quel est le plus petit entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs ?`, type: "qcm", options: [r`$k=1$`, r`$k=2$`, r`$k=3$`, r`un tel entier n'existe pas`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Convergence pour toute distribution initiale`, prompt: r`Sous l'hypothèse du théorème de convergence, soit $P_*$ l'unique état stable de $A$. La suite $(P_n)$ définie par $P_{n+1}=P_nA$ converge vers $P_*$ :`, type: "qcm", options: [r`seulement si $P_0=P_*$`, r`seulement si les coefficients de $P_0$ sont strictement positifs`, r`pour toute distribution initiale $P_0$`, r`seulement si $P_0$ est la loi uniforme`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`État stable d'une matrice primitive à deux états`, prompt: r`Soit $A=\begin{pmatrix}0{,}2&0{,}8\\ 0{,}5&0{,}5\end{pmatrix}$. D'après le théorème de convergence, la suite $(P_n)$ converge vers l'état stable de $A$ quelle que soit $P_0$. Calculer la première coordonnée de cet état stable.`, type: "numeric", answer: { type: "numeric", value: 0.38461538461538464 }, difficulty: 2 },
    { title: r`Reconnaître une matrice non primitive`, prompt: r`Parmi les matrices de transition suivantes, laquelle n'est pas primitive ?`, type: "qcm", options: [r`$\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$`, r`$\begin{pmatrix}\frac12&\frac12\\ \frac12&\frac12\end{pmatrix}$`, r`$\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$`, r`$\begin{pmatrix}0{,}2&0{,}8\\ 0{,}5&0{,}5\end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Matrices primitives`, prompt: r`Cocher les matrices de transition qui sont primitives (il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs).`, type: "multi", options: [r`$\begin{pmatrix}\frac12&\frac12\\ \frac12&\frac12\end{pmatrix}$`, r`$\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$`, r`$\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$`, r`$\begin{pmatrix}1&0\\ 0&1\end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus petit exposant rendant $A^k$ strictement positive`, prompt: r`Soit $A=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$. Quel est le plus petit entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 3 },
    { title: r`État stable d'une matrice primitive`, prompt: r`Soit $A=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$. Calculer la première coordonnée de l'état stable de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 3 },
    { title: r`Unique état stable sans convergence`, prompt: r`Soit $A=\begin{pmatrix}0&1&0\\ 0&0&1\\ 1&0&0\end{pmatrix}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$A$ ne possède aucun état stable`, r`$A$ possède un unique état stable et, pour toute distribution initiale $P_0$, la suite $(P_n)$ converge vers cet état`, r`$A$ possède un unique état stable, mais la suite $(P_n)$ ne converge pas pour certaines distributions initiales`, r`$A$ possède une infinité d'états stables`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vérifier la primitivité par $A^2$`, prompt: r`Soit $A=\begin{pmatrix}\frac12&\frac12&0\\ \frac14&\frac12&\frac14\\ 0&\frac12&\frac12\end{pmatrix}$. Calculer le coefficient situé ligne 1, colonne 3 de $A^2$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Contre-exemples aux hypothèses du théorème`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Pour $A=I_2$, tout état probabiliste $P=\begin{pmatrix}p&1-p\end{pmatrix}$ vérifie $PA=P$.`, r`Pour $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, l'unique état stable est $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$.`, r`Pour $A=\begin{pmatrix}\frac12&\frac12&0\\ \frac12&\frac12&0\\ 0&0&1\end{pmatrix}$, il existe une infinité d'états stables.`, r`L'existence d'un état stable pour toute matrice de transition nécessite l'hypothèse du théorème.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite d'une chaîne non connexe`, prompt: r`Soit $A=\begin{pmatrix}\frac12&\frac12&0\\ \frac12&\frac12&0\\ 0&0&1\end{pmatrix}$ et $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$. La suite $(P_n)$ définie par $P_{n+1}=P_nA$ converge vers :`, type: "qcm", options: [r`$\begin{pmatrix}1&0&0\end{pmatrix}$`, r`$\begin{pmatrix}0&0&1\end{pmatrix}$`, r`$\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$`, r`$\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`État stable d'une matrice paramétrée`, prompt: r`Soit $p\in]0;1[$ et $A=\begin{pmatrix}0&1\\ p&1-p\end{pmatrix}$. Exprimer la première coordonnée de l'état stable de $A$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "p/(1+p)", variable: "p" }, difficulty: 4 },
    { title: r`Primitivité de la matrice du triangle`, prompt: r`Soit $A=\begin{pmatrix}0&\frac12&\frac12\\ \frac12&0&\frac12\\ \frac12&\frac12&0\end{pmatrix}$ la matrice de transition de la marche aléatoire simple sur le triangle. Quel est le plus petit entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Traduction graphique de l'hypothèse`, prompt: r`Soit $G$ un graphe non orienté connexe à au moins deux sommets et $A$ sa matrice de transition pour la marche aléatoire simple. L'hypothèse du théorème (il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs) équivaut à :`, type: "qcm", options: [r`$G$ est un graphe biparti`, r`$G$ possède un sommet isolé`, r`$G$ est un cycle de longueur paire`, r`$G$ est non biparti (apériodique)`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Étude du contre-exemple périodique`, prompt: r`Soit $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ et $(P_n)$ la suite définie par $P_{n+1}=P_nA$. Cocher les affirmations vraies.`, type: "multi", options: [r`$A$ possède un unique état stable, qui est $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$.`, r`Pour toute distribution initiale $P_0$, la suite $(P_n)$ converge vers $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$.`, r`$A^2=I_2$, donc aucune puissance de $A$ n'a tous ses coefficients strictement positifs.`, r`Pour $P_0=\begin{pmatrix}1&0\end{pmatrix}$, on a $P_n=\begin{pmatrix}1&0\end{pmatrix}$ pour $n$ pair et $P_n=\begin{pmatrix}0&1\end{pmatrix}$ pour $n$ impair.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Limite dépendant de la distribution initiale`, prompt: r`Soit $A=\begin{pmatrix}\frac12&\frac12&0\\ \frac12&\frac12&0\\ 0&0&1\end{pmatrix}$ et $P_0=\begin{pmatrix}0{,}2&0{,}3&0{,}5\end{pmatrix}$. La suite $(P_n)$ définie par $P_{n+1}=P_nA$ converge vers un état $P_*$. Calculer la première coordonnée de $P_*$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Synthèse sur la convergence`, prompt: r`Soit $A$ une matrice de transition. Cocher les affirmations vraies.`, type: "multi", options: [r`S'il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs, alors $A$ possède un unique état stable $P_*$ et, pour toute distribution initiale $P_0$, $P_n$ converge vers $P_*$.`, r`Si $A$ possède un unique état stable $P_*$, alors pour toute distribution initiale $P_0$, la suite $(P_n)$ converge vers $P_*$.`, r`Si la suite $(P_n)$ converge vers un état $P_*$ indépendamment de la distribution initiale $P_0$, alors $P_*$ est l'unique état stable de $A$.`, r`L'hypothèse « une puissance $A^k$ strictement positive » est nécessaire pour que $A$ possède un état stable.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p8-s3": [
    { title: r`État stable de la marche aléatoire simple`, prompt: r`Soit $G$ un graphe non orienté connexe et non biparti, à $r$ sommets et $|E|$ arêtes. La marche aléatoire simple sur $G$ converge vers l'état stable $\pi$ défini par :`, type: "qcm", options: [r`$\pi_i=\frac{1}{r}$ pour tout sommet $i$`, r`$\pi_i=\frac{\deg(i)}{2|E|}$ pour tout sommet $i$`, r`$\pi_i=\frac{\deg(i)}{|E|}$ pour tout sommet $i$`, r`$\pi_i=\frac{2|E|}{\deg(i)}$ pour tout sommet $i$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Probabilité stationnaire sur le triangle $K_3$`, prompt: r`Sur le graphe complet $K_3$ (triangle), la marche aléatoire simple converge vers la loi stationnaire. Quelle est la probabilité stationnaire d'un sommet ?`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 1 },
    { title: r`Loi stationnaire d'un graphe régulier`, prompt: r`Sur un graphe $k$-régulier connexe non biparti, la loi stationnaire de la marche aléatoire simple est la loi ... Donner ce qualificatif.`, type: "short", answer: { type: "short", accepted: ["uniforme", "loi uniforme"] }, difficulty: 1 },
    { title: r`Nombre d'arêtes d'un graphe $k$-régulier`, prompt: r`Soit $G$ un graphe non orienté $k$-régulier à $r$ sommets. Combien $G$ possède-t-il d'arêtes ?`, type: "qcm", options: [r`$|E|=\frac{kr}{2}$`, r`$|E|=kr$`, r`$|E|=2kr$`, r`$|E|=\frac{2k}{r}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des degrés et nombre d'arêtes`, prompt: r`Un graphe non orienté possède $7$ arêtes. Quelle est la somme des degrés de ses sommets ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Probabilité stationnaire sur le cycle $C_5$`, prompt: r`On considère le cycle $C_5$ à $5$ sommets (graphe $2$-régulier). Calculer la probabilité stationnaire $\pi_1$ d'un sommet dans la marche aléatoire simple.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`État stable de la marche sur $K_4$`, prompt: r`On considère la marche aléatoire simple sur le graphe complet $K_4$ à $4$ sommets. Quelle est la probabilité stationnaire d'un sommet donné ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac13$`, r`$\frac14$`, r`$\frac38$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Graphes non bipartis`, prompt: r`Parmi les graphes suivants, lesquels sont non bipartis (donc donnent lieu à convergence de la marche aléatoire simple vers son état stable pour toute distribution initiale) ?`, type: "multi", options: [r`le triangle $K_3$`, r`le cycle $C_4$`, r`le cycle $C_5$`, r`le graphe complet $K_4$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Probabilité stationnaire d'un sommet de degré 3`, prompt: r`Soit $G$ le graphe à $4$ sommets formé d'un triangle $1-2-3$ et d'une arête reliant le sommet $1$ à un quatrième sommet $4$. Calculer la probabilité stationnaire $\pi_1$ du sommet $1$ dans la marche aléatoire simple sur $G$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 3 },
    { title: r`Convergence sur un graphe biparti`, prompt: r`Soit $G$ un graphe non orienté connexe biparti. La loi $\pi_i=\frac{\deg(i)}{2|E|}$ est encore un état stable de la matrice de transition. Pour toute distribution initiale $P_0$, la suite $(P_n)$ converge-t-elle vers $\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Probabilité stationnaire dans deux triangles reliés`, prompt: r`Soit $G$ le graphe à $6$ sommets formé de deux triangles $1-2-3$ et $4-5-6$ reliés par l'arête $3-4$. Calculer la probabilité stationnaire $\pi_3$ du sommet $3$ dans la marche aléatoire simple sur $G$.`, type: "numeric", answer: { type: "numeric", value: 0.21428571428571427 }, difficulty: 3 },
    { title: r`Marche aléatoire sur un graphe biparti`, prompt: r`Soit $G$ un graphe non orienté connexe biparti, par exemple $K_{2,3}$. La marche aléatoire simple sur $G$ :`, type: "qcm", options: [r`converge vers la loi uniforme sur les sommets pour toute distribution initiale`, r`converge vers la loi proportionnelle aux degrés pour toute distribution initiale`, r`oscille et ne converge pas en général`, r`n'admet aucun état stable`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés de l'état stable proportionnel au degré`, prompt: r`Soit $G$ un graphe non orienté connexe à $r$ sommets et $\pi_i=\frac{\deg(i)}{2|E|}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\sum_i \pi_i=1$ car la somme des degrés vaut $2|E|$.`, r`$\pi_i\ge 0$ pour tout sommet $i$.`, r`Si le graphe est $k$-régulier à $r$ sommets, alors $\pi_i=\frac1r$ pour tout sommet $i$.`, r`Si le graphe est biparti, la loi $\pi_i=\frac{\deg(i)}{2|E|}$ n'est pas un état stable.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`État stable sur le graphe cube`, prompt: r`Le graphe cube $Q_3$ est un graphe $3$-régulier à $8$ sommets. La loi $\pi_i=\frac{\deg(i)}{2|E|}$ est un état stable de la marche aléatoire simple (même si la distribution ne converge pas, le cube étant biparti). Calculer $\pi_1$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Probabilité stationnaire d'un graphe régulier`, prompt: r`Soit $G$ un graphe connexe non biparti, $k$-régulier, à $r$ sommets. Exprimer la probabilité stationnaire $\pi_i$ d'un sommet de $G$ dans la marche aléatoire simple en fonction de $r$.`, type: "expression", answer: { type: "expression", expected: "1/r", variable: "r" }, difficulty: 4 },
    { title: r`Probabilité stationnaire d'un carré avec diagonale`, prompt: r`Soit $G$ le graphe à $5$ sommets formé du cycle $1-2-3-4-1$ et de la diagonale $1-3$. Calculer la probabilité stationnaire $\pi_1$ du sommet $1$ dans la marche aléatoire simple sur $G$.`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Graphe connexe 2-régulier à cinq sommets`, prompt: r`Soit $G$ un graphe non orienté connexe, $2$-régulier, à $5$ sommets. La marche aléatoire simple sur $G$ converge vers :`, type: "qcm", options: [r`la loi uniforme sur les $5$ sommets`, r`la loi proportionnelle aux degrés, qui n'est pas uniforme`, r`aucune distribution, car $G$ est forcément biparti`, r`une mesure concentrée sur un seul sommet`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Comportement de la marche sur un graphe biparti`, prompt: r`Soit $G$ un graphe non orienté connexe biparti et $\pi_i=\frac{\deg(i)}{2|E|}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\pi_i=\frac{\deg(i)}{2|E|}$ est un état stable de la matrice de transition.`, r`Pour toute distribution initiale $P_0$, la suite $(P_n)$ converge vers $\pi$.`, r`Partant d'un sommet, la marche change de classe à chaque pas, ce qui empêche la convergence en général.`, r`Si de plus $G$ est $k$-régulier, alors $\pi$ est la loi uniforme sur les sommets.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Probabilité stationnaire dans une roue`, prompt: r`Soit $G$ le graphe à $5$ sommets formé d'un cycle $1-2-3-4-1$ et d'un centre $5$ relié aux quatre sommets du cycle. Calculer la probabilité stationnaire $\pi_1$ du sommet $1$ dans la marche aléatoire simple sur $G$.`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 6 },
    { title: r`Synthèse sur la marche aléatoire simple`, prompt: r`Soit $G$ un graphe non orienté connexe à $r$ sommets et $|E|$ arêtes. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Si $G$ est biparti, $\pi_i=\frac{\deg(i)}{2|E|}$ n'est jamais un état stable.`, r`La convergence a toujours lieu, même si $G$ est biparti.`, r`L'état stable de la marche aléatoire simple est toujours la loi uniforme, même si les degrés diffèrent.`, r`Si $G$ est non biparti, la marche aléatoire simple converge vers l'état stable $\pi_i=\frac{\deg(i)}{2|E|}$ pour toute distribution initiale.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p9-s0": [
    { title: r`Boucle et somme des degrés`, prompt: r`Un graphe non orienté possède $4$ sommets et $5$ arêtes, dont une boucle sur le sommet $1$. Quelle est la somme des degrés de tous les sommets ?`, type: "qcm", options: [r`$5$`, r`$11$`, r`$10$`, r`$20$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lire la diagonale d'une matrice de transition`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ la matrice de transition d'une chaîne à deux états. Quelle est la probabilité de rester dans l'état $2$ en une étape ?`, type: "numeric", answer: { type: "numeric", value: 0.9 }, difficulty: 1 },
    { title: r`Parité des degrés impairs`, prompt: r`Dans un graphe non orienté, le nombre de sommets dont le degré $\deg(v)$ est impair est toujours ... Répondre par pair ou impair.`, type: "short", answer: { type: "short", accepted: ["pair"] }, difficulty: 1 },
    { title: r`Somme d'une colonne de la matrice de transition`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'une chaîne à deux états. Que vaut la somme des coefficients de la première colonne de $A$ ?`, type: "qcm", options: [r`$1$`, r`$0{,}8$`, r`$0{,}9$`, r`$1{,}1$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Retrouver le nombre d'arêtes à partir des degrés`, prompt: r`Un graphe non orienté possède $4$ sommets dont les degrés sont $3$, $2$, $1$ et $2$. Combien d'arêtes possède ce graphe ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Convention de lecture de la matrice d'adjacence`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté, où $m_{ij}$ est le nombre d'arcs de $i$ vers $j$. Que représente le coefficient $(M^2)_{ij}$ ?`, type: "qcm", options: [r`$(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$`, r`$(M^2)_{ij}$ compte les chemins de longueur $2$ qui partent de $j$ pour arriver en $i$`, r`$(M^2)_{ij}$ est le nombre d'arêtes entre $i$ et $j$`, r`$(M^2)_{ij}$ est le degré entrant du sommet $j$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Chemins de longueur $2$ dans un graphe orienté`, prompt: r`Un graphe orienté à $3$ sommets a pour matrice d'adjacence $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$. Combien de chemins de longueur $2$ relient le sommet $1$ au sommet $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Probabilité d'un chemin donné`, prompt: r`Soit $A=\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}3 & 0{,}5 \\ 0{,}4 & 0{,}6 & 0 \end{pmatrix}$ la matrice de transition d'une chaîne à trois états. Quelle est la probabilité de suivre exactement le chemin $1\to 2\to 3$ en deux étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Graphe biparti et connexité`, prompt: r`Soit $G$ un graphe non orienté biparti. Le graphe $G$ est-il nécessairement non connexe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Lignes, colonnes et lecture des coefficients`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ la matrice de transition d'une chaîne à deux états. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`chaque ligne de $A$ a pour somme $1$`, r`chaque colonne de $A$ a pour somme $1$`, r`la première colonne de $A$ a pour somme $1{,}1$`, r`$a_{12}=0{,}2$ est la probabilité d'aller de l'état $1$ vers l'état $2$ en une étape`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Ordre de la multiplication par la matrice`, prompt: r`Soit $(P_n)$ une suite de distributions lignes définie par $P_{n+1}=P_nA$, où $A$ est la matrice de transition. Quelle relation est correcte ?`, type: "qcm", options: [r`$P_{n+1}=AP_n$`, r`$P_{n+1}=P_nA$`, r`$P_{n+1}=P_0A^n$`, r`$P_{n+1}=A^nP_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chemins simples dans $K_4$`, prompt: r`Combien de chemins simples (sans répétition de sommets) de longueur $2$ partent du sommet $1$ dans le graphe complet $K_4$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Chemin vide et puissance nulle`, prompt: r`Un graphe orienté à $3$ sommets a pour matrice d'adjacence $M=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$. Que vaut le coefficient $(M^0)_{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`État stable sans convergence`, prompt: r`La matrice $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ admet l'état stable $P_*=\begin{pmatrix} \frac12 & \frac12 \end{pmatrix}$. Partant de $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$, que peut-on dire de la suite $(P_n)$ définie par $P_{n+1}=P_nA$ ?`, type: "qcm", options: [r`la suite $(P_n)$ converge vers $P_*=\begin{pmatrix} \frac12 & \frac12 \end{pmatrix}$`, r`la suite alterne entre $\begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 1 \end{pmatrix}$`, r`la suite finit par converger vers la distribution initiale $\begin{pmatrix} 1 & 0 \end{pmatrix}$ sans jamais atteindre $P_*$`, r`la matrice $A$ ne possède aucun état stable`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Repérer les pièges classiques`, prompt: r`Cocher toutes les affirmations qui décrivent une erreur fréquente dans l'étude des chaînes de Markov.`, type: "multi", options: [r`additionner les probabilités le long d'un chemin au lieu de les multiplier`, r`imposer $\sum_i p_i=1$ pour normaliser un état stable`, r`résoudre les $r$ équations de $PA=P$ en les complétant par la condition $\sum_i p_i=1$`, r`oublier de vérifier que les coefficients d'un état stable appartiennent à $[0,1]$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Un état stable à trois états`, prompt: r`La matrice $A=\begin{pmatrix} \frac{11}{12} & \frac{1}{12} & 0 \\ \frac12 & 0 & \frac12 \\ 0 & \frac{1}{12} & \frac{11}{12} \end{pmatrix}$ admet un unique état stable $P=\begin{pmatrix} p_1 & p_2 & p_3 \end{pmatrix}$. Quelle est la valeur exacte de $p_1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.46153846153846156 }, difficulty: 4 },
    { title: r`État stable, unicité et limite`, prompt: r`Cocher toutes les affirmations vraies concernant les états stables et les suites de distributions.`, type: "multi", options: [r`toute matrice stochastique possède un unique état stable`, r`l'état stable d'une matrice stochastique est toujours la limite de la suite $(P_n)$`, r`$I_2$ possède une infinité d'états stables`, r`un graphe biparti peut être connexe`], answer: { type: "multi", correct: [2, 3] }, difficulty: 5 },
    { title: r`Somme des produits sur les chemins`, prompt: r`Soit $A=\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\ 0{,}1 & 0{,}2 & 0{,}7 \\ 0{,}4 & 0{,}1 & 0{,}5 \end{pmatrix}$. Que vaut la probabilité de revenir dans l'état $1$ après exactement deux étapes, c'est-à-dire le coefficient $(A^2)_{11}$ ?`, type: "qcm", options: [r`$0{,}21$`, r`$0{,}04$`, r`$0{,}9$ (en additionnant les probabilités des trois chemins)`, r`$0{,}19$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Nombre d'arêtes d'un graphe cubique`, prompt: r`Un graphe simple non orienté possède $n$ sommets, tous de degré $3$. Exprimer le nombre d'arêtes $\lvert E\rvert$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3*n/2", variable: "n" }, difficulty: 6 },
    { title: r`Trois sommets de degré impair`, prompt: r`Un graphe non orienté possède exactement trois sommets $v$ tels que $\deg(v)$ soit impair. Est-ce possible ? Répondre par possible ou impossible.`, type: "short", answer: { type: "short", accepted: ["impossible"] }, difficulty: 6 },
  ],
  "exp-markov-methodes-s0": [
    { title: r`Lire une matrice de transition depuis un énoncé`, prompt: r`Une machine est soit en marche ($M$), soit en panne ($P$). Si elle est en marche un jour donné, elle reste en marche le lendemain avec la probabilité $0{,}9$ et tombe en panne avec la probabilité $0{,}1$. Si elle est en panne, elle est réparée le lendemain avec la probabilité $0{,}55$ et reste en panne avec la probabilité $0{,}45$. Quelle est la matrice de transition de cette chaîne, avec les états rangés dans l'ordre $M$ puis $P$ ?`, type: "qcm", options: [r`$\begin{pmatrix}0{,}9&0{,}55\\ 0{,}1&0{,}45\end{pmatrix}$, car on place en colonnes les états de départ`, r`$\begin{pmatrix}0{,}9&0{,}1\\ 0{,}55&0{,}45\end{pmatrix}$`, r`$\begin{pmatrix}0{,}45&0{,}55\\ 0{,}1&0{,}9\end{pmatrix}$`, r`$\begin{pmatrix}0{,}1&0{,}9\\ 0{,}45&0{,}55\end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient manquant d'une matrice de transition`, prompt: r`La matrice de transition d'une chaîne de Markov à deux états $E_1$ et $E_2$ est $A=\begin{pmatrix}0{,}65&0{,}35\\ x&0{,}25\end{pmatrix}$. Quelle est la valeur du réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Vocabulaire du graphe probabiliste`, prompt: r`Compléter la phrase suivante avec un seul mot : dans le graphe probabiliste d'une chaîne de Markov, le poids de l'arc joignant l'état $E_i$ à l'état $E_j$ est la probabilité ... de passer de $E_i$ à $E_j$ en une étape.`, type: "short", answer: { type: "short", accepted: ["conditionnelle"] }, difficulty: 1 },
    { title: r`Coefficient diagonal en fonction d'un paramètre`, prompt: r`Une chaîne de Markov à deux états $E_1$ et $E_2$ est telle que, depuis $E_1$, on passe en $E_2$ avec la probabilité $a$, où $a\in[0\,;\,1]$, et on reste en $E_1$ avec la probabilité $a_{11}$. Exprimer $a_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1-a", variable: "a" }, difficulty: 1 },
    { title: r`Interpréter les coefficients d'une matrice 3 x 3`, prompt: r`Une chaîne de Markov à trois états $E_1$, $E_2$, $E_3$ a pour matrice de transition $A=\begin{pmatrix}0{,}6&0{,}2&0{,}2\\ 0{,}1&0{,}6&0{,}3\\ 0{,}4&0{,}1&0{,}5\end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La probabilité de passer de $E_1$ à $E_2$ en une étape est $0{,}1$, car on lit le coefficient situé sur la deuxième ligne et la première colonne.`, r`La probabilité de passer de $E_3$ à $E_2$ en une étape est $0{,}5$.`, r`La somme des coefficients de la première colonne vaut $1$.`, r`La probabilité de rester en $E_3$ en une étape est $0{,}5$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Probabilité d'un état après une étape`, prompt: r`Un client d'un site marchand paie par carte ($C$) ou par virement ($V$). La matrice de transition d'une semaine à la suivante est $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}1&0{,}9\end{pmatrix}$, avec les lignes $C$ puis $V$. Une semaine donnée, $30\%$ des clients paient par carte et $70\%$ par virement. Quelle est la probabilité qu'un client choisi au hasard paie par carte la semaine suivante ?`, type: "numeric", answer: { type: "numeric", value: 0.31 }, difficulty: 2 },
    { title: r`Propriétés de la matrice de transition`, prompt: r`À propos de la matrice de transition $A$ d'une chaîne de Markov à $r$ états, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les coefficients de $A$ sont tous positifs ou nuls.`, r`La somme des coefficients de chaque ligne de $A$ vaut $1$.`, r`La somme des coefficients de chaque colonne de $A$ vaut $1$.`, r`Les coefficients de l'état probabiliste $P_n$ somment à $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Trois états : coefficient en fonction de a`, prompt: r`Une chaîne de Markov possède trois états $E_1$, $E_2$ et $E_3$. Depuis $E_1$, on passe en $E_2$ avec la probabilité $a$, en $E_3$ avec la probabilité $2a$, et on reste en $E_1$ avec la probabilité $a_{11}$, où $a\in[0\,;\,1/3]$. Exprimer $a_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1-3*a", variable: "a" }, difficulty: 2 },
    { title: r`Reconnaître une matrice de transition valide`, prompt: r`Parmi les quatre matrices suivantes, laquelle peut être la matrice de transition d'une chaîne de Markov à deux états ?`, type: "qcm", options: [r`$\begin{pmatrix}0{,}5&0{,}4\\ 0{,}3&0{,}7\end{pmatrix}$`, r`$\begin{pmatrix}0{,}6&0{,}35\\ 0{,}4&0{,}65\end{pmatrix}$, car chaque colonne somme à $1$`, r`$\begin{pmatrix}0{,}6&0{,}4\\ 0{,}35&0{,}65\end{pmatrix}$`, r`$\begin{pmatrix}0{,}6&0{,}4\\ 1{,}2&-0{,}2\end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Probabilité après deux étapes`, prompt: r`Chaque jour, un automobiliste prend soit le bus ($B$), soit sa voiture ($V$). S'il a pris le bus un jour, il prend le bus le lendemain avec la probabilité $0{,}7$ ; s'il a pris sa voiture, il prend le bus le lendemain avec la probabilité $0{,}4$. Le lundi, il prend le bus avec la probabilité $0{,}2$ et sa voiture avec la probabilité $0{,}8$. Quelle est la probabilité qu'il prenne le bus le mercredi ?`, type: "numeric", answer: { type: "numeric", value: 0.538 }, difficulty: 3 },
    { title: r`Lire une matrice de transition 3 x 3`, prompt: r`Une chaîne de Markov à trois états $A$, $B$, $C$ a pour matrice de transition $M=\begin{pmatrix}0{,}5&0{,}3&0{,}2\\ 0{,}1&0{,}6&0{,}3\\ 0{,}4&0{,}2&0{,}4\end{pmatrix}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La probabilité de passer de $B$ à $C$ en une étape est $0{,}3$.`, r`La probabilité de rester en $A$ en une étape est $0{,}5$.`, r`La probabilité de passer de $C$ à $A$ en une étape est $0{,}2$.`, r`Si le système est en $B$ à l'étape $n$, il reste en $B$ à l'étape $n+1$ avec la probabilité $0{,}6$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Probabilité en B après une étape en fonction de a`, prompt: r`Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $M=\begin{pmatrix}0{,}6&0{,}4\\ a&1-a\end{pmatrix}$, où $a\in[0\,;\,1]$. À l'étape $0$, l'état probabiliste est $P_0=(0{,}5\ \ 0{,}5)$. Exprimer la probabilité d'être en $B$ à l'étape $1$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "0.7-0.5*a", variable: "a" }, difficulty: 3 },
    { title: r`Déterminer deux coefficients inconnus`, prompt: r`On considère la matrice $M=\begin{pmatrix}0{,}2&a&0{,}5\\ 0{,}4&0{,}1&b\\ 0{,}3&0{,}3&0{,}4\end{pmatrix}$, où $a$ et $b$ sont des réels. Quel couple $(a\,;\,b)$ faut-il choisir pour que $M$ soit la matrice de transition d'une chaîne de Markov à trois états ?`, type: "qcm", options: [r`$(a\,;\,b)=(0{,}3\,;\,0{,}5)$`, r`$(a\,;\,b)=(0{,}5\,;\,0{,}3)$`, r`$(a\,;\,b)=(0{,}3\,;\,0{,}7)$`, r`On ne peut pas les déterminer sans connaître l'état probabiliste initial.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre et état probabiliste après deux étapes`, prompt: r`Une chaîne de Markov à trois états $E_1$, $E_2$, $E_3$ a pour matrice de transition $M=\begin{pmatrix}0{,}5&0{,}3&0{,}2\\ a&0{,}4&0{,}3\\ 0{,}1&0{,}5&0{,}4\end{pmatrix}$. L'état probabiliste initial est $P_0=(0{,}2\ \ 0{,}5\ \ 0{,}3)$. Quelle est la probabilité d'être en $E_1$ à l'étape $2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.294 }, difficulty: 4 },
    { title: r`Paramètre et validité d'une matrice de transition`, prompt: r`On considère la matrice $B=\begin{pmatrix}0{,}4&0{,}6\\ 2a&1-2a\end{pmatrix}$, où $a$ est un réel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$B$ est une matrice de transition si et seulement si $0\le a\le 0{,}5$.`, r`Pour $a=0{,}3$, la probabilité de rester dans le deuxième état vaut $0{,}4$.`, r`Pour $a=0{,}5$, la deuxième ligne de $B$ est $(1\ ;\ 0)$.`, r`Pour $a=0{,}6$, $B$ est encore une matrice de transition car la somme de chaque ligne vaut $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Le carré d'une matrice de transition`, prompt: r`On considère la matrice de transition $M=\begin{pmatrix}0{,}3&0{,}7\\ 0{,}6&0{,}4\end{pmatrix}$ d'une chaîne de Markov à deux états. On pose $M^2=M\times M$. La matrice $M^2$ peut-elle être considérée comme la matrice de transition d'une chaîne de Markov à deux états ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`État probabiliste invariant en fonction des paramètres`, prompt: r`Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $M=\begin{pmatrix}1-p&p\\ q&1-q\end{pmatrix}$, où $0<p<1$ et $0<q<1$. On note $P_0=(x\ \ 1-x)$ l'état probabiliste initial, avec $0\le x\le 1$. Pour quelle valeur de $x$ l'état probabiliste $P_1$ est-il égal à $P_0$ ?`, type: "qcm", options: [r`$x=\dfrac{p}{p+q}$`, r`$x=\dfrac{q}{p+q}$`, r`$x=\dfrac{1}{2}$`, r`$x=\dfrac{p+q}{2}$, car l'équilibre se situe à la moyenne des deux probabilités de changement`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Marche aléatoire sur un triangle à trois états`, prompt: r`Une chaîne de Markov à trois états $E_1$, $E_2$, $E_3$ a pour matrice de transition $M=\begin{pmatrix}0&a&1-a\\ 1-a&0&a\\ a&1-a&0\end{pmatrix}$, où $a\in[0\,;\,1]$. À l'étape $0$, le système est dans l'état $E_1$. Exprimer la probabilité qu'il soit dans l'état $E_1$ à l'étape $3$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^3+(1-a)^3", variable: "a" }, difficulty: 5 },
    { title: r`Conditions de validité avec trois paramètres`, prompt: r`On considère la matrice $M=\begin{pmatrix}1-2a&a&a\\ 0&1-b&b\\ c&0&1-c\end{pmatrix}$, où $a$, $b$ et $c$ sont des réels. À quelle condition $M$ est-elle la matrice de transition d'une chaîne de Markov à trois états ?`, type: "qcm", options: [r`$a\in[0\,;\,0{,}5]$, $b\in[0\,;\,1]$ et $c\in[0\,;\,1]$`, r`$a\in[0\,;\,1]$, $b\in[0\,;\,1]$ et $c\in[0\,;\,1]$`, r`$a\in[0\,;\,0{,}5]$ seulement, car les deux dernières lignes somment à $1$ pour tous réels $b$ et $c$`, r`$a\in[0\,;\,0{,}5]$, $b\in[0\,;\,1]$ et $c\in[0\,;\,1]$, en exigeant en plus que la somme de chaque colonne vaille $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Paramètre imposé par l'état à l'étape 2`, prompt: r`Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $M=\begin{pmatrix}0{,}8&0{,}2\\ a&1-a\end{pmatrix}$, où $a\in[0\,;\,1]$. À l'étape $0$, les deux états sont équiprobables : $P_0=(0{,}5\ \ 0{,}5)$. On sait que la probabilité d'être en $B$ à l'étape $2$ vaut $0{,}36$. Quelle est la probabilité d'être en $B$ à l'étape $3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.344 }, difficulty: 6 },
  ],
  "exp-markov-methodes-s1": [
    { title: r`Formule de l'état probabiliste après n étapes`, prompt: r`Soit $(P_n)$ la suite des états probabilistes d'une chaîne de Markov de matrice de transition $A$, partant de l'état initial $P_0$. Pour tout entier naturel $n$, quelle relation donne $P_n$ en fonction de $P_0$ et de $A$ ?`, type: "qcm", options: [r`$P_n = n P_0 A$, car on ajoute $n$ fois le pas $P_0A$ à partir de $P_0$`, r`$P_n = P_0^n A$`, r`$P_n = P_0 A^n$`, r`$P_n = A^n P_0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Seconde valeur propre par la trace`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}65&0{,}35\\ 0{,}3&0{,}7\end{pmatrix}$. Sachant que $1$ est valeur propre de $A$, quelle est son autre valeur propre $\lambda$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 1 },
    { title: r`Valeur de $\lambda^n$ lorsque $n=0$`, prompt: r`Soit $A$ une matrice de transition à deux états écrite $A=Q\begin{pmatrix}1&0\\ 0&\lambda\end{pmatrix}Q^{-1}$. Dans l'expression $A^n=Q\begin{pmatrix}1&0\\ 0&\lambda^n\end{pmatrix}Q^{-1}$, par quelle valeur faut-il remplacer $\lambda^n$ lorsque $n=0$ ?`, type: "short", answer: { type: "short", accepted: ["1", "un"] }, difficulty: 1 },
    { title: r`Coefficient $(A^n)_{11}$ d'une matrice diagonalisée`, prompt: r`On considère $Q=\begin{pmatrix}1&1\\ 1&-1\end{pmatrix}$, $D=\begin{pmatrix}1&0\\ 0&\frac{1}{2}\end{pmatrix}$ et $Q^{-1}=\frac{1}{2}\begin{pmatrix}1&1\\ 1&-1\end{pmatrix}$. On pose $A=QDQ^{-1}$. Exprimer le coefficient $(A^n)_{11}$ en fonction de $n$ pour tout $n\in\mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "1/2+1/2*(1/2)^n", variable: "n" }, difficulty: 1 },
    { title: r`Première coordonnée de $P_2$ en deux étapes`, prompt: r`On considère la chaîne de Markov de matrice de transition $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}4&0{,}6\end{pmatrix}$ et d'état initial $P_0=(0{,}6 \quad 0{,}4)$. Quelle est la première coordonnée de $P_2=P_0A^2$ ?`, type: "qcm", options: [r`$0{,}58$`, r`$0{,}574$`, r`$0{,}426$`, r`$0{,}358$, en élevant au carré chaque coefficient de $A$ avant de multiplier par $P_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Première coordonnée de $P_2$ pour une matrice symétrique`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}1&0{,}9\end{pmatrix}$ et d'état initial $P_0=(0{,}3 \quad 0{,}7)$. Quelle est la première coordonnée de $P_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.372 }, difficulty: 2 },
    { title: r`Propriétés de la diagonalisation et de la récurrence`, prompt: r`À propos d'une chaîne de Markov à deux états de matrice de transition $A$ diagonalisable sous la forme $A=QDQ^{-1}$, avec $D=\begin{pmatrix}1&0\\ 0&\lambda\end{pmatrix}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $P_n=P_0A^n$.`, r`Pour tout $n\in\mathbb{N}$, $A^n=Q^nD^n(Q^{-1})^n$.`, r`Pour tout $n\in\mathbb{N}$, $A^n=Q\begin{pmatrix}1&0\\ 0&\lambda^n\end{pmatrix}Q^{-1}$.`, r`Les deux valeurs propres de $A$ sont $1$ et $\operatorname{tr}(A)-1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Conjecturer puis justifier l'expression de $P_n$`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix}$ et d'état initial $P_0=(1 \quad 0)$. Après avoir calculé $P_1$ et $P_2$, conjecturer l'expression de la première coordonnée de $P_n$ en fonction de $n$ pour tout $n\in\mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "0.6+0.4*0.5^n", variable: "n" }, difficulty: 2 },
    { title: r`Chaîne à lignes identiques : état après 2026 étapes`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}35&0{,}65\\ 0{,}35&0{,}65\end{pmatrix}$ et d'état initial $P_0=(0{,}8 \quad 0{,}2)$. Quelle est la valeur de $P_{2026}$ ?`, type: "qcm", options: [r`$(0{,}8 \quad 0{,}2)$, car l'état initial reste inchangé`, r`$\left(0{,}35^{2026} \quad 0{,}65^{2026}\right)$, car il faut élever les coefficients de $A$ à la puissance $2026$`, r`$\left(0{,}35\times0{,}8^{2026} \quad 0{,}65\times0{,}2^{2026}\right)$`, r`$(0{,}35 \quad 0{,}65)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre d'étapes pour passer sous un seuil`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}35&0{,}65\end{pmatrix}$ et d'état initial $P_0=(0{,}9 \quad 0{,}1)$. On note $p_n$ la première coordonnée de $P_n$. Déterminer le plus petit entier naturel $n$ tel que $p_n < 0{,}72$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Diagonalisation complète d'une matrice $2\times2$`, prompt: r`On considère $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}6&0{,}4\end{pmatrix}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les valeurs propres de $A$ sont $1$ et $0{,}2$.`, r`Le vecteur $\begin{pmatrix}1\\ -3\end{pmatrix}$ est un vecteur propre de $A$ associé à la valeur propre $0{,}2$.`, r`On peut prendre $Q=\begin{pmatrix}1&1\\ 1&-3\end{pmatrix}$, et alors $Q^{-1}=\begin{pmatrix}-3&-1\\ -1&1\end{pmatrix}$.`, r`Pour tout $n\in\mathbb{N}$, $A^n=Q\begin{pmatrix}1&0\\ 0&0{,}2^n\end{pmatrix}Q^{-1}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Première coordonnée de $P_n$ par diagonalisation`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}5&0{,}5\end{pmatrix}$ et d'état initial $P_0=\left(\frac{1}{8} \quad \frac{7}{8}\right)$. Exprimer la première coordonnée de $P_n$ en fonction de $n$ pour tout $n\in\mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "0.625-0.5*0.2^n", variable: "n" }, difficulty: 3 },
    { title: r`Formule exacte de $P_n$ pour une chaîne à deux états`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}5&0{,}5\end{pmatrix}$ et d'état initial $P_0=(0{,}4 \quad 0{,}6)$. Quelle est l'expression exacte de $P_n=(p_n \quad q_n)$ pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$p_n=\frac{2}{3}-\frac{4}{15}\times\left(\frac{1}{4}\right)^n$ et $q_n=\frac{1}{3}+\frac{4}{15}\times\left(\frac{1}{4}\right)^n$`, r`$p_n=\frac{2}{3}+\frac{4}{15}\times\left(\frac{1}{4}\right)^n$ et $q_n=\frac{1}{3}-\frac{4}{15}\times\left(\frac{1}{4}\right)^n$`, r`$p_n=\frac{2}{3}-\frac{4}{15}\times\left(\frac{3}{4}\right)^n$ et $q_n=\frac{1}{3}+\frac{4}{15}\times\left(\frac{3}{4}\right)^n$, car la raison est $1-\lambda$`, r`$p_n=\frac{2}{3}-\frac{1}{3}\times\left(\frac{1}{4}\right)^n$ et $q_n=\frac{1}{3}+\frac{1}{3}\times\left(\frac{1}{4}\right)^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Première coordonnée de $P_4$ après diagonalisation`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}2&0{,}8\end{pmatrix}$ et d'état initial $P_0=(0{,}5 \quad 0{,}5)$. Quelle est la valeur exacte de la première coordonnée de $P_4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3376 }, difficulty: 4 },
    { title: r`Vérifier une diagonalisation donnée`, prompt: r`On considère $A=\begin{pmatrix}0{,}5&0{,}5\\ 0{,}25&0{,}75\end{pmatrix}$ et $Q=\begin{pmatrix}1&2\\ 1&-1\end{pmatrix}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$A=Q\begin{pmatrix}1&0\\ 0&0{,}25\end{pmatrix}Q^{-1}$.`, r`$Q^{-1}=\frac{1}{3}\begin{pmatrix}1&2\\ 1&-1\end{pmatrix}$.`, r`Pour tout $n\in\mathbb{N}$, $A^n=\frac{1}{3}\begin{pmatrix}1+2\times0{,}25^n&2-2\times0{,}25^n\\ 1-0{,}25^n&2+0{,}25^n\end{pmatrix}$.`, r`Le vecteur $\begin{pmatrix}2\\ 1\end{pmatrix}$ est un vecteur propre de $A$ associé à la valeur propre $0{,}25$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Première coordonnée de $P_3$ en fonction du paramètre $a$`, prompt: r`Soit $a$ un réel tel que $0<a<1$. On considère la matrice de transition $A=\begin{pmatrix}1-a&a\\ a&1-a\end{pmatrix}$ et l'état initial $P_0=(1 \quad 0)$. Exprimer la première coordonnée de $P_3$ en fonction de $a$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "1-3*a+6*a^2-4*a^3", variable: "a" }, difficulty: 4 },
    { title: r`Coefficient $(A^n)_{11}$ pour une matrice de transition générale`, prompt: r`Soient $a$ et $b$ deux réels tels que $0<a<1$, $0<b<1$ et $a+b\ne1$, et $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$. Quelle est l'expression du coefficient $(A^n)_{11}$ pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$\frac{a}{a+b}+\frac{b}{a+b}(1-a-b)^n$`, r`$\frac{b}{a+b}+\frac{a}{a+b}(1-a-b)^n$`, r`$\frac{b}{a+b}-\frac{a}{a+b}(1-a-b)^n$, car le terme en $(1-a-b)^n$ change de signe à chaque étape`, r`$\frac{b}{a+b}+\frac{a}{a+b}(a+b-1)^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Plus petit entier tel que $p_n$ passe sous un seuil`, prompt: r`On considère la chaîne de Markov de matrice $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}4&0{,}6\end{pmatrix}$ et d'état initial $P_0=(1 \quad 0)$. On note $p_n$ la première coordonnée de $P_n$. Déterminer le plus petit entier naturel $n$ tel que $p_n<0{,}8008$.`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 5 },
    { title: r`Trajet domicile-travail : expression de $p_n$`, prompt: r`Chaque jour, un employé se rend au travail soit en tramway ($T$), soit en voiture ($V$). S'il prend le tramway un jour donné, il le reprend le lendemain avec la probabilité $0{,}7$ ; s'il prend sa voiture, il prend le tramway le lendemain avec la probabilité $0{,}15$. Le lundi, il prend le tramway avec la probabilité $0{,}6$. On note $p_n$ la probabilité qu'il prenne le tramway $n$ jours après le lundi. Quelle expression de $p_n$ est exacte pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$p_n=\frac{2}{3}+\frac{1}{3}\times0{,}55^n$, car l'état stable est $\left(\frac{2}{3} \quad \frac{1}{3}\right)$`, r`$p_n=\frac{1}{3}+\frac{4}{15}\times0{,}45^n$, car la raison vaut $\lambda=1-0{,}55=0{,}45$`, r`$p_n=\frac{1}{3}+\frac{4}{15}\times0{,}55^n$`, r`$p_n=\frac{1}{3}-\frac{4}{15}\times0{,}55^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Retrouver un coefficient de transition inconnu`, prompt: r`Une chaîne de Markov à deux états a pour matrice de transition $A=\begin{pmatrix}0{,}9&0{,}1\\ b&1-b\end{pmatrix}$, où $b$ est un réel tel que $0<b<1$. L'état initial est $P_0=(0{,}5 \quad 0{,}5)$. On note $P_n$ l'état probabiliste après $n$ étapes. On donne : la première coordonnée de $P_2$ vaut $0{,}66$. Quelle est la première coordonnée de $P_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.696 }, difficulty: 6 },
  ],
  "exp-markov-methodes-s2": [
    { title: r`Définition d'un état stable`, prompt: r`Soit $A$ la matrice de transition d'une chaîne de Markov. Qu'est-ce qu'un état stable de cette chaîne ?`, type: "qcm", options: [r`$P$ est une matrice ligne de probabilités telle que $PA=P$`, r`$P$ est une matrice colonne de probabilités telle que $AP=P$`, r`$P$ est une matrice ligne de probabilités dont tous les coefficients valent $\frac{1}{2}$`, r`$P$ est une matrice ligne de probabilités telle que $PA=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Première coordonnée de l'état stable`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$ d'une chaîne de Markov à deux états. On note $P=(x \quad 1-x)$ son état stable. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Interpréter la notion d'état stable`, prompt: r`Une chaîne de Markov admet pour état stable la matrice ligne $P$. Si, à une étape donnée, l'état probabiliste de la chaîne est égal à $P$, que vaut l'état probabiliste à l'étape suivante ? Répondre par une lettre.`, type: "short", answer: { type: "short", accepted: ["P"] }, difficulty: 1 },
    { title: r`Première coordonnée de l'état stable en fonction de p`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}5&0{,}5\\ p&1-p\end{pmatrix}$, où $p\in]0\,;\,1[$. Exprimer la première coordonnée de l'état stable $P=(x \quad 1-x)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "2*p/(2*p+1)", variable: "p" }, difficulty: 1 },
    { title: r`Choisir le bon état stable`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}\frac{3}{4}&\frac{1}{4}\\ \frac{1}{3}&\frac{2}{3}\end{pmatrix}$. Quel est l'état stable de cette chaîne ?`, type: "qcm", options: [r`$\left(\frac{1}{3} \quad \frac{2}{3}\right)$`, r`$\left(\frac{3}{7} \quad \frac{4}{7}\right)$, en permutant les deux coordonnées`, r`$\left(\frac{4}{7} \quad \frac{3}{7}\right)$`, r`$\left(\frac{3}{4} \quad \frac{1}{4}\right)$, car c'est la première ligne de $A$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Probabilité de l'état B dans l'état stable`, prompt: r`Une navette circule entre deux sites $A$ et $B$. La matrice de transition d'un trajet au suivant est $A=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}25&0{,}75\end{pmatrix}$, avec les états rangés dans l'ordre $A$ puis $B$. Dans l'état stable $P=(x \quad 1-x)$, quelle est la probabilité de l'état $B$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Propriétés de l'équation PA = P`, prompt: r`On considère une chaîne de Markov à deux états de matrice de transition $A$ et on cherche son état stable $P=(x \quad 1-x)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un état stable est une matrice ligne $P=(x \quad 1-x)$ telle que $PA=P$`, r`Quand $P=(x \quad 1-x)$ vérifie $PA=P$, les équations lues sur les deux colonnes sont liées et il suffit d'en résoudre une avec la condition de somme $1$`, r`Toute matrice de transition admet un unique état stable`, r`Si $P$ est un état stable, l'état probabiliste reste égal à $P$ à l'étape suivante`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`État stable avec un paramètre a`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}a&1-a\\ \frac{1}{3}&\frac{2}{3}\end{pmatrix}$, où $0<a<1$. Exprimer la première coordonnée de l'état stable $P=(x \quad 1-x)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1/(4-3*a)", variable: "a" }, difficulty: 2 },
    { title: r`Retrouver un coefficient à partir de l'état stable`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}\frac{1}{2}&\frac{1}{2}\\ c&1-c\end{pmatrix}$, où $c\in[0\,;\,1]$. Son état stable est $P=\left(\frac{3}{5} \quad \frac{2}{5}\right)$. Quelle est la valeur de $c$ ?`, type: "qcm", options: [r`$\frac{1}{4}$`, r`$\frac{3}{4}$`, r`$\frac{1}{2}$`, r`$\frac{2}{5}$, car $1-c$ est la seconde coordonnée de l'état stable`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Déterminer a connaissant l'état stable`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}a&1-a\\ 0{,}4&0{,}6\end{pmatrix}$, où $0<a<1$. La première coordonnée de l'état stable vaut $\frac{2}{3}$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Nombre d'états stables de la matrice identité`, prompt: r`On considère la chaîne de Markov à deux états dont la matrice de transition est la matrice identité $I_2=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}$. Combien cette chaîne admet-elle d'états stables ? Répondre par « une infinité », « aucune » ou « une seule ».`, type: "short", answer: { type: "short", accepted: ["une infinité", "infinité"] }, difficulty: 3 },
    { title: r`Chaîne alternante et état stable`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ d'une chaîne à deux états. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La matrice $A$ n'admet aucun état stable, car ses coefficients diagonaux sont nuls`, r`L'état $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$ vérifie $PA=P$`, r`L'état stable est unique et vaut $\left(\frac{1}{2} \quad \frac{1}{2}\right)$`, r`La formule $x=\frac{c}{1-a+c}$ avec $a=0$ et $c=1$ redonne $x=\frac{1}{2}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`État stable d'une chaîne paramétrée par a au carré`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}a&1-a\\ a^2&1-a^2\end{pmatrix}$, où $0<a<1$. Exprimer la première coordonnée de l'état stable $P=(x \quad 1-x)$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a^2/(1-a+a^2)", variable: "a" }, difficulty: 4 },
    { title: r`Paramètre pour un état stable imposé`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}a&1-a\\ \frac{1}{4}&\frac{3}{4}\end{pmatrix}$, où $a\in[0\,;\,1]$. Pour quelle valeur de $a$ l'état $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$ est-il un état stable de la chaîne ?`, type: "qcm", options: [r`$\frac{1}{4}$, car la première ligne de $A$ doit avoir une somme égale à $1$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{3}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Écart entre les coordonnées de l'état stable`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}65&0{,}35\\ 0{,}15&0{,}85\end{pmatrix}$. On note $P=(x \quad 1-x)$ son état stable. Quelle est la différence entre la seconde coordonnée et la première coordonnée de $P$, c'est-à-dire $(1-x)-x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Famille de matrices paramétrée par a`, prompt: r`Pour $a\in]0\,;\,1[$, on considère la matrice de transition $A=\begin{pmatrix}a&1-a\\ \frac{1}{4}&\frac{3}{4}\end{pmatrix}$ et son état stable $P_a=(x \quad 1-x)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La première coordonnée de l'état stable vaut $x=\frac{1}{5-4a}$`, r`Pour $a=\frac{1}{4}$, l'état stable est $\left(\frac{1}{2} \quad \frac{1}{2}\right)$`, r`Pour $a=\frac{3}{4}$, l'état stable est $\left(\frac{1}{2} \quad \frac{1}{2}\right)$`, r`La seconde coordonnée de l'état stable vaut $\frac{4(1-a)}{5-4a}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Cas de non-unicité de l'état stable`, prompt: r`On considère la matrice $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$ avec $0\le a\le1$ et $0\le c\le1$. Dans lequel des cas suivants la chaîne n'admet-elle pas un unique état stable ?`, type: "qcm", options: [r`$a=c$, car les deux lignes de $A$ sont alors identiques`, r`$a=0$ et $c=1$`, r`$a=1$ et $c=0$`, r`$a=c=\frac{1}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Simplification de l'état stable d'une famille`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}1-a&a\\ a^2&1-a^2\end{pmatrix}$, où $0<a<1$. Exprimer la première coordonnée de l'état stable $P=(x \quad 1-x)$ en fonction de $a$, sous forme simplifiée.`, type: "expression", answer: { type: "expression", expected: "a/(1+a)", variable: "a" }, difficulty: 5 },
    { title: r`Déterminer a avec deux conditions`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$, où $0<a<1$, $0<c<1$ et $a\ne c$. Son état stable est $P=\left(\frac{1}{4} \quad \frac{3}{4}\right)$ et ses coefficients vérifient de plus $a=2c$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4, tolerance: 0.0005 }, difficulty: 6 },
    { title: r`Affirmation toujours vraie sur l'état stable`, prompt: r`On considère une chaîne de Markov à deux états de matrice de transition $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$ où $0<a<1$, $0<c<1$ et $a\ne c$, et on note $P$ son état stable. Quelle affirmation est toujours vraie ?`, type: "qcm", options: [r`La première coordonnée de $P$ est $\frac{1-a}{1-a+c}$`, r`Les deux coordonnées de $P$ sont strictement positives et $P$ est l'unique état stable`, r`Si l'état probabiliste vaut $P$ à une étape, il est différent de $P$ à l'étape suivante`, r`L'état stable est toujours $\left(\frac{1}{2} \quad \frac{1}{2}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-markov-methodes-s3": [
    { title: r`Paramètre lambda d'une chaîne à deux états`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}2&0{,}8\end{pmatrix}$. On pose $\lambda=a-c$ où $a$ et $c$ sont les coefficients $a_{11}$ et $a_{21}$ de $A$. Quelle est la valeur de $\lambda$ ?`, type: "qcm", options: [r`$-0{,}5$`, r`$0{,}9$`, r`$0{,}5$`, r`$0{,}1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Seconde coordonnée du vecteur DA`, prompt: r`On considère $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}15&0{,}85\end{pmatrix}$ et le vecteur ligne $D=(1 \quad -1)$. Quelle est la seconde coordonnée du vecteur ligne $DA$ ?`, type: "numeric", answer: { type: "numeric", value: -0.6 }, difficulty: 1 },
    { title: r`Limite de lambda puissance n`, prompt: r`Soit $\lambda$ un réel tel que $\lvert \lambda \rvert < 1$. Vers quelle valeur la suite $(\lambda^n)$ converge-t-elle lorsque $n$ tend vers $+\infty$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Exprimer lambda en fonction de a`, prompt: r`On considère la matrice $A=\begin{pmatrix}a&1-a\\ 0{,}35&0{,}65\end{pmatrix}$ avec $0<a<1$. On pose $\lambda=a-c$. Exprimer $\lambda$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a-0.35", variable: "a" }, difficulty: 1 },
    { title: r`État stable et limite de P_n`, prompt: r`On considère la matrice de transition $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}6&0{,}4\end{pmatrix}$. La suite des états $P_n$ converge vers l'état stable $P$. Quelle est la valeur de $P$ ?`, type: "qcm", options: [r`$\left(\frac{1}{4} \quad \frac{3}{4}\right)$`, r`$\left(\frac{3}{4} \quad \frac{1}{4}\right)$`, r`$\left(\frac{4}{5} \quad \frac{1}{5}\right)$`, r`$\left(\frac{1}{2} \quad \frac{1}{2}\right)$, car toute matrice de transition admet la loi uniforme comme état stable`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Première coordonnée de P_2`, prompt: r`On considère $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}2&0{,}8\end{pmatrix}$ et l'état initial $P_0=(1 \quad 0)$. Quelle est la première coordonnée de $P_2=P_0A^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.44 }, difficulty: 2 },
    { title: r`Propriétés de la convergence vers l'état stable`, prompt: r`On considère une chaîne à deux états de matrice $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$ avec $0<a<1$ et $0<c<1$, d'état stable $P$, et on pose $\lambda=a-c$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout entier naturel $n$, $P_{n+1}-P=\lambda(P_n-P)$.`, r`Si $\lvert \lambda \rvert<1$, alors $P_n$ converge vers $P$ quel que soit l'état initial $P_0$.`, r`Lorsque $\lvert \lambda \rvert<1$, la limite de $P_n$ dépend de l'état initial $P_0$.`, r`Pour tout entier naturel $n$, $P_n-P=\lambda^n(P_0-P)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Première coordonnée de P_n en fonction de n`, prompt: r`On considère $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}2&0{,}8\end{pmatrix}$ et $P_0=(1 \quad 0)$. On admet que l'état stable est $P=\left(\frac{2}{5} \quad \frac{3}{5}\right)$. Exprimer la première coordonnée de $P_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "0.4+0.6*0.5^n", variable: "n" }, difficulty: 2 },
    { title: r`Chaîne alternante et état stable`, prompt: r`On considère la matrice $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ et l'état $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$. On vérifie que $P$ est stable. Partant de $P_0=(1 \quad 0)$, que dire de la suite $(P_n)$ ?`, type: "qcm", options: [r`Elle converge vers $P$, car tout état stable d'une matrice de transition est la limite de $(P_n)$`, r`Elle converge vers $(0 \quad 1)$`, r`Elle alterne entre $(1 \quad 0)$ et $(0 \quad 1)$ et ne converge pas`, r`Elle est constante et égale à $(1 \quad 0)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Seuil de précision pour la première coordonnée`, prompt: r`On considère $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}3&0{,}7\end{pmatrix}$ et $P_0=(1 \quad 0)$. On note $P$ l'état stable. En utilisant $P_n-P=\lambda^n(P_0-P)$, déterminer le plus petit entier $n$ tel que la première coordonnée de $P_n$ diffère de celle de $P$ de moins de $10^{-3}$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Convergence avec un lambda négatif`, prompt: r`Une chaîne à deux états vérifie $0<a<1$, $0<c<1$ et $\lambda=a-c=-0{,}6$. La suite des états $P_n$ converge-t-elle vers l'état stable $P$ quel que soit l'état initial $P_0$ ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Formule explicite de P_n`, prompt: r`On considère $A=\begin{pmatrix}0{,}76&0{,}24\\ 0{,}36&0{,}64\end{pmatrix}$ et $P_0=(0 \quad 1)$. Déterminer l'état stable $P$ et $\lambda$, puis exprimer la première coordonnée de $P_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "0.6-0.6*0.4^n", variable: "n" }, difficulty: 3 },
    { title: r`Retrouver a puis l'état stable`, prompt: r`On considère une chaîne à deux états de matrice $A=\begin{pmatrix}a&1-a\\ 0{,}5&0{,}5\end{pmatrix}$ avec $0<a<1$. On sait que $\lambda=a-c=0{,}2$. Quelle est la première coordonnée de l'état stable $P$ ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 4 },
    { title: r`Comparaison de deux chaînes`, prompt: r`On considère les matrices $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$ et $B=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}05&0{,}95\end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La chaîne de matrice $A$ converge plus vite, car son coefficient $\lambda$ vaut $0{,}6$ contre $0{,}8$ pour $B$`, r`La chaîne de matrice $B$ converge plus vite, car ses coefficients sont plus proches de $0{,}5$`, r`Les deux chaînes convergent à la même vitesse, car elles ont le même état stable`, r`La chaîne de matrice $B$ ne converge pas vers son état stable, car $\lambda=0{,}8$ est trop proche de $1$ et la suite $(\lambda^n)$ ne tend pas vers $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vrai ou faux sur trois chaînes`, prompt: r`Pour chacune des situations suivantes, dire si l'affirmation est vraie. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}1&0{,}9\end{pmatrix}$, on a $\lambda=0{,}8$ et $P_n$ converge vers $\left(\frac{1}{2} \quad \frac{1}{2}\right)$.`, r`Pour $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, l'état $\left(\frac{1}{2} \quad \frac{1}{2}\right)$ n'est pas stable.`, r`Si $a=0{,}2$ et $c=0{,}9$, alors $\lambda=-0{,}7$ et $P_n$ converge vers $P$ quel que soit $P_0$.`, r`Si $P_0=P$, alors $P_n=P$ pour tout $n$, car $P_{n+1}-P=(P_n-P)A$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Justification de la relation de récurrence`, prompt: r`On reprend la démonstration du cours avec $D=(1 \quad -1)$, $\lambda=a-c$ et $P$ l'état stable. Pourquoi peut-on affirmer que $(P_n-P)A=\lambda(P_n-P)$ ?`, type: "qcm", options: [r`Parce que $P_n-P$ est un multiple de $D$ et que $DA=\lambda D$`, r`Parce que $P_n-P=P$ pour tout entier $n$`, r`Parce que la matrice $A$ est égale à $\lambda I_2$`, r`Parce que $D$ est l'état stable de la chaîne, donc $DA=D$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de a pour une convergence la plus rapide`, prompt: r`On considère la famille de matrices $A=\begin{pmatrix}a&1-a\\ 0{,}25&0{,}75\end{pmatrix}$ où $a$ décrit $]0\,;\,1[$. Pour quelle valeur de $a$ la convergence de $P_n$ vers son état stable est-elle la plus rapide, c'est-à-dire pour laquelle $\lvert \lambda \rvert$ est minimal ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Lambda pour une famille paramétrée`, prompt: r`Pour tout réel $a\in]0\,;\,1[$, on pose $A=\begin{pmatrix}a&1-a\\ a^2&1-a^2\end{pmatrix}$. Exprimer $\lambda=a-c$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a-a^2", variable: "a" }, difficulty: 5 },
    { title: r`Formule explicite des états P_n`, prompt: r`On considère $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}4&0{,}6\end{pmatrix}$ et $P_0=(1 \quad 0)$. Quelle est l'expression de $P_n$ pour tout entier naturel $n$ ?`, type: "qcm", options: [r`$\left(\frac{1}{2}-\frac{1}{2}\times0{,}2^n \quad ; \quad \frac{1}{2}+\frac{1}{2}\times0{,}2^n\right)$`, r`$\left(\frac{1}{2}+\frac{1}{2}\times0{,}6^n \quad ; \quad \frac{1}{2}-\frac{1}{2}\times0{,}6^n\right)$`, r`$\left(\frac{1}{2}+\frac{1}{2}\times0{,}2^n \quad ; \quad \frac{1}{2}+\frac{1}{2}\times0{,}2^n\right)$`, r`$\left(\frac{1}{2}+\frac{1}{2}\times0{,}2^n \quad ; \quad \frac{1}{2}-\frac{1}{2}\times0{,}2^n\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse sur une chaîne symétrique`, prompt: r`On considère la chaîne de matrice $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}25&0{,}75\end{pmatrix}$ et $P_0=(1 \quad 0)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'état stable est $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$ et $\lambda=0{,}5$.`, r`$P_1=(0{,}75 \quad 0{,}25)$ et $P_2=(0{,}625 \quad 0{,}375)$.`, r`Pour tout $n\ge0$, la première coordonnée de $P_n$ vaut $0{,}5+0{,}5\times0{,}5^n$.`, r`La limite de $P_n$ dépend de $P_0$ : en partant de $P_0=(0 \quad 1)$ on obtient un autre état limite.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p10-s3": [
    { title: r`Définition d'une matrice stochastique primitive`, prompt: r`Une matrice stochastique $A$ de taille $r$ est dite primitive lorsque :`, type: "qcm", options: [r`Pour tout $k\ge 1$, $A^k$ a tous ses coefficients strictement positifs.`, r`Il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients positifs ou nuls.`, r`Il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs.`, r`Toutes les valeurs propres de $A$ sont strictement positives.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Distance entre deux distributions à deux états`, prompt: r`On considère les distributions $X = \begin{pmatrix} 0{,}7 & 0{,}3 \end{pmatrix}$ et $Y = \begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$. Que vaut $\delta(X,Y) = \frac{1}{2}\sum_i \lvert x_i - y_i \rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Nul de distance et égalité des distributions`, prompt: r`Deux distributions $X$ et $Y$ de même taille vérifient $\delta(X,Y) = 0$. Sont-elles nécessairement égales ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul du facteur de contraction $\rho$`, prompt: r`Dans le lemme de contraction stricte, on pose $\rho = 1 - rc$. Si $r = 3$ et $c = \frac{1}{4}$, quelle est la valeur de $\rho$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Reconnaître une matrice de transition`, prompt: r`Parmi les matrices suivantes, laquelle est une matrice stochastique (matrice de transition) ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}7 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}5 & 0{,}4 \\ 0{,}4 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}8 & 0{,}3 \\ 0{,}1 & 0{,}9 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Distance entre deux distributions à trois états`, prompt: r`On considère $X = \begin{pmatrix} 0{,}6 & 0{,}25 & 0{,}15 \end{pmatrix}$ et $Y = \begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$. Quelle est la valeur de $\delta(X,Y)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Plus petit coefficient de $A^2$ pour le triangle`, prompt: r`Pour la marche aléatoire simple sur le triangle $K_3$, la matrice de transition est $A = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}$. Quel est le plus petit coefficient de $A^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Énoncé du lemme de contraction`, prompt: r`Le lemme 1 de la démonstration rigoureuse de la convergence affirme que :`, type: "qcm", options: [r`Pour toute matrice stochastique $A$, $\delta(XA,YA) \ge \delta(X,Y)$.`, r`Pour toute matrice stochastique $A$, $\delta(XA,YA) = 0$.`, r`On a $\delta(XA,YA) \le \delta(X,Y)$ seulement lorsque $A$ est primitive.`, r`Pour toute matrice stochastique $A$, $\delta(XA,YA) \le \delta(X,Y)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Deux distributions rendues égales par une matrice uniforme`, prompt: r`Soit $B = \frac{1}{4}J_4$ la matrice $4 \times 4$ dont tous les coefficients valent $\frac{1}{4}$. On pose $X = \begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$ et $Y = \begin{pmatrix} 0 & 1/2 & 1/2 & 0 \end{pmatrix}$. Que vaut $\delta(XB, YB)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Primitivité de la matrice d'échange`, prompt: r`La matrice $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est-elle primitive ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Borne de contraction pour le triangle à $n = 4$`, prompt: r`Sur le triangle, on utilise $k = 2$, $c = \frac{1}{4}$ et $\rho = \frac{1}{4}$. La majoration du théorème donne $\delta(P_n, P_*) \le \rho^{\lfloor n/k \rfloor}$. Quelle valeur numérique obtient-on pour $n = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Plus petit coefficient de $A^2$ sur $K_5$`, prompt: r`Sur le graphe complet $K_5$, la marche aléatoire simple a pour matrice de transition $A$ et l'on pose $B = A^2$. Quel est le plus petit coefficient de $B$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 3 },
    { title: r`Rôle de la compacité dans la preuve de l'existence`, prompt: r`Dans la preuve du théorème de convergence, pourquoi la suite $(P_{mk})$ converge-t-elle vers une distribution $L$ ?`, type: "qcm", options: [r`Parce que c'est une suite de Cauchy dans l'ensemble compact des distributions.`, r`Parce que ses termes sont croissants pour l'ordre usuel.`, r`Parce que le facteur $\rho$ est strictement supérieur à $1$.`, r`Parce que $P_0$ est nécessairement un état stable.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de la distance $\delta$`, prompt: r`Cocher toutes les affirmations vraies concernant $\delta(X,Y)$ pour deux distributions $X$ et $Y$ de même taille.`, type: "multi", options: [r`$\delta(X,Y) = \sum_i (x_i - y_i)_+$.`, r`$\delta(X,Y) = \sum_i \lvert x_i - y_i \rvert$.`, r`$0 \le \delta(X,Y) \le 1$.`, r`$\delta(X,Y) = 0$ si et seulement si $X$ et $Y$ ont la même première coordonnée.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Distance après application d'une matrice $2 \times 2$`, prompt: r`Soit $B = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, $X = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et $Y = \begin{pmatrix} 0 & 1 \end{pmatrix}$. Quelle est la valeur de $\delta(XB, YB)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Facteur $\rho$ pour le graphe complet $K_n$`, prompt: r`Sur $K_n$ avec $n \ge 3$, on prend $k = 2$, $B = A^2$ et $c = \frac{n-2}{(n-1)^2}$. Exprimer $\rho = 1 - nc$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/(n-1)^2", variable: "n" }, difficulty: 4 },
    { title: r`Plus petit $k$ pour une marche sur quatre états`, prompt: r`Soit $A = \begin{pmatrix} 1/4 & 3/4 & 0 & 0 \\ 0 & 1/4 & 3/4 & 0 \\ 0 & 0 & 1/4 & 3/4 \\ 3/4 & 0 & 0 & 1/4 \end{pmatrix}$. Quel est le plus petit entier $k \ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Reconnaître les matrices primitives`, prompt: r`Cocher toutes les matrices stochastiques qui sont primitives.`, type: "multi", options: [r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1/2 & 1/2 \end{pmatrix}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 5 },
    { title: r`Unicité de l'état stable par contraction stricte`, prompt: r`Soit $A$ primitive, $B = A^k$ de coefficients minorés par $c > 0$, et $\rho = 1 - rc \in [0,1[$. Si $P$ et $Q$ sont deux états stables de $A$, on obtient $\delta(P,Q) \le \rho\,\delta(P,Q)$. Que peut-on en déduire ?`, type: "qcm", options: [r`Rien, car $\rho$ pourrait être négatif.`, r`Que $\delta(P,Q) = 1$.`, r`Que $\delta(P,Q) = 0$, donc $P = Q$ : l'état stable est unique.`, r`Que $P$ et $Q$ sont proportionnelles sans être égales.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Facteur de contraction pour une chaîne à deux états`, prompt: r`Soit $A = \begin{pmatrix} 1/5 & 4/5 \\ 1/2 & 1/2 \end{pmatrix}$. On prend $k = 2$, $c$ égal au plus petit coefficient de $A^2$, et $\rho = 1 - 2c$. Quelle est la valeur de $\rho$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p10-s4": [
    { title: r`Définition d'une matrice doublement stochastique`, prompt: r`Une matrice carrée $A$ est dite doublement stochastique lorsque :`, type: "qcm", options: [r`Ses lignes somment à $1$ et ses colonnes aussi, mais seulement si elle est symétrique.`, r`Ses lignes somment à $1$.`, r`Elle et sa transposée sont stochastiques : ses lignes et ses colonnes somment à $1$.`, r`Tous ses coefficients sont strictement positifs.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compléter une matrice doublement stochastique`, prompt: r`La matrice $A$ est une matrice $2\times 2$ doublement stochastique dont la première ligne est $\begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}$. Quelle est la valeur du coefficient $a_{21}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Matrice de permutation de taille $2$`, prompt: r`La matrice $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est-elle doublement stochastique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Équilibre détaillé à deux états`, prompt: r`Une chaîne de Markov à deux états vérifie l'équilibre détaillé pour $\pi = \begin{pmatrix} 1/4 & 3/4 \end{pmatrix}$. On sait que $a_{12} = \frac{3}{5}$. Quelle est la valeur de $a_{21}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`État stable d'une chaîne à deux états`, prompt: r`La matrice $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ a pour état stable $\pi = \begin{pmatrix} \pi_1 & \pi_2 \end{pmatrix}$. Quelle est la valeur de $\pi_1$ ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}2$`, r`$0{,}8$`, r`$0{,}1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Probabilité d'être dans l'état $1$ après deux pas`, prompt: r`Soit $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Quelle est la probabilité de l'état $1$ après deux pas, c'est-à-dire $(P_2)_1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.72 }, difficulty: 2 },
    { title: r`Distribution stationnaire sur un triangle à une feuille`, prompt: r`On considère le graphe formé d'un triangle $1$, $2$, $3$ auquel on ajoute un sommet $4$ relié uniquement au sommet $1$. Pour la marche aléatoire simple sur ce graphe, quelle est la probabilité stationnaire $\pi_1$ du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Loi stable d'une matrice doublement stochastique`, prompt: r`Si $A$ est une matrice doublement stochastique de taille $r$, quelle distribution est toujours stable ?`, type: "qcm", options: [r`La loi uniforme $U = \left(\frac{1}{r}\ \cdots\ \frac{1}{r}\right)$.`, r`La distribution $\begin{pmatrix} 1 & 0 & \cdots & 0 \end{pmatrix}$.`, r`La distribution proportionnelle aux degrés des sommets.`, r`Aucune distribution n'est stable en général.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Flux détaillé à travers une arête`, prompt: r`Sur le graphe formé d'un triangle $1$, $2$, $3$ et de deux feuilles $4$, $5$ reliées toutes deux au sommet $1$, on effectue la marche aléatoire simple. Quelle est la valeur du flux $\pi_1 a_{14}$ le long de l'arête $1$-$4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 3 },
    { title: r`Convergence sur un graphe biparti`, prompt: r`Sur un graphe non orienté $G$ connexe et biparti, la marche aléatoire simple partant d'une distribution initiale quelconque converge-t-elle vers la distribution $\pi_i = \frac{\deg(i)}{2|E|}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Puissance troisième d'une matrice à deux états`, prompt: r`Soit $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la probabilité d'aller de l'état $1$ à l'état $2$ en $3$ pas, c'est-à-dire $(A^3)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.525 }, difficulty: 3 },
    { title: r`Sommet ajouté à un graphe complet`, prompt: r`On part du graphe complet $K_4$ sur les sommets $1$, $2$, $3$, $4$ et l'on ajoute un sommet $5$ relié uniquement à $1$ et à $2$. Pour la marche aléatoire simple sur ce graphe, quelle est la probabilité stationnaire du sommet $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Propriétés de l'équilibre détaillé`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $A$ est doublement stochastique, la loi uniforme est stable.`, r`Toute matrice doublement stochastique est primitive.`, r`Si $\pi$ vérifie l'équilibre détaillé $\pi_i a_{ij} = \pi_j a_{ji}$ pour tous $i, j$, alors $\pi A = \pi$.`, r`La distribution $\pi_i = \frac{\deg(i)}{2|E|}$ n'est stable que si le graphe est connexe et non biparti.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Reconnaître une matrice doublement stochastique primitive`, prompt: r`Parmi ces matrices doublement stochastiques, laquelle est primitive ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}2 & 0{,}8 \\ 0{,}8 & 0{,}2 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Formule de puissance à deux états`, prompt: r`On considère $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a, b \in ]0,1[$, $a + b \neq 1$, $\lambda = 1 - a - b$, et $\Pi$ la matrice dont les deux lignes sont égales à l'état stable. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Pour tout $n \ge 1$, $A^n = \Pi + \lambda^{n-1}(A - \Pi)$.`, r`Pour toute distribution initiale $P_0$, la suite $P_n = P_0 A^n$ converge vers l'état stable.`, r`La matrice $A - \Pi$ est la matrice nulle.`, r`Si $\lambda < 0$, les coordonnées de $P_n$ oscillent autour de leur limite avant de converger.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Validité de la distribution proportionnelle aux degrés`, prompt: r`Soit $G$ un graphe non orienté sans sommet isolé, muni de la marche aléatoire simple, éventuellement déconnecté ou biparti. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La distribution $\pi_i = \frac{\deg(i)}{2|E|}$ est stable, mais uniquement si $G$ est connexe et non biparti.`, r`La distribution $\pi_i = \frac{\deg(i)}{2|E|}$ vérifie l'équilibre détaillé et est stable pour tout graphe sans sommet isolé.`, r`La distribution $\pi_i = \frac{\deg(i)}{2|E|}$ est toujours l'unique état stable attractif.`, r`La loi uniforme est toujours stable pour la marche aléatoire sur $G$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Seuil de convergence pour une chaîne à deux états`, prompt: r`Soit $A = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\pi$ l'état stable de $A$. On note $\delta(X,Y) = \frac{1}{2}\sum_i \lvert x_i - y_i \rvert$. Quelle est la plus petite valeur de $n$ telle que $\delta(P_n,\pi) < 10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`État stable d'une chaîne à trois états`, prompt: r`La matrice $A = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 1/4 & 1/2 & 1/4 \\ 0 & 1/4 & 3/4 \end{pmatrix}$ est primitive et possède un unique état stable $\pi$. Pour toute distribution initiale, la probabilité de l'état $1$ tend vers $\pi_1$. Quelle est la valeur de $\pi_1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 5 },
    { title: r`Probabilité stationnaire d'une feuille d'étoile`, prompt: r`Soit $n \ge 3$. Dans l'étoile $K_{1,n-1}$ (un centre relié à $n-1$ feuilles), on effectue la marche aléatoire simple. Exprimer en fonction de $n$ la probabilité stationnaire d'une feuille.`, type: "expression", answer: { type: "expression", expected: "1/(2*(n-1))", variable: "n" }, difficulty: 6 },
    { title: r`Graphe connexe à six arêtes et loi uniforme`, prompt: r`Un graphe non orienté connexe $G$ possède exactement $6$ arêtes et la marche aléatoire simple sur $G$ a pour état stable la loi uniforme sur ses sommets. Combien ce graphe possède-t-il de sommets de degré $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "exp-matrices-p10-s4": [
    { title: r`Reconnaître une matrice stochastique`, prompt: r`Soit $A = \begin{pmatrix} 1/3 & 2/3 \\ 1/4 & 3/4 \end{pmatrix}$. La matrice $A$ est-elle stochastique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Distribution obtenue après une étape`, prompt: r`Soit $A = \begin{pmatrix} 2/3 & 1/3 \\ 1/2 & 1/2 \end{pmatrix}$ et $P = \begin{pmatrix} 3/4 & 1/4 \end{pmatrix}$. Donner le coefficient situé en première position de la matrice ligne $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 1 },
    { title: r`Vérifier un état stable`, prompt: r`Soit $A = \begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \end{pmatrix}$. Parmi les matrices lignes suivantes, laquelle est un état stable de $A$, c'est-à-dire vérifie $PA = P$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1/2 & 1/2 \end{pmatrix}$`, r`$\begin{pmatrix} 1/3 & 2/3 \end{pmatrix}$`, r`$\begin{pmatrix} 3/4 & 1/4 \end{pmatrix}$`, r`$\begin{pmatrix} 2/3 & 1/3 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Paramètre pour rendre une matrice stochastique`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/4 & 1/4 \\ 1/3 & 1/3 & 1/3 \\ x & 1/2 & 1/4 \end{pmatrix}$. Pour quelle valeur de $x$ la matrice $A$ est-elle stochastique ?`, type: "qcm", options: [r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{3}{4}$`, r`$\frac{1}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Deuxième coefficient après une transition`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/3 & 2/3 \end{pmatrix}$ et $P = \begin{pmatrix} 2/5 & 3/5 \end{pmatrix}$. Donner le coefficient situé en deuxième position de la matrice ligne $PA$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`État stable d'une chaîne à deux états`, prompt: r`Soit $A = \begin{pmatrix} 4/5 & 1/5 \\ 3/10 & 7/10 \end{pmatrix}$. Donner la deuxième coordonnée de l'état stable $P = \begin{pmatrix} x & 1-x \end{pmatrix}$ de $A$, c'est-à-dire tel que $PA = P$.`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Effet d'une transition sur une distribution`, prompt: r`Soit $A$ une matrice stochastique et $P$ une matrice ligne dont les coefficients sont positifs ou nuls et de somme $1$. Que peut-on dire de $PA$ ?`, type: "qcm", options: [r`$PA$ est une matrice colonne dont les coefficients sont positifs ou nuls et de somme $1$.`, r`$PA$ est une matrice ligne à coefficients positifs ou nuls et de somme $1$.`, r`$PA$ n'est pas toujours définie.`, r`$PA = P$ pour toute matrice stochastique $A$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Propriétés des matrices stochastiques`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Si $A$ et $B$ sont stochastiques, alors $AB$ est stochastique.`, r`Si $A$ est stochastique, tous ses coefficients sont dans $[0\,;\,1]$.`, r`Toute matrice stochastique possède un unique état stable.`, r`Si $PA = P$, alors $PA^n = P$ pour tout $n \ge 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Un état stable pour une matrice de permutation`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $P = \begin{pmatrix} 1/2 & 1/2 \end{pmatrix}$. La matrice ligne $P$ vérifie-t-elle $PA = P$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Limite d'une distribution`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. On pose $P_n = P_0 A^n$ et on note $x_n$ la première coordonnée de $P_n$. Donner la limite de $x_n$ quand $n \to +\infty$.`, type: "expression", answer: { type: "expression", expected: "1/3" }, difficulty: 3 },
    { title: r`Facteur de convergence`, prompt: r`Soit $A = \begin{pmatrix} 5/8 & 3/8 \\ 1/4 & 3/4 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. On pose $P_n = P_0 A^n$ et on note $P_* = \begin{pmatrix} 2/5 & 3/5 \end{pmatrix}$ son état stable. Il existe un réel $\lambda$ tel que, pour tout $n \ge 0$, la première coordonnée $x_n$ de $P_n$ vérifie $x_{n+1} - \frac{2}{5} = \lambda\left(x_n - \frac{2}{5}\right)$. Donner la valeur de $\lambda$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 3 },
    { title: r`Valeur propre seconde d'une matrice stochastique`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/3 & 2/3 \end{pmatrix}$. Lequel des réels suivants est l'autre valeur propre de $A$, différente de $1$ ?`, type: "qcm", options: [r`$\frac{5}{6}$`, r`$\frac{1}{2}$`, r`$\frac{1}{6}$`, r`$\frac{1}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Convergence vers l'état stable`, prompt: r`Soit $A$ une matrice stochastique $2 \times 2$ et $P_0$ une matrice ligne de probabilité. Cocher les affirmations vraies.`, type: "multi", options: [r`Si tous les coefficients de $A$ sont strictement positifs, alors la suite $P_0 A^n$ converge vers l'état stable de $A$.`, r`Si $P$ est un état stable de $A$, alors $PA^n = P$ pour tout $n \ge 1$.`, r`Pour toute matrice stochastique $A$, la suite $P_0 A^n$ converge.`, r`Si tous les coefficients de $A$ sont strictement positifs, alors l'état stable de $A$ est unique.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Distribution après deux étapes`, prompt: r`Soit $A = \begin{pmatrix} 3/4 & 1/4 \\ 1/3 & 2/3 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. On pose $P_n = P_0 A^n$. Donner la première coordonnée de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.6458333333333334 }, difficulty: 4 },
    { title: r`État stable d'une chaîne à trois états`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 1/4 & 1/2 & 1/4 \\ 0 & 1/3 & 2/3 \end{pmatrix}$. Donner la deuxième coordonnée de l'état stable $P = \begin{pmatrix} x & y & z \end{pmatrix}$ de $A$.`, type: "numeric", answer: { type: "numeric", value: 0.4444444444444444 }, difficulty: 4 },
    { title: r`Rang d'une approximation de l'état stable`, prompt: r`Soit $A = \begin{pmatrix} 1/3 & 2/3 \\ 1/4 & 3/4 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. On pose $P_n = P_0 A^n$ et on note $x_n$ la première coordonnée de $P_n$. Déterminer le plus petit entier $n \ge 0$ tel que $\left|x_n - \frac{3}{11}\right| < 10^{-4}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Écart à l'état stable`, prompt: r`Soit $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ une matrice stochastique avec $a,b \in ]0\,;\,1[$, et $P_*$ son état stable. Pour une matrice ligne de probabilité $P_0$, on pose $P_n = P_0 A^n$. À quoi est égal $P_n - P_*$ ?`, type: "qcm", options: [r`$(1-a-b)^n (P_0 - P_*)$`, r`$(a+b-1)^n (P_0 - P_*)$`, r`$(1-a-b)(P_0 - P_*)$`, r`$(a+b)^n (P_0 - P_*)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Valeurs propres d'une matrice stochastique`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Les valeurs propres d'une matrice stochastique sont toutes de module inférieur ou égal à $1$.`, r`La valeur propre $1$ est toujours valeur propre d'une matrice stochastique.`, r`Une matrice stochastique est toujours inversible.`, r`Si $A$ est stochastique et $\lambda \neq 1$ est valeur propre de $A$, alors $|\lambda| < 1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Marche aléatoire symétrique sur trois états`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/4 & 1/4 \\ 1/4 & 1/2 & 1/4 \\ 1/4 & 1/4 & 1/2 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$. On pose $P_n = P_0 A^n$. Donner la première coordonnée de $P_3$.`, type: "numeric", answer: { type: "numeric", value: 0.34375 }, difficulty: 6 },
    { title: r`Vitesse fine de convergence`, prompt: r`Soit $A = \begin{pmatrix} 3/5 & 2/5 \\ 1/2 & 1/2 \end{pmatrix}$ et $P_0 = \begin{pmatrix} 0 & 1 \end{pmatrix}$. On pose $P_n = P_0 A^n$ et on note $x_n$ la première coordonnée de $P_n$. Calculer $\lim\limits_{n \to +\infty} 10^n\left(\frac{5}{9} - x_n\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.5555555555555556 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p11-s3": [
    { title: r`Somme d'une ligne de la matrice de transition`, prompt: r`Dans la matrice de transition $A=(a_{ij})$ d'une chaîne de Markov, la somme des coefficients de chaque ligne vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`la somme des coefficients de la colonne correspondante`, r`le nombre d'états de la chaîne`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Compléter un état probabiliste`, prompt: r`Soit $P=(0{,}2\,;\,0{,}5\,;\,x)$ un état probabiliste. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Somme des probabilités sortantes`, prompt: r`Dans un graphe probabiliste $G$, la somme des probabilités portées par les arcs sortant d'un même sommet vaut toujours un certain nombre. Lequel ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Lire une probabilité conditionnelle dans $A$`, prompt: r`Une chaîne de Markov a pour matrice de transition $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}4&0{,}6\end{pmatrix}$. Que vaut $\mathbb{P}(X_1=2 \mid X_0=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Énoncé de la propriété de Markov`, prompt: r`La propriété de Markov exprime que :`, type: "qcm", options: [r`le futur ne dépend que du présent, pas du passé`, r`le futur dépend de toute l'histoire du processus`, r`tous les états sont équiprobables à chaque étape`, r`la matrice de transition est symétrique`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer $P_1$ à partir de $P_0$`, prompt: r`Un système est décrit par $P_0=(0{,}5\,;\,0{,}5)$ et $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}4&0{,}6\end{pmatrix}$. Quelle est la probabilité $\mathbb{P}(X_1=2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Probabilité d'un chemin en deux étapes`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}5\\ 0{,}2&0{,}8\end{pmatrix}$ la matrice de transition d'une chaîne de Markov. Que vaut $(A^2)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 2 },
    { title: r`Puissance d'une matrice stochastique`, prompt: r`Si $A$ est une matrice de transition (matrice stochastique), alors :`, type: "qcm", options: [r`$A^2=I$`, r`la somme des coefficients de chaque colonne de $A$ vaut $1$`, r`$A^2$ n'est pas définie`, r`$A^2$ est aussi une matrice stochastique`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Nature du produit $PA$`, prompt: r`Si $P$ est un état probabiliste et $A$ une matrice de transition, le produit $PA$ est-il encore un état probabiliste ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les chaînes de Markov`, prompt: r`Parmi les affirmations suivantes sur un graphe probabiliste de matrice de transition $A$, lesquelles sont vraies ?`, type: "multi", options: [r`Les coefficients d'une matrice de transition sont positifs ou nuls.`, r`La somme des coefficients de chaque colonne de $A$ vaut $1$.`, r`L'état probabiliste vérifie $P_{n+1}=P_n A$.`, r`Si $P_0=E_i$, alors $P_n$ est la ligne $i$ de $A^n$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Transition en deux étapes entre deux états`, prompt: r`Soit $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}3&0{,}7\end{pmatrix}$. Quelle est la probabilité de passer de l'état $1$ à l'état $2$ en exactement $2$ étapes, c'est-à-dire $\mathbb{P}(X_2=2 \mid X_0=1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.52 }, difficulty: 3 },
    { title: r`Formule de Chapman-Kolmogorov`, prompt: r`Pour une matrice de transition $A$ et tous entiers $n,m\geq 0$, on a $A^{n+m}=$ :`, type: "qcm", options: [r`$A^n+A^m$`, r`$A^{nm}$`, r`$A^nA^m$`, r`$\frac{A^n}{A^m}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Marche déterministe sur un cycle de $3$ sommets`, prompt: r`Une chaîne de Markov a pour matrice de transition $A=\begin{pmatrix}0&1&0\\ 0&0&1\\ 1&0&0\end{pmatrix}$ et part de l'état $1$. Quel sommet est atteint de façon certaine après $2026$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Propriétés de stabilité des états probabilistes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ est une matrice stochastique, alors $A^k$ est stochastique pour tout entier $k\geq 1$.`, r`Si $P$ est un état probabiliste, alors $PA$ est un état probabiliste.`, r`Une matrice de transition est nécessairement symétrique.`, r`Si $P_0=E_i$, alors $P_n$ est la ligne $i$ de $A^n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Prévision de la fréquentation du bus`, prompt: r`Dans une ville, $70\%$ des habitants prennent le bus le lundi. Parmi ceux qui prennent le bus un jour donné, $80\%$ le reprennent le lendemain ; parmi ceux qui ne le prennent pas, $30\%$ le prennent le lendemain. Quelle est la probabilité qu'un habitant pris au hasard prenne le bus le mardi ?`, type: "numeric", answer: { type: "numeric", value: 0.65 }, difficulty: 4 },
    { title: r`Coefficient $(A^2)_{13}$ d'une matrice $3\times 3$`, prompt: r`Soit $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}2&0{,}5&0{,}3\\ 0&0{,}4&0{,}6\end{pmatrix}$ une matrice de transition. Que vaut le coefficient $(A^2)_{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 4 },
    { title: r`Reconnaître une matrice qui n'est pas de transition`, prompt: r`Laquelle de ces quatre matrices n'est pas une matrice de transition de chaîne de Markov ?`, type: "qcm", options: [r`$\begin{pmatrix}0{,}5&0{,}5\\ 0{,}2&0{,}8\end{pmatrix}$`, r`$\begin{pmatrix}0{,}7&0{,}3\\ 0{,}6&0{,}4\end{pmatrix}$`, r`$\begin{pmatrix}0{,}9&0{,}2\\ 0{,}5&0{,}5\end{pmatrix}$`, r`$\begin{pmatrix}1&0\\ 0{,}3&0{,}7\end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Troisième composante de $P_1$`, prompt: r`On considère $P_0=(0{,}5\,;\,0{,}3\,;\,0{,}2)$ et $A=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\ 0{,}1&0{,}6&0{,}3\\ 0{,}4&0{,}4&0{,}2\end{pmatrix}$. Quelle est la troisième composante de $P_1=P_0A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.28 }, difficulty: 5 },
    { title: r`Synthèse sur un graphe probabiliste à $3$ sommets`, prompt: r`Soit $A=(a_{ij})$ la matrice de transition d'une chaîne de Markov à $3$ états. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les coefficients de $A$ sont compris entre $0$ et $1$.`, r`Pour tout $i$, on a $\sum_j a_{ij}=1$.`, r`Si $P_0=(1\,;\,0\,;\,0)$, alors $\mathbb{P}(X_2=1)=(A^2)_{11}$.`, r`La matrice $A^2$ n'est pas une matrice de transition.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Transition en deux étapes avec paramètres`, prompt: r`Soit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a=0{,}4$ et $b=0{,}1$. Quelle est la probabilité, partant de l'état $1$, d'être dans l'état $2$ après exactement $2$ étapes ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 6 },
  ],
  "exp-graphes-markov-p11-s4": [
    { title: r`Définition d'un état stable`, prompt: r`Soit $A$ la matrice de transition d'une chaîne de Markov et $P$ un état probabiliste. Dire que $P$ est un état stable signifie :`, type: "qcm", options: [r`$PA=P$ et la somme des coordonnées de $P$ vaut $1$`, r`$AP=P$ et la somme des coordonnées de $P$ vaut $1$`, r`$PA=P$ et la somme des coordonnées de $P$ vaut $0$`, r`$P=A$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`État stable à deux états avec $a=0{,}2$ et $b=0{,}3$`, prompt: r`Soit $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=0{,}2$ et $b=0{,}3$. Quelle est la valeur de $\pi=\frac{b}{a+b}$ dans l'état stable $(\pi\ \ 1-\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 1 },
    { title: r`Convergence de la matrice de permutation`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $P_0=(1\ \ 0)$. La suite $P_n=P_0A^n$ converge-t-elle vers $\left(\frac12\ \ \frac12\right)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Valeur de $\lambda=1-a-b$`, prompt: r`Pour $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=0{,}1$ et $b=0{,}4$, que vaut $\lambda=1-a-b$ ?`, type: "qcm", options: [r`$0{,}3$`, r`$0{,}5$`, r`$0{,}7$`, r`$1{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`État stable uniforme sur $K_5$`, prompt: r`Sur le graphe complet $K_5$, la marche aléatoire simple a pour matrice de transition $A$ telle que chaque sommet a $4$ voisins équiprobables. Quelle est la probabilité stable d'un sommet ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`État stable à deux états de matrice donnée`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la probabilité $\pi$ de l'état stable $(\pi\ \ 1-\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 2 },
    { title: r`Formule scalaire $p_n=\pi+\lambda^n(p_0-\pi)$`, prompt: r`Pour la chaîne à deux états d'état stable $(\pi\ \ 1-\pi)$, de raison $\lambda=1-a-b$ et de probabilité initiale $p_0$ pour l'état $1$, la probabilité $p_n$ d'être à l'état $1$ après $n$ pas vaut :`, type: "qcm", options: [r`$\pi+\lambda^n(p_0+\pi)$`, r`$\pi+n\lambda(p_0-\pi)$`, r`$\pi+\lambda^n(p_0-\pi)$`, r`$p_0+\lambda^n(\pi-p_0)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul de $\lambda$ pour une matrice symétrique`, prompt: r`Soit $A=\begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Quelle est la valeur de $\lambda$ intervenant dans la vitesse de convergence ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 2 },
    { title: r`Propriétés de l'état stable et des matrices primitives`, prompt: r`Cocher les affirmations vraies concernant l'état stable et la convergence.`, type: "multi", options: [r`$P$ est stable si et seulement si $PA=P$ et la somme des coordonnées de $P$ vaut $1$.`, r`Si $A$ est primitive, alors $A$ possède un unique état stable.`, r`Si $A$ est primitive, alors $P_n=P_0A^n$ converge vers l'état stable pour toute distribution initiale $P_0$.`, r`Toute matrice stochastique possède un unique état stable qui attire toutes les distributions initiales.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Probabilité à l'état $1$ après deux pas`, prompt: r`Soit $A=\begin{pmatrix} 0{,}75 & 0{,}25 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ et $P_0=(1\ \ 0)$. Quelle est la probabilité d'être à l'état $1$ après deux pas ?`, type: "numeric", answer: { type: "numeric", value: 0.6875 }, difficulty: 3 },
    { title: r`Probabilité à l'état $1$ après trois pas`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ et $P_0=(1\ \ 0)$. Quelle est la probabilité d'être à l'état $1$ après trois pas ?`, type: "numeric", answer: { type: "numeric", value: 0.504 }, difficulty: 3 },
    { title: r`Conséquence de l'équilibre détaillé`, prompt: r`Soit $A=(a_{ij})$ une matrice de transition et $\pi$ un état probabiliste vérifiant $\pi_i a_{ij}=\pi_j a_{ji}$ pour tous $i,j$. Que peut-on affirmer ?`, type: "qcm", options: [r`$\pi$ n'est pas stable en général.`, r`$A$ est nécessairement symétrique.`, r`$\pi A=0$.`, r`$\pi A=\pi$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Marche aléatoire sur un cycle avec une diagonale`, prompt: r`On considère le graphe non orienté formé d'un cycle $C_4$ de sommets $1,2,3,4$ auquel on ajoute l'arête $\{1,3\}$. Pour la marche aléatoire simple sur ce graphe, quelle est la probabilité stable $\pi_1=\frac{\deg(1)}{2|E|}$ du sommet $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 4 },
    { title: r`Graphes à état stable attractif`, prompt: r`Parmi les graphes suivants, cocher ceux pour lesquels la marche aléatoire simple admet $\pi_i=\frac{\deg(i)}{2|E|}$ comme unique état stable attractif.`, type: "multi", options: [r`le cycle $C_4$`, r`le triangle $K_3$`, r`le chemin $P_3$`, r`le graphe complet $K_4$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Plus petite puissance strictement positive`, prompt: r`Soit $A=\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \\ 0{,}5 & 0{,}5 & 0 \end{pmatrix}$. Quel est le plus petit entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Comportement d'une chaîne périodique`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $P_0=(1\ \ 0)$. Que peut-on dire de la suite $P_n=P_0A^n$ ?`, type: "qcm", options: [r`$P_n$ tend vers $\left(\frac12\ \ \frac12\right)$.`, r`$P_n$ alterne entre $(1\ \ 0)$ et $(0\ \ 1)$ et ne converge pas.`, r`$P_n=\left(\frac12\ \ \frac12\right)$ pour tout $n$.`, r`$P_n$ tend vers $(1\ \ 0)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Probabilité après quatre pas`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ et $P_0=(1\ \ 0)$. Quelle est la probabilité d'être à l'état $1$ après quatre pas ?`, type: "numeric", answer: { type: "numeric", value: 0.5648 }, difficulty: 5 },
    { title: r`Seuil de convergence`, prompt: r`Une chaîne à deux états a pour raison $\lambda=0{,}5$. Quel est le plus petit entier $n\ge 0$ tel que $\lvert\lambda\rvert^n\le 0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Affirmations sur la convergence`, prompt: r`Cocher les affirmations vraies concernant la convergence des chaînes de Markov.`, type: "multi", options: [r`Si $A$ est primitive, la limite de $P_0A^n$ ne dépend pas de la distribution initiale $P_0$.`, r`Pour une chaîne à deux états avec $\lvert\lambda\rvert<1$, l'écart à l'état stable est de l'ordre de $\lvert\lambda\rvert^n$.`, r`Pour la marche aléatoire sur un graphe connexe non biparti, l'état stable est proportionnel aux degrés.`, r`Si $A$ est doublement stochastique, la loi uniforme est toujours l'unique état stable attractif.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`État stable de la marche aléatoire sur un graphe`, prompt: r`Soit $G$ un graphe non orienté sans sommet isolé, connexe et non biparti. La marche aléatoire simple sur $G$ a pour état stable :`, type: "qcm", options: [r`la loi uniforme, pour tout graphe`, r`l'état concentré sur un sommet de degré maximal`, r`l'état $\pi_i=\frac{\deg(i)}{2\lvert E\rvert}$, unique et attractif`, r`aucun état stable n'existe`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-graphes-markov-p11-s5": [
    { title: r`Nombre d'arêtes d'un arbre à $15$ sommets`, prompt: r`Un arbre comporte $15$ sommets. Combien d'arêtes possède-t-il ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Nombre chromatique du cycle $C_5$`, prompt: r`Quel est le nombre chromatique $\chi(C_5)$ du cycle à $5$ sommets ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre chromatique du graphe complet $K_7$`, prompt: r`Quel est le nombre chromatique $\chi(K_7)$ du graphe complet à $7$ sommets ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Un arbre est-il biparti ?`, prompt: r`Tout arbre $T$ à au moins deux sommets est-il un graphe biparti ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nature d'un graphe connexe à $12$ sommets et $11$ arêtes`, prompt: r`Un graphe connexe possède $12$ sommets et $11$ arêtes. Ce graphe est nécessairement :`, type: "qcm", options: [r`un arbre`, r`un cycle`, r`un graphe complet`, r`un graphe qui contient un cycle`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Arêtes à retirer pour obtenir un arbre`, prompt: r`Un graphe connexe possède $10$ sommets et $12$ arêtes. Combien d'arêtes faut-il retirer au minimum pour obtenir un arbre, en conservant tous les sommets et la connexité ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Minoration du nombre chromatique par $n/\alpha$`, prompt: r`Soit $G$ un graphe à $10$ sommets dont le plus grand ensemble d'indépendants a pour taille $\alpha(G)=3$. En utilisant l'inégalité $\chi(G)\ge\frac{n}{\alpha(G)}$, quelle minoration entière de $\chi(G)$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reconnaître un graphe non biparti`, prompt: r`Lequel de ces graphes n'est pas biparti ?`, type: "qcm", options: [r`$C_6$`, r`$P_8$`, r`$C_5$`, r`un arbre à $10$ sommets`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vrai ou faux sur la coloration`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\chi(K_n)=n$ pour tout $n\ge 1$`, r`$\chi(P_n)=2$ pour tout $n\ge 2$`, r`$\chi(C_n)=2$ pour tout $n\ge 3$`, r`Un graphe est biparti si et seulement s'il ne contient aucun cycle impair.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Chemins de longueur $2$ entre deux sommets de $K_5$`, prompt: r`Dans le graphe complet $K_5$, combien de chemins de longueur $2$ relient deux sommets distincts fixés $i$ et $j$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$12$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Distance en variation totale entre deux distributions`, prompt: r`Deux chaînes de Markov sur trois états ont la même matrice de transition. À l'instant $0$, la première est dans l'état probabiliste $X_0=(0{,}5\,;\,0{,}3\,;\,0{,}2)$ et la seconde dans $Y_0=(0{,}2\,;\,0{,}5\,;\,0{,}3)$. Quelle est la distance en variation totale $\delta(X_0,Y_0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Limite des puissances de la marche aléatoire sur $K_4$`, prompt: r`Pour la marche aléatoire simple sur $K_4$, la matrice de transition est $A=\frac13(J-I_4)$, où $J$ est la matrice $4\times 4$ dont tous les coefficients valent $1$. Quelle est la limite de $A^k$ quand $k$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$I_4$`, r`$\frac14 J$`, r`$\frac13 J$`, r`$J$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chemins fermés de longueur $3$ dans $K_4$`, prompt: r`Dans le graphe complet $K_4$, de matrice d'adjacence $M=J-I_4$, combien de chemins de longueur $3$ partent d'un sommet $i$ et reviennent au sommet $i$ ? On pourra utiliser $M^3=(-1)^3I_4+\frac{3^3-(-1)^3}{4}J$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Propriétés de la distance en variation totale`, prompt: r`Soit $X$ et $Y$ deux distributions sur un même ensemble fini, et $A$ une matrice stochastique. Parmi les affirmations suivantes sur la distance en variation totale $\delta$, lesquelles sont vraies ?`, type: "multi", options: [r`$\delta(X,Y)=\frac12\sum_i \lvert x_i-y_i\rvert$`, r`$\delta(X,Y)=\sum_i (x_i-y_i)_+$`, r`$\delta(XA,YA)\le\delta(X,Y)$ pour toute matrice stochastique $A$`, r`Si $\delta(X,Y)=0$, alors $X$ et $Y$ peuvent être différentes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient de contraction pour $r=3$ et $c=\frac15$`, prompt: r`Soit $B$ une matrice stochastique de taille $3\times 3$ dont tous les coefficients sont supérieurs ou égaux à $c=\frac15$. Le cours donne, pour toutes distributions $X,Y$ sur les $3$ états : $\delta(XB,YB)\le(1-rc)\,\delta(X,Y)$ avec $r=3$. Quelle est la valeur du coefficient de contraction $1-rc$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 4 },
    { title: r`Retour à son point de départ en trois pas sur $K_5$`, prompt: r`Sur le graphe complet $K_5$, on effectue une marche aléatoire simple : à chaque pas, on rejoint l'un des $4$ autres sommets avec la probabilité $\frac14$. Quelle est la probabilité, partant d'un sommet $i$, de se retrouver au sommet $i$ après exactement $3$ pas ?`, type: "numeric", answer: { type: "numeric", value: 0.1875 }, difficulty: 4 },
    { title: r`Exprimer le coefficient $c_k$ dans la puissance de $A$ sur $K_4$`, prompt: r`Sur le graphe complet $K_4$, la matrice de transition de la marche aléatoire s'écrit $A=\frac13(J-I_4)$. Sa puissance $k$-ième est de la forme $A^k=\left(-\frac13\right)^k I_4+c_k\,J$. Exprimer $c_k$ en fonction de $k$ (donner l'expression algébrique en la variable $k$, pour $k\ge 0$).`, type: "expression", answer: { type: "expression", expected: "(1-(-1/3)^k)/4", variable: "k" }, difficulty: 5 },
    { title: r`Contraction itérée et seuil de précision`, prompt: r`Soit $B$ une matrice stochastique de taille $4\times 4$ dont tous les coefficients sont supérieurs ou égaux à $c=\frac15$. Pour toutes distributions $X,Y$ sur les $4$ états, on a $\delta(XB^n,YB^n)\le(1-rc)^n\delta(X,Y)$ avec $r=4$. Quel est le plus petit entier $n\ge 0$ tel que $\delta(XB^n,YB^n)\le 0{,}01\,\delta(X,Y)$ pour toutes $X,Y$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Encadrement du nombre chromatique d'un graphe`, prompt: r`Soit $G$ un graphe à $10$ sommets tel que son degré maximal vaille $\Delta(G)=5$, sa plus grande clique $\omega(G)=2$ et son plus grand ensemble d'indépendants $\alpha(G)=4$. Quelles affirmations sont nécessairement vraies ?`, type: "multi", options: [r`$\chi(G)\ge 3$`, r`$\chi(G)\le 6$`, r`$\chi(G)\ge 5$`, r`$\chi(G)=4$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Effet d'un pas de marche sur $K_5$ sur la distance en variation totale`, prompt: r`Soit $K_5$ le graphe complet à $5$ sommets et $A$ la matrice de transition de la marche aléatoire simple sur $K_5$. Pour toutes distributions $X,Y$ sur les sommets, montrer que $\delta(XA,YA)=k\,\delta(X,Y)$ où $k$ est une constante indépendante de $X$ et de $Y$, puis donner la valeur de $k$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "exp-matrices-p11-s6": [
    { title: r`Définition d'une matrice stochastique`, prompt: r`Une matrice de transition $A=(a_{ij})$ est dite stochastique lorsque...`, type: "qcm", options: [r`$a_{ij}\ge 0$ et $\sum_i a_{ij}=1$ pour chaque colonne.`, r`$a_{ij}\ge 0$ et $\sum_j a_{ij}=1$ pour chaque ligne.`, r`$a_{ij}\le 0$ et $\sum_j a_{ij}=0$ pour chaque ligne.`, r`$a_{ij}\ge 0$ et $\sum_j a_{ij}=1$ pour la première ligne seulement.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier pas d'une marche aléatoire`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ une matrice de transition et $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On pose $P_1=P_0A$. Calculer la deuxième coordonnée de $P_1$.`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Deuxième pas d'une marche aléatoire`, prompt: r`Soit $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 1 & 0 \end{pmatrix}$ et $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On définit $P_{n+1}=P_nA$. Calculer la deuxième coordonnée de $P_2$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Somme d'une ligne d'une matrice stochastique`, prompt: r`Si $A$ est une matrice stochastique, la somme des coefficients de chaque ligne de $A$ vaut $1$. Vrai ou faux ?`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Reconnaître une matrice stochastique`, prompt: r`Parmi les matrices suivantes, laquelle est une matrice stochastique ?`, type: "qcm", options: [r`$\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}6 \end{pmatrix}$`, r`$\begin{pmatrix} 0{,}3 & 0{,}8 \\ 0{,}6 & 0{,}4 \end{pmatrix}$`, r`$\begin{pmatrix} -0{,}2 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur propre autre que 1 d'une matrice à deux états`, prompt: r`On considère $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, écrite sous la forme $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=0{,}3$ et $b=0{,}2$. Calculer $\lambda=1-a-b$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`État stable d'une chaîne à deux états`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. L'état stable $P=\begin{pmatrix} p_1 & p_2 \end{pmatrix}$ vérifie $PA=P$ et $p_1+p_2=1$. Calculer $p_1$.`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 2 },
    { title: r`Formule donnant $P_n$ en fonction de $P_0$`, prompt: r`Soit $A$ une matrice de transition et $P_0$ la distribution initiale. Quelle relation donne $P_n$ pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$P_n=A^nP_0$`, r`$P_n=P_0+nA$`, r`$P_n=P_0A$`, r`$P_n=P_0A^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Propriétés des matrices stochastiques et des distributions`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Les coefficients d'une matrice stochastique sont positifs ou nuls.`, r`Si $P_0$ est une distribution de probabilité, alors $P_1=P_0A$ en est encore une.`, r`L'état stable $P$ vérifie $AP=0$.`, r`L'état stable $P$ vérifie $PA=P$ et la somme de ses coefficients vaut $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des coefficients d'une colonne`, prompt: r`Soit $A$ une matrice stochastique. La somme des coefficients de la première colonne de $A$ vaut-elle toujours $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Calcul de l'état stable par le système`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}6 & 0{,}4 \end{pmatrix}$. L'état stable $P=\begin{pmatrix} p_1 & p_2 \end{pmatrix}$ vérifie $PA=P$ et $p_1+p_2=1$. Calculer $p_1$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Première coordonnée de l'état stable`, prompt: r`Soit $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $0<a<1$, $0<b<1$ et $a+b\neq1$. Quelle est la première coordonnée de l'état stable $P$ ?`, type: "qcm", options: [r`$\frac{a}{a+b}$`, r`$\frac{b}{a+b}$`, r`$\frac{1}{a+b}$`, r`$\frac{a}{1-b}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Probabilité à l'étape 2 par la formule explicite`, prompt: r`Soit $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ et $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$. Calculer $p_2$.`, type: "numeric", answer: { type: "numeric", value: 0.52 }, difficulty: 4 },
    { title: r`Valeur propre $\lambda$ avec un paramètre`, prompt: r`Soit $A=\begin{pmatrix} 1-x & x \\ x & 1-x \end{pmatrix}$ avec $0<x<1$ et $x\neq\frac{1}{2}$. Dans l'écriture $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, donner l'expression de $\lambda=1-a-b$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1-2*x", variable: "x" }, difficulty: 4 },
    { title: r`Formules de la chaîne à deux états`, prompt: r`Soit $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $0<a<1$, $0<b<1$ et $a+b\neq1$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`La valeur propre autre que $1$ est $\lambda=1-a-b$.`, r`La première coordonnée de l'état stable est $\pi=\frac{b}{a+b}$.`, r`On a $p_n=\pi+\lambda^n(p_0+\pi)$.`, r`La suite $(p_n)$ converge vers $\pi=\frac{b}{a+b}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Formule explicite de $p_n$ pour une chaîne à deux états`, prompt: r`Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ et $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$. Quelle expression est égale à $p_n$ ?`, type: "qcm", options: [r`$0{,}6-0{,}4\times0{,}5^n$`, r`$0{,}4+0{,}6\times0{,}5^n$`, r`$0{,}6+0{,}4\times0{,}5^n$`, r`$0{,}4-0{,}6\times0{,}5^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Probabilité à l'étape 3 pour une chaîne symétrique`, prompt: r`Soit $A=\begin{pmatrix} 0{,}75 & 0{,}25 \\ 0{,}25 & 0{,}75 \end{pmatrix}$ et $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$. Calculer $p_3$.`, type: "numeric", answer: { type: "numeric", value: 0.5625 }, difficulty: 5 },
    { title: r`État stable avec un paramètre`, prompt: r`Soit $A=\begin{pmatrix} 1-x & x \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$ avec $0<x<1$ et $x\neq\frac{1}{2}$. Donner l'expression de la première coordonnée de l'état stable $P$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1/(2*x+1)", variable: "x" }, difficulty: 5 },
    { title: r`Rang d'étape pour approcher l'état stable`, prompt: r`Soit $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ et $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$ et $\pi=\frac{1}{2}$ la première coordonnée de l'état stable. Quel est le plus petit entier $n$ tel que $|p_n-\pi|<10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Probabilité à l'étape 5 en partant de l'état 2`, prompt: r`Soit $A=\begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ et $P_0=\begin{pmatrix} 0 & 1 \end{pmatrix}$. On note $p_n$ la première coordonnée de $P_n$. Calculer $p_5$.`, type: "numeric", answer: { type: "numeric", value: 0.775 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-graphes-markov-p4-s0": [
    r`**Étape 1 — Relire la définition d'un graphe probabiliste.**
Un graphe probabiliste est un graphe orienté pondéré $(S,\mathcal{A})$ à $r$ sommets tel que, pour chaque sommet $i$, la somme des probabilités des arcs sortant de $i$ vaut exactement $1$ :
$$\sum_{j=1}^{r} a_{ij} = 1.$$
Cette somme ne dépend donc pas du sommet considéré.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est fausse : une somme de probabilités positives ne peut pas valoir $0$ dès qu'il y a des arcs sortants. La proposition C confond la somme des probabilités, qui vaut $1$, avec le nombre de sommets $r$. La proposition D est contraire à la définition : la somme vaut $1$ pour tout sommet $i$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Appliquer la condition de somme au sommet $1$.**
Les arcs sortant du sommet $1$ sont l'arc vers $2$, l'arc vers $3$ et la boucle sur $1$. La somme de leurs probabilités doit valoir $1$ :
$$0{,}35 + 0{,}25 + p = 1.$$

**Étape 2 — Résoudre l'équation.**
On a $0{,}35 + 0{,}25 = 0{,}60$, donc
$$p = 1 - 0{,}60 = 0{,}40.$$

**Étape 3 — Vérifier.**
$0{,}35 + 0{,}25 + 0{,}40 = 1$ et $p = 0{,}40$ appartient bien à $[0\,;\,1]$. Le graphe est donc probabiliste.

> **Conclusion.** La probabilité de la boucle est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Identifier le type d'arc.**
Un arc qui part du sommet $i$ et arrive sur ce même sommet $i$ relie un sommet à lui-même. Dans un graphe orienté, un tel arc s'appelle une boucle.

**Étape 2 — Relier à la définition du graphe probabiliste.**
La définition précise qu'un sommet peut porter une boucle, c'est-à-dire rester sur place avec une probabilité éventuellement non nulle. Dans la matrice de transition, cette probabilité se note $a_{ii}$ et elle compte dans la somme des arcs sortant de $i$.

**Étape 3 — Répondre.**
Le mot attendu est « boucle ».

> **Conclusion.** La réponse est « boucle » : un arc partant de $i$ et revenant en $i$ s'appelle une boucle.`,
    r`**Étape 1 — Rappeler la condition sur les poids.**
Dans un graphe probabiliste, chaque arc $i \to j$ reçoit une probabilité $a_{ij}$ qui est un nombre réel compris entre $0$ et $1$ : $a_{ij} \in [0\,;\,1]$. Les bornes $0$ et $1$ sont autorisées.

**Étape 2 — Éliminer les autres propositions.**
A est fausse car une probabilité ne peut pas être négative. B est fausse car l'intervalle ouvert exclut $0$ et $1$ : or une probabilité nulle correspond à un arc non dessiné, et une probabilité égale à $1$ est possible. D ne garde que les valeurs $0$ et $1$, alors que des valeurs intermédiaires comme $0{,}4$ sont autorisées.

**Étape 3 — Conclure.**
Le bon intervalle est l'intervalle fermé $[0\,;\,1]$, c'est-à-dire la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $[0\,;\,1]$ ».`,
    r`**Étape 1 — Rappeler le critère de validité.**
Un graphe orienté pondéré est un graphe probabiliste si toutes ses probabilités sont dans $[0\,;\,1]$ et si, pour chaque sommet, la somme des probabilités des arcs sortant de ce sommet vaut $1$.

**Étape 2 — Vérifier chaque description.**
A : sommet $1$ : $0{,}5 + 0{,}5 = 1$ ; sommet $2$ : boucle seule de probabilité $1$ ; sommet $3$ : $0{,}4 + 0{,}6 = 1$. A est valide. B : depuis le sommet $1$, il n'y a qu'un arc de probabilité $0{,}7$ : la somme vaut $0{,}7 \ne 1$. B est invalide. C : sommet $1$ : $0{,}6 + 0{,}4 = 1$ ; sommet $2$ : $0{,}3 + 0{,}7 = 1$. C est valide. D : sommet $1$ : $0{,}8 \ne 1$ ; de plus le sommet $3$ donne $0{,}2 + 0{,}7 = 0{,}9 \ne 1$. D est invalide.

**Étape 3 — Conclure.**
Seules les descriptions A et C définissent un graphe probabiliste.

> **Conclusion.** Les bonnes réponses sont la proposition A : « 3 sommets ; de 1 : vers 2 ($0{,}5$) et vers 3 ($0{,}5$) ; de 2 : boucle ($1$) ; de 3 : vers 1 ($0{,}4$) et vers 2 ($0{,}6$). » et la proposition C : « 2 sommets ; de 1 : boucle ($0{,}6$) et vers 2 ($0{,}4$) ; de 2 : vers 1 ($0{,}3$) et boucle ($0{,}7$). ».`,
    r`**Étape 1 — Écrire la condition de somme.**
Depuis le sommet $1$, les arcs sortants sont les arcs vers $2$, $3$, $4$ et la boucle sur $1$. La somme de leurs probabilités doit valoir $1$ :
$$0{,}22 + 0{,}31 + 0{,}19 + p = 1.$$

**Étape 2 — Calculer $p$.**
On additionne les probabilités connues :
$$0{,}22 + 0{,}31 + 0{,}19 = 0{,}72,$$
puis on soustrait de $1$ :
$$p = 1 - 0{,}72 = 0{,}28.$$

**Étape 3 — Vérifier.**
$0{,}72 + 0{,}28 = 1$ et $0{,}28 \in [0\,;\,1]$. La valeur trouvée est cohérente avec la définition.

> **Conclusion.** La probabilité de la boucle vaut $\boxed{0{,}28}$.`,
    r`**Étape 1 — Interpréter un arc de probabilité nulle.**
Dans la définition d'un graphe probabiliste, à chaque arc est associée une probabilité $a_{ij} \in [0\,;\,1]$. Quand $a_{ij} = 0$, l'arc correspondant ne peut jamais être emprunté.

**Étape 2 — Appliquer la convention de dessin.**
Le cours précise que les arcs de probabilité nulle ne sont pas dessinés : seuls les arcs de probabilité strictement positive apparaissent sur le graphique. Écrire un tel arc avec le poids $0$, en pointillés ou avec une boucle de remplacement, ne fait pas partie de la convention.

**Étape 3 — Éliminer les autres propositions.**
A, C et D ajoutent des éléments qui ne figurent jamais dans un graphe probabiliste. Seule la proposition B traduit la convention.

> **Conclusion.** La bonne réponse est la proposition B : « On ne le dessine pas. ».`,
    r`**Étape 1 — Décomposer la somme par sommet.**
Un graphe probabiliste à $4$ sommets possède quatre lignes de probabilités, une par sommet. Pour chaque sommet $i$, la somme des probabilités des arcs sortant de $i$ vaut $1$ :
$$\sum_{j=1}^{4} a_{ij} = 1.$$

**Étape 2 — Additionner sur les quatre sommets.**
La somme de toutes les probabilités des arcs du graphe est la somme, pour $i$ allant de $1$ à $4$, des sommes précédentes. Chaque arc est compté exactement une fois, comme arc sortant de son origine :
$$\sum_{i=1}^{4} \sum_{j=1}^{4} a_{ij} = \sum_{i=1}^{4} 1 = 4.$$

**Étape 3 — Vérifier sur un exemple.**
Si chaque sommet n'a qu'une boucle de probabilité $1$, il y a $4$ arcs de probabilité $1$ et la somme vaut bien $4$. Le résultat ne dépend pas du graphe.

> **Conclusion.** La somme des probabilités de tous les arcs vaut $\boxed{4}$.`,
    r`**Étape 1 — Compter les arcs sortants d'un sommet.**
Depuis un sommet donné, il n'y a pas de boucle, donc les arcs sortants vont vers les $r-1$ autres sommets. Comme tous les arcs sortants ont la même probabilité $p$, la somme des probabilités sortant de ce sommet vaut $(r-1)p$.

**Étape 2 — Utiliser la condition de somme.**
Dans un graphe probabiliste, la somme des probabilités des arcs sortant de chaque sommet vaut $1$. On obtient donc :
$$(r-1)p = 1.$$

**Étape 3 — Isoler $p$.**
Comme $r \ge 2$, on a $r-1 \ne 0$ et on peut diviser :
$$p = \frac{1}{r-1}.$$
Cette valeur est bien dans $[0\,;\,1]$ pour tout $r \ge 2$.

> **Conclusion.** La probabilité commune vaut $\boxed{1/(r-1)}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La définition impose que la somme des probabilités des arcs sortant de chaque sommet vaille $1$. Rien n'est imposé sur les arcs entrants : par exemple, dans un graphe à deux sommets dont le sommet $1$ n'a qu'une boucle de probabilité $1$, le sommet $2$ reçoit un flux total nul. A est fausse.

**Étape 2 — Vérifier les propositions B et C.**
B est vraie : la définition autorise explicitement qu'un sommet porte une boucle de probabilité non nulle. C est vraie : c'est la convention de dessin des graphes probabilistes, les arcs de probabilité nulle ne sont pas tracés.

**Étape 3 — Vérifier la proposition D.**
D est fausse : un graphe probabiliste peut très bien être formé de deux boucles de probabilité $1$ sans aucun arc entre les deux sommets. La définition n'impose l'existence d'aucun arc entre sommets distincts.

**Étape 4 — Conclure.**
Seules B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Un sommet peut porter une boucle de probabilité non nulle. » et la proposition C : « Les arcs de probabilité nulle ne sont pas dessinés. ».`,
    r`**Étape 1 — Écrire la condition de somme depuis le sommet $2$.**
Les arcs sortant du sommet $2$ vont vers $1$, vers $3$ et vers $4$ (il n'y a ni boucle ni autre arc). La somme de leurs probabilités vaut $1$ :
$$0{,}25 + 2x + x = 1.$$

**Étape 2 — Regrouper et résoudre.**
On regroupe les termes en $x$ :
$$0{,}25 + 3x = 1, \qquad 3x = 0{,}75, \qquad x = \frac{0{,}75}{3} = 0{,}25.$$

**Étape 3 — Vérifier.**
Alors $2x = 0{,}5$ et $x = 0{,}25$. La somme vaut $0{,}25 + 0{,}5 + 0{,}25 = 1$, et toutes les probabilités sont dans $[0\,;\,1]$. La valeur est donc valide.

> **Conclusion.** On a $\boxed{0{,}25}$ pour valeur de $x$.`,
    r`**Étape 1 — Rappeler le critère à tester.**
Un graphe est probabiliste lorsque, pour chaque sommet, la somme des probabilités des arcs sortants vaut $1$. Un seul sommet dont la somme diffère de $1$ suffit à disqualifier le graphe.

**Étape 2 — Tester les graphes A, B et D.**
A : sommet $1$ : $0{,}4 + 0{,}6 = 1$ ; sommet $2$ : $0{,}5 + 0{,}5 = 1$. A est probabiliste. B : sommet $1$ : $1$ ; sommet $2$ : $0{,}3 + 0{,}7 = 1$. B est probabiliste. D : sommet $1$ : $0{,}3 + 0{,}7 = 1$ ; sommet $2$ : $1$ ; sommet $3$ : $0{,}4 + 0{,}6 = 1$. D est probabiliste.

**Étape 3 — Tester le graphe C.**
Dans le graphe C, depuis le sommet $3$, les arcs sortants ont pour probabilités $0{,}2$ et $0{,}7$. Leur somme vaut $0{,}2 + 0{,}7 = 0{,}9 \ne 1$. Ce graphe n'est donc pas un graphe probabiliste.

**Étape 4 — Conclure.**
Le seul graphe non probabiliste est le graphe C.

> **Conclusion.** La bonne réponse est la proposition C : « 3 sommets ; de 1 : vers 2 $0{,}5$ et vers 3 $0{,}5$ ; de 2 : boucle $1$ ; de 3 : vers 1 $0{,}2$ et vers 2 $0{,}7$. ».`,
    r`**Étape 1 — Compléter la somme des arcs sortants d'un sommet.**
Fixons un sommet quelconque. Les arcs sortants sont la boucle de probabilité $0{,}25$, deux arcs de probabilité $0{,}375$ chacun, et un dernier arc de probabilité $q$. La somme doit valoir $1$ :
$$0{,}25 + 0{,}375 + 0{,}375 + q = 1.$$

**Étape 2 — Calculer la probabilité du dernier arc.**
On a $0{,}25 + 0{,}375 + 0{,}375 = 1$, donc $q = 0$. Le dernier arc, de probabilité nulle, n'est pas dessiné. Chaque sommet est donc l'origine de $3$ arcs dessinés : sa boucle et deux arcs vers d'autres sommets.

**Étape 3 — Compter tous les arcs dessinés.**
Il y a $4$ sommets et chacun est l'origine de $3$ arcs dessinés. Chaque arc est compté une fois, comme arc sortant de son origine, donc le graphe comporte $4 \times 3 = 12$ arcs dessinés.

**Étape 4 — Vérifier.**
La somme des probabilités de tous les arcs, y compris l'arc de probabilité nulle non dessiné, vaut bien $4 \times 1 = 4$. Le décompte est cohérent.

> **Conclusion.** Le graphe comporte $\boxed{12}$ arcs dessinés.`,
    r`**Étape 1 — Vérifier la proposition A.**
Une boucle sur le sommet $i$ est l'arc $i \to i$. Par définition, sa probabilité est donc $a_{ii}$, le coefficient situé sur la diagonale de la matrice de transition. A est vraie.

**Étape 2 — Vérifier la proposition B.**
Rien n'interdit qu'une boucle ait une probabilité strictement positive : par exemple un graphe à un seul sommet n'a qu'une boucle de probabilité $1$. B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
La boucle sur $i$ est un arc sortant de $i$ : sa probabilité $a_{ii}$ intervient donc dans la somme des arcs sortant de $i$, qui vaut $1$. C est vraie. En revanche, la définition autorise explicitement les boucles, donc D est fausse.

**Étape 4 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une boucle sur le sommet $i$ a pour probabilité $a_{ii}$. » et la proposition C : « La probabilité d'une boucle compte dans la somme des probabilités des arcs sortant de son sommet. ».`,
    r`**Étape 1 — Recenser les trajets de longueur $2$ de $1$ vers $3$.**
Pour arriver en $3$ en exactement deux étapes en partant de $1$, il faut choisir un sommet intermédiaire $k$ après la première étape, puis aller de $k$ vers $3$. Les trajets possibles sont $1 \to 1 \to 3$, $1 \to 2 \to 3$ et $1 \to 3 \to 3$.

**Étape 2 — Calculer la probabilité de chaque trajet.**
$1 \to 1 \to 3$ est impossible car il n'y a pas de boucle sur $1$. $1 \to 2 \to 3$ est impossible car il n'y a pas d'arc de $2$ vers $3$. Le seul trajet possible est $1 \to 3 \to 3$, de probabilité
$$0{,}7 \times 0{,}1 = 0{,}07.$$

**Étape 3 — Éliminer les distracteurs.**
La valeur $0{,}1$ est la boucle de $3$ seule, sans la première étape. La valeur $0{,}49 = 0{,}7^2$ oublierait la boucle de $3$. La valeur $0{,}63 = 0{,}7 \times 0{,}9$ emprunte l'arc $3 \to 2$ au lieu de la boucle. La seule réponse correcte est $0{,}07$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}07$ ».`,
    r`**Étape 1 — Traduire les informations sur le sommet $2$.**
Notons $z$ la probabilité de rester en $2$, c'est-à-dire la boucle sur $2$. La probabilité de passer de $2$ à $1$ est le double, donc elle vaut $2z$. Comme le sommet $2$ n'a que ces deux arcs sortants, la condition de somme donne :
$$2z + z = 1.$$

**Étape 2 — Résoudre l'équation.**
On obtient $3z = 1$, donc
$$z = \frac{1}{3}.$$
La probabilité de passer de $2$ à $1$ vaut alors $\frac{2}{3}$, et $\frac{2}{3} + \frac{1}{3} = 1$.

**Étape 3 — Vérifier la cohérence avec le sommet $1$.**
Depuis le sommet $1$, la boucle vaut le triple de l'arc vers $2$. En notant $x$ la probabilité de $1 \to 2$, on a $3x + x = 1$, donc $x = \frac{1}{4}$ et la boucle sur $1$ vaut $\frac{3}{4}$. Les deux lignes somment bien à $1$.

> **Conclusion.** La probabilité de rester en $2$ vaut $\boxed{\dfrac{1}{3}}$.`,
    r`**Étape 1 — Écrire la condition de somme depuis un sommet.**
Fixons un sommet quelconque du graphe. Ses arcs sortants sont sa boucle de probabilité $0{,}1$ et les trois arcs vers les autres sommets, chacun de probabilité $p$. La somme de ces quatre probabilités vaut $1$ :
$$0{,}1 + 3p = 1.$$

**Étape 2 — Résoudre l'équation.**
On soustrait $0{,}1$ des deux côtés :
$$3p = 0{,}9,$$
puis on divise par $3$ :
$$p = 0{,}3.$$

**Étape 3 — Vérifier.**
On a $0{,}1 + 3 \times 0{,}3 = 0{,}1 + 0{,}9 = 1$. De plus $0{,}3 \in [0\,;\,1]$, donc la valeur est valide et le même calcul vaut pour chacun des quatre sommets par symétrie.

> **Conclusion.** On obtient $\boxed{0{,}3}$ pour la probabilité $p$.`,
    r`**Étape 1 — Exploiter la définition d'un graphe probabiliste.**
Notons $r=6$ le nombre de sommets. Pour chaque sommet $i$, la somme des probabilités des arcs sortant de $i$ vaut $1$. La somme des probabilités de tous les arcs du graphe s'obtient en additionnant ces six sommes.

**Étape 2 — Calculer la somme demandée.**
Chaque arc est compté exactement une fois, comme arc sortant de son sommet d'origine. Ainsi la somme totale vaut
$$\sum_{i=1}^{6} 1 = 6.$$
Le fait qu'il y ait exactement $3$ arcs par sommet ne change pas ce total : chaque arc a alors pour probabilité $\frac{1}{3}$ et il y a $18$ arcs, d'où $18 \times \frac{1}{3} = 6$.

**Étape 3 — Éliminer les distracteurs.**
La valeur $2$ ou la valeur $3$ pourrait venir d'une lecture erronée du nombre d'arcs par sommet. La valeur $18$ est le nombre total d'arcs, pas la somme de leurs probabilités. La seule réponse correcte est $6$.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Analyser la contrainte.**
Si aucun arc ne relie les deux sommets, alors seules les boucles sur chaque sommet peuvent exister. Notons $a_{11}$ la probabilité de la boucle sur $1$ et $a_{22}$ celle de la boucle sur $2$. Chaque sommet n'ayant que cette boucle comme arc sortant, la condition de somme impose :
$$a_{11} = 1 \qquad\text{et}\qquad a_{22} = 1.$$

**Étape 2 — Vérifier que le graphe obtenu est probabiliste.**
Les probabilités $a_{11}=1$ et $a_{22}=1$ sont dans $[0\,;\,1]$, et pour chaque sommet la somme des arcs sortants vaut $1$. Le graphe formé uniquement des deux boucles de probabilité $1$ est donc bien un graphe probabiliste. Les arcs entre les deux sommets ont une probabilité nulle et ne sont pas dessinés.

**Étape 3 — Répondre.**
Un tel graphe existe.

> **Conclusion.** La réponse est « oui » : le graphe formé de deux boucles de probabilité $1$ convient.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie : c'est la seconde condition de la définition d'un graphe probabiliste, $\sum_{j} a_{ij} = 1$ pour chaque sommet $i$. B est vraie également : en additionnant cette égalité sur les $r$ sommets, on obtient la somme de toutes les probabilités des arcs du graphe, égale à $r$.

**Étape 2 — Vérifier la proposition C.**
C est fausse. Un graphe probabiliste peut se réduire à des boucles : par exemple, avec deux sommets portant chacun une boucle de probabilité $1$, aucun arc ne relie les deux sommets et le graphe reste probabiliste. La définition n'exige pas que le graphe soit complet.

**Étape 3 — Vérifier la proposition D.**
D est vraie. Une boucle est un arc comme un autre, sa probabilité appartient à $[0\,;\,1]$ et rien ne l'empêche de prendre une valeur intermédiaire, par exemple $0{,}4$ dans un graphe à deux sommets dont les autres arcs se partagent $0{,}6$.

**Étape 4 — Conclure.**
Les propositions A, B et D sont vraies ; la proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans un graphe probabiliste, la somme des probabilités des arcs sortant de chaque sommet vaut $1$. », la proposition B : « La somme des probabilités de tous les arcs d'un graphe probabiliste à $r$ sommets vaut $r$. » et la proposition D : « Une boucle peut avoir une probabilité strictement comprise entre $0$ et $1$. ».`,
  ],
  "exp-graphes-markov-p4-s1": [
    r`**Étape 1 — Relire la définition de la matrice de transition.**
La matrice de transition $A = (a_{ij})$ d'un graphe probabiliste à $r$ sommets est la matrice carrée d'ordre $r$ telle que $a_{ij}$ est la probabilité de l'arc allant du sommet $i$ vers le sommet $j$. Si l'arc n'existe pas, $a_{ij} = 0$.

**Étape 2 — Éliminer les autres propositions.**
La proposition A inverse les rôles de $i$ et $j$ : $a_{ij}$ concerne le départ $i$ et l'arrivée $j$. La proposition C confond probabilité et nombre d'arcs. La proposition D décrit le cas particulier $i = j$, c'est-à-dire la boucle, et non un coefficient quelconque.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « la probabilité de l'arc $i \to j$ ».`,
    r`**Étape 1 — Localiser le coefficient dans la matrice.**
La probabilité de passer de l'état $i$ à l'état $j$ en une étape est le coefficient $a_{ij}$, situé ligne $i$ et colonne $j$. Ici on cherche la probabilité de $2$ vers $1$, c'est-à-dire $a_{21}$.

**Étape 2 — Lire la valeur dans la matrice.**
Dans $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, la ligne $2$ est $(0{,}2\ ;\ 0{,}8)$. Le premier coefficient de cette ligne est $a_{21} = 0{,}2$.

**Étape 3 — Vérifier.**
La ligne $2$ somme à $0{,}2 + 0{,}8 = 1$, ce qui est cohérent pour une matrice de transition. La probabilité cherchée est bien $0{,}2$.

> **Conclusion.** La probabilité de passer de l'état $2$ à l'état $1$ vaut $\boxed{0{,}2}$.`,
    r`**Étape 1 — Rappeler le critère à vérifier.**
Une matrice carrée est une matrice de transition si tous ses coefficients sont positifs ou nuls et si la somme de chaque ligne vaut $1$. Ce sont les lignes, et non les colonnes, qui doivent sommer à $1$.

**Étape 2 — Tester chaque matrice.**
A : la ligne $2$ donne $0{,}3 + 0{,}6 = 0{,}9 \ne 1$, donc A est exclue. B : la ligne $1$ donne $0{,}8 + 0{,}3 = 1{,}1 \ne 1$, donc B est exclue. C : ligne $1$ : $0{,}5 + 0{,}5 = 1$ ; ligne $2$ : $0{,}2 + 0{,}8 = 1$ ; les coefficients sont positifs. C convient. D : la ligne $2$ donne $0{,}7 + 0{,}4 = 1{,}1 \ne 1$, donc D est exclue.

**Étape 3 — Conclure.**
Seule la matrice C vérifie les deux conditions.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser la condition de somme de la troisième ligne.**
Dans une matrice de transition, la somme des coefficients de chaque ligne vaut $1$. Pour la troisième ligne de $A$ :
$$0{,}4 + x + 0{,}3 = 1.$$

**Étape 2 — Isoler $x$.**
On additionne les termes connus : $0{,}4 + 0{,}3 = 0{,}7$. Donc
$$x = 1 - 0{,}7 = 0{,}3.$$

**Étape 3 — Vérifier les autres lignes.**
Ligne $1$ : $0{,}2 + 0{,}5 + 0{,}3 = 1$. Ligne $2$ : $0{,}1 + 0{,}6 + 0{,}3 = 1$. Ligne $3$ : $0{,}4 + 0{,}3 + 0{,}3 = 1$. Toutes les conditions sont remplies et $x \in [0\,;\,1]$.

> **Conclusion.** La valeur manquante est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Rappeler la définition d'une matrice stochastique.**
Une matrice carrée est stochastique si tous ses coefficients sont positifs ou nuls et si la somme des coefficients de chacune de ses lignes vaut $1$.

**Étape 2 — Vérifier chaque matrice.**
A : $0{,}6 + 0{,}4 = 1$ et $0{,}2 + 0{,}8 = 1$, coefficients positifs : A est stochastique. B : $0{,}5 + 0{,}4 = 0{,}9 \ne 1$, donc B n'est pas stochastique. C : $1 + 0 = 1$ et $0{,}3 + 0{,}7 = 1$, coefficients positifs : C est stochastique. D : $0{,}2 + 0{,}9 = 1{,}1 \ne 1$, donc D n'est pas stochastique.

**Étape 3 — Conclure.**
Seules les matrices A et C sont stochastiques.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ » et la proposition C : « $\begin{pmatrix} 1 & 0 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ ».`,
    r`**Étape 1 — Identifier la ligne et la colonne du coefficient $a_{23}$.**
Le coefficient $a_{23}$ se trouve à la ligne $2$ et à la colonne $3$ de la matrice de transition. Il représente la probabilité de l'arc allant du sommet $2$ vers le sommet $3$.

**Étape 2 — Lire le graphe.**
L'énoncé indique que, depuis le sommet $2$, les arcs sortants sont : vers $1$ avec la probabilité $0{,}1$, la boucle sur $2$ avec la probabilité $0{,}4$, et vers $3$ avec la probabilité $0{,}5$. Donc $a_{23}$ est la probabilité de l'arc $2 \to 3$.

**Étape 3 — Vérifier la ligne $2$.**
La ligne $2$ de $A$ est $(0{,}1\ ;\ 0{,}4\ ;\ 0{,}5)$ et sa somme vaut $0{,}1 + 0{,}4 + 0{,}5 = 1$. Le coefficient $a_{23}$ vaut bien $0{,}5$.

> **Conclusion.** On a $\boxed{0{,}5}$ pour valeur de $a_{23}$.`,
    r`**Étape 1 — Se rappeler la condition de somme.**
Dans la matrice de transition d'un graphe probabiliste, pour chaque sommet $i$, la somme des probabilités des arcs sortant de $i$ vaut $1$. Or ces probabilités sont exactement les coefficients de la ligne $i$ de la matrice.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est fausse : les colonnes ne somment pas nécessairement à $1$, comme le montre la matrice de l'exemple du cours dont les colonnes donnent $1{,}1$ et $0{,}9$. Les diagonales n'ont aucune raison de sommer à $1$. La proposition D est fausse : seule la somme de chaque ligne vaut $1$.

**Étape 3 — Conclure.**
Ce sont les lignes de la matrice de transition qui somment à $1$.

> **Conclusion.** La bonne réponse est la proposition B : « ligne ».`,
    r`**Étape 1 — Écrire la formule du coefficient demandé.**
Pour deux matrices $A$ et $B$, le coefficient $(i,j)$ de $AB$ est la somme des produits $a_{ik}b_{kj}$. Ici $B = A$, donc le coefficient $(1,2)$ de $A^2$ est le produit de la ligne $1$ de $A$ par la colonne $2$ de $A$.

**Étape 2 — Effectuer le calcul.**
La ligne $1$ de $A$ est $(0{,}6\ ;\ 0{,}4)$ et la colonne $2$ est $\begin{pmatrix} 0{,}4 \\ 0{,}8 \end{pmatrix}$. Ainsi
$$(A^2)_{1,2} = 0{,}6 \times 0{,}4 + 0{,}4 \times 0{,}8 = 0{,}24 + 0{,}32 = 0{,}56.$$

**Étape 3 — Vérifier par la somme de la ligne $1$ de $A^2$.**
Le coefficient $(1,1)$ vaut $0{,}6^2 + 0{,}4 \times 0{,}2 = 0{,}36 + 0{,}08 = 0{,}44$. La somme $0{,}44 + 0{,}56 = 1$ : la ligne $1$ de $A^2$ est bien une distribution.

> **Conclusion.** Le coefficient $(1,2)$ de $A^2$ vaut $\boxed{0{,}56}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une matrice carrée à coefficients réels est dite stochastique (ou matrice de Markov) lorsque tous ses coefficients sont positifs ou nuls et que la somme de chaque ligne vaut $1$. C'est exactement la propriété des matrices de transition des graphes probabilistes.

**Étape 2 — Retenir le lien avec les graphes probabilistes.**
Tout graphe probabiliste à $r$ sommets a pour matrice de transition une matrice stochastique d'ordre $r$, et réciproquement toute matrice stochastique définit un graphe probabiliste dont les arcs de poids non nul sont dessinés.

**Étape 3 — Répondre.**
L'adjectif attendu est « stochastique ».

> **Conclusion.** La réponse est « stochastique » : une matrice à coefficients positifs ou nuls dont chaque ligne somme à $1$ est dite stochastique.`,
    r`**Étape 1 — Écrire $A$ et repérer le coefficient demandé.**
On a $A = \begin{pmatrix} 1-x & x \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Le coefficient $(2,1)$ de $A^2$ est le produit de la ligne $2$ de $A$ par la colonne $1$ de $A$.

**Étape 2 — Calculer le coefficient.**
La ligne $2$ est $(0{,}4\ ;\ 0{,}6)$ et la colonne $1$ est $\begin{pmatrix} 1-x \\ 0{,}4 \end{pmatrix}$. Donc
$$(A^2)_{2,1} = 0{,}4(1-x) + 0{,}6 \times 0{,}4 = 0{,}4 - 0{,}4x + 0{,}24 = 0{,}64 - 0{,}4x.$$

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 0$, $A = \begin{pmatrix} 1 & 0 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ et $(A^2)_{2,1} = 0{,}4 \times 1 + 0{,}6 \times 0{,}4 = 0{,}64$, ce qui correspond à la formule. Pour $x = 1$, on obtient $0{,}24$, ce qui correspond aussi à $0{,}64 - 0{,}4$.

> **Conclusion.** Le coefficient $(2,1)$ de $A^2$ est $\boxed{0.64-0.4x}$.`,
    r`**Étape 1 — Identifier les coefficients utiles.**
Le coefficient $(1,3)$ de $A^2$ est la somme des produits de la ligne $1$ de $A$ par la colonne $3$ de $A$. La ligne $1$ est $(0{,}5\ ;\ 0{,}3\ ;\ 0{,}2)$ et la colonne $3$ est $\begin{pmatrix} 0{,}2 \\ 0{,}3 \\ 0{,}6 \end{pmatrix}$.

**Étape 2 — Calculer.**
$$(A^2)_{1,3} = 0{,}5 \times 0{,}2 + 0{,}3 \times 0{,}3 + 0{,}2 \times 0{,}6 = 0{,}1 + 0{,}09 + 0{,}12 = 0{,}31.$$

**Étape 3 — Vérifier la ligne $1$ de $A^2$.**
Le coefficient $(1,1)$ vaut $0{,}5^2 + 0{,}3 \times 0{,}1 + 0{,}2 \times 0{,}2 = 0{,}25 + 0{,}03 + 0{,}04 = 0{,}32$. Le coefficient $(1,2)$ vaut $0{,}5 \times 0{,}3 + 0{,}3 \times 0{,}6 + 0{,}2 \times 0{,}2 = 0{,}15 + 0{,}18 + 0{,}04 = 0{,}37$. On vérifie $0{,}32 + 0{,}37 + 0{,}31 = 1$.

> **Conclusion.** Le coefficient $(1,3)$ de $A^2$ vaut $\boxed{0{,}31}$.`,
    r`**Étape 1 — Rappeler les deux conditions d'une matrice stochastique.**
Une matrice stochastique doit avoir tous ses coefficients positifs ou nuls et la somme de chaque ligne égale à $1$.

**Étape 2 — Vérifier les matrices A, B et C.**
A : $0{,}5 + 0{,}5 = 1$ et $0{,}4 + 0{,}6 = 1$, coefficients positifs : A est stochastique. B : $1 + 0 = 1$ et $0 + 1 = 1$, coefficients positifs : B est stochastique. C : $0{,}2 + 0{,}8 = 1$ et $0{,}1 + 0{,}9 = 1$, coefficients positifs : C est stochastique.

**Étape 3 — Examiner la matrice D.**
Dans D, les lignes somment bien à $1$ : $1{,}2 + (-0{,}2) = 1$ et $0{,}5 + 0{,}5 = 1$. Mais le coefficient $-0{,}2$ est strictement négatif : ce n'est pas une probabilité possible. La condition de positivité n'est pas respectée.

**Étape 4 — Conclure.**
Seule la matrice D n'est pas stochastique.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 1{,}2 & -0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser la structure de la multiplication.**
Notons $A^2 = (c_{ij})$. Pour chaque ligne $i$,
$$\sum_{j=1}^{3} c_{ij} = \sum_{j=1}^{3} \sum_{k=1}^{3} a_{ik}a_{kj} = \sum_{k=1}^{3} a_{ik} \sum_{j=1}^{3} a_{kj}.$$

**Étape 2 — Exploiter le fait que $A$ est une matrice de transition.**
Pour chaque indice $k$, la ligne $k$ de $A$ somme à $1$ : $\sum_{j=1}^{3} a_{kj} = 1$. Donc
$$\sum_{j=1}^{3} c_{ij} = \sum_{k=1}^{3} a_{ik} \times 1 = 1.$$
Chaque ligne de $A^2$ somme donc à $1$.

**Étape 3 — Additionner les trois lignes.**
La somme de tous les coefficients de $A^2$ vaut donc $1 + 1 + 1 = 3$, sans qu'il soit nécessaire de calculer les neuf coefficients.

> **Conclusion.** La somme de tous les coefficients de $A^2$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Par définition, les coefficients d'une matrice de transition sont des probabilités : ils appartiennent tous à $[0\,;\,1]$, donc sont positifs ou nuls. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B est fausse : la définition impose que ce soient les lignes qui somment à $1$, pas les colonnes. Par exemple, la matrice $\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ a des colonnes de sommes $1{,}1$ et $0{,}9$. C est vraie : c'est la seconde condition de la définition.

**Étape 3 — Vérifier la proposition D.**
D est fausse : rien n'oblige une matrice de transition à être symétrique. La matrice $\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ est stochastique mais ses coefficients $a_{12}$ et $a_{21}$ sont différents.

**Étape 4 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tous les coefficients de $A$ sont positifs ou nuls. » et la proposition C : « La somme des coefficients de chaque ligne de $A$ vaut $1$. ».`,
    r`**Étape 1 — Vérifier que $A$ est stochastique.**
Chaque ligne de $A$ contient un seul $1$ et deux $0$ : la somme de chaque ligne vaut donc $1$, et les coefficients sont positifs ou nuls. La matrice $A$ est bien stochastique. La proposition B est fausse, car une diagonale nulle n'empêche pas la matrice d'être stochastique.

**Étape 2 — Lire le graphe associé à $A$.**
Le coefficient $a_{13} = 1$ signifie qu'il y a un arc certain de $1$ vers $3$. Le coefficient $a_{21} = 1$ donne un arc certain de $2$ vers $1$. Le coefficient $a_{32} = 1$ donne un arc certain de $3$ vers $2$. Tous les autres coefficients sont nuls, donc il n'y a pas d'autre arc.

**Étape 3 — Identifier le cycle.**
On enchaîne $1 \to 3$, puis $3 \to 2$, puis $2 \to 1$ : le graphe est le cycle $1 \to 3 \to 2 \to 1$. La proposition C décrit le cycle inverse et la proposition D est fausse puisque la somme de chaque ligne vaut $1$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ est stochastique et son graphe associé est le cycle $1 \to 3 \to 2 \to 1$. ».`,
    r`**Étape 1 — Calculer $A^2$.**
On a $A^2 = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$. Coefficients :
$$(A^2)_{1,1} = 0{,}36 + 0{,}08 = 0{,}44, \quad (A^2)_{1,2} = 0{,}24 + 0{,}32 = 0{,}56,$$
$$(A^2)_{2,1} = 0{,}12 + 0{,}16 = 0{,}28, \quad (A^2)_{2,2} = 0{,}08 + 0{,}64 = 0{,}72.$$

**Étape 2 — Calculer le coefficient $(2,2)$ de $A^3 = A^2 A$.**
C'est le produit de la ligne $2$ de $A^2$, soit $(0{,}28\ ;\ 0{,}72)$, par la colonne $2$ de $A$, soit $\begin{pmatrix} 0{,}4 \\ 0{,}8 \end{pmatrix}$ :
$$(A^3)_{2,2} = 0{,}28 \times 0{,}4 + 0{,}72 \times 0{,}8 = 0{,}112 + 0{,}576 = 0{,}688.$$

**Étape 3 — Vérifier.**
Le coefficient $(2,1)$ de $A^3$ vaut $0{,}28 \times 0{,}6 + 0{,}72 \times 0{,}2 = 0{,}168 + 0{,}144 = 0{,}312$. On a bien $0{,}312 + 0{,}688 = 1$ pour la ligne $2$ de $A^3$.

> **Conclusion.** Le coefficient $(2,2)$ de $A^3$ vaut $\boxed{0{,}688}$.`,
    r`**Étape 1 — Calculer le coefficient $(1,2)$ de $A^2$.**
La ligne $1$ de $A$ est $(0{,}8\ ;\ 0{,}2)$ et la colonne $2$ de $A$ est $\begin{pmatrix} 0{,}2 \\ 0{,}5 \end{pmatrix}$. Donc
$$(A^2)_{1,2} = 0{,}8 \times 0{,}2 + 0{,}2 \times 0{,}5 = 0{,}16 + 0{,}10 = 0{,}26.$$

**Étape 2 — Ajouter le coefficient correspondant de $A$.**
Le coefficient $(1,2)$ de $A$ est $0{,}2$. Ainsi, celui de $A^2 + A$ vaut
$$0{,}26 + 0{,}2 = 0{,}46.$$

**Étape 3 — Vérifier.**
Le coefficient $(1,1)$ de $A^2$ vaut $0{,}8^2 + 0{,}2 \times 0{,}5 = 0{,}64 + 0{,}10 = 0{,}74$. La ligne $1$ de $A^2$ est donc $(0{,}74\ ;\ 0{,}26)$, de somme $1$. En ajoutant $A$, la ligne $1$ de $A^2 + A$ est $(1{,}54\ ;\ 0{,}46)$, de somme $2$, ce qui est cohérent.

> **Conclusion.** Le coefficient $(1,2)$ de $A^2 + A$ vaut $\boxed{0{,}46}$.`,
    r`**Étape 1 — Tester la proposition A.**
La matrice $A - I_r$ a pour somme de ligne $\sum_j a_{ij} - 1 = 1 - 1 = 0$. Ce n'est pas $1$, donc $A - I_r$ n'est pas stochastique en général.

**Étape 2 — Tester les propositions B et D.**
La matrice $2A$ a des lignes de somme $2 \times 1 = 2$ : elle n'est pas stochastique. La transposée $A^T$ a pour lignes les colonnes de $A$, qui ne somment pas nécessairement à $1$. Par exemple, pour $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, la première ligne de $A^T$ est $(0{,}8\ ;\ 0{,}3)$ de somme $1{,}1$. D est donc fausse.

**Étape 3 — Justifier la proposition C.**
Le coefficient $(i,j)$ de $A^2$ vaut $\sum_k a_{ik}a_{kj}$. En sommant sur $j$ :
$$\sum_j (A^2)_{ij} = \sum_k a_{ik} \sum_j a_{kj} = \sum_k a_{ik} \times 1 = 1.$$
Les coefficients de $A^2$ sont positifs ou nuls et ses lignes somment à $1$ : $A^2$ est toujours stochastique.

> **Conclusion.** La bonne réponse est la proposition C : « $A^2$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Les coefficients de $A$ sont positifs ou nuls et, dans une ligne, ils somment à $1$. Chaque coefficient est donc inférieur ou égal à la somme de sa ligne, c'est-à-dire à $1$. Ainsi tous les coefficients appartiennent à $[0\,;\,1]$. A est vraie.

**Étape 2 — Vérifier la proposition B.**
La somme de tous les coefficients de $A$ s'obtient en additionnant les sommes de ses deux lignes :
$$\sum_{i=1}^{2}\sum_{j=1}^{2} a_{ij} = 1 + 1 = 2.$$
B est vraie.

**Étape 3 — Vérifier les propositions C et D.**
C est fausse : avec $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, les colonnes somment à $0{,}8$ et $1{,}2$. D est fausse : la matrice $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ est stochastique mais ses deux lignes sont égales, donc son déterminant est nul et elle n'est pas inversible.

**Étape 4 — Conclure.**
Seules A et B sont toujours vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tous les coefficients de $A$ appartiennent à l'intervalle $[0\,;\,1]$. » et la proposition B : « La somme de tous les coefficients de $A$ vaut $2$. ».`,
    r`**Étape 1 — Calculer le coefficient $(1,1)$ de $A^2$.**
La ligne $1$ de $A$ est $(0{,}3\ ;\ 0{,}7)$ et la colonne $1$ de $A$ est $\begin{pmatrix} 0{,}3 \\ 0{,}6 \end{pmatrix}$. Donc
$$(A^2)_{1,1} = 0{,}3 \times 0{,}3 + 0{,}7 \times 0{,}6 = 0{,}09 + 0{,}42 = 0{,}51.$$

**Étape 2 — Calculer le coefficient $(1,1)$ de $B = 2A - A^2$.**
On a $2a_{11} = 2 \times 0{,}3 = 0{,}6$. Ainsi
$$b_{11} = 2a_{11} - (A^2)_{1,1} = 0{,}6 - 0{,}51 = 0{,}09.$$

**Étape 3 — Vérifier.**
Le coefficient $(1,2)$ de $A^2$ vaut $0{,}3 \times 0{,}7 + 0{,}7 \times 0{,}4 = 0{,}21 + 0{,}28 = 0{,}49$. La ligne $1$ de $B$ est donc $(0{,}6 - 0{,}51\ ;\ 0{,}4 - 0{,}49) = (0{,}09\ ;\ -0{,}09)$, ce qui est cohérent avec le calcul de $B$. Le coefficient demandé est bien $0{,}09$.

> **Conclusion.** Le coefficient $(1,1)$ de $B$ vaut $\boxed{0{,}09}$.`,
  ],
  "exp-graphes-markov-p4-s2": [
    r`**Étape 1 — Relire l'interprétation probabiliste.**
Si $X_n$ désigne l'état occupé à l'étape $n$, alors le coefficient $a_{ij}$ de la matrice de transition est la probabilité de passer de l'état $i$ à l'état $j$ en une étape :
$$a_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i).$$

**Étape 2 — Éliminer les autres propositions.**
A inverse les rôles de l'état présent et de l'état futur. C donne la probabilité conjointe et non la probabilité conditionnelle : il faudrait multiplier par $\mathbb{P}(X_n = i)$. D échange $i$ et $j$ : c'est $a_{ji}$, pas $a_{ij}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{P}(X_{n+1} = j \mid X_n = i)$ ».`,
    r`**Étape 1 — Identifier le coefficient cherché.**
Rester dans l'état $2$ en partant de l'état $2$ correspond à l'événement $X_{n+1} = 2$ sachant $X_n = 2$. La probabilité associée est le coefficient $a_{22}$, situé ligne $2$ et colonne $2$ de la matrice.

**Étape 2 — Lire dans la matrice.**
La deuxième ligne de $A$ est $(0{,}3\ ;\ 0{,}7)$. Le coefficient diagonal $a_{22}$ est le second coefficient de cette ligne, soit $0{,}7$.

**Étape 3 — Vérifier.**
La ligne $2$ somme à $0{,}3 + 0{,}7 = 1$. La probabilité de rester en $2$ vaut bien $0{,}7$, et celle de passer en $1$ vaut $0{,}3$.

> **Conclusion.** La probabilité de rester dans l'état $2$ vaut $\boxed{0{,}7}$.`,
    r`**Étape 1 — Rappeler la définition de l'homogénéité.**
Dans un graphe probabiliste, la loi de transition est la même à chaque étape : le coefficient $a_{ij}$ ne dépend ni de l'étape $n$ ni du passé de la chaîne. On dit alors que la chaîne est homogène.

**Étape 2 — Relier au vocabulaire du cours.**
La propriété de Markov donne $\mathbb{P}(X_{n+1} = j \mid X_n = i) = a_{ij}$ pour tout $n$. L'homogénéité précise que ce nombre $a_{ij}$ ne change pas au cours du temps, ce qui permet d'utiliser une unique matrice de transition $A$.

**Étape 3 — Répondre.**
L'adjectif attendu est « homogène ».

> **Conclusion.** La réponse est « homogène » : la loi de transition ne dépend pas de l'étape $n$.`,
    r`**Étape 1 — Repérer la première colonne.**
La matrice $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ a pour première colonne les coefficients $a_{11} = 0{,}8$ et $a_{21} = 0{,}3$.

**Étape 2 — Calculer la somme.**
On additionne ces deux coefficients :
$$0{,}8 + 0{,}3 = 1{,}1.$$

**Étape 3 — Interpréter et éliminer les distracteurs.**
La somme vaut $1{,}1$, différente de $1$ : ce sont les lignes, et non les colonnes, qui somment à $1$. La valeur $1$ est la somme de chaque ligne, la valeur $0{,}9$ est la somme de la seconde colonne ($0{,}2 + 0{,}7$), et $0$ n'a aucun sens ici. La bonne réponse est donc la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1{,}1$ ».`,
    r`**Étape 1 — Lire la ligne $1$.**
La ligne $1$ de $A$ est $(0{,}8\ ;\ 0{,}2)$. Elle décrit le comportement depuis l'état $1$ : la probabilité de rester en $1$ est $a_{11} = 0{,}8$, celle de passer en $2$ est $a_{12} = 0{,}2$. L'affirmation A est vraie et l'affirmation D est fausse, car $a_{12} = 0{,}2$ et non $0{,}3$.

**Étape 2 — Lire la ligne $2$ et la seconde colonne.**
La ligne $2$ est $(0{,}3\ ;\ 0{,}7)$ : depuis l'état $2$, on passe en $1$ avec la probabilité $a_{21} = 0{,}3$. L'affirmation B est vraie. La deuxième colonne est formée de $a_{12} = 0{,}2$ et $a_{22} = 0{,}7$, de somme $0{,}9 \ne 1$ : l'affirmation C est fausse.

**Étape 3 — Conclure.**
Seules les affirmations A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Depuis l'état $1$, on reste en $1$ avec la probabilité $0{,}8$. » et la proposition B : « Depuis l'état $2$, on passe en $1$ avec la probabilité $0{,}3$. ».`,
    r`**Étape 1 — Identifier les trajets de retour en deux étapes.**
Le mobile part du sommet $1$. Pour revenir en $1$ en exactement deux étapes, il doit d'abord aller vers $2$ ou vers $3$, puis revenir en $1$. Les trajets possibles sont donc $1 \to 2 \to 1$ et $1 \to 3 \to 1$.

**Étape 2 — Calculer la probabilité de chaque trajet.**
Depuis chaque sommet, la probabilité d'aller vers un sommet donné autre que lui-même vaut $\frac{1}{2}$. Ainsi
$$\mathbb{P}(1 \to 2 \to 1) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}, \qquad \mathbb{P}(1 \to 3 \to 1) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}.$$

**Étape 3 — Additionner.**
Les deux trajets sont disjoints, donc la probabilité de retour vaut
$$\frac{1}{4} + \frac{1}{4} = \frac{1}{2} = 0{,}5.$$

> **Conclusion.** La probabilité de revenir au sommet $1$ après deux étapes vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Construire la matrice de transition.**
Depuis un sommet du triangle, le mobile ne reste pas sur place : il va vers chacun des deux autres sommets avec la probabilité $\frac{1}{2}$. La matrice est donc
$$A = \begin{pmatrix} 0 & \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & 0 & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} & 0 \end{pmatrix}.$$

**Étape 2 — Lire le coefficient $a_{11}$.**
Le coefficient $a_{11}$ est situé sur la diagonale : il donne la probabilité de rester au sommet $1$ en une étape. Ici il n'y a pas de boucle, donc $a_{11} = 0$.

**Étape 3 — Éliminer les distracteurs.**
La valeur $\frac{1}{2}$ est la probabilité d'aller vers un autre sommet, pas de rester. La valeur $\frac{1}{3}$ correspondrait à un tirage uniforme parmi trois sommets, et $1$ à une boucle certaine. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Traduire la probabilité demandée.**
$\mathbb{P}(X_2 = 2 \mid X_0 = 1)$ est la probabilité d'aller de l'état $1$ à l'état $2$ en deux étapes. C'est le coefficient $(1,2)$ de la matrice $A^2$.

**Étape 2 — Calculer ce coefficient.**
La ligne $1$ de $A$ est $(0{,}6\ ;\ 0{,}4)$ et la colonne $2$ de $A$ est $\begin{pmatrix} 0{,}4 \\ 0{,}8 \end{pmatrix}$. Donc
$$(A^2)_{1,2} = 0{,}6 \times 0{,}4 + 0{,}4 \times 0{,}8 = 0{,}24 + 0{,}32 = 0{,}56.$$

**Étape 3 — Vérifier.**
Le coefficient $(1,1)$ de $A^2$ vaut $0{,}6^2 + 0{,}4 \times 0{,}2 = 0{,}36 + 0{,}08 = 0{,}44$. On a bien $0{,}44 + 0{,}56 = 1$ pour la première ligne de $A^2$.

> **Conclusion.** On obtient $\mathbb{P}(X_2 = 2 \mid X_0 = 1) = \boxed{0{,}56}$.`,
    r`**Étape 1 — Vérifier l'affirmation A.**
Le coefficient $a_{11}$ est le premier coefficient de la ligne $1$ : $a_{11} = 0{,}5$. Depuis l'état $1$, rester en $1$ a donc pour probabilité $0{,}5$. A est vraie.

**Étape 2 — Vérifier les affirmations B et D.**
Dans la ligne $3$, le coefficient de la colonne $2$ est $a_{32} = 0{,}1$, et non $0{,}8$ (qui est $a_{33}$). B est fausse. Dans la ligne $2$, le coefficient diagonal est $a_{22} = 0{,}3$. D est vraie.

**Étape 3 — Vérifier l'affirmation C.**
La ligne $2$ est $(0{,}2\ ;\ 0{,}3\ ;\ 0{,}5)$, de somme $0{,}2 + 0{,}3 + 0{,}5 = 1$. C est vraie : c'est la condition de matrice de transition.

**Étape 4 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Depuis l'état $1$, la probabilité de rester en $1$ vaut $0{,}5$. », la proposition C : « La somme des coefficients de la ligne $2$ vaut $1$. » et la proposition D : « Depuis l'état $2$, la probabilité de rester en $2$ vaut $0{,}3$. ».`,
    r`**Étape 1 — Traduire les données en coefficients.**
Depuis l'état $1$, la probabilité de passer en $2$ est $a_{12} = 0{,}35$. Depuis l'état $2$, la probabilité de rester en $2$ est $a_{22} = 0{,}6$.

**Étape 2 — Utiliser la somme de la première ligne.**
La probabilité de rester en $1$ est $a_{11}$. La première ligne de $A$ doit sommer à $1$, donc
$$a_{11} + a_{12} = 1, \qquad a_{11} = 1 - 0{,}35 = 0{,}65.$$

**Étape 3 — Compléter et vérifier.**
La matrice est $A = \begin{pmatrix} 0{,}65 & 0{,}35 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ : la deuxième ligne vaut $1 - 0{,}6 = 0{,}4$ pour $a_{21}$, et $0{,}4 + 0{,}6 = 1$. Tout est cohérent, la probabilité de rester en $1$ est $0{,}65$.

> **Conclusion.** La probabilité de rester en $1$ vaut $\boxed{0{,}65}$.`,
    r`**Étape 1 — Traduire la question en coefficient de $A^2$.**
Partir de l'état $2$ et être encore en $2$ après deux étapes correspond à $\mathbb{P}(X_2 = 2 \mid X_0 = 2)$, soit le coefficient $(2,2)$ de $A^2$.

**Étape 2 — Calculer $(A^2)_{2,2}$.**
La ligne $2$ de $A$ est $(0{,}4\ ;\ 0{,}6)$ et la colonne $2$ de $A$ est $\begin{pmatrix} 0{,}1 \\ 0{,}6 \end{pmatrix}$. Ainsi
$$(A^2)_{2,2} = 0{,}4 \times 0{,}1 + 0{,}6 \times 0{,}6 = 0{,}04 + 0{,}36 = 0{,}40.$$

**Étape 3 — Éliminer les distracteurs.**
La valeur $0{,}6$ est la probabilité de rester en $2$ en une seule étape. La valeur $0{,}36 = 0{,}6^2$ oublie le trajet $2 \to 1 \to 2$. La valeur $0{,}1$ est $a_{12}$. La bonne réponse est $0{,}4$, c'est-à-dire la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}4$ ».`,
    r`**Étape 1 — Lister les trajets de retour.**
Pour revenir à son point de départ après deux étapes, le mobile peut rester sur place deux fois de suite, ou partir vers un autre sommet puis revenir. Depuis un sommet, il y a deux autres sommets, chacun atteint avec la probabilité $\frac{3}{8}$.

**Étape 2 — Calculer la probabilité de chaque type de trajet.**
Rester puis rester : $\frac{1}{4} \times \frac{1}{4} = \frac{1}{16}$. Aller vers un sommet donné puis revenir : $\frac{3}{8} \times \frac{3}{8} = \frac{9}{64}$. Il y a deux choix pour le sommet intermédiaire, donc la contribution est $2 \times \frac{9}{64} = \frac{9}{32}$.

**Étape 3 — Additionner.**
$$\frac{1}{16} + \frac{9}{32} = \frac{2}{32} + \frac{9}{32} = \frac{11}{32} = 0{,}34375.$$

> **Conclusion.** La probabilité de revenir au point de départ vaut $\boxed{\dfrac{11}{32}}$.`,
    r`**Étape 1 — Calculer le coefficient demandé.**
Le coefficient $(1,2)$ de $A^2$ est la somme des produits de la ligne $1$ de $A$ par la colonne $2$ de $A$ :
$$(A^2)_{1,2} = 0 \times \frac{1}{2} + \frac{1}{2} \times 0 + \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}.$$

**Étape 2 — Interpréter le résultat.**
Pour aller de $1$ à $2$ en deux étapes, le mobile doit passer par un sommet intermédiaire. Le trajet $1 \to 1 \to 2$ est impossible (pas de boucle), le trajet $1 \to 2 \to 2$ est impossible (pas de boucle), seul $1 \to 3 \to 2$ est possible, de probabilité $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.

**Étape 3 — Éliminer les distracteurs.**
$0$ correspondrait à l'impossibilité de rejoindre $2$, $\frac{1}{2}$ à une seule étape et $\frac{1}{3}$ à une répartition uniforme sur trois sommets. La valeur exacte est $\frac{1}{4}$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{4}$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
On a $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Les coefficients de $A^2$ sont :
$$(A^2)_{1,1} = 0{,}5^2 + 0{,}5 \times 0{,}4 = 0{,}45, \quad (A^2)_{1,2} = 0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}6 = 0{,}55,$$
$$(A^2)_{2,1} = 0{,}4 \times 0{,}5 + 0{,}6 \times 0{,}4 = 0{,}44, \quad (A^2)_{2,2} = 0{,}4 \times 0{,}5 + 0{,}6^2 = 0{,}56.$$

**Étape 2 — Calculer le coefficient $(2,1)$ de $A^3$.**
$\mathbb{P}(X_3 = 1 \mid X_0 = 2)$ est le coefficient $(2,1)$ de $A^3 = A^2 A$. On multiplie la ligne $2$ de $A^2$, soit $(0{,}44\ ;\ 0{,}56)$, par la colonne $1$ de $A$, soit $\begin{pmatrix} 0{,}5 \\ 0{,}4 \end{pmatrix}$ :
$$(A^3)_{2,1} = 0{,}44 \times 0{,}5 + 0{,}56 \times 0{,}4 = 0{,}22 + 0{,}224 = 0{,}444.$$

> **Conclusion.** La probabilité demandée vaut $\boxed{0{,}444}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie par définition : $a_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i)$. B est vraie également : la ligne $i$ rassemble les probabilités $a_{i1}, \ldots, a_{ir}$ de toutes les transitions possibles au départ de l'état $i$, elle décrit donc entièrement le comportement du système depuis $i$.

**Étape 2 — Vérifier les propositions C et D.**
C est fausse : l'homogénéité signifie justement que la loi de transition ne dépend pas de l'étape $n$, les coefficients $a_{ij}$ sont constants. D est fausse : ce sont les lignes de $A$ qui somment à $1$, pas les colonnes. Par exemple, avec $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, la première colonne somme à $1{,}1$.

**Étape 3 — Conclure.**
Seules les propositions A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i)$. » et la proposition B : « La ligne $i$ décrit le comportement du système lorsqu'il se trouve dans l'état $i$. ».`,
    r`**Étape 1 — Calculer $A^2$.**
Avec $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}6 & 0{,}4 \end{pmatrix}$, on obtient :
$$(A^2)_{1,1} = 0{,}7^2 + 0{,}3 \times 0{,}6 = 0{,}67, \quad (A^2)_{1,2} = 0{,}7 \times 0{,}3 + 0{,}3 \times 0{,}4 = 0{,}33,$$
$$(A^2)_{2,1} = 0{,}6 \times 0{,}7 + 0{,}4 \times 0{,}6 = 0{,}66, \quad (A^2)_{2,2} = 0{,}6 \times 0{,}3 + 0{,}4^2 = 0{,}34.$$

**Étape 2 — Multiplier par $A$ pour obtenir le coefficient $(2,1)$ de $A^3$.**
On multiplie la ligne $2$ de $A^2$, soit $(0{,}66\ ;\ 0{,}34)$, par la colonne $1$ de $A$, soit $\begin{pmatrix} 0{,}7 \\ 0{,}6 \end{pmatrix}$ :
$$(A^3)_{2,1} = 0{,}66 \times 0{,}7 + 0{,}34 \times 0{,}6 = 0{,}462 + 0{,}204 = 0{,}666.$$

**Étape 3 — Vérifier.**
Le coefficient $(2,2)$ de $A^3$ vaut $0{,}66 \times 0{,}3 + 0{,}34 \times 0{,}4 = 0{,}198 + 0{,}136 = 0{,}334$, et $0{,}666 + 0{,}334 = 1$. Le résultat est cohérent.

> **Conclusion.** On a $\mathbb{P}(X_3 = 1 \mid X_0 = 2) = \boxed{0{,}666}$.`,
    r`**Étape 1 — Modéliser la marche sur le carré.**
Numérotons les sommets du carré dans le sens direct $1$, $2$, $3$, $4$. Depuis chaque sommet, le mobile va vers les deux sommets voisins avec la probabilité $\frac{1}{2}$ : sur le graphe, chaque déplacement change la parité du numéro du sommet.

**Étape 2 — Utiliser un argument de parité.**
En partant du sommet $1$, après une étape le mobile est sur un sommet voisin, donc de numéro pair ($2$ ou $4$). Après deux étapes, il est de nouveau sur un sommet impair. Plus généralement, après un nombre impair d'étapes, il se trouve sur un sommet pair. Le sommet $1$ est impair : il est donc impossible d'y être après trois étapes.

**Étape 3 — Conclure et éliminer les distracteurs.**
La probabilité cherchée est nulle. Les valeurs $\frac{1}{4}$, $\frac{1}{2}$ et $\frac{3}{4}$ supposeraient un retour possible, ce que la parité interdit. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
Pour $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, on a déjà
$$A^2 = \begin{pmatrix} 0{,}44 & 0{,}56 \\ 0{,}28 & 0{,}72 \end{pmatrix}.$$

**Étape 2 — Calculer $A^4 = (A^2)^2$.**
La probabilité demandée est le coefficient $(1,2)$ de $A^4$, produit de la ligne $1$ de $A^2$ par la colonne $2$ de $A^2$ :
$$(A^4)_{1,2} = 0{,}44 \times 0{,}56 + 0{,}56 \times 0{,}72 = 0{,}2464 + 0{,}4032 = 0{,}6496.$$

**Étape 3 — Vérifier.**
Le coefficient $(1,1)$ de $A^4$ vaut $0{,}44^2 + 0{,}56 \times 0{,}28 = 0{,}1936 + 0{,}1568 = 0{,}3504$. La somme de la première ligne de $A^4$ vaut $0{,}3504 + 0{,}6496 = 1$, ce qui est cohérent.

> **Conclusion.** $\mathbb{P}(X_4 = 2 \mid X_0 = 1) = \boxed{0{,}6496}$.`,
    r`**Étape 1 — Vérifier les affirmations A et D.**
A : $\mathbb{P}(X_1 = 2 \mid X_0 = 1) = a_{12} = 0{,}2$, donc A est vraie. D : $\mathbb{P}(X_1 = 1 \mid X_0 = 2) = a_{21} = 0{,}3$, donc D est vraie.

**Étape 2 — Calculer la probabilité de l'affirmation B.**
$\mathbb{P}(X_2 = 1 \mid X_0 = 1) = (A^2)_{1,1} = a_{11}^2 + a_{12}a_{21} = 0{,}8^2 + 0{,}2 \times 0{,}3 = 0{,}64 + 0{,}06 = 0{,}70$. B est vraie.

**Étape 3 — Calculer la probabilité de l'affirmation C.**
$\mathbb{P}(X_2 = 1 \mid X_0 = 2) = (A^2)_{2,1} = a_{21}a_{11} + a_{22}a_{21} = 0{,}3 \times 0{,}8 + 0{,}7 \times 0{,}3 = 0{,}24 + 0{,}21 = 0{,}45$. L'affirmation C annonce $0{,}7$, elle est fausse.

**Étape 4 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{P}(X_1 = 2 \mid X_0 = 1) = 0{,}2$ », la proposition B : « $\mathbb{P}(X_2 = 1 \mid X_0 = 1) = 0{,}7$ » et la proposition D : « $\mathbb{P}(X_1 = 1 \mid X_0 = 2) = 0{,}3$ ».`,
    r`**Étape 1 — Se rappeler ce qui est imposé.**
Dans une matrice de transition, chaque coefficient est positif ou nul et chaque ligne somme à $1$. En revanche, aucune condition n'est imposée sur les colonnes : leur somme peut être différente de $1$.

**Étape 2 — Construire un exemple.**
Cherchons une matrice $3 \times 3$ dont la troisième colonne somme à $0{,}5$. Plaçons par exemple $a_{13} = 0$, $a_{23} = 0$ et $a_{33} = 0{,}5$. Chaque ligne doit sommer à $1$ :
$$A = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}5 & 0{,}5 & 0 \\ 0{,}5 & 0 & 0{,}5 \end{pmatrix}.$$

**Étape 3 — Vérifier.**
Les lignes somment à $1$ : $0{,}5 + 0{,}5 + 0 = 1$, $0{,}5 + 0{,}5 + 0 = 1$ et $0{,}5 + 0 + 0{,}5 = 1$. Tous les coefficients sont dans $[0\,;\,1]$. La troisième colonne somme à $0 + 0 + 0{,}5 = 0{,}5$. Un tel exemple existe donc.

> **Conclusion.** La réponse est « oui » : la matrice donnée à l'étape 2 est une matrice de transition dont la troisième colonne somme à $0{,}5$.`,
  ],
  "exp-graphes-markov-p4-s3": [
    r`**Étape 1 — Relire la définition d'un état probabiliste.**
Un état probabiliste sur $r$ états est une matrice ligne
$$P = \begin{pmatrix} p_1 & p_2 & \cdots & p_r \end{pmatrix}$$
telle que $p_i \ge 0$ pour tout $i$ et $\sum_{i=1}^{r} p_i = 1$. Le nombre $p_i$ est la probabilité que le système soit dans l'état $i$.

**Étape 2 — Éliminer les autres propositions.**
A décrit une matrice colonne, alors qu'un état probabiliste est une matrice ligne destinée à être multipliée à droite par la matrice de transition. C décrit une matrice carrée stochastique, et non une distribution. D donne une somme égale à $r$, ce qui est faux : la somme vaut $1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « ligne à $r$ colonnes dont les coefficients somment à $1$ ».`,
    r`**Étape 1 — Rappeler la condition de somme.**
Un état probabiliste sur $r$ états est une matrice ligne $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ dont les coefficients sont positifs ou nuls et vérifient
$$\sum_{i=1}^{r} p_i = p_1 + p_2 + \cdots + p_r = 1.$$

**Étape 2 — Appliquer avec $r = 5$.**
Le nombre d'états vaut ici $r = 5$. La somme des cinq coefficients $p_1, p_2, p_3, p_4, p_5$ vaut donc $1$, quelle que soit la distribution considérée.

**Étape 3 — Vérifier sur un exemple.**
La distribution uniforme sur $5$ états est $P = \begin{pmatrix} 0{,}2 & 0{,}2 & 0{,}2 & 0{,}2 & 0{,}2 \end{pmatrix}$ et la somme de ses coefficients vaut $5 \times 0{,}2 = 1$. Le résultat est cohérent.

> **Conclusion.** La somme des coefficients vaut $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la condition de positivité.**
Dans la définition d'un état probabiliste $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$, chaque coefficient $p_i$ représente une probabilité : il doit vérifier $p_i \ge 0$ pour tout indice $i$.

**Étape 2 — Répondre à la question.**
Un coefficient strictement négatif ne peut donc pas apparaître dans un état probabiliste. De plus, comme la somme des coefficients vaut $1$ et que tous sont positifs ou nuls, chacun vérifie aussi $p_i \le 1$.

**Étape 3 — Conclure.**
La réponse est négative.

> **Conclusion.** La réponse est « non » : tous les coefficients d'un état probabiliste sont positifs ou nuls.`,
    r`**Étape 1 — Rappeler les deux conditions.**
Une matrice ligne est un état probabiliste sur $3$ états si ses trois coefficients sont positifs ou nuls et si leur somme vaut $1$.

**Étape 2 — Tester chaque matrice.**
A : $0{,}2 + 0{,}3 + 0{,}4 = 0{,}9 \ne 1$, donc A est exclue. B : la somme vaut $0{,}5 - 0{,}1 + 0{,}6 = 1$, mais le coefficient $-0{,}1$ est négatif, donc B est exclue. C : coefficients positifs et $0{,}2 + 0{,}5 + 0{,}3 = 1$, donc C convient. D : la somme vaut $1 + 1 + 1 = 3 \ne 1$, donc D est exclue.

**Étape 3 — Conclure.**
Seule la matrice C vérifie les deux conditions.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Identifier le coefficient associé à l'état $2$.**
Dans l'état probabiliste $P = \begin{pmatrix} p_1 & p_2 & p_3 \end{pmatrix}$, le coefficient $p_i$ est la probabilité que le système soit dans l'état $i$. On cherche donc $p_2$.

**Étape 2 — Lire la distribution.**
Ici $P = \begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$, donc le deuxième coefficient est $p_2 = 0{,}5$.

**Étape 3 — Vérifier.**
On a $0{,}2 + 0{,}5 + 0{,}3 = 1$ et les trois coefficients sont positifs : $P$ est bien un état probabiliste. La probabilité cherchée est $0{,}5$.

> **Conclusion.** La probabilité que le système soit dans l'état $2$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Rappeler le critère.**
Une matrice ligne est un état probabiliste si tous ses coefficients sont positifs ou nuls et si leur somme vaut $1$.

**Étape 2 — Tester chaque matrice.**
A : $0{,}4 + 0{,}6 = 1$, coefficients positifs : A est un état probabiliste. B : $0{,}3 + 0{,}8 = 1{,}1 \ne 1$ : B est exclue. C : $1 + 0 + 0 = 1$, coefficients positifs : C est un état probabiliste (c'est l'état certain $E_1$ sur trois états). D : $0{,}2 + 0{,}3 + 0{,}5 + 0 = 1$, coefficients positifs ou nuls : D est un état probabiliste sur quatre états, le $0$ étant autorisé.

**Étape 3 — Conclure.**
Les matrices A, C et D sont des états probabilistes, B ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$ », la proposition C : « $\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}5 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la condition de somme.**
Pour l'état probabiliste $P = \begin{pmatrix} 0{,}1 & 0{,}4 & x & 0{,}2 \end{pmatrix}$, la somme des quatre coefficients doit valoir $1$ :
$$0{,}1 + 0{,}4 + x + 0{,}2 = 1.$$

**Étape 2 — Isoler $x$.**
On additionne les coefficients connus :
$$0{,}1 + 0{,}4 + 0{,}2 = 0{,}7.$$
Donc $x = 1 - 0{,}7 = 0{,}3$.

**Étape 3 — Vérifier.**
On a bien $0{,}1 + 0{,}4 + 0{,}3 + 0{,}2 = 1$ et $x = 0{,}3 \ge 0$. La condition de positivité est respectée.

> **Conclusion.** La valeur manquante est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Identifier le troisième coefficient.**
L'état probabiliste $P = \begin{pmatrix} x & 2x & 1-3x \end{pmatrix}$ possède trois coefficients : le premier vaut $x$, le deuxième $2x$ et le troisième $1-3x$.

**Étape 2 — Répondre à la question posée.**
La probabilité du troisième état est donc directement le troisième coefficient, c'est-à-dire $1-3x$. On peut vérifier que la somme des trois coefficients vaut bien $1$ :
$$x + 2x + (1-3x) = 1.$$

**Étape 3 — Préciser le domaine de validité.**
Pour que $P$ soit un état probabiliste, il faut aussi $x \ge 0$ et $1-3x \ge 0$, soit $0 \le x \le \frac{1}{3}$. Sur cet intervalle, l'expression du troisième coefficient reste $1-3x$.

> **Conclusion.** La probabilité du troisième état est $\boxed{1-3x}$.`,
    r`**Étape 1 — Rappeler ce qu'est l'état certain $E_i$.**
Si le système est certain d'être dans l'état $i$, l'état probabiliste est la matrice ligne $E_i$ ayant un $1$ en position $i$ et des $0$ ailleurs.

**Étape 2 — Écrire $E_2$ pour quatre états.**
Pour $r = 4$ et $i = 2$, la matrice ligne comporte quatre coefficients : le deuxième vaut $1$, les trois autres valent $0$. Ainsi
$$E_2 = \begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix}.$$

**Étape 3 — Éliminer les distracteurs.**
La proposition B est $E_1$, la proposition C est $E_3$. La proposition D est la distribution uniforme sur quatre états, qui n'est pas certaine. La somme de $E_2$ vaut $0+1+0+0=1$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A est vraie : par définition, un état probabiliste $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ vérifie $p_i \ge 0$ pour tout $i$. B est vraie également : la somme des coefficients vaut $\sum_{i=1}^{r} p_i = 1$.

**Étape 2 — Vérifier la proposition C.**
C est vraie : chaque coefficient $p_i$ est positif ou nul et sa somme avec les autres coefficients positifs vaut $1$, donc $p_i \le 1$.

**Étape 3 — Vérifier la proposition D.**
D est fausse : l'état certain $E_1 = \begin{pmatrix} 1 & 0 & \cdots & 0 \end{pmatrix}$ ne possède qu'un seul coefficient strictement positif, égal à $1$. Il n'y a donc pas forcément au moins deux coefficients non nuls.

**Étape 4 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque coefficient $p_i$ est positif ou nul. », la proposition B : « La somme des coefficients vaut $1$. » et la proposition C : « Chaque coefficient $p_i$ est inférieur ou égal à $1$. ».`,
    r`**Étape 1 — Écrire la condition de somme.**
Pour l'état probabiliste $P = \begin{pmatrix} 2x & x & 0{,}25 \end{pmatrix}$, la somme des trois coefficients vaut $1$ :
$$2x + x + 0{,}25 = 1,$$
soit $3x + 0{,}25 = 1$.

**Étape 2 — Calculer $x$ puis la probabilité demandée.**
On isole $x$ :
$$3x = 0{,}75, \qquad x = 0{,}25.$$
La probabilité du premier état est $2x = 2 \times 0{,}25 = 0{,}5$.

**Étape 3 — Vérifier.**
La distribution est alors $\begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \end{pmatrix}$ et la somme vaut $0{,}5 + 0{,}25 + 0{,}25 = 1$. Les coefficients sont positifs.

> **Conclusion.** La probabilité du premier état vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Identifier l'événement contraire.**
L'événement « le système n'est pas dans l'état $1$ » est le complémentaire de « le système est dans l'état $1$ ». Sa probabilité vaut donc $1 - p_1$.

**Étape 2 — Lire $p_1$ et calculer.**
Dans $P = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \end{pmatrix}$, on lit $p_1 = 0{,}5$. Ainsi
$$\mathbb{P}(\text{ne pas être dans l'état } 1) = 1 - 0{,}5 = 0{,}5.$$
On peut vérifier que c'est aussi $p_2 + p_3 = 0{,}3 + 0{,}2 = 0{,}5$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}3$ et $0{,}2$ sont les probabilités des états $2$ et $3$ séparément, et $0{,}8$ est la somme de tous les coefficients sauf $0{,}2$. La bonne réponse est $0{,}5$, c'est-à-dire la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}5$ ».`,
    r`**Étape 1 — Écrire la condition de somme.**
Pour l'état probabiliste $P = \begin{pmatrix} 0{,}15 & 0{,}25 & 0{,}35 & x \end{pmatrix}$, la somme des quatre coefficients vaut $1$ :
$$0{,}15 + 0{,}25 + 0{,}35 + x = 1.$$

**Étape 2 — Isoler $x$.**
On additionne les trois coefficients connus :
$$0{,}15 + 0{,}25 + 0{,}35 = 0{,}75.$$
Donc $x = 1 - 0{,}75 = 0{,}25$.

**Étape 3 — Vérifier.**
$0{,}15 + 0{,}25 + 0{,}35 + 0{,}25 = 1$ et $x = 0{,}25 \ge 0$. La distribution est valide.

> **Conclusion.** On obtient $x = \boxed{0{,}25}$.`,
    r`**Étape 1 — Rappeler le critère.**
Une matrice ligne à trois coefficients est un état probabiliste si ses coefficients sont positifs ou nuls et si leur somme vaut $1$.

**Étape 2 — Tester les matrices A et B.**
A : $0{,}2 + 0{,}3 + 0{,}5 = 1$, coefficients positifs : A convient. B : la somme vaut $0{,}6 + 0{,}5 - 0{,}1 = 1$, mais le coefficient $-0{,}1$ est négatif : B est exclue.

**Étape 3 — Tester les matrices C et D.**
C : $0{,}5 + 0{,}5 + 0 = 1$, coefficients positifs ou nuls : C convient. D : $0{,}1 + 0{,}1 + 0{,}1 = 0{,}3 \ne 1$ : D est exclue.

**Étape 4 — Conclure.**
Seules les matrices A et C sont des états probabilistes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}5 \end{pmatrix}$ » et la proposition C : « $\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la condition de somme.**
L'état probabiliste $P = \begin{pmatrix} x & 3x & y \end{pmatrix}$ doit vérifier
$$x + 3x + y = 1.$$

**Étape 2 — Isoler $y$.**
On regroupe les termes en $x$ :
$$4x + y = 1, \qquad y = 1 - 4x.$$

**Étape 3 — Préciser les conditions de validité.**
Pour que $P$ soit un état probabiliste, il faut $x \ge 0$, $3x \ge 0$ et $y = 1-4x \ge 0$, soit $0 \le x \le \frac{1}{4}$. Sur cet intervalle, $y$ s'exprime par $1-4x$.

> **Conclusion.** On a $\boxed{1-4x}$ pour expression de $y$ en fonction de $x$.`,
    r`**Étape 1 — Traduire l'équiprobabilité.**
Notons $p$ la valeur commune des $r$ coefficients de l'état probabiliste. Alors
$$P = \begin{pmatrix} p & p & \cdots & p \end{pmatrix}$$
avec $r$ coefficients tous égaux à $p$.

**Étape 2 — Utiliser la condition de somme.**
La somme des coefficients vaut $1$ :
$$\underbrace{p + p + \cdots + p}_{r \text{ termes}} = 1, \qquad \text{soit} \qquad r\,p = 1.$$

**Étape 3 — Isoler $p$.**
Comme $r \ge 1$, on obtient
$$p = \frac{1}{r}.$$
Cette valeur appartient bien à $[0\,;\,1]$ pour tout $r \ge 1$.

> **Conclusion.** La valeur commune des coefficients est $\boxed{1/r}$.`,
    r`**Étape 1 — Écrire la condition de somme.**
L'état probabiliste $P = \begin{pmatrix} x & x^2 & 0{,}25 \end{pmatrix}$ vérifie
$$x + x^2 + 0{,}25 = 1,$$
soit $x^2 + x - 0{,}75 = 0$.

**Étape 2 — Résoudre l'équation du second degré.**
Le discriminant vaut
$$\Delta = 1^2 - 4 \times 1 \times (-0{,}75) = 1 + 3 = 4.$$
Les solutions sont
$$x_1 = \frac{-1 - 2}{2} = -1{,}5 \qquad\text{et}\qquad x_2 = \frac{-1 + 2}{2} = 0{,}5.$$

**Étape 3 — Tenir compte de la condition $x > 0$.**
La solution $-1{,}5$ est écartée car $x > 0$ et qu'un coefficient d'un état probabiliste est positif ou nul. Il reste $x = 0{,}5$. Alors $x^2 = 0{,}25$ et la distribution est $\begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \end{pmatrix}$, de somme $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Écrire les égalités et la condition de somme.**
On a $p_1 = p_2 = p_3$. Notons $p$ cette valeur commune. Comme la somme des trois coefficients d'un état probabiliste vaut $1$ :
$$p + p + p = 1, \qquad \text{soit} \qquad 3p = 1.$$

**Étape 2 — Résoudre et conclure.**
On obtient
$$p = \frac{1}{3}.$$
La probabilité de l'état $2$ est $p_2 = p = \frac{1}{3}$.

**Étape 3 — Éliminer les distracteurs.**
La valeur $\frac{1}{2}$ correspondrait à deux états équiprobables, $1$ à un état certain et $0$ à un état impossible. La bonne réponse est $\frac{1}{3}$, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
A est vraie : l'état certain $E_1$ sur quatre états, $\begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$, possède bien un coefficient égal à $1$. C est vraie : chaque coefficient $p_i$ vérifie $0 \le p_i \le 1$, car il est positif ou nul et sa somme avec les autres coefficients positifs vaut $1$.

**Étape 2 — Vérifier les propositions B et D.**
B est fausse : la somme des coefficients d'un état probabiliste vaut toujours $1$, pas $r$. D est vraie : sur deux états, l'état certain $E_1$ a un $1$ en première position et un $0$ en seconde position, soit $\begin{pmatrix} 1 & 0 \end{pmatrix}$.

**Étape 3 — Conclure.**
Les propositions A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un état probabiliste sur $4$ états peut avoir un coefficient égal à $1$. », la proposition C : « Tous les coefficients d'un état probabiliste sont compris entre $0$ et $1$. » et la proposition D : « L'état certain $E_1$ sur deux états est la matrice ligne $\begin{pmatrix} 1 & 0 \end{pmatrix}$. ».`,
    r`**Étape 1 — Supposer les trois coefficients supérieurs au tiers.**
Notons $p_1, p_2, p_3$ les coefficients d'un état probabiliste sur trois états. Si $p_1 > \frac{1}{3}$, $p_2 > \frac{1}{3}$ et $p_3 > \frac{1}{3}$, alors en additionnant ces trois inégalités :
$$p_1 + p_2 + p_3 > \frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1.$$

**Étape 2 — Contredire la définition.**
Or un état probabiliste vérifie par définition $p_1 + p_2 + p_3 = 1$. L'hypothèse conduit à une contradiction : il est impossible que les trois coefficients soient strictement supérieurs à $\frac{1}{3}$.

**Étape 3 — Répondre.**
La réponse est négative. On peut en revanche avoir trois coefficients égaux à $\frac{1}{3}$, ou deux coefficients supérieurs au tiers et le troisième plus petit.

> **Conclusion.** La réponse est « non » : la somme des trois coefficients dépasserait $1$.`,
  ],
  "exp-graphes-markov-p4-s4": [
    r`**Étape 1 — Écrire la formule d'évolution.**
$P_0$ est une matrice ligne et $A$ la matrice de transition, donc $P_1 = P_0A$. Le coefficient d'indice $j$ de $P_1$ est $p_{1,j} = p_{0,1}a_{1j} + p_{0,2}a_{2j}$.

**Étape 2 — Calculer les deux coefficients.**
$$p_{1,1} = 0{,}6 \times 0{,}5 + 0{,}4 \times 0{,}2 = 0{,}3 + 0{,}08 = 0{,}38,$$
$$p_{1,2} = 0{,}6 \times 0{,}5 + 0{,}4 \times 0{,}8 = 0{,}3 + 0{,}32 = 0{,}62.$$
Ainsi $P_1 = (0{,}38\,;\,0{,}62)$.

**Étape 3 — Éliminer les distracteurs.**
La somme $0{,}38+0{,}62=1$ confirme qu'il s'agit d'un état probabiliste. La proposition B oublie de sommer les deux états d'origine, la proposition C donne seulement les produits $p_{0,i}a_{i1}$ sans les additionner et la proposition D échange les deux coefficients.

> **Conclusion.** La bonne réponse est la proposition A : « $(0{,}38\,;\,0{,}62)$ ».`,
    r`**Étape 1 — Interpréter la distribution initiale.**
$P_0 = (1\,;\,0)$ signifie que le système est certain d'être dans l'état $1$ au départ. D'après la formule $P_1 = P_0A$, $P_1$ est donc la première ligne de $A$.

**Étape 2 — Calculer le coefficient demandé.**
En détaillant le produit :
$$p_{1,2} = p_{0,1}a_{12} + p_{0,2}a_{22} = 1 \times 0{,}3 + 0 \times 0{,}6 = 0{,}3.$$

**Étape 3 — Vérifier.**
On obtient $P_1 = (0{,}7\,;\,0{,}3)$ et la somme des coefficients vaut bien $1$ : la distribution est cohérente.

> **Conclusion.** La probabilité demandée vaut $\boxed{0{,}3}$.`,
    r`**Étape 1 — Isoler la première coordonnée du produit.**
La matrice $P$ est une matrice ligne à trois coefficients et $A$ est de taille $3 \times 3$. Le produit $PA$ est une matrice ligne dont le premier coefficient s'obtient avec la première colonne de $A$ :
$$(PA)_1 = p_1a_{11} + p_2a_{21} + p_3a_{31}.$$

**Étape 2 — Remplacer par les valeurs.**
$$(PA)_1 = 0{,}2 \times 0{,}5 + 0{,}3 \times 0{,}2 + 0{,}5 \times 0{,}1 = 0{,}1 + 0{,}06 + 0{,}05 = 0{,}21.$$

**Étape 3 — Contrôler avec les autres coefficients.**
On a aussi $(PA)_2 = 0{,}2 \times 0{,}5 + 0{,}3 \times 0{,}6 + 0{,}5 \times 0{,}1 = 0{,}33$ et $(PA)_3 = 0{,}2 \times 0 + 0{,}3 \times 0{,}2 + 0{,}5 \times 0{,}8 = 0{,}46$. La somme $0{,}21 + 0{,}33 + 0{,}46 = 1$ confirme le résultat.

> **Conclusion.** Le premier coefficient de $PA$ vaut $\boxed{0{,}21}$.`,
    r`**Étape 1 — Rappeler le type de $P_n$.**
L'état probabiliste $P_n$ est une matrice ligne à $r$ coefficients. Pour que le produit soit défini, on multiplie cette ligne par la matrice carrée $A$ de taille $r \times r$, à droite : $P_{n+1} = P_nA$. Le produit $AP_n$ n'est pas défini dès que $r \ge 2$.

**Étape 2 — Vérifier par les coefficients.**
Le coefficient d'indice $j$ de $P_nA$ vaut $\sum_{i=1}^{r} p_{n,i}a_{ij}$. C'est exactement la formule des probabilités totales : $p_{n+1,j} = \sum_{i=1}^{r} p_{n,i}a_{ij}$. La proposition C est une addition de matrices, pas un produit ; la proposition D utilise $A^{-1}$, qui n'intervient pas ici.

**Étape 3 — Conclure.**
La relation correcte est $P_{n+1} = P_nA$, c'est-à-dire la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $P_{n+1} = P_n A$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Le coefficient d'indice $j$ de la matrice ligne $P_nA$ est le produit de la ligne $P_n$ par la colonne $j$ de $A$ : $(P_nA)_j = \sum_{i=1}^{r} p_{n,i}a_{ij}$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
La matrice $P_n$ est une matrice ligne : on la multiplie par $A$ à droite, ce qui donne la matrice ligne $P_{n+1}$. La proposition B est vraie.

**Étape 3 — Éliminer les propositions C et D.**
La proposition C est fausse : multiplier $P_n$ à gauche par $A$ donnerait $AP_n$, produit qui n'est pas défini pour $r \ge 2$ et ne correspond pas à la formule. La proposition D est fausse : $(P_nA)_j$ fait intervenir tous les $p_{n,i}$ pondérés par les coefficients de la colonne $j$, et non le seul $p_{n,j}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient d'indice $j$ de $P_nA$ vaut $\sum_{i=1}^{r} p_{n,i}\,a_{ij}$. » et la proposition B : « $P_n$ est multiplié à droite par $A$. ».`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$P_1 = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix} \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}5 \times 0{,}8 + 0{,}5 \times 0{,}3 & 0{,}5 \times 0{,}2 + 0{,}5 \times 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}55 & 0{,}45 \end{pmatrix}.$$

**Étape 2 — Calculer $P_2 = P_1A$.**
$$p_{2,2} = 0{,}55 \times 0{,}2 + 0{,}45 \times 0{,}7 = 0{,}11 + 0{,}315 = 0{,}425.$$
Le premier coefficient vaut $0{,}55 \times 0{,}8 + 0{,}45 \times 0{,}3 = 0{,}44 + 0{,}135 = 0{,}575$, donc $P_2 = (0{,}575\,;\,0{,}425)$.

**Étape 3 — Vérifier.**
La somme $0{,}575 + 0{,}425 = 1$ est bien égale à $1$ : le résultat est cohérent.

> **Conclusion.** On obtient $p_{2,2} = \boxed{0{,}425}$.`,
    r`**Étape 1 — Écrire la formule $P_1 = P_0A$.**
Ici $P_0 = (0{,}25\,;\,0{,}75)$ et $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$. Donc
$$p_{1,1} = 0{,}25 \times 0{,}7 + 0{,}75 \times 0{,}4 = 0{,}175 + 0{,}3 = 0{,}475.$$

**Étape 2 — Calculer le second coefficient.**
$$p_{1,2} = 0{,}25 \times 0{,}3 + 0{,}75 \times 0{,}6 = 0{,}075 + 0{,}45 = 0{,}525.$$
Ainsi $P_1 = (0{,}475\,;\,0{,}525)$.

**Étape 3 — Éliminer les distracteurs.**
La somme $0{,}475 + 0{,}525 = 1$ valide le calcul. La proposition A inverse les deux coefficients. La proposition B utilise les lignes de $A$ comme si $P_0$ était une matrice colonne. La proposition D correspond à tort à une distribution uniforme.

> **Conclusion.** La bonne réponse est la proposition C : « $(0{,}475\,;\,0{,}525)$ ».`,
    r`**Étape 1 — Calculer $(PA)_1$.**
Avec $P = (p\,;\,1-p)$ et $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{4} & \frac{3}{4} \end{pmatrix}$ :
$$(PA)_1 = p \times \frac{1}{2} + (1-p) \times \frac{1}{4} = \frac{p}{2} + \frac{1}{4} - \frac{p}{4} = \frac{p}{4} + \frac{1}{4}.$$

**Étape 2 — Multiplier par $4$.**
$$4(PA)_1 = 4 \times \frac{p+1}{4} = p+1.$$

**Étape 3 — Vérifier sur une valeur particulière.**
Pour $p = 0$, on a $P = (0\,;\,1)$ et $(PA)_1 = \frac{1}{4}$, donc $4(PA)_1 = 1 = 0+1$. Pour $p = 1$, $(PA)_1 = \frac{1}{2}$ et $4(PA)_1 = 2 = 1+1$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{p+1}$.`,
    r`**Étape 1 — Rappeler le rôle de chaque matrice.**
$P_n$ est une matrice ligne qui représente la distribution de probabilité à l'étape $n$, tandis que $A$ est la matrice de transition, de taille $r \times r$. La relation d'évolution est $P_{n+1} = P_nA$.

**Étape 2 — Identifier le côté de la multiplication.**
Dans l'écriture $P_nA$, la matrice $P_n$ est écrite à gauche et $A$ à droite : on multiplie donc $P_n$ par $A$ à droite. Ce choix est imposé par les dimensions : une matrice $1 \times r$ ne peut être multipliée que par une matrice $r \times r$ placée à sa droite.

**Étape 3 — Conclure.**
La réponse attendue est le mot « droite ».

> **Conclusion.** On multiplie $P_n$ par $A$ à droite : la réponse est « droite ».`,
    r`**Étape 1 — Vérifier la proposition A.**
À l'étape $n$, le système se trouve dans un et un seul des états $1,\dots,r$ (les hypothèses donnent $p_{n,i} = \mathbb{P}(X_n=i)$ avec $\sum_i p_{n,i}=1$). Les événements « être en $i$ à l'étape $n$ » forment donc un système complet d'événements. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Par définition du graphe probabiliste, $a_{ij}$ est la probabilité de l'arc $i \to j$, c'est-à-dire la probabilité de passer de $i$ à $j$ en une étape : B est vraie. Comme chaque ligne de $A$ est une distribution, pour $i$ fixé, $\sum_{j=1}^{r} a_{ij} = 1$ : C est vraie.

**Étape 3 — Éliminer la proposition D.**
$P_n = (p_{n,1}\ \cdots\ p_{n,r})$ est une matrice ligne, pas une matrice colonne : D est fausse. C'est précisément pour cela que l'état évolue par multiplication à droite.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les événements « être en $i$ à l'étape $n$ », pour $i=1,\dots,r$, forment un système complet d'événements. », la proposition B : « $a_{ij}$ est la probabilité de passer de l'état $i$ à l'état $j$ en une étape. » et la proposition C : « Pour $i$ fixé, la somme des $a_{ij}$ sur tous les états $j$ vaut $1$. ».`,
    r`**Étape 1 — Calculer $P_1$.**
Comme $P_0 = (1\,;\,0)$, $P_1$ est la première ligne de $A$ : $P_1 = (0{,}7\,;\,0{,}3)$.

**Étape 2 — Calculer $P_2$.**
$$p_{2,1} = 0{,}7 \times 0{,}7 + 0{,}3 \times 0{,}4 = 0{,}49 + 0{,}12 = 0{,}61,$$
$$p_{2,2} = 0{,}7 \times 0{,}3 + 0{,}3 \times 0{,}6 = 0{,}21 + 0{,}18 = 0{,}39.$$
Donc $P_2 = (0{,}61\,;\,0{,}39)$.

**Étape 3 — Calculer $P_3$ et lire $p_{3,1}$.**
$$p_{3,1} = 0{,}61 \times 0{,}7 + 0{,}39 \times 0{,}4 = 0{,}427 + 0{,}156 = 0{,}583.$$
On vérifie que $p_{3,2} = 0{,}61 \times 0{,}3 + 0{,}39 \times 0{,}6 = 0{,}183 + 0{,}234 = 0{,}417$ et que $0{,}583 + 0{,}417 = 1$.

> **Conclusion.** La probabilité d'être dans l'état $1$ à l'étape $3$ vaut $\boxed{0{,}583}$.`,
    r`**Étape 1 — Écrire le troisième coefficient de $P_0A$.**
Le troisième coefficient s'obtient avec la troisième colonne de $A$ :
$$(P_0A)_3 = p_{0,1}a_{13} + p_{0,2}a_{23} + p_{0,3}a_{33}.$$

**Étape 2 — Calculer.**
$$(P_0A)_3 = 0{,}5 \times 0 + 0{,}3 \times 0{,}3 + 0{,}2 \times 0{,}8 = 0 + 0{,}09 + 0{,}16 = 0{,}25.$$

**Étape 3 — Éliminer les distracteurs.**
Les autres coefficients sont $(P_0A)_1 = 0{,}5 \times 0{,}4 + 0{,}3 \times 0{,}2 + 0{,}2 \times 0{,}1 = 0{,}28$ et $(P_0A)_2 = 0{,}5 \times 0{,}6 + 0{,}3 \times 0{,}5 + 0{,}2 \times 0{,}1 = 0{,}47$. Les propositions A et B correspondent donc aux deux premiers coefficients, et C au produit $p_{0,3}a_{33}$ isolé. La somme $0{,}28+0{,}47+0{,}25=1$ confirme que D est la bonne valeur.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}25$ ».`,
    r`**Étape 1 — Calculer $P_1$ et vérifier la proposition A.**
$$P_1 = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix} \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}55 & 0{,}45 \end{pmatrix}.$$
La proposition A est vraie.

**Étape 2 — Calculer $P_2$ et vérifier les propositions B, C, D.**
$$p_{2,1} = 0{,}55 \times 0{,}8 + 0{,}45 \times 0{,}3 = 0{,}44 + 0{,}135 = 0{,}575,$$
$$p_{2,2} = 0{,}55 \times 0{,}2 + 0{,}45 \times 0{,}7 = 0{,}11 + 0{,}315 = 0{,}425.$$
Donc $P_2 = (0{,}575\,;\,0{,}425)$. La proposition B est vraie. La proposition C est fausse car elle échange les deux coefficients, et la proposition D est fausse car $0{,}425$ est $p_{2,2}$ et non $p_{2,1}$.

**Étape 3 — Contrôler.**
On vérifie $0{,}575 + 0{,}425 = 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_1 = (0{,}55\,;\,0{,}45)$ » et la proposition B : « $p_{2,2} = 0{,}425$ ».`,
    r`**Étape 1 — Développer le premier coefficient de $PA$.**
Ici $PA = (0{,}4\,;\,0{,}6)\begin{pmatrix} a & 1-a \\ 0{,}2 & 0{,}8 \end{pmatrix}$, donc
$$(PA)_1 = 0{,}4 \times a + 0{,}6 \times 0{,}2 = 0{,}4a + 0{,}12.$$

**Étape 2 — Résoudre l'équation.**
L'énoncé donne $(PA)_1 = 0{,}44$, d'où
$$0{,}4a + 0{,}12 = 0{,}44 \iff 0{,}4a = 0{,}32 \iff a = \frac{0{,}32}{0{,}4} = 0{,}8.$$

**Étape 3 — Vérifier.**
Pour $a = 0{,}8$, la matrice vaut $\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ et $(PA)_1 = 0{,}4 \times 0{,}8 + 0{,}6 \times 0{,}2 = 0{,}32 + 0{,}12 = 0{,}44$. La valeur $a = 0{,}8$ convient et appartient bien à $[0,1]$.

> **Conclusion.** On a $\boxed{a = 0{,}8}$.`,
    r`**Étape 1 — Développer $(PA)_2$.**
Avec $P = (p\,;\,1-p)$ et $A = \begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$, le deuxième coefficient fait intervenir la deuxième colonne de $A$ :
$$(PA)_2 = p \times \frac{1}{4} + (1-p) \times \frac{1}{2} = \frac{p}{4} + \frac{1}{2} - \frac{p}{2} = \frac{1}{2} - \frac{p}{4}.$$

**Étape 2 — Multiplier par $4$.**
$$4(PA)_2 = 4 \times \left(\frac{1}{2} - \frac{p}{4}\right) = 2 - p.$$

**Étape 3 — Vérifier.**
Pour $p = 0$, $P = (0\,;\,1)$ et $(PA)_2 = \frac{1}{2}$, donc $4(PA)_2 = 2 = 2-0$. Pour $p = 1$, $(PA)_2 = \frac{1}{4}$ et $4(PA)_2 = 1 = 2-1$. Le résultat est cohérent, et pour tout $p \in [0,1]$, $2-p \ge 1 > 0$.

> **Conclusion.** L'expression demandée est $\boxed{2-p}$.`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$p_{1,1} = a \times 0{,}6 + (1-a) \times 0{,}3 = 0{,}6a + 0{,}3 - 0{,}3a = 0{,}3 + 0{,}3a,$$
$$p_{1,2} = a \times 0{,}4 + (1-a) \times 0{,}7 = 0{,}4a + 0{,}7 - 0{,}7a = 0{,}7 - 0{,}3a.$$

**Étape 2 — Imposer $P_1 = P_0$.**
La condition $p_{1,1} = a$ donne $0{,}3 + 0{,}3a = a$, soit $0{,}3 = 0{,}7a$, donc $a = \frac{0{,}3}{0{,}7} = \frac{3}{7}$. La seconde condition donne $0{,}7 - 0{,}3a = 1-a$, soit $0{,}7a = 0{,}3$, c'est-à-dire la même valeur.

**Étape 3 — Éliminer les distracteurs et vérifier.**
Pour $a = \frac{3}{7}$, $P_1 = \left(\frac{3}{7}\,;\,\frac{4}{7}\right) = P_0$. Les valeurs $\frac{1}{2}$ et $\frac{4}{7}$ ne vérifient pas $0{,}3 + 0{,}3a = a$, et $\frac{1}{3}$ non plus.

> **Conclusion.** La bonne réponse est la proposition A : « $a = \frac{3}{7}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le produit $PA$ a pour premier coefficient $p_1a_{11} + p_2a_{21}$ (première colonne de $A$) : A est vraie. Son second coefficient vaut $p_1a_{12} + p_2a_{22}$ (deuxième colonne de $A$) : B propose $p_1a_{21} + p_2a_{22}$, qui mélange ligne et colonne, donc B est fausse.

**Étape 2 — Vérifier la proposition C.**
Comme $P$ est un état probabiliste et $A$ une matrice stochastique, le corollaire de stabilité de la somme assure que $PA$ est encore un état probabiliste : la somme de ses coefficients vaut $1$. C est vraie.

**Étape 3 — Vérifier la proposition D.**
$P_2 = P_1A = (P_0A)A = P_0(A^2)$ par associativité du produit matriciel. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(PA)_1 = p_1a_{11} + p_2a_{21}$ », la proposition C : « La somme des coefficients de $PA$ vaut $1$. » et la proposition D : « Si $P_1 = P_0A$ et $P_2 = P_1A$, alors $P_2 = P_0A^2$. ».`,
    r`**Étape 1 — Calculer $P_1$.**
Comme $P_0 = (1\,;\,0)$, $P_1$ est la première ligne de $A$, soit $P_1 = (a\,;\,1-a)$.

**Étape 2 — Calculer $P_2 = P_1A$.**
Le premier coefficient de $P_2$ est
$$p_{2,1} = a \times a + (1-a)(1-a) = a^2 + 1 - 2a + a^2 = 2a^2 - 2a + 1.$$

**Étape 3 — Vérifier sur des valeurs.**
Pour $a = 0$, $A$ est la matrice identité et $p_{2,1} = 1 = 2\times 0 - 0 + 1$. Pour $a = 1$, $p_{2,1} = 1 = 2 - 2 + 1$. Pour $a = \frac{1}{2}$, $p_{2,1} = \frac{2}{4} - 1 + 1 = \frac{1}{2}$, ce qui correspond à une matrice dont toutes les lignes valent $\left(\frac{1}{2}\,;\,\frac{1}{2}\right)$. Le résultat est cohérent.

> **Conclusion.** L'expression demandée est $\boxed{2a^2-2a+1}$.`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$p_{1,1} = 0{,}5 \times 0{,}2 + 0{,}3 \times 0{,}3 + 0{,}2 \times 0{,}5 = 0{,}1 + 0{,}09 + 0{,}1 = 0{,}29,$$
$$p_{1,2} = 0{,}5 \times 0{,}5 + 0{,}3 \times 0{,}2 + 0{,}2 \times 0{,}3 = 0{,}25 + 0{,}06 + 0{,}06 = 0{,}37,$$
$$p_{1,3} = 0{,}5 \times 0{,}3 + 0{,}3 \times 0{,}5 + 0{,}2 \times 0{,}2 = 0{,}15 + 0{,}15 + 0{,}04 = 0{,}34.$$
Donc $P_1 = (0{,}29\,;\,0{,}37\,;\,0{,}34)$.

**Étape 2 — Calculer le premier coefficient de $P_2 = P_1A$.**
$$p_{2,1} = 0{,}29 \times 0{,}2 + 0{,}37 \times 0{,}3 + 0{,}34 \times 0{,}5 = 0{,}058 + 0{,}111 + 0{,}17 = 0{,}339.$$

**Étape 3 — Contrôler.**
On a bien $p_{1,1} + p_{1,2} + p_{1,3} = 0{,}29 + 0{,}37 + 0{,}34 = 1$, donc $P_1$ est un état probabiliste, et $p_{2,1} = 0{,}339$ est compris entre $0$ et $1$.

> **Conclusion.** Le premier coefficient de $P_2$ vaut $\boxed{0{,}339}$.`,
    r`**Étape 1 — Reconnaître la situation.**
Pour un état $j$ fixé, on écrit $p_{n+1,j} = \mathbb{P}(X_{n+1} = j)$. Les événements « $X_n = i$ », pour $i = 1,\dots,r$, forment un système complet d'événements, et l'on connaît les probabilités conditionnelles $\mathbb{P}(X_{n+1} = j \mid X_n = i) = a_{ij}$.

**Étape 2 — Appliquer la formule des probabilités totales.**
La formule des probabilités totales donne alors
$$p_{n+1,j} = \sum_{i=1}^{r} \mathbb{P}(X_n = i)\,\mathbb{P}(X_{n+1} = j \mid X_n = i) = \sum_{i=1}^{r} p_{n,i}\,a_{ij}.$$
Le membre de droite est exactement le coefficient d'indice $j$ de $P_nA$, d'où $P_{n+1} = P_nA$.

**Étape 3 — Conclure.**
L'outil utilisé est la formule des probabilités totales.

> **Conclusion.** La démonstration repose sur la formule des probabilités totales : la réponse est « probabilités totales ».`,
  ],
  "exp-graphes-markov-p4-s5": [
    r`**Étape 1 — Relire le corollaire de stabilité.**
Le corollaire affirme que si $P$ est un état probabiliste et $A$ une matrice stochastique, alors $PA$ est encore un état probabiliste. Une matrice stochastique est une matrice à coefficients positifs ou nuls dont chaque ligne somme à $1$.

**Étape 2 — Éliminer les distracteurs.**
La proposition B décrit des matrices dont les colonnes somment à $1$ : ce n'est pas la bonne condition, car dans le calcul de la somme ce sont les lignes de $A$ qui interviennent. La proposition C évoque l'inversibilité, hors sujet. La proposition D ajoute une condition de symétrie qui n'est pas demandée. Seule la proposition A donne les deux conditions de la définition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « ses coefficients sont positifs et chaque ligne de $A$ somme à $1$ ».`,
    r`**Étape 1 — Rappeler le corollaire.**
Si $P$ est un état probabiliste et $A$ une matrice stochastique, alors $PA$ est encore un état probabiliste. En effet, ses coefficients sont positifs ou nuls et la somme de ses coefficients vaut $1$.

**Étape 2 — Détail du calcul de la somme.**
On écrit $\sum_{j=1}^{r}(PA)_j = \sum_{j=1}^{r}\sum_{i=1}^{r} p_i a_{ij} = \sum_{i=1}^{r} p_i \sum_{j=1}^{r} a_{ij} = \sum_{i=1}^{r} p_i = 1$. Les échanges de sommes sont licites car tous les nombres sont positifs ou nuls.

**Étape 3 — Conclure.**
L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai » : le produit $PA$ est encore un état probabiliste.`,
    r`**Étape 1 — Écrire le premier coefficient de $PA$.**
Pour une matrice ligne $P$ et une matrice $A$, le premier coefficient s'obtient avec la première colonne de $A$ :
$$(PA)_1 = p_1a_{11} + p_2a_{21}.$$

**Étape 2 — Calculer.**
$$(PA)_1 = 0{,}4 \times 0{,}75 + 0{,}6 \times 0{,}5 = 0{,}3 + 0{,}3 = 0{,}6.$$

**Étape 3 — Vérifier la stabilité.**
Le second coefficient vaut $0{,}4 \times 0{,}25 + 0{,}6 \times 0{,}5 = 0{,}1 + 0{,}3 = 0{,}4$. On a $PA = (0{,}6\,;\,0{,}4)$ : coefficients positifs et somme $0{,}6 + 0{,}4 = 1$, donc $PA$ est bien un état probabiliste.

> **Conclusion.** Le premier coefficient vaut $\boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier la positivité (proposition A).**
Chaque coefficient $(PA)_j = \sum_{i=1}^{r} p_i a_{ij}$ est une somme de produits de nombres positifs ou nuls, puisque $P$ est un état probabiliste et $A$ est stochastique. Donc $(PA)_j \ge 0$ : la proposition A est vraie.

**Étape 2 — Vérifier la factorisation (proposition B).**
En développant $\sum_{j=1}^{r}(PA)_j$ et en intervertissant les deux sommes, on regroupe les termes en $p_i$ : $\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i\left(\sum_{j=1}^{r} a_{ij}\right)$. La proposition B est vraie.

**Étape 3 — Vérifier C et D.**
La proposition C est fausse : ce sont les lignes de $A$ qui somment à $1$, pas les colonnes. Comme $\sum_{j=1}^{r} a_{ij} = 1$ pour chaque $i$, on obtient $\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i = 1$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les coefficients de $PA$ sont positifs ou nuls, car ce sont des sommes de produits de nombres positifs ou nuls. », la proposition B : « On peut écrire $\sum_{j=1}^{r} (PA)_j = \sum_{i=1}^{r} p_i \left(\sum_{j=1}^{r} a_{ij}\right)$. » et la proposition D : « On obtient $\sum_{j=1}^{r} (PA)_j = \sum_{i=1}^{r} p_i = 1$. ».`,
    r`**Étape 1 — Situation dans le calcul.**
On calcule la somme des coefficients de $PA$ :
$$\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i \left(\sum_{j=1}^{r} a_{ij}\right).$$
Le terme entre parenthèses est la somme de la ligne $i$ de la matrice $A$.

**Étape 2 — Utiliser la définition de matrice stochastique.**
Comme $A$ est stochastique, chaque ligne de $A$ somme à $1$ : $\sum_{j=1}^{r} a_{ij} = 1$ pour tout $i$. On remplace donc $\sum_{j=1}^{r} a_{ij}$ par $1$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A confond avec la somme de $P$ : c'est bien $\sum_i p_i = 1$, mais ce n'est pas ce qui remplace la somme sur $j$. La proposition B parle des colonnes de $A$, qui ne somment pas à $1$ en général. La proposition D est absurde, les coefficients étant positifs.

> **Conclusion.** La bonne réponse est la proposition C : « par $1$, car chaque ligne de $A$ somme à $1$ ».`,
    r`**Étape 1 — Calculer $(PA)_3$.**
Le troisième coefficient utilise la troisième colonne de $A$ :
$$(PA)_3 = 0{,}1 \times 0{,}2 + 0{,}2 \times 0{,}2 + 0{,}7 \times 0{,}5 = 0{,}02 + 0{,}04 + 0{,}35 = 0{,}41.$$

**Étape 2 — Calculer les deux autres coefficients.**
$$(PA)_1 = 0{,}1 \times 0{,}5 + 0{,}2 \times 0{,}2 + 0{,}7 \times 0{,}1 = 0{,}05 + 0{,}04 + 0{,}07 = 0{,}16,$$
$$(PA)_2 = 0{,}1 \times 0{,}3 + 0{,}2 \times 0{,}6 + 0{,}7 \times 0{,}4 = 0{,}03 + 0{,}12 + 0{,}28 = 0{,}43.$$

**Étape 3 — Contrôler la somme.**
On vérifie $0{,}16 + 0{,}43 + 0{,}41 = 1$. Conformément au corollaire de stabilité, $PA = (0{,}16\,;\,0{,}43\,;\,0{,}41)$ est un état probabiliste.

> **Conclusion.** On obtient $(PA)_3 = \boxed{0{,}41}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une matrice est stochastique si tous ses coefficients sont positifs ou nuls et si chacune de ses lignes somme à $1$.

**Étape 2 — Tester chaque matrice.**
A : $0{,}5+0{,}5=1$ et $0{,}2+0{,}8=1$, coefficients positifs : elle est stochastique. B : la deuxième ligne donne $0{,}1+0{,}8=0{,}9 \ne 1$ : elle n'est pas stochastique. C : $0{,}3+0{,}7=1$ et $0{,}9+0{,}1=1$ : elle est stochastique. D : $1+0=1$ et $0{,}5+0{,}5=1$ : elle est stochastique.

**Étape 3 — Conclure.**
La seule matrice qui ne vérifie pas la condition est la matrice de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}1 & 0{,}8 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $PA$.**
$$P_1 = PA = \begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix}\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}5 \times 0{,}6 + 0{,}5 \times 0{,}2 & 0{,}5 \times 0{,}4 + 0{,}5 \times 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}.$$

**Étape 2 — Vérifier les propositions A, B et C.**
$PA = (0{,}4\,;\,0{,}6)$ : ses coefficients sont positifs et leur somme vaut $0{,}4+0{,}6=1$, donc c'est un état probabiliste (A et B vraies) et $(PA)_1 = 0{,}4$ (C vraie).

**Étape 3 — Éliminer la proposition D.**
La symétrie de $A$ n'intervient pas dans le corollaire de stabilité : une matrice stochastique non symétrique donne tout de même un état probabiliste. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $PA$ est un état probabiliste. », la proposition B : « La somme des coefficients de $PA$ vaut $1$. » et la proposition C : « $(PA)_1 = 0{,}4$ ».`,
    r`**Étape 1 — Écrire la condition sur la deuxième ligne.**
La première ligne de $A$ somme déjà à $0{,}5+0{,}5=1$. Pour que $A$ soit stochastique, il faut aussi que la deuxième ligne somme à $1$, et que tous les coefficients soient positifs ou nuls.

**Étape 2 — Résoudre l'équation.**
$$x + 0{,}8 = 1 \iff x = 1 - 0{,}8 = 0{,}2.$$

**Étape 3 — Vérifier.**
La valeur $x = 0{,}2$ appartient bien à $[0,1]$. La matrice obtenue $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ a des coefficients positifs et ses deux lignes somment à $1$ : elle est stochastique.

> **Conclusion.** On a $\boxed{x = 0{,}2}$.`,
    r`**Étape 1 — Écrire $(PA)_1$.**
Avec $P = (p\,;\,1-p)$ et $A = \begin{pmatrix} \frac{2}{3} & \frac{1}{3} \\ \frac{1}{6} & \frac{5}{6} \end{pmatrix}$ :
$$(PA)_1 = p \times \frac{2}{3} + (1-p) \times \frac{1}{6} = \frac{2p}{3} + \frac{1}{6} - \frac{p}{6} = \frac{4p + 1 - p}{6} = \frac{3p+1}{6}.$$

**Étape 2 — Multiplier par $6$.**
$$6(PA)_1 = 3p+1.$$

**Étape 3 — Vérifier sur deux valeurs.**
Pour $p = 0$, $(PA)_1 = \frac{1}{6}$ donc $6(PA)_1 = 1 = 3 \times 0 + 1$. Pour $p = 1$, $(PA)_1 = \frac{2}{3}$ donc $6(PA)_1 = 4 = 3 \times 1 + 1$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{3p+1}$.`,
    r`**Étape 1 — Écrire $(PA)_1$ en fonction de $p$.**
Avec $P = (p\,;\,1-p)$ et $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ :
$$(PA)_1 = 0{,}5p + 0{,}1(1-p) = 0{,}5p + 0{,}1 - 0{,}1p = 0{,}1 + 0{,}4p.$$

**Étape 2 — Résoudre l'équation.**
L'énoncé donne $(PA)_1 = 0{,}26$, donc
$$0{,}1 + 0{,}4p = 0{,}26 \iff 0{,}4p = 0{,}16 \iff p = \frac{0{,}16}{0{,}4} = 0{,}4.$$

**Étape 3 — Vérifier.**
Pour $p = 0{,}4$, $P = (0{,}4\,;\,0{,}6)$ est bien un état probabiliste et $(PA)_1 = 0{,}5 \times 0{,}4 + 0{,}1 \times 0{,}6 = 0{,}2 + 0{,}06 = 0{,}26$. Le résultat convient.

> **Conclusion.** On obtient $\boxed{p = 0{,}4}$.`,
    r`**Étape 1 — Rappeler les deux conditions.**
Une matrice est stochastique si ses coefficients sont positifs ou nuls et si chacune de ses lignes somme à $1$. On examine les quatre matrices.

**Étape 2 — Tester les lignes.**
A : chaque ligne vaut $(0{,}5\,;\,0{,}5)$, de somme $1$ : stochastique. B : $0{,}7+0{,}3=1$ et $0{,}2+0{,}8=1$ : stochastique. C : la deuxième ligne donne $0{,}5+0{,}6=1{,}1 \ne 1$ : non stochastique. D : les lignes somment à $1$ ($1{,}2-0{,}2=1$ et $0{,}3+0{,}7=1$), mais le coefficient $-0{,}2$ est négatif : ce n'est pas une matrice stochastique.

**Étape 3 — Conclure.**
La proposition D est le piège classique : la somme des lignes vaut $1$, mais la positivité des coefficients n'est pas respectée.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ » et la proposition B : « $\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$p_{1,1} = 0{,}3 \times 0{,}8 + 0{,}7 \times 0{,}4 = 0{,}24 + 0{,}28 = 0{,}52,$$
$$p_{1,2} = 0{,}3 \times 0{,}2 + 0{,}7 \times 0{,}6 = 0{,}06 + 0{,}42 = 0{,}48.$$
Donc $P_1 = (0{,}52\,;\,0{,}48)$, qui est bien un état probabiliste.

**Étape 2 — Calculer $P_2 = P_1A$.**
$$p_{2,1} = 0{,}52 \times 0{,}8 + 0{,}48 \times 0{,}4 = 0{,}416 + 0{,}192 = 0{,}608.$$

**Étape 3 — Contrôler.**
Le second coefficient vaut $0{,}52 \times 0{,}2 + 0{,}48 \times 0{,}6 = 0{,}104 + 0{,}288 = 0{,}392$, et $0{,}608 + 0{,}392 = 1$ : la stabilité de la somme est respectée.

> **Conclusion.** On obtient $p_{2,1} = \boxed{0{,}608}$.`,
    r`**Étape 1 — Écrire $(PA)_1$.**
Avec $P = (p\,;\,1-p)$ et $A = \begin{pmatrix} \frac{1}{4} & \frac{3}{4} \\ \frac{3}{4} & \frac{1}{4} \end{pmatrix}$ :
$$(PA)_1 = p \times \frac{1}{4} + (1-p) \times \frac{3}{4} = \frac{p}{4} + \frac{3}{4} - \frac{3p}{4} = \frac{3 - 2p}{4}.$$

**Étape 2 — Multiplier par $4$.**
$$4(PA)_1 = 3 - 2p.$$

**Étape 3 — Vérifier.**
Pour $p = 0$, $(PA)_1 = \frac{3}{4}$ et $4(PA)_1 = 3 = 3-0$. Pour $p = 1$, $(PA)_1 = \frac{1}{4}$ et $4(PA)_1 = 1 = 3-2$. Pour $p = \frac{1}{2}$, $4(PA)_1 = 2$, ce qui correspond à la moyenne des coefficients $\frac{1}{4}$ et $\frac{3}{4}$, soit $\frac{1}{2}$ : cohérent.

> **Conclusion.** L'expression demandée est $\boxed{3-2p}$.`,
    r`**Étape 1 — Relier le corollaire aux probabilités.**
Le corollaire affirme que pour un état probabiliste $P$ et une matrice stochastique $A$, le produit $PA$ est encore un état probabiliste. Ses coefficients sont positifs et leur somme vaut $1$.

**Étape 2 — Identifier la formule sous-jacente.**
Le calcul $(PA)_j = \sum_{i=1}^{r} p_i a_{ij}$ exprime la probabilité de l'état $j$ à l'étape suivante en décomposant selon l'état $i$ occupé à l'étape précédente : c'est exactement la formule des probabilités totales, avec les événements « être en $i$ » comme système complet.

**Étape 3 — Répondre.**
La traduction matricielle en question est donc celle de la formule des probabilités totales.

> **Conclusion.** La réponse est « probabilités totales » : la stabilité de la somme traduit la formule des probabilités totales.`,
    r`**Étape 1 — Rappeler ce qu'est un état probabiliste.**
Pour que $PA$ soit un état probabiliste, il faut deux conditions : tous ses coefficients sont positifs ou nuls, et la somme de ses coefficients vaut $1$. La positivité ne suffit donc pas.

**Étape 2 — Analyser le raisonnement de l'élève.**
L'élève vérifie seulement la positivité des coefficients. Or un produit de $P$ par une matrice à coefficients positifs dont les lignes ne somment pas à $1$ peut avoir une somme différente de $1$. Il manque la vérification de la somme.

**Étape 3 — Éliminer les distracteurs.**
La proposition A est fausse car la positivité n'entraîne pas somme $=1$. La proposition C est fausse : la symétrie de $A$ n'a aucun rôle. La proposition D est fausse : l'inversibilité n'intervient pas dans la définition d'un état probabiliste. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il faut aussi vérifier que la somme des coefficients de $PA$ vaut $1$. ».`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$p_{1,1} = 0{,}2 \times 0{,}25 + 0{,}5 \times 0{,}1 + 0{,}3 \times 0{,}5 = 0{,}05 + 0{,}05 + 0{,}15 = 0{,}25,$$
$$p_{1,2} = 0{,}2 \times 0{,}5 + 0{,}5 \times 0{,}3 + 0{,}3 \times 0{,}2 = 0{,}1 + 0{,}15 + 0{,}06 = 0{,}31,$$
$$p_{1,3} = 0{,}2 \times 0{,}25 + 0{,}5 \times 0{,}6 + 0{,}3 \times 0{,}3 = 0{,}05 + 0{,}3 + 0{,}09 = 0{,}44.$$
Donc $P_1 = (0{,}25\,;\,0{,}31\,;\,0{,}44)$, de somme $1$.

**Étape 2 — Calculer $p_{2,1}$.**
$$p_{2,1} = 0{,}25 \times 0{,}25 + 0{,}31 \times 0{,}1 + 0{,}44 \times 0{,}5 = 0{,}0625 + 0{,}031 + 0{,}22 = 0{,}3135.$$

**Étape 3 — Vérifier.**
La somme des coefficients de $P_1$ vaut $0{,}25+0{,}31+0{,}44=1$, donc $P_1$ est un état probabiliste et le produit $P_2 = P_1A$ en est encore un. La valeur $0{,}3135$ est comprise entre $0$ et $1$.

> **Conclusion.** Le premier coefficient de $P_2$ vaut $\boxed{0{,}3135}$.`,
    r`**Étape 1 — Écrire $(PA)_1$.**
Avec $P = (p\,;\,1-p)$ et $A = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \\ \frac{2}{3} & \frac{1}{3} \end{pmatrix}$ :
$$(PA)_1 = p \times \frac{1}{3} + (1-p) \times \frac{2}{3} = \frac{p + 2 - 2p}{3} = \frac{2 - p}{3}.$$

**Étape 2 — Multiplier par $3$.**
$$3(PA)_1 = 2 - p.$$

**Étape 3 — Vérifier.**
Pour $p = 0$, $(PA)_1 = \frac{2}{3}$ et $3(PA)_1 = 2 = 2-0$. Pour $p = 1$, $(PA)_1 = \frac{1}{3}$ et $3(PA)_1 = 1 = 2-1$. La formule est cohérente sur tout l'intervalle $[0,1]$.

> **Conclusion.** L'expression demandée est $\boxed{2-p}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est l'énoncé du corollaire de stabilité : si $P$ est un état probabiliste et $A$ une matrice stochastique, alors $PA$ est encore un état probabiliste. La proposition A est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Le coefficient d'indice $j$ du produit $PA$ est le produit de la ligne $P$ par la colonne $j$ de $A$, soit $(PA)_j = \sum_{i=1}^{r} p_i a_{ij}$ : la proposition C est vraie. En sommant sur $j$ et en intervertissant les sommes, on obtient $\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i\sum_{j=1}^{r} a_{ij}$ : la proposition D est vraie.

**Étape 3 — Éliminer la proposition B.**
Si $A$ n'est pas stochastique, rien ne garantit que la somme des coefficients de $PA$ vaut $1$ : par exemple, avec $P = (0{,}5\,;\,0{,}5)$ et une matrice dont les lignes somment à $0{,}5$, on obtient une somme de $0{,}5$. La proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout état probabiliste $P$ et toute matrice stochastique $A$, $PA$ est un état probabiliste. », la proposition C : « Les coefficients de $PA$ s'écrivent $(PA)_j = \sum_{i=1}^{r} p_i a_{ij}$. » et la proposition D : « Pour toute matrice stochastique $A$, $\sum_{j=1}^{r}(PA)_j = \sum_{i=1}^{r} p_i \sum_{j=1}^{r} a_{ij}$. ».`,
    r`**Étape 1 — Calculer $PA$.**
$$(PA)_1 = 0{,}8 \times 0{,}7 + 0{,}2 \times 0{,}3 = 0{,}56 + 0{,}06 = 0{,}62,$$
$$(PA)_2 = 0{,}8 \times 0{,}2 + 0{,}2 \times 0{,}8 = 0{,}16 + 0{,}16 = 0{,}32.$$
Donc $PA = (0{,}62\,;\,0{,}32)$.

**Étape 2 — Somme des coefficients.**
La somme vaut $0{,}62 + 0{,}32 = 0{,}94$.

**Étape 3 — Interpréter.**
Cette somme est différente de $1$ : $PA$ n'est pas un état probabiliste. Cela ne contredit pas le corollaire, car $A$ n'est pas stochastique : ses lignes somment à $0{,}9$ et $1{,}1$, et non à $1$. C'est bien la condition sur les lignes qui compte.

> **Conclusion.** La somme des coefficients de $PA$ vaut $\boxed{0{,}94}$.`,
  ],
  "exp-graphes-markov-p4-s6": [
    r`**Étape 1 — Écrire le coefficient $(A^2)_{11}$.**
Le coefficient $(A^2)_{11}$ est le produit de la première ligne de $A$ par la première colonne de $A$ :
$$(A^2)_{11} = a_{11}a_{11} + a_{12}a_{21}.$$

**Étape 2 — Calculer.**
$$(A^2)_{11} = 0{,}6 \times 0{,}6 + 0{,}4 \times 0{,}3 = 0{,}36 + 0{,}12 = 0{,}48.$$

**Étape 3 — Vérifier la stabilité.**
Le calcul complet donne $A^2 = \begin{pmatrix} 0{,}48 & 0{,}52 \\ 0{,}39 & 0{,}61 \end{pmatrix}$. Les lignes somment à $0{,}48+0{,}52=1$ et $0{,}39+0{,}61=1$ : $A^2$ est bien stochastique.

> **Conclusion.** On obtient $(A^2)_{11} = \boxed{0{,}48}$.`,
    r`**Étape 1 — Interpréter les coefficients de $A$.**
Le coefficient $a_{ij}$ de $A$ est la probabilité de passer de l'état $i$ à l'état $j$ en une étape. En multipliant les matrices, le coefficient $(A^2)_{ij}$ additionne les probabilités de tous les trajets de $i$ à $j$ passant par un état intermédiaire, donc en deux étapes.

**Étape 2 — Généraliser à $k$ étapes.**
Par récurrence, $(A^k)_{ij}$ est la probabilité d'aller de $i$ à $j$ en $k$ étapes : c'est vrai pour $k=1$, et le passage de $k$ à $k+1$ décompose le trajet selon l'état occupé à l'étape $k$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A ne décrit que le cas $k=1$, pas $k$ quelconque. La proposition C confond probabilité et nombre de chemins : $(A^k)_{ij}$ est une probabilité, pas un comptage. La proposition D n'a pas de sens : $A^k$ est toujours stochastique.

> **Conclusion.** La bonne réponse est la proposition B : « La probabilité d'aller de l'état $i$ à l'état $j$ en $k$ étapes. ».`,
    r`**Étape 1 — Cas $k = 1$.**
La matrice $A$ est stochastique par hypothèse : ses coefficients sont positifs ou nuls et chaque ligne somme à $1$.

**Étape 2 — Hérédité.**
Supposons $A^k$ stochastique. La ligne $i$ de $A^{k+1} = A^kA$ a pour somme
$$\sum_{j=1}^{r}\sum_{\ell=1}^{r}(A^k)_{i\ell}\,a_{\ell j} = \sum_{\ell=1}^{r}(A^k)_{i\ell}\sum_{j=1}^{r} a_{\ell j} = \sum_{\ell=1}^{r}(A^k)_{i\ell} = 1.$$
Les coefficients de $A^{k+1}$ sont positifs ou nuls comme sommes de produits de nombres positifs ou nuls. Donc $A^{k+1}$ est stochastique, et la propriété est vraie pour tout $k \ge 1$.

**Étape 3 — Éliminer les distracteurs.**
Les propositions A, B et D sont contredites par cette démonstration : la stabilité vaut pour tout $k \ge 1$, sans condition de parité ni d'identité.

> **Conclusion.** La bonne réponse est la proposition C : « Elle est stochastique pour tout entier $k \ge 1$. ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
La propriété énoncée affirme que toute puissance $A^k$ ($k \in \mathbb{N}^*$) d'une matrice stochastique est encore stochastique. En particulier, $A^2$ est stochastique. Les propositions A et C sont vraies.

**Étape 2 — Vérifier la proposition B.**
Le coefficient $(A^2)_{ij}$ vaut $\sum_{\ell} a_{i\ell}a_{\ell j}$ : il additionne les probabilités des trajets de $i$ à $j$ passant par un état intermédiaire $\ell$ à l'étape $1$, c'est-à-dire la probabilité d'aller de $i$ à $j$ en deux étapes. La proposition B est vraie.

**Étape 3 — Éliminer la proposition D.**
Chaque ligne de $A^2$ somme à $1$, donc la somme de tous les coefficients de $A^2$ vaut $r$ (une somme de $r$ lignes valant chacune $1$), et non $r^2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $k \ge 1$, la matrice $A^k$ est stochastique. », la proposition B : « Le coefficient $(A^2)_{ij}$ est la probabilité d'aller de $i$ à $j$ en deux étapes. » et la proposition C : « Si $A$ est stochastique, alors $A^2$ l'est aussi. ».`,
    r`**Étape 1 — Énoncer la propriété.**
La propriété du cours affirme que toute puissance $A^k$, pour $k \in \mathbb{N}^*$, d'une matrice stochastique $A$ est encore stochastique. En effet, le coefficient $(A^k)_{ij}$ est la probabilité d'aller de $i$ à $j$ en $k$ étapes, donc la somme des coefficients de chaque ligne vaut $1$, et ces coefficients sont positifs ou nuls.

**Étape 2 — Vérifier sur un exemple.**
Pour $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, on a $A^2 = \begin{pmatrix} 0{,}35 & 0{,}65 \\ 0{,}26 & 0{,}74 \end{pmatrix}$, dont les lignes somment bien à $1$.

**Étape 3 — Conclure.**
Le mot attendu est « stochastique ».

> **Conclusion.** Toute puissance d'une matrice stochastique est encore stochastique : la réponse est « stochastique ».`,
    r`**Étape 1 — Écrire le coefficient $(A^2)_{22}$.**
Le coefficient $(A^2)_{22}$ est le produit de la deuxième ligne de $A$ par la deuxième colonne de $A$ :
$$(A^2)_{22} = a_{21}a_{12} + a_{22}a_{22}.$$

**Étape 2 — Calculer.**
$$(A^2)_{22} = 0{,}2 \times 0{,}5 + 0{,}8 \times 0{,}8 = 0{,}1 + 0{,}64 = 0{,}74.$$

**Étape 3 — Vérifier.**
Le premier coefficient de la deuxième ligne vaut $0{,}2 \times 0{,}5 + 0{,}8 \times 0{,}2 = 0{,}1 + 0{,}16 = 0{,}26$, et $0{,}26 + 0{,}74 = 1$. La deuxième ligne de $A^2$ est donc $(0{,}26\,;\,0{,}74)$, de somme $1$.

> **Conclusion.** On obtient $(A^2)_{22} = \boxed{0{,}74}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}9 \end{pmatrix}\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}9 \end{pmatrix} = \begin{pmatrix} 0{,}64+0{,}02 & 0{,}16+0{,}18 \\ 0{,}08+0{,}09 & 0{,}02+0{,}81 \end{pmatrix} = \begin{pmatrix} 0{,}66 & 0{,}34 \\ 0{,}17 & 0{,}83 \end{pmatrix}.$$

**Étape 2 — Calculer $(A^3)_{11}$.**
$$(A^3)_{11} = (A^2)_{11}a_{11} + (A^2)_{12}a_{21} = 0{,}66 \times 0{,}8 + 0{,}34 \times 0{,}1 = 0{,}528 + 0{,}034 = 0{,}562.$$

**Étape 3 — Vérifier la stabilité.**
La première ligne de $A^3$ se complète par $0{,}66 \times 0{,}2 + 0{,}34 \times 0{,}9 = 0{,}132 + 0{,}306 = 0{,}438$, et $0{,}562 + 0{,}438 = 1$. La matrice $A^3$ est bien stochastique.

> **Conclusion.** On obtient $(A^3)_{11} = \boxed{0{,}562}$.`,
    r`**Étape 1 — Écrire la première ligne de $A^2$.**
Le coefficient $(A^2)_{1j}$ s'obtient en multipliant la première ligne de $A$, $(0{,}4\,;\,0{,}6)$, par la colonne $j$ de $A$ :
$$(A^2)_{11} = 0{,}4 \times 0{,}4 + 0{,}6 \times 0{,}3 = 0{,}16 + 0{,}18 = 0{,}34,$$
$$(A^2)_{12} = 0{,}4 \times 0{,}6 + 0{,}6 \times 0{,}7 = 0{,}24 + 0{,}42 = 0{,}66.$$

**Étape 2 — Conclure pour la première ligne.**
La première ligne de $A^2$ est $(0{,}34\,;\,0{,}66)$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A $(0{,}33\,;\,0{,}67)$ est en fait la deuxième ligne de $A^2$ : $0{,}3 \times 0{,}4 + 0{,}7 \times 0{,}3 = 0{,}33$ et $0{,}3 \times 0{,}6 + 0{,}7 \times 0{,}7 = 0{,}67$. La proposition C oublie d'additionner les produits, la proposition D donne des valeurs sans rapport. De plus $0{,}34+0{,}66=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $(0{,}34\,;\,0{,}66)$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}.$$
Première ligne : $0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}25 = 0{,}375$ et $0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}75 = 0{,}625$. Deuxième ligne : $0{,}25 \times 0{,}5 + 0{,}75 \times 0{,}25 = 0{,}3125$ et $0{,}25 \times 0{,}5 + 0{,}75 \times 0{,}75 = 0{,}6875$.

**Étape 2 — Vérifier les propositions A et B.**
On a bien $A^2 = \begin{pmatrix} 0{,}375 & 0{,}625 \\ 0{,}3125 & 0{,}6875 \end{pmatrix}$ et $(A^2)_{12} = 0{,}625$. Les propositions A et B sont vraies.

**Étape 3 — Éliminer C et D.**
$(A^2)_{21} = 0{,}3125 \ne 0{,}625$, donc C est fausse. Les deux lignes de $A^2$ somment à $1$ et ses coefficients sont positifs : $A^2$ est stochastique, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2 = \begin{pmatrix} 0{,}375 & 0{,}625 \\ 0{,}3125 & 0{,}6875 \end{pmatrix}$ » et la proposition B : « $(A^2)_{12} = 0{,}625$ ».`,
    r`**Étape 1 — Écrire $(A^2)_{21}$.**
Le coefficient $(A^2)_{21}$ est le produit de la deuxième ligne de $A$, $(p\,;\,1-p)$, par la première colonne de $A$, $\begin{pmatrix} \frac{1}{2} \\ p \end{pmatrix}$ :
$$(A^2)_{21} = p \times \frac{1}{2} + (1-p) \times p = \frac{p}{2} + p - p^2 = \frac{3p}{2} - p^2.$$

**Étape 2 — Multiplier par $2$.**
$$2(A^2)_{21} = 3p - 2p^2.$$

**Étape 3 — Vérifier sur deux valeurs.**
Pour $p = 0$, $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 0 & 1 \end{pmatrix}$ et $(A^2)_{21} = 0$, donc $2(A^2)_{21} = 0 = 3 \times 0 - 0$. Pour $p = 1$, $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 1 & 0 \end{pmatrix}$ et $(A^2)_{21} = \frac{1}{2}$, donc $2(A^2)_{21} = 1 = 3 - 2$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{3p-2p^2}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}3 & 0{,}7 \end{pmatrix}\begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}3 & 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}81+0{,}03 & 0{,}09+0{,}07 \\ 0{,}27+0{,}21 & 0{,}03+0{,}49 \end{pmatrix} = \begin{pmatrix} 0{,}84 & 0{,}16 \\ 0{,}48 & 0{,}52 \end{pmatrix}.$$

**Étape 2 — Calculer $(A^3)_{22}$.**
$$(A^3)_{22} = (A^2)_{21}a_{12} + (A^2)_{22}a_{22} = 0{,}48 \times 0{,}1 + 0{,}52 \times 0{,}7 = 0{,}048 + 0{,}364 = 0{,}412.$$

**Étape 3 — Contrôler.**
La deuxième ligne de $A^3$ commence par $0{,}48 \times 0{,}9 + 0{,}52 \times 0{,}3 = 0{,}432 + 0{,}156 = 0{,}588$, et $0{,}588 + 0{,}412 = 1$. La matrice $A^3$ reste stochastique.

> **Conclusion.** On obtient $(A^3)_{22} = \boxed{0{,}412}$.`,
    r`**Étape 1 — Interpréter $(A^2)_{13}$.**
Le coefficient $(A^2)_{13}$ est la probabilité d'aller de l'état $1$ à l'état $3$ en deux étapes. Le trajet passe par un état intermédiaire $\ell \in \{1,2,3\}$ :
$$(A^2)_{13} = a_{11}a_{13} + a_{12}a_{23} + a_{13}a_{33}.$$

**Étape 2 — Calculer.**
$$(A^2)_{13} = 0{,}5 \times 0 + 0{,}5 \times 0{,}3 + 0 \times 0{,}6 = 0 + 0{,}15 + 0 = 0{,}15.$$

**Étape 3 — Vérifier la somme de la première ligne de $A^2$.**
On obtient $(A^2)_{11} = 0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}2 + 0 \times 0 = 0{,}35$ et $(A^2)_{12} = 0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}5 + 0 \times 0{,}4 = 0{,}5$. Alors $0{,}35 + 0{,}5 + 0{,}15 = 1$, ce qui confirme le calcul.

> **Conclusion.** La probabilité demandée vaut $\boxed{0{,}15}$.`,
    r`**Étape 1 — Écrire la somme de la ligne $i$ de $A^{k+1}$.**
Comme $A^{k+1} = A^kA$, le coefficient $(i,j)$ de $A^{k+1}$ vaut $\sum_{\ell}(A^k)_{i\ell}a_{\ell j}$. La somme de la ligne $i$ est donc
$$\sum_{j}\sum_{\ell}(A^k)_{i\ell}a_{\ell j} = \sum_{\ell}(A^k)_{i\ell}\left(\sum_{j} a_{\ell j}\right).$$

**Étape 2 — Identifier l'hypothèse utilisée.**
Le terme $\sum_{j} a_{\ell j}$ est la somme de la ligne $\ell$ de la matrice $A$. C'est l'hypothèse « les lignes de $A$ somment à $1$ » qui permet de le remplacer par $1$. On obtient alors $\sum_{\ell}(A^k)_{i\ell}$, qui vaut $1$ par hypothèse de récurrence.

**Étape 3 — Éliminer les distracteurs.**
Les colonnes de $A$ ne somment pas à $1$ en général (B faux). L'hypothèse sur les lignes de $A^k$ sert ensuite à calculer $\sum_{\ell}(A^k)_{i\ell}$, pas à simplifier $\sum_j a_{\ell j}$ (C faux). L'inversibilité n'intervient pas (D faux).

> **Conclusion.** La bonne réponse est la proposition A : « le fait que les lignes de $A$ somment à $1$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La propriété des puissances affirme que $A^k$ est stochastique pour tout $k \ge 1$ ; en particulier $A^2$ l'est (A vraie). Par définition d'une matrice stochastique, chaque ligne de $A^k$ a une somme égale à $1$ (B vraie).

**Étape 2 — Vérifier la proposition C.**
Le coefficient $(A^3)_{ij}$ est la probabilité d'aller de $i$ à $j$ en trois étapes : c'est l'interprétation de $(A^k)_{ij}$ pour $k=3$. La proposition C est vraie.

**Étape 3 — Éliminer la proposition D.**
La propriété vaut pour tout entier $k \ge 1$, qu'il soit pair ou impair : par exemple $A^3$ est stochastique. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2$ est une matrice stochastique. », la proposition B : « Pour tout entier $k \ge 1$, chaque ligne de $A^k$ a une somme égale à $1$. » et la proposition C : « Le coefficient $(A^3)_{ij}$ est la probabilité d'aller de $i$ à $j$ en trois étapes. ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix} = \begin{pmatrix} \frac{1}{4}+\frac{1}{4} & \frac{1}{4}+\frac{1}{4} \\ \frac{1}{4}+\frac{1}{4} & \frac{1}{4}+\frac{1}{4} \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix} = A.$$

**Étape 2 — Généraliser par récurrence.**
On a $A^1 = A$ et, si $A^k = A$, alors $A^{k+1} = A^kA = A^2 = A$. Par récurrence, $A^k = A$ pour tout $k \ge 1$.

**Étape 3 — Éliminer les distracteurs.**
$A^2 = A \ne I_2$ (donc A fausse) et $A \ne 0$ (donc D fausse). Enfin $A^2 = A \ne \frac{1}{2}A$ (donc C fausse).

> **Conclusion.** La bonne réponse est la proposition B : « $A^k = A$ pour tout $k \ge 1$ ».`,
    r`**Étape 1 — Rappeler ce que signifie « $A^2$ stochastique ».**
Dire que $A^2$ est stochastique signifie que ses coefficients sont positifs ou nuls et que chaque ligne de $A^2$ somme à $1$. Cela n'impose pas que chaque coefficient soit supérieur ou égal à $\frac{1}{2}$ : par exemple, si $A$ est proche de la matrice identité, les coefficients de $A^2$ sont proches de $0$ ou de $1$.

**Étape 2 — Donner un contre-exemple.**
Pour $A = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}1 & 0{,}9 \end{pmatrix}$, stochastique, on a $A^2 = \begin{pmatrix} 0{,}82 & 0{,}18 \\ 0{,}18 & 0{,}82 \end{pmatrix}$ : le coefficient $0{,}18$ est strictement inférieur à $\frac{1}{2}$. L'affirmation de l'élève est donc fausse.

**Étape 3 — Identifier l'erreur et éliminer les distracteurs.**
L'élève confond la condition sur la somme de la ligne (égale à $1$) avec une minoration de chaque coefficient. La proposition D décrit correctement cette erreur. Les propositions A, B et C sont fausses : $A^2$ est bien définie et stochastique, et le problème ne vient pas du choix de l'exposant.

> **Conclusion.** La bonne réponse est la proposition D : « Il confond « la somme des coefficients d'une ligne vaut $1$ » avec « chaque coefficient vaut au moins $\frac{1}{2}$ » : les coefficients sont seulement positifs ou nuls. ».`,
    r`**Étape 1 — Vérifier les propositions A, C et D.**
La propriété des puissances assure que $A^k$ est stochastique pour tout $k \ge 1$ : A est vraie. Les coefficients d'une matrice stochastique sont positifs ou nuls et leur somme par ligne vaut $1$, donc chacun est dans $[0,1]$ : C est vraie. Enfin, $A^kA^m = A^{k+m}$ est la règle de calcul des puissances d'une même matrice : D est vraie.

**Étape 2 — Éliminer la proposition B.**
La réciproque est fausse. Considérons $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ : elle n'est pas stochastique (coefficient négatif), mais $A^2 = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ est stochastique. Ainsi $A^2$ stochastique n'entraîne pas $A$ stochastique.

**Étape 3 — Conclure.**
Seules A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $k \ge 1$, $A^k$ est stochastique. », la proposition C : « Pour tout entier $k \ge 1$, chaque coefficient $(A^k)_{ij}$ appartient à $[0,1]$. » et la proposition D : « Pour tous entiers $k,m \ge 1$, $A^kA^m = A^{k+m}$. ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}6 & 0{,}3 \\ 0{,}2 & 0{,}2 & 0{,}6 \end{pmatrix}^2.$$
Première ligne : $0{,}25+0{,}03+0{,}04 = 0{,}32$, $0{,}15+0{,}18+0{,}04 = 0{,}37$, $0{,}1+0{,}09+0{,}12 = 0{,}31$. Deuxième ligne : $0{,}05+0{,}06+0{,}06 = 0{,}17$, $0{,}03+0{,}36+0{,}06 = 0{,}45$, $0{,}02+0{,}18+0{,}18 = 0{,}38$. Troisième ligne : $0{,}1+0{,}02+0{,}12 = 0{,}24$, $0{,}06+0{,}12+0{,}12 = 0{,}30$, $0{,}04+0{,}06+0{,}36 = 0{,}46$. Chaque ligne somme bien à $1$.

**Étape 2 — Calculer $(A^3)_{23}$.**
$(A^3)_{23}$ est le produit de la deuxième ligne de $A^2$, $(0{,}17\,;\,0{,}45\,;\,0{,}38)$, par la troisième colonne de $A$ :
$$(A^3)_{23} = 0{,}17 \times 0{,}2 + 0{,}45 \times 0{,}3 + 0{,}38 \times 0{,}6 = 0{,}034 + 0{,}135 + 0{,}228 = 0{,}397.$$

**Étape 3 — Vérifier.**
Les deux autres coefficients de la deuxième ligne de $A^3$ valent $(A^3)_{21} = 0{,}17 \times 0{,}5 + 0{,}45 \times 0{,}1 + 0{,}38 \times 0{,}2 = 0{,}085 + 0{,}045 + 0{,}076 = 0{,}206$ et, par coïncidence, $(A^3)_{22} = 0{,}17 \times 0{,}3 + 0{,}45 \times 0{,}6 + 0{,}38 \times 0{,}2 = 0{,}051 + 0{,}27 + 0{,}076 = 0{,}397$. La somme $0{,}206 + 0{,}397 + 0{,}397 = 1$ est bien égale à $1$.

> **Conclusion.** On obtient $(A^3)_{23} = \boxed{0{,}397}$.`,
    r`**Étape 1 — Écrire $(A^2)_{12}$.**
Le coefficient $(A^2)_{12}$ est le produit de la première ligne de $A$, $(p\,;\,1-p)$, par la deuxième colonne de $A$, $\begin{pmatrix} 1-p \\ 0 \end{pmatrix}$ :
$$(A^2)_{12} = p(1-p) + (1-p) \times 0 = p(1-p).$$

**Étape 2 — Développer.**
$$(A^2)_{12} = p - p^2.$$

**Étape 3 — Vérifier.**
Pour $p = 0$, $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $A^2 = I_2$, donc $(A^2)_{12} = 0 = 0 - 0$. Pour $p = 1$, $A = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$ et $(A^2)_{12} = 0 = 1 - 1$. Pour $p = \frac{1}{2}$, $(A^2)_{12} = \frac{1}{4}$, ce qui est cohérent avec $p - p^2 = \frac{1}{2} - \frac{1}{4}$.

> **Conclusion.** L'expression demandée est $\boxed{p-p^2}$.`,
    r`**Étape 1 — Initialisation.**
Pour $k = 1$, $A^1 = A$ est stochastique par hypothèse. La propriété est vraie au rang $1$.

**Étape 2 — Hérédité.**
Supposons $A^k$ stochastique. Les coefficients de $A^{k+1} = A^kA$ sont positifs ou nuls, et la somme de la ligne $i$ de $A^{k+1}$ vaut
$$\sum_{j}\sum_{\ell}(A^k)_{i\ell}a_{\ell j} = \sum_{\ell}(A^k)_{i\ell}\sum_{j} a_{\ell j} = \sum_{\ell}(A^k)_{i\ell} = 1.$$
Ainsi $A^{k+1}$ est stochastique : la propriété est héréditaire.

**Étape 3 — Conclure.**
Par le principe de récurrence, $A^k$ est stochastique pour tout entier $k \ge 1$. Le raisonnement utilisé est donc une récurrence.

> **Conclusion.** La démonstration se fait par récurrence : la réponse est « récurrence ».`,
  ],
  "exp-graphes-markov-p5-s0": [
    r`**Étape 1 — Relire la définition.**
La propriété de Markov affirme que, pour tout $n$, l'état futur $X_{n+1}$ conditionné par tout le passé $(X_0,\dots,X_n)$ a la même loi que conditionné par le seul état présent $X_n$. Autrement dit, le passé n'apporte aucune information supplémentaire.

**Étape 2 — Identifier la bonne proposition.**
La proposition B traduit exactement cette idée : l'état futur dépend uniquement de l'état présent.

**Étape 3 — Éliminer les distracteurs.**
A est trop forte : les états ne sont pas indépendants en général, c'est l'état présent qui résume le passé. C contredit la propriété de Markov, qui oublie les états antérieurs. D décrit une chaîne non homogène, alors que la loi de transition est ici constante.

> **Conclusion.** La bonne réponse est la proposition B : « l'état futur dépend uniquement de l'état présent, le passé n'apporte aucune information supplémentaire ».`,
    r`**Étape 1 — Écrire la condition sur la ligne $1$.**
Depuis l'état $1$, la somme des probabilités de transition vers les trois états vaut $1$ :
$$a_{11}+a_{12}+a_{13}=1.$$

**Étape 2 — Remplacer et calculer.**
On connaît $a_{12}=0{,}3$ et $a_{13}=0{,}55$, donc
$$a_{11}=1-0{,}3-0{,}55=0{,}15.$$

**Étape 3 — Vérifier.**
$0{,}15+0{,}3+0{,}55=1$ et $0{,}15\in[0\,;\,1]$. La probabilité de rester dans l'état $1$ est bien $0{,}15$.

> **Conclusion.** La probabilité de rester dans l'état $1$ est $\boxed{0{,}15}$.`,
    r`**Étape 1 — Rappeler la définition d'une matrice de transition.**
Dans une chaîne de Markov homogène, la matrice $A=(a_{ij})$ rassemble les probabilités de transition $a_{ij}=\mathbb{P}(X_{n+1}=j \mid X_n=i)$. Ses coefficients sont positifs ou nuls et chaque ligne somme à $1$.

**Étape 2 — Identifier le mot attendu.**
Une matrice carrée à coefficients positifs ou nuls dont chaque ligne somme à $1$ est dite stochastique. Le mot qui complète la phrase est donc « stochastique ».

**Étape 3 — Illustrer.**
La matrice $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ est stochastique : $0{,}8+0{,}2=1$ et $0{,}3+0{,}7=1$.

> **Conclusion.** La réponse est « stochastique ».`,
    r`**Étape 1 — Relire le vocabulaire.**
La suite $(X_n)_{n\in\mathbb{N}}$ est indexée par $n=0,1,2,\dots$ : l'entier $n$ repère l'étape d'observation, on parle aussi de l'instant $n$. On note $X_n$ l'état du système à l'étape $n$ et $P_n$ la distribution de $X_n$.

**Étape 2 — Identifier la bonne proposition.**
Le temps $n$ est donc l'indice de l'étape, qui vaut $0,1,2,\dots$ : c'est la proposition C.

**Étape 3 — Éliminer les distracteurs.**
A confond $n$ avec le nombre d'états $r$ de l'espace $S$. B confond le temps avec un compteur de transitions. D confond $n$ avec une probabilité : $n$ est un indice, pas une probabilité.

> **Conclusion.** La bonne réponse est la proposition C : « l'indice de l'étape, qui vaut $0, 1, 2, \ldots$ ».`,
    r`**Étape 1 — Relire la définition de $P_0$.**
La distribution initiale est la matrice ligne $P_0=\big(\mathbb{P}(X_0=1)\ \cdots\ \mathbb{P}(X_0=r)\big)$. Son deuxième coefficient est donc $\mathbb{P}(X_0=2)$.

**Étape 2 — Lire la valeur.**
Ici $P_0=(0{,}2\,;\,0{,}5\,;\,0{,}3)$, donc le deuxième coefficient vaut $0{,}5$.

**Étape 3 — Vérifier.**
La somme des coefficients vaut $0{,}2+0{,}5+0{,}3=1$ : c'est bien un état probabiliste. La probabilité que le système soit dans l'état $2$ au départ est donc $0{,}5$.

> **Conclusion.** La valeur de $\mathbb{P}(X_0=2)$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
Les nombres $a_{ij}=\mathbb{P}(X_{n+1}=j \mid X_n=i)$ sont par définition les probabilités de transition : A est vraie. Une chaîne de Markov homogène se représente par un graphe probabiliste dont les sommets sont les états : B est vraie. L'espace des états $S=\{1,\dots,r\}$ est fini par définition : D est vraie.

**Étape 2 — Réfuter C.**
La distribution initiale $P_0=\big(\mathbb{P}(X_0=1)\ \cdots\ \mathbb{P}(X_0=r)\big)$ est une matrice ligne, de taille $1\times r$, et non une matrice colonne : C est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « les nombres $a_{ij}$ sont appelés probabilités de transition », la proposition B : « toute chaîne de Markov homogène se représente par un graphe probabiliste » et la proposition D : « l'espace des états $S$ est un ensemble fini ».`,
    r`**Étape 1 — Écrire la condition sur la ligne $1$.**
Dans une chaîne de Markov homogène à trois états, chaque ligne de la matrice de transition somme à $1$. Pour la ligne $1$ :
$$a_{11}+a_{12}+a_{13}=1.$$

**Étape 2 — Calculer $a_{11}$.**
On remplace $a_{12}=0{,}25$ et $a_{13}=0{,}5$ :
$$a_{11}=1-0{,}25-0{,}5=0{,}25.$$

**Étape 3 — Vérifier.**
$0{,}25+0{,}25+0{,}5=1$ et $a_{11}\ge 0$. La ligne $1$ est bien une distribution de probabilités.

> **Conclusion.** La valeur de $a_{11}$ est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Relire la définition de la distribution initiale.**
La distribution initiale de la chaîne $(X_n)$ est la matrice ligne des probabilités des différents états à l'étape $0$ :
$$P_0=\big(\mathbb{P}(X_0=1)\ \cdots\ \mathbb{P}(X_0=r)\big).$$

**Étape 2 — Identifier la bonne proposition.**
C'est exactement la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B est fausse : la première ligne de $A$ donne les probabilités de transition depuis l'état $1$, pas la distribution au départ. C décrit la matrice de transition elle-même. D est fausse : $P_0$ décrit l'étape $0$, pas une étape quelconque $n$.

> **Conclusion.** La bonne réponse est la proposition A : « la matrice ligne $\big(\mathbb{P}(X_0=1)\ \cdots\ \mathbb{P}(X_0=r)\big)$ ».`,
    r`**Étape 1 — Écrire la distribution initiale.**
Si le système démarre de façon certaine dans l'état $2$ parmi trois états, alors $\mathbb{P}(X_0=2)=1$ et $\mathbb{P}(X_0=1)=\mathbb{P}(X_0=3)=0$. Donc
$$P_0=E_2=(0\,;\,1\,;\,0).$$

**Étape 2 — Compter les coefficients nuls.**
Les coefficients de $P_0$ sont $0$, $1$ et $0$ : il y en a deux qui sont nuls (le premier et le troisième).

**Étape 3 — Vérifier.**
La somme vaut $0+1+0=1$ : $P_0$ est bien un état probabiliste. Le nombre de coefficients nuls vaut $2$.

> **Conclusion.** Le nombre de coefficients nuls de $P_0$ est $\boxed{2}$.`,
    r`**Étape 1 — Relire la définition de $E_s$.**
L'état certain $E_s$ est la matrice ligne ayant un $1$ en position $s$ et des $0$ ailleurs. Si le système démarre de façon certaine dans l'état $s$, alors $\mathbb{P}(X_0=s)=1$ et $\mathbb{P}(X_0=i)=0$ pour $i\ne s$, donc $P_0=E_s$.

**Étape 2 — Répondre.**
L'égalité $P_0=E_s$ est donc vraie : la réponse est « oui ».

**Étape 3 — Illustrer.**
Pour trois états et un départ certain dans l'état $2$, $P_0=E_2=(0\,;\,1\,;\,0)$ : le $1$ est bien en position $2$.

> **Conclusion.** La réponse est « oui » : un départ certain de l'état $s$ donne $P_0=E_s$.`,
    r`**Étape 1 — Écrire la condition sur la ligne $2$.**
Depuis l'état $2$, les probabilités de transition vers les trois états somment à $1$ :
$$a_{21}+a_{22}+a_{23}=1.$$

**Étape 2 — Calculer $a_{23}$.**
On remplace $a_{21}=0{,}4$ et $a_{22}=0{,}35$ :
$$a_{23}=1-0{,}4-0{,}35=0{,}25.$$

**Étape 3 — Vérifier.**
$0{,}4+0{,}35+0{,}25=1$ et $0{,}25\ge 0$ : la ligne $2$ est bien une distribution de probabilités.

> **Conclusion.** La valeur de $a_{23}$ est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Interpréter le conditionnement.**
L'événement « $X_0=i_0,\dots,X_n=i$ » signifie que le système a suivi un passé précis et se trouve dans l'état $i$ à l'étape $n$. L'égalité dit que la probabilité d'aller en $j$ à l'étape $n+1$ est la même que l'on connaisse tout ce passé ou seulement l'état présent $i$.

**Étape 2 — Identifier la bonne proposition.**
Cela signifie que le futur ne dépend que de l'état présent et que le passé n'apporte rien de plus : c'est la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : le futur dépend bien de l'état présent. B est fausse : $a_{ij}$ ne dépend pas des états antérieurs, justement. C est fausse : les états ne sont pas indépendants, la propriété de Markov ne dit pas cela.

> **Conclusion.** La bonne réponse est la proposition D : « le futur ne dépend que de l'état présent, le passé n'apporte rien de plus ».`,
    r`**Étape 1 — Traduire les hypothèses sur les lignes.**
Pour une chaîne à deux états, la ligne $1$ donne $a_{11}=1-a_{12}=1-p$, et la ligne $2$ donne $a_{22}=1-a_{21}=1-3p$.

**Étape 2 — Utiliser la relation $a_{11}=a_{22}+0{,}1$.**
On obtient
$$1-p=(1-3p)+0{,}1, \qquad\text{soit}\qquad 2p=0{,}1.$$
Donc $p=\dfrac{0{,}1}{2}=0{,}05$.

**Étape 3 — Vérifier.**
Pour $p=0{,}05$ : $a_{12}=0{,}05$, $a_{11}=0{,}95$, $a_{21}=0{,}15$, $a_{22}=0{,}85$. On a bien $a_{11}=0{,}85+0{,}1=0{,}95$ et chaque ligne somme à $1$.

> **Conclusion.** La valeur de $p$ est $\boxed{0{,}05}$.`,
    r`**Étape 1 — Écrire la condition sur la ligne $1$.**
Depuis l'état $1$, les probabilités de transition vers les trois états somment à $1$ :
$$a_{11}+a_{12}+a_{13}=1.$$

**Étape 2 — Remplacer en fonction de $p$.**
On sait $a_{12}=p$ et $a_{13}=2p$, donc
$$a_{11}=1-p-2p=1-3p.$$

**Étape 3 — Préciser le domaine.**
Pour que tous les coefficients soient des probabilités, il faut $p\ge 0$, $2p\ge 0$ et $1-3p\ge 0$, donc $0\le p\le \dfrac{1}{3}$. Sur ce domaine, $a_{11}=1-3p\in[0\,;\,1]$ et la ligne $1$ somme bien à $1$.

> **Conclusion.** On a $a_{11}=\boxed{1-3p}$.`,
    r`**Étape 1 — Relire la propriété de Markov.**
La propriété de Markov affirme que, pour tous $n$ et tous états $i,j$ tels que $\mathbb{P}(X_n=i)>0$ :
$$\mathbb{P}(X_{n+1}=j \mid X_0=i_0,\dots,X_n=i)=\mathbb{P}(X_{n+1}=j \mid X_n=i).$$
C'est l'égalité de la proposition B.

**Étape 2 — Éliminer les distracteurs.**
A est fausse : elle exprimerait que $X_{n+1}$ est indépendant de $X_n$, ce qui n'est pas la propriété de Markov. C est fausse : l'homogénéité impose au contraire que $a_{ij}$ ne dépende pas de $n$. D est fausse : le membre de droite ne fait pas intervenir l'état initial $i_0$.

**Étape 3 — Conclure.**
L'égalité qui caractérise la propriété de Markov est celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{P}(X_{n+1}=j \mid X_0=i_0,\dots,X_n=i)=\mathbb{P}(X_{n+1}=j \mid X_n=i)$ ».`,
    r`**Étape 1 — Écrire la condition sur la ligne $3$.**
Dans une chaîne de Markov homogène à quatre états, chaque ligne de la matrice de transition somme à $1$. Pour la ligne $3$ :
$$a_{31}+a_{32}+a_{33}+a_{34}=1.$$

**Étape 2 — Remplacer et résoudre.**
On obtient
$$x+2x+3x+0{,}4=1, \qquad\text{soit}\qquad 6x=0{,}6,$$
donc $x=0{,}1$.

**Étape 3 — Vérifier.**
Alors $a_{31}=0{,}1$, $a_{32}=0{,}2$, $a_{33}=0{,}3$ et $a_{34}=0{,}4$. La somme vaut $0{,}1+0{,}2+0{,}3+0{,}4=1$ et tous les coefficients sont dans $[0\,;\,1]$.

> **Conclusion.** La valeur de $x$ est $\boxed{0{,}1}$.`,
    r`**Étape 1 — Exprimer tous les coefficients en fonction de $p$.**
La ligne $1$ donne $a_{11}=1-a_{12}=1-(0{,}2+p)=0{,}8-p$. La ligne $2$ donne $a_{22}=1-a_{21}=1-3p$.

**Étape 2 — Utiliser la relation $a_{11}=a_{22}+0{,}3$.**
On obtient
$$0{,}8-p=(1-3p)+0{,}3, \qquad\text{soit}\qquad 2p=0{,}5.$$
Donc $p=\dfrac{0{,}5}{2}=0{,}25$.

**Étape 3 — Vérifier.**
Pour $p=0{,}25$ : $a_{12}=0{,}45$, $a_{11}=0{,}55$, $a_{21}=0{,}75$ et $a_{22}=0{,}25$. On a bien $a_{11}=0{,}25+0{,}3=0{,}55$, et $0{,}55+0{,}45=1$, $0{,}75+0{,}25=1$.

> **Conclusion.** La valeur de $p$ est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, pour tous $n$ et tous états $i,j$ tels que $\mathbb{P}(X_n=i)>0$, $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$ : A est vraie. L'homogénéité et la propriété de Markov disent que $a_{ij}$ ne dépend ni de $n$ ni des états antérieurs : B est vraie.

**Étape 2 — Vérifier C.**
La distribution de $X_n$ est par définition la matrice ligne des probabilités $\mathbb{P}(X_n=i)$ pour $i=1,2,3$ : C est vraie.

**Étape 3 — Réfuter D.**
La ligne $i$ de $A$ somme à $1$, pas à $3$. Une matrice à trois lignes a une somme totale de coefficients égale à $3$, mais chaque ligne prise séparément somme à $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $n$ et tous états $i,j$ tels que $\mathbb{P}(X_n=i)>0$, $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$ », la proposition B : « les nombres $a_{ij}$ ne dépendent ni de $n$ ni des états antérieurs » et la proposition C : « la distribution de $X_n$ est la matrice ligne $\big(\mathbb{P}(X_n=1)\ \mathbb{P}(X_n=2)\ \mathbb{P}(X_n=3)\big)$ ».`,
    r`**Étape 1 — Exprimer tous les coefficients en fonction de $a_{13}$.**
Posons $a_{13}=t$. Alors $a_{11}=t+0{,}4$ et, comme $a_{11}=2a_{12}$, on a $a_{12}=\dfrac{a_{11}}{2}=\dfrac{t+0{,}4}{2}=0{,}5t+0{,}2$.

**Étape 2 — Écrire la condition de somme.**
La ligne $1$ somme à $1$ :
$$a_{11}+a_{12}+a_{13}=(t+0{,}4)+(0{,}5t+0{,}2)+t=1,$$
soit $2{,}5t+0{,}6=1$, donc $2{,}5t=0{,}4$ et $t=\dfrac{0{,}4}{2{,}5}=0{,}16$.

**Étape 3 — Vérifier.**
Alors $a_{11}=0{,}56$, $a_{12}=0{,}28$ et $a_{13}=0{,}16$. On a $a_{11}=2a_{12}$ et $a_{13}=0{,}56-0{,}4$, et $0{,}56+0{,}28+0{,}16=1$.

> **Conclusion.** La valeur de $a_{13}$ est $\boxed{0{,}16}$.`,
    r`**Étape 1 — Analyser le tirage sans remise.**
Après $n$ tirages, la probabilité que la boule suivante soit rouge vaut $\dfrac{R-n_R}{N-n}$, où $R$ est le nombre initial de boules rouges, $N$ le nombre total de boules et $n_R$ le nombre de boules rouges déjà tirées. Cette probabilité dépend de tout l'historique des tirages, pas seulement de la couleur $X_n$ de la dernière boule.

**Étape 2 — Identifier la bonne proposition.**
La probabilité de la couleur suivante dépend du nombre de boules déjà tirées, et non de la seule couleur $X_n$ : c'est la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B est fausse : la couleur est bien à valeurs dans un ensemble fini (rouge ou bleu). C est fausse : le processus a une loi parfaitement définie, il n'est simplement pas markovien. D est fausse : la loi de transition n'est justement pas constante, elle dépend du passé.

> **Conclusion.** La bonne réponse est la proposition A : « la probabilité de la couleur suivante dépend du nombre de boules déjà tirées, et non de la seule couleur $X_n$ ».`,
  ],
  "exp-graphes-markov-p5-s1": [
    r`**Étape 1 — Rappeler la relation d'évolution.**
La formule des probabilités totales donne $p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$ pour tout état $j$, ce qui s'écrit matriciellement $P_{n+1}=P_nA$.

**Étape 2 — Vérifier les dimensions.**
$P_n$ est une matrice ligne de taille $1\times r$ et $A$ une matrice carrée $r\times r$ : le produit $P_nA$ est bien défini et donne une matrice ligne de taille $1\times r$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car $A\,P_n$ n'est pas défini en général. B additionne une matrice ligne et une matrice carrée, ce qui n'a pas de sens. D est fausse : on n'écrit pas $A$ des deux côtés de $P_n$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $P_{n+1}=P_nA$ ».`,
    r`**Étape 1 — Écrire la formule du premier coefficient.**
Pour $P_n=(p_{n,1}\,;\,p_{n,2})$ et $A=\begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$, on a
$$p_{n+1,1}=p_{n,1}a_{11}+p_{n,2}a_{21}.$$

**Étape 2 — Remplacer par les valeurs.**
Ici $p_{n,1}=0{,}3$, $p_{n,2}=0{,}7$, $a_{11}=0{,}5$ et $a_{21}=0{,}2$, donc
$$p_{n+1,1}=0{,}3\times 0{,}5+0{,}7\times 0{,}2=0{,}15+0{,}14=0{,}29.$$

**Étape 3 — Vérifier.**
Le second coefficient vaut $0{,}3\times 0{,}5+0{,}7\times 0{,}8=0{,}15+0{,}56=0{,}71$, et $0{,}29+0{,}71=1$. On retrouve bien un état probabiliste.

> **Conclusion.** La valeur de $p_{n+1,1}$ est $\boxed{0{,}29}$.`,
    r`**Étape 1 — Se ramener à un système complet d'événements.**
Pour un état $j$ fixé, les événements $\{X_n=1\},\dots,\{X_n=r\}$ forment un système complet d'événements (toutes les étapes possibles à l'instant $n$).

**Étape 2 — Appliquer la formule des probabilités totales.**
On obtient
$$p_{n+1,j}=\mathbb{P}(X_{n+1}=j)=\sum_{i=1}^{r}\mathbb{P}(X_n=i)\,\mathbb{P}(X_{n+1}=j \mid X_n=i)=\sum_{i=1}^{r} p_{n,i}\,a_{ij}.$$
La règle utilisée est donc la formule des probabilités totales.

**Étape 3 — Conclure.**
Le nom de la formule attendu est « formule des probabilités totales ».

> **Conclusion.** La réponse est « formule des probabilités totales ».`,
    r`**Étape 1 — Écrire la définition de $p_{n+1,j}$.**
On a $p_{n+1,j}=\mathbb{P}(X_{n+1}=j)$. Pour un état $j$ fixé, les événements $\{X_n=i\}$ pour $i=1,\dots,r$ forment un système complet d'événements.

**Étape 2 — Appliquer la formule des probabilités totales.**
$$\mathbb{P}(X_{n+1}=j)=\sum_{i=1}^{r}\mathbb{P}(X_n=i)\,\mathbb{P}(X_{n+1}=j \mid X_n=i)=\sum_{i=1}^{r} p_{n,i}\,a_{ij}.$$
C'est exactement la proposition A.

**Étape 3 — Éliminer les distracteurs.**
La formule de Bayes renverse un conditionnement (B). Les variables $X_n$ et $X_{n+1}$ ne sont pas indépendantes en général (C). La formule des probabilités composées concerne une intersection d'événements (D).

> **Conclusion.** La bonne réponse est la proposition A : « la formule des probabilités totales au système complet d'événements $\{X_n=i\}$, pour $i=1,\dots,r$ ».`,
    r`**Étape 1 — Écrire la formule du deuxième coefficient.**
Le deuxième coefficient de $P_{n+1}=P_nA$ est la somme des produits de la ligne $P_n$ par la deuxième colonne de $A$ :
$$p_{n+1,2}=p_{n,1}a_{12}+p_{n,2}a_{22}.$$

**Étape 2 — Calculer.**
$p_{n+1,2}=0{,}6\times 0{,}5+0{,}4\times 0{,}7=0{,}3+0{,}28=0{,}58$.

**Étape 3 — Vérifier.**
Le premier coefficient vaut $0{,}6\times 0{,}5+0{,}4\times 0{,}3=0{,}3+0{,}12=0{,}42$, et $0{,}42+0{,}58=1$. L'état $P_{n+1}=(0{,}42\,;\,0{,}58)$ est bien probabiliste.

> **Conclusion.** La valeur de $p_{n+1,2}$ est $\boxed{0{,}58}$.`,
    r`**Étape 1 — Vérifier A.**
La relation d'évolution de la distribution est $P_{n+1}=P_nA$ : A est vraie.

**Étape 2 — Vérifier B.**
Le coefficient de position $j$ du produit $P_nA$ vaut $\sum_{i} p_{n,i}a_{ij}$, donc $p_{n+1,j}=\sum_{i} p_{n,i}a_{ij}$ : B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : $P_{n+1}=A\,P_n$ n'a pas de sens en général (produit d'une matrice carrée par une matrice ligne). D utilise $a_{ji}$ au lieu de $a_{ij}$ : elle multiplierait $P_n$ par la transposée de $A$ et confondrait lignes et colonnes. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_{n+1}=P_nA$ » et la proposition B : « $p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$ ».`,
    r`**Étape 1 — Écrire le premier coefficient.**
Le premier coefficient de $P_{n+1}=P_nA$ vaut $p_{n,1}a_{11}+p_{n,2}a_{21}=0{,}25\times 0{,}8+0{,}75\times 0{,}4$.

**Étape 2 — Calculer.**
$0{,}25\times 0{,}8=0{,}2$ et $0{,}75\times 0{,}4=0{,}3$, donc $p_{n+1,1}=0{,}2+0{,}3=0{,}5$.

**Étape 3 — Vérifier.**
Le deuxième coefficient vaut $0{,}25\times 0{,}2+0{,}75\times 0{,}6=0{,}05+0{,}45=0{,}5$, et $0{,}5+0{,}5=1$. L'état $P_{n+1}$ est $(0{,}5\,;\,0{,}5)$.

> **Conclusion.** La valeur de $p_{n+1,1}$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Décomposer selon les états de départ possibles.**
L'événement $\{X_{n+1}=j\}$ se réalise en passant par l'un des états $i$ occupés à l'étape $n$. Les événements $\{X_n=i\}$, pour $i=1,\dots,r$, sont incompatibles et leur réunion est l'univers : ils forment un système complet d'événements.

**Étape 2 — Appliquer la formule des probabilités totales.**
$$\mathbb{P}(X_{n+1}=j)=\sum_{i=1}^{r}\mathbb{P}(X_n=i)\,\mathbb{P}(X_{n+1}=j \mid X_n=i)=\sum_{i=1}^{r} p_{n,i}\,a_{ij},$$
car $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$ par définition. C'est la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : $X_n$ et $X_{n+1}$ ne sont pas indépendantes. C est fausse : la symétrie de $A$ n'intervient pas. D est fausse : la distribution change d'une étape à l'autre en général.

> **Conclusion.** La bonne réponse est la proposition B : « parce que les événements $\{X_n=i\}$ forment un système complet et que $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$ ».`,
    r`**Étape 1 — Écrire le premier coefficient de $P_{n+1}$.**
C'est la somme des produits de la ligne $P_n$ par la première colonne de $A$ :
$$0{,}1\times 0{,}6+0{,}2\times 0{,}1+0{,}7\times 0{,}2.$$

**Étape 2 — Calculer.**
$0{,}1\times 0{,}6=0{,}06$, $0{,}2\times 0{,}1=0{,}02$ et $0{,}7\times 0{,}2=0{,}14$, donc $p_{n+1,1}=0{,}06+0{,}02+0{,}14=0{,}22$.

**Étape 3 — Vérifier.**
Les deux autres coefficients valent $0{,}1\times 0{,}3+0{,}2\times 0{,}7+0{,}7\times 0{,}2=0{,}31$ et $0{,}1\times 0{,}1+0{,}2\times 0{,}2+0{,}7\times 0{,}6=0{,}47$. On a bien $0{,}22+0{,}31+0{,}47=1$.

> **Conclusion.** La valeur de $p_{n+1,1}$ est $\boxed{0{,}22}$.`,
    r`**Étape 1 — Rappeler la relation d'évolution.**
La formule des probabilités totales donne, pour tout $j$, $p_{n+1,j}=\sum_{i=1}^{r} p_{n,i}\,a_{ij}$, ce qui s'écrit $P_{n+1}=P_nA$.

**Étape 2 — Répondre.**
L'égalité $P_{n+1}=P_nA$ est donc vraie pour toute chaîne de Markov homogène : la réponse est « oui ».

**Étape 3 — Illustrer.**
Pour $P_n=(0{,}3\,;\,0{,}7)$ et $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, on obtient $P_{n+1}=(0{,}29\,;\,0{,}71)$, qui est bien un état probabiliste.

> **Conclusion.** La réponse est « oui » : $P_{n+1}=P_nA$.`,
    r`**Étape 1 — Écrire le deuxième coefficient de $P_{n+1}$.**
C'est la somme des produits de la ligne $P_n$ par la deuxième colonne de $A$ :
$$0{,}3\times 0{,}25+0{,}2\times 0{,}5+0{,}5\times 0{,}1.$$

**Étape 2 — Calculer.**
$0{,}3\times 0{,}25=0{,}075$, $0{,}2\times 0{,}5=0{,}1$ et $0{,}5\times 0{,}1=0{,}05$, donc $p_{n+1,2}=0{,}075+0{,}1+0{,}05=0{,}225$.

**Étape 3 — Vérifier.**
Les deux autres coefficients valent $0{,}24$ et $0{,}535$, et $0{,}24+0{,}225+0{,}535=1$. L'état obtenu est bien probabiliste.

> **Conclusion.** La valeur de $p_{n+1,2}$ est $\boxed{0{,}225}$.`,
    r`**Étape 1 — Calculer $P_{n+1}=P_nA$.**
Premier coefficient : $0{,}4\times 0{,}7+0{,}6\times 0{,}4=0{,}28+0{,}24=0{,}52$.
Deuxième coefficient : $0{,}4\times 0{,}3+0{,}6\times 0{,}6=0{,}12+0{,}36=0{,}48$.
Donc $P_{n+1}=(0{,}52\,;\,0{,}48)$.

**Étape 2 — Identifier la bonne proposition.**
C'est la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A $(0{,}48\,;\,0{,}52)$ inverse les coefficients. B $(0{,}55\,;\,0{,}45)$ ne correspond à aucun calcul correct. C $(0{,}52\,;\,0{,}36)$ a une somme égale à $0{,}88\ne 1$ : ce n'est pas un état probabiliste.

> **Conclusion.** La bonne réponse est la proposition D : « $(0{,}52\,;\,0{,}48)$ ».`,
    r`**Étape 1 — Écrire le troisième coefficient de $P_{n+1}$.**
C'est la somme des produits de la ligne $P_n$ par la troisième colonne de $A$ :
$$0{,}2\times 0{,}2+0{,}3\times 0{,}2+0{,}5\times 0{,}5.$$

**Étape 2 — Calculer.**
$0{,}2\times 0{,}2=0{,}04$, $0{,}3\times 0{,}2=0{,}06$ et $0{,}5\times 0{,}5=0{,}25$, donc $p_{n+1,3}=0{,}04+0{,}06+0{,}25=0{,}35$.

**Étape 3 — Vérifier.**
Les deux autres coefficients valent $0{,}2\times 0{,}4+0{,}3\times 0{,}1+0{,}5\times 0{,}3=0{,}26$ et $0{,}2\times 0{,}4+0{,}3\times 0{,}7+0{,}5\times 0{,}2=0{,}39$. On a $0{,}26+0{,}39+0{,}35=1$.

> **Conclusion.** La valeur de $p_{n+1,3}$ est $\boxed{0{,}35}$.`,
    r`**Étape 1 — Écrire le premier coefficient de $P_{n+1}=P_nA$.**
Pour $P_n=(p\,;\,1-p)$ et $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ :
$$p_{n+1,1}=p\times 0{,}6+(1-p)\times 0{,}2.$$

**Étape 2 — Développer et simplifier.**
$p_{n+1,1}=0{,}6p+0{,}2-0{,}2p=0{,}2+0{,}4p$.

**Étape 3 — Vérifier.**
Pour $p=0$, $P_n=(0\,;\,1)$ et $p_{n+1,1}=0{,}2$, ce que donne la formule. Pour $p=1$, $P_n=(1\,;\,0)$ et $p_{n+1,1}=0{,}6$, ce que donne $0{,}2+0{,}4=0{,}6$. Les deux cas limites concordent.

> **Conclusion.** On a $p_{n+1,1}=\boxed{0.2+0.4p}$.`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
Premier coefficient : $0{,}5\times 0{,}5+0{,}3\times 0{,}1+0{,}2\times 0{,}2=0{,}25+0{,}03+0{,}04=0{,}32$.
Deuxième coefficient : $0{,}5\times 0{,}3+0{,}3\times 0{,}6+0{,}2\times 0{,}2=0{,}15+0{,}18+0{,}04=0{,}37$.
Troisième coefficient : $0{,}5\times 0{,}2+0{,}3\times 0{,}3+0{,}2\times 0{,}6=0{,}1+0{,}09+0{,}12=0{,}31$.
Donc $P_1=(0{,}32\,;\,0{,}37\,;\,0{,}31)$.

**Étape 2 — Calculer $p_{2,2}$.**
$p_{2,2}=0{,}32\times 0{,}3+0{,}37\times 0{,}6+0{,}31\times 0{,}2=0{,}096+0{,}222+0{,}062=0{,}38$.

**Étape 3 — Vérifier.**
$p_{2,1}=0{,}32\times 0{,}5+0{,}37\times 0{,}1+0{,}31\times 0{,}2=0{,}259$ et $p_{2,3}=0{,}32\times 0{,}2+0{,}37\times 0{,}3+0{,}31\times 0{,}6=0{,}361$. On a $0{,}259+0{,}38+0{,}361=1$.

> **Conclusion.** La valeur de $p_{2,2}$ est $\boxed{0{,}38}$.`,
    r`**Étape 1 — Écrire $p_{1,1}$ en fonction de $p$.**
On a $p_{1,1}=0{,}2(1-p)+0{,}8p=0{,}2-0{,}2p+0{,}8p=0{,}2+0{,}6p$.

**Étape 2 — Résoudre $p_{1,1}=0{,}5$.**
On obtient $0{,}2+0{,}6p=0{,}5$, soit $0{,}6p=0{,}3$, donc $p=\dfrac{0{,}3}{0{,}6}=0{,}5$.

**Étape 3 — Vérifier.**
Pour $p=0{,}5$, $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ et $P_1=(0{,}2\times 0{,}5+0{,}8\times 0{,}5\;;\;0{,}2\times 0{,}5+0{,}8\times 0{,}5)=(0{,}5\,;\,0{,}5)$ : la probabilité $p_{1,1}$ vaut bien $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les dimensions.**
$A$ est une matrice carrée de taille $r\times r$ et $P_n$ une matrice ligne de taille $1\times r$. Le produit $A\,P_n$ exigerait que le nombre de colonnes de $A$ ($r$) soit égal au nombre de lignes de $P_n$ ($1$) : c'est impossible dès que $r\ge 2$.

**Étape 2 — Identifier la bonne proposition.**
L'écriture $P_{n+1}=A\,P_n$ est donc fausse en général : c'est la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : le fait que $A$ soit carrée ne rend pas le produit possible avec une matrice ligne. C est fausse : $AP_n$ n'est pas défini, il n'y a pas équivalence. D est fausse : le problème se pose pour tout nombre d'états $r\ge 2$. La formule correcte est $P_{n+1}=P_nA$.

> **Conclusion.** La bonne réponse est la proposition B : « c'est faux en général : $P_n$ est une matrice ligne et le produit $A\,P_n$ n'est pas défini ».`,
    r`**Étape 1 — Écrire le produit $P_{n+1}=P_nA$.**
Pour $P_n=(p_{n,1}\,;\,p_{n,2})$ et $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ :
premier coefficient : $p_{n,1}a+p_{n,2}c$ ;
deuxième coefficient : $p_{n,1}b+p_{n,2}d$.

**Étape 2 — Vérifier A et B.**
A et B reproduisent exactement ces deux expressions : elles sont vraies.

**Étape 3 — Réfuter C et D.**
C et D mélangent lignes et colonnes : le premier coefficient utilise la première colonne $(a\,;\,c)$ et le deuxième la deuxième colonne $(b\,;\,d)$. Utiliser $b$ pour le premier coefficient ou $c$ pour le deuxième revient à multiplier par la transposée. C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p_{n+1,1}=p_{n,1}\,a+p_{n,2}\,c$ » et la proposition B : « $p_{n+1,2}=p_{n,1}\,b+p_{n,2}\,d$ ».`,
    r`**Étape 1 — Reprendre $P_1$.**
Avec $P_0=(0{,}5\,;\,0{,}3\,;\,0{,}2)$, on a $P_1=(0{,}32\,;\,0{,}37\,;\,0{,}31)$ (voir le calcul de $P_1=P_0A$).

**Étape 2 — Calculer $p_{2,1}$.**
$p_{2,1}=0{,}32\times 0{,}5+0{,}37\times 0{,}1+0{,}31\times 0{,}2=0{,}16+0{,}037+0{,}062=0{,}259$.

**Étape 3 — Vérifier.**
$p_{2,2}=0{,}32\times 0{,}3+0{,}37\times 0{,}6+0{,}31\times 0{,}2=0{,}38$ et $p_{2,3}=0{,}361$. On a bien $0{,}259+0{,}38+0{,}361=1$.

> **Conclusion.** La valeur de $p_{2,1}$ est $\boxed{0{,}259}$.`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
Premier coefficient : $0{,}8p+0{,}5(1-p)=0{,}5+0{,}3p$.
Deuxième coefficient : $0{,}2p+0{,}5(1-p)=0{,}5-0{,}3p$.
Donc $P_1=(0{,}5+0{,}3p\;;\;0{,}5-0{,}3p)$.

**Étape 2 — Calculer $p_{2,2}$.**
$p_{2,2}=(0{,}5+0{,}3p)\times 0{,}2+(0{,}5-0{,}3p)\times 0{,}5=0{,}1+0{,}06p+0{,}25-0{,}15p=0{,}35-0{,}09p$.

**Étape 3 — Vérifier.**
Pour $p=0$, $P_0=(0\,;\,1)$, $P_1=(0{,}5\,;\,0{,}5)$ et $p_{2,2}=0{,}5\times 0{,}2+0{,}5\times 0{,}5=0{,}35$ : la formule donne bien $0{,}35$. Pour $p=1$, $P_1=(0{,}8\,;\,0{,}2)$ et $p_{2,2}=0{,}8\times 0{,}2+0{,}2\times 0{,}5=0{,}26=0{,}35-0{,}09$.

> **Conclusion.** On a $p_{2,2}=\boxed{0.35-0.09p}$.`,
  ],
  "exp-graphes-markov-p5-s2": [
    r`**Étape 1 — Énoncer le théorème.**
Pour toute chaîne de Markov homogène de matrice de transition $A$ et de distribution initiale $P_0$, la distribution de $X_n$ est donnée par $P_n=P_0A^n$ pour tout entier $n\ge 0$.

**Étape 2 — Identifier la bonne proposition.**
C'est exactement l'égalité de la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : $A^nP_0$ n'a pas de sens en général (produit d'une matrice carrée par une matrice ligne). C additionne une matrice ligne et une matrice carrée, ce qui est impossible. D ne donne que $P_1$, pas la distribution à une étape quelconque $n$.

> **Conclusion.** La bonne réponse est la proposition B : « $P_n=P_0A^n$ ».`,
    r`**Étape 1 — Écrire $P_1$.**
On a $P_1=P_0A$ et, comme $P_0=(1\,;\,0)$, $P_1$ est la première ligne de $A$ : $P_1=(0{,}6\,;\,0{,}4)$.

**Étape 2 — Lire le deuxième coefficient.**
Le deuxième coefficient de $P_1$ est $0{,}4$.

**Étape 3 — Vérifier par le calcul direct.**
$p_{1,2}=1\times 0{,}4+0\times 0{,}8=0{,}4$ et $p_{1,1}=1\times 0{,}6+0\times 0{,}2=0{,}6$. On a bien $0{,}6+0{,}4=1$.

> **Conclusion.** Le deuxième coefficient de $P_1$ est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Relire la démonstration.**
Dans le cas de base $n=0$, on écrit $P_0A^0=P_0I_r$ : la puissance nulle d'une matrice carrée est la matrice identité $I_r$, de taille $r\times r$, qui a des $1$ sur sa diagonale et des $0$ ailleurs.

**Étape 2 — Identifier le nom.**
La matrice $I_r$ s'appelle la matrice identité. Le mot attendu est « identité ».

**Étape 3 — Vérifier l'égalité.**
$P_0I_r=P_0$ : multiplier une matrice ligne par la matrice identité la laisse inchangée. On retrouve bien $P_0$ pour $n=0$.

> **Conclusion.** La réponse est « identité » : $I_r$ est la matrice identité.`,
    r`**Étape 1 — Se rappeler la convention $A^0=I_r$.**
Pour une matrice carrée $A$ d'ordre $r$, la puissance nulle vaut $A^0=I_r$, où $I_r$ est la matrice identité d'ordre $r$.

**Étape 2 — Calculer $P_0A^0$.**
$$P_0A^0=P_0I_r=P_0,$$
car la matrice identité laisse inchangée toute matrice ligne de taille $1\times r$. C'est la proposition C.

**Étape 3 — Éliminer les distracteurs.**
A donne la matrice nulle, ce qui annulerait $P_0$. B est $P_1$, pas $P_0A^0$. D est la matrice $A$ elle-même, de taille $r\times r$, qui ne peut pas être égale à une matrice ligne.

> **Conclusion.** La bonne réponse est la proposition C : « $P_0$ ».`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
Le deuxième coefficient de $P_1$ est la somme des produits de la ligne $P_0$ par la deuxième colonne de $A$ :
$$p_{1,2}=0{,}5\times 0{,}2+0{,}5\times 0{,}6.$$

**Étape 2 — Calculer.**
$0{,}5\times 0{,}2=0{,}1$ et $0{,}5\times 0{,}6=0{,}3$, donc $p_{1,2}=0{,}1+0{,}3=0{,}4$.

**Étape 3 — Vérifier.**
Le premier coefficient vaut $0{,}5\times 0{,}8+0{,}5\times 0{,}4=0{,}4+0{,}2=0{,}6$, et $0{,}6+0{,}4=1$. Donc $P_1=(0{,}6\,;\,0{,}4)$.

> **Conclusion.** Le deuxième coefficient de $P_1$ est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Vérifier A.**
Le théorème de la distribution à l'étape $n$ affirme que $P_n=P_0A^n$ pour tout entier $n\ge 0$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Pour $n=1$, $P_1=P_0A^1=P_0A$ : B est vraie. Pour $n=2$, $P_2=P_0A^2$ : C est vraie.

**Étape 3 — Réfuter D.**
$A^nP_0$ n'a pas de sens en général : $A^n$ est une matrice carrée $r\times r$ et $P_0$ une matrice ligne $1\times r$. Le produit se fait à droite par $A^n$, pas à gauche. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_n=P_0A^n$ pour tout entier $n\ge 0$ », la proposition B : « $P_1=P_0A$ » et la proposition C : « $P_2=P_0A^2$ ».`,
    r`**Étape 1 — Calculer $A^2$ puis $P_2=P_0A^2$.**
Comme $P_0=(1\,;\,0)$, $P_2$ est la première ligne de $A^2$. Le premier coefficient de $A^2$ vaut $a_{11}^2+a_{12}a_{21}=0{,}7^2+0{,}3\times 0{,}4=0{,}49+0{,}12=0{,}61$.

**Étape 2 — Vérifier par $P_1$.**
$P_1=P_0A=(0{,}7\,;\,0{,}3)$, puis $p_{2,1}=0{,}7\times 0{,}7+0{,}3\times 0{,}4=0{,}49+0{,}12=0{,}61$.

**Étape 3 — Contrôler la somme.**
Le deuxième coefficient de $P_2$ vaut $0{,}7\times 0{,}3+0{,}3\times 0{,}6=0{,}21+0{,}18=0{,}39$, et $0{,}61+0{,}39=1$. On obtient bien un état probabiliste.

> **Conclusion.** Le premier coefficient de $P_2$ est $\boxed{0{,}61}$.`,
    r`**Étape 1 — Rappeler le principe de récurrence.**
On veut montrer que $P_n=P_0A^n$ pour tout $n\ge 0$. L'initialisation traite le cas $n=0$ : $P_0A^0=P_0I_r=P_0$.

**Étape 2 — Écrire l'hérédité.**
On suppose que $P_n=P_0A^n$ pour un entier $n$ donné. Alors, par la relation d'évolution $P_{n+1}=P_nA$ :
$$P_{n+1}=P_nA=(P_0A^n)A=P_0(A^nA)=P_0A^{n+1}.$$
C'est la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B décrit l'initialisation, pas l'hérédité. C décrit aussi l'initialisation ($n=0$). D utilise la fausse relation $P_{n+1}=A\,P_n$, qui n'est pas définie en général.

> **Conclusion.** La bonne réponse est la proposition A : « on suppose $P_n=P_0A^n$ et on écrit $P_{n+1}=P_nA=(P_0A^n)A=P_0A^{n+1}$ ».`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
$P_1=(0{,}2\times 0{,}75+0{,}8\times 0{,}5\;;\;0{,}2\times 0{,}25+0{,}8\times 0{,}5)=(0{,}15+0{,}4\;;\;0{,}05+0{,}4)=(0{,}55\,;\,0{,}45)$.

**Étape 2 — Calculer le premier coefficient de $P_2$.**
$p_{2,1}=0{,}55\times 0{,}75+0{,}45\times 0{,}5=0{,}4125+0{,}225=0{,}6375$.

**Étape 3 — Vérifier.**
$p_{2,2}=0{,}55\times 0{,}25+0{,}45\times 0{,}5=0{,}1375+0{,}225=0{,}3625$, et $0{,}6375+0{,}3625=1$.

> **Conclusion.** Le premier coefficient de $P_2$ est $\boxed{0{,}6375}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour une chaîne de Markov homogène de matrice de transition $A$ et de distribution initiale $P_0$, on a $P_n=P_0A^n$ pour tout entier $n\ge 0$.

**Étape 2 — Répondre.**
L'égalité $P_n=P_0A^n$ est donc vraie pour tout $n\ge 0$ : la réponse est « oui ».

**Étape 3 — Illustrer.**
Pour $n=0$, $P_0A^0=P_0I_r=P_0$. Pour $n=1$, $P_1=P_0A$. Pour $n=2$, $P_2=P_0A^2$ : la formule couvre bien tous les cas.

> **Conclusion.** La réponse est « oui » : $P_n=P_0A^n$ pour tout $n\ge 0$.`,
    r`**Étape 1 — Calculer $P_1$ et $P_2$.**
$P_1=P_0A=(0{,}4\times 0{,}5+0{,}6\times 0{,}2\;;\;0{,}4\times 0{,}5+0{,}6\times 0{,}8)=(0{,}32\,;\,0{,}68)$.
$P_2=P_1A=(0{,}32\times 0{,}5+0{,}68\times 0{,}2\;;\;0{,}32\times 0{,}5+0{,}68\times 0{,}8)=(0{,}296\,;\,0{,}704)$.

**Étape 2 — Calculer le deuxième coefficient de $P_3$.**
$p_{3,2}=0{,}296\times 0{,}5+0{,}704\times 0{,}8=0{,}148+0{,}5632=0{,}7112$.

**Étape 3 — Vérifier.**
$p_{3,1}=0{,}296\times 0{,}5+0{,}704\times 0{,}2=0{,}148+0{,}1408=0{,}2888$, et $0{,}2888+0{,}7112=1$.

> **Conclusion.** Le deuxième coefficient de $P_3$ est $\boxed{0{,}7112}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$A^2=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}=\begin{pmatrix} 0{,}375 & 0{,}625 \\ 0{,}3125 & 0{,}6875 \end{pmatrix}$, car $0{,}5^2+0{,}5\times 0{,}25=0{,}25+0{,}125=0{,}375$ et $0{,}5^2+0{,}5\times 0{,}75=0{,}25+0{,}375=0{,}625$.

**Étape 2 — Multiplier par $P_0=(1\,;\,0)$.**
$P_2=P_0A^2$ est la première ligne de $A^2$, soit $(0{,}375\,;\,0{,}625)$. C'est la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A inverse les coefficients. B $(0{,}5\,;\,0{,}5)$ ne correspond à aucun calcul. C $(0{,}4375\,;\,0{,}5625)$ est faux : on vérifie que $0{,}375+0{,}625=1$.

> **Conclusion.** La bonne réponse est la proposition D : « $(0{,}375\,;\,0{,}625)$ ».`,
    r`**Étape 1 — Calculer $P_1$.**
$P_1=P_0A=(0{,}25\times 0{,}6+0{,}75\times 0{,}2\;;\;0{,}25\times 0{,}4+0{,}75\times 0{,}8)=(0{,}15+0{,}15\;;\;0{,}1+0{,}6)=(0{,}3\,;\,0{,}7)$.

**Étape 2 — Calculer le deuxième coefficient de $P_2$.**
$p_{2,2}=0{,}3\times 0{,}4+0{,}7\times 0{,}8=0{,}12+0{,}56=0{,}68$.

**Étape 3 — Vérifier.**
$p_{2,1}=0{,}3\times 0{,}6+0{,}7\times 0{,}2=0{,}18+0{,}14=0{,}32$, et $0{,}32+0{,}68=1$.

> **Conclusion.** Le deuxième coefficient de $P_2$ est $\boxed{0{,}68}$.`,
    r`**Étape 1 — Calculer $A^2$.**
Pour $A=\begin{pmatrix} 1-p & p \\ 1 & 0 \end{pmatrix}$ :
$$A^2=\begin{pmatrix} (1-p)^2+p & (1-p)p \\ 1-p & p \end{pmatrix}.$$

**Étape 2 — Multiplier par $P_0=(1\,;\,0)$.**
$P_2=P_0A^2$ est la première ligne de $A^2$. Son premier coefficient vaut $(1-p)^2+p=1-2p+p^2+p=1-p+p^2$.

**Étape 3 — Vérifier.**
Pour $p=0$, $A=\begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$ et $A^2=\begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$ : le premier coefficient vaut $1$, ce que donne $1-0+0=1$. Pour $p=1$, $A^2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : le coefficient vaut $1$, ce que donne $1-1+1=1$.

> **Conclusion.** Le premier coefficient de $P_2$ est $\boxed{1-p+p^2}$.`,
    r`**Étape 1 — Calculer $P_1$ puis $P_2$.**
$P_1=P_0A=(0{,}5\times 0{,}6+0{,}5\times 0{,}3\;;\;0{,}5\times 0{,}4+0{,}5\times 0{,}7)=(0{,}45\,;\,0{,}55)$.
$P_2=P_1A=(0{,}45\times 0{,}6+0{,}55\times 0{,}3\;;\;0{,}45\times 0{,}4+0{,}55\times 0{,}7)=(0{,}435\,;\,0{,}565)$.

**Étape 2 — Calculer le premier coefficient de $P_3$.**
$p_{3,1}=0{,}435\times 0{,}6+0{,}565\times 0{,}3=0{,}261+0{,}1695=0{,}4305$.

**Étape 3 — Vérifier.**
$p_{3,2}=0{,}435\times 0{,}4+0{,}565\times 0{,}7=0{,}174+0{,}3955=0{,}5695$, et $0{,}4305+0{,}5695=1$.

> **Conclusion.** Le premier coefficient de $P_3$ est $\boxed{0{,}4305}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
$P_0=(1\,;\,0)$ donne le premier coefficient $1$. $P_1=P_0A=(0{,}8\,;\,0{,}2)$ : premier coefficient $0{,}8\ge 0{,}7$. $P_2=P_1A=(0{,}8\times 0{,}8+0{,}2\times 0{,}4\;;\;0{,}8\times 0{,}2+0{,}2\times 0{,}6)=(0{,}72\,;\,0{,}28)$ : premier coefficient $0{,}72\ge 0{,}7$.

**Étape 2 — Calculer $P_3$.**
$P_3=P_2A=(0{,}72\times 0{,}8+0{,}28\times 0{,}4\;;\;0{,}72\times 0{,}2+0{,}28\times 0{,}6)=(0{,}688\,;\,0{,}312)$. Le premier coefficient vaut $0{,}688<0{,}7$.

**Étape 3 — Conclure.**
C'est pour $n=3$ que le premier coefficient passe pour la première fois sous $0{,}7$. On vérifie que pour $n=2$ il valait encore $0{,}72$.

> **Conclusion.** L'entier cherché est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $P_1$.**
$P_1=P_0A=(1\times 0{,}5+0\times 0{,}5\;;\;1\times 0{,}5+0\times 0{,}5)=(0{,}5\,;\,0{,}5)$.

**Étape 2 — Observer la stabilité.**
$A$ a ses deux lignes identiques à $(0{,}5\,;\,0{,}5)$ : pour tout état probabiliste $P$, $PA=(p_1+p_2)\times(0{,}5\,;\,0{,}5)=(0{,}5\,;\,0{,}5)$. Donc $P_2=P_1$, et par récurrence $P_n=P_1$ pour tout $n\ge 1$.

**Étape 3 — Conclure et éliminer.**
En particulier $P_5=(0{,}5\,;\,0{,}5)$ : la proposition C est la bonne. A est la distribution que donnerait une matrice différente, B est $P_0$ et D ne correspond à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition C : « $(0{,}5\,;\,0{,}5)$ ».`,
    r`**Étape 1 — Vérifier A.**
D'après le théorème, $P_n=P_0A^n$ pour tout entier $n\ge 0$ : A est vraie.

**Étape 2 — Vérifier C et D.**
Pour $n=2$, $P_2=P_0A^2$ : C est vraie. La relation d'évolution donne $P_{n+1}=P_nA$ pour tout $n\ge 0$ : D est vraie.

**Étape 3 — Réfuter B.**
B est fausse : $A^0=I_r$ existe (c'est la matrice identité), et $P_0A^0=P_0$ redonne bien la distribution initiale. La formule est donc valable dès $n=0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P_n=P_0A^n$ pour tout entier $n\ge 0$ », la proposition C : « $P_2=P_0A^2$ » et la proposition D : « $P_{n+1}=P_nA$ pour tout entier $n\ge 0$ ».`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
Premier coefficient : $0{,}2\times 0{,}5+0{,}5\times 0{,}1+0{,}3\times 0{,}2=0{,}1+0{,}05+0{,}06=0{,}21$.
Deuxième coefficient : $0{,}2\times 0{,}3+0{,}5\times 0{,}6+0{,}3\times 0{,}2=0{,}06+0{,}3+0{,}06=0{,}42$.
Troisième coefficient : $0{,}2\times 0{,}2+0{,}5\times 0{,}3+0{,}3\times 0{,}6=0{,}04+0{,}15+0{,}18=0{,}37$.
Donc $P_1=(0{,}21\,;\,0{,}42\,;\,0{,}37)$.

**Étape 2 — Calculer $P_2$.**
$p_{2,1}=0{,}21\times 0{,}5+0{,}42\times 0{,}1+0{,}37\times 0{,}2=0{,}105+0{,}042+0{,}074=0{,}221$.
$p_{2,2}=0{,}21\times 0{,}3+0{,}42\times 0{,}6+0{,}37\times 0{,}2=0{,}063+0{,}252+0{,}074=0{,}389$.
$p_{2,3}=0{,}21\times 0{,}2+0{,}42\times 0{,}3+0{,}37\times 0{,}6=0{,}042+0{,}126+0{,}222=0{,}39$.
Donc $P_2=(0{,}221\,;\,0{,}389\,;\,0{,}39)$.

**Étape 3 — Calculer le premier coefficient de $P_3=P_2A$.**
$p_{3,1}=0{,}221\times 0{,}5+0{,}389\times 0{,}1+0{,}39\times 0{,}2=0{,}1105+0{,}0389+0{,}078=0{,}2274$.
On peut contrôler que $p_{3,2}=0{,}3777$ et $p_{3,3}=0{,}3949$, de somme $1$ avec $p_{3,1}$.

> **Conclusion.** Le premier coefficient de $P_3$ est $\boxed{0{,}2274}$.`,
    r`**Étape 1 — Écrire le cas de base.**
Au rang $n=0$, on veut montrer $P_0=P_0A^0$. Or $A^0=I_r$, la matrice identité d'ordre $r$, donc
$$P_0A^0=P_0I_r=P_0.$$
L'égalité est vraie au rang $0$.

**Étape 2 — Identifier la bonne proposition.**
C'est la justification de la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B et C sont vraies mais ne justifient pas l'égalité $P_0A^0=P_0$ : le fait que $P_0$ soit probabiliste ou que $A$ soit stochastique n'intervient pas dans ce calcul. D est fausse en général : $P_1=P_0A$ n'est pas égal à $P_0$ sauf si la distribution est invariante.

> **Conclusion.** La bonne réponse est la proposition A : « parce que $A^0=I_r$, donc $P_0A^0=P_0I_r=P_0$ ».`,
  ],
  "exp-graphes-markov-p5-s3": [
    r`**Étape 1 — Rappeler le corollaire.**
Si la chaîne part de l'état $i$, alors $P_0=E_i$, où $E_i$ est la matrice ligne ayant un $1$ en position $i$ et des $0$ ailleurs. La distribution de $X_n$ vaut alors
$$P_n=E_iA^n,$$
et $E_iA^n$ est la $i$-ème ligne de $A^n$.

**Étape 2 — Identifier la bonne proposition.**
La distribution de $X_n$ est la $i$-ème ligne de $A^n$ : c'est la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B confond ligne et colonne. C correspond à $n=1$ seulement. D est la distribution initiale $P_0$, pas celle de $X_n$ pour $n\ge 1$.

> **Conclusion.** La bonne réponse est la proposition A : « la $i$-ème ligne de $A^n$ ».`,
    r`**Étape 1 — Relire le coefficient $a_{12}$.**
Pour une chaîne de Markov homogène, $\mathbb{P}(X_{n+1}=j \mid X_n=i)=a_{ij}$. Ici $n=0$, $i=1$ et $j=2$, donc $\mathbb{P}(X_1=2 \mid X_0=1)=a_{12}$.

**Étape 2 — Lire la matrice.**
La ligne $1$ de $A$ est $(0{,}7\,;\,0{,}3)$, donc $a_{12}=0{,}3$.

**Étape 3 — Vérifier.**
On a bien $a_{11}+a_{12}=0{,}7+0{,}3=1$. Conformément au corollaire, $a_{12}$ est aussi le coefficient $(A^1)_{12}$ de la ligne $1$ de $A^1=A$.

> **Conclusion.** La valeur de $\mathbb{P}(X_1=2 \mid X_0=1)$ est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Écrire la distribution initiale.**
Si la chaîne démarre de façon certaine dans l'état $2$, alors $P_0=E_2=(0\,;\,1\,;\,0)$ pour une chaîne à trois états (ou $(0\,;\,1)$ pour deux états).

**Étape 2 — Appliquer le corollaire.**
La distribution de $X_n$ est $E_2A^n$, c'est-à-dire la ligne $2$ de la matrice $A^n$.

**Étape 3 — Conclure.**
Le numéro de la ligne est $2$ (ou « deux »).

> **Conclusion.** La réponse est « 2 » : la distribution de $X_n$ est la ligne 2 de $A^n$.`,
    r`**Étape 1 — Calculer le produit $E_iA^n$.**
La matrice $E_i$ est la matrice ligne ayant un $1$ en position $i$ et des $0$ ailleurs. Multiplier $E_i$ par $A^n$ sélectionne donc la $i$-ème ligne de $A^n$ :
$$E_iA^n=\big((A^n)_{i1}\ \cdots\ (A^n)_{ir}\big).$$

**Étape 2 — Identifier la bonne proposition.**
$E_iA^n$ est la $i$-ème ligne de $A^n$ : c'est la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : le produit donne une matrice ligne, pas $A^n$ tout entière. B confond ligne et colonne. C est fausse : $E_iA^n$ n'est égal à $E_i$ que si la ligne $i$ de $A^n$ vaut $E_i$, ce qui n'est pas général.

> **Conclusion.** La bonne réponse est la proposition D : « la $i$-ème ligne de $A^n$ ».`,
    r`**Étape 1 — Relire le coefficient $a_{23}$.**
Pour $n=0$, $\mathbb{P}(X_1=3 \mid X_0=2)=a_{23}$, le coefficient de la ligne $2$ et de la colonne $3$ de $A$.

**Étape 2 — Lire la matrice.**
La ligne $2$ de $A$ est $(0{,}1\,;\,0{,}6\,;\,0{,}3)$, donc $a_{23}=0{,}3$.

**Étape 3 — Vérifier.**
La ligne $2$ somme à $0{,}1+0{,}6+0{,}3=1$. On a bien $a_{23}\in[0\,;\,1]$.

> **Conclusion.** La valeur de $\mathbb{P}(X_1=3 \mid X_0=2)$ est $\boxed{0{,}3}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $P_0=E_i$, la distribution de $X_n$ est $P_n=E_iA^n$, qui est la $i$-ème ligne de $A^n$ : A est vraie. Le $j$-ème coefficient de cette ligne vaut $\mathbb{P}(X_n=j \mid X_0=i)=(A^n)_{ij}$ : B est vraie.

**Étape 2 — Réfuter C.**
$E_iA^n$ sélectionne la $i$-ème ligne de $A^n$, et non sa $i$-ème colonne : C est fausse.

**Étape 3 — Réfuter D.**
$(A^n)_{ji}$ est le coefficient de la ligne $j$ et de la colonne $i$ : il correspond à $\mathbb{P}(X_n=i \mid X_0=j)$, et non à $\mathbb{P}(X_n=j \mid X_0=i)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $P_0=E_i$, la distribution de $X_n$ est la $i$-ème ligne de $A^n$ » et la proposition B : « $\mathbb{P}(X_n=j \mid X_0=i)=\big(A^n\big)_{ij}$ ».`,
    r`**Étape 1 — Se ramener à la ligne 2 de $A^2$.**
Partant de l'état $2$, on a $P_0=E_2$. La probabilité $\mathbb{P}(X_2=1 \mid X_0=2)$ est donc le coefficient $(A^2)_{21}$.

**Étape 2 — Calculer $(A^2)_{21}$.**
$$(A^2)_{21}=a_{21}a_{11}+a_{22}a_{21}=0{,}3\times 0{,}6+0{,}7\times 0{,}3=0{,}18+0{,}21=0{,}39.$$

**Étape 3 — Vérifier par les trajets.**
Pour aller de $2$ à $1$ en deux étapes : $2\to1\to1$ (probabilité $0{,}3\times 0{,}6=0{,}18$) ou $2\to2\to1$ (probabilité $0{,}7\times 0{,}3=0{,}21$). La somme vaut bien $0{,}39$.

> **Conclusion.** La valeur de $\mathbb{P}(X_2=1 \mid X_0=2)$ est $\boxed{0{,}39}$.`,
    r`**Étape 1 — Écrire la distribution initiale.**
Partant de l'état $2$, on a $P_0=E_2=(0\,;\,1)$. La loi de $X_1$ est donc $P_1=E_2A$, c'est-à-dire la ligne $2$ de $A$.

**Étape 2 — Lire la ligne 2 de $A$.**
La ligne $2$ de $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ est $(0{,}5\,;\,0{,}5)$ : c'est la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A est la ligne $1$ (loi de $X_1$ partant de l'état $1$). C inverse les coefficients et D a une somme égale à $1{,}3\ne 1$ : ce n'est pas une loi de probabilité.

> **Conclusion.** La bonne réponse est la proposition B : « $(0{,}5\,;\,0{,}5)$ ».`,
    r`**Étape 1 — Identifier le coefficient à calculer.**
Partant de l'état $3$, $\mathbb{P}(X_2=1 \mid X_0=3)=(A^2)_{31}$, le coefficient de la ligne $3$ et de la colonne $1$ de $A^2$.

**Étape 2 — Calculer.**
$$(A^2)_{31}=a_{31}a_{11}+a_{32}a_{21}+a_{33}a_{31}=0{,}3\times 0{,}7+0{,}3\times 0{,}1+0{,}4\times 0{,}3=0{,}21+0{,}03+0{,}12=0{,}36.$$

**Étape 3 — Vérifier.**
Les autres coefficients de la ligne $3$ de $A^2$ valent $0{,}30\times 0{,}2+0{,}30\times 0{,}8+0{,}40\times 0{,}3=0{,}42$ et $0{,}30\times 0{,}1+0{,}30\times 0{,}1+0{,}40\times 0{,}4=0{,}22$. On a $0{,}36+0{,}42+0{,}22=1$.

> **Conclusion.** La valeur de $\mathbb{P}(X_2=1 \mid X_0=3)$ est $\boxed{0{,}36}$.`,
    r`**Étape 1 — Rappeler le corollaire.**
Si la chaîne part de l'état $i$, alors $P_0=E_i$ et la distribution de $X_n$ est $P_n=E_iA^n$, la $i$-ème ligne de $A^n$. Ses coefficients sont $\mathbb{P}(X_n=j \mid X_0=i)=(A^n)_{ij}$.

**Étape 2 — Répondre.**
L'affirmation est donc vraie : la réponse est « oui ».

**Étape 3 — Illustrer.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ et un départ de l'état $1$, $A^2=\begin{pmatrix} 0{,}44 & 0{,}56 \\ 0{,}28 & 0{,}72 \end{pmatrix}$ et $P_2=(0{,}44\,;\,0{,}56)$, qui est bien la ligne $1$ de $A^2$.

> **Conclusion.** La réponse est « oui » : la distribution de $X_n$ est la $i$-ème ligne de $A^n$.`,
    r`**Étape 1 — Identifier le coefficient à calculer.**
Partant de l'état $1$, $\mathbb{P}(X_2=2 \mid X_0=1)=(A^2)_{12}$.

**Étape 2 — Calculer.**
$$(A^2)_{12}=a_{11}a_{12}+a_{12}a_{22}=0{,}6\times 0{,}4+0{,}4\times 0{,}8=0{,}24+0{,}32=0{,}56.$$

**Étape 3 — Vérifier.**
$(A^2)_{11}=0{,}6^2+0{,}4\times 0{,}2=0{,}36+0{,}08=0{,}44$, et $0{,}44+0{,}56=1$ : la ligne $1$ de $A^2$ est bien une loi de probabilité.

> **Conclusion.** La valeur de $\mathbb{P}(X_2=2 \mid X_0=1)$ est $\boxed{0{,}56}$.`,
    r`**Étape 1 — Écrire $A^2$.**
$A^2=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}=\begin{pmatrix} 0{,}44 & 0{,}56 \\ 0{,}28 & 0{,}72 \end{pmatrix}$.

**Étape 2 — Lire le coefficient $(1\,;\,2)$.**
Partant de l'état $1$, $\mathbb{P}(X_2=2 \mid X_0=1)=(A^2)_{12}=0{,}56$ : c'est la proposition C.

**Étape 3 — Éliminer les distracteurs.**
$0{,}4$ (A) est $a_{12}$, la probabilité en une seule étape. $0{,}44$ (B) est $(A^2)_{11}$. $0{,}64$ (D) est $a_{22}^2$, qui oublie le trajet passant par l'état $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}56$ ».`,
    r`**Étape 1 — Identifier le coefficient à calculer.**
Partant de l'état $2$, $\mathbb{P}(X_2=3 \mid X_0=2)=(A^2)_{23}$.

**Étape 2 — Calculer.**
$$(A^2)_{23}=a_{21}a_{13}+a_{22}a_{23}+a_{23}a_{33}=0{,}2\times 0{,}25+0{,}5\times 0{,}3+0{,}3\times 0{,}8=0{,}05+0{,}15+0{,}24=0{,}44.$$

**Étape 3 — Vérifier.**
Les autres coefficients de la ligne $2$ de $A^2$ valent $0{,}2\times 0{,}5+0{,}5\times 0{,}2+0{,}3\times 0{,}1=0{,}23$ et $0{,}2\times 0{,}25+0{,}5\times 0{,}5+0{,}3\times 0{,}1=0{,}33$. On a $0{,}23+0{,}33+0{,}44=1$.

> **Conclusion.** La valeur de $\mathbb{P}(X_2=3 \mid X_0=2)$ est $\boxed{0{,}44}$.`,
    r`**Étape 1 — Identifier le coefficient à calculer.**
Partant de l'état $1$, $\mathbb{P}(X_2=1 \mid X_0=1)=(A^2)_{11}$, le coefficient de la ligne $1$ et de la colonne $1$ de $A^2$.

**Étape 2 — Calculer.**
$$(A^2)_{11}=a_{11}a_{11}+a_{12}a_{21}=(1-p)^2+p^2=1-2p+p^2+p^2=1-2p+2p^2.$$

**Étape 3 — Vérifier.**
Pour $p=0$, $A=I_2$ et la probabilité vaut $1$, ce que donne $1-0+0=1$. Pour $p=\frac{1}{2}$, $A$ a tous ses coefficients égaux à $\frac{1}{2}$, donc $A^2=A$ et $(A^2)_{11}=\frac{1}{2}$ ; la formule donne $1-1+2\times\frac{1}{4}=\frac{1}{2}$. Les deux contrôles concordent.

> **Conclusion.** On a $\mathbb{P}(X_2=1 \mid X_0=1)=\boxed{1-2p+2p^2}$.`,
    r`**Étape 1 — Calculer $A^2$.**
Pour $A=\begin{pmatrix} 0{,}7 & 0{,}2 & 0{,}1 \\ 0{,}1 & 0{,}8 & 0{,}1 \\ 0{,}3 & 0{,}3 & 0{,}4 \end{pmatrix}$, la ligne $2$ de $A^2$ vaut
$(0{,}1\times 0{,}7+0{,}8\times 0{,}1+0{,}1\times 0{,}3\;;\;0{,}1\times 0{,}2+0{,}8\times 0{,}8+0{,}1\times 0{,}3\;;\;0{,}1\times 0{,}1+0{,}8\times 0{,}1+0{,}1\times 0{,}4)=(0{,}18\,;\,0{,}69\,;\,0{,}13)$.

**Étape 2 — Calculer $(A^3)_{22}$.**
$(A^3)_{22}$ est le produit de la ligne $2$ de $A^2$ par la colonne $2$ de $A$ :
$$0{,}18\times 0{,}2+0{,}69\times 0{,}8+0{,}13\times 0{,}3=0{,}036+0{,}552+0{,}039=0{,}627.$$

**Étape 3 — Vérifier.**
Les autres coefficients de la ligne $2$ de $A^3$ valent $0{,}18\times 0{,}7+0{,}69\times 0{,}1+0{,}13\times 0{,}3=0{,}234$ et $0{,}18\times 0{,}1+0{,}69\times 0{,}1+0{,}13\times 0{,}4=0{,}139$. On a $0{,}234+0{,}627+0{,}139=1$.

> **Conclusion.** La valeur de $\mathbb{P}(X_3=2 \mid X_0=2)$ est $\boxed{0{,}627}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$A^2=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}25 & 0{,}75 \end{pmatrix}=\begin{pmatrix} 0{,}375 & 0{,}625 \\ 0{,}3125 & 0{,}6875 \end{pmatrix}$, car $0{,}5^2+0{,}5\times 0{,}25=0{,}375$ et $0{,}5^2+0{,}5\times 0{,}75=0{,}625$.

**Étape 2 — Calculer $(A^3)_{11}$.**
$(A^3)_{11}$ est le produit de la ligne $1$ de $A^2$ par la colonne $1$ de $A$ :
$$0{,}375\times 0{,}5+0{,}625\times 0{,}25=0{,}1875+0{,}15625=0{,}34375.$$

**Étape 3 — Vérifier.**
$(A^3)_{12}=0{,}375\times 0{,}5+0{,}625\times 0{,}75=0{,}1875+0{,}46875=0{,}65625$, et $0{,}34375+0{,}65625=1$.

> **Conclusion.** La valeur de $\mathbb{P}(X_3=1 \mid X_0=1)$ est $\boxed{0{,}34375}$.`,
    r`**Étape 1 — Utiliser le corollaire.**
Avec $P_0=E_1$, la distribution $P_2$ est la ligne $1$ de $A^2$.

**Étape 2 — Calculer $A^2$.**
$A^2=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}=\begin{pmatrix} 0{,}44 & 0{,}56 \\ 0{,}28 & 0{,}72 \end{pmatrix}$, car $0{,}6^2+0{,}4\times 0{,}2=0{,}36+0{,}08=0{,}44$ et $0{,}6\times 0{,}4+0{,}4\times 0{,}8=0{,}24+0{,}32=0{,}56$.

**Étape 3 — Conclure.**
$P_2=(0{,}44\,;\,0{,}56)$ : c'est la proposition D. A est $P_1$, B inverse les coefficients et C est la ligne $2$ de $A^2$ (départ de l'état $2$).

> **Conclusion.** La bonne réponse est la proposition D : « $(0{,}44\,;\,0{,}56)$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$A^2=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}^2=\begin{pmatrix} 0{,}44 & 0{,}56 \\ 0{,}28 & 0{,}72 \end{pmatrix}$. En effet, $(A^2)_{12}=0{,}6\times 0{,}4+0{,}4\times 0{,}8=0{,}56$ et $(A^2)_{21}=0{,}2\times 0{,}6+0{,}8\times 0{,}2=0{,}28$.

**Étape 2 — Vérifier A et B.**
Partant de l'état $1$, $\mathbb{P}(X_2=2 \mid X_0=1)=(A^2)_{12}=0{,}56$ : A est vraie. Partant de l'état $2$, $\mathbb{P}(X_2=1 \mid X_0=2)=(A^2)_{21}=0{,}28$ : B est vraie.

**Étape 3 — Réfuter C et D.**
$(A^2)_{22}=0{,}2\times 0{,}4+0{,}8\times 0{,}8=0{,}08+0{,}64=0{,}72$, et non $0{,}64=0{,}8^2$ : C est fausse. $(A^2)_{11}=0{,}6^2+0{,}4\times 0{,}2=0{,}44$, et non $0{,}36=0{,}6^2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « partant de l'état $1$, $\mathbb{P}(X_2=2 \mid X_0=1)=0{,}56$ » et la proposition B : « partant de l'état $2$, $\mathbb{P}(X_2=1 \mid X_0=2)=0{,}28$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
Ligne $1$ de $A^2$ : $(0{,}5^2+0{,}3\times 0{,}1+0{,}2\times 0{,}2\;;\;0{,}5\times 0{,}3+0{,}3\times 0{,}6+0{,}2\times 0{,}2\;;\;0{,}5\times 0{,}2+0{,}3\times 0{,}3+0{,}2\times 0{,}6)=(0{,}32\,;\,0{,}37\,;\,0{,}31)$.
Ligne $2$ de $A^2$ : $(0{,}17\,;\,0{,}45\,;\,0{,}38)$.
Ligne $3$ de $A^2$ : $(0{,}24\,;\,0{,}30\,;\,0{,}46)$.

**Étape 2 — Calculer $(A^3)_{13}$.**
$(A^3)_{13}$ est le produit de la ligne $1$ de $A^2$ par la colonne $3$ de $A$ :
$$0{,}32\times 0{,}2+0{,}37\times 0{,}3+0{,}31\times 0{,}6=0{,}064+0{,}111+0{,}186=0{,}361.$$

**Étape 3 — Vérifier.**
Les autres coefficients de la ligne $1$ de $A^3$ valent $0{,}32\times 0{,}5+0{,}37\times 0{,}1+0{,}31\times 0{,}2=0{,}259$ et $0{,}32\times 0{,}3+0{,}37\times 0{,}6+0{,}31\times 0{,}2=0{,}38$. On a $0{,}259+0{,}38+0{,}361=1$.

> **Conclusion.** La valeur de $\mathbb{P}(X_3=3 \mid X_0=1)$ est $\boxed{0{,}361}$.`,
    r`**Étape 1 — Calculer $A^2$ puis $A^3$.**
$A^2=\begin{pmatrix} (1-p)^2+p^2 & 2p(1-p) \\ 2p(1-p) & (1-p)^2+p^2 \end{pmatrix}$. Alors
$$(A^3)_{11}=\big((1-p)^2+p^2\big)(1-p)+2p(1-p)\,p.$$

**Étape 2 — Factoriser et développer.**
$(A^3)_{11}=(1-p)\big((1-p)^2+p^2+2p^2\big)=(1-p)(1-2p+4p^2)=1-3p+6p^2-4p^3$.

**Étape 3 — Vérifier.**
Pour $p=0$, $A=I_2$ et $(A^3)_{11}=1$, ce que donne la formule. Pour $p=1$, $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $A^3=A$, donc $(A^3)_{11}=0$ ; la formule donne $1-3+6-4=0$. Pour $p=\frac{1}{2}$, $A^2=A$ et $(A^3)_{11}=\frac{1}{2}$ ; la formule donne $1-\frac{3}{2}+\frac{3}{2}-\frac{1}{2}=\frac{1}{2}$.

> **Conclusion.** On a $\mathbb{P}(X_3=1 \mid X_0=1)=\boxed{1-3p+6p^2-4p^3}$.`,
  ],
  "exp-graphes-markov-p5-s4": [
    r`**Étape 1 — Rappeler l'équation de Chapman-Kolmogorov.**
Pour une chaîne de Markov homogène de matrice de transition $A$ d'ordre $r$, la probabilité d'aller de l'état $i$ à l'état $j$ en $n+m$ étapes se décompose selon l'état $k$ occupé à l'étape $n$ :
$$(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}.$$
C'est la traduction coefficient par coefficient de l'égalité matricielle $A^{n+m} = A^nA^m$.

**Étape 2 — Comparer avec les quatre propositions.**
La proposition A additionne $(A^n)_{ij}$ et $(A^m)_{ij}$ au lieu de sommer des produits : elle est fausse. La proposition B utilise $(A^m)_{jk}$, qui fait intervenir la ligne $j$ de $A^m$ au lieu de sa colonne $j$ : elle est fausse. La proposition C correspond exactement à la formule : elle est vraie. La proposition D utilise $(A^n)_{ki}$, qui est un coefficient de la colonne $i$ de $A^n$ : elle est fausse.

**Étape 3 — Vérifier sur le cas $n=m=1$.**
Pour $n=m=1$, la formule C redonne $(A^2)_{ij} = \sum_{k=1}^{r} a_{ik}a_{kj}$, c'est-à-dire le coefficient d'indice $(i,j)$ du produit matriciel $A \times A$. On retrouve bien la règle de multiplication des matrices.

> **Conclusion.** La bonne réponse est la proposition C : « $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$ ».`,
    r`**Étape 1 — Appliquer Chapman-Kolmogorov avec $n=2$ et $m=1$.**
Pour aller de l'état $1$ à l'état $2$ en trois étapes, on décompose selon l'état $k$ occupé à l'étape $2$ :
$$(A^3)_{12} = \sum_{k=1}^{2} (A^2)_{1k}\,a_{k2} = (A^2)_{11}a_{12} + (A^2)_{12}a_{22}.$$

**Étape 2 — Lire les coefficients utiles.**
La première ligne de $A^2$ est $(0{,}7\,;\,0{,}3)$, donc $(A^2)_{11} = 0{,}7$ et $(A^2)_{12} = 0{,}3$. Dans $A$, on lit $a_{12} = 0{,}2$ et $a_{22} = 0{,}7$.

**Étape 3 — Calculer et vérifier.**
$$(A^3)_{12} = 0{,}7 \times 0{,}2 + 0{,}3 \times 0{,}7 = 0{,}14 + 0{,}21 = 0{,}35.$$
Vérification : $(A^3)_{11} = 0{,}7 \times 0{,}8 + 0{,}3 \times 0{,}3 = 0{,}56 + 0{,}09 = 0{,}65$, et la première ligne de $A^3$ somme bien à $0{,}65 + 0{,}35 = 1$.

> **Conclusion.** On obtient $(A^3)_{12} = \boxed{0{,}35}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est l'égalité $A^{n+m} = A^nA^m$ pour une même matrice $A$ : elle est vraie pour tous entiers $n,m$. La proposition B en est l'écriture coefficient par coefficient : $(A^{n+m})_{ij}$ est le produit de la ligne $i$ de $A^n$ par la colonne $j$ de $A^m$, d'où la somme sur $k$. Elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Dans la somme $\sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$, l'indice $k$ décrit tous les états $1, \ldots, r$ de l'espace des états. À l'étape $n$, la chaîne se trouve dans un et un seul de ces états, et la somme additionne toutes les possibilités. La proposition C est vraie.

**Étape 3 — Éliminer la proposition D.**
La proposition D remplace $(A^m)_{kj}$ par $(A^m)_{jk}$ : elle multiplie la ligne $i$ de $A^n$ par la ligne $j$ de $A^m$, ce qui n'a pas de sens pour un produit matriciel. Par exemple, avec $r=2$, $n=m=1$ et $i=j=1$, elle donnerait $a_{11}^2 + a_{12}^2$ au lieu de $a_{11}^2 + a_{12}a_{21}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $n,m \in \mathbb{N}$, $A^{n+m} = A^nA^m$. », la proposition B : « Pour tous états $i,j$, $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$. » et la proposition C : « Dans cette somme, $k$ parcourt tous les états de l'espace des états. ».`,
    r`**Étape 1 — Écrire Chapman-Kolmogorov avec $n=m=1$.**
Pour aller de l'état $2$ à l'état $3$ en deux étapes, on décompose selon l'état $k$ occupé à l'étape $1$ :
$$(B^2)_{23} = \sum_{k=1}^{3} b_{2k}b_{k3} = b_{21}b_{13} + b_{22}b_{23} + b_{23}b_{33}.$$

**Étape 2 — Lire la ligne $2$ et la colonne $3$.**
La deuxième ligne de $B$ est $(0{,}2\,;\,0{,}6\,;\,0{,}2)$ et la troisième colonne est $\begin{pmatrix} 0{,}25 \\ 0{,}2 \\ 0{,}6 \end{pmatrix}$.

**Étape 3 — Calculer et contrôler.**
$$(B^2)_{23} = 0{,}2 \times 0{,}25 + 0{,}6 \times 0{,}2 + 0{,}2 \times 0{,}6 = 0{,}05 + 0{,}12 + 0{,}12 = 0{,}29.$$
Contrôle de la ligne $2$ de $B^2$ : $(B^2)_{21} = 0{,}1 + 0{,}12 + 0{,}02 = 0{,}24$ et $(B^2)_{22} = 0{,}05 + 0{,}36 + 0{,}06 = 0{,}47$. On a bien $0{,}24 + 0{,}47 + 0{,}29 = 1$.

> **Conclusion.** On obtient $(B^2)_{23} = \boxed{0{,}29}$.`,
    r`**Étape 1 — Interpréter les deux facteurs de la formule.**
Dans $(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}$, le premier facteur $(A^n)_{ik}$ est la probabilité d'aller de $i$ à $k$ en $n$ étapes, et le second $(A^m)_{kj}$ est la probabilité d'aller de $k$ à $j$ en $m$ étapes (par homogénéité, cela ne dépend pas de l'instant de départ).

**Étape 2 — Identifier le rôle de l'état $k$.**
Pour un trajet de $i$ à $j$ en $n+m$ étapes, l'état $k$ est celui que la chaîne occupe à l'étape $n$, entre le départ à l'étape $0$ et l'arrivée à l'étape $n+m$. C'est donc l'état intermédiaire de la décomposition.

**Étape 3 — Conclure.**
Le mot qui complète la phrase est « intermédiaire ».

> **Conclusion.** L'indice $k$ désigne l'état intermédiaire occupé à l'étape $n$ : la réponse est « intermédiaire ».`,
    r`**Étape 1 — Relire la formule de Chapman-Kolmogorov.**
$$(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}.$$
Ici $(A^n)_{ik} = \mathbb{P}(X_n = k \mid X_0 = i)$ et, par homogénéité, $(A^m)_{kj} = \mathbb{P}(X_{n+m} = j \mid X_n = k)$.

**Étape 2 — Vérifier les propositions A, B et C.**
À l'étape $n$, la chaîne occupe un unique état $k$ : les événements $\{X_n = k\}$ pour $k = 1, \ldots, r$ forment un système complet d'événements. La formule des probabilités totales donne alors la somme sur $k$ : A est vraie. La propriété de Markov affirme que, sachant $X_n = k$, l'état futur ne dépend pas du passé : la fin du trajet se calcule donc par $(A^m)_{kj}$ seule, ce qui justifie le produit : B est vraie. Enfin $A^{n+m} = A^nA^m$ est l'écriture matricielle de la formule : C est vraie.

**Étape 3 — Éliminer la proposition D.**
La somme porte sur tous les états $k$ de l'espace des états, soit $r$ termes, et pas seulement sur $k = i$ ou $k = j$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour aller de $i$ à $j$ en $n+m$ étapes, la chaîne se trouve dans un unique état $k$ à l'étape $n$. », la proposition B : « Conditionnellement à $X_n=k$, la fin du trajet est indépendante du passé (propriété de Markov). » et la proposition C : « Cette équation est la traduction matricielle de $A^{n+m} = A^nA^m$. ».`,
    r`**Étape 1 — Écrire la décomposition à l'étape $2$.**
Pour aller de l'état $1$ à l'état $2$ en trois étapes, on conditionne par l'état occupé à l'étape $2$ :
$$(A^3)_{12} = \sum_{k=1}^{2} (A^2)_{1k}\,a_{k2} = (A^2)_{11}a_{12} + (A^2)_{12}a_{22}.$$

**Étape 2 — Calculer la première ligne de $A^2$.**
$$(A^2)_{11} = 0{,}9 \times 0{,}9 + 0{,}1 \times 0{,}4 = 0{,}81 + 0{,}04 = 0{,}85,$$
$$(A^2)_{12} = 0{,}9 \times 0{,}1 + 0{,}1 \times 0{,}6 = 0{,}09 + 0{,}06 = 0{,}15.$$

**Étape 3 — Conclure et vérifier.**
$$(A^3)_{12} = 0{,}85 \times 0{,}1 + 0{,}15 \times 0{,}6 = 0{,}085 + 0{,}09 = 0{,}175.$$
Vérification : $(A^3)_{11} = 0{,}85 \times 0{,}9 + 0{,}15 \times 0{,}4 = 0{,}765 + 0{,}06 = 0{,}825$, et $0{,}825 + 0{,}175 = 1$. La première ligne de $A^3$ est bien une distribution.

> **Conclusion.** On obtient $\mathbb{P}(X_3=2 \mid X_0=1) = \boxed{0{,}175}$.`,
    r`**Étape 1 — Calculer $A^2$.**
Avec $A = \begin{pmatrix} p & 1-p \\ 1 & 0 \end{pmatrix}$, on obtient
$$A^2 = \begin{pmatrix} p \times p + (1-p) \times 1 & p(1-p) + (1-p) \times 0 \\ 1 \times p + 0 \times 1 & 1 \times (1-p) + 0 \times 0 \end{pmatrix} = \begin{pmatrix} p^2-p+1 & p(1-p) \\ p & 1-p \end{pmatrix}.$$

**Étape 2 — Décomposer $(A^3)_{12}$.**
Par Chapman-Kolmogorov avec $n=2$ et $m=1$ :
$$(A^3)_{12} = (A^2)_{11}a_{12} + (A^2)_{12}a_{22} = (p^2-p+1)(1-p) + p(1-p) \times 0 = (p^2-p+1)(1-p).$$

**Étape 3 — Développer et vérifier.**
$$(p^2-p+1)(1-p) = p^2-p+1 - p^3+p^2-p = -p^3+2p^2-2p+1.$$
Contrôle pour $p=0$ : $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, donc $A^3 = A$ et $(A^3)_{12} = 1$, ce que donne aussi la formule ($1$). Pour $p=\frac{1}{2}$ : $A^2 = \begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$ et $(A^3)_{12} = \frac{3}{4} \times \frac{1}{2} + \frac{1}{4} \times 0 = \frac{3}{8}$, tandis que $-\frac{1}{8}+\frac{1}{2}-1+1 = \frac{3}{8}$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{-p^3+2p^2-2p+1}$.`,
    r`**Étape 1 — Écrire Chapman-Kolmogorov pour $(C^3)_{21}$.**
Pour aller de l'état $2$ à l'état $1$ en trois étapes, on décompose à l'étape $2$ :
$$(C^3)_{21} = \sum_{k=1}^{2} (C^2)_{2k}\,c_{k1} = (C^2)_{21}c_{11} + (C^2)_{22}c_{21}.$$

**Étape 2 — Lire les coefficients et calculer.**
La deuxième ligne de $C^2$ est $(0{,}66\,;\,0{,}34)$, et dans $C$ on lit $c_{11} = 0{,}7$ et $c_{21} = 0{,}6$. Donc
$$(C^3)_{21} = 0{,}66 \times 0{,}7 + 0{,}34 \times 0{,}6 = 0{,}462 + 0{,}204 = 0{,}666.$$

**Étape 3 — Éliminer les distracteurs.**
$0{,}660$ est $(C^2)_{21}$ : c'est la valeur avant multiplication par $C$, donc une erreur d'étape. $0{,}334$ est le complément $1 - 0{,}666$, soit $(C^3)_{22}$ et non $(C^3)_{21}$. $0{,}670$ est $(C^2)_{11}$. Enfin $0{,}666 + 0{,}334 = 1$ : la deuxième ligne de $C^3$ est bien une distribution.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}666$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}1 & 0{,}9 \end{pmatrix}\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}1 & 0{,}9 \end{pmatrix} = \begin{pmatrix} 0{,}36+0{,}04 & 0{,}24+0{,}36 \\ 0{,}06+0{,}09 & 0{,}04+0{,}81 \end{pmatrix} = \begin{pmatrix} 0{,}40 & 0{,}60 \\ 0{,}15 & 0{,}85 \end{pmatrix}.$$

**Étape 2 — Appliquer Chapman-Kolmogorov avec $n=m=2$.**
$$(A^4)_{11} = \sum_{k=1}^{2} (A^2)_{1k}(A^2)_{k1} = (A^2)_{11}(A^2)_{11} + (A^2)_{12}(A^2)_{21}.$$

**Étape 3 — Calculer et vérifier.**
$$(A^4)_{11} = 0{,}40 \times 0{,}40 + 0{,}60 \times 0{,}15 = 0{,}16 + 0{,}09 = 0{,}25.$$
Vérification : $(A^4)_{12} = 0{,}40 \times 0{,}60 + 0{,}60 \times 0{,}85 = 0{,}24 + 0{,}51 = 0{,}75$, et la première ligne de $A^4$ somme à $0{,}25 + 0{,}75 = 1$.

> **Conclusion.** On obtient $(A^4)_{11} = \boxed{0{,}25}$.`,
    r`**Étape 1 — Décortiquer la formule.**
$(A^{n+m})_{ij} = \mathbb{P}(X_{n+m} = j \mid X_0 = i)$. On conditionne par l'état $X_n$ occupé à l'étape $n$ :
$$\mathbb{P}(X_{n+m} = j \mid X_0 = i) = \sum_{k=1}^{r} \mathbb{P}(X_n = k \mid X_0 = i)\,\mathbb{P}(X_{n+m} = j \mid X_n = k).$$
Par homogénéité, le premier facteur vaut $(A^n)_{ik}$ et le second $(A^m)_{kj}$.

**Étape 2 — Rôle de la propriété de Markov.**
La propriété de Markov justifie que le second facteur ne dépende que de l'état présent $X_n = k$, et non du détail du trajet antérieur. C'est précisément l'argument de la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A est faux : les matrices stochastiques ne commutent pas en général, et l'égalité $A^{n+m} = A^nA^m$ vient seulement du fait que l'on multiplie des puissances d'une même matrice. C est faux : $i$ et $j$ peuvent être égaux ou distincts. D est faux : le fait que les lignes de $A$ somment à $1$ assure que $A$ est stochastique, mais n'explique pas l'égalité $A^{n+m} = A^nA^m$, qui découle de l'associativité du produit matriciel.

> **Conclusion.** La bonne réponse est la proposition B : « Pour aller de $i$ à $j$ en $n+m$ étapes, la chaîne passe par un unique état $k$ à l'étape $n$, et la propriété de Markov permet de multiplier les probabilités. ».`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$P_1 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}\begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}3 \times 0{,}5 + 0{,}7 \times 0{,}2 & 0{,}3 \times 0{,}5 + 0{,}7 \times 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}29 & 0{,}71 \end{pmatrix}.$$
On vérifie que $0{,}29 + 0{,}71 = 1$.

**Étape 2 — Calculer la première composante de $P_2 = P_1A$.**
$$\mathbb{P}(X_2 = 1) = 0{,}29 \times 0{,}5 + 0{,}71 \times 0{,}2 = 0{,}145 + 0{,}142 = 0{,}287.$$

**Étape 3 — Vérifier par $A^2$.**
On a $(A^2)_{11} = 0{,}25 + 0{,}1 = 0{,}35$ et $(A^2)_{21} = 0{,}1 + 0{,}16 = 0{,}26$, donc
$$\mathbb{P}(X_2 = 1) = 0{,}3 \times 0{,}35 + 0{,}7 \times 0{,}26 = 0{,}105 + 0{,}182 = 0{,}287.$$
Les deux méthodes concordent, et $\mathbb{P}(X_2 = 2) = 1 - 0{,}287 = 0{,}713$.

> **Conclusion.** On obtient $\mathbb{P}(X_2 = 1) = \boxed{0{,}287}$.`,
    r`**Étape 1 — Écrire la formule générale.**
Pour une matrice de transition $A = (a_{ij})$ à deux états, l'équation de Chapman-Kolmogorov donne, pour tous $i,j$ :
$$(A^3)_{ij} = \sum_{k=1}^{2} (A^2)_{ik}a_{kj} = (A^2)_{i1}a_{1j} + (A^2)_{i2}a_{2j}.$$

**Étape 2 — Vérifier les propositions A et B.**
Pour $i=j=1$ : $(A^3)_{11} = (A^2)_{11}a_{11} + (A^2)_{12}a_{21}$ : la proposition A est vraie. Pour $i=1$ et $j=2$ : $(A^3)_{12} = (A^2)_{11}a_{12} + (A^2)_{12}a_{22}$ : la proposition B est vraie.

**Étape 3 — Vérifier D et éliminer C.**
Pour $i=2$ et $j=1$ : $(A^3)_{21} = (A^2)_{21}a_{11} + (A^2)_{22}a_{21}$ : la proposition D est vraie. Dans la proposition C, le second terme $(A^2)_{21}a_{21}$ mélange le coefficient $(A^2)_{21}$ avec $a_{21}$ ; pour $i=j=1$, il faudrait $(A^2)_{12}a_{21}$. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(A^3)_{11} = (A^2)_{11}a_{11} + (A^2)_{12}a_{21}$ », la proposition B : « $(A^3)_{12} = (A^2)_{11}a_{12} + (A^2)_{12}a_{22}$ » et la proposition D : « $(A^3)_{21} = (A^2)_{21}a_{11} + (A^2)_{22}a_{21}$ ».`,
    r`**Étape 1 — Calculer la deuxième ligne de $A^2$.**
Avec $A = \begin{pmatrix} p & 1-p \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$ :
$$(A^2)_{21} = a_{21}a_{11} + a_{22}a_{21} = \frac{1}{2} \times p + \frac{1}{2} \times \frac{1}{2} = \frac{p}{2} + \frac{1}{4},$$
$$(A^2)_{22} = a_{21}a_{12} + a_{22}a_{22} = \frac{1}{2}(1-p) + \frac{1}{2} \times \frac{1}{2} = \frac{3}{4} - \frac{p}{2}.$$

**Étape 2 — Décomposer $(A^3)_{22}$.**
Par Chapman-Kolmogorov avec $n=2$ et $m=1$ :
$$(A^3)_{22} = (A^2)_{21}a_{12} + (A^2)_{22}a_{22} = \left(\frac{p}{2} + \frac{1}{4}\right)(1-p) + \left(\frac{3}{4} - \frac{p}{2}\right) \times \frac{1}{2}.$$

**Étape 3 — Développer et vérifier.**
$$\left(\frac{p}{2} + \frac{1}{4}\right)(1-p) = \frac{p}{2} - \frac{p^2}{2} + \frac{1}{4} - \frac{p}{4}, \qquad \left(\frac{3}{4} - \frac{p}{2}\right) \times \frac{1}{2} = \frac{3}{8} - \frac{p}{4}.$$
La somme vaut $-\frac{p^2}{2} + \frac{5}{8}$. En multipliant par $8$ : $8(A^3)_{22} = 5 - 4p^2$. Contrôle pour $p=0$ : $A = \begin{pmatrix} 0 & 1 \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$, $A^2 = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{4} & \frac{3}{4} \end{pmatrix}$ et $(A^3)_{22} = \frac{1}{4} \times 1 + \frac{3}{4} \times \frac{1}{2} = \frac{5}{8}$, d'où $8(A^3)_{22} = 5$. Pour $p=1$ : $(A^3)_{22} = \frac{1}{8}$ et $5 - 4 = 1$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{5-4p^2}$.`,
    r`**Étape 1 — Écrire la décomposition à l'étape $1$.**
Pour aller de l'état $1$ à l'état $3$ en trois étapes, on conditionne par l'état $k$ occupé à l'étape $1$ :
$$(B^3)_{13} = \sum_{k=1}^{3} b_{1k}(B^2)_{k3} = 0{,}4(B^2)_{13} + 0{,}3(B^2)_{23} + 0{,}3(B^2)_{33}.$$

**Étape 2 — Calculer la troisième colonne de $B^2$.**
$$(B^2)_{13} = 0{,}4 \times 0{,}3 + 0{,}3 \times 0{,}3 + 0{,}3 \times 0{,}6 = 0{,}12 + 0{,}09 + 0{,}18 = 0{,}39,$$
$$(B^2)_{23} = 0{,}2 \times 0{,}3 + 0{,}5 \times 0{,}3 + 0{,}3 \times 0{,}6 = 0{,}06 + 0{,}15 + 0{,}18 = 0{,}39,$$
$$(B^2)_{33} = 0{,}1 \times 0{,}3 + 0{,}3 \times 0{,}3 + 0{,}6 \times 0{,}6 = 0{,}03 + 0{,}09 + 0{,}36 = 0{,}48.$$

**Étape 3 — Sommer et vérifier autrement.**
$$(B^3)_{13} = 0{,}4 \times 0{,}39 + 0{,}3 \times 0{,}39 + 0{,}3 \times 0{,}48 = 0{,}156 + 0{,}117 + 0{,}144 = 0{,}417.$$
Vérification par l'autre décomposition $(B^3)_{13} = \sum_k (B^2)_{1k}b_{k3}$ : la première ligne de $B^2$ vaut $(0{,}25\,;\,0{,}36\,;\,0{,}39)$, et $0{,}25 \times 0{,}3 + 0{,}36 \times 0{,}3 + 0{,}39 \times 0{,}6 = 0{,}075 + 0{,}108 + 0{,}234 = 0{,}417$. Les deux calculs concordent.

> **Conclusion.** On obtient $\mathbb{P}(X_3=3 \mid X_0=1) = \boxed{0{,}417}$.`,
    r`**Étape 1 — Interpréter l'égalité $A^{n+m} = A^nA^m$.**
L'équation de Chapman-Kolmogorov n'est que la traduction, coefficient par coefficient, de l'égalité matricielle $A^{n+m} = A^nA^m$, valable pour tous entiers $n,m \ge 0$. Elle exprime que le produit de deux puissances de $A$ est encore une puissance de $A$.

**Étape 2 — Lien avec la commutativité.**
Deux matrices $M$ et $N$ commutent lorsque $MN = NM$. Ici, pour tous $n,m$,
$$A^nA^m = A^{n+m} = A^{m+n} = A^mA^n.$$
Les puissances d'une même matrice commutent donc entre elles. Attention : cela ne signifie pas que $A$ commute avec une matrice quelconque.

**Étape 3 — Conclure.**
Le verbe qui complète la phrase est « commutent ».

> **Conclusion.** Les puissances d'une même matrice de transition commutent entre elles : la réponse est « commutent ».`,
    r`**Étape 1 — Reconnaître Chapman-Kolmogorov.**
L'équation de Chapman-Kolmogorov affirme que, pour tous entiers $n,m$ et tous états $i,j$ :
$$(A^{n+m})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^m)_{kj}.$$
En choisissant $m = n$, on obtient exactement $(A^{2n})_{ij} = \sum_{k=1}^{r} (A^n)_{ik}(A^n)_{kj}$. L'affirmation de l'élève est donc vraie pour tout $n \in \mathbb{N}$.

**Étape 2 — Éliminer les propositions B et C.**
La proposition B remplace $(A^n)_{kj}$ par $(A^n)_{jk}$ : le produit ferait intervenir la ligne $j$ de $A^n$ et non sa colonne $j$. C'est faux en général ; par exemple, la somme $\sum_k (A^n)_{1k}^2$ n'a aucune raison de valoir $(A^{2n})_{11}$. La proposition C restreint l'égalité au cas $i=j$, alors que la formule vaut pour tous les couples d'états $(i,j)$, y compris $i \neq j$. Elle est fausse.

**Étape 3 — Éliminer la proposition D.**
La proposition D prétend que Chapman-Kolmogorov ne s'applique qu'avec $n=m=1$. C'est faux : l'énoncé du cours vaut pour tous $n,m \in \mathbb{N}$, et le choix $n=m$ est précisément une application légitime de la formule.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est vraie : c'est l'équation de Chapman-Kolmogorov avec $n=m$. ».`,
    r`**Étape 1 — Calculer $A^2$.**
Avec $A = \begin{pmatrix} 1-p & p \\ p & 1-p \end{pmatrix}$ :
$$(A^2)_{11} = (1-p)^2 + p \times p = (1-p)^2 + p^2, \qquad (A^2)_{12} = (1-p)p + p(1-p) = 2p(1-p).$$
Par symétrie (ou calcul direct), $(A^2)_{21} = 2p(1-p)$ et $(A^2)_{22} = (1-p)^2 + p^2$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions C et D.**
La matrice $A$ est de la forme $\begin{pmatrix} a & 1-a \\ 1-a & a \end{pmatrix}$ avec $a = 1-p$. Le produit de deux matrices de cette forme reste de cette forme : si $M = \begin{pmatrix} a & b \\ b & a \end{pmatrix}$ avec $a+b = 1$ et $N = \begin{pmatrix} c & d \\ d & c \end{pmatrix}$ avec $c+d = 1$, alors $MN = \begin{pmatrix} ac+bd & ad+bc \\ ad+bc & ac+bd \end{pmatrix}$ et $(ac+bd) + (ad+bc) = (a+b)(c+d) = 1$. Une récurrence montre que $A^n$ est de cette forme pour tout $n \ge 1$ : la proposition C est vraie. Pour $i=j=1$, Chapman-Kolmogorov donne $(A^{n+m})_{11} = (A^n)_{11}(A^m)_{11} + (A^n)_{12}(A^m)_{21}$ : la proposition D est vraie.

**Étape 3 — Éliminer la proposition B.**
La proposition B additionne les coefficients $(A^n)_{12}$ et $(A^m)_{12}$, ce qui est faux : la formule fait intervenir un produit et une somme sur l'état intermédiaire. Pour $p = \frac{1}{2}$, toutes les lignes de $A$ valent $\left(\frac{1}{2}\,;\,\frac{1}{2}\right)$, donc $(A^n)_{12} = \frac{1}{2}$ pour tout $n \ge 1$, alors que $(A^n)_{12} + (A^m)_{12} = 1 \neq \frac{1}{2} = (A^{n+m})_{12}$. La proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2 = \begin{pmatrix} (1-p)^2+p^2 & 2p(1-p) \\ 2p(1-p) & (1-p)^2+p^2 \end{pmatrix}$ », la proposition C : « Pour tout $n \ge 1$, $A^n$ est de la forme $\begin{pmatrix} a_n & 1-a_n \\ 1-a_n & a_n \end{pmatrix}$. » et la proposition D : « $(A^{n+m})_{11} = (A^n)_{11}(A^m)_{11} + (A^n)_{12}(A^m)_{21}$ ».`,
    r`**Étape 1 — Calculer la première ligne de $A^2$.**
Avec $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ p & 1-p \end{pmatrix}$ :
$$(A^2)_{11} = \frac{1}{2} \times \frac{1}{2} + \frac{1}{2} \times p = \frac{1}{4} + \frac{p}{2}, \qquad (A^2)_{12} = \frac{1}{2} \times \frac{1}{2} + \frac{1}{2} \times (1-p) = \frac{3}{4} - \frac{p}{2}.$$

**Étape 2 — Décomposer $(A^3)_{11}$.**
Par Chapman-Kolmogorov avec $n=2$ et $m=1$ :
$$(A^3)_{11} = (A^2)_{11}a_{11} + (A^2)_{12}a_{21} = \left(\frac{1}{4} + \frac{p}{2}\right) \times \frac{1}{2} + \left(\frac{3}{4} - \frac{p}{2}\right) \times p.$$

**Étape 3 — Développer et vérifier.**
$$(A^3)_{11} = \frac{1}{8} + \frac{p}{4} + \frac{3p}{4} - \frac{p^2}{2} = \frac{1}{8} + p - \frac{p^2}{2},$$
donc $8(A^3)_{11} = 1 + 8p - 4p^2$. Contrôle pour $p=0$ : $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 0 & 1 \end{pmatrix}$, $A^2 = \begin{pmatrix} \frac{1}{4} & \frac{3}{4} \\ 0 & 1 \end{pmatrix}$ et $(A^3)_{11} = \frac{1}{4} \times \frac{1}{2} = \frac{1}{8}$, d'où $8(A^3)_{11} = 1$. Pour $p=1$ : $A = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 1 & 0 \end{pmatrix}$, $A^2 = \begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$ et $(A^3)_{11} = \frac{3}{4} \times \frac{1}{2} + \frac{1}{4} \times 1 = \frac{5}{8}$, d'où $8(A^3)_{11} = 5 = 1 + 8 - 4$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{1+8p-4p^2}$.`,
    r`**Étape 1 — Calculer $A^2$ par Chapman-Kolmogorov.**
Avec $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ :
$$(A^2)_{11} = 0{,}8 \times 0{,}8 + 0{,}2 \times 0{,}5 = 0{,}64 + 0{,}10 = 0{,}74, \qquad (A^2)_{12} = 0{,}8 \times 0{,}2 + 0{,}2 \times 0{,}5 = 0{,}16 + 0{,}10 = 0{,}26,$$
$$(A^2)_{21} = 0{,}5 \times 0{,}8 + 0{,}5 \times 0{,}5 = 0{,}40 + 0{,}25 = 0{,}65, \qquad (A^2)_{22} = 0{,}5 \times 0{,}2 + 0{,}5 \times 0{,}5 = 0{,}10 + 0{,}25 = 0{,}35.$$

**Étape 2 — Utiliser la distribution initiale.**
$P_2 = P_0A^2 = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \end{pmatrix} \begin{pmatrix} 0{,}74 & 0{,}26 \\ 0{,}65 & 0{,}35 \end{pmatrix}$. La deuxième composante vaut
$$\mathbb{P}(X_2 = 2) = \frac{1}{2} \times 0{,}26 + \frac{1}{2} \times 0{,}35 = 0{,}13 + 0{,}175 = 0{,}305.$$

**Étape 3 — Éliminer les distracteurs et vérifier.**
$0{,}260$ est $(A^2)_{12}$, $0{,}350$ est $(A^2)_{22}$ : ce sont des coefficients de $A^2$, pas la probabilité demandée qui est une moyenne pondérée par $P_0$. $0{,}610$ est la somme $(A^2)_{12} + (A^2)_{22}$, obtenue en oubliant le facteur $\frac{1}{2}$. Enfin $\mathbb{P}(X_2 = 1) = \frac{1}{2}(0{,}74 + 0{,}65) = 0{,}695$ et $0{,}695 + 0{,}305 = 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}305$ ».`,
  ],
  "exp-graphes-markov-p5-s5": [
    r`**Étape 1 — Développer le produit $P_nA$.**
Si toutes les lignes de $A$ sont égales à la distribution $v = (v_1\,;\,\ldots\,;\,v_r)$, alors $a_{ij} = v_j$ pour tous $i,j$. Le coefficient d'indice $j$ de la matrice ligne $P_nA$ vaut donc
$$(P_nA)_j = \sum_{i=1}^{r} p_{n,i}\,a_{ij} = \sum_{i=1}^{r} p_{n,i}\,v_j = \left(\sum_{i=1}^{r} p_{n,i}\right) v_j = v_j,$$
car $P_n$ est une distribution, donc $\sum_i p_{n,i} = 1$.

**Étape 2 — Conclure pour $P_{n+1}$.**
On obtient $P_{n+1} = P_nA = v$, et ceci pour n'importe quelle distribution $P_n$ de départ : la distribution « oublie » $P_n$ en une seule étape.

**Étape 3 — Éliminer les distracteurs.**
La proposition A n'est vraie que si $P_n$ est déjà égale à $v$. La proposition C divise par le nombre d'états $r$, ce qui n'a pas de sens ici : la somme des coefficients de $P_n$ vaut $1$, pas $r$. La proposition D est fausse : le calcul ci-dessus montre que $P_{n+1} = v$ même lorsque $P_n \neq v$.

> **Conclusion.** La bonne réponse est la proposition B : « $P_{n+1} = v$ ».`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$P_1 = \begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}\begin{pmatrix} 0{,}25 & 0{,}75 \\ 0{,}25 & 0{,}75 \end{pmatrix} = \begin{pmatrix} 0{,}6 \times 0{,}25 + 0{,}4 \times 0{,}25 & 0{,}6 \times 0{,}75 + 0{,}4 \times 0{,}75 \end{pmatrix}.$$
Comme $0{,}6 + 0{,}4 = 1$, on obtient $P_1 = \begin{pmatrix} 0{,}25 & 0{,}75 \end{pmatrix}$.

**Étape 2 — Lire la probabilité demandée.**
La première composante de $P_1$ est $\mathbb{P}(X_1 = 1) = 0{,}25$.

**Étape 3 — Vérifier avec la propriété des lignes égales.**
Les deux lignes de $A$ sont égales à $v = (0{,}25\,;\,0{,}75)$. Pour toute distribution $P_0 = (p_{0,1}\,;\,p_{0,2})$, on a $P_1 = (p_{0,1}+p_{0,2})\,v = v$. On retrouve bien $(0{,}25\,;\,0{,}75)$, et $0{,}25 + 0{,}75 = 1$.

> **Conclusion.** On obtient $\mathbb{P}(X_1 = 1) = \boxed{0{,}25}$.`,
    r`**Étape 1 — Établir le critère.**
La distribution de $X_1$ est $P_1 = P_0A$. Pour que $P_1$ ne dépende pas de $P_0$, il faut et il suffit que toutes les lignes de $A$ soient égales à une même distribution $v$ : alors $P_1 = P_0A = \left(\sum_i p_{0,i}\right)v = v$ pour toute distribution $P_0$.

**Étape 2 — Vérifier $A_1$ et $A_3$.**
$A_1$ a ses deux lignes égales à $(0{,}4\,;\,0{,}6)$ : pour toute $P_0$, $P_1 = (0{,}4\,;\,0{,}6)$. $A_3$ a ses trois lignes égales à $\left(\frac{1}{3}\,;\,\frac{1}{3}\,;\,\frac{1}{3}\right)$ : pour toute $P_0$, $P_1 = \left(\frac{1}{3}\,;\,\frac{1}{3}\,;\,\frac{1}{3}\right)$. Ces deux matrices conviennent.

**Étape 3 — Éliminer $A_2$ et $A_4$.**
Pour $A_2$, avec $P_0 = (1\,;\,0)$ on obtient $P_1 = (0{,}4\,;\,0{,}6)$, tandis qu'avec $P_0 = (0\,;\,1)$ on obtient $P_1 = (0{,}6\,;\,0{,}4)$ : $P_1$ dépend de $P_0$. Pour $A_4$, $P_0 = (1\,;\,0)$ donne $P_1 = (0{,}5\,;\,0{,}5)$ et $P_0 = (0\,;\,1)$ donne $P_1 = (0{,}2\,;\,0{,}8)$ : $P_1$ dépend encore de $P_0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A_1 = \begin{pmatrix} 0{,}4 & 0{,}6 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ » et la proposition C : « $A_3 = \begin{pmatrix} \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{1}{3} & \frac{1}{3} \end{pmatrix}$ ».`,
    r`**Étape 1 — Loi de $X_1$ sachant $X_0$.**
Si toutes les lignes de $A$ valent $v$, alors pour tout état $i$ et tout état $j$, $\mathbb{P}(X_1 = j \mid X_0 = i) = a_{ij} = v_j$. La loi conditionnelle de $X_1$ sachant $X_0 = i$ est donc $v$, indépendamment de $i$ : $X_1$ suit la loi $v$ et est indépendante de $X_0$.

**Étape 2 — Généraliser aux étapes suivantes.**
Le même raisonnement donne $P_n = v$ pour tout $n \ge 1$. De plus, pour tous états $i_0, \ldots, i_n$,
$$\mathbb{P}(X_{n+1} = j \mid X_0 = i_0, \ldots, X_n = i_n) = a_{i_n j} = v_j,$$
donc la loi conditionnelle de $X_{n+1}$ sachant tout le passé vaut encore $v$. En multipliant, la loi jointe vérifie $\mathbb{P}(X_1 = i_1, \ldots, X_n = i_n) = v_{i_1} \cdots v_{i_n}$.

**Étape 3 — Conclure.**
Les variables $X_1, X_2, \ldots$ sont indépendantes entre elles, de même loi $v$, et indépendantes de $X_0$. On parle de tirages indépendants.

> **Conclusion.** Les variables $X_1, X_2, \ldots$ sont indépendantes entre elles : la réponse est « indépendantes ».`,
    r`**Étape 1 — Identifier la distribution commune des lignes.**
Les trois lignes de $A$ sont égales à $v = (0{,}5\,;\,0{,}25\,;\,0{,}25)$. On vérifie que $0{,}5 + 0{,}25 + 0{,}25 = 1$.

**Étape 2 — Appliquer le cours sur les lignes égales.**
Pour toute distribution $P_n$, le coefficient $j$ de $P_nA$ vaut $\sum_i p_{n,i}a_{ij} = \left(\sum_i p_{n,i}\right)v_j = v_j$. Donc $P_{n+1} = v$. En particulier $P_1 = P_2 = P_3 = v = (0{,}5\,;\,0{,}25\,;\,0{,}25)$, et cela quelle que soit la distribution initiale $P_0$ choisie.

**Étape 3 — Lire la réponse et vérifier.**
$\mathbb{P}(X_3 = 1)$ est la première composante de $P_3$, soit $0{,}5$. La distribution initiale $P_0 = (0{,}1\,;\,0{,}3\,;\,0{,}6)$ n'influence pas le résultat ; la valeur $0{,}5$ ne dépend pas de l'étape $n$.

> **Conclusion.** On obtient $\mathbb{P}(X_3 = 1) = \boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer $P_1 = P_0A$.**
$$P_1 = \begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}3 & 0{,}7 \end{pmatrix} = \begin{pmatrix} (0{,}8+0{,}2) \times 0{,}3 & (0{,}8+0{,}2) \times 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}.$$

**Étape 2 — Calculer $P_2 = P_1A$.**
$$P_2 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}3 & 0{,}7 \end{pmatrix} = \begin{pmatrix} (0{,}3+0{,}7) \times 0{,}3 & (0{,}3+0{,}7) \times 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}.$$

**Étape 3 — Lire la réponse et vérifier.**
La première composante de $P_2$ vaut $\mathbb{P}(X_2 = 1) = 0{,}3$. Ce résultat est cohérent avec le cas des lignes égales : les deux lignes de $A$ valent $v = (0{,}3\,;\,0{,}7)$, donc $P_1 = v$ puis $P_2 = v$, indépendamment de $P_0$.

> **Conclusion.** On obtient $\mathbb{P}(X_2 = 1) = \boxed{0{,}3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Notons $v = (v_1\,;\,\ldots\,;\,v_r)$ la distribution commune des lignes de $A$, donc $a_{ij} = v_j$. Alors $(A^2)_{ij} = \sum_k a_{ik}a_{kj} = \sum_k v_k v_j = v_j \sum_k v_k = v_j = a_{ij}$ : on a bien $A^2 = A$, la proposition A est vraie. De plus, pour toute distribution $P_0$, $P_1 = P_0A = \left(\sum_i p_{0,i}\right)v = v$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition D.**
On vient de voir que $P_1 = v$. Si $P_n = v$, alors $P_{n+1} = vA = v$ puisque chaque ligne de $A$ vaut $v$. Par récurrence, $P_n = v$ pour tout $n \ge 1$ : la proposition D est vraie.

**Étape 3 — Éliminer la proposition C.**
La proposition C est fausse : dès $n = 1$, $P_n = v$ ne dépend plus de $P_0$. a fortiori pour $n \ge 2$. La distribution initiale est oubliée en une seule étape.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2 = A$. », la proposition B : « Pour toute distribution initiale $P_0$, $P_1 = v$. » et la proposition D : « Pour tout $n \ge 1$, $P_n = v$. ».`,
    r`**Étape 1 — Mettre en évidence la mémoire du tirage.**
Prenons une urne contenant $4$ boules rouges et $2$ boules bleues, et tirons sans remise. Comparons deux histoires qui aboutissent toutes deux à $X_2 = R$ :
- si $X_1 = R$ et $X_2 = R$, il reste $2$ rouges et $2$ bleues, donc $\mathbb{P}(X_3 = R \mid X_1 = R, X_2 = R) = \frac{2}{4} = 0{,}5$ ;
- si $X_1 = B$ et $X_2 = R$, il reste $3$ rouges et $1$ bleue, donc $\mathbb{P}(X_3 = R \mid X_1 = B, X_2 = R) = \frac{3}{4} = 0{,}75$.

**Étape 2 — Interpréter.**
Les deux probabilités conditionnelles sont différentes alors que l'état présent $X_2 = R$ est le même : la probabilité que $X_3$ soit rouge dépend du nombre de boules rouges déjà tirées, c'est-à-dire de tout le passé, et pas seulement de la couleur $X_2$.

**Étape 3 — Conclure.**
La propriété de Markov n'est pas vérifiée : ce processus n'est pas une chaîne de Markov homogène sur $\{R, B\}$.

> **Conclusion.** Le processus n'est pas une chaîne de Markov homogène : la réponse est « non ».`,
    r`**Étape 1 — État de l'urne après deux boules rouges.**
L'urne contient au départ $4$ rouges et $2$ bleues, soit $6$ boules. Après $X_1 = R$, il reste $3$ rouges et $2$ bleues. Après $X_2 = R$, il reste $2$ rouges et $2$ bleues, soit $4$ boules.

**Étape 2 — Calculer la probabilité conditionnelle.**
Sachant $X_1 = R$ et $X_2 = R$, la troisième boule est tirée parmi les $4$ boules restantes, dont $2$ rouges :
$$\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = R) = \frac{2}{4} = 0{,}5.$$

**Étape 3 — Comparer avec une autre histoire.**
Si l'on savait seulement $X_2 = R$ sans connaître $X_1$, la réponse ne serait pas déterminée : avec l'histoire $X_1 = B$ puis $X_2 = R$, il resterait $3$ rouges et $1$ bleue et la probabilité vaudrait $\frac{3}{4}$. Cette dépendance au passé confirme que les tirages sans remise ne forment pas une chaîne de Markov.

> **Conclusion.** On obtient $\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = R) = \boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer $P_1$.**
Les deux lignes de $A$ sont égales à $v = (p\,;\,1-p)$. Pour $P_0 = \begin{pmatrix} \frac{1}{4} & \frac{3}{4} \end{pmatrix}$, on a $\frac{1}{4} + \frac{3}{4} = 1$, donc
$$P_1 = P_0A = \left(\frac{1}{4} + \frac{3}{4}\right)v = v = \begin{pmatrix} p & 1-p \end{pmatrix}.$$

**Étape 2 — Calculer $P_2$.**
Comme $P_1 = v$ et que chaque ligne de $A$ vaut $v$, on obtient
$$P_2 = P_1A = vA = (p + 1-p)\,v = v = \begin{pmatrix} p & 1-p \end{pmatrix}.$$

**Étape 3 — Lire la réponse et vérifier.**
La première composante de $P_2$ vaut $\mathbb{P}(X_2 = 1) = p$. On contrôle que $\mathbb{P}(X_2 = 1) + \mathbb{P}(X_2 = 2) = p + (1-p) = 1$, et que le résultat ne dépend pas de $P_0$.

> **Conclusion.** L'expression demandée est $\boxed{p}$.`,
    r`**Étape 1 — Ce qu'exige la propriété de Markov.**
Pour une chaîne de Markov homogène, la loi du prochain état ne dépend que de l'état présent :
$$\mathbb{P}(X_{n+1} = j \mid X_0 = i_0, \ldots, X_{n-1} = i_{n-1}, X_n = i) = a_{ij}.$$
Ici $a_{ij}$ doit être un nombre fixé à l'avance, qui ne dépend ni de $n$ ni du passé.

**Étape 2 — Ce qui se passe dans une urne sans remise.**
Sans remise, la composition de l'urne change à chaque tirage : la probabilité de tirer une boule rouge au tirage $n+1$ dépend du nombre de boules rouges déjà tirées, donc de toute l'histoire. Par exemple, avec $4$ rouges et $2$ bleues, $\mathbb{P}(X_3 = R \mid X_1 = R, X_2 = R) = \frac{2}{4} = 0{,}5$, tandis que $\mathbb{P}(X_3 = R \mid X_1 = B, X_2 = R) = \frac{3}{4} = 0{,}75$ : à état présent $X_2 = R$ identique, les probabilités diffèrent.

**Étape 3 — Éliminer les distracteurs.**
A est faux : ce n'est pas l'équiprobabilité qui est en cause, mais la mémoire du tirage. B est faux : le problème n'est pas qu'une matrice de transition serait mal normalisée, mais qu'aucun $a_{ij}$ indépendant du passé ne peut être défini. D est faux : le nombre de boules diminue et l'espace des états $\{R, B\}$ reste le même. Seule C donne la bonne raison.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que la probabilité que la boule suivante soit rouge dépend du nombre de boules rouges déjà tirées, et pas seulement de la couleur de la dernière boule. ».`,
    r`**Étape 1 — Avec remise, la composition de l'urne est constante.**
L'urne contient toujours $6$ boules rouges et $4$ boules bleues, soit $10$ boules, avant chaque tirage. La probabilité de tirer une boule rouge vaut donc $\frac{6}{10} = 0{,}6$ à chaque tirage, et les tirages successifs sont indépendants.

**Étape 2 — Calculer la probabilité conditionnelle.**
Comme $X_3$ est indépendante des tirages précédents,
$$\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = B) = \mathbb{P}(X_3 = R) = \frac{6}{10} = 0{,}6.$$

**Étape 3 — Interpréter avec la matrice de transition.**
La matrice de transition est $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ : ses deux lignes sont égales à $v = (0{,}6\,;\,0{,}4)$. On est dans le cas des tirages indépendants : $P_n = v$ pour tout $n \ge 1$, et la connaissance de $X_1$ et $X_2$ n'apporte aucune information sur $X_3$.

> **Conclusion.** On obtient $\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = B) = \boxed{0{,}6}$.`,
    r`**Étape 1 — Vérifier les processus avec remise ou indépendants.**
Avec remise, la composition de l'urne reste identique à chaque tirage : la probabilité de chaque couleur est constante, et la loi du tirage suivant ne dépend que de l'état présent (en fait elle ne dépend même pas du passé). C'est une chaîne de Markov homogène : A est vraie. De même, pour une suite de tirages indépendants de même loi, $\mathbb{P}(X_{n+1} = j \mid X_0, \ldots, X_n)$ ne dépend ni du passé ni de $n$, donc la propriété de Markov et l'homogénéité sont vérifiées : C est vraie.

**Étape 2 — Éliminer le cas sans remise.**
Sans remise, la probabilité de tirer une rouge au tirage suivant dépend du nombre de boules rouges déjà sorties. Avec $4$ rouges et $2$ bleues par exemple, $\mathbb{P}(X_3 = R \mid X_1 = R, X_2 = R) = \frac{1}{2}$ alors que $\mathbb{P}(X_3 = R \mid X_1 = B, X_2 = R) = \frac{3}{4}$ : la propriété de Markov échoue. B est fausse.

**Étape 3 — Éliminer le dernier cas.**
Si la loi de transition change à chaque étape, la chaîne n'est pas homogène : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tirer des boules avec remise dans une urne et noter la couleur de chaque tirage. » et la proposition C : « Répéter des tirages indépendants de même loi et noter le résultat de chaque tirage. ».`,
    r`**Étape 1 — État de l'urne après un bleu puis un rouge.**
L'urne contient au départ $6$ rouges et $4$ bleues, soit $10$ boules. Après $X_1 = B$, il reste $6$ rouges et $3$ bleues, soit $9$ boules. Après $X_2 = R$, il reste $5$ rouges et $3$ bleues, soit $8$ boules.

**Étape 2 — Calculer la probabilité conditionnelle.**
Sachant $X_1 = B$ et $X_2 = R$, la troisième boule est tirée parmi les $8$ boules restantes, dont $5$ rouges :
$$\mathbb{P}(X_3 = R \mid X_1 = B,\ X_2 = R) = \frac{5}{8} = 0{,}625.$$

**Étape 3 — Vérifier que le passé compte.**
Si l'on ne conditionnait que par $X_2 = R$, sans connaître $X_1$, l'état de l'urne ne serait pas déterminé : après un seul rouge retiré, il resterait $5$ rouges et $4$ bleues, d'où une probabilité $\frac{5}{9} \approx 0{,}556$, différente de $0{,}625$. Le résultat dépend bien de l'ordre exact des tirages précédents.

> **Conclusion.** On obtient $\mathbb{P}(X_3 = R \mid X_1 = B,\ X_2 = R) = \boxed{0{,}625}$.`,
    r`**Étape 1 — Identifier la distribution commune des lignes.**
Les trois lignes de $A$ sont égales à $v = (p\,;\,1-2p\,;\,p)$. On vérifie que $p + (1-2p) + p = 1$, donc $v$ est bien une distribution de probabilité pour $p \in \left[0, \frac{1}{2}\right]$.

**Étape 2 — Appliquer le résultat sur les lignes égales.**
Pour toute distribution $P_n = (p_{n,1}\,;\,p_{n,2}\,;\,p_{n,3})$, le coefficient $j$ de $P_nA$ vaut $\sum_{i=1}^{3} p_{n,i}a_{ij} = \left(\sum_{i=1}^{3} p_{n,i}\right)v_j = v_j$. Donc $P_{n+1} = v$ pour tout $n \ge 1$, en particulier $P_3 = v$.

**Étape 3 — Lire la réponse et vérifier.**
La deuxième composante de $P_3$ est $\mathbb{P}(X_3 = 2) = 1-2p$. Contrôle pour $p=0$ : $v = (0\,;\,1\,;\,0)$ et $\mathbb{P}(X_3 = 2) = 1 = 1 - 0$. Pour $p = \frac{1}{2}$ : $v = \left(\frac{1}{2}\,;\,0\,;\,\frac{1}{2}\right)$ et $\mathbb{P}(X_3 = 2) = 0 = 1 - 1$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{1-2p}$.`,
    r`**Étape 1 — Probabilité du premier tirage.**
L'urne contient $3$ boules rouges et $2$ boules bleues, soit $5$ boules. Donc
$$\mathbb{P}(X_1 = R) = \frac{3}{5}.$$

**Étape 2 — Probabilités conditionnelles des tirages suivants.**
Sachant $X_1 = R$, il reste $2$ rouges et $2$ bleues, soit $4$ boules : $\mathbb{P}(X_2 = B \mid X_1 = R) = \frac{2}{4} = \frac{1}{2}$.
Sachant $X_1 = R$ et $X_2 = B$, il reste $2$ rouges et $1$ bleue, soit $3$ boules : $\mathbb{P}(X_3 = R \mid X_1 = R,\ X_2 = B) = \frac{2}{3}$.

**Étape 3 — Multiplier et vérifier.**
Par la formule des probabilités composées :
$$\mathbb{P}(X_1 = R,\ X_2 = B,\ X_3 = R) = \frac{3}{5} \times \frac{1}{2} \times \frac{2}{3} = \frac{1}{5} = 0{,}2.$$
Vérification par comptage : il y a $5 \times 4 \times 3 = 60$ tirages ordonnés équiprobables, et $3 \times 2 \times 2 = 12$ donnent la suite $R, B, R$, soit $\frac{12}{60} = 0{,}2$.

> **Conclusion.** On obtient $\mathbb{P}(X_1 = R,\ X_2 = B,\ X_3 = R) = \boxed{0{,}2}$.`,
    r`**Étape 1 — Loi conditionnelle à chaque étape.**
Comme toutes les lignes de $A$ valent $v$, on a $a_{ij} = v_j$ pour tous $i,j$. Ainsi, pour tous états $i_0, \ldots, i_n$ et tout $j$,
$$\mathbb{P}(X_{n+1} = j \mid X_0 = i_0, \ldots, X_n = i_n) = a_{i_n j} = v_j.$$
La loi de $X_{n+1}$ sachant toute l'histoire vaut $v$, quel que soit le passé.

**Étape 2 — En déduire l'indépendance mutuelle.**
En multipliant ces conditionnelles, pour tous $i_1, \ldots, i_n$ :
$$\mathbb{P}(X_1 = i_1, \ldots, X_n = i_n) = \sum_{i_0} \mathbb{P}(X_0 = i_0)\,v_{i_1} \cdots v_{i_n} = v_{i_1} \cdots v_{i_n}.$$
La loi jointe est le produit des lois $v$ : les variables $X_1, \ldots, X_n$ sont mutuellement indépendantes, de même loi $v$, et le calcul montre qu'elles sont aussi indépendantes de $X_0$.

**Étape 3 — Éliminer les distracteurs.**
B est faux : le calcul précédent prouve l'indépendance entre les $X_n$. C est faux : le fait que chaque $X_n$ suive la même loi $v$ n'empêche nullement l'indépendance, c'est justement la situation des tirages indépendants. D est faux : l'indépendance obtenue est mutuelle, pas seulement deux à deux. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « Elles forment une suite de variables indépendantes de même loi $v$, et indépendantes de $X_0$. ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Sans remise, si à l'étape $n$ il reste $r'$ boules rouges sur $N'$ boules, alors la probabilité que $X_{n+1} = R$ vaut $\frac{r'}{N'}$. Les nombres $r'$ et $N'$ dépendent du nombre de boules rouges et bleues déjà tirées, donc de toute l'histoire, et pas seulement de l'état présent $X_n = R$. La proposition A est vraie. Deux histoires différentes aboutissant au même $X_n = R$ peuvent avoir retiré des nombres de rouges différents : avec $4$ rouges et $2$ bleues, $\mathbb{P}(X_3 = R \mid X_1 = R, X_2 = R) = \frac{1}{2}$ alors que $\mathbb{P}(X_3 = R \mid X_1 = B, X_2 = R) = \frac{3}{4}$. La proposition B est vraie.

**Étape 2 — Éliminer la proposition C.**
La propriété de Markov porte sur l'état $X_n$, c'est-à-dire ici la couleur de la boule tirée. La composition de l'urne n'est pas l'état du processus ; le fait qu'elle soit aléatoire ne rend pas la loi de $X_{n+1}$ indépendante du passé. Pour retrouver une chaîne de Markov, il faudrait enrichir l'état (par exemple par le nombre de boules rouges restantes), ce qui change l'espace des états. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Avec remise, l'urne retrouve sa composition initiale après chaque tirage : la couleur du tirage $n+1$ est indépendante de tout le passé et sa loi, $\left(\frac{r}{r+b}\,;\,\frac{b}{r+b}\right)$, ne dépend pas de $n$. C'est une chaîne de Markov homogène dont la matrice de transition a ses lignes égales à cette distribution. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathbb{P}(X_{n+1}=R \mid X_0=i_0, \ldots, X_n=R)$ dépend du nombre total de boules rouges déjà tirées, pas seulement de $X_n=R$. », la proposition B : « Il existe un état $R$ et deux histoires différentes aboutissant à $X_n=R$ qui donnent des probabilités différentes pour $X_{n+1}=R$. » et la proposition D : « Si l'on remet chaque boule tirée dans l'urne, les tirages deviennent indépendants et le processus est une chaîne de Markov homogène. ».`,
    r`**Étape 1 — Probabilité que le premier tirage soit rouge.**
L'urne contient $4$ boules rouges et $n$ boules bleues, soit $n+4$ boules. Donc
$$\mathbb{P}(X_1 = R) = \frac{4}{n+4}.$$

**Étape 2 — Probabilité conditionnelle du deuxième tirage.**
Sachant $X_1 = R$, la première boule tirée est rouge et n'est pas remise : il reste $3$ boules rouges et $n$ boules bleues, soit $n+3$ boules. Ainsi
$$\mathbb{P}(X_2 = R \mid X_1 = R) = \frac{3}{n+3}.$$

**Étape 3 — Vérifier sur deux valeurs de $n$.**
Pour $n = 1$ : l'urne contient $4$ rouges et $1$ bleue ; après un tirage rouge, il reste $3$ rouges sur $4$ boules, d'où $\frac{3}{4}$, et la formule donne $\frac{3}{1+3} = \frac{3}{4}$. Pour $n = 5$ : après un rouge, il reste $3$ rouges sur $8$ boules, d'où $\frac{3}{8}$, et la formule donne $\frac{3}{5+3} = \frac{3}{8}$. La formule est cohérente.

> **Conclusion.** L'expression demandée est $\boxed{3/(n+3)}$.`,
    r`**Étape 1 — Rôle de la distribution initiale et de la matrice de transition.**
D'après le théorème de la distribution à l'étape $n$, pour tout $n \in \mathbb{N}$, $P_n = P_0A^n$. Toutes les distributions $P_n$ se calculent donc à partir de deux données : la distribution initiale $P_0 = \mathbb{P}(X_0 = \cdot)$ (matrice ligne) et la matrice de transition $A = (a_{ij})$ (matrice stochastique, lignes de somme $1$).

**Étape 2 — Vérifier que ces deux données suffisent.**
Connaissant $P_0$ et $A$, on calcule $P_1 = P_0A$, puis $P_2 = P_1A = P_0A^2$, et ainsi de suite par récurrence. Le cours résume ce point : une chaîne de Markov homogène se résume à la donnée de $P_0$ et de $A$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : la matrice $A$ seule ne dit pas dans quel état la chaîne démarre ; avec $A = \begin{pmatrix} 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, $P_0 = (1\,;\,0)$ donne $P_1 = (0{,}5\,;\,0{,}5)$ alors que $P_0 = (0\,;\,1)$ donne $P_1 = (0{,}2\,;\,0{,}8)$. B est faux : l'étape $n$ n'est pas une donnée à connaître, c'est l'indice de la distribution que l'on veut calculer. C est faux : la suite complète des $P_n$ est précisément ce que l'on cherche à déterminer, pas une donnée minimale. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « sa distribution initiale $P_0$ et sa matrice de transition $A$ ».`,
  ],
  "exp-graphes-markov-p6-s0": [
    r`**Étape 1 — Lire les paramètres sur la matrice.**
On a $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix}$. Le coefficient de la ligne $1$, colonne $2$ donne $a=0{,}2$, et le coefficient de la ligne $2$, colonne $1$ donne $b=0{,}3$. Les deux diagonales valent bien $1-a=0{,}8$ et $1-b=0{,}7$.

**Étape 2 — Appliquer la formule de $\pi$.**
$$\pi=\frac{b}{a+b}=\frac{0{,}3}{0{,}2+0{,}3}=\frac{0{,}3}{0{,}5}=0{,}6.$$

**Étape 3 — Vérifier la cohérence.**
Ici $\lambda=1-a-b=1-0{,}5=0{,}5$, et $\lambda\pi+b=0{,}5\times 0{,}6+0{,}3=0{,}6=\pi$, ce qui confirme que $\pi$ est le point fixe de la récurrence.

> **Conclusion.** On obtient $\boxed{0{,}6}$.`,
    r`**Étape 1 — Développer le produit matriciel.**
Par définition, $P_{n+1}=P_nA$, donc la première coordonnée est
$$p_{n+1}=p_n(1-a)+(1-p_n)b.$$
En développant : $p_{n+1}=p_n-ap_n+b-bp_n=(1-a-b)p_n+b$.

**Étape 2 — Reconnaître $\lambda$.**
Comme $\lambda=1-a-b$, on obtient $p_{n+1}=\lambda p_n+b$. C'est la formule de récurrence donnée par le cours pour une matrice à deux états.

**Étape 3 — Éliminer les autres propositions.**
A omet le terme constant $+b$ ; C remplace $b$ par $a$ dans ce terme constant ; D utilise l'indice $0$ au lieu de l'indice $n$ et ne décrit pas l'étape $n+1$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lambda p_n+b$ ».`,
    r`**Étape 1 — Écrire le produit $P_1=P_0A$.**
La distribution initiale est $P_0=\begin{pmatrix}1&0\end{pmatrix}$ : le mobile part sûrement de l'état $1$. On a donc
$$P_1=\begin{pmatrix}1&0\end{pmatrix}\begin{pmatrix}0{,}7&0{,}3\\ 0{,}2&0{,}8\end{pmatrix}=\begin{pmatrix}0{,}7&0{,}3\end{pmatrix}.$$

**Étape 2 — Lire la première coordonnée.**
La première coordonnée de $P_1$ est $p_1=0{,}7$. On retrouve aussi ce résultat par $p_1=1-0{,}3$ : rester dans l'état $1$ a pour probabilité $0{,}7$.

**Étape 3 — Vérifier la somme.**
On a $0{,}7+0{,}3=1$, donc $P_1$ est bien une distribution de probabilité.

> **Conclusion.** La probabilité cherchée est $\boxed{0{,}7}$.`,
    r`**Étape 1 — Identifier la forme de la matrice.**
Toute matrice de transition à deux états s'écrit $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$. Ici $1-a=0{,}65$ et $a=0{,}35$ ; de même $b$ est le coefficient situé ligne $2$, colonne $1$.

**Étape 2 — Lire $b$ et vérifier.**
La lecture de la matrice donne directement $b=0{,}25$, et l'on vérifie $1-b=0{,}75$, qui est bien le coefficient ligne $2$, colonne $2$. Cette valeur $b=0{,}25$ est la probabilité de passer de l'état $2$ à l'état $1$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B, $0{,}75$, est $1-b$ (rester dans l'état $2$) ; C, $0{,}35$, est $a$ (passer de $1$ à $2$) ; D, $0{,}65$, est $1-a$ (rester dans l'état $1$).

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}25$ ».`,
    r`**Étape 1 — Vérifier les formules du cours.**
La proposition A est vraie : par définition $\lambda=1-a-b$. La proposition C est vraie : c'est la formule explicite $p_n=\pi+\lambda^n(p_0-\pi)$ obtenue en posant $\pi=\dfrac{b}{a+b}$.

**Étape 2 — Repérer les erreurs des autres propositions.**
Pour B, le produit $P_{n+1}=P_nA$ donne $p_{n+1}=p_n(1-a)+(1-p_n)b$ : le coefficient de $(1-p_n)$ est $b$ et non $a$. B est fausse. Pour D, le point fixe est $\pi=\dfrac{b}{a+b}$, tandis que $\dfrac{a}{a+b}=1-\pi$ est la limite de la seconde coordonnée, pas $\pi$. D est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lambda=1-a-b$ » et la proposition C : « $p_n=\pi+\lambda^n(p_0-\pi)$ ».`,
    r`**Étape 1 — Identifier $a$, $b$, $\lambda$ et $\pi$.**
On lit $a=0{,}4$ et $b=0{,}3$. Donc $\lambda=1-a-b=1-0{,}4-0{,}3=0{,}3$, et
$$\pi=\frac{b}{a+b}=\frac{0{,}3}{0{,}7}=\frac37.$$

**Étape 2 — Appliquer la formule explicite.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac37=\dfrac47$, d'où
$$p_2=\pi+\lambda^2(p_0-\pi)=\frac37+0{,}3^2\times\frac47=\frac37+\frac{0{,}36}{7}=\frac{3{,}36}{7}=0{,}48.$$

**Étape 3 — Vérifier par la récurrence.**
On a $p_1=0{,}6$, puis $p_2=0{,}6\times 0{,}6+0{,}4\times 0{,}3=0{,}36+0{,}12=0{,}48$. Les deux méthodes concordent.

> **Conclusion.** On obtient $\boxed{0{,}48}$.`,
    r`**Étape 1 — Calculer $\lambda$ et $\pi$.**
Ici $a=0{,}5$ et $b=0{,}25$. Donc $\lambda=1-0{,}5-0{,}25=0{,}25=\dfrac14$, et
$$\pi=\frac{b}{a+b}=\frac{0{,}25}{0{,}75}=\frac13.$$

**Étape 2 — Appliquer la formule $p_n=\pi+\lambda^n(p_0-\pi)$.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac13=\dfrac23$. Ainsi
$$p_n=\frac13+\left(\frac14\right)^n\times\frac23=\frac13+\frac{2}{3\times 4^n}.$$

**Étape 3 — Vérifier pour $n=0$ et $n=1$.**
Pour $n=0$ : $\dfrac13+\dfrac23=1=p_0$. Pour $n=1$ : $\dfrac13+\dfrac{2}{12}=\dfrac13+\dfrac16=\dfrac12=p_1$, ce qui correspond au coefficient $0{,}5$ de la matrice.

> **Conclusion.** On obtient $\boxed{1/3+2/(3*4^n)}$, c'est-à-dire $p_n=\dfrac13+\dfrac{2}{3\times 4^n}$.`,
    r`**Étape 1 — Chercher le point fixe de la récurrence.**
La suite vérifie $p_{n+1}=0{,}6p_n+0{,}2$, donc elle est arithmético-géométrique de raison $\lambda=0{,}6$. Son point fixe $\pi$ vérifie $\pi=0{,}6\pi+0{,}2$, soit $0{,}4\pi=0{,}2$, d'où $\pi=0{,}5$.

**Étape 2 — Écrire la formule explicite.**
On a $p_n=\pi+\lambda^n(p_0-\pi)=0{,}5+0{,}6^n(1-0{,}5)=0{,}5+0{,}5\times 0{,}6^n$.

**Étape 3 — Éliminer les autres propositions.**
A donne $p_0=0\neq 1$, donc est fausse. B donne $p_1=0{,}2+0{,}8\times 0{,}6=0{,}68$, alors que la récurrence donne $p_1=0{,}6+0{,}2=0{,}8$, donc B est fausse. C utilise la raison $0{,}4$ au lieu de $0{,}6$, donc est fausse. D est exacte et redonne bien $p_1=0{,}5+0{,}3=0{,}8$.

> **Conclusion.** La bonne réponse est la proposition D : « $p_n=0{,}5+0{,}5\times 0{,}6^n$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On lit $a=0{,}15$ et $b=0{,}45$. Donc $\lambda=1-0{,}15-0{,}45=0{,}4$ et
$$\pi=\frac{b}{a+b}=\frac{0{,}45}{0{,}6}=\frac34=0{,}75.$$

**Étape 2 — Appliquer la formule explicite.**
Avec $p_0=1$, on a $p_0-\pi=1-0{,}75=0{,}25$. Ainsi
$$p_3=0{,}75+0{,}4^3\times 0{,}25=0{,}75+0{,}064\times 0{,}25=0{,}75+0{,}016=0{,}766.$$

**Étape 3 — Vérifier de proche en proche.**
On calcule $p_1=0{,}85$, puis $p_2=0{,}85\times 0{,}85+0{,}15\times 0{,}45=0{,}7225+0{,}0675=0{,}79$, puis $p_3=0{,}79\times 0{,}85+0{,}21\times 0{,}45=0{,}6715+0{,}0945=0{,}766$. Le calcul est confirmé.

> **Conclusion.** On obtient $\boxed{0{,}766}$.`,
    r`**Étape 1 — Calculer $\lambda$ et $\pi$.**
Ici $a=0{,}3$ et $b=0{,}1$. Donc $\lambda=1-0{,}3-0{,}1=0{,}6$, et $\pi=\dfrac{0{,}1}{0{,}3+0{,}1}=\dfrac{0{,}1}{0{,}4}=0{,}25$.

**Étape 2 — Écrire la formule explicite et vérifier $p_1$.**
Avec $p_0=1$ : $p_n=0{,}25+0{,}6^n(1-0{,}25)=0{,}25+0{,}75\times 0{,}6^n$. Pour $n=1$, cela donne $p_1=0{,}25+0{,}75\times 0{,}6=0{,}25+0{,}45=0{,}7$, ce qui est bien le coefficient $0{,}7$ de la première ligne de $A$.

**Étape 3 — Juger chaque proposition.**
A est vraie, B est vraie d'après l'écriture précédente. C est fausse car $\lambda=0{,}6$ et non $0{,}4$. D est fausse car $\pi=0{,}25$ et non $0{,}75$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p_1=0{,}7$ » et la proposition B : « $p_n=0{,}25+0{,}75\times 0{,}6^n$ ».`,
    r`**Étape 1 — Exprimer $p_n$.**
On lit $a=0{,}2$ et $b=0{,}4$. Alors $\lambda=1-0{,}2-0{,}4=0{,}4$ et $\pi=\dfrac{0{,}4}{0{,}6}=\dfrac23$. Avec $p_0=0$,
$$p_n=\frac23+\left(0{,}4\right)^n\left(0-\frac23\right)=\frac23\left(1-0{,}4^n\right).$$

**Étape 2 — Calculer les premiers termes.**
$n=1$ : $p_1=\dfrac23\times 0{,}6=0{,}4<0{,}6$. $n=2$ : $p_2=\dfrac23\times(1-0{,}16)=\dfrac23\times 0{,}84=0{,}56<0{,}6$. $n=3$ : $p_3=\dfrac23\times(1-0{,}064)=\dfrac23\times 0{,}936=0{,}624\ge 0{,}6$.

**Étape 3 — Justifier que $3$ est le plus petit rang.**
Comme $0<\lambda=0{,}4<1$, la suite $p_n=\dfrac23(1-0{,}4^n)$ est strictement croissante. Les rangs $1$ et $2$ donnent des valeurs inférieures à $0{,}6$, et le rang $3$ donne $0{,}624$. Le plus petit entier cherché est donc $3$.

> **Conclusion.** Le plus petit rang vérifiant $p_n\ge 0{,}6$ est $\boxed{3}$.`,
    r`**Étape 1 — Identifier les paramètres de la matrice.**
On lit $a=0{,}4$ et $b=0{,}35$. Donc $\lambda=1-a-b=1-0{,}4-0{,}35=0{,}25=\dfrac14$ et
$$\pi=\frac{b}{a+b}=\frac{0{,}35}{0{,}75}=\frac{7}{15}.$$

**Étape 2 — Écrire la formule explicite.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac{7}{15}=\dfrac{8}{15}$. La formule $p_n=\pi+\lambda^n(p_0-\pi)$ donne
$$p_n=\frac{7}{15}+\frac{8}{15}\left(\frac14\right)^n.$$

**Étape 3 — Éliminer les autres propositions.**
A échange les rôles de $\pi$ et de $p_0-\pi$. B utilise la raison $\dfrac34$ au lieu de $\lambda=\dfrac14$. D comporte un signe moins alors que $p_0-\pi>0$ et $\lambda^n>0$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $p_n=\dfrac{7}{15}+\dfrac{8}{15}\left(\dfrac14\right)^n$ ».`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=1$, la formule proposée donne $\begin{pmatrix}\frac12&1-\frac12\\ 0&1\end{pmatrix}=\begin{pmatrix}\frac12&\frac12\\ 0&1\end{pmatrix}=A$. L'initialisation est donc vraie.

**Étape 2 — Raisonner par récurrence.**
Supposons que $A^n=\begin{pmatrix}\left(\frac12\right)^n&1-\left(\frac12\right)^n\\ 0&1\end{pmatrix}$. Alors $A^{n+1}=A^nA$, donc le coefficient ligne $1$, colonne $2$ vaut
$$\left(\frac12\right)^n\times\frac12+\left(1-\left(\frac12\right)^n\right)\times 1=\frac12\left(\frac12\right)^n+1-\left(\frac12\right)^n=1-\left(\frac12\right)^{n+1}.$$
Le coefficient ligne $1$, colonne $1$ vaut $\left(\frac12\right)^n\times\frac12=\left(\frac12\right)^{n+1}$, et le reste de la matrice est inchangé. La formule est donc vraie pour tout $n\ge 1$.

**Étape 3 — Conclure.**
Le coefficient situé ligne $1$, colonne $2$ de $A^n$ est $1-\left(\dfrac12\right)^n$.

> **Conclusion.** Le coefficient demandé est $\boxed{1-(1/2)^n}$.`,
    r`**Étape 1 — Utiliser la puissance de la matrice du triangle.**
On a $A=\dfrac12(J-I_3)$ avec $J^2=3J$. La formule du binôme donne
$$A^n=\left(-\frac12\right)^n I_3+\frac13\left(1-\left(-\frac12\right)^n\right)J.$$
Pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, on en déduit que la première coordonnée de $P_n$ vaut
$$p_n=\frac13+\frac23\left(-\frac12\right)^n.$$

**Étape 2 — Calculer pour $n=4$.**
On a $\left(-\dfrac12\right)^4=\dfrac1{16}$, donc
$$p_4=\frac13+\frac23\times\frac1{16}=\frac13+\frac1{24}=\frac{8}{24}+\frac1{24}=\frac9{24}=\frac38=0{,}375.$$

**Étape 3 — Vérifier par les premiers états.**
$P_1=\begin{pmatrix}0&\frac12&\frac12\end{pmatrix}$, $P_2=\begin{pmatrix}\frac12&\frac14&\frac14\end{pmatrix}$, $P_3=\begin{pmatrix}\frac14&\frac38&\frac38\end{pmatrix}$ et $P_4=\begin{pmatrix}\frac38&\frac5{16}&\frac5{16}\end{pmatrix}$ : la première coordonnée est bien $0{,}375$.

> **Conclusion.** La première coordonnée de $P_4$ est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Relier $p_{n+1}$ et $\pi$.**
On sait que $p_{n+1}=\lambda p_n+b$ et que $\pi$ vérifie $\pi=\lambda\pi+b$. En retranchant la seconde égalité de la première, on obtient
$$p_{n+1}-\pi=\lambda p_n-\lambda\pi=\lambda(p_n-\pi).$$

**Étape 2 — Reconnaître la suite géométrique.**
La relation $p_{n+1}-\pi=\lambda(p_n-\pi)$ montre que la suite $(p_n-\pi)$ est géométrique de raison $\lambda$ et de premier terme $p_0-\pi$. Donc $p_n-\pi=\lambda^n(p_0-\pi)$. En revanche, $(p_n)$ elle-même n'est pas géométrique lorsque $b\neq 0$ : c'est une suite arithmético-géométrique.

**Étape 3 — Vérifier la dernière proposition.**
L'égalité $\pi=\lambda\pi+b$ équivaut à $\pi-\lambda\pi=b$, soit $\pi(1-\lambda)=b$. La proposition D est donc vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p_{n+1}-\pi=\lambda(p_n-\pi)$ », la proposition B : « la suite $(p_n-\pi)$ est géométrique de raison $\lambda$ » et la proposition D : « $\pi=\lambda\pi+b$ s'écrit aussi $\pi(1-\lambda)=b$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La matrice est symétrique : on lit $a=0{,}3$ et $b=0{,}3$. Donc
$$\lambda=1-a-b=1-0{,}3-0{,}3=0{,}4=\frac25,\qquad \pi=\frac{b}{a+b}=\frac{0{,}3}{0{,}6}=\frac12.$$

**Étape 2 — Écrire la formule explicite.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac12=\dfrac12$. La formule $p_n=\pi+\lambda^n(p_0-\pi)$ donne
$$p_n=\frac12+\frac12\left(\frac25\right)^n.$$

**Étape 3 — Vérifier les premiers termes.**
Pour $n=0$ : $\dfrac12+\dfrac12=1=p_0$. Pour $n=1$ : $\dfrac12+\dfrac12\times 0{,}4=0{,}7=p_1$, ce qui correspond au coefficient $0{,}7$ de la première ligne de $A$. La formule est cohérente.

> **Conclusion.** On obtient $\boxed{1/2+1/2*(2/5)^n}$, c'est-à-dire $p_n=\dfrac12+\dfrac12\left(\dfrac25\right)^n$.`,
    r`**Étape 1 — Calculer $\lambda$ et $\pi$.**
On lit $a=0{,}2$ et $b=0{,}3$. Donc $\lambda=1-0{,}2-0{,}3=0{,}5$ et
$$\pi=\frac{b}{a+b}=\frac{0{,}3}{0{,}5}=0{,}6.$$

**Étape 2 — Appliquer la formule explicite.**
La distribution initiale est $P_0=\begin{pmatrix}0&1\end{pmatrix}$, donc $p_0=0$. On a
$$p_n=0{,}6+0{,}5^n(0-0{,}6)=0{,}6\left(1-0{,}5^n\right).$$
Pour $n=4$ : $p_4=0{,}6\times\left(1-\dfrac1{16}\right)=0{,}6\times\dfrac{15}{16}=\dfrac{9}{16}=0{,}5625$.

**Étape 3 — Vérifier par la récurrence.**
On calcule $p_1=0{,}3$, $p_2=0{,}3\times 0{,}8+0{,}7\times 0{,}3=0{,}24+0{,}21=0{,}45$, puis $p_3=0{,}45\times 0{,}8+0{,}55\times 0{,}3=0{,}36+0{,}165=0{,}525$ et $p_4=0{,}525\times 0{,}8+0{,}475\times 0{,}3=0{,}42+0{,}1425=0{,}5625$. Le résultat est confirmé.

> **Conclusion.** On obtient $p_4=\boxed{0{,}5625}$.`,
    r`**Étape 1 — Établir la formule générale.**
La démonstration du cours montre que $p_{n+1}-\pi=\lambda(p_n-\pi)$. Par récurrence sur $n$, on en déduit
$$p_n-\pi=\lambda^n(p_0-\pi),\qquad\text{soit}\qquad p_n=\pi+\lambda^n(p_0-\pi).$$
La proposition A est donc vraie pour tout $n$.

**Étape 2 — Éliminer les autres propositions.**
B place l'exposant $n$ sur $(p_0-\pi)$ au lieu de $\lambda$ : c'est faux dès que $n=2$, car $p_2-\pi=\lambda^2(p_0-\pi)$ et non $\lambda(p_0-\pi)^2$. C et D sont fausses : pour $n=0$, C donnerait $p_0=p_0+\pi$ et D donnerait $p_0=\pi+p_0$, ce qui imposerait $\pi=0$, impossible ici puisque $b/(a+b)>0$.

**Étape 3 — Vérification sur $n=1$.**
Pour $n=1$, A donne $p_1=\pi+\lambda(p_0-\pi)=\lambda p_0+\pi(1-\lambda)=\lambda p_0+b$, ce qui est bien la récurrence du cours.

> **Conclusion.** La bonne réponse est la proposition A : « $p_n-\pi=\lambda^n(p_0-\pi)$ ».`,
    r`**Étape 1 — Justifier la proposition A.**
On a $A=\dfrac12(J-I_3)$, donc
$$A^2=\frac14(J-I_3)^2=\frac14(J^2-2J+I_3).$$
Or $J^2=3J$, d'où $A^2=\dfrac14(3J-2J+I_3)=\dfrac14(J+I_3)$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $P_0=\begin{pmatrix}0&1&0\end{pmatrix}$, le produit $P_0A$ sélectionne la deuxième ligne de $A$, soit $\begin{pmatrix}\frac12&0&\frac12\end{pmatrix}$. B est vraie. La formule du cours sur le triangle donne, pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, $p_n=\dfrac13+\dfrac23\left(-\dfrac12\right)^n$. C est vraie.

**Étape 3 — Réfuter la proposition D.**
La formule exacte est $A^n=\left(-\dfrac12\right)^n I_3+\dfrac13\left(1-\left(-\dfrac12\right)^n\right)J$. La proposition D comporte un signe $+$ à la place du signe $-$ dans le facteur $(1-(-1/2)^n)$, elle est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2=\frac14(J+I_3)$ », la proposition B : « pour $P_0=\begin{pmatrix}0&1&0\end{pmatrix}$, on a $P_1=\begin{pmatrix}\frac12&0&\frac12\end{pmatrix}$ » et la proposition C : « pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, la première coordonnée de $P_n$ vaut $\frac13+\frac23\left(-\frac12\right)^n$ ».`,
    r`**Étape 1 — Traduire la donnée en équation.**
Notons $p_0$ la probabilité d'être dans l'état $1$ à l'étape $0$ ; celle d'être dans l'état $2$ est alors $1-p_0$. La première coordonnée de $P_1=P_0A$ vaut
$$p_1=p_0\times 0{,}7+(1-p_0)\times 0{,}4=0{,}4+0{,}3p_0.$$

**Étape 2 — Résoudre l'équation.**
On sait que $p_1=0{,}6$, donc $0{,}4+0{,}3p_0=0{,}6$, soit $0{,}3p_0=0{,}2$ et
$$p_0=\frac{0{,}2}{0{,}3}=\frac23.$$

**Étape 3 — Vérifier la seconde coordonnée.**
Avec $P_0=\begin{pmatrix}\frac23&\frac13\end{pmatrix}$, on obtient $P_1=\begin{pmatrix}\frac23\times 0{,}7+\frac13\times 0{,}4& \frac23\times 0{,}3+\frac13\times 0{,}6\end{pmatrix}=\begin{pmatrix}0{,}6&0{,}4\end{pmatrix}$. La distribution trouvée convient.

> **Conclusion.** La probabilité initiale vaut $p_0=\boxed{\dfrac{2}{3}}$.`,
  ],
  "exp-graphes-markov-p6-s1": [
    r`**Étape 1 — Lire les paramètres sur la matrice.**
On identifie $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}1&0{,}9\end{pmatrix}$. Le coefficient ligne $1$, colonne $2$ donne $a=0{,}4$, et le coefficient ligne $2$, colonne $1$ donne $b=0{,}1$. On vérifie $1-a=0{,}6$ et $1-b=0{,}9$.

**Étape 2 — Calculer $\pi$.**
$$\pi=\frac{b}{a+b}=\frac{0{,}1}{0{,}4+0{,}1}=\frac{0{,}1}{0{,}5}=0{,}2.$$

**Étape 3 — Vérifier l'état stable.**
On a $\lambda=1-a-b=1-0{,}5=0{,}5$, donc $\lambda\pi+b=0{,}5\times 0{,}2+0{,}1=0{,}2=\pi$. La distribution $\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}$ est bien stable.

> **Conclusion.** L'état stable a pour première coordonnée $\boxed{0{,}2}$.`,
    r`**Étape 1 — Exprimer la seconde coordonnée.**
L'état stable est $\begin{pmatrix}\pi&1-\pi\end{pmatrix}$ avec $\pi=\dfrac{b}{a+b}$. Sa seconde coordonnée vaut donc
$$1-\pi=1-\frac{b}{a+b}=\frac{a+b}{a+b}-\frac{b}{a+b}=\frac{a}{a+b}.$$

**Étape 2 — Vérifier sur un exemple.**
Prenons $a=0{,}3$ et $b=0{,}5$. Alors $\pi=\dfrac{0{,}5}{0{,}8}=0{,}625$ et $1-\pi=0{,}375=\dfrac{0{,}3}{0{,}8}=\dfrac{a}{a+b}$.

**Étape 3 — Éliminer les autres propositions.**
A donne $\dfrac{b}{a+b}=\pi$ : c'est la première coordonnée, pas la seconde. C donne $\dfrac{a}{b}$, qui n'est pas homogène à une probabilité (sa valeur peut dépasser $1$). D donne $\dfrac{1-a}{a+b}$, qui mélange le coefficient diagonal $1-a$ avec la somme $a+b$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{a}{a+b}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
La matrice $A=\begin{pmatrix}0{,}65&0{,}35\\ 0{,}15&0{,}85\end{pmatrix}$ s'écrit $\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a=0{,}35$ (ligne $1$, colonne $2$) et $b=0{,}15$ (ligne $2$, colonne $1$).

**Étape 2 — Calculer $\lambda$.**
$$\lambda=1-a-b=1-0{,}35-0{,}15=1-0{,}50=0{,}50.$$

**Étape 3 — Interpréter.**
Comme $\lambda=0{,}5\in]0;1[$, la convergence vers l'état stable est monotone et géométrique, de raison $0{,}5$ : l'écart à la limite est divisé par $2$ à chaque étape environ.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Relier le signe de $\lambda$ au comportement de $P_n$.**
On sait que $p_n-\pi=\lambda^n(p_0-\pi)$ pour la première coordonnée. Le signe de $\lambda^n$ change à chaque étape lorsque $\lambda<0$, ce qui fait alterner $p_n$ de part et d'autre de $\pi$ : les coordonnées oscillent autour de leur limite.

**Étape 2 — Traduire $\lambda<0$ sur $a+b$.**
On a $\lambda=1-a-b$, donc
$$\lambda<0\iff 1-a-b<0\iff a+b>1.$$

**Étape 3 — Éliminer les autres propositions.**
Si $a+b<1$ (proposition A), alors $\lambda>0$ et la convergence est monotone, sans oscillation. Si $a+b=1$ (proposition B), alors $\lambda=0$ et la distribution atteint sa limite dès l'étape $1$. La condition $a=b$ (proposition D) ne fixe pas le signe de $\lambda$ : avec $a=b=0{,}2$, on a $\lambda=0{,}6>0$, tandis qu'avec $a=b=0{,}8$, on a $\lambda=-0{,}6<0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $a+b>1$ ».`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
A est vraie : c'est la définition de $\pi$ donnée par le cours, $\pi=\dfrac{b}{a+b}$. B est fausse : la limite de $P_n$ est l'état stable $(\pi\;\;1-\pi)$, qui ne dépend pas de $P_0$ ; seule la vitesse de rapprochement dépend de $P_0$.

**Étape 2 — Vérifier les propositions C et D.**
C est vraie : c'est la caractérisation de l'état stable, $(\pi\;\;1-\pi)A=(\pi\;\;1-\pi)$, obtenue en écrivant $\pi=\lambda\pi+b$. D est vraie : la convergence est géométrique de raison $\lvert\lambda\rvert=\lvert1-a-b\rvert$ ; plus $a+b$ est proche de $1$, plus $\lvert\lambda\rvert$ est petit et plus la convergence est rapide.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\pi=\dfrac{b}{a+b}$ », la proposition C : « $(\pi\;\;1-\pi)A=(\pi\;\;1-\pi)$ » et la proposition D : « plus $a+b$ est proche de $1$, plus la convergence est rapide ».`,
    r`**Étape 1 — Lire les paramètres de la matrice.**
On a $A=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}35&0{,}65\end{pmatrix}$, donc $a=0{,}15$ et $b=0{,}35$.

**Étape 2 — Calculer l'état stable.**
$$\pi=\frac{b}{a+b}=\frac{0{,}35}{0{,}15+0{,}35}=\frac{0{,}35}{0{,}50}=0{,}7.$$
On vérifie $\lambda=1-a-b=1-0{,}5=0{,}5$, d'où $\lvert\lambda\rvert=0{,}5<1$ et $\lambda^n\to 0$ quand $n\to+\infty$.

**Étape 3 — Appliquer la formule explicite.**
Avec $p_0=0$ (puisque $P_0=\begin{pmatrix}0&1\end{pmatrix}$), on a $p_n=\pi+\lambda^n(p_0-\pi)=0{,}7+0{,}5^n\times(0-0{,}7)$. Comme $0{,}5^n\to 0$, on obtient $p_n\to 0{,}7$. La limite serait la même avec toute autre distribution initiale.

> **Conclusion.** La probabilité $p_n$ tend vers $\boxed{0{,}7}$.`,
    r`**Étape 1 — Identifier $a$, $b$, $\lambda$ et $\pi$.**
On lit $a=0{,}7$ et $b=0{,}5$. Donc
$$\lambda=1-a-b=1-1{,}2=-0{,}2,\qquad \pi=\frac{b}{a+b}=\frac{0{,}5}{1{,}2}=\frac{5}{12}.$$

**Étape 2 — Étudier la convergence.**
Comme $\lvert\lambda\rvert=0{,}2<1$, on a $\lambda^n\to 0$ et $p_n=\pi+\lambda^n(p_0-\pi)$ converge vers $\pi=\dfrac{5}{12}$ quelle que soit $P_0$. Mais $\lambda=-0{,}2<0$ : le signe de $\lambda^n$ alterne, donc $p_n-\pi$ change de signe à chaque étape. La suite converge en oscillant autour de $\dfrac{5}{12}$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car la convergence n'est pas monotone ; C est fausse car la limite est $\dfrac{5}{12}$ et non $\dfrac{7}{12}=1-\pi$ ; D est fausse car $\lambda^n\to 0$ même lorsque $\lambda<0$, donc $P_n$ converge. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « elle converge vers $\dfrac{5}{12}$ en oscillant autour de cette limite ».`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
Avec $P_0=\begin{pmatrix}1&0\end{pmatrix}$, le produit sélectionne la première ligne de $A$ :
$$P_1=\begin{pmatrix}1&0\end{pmatrix}\begin{pmatrix}0{,}4&0{,}6\\ 0{,}4&0{,}6\end{pmatrix}=\begin{pmatrix}0{,}4&0{,}6\end{pmatrix}.$$
Donc $p_1=0{,}4$.

**Étape 2 — Lire les paramètres et $\lambda$.**
Ici $a=0{,}6$ et $b=0{,}4$, donc $a+b=1$ et $\lambda=1-a-b=0$. L'état stable vaut $\pi=\dfrac{b}{a+b}=\dfrac{0{,}4}{1}=0{,}4$.

**Étape 3 — Interpréter.**
Comme $\lambda=0$, la formule $p_n=\pi+\lambda^n(p_0-\pi)$ donne $p_1=\pi=0{,}4$ : la distribution atteint son état stable dès la première étape (les deux lignes de $A$ sont identiques).

> **Conclusion.** On obtient $\boxed{0{,}4}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On lit $a=0{,}2$ et $b=0{,}4$. Donc
$$\lambda=1-a-b=1-0{,}2-0{,}4=0{,}4=\frac25,\qquad \pi=\frac{b}{a+b}=\frac{0{,}4}{0{,}6}=\frac23.$$

**Étape 2 — Appliquer la formule explicite.**
La distribution initiale $P_0=\begin{pmatrix}0&1\end{pmatrix}$ donne $p_0=0$, donc $p_0-\pi=0-\dfrac23=-\dfrac23$. Ainsi
$$p_n=\pi+\lambda^n(p_0-\pi)=\frac23+\left(\frac25\right)^n\left(-\frac23\right)=\frac23-\frac23\left(\frac25\right)^n.$$

**Étape 3 — Vérifier pour $n=0$ et $n=1$.**
Pour $n=0$ : $\dfrac23-\dfrac23=0=p_0$. Pour $n=1$ : $\dfrac23-\dfrac23\times 0{,}4=\dfrac23-\dfrac4{15}=\dfrac{10-4}{15}=\dfrac6{15}=0{,}4$, ce qui correspond au coefficient $0{,}4$ de la ligne $2$ de $A$.

> **Conclusion.** On obtient $\boxed{2/3-2/3*(2/5)^n}$, c'est-à-dire $p_n=\dfrac23-\dfrac23\left(\dfrac25\right)^n$.`,
    r`**Étape 1 — Calculer $\lambda$, $\pi$ et la limite.**
On lit $a=0{,}25$ et $b=0{,}15$. Donc
$$\lambda=1-a-b=1-0{,}25-0{,}15=0{,}6,\qquad \pi=\frac{b}{a+b}=\frac{0{,}15}{0{,}40}=\frac38=0{,}375.$$
Ainsi $p_n$ converge vers $\pi=\dfrac38$ : A et B sont vraies.

**Étape 2 — Étudier la monotonie.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac38=\dfrac58>0$ et $\lambda=0{,}6>0$, donc
$$p_n=\frac38+0{,}6^n\times\frac58.$$
La suite $0{,}6^n$ est strictement décroissante, donc $p_n$ est strictement décroissante vers $\dfrac38$. C est fausse.

**Étape 3 — Conclure sur les oscillations.**
Comme $\lambda>0$, $p_n-\pi$ garde un signe constant (ici positif) : il n'y a pas d'oscillation. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lambda=0{,}6$ » et la proposition B : « $(p_n)$ converge vers $\dfrac38$ ».`,
    r`**Étape 1 — Calculer $\lambda$ et $\pi$.**
On lit $a=0{,}2$ et $b=0{,}2$. Donc $\lambda=1-0{,}2-0{,}2=0{,}6$ et
$$\pi=\frac{b}{a+b}=\frac{0{,}2}{0{,}4}=\frac12.$$

**Étape 2 — Exprimer l'écart à la limite.**
Avec $p_0=1$, la formule $p_n=\pi+\lambda^n(p_0-\pi)$ donne
$$p_n-\frac12=0{,}6^n\times\left(1-\frac12\right)=\frac12\times 0{,}6^n.$$
L'écart est positif, donc $\lvert p_n-\pi\rvert=\dfrac12\times 0{,}6^n$.

**Étape 3 — Chercher le plus petit rang.**
On veut $\dfrac12\times 0{,}6^n<10^{-2}$, soit $0{,}6^n<0{,}02$.
Pour $n=7$ : $0{,}6^7=0{,}0279936>0{,}02$, donc l'écart vaut environ $0{,}0140>0{,}01$.
Pour $n=8$ : $0{,}6^8=0{,}01679616<0{,}02$, donc l'écart vaut environ $0{,}0084<0{,}01$. La suite des écarts étant décroissante, le plus petit entier est $8$.

> **Conclusion.** Le plus petit entier vérifiant l'inégalité est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $\lambda$, $\pi$ et $p_0-\pi$.**
On lit $a=0{,}8$ et $b=0{,}3$. Donc
$$\lambda=1-a-b=1-0{,}8-0{,}3=-0{,}1,\qquad \pi=\frac{b}{a+b}=\frac{0{,}3}{1{,}1}=\frac{3}{11}.$$
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac{3}{11}=\dfrac{8}{11}$.

**Étape 2 — Écrire l'écart.**
La formule explicite donne
$$p_n-\pi=\lambda^n(p_0-\pi)=(-0{,}1)^n\times\frac{8}{11}=(-1)^n\times 0{,}1^n\times\frac{8}{11}=(-1)^n\frac{8}{11}\times 0{,}1^n.$$
La proposition B est donc exacte.

**Étape 3 — Éliminer les autres propositions.**
A omet le facteur $(-1)^n$, elle ne tient pas pour $n=1$ (à gauche $p_1-\pi$ est négatif, à droite positif). C est l'opposée de B. D confond $\pi=\dfrac{3}{11}$ avec $p_0-\pi=\dfrac{8}{11}$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $p_n-\pi=(-1)^n\dfrac{8}{11}\times 0{,}1^n$ ».`,
    r`**Étape 1 — Utiliser $\lambda$ pour trouver $a+b$.**
On a $\lambda=1-a-b=0{,}5$, donc
$$a+b=1-0{,}5=0{,}5.$$

**Étape 2 — Utiliser l'état stable.**
L'état stable a pour première coordonnée $\pi=0{,}4$, avec $\pi=\dfrac{b}{a+b}$. Donc
$$\frac{b}{0{,}5}=0{,}4\iff b=0{,}4\times 0{,}5=0{,}2.$$

**Étape 3 — Vérifier la matrice obtenue.**
On en déduit $a=0{,}5-0{,}2=0{,}3$, qui appartient bien à $]0;1[$. La matrice $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}2&0{,}8\end{pmatrix}$ a alors pour état stable $\begin{pmatrix}\dfrac{0{,}2}{0{,}5}&\dfrac{0{,}3}{0{,}5}\end{pmatrix}=\begin{pmatrix}0{,}4&0{,}6\end{pmatrix}$, conforme à l'énoncé.

> **Conclusion.** On obtient $\boxed{0{,}2}$.`,
    r`**Étape 1 — Utiliser la puissance de la matrice.**
On a $A=\dfrac12(J-I_3)$ avec $J^2=3J$. La formule du binôme donne
$$A^n=\left(-\frac12\right)^n I_3+\frac13\left(1-\left(-\frac12\right)^n\right)J.$$
Pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, la première coordonnée de $P_n$ vaut $p_n=\dfrac13+\dfrac23\left(-\dfrac12\right)^n$. Comme $\left(-\dfrac12\right)^n\to 0$, on a $p_n\to\dfrac13$ et, par symétrie, $P_n$ converge vers $\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$ : A est vraie.

**Étape 2 — Étudier la monotonie et généraliser.**
La raison $-\dfrac12$ est négative : $p_n-\dfrac13=\dfrac23\left(-\dfrac12\right)^n$ change de signe à chaque étape, donc la convergence n'est pas monotone. B est fausse. Pour toute distribution initiale $P_0$, le calcul $P_0A^n=\frac13(1,1,1)+\left(-\frac12\right)^n\left(P_0-\frac13(1,1,1)\right)$ montre que $P_n$ converge vers $\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$ : C est vraie.

**Étape 3 — Vérifier l'écart.**
Pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$,
$$\left\lvert p_n-\frac13\right\rvert=\left\lvert\frac23\left(-\frac12\right)^n\right\rvert=\frac23\times\left(\frac12\right)^n.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, la distribution $P_n$ converge vers $\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$ », la proposition C : « pour toute distribution initiale $P_0$, $P_n$ converge vers $\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$ » et la proposition D : « pour $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, l'écart $\lvert p_n-\frac13\rvert$ vaut $\frac23\times\left(\frac12\right)^n$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On lit $a=0{,}6$ et $b=0{,}6$. Donc
$$\lambda=1-a-b=1-1{,}2=-0{,}2.$$

**Étape 2 — Appliquer le critère de convergence.**
Comme $\lvert\lambda\rvert=0{,}2<1$, la distribution $P_n$ converge vers l'état stable $\begin{pmatrix}\dfrac12&\dfrac12\end{pmatrix}$ (en effet $\pi=\dfrac{0{,}6}{1{,}2}=\dfrac12$). Mais $\lambda<0$ : on a $p_n-\dfrac12=(-0{,}2)^n\left(p_0-\dfrac12\right)$, donc l'écart change de signe à chaque étape.

**Étape 3 — Conclure sur la nature de la convergence.**
Ainsi $p_1=0{,}4<\dfrac12$, $p_2=0{,}52>\dfrac12$, $p_3=0{,}496<\dfrac12$ : la convergence n'est pas monotone, elle est oscillante.

> **Conclusion.** La convergence est **oscillante**.`,
    r`**Étape 1 — Identifier les paramètres et l'état stable.**
On lit $a=0{,}4$ et $b=0{,}5$. Donc
$$\lambda=1-a-b=1-0{,}4-0{,}5=0{,}1,\qquad \pi=\frac{b}{a+b}=\frac{0{,}5}{0{,}9}=\frac59.$$

**Étape 2 — Exprimer l'écart à la limite.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac59=\dfrac49$, d'où
$$p_n-\pi=(0{,}1)^n\times\frac49=\frac{4}{9\times 10^n}.$$
Cet écart est positif, donc $\lvert p_n-\pi\rvert=\dfrac{4}{9\times 10^n}$.

**Étape 3 — Chercher le plus petit rang.**
On veut $\dfrac{4}{9\times 10^n}<10^{-3}$, soit $10^n>\dfrac{4000}{9}\approx 444{,}4$.
Pour $n=2$ : $\dfrac{4}{900}\approx 0{,}00444>0{,}001$. Pour $n=3$ : $\dfrac{4}{9000}\approx 0{,}000444<0{,}001$. Le plus petit entier convenant est $3$.

> **Conclusion.** Le plus petit entier vérifiant l'inégalité est $\boxed{3}$.`,
    r`**Étape 1 — Identifier les paramètres.**
La matrice $A=\begin{pmatrix}\frac23&\frac13\\ \frac12&\frac12\end{pmatrix}$ s'écrit $\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a=\dfrac13$ et $b=\dfrac12$. Donc
$$\lambda=1-a-b=1-\frac13-\frac12=\frac{6-2-3}{6}=\frac16.$$

**Étape 2 — Calculer l'état stable.**
$$\pi=\frac{b}{a+b}=\frac{\frac12}{\frac13+\frac12}=\frac{\frac12}{\frac56}=\frac12\times\frac65=\frac35.$$

**Étape 3 — Appliquer la formule explicite.**
Avec $p_0=1$, on a $p_0-\pi=1-\dfrac35=\dfrac25$. La formule $p_n=\pi+\lambda^n(p_0-\pi)$ donne
$$p_n=\frac35+\left(\frac16\right)^n\times\frac25=\frac35+\frac25\left(\frac16\right)^n.$$
Vérification : pour $n=0$, on obtient $\dfrac35+\dfrac25=1$ ; pour $n=1$, on obtient $\dfrac35+\dfrac2{30}=\dfrac{18+2}{30}=\dfrac{20}{30}=\dfrac23$, qui est bien le coefficient ligne $1$, colonne $1$ de $A$.

> **Conclusion.** On obtient $\boxed{3/5+2/5*(1/6)^n}$, c'est-à-dire $p_n=\dfrac35+\dfrac25\left(\dfrac16\right)^n$.`,
    r`**Étape 1 — Justifier la proposition A.**
Comme $a,b\in]0;1[$, on a $0<a+b<2$, donc $-1<1-a-b<1$. Ainsi $\lambda=1-a-b$ vérifie $\lvert\lambda\rvert<1$ : A est vraie. C'est ce qui assure $\lambda^n\to 0$ et la convergence de $P_n$.

**Étape 2 — Étudier le cas $a+b=1$ et la proposition D.**
Si $a+b=1$, alors $\lambda=0$ et la formule $p_n=\pi+\lambda^n(p_0-\pi)$ donne $p_1=\pi$ pour toute valeur de $p_0$. Donc $P_1=(\pi\;\;1-\pi)$ est l'état stable : B est vraie. De façon générale, pour tout $P_0$, on a $p_n=\pi+\lambda^n(p_0-\pi)\to\pi$ puisque $\lvert\lambda\rvert<1$, donc $P_n\to(\pi\;\;1-\pi)$ : D est vraie.

**Étape 3 — Réfuter la proposition C.**
Si $a+b>1$, alors $\lambda=1-a-b<0$. Pour $P_0=\begin{pmatrix}1&0\end{pmatrix}$, on a $p_n-\pi=\lambda^n(1-\pi)$ avec $1-\pi>0$ : l'écart change de signe à chaque étape. La suite $(p_n)$ oscille autour de $\pi$ et n'est donc pas décroissante. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lvert\lambda\rvert<1$ », la proposition B : « si $a+b=1$, alors $P_1$ est l'état stable quelle que soit $P_0$ » et la proposition D : « $P_n$ converge vers $(\pi\;\;1-\pi)$ pour toute distribution initiale $P_0$ ».`,
    r`**Étape 1 — Calculer $\lambda$ pour chaque chaîne.**
Pour la première chaîne, $\lambda_1=1-(a+b)=1-0{,}2=0{,}8$. Pour la seconde, $\lambda_2=1-(a+b)=1-1{,}8=-0{,}8$.

**Étape 2 — Comparer les vitesses de convergence.**
L'écart à l'état stable vérifie $p_n-\pi=\lambda^n(p_0-\pi)$, donc sa valeur absolue est multipliée par $\lvert\lambda\rvert$ à chaque étape. Ici $\lvert\lambda_1\rvert=\lvert\lambda_2\rvert=0{,}8$ : les deux erreurs sont multipliées par $0{,}8$ à chaque étape et tendent vers $0$ à la même vitesse géométrique. La proposition D est vraie.

**Étape 3 — Éliminer les autres propositions.**
La première converge de façon monotone ($\lambda_1>0$) et la seconde en oscillant ($\lambda_2<0$), mais le signe de $\lambda$ ne change pas la vitesse, seulement la nature de la convergence : A et B sont fausses. La distribution initiale ne modifie que l'amplitude $p_0-\pi$, pas le facteur géométrique $\lvert\lambda\rvert=0{,}8$ : C est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « les deux convergent à la même vitesse géométrique, avec $\lvert\lambda\rvert=0{,}8$ ».`,
    r`**Étape 1 — Exprimer l'écart à la limite.**
On a $p_n-\dfrac13=\dfrac23\left(-\dfrac12\right)^n$. En valeur absolue,
$$\left\lvert p_n-\frac13\right\rvert=\frac23\left(\frac12\right)^n=\frac{2}{3\times 2^n}.$$

**Étape 2 — Résoudre l'inégalité.**
On cherche le plus petit entier $n$ tel que
$$\frac{2}{3\times 2^n}<\frac1{1000}\iff 2\times 1000<3\times 2^n\iff 2^n>\frac{2000}{3}\approx 666{,}7.$$

**Étape 3 — Trouver le rang.**
On a $2^9=512<666{,}7$ et $2^{10}=1024>666{,}7$. Vérifions : pour $n=9$, l'écart vaut $\dfrac{2}{3\times 512}=\dfrac1{768}\approx 0{,}00130>0{,}001$ ; pour $n=10$, il vaut $\dfrac{2}{3\times 1024}=\dfrac1{1536}\approx 0{,}00065<0{,}001$. Le plus petit entier est donc $10$.

> **Conclusion.** Le plus petit entier vérifiant l'inégalité est $\boxed{10}$.`,
  ],
  "exp-graphes-markov-p7-s0": [
    r`**Étape 1 — Relire la définition d'une marche aléatoire.**
Une marche aléatoire est un processus discret $(X_n)$ dont la loi du saut suivant ne dépend que de la position courante : connaissant $X_n=i$, la position $X_{n+1}$ est tirée au sort selon une loi fixée attachée au sommet $i$, sans tenir compte des étapes antérieures.

**Étape 2 — Éliminer les autres propositions.**
A est fausse : c'est précisément la propriété de Markov qui interdit de dépendre de toute la trajectoire. C est fausse : la position initiale $X_0$ n'intervient plus une fois que l'on connaît $X_n$. D est fausse : le nombre de sommets décrit le graphe, pas la loi du saut depuis $X_n$. Seule B traduit la définition.

> **Conclusion.** La bonne réponse est la proposition B : « uniquement de la position courante $X_n$ ».`,
    r`**Étape 1 — Lire les poids du graphe.**
Depuis le sommet $1$, le mobile peut aller soit en $2$ (poids $0{,}4$), soit en $3$ (poids $0{,}6$). On vérifie que la règle des nœuds est respectée : $0{,}4+0{,}6=1$.

**Étape 2 — Appliquer la définition.**
Partant de $X_0=1$, la probabilité d'être en $3$ à l'étape $1$ est le poids de l'arc $1\to 3$, c'est-à-dire $a_{13}=0{,}6$. Aucun autre trajet ne mène de $1$ à $3$ en une seule étape.

> **Conclusion.** La probabilité d'être en $3$ à l'étape $1$ vaut $\boxed{0{,}6}$.`,
    r`**Étape 1 — Reconnaître la propriété de Markov.**
Un processus discret $(X_n)$ tel que, pour tout $n$, la loi de $X_{n+1}$ connaissant $X_0,\dots,X_n$ ne dépende que de $X_n$ vérifie la propriété de Markov : on dit que le processus est sans mémoire.

**Étape 2 — Nommer l'objet.**
Un tel processus s'appelle une chaîne de Markov ; lorsque ses états sont les sommets d'un graphe et que les transitions suivent les arcs, on parle de marche aléatoire sur ce graphe. La propriété porte le nom de propriété de Markov.

> **Conclusion.** La réponse est « Markov » : le processus vérifie la propriété de Markov.`,
    r`**Étape 1 — Justifier la valeur $1$.**
Depuis un sommet $i$, les arcs sortants décrivent toutes les issues possibles du saut suivant : le mobile doit se trouver en l'un des voisins de $i$ à l'étape suivante. La somme des probabilités de ces issues exhaustives et disjointes vaut donc $1$.

**Étape 2 — Éliminer les autres propositions.**
A est fausse : une somme de probabilités décrivant toutes les issues ne peut pas être nulle. B est fausse : le degré compte les voisins, pas une probabilité ; avec $d$ voisins équiprobables, chaque poids vaut $\frac1d$ et la somme vaut $d\times\frac1d=1$, pas $d$. D est fausse : le nombre de sommets n'intervient pas dans la somme des poids issus d'un sommet.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire la condition des nœuds.**
Depuis le sommet $2$, les issues possibles sont $1$, $3$ et $4$. La somme des poids des arcs sortants doit être égale à $1$ :
$$0{,}15+0{,}55+x=1.$$

**Étape 2 — Résoudre.**
On a $0{,}15+0{,}55=0{,}70$, donc $x=1-0{,}70=0{,}30$.

**Étape 3 — Vérifier.**
$0{,}15+0{,}55+0{,}30=1{,}00$ : la règle des nœuds est bien respectée et le poids $0{,}30$ est compris entre $0$ et $1$.

> **Conclusion.** Le poids manquant vaut $\boxed{0{,}3}$.`,
    r`**Étape 1 — Calculer la distribution à l'étape 1.**
Partant de l'état $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$, donc $P_1$ est la première ligne de $A$ :
$$P_1=\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix}.$$

**Étape 2 — Calculer la distribution à l'étape 2.**
On multiplie $P_1$ par $A$ :
$$P_2=0{,}5\begin{pmatrix} 0{,}2 & 0{,}3 & 0{,}5 \end{pmatrix}+0{,}5\begin{pmatrix} 0{,}6 & 0{,}4 & 0 \end{pmatrix}=\begin{pmatrix} 0{,}4 & 0{,}35 & 0{,}25 \end{pmatrix}.$$
Le détail de la deuxième coordonnée est $0{,}5\times 0{,}3+0{,}5\times 0{,}4=0{,}15+0{,}20=0{,}35$.

**Étape 3 — Vérifier.**
$0{,}4+0{,}35+0{,}25=1$ : $P_2$ est bien une distribution de probabilité.

> **Conclusion.** La probabilité d'être en l'état $2$ à l'étape $2$ vaut $\boxed{0{,}35}$.`,
    r`**Étape 1 — Retrouver la convention de lecture.**
La distribution vérifie $P_{n+1}=P_n A$. La coordonnée $j$ de $P_{n+1}$ est $\sum_i p_i a_{ij}$ : le coefficient $a_{ij}$ pondère la contribution de l'état $i$ (au départ) vers l'état $j$ (à l'arrivée). C'est donc la probabilité de passer de $i$ à $j$ en une étape, c'est-à-dire le poids de l'arc $i\to j$.

**Étape 2 — Éliminer les autres propositions.**
B est fausse : elle inverse ligne et colonne, elle décrit $a_{ji}$. C est fausse : un poids est une probabilité, pas un nombre d'arcs. D est fausse : $a_{ij}$ ne dépend pas de l'étape $n$ et décrit une transition, pas la loi de la position à l'étape $n$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « la probabilité de passer de l'état $i$ à l'état $j$ en une étape ».`,
    r`**Étape 1 — Vérifier les deux premières affirmations.**
Chaque $a_{ij}$ est une probabilité, donc $0\le a_{ij}\le 1$ : A est vraie. Depuis l'état $i$, le mobile doit aller dans exactement un état à l'étape suivante, donc la somme des poids de la ligne $i$ vaut $1$ : B est vraie.

**Étape 2 — Réfuter les deux dernières affirmations.**
C est fausse : la matrice n'a aucune raison d'être symétrique. Par exemple $A=\begin{pmatrix} 0{,}2 & 0{,}8 \\ 0{,}5 & 0{,}5 \end{pmatrix}$ est une matrice de transition valide mais $a_{12}=0{,}8\ne a_{21}=0{,}5$. D est fausse : les sommes des colonnes ne valent pas forcément $1$ ; ici la première colonne somme à $0{,}7$ et la seconde à $1{,}3$.

**Étape 3 — Conclure.**
Seules les propositions A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « tous les coefficients de $A$ sont dans $[0,1]$ » et la proposition B : « la somme des coefficients de chaque ligne de $A$ vaut $1$ ».`,
    r`**Étape 1 — Distribution à l'étape 1.**
Partant de $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ et $P_1$ est la première ligne de la matrice : $P_1=\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix}$.

**Étape 2 — Distribution à l'étape 2.**
La ligne $1$ est $\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix}$, la ligne $2$ est $\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ et la ligne $3$ est $\begin{pmatrix} 0 & 1 & 0 \end{pmatrix}$. Donc
$$P_2=0{,}5\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}+0{,}5\begin{pmatrix} 0 & 1 & 0 \end{pmatrix}=\begin{pmatrix} 0{,}5 & 0{,}5 & 0 \end{pmatrix}.$$

**Étape 3 — Distribution à l'étape 3.**
De même,
$$P_3=0{,}5\begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix}+0{,}5\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}=\begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \end{pmatrix}.$$
La première coordonnée vaut $0{,}5$.

> **Conclusion.** La probabilité d'être revenu en $1$ à l'étape $3$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Décomposer le trajet.**
Pour suivre le trajet $1\to 3\to 2\to 3$, le mobile doit d'abord aller de $1$ à $3$, puis de $3$ à $2$, puis de $2$ à $3$. Par la propriété de Markov, la probabilité d'un trajet est le produit des poids des arcs successifs :
$$\mathbb{P}(1\to 3\to 2\to 3)=a_{13}\,a_{32}\,a_{23}.$$

**Étape 2 — Lire les poids dans la matrice.**
On lit $a_{13}=0{,}3$ (ligne $1$, colonne $3$), $a_{32}=0{,}7$ (ligne $3$, colonne $2$) et $a_{23}=0{,}6$ (ligne $2$, colonne $3$).

**Étape 3 — Calculer.**
$0{,}3\times 0{,}7=0{,}21$ puis $0{,}21\times 0{,}6=0{,}126$. Chaque ligne de $A$ somme bien à $1$, donc le modèle est valide.

> **Conclusion.** La probabilité du trajet $1\to 3\to 2\to 3$ est $\boxed{0{,}126}$.`,
    r`**Étape 1 — Rappeler la propriété de Markov.**
Une marche aléatoire sur les sommets exige que la loi du sommet suivant ne dépende que du sommet courant. Ici, la règle du « sans demi-tour » fait intervenir le sommet précédent : depuis un sommet $i$, les voisins autorisés sont tous les voisins de $i$ sauf celui d'où l'on vient.

**Étape 2 — Montrer que les sommets ne suffisent pas.**
Si le mobile arrive en $i$ depuis $j$ ou depuis $k$ (deux voisins distincts), les choix autorisés depuis $i$ diffèrent : dans le premier cas $j$ est interdit, dans le second c'est $k$ qui l'est. Connaissant seulement $X_n=i$, on ne peut donc pas donner la loi de $X_{n+1}$ : la position seule n'est pas une chaîne de Markov.

**Étape 3 — Éliminer les autres propositions.**
A et B ignorent cette dépendance au sommet précédent. D est fausse : rien n'interdit de revenir sur un sommet après deux étapes, par exemple $1\to 2\to 3\to 1$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Non, car la loi du prochain sommet dépend aussi du sommet précédent. ».`,
    r`**Étape 1 — Distribution à l'étape 1.**
Partant de $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ et $P_1$ est la première ligne de $A$ : $P_1=\begin{pmatrix} 0{,}1 & 0{,}6 & 0{,}3 \end{pmatrix}$.

**Étape 2 — Probabilité d'être en $1$ à l'étape 2.**
La première colonne de $A$ est $\begin{pmatrix} 0{,}1 \\ 0{,}5 \\ 0{,}4 \end{pmatrix}$, donc
$$\mathbb{P}(X_2=1)=0{,}1\times 0{,}1+0{,}6\times 0{,}5+0{,}3\times 0{,}4=0{,}01+0{,}30+0{,}12=0{,}43.$$

**Étape 3 — Probabilité de ne pas être en $1$.**
L'événement « ne pas être en $1$ » est le complémentaire de « être en $1$ », donc sa probabilité vaut $1-0{,}43=0{,}57$. Vérification : les deux autres coordonnées de $P_2$ sont $0{,}30$ et $0{,}27$, et $0{,}43+0{,}30+0{,}27=1$.

> **Conclusion.** La probabilité de ne pas être en l'état $1$ à l'étape $2$ vaut $\boxed{0{,}57}$.`,
    r`**Étape 1 — Utiliser la règle des nœuds.**
Depuis le sommet considéré, les quatre arcs sortants décrivent toutes les issues possibles du saut suivant. La somme de leurs poids vaut donc $1$ :
$$p+2p+p+x=1.$$

**Étape 2 — Isoler $x$.**
Le membre de gauche se réduit à $4p+x$, donc $x=1-4p$. La condition $0<p<0{,}25$ garantit $x>0$, et $x<1$ est automatique.

**Étape 3 — Vérifier sur un exemple.**
Pour $p=0{,}2$, les poids sont $0{,}2$, $0{,}4$, $0{,}2$ et $x=1-0{,}8=0{,}2$ ; leur somme vaut bien $1$.

> **Conclusion.** Le quatrième poids est $\boxed{1-4p}$.`,
    r`**Étape 1 — Critère de modélisation.**
Une situation est modélisable par une marche aléatoire sur un graphe si et seulement si la loi de l'état suivant ne dépend que de l'état présent : c'est la propriété de Markov, c'est-à-dire l'absence de mémoire.

**Étape 2 — Examiner chaque situation.**
A : les probabilités de transition $a_{ij}$ ne dépendent que du sommet de départ $i$ et du sommet d'arrivée $j$ ; c'est exactement une matrice de transition. A est vraie. B : le tirage au sort parmi les voisins ne dépend pas du passé ; c'est une marche aléatoire simple, donc B est vraie. C : la météo observée depuis le départ résume tout un historique, la loi du choix dépend donc du passé : C est fausse. D : la loi de l'état suivant dépend de l'état de l'avant-veille, ce n'est pas une fonction du seul état présent : D est fausse.

**Étape 3 — Conclure.**
Seules A et B décrivent une marche aléatoire.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un mobile sur un graphe dont la probabilité d'aller de $i$ à $j$ ne dépend que de $i$ et de $j$. » et la proposition B : « Un automate qui, à chaque étape, saute vers un voisin tiré au sort, indépendamment de tout le passé. ».`,
    r`**Étape 1 — Distribution à l'étape 1.**
Partant de l'état $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ et $P_1=\begin{pmatrix} 0{,}1 & 0{,}5 & 0{,}4 \end{pmatrix}$, la première ligne de $A$.

**Étape 2 — Distribution à l'étape 2.**
La deuxième ligne de $A$ est $\begin{pmatrix} 0{,}2 & 0{,}6 & 0{,}2 \end{pmatrix}$ et la troisième $\begin{pmatrix} 0{,}5 & 0{,}1 & 0{,}4 \end{pmatrix}$. Ainsi
$$\begin{aligned} P_2 &= 0{,}1\begin{pmatrix} 0{,}1 & 0{,}5 & 0{,}4 \end{pmatrix}+0{,}5\begin{pmatrix} 0{,}2 & 0{,}6 & 0{,}2 \end{pmatrix}+0{,}4\begin{pmatrix} 0{,}5 & 0{,}1 & 0{,}4 \end{pmatrix} \\ &= \begin{pmatrix} 0{,}31 & 0{,}39 & 0{,}30 \end{pmatrix}. \end{aligned}$$

**Étape 3 — Coordonnée $3$ de l'étape 3.**
On multiplie $P_2$ par la troisième colonne de $A$ :
$$\mathbb{P}(X_3=3)=0{,}31\times 0{,}4+0{,}39\times 0{,}2+0{,}30\times 0{,}4=0{,}124+0{,}078+0{,}120=0{,}322.$$

> **Conclusion.** La probabilité d'être en l'état $3$ à l'étape $3$ vaut $\boxed{0{,}322}$.`,
    r`**Étape 1 — Identifier ce que doit résumer l'état.**
Pour qu'un processus soit une chaîne de Markov, la loi du prochain saut doit être entièrement déterminée par l'état courant. Ici, la règle « ne jamais revenir immédiatement en arrière » indique que les sommets interdits depuis le sommet courant dépendent du sommet d'où l'on vient.

**Étape 2 — Choisir le bon état.**
L'information utile est le déplacement en cours, c'est-à-dire le couple ordonné (sommet précédent, sommet courant), autrement dit l'arc orienté qui vient d'être parcouru. Si l'on prend ces arcs orientés comme états, les transitions autorisées depuis $(j,i)$ sont les arcs $(i,k)$ avec $k\ne j$ : la loi du suivant ne dépend plus que de l'état courant $(j,i)$. On peut alors pondérer les transitions pour obtenir une vraie marche aléatoire (chaîne de Markov).

**Étape 3 — Éliminer les autres propositions.**
A est fausse : la position $i$ ne dit pas quel voisin est interdit. B est fausse : une arête non orientée ne précise pas le sens de parcours. C est fausse : après la première étape, il faut encore connaître le déplacement précédent. D est la seule modélisation correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Les arcs orientés (sommet précédent, sommet courant), car le choix du suivant dépend de l'arête qui vient d'être parcourue. ».`,
    r`**Étape 1 — Justifier la formule du trajet.**
Par la propriété de Markov, la probabilité de suivre le trajet $i_0\to i_1\to\cdots\to i_n$ s'obtient en enchaînant les probabilités conditionnelles :
$$\mathbb{P}(X_1=i_1,\dots,X_n=i_n\mid X_0=i_0)=a_{i_0i_1}a_{i_1i_2}\cdots a_{i_{n-1}i_n}.$$
La proposition A est donc vraie.

**Étape 2 — Justifier la loi à l'étape 2.**
Partant de $i$, la distribution initiale est la ligne $i$ de $I$, et $P_2=P_0A^2$. La ligne $i$ de $A^2$ a pour coefficient $j$ la somme $\sum_k a_{ik}a_{kj}$, qui est bien $\mathbb{P}(X_2=j\mid X_0=i)$. La proposition B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : la propriété de Markov affirme justement que seule la position courante $X_n$ est nécessaire pour déterminer la loi de $X_{n+1}$. D est fausse : sur un même graphe, on peut choisir des poids différents, par exemple la marche aléatoire simple (poids uniformes) ou une marche biaisée. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La probabilité du trajet $i_0\to i_1\to\cdots\to i_n$ vaut $a_{i_0i_1}a_{i_1i_2}\cdots a_{i_{n-1}i_n}$. » et la proposition B : « La loi de $X_2$ partant de $i$ est la ligne $i$ de la matrice $A^2$. ».`,
    r`**Étape 1 — Traduire l'événement demandé.**
On cherche $\mathbb{P}(X_1=1\mid X_2=3)$ en partant de $X_0=1$. Par définition d'une probabilité conditionnelle,
$$\mathbb{P}(X_1=1\mid X_2=3)=\frac{\mathbb{P}(X_1=1,\ X_2=3)}{\mathbb{P}(X_2=3)}.$$

**Étape 2 — Calculer les deux probabilités.**
Pour que $X_1=1$ et $X_2=3$, le mobile doit rester en $1$ puis aller en $3$ : $\mathbb{P}(X_1=1,\ X_2=3)=a_{11}a_{13}=0{,}3\times 0{,}4=0{,}12$. Pour $X_2=3$, on somme sur l'état intermédiaire :
$$\mathbb{P}(X_2=3)=a_{11}a_{13}+a_{12}a_{23}+a_{13}a_{33}=0{,}3\times 0{,}4+0{,}3\times 0{,}4+0{,}4\times 0{,}2=0{,}12+0{,}12+0{,}08=0{,}32.$$

**Étape 3 — Former le quotient.**
$$\mathbb{P}(X_1=1\mid X_2=3)=\frac{0{,}12}{0{,}32}=\frac{12}{32}=\frac38=0{,}375.$$

> **Conclusion.** La probabilité cherchée est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Distribution à l'étape 1.**
Partant de l'état $2$, $P_0=\begin{pmatrix} 0 & 1 & 0 \end{pmatrix}$ et $P_1$ est la deuxième ligne de $A$ :
$$P_1=\begin{pmatrix} p & 0 & 1-p \end{pmatrix}.$$

**Étape 2 — Revenir en $2$ à l'étape 2.**
La probabilité d'être en $2$ à l'étape $2$ vaut $\sum_k \mathbb{P}(X_1=k)\,a_{k2}$. La deuxième colonne de $A$ est $\begin{pmatrix} 1 \\ 0 \\ 1/2 \end{pmatrix}$, donc
$$\mathbb{P}(X_2=2)=p\times 1+0\times 0+(1-p)\times\frac12.$$

**Étape 3 — Simplifier.**
$$\mathbb{P}(X_2=2)=p+\frac{1-p}{2}=\frac{2p+1-p}{2}=\frac{1+p}{2}.$$
Vérification aux bornes : pour $p=0$, on trouve $\frac12$ (le mobile va en $3$ puis en $2$ avec probabilité $\frac12$) ; pour $p=1$, on trouve $1$ (il revient en $2$ avec certitude).

> **Conclusion.** La probabilité cherchée est $\boxed{(1+p)/2}$.`,
    r`**Étape 1 — Distribution à l'étape 1.**
Partant de l'état $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$ et $P_1$ est la première ligne de $A$ : $P_1=\begin{pmatrix} 0 & 0{,}4 & 0{,}6 & 0 \end{pmatrix}$.

**Étape 2 — Distribution à l'étape 2.**
On combine les lignes $2$ et $3$ de $A$ :
$$\begin{aligned} P_2 &= 0{,}4\begin{pmatrix} 0{,}5 & 0 & 0{,}25 & 0{,}25 \end{pmatrix}+0{,}6\begin{pmatrix} 0{,}25 & 0{,}5 & 0 & 0{,}25 \end{pmatrix} \\ &= \begin{pmatrix} 0{,}35 & 0{,}30 & 0{,}10 & 0{,}25 \end{pmatrix}. \end{aligned}$$
On vérifie que $0{,}35+0{,}30+0{,}10+0{,}25=1$.

**Étape 3 — Probabilité d'être en $4$ à l'étape 3.**
La quatrième colonne de $A$ est $\begin{pmatrix} 0 \\ 0{,}25 \\ 0{,}25 \\ 0 \end{pmatrix}$. Ainsi
$$\mathbb{P}(X_3=4)=0{,}35\times 0+0{,}30\times 0{,}25+0{,}10\times 0{,}25+0{,}25\times 0=0{,}075+0{,}025=0{,}10.$$

> **Conclusion.** La probabilité de se trouver en l'état $4$ à l'étape $3$ vaut $\boxed{0{,}1}$.`,
  ],
  "exp-graphes-markov-p7-s1": [
    r`**Étape 1 — Appliquer la définition de la marche aléatoire simple.**
Dans un graphe non orienté, depuis un sommet $i$ de degré $\deg(i)$, le mobile saute sur chacun des $\deg(i)$ voisins avec la même probabilité $\frac{1}{\deg(i)}$. Ici $\deg(i)=4$, donc chaque voisin donné est atteint avec la probabilité $\frac{1}{4}$.

**Étape 2 — Éliminer les autres propositions.**
A propose $1$ : c'est faux, le mobile a quatre voisins possibles et le choix serait certain seulement s'il n'y en avait qu'un. C propose $\frac{1}{2}$, valeur qui correspondrait à un sommet de degré $2$. D propose $0$, ce qui est absurde pour un sommet relié à $i$ par une arête. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Déterminer le degré du sommet de départ.**
Dans le cycle $C_6$, chaque sommet est relié à deux voisins : pour le sommet $1$, il s'agit de $2$ et de $6$. Ainsi $\deg(1)=2$.

**Étape 2 — Calculer la probabilité du saut.**
En marche aléatoire simple, chacun des deux voisins est choisi avec la probabilité $\frac{1}{\deg(1)}=\frac12$. La probabilité d'être au sommet $2$ à l'étape $1$ sachant que l'on part de $1$ vaut donc $\frac12$.

**Étape 3 — Vérifier.**
Les probabilités d'aller en $2$ et en $6$ sont $\frac12$ et $\frac12$, et leur somme vaut $1$ : la règle des nœuds est respectée.

> **Conclusion.** La probabilité d'être au sommet $2$ à l'étape $1$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Retrouver la formule du cours.**
Pour la marche aléatoire simple sur un graphe non orienté, depuis un sommet $i$ de degré $\deg(i)$, chacun des voisins est choisi avec la même probabilité :
$$a_{ij}=\begin{cases} \frac{1}{\deg(i)} & \text{si } i \text{ et } j \text{ sont reliés par une arête,} \\ 0 & \text{sinon.} \end{cases}$$

**Étape 2 — Éliminer les autres propositions.**
A donne $a_{ij}=0$, ce qui contredirait l'existence de l'arête $\{i,j\}$. B donne $\frac{1}{\deg(j)}$ : c'est la probabilité d'aller de $j$ vers $i$, pas de $i$ vers $j$, car c'est le degré du sommet de départ qui compte. D donne $1$, ce qui n'est possible que si $i$ n'a qu'un seul voisin. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $a_{ij}=\frac{1}{\deg(i)}$ ».`,
    r`**Étape 1 — Identifier le degré du sommet de départ.**
Le sommet $1$ est relié aux sommets $2$, $3$ et $4$, donc $\deg(1)=3$. Le graphe est une étoile dont $1$ est le centre.

**Étape 2 — Calculer la probabilité.**
En marche aléatoire simple, le mobile choisit chacun des trois voisins de $1$ avec la probabilité $\frac{1}{\deg(1)}=\frac13$. Ainsi $\mathbb{P}(X_1=2\mid X_0=1)=\frac13$.

**Étape 3 — Vérifier.**
Les trois sauts possibles depuis $1$ vers $2$, $3$ et $4$ ont chacun pour probabilité $\frac13$, et $\frac13+\frac13+\frac13=1$.

> **Conclusion.** La probabilité d'être au sommet $2$ à l'étape $1$ vaut $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Rappeler le vocabulaire.**
Le degré d'un sommet est le nombre d'arêtes qui lui sont incidentes. On dit qu'un graphe non orienté est $k$-régulier si tous ses sommets sont de degré $k$. Un graphe $k$-régulier est donc un graphe dont tous les sommets ont le même degré.

**Étape 2 — Donner le mot demandé.**
Lorsque le degré $k$ est le même pour tous les sommets, on dit simplement que le graphe est régulier. Le cycle $C_4$ est par exemple $2$-régulier, et le graphe complet $K_4$ est $3$-régulier.

> **Conclusion.** La réponse est « régulier » : un graphe dont tous les sommets ont le même degré $k$ est dit $k$-régulier, ou régulier.`,
    r`**Étape 1 — Distribution à l'étape 1.**
Le sommet $1$ n'a qu'un voisin, le sommet $2$ : $\deg(1)=1$ et $\mathbb{P}(X_1=2\mid X_0=1)=1$. Donc $P_1=\begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix}$.

**Étape 2 — Distribution à l'étape 2.**
Depuis $2$, on va en $1$ ou en $3$ avec probabilité $\frac12$ chacun. Donc
$$P_2=\begin{pmatrix} \frac12 & 0 & \frac12 & 0 \end{pmatrix}.$$

**Étape 3 — Distribution à l'étape 3.**
Depuis $1$ on va en $2$ avec probabilité $1$ ; depuis $3$ on va en $2$ ou en $4$ avec probabilité $\frac12$ chacun. Ainsi
$$P_3=\frac12\begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix}+\frac12\begin{pmatrix} 0 & \frac12 & 0 & \frac12 \end{pmatrix}=\begin{pmatrix} 0 & \frac34 & 0 & \frac14 \end{pmatrix}.$$
La probabilité d'être en $2$ à l'étape $3$ est donc $\frac34=0{,}75$.

> **Conclusion.** La probabilité d'être au sommet $2$ à l'étape $3$ vaut $\boxed{0{,}75}$.`,
    r`**Étape 1 — Utiliser la régularité du graphe.**
Si $G$ est $k$-régulier, alors $\deg(i)=k$ pour tout sommet $i$. Pour deux sommets voisins $i$ et $j$, la formule de la marche aléatoire simple donne $a_{ij}=\frac{1}{\deg(i)}=\frac{1}{k}$. Sinon $a_{ij}=0$.

**Étape 2 — Reconnaître la matrice d'adjacence.**
Notons $M$ la matrice d'adjacence de $G$ : son coefficient $m_{ij}$ vaut $1$ si $i$ et $j$ sont reliés, et $0$ sinon. On a donc $a_{ij}=\frac1k m_{ij}$ pour tous $i,j$, c'est-à-dire $A=\frac1k M$.

**Étape 3 — Éliminer les autres propositions.**
B propose $kM$ : ses coefficients valent $k$, donc ses lignes somment à $k$ et non à $1$. C propose $M$ : la somme d'une ligne vaut $k$, pas $1$ (sauf si $k=1$). L'option $\frac1r M$ donnerait une somme de ligne égale à $\frac kr$, qui ne vaut $1$ que si $k=r$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{k}M$ ».`,
    r`**Étape 1 — Vérifier la somme des lignes.**
Depuis un sommet $i$ de degré $\deg(i)$, le mobile va sur l'un de ses $\deg(i)$ voisins, chacun avec la probabilité $\frac{1}{\deg(i)}$. La somme de la ligne $i$ vaut donc $\deg(i)\times\frac{1}{\deg(i)}=1$ : la proposition B est vraie. Et pour deux voisins $i$ et $j$, la formule du cours donne $a_{ij}=\frac{1}{\deg(i)}$ : la proposition C est vraie.

**Étape 2 — Réfuter la symétrie.**
A est fausse en général. Sur le chemin $1-2-3$, on a $a_{12}=1$ et $a_{21}=\frac12$ : la matrice n'est pas symétrique.

**Étape 3 — Réfuter la somme des colonnes.**
D est fausse. Sur ce même chemin, la première colonne de $A$ vaut $\begin{pmatrix} 0 \\ \frac12 \\ 0 \end{pmatrix}$ et sa somme vaut $\frac12\ne 1$. Seules les propositions B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « la somme des coefficients de chaque ligne de $A$ vaut $1$ » et la proposition C : « pour deux sommets voisins $i$ et $j$, on a $a_{ij}=\frac{1}{\deg(i)}$ ».`,
    r`**Étape 1 — Donner la matrice de transition.**
Sur $K_3$, chaque sommet a deux voisins, donc chaque arête reçoit le poids $\frac12$. Ainsi
$$A=\begin{pmatrix} 0 & \frac12 & \frac12 \\ \frac12 & 0 & \frac12 \\ \frac12 & \frac12 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $P_1$ puis $P_2$.**
Partant de $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ et $P_1=\begin{pmatrix} 0 & \frac12 & \frac12 \end{pmatrix}$. La deuxième colonne de $A$ vaut $\begin{pmatrix} \frac12 \\ 0 \\ \frac12 \end{pmatrix}$, donc
$$\mathbb{P}(X_2=2)=0\times\frac12+\frac12\times 0+\frac12\times\frac12=\frac14=0{,}25.$$

**Étape 3 — Vérifier.**
Par symétrie, $P_2=\begin{pmatrix} \frac12 & \frac14 & \frac14 \end{pmatrix}$ et la somme des coordonnées vaut bien $1$.

> **Conclusion.** La probabilité d'être au sommet $2$ à l'étape $2$ vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Matrice de transition de $K_4$.**
Chaque sommet de $K_4$ a trois voisins, donc chaque arête reçoit le poids $\frac13$. Partant de $1$, $P_0=\begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$ et
$$P_1=\begin{pmatrix} 0 & \frac13 & \frac13 & \frac13 \end{pmatrix}.$$

**Étape 2 — Calculer la coordonnée $2$ de $P_2$.**
La deuxième colonne de $A$ vaut $\begin{pmatrix} \frac13 \\ 0 \\ \frac13 \\ \frac13 \end{pmatrix}$. Ainsi
$$\mathbb{P}(X_2=2)=0\times\frac13+\frac13\times 0+\frac13\times\frac13+\frac13\times\frac13=\frac19+\frac19=\frac29.$$

**Étape 3 — Vérifier.**
On obtient $P_2=\begin{pmatrix} \frac13 & \frac29 & \frac29 & \frac29 \end{pmatrix}$, dont la somme vaut $\frac13+\frac69=1$.

> **Conclusion.** La probabilité d'être au sommet $2$ à l'étape $2$ vaut $\boxed{\frac{2}{9}}$.`,
    r`**Étape 1 — Écrire la matrice de transition de $C_4$.**
Le cycle $C_4$ est $2$-régulier : chaque sommet a deux voisins et chaque transition vaut $\frac12$ le long d'une arête. Partant du sommet $1$,
$$P_0=\begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix},\quad P_1=\begin{pmatrix} 0 & \frac12 & 0 & \frac12 \end{pmatrix}.$$

**Étape 2 — Calculer les distributions suivantes.**
$$P_2=\frac12\begin{pmatrix} 0 & \frac12 & 0 & \frac12 \end{pmatrix}+\frac12\begin{pmatrix} \frac12 & 0 & \frac12 & 0 \end{pmatrix}=\begin{pmatrix} \frac12 & 0 & \frac12 & 0 \end{pmatrix},$$
puis $P_3=P_1$ et $P_4=P_2$. La suite alterne donc entre deux distributions sans jamais se stabiliser.

**Étape 3 — Interpréter et éliminer les distracteurs.**
Le cycle $C_4$ est biparti : les rangs pairs restent dans $\{1,3\}$ et les rangs impairs dans $\{2,4\}$. La distribution ne converge pas, même si l'état stable $\begin{pmatrix} \frac14 & \frac14 & \frac14 & \frac14 \end{pmatrix}$ existe. A, B et D sont donc fausses ; C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « Elle alterne entre deux distributions sans converger. ».`,
    r`**Étape 1 — Degrés dans l'étoile.**
Le sommet central $1$ est relié aux quatre feuilles $2,3,4,5$ : $\deg(1)=4$. Chaque feuille $2,3,4,5$ n'est reliée qu'au centre : leur degré vaut $1$.

**Étape 2 — Calculer $P_1$ puis $P_2$.**
Partant de la feuille $2$, le mobile va au centre $1$ avec la probabilité $1$ : $X_1=1$ de façon certaine. Depuis le centre, il choisit chacune des quatre feuilles avec la probabilité $\frac{1}{\deg(1)}=\frac14$.

**Étape 3 — Conclure.**
Ainsi $\mathbb{P}(X_2=2\mid X_0=2)=1\times\frac14=\frac14=0{,}25$. Les quatre feuilles sont équiprobables à l'étape $2$ et la somme de leurs probabilités vaut $4\times\frac14=1$.

> **Conclusion.** La probabilité de revenir en $2$ à l'étape $2$ vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Colorier le cycle $C_4$.**
Les sommets de $C_4$ se placent en alternance dans deux classes : $\{1,3\}$ et $\{2,4\}$. Chaque arête relie une classe à l'autre : $C_4$ est biparti. La proposition A est vraie.

**Étape 2 — Examiner le triangle $K_3$.**
$K_3$ contient le cycle $1\to 2\to 3\to 1$ de longueur $3$, qui est impaire. Un graphe biparti n'a que des chaînes fermées de longueur paire : $K_3$ n'est pas biparti. La proposition B est fausse.

**Étape 3 — Examiner le chemin et $C_5$.**
Le chemin à $4$ sommets se colore en $\{1,3\}$ et $\{2,4\}$, donc il est biparti : C est vraie. Le cycle $C_5$ possède un cycle de longueur $5$ impaire, donc il n'est pas biparti : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le cycle $C_4$ » et la proposition C : « le chemin à $4$ sommets ».`,
    r`**Étape 1 — Observer la distance à parcourir.**
Pour aller du sommet $1$ au sommet $5$ du chemin, il faut au moins $4$ déplacements : la distance est de $4$. En exactement $4$ étapes, le mobile doit donc suivre le trajet unique $1\to 2\to 3\to 4\to 5$, sans aucun retour en arrière.

**Étape 2 — Calculer la probabilité de ce trajet.**
Depuis $1$, le seul voisin est $2$ : probabilité $1$. Depuis $2$, il y a deux voisins et il faut aller en $3$ : probabilité $\frac12$. Depuis $3$, il faut aller en $4$ : probabilité $\frac12$. Depuis $4$, il faut aller en $5$ : probabilité $\frac12$. Par la propriété de Markov,
$$\mathbb{P}(1\to 2\to 3\to 4\to 5)=1\times\frac12\times\frac12\times\frac12=\frac18=0{,}125.$$

**Étape 3 — Vérifier.**
Aucun autre trajet de longueur $4$ ne relie $1$ à $5$, car tout retour en arrière ferait perdre au moins deux étapes.

> **Conclusion.** La probabilité d'être au sommet $5$ à l'étape $4$ vaut $\boxed{0{,}125}$.`,
    r`**Étape 1 — Rappeler la caractérisation du cours.**
Un graphe non orienté est biparti si et seulement si toutes ses chaînes fermées sont de longueur paire. La proposition A est donc exactement la caractérisation attendue.

**Étape 2 — Éliminer les autres propositions.**
B est l'opposé de la caractérisation : un cycle de longueur impaire empêche précisément le graphe d'être biparti. C est fausse : un graphe régulier n'est pas nécessairement biparti, par exemple le triangle $K_3$ est $2$-régulier mais contient un cycle impair. D est fausse : la connexité est une notion indépendante ; un graphe formé de deux arêtes disjointes est biparti sans être connexe.

> **Conclusion.** La bonne réponse est la proposition A : « toutes ses chaînes fermées sont de longueur paire ».`,
    r`**Étape 1 — Exploiter la symétrie de $K_5$.**
Sur $K_5$, chaque sommet a $4$ voisins et chaque arête reçoit le poids $\frac14$. Notons $p_n=\mathbb{P}(X_n=1\mid X_0=1)$ la probabilité d'être revenu au sommet $1$ à l'étape $n$, et $q_n=1-p_n$ la probabilité d'être ailleurs qu'en $1$.

**Étape 2 — Établir la récurrence.**
Pour être en $1$ à l'étape $n+1$, il faut être en un autre sommet à l'étape $n$ (probabilité totale $q_n$) puis sauter vers $1$ (probabilité $\frac14$). Donc
$$p_{n+1}=\frac{1-p_n}{4}.$$

**Étape 3 — Calculer jusqu'à $n=3$.**
$p_0=1$, donc $p_1=0$, puis $p_2=\frac{1-0}{4}=\frac14$, puis
$$p_3=\frac{1-\frac14}{4}=\frac{3}{16}=0{,}1875.$$

> **Conclusion.** La probabilité d'être revenu au sommet $1$ à l'étape $3$ vaut $\boxed{0{,}1875}$.`,
    r`**Étape 1 — Utiliser la structure biparti.**
Dans un graphe biparti connexe, les sommets se répartissent en deux classes $A$ et $B$ non vides, et toute arête relie un sommet de $A$ à un sommet de $B$. En marchant, le mobile change donc de classe à chaque étape.

**Étape 2 — En déduire l'alternance.**
Si le mobile part d'un sommet de $A$, alors $P_n$ est concentrée sur $A$ pour $n$ pair et sur $B$ pour $n$ impair. Comme $A$ et $B$ sont toutes deux non vides, si la suite convergeait vers une distribution $P$, celle-ci devrait avoir une masse nulle sur $B$ (limite des termes pairs) et nulle sur $A$ (limite des termes impairs), ce qui est impossible car la somme de ses coordonnées vaut $1$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : il n'y a pas convergence. C est fausse : la distribution proportionnelle aux degrés reste un état stable, c'est l'oscillation qui empêche la convergence. D est fausse : $P_1$ est concentrée sur l'autre classe, elle diffère donc de $P_0$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « alterne entre les deux classes de sommets et ne converge pas ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si le graphe est connexe, biparti et possède au moins une arête, les deux classes sont non vides. Partant d'un sommet d'une classe, la distribution est portée par cette classe aux étapes paires et par l'autre classe aux étapes impaires : elle alterne et ne peut pas converger. A est vraie.

**Étape 2 — Vérifier B et D.**
B : dans un graphe $k$-régulier, $\deg(i)=k$ pour tout sommet $i$, donc le long de chaque arête la probabilité de transition vaut $\frac{1}{\deg(i)}=\frac{1}{k}$. B est vraie. D : la somme des degrés vaut $kr$ ; comme chaque arête est comptée deux fois, $2|E|=kr$, donc $|E|=\frac{kr}{2}$. D est vraie.

**Étape 3 — Réfuter C.**
C est fausse : sur un graphe biparti connexe, la loi proportionnelle aux degrés, de poids $\frac{\deg(i)}{2|E|}$, vérifie encore $PA=P$ ; elle est stable, mais la suite des distributions oscille autour d'elle sans converger. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si le graphe est connexe, biparti et possède au moins une arête, la distribution partant d'un sommet ne converge pas. », la proposition B : « Si le graphe est $k$-régulier, chaque transition le long d'une arête vaut $\frac{1}{k}$. » et la proposition D : « Un graphe $k$-régulier à $r$ sommets possède $\frac{kr}{2}$ arêtes. ».`,
    r`**Étape 1 — Décrire les transitions de $K_n$.**
Dans $K_n$, chaque sommet est relié aux $n-1$ autres sommets. En marche aléatoire simple, chaque voisin est donc choisi avec la probabilité $\frac{1}{n-1}$.

**Étape 2 — Décomposer selon l'état intermédiaire.**
Pour être en $j$ à l'étape $2$ en partant de $i$, le mobile passe par un sommet $k$ à l'étape $1$ : la probabilité vaut $\sum_k a_{ik}a_{kj}$. Le terme $k=i$ est nul car il n'y a pas de boucle ($a_{ii}=0$) ; le terme $k=j$ est nul car $a_{jj}=0$. Il reste les $n-2$ sommets $k$ distincts de $i$ et de $j$.

**Étape 3 — Sommer.**
Chacun de ces $n-2$ termes vaut $\frac{1}{n-1}\times\frac{1}{n-1}=\frac{1}{(n-1)^2}$. La probabilité cherchée est donc
$$\frac{n-2}{(n-1)^2}.$$
Pour $n=3$, on retrouve bien $\frac14$, la probabilité d'aller de $1$ à $2$ en deux étapes sur le triangle.

> **Conclusion.** La probabilité cherchée est $\boxed{(n-2)/(n-1)^2}$.`,
    r`**Étape 1 — Calculer les degrés.**
Les arêtes sont $\{1,2\}$, $\{1,3\}$, $\{2,3\}$ et $\{1,4\}$. Le sommet $1$ est relié à $2,3,4$ : $\deg(1)=3$. Les sommets $2$ et $3$ sont reliés à $1$ et à l'autre : $\deg(2)=\deg(3)=2$. Le sommet $4$ n'est relié qu'à $1$ : $\deg(4)=1$.

**Étape 2 — Décomposer selon le premier saut.**
Pour revenir en $1$ à l'étape $2$, le mobile part de $1$ vers un voisin $j\in\{2,3,4\}$ puis revient de $j$ vers $1$. Par la formule des probabilités totales,
$$\mathbb{P}(X_2=1\mid X_0=1)=\sum_{j\in\{2,3,4\}}\frac{1}{\deg(1)}\times\frac{1}{\deg(j)}.$$

**Étape 3 — Calculer.**
$$\mathbb{P}(X_2=1\mid X_0=1)=\frac13\left(\frac12+\frac12+1\right)=\frac13\times 2=\frac23.$$
On vérifie que $\frac23$ est bien compris entre $0$ et $1$.

> **Conclusion.** La probabilité de revenir au sommet $1$ à l'étape $2$ vaut $\boxed{\frac{2}{3}}$.`,
  ],
  "exp-graphes-markov-p7-s2": [
    r`**Étape 1 — Rappeler le principe de la méthode.**
Pour étudier l'avenir de la marche à partir de l'état $i$, on conditionne par la position à l'étape $1$ : la formule des probabilités totales et la propriété de Markov donnent
$$\mathbb{P}(E\mid X_0=i)=\sum_{j=1}^{r} a_{ij}\,\mathbb{P}(E\mid X_1=j).$$
On conditionne donc par le premier saut, c'est-à-dire par la valeur de $X_1$.

**Étape 2 — Éliminer les autres propositions.**
A est fausse : le dernier saut concerne le passé, pas la construction de l'équation. C est fausse : l'état final n'est pas connu et n'est pas le résultat d'une partition naturelle des issues. D est fausse : le nombre d'étapes n'est pas une issue du premier saut.

> **Conclusion.** La bonne réponse est la proposition B : « le premier saut ».`,
    r`**Étape 1 — Reconnaître les valeurs aux bords.**
L'état $1$ est absorbant : en partant de $1$, le mobile ne peut jamais atteindre $3$, donc $u_1=0$. L'état $3$ est absorbant : en partant de $3$, le mobile est déjà en $3$, donc $u_3=1$.

**Étape 2 — Appliquer la formule du premier pas.**
Depuis $2$, le mobile va en $1$ avec la probabilité $0{,}3$ et en $3$ avec la probabilité $0{,}7$. Ainsi
$$u_2=0{,}3\,u_1+0{,}7\,u_3=0{,}3\times 0+0{,}7\times 1=0{,}7.$$

**Étape 3 — Vérifier.**
Depuis $2$, le mobile est absorbé en $3$ dès la première étape avec la probabilité $0{,}7$, ce qui correspond bien à la valeur trouvée.

> **Conclusion.** La probabilité d'atteindre $3$ avant $1$ en partant de $2$ vaut $\boxed{0{,}7}$.`,
    r`**Étape 1 — Décrire la méthode.**
L'analyse au premier pas consiste, pour une probabilité $\mathbb{P}(E\mid X_0=i)$ portant sur l'avenir de la marche, à conditionner par la position $X_1$ après le premier saut :
$$\mathbb{P}(E\mid X_0=i)=\sum_j a_{ij}\,\mathbb{P}(E\mid X_1=j).$$
On obtient alors une ou plusieurs équations portant sur les probabilités inconnues.

**Étape 2 — Donner le nom.**
Cette méthode s'appelle l'analyse au premier pas, car on examine ce qui se passe lors du premier déplacement avant de poursuivre le raisonnement.

> **Conclusion.** La réponse est « analyse au premier pas » : on conditionne par le premier saut.`,
    r`**Étape 1 — Interpréter $u_1$ et $u_3$.**
$u_i$ est la probabilité d'être absorbé en $3$ en partant de $i$. Si le mobile part de $1$, état absorbant, il y reste pour toujours : il n'atteint jamais $3$, donc $u_1=0$. S'il part de $3$, état absorbant, il est absorbé en $3$ avec certitude, donc $u_3=1$.

**Étape 2 — Éliminer les autres propositions.**
A inverse les deux valeurs. C est fausse : les états absorbants ne donnent pas une probabilité $\frac12$ mais des certitudes. D est fausse car $u_3$ vaut $1$ et non $0$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u_1=0$ et $u_3=1$ ».`,
    r`**Étape 1 — Remplacer $u_1$ et $u_3$.**
On sait que $u_1=0$ et $u_3=1$. L'équation devient
$$u_2=\frac13\times 0+\frac12u_2+\frac16\times 1=\frac12u_2+\frac16.$$

**Étape 2 — Résoudre.**
En retranchant $\frac12u_2$ :
$$u_2-\frac12u_2=\frac16, \qquad \text{donc}\qquad \frac12u_2=\frac16,$$
d'où $u_2=\frac{2}{6}=\frac13$.

**Étape 3 — Vérifier.**
$\frac12\times\frac13+\frac16=\frac16+\frac16=\frac13$ : la valeur trouvée satisfait bien l'équation initiale.

> **Conclusion.** On a $u_2=\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Écrire l'équation du premier pas.**
Soit $h_i$ la probabilité d'être absorbé en $1$ en partant de $i$. Alors $h_1=1$ (déjà absorbé en $1$) et $h_3=0$ (absorbé en $3$). Depuis $2$ :
$$h_2=0{,}15\,h_1+0{,}25\,h_2+0{,}60\,h_3=0{,}15+0{,}25\,h_2.$$

**Étape 2 — Résoudre.**
$$h_2-0{,}25\,h_2=0{,}15, \qquad 0{,}75\,h_2=0{,}15, \qquad h_2=\frac{0{,}15}{0{,}75}=\frac{15}{75}=0{,}2.$$

**Étape 3 — Vérifier.**
$0{,}15+0{,}25\times 0{,}2=0{,}15+0{,}05=0{,}20$ : l'équation est vérifiée. La probabilité d'être absorbé en $3$ vaut $1-0{,}2=0{,}8=0{,}60/0{,}75$, ce qui est cohérent.

> **Conclusion.** La probabilité d'être absorbé en $1$ en partant de $2$ vaut $\boxed{0{,}2}$.`,
    r`**Étape 1 — Écrire l'équation générale.**
Depuis $2$, le mobile va en $1$, reste en $2$ ou va en $3$ avec la probabilité $\frac13$ chacune. L'analyse au premier pas donne
$$u_2=\frac13u_1+\frac13u_2+\frac13u_3.$$
Comme $1$ et $3$ sont absorbants, $u_1=0$ et $u_3=1$. Ainsi
$$u_2=\frac13\times 0+\frac13u_2+\frac13\times 1=\frac13u_2+\frac13.$$

**Étape 2 — Éliminer les autres propositions.**
B oublie le terme issu du saut vers $3$, alors que $u_3=1$ contribue. C donnerait $u_2=\frac13$, mais la résolution donne $\frac23u_2=\frac13$ soit $u_2=\frac12\ne\frac13$. D utilise le mauvais coefficient $\frac23$ devant $u_2$ : le séjour sur place a pour poids $\frac13$, pas $\frac23$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $u_2=\frac13u_2+\frac13$ ».`,
    r`**Étape 1 — Écrire l'équation du premier pas.**
On note $u_i$ la probabilité d'être absorbé en $3$ partant de $i$. On a $u_1=0$ et $u_3=1$. Depuis $2$ :
$$u_2=\frac16u_1+\frac13u_2+\frac12u_3=\frac13u_2+\frac12.$$

**Étape 2 — Résoudre.**
$$u_2-\frac13u_2=\frac12, \qquad \frac23u_2=\frac12, \qquad u_2=\frac12\times\frac32=\frac34=0{,}75.$$

**Étape 3 — Vérifier.**
$\frac13\times\frac34+\frac12=\frac14+\frac12=\frac34$ : l'équation est satisfaite, et la probabilité d'absorption en $1$ vaut $1-\frac34=\frac14$, qui est bien $\frac16/(\frac23)$.

> **Conclusion.** La probabilité d'être absorbé en $3$ en partant de $2$ vaut $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier la première affirmation.**
$u_i$ est la probabilité d'être absorbé en $3$ en partant de $i$. En partant de $1$, on reste en $1$ : $u_1=0$. En partant de $3$, on reste en $3$ : $u_3=1$. La proposition A est vraie.

**Étape 2 — Calculer $u_2$.**
Depuis $2$, le mobile va en $1$ avec la probabilité $p$ et en $3$ avec la probabilité $1-p$. L'analyse au premier pas donne
$$u_2=p\,u_1+(1-p)\,u_3=p\times 0+(1-p)\times 1=1-p.$$
La proposition C est vraie, B est fausse (elle donne la probabilité d'absorption en $1$).

**Étape 3 — Réfuter D.**
$u_2=1-p$ dépend de $p$ : par exemple pour $p=0{,}3$, $u_2=0{,}7\ne\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=0$ et $u_3=1$ » et la proposition C : « $u_2=1-p$ ».`,
    r`**Étape 1 — Remplacer les valeurs connues.**
On a $u_2=\frac12u_1+\frac12u_3$ avec $u_1=0$ et $u_3=1$. En remplaçant :
$$u_2=\frac12\times 0+\frac12\times 1=\frac12.$$

**Étape 2 — Éliminer les autres propositions.**
A, $0$, oublie la contribution de $u_3$. B, $\frac14$, serait obtenu en remplaçant $u_3$ par $\frac12$ à tort, alors que $u_3=1$. C, $1$, oublie la contribution de $u_1$ et surestime le résultat. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12$ ».`,
    r`**Étape 1 — Écrire les équations du premier pas.**
On note $u_i$ la probabilité d'être absorbé en $4$ partant de $i$. Les états $1$ et $4$ sont absorbants, donc $u_1=0$ et $u_4=1$. Depuis $2$, le mobile va en $1$ (probabilité $\frac14$) ou en $3$ (probabilité $\frac34$) :
$$u_2=\frac14\times 0+\frac34u_3=\frac34u_3.$$
Depuis $3$, il va en $2$ ou en $4$ avec la probabilité $\frac12$ chacun :
$$u_3=\frac12u_2+\frac12\times 1=\frac12u_2+\frac12.$$

**Étape 2 — Résoudre le système.**
En remplaçant $u_3$ dans la première équation :
$$u_2=\frac34\left(\frac12u_2+\frac12\right)=\frac38u_2+\frac38.$$
Donc $\frac58u_2=\frac38$, d'où $u_2=\frac35=0{,}6$.

**Étape 3 — Vérifier.**
Alors $u_3=\frac12\times 0{,}6+0{,}5=0{,}8$, et $\frac34\times 0{,}8=0{,}6$ : les deux équations sont satisfaites, avec $0\le u_2\le 1$.

> **Conclusion.** La probabilité d'être absorbé en $4$ partant de $2$ vaut $\boxed{0{,}6}$.`,
    r`**Étape 1 — Traiter les états absorbants.**
Si le mobile part de l'état absorbant $A$, il y reste et est absorbé en $A$ : $h_A=1$. S'il part de $B$, il reste en $B$ et n'est jamais absorbé en $A$ : $h_B=0$. La proposition A est vraie.

**Étape 2 — Écrire l'équation pour les autres états.**
Depuis un état $i$ non absorbant, le mobile saute vers $j$ avec la probabilité $a_{ij}$, puis la probabilité d'être absorbé en $A$ devient $h_j$. La formule des probabilités totales donne $h_i=\sum_j a_{ij}h_j$ : la proposition B est vraie. Comme $h_i$ est une probabilité, $0\le h_i\le 1$ pour tout état $i$ : la proposition D est vraie.

**Étape 3 — Réfuter C.**
C est fausse : depuis $B$, on est absorbé en $B$ et $h_B=0\ne 1$. De plus, depuis un état d'où l'on peut atteindre $B$, la probabilité d'absorption en $A$ est strictement inférieure à $1$. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $h_A=1$ et $h_B=0$ », la proposition B : « pour tout autre état $i$, $h_i=\sum_j a_{ij}h_j$ » et la proposition D : « $0\le h_i\le 1$ pour tout état $i$ ».`,
    r`**Étape 1 — Écrire les équations.**
On note $u_i$ la probabilité d'être absorbé en $4$ partant de $i$. On a $u_1=0$ et $u_4=1$. Depuis $2$, le mobile saute en $1$ ou en $3$ avec probabilité $\frac12$ chacun, donc $u_2=\frac12u_1+\frac12u_3=\frac12u_3$. Depuis $3$, il saute en $2$ ou en $4$ avec probabilité $\frac12$ chacun, donc $u_3=\frac12u_2+\frac12u_4=\frac12u_2+\frac12$.

**Étape 2 — Résoudre.**
En remplaçant $u_3$ par $\frac12u_2+\frac12$ dans la première équation :
$$u_2=\frac12\left(\frac12u_2+\frac12\right)=\frac14u_2+\frac14.$$
Ainsi $\frac34u_2=\frac14$, d'où $u_2=\frac13$.

**Étape 3 — Vérifier.**
Alors $u_3=\frac12\times\frac13+\frac12=\frac23$. Par symétrie du chemin, la probabilité d'absorption en $4$ depuis $2$ vaut bien le complément à $1$ de la probabilité d'absorption en $1$ depuis $3$, qui est $\frac13$.

> **Conclusion.** La probabilité d'être absorbé en $4$ partant de $2$ vaut $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Analyser les transitions depuis $2$.**
Partant de l'état $2$, le mobile va en $1$ avec la probabilité $0{,}4$ et en $3$ avec la probabilité $0{,}6$. Or les états $1$ et $3$ sont absorbants : dès la première étape, le mobile est donc absorbé, soit en $1$, soit en $3$.

**Étape 2 — Calculer la probabilité totale.**
L'événement « être absorbé en $1$ ou en $3$ » est certain, car les deux issues possibles depuis $2$ sont absorbantes et la somme de leurs probabilités vaut $0{,}4+0{,}6=1$. La probabilité demandée vaut donc $1$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}4$ et $0{,}6$ ne sont que les probabilités d'absorption en $1$ ou en $3$ séparément, pas la probabilité d'être absorbé tout court. $0$ est absurde puisque l'absorption est immédiate.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire l'équation du premier pas.**
On note $u_2$ la probabilité d'être absorbé en $3$ partant de $2$. Les états $1$ et $3$ sont absorbants, donc $u_1=0$ et $u_3=1$. Depuis $2$, le mobile va en $1$ avec la probabilité $p$, reste en $2$ avec la probabilité $\frac13$ et va en $3$ avec la probabilité $\frac23-p$ :
$$u_2=p\times 0+\frac13u_2+\left(\frac23-p\right)\times 1.$$

**Étape 2 — Résoudre.**
$$u_2-\frac13u_2=\frac23-p, \qquad \frac23u_2=\frac23-p, \qquad u_2=\frac32\left(\frac23-p\right)=1-\frac32p=\frac{2-3p}{2}.$$

**Étape 3 — Vérifier aux bornes.**
Pour $p=0$, le mobile va en $3$ avec la probabilité $\frac23$ et reste en $2$ avec $\frac13$ : il finit absorbé en $3$ avec certitude, et $\frac{2-0}{2}=1$. Pour $p=\frac23$, il va en $1$ avec $\frac23$ et ne peut plus aller en $3$ : $u_2=0$, et $\frac{2-2}{2}=0$.

> **Conclusion.** La probabilité cherchée est $\boxed{(2-3p)/2}$.`,
    r`**Étape 1 — Écrire les équations du premier pas.**
On note $u_i$ la probabilité d'être absorbé en $4$ partant de $i$. On a $u_1=0$ et $u_4=1$. Depuis $2$ :
$$u_2=0{,}2\,u_1+0{,}2\,u_2+0{,}6\,u_3=0{,}2\,u_2+0{,}6\,u_3.$$
Depuis $3$ :
$$u_3=0{,}4\,u_2+0{,}2\,u_3+0{,}4\,u_4=0{,}4\,u_2+0{,}2\,u_3+0{,}4.$$

**Étape 2 — Résoudre le système.**
La première équation donne $0{,}8\,u_2=0{,}6\,u_3$, soit $u_2=0{,}75\,u_3$. La seconde donne $0{,}8\,u_3=0{,}4\,u_2+0{,}4$. En remplaçant $u_2$ :
$$0{,}8\,u_3=0{,}4\times 0{,}75\,u_3+0{,}4=0{,}3\,u_3+0{,}4.$$
Donc $0{,}5\,u_3=0{,}4$, d'où $u_3=0{,}8$.

**Étape 3 — Vérifier.**
Alors $u_2=0{,}75\times 0{,}8=0{,}6$. On contrôle : $0{,}2\times 0{,}6+0{,}6\times 0{,}8=0{,}6$ et $0{,}4\times 0{,}6+0{,}2\times 0{,}8+0{,}4=0{,}8$. Les deux équations sont satisfaites.

> **Conclusion.** La probabilité d'être absorbé en $4$ partant de $3$ vaut $\boxed{0{,}8}$.`,
    r`**Étape 1 — Construire le système.**
Pour chaque état non absorbant $i$, l'analyse au premier pas donne $u_i=\sum_j a_{ij}u_j$, et les conditions aux bords sont $u_A=1$ et $u_B=0$. On obtient donc autant d'équations linéaires que d'inconnues $u_i$ (les états absorbants étant fixés).

**Étape 2 — Justifier l'existence et l'unicité.**
Les $u_i$ sont les probabilités d'être absorbé en $A$ : elles existent et sont bien déterminées par le processus, donc le système admet au moins une solution, à savoir le vecteur de ces probabilités. L'unicité vient de l'hypothèse d'absorption presque sûre : si deux solutions existaient, leur différence vérifierait les mêmes équations avec des valeurs nulles sur $A$ et $B$, et le principe du maximum force cette différence à être nulle.

**Étape 3 — Éliminer les autres propositions.**
A est fausse puisqu'une solution existe (les probabilités d'absorption). C et D sont fausses puisque la solution est unique.

> **Conclusion.** La bonne réponse est la proposition B : « admet une unique solution ».`,
    r`**Étape 1 — Vérifier A, B et C.**
La méthode conditionne par le premier saut $X_1$ : on utilise la propriété de Markov pour remplacer la loi conditionnelle par celle partant de $X_1$, puis la formule des probabilités totales. La proposition A est vraie. Chaque état non absorbant fournit une équation linéaire reliant les probabilités cherchées : on obtient bien un système linéaire, donc B est vraie. Si $A$ est la cible absorbante, partant de $A$ on y reste : la probabilité d'absorption en $A$ vaut $1$, donc C est vraie.

**Étape 2 — Réfuter D.**
D est fausse : la méthode s'applique à tout graphe probabiliste fini, quel que soit le nombre d'états ; les exemples du cours et les exercices de cette sous-partie utilisent trois ou quatre états.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle repose sur la propriété de Markov et la formule des probabilités totales. », la proposition B : « Elle conduit à un système linéaire dont les inconnues sont les probabilités cherchées. » et la proposition C : « Pour la cible absorbante $A$, la probabilité d'absorption en $A$ partant de $A$ vaut $1$. ».`,
    r`**Étape 1 — Écrire les équations du premier pas.**
On note $u_i$ la probabilité d'être absorbé en $5$ partant de $i$. On a $u_1=0$ et $u_5=1$. Depuis chaque sommet intérieur, le mobile saute sur l'un de ses deux voisins avec la probabilité $\frac12$ :
$$u_2=\frac12u_1+\frac12u_3=\frac12u_3, \qquad u_3=\frac12u_2+\frac12u_4, \qquad u_4=\frac12u_3+\frac12u_5=\frac12u_3+\frac12.$$

**Étape 2 — Résoudre.**
En remplaçant $u_2$ et $u_4$ dans l'équation centrale :
$$u_3=\frac12\left(\frac12u_3\right)+\frac12\left(\frac12u_3+\frac12\right)=\frac14u_3+\frac14u_3+\frac14=\frac12u_3+\frac14.$$
Ainsi $\frac12u_3=\frac14$, donc $u_3=\frac12$, puis $u_2=\frac12\times\frac12=\frac14$.

**Étape 3 — Vérifier.**
On obtient $u_4=\frac12\times\frac12+\frac12=\frac34$. Les valeurs $u_2=\frac14$, $u_3=\frac12$, $u_4=\frac34$ vérifient bien les trois équations et sont comprises entre $0$ et $1$ ; elles sont symétriques comme attendu.

> **Conclusion.** La probabilité d'être absorbé en $5$ partant de $2$ vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Écrire l'équation du premier pas.**
On note $u_2$ la probabilité d'être absorbé en $3$ partant de $2$, avec $u_1=0$ et $u_3=1$. Depuis $2$, le mobile va en $1$ avec la probabilité $p$, en $3$ avec la probabilité $2p$ et reste en $2$ avec la probabilité $1-3p$ :
$$u_2=p\times 0+2p\times 1+(1-3p)\,u_2.$$

**Étape 2 — Résoudre.**
$$u_2-(1-3p)u_2=2p, \qquad 3p\,u_2=2p.$$
Comme $p>0$, on peut diviser par $3p$ : $u_2=\frac23$. Le paramètre $p$ s'élimine.

**Étape 3 — Éliminer les autres propositions.**
A, $\frac12$, ne dépend pas de $p$ mais n'est pas la valeur trouvée. C, $p$, et D, $1-3p$, dépendent de $p$ : par exemple pour $p=0{,}1$, elles valent $0{,}1$ et $0{,}7$, différentes de $\frac23$. Seule B est correcte, et l'on vérifie directement que $u_2=\frac23$ satisfait l'équation pour tout $p\in]0;\frac13[$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac23$ ».`,
  ],
  "exp-graphes-markov-p7-s3": [
    r`**Étape 1 — Décrire le premier saut.**
À l'étape $1$, le mobile effectue un seul saut $\varepsilon_1$ qui vaut $+1$ avec la probabilité $\frac12$ et $-1$ avec la probabilité $\frac12$. Comme $X_0=0$, on a $X_1=\varepsilon_1$.

**Étape 2 — Éliminer les autres propositions.**
A est fausse : le saut n'est pas certain, il est aléatoire. C est fausse : la position $0$ est impossible en un seul saut puisque le mobile doit se déplacer de $+1$ ou de $-1$. D est fausse : le mobile ne peut pas rester en $0$, et la valeur $-1$ manque. Seule B décrit correctement la loi de $X_1$.

> **Conclusion.** La bonne réponse est la proposition B : « $X_1$ prend les valeurs $-1$ et $1$, chacune avec probabilité $\frac12$ ».`,
    r`**Étape 1 — Compter les sauts nécessaires.**
On a $X_2=\varepsilon_1+\varepsilon_2$. Pour que $X_2=2$, il faut que les deux sauts soient égaux à $+1$ : c'est le seul trajet possible, $0\to 1\to 2$.

**Étape 2 — Calculer la probabilité.**
Les sauts sont indépendants et chacun vaut $+1$ avec la probabilité $\frac12$, donc
$$\mathbb{P}(X_2=2)=\frac12\times\frac12=\frac14=0{,}25.$$

**Étape 3 — Vérifier avec la formule du binôme.**
Ici $n=2$ et $j=2$ ont la même parité, $(n+j)/2=2$ et $\binom{2}{2}2^{-2}=1\times\frac14=\frac14$. On retrouve le même résultat.

> **Conclusion.** On a $\mathbb{P}(X_2=2)=\boxed{0{,}25}$.`,
    r`**Étape 1 — Traduire la condition $X_3=1$.**
On a $X_3=\varepsilon_1+\varepsilon_2+\varepsilon_3$. Si $p$ sauts valent $+1$ et $m$ sauts valent $-1$, alors $p+m=3$ et $p-m=1$. On en déduit $p=2$ et $m=1$.

**Étape 2 — Compter les trajectoires favorables.**
Il faut donc exactement deux sauts $+1$ et un saut $-1$ : le saut $-1$ peut occuper n'importe laquelle des trois positions, soit $\binom{3}{2}=3$ trajectoires. Chacune a pour probabilité $2^{-3}=\frac18$.

**Étape 3 — Calculer.**
$$\mathbb{P}(X_3=1)=3\times\frac18=\frac38=0{,}375.$$

> **Conclusion.** On a $\mathbb{P}(X_3=1)=\boxed{0{,}375}$.`,
    r`**Étape 1 — Étudier la parité de $X_4$.**
On a $X_4=\varepsilon_1+\varepsilon_2+\varepsilon_3+\varepsilon_4$, somme de quatre nombres impairs (chacun vaut $+1$ ou $-1$). La somme d'un nombre pair de nombres impairs est paire : $X_4$ est toujours un entier pair.

**Étape 2 — Conclure pour la valeur $1$.**
La valeur $1$ est impaire, elle ne peut donc pas être atteinte à l'étape $4$. On retrouve ce fait avec la formule du binôme : $(n+j)/2=(4+1)/2=2{,}5$ n'est pas entier, donc $\mathbb{P}(X_4=1)=0$.

> **Conclusion.** La réponse est « non » : la position $X_4$ est toujours paire.`,
    r`**Étape 1 — Utiliser la condition de parité.**
Dans la formule du binôme, $\mathbb{P}(X_n=j)$ est non nulle seulement si $n$ et $j$ ont la même parité, car $(n+j)/2$ doit être le nombre entier de sauts $+1$. Ici $n=4$ est pair et $j=1$ est impair : les parités diffèrent.

**Étape 2 — Conclure.**
Il est impossible d'obtenir $X_4=1$ : en quatre sauts, la somme de quatre nombres impairs est paire. Donc $\mathbb{P}(X_4=1)=0$. Les autres propositions, strictement positives, ne peuvent pas convenir.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Déterminer le nombre de sauts $+1$.**
Pour $n=5$ et $j=1$, notons $p$ le nombre de sauts $+1$ et $m$ le nombre de sauts $-1$. Alors $p+m=5$ et $p-m=1$, d'où $p=3$ et $m=2$.

**Étape 2 — Compter les trajectoires.**
Le nombre de trajectoires comptant $3$ sauts $+1$ parmi $5$ est $\binom{5}{3}=10$. Chaque trajectoire a pour probabilité $2^{-5}=\frac{1}{32}$.

**Étape 3 — Calculer.**
$$\mathbb{P}(X_5=1)=\binom{5}{3}2^{-5}=\frac{10}{32}=\frac{5}{16}=0{,}3125.$$

> **Conclusion.** On a $\mathbb{P}(X_5=1)=\boxed{0{,}3125}$.`,
    r`**Étape 1 — Établir la formule.**
Soit $p$ le nombre de sauts $+1$ et $m$ le nombre de sauts $-1$ parmi $n$ sauts. On a $p+m=n$ et $p-m=j$, donc $p=\frac{n+j}{2}$ et $m=\frac{n-j}{2}$. Il faut donc choisir les $p$ étapes parmi $n$ qui portent le saut $+1$ : il y a $\binom{n}{(n+j)/2}$ trajectoires possibles.

**Étape 2 — Pondérer par les probabilités.**
Chaque trajectoire précise a pour probabilité $\left(\frac12\right)^n=2^{-n}$ puisque les sauts sont indépendants. Ainsi
$$\mathbb{P}(X_n=j)=\binom{n}{(n+j)/2}2^{-n}.$$

**Étape 3 — Éliminer les autres propositions.**
A choisit $j$ étapes au lieu de $\frac{n+j}{2}$. B utilise $2n$ étapes au lieu de $n$. D donne $2^n$, qui est supérieur à $1$ et ne peut pas être une probabilité. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\binom{n}{(n+j)/2}2^{-n}$ ».`,
    r`**Étape 1 — Déterminer le nombre de sauts $+1$.**
Pour atteindre $3$ en $5$ sauts, on cherche $p$ sauts $+1$ et $m$ sauts $-1$ tels que $p+m=5$ et $p-m=3$. On obtient $p=4$ et $m=1$.

**Étape 2 — Compter les trajectoires.**
Une trajectoire est déterminée par la position de l'unique saut $-1$ parmi les $5$ sauts : il y a $5$ choix. On peut aussi écrire $\binom{5}{4}=5$ ou $\binom{5}{1}=5$.

**Étape 3 — Vérifier.**
Les cinq trajectoires sont obtenues en plaçant le saut $-1$ en position $1$, $2$, $3$, $4$ ou $5$ ; toutes les autres étapes valent $+1$. Leur probabilité commune vaut $\frac{1}{32}$, et $\mathbb{P}(X_5=3)=\frac{5}{32}$.

> **Conclusion.** Il existe $\boxed{5}$ trajectoires menant de $0$ à $3$ en $5$ sauts.`,
    r`**Étape 1 — Justifier les deux premières affirmations.**
Chaque saut $\varepsilon_k$ vaut $+1$ ou $-1$, qui sont impairs. La somme de $n$ nombres impairs a la même parité que $n$, donc $X_n$ a la même parité que $n$ : la proposition A est vraie. Par conséquent, si $n$ et $j$ n'ont pas la même parité, l'égalité $X_n=j$ est impossible et $\mathbb{P}(X_n=j)=0$ : la proposition B est vraie.

**Étape 2 — Réfuter la loi uniforme.**
Pour $n=2$, les valeurs possibles sont $-2$, $0$ et $2$ avec les probabilités $\frac14$, $\frac12$ et $\frac14$, qui ne sont pas égales. La loi n'est donc pas uniforme : la proposition C est fausse.

**Étape 3 — Conclure pour la formule du binôme.**
La proposition D est vraie : c'est la formule $\mathbb{P}(X_n=j)=\binom{n}{(n+j)/2}2^{-n}$ établie par la formule du binôme. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X_n$ a la même parité que $n$. », la proposition B : « $\mathbb{P}(X_n=j)=0$ si $n$ et $j$ n'ont pas la même parité. » et la proposition D : « La loi de $X_n$ est donnée par la formule du binôme. ».`,
    r`**Étape 1 — Déterminer le nombre de sauts $+1$.**
Pour $n=10$ et $j=2$, on résout $p+m=10$ et $p-m=2$, ce qui donne $p=6$ et $m=4$. Il faut donc exactement $6$ sauts $+1$ parmi $10$.

**Étape 2 — Compter les trajectoires.**
Le nombre de trajectoires favorables est $\binom{10}{6}=\binom{10}{4}=210$. Chaque trajectoire a pour probabilité $2^{-10}=\frac{1}{1024}$.

**Étape 3 — Calculer et simplifier.**
$$\mathbb{P}(X_{10}=2)=\frac{210}{1024}=\frac{105}{512}=0{,}205078125.$$
On vérifie que le résultat est cohérent : il est compris entre $0$ et $1$.

> **Conclusion.** On a $\mathbb{P}(X_{10}=2)=\boxed{\frac{105}{512}}$.`,
    r`**Étape 1 — Déterminer le nombre de sauts $+1$.**
Pour $n=6$ et $j=2$, on a $p+m=6$ et $p-m=2$, donc $p=4$ et $m=2$. Il faut $4$ sauts $+1$ et $2$ sauts $-1$.

**Étape 2 — Compter les trajectoires.**
Le nombre de trajectoires est $\binom{6}{4}=\binom{6}{2}=15$. Chaque trajectoire a pour probabilité $2^{-6}=\frac{1}{64}$.

**Étape 3 — Calculer.**
$$\mathbb{P}(X_6=2)=\frac{15}{64}=0{,}234375.$$
La fraction $\frac{15}{64}$ est irréductible, et la valeur est bien comprise entre $0$ et $1$.

> **Conclusion.** On a $\mathbb{P}(X_6=2)=\boxed{\frac{15}{64}}$.`,
    r`**Étape 1 — Appliquer la formule du binôme.**
Pour $n=2m$ et $j=0$, le nombre de sauts $+1$ vaut $p=\frac{2m+0}{2}=m$, et le nombre de sauts $-1$ vaut également $m$. Le nombre de trajectoires revenant en $0$ est donc $\binom{2m}{m}$.

**Étape 2 — Pondérer par les probabilités.**
Chaque trajectoire de longueur $2m$ a pour probabilité $2^{-2m}$. Ainsi
$$\mathbb{P}(X_{2m}=0)=\binom{2m}{m}2^{-2m}.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise $2^{-m}$ au lieu de $2^{-2m}$ : c'est faux, il y a $2m$ sauts. B est absurde car $\binom{m}{2m}=0$ pour $m\ge 1$. C oublie le nombre de trajectoires $\binom{2m}{m}$ et ne donne que la probabilité d'une trajectoire. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\binom{2m}{m}2^{-2m}$ ».`,
    r`**Étape 1 — Exprimer $\mathbb{P}(X_n=n)$.**
Pour que $X_n=n$, il faut que tous les sauts soient égaux à $+1$ : c'est l'unique trajectoire $0\to 1\to 2\to\cdots\to n$. Chaque saut vaut $+1$ avec la probabilité $\frac12$, donc $\mathbb{P}(X_n=n)=\left(\frac12\right)^n=2^{-n}$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\mathbb{P}(X_n=n)<0{,}01$, c'est-à-dire $\frac{1}{2^n}<0{,}01$, soit encore $2^n>100$. On compare les puissances de $2$ : $2^6=64<100$ et $2^7=128>100$.

**Étape 3 — Vérifier.**
Pour $n=6$, $\mathbb{P}(X_6=6)=\frac{1}{64}=0{,}015625>0{,}01$. Pour $n=7$, $\mathbb{P}(X_7=7)=\frac{1}{128}=0{,}0078125<0{,}01$. Le plus petit entier convenable est donc $7$.

> **Conclusion.** Le plus petit entier $n$ cherché est $\boxed{7}$.`,
    r`**Étape 1 — Identifier les trajectoires favorables.**
Pour que $X_n=n$, le mobile doit gagner $+1$ à chacune des $n$ étapes : il n'existe qu'une seule trajectoire, celle qui va de $0$ à $n$ en $n$ sauts vers la droite.

**Étape 2 — Calculer la probabilité.**
Les sauts sont indépendants et chacun vaut $+1$ avec la probabilité $\frac12$. La probabilité de cette unique trajectoire est le produit de $n$ facteurs égaux à $\frac12$ :
$$\mathbb{P}(X_n=n)=\left(\frac12\right)^n.$$

**Étape 3 — Vérifier.**
Pour $n=1$, on obtient $\frac12$, ce qui est bien $\mathbb{P}(X_1=1)$. Pour $n=2$, on obtient $\frac14$, ce qui est $\mathbb{P}(X_2=2)$. La formule du binôme redonne $\binom{n}{n}2^{-n}=2^{-n}$.

> **Conclusion.** On a $\mathbb{P}(X_n=n)=\boxed{(1/2)^n}$.`,
    r`**Étape 1 — Observer l'étalement de la distribution.**
À l'étape $n$, $X_n$ ne prend que les valeurs $-n,-n+2,\dots,n$, de même parité que $n$. Le nombre de valeurs possibles augmente avec $n$ : la masse de probabilité se répartit sur un intervalle de plus en plus large, et la probabilité de chaque valeur fixée tend vers $0$. L'état ne se stabilise donc pas : la proposition A est vraie.

**Étape 2 — Justifier l'ordre de grandeur.**
La marche « diffuse » : les sauts s'additionnent de façon aléatoire, avec des compensations entre $+1$ et $-1$, de sorte que l'écart typique à l'origine est de l'ordre de $\sqrt{n}$ et non de $n$. La proposition B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : $\mathbb{P}(X_n=0)=0$ pour $n$ impair et $\mathbb{P}(X_{2m}=0)=\binom{2m}{m}2^{-2m}$, qui tend vers $0$ quand $m$ augmente, et non vers $1$. D est fausse : sur le graphe infini $\mathbb{Z}$, la distribution s'étale sans jamais se stabiliser. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'état $X_n$ ne se stabilise pas. » et la proposition B : « L'écart typique $\lvert X_n\rvert$ est de l'ordre de $\sqrt{n}$. ».`,
    r`**Étape 1 — Déterminer le nombre de sauts $+1$.**
Pour $n=8$ et $j=0$, on a $p+m=8$ et $p-m=0$, donc $p=m=4$. Il faut exactement $4$ sauts $+1$ et $4$ sauts $-1$.

**Étape 2 — Compter les trajectoires.**
Le nombre de trajectoires est $\binom{8}{4}=70$. Chaque trajectoire a pour probabilité $2^{-8}=\frac{1}{256}$.

**Étape 3 — Calculer et simplifier.**
$$\mathbb{P}(X_8=0)=\frac{70}{256}=\frac{35}{128}=0{,}2734375.$$
On vérifie que $\frac{35}{128}$ est irréductible, car $35$ est impair.

> **Conclusion.** On a $\mathbb{P}(X_8=0)=\boxed{\frac{35}{128}}$.`,
    r`**Étape 1 — Exprimer $\mathbb{P}(X_{2m}=0)$.**
Par la formule du binôme, $\mathbb{P}(X_{2m}=0)=\binom{2m}{m}2^{-2m}$. Calculons les premières valeurs : pour $m=1$, $\frac{2}{4}=\frac12$ ; pour $m=2$, $\frac{6}{16}=\frac38=0{,}375$ ; pour $m=3$, $\frac{20}{64}=\frac{5}{16}=0{,}3125$.

**Étape 2 — Interpréter avec la diffusion.**
La marche s'étale sur environ $\sqrt{m}$ valeurs typiques autour de $0$ ; la probabilité de revenir exactement en $0$ diminue donc comme l'inverse de l'ordre de grandeur de l'écart, c'est-à-dire vers $0$, et non vers une constante positive.

**Étape 3 — Éliminer les autres propositions.**
B et D sont fausses puisque la suite ne tend ni vers $1$, ni vers $\frac12$. C est fausse : la suite n'est pas constante, comme le montrent les valeurs $0{,}5$ puis $0{,}375$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « elle tend vers $0$ ».`,
    r`**Étape 1 — Étudier la proposition A.**
L'exemple étudié dans cette sous-partie est justement un contre-exemple : sur $\mathbb{Z}$, la loi de $X_n$ s'étale (écart typique de l'ordre de $\sqrt{n}$) et ne converge vers aucune distribution. Une chaîne de Markov n'a donc pas toujours de distribution limite : A est fausse.

**Étape 2 — Vérifier B et C.**
B est vraie : le cours retient que tout dépend de la structure du graphe, en particulier de la connexité, de la périodicité et de la présence de hasard. C est vraie : sur $\mathbb{Z}$, l'état ne se stabilise pas, la marche diffuse avec un écart typique d'ordre $\sqrt{n}$.

**Étape 3 — Réfuter D.**
D est fausse : dans un graphe probabiliste, un arc de probabilité nulle ne figure pas sur le graphe ; la matrice de transition se lit directement sur les flèches dessinées. Seules B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « L'existence d'une distribution limite dépend de la structure du graphe (connexité, périodicité, hasard). » et la proposition C : « Sur $\mathbb{Z}$, la marche diffuse et l'état ne se stabilise pas. ».`,
    r`**Étape 1 — Caractériser les trajectoires de retour.**
Pour revenir en $0$ après $10$ sauts, le mobile doit faire autant de sauts $+1$ que de sauts $-1$ : $p=m$ avec $p+m=10$, donc $p=5$ et $m=5$. Chaque trajectoire est déterminée par le choix des $5$ étapes portant le saut $+1$ parmi les $10$.

**Étape 2 — Compter.**
Le nombre de trajectoires est
$$\binom{10}{5}=\frac{10\times 9\times 8\times 7\times 6}{5\times 4\times 3\times 2\times 1}=252.$$

**Étape 3 — Vérifier.**
On peut aussi écrire $\binom{10}{5}=\binom{9}{4}+\binom{9}{5}=126+126=252$. La probabilité correspondante vaut $\frac{252}{1024}=\frac{63}{256}$, ce qui est cohérent avec $\mathbb{P}(X_{10}=0)$.

> **Conclusion.** Il existe $\boxed{252}$ trajectoires de retour en $0$ à l'étape $10$.`,
    r`**Étape 1 — Décrire le support de $P_n$.**
À l'étape $n$, la position $X_n$ appartient à l'ensemble fini $\{-n,-n+2,\dots,n\}$ : le support grandit donc avec $n$. De plus, les probabilités suivent la loi binomiale $\mathbb{P}(X_n=j)=\binom{n}{(n+j)/2}2^{-n}$, qui n'est pas uniforme : par exemple pour $n=2$, on obtient $\frac14$, $\frac12$, $\frac14$.

**Étape 2 — Montrer l'absence de convergence.**
Pour chaque entier $j$ fixé, $\mathbb{P}(X_n=j)$ tend vers $0$ quand $n$ grandit (la masse se disperse, écart typique d'ordre $\sqrt{n}$). Si la suite $(P_n)$ convergeait vers une distribution $P$, on aurait par exemple $P(\{0\})=0$ pour tout $j$, ce qui est impossible puisque la somme des probabilités vaudrait $0$ et non $1$.

**Étape 3 — Éliminer les autres propositions.**
B est absurde (il n'existe pas de loi uniforme sur $\mathbb{Z}$). C est fausse car la loi n'est pas uniforme. D est fausse car $\mathbb{P}(X_n=0)$ tend vers $0$ et vaut même $0$ pour $n$ impair. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $P_n$ est à support dans $\{-n,\dots,n\}$ et ne converge vers aucune distribution quand $n\to+\infty$. ».`,
  ],
  "exp-graphes-markov-p8-s0": [
    r`**Étape 1 — Relire la définition.**
Un état probabiliste $P=\begin{pmatrix}p_1&\cdots&p_r\end{pmatrix}$ est stable pour la matrice de transition $A$ si $PA=P$, avec $p_i\ge 0$ pour tout $i$ et $\sum_{i=1}^r p_i=1$. Autrement dit, si la distribution initiale est $P$, elle reste égale à $P$ à toutes les étapes.

**Étape 2 — Éliminer les autres propositions.**
A est fausse : comme $P$ est une ligne, c'est $PA$ qui a un sens, pas $AP$. B est fausse : elle omet la normalisation et la positivité, qui font partie de la définition d'un état probabiliste stable. D est fausse : $P^{\mathsf{T}}A=P^{\mathsf{T}}$ est une autre équation, qui n'est pas équivalente à $PA=P$ en général. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $PA=P$ avec $p_i\ge 0$ et $\sum p_i=1$ ».`,
    r`**Étape 1 — Écrire le produit matriciel.**
On a $PA=\begin{pmatrix}0{,}8&0{,}2\end{pmatrix}\begin{pmatrix}0{,}9&0{,}1\\ 0{,}4&0{,}6\end{pmatrix}$. La première coordonnée vaut
$$0{,}8\times 0{,}9+0{,}2\times 0{,}4=0{,}72+0{,}08=0{,}8.$$

**Étape 2 — Vérifier la stabilité.**
La seconde coordonnée vaut $0{,}8\times 0{,}1+0{,}2\times 0{,}6=0{,}08+0{,}12=0{,}2$. Ainsi $PA=\begin{pmatrix}0{,}8&0{,}2\end{pmatrix}=P$ : le vecteur $P$ est bien un état stable de $A$, et sa somme vaut $1$.

> **Conclusion.** La première coordonnée de $PA$ vaut $\boxed{0{,}8}$, égale à celle de $P$ : $P$ est stable.`,
    r`**Étape 1 — Traduire la stabilité.**
Si $P$ est stable, alors $PA=P$. En transposant cette égalité, on obtient $A^{\mathsf{T}}P^{\mathsf{T}}=P^{\mathsf{T}}$, c'est-à-dire $(A^{\mathsf{T}}-I_r)P^{\mathsf{T}}=0$.

**Étape 2 — Reconnaître une équation de vecteur propre.**
Cette écriture signifie que $A^{\mathsf{T}}P^{\mathsf{T}}=1\times P^{\mathsf{T}}$. Comme $P$ est un état probabiliste, $P^{\mathsf{T}}$ est non nul (la somme de ses coordonnées vaut $1$). C'est donc un vecteur propre de $A^{\mathsf{T}}$ associé à la valeur propre $1$.

> **Conclusion.** La réponse est « 1 » : $P^{\mathsf{T}}$ est un vecteur propre de $A^{\mathsf{T}}$ pour la valeur propre $1$.`,
    r`**Étape 1 — Utiliser la définition.**
Comme $P$ est stable, on a $PA=P$. Si la distribution initiale est $P_0=P$, alors la relation $P_{n+1}=P_nA$ donne $P_1=P_0A=PA=P$.

**Étape 2 — Raisonner par récurrence.**
Si $P_n=P$, alors $P_{n+1}=P_nA=PA=P$. Par récurrence, $P_n=P$ pour tout entier $n\ge 0$ : la distribution reste constamment égale à $P$, elle ne se contente pas de converger vers $P$.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car la somme des coordonnées d'une distribution vaut $1$, pas $0$. C est fausse car $A^n$ n'est pas une distribution en général. D est fausse car l'égalité est exacte dès le départ, sans attendre une limite. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $P_n=P$ ».`,
    r`**Étape 1 — Calculer la première coordonnée.**
On a $P=\begin{pmatrix}0{,}5&0{,}5\end{pmatrix}$ et $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}25&0{,}75\end{pmatrix}$. La première coordonnée de $PA$ vaut
$$0{,}5\times 0{,}75+0{,}5\times 0{,}25=0{,}375+0{,}125=0{,}5.$$

**Étape 2 — Vérifier la stabilité.**
La seconde coordonnée vaut $0{,}5\times 0{,}25+0{,}5\times 0{,}75=0{,}125+0{,}375=0{,}5$. Donc $PA=\begin{pmatrix}0{,}5&0{,}5\end{pmatrix}=P$, et $P$ est bien stable.

> **Conclusion.** La première coordonnée de $PA$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Chercher un candidat.**
On teste les quatre vecteurs, ou on résout directement. Posons $P=\begin{pmatrix}p&1-p\end{pmatrix}$. Alors
$$PA=\begin{pmatrix}0{,}6p+0{,}2(1-p)&0{,}4p+0{,}8(1-p)\end{pmatrix}=\begin{pmatrix}0{,}2+0{,}4p&0{,}8-0{,}4p\end{pmatrix}.$$
La condition $PA=P$ donne $0{,}2+0{,}4p=p$, soit $0{,}6p=0{,}2$ et $p=\frac13$.

**Étape 2 — Vérifier le candidat retenu.**
Pour $P=\begin{pmatrix}\frac13&\frac23\end{pmatrix}$ : la première coordonnée de $PA$ vaut $\frac13\times 0{,}6+\frac23\times 0{,}2=\frac{1}{5}+\frac{2}{15}=\frac{1}{3}$ ; la seconde vaut $\frac13\times 0{,}4+\frac23\times 0{,}8=\frac{2}{15}+\frac{8}{15}=\frac{2}{3}$. Ainsi $PA=P$.

**Étape 3 — Éliminer les autres propositions.**
A, B et C ne coïncident pas avec $\begin{pmatrix}\frac13&\frac23\end{pmatrix}$ et ne vérifient pas $PA=P$. La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix}\frac13&\frac23\end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire $PA$ en fonction de $p$.**
Pour $P=\begin{pmatrix}p&1-p\end{pmatrix}$ et $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$ :
$$PA=\begin{pmatrix}0{,}7p+0{,}1(1-p)&0{,}3p+0{,}9(1-p)\end{pmatrix}=\begin{pmatrix}0{,}1+0{,}6p&0{,}9-0{,}6p\end{pmatrix}.$$

**Étape 2 — Résoudre $PA=P$.**
La première coordonnée donne $0{,}1+0{,}6p=p$, donc $0{,}1=0{,}4p$ et $p=\frac{0{,}1}{0{,}4}=\frac14=0{,}25$.

**Étape 3 — Vérifier.**
La seconde coordonnée vaut alors $0{,}9-0{,}6\times 0{,}25=0{,}9-0{,}15=0{,}75=1-p$. Donc $P=\begin{pmatrix}0{,}25&0{,}75\end{pmatrix}$ vérifie bien $PA=P$, avec des coefficients dans $[0,1]$ de somme $1$.

> **Conclusion.** On a $p=\boxed{0{,}25}$.`,
    r`**Étape 1 — Traduire $PA=P$ par transposition.**
On a $PA=P$ si et seulement si $(PA)^{\mathsf{T}}=P^{\mathsf{T}}$, c'est-à-dire $A^{\mathsf{T}}P^{\mathsf{T}}=P^{\mathsf{T}}$, ou encore $(A^{\mathsf{T}}-I_r)P^{\mathsf{T}}=0$. Il faut y ajouter $p_i\ge 0$ et $\sum p_i=1$ pour que $P$ soit un état probabiliste.

**Étape 2 — Éliminer les autres propositions.**
A utilise $(A-I_r)P^{\mathsf{T}}=0$, qui est l'équation $A^{\mathsf{T}}$ remplacée par $A$ : c'est faux en général. C comporte un signe $+$ au lieu de $-$ : l'équation serait $A^{\mathsf{T}}P^{\mathsf{T}}=-P^{\mathsf{T}}$, soit une valeur propre $-1$, pas $1$. D écrit $AP^{\mathsf{T}}=0$ : c'est l'équation d'un vecteur propre pour la valeur propre $0$, sans rapport avec $PA=P$. Seule B traduit exactement la définition.

> **Conclusion.** La bonne réponse est la proposition B : « $(A^{\mathsf{T}}-I_r)P^{\mathsf{T}}=0$ avec $p_i\ge 0$ et $\sum p_i=1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition d'un état stable est précisément $PA=P$ : la proposition A est vraie. En multipliant cette égalité à droite par $A$, on obtient $PA^2=(PA)A=PA=P$ : la proposition B est vraie. Plus généralement, $PA^n=P$ pour tout $n\ge 1$.

**Étape 2 — Réfuter C.**
C est fausse : $PA=P$ signifie que $P$ est un vecteur propre à gauche de $A$ pour la valeur propre $1$, et non à droite. Un vecteur propre à droite vérifierait $AP^{\mathsf{T}}=P^{\mathsf{T}}$, ce qui est une autre relation.

**Étape 3 — Vérifier D.**
D est vraie : par définition d'un état probabiliste, $p_i\ge 0$ pour tout $i$ et $\sum p_i=1$. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $PA=P$ », la proposition B : « $PA^2=P$ » et la proposition D : « les coefficients de $P$ sont positifs ou nuls et leur somme vaut $1$ ».`,
    r`**Étape 1 — Calculer la première coordonnée de $PA$.**
Les deux lignes de $A$ sont identiques et égales à $\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}$. Pour toute distribution $P=\begin{pmatrix}p&1-p\end{pmatrix}$,
$$PA=(p+1-p)\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}=\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}.$$

**Étape 2 — Conclure pour $P$ donné.**
Ici $P=\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}$, donc $PA=\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}=P$. La première coordonnée de $PA$ vaut $0{,}2$. On remarque que $P$ est stable parce qu'il est égal à la ligne commune de $A$.

> **Conclusion.** La première coordonnée de $PA$ vaut $\boxed{0{,}2}$.`,
    r`**Étape 1 — Vérifier les conditions de probabilité.**
Soit $R=\lambda P+(1-\lambda)Q$ avec $0\le\lambda\le 1$. Comme $P$ et $Q$ ont des coefficients positifs ou nuls, $R$ aussi. Et la somme des coordonnées de $R$ vaut $\lambda\times 1+(1-\lambda)\times 1=1$. Donc $R$ est un état probabiliste.

**Étape 2 — Calculer $RA$.**
Par linéarité du produit matriciel :
$$RA=\lambda(PA)+(1-\lambda)(QA)=\lambda P+(1-\lambda)Q=R,$$
car $PA=P$ et $QA=Q$. Ainsi $R$ est stable pour toute valeur de $\lambda\in[0,1]$.

**Étape 3 — Éliminer les autres propositions.**
A, B et D sont donc fausses : la combinaison est stable pour tout $\lambda$ et sans supposer $P=Q$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « toujours un état stable ».`,
    r`**Étape 1 — Calculer la première coordonnée de $PA$.**
La première colonne de $A$ est $\begin{pmatrix}0\\ \frac12\\ \frac12\end{pmatrix}$. Donc la première coordonnée de $PA$ vaut
$$\frac13\times 0+\frac13\times\frac12+\frac13\times\frac12=\frac16+\frac16=\frac13.$$

**Étape 2 — Conclure pour les autres coordonnées.**
Les trois colonnes de $A$ contiennent un $0$ et deux $\frac12$ : le même calcul donne $\frac13$ pour les deuxième et troisième coordonnées. Ainsi $PA=\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}=P$. La loi uniforme sur les trois sommets du triangle est stable.

> **Conclusion.** La première coordonnée de $PA$ vaut $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Exiger la normalisation.**
Un état stable est d'abord un état probabiliste : ses coordonnées vérifient $p_1+p_2+p_3=1$ et $p_1,p_2,p_3\ge 0$. Les propositions A et B sont donc des conditions nécessaires.

**Étape 2 — Exiger l'invariance.**
La définition impose également $PA=P$ : la proposition C est nécessaire.

**Étape 3 — Réfuter D.**
L'égalité $p_1=p_2=p_3$ n'est pas nécessaire : elle caractérise seulement la loi uniforme, alors qu'un état stable peut être non uniforme. Par exemple, pour la matrice de l'exercice sur le triangle, l'état stable est uniforme, mais pour $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$ l'état stable est $\begin{pmatrix}0{,}25&0{,}75\end{pmatrix}$, dont les coordonnées sont différentes. Seules A, B et C sont nécessaires.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p_1+p_2+p_3=1$ », la proposition B : « $p_1\ge 0$, $p_2\ge 0$ et $p_3\ge 0$ » et la proposition C : « $PA=P$ ».`,
    r`**Étape 1 — Calculer la troisième coordonnée de $PA$.**
La troisième colonne de $A$ est $\begin{pmatrix}0{,}15\\ 0{,}15\\ 0{,}65\end{pmatrix}$. Donc la troisième coordonnée de $PA$ vaut
$$0{,}2\times 0{,}15+0{,}5\times 0{,}15+0{,}3\times 0{,}65=0{,}03+0{,}075+0{,}195=0{,}3.$$

**Étape 2 — Vérifier que $P$ est stable.**
Calculons les autres coordonnées : la première vaut $0{,}2\times 0{,}6+0{,}5\times 0{,}1+0{,}3\times 0{,}1=0{,}12+0{,}05+0{,}03=0{,}2$, et la deuxième vaut $0{,}2\times 0{,}25+0{,}5\times 0{,}75+0{,}3\times 0{,}25=0{,}05+0{,}375+0{,}075=0{,}5$. Ainsi $PA=\begin{pmatrix}0{,}2&0{,}5&0{,}3\end{pmatrix}=P$.

> **Conclusion.** La troisième coordonnée de $PA$ vaut $\boxed{0{,}3}$, ce qui confirme que $P$ est stable.`,
    r`**Étape 1 — Traduire la stabilité.**
$P$ est stable si et seulement si $PA=P$ et $\sum p_i=1$, $p_i\ge 0$. En transposant $PA=P$, on obtient $A^{\mathsf{T}}P^{\mathsf{T}}=P^{\mathsf{T}}$, soit $(A^{\mathsf{T}}-I_r)P^{\mathsf{T}}=0$.

**Étape 2 — Identifier la valeur propre.**
Cette dernière égalité s'écrit $A^{\mathsf{T}}P^{\mathsf{T}}=1\cdot P^{\mathsf{T}}$. Comme $P$ est un état probabiliste de somme $1$, le vecteur $P^{\mathsf{T}}$ est non nul : c'est donc un vecteur propre de $A^{\mathsf{T}}$ pour la valeur propre $1$.

**Étape 3 — Éliminer les autres propositions.**
$0$, $-1$ ou $r$ ne correspondent pas à l'équation obtenue : seule la valeur propre $1$ convient. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire l'action de $A$ sur $P$.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ un état probabiliste. La matrice $A$ échange les états $1$ et $2$ et laisse $3$ fixe. Ainsi
$$PA=\begin{pmatrix}p_2&p_1&p_3\end{pmatrix}.$$
La condition $PA=P$ équivaut donc à $p_1=p_2$ et $p_3=p_3$ (toujours vraie).

**Étape 2 — Décrire tous les états stables.**
Avec $p_1=p_2=a$ et $2a+p_3=1$, on obtient $P=\begin{pmatrix}a&a&1-2a\end{pmatrix}$ avec $0\le a\le\frac12$. Il y a donc une infinité d'états stables : par exemple $\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$, $\begin{pmatrix}\frac14&\frac14&\frac12\end{pmatrix}$, etc.

**Étape 3 — Éliminer les autres propositions.**
Il n'y a pas $0$, $1$ ni $2$ états stables, mais une infinité. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « une infinité ».`,
    r`**Étape 1 — Lire la troisième colonne de $A$.**
La matrice $A$ a pour troisième colonne $\begin{pmatrix}0{,}2\\ 0{,}2\\ 0{,}6\end{pmatrix}$. La troisième coordonnée de $PA$ vaut donc
$$0{,}2\times 0{,}2+0{,}5\times 0{,}2+0{,}3\times 0{,}6=0{,}04+0{,}10+0{,}18=0{,}32.$$

**Étape 2 — Interpréter.**
Cette valeur $0{,}32$ diffère de la troisième coordonnée $0{,}3$ de $P$ : le vecteur $P$ n'est pas stable pour cette matrice $A$. On peut le confirmer avec la deuxième coordonnée : $0{,}2\times 0{,}2+0{,}5\times 0{,}7+0{,}3\times 0{,}3=0{,}04+0{,}35+0{,}09=0{,}48\ne 0{,}5$.

> **Conclusion.** La troisième coordonnée de $PA$ vaut $\boxed{0{,}32}$.`,
    r`**Étape 1 — Vérifier A.**
Comme $PA=P$, on a $PA^2=(PA)A=PA=P$, puis par récurrence $PA^n=P$ pour tout $n\ge 1$. La proposition A est vraie.

**Étape 2 — Vérifier B et D.**
B : en transposant $PA=P$, on obtient $A^{\mathsf{T}}P^{\mathsf{T}}=P^{\mathsf{T}}$, donc $P^{\mathsf{T}}$ est vecteur propre de $A^{\mathsf{T}}$ pour la valeur propre $1$ : B est vraie. D : si $PA=P$ et $QA=Q$, alors pour $R=\frac12(P+Q)$, on a $RA=\frac12(PA+QA)=\frac12(P+Q)=R$, et $R$ est un état probabiliste (somme $1$, coefficients positifs) : D est vraie.

**Étape 3 — Réfuter C.**
C est fausse : un état stable n'est pas nécessairement uniforme. Par exemple, pour $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$, l'état stable est $\begin{pmatrix}0{,}25&0{,}75\end{pmatrix}$, non uniforme. Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $PA^n=P$ pour tout entier $n\ge 1$ », la proposition B : « $P^{\mathsf{T}}$ est vecteur propre de $A^{\mathsf{T}}$ pour la valeur propre $1$ » et la proposition D : « si $Q$ est un autre état stable de $A$, alors $\frac12(P+Q)$ est encore un état stable ».`,
    r`**Étape 1 — Calculer $PA$.**
La matrice $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}5&0{,}5&0\\ 0&0&1\end{pmatrix}$ vérifie, pour tout $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$,
$$PA=\begin{pmatrix}\frac{p_1+p_2}{2}&\frac{p_1+p_2}{2}&p_3\end{pmatrix}.$$

**Étape 2 — Appliquer à $P=\begin{pmatrix}0{,}2&0{,}2&0{,}6\end{pmatrix}$.**
On obtient $\frac{p_1+p_2}{2}=\frac{0{,}2+0{,}2}{2}=0{,}2$ et $p_3=0{,}6$, donc
$$PA=\begin{pmatrix}0{,}2&0{,}2&0{,}6\end{pmatrix}=P.$$
De plus les coefficients de $P$ sont positifs ou nuls et $0{,}2+0{,}2+0{,}6=1$ : $P$ est un état probabiliste.

**Étape 3 — Conclure.**
$PA=P$ et $P$ est bien un état probabiliste : $P$ est un état stable de $A$.

> **Conclusion.** La réponse est « oui » : $P$ vérifie $PA=P$ et c'est un état probabiliste.`,
    r`**Étape 1 — Déterminer tous les états stables de $A$.**
Pour $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$, on a $PA=\begin{pmatrix}\frac{p_1+p_2}{2}&\frac{p_1+p_2}{2}&p_3\end{pmatrix}$. Donc $PA=P$ équivaut à $p_1=p_2$, et la normalisation donne $2p_1+p_3=1$. Les états stables sont les vecteurs $\begin{pmatrix}a&a&1-2a\end{pmatrix}$ avec $0\le a\le\frac12$.

**Étape 2 — Tester chaque proposition.**
A : $\begin{pmatrix}0{,}1&0{,}1&0{,}8\end{pmatrix}$ a ses deux premières coordonnées égales et somme $1$ : stable. B : $\begin{pmatrix}0{,}2&0{,}2&0{,}6\end{pmatrix}$ : stable. C : $\begin{pmatrix}0{,}3&0{,}3&0{,}4\end{pmatrix}$ : stable. D : $\begin{pmatrix}0{,}2&0{,}4&0{,}4\end{pmatrix}$ a $p_1\ne p_2$ ; en calculant, $PA=\begin{pmatrix}0{,}3&0{,}3&0{,}4\end{pmatrix}\ne P$ : non stable.

**Étape 3 — Conclure.**
Le seul vecteur qui n'est pas un état stable est celui de la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix}0{,}2&0{,}4&0{,}4\end{pmatrix}$ ».`,
  ],
  "exp-graphes-markov-p8-s1": [
    r`**Étape 1 — Écrire le système.**
Posons $P=\begin{pmatrix}p_1&p_2\end{pmatrix}$ avec $p_1+p_2=1$, soit $p_2=1-p_1$. Le produit $PA$ a pour première coordonnée $0{,}6p_1+0{,}1p_2$. La condition $PA=P$ donne donc
$$0{,}6p_1+0{,}1(1-p_1)=p_1.$$

**Étape 2 — Résoudre.**
L'équation devient $0{,}6p_1+0{,}1-0{,}1p_1=p_1$, soit $0{,}1+0{,}5p_1=p_1$, donc $0{,}5p_1=0{,}1$ et $p_1=0{,}2$. Alors $p_2=0{,}8$.

**Étape 3 — Vérifier.**
$PA=\begin{pmatrix}0{,}2\times 0{,}6+0{,}8\times 0{,}1&0{,}2\times 0{,}4+0{,}8\times 0{,}9\end{pmatrix}=\begin{pmatrix}0{,}12+0{,}08&0{,}08+0{,}72\end{pmatrix}=\begin{pmatrix}0{,}2&0{,}8\end{pmatrix}=P$. Les coefficients sont dans $[0,1]$ et de somme $1$.

> **Conclusion.** La première coordonnée de l'état stable vaut $p_1=\boxed{0{,}2}$.`,
    r`**Étape 1 — Compter les équations.**
La condition $PA=P$ donne $r$ équations scalaires, une pour chaque coordonnée : $(PA)_j=p_j$ pour $j=1,\dots,r$. Mais elles ne sont pas toutes indépendantes.

**Étape 2 — Montrer la dépendance.**
Comme chaque ligne de $A$ somme à $1$, la somme des coordonnées de $PA$ vaut
$$\sum_j (PA)_j=\sum_i p_i\left(\sum_j a_{ij}\right)=\sum_i p_i.$$
Ainsi, si $r-1$ des équations $(PA)_j=p_j$ sont vérifiées, la dernière l'est automatiquement en retranchant les $r-1$ égalités à l'égalité des sommes. Il y a donc au plus $r-1$ équations indépendantes, et on leur ajoute la normalisation $\sum p_i=1$.

**Étape 3 — Éliminer les autres propositions.**
$r+1$ et $r$ sont trop grands ; $1$ est insuffisant en général. Seule la valeur $r-1$ est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $r-1$ ».`,
    r`**Étape 1 — Écrire l'équation de la première coordonnée.**
Posons $P=\begin{pmatrix}p&1-p\end{pmatrix}$ avec $p=p_1$. La première colonne de $A$ est $\begin{pmatrix}0{,}9\\ 0{,}4\end{pmatrix}$, donc la première coordonnée de $PA$ vaut $0{,}9p+0{,}4(1-p)$. La stabilité impose
$$0{,}9p+0{,}4(1-p)=p.$$

**Étape 2 — Résoudre.**
$0{,}9p+0{,}4-0{,}4p=p$, soit $0{,}4+0{,}5p=p$, donc $0{,}5p=0{,}4$ et $p=0{,}8$. Alors $p_2=0{,}2$.

**Étape 3 — Vérifier.**
$PA=\begin{pmatrix}0{,}8\times 0{,}9+0{,}2\times 0{,}4&0{,}8\times 0{,}1+0{,}2\times 0{,}6\end{pmatrix}=\begin{pmatrix}0{,}72+0{,}08&0{,}08+0{,}12\end{pmatrix}=\begin{pmatrix}0{,}8&0{,}2\end{pmatrix}=P$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{0{,}8}$.`,
    r`**Étape 1 — Rappeler le rôle de chaque condition.**
La condition $PA=P$ est une équation homogène : si $P$ est solution, alors $\lambda P$ l'est aussi pour tout réel $\lambda$. Elle ne fixe donc pas l'échelle du vecteur. Pour obtenir un état probabiliste, on ajoute la condition $\sum p_i=1$, appelée condition de normalisation.

**Étape 2 — Expliquer l'usage.**
Avec $P$ de somme $1$, on résout $r-1$ équations de $PA=P$ plus la normalisation. On obtient alors un vecteur dont les coordonnées sont bien des probabilités, que l'on vérifie ensuite dans $[0,1]$.

> **Conclusion.** La réponse est « normalisation » : on impose $\sum p_i=1$ pour que $P$ soit un état probabiliste.`,
    r`**Étape 1 — Remarquer une solution évidente.**
La troisième ligne de $A$ est $\begin{pmatrix}0&0&1\end{pmatrix}$. Ainsi, pour $P=\begin{pmatrix}0&0&1\end{pmatrix}$, on a $PA=\begin{pmatrix}0&0&1\end{pmatrix}=P$ : cet état est stable, de première coordonnée $0$.

**Étape 2 — Montrer l'unicité.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ un état stable. Les deux premières coordonnées de $PA=P$ donnent
$$p_1=0{,}5p_1+0{,}2p_2 \quad\text{et}\quad p_2=0{,}5p_1+0{,}6p_2.$$
La première donne $0{,}5p_1=0{,}2p_2$, la seconde $0{,}4p_2=0{,}5p_1$. En comparant, $0{,}2p_2=0{,}4p_2$, donc $p_2=0$, puis $p_1=0$ et enfin $p_3=1$ par normalisation.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{0}$.`,
    r`**Étape 1 — Écrire l'équation.**
Posons $P=\begin{pmatrix}p&1-p\end{pmatrix}$. La première colonne de $A$ est $\begin{pmatrix}0{,}7\\ 0{,}45\end{pmatrix}$, donc la première coordonnée de $PA$ vaut $0{,}7p+0{,}45(1-p)$. La stabilité donne
$$0{,}7p+0{,}45(1-p)=p.$$

**Étape 2 — Résoudre.**
On développe : $0{,}7p+0{,}45-0{,}45p=p$, soit $0{,}45+0{,}25p=p$. Donc $0{,}75p=0{,}45$ et $p=\frac{0{,}45}{0{,}75}=\frac{45}{75}=0{,}6$.

**Étape 3 — Vérifier.**
Alors $p_2=0{,}4$ et $PA=\begin{pmatrix}0{,}6\times 0{,}7+0{,}4\times 0{,}45&0{,}6\times 0{,}3+0{,}4\times 0{,}55\end{pmatrix}=\begin{pmatrix}0{,}42+0{,}18&0{,}18+0{,}22\end{pmatrix}=\begin{pmatrix}0{,}6&0{,}4\end{pmatrix}=P$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{0{,}6}$.`,
    r`**Étape 1 — Calculer la première coordonnée de $PA$.**
Pour $P=\begin{pmatrix}p&1-p\end{pmatrix}$ et $A=\begin{pmatrix}0{,}75&0{,}25\\ 0{,}4&0{,}6\end{pmatrix}$, la première coordonnée de $PA$ est
$$p\times 0{,}75+(1-p)\times 0{,}4=0{,}75p+0{,}4(1-p).$$
La condition $PA=P$ s'écrit donc $0{,}75p+0{,}4(1-p)=p$.

**Étape 2 — Éliminer les autres propositions.**
A utilise $0{,}25$, coefficient de la ligne $1$ colonne $2$, au lieu de $0{,}4$ (ligne $2$ colonne $1$). B et D mélangent les coefficients des deux lignes ou des deux colonnes et ne correspondent pas à la première coordonnée de $PA$. Seule la proposition C est exacte.

**Étape 3 — Vérifier la cohérence.**
Cette équation donne $0{,}4+0{,}35p=p$, soit $0{,}65p=0{,}4$ et $p=\frac{8}{13}$, valeur bien comprise entre $0$ et $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}75p+0{,}4(1-p)=p$ ».`,
    r`**Étape 1 — Écrire les équations.**
Pour $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$, la condition $PA=P$ donne notamment pour la première coordonnée :
$$p_1=0{,}75p_1+0{,}25p_2+0{,}25p_3.$$
Comme $p_2+p_3=1-p_1$, cela donne $0{,}25p_1=0{,}25(1-p_1)$, donc $0{,}5p_1=0{,}25$ et $p_1=0{,}5$.

**Étape 2 — Trouver $p_2$ puis $p_3$.**
La deuxième coordonnée donne
$$p_2=0{,}15p_1+0{,}65p_2+0{,}15p_3,$$
soit $0{,}35p_2=0{,}15(p_1+p_3)=0{,}15(1-p_2)$. Ainsi $0{,}5p_2=0{,}15$ et $p_2=0{,}3$. Enfin $p_3=1-0{,}5-0{,}3=0{,}2$.

**Étape 3 — Vérifier.**
$PA=\begin{pmatrix}0{,}5&0{,}3&0{,}2\end{pmatrix}$ se vérifie coordonnée par coordonnée : $0{,}5\times 0{,}75+0{,}3\times 0{,}25+0{,}2\times 0{,}25=0{,}5$, et de même pour les deux autres.

> **Conclusion.** La troisième coordonnée de l'état stable vaut $\boxed{0{,}2}$.`,
    r`**Étape 1 — Écrire l'équation de la première coordonnée.**
Posons $P=\begin{pmatrix}p&1-p\end{pmatrix}$. La première coordonnée de $PA$ vaut
$$(1-a)p+b(1-p)=b+(1-a-b)p.$$
La condition $PA=P$ donne $b+(1-a-b)p=p$, soit $b=(a+b)p$.

**Étape 2 — Résoudre.**
Comme $a>0$ et $b>0$, on a $a+b\ne 0$ et
$$p=\frac{b}{a+b}.$$

**Étape 3 — Éliminer les autres propositions.**
A donne $\frac{a}{a+b}$, qui est en fait la seconde coordonnée $1-p=\frac{a}{a+b}$. C, $\frac{1}{a+b}$, peut dépasser $1$ et ne vérifie pas l'équation en général. D, $\frac12$, n'est vrai que si $a=b$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{b}{a+b}$ ».`,
    r`**Étape 1 — Critère pour la loi uniforme.**
Pour $P=\begin{pmatrix}\frac12&\frac12\end{pmatrix}$ et $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$, on a $PA=\begin{pmatrix}\frac{a+c}{2}&\frac{2-a-c}{2}\end{pmatrix}$. Donc $PA=P$ équivaut à $a+c=1$, c'est-à-dire $c=1-a$ : la matrice doit être de la forme $\begin{pmatrix}a&1-a\\ 1-a&a\end{pmatrix}$.

**Étape 2 — Tester chaque proposition.**
A : $a=0{,}7$ et $c=0{,}3=1-0{,}7$ : oui. B : $a=0{,}8$ et $c=0{,}5\ne 0{,}2$ : non (on obtient $\begin{pmatrix}0{,}65&0{,}35\end{pmatrix}$). C : $a=0{,}6$ et $c=0{,}4=1-0{,}6$ : oui. D : $a=0{,}9$ et $c=0{,}2\ne 0{,}1$ : non.

**Étape 3 — Conclure.**
Seules les matrices A et C ont la loi uniforme pour état stable.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix}0{,}7&0{,}3\\ 0{,}3&0{,}7\end{pmatrix}$ » et la proposition C : « $\begin{pmatrix}0{,}6&0{,}4\\ 0{,}4&0{,}6\end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire les équations de $PA=P$.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ avec $p_1+p_2+p_3=1$. Les deux premières coordonnées de $PA=P$ donnent
$$p_1=0{,}5p_1+0{,}1p_2+0{,}3p_3 \quad\text{et}\quad p_2=0{,}25p_1+0{,}8p_2+0{,}15p_3.$$

**Étape 2 — Remplacer $p_3$ par $1-p_1-p_2$.**
La première équation devient $0{,}5p_1=0{,}1p_2+0{,}3(1-p_1-p_2)$, soit $0{,}8p_1+0{,}2p_2=0{,}3$, ou encore $4p_1+p_2=1{,}5$. La seconde devient $0{,}2p_2=0{,}25p_1+0{,}15(1-p_1-p_2)$, soit $0{,}35p_2=0{,}15+0{,}1p_1$, ou encore $7p_2=3+2p_1$.

**Étape 3 — Résoudre le système.**
On tire $p_2=1{,}5-4p_1$ de la première équation. En remplaçant : $7(1{,}5-4p_1)=3+2p_1$, soit $10{,}5-28p_1=3+2p_1$, donc $30p_1=7{,}5$ et $p_1=0{,}25$. Alors $p_2=1{,}5-1=0{,}5$ et $p_3=0{,}25$.

**Étape 4 — Vérifier.**
$PA=\begin{pmatrix}0{,}25&0{,}5&0{,}25\end{pmatrix}$ se contrôle aisément, et la somme vaut $1$.

> **Conclusion.** La deuxième coordonnée de l'état stable vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Somme des coordonnées de $PA$.**
Si $P=\begin{pmatrix}p_1&\cdots&p_r\end{pmatrix}$ est un état probabiliste, alors
$$\sum_{j=1}^r (PA)_j=\sum_{i=1}^r p_i\sum_{j=1}^r a_{ij}=\sum_{i=1}^r p_i=1,$$
car chaque ligne de $A$ somme à $1$. La somme des membres de droite des équations $(PA)_j=p_j$ vaut donc aussi $1$.

**Étape 2 — En déduire la redondance.**
Si $r-1$ équations $(PA)_j=p_j$ sont satisfaites, la somme des $r-1$ termes correspondants de $PA$ égale la somme des $r-1$ termes correspondants de $P$. Comme les deux sommes totales valent $1$, la dernière équation s'en déduit par différence : la $r$-ième est automatiquement vérifiée.

**Étape 3 — Éliminer les autres propositions.**
B est fausse (une coordonnée n'est pas toujours nulle), C est fausse (une matrice de transition n'est pas toujours symétrique) et D est fausse (la redondance vient de la somme des lignes, pas de l'unicité).

> **Conclusion.** La bonne réponse est la proposition A : « La dernière équation est automatiquement vérifiée si les $r-1$ autres et $\sum p_i=1$ le sont, car les deux membres ont la même somme. ».`,
    r`**Étape 1 — Écrire l'équation.**
Comme $A$ est de la forme $\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $b=a$, la première coordonnée $p$ de l'état stable vérifie
$$(1-a)p+a(1-p)=p.$$

**Étape 2 — Résoudre.**
On développe : $p-ap+a-ap=p$, soit $a-2ap=0$, donc $a(1-2p)=0$. Comme $a\in]0;1[$, $a\ne 0$ et l'on obtient $1-2p=0$, soit $p=\frac12$.

**Étape 3 — Vérifier.**
Pour $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}3&0{,}7\end{pmatrix}$ par exemple, $\begin{pmatrix}\frac12&\frac12\end{pmatrix}A=\begin{pmatrix}\frac{0{,}7+0{,}3}{2}&\frac{0{,}3+0{,}7}{2}\end{pmatrix}=\begin{pmatrix}\frac12&\frac12\end{pmatrix}$ : la valeur $\frac12$ est bien stable.

> **Conclusion.** La première coordonnée de l'état stable est $\boxed{1/2}$.`,
    r`**Étape 1 — Justifier A et C.**
La condition $PA=P$ donne $r$ équations dont une est redondante : si les $r-1$ autres et $\sum p_i=1$ sont vérifiées, la dernière l'est aussi. On peut donc choisir n'importe lesquelles des $r-1$ équations à conserver : A est vraie, et C est vraie. Enfin, la résolution pratique impose de vérifier que les coefficients obtenus sont dans $[0,1]$ et que $PA=P$ : D est vraie.

**Étape 2 — Réfuter B.**
Sans la normalisation $\sum p_i=1$, le système $PA=P$ est homogène : si $P$ est solution, tout multiple $\lambda P$ est encore solution. On n'obtient donc pas un état probabiliste unique. B est fausse. Seules A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On peut choisir n'importe lesquelles des $r-1$ équations parmi les $r$ équations de $PA=P$. », la proposition C : « On ajoute la condition $\sum p_i=1$. » et la proposition D : « On vérifie à la fin que les coefficients sont dans $[0,1]$ et que $PA=P$. ».`,
    r`**Étape 1 — Écrire les équations.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ un état stable. Les première et deuxième coordonnées de $PA=P$ donnent
$$p_1=0{,}6p_1+0{,}2p_2+0{,}1p_3 \quad\text{et}\quad p_2=0{,}3p_1+0{,}5p_2+0{,}1p_3.$$
La première s'écrit $0{,}4p_1=0{,}2p_2+0{,}1p_3$, soit $p_3=4p_1-2p_2$. La seconde s'écrit $0{,}5p_2=0{,}3p_1+0{,}1p_3$.

**Étape 2 — Résoudre.**
En remplaçant $p_3$ dans la seconde : $0{,}5p_2=0{,}3p_1+0{,}1(4p_1-2p_2)=0{,}7p_1-0{,}2p_2$, donc $0{,}7p_2=0{,}7p_1$ et $p_2=p_1$. Alors $p_3=4p_1-2p_1=2p_1$. La normalisation donne $p_1+p_1+2p_1=4p_1=1$, donc $p_1=0{,}25$, $p_2=0{,}25$ et $p_3=0{,}5$.

**Étape 3 — Vérifier.**
$PA=\begin{pmatrix}0{,}25&0{,}25&0{,}5\end{pmatrix}$ et $0{,}25+0{,}25+0{,}5=1$ : les coefficients sont dans $[0,1]$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Écrire la première équation.**
Pour $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$, la première coordonnée de $PA=P$ donne
$$p_1=0{,}65p_1+0{,}15p_2+0{,}15p_3.$$
Comme $p_2+p_3=1-p_1$, on obtient $0{,}35p_1=0{,}15(1-p_1)$, soit $0{,}5p_1=0{,}15$ et $p_1=0{,}3$.

**Étape 2 — Trouver $p_2$ et $p_3$.**
La deuxième coordonnée donne $p_2=0{,}25p_1+0{,}75p_2+0{,}25p_3$, soit $0{,}25p_2=0{,}25(p_1+p_3)=0{,}25(1-p_2)$. Donc $0{,}5p_2=0{,}25$ et $p_2=0{,}5$. Enfin $p_3=1-0{,}3-0{,}5=0{,}2$.

**Étape 3 — Vérifier.**
$PA=\begin{pmatrix}0{,}3&0{,}5&0{,}2\end{pmatrix}$ : par exemple la troisième coordonnée vaut $0{,}3\times 0{,}1+0{,}5\times 0{,}1+0{,}2\times 0{,}6=0{,}03+0{,}05+0{,}12=0{,}2$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{0{,}3}$.`,
    r`**Étape 1 — Écrire les équations.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ l'état stable. La première coordonnée de $PA=P$ donne
$$p_1=0{,}52p_1+0{,}12p_2+0{,}12p_3,$$
soit $0{,}48p_1=0{,}12(1-p_1)$, ou encore $0{,}6p_1=0{,}12$, d'où $p_1=0{,}2$.

**Étape 2 — Trouver $p_2$ et $p_3$.**
La deuxième coordonnée donne $p_2=0{,}18p_1+0{,}58p_2+0{,}18p_3$, soit $0{,}42p_2=0{,}18(1-p_2)$, donc $0{,}6p_2=0{,}18$ et $p_2=0{,}3$. Par normalisation, $p_3=1-0{,}2-0{,}3=0{,}5$.

**Étape 3 — Éliminer les autres propositions et vérifier.**
La troisième coordonnée de $PA$ vaut $0{,}2\times 0{,}3+0{,}3\times 0{,}3+0{,}5\times 0{,}7=0{,}06+0{,}09+0{,}35=0{,}5=p_3$. Donc $p_3=0{,}5$, ce qui élimine $0{,}2$, $0{,}3$ et $0{,}4$.

> **Conclusion.** La bonne réponse est la proposition D : « $0{,}5$ ».`,
    r`**Étape 1 — Justifier la dépendance.**
Pour un état probabiliste $P$, la somme des coordonnées de $PA$ vaut $\sum_i p_i\sum_j a_{ij}=\sum_i p_i=1$, car chaque ligne de $A$ somme à $1$. La somme des seconds membres $p_j$ vaut aussi $1$. En sommant les $r$ équations de $PA=P$, on obtient donc l'égalité $1=1$ : les équations sont liées. La proposition A est vraie.

**Étape 2 — Justifier la conséquence.**
Si $r-1$ équations $(PA)_j=p_j$ sont vérifiées et si $\sum p_i=1$, alors la dernière l'est par différence des sommes totales : la proposition B est vraie, et C est fausse.

**Étape 3 — Réfuter D.**
Un état stable unique peut avoir des coefficients nuls. Par exemple, pour $A=\begin{pmatrix}0{,}5&0{,}5&0\\ 0{,}2&0{,}6&0{,}2\\ 0&0&1\end{pmatrix}$, l'unique état stable est $\begin{pmatrix}0&0&1\end{pmatrix}$, dont deux coefficients sont nuls. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les $r$ équations scalaires de $PA=P$ sont liées : en sommant les coordonnées, on obtient toujours $1=1$. » et la proposition B : « Si $r-1$ des équations de $PA=P$ sont vérifiées et si $\sum p_i=1$, alors la dernière l'est aussi. ».`,
    r`**Étape 1 — Écrire les équations.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$. La condition $PA=P$ donne pour les première et troisième coordonnées :
$$p_1=0{,}5p_1+0{,}25p_2 \quad\text{et}\quad p_3=0{,}25p_2+0{,}5p_3.$$

**Étape 2 — Résoudre.**
La première équation donne $0{,}5p_1=0{,}25p_2$, soit $p_2=2p_1$. La troisième donne $0{,}5p_3=0{,}25p_2$, soit $p_3=0{,}5p_2=p_1$. La normalisation donne alors $p_1+2p_1+p_1=4p_1=1$, donc $p_1=0{,}25$, $p_2=0{,}5$ et $p_3=0{,}25$.

**Étape 3 — Vérifier la deuxième coordonnée.**
La deuxième coordonnée de $PA$ vaut $0{,}25\times 0{,}5+0{,}5\times 0{,}5+0{,}25\times 0{,}5=0{,}125+0{,}25+0{,}125=0{,}5=p_2$ : l'équation redondante est bien vérifiée.

> **Conclusion.** La troisième coordonnée de l'état stable vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Écrire la première équation.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$ un état stable. La première coordonnée de $PA=P$ donne
$$p_1=0{,}7p_1+0{,}2p_2+0{,}2p_3.$$
Comme $p_2+p_3=1-p_1$, on obtient $0{,}3p_1=0{,}2(1-p_1)$, soit $0{,}5p_1=0{,}2$ et $p_1=0{,}4$.

**Étape 2 — Trouver $p_2$ et $p_3$.**
La deuxième coordonnée donne $p_2=0{,}15p_1+0{,}65p_2+0{,}15p_3$, soit $0{,}35p_2=0{,}15(p_1+p_3)=0{,}15(1-p_2)$. Donc $0{,}5p_2=0{,}15$, d'où $p_2=0{,}3$, et $p_3=1-0{,}4-0{,}3=0{,}3$.

**Étape 3 — Vérifier.**
$PA=\begin{pmatrix}0{,}4&0{,}3&0{,}3\end{pmatrix}$ : la troisième coordonnée vaut $0{,}4\times 0{,}15+0{,}3\times 0{,}15+0{,}3\times 0{,}65=0{,}06+0{,}045+0{,}195=0{,}3$. Les coefficients sont dans $[0,1]$ et leur somme vaut $1$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{0{,}4}$.`,
  ],
  "exp-graphes-markov-p8-s2": [
    r`**Étape 1 — Énoncer le théorème.**
Le théorème de convergence (version du programme) énonce que si $A$ est une matrice de transition et s'il existe un entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs, alors $A$ possède un unique état stable $P_*$ et, pour toute distribution initiale $P_0$, la suite $(P_n)$ définie par $P_{n+1}=P_nA$ converge vers $P_*$.

**Étape 2 — Éliminer les autres propositions.**
A est absurde : une matrice nulle ne peut pas être une matrice de transition. C est fausse : la symétrie n'est pas l'hypothèse du théorème. D est fausse : l'hypothèse demande une puissance $A^k$ strictement positive pour un certain $k$, et non la seule positivité des coefficients pour tout $k$ ; la matrice identité $I_2$ vérifie D sans être primitive.

> **Conclusion.** La bonne réponse est la proposition B : « il existe un entier $k\ge 1$ tel que tous les coefficients de $A^k$ soient strictement positifs ».`,
    r`**Étape 1 — Définir le qualificatif.**
Une matrice de transition $A$ est dite primitive lorsque tous les coefficients d'une de ses puissances $A^k$, pour un certain entier $k\ge 1$, sont strictement positifs. Dans le langage des chaînes de Markov, on dit aussi que la chaîne est irréductible et apériodique.

**Étape 2 — Interpréter la condition.**
Cette condition signifie que, depuis n'importe quel état, on peut atteindre n'importe quel autre état en exactement $k$ étapes avec une probabilité strictement positive. Par exemple $A=\begin{pmatrix}\frac12&\frac12\\ \frac12&\frac12\end{pmatrix}$ est primitive dès $k=1$, tandis que $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ ne l'est pas, car $A^2=I_2$.

> **Conclusion.** La réponse est « primitive » : on dit aussi que la chaîne est irréductible et apériodique.`,
    r`**Étape 1 — Écrire le coefficient demandé.**
Le coefficient situé ligne 1, colonne 1 de $A^2$ s'obtient en combinant la ligne 1 de $A$, égale à $\begin{pmatrix}0&1\end{pmatrix}$, et la colonne 1 de $A$, égale à $\begin{pmatrix}0\\ \frac12\end{pmatrix}$.

**Étape 2 — Calculer.**
$$(A^2)_{11}=0\times 0+1\times\frac12=\frac12.$$

**Étape 3 — Vérifier.**
Pour contrôle, $A^2=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}$ : tous les coefficients sont strictement positifs, donc $A$ est primitive avec $k=2$. Le coefficient calculé est bien le premier de cette matrice.

> **Conclusion.** Le coefficient ligne 1, colonne 1 de $A^2$ vaut $\boxed{\frac{1}{2}}$.`,
    r`**Étape 1 — Examiner $A$ elle-même.**
Ici $A=\begin{pmatrix}\frac12&\frac12\\ \frac12&\frac12\end{pmatrix}$ a tous ses coefficients égaux à $\frac12$, qui est strictement positif : la condition est déjà vérifiée pour $k=1$.

**Étape 2 — Justifier la minimalité.**
Comme $k$ est un entier tel que $k\ge 1$, la plus petite valeur possible est $k=1$, et elle convient. On peut noter que $A^2=A$ et plus généralement $A^k=A$ pour tout $k\ge 1$ : toutes les puissances ont des coefficients strictement positifs.

**Étape 3 — Éliminer les autres propositions.**
$k=2$ et $k=3$ conviennent aussi, mais ne sont pas les plus petits. La proposition D est fausse puisque $k=1$ fonctionne. Seule la proposition A donne le plus petit entier.

> **Conclusion.** La bonne réponse est la proposition A : « $k=1$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
Sous l'hypothèse qu'il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs, le théorème affirme que $A$ possède un unique état stable $P_*$ et que, pour toute distribution initiale $P_0$, la suite $(P_n)$ définie par $P_{n+1}=P_nA$ converge vers $P_*$.

**Étape 2 — Conclure et éliminer.**
La convergence a lieu indépendamment du choix de $P_0$ : il n'est pas nécessaire que $P_0=P_*$, ni que ses coefficients soient strictement positifs, ni qu'elle soit la loi uniforme. Les propositions A, B et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « pour toute distribution initiale $P_0$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
Les quatre coefficients de $A$ sont strictement positifs : l'hypothèse du théorème est vérifiée avec $k=1$. La suite $(P_n)$ converge donc vers l'unique état stable $P_*=\begin{pmatrix}\pi&1-\pi\end{pmatrix}$, quel que soit $P_0$.

**Étape 2 — Écrire la condition $P_*A=P_*$.**
La première coordonnée de $P_*A$ vaut $0{,}2\pi+0{,}5(1-\pi)$. La stabilité donne
$$0{,}2\pi+0{,}5-0{,}5\pi=\pi, \qquad\text{soit}\qquad 0{,}5-0{,}3\pi=\pi.$$
Donc $0{,}5=1{,}3\pi$ et $\pi=\frac{0{,}5}{1{,}3}=\frac{5}{13}$.

**Étape 3 — Vérifier.**
Alors $1-\pi=\frac{8}{13}$, et la première coordonnée de $P_*A$ vaut $0{,}2\times\frac{5}{13}+0{,}5\times\frac{8}{13}=\frac{1}{13}+\frac{4}{13}=\frac{5}{13}$. On peut aussi utiliser la formule $\pi=\frac{b}{a+b}$ avec $a=0{,}8$ et $b=0{,}5$, qui redonne $\frac{0{,}5}{1{,}3}=\frac{5}{13}$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{\frac{5}{13}}$.`,
    r`**Étape 1 — Étudier la première matrice.**
Pour $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, on calcule $A^2=I_2$. Ainsi $A^{2m}=I_2$ et $A^{2m+1}=A$ pour tout $m\ge 0$ : aucune puissance de $A$ n'a ses quatre coefficients strictement positifs. Cette matrice n'est pas primitive.

**Étape 2 — Vérifier que les autres sont primitives.**
Les matrices des propositions B et D ont tous leurs coefficients strictement positifs : elles sont primitives avec $k=1$. Pour la matrice C, on calcule $A^2=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}$, qui est strictement positive : C est primitive avec $k=2$.

**Étape 3 — Conclure.**
La seule matrice non primitive est donc celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ ».`,
    r`**Étape 1 — Tester la proposition A.**
La matrice A a tous ses coefficients égaux à $\frac12>0$ : elle est primitive avec $k=1$.

**Étape 2 — Tester la proposition B.**
Pour B, $A^2=I_2$, donc $A^{2m}=I_2$ et $A^{2m+1}=A$ : toutes les puissances ont des coefficients nuls, B n'est pas primitive.

**Étape 3 — Tester les propositions C et D.**
Pour C, $A^2=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}$ est strictement positive : C est primitive avec $k=2$. Pour D, $I_2^k=I_2$ pour tout $k\ge 1$ : D n'est pas primitive (d'ailleurs tout état probabiliste est stable pour $I_2$).

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix}\frac12&\frac12\\ \frac12&\frac12\end{pmatrix}$ » et la proposition C : « $\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$ ».`,
    r`**Étape 1 — Écarter $k=1$.**
La matrice $A=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$ possède un coefficient nul, donc elle n'est pas strictement positive : $k=1$ ne convient pas.

**Étape 2 — Calculer $A^2$.**
$$A^2=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}.$$

**Étape 3 — Conclure.**
Les quatre coefficients de $A^2$ sont strictement positifs : $k=2$ convient, et c'est le plus petit entier possible puisque $k=1$ échoue.

> **Conclusion.** Le plus petit entier $k$ tel que $A^k$ soit strictement positive est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier l'hypothèse du théorème.**
La matrice $A=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$ n'est pas strictement positive, mais $A^2=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}$ l'est : $A$ est primitive et le théorème de convergence s'applique.

**Étape 2 — Résoudre $PA=P$.**
Posons $P=\begin{pmatrix}p&1-p\end{pmatrix}$. La première coordonnée de $PA$ vaut $0\times p+\frac12(1-p)=\frac{1-p}{2}$. La stabilité donne
$$\frac{1-p}{2}=p, \qquad\text{soit}\qquad 1-p=2p,$$
d'où $3p=1$ et $p=\frac13$.

**Étape 3 — Vérifier.**
Alors $P=\begin{pmatrix}\frac13&\frac23\end{pmatrix}$. On contrôle : $PA=\begin{pmatrix}\frac13\times 0+\frac23\times\frac12&\frac13\times 1+\frac23\times\frac12\end{pmatrix}=\begin{pmatrix}\frac13&\frac23\end{pmatrix}=P$.

> **Conclusion.** La première coordonnée de l'état stable vaut $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Chercher l'état stable.**
Soit $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$. En multipliant par $A$, on obtient $PA=\begin{pmatrix}p_3&p_1&p_2\end{pmatrix}$. La condition $PA=P$ donne $p_1=p_3$, $p_2=p_1$ et $p_3=p_2$, donc $p_1=p_2=p_3=\frac13$ par normalisation. L'état stable est unique : $P_*=\begin{pmatrix}\frac13&\frac13&\frac13\end{pmatrix}$.

**Étape 2 — Étudier la convergence.**
On a $A^3=I_3$ : ainsi $A^{3m}=I_3$, $A^{3m+1}=A$ et $A$ n'est pas primitive. Partant de $P_0=\begin{pmatrix}1&0&0\end{pmatrix}$, on obtient $P_1=\begin{pmatrix}0&0&1\end{pmatrix}$, $P_2=\begin{pmatrix}0&1&0\end{pmatrix}$, $P_3=\begin{pmatrix}1&0&0\end{pmatrix}$ : la suite est périodique de période $3$ et ne converge pas.

**Étape 3 — Conclure.**
Les propositions A et D sont fausses (l'état stable existe et est unique), B est fausse (la convergence n'a pas lieu pour toute distribution initiale). Seule C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $A$ possède un unique état stable, mais la suite $(P_n)$ ne converge pas pour certaines distributions initiales ».`,
    r`**Étape 1 — Identifier les vecteurs à utiliser.**
Le coefficient $(A^2)_{13}$ s'obtient avec la ligne 1 de $A$, égale à $\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$, et la colonne 3 de $A$, égale à $\begin{pmatrix}0\\ \frac14\\ \frac12\end{pmatrix}$.

**Étape 2 — Calculer.**
$$(A^2)_{13}=\frac12\times 0+\frac12\times\frac14+0\times\frac12=\frac18=0{,}125.$$

**Étape 3 — Interpréter.**
En fait, $A^2=\begin{pmatrix}\frac38&\frac12&\frac18\\ \frac14&\frac12&\frac14\\ \frac18&\frac12&\frac38\end{pmatrix}$ a tous ses coefficients strictement positifs : $A$ est primitive avec $k=2$. Le coefficient calculé est bien strictement positif.

> **Conclusion.** Le coefficient ligne 1, colonne 3 de $A^2$ vaut $\boxed{\frac{1}{8}}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : pour $A=I_2$, on a $PA=P$ pour tout état probabiliste $P$ ; tous les états sont stables, donc A est vraie. B : pour $P=\begin{pmatrix}p_1&p_2\end{pmatrix}$, on a $PA=\begin{pmatrix}p_2&p_1\end{pmatrix}$, donc $PA=P$ donne $p_1=p_2=\frac12$ ; l'état stable est unique, B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$, on a $PA=\begin{pmatrix}\frac{p_1+p_2}{2}&\frac{p_1+p_2}{2}&p_3\end{pmatrix}$, donc $PA=P$ équivaut à $p_1=p_2$. Les vecteurs $\begin{pmatrix}a&a&1-2a\end{pmatrix}$ avec $0\le a\le\frac12$ sont stables : il y en a une infinité. C est vraie.

**Étape 3 — Réfuter la proposition D.**
D est fausse : $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ possède l'état stable $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$ alors qu'aucune de ses puissances n'est strictement positive. L'hypothèse du théorème garantit l'unicité et la convergence, pas la seule existence d'un état stable.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $A=I_2$, tout état probabiliste $P=\begin{pmatrix}p&1-p\end{pmatrix}$ vérifie $PA=P$. », la proposition B : « Pour $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, l'unique état stable est $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$. » et la proposition C : « Pour $A=\begin{pmatrix}\frac12&\frac12&0\\ \frac12&\frac12&0\\ 0&0&1\end{pmatrix}$, il existe une infinité d'états stables. ».`,
    r`**Étape 1 — Calculer $P_1$.**
On a $P_1=P_0A=\begin{pmatrix}1&0&0\end{pmatrix}A$, qui est la première ligne de $A$, soit $\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$.

**Étape 2 — Vérifier la stabilité.**
Pour $P=\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$, on a $PA=\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}=P$ : cette distribution est stable. En effet, la troisième colonne de $A$ est nulle en premières et deuxième lignes, et $p_3=0$.

**Étape 3 — Conclure.**
Comme $P_1=P_*$ et que $P_*$ est stable, on a $P_n=P_*$ pour tout $n\ge 1$, donc la suite converge vers $\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$. Les autres vecteurs ne peuvent pas être la limite : par exemple $\begin{pmatrix}0&0&1\end{pmatrix}$ n'est jamais atteint depuis $P_0$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix}\frac12&\frac12&0\end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire $PA$.**
Posons $P=\begin{pmatrix}x&1-x\end{pmatrix}$ avec $0\le x\le 1$. La première coordonnée de $PA$ vaut $0\times x+p(1-x)=p(1-x)$, et la seconde vaut $x+(1-p)(1-x)$.

**Étape 2 — Résoudre $PA=P$.**
La condition sur la première coordonnée donne $p(1-x)=x$, soit $p=px+x=x(1+p)$. Comme $p\in]0;1[$, on a $1+p\ne 0$ et donc
$$x=\frac{p}{1+p}.$$

**Étape 3 — Vérifier.**
Pour $p=\frac12$, on obtient $x=\frac{1/2}{3/2}=\frac13$ ; or $A=\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}$ a bien pour état stable $\begin{pmatrix}\frac13&\frac23\end{pmatrix}$. De plus $A^2=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}$ est strictement positive, donc le théorème de convergence s'applique et $x$ est bien la première coordonnée de l'état stable.

> **Conclusion.** La première coordonnée de l'état stable est $\boxed{p/(1+p)}$.`,
    r`**Étape 1 — Montrer que $k=1$ échoue.**
La matrice $A=\begin{pmatrix}0&\frac12&\frac12\\ \frac12&0&\frac12\\ \frac12&\frac12&0\end{pmatrix}$ a ses coefficients diagonaux nuls : elle n'est pas strictement positive, donc $k=1$ ne convient pas.

**Étape 2 — Calculer $A^2$.**
Pour un coefficient diagonal, $(A^2)_{ii}=\frac12\times\frac12+\frac12\times\frac12=\frac12$. Pour $i\ne j$, en notant $k$ le troisième sommet, $(A^2)_{ij}=a_{ii}a_{ij}+a_{ij}a_{jj}+a_{ik}a_{kj}=0+0+\frac12\times\frac12=\frac14$. Ainsi
$$A^2=\begin{pmatrix}\frac12&\frac14&\frac14\\ \frac14&\frac12&\frac14\\ \frac14&\frac14&\frac12\end{pmatrix}.$$

**Étape 3 — Conclure.**
Tous les coefficients de $A^2$ sont strictement positifs : $k=2$ convient, et c'est le plus petit entier possible puisque $k=1$ échoue.

> **Conclusion.** Le plus petit entier $k$ tel que $A^k$ soit strictement positive est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter la positivité de $A^k$.**
Le coefficient $(A^k)_{ij}$ est la probabilité d'aller du sommet $i$ au sommet $j$ en exactement $k$ pas. Dire que $A^k$ est strictement positive signifie donc que, pour tout couple de sommets $(i,j)$, il existe une marche de longueur $k$ reliant $i$ à $j$.

**Étape 2 — Faire le lien avec le graphe.**
Sur un graphe connexe, deux sommets sont toujours reliés par des marches ; le seul obstacle est la parité des longueurs. Dans un graphe biparti, chaque pas change de classe, donc $A^k$ garde des coefficients nuls pour la moitié des couples $(i,j)$. Dans un graphe connexe non biparti, il existe un cycle impair, ce qui permet d'ajuster la parité et d'obtenir une puissance $A^k$ strictement positive.

**Étape 3 — Éliminer les autres propositions.**
A décrit le cas biparti, où l'hypothèse échoue. B est exclu par la connexité supposée du graphe. C est un cas particulier de graphe biparti. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $G$ est non biparti (apériodique) ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $P=\begin{pmatrix}p&1-p\end{pmatrix}$, on a $PA=\begin{pmatrix}1-p&p\end{pmatrix}$. Donc $PA=P$ donne $p=1-p$, soit $p=\frac12$ : l'état stable est unique et vaut $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$. A est vraie.

**Étape 2 — Réfuter la proposition B.**
Depuis $P_0=\begin{pmatrix}1&0\end{pmatrix}$, on obtient $P_1=\begin{pmatrix}0&1\end{pmatrix}$, $P_2=\begin{pmatrix}1&0\end{pmatrix}$, etc. La suite alterne et ne converge pas vers $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$ : B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
On a $A^2=I_2$, donc $A^{2m}=I_2$ et $A^{2m+1}=A$ : toutes les puissances ont des zéros, aucune n'est strictement positive. C est vraie. Pour $P_0=\begin{pmatrix}1&0\end{pmatrix}$, on a $P_n=\begin{pmatrix}1&0\end{pmatrix}$ si $n$ est pair et $P_n=\begin{pmatrix}0&1\end{pmatrix}$ si $n$ est impair : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$ possède un unique état stable, qui est $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$. », la proposition C : « $A^2=I_2$, donc aucune puissance de $A$ n'a tous ses coefficients strictement positifs. » et la proposition D : « Pour $P_0=\begin{pmatrix}1&0\end{pmatrix}$, on a $P_n=\begin{pmatrix}1&0\end{pmatrix}$ pour $n$ pair et $P_n=\begin{pmatrix}0&1\end{pmatrix}$ pour $n$ impair. ».`,
    r`**Étape 1 — Calculer $P_1$.**
On a $P_1=P_0A$. La première coordonnée vaut $\frac12(0{,}2+0{,}3)=0{,}25$, la deuxième vaut également $\frac12(0{,}2+0{,}3)=0{,}25$, et la troisième vaut $0{,}5$.

**Étape 2 — Vérifier que $P_1$ est stable.**
Pour tout $P=\begin{pmatrix}p_1&p_2&p_3\end{pmatrix}$, on a $PA=\begin{pmatrix}\frac{p_1+p_2}{2}&\frac{p_1+p_2}{2}&p_3\end{pmatrix}$. Ici $p_1=p_2=0{,}25$ et $p_3=0{,}5$, donc $PA=P$ : $P_1=\begin{pmatrix}0{,}25&0{,}25&0{,}5\end{pmatrix}$ est stable.

**Étape 3 — Conclure.**
Ainsi $P_n=P_1$ pour tout $n\ge 1$, et la suite converge vers $P_*=\begin{pmatrix}0{,}25&0{,}25&0{,}5\end{pmatrix}$. Cette limite dépend de $P_0$, ce qui est possible car $A$ n'est pas primitive : la troisième ligne isole l'état $3$.

> **Conclusion.** La première coordonnée de $P_*$ vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La proposition A est exactement le théorème de convergence : l'existence d'un $k\ge 1$ tel que $A^k$ soit strictement positive assure l'unicité de l'état stable $P_*$ et la convergence de $(P_n)$ vers $P_*$ pour toute distribution initiale $P_0$. A est vraie.

**Étape 2 — Étudier les propositions B et C.**
B est fausse : $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ possède l'unique état stable $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$, mais depuis $P_0=\begin{pmatrix}1&0\end{pmatrix}$ la suite alterne sans converger. C est vraie : si $P_n$ converge vers $P_*$ pour tout $P_0$ et si $Q$ est un état stable, alors en choisissant $P_0=Q$ on a $P_n=Q$ pour tout $n$, donc la limite $Q$ est égale à $P_*$ ; ainsi $P_*$ est l'unique état stable.

**Étape 3 — Réfuter la proposition D.**
D est fausse : l'hypothèse n'est pas nécessaire à l'existence d'un état stable. Par exemple $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ possède l'état stable $\begin{pmatrix}\frac12&\frac12\end{pmatrix}$ bien qu'aucune puissance de $A$ ne soit strictement positive.

> **Conclusion.** Les bonnes réponses sont la proposition A : « S'il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs, alors $A$ possède un unique état stable $P_*$ et, pour toute distribution initiale $P_0$, $P_n$ converge vers $P_*$. » et la proposition C : « Si la suite $(P_n)$ converge vers un état $P_*$ indépendamment de la distribution initiale $P_0$, alors $P_*$ est l'unique état stable de $A$. ».`,
  ],
  "exp-graphes-markov-p8-s3": [
    r`**Étape 1 — Justifier la formule.**
Pour un graphe $G$ non orienté connexe non biparti, la marche aléatoire simple depuis un sommet $i$ de degré $\deg(i)$ va sur chacun de ses voisins avec la probabilité $\frac{1}{\deg(i)}$. Posons $\pi_i=\frac{\deg(i)}{2|E|}$.

**Étape 2 — Vérifier la stabilité.**
Pour tout sommet $j$, la $j$-ième coordonnée de $\pi A$ vaut
$$\sum_{i\sim j}\pi_i a_{ij}=\sum_{i\sim j}\frac{\deg(i)}{2|E|}\times\frac{1}{\deg(i)}=\frac{1}{2|E|}\sum_{i\sim j}1=\frac{\deg(j)}{2|E|}=\pi_j.$$
De plus $\sum_i\pi_i=\frac{1}{2|E|}\sum_i\deg(i)=1$, car la somme des degrés vaut $2|E|$. Ainsi $\pi$ est un état probabiliste stable, et c'est l'unique d'après le théorème de convergence.

**Étape 3 — Éliminer les autres propositions.**
A ne vaut que pour un graphe régulier. Pour C, la somme des $\frac{\deg(i)}{|E|}$ vaut $2\ne 1$. D ne donne pas une somme égale à $1$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\pi_i=\frac{\deg(i)}{2|E|}$ pour tout sommet $i$ ».`,
    r`**Étape 1 — Identifier le graphe.**
$K_3$ est le triangle : il est connexe, non biparti (il contient un cycle de longueur $3$), $2$-régulier et possède $3$ arêtes.

**Étape 2 — Appliquer la formule.**
Pour chaque sommet, $\deg(i)=2$ et $|E|=3$, donc
$$\pi_i=\frac{\deg(i)}{2|E|}=\frac{2}{2\times 3}=\frac13.$$
On vérifie que $3\times\frac13=1$.

**Étape 3 — Vérifier la stabilité.**
Depuis chaque sommet, la marche va sur chacun des deux autres avec la probabilité $\frac12$. La première coordonnée de $\pi A$ vaut $\frac13\times 0+\frac13\times\frac12+\frac13\times\frac12=\frac13$ : la loi uniforme est bien stable.

> **Conclusion.** La probabilité stationnaire d'un sommet de $K_3$ vaut $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Calculer $|E|$.**
Si $G$ est $k$-régulier à $r$ sommets, la somme des degrés vaut $kr$. Comme la somme des degrés vaut aussi $2|E|$, on a $|E|=\frac{kr}{2}$.

**Étape 2 — Appliquer la formule.**
Pour un graphe connexe non biparti, $\pi_i=\frac{\deg(i)}{2|E|}$. Ici $\deg(i)=k$ et $2|E|=kr$, donc
$$\pi_i=\frac{k}{kr}=\frac1r$$
pour tout sommet $i$.

**Étape 3 — Conclure.**
Tous les sommets ont la même probabilité $\frac1r$ : la loi stationnaire est la loi uniforme sur les $r$ sommets.

> **Conclusion.** La loi stationnaire est la loi uniforme.`,
    r`**Étape 1 — Exprimer la somme des degrés.**
Dans un graphe $k$-régulier à $r$ sommets, chaque sommet a pour degré $k$, donc la somme des degrés vaut $kr$.

**Étape 2 — Lien avec les arêtes.**
Chaque arête contribue pour $1$ au degré de chacune de ses deux extrémités : la somme des degrés vaut donc $2|E|$. Ainsi $2|E|=kr$, d'où $|E|=\frac{kr}{2}$.

**Étape 3 — Éliminer les autres propositions.**
$kr$ compte les degrés et non les arêtes ; $2kr$ et $\frac{2k}{r}$ ne correspondent à aucune relation correcte. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $|E|=\frac{kr}{2}$ ».`,
    r`**Étape 1 — Interpréter le degré.**
Le degré d'un sommet est le nombre d'arêtes qui lui sont incidentes. En additionnant les degrés de tous les sommets, chaque arête est comptée exactement deux fois, une fois à chacune de ses extrémités.

**Étape 2 — Calculer.**
La somme des degrés vaut donc
$$2|E|=2\times 7=14.$$

**Étape 3 — Vérifier.**
Cette somme est toujours paire, comme le prévoit la formule : par exemple, un graphe à $7$ arêtes peut avoir des degrés dont la somme vaut $14$.

> **Conclusion.** La somme des degrés des sommets vaut $\boxed{14}$.`,
    r`**Étape 1 — Identifier les paramètres.**
Le cycle $C_5$ est $2$-régulier, donc tous les degrés valent $2$, et il possède $|E|=5$ arêtes.

**Étape 2 — Appliquer la formule.**
Le cycle $C_5$ est connexe et non biparti, car il contient un cycle de longueur impaire $5$. La marche aléatoire simple converge donc vers $\pi$ avec
$$\pi_1=\frac{\deg(1)}{2|E|}=\frac{2}{2\times 5}=\frac{2}{10}=\frac15=0{,}2.$$

**Étape 3 — Vérifier.**
Les cinq sommets sont équivalents : $\pi$ est la loi uniforme $\frac15$ sur chaque sommet, et la somme vaut $5\times\frac15=1$.

> **Conclusion.** La probabilité stationnaire d'un sommet de $C_5$ vaut $\boxed{\frac{1}{5}}$.`,
    r`**Étape 1 — Décrire $K_4$.**
Dans le graphe complet $K_4$, chaque sommet est relié aux trois autres : le graphe est $3$-régulier et possède $4$ sommets.

**Étape 2 — Calculer $|E|$ puis $\pi_i$.**
Le nombre d'arêtes vaut $|E|=\frac{kr}{2}=\frac{3\times 4}{2}=6$. La formule $\pi_i=\frac{\deg(i)}{2|E|}$ donne
$$\pi_i=\frac{3}{12}=\frac14.$$

**Étape 3 — Éliminer les autres propositions.**
Comme $K_4$ est $3$-régulier, la loi stationnaire est uniforme : chaque sommet reçoit $\frac14$. Les valeurs $\frac12$, $\frac13$ et $\frac38$ ne conviennent pas ; la somme de quatre fois $\frac38$ vaudrait $\frac32\ne 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac14$ ».`,
    r`**Étape 1 — Rappeler le critère.**
Un graphe connexe non biparti est un graphe qui contient un cycle de longueur impaire ; c'est la condition pour que la marche aléatoire simple converge vers son état stable pour toute distribution initiale.

**Étape 2 — Tester chaque graphe.**
Le triangle $K_3$ est un cycle de longueur $3$ impaire : non biparti. Le cycle $C_4$ est un cycle de longueur $4$ paire : biparti. Le cycle $C_5$ est un cycle de longueur $5$ impaire : non biparti. Le graphe complet $K_4$ contient des triangles, par exemple $1-2-3-1$ : non biparti.

**Étape 3 — Conclure.**
Les graphes A, C et D sont non bipartis ; B ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le triangle $K_3$ », la proposition C : « le cycle $C_5$ » et la proposition D : « le graphe complet $K_4$ ».`,
    r`**Étape 1 — Relever les degrés.**
Le sommet $1$ est relié à $2$, à $3$ et à $4$ : $\deg(1)=3$. Le sommet $4$ est relié au seul sommet $1$ : $\deg(4)=1$, et $\deg(2)=\deg(3)=2$.

**Étape 2 — Compter les arêtes.**
Le graphe possède les arêtes $1-2$, $2-3$, $3-1$ du triangle et l'arête $1-4$, soit $|E|=4$. On vérifie que la somme des degrés vaut $3+2+2+1=8=2|E|$.

**Étape 3 — Calculer $\pi_1$.**
Le graphe est connexe et contient le triangle $1-2-3$, donc il est non biparti. Ainsi
$$\pi_1=\frac{\deg(1)}{2|E|}=\frac{3}{8}=0{,}375.$$

> **Conclusion.** La probabilité stationnaire du sommet $1$ vaut $\boxed{\frac{3}{8}}$.`,
    r`**Étape 1 — Stabilité sur un graphe biparti.**
La vérification $\pi A=\pi$ avec $\pi_i=\frac{\deg(i)}{2|E|}$ ne suppose pas que le graphe soit non biparti : elle reste valable sur tout graphe connexe. Donc $\pi$ est encore un état stable.

**Étape 2 — Absence de convergence.**
En revanche, dans un graphe biparti, chaque pas change de classe : depuis un sommet d'une classe, la marche se trouve dans l'autre classe aux temps impairs. La distribution oscille entre les deux classes et ne converge pas vers $\pi$ en général.

**Étape 3 — Exemple.**
Sur $C_4$ par exemple, partant de $P_0=\begin{pmatrix}1&0&0&0\end{pmatrix}$, les distributions alternent sans se stabiliser : la réponse est négative.

> **Conclusion.** La réponse est « non » : sur un graphe biparti, la suite $(P_n)$ oscille en général et ne converge pas vers $\pi$.`,
    r`**Étape 1 — Relever les degrés.**
Le sommet $3$ est relié à $1$, à $2$ (triangle $1-2-3$) et à $4$ (arête $3-4$) : $\deg(3)=3$. De même $\deg(4)=3$, et les sommets $1,2,5,6$ ont degré $2$.

**Étape 2 — Compter les arêtes.**
Le graphe contient les trois arêtes de chaque triangle et l'arête $3-4$ : $|E|=3+3+1=7$. La somme des degrés vaut $3+3+2+2+2+2=14=2|E|$.

**Étape 3 — Calculer $\pi_3$.**
Le graphe est connexe et contient des triangles : il est non biparti, donc la marche converge vers $\pi$. On obtient
$$\pi_3=\frac{\deg(3)}{2|E|}=\frac{3}{14}\approx 0{,}214.$$

> **Conclusion.** La probabilité stationnaire du sommet $3$ vaut $\boxed{\frac{3}{14}}$.`,
    r`**Étape 1 — Reconnaître la bipartition.**
$K_{2,3}$ est un graphe complet biparti : ses sommets se répartissent en deux classes, et chaque arête relie une classe à l'autre. La marche change donc de classe à chaque pas.

**Étape 2 — En déduire le comportement.**
Partant d'un sommet de la première classe, la marche est dans la seconde classe aux temps impairs et dans la première aux temps pairs : la distribution oscille et ne converge pas en général. Ce n'est pas l'absence d'état stable : la loi $\pi_i=\frac{\deg(i)}{2|E|}$ reste stable.

**Étape 3 — Éliminer les autres propositions.**
A et B affirment une convergence qui n'a pas lieu en général. D est fausse, car $\pi$ est bien un état stable. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « oscille et ne converge pas en général ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Comme $\sum_i\deg(i)=2|E|$, on a $\sum_i\pi_i=\frac{1}{2|E|}\sum_i\deg(i)=1$ : A est vraie. Les degrés sont positifs ou nuls, donc $\pi_i\ge 0$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si le graphe est $k$-régulier à $r$ sommets, alors $\deg(i)=k$ pour tout $i$ et $2|E|=kr$, donc
$$\pi_i=\frac{k}{kr}=\frac1r$$
pour tout sommet $i$ : C est vraie.

**Étape 3 — Réfuter la proposition D.**
Sur un graphe biparti, la vérification $\pi A=\pi$ reste valable : $\pi$ est un état stable, même si la distribution ne converge pas vers lui. D est fausse. Seules A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sum_i \pi_i=1$ car la somme des degrés vaut $2|E|$. », la proposition B : « $\pi_i\ge 0$ pour tout sommet $i$. » et la proposition C : « Si le graphe est $k$-régulier à $r$ sommets, alors $\pi_i=\frac1r$ pour tout sommet $i$. ».`,
    r`**Étape 1 — Décrire le cube.**
Le graphe cube $Q_3$ a $8$ sommets, tous de degré $3$ : il est $3$-régulier. Son nombre d'arêtes est $|E|=\frac{3\times 8}{2}=12$.

**Étape 2 — Calculer $\pi_1$.**
La formule $\pi_i=\frac{\deg(i)}{2|E|}$ donne
$$\pi_1=\frac{3}{2\times 12}=\frac{3}{24}=\frac18=0{,}125.$$
On retrouve aussi $\frac1r=\frac18$, car le graphe est régulier.

**Étape 3 — Préciser le comportement.**
Le cube est biparti : la loi $\pi$ est bien stable, mais la distribution oscille et ne converge pas vers $\pi$ en général. La valeur de l'état stable n'en est pas moins $\frac18$.

> **Conclusion.** La probabilité stationnaire d'un sommet du cube vaut $\boxed{\frac{1}{8}}$.`,
    r`**Étape 1 — Écrire la formule générale.**
Pour un graphe connexe non biparti, l'état stable de la marche aléatoire simple est $\pi_i=\frac{\deg(i)}{2|E|}$.

**Étape 2 — Utiliser la régularité.**
Ici tous les degrés valent $k$, donc la somme des degrés vaut $kr=2|E|$. Ainsi
$$\pi_i=\frac{k}{kr}=\frac1r.$$

**Étape 3 — Vérifier.**
La somme des $r$ probabilités vaut $r\times\frac1r=1$, et $\pi_i\ge 0$ : c'est la loi uniforme sur les $r$ sommets.

> **Conclusion.** La probabilité stationnaire d'un sommet est $\boxed{1/r}$.`,
    r`**Étape 1 — Relever les degrés.**
Le sommet $1$ est relié à $2$, à $4$ (côtés du cycle) et à $3$ (diagonale) : $\deg(1)=3$. De même $\deg(3)=3$. Les sommets $2$ et $4$ sont reliés à $1$ et à $3$ : $\deg(2)=\deg(4)=2$.

**Étape 2 — Compter les arêtes.**
Le cycle fournit $4$ arêtes et la diagonale $1-3$ en ajoute $1$ : $|E|=5$. On vérifie que $3+2+3+2=10=2|E|$.

**Étape 3 — Calculer $\pi_1$.**
Le graphe est connexe et contient les triangles $1-2-3$ et $1-3-4$ : il est non biparti. Donc
$$\pi_1=\frac{\deg(1)}{2|E|}=\frac{3}{10}=0{,}3.$$

> **Conclusion.** La probabilité stationnaire du sommet $1$ vaut $\boxed{\frac{3}{10}}$.`,
    r`**Étape 1 — Identifier le graphe.**
Un graphe connexe $2$-régulier est un cycle : chaque sommet a exactement deux voisins, et la connexité impose que le graphe soit un seul cycle. À $5$ sommets, c'est donc $C_5$.

**Étape 2 — Appliquer le cours.**
Le cycle $C_5$ est non biparti (longueur impaire) et $2$-régulier. La marche aléatoire simple converge donc vers son unique état stable, qui est la loi uniforme : $\pi_i=\frac15$ pour chaque sommet.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : comme tous les degrés sont égaux, la loi proportionnelle aux degrés est uniforme. C est fausse car $C_5$ n'est pas biparti. D est absurde : la loi limite est répartie sur les cinq sommets.

> **Conclusion.** La bonne réponse est la proposition A : « la loi uniforme sur les $5$ sommets ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La loi $\pi_i=\frac{\deg(i)}{2|E|}$ vérifie $\pi A=\pi$ pour tout graphe connexe, biparti ou non : c'est un état stable. A est vraie.

**Étape 2 — Étudier les propositions B et C.**
B est fausse : sur un graphe biparti, la distribution oscille en général et ne converge pas vers $\pi$ depuis toute distribution initiale. C est vraie : chaque pas change de classe, ce qui empêche la convergence en général, par exemple sur $C_4$ depuis un sommet.

**Étape 3 — Vérifier la proposition D.**
Si $G$ est $k$-régulier à $r$ sommets, alors $\pi_i=\frac{k}{kr}=\frac1r$ : la loi $\pi$ est la loi uniforme. D est vraie. Seules A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\pi_i=\frac{\deg(i)}{2|E|}$ est un état stable de la matrice de transition. », la proposition C : « Partant d'un sommet, la marche change de classe à chaque pas, ce qui empêche la convergence en général. » et la proposition D : « Si de plus $G$ est $k$-régulier, alors $\pi$ est la loi uniforme sur les sommets. ».`,
    r`**Étape 1 — Relever les degrés.**
Le sommet $1$ est relié à $2$, à $4$ (cycle) et au centre $5$ : $\deg(1)=3$. De même $\deg(2)=\deg(3)=\deg(4)=3$. Le centre $5$ est relié aux quatre sommets du cycle : $\deg(5)=4$.

**Étape 2 — Compter les arêtes.**
Le cycle fournit $4$ arêtes et le centre en ajoute $4$ : $|E|=8$. On vérifie que $4\times 3+4=16=2|E|$.

**Étape 3 — Calculer $\pi_1$.**
Le graphe est connexe et contient des triangles, par exemple $1-2-5-1$ : il est non biparti. Donc
$$\pi_1=\frac{\deg(1)}{2|E|}=\frac{3}{16}=0{,}1875.$$

> **Conclusion.** La probabilité stationnaire du sommet $1$ vaut $\boxed{\frac{3}{16}}$.`,
    r`**Étape 1 — Réfuter la proposition A.**
A est fausse : sur un graphe biparti connexe, la loi $\pi_i=\frac{\deg(i)}{2|E|}$ est encore un état stable, comme le montre le calcul $\pi A=\pi$.

**Étape 2 — Réfuter les propositions B et C.**
B est fausse : sur un graphe biparti, la distribution oscille et ne converge pas en général. C est fausse : la loi uniforme n'est l'état stable que si le graphe est régulier ; en général l'état stable est proportionnel aux degrés.

**Étape 3 — Vérifier la proposition D.**
D est vraie : c'est le théorème du cours pour la marche aléatoire simple. Si $G$ est connexe et non biparti, la matrice est primitive et la marche converge vers l'unique état stable $\pi_i=\frac{\deg(i)}{2|E|}$ pour toute distribution initiale.

> **Conclusion.** La bonne réponse est la proposition D : « Si $G$ est non biparti, la marche aléatoire simple converge vers l'état stable $\pi_i=\frac{\deg(i)}{2|E|}$ pour toute distribution initiale ».`,
  ],
  "exp-graphes-markov-p9-s0": [
    r`**Étape 1 — Appliquer la formule de la somme des degrés.**
Dans tout graphe non orienté, la somme des degrés vaut $2\lvert E\rvert$, où $\lvert E\rvert$ est le nombre d'arêtes. Ici $\lvert E\rvert=5$, donc
$$\sum_v \deg(v)=2\times 5=10.$$

**Étape 2 — Tenir compte de la boucle.**
La boucle sur le sommet $1$ contribue pour $2$ au degré de ce sommet (on entre et on sort par la même arête) : elle est comptée deux fois dans la somme des degrés, comme toute arête. La présence de cette boucle ne change donc pas la formule $\sum_v \deg(v)=2\lvert E\rvert$. Les valeurs $5$ et $11$ viennent d'une erreur de comptage de la boucle, et $20$ d'un doublement abusif.

> **Conclusion.** La bonne réponse est la proposition C : « $10$ »`,
    r`**Étape 1 — Relire la convention de la matrice de transition.**
Le coefficient $a_{ij}$ est la probabilité d'aller de l'état $i$ vers l'état $j$ en une étape : la ligne $i$ décrit les destinations possibles à partir de l'état $i$. Rester dans l'état $2$ correspond donc au coefficient diagonal $a_{22}$.

**Étape 2 — Lire le coefficient dans la matrice.**
Dans $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}1 & 0{,}9 \end{pmatrix}$, la deuxième ligne est $\begin{pmatrix} 0{,}1 & 0{,}9 \end{pmatrix}$. On lit $a_{22}=0{,}9$. On vérifie que la ligne $2$ somme bien à $0{,}1+0{,}9=1$, et que $a_{21}=0{,}1$ est la probabilité d'aller de $2$ vers $1$.

**Étape 3 — Conclure.**
La probabilité de rester dans l'état $2$ vaut $0{,}9$.

> **Conclusion.** La probabilité cherchée est $\boxed{0.9}$.`,
    r`**Étape 1 — Utiliser la formule de la somme des degrés.**
Pour tout graphe non orienté, $\sum_v \deg(v)=2\lvert E\rvert$. Le membre de droite est un nombre pair, donc la somme des degrés est paire.

**Étape 2 — Raisonner modulo $2$.**
Modulo $2$, un sommet de degré pair contribue pour $0$ et un sommet de degré impair contribue pour $1$. La somme des degrés est donc congrue au nombre de sommets de degré impair modulo $2$. Comme cette somme est paire, le nombre de sommets de degré impair est pair. Par exemple, un graphe à trois sommets de degrés $3,2,1$ est impossible.

**Étape 3 — Répondre.**
Le nombre de sommets de degré impair est toujours pair.

> **Conclusion.** La réponse est « pair » : dans tout graphe non orienté, le nombre de sommets de degré impair est pair.`,
    r`**Étape 1 — Calculer la somme de la première colonne.**
La première colonne de $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ est $\begin{pmatrix} 0{,}8 \\ 0{,}3 \end{pmatrix}$. Sa somme vaut
$$0{,}8+0{,}3=1{,}1.$$

**Étape 2 — Distinguer lignes et colonnes.**
La matrice est bien une matrice de transition : ses lignes somment à $1$ ($0{,}8+0{,}2=1$ et $0{,}3+0{,}7=1$). En revanche, ses colonnes ne somment pas à $1$ en général : la première vaut $1{,}1$ et la seconde $0{,}2+0{,}7=0{,}9$. Les valeurs $0{,}8$ et $0{,}9$ sont des coefficients isolés, et $1$ est la somme d'une ligne.

**Étape 3 — Conclure.**
La somme de la première colonne vaut $1{,}1$.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}1$ »`,
    r`**Étape 1 — Sommer les degrés.**
On additionne les degrés donnés : $3+2+1+2=8$. Cette somme compte chaque arête deux fois, une fois à chacune de ses extrémités.

**Étape 2 — Diviser par $2$.**
On a donc $2\lvert E\rvert=8$, soit
$$\lvert E\rvert=\frac{8}{2}=4.$$
Le graphe est réalisable : par exemple, un sommet relié à trois autres, deux arêtes entre les autres sommets de façon à donner les degrés $2,1,2$ convient.

**Étape 3 — Conclure.**
Le graphe possède $4$ arêtes.

> **Conclusion.** Le nombre d'arêtes est $\boxed{4}$.`,
    r`**Étape 1 — Interpréter la convention.**
La matrice $M$ est définie par $m_{ij}=$ nombre d'arcs de $i$ vers $j$ : la ligne $i$ donne les départs du sommet $i$. Par le produit matriciel,
$$(M^2)_{ij}=\sum_{k=1}^{r} m_{ik}m_{kj}.$$
Chaque terme $m_{ik}m_{kj}$ compte les façons d'aller de $i$ à $j$ en passant par le sommet intermédiaire $k$, c'est-à-dire les chemins de longueur $2$ de $i$ vers $j$. La somme sur $k$ compte donc tous ces chemins. La proposition A est vraie.

**Étape 2 — Éliminer les autres propositions.**
B décrit $(M^2)_{ji}$ (chemins de $j$ vers $i$), pas $(M^2)_{ij}$ : inverser l'ordre des indices revient à transposer la convention. C est faux : le nombre d'arêtes entre $i$ et $j$ est $m_{ij}$ lui-même (pour un graphe simple), pas un coefficient de $M^2$. D est faux : le degré entrant de $j$ est $\sum_i m_{ij}$, pas un coefficient de $M^2$ dépendant de $i$.

**Étape 3 — Conclure.**
Le coefficient $(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$.

> **Conclusion.** La bonne réponse est la proposition A : « $(M^2)_{ij}$ compte les chemins de longueur $2$ de $i$ vers $j$ »`,
    r`**Étape 1 — Lire les arcs de la matrice.**
La matrice $M=\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ indique les arcs $1\to 2$, $1\to 3$, $2\to 3$ et $3\to 1$. Le coefficient $(M^2)_{13}$ est le produit de la ligne $1$ de $M$ par la colonne $3$ de $M$.

**Étape 2 — Calculer le coefficient.**
La ligne $1$ est $\begin{pmatrix} 0 & 1 & 1 \end{pmatrix}$ et la colonne $3$ est $\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$. Ainsi
$$(M^2)_{13}=0\times 1+1\times 1+1\times 0=1.$$

**Étape 3 — Interpréter.**
Le seul chemin de longueur $2$ allant de $1$ à $3$ est $1\to 2\to 3$ : en passant par $3$ dès la première étape, on arrive ensuite en $1$ et non en $3$. Le coefficient vaut donc bien $1$.

> **Conclusion.** Le nombre de chemins de longueur $2$ de $1$ vers $3$ est $\boxed{1}$.`,
    r`**Étape 1 — Multiplier les probabilités le long du chemin.**
Pour suivre exactement le chemin $1\to 2\to 3$, il faut d'abord aller de $1$ à $2$, puis de $2$ à $3$. Ces deux étapes sont indépendantes conditionnellement à l'état courant, donc on multiplie leurs probabilités :
$$a_{12}\times a_{23}=0{,}5\times 0{,}5=0{,}25.$$

**Étape 2 — Relier au produit matriciel.**
On retrouve ce résultat avec
$$(A^2)_{13}=a_{11}a_{13}+a_{12}a_{23}+a_{13}a_{33}=0\times 0{,}5+0{,}5\times 0{,}5+0{,}5\times 0=0{,}25.$$
Ici un seul chemin de longueur $2$ relie $1$ à $3$. Si plusieurs chemins disjoints reliaient $1$ à $3$, on additionnerait leurs probabilités.

**Étape 3 — Conclure.**
La probabilité du chemin $1\to 2\to 3$ vaut $0{,}25$.

> **Conclusion.** La probabilité cherchée est $\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler ce qu'est un graphe biparti.**
Un graphe est biparti lorsque ses sommets peuvent être répartis en deux classes telles que chaque arête relie un sommet de la première classe à un sommet de la seconde. Cette définition ne dit rien sur la connexité du graphe.

**Étape 2 — Donner un contre-exemple.**
Le cycle $C_4$ est biparti : ses sommets se répartissent en $\{1,3\}$ et $\{2,4\}$, et chaque arête relie une classe à l'autre. Pourtant $C_4$ est un graphe connexe, puisqu'on peut aller de n'importe quel sommet à n'importe quel autre en suivant le cycle. Un graphe biparti peut donc être connexe ; à l'inverse, un graphe non connexe n'est pas forcément biparti.

**Étape 3 — Répondre.**
Un graphe biparti n'est pas nécessairement non connexe.

> **Conclusion.** La réponse est « non » : un graphe biparti peut être connexe, comme le cycle $C_4$.`,
    r`**Étape 1 — Vérifier les lignes.**
Première ligne : $0{,}8+0{,}2=1$. Deuxième ligne : $0{,}3+0{,}7=1$. Chaque ligne de $A$ a donc pour somme $1$ : $A$ est bien une matrice de transition. La proposition A est vraie et B est fausse.

**Étape 2 — Vérifier la première colonne.**
La première colonne vaut $0{,}8+0{,}3=1{,}1\ne 1$ : ses coefficients ne somment pas à $1$. La proposition C est vraie. Cet exemple illustre le piège qui consiste à vérifier les colonnes au lieu des lignes.

**Étape 3 — Lire le coefficient $a_{12}$.**
Le coefficient $a_{12}=0{,}2$ se trouve ligne $1$, colonne $2$ : c'est la probabilité d'aller de l'état $1$ vers l'état $2$ en une étape. La proposition D est vraie. À ne pas confondre avec $a_{21}=0{,}3$, qui est la probabilité de la transition inverse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « chaque ligne de $A$ a pour somme $1$ », la proposition C : « la première colonne de $A$ a pour somme $1{,}1$ » et la proposition D : « $a_{12}=0{,}2$ est la probabilité d'aller de l'état $1$ vers l'état $2$ en une étape »`,
    r`**Étape 1 — Respecter le format des distributions.**
Les distributions $P_n$ sont des matrices lignes : $P_n=\begin{pmatrix} p_{n,1} & \cdots & p_{n,r} \end{pmatrix}$. La formule de transition est $P_{n+1}=P_nA$, produit à droite par la matrice de transition (les dimensions sont compatibles : $1\times r$ fois $r\times r$). La proposition B est correcte.

**Étape 2 — Éliminer les autres écritures.**
A est fausse : $AP_n$ n'a pas de sens pour une matrice ligne, et si l'on transpose la distribution, ce serait $P_{n+1}^{\mathsf{T}}=A^{\mathsf{T}}P_n^{\mathsf{T}}$ et non $AP_n$. C est fausse : $P_0A^n$ vaut $P_n$, pas $P_{n+1}$. D est fausse : $A^nP_0$ n'est pas défini pour une distribution ligne.

**Étape 3 — Retenir la formule itérée.**
Par récurrence, $P_n=P_0A^n$ pour tout $n\ge 0$. On retient donc $P_{n+1}=P_nA$.

> **Conclusion.** La bonne réponse est la proposition B : « $P_{n+1}=P_nA$ »`,
    r`**Étape 1 — Dénombrer les chemins simples.**
Un chemin simple de longueur $2$ partant du sommet $1$ s'écrit $1\to a\to b$, où $a$ et $b$ sont deux sommets distincts de $1$ et distincts entre eux. Dans $K_4$, il y a $3$ choix pour $a$ parmi les trois autres sommets, puis $2$ choix pour $b$ parmi les deux sommets restants (différents de $1$ et de $a$). On obtient
$$3\times 2=6$$
chemins simples.

**Étape 2 — Comparer avec les chemins quelconques.**
Le coefficient $\sum_j (M^2)_{1j}$ compterait tous les chemins de longueur $2$ partant de $1$, y compris ceux qui reviennent en $1$ du type $1\to a\to 1$. Il y en aurait $3\times 3=9$. Les chemins simples en excluent $3$, ce qui laisse bien $6$.

**Étape 3 — Conclure.**
Il y a $6$ chemins simples de longueur $2$ partant de $1$.

> **Conclusion.** Le nombre de chemins simples cherché est $\boxed{6}$.`,
    r`**Étape 1 — Identifier la puissance nulle.**
Par convention, pour toute matrice d'adjacence $M$, on pose $M^0=I_r$, la matrice identité d'ordre $r$ : son coefficient $(i,j)$ vaut $1$ si $i=j$ et $0$ si $i\ne j$. Ce coefficient compte les chemins de longueur $0$ : un chemin vide de $i$ vers $i$, aucun chemin de $i$ vers $j$ si $i\ne j$.

**Étape 2 — Lire le coefficient demandé.**
Ici $r=3$ et l'on demande $(M^0)_{13}$, avec $1\ne 3$. On a donc $(M^0)_{13}=0$. Attention à ne pas confondre avec $M^1$ ou avec un coefficient de $M^3$ : le calcul de $M$ lui-même est inutile pour cette question.

**Étape 3 — Conclure.**
Le coefficient $(M^0)_{13}$ vaut $0$.

> **Conclusion.** On a $(M^0)_{13}=\boxed{0}$.`,
    r`**Étape 1 — Calculer les premières distributions.**
Avec $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$ et $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ :
$$P_1=P_0A=\begin{pmatrix} 0 & 1 \end{pmatrix}, \qquad P_2=P_1A=\begin{pmatrix} 1 & 0 \end{pmatrix}=P_0.$$
La suite est donc périodique de période $2$ : $P_n=\begin{pmatrix} 1 & 0 \end{pmatrix}$ pour $n$ pair et $P_n=\begin{pmatrix} 0 & 1 \end{pmatrix}$ pour $n$ impair.

**Étape 2 — Vérifier l'état stable.**
L'état $P_*=\begin{pmatrix} \frac12 & \frac12 \end{pmatrix}$ vérifie bien $P_*A=P_*$, et c'est l'unique état stable. Mais la suite issue de $P_0$ ne s'approche jamais de $P_*$ : elle alterne entre deux distributions distinctes. L'hypothèse du théorème de convergence manque (aucune puissance de $A$ n'est à coefficients strictement positifs). La proposition B est correcte.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : la suite ne converge pas. C est fausse : elle ne finit pas par converger vers $P_0$, elle oscille indéfiniment. D est fausse : $P_*$ est un état stable.

> **Conclusion.** La bonne réponse est la proposition B : « la suite alterne entre $\begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 1 \end{pmatrix}$ »`,
    r`**Étape 1 — Analyser la première erreur.**
La probabilité d'un chemin est le produit des probabilités de ses arcs, pas leur somme. Par exemple, suivre $1\to 2\to 3$ a pour probabilité $a_{12}a_{23}$, et non $a_{12}+a_{23}$. La proposition A décrit donc bien une erreur fréquente.

**Étape 2 — Analyser les deux autres erreurs.**
La proposition C est une erreur : les $r$ équations de $PA=P$ sont redondantes ; en les gardant toutes en plus de $\sum_i p_i=1$, on introduit une équation de trop et l'on aboutit à des calculs inutiles ou à des contradictions. Il faut n'en garder que $r-1$ et ajouter la normalisation. La proposition D est une erreur : un état stable est un état probabiliste, ses coefficients doivent être dans $[0,1]$.

**Étape 3 — Écarter la bonne pratique.**
La proposition B est au contraire la méthode correcte : la condition $\sum_i p_i=1$ est indispensable pour sélectionner l'unique état probabiliste parmi les solutions proportionnelles de $PA=P$. Ce n'est pas une erreur.

> **Conclusion.** Les bonnes réponses sont la proposition A : « additionner les probabilités le long d'un chemin au lieu de les multiplier », la proposition C : « résoudre les $r$ équations de $PA=P$ en les complétant par la condition $\sum_i p_i=1$ » et la proposition D : « oublier de vérifier que les coefficients d'un état stable appartiennent à $[0,1]$ »`,
    r`**Étape 1 — Exploiter la symétrie de la matrice.**
La matrice $A=\begin{pmatrix} \frac{11}{12} & \frac{1}{12} & 0 \\ \frac12 & 0 & \frac12 \\ 0 & \frac{1}{12} & \frac{11}{12} \end{pmatrix}$ est inchangée si l'on échange les états $1$ et $3$ (et les lignes et colonnes correspondantes). L'état stable, qui est unique, vérifie donc $p_1=p_3$. Notons $p=p_1=p_3$ et $p_2=1-2p$.

**Étape 2 — Écrire l'équation de la première coordonnée.**
La première colonne de $A$ est $\begin{pmatrix} \frac{11}{12} \\ \frac12 \\ 0 \end{pmatrix}$. La condition $(PA)_1=p_1$ donne
$$\frac{11}{12}p_1+\frac12p_2=p_1 \quad\Longleftrightarrow\quad \frac12p_2=\frac{1}{12}p_1 \quad\Longleftrightarrow\quad p_1=6p_2.$$

**Étape 3 — Normaliser sans arrondir.**
Comme $p_1=p_3$, la somme vaut $p_1+p_2+p_3=6p_2+p_2+6p_2=13p_2$. Elle est égale à $1$, donc $p_2=\frac{1}{13}$ et $p_1=p_3=\frac{6}{13}$. On vérifie la deuxième coordonnée : $(PA)_2=\frac{1}{12}\times\frac{6}{13}+0+\frac{1}{12}\times\frac{6}{13}=\frac{12}{156}=\frac{1}{13}=p_2$.

**Étape 4 — Conclure avec la valeur exacte.**
On conserve la fraction exacte $\frac{6}{13}$ plutôt qu'une valeur arrondie, puis on vérifie que sa somme avec les deux autres coefficients vaut $1$.

> **Conclusion.** On a $p_1=\boxed{\frac{6}{13}}$.`,
    r`**Étape 1 — Étudier l'unicité de l'état stable.**
La proposition A est fausse : $I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ vérifie $PI_2=P$ pour tout état probabiliste $P=\begin{pmatrix} p & 1-p \end{pmatrix}$. La matrice $I_2$ possède donc une infinité d'états stables, ce qui rend la proposition C vraie.

**Étape 2 — Séparer état stable et limite.**
La proposition B est fausse : la matrice $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ possède l'unique état stable $P_*=\begin{pmatrix} \frac12 & \frac12 \end{pmatrix}$, mais depuis $\begin{pmatrix} 1 & 0 \end{pmatrix}$ la suite alterne sans converger vers $P_*$. L'existence d'un état stable ne garantit donc pas la convergence.

**Étape 3 — Distinguer biparti et non connexe.**
La proposition D est vraie : le cycle $C_4$ est biparti (classes $\{1,3\}$ et $\{2,4\}$) et pourtant connexe. Bipartition et non-connexité sont deux notions différentes.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $I_2$ possède une infinité d'états stables » et la proposition D : « un graphe biparti peut être connexe »`,
    r`**Étape 1 — Décomposer selon le sommet intermédiaire.**
Le coefficient $(A^2)_{11}$ se calcule en sommant sur le sommet intermédiaire $k$ :
$$(A^2)_{11}=a_{11}a_{11}+a_{12}a_{21}+a_{13}a_{31}.$$
Chaque terme est le produit des probabilités le long d'un chemin de longueur $2$ revenant en $1$.

**Étape 2 — Calculer chaque terme.**
La ligne $1$ de $A$ est $\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \end{pmatrix}$ et la colonne $1$ est $\begin{pmatrix} 0{,}2 \\ 0{,}1 \\ 0{,}4 \end{pmatrix}$. Donc
$$(A^2)_{11}=0{,}2\times 0{,}2+0{,}5\times 0{,}1+0{,}3\times 0{,}4=0{,}04+0{,}05+0{,}12=0{,}21.$$

**Étape 3 — Interpréter et écarter les distracteurs.**
Les trois chemins $1\to 1\to 1$, $1\to 2\to 1$ et $1\to 3\to 1$ sont disjoints : on additionne leurs probabilités. $0{,}04$ n'est que le premier terme, $0{,}19$ provient d'une somme inexacte, et $0{,}9$ additionne les probabilités de trois chemins sans les multiplier (on obtient d'ailleurs $0{,}9$ aussi par $0{,}2+0{,}5+0{,}3$).

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}21$ »`,
    r`**Étape 1 — Sommer les degrés.**
Chacun des $n$ sommets a pour degré $3$, donc la somme des degrés vaut
$$\sum_v \deg(v)=3n.$$
Dans un graphe non orienté, chaque arête est comptée deux fois dans cette somme (une fois à chacune de ses extrémités).

**Étape 2 — En déduire le nombre d'arêtes.**
On a donc $2\lvert E\rvert=3n$, soit
$$\lvert E\rvert=\frac{3n}{2}.$$
Pour un graphe simple, cette quantité doit être un entier : un graphe cubique n'existe que si $n$ est pair (par exemple $n=4$ donne $K_4$ et $6$ arêtes, $n=6$ donne le graphe de l'octaèdre ou le prisme triangulaire et $9$ arêtes).

**Étape 3 — Conclure.**
Le nombre d'arêtes s'écrit $\frac{3n}{2}$.

> **Conclusion.** On a $\lvert E\rvert=\boxed{3n/2}$.`,
    r`**Étape 1 — Utiliser la parité de la somme des degrés.**
Pour tout graphe non orienté, $\sum_v \deg(v)=2\lvert E\rvert$ est un nombre pair.

**Étape 2 — Raisonner modulo $2$.**
Modulo $2$, les sommets de degré pair contribuent pour $0$ et les sommets de degré impair pour $1$. Le nombre de sommets de degré impair a donc la même parité que la somme des degrés, qui est paire. Ce nombre est nécessairement pair : il peut valoir $0, 2, 4, \ldots$, mais jamais $3$.

**Étape 3 — Répondre.**
Un graphe non orienté ne peut pas posséder exactement trois sommets de degré impair.

> **Conclusion.** La réponse est « impossible » : le nombre de sommets de degré impair est toujours pair.`,
  ],
  "exp-markov-methodes-s0": [
    r`**Étape 1 — Identifier le rôle des lignes.**
La ligne $i$ de la matrice de transition donne les probabilités de partir de l'état $E_i$ : la première ligne correspond aux départs de $M$, la seconde à ceux de $P$.

**Étape 2 — Écrire chaque ligne.**
Depuis $M$ : rester en $M$ vaut $0{,}9$, passer en $P$ vaut $0{,}1$, d'où la ligne $(0{,}9\ ;\ 0{,}1)$. Depuis $P$ : passer en $M$ vaut $0{,}55$, rester en $P$ vaut $0{,}45$, d'où la ligne $(0{,}55\ ;\ 0{,}45)$. Ainsi $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}55&0{,}45\end{pmatrix}$.

**Étape 3 — Contrôler et écarter les distracteurs.**
Chaque ligne somme à $1$. La proposition A est la transposée (départs en colonnes) ; C et D permutent ou inversent les coefficients.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix}0{,}9&0{,}1\\ 0{,}55&0{,}45\end{pmatrix}$ ».`,
    r`**Étape 1 — Rappeler la propriété des lignes.**
Dans une matrice de transition, les coefficients sont positifs ou nuls et la somme des coefficients de chaque ligne vaut $1$, car la ligne $i$ décrit toutes les destinations possibles à partir de l'état $E_i$.

**Étape 2 — Appliquer à la deuxième ligne.**
La deuxième ligne de $A$ est $(x\ \ 0{,}25)$. On doit donc avoir
$$x+0{,}25=1.$$
On en déduit $x=1-0{,}25=0{,}75$.

**Étape 3 — Vérifier.**
La première ligne somme bien à $1$ : $0{,}65+0{,}35=1$. De plus $x=0{,}75\ge 0$, donc la matrice est bien une matrice de transition.

> **Conclusion.** On obtient $x=\boxed{0.75}$.`,
    r`**Étape 1 — Relire la définition du graphe probabiliste.**
Une chaîne de Markov se représente par un graphe orienté dont les sommets sont les états $E_1,\dots,E_r$. Le poids de l'arc $E_i\to E_j$ est la probabilité conditionnelle $p_{ij}$ de passer de $E_i$ à $E_j$ en une étape, c'est-à-dire la probabilité d'atteindre $E_j$ sachant que l'on se trouve en $E_i$.

**Étape 2 — Faire le lien avec la matrice.**
La matrice de transition $A$ est définie par $a_{ij}=p_{ij}$ : le coefficient $a_{ij}$ est donc exactement le poids de l'arc $E_i\to E_j$.

**Étape 3 — Conclure sur le mot attendu.**
Le mot qui complète la phrase est l'adjectif « conditionnelle », car la probabilité de la transition dépend de l'état de départ.

> **Conclusion.** La réponse attendue est « conditionnelle ».`,
    r`**Étape 1 — Utiliser la somme de la première ligne.**
Dans la matrice de transition, la ligne associée à l'état $E_1$ contient la probabilité de rester en $E_1$, notée $a_{11}$, et la probabilité de passer en $E_2$, égale à $a$. La somme de ces deux coefficients vaut $1$ :
$$a_{11}+a=1.$$

**Étape 2 — Isoler $a_{11}$.**
On soustrait $a$ aux deux membres : $a_{11}=1-a$.

**Étape 3 — Vérifier.**
Pour $a=0{,}3$, on obtient $a_{11}=0{,}7$ et la ligne $(0{,}7\ ;\ 0{,}3)$ somme bien à $1$. Pour $a=1$, on trouve $a_{11}=0$, ce qui est cohérent. La seconde ligne n'intervient pas dans ce calcul.

> **Conclusion.** On obtient $a_{11}=\boxed{1-a}$, soit [code]1-a[/code].`,
    r`**Étape 1 — Retenir ligne de départ et colonne d'arrivée.**
Le coefficient $a_{ij}$ se lit à la ligne $i$ (départ $E_i$) et à la colonne $j$ (arrivée $E_j$). Dans la matrice $A$, on lit $a_{12}=0{,}2$, $a_{21}=0{,}1$, $a_{32}=0{,}1$ et $a_{33}=0{,}5$.

**Étape 2 — Tester chaque affirmation.**
A est fausse : $0{,}1=a_{21}$ est la probabilité de passer de $E_2$ à $E_1$, pas de $E_1$ à $E_2$. B est fausse : passer de $E_3$ à $E_2$ a pour probabilité $a_{32}=0{,}1$, tandis que $0{,}5=a_{33}$. C est fausse : la première colonne vaut $(0{,}6\ ;\ 0{,}1\ ;\ 0{,}4)$ et sa somme vaut $1{,}1$, pas $1$.

**Étape 3 — Valider la dernière proposition.**
Rester en $E_3$ en une étape correspond au coefficient $a_{33}$, qui vaut bien $0{,}5$ : la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « La probabilité de rester en $E_3$ en une étape est $0{,}5$. »`,
    r`**Étape 1 — Traduire la situation en état probabiliste.**
La répartition initiale donne $P_0=(0{,}3\ \ 0{,}7)$, la première coordonnée correspondant à l'état $C$. La matrice de transition est $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}1&0{,}9\end{pmatrix}$.

**Étape 2 — Calculer $P_1=P_0A$.**
La probabilité d'être en $C$ à la semaine suivante est le produit de $P_0$ par la première colonne de $A$ :
$$p_1=0{,}3\times0{,}8+0{,}7\times0{,}1=0{,}24+0{,}07=0{,}31.$$

**Étape 3 — Vérifier la cohérence.**
La probabilité complémentaire d'être en $V$ vaut $0{,}3\times0{,}2+0{,}7\times0{,}9=0{,}06+0{,}63=0{,}69$, et $0{,}31+0{,}69=1$.

> **Conclusion.** La probabilité cherchée est $\boxed{0.31}$.`,
    r`**Étape 1 — Justifier les propositions A et B.**
La matrice est formée de probabilités : ses coefficients sont positifs ou nuls, A est vraie. La ligne $i$ décrit les destinations possibles depuis $E_i$ : la somme de ses coefficients vaut $1$, donc B est vraie.

**Étape 2 — Écarter la proposition C.**
Les colonnes ne somment pas forcément à $1$ : pour $A=\begin{pmatrix}0{,}9&0{,}1\\ 0{,}4&0{,}6\end{pmatrix}$, la première colonne somme à $1{,}3$. C est fausse.

**Étape 3 — Justifier la proposition D.**
L'état probabiliste $P_n$ est une matrice ligne : ses coefficients sont les probabilités des états, de somme $1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A, B et D : « Les coefficients de $A$ sont tous positifs ou nuls. », « La somme des coefficients de chaque ligne de $A$ vaut $1$. » et « Les coefficients de l'état probabiliste $P_n$ somment à $1$. ».`,
    r`**Étape 1 — Écrire la condition sur la première ligne.**
La ligne $1$ de la matrice de transition contient les probabilités de rester en $E_1$ (soit $a_{11}$), d'aller en $E_2$ (soit $a$) et d'aller en $E_3$ (soit $2a$). Sa somme doit valoir $1$ :
$$a_{11}+a+2a=1.$$

**Étape 2 — Isoler $a_{11}$.**
On regroupe les termes en $a$ : $a_{11}+3a=1$, donc $a_{11}=1-3a$.

**Étape 3 — Vérifier.**
Pour $a=0{,}2$, on obtient $a_{11}=0{,}4$, et la ligne $(0{,}4\ ;\ 0{,}2\ ;\ 0{,}4)$ somme bien à $1$. Pour $a=1/3$, $a_{11}=0$, ce qui reste acceptable.

> **Conclusion.** On obtient $a_{11}=\boxed{1-3a}$, soit [code]1-3*a[/code].`,
    r`**Étape 1 — Rappeler les deux conditions.**
Une matrice $2\times2$ est une matrice de transition si et seulement si tous ses coefficients sont positifs ou nuls et si la somme de chaque ligne vaut $1$.

**Étape 2 — Tester les quatre propositions.**
A : la première ligne somme à $0{,}5+0{,}4=0{,}9\neq1$, donc A est exclue. B : chaque colonne somme à $1$, mais la première ligne vaut $0{,}6+0{,}35=0{,}95\neq1$, donc B est exclue (ce sont les lignes qui doivent sommer à $1$). D : le coefficient $-0{,}2$ est négatif, donc D est exclue.

**Étape 3 — Valider C.**
Pour C, les coefficients sont positifs et $0{,}6+0{,}4=1$, $0{,}35+0{,}65=1$. La matrice C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix}0{,}6&0{,}4\\ 0{,}35&0{,}65\end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la matrice et l'état initial.**
Avec les états rangés dans l'ordre $B$ puis $V$, la matrice de transition est $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}4&0{,}6\end{pmatrix}$. Le lundi, $P_0=(0{,}2\ \ 0{,}8)$.

**Étape 2 — Calculer l'état du mardi.**
$P_1=P_0A$ donne pour la première coordonnée $p_1=0{,}2\times0{,}7+0{,}8\times0{,}4=0{,}14+0{,}32=0{,}46$. Donc $P_1=(0{,}46\ \ 0{,}54)$.

**Étape 3 — Calculer l'état du mercredi.**
$P_2=P_1A$ donne $p_2=0{,}46\times0{,}7+0{,}54\times0{,}4=0{,}322+0{,}216=0{,}538$.

> **Conclusion.** La probabilité qu'il prenne le bus le mercredi est $\boxed{0.538}$.`,
    r`**Étape 1 — Lire les coefficients utiles.**
Dans $M$, $m_{ij}$ est la probabilité de passer de l'état de la ligne $i$ à celui de la colonne $j$. On lit $m_{11}=0{,}5$, $m_{22}=0{,}6$, $m_{23}=0{,}3$ et $m_{31}=0{,}4$.

**Étape 2 — Vérifier les propositions A, B et D.**
A : de $B$ à $C$, la probabilité est $m_{23}=0{,}3$, vraie. B : rester en $A$ correspond à $m_{11}=0{,}5$, vraie. D : de $B$ à $B$, la probabilité est $m_{22}=0{,}6$, vraie.

**Étape 3 — Écarter la proposition C.**
De $C$ vers $A$, la probabilité est $m_{31}=0{,}4$ et non $0{,}2$ (qui est $m_{32}$). C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A, B et D : « La probabilité de passer de $B$ à $C$ en une étape est $0{,}3$. », « La probabilité de rester en $A$ en une étape est $0{,}5$. » et « Si le système est en $B$ à l'étape $n$, il reste en $B$ à l'étape $n+1$ avec la probabilité $0{,}6$. ».`,
    r`**Étape 1 — Écrire l'état probabiliste initial.**
On a $P_0=(0{,}5\ \ 0{,}5)$, où la première coordonnée correspond à l'état $A$ et la seconde à l'état $B$. La matrice est $M=\begin{pmatrix}0{,}6&0{,}4\\ a&1-a\end{pmatrix}$.

**Étape 2 — Calculer la probabilité d'être en B.**
La probabilité d'être en $B$ à l'étape $1$ s'obtient en multipliant $P_0$ par la deuxième colonne de $M$ :
$$p_1=0{,}5\times0{,}4+0{,}5\times(1-a)=0{,}2+0{,}5-0{,}5a=0{,}7-0{,}5a.$$

**Étape 3 — Vérifier.**
Pour $a=0{,}2$, on trouve $p_1=0{,}7-0{,}1=0{,}6$ ; la probabilité complémentaire d'être en $A$ vaut alors $0{,}5\times0{,}6+0{,}5\times0{,}2=0{,}4$, et $0{,}6+0{,}4=1$.

> **Conclusion.** On obtient $p_1=\boxed{0{,}7-0{,}5a}$, soit [code]0.7-0.5*a[/code].`,
    r`**Étape 1 — Utiliser la somme des lignes.**
Pour que $M$ soit une matrice de transition, chaque ligne doit sommer à $1$ et les coefficients doivent être positifs ou nuls. La troisième ligne $0{,}3+0{,}3+0{,}4=1$ est déjà correcte.

**Étape 2 — Calculer a puis b.**
Première ligne : $0{,}2+a+0{,}5=1$, donc $a=1-0{,}7=0{,}3$. Deuxième ligne : $0{,}4+0{,}1+b=1$, donc $b=1-0{,}5=0{,}5$.

**Étape 3 — Conclure et écarter les distracteurs.**
Le couple cherché est $(0{,}3\ ;\ 0{,}5)$, proposition A. B inverse les deux valeurs ; C donne $b=0{,}7$ en oubliant le $0{,}1$ ; D est faux car les lignes suffisent, sans état initial.

> **Conclusion.** La bonne réponse est la proposition A : « $(a\,;\,b)=(0{,}3\,;\,0{,}5)$ ».`,
    r`**Étape 1 — Déterminer le paramètre a.**
La deuxième ligne de $M$ doit sommer à $1$ : $a+0{,}4+0{,}3=1$, donc $a=0{,}3$. Les autres lignes somment déjà à $1$.

**Étape 2 — Calculer l'état probabiliste à l'étape 1.**
$P_1=P_0M$ avec $P_0=(0{,}2\ \ 0{,}5\ \ 0{,}3)$ donne :
$p_1=0{,}2\times0{,}5+0{,}5\times0{,}3+0{,}3\times0{,}1=0{,}1+0{,}15+0{,}03=0{,}28$,
$q_1=0{,}2\times0{,}3+0{,}5\times0{,}4+0{,}3\times0{,}5=0{,}06+0{,}2+0{,}15=0{,}41$,
$r_1=0{,}2\times0{,}2+0{,}5\times0{,}3+0{,}3\times0{,}4=0{,}04+0{,}15+0{,}12=0{,}31$.
Donc $P_1=(0{,}28\ \ 0{,}41\ \ 0{,}31)$, de somme $1$.

**Étape 3 — Calculer la probabilité d'être en E1 à l'étape 2.**
$p_2=0{,}28\times0{,}5+0{,}41\times0{,}3+0{,}31\times0{,}1=0{,}14+0{,}123+0{,}031=0{,}294$.

> **Conclusion.** La probabilité d'être en $E_1$ à l'étape $2$ est $\boxed{0.294}$.`,
    r`**Étape 1 — Étudier la forme des lignes.**
Première ligne : $0{,}4+0{,}6=1$. Deuxième ligne : $2a+(1-2a)=1$. Les lignes somment à $1$ pour tout $a$ ; la positivité impose $2a\ge0$ et $1-2a\ge0$, soit $0\le a\le0{,}5$ : A est vraie.

**Étape 2 — Tester les valeurs particulières.**
Pour $a=0{,}3$, $b_{22}=0{,}4$ : la probabilité de rester dans le deuxième état vaut $0{,}4$, B est vraie. Pour $a=0{,}5$, $2a=1$ et $1-2a=0$ : la deuxième ligne est $(1\ ;\ 0)$, C est vraie.

**Étape 3 — Écarter D.**
Pour $a=0{,}6$, $1-2a=-0{,}2<0$ : un coefficient est négatif, $B$ n'est pas une matrice de transition. D est fausse.

> **Conclusion.** Les propositions A, B et C sont vraies : « $B$ est une matrice de transition si et seulement si $0\le a\le 0{,}5$. », « Pour $a=0{,}3$, la probabilité de rester dans le deuxième état vaut $0{,}4$. » et « Pour $a=0{,}5$, la deuxième ligne de $B$ est $(1\ ;\ 0)$. ».`,
    r`**Étape 1 — Calculer $M^2$.**
$M^2=\begin{pmatrix}0{,}3&0{,}7\\ 0{,}6&0{,}4\end{pmatrix}\begin{pmatrix}0{,}3&0{,}7\\ 0{,}6&0{,}4\end{pmatrix}=\begin{pmatrix}0{,}3\times0{,}3+0{,}7\times0{,}6&0{,}3\times0{,}7+0{,}7\times0{,}4\\ 0{,}6\times0{,}3+0{,}4\times0{,}6&0{,}6\times0{,}7+0{,}4\times0{,}4\end{pmatrix}=\begin{pmatrix}0{,}51&0{,}49\\ 0{,}42&0{,}58\end{pmatrix}$.

**Étape 2 — Vérifier les conditions.**
Les quatre coefficients sont positifs ou nuls. De plus $0{,}51+0{,}49=1$ et $0{,}42+0{,}58=1$ : chaque ligne somme à $1$.

**Étape 3 — Interpréter.**
$M^2$ donne les probabilités de transition en deux étapes ; c'est donc bien la matrice de transition de la même chaîne observée de deux en deux étapes.

> **Conclusion.** La réponse est « oui » : $M^2$ est une matrice de transition.`,
    r`**Étape 1 — Calculer $P_1$.**
$P_0=(x\ \ 1-x)$ et $M=\begin{pmatrix}1-p&p\\ q&1-q\end{pmatrix}$. La première coordonnée de $P_1=P_0M$ vaut $x(1-p)+(1-x)q$.

**Étape 2 — Imposer $P_1=P_0$.**
Il suffit d'égaler les premières coordonnées (les sommes valant $1$) :
$$x(1-p)+(1-x)q=x.$$
En développant : $x-xp+q-xq=x$, d'où $q=x(p+q)$, puis $x=\dfrac{q}{p+q}$ puisque $p+q>0$. C'est la proposition B.

**Étape 3 — Écarter les distracteurs.**
A échange $p$ et $q$ ; C n'est vrai que si $p=q$ ; D est faux en général, par exemple pour $p=0{,}1$ et $q=0{,}9$ où $x=0{,}9\neq0{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\dfrac{q}{p+q}$ ».`,
    r`**Étape 1 — Calculer $P_1$.**
Comme $P_0=(1\ \ 0\ \ 0)$, $P_1$ est la première ligne de $M$ : $P_1=(0\ \ a\ \ 1-a)$.

**Étape 2 — Calculer $P_2$.**
En multipliant $P_1$ par les colonnes de $M$ :
$P_2=\bigl(2a(1-a)\ ;\ (1-a)^2\ ;\ a^2\bigr)$. On vérifie que la somme des trois coefficients vaut $1$.

**Étape 3 — Calculer $P_3$ et la probabilité demandée.**
La probabilité d'être en $E_1$ à l'étape $3$ est la première coordonnée de $P_2M$ :
$$(1-a)^2\times(1-a)+a^2\times a=(1-a)^3+a^3,$$
car $m_{11}=0$, $m_{21}=1-a$ et $m_{31}=a$.

**Étape 4 — Vérifier.**
Pour $a=0$ ou $a=1$, la marche est déterministe sur un cycle de longueur $3$ : le mobile revient en $E_1$ à l'étape $3$, et la formule donne bien $1$.

> **Conclusion.** La probabilité cherchée est $\boxed{a^3+(1-a)^3}$, soit [code]a^3+(1-a)^3[/code].`,
    r`**Étape 1 — Vérifier les sommes des lignes.**
Première ligne : $(1-2a)+a+a=1$. Deuxième ligne : $0+(1-b)+b=1$. Troisième ligne : $c+0+(1-c)=1$. Les lignes somment à $1$ pour tous réels $a$, $b$, $c$.

**Étape 2 — Imposer la positivité des coefficients.**
Première ligne : $a\ge0$ et $1-2a\ge0$, donc $0\le a\le0{,}5$. Deuxième ligne : $b\ge0$ et $1-b\ge0$, donc $0\le b\le1$. Troisième ligne : $c\ge0$ et $1-c\ge0$, donc $0\le c\le1$.

**Étape 3 — Conclure et écarter les distracteurs.**
La proposition A est correcte. B oublie que $1-2a$ doit être positif ou nul ; C oublie que $1-b$ et $1-c$ doivent l'être aussi (par exemple $b=2$ donne $-1$) ; D ajoute une condition fausse sur les colonnes.

> **Conclusion.** La bonne réponse est la proposition A : « $a\in[0\,;\,0{,}5]$, $b\in[0\,;\,1]$ et $c\in[0\,;\,1]$ ».`,
    r`**Étape 1 — Exprimer $P_1$ en fonction de $a$.**
Avec $P_0=(0{,}5\ \ 0{,}5)$ :
$P_1=\bigl(0{,}5\times0{,}8+0{,}5\times a\ ;\ 0{,}5\times0{,}2+0{,}5\times(1-a)\bigr)=(0{,}4+0{,}5a\ ;\ 0{,}6-0{,}5a)$.

**Étape 2 — Traduire la donnée sur $P_2$.**
La probabilité d'être en $B$ à l'étape $2$ est $0{,}2(0{,}4+0{,}5a)+(1-a)(0{,}6-0{,}5a)=0{,}5a^2-a+0{,}68$. En l'égalant à $0{,}36$ :
$$a^2-2a+0{,}64=0,$$ soit $a=0{,}4$ ou $a=1{,}6$. Comme $a\in[0\,;\,1]$, on a $a=0{,}4$.

**Étape 3 — Calculer $P_2$ puis $P_3$.**
Alors $P_1=(0{,}6\ \ 0{,}4)$ et $P_2=(0{,}64\ \ 0{,}36)$. Enfin la probabilité d'être en $B$ à l'étape $3$ vaut $0{,}64\times0{,}2+0{,}36\times0{,}6=0{,}128+0{,}216=0{,}344$.

> **Conclusion.** La probabilité d'être en $B$ à l'étape $3$ est $\boxed{0.344}$.`,
  ],
  "exp-markov-methodes-s1": [
    r`**Étape 1 — Relation de récurrence.**
La relation fondamentale d'une chaîne de Markov est $P_{n+1}=P_nA$ pour tout $n\in\mathbb{N}$ : l'état après $n+1$ étapes s'obtient en multipliant l'état après $n$ étapes par la matrice de transition $A$.

**Étape 2 — Démonstration par récurrence.**
Pour $n=0$, $P_0A^0=P_0I_2=P_0$. Si $P_n=P_0A^n$, alors $P_{n+1}=P_nA=P_0A^nA=P_0A^{n+1}$ car $A^nA=A^{n+1}$. Par principe de récurrence, $P_n=P_0A^n$ pour tout $n\in\mathbb{N}$.

**Étape 3 — Écarter les distracteurs.**
A est fausse : les étapes se multiplient, on n'ajoute pas $n$ fois $P_0A$. B est fausse : $P_0^n$ n'a pas de sens ici. D est fausse : $P_0$ est une matrice ligne, le produit $A^nP_0$ (matrice $2\times2$ par matrice $1\times2$) n'est pas défini, alors que $P_0A^n$ l'est.

> **Conclusion.** La bonne réponse est la proposition C : « $P_n = P_0 A^n$ ».`,
    r`**Étape 1 — Utiliser la trace.**
La trace de $A$ est la somme de ses coefficients diagonaux : $\operatorname{tr}(A)=0{,}65+0{,}7=1{,}35$. Pour une matrice $2\times2$, la trace est aussi la somme des valeurs propres, donc $1+\lambda=1{,}35$ et $\lambda=0{,}35$.

**Étape 2 — Contrôler par le déterminant.**
$\det(A)=0{,}65\times0{,}7-0{,}35\times0{,}3=0{,}455-0{,}105=0{,}35$. Or le déterminant est le produit des valeurs propres : $1\times\lambda=\lambda=0{,}35$. Les deux calculs concordent.

**Étape 3 — Vérifier que $1$ est bien valeur propre.**
$A-I_2=\begin{pmatrix}-0{,}35&0{,}35\\ 0{,}3&-0{,}3\end{pmatrix}$ : ses deux lignes sont proportionnelles, donc $A-I_2$ n'est pas inversible et $1$ est valeur propre. La seconde valeur propre est donc bien $0{,}35$.

> **Conclusion.** La seconde valeur propre de $A$ est $\boxed{0{,}35}$.`,
    r`**Étape 1 — Que vaut $A^0$ ?**
Pour toute matrice carrée $A$, on a $A^0=I_2$ par convention. Or $I_2=Q\begin{pmatrix}1&0\\ 0&1\end{pmatrix}Q^{-1}$ puisque $QQ^{-1}=I_2$.

**Étape 2 — Appliquer la formule à $n=0$.**
La formule $A^n=Q\begin{pmatrix}1&0\\ 0&\lambda^n\end{pmatrix}Q^{-1}$ donne, pour $n=0$, $Q\begin{pmatrix}1&0\\ 0&\lambda^0\end{pmatrix}Q^{-1}$. Pour que cette matrice soit égale à $I_2$, il faut que les deux coefficients diagonaux de la matrice centrale soient égaux à $1$, donc $\lambda^0=1$.

**Étape 3 — Cohérence pour $n=1$.**
Pour $n=1$, $\lambda^1=\lambda$ redonne $A=Q\begin{pmatrix}1&0\\ 0&\lambda\end{pmatrix}Q^{-1}$. La convention $\lambda^0=1$ assure donc le cas $n=0$ dans la formule de $P_n$ comme le démarrage de la récurrence.

> **Conclusion.** La valeur à écrire est « 1 ».`,
    r`**Étape 1 — Puissance de la matrice diagonalisée.**
$A=QDQ^{-1}$ donne $A^n=QD^nQ^{-1}$ avec $D^n=\begin{pmatrix}1&0\\ 0&\left(\frac{1}{2}\right)^n\end{pmatrix}$. Or $QD^n=\begin{pmatrix}1&\left(\frac{1}{2}\right)^n\\ 1&-\left(\frac{1}{2}\right)^n\end{pmatrix}$.

**Étape 2 — Lire le coefficient et contrôler.**
$(A^n)_{11}$ est le produit de la première ligne de $QD^n$, $\left(1 \quad \left(\frac{1}{2}\right)^n\right)$, par la première colonne de $Q^{-1}$, $\begin{pmatrix}\frac{1}{2}\\ \frac{1}{2}\end{pmatrix}$. Donc $(A^n)_{11}=\frac{1}{2}+\frac{1}{2}\left(\frac{1}{2}\right)^n$. Pour $n=0$, on obtient $1$ ; pour $n=1$, $\frac{1}{2}+\frac{1}{4}=\frac{3}{4}=(A)_{11}$.

> **Conclusion.** On obtient $(A^n)_{11}=\boxed{\frac{1}{2}+\frac{1}{2}\times\left(\frac{1}{2}\right)^n}$, soit [code]1/2+1/2*(1/2)^n[/code].`,
    r`**Étape 1 — Calculer $P_1$.**
$P_1=P_0A=(0{,}6 \quad 0{,}4)\begin{pmatrix}0{,}7&0{,}3\\ 0{,}4&0{,}6\end{pmatrix}=(0{,}6\times0{,}7+0{,}4\times0{,}4 \quad ; \quad 0{,}6\times0{,}3+0{,}4\times0{,}6)=(0{,}58 \quad 0{,}42)$.

**Étape 2 — Calculer $P_2=P_1A$.**
La première coordonnée de $P_2$ vaut $0{,}58\times0{,}7+0{,}42\times0{,}4=0{,}406+0{,}168=0{,}574$. On obtient donc $P_2=(0{,}574 \quad 0{,}426)$.

**Étape 3 — Écarter les distracteurs.**
La proposition A, $0{,}58$, est la première coordonnée de $P_1$ : elle ne correspond qu'à une seule étape. La proposition C, $0{,}426$, est la seconde coordonnée de $P_2$. La proposition D, $0{,}358$, vient de l'erreur $0{,}6\times0{,}7^2+0{,}4\times0{,}4^2=0{,}294+0{,}064=0{,}358$, qui élève les coefficients de $A$ au carré au lieu de calculer $A^2$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}574$ ».`,
    r`**Étape 1 — Calculer $P_1$.**
$P_1=(0{,}3\times0{,}9+0{,}7\times0{,}1 \quad ; \quad 0{,}3\times0{,}1+0{,}7\times0{,}9)=(0{,}34 \quad 0{,}66)$.

**Étape 2 — Calculer la première coordonnée de $P_2$.**
Elle vaut $0{,}34\times0{,}9+0{,}66\times0{,}1=0{,}306+0{,}066=0{,}372$. Ainsi $P_2=(0{,}372 \quad 0{,}628)$.

**Étape 3 — Contrôler par diagonalisation.**
La matrice $A$ est symétrique : ses vecteurs propres sont $\begin{pmatrix}1\\ 1\end{pmatrix}$ pour la valeur propre $1$ et $\begin{pmatrix}1\\ -1\end{pmatrix}$ pour $0{,}8$ (car $\operatorname{tr}(A)=1{,}8$). L'état stable est $\left(\frac{1}{2} \quad \frac{1}{2}\right)$ et $p_n=\frac{1}{2}+\left(0{,}3-\frac{1}{2}\right)\times0{,}8^n=\frac{1}{2}-0{,}2\times0{,}8^n$. Pour $n=2$ : $\frac{1}{2}-0{,}2\times0{,}64=0{,}5-0{,}128=0{,}372$.

> **Conclusion.** La première coordonnée de $P_2$ est $\boxed{0{,}372}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
La relation $P_{n+1}=P_nA$ donne, par récurrence, $P_n=P_0A^n$ : A est vraie. En élevant $A=QDQ^{-1}$ à la puissance $n$, on obtient $A^n=QD^nQ^{-1}$ car $Q^{-1}Q=I_2$ ; avec $D^n=\begin{pmatrix}1&0\\ 0&\lambda^n\end{pmatrix}$, C est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Dans $A^n=QD^nQ^{-1}$, seule la matrice diagonale est élevée à la puissance $n$ : $Q^n$ n'a pas à intervenir, donc B est fausse. Enfin, la trace est la somme des valeurs propres : $\operatorname{tr}(A)=1+\lambda$, donc $\lambda=\operatorname{tr}(A)-1$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer $P_1$ et $P_2$.**
$P_1=(1 \quad 0)A=(0{,}8 \quad 0{,}2)$. Puis $P_2=(0{,}8\times0{,}8+0{,}2\times0{,}3 \quad ; \quad 0{,}8\times0{,}2+0{,}2\times0{,}7)=(0{,}70 \quad 0{,}30)$.

**Étape 2 — Conjecturer la forme de $p_n$.**
On observe $p_0=1$, $p_1=0{,}8=0{,}6+0{,}4\times0{,}5$ et $p_2=0{,}7=0{,}6+0{,}4\times0{,}25$. Cela suggère $p_n=0{,}6+0{,}4\times0{,}5^n$ pour tout $n\in\mathbb{N}$.

**Étape 3 — Démontrer par récurrence.**
Pour $n=0$ : $0{,}6+0{,}4\times0{,}5^0=1=p_0$. Si $p_n=0{,}6+0{,}4\times0{,}5^n$, alors $p_{n+1}=0{,}8p_n+0{,}3(1-p_n)=0{,}3+0{,}5p_n=0{,}3+0{,}5\left(0{,}6+0{,}4\times0{,}5^n\right)=0{,}6+0{,}4\times0{,}5^{n+1}$. La propriété est donc vraie pour tout $n$.

> **Conclusion.** La première coordonnée de $P_n$ est $\boxed{0{,}6+0{,}4\times0{,}5^n}$, soit [code]0.6+0.4*0.5^n[/code].`,
    r`**Étape 1 — Calculer $P_1$.**
$P_1=(0{,}8\times0{,}35+0{,}2\times0{,}35 \quad ; \quad 0{,}8\times0{,}65+0{,}2\times0{,}65)=(0{,}35 \quad 0{,}65)$.

**Étape 2 — Montrer que $A^2=A$.**
Les deux lignes de $A$ sont égales à $(0{,}35 \quad 0{,}65)$. Chaque ligne de $A^2$ vaut donc $0{,}35\times(0{,}35 \quad 0{,}65)+0{,}65\times(0{,}35 \quad 0{,}65)=(0{,}35 \quad 0{,}65)$, d'où $A^2=A$. Par récurrence, $A^n=A$ pour tout $n\ge1$. On pouvait aussi remarquer que $\lambda=1-0{,}65-0{,}35=0$.

**Étape 3 — Conclure et écarter les distracteurs.**
Pour $n\ge1$, $P_n=P_0A^n=P_0A=(0{,}35 \quad 0{,}65)$ : D. A est fausse car $P_1\ne P_0$. B élève les coefficients de $A$ à la puissance $2026$ et oublie $P_0$. C est fausse : sa somme n'est pas égale à $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $(0{,}35 \quad 0{,}65)$ ».`,
    r`**Étape 1 — Diagonaliser $A$.**
$\operatorname{tr}(A)=1{,}5$ et $\det(A)=0{,}85\times0{,}65-0{,}15\times0{,}35=0{,}5$ : les valeurs propres sont $1$ et $\lambda=0{,}5$. Pour $\lambda$, $A-0{,}5I_2=\begin{pmatrix}0{,}35&0{,}15\\ 0{,}35&0{,}15\end{pmatrix}$, donc $\begin{pmatrix}3\\ -7\end{pmatrix}$ est vecteur propre. Avec $Q=\begin{pmatrix}1&3\\ 1&-7\end{pmatrix}$, $\det Q=-10$ et $Q^{-1}=\frac{1}{10}\begin{pmatrix}7&3\\ 1&-1\end{pmatrix}$.

**Étape 2 — Exprimer $p_n$.**
$P_0Q=(1 \quad 2)$, donc $P_0A^n=(1 \quad 2\times0{,}5^n)Q^{-1}$ donne $p_n=\frac{7+2\times0{,}5^n}{10}=0{,}7+0{,}2\times0{,}5^n$.

**Étape 3 — Résoudre l'inégalité.**
$p_n<0{,}72\iff 0{,}2\times0{,}5^n<0{,}02\iff 0{,}5^n<0{,}1\iff 2^n>10$. Or $2^3=8\le10<16=2^4$, donc $n\ge4$. Vérification : $p_3=0{,}725$ et $p_4=0{,}7125$.

> **Conclusion.** Le plus petit entier naturel qui convient est $\boxed{4}$.`,
    r`**Étape 1 — Valeurs propres et vecteurs propres.**
$\operatorname{tr}(A)=1{,}2$ et $\det(A)=0{,}32-0{,}12=0{,}2$, donc les valeurs propres sont $1$ et $0{,}2$ : A est vraie. On vérifie $A\begin{pmatrix}1\\ 1\end{pmatrix}=\begin{pmatrix}1\\ 1\end{pmatrix}$ et $A\begin{pmatrix}1\\ -3\end{pmatrix}=0{,}2\begin{pmatrix}1\\ -3\end{pmatrix}$ : B est vraie.

**Étape 2 — Calculer $Q^{-1}$ et $A^n$.**
$\det Q=-4$, donc $Q^{-1}=\frac{1}{4}\begin{pmatrix}3&1\\ 1&-1\end{pmatrix}$ : C oublie le facteur $\frac{1}{4}$ et est fausse. Comme $A=Q\begin{pmatrix}1&0\\ 0&0{,}2\end{pmatrix}Q^{-1}$, on a $A^n=Q\begin{pmatrix}1&0\\ 0&0{,}2^n\end{pmatrix}Q^{-1}$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Diagonaliser $A$.**
$\operatorname{tr}(A)=1{,}2$ et $\det(A)=0{,}7\times0{,}5-0{,}3\times0{,}5=0{,}2$ : les valeurs propres sont $1$ et $0{,}2$. Les vecteurs propres sont $\begin{pmatrix}1\\ 1\end{pmatrix}$ pour $1$ et $\begin{pmatrix}3\\ -5\end{pmatrix}$ pour $0{,}2$, car $0{,}5\times3+0{,}3\times(-5)=0$. Avec $Q=\begin{pmatrix}1&3\\ 1&-5\end{pmatrix}$, $\det Q=-8$ et $Q^{-1}=\frac{1}{8}\begin{pmatrix}5&3\\ 1&-1\end{pmatrix}$.

**Étape 2 — Calculer $p_n$ et contrôler.**
$P_0Q=\left(\frac{1}{8}+\frac{7}{8} \quad ; \quad \frac{3}{8}-\frac{35}{8}\right)=(1 \quad -4)$, donc $P_0A^n=(1 \quad -4\times0{,}2^n)Q^{-1}$. Ainsi $p_n=0{,}625-0{,}5\times0{,}2^n$. Contrôle : $p_0=0{,}125$ et $p_1=0{,}125\times0{,}7+0{,}875\times0{,}5=0{,}525$.

> **Conclusion.** La première coordonnée de $P_n$ est $\boxed{0{,}625-0{,}5\times0{,}2^n}$, soit [code]0.625-0.5*0.2^n[/code].`,
    r`**Étape 1 — Valeurs propres et état stable.**
$\operatorname{tr}(A)=1{,}25$ et $\det(A)=0{,}25$ donnent les valeurs propres $1$ et $\lambda=\frac{1}{4}$. L'état stable $P=(p \quad 1-p)$ vérifie $p=0{,}75p+0{,}5(1-p)$, d'où $P=\left(\frac{2}{3} \quad \frac{1}{3}\right)$.

**Étape 2 — Calculer $P_n$.**
$P_0-P=\left(-\frac{4}{15} \quad \frac{4}{15}\right)$ vérifie $\left(-\frac{4}{15} \quad \frac{4}{15}\right)A=\frac{1}{4}\left(-\frac{4}{15} \quad \frac{4}{15}\right)$. Donc $P_n=P+(P_0-P)A^n$ donne $p_n=\frac{2}{3}-\frac{4}{15}\left(\frac{1}{4}\right)^n$ et $q_n=\frac{1}{3}+\frac{4}{15}\left(\frac{1}{4}\right)^n$. Pour $n=0$, $p_0=\frac{2}{5}$ ; B, C et D échouent pour $n=0$ ou $n=1$.

> **Conclusion.** La bonne réponse est la proposition A : « $p_n=\frac{2}{3}-\frac{4}{15}\times\left(\frac{1}{4}\right)^n$ et $q_n=\frac{1}{3}+\frac{4}{15}\times\left(\frac{1}{4}\right)^n$ ».`,
    r`**Étape 1 — Diagonaliser $A$.**
$\operatorname{tr}(A)=1{,}4$ et $\det(A)=0{,}48-0{,}08=0{,}4$ : les valeurs propres sont $1$ et $\lambda=0{,}4$, de vecteurs propres respectifs $\begin{pmatrix}1\\ 1\end{pmatrix}$ et $\begin{pmatrix}2\\ -1\end{pmatrix}$ (car $0{,}2\times2+0{,}4\times(-1)=0$). Avec $Q=\begin{pmatrix}1&2\\ 1&-1\end{pmatrix}$, $Q^{-1}=\frac{1}{3}\begin{pmatrix}1&2\\ 1&-1\end{pmatrix}$.

**Étape 2 — Calculer $p_4$.**
$P_0Q=(1 \quad 0{,}5)$, donc $P_0A^n=\left(1 \quad \frac{1}{2}\times0{,}4^n\right)Q^{-1}$ a pour première coordonnée $p_n=\frac{1}{3}+\frac{1}{6}\times0{,}4^n$. Ainsi $p_4=\frac{1}{3}+\frac{0{,}0256}{6}=\frac{2{,}0256}{6}=0{,}3376$.

> **Conclusion.** La première coordonnée de $P_4$ est $\boxed{0{,}3376}$.`,
    r`**Étape 1 — Vérifier $Q^{-1}$ et les vecteurs propres.**
$\det Q=-3$, donc $Q^{-1}=\frac{1}{3}\begin{pmatrix}1&2\\ 1&-1\end{pmatrix}$ : B est vraie. $A\begin{pmatrix}1\\ 1\end{pmatrix}=\begin{pmatrix}1\\ 1\end{pmatrix}$ et $A\begin{pmatrix}2\\ -1\end{pmatrix}=0{,}25\begin{pmatrix}2\\ -1\end{pmatrix}$, donc $A=Q\begin{pmatrix}1&0\\ 0&0{,}25\end{pmatrix}Q^{-1}$ : A est vraie.

**Étape 2 — Calculer $A^n$ et écarter D.**
$A^n=Q\begin{pmatrix}1&0\\ 0&0{,}25^n\end{pmatrix}Q^{-1}=\frac{1}{3}\begin{pmatrix}1+2\times0{,}25^n&2-2\times0{,}25^n\\ 1-0{,}25^n&2+0{,}25^n\end{pmatrix}$ : C est vraie. Enfin $A\begin{pmatrix}2\\ 1\end{pmatrix}=\begin{pmatrix}1{,}5\\ 1{,}25\end{pmatrix}$ n'est pas colinéaire à $\begin{pmatrix}2\\ 1\end{pmatrix}$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Diagonaliser $A$.**
$\operatorname{tr}(A)=2-2a$ et $\det(A)=1-2a$ : les valeurs propres sont $1$ (chaque ligne somme à $1$, vecteur propre $\begin{pmatrix}1\\ 1\end{pmatrix}$) et $\lambda=2-2a-1=1-2a$. Pour $\lambda$, $A-\lambda I_2=\begin{pmatrix}a&a\\ a&a\end{pmatrix}$, donc $\begin{pmatrix}1\\ -1\end{pmatrix}$ est vecteur propre. Avec $Q=\begin{pmatrix}1&1\\ 1&-1\end{pmatrix}$, $Q^{-1}=\frac{1}{2}\begin{pmatrix}1&1\\ 1&-1\end{pmatrix}$ et $A^n=Q\begin{pmatrix}1&0\\ 0&(1-2a)^n\end{pmatrix}Q^{-1}$.

**Étape 2 — Calculer $P_3$.**
$P_0Q=(1 \quad 1)$, donc $P_0A^3=\left(1 \quad (1-2a)^3\right)Q^{-1}$ a pour première coordonnée $p_3=\frac{1}{2}\left(1+(1-2a)^3\right)=1-3a+6a^2-4a^3$. Contrôle : pour $a=\frac{1}{2}$, on obtient $\frac{1}{2}$.

> **Conclusion.** La première coordonnée de $P_3$ est $\boxed{1-3a+6a^2-4a^3}$, soit [code]1-3*a+6*a^2-4*a^3[/code].`,
    r`**Étape 1 — Valeurs propres et diagonalisation.**
$\operatorname{tr}(A)=2-a-b$ et $\det(A)=1-a-b$. Chaque ligne de $A$ somme à $1$, donc $1$ est valeur propre (vecteur $\begin{pmatrix}1\\ 1\end{pmatrix}$) et $\lambda=\operatorname{tr}(A)-1=1-a-b$. Pour $\lambda$, $A-\lambda I_2=\begin{pmatrix}b&a\\ b&a\end{pmatrix}$ donne le vecteur propre $\begin{pmatrix}a\\ -b\end{pmatrix}$. Avec $Q=\begin{pmatrix}1&a\\ 1&-b\end{pmatrix}$, $\det Q=-(a+b)$ et $Q^{-1}=\frac{1}{a+b}\begin{pmatrix}b&a\\ 1&-1\end{pmatrix}$.

**Étape 2 — Calculer $(A^n)_{11}$.**
$A^n=Q\begin{pmatrix}1&0\\ 0&\lambda^n\end{pmatrix}Q^{-1}$, donc $(A^n)_{11}=\frac{1}{a+b}(1 \quad a\lambda^n)\begin{pmatrix}b\\ 1\end{pmatrix}=\frac{b}{a+b}+\frac{a}{a+b}(1-a-b)^n$. Pour $n=1$, on retrouve $1-a$ ; A, C et D échouent.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{b}{a+b}+\frac{a}{a+b}(1-a-b)^n$ ».`,
    r`**Étape 1 — Diagonaliser $A$.**
$\operatorname{tr}(A)=1{,}5$ et $\det(A)=0{,}54-0{,}04=0{,}5$ : les valeurs propres sont $1$ et $\lambda=0{,}5$. Pour $\lambda$, $A-0{,}5I_2=\begin{pmatrix}0{,}4&0{,}1\\ 0{,}4&0{,}1\end{pmatrix}$ donne le vecteur propre $\begin{pmatrix}1\\ -4\end{pmatrix}$. Avec $Q=\begin{pmatrix}1&1\\ 1&-4\end{pmatrix}$, $\det Q=-5$ et $Q^{-1}=\frac{1}{5}\begin{pmatrix}4&1\\ 1&-1\end{pmatrix}$.

**Étape 2 — Exprimer $p_n$ et résoudre.**
$P_0Q=(1 \quad 1)$, donc $p_n$ est la première coordonnée de $\left(1 \quad 0{,}5^n\right)Q^{-1}$, soit $p_n=0{,}8+0{,}2\times0{,}5^n$. Alors $p_n<0{,}8008\iff 0{,}5^n<0{,}004\iff 2^n>250$. Or $2^7=128\le250<256=2^8$, donc le plus petit entier est $n=8$.

> **Conclusion.** Le plus petit entier naturel qui convient est « 8 ».`,
    r`**Étape 1 — Matrice et état stable.**
Avec les états $T$ puis $V$, $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}15&0{,}85\end{pmatrix}$ et $P_0=(0{,}6 \quad 0{,}4)$. $\operatorname{tr}(A)=1{,}55$ et $\det(A)=0{,}595-0{,}045=0{,}55$ : les valeurs propres sont $1$ et $\lambda=0{,}55$. L'état stable $P=(p \quad 1-p)$ vérifie $p=0{,}7p+0{,}15(1-p)$, d'où $p=\frac{1}{3}$.

**Étape 2 — Calculer $p_n$.**
$P_0-P=\left(\frac{4}{15} \quad -\frac{4}{15}\right)$ est vecteur propre pour $\lambda=0{,}55$ car $\frac{4}{15}\times0{,}7-\frac{4}{15}\times0{,}15=\frac{4}{15}\times0{,}55$. Donc $p_n=\frac{1}{3}+\frac{4}{15}\times0{,}55^n$. Pour $n=0$, $p_0=\frac{3}{5}=0{,}6$ ; pour $n=1$, $p_1=0{,}6\times0{,}7+0{,}4\times0{,}15=0{,}48$. A, B et D échouent.

> **Conclusion.** La bonne réponse est la proposition C : « $p_n=\frac{1}{3}+\frac{4}{15}\times0{,}55^n$ ».`,
    r`**Étape 1 — Exprimer $P_2$ en fonction de $b$.**
$P_1=(0{,}45+0{,}5b \quad 0{,}55-0{,}5b)$. La première coordonnée de $P_2$ vaut $0{,}9(0{,}45+0{,}5b)+b(0{,}55-0{,}5b)=0{,}405+b-0{,}5b^2$.

**Étape 2 — Trouver $b$ puis $P_3$.**
L'équation $0{,}405+b-0{,}5b^2=0{,}66$ donne $b^2-2b+0{,}51=0$, de discriminant $1{,}96$, donc $b=0{,}3$ ou $b=1{,}7$. Comme $0<b<1$, $b=0{,}3$. Alors $P_1=(0{,}6 \quad 0{,}4)$ et $P_2=(0{,}66 \quad 0{,}34)$, donc la première coordonnée de $P_3$ est $0{,}9\times0{,}66+0{,}3\times0{,}34=0{,}696$.

> **Conclusion.** La première coordonnée de $P_3$ est $\boxed{0{,}696}$.`,
  ],
  "exp-markov-methodes-s2": [
    r`**Étape 1 — Rappeler la définition.**
Un état stable d'une chaîne de Markov de matrice de transition $A$ est une matrice ligne $P$ de probabilités (coefficients positifs ou nuls, somme égale à $1$) telle que
$$PA=P.$$

**Étape 2 — Écarter les distracteurs.**
La proposition B utilise une matrice colonne et le produit $AP$. La proposition C impose la loi uniforme $\left(\frac{1}{2} \quad \frac{1}{2}\right)$, qui n'est pas stable pour toute matrice $A$. La proposition D remplace $P$ par la matrice nulle, qui ne peut pas être un état probabiliste de somme $1$.

**Étape 3 — Conclure.**
Seule la proposition A traduit correctement la relation $PA=P$ pour une matrice ligne de probabilités.

> **Conclusion.** La bonne réponse est la proposition A : « $P$ est une matrice ligne de probabilités telle que $PA=P$ ».`,
    r`**Étape 1 — Écrire la condition $PA=P$.**
On pose $P=(x \quad 1-x)$ et $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}1&0{,}9\end{pmatrix}$. La première coordonnée de $PA$ vaut
$$0{,}7x+0{,}1(1-x)=0{,}1+0{,}6x.$$
L'égalité avec $x$ donne $0{,}1+0{,}6x=x$.

**Étape 2 — Résoudre l'équation.**
On isole $x$ : $x-0{,}6x=0{,}1$, soit $0{,}4x=0{,}1$, d'où
$$x=\frac{0{,}1}{0{,}4}=0{,}25.$$
Ainsi $1-x=0{,}75$.

**Étape 3 — Vérifier la seconde coordonnée.**
La seconde coordonnée de $PA$ vaut $0{,}3\times0{,}25+0{,}9\times0{,}75=0{,}075+0{,}675=0{,}75=1-x$. La somme des coefficients vaut bien $1$ : $P=(0{,}25 \quad 0{,}75)$ est l'état stable.

> **Conclusion.** On obtient $x=\boxed{0{,}25}$.`,
    r`**Étape 1 — Utiliser la définition d'un état stable.**
Un état stable $P$ de matrice de transition $A$ vérifie par définition $PA=P$.

**Étape 2 — Interpréter cette égalité.**
Si l'état probabiliste à une étape est $P$, alors l'état probabiliste à l'étape suivante est le produit $PA$. Or $PA=P$ : l'état probabiliste reste donc égal à $P$ à l'étape suivante. Par récurrence, il reste égal à $P$ à toutes les étapes ultérieures : c'est le sens de l'expression « état stable ».

**Étape 3 — Répondre.**
L'état probabiliste à l'étape suivante est donc encore $P$.

> **Conclusion.** L'état probabiliste reste égal à $P$ : la réponse est « P ».`,
    r`**Étape 1 — Traduire $PA=P$.**
On pose $P=(x \quad 1-x)$ et $A=\begin{pmatrix}0{,}5&0{,}5\\ p&1-p\end{pmatrix}$. La première coordonnée de $PA$ est
$$0{,}5x+p(1-x)=p+(0{,}5-p)x.$$

**Étape 2 — Résoudre en $x$.**
L'égalité $p+(0{,}5-p)x=x$ donne $p=(0{,}5+p)x$, car $1-0{,}5+p=0{,}5+p$. Comme $p\in]0\,;\,1[$, on a $0{,}5+p\ne0$, donc
$$x=\frac{p}{0{,}5+p}=\frac{2p}{2p+1}.$$

**Étape 3 — Contrôler.**
Pour $p=1$, la matrice vaut $\begin{pmatrix}0{,}5&0{,}5\\ 1&0\end{pmatrix}$ et la formule donne $x=\frac{2}{3}$. En effet, la première coordonnée de $PA$ vaut $\frac{2}{3}\times0{,}5+\frac{1}{3}\times1=\frac{2}{3}$ et la seconde $\frac{2}{3}\times0{,}5+\frac{1}{3}\times0=\frac{1}{3}=1-x$.

> **Conclusion.** La première coordonnée est $\boxed{\frac{2p}{2p+1}}$, soit [code]2*p/(2*p+1)[/code].`,
    r`**Étape 1 — Écrire l'équation de l'état stable.**
On pose $P=(x \quad 1-x)$. La première coordonnée de $PA$ vaut
$$\frac{3}{4}x+\frac{1}{3}(1-x)=\frac{1}{3}+\left(\frac{3}{4}-\frac{1}{3}\right)x=\frac{1}{3}+\frac{5}{12}x.$$
L'égalité avec $x$ donne $\frac{7}{12}x=\frac{1}{3}$, donc $x=\frac{4}{7}$ et $1-x=\frac{3}{7}$.

**Étape 2 — Vérifier la seconde coordonnée.**
Elle vaut $\frac{1}{4}\times\frac{4}{7}+\frac{2}{3}\times\frac{3}{7}=\frac{1}{7}+\frac{2}{7}=\frac{3}{7}$, ce qui correspond bien à $1-x$. L'état stable est donc $\left(\frac{4}{7} \quad \frac{3}{7}\right)$, proposition C.

**Étape 3 — Écarter les distracteurs.**
A est la seconde ligne de $A$ ; B permute les deux coordonnées ; D est la première ligne de $A$. Aucune de ces matrices ne vérifie $PA=P$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left(\frac{4}{7} \quad \frac{3}{7}\right)$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Ici $A=\begin{pmatrix}0{,}85&0{,}15\\ 0{,}25&0{,}75\end{pmatrix}$ et $P=(x \quad 1-x)$, où $x$ est la probabilité de l'état $A$. La première coordonnée de $PA$ vaut
$$0{,}85x+0{,}25(1-x)=0{,}25+0{,}6x.$$
L'égalité $PA=P$ donne $0{,}25+0{,}6x=x$.

**Étape 2 — Résoudre.**
On obtient $0{,}4x=0{,}25$, donc $x=\frac{0{,}25}{0{,}4}=0{,}625$. La probabilité de l'état $B$ vaut alors $1-x=0{,}375$.

**Étape 3 — Contrôler.**
La seconde coordonnée de $PA$ vaut $0{,}15\times0{,}625+0{,}75\times0{,}375=0{,}09375+0{,}28125=0{,}375=1-x$. L'état stable est bien $P=(0{,}625 \quad 0{,}375)$.

> **Conclusion.** La probabilité de l'état $B$ dans l'état stable est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Un état stable est par définition une matrice ligne de probabilités $P$ telle que $PA=P$ : A est vraie. En écrivant $P=(x \quad 1-x)$, les deux équations issues de $PA=P$ ne sont pas indépendantes : comme la somme des lignes de $A$ vaut $1$, la somme des deux coordonnées de $PA$ vaut $x+(1-x)=1$. Si la première coordonnée de $PA$ vaut $x$, la seconde vaut automatiquement $1-x$ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
C est fausse : la matrice identité $I_2$ vérifie $PI_2=P$ pour tout état $P$, donc elle admet une infinité d'états stables. D est vraie : si l'état probabiliste vaut $P$, l'état suivant est $PA=P$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire l'équation.**
On pose $P=(x \quad 1-x)$. La première coordonnée de $PA$ vaut
$$ax+\frac{1}{3}(1-x)=\frac{1}{3}+\left(a-\frac{1}{3}\right)x.$$
L'égalité $PA=P$ donne $\frac{1}{3}+\left(a-\frac{1}{3}\right)x=x$.

**Étape 2 — Résoudre en $x$.**
On regroupe les termes en $x$ :
$$\left(1-a+\frac{1}{3}\right)x=\frac{1}{3},$$
soit $\frac{4-3a}{3}x=\frac{1}{3}$. Comme $0<a<1$, on a $4-3a>0$, donc
$$x=\frac{1}{4-3a}.$$

**Étape 3 — Contrôler.**
Pour $a=\frac{3}{4}$, la formule donne $x=\frac{1}{4-2{,}25}=\frac{1}{1{,}75}=\frac{4}{7}$, et la seconde coordonnée vaut $\frac{3}{7}$ : on retrouve bien l'état stable $\left(\frac{4}{7} \quad \frac{3}{7}\right)$.

> **Conclusion.** La première coordonnée est $\boxed{\frac{1}{4-3a}}$, soit [code]1/(4-3*a)[/code].`,
    r`**Étape 1 — Écrire l'équation de l'état stable.**
Ici $a=\frac{1}{2}$ et $c$ est inconnu. Pour $P=\left(\frac{3}{5} \quad \frac{2}{5}\right)$, la première coordonnée de $PA$ vaut
$$\frac{3}{5}\times\frac{1}{2}+\frac{2}{5}\times c=\frac{3}{10}+\frac{2c}{5}.$$
L'égalité $PA=P$ impose $\frac{3}{10}+\frac{2c}{5}=\frac{3}{5}$.

**Étape 2 — Résoudre en $c$.**
On isole $c$ : $\frac{2c}{5}=\frac{3}{5}-\frac{3}{10}=\frac{3}{10}$, donc $c=\frac{3}{10}\times\frac{5}{2}=\frac{15}{20}=\frac{3}{4}$.

**Étape 3 — Vérifier et écarter les distracteurs.**
Avec $c=\frac{3}{4}$, la seconde coordonnée de $PA$ vaut $\frac{3}{5}\times\frac{1}{2}+\frac{2}{5}\times\frac{1}{4}=\frac{3}{10}+\frac{1}{10}=\frac{2}{5}$, ce qui convient. A, C et D ne vérifient pas $PA=P$ ; D confond en outre $1-c$ et la seconde coordonnée de $P$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3}{4}$ ».`,
    r`**Étape 1 — Écrire l'équation de l'état stable.**
On pose $P=(x \quad 1-x)$ avec $x=\frac{2}{3}$. La première coordonnée de $PA$ vaut
$$ax+0{,}4(1-x)=0{,}4+(a-0{,}4)x.$$
L'égalité avec $x$ donne $0{,}4+(a-0{,}4)x=x$, soit $(1-a+0{,}4)x=0{,}4$, c'est-à-dire $(1{,}4-a)x=0{,}4$.

**Étape 2 — Résoudre en $a$.**
En remplaçant $x$ par $\frac{2}{3}$ :
$$\frac{2}{3}(1{,}4-a)=0{,}4,$$
donc $1{,}4-a=0{,}4\times\frac{3}{2}=0{,}6$, d'où $a=1{,}4-0{,}6=0{,}8$.

**Étape 3 — Vérifier.**
Avec $a=0{,}8$, la formule de l'état stable donne $x=\frac{0{,}4}{1-0{,}8+0{,}4}=\frac{0{,}4}{0{,}6}=\frac{2}{3}$. La seconde coordonnée vaut alors $\frac{1}{3}$, et $PA=P$ est bien vérifiée.

> **Conclusion.** On obtient $a=\boxed{0{,}8}$.`,
    r`**Étape 1 — Écrire la condition $PA=P$.**
Pour $A=I_2=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}$ et $P=(x \quad 1-x)$, on a
$$PA=P I_2=P.$$
L'égalité $PA=P$ est donc vérifiée pour tout $x$.

**Étape 2 — Tenir compte des conditions sur $x$.**
Un état probabiliste doit avoir des coefficients positifs ou nuls et de somme $1$ : $x\in[0\,;\,1]$ et $1-x\in[0\,;\,1]$, ce qui donne exactement $0\le x\le1$. Il y a donc une infinité de valeurs de $x$ possibles, donc une infinité d'états stables.

**Étape 3 — Interpréter.**
La chaîne identité ne modifie jamais l'état probabiliste : tout état de probabilité est stable. L'unicité de l'état stable n'est donc pas garantie pour toute matrice de transition.

> **Conclusion.** La réponse est « une infinité » : tout état $P=(x \quad 1-x)$ avec $0\le x\le1$ est stable.`,
    r`**Étape 1 — Étudier l'équation $PA=P$.**
Pour $P=(x \quad 1-x)$ et $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, la première coordonnée de $PA$ vaut $0\times x+1\times(1-x)=1-x$. L'égalité $PA=P$ donne $x=1-x$, donc $x=\frac{1}{2}$. La proposition B est vraie car $\left(\frac{1}{2} \quad \frac{1}{2}\right)A=\left(\frac{1}{2} \quad \frac{1}{2}\right)$, et C est vraie car cette solution est unique.

**Étape 2 — Vérifier D et écarter A.**
La formule du cours $x=\frac{c}{1-a+c}$ avec $a=0$ et $c=1$ donne $x=\frac{1}{1-0+1}=\frac{1}{2}$ : D est vraie. A est fausse : des coefficients diagonaux nuls n'empêchent pas l'existence d'un état stable, ici $\left(\frac{1}{2} \quad \frac{1}{2}\right)$.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Écrire la condition $PA=P$.**
On pose $P=(x \quad 1-x)$. La première coordonnée de $PA$ vaut
$$ax+a^2(1-x)=a^2+(a-a^2)x.$$
L'égalité avec $x$ donne $a^2+(a-a^2)x=x$.

**Étape 2 — Résoudre en $x$.**
On regroupe les termes en $x$ :
$$x-(a-a^2)x=a^2,$$
soit $(1-a+a^2)x=a^2$. Or $1-a+a^2=\left(a-\frac{1}{2}\right)^2+\frac{3}{4}>0$, donc
$$x=\frac{a^2}{1-a+a^2}.$$

**Étape 3 — Contrôler.**
Pour $a=\frac{1}{2}$, on obtient $x=\frac{1/4}{3/4}=\frac{1}{3}$ ; la seconde coordonnée vaut $\frac{2}{3}$ et l'on vérifie que $PA=P$ avec $A=\begin{pmatrix}\frac{1}{2}&\frac{1}{2}\\ \frac{1}{4}&\frac{3}{4}\end{pmatrix}$.

> **Conclusion.** La première coordonnée est $\boxed{\frac{a^2}{1-a+a^2}}$, soit [code]a^2/(1-a+a^2)[/code].`,
    r`**Étape 1 — Traduire $PA=P$ pour $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$.**
La première coordonnée de $PA$ vaut
$$\frac{1}{2}\times a+\frac{1}{2}\times\frac{1}{4}=\frac{a}{2}+\frac{1}{8}.$$
Pour que $P$ soit stable, il faut que cette quantité égale $\frac{1}{2}$.

**Étape 2 — Résoudre en $a$.**
On a $\frac{a}{2}=\frac{1}{2}-\frac{1}{8}=\frac{3}{8}$, donc $a=\frac{3}{4}$. La seconde coordonnée de $PA$ vaut alors $\frac{1}{2}(1-a)+\frac{1}{2}\times\frac{3}{4}=\frac{1}{8}+\frac{3}{8}=\frac{1}{2}$, ce qui confirme la stabilité.

**Étape 3 — Écarter les distracteurs.**
A est la valeur qui rend les deux lignes de $A$ identiques, pas celle qui stabilise $P$ ; B et C ne vérifient pas l'équation $\frac{a}{2}+\frac{1}{8}=\frac{1}{2}$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{3}{4}$ ».`,
    r`**Étape 1 — Écrire l'équation de l'état stable.**
Avec $A=\begin{pmatrix}0{,}65&0{,}35\\ 0{,}15&0{,}85\end{pmatrix}$ et $P=(x \quad 1-x)$, la première coordonnée de $PA$ vaut
$$0{,}65x+0{,}15(1-x)=0{,}15+0{,}5x.$$
L'égalité avec $x$ donne $0{,}15+0{,}5x=x$, donc $0{,}5x=0{,}15$ et $x=0{,}3$.

**Étape 2 — Contrôler la seconde coordonnée.**
On a $1-x=0{,}7$, et la seconde coordonnée de $PA$ vaut $0{,}35\times0{,}3+0{,}85\times0{,}7=0{,}105+0{,}595=0{,}7$. L'état stable est donc $P=(0{,}3 \quad 0{,}7)$.

**Étape 3 — Calculer la différence demandée.**
La différence entre la seconde et la première coordonnée vaut
$$(1-x)-x=0{,}7-0{,}3=0{,}4.$$

> **Conclusion.** La différence demandée est $\boxed{0{,}4}$.`,
    r`**Étape 1 — Calculer l'état stable en fonction de $a$.**
On a $P=(x \quad 1-x)$. La formule du cours donne $x=\frac{c}{1-a+c}$ avec ici $c=\frac{1}{4}$, donc
$$x=\frac{\frac{1}{4}}{1-a+\frac{1}{4}}=\frac{1}{5-4a},$$
ce qui donne A vraie, et $1-x=\frac{4-4a}{5-4a}=\frac{4(1-a)}{5-4a}$, donc D est vraie.

**Étape 2 — Tester les valeurs particulières.**
Pour $a=\frac{1}{4}$, on obtient $x=\frac{1}{5-1}=\frac{1}{4}$ et $1-x=\frac{3}{4}$ : l'état stable est $\left(\frac{1}{4} \quad \frac{3}{4}\right)$, donc B est fausse. Pour $a=\frac{3}{4}$, on obtient $x=\frac{1}{5-3}=\frac{1}{2}$ : l'état stable est $\left(\frac{1}{2} \quad \frac{1}{2}\right)$, donc C est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Résoudre $PA=P$ dans le cas général.**
Pour $P=(x \quad 1-x)$, la première coordonnée de $PA$ vaut $ax+c(1-x)=c+(a-c)x$. L'équation $PA=P$ s'écrit
$$c+(a-c)x=x,\quad\text{soit}\quad (1-a+c)x=c.$$
Si $1-a+c\ne0$, la valeur de $x$ est donc unique.

**Étape 2 — Chercher le cas où le coefficient s'annule.**
Sous $0\le a,c\le1$, $1-a+c=0$ équivaut à $a=1$ et $c=0$. Alors $A=I_2$ et l'équation devient $0=0$ : tout $P=(x \quad 1-x)$ avec $0\le x\le1$ est stable, d'où une infinité d'états stables.

**Étape 3 — Écarter les distracteurs.**
Si $a=c$, les deux lignes de $A$ sont identiques et $PA=(a \quad 1-a)$, donc l'unique état stable est $(a \quad 1-a)$ : A est fausse. Pour $a=0,c=1$ comme pour $a=c=\frac{1}{2}$, on trouve $x=\frac{1}{2}$ : B et D donnent un état stable unique. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $a=1$ et $c=0$ ».`,
    r`**Étape 1 — Écrire la condition $PA=P$.**
Pour $P=(x \quad 1-x)$, la première coordonnée de $PA$ vaut
$$(1-a)x+a^2(1-x)=a^2+(1-a-a^2)x.$$
L'égalité avec $x$ donne $a^2+(1-a-a^2)x=x$.

**Étape 2 — Résoudre et simplifier.**
On regroupe les termes en $x$ :
$$x-(1-a-a^2)x=a^2,\quad\text{soit}\quad (a+a^2)x=a^2.$$
Comme $0<a<1$, on peut diviser par $a$ : $(1+a)x=a$, d'où
$$x=\frac{a}{1+a}.$$

**Étape 3 — Contrôler.**
Pour $a=\frac{1}{2}$, la formule donne $x=\frac{1}{3}$. La matrice vaut alors $A=\begin{pmatrix}\frac{1}{2}&\frac{1}{2}\\ \frac{1}{4}&\frac{3}{4}\end{pmatrix}$, dont l'état stable est $\left(\frac{1}{3} \quad \frac{2}{3}\right)$, ce qui confirme le résultat.

> **Conclusion.** La première coordonnée est $\boxed{\frac{a}{1+a}}$, soit [code]a/(1+a)[/code].`,
    r`**Étape 1 — Traduire l'état stable en équation.**
Pour $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$ et $P=(x \quad 1-x)$, la première coordonnée de $PA$ vaut $ax+c(1-x)=c+(a-c)x$. Avec $x=\frac{1}{4}$, l'égalité $PA=P$ donne
$$\frac{1}{4}=c+(a-c)\times\frac{1}{4}.$$
En multipliant par $4$ : $1=4c+a-c$, soit $a+3c=1$.

**Étape 2 — Utiliser la seconde condition.**
On sait que $a=2c$. En remplaçant : $2c+3c=1$, donc $5c=1$, $c=\frac{1}{5}=0{,}2$ et $a=2c=\frac{2}{5}=0{,}4$.

**Étape 3 — Vérifier.**
La matrice est $A=\begin{pmatrix}0{,}4&0{,}6\\ 0{,}2&0{,}8\end{pmatrix}$. Son état stable vérifie $x=\frac{0{,}2}{1-0{,}4+0{,}2}=\frac{0{,}2}{0{,}8}=\frac{1}{4}$, et $1-x=\frac{3}{4}$ : les conditions $0<a<1$, $0<c<1$ et $a\ne c$ sont bien respectées.

> **Conclusion.** On obtient $a=\boxed{0{,}4}$.`,
    r`**Étape 1 — Calculer l'état stable.**
Pour $P=(x \quad 1-x)$, l'équation $PA=P$ donne $c+(a-c)x=x$, soit $(1-a+c)x=c$. Comme $0<a<1$ et $0<c<1$, on a $1-a+c>0$, donc
$$x=\frac{c}{1-a+c}\quad\text{et}\quad 1-x=\frac{1-a}{1-a+c}.$$
Les deux coordonnées sont strictement positives et cette solution est unique : la proposition B est vraie.

**Étape 2 — Écarter les distracteurs.**
A donne $1-x$ et non $x$. C est fausse : si l'état probabiliste vaut $P$, l'état suivant est $PA=P$, donc il reste égal à $P$. D est fausse : par exemple pour $a=0{,}9$ et $c=0{,}3$, on obtient $x=\frac{0{,}3}{0{,}1+0{,}3}=\frac{3}{4}$, donc $P=\left(\frac{3}{4} \quad \frac{1}{4}\right)\ne\left(\frac{1}{2} \quad \frac{1}{2}\right)$.

> **Conclusion.** La bonne réponse est la proposition B : « Les deux coordonnées de $P$ sont strictement positives et $P$ est l'unique état stable ».`,
  ],
  "exp-markov-methodes-s3": [
    r`**Étape 1 — Lire les coefficients de la matrice.**
Dans $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}2&0{,}8\end{pmatrix}$, on lit $a=0{,}7$ (première ligne, première colonne) et $c=0{,}2$ (deuxième ligne, première colonne).

**Étape 2 — Appliquer la définition de $\lambda$.**
Par définition, $\lambda=a-c=0{,}7-0{,}2=0{,}5$.

**Étape 3 — Écarter les distracteurs.**
La proposition A vaut $c-a=-0{,}5$ (signe inversé) ; la proposition B vaut $a+c=0{,}9$ (somme au lieu de la différence) ; la proposition D vaut $(1-a)-c=0{,}1$. Seule la proposition C donne $0{,}5$.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}5$ ».`,
    r`**Étape 1 — Calculer le produit $DA$.**
$DA=\left(1\times0{,}75+(-1)\times0{,}15 \quad ; \quad 1\times0{,}25+(-1)\times0{,}85\right)=(0{,}6 \quad ; \quad -0{,}6)$.

**Étape 2 — Isoler la seconde coordonnée.**
La seconde coordonnée vaut $0{,}25-0{,}85=-0{,}6$. On reconnaît $\lambda=a-c=0{,}75-0{,}15=0{,}6$ et $DA=(\lambda \quad -\lambda)$.

**Étape 3 — Vérifier.**
$DA=(0{,}6 \quad ; \quad -0{,}6)=0{,}6\,(1 \quad -1)=0{,}6\,D$, ce qui est cohérent avec la relation $DA=\lambda D$ du cours.

> **Conclusion.** La seconde coordonnée est $\boxed{-0{,}6}$.`,
    r`**Étape 1 — Reconnaître une suite géométrique.**
Pour $\lambda$ fixé, $\lambda^n$ est le terme général d'une suite géométrique de raison $\lambda$ et de premier terme $1$.

**Étape 2 — Utiliser la condition $\lvert \lambda \rvert < 1$.**
Lorsque la raison $\lambda$ vérifie $-1<\lambda<1$, la suite géométrique $(\lambda^n)$ converge vers $0$. C'est cette propriété qui est utilisée dans le cours pour conclure que $P_n-P=\lambda^n(P_0-P)$ tend vers le vecteur nul.

**Étape 3 — Contrôler sur un exemple.**
Pour $\lambda=0{,}5$, on a $0{,}5^{10}\approx0{,}001$, valeur qui se rapproche bien de $0$ quand $n$ augmente.

> **Conclusion.** La suite $(\lambda^n)$ converge vers $\boxed{0}$, donc la réponse est « 0 ».`,
    r`**Étape 1 — Identifier $a$ et $c$.**
Dans $A=\begin{pmatrix}a&1-a\\ 0{,}35&0{,}65\end{pmatrix}$, le coefficient $a_{11}$ est $a$ et le coefficient $a_{21}$ est $c=0{,}35$.

**Étape 2 — Former la différence.**
Par définition, $\lambda=a-c=a-0{,}35$.

**Étape 3 — Contrôler sur un exemple.**
Pour $a=0{,}8$, on obtient $\lambda=0{,}8-0{,}35=0{,}45$ ; la matrice vaut alors $\begin{pmatrix}0{,}8&0{,}2\\ 0{,}35&0{,}65\end{pmatrix}$ et $DA=(0{,}45 \quad ; \quad -0{,}45)=\lambda D$, ce qui confirme la formule.

> **Conclusion.** On obtient $\lambda=\boxed{a-0{,}35}$, soit [code]a-0.35[/code].`,
    r`**Étape 1 — Écrire l'équation de l'état stable.**
$P=(p \quad 1-p)$ vérifie $PA=P$. La première coordonnée donne $0{,}8p+0{,}6(1-p)=p$, soit $0{,}6+0{,}2p=p$, donc $0{,}8p=0{,}6$ et $p=\frac{3}{4}$. Ainsi $P=\left(\frac{3}{4} \quad \frac{1}{4}\right)$.

**Étape 2 — Contrôler la stabilité.**
La première coordonnée de $PA$ vaut $\frac{3}{4}\times0{,}8+\frac{1}{4}\times0{,}6=0{,}75$, donc $PA=P$. De plus $\lambda=0{,}8-0{,}6=0{,}2$, donc $\lvert \lambda \rvert<1$ et $P_n$ converge vers $P$ quel que soit $P_0$.

**Étape 3 — Écarter les distracteurs.**
A inverse les coordonnées ; C est la première ligne de $A$ ; D est faux car l'état stable n'est pas toujours la loi uniforme (ici $0{,}8\ne0{,}4$). Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\left(\frac{3}{4} \quad \frac{1}{4}\right)$ ».`,
    r`**Étape 1 — Calculer $P_1$.**
$P_1=P_0A=(1 \quad 0)\begin{pmatrix}0{,}6&0{,}4\\ 0{,}2&0{,}8\end{pmatrix}=(0{,}6 \quad 0{,}4)$.

**Étape 2 — Calculer $P_2$.**
$P_2=P_1A$, donc sa première coordonnée vaut $0{,}6\times0{,}6+0{,}4\times0{,}2=0{,}36+0{,}08=0{,}44$.

**Étape 3 — Contrôler par $A^2$.**
$A^2=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}2&0{,}8\end{pmatrix}\begin{pmatrix}0{,}6&0{,}4\\ 0{,}2&0{,}8\end{pmatrix}=\begin{pmatrix}0{,}44&0{,}56\\ 0{,}28&0{,}72\end{pmatrix}$. La première ligne donne bien $P_2=(0{,}44 \quad 0{,}56)$.

> **Conclusion.** La première coordonnée de $P_2$ est $\boxed{0{,}44}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Comme $P_{n+1}=P_nA$ et $PA=P$, on a $P_{n+1}-P=(P_n-P)A$. Or $P_n-P$ est un multiple de $D=(1 \quad -1)$ et $DA=\lambda D$, donc $P_{n+1}-P=\lambda(P_n-P)$ : A est vraie. Par récurrence, on en déduit $P_n-P=\lambda^n(P_0-P)$ pour tout $n$ : D est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Si $\lvert \lambda \rvert<1$, alors $\lambda^n$ tend vers $0$, donc $P_n-P=\lambda^n(P_0-P)$ tend vers le vecteur nul : $P_n$ converge vers $P$ quel que soit $P_0$. B est vraie et C est fausse, puisque la limite ne dépend pas de $P_0$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer $\lambda$.**
On lit $a=0{,}7$ et $c=0{,}2$, donc $\lambda=a-c=0{,}5=\frac{1}{2}<1$ : la convergence est acquise.

**Étape 2 — Appliquer la formule $P_n-P=\lambda^n(P_0-P)$.**
$P_0-P=\left(1-\frac{2}{5} \quad ; \quad 0-\frac{3}{5}\right)=\left(\frac{3}{5} \quad ; \quad -\frac{3}{5}\right)$. Donc la première coordonnée de $P_n$ vaut $\frac{2}{5}+\frac{3}{5}\times0{,}5^n=0{,}4+0{,}6\times0{,}5^n$.

**Étape 3 — Contrôler pour $n=0$ et $n=1$.**
Pour $n=0$ : $0{,}4+0{,}6=1$. Pour $n=1$ : $0{,}4+0{,}3=0{,}7$, ce qui est bien la première coordonnée de $P_1=P_0A=(0{,}7 \quad 0{,}3)$.

> **Conclusion.** La première coordonnée de $P_n$ est $\boxed{0{,}4+0{,}6\times0{,}5^n}$, soit [code]0.4+0.6*0.5^n[/code].`,
    r`**Étape 1 — Calculer les premiers états.**
$P_1=P_0A=(1 \quad 0)\begin{pmatrix}0&1\\ 1&0\end{pmatrix}=(0 \quad 1)$, puis $P_2=P_1A=(1 \quad 0)$, et ainsi de suite : les états alternent entre $(1 \quad 0)$ pour $n$ pair et $(0 \quad 1)$ pour $n$ impair.

**Étape 2 — Expliquer l'échec de la convergence.**
Ici $a=0$ et $c=1$, donc $\lambda=a-c=-1$. La suite $(\lambda^n)$ vaut $1,-1,1,-1,\ldots$ et ne tend pas vers $0$. La formule $P_n-P=(-1)^n(P_0-P)$ montre que $P_n$ ne converge pas.

**Étape 3 — Écarter les distracteurs.**
A est le piège : un état stable n'est pas toujours la limite de $P_n$, il faut la condition $\lvert \lambda \rvert<1$. B et D sont fausses puisque la suite alterne. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Elle alterne entre $(1 \quad 0)$ et $(0 \quad 1)$ et ne converge pas ».`,
    r`**Étape 1 — Déterminer $\lambda$ et l'état stable $P$.**
Ici $a=0{,}9$ et $c=0{,}3$, donc $\lambda=a-c=0{,}6$. L'état stable $P=(p \quad 1-p)$ vérifie $0{,}9p+0{,}3(1-p)=p$, soit $0{,}6p+0{,}3=p$, donc $0{,}4p=0{,}3$ et $p=\frac{3}{4}$.

**Étape 2 — Exprimer l'écart.**
$P_n-P=\lambda^n(P_0-P)$, donc la première coordonnée de $P_n$ vaut $\frac{3}{4}+\frac{1}{4}\times0{,}6^n$. L'écart avec $\frac{3}{4}$ est donc $\frac{1}{4}\times0{,}6^n$.

**Étape 3 — Résoudre l'inégalité.**
On veut $\frac{1}{4}\times0{,}6^n<10^{-3}$, soit $0{,}6^n<0{,}004$. Comme $\ln0{,}6<0$, cela donne $n>\frac{\ln0{,}004}{\ln0{,}6}\approx10{,}81$. Le plus petit entier convenable est donc $n=11$. Vérification : $0{,}25\times0{,}6^{10}\approx0{,}00151>10^{-3}$ et $0{,}25\times0{,}6^{11}\approx0{,}00091<10^{-3}$.

> **Conclusion.** Le plus petit entier est $\boxed{11}$.`,
    r`**Étape 1 — Vérifier la condition de convergence.**
On a $\lambda=-0{,}6$, donc $\lvert \lambda \rvert=0{,}6<1$. La condition $-1<\lambda<1$ est bien respectée.

**Étape 2 — Étudier la suite $(\lambda^n)$.**
Comme $\lvert -0{,}6 \rvert<1$, la suite $((-0{,}6)^n)$ tend vers $0$ lorsque $n$ tend vers $+\infty$. Les termes changent alternativement de signe, ce qui n'empêche pas la convergence vers $0$.

**Étape 3 — Conclure sur $P_n$.**
De $P_n-P=\lambda^n(P_0-P)$ on déduit que $P_n-P$ tend vers le vecteur nul, donc $P_n$ converge vers $P$ quel que soit $P_0$. Le signe négatif de $\lambda$ n'empêche donc pas la convergence.

> **Conclusion.** La suite $(P_n)$ converge vers $P$ quel que soit $P_0$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer $\lambda$.**
On lit $a=0{,}76$ et $c=0{,}36$, donc $\lambda=a-c=0{,}4=\frac{2}{5}$. Comme $-1<\lambda<1$, la convergence est assurée.

**Étape 2 — Trouver l'état stable.**
$P=(p \quad 1-p)$ vérifie $p=0{,}76p+0{,}36(1-p)=0{,}36+0{,}4p$, donc $0{,}6p=0{,}36$ et $p=0{,}6$. Ainsi $P=(0{,}6 \quad 0{,}4)$.

**Étape 3 — Appliquer la formule.**
$P_0-P=(0-0{,}6 \quad ; \quad 1-0{,}4)=(-0{,}6 \quad ; \quad 0{,}6)$, donc la première coordonnée de $P_n$ est $0{,}6-0{,}6\times0{,}4^n$. Pour $n=1$, on retrouve $0{,}6-0{,}24=0{,}36$, première coordonnée de $P_1=P_0A$.

> **Conclusion.** La première coordonnée est $\boxed{0{,}6-0{,}6\times0{,}4^n}$, soit [code]0.6-0.6*0.4^n[/code].`,
    r`**Étape 1 — Déterminer $a$.**
On a $c=0{,}5$ et $\lambda=a-c=0{,}2$, donc $a=0{,}2+0{,}5=0{,}7$. La matrice est $A=\begin{pmatrix}0{,}7&0{,}3\\ 0{,}5&0{,}5\end{pmatrix}$.

**Étape 2 — Résoudre l'équation de l'état stable.**
$P=(p \quad 1-p)$ vérifie $p=0{,}7p+0{,}5(1-p)=0{,}5+0{,}2p$, donc $0{,}8p=0{,}5$ et $p=\frac{0{,}5}{0{,}8}=\frac{5}{8}=0{,}625$. Ainsi $P=(0{,}625 \quad 0{,}375)$.

**Étape 3 — Contrôler.**
La première coordonnée de $PA$ vaut $0{,}625\times0{,}7+0{,}375\times0{,}5=0{,}4375+0{,}1875=0{,}625$. De plus $\lvert \lambda \rvert=0{,}2<1$, donc $P_n$ converge bien vers $P$.

> **Conclusion.** La première coordonnée de l'état stable est $\boxed{0{,}625}$.`,
    r`**Étape 1 — Calculer les coefficients $\lambda$.**
Pour $A$, $\lambda_A=0{,}7-0{,}1=0{,}6$ ; pour $B$, $\lambda_B=0{,}85-0{,}05=0{,}8$. Les deux sont dans $]-1\,;\,1[$, donc les deux chaînes convergent.

**Étape 2 — Comparer les vitesses.**
L'écart vérifie $P_n-P=\lambda^n(P_0-P)$ : il est multiplié par $\lvert \lambda \rvert$ à chaque étape. Comme $0{,}6<0{,}8$, la chaîne $A$ converge plus vite : A est vraie.

**Étape 3 — Écarter les distracteurs.**
On vérifie que $A$ et $B$ ont le même état stable : $p=\frac{0{,}1}{0{,}4}=\frac{0{,}05}{0{,}2}=\frac{1}{4}$. Cela ne rend pas leurs vitesses égales : C est fausse. B est fausse car $B$ converge, et D est fausse car $\lambda=0{,}8<1$ suffit à assurer la convergence.

> **Conclusion.** La bonne réponse est la proposition A : « La chaîne de matrice $A$ converge plus vite, car son coefficient $\lambda$ vaut $0{,}6$ contre $0{,}8$ pour $B$ ».`,
    r`**Étape 1 — Vérifier A et C.**
Pour A : $a=0{,}9$, $c=0{,}1$, donc $\lambda=0{,}8$ et $\lvert \lambda \rvert<1$ ; l'état $\left(\frac{1}{2} \quad \frac{1}{2}\right)$ vérifie $PA=\left(\frac{1}{2} \quad \frac{1}{2}\right)$, c'est donc la limite de $P_n$ : A est vraie. Pour C : $\lambda=0{,}2-0{,}9=-0{,}7$, or $\lvert -0{,}7 \rvert<1$, donc $P_n$ converge vers $P$ quel que soit $P_0$ : C est vraie.

**Étape 2 — Vérifier B et D.**
Pour B : $\left(\frac{1}{2} \quad \frac{1}{2}\right)\begin{pmatrix}0&1\\ 1&0\end{pmatrix}=\left(\frac{1}{2} \quad \frac{1}{2}\right)$, donc cet état est stable : B est fausse. Pour D : si $P_0=P$, la relation $P_{n+1}-P=(P_n-P)A$ donne $P_1-P=0$, puis $P_n=P$ par récurrence : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Calculer $DA$.**
$DA=(1 \quad -1)\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}=(a-c \quad (1-a)-(1-c))=(a-c \quad c-a)=(a-c)(1 \quad -1)=\lambda D$.

**Étape 2 — Reconnaître un multiple de $D$.**
$P_n$ et $P$ sont des états, donc la somme de leurs coordonnées vaut $1$. Leur différence $V=P_n-P$ a une somme de coordonnées nulle : si $V=(x \quad y)$, alors $y=-x$ et $V=x(1 \quad -1)=xD$. Ainsi $(P_n-P)A=xDA=x\lambda D=\lambda(P_n-P)$, ce qui justifie la réponse A.

**Étape 3 — Écarter les distracteurs.**
B est fausse en général ($P_n\ne P$ tant que $n$ est fini). C est fausse : $A$ n'est pas diagonale en général. D est fausse : $D$ n'est pas un état stable, sa somme de coordonnées vaut $0$ et non $1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $P_n-P$ est un multiple de $D$ et que $DA=\lambda D$ ».`,
    r`**Étape 1 — Exprimer $\lambda$ en fonction de $a$.**
Ici $c=0{,}25$, donc $\lambda=a-c=a-0{,}25$. Quand $a$ décrit $]0\,;\,1[$, $\lambda$ décrit $]-0{,}25\,;\,0{,}75[$.

**Étape 2 — Rendre $\lvert \lambda \rvert$ minimal.**
La distance de $\lambda$ à $0$ est minimale lorsque $\lambda=0$, c'est-à-dire $a-0{,}25=0$, soit $a=0{,}25$. Alors $A=\begin{pmatrix}0{,}25&0{,}75\\ 0{,}25&0{,}75\end{pmatrix}$ a ses deux lignes identiques.

**Étape 3 — Interpréter.**
Avec $\lambda=0$, on a $P_n-P=0^n(P_0-P)=0$ pour tout $n\ge1$ : la convergence vers $P$ est immédiate, dès le premier pas, quel que soit $P_0$. C'est la vitesse maximale possible.

> **Conclusion.** La convergence est la plus rapide pour $\boxed{0{,}25}$.`,
    r`**Étape 1 — Identifier $c$ en fonction de $a$.**
Dans la matrice $A$, le coefficient de la première colonne et de la deuxième ligne est $c=a^2$, tandis que $a$ reste le coefficient $a_{11}$.

**Étape 2 — Calculer $\lambda$.**
On a $\lambda=a-c=a-a^2=a(1-a)$.

**Étape 3 — Justifier la convergence pour tout $a\in]0\,;\,1[$.**
Pour $a\in]0\,;\,1[$, on a $a>0$ et $1-a>0$, donc $\lambda=a(1-a)>0$. De plus, le produit de deux nombres positifs de somme $1$ est au plus $\frac{1}{4}$ (maximum atteint en $a=\frac{1}{2}$). Ainsi $0<\lambda\le\frac{1}{4}<1$, donc $\lvert \lambda \rvert<1$ et $P_n$ converge vers $P$ pour tout $a\in]0\,;\,1[$.

> **Conclusion.** On obtient $\lambda=\boxed{a-a^2}$, soit [code]a-a^2[/code].`,
    r`**Étape 1 — Calculer $\lambda$ et l'état stable $P$.**
On lit $a=0{,}6$, $c=0{,}4$, donc $\lambda=0{,}2$. L'état stable vérifie $p=0{,}6p+0{,}4(1-p)=0{,}4+0{,}2p$, d'où $p=\frac{1}{2}$ et $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$.

**Étape 2 — Utiliser la formule de récurrence.**
$P_0-P=\left(\frac{1}{2} \quad ; \quad -\frac{1}{2}\right)$, donc $P_n-P=0{,}2^n\left(\frac{1}{2} \quad ; \quad -\frac{1}{2}\right)$ et $P_n=\left(\frac{1}{2}+\frac{1}{2}\times0{,}2^n \quad ; \quad \frac{1}{2}-\frac{1}{2}\times0{,}2^n\right)$.

**Étape 3 — Écarter les distracteurs.**
A correspond à $P_0=(0 \quad 1)$ ; B utilise $0{,}6$ au lieu de $0{,}2$ ; C ne vérifie pas la somme $1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\left(\frac{1}{2}+\frac{1}{2}\times0{,}2^n \quad ; \quad \frac{1}{2}-\frac{1}{2}\times0{,}2^n\right)$ ».`,
    r`**Étape 1 — Vérifier A et C.**
Ici $a=0{,}75$ et $c=0{,}25$, donc $\lambda=0{,}5$. L'état $P=\left(\frac{1}{2} \quad \frac{1}{2}\right)$ est stable car chaque coordonnée de $PA$ vaut $\frac{1}{2}(0{,}75+0{,}25)=\frac{1}{2}$ : A est vraie. Alors $P_n-P=0{,}5^n\left(\frac{1}{2} \quad ; \quad -\frac{1}{2}\right)$, d'où la première coordonnée $0{,}5+0{,}5\times0{,}5^n$ : C est vraie.

**Étape 2 — Vérifier B et D.**
$P_1=(1 \quad 0)A=(0{,}75 \quad 0{,}25)$ et $P_2$ a pour première coordonnée $0{,}75^2+0{,}25^2=0{,}625$, donc $P_2=(0{,}625 \quad 0{,}375)$ : B est vraie. Enfin, $\lvert \lambda \rvert=0{,}5<1$ assure que $P_n$ converge vers $P$ quel que soit $P_0$ : la limite ne dépend pas de l'état initial, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
  ],
  "exp-graphes-markov-p10-s3": [
    r`**Étape 1 — Relire la définition.**
Une matrice stochastique $A$ est primitive s'il existe un entier $k \ge 1$ tel que la matrice $B = A^k$ ait tous ses coefficients strictement positifs. Cela signifie qu'au bout de $k$ pas, on peut aller de n'importe quel état vers n'importe quel autre avec une probabilité non nulle.

**Étape 2 — Éliminer les distracteurs.**
A est trop fort : il exige la stricte positivité pour tout $k$, ce qui n'est pas demandé. B autorise des coefficients nuls, donc ne traduit pas la stricte positivité. D confond primitivité et signe des valeurs propres : une matrice primitive peut avoir des valeurs propres négatives, comme la matrice du triangle dont la seconde valeur propre vaut $-\frac{1}{2}$.

**Étape 3 — Conclure.**
La seule formulation exacte est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Il existe $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs. ».`,
    r`**Étape 1 — Calculer les écarts.**
On a $x_1 - y_1 = 0{,}7 - 0{,}4 = 0{,}3$ et $x_2 - y_2 = 0{,}3 - 0{,}6 = -0{,}3$.

**Étape 2 — Sommer les valeurs absolues et diviser par deux.**
$$\delta(X,Y) = \frac{1}{2}\big(\lvert 0{,}3 \rvert + \lvert -0{,}3 \rvert\big) = \frac{1}{2}(0{,}3 + 0{,}3) = 0{,}3.$$

**Étape 3 — Vérifier avec la seconde expression.**
On sait que $\delta(X,Y) = \sum_i (x_i - y_i)_+$. Ici $(0{,}3)_+ = 0{,}3$ et $(-0{,}3)_+ = 0$, donc on retrouve bien $\delta(X,Y) = 0{,}3$, valeur comprise entre $0$ et $1$.

> **Conclusion.** On a $\delta(X,Y) = \boxed{0{,}3}$.`,
    r`**Étape 1 — Utiliser la définition de $\delta$.**
On a $\delta(X,Y) = \frac{1}{2}\sum_i \lvert x_i - y_i \rvert$. Chaque terme $\lvert x_i - y_i \rvert$ est positif ou nul, donc la somme l'est aussi, et $\delta(X,Y) = 0$ équivaut à $\lvert x_i - y_i \rvert = 0$ pour tout indice $i$.

**Étape 2 — Conclure.**
Ainsi $x_i = y_i$ pour tout $i$, c'est-à-dire $X = Y$. Réciproquement, si $X = Y$, tous les écarts sont nuls et $\delta(X,Y) = 0$.

**Étape 3 — Interpréter.**
La distance $\delta$ sépare donc bien les distributions : $\delta(X,Y) = 0$ si et seulement si $X = Y$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : deux distributions telles que $\delta(X,Y) = 0$ sont égales.`,
    r`**Étape 1 — Rappeler la signification de $\rho$.**
Dans le lemme 2, si $B$ est stochastique de taille $r$ avec tous ses coefficients supérieurs ou égaux à $c > 0$, on pose $\rho = 1 - rc$. C'est le facteur de contraction de $\delta$ par $B$.

**Étape 2 — Calculer.**
Avec $r = 3$ et $c = \frac{1}{4}$, on obtient
$$\rho = 1 - 3 \times \frac{1}{4} = 1 - \frac{3}{4} = \frac{1}{4} = 0{,}25.$$

**Étape 3 — Vérifier l'inégalité.**
On a bien $rc = \frac{3}{4} \le 1$, donc $0 \le \rho < 1$ : le facteur est bien dans l'intervalle attendu pour une contraction stricte.

> **Conclusion.** Le facteur de contraction vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier les lignes de chaque matrice.**
Une matrice est stochastique si tous ses coefficients sont dans $[0,1]$ et si chaque ligne somme à $1$. Pour A : la seconde ligne vaut $0{,}2 + 0{,}7 = 0{,}9 \neq 1$. Pour B : $0{,}6 + 0{,}4 = 1$ et $0{,}3 + 0{,}7 = 1$. Pour C : $0{,}5 + 0{,}4 = 0{,}9$. Pour D : $0{,}8 + 0{,}3 = 1{,}1$.

**Étape 2 — Éliminer les distracteurs.**
A, C et D échouent au test de la somme des lignes ; seules les matrices dont chaque ligne somme à $1$ conviennent.

**Étape 3 — Conclure.**
Seule la matrice de la proposition B est une matrice de transition.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer les écarts coordonnée par coordonnée.**
On a $x_1 - y_1 = 0{,}6 - 0{,}2 = 0{,}4$, $x_2 - y_2 = 0{,}25 - 0{,}5 = -0{,}25$ et $x_3 - y_3 = 0{,}15 - 0{,}3 = -0{,}15$.

**Étape 2 — Appliquer la formule.**
$$\delta(X,Y) = \frac{1}{2}\big(\lvert 0{,}4 \rvert + \lvert -0{,}25 \rvert + \lvert -0{,}15 \rvert\big) = \frac{1}{2}(0{,}4 + 0{,}25 + 0{,}15) = \frac{0{,}8}{2} = 0{,}4.$$

**Étape 3 — Vérifier avec les parties positives.**
Les parties positives sont $(0{,}4)_+ = 0{,}4$, $(-0{,}25)_+ = 0$ et $(-0{,}15)_+ = 0$, de somme $0{,}4$. Les deux expressions de $\delta$ concordent : $\delta(X,Y) = 0{,}4$.

> **Conclusion.** On a $\delta(X,Y) = \boxed{0{,}4}$.`,
    r`**Étape 1 — Interpréter $A^2$.**
Le coefficient $(A^2)_{ij}$ est la probabilité d'aller de $i$ à $j$ en deux pas. Sur $K_3$, il y a pour cela un seul intermédiaire possible : le troisième sommet, différent de $i$ et de $j$.

**Étape 2 — Calculer les coefficients.**
Si $i = j$, on part de $i$, on va vers l'un des $2$ autres sommets (probabilité $\frac{1}{2}$) puis on revient en $i$ (probabilité $\frac{1}{2}$), soit $2 \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{2}$. Si $i \neq j$, l'intermédiaire est imposé : $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$. Ainsi $A^2 = \frac{1}{4}(J_3 + I_3)$, dont les coefficients diagonaux valent $\frac{1}{2}$ et les autres $\frac{1}{4}$.

**Étape 3 — Conclure.**
Le plus petit coefficient de $A^2$ est $\frac{1}{4} = 0{,}25$.

> **Conclusion.** Le plus petit coefficient de $A^2$ vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Relire la preuve du lemme 1.**
Pour toute matrice stochastique $A$, on écrit $(XA - YA)_j = \sum_i (x_i - y_i) a_{ij}$, puis on majore la partie positive en utilisant $(u+v)_+ \le u_+ + v_+$ et $a_{ij} \ge 0$. En sommant sur $j$ et en utilisant que chaque ligne de $A$ somme à $1$, on obtient $\delta(XA, YA) \le \delta(X,Y)$.

**Étape 2 — Éliminer les distracteurs.**
A donne l'inégalité inverse. B est fausse en général : prendre $A = I$ et $X \neq Y$. C restreint à tort l'inégalité aux matrices primitives : le lemme 1 vaut pour toute matrice stochastique, sans hypothèse de primitivité.

**Étape 3 — Conclure.**
La proposition D est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition D : « Pour toute matrice stochastique $A$, $\delta(XA,YA) \le \delta(X,Y)$. ».`,
    r`**Étape 1 — Calculer $XB$.**
Comme toutes les lignes de $B = \frac{1}{4}J_4$ sont égales à $\begin{pmatrix} 1/4 & 1/4 & 1/4 & 1/4 \end{pmatrix}$ et que $X$ est une distribution, $XB$ est la distribution uniforme $\begin{pmatrix} 1/4 & 1/4 & 1/4 & 1/4 \end{pmatrix}$.

**Étape 2 — Calculer $YB$.**
De même, $YB$ est combinaison des lignes de $B$ avec des coefficients de somme $1$, donc $YB = \begin{pmatrix} 1/4 & 1/4 & 1/4 & 1/4 \end{pmatrix}$ également.

**Étape 3 — Conclure.**
Ainsi $XB = YB$, donc $\delta(XB,YB) = 0$. C'est cohérent avec le lemme 2 : ici $c = \frac{1}{4}$, $r = 4$, $\rho = 0$.

> **Conclusion.** On a $\delta(XB,YB) = \boxed{0}$.`,
    r`**Étape 1 — Calculer les puissances de $A$.**
On a $A^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}^2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$. Plus généralement, $A^k = A$ si $k$ est impair et $A^k = I_2$ si $k$ est pair.

**Étape 2 — Chercher un $k$ convenable.**
Pour $k$ impair, $A^k = A$ possède deux coefficients nuls ; pour $k$ pair, $A^k = I_2$ possède deux coefficients nuls. Il n'existe donc aucun $k \ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs.

**Étape 3 — Conclure.**
La matrice n'est pas primitive : elle est périodique de période $2$ et ne possède pas d'unique état stable attractif.

> **Conclusion.** La réponse est « non » : la matrice $A$ n'est pas primitive.`,
    r`**Étape 1 — Appliquer la majoration du théorème.**
Le théorème de convergence donne, pour $n = 4$, $k = 2$ et $\rho = \frac{1}{4}$ :
$$\delta(P_4, P_*) \le \rho^{\lfloor 4/2 \rfloor} = \left(\frac{1}{4}\right)^2 = \frac{1}{16}.$$

**Étape 2 — Passer à l'écriture décimale.**
On a $\frac{1}{16} = 0{,}0625$. Cette borne est indépendante de la distribution initiale $P_0$, car $\delta(P_0,P_*) \le 1$.

**Étape 3 — Vérifier la cohérence.**
Sur le triangle, la vitesse réelle par deux étapes vaut $\left(-\frac{1}{2}\right)^2 = \frac{1}{4}$, ce qui coïncide avec le facteur $\rho = \frac{1}{4}$ : la borne est ici exactement la vitesse de convergence.

> **Conclusion.** La borne numérique vaut $\boxed{0{,}0625}$.`,
    r`**Étape 1 — Compter les chemins de longueur $2$.**
Sur $K_5$, chaque sommet a $4$ voisins et la matrice de transition a pour coefficients $\frac{1}{4}$ hors de la diagonale et $0$ sur la diagonale. Pour $A^2$ : de $i$ à $i$, on choisit l'un des $4$ intermédiaires différents de $i$, chacun avec la probabilité $\frac{1}{4} \times \frac{1}{4} = \frac{1}{16}$, donc $(A^2)_{ii} = \frac{4}{16} = \frac{1}{4}$.

**Étape 2 — Calculer les coefficients hors diagonale.**
Pour $j \neq i$, l'intermédiaire doit être différent de $i$ et de $j$, soit $5 - 2 = 3$ choix, chacun de probabilité $\frac{1}{16}$. Ainsi $(A^2)_{ij} = \frac{3}{16} = 0{,}1875$.

**Étape 3 — Comparer et conclure.**
On compare $\frac{1}{4} = \frac{4}{16}$ et $\frac{3}{16}$ : le plus petit coefficient est $\frac{3}{16} = 0{,}1875$. Cela correspond à la formule $c = \frac{n-2}{(n-1)^2}$ avec $n = 5$.

> **Conclusion.** Le plus petit coefficient de $A^2$ vaut $\boxed{0{,}1875}$.`,
    r`**Étape 1 — Se rappeler la structure de la preuve.**
La suite $(P_{mk})_{m \ge 0}$ vérifie, par le lemme 2, $\delta(P_{(m+1)k}, P_{mk}) \le \rho^m \delta(P_k,P_0)$. Pour $m' > m$, l'inégalité triangulaire donne $\delta(P_{m'k},P_{mk}) \le \frac{\rho^m}{1-\rho}\delta(P_k,P_0)$, qui tend vers $0$ car $0 \le \rho < 1$.

**Étape 2 — Identifier l'argument de convergence.**
La suite est donc de Cauchy. L'ensemble des distributions de taille $r$ est un compact de $\mathbb{R}^r$ (fermé et borné), et toute suite de Cauchy dans un compact converge. Sa limite $L$ est encore une distribution.

**Étape 3 — Éliminer les distracteurs.**
B est faux : la suite n'a aucune raison d'être croissante. C est faux car $0 \le \rho < 1$. D est faux : $P_0$ est arbitraire. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que c'est une suite de Cauchy dans l'ensemble compact des distributions. ».`,
    r`**Étape 1 — Vérifier A.**
On a $\sum_i (x_i - y_i) = \sum_i x_i - \sum_i y_i = 1 - 1 = 0$. En séparant les termes positifs et négatifs, $\sum_i (x_i - y_i)_+ = \sum_i (y_i - x_i)_+ = \frac{1}{2}\sum_i \lvert x_i - y_i \rvert = \delta(X,Y)$. A est donc vraie.

**Étape 2 — Vérifier B, C et D.**
B est fausse : il manque le facteur $\frac{1}{2}$. C est vraie : $\delta$ est une demi-somme de valeurs absolues d'écarts entre distributions, donc $0 \le \delta(X,Y) \le 1$. D est fausse : $\delta(X,Y) = 0$ exige l'égalité de toutes les coordonnées, pas seulement de la première.

**Étape 3 — Conclure.**
Les seules propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\delta(X,Y) = \sum_i (x_i - y_i)_+$. » et la proposition C : « $0 \le \delta(X,Y) \le 1$. ».`,
    r`**Étape 1 — Calculer $XB$ et $YB$.**
On a $XB = \begin{pmatrix} 1 & 0 \end{pmatrix} B = \begin{pmatrix} 0{,}7 & 0{,}3 \end{pmatrix}$ et $YB = \begin{pmatrix} 0 & 1 \end{pmatrix} B = \begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$.

**Étape 2 — Calculer la distance.**
$$\delta(XB,YB) = \frac{1}{2}\big(\lvert 0{,}7 - 0{,}4 \rvert + \lvert 0{,}3 - 0{,}6 \rvert\big) = \frac{1}{2}(0{,}3 + 0{,}3) = 0{,}3.$$

**Étape 3 — Vérifier la majoration du lemme 2.**
Ici $r = 2$ et $c = 0{,}3$, donc $\rho = 1 - 2 \times 0{,}3 = 0{,}4$ et $\delta(X,Y) = 1$. Le lemme 2 annonce $\delta(XB,YB) \le 0{,}4 \times 1 = 0{,}4$, ce qui est bien vérifié par $0{,}3 \le 0{,}4$.

> **Conclusion.** On a $\delta(XB,YB) = \boxed{0{,}3}$.`,
    r`**Étape 1 — Préciser le contexte.**
Sur $K_n$ avec $n \ge 3$, la matrice de transition $A$ a pour coefficients $\frac{1}{n-1}$ hors de la diagonale et $0$ sur la diagonale. On prend $k = 2$ et $B = A^2$.

**Étape 2 — Calculer $c$ puis $\rho$.**
Les coefficients de $A^2$ sont $\frac{1}{n-1}$ sur la diagonale et $\frac{n-2}{(n-1)^2}$ hors diagonale, donc $c = \frac{n-2}{(n-1)^2}$. Alors
$$\rho = 1 - nc = 1 - \frac{n(n-2)}{(n-1)^2} = \frac{(n-1)^2 - n(n-2)}{(n-1)^2}.$$

**Étape 3 — Simplifier.**
Le numérateur vaut $n^2 - 2n + 1 - n^2 + 2n = 1$, donc $\rho = \frac{1}{(n-1)^2}$. On vérifie que $\rho < 1$ et $\rho \ge 0$ pour $n \ge 3$.

> **Conclusion.** On a $\rho = \boxed{1/(n-1)^2}$.`,
    r`**Étape 1 — Interpréter les puissances de $A$.**
La matrice $A$ décrit une marche sur quatre états disposés en cycle : à chaque pas, on reste sur place avec la probabilité $\frac{1}{4}$ ou l'on avance d'un cran dans le sens croissant avec la probabilité $\frac{3}{4}$. Le coefficient $(A^k)_{ij}$ est la probabilité d'aller de $i$ à $j$ en $k$ pas.

**Étape 2 — Examiner $k = 1$ et $k = 2$.**
Pour $k = 1$, chaque ligne possède des zéros. Pour $k = 2$, à partir de l'état $1$, on peut rester en $1$, avancer de $1$ cran ou de $2$ crans, mais jamais reculer de $1$ cran (c'est-à-dire atteindre l'état $4$) : $(A^2)_{14} = 0$. Donc $A^2$ possède encore des zéros.

**Étape 3 — Examiner $k = 3$.**
En trois pas, on peut rester sur place (probabilité $(1/4)^3 > 0$) ou avancer de $1$, $2$ ou $3$ crans, chacun avec une probabilité strictement positive ; les quatre destinations sont donc atteintes. Ainsi tous les coefficients de $A^3$ sont strictement positifs et $k = 3$ est le plus petit entier convenable.

> **Conclusion.** Le plus petit entier $k$ est $\boxed{3}$.`,
    r`**Étape 1 — Examiner B.**
La matrice $\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$ a déjà tous ses coefficients strictement positifs pour $k = 1$ : elle est primitive. B convient.

**Étape 2 — Examiner A, C et D.**
La matrice d'échange $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ vérifie $A^2 = I_2$ : ses puissances ont toujours des zéros, elle n'est pas primitive. La matrice identité $I_2$ vérifie $I_2^k = I_2$ pour tout $k$ : elle n'est pas primitive non plus. Pour $D = \begin{pmatrix} 0 & 1 \\ 1/2 & 1/2 \end{pmatrix}$, on calcule $D^2 = \begin{pmatrix} 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}$, dont tous les coefficients sont strictement positifs : D est primitive.

**Étape 3 — Conclure.**
Les matrices primitives sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 0 & 1 \\ 1/2 & 1/2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser la stabilité par $B = A^k$.**
Si $P$ est stable pour $A$, alors $PA = P$, donc $PB = PA^k = P$. De même $QB = Q$. Ainsi $\delta(P,Q) = \delta(PB,QB)$.

**Étape 2 — Appliquer le lemme 2.**
Comme $B$ a tous ses coefficients supérieurs ou égaux à $c > 0$, le lemme 2 donne $\delta(PB,QB) \le (1 - rc)\delta(P,Q) = \rho\,\delta(P,Q)$. On en déduit $0 \le \delta(P,Q) \le \rho\,\delta(P,Q)$, soit $(1 - \rho)\delta(P,Q) \le 0$.

**Étape 3 — Conclure.**
Comme $\rho = 1 - rc \in [0,1[$, on a $1 - \rho > 0$, donc $\delta(P,Q) \le 0$, d'où $\delta(P,Q) = 0$ et $P = Q$. L'état stable est unique. A est faux car $rc \le 1$ entraîne $\rho \ge 0$ ; B et D contredisent l'égalité ci-dessus.

> **Conclusion.** La bonne réponse est la proposition C : « Que $\delta(P,Q) = 0$, donc $P = Q$ : l'état stable est unique. ».`,
    r`**Étape 1 — Calculer $A^2$.**
On a
$$A^2 = \begin{pmatrix} 1/5 & 4/5 \\ 1/2 & 1/2 \end{pmatrix}^2 = \begin{pmatrix} \frac{1}{25} + \frac{2}{5} & \frac{4}{25} + \frac{2}{5} \\ \frac{1}{10} + \frac{1}{4} & \frac{2}{5} + \frac{1}{4} \end{pmatrix} = \begin{pmatrix} 11/25 & 14/25 \\ 7/20 & 13/20 \end{pmatrix}.$$

**Étape 2 — Identifier $c$.**
En écriture décimale, $11/25 = 0{,}44$, $14/25 = 0{,}56$, $7/20 = 0{,}35$ et $13/20 = 0{,}65$. Le plus petit coefficient est donc $c = \frac{7}{20} = 0{,}35$.

**Étape 3 — Calculer $\rho$.**
Avec $r = 2$, on obtient $\rho = 1 - 2c = 1 - 0{,}7 = 0{,}3$. On vérifie que $\rho \in [0,1[$, ce qui confirme la contraction stricte en deux étapes.

> **Conclusion.** On a $\rho = \boxed{0{,}3}$.`,
  ],
  "exp-graphes-markov-p10-s4": [
    r`**Étape 1 — Relire la définition.**
Une matrice $A$ est doublement stochastique si $A$ et $A^{\mathsf{T}}$ sont stochastiques. Concrètement, ses coefficients sont dans $[0,1]$, chaque ligne somme à $1$ et chaque colonne somme à $1$.

**Étape 2 — Éliminer les distracteurs.**
A est fausse car la symétrie n'est pas nécessaire : $\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ n'est pas symétrique mais est doublement stochastique. B est incomplète : il manque la condition sur les colonnes. D est fausse : une matrice stochastique peut avoir des coefficients nuls, comme une matrice de permutation.

**Étape 3 — Conclure.**
La proposition C est la seule définition complète.

> **Conclusion.** La bonne réponse est la proposition C : « Elle et sa transposée sont stochastiques : ses lignes et ses colonnes somment à $1$. ».`,
    r`**Étape 1 — Traduire la condition sur les lignes.**
Notons la seconde ligne $\begin{pmatrix} a_{21} & a_{22} \end{pmatrix}$. Comme chaque ligne somme à $1$, on a $a_{21} + a_{22} = 1$.

**Étape 2 — Traduire la condition sur les colonnes.**
La première colonne vaut $0{,}3 + a_{21}$ et doit sommer à $1$, donc $a_{21} = 1 - 0{,}3 = 0{,}7$. De même, la seconde colonne donne $0{,}7 + a_{22} = 1$, soit $a_{22} = 0{,}3$.

**Étape 3 — Vérifier.**
La matrice est $\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}7 & 0{,}3 \end{pmatrix}$ : ses lignes somment à $1$ et ses colonnes aussi. Le coefficient demandé est $a_{21} = 0{,}7$.

> **Conclusion.** On a $a_{21} = \boxed{0{,}7}$.`,
    r`**Étape 1 — Vérifier les lignes.**
La première ligne vaut $0 + 1 = 1$ et la seconde $1 + 0 = 1$ : la matrice est stochastique.

**Étape 2 — Vérifier les colonnes.**
La première colonne vaut $0 + 1 = 1$ et la seconde $1 + 0 = 1$ : la transposée $A^{\mathsf{T}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = A$ est stochastique elle aussi.

**Étape 3 — Conclure.**
La matrice est donc doublement stochastique. On remarque qu'elle n'est pas primitive : $A^2 = I_2$, elle décrit un échange périodique entre les deux états.

> **Conclusion.** La réponse est « oui » : la matrice $A$ est doublement stochastique.`,
    r`**Étape 1 — Écrire l'équilibre détaillé.**
La condition d'équilibre détaillé pour la paire d'états $(1,2)$ s'écrit $\pi_1 a_{12} = \pi_2 a_{21}$.

**Étape 2 — Calculer le membre de gauche.**
On a $\pi_1 a_{12} = \frac{1}{4} \times \frac{3}{5} = \frac{3}{20}$. Donc $\frac{3}{4} a_{21} = \frac{3}{20}$.

**Étape 3 — Résoudre.**
$$a_{21} = \frac{3/20}{3/4} = \frac{3}{20} \times \frac{4}{3} = \frac{4}{20} = \frac{1}{5} = 0{,}2.$$
On peut vérifier que le flux dans l'autre sens offre la même valeur $0{,}2$.

> **Conclusion.** On a $a_{21} = \boxed{0{,}2}$.`,
    r`**Étape 1 — Écrire le système d'état stable.**
On cherche $\pi = \begin{pmatrix} p & q \end{pmatrix}$ tel que $\pi A = \pi$ et $p + q = 1$. La première équation donne $0{,}6p + 0{,}1q = p$, soit $0{,}1q = 0{,}4p$, donc $q = 4p$.

**Étape 2 — Normaliser.**
Comme $p + q = 1$, on obtient $p + 4p = 1$, soit $5p = 1$, d'où $p = 0{,}2$ et $q = 0{,}8$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
On contrôle que $\begin{pmatrix} 0{,}2 & 0{,}8 \end{pmatrix} A = \begin{pmatrix} 0{,}2 \times 0{,}6 + 0{,}8 \times 0{,}1 & 0{,}2 \times 0{,}4 + 0{,}8 \times 0{,}9 \end{pmatrix} = \begin{pmatrix} 0{,}2 & 0{,}8 \end{pmatrix}$. Les valeurs $0{,}4$ et $0{,}1$ sont les coefficients hors diagonale, $0{,}8$ est $\pi_2$. La bonne valeur est $\pi_1 = 0{,}2$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}2$ ».`,
    r`**Étape 1 — Calculer $P_1$.**
On a $P_1 = P_0 A = \begin{pmatrix} 1 & 0 \end{pmatrix} \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix} = \begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}$.

**Étape 2 — Calculer $P_2$.**
Puis $P_2 = P_1 A$, donc la première coordonnée vaut
$$(P_2)_1 = 0{,}8 \times 0{,}8 + 0{,}2 \times 0{,}4 = 0{,}64 + 0{,}08 = 0{,}72.$$

**Étape 3 — Contrôler.**
La seconde coordonnée vaut $0{,}8 \times 0{,}2 + 0{,}2 \times 0{,}6 = 0{,}16 + 0{,}12 = 0{,}28$, et $0{,}72 + 0{,}28 = 1$. On peut aussi calculer directement $A^2$ : sa première ligne est $\begin{pmatrix} 0{,}72 & 0{,}28 \end{pmatrix}$.

> **Conclusion.** On a $(P_2)_1 = \boxed{0{,}72}$.`,
    r`**Étape 1 — Calculer les degrés.**
Les sommets du triangle ont les degrés suivants : le sommet $1$ est relié à $2$, $3$ et $4$, donc $\deg(1) = 3$ ; les sommets $2$ et $3$ ont chacun deux voisins, donc $\deg(2) = \deg(3) = 2$ ; la feuille $4$ a $\deg(4) = 1$.

**Étape 2 — Appliquer la formule de la distribution stationnaire.**
Le nombre d'arêtes est $|E| = 4$ (trois arêtes du triangle et l'arête $1$-$4$), donc $2|E| = 8$. La distribution stationnaire est proportionnelle aux degrés : $\pi_i = \frac{\deg(i)}{2|E|}$.

**Étape 3 — Calculer $\pi_1$.**
On obtient $\pi_1 = \frac{3}{8} = 0{,}375$. On vérifie que la somme vaut $\frac{3+2+2+1}{8} = 1$.

> **Conclusion.** La probabilité stationnaire du sommet $1$ est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Calculer $(UA)_j$.**
Pour la loi uniforme $U = \left(\frac{1}{r}\ \cdots\ \frac{1}{r}\right)$ et une matrice doublement stochastique $A$, on a pour chaque colonne $j$ :
$$(UA)_j = \sum_{i=1}^{r} \frac{1}{r} a_{ij} = \frac{1}{r} \sum_{i=1}^{r} a_{ij} = \frac{1}{r} \times 1 = \frac{1}{r},$$
car la colonne $j$ somme à $1$.

**Étape 2 — Éliminer les distracteurs.**
La distribution $\begin{pmatrix} 1 & 0 & \cdots & 0 \end{pmatrix}$ n'est pas stable en général : sur $K_3$, le marcheur quitte le sommet $1$ au premier pas. La distribution proportionnelle aux degrés concerne les graphes non orientés, pas une matrice quelconque. D est faux car la loi uniforme est justement toujours stable.

**Étape 3 — Conclure.**
La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « La loi uniforme $U = \left(\frac{1}{r}\ \cdots\ \frac{1}{r}\right)$. ».`,
    r`**Étape 1 — Calculer les degrés et $2|E|$.**
Le triangle apporte $3$ arêtes et les deux feuilles $2$ arêtes, donc $|E| = 5$ et $2|E| = 10$. Les degrés sont $\deg(1) = 2 + 2 = 4$, $\deg(2) = \deg(3) = 2$ et $\deg(4) = \deg(5) = 1$.

**Étape 2 — Écrire le flux détaillé.**
La distribution stationnaire est $\pi_i = \frac{\deg(i)}{2|E|}$, donc $\pi_1 = \frac{4}{10} = 0{,}4$. Depuis le sommet $1$, la marche choisit chacun de ses $4$ voisins avec la probabilité $a_{14} = \frac{1}{4}$.

**Étape 3 — Calculer.**
Ainsi $\pi_1 a_{14} = 0{,}4 \times \frac{1}{4} = 0{,}1$. On retrouve bien $\frac{1}{2|E|} = \frac{1}{10} = 0{,}1$, valeur commune à toutes les arêtes du graphe dans l'équilibre détaillé.

> **Conclusion.** Le flux vaut $\pi_1 a_{14} = \boxed{0{,}1}$.`,
    r`**Étape 1 — Rappeler le statut de la distribution $\pi$.**
Sur tout graphe non orienté sans sommet isolé, la distribution $\pi_i = \frac{\deg(i)}{2|E|}$ vérifie l'équilibre détaillé, donc elle est stable, même si le graphe est déconnecté ou biparti.

**Étape 2 — Étudier la convergence.**
En revanche, la convergence de $P_n$ vers $\pi$ depuis toute distribution initiale demande que le graphe soit connexe et non biparti. Sur un graphe biparti connexe, la marche est périodique de période $2$ : partant d'un sommet, elle reste alternativement dans l'une puis l'autre classe, et ne converge pas.

**Étape 3 — Conclure.**
La réponse est donc non : la stabilité de $\pi$ ne suffit pas à assurer la convergence.

> **Conclusion.** La réponse est « non » : sur un graphe biparti connexe, la marche ne converge pas vers la distribution proportionnelle aux degrés.`,
    r`**Étape 1 — Identifier $a$, $b$ puis l'état stable.**
On a $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a = 0{,}3$ et $b = 0{,}2$. Alors $a + b = 0{,}5$, $\lambda = 1 - a - b = 0{,}5$, et l'état stable est $\pi = \begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix} = \begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$.

**Étape 2 — Utiliser la formule des puissances.**
La matrice $\Pi$ a ses deux lignes égales à $\begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$, et l'on a $A^n = \Pi + \lambda^{n-1}(A - \Pi)$ pour $n \ge 1$. Le coefficient $(1,2)$ de $A - \Pi$ vaut $0{,}3 - 0{,}6 = -0{,}3$. Pour $n = 3$, $\lambda^{n-1} = 0{,}5^2 = 0{,}25$, donc
$$(A^3)_{12} = 0{,}6 + 0{,}25 \times (-0{,}3) = 0{,}6 - 0{,}075 = 0{,}525.$$

**Étape 3 — Vérifier par un calcul direct.**
On calcule $A^2 = \begin{pmatrix} 0{,}7 \times 0{,}7 + 0{,}3 \times 0{,}2 & 0{,}7 \times 0{,}3 + 0{,}3 \times 0{,}8 \\ 0{,}2 \times 0{,}7 + 0{,}8 \times 0{,}2 & 0{,}2 \times 0{,}3 + 0{,}8 \times 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}55 & 0{,}45 \\ 0{,}3 & 0{,}7 \end{pmatrix}$. Puis $(A^3)_{12}$ est le produit de la ligne $1$ de $A^2$ par la colonne $2$ de $A$ : $0{,}55 \times 0{,}3 + 0{,}45 \times 0{,}8 = 0{,}165 + 0{,}36 = 0{,}525$. Les deux méthodes concordent.

> **Conclusion.** On a $(A^3)_{12} = \boxed{0{,}525}$.`,
    r`**Étape 1 — Calculer les degrés.**
Le graphe $K_4$ donne à chacun des sommets $1$, $2$, $3$, $4$ trois voisins dans le $K_4$. Le sommet $1$ et le sommet $2$ reçoivent en plus l'arête vers $5$, donc $\deg(1) = \deg(2) = 4$. Les sommets $3$ et $4$ gardent le degré $3$, et le sommet $5$ a degré $2$.

**Étape 2 — Calculer $2|E|$.**
La somme des degrés vaut $4 + 4 + 3 + 3 + 2 = 16$, donc $2|E| = 16$, c'est-à-dire $|E| = 8$ arêtes (les $6$ de $K_4$ plus les $2$ arêtes issues de $5$).

**Étape 3 — Appliquer la formule.**
La probabilité stationnaire du sommet $5$ est $\pi_5 = \frac{\deg(5)}{2|E|} = \frac{2}{16} = \frac{1}{8} = 0{,}125$.

> **Conclusion.** La probabilité stationnaire du sommet $5$ est $\boxed{0{,}125}$.`,
    r`**Étape 1 — Vérifier A.**
Si $A$ est doublement stochastique, la colonne $j$ somme à $1$, donc $(UA)_j = \frac{1}{r}\sum_i a_{ij} = \frac{1}{r}$. La loi uniforme est stable : A est vraie.

**Étape 2 — Vérifier B et C.**
B est fausse : la matrice de permutation $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est doublement stochastique mais pas primitive (ses puissances alternent). C est vraie : si $\pi_i a_{ij} = \pi_j a_{ji}$ pour tous $i, j$, alors
$$(\pi A)_j = \sum_i \pi_i a_{ij} = \sum_i \pi_j a_{ji} = \pi_j \sum_i a_{ji} = \pi_j,$$
donc $\pi A = \pi$.

**Étape 3 — Vérifier D.**
D est fausse : l'équilibre détaillé $\pi_i a_{ij} = \frac{1}{2|E|} = \pi_j a_{ji}$ est vérifié pour toute arête, que le graphe soit connexe ou non, biparti ou non. La distribution proportionnelle aux degrés est donc toujours stable.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ est doublement stochastique, la loi uniforme est stable. » et la proposition C : « Si $\pi$ vérifie l'équilibre détaillé $\pi_i a_{ij} = \pi_j a_{ji}$ pour tous $i, j$, alors $\pi A = \pi$. ».`,
    r`**Étape 1 — Éliminer les matrices de permutation.**
Les propositions A, B et C sont des matrices de permutation : chacune de leurs puissances reste une matrice de permutation, avec exactement un $1$ par ligne et par colonne et des zéros ailleurs. Elles ne peuvent donc jamais avoir tous leurs coefficients strictement positifs : elles ne sont pas primitives.

**Étape 2 — Étudier D.**
Pour $D = \begin{pmatrix} 0{,}2 & 0{,}8 \\ 0{,}8 & 0{,}2 \end{pmatrix}$, on calcule
$$D^2 = \begin{pmatrix} 0{,}04 + 0{,}64 & 0{,}16 + 0{,}16 \\ 0{,}16 + 0{,}16 & 0{,}64 + 0{,}04 \end{pmatrix} = \begin{pmatrix} 0{,}68 & 0{,}32 \\ 0{,}32 & 0{,}68 \end{pmatrix}.$$
Tous les coefficients de $D^2$ sont strictement positifs, donc $D$ est primitive (avec $k = 2$).

**Étape 3 — Conclure.**
Seule la proposition D est primitive.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 0{,}2 & 0{,}8 \\ 0{,}8 & 0{,}2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier A.**
La formule est $A^n = \Pi + \lambda^{n-1}(A - \Pi)$ pour $n \ge 1$, où $\Pi$ a ses deux lignes égales à l'état stable. Pour $n = 1$, elle s'écrit $A = \Pi + (A - \Pi)$ et est vraie ; la récurrence utilise $\Pi A = A \Pi = \Pi$ et $(A - \Pi)^2 = \lambda (A - \Pi)$. A est donc vraie.

**Étape 2 — Vérifier B et C.**
B est vraie : comme $a, b \in ]0,1[$, on a $0 < a+b < 2$ et $a+b \neq 1$, donc $\lambda = 1 - a - b \in ]-1,1[$ et $|\lambda| < 1$. Ainsi $\lambda^n \to 0$ et $P_n = P_0 A^n$ tend vers $P_0 \Pi = \Pi$ (car les lignes de $\Pi$ sont l'état stable), c'est-à-dire vers l'état stable. C est fausse : $A - \Pi$ n'est pas nulle en général, ses coefficients traduisent l'écart à la limite.

**Étape 3 — Vérifier D.**
D est vraie : si $\lambda < 0$, le terme $\lambda^n (A - \Pi)$ change de signe à chaque pas et tend vers $0$ en module ; les coordonnées de $P_n$ oscillent donc de part et d'autre de leur limite avant de s'en rapprocher.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n \ge 1$, $A^n = \Pi + \lambda^{n-1}(A - \Pi)$. », la proposition B : « Pour toute distribution initiale $P_0$, la suite $P_n = P_0 A^n$ converge vers l'état stable. » et la proposition D : « Si $\lambda < 0$, les coordonnées de $P_n$ oscillent autour de leur limite avant de converger. ».`,
    r`**Étape 1 — Démontrer l'équilibre détaillé.**
Pour une arête $i \sim j$, on a $\pi_i a_{ij} = \frac{\deg(i)}{2|E|} \times \frac{1}{\deg(i)} = \frac{1}{2|E|}$ et de même $\pi_j a_{ji} = \frac{1}{2|E|}$. Pour une non-arête, les deux membres sont nuls. Donc $\pi_i a_{ij} = \pi_j a_{ji}$ pour tous $i, j$ : l'équilibre détaillé est vérifié et $\pi$ est stable.

**Étape 2 — Examiner les autres propositions.**
A est fausse : d'après ce qui précède, $\pi$ est stable sans aucune hypothèse de connexité ni de non-bipartition. C est fausse : sur un graphe biparti connexe, $\pi$ n'est pas l'unique état stable attractif, car la marche oscille et ne converge pas. D est fausse : la loi uniforme n'est stable que si le graphe est régulier (tous les degrés égaux).

**Étape 3 — Conclure.**
Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « La distribution $\pi_i = \frac{\deg(i)}{2|E|}$ vérifie l'équilibre détaillé et est stable pour tout graphe sans sommet isolé. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a = 0{,}1$ et $b = 0{,}2$. L'état stable est $\pi = \begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix} = \begin{pmatrix} \frac{2}{3} & \frac{1}{3} \end{pmatrix}$, et $\lambda = 1 - a - b = 0{,}7$.

**Étape 2 — Expression de la distance.**
Pour une chaîne à deux états, $P_n - \pi = \lambda^n (P_0 - \pi)$. La distance $\delta$ étant homogène, $\delta(P_n,\pi) = |\lambda|^n \delta(P_0,\pi)$. Ici $\delta(P_0,\pi) = \frac{1}{2}\left(\lvert 1 - \frac{2}{3} \rvert + \lvert 0 - \frac{1}{3} \rvert\right) = \frac{1}{3}$. Donc $\delta(P_n,\pi) = \frac{1}{3} \times 0{,}7^n$.

**Étape 3 — Résoudre l'inégalité.**
On veut $\frac{1}{3} \times 0{,}7^n < 10^{-3}$, soit $0{,}7^n < 3 \times 10^{-3} = 0{,}003$. On calcule $0{,}7^{16} \approx 0{,}00332 > 0{,}003$ et $0{,}7^{17} \approx 0{,}00233 < 0{,}003$. La plus petite valeur convenable est donc $n = 17$. On vérifie : $\delta(P_{16},\pi) \approx 0{,}00111 > 10^{-3}$ et $\delta(P_{17},\pi) \approx 0{,}00078 < 10^{-3}$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{17}$.`,
    r`**Étape 1 — Écrire le système d'état stable.**
On cherche $\pi = \begin{pmatrix} p & q & r \end{pmatrix}$ tel que $\pi A = \pi$ et $p + q + r = 1$. La première équation donne $\frac{1}{2}p + \frac{1}{4}q = p$, soit $\frac{1}{4}q = \frac{1}{2}p$, donc $q = 2p$.

**Étape 2 — Utiliser la troisième équation.**
La troisième équation donne $\frac{1}{4}q + \frac{3}{4}r = r$, soit $\frac{1}{4}q = \frac{1}{4}r$, donc $r = q = 2p$. La deuxième équation est alors redondante : $\frac{1}{2}p + \frac{1}{2}q + \frac{1}{4}r = \frac{1}{2}p + p + \frac{1}{2}p = 2p = q$, ce qui illustre que $PA = P$ ne fournit que $r - 1$ équations indépendantes.

**Étape 3 — Normaliser et conclure.**
La condition $p + q + r = 1$ donne $p + 2p + 2p = 5p = 1$, donc $p = \frac{1}{5} = 0{,}2$. Ainsi $\pi = \begin{pmatrix} 0{,}2 & 0{,}4 & 0{,}4 \end{pmatrix}$. Comme $A^2$ a tous ses coefficients strictement positifs, $A$ est primitive et $P_n$ converge vers $\pi$ depuis toute distribution initiale. Donc la probabilité de l'état $1$ tend vers $0{,}2$.

> **Conclusion.** On a $\pi_1 = \boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer les degrés de l'étoile.**
L'étoile $K_{1,n-1}$ possède un centre de degré $n-1$ et $n-1$ feuilles de degré $1$. La somme des degrés vaut $(n-1) + (n-1) \times 1 = 2(n-1)$, ce qui correspond bien à $2|E|$ avec $|E| = n-1$ arêtes.

**Étape 2 — Appliquer la formule de la distribution stationnaire.**
Pour la marche aléatoire simple sur un graphe non orienté, la distribution stationnaire est $\pi_i = \frac{\deg(i)}{2|E|}$. Pour une feuille, le degré vaut $1$, donc sa probabilité stationnaire est $\frac{1}{2(n-1)}$.

**Étape 3 — Vérifier.**
La probabilité du centre vaut $\frac{n-1}{2(n-1)} = \frac{1}{2}$, et la somme des probabilités des $n-1$ feuilles vaut $(n-1) \times \frac{1}{2(n-1)} = \frac{1}{2}$. Le total vaut bien $1$. L'expression attendue est $1/(2*(n-1))$.

> **Conclusion.** La probabilité stationnaire d'une feuille est $\boxed{1/(2*(n-1))}$.`,
    r`**Étape 1 — Traduire l'hypothèse de loi uniforme.**
La distribution stationnaire de la marche aléatoire simple sur un graphe non orienté sans sommet isolé est $\pi_i = \frac{\deg(i)}{2|E|}$. Ici $|E| = 6$, donc $\pi_i = \frac{\deg(i)}{12}$. Dire que $\pi$ est la loi uniforme sur les $n$ sommets signifie que $\frac{\deg(i)}{12} = \frac{1}{n}$ pour tout sommet $i$, c'est-à-dire $\deg(i) = \frac{12}{n}$ : tous les sommets ont le même degré, et $n$ divise $12$.

**Étape 2 — Recenser les graphes réguliers possibles.**
Un graphe simple connexe à $n$ sommets de degré $d = \frac{12}{n}$ vérifie $d \le n - 1$ et $n \ge 2$. Les diviseurs de $12$ sont $1$, $2$, $3$, $4$, $6$, $12$. Pour $n = 3$, $d = 4 > 2$ : impossible. Pour $n = 2$, $d = 6 > 1$ : impossible. Pour $n = 12$, $d = 1$ : un graphe $1$-régulier est une réunion d'arêtes disjointes, il n'est pas connexe. Il reste $n = 4$ avec $d = 3$ (le graphe $K_4$) et $n = 6$ avec $d = 2$ (le cycle $C_6$).

**Étape 3 — Conclure.**
Dans les deux cas possibles, tous les sommets ont un degré au moins $2$ : il n'y a aucun sommet de degré $1$. La réponse est $0$.

> **Conclusion.** Le graphe possède $\boxed{0}$ sommet de degré $1$.`,
  ],
  "exp-matrices-p10-s4": [
    r`**Étape 1 — Vérifier les coefficients.**
Les quatre coefficients de $A$ sont positifs ou nuls : $\frac{1}{3}$, $\frac{2}{3}$, $\frac{1}{4}$ et $\frac{3}{4}$.

**Étape 2 — Vérifier les sommes des lignes.**
La première ligne a pour somme $\frac{1}{3} + \frac{2}{3} = 1$. La deuxième ligne a pour somme $\frac{1}{4} + \frac{3}{4} = 1$. Chaque ligne est donc de somme $1$.

**Étape 3 — Conclure.**
La définition d'une matrice stochastique est satisfaite. Attention, les colonnes ne sont pas de somme $1$ (elles valent $\frac{7}{12}$ et $\frac{17}{12}$), mais ce n'est pas ce que demande la définition.

> **Conclusion.** La réponse est « oui » : la matrice $A$ est stochastique.`,
    r`**Étape 1 — Écrire le produit.**
Pour une matrice ligne $P = \begin{pmatrix} p_1 & p_2 \end{pmatrix}$ et une matrice $A = (a_{ij})$, le premier coefficient de $PA$ est
$$(PA)_1 = p_1 a_{11} + p_2 a_{21}.$$

**Étape 2 — Calculer.**
Ici $p_1 = \frac{3}{4}$, $p_2 = \frac{1}{4}$, $a_{11} = \frac{2}{3}$ et $a_{21} = \frac{1}{2}$, donc
$$(PA)_1 = \frac{3}{4} \times \frac{2}{3} + \frac{1}{4} \times \frac{1}{2} = \frac{1}{2} + \frac{1}{8} = \frac{5}{8} = 0{,}625.$$

**Étape 3 — Contrôler.**
Le second coefficient vaut $\frac{3}{4} \times \frac{1}{3} + \frac{1}{4} \times \frac{1}{2} = \frac{1}{4} + \frac{1}{8} = \frac{3}{8}$, et $\frac{5}{8} + \frac{3}{8} = 1$ : on obtient bien une matrice ligne de probabilité.

> **Conclusion.** Le coefficient demandé est $\boxed{\frac{5}{8}}$.`,
    r`**Étape 1 — Poser l'état stable.**
On cherche $P = \begin{pmatrix} x & 1-x \end{pmatrix}$ tel que $PA = P$. Le premier coefficient de $PA$ vaut
$$x \times \frac{3}{4} + (1-x) \times \frac{1}{2} = \frac{x}{4} + \frac{1}{2}.$$
La condition $PA = P$ donne donc $\frac{x}{4} + \frac{1}{2} = x$.

**Étape 2 — Résoudre.**
On obtient $\frac{3x}{4} = \frac{1}{2}$, soit $x = \frac{2}{3}$. Ainsi
$$P = \begin{pmatrix} \frac{2}{3} & \frac{1}{3} \end{pmatrix},$$
ce qui correspond à la proposition D.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Le calcul direct donne $\begin{pmatrix} 2/3 & 1/3 \end{pmatrix}A = \begin{pmatrix} 1/2 + 1/6 & 1/6 + 1/6 \end{pmatrix} = \begin{pmatrix} 2/3 & 1/3 \end{pmatrix}$. La proposition A donne $\frac{5}{8} \neq \frac{1}{2}$, la proposition B donne $\frac{5}{12} \neq \frac{1}{3}$ et la proposition C donne $\frac{11}{16} \neq \frac{3}{4}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 2/3 & 1/3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la condition sur la troisième ligne.**
Pour que $A$ soit stochastique, chaque ligne doit être de somme $1$. La troisième ligne donne
$$x + \frac{1}{2} + \frac{1}{4} = 1, \qquad \text{soit} \qquad x + \frac{3}{4} = 1, \qquad \text{d'où} \qquad x = \frac{1}{4}.$$
C'est la proposition A.

**Étape 2 — Vérifier les autres lignes.**
La première ligne a pour somme $\frac{1}{2} + \frac{1}{4} + \frac{1}{4} = 1$ et la deuxième $\frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1$. Tous les coefficients sont positifs ou nuls, donc $A$ est bien stochastique pour $x = \frac{1}{4}$.

**Étape 3 — Éliminer les distracteurs.**
Avec $x = \frac{1}{2}$, la troisième ligne aurait pour somme $\frac{5}{4}$ ; avec $x = \frac{3}{4}$, elle vaudrait $\frac{3}{2}$ ; avec $x = \frac{1}{3}$, elle vaudrait $\frac{13}{12}$. Seule la valeur $\frac{1}{4}$ convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Repérer le coefficient à calculer.**
Le deuxième coefficient de $PA$ vaut
$$(PA)_2 = p_1 a_{12} + p_2 a_{22}.$$
Ici $p_1 = \frac{2}{5}$, $p_2 = \frac{3}{5}$, $a_{12} = \frac{1}{2}$ et $a_{22} = \frac{2}{3}$.

**Étape 2 — Calculer.**
$$(PA)_2 = \frac{2}{5} \times \frac{1}{2} + \frac{3}{5} \times \frac{2}{3} = \frac{1}{5} + \frac{2}{5} = \frac{3}{5} = 0{,}6.$$

**Étape 3 — Contrôler le résultat.**
Le premier coefficient vaut $\frac{2}{5} \times \frac{1}{2} + \frac{3}{5} \times \frac{1}{3} = \frac{1}{5} + \frac{1}{5} = \frac{2}{5}$, et la somme des deux coefficients est bien $\frac{2}{5} + \frac{3}{5} = 1$.

> **Conclusion.** Le coefficient demandé est $\boxed{\frac{3}{5}}$.`,
    r`**Étape 1 — Écrire l'équation de l'état stable.**
Posons $P = \begin{pmatrix} x & 1-x \end{pmatrix}$. Le premier coefficient de $PA$ vaut
$$x \times \frac{4}{5} + (1-x) \times \frac{3}{10} = \frac{x}{2} + \frac{3}{10}.$$
La condition $PA = P$ donne $\frac{x}{2} + \frac{3}{10} = x$.

**Étape 2 — Résoudre.**
On obtient $\frac{x}{2} = \frac{3}{10}$, donc $x = \frac{3}{5}$. La deuxième coordonnée de l'état stable est donc $1 - x = \frac{2}{5} = 0{,}4$.

**Étape 3 — Vérifier.**
On contrôle que $\begin{pmatrix} 3/5 & 2/5 \end{pmatrix}A$ a pour premier coefficient $\frac{3}{5} \times \frac{4}{5} + \frac{2}{5} \times \frac{3}{10} = \frac{12}{25} + \frac{3}{25} = \frac{3}{5}$ et pour second coefficient $\frac{3}{5} \times \frac{1}{5} + \frac{2}{5} \times \frac{7}{10} = \frac{3}{25} + \frac{7}{25} = \frac{2}{5}$. L'état stable est bien $\begin{pmatrix} 3/5 & 2/5 \end{pmatrix}$.

> **Conclusion.** La deuxième coordonnée de l'état stable est $\boxed{\frac{2}{5}}$.`,
    r`**Étape 1 — Vérifier que le produit est défini.**
Si $A$ est une matrice carrée d'ordre $n$ et $P$ une matrice ligne $1 \times n$, le produit $PA$ est une matrice ligne $1 \times n$ : il est toujours défini.

**Étape 2 — Montrer que $PA$ est une matrice de probabilité.**
Pour tout $j$, $(PA)_j = \sum_{i=1}^{n} p_i a_{ij}$. Chaque terme est positif ou nul, car $p_i \ge 0$ et $a_{ij} \ge 0$, donc $(PA)_j \ge 0$. De plus,
$$\sum_{j=1}^{n} (PA)_j = \sum_{i=1}^{n} p_i \left(\sum_{j=1}^{n} a_{ij}\right) = \sum_{i=1}^{n} p_i \times 1 = 1.$$
Ainsi $PA$ est une matrice ligne à coefficients positifs ou nuls de somme $1$ : c'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $PA$ a le type ligne et non colonne. C est fausse : le produit est toujours défini. D est fausse : avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $P = \begin{pmatrix} 1 & 0 \end{pmatrix}$, on obtient $PA = \begin{pmatrix} 0 & 1 \end{pmatrix} \neq P$.

> **Conclusion.** La bonne réponse est la proposition B : « $PA$ est une matrice ligne à coefficients positifs ou nuls et de somme $1$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Soient $A$ et $B$ stochastiques. Alors $(AB)_{ij} = \sum_k a_{ik} b_{kj} \ge 0$, et la somme de la ligne $i$ de $AB$ vaut
$$\sum_j (AB)_{ij} = \sum_k a_{ik} \left(\sum_j b_{kj}\right) = \sum_k a_{ik} = 1.$$
Donc $AB$ est stochastique : A est vraie.

**Étape 2 — Vérifier B et D.**
B : les coefficients de $A$ sont positifs ou nuls et leur somme sur chaque ligne vaut $1$, donc chacun est inférieur ou égal à $1$. D : si $PA = P$, alors $PA^2 = (PA)A = PA = P$, et une récurrence donne $PA^k = P$ pour tout $k \ge 1$. B et D sont vraies.

**Étape 3 — Réfuter C.**
La matrice identité $I_2$ est stochastique, mais tout $P = \begin{pmatrix} x & 1-x \end{pmatrix}$ vérifie $P I_2 = P$ : l'état stable n'est pas unique. De même, la matrice $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ admet une infinité d'états stables. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ et $B$ sont stochastiques, alors $AB$ est stochastique. », la proposition B : « Si $A$ est stochastique, tous ses coefficients sont dans $[0\,;\,1]$. » et la proposition D : « Si $PA = P$, alors $PA^n = P$ pour tout $n \ge 1$. ».`,
    r`**Étape 1 — Calculer $PA$.**
On a
$$PA = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} \times 0 + \frac{1}{2} \times 1 & \frac{1}{2} \times 1 + \frac{1}{2} \times 0 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} \end{pmatrix}.$$

**Étape 2 — Comparer à $P$.**
On obtient $PA = P$. La matrice ligne $P$ est donc bien stable par $A$.

**Étape 3 — Interpréter.**
La matrice $A$ échange les deux états à chaque étape. La distribution uniforme $\begin{pmatrix} 1/2 & 1/2 \end{pmatrix}$ reste inchangée par cet échange : c'est un état stable. Il n'est pas unique ici, puisque tout $\begin{pmatrix} x & 1-x \end{pmatrix}$ est stable par $A$.

> **Conclusion.** La réponse est « oui » : on a $PA = P$.`,
    r`**Étape 1 — Identifier l'état stable.**
Pour $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a = \frac{1}{2}$ et $b = \frac{1}{4}$, l'état stable est
$$P_* = \begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix} = \begin{pmatrix} \frac{1/4}{3/4} & \frac{1/2}{3/4} \end{pmatrix} = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}.$$
La seconde valeur propre est $\lambda = 1 - a - b = \frac{1}{4}$.

**Étape 2 — Exprimer l'écart.**
La première coordonnée vérifie $x_{n+1} = \frac{1}{4}x_n + \frac{1}{4}$, d'où $x_{n+1} - \frac{1}{3} = \frac{1}{4}\left(x_n - \frac{1}{3}\right)$. Comme $x_0 = 1$,
$$x_n - \frac{1}{3} = \left(\frac{1}{4}\right)^n\left(1 - \frac{1}{3}\right) = \frac{2}{3}\left(\frac{1}{4}\right)^n.$$

**Étape 3 — Passer à la limite.**
Comme $0 < \frac{1}{4} < 1$, on a $\left(\frac{1}{4}\right)^n \to 0$ quand $n \to +\infty$, donc $x_n \to \frac{1}{3}$. Contrôle : $x_0 = 1$, $x_1 = \frac{1}{2}$, $x_2 = \frac{3}{8}$, et la suite se rapproche bien de $\frac{1}{3}$.

> **Conclusion.** La limite demandée est $\boxed{\frac{1}{3}}$, c'est-à-dire $1/3$.`,
    r`**Étape 1 — Écrire la récurrence de la première coordonnée.**
Posons $P_n = \begin{pmatrix} x_n & 1-x_n \end{pmatrix}$. Alors
$$x_{n+1} = \frac{5}{8}x_n + \frac{1}{4}(1-x_n) = \frac{3}{8}x_n + \frac{1}{4}.$$

**Étape 2 — Identifier l'état stable et le facteur $\lambda$.**
Le point fixe $x_*$ vérifie $x_* = \frac{3}{8}x_* + \frac{1}{4}$, donc $\frac{5}{8}x_* = \frac{1}{4}$ et $x_* = \frac{2}{5}$. On en déduit
$$x_{n+1} - \frac{2}{5} = \frac{3}{8}\left(x_n - \frac{2}{5}\right).$$
Ainsi $\lambda = \frac{3}{8} = 0{,}375$. On peut aussi remarquer que la seconde valeur propre de $A$ est $\lambda = \operatorname{tr}(A) - 1 = \frac{5}{8} + \frac{3}{4} - 1 = \frac{3}{8}$.

**Étape 3 — Vérifier.**
Pour $n = 0$, $x_0 = 1$ et $x_1 = \frac{5}{8}$. D'une part $x_1 - \frac{2}{5} = \frac{25}{40} - \frac{16}{40} = \frac{9}{40}$ ; d'autre part $\frac{3}{8}\left(1 - \frac{2}{5}\right) = \frac{3}{8} \times \frac{3}{5} = \frac{9}{40}$.

> **Conclusion.** Le facteur de convergence vaut $\boxed{\frac{3}{8}}$.`,
    r`**Étape 1 — Calculer trace et déterminant.**
Pour $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/3 & 2/3 \end{pmatrix}$, on a
$$\operatorname{tr}(A) = \frac{1}{2} + \frac{2}{3} = \frac{7}{6}, \qquad \det A = \frac{1}{2} \times \frac{2}{3} - \frac{1}{2} \times \frac{1}{3} = \frac{1}{3} - \frac{1}{6} = \frac{1}{6}.$$

**Étape 2 — Écrire le polynôme caractéristique.**
Les valeurs propres vérifient $\lambda^2 - \frac{7}{6}\lambda + \frac{1}{6} = 0$. Le réel $1$ est racine, donc l'autre racine $\lambda_2$ vérifie $1 \times \lambda_2 = \frac{1}{6}$ (produit des racines). Ainsi $\lambda_2 = \frac{1}{6}$ : c'est la proposition C.

**Étape 3 — Contrôler et éliminer.**
On a $(\lambda - 1)\left(\lambda - \frac{1}{6}\right) = \lambda^2 - \frac{7}{6}\lambda + \frac{1}{6}$, ce qui confirme les deux valeurs propres. Les propositions A ($\frac{5}{6}$), B ($\frac{1}{2}$) et D ($\frac{1}{3}$) ne sont pas racines du polynôme.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{6}$ ».`,
    r`**Étape 1 — Vérifier A et D.**
Écrivons $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a,b \in ]0\,;\,1[$. Son état stable est $P_* = \begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix}$ et sa seconde valeur propre est $\lambda = 1-a-b$. Comme $0 < a+b < 2$, on a $-1 < \lambda < 1$. Un écart $E = P_0 - P_*$ a des coefficients de somme nulle, et le calcul donne $EA = \lambda E$, donc $P_n - P_* = \lambda^n(P_0 - P_*)$ tend vers $0$. La suite converge vers $P_*$, qui est unique : A et D sont vraies.

**Étape 2 — Vérifier B.**
Si $PA = P$, alors $PA^2 = (PA)A = PA = P$, et une récurrence immédiate donne $PA^n = P$ pour tout $n \ge 1$. B est vraie.

**Étape 3 — Réfuter C.**
Pour $A = I_2$ et $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$, on a $P_n = P_0$ pour tout $n$ : la suite ne converge pas vers un état stable unique. De même, avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, la suite alterne entre $\begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 1 \end{pmatrix}$ et ne converge pas. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si tous les coefficients de $A$ sont strictement positifs, alors la suite $P_0 A^n$ converge vers l'état stable de $A$. », la proposition B : « Si $P$ est un état stable de $A$, alors $PA^n = P$ pour tout $n \ge 1$. » et la proposition D : « Si tous les coefficients de $A$ sont strictement positifs, alors l'état stable de $A$ est unique. ».`,
    r`**Étape 1 — Calculer $P_1$.**
On a $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$, donc $P_1$ est la première ligne de $A$ :
$$P_1 = \begin{pmatrix} \frac{3}{4} & \frac{1}{4} \end{pmatrix}.$$

**Étape 2 — Calculer la première coordonnée de $P_2$.**
$$(P_2)_1 = \frac{3}{4} \times \frac{3}{4} + \frac{1}{4} \times \frac{1}{3} = \frac{9}{16} + \frac{1}{12} = \frac{27}{48} + \frac{4}{48} = \frac{31}{48}.$$
La seconde coordonnée vaut $\frac{3}{4} \times \frac{1}{4} + \frac{1}{4} \times \frac{2}{3} = \frac{3}{16} + \frac{1}{6} = \frac{9}{48} + \frac{8}{48} = \frac{17}{48}$, et $\frac{31}{48} + \frac{17}{48} = 1$.

**Étape 3 — Contrôler par la formule d'écart.**
L'état stable est $P_* = \begin{pmatrix} \frac{4}{7} & \frac{3}{7} \end{pmatrix}$ et $\lambda = 1 - \frac{1}{4} - \frac{1}{3} = \frac{5}{12}$. Alors $(P_2)_1 = \frac{4}{7} + \left(\frac{5}{12}\right)^2\left(1 - \frac{4}{7}\right) = \frac{4}{7} + \frac{25}{144} \times \frac{3}{7} = \frac{4}{7} + \frac{25}{336} = \frac{192 + 25}{336} = \frac{217}{336} = \frac{31}{48}$.

> **Conclusion.** La première coordonnée de $P_2$ est $\boxed{\frac{31}{48}}$.`,
    r`**Étape 1 — Écrire les équations de stationnarité.**
Soit $P = \begin{pmatrix} x & y & z \end{pmatrix}$ avec $x+y+z=1$. La condition $PA = P$ donne, pour la première colonne,
$$\frac{1}{2}x + \frac{1}{4}y = x, \qquad \text{d'où} \qquad y = 2x.$$
Pour la troisième colonne,
$$\frac{1}{4}y + \frac{2}{3}z = z, \qquad \text{d'où} \qquad z = \frac{3}{4}y = \frac{3}{2}x.$$

**Étape 2 — Utiliser la somme des coefficients.**
On a $x + y + z = x + 2x + \frac{3}{2}x = \frac{9}{2}x = 1$, donc $x = \frac{2}{9}$, $y = \frac{4}{9}$ et $z = \frac{1}{3}$.

**Étape 3 — Vérifier la colonne restante.**
La deuxième colonne donne $\frac{1}{2}x + \frac{1}{2}y + \frac{1}{3}z = \frac{1}{9} + \frac{2}{9} + \frac{1}{9} = \frac{4}{9} = y$. L'état stable est donc $P = \begin{pmatrix} \frac{2}{9} & \frac{4}{9} & \frac{1}{3} \end{pmatrix}$, dont la deuxième coordonnée vaut $\frac{4}{9}$.

> **Conclusion.** La deuxième coordonnée de l'état stable est $\boxed{\frac{4}{9}}$.`,
    r`**Étape 1 — Trouver l'état stable et la valeur propre seconde.**
La matrice $A$ a la forme $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a = \frac{2}{3}$ et $b = \frac{1}{4}$. La première coordonnée de l'état stable vaut
$$x_* = \frac{b}{a+b} = \frac{1/4}{2/3 + 1/4} = \frac{1/4}{11/12} = \frac{3}{11},$$
et la seconde valeur propre est $\lambda = 1 - a - b = 1 - \frac{2}{3} - \frac{1}{4} = \frac{1}{12}$.

**Étape 2 — Exprimer l'écart.**
La récurrence est $x_{n+1} = \frac{1}{3}x_n + \frac{1}{4}(1-x_n) = \frac{1}{12}x_n + \frac{1}{4}$, de point fixe $\frac{3}{11}$. Ainsi
$$x_n - \frac{3}{11} = \left(\frac{1}{12}\right)^n\left(1 - \frac{3}{11}\right) = \frac{8}{11}\left(\frac{1}{12}\right)^n.$$

**Étape 3 — Chercher le plus petit entier $n$.**
Il faut $\frac{8}{11}\left(\frac{1}{12}\right)^n < 10^{-4}$. Pour $n = 3$, on obtient $\frac{8}{11 \times 1728} = \frac{1}{2376} \approx 4{,}21 \times 10^{-4} > 10^{-4}$. Pour $n = 4$, on obtient $\frac{8}{11 \times 20736} = \frac{1}{28512} \approx 3{,}51 \times 10^{-5} < 10^{-4}$. La suite des écarts étant décroissante, le plus petit entier convenable est $n = 4$.

> **Conclusion.** Le plus petit entier demandé est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'état stable.**
Pour $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, l'état stable est
$$P_* = \begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix}.$$

**Étape 2 — Action de $A$ sur un écart de somme nulle.**
Posons $E = P_0 - P_*$. Comme $P_0$ et $P_*$ sont de somme $1$, $E$ est de la forme $\begin{pmatrix} t & -t \end{pmatrix}$. Alors
$$EA = \begin{pmatrix} t(1-a) - tb & ta - t(1-b) \end{pmatrix} = \begin{pmatrix} t(1-a-b) & -t(1-a-b) \end{pmatrix} = (1-a-b)E.$$

**Étape 3 — Itérer.**
Comme $P_*A = P_*$, on a $P_n - P_* = P_0A^n - P_*A^n = (P_0 - P_*)A^n$. La relation $EA = (1-a-b)E$ donne, par récurrence,
$$(P_0 - P_*)A^n = (1-a-b)^n(P_0 - P_*).$$
Donc $P_n - P_* = (1-a-b)^n(P_0 - P_*)$, ce qui est la proposition A. La proposition B utilise $a+b-1 = -(1-a-b)$ et donne le mauvais signe lorsque $n$ est impair ; C omet l'exposant $n$ ; D utilise $a+b$ au lieu de $1-a-b$.

> **Conclusion.** La bonne réponse est la proposition A : « $(1-a-b)^n (P_0 - P_*)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Soit $\lambda$ une valeur propre de $A$ et $V$ un vecteur colonne non nul tel que $AV = \lambda V$. Choisissons un indice $i$ tel que $|v_i|$ soit maximal. Alors
$$|\lambda|\,|v_i| = \left|\sum_j a_{ij}v_j\right| \le \sum_j a_{ij}|v_j| \le \sum_j a_{ij}|v_i| = |v_i|,$$
donc $|\lambda| \le 1$. A est vraie.

**Étape 2 — Vérifier la proposition B.**
Soit $U$ le vecteur colonne dont tous les coefficients valent $1$. Pour chaque ligne $i$, $(AU)_i = \sum_j a_{ij} = 1 = U_i$, donc $AU = U$ : le réel $1$ est toujours valeur propre de $A$. B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : la matrice $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$ est stochastique et $\det A = 0$, donc elle n'est pas inversible. D est fausse : la matrice $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est stochastique, ses valeurs propres sont $1$ et $-1$, et pour $\lambda = -1 \neq 1$ on a $|\lambda| = 1$, et non $|\lambda| < 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les valeurs propres d'une matrice stochastique sont toutes de module inférieur ou égal à $1$. » et la proposition B : « La valeur propre $1$ est toujours valeur propre d'une matrice stochastique. ».`,
    r`**Étape 1 — Décomposer la matrice.**
Notons $J$ la matrice $3 \times 3$ dont tous les coefficients valent $1$. On a $J^2 = 3J$ et
$$A = \frac{1}{4}J + \frac{1}{4}I_3.$$
Sur la droite vectorielle engendrée par $\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $J$ agit par $3$, donc $A$ agit par $\frac{3+1}{4} = 1$. Sur le plan des vecteurs de somme nulle, $J$ agit par $0$, donc $A$ agit par $\frac{1}{4}$.

**Étape 2 — Décomposer $P_0$.**
On écrit
$$\begin{pmatrix} 1 & 0 & 0 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 1 & 1 & 1 \end{pmatrix} + \begin{pmatrix} \frac{2}{3} & -\frac{1}{3} & -\frac{1}{3} \end{pmatrix}.$$
Le second vecteur est de somme nulle, donc est multiplié par $\frac{1}{4}$ à chaque application de $A$. Ainsi
$$P_n = \frac{1}{3}\begin{pmatrix} 1 & 1 & 1 \end{pmatrix} + \left(\frac{1}{4}\right)^n\begin{pmatrix} \frac{2}{3} & -\frac{1}{3} & -\frac{1}{3} \end{pmatrix}.$$

**Étape 3 — Calculer la première coordonnée pour $n = 3$.**
Elle vaut
$$\frac{1}{3} + \frac{2}{3}\left(\frac{1}{4}\right)^3 = \frac{1}{3} + \frac{2}{3} \times \frac{1}{64} = \frac{1}{3} + \frac{1}{96} = \frac{32}{96} + \frac{1}{96} = \frac{33}{96} = \frac{11}{32}.$$

> **Conclusion.** La première coordonnée de $P_3$ est $\boxed{\frac{11}{32}}$.`,
    r`**Étape 1 — Identifier l'état stable et la valeur propre seconde.**
La matrice $A$ a la forme $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a = \frac{2}{5}$ et $b = \frac{1}{2}$. La première coordonnée de l'état stable vaut
$$x_* = \frac{b}{a+b} = \frac{1/2}{2/5 + 1/2} = \frac{1/2}{9/10} = \frac{5}{9}.$$
La seconde valeur propre est $\lambda = 1 - a - b = 1 - \frac{2}{5} - \frac{1}{2} = \frac{1}{10}$.

**Étape 2 — Écrire la récurrence.**
Pour $P_n = \begin{pmatrix} x_n & 1-x_n \end{pmatrix}$,
$$x_{n+1} = \frac{3}{5}x_n + \frac{1}{2}(1-x_n) = \frac{1}{10}x_n + \frac{1}{2}.$$
Le point fixe vérifie $x_* = \frac{1}{10}x_* + \frac{1}{2}$, donc $\frac{9}{10}x_* = \frac{1}{2}$ et $x_* = \frac{5}{9}$. On en déduit $x_{n+1} - \frac{5}{9} = \frac{1}{10}\left(x_n - \frac{5}{9}\right)$.

**Étape 3 — Calculer la limite.**
Comme $x_0 = 0$,
$$x_n - \frac{5}{9} = \left(\frac{1}{10}\right)^n\left(0 - \frac{5}{9}\right) = -\frac{5}{9} \times 10^{-n}.$$
Ainsi $10^n\left(\frac{5}{9} - x_n\right) = \frac{5}{9}$ pour tout $n$, et la limite vaut $\frac{5}{9}$.

> **Conclusion.** La limite demandée est $\boxed{\frac{5}{9}}$.`,
  ],
  "exp-graphes-markov-p11-s3": [
    r`**Étape 1 — Relire la définition de la matrice de transition.**
Les coefficients de $A=(a_{ij})$ vérifient $a_{ij}=\mathbb{P}(X_{n+1}=j \mid X_n=i)$. Pour un état $i$ fixé, les événements $\{X_{n+1}=j\}$ pour $j=1,\ldots,r$ forment une partition de l'univers.

**Étape 2 — Sommer les probabilités.**
La somme des probabilités de ces événements conditionnels vaut donc $1$ :
$$\sum_{j=1}^{r} a_{ij}=1 \quad\text{pour tout } i.$$
C'est la traduction du fait que la somme des probabilités des arcs sortant de chaque sommet vaut $1$.

**Étape 3 — Éliminer les distracteurs.**
A est faux, une ligne ne peut être nulle ; C confond lignes et colonnes ; D est le nombre d'états, pas une somme de probabilités. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Rappeler la caractérisation d'un état probabiliste.**
Un état probabiliste $P=(p_1\,;\,\ldots\,;\,p_r)$ vérifie $p_i\geq 0$ pour tout $i$ et la somme de ses composantes vaut $1$ :
$$p_1+p_2+\cdots+p_r=1.$$

**Étape 2 — Écrire l'équation.**
Ici $0{,}2+0{,}5+x=1$, donc
$$0{,}7+x=1, \qquad x=1-0{,}7=0{,}3.$$

**Étape 3 — Vérifier.**
On a bien $0{,}2\geq 0$, $0{,}5\geq 0$, $0{,}3\geq 0$ et $0{,}2+0{,}5+0{,}3=1$. L'état $P$ est donc bien probabiliste.

> **Conclusion.** On a $x=\boxed{0{,}3}$.`,
    r`**Étape 1 — Décrire un graphe probabiliste.**
Dans un graphe probabiliste, chaque arc porte une probabilité. Pour chaque sommet $i$, les arcs sortants représentent les issues possibles de la transition à partir de l'état $i$.

**Étape 2 — Utiliser la loi des probabilités totales.**
Conditionnellement à l'état présent $i$, les probabilités des arcs sortants s'additionnent à $1$ : c'est la somme de la ligne $i$ de la matrice de transition. La réponse est donc le nombre $1$.

> **Conclusion.** La réponse est « 1 » : la somme des probabilités des arcs sortant d'un sommet vaut toujours $1$.`,
    r`**Étape 1 — Interpréter le coefficient $a_{12}$.**
Dans la matrice de transition $A$, le coefficient de la ligne $i$ et de la colonne $j$ est $a_{ij}=\mathbb{P}(X_{n+1}=j \mid X_n=i)$. Ici $i=1$ et $j=2$.

**Étape 2 — Lire la matrice.**
La première ligne de $A$ est $(0{,}7\,;\,0{,}3)$. Donc
$$\mathbb{P}(X_1=2 \mid X_0=1)=a_{12}=0{,}3.$$

**Étape 3 — Contrôler.**
On a bien $a_{11}+a_{12}=0{,}7+0{,}3=1$, la ligne $1$ est de somme $1$. La valeur $0{,}3$ est comprise entre $0$ et $1$.

> **Conclusion.** On a $\mathbb{P}(X_1=2 \mid X_0=1)=\boxed{0{,}3}$.`,
    r`**Étape 1 — Énoncer la propriété de Markov.**
La propriété de Markov (ou propriété d'absence de mémoire) affirme que, pour tout $n$, la loi de $X_{n+1}$ conditionnée par $X_0,\ldots,X_n$ ne dépend que de $X_n$ : le futur ne dépend que du présent, pas du passé.

**Étape 2 — Éliminer les distracteurs.**
B est le contraire de la propriété. C est faux en général, les états n'ont aucune raison d'être équiprobables. D est faux, une matrice de transition n'est pas nécessairement symétrique (par exemple $a_{12}\neq a_{21}$).

**Étape 3 — Conclure.**
Seule la proposition A traduit correctement la propriété de Markov.

> **Conclusion.** La bonne réponse est la proposition A : « le futur ne dépend que du présent, pas du passé ».`,
    r`**Étape 1 — Utiliser la relation $P_1=P_0A$.**
On a $P_1=(0{,}5\,;\,0{,}5)\begin{pmatrix}0{,}8&0{,}2\\ 0{,}4&0{,}6\end{pmatrix}$.

**Étape 2 — Calculer la deuxième composante.**
$$\mathbb{P}(X_1=2)=0{,}5\times 0{,}2+0{,}5\times 0{,}6=0{,}1+0{,}3=0{,}4.$$

**Étape 3 — Vérifier.**
La première composante vaut $0{,}5\times 0{,}8+0{,}5\times 0{,}4=0{,}4+0{,}2=0{,}6$, et $0{,}6+0{,}4=1$. $P_1=(0{,}6\,;\,0{,}4)$ est bien un état probabiliste.

> **Conclusion.** On a $\mathbb{P}(X_1=2)=\boxed{0{,}4}$.`,
    r`**Étape 1 — Interpréter $(A^2)_{11}$.**
Le coefficient $(A^2)_{11}$ est la somme des probabilités des chemins de longueur $2$ allant de l'état $1$ à l'état $1$. Par la formule du produit matriciel,
$$(A^2)_{11}=a_{11}a_{11}+a_{12}a_{21}.$$

**Étape 2 — Calculer.**
Ici $a_{11}=0{,}5$, $a_{12}=0{,}5$, $a_{21}=0{,}2$, donc
$$(A^2)_{11}=0{,}5\times 0{,}5+0{,}5\times 0{,}2=0{,}25+0{,}1=0{,}35.$$

**Étape 3 — Contrôler avec $A^2$.**
On calcule $A^2=\begin{pmatrix}0{,}35&0{,}65\\ 0{,}26&0{,}74\end{pmatrix}$. La première ligne est bien de somme $1$, et $0{,}35$ est la probabilité de revenir en $1$ après deux étapes.

> **Conclusion.** On a $(A^2)_{11}=\boxed{0{,}35}$.`,
    r`**Étape 1 — Utiliser la stabilité par produit.**
Si $A$ est une matrice stochastique, chaque ligne de $A$ est de somme $1$ et ses coefficients sont positifs ou nuls. Le produit de deux matrices stochastiques conserve ces propriétés : par la formule $(A^2)_{ij}=\sum_k a_{ik}a_{kj}$ et en sommant sur $j$, on obtient $\sum_j(A^2)_{ij}=\sum_k a_{ik}\sum_j a_{kj}=\sum_k a_{ik}=1$.

**Étape 2 — Éliminer les distracteurs.**
A est faux en général ($A^2$ n'est pas l'identité). B est faux : ce sont les lignes qui sont de somme $1$, pas les colonnes (sauf cas particulier). C est faux, $A^2$ est bien définie. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $A^2$ est aussi une matrice stochastique ».`,
    r`**Étape 1 — Calculer $PA$.**
Soit $P=(p_1\,;\,\ldots\,;\,p_r)$ un état probabiliste et $A=(a_{ij})$ une matrice de transition. Le produit $PA$ a pour composante $j$ :
$$(PA)_j=\sum_{i=1}^{r} p_i a_{ij}.$$

**Étape 2 — Vérifier la positivité et la somme.**
Comme $p_i\geq 0$ et $a_{ij}\geq 0$, chaque composante $(PA)_j$ est positive ou nulle. De plus,
$$\sum_j (PA)_j=\sum_i p_i\sum_j a_{ij}=\sum_i p_i\times 1=\sum_i p_i=1.$$

**Étape 3 — Conclure.**
$PA$ est donc un état probabiliste. La réponse est « oui ».

> **Conclusion.** La réponse est « oui » : le produit d'un état probabiliste par une matrice de transition est un état probabiliste.`,
    r`**Étape 1 — Vérifier A.**
Les coefficients $a_{ij}=\mathbb{P}(X_{n+1}=j \mid X_n=i)$ sont des probabilités, donc compris entre $0$ et $1$ : A est vraie.

**Étape 2 — Réfuter B et vérifier C, D.**
La somme des coefficients vaut $1$ pour chaque ligne, pas pour chaque colonne : B est fausse. La relation de transition est $P_{n+1}=P_n A$ : C est vraie. Si $P_0=E_i$, la relation $P_n=E_iA^n$ montre que $P_n$ est la ligne $i$ de $A^n$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Les coefficients d'une matrice de transition sont positifs ou nuls. », la proposition C : « L'état probabiliste vérifie $P_{n+1}=P_n A$. » et la proposition D : « Si $P_0=E_i$, alors $P_n$ est la ligne $i$ de $A^n$. ».`,
    r`**Étape 1 — Interpréter la probabilité demandée.**
La probabilité $\mathbb{P}(X_2=2 \mid X_0=1)$ est le coefficient $(A^2)_{12}$, car le coefficient $(A^n)_{ij}$ donne la probabilité d'être en $j$ à l'étape $n$ sachant qu'on part de $i$.

**Étape 2 — Calculer $(A^2)_{12}$.**
On a $(A^2)_{12}=a_{11}a_{12}+a_{12}a_{22}$ (l'intermédiaire $k$ peut être l'état $1$ ou l'état $2$). Avec $a_{11}=0{,}6$, $a_{12}=0{,}4$, $a_{22}=0{,}7$ :
$$(A^2)_{12}=0{,}6\times 0{,}4+0{,}4\times 0{,}7=0{,}24+0{,}28=0{,}52.$$

**Étape 3 — Vérifier.**
On peut aussi calculer la première ligne de $A^2$ : $(0{,}6^2+0{,}4\times 0{,}3\,;\,0{,}52)=(0{,}48\,;\,0{,}52)$, de somme $1$. Le résultat est cohérent.

> **Conclusion.** On a $\mathbb{P}(X_2=2 \mid X_0=1)=\boxed{0{,}52}$.`,
    r`**Étape 1 — Rappeler la formule de Chapman-Kolmogorov.**
Passer de l'étape $0$ à l'étape $n+m$, c'est passer par un état intermédiaire à l'étape $n$, puis poursuivre pendant $m$ étapes. Les matrices de transition vérifient donc
$$A^{n+m}=A^n A^m$$
pour tous entiers $n,m\geq 0$.

**Étape 2 — Éliminer les distracteurs.**
A additionne les matrices au lieu de les multiplier ; B donnerait la puissance $nm$ et non $n+m$ ; D n'a pas de sens car $A$ n'est pas facilement inversible (et la formule n'est pas un quotient). Seule C est correcte.

**Étape 3 — Cas particulier.**
Pour $n=m=1$, on retrouve $A^2=A\times A$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition C : « $A^nA^m$ ».`,
    r`**Étape 1 — Lire la matrice de transition.**
La matrice $A=\begin{pmatrix}0&1&0\\ 0&0&1\\ 1&0&0\end{pmatrix}$ signifie que : de l'état $1$ on passe sûrement à l'état $2$, de l'état $2$ à l'état $3$, et de l'état $3$ à l'état $1$. Chaque ligne a bien pour somme $1$.

**Étape 2 — Repérer la période du cycle.**
La suite des états est déterministe : $1\to 2\to 3\to 1\to 2\to\cdots$. Le cycle est de longueur $3$, donc l'état à l'étape $n$ ne dépend que du reste de $n$ modulo $3$.

**Étape 3 — Réduire $2026$ modulo $3$.**
On a $2026=3\times 675+1$. Après $2026$ étapes, le reste est $1$, donc on est dans la même situation qu'après $1$ étape : l'état atteint est l'état $2$.

> **Conclusion.** Après $2026$ étapes, le sommet atteint est le sommet $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $A$ est stochastique, le produit de deux matrices stochastiques l'est encore ; par récurrence, $A^k$ est stochastique pour tout $k\geq 1$ : A est vraie. Si $P$ est un état probabiliste, ses coefficients sont positifs et de somme $1$, et le calcul $(PA)_j=\sum_i p_i a_{ij}$ montre que $PA$ est encore un état probabiliste : B est vraie.

**Étape 2 — Réfuter C.**
La propriété des lignes de somme $1$ n'implique absolument pas la symétrie : par exemple $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix}$ n'est pas symétrique. C est fausse.

**Étape 3 — Vérifier D.**
Si $P_0=E_i$ (état certain $i$), alors $P_n=E_iA^n$, produit qui sélectionne la ligne $i$ de $A^n$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $A$ est une matrice stochastique, alors $A^k$ est stochastique pour tout entier $k\geq 1$. », la proposition B : « Si $P$ est un état probabiliste, alors $PA$ est un état probabiliste. » et la proposition D : « Si $P_0=E_i$, alors $P_n$ est la ligne $i$ de $A^n$. ».`,
    r`**Étape 1 — Construire l'état initial et la matrice.**
On note l'état $1$ « prend le bus » et l'état $2$ « ne prend pas le bus ». L'état initial est $P_0=(0{,}7\,;\,0{,}3)$. La matrice de transition est
$$A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix},$$
les lignes étant de somme $1$.

**Étape 2 — Calculer la probabilité demandée.**
La probabilité de prendre le bus le mardi est la première composante de $P_1=P_0A$ :
$$0{,}7\times 0{,}8+0{,}3\times 0{,}3=0{,}56+0{,}09=0{,}65.$$

**Étape 3 — Contrôler.**
La probabilité de ne pas prendre le bus vaut $0{,}7\times 0{,}2+0{,}3\times 0{,}7=0{,}14+0{,}21=0{,}35$, et $0{,}65+0{,}35=1$. L'état $P_1=(0{,}65\,;\,0{,}35)$ est bien probabiliste.

> **Conclusion.** La probabilité de prendre le bus le mardi est $\boxed{0{,}65}$.`,
    r`**Étape 1 — Se ramener au produit de deux matrices.**
Le coefficient $(A^2)_{13}$ est le coefficient de la ligne $1$ et de la colonne $3$ du produit $A\times A$. Par la formule du produit matriciel,
$$(A^2)_{13}=a_{11}a_{13}+a_{12}a_{23}+a_{13}a_{33}.$$

**Étape 2 — Lire les coefficients dans $A$.**
La première ligne de $A$ est $(0{,}5\,;\,0{,}5\,;\,0)$ et la troisième colonne est $(0\,;\,0{,}3\,;\,0{,}6)$. Ainsi
$$(A^2)_{13}=0{,}5\times 0+0{,}5\times 0{,}3+0\times 0{,}6=0+0{,}15+0=0{,}15.$$

**Étape 3 — Interpréter.**
$(A^2)_{13}$ est la probabilité de passer de l'état $1$ à l'état $3$ en deux étapes. Le seul chemin possible est $1\to 2\to 3$, de probabilité $0{,}5\times 0{,}3=0{,}15$, ce qui confirme le calcul.

> **Conclusion.** On a $(A^2)_{13}=\boxed{0{,}15}$.`,
    r`**Étape 1 — Rappeler le critère.**
Une matrice est une matrice de transition si tous ses coefficients sont positifs ou nuls et si la somme de chaque ligne vaut $1$.

**Étape 2 — Tester chaque proposition.**
A : $0{,}5+0{,}5=1$ et $0{,}2+0{,}8=1$, coefficients positifs : c'est une matrice de transition.
B : $0{,}7+0{,}3=1$ et $0{,}6+0{,}4=1$ : c'est une matrice de transition.
D : $1+0=1$ et $0{,}3+0{,}7=1$ : c'est une matrice de transition.
C : $0{,}9+0{,}2=1{,}1\neq 1$ : la première ligne n'a pas pour somme $1$.

**Étape 3 — Conclure.**
La matrice C n'est pas une matrice de transition. C'est la proposition attendue.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix}0{,}9&0{,}2\\ 0{,}5&0{,}5\end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la troisième composante du produit.**
Pour $P_1=P_0A$, la troisième composante est le produit de $P_0$ par la troisième colonne de $A$ :
$$(P_1)_3=0{,}5\times 0{,}3+0{,}3\times 0{,}3+0{,}2\times 0{,}2.$$

**Étape 2 — Calculer.**
$$(P_1)_3=0{,}15+0{,}09+0{,}04=0{,}28.$$

**Étape 3 — Contrôler par l'état complet.**
On calcule les deux autres composantes : $(P_1)_1=0{,}5\times 0{,}2+0{,}3\times 0{,}1+0{,}2\times 0{,}4=0{,}10+0{,}03+0{,}08=0{,}21$, et $(P_1)_2=0{,}5\times 0{,}5+0{,}3\times 0{,}6+0{,}2\times 0{,}4=0{,}25+0{,}18+0{,}08=0{,}51$. On a bien $0{,}21+0{,}51+0{,}28=1$.

> **Conclusion.** La troisième composante de $P_1$ vaut $\boxed{0{,}28}$.`,
    r`**Étape 1 — Vérifier A et B.**
Une matrice de transition est formée de probabilités : ses coefficients sont dans $[0\,;\,1]$, donc A est vraie. Par définition, chaque ligne de $A$ est de somme $1$ : $\sum_j a_{ij}=1$ pour tout $i$, donc B est vraie.

**Étape 2 — Vérifier C.**
Si $P_0=(1\,;\,0\,;\,0)=E_1$, alors $P_2=P_0A^2$ est la première ligne de $A^2$. Sa première composante, $\mathbb{P}(X_2=1)$, est donc $(A^2)_{11}$ : C est vraie.

**Étape 3 — Réfuter D.**
Le produit de deux matrices stochastiques est stochastique, donc $A^2$ est encore une matrice de transition. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Les coefficients de $A$ sont compris entre $0$ et $1$. », la proposition B : « Pour tout $i$, on a $\sum_j a_{ij}=1$. » et la proposition C : « Si $P_0=(1\,;\,0\,;\,0)$, alors $\mathbb{P}(X_2=1)=(A^2)_{11}$. ».`,
    r`**Étape 1 — Écrire la matrice avec les valeurs données.**
Avec $a=0{,}4$ et $b=0{,}1$,
$$A=\begin{pmatrix}0{,}6&0{,}4\\ 0{,}1&0{,}9\end{pmatrix}.$$
Les deux lignes ont bien pour somme $1$.

**Étape 2 — Interpréter la probabilité demandée.**
Partant de l'état $1$, la probabilité d'être dans l'état $2$ après $2$ étapes est le coefficient $(A^2)_{12}$ :
$$(A^2)_{12}=a_{11}a_{12}+a_{12}a_{22}.$$

**Étape 3 — Calculer.**
$$(A^2)_{12}=0{,}6\times 0{,}4+0{,}4\times 0{,}9=0{,}24+0{,}36=0{,}6.$$
On peut vérifier que la première ligne de $A^2$ est $(0{,}6^2+0{,}4\times 0{,}1\,;\,0{,}6)=(0{,}4\,;\,0{,}6)$, de somme $1$.

> **Conclusion.** La probabilité demandée vaut $\boxed{0{,}6}$.`,
  ],
  "exp-graphes-markov-p11-s4": [
    r`**Étape 1 — Rappeler la définition.**
Un état probabiliste $P$ est stable pour la matrice de transition $A$ si $PA=P$, autrement dit si la distribution ne change pas d'un pas au suivant. Il faut aussi que $P$ reste un état probabiliste : $p_i\ge 0$ et $\sum_i p_i=1$.

**Étape 2 — Éliminer les distracteurs.**
B utilise $AP$, produit à gauche qui ne correspond pas à l'évolution d'un vecteur ligne. C impose une somme nulle, impossible pour un état probabiliste. D n'a aucun sens en général.

**Étape 3 — Conclure.**
La proposition A traduit exactement la définition.

> **Conclusion.** La bonne réponse est la proposition A : « $PA=P$ et la somme des coordonnées de $P$ vaut $1$ ».`,
    r`**Étape 1 — Appliquer la formule de l'état stable.**
Pour $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, l'état stable est $(\pi\ \ 1-\pi)$ avec $\pi=\frac{b}{a+b}$.

**Étape 2 — Calculer.**
Ici $a=0{,}2$ et $b=0{,}3$, donc $a+b=0{,}5$ et $\pi=\frac{0{,}3}{0{,}5}=0{,}6$.

**Étape 3 — Vérifier.**
L'état stable est $(0{,}6\ \ 0{,}4)$. Alors $PA$ a pour première coordonnée $0{,}6\times 0{,}8+0{,}4\times 0{,}3=0{,}48+0{,}12=0{,}6$, ce qui redonne bien $\pi$.

> **Conclusion.** On a $\pi=\boxed{0{,}6}$.`,
    r`**Étape 1 — Calculer les premiers états.**
$P_0=(1\ \ 0)$, puis $P_1=P_0A=(0\ \ 1)$, $P_2=P_1A=(1\ \ 0)$, et ainsi de suite.

**Étape 2 — Reconnaître le caractère périodique.**
La matrice $A$ est doublement stochastique, donc la loi uniforme $\left(\frac12\ \ \frac12\right)$ est bien stable. Mais $A$ n'est pas primitive : ses puissances sont des matrices de permutation, jamais à coefficients strictement positifs. La suite $P_n$ alterne entre $(1\ \ 0)$ et $(0\ \ 1)$ et ne converge donc pas.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : la suite $P_n$ alterne entre $(1\ \ 0)$ et $(0\ \ 1)$ et ne converge pas vers $\left(\frac12\ \ \frac12\right)$.`,
    r`**Étape 1 — Rappeler la formule de $\lambda$.**
Pour $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, on pose $\lambda=1-a-b$.

**Étape 2 — Calculer.**
Avec $a=0{,}1$ et $b=0{,}4$, on obtient $a+b=0{,}5$ et $\lambda=1-0{,}5=0{,}5$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}3$ serait $b-a$, $0{,}7$ correspondrait à $b=0{,}2$, $1{,}5$ est $1+a+b$. La valeur correcte est bien $0{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $0{,}5$ ».`,
    r`**Étape 1 — Utiliser la régularité de $K_5$.**
Dans le graphe complet $K_5$, tous les sommets ont le même degré $4$ et donc la même probabilité stable.

**Étape 2 — Calculer.**
Les $5$ probabilités stables sont égales et leur somme vaut $1$, donc chacune vaut $\frac15=0{,}2$. On retrouve aussi $\pi_i=\frac{\deg(i)}{2|E|}=\frac{4}{20}=\frac15$.

**Étape 3 — Vérifier.**
La loi uniforme est stable pour toute matrice doublement stochastique, ce qui est le cas de la marche aléatoire sur $K_5$ (graphe $4$-régulier). Le résultat est cohérent.

> **Conclusion.** La probabilité stable d'un sommet vaut $\boxed{0{,}2}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
La matrice $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ a pour coefficients $a=0{,}3$ et $b=0{,}2$.

**Étape 2 — Appliquer la formule.**
$\pi=\frac{b}{a+b}=\frac{0{,}2}{0{,}3+0{,}2}=\frac{0{,}2}{0{,}5}=0{,}4$.

**Étape 3 — Vérifier.**
L'état stable est $(0{,}4\ \ 0{,}6)$. On a $0{,}4\times 0{,}7+0{,}6\times 0{,}2=0{,}28+0{,}12=0{,}4$ : la première coordonnée est bien conservée.

> **Conclusion.** On a $\pi=\boxed{0{,}4}$.`,
    r`**Étape 1 — Rappeler la formule scalaire.**
Pour une chaîne à deux états de matrice $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, on pose $\lambda=1-a-b$ et $\pi=\frac{b}{a+b}$. En partant de la probabilité $p_0$ pour l'état $1$, on a $p_n=\pi+\lambda^n(p_0-\pi)$.

**Étape 2 — Éliminer les distracteurs.**
A comporte une somme $p_0+\pi$ qui ne s'annule pas quand $p_0=\pi$. B utilise $n\lambda$, croissance linéaire au lieu de géométrique. D échange $\pi$ et $p_0$, ce qui donne la limite $p_0$ et non $\pi$.

**Étape 3 — Conclure.**
Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\pi+\lambda^n(p_0-\pi)$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $A=\begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, on lit $a=0{,}1$ et $b=0{,}2$.

**Étape 2 — Calculer $\lambda$.**
$\lambda=1-a-b=1-0{,}1-0{,}2=0{,}7$.

**Étape 3 — Vérifier.**
La trace de $A$ vaut $0{,}9+0{,}8=1{,}7$, et la somme des valeurs propres $1$ et $\lambda$ vaut $1+0{,}7=1{,}7$. Le calcul est confirmé ; comme $|\lambda|<1$, la convergence est assurée.

> **Conclusion.** On a $\lambda=\boxed{0{,}7}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la définition d'un état stable, la condition de somme $1$ assurant qu'il s'agit d'un état probabiliste : vraie. B : une matrice primitive possède une unique distribution stable, c'est le théorème de convergence : vraie. C : pour $A$ primitive, $P_n=P_0A^n$ converge vers cet état stable pour toute distribution initiale : vraie.

**Étape 2 — Réfuter D.**
D est fausse : il faut l'hypothèse « primitive ». Par exemple, la matrice $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est stochastique, son unique état stable est $\left(\frac12\ \ \frac12\right)$, mais partant de $(1\ \ 0)$ la suite alterne et ne converge pas.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « $P$ est stable si et seulement si $PA=P$ et la somme des coordonnées de $P$ vaut $1$. », la proposition B : « Si $A$ est primitive, alors $A$ possède un unique état stable. » et la proposition C : « Si $A$ est primitive, alors $P_n=P_0A^n$ converge vers l'état stable pour toute distribution initiale $P_0$. ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $a=0{,}25$ et $b=0{,}5$, donc $a+b=0{,}75$, $\lambda=1-0{,}75=0{,}25$ et $\pi=\frac{0{,}5}{0{,}75}=\frac23$.

**Étape 2 — Appliquer la formule scalaire.**
Partant de $P_0=(1\ \ 0)$, $p_0=1$. La probabilité d'être à l'état $1$ après $n$ pas vaut $p_n=\frac23+\left(\frac14\right)^n\left(1-\frac23\right)=\frac23+\frac13\left(\frac14\right)^n$. Pour $n=2$ : $\frac23+\frac13\times\frac{1}{16}=\frac23+\frac{1}{48}=\frac{32}{48}+\frac{1}{48}=\frac{33}{48}=\frac{11}{16}$.

**Étape 3 — Vérifier directement.**
$P_1=(0{,}75\ \ 0{,}25)$, puis $P_2$ a pour première coordonnée $0{,}75\times 0{,}75+0{,}25\times 0{,}5=0{,}5625+0{,}125=0{,}6875=\frac{11}{16}$. Le résultat est confirmé.

> **Conclusion.** La probabilité d'être à l'état $1$ après deux pas vaut $\boxed{0{,}6875}$.`,
    r`**Étape 1 — Identifier $\lambda$ et $\pi$.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on a $a=b=0{,}4$, donc $\lambda=1-0{,}8=0{,}2$ et $\pi=\frac{0{,}4}{0{,}8}=\frac12$.

**Étape 2 — Appliquer la formule scalaire.**
Partant de $p_0=1$, on a $p_n=\frac12+0{,}2^n\left(1-\frac12\right)=\frac12+\frac12\times 0{,}2^n$. Pour $n=3$ : $p_3=\frac12+\frac12\times 0{,}008=0{,}5+0{,}004=0{,}504$.

**Étape 3 — Vérifier pas à pas.**
$P_1=(0{,}6\ \ 0{,}4)$, $P_2$ a pour première coordonnée $0{,}6^2+0{,}4^2=0{,}36+0{,}16=0{,}52$, puis $P_3$ a pour première coordonnée $0{,}52\times 0{,}6+0{,}48\times 0{,}4=0{,}312+0{,}192=0{,}504$. C'est cohérent.

> **Conclusion.** La probabilité d'être à l'état $1$ après trois pas vaut $\boxed{0{,}504}$.`,
    r`**Étape 1 — Utiliser l'équilibre détaillé.**
Si $\pi_i a_{ij}=\pi_j a_{ji}$ pour tous $i,j$, alors pour chaque $j$ :
$$(\pi A)_j=\sum_i \pi_i a_{ij}=\sum_i \pi_j a_{ji}=\pi_j\sum_i a_{ji}=\pi_j,$$
car $\sum_i a_{ji}=1$ est la somme de la ligne $j$ de la matrice de transition.

**Étape 2 — Conclure.**
On obtient $(\pi A)_j=\pi_j$ pour tout $j$, donc $\pi A=\pi$ : $\pi$ est stable.

**Étape 3 — Éliminer les distracteurs.**
A est le contraire du résultat. B est faux : l'équilibre détaillé n'impose pas la symétrie de $A$ (les $a_{ij}$ peuvent différer des $a_{ji}$). C est faux : $\pi A=\pi\ne 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\pi A=\pi$ ».`,
    r`**Étape 1 — Déterminer les degrés.**
Le cycle $C_4$ apporte les arêtes $\{1,2\},\{2,3\},\{3,4\},\{4,1\}$, et on ajoute $\{1,3\}$. Ainsi $\deg(1)=3$, $\deg(2)=2$, $\deg(3)=3$ et $\deg(4)=2$. La somme des degrés vaut $10=2|E|$, donc $|E|=5$.

**Étape 2 — Appliquer la formule.**
$\pi_1=\frac{\deg(1)}{2|E|}=\frac{3}{10}=0{,}3$.

**Étape 3 — Vérifier.**
L'état stable complet est $(0{,}3\ \ 0{,}2\ \ 0{,}3\ \ 0{,}2)$, de somme $1$. Le graphe est connexe et contient le triangle $1-2-3$, il est donc non biparti : cet état est bien l'unique état stable attractif.

> **Conclusion.** On a $\pi_1=\boxed{0{,}3}$.`,
    r`**Étape 1 — Rappeler le critère.**
Pour la marche aléatoire sur un graphe non orienté sans sommet isolé, l'état $\pi_i=\frac{\deg(i)}{2|E|}$ est l'unique état stable attractif si et seulement si le graphe est connexe et non biparti, c'est-à-dire s'il contient un cycle impair.

**Étape 2 — Examiner chaque graphe.**
A : $C_4$ est un cycle pair, il est biparti : la marche est périodique, l'état n'est pas attractif. B : $K_3$ est connexe et contient un triangle, il est non biparti : convient. C : $P_3$ est un arbre, donc biparti : ne convient pas. D : $K_4$ est connexe et contient des triangles : convient.

**Étape 3 — Conclure.**
Seuls $K_3$ et $K_4$ conviennent.

> **Conclusion.** La bonne réponse est la proposition B : « le triangle $K_3$ » et la proposition D : « le graphe complet $K_4$ ».`,
    r`**Étape 1 — Regarder $A$ et $A^2$.**
La matrice $A$ est la matrice de transition de la marche aléatoire sur $K_3$ : ses coefficients diagonaux sont nuls, donc $k=1$ ne convient pas. Calculons $A^2$ : chaque coefficient diagonal vaut $0{,}5^2+0{,}5^2=0{,}5$ et chaque coefficient non diagonal vaut $0{,}5^2=0{,}25$.

**Étape 2 — Conclure pour $k=2$.**
Tous les coefficients de $A^2$ sont strictement positifs, donc le plus petit entier $k\ge 1$ tel que $A^k$ ait tous ses coefficients strictement positifs est $k=2$.

**Étape 3 — Interpréter.**
Cela signifie que $A$ est primitive : en deux pas, on peut aller de n'importe quel sommet vers n'importe quel autre avec une probabilité strictement positive.

> **Conclusion.** Le plus petit entier est $k=\boxed{2}$.`,
    r`**Étape 1 — Calculer les premiers états.**
$P_0=(1\ \ 0)$, $P_1=(0\ \ 1)$, $P_2=(1\ \ 0)$, etc. Plus précisément, $P_{2m}=(1\ \ 0)$ et $P_{2m+1}=(0\ \ 1)$.

**Étape 2 — Interpréter.**
$A$ est doublement stochastique, donc $\left(\frac12\ \ \frac12\right)$ est stable. Mais $A$ n'est pas primitive : $A^2=I_2$, aucune puissance n'a tous ses coefficients strictement positifs. La suite ne converge pas.

**Étape 3 — Éliminer les distracteurs.**
A et D supposent une convergence qui n'a pas lieu, C est faux dès $n=0$ puisque $P_0=(1\ \ 0)\ne\left(\frac12\ \ \frac12\right)$. Seule B décrit le comportement réel.

> **Conclusion.** La bonne réponse est la proposition B : « $P_n$ alterne entre $(1\ \ 0)$ et $(0\ \ 1)$ et ne converge pas. ».`,
    r`**Étape 1 — Identifier $\lambda$ et $\pi$.**
Pour $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}2 & 0{,}8 \end{pmatrix}$, on a $a=b=0{,}2$, donc $\lambda=1-0{,}4=0{,}6$ et $\pi=\frac{0{,}2}{0{,}4}=\frac12$.

**Étape 2 — Appliquer la formule scalaire.**
Partant de $p_0=1$, on a $p_n=\frac12+0{,}6^n\left(1-\frac12\right)=\frac12+\frac12\times 0{,}6^n$. Pour $n=4$ : $0{,}6^2=0{,}36$, $0{,}6^4=0{,}1296$, donc $p_4=0{,}5+0{,}5\times 0{,}1296=0{,}5+0{,}0648=0{,}5648$.

**Étape 3 — Vérifier.**
$P_1=(0{,}8\ \ 0{,}2)$, $P_2=(0{,}68\ \ 0{,}32)$, $P_3=(0{,}608\ \ 0{,}392)$, $P_4=(0{,}5648\ \ 0{,}4352)$. La somme vaut bien $1$ et $p_4$ est proche de $0{,}5$, ce qui est cohérent.

> **Conclusion.** La probabilité d'être à l'état $1$ après quatre pas vaut $\boxed{0{,}5648}$.`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus petit entier $n\ge 0$ tel que $0{,}5^n\le 0{,}01$.

**Étape 2 — Essayer les puissances.**
$0{,}5^1=0{,}5$, $0{,}5^2=0{,}25$, $0{,}5^3=0{,}125$, $0{,}5^4=0{,}0625$, $0{,}5^5=0{,}03125$, $0{,}5^6=0{,}015625>0{,}01$ et $0{,}5^7=0{,}0078125\le 0{,}01$.

**Étape 3 — Conclure.**
Comme $0{,}5^n$ décroît avec $n$, le plus petit entier satisfaisant la condition est $n=7$. On retrouve $2^7=128>100$, donc $0{,}5^7=\frac{1}{128}<0{,}01$.

> **Conclusion.** Le plus petit entier est $n=\boxed{7}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $A$ est primitive, $P_0A^n$ converge vers l'unique état stable $P_*$ pour toute distribution initiale $P_0$ : la limite ne dépend donc pas de $P_0$ : vraie. B : pour une chaîne à deux états, $p_n-\pi=\lambda^n(p_0-\pi)$, donc l'écart décroît géométriquement à la vitesse $|\lambda|^n$ : vraie.

**Étape 2 — Vérifier C.**
C : pour la marche aléatoire sur un graphe non orienté, $\pi_i=\frac{\deg(i)}{2|E|}$ vérifie l'équilibre détaillé et c'est l'état stable ; si le graphe est connexe et non biparti, il est unique et attractif : vraie.

**Étape 3 — Réfuter D.**
D est fausse : il faut que $A$ soit de plus primitive. La matrice de permutation $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est doublement stochastique, la loi uniforme est stable, mais elle n'attire pas la distribution $(1\ \ 0)$, qui alterne indéfiniment.

> **Conclusion.** La bonne réponse est la proposition A : « Si $A$ est primitive, la limite de $P_0A^n$ ne dépend pas de la distribution initiale $P_0$. », la proposition B : « Pour une chaîne à deux états avec $\lvert\lambda\rvert<1$, l'écart à l'état stable est de l'ordre de $\lvert\lambda\rvert^n$. » et la proposition C : « Pour la marche aléatoire sur un graphe connexe non biparti, l'état stable est proportionnel aux degrés. ».`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Pour la marche aléatoire simple sur un graphe non orienté sans sommet isolé, la distribution $\pi_i=\frac{\deg(i)}{2|E|}$ vérifie l'équilibre détaillé : c'est un état stable. Si le graphe est connexe et non biparti, cet état stable est unique et attire toute distribution initiale.

**Étape 2 — Éliminer les distracteurs.**
A est faux : la loi uniforme n'est stable que pour un graphe régulier (ou une matrice doublement stochastique). B est faux : l'état stable est réparti selon les degrés, pas concentré sur un sommet. D contredit le cours : un état stable existe toujours.

**Étape 3 — Conclure.**
La proposition C est la seule exacte.

> **Conclusion.** La bonne réponse est la proposition C : « l'état $\pi_i=\frac{\deg(i)}{2\lvert E\rvert}$, unique et attractif ».`,
  ],
  "exp-graphes-markov-p11-s5": [
    r`**Étape 1 — Rappeler la caractérisation des arbres.**
Un arbre à $n$ sommets est un graphe connexe et sans cycle : il possède exactement $n-1$ arêtes. Réciproquement, un graphe connexe à $n$ sommets et $n-1$ arêtes est un arbre.

**Étape 2 — Appliquer la formule.**
Ici $n=15$, donc le nombre d'arêtes vaut
$$n-1=15-1=14.$$

**Étape 3 — Contrôler.**
En construisant l'arbre sommet par sommet, chaque nouveau sommet ajoute une arête : $15$ sommets donnent bien $14$ arêtes. Le graphe n'ayant aucun cycle, retirer une seule arête le déconnecterait.

> **Conclusion.** Le nombre d'arêtes est $\boxed{14}$.`,
    r`**Étape 1 — Rappeler le nombre chromatique d'un cycle.**
Pour un cycle $C_n$ ($n\ge 3$), on a $\chi(C_n)=2$ si $n$ est pair et $\chi(C_n)=3$ si $n$ est impair.

**Étape 2 — Appliquer au cycle $C_5$.**
Comme $5$ est impair, le cycle $C_5$ n'est pas biparti : deux couleurs ne suffisent pas, donc $\chi(C_5)\ge 3$. Trois couleurs suffisent (on alterne deux couleurs puis on utilise la troisième pour fermer le cycle), donc $\chi(C_5)=3$.

**Étape 3 — Éliminer les distracteurs.**
A ($2$) est la valeur pour un cycle pair. C et D ($4$ et $5$) sont trop grands : un cycle ne nécessite jamais plus de trois couleurs.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Rappeler le nombre chromatique d'un graphe complet.**
Dans $K_n$, deux sommets quelconques sont adjacents : deux sommets d'une même couleur seraient reliés par une arête. Il faut donc une couleur par sommet, et $n$ couleurs suffisent : $\chi(K_n)=n$.

**Étape 2 — Appliquer à $K_7$.**
Ici $n=7$, donc
$$\chi(K_7)=7.$$

**Étape 3 — Vérifier.**
On a bien la minoration $\chi(K_7)\ge\omega(K_7)=7$ (la plus grande clique est le graphe entier) et la majoration $\chi(K_7)\le\Delta(K_7)+1=6+1=7$. Les deux bornes coïncident.

> **Conclusion.** Le nombre chromatique de $K_7$ est $\boxed{7}$.`,
    r`**Étape 1 — Exploiter l'absence de cycle.**
Un arbre est connexe et sans cycle. On choisit un sommet racine, puis on colorie chaque sommet selon la parité de sa distance à la racine : couleur $1$ si la distance est paire, couleur $2$ si elle est impaire.

**Étape 2 — Vérifier que c'est un coloriage valable.**
Deux sommets adjacents d'un arbre sont à des distances de la racine qui diffèrent d'exactement $1$ : en effet, une arête joint deux sommets dont les distances diffèrent d'au plus $1$, et elles ne peuvent être égales, sinon les deux chemins formeraient un cycle. Les extrémités d'une arête reçoivent donc des couleurs différentes.

**Étape 3 — Conclure.**
Tout arbre est $2$-colorable, donc biparti (tout arbre est aussi sans cycle impair, ce qui est cohérent). La réponse est oui.

> **Conclusion.** La réponse est « oui » : tout arbre est un graphe biparti.`,
    r`**Étape 1 — Utiliser le critère des arbres.**
Un graphe connexe à $n$ sommets possède au moins $n-1$ arêtes, et il est un arbre si et seulement s'il est connexe avec exactement $n-1$ arêtes.

**Étape 2 — Appliquer aux données.**
Ici $n=12$ et le graphe a $11=12-1$ arêtes, tout en étant connexe : c'est donc nécessairement un arbre.

**Étape 3 — Éliminer les distracteurs.**
B : un cycle à $12$ sommets aurait $12$ arêtes, pas $11$. C : le graphe complet $K_{12}$ a $\frac{12\times 11}{2}=66$ arêtes. D est le contraire de la conclusion : un arbre ne contient aucun cycle.

> **Conclusion.** La bonne réponse est la proposition A : « un arbre ».`,
    r`**Étape 1 — Déterminer le nombre d'arêtes d'un arbre.**
Un arbre à $10$ sommets possède exactement $10-1=9$ arêtes.

**Étape 2 — Comparer avec le graphe initial.**
Le graphe de départ comporte $12$ arêtes. Pour obtenir un arbre il faut donc retirer
$$12-9=3 \text{ arêtes}.$$

**Étape 3 — Justifier que c'est possible.**
Tout graphe connexe contient un arbre couvrant (on garde une chaîne reliant tous les sommets sans créer de cycle) : cet arbre a $9$ arêtes, donc on écarte bien $3$ arêtes du graphe initial tout en conservant les $10$ sommets et la connexité. On ne peut pas en retirer moins, car un graphe connexe à $10$ sommets a au moins $9$ arêtes.

> **Conclusion.** Il faut retirer $\boxed{3}$ arêtes.`,
    r`**Étape 1 — Utiliser l'inégalité sur les ensembles indépendants.**
Si $\chi(G)=k$, on peut colorier $G$ avec $k$ couleurs. Chaque classe de couleur est un ensemble de sommets deux à deux non adjacents (un ensemble indépendant), de taille au plus $\alpha(G)$. Comme les $n$ sommets sont répartis dans $k$ classes,
$$n\le k\,\alpha(G),\qquad\text{donc}\qquad \chi(G)\ge\frac{n}{\alpha(G)}.$$

**Étape 2 — Appliquer aux données.**
Ici $n=10$ et $\alpha(G)=3$, donc
$$\chi(G)\ge\frac{10}{3}\approx 3{,}33.$$

**Étape 3 — Prendre la partie entière supérieure.**
$\chi(G)$ est un entier, et le seul entier vérifiant $\chi(G)\ge 3{,}33$ par minoration universelle est au moins $4$. La minoration entière obtenue est donc $4$.

> **Conclusion.** La minoration entière est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la caractérisation des graphes bipartis.**
Un graphe est biparti si et seulement s'il est $2$-colorable, si et seulement s'il ne contient aucun cycle impair.

**Étape 2 — Tester chaque proposition.**
A : $C_6$ est un cycle de longueur $6$, paire, donc il est biparti. B : $P_8$ est un chemin, c'est un arbre, donc biparti. D : tout arbre est biparti (il ne contient aucun cycle). C : $C_5$ est un cycle de longueur $5$, impaire : il n'est pas biparti.

**Étape 3 — Conclure.**
Le seul graphe non biparti parmi les propositions est $C_5$.

> **Conclusion.** La bonne réponse est la proposition C : « $C_5$ ».`,
    r`**Étape 1 — Vérifier A.**
Dans $K_n$, tous les sommets sont deux à deux adjacents : ils doivent tous recevoir des couleurs différentes, donc $\chi(K_n)=n$ pour tout $n\ge 1$. A est vraie.

**Étape 2 — Vérifier B et D.**
Un chemin $P_n$ ($n\ge 2$) a au moins une arête et est biparti : on colorie alternativement ses sommets avec deux couleurs, donc $\chi(P_n)=2$. B est vraie. Un graphe est biparti si et seulement s'il ne contient aucun cycle impair : c'est la caractérisation du cours. D est vraie.

**Étape 3 — Réfuter C.**
C est fausse : $\chi(C_n)=2$ seulement si $n$ est pair ; pour $n$ impair, $\chi(C_n)=3$. Par exemple $\chi(C_5)=3$.

> **Conclusion.** La bonne réponse est la proposition A : « $\chi(K_n)=n$ pour tout $n\ge 1$ », la proposition B : « $\chi(P_n)=2$ pour tout $n\ge 2$ » et la proposition D : « Un graphe est biparti si et seulement s'il ne contient aucun cycle impair. ».`,
    r`**Étape 1 — Compter par l'intermédiaire.**
Un chemin de longueur $2$ de $i$ vers $j$ ($i\ne j$) passe par un sommet intermédiaire $k$ voisin de $i$ puis de $j$ : $i\to k\to j$. Dans $K_5$, tout sommet est voisin de tout autre, donc $k$ peut être n'importe quel sommet distinct de $i$ et de $j$, soit $5-2=3$ choix.

**Étape 2 — Retrouver le résultat par la matrice.**
Avec $M=J-I_5$, on a $M^2=J^2-2J+I_5=5J-2J+I_5=3J+I_5$. Pour $i\ne j$, $(M^2)_{ij}=3$.

**Étape 3 — Éliminer les distracteurs.**
A ($2$) oublie un intermédiaire ; B ($4$) est le nombre de voisins d'un sommet ; C ($12$) compte des chemins de longueur $3$ ($4\times 3$). La bonne valeur est $3$.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Appliquer la définition.**
Pour deux distributions $X=(x_1\,;\,x_2\,;\,x_3)$ et $Y=(y_1\,;\,y_2\,;\,y_3)$, la distance en variation totale vaut
$$\delta(X,Y)=\frac12\sum_{i=1}^{3}\lvert x_i-y_i\rvert=\sum_{i=1}^{3}(x_i-y_i)_+.$$

**Étape 2 — Calculer les écarts.**
$x_1-y_1=0{,}5-0{,}2=0{,}3$, $x_2-y_2=0{,}3-0{,}5=-0{,}2$, $x_3-y_3=0{,}2-0{,}3=-0{,}1$.

**Étape 3 — Sommer.**
La somme des valeurs absolues vaut $0{,}3+0{,}2+0{,}1=0{,}6$, donc
$$\delta(X_0,Y_0)=\frac{0{,}6}{2}=0{,}3.$$
On retrouve $\sum_i(x_i-y_i)_+=0{,}3+0+0=0{,}3$ : c'est cohérent.

> **Conclusion.** On a $\delta(X_0,Y_0)=\boxed{0{,}3}$.`,
    r`**Étape 1 — Utiliser la formule des puissances pour $K_n$.**
Pour la marche aléatoire sur $K_n$, on a $A=\frac{1}{n-1}(J-I_n)$ et
$$A^k=\left(-\frac{1}{n-1}\right)^k I_n+\frac{1-\left(-\frac{1}{n-1}\right)^k}{n}J.$$

**Étape 2 — Appliquer à $n=4$.**
Ici $A^k=\left(-\frac13\right)^k I_4+\frac{1-\left(-\frac13\right)^k}{4}J$. Comme $\left\lvert-\frac13\right\rvert<1$, on a $\left(-\frac13\right)^k\to 0$ quand $k\to+\infty$, d'où
$$A^k\longrightarrow \frac14 J.$$

**Étape 3 — Éliminer les distracteurs.**
A ($I_4$) ne convient pas : les lignes de $I_4$ ne sont pas des distributions uniformes. C ($\frac13 J$) aurait des coefficients $\frac13$ de somme $\frac43\ne 1$. D ($J$) a des coefficients $1$. Seul B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14 J$ ».`,
    r`**Étape 1 — Appliquer la formule des puissances de $M=J-I_4$.**
Pour $K_n$, $M^k=(-1)^kI_n+\frac{(n-1)^k-(-1)^k}{n}J$. Avec $n=4$ et $k=3$ :
$$M^3=(-1)^3I_4+\frac{3^3-(-1)^3}{4}J=-I_4+\frac{28}{4}J=-I_4+7J.$$

**Étape 2 — Lire le coefficient diagonal.**
Le coefficient $(M^3)_{ii}$ vaut $-1+7\times 1=6$.

**Étape 3 — Vérifier par un comptage direct.**
Un chemin fermé de longueur $3$ partant de $i$ est $i\to a\to b\to i$, avec $a$ et $b$ distincts de $i$ et $a\ne b$ (pas de boucle). On choisit $a$ parmi les $3$ autres sommets puis $b$ parmi les $2$ restants : $3\times 2=6$ chemins. Le résultat est confirmé.

> **Conclusion.** Le nombre de chemins fermés de longueur $3$ partant de $i$ est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition de la distance en variation totale : vraie. B : pour deux distributions, $\sum_i(x_i-y_i)=1-1=0$, donc la somme des parties positives égale la somme des parties négatives en valeur absolue, et $\sum_i(x_i-y_i)_+=\frac12\sum_i\lvert x_i-y_i\rvert$ : vraie.

**Étape 2 — Vérifier C.**
C est la propriété de contraction : multiplier deux distributions par une matrice stochastique ne peut pas augmenter la distance en variation totale : vraie.

**Étape 3 — Réfuter D.**
D est fausse : $\delta(X,Y)=0$ signifie que tous les $\lvert x_i-y_i\rvert$ sont nuls, donc $X=Y$.

> **Conclusion.** La bonne réponse est la proposition A : « $\delta(X,Y)=\frac12\sum_i \lvert x_i-y_i\rvert$ », la proposition B : « $\delta(X,Y)=\sum_i (x_i-y_i)_+$ » et la proposition C : « $\delta(XA,YA)\le\delta(X,Y)$ pour toute matrice stochastique $A$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La matrice $B$ est de taille $r=3$ et tous ses coefficients vérifient $b_{ij}\ge c=\frac15$. L'inégalité du cours s'applique avec $r=3$ et $c=0{,}2$.

**Étape 2 — Calculer $1-rc$.**
$$rc=3\times\frac15=\frac35=0{,}6,\qquad 1-rc=1-0{,}6=0{,}4.$$

**Étape 3 — Interpréter.**
Pour toutes distributions $X,Y$, $\delta(XB,YB)\le 0{,}4\,\delta(X,Y)$ : un pas de la chaîne divise au moins par $2{,}5$ la distance entre les deux distributions. Le coefficient $0{,}4$ est bien compris entre $0$ et $1$, c'est un facteur de contraction.

> **Conclusion.** Le coefficient de contraction vaut $\boxed{0{,}4}$.`,
    r`**Étape 1 — Utiliser la formule des puissances de $A$ pour $K_5$.**
Pour la marche aléatoire sur $K_n$, $A=\frac{1}{n-1}(J-I_n)$ et
$$A^k=\left(-\frac{1}{n-1}\right)^k I_n+\frac{1-\left(-\frac{1}{n-1}\right)^k}{n}J.$$
Avec $n=5$ : $A^3=\left(-\frac14\right)^3I_5+\frac{1-\left(-\frac14\right)^3}{5}J=-\frac{1}{64}I_5+\frac{65}{320}J$.

**Étape 2 — Lire le coefficient diagonal.**
La probabilité de revenir en $i$ après $3$ pas est $(A^3)_{ii}=-\frac{1}{64}+\frac{65}{320}=-\frac{5}{320}+\frac{65}{320}=\frac{60}{320}=\frac{3}{16}=0{,}1875$.

**Étape 3 — Vérifier par un comptage.**
Partant de $i$, il y a $4^3=64$ marches de longueur $3$ équiprobables. Celles qui reviennent en $i$ sont $i\to a\to b\to i$ avec $a\ne i$, $b\ne a$ et $b\ne i$ : $4\times 3=12$ marches, soit $\frac{12}{64}=\frac{3}{16}=0{,}1875$. Les deux méthodes concordent.

> **Conclusion.** La probabilité de revenir au sommet $i$ après $3$ pas vaut $\boxed{0{,}1875}$.`,
    r`**Étape 1 — Écrire $A$ et appliquer la formule.**
Pour $K_4$, on a $A=\frac13(J-I_4)$. La formule du cours pour la marche aléatoire sur $K_n$ donne, avec $n=4$ :
$$A^k=\left(-\frac13\right)^kI_4+\frac{1-\left(-\frac13\right)^k}{4}J.$$

**Étape 2 — Identifier $c_k$.**
En comparant avec $A^k=\left(-\frac13\right)^kI_4+c_k\,J$, on lit
$$c_k=\frac{1-\left(-\frac13\right)^k}{4}=\frac{1-(-1/3)^k}{4}.$$

**Étape 3 — Vérifier aux petites valeurs.**
Pour $k=0$ : $c_0=\frac{1-1}{4}=0$ et $A^0=I_4$. Pour $k=1$ : $c_1=\frac{1+1/3}{4}=\frac13$, et $-\frac13I_4+\frac13J=\frac13(J-I_4)=A$. Pour $k=1$ le coefficient vaut bien $\frac13$.

> **Conclusion.** L'expression demandée est $c_k=\boxed{(1-(-1/3)^k)/4}$.`,
    r`**Étape 1 — Calculer le facteur de contraction par pas.**
Ici $r=4$ et $c=\frac15$, donc
$$1-rc=1-4\times\frac15=1-\frac45=\frac15.$$
Ainsi $\delta(XB^n,YB^n)\le\left(\frac15\right)^n\delta(X,Y)$.

**Étape 2 — Résoudre l'inéquation $\left(\frac15\right)^n\le 0{,}01$.**
On calcule les puissances successives : $\left(\frac15\right)^0=1$, $\left(\frac15\right)^1=0{,}2$, $\left(\frac15\right)^2=0{,}04>0{,}01$, et $\left(\frac15\right)^3=0{,}008\le 0{,}01$.

**Étape 3 — Conclure.**
La suite $\left(\frac15\right)^n$ est strictement décroissante : le plus petit entier $n\ge 0$ tel que $\left(\frac15\right)^n\le 0{,}01$ est donc $n=3$. Après $3$ pas, la distance est au plus $0{,}008$ fois la distance initiale, ce qui est inférieur à $1\%$.

> **Conclusion.** Le plus petit entier est $n=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la minoration par la clique.**
La plus grande clique de $G$ a pour taille $\omega(G)=2$, donc $\chi(G)\ge\omega(G)=2$ : ce n'est pas la borne la plus forte.

**Étape 2 — Utiliser la minoration par $n/\alpha$.**
Comme $\alpha(G)=4$ et $n=10$, on a $\chi(G)\ge\frac{10}{4}=2{,}5$. Le nombre chromatique étant entier, $\chi(G)\ge 3$. Vue la borne précédente, la meilleure minoration est donc $\chi(G)\ge 3$ : A est vraie.

**Étape 3 — Utiliser la majoration par $\Delta+1$ et réfuter C, D.**
Le degré maximal vaut $\Delta(G)=5$, donc $\chi(G)\le\Delta(G)+1=6$ : B est vraie. Rien n'oblige $\chi(G)$ à valoir au moins $5$ (un coloriage en $3$ ou $4$ couleurs n'est pas exclu par les données) : C est fausse. De même $\chi(G)=4$ n'est pas imposé : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\chi(G)\ge 3$ » et la proposition B : « $\chi(G)\le 6$ ».`,
    r`**Étape 1 — Écrire $A$ et calculer $(X-Y)A$.**
Sur $K_5$, $A=\frac14(J-I_5)$. Pour deux distributions $X,Y$ sur les $5$ sommets,
$$(X-Y)A=\frac14\big((X-Y)J-(X-Y)\big).$$

**Étape 2 — Simplifier $(X-Y)J$.**
Les $X$ et $Y$ sont des distributions : $\sum_i x_i=\sum_i y_i=1$, donc $\sum_i(x_i-y_i)=0$. La matrice $J$ ayant toutes ses colonnes égales au vecteur $(1\,;\ldots;\,1)$, chaque coefficient de $(X-Y)J$ est la somme $\sum_i(x_i-y_i)=0$. Ainsi $(X-Y)J=0$ et
$$(X-Y)A=-\frac14(X-Y).$$

**Étape 3 — En déduire la distance.**
$$\delta(XA,YA)=\frac12\sum_i\left\lvert-\frac14(x_i-y_i)\right\rvert=\frac14\times\frac12\sum_i\lvert x_i-y_i\rvert=\frac14\,\delta(X,Y).$$
La constante cherchée est donc $k=\frac14$, indépendante de $X$ et $Y$ ; c'est cohérent avec la propriété de contraction $\delta(XA,YA)\le\delta(X,Y)$.

> **Conclusion.** On a $\delta(XA,YA)=k\,\delta(X,Y)$ avec $k=\boxed{0{,}25}$.`,
  ],
  "exp-matrices-p11-s6": [
    r`**Étape 1 — Rappeler la définition du cours.**
Une matrice de transition $A=(a_{ij})$ est stochastique lorsque tous ses coefficients sont positifs ou nuls et que la somme des coefficients de chacune de ses lignes vaut $1$ :
$$a_{ij}\ge 0\qquad\text{et}\qquad\sum_j a_{ij}=1\quad\text{pour tout }i.$$

**Étape 2 — Éliminer les distracteurs.**
A somme les coefficients selon les colonnes ($\sum_i a_{ij}=1$), ce qui caractérise une matrice dont les colonnes somment à $1$ et non la définition du cours. C autorise des coefficients négatifs avec une somme nulle : c'est absurde pour des probabilités. D ne vérifie la condition que sur la première ligne, alors que la définition exige une somme égale à $1$ sur chaque ligne.

**Étape 3 — Conclure.**
La seule formulation correcte est celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a_{ij}\ge 0$ et $\sum_j a_{ij}=1$ pour chaque ligne. ».`,
    r`**Étape 1 — Écrire le produit $P_1=P_0A$.**
On a $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$ et $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. En notant $L_1$ et $L_2$ les deux lignes de $A$, on a $P_1=1\times L_1+0\times L_2=L_1$.

**Étape 2 — Calculer.**
$$P_1=\begin{pmatrix} 1\times0{,}8+0\times0{,}5 & 1\times0{,}2+0\times0{,}5 \end{pmatrix}=\begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}.$$

**Étape 3 — Lire la coordonnée demandée.**
La deuxième coordonnée de $P_1$ vaut $0{,}2$. On vérifie que la somme des coefficients de $P_1$ est $0{,}8+0{,}2=1$ : c'est bien une distribution de probabilité.

> **Conclusion.** La deuxième coordonnée de $P_1$ vaut $\boxed{0{,}2}$.`,
    r`**Étape 1 — Calculer $P_1=P_0A$.**
Avec $P_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$ et $A=\begin{pmatrix} 0{,}5 & 0{,}5 \\ 1 & 0 \end{pmatrix}$ :
$$P_1=\begin{pmatrix} 1\times0{,}5+0\times1 & 1\times0{,}5+0\times0 \end{pmatrix}=\begin{pmatrix} 0{,}5 & 0{,}5 \end{pmatrix}.$$

**Étape 2 — Calculer $P_2=P_1A$.**
$$P_2=\begin{pmatrix} 0{,}5\times0{,}5+0{,}5\times1 & 0{,}5\times0{,}5+0{,}5\times0 \end{pmatrix}=\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}.$$

**Étape 3 — Lire la coordonnée demandée.**
La deuxième coordonnée de $P_2$ vaut $0{,}25$. On vérifie que $0{,}75+0{,}25=1$.

> **Conclusion.** La deuxième coordonnée de $P_2$ vaut $\boxed{0{,}25}$.`,
    r`**Étape 1 — Relire la définition.**
Une matrice de transition $A=(a_{ij})$ est stochastique si $a_{ij}\ge 0$ pour tous $i,j$ et si, pour chaque ligne $i$,
$$\sum_j a_{ij}=1.$$
La somme des coefficients de chaque ligne vaut donc bien $1$.

**Étape 2 — Illustrer sur un exemple.**
Pour $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$, la première ligne donne $0{,}8+0{,}2=1$ et la deuxième donne $0{,}5+0{,}5=1$.

**Étape 3 — Conclure.**
L'affirmation est vraie : la somme des coefficients de chaque ligne vaut $1$. La réponse est vrai.

> **Conclusion.** La somme des coefficients de chaque ligne d'une matrice stochastique vaut $1$ : la réponse est vrai.`,
    r`**Étape 1 — Tester la proposition A.**
Pour $A=\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$, tous les coefficients sont positifs ou nuls et chaque ligne somme à $1$ : $0{,}3+0{,}7=1$ et $0{,}6+0{,}4=1$. A est stochastique.

**Étape 2 — Éliminer B, C et D.**
Pour B, la deuxième ligne somme à $0{,}6+0{,}6=1{,}2\neq1$. Pour C, la première ligne somme à $0{,}3+0{,}8=1{,}1\neq1$. Pour D, le coefficient $-0{,}2$ est strictement négatif, ce qu'une matrice stochastique interdit.

**Étape 3 — Conclure.**
Seule la matrice de la proposition A vérifie les deux conditions ($a_{ij}\ge0$ et somme égale à $1$ par ligne).

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
La matrice $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ s'écrit $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=0{,}3$ (coefficient $(1,2)$) et $b=0{,}2$ (coefficient $(2,1)$). On vérifie $1-a=0{,}7$ et $1-b=0{,}8$.

**Étape 2 — Appliquer la formule $\lambda=1-a-b$.**
$$\lambda=1-0{,}3-0{,}2=0{,}5.$$

**Étape 3 — Contrôler.**
On peut vérifier que $\lambda=0{,}5$ est bien valeur propre de $A$ : $A-0{,}5I_2=\begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}2 & 0{,}3 \end{pmatrix}$ a ses deux lignes égales, donc son déterminant est nul. Comme $a+b=0{,}5\neq1$, le cadre du cours s'applique.

> **Conclusion.** On a $\lambda=\boxed{0{,}5}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Ici $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=0{,}2$ et $b=0{,}3$, donc $a+b=0{,}5\neq1$. L'état stable est $P=\begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix}$.

**Étape 2 — Calculer $p_1$ et $p_2$.**
$$p_1=\frac{b}{a+b}=\frac{0{,}3}{0{,}5}=0{,}6,\qquad p_2=\frac{a}{a+b}=\frac{0{,}2}{0{,}5}=0{,}4.$$

**Étape 3 — Vérifier $PA=P$.**
$$PA=\begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}=\begin{pmatrix} 0{,}6\times0{,}8+0{,}4\times0{,}3 & 0{,}6\times0{,}2+0{,}4\times0{,}7 \end{pmatrix}=\begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}=P.$$
La somme $p_1+p_2$ vaut bien $1$.

> **Conclusion.** On a $p_1=\boxed{0{,}6}$.`,
    r`**Étape 1 — Exploiter la récurrence $P_{n+1}=P_nA$.**
On a $P_1=P_0A$, puis $P_2=P_1A=(P_0A)A=P_0A^2$, et par récurrence $P_n=P_0A^n$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Respecter l'ordre des facteurs.**
La distribution $P_n$ est une matrice ligne : on multiplie à droite par $A^n$. Écrire $A^nP_0$ n'a pas de sens pour une matrice ligne, et $P_0A$ oublie que la matrice $A$ doit être multipliée $n$ fois.

**Étape 3 — Éliminer les distracteurs.**
A propose $P_n=A^nP_0$, qui correspondrait à une multiplication à gauche. B propose $P_n=P_0+nA$, qui additionne une matrice et une distribution au lieu de les multiplier. C propose $P_n=P_0A$, valable seulement pour $n=1$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $P_n=P_0A^n$ ».`,
    r`**Étape 1 — Vérifier A et D.**
A est vraie : par définition, une matrice stochastique a tous ses coefficients positifs ou nuls ($a_{ij}\ge0$). D est vraie : l'état stable $P$ est défini par $PA=P$ et la somme de ses coefficients vaut $1$, car c'est une distribution de probabilité.

**Étape 2 — Vérifier B.**
Si $P_0$ est une distribution ($p_i\ge0$ et $\sum_i p_i=1$) et si $A$ est stochastique, alors $P_1=P_0A$ a des coefficients positifs ou nuls et
$$\sum_j (P_0A)_j=\sum_i p_i\sum_j a_{ij}=\sum_i p_i\times1=1.$$
B est vraie.

**Étape 3 — Réfuter C.**
L'état stable vérifie $PA=P$, et non $AP=0$. C est fausse : pour $P=\begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}$ et $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, on a $PA=P$ alors que $AP\neq0$.

> **Conclusion.** La bonne réponse est la proposition A : « Les coefficients d'une matrice stochastique sont positifs ou nuls. », la proposition B : « Si $P_0$ est une distribution de probabilité, alors $P_1=P_0A$ en est encore une. » et la proposition D : « L'état stable $P$ vérifie $PA=P$ et la somme de ses coefficients vaut $1$. ».`,
    r`**Étape 1 — Comprendre la question.**
La définition d'une matrice stochastique porte sur les sommes des lignes : $\sum_j a_{ij}=1$ pour chaque ligne $i$. Rien n'impose que les sommes des colonnes vaillent $1$.

**Étape 2 — Donner un contre-exemple.**
Soit $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}5 & 0{,}5 \end{pmatrix}$. Ses deux lignes somment à $1$, donc $A$ est stochastique. Pourtant, la somme de la première colonne vaut $0{,}8+0{,}5=1{,}3\neq1$.

**Étape 3 — Conclure.**
La somme des coefficients de la première colonne ne vaut donc pas toujours $1$ : la réponse est non.

> **Conclusion.** La somme des coefficients d'une colonne d'une matrice stochastique ne vaut pas toujours $1$ : la réponse est non.`,
    r`**Étape 1 — Écrire les équations de l'état stable.**
On cherche $P=\begin{pmatrix} p_1 & p_2 \end{pmatrix}$ tel que $PA=P$ et $p_1+p_2=1$. Avec $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}6 & 0{,}4 \end{pmatrix}$, la relation $PA=P$ donne
$$0{,}8p_1+0{,}6p_2=p_1,\qquad 0{,}2p_1+0{,}4p_2=p_2.$$

**Étape 2 — Résoudre le système.**
La première équation donne $0{,}6p_2=0{,}2p_1$, soit $p_1=3p_2$. Avec $p_1+p_2=1$, on obtient $4p_2=1$, donc $p_2=0{,}25$ et $p_1=0{,}75$.

**Étape 3 — Vérifier par la formule du cours.**
Ici $a=0{,}2$ et $b=0{,}6$, donc $p_1=\frac{b}{a+b}=\frac{0{,}6}{0{,}8}=0{,}75$. On contrôle que $\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}A=\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}$.

> **Conclusion.** On a $p_1=\boxed{0{,}75}$.`,
    r`**Étape 1 — Poser le système de l'état stable.**
Soit $P=\begin{pmatrix} p_1 & p_2 \end{pmatrix}$ l'état stable, avec $p_1+p_2=1$. La relation $PA=P$ donne
$$p_1(1-a)+p_2b=p_1\quad\text{et}\quad p_1a+p_2(1-b)=p_2.$$

**Étape 2 — Résoudre la première équation.**
Elle s'écrit $p_2b=p_1a$, donc $p_1=\frac{b}{a}p_2$. En remplaçant dans $p_1+p_2=1$ :
$$\left(\frac{b}{a}+1\right)p_2=1\quad\text{soit}\quad p_2=\frac{a}{a+b}\quad\text{et}\quad p_1=\frac{b}{a+b}.$$

**Étape 3 — Éliminer les distracteurs.**
A donne $\frac{a}{a+b}$, qui est $p_2$ et non $p_1$. C et D ne permettent pas d'obtenir $p_1+p_2=1$ en général. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{b}{a+b}$ ».`,
    r`**Étape 1 — Identifier $a$, $b$ et vérifier le cadre.**
La matrice $A=\begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ s'écrit $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=0{,}3$ et $b=0{,}1$. On a $0<a,b<1$ et $a+b=0{,}4\neq1$.

**Étape 2 — Calculer $\lambda$ et $\pi$.**
$$\lambda=1-a-b=1-0{,}3-0{,}1=0{,}6,\qquad \pi=\frac{b}{a+b}=\frac{0{,}1}{0{,}4}=0{,}25.$$

**Étape 3 — Appliquer $p_n=\pi+\lambda^n(p_0-\pi)$.**
Ici $p_0=1$, donc $p_2=0{,}25+0{,}6^2\times(1-0{,}25)=0{,}25+0{,}36\times0{,}75=0{,}25+0{,}27=0{,}52$. On vérifie directement : $P_1=\begin{pmatrix} 0{,}7 & 0{,}3 \end{pmatrix}$ puis $P_2=\begin{pmatrix} 0{,}52 & 0{,}48 \end{pmatrix}$.

> **Conclusion.** On a $p_2=\boxed{0{,}52}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
La matrice $A=\begin{pmatrix} 1-x & x \\ x & 1-x \end{pmatrix}$ est de la forme $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=x$ et $b=x$. Les hypothèses $0<x<1$ et $x\neq\frac{1}{2}$ donnent bien $0<a,b<1$ et $a+b=2x\neq1$.

**Étape 2 — Remplacer dans $\lambda=1-a-b$.**
$$\lambda=1-x-x=1-2x.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x=0{,}1$, on trouve $\lambda=0{,}8$. La matrice $A=\begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}1 & 0{,}9 \end{pmatrix}$ a pour vecteur propre $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$ associé à la valeur propre $0{,}9-0{,}1=0{,}8=1-2\times0{,}1$. Le calcul est cohérent.

> **Conclusion.** On a $\lambda=\boxed{1-2x}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $A=\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, les valeurs propres sont $1$ et $\lambda=1-a-b$. B est vraie : la première coordonnée de l'état stable est $\pi=\frac{b}{a+b}$ (la seconde vaut $\frac{a}{a+b}$).

**Étape 2 — Réfuter C.**
La formule du cours est $p_n=\pi+\lambda^n(p_0-\pi)$, avec un signe moins devant $\pi$ dans la parenthèse. C écrit $p_0+\pi$, ce qui est faux en général. C est fausse.

**Étape 3 — Vérifier D.**
Comme $0<a<1$ et $0<b<1$, on a $-1<1-a-b<1$, donc $|\lambda|<1$ et $\lambda^n\to0$ quand $n\to+\infty$. Ainsi $p_n=\pi+\lambda^n(p_0-\pi)$ converge vers $\pi=\frac{b}{a+b}$. D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « La valeur propre autre que $1$ est $\lambda=1-a-b$. », la proposition B : « La première coordonnée de l'état stable est $\pi=\frac{b}{a+b}$. » et la proposition D : « La suite $(p_n)$ converge vers $\pi=\frac{b}{a+b}$. ».`,
    r`**Étape 1 — Identifier $a$, $b$ et calculer $\lambda$, $\pi$.**
Pour $A=\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$, on lit $a=0{,}2$ et $b=0{,}3$. Donc
$$\lambda=1-0{,}2-0{,}3=0{,}5,\qquad \pi=\frac{b}{a+b}=\frac{0{,}3}{0{,}5}=0{,}6.$$

**Étape 2 — Appliquer la formule explicite.**
Avec $p_0=1$ : $p_n=\pi+\lambda^n(p_0-\pi)=0{,}6+0{,}5^n\times(1-0{,}6)=0{,}6+0{,}4\times0{,}5^n$.

**Étape 3 — Contrôler et éliminer les distracteurs.**
Pour $n=1$, $p_1=0{,}8$ (première coordonnée de la première ligne de $A$). Or C donne $0{,}6+0{,}4\times0{,}5=0{,}8$, tandis que A donne $0{,}4$, B donne $0{,}7$ et D donne $0{,}1$. Pour $n=0$, C donne bien $1=p_0$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}6+0{,}4\times0{,}5^n$ ».`,
    r`**Étape 1 — Identifier $a$, $b$, $\lambda$ et $\pi$.**
Pour $A=\begin{pmatrix} 0{,}75 & 0{,}25 \\ 0{,}25 & 0{,}75 \end{pmatrix}$, on lit $a=0{,}25$ et $b=0{,}25$, donc $a+b=0{,}5\neq1$,
$$\lambda=1-0{,}25-0{,}25=0{,}5,\qquad \pi=\frac{b}{a+b}=\frac{0{,}25}{0{,}5}=0{,}5.$$

**Étape 2 — Appliquer la formule avec $p_0=1$.**
$$p_3=\pi+\lambda^3(p_0-\pi)=0{,}5+0{,}5^3\times(1-0{,}5)=0{,}5+0{,}125\times0{,}5=0{,}5+0{,}0625=0{,}5625.$$

**Étape 3 — Vérifier par le calcul direct.**
$P_1=\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}$, $P_2=\begin{pmatrix} 0{,}625 & 0{,}375 \end{pmatrix}$ et $P_3=\begin{pmatrix} 0{,}5625 & 0{,}4375 \end{pmatrix}$ : la première coordonnée est bien $0{,}5625$.

> **Conclusion.** On a $p_3=\boxed{0{,}5625}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
La matrice $A=\begin{pmatrix} 1-x & x \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}$ s'écrit $\begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a=x$ et $b=\frac{1}{2}$. Les hypothèses $0<x<1$ et $x\neq\frac{1}{2}$ assurent $0<a,b<1$ et $a+b=x+\frac{1}{2}\neq1$.

**Étape 2 — Appliquer la formule de l'état stable.**
La première coordonnée de l'état stable est
$$\pi_1=\frac{b}{a+b}=\frac{\frac{1}{2}}{x+\frac{1}{2}}=\frac{1}{2x+1}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x=0{,}25$, on trouve $\pi_1=\frac{1}{1{,}5}=\frac{2}{3}$. L'état stable est alors $P=\begin{pmatrix} \frac{2}{3} & \frac{1}{3} \end{pmatrix}$ et l'on vérifie $PA=P$ avec $A=\begin{pmatrix} 0{,}75 & 0{,}25 \\ 0{,}5 & 0{,}5 \end{pmatrix}$.

> **Conclusion.** La première coordonnée de l'état stable est $\boxed{1/(2x+1)}$.`,
    r`**Étape 1 — Identifier $a$, $b$, $\lambda$ et $\pi$.**
Pour $A=\begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on a $a=0{,}4$ et $b=0{,}4$. Ainsi
$$\lambda=1-0{,}4-0{,}4=0{,}2,\qquad \pi=\frac{b}{a+b}=\frac{0{,}4}{0{,}8}=0{,}5.$$

**Étape 2 — Exprimer $p_n-\pi$.**
Avec $p_0=1$ : $p_n-\pi=\lambda^n(p_0-\pi)=0{,}5\times0{,}2^n$. On cherche le plus petit entier $n$ tel que $0{,}5\times0{,}2^n<10^{-3}$, soit $0{,}2^n<0{,}002$.

**Étape 3 — Tester les valeurs de $n$.**
Pour $n=3$ : $0{,}5\times0{,}2^3=0{,}5\times0{,}008=0{,}004\ge10^{-3}$. Pour $n=4$ : $0{,}5\times0{,}2^4=0{,}5\times0{,}0016=0{,}0008<10^{-3}$. Le plus petit entier convenable est donc $n=4$.

> **Conclusion.** Le plus petit entier tel que $|p_n-\pi|<10^{-3}$ est $\boxed{4}$.`,
    r`**Étape 1 — Identifier $a$, $b$ et calculer $\lambda$, $\pi$.**
Pour $A=\begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}4 & 0{,}6 \end{pmatrix}$, on lit $a=0{,}1$ et $b=0{,}4$. Donc
$$\lambda=1-0{,}1-0{,}4=0{,}5,\qquad \pi=\frac{b}{a+b}=\frac{0{,}4}{0{,}5}=0{,}8.$$

**Étape 2 — Appliquer la formule explicite.**
Ici $p_0=0$, car la distribution initiale est entièrement portée par l'état $2$. Donc
$$p_5=\pi+\lambda^5(p_0-\pi)=0{,}8+0{,}5^5\times(0-0{,}8)=0{,}8-\frac{0{,}8}{32}=0{,}8-0{,}025=0{,}775.$$

**Étape 3 — Vérifier par le calcul direct.**
$P_1=\begin{pmatrix} 0{,}4 & 0{,}6 \end{pmatrix}$, $P_2=\begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}$, $P_3=\begin{pmatrix} 0{,}7 & 0{,}3 \end{pmatrix}$, $P_4=\begin{pmatrix} 0{,}75 & 0{,}25 \end{pmatrix}$ et $P_5=\begin{pmatrix} 0{,}775 & 0{,}225 \end{pmatrix}$. La première coordonnée vaut bien $0{,}775$.

> **Conclusion.** On a $p_5=\boxed{0{,}775}$.`,
  ],
};
