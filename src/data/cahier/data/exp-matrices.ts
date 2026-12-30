import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-matrices (Matrices et suites). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-matrices-p0-s0": [
    { title: r`Nombre de coefficients d'une matrice`, prompt: r`Combien de coefficients comporte une matrice de format $3 \times 4$ ?`, type: "qcm", options: [r`$7$`, r`$12$`, r`$9$`, r`$16$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Taille d'une matrice carrée d'ordre $4$`, prompt: r`Une matrice carrée d'ordre $4$ possède $4$ lignes et $4$ colonnes. Combien de coefficients comporte-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Commutativité du produit matriciel`, prompt: r`Vrai ou faux : pour toutes matrices $A$ et $B$ dont le produit $AB$ est défini, on a $AB = BA$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Matrice d'un système $2 \times 2$`, prompt: r`Le système $\begin{cases} 2x+3y=5 \\ x-y=1 \end{cases}$ s'écrit sous la forme $AX=B$, où $X=\begin{pmatrix} x \\ y \end{pmatrix}$. Quelle est la matrice $A$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 3 \\ 1 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 5 \\ 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 3 & 5 \\ 1 & -1 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Produit d'une matrice nilpotente`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. En appliquant la règle ligne par colonne, calculer le coefficient de position $(1\,;\,1)$ de la matrice $A^2$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Calcul d'un produit $2 \times 2$`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Quelle est la matrice $AB$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Diviseurs de zéro`, prompt: r`Vrai ou faux : il existe deux matrices non nulles $A$ et $B$ de taille $2 \times 2$ telles que $AB=0_2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Puissance d'une matrice diagonale`, prompt: r`Soit $A=\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$. Calculer le coefficient de position $(2\,;\,2)$ de la matrice $A^3$.`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 2 },
    { title: r`Règles du calcul matriciel`, prompt: r`Parmi les affirmations suivantes sur les matrices, lesquelles sont vraies ?`, type: "multi", options: [r`Le produit $AB$ n'existe que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$.`, r`En général, $AB$ et $BA$ ne sont pas égaux.`, r`Si $AB=0$, alors $A=0$ ou $B=0$.`, r`Pour toute matrice carrée $A$, la matrice $A^2$ s'obtient en élevant chaque coefficient de $A$ au carré.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Coefficient d'une puissance de matrice`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient de position $(1\,;\,2)$ de la matrice $A^{10}$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Formule de $A^n$ par récurrence`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Pour tout entier $n \ge 1$, quelle matrice est égale à $A^n$ ?`, type: "qcm", options: [r`$\begin{pmatrix} n & 1 \\ 0 & n \end{pmatrix}$`, r`$\begin{pmatrix} 1 & n^2 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} n & n \\ 0 & n \end{pmatrix}$`, r`$\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissance quatrième d'une diagonale`, prompt: r`Soit $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & 3 \end{pmatrix}$. Calculer le coefficient de position $(1\,;\,1)$ de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Situations modélisées par une matrice`, prompt: r`Parmi les situations suivantes, lesquelles peuvent se modéliser par une relation de la forme $U_{n+1}=A\,U_n$, où $A$ est une matrice et $U_n$ une matrice colonne ?`, type: "multi", options: [r`Une suite couplée où chaque terme dépend linéairement des termes précédents.`, r`Une marche aléatoire sur un graphe orienté, décrite par un vecteur de probabilités.`, r`La résolution d'une équation du second degré à une seule inconnue.`, r`L'évolution d'une population répartie en plusieurs catégories d'une génération à la suivante.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Carré d'une matrice d'échange`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Vrai ou faux : $A^2=I_2$, où $I_2$ désigne la matrice identité de taille $2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Coefficient de l'inverse d'une matrice $2 \times 2$`, prompt: r`Soit $A=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$. On rappelle que si $\det(A)=ad-bc \ne 0$ pour $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, alors $A^{-1}=\frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Calculer le coefficient de position $(2\,;\,1)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Chemins de longueur $2$ dans un graphe complet`, prompt: r`Un graphe orienté à trois sommets a pour matrice d'adjacence $M=\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$. Le coefficient de position $(1\,;\,1)$ de $M^2$ compte les chemins de longueur $2$ qui relient le sommet $1$ au sommet $1$. Quelle est sa valeur ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre total de chemins de longueur $2$`, prompt: r`Un graphe orienté à trois sommets a pour matrice d'adjacence $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$. Calculer la somme de tous les coefficients de $M^2$, qui représente le nombre total de chemins de longueur $2$ dans ce graphe.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Formule générale d'un coefficient de $A^n$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Donner, en fonction de l'entier $n \ge 1$, l'expression du coefficient de position $(1\,;\,2)$ de la matrice $A^n$.`, type: "expression", answer: { type: "expression", expected: "2*n", variable: "n" }, difficulty: 5 },
    { title: r`Inverse et produit de matrices inversibles`, prompt: r`Parmi les affirmations suivantes sur les matrices carrées inversibles, lesquelles sont vraies ?`, type: "multi", options: [r`L'inverse d'une matrice inversible est unique.`, r`Si $A$ et $B$ sont inversibles, alors $(AB)^{-1}=A^{-1}B^{-1}$.`, r`Si $A$ et $B$ sont inversibles, alors $AB$ est inversible.`, r`La matrice nulle $0_2$ est inversible.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Somme des puissances d'une matrice`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $S=I_2+A+A^2+\cdots+A^9$. Calculer le coefficient de position $(1\,;\,2)$ de la matrice $S$.`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 6 },
  ],
  "exp-matrices-p1-s0": [
    { title: r`Format d'une matrice à deux lignes`, prompt: r`Quel est le format de la matrice $A=\begin{pmatrix} 2 & -1 & 5 \\ 0 & 3 & 7 \end{pmatrix}$ ?`, type: "qcm", options: [r`$3 \times 2$`, r`$2 \times 2$`, r`$2 \times 3$`, r`$3 \times 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Lecture d'un coefficient`, prompt: r`Soit $A=\begin{pmatrix} 4 & -1 & 2 \\ 0 & 5 & -3 \\ 7 & 8 & -9 \end{pmatrix}$. Quelle est la valeur du coefficient $a_{23}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Vocabulaire des matrices diagonales`, prompt: r`Comment appelle-t-on une matrice carrée $A=(a_{ij})$ dont tous les coefficients $a_{ij}$ vérifiant $i \ne j$ sont nuls ?`, type: "short", answer: { type: "short", accepted: ["diagonale", "matrice diagonale"] }, difficulty: 1 },
    { title: r`Reconnaître la matrice identité $I_3$`, prompt: r`Parmi les matrices suivantes, laquelle est égale à la matrice identité $I_3$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient diagonal de $I_4$`, prompt: r`Soit $I_4$ la matrice identité de taille $4$. Quelle est la valeur du coefficient $a_{22}$ de $I_4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Somme de deux coefficients ciblés`, prompt: r`Soit $A=\begin{pmatrix} 1 & -2 & 3 \\ 4 & 0 & -5 \end{pmatrix}$. Calculer $a_{12}+a_{21}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Position $(2\,;\,1)$ dans un tableau`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$. Quelle est la valeur du coefficient $a_{21}$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$5$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`La matrice nulle est-elle carrée ?`, prompt: r`Vrai ou faux : la matrice nulle $0_{3,2}$ est une matrice carrée.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Reconnaître des matrices diagonales`, prompt: r`Parmi les matrices suivantes, lesquelles sont des matrices diagonales ?`, type: "multi", options: [r`$\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 5 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Coefficient défini par une formule`, prompt: r`Soit $A=(a_{ij})$ la matrice de taille $3 \times 4$ définie par $a_{ij}=2i-j$. Calculer $a_{23}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Matrice définie par $a_{ij}=i+j$`, prompt: r`Soit $A=(a_{ij})$ la matrice de taille $2 \times 3$ définie par $a_{ij}=i+j$. Quelle matrice obtient-on ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 3 \\ 3 & 4 \\ 4 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 & 3 \\ 1 & 2 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 3 & 4 \\ 3 & 4 & 5 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des coefficients d'une anti-diagonale`, prompt: r`Soit $A=(a_{ij})$ la matrice carrée de taille $4 \times 4$ définie par $a_{ij}=1$ si $i+j=5$ et $a_{ij}=0$ sinon. Quelle est la somme de tous les coefficients de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Nombre de coefficients non nuls de $I_n$`, prompt: r`Soit $n$ un entier non nul et $I_n$ la matrice identité de taille $n \times n$. Combien de coefficients non nuls possède $I_n$ ? Donner la réponse en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n", variable: "n" }, difficulty: 4 },
    { title: r`Bilan de vocabulaire sur les matrices`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La matrice nulle $0_{n,p}$ est l'élément neutre de l'addition.`, r`L'ensemble $\mathcal{M}_{n,n}(\mathbb{R})$ se note $\mathcal{M}_n(\mathbb{R})$.`, r`Une matrice colonne est une matrice à une seule colonne.`, r`Une matrice diagonale possède au moins un coefficient non nul.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Compter les coefficients égaux à $1$`, prompt: r`Soit $A=(a_{ij})$ la matrice carrée de taille $3 \times 3$ définie par $a_{ij}=(-1)^{i+j}$. Combien de coefficients de $A$ sont égaux à $1$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Matrice définie par comparaison de $i$ et $j$`, prompt: r`Soit $A=(a_{ij})$ la matrice carrée de taille $3 \times 3$ définie par $a_{ij}=2$ si $i=j$, $a_{ij}=1$ si $i>j$ et $a_{ij}=0$ si $i<j$. Quelle matrice obtient-on ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de coefficients nuls d'une matrice affine`, prompt: r`Soit $A=(a_{ij})$ la matrice carrée de taille $4 \times 4$ définie par $a_{ij}=i+j-6$. Combien de coefficients de $A$ sont nuls ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Somme des coefficients d'une matrice tridiagonale`, prompt: r`Soit $A=(a_{ij})$ la matrice carrée de taille $3 \times 3$ définie par $a_{ij}=1$ si $i=j$, $a_{ij}=2$ si $\lvert i-j \rvert=1$ et $a_{ij}=0$ sinon. Calculer la somme de tous les coefficients de $A$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 5 },
    { title: r`Propriétés de $I_n$ et de la matrice nulle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La matrice identité $I_n$ est une matrice diagonale.`, r`La matrice nulle $0_{n,n}$ est une matrice diagonale.`, r`Pour tout entier $n \ge 1$, la matrice $I_n$ possède exactement $n$ coefficients égaux à $1$.`, r`Une matrice ligne possède une seule colonne.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des coefficients de $a_{ij}=i^j$`, prompt: r`Soit $A=(a_{ij})$ la matrice carrée de taille $3 \times 3$ définie par $a_{ij}=i^j$. Calculer la somme de tous les coefficients de $A$.`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 6 },
  ],
  "exp-matrices-p1-s1": [
    { title: r`Deux matrices aux mêmes nombres`, prompt: r`Les matrices $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$ sont-elles égales ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Caractériser l'égalité de deux matrices`, prompt: r`Quelle condition caractérise l'égalité de deux matrices $A$ et $B$ ?`, type: "qcm", options: [r`Elles ont la même taille et le même coefficient en chaque position.`, r`Elles ont le même nombre total de coefficients.`, r`Leurs coefficients diagonaux sont égaux deux à deux.`, r`Elles ont la même taille, quels que soient leurs coefficients.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminer un coefficient inconnu`, prompt: r`On considère les matrices $A=\begin{pmatrix} 2 & x \\ 5 & 7 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 3 \\ 5 & 7 \end{pmatrix}$. Quelle valeur de $x$ rend ces deux matrices égales ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Égalité et tailles différentes`, prompt: r`Vrai ou faux : une matrice de format $2 \times 3$ peut être égale à une matrice de format $3 \times 2$ si elles contiennent les mêmes nombres rangés autrement.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Somme de deux paramètres`, prompt: r`Les matrices $A=\begin{pmatrix} a & 1 \\ 0 & b \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 1 \\ 0 & -2 \end{pmatrix}$ sont égales. Calculer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Deux inconnues dans une égalité`, prompt: r`Pour quelles valeurs de $x$ et $y$ les matrices $\begin{pmatrix} x+1 & 2 \\ 3 & y-1 \end{pmatrix}$ et $\begin{pmatrix} 4 & 2 \\ 3 & 5 \end{pmatrix}$ sont-elles égales ?`, type: "qcm", options: [r`$x=4$ et $y=5$`, r`$x=3$ et $y=6$`, r`$x=3$ et $y=5$`, r`$x=5$ et $y=6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Système issu d'une égalité`, prompt: r`Les matrices $A=\begin{pmatrix} x+y & 1 \\ 2 & x-y \end{pmatrix}$ et $B=\begin{pmatrix} 7 & 1 \\ 2 & 1 \end{pmatrix}$ sont égales. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Conséquence de l'égalité`, prompt: r`Vrai ou faux : si deux matrices $A$ et $B$ sont égales, alors elles ont le même format.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Identifier des couples de matrices égales`, prompt: r`Parmi les couples de matrices suivants, lesquels sont formés de deux matrices égales ?`, type: "multi", options: [r`$\begin{pmatrix} 1 & 2 & 3 \end{pmatrix}$ et $\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$`, r`$I_2$ et $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$0_{2,3}$ et $0_{3,2}$`, r`$\begin{pmatrix} \frac{1}{2} & 3 \\ 0 & -1 \end{pmatrix}$ et $\begin{pmatrix} 0{,}5 & 3 \\ 0 & -1 \end{pmatrix}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Inconnue au carré`, prompt: r`Soit $x$ un réel strictement positif. Pour quelle valeur de $x$ les matrices $\begin{pmatrix} 1 & 4 \\ 3 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & x^2 \\ 3 & 2 \end{pmatrix}$ sont-elles égales ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Trois coefficients à identifier`, prompt: r`Les matrices $A=\begin{pmatrix} a+b & a-b \\ 2a+b & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 7 & 1 \\ 11 & 1 \end{pmatrix}$ sont égales. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Égalité de matrices $2 \times 3$`, prompt: r`Les matrices $A=\begin{pmatrix} x & 2 & y+1 \\ 0 & z & 5 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 & 4 \\ 0 & -3 & 5 \end{pmatrix}$ sont égales. Calculer $x+y+z$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Puissance et coefficient diagonal`, prompt: r`Pour quelle valeur de $x$ a-t-on $\begin{pmatrix} x^2 & 1 \\ 0 & x \end{pmatrix}=\begin{pmatrix} 4 & 1 \\ 0 & 2 \end{pmatrix}$ ?`, type: "qcm", options: [r`$x=-2$ uniquement`, r`$x=2$ ou $x=-2$`, r`$x=2$ uniquement`, r`Aucune valeur de $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés de l'égalité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Deux matrices égales ont nécessairement la même taille.`, r`Deux matrices de même taille sont nécessairement égales.`, r`Si $A=B$, alors pour tout indice $i$, les coefficients diagonaux $a_{ii}$ et $b_{ii}$ sont égaux.`, r`Deux matrices qui ont le même nombre de coefficients sont égales.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre de matrices égales à une matrice donnée`, prompt: r`Soit $A=\begin{pmatrix} 3 & -1 \\ 2 & 5 \end{pmatrix}$. Combien de matrices $B$ de taille $2 \times 2$ vérifient $A=B$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Échange des coefficients hors diagonale`, prompt: r`Soient $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ et $B=\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ où $a$, $b$, $c$, $d$ sont quatre réels. À quelle condition a-t-on $A=B$ ?`, type: "qcm", options: [r`$a=d$`, r`$b=c$ et $a=d$`, r`Jamais, sauf si $b=c=0$`, r`$b=c$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Système cyclique issu d'une égalité`, prompt: r`Les matrices $A=\begin{pmatrix} x+y & y+z \\ z+x & x+y+z \end{pmatrix}$ et $B=\begin{pmatrix} 5 & 7 \\ 6 & 9 \end{pmatrix}$ sont égales. Calculer le produit $xyz$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Exprimer $b$ en fonction de $a$`, prompt: r`Soient $a$ et $b$ deux réels. Exprimer $b$ en fonction de $a$ pour que les matrices $A=\begin{pmatrix} a & 2 \\ a+b & 5 \end{pmatrix}$ et $B=\begin{pmatrix} a & 2 \\ 3a-1 & 5 \end{pmatrix}$ soient égales.`, type: "expression", answer: { type: "expression", expected: "2*a-1", variable: "a" }, difficulty: 5 },
    { title: r`Reconnaître des matrices égales`, prompt: r`Parmi les couples de matrices suivants, lesquels sont formés de deux matrices égales ?`, type: "multi", options: [r`$\begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ -1 & 3 \end{pmatrix}$`, r`$0_{3,2}$ et $\begin{pmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$0_{2,3}$ et $0_{3,2}$`, r`$\begin{pmatrix} \frac{3}{4} & -2 \\ 5 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0{,}75 & -2 \\ 5 & 0 \end{pmatrix}$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
    { title: r`Déterminer $x$ dans une égalité surdéterminée`, prompt: r`Soient $x$ et $y$ deux réels avec $x>y$. Les matrices $M=\begin{pmatrix} x+y & x-y \\ xy & x^2+y^2 \end{pmatrix}$ et $N=\begin{pmatrix} 3 & 1 \\ 2 & 5 \end{pmatrix}$ sont égales. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-matrices-p1-s2": [
    { title: r`Somme de deux matrices $2 \times 2$`, prompt: r`Soient $A=\begin{pmatrix} 2 & -1 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 5 \\ 0 & -2 \end{pmatrix}$. Quelle est la matrice $A+B$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & -6 \\ 3 & 6 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 4 \\ 3 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -5 \\ 0 & -8 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 4 \\ 3 & 6 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Multiplication par le réel $3$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Quel est le coefficient de position $(1\,;\,2)$ de la matrice $3A$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Addition de matrices de tailles différentes`, prompt: r`Vrai ou faux : on peut calculer la somme $A+B$ de deux matrices $A$ et $B$ dont les formats sont différents.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Différence de deux matrices`, prompt: r`Soient $A=\begin{pmatrix} 5 & -2 \\ 0 & 7 \end{pmatrix}$ et $B=\begin{pmatrix} -3 & 2 \\ 4 & -1 \end{pmatrix}$. Quel est le coefficient de position $(1\,;\,2)$ de la matrice $A-B$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Matrice opposée`, prompt: r`Quelle est la matrice opposée $-A$ de la matrice $A=\begin{pmatrix} 2 & -5 \\ 0 & 3 \end{pmatrix}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} -2 & 5 \\ 0 & -3 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & -5 \\ 0 & -3 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -5 \\ 0 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & 5 \\ 0 & 3 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Combinaison $2A-B$`, prompt: r`Soient $A=\begin{pmatrix} 1 & -2 \\ 3 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 1 \\ -1 & 4 \end{pmatrix}$. Quelle est la matrice $2A-B$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 4 & -1 \\ 2 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & -5 \\ 7 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 5 & -3 \\ 5 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & -5 \\ 7 & -4 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Combinaison $3A-2B$`, prompt: r`Soient $A=\begin{pmatrix} 2 & 1 \\ -1 & 3 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & -2 \\ 4 & 1 \end{pmatrix}$. Calculer le coefficient de position $(2\,;\,1)$ de la matrice $3A-2B$.`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 2 },
    { title: r`Commutativité de l'addition`, prompt: r`Vrai ou faux : pour toutes matrices $A$ et $B$ de même taille, on a $A+B=B+A$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Propriétés du calcul avec un réel`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour toutes matrices $A$ et $B$ de même taille et tous réels $\lambda$ et $\mu$ ?`, type: "multi", options: [r`$\lambda(A+B)=\lambda A+\lambda B$`, r`$(\lambda+\mu)A=\lambda A+\mu A$`, r`Si $A+B=0$, alors $B=-A$.`, r`$A-B=B-A$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver une matrice à partir d'une somme`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $C=\begin{pmatrix} 4 & 6 \\ 8 & 10 \end{pmatrix}$ telles que $A+B=C$. Quel est le coefficient de position $(2\,;\,1)$ de la matrice $B$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Résoudre $2X-A=B$`, prompt: r`Soient $A=\begin{pmatrix} 1 & 3 \\ -1 & 5 \end{pmatrix}$ et $B=\begin{pmatrix} 5 & -1 \\ 7 & 1 \end{pmatrix}$. Quelle matrice $X$ vérifie l'égalité $2X-A=B$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 6 & 2 \\ 6 & 6 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -2 \\ 4 & -2 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 1 \\ 3 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 2 \\ 2 & 3 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Combinaison de matrices définies par formules`, prompt: r`Soient $A=(a_{ij})$ et $B=(b_{ij})$ deux matrices de taille $2 \times 3$ définies par $a_{ij}=i+j$ et $b_{ij}=2i-j$. Calculer le coefficient de position $(2\,;\,3)$ de la matrice $3A-2B$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Simplifier $2A=0$`, prompt: r`Vrai ou faux : si une matrice $A$ vérifie $2A=0_{2,2}$, alors $A=0_{2,2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Opérations définies ou non`, prompt: r`Soient $A$ de format $2 \times 3$, $B$ de format $3 \times 2$ et $C$ de format $2 \times 3$. Parmi les opérations suivantes, lesquelles sont définies ?`, type: "multi", options: [r`$A+B$`, r`$A+C$`, r`$2A-3C$`, r`$A-B$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Déterminer le réel $\lambda$`, prompt: r`Soient $A=\begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 4 \\ -2 & 1 \end{pmatrix}$. Quel réel $\lambda$ vérifie $A+\lambda B=\begin{pmatrix} 4 & 7 \\ -4 & 5 \end{pmatrix}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme de matrices définies par $i-j$ et $i+j$`, prompt: r`Soient $A=(a_{ij})$ et $B=(b_{ij})$ deux matrices carrées de taille $2 \times 2$ définies par $a_{ij}=i-j$ et $b_{ij}=i+j$. Quelle est la matrice $A+B$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 4 \\ 2 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 2 \\ 4 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 4 \\ 2 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Coefficient de $2A-B$ avec des formules`, prompt: r`Soient $A=(a_{ij})$ et $B=(b_{ij})$ deux matrices carrées de taille $3 \times 3$ définies par $a_{ij}=i+j-1$ et $b_{ij}=i-j$. Calculer le coefficient de position $(2\,;\,3)$ de la matrice $2A-B$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Somme des coefficients de $A+B$`, prompt: r`Soient $x$ un réel, $A=\begin{pmatrix} x & 1 \\ 2 & 3 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}$. Donner, en fonction de $x$, la somme de tous les coefficients de la matrice $A+B$.`, type: "expression", answer: { type: "expression", expected: "x+8", variable: "x" }, difficulty: 5 },
    { title: r`Propriétés de l'addition et des scalaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour toutes matrices $A$ et $B$ de même taille, $A-B=B-A$.`, r`Pour toute matrice $A$ et tous réels $\lambda$ et $\mu$, $(\lambda\mu)A=\lambda(\mu A)$.`, r`La matrice nulle $0_{n,p}$ est l'élément neutre de l'addition.`, r`Si $A$ et $B$ n'ont pas la même taille, la matrice $A-B$ n'est pas définie.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Une matrice diagonale par combinaison linéaire`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & -1 \\ 0 & 1 \end{pmatrix}$. Existe-t-il un réel $\lambda$ tel que la matrice $A+\lambda B$ soit diagonale ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "exp-matrices-p2-s0": [
    { title: r`Coefficient $(1\,;\,2)$ d'un produit $2\times 2$`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 0 \\ 1 & 4 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Lire un coefficient de $AB$`, prompt: r`Soient $A=\begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 2 \\ 4 & 1 \end{pmatrix}$. Quelle est la valeur du coefficient $(2\,;\,1)$ de $AB$ ?`, type: "qcm", options: [r`$3$`, r`$12$`, r`$5$`, r`$-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Interprétation du coefficient $(AB)_{ij}$`, prompt: r`Vrai ou faux : le coefficient $(AB)_{ij}$ est le produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Produit d'une ligne par une colonne`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 & 3 \end{pmatrix}$ et $B=\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$. La matrice $AB$ possède un unique coefficient : quelle est sa valeur ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Condition d'existence du produit`, prompt: r`Pour que le produit $AB$ de deux matrices $A$ et $B$ existe, il faut et il suffit que :`, type: "qcm", options: [r`le nombre de lignes de $A$ égale le nombre de colonnes de $B$`, r`le nombre de colonnes de $A$ égale le nombre de lignes de $B$`, r`$A$ et $B$ aient la même taille`, r`$A$ et $B$ soient toutes deux des matrices carrées`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit de deux matrices $2\times 2$`, prompt: r`Soient $A=\begin{pmatrix} 3 & -1 \\ 2 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 0 & -3 \end{pmatrix}$. Quel est le coefficient $(2\,;\,2)$ de $AB$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Produit $2\times 3$ par $3\times 2$`, prompt: r`On pose $A=\begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 1 \\ 0 & -1 \\ 3 & 2 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $AB$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Produits possibles entre trois matrices`, prompt: r`On considère $A$ de taille $2\times 3$, $B$ de taille $3\times 4$ et $C$ de taille $4\times 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$AB$ existe et est de taille $2\times 4$`, r`$BA$ existe et est de taille $3\times 3$`, r`$BC$ existe et est de taille $3\times 2$`, r`$CA$ existe et est de taille $4\times 3$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Taille du produit de $3\times 2$ par $2\times 5$`, prompt: r`Soient $A$ une matrice de taille $3\times 2$ et $B$ une matrice de taille $2\times 5$. Quelle est la taille de la matrice $AB$ ?`, type: "qcm", options: [r`$3\times 5$`, r`$5\times 3$`, r`$2\times 2$`, r`$2\times 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Existence simultanée de $AB$ et $BA$`, prompt: r`Si $A$ est de taille $2\times 3$ et $B$ de taille $3\times 4$, les deux produits $AB$ et $BA$ existent-ils ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Coefficient d'un produit $2\times 3$ par $3\times 2$`, prompt: r`Soient $A=\begin{pmatrix} 2 & 1 & 0 \\ 1 & -1 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \\ -1 & 3 \end{pmatrix}$. Quel est le coefficient $(2\,;\,1)$ de $AB$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Ordre des facteurs et matrice d'échange`, prompt: r`Soient $A=\begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Quelle est la matrice $BA$ ?`, type: "qcm", options: [r`$\begin{pmatrix} -1 & 2 \\ 3 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 3 \\ -2 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 3 \\ 2 & -1 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître la formule d'un coefficient`, prompt: r`Soient $A$ de taille $2\times 3$ et $B$ de taille $3\times 2$, de coefficients respectifs $a_{ij}$ et $b_{ij}$. Parmi les égalités suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`Le coefficient $(1\,;\,2)$ de $AB$ vaut $a_{11}b_{12}+a_{12}b_{22}+a_{13}b_{32}$`, r`Le coefficient $(2\,;\,1)$ de $AB$ vaut $a_{21}b_{11}+a_{22}b_{21}+a_{23}b_{31}$`, r`Le coefficient $(1\,;\,2)$ de $AB$ vaut $a_{12}b_{11}+a_{22}b_{12}+a_{32}b_{13}$`, r`Le coefficient $(2\,;\,2)$ de $AB$ vaut $a_{21}b_{12}+a_{22}b_{22}+a_{23}b_{32}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Premier calcul de $A^2$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. En utilisant la définition du produit matriciel, calculer le coefficient $(2\,;\,1)$ de la matrice $A^2$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Nombre de produits pour un coefficient`, prompt: r`Soient $A$ une matrice de taille $4\times 5$ et $B$ une matrice de taille $5\times 6$. Pour calculer un coefficient de la matrice $AB$, combien de multiplications de nombres effectue-t-on ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des coefficients diagonaux de $AB$`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & -1 \\ 2 & 0 \\ -1 & 1 \end{pmatrix}$. Calculer la somme des coefficients diagonaux $(AB)_{11}+(AB)_{22}$ de la matrice $AB$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Produit complet de deux matrices rectangulaires`, prompt: r`On pose $A=\begin{pmatrix} 2 & 0 & 1 \\ 1 & 3 & -1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 0 & 1 \\ 2 & 0 \end{pmatrix}$. Quelle est la matrice $AB$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 4 & 4 \\ 1 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 4 \\ -1 & -5 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 4 \\ -1 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 2 \\ -1 & 5 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Produit scalaire nul et coefficient nul`, prompt: r`Soient $A$ et $B$ deux matrices dont le produit $AB$ existe. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient $(i\,;\,j)$ de $AB$ est le produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$`, r`Le coefficient $(i\,;\,j)$ de $AB$ s'obtient avec la colonne $i$ de $A$ et la ligne $j$ de $B$`, r`Si le produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$ est nul, alors le coefficient $(i\,;\,j)$ de $AB$ est nul`, r`Pour obtenir $AB$, on multiplie chaque coefficient de $A$ par le coefficient de $B$ situé dans la même position`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Paramètre et coefficient imposé`, prompt: r`Soient $x$ un réel, $A=\begin{pmatrix} x & 2 \\ 1 & -1 \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 1 \\ 2 & x \end{pmatrix}$. Déterminer la valeur de $x$ pour laquelle le coefficient $(1\,;\,2)$ de $AB$ vaut $6$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Égalité de deux coefficients de $AB$ et $BA$`, prompt: r`Soient $x$ un réel, $A=\begin{pmatrix} 2 & x \\ 1 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 1 \\ -1 & 2 \end{pmatrix}$. Déterminer la valeur de $x$ telle que les coefficients $(1\,;\,2)$ de $AB$ et de $BA$ soient égaux.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-matrices-p2-s1": [
    { title: r`Taille du produit $2\times 5$ par $5\times 3$`, prompt: r`Soient $A$ une matrice de taille $2\times 5$ et $B$ une matrice de taille $5\times 3$. Quelle est la taille de la matrice $AB$ ?`, type: "qcm", options: [r`$2\times 3$`, r`$5\times 5$`, r`$3\times 2$`, r`$5\times 3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de coefficients de $AB$`, prompt: r`Soient $A$ de taille $4\times 3$ et $B$ de taille $3\times 7$. Combien de coefficients au total possède la matrice $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 1 },
    { title: r`Existence de $BA$`, prompt: r`Soient $A$ de taille $3\times 2$ et $B$ de taille $2\times 4$. Le produit $BA$ existe-t-il ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Taille de $BA$ pour des matrices $3\times 4$ et $4\times 3$`, prompt: r`Soient $A$ une matrice de taille $3\times 4$ et $B$ une matrice de taille $4\times 3$. Quelle est la taille de la matrice $BA$ ?`, type: "qcm", options: [r`$3\times 3$`, r`$4\times 4$`, r`$3\times 4$`, r`$4\times 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de coefficients de $BA$`, prompt: r`Soient $A$ de taille $5\times 2$ et $B$ de taille $2\times 5$. Combien de coefficients au total possède la matrice $BA$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Deux produits qui existent tous les deux`, prompt: r`Dans lequel des cas suivants les deux produits $AB$ et $BA$ existent-ils ?`, type: "qcm", options: [r`$A$ est $2\times 3$ et $B$ est $4\times 2$`, r`$A$ est $3\times 4$ et $B$ est $3\times 4$`, r`$A$ est $2\times 3$ et $B$ est $3\times 2$`, r`$A$ est $2\times 4$ et $B$ est $5\times 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Taille de $BA$ quand $AB$ existe aussi`, prompt: r`Soient $A$ de taille $2\times 4$ et $B$ de taille $4\times 2$. Combien de coefficients au total possède la matrice $BA$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Même taille pour deux matrices carrées`, prompt: r`Si $A$ et $B$ sont deux matrices carrées de même taille $n$, les matrices $AB$ et $BA$ ont-elles la même taille ?`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Tailles croisées de $AB$ et $BA$`, prompt: r`Soient $A$ de taille $2\times 3$ et $B$ de taille $3\times 2$. Que peut-on dire des matrices $AB$ et $BA$ ?`, type: "qcm", options: [r`$AB$ est de taille $3\times 3$ et $BA$ de taille $2\times 2$`, r`$AB$ et $BA$ sont toutes deux de taille $2\times 2$`, r`$BA$ n'existe pas`, r`$AB$ est de taille $2\times 2$ et $BA$ de taille $3\times 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Ce que révèle la taille de $AB$`, prompt: r`On suppose que le produit $AB$ existe et que la matrice $AB$ est de taille $2\times 5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A$ possède $2$ lignes`, r`$B$ possède $5$ colonnes`, r`$B$ possède $2$ lignes`, r`le nombre de colonnes de $A$ égale le nombre de lignes de $B$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Taille du produit de trois matrices`, prompt: r`Soient $A$ de taille $2\times 4$, $B$ de taille $4\times 3$ et $C$ de taille $3\times 5$. Combien de coefficients au total possède la matrice $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Repérer le produit impossible`, prompt: r`Soient $A$ de taille $2\times 3$, $B$ de taille $3\times 4$ et $C$ de taille $4\times 2$. Lequel des quatre produits suivants n'existe pas ?`, type: "qcm", options: [r`$AB$`, r`$AC$`, r`$BC$`, r`$CA$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Un produit carré imposé`, prompt: r`Soient $A$ de taille $2\times 5$ et $B$ de taille $5\times m$, où $m$ est un entier strictement positif. On suppose que la matrice $AB$ est carrée. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Deux produits carrés de tailles différentes`, prompt: r`Soient $A$ de taille $2\times 4$ et $B$ de taille $4\times 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$AB$ est une matrice carrée de taille $2\times 2$`, r`$BA$ est une matrice carrée de taille $4\times 4$`, r`$AB$ et $BA$ ont la même taille`, r`les produits $AB$ et $BA$ existent tous les deux`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Deux produits de tailles différentes peuvent-ils être égaux ?`, prompt: r`Soient $A$ de taille $3\times 2$ et $B$ de taille $2\times 3$. Les matrices $AB$ et $BA$ peuvent-elles être égales ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Total des coefficients de $AB$ et de $BA$`, prompt: r`Soient $A$ de taille $3\times 4$ et $B$ de taille $4\times 3$. On note $p$ le nombre total de coefficients de $AB$ et $q$ le nombre total de coefficients de $BA$. Calculer $p+q$.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Taille de $ABC$ pour un enchaînement de trois tailles`, prompt: r`Soient $A$ de taille $3\times 2$, $B$ de taille $2\times 4$ et $C$ de taille $4\times 3$. Quelle est la taille de la matrice $ABC$ ?`, type: "qcm", options: [r`$2\times 4$`, r`$4\times 4$`, r`$3\times 3$`, r`$2\times 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Retrouver la taille de $B$`, prompt: r`Soient $A$ une matrice de taille $2\times 4$ et $B$ une matrice telle que le produit $AB$ soit de taille $2\times 6$. Combien de coefficients au total possède la matrice $B$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Bilan sur les dimensions`, prompt: r`Parmi les affirmations suivantes portant sur des matrices rectangulaires, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A$ est $2\times 3$ et $B$ est $3\times 2$, alors $AB$ et $BA$ sont carrées`, r`Si $A$ est $2\times 3$ et $B$ est $3\times 2$, alors $AB$ et $BA$ ont la même taille`, r`Si $A$ est $2\times 3$ et $B$ est $2\times 3$, alors le produit $AB$ n'existe pas`, r`Si $A$ est $3\times 2$ et $B$ est $5\times 3$, alors $BA$ existe et est de taille $5\times 2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Même nombre de coefficients pour $AB$ et $BA$`, prompt: r`Soient $n$ un entier avec $n\ge 1$, $A$ de taille $2\times n$ et $B$ de taille $n\times 2$. Pour quelle valeur de $n$ les matrices $AB$ et $BA$ ont-elles le même nombre total de coefficients ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-matrices-p2-s2": [
    { title: r`Élément neutre à droite`, prompt: r`Soit $A$ une matrice de taille $2\times 3$. Que vaut le produit $A I_3$ ?`, type: "qcm", options: [r`$A$`, r`$I_2$`, r`$I_3$`, r`$A^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Factorisation par un réel`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,1)$ de la matrice $(3A)B$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Associativité du produit`, prompt: r`Vrai ou faux : pour toutes matrices $A$, $B$, $C$ dont les produits sont définis, on a $(AB)C=A(BC)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Distributivité à gauche`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $C=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de $A(B+C)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Place de la matrice identité`, prompt: r`Soit $A$ une matrice de taille $3\times 5$. Quelles égalités sont vraies ?`, type: "qcm", options: [r`$I_5 A=A$ et $A I_3=A$`, r`$I_3 A=A$ et $A I_5=A$`, r`$I_3 A=A$ et $A I_3=A$`, r`$I_5 A=A$ et $A I_5=A$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Puissance nulle`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Par convention, $A^0=I_2$. Quel est le coefficient $(1\,;\,2)$ de $A^0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Calcul de $A^3$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Quelle est la matrice $A^3$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés générales du produit`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour toutes matrices $A$, $B$, $C$ de tailles compatibles, $A(B+C)=AB+AC$`, r`Pour toutes matrices carrées $A$ et $B$ de même taille, $AB=BA$`, r`Pour toute matrice carrée $A$ d'ordre $n$, $A^0=I_n$`, r`Pour toutes matrices $A$, $B$, $C$ telles que les produits écrits existent, $(AB)C=A(BC)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Calculer $A^2+A$`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$. Quel est le coefficient $(2\,;\,1)$ de la matrice $A^2+A$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Deux puissances d'une même matrice`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$. Les matrices $A^3$ et $A^5$ commutent-elles ?`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Puissance d'une matrice triangulaire`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $A^5$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Puissance impaire d'une matrice d'échange`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Quel est le coefficient $(2\,;\,2)$ de la matrice $A^{2025}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Associativité et taille commune`, prompt: r`Soient $A$ de taille $2\times 3$, $B$ de taille $3\times 4$ et $C$ de taille $4\times 5$. Laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$(AB)C$ n'existe pas`, r`$(AB)C=A(BC)$, les deux membres étant de taille $3\times 4$`, r`$ABC=ACB$`, r`$(AB)C=A(BC)$, les deux membres étant de taille $2\times 5$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Combinaison linéaire de produits`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $2AB-A$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
    { title: r`Carré d'un produit`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. Vrai ou faux : on a toujours $(AB)^2=A^2B^2$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Relation entre puissances de $A$`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. On vérifie que $A^2=4A-3I_2$. En déduire le coefficient $(1\,;\,1)$ de la matrice $A^3$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Bilan sur les règles de calcul`, prompt: r`Soient $A$, $B$, $C$ des matrices de tailles compatibles pour tous les produits écrits. Quelles égalités sont toujours vraies ?`, type: "multi", options: [r`$A(B+C)=AB+AC$`, r`$(A+B)C=AC+BC$`, r`$(AB)C=(AC)B$`, r`$(2A)B=2(AB)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Expression du coefficient d'une puissance`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Pour tout entier naturel $n$, exprimer le coefficient $(1\,;\,2)$ de la matrice $A^n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n", variable: "n" }, difficulty: 5 },
    { title: r`Puissances successives et suite de Fibonacci`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $A^5$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Matrice dont le carré est nul`, prompt: r`Soit $A$ une matrice carrée telle que $A^2$ soit la matrice nulle. Que peut-on dire de $A^3$ ?`, type: "qcm", options: [r`$A^3=A$`, r`$A^3$ est la matrice nulle`, r`$A^3=I_n$`, r`$A^3$ n'est pas définie`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-matrices-p2-s3": [
    { title: r`Produit nul de deux matrices non nulles`, prompt: r`Soient $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,1)$ de la matrice $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Produit de deux matrices non nulles`, prompt: r`Que peut-on dire du produit $AB$ de deux matrices non nulles $A$ et $B$ de tailles compatibles ?`, type: "qcm", options: [r`$AB$ est toujours non nulle`, r`$AB$ peut être la matrice nulle`, r`$AB$ est toujours la matrice nulle`, r`$AB$ n'existe jamais`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`AB=0 implique-t-il A=0 ou B=0 ?`, prompt: r`Vrai ou faux : si $AB=0$, alors $A=0$ ou $B=0$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Une ligne nulle annule un coefficient`, prompt: r`Soient $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 3 \\ 4 & 5 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Produit de deux matrices complémentaires`, prompt: r`Soient $A=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Que vaut la matrice $AB$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vrai ou faux sur les diviseurs de zéro`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le produit de deux matrices non nulles est toujours non nul`, r`Il existe deux matrices non nulles dont le produit est la matrice nulle`, r`Si $AB=0$ avec $A\ne 0$, alors $B=0$`, r`Il existe des matrices non nulles $A$ et $B$ telles que $AB=0$ et $BA=0$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`AB nulle mais BA non nulle`, prompt: r`Soient $A=\begin{pmatrix} 2 & -1 \\ -4 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 1 \\ 2 & 2 \end{pmatrix}$. On vérifie que $AB$ est la matrice nulle. Quel est le coefficient $(1\,;\,2)$ de la matrice $BA$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Simplification interdite`, prompt: r`Soient $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ et $C=\begin{pmatrix} 0 & 0 \\ 0 & 5 \end{pmatrix}$. On a $AB=AC=0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Comme $AB=AC$, on peut simplifier par $A$ et conclure que $B=C$`, r`$B=C$`, r`$A$ est la matrice nulle`, r`$AB=AC$ ne permet pas de conclure que $B=C$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Diviseur de zéro à droite`, prompt: r`Si $AB=0$ et si $A$ est non nulle, la matrice $B$ est-elle nécessairement nulle ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Trouver un paramètre pour annuler AB`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} x & 2 \\ -1 & -1 \end{pmatrix}$, où $x$ est un réel. Déterminer $x$ pour que $AB$ soit la matrice nulle.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Diviseur de zéro à gauche et à droite`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 1 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}$. On vérifie que $AB$ est la matrice nulle. Quel est le coefficient $(1\,;\,1)$ de la matrice $BA$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Condition pour simplifier par A`, prompt: r`Soient $A$ et $B$ deux matrices telles que $AB=0$, avec $A$ non nulle. Dans quel cas peut-on affirmer que $B=0$ ?`, type: "qcm", options: [r`Lorsque $A$ est inversible`, r`Lorsque $A$ est une matrice carrée`, r`Lorsque $B$ est une matrice carrée`, r`Lorsque $A$ est une matrice symétrique`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reconnaître les matrices B telles que AB=0`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$. Parmi les matrices suivantes, lesquelles vérifient $AB=0$ ?`, type: "multi", options: [r`$\begin{pmatrix} -2 & 2 \\ 1 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} -4 & -2 \\ 2 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Somme de deux produits nuls`, prompt: r`Soient $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $AB+BA$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`AB=0 et BA non nulle`, prompt: r`Existe-t-il des matrices non nulles $A$ et $B$ telles que $AB=0$ et $BA\ne 0$ ?`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Carré d'une somme de diviseurs de zéro`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$. On vérifie que $AB=BA=0$. Quel est le coefficient $(1\,;\,1)$ de la matrice $(A+B)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Conséquences de AB=0`, prompt: r`Soient $A$ et $B$ deux matrices non nulles telles que $AB=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$BA$ peut être différente de la matrice nulle`, r`$A+B$ peut être la matrice nulle`, r`$A^2$ est nécessairement la matrice nulle`, r`$B^2$ est nécessairement la matrice nulle`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Diviseurs de zéro paramétrés`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ avec $AB=0$, $a=2$ et $d=-2$. Calculer $b+c$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Simplifier par une matrice inversible`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille telles que $AB=0$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`On a nécessairement $A=0$ ou $B=0$`, r`Si $A$ est inversible, alors $B=0$`, r`On a nécessairement $BA=0$`, r`On a nécessairement $A+B=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Somme de deux matrices qui s'annulent`, prompt: r`Soient $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 3 \end{pmatrix}$. On pose $M=A+B$. Calculer le coefficient $(2\,;\,2)$ de la matrice $M^2$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
  ],
  "exp-matrices-p2-s4": [
    { title: r`Formule générale du carré d'une somme`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. Quelle est l'expression correcte de $(A+B)^2$ ?`, type: "qcm", options: [r`$A^2+2AB+B^2$`, r`$A^2+AB+BA+B^2$`, r`$A^2+B^2$`, r`$A^2+2BA+B^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Carré de $I_2+B$`, prompt: r`Soient $A=I_2$ et $B=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^2$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Condition pour retrouver le binôme`, prompt: r`Vrai ou faux : pour toutes matrices carrées $A$ et $B$ de même taille, on a $(A+B)^2=A^2+2AB+B^2$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Coefficient de $AB+BA$`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $AB+BA$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Carré direct d'une somme`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. Quelle est la matrice $(A+B)^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 4 & 4 \\ 4 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 8 & 4 \\ 4 & 8 \end{pmatrix}$`, r`$\begin{pmatrix} 8 & 8 \\ 8 & 8 \end{pmatrix}$`, r`$\begin{pmatrix} 8 & 8 \\ 4 & 8 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Carré d'une somme non commutante`, prompt: r`Soient $A=\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 3 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^2$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Hypothèse qui légitime le binôme`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. L'égalité $(A+B)^2=A^2+2AB+B^2$ est vraie dès que :`, type: "qcm", options: [r`$A$ et $B$ sont inversibles`, r`$AB=0$`, r`$A$ et $B$ sont symétriques`, r`$AB=BA$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Identités remarquables valables sans commutativité`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour toutes matrices carrées $A$ et $B$ de même taille ?`, type: "multi", options: [r`$(A+B)^2=A^2+AB+BA+B^2$`, r`$(A-B)^2=A^2-AB-BA+B^2$`, r`$(A+B)^2=A^2+2AB+B^2$`, r`$(A-B)^2=A^2-2AB+B^2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Que déduire de l'égalité au binôme ?`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille telles que $(A+B)^2=A^2+2AB+B^2$. Que peut-on alors affirmer sur les produits $AB$ et $BA$ ?`, type: "short", answer: { type: "short", accepted: ["AB=BA", "elles commutent", "AB et BA sont égales"] }, difficulty: 3 },
    { title: r`Carré d'une différence`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $(A-B)^2$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Écart entre carré exact et faux binôme`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $(A+B)^2-A^2-2AB-B^2$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Carré égal à la somme des carrés`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. L'égalité $(A+B)^2=A^2+B^2$ équivaut à :`, type: "qcm", options: [r`$AB=0$`, r`$AB=BA$`, r`$AB+BA=0$`, r`$AB=BA=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vraies affirmations sur le développement`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(A+B)^2=A^2+AB+BA+B^2$ pour toutes matrices $A$ et $B$`, r`Si $AB=BA$, alors $(A+B)^2=A^2+2AB+B^2$`, r`Si $(A+B)^2=A^2+2AB+B^2$, alors $AB=BA$`, r`$(A+B)^2=A^2+B^2$ pour toutes matrices $A$ et $B$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient (1;1) en fonction d'un paramètre`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ x & 1 \end{pmatrix}$, où $x$ est un réel. Exprimer le coefficient $(1\,;\,1)$ de la matrice $(A+B)^2$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x+4", variable: "x" }, difficulty: 4 },
    { title: r`Matrices anticommutantes`, prompt: r`Soient $A=\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $(A+B)^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Écart signé avec un paramètre fixé`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $(A+B)^2-(A^2+2AB+B^2)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Deux matrices nilpotentes anticommutantes`, prompt: r`Soient $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A^2=B^2=0$`, r`$(A+B)^2=I_2$`, r`$AB=BA$`, r`$(A+B)^2=A^2+2AB+B^2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Somme de deux matrices nilpotentes`, prompt: r`Soient $A=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 3 & 0 \end{pmatrix}$. Quelle est la matrice $(A+B)^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}$`, r`$\begin{pmatrix} 12 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 6 \\ 6 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Valeur du paramètre pour que les matrices commutent`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ x & 1 \end{pmatrix}$, où $x$ est un réel. Déterminer la valeur de $x$ pour laquelle $(A+B)^2=A^2+2AB+B^2$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Carré d'une somme de matrices symétriques`, prompt: r`Soient $A=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 0 \\ 0 & -3 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $(A+B)^2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 6 },
  ],
  "exp-matrices-p3-s0": [
    { title: r`Reconnaître $I_3$`, prompt: r`Parmi les matrices suivantes, laquelle est la matrice identité $I_3$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de coefficients égaux à $1$`, prompt: r`Combien de coefficients égaux à $1$ possède la matrice identité $I_5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Identité à gauche`, prompt: r`Vrai ou faux : pour toute matrice $A$ de taille $n\times p$, on a $I_n A=A$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Coefficients nuls de $I_4$`, prompt: r`La matrice $I_4$ possède $16$ coefficients. Combien d'entre eux sont égaux à $0$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Action de l'identité sur une matrice rectangulaire`, prompt: r`Soit $A$ une matrice de taille $2\times 4$. Que vaut le produit $I_2 A$ ?`, type: "qcm", options: [r`$A$`, r`$I_2$`, r`$I_4$`, r`$2A$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer $A I_2+I_2 A$`, prompt: r`Soit $A=\begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $A I_2+I_2 A$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Placer $I_2$ et $I_3$`, prompt: r`Soit $A$ une matrice de taille $3\times 2$. Laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$A I_2=A$ et $I_2 A=A$`, r`$I_2 A=A$ et $A I_3=A$`, r`$A I_2=A$ et $I_3 A=A$`, r`$I_3 A=A$ et $A I_3=A$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Identité et somme de matrices`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$. Quel est le coefficient $(2\,;\,3)$ de la matrice $A I_3+I_3 A$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Propriétés de la matrice identité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$I_n$ est une matrice diagonale`, r`$I_n$ est la matrice nulle pour tout $n$`, r`pour tout réel $\lambda$, la matrice $\lambda I_n$ a tous ses coefficients diagonaux égaux à $\lambda$`, r`pour toute matrice carrée $A$ d'ordre $n$, $A I_n=I_n A=A$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Produit de deux identités de tailles différentes`, prompt: r`Le produit $I_4 I_7$ existe-t-il ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Simplifier $(I_2+A)^2-A^2$`, prompt: r`Soit $A=\begin{pmatrix} 2 & -1 \\ 3 & 0 \end{pmatrix}$. Quel est le coefficient $(2\,;\,1)$ de la matrice $(I_2+A)^2-A^2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Égalité $A-I_n=0$`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$. La matrice $A-I_n$ est la matrice nulle si et seulement si :`, type: "qcm", options: [r`$A$ est la matrice nulle`, r`$A$ est une matrice diagonale`, r`$A$ est symétrique`, r`$A=I_n$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Matrices qui commutent avec tout le monde`, prompt: r`Parmi les matrices suivantes, lesquelles commutent avec toute matrice carrée $2\times 2$ ?`, type: "multi", options: [r`$I_2$`, r`$2I_2$`, r`la matrice nulle`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Neutralité dans un produit de trois matrices`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Quel est le coefficient $(2\,;\,2)$ de la matrice $(A I_2)(I_2 A)$ ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 4 },
    { title: r`Nombre de coefficients non nuls de $I_n$`, prompt: r`Pour $n\ge 2$, combien de coefficients non nuls possède la matrice identité $I_n$ ?`, type: "qcm", options: [r`$n$`, r`$n^2$`, r`$n(n-1)$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Produit $(I_2+A)(I_2-A)$`, prompt: r`Soit $A=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$. Quel est le coefficient $(2\,;\,1)$ de la matrice $(I_2+A)(I_2-A)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Commutativité avec $I_n$`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$I_n+A$ commute avec $A$`, r`$I_n-A$ commute avec $A$`, r`$I_n+A$ commute avec $I_n-A$`, r`$I_n+A$ commute avec toute matrice carrée $B$ d'ordre $n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Écrire $A^2$ comme combinaison de $A$ et $I_2$`, prompt: r`Soit $A=\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$. Il existe des réels $x$ et $y$ tels que $A^2=xA+yI_2$. Calculer $x+y$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Produit de $A-I_n$ par $A+I_n$`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$ telle que $A^2=I_n$. Que vaut le produit $(A-I_n)(A+I_n)$ ?`, type: "qcm", options: [r`$A^2+I_n$`, r`$2A$`, r`la matrice nulle`, r`$A-I_n$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Puissance d'une somme avec $I_2$`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=I_2+A$. Quel est le coefficient $(1\,;\,2)$ de la matrice $B^2-2B$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-matrices-p3-s1": [
    { title: r`Puissance nulle d'une matrice`, prompt: r`Soit $A=\begin{pmatrix} 3 & -2 \\ 1 & 5 \end{pmatrix}$. Par convention, $A^0=I_2$. Quel est le coefficient $(2\,;\,2)$ de la matrice $A^0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Calculer $A^2$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Quelle est la matrice $A^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 4 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 4 \\ 2 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition récurrente`, prompt: r`Vrai ou faux : pour toute matrice carrée $A$, on a $A^3=A^2A$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Quatrième puissance`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $A^4$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Puissance impaire d'une matrice d'échange`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Que vaut la matrice $A^3$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 3 \\ 3 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Carré d'une matrice symétrique`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,1)$ de la matrice $A^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Troisième puissance`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Quelle est la matrice $A^3$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Règles de calcul des puissances`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$. Parmi les affirmations suivantes, lesquelles sont vraies pour tous entiers $k,\ell\ge 0$ ?`, type: "multi", options: [r`$A^{k+\ell}=A^kA^\ell$`, r`$(A^k)^\ell=A^{k\ell}$`, r`$A^kA^\ell=A^\ell A^k$`, r`$A^k=0$ pour $k=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Troisième puissance d'une matrice triangulaire`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $A^3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Puissance d'une puissance`, prompt: r`Vrai ou faux : pour toute matrice carrée $A$, on a $(A^2)^3=A^6$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Puissance septième`, prompt: r`Soit $A=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $A^7$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 3 },
    { title: r`Puissance d'une matrice de rotation`, prompt: r`Soit $A=\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$. On a $A^2=-I_2$ et $A^4=I_2$. Que vaut la matrice $A^{2027}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Puissance d'une matrice nilpotente`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}$. On vérifie que $A^2$ est la matrice nulle. Quel est le coefficient $(1\,;\,1)$ de la matrice $A^{2025}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Puissance d'une puissance pour une triangulaire`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $(A^2)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Puissances d'une matrice d'échange`, prompt: r`Soit $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A^2=I_2$`, r`$A^{2025}=A$`, r`$A^{2024}=I_2$`, r`$A^3$ est la matrice nulle`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit de deux puissances différentes`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $A^{10}B^{10}$.`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 4 },
    { title: r`Relation polynomiale vérifiée par $A$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Que vaut la matrice $A^2-A-I_2$ ?`, type: "qcm", options: [r`$I_2$`, r`$A$`, r`$-A$`, r`la matrice nulle`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Sixième puissance d'une matrice de Fibonacci`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Quel est le coefficient $(1\,;\,1)$ de la matrice $A^6$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 5 },
    { title: r`Règles de calcul sur les puissances`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$ et $k,\ell$ des entiers naturels. Quelles égalités sont toujours vraies ?`, type: "multi", options: [r`$A^{k+\ell}=A^kA^\ell$`, r`$(A^k)^\ell=A^{k\ell}$`, r`$A^kA^\ell=A^\ell A^k$`, r`$A^{k+1}=A+A^k$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Produit de puissances de deux matrices différentes`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $A^5B^3$.`, type: "numeric", answer: { type: "numeric", value: 61 }, difficulty: 6 },
  ],
  "exp-matrices-p3-s2": [
    { title: r`Coefficient diagonal de $D^3$`, prompt: r`On pose $D=\operatorname{diag}(2,5,3)$. Quel est le coefficient $(2\,;\,2)$ de la matrice $D^3$ ?`, type: "numeric", answer: { type: "numeric", value: 125 }, difficulty: 1 },
    { title: r`Carré d'une matrice diagonale à coefficients négatifs`, prompt: r`On pose $D=\begin{pmatrix} -1 & 0 \\ 0 & 2 \end{pmatrix}$. Quelle matrice est égale à $D^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & 0 \\ 0 & -4 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & 0 \\ 0 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & 0 \\ 0 & 4 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Puissance troisième d'une matrice diagonale`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $D^3$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 1 },
    { title: r`Produit de deux matrices diagonales`, prompt: r`Vrai ou faux : si $D=\operatorname{diag}(d_1,\dots,d_n)$ et $E=\operatorname{diag}(e_1,\dots,e_n)$, alors le produit $DE$ est une matrice diagonale.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Formule de $D^k$ pour une matrice diagonale`, prompt: r`Soit $D=\operatorname{diag}(d_1,\dots,d_n)$ une matrice diagonale et $k\in\mathbb{N}^*$. Que vaut $D^k$ ?`, type: "qcm", options: [r`$\operatorname{diag}(k d_1,\dots,k d_n)$`, r`$\operatorname{diag}(d_1^k,\dots,d_n^k)$`, r`$\operatorname{diag}(d_1+\cdots+d_k)$`, r`$kD$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Puissance impaire et signe`, prompt: r`On pose $D=\operatorname{diag}(2,-1,3)$. Quel est le coefficient $(2\,;\,2)$ de la matrice $D^3$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Propriétés des puissances d'une matrice diagonale`, prompt: r`Soit $D=\operatorname{diag}(d_1,\dots,d_n)$ une matrice diagonale et $k,\ell\in\mathbb{N}$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$`, r`$D^0=I_n$`, r`$D^k=\operatorname{diag}(k d_1,\dots,k d_n)$`, r`$D^k D^\ell = D^{k+\ell}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Somme des coefficients diagonaux de $D^2$`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Calculer la somme des coefficients diagonaux de la matrice $D^2$.`, type: "numeric", answer: { type: "numeric", value: 9.25 }, difficulty: 2 },
    { title: r`Calcul de $D^3$ avec une fraction`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Quelle matrice est égale à $D^3$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1/6 & 0 \\ 0 & 9 \end{pmatrix}$`, r`$\begin{pmatrix} 3/2 & 0 \\ 0 & 9 \end{pmatrix}$`, r`$\begin{pmatrix} 1/8 & 0 \\ 0 & 9 \end{pmatrix}$`, r`$\begin{pmatrix} 1/8 & 0 \\ 0 & 27 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient diagonal de $D^5$`, prompt: r`On pose $D=\operatorname{diag}(1/2,-1,2)$. Calculer le coefficient $(1\,;\,1)$ de la matrice $D^5$.`, type: "numeric", answer: { type: "numeric", value: 0.03125 }, difficulty: 3 },
    { title: r`Somme des coefficients diagonaux de $D^4$`, prompt: r`On pose $D=\operatorname{diag}(1/2,-1,3)$. Calculer la somme des coefficients diagonaux de la matrice $D^4$.`, type: "numeric", answer: { type: "numeric", value: 82.0625 }, difficulty: 3 },
    { title: r`Reconnaître $D^3$ sous plusieurs écritures`, prompt: r`On pose $D=\operatorname{diag}(2,-1,1/2)$. Parmi les matrices suivantes, lesquelles sont égales à $D^3$ ?`, type: "multi", options: [r`$D^2 D$`, r`$D D^2$`, r`$\operatorname{diag}(8,-1,1/8)$`, r`$\operatorname{diag}(6,-3,3/2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient $(1\,;\,1)$ de $D^n$ en fonction de $n$`, prompt: r`Soit $D=\operatorname{diag}(3,2)$ et $n\in\mathbb{N}$. Exprimer le coefficient $(1\,;\,1)$ de la matrice $D^n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3^n", variable: "n" }, difficulty: 4 },
    { title: r`Puissance zéro d'une matrice diagonale`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Quelle matrice est égale à $D^0$ ?`, type: "qcm", options: [r`$I_2$`, r`$\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Produit des coefficients diagonaux de $D^4$`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Calculer le produit des deux coefficients diagonaux de la matrice $D^4$.`, type: "numeric", answer: { type: "numeric", value: 5.0625 }, difficulty: 4 },
    { title: r`Seuil sur une puissance de $3$`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Déterminer le plus petit entier $n\geq 1$ tel que le coefficient $(2\,;\,2)$ de la matrice $D^n$ soit strictement supérieur à $100$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Propriétés générales des matrices diagonales`, prompt: r`Soit $D=\operatorname{diag}(d_1,\dots,d_n)$ une matrice diagonale. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $k\in\mathbb{N}^*$, $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$`, r`Le produit de deux matrices diagonales de même taille est une matrice diagonale`, r`Si $D^k=I_n$ pour un certain entier $k\geq 1$, alors $D=I_n$`, r`Pour tout $k\in\mathbb{N}^*$, les coefficients hors de la diagonale de $D^k$ sont nuls`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Puissance paire d'une matrice diagonale à coefficient négatif`, prompt: r`On pose $D=\operatorname{diag}(2,-1,1/2)$. Quel est le coefficient $(2\,;\,2)$ de la matrice $D^{2026}$ ?`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$2026$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Rapport de deux coefficients diagonaux de $D^3$`, prompt: r`On pose $D=\begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$. Calculer le rapport entre le coefficient $(2\,;\,2)$ et le coefficient $(1\,;\,1)$ de la matrice $D^3$.`, type: "numeric", answer: { type: "numeric", value: 216 }, difficulty: 6 },
    { title: r`Vérifier deux puissances de $D=\operatorname{diag}(2,-1,1/2)$`, prompt: r`On pose $D=\operatorname{diag}(2,-1,1/2)$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$D^2=\operatorname{diag}(4,1,1/4)$`, r`$D^3=\operatorname{diag}(8,-1,1/8)$`, r`$D^3=\operatorname{diag}(6,-3,3/2)$`, r`$D^2=\operatorname{diag}(4,-1,1/4)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "exp-matrices-p3-s3": [
    { title: r`Coefficient de $AB$ dans $(A+B)^2$`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille telles que $AB=BA$. Dans le développement de $(A+B)^2$, quel est le coefficient de la matrice $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Développement de $(A+B)^3$ pour matrices permutables`, prompt: r`Soient $A,B\in\mathcal{M}_n(\mathbb{R})$ telles que $AB=BA$. Quelle est l'expression de $(A+B)^3$ ?`, type: "qcm", options: [r`$A^3+3A^2B+3AB^2+B^3$`, r`$A^3+B^3$`, r`$A^3+2A^2B+2AB^2+B^3$`, r`$A^3+A^2B+AB^2+B^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de $\binom{4}{2}$`, prompt: r`Dans la formule du binôme appliquée à $(A+B)^4$ pour deux matrices permutables, combien vaut le coefficient $\binom{4}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Cas $n=2$ de la formule du binôme`, prompt: r`Vrai ou faux : si $A$ et $B$ sont deux matrices carrées de même taille telles que $AB=BA$, alors $(A+B)^2=A^2+2AB+B^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Condition d'application du théorème`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. Quelle condition sur $A$ et $B$ permet d'appliquer la formule du binôme à $(A+B)^n$ pour tout $n\in\mathbb{N}$ ?`, type: "qcm", options: [r`$A=I_n$`, r`$AB=0$`, r`$AB=BA$`, r`$A=B$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $(A+B)^2$ pour deux matrices triangulaires permutables`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Ces deux matrices commutent. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^2$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Affirmations sur la commutativité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $A=B$, alors $AB=BA$`, r`Si $A=I_n$, alors $AB=BA$ pour toute matrice carrée $B$ de taille $n$`, r`Pour toutes matrices carrées $A$ et $B$ de même taille, on a $AB=BA$`, r`Si $AB=BA$, alors $(A+B)^2=A^2+2AB+B^2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Coefficient de $A^2B^3$ dans $(A+B)^5$`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille telles que $AB=BA$. Dans le développement de $(A+B)^5$, quel est le coefficient de la matrice $A^2B^3$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Repérer une égalité fausse`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille telles que $AB=BA$. Parmi les égalités suivantes, laquelle n'est pas toujours vraie ?`, type: "qcm", options: [r`$(A+B)^2=A^2+2AB+B^2$`, r`$(A+B)^3=A^3+3A^2B+3AB^2+B^3$`, r`$(A+B)^2=A^2+AB+BA+B^2$`, r`$(A+B)^3=A^3+B^3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Carré de la somme de deux matrices qui commutent`, prompt: r`On pose $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$. Vérifier que $AB=BA$, puis calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^2$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Cube de la somme de deux matrices triangulaires`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Ces matrices commutent. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^3$.`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 3 },
    { title: r`Reconnaître les formules du binôme matriciel`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille telles que $AB=BA$, et $n\in\mathbb{N}$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$`, r`$(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^{n-k}B^k$`, r`$(A+B)^n=A^n+B^n$`, r`$(AB)^n=A^nB^n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Relation de Pascal dans la démonstration`, prompt: r`Dans la démonstration par récurrence de la formule du binôme pour matrices permutables, on utilise la relation de Pascal. Combien vaut $\binom{5}{2}+\binom{5}{1}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Égalité $AB\neq BA$ et développement tronqué`, prompt: r`Vrai ou faux : si $A$ et $B$ sont deux matrices carrées de même taille telles que $AB\neq BA$, alors $(A+B)^2\neq A^2+2AB+B^2$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Carré de $A+B$ sans commutativité`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Ces matrices ne commutent pas. Quelle matrice est égale à $(A+B)^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 6 & 4 \\ 4 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 5 & 2 \\ 2 & 5 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Coefficient de $(A+B)^4$ pour deux matrices triangulaires`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Ces matrices commutent. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^4$.`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 4 },
    { title: r`Conditions et conséquences de $AB=BA$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La formule du binôme s'applique à $A+B$ dès que $A$ et $B$ sont deux matrices carrées de même taille`, r`Pour que $(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$ pour tout $n\in\mathbb{N}$, il suffit que $AB=BA$`, r`En général, pour deux matrices carrées $A$ et $B$, $(AB)^n\neq A^nB^n$`, r`Si $AB=BA$, alors $(A-B)^n=\sum_{k=0}^{n}\binom{n}{k}(-1)^kA^{n-k}B^k$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Relation de Pascal correcte`, prompt: r`Dans la démonstration de la formule du binôme pour matrices permutables, quelle relation sur les coefficients binomiaux permet de regrouper les termes ?`, type: "qcm", options: [r`$\binom{n}{k}+\binom{n}{k+1}=\binom{n+1}{k}$`, r`$\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}$`, r`$\binom{n}{k}\binom{n}{k-1}=\binom{n+1}{k}$`, r`$\binom{n}{k}-\binom{n}{k-1}=\binom{n+1}{k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cube de $(A+B)$ avec un terme hors diagonale`, prompt: r`On pose $A=\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Ces matrices commutent. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^3$.`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 6 },
    { title: r`Identités remarquables pour matrices permutables`, prompt: r`Soient $A,B\in\mathcal{M}_n(\mathbb{R})$ telles que $AB=BA$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$`, r`$(A-B)^2=A^2-2AB+B^2$`, r`$(A+B)(A-B)=A^2-B^2$`, r`$(A+B)^2=A^2+B^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-matrices-p3-s4": [
    { title: r`Puissance de $I+N$ lorsque $N^2=0$`, prompt: r`Soit $N$ une matrice carrée telle que $N^2=0$. Pour tout entier $n \ge 1$, à quoi est égale la matrice $(I+N)^n$ ?`, type: "qcm", options: [r`$I+N$`, r`$I+nN$`, r`$nI+N$`, r`$I+n^2N$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Puissance cinquième de $I+N$`, prompt: r`Soient $N=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$ et $A=I_2+N$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^5$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Puissance septième d'une matrice triangulaire`, prompt: r`Soit $A=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^7$.`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 1 },
    { title: r`Cas nilpotent d'indice 2`, prompt: r`Vrai ou faux : si $N$ est une matrice carrée telle que $N^2=0$, alors pour tout entier $n \in \mathbb{N}$, on a $(I+N)^n=I+nN$.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Puissance dixième d'une matrice de Jordan`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Quelle est la matrice $A^{10}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & 20 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 10 & 20 \\ 0 & 10 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1024 \\ 0 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Puissance quatrième de $2I+N$`, prompt: r`Soit $A=\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 2 },
    { title: r`Identifier la matrice nilpotente`, prompt: r`On veut écrire $A=\begin{pmatrix} 2 & 5 \\ 0 & 2 \end{pmatrix}$ sous la forme $A=2I_2+N$ avec $N^2=0$. Quelle est la matrice $N$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 5 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 5 \\ 0 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés d'une matrice nilpotente d'indice 2`, prompt: r`Soit $N$ une matrice carrée telle que $N^2=0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$N^3=0$`, r`$(I+N)(I-N)=I$`, r`Pour tout entier $k \ge 1$, $(I+N)^k=I+kN$`, r`$N$ est inversible`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Matrice triangulaire inférieure`, prompt: r`Soit $A=\begin{pmatrix} 1 & 0 \\ 5 & 1 \end{pmatrix}$. Calculer le coefficient $(2\,;\,1)$ de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Puissance d'un produit`, prompt: r`Vrai ou faux : pour toutes matrices carrées $A$ et $B$ de même taille et tout entier $n \ge 1$, on a $(AB)^n=A^nB^n$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Cube de $3I+N$`, prompt: r`Soit $A=\begin{pmatrix} 3 & 2 \\ 0 & 3 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^3$.`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 3 },
    { title: r`Formule générale pour $2I+N$`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. Pour tout entier $n \ge 1$, la matrice $A^n$ est égale à :`, type: "qcm", options: [r`$\begin{pmatrix} 2^n & n\,2^n \\ 0 & 2^n \end{pmatrix}$`, r`$\begin{pmatrix} 2^n & 2^{n-1} \\ 0 & 2^n \end{pmatrix}$`, r`$\begin{pmatrix} 2^n & n^2 \\ 0 & 2^n \end{pmatrix}$`, r`$\begin{pmatrix} 2^n & n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Matrice nilpotente de taille 3`, prompt: r`Soit $A=I_3+N$ avec $N=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^{20}$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Reconnaître les matrices $I+N$ avec $N^2=0$`, prompt: r`Parmi les matrices suivantes, lesquelles s'écrivent $I_2+N$ avec $N^2=0$ ?`, type: "multi", options: [r`$\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 7 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Coefficient en fonction de $n$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Exprimer le coefficient $(1\,;\,2)$ de la matrice $A^n$ en fonction de l'entier $n \in \mathbb{N}$.`, type: "expression", answer: { type: "expression", expected: "3*n", variable: "n" }, difficulty: 4 },
    { title: r`Puissance sixième d'une matrice non scalaire`, prompt: r`Soit $A=\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^6$.`, type: "numeric", answer: { type: "numeric", value: 576 }, difficulty: 4 },
    { title: r`Propriétés de la matrice de Jordan`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$`, r`Pour tout $n \in \mathbb{N}$, $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$`, r`Pour tout $n \in \mathbb{N}$, $A^n=I_2+nA$`, r`$(A-I_2)^2=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Somme des premières puissances`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. On pose $S=A+A^2+\cdots+A^{10}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $S$.`, type: "numeric", answer: { type: "numeric", value: 55 }, difficulty: 5 },
    { title: r`Trouver l'exposant`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. Déterminer l'entier $n \ge 1$ tel que le coefficient $(1\,;\,2)$ de la matrice $A^n$ soit égal à $80$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Binôme tronqué en taille 3`, prompt: r`Soient $N=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ et $A=I_3+N$. Calculer le coefficient $(1\,;\,3)$ de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "exp-matrices-p4-s0": [
    { title: r`Reconnaître l'inverse d'une matrice $2 \times 2$`, prompt: r`Parmi les matrices suivantes, laquelle est l'inverse de $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} -3 & 1 \\ 5 & -2 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Tester si deux matrices sont inverses l'une de l'autre`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & -1 \\ -1 & 1/2 \end{pmatrix}$. La matrice $B$ est-elle l'inverse de $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Paramètre pour que $B$ soit l'inverse de $A$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$ où $k \in \mathbb{R}$. Pour quelle valeur de $k$ la matrice $B$ est-elle l'inverse de $A$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Définition d'une matrice inversible`, prompt: r`Une matrice carrée $A \in \mathcal{M}_n(\mathbb{R})$ est inversible lorsque :`, type: "qcm", options: [r`il existe une matrice $B$ telle que $AB = BA = 0$`, r`il existe une matrice $B$ de même taille telle que $AB = BA = I_n$`, r`il existe une matrice $B$ telle que $AB = I_n$ et $BA = -I_n$`, r`tous les coefficients de $A$ sont strictement positifs`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient de l'inverse d'une matrice diagonale`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}$. Son inverse est $B = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix}$. Quelle est la valeur du coefficient $(2,2)$ de $B$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Somme des coefficients du produit $AB$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}$. Calculer $AB$, puis donner la somme des quatre coefficients de $AB$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Produit d'une matrice par une matrice presque inverse`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix}$. Que vaut $AB$ ?`, type: "qcm", options: [r`$I_2$`, r`$2I_2$`, r`$-2I_2$`, r`la matrice nulle`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`La matrice nulle est-elle inversible ?`, prompt: r`Soit $n \ge 1$. La matrice nulle $O_n$ de taille $n \times n$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Trouver le facteur $\lambda$ tel que $A^{-1} = \lambda B$`, prompt: r`Soit $A = \begin{pmatrix} 4 & 2 \\ 3 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & -2 \\ -3 & 4 \end{pmatrix}$. Calculer $AB$, puis en déduire le réel $\lambda$ tel que $A^{-1} = \lambda B$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Trouver un vecteur colonne non nul dans le noyau`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 6 \end{pmatrix}$. Quelle matrice colonne $X$ non nulle vérifie $AX = 0$ ?`, type: "qcm", options: [r`$X = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$`, r`$X = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$`, r`$X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$`, r`$X = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des coefficients de l'inverse par identification`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$ son inverse. En écrivant $AB = BA = I_2$, déterminer $x+y+z+t$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Vérifier que $B$ est l'inverse de $A$ et conclure`, prompt: r`Soit $A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$. Que peut-on dire de $B$ par rapport à $A$ ?`, type: "qcm", options: [r`$B$ est l'inverse de $A$`, r`$AB$ est la matrice nulle`, r`$AB = 2I_2$`, r`$A$ n'est pas inversible`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Coefficient $(2,2)$ de l'inverse par résolution`, prompt: r`Soit $A = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$ son inverse. En écrivant $AB = I_2$, déterminer le coefficient $t$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Reconnaître des matrices inversibles`, prompt: r`Cocher les matrices qui sont inversibles (c'est-à-dire pour lesquelles il existe $B$ telle que $AB = BA = I_2$).`, type: "multi", options: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Décider si $A$ est inversible à l'aide d'un produit`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$. La matrice $A$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Coefficient $(2,2)$ de l'inverse de $\begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$`, prompt: r`Soit $M = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$ et $N = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$ son inverse. En écrivant $MN = I_2$, déterminer le coefficient $t$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 4 },
    { title: r`Famille de matrices non inversibles`, prompt: r`Soit $a \in \mathbb{R}$ et $M_a = \begin{pmatrix} a & 1 \\ 1 & a \end{pmatrix}$. La matrice $M_a$ n'est pas inversible exactement lorsque :`, type: "qcm", options: [r`$a = 0$`, r`$a = 1$ ou $a = -1$`, r`$a = -1$ seulement`, r`$a = 2$ ou $a = -2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Affirmations sur la notion de matrice inversible`, prompt: r`Cocher les affirmations vraies pour des matrices carrées d'ordre $n \ge 1$.`, type: "multi", options: [r`si $AB = BA = I_n$, alors $B = A^{-1}$`, r`toute matrice carrée d'ordre $n$ admet un inverse`, r`la matrice nulle $O_n$ n'est pas inversible`, r`si $A$ est inversible, alors $A$ n'est pas la matrice nulle`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Vérifier l'inversibilité par un produit dans les deux sens`, prompt: r`Soit $A = \begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix}$. La matrice $A$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Somme des coefficients de l'inverse de $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$ son inverse. En écrivant $AB = BA = I_2$, déterminer $x+y+z+t$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "exp-matrices-p4-s1": [
    { title: r`Nombre d'inverses d'une matrice inversible`, prompt: r`Combien de matrices inverses possède une matrice inversible $A$ ?`, type: "qcm", options: [r`aucune`, r`exactement une`, r`exactement deux`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deux inverses distincts sont-ils possibles ?`, prompt: r`Une matrice inversible $A$ peut-elle posséder deux inverses distincts ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Simplifier $B(AB')$ pour deux inverses de $A$`, prompt: r`Soit $A$ une matrice inversible, et $B$, $B'$ deux inverses de $A$. Que vaut $B(AB')$ ?`, type: "qcm", options: [r`$B'$`, r`$A$`, r`$B$`, r`$I_n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient de l'unique solution de $AX = I_2$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$, dont on sait que $B = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ est l'inverse. Une matrice $X$ vérifie $AX = I_2$. Quelle est la valeur du coefficient $(1,1)$ de $X$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Justification de l'égalité $B I_n = B$`, prompt: r`Dans la démonstration de l'unicité de l'inverse, quelle propriété justifie l'égalité $B I_n = B$ ?`, type: "qcm", options: [r`l'unicité de l'inverse`, r`la commutativité du produit matriciel`, r`$I_n$ est l'élément neutre du produit matriciel`, r`l'associativité du produit matriciel`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Unicité lorsque $AB = BA = I_n$`, prompt: r`Soit $A$ et $B$ deux matrices carrées telles que $AB = BA = I_n$. La matrice $B$ est-elle l'unique inverse de $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Nombre de solutions de $AX = I_n$`, prompt: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ une matrice inversible. Combien l'équation $AX = I_n$, d'inconnue la matrice carrée $X$, possède-t-elle de solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Ingrédients de la preuve d'unicité`, prompt: r`Dans la démonstration de l'unicité de l'inverse, où $B$ et $B'$ sont deux inverses de $A$, cocher les arguments effectivement utilisés.`, type: "multi", options: [r`l'associativité du produit matriciel`, r`l'unicité de l'inverse, que l'on cherche à démontrer`, r`$I_n$ est neutre pour le produit matriciel`, r`$BA = I_n$ car $B$ est un inverse de $A$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Remettre les égalités de la preuve dans l'ordre`, prompt: r`Parmi les chaînes d'égalités suivantes, laquelle démontre correctement que deux inverses $B$ et $B'$ de $A$ sont égaux ?`, type: "qcm", options: [r`$B = I_n B = I_n(AB') = (I_n A)B' = I_n B' = B'$`, r`$B = B I_n = (AB')B = A(B'B) = A I_n = A$`, r`$B = B I_n = B(AB') = (BA)B' = I_n B' = B'$`, r`$B = I_n B = B'(AB) = (B'A)B = I_n B = B$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Deux matrices distinctes, même inverse`, prompt: r`Vrai ou faux : deux matrices distinctes peuvent être toutes deux inverses de la même matrice $A$. Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Simplification de $AX = AY$`, prompt: r`Soit $A$ une matrice inversible et $X$, $Y$ deux matrices de tailles compatibles telles que $AX = AY$. Que peut-on conclure ?`, type: "qcm", options: [r`on ne peut rien conclure`, r`$X = Y$`, r`$X = Y^{-1}$`, r`$AX = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Résoudre $AX = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, d'inverse $B = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$. L'équation $AX = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, d'inconnue la colonne $X$, admet une unique solution. Quelle est sa deuxième coordonnée ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Conséquences de l'unicité pour $A$ inversible`, prompt: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ une matrice inversible. Cocher les affirmations vraies.`, type: "multi", options: [r`si $AX = AY$, alors $X = Y$`, r`si $AX = 0$, alors $X = 0$`, r`si $AX = I_n$, alors $X = A^{-1}$`, r`si $XA = I_n$, alors $X$ peut être différente de $A^{-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Propriété utilisée pour $B(AB') = (BA)B'$`, prompt: r`Pourquoi peut-on écrire $B(AB') = (BA)B'$ dans la démonstration de l'unicité de l'inverse ?`, type: "qcm", options: [r`car $I_n$ est l'élément neutre du produit`, r`par associativité du produit matriciel`, r`car $AB' = I_n$`, r`car $B = B'$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Solution de $AX = 0$ lorsque $A$ est inversible`, prompt: r`Soit $A$ une matrice inversible et $X$ une matrice vérifiant $AX = 0$. Quelle est la seule valeur possible pour $X$ ? Donner la réponse sous la forme « ... nulle » ou « 0 ».`, type: "short", answer: { type: "short", accepted: ["matrice nulle", "nulle", "0"] }, difficulty: 4 },
    { title: r`Égalité qui utilise le fait que $B'$ est un inverse de $A$`, prompt: r`Dans la chaîne $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$, quelle égalité utilise précisément le fait que $B'$ est un inverse de $A$ ?`, type: "qcm", options: [r`$B I_n = B$`, r`$B(AB') = (BA)B'$`, r`$B I_n = B(AB')$`, r`$(BA)B' = I_n B'$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des coefficients de $B + C$ pour deux inverses`, prompt: r`Soit $A = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$. Les matrices $B$ et $C$ sont deux inverses de $A$. Quelle est la somme des quatre coefficients de $B + C$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Affirmations sur l'unicité de l'inverse`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`l'inverse d'une matrice inversible est unique`, r`si $AB = I_n$ et $CD = I_n$ avec $A = C$, alors $B = D$`, r`deux matrices distinctes peuvent avoir le même inverse`, r`si $A$ est inversible et $AX = AY$, alors $X = Y$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Résoudre $AX = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ avec l'inverse`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ son inverse. L'équation $AX = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ admet une unique solution. Quelle est cette solution ?`, type: "qcm", options: [r`$X = \begin{pmatrix} 2 \\ -3 \end{pmatrix}$`, r`$X = \begin{pmatrix} 2 \\ -4 \end{pmatrix}$`, r`$X = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$`, r`$X = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Résoudre $AX = A$ par unicité`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, inversible. L'équation $AX = A$, d'inconnue la matrice carrée $X$, admet une unique solution. Quelle est la somme des quatre coefficients de $X$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-matrices-p4-s2": [
    { title: r`Inverse de l'inverse d'une matrice`, prompt: r`Soit $A$ une matrice inversible. Que vaut $(A^{-1})^{-1}$ ?`, type: "qcm", options: [r`$A^{-1}$`, r`$A$`, r`$I_n$`, r`$-A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Inverse d'un produit $AB$`, prompt: r`Soit $A$ et $B$ deux matrices inversibles de même taille. Que vaut $(AB)^{-1}$ ?`, type: "qcm", options: [r`$A^{-1}B^{-1}$`, r`$BA$`, r`$B^{-1}A^{-1}$`, r`$-A^{-1}B^{-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient de l'inverse de $2A$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$. Quelle est la valeur du coefficient $(1,1)$ de la matrice $(2A)^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Vérifier l'inverse d'une matrice homothétique`, prompt: r`Soit $A$ une matrice inversible et $\lambda \in \mathbb{R}^*$. Le produit $(\lambda A)\left(\frac{1}{\lambda}A^{-1}\right)$ est-il égal à $I_n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Facteur $\mu$ tel que $(\lambda A)^{-1} = \mu A^{-1}$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ et $\lambda = \frac{1}{2}$. On écrit $(\lambda A)^{-1} = \mu A^{-1}$. Quelle est la valeur de $\mu$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Coefficient de l'inverse d'un produit`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$. Quelle est la valeur du coefficient $(2,2)$ de $(AB)^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Choisir la bonne expression de $(AB)^{-1}$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Quelle est la matrice $(AB)^{-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1/2 & -1/2 \\ 0 & 1/3 \end{pmatrix}$`, r`$\begin{pmatrix} 1/2 & -1/3 \\ 0 & 1/3 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 2 \\ 0 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 1/2 & 1/3 \\ 0 & 1/3 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des coefficients de $(A^{-1})^{-1}$`, prompt: r`Soit $A$ une matrice inversible telle que $A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$. Quelle est la somme des quatre coefficients de $(A^{-1})^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Tester l'ordre des facteurs dans $(AB)^{-1}$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. A-t-on $(AB)^{-1} = A^{-1}B^{-1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Égalités vraies pour deux matrices inversibles`, prompt: r`Soit $A$ et $B$ deux matrices inversibles. Cocher les égalités vraies.`, type: "multi", options: [r`$(A+B)^{-1} = A^{-1} + B^{-1}$`, r`$(AB)^{-1} = B^{-1}A^{-1}$`, r`$(A^{-1})^{-1} = A$`, r`$(\lambda A)^{-1} = \lambda A^{-1}$ pour tout $\lambda \ne 0$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Coefficient de l'inverse d'un produit par la formule`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$. En utilisant $(AB)^{-1} = B^{-1}A^{-1}$, déterminer le coefficient $(1,1)$ de $(AB)^{-1}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Calculer $(AB)^{-1}$ pour deux matrices données`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Que vaut $(AB)^{-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & -2 \\ -1 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & 3 \\ 1 & -2 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver $A$ à partir de $A^{-1}$`, prompt: r`Soit $A^{-1} = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ et $C = (A^{-1})^{-1}$. Quelle est la valeur du coefficient $(2,1)$ de $C$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Inverse d'un produit de trois matrices`, prompt: r`Soit $A$, $B$ et $C$ trois matrices inversibles de même taille. Cocher les égalités vraies.`, type: "multi", options: [r`$(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$`, r`$(ABC)^{-1} = A^{-1}B^{-1}C^{-1}$`, r`$(A^2)^{-1} = (A^{-1})^2$`, r`$(A^{-1})^{-1} = A^{-1}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Comparer $(\lambda A)^{-1}$ et $\lambda A^{-1}$`, prompt: r`Soit $A$ une matrice inversible et $\lambda$ un réel non nul. La matrice $(\lambda A)^{-1}$ est-elle égale à $\lambda A^{-1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Inverse d'une matrice homothétique`, prompt: r`Soit $A = \begin{pmatrix} 3 & 0 \\ 0 & 6 \end{pmatrix}$ et $\lambda = \frac{2}{3}$. Quelle est la valeur du coefficient $(2,2)$ de $(\lambda A)^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Inverses de matrices qui commutent`, prompt: r`Soit $A$ et $B$ deux matrices inversibles telles que $AB = BA$. Que peut-on affirmer sur $A^{-1}$ et $B^{-1}$ ?`, type: "qcm", options: [r`elles commutent : $A^{-1}B^{-1} = B^{-1}A^{-1}$`, r`elles ne commutent jamais`, r`leur produit vaut toujours $I_n$`, r`on a nécessairement $A^{-1} = B^{-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Inverse de $BA$ à partir de deux inverses`, prompt: r`Soit $A$ et $B$ deux matrices inversibles telles que $A^{-1} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B^{-1} = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$. Quelle est la valeur du coefficient $(1,2)$ de $(BA)^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Vérifier $(AB)^{-1} = B^{-1}A^{-1}$ sur un exemple`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Cocher les égalités vraies.`, type: "multi", options: [r`$(AB)^{-1} = B^{-1}A^{-1}$`, r`$A^{-1}B^{-1} = B^{-1}A^{-1}$`, r`$(BA)^{-1} = A^{-1}B^{-1}$`, r`$(BA)^{-1} = B^{-1}A^{-1}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Somme des coefficients de l'inverse d'un produit`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$. Calculer $(AB)^{-1}$, puis donner la somme de ses quatre coefficients.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-matrices-p4-s3": [
    { title: r`Calculer un déterminant $2 \times 2$`, prompt: r`Calculer le déterminant de la matrice $A = \begin{pmatrix} 3 & 2 \\ 5 & 4 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Déterminant nul et inversibilité`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 6 & 3 \end{pmatrix}$. Que peut-on dire de $A$ ?`, type: "qcm", options: [r`$\det A = 0$, donc $A$ n'est pas inversible`, r`$\det A = 12$, donc $A$ est inversible`, r`$\det A = 0$, donc $A$ est inversible`, r`$\det A = -4$, donc $A$ n'est pas inversible`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient de l'inverse de $\begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}$. Quelle est la valeur du coefficient $(1,2)$ de $A^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Un déterminant strictement nul ?`, prompt: r`Soit $A = \begin{pmatrix} 3 & 2 \\ 1 & 2 \end{pmatrix}$. Le déterminant de $A$ est-il nul ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Inverse d'une matrice de déterminant $-2$`, prompt: r`Soit $A = \begin{pmatrix} 4 & 2 \\ 3 & 1 \end{pmatrix}$. Que vaut $A^{-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} -1/2 & 1 \\ 3/2 & -2 \end{pmatrix}$`, r`$\begin{pmatrix} 1/2 & -1 \\ -3/2 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} -1/2 & -1 \\ 3/2 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & -2 \\ -3 & 4 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Paramètre $k$ pour une matrice non inversible`, prompt: r`Soit $A = \begin{pmatrix} k & 2 \\ 8 & k \end{pmatrix}$ avec $k \in \mathbb{R}$. Pour quelle valeur strictement positive de $k$ la matrice $A$ n'est-elle pas inversible ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Choisir l'inverse de $\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$. Laquelle des matrices suivantes est $A^{-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & 3 \\ 1 & -2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des coefficients de l'inverse de $\begin{pmatrix} 5 & 2 \\ 3 & 1 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 5 & 2 \\ 3 & 1 \end{pmatrix}$. Calculer $A^{-1}$, puis donner la somme de ses quatre coefficients.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Reconnaître des matrices inversibles par leur déterminant`, prompt: r`Cocher les matrices qui sont inversibles.`, type: "multi", options: [r`$\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Déterminant d'une matrice diagonale`, prompt: r`Soit $A = \begin{pmatrix} 7 & 0 \\ 0 & 3 \end{pmatrix}$. Le déterminant de $A$ est-il égal à $21$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Paramètre pour une matrice non inversible`, prompt: r`Soit $A = \begin{pmatrix} x+1 & 2 \\ 2 & x+1 \end{pmatrix}$ avec $x \in \mathbb{R}$. Pour quelle plus petite valeur strictement positive de $x$ la matrice $A$ n'est-elle pas inversible ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Déterminant de l'inverse de $\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$ et $B = A^{-1}$. Que vaut $\det B$ ?`, type: "qcm", options: [r`$10$`, r`$-10$`, r`$0,1$`, r`$-0,1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Coefficient de l'inverse de $\begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}$. Quelle est la valeur du coefficient $(2,2)$ de $A^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Noyau d'une matrice de déterminant nul`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$. Quelle matrice colonne $X$ non nulle vérifie $AX = 0$ ?`, type: "qcm", options: [r`$X = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$`, r`$X = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$`, r`$X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$`, r`$X = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Inversibilité de $\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$`, prompt: r`La matrice $A = \begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Déterminant de la matrice des cofacteurs`, prompt: r`Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ une matrice de déterminant $5$. Que vaut le déterminant de la matrice $C = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Inversibilité d'une famille de matrices`, prompt: r`Soit $m \in \mathbb{R}$ et $A_m = \begin{pmatrix} m & m-1 \\ m+1 & m \end{pmatrix}$. Que peut-on dire de $A_m$ ?`, type: "qcm", options: [r`$A_m$ n'est jamais inversible`, r`$A_m$ est inversible seulement pour $m = 1$`, r`$A_m$ est inversible pour tout réel $m$, d'inverse $\begin{pmatrix} m & 1-m \\ -m-1 & m \end{pmatrix}$`, r`$A_m$ est inversible pour tout réel $m$, d'inverse $\begin{pmatrix} m & m-1 \\ m+1 & m \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Affirmations sur le déterminant et l'inverse`, prompt: r`Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ une matrice $2 \times 2$ à coefficients réels. Cocher les affirmations vraies.`, type: "multi", options: [r`si $\det A = 0$, alors $A$ n'est pas inversible`, r`si $\det A \ne 0$, alors $A$ est inversible`, r`toute matrice $2 \times 2$ possède une inverse`, r`si $A$ est inversible, alors $\det(A^{-1}) = \frac{1}{ad-bc}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Coefficient de l'inverse de $\begin{pmatrix} 3 & -1 \\ 2 & 1 \end{pmatrix}$`, prompt: r`Soit $A = \begin{pmatrix} 3 & -1 \\ 2 & 1 \end{pmatrix}$. Quelle est la valeur du coefficient $(1,1)$ de $A^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 6 },
    { title: r`Somme des valeurs du paramètre annulant le déterminant`, prompt: r`Soit $A = \begin{pmatrix} k & 2 \\ 3 & k-1 \end{pmatrix}$ avec $k \in \mathbb{R}$. Pour quelles valeurs de $k$ la matrice $A$ n'est-elle pas inversible ? Donner la somme de ces valeurs.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "exp-matrices-p4-s4": [
    { title: r`Déterminant d'une matrice multipliée par un réel`, prompt: r`Soient $A$ une matrice carrée de taille $2 \times 2$ et $\lambda$ un réel. Combien vaut $\det(\lambda A)$ ?`, type: "qcm", options: [r`$\lambda\det A$`, r`$\lambda^2\det A$`, r`$2\lambda\det A$`, r`$\det A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice $2 \times 2$`, prompt: r`Calculer le déterminant de la matrice $A=\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Effet de la multiplication par $3$`, prompt: r`Soit $A=\begin{pmatrix} 2 & -1 \\ 3 & 5 \end{pmatrix}$. Calculer $\det(3A)$.`, type: "numeric", answer: { type: "numeric", value: 117 }, difficulty: 1 },
    { title: r`Déterminant nul et inversibilité`, prompt: r`Vrai ou faux : si $\det A=0$, alors la matrice $A$ de taille $2 \times 2$ n'est pas inversible.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Déterminant d'un carré`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Calculer $\det(A^2)$.`, type: "qcm", options: [r`$4$`, r`$-4$`, r`$-2$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Multiplicativité sur un produit explicite`, prompt: r`Soient $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Calculer $\det(AB)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Déterminant de l'inverse`, prompt: r`Soit $A$ une matrice inversible de taille $2 \times 2$ telle que $\det A=4$. Calculer $\det(A^{-1})$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Déterminant d'un cube`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Calculer $\det(A^3)$.`, type: "qcm", options: [r`$8$`, r`$-6$`, r`$-2$`, r`$-8$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Propriétés vraies pour toutes matrices $2 \times 2$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour toutes matrices $A$ et $B$ de taille $2 \times 2$ (et $\lambda$ réel) ?`, type: "multi", options: [r`$\det(AB)=\det A\cdot\det B$`, r`$\det(A+B)=\det A+\det B$`, r`$\det(\lambda A)=\lambda^2\det A$`, r`Si $A$ est inversible, $\det(A^{-1})=\dfrac{1}{\det A}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Produit de déterminants nul`, prompt: r`Vrai ou faux : si $\det(AB)=0$, alors $\det A=0$ ou $\det B=0$.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Déterminant de $2A^{-1}$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Calculer $\det(2A^{-1})$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Matrice singulière`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A$ est inversible`, r`$\det A=4$`, r`$A$ n'est pas inversible`, r`$\det(A^2)=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Produit par un scalaire et inverse`, prompt: r`Soit $A$ une matrice inversible de taille $2 \times 2$ telle que $\det A=2$. Calculer $\det(3A^{-1})$.`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 4 },
    { title: r`Effet de l'opposé et de la somme`, prompt: r`Soient $A$ et $B$ deux matrices inversibles de taille $2 \times 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\det(A^{-1})=\dfrac{1}{\det A}$`, r`$\det(AB)=\det A\cdot\det B$`, r`$\det(A+B)=\det A+\det B$`, r`$\det(-A)=\det A$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Puissances d'un produit de déterminants`, prompt: r`Soient $A$ et $B$ deux matrices de taille $2 \times 2$ telles que $\det A=-3$ et $\det B=2$. Calculer $\det(A^3B^2)$.`, type: "numeric", answer: { type: "numeric", value: -108 }, difficulty: 4 },
    { title: r`Produit de quatre facteurs`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$. Calculer $\det(2AB^{-1}A)$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Simplification par conjugaison`, prompt: r`Soient $A$ et $B$ deux matrices inversibles de taille $2 \times 2$ telles que $\det A=2$ et $\det B=-3$. Combien vaut $\det(A^{-1}B^2A)$ ?`, type: "qcm", options: [r`$-9$`, r`$9$`, r`$\dfrac{9}{2}$`, r`$-\dfrac{3}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Synthèse sur les propriétés du déterminant`, prompt: r`Soient $A$ et $B$ deux matrices de taille $2 \times 2$, avec $A$ inversible. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\det(AB)=\det A\cdot\det B$`, r`Si $\det A=0$, alors $A$ n'est pas inversible`, r`$\det(A^{-1})=\det A$`, r`$\det(ABA^{-1})=\det B$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Déterminant d'un polynôme matriciel`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Calculer $\det(A^2-3A+2I_2)$.`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 6 },
    { title: r`Déterminant d'une puissance`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. Calculer $\det(A^5)$.`, type: "numeric", answer: { type: "numeric", value: 243 }, difficulty: 6 },
  ],
  "exp-matrices-p5-s0": [
    { title: r`Calculer $U_1$ à partir de $U_0$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$. On définit $U_{n+1} = A U_n$. Quelle est la deuxième coordonnée de $U_1$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Formule donnant $U_n$ en fonction de $U_0$`, prompt: r`Soit $A \in \mathcal{M}_p(\mathbb{R})$ et $(U_n)$ la suite définie par $U_{n+1} = A U_n$. Pour tout $n \in \mathbb{N}$, on a :`, type: "qcm", options: [r`$U_n = U_0 A^n$`, r`$U_n = A^n U_0$`, r`$U_n = n A U_0$`, r`$U_n = A U_0^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Terme $u_4$ d'une suite triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 2 \\ 5 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ avec $U_{n+1} = A U_n$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 1 },
    { title: r`Coordonnée constante d'une suite vectorielle`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$. On pose $U_n = A^n U_0 = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$. La suite $(v_n)$ est-elle constante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Itérer une matrice d'ordre $2$`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n$. Que vaut $U_2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 \\ 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 \\ 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 \\ 0 \end{pmatrix}$`, r`$\begin{pmatrix} 2 \\ 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Terme $v_3$ d'une suite couplée`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ avec $U_{n+1} = A U_n$. Quelle est la valeur de $v_3$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Matrice associée à un système couplé`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites vérifiant $u_{n+1} = 2u_n + v_n$ et $v_{n+1} = u_n - v_n$. En posant $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$, quelle matrice $A$ vérifie $U_{n+1} = A U_n$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & 1 \\ -1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & 1 \\ 1 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Terme $u_7$ d'une suite triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ avec $U_{n+1} = A U_n$. Quelle est la valeur de $u_7$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 2 },
    { title: r`Suite vectorielle homothétique`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. On définit $U_{n+1} = A U_n$. A-t-on $U_n = 2^n U_0$ pour tout $n \in \mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Premiers termes d'une suite vectorielle`, prompt: r`Soit $A \in \mathcal{M}_p(\mathbb{R})$ et $(U_n)$ la suite définie par $U_{n+1} = A U_n$. Cocher les affirmations vraies.`, type: "multi", options: [r`$U_2 = A^2 U_0$`, r`$U_3 = A^3 U_0$`, r`$U_n = A^n U_0$ pour tout $n \in \mathbb{N}$`, r`$U_n = U_0 A^n$ pour tout $n \in \mathbb{N}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Terme $u_9$ d'un système couplé`, prompt: r`Soit $(u_n)$ et $(v_n)$ définies par $u_0 = 2$, $v_0 = 2$, $u_{n+1} = u_n + 3v_n$ et $v_{n+1} = v_n$. Quelle est la valeur de $u_9$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 3 },
    { title: r`Suite vectorielle dont la première coordonnée est constante`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n$. Que vaut $U_n$ pour tout $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 \\ 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 \\ 2^n - 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2^n \\ 2^n \end{pmatrix}$`, r`$\begin{pmatrix} 1 \\ 2^n \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Terme $u_4$ de la suite $U_n = A^n U_0$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix} = A^n U_0$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Coordonnées de $U_n$ pour une matrice triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix} = A^n U_0$. Cocher les égalités vraies.`, type: "multi", options: [r`$v_n = 2^n$`, r`$u_n = 2^n - 1$`, r`$u_n = 2^n$`, r`$U_2 = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Suite vectorielle périodique`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$. On définit $U_{n+1} = A U_n$. A-t-on $U_4 = U_0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculer $u_{100}$ dans une suite triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 2 \\ 5 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix} = A^n U_0$. Quelle est la valeur de $u_{100}$ ?`, type: "numeric", answer: { type: "numeric", value: 1002 }, difficulty: 4 },
    { title: r`Formule de $v_n$ pour une suite couplée`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix} = A^n U_0$. Que vaut $v_n$ pour tout $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`$2^n$`, r`$2^n - 1$`, r`$n + 1$`, r`$2^{n-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Terme $v_3$ d'une suite triangulaire inférieure`, prompt: r`Soit $A = \begin{pmatrix} 3 & 0 \\ 2 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. On pose $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix} = A^n U_0$. Quelle est la valeur de $v_3$ ?`, type: "numeric", answer: { type: "numeric", value: 38 }, difficulty: 5 },
    { title: r`Itérer une matrice de Fibonacci`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. On définit $U_{n+1} = A U_n$ et on note $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$. Quelle est la valeur de $v_6$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 6 },
    { title: r`Somme des coordonnées de $U_2$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. On définit $U_{n+1} = A U_n$. Quelle est la somme des deux coordonnées de $U_2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "exp-matrices-p5-s1": [
    { title: r`Matrice associée à $u_{n+2} = 3u_{n+1} - 2u_n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_{n+2} = 3u_{n+1} - 2u_n$. En posant $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$, quelle matrice $A$ vérifie $U_{n+1} = A U_n$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 3 & -2 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & 3 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & -2 \\ 1 & 3 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cinquième terme de la suite de Fibonacci`, prompt: r`Soit $(u_n)$ la suite de Fibonacci définie par $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Calculer $u_3$ par la récurrence`, prompt: r`Soit $(u_n)$ définie par $u_0 = 1$, $u_1 = 2$ et $u_{n+2} = 2u_{n+1} + u_n$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Mise sous forme matricielle d'une récurrence d'ordre 2`, prompt: r`Soit $(u_n)$ une suite vérifiant $u_{n+2} = a u_{n+1} + b u_n$ avec $a, b \in \mathbb{R}$. En posant $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$, existe-t-il une matrice $A$ telle que $U_{n+1} = A U_n$ pour tout $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calculer $U_2$ pour une suite récurrente`, prompt: r`Soit $(u_n)$ définie par $u_0 = 1$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$. On pose $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. Que vaut $U_2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 \\ 2 \end{pmatrix}$`, r`$\begin{pmatrix} 3 \\ 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 \\ 3 \end{pmatrix}$`, r`$\begin{pmatrix} 3 \\ 5 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $u_3$ avec des termes initiaux opposés`, prompt: r`Soit $(u_n)$ définie par $u_0 = 1$, $u_1 = 0$ et $u_{n+2} = 3u_{n+1} - 2u_n$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Retrouver la récurrence à partir de la matrice`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 5 & -1 \end{pmatrix}$ et $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$ avec $U_{n+1} = A U_n$. Quelle relation vérifie la suite $(u_n)$ ?`, type: "qcm", options: [r`$u_{n+2} = 5u_{n+1} - u_n$`, r`$u_{n+2} = u_{n+1} + 5u_n$`, r`$u_{n+2} = -u_{n+1} + 5u_n$`, r`$u_{n+2} = 5u_n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $u_4$ par la récurrence`, prompt: r`Soit $(u_n)$ définie par $u_0 = 2$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + 2u_n$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Ordre du produit pour une suite vectorielle colonne`, prompt: r`Soit $(u_n)$ définie par $u_{n+2} = a u_{n+1} + b u_n$, $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$ et $A$ la matrice telle que $U_{n+1} = A U_n$. Écrit-on $U_n = A^n U_0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Formules vraies pour $u_{n+2} = 3u_{n+1} + 2u_n$`, prompt: r`Soit $(u_n)$ définie par $u_{n+2} = 3u_{n+1} + 2u_n$, $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$ et $A = \begin{pmatrix} 0 & 1 \\ 2 & 3 \end{pmatrix}$. Cocher les égalités vraies.`, type: "multi", options: [r`$U_1 = A U_0$`, r`$U_2 = A^2 U_0$`, r`$u_2 = 3u_1 + 2u_0$`, r`$U_n = U_0 A^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $U_4$ avec $A^2$ pour Fibonacci`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$, $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ et $U_n = A^n U_0 = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. On donne $A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$. En calculant $U_4 = (A^2)^2 U_0$, déterminer $u_4$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Première colonne de $A^n$ pour la suite de Fibonacci`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $(u_n)$ la suite de Fibonacci définie par $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$. Pour $n \ge 1$, les deux éléments de la première colonne de $A^n$ sont :`, type: "qcm", options: [r`$u_n$ et $u_{n+1}$`, r`$u_{n-1}$ et $u_n$`, r`$u_n$ et $u_{n+2}$`, r`$u_{n+1}$ et $u_{n+2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer $u_4$ pour une récurrence d'ordre 2`, prompt: r`Soit $(u_n)$ définie par $u_0 = 1$, $u_1 = 3$ et $u_{n+2} = 2u_{n+1} - u_n$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Affirmations sur la mise sous forme matricielle`, prompt: r`Soit $(u_n)$ définie par $u_{n+2} = a u_{n+1} + b u_n$, $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$ et $A = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$A U_n = \begin{pmatrix} u_{n+1} \\ b u_n + a u_{n+1} \end{pmatrix}$`, r`si $a = 1$, $b = 1$, $u_0 = 0$ et $u_1 = 1$, alors $u_4 = 3$`, r`$U_0 = \begin{pmatrix} u_1 \\ u_2 \end{pmatrix}$`, r`$U_n = U_0 A^n$ pour des vecteurs colonnes`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Ordre du produit pour des vecteurs lignes`, prompt: r`Soit $(u_n)$ une suite vérifiant $u_{n+2} = a u_{n+1} + b u_n$, $V_n = \begin{pmatrix} u_n & u_{n+1} \end{pmatrix}$ un vecteur ligne et $B = \begin{pmatrix} 0 & b \\ 1 & a \end{pmatrix}$. Peut-on écrire $V_{n+1} = V_n B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculer $u_5$ pour la suite de Pell`, prompt: r`Soit $(u_n)$ définie par $u_0 = 1$, $u_1 = 1$ et $u_{n+2} = 2u_{n+1} + u_n$. Quelle est la valeur de $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 4 },
    { title: r`Itérer $U_{n+1} = A U_n$ jusqu'à $u_4$`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n$ et on note $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. Quelle est la valeur de $u_4$ ?`, type: "qcm", options: [r`$4$`, r`$6$`, r`$8$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Calculer $u_8$ pour la suite de Fibonacci par les puissances`, prompt: r`Soit $(u_n)$ la suite de Fibonacci définie par $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$. En utilisant la matrice $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_n = A^n U_0$, calculer $u_8$.`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 5 },
    { title: r`Vérifier des termes de la suite de Fibonacci matricielle`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$, $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ et $U_n = A^n U_0$ (suite de Fibonacci). Cocher les affirmations vraies.`, type: "multi", options: [r`$U_3 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$`, r`la première colonne de $A^4$ est $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$`, r`$U_5 = \begin{pmatrix} 5 \\ 8 \end{pmatrix}$`, r`$u_6 = 13$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Calculer $u_{10}$ pour la suite de Lucas`, prompt: r`Soit $(u_n)$ définie par $u_0 = 2$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$. Quelle est la valeur de $u_{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 123 }, difficulty: 6 },
  ],
  "exp-matrices-p6-s0": [
    { title: r`Identité télescopique avec $A=2I_2$`, prompt: r`Soit $A = 2I_2$ et $n = 4$. En utilisant l'identité télescopique $(I_2 - A)(I_2 + A + A^2 + A^3) = I_2 - A^4$, donner le coefficient situé en ligne 1, colonne 1 du produit $(I_2 - A)(I_2 + A + A^2 + A^3)$.`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 1 },
    { title: r`Reconnaître l'identité télescopique`, prompt: r`Pour tout $A \in \mathcal{M}_p(\mathbb{R})$ et tout $n \in \mathbb{N}^*$, quelle égalité est vraie ?`, type: "qcm", options: [r`$(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p + A^n$`, r`$(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^{n-1}$`, r`$(I_p - A)(I_p + A + \cdots + A^{n-1}) = A^n - I_p$`, r`$(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Validité pour $n=3$ et toute matrice`, prompt: r`L'égalité $(I_p - A)(I_p + A + A^2) = I_p - A^3$ est-elle vraie pour toute matrice carrée $A$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme directe avec une matrice nilpotente`, prompt: r`Soit $A = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. Calculer $I_2 + A + A^2$ et donner son coefficient situé en ligne 1, colonne 2.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Somme géométrique diagonale`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix}$. Calculer $S_3 = I_2 + A + A^2$ et donner le coefficient situé en ligne 1, colonne 1 de $S_3$.`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 2 },
    { title: r`Produit télescopique pour $A$ triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Que vaut $(I_2 - A)(I_2 + A + A^2)$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & -3 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & -2 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & -3 \\ 0 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Trois puissances d'une matrice triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. On pose $S_3 = I_2 + A + A^2$. Donner le coefficient situé en ligne 1, colonne 2 de $S_3$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Suite géométrique matricielle diagonalisable`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ et $V_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. On définit la suite de matrices colonnes par $V_{n+1} = A V_n$. Calculer la somme des deux coefficients de $V_2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Affirmations sur l'identité télescopique`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Pour toute matrice carrée $A$, $(I_p - A)(I_p + A + A^2) = I_p - A^3$.`, r`Si $A = I_p$, alors $I_p + A + \cdots + A^{n-1} = n I_p$.`, r`Pour toute matrice carrée $A$, $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p + A^n$.`, r`Si $A = 0$, alors $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Vérification sur une matrice $3I_2+N$`, prompt: r`Soit $A = \begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$. On considère le produit $(I_2 - A)(I_2 + A + A^2)$. Donner son coefficient situé en ligne 1, colonne 2.`, type: "numeric", answer: { type: "numeric", value: -27 }, difficulty: 3 },
    { title: r`Récurrence affine matricielle`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix}$ et $B = \begin{pmatrix} 1 \\ 3/4 \end{pmatrix}$. On définit $U_0 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ et $U_{n+1} = A U_n + B$. Calculer la somme des coefficients de $U_2$.`, type: "numeric", answer: { type: "numeric", value: 2.4375 }, difficulty: 3 },
    { title: r`Somme des puissances de $I_2+2N$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $n \ge 1$. À quoi est égale la somme $S_n = I_2 + A + \cdots + A^{n-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} n & n(n+1) \\ 0 & n \end{pmatrix}$`, r`$\begin{pmatrix} n & 2n \\ 0 & n \end{pmatrix}$`, r`$\begin{pmatrix} n & n(n-1) \\ 0 & n \end{pmatrix}$`, r`$\begin{pmatrix} n & n(n-1)+1 \\ 0 & n \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inversibilité et identité télescopique`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`L'identité $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n$ est vraie même si $I_p - A$ n'est pas inversible.`, r`Pour $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $n = 3$, on a $(I_2 - A)(I_2 + A + A^2) = I_2$.`, r`L'identité permet d'écrire $I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$ sans aucune condition sur $A$.`, r`Pour $A = 2I_2$ et $n = 3$, on a $(I_2 - A)(I_2 + A + A^2) = -7I_2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Cent termes et matrice d'échange`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. On pose $S_{100} = I_2 + A + A^2 + \cdots + A^{99}$. Donner le coefficient situé en ligne 1, colonne 1 de $S_{100}$.`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 4 },
    { title: r`Inversibilité de $I_2-A$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$. La matrice $I_2 - A$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Expression du coefficient de $S_n$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $n \ge 1$. On pose $S_n = I_2 + A + \cdots + A^{n-1}$. Exprimer le coefficient situé en ligne 1, colonne 2 de $S_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" }, difficulty: 4 },
    { title: r`Somme de cinq puissances de $2I_2+N$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. On pose $S_5 = I_2 + A + A^2 + A^3 + A^4$. Donner le coefficient situé en ligne 1, colonne 2 de $S_5$.`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 5 },
    { title: r`Nilpotence, $n=1$ et contre-exemple`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Si $A^m = 0$ pour un entier $m \ge 1$, alors $I_p - A$ est inversible.`, r`Pour $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $n = 3$, on a $(I_2 - A)(I_2 + A + A^2) = \begin{pmatrix} 0 & -6 \\ 0 & 0 \end{pmatrix}$.`, r`Pour $A = I_p$, la matrice $I_p - A$ est inversible.`, r`Pour $n = 1$, l'identité télescopique s'écrit $(I_p - A) \times I_p = I_p - A$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Point fixe malgré $I_2-A$ non inversible`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n + B$ pour tout $n \ge 0$. Donner la première coordonnée de $U_{10}$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Statut de l'hypothèse d'inversibilité`, prompt: r`Quelle affirmation est vraie pour toute matrice carrée $A \in \mathcal{M}_p(\mathbb{R})$ et tout $n \ge 1$ ?`, type: "qcm", options: [r`L'identité $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n$ exige que $I_p - A$ soit inversible.`, r`$(I_p - A)(I_p + A + \cdots + A^{n-1}) = (I_p + A + \cdots + A^{n-1})(I_p - A)$.`, r`La formule $I_p + A + A^2 + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$ est valable pour toute matrice carrée $A$ sans condition.`, r`L'identité télescopique n'est vraie que pour les matrices diagonales.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-matrices-p6-s1": [
    { title: r`Somme géométrique d'une matrice diagonale`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix}$. On pose $S_4 = I_2 + A + A^2 + A^3$. Donner le coefficient situé en ligne 1, colonne 1 de $S_4$.`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 1 },
    { title: r`Formule du corollaire`, prompt: r`Soit $A \in \mathcal{M}_p(\mathbb{R})$ telle que $I_p - A$ soit inversible, et $n \ge 1$. À quoi est égale la somme $I_p + A + \cdots + A^{n-1}$ ?`, type: "qcm", options: [r`$(I_p - A)^{-1}(I_p + A^n)$`, r`$(I_p - A^n)^{-1}(I_p - A)$`, r`$(I_p - A)^{-1}(I_p - A^n)$`, r`$(A - I_p)^{-1}(I_p - A^n)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cas particulier $A = 2I_2$`, prompt: r`Soit $A = 2I_2$. On pose $S_3 = I_2 + A + A^2$. Donner le coefficient situé en ligne 2, colonne 2 de $S_3$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Inversibilité pour une matrice unipotente`, prompt: r`Soit $A = \begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}$. La matrice $I_2 - A$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Somme de trois puissances de $\frac{1}{2}I_2$`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/2 \end{pmatrix}$. À quoi est égale la matrice $I_2 + A + A^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 7/8 & 0 \\ 0 & 7/8 \end{pmatrix}$`, r`$\begin{pmatrix} 7/4 & 0 \\ 0 & 7/4 \end{pmatrix}$`, r`$\begin{pmatrix} 3/2 & 0 \\ 0 & 3/2 \end{pmatrix}$`, r`$\begin{pmatrix} 9/4 & 0 \\ 0 & 9/4 \end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme directe sans inversibilité`, prompt: r`Soit $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. On pose $S_4 = I_2 + A + A^2 + A^3$. Donner le coefficient situé en ligne 1, colonne 2 de $S_4$.`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Déterminant d'une somme géométrique`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 2 \end{pmatrix}$ et $S_3 = I_2 + A + A^2$. Calculer le déterminant de $S_3$.`, type: "numeric", answer: { type: "numeric", value: 12.25 }, difficulty: 2 },
    { title: r`Récurrence affine avec point fixe`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/2 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n + B$. Quelle est la matrice colonne $U_2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 \\ 1 \end{pmatrix}$`, r`$\begin{pmatrix} 7/4 \\ 7/4 \end{pmatrix}$`, r`$\begin{pmatrix} 3/2 \\ 3/2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 \\ 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vrai ou faux sur la somme géométrique`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Si $I_p - A$ est inversible, alors $I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$.`, r`Si $I_p - A$ n'est pas inversible, la somme $I_p + A + \cdots + A^{n-1}$ n'a aucun sens.`, r`Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $n = 3$, on a $I_2 + A + A^2 = \begin{pmatrix} 3 & 6 \\ 0 & 3 \end{pmatrix}$.`, r`Pour $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/2 \end{pmatrix}$, on a $I_2 + A + A^2 = \frac{7}{4} I_2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Nilpotence et inversibilité`, prompt: r`Soit $A$ une matrice carrée telle que $A^2 = 0$ et $A \neq 0$. La matrice $I_p - A$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Récurrence affine non diagonale`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/2 \\ 0 & 1/2 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n + B$. Calculer la somme des deux coefficients de $U_3$.`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 3 },
    { title: r`Rotation d'ordre quatre et somme de 2026 termes`, prompt: r`Soit $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$. On pose $S_{2026} = I_2 + A + A^2 + \cdots + A^{2025}$. Donner le coefficient situé en ligne 1, colonne 2 de $S_{2026}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Propriétés de la somme et de l'inverse`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Si $I_p - A$ est inversible, alors $(I_p - A)^{-1}(I_p - A^n) = (I_p - A^n)(I_p - A)^{-1}$.`, r`Pour $A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, la matrice $I_2 - A$ n'est pas inversible et pourtant $I_2 + A + A^2$ est bien définie.`, r`Pour toute matrice carrée $A$, la matrice $I_p - A$ est inversible.`, r`Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $n = 2$, on a $I_2 + A = (I_2 - A)^{-1}(I_2 - A^2)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Somme géométrique triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1/4 \\ 0 & 1/2 \end{pmatrix}$ et $S_3 = I_2 + A + A^2$. Donner le coefficient situé en ligne 1, colonne 2 de $S_3$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Coefficient de $S_n$ en fonction de $n$`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix}$ et $n \ge 1$. On pose $S_n = I_2 + A + \cdots + A^{n-1}$. Exprimer le coefficient situé en ligne 1, colonne 1 de $S_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2-2^(1-n)", variable: "n" }, difficulty: 4 },
    { title: r`Corollaire avec matrice triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1 \\ 0 & 1/2 \end{pmatrix}$. En utilisant $S_4 = (I_2 - A)^{-1}(I_2 - A^4)$, donner le coefficient situé en ligne 1, colonne 2 de $S_4 = I_2 + A + A^2 + A^3$.`, type: "numeric", answer: { type: "numeric", value: 2.75 }, difficulty: 4 },
    { title: r`Point fixe et suite affine matricielle`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Si $I_p - A$ est inversible, la suite $U_{n+1} = A U_n + B$ vérifie $U_n = U_* + A^n(U_0 - U_*)$ avec $U_* = (I_p - A)^{-1}B$.`, r`Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, la suite $U_{n+1} = A U_n + B$ n'admet aucun point fixe.`, r`Pour $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, on a $(I_2 - A)^{-1} = I_2 + A$.`, r`Si $I_p - A$ n'est pas inversible, la suite $U_{n+1} = A U_n + B$ n'admet jamais de point fixe.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Déterminant d'une somme avec valeur propre négative`, prompt: r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & -1/2 \end{pmatrix}$. On pose $S_3 = I_2 + A + A^2$. Calculer le déterminant de $S_3$.`, type: "numeric", answer: { type: "numeric", value: 5.25 }, difficulty: 5 },
    { title: r`Récurrence affine triangulaire`, prompt: r`Soit $A = \begin{pmatrix} 1/2 & 1 \\ 0 & 1/3 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. On définit $U_{n+1} = A U_n + B$. Donner la première coordonnée de $U_2$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 6 },
    { title: r`Hypothèse du corollaire`, prompt: r`Parmi les conditions suivantes, laquelle est celle du corollaire qui permet d'écrire $I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$ ?`, type: "qcm", options: [r`$I_p - A$ est inversible`, r`$A$ est inversible`, r`$I_p + A$ est inversible`, r`$A$ est symétrique`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-matrices-p8-s0": [
    { title: r`Traduire un système en écriture matricielle`, prompt: r`Quelle égalité matricielle traduit le système $\begin{cases} 3x-2y=5 \\ x+4y=1 \end{cases}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 3 & 1 \\ -2 & 4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}=\begin{pmatrix} 5 \\ 1 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & -2 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} 5 \\ 1 \end{pmatrix}=\begin{pmatrix} x \\ y \end{pmatrix}$`, r`$\begin{pmatrix} 3 & -2 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}=\begin{pmatrix} 5 \\ 1 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & -2 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}=\begin{pmatrix} 1 \\ 5 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul d'une coordonnée de $AX$`, prompt: r`On pose $A=\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ et $X=\begin{pmatrix} 4 \\ 1 \end{pmatrix}$. Quelle est la deuxième coordonnée de la matrice colonne $AX$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Système équivalent à $AX=B$`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $X=\begin{pmatrix} x \\ y \end{pmatrix}$ et $B=\begin{pmatrix} 5 \\ 6 \end{pmatrix}$. À quel système l'équation $AX=B$ est-elle équivalente ?`, type: "qcm", options: [r`$\begin{cases} x+2y=5 \\ 3x+4y=6 \end{cases}$`, r`$\begin{cases} x+3y=5 \\ 2x+4y=6 \end{cases}$`, r`$\begin{cases} x+2y=6 \\ 3x+4y=5 \end{cases}$`, r`$\begin{cases} x+y=5 \\ x+y=6 \end{cases}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions quand $A$ est inversible`, prompt: r`Lorsque $A$ est une matrice carrée inversible, combien de solutions le système $AX=B$ admet-il ? Répondre par « une seule », « aucune » ou « une infinité ».`, type: "short", answer: { type: "short", accepted: ["une seule", "unique", "1 solution", "exactement une"] }, difficulty: 1 },
    { title: r`Ordonnée de la solution d'un petit système`, prompt: r`Le système $\begin{cases} 3x+y=5 \\ 2x+y=3 \end{cases}$ admet une unique solution $(x\,;\,y)$. Quelle est la valeur de $y$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Résolution par la matrice inverse`, prompt: r`La matrice $A=\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$ est inversible et $A^{-1}=\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$. Quelle est la solution du système $AX=B$ avec $B=\begin{pmatrix} 8 \\ 5 \end{pmatrix}$ ?`, type: "qcm", options: [r`$(2\,;\,1)$`, r`$(1\,;\,-2)$`, r`$(-1\,;\,2)$`, r`$(1\,;\,2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme des coordonnées de la solution`, prompt: r`On considère le système $\begin{cases} 2x-y=1 \\ x+3y=11 \end{cases}$. Quelle est la valeur de $x+y$ pour sa solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Paramètre positif interdisant l'inversion`, prompt: r`Soit $A=\begin{pmatrix} t & 1 \\ 1 & t \end{pmatrix}$ où $t$ est un réel strictement positif. Pour quelle valeur de $t$ la matrice $A$ n'est-elle pas inversible ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Déterminant d'une matrice à paramètre`, prompt: r`On considère $A=\begin{pmatrix} t & 2 \\ 3 & t \end{pmatrix}$. Donner l'expression développée en fonction de $t$ du déterminant de $A$.`, type: "expression", answer: { type: "expression", expected: "t^2-6", variable: "t" }, difficulty: 3 },
    { title: r`Reconnaître des affirmations sur $AX=B$`, prompt: r`Parmi les affirmations suivantes sur le système $AX=B$ (avec $A$ carrée), lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $A$ est inversible, le système admet une unique solution.`, r`Quand elle existe, la solution s'écrit $X=BA^{-1}$.`, r`Pour $X=A^{-1}B$, on a $A(A^{-1}B)=B$.`, r`Si $A$ n'est pas inversible, le système n'admet jamais de solution.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Système dont le déterminant vaut $-1$`, prompt: r`Quelle est la solution du système $\begin{cases} 4x+3y=5 \\ 3x+2y=3 \end{cases}$ ?`, type: "qcm", options: [r`$(1\,;\,3)$`, r`$(-1\,;\,3)$`, r`$(-1\,;\,-3)$`, r`$(3\,;\,-1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Système à coefficients fractionnaires`, prompt: r`Résoudre le système $\begin{cases} \dfrac{x}{2}+\dfrac{y}{3}=1 \\ \dfrac{x}{3}+\dfrac{y}{2}=1 \end{cases}$. Quelle est la valeur de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 3 },
    { title: r`Vérifier une solution par produit matriciel`, prompt: r`On pose $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 3 \\ 2 \end{pmatrix}$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\det A=1$`, r`$A^{-1}=\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$`, r`Le système $AX=B$ a pour solution $X=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$.`, r`Le système $AX=B$ a pour solution $X=\begin{pmatrix} 2 \\ 1 \end{pmatrix}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Condition d'unicité avec un paramètre`, prompt: r`Pour quelle(s) valeur(s) de $m$ le système $\begin{cases} mx+y=2 \\ x+my=1 \end{cases}$ admet-il une unique solution ?`, type: "qcm", options: [r`$m\neq 1$ et $m\neq -1$`, r`$m\neq 0$`, r`$m\neq 1$`, r`$m\neq -1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Norme de la solution d'un système`, prompt: r`On considère le système $\begin{cases} 3x+4y=11 \\ x+2y=3 \end{cases}$. Sa solution est $(x\,;\,y)$. Que vaut $x^2+y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 4 },
    { title: r`Somme des coordonnées avec un paramètre`, prompt: r`Soit $m$ un réel différent de $1$ et de $-1$. Le système $\begin{cases} mx+y=1 \\ x+my=2 \end{cases}$ admet une unique solution $(x\,;\,y)$ dépendant de $m$. À quoi est égale $x+y$ ?`, type: "qcm", options: [r`$\dfrac{3}{m-1}$`, r`$\dfrac{3m-3}{m^2+1}$`, r`$\dfrac{1}{m+1}$`, r`$\dfrac{3}{m+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Puissance d'une matrice et système`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Pour $n=2025$, on considère le système $A^n\begin{pmatrix} x \\ y \end{pmatrix}=\begin{pmatrix} 3 \\ 5 \end{pmatrix}$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: -10122 }, difficulty: 5 },
    { title: r`Unicité et inversibilité`, prompt: r`Vrai ou faux : pour une matrice carrée $A$ de taille $2\times 2$, si le système $AX=B$ admet une unique solution, alors $A$ est inversible. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Inverse et système associé à une matrice symétrique`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 3 \\ 3 \end{pmatrix}$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\det A=-3$`, r`$A^2=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$`, r`$X=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ vérifie $AX=B$`, r`$A^{-1}=\dfrac{1}{3}\begin{pmatrix} 1 & -2 \\ -2 & 1 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Paramètre imposant des coordonnées égales`, prompt: r`Soit $m$ un réel. Le système $\begin{cases} x+my=2 \\ mx+4y=3 \end{cases}$ admet une unique solution lorsque $m\neq 2$ et $m\neq -2$. Pour quelle valeur de $m$ cette solution vérifie-t-elle $x=y$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "exp-matrices-p8-s1": [
    { title: r`Déterminant nul d'une matrice`, prompt: r`Que vaut le déterminant de $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$8$`, r`$-4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître une matrice non inversible`, prompt: r`Calculer le déterminant de $A=\begin{pmatrix} 3 & 1 \\ 6 & 2 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Deux issues possibles quand $A$ n'est pas inversible`, prompt: r`Lorsque $\det A=0$, le système $AX=B$ admet soit aucune solution, soit ... de solutions. Que faut-il écrire à la place des pointillés : « une seule », « deux » ou « une infinité » ?`, type: "short", answer: { type: "short", accepted: ["une infinite", "infinite", "une infinite de solutions"] }, difficulty: 1 },
    { title: r`Système aux équations proportionnelles`, prompt: r`Que peut-on dire du système $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$ ?`, type: "qcm", options: [r`Il admet une infinité de solutions.`, r`Il n'admet aucune solution.`, r`Il admet une unique solution $(1\,;\,1)$.`, r`Il admet exactement deux solutions.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Compter les solutions d'un système incompatible`, prompt: r`Combien de solutions le système $\begin{cases} x+2y=3 \\ 2x+4y=5 \end{cases}$ admet-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Valeurs du paramètre annulant le déterminant`, prompt: r`Pour quelles valeurs de $t$ la matrice $A=\begin{pmatrix} t & 1 \\ 1 & t \end{pmatrix}$ n'est-elle pas inversible ?`, type: "qcm", options: [r`$t=0$ seulement`, r`$t=1$ seulement`, r`$t=1$ ou $t=-1$`, r`Aucune valeur de $t$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Lire une coordonnée sur la droite de solutions`, prompt: r`Le système $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$ a pour ensemble de solutions $\{(3-2t\,;\,t)\mid t\in\mathbb{R}\}$. Que vaut $x$ lorsque $t=2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Analyser un système sans solution`, prompt: r`On considère $A=\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 3 \\ 1 \end{pmatrix}$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\det A=0$`, r`Le système $AX=B$ admet une unique solution.`, r`Le système $AX=B$ n'admet aucune solution.`, r`Le système $AX=B$ admet une infinité de solutions.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Un second membre non nul garantit-il des solutions ?`, prompt: r`Vrai ou faux : si $\det A=0$ et si $B\neq 0$, alors le système $AX=B$ n'admet aucune solution. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Cas $t=1$ avec second membre inconnu`, prompt: r`Pour $t=1$, le système $\begin{cases} x+y=e \\ x+y=f \end{cases}$ admet une infinité de solutions si et seulement si $e=f$. On donne $e=5$. Quelle valeur doit avoir $f$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Lignes dépendantes et droite de solutions`, prompt: r`Que peut-on dire du système $\begin{cases} 2x-y=1 \\ -4x+2y=-2 \end{cases}$ ?`, type: "qcm", options: [r`Il admet une unique solution.`, r`Il admet une infinité de solutions.`, r`Il n'admet aucune solution.`, r`Il admet exactement deux solutions.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Infinité de solutions pour une valeur du paramètre`, prompt: r`Pour quelle valeur de $m$ le système $\begin{cases} x+my=2 \\ mx+4y=4 \end{cases}$ admet-il une infinité de solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Discussion complète d'un système à paramètre`, prompt: r`Soit $t$ un réel et le système $\begin{cases} tx+y=1 \\ x+ty=1 \end{cases}$. Lesquelles des affirmations suivantes sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $t=1$, le système admet une infinité de solutions.`, r`Si $t=-1$, le système n'admet aucune solution.`, r`Si $t=0$, le système admet une unique solution.`, r`Si $t=-1$, le système admet une infinité de solutions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Condition de compatibilité d'un second membre`, prompt: r`Soit $A=\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} b_1 \\ b_2 \end{pmatrix}$. Le système $AX=B$ admet des solutions si et seulement si :`, type: "qcm", options: [r`$b_1=b_2$`, r`$b_1=-2b_2$`, r`aucune condition sur $b_1$ et $b_2$ n'est nécessaire`, r`$b_1=2b_2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Coordonnées égales sur la droite de solutions`, prompt: r`Le système $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$ a pour solutions $(3-2t\,;\,t)$ où $t\in\mathbb{R}$. Pour quelle valeur de $t$ a-t-on $x=y$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Cas $t=-1$ du système à paramètre`, prompt: r`Pour $t=-1$, le système $\begin{cases} -x+y=e \\ x-y=f \end{cases}$ admet des solutions si et seulement si :`, type: "qcm", options: [r`$e=f$`, r`$e=-f$`, r`$e=f=0$`, r`c'est toujours le cas`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de paramètres rendant un système incompatible`, prompt: r`Soit $m$ un réel. Combien de valeurs de $m$ rendent le système $\begin{cases} mx+y=1 \\ x+my=1 \end{cases}$ incompatible (c'est-à-dire sans aucune solution) ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Non-inversibilité et existence de solutions`, prompt: r`Vrai ou faux : si $A$ n'est pas inversible, alors le système $AX=B$ admet toujours au moins une solution. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Paramétrer une droite de solutions`, prompt: r`Le système $\begin{cases} 2x-y=3 \\ 4x-2y=6 \end{cases}$ admet une infinité de solutions. En posant $x=t$, on a $y=2t-3$. Pour quelle valeur de $t$ obtient-on $y=5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Système incompatible avec un paramètre`, prompt: r`Soit $m$ un réel. Que peut-on dire du système $\begin{cases} x+my=1 \\ mx+9y=3 \end{cases}$ lorsque $m=-3$ ?`, type: "qcm", options: [r`Il admet une unique solution.`, r`Il admet une infinité de solutions.`, r`Il n'admet aucune solution.`, r`Il admet exactement deux solutions.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-matrices-p9-s0": [
    { title: r`Produit par la matrice identité`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. En calculant le produit matriciel $AB$, que vaut le coefficient situé en ligne 1, colonne 2 ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Condition d'existence d'un produit`, prompt: r`Soit $A$ une matrice de format $2 \times 3$ et $B$ une matrice de format $3 \times 4$. Alors :`, type: "qcm", options: [r`le produit $AB$ n'existe pas`, r`le produit $AB$ existe et est de format $2 \times 4$`, r`le produit $AB$ existe et est de format $3 \times 3$`, r`le produit $AB$ existe et est de format $4 \times 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Format du produit de deux matrices`, prompt: r`Soit $A$ une matrice de format $3 \times 2$ et $B$ une matrice de format $2 \times 5$. Combien de colonnes possède la matrice $AB$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Produits qui existent`, prompt: r`On donne trois matrices : $A$ de format $2 \times 3$, $B$ de format $3 \times 4$ et $C$ de format $4 \times 2$. Cocher les produits qui existent.`, type: "multi", options: [r`$AB$`, r`$BA$`, r`$BC$`, r`$CB$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Le produit est-il toujours commutatif ?`, prompt: r`Deux matrices carrées $A$ et $B$ de même taille vérifient-elles toujours $AB = BA$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Comparer $AB$ et $BA$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$. Calculer $(AB)_{11} - (BA)_{11}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Développer $(A+B)^2$`, prompt: r`Pour deux matrices carrées $A$ et $B$ de même taille, que vaut $(A+B)^2$ en général ?`, type: "qcm", options: [r`$A^2 + 2AB + B^2$`, r`$A^2 + B^2$`, r`$A^2 + 2BA + B^2$`, r`$A^2 + AB + BA + B^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inverse d'une matrice $2 \times 2$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Quel est le coefficient situé en ligne 2, colonne 1 de $A^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Déterminant nul et inverse`, prompt: r`Soit $A = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$. Quelle est l'inverse de la matrice $A$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 2 & -4 \\ -1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1/2 & 1/4 \\ 1 & 1/2 \end{pmatrix}$`, r`La matrice $A$ n'est pas inversible car son déterminant est nul.`, r`$\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalités vraies sur les matrices`, prompt: r`Pour des matrices carrées $A$ et $B$ de même taille (on suppose $A$ et $B$ inversibles lorsque c'est nécessaire), cocher les égalités toujours vraies.`, type: "multi", options: [r`$(AB)^2 = A^2 B^2$`, r`$(A+B)^2 = A^2 + AB + BA + B^2$`, r`$(AB)^{-1} = B^{-1}A^{-1}$`, r`$AB = BA$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Inverse d'un produit`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient situé en ligne 1, colonne 2 de $(AB)^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Produit nul de matrices non nulles`, prompt: r`Soit $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$. Que vaut le produit $AB$ ?`, type: "qcm", options: [r`la matrice nulle`, r`la matrice identité`, r`$A$`, r`$B$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`$(AB)^2$ contre $A^2B^2$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Calculer le coefficient en ligne 1, colonne 2 de $(AB)^2$, puis celui de $A^2 B^2$, et donner leur différence (premier moins second).`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Coefficient de $(A+B)^2$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Quel est le coefficient situé en ligne 1, colonne 2 de $(A+B)^2$ ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Peut-on simplifier par une matrice non inversible ?`, prompt: r`Soit $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Peut-on affirmer que $AB = AC$ entraîne toujours $B = C$ ?`, type: "qcm", options: [r`Non, on ne peut pas simplifier par $A$ : par exemple $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ et $C = \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix}$ donnent $AB = AC = 0$ avec $B \ne C$.`, r`Oui, on peut toujours simplifier par $A$ à gauche.`, r`Oui, car $AB = AC$ équivaut à $A(B-C) = 0$ donc $B-C = 0$.`, r`Non, car $A$ est la matrice nulle.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Suite de matrices lignes`, prompt: r`Soit $V_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$. On définit la suite de matrices lignes par $V_{n+1} = V_n A$ pour tout $n \in \mathbb{N}$. Quel est le second coefficient de $V_4$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Suite de matrices colonnes`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. On définit la suite de matrices colonnes par $U_{n+1} = A U_n$ pour tout $n \in \mathbb{N}$. Quel est le premier coefficient de $U_{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 5 },
    { title: r`Conjecture fausse au rang 4`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Un élève calcule $A^1$, $A^2$, $A^3$ et conjecture que $(A^n)_{12} = 2^{n-1}$ pour tout $n \ge 1$. Quelle est la valeur réelle du coefficient $(A^4)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Somme des coefficients de $M^0$`, prompt: r`Soit $M$ la matrice d'adjacence d'un graphe orienté à $5$ sommets. Quelle est la somme de tous les coefficients de $M^0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Bilan des pièges matriciels`, prompt: r`Parmi les affirmations suivantes, cocher celles qui sont vraies pour toutes matrices carrées de même taille (lorsque les inverses existent).`, type: "multi", options: [r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, r`$(AB)^{-1} = B^{-1}A^{-1}$ lorsque $A$ et $B$ sont inversibles.`, r`Si $\det A = 0$, alors $A$ n'est pas inversible.`, r`De $AB = AC$ on peut toujours déduire $B = C$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
  ],
  "exp-matrices-methodes-s0": [
    { title: r`Taille du produit de deux matrices`, prompt: r`Soit $A$ une matrice de taille $2\times3$ et $B$ une matrice de taille $3\times4$. Quelle est la taille de la matrice $AB$ ?`, type: "qcm", options: [r`$3\times3$`, r`$4\times2$`, r`$2\times4$`, r`$2\times3$, car $A$ a deux lignes`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Coefficient (AB)_{11} de deux matrices 2 x 2`, prompt: r`On pose $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\2&-1\end{pmatrix}$. Quelle est la valeur du coefficient $(AB)_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Coefficient (AB)_{22} de deux matrices 2 x 2`, prompt: r`On pose $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\2&-1\end{pmatrix}$. Quelle est la valeur du coefficient $(AB)_{22}$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Coefficient (AB)_{11} en fonction de a`, prompt: r`On pose $A=\begin{pmatrix}a&1\\0&2\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. Exprimer le coefficient $(AB)_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a+1", variable: "a" }, difficulty: 1 },
    { title: r`Reconnaître un produit défini`, prompt: r`Soit $A$ de taille $2\times3$, $B$ de taille $3\times4$ et $C$ de taille $2\times4$. Lequel des produits suivants est défini ?`, type: "qcm", options: [r`$BA$`, r`$AB$`, r`$AC$`, r`$CA$, car $C$ a autant de lignes que $A$ de colonnes`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient (AB)_{12} pour deux matrices 2 x 2`, prompt: r`On pose $A=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$ et $B=\begin{pmatrix}1&4\\-2&0\end{pmatrix}$. Quelle est la valeur du coefficient $(AB)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Propriétés du produit matriciel`, prompt: r`À propos du produit matriciel, quelles affirmations sont vraies ?`, type: "multi", options: [r`Le produit matriciel est associatif : $(AB)C=A(BC)$ quand les produits sont définis.`, r`Le produit matriciel est distributif sur l'addition.`, r`$AB=BA$ pour toutes matrices carrées $A$ et $B$ de même taille.`, r`$AI_p=I_nA=A$ pour toute matrice $A$ de taille $n\times p$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Première coordonnée de AB en fonction de a`, prompt: r`On pose $A=\begin{pmatrix}a&2\\1&0\end{pmatrix}$ et $B=\begin{pmatrix}1\\3\end{pmatrix}$. Exprimer la première coordonnée de la matrice colonne $AB$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a+6", variable: "a" }, difficulty: 2 },
    { title: r`Non-commutativité du produit`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$AB=BA$`, r`$AB$ n'est pas définie`, r`$AB=I_2$`, r`$AB\ne BA$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient (CD)_{12} pour des matrices 2 x 3 et 3 x 2`, prompt: r`On pose $C=\begin{pmatrix}2&-1&0\\1&3&2\end{pmatrix}$ et $D=\begin{pmatrix}1&2\\0&-1\\3&1\end{pmatrix}$. Quelle est la valeur du coefficient $(CD)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Coefficient (M^2)_{12} d'une matrice carrée`, prompt: r`On pose $M=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Quelle est la valeur du coefficient $(M^2)_{12}$ ?`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 3 },
    { title: r`Diviseurs de zéro en calcul matriciel`, prompt: r`On pose $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ et $B=\begin{pmatrix}2&-4\\-1&2\end{pmatrix}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$AB=0$, la matrice nulle.`, r`$A$ et $B$ sont non nulles.`, r`Le produit de deux matrices non nulles peut être nul.`, r`$BA=0$ également.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coefficient (AB)_{21} de deux matrices 2 x 2`, prompt: r`On pose $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ et $B=\begin{pmatrix}2&0\\1&1\end{pmatrix}$. Quelle est la valeur du coefficient $(AB)_{21}$ ?`, type: "qcm", options: [r`$10$`, r`$6$`, r`$7$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Coefficient (CD)_{21} pour des matrices 2 x 3 et 3 x 2`, prompt: r`On pose $C=\begin{pmatrix}2&-1&0\\1&3&2\end{pmatrix}$ et $D=\begin{pmatrix}1&2\\0&-1\\3&1\end{pmatrix}$. Quelle est la valeur du coefficient $(CD)_{21}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Coefficient (AB)_{21} en fonction de a`, prompt: r`On pose $A=\begin{pmatrix}1&1\\ a&0\end{pmatrix}$ et $B=\begin{pmatrix}2&0\\1&1\end{pmatrix}$. Exprimer le coefficient $(AB)_{21}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "2*a", variable: "a" }, difficulty: 4 },
    { title: r`Pièges du produit matriciel`, prompt: r`À propos des règles de calcul matriciel, quelles affirmations sont vraies ?`, type: "multi", options: [r`$AB$ et $BA$ n'ont pas toujours la même taille.`, r`$(A+B)^2=A^2+2AB+B^2$ pour toutes matrices carrées $A$ et $B$ de même taille.`, r`$AI_p=I_nA=A$ pour toute matrice $A$ de taille $n\times p$.`, r`La multiplication par un scalaire est distributive et commute avec le produit.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Coefficient (DC)_{23} pour des matrices 3 x 2 et 2 x 3`, prompt: r`On pose $D=\begin{pmatrix}1&2\\0&-1\\3&1\end{pmatrix}$ et $C=\begin{pmatrix}2&-1&0\\1&3&2\end{pmatrix}$. Quelle est la valeur du coefficient $(DC)_{23}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Coefficient (AB + BA)_{11}`, prompt: r`On pose $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\2&-1\end{pmatrix}$. Quelle est la valeur du coefficient $(AB+BA)_{11}$ ?`, type: "qcm", options: [r`$3$`, r`$8$`, r`$7$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Calculer AB - BA`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. Quelle est la matrice $AB-BA$ ?`, type: "qcm", options: [r`$\begin{pmatrix}0&0\\0&0\end{pmatrix}$`, r`$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$`, r`$\begin{pmatrix}-1&0\\0&1\end{pmatrix}$`, r`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Coefficient (BA)_{21} en fonction de a`, prompt: r`On pose $A=\begin{pmatrix}a&0\\1&2\end{pmatrix}$ et $B=\begin{pmatrix}1&1\\3&1\end{pmatrix}$. Exprimer le coefficient $(BA)_{21}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3*a+1", variable: "a" }, difficulty: 6 },
  ],
  "exp-matrices-methodes-s1": [
    { title: r`Puissance n-ième d'une matrice de Jordan $2\times2$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Pour tout entier $n\ge0$, quelle est la matrice $A^n$ ?`, type: "qcm", options: [r`$\begin{pmatrix}1&n\\0&1\end{pmatrix}$`, r`$\begin{pmatrix}1&0\\ n&1\end{pmatrix}$`, r`$\begin{pmatrix}n&1\\0&n\end{pmatrix}$`, r`$\begin{pmatrix}1&n\\0&n\end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient $(B^4)_{22}$ d'une matrice diagonale`, prompt: r`On pose $B=\begin{pmatrix}2&0\\0&3\end{pmatrix}$. Quelle est la valeur du coefficient $(B^4)_{22}$ ?`, type: "numeric", answer: { type: "numeric", value: 81 }, difficulty: 1 },
    { title: r`Coefficient $(C^5)_{12}$ par la formule du binôme`, prompt: r`On pose $C=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Quelle est la valeur du coefficient $(C^5)_{12}$ ?`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 1 },
    { title: r`Coefficient $(D^n)_{22}$ d'une matrice diagonale`, prompt: r`On pose $D=\begin{pmatrix}1&0\\0&2\end{pmatrix}$. Exprimer le coefficient $(D^n)_{22}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2^n", variable: "n" }, difficulty: 1 },
    { title: r`Coefficient $(A^n)_{13}$ par le binôme de Newton`, prompt: r`On pose $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$. Pour $n\ge1$, quelle expression donne le coefficient $(A^n)_{13}$ ?`, type: "qcm", options: [r`$n^2$`, r`$\dfrac{n(n+1)}{2}$`, r`$\dfrac{n(n-1)}{2}$`, r`$n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient $(A^6)_{12}$ avec $A=I_2+N$`, prompt: r`On pose $A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. Quelle est la valeur du coefficient $(A^6)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Méthodes de calcul des puissances`, prompt: r`À propos des puissances d'une matrice, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $A=\alpha I+N$, alors $A^n=\sum_{k=0}^{n}\binom{n}{k}\alpha^{n-k}N^k$ pour tout $n\in\mathbb{N}$.`, r`Si $N$ est nilpotente ($N^r=0$ pour un certain entier $r$), alors dans la formule du binôme, seuls les termes avec $k<r$ sont non nuls.`, r`Si $A=PDP^{-1}$ avec $D$ diagonale, alors $A^n=P^nD^nP^{-n}$.`, r`$A^0$ n'est pas défini pour une matrice carrée $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Coefficient $(A^n)_{12}$ par diagonalisation`, prompt: r`On pose $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $D=\begin{pmatrix}2&0\\0&5\end{pmatrix}$ et $A=PDP^{-1}$. Exprimer le coefficient $(A^n)_{12}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "5^n-2^n", variable: "n" }, difficulty: 2 },
    { title: r`Puissance n-ième d'une matrice $I_2+N$`, prompt: r`On pose $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Pour tout entier $n\ge0$, quelle est la matrice $A^n$ ?`, type: "qcm", options: [r`$\begin{pmatrix}1&2^n\\0&1\end{pmatrix}$`, r`$\begin{pmatrix}1&2n\\0&1\end{pmatrix}$`, r`$\begin{pmatrix}1&2n\\0&2n\end{pmatrix}$`, r`$\begin{pmatrix}n&2n\\0&1\end{pmatrix}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Coefficient $(A^4)_{13}$ d'une matrice $3\times3$`, prompt: r`On pose $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$. Quelle est la valeur du coefficient $(A^4)_{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Coefficient $(A^2)_{12}$ par calcul direct`, prompt: r`On pose $A=\begin{pmatrix}-1&2\\-4&5\end{pmatrix}$. Quelle est la valeur du coefficient $(A^2)_{12}$ ?`, type: "short", answer: { type: "short", accepted: ["8"] }, difficulty: 3 },
    { title: r`Coefficient $(A^n)_{12}$ pour une matrice diagonalisable`, prompt: r`On pose $A=\begin{pmatrix}-1&2\\-4&5\end{pmatrix}$. On vérifie que $A=PDP^{-1}$ avec $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ et $D=\begin{pmatrix}1&0\\0&3\end{pmatrix}$. Exprimer le coefficient $(A^n)_{12}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3^n-1", variable: "n" }, difficulty: 3 },
    { title: r`Somme $M^n+M^{-n}$`, prompt: r`On pose $M=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Pour $n\in\mathbb{N}$, quelle est la matrice $M^n+M^{-n}$ ?`, type: "qcm", options: [r`$2I_2$`, r`$I_2$`, r`$\begin{pmatrix}2&2n\\0&2\end{pmatrix}$`, r`$\begin{pmatrix}2&-2n\\0&2\end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Coefficient $(A^3)_{12}$ avec $A=3I_2+N$`, prompt: r`On pose $A=\begin{pmatrix}3&1\\0&3\end{pmatrix}$. Quelle est la valeur du coefficient $(A^3)_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 4 },
    { title: r`Propriétés des puissances de matrices`, prompt: r`À propos des puissances de matrices, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $A=PDP^{-1}$ avec $D$ diagonale, alors $A^n=PD^nP^{-1}$ pour tout $n\in\mathbb{N}$.`, r`Pour $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, on a $A^n=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}$ pour tout $n\ge1$.`, r`$(AB)^n=A^nB^n$ pour toutes matrices carrées $A$ et $B$ de même taille et tout $n\in\mathbb{N}$.`, r`Si $A^2=I_2$, alors $A^{2k}=I_2$ pour tout $k\in\mathbb{N}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Coefficient $(A^n)_{12}$ pour $A=2I_2+N$`, prompt: r`On pose $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Exprimer le coefficient $(A^n)_{12}$ en fonction de $n$ (pour $n\ge1$).`, type: "expression", answer: { type: "expression", expected: "n*2^(n-1)", variable: "n" }, difficulty: 4 },
    { title: r`Coefficient $(A^n)_{13}$ avec $A=2I_3+N$`, prompt: r`On pose $A=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$. Pour $n\ge1$, quelle expression donne le coefficient $(A^n)_{13}$ ?`, type: "qcm", options: [r`$n(n-1)2^{n-2}$`, r`$\dfrac{n(n-1)}{2}2^{n}$`, r`$\dfrac{n(n-1)}{2}2^{n-2}$`, r`$\dfrac{n(n-1)}{2}2^{n-3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse sur les puissances`, prompt: r`À propos du calcul des puissances d'une matrice, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $N$ est nilpotente ($N^r=0$), alors pour $A=I+N$ on a $A^n=\sum_{k=0}^{r-1}\binom{n}{k}N^k$.`, r`Si $A=PDP^{-1}$ avec $D$ diagonale, alors $D^n$ s'obtient en élevant chaque coefficient diagonal de $D$ à la puissance $n$.`, r`Pour $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ et $n\ge1$, on a $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$, ce qui se démontre par récurrence.`, r`Pour toute matrice carrée $A$ et tout entier $n\ge1$, la matrice $A^n$ est inversible.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Somme des puissances $I_2+A+\cdots+A^{n-1}$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Pour $n\ge1$, quelle est la matrice $S_n=I_2+A+A^2+\cdots+A^{n-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix}n&\frac{n(n+1)}{2}\\0&n\end{pmatrix}$`, r`$\begin{pmatrix}n&n^2\\0&n\end{pmatrix}$`, r`$\begin{pmatrix}n&\frac{n(n-1)}{2}\\0&1\end{pmatrix}$`, r`$\begin{pmatrix}n&\frac{n(n-1)}{2}\\0&n\end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Coefficient $(A^{10})_{11}$ par diagonalisation`, prompt: r`On pose $A=\begin{pmatrix}3&-1\\2&0\end{pmatrix}$. On vérifie que $A=PDP^{-1}$ avec $P=\begin{pmatrix}1&1\\2&1\end{pmatrix}$ et $D=\begin{pmatrix}1&0\\0&2\end{pmatrix}$. Quelle est la valeur du coefficient $(A^{10})_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 2047 }, difficulty: 6 },
  ],
  "exp-matrices-methodes-s2": [
    { title: r`Inverse d'une matrice $2\times2$ de déterminant $1$`, prompt: r`On pose $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$. Quelle est la matrice $A^{-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$`, r`$\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$`, r`$\begin{pmatrix}3&-5\\-1&2\end{pmatrix}$`, r`$\begin{pmatrix}-3&1\\5&-2\end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice $2\times2$`, prompt: r`On pose $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. Quelle est la valeur de $\det(A)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Coefficient $(A^{-1})_{22}$ d'une matrice diagonale`, prompt: r`On pose $A=\begin{pmatrix}2&0\\0&5\end{pmatrix}$. Quelle est la valeur du coefficient $(A^{-1})_{22}$ ?`, type: "short", answer: { type: "short", accepted: ["0.2"] }, difficulty: 1 },
    { title: r`Inverse d'une matrice triangulaire à paramètre`, prompt: r`On pose $A=\begin{pmatrix}a&1\\0&1\end{pmatrix}$ avec $a\ne0$. Exprimer le coefficient $(A^{-1})_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "1/a", variable: "a" }, difficulty: 1 },
    { title: r`Résoudre un système par la matrice inverse`, prompt: r`Quel couple $(x\ ;\ y)$ est solution du système $2x+y=5$ et $x+3y=5$ ?`, type: "qcm", options: [r`$(1\ ;\ 2)$`, r`$(2\ ;\ 2)$`, r`$(2\ ;\ 1)$`, r`$(3\ ;\ 1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient $(A^{-1})_{12}$ par la formule`, prompt: r`On pose $A=\begin{pmatrix}2&3\\1&2\end{pmatrix}$. Quelle est la valeur du coefficient $(A^{-1})_{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Propriétés du déterminant et de l'inverse`, prompt: r`À propos des matrices $2\times2$ et de leur inverse, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\det(A)\ne0$, alors $A$ est inversible et $A^{-1}=\dfrac{1}{\det(A)}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ pour $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$.`, r`$(AB)^{-1}=A^{-1}B^{-1}$ lorsque $A$ et $B$ sont inversibles.`, r`Si $A$ est inversible, alors $\det(A^{-1})=\dfrac{1}{\det(A)}$.`, r`$\det(A+B)=\det(A)+\det(B)$ pour toutes matrices $2\times2$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Coefficient $(A^{-1})_{12}$ d'une matrice triangulaire`, prompt: r`On pose $A=\begin{pmatrix}a&2\\0&3\end{pmatrix}$ avec $a\ne0$. Exprimer le coefficient $(A^{-1})_{12}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "-2/(3*a)", variable: "a" }, difficulty: 2 },
    { title: r`Système singulier : existence des solutions`, prompt: r`Que peut-on dire du système $x+2y=3$ et $2x+4y=7$ ?`, type: "qcm", options: [r`une unique solution`, r`aucune solution`, r`une infinité de solutions`, r`exactement deux solutions`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Coefficient $(A^{-1})_{21}$ par la formule`, prompt: r`On pose $A=\begin{pmatrix}3&1\\2&1\end{pmatrix}$. Quelle est la valeur du coefficient $(A^{-1})_{21}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Coefficient $(A^{-1})_{11}$ d'une matrice inversible`, prompt: r`On pose $A=\begin{pmatrix}4&1\\2&1\end{pmatrix}$. Quelle est la valeur du coefficient $(A^{-1})_{11}$ ?`, type: "short", answer: { type: "short", accepted: ["0.5"] }, difficulty: 3 },
    { title: r`Inverse d'une matrice $2\times2$ à paramètre`, prompt: r`On pose $A=\begin{pmatrix}a&1\\2&3\end{pmatrix}$ avec $a\ne\frac{2}{3}$. Exprimer le coefficient $(A^{-1})_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "3/(3*a-2)", variable: "a" }, difficulty: 3 },
    { title: r`Inverse d'un produit de matrices`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. Quelle est la matrice $(AB)^{-1}$ ?`, type: "qcm", options: [r`$\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$`, r`$\begin{pmatrix}2&1\\1&1\end{pmatrix}$`, r`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, r`$\begin{pmatrix}1&1\\1&2\end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Coefficient $(A^{-1})_{22}$ avec un déterminant négatif`, prompt: r`On pose $A=\begin{pmatrix}5&2\\3&1\end{pmatrix}$. Quelle est la valeur du coefficient $(A^{-1})_{22}$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Systèmes et matrices inversibles`, prompt: r`À propos du système $AX=B$ et de la matrice $A$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$, si $ad-bc=0$, le système $AX=B$ peut n'avoir aucune solution ou en avoir une infinité.`, r`Si $A$ est inversible, le système $AX=B$ admet l'unique solution $X=A^{-1}B$.`, r`Si $A$ et $B$ sont inversibles, alors $(AB)^{-1}=B^{-1}A^{-1}$.`, r`On a toujours $A^{-1}=\dfrac{1}{\det(A)}A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Inverse d'une matrice symétrique à paramètre`, prompt: r`On pose $A=\begin{pmatrix}a&1\\1&a\end{pmatrix}$ avec $a\ne1$ et $a\ne-1$. Exprimer le coefficient $(A^{-1})_{11}$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a/(a^2-1)", variable: "a" }, difficulty: 4 },
    { title: r`Système paramétrique : unique solution`, prompt: r`Soit $m\in\mathbb{R}$. Le système $mx+y=1$ et $x+my=2$ admet une unique solution si et seulement si :`, type: "qcm", options: [r`$m\ne1$`, r`$m\ne-1$`, r`$m\ne1$ et $m\ne-1$`, r`$m\ne0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse sur l'inversion et les systèmes`, prompt: r`À propos de l'inversion et des systèmes linéaires, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\det(A)=0$ et $B$ est une colonne non nulle, le système $AX=B$ n'a jamais de solution.`, r`Si $\det(A)=0$, le système $AX=B$ a soit aucune solution, soit une infinité de solutions.`, r`$A=\begin{pmatrix}2&4\\1&2\end{pmatrix}$ n'est pas inversible car son déterminant est nul.`, r`Si $A$ et $B$ sont inversibles, alors $AB$ est inversible et $\det(AB)=\det(A)\det(B)$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Système paramétrique : infinité de solutions`, prompt: r`Soit $m\in\mathbb{R}$. Le système $x+my=1$ et $mx+y=1$ admet une infinité de solutions si et seulement si :`, type: "qcm", options: [r`$m=-1$`, r`$m=0$`, r`$m=1$ ou $m=-1$, car le déterminant s'annule`, r`$m=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Problème de production et système linéaire`, prompt: r`Une entreprise fabrique deux produits A et B. Chaque produit A utilise $3$ heures sur la machine M1 et $1$ heure sur M2 ; chaque produit B utilise $1$ heure sur M1 et $2$ heures sur M2. La machine M1 est disponible $100$ heures et M2 $80$ heures, et toutes les heures sont utilisées. Combien de produits A l'entreprise fabrique-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 6 },
  ],
  "exp-matrices-methodes-s3": [
    { title: r`Premier terme d'une suite matricielle`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. Quelle est la matrice $U_1$ ?`, type: "qcm", options: [r`$\begin{pmatrix}1\\2\end{pmatrix}$`, r`$\begin{pmatrix}2\\1\end{pmatrix}$`, r`$\begin{pmatrix}1\\1\end{pmatrix}$`, r`$\begin{pmatrix}0\\2\end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Première coordonnée de $U_2$`, prompt: r`On pose $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. Quelle est la valeur de la première coordonnée de $U_2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Terme $a_3$ par itération`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_3$ ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Terme $a_n$ pour $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Exprimer $a_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n", variable: "n" }, difficulty: 1 },
    { title: r`Suite définie par une matrice diagonale`, prompt: r`On pose $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_n$ ?`, type: "qcm", options: [r`$2n$`, r`$2^n$`, r`$n^2$`, r`$3^n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Terme $a_4$ pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_4$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Formules de récurrence des suites $U_n$ et $V_n$`, prompt: r`À propos des suites de matrices colonnes $U_{n+1}=AU_n$ et de matrices lignes $V_{n+1}=V_nA$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $U_n=A^nU_0$.`, r`Si $V_{n+1}=V_nA$, alors $V_n=V_0A^n$ pour tout $n\in\mathbb{N}$.`, r`Si $U_{n+1}=AU_n$, alors $U_{n+1}=U_nA$ pour tout $n$.`, r`La relation $U_{n+1}=AU_n$ équivaut à un système couplé donnant $a_{n+1}$ et $b_{n+1}$ en fonction de $a_n$ et $b_n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Terme $a_n$ pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Exprimer $a_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2^n-1", variable: "n" }, difficulty: 2 },
    { title: r`Suite associée à $A=I_2+N$`, prompt: r`On pose $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_n$ ?`, type: "qcm", options: [r`$2^n$`, r`$n$`, r`$2n$`, r`$2n+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Terme $a_4$ pour $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_4$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 3 },
    { title: r`Terme $a_2$ pour une matrice diagonale`, prompt: r`On pose $A=\begin{pmatrix}3&0\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}2\\5\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_2$ ?`, type: "short", answer: { type: "short", accepted: ["18"] }, difficulty: 3 },
    { title: r`Terme $a_n$ pour $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Exprimer $a_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n+1", variable: "n" }, difficulty: 3 },
    { title: r`Suite associée à $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est l'expression de $a_n$ ?`, type: "qcm", options: [r`$2^n+n2^n$`, r`$2^n+n2^{n-2}$`, r`$n2^{n-1}$`, r`$2^n+n2^{n-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Terme $a_4$ pour $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}1\\2\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de $a_4$ ?`, type: "numeric", answer: { type: "numeric", value: 46 }, difficulty: 4 },
    { title: r`Somme des puissances et suite $U_n$`, prompt: r`À propos de l'identité télescopique et des suites de matrices, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour toute matrice carrée $A$ et tout $n\ge1$, $(I-A)(I+A+\cdots+A^{n-1})=I-A^n$.`, r`Si $I-A$ est inversible, alors $I+A+\cdots+A^{n-1}=(I-A)^{-1}(I-A^n)$.`, r`Si $U_{n+1}=AU_n$, alors $U_n=A^nU_0$ pour tout $n\in\mathbb{N}$.`, r`Si $V_{n+1}=V_nA$ pour une matrice ligne $V_n$, alors $V_n=A^nV_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Terme $a_n$ pour $U_0=\begin{pmatrix}0\\2\end{pmatrix}$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\2\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Exprimer $a_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2^(n+1)-2", variable: "n" }, difficulty: 4 },
    { title: r`Somme des premiers termes de $(a_n)$`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Pour $n\ge1$, quelle est la valeur de $S_n=a_0+a_1+\cdots+a_{n-1}$ ?`, type: "qcm", options: [r`$2^n-1$`, r`$2^n-n$`, r`$2^{n+1}-1-n$`, r`$2^n-1-n$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Synthèse sur les suites de matrices`, prompt: r`À propos des suites définies par $U_{n+1}=AU_n$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ et $U_0=\begin{pmatrix}0\\1\end{pmatrix}$, on a $a_n=2^n-1$ et $b_n=2^n$.`, r`Pour $U_{n+1}=AU_n$, on a $U_n=U_0A^n$ pour tout $n\in\mathbb{N}$.`, r`Si $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ et $U_0=\begin{pmatrix}1\\1\end{pmatrix}$, alors la première coordonnée de $U_n$ vaut $2^n$ et la seconde vaut $3^n$.`, r`Si $V_{n+1}=V_nA$, alors $V_n=V_0A^n$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Suite initialisée dans une direction propre`, prompt: r`On pose $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. Quelle est la matrice $U_n$ ?`, type: "qcm", options: [r`$\begin{pmatrix}2^n\\2^n\end{pmatrix}$`, r`$\begin{pmatrix}2^n-1\\2^n\end{pmatrix}$`, r`$\begin{pmatrix}2^n+1\\2^n\end{pmatrix}$`, r`$\begin{pmatrix}2^{n-1}\\2^n\end{pmatrix}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Somme des termes $a_0$ à $a_5$`, prompt: r`On pose $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $U_{n+1}=AU_n$. On note $a_n$ la première coordonnée de $U_n$. Quelle est la valeur de la somme $a_0+a_1+\cdots+a_5$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 6 },
  ],
  "exp-matrices-p10-s0": [
    { title: r`Lire un coefficient de la transposée`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$. Donner le coefficient situé en ligne 2, colonne 3 de la matrice $A^{\mathsf{T}}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Transposée d'un produit`, prompt: r`Lorsque le produit $AB$ est défini, à quoi est égale la matrice $(AB)^{\mathsf{T}}$ ?`, type: "qcm", options: [r`$A^{\mathsf{T}} B^{\mathsf{T}}$`, r`$B^{\mathsf{T}} A^{\mathsf{T}}$`, r`$(BA)^{\mathsf{T}}$`, r`$B A^{\mathsf{T}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Transposée d'une somme`, prompt: r`Soit $A$ et $B$ deux matrices de même taille. L'égalité $(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calculer $A + A^{\mathsf{T}}$`, prompt: r`Soit $A = \begin{pmatrix} 2 & -1 \\ 3 & 0 \end{pmatrix}$. Quelle matrice est égale à $A + A^{\mathsf{T}}$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 4 & -4 \\ 4 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 2 \\ -2 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 2 \\ 2 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 2 \\ 2 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Paramètre pour une matrice symétrique`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 & x+1 \\ 2 & 3 & 5 \\ 4 & 5 & 1 \end{pmatrix}$. Sachant que $A$ est symétrique, donner la valeur de $x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Coefficient de la transposée d'un produit`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & -1 \\ 2 & 0 \end{pmatrix}$. Donner le coefficient situé en ligne 1, colonne 2 de la matrice $(AB)^{\mathsf{T}}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Taille de la transposée d'un produit`, prompt: r`Soit $A \in \mathcal{M}_{2,3}(\mathbb{R})$ et $B \in \mathcal{M}_{3,4}(\mathbb{R})$. Quelle est la taille de la matrice $(AB)^{\mathsf{T}}$ ?`, type: "qcm", options: [r`$2 \times 4$`, r`$3 \times 4$`, r`$4 \times 2$`, r`$4 \times 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reconnaître des matrices symétriques`, prompt: r`Cocher toutes les matrices qui sont symétriques.`, type: "multi", options: [r`$\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 & 0 \\ -1 & 3 & 4 \\ 0 & 5 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 2 \\ 1 & 0 & 3 \\ 2 & 3 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & -2 & 7 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Produit $A^{\mathsf{T}} B$ avec un coefficient ciblé`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$. Donner le coefficient situé en ligne 2, colonne 1 de la matrice $A^{\mathsf{T}} B$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Symétrie de $A^{\mathsf{T}} A$`, prompt: r`Soit $A \in \mathcal{M}_{3,2}(\mathbb{R})$. La matrice $A^{\mathsf{T}} A$ est-elle toujours symétrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Puissances d'une matrice et de sa transposée`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B = A^{\mathsf{T}}$. Donner le coefficient situé en ligne 2, colonne 1 de la matrice $A^3 - B^3$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Transposée d'un produit de trois matrices`, prompt: r`Pour toutes matrices $A$, $B$, $C$ pour lesquelles le produit $ABC$ est défini, à quoi est égale la matrice $(ABC)^{\mathsf{T}}$ ?`, type: "qcm", options: [r`$C^{\mathsf{T}} B^{\mathsf{T}} A^{\mathsf{T}}$`, r`$A^{\mathsf{T}} B^{\mathsf{T}} C^{\mathsf{T}}$`, r`$C^{\mathsf{T}} A^{\mathsf{T}} B^{\mathsf{T}}$`, r`$B^{\mathsf{T}} A^{\mathsf{T}} C^{\mathsf{T}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vrai ou faux sur la transposition`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$(A^{\mathsf{T}})^{\mathsf{T}} = A$ pour toute matrice $A$.`, r`Si $AB = 0$, alors $BA = 0$.`, r`Si $A^{\mathsf{T}} = A$ et $B^{\mathsf{T}} = B$, alors $(AB)^{\mathsf{T}} = BA$.`, r`$(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$ pour toutes matrices $A$ et $B$ de même taille.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Somme de puissances transposées`, prompt: r`Soit $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Donner le coefficient situé en ligne 2, colonne 1 de la matrice $(A^{\mathsf{T}})^4 + (A^4)^{\mathsf{T}}$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Coefficient de $(A^{\mathsf{T}})^n$ en fonction de $n$`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ et $n \ge 1$. Exprimer le coefficient situé en ligne 2, colonne 1 de la matrice $(A^{\mathsf{T}})^n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2^n-1", variable: "n" }, difficulty: 4 },
    { title: r`Partie symétrique d'une matrice carrée`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 5 & 4 \end{pmatrix}$. On écrit $A = S + T$ avec $S$ symétrique et $T$ antisymétrique, c'est-à-dire $S = \frac{1}{2}(A + A^{\mathsf{T}})$ et $T = \frac{1}{2}(A - A^{\mathsf{T}})$. Donner le coefficient situé en ligne 1, colonne 2 de $S$.`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 4 },
    { title: r`Quatre affirmations fines sur la transposée`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Pour toute matrice carrée $A$ et tout entier $n \ge 1$, $(A^{\mathsf{T}})^n = (A^n)^{\mathsf{T}}$.`, r`Si $A^{\mathsf{T}} A = 0$, alors $A = 0$.`, r`Si $(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$, alors $AB = BA$.`, r`Si $A$ est symétrique et inversible, alors $A^{-1}$ est symétrique.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Symétrie du produit de deux matrices symétriques`, prompt: r`Soit $A$ et $B$ deux matrices carrées symétriques de même taille. La matrice $AB$ est symétrique si et seulement si :`, type: "qcm", options: [r`$A = B$`, r`$AB = BA$`, r`$A$ et $B$ sont inversibles`, r`$A + B$ est symétrique`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Marche aléatoire et écart entre deux puissances`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = A^{\mathsf{T}}$. On pose $M_5 = (AB)^5 - A^5 B^5$. Calculer la somme des quatre coefficients de $M_5$.`, type: "numeric", answer: { type: "numeric", value: 196 }, difficulty: 6 },
    { title: r`Puissance de $A^{\mathsf{T}} A$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Donner le coefficient situé en ligne 1, colonne 2 de la matrice $(A^{\mathsf{T}} A)^3$.`, type: "numeric", answer: { type: "numeric", value: 70 }, difficulty: 6 },
  ],
  "exp-matrices-p10-s1": [
    { title: r`Déterminant par la première ligne`, prompt: r`Soit $B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & 0 & 2 \end{pmatrix}$. Calculer $\det B$ en développant suivant la première ligne.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Formule du déterminant $3 \times 3$`, prompt: r`Soit $A = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}$. À quoi est égal $\det A$ par développement suivant la première ligne ?`, type: "qcm", options: [r`$a(ei - fh) - b(di - fg) - c(dh - eg)$`, r`$-a(ei - fh) + b(di - fg) - c(dh - eg)$`, r`$a(ei - fh) + b(di - fg) + c(dh - eg)$`, r`$a(ei - fh) - b(di - fg) + c(dh - eg)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice triangulaire`, prompt: r`Soit $T = \begin{pmatrix} 3 & 5 & 7 \\ 0 & 2 & 4 \\ 0 & 0 & -1 \end{pmatrix}$. Que vaut $\det T$ ?`, type: "qcm", options: [r`$-6$`, r`$6$`, r`$0$`, r`$-30$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminant nul et inversibilité`, prompt: r`Soit $A$ une matrice carrée de taille $3 \times 3$ telle que $\det A = 0$. La matrice $A$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice anti-triangulaire`, prompt: r`Soit $M = \begin{pmatrix} 0 & 0 & 2 \\ 0 & 3 & 0 \\ 5 & 0 & 0 \end{pmatrix}$. Calculer $\det M$.`, type: "numeric", answer: { type: "numeric", value: -30 }, difficulty: 2 },
    { title: r`Déterminant d'un produit de deux matrices`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & -1 \end{pmatrix}$. Calculer $\det(AB)$.`, type: "numeric", answer: { type: "numeric", value: -24 }, difficulty: 2 },
    { title: r`Déterminant du carré d'une matrice`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ telle que $\det A = 5$. Que vaut $\det(A^2)$ ?`, type: "qcm", options: [r`$10$`, r`$25$`, r`$125$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Matrices de déterminant égal à $1$`, prompt: r`Cocher toutes les matrices dont le déterminant vaut $1$.`, type: "multi", options: [r`$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1/2 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Déterminant de l'inverse`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible telle que $\det A = -4$. Donner la valeur de $\det(A^{-1})$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Déterminant avec des coefficients négatifs`, prompt: r`Soit $A = \begin{pmatrix} 1 & -2 & 1 \\ 2 & 1 & -1 \\ 3 & 1 & 2 \end{pmatrix}$. Calculer $\det A$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Paramètre rendant une matrice singulière`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & x & 0 \\ 0 & 0 & 3 \end{pmatrix}$ où $x \in \mathbb{R}$. Pour quelle valeur de $x$ la matrice $A$ n'est-elle pas inversible ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Vrai ou faux sur le déterminant`, prompt: r`Soit $A$ et $B$ deux matrices de $\mathcal{M}_3(\mathbb{R})$. Quelle affirmation est toujours vraie ?`, type: "qcm", options: [r`$\det(A+B) = \det A + \det B$`, r`Si $\det A = 0$, alors $A = 0$.`, r`Si $\det(AB) = 0$, alors $\det A = 0$ ou $\det B = 0$.`, r`Si $\det A = 1$, alors $A = I_3$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés multiplicatives avec valeurs imposées`, prompt: r`Soit $A$ et $B$ deux matrices inversibles de $\mathcal{M}_3(\mathbb{R})$ telles que $\det A = 2$ et $\det B = -3$. Cocher les affirmations vraies.`, type: "multi", options: [r`$\det(AB) = -6$`, r`$\det(A^{-1}) = \frac{1}{2}$`, r`$\det(A^2 B) = -12$`, r`$\det(A + B) = -1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Inverse d'une matrice donnée par son déterminant`, prompt: r`Soit $A = \begin{pmatrix} 3 & 1 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 4 \end{pmatrix}$ et $B = A^{-1}$. Donner la valeur de $\det B$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Déterminant paramétrique d'une matrice triangulaire par blocs`, prompt: r`Soit $x \in \mathbb{R}$ et $A = \begin{pmatrix} x & 1 & 0 \\ 1 & x & 0 \\ 0 & 0 & 1 \end{pmatrix}$. Exprimer $\det A$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2-1", variable: "x" }, difficulty: 4 },
    { title: r`Valeurs propres cachées d'une matrice paramétrique`, prompt: r`Soit $x \in \mathbb{R}$ et $M = \begin{pmatrix} x & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{pmatrix}$. Pour quelles valeurs de $x$ la matrice $M$ n'est-elle pas inversible ? Donner la somme des valeurs distinctes de $x$ obtenues.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Déterminant d'une matrice à coefficients choisis`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$. Que vaut $\det A$ ?`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$-79$`, r`$31$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Quatre affirmations fines sur le déterminant`, prompt: r`Soit $A$ et $B$ deux matrices de $\mathcal{M}_3(\mathbb{R})$. Cocher les affirmations vraies.`, type: "multi", options: [r`Si $A$ est inversible, alors $\det(A^{-1}) = \frac{1}{\det A}$.`, r`Si $A^2 = A$ et $A \neq I_3$, alors $\det A = 0$.`, r`Si $A$ et $B$ sont inversibles, alors $A + B$ est inversible.`, r`Si $AB = 0$ et $A \neq 0$, alors $\det B = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Déterminant du carré d'une matrice numérique`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$. Calculer $\det(A^2)$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
    { title: r`Puissance dixième d'un déterminant`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$ et $d_n = \det(A^n)$ pour $n \ge 1$. Calculer $d_{10}$.`, type: "numeric", answer: { type: "numeric", value: 1024 }, difficulty: 6 },
  ],
  "exp-matrices-p10-s2": [
    { title: r`Calcul d'un cofacteur`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 & 0 \\ 3 & 1 & 1 \\ 1 & 0 & 2 \end{pmatrix}$. Donner le cofacteur $c_{12}$ de $A$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Formule du cofacteur`, prompt: r`Soit $A = (a_{ij}) \in \mathcal{M}_3(\mathbb{R})$ et $\Delta_{ij}$ le déterminant $2 \times 2$ obtenu en supprimant la ligne $i$ et la colonne $j$. À quoi est égal le cofacteur $c_{ij}$ ?`, type: "qcm", options: [r`$\Delta_{ij}$`, r`$(-1)^{ij}\Delta_{ij}$`, r`$(-1)^{i+j}\Delta_{ij}$`, r`$(-1)^{i+j+1}\Delta_{ij}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cofacteur ou déterminant mineur`, prompt: r`Pour une matrice carrée de taille $3 \times 3$, le cofacteur $c_{ij}$ est-il toujours égal au déterminant $\Delta_{ij}$ obtenu en supprimant la ligne $i$ et la colonne $j$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Inverse d'une matrice diagonale`, prompt: r`Soit $D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 4 \end{pmatrix}$. Quel est le coefficient situé en ligne 3, colonne 3 de $D^{-1}$ ?`, type: "qcm", options: [r`$\frac{1}{4}$`, r`$4$`, r`$-\frac{1}{4}$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cofacteur de la première ligne`, prompt: r`Soit $A = \begin{pmatrix} 1 & 0 & 2 \\ 3 & 1 & 0 \\ 0 & 2 & 1 \end{pmatrix}$. Donner le cofacteur $c_{13}$ de $A$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Un coefficient de l'inverse par la comatrice`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 3 \end{pmatrix}$. En utilisant la formule par la comatrice, donner le coefficient situé en ligne 1, colonne 2 de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Formule de l'inverse par la comatrice`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible et $C$ sa comatrice. À quoi est égale $A^{-1}$ ?`, type: "qcm", options: [r`$\frac{1}{\det A} C$`, r`$\det A \cdot C$`, r`$\det A \cdot C^{\mathsf{T}}$`, r`$\frac{1}{\det A} C^{\mathsf{T}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Comatrice et identité`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible et $C$ sa comatrice. Cocher les affirmations vraies.`, type: "multi", options: [r`Les coefficients de $C$ sont les déterminants $2 \times 2$ obtenus en supprimant une ligne et une colonne, affectés du signe $(-1)^{i+j}$.`, r`$A^{-1} = \frac{1}{\det A} C$.`, r`$A C^{\mathsf{T}} = (\det A) I_3$.`, r`$C^{\mathsf{T}} = (\det A) A^{-1}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Inverse d'une matrice triangulaire par la comatrice`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$. Donner le coefficient situé en ligne 1, colonne 2 de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Déterminant de la transposée de la comatrice`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible telle que $\det A = 5$, et $C$ sa comatrice. Le déterminant de $C^{\mathsf{T}}$ est-il égal à $5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Inverse d'une matrice triangulaire supérieure`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}$. Donner le coefficient situé en ligne 2, colonne 3 de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Lire un coefficient de l'inverse dans la comatrice`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible de déterminant $2$, et $C$ sa comatrice. On sait que le coefficient situé en ligne 2, colonne 1 de $C$ vaut $6$. Que vaut le coefficient situé en ligne 1, colonne 2 de $A^{-1}$ ?`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$12$`, r`$\frac{1}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés de la comatrice`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible et $C$ sa comatrice. Cocher les affirmations vraies.`, type: "multi", options: [r`$C^{\mathsf{T}} A = (\det A) I_3$.`, r`Si $A$ est symétrique, alors sa comatrice $C$ est symétrique.`, r`$\det C = \det A$ pour toute matrice $A$ inversible.`, r`La comatrice de $A^{-1}$ est $\frac{1}{\det A} A^{\mathsf{T}}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Inverse d'une matrice symétrique à déterminant $1$`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix}$. Donner le coefficient situé en ligne 2, colonne 3 de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Retrouver le déterminant de $A$ à partir de son inverse`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible telle que $A^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & 0 \\ -1 & 0 & 2 \end{pmatrix}$. Donner la valeur de $\det A$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Inverse d'une matrice triangulaire de Pascal`, prompt: r`Soit $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 6 \end{pmatrix}$. Montrer que $\det A = 1$, puis donner le coefficient situé en ligne 2, colonne 2 de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Comatrice d'une matrice triangulaire`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible et $C$ sa comatrice. Cocher les affirmations vraies.`, type: "multi", options: [r`$C^{\mathsf{T}} = (\det A) A^{-1}$.`, r`Si $\det A = 1$, alors $A^{-1} = C^{\mathsf{T}}$.`, r`$\det C = \det A$.`, r`Si $A$ est triangulaire supérieure, alors sa comatrice $C$ est triangulaire inférieure.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Égalité matricielle avec la comatrice`, prompt: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ une matrice inversible et $C$ sa comatrice. Quelle égalité est toujours vraie ?`, type: "qcm", options: [r`$A C = (\det A) I_3$`, r`$C A^{\mathsf{T}} = (\det A) I_3$`, r`$A C^{\mathsf{T}} = I_3$`, r`$C^{\mathsf{T}} A = I_3$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Somme d'une ligne de l'inverse d'une matrice symétrique`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. Calculer $A^{-1}$ par la méthode de la comatrice, puis donner la somme des coefficients de la première ligne de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Inverse d'une matrice non symétrique`, prompt: r`Soit $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 2 & 1 & 1 \end{pmatrix}$. Calculer $\det A$, puis donner le coefficient situé en ligne 3, colonne 1 de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 6 },
  ],
  "exp-matrices-p10-s3": [
    { title: r`Puissance d'une matrice diagonalisée`, prompt: r`Soit $A = P D P^{-1}$ avec $P$ inversible et $D = \operatorname{diag}(2, -3)$. À quoi est égale la matrice $A^5$ ?`, type: "qcm", options: [r`$P D^5 P^{-1}$`, r`$P^{-1} D^5 P$`, r`$P D^5 P$`, r`$5 P D P^{-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reconstruire $A$ à partir de $P$ et $D$`, prompt: r`Soit $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ et $D = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}$. On pose $A = P D P^{-1}$. Donner le coefficient situé en ligne 1, colonne 1 de $A$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Plus grande valeur propre d'une matrice $2 \times 2$`, prompt: r`Soit $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$. Quelle est la plus grande valeur propre de $A$ ?`, type: "qcm", options: [r`$1$`, r`$5$`, r`$7$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Diagonalisabilité d'une matrice nilpotente`, prompt: r`La matrice $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ est-elle diagonalisable ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Produit $P D P^{-1}$ explicite`, prompt: r`Soit $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $D = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$. On pose $A = P D P^{-1}$. Donner le coefficient situé en ligne 1, colonne 2 de $A$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Coefficient de $A^3$ par diagonalisation`, prompt: r`Soit $A = \begin{pmatrix} 5 & 2 \\ 2 & 5 \end{pmatrix}$. Donner le coefficient situé en ligne 1, colonne 2 de la matrice $A^3$.`, type: "numeric", answer: { type: "numeric", value: 158 }, difficulty: 2 },
    { title: r`Lecture des colonnes de $P$`, prompt: r`Soit $A = P D P^{-1}$ avec $P$ inversible et $D = \operatorname{diag}(d_1, d_2)$. Pour $k \in \{1\,;\,2\}$, la $k$-ième colonne de $P$ est :`, type: "qcm", options: [r`un vecteur propre de $D$ associé à la valeur propre $d_k$`, r`un vecteur propre de $A^{\mathsf{T}}$ associé à la valeur propre $d_k$`, r`un vecteur propre de $A$ associé à la valeur propre $d_k$`, r`un vecteur propre de $A$ associé à la valeur propre $k$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Puissance d'une matrice unipotente`, prompt: r`Soit $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $A = I_2 + N$. Donner le coefficient situé en ligne 1, colonne 2 de la matrice $A^6$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Reconnaître des matrices diagonalisables`, prompt: r`Cocher toutes les matrices qui sont diagonalisables dans $\mathcal{M}_2(\mathbb{R})$.`, type: "multi", options: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Inversibilité d'une matrice diagonalisable`, prompt: r`Toute matrice diagonalisable de $\mathcal{M}_2(\mathbb{R})$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Puissance troisième d'une matrice non symétrique`, prompt: r`Soit $A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}$. En diagonalisant $A$, donner le coefficient situé en ligne 1, colonne 2 de la matrice $A^3$.`, type: "numeric", answer: { type: "numeric", value: 78 }, difficulty: 3 },
    { title: r`Matrice non diagonalisable à valeur propre double`, prompt: r`Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A$ est diagonalisable car elle possède deux valeurs propres distinctes.`, r`$A$ n'est pas diagonalisable car $A - 2I_2$ est non nulle et de carré nul.`, r`$A$ est une matrice diagonale.`, r`$A = I_2 + N$ avec $N^2 \neq 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés d'une diagonalisation $P D P^{-1}$`, prompt: r`Soit $A = P D P^{-1}$ avec $P \in \mathcal{M}_2(\mathbb{R})$ inversible et $D = \operatorname{diag}(d_1, d_2)$. Cocher les affirmations vraies.`, type: "multi", options: [r`Si $d_1 = 0$, alors $A = 0$.`, r`Pour tout entier $n \ge 1$, $A^n = P D^n P^{-1}$.`, r`$A$ est inversible si et seulement si $d_1 \neq 0$ et $d_2 \neq 0$.`, r`Si $A$ est inversible, alors $A^{-1} = P D^{-1} P^{-1}$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Quatrième puissance d'une matrice symétrique`, prompt: r`Soit $A = \begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix}$. Donner le coefficient situé en ligne 2, colonne 1 de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 640 }, difficulty: 4 },
    { title: r`Huitième puissance de la matrice de Fibonacci`, prompt: r`Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_n = A^n \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ pour $n \ge 0$. Donner le coefficient situé en ligne 2, colonne 2 de la matrice $A^8$.`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 4 },
    { title: r`Douzième terme de la suite de Fibonacci`, prompt: r`Soit $\varphi = \frac{1+\sqrt{5}}{2}$, $\psi = \frac{1-\sqrt{5}}{2}$ et $u_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}$ pour $n \ge 0$. Calculer $u_{12}$.`, type: "numeric", answer: { type: "numeric", value: 144 }, difficulty: 4 },
    { title: r`Quatre affirmations sur la diagonalisation`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`Si $A \in \mathcal{M}_2(\mathbb{R})$ est diagonalisable et $A^2 = 0$, alors $A = 0$.`, r`Si $A = P D P^{-1}$ avec $D = I_2$, alors $A = I_2$.`, r`La matrice $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est diagonalisable.`, r`Si $A \in \mathcal{M}_2(\mathbb{R})$ est diagonalisable, alors $A^{\mathsf{T}}$ est diagonalisable.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Formule générale de $A^n$`, prompt: r`Soit $A = \begin{pmatrix} 5 & -3 \\ 6 & -4 \end{pmatrix}$. Pour $n \ge 1$, à quoi est égal le coefficient situé en ligne 1, colonne 1 de $A^n$ ?`, type: "qcm", options: [r`$2^n - (-1)^n$`, r`$2^n + (-1)^n$`, r`$2^{n+1} + (-1)^n$`, r`$2^{n+1} - (-1)^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Limite d'un rapport de coefficients`, prompt: r`Soit $A = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$ et $a_n$ le coefficient situé en ligne 1, colonne 1 de $A^n$ pour $n \ge 1$. Calculer $\lim\limits_{n \to +\infty} \dfrac{a_n}{4^n}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Coefficient de la puissance cinquième`, prompt: r`Soit $A = \begin{pmatrix} 5 & -4 \\ 2 & -1 \end{pmatrix}$. En diagonalisant $A$, donner le coefficient situé en ligne 1, colonne 2 de la matrice $A^5$.`, type: "numeric", answer: { type: "numeric", value: -484 }, difficulty: 6 },
  ],
  "exp-matrices-p11-s0": [
    { title: r`Taille de la matrice produit`, prompt: r`Soient $A\in\mathcal{M}_{3,2}(\mathbb{R})$ et $B\in\mathcal{M}_{2,4}(\mathbb{R})$. À quel ensemble appartient la matrice $AB$ ?`, type: "qcm", options: [r`$\mathcal{M}_{2,3}(\mathbb{R})$`, r`$\mathcal{M}_{3,4}(\mathbb{R})$`, r`$\mathcal{M}_{4,3}(\mathbb{R})$`, r`$\mathcal{M}_{2,2}(\mathbb{R})$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient d'un produit de matrices $2\times2$`, prompt: r`On pose $A=\begin{pmatrix} 2 & 1 \\ 3 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 4 \\ -1 & 2 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $AB$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Transposée d'un produit de matrices`, prompt: r`Soient $A\in\mathcal{M}_{n,p}(\mathbb{R})$ et $B\in\mathcal{M}_{p,m}(\mathbb{R})$. Quelle matrice est égale à $(AB)^{\mathsf{T}}$ ?`, type: "qcm", options: [r`$A^{\mathsf{T}}B^{\mathsf{T}}$`, r`$AB^{\mathsf{T}}$`, r`$B^{\mathsf{T}}A^{\mathsf{T}}$`, r`$BA$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit matriciel commutatif ?`, prompt: r`Le produit de deux matrices carrées $A$ et $B$ est-il commutatif en général, c'est-à-dire a-t-on toujours $AB=BA$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Coefficient $(2\,;\,1)$ d'un produit de matrices`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Calculer le coefficient $(2\,;\,1)$ de la matrice $AB$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Calcul d'un produit dans l'ordre inverse`, prompt: r`On pose $A=\begin{pmatrix} 2 & -1 \\ 3 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $BA$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Égalité vraie pour le produit matriciel`, prompt: r`Soient $A$ et $B$ deux matrices carrées de même taille. Laquelle des égalités suivantes est vraie en général ?`, type: "qcm", options: [r`$AB=BA$`, r`$(A+B)^2=A^2+2AB+B^2$`, r`$(A-B)(A+B)=A^2-B^2$`, r`$(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Coefficient d'une combinaison linéaire de matrices`, prompt: r`On pose $A=\begin{pmatrix} 2 & -1 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & -2 \end{pmatrix}$. Calculer le coefficient $(2\,;\,2)$ de la matrice $2A-3B$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Propriétés du produit matriciel`, prompt: r`Lesquelles des affirmations suivantes sur le produit matriciel sont vraies ?`, type: "multi", options: [r`Le produit matriciel est associatif : $(AB)C=A(BC)$.`, r`Pour toutes matrices carrées $A$ et $B$, on a $AB=BA$.`, r`Pour toutes matrices compatibles, $A(B+C)=AB+AC$.`, r`Pour toutes matrices compatibles, $(A+B)C=AC+BC$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Nombre de coefficients d'un produit de trois matrices`, prompt: r`On considère $A\in\mathcal{M}_{2,3}(\mathbb{R})$, $B\in\mathcal{M}_{3,4}(\mathbb{R})$ et $C\in\mathcal{M}_{4,2}(\mathbb{R})$. Quel est le nombre de coefficients de la matrice $ABC$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Inverse d'un produit de deux matrices`, prompt: r`Soient $A$ et $B$ deux matrices carrées inversibles de même ordre. Quelle matrice est égale à $(AB)^{-1}$ ?`, type: "qcm", options: [r`$B^{-1}A^{-1}$`, r`$A^{-1}B^{-1}$`, r`$BA$`, r`$A^{-1}+B^{-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des coefficients de $AB-BA$`, prompt: r`On pose $A=\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 3 \\ 1 & 0 \end{pmatrix}$. Calculer la somme des quatre coefficients de la matrice $AB-BA$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Matrices qui commutent avec $J$`, prompt: r`On pose $J=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Lesquelles des matrices suivantes commutent avec $J$, c'est-à-dire vérifient $MJ=JM$ ?`, type: "multi", options: [r`$I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Produit rectangulaire $(2\times3)(3\times2)$`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 0 & 2 \\ 1 & 1 \end{pmatrix}$. Calculer le coefficient $(2\,;\,2)$ de la matrice $AB$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Produit nul sans facteur nul`, prompt: r`Soient $A$ et $B$ deux matrices carrées telles que $AB=0$. Que peut-on en déduire ?`, type: "qcm", options: [r`$A=0$ ou $B=0$`, r`$A=0$ et $B=0$`, r`$AB=BA$`, r`$A$ et $B$ peuvent être toutes les deux non nulles`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Matrices qui commutent avec toutes les autres`, prompt: r`Parmi les matrices carrées d'ordre $2$, lesquelles commutent avec toute matrice $N\in\mathcal{M}_2(\mathbb{R})$ ?`, type: "qcm", options: [r`les matrices nulles uniquement`, r`les matrices de la forme $\lambda I_2$`, r`les matrices diagonales`, r`les matrices symétriques`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Transposée et produit de matrices`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(AB)^{\mathsf{T}}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Coefficient littéral d'un produit de matrices`, prompt: r`Soit $x$ un réel. On pose $A=\begin{pmatrix} x & 1 \\ 2 & x \end{pmatrix}$ et $B=\begin{pmatrix} 1 & x \\ x & 1 \end{pmatrix}$. Donner l'expression du coefficient $(1\,;\,2)$ de la matrice $AB$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2+1", variable: "x" }, difficulty: 5 },
    { title: r`Identité, matrice nulle et produit`, prompt: r`Lesquelles des affirmations suivantes sur les matrices identité et nulle sont vraies ?`, type: "multi", options: [r`$AI_p=A$ et $I_nA=A$ pour $A\in\mathcal{M}_{n,p}(\mathbb{R})$.`, r`Si $AB=0$, alors $A=0$ ou $B=0$.`, r`$(AB)^{\mathsf{T}}=A^{\mathsf{T}}B^{\mathsf{T}}$ pour toutes matrices compatibles.`, r`$(\lambda A)B=A(\lambda B)=\lambda AB$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
    { title: r`Coefficient d'une transposée de triple produit`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $B=\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $C=\begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(ABC)^{\mathsf{T}}$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
  ],
  "exp-matrices-p11-s1": [
    { title: r`Cube d'une matrice diagonale`, prompt: r`On pose $D=\operatorname{diag}(2\,;\,-1\,;\,3)$. Quelle est la matrice $D^3$ ?`, type: "qcm", options: [r`$\operatorname{diag}(6\,;\,-3\,;\,9)$`, r`$\operatorname{diag}(8\,;\,1\,;\,27)$`, r`$\operatorname{diag}(8\,;\,-1\,;\,27)$`, r`$\operatorname{diag}(2\,;\,-1\,;\,3)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Puissance cinquième d'une matrice triangulaire`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $A^5$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Convention sur la puissance $A^0$`, prompt: r`Soit $A$ une matrice carrée d'ordre $n$. Par convention, à quelle matrice est égale $A^0$ ?`, type: "short", answer: { type: "short", accepted: ["I_n", "In", "I"] }, difficulty: 1 },
    { title: r`Puissance quatrième d'une matrice diagonale`, prompt: r`On pose $A=\operatorname{diag}(2\,;\,3)$. Calculer le coefficient $(2\,;\,2)$ de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 81 }, difficulty: 1 },
    { title: r`Carré d'une matrice nilpotente`, prompt: r`On pose $N=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. Quelle est la matrice $N^2$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 4 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$`, r`$I_2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Puissance quatrième d'une matrice très simple`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$. Calculer le coefficient $(1\,;\,1)$ de la matrice $A^4$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Binôme de Newton pour deux matrices qui commutent`, prompt: r`Soient $A$ et $B$ deux matrices carrées telles que $AB=BA$. Quelle est l'expression de $(A+B)^3$ ?`, type: "qcm", options: [r`$A^3+B^3$`, r`$A^3+3A^2B+3AB^2+B^3$`, r`$A^3+3A^2B+3AB^2-B^3$`, r`$(A+B)(A^2+B^2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Puissance cinquième de $I_2+N$`, prompt: r`On pose $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(I_2+N)^5$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Propriétés générales des puissances`, prompt: r`Lesquelles des affirmations suivantes sur les puissances d'une matrice carrée sont vraies ?`, type: "multi", options: [r`$A^0=I_n$ pour toute matrice carrée $A$ d'ordre $n$.`, r`$A^{k+\ell}=A^kA^\ell$ pour tous entiers $k,\ell\ge0$.`, r`$(AB)^n=A^nB^n$ pour toutes matrices carrées $A$ et $B$.`, r`$(A^k)^\ell=A^{k\ell}$ pour tous entiers $k,\ell\ge0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des coefficients diagonaux du cube d'une matrice diagonale`, prompt: r`On pose $D=\operatorname{diag}(-2\,;\,1\,;\,3)$. Calculer la somme des coefficients diagonaux de la matrice $D^3$.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Puissance $n$-ième d'une matrice unipotente`, prompt: r`Soit $n\ge1$. On pose $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Quelle est la matrice $A^n$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} n & 2n \\ 0 & n \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2^n \\ 0 & 1 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Puissance cubique de $2I_2+N$`, prompt: r`On pose $N=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(2I_2+N)^3$.`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 3 },
    { title: r`Comparer $(AB)^2$ et $A^2B^2$`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Calculer $(AB)^2$ et $A^2B^2$, puis donner le coefficient $(1\,;\,2)$ de $(AB)^2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Puissances d'une matrice de rotation`, prompt: r`On pose $A=\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$A^2=-I_2$`, r`$A^4=I_2$`, r`$A^{2025}=A$`, r`$A^3=A$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Développement de $(A+B)^2$`, prompt: r`Soient $A$ et $B$ deux matrices carrées quelconques de même ordre. À quoi est égale la matrice $(A+B)^2$ ?`, type: "qcm", options: [r`$A^2+2AB+B^2$`, r`$A^2+B^2$`, r`$A^2+2BA+B^2$`, r`$A^2+AB+BA+B^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Coefficient de $A^n$ pour $A=2I_2+N$`, prompt: r`Soit $n\ge1$. On pose $A=\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. Quel est le coefficient $(1\,;\,2)$ de la matrice $A^n$ ?`, type: "qcm", options: [r`$2^{n-1}$`, r`$n\,2^{n-1}$`, r`$n\,2^{n}$`, r`$2^{n}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des coefficients de $J^{10}$`, prompt: r`On pose $J=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$. Calculer la somme des quatre coefficients de la matrice $J^{10}$.`, type: "numeric", answer: { type: "numeric", value: 2048 }, difficulty: 5 },
    { title: r`Puissance cubique d'une somme de matrices qui commutent`, prompt: r`On pose $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Calculer le coefficient $(1\,;\,2)$ de la matrice $(A+B)^3$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Somme des premières puissances d'une matrice`, prompt: r`On pose $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Calculer la somme $S=I_2+A+A^2+A^3+A^4$. Quel est le coefficient $(1\,;\,2)$ de $S$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Synthèse sur les puissances de matrices`, prompt: r`Lesquelles des affirmations suivantes sur les puissances de matrices sont vraies ?`, type: "multi", options: [r`Si $AB=BA$, alors $(A+B)^3=A^3+3A^2B+3AB^2+B^3$.`, r`Pour toutes matrices carrées $A$ et $B$, on a $(AB)^3=A^3B^3$.`, r`Si $N^2=0$ et $AN=NA$, alors $(A+N)^n=A^n+nA^{n-1}N$ pour tout $n\ge1$.`, r`Si $D=\operatorname{diag}(d_1,\dots,d_n)$, alors $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ pour tout $k\ge1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-matrices-p11-s2": [
    { title: r`Formule du déterminant d'une matrice $2\times2$`, prompt: r`Pour $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, laquelle de ces expressions est égale à $\det A$ ?`, type: "qcm", options: [r`$ad-bc$`, r`$ad+bc$`, r`$ab-cd$`, r`$ac-bd$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice $2\times2$ numérique`, prompt: r`Calculer $\det A$ pour $A=\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Coefficient de la matrice inverse`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}$. Calculer le coefficient $(2,1)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Inversibilité d'une matrice aux lignes proportionnelles`, prompt: r`La matrice $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice multipliée par un scalaire`, prompt: r`Pour $A\in\mathcal{M}_2(\mathbb{R})$, à quoi est égal $\det(2A)$ ?`, type: "qcm", options: [r`$2\det A$`, r`$4\det A$`, r`$8\det A$`, r`$\det A$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Déterminant de l'inverse d'une matrice $2\times2$`, prompt: r`Soit $A=\begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}$. Calculer $\det(A^{-1})$.`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Déterminant d'un produit de deux matrices`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$. Calculer $\det(AB)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Condition d'inversibilité avec un paramètre`, prompt: r`Pour quelle condition sur le réel $k$ la matrice $A=\begin{pmatrix} k & 1 \\ 4 & k \end{pmatrix}$ est-elle inversible ?`, type: "qcm", options: [r`$k\neq 2$`, r`$k\neq -2$`, r`$k\neq 2$ et $k\neq -2$`, r`$k\neq 4$ et $k\neq -4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés vraies sur l'inverse et le déterminant`, prompt: r`Lesquelles de ces affirmations sont vraies pour toutes matrices $A,B\in\mathcal{M}_2(\mathbb{R})$ inversibles et tout réel $\lambda\neq0$ ?`, type: "multi", options: [r`$(A^{-1})^{-1}=A$`, r`$(AB)^{-1}=A^{-1}B^{-1}$`, r`$\det(AB)=\det A\times\det B$`, r`$(\lambda A)^{-1}=\lambda A^{-1}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Existence et unicité de la solution d'un système matriciel`, prompt: r`Soit $A\in\mathcal{M}_2(\mathbb{R})$ inversible et $B\in\mathcal{M}_{2,1}(\mathbb{R})$. Le système $AX=B$ admet-il toujours une unique solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Résolution d'un système par la matrice inverse`, prompt: r`Le système $\begin{cases} 3x+y=7 \\ x+2y=4 \end{cases}$ admet un unique couple solution $(x;y)$. Donner la valeur de $x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Inverse d'un produit de deux matrices`, prompt: r`Soient $A$ et $B$ deux matrices inversibles de $\mathcal{M}_2(\mathbb{R})$. À quoi est égale $(AB)^{-1}$ ?`, type: "qcm", options: [r`$A^{-1}B^{-1}$`, r`$AB$`, r`$A^{-1}B$`, r`$B^{-1}A^{-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Coefficient de l'inverse d'un produit`, prompt: r`Soient $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1,2)$ de $(AB)^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Déterminant d'une matrice paramétrique`, prompt: r`Soit $A=\begin{pmatrix} 2 & x \\ 1 & 3 \end{pmatrix}$, où $x\in\mathbb{R}$. Donner l'expression de $\det A$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "6-x", variable: "x" }, difficulty: 4 },
    { title: r`Système $AX=B$ : affirmations à trier`, prompt: r`Lesquelles de ces affirmations sont vraies pour $A\in\mathcal{M}_2(\mathbb{R})$ et $B\in\mathcal{M}_{2,1}(\mathbb{R})$ ?`, type: "multi", options: [r`Si $A$ est inversible, le système $AX=B$ admet une unique solution.`, r`Si $A$ n'est pas inversible, le système $AX=B$ n'admet jamais de solution.`, r`Si $A$ n'est pas inversible, le système $AX=B$ peut admettre une infinité de solutions.`, r`Si $A$ est inversible, la solution est $X=A^{-1}B$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Déterminant de $2AB$ connaissant ceux de $A$ et $B$`, prompt: r`Soient $A$ et $B$ deux matrices de $\mathcal{M}_2(\mathbb{R})$ telles que $\det A=2$ et $\det B=3$. Calculer $\det(2AB)$.`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Inverse d'une puissance de matrice`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1,2)$ de $(A^{10})^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 5 },
    { title: r`Déterminant d'une matrice avec paramètre au-dessus de la diagonale`, prompt: r`Soit $A=\begin{pmatrix} x+1 & 2 \\ 1 & x \end{pmatrix}$, où $x\in\mathbb{R}$. Donner l'expression développée de $\det A$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^2+x-2", variable: "x" }, difficulty: 5 },
    { title: r`Inverse du carré d'une matrice`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$. Calculer le coefficient $(2,2)$ de $(A^{2})^{-1}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Inverse d'une matrice à déterminant négatif`, prompt: r`Soit $A=\begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}$. Calculer le coefficient $(2,2)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 6 },
  ],
  "exp-matrices-p11-s3": [
    { title: r`Signe du coefficient $c_{12}$ de la comatrice`, prompt: r`Dans la définition de la comatrice, $c_{ij}=(-1)^{i+j}\Delta_{ij}$. Quelle est la valeur de $(-1)^{1+2}$ ?`, type: "qcm", options: [r`$+1$`, r`$-1$`, r`$0$`, r`Cela dépend de la matrice $A$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Déterminant d'une matrice diagonale $3\times3$`, prompt: r`Calculer le déterminant de $A=\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 1 },
    { title: r`Déterminant d'une matrice triangulaire supérieure`, prompt: r`À quoi est égal le déterminant de $A=\begin{pmatrix} 2 & 3 & 4 \\ 0 & 1 & 5 \\ 0 & 0 & 3 \end{pmatrix}$ ?`, type: "qcm", options: [r`$6$`, r`$10$`, r`$18$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inversibilité lorsque le déterminant vaut $-5$`, prompt: r`Une matrice $A\in\mathcal{M}_3(\mathbb{R})$ vérifie $\det A=-5$. Est-elle inversible ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Déterminant développé suivant la deuxième ligne`, prompt: r`Calculer le déterminant de $A=\begin{pmatrix} 2 & 0 & 1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Déterminant d'une matrice $3\times3$ par la première ligne`, prompt: r`Calculer le déterminant de $A=\begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Calcul d'un coefficient de la comatrice`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$. Calculer le coefficient $c_{23}$ de la comatrice de $A$.`, type: "qcm", options: [r`$-6$`, r`$12$`, r`$6$`, r`$-12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Déterminant avec un coefficient nul dans la première ligne`, prompt: r`Calculer le déterminant de $A=\begin{pmatrix} 1 & 2 & 0 \\ 0 & 3 & 1 \\ 2 & 0 & 1 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Déterminant paramétrique d'une matrice tridiagonale`, prompt: r`Soit $A=\begin{pmatrix} x & 1 & 0 \\ 1 & x & 1 \\ 0 & 1 & x \end{pmatrix}$, où $x\in\mathbb{R}$. Donner l'expression développée de $\det A$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^3-2*x", variable: "x" }, difficulty: 3 },
    { title: r`Comatrice, transposée et inverse : affirmations à trier`, prompt: r`Soit $A\in\mathcal{M}_3(\mathbb{R})$ de comatrice $C$. Lesquelles de ces affirmations sont vraies lorsque $A$ est inversible ?`, type: "multi", options: [r`Le coefficient $(i,j)$ de $C$ est $c_{ij}=(-1)^{i+j}\Delta_{ij}$.`, r`$A^{-1}=\frac{1}{\det A}C^{\mathsf{T}}$.`, r`$A^{-1}=\frac{1}{\det A}C$.`, r`Si $\det A=0$, alors $A$ n'est pas inversible.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Coefficient de l'inverse d'une matrice $3\times3$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1,2)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Déterminant d'une matrice de permutation modifiée`, prompt: r`À quoi est égal le déterminant de $A=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \end{pmatrix}$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$2$`, r`$-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Inverse d'une matrice à coefficients diagonaux dominants`, prompt: r`Soit $A=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. Calculer le coefficient $(1,2)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 4 },
    { title: r`Termes du développement suivant la première ligne`, prompt: r`Dans le développement $\det A=a(ei-fh)-b(di-fg)+c(dh-eg)$ d'une matrice $3\times3$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$ei-fh$ est le déterminant de la sous-matrice obtenue en supprimant la première ligne et la première colonne.`, r`Le terme contenant $b$ est $-(di-fg)b$.`, r`Le terme contenant $c$ est $+(dh-eg)c$.`, r`Le terme contenant $b$ est $+(di-fg)b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Signe du terme contenant $b$`, prompt: r`Dans le développement $\det A=a(ei-fh)-b(di-fg)+c(dh-eg)$, le terme contenant $b$ est précédé d'un signe. Répondre par « plus » ou « moins ».`, type: "short", answer: { type: "short", accepted: ["moins"] }, difficulty: 4 },
    { title: r`Inverse d'une matrice $3\times3$ par la comatrice`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$. Calculer le coefficient $(1,1)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: -24 }, difficulty: 4 },
    { title: r`Déterminant d'une matrice paramétrique à deux blocs`, prompt: r`Soit $A=\begin{pmatrix} x & 0 & 1 \\ 0 & x & 0 \\ 1 & 0 & x \end{pmatrix}$, où $x\in\mathbb{R}$. Donner l'expression développée de $\det A$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x^3-x", variable: "x" }, difficulty: 5 },
    { title: r`Effet de la multiplication par $2$ sur un déterminant $3\times3$`, prompt: r`Soit $A\in\mathcal{M}_3(\mathbb{R})$ telle que $\det A=4$. Que vaut $\det(2A)$ ?`, type: "qcm", options: [r`$8$`, r`$16$`, r`$32$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Inverse d'une matrice unipotente $3\times3$`, prompt: r`Soit $A=\begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$. Calculer le coefficient $(1,3)$ de $A^{-1}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Déterminant d'une matrice presque en progression arithmétique`, prompt: r`Calculer le déterminant de $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "exp-matrices-p11-s4": [
    { title: r`Formule explicite d'une suite matricielle`, prompt: r`Si $U_{n+1}=AU_n$ pour tout $n\in\mathbb{N}$ (où $U_n$ est une colonne), à quoi est égal $U_n$ ?`, type: "qcm", options: [r`$U_0A^n$`, r`$A^nU_0$`, r`$nAU_0$`, r`$A^n+U_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul d'un terme d'une suite colonne`, prompt: r`Soient $A=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$ et $U_0=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$. On définit $U_{n+1}=AU_n$. Calculer le coefficient $(2,1)$ de $U_1$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Calcul d'un terme d'une suite ligne`, prompt: r`Soient $A=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$ et $V_0=\begin{pmatrix} 1 & 2 \end{pmatrix}$. On définit $V_{n+1}=V_nA$. Calculer le coefficient $(1,2)$ de $V_1$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Interprétation de la relation $AP=PD$`, prompt: r`Soit $D$ une matrice diagonale et $P$ une matrice inversible telles que $AP=PD$. Les colonnes de $P$ sont des vecteurs ... de $A$. Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["propres"] }, difficulty: 1 },
    { title: r`Formule de la somme des puissances d'une matrice`, prompt: r`Si $I-A$ est inversible, à quoi est égale la matrice $I+A+\cdots+A^{n-1}$ ?`, type: "qcm", options: [r`$(I-A)^{-1}(I-A^n)$`, r`$(I-A)^{-1}(I+A^n)$`, r`$(I-A^n)^{-1}(I-A)$`, r`$I-A^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Coordonnée d'une suite colonne diagonale`, prompt: r`Soient $A=\operatorname{diag}(2,-1)$ et $U_0=\begin{pmatrix} 1 \\ 3 \end{pmatrix}$. On définit $U_{n+1}=AU_n$. Donner l'expression de la première coordonnée de $U_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2^n", variable: "n" }, difficulty: 2 },
    { title: r`Suite ligne engendrée par une matrice unipotente`, prompt: r`Soient $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $V_0=\begin{pmatrix} 1 & 0 \end{pmatrix}$. On définit $V_{n+1}=V_nA$. Calculer le coefficient $(1,2)$ de $V_5$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Matrice associée à une récurrence d'ordre deux`, prompt: r`On considère la suite définie par $u_{n+2}=3u_{n+1}-2u_n$ et $U_n=\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. Quelle matrice $A$ vérifie $U_{n+1}=AU_n$ ?`, type: "qcm", options: [r`$\begin{pmatrix} 0 & 1 \\ 3 & -2 \end{pmatrix}$`, r`$\begin{pmatrix} -2 & 3 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$`, r`$\begin{pmatrix} 3 & -2 \\ 1 & 0 \end{pmatrix}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul du point fixe d'une suite affine`, prompt: r`Soient $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ et $B=\begin{pmatrix} 1 \\ 3 \end{pmatrix}$. On pose $U_*=(I_2-A)^{-1}B$. Calculer la première coordonnée de $U_*$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Formules vraies sur les suites matricielles`, prompt: r`Lesquelles de ces affirmations sont vraies pour toutes matrices $A,P,D$ de tailles convenables, avec $P$ inversible et $D$ diagonale ?`, type: "multi", options: [r`Si $U_{n+1}=AU_n$, alors $U_n=A^nU_0$.`, r`Si $V_{n+1}=V_nA$, alors $V_n=V_0A^n$.`, r`Si $U_{n+1}=AU_n$, alors $U_n=U_0A^n$.`, r`Si $A=PDP^{-1}$, alors $A^n=PD^nP^{-1}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des puissances d'une matrice scalaire`, prompt: r`Soit $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ et $S=I_2+A+A^2+A^3$. En utilisant $I+A+\cdots+A^{n-1}=(I-A)^{-1}(I-A^n)$, calculer le coefficient $(1,1)$ de $S$.`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 3 },
    { title: r`Formule explicite d'une suite affine matricielle`, prompt: r`Soit $U_{n+1}=AU_n+B$ avec $I-A$ inversible, et $U_*=(I-A)^{-1}B$. À quoi est égal $U_n$ ?`, type: "qcm", options: [r`$U_n=U_*+A^n(U_0+U_*)$`, r`$U_n=U_*-A^n(U_0-U_*)$`, r`$U_n=U_*+nA^n(U_0-U_*)$`, r`$U_n=U_*+A^n(U_0-U_*)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Suite affine scalaire : calcul de $U_2$`, prompt: r`Soient $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$, $B=\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $U_0=\begin{pmatrix} 0 \\ 0 \end{pmatrix}$. On définit $U_{n+1}=AU_n+B$. Calculer la première coordonnée de $U_2$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Récurrence d'ordre deux : affirmations à trier`, prompt: r`Soit une suite $(u_n)$ vérifiant $u_{n+2}=au_{n+1}+bu_n$ et $U_n=\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$U_{n+1}=\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}U_n$.`, r`$U_n=\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}^n U_0$.`, r`$U_{n+1}=\begin{pmatrix} a & b \\ 1 & 0 \end{pmatrix}U_n$.`, r`La connaissance de $u_0$ et $u_1$ détermine toute la suite.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Puissance d'une matrice diagonalisée`, prompt: r`On pose $P=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, $D=\operatorname{diag}(2,3)$ et $A=PDP^{-1}$. Calculer le coefficient $(2,2)$ de $A^3$.`, type: "numeric", answer: { type: "numeric", value: 46 }, difficulty: 4 },
    { title: r`Somme $I+A+A^2+A^3$ d'une matrice nilpotente décalée`, prompt: r`Soit $A=\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 0 & 0 \end{pmatrix}$ et $S=I_2+A+A^2+A^3$. Calculer le coefficient $(1,2)$ de $S$.`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 4 },
    { title: r`Lecture de $AP=PD$ en termes de vecteurs propres`, prompt: r`Soit $D$ diagonale et $P$ inversible telles que $AP=PD$. Que peut-on dire des colonnes de $P$ ?`, type: "qcm", options: [r`Les colonnes de $P$ sont les lignes de $A$.`, r`Les colonnes de $P$ sont des vecteurs propres de $A$.`, r`Les colonnes de $P$ sont des vecteurs propres de $D$.`, r`Les colonnes de $P$ sont toutes nulles.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Terme d'une suite récurrente linéaire d'ordre deux`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$, $u_1=3$ et $u_{n+2}=3u_{n+1}-2u_n$ pour tout $n\in\mathbb{N}$. Calculer $u_4$.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`Suite affine matricielle nilpotente`, prompt: r`Soient $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B=\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ et $U_0=\begin{pmatrix} 1 \\ 0 \end{pmatrix}$. On définit $U_{n+1}=AU_n+B$. Calculer la première coordonnée de $U_2$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Suite affine : formules vraies`, prompt: r`Soit $U_{n+1}=AU_n+B$ avec $I-A$ inversible et $U_*=(I-A)^{-1}B$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$U_*$ vérifie $U_*=AU_*+B$.`, r`$U_n=U_*+A^n(U_0-U_*)$.`, r`$U_n=A^nU_0+U_*$.`, r`$U_n-U_*=A^n(U_0-U_*)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-matrices-p0-s0": [
    r`**Étape 1 — Compter les lignes et les colonnes.**
Une matrice de format $3 \times 4$ possède $3$ lignes et $4$ colonnes. Ses coefficients sont repérés par un numéro de ligne $i \in \{1,2,3\}$ et un numéro de colonne $j \in \{1,2,3,4\}$.

**Étape 2 — Compter les coefficients.**
Pour chaque ligne, il y a $4$ coefficients, et il y a $3$ lignes, donc le nombre total de coefficients est
$$3 \times 4 = 12.$$

**Étape 3 — Éliminer les autres propositions.**
$7$ correspond à l'addition $3+4$ et non à un produit ; $9$ serait le nombre de coefficients d'une matrice $3 \times 3$ ; $16$ celui d'une matrice $4 \times 4$. Seule la valeur $12$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $12$ ».`,
    r`**Étape 1 — Identifier le format.**
Une matrice carrée d'ordre $4$ possède autant de lignes que de colonnes, soit $4$ lignes et $4$ colonnes : son format est $4 \times 4$.

**Étape 2 — Calculer le nombre de coefficients.**
Le nombre de coefficients est le produit du nombre de lignes par le nombre de colonnes :
$$4 \times 4 = 16.$$
On peut aussi écrire $4^2 = 16$.

**Étape 3 — Conclure.**
Une matrice carrée d'ordre $n$ possède $n^2$ coefficients. Pour $n=4$, on obtient bien $16$ coefficients.

> **Conclusion.** Une matrice carrée d'ordre $4$ comporte $\boxed{16}$ coefficients.`,
    r`**Étape 1 — Se souvenir de l'ordre des facteurs.**
Dans un produit $AB$, le coefficient de position $(i\,;\,j)$ se calcule en combinant la ligne $i$ de $A$ et la colonne $j$ de $B$. L'ordre des facteurs intervient dans ce calcul.

**Étape 2 — Donner un contre-exemple.**
Prenons $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Alors
$$AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}, \qquad BA=\begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}.$$
Ces deux matrices sont différentes : $AB \ne BA$.

**Étape 3 — Conclure.**
Le produit matriciel n'est pas commutatif en général. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire le système en produit.**
Le système $\begin{cases} 2x+3y=5 \\ x-y=1 \end{cases}$ s'écrit
$$\begin{pmatrix} 2 & 3 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}=\begin{pmatrix} 5 \\ 1 \end{pmatrix}.$$
En effet, la première ligne du produit donne $2x+3y$ et la seconde $x-y$.

**Étape 2 — Identifier la matrice $A$.**
La matrice qui multiplie la colonne des inconnues est donc $A=\begin{pmatrix} 2 & 3 \\ 1 & -1 \end{pmatrix}$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B échange les rôles de $x$ et $y$ dans la première équation ; C est la matrice colonne du second membre ; D est une matrice $2 \times 3$ qui contient aussi le second membre.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 2 & 3 \\ 1 & -1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la règle du produit.**
Pour $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, on a $A^2=\begin{pmatrix} a^2+bc & ab+bd \\ ac+cd & c^2+bd \end{pmatrix}$. Plus directement, le coefficient $(1\,;\,1)$ de $A^2$ est la somme des produits de la ligne $1$ de $A$ par la colonne $1$ de $A$.

**Étape 2 — Calculer le coefficient demandé.**
Ici la ligne $1$ est $(0\,;\,1)$ et la colonne $1$ est $\begin{pmatrix} 0 \\ 0 \end{pmatrix}$. Ainsi
$$(A^2)_{11}=0 \times 0 + 1 \times 0 = 0.$$

**Étape 3 — Vérifier le calcul complet.**
On obtient en fait
$$A^2=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}=0_2,$$
car la ligne $1$ multipliée par la colonne $2$ donne $0 \times 1 + 1 \times 0 = 0$, et les deux autres coefficients sont nuls. Le coefficient $(1\,;\,1)$ vaut bien $0$.

> **Conclusion.** Le coefficient de position $(1\,;\,1)$ de $A^2$ est $\boxed{0}$.`,
    r`**Étape 1 — Écrire les dimensions.**
$A$ et $B$ sont deux matrices $2 \times 2$, donc le produit $AB$ est défini et est lui aussi de taille $2 \times 2$. Le coefficient $(i\,;\,j)$ de $AB$ est la somme des produits de la ligne $i$ de $A$ par la colonne $j$ de $B$.

**Étape 2 — Calculer les quatre coefficients.**
Ligne $1$ de $A$ : $(1\,;\,2)$. Colonnes de $B$ : $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ et $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Donc
$$(AB)_{11}=1\times 0+2\times 1=2, \qquad (AB)_{12}=1\times 1+2\times 0=1.$$
Ligne $2$ de $A$ : $(3\,;\,4)$. De même
$$(AB)_{21}=3\times 0+4\times 1=4, \qquad (AB)_{22}=3\times 1+4\times 0=3.$$
Ainsi $AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$.

**Étape 3 — Reconnaître les distracteurs.**
La proposition A est $BA$, la proposition B est le produit terme à terme de $A$ et $B$ (qui n'est pas la règle du produit matriciel) et la proposition D est $A$ elle-même.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Comprendre la question.**
Contrairement aux nombres réels, où un produit nul impose qu'un des facteurs soit nul, les matrices peuvent posséder des « diviseurs de zéro ». Il suffit d'exhiber deux matrices non nulles dont le produit est la matrice nulle.

**Étape 2 — Construire un exemple.**
Posons $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$. Ces deux matrices sont non nulles. Leur produit vaut
$$AB=\begin{pmatrix} 1\times 0+0\times 0 & 1\times 0+0\times 1 \\ 0\times 0+0\times 0 & 0\times 0+0\times 1 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}=0_2.$$

**Étape 3 — Conclure.**
Il existe bien deux matrices non nulles dont le produit est nul : l'affirmation est vraie. C'est une différence essentielle entre l'algèbre des matrices et celle des nombres réels.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une matrice diagonale.**
La matrice $A=\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ est diagonale : tous ses coefficients hors de la diagonale sont nuls. Le produit de deux matrices diagonales se fait terme à terme sur la diagonale.

**Étape 2 — Calculer $A^3$.**
On a $A^2=\begin{pmatrix} 2^2 & 0 \\ 0 & 3^2 \end{pmatrix}=\begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}$, puis
$$A^3=A^2A=\begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}=\begin{pmatrix} 8 & 0 \\ 0 & 27 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient de position $(2\,;\,2)$ de $A^3$ est donc $27$. Plus généralement, $A^n=\begin{pmatrix} 2^n & 0 \\ 0 & 3^n \end{pmatrix}$ pour tout entier $n \ge 1$.

> **Conclusion.** Le coefficient de position $(2\,;\,2)$ de $A^3$ est $\boxed{27}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour que le coefficient $(i\,;\,j)$ de $AB$ existe, il faut multiplier la ligne $i$ de $A$ (de longueur égale au nombre de colonnes de $A$) par la colonne $j$ de $B$ (de longueur égale au nombre de lignes de $B$). Il faut donc que le nombre de colonnes de $A$ égale le nombre de lignes de $B$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Avec $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, on a $AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ alors que $BA=\begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$. Donc $AB \ne BA$ en général : la proposition B est vraie.

**Étape 3 — Éliminer les propositions C et D.**
C est fausse : $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}=0_2$ alors que les deux facteurs sont non nuls. D est fausse : pour $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, on a $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, dont le coefficient $(1\,;\,2)$ vaut $2$ et non $1^2=1$. Les seules propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le produit $AB$ n'existe que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$. » et la proposition B : « En général, $AB$ et $BA$ ne sont pas égaux. ».`,
    r`**Étape 1 — Calculer les premières puissances.**
On a
$$A^2=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad A^3=A^2A=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}.$$
On conjecture que $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ pour tout $n \ge 1$.

**Étape 2 — Démontrer la conjecture par récurrence.**
Pour $n=1$, la formule donne $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=A$ : elle est vraie. Supposons $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$. Alors
$$A^{n+1}=A^nA=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & n+1 \\ 0 & 1 \end{pmatrix}.$$
La propriété est donc vraie pour tout $n \ge 1$.

**Étape 3 — Lire le coefficient demandé.**
Dans $A^{10}=\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}$, le coefficient de position $(1\,;\,2)$ vaut $10$.

> **Conclusion.** Le coefficient de position $(1\,;\,2)$ de $A^{10}$ est $\boxed{10}$.`,
    r`**Étape 1 — Calculer $A^2$ pour repérer une régularité.**
Pour $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, on obtient
$$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}.$$
La matrice reste de la forme $\begin{pmatrix} 1 & \text{entier} \\ 0 & 1 \end{pmatrix}$ : les coefficients diagonaux ne changent pas.

**Étape 2 — Démontrer la formule par récurrence.**
Montrons que $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ pour tout $n \ge 1$. C'est vrai pour $n=1$. Si $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$, alors
$$A^{n+1}=A^nA=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & n+1 \\ 0 & 1 \end{pmatrix}.$$
La récurrence est donc établie.

**Étape 3 — Éliminer les autres propositions.**
Pour $n=2$, la proposition A donne $\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$, B donne $\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ et C donne $\begin{pmatrix} 2 & 2 \\ 0 & 2 \end{pmatrix}$, aucune n'est égale à $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Reconnaître une matrice diagonale.**
$A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & 3 \end{pmatrix}$ est diagonale. Pour une telle matrice, les puissances se calculent coefficient par coefficient sur la diagonale : $A^n=\begin{pmatrix} \left(\frac{1}{2}\right)^n & 0 \\ 0 & 3^n \end{pmatrix}$.

**Étape 2 — Justifier la formule pour $n=4$.**
Par exemple $A^2=\begin{pmatrix} \frac{1}{2}\times\frac{1}{2} & 0 \\ 0 & 3\times 3 \end{pmatrix}=\begin{pmatrix} \frac{1}{4} & 0 \\ 0 & 9 \end{pmatrix}$, puis $A^4=(A^2)^2$ donne
$$A^4=\begin{pmatrix} \frac{1}{4}\times\frac{1}{4} & 0 \\ 0 & 9\times 9 \end{pmatrix}=\begin{pmatrix} \frac{1}{16} & 0 \\ 0 & 81 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient de position $(1\,;\,1)$ de $A^4$ est $\frac{1}{16}$, c'est-à-dire $0{,}0625$. Attention : le coefficient $(2\,;\,2)$ vaut $3^4=81$, il ne faut pas confondre les deux positions.

> **Conclusion.** Le coefficient de position $(1\,;\,1)$ de $A^4$ est $\boxed{0{,}0625}$.`,
    r`**Étape 1 — Comprendre la forme $U_{n+1}=A\,U_n$.**
Dans cette écriture, $U_n$ est une matrice colonne qui rassemble plusieurs quantités à l'étape $n$, et $A$ est une matrice fixe qui transforme linéairement ces quantités pour passer à l'étape suivante.

**Étape 2 — Vérifier les situations proposées.**
A : une suite couplée où chaque terme dépend linéairement des précédents s'écrit bien $U_{n+1}=A\,U_n$, où $U_n$ regroupe les termes. Vraie. B : une marche aléatoire sur un graphe orienté fait évoluer un vecteur de probabilités par multiplication par la matrice de transition : on obtient une relation du même type. Vraie. D : si l'on range les effectifs de chaque catégorie dans une colonne, le passage d'une génération à la suivante est linéaire, donc de la forme $U_{n+1}=A\,U_n$. Vraie.

**Étape 3 — Éliminer la proposition C.**
C : une équation du second degré à une inconnue se résout par discriminant ou factorisation ; elle ne décrit pas une évolution indexée par un entier $n$ par multiplication matricielle. Fausse. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une suite couplée où chaque terme dépend linéairement des termes précédents. », la proposition B : « Une marche aléatoire sur un graphe orienté, décrite par un vecteur de probabilités. » et la proposition D : « L'évolution d'une population répartie en plusieurs catégories d'une génération à la suivante. ».`,
    r`**Étape 1 — Calculer $A^2$.**
On a $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. En appliquant la règle ligne par colonne :
$$A^2=\begin{pmatrix} 0\times 0+1\times 1 & 0\times 1+1\times 0 \\ 1\times 0+0\times 1 & 1\times 1+0\times 0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$

**Étape 2 — Interpréter le résultat.**
La matrice $A$ échange les deux coordonnées d'un vecteur colonne ; appliquer deux fois cet échange redonne le vecteur de départ, ce qui explique que $A^2=I_2$. On en déduit aussi que $A$ est inversible et que $A^{-1}=A$.

**Étape 3 — Conclure.**
L'égalité $A^2=I_2$ est vérifiée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$, on a
$$\det(A)=ad-bc=3\times 1-1\times 2=3-2=1.$$

**Étape 2 — Appliquer la formule de l'inverse.**
Comme $\det(A)=1 \ne 0$, la matrice $A$ est inversible et
$$A^{-1}=\frac{1}{1}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}=\begin{pmatrix} 1 & -1 \\ -2 & 3 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient et vérifier.**
Le coefficient de position $(2\,;\,1)$ de $A^{-1}$ est $-2$. On vérifie :
$$AA^{-1}=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ -2 & 3 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$

> **Conclusion.** Le coefficient de position $(2\,;\,1)$ de $A^{-1}$ est $\boxed{-2}$.`,
    r`**Étape 1 — Se rappeler le théorème du nombre de chemins.**
Pour une matrice d'adjacence $M$ d'un graphe orienté, le coefficient de position $(i\,;\,j)$ de $M^k$ compte le nombre de chemins de longueur $k$ allant du sommet $i$ au sommet $j$. Ici on cherche donc le coefficient $(1\,;\,1)$ de $M^2$.

**Étape 2 — Calculer ce coefficient.**
La ligne $1$ de $M$ est $(0\,;\,1\,;\,1)$ et la colonne $1$ de $M$ est $\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$. Donc
$$(M^2)_{11}=0\times 0+1\times 1+1\times 1=2.$$
Concrètement, les deux chemins de longueur $2$ reliant le sommet $1$ à lui-même sont $1 \to 2 \to 1$ et $1 \to 3 \to 1$.

**Étape 3 — Éliminer les autres propositions.**
$0$ oublierait les allers-retours, $1$ ne compterait qu'un seul intermédiaire et $3$ compterait à tort un séjour sur place. La valeur correcte est $2$, soit la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer les coefficients de $M^2$.**
On a $M=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$. Calculons $M^2$ ligne par colonne :
$$M^2=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}.$$
Par exemple, le coefficient $(2\,;\,2)$ vaut $1\times 1+0\times 0+1\times 1=2$ et le coefficient $(1\,;\,3)$ vaut $0\times 0+1\times 1+0\times 0=1$.

**Étape 2 — Additionner tous les coefficients.**
La somme des coefficients de $M^2$ est
$$1+0+1+0+2+0+1+0+1=6.$$

**Étape 3 — Interpréter le résultat.**
Le graphe est la chaîne $1-2-3$. Les chemins de longueur $2$ sont $1\to 2\to 1$, $1\to 2\to 3$, $2\to 1\to 2$, $2\to 3\to 2$, $3\to 2\to 1$ et $3\to 2\to 3$, soit $6$ chemins en tout. On retrouve bien la somme des coefficients de $M^2$.

> **Conclusion.** Le nombre total de chemins de longueur $2$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer $A^2$ et conjecturer.**
Pour $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, on a
$$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$
Le coefficient $(1\,;\,2)$ vaut $4=2\times 2$. On conjecture que le coefficient $(1\,;\,2)$ de $A^n$ vaut $2n$, c'est-à-dire $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Démontrer par récurrence.**
Pour $n=1$, $2\times 1=2$ et $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ : la propriété est vraie. Supposons $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$. Alors
$$A^{n+1}=A^nA=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2+2n \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2(n+1) \\ 0 & 1 \end{pmatrix}.$$
La propriété est donc vraie pour tout $n \ge 1$.

**Étape 3 — Conclure.**
Le coefficient de position $(1\,;\,2)$ de $A^n$ est $2n$.

> **Conclusion.** Le coefficient de position $(1\,;\,2)$ de $A^n$ est $\boxed{2n}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A$ est inversible et possède deux inverses $B$ et $C$, alors $AB=BA=I$ et $AC=CA=I$. En multipliant l'égalité $AB=I$ à gauche par $C$, on obtient $C(AB)=(CA)B=IB=B$, mais aussi $C(AB)=CI=C$, donc $B=C$. L'inverse est unique : A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : en général $(AB)^{-1}=B^{-1}A^{-1}$ et non $A^{-1}B^{-1}$, car l'ordre des facteurs s'inverse. B est fausse (elle devient vraie seulement si $A$ et $B$ commutent). C : si $A$ et $B$ sont inversibles, alors $AB(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$, donc $AB$ est inversible d'inverse $B^{-1}A^{-1}$. C est vraie.

**Étape 3 — Éliminer la proposition D.**
D : pour toute matrice $2 \times 2$, $0_2 \times M=0_2$ et jamais $I_2$, donc la matrice nulle n'a pas d'inverse. D est fausse. Les seules propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inverse d'une matrice inversible est unique. » et la proposition C : « Si $A$ et $B$ sont inversibles, alors $AB$ est inversible. ».`,
    r`**Étape 1 — Utiliser la formule des puissances de $A$.**
On a vu que pour $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, la formule $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ est vraie pour tout $n \ge 1$ (elle se démontre par récurrence). Pour $n=0$, on a $A^0=I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, qui suit encore la même formule.

**Étape 2 — Additionner les matrices.**
En additionnant terme à terme $I_2, A, A^2, \ldots, A^9$, on obtient
$$S=\sum_{k=0}^{9}\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 10 & 0+1+2+\cdots+9 \\ 0 & 10 \end{pmatrix}.$$

**Étape 3 — Calculer la somme des entiers.**
La somme $0+1+2+\cdots+9$ vaut $\frac{9\times 10}{2}=45$. Ainsi
$$S=\begin{pmatrix} 10 & 45 \\ 0 & 10 \end{pmatrix}.$$
Le coefficient de position $(1\,;\,2)$ de $S$ est donc $45$.

> **Conclusion.** Le coefficient de position $(1\,;\,2)$ de $S$ est $\boxed{45}$.`,
  ],
  "exp-matrices-p1-s0": [
    r`**Étape 1 — Compter les lignes.**
La matrice $A$ possède deux lignes : la première contient $2$, $-1$, $5$ et la seconde contient $0$, $3$, $7$.

**Étape 2 — Compter les colonnes.**
Chaque ligne comporte trois nombres, donc la matrice possède trois colonnes. Son format est donc « nombre de lignes $\times$ nombre de colonnes », soit $2 \times 3$.

**Étape 3 — Éliminer les autres propositions.**
$3 \times 2$ inverse lignes et colonnes ; $2 \times 2$ et $3 \times 3$ correspondent à des matrices carrées, ce que $A$ n'est pas. La proposition correcte est donc C.

> **Conclusion.** La bonne réponse est la proposition C : « $2 \times 3$ ».`,
    r`**Étape 1 — Repérer la position $(2\,;\,3)$.**
Le coefficient $a_{23}$ se trouve sur la ligne $2$ et la colonne $3$ de la matrice $A$. La ligne $2$ est $(0\,;\,5\,;\,-3)$.

**Étape 2 — Lire le coefficient.**
Dans cette ligne, le troisième nombre est $-3$. Donc $a_{23}=-3$.

**Étape 3 — Vérifier en relisant le tableau.**
La matrice $A$ a bien trois lignes et trois colonnes : la position $(2\,;\,3)$ est située au croisement de la deuxième ligne et de la troisième colonne, où figure $-3$.

> **Conclusion.** Le coefficient $a_{23}$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une matrice carrée est diagonale lorsque tous ses coefficients situés hors de la diagonale sont nuls. Seuls les coefficients $a_{ii}$, placés sur la diagonale allant du coin supérieur gauche au coin inférieur droit, peuvent éventuellement être non nuls.

**Étape 2 — Donner des exemples.**
La matrice $\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 5 \end{pmatrix}$ est diagonale, tout comme la matrice identité $I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ ou même la matrice nulle.

**Étape 3 — Conclure.**
Le vocabulaire attendu est « matrice diagonale », et l'on peut répondre simplement « diagonale ».

> **Conclusion.** La réponse est « diagonale ».`,
    r`**Étape 1 — Rappeler la définition de $I_3$.**
La matrice identité $I_3$ est la matrice diagonale de taille $3 \times 3$ dont tous les coefficients diagonaux valent $1$. Ses coefficients hors de la diagonale sont nuls.

**Étape 2 — Écrire $I_3$.**
On a donc
$$I_3=\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A est la matrice nulle $0_{3,3}$ ; la proposition C est la matrice dont tous les coefficients valent $1$ ; la proposition D a son dernier coefficient diagonal égal à $0$, ce n'est pas $I_3$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la matrice $I_4$.**
La matrice identité $I_4$ est la matrice diagonale de taille $4 \times 4$ dont les quatre coefficients diagonaux valent $1$ :
$$I_4=\begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}.$$

**Étape 2 — Lire le coefficient $a_{22}$.**
Le coefficient $a_{22}$ est situé sur la deuxième ligne et la deuxième colonne : il est sur la diagonale, donc il vaut $1$.

**Étape 3 — Conclure.**
Pour toute matrice identité $I_n$, tous les coefficients diagonaux $a_{ii}$ valent $1$. Ici $a_{22}=1$.

> **Conclusion.** Le coefficient $a_{22}$ de $I_4$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Lire $a_{12}$.**
Le coefficient $a_{12}$ est sur la ligne $1$ et la colonne $2$ de $A$. La ligne $1$ est $(1\,;\,-2\,;\,3)$, donc $a_{12}=-2$.

**Étape 2 — Lire $a_{21}$.**
Le coefficient $a_{21}$ est sur la ligne $2$ et la colonne $1$. La ligne $2$ est $(4\,;\,0\,;\,-5)$, donc $a_{21}=4$.

**Étape 3 — Additionner et vérifier.**
On obtient
$$a_{12}+a_{21}=-2+4=2.$$
Les deux coefficients ne sont pas sur la même ligne ni sur la même colonne : il ne faut pas les confondre avec $a_{11}=1$ ou $a_{22}=0$.

> **Conclusion.** On a $a_{12}+a_{21}=\boxed{2}$.`,
    r`**Étape 1 — Comprendre l'indice $a_{21}$.**
Dans l'écriture $a_{ij}$, le premier indice donne le numéro de ligne et le second le numéro de colonne. Ainsi $a_{21}$ désigne le coefficient de la ligne $2$ et de la colonne $1$.

**Étape 2 — Lire le coefficient dans la matrice.**
La matrice $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$ possède deux lignes. La ligne $2$ est $(4\,;\,5\,;\,6)$. Son premier coefficient est $4$, donc $a_{21}=4$.

**Étape 3 — Éliminer les autres propositions.**
$2$ est $a_{12}$, $5$ est $a_{22}$ et $1$ est $a_{11}$. La seule valeur correcte est $4$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Identifier le format de $0_{3,2}$.**
La notation $0_{3,2}$ désigne la matrice nulle de format $3 \times 2$ : elle possède $3$ lignes et $2$ colonnes, et tous ses coefficients sont nuls.

**Étape 2 — Rappeler ce qu'est une matrice carrée.**
Une matrice est carrée lorsque son nombre de lignes est égal à son nombre de colonnes. Ici $3 \ne 2$, donc $0_{3,2}$ n'est pas carrée : c'est une matrice rectangulaire.

**Étape 3 — Conclure.**
L'affirmation est donc fausse. Seule la matrice nulle $0_{n,n}$ de format $n \times n$ est carrée.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Rappeler la définition d'une matrice diagonale.**
Une matrice carrée est diagonale si tous ses coefficients situés hors de la diagonale sont nuls. Ses coefficients diagonaux, eux, peuvent être nuls ou non nuls.

**Étape 2 — Examiner chaque proposition.**
A : $\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ est carrée et tous ses coefficients hors diagonale sont nuls : elle est diagonale. Vraie. B : $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ possède des coefficients non nuls hors diagonale : elle n'est pas diagonale. Fausse. C : $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2$ est diagonale. Vraie. D : $\begin{pmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 5 \end{pmatrix}$ est carrée et tous ses coefficients hors diagonale sont nuls : elle est diagonale, même si $a_{22}=0$. Vraie.

**Étape 3 — Conclure.**
Les matrices diagonales sont celles des propositions A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ », la proposition C : « $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 5 \end{pmatrix}$ ».`,
    r`**Étape 1 — Repérer les indices.**
Le coefficient $a_{23}$ correspond à $i=2$ et $j=3$. La matrice $A$ est de taille $3 \times 4$, donc $i$ varie de $1$ à $3$ et $j$ de $1$ à $4$ : la position $(2\,;\,3)$ existe bien.

**Étape 2 — Appliquer la formule $a_{ij}=2i-j$.**
En remplaçant $i$ par $2$ et $j$ par $3$, on obtient
$$a_{23}=2 \times 2 - 3 = 4 - 3 = 1.$$

**Étape 3 — Vérifier.**
Le coefficient de la ligne $2$ et de la colonne $3$ vaut bien $1$. On peut écrire toute la ligne $2$ : pour $j=1,2,3,4$, on obtient $3,2,1,0$.

> **Conclusion.** On a $a_{23}=\boxed{1}$.`,
    r`**Étape 1 — Déterminer les coefficients par ligne.**
La matrice $A$ est de taille $2 \times 3$, donc $i \in \{1,2\}$ et $j \in \{1,2,3\}$. Pour $i=1$ :
$$a_{11}=1+1=2, \quad a_{12}=1+2=3, \quad a_{13}=1+3=4.$$
Pour $i=2$ :
$$a_{21}=2+1=3, \quad a_{22}=2+2=4, \quad a_{23}=2+3=5.$$

**Étape 2 — Assembler la matrice.**
On obtient
$$A=\begin{pmatrix} 2 & 3 & 4 \\ 3 & 4 & 5 \end{pmatrix},$$
qui est bien de format $2 \times 3$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est de format $3 \times 2$ (indices inversés) ; la proposition B utilise le produit $ij$ au lieu de la somme ; la proposition C ne dépend pas de $i$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 2 & 3 & 4 \\ 3 & 4 & 5 \end{pmatrix}$ ».`,
    r`**Étape 1 — Comprendre la condition $i+j=5$.**
Les indices $i$ et $j$ varient de $1$ à $4$. Le coefficient $a_{ij}$ vaut $1$ exactement lorsque $i+j=5$, c'est-à-dire lorsque $j=5-i$.

**Étape 2 — Lister les positions concernées.**
Pour $i=1$, $j=4$ ; pour $i=2$, $j=3$ ; pour $i=3$, $j=2$ ; pour $i=4$, $j=1$. Il y a donc quatre coefficients égaux à $1$, situés sur l'anti-diagonale.

**Étape 3 — Calculer la somme.**
Tous les autres coefficients sont nuls, donc la somme de tous les coefficients de $A$ vaut
$$1+1+1+1=4.$$

> **Conclusion.** La somme de tous les coefficients de $A$ est $\boxed{4}$.`,
    r`**Étape 1 — Relier les coefficients non nuls à la diagonale.**
La matrice identité $I_n$ est la matrice diagonale de taille $n \times n$ dont tous les coefficients diagonaux valent $1$ et dont tous les coefficients hors de la diagonale valent $0$.

**Étape 2 — Compter les coefficients non nuls.**
Les seuls coefficients non nuls sont les $n$ coefficients diagonaux $a_{11}, a_{22}, \ldots, a_{nn}$, qui valent tous $1$. Il y a donc exactement $n$ coefficients non nuls.

**Étape 3 — Vérifier sur un petit exemple.**
Pour $n=3$, $I_3$ possède trois coefficients égaux à $1$ et six coefficients nuls, soit $3$ coefficients non nuls sur $9$. La formule donne bien $n$.

> **Conclusion.** La matrice $I_n$ possède $\boxed{n}$ coefficients non nuls.`,
    r`**Étape 1 — Vérifier la proposition A.**
La matrice nulle $0_{n,p}$ a tous ses coefficients nuls. Pour toute matrice $A$ de même taille, $A+0_{n,p}=A$ coefficient par coefficient : c'est bien l'élément neutre de l'addition. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : par convention, $\mathcal{M}_{n,n}(\mathbb{R})$ se note $\mathcal{M}_n(\mathbb{R})$. Vraie. C : une matrice colonne est une matrice de format $n \times 1$, c'est-à-dire à une seule colonne. Vraie.

**Étape 3 — Éliminer la proposition D.**
D : la matrice nulle $0_{n,n}$ est diagonale car tous ses coefficients hors de la diagonale sont nuls, et pourtant aucun de ses coefficients n'est non nul. L'affirmation est donc fausse. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La matrice nulle $0_{n,p}$ est l'élément neutre de l'addition. », la proposition B : « L'ensemble $\mathcal{M}_{n,n}(\mathbb{R})$ se note $\mathcal{M}_n(\mathbb{R})$. » et la proposition C : « Une matrice colonne est une matrice à une seule colonne. ».`,
    r`**Étape 1 — Analyser la parité de $i+j$.**
Le coefficient $a_{ij}=(-1)^{i+j}$ vaut $1$ lorsque l'entier $i+j$ est pair, et $-1$ lorsqu'il est impair.

**Étape 2 — Dresser le tableau pour $i,j \in \{1,2,3\}$.**
On obtient
$$A=\begin{pmatrix} 1 & -1 & 1 \\ -1 & 1 & -1 \\ 1 & -1 & 1 \end{pmatrix}.$$
Les coefficients égaux à $1$ sont ceux où $i$ et $j$ ont la même parité : les trois coefficients diagonaux et les deux coefficients $(1\,;\,3)$ et $(3\,;\,1)$.

**Étape 3 — Compter.**
Il y a donc $3+2=5$ coefficients égaux à $1$ (et $4$ coefficients égaux à $-1$, soit $9$ coefficients en tout).

> **Conclusion.** La matrice $A$ possède $\boxed{5}$ coefficients égaux à $1$.`,
    r`**Étape 1 — Remplir la diagonale.**
Pour $i=j$, la définition donne $a_{ij}=2$. On a donc $a_{11}=a_{22}=a_{33}=2$.

**Étape 2 — Remplir les coefficients situés sous la diagonale.**
Sous la diagonale, $i>j$. On a donc $a_{21}=1$, $a_{31}=1$ et $a_{32}=1$. Au-dessus de la diagonale, $i<j$, donc $a_{12}=a_{13}=a_{23}=0$.

**Étape 3 — Assembler et choisir.**
On obtient
$$A=\begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 1 & 2 \end{pmatrix}.$$
La proposition B est la matrice obtenue en échangeant $i>j$ et $i<j$, la proposition C est $2I_3$ et la proposition D remplace $2$ par $1$ sur la diagonale. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 1 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Traduire la condition $a_{ij}=0$.**
On a $a_{ij}=i+j-6$, donc $a_{ij}=0$ équivaut à $i+j=6$, c'est-à-dire $j=6-i$, avec $1 \le i \le 4$ et $1 \le j \le 4$.

**Étape 2 — Lister les couples $(i,j)$ solutions.**
Pour $i=1$, $j=5$ : impossible car $j \le 4$. Pour $i=2$, $j=4$ : valable. Pour $i=3$, $j=3$ : valable. Pour $i=4$, $j=2$ : valable. Pour $i$ plus grand, $j$ serait plus petit que $1$ ou $i$ sortirait de l'intervalle.

**Étape 3 — Compter.**
Les couples solutions sont $(2\,;\,4)$, $(3\,;\,3)$ et $(4\,;\,2)$, soit exactement $3$ coefficients nuls.

> **Conclusion.** La matrice $A$ possède $\boxed{3}$ coefficients nuls.`,
    r`**Étape 1 — Compter les coefficients diagonaux.**
Pour $i=j$, on a $a_{ij}=1$. Comme il y a $3$ valeurs de $i$ (de $1$ à $3$), les coefficients diagonaux contribuent pour
$$3 \times 1 = 3.$$

**Étape 2 — Compter les coefficients tels que $\lvert i-j \rvert=1$.**
Ces positions sont les couples voisins $(1\,;\,2)$, $(2\,;\,1)$, $(2\,;\,3)$ et $(3\,;\,2)$ : il y en a $4$, tous égaux à $2$. Leur contribution est
$$4 \times 2 = 8.$$

**Étape 3 — Additionner et vérifier.**
Les autres coefficients, tels que $(1\,;\,3)$ ou $(3\,;\,1)$, sont nuls. La somme totale vaut donc
$$3+8=11.$$
La matrice est
$$A=\begin{pmatrix} 1 & 2 & 0 \\ 2 & 1 & 2 \\ 0 & 2 & 1 \end{pmatrix},$$
dont la somme des coefficients est bien $1+2+0+2+1+2+0+2+1=11$.

> **Conclusion.** La somme de tous les coefficients de $A$ est $\boxed{11}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
A : la matrice identité $I_n$ est diagonale par définition, avec des $1$ sur la diagonale et des $0$ ailleurs. Vraie. B : la matrice nulle $0_{n,n}$ est carrée et tous ses coefficients hors de la diagonale sont nuls (ils sont tous nuls) : elle est donc diagonale. Vraie.

**Étape 2 — Vérifier la proposition C.**
C : $I_n$ possède exactement $n$ coefficients égaux à $1$, à savoir ses $n$ coefficients diagonaux. Tous les autres coefficients valent $0$. Vraie.

**Étape 3 — Éliminer la proposition D.**
D : une matrice ligne est une matrice de format $1 \times p$, donc à une seule ligne et à $p$ colonnes. Elle possède une seule ligne, pas une seule colonne : l'affirmation est fausse. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La matrice identité $I_n$ est une matrice diagonale. », la proposition B : « La matrice nulle $0_{n,n}$ est une matrice diagonale. » et la proposition C : « Pour tout entier $n \ge 1$, la matrice $I_n$ possède exactement $n$ coefficients égaux à $1$. ».`,
    r`**Étape 1 — Calculer les coefficients ligne par ligne.**
Pour $i=1$, $1^j=1$ pour tout $j$, donc la première ligne est $(1\,;\,1\,;\,1)$, de somme $3$.
Pour $i=2$, on a $2^1=2$, $2^2=4$, $2^3=8$, donc la deuxième ligne est $(2\,;\,4\,;\,8)$, de somme $2+4+8=14$.
Pour $i=3$, on a $3^1=3$, $3^2=9$, $3^3=27$, donc la troisième ligne est $(3\,;\,9\,;\,27)$, de somme $3+9+27=39$.

**Étape 2 — Écrire la matrice et additionner.**
On obtient
$$A=\begin{pmatrix} 1 & 1 & 1 \\ 2 & 4 & 8 \\ 3 & 9 & 27 \end{pmatrix}.$$
La somme de tous les coefficients est donc
$$3+14+39=56.$$

**Étape 3 — Vérifier.**
En additionnant directement tous les coefficients : $1+1+1+2+4+8+3+9+27=56$. Le résultat est cohérent.

> **Conclusion.** La somme de tous les coefficients de $A$ est $\boxed{56}$.`,
  ],
  "exp-matrices-p1-s1": [
    r`**Étape 1 — Rappeler la règle d'égalité.**
Deux matrices sont égales si et seulement si elles ont la même taille et le même coefficient en chaque position. Ici $A$ et $B$ sont toutes deux de taille $2 \times 2$ : il reste à comparer les coefficients position par position.

**Étape 2 — Comparer les coefficients.**
On a $a_{11}=1=b_{11}$, $a_{22}=4=b_{22}$, $a_{21}=3=b_{21}$. En revanche, en position $(1\,;\,2)$, on lit $a_{12}=2$ alors que $b_{12}=3$. Donc $a_{12} \ne b_{12}$.

**Étape 3 — Conclure.**
Les deux matrices contiennent les mêmes nombres, mais ils ne sont pas rangés aux mêmes endroits. Elles ne sont pas égales.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler la définition.**
Deux matrices $A=(a_{ij})$ et $B=(b_{ij})$ de même taille $n \times p$ sont égales si et seulement si $a_{ij}=b_{ij}$ pour tout $i \in \{1,\ldots,n\}$ et tout $j \in \{1,\ldots,p\}$.

**Étape 2 — Analyser les autres propositions.**
Avoir le même nombre total de coefficients ne suffit pas : $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$ ont pourtant quatre coefficients chacune sans être égales. Des coefficients diagonaux égaux ne suffisent pas non plus, car les coefficients hors diagonale doivent aussi coïncider. Enfin, avoir la même taille ne garantit rien sur les valeurs.

**Étape 3 — Conclure.**
La seule formulation correcte est la proposition A : même taille et même coefficient en chaque position.

> **Conclusion.** La bonne réponse est la proposition A : « Elles ont la même taille et le même coefficient en chaque position. ».`,
    r`**Étape 1 — Écrire la condition d'égalité.**
Les matrices $A$ et $B$ sont toutes deux de taille $2 \times 2$. Elles sont égales si et seulement si leurs quatre coefficients coïncident position par position.

**Étape 2 — Comparer les coefficients.**
On lit $a_{11}=2=b_{11}$, $a_{21}=5=b_{21}$, $a_{22}=7=b_{22}$. En position $(1\,;\,2)$, l'égalité impose
$$a_{12}=b_{12},$$
c'est-à-dire $x=3$.

**Étape 3 — Vérifier.**
Pour $x=3$, la matrice $A$ devient $\begin{pmatrix} 2 & 3 \\ 5 & 7 \end{pmatrix}$, qui est exactement $B$.

> **Conclusion.** La valeur cherchée est $x=\boxed{3}$.`,
    r`**Étape 1 — Rappeler la condition de taille.**
Pour que deux matrices soient égales, il faut d'abord qu'elles aient la même taille, c'est-à-dire le même nombre de lignes et le même nombre de colonnes.

**Étape 2 — Appliquer aux tailles différentes.**
Une matrice $2 \times 3$ et une matrice $3 \times 2$ n'ont pas le même format : la première a $2$ lignes et $3$ colonnes, la seconde $3$ lignes et $2$ colonnes. Même si elles contiennent les mêmes six nombres, la comparaison position par position n'a pas de sens entre des tableaux de formats différents.

**Étape 3 — Conclure.**
Deux matrices de tailles différentes ne sont jamais égales. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire l'égalité $A=B$.**
Les deux matrices sont de taille $2 \times 2$. L'égalité $A=B$ équivaut à l'égalité de chacun des quatre coefficients en position.

**Étape 2 — Identifier $a$ et $b$.**
En position $(1\,;\,1)$ : $a=3$. En position $(2\,;\,2)$ : $b=-2$. Les positions $(1\,;\,2)$ et $(2\,;\,1)$ donnent respectivement $1=1$ et $0=0$, ce qui est bien vérifié.

**Étape 3 — Calculer la somme.**
On obtient
$$a+b=3+(-2)=1.$$

> **Conclusion.** On a $a+b=\boxed{1}$.`,
    r`**Étape 1 — Écrire les deux conditions.**
Les matrices $\begin{pmatrix} x+1 & 2 \\ 3 & y-1 \end{pmatrix}$ et $\begin{pmatrix} 4 & 2 \\ 3 & 5 \end{pmatrix}$ sont de même taille $2 \times 2$. Leur égalité impose quatre conditions, dont deux sont automatiquement vérifiées : $2=2$ et $3=3$.

**Étape 2 — Résoudre les deux équations restantes.**
En position $(1\,;\,1)$ : $x+1=4$, donc $x=3$. En position $(2\,;\,2)$ : $y-1=5$, donc $y=6$.

**Étape 3 — Vérifier et choisir.**
Pour $x=3$ et $y=6$, la première matrice vaut $\begin{pmatrix} 4 & 2 \\ 3 & 5 \end{pmatrix}$, égale à la seconde. C'est la proposition B. Les propositions A, C et D donnent au moins un coefficient diagonal différent.

> **Conclusion.** La bonne réponse est la proposition B : « $x=3$ et $y=6$ ».`,
    r`**Étape 1 — Traduire l'égalité en système.**
Les deux matrices sont de taille $2 \times 2$. En comparant position par position :
- position $(1\,;\,1)$ : $x+y=7$ ;
- position $(2\,;\,2)$ : $x-y=1$.
Les deux autres positions donnent $1=1$ et $2=2$, qui sont vérifiées.

**Étape 2 — Résoudre le système.**
En additionnant les deux équations, $2x=8$, donc $x=4$. En reportant dans $x+y=7$, on obtient $y=3$.

**Étape 3 — Vérifier.**
On a $x+y=4+3=7$ et $x-y=4-3=1$. La matrice $A$ vaut alors $\begin{pmatrix} 7 & 1 \\ 2 & 1 \end{pmatrix}=B$.

> **Conclusion.** La valeur cherchée est $x=\boxed{4}$.`,
    r`**Étape 1 — Rappeler la définition.**
Deux matrices $A$ et $B$ sont égales lorsqu'elles ont la même taille et le même coefficient en chaque position. La condition sur la taille est donc une partie intégrante de la définition.

**Étape 2 — Justifier l'affirmation.**
Si $A=B$, alors $A$ et $B$ ont le même nombre de lignes et le même nombre de colonnes : elles ont bien le même format. Par exemple, deux matrices $2 \times 3$ égales sont toutes deux de format $2 \times 3$.

**Étape 3 — Conclure.**
L'affirmation est vraie : l'égalité entraîne toujours l'égalité des formats.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Examiner le premier couple.**
$\begin{pmatrix} 1 & 2 & 3 \end{pmatrix}$ est une matrice ligne de format $1 \times 3$, tandis que $\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ est une matrice colonne de format $3 \times 1$. Les tailles diffèrent : ces matrices ne sont pas égales.

**Étape 2 — Examiner les deuxième et troisième couples.**
$I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : les deux matrices sont de taille $2 \times 2$ et ont les mêmes coefficients en chaque position. Elles sont égales. En revanche, $0_{2,3}$ et $0_{3,2}$ ont des formats différents ($2 \times 3$ et $3 \times 2$) : elles ne sont pas égales.

**Étape 3 — Examiner le quatrième couple.**
$\frac{1}{2}=0{,}5$, donc $\begin{pmatrix} \frac{1}{2} & 3 \\ 0 & -1 \end{pmatrix}$ et $\begin{pmatrix} 0{,}5 & 3 \\ 0 & -1 \end{pmatrix}$ ont exactement les mêmes coefficients en chaque position : elles sont égales. Les couples corrects sont donc les deuxième et quatrième propositions.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $I_2$ et $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} \frac{1}{2} & 3 \\ 0 & -1 \end{pmatrix}$ et $\begin{pmatrix} 0{,}5 & 3 \\ 0 & -1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Comparer les coefficients connus.**
Les deux matrices sont de taille $2 \times 2$. Les coefficients des positions $(1\,;\,1)$, $(2\,;\,1)$ et $(2\,;\,2)$ sont déjà égaux : $1=1$, $3=3$ et $2=2$.

**Étape 2 — Écrire la condition sur $x$.**
En position $(1\,;\,2)$, l'égalité impose
$$x^2=4.$$
Les solutions réelles de cette équation sont $x=2$ et $x=-2$.

**Étape 3 — Tenir compte de la condition $x>0$.**
L'énoncé précise que $x$ est strictement positif, donc on élimine $x=-2$. La seule solution acceptable est $x=2$.

> **Conclusion.** La valeur cherchée est $x=\boxed{2}$.`,
    r`**Étape 1 — Écrire le système issu de l'égalité.**
Les matrices $A$ et $B$ sont de taille $2 \times 2$. En comparant les coefficients position par position :
$$\begin{cases} a+b=7 \\ a-b=1 \\ 2a+b=11 \end{cases}$$
La quatrième position donne $1=1$, qui est vérifiée.

**Étape 2 — Résoudre les deux premières équations.**
En additionnant $a+b=7$ et $a-b=1$, on obtient $2a=8$, donc $a=4$. Puis $b=7-a=3$.

**Étape 3 — Vérifier la troisième équation.**
On a $2a+b=2 \times 4+3=8+3=11$, ce qui confirme les valeurs trouvées. Le coefficient demandé est $b=3$.

> **Conclusion.** La valeur cherchée est $b=\boxed{3}$.`,
    r`**Étape 1 — Comparer les matrices position par position.**
Les matrices $A$ et $B$ sont toutes deux de taille $2 \times 3$. L'égalité $A=B$ donne six conditions :
$$x=1,\quad 2=2,\quad y+1=4,\quad 0=0,\quad z=-3,\quad 5=5.$$

**Étape 2 — Résoudre chaque équation.**
On lit directement $x=1$ et $z=-3$. Pour $y$, l'équation $y+1=4$ donne $y=3$.

**Étape 3 — Calculer la somme demandée.**
Ainsi
$$x+y+z=1+3+(-3)=1.$$
On vérifie que la matrice $A$ vaut alors $\begin{pmatrix} 1 & 2 & 4 \\ 0 & -3 & 5 \end{pmatrix}=B$.

> **Conclusion.** On a $x+y+z=\boxed{1}$.`,
    r`**Étape 1 — Écrire les conditions d'égalité.**
Les deux matrices sont de taille $2 \times 2$. L'égalité impose
$$x^2=4, \qquad 1=1, \qquad 0=0, \qquad x=2.$$

**Étape 2 — Résoudre en tenant compte de toutes les conditions.**
L'équation $x^2=4$ donne $x=2$ ou $x=-2$. Mais la condition $x=2$, lue sur la position $(2\,;\,2)$, élimine $x=-2$. La seule valeur possible est donc $x=2$.

**Étape 3 — Vérifier et choisir.**
Pour $x=2$, la matrice $\begin{pmatrix} x^2 & 1 \\ 0 & x \end{pmatrix}$ vaut $\begin{pmatrix} 4 & 1 \\ 0 & 2 \end{pmatrix}$, ce qui convient. La proposition C est donc la bonne ; A oublie la condition sur la position $(2\,;\,2)$, B oublie le signe imposé par $x=2$ et D est fausse puisque $x=2$ convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2$ uniquement ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A=B$, alors par définition $A$ et $B$ ont la même taille. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : deux matrices de même taille ne sont pas forcément égales ; par exemple $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ sont de taille $2 \times 2$ mais différentes. B est fausse. D : deux matrices peuvent avoir le même nombre de coefficients sans être égales, par exemple $\begin{pmatrix} 1 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 1 \end{pmatrix}$, ou même sans avoir la même taille comme $0_{2,3}$ et $0_{3,2}$. D est fausse.

**Étape 3 — Vérifier la proposition C.**
C : si $A=B$, alors $a_{ij}=b_{ij}$ pour tous $i,j$. En particulier, pour $i=j$, on obtient $a_{ii}=b_{ii}$ pour tout indice diagonal $i$. C est vraie. Les seules propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux matrices égales ont nécessairement la même taille. » et la proposition C : « Si $A=B$, alors pour tout indice $i$, les coefficients diagonaux $a_{ii}$ et $b_{ii}$ sont égaux. ».`,
    r`**Étape 1 — Traduire la condition $A=B$.**
La matrice $A$ est de taille $2 \times 2$. Pour qu'une matrice $B$ de taille $2 \times 2$ vérifie $B=A$, il faut et il suffit que ses quatre coefficients soient égaux à ceux de $A$, position par position.

**Étape 2 — Déterminer $B$.**
On doit donc avoir
$$B=\begin{pmatrix} 3 & -1 \\ 2 & 5 \end{pmatrix}.$$
Tous les coefficients de $B$ sont ainsi imposés par $A$ : il n'y a aucun choix.

**Étape 3 — Compter.**
Il existe donc une seule matrice $B$ de taille $2 \times 2$ telle que $A=B$.

> **Conclusion.** Il existe $\boxed{1}$ matrice $B$ de taille $2 \times 2$ vérifiant $A=B$.`,
    r`**Étape 1 — Écrire l'égalité $A=B$.**
Les matrices $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ et $B=\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ ont la même taille $2 \times 2$. L'égalité $A=B$ équivaut à
$$a=a, \qquad b=c, \qquad c=b, \qquad d=d.$$

**Étape 2 — Simplifier les conditions.**
Les conditions $a=a$ et $d=d$ sont toujours vraies. Les conditions $b=c$ et $c=b$ sont équivalentes et donnent la seule condition $b=c$. Les réels $a$ et $d$ peuvent donc être quelconques.

**Étape 3 — Choisir la proposition.**
La condition nécessaire et suffisante est $b=c$, ce qui correspond à la proposition D. La proposition A est insuffisante, la proposition B ajoute une condition inutile sur $a$ et $d$, et la proposition C est trop restrictive.

> **Conclusion.** La bonne réponse est la proposition D : « $b=c$ ».`,
    r`**Étape 1 — Traduire l'égalité en système.**
Les deux matrices sont de taille $2 \times 2$. En comparant position par position :
$$x+y=5, \qquad y+z=7, \qquad z+x=6, \qquad x+y+z=9.$$

**Étape 2 — Résoudre le système.**
En additionnant les trois premières équations, on obtient $2(x+y+z)=5+7+6=18$, donc $x+y+z=9$, ce qui est cohérent avec la quatrième équation. On en déduit :
$$z=9-(x+y)=9-5=4, \qquad x=9-(y+z)=9-7=2, \qquad y=9-(z+x)=9-6=3.$$

**Étape 3 — Calculer le produit et vérifier.**
On a $xyz=2 \times 3 \times 4=24$. Vérification : $x+y=5$, $y+z=7$, $z+x=6$ et $x+y+z=9$.

> **Conclusion.** Le produit cherché est $xyz=\boxed{24}$.`,
    r`**Étape 1 — Écrire la condition d'égalité.**
Les matrices $A$ et $B$ sont de taille $2 \times 2$. Les coefficients des positions $(1\,;\,1)$, $(1\,;\,2)$ et $(2\,;\,2)$ sont déjà les mêmes : $a=a$, $2=2$ et $5=5$.

**Étape 2 — Comparer la position $(2\,;\,1)$.**
Il reste à imposer l'égalité des coefficients de la deuxième ligne, première colonne :
$$a+b=3a-1.$$

**Étape 3 — Isoler $b$.**
En retranchant $a$ aux deux membres, on obtient
$$b=3a-1-a=2a-1.$$
Ainsi, pour tout réel $a$, les matrices sont égales si et seulement si $b=2a-1$.

> **Conclusion.** La condition d'égalité est $\boxed{b=2a-1}$.`,
    r`**Étape 1 — Examiner la proposition A.**
Les matrices $\begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ -1 & 3 \end{pmatrix}$ contiennent les mêmes nombres, mais le coefficient de position $(1\,;\,2)$ vaut $-1$ dans la première et $0$ dans la seconde. Elles ne sont pas égales. A est fausse.

**Étape 2 — Examiner les propositions B et C.**
B : $0_{3,2}$ est la matrice nulle de format $3 \times 2$, et la matrice écrite possède $3$ lignes et $2$ colonnes avec tous ses coefficients nuls : c'est exactement $0_{3,2}$. Elles sont égales, B est vraie. C : $0_{2,3}$ est de format $2 \times 3$ et $0_{3,2}$ de format $3 \times 2$ : elles ne sont pas égales, même si tous leurs coefficients sont nuls. C est fausse.

**Étape 3 — Examiner la proposition D.**
D : les deux matrices sont de taille $2 \times 2$ et $\frac{3}{4}=0{,}75$. Leurs quatre coefficients coïncident en chaque position : elles sont égales. D est vraie. Les propositions correctes sont donc B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $0_{3,2}$ et $\begin{pmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} \frac{3}{4} & -2 \\ 5 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0{,}75 & -2 \\ 5 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire les conditions issues de l'égalité.**
Les matrices $M$ et $N$ sont de taille $2 \times 2$. L'égalité $M=N$ donne
$$x+y=3, \qquad x-y=1, \qquad xy=2, \qquad x^2+y^2=5.$$

**Étape 2 — Résoudre avec les deux premières équations.**
En additionnant $x+y=3$ et $x-y=1$, on obtient $2x=4$, donc $x=2$. Puis $y=3-x=1$. La condition $x>y$ est bien vérifiée puisque $2>1$.

**Étape 3 — Vérifier les deux autres conditions.**
On calcule $xy=2 \times 1=2$ et $x^2+y^2=2^2+1^2=4+1=5$. Les deux dernières équations sont donc satisfaites. La solution $(x\,;\,y)=(2\,;\,1)$ est la seule, et la valeur de $x$ est $2$.

> **Conclusion.** La valeur cherchée est $x=\boxed{2}$.`,
  ],
  "exp-matrices-p1-s2": [
    r`**Étape 1 — Vérifier que l'addition est définie.**
Les matrices $A$ et $B$ sont toutes deux de taille $2 \times 2$ : l'addition $A+B$ est donc définie et se fait coefficient par coefficient, position par position.

**Étape 2 — Calculer les quatre coefficients.**
$$A+B=\begin{pmatrix} 2+1 & -1+5 \\ 3+0 & 4+(-2) \end{pmatrix}=\begin{pmatrix} 3 & 4 \\ 3 & 2 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $A-B$ (on a soustrait au lieu d'additionner), la proposition C est le produit terme à terme, qui n'est pas l'addition, et la proposition D comporte une erreur de signe au coefficient $(2\,;\,2)$ : $4+(-2)=2$ et non $6$. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 3 & 4 \\ 3 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Appliquer la définition de $\lambda A$.**
Pour un réel $\lambda$ et une matrice $A=(a_{ij})$, la matrice $\lambda A$ a pour coefficient $(\lambda A)_{ij}=\lambda a_{ij}$ : on multiplie chaque coefficient de $A$ par $\lambda$.

**Étape 2 — Calculer la matrice $3A$.**
Ici $\lambda=3$, donc
$$3A=3\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}=\begin{pmatrix} 3 & 6 \\ 9 & 12 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient de position $(1\,;\,2)$ est le produit $3 \times 2=6$. Ce n'est pas $3 \times 4$ : le coefficient $4$ est en position $(2\,;\,2)$.

> **Conclusion.** Le coefficient de position $(1\,;\,2)$ de $3A$ est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la condition de l'addition.**
L'addition $A+B$ n'est définie que si $A$ et $B$ ont le même format $n \times p$ : on additionne alors les coefficients placés à la même position.

**Étape 2 — Expliquer ce qui se passe pour des formats différents.**
Si $A$ est par exemple de taille $2 \times 3$ et $B$ de taille $3 \times 2$, les positions $(i\,;\,j)$ ne correspondent pas aux mêmes emplacements et certains coefficients n'ont pas de vis-à-vis. L'écriture $A+B$ n'a donc aucun sens.

**Étape 3 — Conclure.**
On ne peut additionner que deux matrices de même taille. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Se rappeler la définition de la différence.**
On a $A-B=A+(-1)B$. Le coefficient de position $(i\,;\,j)$ de $A-B$ est donc $a_{ij}-b_{ij}$.

**Étape 2 — Repérer les coefficients utiles.**
En position $(1\,;\,2)$, on lit $a_{12}=-2$ dans la première ligne de $A$ et $b_{12}=2$ dans la première ligne de $B$.

**Étape 3 — Calculer.**
On obtient
$$(A-B)_{12}=a_{12}-b_{12}=-2-2=-4.$$
La matrice complète vaut $A-B=\begin{pmatrix} 8 & -4 \\ -4 & 8 \end{pmatrix}$.

> **Conclusion.** Le coefficient de position $(1\,;\,2)$ de $A-B$ est $\boxed{-4}$.`,
    r`**Étape 1 — Rappeler la définition de l'opposée.**
L'opposée de $A$ est la matrice $(-1)A$ : on change le signe de chaque coefficient de $A$. Elle est aussi l'unique matrice telle que $A+(-A)=0$.

**Étape 2 — Calculer $-A$.**
Pour $A=\begin{pmatrix} 2 & -5 \\ 0 & 3 \end{pmatrix}$,
$$-A=\begin{pmatrix} -2 & 5 \\ 0 & -3 \end{pmatrix}.$$

**Étape 3 — Vérifier et choisir.**
On a bien $A+(-A)=\begin{pmatrix} 2-2 & -5+5 \\ 0+0 & 3-3 \end{pmatrix}=0_{2,2}$. La proposition A est correcte ; B oublie de changer le signe de $-5$, C est $A$ elle-même et D oublie de changer le signe du $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} -2 & 5 \\ 0 & -3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $2A$.**
On multiplie chaque coefficient de $A=\begin{pmatrix} 1 & -2 \\ 3 & 0 \end{pmatrix}$ par $2$ :
$$2A=\begin{pmatrix} 2 & -4 \\ 6 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $2A-B$.**
On retranche coefficient par coefficient la matrice $B=\begin{pmatrix} 3 & 1 \\ -1 & 4 \end{pmatrix}$ :
$$2A-B=\begin{pmatrix} 2-3 & -4-1 \\ 6-(-1) & 0-4 \end{pmatrix}=\begin{pmatrix} -1 & -5 \\ 7 & -4 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $A+B$, la proposition B comporte une erreur de signe au dernier coefficient ($0-4=-4$ et non $4$), et la proposition C est $2A+B$. Seule la proposition D correspond au calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} -1 & -5 \\ 7 & -4 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $3A$ et $2B$.**
On a
$$3A=\begin{pmatrix} 6 & 3 \\ -3 & 9 \end{pmatrix}, \qquad 2B=\begin{pmatrix} 0 & -4 \\ 8 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer la différence $3A-2B$.**
On soustrait terme à terme :
$$3A-2B=\begin{pmatrix} 6-0 & 3-(-4) \\ -3-8 & 9-2 \end{pmatrix}=\begin{pmatrix} 6 & 7 \\ -11 & 7 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient de position $(2\,;\,1)$ est celui de la deuxième ligne et de la première colonne : il vaut $-3-8=-11$.

> **Conclusion.** Le coefficient de position $(2\,;\,1)$ de $3A-2B$ est $\boxed{-11}$.`,
    r`**Étape 1 — Écrire les coefficients de $A+B$ et $B+A$.**
Soient $A=(a_{ij})$ et $B=(b_{ij})$ deux matrices de même taille $n \times p$. Pour tous indices $i$ et $j$,
$$(A+B)_{ij}=a_{ij}+b_{ij}, \qquad (B+A)_{ij}=b_{ij}+a_{ij}.$$

**Étape 2 — Utiliser la commutativité de l'addition des réels.**
Pour tous réels $a_{ij}$ et $b_{ij}$, on a $a_{ij}+b_{ij}=b_{ij}+a_{ij}$. Donc les matrices $A+B$ et $B+A$ ont la même taille et le même coefficient en chaque position : elles sont égales.

**Étape 3 — Conclure.**
L'addition des matrices est commutative. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la distributivité.**
A : pour tout coefficient $(i\,;\,j)$, $\lambda(A+B)$ a pour coefficient $\lambda(a_{ij}+b_{ij})=\lambda a_{ij}+\lambda b_{ij}$, qui est aussi le coefficient de $\lambda A+\lambda B$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $(\lambda+\mu)A$ a pour coefficient $(\lambda+\mu)a_{ij}=\lambda a_{ij}+\mu a_{ij}$, égal à celui de $\lambda A+\mu A$. Vraie. C : si $A+B=0$, alors pour tout $(i\,;\,j)$, $a_{ij}+b_{ij}=0$, donc $b_{ij}=-a_{ij}$ : on a $B=-A$. Vraie.

**Étape 3 — Éliminer la proposition D.**
D : en général $A-B$ et $B-A$ ne sont pas égales, car $a_{ij}-b_{ij}$ est l'opposé de $b_{ij}-a_{ij}$. Par exemple pour $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=0_2$, $A-B=A$ tandis que $B-A=-A \ne A$. D est fausse. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lambda(A+B)=\lambda A+\lambda B$ », la proposition B : « $(\lambda+\mu)A=\lambda A+\mu A$ » et la proposition C : « Si $A+B=0$, alors $B=-A$. ».`,
    r`**Étape 1 — Isoler $B$.**
L'égalité $A+B=C$ donne, en ajoutant $-A$ aux deux membres,
$$B=C-A.$$
Cette opération est licite car $A$, $B$ et $C$ ont toutes le même format $2 \times 2$.

**Étape 2 — Calculer le coefficient $(2\,;\,1)$ de $B$.**
On a $c_{21}=8$ et $a_{21}=3$, donc
$$b_{21}=c_{21}-a_{21}=8-3=5.$$

**Étape 3 — Vérifier avec la matrice complète.**
On obtient $B=\begin{pmatrix} 3 & 4 \\ 5 & 6 \end{pmatrix}$. Alors $A+B=\begin{pmatrix} 1+3 & 2+4 \\ 3+5 & 4+6 \end{pmatrix}=\begin{pmatrix} 4 & 6 \\ 8 & 10 \end{pmatrix}=C$.

> **Conclusion.** Le coefficient de position $(2\,;\,1)$ de $B$ est $\boxed{5}$.`,
    r`**Étape 1 — Isoler $X$.**
De l'égalité $2X-A=B$, on tire $2X=A+B$, puis, en multipliant par $\frac{1}{2}$,
$$X=\frac{1}{2}(A+B).$$

**Étape 2 — Calculer $A+B$ puis $X$.**
On a
$$A+B=\begin{pmatrix} 1+5 & 3+(-1) \\ -1+7 & 5+1 \end{pmatrix}=\begin{pmatrix} 6 & 2 \\ 6 & 6 \end{pmatrix},$$
donc
$$X=\frac{1}{2}\begin{pmatrix} 6 & 2 \\ 6 & 6 \end{pmatrix}=\begin{pmatrix} 3 & 1 \\ 3 & 3 \end{pmatrix}.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
On calcule $2X-A=\begin{pmatrix} 6 & 2 \\ 6 & 6 \end{pmatrix}-\begin{pmatrix} 1 & 3 \\ -1 & 5 \end{pmatrix}=\begin{pmatrix} 5 & -1 \\ 7 & 1 \end{pmatrix}=B$. La proposition A est $A+B$, la proposition B est $\frac{1}{2}(B-A)$ et la proposition D comporte deux coefficients erronés. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 3 & 1 \\ 3 & 3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $a_{23}$ et $b_{23}$.**
Pour $i=2$ et $j=3$ :
$$a_{23}=i+j=2+3=5, \qquad b_{23}=2i-j=2 \times 2-3=4-3=1.$$

**Étape 2 — Appliquer la combinaison $3A-2B$.**
Le coefficient de position $(2\,;\,3)$ de $3A-2B$ est
$$3a_{23}-2b_{23}=3 \times 5-2 \times 1=15-2=13.$$

**Étape 3 — Vérifier.**
La matrice $A$ a pour deuxième ligne $(3\,;\,4\,;\,5)$ et $B$ a pour deuxième ligne $(-1\,;\,0\,;\,1)$. Donc $3A-2B$ a pour deuxième ligne $(9+2\,;\,12\,;\,15-2)=(11\,;\,12\,;\,13)$, dont le troisième coefficient est bien $13$.

> **Conclusion.** Le coefficient de position $(2\,;\,3)$ de $3A-2B$ est $\boxed{13}$.`,
    r`**Étape 1 — Écrire l'égalité coefficient par coefficient.**
La matrice $2A$ a pour coefficient $2a_{ij}$ en position $(i\,;\,j)$. L'égalité $2A=0_{2,2}$ signifie donc que $2a_{ij}=0$ pour tous $i,j \in \{1,2\}$.

**Étape 2 — Diviser par $2$.**
Dans $\mathbb{R}$, $2a_{ij}=0$ entraîne $a_{ij}=0$. Ainsi les quatre coefficients de $A$ sont nuls, donc $A=0_{2,2}$.

**Étape 3 — Conclure.**
L'affirmation est vraie. Plus généralement, pour tout réel $\lambda \ne 0$, $\lambda A=0$ entraîne $A=0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la condition pour additionner ou combiner.**
Une somme $A+B$ ou une combinaison $\lambda A+\mu C$ n'est définie que si toutes les matrices concernées ont le même format. Ici $A$ et $C$ sont de format $2 \times 3$, tandis que $B$ est de format $3 \times 2$.

**Étape 2 — Examiner chaque opération.**
A : $A+B$ met en jeu $2 \times 3$ et $3 \times 2$, formats différents : non définie. B : $A+C$ additionne deux matrices $2 \times 3$ : définie. C : $2A-3C$ combine deux matrices $2 \times 3$ : définie. D : $A-B$ met en jeu $2 \times 3$ et $3 \times 2$ : non définie.

**Étape 3 — Conclure.**
Les seules opérations définies sont $A+C$ et $2A-3C$, soit les propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $A+C$ » et la proposition C : « $2A-3C$ ».`,
    r`**Étape 1 — Calculer $A+\lambda B$ coefficient par coefficient.**
On a
$$A+\lambda B=\begin{pmatrix} 2+\lambda & -1+4\lambda \\ -2\lambda & 3+\lambda \end{pmatrix}.$$
Cette matrice doit être égale à $\begin{pmatrix} 4 & 7 \\ -4 & 5 \end{pmatrix}$.

**Étape 2 — Résoudre la première équation.**
En position $(1\,;\,1)$ : $2+\lambda=4$, donc $\lambda=2$.

**Étape 3 — Vérifier les trois autres coefficients.**
Pour $\lambda=2$ :
$$-1+4\lambda=-1+8=7, \qquad -2\lambda=-4, \qquad 3+\lambda=5.$$
Toutes les égalités sont satisfaites. Le réel cherché est donc $\lambda=2$.

> **Conclusion.** Le réel vérifiant l'égalité est $\lambda=\boxed{2}$.`,
    r`**Étape 1 — Calculer les coefficients de $A$.**
Pour $a_{ij}=i-j$ avec $1 \le i,j \le 2$ :
$$A=\begin{pmatrix} 1-1 & 1-2 \\ 2-1 & 2-2 \end{pmatrix}=\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer les coefficients de $B$.**
Pour $b_{ij}=i+j$ :
$$B=\begin{pmatrix} 1+1 & 1+2 \\ 2+1 & 2+2 \end{pmatrix}=\begin{pmatrix} 2 & 3 \\ 3 & 4 \end{pmatrix}.$$

**Étape 3 — Additionner et choisir.**
On obtient
$$A+B=\begin{pmatrix} 0+2 & -1+3 \\ 1+3 & 0+4 \end{pmatrix}=\begin{pmatrix} 2 & 2 \\ 4 & 4 \end{pmatrix}.$$
La proposition B est correcte ; A et D inversent ou échangent des coefficients, C est $A$ seule.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 2 & 2 \\ 4 & 4 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $a_{23}$ et $b_{23}$.**
Pour $i=2$ et $j=3$ :
$$a_{23}=2+3-1=4, \qquad b_{23}=2-3=-1.$$

**Étape 2 — Calculer le coefficient de $2A-B$.**
Le coefficient de position $(2\,;\,3)$ de $2A-B$ vaut
$$2a_{23}-b_{23}=2 \times 4-(-1)=8+1=9.$$

**Étape 3 — Vérifier.**
La ligne $2$ de $A$ est $(2\,;\,3\,;\,4)$ et celle de $B$ est $(1\,;\,0\,;\,-1)$. Donc la ligne $2$ de $2A-B$ est $(4-1\,;\,6-0\,;\,8-(-1))=(3\,;\,6\,;\,9)$, dont le troisième coefficient est bien $9$.

> **Conclusion.** Le coefficient de position $(2\,;\,3)$ de $2A-B$ est $\boxed{9}$.`,
    r`**Étape 1 — Calculer la matrice $A+B$.**
On additionne terme à terme :
$$A+B=\begin{pmatrix} x+1 & 1+(-1) \\ 2+0 & 3+2 \end{pmatrix}=\begin{pmatrix} x+1 & 0 \\ 2 & 5 \end{pmatrix}.$$

**Étape 2 — Additionner tous les coefficients.**
La somme de tous les coefficients de $A+B$ est
$$(x+1)+0+2+5=x+8.$$

**Étape 3 — Vérifier.**
En regroupant les termes constants : $1+0+2+5=8$, et le seul terme dépendant de $x$ est $x$. L'expression obtenue est donc bien $x+8$.

> **Conclusion.** La somme de tous les coefficients de $A+B$ est $\boxed{x+8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en général $A-B \ne B-A$. Par exemple, avec $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=0_2$, on a $A-B=A$ et $B-A=-A$, qui sont différentes. A est fausse.

**Étape 2 — Vérifier les propositions B et C.**
B : pour tout coefficient $(i\,;\,j)$, $(\lambda\mu)A$ a pour coefficient $(\lambda\mu)a_{ij}=\lambda(\mu a_{ij})$, qui est aussi le coefficient de $\lambda(\mu A)$. Vraie. C : la matrice nulle vérifie $A+0_{n,p}=A$ pour toute matrice $A$ de format $n \times p$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : la différence $A-B$ n'a de sens que si $A$ et $B$ ont le même format, car on doit comparer les coefficients position par position. Si les tailles diffèrent, $A-B$ n'est pas définie. Vraie. Les propositions vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour toute matrice $A$ et tous réels $\lambda$ et $\mu$, $(\lambda\mu)A=\lambda(\mu A)$. », la proposition C : « La matrice nulle $0_{n,p}$ est l'élément neutre de l'addition. » et la proposition D : « Si $A$ et $B$ n'ont pas la même taille, la matrice $A-B$ n'est pas définie. ».`,
    r`**Étape 1 — Écrire la matrice $A+\lambda B$.**
On a
$$A+\lambda B=\begin{pmatrix} 1+2\lambda & 2-\lambda \\ 3 & 4+\lambda \end{pmatrix}.$$

**Étape 2 — Imposer que les coefficients hors diagonale soient nuls.**
Pour que cette matrice soit diagonale, il faut que les deux coefficients situés hors de la diagonale soient nuls :
$$2-\lambda=0 \qquad\text{et}\qquad 3=0.$$
La première équation donne $\lambda=2$, mais la seconde, $3=0$, est impossible quelle que soit la valeur de $\lambda$.

**Étape 3 — Conclure.**
Aucun réel $\lambda$ ne permet d'annuler simultanément les deux coefficients hors diagonale : la matrice $A+\lambda B$ n'est jamais diagonale.

> **Conclusion.** La réponse est « non ».`,
  ],
  "exp-matrices-p2-s0": [
    r`**Étape 1 — Identifier la ligne et la colonne.**
Le coefficient $(1\,;\,2)$ de $AB$ se calcule avec la ligne $1$ de $A$, soit $\begin{pmatrix} 1 & 2 \end{pmatrix}$, et la colonne $2$ de $B$, soit $\begin{pmatrix} 0 \\ 4 \end{pmatrix}$.

**Étape 2 — Calculer le produit scalaire.**
On multiplie coefficient à coefficient puis on additionne :
$$(AB)_{12}=1\times 0+2\times 4=0+8=8.$$

**Étape 3 — Vérifier.**
La ligne $1$ de $A$ a bien deux coefficients et la colonne $2$ de $B$ aussi : le produit scalaire a un sens.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $AB$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Repérer la ligne et la colonne utiles.**
Le coefficient $(2\,;\,1)$ de $AB$ est le produit scalaire de la ligne $2$ de $A$, qui vaut $\begin{pmatrix} 1 & 3 \end{pmatrix}$, et de la colonne $1$ de $B$, qui vaut $\begin{pmatrix} 0 \\ 4 \end{pmatrix}$.

**Étape 2 — Effectuer le calcul.**
$$(AB)_{21}=1\times 0+3\times 4=0+12=12.$$

**Étape 3 — Éliminer les autres propositions.**
A vaut $3=(AB)_{12}=2\times 2+(-1)\times 1$ : c'est le coefficient $(1\,;\,2)$, pas $(2\,;\,1)$. C vaut $5=(AB)_{22}=1\times 2+3\times 1$. D vaut $-4=(AB)_{11}=2\times 0+(-1)\times 4$. Seule la proposition B donne $12$.

> **Conclusion.** La bonne réponse est la proposition B : « $12$ ».`,
    r`**Étape 1 — Relire la définition.**
Pour $A$ de taille $n\times p$ et $B$ de taille $p\times m$, le coefficient $(AB)_{ij}$ vaut
$$(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{ip}b_{pj}.$$

**Étape 2 — Reconnaître un produit scalaire.**
Cette somme est exactement le produit scalaire du vecteur ligne $i$ de $A$, $\begin{pmatrix} a_{i1} & \cdots & a_{ip} \end{pmatrix}$, et du vecteur colonne $j$ de $B$. L'affirmation est donc vraie.

**Étape 3 — Conclure.**
La définition du cours présente bien $(AB)_{ij}$ comme le produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier que le produit existe.**
$A$ est de taille $1\times 3$ et $B$ de taille $3\times 1$ : le nombre de colonnes de $A$ égale le nombre de lignes de $B$, donc $AB$ existe et est de taille $1\times 1$.

**Étape 2 — Calculer l'unique coefficient.**
On multiplie la seule ligne de $A$ par la seule colonne de $B$ :
$$AB=1\times 1+2\times(-1)+3\times 2=1-2+6=5.$$

**Étape 3 — Conclure.**
La matrice $AB$ est donc la matrice $1\times 1$ égale à $5$. Son unique coefficient est $5$.

> **Conclusion.** L'unique coefficient de $AB$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la règle des dimensions.**
Pour que le produit $AB$ existe, le nombre de colonnes de $A$ doit être égal au nombre de lignes de $B$. Le produit est alors de taille (nombre de lignes de $A$) $\times$ (nombre de colonnes de $B$).

**Étape 2 — Écarter les autres propositions.**
A confond lignes de $A$ et colonnes de $B$ : c'est la condition pour $A^2$ ou $B^2$, pas pour $AB$. C et D sont trop restrictives : deux matrices rectangulaires bien choisies, comme $A$ de taille $2\times 3$ et $B$ de taille $3\times 4$, donnent un produit qui existe sans être carrées.

**Étape 3 — Choisir la proposition.**
La seule formulation correcte est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « le nombre de colonnes de $A$ égale le nombre de lignes de $B$ ».`,
    r`**Étape 1 — Repérer les coefficients utiles.**
Le coefficient $(2\,;\,2)$ de $AB$ est le produit scalaire de la ligne $2$ de $A$, $\begin{pmatrix} 2 & 4 \end{pmatrix}$, et de la colonne $2$ de $B$, $\begin{pmatrix} 2 \\ -3 \end{pmatrix}$.

**Étape 2 — Calculer.**
$$(AB)_{22}=2\times 2+4\times(-3)=4-12=-8.$$

**Étape 3 — Vérifier.**
Les deux matrices sont de taille $2\times 2$, donc tous les produits sont bien définis. Le signe négatif vient du terme $4\times(-3)$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $AB$ est $\boxed{-8}$.`,
    r`**Étape 1 — Vérifier les dimensions.**
$A$ est de taille $2\times 3$ et $B$ de taille $3\times 2$ : $AB$ existe et est de taille $2\times 2$. Le coefficient $(1\,;\,2)$ utilise la ligne $1$ de $A$ et la colonne $2$ de $B$.

**Étape 2 — Écrire le produit scalaire.**
La ligne $1$ de $A$ est $\begin{pmatrix} 1 & 0 & 2 \end{pmatrix}$ et la colonne $2$ de $B$ est $\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$.

**Étape 3 — Calculer.**
$$(AB)_{12}=1\times 1+0\times(-1)+2\times 2=1+0+4=5.$$

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $AB$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Tester $AB$.**
$A$ est $2\times 3$ et $B$ est $3\times 4$ : les nombres $3$ et $3$ coïncident, donc $AB$ existe et sa taille est $2\times 4$. La proposition A est vraie.

**Étape 2 — Tester $BA$, $BC$ et $CA$.**
Pour $BA$, il faudrait $4=2$, ce qui est faux : $BA$ n'existe pas, B est fausse. Pour $BC$, $B$ est $3\times 4$ et $C$ est $4\times 2$ : $BC$ existe et est de taille $3\times 2$, C est vraie. Pour $CA$, $C$ est $4\times 2$ et $A$ est $2\times 3$ : $CA$ existe et est de taille $4\times 3$, D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB$ existe et est de taille $2\times 4$ », la proposition C : « $BC$ existe et est de taille $3\times 2$ » et la proposition D : « $CA$ existe et est de taille $4\times 3$ ».`,
    r`**Étape 1 — Appliquer la règle des dimensions.**
Pour un produit $(n\times p)\times(q\times m)$, le produit existe si $p=q$ et la matrice obtenue a alors pour taille $n\times m$.

**Étape 2 — Identifier $n$, $p$, $q$, $m$.**
Ici $A$ est de taille $3\times 2$, donc $n=3$ et $p=2$, tandis que $B$ est de taille $2\times 5$, donc $q=2$ et $m=5$. On a bien $p=q=2$ : le produit $AB$ existe.

**Étape 3 — Lire la taille du résultat.**
La matrice $AB$ a pour taille $n\times m$, c'est-à-dire $3\times 5$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3\times 5$ ».`,
    r`**Étape 1 — Étudier $AB$.**
$A$ est de taille $2\times 3$ et $B$ de taille $3\times 4$ : le nombre de colonnes de $A$ vaut $3$, égal au nombre de lignes de $B$. Donc $AB$ existe, de taille $2\times 4$.

**Étape 2 — Étudier $BA$.**
Pour $BA$, il faudrait que le nombre de colonnes de $B$, soit $4$, égale le nombre de lignes de $A$, soit $2$. Or $4\ne 2$, donc $BA$ n'existe pas.

**Étape 3 — Conclure.**
Les deux produits n'existent pas simultanément : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Repérer la ligne et la colonne.**
Le coefficient $(2\,;\,1)$ de $AB$ est le produit scalaire de la ligne $2$ de $A$, $\begin{pmatrix} 1 & -1 & 2 \end{pmatrix}$, et de la colonne $1$ de $B$, $\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$.

**Étape 2 — Développer le produit scalaire.**
$$(AB)_{21}=1\times 1+(-1)\times 2+2\times(-1)=1-2-2=-3.$$

**Étape 3 — Vérifier.**
On peut contrôler la taille : $A$ est $2\times 3$, $B$ est $3\times 2$, donc $AB$ est $2\times 2$ et le coefficient $(2\,;\,1)$ existe bien. Le calcul donne $-3$.

> **Conclusion.** Le coefficient $(2\,;\,1)$ de $AB$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Multiplier $B$ par $A$ dans cet ordre.**
$BA$ signifie : on utilise $B$ à gauche et $A$ à droite. La ligne $1$ de $B$ est $\begin{pmatrix} 0 & 1 \end{pmatrix}$ et la ligne $2$ de $B$ est $\begin{pmatrix} 1 & 0 \end{pmatrix}$.

**Étape 2 — Calculer chaque coefficient.**
$$BA=\begin{pmatrix} 0\times 2+1\times 1 & 0\times(-1)+1\times 3 \\ 1\times 2+0\times 1 & 1\times(-1)+0\times 3 \end{pmatrix}=\begin{pmatrix} 1 & 3 \\ 2 & -1 \end{pmatrix}.$$

**Étape 3 — Comparer avec les propositions.**
La proposition A est en fait $AB=\begin{pmatrix} -1 & 2 \\ 3 & 1 \end{pmatrix}$, la B est $A$ elle-même et la C comporte des signes erronés. Seule la proposition D donne $BA$.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 1 & 3 \\ 2 & -1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la formule générale.**
Pour $A$ de taille $2\times 3$ et $B$ de taille $3\times 2$,
$$(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+a_{i3}b_{3j}.$$
L'indice de ligne de $a$ est $i$, l'indice de colonne de $b$ est $j$, et l'indice intermédiaire parcourt $1,2,3$.

**Étape 2 — Vérifier chaque proposition.**
A : $(AB)_{12}=a_{11}b_{12}+a_{12}b_{22}+a_{13}b_{32}$, vraie. B : $(AB)_{21}=a_{21}b_{11}+a_{22}b_{21}+a_{23}b_{31}$, vraie. D : $(AB)_{22}=a_{21}b_{12}+a_{22}b_{22}+a_{23}b_{32}$, vraie.

**Étape 3 — Repérer la proposition fausse.**
C utiliserait $a_{32}$, qui n'existe pas car $A$ n'a que deux lignes, et mélange les indices. C est fausse. Les propositions correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient $(1\,;\,2)$ de $AB$ vaut $a_{11}b_{12}+a_{12}b_{22}+a_{13}b_{32}$ », la proposition B : « Le coefficient $(2\,;\,1)$ de $AB$ vaut $a_{21}b_{11}+a_{22}b_{21}+a_{23}b_{31}$ » et la proposition D : « Le coefficient $(2\,;\,2)$ de $AB$ vaut $a_{21}b_{12}+a_{22}b_{22}+a_{23}b_{32}$ ».`,
    r`**Étape 1 — Traduire $A^2$.**
Par définition, $A^2=AA$. Le coefficient $(2\,;\,1)$ de $A^2$ est le produit scalaire de la ligne $2$ de $A$ et de la colonne $1$ de $A$.

**Étape 2 — Identifier les coefficients.**
La ligne $2$ de $A$ est $\begin{pmatrix} 3 & 4 \end{pmatrix}$ et la colonne $1$ de $A$ est $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$.

**Étape 3 — Calculer.**
$$(A^2)_{21}=3\times 1+4\times 3=3+12=15.$$
On vérifie que $A^2=\begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}$, donc le coefficient $(2\,;\,1)$ est bien $15$.

> **Conclusion.** Le coefficient $(2\,;\,1)$ de $A^2$ vaut $\boxed{15}$.`,
    r`**Étape 1 — Se ramener à la définition.**
Un coefficient de $AB$ est le produit scalaire d'une ligne de $A$ et d'une colonne de $B$. Il comporte autant de termes que la ligne de $A$ a de coefficients, c'est-à-dire que $A$ a de colonnes.

**Étape 2 — Compter les colonnes de $A$.**
$A$ est de taille $4\times 5$ : ses lignes ont $5$ coefficients. Chaque coefficient de $AB$ est donc une somme de $5$ produits.

**Étape 3 — Choisir la proposition.**
Il faut $5$ multiplications (et $4$ additions) par coefficient. C'est la proposition B ; $4$ est le nombre de lignes de $A$, $6$ le nombre de colonnes de $B$ et $20$ le nombre total de coefficients de $AB$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Calculer $(AB)_{11}$.**
La ligne $1$ de $A$ est $\begin{pmatrix} 1 & 2 & 3 \end{pmatrix}$ et la colonne $1$ de $B$ est $\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$ :
$$(AB)_{11}=1\times 1+2\times 2+3\times(-1)=1+4-3=2.$$

**Étape 2 — Calculer $(AB)_{22}$.**
La ligne $2$ de $A$ est $\begin{pmatrix} 4 & 5 & 6 \end{pmatrix}$ et la colonne $2$ de $B$ est $\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$ :
$$(AB)_{22}=4\times(-1)+5\times 0+6\times 1=-4+0+6=2.$$

**Étape 3 — Additionner et vérifier.**
La matrice $AB$ complète est $\begin{pmatrix} 2 & 2 \\ 8 & 2 \end{pmatrix}$ : en effet $(AB)_{12}=1\times(-1)+2\times 0+3\times 1=2$ et $(AB)_{21}=4\times 1+5\times 2+6\times(-1)=8$. La somme demandée vaut $2+2=4$.

> **Conclusion.** La somme $(AB)_{11}+(AB)_{22}$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer la première ligne de $AB$.**
Ligne $1$ de $A$ : $\begin{pmatrix} 2 & 0 & 1 \end{pmatrix}$. On la multiplie par les deux colonnes de $B$ :
$$(AB)_{11}=2\times 1+0\times 0+1\times 2=4,\qquad (AB)_{12}=2\times 2+0\times 1+1\times 0=4.$$

**Étape 2 — Calculer la deuxième ligne de $AB$.**
Ligne $2$ de $A$ : $\begin{pmatrix} 1 & 3 & -1 \end{pmatrix}$. Ainsi
$$(AB)_{21}=1\times 1+3\times 0+(-1)\times 2=-1,\qquad (AB)_{22}=1\times 2+3\times 1+(-1)\times 0=5.$$

**Étape 3 — Assembler et choisir.**
On obtient $AB=\begin{pmatrix} 4 & 4 \\ -1 & 5 \end{pmatrix}$, ce qui correspond à la proposition C. Les autres propositions comportent au moins un signe ou un coefficient erroné.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 4 & 4 \\ -1 & 5 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La définition du cours énonce exactement que $(AB)_{ij}=a_{i1}b_{1j}+\cdots+a_{ip}b_{pj}$, produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B inverse ligne et colonne : le coefficient $(i\,;\,j)$ utilise la ligne $i$ de $A$ et la colonne $j$ de $B$, pas la colonne $i$ de $A$ et la ligne $j$ de $B$. B est fausse. Le coefficient $(AB)_{ij}$ est précisément ce produit scalaire : s'il est nul, le coefficient est nul. C est vraie.

**Étape 3 — Vérifier la proposition D.**
D décrit le produit coefficient par coefficient, dit produit de Hadamard, et non le produit matriciel : avec $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, on obtiendrait $\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$ au lieu de $AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$. D est fausse. Les propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient $(i\,;\,j)$ de $AB$ est le produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$ » et la proposition C : « Si le produit scalaire de la ligne $i$ de $A$ et de la colonne $j$ de $B$ est nul, alors le coefficient $(i\,;\,j)$ de $AB$ est nul ».`,
    r`**Étape 1 — Exprimer $(AB)_{12}$.**
On utilise la ligne $1$ de $A$, $\begin{pmatrix} x & 2 \end{pmatrix}$, et la colonne $2$ de $B$, $\begin{pmatrix} 1 \\ x \end{pmatrix}$ :
$$(AB)_{12}=x\times 1+2\times x=3x.$$

**Étape 2 — Poser l'équation.**
On veut $(AB)_{12}=6$, donc
$$3x=6.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $x=2$. Vérification : $A=\begin{pmatrix} 2 & 2 \\ 1 & -1 \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$ donnent $(AB)_{12}=2\times 1+2\times 2=6$. La valeur $x=2$ convient.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $(AB)_{12}$.**
La ligne $1$ de $A$ est $\begin{pmatrix} 2 & x \end{pmatrix}$ et la colonne $2$ de $B$ est $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ :
$$(AB)_{12}=2\times 1+x\times 2=2+2x.$$

**Étape 2 — Calculer $(BA)_{12}$.**
La ligne $1$ de $B$ est $\begin{pmatrix} 3 & 1 \end{pmatrix}$ et la colonne $2$ de $A$ est $\begin{pmatrix} x \\ 1 \end{pmatrix}$ :
$$(BA)_{12}=3\times x+1\times 1=3x+1.$$

**Étape 3 — Résoudre l'équation.**
L'égalité $(AB)_{12}=(BA)_{12}$ devient $2+2x=3x+1$, soit $x=1$. Vérification : pour $x=1$, $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 3 & 1 \\ -1 & 2 \end{pmatrix}$ donnent $(AB)_{12}=2+2=4$ et $(BA)_{12}=3+1=4$. Les deux coefficients sont bien égaux.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "exp-matrices-p2-s1": [
    r`**Étape 1 — Appliquer la règle des dimensions.**
Pour un produit $(n\times p)\times(q\times m)$, le produit existe si et seulement si $p=q$, et il est alors de taille $n\times m$.

**Étape 2 — Identifier les nombres.**
Ici $A$ est de taille $2\times 5$ et $B$ de taille $5\times 3$. Le nombre de colonnes de $A$ vaut $5$, égal au nombre de lignes de $B$ : le produit existe. Les nombres de lignes de $A$ et de colonnes de $B$ sont $2$ et $3$.

**Étape 3 — Conclure.**
La matrice $AB$ est donc de taille $2\times 3$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2\times 3$ ».`,
    r`**Étape 1 — Vérifier que le produit existe.**
$A$ est de taille $4\times 3$ et $B$ de taille $3\times 7$. Le nombre de colonnes de $A$ est $3$, égal au nombre de lignes de $B$ : le produit $AB$ existe.

**Étape 2 — Déterminer la taille de $AB$.**
La règle $(n\times p)\times(p\times m)\to(n\times m)$ donne ici $(4\times 3)\times(3\times 7)\to 4\times 7$. La matrice $AB$ a donc $4$ lignes et $7$ colonnes.

**Étape 3 — Compter les coefficients.**
Une matrice $4\times 7$ possède $4\times 7=28$ coefficients.

> **Conclusion.** La matrice $AB$ possède $\boxed{28}$ coefficients.`,
    r`**Étape 1 — Écrire les tailles dans l'ordre du produit $BA$.**
Pour le produit $BA$, la matrice de gauche est $B$, de taille $2\times 4$, et celle de droite est $A$, de taille $3\times 2$.

**Étape 2 — Appliquer la condition d'existence.**
Le produit $BA$ exigerait que le nombre de colonnes de $B$, soit $4$, égale le nombre de lignes de $A$, soit $3$. Or $4\ne 3$.

**Étape 3 — Conclure.**
La condition n'est pas remplie : le produit $BA$ n'existe pas.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Repérer la matrice de gauche et celle de droite.**
Dans le produit $BA$, la matrice de gauche est $B$, de taille $4\times 3$, et la matrice de droite est $A$, de taille $3\times 4$.

**Étape 2 — Vérifier la condition d'existence.**
Le nombre de colonnes de $B$ vaut $3$ et le nombre de lignes de $A$ vaut $3$ : ils sont égaux, donc $BA$ existe.

**Étape 3 — Lire la taille du résultat.**
La taille de $BA$ est (nombre de lignes de $B$) $\times$ (nombre de colonnes de $A$), soit $4\times 4$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4\times 4$ ».`,
    r`**Étape 1 — Vérifier les dimensions.**
Pour $BA$, on regarde $B$ de taille $2\times 5$ à gauche et $A$ de taille $5\times 2$ à droite. Le nombre de colonnes de $B$ vaut $5$, égal au nombre de lignes de $A$ : le produit existe.

**Étape 2 — Trouver la taille de $BA$.**
On applique $(2\times 5)\times(5\times 2)\to 2\times 2$. La matrice $BA$ a donc $2$ lignes et $2$ colonnes.

**Étape 3 — Compter les coefficients.**
Une matrice $2\times 2$ possède $2\times 2=4$ coefficients. Le nombre $25$ serait celui de $AB$, qui est de taille $5\times 5$.

> **Conclusion.** La matrice $BA$ possède $\boxed{4}$ coefficients.`,
    r`**Étape 1 — Énoncer le critère.**
Pour que $AB$ et $BA$ existent tous les deux, il faut que $A$ et $B$ aient des tailles compatibles dans les deux ordres. Si $A$ est $n\times p$ et $B$ est $q\times m$, il faut $p=q$ (pour $AB$) et $m=n$ (pour $BA$). Donc $B$ doit être de taille $p\times n$.

**Étape 2 — Tester les quatre cas.**
A : $A$ est $2\times 3$, $B$ est $4\times 2$ ; $BA$ exige $2=4$, faux. B : $A$ est $3\times 4$, $B$ est $3\times 4$ ; $AB$ exige $4=3$, faux. D : $A$ est $2\times 4$, $B$ est $5\times 2$ ; $AB$ exige $4=5$, faux. C : $A$ est $2\times 3$ et $B$ est $3\times 2$ ; on a bien $3=3$ pour $AB$ et $2=2$ pour $BA$.

**Étape 3 — Conclure.**
Seul le cas C permet aux deux produits d'exister : $AB$ est $2\times 2$ et $BA$ est $3\times 3$.

> **Conclusion.** La bonne réponse est la proposition C : « $A$ est $2\times 3$ et $B$ est $3\times 2$ ».`,
    r`**Étape 1 — Vérifier l'existence de $BA$.**
$B$ est de taille $4\times 2$ et $A$ de taille $2\times 4$. Le nombre de colonnes de $B$ vaut $2$, égal au nombre de lignes de $A$ : $BA$ existe.

**Étape 2 — Déterminer la taille de $BA$.**
On applique $(4\times 2)\times(2\times 4)\to 4\times 4$. La matrice $BA$ est donc carrée de taille $4\times 4$.

**Étape 3 — Compter.**
Une matrice $4\times 4$ possède $4\times 4=16$ coefficients. Remarquons que $AB$, de taille $2\times 2$, n'en possède que $4$ : les deux produits n'ont pas la même taille.

> **Conclusion.** La matrice $BA$ possède $\boxed{16}$ coefficients.`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A$ est $n\times n$ et $B$ est $n\times n$. Le produit $AB$ est de taille $n\times n$.

**Étape 2 — Calculer la taille de $BA$.**
De même, $B$ est $n\times n$ et $A$ est $n\times n$, donc $BA$ est aussi de taille $n\times n$.

**Étape 3 — Comparer.**
Les deux matrices $AB$ et $BA$ ont la même taille $n\times n$. Cela ne signifie pas qu'elles sont égales : seule leur taille coïncide.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A$ est de taille $2\times 3$ et $B$ de taille $3\times 2$. On applique $(2\times 3)\times(3\times 2)\to 2\times 2$ : $AB$ est carrée de taille $2\times 2$.

**Étape 2 — Calculer la taille de $BA$.**
Pour $BA$, on a $(3\times 2)\times(2\times 3)\to 3\times 3$ : $BA$ est carrée de taille $3\times 3$.

**Étape 3 — Conclure.**
Les deux produits existent mais n'ont pas la même taille : $AB$ est $2\times 2$ et $BA$ est $3\times 3$. C'est la proposition D. Les propositions A et B inversent ou confondent ces tailles, et C est fausse puisque $BA$ existe.

> **Conclusion.** La bonne réponse est la proposition D : « $AB$ est de taille $2\times 2$ et $BA$ de taille $3\times 3$ ».`,
    r`**Étape 1 — Lire les informations données par la taille de $AB$.**
Si $AB$ est de taille $2\times 5$, alors le produit $(n\times p)\times(p\times m)$ a donné $n=2$ et $m=5$. Ainsi $A$ a $2$ lignes et $B$ a $5$ colonnes.

**Étape 2 — Vérifier les propositions A et B.**
A est vraie ($A$ a $2$ lignes) et B est vraie ($B$ a $5$ colonnes). En revanche, rien n'oblige $B$ à avoir $2$ lignes : $B$ a $p$ lignes, où $p$ est le nombre de colonnes de $A$, qui peut être quelconque. C est donc fausse.

**Étape 3 — Vérifier la proposition D.**
L'existence de $AB$ impose précisément que le nombre de colonnes de $A$ égale le nombre de lignes de $B$ (tous deux égaux à $p$). D est vraie. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$ possède $2$ lignes », la proposition B : « $B$ possède $5$ colonnes » et la proposition D : « le nombre de colonnes de $A$ égale le nombre de lignes de $B$ ».`,
    r`**Étape 1 — Vérifier que $AB$ existe et donner sa taille.**
$A$ est $2\times 4$ et $B$ est $4\times 3$ : $(2\times 4)\times(4\times 3)\to 2\times 3$. Donc $AB$ est de taille $2\times 3$.

**Étape 2 — Multiplier par $C$.**
$(AB)$ est $2\times 3$ et $C$ est $3\times 5$ : $(2\times 3)\times(3\times 5)\to 2\times 5$. La matrice $ABC$ est donc de taille $2\times 5$.

**Étape 3 — Compter les coefficients.**
Une matrice $2\times 5$ possède $2\times 5=10$ coefficients.

> **Conclusion.** La matrice $ABC$ possède $\boxed{10}$ coefficients.`,
    r`**Étape 1 — Tester $AB$, $BC$ et $CA$.**
$A$ est $2\times 3$, $B$ est $3\times 4$ : $AB$ existe ($2\times 4$). $B$ est $3\times 4$, $C$ est $4\times 2$ : $BC$ existe ($3\times 2$). $C$ est $4\times 2$, $A$ est $2\times 3$ : $CA$ existe ($4\times 3$).

**Étape 2 — Tester $AC$.**
$A$ est de taille $2\times 3$ et $C$ de taille $4\times 2$. Pour $AC$, il faudrait que le nombre de colonnes de $A$, soit $3$, égale le nombre de lignes de $C$, soit $4$. Or $3\ne 4$.

**Étape 3 — Conclure.**
Le produit qui n'existe pas est $AC$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $AC$ ».`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A$ est de taille $2\times 5$ et $B$ de taille $5\times m$. Le produit $AB$ existe et a pour taille $2\times m$.

**Étape 2 — Utiliser la condition « $AB$ carrée ».**
Une matrice est carrée lorsque son nombre de lignes égale son nombre de colonnes. Ici $AB$ est carrée si et seulement si $2=m$.

**Étape 3 — Conclure.**
La valeur cherchée est $m=2$. Alors $B$ est de taille $5\times 2$ et $AB$ est de taille $2\times 2$.

> **Conclusion.** La valeur de $m$ est $\boxed{2}$.`,
    r`**Étape 1 — Étudier $AB$.**
$A$ est $2\times 4$ et $B$ est $4\times 2$. On a $(2\times 4)\times(4\times 2)\to 2\times 2$ : $AB$ existe et est carrée de taille $2\times 2$. A est vraie et D est vraie.

**Étape 2 — Étudier $BA$.**
$B$ est $4\times 2$ et $A$ est $2\times 4$. On a $(4\times 2)\times(2\times 4)\to 4\times 4$ : $BA$ existe et est carrée de taille $4\times 4$. B est vraie.

**Étape 3 — Comparer les tailles.**
$AB$ est de taille $2\times 2$ et $BA$ de taille $4\times 4$ : elles n'ont pas la même taille, donc C est fausse. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB$ est une matrice carrée de taille $2\times 2$ », la proposition B : « $BA$ est une matrice carrée de taille $4\times 4$ » et la proposition D : « les produits $AB$ et $BA$ existent tous les deux ».`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A$ est de taille $3\times 2$ et $B$ de taille $2\times 3$. Donc $AB$ est de taille $3\times 3$.

**Étape 2 — Calculer la taille de $BA$.**
$B$ est de taille $2\times 3$ et $A$ de taille $3\times 2$. Donc $BA$ est de taille $2\times 2$.

**Étape 3 — Comparer.**
Deux matrices égales ont nécessairement la même taille. Ici $AB$ a $9$ coefficients et $BA$ en a $4$ : elles ne peuvent pas être égales. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A$ est de taille $3\times 4$ et $B$ de taille $4\times 3$, donc $AB$ est de taille $3\times 3$. Son nombre de coefficients est $p=3\times 3=9$.

**Étape 2 — Calculer la taille de $BA$.**
$B$ est de taille $4\times 3$ et $A$ de taille $3\times 4$, donc $BA$ est de taille $4\times 4$. Son nombre de coefficients est $q=4\times 4=16$.

**Étape 3 — Additionner.**
On obtient $p+q=9+16=25$. Remarquons que $AB$ et $BA$ existent tous les deux car $A$ et $B$ sont rectangulaires de tailles croisées, mais ils n'ont pas la même taille.

> **Conclusion.** On a $p+q=\boxed{25}$.`,
    r`**Étape 1 — Associer les deux premiers facteurs.**
$A$ est $3\times 2$ et $B$ est $2\times 4$ : $(3\times 2)\times(2\times 4)\to 3\times 4$. La matrice $AB$ est donc de taille $3\times 4$.

**Étape 2 — Multiplier par $C$.**
$(AB)$ est $3\times 4$ et $C$ est $4\times 3$ : $(3\times 4)\times(4\times 3)\to 3\times 3$. La matrice $ABC$ est donc carrée de taille $3\times 3$.

**Étape 3 — Vérifier par l'autre association.**
$BC$ est de taille $2\times 3$, puis $A(BC)$ est $(3\times 2)\times(2\times 3)\to 3\times 3$ : on retrouve la même taille, ce qui est cohérent avec l'associativité. La réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3\times 3$ ».`,
    r`**Étape 1 — Trouver la taille de $B$.**
$A$ est de taille $2\times 4$ et $AB$ est de taille $2\times 6$. Pour le produit $(2\times 4)\times(q\times m)\to 2\times 6$, on doit avoir $q=4$ (colonnes de $A$ égales aux lignes de $B$) et $m=6$. Ainsi $B$ est de taille $4\times 6$.

**Étape 2 — Compter les coefficients de $B$.**
Une matrice $4\times 6$ possède $4\times 6=24$ coefficients.

**Étape 3 — Vérifier.**
La condition $q=4$ est bien celle de l'existence de $AB$ : $A$ a $4$ colonnes, donc $B$ doit avoir $4$ lignes. Le nombre de colonnes de $B$, $6$, est imposé par la taille $2\times 6$ de $AB$.

> **Conclusion.** La matrice $B$ possède $\boxed{24}$ coefficients.`,
    r`**Étape 1 — Vérifier la proposition A.**
$A$ est $2\times 3$ et $B$ est $3\times 2$ : $AB$ est de taille $2\times 2$ et $BA$ de taille $3\times 3$. Les deux sont carrées. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $AB$ est $2\times 2$ et $BA$ est $3\times 3$, leurs tailles diffèrent. B est fausse. C : $A$ est $2\times 3$ et $B$ est $2\times 3$ ; pour $AB$ il faudrait $3=2$, ce qui est faux, donc $AB$ n'existe pas. C est vraie.

**Étape 3 — Vérifier la proposition D.**
$B$ est $5\times 3$ et $A$ est $3\times 2$ : le nombre de colonnes de $B$ vaut $3$, égal au nombre de lignes de $A$. Donc $BA$ existe et sa taille est $5\times 2$. D est vraie. Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ est $2\times 3$ et $B$ est $3\times 2$, alors $AB$ et $BA$ sont carrées », la proposition C : « Si $A$ est $2\times 3$ et $B$ est $2\times 3$, alors le produit $AB$ n'existe pas » et la proposition D : « Si $A$ est $3\times 2$ et $B$ est $5\times 3$, alors $BA$ existe et est de taille $5\times 2$ ».`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A$ est de taille $2\times n$ et $B$ de taille $n\times 2$. Donc $AB$ est de taille $2\times 2$ et possède $4$ coefficients.

**Étape 2 — Calculer la taille de $BA$.**
$B$ est de taille $n\times 2$ et $A$ de taille $2\times n$. Donc $BA$ est de taille $n\times n$ et possède $n^2$ coefficients.

**Étape 3 — Résoudre l'équation.**
On veut $n^2=4$. Comme $n$ est un entier avec $n\ge 1$, la seule solution est $n=2$. Vérification : pour $n=2$, $A$ et $B$ sont $2\times 2$ et les deux produits ont $4$ coefficients.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "exp-matrices-p2-s2": [
    r`**Étape 1 — Rappeler le rôle de la matrice identité.**
Pour toute matrice $A$ de taille $n\times p$, on a $A I_p=A$ et $I_n A=A$. La matrice identité placée à droite doit avoir autant de colonnes que $A$ de colonnes.

**Étape 2 — Appliquer à $A$ de taille $2\times 3$.**
Ici $n=2$ et $p=3$. La matrice $I_3$, de taille $3\times 3$, est donc l'élément neutre à droite :
$$A I_3=A.$$

**Étape 3 — Écarter les autres propositions.**
$I_2$ ne peut pas être multipliée à droite de $A$ : $A$ a $3$ colonnes et $I_2$ a $2$ lignes. $A^2$ n'existe pas car $A$ est rectangulaire. La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ ».`,
    r`**Étape 1 — Utiliser la bilinéarité.**
Pour tout réel $\lambda$, on a $(\lambda A)B=\lambda(AB)$. Ici $\lambda=3$, donc $(3A)B=3AB$.

**Étape 2 — Calculer $AB$.**
$$AB=\begin{pmatrix} 1\times 1+2\times 2 & 1\times 0+2\times 1 \\ 3\times 1+4\times 2 & 3\times 0+4\times 1 \end{pmatrix}=\begin{pmatrix} 5 & 2 \\ 11 & 4 \end{pmatrix}.$$

**Étape 3 — Multiplier par $3$ et lire le coefficient.**
$3AB=\begin{pmatrix} 15 & 6 \\ 33 & 12 \end{pmatrix}$, donc le coefficient $(1\,;\,1)$ vaut $15$. On vérifie directement avec $3A=\begin{pmatrix} 3 & 6 \\ 9 & 12 \end{pmatrix}$ : $3\times 1+6\times 2=15$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $(3A)B$ vaut $\boxed{15}$.`,
    r`**Étape 1 — Énoncer la propriété du cours.**
Sous réserve que les dimensions permettent les trois produits, le produit matriciel est associatif :
$$(AB)C=A(BC).$$

**Étape 2 — Justifier.**
Le coefficient $(i\,;\,j)$ des deux membres vaut $\sum_{k}\sum_{\ell} a_{ik}b_{k\ell}c_{\ell j}$ : on additionne les mêmes produits dans un ordre différent. L'égalité est donc toujours vraie.

**Étape 3 — Conclure.**
L'énoncé est la propriété d'associativité du produit matriciel : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $B+C$.**
$$B+C=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}+\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer le coefficient $(1\,;\,1)$ de $A(B+C)$.**
On utilise la ligne $1$ de $A$, $\begin{pmatrix} 1 & 2 \end{pmatrix}$, et la colonne $1$ de $B+C$, $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$ :
$$(A(B+C))_{11}=1\times 2+2\times 1=4.$$

**Étape 3 — Vérifier par la distributivité.**
$AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ et $AC=\begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}$, donc $AB+AC=\begin{pmatrix} 4 & 5 \\ 10 & 11 \end{pmatrix}$ : le coefficient $(1\,;\,1)$ vaut bien $4$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A(B+C)$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Identifier les tailles.**
$A$ est de taille $3\times 5$. Pour que $MA$ existe, $M$ doit avoir $3$ colonnes ; pour que $AM$ existe, $M$ doit avoir $5$ lignes.

**Étape 2 — Placer les matrices identité.**
À gauche, c'est $I_3$ qui convient : $I_3 A=A$. À droite, c'est $I_5$ qui convient : $A I_5=A$. En effet, pour $A$ de taille $n\times p$, on a $I_n A=A$ et $A I_p=A$ avec $n=3$ et $p=5$.

**Étape 3 — Choisir la proposition.**
La seule formulation exacte est « $I_3 A=A$ et $A I_5=A$ », soit la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $I_3 A=A$ et $A I_5=A$ ».`,
    r`**Étape 1 — Rappeler la convention.**
Pour une matrice carrée $A$ d'ordre $n$, on pose $A^0=I_n$. Ici $A$ est de taille $2\times 2$, donc $A^0=I_2$.

**Étape 2 — Écrire $I_2$.**
$$I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1\,;\,2)$ de $I_2$ est le coefficient situé ligne $1$, colonne $2$, c'est-à-dire $0$. Ce n'est pas $1$, qui est le coefficient diagonal $(1\,;\,1)$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^0$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $A^3=A^2A$.**
$$A^3=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Choisir la proposition.**
On retrouve la matrice $\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$, qui est la proposition C. La proposition B est $A^2$ et la A est $A$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La distributivité à gauche, $A(B+C)=AB+AC$, fait partie des propriétés du produit matriciel lorsque les dimensions sont compatibles. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B est fausse : le produit n'est pas commutatif en général. Par exemple $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ donnent $AB\ne BA$. C est vraie : c'est la définition de $A^0$ pour une matrice carrée d'ordre $n$.

**Étape 3 — Vérifier la proposition D.**
L'associativité $(AB)C=A(BC)$ est vraie dès que les produits écrits existent. D est vraie. Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour toutes matrices $A$, $B$, $C$ de tailles compatibles, $A(B+C)=AB+AC$ », la proposition C : « Pour toute matrice carrée $A$ d'ordre $n$, $A^0=I_n$ » et la proposition D : « Pour toutes matrices $A$, $B$, $C$ telles que les produits écrits existent, $(AB)C=A(BC)$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer $A^2+A$.**
$$A^2+A=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}+\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 7 & 4 \\ 4 & 3 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(2\,;\,1)$.**
Le coefficient situé ligne $2$, colonne $1$ vaut $4$.

> **Conclusion.** Le coefficient $(2\,;\,1)$ de $A^2+A$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la règle des puissances.**
Pour une matrice carrée $A$ et des entiers $k,\ell\ge 0$, on a $A^{k+\ell}=A^kA^\ell$ et $(A^k)^\ell=A^{k\ell}$.

**Étape 2 — Examiner le produit $A^3A^5$.**
$A^3A^5=A^{3+5}=A^8$ et $A^5A^3=A^{5+3}=A^8$. Les deux produits donnent la même matrice.

**Étape 3 — Conclure.**
Les puissances d'une même matrice commutent toujours : $A^3$ et $A^5$ commutent. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $A^2$ et repérer une régularité.**
$$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$
On conjecture $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Justifier par récurrence.**
La formule est vraie pour $n=0$ car $A^0=I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. Si $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$, alors
$$A^{n+1}=A^nA=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2n+2 \\ 0 & 1 \end{pmatrix}.$$
La formule est donc vraie pour tout $n$.

**Étape 3 — Calculer pour $n=5$.**
Le coefficient $(1\,;\,2)$ de $A^5$ vaut $2\times 5=10$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^5$ vaut $\boxed{10}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$

**Étape 2 — Décomposer l'exposant $2025$.**
On écrit $2025=2\times 1012+1$. Ainsi, en utilisant $(A^2)^k=I_2$ :
$$A^{2025}=(A^2)^{1012}A=I_2A=A.$$

**Étape 3 — Lire le coefficient $(2\,;\,2)$.**
$A^{2025}=A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, dont le coefficient $(2\,;\,2)$ vaut $0$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $A^{2025}$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Vérifier que les produits existent.**
$AB$ est de taille $2\times 4$ et $(AB)C$ est de taille $2\times 5$. $BC$ est de taille $3\times 5$ et $A(BC)$ est de taille $2\times 5$. Les deux membres existent et ont la même taille.

**Étape 2 — Appliquer l'associativité.**
Le produit matriciel est associatif lorsque les dimensions sont compatibles : $(AB)C=A(BC)$. C'est la proposition D. Les propositions A et B sont fausses (le produit existe et la taille commune est $2\times 5$).

**Étape 3 — Écarter C.**
$ABC$ et $ACB$ ne sont pas égaux en général, car $AC$ n'a même pas de sens ici. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $(AB)C=A(BC)$, les deux membres étant de taille $2\times 5$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}=\begin{pmatrix} 4 & -2 \\ 10 & -4 \end{pmatrix}.$$

**Étape 2 — Former $2AB-A$.**
$$2AB-A=\begin{pmatrix} 8 & -4 \\ 20 & -8 \end{pmatrix}-\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}=\begin{pmatrix} 7 & -6 \\ 17 & -12 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,2)$.**
Le coefficient situé ligne $1$, colonne $2$ vaut $-6$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $2AB-A$ vaut $\boxed{-6}$.`,
    r`**Étape 1 — Développer $(AB)^2$.**
Par définition, $(AB)^2=ABAB$. On ne peut pas regrouper les facteurs en $AABB=A^2B^2$ sans savoir que $BA=AB$.

**Étape 2 — Fournir un contre-exemple.**
Avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, on a $AB=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $BA=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$. Ainsi $(AB)^2=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$. Or $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B^2=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, d'où $A^2B^2=\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}\ne(AB)^2$.

**Étape 3 — Conclure.**
L'égalité n'est pas vraie en général : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Multiplier la relation $A^2=4A-3I_2$ par $A$.**
On obtient
$$A^3=A\cdot A^2=4A^2-3A.$$

**Étape 2 — Remplacer $A^2$ puis calculer.**
En remplaçant $A^2$ par $4A-3I_2$ :
$$A^3=4(4A-3I_2)-3A=16A-12I_2-3A=13A-12I_2.$$
Ainsi
$$A^3=13\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}-12\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 14 & 13 \\ 13 & 14 \end{pmatrix}.$$

**Étape 3 — Vérification directe.**
$A^2=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$ et $A^3=A^2A=\begin{pmatrix} 14 & 13 \\ 13 & 14 \end{pmatrix}$ : le coefficient $(1\,;\,1)$ vaut bien $14$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^3$ vaut $\boxed{14}$.`,
    r`**Étape 1 — Vérifier A et B.**
La distributivité à gauche $A(B+C)=AB+AC$ et à droite $(A+B)C=AC+BC$ figurent parmi les propriétés du produit matriciel. A et B sont vraies.

**Étape 2 — Vérifier C.**
$(AB)C$ ne peut pas se réécrire $(AC)B$ en général : le produit n'est pas commutatif, et l'ordre des facteurs $A$, $B$, $C$ doit être conservé. C est fausse.

**Étape 3 — Vérifier D.**
$(2A)B=2(AB)$ est la propriété $(\lambda A)B=\lambda(AB)$ avec $\lambda=2$. D est vraie. Les égalités toujours vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A(B+C)=AB+AC$ », la proposition B : « $(A+B)C=AC+BC$ » et la proposition D : « $(2A)B=2(AB)$ ».`,
    r`**Étape 1 — Calculer les premières puissances.**
$$A^1=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix},\qquad A^2=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$
On conjecture que $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Démontrer la formule par récurrence.**
Pour $n=0$, $A^0=I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : la formule est vraie. Si $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$, alors
$$A^{n+1}=A^nA=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2n+2 \\ 0 & 1 \end{pmatrix}.$$
La formule est donc vraie pour tout entier naturel $n$.

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1\,;\,2)$ de $A^n$ est donc $2n$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^n$ vaut $\boxed{2n}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $A^3$, $A^4$ puis $A^5$.**
$$A^3=A^2A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix},$$
$$A^4=A^3A=\begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix},\qquad A^5=A^4A=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 8 & 5 \\ 5 & 3 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,1)$.**
Le coefficient $(1\,;\,1)$ de $A^5$ vaut $8$. On peut aussi écrire $A^5=A^3A^2$ pour vérifier.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^5$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la définition des puissances.**
Par définition, $A^3=A^2A$. Puisque $A^2$ est la matrice nulle, on obtient
$$A^3=0\times A=0.$$

**Étape 2 — Remarquer la multiplication par la matrice nulle.**
Pour toute matrice $M$, $0\cdot M=0$ : chaque coefficient de $0\cdot M$ est une somme de produits tous nuls. Donc $A^3$ est la matrice nulle, quelle que soit la taille $n$ de $A$.

**Étape 3 — Choisir la proposition.**
$A^3$ est bien définie (A est carrée) et vaut la matrice nulle. C'est la proposition B. Les propositions A, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $A^3$ est la matrice nulle ».`,
  ],
  "exp-matrices-p2-s3": [
    r`**Étape 1 — Calculer le produit $AB$.**
La ligne $1$ de $A$ est $\begin{pmatrix} 1 & 0 \end{pmatrix}$ et la colonne $1$ de $B$ est $\begin{pmatrix} 0 \\ 0 \end{pmatrix}$. Donc
$$(AB)_{11}=1\times 0+0\times 0=0.$$
En fait, $AB$ est la matrice nulle tout entière.

**Étape 2 — Vérifier les quatre coefficients.**
$$AB=\begin{pmatrix} 1\times 0+0\times 0 & 1\times 0+0\times 1 \\ 0\times 0+0\times 0 & 0\times 0+0\times 1 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 3 — Conclure.**
Le coefficient $(1\,;\,1)$ de $AB$ vaut $0$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $AB$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Se souvenir du cours.**
Le produit de deux matrices non nulles peut être la matrice nulle : on dit que ces matrices sont des diviseurs de zéro. L'exemple du cours est $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, qui sont non nulles et vérifient $AB=0$.

**Étape 2 — Éliminer les propositions fausses.**
A et C sont fausses : l'exemple précédent donne un produit nul avec des facteurs non nuls. D est fausse : il suffit que les tailles soient compatibles, par exemple deux matrices $2\times 2$.

**Étape 3 — Choisir la proposition.**
La seule formulation correcte est « $AB$ peut être la matrice nulle », soit la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $AB$ peut être la matrice nulle ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour montrer que l'implication est fausse, il suffit de trouver deux matrices non nulles $A$ et $B$ telles que $AB=0$.

**Étape 2 — Utiliser les matrices du cours.**
Avec $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\ne 0$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}\ne 0$, on obtient
$$AB=\begin{pmatrix} 1\times 0+0\times 0 & 1\times 0+0\times 1 \\ 0\times 0+0\times 0 & 0\times 0+0\times 1 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 3 — Conclure.**
On a $AB=0$ sans que $A$ ni $B$ soit nulle : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Repérer la ligne utile.**
Le coefficient $(1\,;\,2)$ de $AB$ est le produit scalaire de la ligne $1$ de $A$, $\begin{pmatrix} 1 & 0 \end{pmatrix}$, et de la colonne $2$ de $B$, $\begin{pmatrix} 3 \\ 5 \end{pmatrix}$.

**Étape 2 — Calculer.**
$$(AB)_{12}=1\times 3+0\times 5=3.$$
La deuxième ligne de $A$ étant nulle, la deuxième ligne de $AB$ est nulle aussi : $AB=\begin{pmatrix} 2 & 3 \\ 0 & 0 \end{pmatrix}$.

**Étape 3 — Conclure.**
Le coefficient demandé vaut $3$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $AB$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Calculer $AB$.**
$$AB=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0\times 1+0\times 0 & 0\times 0+0\times 0 \\ 0\times 1+1\times 0 & 0\times 0+1\times 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 2 — Vérifier que les facteurs sont non nuls.**
$A\ne 0$ et $B\ne 0$ : pourtant chaque ligne de $A$ est orthogonale à chaque colonne de $B$, ce qui annule tous les produits scalaires.

**Étape 3 — Choisir la proposition.**
La matrice $AB$ est la matrice nulle, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A affirme que le produit de deux matrices non nulles est toujours non nul : c'est faux, comme le montre l'exemple $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ dont le produit est nul. A est fausse.

**Étape 2 — Vérifier B et C.**
B est vraie : le même exemple fournit deux matrices non nulles de produit nul. C est fausse : $AB=0$ n'entraîne pas $B=0$ lorsque $A\ne 0$, toujours d'après ce même exemple.

**Étape 3 — Vérifier D.**
D est vraie : $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ sont non nulles et vérifient $AB=0$ ainsi que $BA=0$. Les propositions vraies sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Il existe deux matrices non nulles dont le produit est la matrice nulle » et la proposition D : « Il existe des matrices non nulles $A$ et $B$ telles que $AB=0$ et $BA=0$ ».`,
    r`**Étape 1 — Vérifier que $AB=0$.**
La ligne $1$ de $A$ est $\begin{pmatrix} 2 & -1 \end{pmatrix}$ et les colonnes de $B$ sont $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$. On a $2\times 1+(-1)\times 2=0$ et $2\times 1+(-1)\times 2=0$ ; la ligne $2$ de $A$ est le double de la ligne $1$, donc $AB=0$.

**Étape 2 — Calculer $BA$.**
$$BA=\begin{pmatrix} 1 & 1 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -4 & 2 \end{pmatrix}=\begin{pmatrix} 2-4 & -1+2 \\ 4-8 & -2+4 \end{pmatrix}=\begin{pmatrix} -2 & 1 \\ -4 & 2 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,2)$.**
Le coefficient $(1\,;\,2)$ de $BA$ vaut $1$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $BA$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
On calcule $AB$ et $AC$ : la ligne $\begin{pmatrix} 1 & 0 \end{pmatrix}$ de $A$ multipliée par les colonnes de $B$ ou de $C$ ne donne que des zéros, donc $AB=0$ et $AC=0$. Ainsi $AB=AC$.

**Étape 2 — Comparer $B$ et $C$.**
Pourtant $B\ne C$ puisque $B$ a pour coefficient $(2\,;\,2)$ le nombre $1$ et $C$ le nombre $5$. La simplification par $A$ conduit donc à une conclusion fausse.

**Étape 3 — Interpréter.**
$A$ n'est pas inversible et c'est un diviseur de zéro : on ne peut jamais simplifier par $A$ dans $AB=AC$ sans savoir que $A$ est inversible. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $AB=AC$ ne permet pas de conclure que $B=C$ ».`,
    r`**Étape 1 — Utiliser les diviseurs de zéro.**
Le cours montre que le produit de deux matrices non nulles peut être la matrice nulle. On ne peut donc pas déduire $B=0$ de $AB=0$ lorsque $A\ne 0$.

**Étape 2 — Donner un contre-exemple.**
Avec $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\ne 0$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}\ne 0$, on a $AB=0$.

**Étape 3 — Conclure.**
$B$ n'est pas nécessairement nulle : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Écrire la condition $AB=0$.**
La ligne $1$ de $A$ est $\begin{pmatrix} 1 & 2 \end{pmatrix}$ ; les deux lignes de $AB$ sont des multiples de cette ligne multipliée par les colonnes de $B$. Pour que $AB=0$, il faut et il suffit que
$$x+2\times(-1)=0 \qquad\text{et}\qquad 2+2\times(-1)=0.$$

**Étape 2 — Résoudre.**
La seconde égalité est vraie : $2-2=0$. La première donne $x-2=0$, donc $x=2$. Vérifions : pour $x=2$, $B=\begin{pmatrix} 2 & 2 \\ -1 & -1 \end{pmatrix}$ et
$$AB=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 2 & 2 \\ -1 & -1 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 3 — Conclure.**
La valeur cherchée est $x=2$.

> **Conclusion.** La valeur de $x$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier que $AB=0$.**
Les lignes de $A$ sont toutes deux égales à $\begin{pmatrix} 1 & 2 \end{pmatrix}$ et les colonnes de $B$ sont toutes deux proportionnelles à $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$, avec $1\times 2+2\times(-1)=0$. Ainsi $AB=0$.

**Étape 2 — Calculer $BA$.**
$$BA=\begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 1 & 2 \end{pmatrix}=\begin{pmatrix} 2+4 & 4+8 \\ -1-2 & -2-4 \end{pmatrix}=\begin{pmatrix} 6 & 12 \\ -3 & -6 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,1)$.**
Le coefficient $(1\,;\,1)$ de $BA$ vaut $6$. On observe que $AB=0$ n'entraîne pas $BA=0$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $BA$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Se rappeler la limite du cours.**
On ne peut jamais simplifier par $A$ dans $AB=AC$ sans savoir que $A$ est inversible. Ici $AB=0$, c'est-à-dire $AB=A\times 0$ : conclure $B=0$ revient à simplifier par $A$.

**Étape 2 — Utiliser l'inversibilité.**
Si $A$ est inversible, on multiplie $AB=0$ à gauche par $A^{-1}$ :
$$A^{-1}(AB)=A^{-1}0 \quad\text{donc}\quad B=0.$$
L'hypothèse « $A$ inversible » suffit donc.

**Étape 3 — Écarter les autres cas.**
Être carrée ou symétrique ne suffit pas : $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ est carrée, symétrique et non nulle, et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}\ne 0$ donne $AB=0$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « Lorsque $A$ est inversible ».`,
    r`**Étape 1 — Caractériser les matrices $B$ telles que $AB=0$.**
Pour $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} b_{11} & b_{12} \\ b_{21} & b_{22} \end{pmatrix}$, on a
$$AB=\begin{pmatrix} b_{11}+2b_{21} & b_{12}+2b_{22} \\ 2b_{11}+4b_{21} & 2b_{12}+4b_{22} \end{pmatrix}.$$
$AB=0$ équivaut donc à $b_{11}+2b_{21}=0$ et $b_{12}+2b_{22}=0$.

**Étape 2 — Tester chaque matrice.**
A : $b_{11}+2b_{21}=-2+2=0$ et $b_{12}+2b_{22}=2+2(-1)=0$ : vraie. B : $2+2(1)=4\ne 0$ : fausse. C : $-4+2(2)=0$ et $-2+2(1)=0$ : vraie. D : $1+2(-1)=-1\ne 0$ : fausse.

**Étape 3 — Conclure.**
Les matrices qui conviennent sont celles des propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} -2 & 2 \\ 1 & -1 \end{pmatrix}$ » et la proposition C : « $\begin{pmatrix} -4 & -2 \\ 2 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$A$ a pour ligne $\begin{pmatrix} 0 & 1 \end{pmatrix}$, donc $AB$ est nulle (la deuxième ligne de $A$ est nulle). En effet $A^2=0$.

**Étape 2 — Calculer $BA$.**
$$BA=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}=A.$$

**Étape 3 — Additionner et lire le coefficient.**
$AB+BA=0+A=A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, dont le coefficient $(1\,;\,2)$ vaut $1$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $AB+BA$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Construire un exemple.**
On reprend $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ : ces deux matrices sont non nulles et $AB=0$.

**Étape 2 — Calculer $BA$.**
$$BA=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$
Cet exemple donne aussi $BA=0$. Il faut donc un autre exemple pour avoir $BA\ne 0$.

**Étape 3 — Choisir un autre couple.**
Prenons $A=\begin{pmatrix} 1 & 2 \\ 1 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}$. Alors $AB=0$ mais $BA=\begin{pmatrix} 6 & 12 \\ -3 & -6 \end{pmatrix}\ne 0$. Un tel couple existe : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $A+B$ puis son carré.**
$$A+B=\begin{pmatrix} 1+1 & 1-1 \\ 1-1 & 1+1 \end{pmatrix}=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}=2I_2.$$
Ainsi
$$(A+B)^2=(2I_2)^2=4I_2=\begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}.$$

**Étape 2 — Vérifier par le développement.**
On a $AB=BA=0$ et
$$A^2=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix},\qquad B^2=\begin{pmatrix} 2 & -2 \\ -2 & 2 \end{pmatrix},$$
donc $(A+B)^2=A^2+AB+BA+B^2=A^2+B^2=\begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}$.

**Étape 3 — Lire le coefficient $(1\,;\,1)$.**
Le coefficient $(1\,;\,1)$ de $(A+B)^2$ vaut $4$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $(A+B)^2$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A est vraie : avec $A=\begin{pmatrix} 2 & -1 \\ -4 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 1 \\ 2 & 2 \end{pmatrix}$, on a $AB=0$ et $BA=\begin{pmatrix} -2 & 1 \\ -4 & 2 \end{pmatrix}\ne 0$.

**Étape 2 — Vérifier la proposition B.**
B est vraie : avec $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\ne 0$ et $B=-A=\begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix}\ne 0$, on a $AB=-A^2=0$ car $A^2=0$, et $A+B=0$.

**Étape 3 — Vérifier C et D.**
C est fausse : pour $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, on a $AB=0$ mais $A^2=A\ne 0$. De même $B^2=B\ne 0$, donc D est fausse. Les propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $BA$ peut être différente de la matrice nulle » et la proposition B : « $A+B$ peut être la matrice nulle ».`,
    r`**Étape 1 — Écrire $AB=0$.**
$$AB=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} a & b \\ c & d \end{pmatrix}=\begin{pmatrix} a+2c & b+2d \\ 2a+4c & 2b+4d \end{pmatrix}.$$
La deuxième ligne est le double de la première : $AB=0$ équivaut donc à $a+2c=0$ et $b+2d=0$.

**Étape 2 — Utiliser $a=2$ et $d=-2$.**
De $a+2c=0$ on tire $2+2c=0$, donc $c=-1$. De $b+2d=0$ on tire $b+2\times(-2)=0$, donc $b=4$.

**Étape 3 — Calculer $b+c$ et vérifier.**
On obtient $b+c=4+(-1)=3$. Vérification avec $B=\begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}$ :
$$AB=\begin{pmatrix} 2-2 & 4-4 \\ 4-4 & 8-8 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$
Le résultat est bien cohérent.

> **Conclusion.** On a $b+c=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la règle du cours.**
Le produit de deux matrices non nulles peut être nul : $A=0$ ou $B=0$ n'est donc pas une conclusion valable, et A est fausse. De même $AB=0$ n'entraîne pas $BA=0$ (C fausse) ni $A+B=0$ (D fausse).

**Étape 2 — Exploiter l'inversibilité.**
Si $A$ est inversible et $AB=0$, on multiplie à gauche par $A^{-1}$ :
$$A^{-1}(AB)=A^{-1}0,\quad\text{soit}\quad (A^{-1}A)B=0,\quad\text{donc}\quad I_nB=0,\quad\text{soit}\quad B=0.$$

**Étape 3 — Conclure.**
Seule la proposition B est vraie : lorsque $A$ est inversible, $AB=0$ impose $B=0$.

> **Conclusion.** La bonne réponse est la proposition B : « Si $A$ est inversible, alors $B=0$ ».`,
    r`**Étape 1 — Calculer $M=A+B$.**
$$M=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}+\begin{pmatrix} 0 & 0 \\ 0 & 3 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}.$$

**Étape 2 — Calculer $M^2$.**
$$M^2=\begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 9 \end{pmatrix}.$$
On peut aussi remarquer que $AB=BA=0$, donc $M^2=A^2+B^2=A+B^2$ avec $A^2=A$ et $B^2=3B$ : on retrouve $\begin{pmatrix} 1 & 0 \\ 0 & 9 \end{pmatrix}$.

**Étape 3 — Lire le coefficient $(2\,;\,2)$.**
Le coefficient $(2\,;\,2)$ de $M^2$ vaut $9$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $M^2$ vaut $\boxed{9}$.`,
  ],
  "exp-matrices-p2-s4": [
    r`**Étape 1 — Développer par distributivité.**
  Le produit matriciel est distributif à gauche et à droite, donc
  $$(A+B)^2=(A+B)(A+B)=A(A+B)+B(A+B)=A^2+AB+BA+B^2.$$
  On ne peut pas regrouper $AB$ et $BA$ sans hypothèse supplémentaire.

  **Étape 2 — Éliminer les autres propositions.**
  A et D supposent implicitement $AB=BA$. C oublie les deux termes croisés $AB$ et $BA$. Seule B est correcte.

  > **Conclusion.** La bonne réponse est la proposition B : « $A^2+AB+BA+B^2$ ».`,
    r`**Étape 1 — Calculer la somme $A+B$.**
  $$A+B=I_2+B=\begin{pmatrix} 2 & 2 \\ 3 & 5 \end{pmatrix}.$$

  **Étape 2 — Élever au carré.**
  $$(A+B)^2=\begin{pmatrix} 2 & 2 \\ 3 & 5 \end{pmatrix}\begin{pmatrix} 2 & 2 \\ 3 & 5 \end{pmatrix}=\begin{pmatrix} 4+6 & 4+10 \\ 6+15 & 6+25 \end{pmatrix}=\begin{pmatrix} 10 & 14 \\ 21 & 31 \end{pmatrix}.$$

  **Étape 3 — Lire le coefficient demandé.**
  Le coefficient $(1\,;\,2)$ vaut $14$. On peut aussi vérifier avec $A=I_2$ qui commute avec $B$ : $(I_2+B)^2=I_2+2B+B^2$, d'où le même résultat.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^2$ vaut $\boxed{14}$.`,
    r`**Étape 1 — Appliquer le cours.**
  Le cours donne $(A+B)^2=A^2+AB+BA+B^2$ : le terme du milieu est une somme de deux matrices a priori différentes.

  **Étape 2 — Exhiber un contre-exemple.**
  Avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, on calcule $AB=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$ et $BA=\begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}$. Ainsi $AB+BA=\begin{pmatrix} 4 & 2 \\ 4 & 4 \end{pmatrix}$, qui n'est pas égal à $2AB=\begin{pmatrix} 6 & 2 \\ 4 & 2 \end{pmatrix}$.

  **Étape 3 — Conclure.**
  L'égalité $(A+B)^2=A^2+2AB+B^2$ exige $AB=BA$, ce qui n'est pas toujours vrai : l'affirmation est fausse.

  > **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $AB$.**
  $$AB=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}.$$

  **Étape 2 — Calculer $BA$.**
  $$BA=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}=\begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}.$$

  **Étape 3 — Additionner et lire le coefficient.**
  $$AB+BA=\begin{pmatrix} 2+3 & 1+4 \\ 4+1 & 3+2 \end{pmatrix}=\begin{pmatrix} 5 & 5 \\ 5 & 5 \end{pmatrix}.$$
  Le coefficient $(1\,;\,1)$ vaut $5$. On remarque que $AB\ne BA$, donc $AB+BA$ n'est pas égal à $2AB$.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ de $AB+BA$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Calculer $A+B$.**
  $$A+B=\begin{pmatrix} 1+1 & 2+0 \\ 0+2 & 1+1 \end{pmatrix}=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}.$$

  **Étape 2 — Élever au carré.**
  $$(A+B)^2=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}=\begin{pmatrix} 4+4 & 4+4 \\ 4+4 & 4+4 \end{pmatrix}=\begin{pmatrix} 8 & 8 \\ 8 & 8 \end{pmatrix}.$$

  **Étape 3 — Choisir la proposition.**
  Cette matrice correspond à la proposition C. Les autres propositions sont fausses : A a été obtenue en oubliant de sommer les produits, B et D ont des coefficients hors diagonale erronés.

  > **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 8 & 8 \\ 8 & 8 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $A+B$.**
  $$A+B=\begin{pmatrix} 2+1 & 1+0 \\ 0+1 & 1+3 \end{pmatrix}=\begin{pmatrix} 3 & 1 \\ 1 & 4 \end{pmatrix}.$$

  **Étape 2 — Calculer le coefficient $(1\,;\,2)$ du carré.**
  C'est le produit scalaire de la ligne $1$ et de la colonne $2$ :
  $$(A+B)^2_{12}=3\times 1+1\times 4=3+4=7.$$

  **Étape 3 — Vérifier par le développement.**
  On a $A^2=\begin{pmatrix} 4 & 3 \\ 0 & 1 \end{pmatrix}$, $B^2=\begin{pmatrix} 1 & 0 \\ 4 & 9 \end{pmatrix}$, $AB=\begin{pmatrix} 3 & 3 \\ 1 & 3 \end{pmatrix}$ et $BA=\begin{pmatrix} 2 & 1 \\ 2 & 4 \end{pmatrix}$. Le coefficient $(1\,;\,2)$ de $A^2+AB+BA+B^2$ vaut $3+3+1+0=7$, ce qui confirme le résultat.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^2$ vaut $\boxed{7}$.`,
    r`**Étape 1 — Rappeler le développement exact.**
  Pour toutes matrices carrées $A$ et $B$ de même taille,
  $$(A+B)^2=A^2+AB+BA+B^2.$$
  Cette quantité égale $A^2+2AB+B^2$ si et seulement si $AB+BA=2AB$, c'est-à-dire $BA=AB$.

  **Étape 2 — Écarter les autres hypothèses.**
  A, B et C ne garantissent pas la commutativité : par exemple $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ sont inversibles mais ne commutent pas ; $AB=0$ n'entraîne pas $BA=0$ ; deux matrices symétriques ne commutent pas forcément.

  **Étape 3 — Conclure.**
  La condition suffisante et nécessaire est $AB=BA$, proposition D.

  > **Conclusion.** La bonne réponse est la proposition D : « $AB=BA$ ».`,
    r`**Étape 1 — Développer $(A+B)^2$.**
  La distributivité donne $(A+B)^2=A(A+B)+B(A+B)=A^2+AB+BA+B^2$ : la proposition A est vraie.

  **Étape 2 — Développer $(A-B)^2$.**
  De même, $(A-B)^2=(A-B)(A-B)=A^2-AB-BA+B^2$ : la proposition B est vraie. Aucun regroupement n'est nécessaire.

  **Étape 3 — Écarter C et D.**
  C et D remplacent $AB+BA$ par $2AB$ (ou $AB+BA$ par $2AB$ avec un signe) sans justification : elles sont fausses dès que $AB\ne BA$. Les propositions vraies sont A et B.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $(A+B)^2=A^2+AB+BA+B^2$ » et la proposition B : « $(A-B)^2=A^2-AB-BA+B^2$ ».`,
    r`**Étape 1 — Développer l'hypothèse.**
  On sait que $(A+B)^2=A^2+AB+BA+B^2$. L'égalité annoncée s'écrit donc
  $$A^2+AB+BA+B^2=A^2+2AB+B^2,$$
  soit, en simplifiant terme à terme, $BA=AB$.

  **Étape 2 — Conclure.**
  Les deux produits $AB$ et $BA$ sont égaux : les matrices $A$ et $B$ commutent.

  **Étape 3 — Vérifier sur un exemple.**
  Si $A=I_2$ et $B=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, on a $AB=BA=B$, et $(I_2+B)^2=I_2+2B+B^2$. La réciproque est d'ailleurs vraie.

  > **Conclusion.** La réponse est « AB=BA » : les produits $AB$ et $BA$ sont égaux.`,
    r`**Étape 1 — Développer $(A-B)^2$.**
  $$(A-B)^2=A^2-AB-BA+B^2.$$

  **Étape 2 — Calculer les produits.**
  $$AB=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}=\begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix},\qquad BA=\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}.$$
  De plus $A^2=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ et $B^2=\begin{pmatrix} 1 & 0 \\ 6 & 1 \end{pmatrix}$. Donc $(A-B)^2=\begin{pmatrix} 1-7-1+1 & 4-2-2+0 \\ 0-3-3+6 & 1-1-7+1 \end{pmatrix}=\begin{pmatrix} -6 & 0 \\ 0 & -6 \end{pmatrix}$.

  **Étape 3 — Vérifier directement.**
  $A-B=\begin{pmatrix} 0 & 2 \\ -3 & 0 \end{pmatrix}$ et $(A-B)^2=\begin{pmatrix} 0 & 2 \\ -3 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ -3 & 0 \end{pmatrix}=\begin{pmatrix} -6 & 0 \\ 0 & -6 \end{pmatrix}$. Le coefficient $(1\,;\,1)$ vaut $-6$.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ de $(A-B)^2$ vaut $\boxed{-6}$.`,
    r`**Étape 1 — Simplifier l'expression.**
  On sait que $(A+B)^2=A^2+AB+BA+B^2$. En retranchant $A^2+2AB+B^2$, il reste
  $$(A+B)^2-A^2-2AB-B^2=BA-AB.$$

  **Étape 2 — Calculer $AB$ et $BA$.**
  $$AB=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix},\qquad BA=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}.$$

  **Étape 3 — Différencier et lire le coefficient.**
  $$BA-AB=\begin{pmatrix} 1-3 & 1-1 \\ 2-2 & 3-1 \end{pmatrix}=\begin{pmatrix} -2 & 0 \\ 0 & 2 \end{pmatrix}.$$
  Le coefficient $(1\,;\,1)$ vaut $-2$. On contrôle aussi que $(A+B)^2=\begin{pmatrix} 6 & 4 \\ 4 & 6 \end{pmatrix}$ et $A^2+2AB+B^2=\begin{pmatrix} 8 & 4 \\ 4 & 4 \end{pmatrix}$.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ demandé vaut $\boxed{-2}$.`,
    r`**Étape 1 — Développer.**
  $$(A+B)^2=A^2+AB+BA+B^2.$$
  L'égalité $(A+B)^2=A^2+B^2$ équivaut donc à $AB+BA=0$.

  **Étape 2 — Écarter les autres propositions.**
  A est fausse : si $AB=0$, il reste $BA$ qui n'est pas forcément nul. B est fausse : $AB=BA$ donne $(A+B)^2=A^2+2AB+B^2$, pas $A^2+B^2$ en général. D est trop restrictive : elle est suffisante mais pas nécessaire, car $BA=-AB$ avec $AB\ne 0$ convient aussi.

  **Étape 3 — Exemple pour $AB+BA=0$.**
  Avec $A=\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$, on a $AB=\begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix}$ et $BA=\begin{pmatrix} -2 & 0 \\ 0 & 2 \end{pmatrix}$, donc $AB+BA=0$ bien que $AB\ne 0$.

  > **Conclusion.** La bonne réponse est la proposition C : « $AB+BA=0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
  A est vraie : c'est le développement $(A+B)^2=A^2+AB+BA+B^2$ obtenu par double distributivité, valable pour toutes matrices carrées de même taille. B est vraie : si $AB=BA$, alors $AB+BA=2AB$ et $(A+B)^2=A^2+2AB+B^2$.

  **Étape 2 — Vérifier C.**
  C est vraie : l'égalité $A^2+AB+BA+B^2=A^2+2AB+B^2$ donne $BA=AB$, donc les matrices commutent.

  **Étape 3 — Vérifier D.**
  D est fausse : avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, $(A+B)^2=\begin{pmatrix} 6 & 4 \\ 4 & 6 \end{pmatrix}$ alors que $A^2+B^2=\begin{pmatrix} 2 & 4 \\ 2 & 2 \end{pmatrix}$. Les propositions vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $(A+B)^2=A^2+AB+BA+B^2$ pour toutes matrices $A$ et $B$ », la proposition B : « Si $AB=BA$, alors $(A+B)^2=A^2+2AB+B^2$ » et la proposition C : « Si $(A+B)^2=A^2+2AB+B^2$, alors $AB=BA$ ».`,
    r`**Étape 1 — Calculer $A+B$.**
  $$A+B=\begin{pmatrix} 1+1 & 1+0 \\ 0+x & 1+1 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ x & 2 \end{pmatrix}.$$

  **Étape 2 — Calculer le coefficient $(1\,;\,1)$ du carré.**
  C'est le produit scalaire de la ligne $1$ et de la colonne $1$ :
  $$(A+B)^2_{11}=2\times 2+1\times x=4+x.$$

  **Étape 3 — Contrôler avec le développement.**
  On a $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $B^2=\begin{pmatrix} 1 & 0 \\ 2x & 1 \end{pmatrix}$, $AB=\begin{pmatrix} 1+x & 1 \\ x & 1 \end{pmatrix}$ et $BA=\begin{pmatrix} 1 & 1 \\ x & x+1 \end{pmatrix}$. Le coefficient $(1\,;\,1)$ de $A^2+AB+BA+B^2$ vaut $1+(1+x)+1+1=x+4$, ce qui confirme le résultat.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ de $(A+B)^2$ vaut $\boxed{x+4}$.`,
    r`**Étape 1 — Calculer $A^2$ et $B^2$.**
  $$A^2=\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}=\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}=-I_2,$$
  $$B^2=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}=\begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}=4I_2.$$

  **Étape 2 — Calculer $AB+BA$.**
  $$AB=\begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix},\qquad BA=\begin{pmatrix} -2 & 0 \\ 0 & 2 \end{pmatrix},$$
  donc $AB+BA=0$ : les matrices anticommutent.

  **Étape 3 — Conclure et vérifier.**
  $$(A+B)^2=A^2+AB+BA+B^2=-I_2+0+4I_2=3I_2=\begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix}.$$
  Directement, $A+B=\begin{pmatrix} 0 & 3 \\ 1 & 0 \end{pmatrix}$ et son carré vaut bien $\begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix}$. Le coefficient $(1\,;\,1)$ vaut $3$.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ de $(A+B)^2$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Simplifier l'expression.**
  $$(A+B)^2-(A^2+2AB+B^2)=(AB+BA)-2AB=BA-AB.$$

  **Étape 2 — Calculer $AB$ et $BA$.**
  $$AB=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}=\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix},$$
  $$BA=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}.$$

  **Étape 3 — Différencier et lire le coefficient.**
  $$BA-AB=\begin{pmatrix} 1-5 & 2-2 \\ 2-2 & 5-1 \end{pmatrix}=\begin{pmatrix} -4 & 0 \\ 0 & 4 \end{pmatrix}.$$
  Le coefficient $(1\,;\,1)$ vaut $-4$. Vérification directe : $A+B=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$ donc $(A+B)^2=\begin{pmatrix} 8 & 8 \\ 8 & 8 \end{pmatrix}$, tandis que $A^2+2AB+B^2=\begin{pmatrix} 12 & 8 \\ 8 & 4 \end{pmatrix}$ ; la différence a bien pour coefficient $(1\,;\,1)$ le nombre $-4$.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ de $(A+B)^2-(A^2+2AB+B^2)$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Vérifier A.**
  $A^2=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}=0$ et $B^2=\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}=0$. A est vraie.

  **Étape 2 — Vérifier B et D.**
  $A+B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, donc $(A+B)^2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2$ : B est vraie. Par ailleurs $AB=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $BA=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, donc $AB+BA=I_2$ et $(A+B)^2=AB+BA\ne 2AB$. Ainsi D est fausse.

  **Étape 3 — Vérifier C.**
  $AB\ne BA$ d'après les calculs précédents : C est fausse. Les propositions vraies sont A et B.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2=B^2=0$ » et la proposition B : « $(A+B)^2=I_2$ ».`,
    r`**Étape 1 — Calculer $AB$ et $BA$.**
  $$AB=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 3 & 0 \end{pmatrix}=\begin{pmatrix} 6 & 0 \\ 0 & 0 \end{pmatrix},\qquad BA=\begin{pmatrix} 0 & 0 \\ 3 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 6 \end{pmatrix}.$$

  **Étape 2 — Utiliser le développement.**
  Comme $A^2=0$ et $B^2=0$,
  $$(A+B)^2=A^2+AB+BA+B^2=AB+BA=\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}.$$

  **Étape 3 — Vérifier directement.**
  $A+B=\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$ et $(A+B)^2=\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}=\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}$. C'est la proposition A.

  > **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}$ ».`,
    r`**Étape 1 — Traduire la condition.**
  On a $(A+B)^2=A^2+2AB+B^2$ si et seulement si $AB=BA$.

  **Étape 2 — Calculer $AB$ et $BA$ en fonction de $x$.**
  $$AB=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ x & 1 \end{pmatrix}=\begin{pmatrix} 1+x & 1 \\ x & 1 \end{pmatrix},$$
  $$BA=\begin{pmatrix} 1 & 0 \\ x & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 1 \\ x & x+1 \end{pmatrix}.$$

  **Étape 3 — Résoudre $AB=BA$.**
  En comparant coefficient à coefficient : $1+x=1$ donne $x=0$ ; la condition $1=x+1$ redonne $x=0$ ; les autres coefficients coïncident alors. Pour $x=0$, $B=I_2$ commute bien avec $A$. La valeur cherchée est donc $x=0$.

  > **Conclusion.** La valeur du paramètre est $\boxed{0}$.`,
    r`**Étape 1 — Calculer les carrés.**
  $$A^2=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}=\begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}=4I_2,$$
  $$B^2=\begin{pmatrix} 3 & 0 \\ 0 & -3 \end{pmatrix}\begin{pmatrix} 3 & 0 \\ 0 & -3 \end{pmatrix}=\begin{pmatrix} 9 & 0 \\ 0 & 9 \end{pmatrix}=9I_2.$$

  **Étape 2 — Calculer $AB+BA$.**
  $$AB=\begin{pmatrix} 0 & -6 \\ 6 & 0 \end{pmatrix},\qquad BA=\begin{pmatrix} 0 & 6 \\ -6 & 0 \end{pmatrix},$$
  donc $AB+BA=0$ : les deux matrices anticommutent.

  **Étape 3 — Conclure et vérifier.**
  $$(A+B)^2=A^2+AB+BA+B^2=4I_2+0+9I_2=13I_2=\begin{pmatrix} 13 & 0 \\ 0 & 13 \end{pmatrix}.$$
  En effet $A+B=\begin{pmatrix} 3 & 2 \\ 2 & -3 \end{pmatrix}$ et son carré vaut $\begin{pmatrix} 9+4 & 6-6 \\ 6-6 & 4+9 \end{pmatrix}=\begin{pmatrix} 13 & 0 \\ 0 & 13 \end{pmatrix}$. Le coefficient $(1\,;\,1)$ vaut donc $13$.

  > **Conclusion.** Le coefficient $(1\,;\,1)$ de $(A+B)^2$ vaut $\boxed{13}$.`,
  ],
  "exp-matrices-p3-s0": [
    r`**Étape 1 — Rappeler la définition.**
La matrice identité $I_n$ est la matrice carrée de taille $n$ dont les coefficients diagonaux valent $1$ et tous les autres valent $0$.

**Étape 2 — Examiner les propositions.**
La proposition A a un dernier coefficient diagonal nul : ce n'est pas $I_3$. La proposition C est la matrice nulle et la D a tous ses coefficients égaux à $1$. Seule la proposition B a trois $1$ sur la diagonale et des $0$ ailleurs.

**Étape 3 — Conclure.**
La matrice identité $I_3$ est $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, soit la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Rappeler la structure de $I_n$.**
La matrice $I_n$ a $n$ lignes et $n$ colonnes. Ses seuls coefficients non nuls sont les coefficients diagonaux $(i\,;\,i)$, qui valent tous $1$.

**Étape 2 — Appliquer à $n=5$.**
La matrice $I_5$ possède donc exactement $5$ coefficients égaux à $1$, à savoir $(1\,;\,1)$, $(2\,;\,2)$, $(3\,;\,3)$, $(4\,;\,4)$ et $(5\,;\,5)$.

**Étape 3 — Conclure.**
Le nombre de coefficients égaux à $1$ dans $I_5$ est $5$.

> **Conclusion.** La matrice $I_5$ possède $\boxed{5}$ coefficients égaux à $1$.`,
    r`**Étape 1 — Énoncer la propriété de neutralité.**
Pour toute matrice $A$ de taille $n\times p$, on a $I_n A=A$ et $A I_p=A$. La matrice identité est l'élément neutre de la multiplication matricielle, comme $1$ pour les réels.

**Étape 2 — Vérifier les dimensions.**
Ici $I_n$ est de taille $n\times n$ et $A$ de taille $n\times p$ : le produit $I_n A$ existe et a pour taille $n\times p$. Le coefficient $(i\,;\,j)$ vaut $\sum_k \delta_{ik}a_{kj}=a_{ij}$.

**Étape 3 — Conclure.**
L'égalité $I_n A=A$ est vraie pour toute matrice $A$ de taille $n\times p$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Compter les coefficients de $I_4$.**
La matrice $I_4$ est de taille $4\times 4$, elle possède donc $4\times 4=16$ coefficients au total.

**Étape 2 — Compter les coefficients égaux à $1$.**
Seuls les coefficients diagonaux valent $1$ : il y en a $4$. Tous les coefficients situés hors de la diagonale valent $0$.

**Étape 3 — Calculer le nombre de zéros.**
Il reste $16-4=12$ coefficients nuls.

> **Conclusion.** La matrice $I_4$ possède $\boxed{12}$ coefficients égaux à $0$.`,
    r`**Étape 1 — Vérifier que le produit existe.**
$I_2$ est de taille $2\times 2$ et $A$ de taille $2\times 4$. Le nombre de colonnes de $I_2$ vaut $2$, égal au nombre de lignes de $A$ : le produit $I_2 A$ existe et a pour taille $2\times 4$.

**Étape 2 — Utiliser la neutralité à gauche.**
Pour toute matrice $A$ de taille $n\times p$, on a $I_n A=A$. Ici $n=2$ et $p=4$, donc $I_2 A=A$.

**Étape 3 — Choisir la proposition.**
On obtient $I_2 A=A$, ce qui correspond à la proposition A. Les matrices $I_2$ et $I_4$ n'ont pas la bonne taille pour être égales à $I_2A$.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
$A$ est carrée d'ordre $2$, donc $A I_2=A$ et $I_2 A=A$. Ainsi
$$A I_2+I_2 A=A+A=2A.$$

**Étape 2 — Calculer la matrice obtenue.**
$$2A=2\begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}=\begin{pmatrix} 4 & 6 \\ 2 & 8 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,2)$.**
Le coefficient situé ligne $1$, colonne $2$ vaut $6$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A I_2+I_2 A$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Déterminer l'identité à droite.**
$A$ est de taille $3\times 2$. Pour que $A I$ existe avec $I$ identité, il faut $I=I_2$ : $A I_2=A$.

**Étape 2 — Déterminer l'identité à gauche.**
Pour que $I A$ existe, il faut que $I$ ait $3$ lignes et $3$ colonnes : $I_3 A=A$. Les candidats $I_2A$ ou $AI_3$ n'ont pas de sens (tailles incompatibles).

**Étape 3 — Choisir la proposition.**
L'égalité correcte est $A I_2=A$ et $I_3 A=A$, soit la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $A I_2=A$ et $I_3 A=A$ ».`,
    r`**Étape 1 — Simplifier les produits.**
$A$ est carrée d'ordre $3$, donc $A I_3=A$ et $I_3 A=A$. Par conséquent
$$A I_3+I_3 A=A+A=2A.$$

**Étape 2 — Calculer le coefficient $(2\,;\,3)$ de $2A$.**
Le coefficient $(2\,;\,3)$ de $A$ vaut $6$, donc celui de $2A$ vaut $2\times 6=12$.

**Étape 3 — Vérifier.**
$2A=\begin{pmatrix} 2 & 4 & 6 \\ 8 & 10 & 12 \\ 14 & 16 & 18 \end{pmatrix}$, dont le coefficient $(2\,;\,3)$ est bien $12$.

> **Conclusion.** Le coefficient $(2\,;\,3)$ de $A I_3+I_3 A$ vaut $\boxed{12}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$I_n$ est diagonale : ses coefficients hors diagonale sont nuls et ses coefficients diagonaux valent $1$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B est fausse : $I_n$ a $n$ coefficients égaux à $1$, ce n'est pas la matrice nulle. C est vraie : multiplier une matrice par le réel $\lambda$ multiplie tous ses coefficients par $\lambda$, donc les coefficients diagonaux de $\lambda I_n$ valent $\lambda$ et les autres restent nuls.

**Étape 3 — Vérifier la proposition D.**
Pour $A$ carrée d'ordre $n$, $A I_n=A$ et $I_n A=A$ : D est vraie. Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I_n$ est une matrice diagonale », la proposition C : « pour tout réel $\lambda$, la matrice $\lambda I_n$ a tous ses coefficients diagonaux égaux à $\lambda$ » et la proposition D : « pour toute matrice carrée $A$ d'ordre $n$, $A I_n=I_n A=A$ ».`,
    r`**Étape 1 — Appliquer la règle des dimensions.**
$I_4$ est de taille $4\times 4$ et $I_7$ de taille $7\times 7$. Pour que le produit $I_4 I_7$ existe, il faudrait que le nombre de colonnes de $I_4$, soit $4$, égale le nombre de lignes de $I_7$, soit $7$.

**Étape 2 — Conclure sur l'existence.**
Or $4\ne 7$. Le produit $I_4 I_7$ n'est donc pas défini, même si les deux matrices sont des matrices identité. Seul $I_4 I_4=I_4$ ou $I_7 I_7=I_7$ a un sens.

**Étape 3 — Conclure.**
Le produit $I_4 I_7$ n'existe pas : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Développer $(I_2+A)^2$.**
$I_2$ commute avec $A$, donc
$$(I_2+A)^2=I_2^2+2I_2A+A^2=I_2+2A+A^2.$$
En retranchant $A^2$ :
$$(I_2+A)^2-A^2=I_2+2A.$$

**Étape 2 — Calculer $I_2+2A$.**
$$I_2+2A=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}+\begin{pmatrix} 4 & -2 \\ 6 & 0 \end{pmatrix}=\begin{pmatrix} 5 & -2 \\ 6 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(2\,;\,1)$.**
Le coefficient situé ligne $2$, colonne $1$ vaut $6$.

> **Conclusion.** Le coefficient $(2\,;\,1)$ de $(I_2+A)^2-A^2$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Traduire l'égalité matricielle.**
Dire que $A-I_n$ est la matrice nulle signifie que tous ses coefficients sont nuls, c'est-à-dire $a_{ij}-(I_n)_{ij}=0$ pour tous $i,j$.

**Étape 2 — Lire les coefficients.**
Sur la diagonale, $a_{ii}-1=0$ donne $a_{ii}=1$. Hors de la diagonale, $a_{ij}-0=0$ donne $a_{ij}=0$. La matrice $A$ a donc exactement les coefficients de $I_n$.

**Étape 3 — Choisir la proposition.**
Ainsi $A=I_n$, ce qui correspond à la proposition D. Les autres propositions ne suffisent pas : une matrice diagonale ou symétrique n'est pas forcément égale à $I_n$.

> **Conclusion.** La bonne réponse est la proposition D : « $A=I_n$ ».`,
    r`**Étape 1 — Vérifier $I_2$, $2I_2$ et la matrice nulle.**
Pour toute matrice $B$ de taille $2\times 2$, $I_2B=BI_2=B$, donc $I_2$ commute avec tout le monde. De même $(2I_2)B=2B=B(2I_2)$. Enfin $0\times B=0=B\times 0$ : la matrice nulle commute aussi avec toute matrice.

**Étape 2 — Tester la dernière matrice.**
Posons $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Alors
$$AB=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\ne BA=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}.$$
Donc $A$ ne commute pas avec toute matrice $2\times 2$.

**Étape 3 — Conclure.**
Les matrices qui commutent avec toute matrice $2\times 2$ sont $I_2$, $2I_2$ et la matrice nulle : propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I_2$ », la proposition B : « $2I_2$ » et la proposition C : « la matrice nulle ».`,
    r`**Étape 1 — Simplifier les facteurs.**
$A$ est carrée d'ordre $2$, donc $A I_2=A$ et $I_2 A=A$. Ainsi
$$(A I_2)(I_2 A)=A\times A=A^2.$$

**Étape 2 — Calculer le coefficient $(2\,;\,2)$ de $A^2$.**
La ligne $2$ de $A$ est $\begin{pmatrix} 3 & 4 \end{pmatrix}$ et la colonne $2$ de $A$ est $\begin{pmatrix} 2 \\ 4 \end{pmatrix}$, donc
$$(A^2)_{22}=3\times 2+4\times 4=6+16=22.$$

**Étape 3 — Vérifier.**
$A^2=\begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}$ : le coefficient $(2\,;\,2)$ vaut bien $22$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $(A I_2)(I_2 A)$ vaut $\boxed{22}$.`,
    r`**Étape 1 — Compter les coefficients diagonaux.**
La matrice $I_n$ est de taille $n\times n$. Ses seuls coefficients non nuls sont les $n$ coefficients diagonaux $(1\,;\,1),\dots,(n\,;\,n)$, tous égaux à $1$.

**Étape 2 — Vérifier pour $n\ge 2$.**
Tous les autres coefficients, au nombre de $n^2-n=n(n-1)$, valent $0$. Pour $n\ge 2$, on a bien $n\ge 2$ coefficients non nuls, et non $1$ seulement.

**Étape 3 — Choisir la proposition.**
Le nombre de coefficients non nuls de $I_n$ est $n$, soit la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ ».`,
    r`**Étape 1 — Utiliser la commutativité avec $I_2$.**
$I_2$ commute avec $A$, donc on peut développer :
$$(I_2+A)(I_2-A)=I_2^2-I_2A+AI_2-A^2=I_2-A^2.$$

**Étape 2 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}=\begin{pmatrix} 4 & 0 \\ 2+3 & 9 \end{pmatrix}=\begin{pmatrix} 4 & 0 \\ 5 & 9 \end{pmatrix}.$$

**Étape 3 — Calculer $I_2-A^2$ et lire le coefficient.**
$$I_2-A^2=\begin{pmatrix} 1-4 & 0 \\ -5 & 1-9 \end{pmatrix}=\begin{pmatrix} -3 & 0 \\ -5 & -8 \end{pmatrix}.$$
Le coefficient $(2\,;\,1)$ vaut $-5$.

> **Conclusion.** Le coefficient $(2\,;\,1)$ de $(I_2+A)(I_2-A)$ vaut $\boxed{-5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$I_n$ commute avec $A$, donc $(I_n+A)A=A+ A^2=A(I_n+A)$ : A est vraie. De même $(I_n-A)A=A-A^2=A(I_n-A)$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
Les deux matrices $I_n+A$ et $I_n-A$ sont des polynômes en $I_n$ et $A$, qui commutent : $(I_n+A)(I_n-A)=I_n-A^2=(I_n-A)(I_n+A)$. C est vraie.

**Étape 3 — Vérifier la proposition D.**
D est fausse en général : avec $A=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, $I_2+A=\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, qui ne commute pas avec $B=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ (calcul direct). Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I_n+A$ commute avec $A$ », la proposition B : « $I_n-A$ commute avec $A$ » et la proposition C : « $I_n+A$ commute avec $I_n-A$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}=\begin{pmatrix} 9 & 3+3 \\ 0 & 9 \end{pmatrix}=\begin{pmatrix} 9 & 6 \\ 0 & 9 \end{pmatrix}.$$

**Étape 2 — Identifier $x$ et $y$.**
$$xA+yI_2=\begin{pmatrix} 3x+y & x \\ 0 & 3x+y \end{pmatrix}.$$
En comparant avec $A^2$, on obtient $x=6$ puis $3\times 6+y=9$, donc $y=9-18=-9$.

**Étape 3 — Calculer $x+y$ et vérifier.**
$x+y=6-9=-3$. Vérification : $6A-9I_2=\begin{pmatrix} 18-9 & 6 \\ 0 & 18-9 \end{pmatrix}=\begin{pmatrix} 9 & 6 \\ 0 & 9 \end{pmatrix}=A^2$.

> **Conclusion.** On a $x+y=\boxed{-3}$.`,
    r`**Étape 1 — Développer le produit.**
$A$ commute avec $I_n$, donc
$$(A-I_n)(A+I_n)=A^2+AI_n-I_nA-I_n^2=A^2-I_n.$$

**Étape 2 — Utiliser $A^2=I_n$.**
En remplaçant $A^2$ par $I_n$ :
$$(A-I_n)(A+I_n)=I_n-I_n=0.$$

**Étape 3 — Choisir la proposition.**
Le produit est la matrice nulle, ce qui correspond à la proposition C. On notera que ce produit de deux matrices peut être nul sans qu'aucun facteur ne soit nul, par exemple si $A\ne I_n$.

> **Conclusion.** La bonne réponse est la proposition C : « la matrice nulle ».`,
    r`**Étape 1 — Calculer $B^2$ et $2B$.**
$$B=I_2+A=\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix},\qquad B^2=\begin{pmatrix} 4 & 4 \\ 0 & 4 \end{pmatrix},\qquad 2B=\begin{pmatrix} 4 & 2 \\ 0 & 4 \end{pmatrix}.$$

**Étape 2 — Calculer $B^2-2B$.**
$$B^2-2B=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}.$$

**Étape 3 — Vérifier par le calcul littéral.**
$B^2-2B=(I_2+A)^2-2(I_2+A)=I_2+2A+A^2-2I_2-2A=A^2-I_2$. Or $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, donc $A^2-I_2=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ : le coefficient $(1\,;\,2)$ vaut bien $2$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $B^2-2B$ vaut $\boxed{2}$.`,
  ],
  "exp-matrices-p3-s1": [
    r`**Étape 1 — Rappeler la définition de $A^0$.**
Pour toute matrice carrée $A$ d'ordre $n$, on pose $A^0=I_n$. Ici $A$ est de taille $2\times 2$, donc $A^0=I_2$.

**Étape 2 — Écrire $I_2$.**
$$I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(2\,;\,2)$.**
Le coefficient situé ligne $2$, colonne $2$, est un coefficient diagonal : il vaut $1$. Les coefficients de $A$ n'interviennent pas dans $A^0$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $A^0$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la définition.**
$A^2=AA$. On multiplie la ligne $1$ de $A$ par les colonnes de $A$, puis la ligne $2$ par les colonnes de $A$.

**Étape 2 — Calculer.**
$$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1\times 1+2\times 0 & 1\times 2+2\times 1 \\ 0\times 1+1\times 0 & 0\times 2+1\times 1 \end{pmatrix}=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Choisir la proposition.**
On obtient la proposition B. La proposition A est $A$ elle-même, la C est $2A$ et la D comporte un coefficient $(2\,;\,1)$ erroné.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser la définition par récurrence.**
Pour une matrice carrée $A$, on définit $A^0=I_n$ puis $A^{k+1}=A^kA$ pour tout $k\in\mathbb{N}$.

**Étape 2 — Appliquer avec $k=2$.**
On obtient $A^{3}=A^{2+1}=A^2A$. L'ordre des facteurs est imposé : on multiplie $A^2$ par $A$.

**Étape 3 — Conclure.**
L'égalité $A^3=A^2A$ est vraie pour toute matrice carrée $A$. La réponse est vrai.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $A^4=(A^2)^2$.**
$$A^4=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,2)$.**
Le coefficient ligne $1$, colonne $2$ de $A^4$ vaut $4$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^4$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$

**Étape 2 — Calculer $A^3$.**
$$A^3=A^2A=I_2A=A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}.$$

**Étape 3 — Choisir la proposition.**
On obtient $A^3=A$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire le coefficient $(1\,;\,1)$ de $A^2$.**
C'est le produit scalaire de la ligne $1$ de $A$, $\begin{pmatrix} 2 & 1 \end{pmatrix}$, et de la colonne $1$ de $A$, $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

**Étape 2 — Calculer.**
$$(A^2)_{11}=2\times 2+1\times 1=4+1=5.$$

**Étape 3 — Vérifier.**
$A^2=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$, donc le coefficient $(1\,;\,1)$ vaut bien $5$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^2$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $A^3=A^2A$.**
$$A^3=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix}.$$

**Étape 3 — Choisir la proposition.**
On retrouve la proposition C. La A est $A^2$, la B est $A$ et la D est $A^4$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tous entiers $k,\ell\ge 0$, la règle $A^{k+\ell}=A^kA^\ell$ découle de la définition par récurrence. A est vraie.

**Étape 2 — Vérifier B et C.**
B est vraie : $(A^k)^\ell=A^{k\ell}$. C est vraie : $A^k$ et $A^\ell$ sont deux puissances d'une même matrice $A$, elles commutent donc, $A^kA^\ell=A^{k+\ell}=A^\ell A^k$. C'est le cours.

**Étape 3 — Vérifier D.**
D est fausse : $A^0=I_n$ et non $0$. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^{k+\ell}=A^kA^\ell$ », la proposition B : « $(A^k)^\ell=A^{k\ell}$ » et la proposition C : « $A^kA^\ell=A^\ell A^k$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $A^3=A^2A$.**
$$A^3=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 2+4 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,2)$.**
Le coefficient $(1\,;\,2)$ vaut $6$. Plus généralement, $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$ pour tout $n\in\mathbb{N}$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^3$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Énoncer la règle des puissances d'une puissance.**
Pour toute matrice carrée $A$ et tous entiers $k,\ell\ge 0$, on a $(A^k)^\ell=A^{k\ell}$. Cette règle se démontre par récurrence sur $\ell$.

**Étape 2 — Appliquer avec $k=2$ et $\ell=3$.**
$$(A^2)^3=A^{2\times 3}=A^6.$$
On peut aussi écrire $(A^2)^3=A^2A^2A^2=A^{2+2+2}=A^6$.

**Étape 3 — Conclure.**
L'égalité est vraie pour toute matrice carrée $A$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les premières puissances.**
$$A^2=\begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix},\qquad A^3=\begin{pmatrix} 1 & 9 \\ 0 & 1 \end{pmatrix}.$$
On conjecture $A^n=\begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Justifier.**
Pour $n=0$, $A^0=I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : la formule est vraie. Si $A^n=\begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$, alors
$$A^{n+1}=A^nA=\begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 3n+3 \\ 0 & 1 \end{pmatrix}.$$
La formule est donc vraie pour tout $n$.

**Étape 3 — Calculer pour $n=7$.**
Le coefficient $(1\,;\,2)$ de $A^7$ vaut $3\times 7=21$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^7$ vaut $\boxed{21}$.`,
    r`**Étape 1 — Calculer les premières puissances.**
En posant $A=\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, on obtient
$$A^2=\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}=-I_2,\qquad A^4=(A^2)^2=(-I_2)^2=I_2.$$

**Étape 2 — Décomposer l'exposant $2027$.**
On écrit $2027=4\times 506+3$. Ainsi, en utilisant $(A^4)^{506}=I_2$ :
$$A^{2027}=(A^4)^{506}A^3=A^3.$$

**Étape 3 — Calculer $A^3$.**
$A^3=A^2A=(-I_2)A=-A=\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier que $A^2=0$.**
$$A^2=\begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}=\begin{pmatrix} 1-1 & 1-1 \\ -1+1 & -1+1 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 2 — En déduire $A^{2025}$.**
Comme $2025\ge 2$, on écrit $A^{2025}=A^2A^{2023}=0\times A^{2023}=0$. Toutes les puissances $A^n$ avec $n\ge 2$ sont nulles.

**Étape 3 — Lire le coefficient $(1\,;\,1)$.**
La matrice $A^{2025}$ est la matrice nulle, donc son coefficient $(1\,;\,1)$ vaut $0$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^{2025}$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Utiliser $(A^k)^\ell=A^{k\ell}$.**
Ici $(A^2)^2=A^{2\times 2}=A^4$. En élevant $A^2$ au carré :
$$(A^2)^2=\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 8 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,2)$.**
Le coefficient $(1\,;\,2)$ de $(A^2)^2$ vaut $8$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A^2)^2$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Vérifier $A^2=I_2$.**
$$A^2=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$
La proposition A est vraie.

**Étape 2 — Utiliser la parité de l'exposant.**
$A^{2k}=(A^2)^k=I_2$ et $A^{2k+1}=(A^2)^kA=A$. Or $2024$ est pair et $2025$ est impair, donc $A^{2024}=I_2$ et $A^{2025}=A$. Les propositions B et C sont vraies.

**Étape 3 — Vérifier D.**
$A^3=A^2A=A\ne 0$ : D est fausse. Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^2=I_2$ », la proposition B : « $A^{2025}=A$ » et la proposition C : « $A^{2024}=I_2$ ».`,
    r`**Étape 1 — Calculer $A^{10}$ et $B^{10}$.**
Pour $A=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$, on obtient $A^n=I_2+nN=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$. De même $B^n=\begin{pmatrix} 1 & 0 \\ n & 1 \end{pmatrix}$. Ainsi
$$A^{10}=\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix},\qquad B^{10}=\begin{pmatrix} 1 & 0 \\ 10 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer le coefficient $(1\,;\,1)$ du produit.**
$$(A^{10}B^{10})_{11}=1\times 1+10\times 10=1+100=101.$$

**Étape 3 — Vérifier.**
Le produit complet vaut $\begin{pmatrix} 101 & 10 \\ 10 & 1 \end{pmatrix}$ : le coefficient $(1\,;\,1)$ est bien $101$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^{10}B^{10}$ vaut $\boxed{101}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2=\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$

**Étape 2 — Retrancher $A$ puis $I_2$.**
$$A^2-A=\begin{pmatrix} 2-1 & 1-1 \\ 1-1 & 1-0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=I_2.$$
Donc $A^2-A-I_2=I_2-I_2=0$, la matrice nulle.

**Étape 3 — Choisir la proposition.**
On obtient la matrice nulle, soit la proposition D. Cette relation permet d'ailleurs de calculer les puissances de $A$ de proche en proche.

> **Conclusion.** La bonne réponse est la proposition D : « la matrice nulle ».`,
    r`**Étape 1 — Calculer les puissances successives.**
$$A^2=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},\quad A^3=\begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix},\quad A^4=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}.$$

**Étape 2 — Continuer jusqu'à $A^6$.**
$$A^5=A^4A=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 8 & 5 \\ 5 & 3 \end{pmatrix},$$
$$A^6=A^5A=\begin{pmatrix} 8 & 5 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 13 & 8 \\ 8 & 5 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient $(1\,;\,1)$.**
Le coefficient $(1\,;\,1)$ de $A^6$ vaut $13$. On reconnaît les nombres de Fibonacci $1,2,3,5,8,13$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^6$ vaut $\boxed{13}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Les trois égalités $A^{k+\ell}=A^kA^\ell$, $(A^k)^\ell=A^{k\ell}$ et $A^kA^\ell=A^\ell A^k$ sont les règles de calcul des puissances d'une même matrice : A, B et C sont vraies.

**Étape 2 — Vérifier D.**
D est fausse : la définition est $A^{k+1}=A^kA$, c'est-à-dire une multiplication, et non $A+A^k$. Par exemple pour $k=0$, $A^1=A$ alors que $A+A^0=A+I_n\ne A$ en général.

**Étape 3 — Conclure.**
Les égalités toujours vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A^{k+\ell}=A^kA^\ell$ », la proposition B : « $(A^k)^\ell=A^{k\ell}$ » et la proposition C : « $A^kA^\ell=A^\ell A^k$ ».`,
    r`**Étape 1 — Calculer $A^5$ et $B^3$.**
$A$ et $B$ sont du type $I_2+N$ avec $N^2=0$, donc $A^n=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$ et $B^n=\begin{pmatrix} 1 & 0 \\ 2n & 1 \end{pmatrix}$. Ainsi
$$A^5=\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix},\qquad B^3=\begin{pmatrix} 1 & 0 \\ 6 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer le coefficient $(1\,;\,1)$.**
$$(A^5B^3)_{11}=1\times 1+10\times 6=1+60=61.$$

**Étape 3 — Vérifier.**
Le produit complet vaut $\begin{pmatrix} 61 & 10 \\ 6 & 1 \end{pmatrix}$ : le coefficient $(1\,;\,1)$ est bien $61$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^5B^3$ vaut $\boxed{61}$.`,
  ],
  "exp-matrices-p3-s2": [
    r`**Étape 1 — Appliquer la formule des puissances diagonales.**
Pour $D=\operatorname{diag}(d_1,d_2,d_3)$ et $k\in\mathbb{N}^*$, on a $D^k=\operatorname{diag}(d_1^k,d_2^k,d_3^k)$.

**Étape 2 — Calculer le coefficient visé.**
Ici $d_2=5$ et $k=3$, donc le coefficient $(2\,;\,2)$ de $D^3$ vaut $5^3=125$.

**Étape 3 — Vérifier.**
$D^3=\operatorname{diag}(2^3,5^3,3^3)=\operatorname{diag}(8,125,27)$. Le coefficient $(2\,;\,2)$ est bien $125$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $D^3$ vaut $\boxed{125}$.`,
    r`**Étape 1 — Reconnaître une matrice diagonale.**
$D=\operatorname{diag}(-1,2)$ est diagonale. Pour tout $k\in\mathbb{N}^*$, $D^k=\operatorname{diag}((-1)^k,2^k)$.

**Étape 2 — Calculer pour $k=2$.**
$(-1)^2=1$ et $2^2=4$, donc
$$D^2=\begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}.$$

**Étape 3 — Écarter les distracteurs.**
A garde un signe faux sur le second coefficient, B garde $-1$ au lieu de $1$ et D donne $-2$ au lieu de $1$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$ ».`,
    r`**Étape 1 — Appliquer la formule.**
$D=\operatorname{diag}(1/2,3)$, donc pour tout $k\in\mathbb{N}^*$,
$$D^k=\operatorname{diag}\left(\left(\frac{1}{2}\right)^k,3^k\right)=\operatorname{diag}(2^{-k},3^k).$$

**Étape 2 — Calculer le coefficient $(1\,;\,1)$ pour $k=3$.**
$$\left(\frac{1}{2}\right)^3=\frac{1}{8}=0,125.$$

**Étape 3 — Vérifier.**
$D^3=\operatorname{diag}(1/8,27)$ : le coefficient $(1\,;\,1)$ vaut bien $0,125$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $D^3$ vaut $\boxed{0.125}$.`,
    r`**Étape 1 — Écrire le produit de deux matrices diagonales.**
Soient $D=\operatorname{diag}(d_1,\dots,d_n)$ et $E=\operatorname{diag}(e_1,\dots,e_n)$. Pour $i\neq j$, le coefficient $(i\,;\,j)$ de $DE$ est la somme $\sum_k d_{ik}e_{kj}$ dans laquelle chaque terme est nul, car $d_{ik}=0$ si $k\neq i$ et $e_{kj}=0$ si $k\neq j$.

**Étape 2 — Lire les coefficients diagonaux.**
Pour $i=j$, le coefficient $(i\,;\,i)$ de $DE$ vaut $d_i e_i$. Donc $DE=\operatorname{diag}(d_1e_1,\dots,d_ne_n)$ est diagonal.

**Étape 3 — Conclure.**
Le produit de deux matrices diagonales de même taille est toujours diagonal.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Énoncer la formule du cours.**
Si $D=\operatorname{diag}(d_1,\dots,d_n)$ et $k\in\mathbb{N}^*$, alors $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$.

**Étape 2 — Éliminer les autres propositions.**
A et D remplacent la puissance $k$-ième de chaque coefficient par sa multiplication par $k$, ce qui n'est vrai que pour $k=1$. C ne donne même pas une matrice de taille $n$ et additionne des coefficients. B est exactement la formule du cours.

**Étape 3 — Vérifier sur un exemple.**
Avec $D=\operatorname{diag}(1/2,3)$ et $k=3$, la formule B donne $\operatorname{diag}(1/8,27)$, alors que $3D=\operatorname{diag}(3/2,9)$ est faux.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{diag}(d_1^k,\dots,d_n^k)$ ».`,
    r`**Étape 1 — Appliquer la formule avec $k=3$.**
$D=\operatorname{diag}(2,-1,3)$, donc
$$D^3=\operatorname{diag}(2^3,(-1)^3,3^3)=\operatorname{diag}(8,-1,27).$$

**Étape 2 — Lire le coefficient $(2\,;\,2)$.**
Le deuxième coefficient diagonal vaut $(-1)^3=-1$.

**Étape 3 — Vérifier.**
Une puissance impaire conserve le signe de $-1$. On obtient bien $-1$, et non $1$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $D^3$ vaut $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $D=\operatorname{diag}(d_1,\dots,d_n)$, la formule du cours donne $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ pour tout $k\in\mathbb{N}$ (avec la convention $D^0=I_n$) : A et B sont vraies.

**Étape 2 — Examiner C.**
C propose $D^k=\operatorname{diag}(k d_1,\dots,k d_n)=kD$. C'est faux en général : avec $D=\operatorname{diag}(2,3)$ et $k=2$, $D^2=\operatorname{diag}(4,9)$ alors que $2D=\operatorname{diag}(4,6)$. C est fausse.

**Étape 3 — Vérifier D.**
Les puissances d'une même matrice vérifient $D^kD^\ell=D^{k+\ell}$ : D est vraie. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ », la proposition B : « $D^0=I_n$ » et la proposition D : « $D^k D^\ell = D^{k+\ell}$ ».`,
    r`**Étape 1 — Calculer $D^2$.**
$D=\operatorname{diag}(1/2,3)$ est diagonale, donc
$$D^2=\operatorname{diag}\left(\left(\frac{1}{2}\right)^2,3^2\right)=\operatorname{diag}\left(\frac{1}{4},9\right).$$

**Étape 2 — Sommer les coefficients diagonaux.**
La somme vaut $\frac{1}{4}+9=\frac{1}{4}+\frac{36}{4}=\frac{37}{4}=9,25$.

**Étape 3 — Vérifier.**
$$D^2=\begin{pmatrix} 1/4 & 0 \\ 0 & 9 \end{pmatrix},$$
dont la somme des coefficients diagonaux est bien $9,25$.

> **Conclusion.** La somme des coefficients diagonaux de $D^2$ vaut $\boxed{9.25}$.`,
    r`**Étape 1 — Appliquer la formule avec $k=3$.**
Pour $D=\operatorname{diag}(1/2,3)$,
$$D^3=\operatorname{diag}\left(\left(\frac{1}{2}\right)^3,3^3\right)=\operatorname{diag}\left(\frac{1}{8},27\right).$$

**Étape 2 — Écrire la matrice.**
$$D^3=\begin{pmatrix} 1/8 & 0 \\ 0 & 27 \end{pmatrix}.$$

**Étape 3 — Choisir la proposition.**
A et B multiplient les coefficients par $3$ au lieu d'élever à la puissance $3$ ; C donne $3^2=9$ au lieu de $27$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 1/8 & 0 \\ 0 & 27 \end{pmatrix}$ ».`,
    r`**Étape 1 — Appliquer la formule avec $k=5$.**
$D=\operatorname{diag}(1/2,-1,2)$, donc
$$D^5=\operatorname{diag}\left(\left(\frac{1}{2}\right)^5,(-1)^5,2^5\right).$$

**Étape 2 — Calculer le coefficient $(1\,;\,1)$.**
$$\left(\frac{1}{2}\right)^5=\frac{1}{2^5}=\frac{1}{32}=0,03125.$$

**Étape 3 — Vérifier.**
$D^5=\operatorname{diag}(0,03125,-1,32)$ : le coefficient $(1\,;\,1)$ vaut bien $0,03125$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $D^5$ vaut $\boxed{0.03125}$.`,
    r`**Étape 1 — Calculer $D^4$.**
$D=\operatorname{diag}(1/2,-1,3)$ est diagonale, donc
$$D^4=\operatorname{diag}\left(\left(\frac{1}{2}\right)^4,(-1)^4,3^4\right)=\operatorname{diag}\left(\frac{1}{16},1,81\right).$$

**Étape 2 — Sommer les coefficients diagonaux.**
$$\frac{1}{16}+1+81=82+\frac{1}{16}=\frac{1313}{16}=82,0625.$$

**Étape 3 — Vérifier.**
$D^4=\operatorname{diag}(0,0625,1,81)$ : la somme des coefficients diagonaux vaut $0,0625+1+81=82,0625$.

> **Conclusion.** La somme des coefficients diagonaux de $D^4$ vaut $\boxed{82.0625}$.`,
    r`**Étape 1 — Calculer $D^3$ avec la formule du cours.**
$D=\operatorname{diag}(2,-1,1/2)$, donc
$$D^3=\operatorname{diag}\left(2^3,(-1)^3,\left(\frac{1}{2}\right)^3\right)=\operatorname{diag}\left(8,-1,\frac{1}{8}\right).$$

**Étape 2 — Vérifier les propositions A, B et C.**
Par la règle $D^{k+\ell}=D^kD^\ell$, on a $D^3=D^2D$ et $D^3=DD^2$ : A et B sont vraies. La matrice $\operatorname{diag}(8,-1,1/8)$ correspond à C : C est vraie.

**Étape 3 — Examiner D.**
D propose $\operatorname{diag}(6,-3,3/2)=3D$, obtenu en multipliant par $3$ au lieu d'élever au cube. $3D$ n'est pas $D^3$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $D^2 D$ », la proposition B : « $D D^2$ » et la proposition C : « $\operatorname{diag}(8,-1,1/8)$ ».`,
    r`**Étape 1 — Appliquer la formule des puissances diagonales.**
$D=\operatorname{diag}(3,2)$ est diagonale, donc pour tout $n\in\mathbb{N}$,
$$D^n=\operatorname{diag}(3^n,2^n).$$

**Étape 2 — Lire le coefficient $(1\,;\,1)$.**
Le coefficient $(1\,;\,1)$ de $D^n$ est donc $3^n$.

**Étape 3 — Vérifier pour $n=0$, $n=1$, $n=2$.**
Pour $n=0$, $D^0=I_2$ et $3^0=1$. Pour $n=1$, le coefficient est $3=3^1$. Pour $n=2$, $D^2=\operatorname{diag}(9,4)$ et $3^2=9$. La formule est cohérente.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $D^n$ vaut $\boxed{3^n}$.`,
    r`**Étape 1 — Appliquer la convention $D^0=I_n$.**
Pour toute matrice carrée $D$ de taille $n$, on pose $D^0=I_n$. Ici $D$ est de taille $2$, donc $D^0=I_2$.

**Étape 2 — Vérifier avec la formule diagonale.**
On peut aussi écrire $D^0=\operatorname{diag}((1/2)^0,3^0)=\operatorname{diag}(1,1)=I_2$, ce qui confirme le résultat.

**Étape 3 — Choisir la proposition.**
B est $D$ elle-même, C est la matrice nulle et D a un coefficient diagonal faux. Seule la proposition A donne $I_2$.

> **Conclusion.** La bonne réponse est la proposition A : « $I_2$ ».`,
    r`**Étape 1 — Calculer $D^4$.**
$D=\operatorname{diag}(1/2,3)$, donc
$$D^4=\operatorname{diag}\left(\left(\frac{1}{2}\right)^4,3^4\right)=\operatorname{diag}\left(\frac{1}{16},81\right).$$

**Étape 2 — Multiplier les coefficients diagonaux.**
$$\frac{1}{16}\times 81=\frac{81}{16}=5,0625.$$

**Étape 3 — Vérifier.**
$1/16=0,0625$ et $0,0625\times 81=5,0625$. Le produit est bien $5,0625$.

> **Conclusion.** Le produit des coefficients diagonaux de $D^4$ vaut $\boxed{5.0625}$.`,
    r`**Étape 1 — Exprimer le coefficient $(2\,;\,2)$ de $D^n$.**
$D=\operatorname{diag}(1/2,3)$, donc pour tout $n\in\mathbb{N}$,
$$D^n=\operatorname{diag}(2^{-n},3^n).$$
Le coefficient $(2\,;\,2)$ de $D^n$ est donc $3^n$.

**Étape 2 — Résoudre l'inégalité $3^n>100$.**
On calcule les puissances successives : $3^3=27$, $3^4=81$ et $3^5=243$. Comme $81<100<243$, on a $3^4\le 100$ et $3^5>100$.

**Étape 3 — Conclure.**
La fonction $n\mapsto 3^n$ est strictement croissante, donc le plus petit entier $n\geq 1$ tel que $3^n>100$ est $n=5$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $D=\operatorname{diag}(d_1,\dots,d_n)$ et $k\in\mathbb{N}^*$, le cours donne $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ : A est vraie. Le produit de deux matrices diagonales de même taille est diagonal (les coefficients hors diagonale restent nuls) : B est vraie.

**Étape 2 — Examiner C.**
C est fausse : avec $D=\operatorname{diag}(-1,1)$, on a $D^2=\operatorname{diag}(1,1)=I_2$ alors que $D\neq I_2$. Une matrice diagonale non triviale peut avoir une puissance égale à $I_n$.

**Étape 3 — Vérifier D.**
$D^k$ est diagonale pour tout $k\in\mathbb{N}^*$ d'après la formule de A, donc tous ses coefficients hors diagonale sont nuls : D est vraie. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $k\in\mathbb{N}^*$, $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ », la proposition B : « Le produit de deux matrices diagonales de même taille est une matrice diagonale » et la proposition D : « Pour tout $k\in\mathbb{N}^*$, les coefficients hors de la diagonale de $D^k$ sont nuls ».`,
    r`**Étape 1 — Appliquer la formule des puissances diagonales.**
$D=\operatorname{diag}(2,-1,1/2)$, donc pour tout $n\in\mathbb{N}^*$,
$$D^n=\operatorname{diag}(2^n,(-1)^n,2^{-n}).$$

**Étape 2 — Calculer le coefficient $(2\,;\,2)$ pour $n=2026$.**
$2026$ est pair, donc $(-1)^{2026}=1$.

**Étape 3 — Choisir la proposition.**
Le coefficient $(2\,;\,2)$ vaut $1$, ce qui correspond à la proposition B. $-1$ correspondrait à un exposant impair, $2026$ est l'exposant lui-même et $0$ n'est pas un coefficient diagonal de $D^{2026}$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Calculer $D^3$.**
$D=\operatorname{diag}(1/2,3)$, donc
$$D^3=\operatorname{diag}\left(\left(\frac{1}{2}\right)^3,3^3\right)=\operatorname{diag}\left(\frac{1}{8},27\right).$$

**Étape 2 — Former le rapport.**
Le coefficient $(2\,;\,2)$ vaut $27$ et le coefficient $(1\,;\,1)$ vaut $1/8$. Leur rapport est
$$\frac{27}{1/8}=27\times 8=216.$$

**Étape 3 — Vérifier.**
$216\times\frac{1}{8}=27$, donc le rapport est bien $216$.

> **Conclusion.** Le rapport demandé vaut $\boxed{216}$.`,
    r`**Étape 1 — Calculer $D^2$.**
$D=\operatorname{diag}(2,-1,1/2)$, donc
$$D^2=\operatorname{diag}\left(2^2,(-1)^2,\left(\frac{1}{2}\right)^2\right)=\operatorname{diag}\left(4,1,\frac{1}{4}\right).$$

**Étape 2 — Calculer $D^3$.**
$$D^3=\operatorname{diag}\left(2^3,(-1)^3,\left(\frac{1}{2}\right)^3\right)=\operatorname{diag}\left(8,-1,\frac{1}{8}\right).$$

**Étape 3 — Comparer aux propositions.**
A et B correspondent aux calculs ci-dessus : elles sont vraies. C vaut $3D$ et non $D^3$ : fausse. D comporte $(-1)^2=-1$, ce qui est faux puisque $(-1)^2=1$. Les propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $D^2=\operatorname{diag}(4,1,1/4)$ » et la proposition B : « $D^3=\operatorname{diag}(8,-1,1/8)$ ».`,
  ],
  "exp-matrices-p3-s3": [
    r`**Étape 1 — Développer $(A+B)^2$.**
Par distributivité, $(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2$, sans utiliser la commutativité.

**Étape 2 — Utiliser $AB=BA$.**
Comme $AB=BA$, on peut regrouper $AB+BA=2AB$. Donc
$$(A+B)^2=A^2+2AB+B^2.$$

**Étape 3 — Lire le coefficient.**
Le coefficient de $AB$ dans ce développement est $2$. C'est le coefficient $\binom{2}{1}=2$ de la formule du binôme.

> **Conclusion.** Le coefficient de $AB$ dans $(A+B)^2$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule du binôme.**
Comme $AB=BA$, la formule du binôme pour les matrices permutables donne
$$(A+B)^3=\sum_{k=0}^{3}\binom{3}{k}A^kB^{3-k}.$$

**Étape 2 — Développer la somme.**
Les coefficients binomiaux sont $1,3,3,1$ :
$$(A+B)^3=A^3+3A^2B+3AB^2+B^3.$$

**Étape 3 — Éliminer les autres propositions.**
B oublie les termes mixtes, C donne des coefficients $2$ au lieu de $3$ et D omet les coefficients binomiaux. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $A^3+3A^2B+3AB^2+B^3$ ».`,
    r`**Étape 1 — Écrire la formule du binôme.**
Pour $n=4$ et $AB=BA$,
$$(A+B)^4=\sum_{k=0}^{4}\binom{4}{k}A^kB^{4-k}.$$

**Étape 2 — Calculer $\binom{4}{2}$.**
$$\binom{4}{2}=\frac{4\times 3}{2\times 1}=6.$$

**Étape 3 — Vérifier.**
La ligne $4$ du triangle de Pascal est $1$, $4$, $6$, $4$, $1$ : le coefficient central est bien $6$. On peut aussi écrire
$$(A+B)^4=A^4+4A^3B+6A^2B^2+4AB^3+B^4,$$
où l'on voit apparaître $\binom{4}{2}=6$ devant $A^2B^2$.

> **Conclusion.** Le coefficient $\binom{4}{2}$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Développer sans commutativité.**
$(A+B)^2=A^2+AB+BA+B^2$.

**Étape 2 — Utiliser l'hypothèse.**
Si $AB=BA$, alors $AB+BA=2AB$, donc
$$(A+B)^2=A^2+2AB+B^2.$$
C'est le cas $n=2$ de la formule du binôme pour deux matrices qui commutent.

**Étape 3 — Vérifier.**
Avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, on a $AB=BA=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$, et les deux membres valent $\begin{pmatrix} 4 & 12 \\ 0 & 4 \end{pmatrix}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Énoncer le théorème.**
Si $A,B\in\mathcal{M}_n(\mathbb{R})$ vérifient $AB=BA$, alors pour tout $n\in\mathbb{N}$,
$$(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}.$$
La commutativité $AB=BA$ est l'hypothèse essentielle.

**Étape 2 — Éliminer les autres propositions.**
A donne $A=I_n$, ce qui n'a aucune raison d'être vrai ; B impose $AB=0$, condition sans rapport avec la formule ; D impose $A=B$, cas très particulier. Seule C, $AB=BA$, est la condition du théorème.

**Étape 3 — Conclure.**
La condition suffisante demandée est $AB=BA$.

> **Conclusion.** La bonne réponse est la proposition C : « $AB=BA$ ».`,
    r`**Étape 1 — Vérifier que $A$ et $B$ commutent.**
Les deux matrices sont de la forme $I_2+\lambda N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$. Donc $AB=BA$.

**Étape 2 — Appliquer la formule du binôme.**
$$(A+B)^2=A^2+2AB+B^2.$$
On a $A+B=\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}$, donc
$$(A+B)^2=\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}=\begin{pmatrix} 4 & 12 \\ 0 & 4 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1\,;\,2)$ vaut $2\times 3+3\times 2=12$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^2$ vaut $\boxed{12}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $A=B$, alors $AB=A^2=BA$ : A est vraie. Si $A=I_n$, alors $I_nB=B=BI_n$ pour toute matrice carrée $B$ de taille $n$ : B est vraie.

**Étape 2 — Examiner C.**
C est fausse : avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, on obtient $AB=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $BA=\begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}$, qui sont différentes.

**Étape 3 — Vérifier D.**
Si $AB=BA$, alors $(A+B)^2=A^2+AB+BA+B^2=A^2+2AB+B^2$ : D est vraie. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A=B$, alors $AB=BA$ », la proposition B : « Si $A=I_n$, alors $AB=BA$ pour toute matrice carrée $B$ de taille $n$ » et la proposition D : « Si $AB=BA$, alors $(A+B)^2=A^2+2AB+B^2$ ».`,
    r`**Étape 1 — Appliquer la formule du binôme.**
Comme $AB=BA$, dans $(A+B)^5$ le terme en $A^kB^{5-k}$ a pour coefficient $\binom{5}{k}$. Pour $A^2B^3$, on a $k=2$.

**Étape 2 — Calculer $\binom{5}{2}$.**
$$\binom{5}{2}=\frac{5\times 4}{2\times 1}=10.$$

**Étape 3 — Vérifier.**
Par symétrie $\binom{5}{2}=\binom{5}{3}=10$ : le terme $A^2B^3$ et le terme $A^3B^2$ ont bien le même coefficient $10$.

> **Conclusion.** Le coefficient de $A^2B^3$ dans $(A+B)^5$ vaut $\boxed{10}$.`,
    r`**Étape 1 — Vérifier les trois premières égalités.**
Si $AB=BA$, alors $(A+B)^2=A^2+2AB+B^2$ : A est vraie. Le cas $n=3$ de la formule du binôme donne $(A+B)^3=A^3+3A^2B+3AB^2+B^3$ : B est vraie. Enfin $(A+B)^2=A^2+AB+BA+B^2$ est vraie même sans commutativité, donc a fortiori ici : C est vraie.

**Étape 2 — Examiner D.**
D affirme $(A+B)^3=A^3+B^3$, ce qui oublie les termes mixtes. Avec $A=B=I_2$, on aurait $(A+B)^3=(2I_2)^3=8I_2$ alors que $A^3+B^3=2I_2$ : D est fausse.

**Étape 3 — Conclure.**
L'égalité qui n'est pas toujours vraie est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $(A+B)^3=A^3+B^3$ ».`,
    r`**Étape 1 — Vérifier la commutativité.**
$$AB=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix},\qquad BA=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}.$$
On a bien $AB=BA$.

**Étape 2 — Calculer $A+B$ puis son carré.**
$$A+B=\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix},\qquad (A+B)^2=\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1\,;\,2)$ vaut $1\times 2+2\times 1=4$. On retrouve aussi $A^2+2AB+B^2=I_2+2B+2B=I_2+4B=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^2$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la commutativité.**
$A$ et $B$ sont de la forme $I_2+\lambda N$ avec $N^2=0$, donc $AB=BA$. La formule du binôme s'applique :
$$(A+B)^3=A^3+3A^2B+3AB^2+B^3.$$

**Étape 2 — Calculer $A+B$ et son cube.**
$$A+B=\begin{pmatrix} 2 & 5 \\ 0 & 2 \end{pmatrix}.$$
Pour $M=\begin{pmatrix} 2 & 5 \\ 0 & 2 \end{pmatrix}$, on a $M^2=\begin{pmatrix} 4 & 20 \\ 0 & 4 \end{pmatrix}$ et
$$M^3=M^2M=\begin{pmatrix} 8 & 4\times 5+20\times 2 \\ 0 & 8 \end{pmatrix}=\begin{pmatrix} 8 & 60 \\ 0 & 8 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1\,;\,2)$ vaut $60$. Vérification par la formule : $A^3$ a pour coefficient $6$, $3A^2B$ donne $3\times 9=27$... Plus simplement, $A+B=2I_2+5N$ et $(A+B)^3=8I_2+3\times 4\times 5N=8I_2+60N$, d'où $60$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^3$ vaut $\boxed{60}$.`,
    r`**Étape 1 — Vérifier A et B.**
Le théorème affirme que si $AB=BA$, alors
$$(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}=\sum_{k=0}^{n}\binom{n}{k}A^{n-k}B^k.$$
Les propositions A et B sont donc vraies.

**Étape 2 — Examiner C.**
C affirme $(A+B)^n=A^n+B^n$, ce qui omet tous les termes mixtes. Avec $A=B=I_2$ et $n=2$, $(A+B)^2=4I_2$ alors que $A^2+B^2=2I_2$ : C est fausse.

**Étape 3 — Vérifier D.**
Si $AB=BA$, alors $(AB)^n=A^nB^n$ : en effet, on peut regrouper les facteurs $A$ et $B$ grâce à la commutativité. D est vraie. Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$ », la proposition B : « $(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^{n-k}B^k$ » et la proposition D : « $(AB)^n=A^nB^n$ ».`,
    r`**Étape 1 — Calculer $\binom{5}{2}$.**
$$\binom{5}{2}=\frac{5\times 4}{2\times 1}=10.$$

**Étape 2 — Calculer $\binom{5}{1}$.**
$$\binom{5}{1}=5.$$

**Étape 3 — Additionner et reconnaître Pascal.**
$$\binom{5}{2}+\binom{5}{1}=10+5=15=\binom{6}{2}.$$
On retrouve bien la relation de Pascal $\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}$ avec $n=5$ et $k=2$. C'est cette relation qui permet, dans la démonstration du théorème, de passer du rang $n$ au rang $n+1$ en regroupant les termes de même degré.

> **Conclusion.** La valeur de $\binom{5}{2}+\binom{5}{1}$ est $\boxed{15}$.`,
    r`**Étape 1 — Développer $(A+B)^2$.**
Sans commutativité,
$$(A+B)^2=A^2+AB+BA+B^2.$$

**Étape 2 — Comparer à $A^2+2AB+B^2$.**
La différence vaut
$$(A+B)^2-(A^2+2AB+B^2)=BA-AB.$$
Or $AB\neq BA$ signifie $BA-AB\neq 0$. Donc $(A+B)^2\neq A^2+2AB+B^2$.

**Étape 3 — Conclure et illustrer.**
L'affirmation est vraie : l'égalité $(A+B)^2=A^2+2AB+B^2$ équivaut exactement à $AB=BA$. Par exemple, avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, on a $(A+B)^2=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$ alors que $A^2+2AB+B^2=\begin{pmatrix} 6 & 4 \\ 4 & 4 \end{pmatrix}$ : les deux membres diffèrent bien.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $A+B$.**
$$A+B=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}+\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}.$$

**Étape 2 — Calculer le carré.**
$$(A+B)^2=\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}.$$

**Étape 3 — Écarter les distracteurs.**
A vaut $A^2+B^2=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$, B vaut $A^2+2AB+B^2=\begin{pmatrix} 6 & 4 \\ 4 & 4 \end{pmatrix}$, expression incorrecte car $AB\neq BA$, et D est une matrice symétrique sans rapport. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser la formule du binôme.**
$A$ et $B$ commutent, donc
$$(A+B)^4=\sum_{k=0}^{4}\binom{4}{k}A^kB^{4-k}.$$
Le coefficient $(1\,;\,2)$ de $A^kB^{4-k}$ vaut $k+2(4-k)=8-k$, car $A^k$ a pour coefficient $k$ et $B^{4-k}$ a pour coefficient $2(4-k)$.

**Étape 2 — Sommer avec les coefficients binomiaux.**
$$(1\times 8)+(4\times 7)+(6\times 6)+(4\times 5)+(1\times 4)=8+28+36+20+4=96.$$

**Étape 3 — Vérifier directement.**
$A+B=\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}$, donc $(A+B)^2=\begin{pmatrix} 4 & 12 \\ 0 & 4 \end{pmatrix}$ et $(A+B)^4=\begin{pmatrix} 16 & 4\times 12+12\times 4 \\ 0 & 16 \end{pmatrix}=\begin{pmatrix} 16 & 96 \\ 0 & 16 \end{pmatrix}$. Le coefficient $(1\,;\,2)$ est bien $96$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^4$ vaut $\boxed{96}$.`,
    r`**Étape 1 — Examiner A.**
A est fausse : la formule du binôme n'est pas valable pour deux matrices carrées quelconques, il faut l'hypothèse $AB=BA$. Par exemple, avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, on a $(A+B)^2=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$ alors que $A^2+2AB+B^2=\begin{pmatrix} 6 & 4 \\ 4 & 4 \end{pmatrix}$.

**Étape 2 — Vérifier B, C et D.**
B est exactement le théorème : vraie. C est vraie : sans commutativité, $(AB)^n=A^nB^n$ est faux en général, et l'énoncé dit « en général ». Pour D, $A$ et $-B$ commutent aussi, donc $(A-B)^n=(A+(-B))^n=\sum_{k=0}^{n}\binom{n}{k}A^{n-k}(-B)^k=\sum_{k=0}^{n}\binom{n}{k}(-1)^kA^{n-k}B^k$ : D est vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour que $(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$ pour tout $n\in\mathbb{N}$, il suffit que $AB=BA$ », la proposition C : « En général, pour deux matrices carrées $A$ et $B$, $(AB)^n\neq A^nB^n$ » et la proposition D : « Si $AB=BA$, alors $(A-B)^n=\sum_{k=0}^{n}\binom{n}{k}(-1)^kA^{n-k}B^k$ ».`,
    r`**Étape 1 — Regrouper les termes dans la démonstration.**
Dans la démonstration par récurrence, on écrit
$$(A+B)^{n+1}=\sum_{k=0}^{n}\binom{n}{k}\left(A^{k+1}B^{n-k}+A^kB^{n-k+1}\right).$$
Le coefficient de $A^kB^{n+1-k}$ est la somme de deux coefficients binomiaux : $\binom{n}{k-1}$ (venant du premier terme) et $\binom{n}{k}$ (venant du second).

**Étape 2 — Reconnaître la relation de Pascal.**
La relation du cours est
$$\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise $k+1$ au lieu de $k-1$, C remplace l'addition par un produit et D par une différence. Seule B est la relation de Pascal.

> **Conclusion.** La bonne réponse est la proposition B : « $\binom{n}{k}+\binom{n}{k-1}=\binom{n+1}{k}$ ».`,
    r`**Étape 1 — Vérifier que $A$ et $B$ commutent.**
$A=2I_2+N$ et $B=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$. Ces deux matrices sont des polynômes en $N$, donc elles commutent : $AB=BA$.

**Étape 2 — Calculer $A+B$ puis son cube.**
$$A+B=\begin{pmatrix} 3 & 2 \\ 0 & 3 \end{pmatrix}=3I_2+2N.$$
Comme $N^2=0$,
$$(A+B)^3=(3I_2+2N)^3=27I_2+3\times 9\times 2N=(27I_2+54N)=\begin{pmatrix} 27 & 54 \\ 0 & 27 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1\,;\,2)$ vaut $54$. On peut aussi développer par la formule du binôme : $A^3$ donne $12$, $3A^2B$ donne $24$, $3AB^2$ donne $15$ et $B^3$ donne $3$, soit $12+24+15+3=54$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^3$ vaut $\boxed{54}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la formule du binôme pour matrices permutables : vraie. Pour B, $(A-B)^2=(A-B)(A-B)=A^2-AB-BA+B^2$ et $AB=BA$ donne $A^2-2AB+B^2$ : B est vraie. Pour C, $(A+B)(A-B)=A^2-AB+BA-B^2=A^2-B^2$ car $AB=BA$ : C est vraie.

**Étape 2 — Examiner D.**
D affirme $(A+B)^2=A^2+B^2$, ce qui oublie $2AB$. Avec $A=B=I_2$, $(A+B)^2=4I_2$ alors que $A^2+B^2=2I_2$ : D est fausse.

**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}$ », la proposition B : « $(A-B)^2=A^2-2AB+B^2$ » et la proposition C : « $(A+B)(A-B)=A^2-B^2$ ».`,
  ],
  "exp-matrices-p3-s4": [
    r`**Étape 1 — Appliquer la formule du binôme.**
  La matrice $I$ commute avec $N$, donc
  $$(I+N)^n=\sum_{k=0}^{n}\binom{n}{k}N^k=I+nN+\binom{n}{2}N^2+\cdots+N^n.$$

  **Étape 2 — Utiliser $N^2=0$.**
  Tous les termes d'indice $k \ge 2$ contiennent un facteur $N^2$ et sont donc nuls : $(I+N)^n=I+nN$. La proposition B est la bonne. A est fausse pour $n \ge 2$ et $N \ne 0$, C et D sont des confusions de formules.

  > **Conclusion.** La bonne réponse est la proposition B : « $I+nN$ ».`,
    r`**Étape 1 — Vérifier que $N^2=0$.**
  $$N^2=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

  **Étape 2 — Calculer $A^5$.**
  D'après le cours, $(I+N)^5=I+5N=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}+\begin{pmatrix} 0 & 15 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 15 \\ 0 & 1 \end{pmatrix}$.

  **Étape 3 — Lire le coefficient.**
  Le coefficient $(1\,;\,2)$ de $A^5$ vaut $15$. On peut vérifier pour $A^2=I+2N=\begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, ce qui est cohérent.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^5$ vaut $\boxed{15}$.`,
    r`**Étape 1 — Écrire $A=I+N$.**
  On pose $N=A-I_2=\begin{pmatrix} 0 & 4 \\ 0 & 0 \end{pmatrix}$. Alors $N^2=0$.

  **Étape 2 — Appliquer la formule.**
  Pour tout $n \in \mathbb{N}$, $A^n=(I_2+N)^n=I_2+nN=\begin{pmatrix} 1 & 4n \\ 0 & 1 \end{pmatrix}$.

  **Étape 3 — Remplacer $n$ par $7$.**
  $$A^7=\begin{pmatrix} 1 & 4\times 7 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 28 \\ 0 & 1 \end{pmatrix}.$$
  Le coefficient $(1\,;\,2)$ vaut $28$.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^7$ vaut $\boxed{28}$.`,
    r`**Étape 1 — Développer par le binôme.**
  $I$ commute avec $N$, donc $(I+N)^n=I+nN+\binom{n}{2}N^2+\cdots$. Comme $N^2=0$, tous les termes à partir du rang $2$ sont nuls.

  **Étape 2 — Conclure.**
  Pour tout $n \in \mathbb{N}$, $(I+N)^n=I+nN$ (la formule reste vraie pour $n=0$ et $n=1$). L'affirmation est donc vraie.

  **Étape 3 — Vérifier sur un exemple.**
  Si $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, alors $(I+N)^2=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=I+2N$, ce qui confirme la formule.

  > **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier $N$.**
  On écrit $A=I_2+N$ avec $N=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. On calcule $N^2=0$.

  **Étape 2 — Calculer $A^{10}$.**
  La formule $(I+N)^n=I+nN$ donne
  $$A^{10}=I_2+10N=\begin{pmatrix} 1 & 20 \\ 0 & 1 \end{pmatrix}.$$

  **Étape 3 — Éliminer les autres propositions.**
  B oublie le facteur $2$ de $N$ ; C remplace $I_2$ par $10I_2$ ; D confond avec une puissance de $2$ ($2^{10}=1024$). La proposition A est correcte.

  > **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 1 & 20 \\ 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire $A=2I_2+N$.**
  $$A=\begin{pmatrix} 2 & 3 \\ 0 & 2 \end{pmatrix}=2I_2+N \qquad\text{avec}\qquad N=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}.$$
  On a $N^2=0$ et $2I_2$ commute avec $N$.

  **Étape 2 — Appliquer la formule du binôme.**
  $$A^n=(2I_2+N)^n=2^nI_2+n\,2^{n-1}N=\begin{pmatrix} 2^n & 3n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}.$$

  **Étape 3 — Calculer pour $n=4$.**
  Le coefficient $(1\,;\,2)$ vaut $3\times 4\times 2^3=3\times 4\times 8=96$. On contrôle : $A^2=\begin{pmatrix} 4 & 12 \\ 0 & 4 \end{pmatrix}$ et le carré de cette matrice a bien pour coefficient $(1\,;\,2)$ le nombre $4\times 12+12\times 4=96$.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^4$ vaut $\boxed{96}$.`,
    r`**Étape 1 — Calculer $A-2I_2$.**
  $$N=A-2I_2=\begin{pmatrix} 2 & 5 \\ 0 & 2 \end{pmatrix}-\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}=\begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}.$$

  **Étape 2 — Vérifier la nilpotence.**
  $N^2=0$ : les termes diagonaux sont nuls et le seul terme non nul est en position $(1\,;\,2)$, or la ligne $2$ de $N$ est nulle. C'est bien la condition de l'énoncé.

  **Étape 3 — Choisir la proposition.**
  La matrice $N$ obtenue correspond à la proposition C. A est $A$ elle-même, B est $A-I_2$ et D garde un $2$ diagonal erroné.

  > **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier A.**
  $N^3=N^2\times N=0\times N=0$ : A est vraie.

  **Étape 2 — Vérifier B et C.**
  $(I+N)(I-N)=I-N+N-N^2=I-0=I$ : B est vraie. Pour tout entier $k \ge 1$, le binôme tronqué donne $(I+N)^k=I+kN$ puisque $N^2=0$ : C est vraie.

  **Étape 3 — Vérifier D.**
  Si $N$ était inversible, en multipliant $N^2=0$ par $N^{-1}$ on obtiendrait $N=0$, ce qui est absurde car la matrice nulle n'est pas inversible. D est fausse. Les propositions vraies sont A, B et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $N^3=0$ », la proposition B : « $(I+N)(I-N)=I$ » et la proposition C : « Pour tout entier $k \ge 1$, $(I+N)^k=I+kN$ ».`,
    r`**Étape 1 — Écrire $A=I_2+N$.**
  On pose $N=A-I_2=\begin{pmatrix} 0 & 0 \\ 5 & 0 \end{pmatrix}$. Alors $N^2=0$, car la colonne $1$ de $N$ multipliée par la ligne $1$ nulle donne $0$.

  **Étape 2 — Calculer $A^4$.**
  $$A^4=(I_2+N)^4=I_2+4N=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}+\begin{pmatrix} 0 & 0 \\ 20 & 0 \end{pmatrix}=\begin{pmatrix} 1 & 0 \\ 20 & 1 \end{pmatrix}.$$

  **Étape 3 — Lire le coefficient.**
  Le coefficient $(2\,;\,1)$ de $A^4$ vaut $20$. Vérification : $A^2=\begin{pmatrix} 1 & 0 \\ 10 & 1 \end{pmatrix}$ et le carré donne bien $20$ en position $(2\,;\,1)$.

  > **Conclusion.** Le coefficient $(2\,;\,1)$ de $A^4$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Se rappeler la règle.**
  En général, $(AB)^n=\underbrace{AB\,AB\cdots AB}_{n\text{ facteurs}}$ ne se réorganise pas en $A^nB^n$, car on ne peut pas échanger $B$ et $A$ sans commutativité.

  **Étape 2 — Donner un contre-exemple.**
  Pour $n=2$, prenons $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$. Alors $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $B^2=\begin{pmatrix} 1 & 0 \\ 4 & 1 \end{pmatrix}$ et $A^2B^2=\begin{pmatrix} 9 & 2 \\ 4 & 1 \end{pmatrix}$. Or $AB=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$, donc $(AB)^2=\begin{pmatrix} 11 & 4 \\ 8 & 3 \end{pmatrix}\ne A^2B^2$.

  **Étape 3 — Conclure.**
  L'égalité est fausse en général : la réponse est faux.

  > **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire $A=3I_2+N$.**
  $$A=3I_2+N \qquad\text{avec}\qquad N=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}, \qquad N^2=0.$$
  La matrice $3I_2$ commute avec $N$ : la formule du binôme s'applique.

  **Étape 2 — Développer $(3I_2+N)^3$.**
  $$(3I_2+N)^3=(3I_2)^3+3(3I_2)^2N+3(3I_2)N^2+N^3=27I_2+27N.$$

  **Étape 3 — Calculer le coefficient $(1\,;\,2)$.**
  $$A^3=27I_2+27\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 27 & 54 \\ 0 & 27 \end{pmatrix}.$$
  Le coefficient $(1\,;\,2)$ vaut $54$. On vérifie : $A^2=\begin{pmatrix} 9 & 12 \\ 0 & 9 \end{pmatrix}$ puis $A^2A=\begin{pmatrix} 27 & 54 \\ 0 & 27 \end{pmatrix}$.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^3$ vaut $\boxed{54}$.`,
    r`**Étape 1 — Décomposer $A$.**
  $A=2I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$. Les matrices $2I_2$ et $N$ commutent.

  **Étape 2 — Développer.**
  Seuls les deux premiers termes du binôme subsistent :
  $$(2I_2+N)^n=(2I_2)^n+n(2I_2)^{n-1}N=2^nI_2+n\,2^{n-1}N.$$

  **Étape 3 — Écrire la matrice.**
  $$A^n=\begin{pmatrix} 2^n & n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}.$$
  C'est la proposition D. A remplace $2^{n-1}$ par $2^n$, B oublie le facteur $n$ et C confond $n\,2^{n-1}$ avec $n^2$.

  > **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 2^n & n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier que $N^2=0$.**
  La matrice $N$ n'a qu'un coefficient non nul en position $(1\,;\,2)$. Le produit $N^2$ a pour coefficient $(i\,;\,j)$ la somme $\sum_k n_{ik}n_{kj}$ : le seul terme possible serait $n_{12}n_{2j}=1\times 0=0$. Donc $N^2=0$.

  **Étape 2 — Appliquer la formule.**
  $$A^{20}=(I_3+N)^{20}=I_3+20N=\begin{pmatrix} 1 & 20 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

  **Étape 3 — Lire le coefficient.**
  Le coefficient $(1\,;\,2)$ vaut $20$. Les autres coefficients hors diagonale restent nuls.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^{20}$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Caractériser les matrices qui conviennent.**
  $A=I_2+N$ signifie $N=A-I_2$. La condition $N^2=0$ se vérifie en calculant $(A-I_2)^2$.

  **Étape 2 — Tester chaque matrice.**
  A : $N=\begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$, vraie. B : $N=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $N^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\ne 0$, fausse. C : $N=\begin{pmatrix} 0 & 0 \\ 7 & 0 \end{pmatrix}$ et $N^2=0$, vraie. D : $N=\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}$ et $N^2=\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix}\ne 0$, fausse.

  **Étape 3 — Conclure.**
  Les matrices qui conviennent sont celles des propositions A et C.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}$ » et la proposition C : « $\begin{pmatrix} 1 & 0 \\ 7 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire $A=I_2+N$.**
  $$N=A-I_2=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}, \qquad N^2=0.$$

  **Étape 2 — Exprimer $A^n$.**
  $$A^n=(I_2+N)^n=I_2+nN=\begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}.$$

  **Étape 3 — Lire le coefficient $(1\,;\,2)$.**
  Il vaut $3n$. On vérifie pour $n=1$ : $3\times 1=3$ est bien le coefficient de $A$, et pour $n=2$ : $A^2=\begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, ce qui correspond à $3\times 2=6$.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^n$ vaut $\boxed{3n}$.`,
    r`**Étape 1 — Décomposer $A$.**
  $A=2I_2+N$ avec $N=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$. Les matrices $2I_2$ et $N$ commutent, donc
  $$A^n=2^nI_2+n\,2^{n-1}N=\begin{pmatrix} 2^n & 3n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}.$$

  **Étape 2 — Calculer pour $n=6$.**
  Le coefficient $(1\,;\,2)$ vaut
  $$3\times 6\times 2^{6-1}=18\times 32=576.$$

  **Étape 3 — Vérifier par récurrence.**
  Pour $n=1$ : $3\times 1\times 2^0=3$, c'est bien le coefficient de $A$. Si le coefficient de $A^n$ vaut $3n2^{n-1}$, alors $A^{n+1}=A^nA$ donne $3n2^{n-1}\times 2+2^n\times 3=6n2^{n-1}+3\times 2^n=3(n+1)2^n$, ce qui correspond à la formule au rang $n+1$. Le calcul pour $n=6$ est donc sûr.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^6$ vaut $\boxed{576}$.`,
    r`**Étape 1 — Vérifier A et D.**
  $A=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$ : A est vraie, et $(A-I_2)^2=N^2=0$ : D est vraie.

  **Étape 2 — Vérifier B.**
  D'après le cours, $(I_2+N)^n=I_2+nN=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ pour tout $n\in\mathbb{N}$ : B est vraie.

  **Étape 3 — Vérifier C.**
  Pour $n=2$, $I_2+2A=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}+\begin{pmatrix} 2 & 2 \\ 0 & 2 \end{pmatrix}=\begin{pmatrix} 3 & 2 \\ 0 & 3 \end{pmatrix}$, alors que $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. C est fausse. Les propositions vraies sont A, B et D.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $A=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$ », la proposition B : « Pour tout $n \in \mathbb{N}$, $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ » et la proposition D : « $(A-I_2)^2=0$ ».`,
    r`**Étape 1 — Exprimer chaque puissance.**
  $A=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$, donc $A^k=I_2+kN=\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$ pour tout $k \ge 1$.

  **Étape 2 — Somme des coefficients $(1\,;\,2)$.**
  Le coefficient $(1\,;\,2)$ de $A^k$ vaut $k$, donc celui de $S$ vaut
  $$1+2+3+\cdots+10=\frac{10\times 11}{2}=55.$$

  **Étape 3 — Rédiger avec les matrices.**
  $$S=\sum_{k=1}^{10}(I_2+kN)=10I_2+55N=\begin{pmatrix} 10 & 55 \\ 0 & 10 \end{pmatrix}.$$
  Le coefficient $(1\,;\,2)$ de $S$ est bien $55$.

  > **Conclusion.** Le coefficient $(1\,;\,2)$ de $S$ vaut $\boxed{55}$.`,
    r`**Étape 1 — Exprimer le coefficient en fonction de $n$.**
  $A=2I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$. Donc
  $$A^n=2^nI_2+n\,2^{n-1}N=\begin{pmatrix} 2^n & n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}.$$
  Le coefficient $(1\,;\,2)$ vaut $n\,2^{n-1}$.

  **Étape 2 — Résoudre $n\,2^{n-1}=80$.**
  En essayant les petites valeurs : $n=1$ donne $1$, $n=2$ donne $4$, $n=3$ donne $12$, $n=4$ donne $32$, $n=5$ donne $5\times 16=80$. La suite $n\,2^{n-1}$ est strictement croissante pour $n\ge 1$, donc cette solution est unique.

  **Étape 3 — Conclure.**
  L'entier cherché est $n=5$. On peut le vérifier en calculant $A^5$ : son coefficient $(1\,;\,2)$ est bien $80$.

  > **Conclusion.** L'entier cherché est $\boxed{5}$.`,
    r`**Étape 1 — Calculer les puissances de $N$.**
  $$N^2=\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix},$$
  puis $N^3=N^2N=0$ (et donc $N^k=0$ pour tout $k\ge 3$).

  **Étape 2 — Appliquer la formule $(I_3+N)^4$.**
  $I_3$ commute avec $N$, donc
  $$A^4=(I_3+N)^4=I_3+4N+6N^2+4N^3+N^4=I_3+4N+6N^2.$$

  **Étape 3 — Lire le coefficient $(1\,;\,3)$.**
  Les matrices $I_3$ et $N$ ont un coefficient $(1\,;\,3)$ nul : seul $6N^2$ contribue, avec $6\times 1=6$.

  > **Conclusion.** Le coefficient $(1\,;\,3)$ de $A^4$ vaut $\boxed{6}$.`,
  ],
  "exp-matrices-p4-s0": [
    r`**Étape 1 — Multiplier $A$ par la proposition C.**
On calcule
$$A\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 2\times3 + 1\times(-5) & 2\times(-1) + 1\times2 \\ 5\times3 + 3\times(-5) & 5\times(-1) + 3\times2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 2 — Vérifier le produit dans l'autre sens.**
$$\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix} = \begin{pmatrix} 3\times2 - 1\times5 & 3\times1 - 1\times3 \\ -5\times2 + 2\times5 & -5\times1 + 2\times3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$
Les deux égalités $AB = BA = I_2$ sont vérifiées : la matrice de la proposition C est bien l'inverse de $A$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A conserve les signes de $b$ et $c$ : son produit avec $A$ vaut $\begin{pmatrix} 11 & 3 \\ 30 & 11 \end{pmatrix} \ne I_2$. La proposition B est l'opposée de l'inverse : $AB = -I_2$. La proposition D donne un coefficient $(1,1)$ égal à $2\times2 - 5\times1 = -1$, donc le produit n'est pas $I_2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer le produit $AB$.**
On a
$$AB = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -1 & 1/2 \end{pmatrix} = \begin{pmatrix} 2 - 2 & -1 + 1 \\ 4 - 4 & -2 + 2 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 2 — Comparer à la définition.**
Pour que $B$ soit l'inverse de $A$, il faudrait que $AB = BA = I_2$. Or ici $AB$ est la matrice nulle, et non la matrice identité. La définition n'est donc pas satisfaite.

**Étape 3 — Interpréter.**
La matrice $A$ n'est pas inversible : la colonne $(2,-1)$ de coefficients vérifie $A\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ sans être nulle.

> **Conclusion.** La réponse est « non » : le produit $AB$ est la matrice nulle et non $I_2$.`,
    r`**Étape 1 — Calculer le produit $AB$.**
$$AB = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & k + 2 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Imposer $AB = BA = I_2$.**
Pour que $AB$ soit égale à $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, il faut et il suffit que $k + 2 = 0$, c'est-à-dire $k = -2$. Le produit dans l'autre sens donne le même résultat, car
$$BA = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 3 — Conclure.**
Pour $k = -2$, on a bien $AB = BA = I_2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une matrice carrée $A$ est inversible s'il existe une matrice $B$ de même taille telle que $AB = BA = I_n$. Cette matrice $B$ est alors uniquement déterminée et notée $A^{-1}$.

**Étape 2 — Identifier la bonne proposition.**
La proposition B reprend exactement cette définition, avec les deux égalités $AB = I_n$ et $BA = I_n$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A impose $AB = BA = 0$, ce qui ne donne jamais l'identité. La proposition C est contradictoire : $AB = I_n$ et $BA = -I_n$ ne peuvent pas être vérifiées simultanément par la même matrice. La proposition D donne une condition sur les coefficients qui n'a rien à voir avec l'existence d'un inverse : par exemple $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ est inversible.

> **Conclusion.** La bonne réponse est la proposition B : « il existe une matrice $B$ de même taille telle que $AB = BA = I_n$ ».`,
    r`**Étape 1 — Vérifier le produit $AB$.**
$$AB = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}\begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 2 — Vérifier le produit $BA$.**
$$BA = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$
Ainsi $B$ est bien l'inverse de $A$.

**Étape 3 — Lire le coefficient demandé.**
Le coefficient situé ligne 2, colonne 2 de $B$ est $\frac{1}{4} = 0,25$.

> **Conclusion.** Le coefficient $(2,2)$ de l'inverse est $\boxed{0.25}$.`,
    r`**Étape 1 — Calculer le produit $AB$.**
$$AB = \begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix} = \begin{pmatrix} 4 - 3 & -2 + 2 \\ 6 - 6 & -3 + 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 2 — Vérifier l'autre produit.**
$$BA = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix} = \begin{pmatrix} 4 - 3 & 2 - 2 \\ -6 + 6 & -3 + 4 \end{pmatrix} = I_2.$$
Les deux produits valent $I_2$, donc $A$ et $B$ sont inverses l'une de l'autre.

**Étape 3 — Sommer les coefficients.**
Les coefficients de $AB = I_2$ sont $1$, $0$, $0$ et $1$, leur somme vaut $1 + 0 + 0 + 1 = 2$.

> **Conclusion.** La somme des quatre coefficients de $AB$ est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le produit $AB$.**
$$AB = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} 4 - 6 & -2 + 2 \\ 12 - 12 & -6 + 4 \end{pmatrix} = \begin{pmatrix} -2 & 0 \\ 0 & -2 \end{pmatrix} = -2I_2.$$

**Étape 2 — Identifier la bonne proposition.**
Le produit obtenu est $-2I_2$, donc la bonne réponse est la proposition C. La matrice $B$ n'est pas l'inverse de $A$ : il manque le facteur $-\frac{1}{2}$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car les coefficients diagonaux valent $-2$ et non $1$. B est fausse car les coefficients sont négatifs. D est fausse car $AB$ n'est pas la matrice nulle : ses coefficients diagonaux sont non nuls.

> **Conclusion.** La bonne réponse est la proposition C : « $-2I_2$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Si $O_n$ était inversible, il existerait une matrice $B$ telle que $O_n B = B O_n = I_n$.

**Étape 2 — Calculer le produit $O_n B$.**
Pour toute matrice $B$, le produit de la matrice nulle par $B$ est la matrice nulle : $O_n B = O_n$. Or $O_n \ne I_n$, car les coefficients diagonaux de $I_n$ valent $1$ alors que ceux de $O_n$ valent $0$.

**Étape 3 — Conclure.**
Aucune matrice $B$ ne peut donc vérifier $O_n B = I_n$ : la matrice nulle n'est pas inversible.

> **Conclusion.** La réponse est « non » : la matrice nulle $O_n$ n'est pas inversible.`,
    r`**Étape 1 — Calculer le produit $AB$.**
$$AB = \begin{pmatrix} 4 & 2 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 1 & -2 \\ -3 & 4 \end{pmatrix} = \begin{pmatrix} 4 - 6 & -8 + 8 \\ 3 - 3 & -6 + 4 \end{pmatrix} = \begin{pmatrix} -2 & 0 \\ 0 & -2 \end{pmatrix} = -2I_2.$$

**Étape 2 — Faire apparaître $I_2$.**
On divise par $-2$ : $\left(-\frac{1}{2}\right)AB = I_2$, c'est-à-dire $A\left(-\frac{1}{2}B\right) = I_2$. Le calcul dans l'autre sens donne $BA = -2I_2$, donc $\left(-\frac{1}{2}B\right)A = I_2$.

**Étape 3 — Conclure.**
La matrice $-\frac{1}{2}B$ vérifie les deux égalités de la définition : c'est l'inverse de $A$. Ainsi $A^{-1} = -\frac{1}{2}B$, soit $\lambda = -\frac{1}{2}$.

> **Conclusion.** La valeur cherchée est $\boxed{-0.5}$.`,
    r`**Étape 1 — Tester la proposition C.**
Pour $X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ :
$$AX = \begin{pmatrix} 1 & 2 \\ 3 & 6 \end{pmatrix}\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 1\times2 + 2\times(-1) \\ 3\times2 + 6\times(-1) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
Cette colonne est non nulle et vérifie $AX = 0$ : la proposition C convient.

**Étape 2 — Éliminer les autres propositions.**
Pour A : $A\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 12 \end{pmatrix} \ne 0$. Pour B : $A\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} -3 \\ -9 \end{pmatrix} \ne 0$. Pour D : $A\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 5 \\ 15 \end{pmatrix} \ne 0$.

**Étape 3 — Conséquence.**
L'existence de cette colonne non nulle dans le noyau empêche $A$ d'être inversible : sinon, en multipliant $AX = 0$ par $A^{-1}$, on trouverait $X = 0$, absurde.

> **Conclusion.** La bonne réponse est la proposition C : « $X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire le système $AB = I_2$.**
Soit $B = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$. Alors
$$AB = \begin{pmatrix} 2x + z & 2y + t \\ x + z & y + t \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$
On obtient $2x + z = 1$, $2y + t = 0$, $x + z = 0$ et $y + t = 1$.

**Étape 2 — Résoudre le système.**
De $x + z = 0$ on tire $z = -x$, puis $2x - x = 1$, donc $x = 1$ et $z = -1$. De $y + t = 1$ on tire $y = 1 - t$, puis $2(1 - t) + t = 0$, donc $t = 2$ et $y = -1$. Ainsi $B = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$.

**Étape 3 — Vérifier et calculer la somme.**
On vérifie que $BA = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = I_2$. La somme demandée vaut $1 + (-1) + (-1) + 2 = 1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 4 - 3 & -6 + 6 \\ 2 - 2 & -3 + 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 2 — Vérifier $BA$.**
$$BA = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 4 - 3 & 6 - 6 \\ -2 + 2 & -3 + 4 \end{pmatrix} = I_2.$$
Les deux égalités de la définition sont satisfaites : $B$ est l'inverse de $A$. Cela correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est fausse puisque $AB = I_2$ et non $0$. C est fausse puisque le produit vaut $I_2$ et non $2I_2$. D est fausse : l'existence de l'inverse $B$ prouve au contraire que $A$ est inversible.

> **Conclusion.** La bonne réponse est la proposition A : « $B$ est l'inverse de $A$ ».`,
    r`**Étape 1 — Écrire les équations issues de $AB = I_2$.**
Avec $B = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$,
$$AB = \begin{pmatrix} 3x + z & 3y + t \\ 4x + 2z & 4y + 2t \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$
Donc $3x + z = 1$, $4x + 2z = 0$, $3y + t = 0$ et $4y + 2t = 1$.

**Étape 2 — Résoudre pour $y$ et $t$.**
De $3y + t = 0$ on tire $t = -3y$. En reportant dans $4y + 2t = 1$ : $4y - 6y = 1$, soit $-2y = 1$ et $y = -\frac{1}{2}$. Alors $t = \frac{3}{2}$.

**Étape 3 — Vérifier.**
On obtient aussi $x = 1$ et $z = -2$, donc $B = \begin{pmatrix} 1 & -1/2 \\ -2 & 3/2 \end{pmatrix}$. Le produit $BA$ redonne bien $I_2$, ce qui confirme que $B$ est l'inverse de $A$. Le coefficient $t$ vaut $\frac{3}{2} = 1,5$.

> **Conclusion.** Le coefficient demandé est $\boxed{1.5}$.`,
    r`**Étape 1 — Justifier $A$ et $B$.**
La proposition A est vraie : la matrice identité est son propre inverse, car $I_2 I_2 = I_2$. La proposition B est vraie : la matrice $\begin{pmatrix} 1/2 & 0 \\ 0 & 1/5 \end{pmatrix}$ est l'inverse de $\begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$, car le produit vaut $I_2$.

**Étape 2 — Réfuter C.**
La proposition C est fausse. En effet, la colonne non nulle $X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ vérifie
$$\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 2 - 2 \\ 4 - 4 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
Si cette matrice était inversible, on obtiendrait $X = 0$, ce qui est absurde.

**Étape 3 — Vérifier D.**
La proposition D est vraie : $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2/3 & -1/3 \\ -1/3 & 2/3 \end{pmatrix} = I_2$, et le produit dans l'autre sens donne également $I_2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ », la proposition B : « $\begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 2 - 1 & -1 + 1 \\ 2 - 2 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 2 — Calculer $BA$.**
$$BA = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 - 1 & 2 - 2 \\ -1 + 1 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 3 — Conclure avec la définition.**
La matrice $B$ vérifie $AB = BA = I_2$ : elle est donc l'inverse de $A$. Par définition, $A$ est inversible.

> **Conclusion.** La réponse est « oui » : $A$ est inversible, d'inverse $B$.`,
    r`**Étape 1 — Écrire les équations issues de $MN = I_2$.**
Soit $N = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$. On calcule
$$MN = \begin{pmatrix} 3x + z & 3y + t \\ x + 3z & y + 3t \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$
Donc $3x + z = 1$, $x + 3z = 0$, $3y + t = 0$ et $y + 3t = 1$.

**Étape 2 — Résoudre le système pour $y$ et $t$.**
De $3y + t = 0$ on tire $t = -3y$. En reportant dans $y + 3t = 1$ : $y - 9y = 1$, soit $-8y = 1$ et $y = -\frac{1}{8}$. Alors $t = \frac{3}{8}$.

**Étape 3 — Vérifier.**
De même, $z = -3x$ donne $3x - 9x = 1$, donc $x = -\frac{1}{6}$ et $z = \frac{1}{2}$. On vérifie que $NM = I_2$, donc $N$ est bien l'inverse de $M$. Le coefficient $t$ vaut $\frac{3}{8} = 0,375$.

> **Conclusion.** Le coefficient demandé est $\boxed{0.375}$.`,
    r`**Étape 1 — Calculer un produit révélateur.**
Pour $a \in \mathbb{R}$, considérons la matrice $C = \begin{pmatrix} a & -1 \\ -1 & a \end{pmatrix}$. Alors
$$\begin{pmatrix} a & 1 \\ 1 & a \end{pmatrix}\begin{pmatrix} a & -1 \\ -1 & a \end{pmatrix} = \begin{pmatrix} a^2 - 1 & -a + a \\ a - a & -1 + a^2 \end{pmatrix} = (a^2 - 1)I_2.$$

**Étape 2 — Traiter le cas $a^2 \ne 1$.**
Si $a^2 - 1 \ne 0$, alors $M_a \cdot \frac{1}{a^2 - 1}C = I_2$ et de même $\frac{1}{a^2 - 1}C \cdot M_a = I_2$. La matrice $M_a$ est donc inversible. Cela exclut $a = 0$ (proposition A) et $a = \pm 2$ (proposition D).

**Étape 3 — Traiter les cas $a = 1$ et $a = -1$.**
Si $a = 1$, alors $M_1\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ : $M_1$ n'est pas inversible. Si $a = -1$, alors $M_{-1}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ : $M_{-1}$ n'est pas inversible. La proposition C oublie le cas $a = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $a = 1$ ou $a = -1$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La proposition A est vraie : si $AB = BA = I_n$, alors $B$ vérifie exactement la définition de l'inverse de $A$, donc $B = A^{-1}$.

**Étape 2 — Réfuter B et vérifier C.**
La proposition B est fausse : pour $n \ge 1$, la matrice nulle $O_n$ vérifie $O_n B = O_n \ne I_n$ pour toute matrice $B$, donc elle n'est pas inversible. La proposition C est donc vraie.

**Étape 3 — Vérifier D.**
La proposition D est vraie : si $A$ était la matrice nulle, alors $AB = O_n \ne I_n$ pour toute matrice $B$, ce qui contredit l'inversibilité. Une matrice inversible est donc nécessairement non nulle.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $AB = BA = I_n$, alors $B = A^{-1}$ », la proposition C : « la matrice nulle $O_n$ n'est pas inversible » et la proposition D : « si $A$ est inversible, alors $A$ n'est pas la matrice nulle ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}\begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix} = \begin{pmatrix} 9 - 8 & -6 + 6 \\ 12 - 12 & -8 + 9 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 2 — Calculer $BA$.**
$$BA = \begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix}\begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix} = \begin{pmatrix} 9 - 8 & 6 - 6 \\ -12 + 12 & -8 + 9 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$

**Étape 3 — Conclure avec la définition.**
La matrice $B$ vérifie $AB = BA = I_2$ : c'est l'inverse de $A$. L'existence de cet inverse prouve que $A$ est inversible.

> **Conclusion.** La réponse est « oui » : la matrice $A$ est inversible.`,
    r`**Étape 1 — Écrire le système $AB = I_2$.**
Soit $B = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$. Alors
$$AB = \begin{pmatrix} x + 2z & y + 2t \\ 3x + 4z & 3y + 4t \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$
Donc $x + 2z = 1$, $3x + 4z = 0$, $y + 2t = 0$ et $3y + 4t = 1$.

**Étape 2 — Résoudre le système.**
De $x + 2z = 1$ on tire $x = 1 - 2z$. Alors $3(1 - 2z) + 4z = 0$ donne $3 - 2z = 0$, donc $z = \frac{3}{2}$ et $x = -2$. De $y + 2t = 0$ on tire $y = -2t$. Alors $3(-2t) + 4t = 1$ donne $-2t = 1$, donc $t = -\frac{1}{2}$ et $y = 1$.

**Étape 3 — Vérifier et calculer la somme.**
Ainsi $B = \begin{pmatrix} -2 & 1 \\ 3/2 & -1/2 \end{pmatrix}$. On vérifie que $BA = I_2$. La somme demandée vaut $-2 + 1 + \frac{3}{2} - \frac{1}{2} = 0$.

> **Conclusion.** La somme des coefficients de l'inverse est $\boxed{0}$.`,
  ],
  "exp-matrices-p4-s1": [
    r`**Étape 1 — Rappeler la définition.**
Si $A$ est inversible, il existe une matrice $B$ telle que $AB = BA = I_n$. Une telle matrice $B$ s'appelle un inverse de $A$.

**Étape 2 — Utiliser le théorème d'unicité.**
Le cours démontre que si $B$ et $B'$ sont deux inverses de $A$, alors $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$. Il n'y a donc pas deux inverses distincts : l'inverse est unique.

**Étape 3 — Conclure.**
Une matrice inversible possède exactement une matrice inverse, notée $A^{-1}$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « exactement une ».`,
    r`**Étape 1 — Supposer l'existence de deux inverses.**
Imaginons que $B$ et $B'$ soient deux inverses de $A$. On a donc $AB = BA = I_n$ et $AB' = B'A = I_n$.

**Étape 2 — Enchaîner les égalités.**
$$B = B I_n = B(AB') = (BA)B' = I_n B' = B'.$$
La deuxième égalité remplace $I_n$ par $AB'$, la troisième utilise l'associativité, la quatrième remplace $BA$ par $I_n$ et la dernière utilise le caractère neutre de $I_n$.

**Étape 3 — Conclure.**
On obtient $B = B'$ : deux inverses de $A$ sont nécessairement égaux. Une matrice inversible ne peut donc pas avoir deux inverses distincts.

> **Conclusion.** La réponse est « non » : une matrice inversible possède un unique inverse.`,
    r`**Étape 1 — Utiliser l'associativité.**
Comme le produit matriciel est associatif, on peut regrouper les facteurs différemment :
$$B(AB') = (BA)B'.$$

**Étape 2 — Remplacer $BA$.**
Puisque $B$ est un inverse de $A$, on a $BA = I_n$. Donc
$$B(AB') = (BA)B' = I_n B' = B'.$$

**Étape 3 — Conclure.**
On retrouve bien $B(AB') = B'$. Cela correspond à la proposition A. Les autres propositions sont fausses : $AB' = I_n$ et non $A$, $BA = I_n$ et non $B$, et le résultat n'est pas $I_n$.

> **Conclusion.** La bonne réponse est la proposition A : « $B'$ ».`,
    r`**Étape 1 — Identifier $X$ comme un inverse de $A$.**
La matrice $X$ vérifie $AX = I_2$. Par ailleurs, $B$ est l'inverse de $A$, donc $AB = BA = I_2$. Toute matrice $X$ telle que $AX = I_2$ est un inverse de $A$ au sens de la définition.

**Étape 2 — Appliquer l'unicité de l'inverse.**
Une matrice inversible a un unique inverse. Comme $B$ est un inverse de $A$, on en déduit $X = B = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$.

**Étape 3 — Lire le coefficient.**
Le coefficient situé ligne 1, colonne 1 de $X$ vaut $3$. On peut vérifier que $A$ et $X$ sont bien inverses : $AX = I_2$.

> **Conclusion.** Le coefficient demandé est $\boxed{3}$.`,
    r`**Étape 1 — Se placer dans la démonstration.**
Dans la preuve d'unicité, $B$ est un inverse de $A$, donc $BA = I_n$, et on écrit $B = B I_n$.

**Étape 2 — Identifier la propriété utilisée.**
L'égalité $B I_n = B$ vient du fait que la matrice identité $I_n$ est l'élément neutre du produit matriciel : pour toute matrice $M$ de taille adaptée, $M I_n = I_n M = M$.

**Étape 3 — Éliminer les autres propositions.**
L'unicité de l'inverse est le résultat à démontrer, pas la propriété utilisée. Le produit matriciel n'est pas commutatif en général. L'associativité sert à écrire $B(AB') = (BA)B'$, pas $B I_n = B$. La bonne proposition est donc C.

> **Conclusion.** La bonne réponse est la proposition C : « $I_n$ est l'élément neutre du produit matriciel ».`,
    r`**Étape 1 — Reconnaître un inverse de $A$.**
La matrice $B$ vérifie les deux égalités $AB = I_n$ et $BA = I_n$. Par définition, $B$ est donc un inverse de $A$.

**Étape 2 — Invoquer l'unicité.**
Le théorème d'unicité affirme qu'une matrice inversible possède un seul inverse : si $B$ et $B'$ sont deux inverses de $A$, alors $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$.

**Étape 3 — Conclure.**
Tout autre inverse de $A$ serait égal à $B$. Ainsi $B$ est bien l'unique inverse de $A$.

> **Conclusion.** La réponse est « oui » : $B$ est l'unique inverse de $A$.`,
    r`**Étape 1 — Trouver une solution.**
Comme $A$ est inversible, elle possède un inverse $A^{-1}$. La matrice $X = A^{-1}$ vérifie $AX = A A^{-1} = I_n$ : elle est solution de l'équation.

**Étape 2 — Montrer que toute solution est l'inverse de $A$.**
Si $X$ est une solution, alors $AX = I_n$. Par ailleurs $A$ est inversible, donc $A^{-1}A = I_n$. En considérant $X$ et $A^{-1}$ comme deux inverses de $A$, l'unicité de l'inverse donne $X = A^{-1}$.

**Étape 3 — Conclure.**
L'équation $AX = I_n$ possède donc une seule solution, qui est $A^{-1}$.

> **Conclusion.** L'équation possède $\boxed{1}$ solution.`,
    r`**Étape 1 — Vérifier les arguments qui servent.**
La preuve d'unicité est $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$. Elle utilise l'associativité du produit pour passer de $B(AB')$ à $(BA)B'$ : la proposition A est vraie. Elle utilise aussi $BA = I_n$, car $B$ est un inverse de $A$ : la proposition D est vraie.

**Étape 2 — Vérifier le rôle de $I_n$.**
Les égalités $B I_n = B$ et $I_n B' = B'$ utilisent que $I_n$ est l'élément neutre du produit : la proposition C est vraie.

**Étape 3 — Éliminer B.**
L'unicité de l'inverse est précisément le résultat que l'on démontre ; on ne peut pas l'utiliser comme argument au cours de la preuve. La proposition B est donc à écarter.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'associativité du produit matriciel », la proposition C : « $I_n$ est neutre pour le produit matriciel » et la proposition D : « $BA = I_n$ car $B$ est un inverse de $A$ ».`,
    r`**Étape 1 — Analyser le départ de la chaîne.**
Comme $B$ est un inverse de $A$, on a $BA = I_n$, mais pas $I_n A = I_n$ ni $AB = I_n$. La chaîne doit donc partir de $B = B I_n$ en multipliant $B$ à droite par $I_n$.

**Étape 2 — Dérouler la chaîne correcte.**
$$B = B I_n = B(AB') = (BA)B' = I_n B' = B'.$$
On remplace $I_n$ par $AB'$, ce qui est licite car $B'$ est un inverse de $A$. Puis l'associativité donne $(BA)B'$, que l'on remplace par $I_n B'$ car $BA = I_n$. Enfin $I_n B' = B'$.

**Étape 3 — Éliminer les autres chaînes.**
La proposition A remplace $BA$ par $I_n A$, ce qui est faux. La proposition B aboutit à $A$ et non à $B'$ et utilise $I_n A$ à tort. La proposition D utilise $B'A = I_n$, qui n'est pas garanti (on sait seulement $AB' = I_n$). La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$ ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $B$ était inverse de $A$ et si $B'$ était aussi inverse de $A$, avec $B \ne B'$, alors $A$ aurait deux inverses distincts.

**Étape 2 — Appliquer le théorème d'unicité.**
Or, si $B$ et $B'$ sont deux inverses de $A$, alors
$$B = B I_n = B(AB') = (BA)B' = I_n B' = B'.$$
On conclut $B = B'$, ce qui contredit l'hypothèse $B \ne B'$.

**Étape 3 — Conclure.**
Deux matrices distinctes ne peuvent donc pas être toutes deux inverses de la même matrice $A$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : deux matrices distinctes ne peuvent pas être inverses de la même matrice.`,
    r`**Étape 1 — Multiplier par l'inverse de $A$.**
Comme $A$ est inversible, elle possède un inverse $A^{-1}$. En multipliant l'égalité $AX = AY$ à gauche par $A^{-1}$, on obtient
$$A^{-1}(AX) = A^{-1}(AY).$$

**Étape 2 — Utiliser l'associativité.**
$$(A^{-1}A)X = (A^{-1}A)Y, \qquad\text{soit}\qquad I_n X = I_n Y, \qquad\text{donc}\qquad X = Y.$$

**Étape 3 — Éliminer les autres propositions.**
On peut bien conclure $X = Y$ : la proposition B est correcte. Les propositions A, C et D sont fausses : la multiplication à gauche par une matrice inversible est simplifiable, et $AX = 0$ ne découle pas de $AX = AY$.

> **Conclusion.** La bonne réponse est la proposition B : « $X = Y$ ».`,
    r`**Étape 1 — Isoler $X$ à l'aide de $B$.**
L'équation s'écrit $AX = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. En multipliant à gauche par $B = A^{-1}$, on obtient
$$X = B\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}.$$
Cette solution est unique : si $X'$ est une autre solution, alors $A(X - X') = 0$, donc $X - X' = 0$ en multipliant par $A^{-1}$.

**Étape 2 — Vérifier.**
$A X = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 2 - 1 \\ 1 - 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. La solution est bien $X = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$.

**Étape 3 — Lire la coordonnée demandée.**
La deuxième coordonnée de $X$ est $-1$.

> **Conclusion.** La deuxième coordonnée vaut $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $AX = AY$, on multiplie à gauche par $A^{-1}$ : $A^{-1}(AX) = A^{-1}(AY)$, d'où $X = Y$ par associativité. La proposition A est vraie. De même, si $AX = 0$, alors $X = A^{-1}0 = 0$ : la proposition B est vraie.

**Étape 2 — Vérifier C.**
Si $AX = I_n$, alors $X$ vérifie les deux égalités de la définition d'un inverse (on utilise aussi $A$ inversible). L'unicité de l'inverse donne $X = A^{-1}$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Si $XA = I_n$, alors $X$ est un inverse de $A$ ; par unicité de l'inverse, $X = A^{-1}$. La proposition D, qui affirme que $X$ peut être différente de $A^{-1}$, est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $AX = AY$, alors $X = Y$ », la proposition B : « si $AX = 0$, alors $X = 0$ » et la proposition C : « si $AX = I_n$, alors $X = A^{-1}$ ».`,
    r`**Étape 1 — Reconnaître un regroupement.**
Dans le produit $B(AB')$, trois matrices sont multipliées. Le produit matriciel est associatif : on peut donc déplacer les parenthèses sans changer l'ordre des facteurs, ce qui donne $B(AB') = (BA)B'$.

**Étape 2 — Poursuivre le calcul.**
On utilise ensuite $BA = I_n$, car $B$ est un inverse de $A$ :
$$(BA)B' = I_n B' = B'.$$
Ainsi $B(AB') = (BA)B' = B'$.

**Étape 3 — Éliminer les autres propositions.**
Ce n'est pas le caractère neutre de $I_n$ (proposition A) ni l'égalité $AB' = I_n$ (proposition C) qui justifient ce passage, et on ne sait pas encore que $B = B'$ (proposition D). La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « par associativité du produit matriciel ».`,
    r`**Étape 1 — Multiplier par l'inverse de $A$.**
L'égalité $AX = 0$ donne, en multipliant à gauche par $A^{-1}$ :
$$A^{-1}(AX) = A^{-1}0.$$

**Étape 2 — Simplifier.**
Par associativité, $(A^{-1}A)X = I_n X = X$. Par ailleurs, le produit d'une matrice par la matrice nulle vaut la matrice nulle. On obtient donc $X = 0$.

**Étape 3 — Conclure.**
La seule valeur possible est la matrice nulle $0$. C'est cohérent avec le fait qu'une matrice inversible ne peut pas envoyer une matrice non nulle sur la matrice nulle.

> **Conclusion.** La réponse est « matrice nulle » : $X = 0$.`,
    r`**Étape 1 — Repérer le rôle de chaque facteur.**
Dans la chaîne $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$, on remplace $I_n$ par $AB'$ pour passer de $B I_n$ à $B(AB')$.

**Étape 2 — Identifier l'hypothèse utilisée.**
L'égalité $I_n = AB'$ est vraie précisément parce que $B'$ est un inverse de $A$. L'égalité concernée est donc $B I_n = B(AB')$, ce qui correspond à la proposition C.

**Étape 3 — Éliminer les autres propositions.**
L'égalité $B I_n = B$ utilise le caractère neutre de $I_n$. L'égalité $B(AB') = (BA)B'$ utilise l'associativité. L'égalité $(BA)B' = I_n B'$ utilise $BA = I_n$, donc le fait que $B$ est un inverse de $A$, et non $B'$.

> **Conclusion.** La bonne réponse est la proposition C : « $B I_n = B(AB')$ ».`,
    r`**Étape 1 — Calculer l'inverse de $A$.**
Pour $A = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$, on a $\det A = 3\times1 - 1\times2 = 1 \ne 0$. On vérifie que
$$A^{-1} = \begin{pmatrix} 1 & -1 \\ -2 & 3 \end{pmatrix}, \qquad A A^{-1} = \begin{pmatrix} 3 - 2 & -3 + 3 \\ 2 - 2 & -2 + 3 \end{pmatrix} = I_2.$$

**Étape 2 — Utiliser l'unicité.**
Comme $B$ et $C$ sont deux inverses de $A$, l'unicité de l'inverse donne $B = C = A^{-1}$. Ainsi
$$B + C = 2A^{-1} = \begin{pmatrix} 2 & -2 \\ -4 & 6 \end{pmatrix}.$$

**Étape 3 — Sommer les coefficients.**
La somme des quatre coefficients vaut $2 - 2 - 4 + 6 = 2$.

> **Conclusion.** La somme demandée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
La proposition A est le théorème d'unicité de l'inverse : si $B$ et $B'$ sont deux inverses de $A$, alors $B = B I_n = B(AB') = (BA)B' = I_n B' = B'$. Elle est vraie.

**Étape 2 — Vérifier B.**
Si $AB = I_n$ et $CD = I_n$ avec $A = C$, alors $AB = I_n$ et $AD = I_n$. Les matrices $B$ et $D$ sont donc deux inverses de $A$ (au sens de la définition, en tenant compte du produit à droite). Par unicité, $B = D$. La proposition B est vraie.

**Étape 3 — Réfuter C et vérifier D.**
Si $B$ et $C$ avaient le même inverse $A$, alors $B = A^{-1}$ et $C = A^{-1}$ par unicité, donc $B = C$ : la proposition C est fausse. Enfin, si $A$ est inversible et $AX = AY$, la multiplication à gauche par $A^{-1}$ donne $X = Y$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'inverse d'une matrice inversible est unique », la proposition B : « si $AB = I_n$ et $CD = I_n$ avec $A = C$, alors $B = D$ » et la proposition D : « si $A$ est inversible et $AX = AY$, alors $X = Y$ ».`,
    r`**Étape 1 — Vérifier que $B$ est l'inverse de $A$.**
On calcule
$$AB = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 6 - 5 & -2 + 2 \\ 15 - 15 & -5 + 6 \end{pmatrix} = I_2,$$
et de même $BA = I_2$. Donc $B = A^{-1}$.

**Étape 2 — Isoler $X$ et utiliser l'unicité.**
Si $AX = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, alors en multipliant à gauche par $B$ :
$$X = B\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3\times1 + (-1)\times1 \\ -5\times1 + 2\times1 \end{pmatrix} = \begin{pmatrix} 2 \\ -3 \end{pmatrix}.$$
Cette solution est unique : si $X'$ convient, alors $A(X - X') = 0$ et $X - X' = 0$.

**Étape 3 — Éliminer les autres propositions.**
On vérifie que $A\begin{pmatrix} 2 \\ -3 \end{pmatrix} = \begin{pmatrix} 4 - 3 \\ 10 - 9 \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Les colonnes B, C et D ne conviennent pas : par exemple $A\begin{pmatrix} 2 \\ -4 \end{pmatrix} = \begin{pmatrix} 0 \\ -2 \end{pmatrix}$.

> **Conclusion.** La bonne réponse est la proposition A : « $X = \begin{pmatrix} 2 \\ -3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Simplifier l'équation.**
Comme $A$ est inversible, elle possède un inverse $A^{-1}$. En multipliant l'équation $AX = A$ à gauche par $A^{-1}$, on obtient
$$A^{-1}(AX) = A^{-1}A.$$

**Étape 2 — Utiliser l'associativité et la définition.**
Le membre de gauche vaut $(A^{-1}A)X = I_2 X = X$ et le membre de droite vaut $I_2$. Donc $X = I_2$ est l'unique solution.

**Étape 3 — Calculer la somme demandée.**
Les coefficients de $X = I_2$ sont $1$, $0$, $0$ et $1$, dont la somme vaut $1 + 0 + 0 + 1 = 2$.

> **Conclusion.** La somme des coefficients de $X$ est $\boxed{2}$.`,
  ],
  "exp-matrices-p4-s2": [
    r`**Étape 1 — Appliquer la propriété de l'inverse de l'inverse.**
Si $A$ est inversible, alors $A^{-1}$ est inversible et son inverse est $A$ lui-même : $(A^{-1})^{-1} = A$. En effet, $A^{-1}A = AA^{-1} = I_n$, donc $A$ joue le rôle d'inverse de $A^{-1}$.

**Étape 2 — Identifier la proposition.**
Cette égalité correspond à la proposition B. Les propositions A, C et D sont fausses : $A^{-1}$ n'est en général pas égal à $A$, $I_n$ n'est pas l'inverse de $A^{-1}$ sauf si $A = I_n$, et $-A$ ne donne pas $I_n$.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ ».`,
    r`**Étape 1 — Calculer le produit $(AB)(B^{-1}A^{-1})$.**
Par associativité du produit matriciel :
$$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = A I_n A^{-1} = AA^{-1} = I_n.$$

**Étape 2 — Vérifier le produit dans l'autre sens.**
$$(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1} I_n B = B^{-1}B = I_n.$$
Les deux égalités sont vérifiées : $B^{-1}A^{-1}$ est l'inverse de $AB$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait en général un autre résultat, car l'ordre des facteurs est renversé : $(AB)^{-1} = B^{-1}A^{-1}$ et non $A^{-1}B^{-1}$. La proposition B est l'expression dont l'inverse est $AB$, et non $AB$ lui-même. La proposition D est fausse : aucun signe moins n'apparaît. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $B^{-1}A^{-1}$ ».`,
    r`**Étape 1 — Calculer $A^{-1}$.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$, on a $\det A = 2\times3 - 1\times5 = 1$, donc
$$A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}.$$

**Étape 2 — Utiliser $(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}$.**
Pour $\lambda = 2$ :
$$(2A)^{-1} = \frac{1}{2}A^{-1} = \frac{1}{2}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 3/2 & -1/2 \\ -5/2 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1,1)$ vaut $\frac{3}{2} = 1,5$. On peut vérifier que $(2A)\begin{pmatrix} 3/2 & -1/2 \\ -5/2 & 1 \end{pmatrix} = \begin{pmatrix} 6 - 5 & -2 + 2 \\ 15 - 15 & -5 + 6 \end{pmatrix} = I_2$.

> **Conclusion.** Le coefficient demandé est $\boxed{1.5}$.`,
    r`**Étape 1 — Développer le produit.**
On utilise l'associativité du produit et le fait que les scalaires commutent avec les matrices :
$$(\lambda A)\left(\frac{1}{\lambda}A^{-1}\right) = \left(\lambda \times \frac{1}{\lambda}\right) A A^{-1} = 1 \times I_n = I_n.$$

**Étape 2 — Vérifier dans l'autre sens.**
De même,
$$\left(\frac{1}{\lambda}A^{-1}\right)(\lambda A) = \left(\frac{1}{\lambda}\times\lambda\right)A^{-1}A = I_n.$$

**Étape 3 — Conclure.**
Les deux égalités de la définition sont vérifiées : l'inverse de $\lambda A$ est $\frac{1}{\lambda}A^{-1}$. Le produit demandé vaut donc bien $I_n$.

> **Conclusion.** La réponse est « oui » : $(\lambda A)\left(\frac{1}{\lambda}A^{-1}\right) = I_n$.`,
    r`**Étape 1 — Calculer $A^{-1}$.**
Pour $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$, on a $A^{-1} = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix}$, car
$$AA^{-1} = \begin{pmatrix} 2\times\frac{1}{2} & 0 \\ 0 & 3\times\frac{1}{3} \end{pmatrix} = I_2.$$

**Étape 2 — Utiliser la formule $(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}$.**
Avec $\lambda = \frac{1}{2}$, on obtient $\frac{1}{\lambda} = 2$, donc
$$(\lambda A)^{-1} = 2A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 2/3 \end{pmatrix}.$$

**Étape 3 — Identifier $\mu$.**
On a bien $(\lambda A)^{-1} = \mu A^{-1}$ avec $\mu = 2$. Vérification directe : $\lambda A = \begin{pmatrix} 1 & 0 \\ 0 & 3/2 \end{pmatrix}$, dont l'inverse est $\begin{pmatrix} 1 & 0 \\ 0 & 2/3 \end{pmatrix}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $A^{-1}$ et $B^{-1}$.**
On vérifie que $A^{-1} = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}$ et $B^{-1} = \begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}$, car $AA^{-1} = A^{-1}A = I_2$ et $BB^{-1} = B^{-1}B = I_2$.

**Étape 2 — Appliquer $(AB)^{-1} = B^{-1}A^{-1}$.**
$$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}\begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -2 \\ -3 & 6 + 1 \end{pmatrix} = \begin{pmatrix} 1 & -2 \\ -3 & 7 \end{pmatrix}.$$

**Étape 3 — Vérification et lecture.**
On peut contrôler : $AB = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}$ et $\begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 1 & -2 \\ -3 & 7 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. Le coefficient $(2,2)$ vaut $7$.

> **Conclusion.** Le coefficient demandé est $\boxed{7}$.`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 2 \\ 0 & 3 \end{pmatrix}.$$

**Étape 2 — Calculer l'inverse de $AB$ par $B^{-1}A^{-1}$.**
On a $A^{-1} = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix}$ et $B^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$. Donc
$$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix} = \begin{pmatrix} 1/2 & -1/3 \\ 0 & 1/3 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A est $A^{-1}B^{-1}$, obtenue en conservant l'ordre : son coefficient en position $(1,2)$ vaut $-\frac{1}{2}$ et non $-\frac{1}{3}$. La proposition C est la matrice $AB$ elle-même. La proposition D a un coefficient $(1,2)$ de signe positif, qui ne convient pas. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 1/2 & -1/3 \\ 0 & 1/3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser $(A^{-1})^{-1} = A$.**
Par la propriété de l'inverse de l'inverse, $(A^{-1})^{-1} = A$. Or $A$ est l'inverse de la matrice donnée $A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$.

**Étape 2 — Calculer $A$.**
On vérifie que $A^{-1}$ a pour déterminant $3\times2 - (-1)(-5) = 6 - 5 = 1$, donc
$$A = \frac{1}{1}\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}.$$
On contrôle : $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix} = \begin{pmatrix} 6 - 5 & 3 - 3 \\ -10 + 10 & -5 + 6 \end{pmatrix} = I_2$.

**Étape 3 — Sommer les coefficients.**
La somme des quatre coefficients de $A$ vaut $2 + 1 + 5 + 3 = 11$.

> **Conclusion.** La somme demandée est $\boxed{11}$.`,
    r`**Étape 1 — Calculer $A^{-1}$ et $B^{-1}$.**
On vérifie que $A^{-1} = \begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix}$ et $B^{-1} = \begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $A^{-1}B^{-1}$.**
$$A^{-1}B^{-1} = \begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} 1 + 6 & -3 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} 7 & -3 \\ -2 & 1 \end{pmatrix}.$$

**Étape 3 — Comparer avec $(AB)^{-1} = B^{-1}A^{-1}$.**
$$B^{-1}A^{-1} = \begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix}\begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -3 \\ -2 & 7 \end{pmatrix}.$$
Les deux matrices sont différentes : $(AB)^{-1} = \begin{pmatrix} 1 & -3 \\ -2 & 7 \end{pmatrix} \ne A^{-1}B^{-1}$. L'ordre des facteurs est renversé.

> **Conclusion.** La réponse est « non » : $(AB)^{-1} = B^{-1}A^{-1}$, qui est différent de $A^{-1}B^{-1}$.`,
    r`**Étape 1 — Vérifier les égalités vraies.**
L'égalité $(AB)^{-1} = B^{-1}A^{-1}$ est la propriété du cours : la proposition B est vraie. L'égalité $(A^{-1})^{-1} = A$ est la propriété immédiate de l'inverse de l'inverse : la proposition C est vraie.

**Étape 2 — Réfuter A.**
La proposition A est fausse : l'inverse d'une somme n'est pas la somme des inverses. Par exemple, avec $A = B = I_2$, $(A+B)^{-1} = (2I_2)^{-1} = \frac{1}{2}I_2$, alors que $A^{-1} + B^{-1} = 2I_2$.

**Étape 3 — Réfuter D.**
La proposition D est fausse : la formule correcte est $(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}$ et non $\lambda A^{-1}$. Avec $\lambda = 2$ et $A = I_2$, $(\lambda A)^{-1} = \frac{1}{2}I_2$ alors que $\lambda A^{-1} = 2I_2$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(AB)^{-1} = B^{-1}A^{-1}$ » et la proposition C : « $(A^{-1})^{-1} = A$ ».`,
    r`**Étape 1 — Calculer $A^{-1}$ et $B^{-1}$.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, on a $\det A = 2 - 1 = 1$, donc $A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$. Pour $B = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, on a $\det B = 2 - 1 = 1$, donc $B^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$.

**Étape 2 — Appliquer $(AB)^{-1} = B^{-1}A^{-1}$.**
$$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 2 + 1 & -2 - 2 \\ -1 - 1 & 1 + 2 \end{pmatrix} = \begin{pmatrix} 3 & -4 \\ -2 & 3 \end{pmatrix}.$$

**Étape 3 — Vérification et lecture.**
On a $AB = \begin{pmatrix} 3 & 4 \\ 2 & 3 \end{pmatrix}$ et le produit avec $\begin{pmatrix} 3 & -4 \\ -2 & 3 \end{pmatrix}$ donne bien $I_2$. Le coefficient $(1,1)$ est $3$.

> **Conclusion.** Le coefficient demandé est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les inverses de $A$ et $B$.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $\det A = 1$, donc $A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$. Pour $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, on vérifie $B^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Utiliser $(AB)^{-1} = B^{-1}A^{-1}$.**
$$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 1 + 1 & -1 - 2 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A est le produit $A^{-1}B^{-1}$, dans le mauvais ordre. La proposition C est la matrice $AB$ elle-même. La proposition D est l'opposée de la bonne matrice. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser $(A^{-1})^{-1} = A$.**
Par propriété, $(A^{-1})^{-1} = A$. Donc $C = A$ est l'inverse de la matrice $A^{-1} = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$.

**Étape 2 — Calculer $C$.**
Le déterminant de $A^{-1}$ vaut $2\times3 - 1\times5 = 1$, donc
$$C = \frac{1}{1}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
On vérifie que $\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = I_2$. Le coefficient $(2,1)$ de $C$, c'est-à-dire le coefficient situé ligne 2, colonne 1, vaut $-5$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'inverse d'un produit de trois matrices s'obtient en inversant chaque facteur et en renversant l'ordre :
$$(ABC)^{-1} = C^{-1}(AB)^{-1} = C^{-1}B^{-1}A^{-1}.$$
La proposition A est vraie.

**Étape 2 — Vérifier C et réfuter B.**
$(A^2)^{-1} = (A\cdot A)^{-1} = A^{-1}A^{-1} = (A^{-1})^2$ : la proposition C est vraie. La proposition B conserve l'ordre initial, ce qui est faux en général : par exemple avec $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, $A^{-1}B^{-1} \ne B^{-1}A^{-1}$.

**Étape 3 — Réfuter D.**
La proposition D affirme $(A^{-1})^{-1} = A^{-1}$, ce qui est faux : $(A^{-1})^{-1} = A$, et $A \ne A^{-1}$ en général.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$ » et la proposition C : « $(A^2)^{-1} = (A^{-1})^2$ ».`,
    r`**Étape 1 — Appliquer la formule correcte.**
Pour $\lambda \in \mathbb{R}^*$ et $A$ inversible, la propriété du cours donne
$$(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}.$$

**Étape 2 — Comparer avec $\lambda A^{-1}$.**
Les deux expressions $\frac{1}{\lambda}A^{-1}$ et $\lambda A^{-1}$ ne coïncident que si $\frac{1}{\lambda} = \lambda$, c'est-à-dire $\lambda^2 = 1$, donc $\lambda = \pm 1$. Pour toute autre valeur de $\lambda$, elles sont différentes.

**Étape 3 — Donner un contre-exemple.**
Prenons $A = I_2$ et $\lambda = 2$. Alors $(2I_2)^{-1} = \frac{1}{2}I_2$, tandis que $2I_2^{-1} = 2I_2$. Ces matrices sont différentes : l'égalité proposée est fausse en général.

> **Conclusion.** La réponse est « non » : $(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}$, et non $\lambda A^{-1}$ en général.`,
    r`**Étape 1 — Calculer $A^{-1}$.**
La matrice $A = \begin{pmatrix} 3 & 0 \\ 0 & 6 \end{pmatrix}$ est diagonale, donc $A^{-1} = \begin{pmatrix} 1/3 & 0 \\ 0 & 1/6 \end{pmatrix}$.

**Étape 2 — Appliquer $(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}$.**
Avec $\lambda = \frac{2}{3}$, on a $\frac{1}{\lambda} = \frac{3}{2}$, donc
$$(\lambda A)^{-1} = \frac{3}{2}\begin{pmatrix} 1/3 & 0 \\ 0 & 1/6 \end{pmatrix} = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix}.$$

**Étape 3 — Vérification et lecture.**
On contrôle : $\lambda A = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}$, dont l'inverse est bien $\begin{pmatrix} 1/2 & 0 \\ 0 & 1/4 \end{pmatrix}$. Le coefficient $(2,2)$ vaut $\frac{1}{4} = 0,25$.

> **Conclusion.** Le coefficient demandé est $\boxed{0.25}$.`,
    r`**Étape 1 — Inverser l'égalité $AB = BA$.**
Comme $A$ et $B$ sont inversibles, on peut inverser les deux membres de l'égalité $AB = BA$. On obtient
$$(AB)^{-1} = (BA)^{-1}.$$

**Étape 2 — Appliquer la formule du produit.**
À gauche, $(AB)^{-1} = B^{-1}A^{-1}$. À droite, $(BA)^{-1} = A^{-1}B^{-1}$. Donc
$$B^{-1}A^{-1} = A^{-1}B^{-1}.$$
Les inverses $A^{-1}$ et $B^{-1}$ commutent.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : on vient de montrer qu'elles commutent. La proposition C est fausse en général : $A^{-1}B^{-1} = I_n$ signifierait $B^{-1} = A$, ce qui n'a aucune raison d'être. La proposition D est fausse : deux matrices distinctes peuvent avoir des inverses distincts. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « elles commutent : $A^{-1}B^{-1} = B^{-1}A^{-1}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit.**
L'inverse d'un produit renverse l'ordre : $(BA)^{-1} = A^{-1}B^{-1}$. C'est ici le produit de $A^{-1}$ (donnée) par $B^{-1}$ (donnée).

**Étape 2 — Calculer $(BA)^{-1}$.**
$$(BA)^{-1} = A^{-1}B^{-1} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix} = \begin{pmatrix} 1 + 6 & 2 \\ 3 & 1 \end{pmatrix} = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1,2)$, situé ligne 1 colonne 2, vaut $2$. Attention : si l'on avait écrit $B^{-1}A^{-1} = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}$, on aurait obtenu l'inverse de $AB$ et non celui de $BA$.

> **Conclusion.** Le coefficient demandé est $\boxed{2}$.`,
    r`**Étape 1 — Calculer les inverses.**
On vérifie que $A^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$ et $B^{-1} = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$.

**Étape 2 — Tester les égalités.**
La proposition A est la propriété du cours : elle est vraie pour toutes matrices inversibles $A$ et $B$. Calculons $A^{-1}B^{-1}$ et $B^{-1}A^{-1}$ :
$$A^{-1}B^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix},$$
$$B^{-1}A^{-1} = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}.$$
Ces deux matrices sont différentes : la proposition B est fausse.

**Étape 3 — Conclure pour C et D.**
Par la formule du produit renversé, $(BA)^{-1} = A^{-1}B^{-1}$ : la proposition C est vraie. La proposition D est fausse, car $(BA)^{-1} = A^{-1}B^{-1} \ne B^{-1}A^{-1}$ pour ces matrices.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(AB)^{-1} = B^{-1}A^{-1}$ » et la proposition C : « $(BA)^{-1} = A^{-1}B^{-1}$ ».`,
    r`**Étape 1 — Calculer les inverses de $A$ et $B$.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}$, $\det A = 4 - 3 = 1$, donc $A^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}$. Pour $B = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, $\det B = 2 - 1 = 1$, donc $B^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $(AB)^{-1} = B^{-1}A^{-1}$.**
$$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix} = \begin{pmatrix} 4 + 3 & -2 - 2 \\ -2 - 3 & 1 + 2 \end{pmatrix} = \begin{pmatrix} 7 & -4 \\ -5 & 3 \end{pmatrix}.$$

**Étape 3 — Vérifier et sommer.**
On a $AB = \begin{pmatrix} 3 & 4 \\ 5 & 7 \end{pmatrix}$ et $AB(AB)^{-1} = I_2$. La somme des coefficients de $(AB)^{-1}$ vaut $7 - 4 - 5 + 3 = 1$.

> **Conclusion.** La somme demandée est $\boxed{1}$.`,
  ],
  "exp-matrices-p4-s3": [
    r`**Étape 1 — Appliquer la formule du déterminant.**
Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, on a $\det A = ad - bc$. Ici $a = 3$, $b = 2$, $c = 5$ et $d = 4$.

**Étape 2 — Calculer.**
$$\det A = 3 \times 4 - 2 \times 5 = 12 - 10 = 2.$$

**Étape 3 — Interpréter et vérifier.**
Comme $\det A = 2 \ne 0$, la matrice $A$ est inversible. On peut vérifier avec la formule de l'inverse :
$$A^{-1} = \frac{1}{2}\begin{pmatrix} 4 & -2 \\ -5 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ -5/2 & 3/2 \end{pmatrix},$$
et le produit $AA^{-1}$ redonne bien $I_2$. Le déterminant est donc bien égal à $2$.

> **Conclusion.** Le déterminant vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 6 & 3 \end{pmatrix}$ :
$$\det A = 2 \times 3 - 1 \times 6 = 6 - 6 = 0.$$

**Étape 2 — Appliquer le théorème.**
Une matrice $A$ est inversible si et seulement si $\det A \ne 0$. Ici le déterminant est nul, donc $A$ n'est pas inversible. On peut aussi remarquer que la colonne $X = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$ vérifie $AX = 0$ sans être nulle.

**Étape 3 — Éliminer les autres propositions.**
La proposition B donne un déterminant faux ($12$ au lieu de $0$). La proposition C se contredit : un déterminant nul n'est jamais compatible avec l'inversibilité. La proposition D donne elle aussi un déterminant faux. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\det A = 0$, donc $A$ n'est pas inversible ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}$ :
$$\det A = 3 \times 3 - 2 \times 4 = 9 - 8 = 1.$$

**Étape 2 — Appliquer la formule de l'inverse.**
Comme $\det A = 1 \ne 0$, $A$ est inversible et
$$A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix}.$$

**Étape 3 — Vérifier et lire le coefficient.**
On contrôle : $AA^{-1} = \begin{pmatrix} 9 - 8 & -6 + 6 \\ 12 - 12 & -8 + 9 \end{pmatrix} = I_2$. Le coefficient $(1,2)$, situé ligne 1 colonne 2, vaut $-2$.

> **Conclusion.** Le coefficient demandé est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $A = \begin{pmatrix} 3 & 2 \\ 1 & 2 \end{pmatrix}$, on a $a = 3$, $b = 2$, $c = 1$ et $d = 2$.

**Étape 2 — Calculer le déterminant.**
$$\det A = ad - bc = 3 \times 2 - 2 \times 1 = 6 - 2 = 4.$$

**Étape 3 — Répondre à la question.**
Le déterminant vaut $4$, qui est non nul : il n'est donc pas nul, et $A$ est inversible (son inverse est $\begin{pmatrix} 1/2 & -1/2 \\ -1/4 & 3/4 \end{pmatrix}$).

> **Conclusion.** La réponse est « non » : $\det A = 4 \ne 0$, donc le déterminant n'est pas nul.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 4 & 2 \\ 3 & 1 \end{pmatrix}$ :
$$\det A = 4 \times 1 - 2 \times 3 = 4 - 6 = -2.$$
Comme $\det A \ne 0$, $A$ est inversible.

**Étape 2 — Appliquer la formule.**
On échange $a$ et $d$, on change les signes de $b$ et $c$ :
$$A^{-1} = \frac{1}{-2}\begin{pmatrix} 1 & -2 \\ -3 & 4 \end{pmatrix} = \begin{pmatrix} -1/2 & 1 \\ 3/2 & -2 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition B est l'opposée de la bonne réponse. La proposition C a un coefficient $(1,2)$ de signe $-1$ au lieu de $1$. La proposition D a oublié la division par le déterminant $-2$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} -1/2 & 1 \\ 3/2 & -2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer le déterminant en fonction de $k$.**
Pour $A = \begin{pmatrix} k & 2 \\ 8 & k \end{pmatrix}$ :
$$\det A = k \times k - 2 \times 8 = k^2 - 16.$$

**Étape 2 — Résoudre $\det A = 0$.**
La matrice $A$ n'est pas inversible si et seulement si $k^2 - 16 = 0$, c'est-à-dire $k^2 = 16$, donc $k = 4$ ou $k = -4$.

**Étape 3 — Choisir la valeur positive.**
La valeur strictement positive est $k = 4$. Pour $k = 4$, $A = \begin{pmatrix} 4 & 2 \\ 8 & 4 \end{pmatrix}$ a bien un déterminant nul.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$ :
$$\det A = 2 \times 2 - 3 \times 1 = 4 - 3 = 1.$$
Comme $\det A = 1 \ne 0$, $A$ est inversible.

**Étape 2 — Appliquer la formule de l'inverse.**
$$A^{-1} = \frac{1}{1}\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
On calcule $A A^{-1} = \begin{pmatrix} 4 - 3 & -6 + 6 \\ 2 - 2 & -3 + 4 \end{pmatrix} = I_2$. La proposition A est $A$ elle-même, la proposition C est l'opposée de $A^{-1}$ et la proposition D ne donne pas $I_2$ par produit avec $A$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 5 & 2 \\ 3 & 1 \end{pmatrix}$ :
$$\det A = 5 \times 1 - 2 \times 3 = 5 - 6 = -1.$$
Comme $\det A \ne 0$, $A$ est inversible.

**Étape 2 — Calculer l'inverse.**
$$A^{-1} = \frac{1}{-1}\begin{pmatrix} 1 & -2 \\ -3 & 5 \end{pmatrix} = \begin{pmatrix} -1 & 2 \\ 3 & -5 \end{pmatrix}.$$

**Étape 3 — Vérifier et sommer.**
$AA^{-1} = \begin{pmatrix} -5 + 6 & 10 - 10 \\ -3 + 3 & 6 - 5 \end{pmatrix} = I_2$. La somme des coefficients vaut $-1 + 2 + 3 + (-5) = -1$.

> **Conclusion.** La somme demandée est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les déterminants.**
Pour chacune des matrices, on calcule $ad - bc$.
A : $2 \times 2 - 4 \times 1 = 0$, donc A n'est pas inversible.
B : $1 \times 5 - 2 \times 2 = 1 \ne 0$, donc B est inversible.
C : $0 \times 0 - 1 \times 1 = -1 \ne 0$, donc C est inversible.
D : $3 \times 1 - 1 \times 2 = 1 \ne 0$, donc D est inversible.

**Étape 2 — Conclure sur les propositions.**
Les matrices des propositions B, C et D ont un déterminant non nul : elles sont inversibles. La matrice A a un déterminant nul : elle ne l'est pas.

**Étape 3 — Vérification pour A.**
On peut vérifier que $A\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 4 - 4 \\ 2 - 2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ : une colonne non nulle est envoyée sur la matrice nulle, ce qui confirme que A n'est pas inversible.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}$ », la proposition C : « $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Appliquer la formule du déterminant.**
Pour $A = \begin{pmatrix} 7 & 0 \\ 0 & 3 \end{pmatrix}$, on a $a = 7$, $b = 0$, $c = 0$ et $d = 3$.

**Étape 2 — Calculer.**
$$\det A = 7 \times 3 - 0 \times 0 = 21.$$

**Étape 3 — Conclure et vérifier.**
Le déterminant vaut bien $21$. Comme il est non nul, $A$ est inversible. On peut le vérifier directement : le produit de $A$ par $\begin{pmatrix} 1/7 & 0 \\ 0 & 1/3 \end{pmatrix}$ vaut $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$.

> **Conclusion.** La réponse est « oui » : $\det A = 21$.`,
    r`**Étape 1 — Calculer le déterminant de $A$.**
Pour $A = \begin{pmatrix} x+1 & 2 \\ 2 & x+1 \end{pmatrix}$ :
$$\det A = (x+1)^2 - 4 = (x+1-2)(x+1+2) = (x-1)(x+3).$$

**Étape 2 — Résoudre $\det A = 0$.**
La matrice $A$ n'est pas inversible si et seulement si $(x-1)(x+3) = 0$, c'est-à-dire $x = 1$ ou $x = -3$.

**Étape 3 — Choisir la plus petite valeur positive.**
Parmi ces valeurs, la seule strictement positive est $x = 1$. Pour $x = 1$, $A = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$ a bien un déterminant nul.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le déterminant de $A$.**
Pour $A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$ :
$$\det A = 3 \times 4 - 1 \times 2 = 12 - 2 = 10.$$

**Étape 2 — Calculer l'inverse.**
Comme $\det A = 10 \ne 0$,
$$B = A^{-1} = \frac{1}{10}\begin{pmatrix} 4 & -1 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 0,4 & -0,1 \\ -0,2 & 0,3 \end{pmatrix}.$$

**Étape 3 — Calculer le déterminant de $B$.**
$$\det B = 0,4 \times 0,3 - (-0,1)(-0,2) = 0,12 - 0,02 = 0,1.$$
On retrouve bien $\frac{1}{\det A} = \frac{1}{10} = 0,1$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0,1$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}$ :
$$\det A = 4 \times 2 - 3 \times 3 = 8 - 9 = -1.$$
Comme $\det A \ne 0$, $A$ est inversible.

**Étape 2 — Calculer l'inverse.**
$$A^{-1} = \frac{1}{-1}\begin{pmatrix} 2 & -3 \\ -3 & 4 \end{pmatrix} = \begin{pmatrix} -2 & 3 \\ 3 & -4 \end{pmatrix}.$$

**Étape 3 — Vérifier et lire le coefficient.**
$AA^{-1} = \begin{pmatrix} -8 + 9 & 12 - 12 \\ -6 + 6 & 9 - 8 \end{pmatrix} = I_2$. Le coefficient $(2,2)$ de $A^{-1}$ vaut $-4$.

> **Conclusion.** Le coefficient demandé est $\boxed{-4}$.`,
    r`**Étape 1 — Tester la proposition C.**
Pour $X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ :
$$AX = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 2 - 2 \\ 4 - 4 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
Cette colonne est non nulle et vérifie $AX = 0$.

**Étape 2 — Éliminer les autres propositions.**
A : $A\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 8 \end{pmatrix} \ne 0$. B : $A\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 5 \\ 10 \end{pmatrix} \ne 0$. D : $A\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} -3 \\ -6 \end{pmatrix} \ne 0$. Seule la colonne C convient.

**Étape 3 — Lien avec le déterminant.**
On a $\det A = 1 \times 4 - 2 \times 2 = 0$ : conformément au théorème, $A$ n'est pas inversible, et c'est cohérent avec l'existence de cette colonne non nulle dans son noyau.

> **Conclusion.** La bonne réponse est la proposition C : « $X = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$ :
$$\det A = 2 \times 2 - 1 \times 4 = 4 - 4 = 0.$$

**Étape 2 — Appliquer le théorème.**
Une matrice $2 \times 2$ est inversible si et seulement si son déterminant est non nul. Ici $\det A = 0$, donc $A$ n'est pas inversible.

**Étape 3 — Vérification par le noyau.**
On remarque que $A\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} 2 - 2 \\ 4 - 4 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ : une matrice colonne non nulle est envoyée sur la colonne nulle. Si $A$ avait un inverse $A^{-1}$, en multipliant à gauche par $A^{-1}$ on obtiendrait $\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$, ce qui est absurde. Cela confirme que $A$ n'est pas inversible.

> **Conclusion.** La réponse est « non » : $\det A = 0$, donc $A$ n'est pas inversible.`,
    r`**Étape 1 — Calculer le déterminant de $C$.**
Pour $C = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ :
$$\det C = d \times a - (-b)(-c) = ad - bc.$$

**Étape 2 — Reconnaître le déterminant de $A$.**
On a $ad - bc = \det A$. Donc $\det C = \det A$, et ce résultat ne dépend pas de la valeur de l'inverse.

**Étape 3 — Conclure avec la donnée.**
Comme $\det A = 5$, on obtient $\det C = 5$. On remarque au passage que la matrice $C$ est inversible, car son déterminant est non nul.

> **Conclusion.** Le déterminant demandé est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le déterminant de $A_m$.**
$$A_m = \begin{pmatrix} m & m-1 \\ m+1 & m \end{pmatrix}, \qquad \det A_m = m \times m - (m-1)(m+1).$$
Or $(m-1)(m+1) = m^2 - 1$, donc
$$\det A_m = m^2 - (m^2 - 1) = 1.$$

**Étape 2 — Conclure à l'inversibilité.**
Pour tout réel $m$, $\det A_m = 1 \ne 0$ : la matrice $A_m$ est donc inversible pour tout $m$. Cela élimine les propositions A et B.

**Étape 3 — Calculer l'inverse.**
$$A_m^{-1} = \frac{1}{1}\begin{pmatrix} m & -(m-1) \\ -(m+1) & m \end{pmatrix} = \begin{pmatrix} m & 1-m \\ -m-1 & m \end{pmatrix}.$$
La proposition D recopie $A_m$ elle-même et non son inverse. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $A_m$ est inversible pour tout réel $m$, d'inverse $\begin{pmatrix} m & 1-m \\ -m-1 & m \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Le théorème du cours affirme : $A$ est inversible si et seulement si $\det A = ad - bc \ne 0$. La proposition B est donc vraie, et la proposition A, qui en est la contraposée, est vraie aussi.

**Étape 2 — Réfuter C.**
La proposition C est fausse : la matrice nulle $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ a pour déterminant $0$ et n'est pas inversible. Plus généralement, toute matrice de déterminant nul ne l'est pas.

**Étape 3 — Vérifier D.**
Si $A$ est inversible, $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Son déterminant vaut
$$\det(A^{-1}) = \frac{da - bc}{(ad-bc)^2} = \frac{ad-bc}{(ad-bc)^2} = \frac{1}{ad-bc}.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $\det A = 0$, alors $A$ n'est pas inversible », la proposition B : « si $\det A \ne 0$, alors $A$ est inversible » et la proposition D : « si $A$ est inversible, alors $\det(A^{-1}) = \frac{1}{ad-bc}$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 3 & -1 \\ 2 & 1 \end{pmatrix}$ :
$$\det A = 3 \times 1 - (-1) \times 2 = 3 + 2 = 5.$$
Comme $\det A \ne 0$, $A$ est inversible.

**Étape 2 — Appliquer la formule de l'inverse.**
$$A^{-1} = \frac{1}{5}\begin{pmatrix} 1 & 1 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 1/5 & 1/5 \\ -2/5 & 3/5 \end{pmatrix}.$$

**Étape 3 — Vérifier et lire le coefficient.**
On contrôle : $AA^{-1} = \begin{pmatrix} 3/5 - 2/5 & 3/5 - 3/5 \\ 2/5 - 2/5 & 2/5 + 3/5 \end{pmatrix} = I_2$. Le coefficient $(1,1)$ vaut $\frac{1}{5} = 0,2$.

> **Conclusion.** Le coefficient demandé est $\boxed{0.2}$.`,
    r`**Étape 1 — Calculer le déterminant en fonction de $k$.**
Pour $A = \begin{pmatrix} k & 2 \\ 3 & k-1 \end{pmatrix}$ :
$$\det A = k(k-1) - 2 \times 3 = k^2 - k - 6.$$

**Étape 2 — Résoudre $\det A = 0$.**
Le discriminant vaut $\Delta = (-1)^2 - 4 \times 1 \times (-6) = 1 + 24 = 25$, de racines
$$k_1 = \frac{1 - 5}{2} = -2 \qquad\text{et}\qquad k_2 = \frac{1 + 5}{2} = 3.$$
Ainsi $A$ n'est pas inversible pour $k = -2$ ou $k = 3$.

**Étape 3 — Sommer les valeurs trouvées.**
La somme demandée vaut $-2 + 3 = 1$. On peut vérifier que $k^2 - k - 6 = (k+2)(k-3)$.

> **Conclusion.** La somme cherchée est $\boxed{1}$.`,
  ],
  "exp-matrices-p4-s4": [
    r`**Étape 1 — Revenir à la définition.**
  Si $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, alors $\lambda A=\begin{pmatrix} \lambda a & \lambda b \\ \lambda c & \lambda d \end{pmatrix}$ et
  $$\det(\lambda A)=(\lambda a)(\lambda d)-(\lambda b)(\lambda c)=\lambda^2(ad-bc).$$

  **Étape 2 — Conclure.**
  On obtient $\det(\lambda A)=\lambda^2\det A$ : le facteur $\lambda$ apparaît dans les deux lignes, donc il est élevé au carré. La proposition B est la bonne ; A oublie un facteur $\lambda$, C compte deux lignes deux fois et D oublie totalement $\lambda$.

  > **Conclusion.** La bonne réponse est la proposition B : « $\lambda^2\det A$ ».`,
    r`**Étape 1 — Appliquer la formule $ad-bc$.**
  Pour $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, on a $\det A=ad-bc$.

  **Étape 2 — Calculer.**
  Avec $a=3$, $b=1$, $c=2$ et $d=4$ :
  $$\det A=3\times 4-1\times 2=12-2=10.$$

  **Étape 3 — Vérifier.**
  Le produit en croix « diagonal principal moins autre diagonale » donne bien $12-2=10$, résultat différent de zéro, donc $A$ est inversible.

  > **Conclusion.** Le déterminant vaut $\boxed{10}$.`,
    r`**Étape 1 — Calculer $\det A$.**
  $$\det A=2\times 5-(-1)\times 3=10+3=13.$$

  **Étape 2 — Utiliser la propriété $\det(\lambda A)=\lambda^2\det A$.**
  Pour une matrice $2 \times 2$ et $\lambda=3$ :
  $$\det(3A)=3^2\det A=9\times 13=117.$$

  **Étape 3 — Vérifier directement.**
  $3A=\begin{pmatrix} 6 & -3 \\ 9 & 15 \end{pmatrix}$, donc $\det(3A)=6\times 15-(-3)\times 9=90+27=117$. Le résultat est confirmé.

  > **Conclusion.** On a $\det(3A)=\boxed{117}$.`,
    r`**Étape 1 — Rappeler le théorème du cours.**
  Une matrice $A$ de taille $2 \times 2$ est inversible si et seulement si $\det A\ne 0$. Sa contraposée est : si $\det A=0$, alors $A$ n'est pas inversible.

  **Étape 2 — Interpréter.**
  Un déterminant nul signifie que les deux lignes (ou colonnes) sont proportionnelles ; on ne peut alors pas « diviser » par $A$. L'affirmation est donc vraie.

  **Étape 3 — Exemple.**
  $A=\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ a pour déterminant $2\times 2-4\times 1=0$ et n'est pas inversible.

  > **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\det A$.**
  $$\det A=1\times 4-2\times 3=4-6=-2.$$

  **Étape 2 — Utiliser $\det(A^k)=(\det A)^k$.**
  Pour $k=2$ :
  $$\det(A^2)=(\det A)^2=(-2)^2=4.$$

  **Étape 3 — Éliminer les autres propositions.**
  B est le carré de l'opposé de $\det A$ (mais $(-2)^2=4$ et non $-4$) ; C confond $\det(A^2)$ avec $\det A$ ; D prend la valeur absolue. La proposition A est correcte.

  > **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Calculer $\det A$ et $\det B$.**
  $$\det A=2\times 1-1\times 1=1,\qquad \det B=1\times 1-0\times 1=1.$$

  **Étape 2 — Appliquer la multiplicativité.**
  $$\det(AB)=\det A\cdot\det B=1\times 1=1.$$

  **Étape 3 — Vérifier par le produit direct.**
  $AB=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$, dont le déterminant vaut $3\times 1-1\times 2=1$. Le résultat est confirmé.

  > **Conclusion.** On a $\det(AB)=\boxed{1}$.`,
    r`**Étape 1 — Se souvenir de la propriété.**
  Pour $A$ inversible, $AA^{-1}=I_2$. En prenant le déterminant et en utilisant la multiplicativité :
  $$\det A\cdot\det(A^{-1})=\det(I_2)=1.$$

  **Étape 2 — Calculer.**
  $$\det(A^{-1})=\frac{1}{\det A}=\frac{1}{4}=0.25.$$

  **Étape 3 — Vérifier sur un exemple.**
  Pour $A=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$ de déterminant $4$, $A^{-1}=\begin{pmatrix} 1/2 & 0 \\ 0 & 1/2 \end{pmatrix}$ a pour déterminant $0.25$. C'est cohérent.

  > **Conclusion.** On a $\det(A^{-1})=\boxed{\dfrac{1}{4}}$.`,
    r`**Étape 1 — Calculer $\det A$.**
  $$\det A=1\times 4-2\times 3=4-6=-2.$$

  **Étape 2 — Utiliser la puissance du déterminant.**
  $$\det(A^3)=(\det A)^3=(-2)^3=-8.$$

  **Étape 3 — Éliminer les autres propositions.**
  A donne le cube de $|\det A|$ donc un signe faux ; B est le triple de $\det A$ ($3\times(-2)=-6$), erreur classique ; C est $\det A$ lui-même. La proposition D est correcte.

  > **Conclusion.** La bonne réponse est la proposition D : « $-8$ ».`,
    r`**Étape 1 — Vérifier A, C et D.**
  A est vraie : c'est la multiplicativité du déterminant pour les matrices $2 \times 2$. C est vraie : dans $\lambda A$, les deux lignes sont multipliées par $\lambda$, d'où un facteur $\lambda^2$. D est vraie : si $A$ est inversible, $\det A\cdot\det(A^{-1})=\det I_2=1$.

  **Étape 2 — Vérifier B.**
  B est fausse : par exemple pour $A=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, on a $\det A=\det B=0$ mais $A+B=I_2$ de déterminant $1\ne 0+0$.

  **Étape 3 — Conclure.**
  Les propositions vraies sont A, C et D.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $\det(AB)=\det A\cdot\det B$ », la proposition C : « $\det(\lambda A)=\lambda^2\det A$ » et la proposition D : « Si $A$ est inversible, $\det(A^{-1})=\dfrac{1}{\det A}$ ».`,
    r`**Étape 1 — Utiliser la multiplicativité.**
  $$\det(AB)=\det A\cdot\det B.$$

  **Étape 2 — Résoudre dans $\mathbb{R}$.**
  Le produit de deux réels $\det A$ et $\det B$ est nul si et seulement si l'un au moins des deux facteurs est nul. Donc $\det(AB)=0$ entraîne $\det A=0$ ou $\det B=0$.

  **Étape 3 — Conclure.**
  L'affirmation est vraie. On peut aussi dire que si $A$ et $B$ sont inversibles, alors $AB$ est inversible (d'inverse $B^{-1}A^{-1}$) donc de déterminant non nul.

  > **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\det A$.**
  $$\det A=1\times 4-2\times 3=4-6=-2.$$

  **Étape 2 — Calculer $\det(A^{-1})$.**
  Comme $\det A\ne 0$, $A$ est inversible et
  $$\det(A^{-1})=\frac{1}{\det A}=-\frac{1}{2}.$$

  **Étape 3 — Tenir compte du facteur $2$.**
  La matrice $2A^{-1}$ est de taille $2 \times 2$, donc
  $$\det(2A^{-1})=2^2\det(A^{-1})=4\times\left(-\frac{1}{2}\right)=-2.$$

  **Étape 4 — Vérifier.**
  On peut calculer $A^{-1}=\dfrac{1}{-2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix}=\begin{pmatrix} -2 & 1 \\ 3/2 & -1/2 \end{pmatrix}$, puis $2A^{-1}=\begin{pmatrix} -4 & 2 \\ 3 & -1 \end{pmatrix}$ de déterminant $4-6=-2$. C'est cohérent.

  > **Conclusion.** On a $\det(2A^{-1})=\boxed{-2}$.`,
    r`**Étape 1 — Calculer le déterminant de $A$.**
  $$\det A=2\times 2-1\times 4=4-4=0.$$

  **Étape 2 — Utiliser le théorème d'inversibilité.**
  Une matrice $2\times 2$ est inversible si et seulement si son déterminant est non nul. Ici $\det A=0$, donc $A$ n'est pas inversible : la proposition C est vraie.

  **Étape 3 — Éliminer les autres propositions.**
  A est contraire à ce qui précède ; B est fausse car $\det A=0\ne 4$ ; D est fausse car $\det(A^2)=(\det A)^2=0$. Les lignes de $A$ sont proportionnelles : la ligne $2$ est le double de la ligne $1$.

  > **Conclusion.** La bonne réponse est la proposition C : « $A$ n'est pas inversible ».`,
    r`**Étape 1 — Déterminer $\det(A^{-1})$.**
  Comme $\det A=2\ne 0$, $A$ est inversible et
  $$\det(A^{-1})=\frac{1}{\det A}=\frac{1}{2}.$$

  **Étape 2 — Appliquer $\det(\lambda A)=\lambda^2\det A$.**
  Pour $3A^{-1}$, de taille $2\times 2$ :
  $$\det(3A^{-1})=3^2\det(A^{-1})=9\times\frac{1}{2}=\frac{9}{2}=4{,}5.$$

  **Étape 3 — Vérifier sur un exemple.**
  Si $A=2I_2$, alors $\det A=4$ et non $2$ ; prenons plutôt $A=\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ de déterminant $2$. Alors $3A^{-1}=\begin{pmatrix} 3/2 & 0 \\ 0 & 3 \end{pmatrix}$ a pour déterminant $\frac{9}{2}$. C'est cohérent.

  > **Conclusion.** On a $\det(3A^{-1})=\boxed{\dfrac{9}{2}}$.`,
    r`**Étape 1 — Vérifier A et B.**
  A est vraie : $AA^{-1}=I_2$ donne $\det A\cdot\det(A^{-1})=1$, donc $\det(A^{-1})=1/\det A$. B est vraie : c'est la multiplicativité du déterminant.

  **Étape 2 — Vérifier C et D.**
  C est fausse en général : avec $A=B=I_2$, inversibles et de déterminant $1$, on a $\det(A+B)=\det(2I_2)=4$ alors que $\det A+\det B=2$. D est vraie : $\det(-A)=(-1)^2\det A=\det A$ pour une matrice $2\times 2$.

  **Étape 3 — Conclure.**
  Les propositions vraies sont A, B et D.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $\det(A^{-1})=\dfrac{1}{\det A}$ », la proposition B : « $\det(AB)=\det A\cdot\det B$ » et la proposition D : « $\det(-A)=\det A$ ».`,
    r`**Étape 1 — Décomposer avec la multiplicativité.**
  $$\det(A^3B^2)=\det(A^3)\cdot\det(B^2).$$

  **Étape 2 — Utiliser les puissances.**
  $$\det(A^3)=(\det A)^3=(-3)^3=-27,\qquad \det(B^2)=(\det B)^2=2^2=4.$$

  **Étape 3 — Multiplier.**
  $$\det(A^3B^2)=-27\times 4=-108.$$
  Le résultat ne dépend pas de l'ordre des facteurs, car les déterminants sont des réels.

  > **Conclusion.** On a $\det(A^3B^2)=\boxed{-108}$.`,
    r`**Étape 1 — Calculer les déterminants de $A$ et $B$.**
  $$\det A=1\times 4-2\times 3=4-6=-2,\qquad \det B=2\times 1-1\times 1=2-1=1.$$
  $B$ est donc inversible et $\det(B^{-1})=1/\det B=1$.

  **Étape 2 — Décomposer le produit.**
  La matrice $2AB^{-1}A$ s'écrit $2I_2\cdot A\cdot B^{-1}\cdot A$. Par multiplicativité :
  $$\det(2AB^{-1}A)=\det(2I_2)\cdot\det A\cdot\det(B^{-1})\cdot\det A.$$
  Or $\det(2I_2)=2^2\det I_2=4$.

  **Étape 3 — Calculer.**
  $$\det(2AB^{-1}A)=4\times(-2)\times 1\times(-2)=16.$$
  On peut vérifier directement : $B^{-1}=\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$, puis $AB^{-1}=\begin{pmatrix} -1 & 3 \\ -1 & 5 \end{pmatrix}$ et $AB^{-1}A=\begin{pmatrix} 8 & 10 \\ 14 & 18 \end{pmatrix}$ de déterminant $144-140=4$ ; en multipliant par $2$, le déterminant est multiplié par $4$, d'où $16$.

  > **Conclusion.** On a $\det(2AB^{-1}A)=\boxed{16}$.`,
    r`**Étape 1 — Simplifier l'expression.**
  Comme les matrices carrées de même taille s'associent,
  $$A^{-1}B^2A=A^{-1}BBA.$$

  **Étape 2 — Prendre le déterminant.**
  Par multiplicativité :
  $$\det(A^{-1}B^2A)=\det(A^{-1})\cdot\det(B)^2\cdot\det A.$$
  Or $\det(A^{-1})\cdot\det A=1$ : les facteurs $\det A$ et $\det(A^{-1})$ se compensent.

  **Étape 3 — Calculer et éliminer les distracteurs.**
  Il reste $\det(B)^2=(-3)^2=9$. A donne $-9$ (signe oublié dans le carré), C et D utilisent à tort $\det A$ ou une division. La proposition B est correcte.

  > **Conclusion.** La bonne réponse est la proposition B : « $9$ ».`,
    r`**Étape 1 — Vérifier A et B.**
  A est vraie : c'est la multiplicativité du déterminant, valable pour toutes matrices $2\times 2$. B est vraie : si $\det A=0$, la contraposée du théorème d'inversibilité montre que $A$ n'est pas inversible.

  **Étape 2 — Vérifier C.**
  C est fausse en général : par exemple $A=\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ a pour déterminant $2$, tandis que $A^{-1}=\begin{pmatrix} 1/2 & 0 \\ 0 & 1 \end{pmatrix}$ a pour déterminant $1/2\ne 2$.

  **Étape 3 — Vérifier D.**
  D est vraie : $\det(ABA^{-1})=\det A\cdot\det B\cdot\det(A^{-1})=\det B$ puisque $\det A\cdot\det(A^{-1})=1$. Les propositions vraies sont A, B et D.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « $\det(AB)=\det A\cdot\det B$ », la proposition B : « Si $\det A=0$, alors $A$ n'est pas inversible » et la proposition D : « $\det(ABA^{-1})=\det B$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
  $$A^2=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}=\begin{pmatrix} 1+6 & 2+8 \\ 3+12 & 6+16 \end{pmatrix}=\begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}.$$

  **Étape 2 — Former $M=A^2-3A+2I_2$.**
  $$M=\begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}-\begin{pmatrix} 3 & 6 \\ 9 & 12 \end{pmatrix}+\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}=\begin{pmatrix} 6 & 4 \\ 6 & 12 \end{pmatrix}.$$

  **Étape 3 — Calculer le déterminant.**
  $$\det M=6\times 12-4\times 6=72-24=48.$$
  Remarque : on peut aussi écrire $M=2A+4I_2$ grâce à la relation $A^2=5A+2I_2$, d'où $\det M=\det(2(A+2I_2))=4\det\begin{pmatrix} 3 & 2 \\ 3 & 6 \end{pmatrix}=4\times 12=48$, ce qui confirme le résultat.

  > **Conclusion.** On a $\det(A^2-3A+2I_2)=\boxed{48}$.`,
    r`**Étape 1 — Calculer $\det A$.**
  $$\det A=2\times 2-1\times 1=4-1=3.$$

  **Étape 2 — Utiliser la puissance du déterminant.**
  Pour tout entier $k \ge 1$, $\det(A^k)=(\det A)^k$. Ici :
  $$\det(A^5)=(\det A)^5=3^5=243.$$

  **Étape 3 — Vérifier l'ordre de grandeur.**
  $3^2=9$, $3^3=27$, $3^4=81$ et $3^5=243$. Comme $\det A=3\ne 0$, $A$ est inversible et $A^5$ aussi, avec un déterminant non nul.

  > **Conclusion.** On a $\det(A^5)=\boxed{243}$.`,
  ],
  "exp-matrices-p5-s0": [
    r`**Étape 1 — Appliquer la relation de définition.**
On a $U_1 = A U_0$. Calculons le produit :
$$U_1 = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 2 \times 1 + 0 \times 2 \\ 0 \times 1 + 3 \times 2 \end{pmatrix} = \begin{pmatrix} 2 \\ 6 \end{pmatrix}.$$

**Étape 2 — Lire la coordonnée demandée.**
La première coordonnée de $U_1$ est $2$ et la deuxième est $6$.

> **Conclusion.** La deuxième coordonnée de $U_1$ est $\boxed{6}$.`,
    r`**Étape 1 — Démontrer la formule par récurrence.**
Pour $n = 0$, $A^0 U_0 = I_p U_0 = U_0$ : la propriété est vraie. Si $U_n = A^n U_0$ pour un entier $n$, alors
$$U_{n+1} = A U_n = A(A^n U_0) = A^{n+1} U_0,$$
par associativité du produit et définition des puissances.

**Étape 2 — Identifier la bonne proposition.**
La formule $U_n = A^n U_0$ est donc vraie pour tout $n \in \mathbb{N}$. Elle correspond à la proposition B. L'écriture $U_0 A^n$ (proposition A) n'a pas de sens pour une colonne multipliée par une matrice carrée de taille $p \times p$.

**Étape 3 — Éliminer C et D.**
Les propositions C et D sont fausses dès $n = 2$ : $U_2 = A^2 U_0$ et non $2AU_0$ ou $A U_0^2$.

> **Conclusion.** La bonne réponse est la proposition B : « $U_n = A^n U_0$ ».`,
    r`**Étape 1 — Calculer les premières puissances de $A$.**
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ :
$$A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad A^3 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}.$$
On conjecture $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ pour tout $n \in \mathbb{N}$. On le démontre par récurrence : si $A^n$ a cette forme, alors $A^{n+1} = A \cdot A^n = \begin{pmatrix} 1 & n+1 \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $U_n = A^n U_0$.**
$$U_n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 2 + 5n \\ 5 \end{pmatrix}.$$
Donc $u_n = 5n + 2$ et $v_n = 5$.

**Étape 3 — Calculer $u_4$.**
$u_4 = 5 \times 4 + 2 = 22$. On vérifie : $U_1 = \begin{pmatrix} 7 \\ 5 \end{pmatrix}$, puis $U_2 = \begin{pmatrix} 12 \\ 5 \end{pmatrix}$, $U_3 = \begin{pmatrix} 17 \\ 5 \end{pmatrix}$ et $U_4 = \begin{pmatrix} 22 \\ 5 \end{pmatrix}$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{22}$.`,
    r`**Étape 1 — Calculer $A^n$.**
Pour $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, on calcule $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ puis, par récurrence,
$$A^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $U_n$.**
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 1 + 6n \\ 3 \end{pmatrix}.$$

**Étape 3 — Répondre.**
La deuxième coordonnée est $v_n = 3$ pour tout $n \in \mathbb{N}$, donc la suite $(v_n)$ est constante, égale à $3$.

> **Conclusion.** La réponse est « oui » : $v_n = 3$ pour tout $n \in \mathbb{N}$.`,
    r`**Étape 1 — Calculer $U_1$.**
$$U_1 = A U_0 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}.$$

**Étape 2 — Calculer $U_2$.**
$$U_2 = A U_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}.$$
On remarque que $A^2 = I_2$, donc $U_2 = A^2 U_0 = U_0$.

**Étape 3 — Choisir la proposition.**
La colonne obtenue est $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$, ce qui correspond à la proposition C. La proposition A correspond à $U_1$, la proposition B est la colonne nulle et la proposition D n'est jamais atteinte.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $A = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ :
$$U_1 = \begin{pmatrix} 2 \\ 2 \end{pmatrix}, \qquad U_2 = \begin{pmatrix} 4 \\ 4 \end{pmatrix}, \qquad U_3 = \begin{pmatrix} 8 \\ 8 \end{pmatrix}.$$
Détaillons : $U_1 = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$, puis $U_2 = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 2 \end{pmatrix} = \begin{pmatrix} 4 \\ 4 \end{pmatrix}$ et $U_3 = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 4 \\ 4 \end{pmatrix} = \begin{pmatrix} 8 \\ 8 \end{pmatrix}$.

**Étape 2 — Conjecturer puis justifier.**
On conjecture $U_n = \begin{pmatrix} 2^n \\ 2^n \end{pmatrix}$. On peut le montrer par récurrence : si $U_n = (2^n, 2^n)$, alors $U_{n+1} = A U_n = (2 \times 2^n, 2^n + 2^n) = (2^{n+1}, 2^{n+1})$. L'initialisation $U_0 = (1,1)$ est vraie.

**Étape 3 — Lire $v_3$.**
On a $v_3 = 2^3 = 8$.

> **Conclusion.** La valeur de $v_3$ est $\boxed{8}$.`,
    r`**Étape 1 — Traduire le système en produit matriciel.**
Si $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$, alors $U_{n+1} = \begin{pmatrix} u_{n+1} \\ v_{n+1} \end{pmatrix} = \begin{pmatrix} 2u_n + v_n \\ u_n - v_n \end{pmatrix}$.

**Étape 2 — Lire les coefficients de la matrice.**
La première ligne donne les coefficients de $u_{n+1}$ : $2$ et $1$. La deuxième ligne donne ceux de $v_{n+1}$ : $1$ et $-1$. Ainsi
$$A = \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A place le $-1$ dans la première ligne, ce qui donnerait $u_{n+1} = 2u_n + v_n$ mais $v_{n+1} = -u_n + v_n$. La proposition C donne $v_{n+1} = u_n + v_n$, et la proposition D échange les deux lignes. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $A^n$.**
Pour $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$, on calcule $A^2 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$. Par récurrence,
$$A^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $U_n$.**
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 + 3n \\ 1 \end{pmatrix}.$$

**Étape 3 — Calculer $u_7$.**
$u_7 = 2 + 3 \times 7 = 23$. On vérifie : $U_1 = \begin{pmatrix} 5 \\ 1 \end{pmatrix}$, et la formule donne bien $u_1 = 5$.

> **Conclusion.** La valeur de $u_7$ est $\boxed{23}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $A = 2I_2$, on a $U_1 = 2I_2 U_0 = 2U_0$, puis $U_2 = A U_1 = 2I_2(2U_0) = 4U_0 = 2^2 U_0$.

**Étape 2 — Démontrer par récurrence.**
Si $U_n = 2^n U_0$, alors $U_{n+1} = A U_n = 2I_2(2^n U_0) = 2^{n+1} U_0$. L'initialisation $U_0 = 2^0 U_0$ est vraie.

**Étape 3 — Conclure.**
La propriété est donc vraie pour tout $n \in \mathbb{N}$ : $U_n = 2^n U_0$, ce qui donne explicitement $U_n = \begin{pmatrix} 2^n \\ 2^n \end{pmatrix}$.

> **Conclusion.** La réponse est « oui » : $U_n = 2^n U_0$ pour tout $n \in \mathbb{N}$.`,
    r`**Étape 1 — Vérifier les formules sur les premiers rangs.**
Par définition, $U_1 = A U_0$, $U_2 = A U_1 = A(A U_0) = A^2 U_0$ et $U_3 = A U_2 = A^3 U_0$ : les propositions A et B sont vraies.

**Étape 2 — Justifier la formule générale.**
Le théorème du cours, démontré par récurrence, donne $U_n = A^n U_0$ pour tout $n \in \mathbb{N}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D écrit $U_n = U_0 A^n$. Or $U_0$ est une matrice colonne à $p$ lignes et $A^n$ une matrice carrée $p \times p$ : le produit $U_0 A^n$ n'est pas défini, il n'a aucun sens. C'est le produit à gauche $A^n U_0$ qui intervient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $U_2 = A^2 U_0$ », la proposition B : « $U_3 = A^3 U_0$ » et la proposition C : « $U_n = A^n U_0$ pour tout $n \in \mathbb{N}$ ».`,
    r`**Étape 1 — Écrire $v_n$ puis $u_n$.**
La relation $v_{n+1} = v_n$ avec $v_0 = 2$ donne $v_n = 2$ pour tout $n \in \mathbb{N}$. Ensuite $u_{n+1} = u_n + 3v_n = u_n + 6$ : la suite $(u_n)$ est arithmétique de raison $6$ et de premier terme $u_0 = 2$. Donc
$$u_n = 2 + 6n.$$

**Étape 2 — Retrouver le résultat par la matrice.**
Avec $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$, on a $A^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$, donc $U_n = A^n U_0 = \begin{pmatrix} 2 + 6n \\ 2 \end{pmatrix}$ : on retrouve bien $u_n = 2 + 6n$.

**Étape 3 — Calculer $u_9$.**
$u_9 = 2 + 6 \times 9 = 56$. On vérifie pour $n = 1$ : $u_1 = u_0 + 3v_0 = 2 + 6 = 8$ et $2 + 6 \times 1 = 8$.

> **Conclusion.** La valeur de $u_9$ est $\boxed{56}$.`,
    r`**Étape 1 — Calculer $A^n$.**
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, on calcule $A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}$ et $A^3 = \begin{pmatrix} 1 & 7 \\ 0 & 8 \end{pmatrix}$. On conjecture $A^n = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}$, ce que l'on démontre par récurrence : $A \cdot A^n = \begin{pmatrix} 1 & 2^n - 1 + 2^n \\ 0 & 2^{n+1} \end{pmatrix} = \begin{pmatrix} 1 & 2^{n+1} - 1 \\ 0 & 2^{n+1} \end{pmatrix}$.

**Étape 2 — Multiplier par $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.**
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}.$$
La deuxième colonne de $A^n$ est multipliée par $0$, seule la première colonne contribue.

**Étape 3 — Éliminer les autres propositions.**
La suite est constante égale à $U_0$ : les propositions B, C et D sont fausses. On peut vérifier directement : $U_1 = A U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Conjecturer $A^n$.**
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, on a
$$A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}, \qquad A^3 = \begin{pmatrix} 1 & 7 \\ 0 & 8 \end{pmatrix}.$$
On conjecture $A^n = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}$ pour tout $n \ge 1$. La démonstration par récurrence repose sur
$$A \cdot A^n = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix} = \begin{pmatrix} 1 & 2^{n+1} - 1 \\ 0 & 2^{n+1} \end{pmatrix}.$$

**Étape 2 — Calculer $U_n$.**
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 2^n - 1 \\ 2^n \end{pmatrix}.$$
Donc $u_n = 2^n - 1$ et $v_n = 2^n$.

**Étape 3 — Calculer $u_4$.**
$u_4 = 2^4 - 1 = 16 - 1 = 15$. On vérifie : $U_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $U_2 = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$, $U_3 = \begin{pmatrix} 7 \\ 8 \end{pmatrix}$, $U_4 = \begin{pmatrix} 15 \\ 16 \end{pmatrix}$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{15}$.`,
    r`**Étape 1 — Utiliser la formule de $A^n$.**
Comme à l'exercice précédent, pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ on a $A^n = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}$, donc
$$U_n = A^n U_0 = \begin{pmatrix} 2^n - 1 \\ 2^n \end{pmatrix}.$$
La proposition A ($v_n = 2^n$) et la proposition B ($u_n = 2^n - 1$) sont vraies. La proposition C ($u_n = 2^n$) est fausse.

**Étape 2 — Vérifier la proposition D.**
Pour $n = 2$ : $U_2 = \begin{pmatrix} 2^2 - 1 \\ 2^2 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$. La proposition D est vraie.

**Étape 3 — Contrôle direct.**
$U_1 = A U_0 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, puis $U_2 = A U_1 = \begin{pmatrix} 1 + 2 \\ 4 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$ : cohérent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $v_n = 2^n$ », la proposition B : « $u_n = 2^n - 1$ » et la proposition D : « $U_2 = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
$$A^2 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I_2.$$

**Étape 2 — Calculer $A^4$.**
$$A^4 = (A^2)^2 = (-I_2)^2 = I_2.$$

**Étape 3 — Conclure pour $U_4$.**
Ainsi $U_4 = A^4 U_0 = I_2 U_0 = U_0$. On peut aussi calculer les termes : $U_1 = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$, $U_2 = \begin{pmatrix} -1 \\ -2 \end{pmatrix}$, $U_3 = \begin{pmatrix} -2 \\ 1 \end{pmatrix}$ et $U_4 = \begin{pmatrix} 1 \\ 2 \end{pmatrix} = U_0$.

> **Conclusion.** La réponse est « oui » : $A^4 = I_2$, donc $U_4 = U_0$.`,
    r`**Étape 1 — Calculer $A^n$.**
Pour $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, on calcule $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ et $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$. La formule $A^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$ est vraie pour $n = 0$ et se transmet au rang suivant : $A \cdot A^n = \begin{pmatrix} 1 & 2n + 2 \\ 0 & 1 \end{pmatrix} = A^{n+1}$.

**Étape 2 — Calculer $U_n$.**
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 2 + 10n \\ 5 \end{pmatrix}.$$

**Étape 3 — Calculer $u_{100}$.**
$u_{100} = 2 + 10 \times 100 = 1002$. On vérifie pour $n = 1$ : $U_1 = \begin{pmatrix} 12 \\ 5 \end{pmatrix}$ et $2 + 10 = 12$.

> **Conclusion.** La valeur de $u_{100}$ est $\boxed{1002}$.`,
    r`**Étape 1 — Calculer $A^n$.**
Pour $A = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$, on calcule $A^2 = \begin{pmatrix} 4 & 0 \\ 3 & 1 \end{pmatrix}$ puis $A^3 = \begin{pmatrix} 8 & 0 \\ 7 & 1 \end{pmatrix}$. On conjecture $A^n = \begin{pmatrix} 2^n & 0 \\ 2^n - 1 & 1 \end{pmatrix}$. Vérifions l'hérédité :
$$A \cdot A^n = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2^n & 0 \\ 2^n - 1 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 0 \\ 2^n + 2^n - 1 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 0 \\ 2^{n+1} - 1 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $U_n$.**
$$U_n = \begin{pmatrix} 2^n & 0 \\ 2^n - 1 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2^n \\ 2^n - 1 + 1 \end{pmatrix} = \begin{pmatrix} 2^n \\ 2^n \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
On obtient $v_n = 2^n$, ce qui correspond à la proposition A. Les propositions B, C et D ne donnent pas $v_0 = 1$, $v_1 = 2$ et $v_2 = 4$ simultanément.

> **Conclusion.** La bonne réponse est la proposition A : « $2^n$ ».`,
    r`**Étape 1 — Calculer les premières puissances de $A$.**
Pour $A = \begin{pmatrix} 3 & 0 \\ 2 & 2 \end{pmatrix}$ :
$$A^2 = \begin{pmatrix} 9 & 0 \\ 10 & 4 \end{pmatrix}, \qquad A^3 = \begin{pmatrix} 27 & 0 \\ 38 & 8 \end{pmatrix}.$$
On peut conjecturer $A^n = \begin{pmatrix} 3^n & 0 \\ 2(3^n - 2^n) & 2^n \end{pmatrix}$ et le vérifier par récurrence.

**Étape 2 — Calculer $U_3 = A^3 U_0$.**
Avec $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, seule la première colonne de $A^3$ intervient :
$$U_3 = \begin{pmatrix} 27 & 0 \\ 38 & 8 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 27 \\ 38 \end{pmatrix}.$$

**Étape 3 — Vérifier par récurrence sur les termes.**
$U_1 = (3, 2)$, $U_2 = A(3, 2) = (9, 6 + 4) = (9, 10)$, $U_3 = A(9, 10) = (27, 18 + 20) = (27, 38)$. Donc $v_3 = 38$.

> **Conclusion.** La valeur de $v_3$ est $\boxed{38}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ :
$$U_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \quad U_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}, \quad U_3 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}, \quad U_4 = \begin{pmatrix} 3 \\ 5 \end{pmatrix}.$$

**Étape 2 — Poursuivre jusqu'à $U_6$.**
$$U_5 = A U_4 = \begin{pmatrix} 3 + 5 \\ 5 \end{pmatrix} = \begin{pmatrix} 5 \\ 8 \end{pmatrix}, \qquad U_6 = A U_5 = \begin{pmatrix} 5 + 8 \\ 8 \end{pmatrix} = \begin{pmatrix} 8 \\ 13 \end{pmatrix}.$$
En effet, pour $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$, on a $U_{n+1} = \begin{pmatrix} v_n \\ u_n + v_n \end{pmatrix}$ : chaque nouvelle coordonnée est la somme des deux précédentes.

**Étape 3 — Lire $v_6$.**
La deuxième coordonnée de $U_6$ est $v_6 = 13$.

> **Conclusion.** La valeur de $v_6$ est $\boxed{13}$.`,
    r`**Étape 1 — Calculer $U_1$.**
$$U_1 = A U_0 = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}.$$

**Étape 2 — Calculer $U_2$.**
$$U_2 = A U_1 = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 2 \times 1 + 1 \times 2 \\ 0 \times 1 + 2 \times 2 \end{pmatrix} = \begin{pmatrix} 4 \\ 4 \end{pmatrix}.$$

**Étape 3 — Sommer les coordonnées.**
La somme des deux coordonnées de $U_2$ vaut $4 + 4 = 8$. On peut vérifier avec $A^2 U_0$ : $A^2 = \begin{pmatrix} 4 & 4 \\ 0 & 4 \end{pmatrix}$, donc $A^2 U_0 = \begin{pmatrix} 4 \\ 4 \end{pmatrix}$.

> **Conclusion.** La somme demandée est $\boxed{8}$.`,
  ],
  "exp-matrices-p5-s1": [
    r`**Étape 1 — Écrire le système associé.**
La relation $u_{n+2} = 3u_{n+1} - 2u_n$ s'écrit aussi $u_{n+2} = -2u_n + 3u_{n+1}$. Or $U_{n+1} = \begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix}$, donc
$$U_{n+1} = \begin{pmatrix} u_{n+1} \\ -2u_n + 3u_{n+1} \end{pmatrix}.$$

**Étape 2 — Lire la matrice.**
La première ligne exprime $u_{n+1}$ en fonction de $u_n$ et $u_{n+1}$ : coefficients $0$ et $1$. La deuxième ligne donne $-2u_n + 3u_{n+1}$ : coefficients $-2$ et $3$. Ainsi
$$A = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition B échange $a$ et $b$ dans la deuxième ligne. La proposition C place la deuxième ligne en première position. La proposition D mélange les coefficients. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer les termes successifs.**
La suite de Fibonacci vérifie $u_{n+2} = u_{n+1} + u_n$ avec $u_0 = 0$ et $u_1 = 1$. Donc :
$$u_2 = u_1 + u_0 = 1, \qquad u_3 = u_2 + u_1 = 2.$$

**Étape 2 — Continuer jusqu'à $u_5$.**
$$u_4 = u_3 + u_2 = 2 + 1 = 3, \qquad u_5 = u_4 + u_3 = 3 + 2 = 5.$$

**Étape 3 — Vérification matricielle.**
Avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, on a $U_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $U_3 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$, donc $u_3 = 2$ et $u_4 = 3$ : cohérent.

> **Conclusion.** La valeur de $u_5$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $u_2$.**
La relation est $u_{n+2} = 2u_{n+1} + u_n$. Pour $n = 0$ :
$$u_2 = 2u_1 + u_0 = 2 \times 2 + 1 = 5.$$

**Étape 2 — Calculer $u_3$.**
Pour $n = 1$ :
$$u_3 = 2u_2 + u_1 = 2 \times 5 + 2 = 12.$$

**Étape 3 — Vérifier avec la matrice.**
La matrice associée est $A = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$. Alors $U_1 = A U_0 = \begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} u_1 \\ u_2 \end{pmatrix}$ puis $U_2 = A U_1 = \begin{pmatrix} 5 \\ 12 \end{pmatrix} = \begin{pmatrix} u_2 \\ u_3 \end{pmatrix}$. On retrouve bien $u_3 = 12$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{12}$.`,
    r`**Étape 1 — Construire la matrice $A$.**
On cherche $A$ telle que $U_{n+1} = A U_n$, c'est-à-dire
$$\begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix} = A\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = \begin{pmatrix} 0 \times u_n + 1 \times u_{n+1} \\ b u_n + a u_{n+1} \end{pmatrix}.$$
La matrice $A = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}$ convient.

**Étape 2 — Vérifier l'égalité.**
$$A U_n = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ b u_n + a u_{n+1} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix} = U_{n+1}.$$

**Étape 3 — Conclure.**
Toute suite récurrente linéaire d'ordre $2$ se met donc sous la forme matricielle $U_{n+1} = A U_n$ avec $U_n$ colonne.

> **Conclusion.** La réponse est « oui » : $U_{n+1} = A U_n$ avec $A = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}$.`,
    r`**Étape 1 — Calculer $u_2$ et $u_3$.**
Avec $u_0 = 1$ et $u_1 = 1$ : $u_2 = u_1 + u_0 = 2$ et $u_3 = u_2 + u_1 = 3$.

**Étape 2 — Former $U_2$.**
Par définition, $U_2 = \begin{pmatrix} u_2 \\ u_3 \end{pmatrix} = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$.

**Étape 3 — Vérifier par la matrice.**
Avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, on a $U_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $U_2 = A U_1 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$. La proposition C est la bonne : la proposition A est $U_1$, la proposition B a les coordonnées inversées et la proposition D est $U_3$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $u_2$.**
Avec $u_0 = 1$, $u_1 = 0$ et $u_{n+2} = 3u_{n+1} - 2u_n$ :
$$u_2 = 3u_1 - 2u_0 = 3 \times 0 - 2 \times 1 = -2.$$

**Étape 2 — Calculer $u_3$.**
$$u_3 = 3u_2 - 2u_1 = 3 \times (-2) - 2 \times 0 = -6.$$

**Étape 3 — Vérification par la matrice.**
Avec $A = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ : $U_1 = A U_0 = \begin{pmatrix} 0 \\ -2 \end{pmatrix}$ et $U_2 = A U_1 = \begin{pmatrix} -2 \\ -6 \end{pmatrix} = \begin{pmatrix} u_2 \\ u_3 \end{pmatrix}$. On retrouve bien $u_3 = -6$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{-6}$.`,
    r`**Étape 1 — Calculer $A U_n$.**
$$A U_n = \begin{pmatrix} 0 & 1 \\ 5 & -1 \end{pmatrix}\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ 5u_n - u_{n+1} \end{pmatrix}.$$

**Étape 2 — Identifier $U_{n+1}$.**
Comme $U_{n+1} = \begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix}$, on lit sur la deuxième ligne :
$$u_{n+2} = 5u_n - u_{n+1} = -u_{n+1} + 5u_n.$$
Ici $a = -1$ et $b = 5$ dans la forme $u_{n+2} = a u_{n+1} + b u_n$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A échange $a$ et $b$ : elle donnerait $u_{n+2} = 5u_{n+1} - u_n$. La proposition B met $+1$ au lieu de $-1$ devant $u_{n+1}$. La proposition D oublie le terme en $u_{n+1}$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $u_{n+2} = -u_{n+1} + 5u_n$ ».`,
    r`**Étape 1 — Calculer $u_2$.**
Avec $u_0 = 2$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + 2u_n$ :
$$u_2 = u_1 + 2u_0 = 1 + 2 \times 2 = 5.$$

**Étape 2 — Calculer $u_3$ puis $u_4$.**
$$u_3 = u_2 + 2u_1 = 5 + 2 \times 1 = 7, \qquad u_4 = u_3 + 2u_2 = 7 + 2 \times 5 = 17.$$

**Étape 3 — Vérification matricielle.**
Avec $A = \begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ : $U_1 = \begin{pmatrix} 1 \\ 5 \end{pmatrix}$, $U_2 = \begin{pmatrix} 5 \\ 7 \end{pmatrix}$ et $U_3 = \begin{pmatrix} 7 \\ 17 \end{pmatrix} = \begin{pmatrix} u_3 \\ u_4 \end{pmatrix}$. Donc $u_4 = 17$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{17}$.`,
    r`**Étape 1 — Se souvenir de l'ordre du produit.**
$U_n$ est une matrice colonne : pour calculer $U_{n+1} = A U_n$, la matrice $A$ multiplie $U_n$ à gauche. Le théorème du cours donne donc
$$U_n = A^n U_0.$$

**Étape 2 — Vérifier sur les premiers rangs.**
$U_1 = A U_0$, $U_2 = A U_1 = A(A U_0) = A^2 U_0$, et par récurrence $U_n = A^n U_0$ pour tout $n \in \mathbb{N}$. L'écriture $U_0 A^n$ n'a pas de sens pour une colonne.

**Étape 3 — Conclure.**
L'égalité $U_n = A^n U_0$ est bien vraie : c'est la multiplication à gauche par $A^n$.

> **Conclusion.** La réponse est « oui » : $U_n = A^n U_0$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Par définition de la suite, $U_1 = \begin{pmatrix} u_1 \\ u_2 \end{pmatrix} = \begin{pmatrix} u_1 \\ 3u_1 + 2u_0 \end{pmatrix} = A U_0$, donc la proposition A est vraie. Ensuite $U_2 = A U_1 = A^2 U_0$ : la proposition B est vraie.

**Étape 2 — Vérifier C.**
La relation $u_{n+2} = 3u_{n+1} + 2u_n$ écrite pour $n = 0$ donne $u_2 = 3u_1 + 2u_0$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
$U_n$ est une matrice colonne et $A^n$ une matrice carrée : $U_0 A^n$ n'est pas défini, et c'est $A^n U_0$ qui convient. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $U_1 = A U_0$ », la proposition B : « $U_2 = A^2 U_0$ » et la proposition C : « $u_2 = 3u_1 + 2u_0$ ».`,
    r`**Étape 1 — Calculer $A^4 = (A^2)^2$.**
On donne $A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$. Alors
$$A^4 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}.$$

**Étape 2 — Calculer $U_4 = A^4 U_0$.**
$$U_4 = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 5 \end{pmatrix}.$$
Donc $u_4 = 3$ et $u_5 = 5$.

**Étape 3 — Vérifier par la récurrence de Fibonacci.**
Les termes sont $u_0 = 0$, $u_1 = 1$, $u_2 = 1$, $u_3 = 2$, $u_4 = 3$, $u_5 = 5$ : on retrouve bien $u_4 = 3$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les premières puissances pour repérer la structure.**
Pour la suite de Fibonacci, $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$, $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ et
$$A^1 = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \qquad A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}.$$
Les premières colonnes sont $\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} u_0 \\ u_1 \end{pmatrix}$ et $\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} u_1 \\ u_2 \end{pmatrix}$.

**Étape 2 — Conjecturer et justifier.**
On conjecture que la première colonne de $A^n$ est $\begin{pmatrix} u_{n-1} \\ u_n \end{pmatrix}$. En effet, $U_{n-1} = A^{n-1}U_0$ est la deuxième colonne de $A^{n-1}$ et $A U_{n-1} = U_n$ : la première coordonnée de $U_n$ est la deuxième de $U_{n-1}$, et la seconde est la somme des deux, ce qui reproduit la récurrence de Fibonacci.

**Étape 3 — Choisir la proposition.**
Les éléments de la première colonne de $A^n$ sont donc $u_{n-1}$ et $u_n$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $u_{n-1}$ et $u_n$ ».`,
    r`**Étape 1 — Calculer $u_2$.**
Avec $u_0 = 1$, $u_1 = 3$ et $u_{n+2} = 2u_{n+1} - u_n$ :
$$u_2 = 2u_1 - u_0 = 2 \times 3 - 1 = 5.$$

**Étape 2 — Calculer $u_3$ puis $u_4$.**
$$u_3 = 2u_2 - u_1 = 2 \times 5 - 3 = 7, \qquad u_4 = 2u_3 - u_2 = 2 \times 7 - 5 = 9.$$

**Étape 3 — Remarque et vérification.**
Les termes $1, 3, 5, 7, 9$ forment une suite arithmétique de raison $2$ : on vérifie que $2(n+1)+1$ convient. Avec $A = \begin{pmatrix} 0 & 1 \\ -1 & 2 \end{pmatrix}$, on a $U_3 = \begin{pmatrix} 7 \\ 9 \end{pmatrix}$, donc $u_4 = 9$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{9}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On calcule
$$A U_n = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ b u_n + a u_{n+1} \end{pmatrix}.$$
La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Pour $a = 1$, $b = 1$, $u_0 = 0$ et $u_1 = 1$, on a $u_2 = 1$, $u_3 = 2$ et $u_4 = 3$. La proposition B est vraie.

**Étape 3 — Réfuter C et D.**
Par définition, $U_0 = \begin{pmatrix} u_0 \\ u_1 \end{pmatrix}$ et non $\begin{pmatrix} u_1 \\ u_2 \end{pmatrix}$ : la proposition C est fausse. Pour des vecteurs colonnes, la relation est $U_n = A^n U_0$ et non $U_0 A^n$, qui n'est pas défini : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A U_n = \begin{pmatrix} u_{n+1} \\ b u_n + a u_{n+1} \end{pmatrix}$ » et la proposition B : « si $a = 1$, $b = 1$, $u_0 = 0$ et $u_1 = 1$, alors $u_4 = 3$ ».`,
    r`**Étape 1 — Calculer $V_n B$.**
Par définition, $V_n = \begin{pmatrix} u_n & u_{n+1} \end{pmatrix}$. On calcule
$$V_n B = \begin{pmatrix} u_n & u_{n+1} \end{pmatrix}\begin{pmatrix} 0 & b \\ 1 & a \end{pmatrix} = \begin{pmatrix} 0 \times u_n + 1 \times u_{n+1} & b u_n + a u_{n+1} \end{pmatrix}.$$

**Étape 2 — Reconnaître $V_{n+1}$.**
La première coordonnée est $u_{n+1}$. La seconde est $b u_n + a u_{n+1} = a u_{n+1} + b u_n = u_{n+2}$ par la relation de récurrence. Donc
$$V_n B = \begin{pmatrix} u_{n+1} & u_{n+2} \end{pmatrix} = V_{n+1}.$$

**Étape 3 — Conclure sur l'ordre du produit.**
Pour des vecteurs lignes, la multiplication se fait à droite par la matrice adaptée $B$, et alors $V_n = V_0 B^n$. La réponse est donc « oui ».

> **Conclusion.** La réponse est « oui » : $V_{n+1} = V_n B$ et $V_n = V_0 B^n$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $u_0 = 1$, $u_1 = 1$ et $u_{n+2} = 2u_{n+1} + u_n$ :
$$u_2 = 2 \times 1 + 1 = 3, \qquad u_3 = 2 \times 3 + 1 = 7, \qquad u_4 = 2 \times 7 + 3 = 17.$$

**Étape 2 — Calculer $u_5$.**
$$u_5 = 2u_4 + u_3 = 2 \times 17 + 7 = 34 + 7 = 41.$$

**Étape 3 — Vérification matricielle.**
La matrice associée est $A = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$ et
$$U_n = A^n\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}.$$
On peut contrôler $U_4 = \begin{pmatrix} 17 \\ 41 \end{pmatrix}$ : la deuxième coordonnée vaut bien $u_5 = 41$.

> **Conclusion.** La valeur de $u_5$ est $\boxed{41}$.`,
    r`**Étape 1 — Identifier la récurrence.**
Avec $A U_n = \begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ 2u_n + u_{n+1} \end{pmatrix}$, on lit $u_{n+2} = u_{n+1} + 2u_n$.

**Étape 2 — Itérer la relation.**
$U_0 = \begin{pmatrix} u_0 \\ u_1 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, donc $u_0 = 1$ et $u_1 = 0$. Alors
$$u_2 = u_1 + 2u_0 = 2, \qquad u_3 = u_2 + 2u_1 = 2.$$

**Étape 3 — Calculer $u_4$.**
$$u_4 = u_3 + 2u_2 = 2 + 2 \times 2 = 6.$$
Vérification par la matrice : $U_1 = \begin{pmatrix} 0 \\ 2 \end{pmatrix}$, $U_2 = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$, $U_3 = \begin{pmatrix} 2 \\ 6 \end{pmatrix}$, donc $u_4 = 6$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Calculer les puissances de $A$.**
Pour $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ :
$$A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}, \quad A^3 = \begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}, \quad A^4 = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}.$$

**Étape 2 — Poursuivre jusqu'à $A^8$.**
$$A^5 = \begin{pmatrix} 3 & 5 \\ 5 & 8 \end{pmatrix}, \quad A^6 = \begin{pmatrix} 5 & 8 \\ 8 & 13 \end{pmatrix}, \quad A^7 = \begin{pmatrix} 8 & 13 \\ 13 & 21 \end{pmatrix}, \quad A^8 = \begin{pmatrix} 13 & 21 \\ 21 & 34 \end{pmatrix}.$$

**Étape 3 — Lire $u_8$.**
Comme $U_n = A^n U_0$ avec $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $U_n$ est la deuxième colonne de $A^n$. Ainsi $U_8 = \begin{pmatrix} 21 \\ 34 \end{pmatrix}$, donc $u_8 = 21$ et $u_9 = 34$. On peut aussi lire $u_8 = 21$ dans la première colonne de $A^8$, de la forme $\begin{pmatrix} u_7 \\ u_8 \end{pmatrix}$.

> **Conclusion.** La valeur de $u_8$ est $\boxed{21}$.`,
    r`**Étape 1 — Calculer les puissances de $A$.**
Pour $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ : $A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, $A^3 = \begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}$, $A^4 = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$. Donc $U_3 = A^3 U_0 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$ : la proposition A est vraie.

**Étape 2 — Vérifier B et C.**
La première colonne de $A^4$ est $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ : la proposition B est vraie. Ensuite $A^5 = \begin{pmatrix} 3 & 5 \\ 5 & 8 \end{pmatrix}$, donc $U_5 = A^5 U_0 = \begin{pmatrix} 5 \\ 8 \end{pmatrix}$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
$U_5 = \begin{pmatrix} u_5 \\ u_6 \end{pmatrix} = \begin{pmatrix} 5 \\ 8 \end{pmatrix}$, donc $u_6 = 8$ et non $13$. La proposition D est fausse ( $13$ est $u_7$ ).

> **Conclusion.** Les bonnes réponses sont la proposition A : « $U_3 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$ », la proposition B : « la première colonne de $A^4$ est $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ » et la proposition C : « $U_5 = \begin{pmatrix} 5 \\ 8 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer les termes successifs.**
Avec $u_0 = 2$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$ :
$$u_2 = 3, \quad u_3 = 4, \quad u_4 = 7, \quad u_5 = 11, \quad u_6 = 18.$$

**Étape 2 — Continuer jusqu'à $u_{10}$.**
$$u_7 = 29, \quad u_8 = 47, \quad u_9 = 76, \quad u_{10} = 123.$$
Chaque terme est la somme des deux précédents : $29 + 47 = 76$ et $47 + 76 = 123$.

**Étape 3 — Vérification matricielle.**
Avec $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$, on calcule $A^{10} = \begin{pmatrix} 34 & 55 \\ 55 & 89 \end{pmatrix}$ (en poursuivant la liste des puissances de Fibonacci). Alors
$$U_{10} = A^{10} U_0 = \begin{pmatrix} 34 \times 2 + 55 \times 1 \\ 55 \times 2 + 89 \times 1 \end{pmatrix} = \begin{pmatrix} 123 \\ 199 \end{pmatrix},$$
donc on retrouve bien $u_{10} = 123$.

> **Conclusion.** La valeur de $u_{10}$ est $\boxed{123}$.`,
  ],
  "exp-matrices-p6-s0": [
    r`**Étape 1 — Appliquer l'identité télescopique.**
Pour $A = 2I_2$ et $n = 4$, l'identité donne
$$(I_2 - A)(I_2 + A + A^2 + A^3) = I_2 - A^4.$$
Comme $A = 2I_2$, on a $A^4 = 2^4 I_2 = 16 I_2$.

**Étape 2 — Calculer le coefficient demandé.**
Ainsi $I_2 - A^4 = I_2 - 16 I_2 = -15 I_2$. Le coefficient en ligne 1, colonne 1 vaut donc $-15$. Vérification directe : $I_2 + A + A^2 + A^3 = (1 + 2 + 4 + 8)I_2 = 15 I_2$ et $I_2 - A = -I_2$, donc le produit vaut bien $-15 I_2$.

> **Conclusion.** Le coefficient demandé est $\boxed{-15}$.`,
    r`**Étape 1 — Développer le produit.**
En développant $(I_p - A)(I_p + A + \cdots + A^{n-1})$, on obtient
$$(I_p + A + \cdots + A^{n-1}) - (A + A^2 + \cdots + A^n).$$

**Étape 2 — Simplifier par télescopage.**
Les termes $A$, $A^2$, ..., $A^{n-1}$ apparaissent une fois avec le signe $+$ et une fois avec le signe $-$, donc se détruisent deux à deux. Il reste $I_p - A^n$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne $I_p + A^n$ (mauvais signe sur $A^n$), la proposition B donne $I_p - A^{n-1}$ (exposant faux) et la proposition C donne $A^n - I_p$, qui est l'opposé du bon résultat.

> **Conclusion.** La bonne réponse est la proposition D : « $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
Pour $n = 3$, on développe
$$(I_p - A)(I_p + A + A^2) = (I_p + A + A^2) - (A + A^2 + A^3).$$

**Étape 2 — Télescoper.**
Les termes $A$ et $A^2$ se détruisent deux à deux : il reste $I_p - A^3$. Ce calcul utilise seulement la distributivité et $A \times A = A^2$, $A \times A^2 = A^3$ ; il ne demande aucune hypothèse d'inversibilité sur $A$ ni sur $I_p - A$.

**Étape 3 — Conclure.**
L'égalité est donc vraie pour toute matrice carrée $A$.

> **Conclusion.** La réponse est « oui » : pour toute matrice carrée $A$, $(I_p - A)(I_p + A + A^2) = I_p - A^3$.`,
    r`**Étape 1 — Calculer les puissances de $A$.**
On a $A = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$, donc
$$A^2 = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$
Toutes les puissances $A^k$ pour $k \ge 2$ sont donc nulles.

**Étape 2 — Sommer les termes.**
Ainsi $I_2 + A + A^2 = I_2 + A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Le coefficient en ligne 1, colonne 2 vaut $2$. On peut aussi écrire $(I_2 - A)(I_2 + A + A^2) = I_2 - A^3 = I_2$, ce qui est cohérent avec $I_2 + A = (I_2 - A)^{-1}$.

> **Conclusion.** Le coefficient demandé est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $A^2$.**
Comme $A$ est diagonale, $A^2 = \begin{pmatrix} (1/2)^2 & 0 \\ 0 & (1/4)^2 \end{pmatrix} = \begin{pmatrix} 1/4 & 0 \\ 0 & 1/16 \end{pmatrix}$.

**Étape 2 — Additionner les trois termes.**
On additionne coefficient par coefficient :
$$S_3 = I_2 + A + A^2 = \begin{pmatrix} 1 + 1/2 + 1/4 & 0 \\ 0 & 1 + 1/4 + 1/16 \end{pmatrix} = \begin{pmatrix} 7/4 & 0 \\ 0 & 21/16 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 1 vaut $7/4 = 1{,}75$. On retrouve ce résultat par la somme géométrique scalaire $1 + \frac{1}{2} + \frac{1}{4} = \frac{1 - (1/2)^3}{1 - 1/2} = \frac{7}{4}$.

> **Conclusion.** Le coefficient demandé est $\boxed{1{,}75}$.`,
    r`**Étape 1 — Utiliser l'identité télescopique.**
Pour $n = 3$, $(I_2 - A)(I_2 + A + A^2) = I_2 - A^3$. Il suffit donc de calculer $A^3$.

**Étape 2 — Calculer $A^2$ puis $A^3$.**
On a $A^2 = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, puis $A^3 = A^2 A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Donc $I_2 - A^3 = \begin{pmatrix} 0 & -3 \\ 0 & 0 \end{pmatrix}$ : c'est la proposition A. La proposition B est l'opposé (erreur de signe), la proposition C correspond à $I_2 - A^2$ (exposant $2$ au lieu de $3$) et la proposition D a un coefficient diagonal $1$ erroné.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & -3 \\ 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
On a $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$, donc
$$A^2 = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 4 & 2 + 2 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 4 & 4 \\ 0 & 4 \end{pmatrix}.$$

**Étape 2 — Sommer $I_2$, $A$ et $A^2$.**
En additionnant terme à terme :
$$S_3 = I_2 + A + A^2 = \begin{pmatrix} 1 + 2 + 4 & 0 + 1 + 4 \\ 0 & 1 + 2 + 4 \end{pmatrix} = \begin{pmatrix} 7 & 5 \\ 0 & 7 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 vaut $5$.

**Étape 3 — Vérifier.**
On pouvait aussi écrire $A = 2I_2 + N$ avec $N^2 = 0$, d'où $A^k = 2^k I_2 + k 2^{k-1} N$ : le coefficient hors diagonale de $A^k$ vaut $k 2^{k-1}$, soit $0 + 1 + 4 = 5$ pour $k = 0, 1, 2$.

> **Conclusion.** Le coefficient demandé est $\boxed{5}$.`,
    r`**Étape 1 — Exprimer $V_n$.**
La relation $V_{n+1} = A V_n$ est celle d'une suite géométrique matricielle : par récurrence, $V_n = A^n V_0$. Ici $A$ est diagonale, donc
$$A^2 = \begin{pmatrix} 2^2 & 0 \\ 0 & 3^2 \end{pmatrix} = \begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}.$$

**Étape 2 — Calculer $V_2$.**
Ainsi
$$V_2 = A^2 V_0 = \begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 9 \end{pmatrix}.$$

**Étape 3 — Sommer les coefficients.**
La somme des deux coefficients de $V_2$ vaut $4 + 9 = 13$. On peut vérifier pas à pas : $V_1 = A V_0 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$, puis $V_2 = A V_1 = \begin{pmatrix} 4 \\ 9 \end{pmatrix}$.

> **Conclusion.** La somme demandée est $\boxed{13}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $n = 3$, l'identité télescopique s'écrit $(I_p - A)(I_p + A + A^2) = I_p - A^3$, vraie pour toute matrice carrée $A$ : A est vraie.

**Étape 2 — Vérifier B et D, réfuter C.**
Si $A = I_p$, chaque terme de la somme vaut $I_p$ et il y a $n$ termes : la somme vaut $n I_p$, donc B est vraie. Si $A = 0$, le produit vaut $(I_p - 0)(I_p + 0 + \cdots + 0) = I_p \times I_p = I_p$, donc D est vraie. Enfin C est fausse : le développement donne $I_p - A^n$, pas $I_p + A^n$.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour toute matrice carrée $A$, $(I_p - A)(I_p + A + A^2) = I_p - A^3$. », la proposition B : « Si $A = I_p$, alors $I_p + A + \cdots + A^{n-1} = n I_p$. » et la proposition D : « Si $A = 0$, alors $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p$. ».`,
    r`**Étape 1 — Utiliser l'identité télescopique.**
Pour $n = 3$, le produit vaut $I_2 - A^3$. Calculons $A^2$ et $A^3$ pour $A = 3I_2 + N$ avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2 = 0$.

**Étape 2 — Calculer $A^3$.**
Comme $I_2$ et $N$ commutent, la formule du binôme donne $A^3 = 27 I_2 + 3 \times 9 N = \begin{pmatrix} 27 & 27 \\ 0 & 27 \end{pmatrix}$. On vérifie : $A^2 = \begin{pmatrix} 9 & 6 \\ 0 & 9 \end{pmatrix}$ et $A^3 = A^2 A = \begin{pmatrix} 27 & 27 \\ 0 & 27 \end{pmatrix}$.

**Étape 3 — Lire le coefficient.**
Donc $I_2 - A^3 = \begin{pmatrix} -26 & -27 \\ 0 & -26 \end{pmatrix}$. Le coefficient en ligne 1, colonne 2 vaut $-27$.

> **Conclusion.** Le coefficient demandé est $\boxed{-27}$.`,
    r`**Étape 1 — Calculer directement $U_1$ puis $U_2$.**
On a $U_1 = A U_0 + B = B = \begin{pmatrix} 1 \\ 3/4 \end{pmatrix}$. Puis
$$U_2 = A U_1 + B = \begin{pmatrix} 1/2 \\ 3/16 \end{pmatrix} + \begin{pmatrix} 1 \\ 3/4 \end{pmatrix} = \begin{pmatrix} 3/2 \\ 15/16 \end{pmatrix}.$$

**Étape 2 — Contrôler par la méthode du point fixe.**
$I_2 - A = \operatorname{diag}(1/2, 3/4)$ est inversible, d'inverse $\operatorname{diag}(2, 4/3)$. Le point fixe est $U_* = (I_2 - A)^{-1}B = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$. Alors $U_2 = U_* + A^2(U_0 - U_*) = \begin{pmatrix} 2 \\ 1 \end{pmatrix} + \operatorname{diag}(1/4, 1/16)\begin{pmatrix} -2 \\ -1 \end{pmatrix} = \begin{pmatrix} 3/2 \\ 15/16 \end{pmatrix}$.

**Étape 3 — Sommer les coefficients.**
La somme vaut $\frac{3}{2} + \frac{15}{16} = \frac{24}{16} + \frac{15}{16} = \frac{39}{16} = 2{,}4375$.

> **Conclusion.** La somme demandée est $\boxed{2{,}4375}$.`,
    r`**Étape 1 — Calculer $A^k$.**
On vérifie par récurrence que $A^k = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$ pour tout $k \ge 0$ : c'est vrai pour $k = 0$, et en multipliant par $A$ on ajoute $2$ au coefficient $(1,2)$.

**Étape 2 — Sommer les puissances.**
Ainsi
$$S_n = \sum_{k=0}^{n-1} A^k = \begin{pmatrix} n & 2(0 + 1 + \cdots + (n-1)) \\ 0 & n \end{pmatrix} = \begin{pmatrix} n & n(n-1) \\ 0 & n \end{pmatrix}.$$
C'est la proposition C. La proposition A utilise la somme $n(n+1)/2$ (décalage d'indice), la proposition B oublie la somme des $k$ et la proposition D ajoute $1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} n & n(n-1) \\ 0 & n \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
L'identité télescopique est polynomiale : elle ne fait intervenir que des sommes et produits de puissances de $A$, donc elle reste vraie sans inversibilité. A est vraie. Pour B, $A^2 = 0$, donc $A^3 = 0$ et $(I_2 - A)(I_2 + A + A^2) = I_2 - A^3 = I_2$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
La formule de C isole la somme en multipliant par $(I_p - A)^{-1}$, ce qui suppose $I_p - A$ inversible : elle est fausse sans cette hypothèse. Pour D, $A^3 = 8 I_2$, donc $(I_2 - A)(I_2 + A + A^2) = I_2 - A^3 = I_2 - 8 I_2 = -7 I_2$ : D est vraie.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'identité $(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n$ est vraie même si $I_p - A$ n'est pas inversible. », la proposition B : « Pour $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $n = 3$, on a $(I_2 - A)(I_2 + A + A^2) = I_2$. » et la proposition D : « Pour $A = 2I_2$ et $n = 3$, on a $(I_2 - A)(I_2 + A + A^2) = -7I_2$. ».`,
    r`**Étape 1 — Reconnaître le comportement des puissances.**
On calcule $A^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$. Donc $A^{2k} = I_2$ et $A^{2k+1} = A$.

**Étape 2 — Regrouper les termes.**
Dans $S_{100} = \sum_{k=0}^{99} A^k$, il y a $50$ exposants pairs ($0, 2, \dots, 98$) et $50$ exposants impairs ($1, 3, \dots, 99$). Donc
$$S_{100} = 50 I_2 + 50 A = \begin{pmatrix} 50 & 50 \\ 50 & 50 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
La matrice $I_2 - A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$ n'est pas inversible (ses deux lignes sont opposées), ce qui explique qu'on ne peut pas diviser par $I_2 - A$ ici. Le coefficient en ligne 1, colonne 1 de $S_{100}$ vaut $50$.

> **Conclusion.** Le coefficient demandé est $\boxed{50}$.`,
    r`**Étape 1 — Calculer $I_2 - A$.**
On a
$$I_2 - A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} - \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer le déterminant.**
$\det(I_2 - A) = 0 \times 1 - (-1) \times 0 = 0$. La matrice $I_2 - A$ n'est donc pas inversible. On peut aussi le voir directement : sa première colonne est nulle (et la première ligne de $A$ est la ligne $(1, 1)$).

**Étape 3 — Interpréter.**
Comme $I_2 - A$ n'est pas inversible, on ne peut pas écrire $I_2 + A + \cdots + A^{n-1} = (I_2 - A)^{-1}(I_2 - A^n)$ ; l'identité télescopique $(I_2 - A)(I_2 + A + \cdots + A^{n-1}) = I_2 - A^n$ reste cependant vraie.

> **Conclusion.** La réponse est « non » : la matrice $I_2 - A = \begin{pmatrix} 0 & -1 \\ 0 & 1 \end{pmatrix}$ n'est pas inversible.`,
    r`**Étape 1 — Calculer $A^k$.**
On montre par récurrence que $A^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$ pour tout $k \ge 0$ : c'est vrai pour $k = 0$ ($A^0 = I_2$), et si $A^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$, alors $A^{k+1} = A^k A = \begin{pmatrix} 1 & k + 1 \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Sommer les coefficients $(1,2)$.**
Le coefficient en ligne 1, colonne 2 de $A^k$ vaut $k$. En sommant pour $k$ de $0$ à $n - 1$ :
$$S_n = \begin{pmatrix} n & \displaystyle\sum_{k=0}^{n-1} k \\ 0 & n \end{pmatrix} = \begin{pmatrix} n & \dfrac{n(n-1)}{2} \\ 0 & n \end{pmatrix}.$$

**Étape 3 — Conclure.**
Le coefficient demandé est donc $\frac{n(n-1)}{2}$, c'est-à-dire $n(n-1)/2$. Vérification pour $n = 4$ : $0 + 1 + 2 + 3 = 6 = 4 \times 3 / 2$.

> **Conclusion.** Le coefficient demandé est $\boxed{n(n-1)/2}$.`,
    r`**Étape 1 — Décomposer $A$ en $2I_2 + N$.**
Posons $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, de sorte que $A = 2I_2 + N$ et $N^2 = 0$. Comme $I_2$ et $N$ commutent, le binôme de Newton donne, pour tout $k \ge 0$ :
$$A^k = 2^k I_2 + k\,2^{k-1} N = \begin{pmatrix} 2^k & k 2^{k-1} \\ 0 & 2^k \end{pmatrix}.$$

**Étape 2 — Sommer les coefficients $(1,2)$.**
Le coefficient en ligne 1, colonne 2 de $A^k$ vaut $k 2^{k-1}$ (avec la convention $0 \times 2^{-1} = 0$ pour $k = 0$, cohérent avec $A^0 = I_2$). Pour $S_5 = \sum_{k=0}^{4} A^k$, on obtient
$$0 \times 2^{-1} + 1 \times 2^0 + 2 \times 2^1 + 3 \times 2^2 + 4 \times 2^3 = 0 + 1 + 4 + 12 + 32 = 49.$$

**Étape 3 — Vérifier.**
On peut contrôler avec la formule fermée $\sum_{k=0}^{n-1} k 2^{k-1} = 1 + (n - 2)2^{n-1}$ : pour $n = 5$, on trouve $1 + 3 \times 16 = 49$.

> **Conclusion.** Le coefficient demandé est $\boxed{49}$.`,
    r`**Étape 1 — Vérifier A.**
Si $A^m = 0$, alors $(I_p - A)(I_p + A + \cdots + A^{m-1}) = I_p - A^m = I_p$ : la matrice $I_p - A$ admet $I_p + A + \cdots + A^{m-1}$ pour inverse. A est vraie.

**Étape 2 — Vérifier B et D.**
Pour B, $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ vérifie $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, donc $(I_2 - A)(I_2 + A + A^2) = I_2 - A^3 = \begin{pmatrix} 0 & -6 \\ 0 & 0 \end{pmatrix}$ : B est vraie. Pour $n = 1$, la somme se réduit à $I_p$ et l'identité s'écrit $(I_p - A) I_p = I_p - A$ : D est vraie.

**Étape 3 — Réfuter C.**
Si $A = I_p$, alors $I_p - A = 0$ n'est pas inversible : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A^m = 0$ pour un entier $m \ge 1$, alors $I_p - A$ est inversible. », la proposition B : « Pour $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $n = 3$, on a $(I_2 - A)(I_2 + A + A^2) = \begin{pmatrix} 0 & -6 \\ 0 & 0 \end{pmatrix}$. » et la proposition D : « Pour $n = 1$, l'identité télescopique s'écrit $(I_p - A) \times I_p = I_p - A$. ».`,
    r`**Étape 1 — Chercher un point fixe.**
On cherche une matrice colonne $U_*$ telle que $U_* = A U_* + B$, soit $(I_2 - A)U_* = B$. Ici $I_2 - A = \begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible, mais le système $-y = 1$ et $0 = 0$ admet des solutions : par exemple $U_* = \begin{pmatrix} 0 \\ -1 \end{pmatrix}$. On vérifie : $A U_* + B = \begin{pmatrix} -1 \\ -1 \end{pmatrix} + \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ -1 \end{pmatrix} = U_*$.

**Étape 2 — Poser la suite géométrique matricielle.**
Alors $U_{n+1} - U_* = A(U_n - U_*)$, donc $V_n = U_n - U_*$ vérifie $V_n = A^n V_0$ avec $V_0 = U_0 - U_* = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Or $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$, donc $V_n = \begin{pmatrix} n \\ 1 \end{pmatrix}$.

**Étape 3 — Revenir à $U_n$.**
Ainsi $U_n = U_* + V_n = \begin{pmatrix} n \\ 0 \end{pmatrix}$. En particulier $U_{10} = \begin{pmatrix} 10 \\ 0 \end{pmatrix}$ ; on vérifie $U_1 = A U_0 + B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

> **Conclusion.** La première coordonnée de $U_{10}$ est $\boxed{10}$.`,
    r`**Étape 1 — Identifier ce que dit l'identité télescopique.**
Pour toute matrice carrée $A$ et tout $n \ge 1$, le développement donne
$$(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n.$$
Comme $A$ commute avec toute puissance de $A$ et avec $I_p$, ce produit est aussi égal à $(I_p + A + \cdots + A^{n-1})(I_p - A)$. Aucune inversibilité n'est nécessaire : c'est une identité polynomiale.

**Étape 2 — Éliminer les autres propositions.**
A est fausse car l'identité ne demande pas que $I_p - A$ soit inversible. C est fausse : la division par $I_p - A$ exige précisément que $I_p - A$ soit inversible (par exemple $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ donne $I_2 - A$ non inversible). D est fausse : $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ n'est pas diagonale et l'identité vaut pourtant.

**Étape 3 — Conclure.**
La seule proposition vraie est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(I_p - A)(I_p + A + \cdots + A^{n-1}) = (I_p + A + \cdots + A^{n-1})(I_p - A)$. ».`,
  ],
  "exp-matrices-p6-s1": [
    r`**Étape 1 — Calculer les puissances de $A$.**
Comme $A$ est diagonale, $A^k = \operatorname{diag}\big((1/2)^k, (1/3)^k\big)$ pour tout $k \ge 0$. En particulier $A = \operatorname{diag}(1/2, 1/3)$, $A^2 = \operatorname{diag}(1/4, 1/9)$ et $A^3 = \operatorname{diag}(1/8, 1/27)$.

**Étape 2 — Sommer les coefficients de la première ligne.**
Le coefficient en ligne 1, colonne 1 de $S_4$ est la somme des coefficients diagonaux correspondants :
$$1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} = \frac{8 + 4 + 2 + 1}{8} = \frac{15}{8} = 1{,}875.$$

**Étape 3 — Vérifier avec le corollaire.**
$I_2 - A$ est diagonale de coefficients $1/2$ et $2/3$, donc inversible. La somme géométrique scalaire donne $\frac{1 - (1/2)^4}{1 - 1/2} = 2\left(1 - \frac{1}{16}\right) = \frac{15}{8}$, ce qui confirme le résultat.

> **Conclusion.** Le coefficient demandé est $\boxed{1.875}$.`,
    r`**Étape 1 — Écrire l'identité télescopique.**
Pour toute matrice carrée $A$ et tout $n \ge 1$, on a
$$(I_p - A)(I_p + A + \cdots + A^{n-1}) = I_p - A^n.$$

**Étape 2 — Multiplier par l'inverse.**
Comme $I_p - A$ est inversible par hypothèse, on multiplie à gauche par $(I_p - A)^{-1}$ :
$$I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n).$$
C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A donne $I_p + A^n$ (signe faux devant $A^n$) ; B inverse le mauvais facteur, $(I_p - A^n)^{-1}$, qui n'est pas garanti par l'hypothèse ; D utilise $A - I_p = -(I_p - A)$, ce qui introduit un signe parasite.

> **Conclusion.** La bonne réponse est la proposition C : « $(I_p - A)^{-1}(I_p - A^n)$ ».`,
    r`**Étape 1 — Calculer les puissances de $A$.**
On a $A = 2I_2$, donc $A^2 = 4I_2$ et $A^3 = 8I_2$. Les puissances de $A$ sont donc des matrices diagonales proportionnelles à $I_2$.

**Étape 2 — Sommer les trois termes.**
$$S_3 = I_2 + A + A^2 = I_2 + 2I_2 + 4I_2 = (1 + 2 + 4)I_2 = 7I_2 = \begin{pmatrix} 7 & 0 \\ 0 & 7 \end{pmatrix}.$$
Tous les coefficients diagonaux valent $7$.

**Étape 3 — Contrôler par le corollaire.**
$I_2 - A = -I_2$ est inversible et son inverse est $-I_2$. On obtient $(I_2 - A)^{-1}(I_2 - A^3) = (-I_2)(I_2 - 8I_2) = (-I_2)(-7I_2) = 7I_2$, ce qui est cohérent.

> **Conclusion.** Le coefficient situé en ligne 2, colonne 2 vaut $\boxed{7}$.`,
    r`**Étape 1 — Calculer $I_2 - A$.**
On soustrait $A$ de la matrice identité :
$$I_2 - A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} - \begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -5 \\ 0 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer le déterminant.**
Pour une matrice $2 \times 2$, $\det(I_2 - A) = 0 \times 0 - (-5) \times 0 = 0$. La matrice $I_2 - A$ n'est donc pas inversible (sa première ligne est nulle).

**Étape 3 — Interpréter.**
Le corollaire ne s'applique pas ici : on ne peut pas écrire $I_2 + A + \cdots + A^{n-1} = (I_2 - A)^{-1}(I_2 - A^n)$. En revanche l'identité télescopique $(I_2 - A)(I_2 + A + \cdots + A^{n-1}) = I_2 - A^n$ reste vraie.

> **Conclusion.** La réponse est « non » : la matrice $I_2 - A = \begin{pmatrix} 0 & -5 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible.`,
    r`**Étape 1 — Calculer les puissances de $A$.**
Ici $A = \frac{1}{2} I_2$, donc $A^2 = \frac{1}{4} I_2$. Chaque puissance est un multiple scalaire de $I_2$.

**Étape 2 — Sommer les trois termes.**
$$I_2 + A + A^2 = I_2 + \frac{1}{2} I_2 + \frac{1}{4} I_2 = \left(1 + \frac{1}{2} + \frac{1}{4}\right) I_2 = \frac{7}{4} I_2 = \begin{pmatrix} 7/4 & 0 \\ 0 & 7/4 \end{pmatrix}.$$
C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A correspond à $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} = \frac{7}{8}$ (décalage d'exposant) ; C vaut $\frac{3}{2}$, ce qui oublie le terme $A^2$ ; D vaut $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$ (erreur de mise au carré).

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix} 7/4 & 0 \\ 0 & 7/4 \end{pmatrix}$ ».`,
    r`**Étape 1 — Reconnaître une matrice unipotente.**
On écrit $A = I_2 + 3N$ avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Comme $N^2 = 0$ et que $I_2$ et $N$ commutent, la formule du binôme donne, pour tout $k \ge 0$,
$$A^k = I_2 + 3k\,N = \begin{pmatrix} 1 & 3k \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Sommer les quatre puissances.**
Le coefficient en ligne 1, colonne 2 de $A^k$ vaut $3k$. Pour $S_4 = A^0 + A^1 + A^2 + A^3$, on somme pour $k$ de $0$ à $3$ :
$$3(0 + 1 + 2 + 3) = 3 \times 6 = 18.$$

**Étape 3 — Remarque sur l'inversibilité.**
Ici $I_2 - A = \begin{pmatrix} 0 & -3 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible : le corollaire ne s'applique pas et il fallait calculer la somme directement à partir de l'expression de $A^k$.

> **Conclusion.** Le coefficient demandé est $\boxed{18}$.`,
    r`**Étape 1 — Calculer $A^2$.**
$A$ est diagonale, donc $A^2 = \operatorname{diag}\big((1/2)^2, 2^2\big) = \operatorname{diag}(1/4, 4)$.

**Étape 2 — Calculer la somme $S_3$.**
On additionne coefficient par coefficient :
$$S_3 = I_2 + A + A^2 = \begin{pmatrix} 1 + 1/2 + 1/4 & 0 \\ 0 & 1 + 2 + 4 \end{pmatrix} = \begin{pmatrix} 7/4 & 0 \\ 0 & 7 \end{pmatrix}.$$

**Étape 3 — Calculer le déterminant.**
Pour une matrice diagonale, le déterminant est le produit des coefficients diagonaux :
$$\det(S_3) = \frac{7}{4} \times 7 = \frac{49}{4} = 12{,}25.$$
On vérifie que $I_2 - A = \operatorname{diag}(1/2, -1)$ est inversible, donc le corollaire s'applique bien.

> **Conclusion.** Le déterminant vaut $\boxed{12.25}$.`,
    r`**Étape 1 — Chercher le point fixe.**
$I_2 - A = \frac{1}{2} I_2$ est inversible, d'inverse $2I_2$. Le point fixe est
$$U_* = (I_2 - A)^{-1}B = 2I_2\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}.$$

**Étape 2 — Appliquer la formule de la suite affine.**
On a $U_n = U_* + A^n(U_0 - U_*)$. Ici $U_0 - U_* = \begin{pmatrix} -2 \\ -2 \end{pmatrix}$ et $A^n = \frac{1}{2^n} I_2$, donc
$$U_2 = \begin{pmatrix} 2 \\ 2 \end{pmatrix} + \frac{1}{4}\begin{pmatrix} -2 \\ -2 \end{pmatrix} = \begin{pmatrix} 3/2 \\ 3/2 \end{pmatrix}.$$
C'est la proposition C.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Directement : $U_1 = A U_0 + B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ (proposition A) puis $U_2 = A U_1 + B = \begin{pmatrix} 3/2 \\ 3/2 \end{pmatrix}$. La proposition B est $U_3$ et D est le point fixe $U_*$, pas $U_2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 3/2 \\ 3/2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est exactement le corollaire : si $I_p - A$ est inversible, on multiplie l'identité télescopique par $(I_p - A)^{-1}$ à gauche et on obtient $I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$. A est vraie.

**Étape 2 — Vérifier C et D.**
Pour C, $A^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$, donc $I_2 + A + A^2 = \begin{pmatrix} 1+1+1 & 0+1+2 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 3 & 6 \\ 0 & 3 \end{pmatrix}$ : C est vraie. Pour D, $1 + \frac{1}{2} + \frac{1}{4} = \frac{7}{4}$ et chaque puissance de $A$ est un multiple de $I_2$, donc la somme vaut $\frac{7}{4} I_2$ : D est vraie.

**Étape 3 — Réfuter B.**
La somme $I_p + A + \cdots + A^{n-1}$ est une somme finie de puissances de $A$, toujours définie, même si $I_p - A$ n'est pas inversible. Par exemple $A = \operatorname{diag}(2, 1)$ donne $I_2 - A = \operatorname{diag}(-1, 0)$ non inversible, mais $I_2 + A + A^2 = \operatorname{diag}(7, 3)$ existe. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $I_p - A$ est inversible, alors $I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$. », la proposition C : « Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $n = 3$, on a $I_2 + A + A^2 = \begin{pmatrix} 3 & 6 \\ 0 & 3 \end{pmatrix}$. » et la proposition D : « Pour $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/2 \end{pmatrix}$, on a $I_2 + A + A^2 = \frac{7}{4} I_2$. ».`,
    r`**Étape 1 — Utiliser l'identité télescopique.**
Pour $n = 2$, l'identité s'écrit
$$(I_p - A)(I_p + A) = I_p - A^2.$$

**Étape 2 — Simplifier avec l'hypothèse.**
Comme $A^2 = 0$, le membre de droite vaut $I_p - 0 = I_p$. Ainsi $(I_p - A)(I_p + A) = I_p$. Par commutativité du produit (les deux facteurs sont des polynômes en $A$), on a aussi $(I_p + A)(I_p - A) = I_p$.

**Étape 3 — Conclure.**
La matrice $I_p - A$ admet donc $I_p + A$ pour inverse : elle est inversible. L'hypothèse $A \neq 0$ n'est pas nécessaire pour cette conclusion (elle sert seulement à exclure le cas trivial $A = 0$).

> **Conclusion.** La réponse est « oui » : si $A^2 = 0$, alors $I_p - A$ est inversible, d'inverse $I_p + A$.`,
    r`**Étape 1 — Calculer le point fixe.**
On a $I_2 - A = \begin{pmatrix} 1/2 & -1/2 \\ 0 & 1/2 \end{pmatrix}$, de déterminant $1/4 \neq 0$, donc inversible. Son inverse est
$$(I_2 - A)^{-1} = \begin{pmatrix} 2 & 2 \\ 0 & 2 \end{pmatrix}.$$
Le point fixe est $U_* = (I_2 - A)^{-1}B = \begin{pmatrix} 4 \\ 2 \end{pmatrix}$.

**Étape 2 — Calculer $U_1$ et $U_2$.**
$U_1 = A U_0 + B = B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, puis
$$U_2 = A U_1 + B = \begin{pmatrix} 1/2 + 1/2 \\ 1/2 \end{pmatrix} + \begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 3/2 \end{pmatrix}.$$

**Étape 3 — Calculer $U_3$ et sommer.**
$$U_3 = A U_2 + B = \begin{pmatrix} 1 + 3/4 \\ 3/4 \end{pmatrix} + \begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 11/4 \\ 7/4 \end{pmatrix}.$$
La somme des deux coefficients vaut $\frac{11}{4} + \frac{7}{4} = \frac{18}{4} = \frac{9}{2} = 4{,}5$. On peut aussi vérifier avec $A^n(U_0 - U_*)$ : $A^n = \begin{pmatrix} 2^{-n} & n 2^{-n} \\ 0 & 2^{-n} \end{pmatrix}$ et pour $n = 3$ on retrouve le même $U_3$.

> **Conclusion.** La somme demandée est $\boxed{4.5}$.`,
    r`**Étape 1 — Calculer les premières puissances.**
On a
$$A^2 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I_2.$$
Puis $A^3 = A^2 A = -A$ et $A^4 = A^2 A^2 = I_2$. Les puissances de $A$ sont donc périodiques de période $4$.

**Étape 2 — Regrouper les termes par blocs de quatre.**
Pour tout $k \ge 0$,
$$A^k + A^{k+1} + A^{k+2} + A^{k+3} = A^k(I_2 + A + A^2 + A^3) = A^k(I_2 + A - I_2 - A) = 0.$$
Or $2026 = 4 \times 506 + 2$. Les $2024$ premiers termes se regroupent en $506$ blocs nuls, et il reste
$$S_{2026} = I_2 + A = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient en ligne 1, colonne 2 de $S_{2026}$ vaut $-1$. On peut aussi vérifier par le corollaire : $I_2 - A$ est inversible de déterminant $2$, et $A^{2026} = A^{4 \times 506 + 2} = A^2 = -I_2$, donc $S_{2026} = (I_2 - A)^{-1}(2I_2) = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$.

> **Conclusion.** Le coefficient demandé est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $I_p - A$ est inversible, le corollaire donne $I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n)$. Or $S_n = I_p + A + \cdots + A^{n-1}$ est un polynôme en $A$, donc il commute avec $A$ et avec $I_p - A$. On en déduit $(I_p - A^n)(I_p - A)^{-1} = (I_p - A)S_n(I_p - A)^{-1} = S_n$, donc les deux produits sont égaux. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
Pour B, $I_2 - A = \operatorname{diag}(-1, 0)$ n'est pas inversible (déterminant nul), mais $I_2 + A + A^2 = \operatorname{diag}(1+2+4, 1+1+1) = \operatorname{diag}(7, 3)$ est parfaitement définie : B est vraie. C est fausse : avec $A = I_p$, on a $I_p - A = 0$, qui n'est pas inversible.

**Étape 3 — Réfuter D.**
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $I_2 - A = \begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible : l'expression $(I_2 - A)^{-1}(I_2 - A^2)$ n'a pas de sens. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $I_p - A$ est inversible, alors $(I_p - A)^{-1}(I_p - A^n) = (I_p - A^n)(I_p - A)^{-1}$. » et la proposition B : « Pour $A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, la matrice $I_2 - A$ n'est pas inversible et pourtant $I_2 + A + A^2$ est bien définie. ».`,
    r`**Étape 1 — Écrire $A$ comme $\frac{1}{2}I_2$ plus une matrice nilpotente.**
Posons $N = \begin{pmatrix} 0 & 1/4 \\ 0 & 0 \end{pmatrix}$, de sorte que $A = \frac{1}{2}I_2 + N$ et $N^2 = 0$. Comme $I_2$ et $N$ commutent, pour tout $k \ge 0$,
$$A^k = \left(\frac{1}{2}\right)^k I_2 + k\left(\frac{1}{2}\right)^{k-1} N.$$

**Étape 2 — Sommer les coefficients $(1,2)$.**
Le coefficient en ligne 1, colonne 2 de $A^k$ vaut $k\left(\frac{1}{2}\right)^{k-1} \times \frac{1}{4} = \frac{k}{2^{k+1}}$. Pour $S_3 = A^0 + A^1 + A^2$ :
$$k = 0 : 0, \qquad k = 1 : \frac{1}{4}, \qquad k = 2 : \frac{2}{8} = \frac{1}{4}.$$
La somme vaut $0 + \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$.

**Étape 3 — Vérifier par le corollaire.**
$I_2 - A = \begin{pmatrix} 1/2 & -1/4 \\ 0 & 1/2 \end{pmatrix}$ est inversible, d'inverse $\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. On calcule $A^3$ de coefficient $(1,2)$ égal à $\frac{3}{16}$, puis $(I_2 - A)^{-1}(I_2 - A^3)$ redonne bien $\frac{1}{2}$ en position $(1,2)$.

> **Conclusion.** Le coefficient demandé est $\boxed{0.5}$.`,
    r`**Étape 1 — Identifier les coefficients de $S_n$.**
Comme $A$ est diagonale, le coefficient en ligne 1, colonne 1 de $A^k$ vaut $\left(\frac{1}{2}\right)^k$. Le coefficient demandé est donc la somme géométrique
$$c_n = \sum_{k=0}^{n-1} \left(\frac{1}{2}\right)^k.$$

**Étape 2 — Appliquer la formule de la somme géométrique.**
La raison est $q = \frac{1}{2} \neq 1$, donc
$$c_n = \frac{1 - (1/2)^n}{1 - 1/2} = 2\left(1 - \frac{1}{2^n}\right) = 2 - \frac{2}{2^n} = 2 - 2^{1-n}.$$
On peut aussi retrouver ce résultat par le corollaire : $I_2 - A$ est inversible et $c_n$ est le coefficient $(1,1)$ de $(I_2 - A)^{-1}(I_2 - A^n) = \operatorname{diag}\big(2(1 - 2^{-n}), \frac{3}{2}(1 - 3^{-n})\big)$.

**Étape 3 — Vérifier pour $n = 2$.**
La somme vaut $1 + \frac{1}{2} = \frac{3}{2}$ et la formule donne $2 - 2^{-1} = \frac{3}{2}$. Pour $n = 3$ : $1 + \frac{1}{2} + \frac{1}{4} = \frac{7}{4} = 2 - 2^{-2}$.

> **Conclusion.** Le coefficient demandé est $\boxed{2 - 2^{1-n}}$, c'est-à-dire 2-2^(1-n).`,
    r`**Étape 1 — Calculer $I_2 - A$ et son inverse.**
On a $I_2 - A = \begin{pmatrix} 1/2 & -1 \\ 0 & 1/2 \end{pmatrix}$, de déterminant $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4} \neq 0$. Son inverse est
$$(I_2 - A)^{-1} = \begin{pmatrix} 2 & 4 \\ 0 & 2 \end{pmatrix}.$$
Vérification : $\begin{pmatrix} 1/2 & -1 \\ 0 & 1/2 \end{pmatrix}\begin{pmatrix} 2 & 4 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 2 - 2 \\ 0 & 1 \end{pmatrix} = I_2$.

**Étape 2 — Calculer $A^4$.**
On écrit $A = \frac{1}{2}I_2 + N$ avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $N^2 = 0$. Donc $A^k = \begin{pmatrix} 2^{-k} & k 2^{1-k} \\ 0 & 2^{-k} \end{pmatrix}$, et pour $k = 4$ :
$$A^4 = \begin{pmatrix} 1/16 & 4/8 \\ 0 & 1/16 \end{pmatrix} = \begin{pmatrix} 1/16 & 1/2 \\ 0 & 1/16 \end{pmatrix}.$$

**Étape 3 — Multiplier par le corollaire.**
$$S_4 = (I_2 - A)^{-1}(I_2 - A^4) = \begin{pmatrix} 2 & 4 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 15/16 & -1/2 \\ 0 & 15/16 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 vaut $2 \times \left(-\frac{1}{2}\right) + 4 \times \frac{15}{16} = -1 + \frac{15}{4} = \frac{11}{4} = 2{,}75$. On vérifie directement : $0 + 1 + 1 + \frac{3}{4} = \frac{11}{4}$.

> **Conclusion.** Le coefficient demandé est $\boxed{2.75}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $I_p - A$ est inversible, on pose $U_* = (I_p - A)^{-1}B$, alors $(I_p - A)U_* = B$, soit $U_* = A U_* + B$. En soustrayant cette égalité à $U_{n+1} = A U_n + B$, on obtient $U_{n+1} - U_* = A(U_n - U_*)$, donc par récurrence $U_n - U_* = A^n(U_0 - U_*)$. A est vraie.

**Étape 2 — Réfuter B et D.**
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, un point fixe vérifie $(I_2 - A)U_* = B$, soit $\begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. La première équation donne $-y = 1$, donc $y = -1$, et $x$ est libre : par exemple $U_* = \begin{pmatrix} 0 \\ -1 \end{pmatrix}$ est un point fixe. B est fausse, et cet exemple montre aussi que D est fausse : $I_2 - A$ n'est pas inversible mais un point fixe existe pourtant.

**Étape 3 — Vérifier C.**
Pour $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, on a $A^2 = 0$, donc $(I_2 - A)(I_2 + A) = I_2 - A^2 = I_2$. Ainsi $I_2 - A$ est inversible d'inverse $I_2 + A$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $I_p - A$ est inversible, la suite $U_{n+1} = A U_n + B$ vérifie $U_n = U_* + A^n(U_0 - U_*)$ avec $U_* = (I_p - A)^{-1}B$. » et la proposition C : « Pour $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, on a $(I_2 - A)^{-1} = I_2 + A$. ».`,
    r`**Étape 1 — Calculer $A^2$.**
$A$ est diagonale, donc $A^2 = \operatorname{diag}\big(2^2, (-1/2)^2\big) = \operatorname{diag}(4, 1/4)$.

**Étape 2 — Sommer les trois termes.**
$$S_3 = I_2 + A + A^2 = \operatorname{diag}\left(1 + 2 + 4,\; 1 - \frac{1}{2} + \frac{1}{4}\right) = \operatorname{diag}\left(7,\; \frac{3}{4}\right).$$

**Étape 3 — Calculer le déterminant.**
Le déterminant d'une matrice diagonale est le produit de ses coefficients diagonaux :
$$\det(S_3) = 7 \times \frac{3}{4} = \frac{21}{4} = 5{,}25.$$
Remarquons que $I_2 - A = \operatorname{diag}(-1, 3/2)$ est inversible (déterminant $-3/2$), donc le corollaire s'applique et redonne $S_3$.

> **Conclusion.** Le déterminant vaut $\boxed{5.25}$.`,
    r`**Étape 1 — Calculer $U_1$ puis $U_2$ directement.**
Comme $U_0 = 0$, on a $U_1 = A U_0 + B = B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Puis
$$U_2 = A U_1 + B = \begin{pmatrix} 1/2 \times 1 + 1 \times 1 \\ 1/3 \times 1 \end{pmatrix} + \begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 5/2 \\ 4/3 \end{pmatrix}.$$
La première coordonnée de $U_2$ est donc $\frac{5}{2} = 2{,}5$.

**Étape 2 — Contrôler par la méthode du point fixe.**
$I_2 - A = \begin{pmatrix} 1/2 & -1 \\ 0 & 2/3 \end{pmatrix}$ a pour déterminant $\frac{1}{3} \neq 0$ ; son inverse est $\begin{pmatrix} 2 & 3 \\ 0 & 3/2 \end{pmatrix}$. Le point fixe est $U_* = (I_2 - A)^{-1}B = \begin{pmatrix} 5 \\ 3/2 \end{pmatrix}$.

**Étape 3 — Retrouver $U_2$ par la formule.**
On a $A^2 = \begin{pmatrix} 1/4 & 1/2 + 1/3 \\ 0 & 1/9 \end{pmatrix} = \begin{pmatrix} 1/4 & 5/6 \\ 0 & 1/9 \end{pmatrix}$, donc $A^2 U_* = \begin{pmatrix} 5/4 + 5/4 \\ 1/6 \end{pmatrix} = \begin{pmatrix} 5/2 \\ 1/6 \end{pmatrix}$. Ainsi $U_2 = U_* - A^2 U_* = \begin{pmatrix} 5 - 5/2 \\ 3/2 - 1/6 \end{pmatrix} = \begin{pmatrix} 5/2 \\ 4/3 \end{pmatrix}$, ce qui confirme le calcul.

> **Conclusion.** La première coordonnée de $U_2$ est $\boxed{2.5}$.`,
    r`**Étape 1 — Rappeler le corollaire.**
Le corollaire du cours énonce : si la matrice $I_p - A$ est inversible, alors
$$I_p + A + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n).$$
L'hypothèse est donc l'inversibilité de $I_p - A$.

**Étape 2 — Éliminer les autres conditions.**
B ne convient pas : $A$ peut être inversible sans que $I_p - A$ le soit, par exemple $A = I_p$ est inversible mais $I_p - A = 0$. C ne convient pas : avec $A = \operatorname{diag}(1, 0)$, $I_2 + A = \operatorname{diag}(2, 1)$ est inversible alors que $I_2 - A = \operatorname{diag}(0, 1)$ ne l'est pas. D ne convient pas : $A = I_p$ est symétrique et $I_p - A = 0$ n'est pas inversible.

**Étape 3 — Conclure.**
Seule la condition A, $I_p - A$ inversible, est l'hypothèse du corollaire.

> **Conclusion.** La bonne réponse est la proposition A : « $I_p - A$ est inversible ».`,
  ],
  "exp-matrices-p8-s0": [
    r`**Étape 1 — Identifier coefficients et second membre.**
Le système $\begin{cases} 3x-2y=5 \\ x+4y=1 \end{cases}$ a pour matrice des coefficients $A=\begin{pmatrix} 3 & -2 \\ 1 & 4 \end{pmatrix}$, pour matrice des inconnues $X=\begin{pmatrix} x \\ y \end{pmatrix}$ et pour second membre $B=\begin{pmatrix} 5 \\ 1 \end{pmatrix}$.

**Étape 2 — Écrire $AX=B$.**
Le produit ligne par ligne donne $AX=\begin{pmatrix} 3x-2y \\ x+4y \end{pmatrix}$, donc l'équation $AX=B$ redonne exactement les deux équations du système.

**Étape 3 — Écarter les distracteurs.**
A transpose la matrice des coefficients ; B écrit $AB=X$ au lieu de $AX=B$ ; D échange les deux coefficients de $B$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 3 & -2 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}=\begin{pmatrix} 5 \\ 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire le produit $AX$.**
On a $AX=\begin{pmatrix} 2\times 4+1\times 1 \\ 1\times 4+3\times 1 \end{pmatrix}=\begin{pmatrix} 4+1 \\ 4+3 \end{pmatrix}=\begin{pmatrix} 5 \\ 7 \end{pmatrix}$.

**Étape 2 — Lire la deuxième coordonnée.**
Ligne 1 : $2\times 4+1\times 1=8+1=9$. Ligne 2 : $1\times 4+3\times 1=4+3=7$.

**Étape 3 — Conclure.**
La matrice colonne obtenue est $\begin{pmatrix} 9 \\ 7 \end{pmatrix}$. Sa deuxième coordonnée vaut $7$.

> **Conclusion.** La deuxième coordonnée de $AX$ est $\boxed{7}$.`,
    r`**Étape 1 — Calculer le produit $AX$.**
Avec $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $X=\begin{pmatrix} x \\ y \end{pmatrix}$, on obtient $AX=\begin{pmatrix} 1\times x+2\times y \\ 3\times x+4\times y \end{pmatrix}=\begin{pmatrix} x+2y \\ 3x+4y \end{pmatrix}$.

**Étape 2 — Égaler à $B$.**
L'égalité $AX=B$ avec $B=\begin{pmatrix} 5 \\ 6 \end{pmatrix}$ signifie donc $x+2y=5$ et $3x+4y=6$, c'est-à-dire le système proposé en A.

**Étape 3 — Écarter les autres propositions.**
B mélange les lignes de $A$ ; C échange les seconds membres $5$ et $6$ ; D oublie les coefficients $2$ et $3,4$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{cases} x+2y=5 \\ 3x+4y=6 \end{cases}$ ».`,
    r`**Étape 1 — Rappeler le théorème du cours.**
Si $A$ est une matrice carrée inversible, le système $AX=B$ admet une unique solution, donnée par $X=A^{-1}B$.

**Étape 2 — Justifier l'existence et l'unicité.**
En posant $X_0=A^{-1}B$, on a $AX_0=A(A^{-1}B)=(AA^{-1})B=IB=B$. Si $AX=B$, en multipliant à gauche par $A^{-1}$ on obtient $X=A^{-1}AX=A^{-1}B=X_0$.

**Étape 3 — Conclure.**
Il existe donc exactement une matrice colonne $X$ solution du système.

> **Conclusion.** La réponse est « une seule ».`,
    r`**Étape 1 — Éliminer une inconnue.**
On soustrait la deuxième équation de la première : $(3x+y)-(2x+y)=5-3$, soit $x=2$.

**Étape 2 — Calculer $y$.**
En reportant $x=2$ dans $2x+y=3$, on obtient $4+y=3$, donc $y=-1$.

**Étape 3 — Vérifier.**
Dans la première équation : $3\times 2+(-1)=6-1=5$. Dans la deuxième : $2\times 2+(-1)=4-1=3$. La solution est bien $(2\,;\,-1)$.

> **Conclusion.** L'ordonnée de la solution vaut $\boxed{-1}$.`,
    r`**Étape 1 — Appliquer $X=A^{-1}B$.**
Comme $A$ est inversible, la solution du système est
$$X=A^{-1}B=\begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 8 \\ 5 \end{pmatrix}=\begin{pmatrix} 2\times 8-3\times 5 \\ -8+2\times 5 \end{pmatrix}=\begin{pmatrix} 1 \\ 2 \end{pmatrix}.$$

**Étape 2 — Vérifier dans le système.**
On contrôle $AX=\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix}=\begin{pmatrix} 2+6 \\ 1+4 \end{pmatrix}=\begin{pmatrix} 8 \\ 5 \end{pmatrix}=B$.

**Étape 3 — Écarter les autres propositions.**
A $(2\,;\,1)$ donne $AX=(7\,;\,4)$ ; B $(1\,;\,-2)$ donne $(-4\,;\,-3)$ ; C $(-1\,;\,2)$ donne $(4\,;\,3)$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(1\,;\,2)$ ».`,
    r`**Étape 1 — Résoudre le système.**
De la première équation $2x-y=1$ on tire $y=2x-1$. En reportant dans la deuxième : $x+3(2x-1)=11$, soit $7x-3=11$, donc $7x=14$ et $x=2$.

**Étape 2 — Trouver $y$.**
Alors $y=2\times 2-1=3$. La solution est $(x\,;\,y)=(2\,;\,3)$.

**Étape 3 — Calculer $x+y$ et vérifier.**
On a $x+y=2+3=5$. Vérification : $2\times 2-3=1$ et $2+3\times 3=11$.

> **Conclusion.** On obtient $x+y=\boxed{5}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} t & 1 \\ 1 & t \end{pmatrix}$, on a $\det A=t\times t-1\times 1=t^2-1=(t-1)(t+1)$.

**Étape 2 — Chercher les valeurs interdites.**
La matrice $A$ n'est pas inversible si et seulement si $\det A=0$, c'est-à-dire $t=1$ ou $t=-1$.

**Étape 3 — Tenir compte de l'hypothèse.**
L'énoncé suppose $t>0$. Parmi $-1$ et $1$, seule la valeur $t=1$ est strictement positive. Pour $t=1$, $A=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ a bien un déterminant nul.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule du déterminant.**
Pour $A=\begin{pmatrix} t & 2 \\ 3 & t \end{pmatrix}$, le déterminant est $\det A=t\times t-2\times 3$.

**Étape 2 — Développer.**
On obtient $\det A=t^2-6$. Cette expression ne se factorise pas dans $\mathbb{R}$ car $6$ n'est pas un carré parfait.

**Étape 3 — Contrôler sur une valeur.**
Pour $t=0$, la formule donne $-6$, ce qui correspond à $\det\begin{pmatrix} 0 & 2 \\ 3 & 0 \end{pmatrix}=0-6=-6$.

> **Conclusion.** L'expression demandée est $\boxed{t^2-6}$.`,
    r`**Étape 1 — Examiner les propositions A et C.**
Si $A$ est inversible, le théorème du cours affirme que $AX=B$ admet une unique solution $X=A^{-1}B$, donc A est vraie. En posant $X=A^{-1}B$, on a $A(A^{-1}B)=(AA^{-1})B=IB=B$, donc C est vraie.

**Étape 2 — Écarter B et D.**
L'écriture $X=BA^{-1}$ n'a aucun sens en général : $B$ est une colonne $2\times 1$ et $A^{-1}$ une matrice $2\times 2$, le produit $BA^{-1}$ n'est pas défini. De plus, même avec des tailles compatibles, la multiplication n'est pas commutative, donc B est fausse. Si $A$ n'est pas inversible, le système a soit aucune solution, soit une infinité de solutions : il peut donc en avoir, et D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ est inversible, le système admet une unique solution. » et la proposition C : « Pour $X=A^{-1}B$, on a $A(A^{-1}B)=B$. ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}$, on a $\det A=4\times 2-3\times 3=8-9=-1\neq 0$, donc $A$ est inversible.

**Étape 2 — Calculer la matrice inverse.**
La formule $A^{-1}=\frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ donne $A^{-1}=-1\begin{pmatrix} 2 & -3 \\ -3 & 4 \end{pmatrix}=\begin{pmatrix} -2 & 3 \\ 3 & -4 \end{pmatrix}$.

**Étape 3 — Résoudre et vérifier.**
Ainsi $X=A^{-1}B=\begin{pmatrix} -2\times 5+3\times 3 \\ 3\times 5-4\times 3 \end{pmatrix}=\begin{pmatrix} -1 \\ 3 \end{pmatrix}$. On vérifie : $4(-1)+3\times 3=5$ et $3(-1)+2\times 3=3$. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $(-1\,;\,3)$ ».`,
    r`**Étape 1 — Multiplier par $6$ pour supprimer les fractions.**
La première équation $\frac{x}{2}+\frac{y}{3}=1$ devient $3x+2y=6$. La seconde $\frac{x}{3}+\frac{y}{2}=1$ devient $2x+3y=6$.

**Étape 2 — Résoudre le système obtenu.**
En soustrayant les deux équations : $(3x+2y)-(2x+3y)=0$, soit $x-y=0$, donc $x=y$. En reportant : $5x=6$, d'où $x=y=\frac{6}{5}$.

**Étape 3 — Calculer $x+y$ et vérifier.**
On obtient $x+y=\frac{12}{5}=2{,}4$. Vérification : $\frac{6/5}{2}+\frac{6/5}{3}=\frac{3}{5}+\frac{2}{5}=1$.

> **Conclusion.** On obtient $x+y=\boxed{2.4}$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $\det A=2\times 1-1\times 1=1$ : A est vraie. Pour une matrice $2\times 2$ de déterminant $1$, $A^{-1}=\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ : en effet $A A^{-1}=\begin{pmatrix} 2-1 & -2+2 \\ 1-1 & -1+2 \end{pmatrix}=I_2$. B est vraie.

**Étape 2 — Vérifier C et D.**
Pour $X=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $AX=\begin{pmatrix} 2\times 1+1\times 1 \\ 1\times 1+1\times 1 \end{pmatrix}=\begin{pmatrix} 3 \\ 2 \end{pmatrix}=B$ : C est vraie. Comme la solution est unique ($\det A\neq 0$), D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\det A=1$ », la proposition B : « $A^{-1}=\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ » et la proposition C : « Le système $AX=B$ a pour solution $X=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$. ».`,
    r`**Étape 1 — Calculer le déterminant du système.**
La matrice du système est $A=\begin{pmatrix} m & 1 \\ 1 & m \end{pmatrix}$, de déterminant $\det A=m^2-1=(m-1)(m+1)$.

**Étape 2 — Appliquer le théorème du cours.**
Le système admet une unique solution si et seulement si $A$ est inversible, c'est-à-dire $\det A\neq 0$, soit $m\neq 1$ et $m\neq -1$.

**Étape 3 — Écarter les autres propositions.**
B oublie que $m=1$ et $m=-1$ annulent le déterminant ; C et D n'excluent qu'une seule des deux valeurs. Pour $m=1$ ou $m=-1$, le système n'a soit aucune solution, soit une infinité de solutions.

> **Conclusion.** La bonne réponse est la proposition A : « $m\neq 1$ et $m\neq -1$ ».`,
    r`**Étape 1 — Calculer le déterminant et l'inverse.**
Pour $A=\begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$, on a $\det A=6-4=2\neq 0$, donc $A$ est inversible et
$$A^{-1}=\frac{1}{2}\begin{pmatrix} 2 & -4 \\ -1 & 3 \end{pmatrix}.$$

**Étape 2 — Calculer la solution.**
Avec $B=\begin{pmatrix} 11 \\ 3 \end{pmatrix}$,
$$X=A^{-1}B=\frac{1}{2}\begin{pmatrix} 2\times 11-4\times 3 \\ -11+3\times 3 \end{pmatrix}=\frac{1}{2}\begin{pmatrix} 10 \\ -2 \end{pmatrix}=\begin{pmatrix} 5 \\ -1 \end{pmatrix}.$$
Donc $x=5$ et $y=-1$.

**Étape 3 — Calculer $x^2+y^2$ et vérifier.**
On a $x^2+y^2=25+1=26$, et $AX=\begin{pmatrix} 15-4 \\ 5-2 \end{pmatrix}=\begin{pmatrix} 11 \\ 3 \end{pmatrix}=B$.

> **Conclusion.** On obtient $x^2+y^2=\boxed{26}$.`,
    r`**Étape 1 — Calculer le déterminant.**
La matrice du système est $A=\begin{pmatrix} m & 1 \\ 1 & m \end{pmatrix}$ et $\det A=m^2-1\neq 0$ puisque $m\neq 1$ et $m\neq -1$. Le système a donc une unique solution $X=A^{-1}B$ avec $B=\begin{pmatrix} 1 \\ 2 \end{pmatrix}$.

**Étape 2 — Calculer $A^{-1}$ puis $X$.**
On a $A^{-1}=\frac{1}{m^2-1}\begin{pmatrix} m & -1 \\ -1 & m \end{pmatrix}$, d'où
$$X=\frac{1}{m^2-1}\begin{pmatrix} m\times 1-1\times 2 \\ -1\times 1+m\times 2 \end{pmatrix}=\frac{1}{m^2-1}\begin{pmatrix} m-2 \\ 2m-1 \end{pmatrix}.$$

**Étape 3 — Calculer $x+y$ et simplifier.**
Ainsi $x+y=\frac{(m-2)+(2m-1)}{m^2-1}=\frac{3m-3}{(m-1)(m+1)}=\frac{3(m-1)}{(m-1)(m+1)}=\frac{3}{m+1}$. Les propositions A, B et C sont fausses (A a le mauvais signe au dénominateur, B oublie de simplifier, C omet le facteur $3$). La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{3}{m+1}$ ».`,
    r`**Étape 1 — Calculer $A^n$.**
La matrice $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ vérifie $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ pour tout $n\geq 1$. On le démontre par récurrence : c'est vrai pour $n=1$, et si $A^n=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$, alors $A^{n+1}=A^n A=\begin{pmatrix} 1 & n+1 \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Écrire le système.**
Pour $n=2025$, le système $A^n X=B$ devient $\begin{cases} x+2025y=3 \\ y=5 \end{cases}$, donc $x=3-2025\times 5=3-10125$.

**Étape 3 — Conclure.**
On obtient $x=-10122$ et $y=5$. On contrôle : $-10122+2025\times 5=3$.

> **Conclusion.** La valeur cherchée est $\boxed{-10122}$.`,
    r`**Étape 1 — Raisonner par l'absurde sur le déterminant.**
Soit $A$ une matrice carrée $2\times 2$ telle que $AX=B$ admette une unique solution. Supposons que $A$ ne soit pas inversible : alors $\det A=0$.

**Étape 2 — Utiliser la discussion du cours.**
Lorsque $\det A=0$, le système $AX=B$ n'a pas de solution unique : il admet soit aucune solution, soit une infinité de solutions. C'est contraire à l'hypothèse d'unicité.

**Étape 3 — Conclure.**
Donc $A$ est nécessairement inversible, et la solution est alors $X=A^{-1}B$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
On a $\det A=1\times 1-2\times 2=1-4=-3$ : A est vraie. Ensuite $A^2=\begin{pmatrix} 1+4 & 2+2 \\ 2+2 & 4+1 \end{pmatrix}=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$ : B est vraie.

**Étape 2 — Vérifier C et D.**
Pour $X=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $AX=\begin{pmatrix} 1+2 \\ 2+1 \end{pmatrix}=\begin{pmatrix} 3 \\ 3 \end{pmatrix}=B$ : C est vraie. Enfin $A^{-1}=\frac{1}{-3}\begin{pmatrix} 1 & -2 \\ -2 & 1 \end{pmatrix}=-\frac{1}{3}\begin{pmatrix} 1 & -2 \\ -2 & 1 \end{pmatrix}$ : la proposition D a le mauvais signe, elle est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\det A=-3$ », la proposition B : « $A^2=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$ » et la proposition C : « $X=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ vérifie $AX=B$ ».`,
    r`**Étape 1 — Écrire le système lorsque $x=y$.**
Posons $x=y=s$. Le système devient $\begin{cases} (1+m)s=2 \\ (m+4)s=3 \end{cases}$. Comme $m\neq -1$ et $m\neq -4$ pour que ces équations donnent $s$, on peut écrire $s=\frac{2}{1+m}=\frac{3}{m+4}$.

**Étape 2 — Résoudre l'équation en $m$.**
L'égalité des produits en croix donne $2(m+4)=3(m+1)$, soit $2m+8=3m+3$, d'où $m=5$.

**Étape 3 — Vérifier.**
Pour $m=5$, $\det A=4-25=-21\neq 0$, le système a bien une unique solution : $\begin{cases} x+5y=2 \\ 5x+4y=3 \end{cases}$ donne $s=\frac{1}{3}$, donc $x=y=\frac{1}{3}$. On vérifie $\frac{1}{3}+\frac{5}{3}=2$ et $\frac{5}{3}+\frac{4}{3}=3$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "exp-matrices-p8-s1": [
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, on a $\det A=1\times 4-2\times 2=4-4=0$.

**Étape 2 — Interpréter.**
Les deux lignes de $A$ sont proportionnelles : la deuxième est le double de la première. La matrice $A$ n'est donc pas inversible.

**Étape 3 — Écarter les autres propositions.**
A confond déterminant et coefficient ; C additionne les produits au lieu de les soustraire ; D se trompe dans le calcul. La valeur exacte est $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Appliquer la formule $ad-bc$.**
Pour $A=\begin{pmatrix} 3 & 1 \\ 6 & 2 \end{pmatrix}$, on a $\det A=3\times 2-1\times 6$.

**Étape 2 — Calculer.**
On obtient $\det A=6-6=0$. La deuxième ligne est le double de la première, ce qui confirme que les deux lignes sont dépendantes.

**Étape 3 — Interpréter.**
Comme $\det A=0$, la matrice $A$ n'est pas inversible : le système $AX=B$ n'aura jamais de solution unique, mais soit aucune solution, soit une infinité.

> **Conclusion.** Le déterminant vaut $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la discussion du cours.**
Si $\det A=0$, la matrice $A$ n'est pas inversible et le système $AX=B$ n'a pas de solution unique : il admet soit aucune solution, soit une infinité de solutions.

**Étape 2 — Illustrer chaque cas.**
Avec $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 3 \\ 6 \end{pmatrix}$, les deux équations sont proportionnelles et les solutions sont $(3-2t\,;\,t)$, $t\in\mathbb{R}$ : il y en a une infinité. Avec $B=\begin{pmatrix} 3 \\ 5 \end{pmatrix}$, les équations sont incompatibles : aucune solution.

**Étape 3 — Conclure.**
Le mot attendu pour compléter la phrase est donc « une infinité ».

> **Conclusion.** La réponse est « une infinité ».`,
    r`**Étape 1 — Observer les deux équations.**
Le système $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$ a une deuxième équation qui est exactement le double de la première : les deux équations sont équivalentes.

**Étape 2 — Paramétrer les solutions.**
La première équation donne $x=3-2y$. En posant $y=t$, avec $t\in\mathbb{R}$, on obtient $x=3-2t$. L'ensemble des solutions est donc $\{(3-2t\,;\,t)\mid t\in\mathbb{R}\}$, une droite entière : il y a une infinité de solutions.

**Étape 3 — Écarter les autres propositions.**
B est faux car $(3\,;\,0)$ est solution ; C est faux car $(1\,;\,1)$ est solution mais pas unique ; D est faux car une infinité de solutions, pas seulement deux. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « Il admet une infinité de solutions. ».`,
    r`**Étape 1 — Comparer les deux équations.**
Le système $\begin{cases} x+2y=3 \\ 2x+4y=5 \end{cases}$ a un membre de gauche de la deuxième équation égal au double de celui de la première, mais un membre de droite $5$ qui n'est pas le double de $3$.

**Étape 2 — Aboutir à une contradiction.**
En multipliant la première équation par $2$, on obtient $2x+4y=6$. La deuxième équation exige $2x+4y=5$. Les deux égalités sont incompatibles puisque $6\neq 5$.

**Étape 3 — Conclure.**
Le système n'admet donc aucune solution : le nombre de solutions est $0$.

> **Conclusion.** Le système admet $\boxed{0}$ solution.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} t & 1 \\ 1 & t \end{pmatrix}$, on a $\det A=t\times t-1\times 1=t^2-1$.

**Étape 2 — Factoriser et résoudre.**
On factorise $\det A=(t-1)(t+1)$. Ainsi $\det A=0$ si et seulement si $t=1$ ou $t=-1$.

**Étape 3 — Écarter les autres propositions.**
A oublie les deux solutions ; B oublie $t=-1$ ; D affirme qu'aucune valeur ne convient, ce qui est faux. Pour $t=1$, $A=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ a deux lignes égales ; pour $t=-1$, $A=\begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$ a une deuxième ligne opposée à la première. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $t=1$ ou $t=-1$ ».`,
    r`**Étape 1 — Utiliser le paramétrage donné.**
Les solutions du système sont les matrices colonnes $X=\begin{pmatrix} 3-2t \\ t \end{pmatrix}$ où $t$ décrit $\mathbb{R}$. Ici on fixe $t=2$.

**Étape 2 — Calculer $x$.**
On remplace $t$ par $2$ dans l'expression de $x$ : $x=3-2\times 2=3-4=-1$. L'ordonnée correspondante est $y=2$.

**Étape 3 — Vérifier.**
Pour $(x\,;\,y)=(-1\,;\,2)$, on a $x+2y=-1+4=3$ et $2x+4y=-2+8=6$. Le couple est bien solution du système.

> **Conclusion.** On obtient $x=\boxed{-1}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$, on a $\det A=2\times 2-4\times 1=4-4=0$ : la proposition A est vraie. La matrice n'est pas inversible, donc le système n'a pas de solution unique : B est fausse.

**Étape 2 — Écrire le système.**
Le système est $\begin{cases} 2x+4y=3 \\ x+2y=1 \end{cases}$. En multipliant la deuxième équation par $2$, on obtient $2x+4y=2$, ce qui contredit $2x+4y=3$.

**Étape 3 — Conclure.**
Le système est donc incompatible : il n'a aucune solution. C est vraie et D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\det A=0$ » et la proposition C : « Le système $AX=B$ n'admet aucune solution. ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'affirmation est fausse si l'on trouve une matrice $A$ de déterminant nul et un second membre $B\neq 0$ pour lesquels le système a des solutions.

**Étape 2 — Construire le contre-exemple.**
Prenons $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, de déterminant $0$, et $B=\begin{pmatrix} 3 \\ 6 \end{pmatrix}\neq 0$. Le système $\begin{cases} x+2y=3 \\ 2x+4y=6 \end{cases}$ a ses deux équations proportionnelles : il admet une infinité de solutions, par exemple $(3\,;\,0)$ ou $(1\,;\,1)$.

**Étape 3 — Conclure.**
Ainsi, même avec $B\neq 0$, un système de déterminant nul peut avoir des solutions. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire le système pour $t=1$.**
Lorsque $t=1$, le système devient $\begin{cases} x+y=e \\ x+y=f \end{cases}$. Les deux équations ont exactement le même membre de gauche.

**Étape 2 — Discuter suivant $e$ et $f$.**
Si $e=f$, les deux équations sont identiques : l'ensemble des solutions est $\{(e-y\,;\,y)\mid y\in\mathbb{R}\}$, une infinité de solutions. Si $e\neq f$, les deux équations sont contradictoires et il n'y a aucune solution.

**Étape 3 — Appliquer à $e=5$.**
Pour $e=5$, l'infinité de solutions est donc obtenue exactement lorsque $f=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le déterminant.**
La matrice du système est $A=\begin{pmatrix} 2 & -1 \\ -4 & 2 \end{pmatrix}$ et $\det A=2\times 2-(-1)\times(-4)=4-4=0$. Le système n'a donc pas de solution unique.

**Étape 2 — Comparer les équations.**
La deuxième équation est exactement $-2$ fois la première : $-2(2x-y)=-4x+2y$ et $-2\times 1=-2$. Les deux équations sont donc équivalentes et se réduisent à $2x-y=1$, soit $y=2x-1$.

**Étape 3 — Conclure.**
Les solutions sont les couples $(t\,;\,2t-1)$ pour $t\in\mathbb{R}$ : il y en a une infinité. A, C et D sont fausses, la bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Il admet une infinité de solutions. ».`,
    r`**Étape 1 — Calculer le déterminant.**
La matrice du système est $A=\begin{pmatrix} 1 & m \\ m & 4 \end{pmatrix}$, de déterminant $\det A=4-m^2=(2-m)(2+m)$. Le système a une infinité de solutions seulement si $\det A=0$, donc $m=2$ ou $m=-2$.

**Étape 2 — Tester $m=2$.**
Pour $m=2$, le système est $\begin{cases} x+2y=2 \\ 2x+4y=4 \end{cases}$. La deuxième équation est le double de la première : les solutions sont $(2-2t\,;\,t)$, $t\in\mathbb{R}$. Il y a bien une infinité de solutions.

**Étape 3 — Tester $m=-2$.**
Pour $m=-2$, le système est $\begin{cases} x-2y=2 \\ -2x+4y=4 \end{cases}$. En multipliant la première par $-2$, on obtient $-2x+4y=-4$, ce qui contredit $4$ : aucune solution. Seule la valeur $m=2$ convient.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le déterminant.**
La matrice du système est $A=\begin{pmatrix} t & 1 \\ 1 & t \end{pmatrix}$, de déterminant $t^2-1=(t-1)(t+1)$. Pour $t\notin\{-1\,;\,1\}$, le système a une unique solution.

**Étape 2 — Traiter $t=1$.**
Pour $t=1$, les deux équations deviennent $x+y=1$ : elles sont identiques, donc le système admet une infinité de solutions. A est vraie.

**Étape 3 — Traiter $t=-1$ et $t=0$.**
Pour $t=-1$, le système est $\begin{cases} -x+y=1 \\ x-y=1 \end{cases}$, soit $y=x+1$ et $y=x-1$ : incompatible, aucune solution. B est vraie et D est fausse. Pour $t=0$, le système est $\begin{cases} y=1 \\ x=1 \end{cases}$, de solution unique $(1\,;\,1)$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $t=1$, le système admet une infinité de solutions. », la proposition B : « Si $t=-1$, le système n'admet aucune solution. » et la proposition C : « Si $t=0$, le système admet une unique solution. ».`,
    r`**Étape 1 — Écrire le système.**
Avec $A=\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} b_1 \\ b_2 \end{pmatrix}$, le système $AX=B$ est $\begin{cases} 2x+4y=b_1 \\ x+2y=b_2 \end{cases}$.

**Étape 2 — Montrer que la condition est nécessaire.**
En multipliant la deuxième équation par $2$, on obtient $2x+4y=2b_2$. Pour qu'elle soit compatible avec la première, il faut donc $b_1=2b_2$.

**Étape 3 — Montrer que la condition est suffisante.**
Si $b_1=2b_2$, les deux équations sont équivalentes à $x+2y=b_2$, qui admet une infinité de solutions $(b_2-2t\,;\,t)$. La condition est donc $b_1=2b_2$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $b_1=2b_2$ ».`,
    r`**Étape 1 — Utiliser le paramétrage.**
Les solutions du système sont $(x\,;\,y)=(3-2t\,;\,t)$ avec $t\in\mathbb{R}$. On impose $x=y$, c'est-à-dire $3-2t=t$.

**Étape 2 — Résoudre l'équation en $t$.**
L'équation $3-2t=t$ donne $3=3t$, donc $t=1$. Alors $x=3-2\times 1=1$ et $y=1$.

**Étape 3 — Vérifier.**
Le couple $(1\,;\,1)$ vérifie $1+2\times 1=3$ et $2\times 1+4\times 1=6$. C'est bien l'unique solution du système ayant ses deux coordonnées égales.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Écrire le système pour $t=-1$.**
Pour $t=-1$, le système devient $\begin{cases} -x+y=e \\ x-y=f \end{cases}$. Remarquons que le membre de gauche de la deuxième équation est l'opposé de celui de la première.

**Étape 2 — Condition de compatibilité.**
En additionnant les deux équations, on obtient $0=e+f$, soit $f=-e$. Cette condition est nécessaire. Elle est aussi suffisante : si $f=-e$, la deuxième équation s'écrit $x-y=-e$, soit $-x+y=e$, et elle est identique à la première. Les solutions sont alors $(y-e\,;\,y)$, $y\in\mathbb{R}$ : une infinité.

**Étape 3 — Écarter les autres propositions.**
A donnerait un système incompatible en général ; C est trop restrictif ; D est faux car le système peut être incompatible. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $e=-f$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
La matrice du système est $A=\begin{pmatrix} m & 1 \\ 1 & m \end{pmatrix}$, de déterminant $\det A=m^2-1=(m-1)(m+1)$. Le système peut être sans unique solution seulement pour $m=1$ ou $m=-1$.

**Étape 2 — Tester $m=1$.**
Pour $m=1$, le système est $\begin{cases} x+y=1 \\ x+y=1 \end{cases}$ : les deux équations sont identiques, donc il admet une infinité de solutions. La valeur $m=1$ ne rend pas le système incompatible.

**Étape 3 — Tester $m=-1$.**
Pour $m=-1$, le système est $\begin{cases} -x+y=1 \\ x-y=1 \end{cases}$. En additionnant, on obtient $0=2$, ce qui est impossible : aucune solution. Il y a donc exactement une valeur de $m$ qui rend le système incompatible, $m=-1$.

> **Conclusion.** Le nombre de valeurs cherchées est $\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'affirmation est fausse s'il existe une matrice non inversible $A$ et un second membre $B$ tels que $AX=B$ n'ait aucune solution.

**Étape 2 — Construire le contre-exemple.**
Prenons $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, de déterminant nul, et $B=\begin{pmatrix} 3 \\ 5 \end{pmatrix}$. Le système est $\begin{cases} x+2y=3 \\ 2x+4y=5 \end{cases}$. En multipliant la première équation par $2$, on obtient $2x+4y=6$, ce qui contredit $2x+4y=5$.

**Étape 3 — Conclure.**
Ce système n'a aucune solution, donc une matrice non inversible ne garantit pas l'existence de solutions. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Paramétrer les solutions.**
Le système $\begin{cases} 2x-y=3 \\ 4x-2y=6 \end{cases}$ a une deuxième équation égale au double de la première : les solutions sont les couples $(t\,;\,2t-3)$ avec $t\in\mathbb{R}$.

**Étape 2 — Imposer $y=5$.**
On résout $2t-3=5$, soit $2t=8$, donc $t=4$. On a alors $x=t=4$ et $y=5$.

**Étape 3 — Vérifier.**
Pour $(4\,;\,5)$, on a $2\times 4-5=3$ et $4\times 4-2\times 5=16-10=6$. Le couple est bien solution.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire le système pour $m=-3$.**
Pour $m=-3$, le système devient $\begin{cases} x-3y=1 \\ -3x+9y=3 \end{cases}$. Le membre de gauche de la deuxième équation est $-3$ fois celui de la première.

**Étape 2 — Faire apparaître la contradiction.**
En multipliant la première équation par $-3$, on obtient $-3x+9y=-3$. La deuxième équation impose $-3x+9y=3$. Ainsi $-3=3$, ce qui est impossible.

**Étape 3 — Conclure.**
Le système n'admet donc aucune solution. A, B et D sont fausses ; la bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « Il n'admet aucune solution. ».`,
  ],
  "exp-matrices-p9-s0": [
    r`**Étape 1 — Écrire le coefficient comme un produit ligne-colonne.**
Pour deux matrices $A = (a_{ij})$ et $B = (b_{ij})$, le coefficient $(AB)_{ij}$ est la ligne $i$ de $A$ multipliée par la colonne $j$ de $B$ :
$$(AB)_{12} = a_{11}b_{12} + a_{12}b_{22}.$$

**Étape 2 — Calculer.**
Ici $a_{11} = 2$, $a_{12} = 1$ et, comme $B = I_2$, $b_{12} = 0$ et $b_{22} = 1$. Donc
$$(AB)_{12} = 2 \times 0 + 1 \times 1 = 1.$$

**Étape 3 — Interpréter et éviter le piège.**
On a en fait $AB = A = \begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix}$. Le produit terme à terme (produit de Hadamard) aurait donné $a_{12}b_{12} = 0$, ce qui est faux : le produit matriciel combine toute la ligne avec toute la colonne.

> **Conclusion.** Le coefficient demandé vaut $\boxed{1}$.`,
    r`**Étape 1 — Énoncer la condition de dimensions.**
Le produit $AB$ n'existe que si le nombre de colonnes de $A$ est égal au nombre de lignes de $B$. Alors $AB$ a autant de lignes que $A$ et autant de colonnes que $B$.

**Étape 2 — Appliquer aux formats donnés.**
$A$ est de format $2 \times 3$ : elle a $2$ lignes et $3$ colonnes. $B$ est de format $3 \times 4$ : elle a $3$ lignes et $4$ colonnes. Comme $3 = 3$, le produit $AB$ existe. Son format est (lignes de $A$) $\times$ (colonnes de $B$), soit $2 \times 4$.

**Étape 3 — Identifier la proposition.**
C'est la proposition B. La proposition A oublie que la condition est vérifiée, la proposition C donne le format de $BA$ ou de matrices carrées imaginaires, et la proposition D inverse lignes et colonnes.

> **Conclusion.** La bonne réponse est la proposition B : « le produit $AB$ existe et est de format $2 \times 4$ ».`,
    r`**Étape 1 — Vérifier que le produit existe.**
$A$ est de format $3 \times 2$ (donc $2$ colonnes) et $B$ est de format $2 \times 5$ (donc $2$ lignes). Le nombre de colonnes de $A$ égale le nombre de lignes de $B$, donc $AB$ existe.

**Étape 2 — Déterminer le format de $AB$.**
Le produit $AB$ possède le nombre de lignes de $A$ et le nombre de colonnes de $B$. Il est donc de format $3 \times 5$ : $3$ lignes et $5$ colonnes.

**Étape 3 — Conclure.**
La question porte sur le nombre de colonnes de $AB$, qui vaut $5$. Attention à ne pas répondre $2$, qui est le nombre de lignes de $B$ (la dimension intermédiaire qui disparaît dans le produit).

> **Conclusion.** La matrice $AB$ possède $\boxed{5}$ colonnes.`,
    r`**Étape 1 — Rappeler la règle.**
Un produit $XY$ existe si et seulement si le nombre de colonnes de $X$ égale le nombre de lignes de $Y$.

**Étape 2 — Tester les quatre produits.**
- $AB$ : $A$ est $2 \times 3$ (3 colonnes), $B$ est $3 \times 4$ (3 lignes) : $3 = 3$, donc $AB$ existe.
- $BA$ : $B$ a $4$ colonnes, $A$ a $2$ lignes : $4 \ne 2$, donc $BA$ n'existe pas.
- $BC$ : $B$ a $4$ colonnes, $C$ a $4$ lignes : $4 = 4$, donc $BC$ existe.
- $CB$ : $C$ a $2$ colonnes, $B$ a $3$ lignes : $2 \ne 3$, donc $CB$ n'existe pas.

**Étape 3 — Conclure.**
Seuls les produits $AB$ et $BC$ existent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $AB$ » et la proposition C : « $BC$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Le produit matriciel n'est pas commutatif en général. Prenons deux matrices carrées de taille $2$ :
$$A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $AB$ et $BA$.**
$$AB = \begin{pmatrix} 1 \times 1 + 2 \times 3 & 1 \times 0 + 2 \times 1 \\ 0 \times 1 + 1 \times 3 & 0 \times 0 + 1 \times 1 \end{pmatrix} = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix},$$
$$BA = \begin{pmatrix} 1 \times 1 + 0 \times 0 & 1 \times 2 + 0 \times 1 \\ 3 \times 1 + 1 \times 0 & 3 \times 2 + 1 \times 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}.$$

**Étape 3 — Conclure.**
Comme $AB \ne BA$, l'égalité n'est pas toujours vraie. On ne peut écrire $AB = BA$ que si on l'a démontré (par exemple si $A$ et $B$ sont des puissances d'une même matrice, ou si l'une est $I$ ou $0$).

> **Conclusion.** La réponse est « non » : le produit matriciel n'est pas commutatif en général.`,
    r`**Étape 1 — Calculer $(AB)_{11}$.**
$(AB)_{11}$ est la ligne $1$ de $A$ multipliée par la colonne $1$ de $B$ :
$$(AB)_{11} = 1 \times 1 + 2 \times 3 = 1 + 6 = 7.$$
En effet $AB = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $(BA)_{11}$.**
$(BA)_{11}$ est la ligne $1$ de $B$ multipliée par la colonne $1$ de $A$ :
$$(BA)_{11} = 1 \times 1 + 0 \times 0 = 1.$$
En effet $BA = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}$.

**Étape 3 — Faire la différence.**
On obtient $(AB)_{11} - (BA)_{11} = 7 - 1 = 6$. Ce résultat non nul illustre que $AB$ et $BA$ sont deux matrices différentes : l'ordre des facteurs compte.

> **Conclusion.** La différence demandée vaut $\boxed{6}$.`,
    r`**Étape 1 — Développer sans supposer la commutativité.**
Par distributivité du produit matriciel sur l'addition :
$$(A+B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2.$$

**Étape 2 — Pourquoi on ne peut pas regrouper.**
Les produits $AB$ et $BA$ ne sont pas égaux en général, donc on ne peut pas les remplacer par $2AB$. L'égalité $(A+B)^2 = A^2 + 2AB + B^2$ n'est vraie que si $AB = BA$.

**Étape 3 — Identifier la proposition.**
La formule correcte est la proposition D. La proposition A est l'erreur classique du développement « comme au collège », la proposition B oublie les doubles produits et la proposition C ne serait vraie que si $AB = BA$.

> **Conclusion.** La bonne réponse est la proposition D : « $A^2 + AB + BA + B^2$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, on a $\det A = ad - bc$. Ici $a = 1$, $b = 2$, $c = 3$, $d = 4$ :
$$\det A = 1 \times 4 - 2 \times 3 = 4 - 6 = -2 \ne 0.$$
La matrice $A$ est donc inversible.

**Étape 2 — Appliquer la formule de l'inverse.**
$$A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{-2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ 3/2 & -1/2 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient en ligne $2$, colonne $1$ est $\frac{3}{2} = 1{,}5$. On peut vérifier que $A A^{-1} = I_2$.

> **Conclusion.** Le coefficient demandé est $\boxed{1.5}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ :
$$\det A = 2 \times 2 - 4 \times 1 = 4 - 4 = 0.$$

**Étape 2 — Conclure à la non-inversibilité.**
Une matrice carrée $A$ est inversible si et seulement si $\det A \ne 0$. Ici le déterminant est nul, donc $A$ n'admet pas d'inverse : la proposition C est la bonne.

**Étape 3 — Éliminer les distracteurs.**
La proposition B est l'erreur qui consiste à inverser chaque coefficient terme à terme, sans diviser par le déterminant. Les propositions A et D sont des matrices obtenues en échangeant ou recopiant des coefficients sans la formule $\frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Aucune ne peut être l'inverse puisque $\det A = 0$.

> **Conclusion.** La bonne réponse est la proposition C : « La matrice $A$ n'est pas inversible car son déterminant est nul. ».`,
    r`**Étape 1 — Vérifier l'égalité sur $(A+B)^2$.**
En développant $(A+B)^2 = A^2 + AB + BA + B^2$, on obtient bien l'égalité de la proposition B, valable pour toutes matrices carrées de même taille. La proposition A est fausse car $(AB)^2 = ABAB \ne A^2 B^2 = AABB$ en général.

**Étape 2 — Vérifier l'inverse d'un produit.**
Si $A$ et $B$ sont inversibles, alors $AB$ est inversible et $(AB)^{-1} = B^{-1}A^{-1}$ (l'ordre est renversé). En effet $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
La proposition D affirme que $AB = BA$ pour toutes matrices carrées $A$ et $B$, ce qui est faux : le produit matriciel n'est pas commutatif. Seules B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(A+B)^2 = A^2 + AB + BA + B^2$ » et la proposition C : « $(AB)^{-1} = B^{-1}A^{-1}$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}.$$

**Étape 2 — Inverser $AB$.**
Le déterminant de $AB$ vaut $2 \times 3 - 5 \times 1 = 6 - 5 = 1$. La formule de l'inverse $2 \times 2$ donne
$$(AB)^{-1} = \frac{1}{1}\begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}.$$
Le coefficient en ligne $1$, colonne $2$ vaut donc $-5$.

**Étape 3 — Contrôler avec l'ordre renversé.**
$A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ et $B^{-1} = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}$, d'où $B^{-1}A^{-1} = \begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}$ : on retrouve bien $(AB)^{-1}$. L'ordre $A^{-1}B^{-1}$ aurait donné un autre résultat (coefficient $-3$).

> **Conclusion.** Le coefficient demandé de $(AB)^{-1}$ est $\boxed{-5}$.`,
    r`**Étape 1 — Appliquer la règle ligne-colonne.**
Le coefficient $(AB)_{ij}$ est la ligne $i$ de $A$ multipliée par la colonne $j$ de $B$. Pour $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ :
- ligne 1 de $A$ : $(1, 0)$ ; colonne 1 de $B$ : $(0, 1)^{\mathsf{T}}$, produit $1 \times 0 + 0 \times 1 = 0$ ;
- ligne 1 de $A$ et colonne 2 de $B$ $(0,0)^{\mathsf{T}}$ : produit $0$ ;
- ligne 2 de $A$ : $(0, 0)$, tous les produits sont nuls.

**Étape 2 — Conclure.**
Ainsi $AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ : c'est la matrice nulle, proposition A.

**Étape 3 — Retenir le piège.**
On a $AB = 0$ alors que $A \ne 0$ et $B \ne 0$. Donc $AB = 0$ n'entraîne ni $A = 0$ ni $B = 0$. De même, on ne peut pas simplifier par $A$ si $A$ n'est pas inversible.

> **Conclusion.** La bonne réponse est la proposition A : « la matrice nulle ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $(AB)^2$ et $A^2B^2$.**
$$(AB)^2 = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}^2 = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$
D'autre part $A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B^2 = I_2$, donc $A^2 B^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$.

**Étape 3 — Faire la différence des coefficients (1,2).**
On obtient $1 - 2 = -1$. Comme $AB \ne BA$, $(AB)^2 = ABAB$ n'est pas égal à $A^2B^2 = AABB$ : les deux matrices diffèrent bien.

> **Conclusion.** La différence demandée vaut $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $A+B$.**
$$A+B = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix}.$$

**Étape 2 — Élever au carré.**
$$(A+B)^2 = \begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1+3 & 3+3 \\ 1+1 & 3+1 \end{pmatrix} = \begin{pmatrix} 4 & 6 \\ 2 & 4 \end{pmatrix}.$$
Le coefficient en ligne $1$, colonne $2$ vaut $6$.

**Étape 3 — Vérifier avec la formule.**
On peut aussi calculer $A^2 + AB + BA + B^2$ : $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$, $AB = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$, $BA = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$, $B^2 = I_2$. La somme vaut $\begin{pmatrix} 4 & 6 \\ 2 & 4 \end{pmatrix}$, ce qui confirme le résultat. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Analyser $A$.**
La matrice $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ n'est pas la matrice nulle (D est fausse). Son déterminant vaut $1 \times 0 - 0 \times 0 = 0$ : elle n'est pas inversible, on ne peut donc pas simplifier par $A$.

**Étape 2 — Vérifier le contre-exemple.**
Avec $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ et $C = \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix}$, on a $B \ne C$. Pourtant
$$AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}, \qquad AC = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$
Donc $AB = AC$ sans que $B = C$.

**Étape 3 — Réfuter B et C.**
B et C supposent qu'on peut simplifier par $A$ ou que $A(B-C) = 0$ entraîne $B-C = 0$, ce qui est faux sans inversibilité de $A$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Non, on ne peut pas simplifier par $A$ : par exemple $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ et $C = \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix}$ donnent $AB = AC = 0$ avec $B \ne C$. ».`,
    r`**Étape 1 — Justifier la place de $A$.**
$V_n$ est une matrice ligne à $2$ colonnes et $A$ une matrice carrée $2 \times 2$. Le produit $V_n A$ a un sens, et la relation $V_{n+1} = V_n A$ donne par récurrence $V_n = V_0 A^n$ (et non $A^n V_0$, qui n'a pas de sens).

**Étape 2 — Calculer les premiers termes.**
$$V_1 = \begin{pmatrix} 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 1 \end{pmatrix},$$
$$V_2 = \begin{pmatrix} 1 & 1 \end{pmatrix}A = \begin{pmatrix} 1 & 1 + 2 \end{pmatrix} = \begin{pmatrix} 1 & 3 \end{pmatrix}, \qquad V_3 = \begin{pmatrix} 1 & 7 \end{pmatrix}.$$

**Étape 3 — Calculer $V_4$.**
$$V_4 = \begin{pmatrix} 1 & 7 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 1 + 14 \end{pmatrix} = \begin{pmatrix} 1 & 15 \end{pmatrix}.$$
Le second coefficient de $V_4$ vaut $15$.

> **Conclusion.** Le second coefficient de $V_4$ est $\boxed{15}$.`,
    r`**Étape 1 — Justifier la place de $A$.**
$U_n$ est une matrice colonne à $2$ lignes et $A$ une matrice $2 \times 2$. La relation $U_{n+1} = A U_n$ donne par récurrence $U_n = A^n U_0$ : la matrice $A^n$ se place à gauche de $U_0$, car $U_0 A^n$ n'a pas de sens.

**Étape 2 — Calculer les premiers termes et conjecturer.**
$$U_1 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}, \qquad U_2 = A U_1 = \begin{pmatrix} 4 \\ 1 \end{pmatrix}.$$
On conjecture que $U_n = \begin{pmatrix} 2n \\ 1 \end{pmatrix}$ pour tout $n \in \mathbb{N}$.

**Étape 3 — Démontrer par récurrence.**
Pour $n = 0$, $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ coïncide avec la formule. Si $U_n = \begin{pmatrix} 2n \\ 1 \end{pmatrix}$, alors
$$U_{n+1} = A U_n = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2n \\ 1 \end{pmatrix} = \begin{pmatrix} 2n + 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 2(n+1) \\ 1 \end{pmatrix}.$$
La conjecture est donc vraie pour tout $n$. Ainsi $U_{20} = \begin{pmatrix} 40 \\ 1 \end{pmatrix}$.

> **Conclusion.** Le premier coefficient de $U_{20}$ est $\boxed{40}$.`,
    r`**Étape 1 — Calculer les premières puissances.**
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ :
$$A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \qquad A^3 = A^2 A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $A^4$.**
$$A^4 = A^3 A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}.$$
Le coefficient $(A^4)_{12}$ vaut donc $4$.

**Étape 3 — Réfuter la conjecture.**
La conjecture donnerait $2^{4-1} = 8$, ce qui est faux. Les valeurs $A^1, A^2, A^3$ suggéraient à tort une croissance géométrique : en réalité, par récurrence, $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ et $(A^n)_{12} = n$. Une conjecture doit toujours être démontrée.

> **Conclusion.** La valeur réelle de $(A^4)_{12}$ est $\boxed{4}$.`,
    r`**Étape 1 — Identifier $M^0$.**
Pour un graphe orienté à $5$ sommets de matrice d'adjacence $M$, la puissance nulle est la matrice identité : $M^0 = I_5$.

**Étape 2 — Interpréter les coefficients.**
$(M^0)_{ij}$ vaut $1$ si $i = j$ et $0$ si $i \ne j$. Cela correspond aux chemins de longueur $0$ : chaque sommet possède un unique chemin vide vers lui-même, et aucun chemin vide ne relie deux sommets distincts.

**Étape 3 — Additionner.**
La somme de tous les coefficients de $I_5$ est la somme de cinq termes égaux à $1$ sur la diagonale, soit $5$. Il ne faut pas oublier les chemins de longueur $0$ : le total n'est pas nul.

> **Conclusion.** La somme de tous les coefficients de $M^0$ est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier B et C.**
B est vraie : si $A$ et $B$ sont inversibles, $(AB)^{-1} = B^{-1}A^{-1}$, l'ordre des facteurs est renversé. C est vraie : une matrice carrée est inversible si et seulement si son déterminant est non nul, donc $\det A = 0$ interdit l'inverse.

**Étape 2 — Réfuter A.**
A est fausse : avec $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, on a $AB = 0$ alors que $A \ne 0$ et $B \ne 0$.

**Étape 3 — Réfuter D.**
D est fausse : reprenons $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ (non inversible), $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ et $C = \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix}$. Alors $AB = AC = 0$ mais $B \ne C$. On ne peut simplifier par $A$ que si $A$ est inversible.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(AB)^{-1} = B^{-1}A^{-1}$ lorsque $A$ et $B$ sont inversibles. » et la proposition C : « Si $\det A = 0$, alors $A$ n'est pas inversible. ».`,
  ],
  "exp-matrices-methodes-s0": [
    r`**Étape 1 — Vérifier la condition de compatibilité.**
Le nombre de colonnes de $A$ vaut $3$ et le nombre de lignes de $B$ vaut $3$ : le produit $AB$ est donc défini.
**Étape 2 — Déterminer la taille du produit.**
Le produit prend le nombre de lignes de $A$ et le nombre de colonnes de $B$ : $AB$ est de taille $2\times4$, proposition C.
**Étape 3 — Écarter les distracteurs.**
La proposition A inverse les rôles ; la proposition B est la taille de $BA$ (non défini ici) ; la proposition D oublie les colonnes de $B$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2\times4$ ».`,
    r`**Étape 1 — Écrire la formule du coefficient.**
$(AB)_{11}$ est le produit de la ligne $1$ de $A$ par la colonne $1$ de $B$ : $(AB)_{11}=a_{11}b_{11}+a_{12}b_{21}$.
**Étape 2 — Calculer.**
Ici $a_{11}=1$, $a_{12}=2$, $b_{11}=0$, $b_{21}=2$, donc $(AB)_{11}=1\times0+2\times2=4$.
**Étape 3 — Contrôler par le produit complet.**
$AB=\begin{pmatrix}1\times0+2\times2&1\times1+2\times(-1)\\3\times0+4\times2&3\times1+4\times(-1)\end{pmatrix}=\begin{pmatrix}4&-1\\8&-1\end{pmatrix}$. Le coefficient $(1,1)$ est bien $4$.

> **Conclusion.** On obtient $(AB)_{11}=\boxed{4}$.`,
    r`**Étape 1 — Repérer la ligne et la colonne.**
$(AB)_{22}$ est le produit de la ligne $2$ de $A$ par la colonne $2$ de $B$ : $(AB)_{22}=a_{21}b_{12}+a_{22}b_{22}$.
**Étape 2 — Calculer.**
Ici $a_{21}=3$, $a_{22}=4$, $b_{12}=1$, $b_{22}=-1$, donc $(AB)_{22}=3\times1+4\times(-1)=3-4=-1$.
**Étape 3 — Contrôler.**
Le produit complet vaut $AB=\begin{pmatrix}4&-1\\8&-1\end{pmatrix}$ : le coefficient $(2,2)$ est bien $-1$, ce qui est cohérent.

> **Conclusion.** On obtient $(AB)_{22}=\boxed{-1}$, donc la réponse est « -1 ».`,
    r`**Étape 1 — Écrire le coefficient comme un produit ligne-colonne.**
$(AB)_{11}$ est le produit de la première ligne de $A$, égale à $(a\ ;\ 1)$, par la première colonne de $B$, égale à $\begin{pmatrix}1\\1\end{pmatrix}$.
**Étape 2 — Calculer.**
$(AB)_{11}=a\times1+1\times1=a+1$.
**Étape 3 — Contrôler.**
Pour $a=2$, on obtient $3$ ; or avec $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, le produit $AB$ vaut $\begin{pmatrix}3&1\\2&2\end{pmatrix}$ : le coefficient $(1,1)$ est bien $3$.

> **Conclusion.** On obtient $(AB)_{11}=\boxed{a+1}$, soit [code]a+1[/code].`,
    r`**Étape 1 — Tester la compatibilité de chaque produit.**
Un produit $MN$ est défini si le nombre de colonnes de $M$ égale le nombre de lignes de $N$. Pour $AB$ : $A$ a $3$ colonnes et $B$ a $3$ lignes, donc $AB$ est défini. Pour $BA$ : $B$ a $4$ colonnes et $A$ a $2$ lignes, donc $BA$ n'est pas défini.
**Étape 2 — Vérifier les deux autres produits.**
Pour $AC$ : $A$ a $3$ colonnes et $C$ a $2$ lignes, donc $AC$ n'est pas défini. Pour $CA$ : $C$ a $4$ colonnes et $A$ a $2$ lignes, donc $CA$ n'est pas défini. Seul $AB$ convient, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition D est fausse car $C$ a $2$ lignes et $A$ a $3$ colonnes ; les propositions A et C échouent sur la compatibilité des dimensions.

> **Conclusion.** La bonne réponse est la proposition B : « $AB$ ».`,
    r`**Étape 1 — Écrire le coefficient.**
$(AB)_{12}$ est le produit de la ligne $1$ de $A$ par la colonne $2$ de $B$ : $(AB)_{12}=a_{11}b_{12}+a_{12}b_{22}$.
**Étape 2 — Calculer.**
Avec $a_{11}=2$, $a_{12}=-1$, $b_{12}=4$ et $b_{22}=0$ : $(AB)_{12}=2\times4+(-1)\times0=8$.
**Étape 3 — Contrôler.**
Le produit complet vaut $AB=\begin{pmatrix}2\times1+(-1)\times(-2)&2\times4+(-1)\times0\\0\times1+3\times(-2)&0\times4+3\times0\end{pmatrix}=\begin{pmatrix}4&8\\-6&0\end{pmatrix}$ : le coefficient $(1,2)$ est bien $8$.

> **Conclusion.** On obtient $(AB)_{12}=\boxed{8}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'associativité $(AB)C=A(BC)$ est une propriété du produit matriciel lorsque les tailles le permettent : A est vraie. Le produit est distributif sur l'addition : $A(B+C)=AB+AC$ et $(A+B)C=AC+BC$, donc B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Le produit n'est pas commutatif en général : par exemple $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$ donnent $AB\ne BA$, donc C est fausse. Pour $A$ de taille $n\times p$, $AI_p=A$ et $I_nA=A$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Calculer la matrice colonne AB.**
$A$ est de taille $2\times2$, $B$ de taille $2\times1$, donc $AB$ est une colonne à $2$ lignes. Sa première coordonnée est le produit de la ligne $1$ de $A$, $(a\ ;\ 2)$, par la colonne $B=\begin{pmatrix}1\\3\end{pmatrix}$.
**Étape 2 — Calculer.**
La première coordonnée vaut $a\times1+2\times3=a+6$.
**Étape 3 — Contrôler.**
La seconde coordonnée vaut $1\times1+0\times3=1$. Pour $a=4$, on obtient $AB=\begin{pmatrix}10\\1\end{pmatrix}$, ce qui correspond bien à $a+6=10$.

> **Conclusion.** On obtient la première coordonnée $\boxed{a+6}$, soit [code]a+6[/code].`,
    r`**Étape 1 — Calculer AB.**
$AB=\begin{pmatrix}1\times1+1\times1&1\times0+1\times1\\0\times1+1\times1&0\times0+1\times1\end{pmatrix}=\begin{pmatrix}2&1\\1&1\end{pmatrix}$.
**Étape 2 — Calculer BA.**
$BA=\begin{pmatrix}1\times1+0\times0&1\times1+0\times1\\1\times1+1\times0&1\times1+1\times1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.
**Étape 3 — Comparer et écarter les distracteurs.**
Comme $\begin{pmatrix}2&1\\1&1\end{pmatrix}\ne\begin{pmatrix}1&1\\1&2\end{pmatrix}$, on a $AB\ne BA$, proposition D. Les deux produits sont définis et différents de $I_2$, donc A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $AB\ne BA$ ».`,
    r`**Étape 1 — Repérer le coefficient dans le produit.**
$C$ est de taille $2\times3$ et $D$ de taille $3\times2$, donc $CD$ est de taille $2\times2$. Le coefficient $(CD)_{12}$ est le produit de la ligne $1$ de $C$ par la colonne $2$ de $D$.
**Étape 2 — Calculer.**
$(CD)_{12}=2\times2+(-1)\times(-1)+0\times1=4+1+0=5$.
**Étape 3 — Contrôler par le produit complet.**
$CD=\begin{pmatrix}2\times1+(-1)\times0+0\times3&2\times2+(-1)\times(-1)+0\times1\\1\times1+3\times0+2\times3&1\times2+3\times(-1)+2\times1\end{pmatrix}=\begin{pmatrix}2&5\\7&1\end{pmatrix}$. Le coefficient $(1,2)$ est bien $5$.

> **Conclusion.** On obtient $(CD)_{12}=\boxed{5}$.`,
    r`**Étape 1 — Écrire M^2.**
$M^2=M\times M$, donc le coefficient $(M^2)_{12}$ est le produit de la ligne $1$ de $M$, $(1\ ;\ 2)$, par la colonne $2$ de $M$, $\begin{pmatrix}2\\4\end{pmatrix}$.
**Étape 2 — Calculer.**
$(M^2)_{12}=1\times2+2\times4=2+8=10$.
**Étape 3 — Contrôler par le produit complet.**
$M^2=\begin{pmatrix}1\times1+2\times3&1\times2+2\times4\\3\times1+4\times3&3\times2+4\times4\end{pmatrix}=\begin{pmatrix}7&10\\15&22\end{pmatrix}$ : le coefficient $(1,2)$ est bien $10$.

> **Conclusion.** On obtient $(M^2)_{12}=\boxed{10}$, donc la réponse est « 10 ».`,
    r`**Étape 1 — Calculer AB.**
$AB=\begin{pmatrix}1\times2+2\times(-1)&1\times(-4)+2\times2\\2\times2+4\times(-1)&2\times(-4)+4\times2\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ : A est vraie.
**Étape 2 — Vérifier B et C.**
$A$ et $B$ ont des coefficients non nuls ($1$ et $2$ par exemple), donc elles sont non nulles : B est vraie. On vient de trouver deux matrices non nulles dont le produit est nul : C est vraie.
**Étape 3 — Vérifier D.**
$BA=\begin{pmatrix}2\times1+(-4)\times2&2\times2+(-4)\times4\\-1\times1+2\times2&-1\times2+2\times4\end{pmatrix}=\begin{pmatrix}-6&-12\\3&6\end{pmatrix}\ne0$, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Repérer ligne et colonne.**
$(AB)_{21}$ est le produit de la ligne $2$ de $A$, $(3\ ;\ 4)$, par la colonne $1$ de $B$, $\begin{pmatrix}2\\1\end{pmatrix}$.
**Étape 2 — Calculer.**
$(AB)_{21}=3\times2+4\times1=6+4=10$, proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est $(AB)_{11}=1\times2+2\times1=4$ ou un mélange des lignes ; la proposition C est $(AB)_{22}=3\times0+4\times1=4$ ; la proposition D est $2\times2$. Seule A donne le bon coefficient.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Repérer ligne et colonne.**
$(CD)_{21}$ est le produit de la ligne $2$ de $C$, $(1\ ;\ 3\ ;\ 2)$, par la colonne $1$ de $D$, $\begin{pmatrix}1\\0\\3\end{pmatrix}$.
**Étape 2 — Calculer.**
$(CD)_{21}=1\times1+3\times0+2\times3=1+0+6=7$.
**Étape 3 — Contrôler.**
Le produit complet $CD$ vaut $\begin{pmatrix}2&5\\7&1\end{pmatrix}$ : le coefficient $(2,1)$ est bien $7$. On vérifie aussi que $(CD)_{11}=2\times1+(-1)\times0+0\times3=2$.

> **Conclusion.** On obtient $(CD)_{21}=\boxed{7}$.`,
    r`**Étape 1 — Repérer ligne et colonne.**
$(AB)_{21}$ est le produit de la ligne $2$ de $A$, $(a\ ;\ 0)$, par la colonne $1$ de $B$, $\begin{pmatrix}2\\1\end{pmatrix}$.
**Étape 2 — Calculer.**
$(AB)_{21}=a\times2+0\times1=2a$.
**Étape 3 — Contrôler.**
Pour $a=3$, on obtient $6$. En effet $A=\begin{pmatrix}1&1\\3&0\end{pmatrix}$ et $B=\begin{pmatrix}2&0\\1&1\end{pmatrix}$ donnent $AB=\begin{pmatrix}3&1\\6&0\end{pmatrix}$, dont le coefficient $(2,1)$ vaut bien $6$.

> **Conclusion.** On obtient $(AB)_{21}=\boxed{2a}$, soit [code]2*a[/code].`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Si $A$ est de taille $n\times p$ et $B$ de taille $p\times q$, $AB$ est de taille $n\times q$ tandis que $BA$ n'est défini que si $q=n$ : les deux produits n'ont pas toujours la même taille, A est vraie. Pour $A$ de taille $n\times p$, $AI_p=A$ et $I_nA=A$, C est vraie.
**Étape 2 — Vérifier les propositions B et D.**
$(A+B)^2=A^2+AB+BA+B^2$ : cette expression ne se réduit à $A^2+2AB+B^2$ que si $AB=BA$, ce qui n'est pas vrai en général. B est fausse. La multiplication par un scalaire est distributive et $\lambda(AB)=(\lambda A)B=A(\lambda B)$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Repérer ligne et colonne.**
$D$ est de taille $3\times2$ et $C$ de taille $2\times3$, donc $DC$ est de taille $3\times3$. Le coefficient $(DC)_{23}$ est le produit de la ligne $2$ de $D$, $(0\ ;\ -1)$, par la colonne $3$ de $C$, $\begin{pmatrix}0\\2\end{pmatrix}$.
**Étape 2 — Calculer.**
$(DC)_{23}=0\times0+(-1)\times2=-2$.
**Étape 3 — Contrôler par le produit complet.**
$DC=\begin{pmatrix}1\times2+2\times1&1\times(-1)+2\times3&1\times0+2\times2\\0\times2+(-1)\times1&0\times(-1)+(-1)\times3&0\times0+(-1)\times2\\3\times2+1\times1&3\times(-1)+1\times3&3\times0+1\times2\end{pmatrix}=\begin{pmatrix}4&5&4\\-1&-3&-2\\7&0&2\end{pmatrix}$. Le coefficient $(2,3)$ est bien $-2$.

> **Conclusion.** On obtient $(DC)_{23}=\boxed{-2}$.`,
    r`**Étape 1 — Calculer AB.**
$AB=\begin{pmatrix}1\times0+2\times2&1\times1+2\times(-1)\\3\times0+4\times2&3\times1+4\times(-1)\end{pmatrix}=\begin{pmatrix}4&-1\\8&-1\end{pmatrix}$.
**Étape 2 — Calculer BA.**
$BA=\begin{pmatrix}0\times1+1\times3&0\times2+1\times4\\2\times1+(-1)\times3&2\times2+(-1)\times4\end{pmatrix}=\begin{pmatrix}3&4\\-1&0\end{pmatrix}$.
**Étape 3 — Additionner et conclure.**
$AB+BA=\begin{pmatrix}4+3&-1+4\\8-1&-1+0\end{pmatrix}=\begin{pmatrix}7&3\\7&-1\end{pmatrix}$ : le coefficient $(1,1)$ vaut $7$, proposition C. Les propositions A, B et D correspondent à d'autres coefficients ou à un oubli de $BA$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Calculer AB.**
$AB=\begin{pmatrix}1\times1+1\times1&1\times0+1\times1\\0\times1+1\times1&0\times0+1\times1\end{pmatrix}=\begin{pmatrix}2&1\\1&1\end{pmatrix}$.
**Étape 2 — Calculer BA.**
$BA=\begin{pmatrix}1\times1+0\times0&1\times1+0\times1\\1\times1+1\times0&1\times1+1\times1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.
**Étape 3 — Soustraire et écarter les distracteurs.**
$AB-BA=\begin{pmatrix}2-1&1-1\\1-1&1-2\end{pmatrix}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, proposition B. La proposition A est la matrice nulle (ce qui supposerait $AB=BA$), la proposition C est son opposée et la proposition D est une autre matrice. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ ».`,
    r`**Étape 1 — Repérer ligne et colonne.**
$(BA)_{21}$ est le produit de la ligne $2$ de $B$, $(3\ ;\ 1)$, par la colonne $1$ de $A$, $\begin{pmatrix}a\\1\end{pmatrix}$.
**Étape 2 — Calculer.**
$(BA)_{21}=3\times a+1\times1=3a+1$.
**Étape 3 — Contrôler.**
Pour $a=2$, on obtient $7$. En effet $A=\begin{pmatrix}2&0\\1&2\end{pmatrix}$ et $B=\begin{pmatrix}1&1\\3&1\end{pmatrix}$ donnent $BA=\begin{pmatrix}3&2\\7&2\end{pmatrix}$, dont le coefficient $(2,1)$ vaut bien $7$.

> **Conclusion.** On obtient $(BA)_{21}=\boxed{3a+1}$, soit [code]3*a+1[/code].`,
  ],
  "exp-matrices-methodes-s1": [
    r`**Étape 1 — Calculer les premières puissances.**
$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ et $A^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}$.
**Étape 2 — Conjecturer puis démontrer par récurrence.**
On conjecture $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ pour tout $n\ge0$. Initialisation : $A^0=I_2$ convient. Hérédité : si $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$, alors $A^{n+1}=A^nA=\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$.
**Étape 3 — Écarter les distracteurs.**
Pour $n=2$, la proposition B donne $\begin{pmatrix}1&0\\2&1\end{pmatrix}$, la C donne $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ et la D donne $\begin{pmatrix}1&2\\0&2\end{pmatrix}$, toutes différentes de $A^2$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}1&n\\0&1\end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer B^2 puis B^4.**
$B=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, donc $B^2=\begin{pmatrix}4&0\\0&9\end{pmatrix}$ et $B^4=(B^2)^2=\begin{pmatrix}16&0\\0&81\end{pmatrix}$.
**Étape 2 — Lire le coefficient demandé.**
Le coefficient situé ligne $2$, colonne $2$ vaut $81$.
**Étape 3 — Contrôler par la règle des matrices diagonales.**
Pour une matrice diagonale, on élève chaque coefficient diagonal à la puissance $4$ : $2^4=16$ et $3^4=81$. On retrouve bien le résultat, et la matrice $B^4$ est encore diagonale.

> **Conclusion.** On obtient $(B^4)_{22}=\boxed{81}$.`,
    r`**Étape 1 — Calculer C^2.**
$C=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, donc $C^2=\begin{pmatrix}1&4\\0&1\end{pmatrix}$.
**Étape 2 — Reconnaître la formule du binôme.**
On écrit $C=I_2+N$ avec $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$. Comme $N^2=0$, la formule du binôme donne $C^n=I_2+nN=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$.
**Étape 3 — Appliquer à n = 5.**
$(C^5)_{12}=2\times5=10$.
**Étape 4 — Contrôler par récurrence.**
Si $C^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$, alors $C^{n+1}=\begin{pmatrix}1&2n\\0&1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}1&2n+2\\0&1\end{pmatrix}$. Pour $n=5$, on obtient bien $10$.

> **Conclusion.** On obtient $(C^5)_{12}=\boxed{10}$, donc la réponse est « 10 ».`,
    r`**Étape 1 — Identifier une matrice diagonale.**
$D=\begin{pmatrix}1&0\\0&2\end{pmatrix}$ est diagonale, donc $D^n=\begin{pmatrix}1^n&0\\0&2^n\end{pmatrix}=\begin{pmatrix}1&0\\0&2^n\end{pmatrix}$.
**Étape 2 — Lire le coefficient demandé.**
Le coefficient ligne $2$, colonne $2$ vaut $2^n$.
**Étape 3 — Contrôler sur les premiers entiers.**
Pour $n=1$, on retrouve $D_{22}=2$ ; pour $n=3$, $D^3=\begin{pmatrix}1&0\\0&8\end{pmatrix}$ et $2^3=8$. La formule vaut aussi pour $n=0$ car $2^0=1$ et $D^0=I_2$.

> **Conclusion.** On obtient $(D^n)_{22}=\boxed{2^n}$, soit [code]2^n[/code].`,
    r`**Étape 1 — Décomposer A en I_3 + N.**
$A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}=I_3+N$ avec $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. On calcule $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ et $N^3=0$.
**Étape 2 — Appliquer le binôme de Newton.**
Comme $I_3$ et $N$ commutent, $A^n=I_3+nN+\binom{n}{2}N^2$. Le coefficient $(A^n)_{13}$ ne reçoit de contribution que du terme $\binom{n}{2}N^2$, donc $(A^n)_{13}=\binom{n}{2}=\dfrac{n(n-1)}{2}$.
**Étape 3 — Écarter les distracteurs.**
Pour $n=2$, $A^2=\begin{pmatrix}1&2&1\\0&1&2\\0&0&1\end{pmatrix}$, donc $(A^2)_{13}=1$. La proposition A donne $4$, la B donne $3$, la D donne $2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{n(n-1)}{2}$ ».`,
    r`**Étape 1 — Écrire A comme binôme.**
$A=\begin{pmatrix}1&3\\0&1\end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix}0&3\\0&0\end{pmatrix}$. Comme $N^2=0$, $A^n=I_2+nN=\begin{pmatrix}1&3n\\0&1\end{pmatrix}$.
**Étape 2 — Appliquer à n = 6.**
$(A^6)_{12}=3\times6=18$.
**Étape 3 — Contrôler par récurrence.**
Pour $n=1$, $A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. Si $A^n=\begin{pmatrix}1&3n\\0&1\end{pmatrix}$, alors $A^{n+1}=\begin{pmatrix}1&3n\\0&1\end{pmatrix}\begin{pmatrix}1&3\\0&1\end{pmatrix}=\begin{pmatrix}1&3(n+1)\\0&1\end{pmatrix}$. Pour $n=6$, on obtient bien $18$.

> **Conclusion.** On obtient $(A^6)_{12}=\boxed{18}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $A=\alpha I+N$, alors $\alpha I$ et $N$ commutent et la formule du binôme s'applique : $A^n=\sum_{k=0}^{n}\binom{n}{k}\alpha^{n-k}N^k$. La proposition A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Si $N^r=0$, alors $N^k=0$ pour tout $k\ge r$, donc seuls les termes $k<r$ restent non nuls : B est vraie. Si $A=PDP^{-1}$ avec $D$ diagonale, alors $A^n=PD^nP^{-1}$ et non $P^nD^nP^{-n}$ : C est fausse.
**Étape 3 — Vérifier la proposition D.**
Par convention, $A^0=I$ pour toute matrice carrée $A$, donc D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer P^{-1}.**
$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ a pour déterminant $1$, donc $P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$.
**Étape 2 — Calculer A^n = P D^n P^{-1}.**
$D^n=\begin{pmatrix}2^n&0\\0&5^n\end{pmatrix}$, donc $PD^n=\begin{pmatrix}2^n&5^n\\0&5^n\end{pmatrix}$, puis $A^n=\begin{pmatrix}2^n&5^n\\0&5^n\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}2^n&5^n-2^n\\0&5^n\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^n)_{12}=5^n-2^n$.
**Étape 4 — Contrôler pour n = 1.**
On trouve $5-2=3$, et $A=PDP^{-1}=\begin{pmatrix}2&3\\0&5\end{pmatrix}$ a bien pour coefficient $(1,2)$ la valeur $3$.

> **Conclusion.** On obtient $(A^n)_{12}=\boxed{5^n-2^n}$, soit [code]5^n-2^n[/code].`,
    r`**Étape 1 — Calculer A^2.**
$A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, donc $A^2=\begin{pmatrix}1&4\\0&1\end{pmatrix}$.
**Étape 2 — Conjecturer et démontrer.**
On conjecture $A^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$ pour tout $n\ge0$. Initialisation : $A^0=I_2$ convient. Hérédité : $A^{n+1}=\begin{pmatrix}1&2n\\0&1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}1&2n+2\\0&1\end{pmatrix}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A confond $2n$ et $2^n$. La proposition C donne $(2,2)$ égal à $2n$ au lieu de $1$. La proposition D donne $(1,1)$ égal à $n$ au lieu de $1$ dès que $n\ge2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix}1&2n\\0&1\end{pmatrix}$ ».`,
    r`**Étape 1 — Décomposer A en I_3 + N.**
$A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}=I_3+N$ avec $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. On calcule $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ et $N^3=0$.
**Étape 2 — Appliquer le binôme de Newton.**
$A^4=I_3+4N+\binom{4}{2}N^2=I_3+4N+6N^2$.
**Étape 3 — Lire le coefficient.**
Seul le terme $6N^2$ possède un coefficient non nul en position $(1,3)$, donc $(A^4)_{13}=6$.
**Étape 4 — Contrôler.**
$A^2=\begin{pmatrix}1&2&1\\0&1&2\\0&0&1\end{pmatrix}$, $A^3=\begin{pmatrix}1&3&3\\0&1&3\\0&0&1\end{pmatrix}$ et $A^4=\begin{pmatrix}1&4&6\\0&1&4\\0&0&1\end{pmatrix}$ : on retrouve bien $6$.

> **Conclusion.** On obtient $(A^4)_{13}=\boxed{6}$.`,
    r`**Étape 1 — Calculer A^2 directement.**
$A=\begin{pmatrix}-1&2\\-4&5\end{pmatrix}$, donc $A^2=\begin{pmatrix}(-1)^2+2\times(-4)&(-1)\times2+2\times5\\(-4)\times(-1)+5\times(-4)&(-4)\times2+5\times5\end{pmatrix}=\begin{pmatrix}-7&8\\-16&17\end{pmatrix}$.
**Étape 2 — Lire le coefficient.**
$(A^2)_{12}=8$.
**Étape 3 — Contrôler par la diagonalisation.**
Avec $A=PDP^{-1}$, $D=\begin{pmatrix}1&0\\0&3\end{pmatrix}$ et $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, on obtient $A^n=\begin{pmatrix}2-3^n&3^n-1\\2-2\times3^n&2\times3^n-1\end{pmatrix}$, d'où $(A^2)_{12}=3^2-1=8$.

> **Conclusion.** On obtient $(A^2)_{12}=\boxed{8}$, donc la réponse est « 8 ».`,
    r`**Étape 1 — Calculer P^{-1}.**
$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ a pour déterminant $1\times2-1\times1=1$, donc $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$.
**Étape 2 — Calculer A^n = P D^n P^{-1}.**
$D^n=\begin{pmatrix}1&0\\0&3^n\end{pmatrix}$, donc $PD^n=\begin{pmatrix}1&3^n\\1&2\times3^n\end{pmatrix}$ et $A^n=\begin{pmatrix}1&3^n\\1&2\times3^n\end{pmatrix}\begin{pmatrix}2&-1\\-1&1\end{pmatrix}=\begin{pmatrix}2-3^n&3^n-1\\2-2\times3^n&2\times3^n-1\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^n)_{12}=3^n-1$.
**Étape 4 — Contrôler pour n = 1.**
On trouve $3-1=2$, et le coefficient $(1,2)$ de $A$ vaut bien $2$.

> **Conclusion.** On obtient $(A^n)_{12}=\boxed{3^n-1}$, soit [code]3^n-1[/code].`,
    r`**Étape 1 — Calculer M^n.**
$M=\begin{pmatrix}1&1\\0&1\end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$, donc $M^n=I_2+nN=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.
**Étape 2 — Calculer M^{-n}.**
$M$ est inversible car son déterminant vaut $1$, et $M^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}=I_2-N$. Donc $M^{-n}=(M^{-1})^n=I_2-nN=\begin{pmatrix}1&-n\\0&1\end{pmatrix}$.
**Étape 3 — Additionner et écarter les distracteurs.**
$M^n+M^{-n}=\begin{pmatrix}2&0\\0&2\end{pmatrix}=2I_2$ : proposition A. Les propositions C et D oublient que les termes en $n$ s'annulent, et la proposition B est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $2I_2$ ».`,
    r`**Étape 1 — Décomposer A.**
$A=\begin{pmatrix}3&1\\0&3\end{pmatrix}=3I_2+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$.
**Étape 2 — Appliquer le binôme de Newton.**
Comme $3I_2$ et $N$ commutent, $A^n=3^nI_2+n\,3^{n-1}N=\begin{pmatrix}3^n&n\,3^{n-1}\\0&3^n\end{pmatrix}$.
**Étape 3 — Appliquer à n = 3.**
$(A^3)_{12}=3\times3^2=27$.
**Étape 4 — Contrôler.**
$A^2=\begin{pmatrix}9&6\\0&9\end{pmatrix}$ et $A^3=A^2A=\begin{pmatrix}27&27\\0&27\end{pmatrix}$ : on retrouve bien $(A^3)_{12}=27$.

> **Conclusion.** On obtient $(A^3)_{12}=\boxed{27}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $A=PDP^{-1}$, alors $A^n=PD^nP^{-1}$ car les $P^{-1}P$ intermédiaires se simplifient : A est vraie. Pour $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}=2I_2+N$ avec $N^2=0$, le binôme donne $A^n=2^nI_2+n\,2^{n-1}N=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$(AB)^2=ABAB$ n'est égal à $A^2B^2$ que si $AB=BA$ : C est fausse en général. Si $A^2=I_2$, alors $A^{2k}=(A^2)^k=I_2$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Décomposer A.**
$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}=2I_2+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$.
**Étape 2 — Appliquer le binôme de Newton.**
Comme $2I_2$ et $N$ commutent, $A^n=(2I_2)^n+n(2I_2)^{n-1}N=2^nI_2+n\,2^{n-1}N=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}$ pour $n\ge1$.
**Étape 3 — Lire le coefficient.**
$(A^n)_{12}=n\,2^{n-1}$.
**Étape 4 — Contrôler.**
Pour $n=1$ : $1\times2^0=1$, ce qui est le coefficient $(1,2)$ de $A$. Pour $n=3$ : $3\times2^2=12$ et $A^3=\begin{pmatrix}8&12\\0&8\end{pmatrix}$.

> **Conclusion.** On obtient $(A^n)_{12}=\boxed{n\,2^{n-1}}$, soit [code]n*2^(n-1)[/code].`,
    r`**Étape 1 — Écrire A = 2I_3 + N.**
$A=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}=2I_3+N$ avec $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$, $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ et $N^3=0$.
**Étape 2 — Développer par le binôme.**
$A^n=2^nI_3+n\,2^{n-1}N+\binom{n}{2}2^{n-2}N^2$, donc $(A^n)_{13}=\binom{n}{2}2^{n-2}=\dfrac{n(n-1)}{2}2^{n-2}$.
**Étape 3 — Écarter les distracteurs.**
Pour $n=2$, $A^2=\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$, donc $(A^2)_{13}=1$. La proposition A donne $2$, la B donne $4$, la D donne $\frac{1}{2}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{n(n-1)}{2}2^{n-2}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $N^r=0$, alors $N^k=0$ pour $k\ge r$. Dans $A^n=(I+N)^n=\sum_{k=0}^{n}\binom{n}{k}N^k$, seuls les termes $k\le r-1$ subsistent : A est vraie. Pour $D$ diagonale, $D^n$ s'obtient en élevant chaque coefficient diagonal à la puissance $n$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Pour $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, on a $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ : initialisation $A^0=I_2$, hérédité $A^{n+1}=A^nA=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
La matrice nulle vérifie $0^n=0$, or elle n'est pas inversible : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Exprimer chaque terme de la somme.**
$A=I_2+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$, donc $A^k=I_2+kN=\begin{pmatrix}1&k\\0&1\end{pmatrix}$ pour tout $k\ge0$.
**Étape 2 — Sommer.**
$S_n=\sum_{k=0}^{n-1}A^k=\sum_{k=0}^{n-1}(I_2+kN)=nI_2+\left(\sum_{k=0}^{n-1}k\right)N=nI_2+\dfrac{n(n-1)}{2}N=\begin{pmatrix}n&\frac{n(n-1)}{2}\\0&n\end{pmatrix}$.
**Étape 3 — Écarter les distracteurs.**
Pour $n=2$, $S_2=I_2+A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. La proposition A donne $(1,2)=3$, la B donne $4$ et la C donne un coefficient $(2,2)$ égal à $1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix}n&\frac{n(n-1)}{2}\\0&n\end{pmatrix}$ ».`,
    r`**Étape 1 — Préparer la diagonalisation.**
$P=\begin{pmatrix}1&1\\2&1\end{pmatrix}$ a pour déterminant $1-2=-1$, donc $P^{-1}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$. On vérifie $PDP^{-1}=\begin{pmatrix}1&2\\2&2\end{pmatrix}\begin{pmatrix}-1&1\\2&-1\end{pmatrix}=\begin{pmatrix}3&-1\\2&0\end{pmatrix}=A$.
**Étape 2 — Calculer A^{10}.**
$A^{10}=PD^{10}P^{-1}$ avec $D^{10}=\begin{pmatrix}1&0\\0&2^{10}\end{pmatrix}$, donc $PD^{10}=\begin{pmatrix}1&2^{10}\\2&2^{10}\end{pmatrix}$ et $A^{10}=\begin{pmatrix}1&1024\\2&1024\end{pmatrix}\begin{pmatrix}-1&1\\2&-1\end{pmatrix}=\begin{pmatrix}2047&-1023\\2046&-1022\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{10})_{11}=2^{11}-1=2048-1=2047$.
**Étape 4 — Contrôler.**
Sur la première ligne : $1\times(-1)+1024\times2=2047$. Pour $n=1$, la formule $2^{n+1}-1$ redonne bien $3=A_{11}$.

> **Conclusion.** On obtient $(A^{10})_{11}=\boxed{2047}$.`,
  ],
  "exp-matrices-methodes-s2": [
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, $\det(A)=2\times3-1\times5=6-5=1$.
**Étape 2 — Appliquer la formule de l'inverse.**
Comme $\det(A)\ne0$, $A$ est inversible et $A^{-1}=\dfrac{1}{1}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$ : proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B n'échange pas $a$ et $d$ ; la proposition C échange les coefficients $-1$ et $-5$ ; la proposition D est l'opposée de $A^{-1}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, on a $a=4$, $b=1$, $c=2$ et $d=3$.
**Étape 2 — Calculer le déterminant.**
$\det(A)=ad-bc=4\times3-1\times2=12-2=10$.
**Étape 3 — Contrôler.**
Le déterminant est non nul, donc $A$ est inversible. La formule donne $A^{-1}=\dfrac{1}{10}\begin{pmatrix}3&-1\\-2&4\end{pmatrix}$, et le produit $AA^{-1}$ redonne bien $I_2$.

> **Conclusion.** On obtient $\det(A)=\boxed{10}$.`,
    r`**Étape 1 — Reconnaître une matrice diagonale.**
$A=\begin{pmatrix}2&0\\0&5\end{pmatrix}$ est diagonale et ses coefficients diagonaux $2$ et $5$ sont non nuls, donc $A$ est inversible avec $\det(A)=2\times5=10$.
**Étape 2 — Calculer A^{-1}.**
En inversant chaque coefficient diagonal : $A^{-1}=\begin{pmatrix}\frac{1}{2}&0\\0&\frac{1}{5}\end{pmatrix}$.
**Étape 3 — Lire le coefficient demandé.**
$(A^{-1})_{22}=\frac{1}{5}=0{,}2$.
**Étape 4 — Contrôler.**
$AA^{-1}=\begin{pmatrix}2\times\frac{1}{2}&0\\0&5\times\frac{1}{5}\end{pmatrix}=I_2$, ce qui confirme le résultat.

> **Conclusion.** On obtient $(A^{-1})_{22}=\boxed{0.2}$, donc la réponse est « 0.2 ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}a&1\\0&1\end{pmatrix}$, $\det(A)=a\times1-1\times0=a$. Comme $a\ne0$, $A$ est inversible.
**Étape 2 — Appliquer la formule.**
$A^{-1}=\dfrac{1}{a}\begin{pmatrix}1&-1\\0&a\end{pmatrix}=\begin{pmatrix}\frac{1}{a}&-\frac{1}{a}\\0&1\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{11}=\frac{1}{a}$.
**Étape 4 — Contrôler.**
Le produit $AA^{-1}$ a pour coefficient $(1,1)$ : $a\times\frac{1}{a}+1\times0=1$, et pour coefficient $(1,2)$ : $a\times\left(-\frac{1}{a}\right)+1\times1=0$. Pour $a=2$, on retrouve $\frac{1}{2}$.

> **Conclusion.** On obtient $(A^{-1})_{11}=\boxed{\dfrac{1}{a}}$, soit [code]1/a[/code].`,
    r`**Étape 1 — Écrire le système sous forme matricielle.**
Le système $2x+y=5$ et $x+3y=5$ s'écrit $AX=B$ avec $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$ et $B=\begin{pmatrix}5\\5\end{pmatrix}$.
**Étape 2 — Calculer A^{-1}.**
$\det(A)=2\times3-1\times1=5$, donc $A^{-1}=\dfrac{1}{5}\begin{pmatrix}3&-1\\-1&2\end{pmatrix}$.
**Étape 3 — Résoudre et écarter les distracteurs.**
$X=A^{-1}B=\dfrac{1}{5}\begin{pmatrix}3&-1\\-1&2\end{pmatrix}\begin{pmatrix}5\\5\end{pmatrix}=\dfrac{1}{5}\begin{pmatrix}10\\5\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$ : proposition C. Les autres couples ne vérifient pas les deux équations.

> **Conclusion.** La bonne réponse est la proposition C : « $(2\ ;\ 1)$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}2&3\\1&2\end{pmatrix}$, $\det(A)=2\times2-3\times1=4-3=1$.
**Étape 2 — Calculer A^{-1}.**
$A^{-1}=\dfrac{1}{1}\begin{pmatrix}2&-3\\-1&2\end{pmatrix}=\begin{pmatrix}2&-3\\-1&2\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{12}=-3$.
**Étape 4 — Contrôler.**
$(AA^{-1})_{12}=2\times(-3)+3\times2=0$ et $(A^{-1}A)_{11}=2\times2+(-3)\times1=4-3=1$ : les produits valent bien $I_2$.

> **Conclusion.** On obtient $(A^{-1})_{12}=\boxed{-3}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ de déterminant $ad-bc\ne0$, la formule $A^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ est exacte : A est vraie. En prenant le déterminant de $AA^{-1}=I_2$, on obtient $\det(A)\det(A^{-1})=1$, donc $\det(A^{-1})=\frac{1}{\det(A)}$ : C est vraie.
**Étape 2 — Vérifier les propositions B et D.**
L'égalité correcte est $(AB)^{-1}=B^{-1}A^{-1}$, et non $A^{-1}B^{-1}$ : B est fausse. Le déterminant n'est pas additif ; par exemple $\det(I_2+I_2)=\det(2I_2)=4$ alors que $\det(I_2)+\det(I_2)=2$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}a&2\\0&3\end{pmatrix}$ avec $a\ne0$, $\det(A)=a\times3-2\times0=3a\ne0$, donc $A$ est inversible.
**Étape 2 — Appliquer la formule de l'inverse.**
$A^{-1}=\dfrac{1}{3a}\begin{pmatrix}3&-2\\0&a\end{pmatrix}=\begin{pmatrix}\frac{1}{a}&-\frac{2}{3a}\\0&\frac{1}{3}\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{12}=-\dfrac{2}{3a}$.
**Étape 4 — Contrôler.**
$(AA^{-1})_{12}=a\times\left(-\frac{2}{3a}\right)+2\times\frac{1}{3}=-\frac{2}{3}+\frac{2}{3}=0$. Pour $a=2$, on obtient $-\frac{2}{6}=-\frac{1}{3}$.

> **Conclusion.** On obtient $(A^{-1})_{12}=\boxed{-\dfrac{2}{3a}}$, soit [code]-2/(3*a)[/code].`,
    r`**Étape 1 — Calculer le déterminant de la matrice des coefficients.**
Le système $x+2y=3$ et $2x+4y=7$ a pour matrice $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$, de déterminant $1\times4-2\times2=0$.
**Étape 2 — Interpréter.**
Comme $\det(A)=0$, $A$ n'est pas inversible : le système n'a soit aucune solution, soit une infinité de solutions.
**Étape 3 — Trancher par combinaison.**
En multipliant la première équation par $2$, on obtient $2x+4y=6$, ce qui contredit la seconde $2x+4y=7$. Le système n'a donc aucune solution : proposition B. Les propositions A et D sont exclues par $\det(A)=0$.

> **Conclusion.** La bonne réponse est la proposition B : « aucune solution ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}3&1\\2&1\end{pmatrix}$, $\det(A)=3\times1-1\times2=3-2=1$.
**Étape 2 — Calculer A^{-1}.**
$A^{-1}=\dfrac{1}{1}\begin{pmatrix}1&-1\\-2&3\end{pmatrix}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$.
**Étape 3 — Lire le coefficient demandé.**
Le coefficient ligne $2$, colonne $1$ vaut $(A^{-1})_{21}=-2$.
**Étape 4 — Contrôler.**
$(AA^{-1})_{21}=2\times1+1\times(-2)=0$ et $(AA^{-1})_{22}=2\times(-1)+1\times3=1$ : la deuxième ligne du produit vaut bien $(0\ ;\ 1)$.

> **Conclusion.** On obtient $(A^{-1})_{21}=\boxed{-2}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}4&1\\2&1\end{pmatrix}$, $\det(A)=4\times1-1\times2=2\ne0$ : $A$ est inversible.
**Étape 2 — Appliquer la formule.**
$A^{-1}=\dfrac{1}{2}\begin{pmatrix}1&-1\\-2&4\end{pmatrix}=\begin{pmatrix}0{,}5&-0{,}5\\-1&2\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{11}=0{,}5$.
**Étape 4 — Contrôler.**
$4\times0{,}5+1\times(-1)=2-1=1$ et $2\times0{,}5+1\times(-1)=0$ : les produits redonnent bien la première colonne de $I_2$.

> **Conclusion.** On obtient $(A^{-1})_{11}=\boxed{0.5}$, donc la réponse est « 0.5 ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}a&1\\2&3\end{pmatrix}$, $\det(A)=3a-2$. La matrice est inversible si et seulement si $a\ne\frac{2}{3}$.
**Étape 2 — Appliquer la formule.**
$A^{-1}=\dfrac{1}{3a-2}\begin{pmatrix}3&-1\\-2&a\end{pmatrix}=\begin{pmatrix}\frac{3}{3a-2}&-\frac{1}{3a-2}\\-\frac{2}{3a-2}&\frac{a}{3a-2}\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{11}=\dfrac{3}{3a-2}$.
**Étape 4 — Contrôler.**
$(AA^{-1})_{11}=a\times\frac{3}{3a-2}+1\times\left(-\frac{2}{3a-2}\right)=\frac{3a-2}{3a-2}=1$. Pour $a=1$, on obtient $\frac{3}{1}=3$.

> **Conclusion.** On obtient $(A^{-1})_{11}=\boxed{\dfrac{3}{3a-2}}$, soit [code]3/(3*a-2)[/code].`,
    r`**Étape 1 — Calculer AB.**
$AB=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix}=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, de déterminant $2\times1-1\times1=1$.
**Étape 2 — Inverser AB.**
$(AB)^{-1}=\dfrac{1}{1}\begin{pmatrix}1&-1\\-1&2\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ : proposition C.
**Étape 3 — Retrouver par l'ordre correct et écarter les distracteurs.**
$(AB)^{-1}=B^{-1}A^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. La proposition A est $A^{-1}B^{-1}$, ordre incorrect ; B est $AB$ et D est $BA$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}5&2\\3&1\end{pmatrix}$, $\det(A)=5\times1-2\times3=5-6=-1\ne0$, donc $A$ est inversible.
**Étape 2 — Appliquer la formule.**
$A^{-1}=\dfrac{1}{-1}\begin{pmatrix}1&-2\\-3&5\end{pmatrix}=\begin{pmatrix}-1&2\\3&-5\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{22}=-5$.
**Étape 4 — Contrôler.**
$(AA^{-1})_{11}=5\times(-1)+2\times3=1$ et $(AA^{-1})_{12}=5\times2+2\times(-5)=0$ : la première ligne du produit vaut bien $(1\ ;\ 0)$.

> **Conclusion.** On obtient $(A^{-1})_{22}=\boxed{-5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $ad-bc=0$, la matrice $A$ n'est pas inversible : le système $AX=B$ n'a soit aucune solution, soit une infinité de solutions (droites parallèles distinctes ou confondues) : A est vraie. Si $A$ est inversible, en multipliant $AX=B$ par $A^{-1}$ à gauche, on obtient l'unique solution $X=A^{-1}B$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour $A$ et $B$ inversibles, $(AB)^{-1}=B^{-1}A^{-1}$ : C est vraie. La formule correcte échange $a$ et $d$ et change les signes de $b$ et $c$, donc $A^{-1}\ne\frac{1}{\det(A)}A$ en général : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix}a&1\\1&a\end{pmatrix}$, $\det(A)=a^2-1$. La matrice est inversible si et seulement si $a\ne1$ et $a\ne-1$.
**Étape 2 — Appliquer la formule.**
$A^{-1}=\dfrac{1}{a^2-1}\begin{pmatrix}a&-1\\-1&a\end{pmatrix}$.
**Étape 3 — Lire le coefficient.**
$(A^{-1})_{11}=\dfrac{a}{a^2-1}$.
**Étape 4 — Contrôler.**
$(AA^{-1})_{11}=a\times\frac{a}{a^2-1}+1\times\left(-\frac{1}{a^2-1}\right)=\frac{a^2-1}{a^2-1}=1$. Pour $a=2$, on obtient $\frac{2}{3}$.

> **Conclusion.** On obtient $(A^{-1})_{11}=\boxed{\dfrac{a}{a^2-1}}$, soit [code]a/(a^2-1)[/code].`,
    r`**Étape 1 — Écrire la matrice du système.**
Le système $mx+y=1$ et $x+my=2$ a pour matrice $A=\begin{pmatrix}m&1\\1&m\end{pmatrix}$.
**Étape 2 — Calculer le déterminant.**
$\det(A)=m\times m-1\times1=m^2-1=(m-1)(m+1)$.
**Étape 3 — Conclure et écarter les distracteurs.**
Le système admet une unique solution si et seulement si $A$ est inversible, c'est-à-dire $\det(A)\ne0$, soit $m\ne1$ et $m\ne-1$ : proposition C. Les propositions A et B n'excluent qu'une seule valeur, la proposition D oublie que $m=1$ et $m=-1$ sont à exclure.

> **Conclusion.** La bonne réponse est la proposition C : « $m\ne1$ et $m\ne-1$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $\det(A)=0$, le système $AX=B$ n'a jamais une solution unique : il peut avoir une infinité de solutions lorsque les équations sont compatibles, donc A est fausse et B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Pour $A=\begin{pmatrix}2&4\\1&2\end{pmatrix}$, $\det(A)=2\times2-4\times1=0$ : $A$ n'est pas inversible, C est vraie. Si $A$ et $B$ sont inversibles, $(AB)(B^{-1}A^{-1})=I_2$ et $\det(AB)=\det(A)\det(B)\ne0$, donc $AB$ est inversible : D est vraie.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Calculer le déterminant.**
Le système $x+my=1$ et $mx+y=1$ a pour matrice $A=\begin{pmatrix}1&m\\ m&1\end{pmatrix}$, de déterminant $1-m^2$.
**Étape 2 — Étudier les cas où le déterminant s'annule.**
Pour $m=1$, les deux équations sont $x+y=1$ : le système admet une infinité de solutions. Pour $m=-1$, les équations sont $x-y=1$ et $-x+y=1$, soit $x-y=1$ et $x-y=-1$ : elles sont incompatibles, donc aucune solution.
**Étape 3 — Conclure et écarter les distracteurs.**
L'infinité de solutions n'arrive que pour $m=1$, proposition D. La proposition A donne le cas incompatible, la B le cas inversible et la C oublie que $m=-1$ ne convient pas.

> **Conclusion.** La bonne réponse est la proposition D : « $m=1$ ».`,
    r`**Étape 1 — Mettre le problème en équations.**
Soit $a$ le nombre de produits A et $b$ le nombre de produits B. Les heures utilisées donnent $3a+b=100$ sur la machine M1 et $a+2b=80$ sur la machine M2.
**Étape 2 — Résoudre par la matrice inverse.**
La matrice du système est $A=\begin{pmatrix}3&1\\1&2\end{pmatrix}$, de déterminant $3\times2-1\times1=5$, donc $A^{-1}=\dfrac{1}{5}\begin{pmatrix}2&-1\\-1&3\end{pmatrix}$. Ainsi $\begin{pmatrix}a\\ b\end{pmatrix}=A^{-1}\begin{pmatrix}100\\80\end{pmatrix}=\dfrac{1}{5}\begin{pmatrix}200-80\\-100+240\end{pmatrix}=\begin{pmatrix}24\\28\end{pmatrix}$.
**Étape 3 — Vérifier et conclure.**
$3\times24+28=100$ et $24+2\times28=80$ : les deux contraintes sont saturées. L'entreprise fabrique $24$ produits A.

> **Conclusion.** On obtient $a=\boxed{24}$.`,
  ],
  "exp-matrices-methodes-s3": [
    r`**Étape 1 — Écrire le système couplé.**
Avec $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, la relation $U_{n+1}=AU_n$ donne $a_{n+1}=a_n+b_n$ et $b_{n+1}=2b_n$.
**Étape 2 — Calculer U_1.**
$U_0=\begin{pmatrix}0\\1\end{pmatrix}$, donc $U_1=\begin{pmatrix}1&1\\0&2\end{pmatrix}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}0+1\\0+2\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$ : proposition A.
**Étape 3 — Écarter les distracteurs.**
Les propositions B, C et D ne vérifient pas $b_1=2b_0=2$ ou $a_1=a_0+b_0=1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}1\\2\end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer U_1.**
$U_1=AU_0=\begin{pmatrix}2&1\\0&1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2\times1+1\times1\\0\times1+1\times1\end{pmatrix}=\begin{pmatrix}3\\1\end{pmatrix}$.
**Étape 2 — Calculer U_2.**
$U_2=AU_1=\begin{pmatrix}2&1\\0&1\end{pmatrix}\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}6+1\\1\end{pmatrix}=\begin{pmatrix}7\\1\end{pmatrix}$.
**Étape 3 — Lire et contrôler.**
La première coordonnée de $U_2$ vaut $7$. On contrôle avec le système couplé $b_n=1$ et $a_{n+1}=2a_n+1$ : $a_0=1$, $a_1=3$, $a_2=7$.

> **Conclusion.** On obtient $a_2=\boxed{7}$.`,
    r`**Étape 1 — Écrire les deux récurrences.**
$U_{n+1}=AU_n$ donne $a_{n+1}=a_n+b_n$ et $b_{n+1}=2b_n$, avec $a_0=0$ et $b_0=1$.
**Étape 2 — Calculer les premiers termes.**
$b_n=2^n$, donc $U_1=\begin{pmatrix}1\\2\end{pmatrix}$, $U_2=\begin{pmatrix}1+2\\4\end{pmatrix}=\begin{pmatrix}3\\4\end{pmatrix}$ et $U_3=\begin{pmatrix}3+4\\8\end{pmatrix}=\begin{pmatrix}7\\8\end{pmatrix}$.
**Étape 3 — Lire la première coordonnée.**
$a_3=7$, ce qui est cohérent avec la formule $a_n=2^n-1$ : $2^3-1=7$.

> **Conclusion.** On obtient $a_3=\boxed{7}$, donc la réponse est « 7 ».`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$, donc $A^n=I_2+nN=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.
**Étape 2 — Appliquer à U_0.**
$U_n=A^nU_0=\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}n\\1\end{pmatrix}$.
**Étape 3 — Lire la première coordonnée.**
$a_n=n$. Pour $n=1$, on retrouve $U_1=\begin{pmatrix}1\\1\end{pmatrix}$ ; pour $n=2$, $U_2=\begin{pmatrix}2\\1\end{pmatrix}$.

> **Conclusion.** On obtient $a_n=\boxed{n}$, soit [code]n[/code].`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ est diagonale, donc $A^n=\begin{pmatrix}2^n&0\\0&3^n\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}2^n&0\\0&3^n\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2^n\\3^n\end{pmatrix}$.
**Étape 3 — Conclure et écarter les distracteurs.**
La première coordonnée vaut $a_n=2^n$ : proposition B. La proposition A confond $2^n$ et $2n$, la C donne $n^2$ et la D donne la seconde coordonnée $3^n$.

> **Conclusion.** La bonne réponse est la proposition B : « $2^n$ ».`,
    r`**Étape 1 — Justifier la formule de A^n.**
Pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, on vérifie par récurrence que $A^n=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}$ : c'est vrai pour $n=0$, et $A^{n+1}=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}\begin{pmatrix}1&1\\0&2\end{pmatrix}=\begin{pmatrix}1&2^{n+1}-1\\0&2^{n+1}\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}2^n-1\\2^n\end{pmatrix}$.
**Étape 3 — Appliquer à n = 4.**
$a_4=2^4-1=15$.

> **Conclusion.** On obtient $a_4=\boxed{15}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Par récurrence, $U_n=A^nU_0$ pour tout $n\in\mathbb{N}$ : A est vraie. Pour $A=\begin{pmatrix}\alpha&\beta\\ \gamma&\delta\end{pmatrix}$ et $U_n=\begin{pmatrix}a_n\\ b_n\end{pmatrix}$, la relation $U_{n+1}=AU_n$ donne $a_{n+1}=\alpha a_n+\beta b_n$ et $b_{n+1}=\gamma a_n+\delta b_n$ : D est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Pour une matrice ligne $V_n$, $V_{n+1}=V_nA$ conduit par récurrence à $V_n=V_0A^n$ : B est vraie. En revanche, $U_nA$ n'est pas défini en général (matrice $2\times1$ fois matrice $2\times2$) et $A$ se place à gauche : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Résoudre la récurrence de b_n.**
$b_{n+1}=2b_n$ avec $b_0=1$ donne $b_n=2^n$.
**Étape 2 — Sommer pour a_n.**
$a_{n+1}-a_n=b_n=2^n$ avec $a_0=0$, donc $a_n=\sum_{k=0}^{n-1}2^k=2^n-1$.
**Étape 3 — Contrôler.**
Pour $n=1$ : $a_1=1$ ; pour $n=2$ : $a_2=3$ ; pour $n=3$ : $a_3=7$, ce qui correspond aux calculs directs $U_1=\begin{pmatrix}1\\2\end{pmatrix}$, $U_2=\begin{pmatrix}3\\4\end{pmatrix}$ et $U_3=\begin{pmatrix}7\\8\end{pmatrix}$.

> **Conclusion.** On obtient $a_n=\boxed{2^n-1}$, soit [code]2^n-1[/code].`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}1&2\\0&1\end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ et $N^2=0$, donc $A^n=I_2+nN=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}1&2n\\0&1\end{pmatrix}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}2n\\1\end{pmatrix}$.
**Étape 3 — Écarter les distracteurs.**
La première coordonnée vaut $a_n=2n$ : proposition C. La proposition A confond $2n$ et $2^n$, la B oublie le facteur $2$ et la D ajoute $1$ à tort.

> **Conclusion.** La bonne réponse est la proposition C : « $2n$ ».`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}=2I_2+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$, donc $A^n=2^nI_2+n\,2^{n-1}N=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}n\,2^{n-1}\\2^n\end{pmatrix}$.
**Étape 3 — Appliquer à n = 4.**
$a_4=4\times2^3=32$.
**Étape 4 — Contrôler par itération.**
$U_1=\begin{pmatrix}1\\2\end{pmatrix}$, $U_2=\begin{pmatrix}4\\4\end{pmatrix}$, $U_3=\begin{pmatrix}12\\8\end{pmatrix}$ et $U_4=\begin{pmatrix}32\\16\end{pmatrix}$ : on retrouve bien $32$.

> **Conclusion.** On obtient $a_4=\boxed{32}$.`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}3&0\\0&1\end{pmatrix}$ est diagonale, donc $A^n=\begin{pmatrix}3^n&0\\0&1\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}3^n&0\\0&1\end{pmatrix}\begin{pmatrix}2\\5\end{pmatrix}=\begin{pmatrix}2\times3^n\\5\end{pmatrix}$.
**Étape 3 — Appliquer à n = 2.**
$a_2=2\times3^2=18$.
**Étape 4 — Contrôler.**
$U_1=\begin{pmatrix}6\\5\end{pmatrix}$ et $U_2=\begin{pmatrix}18\\5\end{pmatrix}$ : la seconde coordonnée reste égale à $5$ et la première est multipliée par $3$.

> **Conclusion.** On obtient $a_2=\boxed{18}$, donc la réponse est « 18 ».`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}1&2\\0&1\end{pmatrix}=I_2+N$ avec $N^2=0$, donc $A^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}1&2n\\0&1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}1+2n\\1\end{pmatrix}$.
**Étape 3 — Lire et contrôler.**
La première coordonnée vaut $a_n=2n+1$. Pour $n=0$, on retrouve $a_0=1$ ; pour $n=1$, $a_1=3$, ce qui correspond à $U_1=AU_0=\begin{pmatrix}3\\1\end{pmatrix}$.

> **Conclusion.** On obtient $a_n=\boxed{2n+1}$, soit [code]2*n+1[/code].`,
    r`**Étape 1 — Calculer A^n.**
$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}=2I_2+N$ avec $N^2=0$, donc $A^n=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}2^n&n\,2^{n-1}\\0&2^n\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2^n+n\,2^{n-1}\\2^n\end{pmatrix}$. La première coordonnée vaut $a_n=2^n+n\,2^{n-1}$ : proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $n=1$, $a_1=2+1=3$ et $U_1=\begin{pmatrix}3\\2\end{pmatrix}$. La proposition A donne $4$ pour $n=1$, la B donne $2+\frac{1}{2}$, la C oublie le terme $2^n$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2^n+n2^{n-1}$ ».`,
    r`**Étape 1 — Écrire le système couplé.**
$A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$ donne $a_{n+1}=2a_n+b_n$ et $b_{n+1}=b_n$. Avec $b_0=2$, on a $b_n=2$ pour tout $n$.
**Étape 2 — Résoudre la récurrence de a_n.**
$a_{n+1}=2a_n+2$ avec $a_0=1$. En posant $c_n=a_n+2$, on obtient $c_{n+1}=2c_n$ et $c_0=3$, donc $c_n=3\times2^n$ et $a_n=3\times2^n-2$.
**Étape 3 — Appliquer à n = 4.**
$a_4=3\times16-2=46$.
**Étape 4 — Contrôler par itération.**
$a_0=1$, $a_1=4$, $a_2=10$, $a_3=22$ et $a_4=46$ : on retrouve bien $46$.

> **Conclusion.** On obtient $a_4=\boxed{46}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
En développant, $(I-A)(I+A+\cdots+A^{n-1})=I-A^n$ : les termes $A^k$ s'éliminent deux à deux par télescopage : A est vraie. Si $I-A$ est inversible, on multiplie à gauche par $(I-A)^{-1}$, d'où $I+A+\cdots+A^{n-1}=(I-A)^{-1}(I-A^n)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$U_n=A^nU_0$ par récurrence : C est vraie. Pour une matrice ligne, la relation $V_{n+1}=V_nA$ donne $V_n=V_0A^n$ et non $A^nV_0$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer A^n.**
Pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, on vérifie par récurrence que $A^n=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}$.
**Étape 2 — Calculer U_n.**
$U_n=A^nU_0=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}\begin{pmatrix}0\\2\end{pmatrix}=\begin{pmatrix}2(2^n-1)\\2\times2^n\end{pmatrix}=\begin{pmatrix}2^{n+1}-2\\2^{n+1}\end{pmatrix}$.
**Étape 3 — Lire et contrôler.**
La première coordonnée vaut $a_n=2^{n+1}-2$. Pour $n=0$, on retrouve $a_0=0$ ; pour $n=1$, $a_1=2$ ; pour $n=2$, $a_2=6$, ce qui correspond à $U_1=\begin{pmatrix}2\\4\end{pmatrix}$ et $U_2=\begin{pmatrix}6\\8\end{pmatrix}$.

> **Conclusion.** On obtient $a_n=\boxed{2^{n+1}-2}$, soit [code]2^(n+1)-2[/code].`,
    r`**Étape 1 — Exprimer a_k.**
Pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ et $U_0=\begin{pmatrix}0\\1\end{pmatrix}$, on a $U_k=\begin{pmatrix}2^k-1\\2^k\end{pmatrix}$, donc $a_k=2^k-1$.
**Étape 2 — Sommer les termes.**
$a_0+a_1+\cdots+a_{n-1}=\sum_{k=0}^{n-1}(2^k-1)=\sum_{k=0}^{n-1}2^k-\sum_{k=0}^{n-1}1=(2^n-1)-n$.
**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $n=3$, la somme vaut $0+1+3=4$ et la proposition D donne $8-1-3=4$. La proposition A oublie de soustraire $n$, la B oublie le $-1$ du terme $2^n-1$ et la C utilise $2^{n+1}$ au lieu de $2^n$.

> **Conclusion.** La bonne réponse est la proposition D : « $2^n-1-n$ ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ et $U_0=\begin{pmatrix}0\\1\end{pmatrix}$, $A^n=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}$ donne $U_n=\begin{pmatrix}2^n-1\\2^n\end{pmatrix}$ : A est vraie. Pour $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ et $U_0=\begin{pmatrix}1\\1\end{pmatrix}$, $U_n=\begin{pmatrix}2^n\\3^n\end{pmatrix}$ : C est vraie.
**Étape 2 — Vérifier les propositions B et D.**
Pour une colonne, $A$ se place à gauche : $U_n=A^nU_0$, donc $U_n=U_0A^n$ est faux (produit non défini en général) : B est fausse. Pour une matrice ligne, $V_{n+1}=V_nA$ donne $V_n=V_0A^n$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Reconnaître un vecteur propre.**
$U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $AU_0=\begin{pmatrix}1&1\\0&2\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2\\2\end{pmatrix}=2U_0$.
**Étape 2 — En déduire U_n.**
Comme $AU_0=2U_0$, on a $U_1=2U_0$, puis $U_2=A(2U_0)=2AU_0=4U_0$, et par récurrence $U_n=2^nU_0=\begin{pmatrix}2^n\\2^n\end{pmatrix}$ : proposition A.
**Étape 3 — Écarter les distracteurs.**
La proposition B est la formule obtenue avec $U_0=\begin{pmatrix}0\\1\end{pmatrix}$ ; les propositions C et D ne vérifient pas $U_1=\begin{pmatrix}2\\2\end{pmatrix}$ pour $n=1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}2^n\\2^n\end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer A^k.**
$A=\begin{pmatrix}1&2\\0&1\end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ et $N^2=0$, donc $A^k=\begin{pmatrix}1&2k\\0&1\end{pmatrix}$.
**Étape 2 — Exprimer a_k.**
$U_k=A^kU_0=\begin{pmatrix}1&2k\\0&1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}1+2k\\1\end{pmatrix}$, donc $a_k=1+2k$.
**Étape 3 — Sommer pour k de 0 à 5.**
$a_0+a_1+\cdots+a_5=\sum_{k=0}^{5}(1+2k)=6+2\times\frac{5\times6}{2}=6+30=36$.

> **Conclusion.** On obtient $a_0+a_1+\cdots+a_5=\boxed{36}$.`,
  ],
  "exp-matrices-p10-s0": [
    r`**Étape 1 — Appliquer la définition de la transposée.**
Pour $A = (a_{ij})$, la transposée vérifie $(A^{\mathsf{T}})_{ij} = a_{ji}$ : le coefficient en ligne $i$, colonne $j$ de $A^{\mathsf{T}}$ est le coefficient en ligne $j$, colonne $i$ de $A$. Ici $A$ est de taille $2 \times 3$, donc $A^{\mathsf{T}}$ est de taille $3 \times 2$.

**Étape 2 — Écrire la transposée.**
En échangeant les lignes et les colonnes,
$$A^{\mathsf{T}} = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}.$$
Le coefficient en ligne 2, colonne 3 de $A^{\mathsf{T}}$ est donc $a_{3,2} = 6$.

**Étape 3 — Vérifier.**
La troisième ligne de $A^{\mathsf{T}}$ est la troisième colonne de $A$, soit $(3\ \ 6)$ ; son dernier coefficient est bien $6$.

> **Conclusion.** Le coefficient demandé est $\boxed{6}$.`,
    r`**Étape 1 — Énoncer la règle du renversement de l'ordre.**
Si $A \in \mathcal{M}_{n,p}(\mathbb{R})$ et $B \in \mathcal{M}_{p,q}(\mathbb{R})$, alors $(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}$ : on transpose chaque facteur et on renverse l'ordre du produit.

**Étape 2 — Justifier par les coefficients.**
Pour tous indices $i$ et $j$,
$$((AB)^{\mathsf{T}})_{ij} = (AB)_{ji} = \sum_k a_{jk} b_{ki} = \sum_k (B^{\mathsf{T}})_{ik} (A^{\mathsf{T}})_{kj} = (B^{\mathsf{T}} A^{\mathsf{T}})_{ij}.$$
Les deux matrices ont les mêmes coefficients, donc elles sont égales.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne $A^{\mathsf{T}} B^{\mathsf{T}}$, qui ne renverse pas l'ordre ; la proposition C donne $(BA)^{\mathsf{T}} = A^{\mathsf{T}} B^{\mathsf{T}}$, différent en général ; la proposition D n'est pas un produit cohérent avec la règle.

> **Conclusion.** La bonne réponse est la proposition B : « $B^{\mathsf{T}} A^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Revenir aux coefficients.**
Soit $A = (a_{ij})$ et $B = (b_{ij})$ deux matrices de même taille $n \times p$. Le coefficient en position $(i,j)$ de $A + B$ est $a_{ij} + b_{ij}$. Donc celui de $(A+B)^{\mathsf{T}}$ en position $(i,j)$ est $a_{ji} + b_{ji}$.

**Étape 2 — Comparer avec $A^{\mathsf{T}} + B^{\mathsf{T}}$.**
On a $(A^{\mathsf{T}})_{ij} = a_{ji}$ et $(B^{\mathsf{T}})_{ij} = b_{ji}$, donc
$$(A^{\mathsf{T}} + B^{\mathsf{T}})_{ij} = a_{ji} + b_{ji} = ((A+B)^{\mathsf{T}})_{ij}.$$
Les deux matrices ont la même taille et les mêmes coefficients : elles sont égales.

**Étape 3 — Conclure.**
La transposition est donc linéaire : elle se comporte bien vis-à-vis de l'addition.

> **Conclusion.** La réponse est « oui » : $(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$ pour toutes matrices de même taille.`,
    r`**Étape 1 — Calculer $A^{\mathsf{T}}$.**
En échangeant lignes et colonnes de $A = \begin{pmatrix} 2 & -1 \\ 3 & 0 \end{pmatrix}$, on obtient
$$A^{\mathsf{T}} = \begin{pmatrix} 2 & 3 \\ -1 & 0 \end{pmatrix}.$$

**Étape 2 — Additionner.**
$$A + A^{\mathsf{T}} = \begin{pmatrix} 2+2 & -1+3 \\ 3-1 & 0+0 \end{pmatrix} = \begin{pmatrix} 4 & 2 \\ 2 & 0 \end{pmatrix}.$$
C'est bien une matrice symétrique, ce qui est normal : $(A + A^{\mathsf{T}})^{\mathsf{T}} = A^{\mathsf{T}} + A$.

**Étape 3 — Éliminer les autres propositions.**
A a des coefficients hors diagonale de signes opposés ; B a un coefficient $-2$ en position $(2,1)$ ; C a divisé les coefficients diagonaux par $2$ au lieu de les additionner. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $\begin{pmatrix} 4 & 2 \\ 2 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Traduire la symétrie.**
Une matrice carrée $A = (a_{ij})$ est symétrique si et seulement si $A^{\mathsf{T}} = A$, c'est-à-dire $a_{ij} = a_{ji}$ pour tous $i$ et $j$.

**Étape 2 — Écrire l'équation.**
Le coefficient en ligne 1, colonne 3 vaut $x + 1$, tandis que celui en ligne 3, colonne 1 vaut $4$. La symétrie impose donc $x + 1 = 4$, d'où $x = 3$. Les autres paires hors diagonale sont déjà égales : $a_{12} = a_{21} = 2$ et $a_{23} = a_{32} = 5$.

**Étape 3 — Vérifier.**
Pour $x = 3$, la matrice vaut $\begin{pmatrix} 1 & 2 & 4 \\ 2 & 3 & 5 \\ 4 & 5 & 1 \end{pmatrix}$ et sa transposée est elle-même.

> **Conclusion.** La valeur demandée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le produit $AB$.**
$$AB = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 2+2 & -2+0 \\ 0+6 & 0+0 \end{pmatrix} = \begin{pmatrix} 4 & -2 \\ 6 & 0 \end{pmatrix}.$$

**Étape 2 — Transposer.**
On échange lignes et colonnes :
$$(AB)^{\mathsf{T}} = \begin{pmatrix} 4 & 6 \\ -2 & 0 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 vaut donc $6$.

**Étape 3 — Contrôler par l'autre méthode.**
La règle $(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}$ donne $B^{\mathsf{T}} A^{\mathsf{T}} = \begin{pmatrix} 1 & 2 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix} = \begin{pmatrix} 4 & 6 \\ -2 & 0 \end{pmatrix}$, ce qui confirme le résultat. On pouvait aussi lire directement $(AB)^{\mathsf{T}}_{1,2} = (AB)_{2,1} = 6$.

> **Conclusion.** Le coefficient demandé est $\boxed{6}$.`,
    r`**Étape 1 — Déterminer la taille de $AB$.**
$A$ est de taille $2 \times 3$ et $B$ de taille $3 \times 4$ : le nombre de colonnes de $A$ égale le nombre de lignes de $B$, le produit est défini et $AB$ est de taille $2 \times 4$.

**Étape 2 — Transposer les tailles.**
La transposée d'une matrice de taille $n \times p$ est de taille $p \times n$. Ainsi $(AB)^{\mathsf{T}}$ est de taille $4 \times 2$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A oublie la transposition, B reprend la taille de $B$ et D inverse les deux dimensions dans le mauvais sens. On peut aussi le vérifier avec la règle : $B^{\mathsf{T}}$ est de taille $4 \times 3$ et $A^{\mathsf{T}}$ de taille $3 \times 2$, donc $B^{\mathsf{T}} A^{\mathsf{T}}$ est bien de taille $4 \times 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $4 \times 2$ ».`,
    r`**Étape 1 — Rappeler le critère.**
Une matrice carrée $M = (m_{ij})$ est symétrique si et seulement si $m_{ij} = m_{ji}$ pour tous $i$ et $j$ : elle doit être égale à sa transposée.

**Étape 2 — Tester chaque matrice.**
A : $m_{12} = m_{21} = 2$, elle est symétrique. B : $m_{23} = 4$ mais $m_{32} = 5$, elle ne l'est pas. C : $m_{12} = m_{21} = 1$, $m_{13} = m_{31} = 2$ et $m_{23} = m_{32} = 3$, elle est symétrique. D : $m_{23} = m_{32} = -2$, elle est symétrique.

**Étape 3 — Conclure.**
Les matrices symétriques sont celles des propositions A, C et D ; la matrice B ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}$ », la proposition C : « $\begin{pmatrix} 0 & 1 & 2 \\ 1 & 0 & 3 \\ 2 & 3 & 1 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & -2 & 7 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $A^{\mathsf{T}}$.**
$$A^{\mathsf{T}} = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}.$$

**Étape 2 — Calculer le produit $A^{\mathsf{T}} B$.**
$$A^{\mathsf{T}} B = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 \times 2 + 3 \times 1 & 1 \times 0 + 3 \times 1 \\ 2 \times 2 + 4 \times 1 & 2 \times 0 + 4 \times 1 \end{pmatrix} = \begin{pmatrix} 5 & 3 \\ 8 & 4 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient en ligne 2, colonne 1 vaut $8$. Contrôle direct par les coefficients : $(A^{\mathsf{T}} B)_{2,1} = a_{12} b_{11} + a_{22} b_{21} = 2 \times 2 + 4 \times 1 = 8$.

> **Conclusion.** Le coefficient demandé est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la règle du renversement.**
On sait que $(XY)^{\mathsf{T}} = Y^{\mathsf{T}} X^{\mathsf{T}}$ pour des matrices de tailles compatibles. En prenant $X = A^{\mathsf{T}}$ et $Y = A$, on obtient
$$(A^{\mathsf{T}} A)^{\mathsf{T}} = A^{\mathsf{T}} (A^{\mathsf{T}})^{\mathsf{T}} = A^{\mathsf{T}} A.$$

**Étape 2 — Préciser les tailles.**
Comme $A \in \mathcal{M}_{3,2}(\mathbb{R})$, $A^{\mathsf{T}}$ est de taille $2 \times 3$, donc $A^{\mathsf{T}} A$ est une matrice carrée de taille $2 \times 2$. L'égalité $(A^{\mathsf{T}} A)^{\mathsf{T}} = A^{\mathsf{T}} A$ signifie exactement que $A^{\mathsf{T}} A$ est symétrique.

**Étape 3 — Conclure.**
La propriété est vraie pour toute matrice $A$ réelle, quelle que soit sa taille.

> **Conclusion.** La réponse est « oui » : la matrice $A^{\mathsf{T}} A$ est toujours symétrique.`,
    r`**Étape 1 — Calculer $A^n$ et $B^n$.**
Pour $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, une récurrence donne $A^k = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$ : c'est vrai pour $k = 0$, et multiplier par $A$ ajoute $2$ au coefficient $(1,2)$. Donc $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Passer à la transposée.**
Comme $B = A^{\mathsf{T}}$, on a $B^3 = (A^{\mathsf{T}})^3 = (A^3)^{\mathsf{T}} = \begin{pmatrix} 1 & 0 \\ 6 & 1 \end{pmatrix}$ (la transposition renverse l'ordre et $(X Y)^{\mathsf{T}} = Y^{\mathsf{T}} X^{\mathsf{T}}$ donne $(A^n)^{\mathsf{T}} = (A^{\mathsf{T}})^n$).

**Étape 3 — Calculer la différence.**
$$A^3 - B^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix} - \begin{pmatrix} 1 & 0 \\ 6 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 6 \\ -6 & 0 \end{pmatrix}.$$
Le coefficient en ligne 2, colonne 1 vaut $-6$.

> **Conclusion.** Le coefficient demandé est $\boxed{-6}$.`,
    r`**Étape 1 — Regrouper le produit.**
Par associativité, $ABC = (AB)C$. En appliquant la règle $(XY)^{\mathsf{T}} = Y^{\mathsf{T}} X^{\mathsf{T}}$ avec $X = AB$ et $Y = C$ :
$$(ABC)^{\mathsf{T}} = C^{\mathsf{T}} (AB)^{\mathsf{T}}.$$

**Étape 2 — Appliquer la règle une seconde fois.**
Puis $(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}$, donc
$$(ABC)^{\mathsf{T}} = C^{\mathsf{T}} B^{\mathsf{T}} A^{\mathsf{T}}.$$
L'ordre des trois facteurs est intégralement renversé. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B conserve l'ordre initial ; C ne renverse que les deux premiers facteurs ; D place $C^{\mathsf{T}}$ en dernier au lieu de le mettre en tête. Aucune de ces trois expressions n'est égale à $(ABC)^{\mathsf{T}}$ en général.

> **Conclusion.** La bonne réponse est la proposition A : « $C^{\mathsf{T}} B^{\mathsf{T}} A^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La transposition est une involution : échanger deux fois lignes et colonnes redonne la matrice de départ, donc $(A^{\mathsf{T}})^{\mathsf{T}} = A$. La proposition A est vraie.

**Étape 2 — Réfuter B.**
Prenons $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Alors $AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$, mais $BA = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \neq 0$. La proposition B est fausse.

**Étape 3 — Vérifier C et D.**
Si $A^{\mathsf{T}} = A$ et $B^{\mathsf{T}} = B$, alors $(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}} = BA$ : C est vraie. Pour D, le coefficient $(i,j)$ de $(A+B)^{\mathsf{T}}$ vaut $a_{ji} + b_{ji}$, comme celui de $A^{\mathsf{T}} + B^{\mathsf{T}}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(A^{\mathsf{T}})^{\mathsf{T}} = A$ pour toute matrice $A$. », la proposition C : « Si $A^{\mathsf{T}} = A$ et $B^{\mathsf{T}} = B$, alors $(AB)^{\mathsf{T}} = BA$. » et la proposition D : « $(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$ pour toutes matrices $A$ et $B$ de même taille. ».`,
    r`**Étape 1 — Calculer $A^4$.**
Pour $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$, on obtient $A^2 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, puis
$$A^4 = (A^2)^2 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 12 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Transposer la puissance.**
La règle $(XY)^{\mathsf{T}} = Y^{\mathsf{T}} X^{\mathsf{T}}$ donne, par récurrence, $(A^4)^{\mathsf{T}} = (A^{\mathsf{T}})^4$. Ainsi
$$(A^{\mathsf{T}})^4 = (A^4)^{\mathsf{T}} = \begin{pmatrix} 1 & 0 \\ 12 & 1 \end{pmatrix}.$$

**Étape 3 — Additionner et lire le coefficient.**
$$(A^{\mathsf{T}})^4 + (A^4)^{\mathsf{T}} = 2\begin{pmatrix} 1 & 0 \\ 12 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 24 & 2 \end{pmatrix}.$$
Le coefficient en ligne 2, colonne 1 vaut $24$.

> **Conclusion.** Le coefficient demandé est $\boxed{24}$.`,
    r`**Étape 1 — Calculer $A^n$.**
Montrons par récurrence que $A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$ pour tout $n \ge 1$. C'est vrai pour $n = 1$ car $2^1 - 1 = 1$. Si $A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$, alors
$$A^{n+1} = A^n A = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 2^n + 2^n - 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 2^{n+1} - 1 \\ 0 & 1 \end{pmatrix}.$$
La propriété est donc vraie pour tout $n \ge 1$.

**Étape 2 — Transposer la puissance.**
Comme $(A^n)^{\mathsf{T}} = (A^{\mathsf{T}})^n$,
$$(A^{\mathsf{T}})^n = \begin{pmatrix} 2^n & 0 \\ 2^n - 1 & 1 \end{pmatrix}.$$
Le coefficient en ligne 2, colonne 1 vaut donc $2^n - 1$.

**Étape 3 — Vérifier sur les premiers rangs.**
Pour $n = 1$ : $A^{\mathsf{T}} = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$, coefficient $1 = 2^1 - 1$. Pour $n = 2$ : $(A^{\mathsf{T}})^2 = \begin{pmatrix} 4 & 0 \\ 3 & 1 \end{pmatrix}$, coefficient $3 = 2^2 - 1$.

> **Conclusion.** Le coefficient demandé est $\boxed{2^n-1}$.`,
    r`**Étape 1 — Écrire la partie symétrique.**
Toute matrice carrée $A$ se décompose en $A = S + T$ avec $S = \frac{1}{2}(A + A^{\mathsf{T}})$ symétrique et $T = \frac{1}{2}(A - A^{\mathsf{T}})$ antisymétrique : en effet $(A^{\mathsf{T}})^{\mathsf{T}} = A$ donne $S^{\mathsf{T}} = S$ et $T^{\mathsf{T}} = -T$.

**Étape 2 — Calculer $S$.**
Ici $A^{\mathsf{T}} = \begin{pmatrix} 1 & 5 \\ 2 & 4 \end{pmatrix}$, donc
$$A + A^{\mathsf{T}} = \begin{pmatrix} 2 & 7 \\ 7 & 8 \end{pmatrix}, \qquad S = \frac{1}{2}(A + A^{\mathsf{T}}) = \begin{pmatrix} 1 & 7/2 \\ 7/2 & 4 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 de $S$ vaut $7/2 = 3{,}5$.

**Étape 3 — Vérifier.**
On a $T = \frac{1}{2}(A - A^{\mathsf{T}}) = \begin{pmatrix} 0 & -3/2 \\ 3/2 & 0 \end{pmatrix}$, bien antisymétrique, et $S + T = \begin{pmatrix} 1 & 2 \\ 5 & 4 \end{pmatrix} = A$.

> **Conclusion.** Le coefficient demandé est $\boxed{3{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Par récurrence sur $n \ge 1$ : pour $n = 1$, $(A^{\mathsf{T}})^1 = A^{\mathsf{T}} = (A^1)^{\mathsf{T}}$. Si $(A^{\mathsf{T}})^n = (A^n)^{\mathsf{T}}$, alors $(A^{\mathsf{T}})^{n+1} = (A^{\mathsf{T}})^n A^{\mathsf{T}} = (A^n)^{\mathsf{T}} A^{\mathsf{T}} = (A A^n)^{\mathsf{T}} = (A^{n+1})^{\mathsf{T}}$. A est vraie.

**Étape 2 — Vérifier B et D.**
Le coefficient diagonal $(i,i)$ de $A^{\mathsf{T}} A$ vaut $\sum_k (A^{\mathsf{T}})_{ik} a_{ki} = \sum_k a_{ki}^2$. Si $A^{\mathsf{T}} A = 0$, cette somme de carrés est nulle pour chaque $i$, donc tous les $a_{ki}$ sont nuls et $A = 0$ : B est vraie. Si $A$ est symétrique et inversible, $A^{\mathsf{T}} (A^{-1})^{\mathsf{T}} = (A^{-1} A)^{\mathsf{T}} = I$, donc $(A^{-1})^{\mathsf{T}} = (A^{\mathsf{T}})^{-1} = A^{-1}$ : D est vraie.

**Étape 3 — Réfuter C.**
L'égalité $(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$ est vraie pour toutes matrices de même taille et n'entraîne pas la commutativité. Contre-exemple : $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ donnent $AB \neq BA$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour toute matrice carrée $A$ et tout entier $n \ge 1$, $(A^{\mathsf{T}})^n = (A^n)^{\mathsf{T}}$. », la proposition B : « Si $A^{\mathsf{T}} A = 0$, alors $A = 0$. » et la proposition D : « Si $A$ est symétrique et inversible, alors $A^{-1}$ est symétrique. ».`,
    r`**Étape 1 — Calculer $(AB)^{\mathsf{T}}$.**
Comme $A^{\mathsf{T}} = A$ et $B^{\mathsf{T}} = B$, la règle du renversement donne
$$(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}} = BA.$$

**Étape 2 — Traduire la symétrie de $AB$.**
La matrice $AB$ est symétrique si et seulement si $(AB)^{\mathsf{T}} = AB$, c'est-à-dire $BA = AB$. La condition cherchée est donc $AB = BA$, proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est une condition suffisante ($A^2$ est symétrique car $(A^2)^{\mathsf{T}} = A^2$) mais pas nécessaire : avec $A = I_2$ et $B = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$, $AB = BA$ sans que $A = B$. C est sans rapport : $AB$ peut être symétrique sans que $A$ ou $B$ soit inversible. D ne convient pas non plus, comme le montrent $A = B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$.

> **Conclusion.** La bonne réponse est la proposition B : « $AB = BA$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer les puissances.**
On calcule de proche en proche :
$$(AB)^2 = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}, \quad (AB)^3 = \begin{pmatrix} 13 & 8 \\ 8 & 5 \end{pmatrix}, \quad (AB)^4 = \begin{pmatrix} 34 & 21 \\ 21 & 13 \end{pmatrix}, \quad (AB)^5 = \begin{pmatrix} 89 & 55 \\ 55 & 34 \end{pmatrix}.$$
Les coefficients sont des nombres de Fibonacci : chaque terme est la somme des deux précédents.

**Étape 3 — Retrancher $A^5 B^5$.**
On a $A^5 = \begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}$ et $B^5 = (A^{\mathsf{T}})^5 = (A^5)^{\mathsf{T}} = \begin{pmatrix} 1 & 0 \\ 5 & 1 \end{pmatrix}$, d'où
$$A^5 B^5 = \begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 5 & 1 \end{pmatrix} = \begin{pmatrix} 26 & 5 \\ 5 & 1 \end{pmatrix}, \qquad M_5 = \begin{pmatrix} 63 & 50 \\ 50 & 33 \end{pmatrix}.$$
La matrice $M_5$ est symétrique, comme toute différence $(AB)^n - (A^n B^n)$ avec $B = A^{\mathsf{T}}$ : en effet $((AB)^n)^{\mathsf{T}} = (B^{\mathsf{T}} A^{\mathsf{T}})^n = (AB)^n$ et $(A^n (A^{\mathsf{T}})^n)^{\mathsf{T}} = A^n (A^{\mathsf{T}})^n$. La somme des coefficients vaut $63 + 50 + 50 + 33 = 196$.

> **Conclusion.** La somme des coefficients de $M_5$ est $\boxed{196}$.`,
    r`**Étape 1 — Calculer $A^{\mathsf{T}} A$.**
On a $A^{\mathsf{T}} = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, donc
$$A^{\mathsf{T}} A = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}.$$
Cette matrice est bien symétrique, comme toujours pour $A^{\mathsf{T}} A$.

**Étape 2 — Calculer le carré.**
$$(A^{\mathsf{T}} A)^2 = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix} = \begin{pmatrix} 1+4 & 2+10 \\ 2+10 & 4+25 \end{pmatrix} = \begin{pmatrix} 5 & 12 \\ 12 & 29 \end{pmatrix}.$$

**Étape 3 — Calculer le cube et lire le coefficient.**
$$(A^{\mathsf{T}} A)^3 = \begin{pmatrix} 5 & 12 \\ 12 & 29 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix} = \begin{pmatrix} 5+24 & 10+60 \\ 12+58 & 24+145 \end{pmatrix} = \begin{pmatrix} 29 & 70 \\ 70 & 169 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 vaut $70$.

> **Conclusion.** Le coefficient demandé est $\boxed{70}$.`,
  ],
  "exp-matrices-p10-s1": [
    r`**Étape 1 — Développer suivant la première ligne.**
Pour $B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & 0 & 2 \end{pmatrix}$, la première ligne est $(2\ ;\ 1\ ;\ 0)$ et les signes alternent $+$, $-$, $+$ :
$$\det B = 2\begin{vmatrix} 3 & 1 \\ 0 & 2 \end{vmatrix} - 1\begin{vmatrix} 0 & 1 \\ 1 & 2 \end{vmatrix} + 0\begin{vmatrix} 0 & 3 \\ 1 & 0 \end{vmatrix}.$$

**Étape 2 — Calculer les déterminants $2 \times 2$.**
On a $\begin{vmatrix} 3 & 1 \\ 0 & 2 \end{vmatrix} = 3 \times 2 - 1 \times 0 = 6$ et $\begin{vmatrix} 0 & 1 \\ 1 & 2 \end{vmatrix} = 0 \times 2 - 1 \times 1 = -1$. Donc
$$\det B = 2 \times 6 - 1 \times (-1) + 0 = 12 + 1 = 13.$$

**Étape 3 — Contrôler par une autre ligne.**
En développant suivant la troisième ligne $(1\ ;\ 0\ ;\ 2)$, de signes $+$, $-$, $+$ : $\det B = 1\begin{vmatrix} 1 & 0 \\ 3 & 1 \end{vmatrix} - 0 + 2\begin{vmatrix} 2 & 1 \\ 0 & 3 \end{vmatrix} = 1 \times 1 + 2 \times 6 = 13$. Le résultat est confirmé.

> **Conclusion.** On a $\det B = \boxed{13}$.`,
    r`**Étape 1 — Énoncer la règle de développement.**
Suivant la première ligne, chaque coefficient est multiplié par le déterminant $2 \times 2$ obtenu en supprimant sa ligne et sa colonne, avec les signes alternés $+$, $-$, $+$ :
$$\det A = a(ei - fh) - b(di - fg) + c(dh - eg).$$

**Étape 2 — Identifier les cofacteurs.**
Le terme en $b$ est précédé du signe $-$, et le terme en $c$ du signe $+$ : $c_{11} = +(ei - fh)$, $c_{12} = -(di - fg)$, $c_{13} = +(dh - eg)$. C'est exactement la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A donne un signe $-$ devant le terme en $c$ (faux) ; B a inversé tous les signes ; C donne un signe $+$ devant le terme en $b$ (faux). Seule D respecte l'alternance $+$, $-$, $+$.

> **Conclusion.** La bonne réponse est la proposition D : « $a(ei - fh) - b(di - fg) + c(dh - eg)$ ».`,
    r`**Étape 1 — Développer suivant la première ligne.**
Pour $T = \begin{pmatrix} 3 & 5 & 7 \\ 0 & 2 & 4 \\ 0 & 0 & -1 \end{pmatrix}$ :
$$\det T = 3\begin{vmatrix} 2 & 4 \\ 0 & -1 \end{vmatrix} - 5\begin{vmatrix} 0 & 4 \\ 0 & -1 \end{vmatrix} + 7\begin{vmatrix} 0 & 2 \\ 0 & 0 \end{vmatrix}.$$

**Étape 2 — Calculer.**
Le premier déterminant vaut $2 \times (-1) - 4 \times 0 = -2$ ; les deux autres ont une première colonne nulle et valent $0$. Ainsi $\det T = 3 \times (-2) = -6$. Plus généralement, le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux : $3 \times 2 \times (-1) = -6$.

**Étape 3 — Éliminer les autres propositions.**
B est l'opposé (erreur de signe), C confond déterminant nul et présence de zéros, D ne correspond à aucun calcul correct. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-6$ ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que $A$ soit inversible. Alors $A A^{-1} = I_3$, et la propriété $\det(XY) = \det X \cdot \det Y$ donne
$$\det A \cdot \det(A^{-1}) = \det(I_3) = 1.$$

**Étape 2 — Aboutir à une contradiction.**
Le membre de gauche vaut $0 \times \det(A^{-1}) = 0$, tandis que le membre de droite vaut $1$. C'est impossible : l'hypothèse « $A$ inversible » est donc fausse.

**Étape 3 — Interpréter.**
Une matrice de déterminant nul n'est jamais inversible : la condition $\det A \neq 0$ est nécessaire à l'inversibilité.

> **Conclusion.** La réponse est « non » : une matrice de déterminant nul n'est pas inversible.`,
    r`**Étape 1 — Choisir la ligne ou la colonne de développement.**
La première ligne de $M = \begin{pmatrix} 0 & 0 & 2 \\ 0 & 3 & 0 \\ 5 & 0 & 0 \end{pmatrix}$ contient deux zéros : le développement se réduit au seul terme non nul, celui du coefficient $2$ en position $(1,3)$, de signe $(-1)^{1+3} = +1$.

**Étape 2 — Calculer le déterminant $2 \times 2$ restant.**
En supprimant la ligne 1 et la colonne 3, il reste $\begin{vmatrix} 0 & 3 \\ 5 & 0 \end{vmatrix} = 0 \times 0 - 3 \times 5 = -15$. Donc
$$\det M = 0 - 0 + 2 \times (-15) = -30.$$

**Étape 3 — Vérifier.**
En développant suivant la troisième ligne $(5\ ;\ 0\ ;\ 0)$, on obtient $\det M = 5 \times \begin{vmatrix} 0 & 2 \\ 3 & 0 \end{vmatrix} = 5 \times (0 - 6) = -30$. Les deux calculs concordent.

> **Conclusion.** On a $\det M = \boxed{-30}$.`,
    r`**Étape 1 — Utiliser la multiplicativité du déterminant.**
Pour toutes matrices $A$ et $B$ de taille $3 \times 3$, $\det(AB) = \det A \cdot \det B$. Il n'est donc pas nécessaire de calculer le produit $AB$.

**Étape 2 — Calculer les deux déterminants.**
La matrice $A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ est triangulaire supérieure : $\det A = 2 \times 1 \times 3 = 6$. La matrice $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & -1 \end{pmatrix}$ est diagonale : $\det B = 1 \times 4 \times (-1) = -4$.

**Étape 3 — Multiplier.**
Ainsi $\det(AB) = 6 \times (-4) = -24$. On peut vérifier en calculant $AB = \begin{pmatrix} 2 & 4 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & -3 \end{pmatrix}$, triangulaire de déterminant $2 \times 4 \times (-3) = -24$.

> **Conclusion.** On a $\det(AB) = \boxed{-24}$.`,
    r`**Étape 1 — Appliquer la multiplicativité.**
On écrit $A^2 = A \times A$. La propriété $\det(XY) = \det X \cdot \det Y$ donne
$$\det(A^2) = \det A \cdot \det A = (\det A)^2.$$

**Étape 2 — Calculer.**
Comme $\det A = 5$, on obtient $\det(A^2) = 5^2 = 25$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A propose $10 = 2 \times 5$, comme si le déterminant était additif ; C propose $125 = 5^3$, en confondant avec le déterminant de $5A$ ou de $A^3$ ; D propose $\det A$ lui-même, comme si $\det(A^2) = \det A$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $25$ ».`,
    r`**Étape 1 — Calculer les déterminants simples.**
Pour la matrice identité, $\det I_3 = 1 \times (1 \times 1 - 0) - 0 + 0 = 1$ : la proposition A convient. Pour la matrice C, triangulaire supérieure de diagonale $(1\ ;\ 1\ ;\ 1)$, $\det = 1$ : C convient. Pour D, diagonale de coefficients $2$, $1$, $1/2$, $\det = 2 \times 1 \times \frac{1}{2} = 1$ : D convient.

**Étape 2 — Étudier la matrice B.**
$$ \det \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} = 0 - 1 \times (1 \times 1 - 0 \times 0) + 0 = -1.$$
Cette matrice échange les deux premières lignes de $I_3$, ce qui change le signe du déterminant : son déterminant vaut $-1$ et non $1$.

**Étape 3 — Conclure.**
Les matrices de déterminant $1$ sont celles des propositions A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ », la proposition C : « $\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1/2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Utiliser la relation entre $\det A$ et $\det(A^{-1})$.**
Si $A$ est inversible, $A A^{-1} = I_3$, donc en prenant les déterminants :
$$\det A \cdot \det(A^{-1}) = \det(I_3) = 1, \qquad \text{d'où} \qquad \det(A^{-1}) = \frac{1}{\det A}.$$

**Étape 2 — Remplacer par la valeur donnée.**
Ici $\det A = -4$, donc
$$\det(A^{-1}) = \frac{1}{-4} = -\frac{1}{4} = -0{,}25.$$

**Étape 3 — Vérifier la cohérence.**
Le déterminant de $A^{-1}$ est non nul, ce qui est normal puisque l'inverse d'une matrice inversible est inversible. De plus $\det A \cdot \det(A^{-1}) = (-4) \times (-0{,}25) = 1$.

> **Conclusion.** On a $\det(A^{-1}) = \boxed{-0{,}25}$.`,
    r`**Étape 1 — Développer suivant la première ligne.**
Pour $A = \begin{pmatrix} 1 & -2 & 1 \\ 2 & 1 & -1 \\ 3 & 1 & 2 \end{pmatrix}$ :
$$\det A = 1\begin{vmatrix} 1 & -1 \\ 1 & 2 \end{vmatrix} - (-2)\begin{vmatrix} 2 & -1 \\ 3 & 2 \end{vmatrix} + 1\begin{vmatrix} 2 & 1 \\ 3 & 1 \end{vmatrix}.$$

**Étape 2 — Calculer chaque déterminant $2 \times 2$.**
On a $\begin{vmatrix} 1 & -1 \\ 1 & 2 \end{vmatrix} = 2 + 1 = 3$, $\begin{vmatrix} 2 & -1 \\ 3 & 2 \end{vmatrix} = 4 + 3 = 7$ et $\begin{vmatrix} 2 & 1 \\ 3 & 1 \end{vmatrix} = 2 - 3 = -1$. Attention au signe : $-(-2) = +2$.

**Étape 3 — Additionner et vérifier.**
$$\det A = 1 \times 3 + 2 \times 7 + 1 \times (-1) = 3 + 14 - 1 = 16.$$
Contrôle par développement suivant la deuxième colonne $(-2\ ;\ 1\ ;\ 1)$, de signes $-$, $+$, $-$ :
$$-(-2)\begin{vmatrix} 2 & -1 \\ 3 & 2 \end{vmatrix} + 1\begin{vmatrix} 1 & 1 \\ 3 & 2 \end{vmatrix} - 1\begin{vmatrix} 1 & 1 \\ 2 & -1 \end{vmatrix} = 2 \times 7 + (2 - 3) - (-1 - 2) = 14 - 1 + 3 = 16.$$

> **Conclusion.** On a $\det A = \boxed{16}$.`,
    r`**Étape 1 — Développer le déterminant.**
Pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & x & 0 \\ 0 & 0 & 3 \end{pmatrix}$, le développement suivant la première ligne donne
$$\det A = 2\begin{vmatrix} x & 0 \\ 0 & 3 \end{vmatrix} - 1\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} + 0 = 2 \times 3x - 1 \times 3 = 6x - 3.$$

**Étape 2 — Traduire la non-inversibilité.**
La matrice $A$ n'est pas inversible si et seulement si $\det A = 0$, c'est-à-dire
$$6x - 3 = 0 \iff x = \frac{3}{6} = \frac{1}{2}.$$

**Étape 3 — Vérifier.**
Pour $x = \frac{1}{2}$, les deux premières lignes $\begin{pmatrix} 2 & 1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1/2 & 0 \end{pmatrix}$ sont proportionnelles (la seconde est la moitié de la première) : la matrice est bien singulière. Pour $x \neq \frac{1}{2}$, $\det A \neq 0$ et $A$ est inversible.

> **Conclusion.** La matrice $A$ n'est pas inversible pour $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition C.**
Si $\det(AB) = 0$, alors $\det A \cdot \det B = 0$. Un produit de deux réels est nul si et seulement si l'un au moins des facteurs est nul : donc $\det A = 0$ ou $\det B = 0$. La proposition C est vraie.

**Étape 2 — Réfuter A et B.**
A est fausse : avec $A = B = I_3$, $\det(A+B) = \det(2I_3) = 8$ alors que $\det A + \det B = 2$. B est fausse : la matrice $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ est non nulle et de déterminant nul.

**Étape 3 — Réfuter D.**
D est fausse : $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ est triangulaire de déterminant $1$ mais $A \neq I_3$.

> **Conclusion.** La bonne réponse est la proposition C : « Si $\det(AB) = 0$, alors $\det A = 0$ ou $\det B = 0$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\det(AB) = \det A \cdot \det B = 2 \times (-3) = -6$, vraie. B : $\det(A^{-1}) = \frac{1}{\det A} = \frac{1}{2}$, vraie.

**Étape 2 — Vérifier C.**
Par multiplicativité, $\det(A^2 B) = \det(A^2) \cdot \det B = (\det A)^2 \cdot \det B = 2^2 \times (-3) = -12$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Le déterminant de $A + B$ n'est pas déterminé par ceux de $A$ et $B$. Contre-exemple : $A = \operatorname{diag}(2, 1, 1)$ a pour déterminant $2$ et $B = \operatorname{diag}(-3, 1, 1)$ a pour déterminant $-3$, pourtant $A + B = \operatorname{diag}(-1, 2, 2)$ a pour déterminant $-4 \neq -1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\det(AB) = -6$ », la proposition B : « $\det(A^{-1}) = \frac{1}{2}$ » et la proposition C : « $\det(A^2 B) = -12$ ».`,
    r`**Étape 1 — Calculer $\det A$.**
La matrice $A = \begin{pmatrix} 3 & 1 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 4 \end{pmatrix}$ est triangulaire par blocs. En développant suivant la troisième ligne ou la troisième colonne :
$$\det A = 4\begin{vmatrix} 3 & 1 \\ 2 & 1 \end{vmatrix} = 4 \times (3 \times 1 - 1 \times 2) = 4 \times 1 = 4.$$
Comme $\det A = 4 \neq 0$, la matrice $A$ est inversible.

**Étape 2 — Passer à l'inverse.**
Comme $A$ est inversible, $\det(A^{-1}) = \frac{1}{\det A} = \frac{1}{4}$.

**Étape 3 — Conclure.**
On a donc $\det B = \frac{1}{4} = 0{,}25$. On vérifie que $\det A \cdot \det B = 4 \times 0{,}25 = 1$.

> **Conclusion.** On a $\det B = \boxed{0{,}25}$.`,
    r`**Étape 1 — Développer suivant la première ligne.**
Pour $A = \begin{pmatrix} x & 1 & 0 \\ 1 & x & 0 \\ 0 & 0 & 1 \end{pmatrix}$, le troisième coefficient de la première ligne est nul :
$$\det A = x\begin{vmatrix} x & 0 \\ 0 & 1 \end{vmatrix} - 1\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} + 0 = x \times x - 1 \times 1 = x^2 - 1.$$

**Étape 2 — Interpréter.**
On obtient $\det A = x^2 - 1 = (x - 1)(x + 1)$. La matrice $A$ est inversible si et seulement si $x \neq 1$ et $x \neq -1$. Pour $x = 1$, les deux premières lignes sont égales ; pour $x = -1$, elles sont opposées.

**Étape 3 — Vérifier.**
Pour $x = 2$ : $\det A = 2 \times 2 \times 1 - 1 \times 1 \times 1 = 4 - 1 = 3 = 2^2 - 1$. Pour $x = 0$ : $\det A = 0 - 1 = -1 = 0^2 - 1$. La formule est cohérente.

> **Conclusion.** On a $\det A = \boxed{x^2-1}$.`,
    r`**Étape 1 — Développer suivant la première ligne.**
Pour $M = \begin{pmatrix} x & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{pmatrix}$ :
$$\det M = x\begin{vmatrix} x & 1 \\ 1 & x \end{vmatrix} - 1\begin{vmatrix} 1 & 1 \\ 1 & x \end{vmatrix} + 1\begin{vmatrix} 1 & x \\ 1 & 1 \end{vmatrix}.$$

**Étape 2 — Développer et réduire.**
Les trois déterminants $2 \times 2$ valent respectivement $x^2 - 1$, $x - 1$ et $1 - x$. Donc
$$\det M = x(x^2 - 1) - (x - 1) + (1 - x) = x^3 - x - x + 1 + 1 - x = x^3 - 3x + 2.$$

**Étape 3 — Factoriser.**
On remarque que $x = 1$ annule $x^3 - 3x + 2$ : $1 - 3 + 2 = 0$. La division par $(x - 1)$ donne $x^2 + x - 2 = (x - 1)(x + 2)$. Ainsi
$$\det M = (x - 1)^2(x + 2).$$
La matrice $M$ n'est pas inversible si et seulement si $x = 1$ ou $x = -2$. Les valeurs distinctes sont $1$ et $-2$, de somme $1 + (-2) = -1$.

**Étape 4 — Vérifier.**
Pour $x = 1$, toutes les lignes sont égales à $(1\ ;\ 1\ ;\ 1)$ et $\det M = 0$. Pour $x = -2$, les trois lignes sont de somme nulle et $\det M = 0$. Pour $x = 0$, $\det M = 2 = (-1)^2 \times 2$.

> **Conclusion.** La somme des valeurs distinctes de $x$ est $\boxed{-1}$.`,
    r`**Étape 1 — Développer suivant la première ligne.**
Pour $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$ :
$$\det A = 1\begin{vmatrix} 1 & 4 \\ 6 & 0 \end{vmatrix} - 2\begin{vmatrix} 0 & 4 \\ 5 & 0 \end{vmatrix} + 3\begin{vmatrix} 0 & 1 \\ 5 & 6 \end{vmatrix}.$$

**Étape 2 — Calculer terme à terme.**
On a $1 \times (1 \times 0 - 4 \times 6) = -24$, puis $-2 \times (0 \times 0 - 4 \times 5) = -2 \times (-20) = +40$, puis $3 \times (0 \times 6 - 1 \times 5) = -15$. Donc
$$\det A = -24 + 40 - 15 = 1.$$

**Étape 3 — Contrôler et éliminer les distracteurs.**
Le calcul est exact : $-24 + 40 = 16$ et $16 - 15 = 1$. La proposition A est la bonne. B est l'opposé (erreur de signe), C correspond à $-24 - 40 - 15 = -79$ (deux signes faux) et D à tort un signe sur deux.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $A$ est inversible, $A A^{-1} = I_3$ donne $\det A \cdot \det(A^{-1}) = 1$, donc $\det(A^{-1}) = \frac{1}{\det A}$. La proposition A est vraie.

**Étape 2 — Vérifier B.**
Si $A^2 = A$, alors en prenant les déterminants $(\det A)^2 = \det A$, soit $\det A(\det A - 1) = 0$ : $\det A = 0$ ou $\det A = 1$. Si $\det A = 1$, $A$ est inversible et en multipliant $A^2 = A$ par $A^{-1}$ on obtient $A = I_3$, exclu. Donc $\det A = 0$. La proposition B est vraie.

**Étape 3 — Réfuter C et vérifier D.**
C est fausse : $A = I_3$ et $B = -I_3$ sont inversibles (déterminants $1$ et $-1$) mais $A + B = 0$ n'est pas inversible. D est vraie : si $\det B \neq 0$, alors $B$ est inversible et $AB = 0$ entraîne $A = (AB)B^{-1} = 0$, contrairement à l'hypothèse $A \neq 0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A$ est inversible, alors $\det(A^{-1}) = \frac{1}{\det A}$. », la proposition B : « Si $A^2 = A$ et $A \neq I_3$, alors $\det A = 0$. » et la proposition D : « Si $AB = 0$ et $A \neq 0$, alors $\det B = 0$. ».`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$ :
$$\det A = 1\begin{vmatrix} 5 & 6 \\ 8 & 10 \end{vmatrix} - 2\begin{vmatrix} 4 & 6 \\ 7 & 10 \end{vmatrix} + 3\begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix}.$$

**Étape 2 — Calculer chaque terme.**
On a $\begin{vmatrix} 5 & 6 \\ 8 & 10 \end{vmatrix} = 50 - 48 = 2$, $\begin{vmatrix} 4 & 6 \\ 7 & 10 \end{vmatrix} = 40 - 42 = -2$ et $\begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix} = 32 - 35 = -3$. Donc
$$\det A = 1 \times 2 - 2 \times (-2) + 3 \times (-3) = 2 + 4 - 9 = -3.$$

**Étape 3 — En déduire $\det(A^2)$.**
Par multiplicativité du déterminant, $\det(A^2) = \det(A \times A) = (\det A)^2 = (-3)^2 = 9$.

> **Conclusion.** On a $\det(A^2) = \boxed{9}$.`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$ :
$$\det A = 1\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} - 1\begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} + 0 = 1 \times 1 - 1 \times (0 - 1) = 1 + 1 = 2.$$

**Étape 2 — Établir la formule $d_n = (\det A)^n$.**
Montrons par récurrence que $\det(A^n) = (\det A)^n$ pour tout $n \ge 1$. Pour $n = 1$, c'est immédiat. Si $\det(A^n) = (\det A)^n$, alors
$$\det(A^{n+1}) = \det(A^n \times A) = \det(A^n) \cdot \det A = (\det A)^n \cdot \det A = (\det A)^{n+1}.$$
La propriété est donc vraie pour tout $n \ge 1$.

**Étape 3 — Appliquer à $n = 10$.**
Ainsi $d_n = 2^n$ et $d_{10} = 2^{10} = 1024$. Contrôle : $A^2 = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 1 & 2 \\ 2 & 1 & 1 \end{pmatrix}$ a pour déterminant $1(1 - 2) - 2(1 - 4) + 1(1 - 2) = -1 + 6 - 1 = 4 = 2^2$.

> **Conclusion.** On a $d_{10} = \boxed{1024}$.`,
  ],
  "exp-matrices-p10-s2": [
    r`**Étape 1 — Définir le cofacteur.**
Le cofacteur $c_{ij}$ est égal à $(-1)^{i+j}\Delta_{ij}$, où $\Delta_{ij}$ est le déterminant $2 \times 2$ obtenu en supprimant la ligne $i$ et la colonne $j$ de $A$. Pour $c_{12}$, le signe est $(-1)^{1+2} = -1$.

**Étape 2 — Calculer le déterminant mineur.**
En supprimant la ligne 1 et la colonne 2 de $A = \begin{pmatrix} 2 & 1 & 0 \\ 3 & 1 & 1 \\ 1 & 0 & 2 \end{pmatrix}$, il reste la sous-matrice $\begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$, de déterminant
$$\Delta_{12} = 3 \times 2 - 1 \times 1 = 6 - 1 = 5.$$

**Étape 3 — Appliquer le signe.**
Ainsi $c_{12} = -\Delta_{12} = -5$. Attention : le coefficient $a_{12} = 1$ de $A$ n'intervient pas dans son propre cofacteur.

> **Conclusion.** Le cofacteur vaut $c_{12} = \boxed{-5}$.`,
    r`**Étape 1 — Rappeler la définition.**
La comatrice $C = (c_{ij})$ est définie par $c_{ij} = (-1)^{i+j}\Delta_{ij}$ : on affecte le déterminant mineur $\Delta_{ij}$ du signe $(-1)^{i+j}$. Les signes forment le damier $+$, $-$, $+$ sur la première ligne, puis $-$, $+$, $-$ et $+$, $-$, $+$.

**Étape 2 — Identifier la bonne proposition.**
La formule correcte est donc $c_{ij} = (-1)^{i+j}\Delta_{ij}$, c'est-à-dire la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A oublie le signe : $c_{12}$ vaudrait $\Delta_{12}$ au lieu de $-\Delta_{12}$. B est fausse dès $i = j = 1$ : $(-1)^{1} = -1$ donnerait $c_{11} = -\Delta_{11}$. D donne le signe opposé au bon signe dans tous les cas.

> **Conclusion.** La bonne réponse est la proposition C : « $(-1)^{i+j}\Delta_{ij}$ ».`,
    r`**Étape 1 — Comparer les deux quantités.**
Le déterminant mineur $\Delta_{ij}$ est obtenu en supprimant la ligne $i$ et la colonne $j$. Le cofacteur est, par définition,
$$c_{ij} = (-1)^{i+j}\Delta_{ij}.$$

**Étape 2 — Examiner le signe.**
Si $i + j$ est pair, $(-1)^{i+j} = 1$ et $c_{ij} = \Delta_{ij}$. Mais si $i + j$ est impair, $(-1)^{i+j} = -1$ et $c_{ij} = -\Delta_{ij}$. Par exemple, $c_{12} = -\Delta_{12}$ et $c_{23} = -\Delta_{23}$.

**Étape 3 — Conclure.**
Les deux quantités ne sont donc pas toujours égales.

> **Conclusion.** La réponse est « non » : le cofacteur $c_{ij}$ vaut $(-1)^{i+j}\Delta_{ij}$, qui peut être l'opposé de $\Delta_{ij}$.`,
    r`**Étape 1 — Calculer la comatrice de $D$.**
Pour $D = \operatorname{diag}(2, -1, 4)$, les déterminants mineurs hors diagonale sont nuls, donc $C$ est diagonale. Ses coefficients sont
$$c_{11} = (-1)(4) = -4, \qquad c_{22} = 2 \times 4 = 8, \qquad c_{33} = 2 \times (-1) = -2.$$
Ainsi $C = \operatorname{diag}(-4, 8, -2)$, matrice symétrique donc $C^{\mathsf{T}} = C$.

**Étape 2 — Appliquer la formule.**
Le déterminant de $D$ vaut $\det D = 2 \times (-1) \times 4 = -8$, donc
$$D^{-1} = \frac{1}{\det D} C^{\mathsf{T}} = -\frac{1}{8}\operatorname{diag}(-4, 8, -2) = \operatorname{diag}\left(\frac{1}{2}, -1, \frac{1}{4}\right).$$

**Étape 3 — Lire le coefficient et éliminer les distracteurs.**
Le coefficient en ligne 3, colonne 3 vaut $\frac{1}{4}$ : proposition A. B est l'inverse de la réponse (on a inversé $4$ sans le diviser), C est l'opposé, D est la moitié de $1$. On vérifie que $D D^{-1} = \operatorname{diag}(2 \times \frac{1}{2}, (-1) \times (-1), 4 \times \frac{1}{4}) = I_3$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Supprimer la ligne et la colonne.**
Pour $c_{13}$, on supprime la ligne 1 et la colonne 3 de $A = \begin{pmatrix} 1 & 0 & 2 \\ 3 & 1 & 0 \\ 0 & 2 & 1 \end{pmatrix}$. Il reste la sous-matrice $\begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$.

**Étape 2 — Calculer le déterminant mineur.**
$$\Delta_{13} = \begin{vmatrix} 3 & 1 \\ 0 & 2 \end{vmatrix} = 3 \times 2 - 1 \times 0 = 6.$$

**Étape 3 — Affecter le signe.**
Le signe est $(-1)^{1+3} = (-1)^4 = +1$, donc $c_{13} = +\Delta_{13} = 6$. Le coefficient $a_{13} = 2$ de $A$ n'entre pas dans le calcul.

> **Conclusion.** Le cofacteur vaut $c_{13} = \boxed{6}$.`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 3 \end{pmatrix}$, en développant suivant la première ligne :
$$\det A = 2\begin{vmatrix} 1 & 1 \\ 1 & 3 \end{vmatrix} - 1\begin{vmatrix} 1 & 1 \\ 0 & 3 \end{vmatrix} + 0 = 2(3 - 1) - 1(3 - 0) = 4 - 3 = 1.$$

**Étape 2 — Calculer le cofacteur utile.**
La formule $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$ donne $(A^{-1})_{12} = \frac{c_{21}}{\det A}$. Or $c_{21} = -\Delta_{21}$, et $\Delta_{21}$ s'obtient en supprimant la ligne 2 et la colonne 1 : il reste $\begin{pmatrix} 1 & 0 \\ 1 & 3 \end{pmatrix}$, de déterminant $3$. Donc $c_{21} = -3$.

**Étape 3 — Conclure.**
Ainsi $(A^{-1})_{12} = \frac{-3}{1} = -3$. Attention à l'indice : le coefficient $(1,2)$ de $A^{-1}$ fait intervenir le cofacteur $c_{21}$, pas $c_{12}$.

> **Conclusion.** Le coefficient demandé est $\boxed{-3}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour $A \in \mathcal{M}_3(\mathbb{R})$ de déterminant non nul, de comatrice $C$, on a
$$A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}.$$
C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
A oublie de transposer la comatrice : $\frac{1}{\det A} C$ n'est pas $A^{-1}$ en général (ce serait vrai seulement si $C$ était symétrique). B multiplie par $\det A$ au lieu de diviser : le produit $A C$ n'est pas $I_3$. C cumule les deux erreurs : multiplication par $\det A$ et absence de transposition.

**Étape 3 — Vérifier la cohérence.**
La formule s'appuie sur l'identité $A C^{\mathsf{T}} = (\det A) I_3$ : en multipliant à gauche par $A^{-1}$ on retrouve bien $C^{\mathsf{T}} = (\det A) A^{-1}$, soit $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{\det A} C^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Vérifier A.**
Par définition de la comatrice, les coefficients de $C$ sont les cofacteurs $c_{ij} = (-1)^{i+j}\Delta_{ij}$, où $\Delta_{ij}$ est le déterminant $2 \times 2$ obtenu en supprimant la ligne $i$ et la colonne $j$. La proposition A est vraie.

**Étape 2 — Vérifier C et D, réfuter B.**
Le théorème donne $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$. En multipliant à gauche par $A$, on obtient $I_3 = \frac{1}{\det A} A C^{\mathsf{T}}$, soit $A C^{\mathsf{T}} = (\det A) I_3$ : C est vraie. En multipliant par $\det A$, on obtient $C^{\mathsf{T}} = (\det A) A^{-1}$ : D est vraie. En revanche B est fausse : elle omet la transposition (et $C$ n'est pas toujours symétrique).

**Étape 3 — Conclure.**
Les propositions A, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les coefficients de $C$ sont les déterminants $2 \times 2$ obtenus en supprimant une ligne et une colonne, affectés du signe $(-1)^{i+j}$. », la proposition C : « $A C^{\mathsf{T}} = (\det A) I_3$. » et la proposition D : « $C^{\mathsf{T}} = (\det A) A^{-1}$. ».`,
    r`**Étape 1 — Calculer $\det A$.**
La matrice $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$ est triangulaire supérieure de coefficients diagonaux $1$, donc $\det A = 1$.

**Étape 2 — Calculer le cofacteur $c_{21}$.**
On a $(A^{-1})_{12} = \frac{c_{21}}{\det A} = c_{21}$. Or $c_{21} = -\Delta_{21}$, où $\Delta_{21}$ est le déterminant obtenu en supprimant la ligne 2 et la colonne 1 : il reste $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, de déterminant $2$. Donc $c_{21} = -2$.

**Étape 3 — Vérifier par le calcul direct.**
On peut aussi inverser $A$ directement : $A^{-1} = \begin{pmatrix} 1 & -2 & 6 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{pmatrix}$, et le coefficient en ligne 1, colonne 2 vaut bien $-2$.

> **Conclusion.** Le coefficient demandé est $\boxed{-2}$.`,
    r`**Étape 1 — Relier $\det(C^{\mathsf{T}})$ à $\det A$.**
D'après le théorème, $A C^{\mathsf{T}} = (\det A) I_3$. En prenant le déterminant des deux membres :
$$\det A \cdot \det(C^{\mathsf{T}}) = (\det A)^3.$$
Comme $\det A = 5 \neq 0$, on peut diviser par $\det A$ : $\det(C^{\mathsf{T}}) = (\det A)^2$.

**Étape 2 — Calculer.**
Ainsi $\det(C^{\mathsf{T}}) = 5^2 = 25$. On peut aussi écrire $C^{\mathsf{T}} = (\det A) A^{-1} = 5 A^{-1}$, donc $\det(C^{\mathsf{T}}) = 5^3 \times \frac{1}{5} = 25$.

**Étape 3 — Répondre à la question posée.**
Le déterminant de $C^{\mathsf{T}}$ vaut $25$ et non $5$.

> **Conclusion.** La réponse est « non » : $\det(C^{\mathsf{T}}) = (\det A)^2 = 25$.`,
    r`**Étape 1 — Calculer $\det A$ et repérer le cofacteur utile.**
La matrice $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}$ est triangulaire supérieure, donc $\det A = 1 \times 1 \times 2 = 2$. D'après $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$, on a $(A^{-1})_{23} = \frac{c_{32}}{\det A}$.

**Étape 2 — Calculer $c_{32}$.**
On supprime la ligne 3 et la colonne 2 de $A$ : il reste $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, de déterminant $\Delta_{32} = 1 \times 1 - 1 \times 0 = 1$. Le signe est $(-1)^{3+2} = -1$, donc $c_{32} = -1$.

**Étape 3 — Conclure et vérifier.**
Ainsi $(A^{-1})_{23} = \frac{-1}{2} = -\frac{1}{2} = -0{,}5$. Contrôle direct : $A^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1/2 \\ 0 & 0 & 1/2 \end{pmatrix}$ et $A A^{-1} = I_3$.

> **Conclusion.** Le coefficient demandé est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Écrire la relation entre $A^{-1}$ et $C$.**
Le théorème de la comatrice donne $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$. Donc le coefficient $(i,j)$ de $A^{-1}$ vaut
$$(A^{-1})_{ij} = \frac{c_{ji}}{\det A}.$$
Ici on cherche $(A^{-1})_{12}$, qui fait intervenir $c_{21}$ et non $c_{12}$.

**Étape 2 — Remplacer par les données.**
On sait que $\det A = 2$ et $c_{21} = 6$, donc
$$(A^{-1})_{12} = \frac{c_{21}}{\det A} = \frac{6}{2} = 3.$$

**Étape 3 — Éliminer les autres propositions.**
C'est la proposition A. B ($-3$) est une erreur de signe ; C ($12$) oublie la division par $\det A$ ; D ($\frac{1}{3}$) inverse le rapport en calculant $\frac{\det A}{c_{21}}$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Vérifier A.**
De $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$, on tire $C^{\mathsf{T}} = (\det A) A^{-1}$, puis en multipliant à droite par $A$ : $C^{\mathsf{T}} A = (\det A) A^{-1} A = (\det A) I_3$. La proposition A est vraie.

**Étape 2 — Vérifier B et D.**
Si $A$ est symétrique, le déterminant $\Delta_{ij}$ est celui de la sous-matrice obtenue en supprimant la ligne $i$ et la colonne $j$ ; comme $A^{\mathsf{T}} = A$, cette sous-matrice est la transposée de celle obtenue en supprimant la ligne $j$ et la colonne $i$, donc $\Delta_{ij} = \Delta_{ji}$. Comme $(-1)^{i+j} = (-1)^{j+i}$, on a $c_{ij} = c_{ji}$ : $C$ est symétrique, B est vraie. Pour $B_0 = A^{-1}$, la relation $C(B_0) = \det(B_0) (B_0^{-1})^{\mathsf{T}}$ donne $\frac{1}{\det A} A^{\mathsf{T}}$ : D est vraie.

**Étape 3 — Réfuter C.**
C est fausse : en prenant le déterminant de $C^{\mathsf{T}} = (\det A) A^{-1}$, on obtient $\det C = (\det A)^3 \times \frac{1}{\det A} = (\det A)^2$. Pour $A = 2I_3$, on a $\det A = 8$ et $C = 4I_3$, donc $\det C = 64 \neq 8$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C^{\mathsf{T}} A = (\det A) I_3$. », la proposition B : « Si $A$ est symétrique, alors sa comatrice $C$ est symétrique. » et la proposition D : « La comatrice de $A^{-1}$ est $\frac{1}{\det A} A^{\mathsf{T}}$. ».`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix}$, en développant suivant la première ligne :
$$\det A = 1\begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix} - 1\begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} + 0 = (4 - 1) - (2 - 0) = 3 - 2 = 1.$$

**Étape 2 — Calculer le cofacteur $c_{32}$.**
On a $(A^{-1})_{23} = \frac{c_{32}}{\det A} = c_{32}$. Supprimons la ligne 3 et la colonne 2 : il reste $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, de déterminant $\Delta_{32} = 1$. Le signe est $(-1)^{3+2} = -1$, donc $c_{32} = -1$.

**Étape 3 — Vérifier.**
La matrice $A$ étant symétrique, sa comatrice $C$ l'est aussi et $A^{-1} = C = \begin{pmatrix} 3 & -2 & 1 \\ -2 & 2 & -1 \\ 1 & -1 & 1 \end{pmatrix}$. Le coefficient en ligne 2, colonne 3 vaut bien $-1$, et $A A^{-1} = I_3$.

> **Conclusion.** Le coefficient demandé est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer le déterminant de la matrice donnée.**
Posons $M = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & 0 \\ -1 & 0 & 2 \end{pmatrix}$, de sorte que $A^{-1} = \frac{1}{2} M$. En développant $\det M$ suivant la deuxième ligne :
$$\det M = 2\begin{vmatrix} 1 & -1 \\ -1 & 2 \end{vmatrix} = 2(2 - 1) = 2.$$

**Étape 2 — Calculer $\det(A^{-1})$.**
La matrice $A^{-1} = \frac{1}{2} M$ : chaque ligne est multipliée par $\frac{1}{2}$, donc
$$\det(A^{-1}) = \left(\frac{1}{2}\right)^3 \det M = \frac{1}{8} \times 2 = \frac{1}{4}.$$

**Étape 3 — En déduire $\det A$.**
Comme $A$ est inversible, $\det(A^{-1}) = \frac{1}{\det A}$, d'où $\det A = \frac{1}{1/4} = 4$. On peut vérifier que $A = 2 M^{-1} = \begin{pmatrix} 4 & 0 & 2 \\ 0 & 1 & 0 \\ 2 & 0 & 2 \end{pmatrix}$ : en développant son déterminant suivant la première ligne, on trouve $4 \times 2 + 2 \times (0 - 2) = 8 - 4 = 4$.

> **Conclusion.** On a $\det A = \boxed{4}$.`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 6 \end{pmatrix}$ :
$$\det A = 1\begin{vmatrix} 2 & 3 \\ 3 & 6 \end{vmatrix} - 1\begin{vmatrix} 1 & 3 \\ 1 & 6 \end{vmatrix} + 1\begin{vmatrix} 1 & 2 \\ 1 & 3 \end{vmatrix} = (12 - 9) - (6 - 3) + (3 - 2) = 3 - 3 + 1 = 1.$$

**Étape 2 — Calculer le coefficient demandé.**
Comme $\det A = 1$, on a $A^{-1} = C^{\mathsf{T}}$ et $(A^{-1})_{22} = c_{22} = +\Delta_{22}$. En supprimant la ligne 2 et la colonne 2, il reste $\begin{pmatrix} 1 & 1 \\ 1 & 6 \end{pmatrix}$, de déterminant
$$\Delta_{22} = 1 \times 6 - 1 \times 1 = 5.$$

**Étape 3 — Vérifier.**
En calculant toute la comatrice, on trouve $C = \begin{pmatrix} 3 & -3 & 1 \\ -3 & 5 & -2 \\ 1 & -2 & 1 \end{pmatrix}$, symétrique, et $A^{-1} = C$. Le produit $A C$ donne bien $I_3$ : par exemple, ligne 2 de $A$ fois colonne 2 de $C$ : $1 \times (-3) + 2 \times 5 + 3 \times (-2) = -3 + 10 - 6 = 1$.

> **Conclusion.** Le coefficient demandé est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
De $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$, on tire $C^{\mathsf{T}} = (\det A) A^{-1}$ : A est vraie. Si $\det A = 1$, cette égalité donne $C^{\mathsf{T}} = A^{-1}$, donc $A^{-1} = C^{\mathsf{T}}$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $C^{\mathsf{T}} = (\det A) A^{-1}$ donne $\det C = (\det A)^3 \cdot \frac{1}{\det A} = (\det A)^2$. Pour $A = 2I_3$, $\det A = 8$ et $C = 4I_3$ donne $\det C = 64 \neq 8$. Pour D, si $A = \begin{pmatrix} a & b & c \\ 0 & d & e \\ 0 & 0 & f \end{pmatrix}$ est triangulaire supérieure, un calcul direct donne $c_{12} = c_{13} = c_{23} = 0$ : les coefficients situés au-dessus de la diagonale de $C$ sont nuls, donc $C$ est triangulaire inférieure. D est vraie.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $C^{\mathsf{T}} = (\det A) A^{-1}$. », la proposition B : « Si $\det A = 1$, alors $A^{-1} = C^{\mathsf{T}}$. » et la proposition D : « Si $A$ est triangulaire supérieure, alors sa comatrice $C$ est triangulaire inférieure. ».`,
    r`**Étape 1 — Écrire la relation fondamentale.**
Le théorème de la comatrice s'écrit $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$, ce qui équivaut, en multipliant par $\det A$ puis par $A$ à gauche, à
$$A C^{\mathsf{T}} = (\det A) I_3.$$

**Étape 2 — Transposer.**
En transposant cette égalité et en utilisant $(XY)^{\mathsf{T}} = Y^{\mathsf{T}} X^{\mathsf{T}}$ :
$$(A C^{\mathsf{T}})^{\mathsf{T}} = C A^{\mathsf{T}} = (\det A) I_3.$$
C'est exactement la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est fausse en général : $A C = (\det A) I_3$ équivaudrait à $C = C^{\mathsf{T}}$, c'est-à-dire à $C$ symétrique pour toute matrice inversible, ce qui est faux. Par exemple, pour $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, on a $A C \neq I_3$. C et D oublient le facteur $\det A$ : $A C^{\mathsf{T}} = (\det A) I_3$ n'est égal à $I_3$ que si $\det A = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $C A^{\mathsf{T}} = (\det A) I_3$ ».`,
    r`**Étape 1 — Calculer le déterminant et la comatrice.**
Pour $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$ :
$$\det A = 2\begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix} - 1\begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} + 1\begin{vmatrix} 1 & 2 \\ 1 & 1 \end{vmatrix} = 2 \times 3 - 1 \times 1 + 1 \times (-1) = 4.$$
Les cofacteurs diagonaux valent $2 \times 2 - 1 \times 1 = 3$, et les cofacteurs hors diagonale valent $-(2 - 1) = -1$. Donc
$$C = \begin{pmatrix} 3 & -1 & -1 \\ -1 & 3 & -1 \\ -1 & -1 & 3 \end{pmatrix}, \qquad A^{-1} = \frac{1}{4}\begin{pmatrix} 3 & -1 & -1 \\ -1 & 3 & -1 \\ -1 & -1 & 3 \end{pmatrix}.$$

**Étape 2 — Sommer la première ligne.**
La somme des coefficients de la première ligne de $A^{-1}$ vaut $\frac{3 - 1 - 1}{4} = \frac{1}{4} = 0{,}25$.

**Étape 3 — Contrôler par une astuce.**
En écrivant $A = I_3 + J$ où $J$ est la matrice dont tous les coefficients valent $1$, on a $J^2 = 3J$. Alors $(I_3 + J)(I_3 - \frac{1}{4}J) = I_3 + J - \frac{1}{4}J - \frac{3}{4}J = I_3$, donc $A^{-1} = I_3 - \frac{1}{4}J$, dont la première ligne est $(\frac{3}{4}\ ;\ -\frac{1}{4}\ ;\ -\frac{1}{4})$, de somme $\frac{1}{4}$.

> **Conclusion.** La somme demandée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 2 & 1 & 1 \end{pmatrix}$, en développant suivant la première ligne :
$$\det A = 1\begin{vmatrix} 1 & 3 \\ 1 & 1 \end{vmatrix} - 2\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} + 1\begin{vmatrix} 0 & 1 \\ 2 & 1 \end{vmatrix} = (1 - 3) - 2(0 - 6) + (0 - 2) = -2 + 12 - 2 = 8.$$

**Étape 2 — Repérer le cofacteur utile.**
D'après $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$, on a $(A^{-1})_{31} = \frac{c_{13}}{\det A}$. Le cofacteur $c_{13}$ s'obtient en supprimant la ligne 1 et la colonne 3 : il reste $\begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix}$, de déterminant $0 \times 1 - 1 \times 2 = -2$. Le signe est $(-1)^{1+3} = +1$, donc $c_{13} = -2$.

**Étape 3 — Conclure et vérifier.**
Ainsi $(A^{-1})_{31} = \frac{-2}{8} = -\frac{1}{4} = -0{,}25$. Contrôle : $8 A^{-1} = C^{\mathsf{T}} = \begin{pmatrix} -2 & -1 & 5 \\ 6 & -1 & -3 \\ -2 & 3 & 1 \end{pmatrix}$ et la ligne 1 de $A$ fois la colonne 1 de $C^{\mathsf{T}}$ donne $1 \times (-2) + 2 \times 6 + 1 \times (-2) = 8 = \det A$.

> **Conclusion.** Le coefficient demandé est $\boxed{-0{,}25}$.`,
  ],
  "exp-matrices-p10-s3": [
    r`**Étape 1 — Écrire $A^5$ comme produit de cinq facteurs.**
On a $A^5 = (P D P^{-1})(P D P^{-1})(P D P^{-1})(P D P^{-1})(P D P^{-1})$. Entre deux facteurs consécutifs, $P^{-1} P = I_2$ : les produits se simplifient deux à deux.

**Étape 2 — Simplifier.**
Il reste $A^5 = P D D D D D P^{-1} = P D^5 P^{-1}$. C'est la proposition A. Plus généralement, $A^n = P D^n P^{-1}$ pour tout $n \ge 1$.

**Étape 3 — Éliminer les autres propositions.**
B échange $P$ et $P^{-1}$, ce qui donnerait $P^{-1} A P = D$ et non $A^5$. C omet $P^{-1}$ : le produit $P D^5 P$ n'est pas $A^5$ en général. D remplace la puissance cinquième par la multiplication par $5$, confusion classique entre $A^5$ et $5A$.

> **Conclusion.** La bonne réponse est la proposition A : « $P D^5 P^{-1}$ ».`,
    r`**Étape 1 — Calculer $P^{-1}$.**
On a $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, donc $P^2 = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2I_2$. Ainsi $P \times \frac{1}{2}P = I_2$ et $P^{-1} = \frac{1}{2}P$.

**Étape 2 — Calculer $A = P D P^{-1}$.**
$$P D = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 2 & -4 \end{pmatrix}.$$
Puis
$$A = \frac{1}{2}(P D) P = \frac{1}{2}\begin{pmatrix} 2 & 4 \\ 2 & -4 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 6 & -2 \\ -2 & 6 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -1 & 3 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient en ligne 1, colonne 1 de $A$ vaut $3$.

> **Conclusion.** Le coefficient demandé est $\boxed{3}$.`,
    r`**Étape 1 — Écrire l'équation aux valeurs propres.**
Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, les valeurs propres sont les réels $\lambda$ tels que $Av = \lambda v$ ait une solution non nulle, c'est-à-dire tels que
$$\lambda^2 - (a+d)\lambda + (ad - bc) = 0.$$

**Étape 2 — Appliquer à $A$.**
Ici $a = 4$, $b = 1$, $c = 2$, $d = 3$ : $a + d = 7$ et $ad - bc = 12 - 2 = 10$. Donc
$$\lambda^2 - 7\lambda + 10 = 0, \qquad (\lambda - 5)(\lambda - 2) = 0.$$
Les valeurs propres sont $2$ et $5$ : la plus grande vaut $5$, proposition B.

**Étape 3 — Éliminer les autres propositions.**
A ($1$) n'est pas racine ; C ($7$) est la somme des valeurs propres (la trace) et non une valeur propre ; D ($10$) est leur produit (le déterminant).

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons $N$ diagonalisable : $N = P D P^{-1}$ avec $P$ inversible et $D = \operatorname{diag}(d_1, d_2)$. Alors
$$N^2 = P D P^{-1} P D P^{-1} = P D^2 P^{-1}.$$

**Étape 2 — Exploiter $N^2 = 0$.**
Or $N^2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. Donc $P D^2 P^{-1} = 0$. En multipliant à gauche par $P^{-1}$ et à droite par $P$, on obtient $D^2 = 0$, soit $d_1^2 = d_2^2 = 0$, d'où $d_1 = d_2 = 0$ et $D = 0$.

**Étape 3 — Aboutir à la contradiction.**
Alors $N = P \times 0 \times P^{-1} = 0$, ce qui contredit $N \neq 0$. La matrice $N$ n'est donc pas diagonalisable.

> **Conclusion.** La réponse est « non » : la matrice $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas diagonalisable.`,
    r`**Étape 1 — Calculer $P^{-1}$.**
Pour $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, on vérifie $\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} P = I_2$, donc $P^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Calculer $A = P D P^{-1}$.**
$$P D = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 0 & -1 \end{pmatrix},$$
puis
$$A = \begin{pmatrix} 1 & -1 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -2 \\ 0 & -1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient en ligne 1, colonne 2 de $A$ vaut $-2$. On peut vérifier que les colonnes de $P$, $(1\ ;\ 0)$ et $(1\ ;\ 1)$, sont bien des vecteurs propres de $A$ pour les valeurs propres $1$ et $-1$.

> **Conclusion.** Le coefficient demandé est $\boxed{-2}$.`,
    r`**Étape 1 — Trouver les valeurs propres.**
Pour $A = \begin{pmatrix} 5 & 2 \\ 2 & 5 \end{pmatrix}$ : trace $= 10$, déterminant $= 25 - 4 = 21$. Le polynôme $\lambda^2 - 10\lambda + 21 = (\lambda - 7)(\lambda - 3)$ a pour racines $7$ et $3$.

**Étape 2 — Trouver les vecteurs propres et former $P$.**
Pour $7$ : $A - 7I_2 = \begin{pmatrix} -2 & 2 \\ 2 & -2 \end{pmatrix}$, d'où $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Pour $3$ : $A - 3I_2 = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$, d'où $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. On pose $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, $D = \operatorname{diag}(7, 3)$, et $P^{-1} = \frac{1}{2}P$.

**Étape 3 — Calculer $A^3$.**
$$A^3 = P D^3 P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 343 & 0 \\ 0 & 27 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 370 & 316 \\ 316 & 370 \end{pmatrix} = \begin{pmatrix} 185 & 158 \\ 158 & 185 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 vaut $158$.

> **Conclusion.** Le coefficient demandé est $\boxed{158}$.`,
    r`**Étape 1 — Traduire $A = P D P^{-1}$.**
L'égalité $A = P D P^{-1}$ équivaut à $A P = P D$. Notons $v_1, v_2$ les colonnes de $P$ et $d_1, d_2$ les coefficients diagonaux de $D$.

**Étape 2 — Lire colonne par colonne.**
La $k$-ième colonne de $A P$ est $A v_k$, tandis que la $k$-ième colonne de $P D$ est $d_k v_k$ (car $D$ multiplie la colonne $k$ par $d_k$). Donc $A v_k = d_k v_k$ : la colonne $v_k$ de $P$ est un vecteur propre de $A$ associé à la valeur propre $d_k$.

**Étape 3 — Éliminer les autres propositions.**
A : la $k$-ième colonne de $P$ est un vecteur propre de $A$, pas de $D$ (sauf si $P = I_2$). B : rien ne relie les colonnes de $P$ à $A^{\mathsf{T}}$. D : l'indice $k$ n'est pas la valeur propre, c'est $d_k$ qui l'est. La bonne proposition est C.

> **Conclusion.** La bonne réponse est la proposition C : « un vecteur propre de $A$ associé à la valeur propre $d_k$ ».`,
    r`**Étape 1 — Calculer $N^2$.**
On a $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, donc $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. Toutes les puissances $N^k$ pour $k \ge 2$ sont nulles.

**Étape 2 — Développer par la formule du binôme.**
Comme $I_2$ commute avec $N$, la formule du binôme s'applique :
$$A^6 = (I_2 + N)^6 = I_2 + 6N + \binom{6}{2} N^2 + \cdots + N^6 = I_2 + 6N = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient en ligne 1, colonne 2 de $A^6$ vaut $6$. On retrouve ainsi la formule $A^n = I_2 + nN$, alors que $A$ n'est pas diagonalisable (sa seule valeur propre est $1$, double).

> **Conclusion.** Le coefficient demandé est $\boxed{6}$.`,
    r`**Étape 1 — Étudier les matrices diagonales et nilpotentes.**
La matrice A est diagonale, donc diagonalisable (avec $P = I_2$). La matrice B est $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ : $N \neq 0$ et $N^2 = 0$. Si $N = P D P^{-1}$, alors $D^2 = 0$ donc $D = 0$ puis $N = 0$, contradiction : B n'est pas diagonalisable.

**Étape 2 — Étudier la matrice C.**
Pour $C = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$ : trace $= 3$, déterminant $= 2 - 6 = -4$, donc $\lambda^2 - 3\lambda - 4 = (\lambda - 4)(\lambda + 1)$. Pour $4$, $C - 4I_2 = \begin{pmatrix} -3 & 2 \\ 3 & -2 \end{pmatrix}$ et $v_1 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$ convient. Pour $-1$, $C + I_2 = \begin{pmatrix} 2 & 2 \\ 3 & 3 \end{pmatrix}$ et $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ convient. Alors $P = \begin{pmatrix} 2 & 1 \\ 3 & -1 \end{pmatrix}$ a pour déterminant $-2 - 3 = -5 \neq 0$ : $P$ est inversible et $C = P \operatorname{diag}(4, -1) P^{-1}$. C est diagonalisable.

**Étape 3 — Étudier la matrice D.**
Pour $D = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$ : trace $= 2$, déterminant $= 1$, donc $\lambda^2 - 2\lambda + 1 = (\lambda - 1)^2$. Si $D = P \operatorname{diag}(d_1, d_2) P^{-1}$, les valeurs propres sont $1$ et $1$, donc $D = P I_2 P^{-1} = I_2$, contradiction avec $D \neq I_2$. D n'est pas diagonalisable (de même, $D - I_2 = \begin{pmatrix} 0 & 0 \\ 3 & 0 \end{pmatrix}$ est non nulle et de carré nul).

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ » et la proposition C : « $\begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Relier l'inversibilité de $A$ à celle de $D$.**
Si $A = P D P^{-1}$ avec $P$ inversible, alors $\det A = \det P \cdot \det D \cdot \det(P^{-1}) = \det D = d_1 d_2$. Donc $A$ est inversible si et seulement si $d_1 d_2 \neq 0$.

**Étape 2 — Chercher un contre-exemple.**
Il suffit de choisir une matrice diagonale ayant un coefficient diagonal nul, par exemple $D_0 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Elle est diagonalisable (avec $P = I_2$, $D = D_0$) et son déterminant vaut $0$ : elle n'est pas inversible.

**Étape 3 — Conclure.**
La réponse est donc négative : une matrice diagonalisable peut avoir une valeur propre nulle et ne pas être inversible.

> **Conclusion.** La réponse est « non » : par exemple $D_0 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ est diagonalisable et non inversible.`,
    r`**Étape 1 — Trouver les valeurs propres.**
Pour $A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}$ : trace $= 7$, déterminant $= 12 - 2 = 10$. Donc $\lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2)$ : valeurs propres $5$ et $2$.

**Étape 2 — Trouver une base de vecteurs propres.**
Pour $5$ : $A - 5I_2 = \begin{pmatrix} -1 & 2 \\ 1 & -2 \end{pmatrix}$, d'où $v_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$. Pour $2$ : $A - 2I_2 = \begin{pmatrix} 2 & 2 \\ 1 & 1 \end{pmatrix}$, d'où $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. On pose
$$P = \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}, \qquad \det P = -2 - 1 = -3 \neq 0, \qquad P^{-1} = \frac{1}{3}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \qquad D = \operatorname{diag}(5, 2).$$

**Étape 3 — Calculer $A^3 = P D^3 P^{-1}$.**
$$P D^3 = \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 125 & 0 \\ 0 & 8 \end{pmatrix} = \begin{pmatrix} 250 & 8 \\ 125 & -8 \end{pmatrix},$$
d'où
$$A^3 = \frac{1}{3}\begin{pmatrix} 250 & 8 \\ 125 & -8 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 258 & 234 \\ 117 & 141 \end{pmatrix} = \begin{pmatrix} 86 & 78 \\ 39 & 47 \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 2 vaut $78$. On vérifie que $A^2 = \begin{pmatrix} 18 & 14 \\ 7 & 11 \end{pmatrix}$ et $A^2 A = \begin{pmatrix} 86 & 78 \\ 39 & 47 \end{pmatrix}$.

> **Conclusion.** Le coefficient demandé est $\boxed{78}$.`,
    r`**Étape 1 — Chercher les valeurs propres.**
Pour $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ : trace $= 4$, déterminant $= 4$, donc $\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$. La seule valeur propre est $2$, d'ordre $2$.

**Étape 2 — Montrer la non-diagonalisabilité.**
Si $A$ était diagonalisable, on aurait $A = P D P^{-1}$ avec $D = \operatorname{diag}(d_1, d_2)$. Les valeurs propres de $A$ sont $d_1$ et $d_2$ (car $A$ et $D$ ont le même polynôme caractéristique), donc $d_1 = d_2 = 2$ et $D = 2I_2$. Alors $A = P (2I_2) P^{-1} = 2I_2$, ce qui est faux puisque $A \neq 2I_2$. Donc $A$ n'est pas diagonalisable.

**Étape 3 — Interpréter avec $A - 2I_2$ et éliminer les distracteurs.**
On a $A - 2I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \neq 0$ et $(A - 2I_2)^2 = 0$ : c'est exactement ce qu'affirme la proposition B. A est fausse car il n'y a pas deux valeurs propres distinctes ; C est fausse car $A$ a un coefficient non nul hors diagonale ; D est fausse car $N = A - 2I_2$ vérifie $N^2 = 0$ et non $N^2 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $A$ n'est pas diagonalisable car $A - 2I_2$ est non nulle et de carré nul. ».`,
    r`**Étape 1 — Réfuter A.**
Prenons $P = I_2$ et $D = \operatorname{diag}(0, 1)$. Alors $A = I_2 D I_2^{-1} = D \neq 0$ bien que $d_1 = 0$. La proposition A est fausse.

**Étape 2 — Vérifier B et C.**
B : par récurrence, $A^n = P D^n P^{-1}$ (les $P^{-1} P$ se simplifient deux à deux). C : $\det A = \det P \cdot \det D \cdot \det(P^{-1}) = \det D = d_1 d_2$, donc $A$ est inversible si et seulement si $d_1 d_2 \neq 0$, c'est-à-dire $d_1 \neq 0$ et $d_2 \neq 0$. B et C sont vraies.

**Étape 3 — Vérifier D.**
Si $A$ est inversible, alors $d_1 \neq 0$ et $d_2 \neq 0$, donc $D^{-1} = \operatorname{diag}(1/d_1, 1/d_2)$ existe et
$$(P D^{-1} P^{-1})(P D P^{-1}) = P D^{-1} D P^{-1} = P I_2 P^{-1} = I_2.$$
Ainsi $A^{-1} = P D^{-1} P^{-1}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout entier $n \ge 1$, $A^n = P D^n P^{-1}$. », la proposition C : « $A$ est inversible si et seulement si $d_1 \neq 0$ et $d_2 \neq 0$. » et la proposition D : « Si $A$ est inversible, alors $A^{-1} = P D^{-1} P^{-1}$. ».`,
    r`**Étape 1 — Diagonaliser $A$.**
Pour $A = \begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix}$ : trace $= 8$, déterminant $= 16 - 4 = 12$, donc $\lambda^2 - 8\lambda + 12 = (\lambda - 6)(\lambda - 2)$. Pour $6$, $A - 6I_2 = \begin{pmatrix} -2 & 2 \\ 2 & -2 \end{pmatrix}$ donne $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Pour $2$, $A - 2I_2 = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$ donne $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. On pose $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, $D = \operatorname{diag}(6, 2)$ et $P^{-1} = \frac{1}{2}P$.

**Étape 2 — Écrire $A^n$.**
$$A^4 = P D^4 P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 6^4 & 0 \\ 0 & 2^4 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1296 + 16 & 1296 - 16 \\ 1296 - 16 & 1296 + 16 \end{pmatrix} = \begin{pmatrix} 656 & 640 \\ 640 & 656 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient en ligne 2, colonne 1 vaut $640$. On pouvait aussi retenir la formule générale : le coefficient hors diagonale de $A^n$ vaut $\frac{6^n - 2^n}{2}$, soit $\frac{1296 - 16}{2} = 640$ pour $n = 4$.

> **Conclusion.** Le coefficient demandé est $\boxed{640}$.`,
    r`**Étape 1 — Calculer les premières puissances.**
Pour $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ :
$$A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}, \qquad A^3 = \begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}, \qquad A^4 = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}.$$
Les coefficients sont les nombres de Fibonacci : $A^n = \begin{pmatrix} u_{n-1} & u_n \\ u_n & u_{n+1} \end{pmatrix}$ avec $u_0 = 0$, $u_1 = 1$, $u_{n+2} = u_{n+1} + u_n$.

**Étape 2 — Calculer $A^8$.**
$$A^8 = (A^4)^2 = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix} = \begin{pmatrix} 4 + 9 & 6 + 15 \\ 6 + 15 & 9 + 25 \end{pmatrix} = \begin{pmatrix} 13 & 21 \\ 21 & 34 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient et vérifier.**
Le coefficient en ligne 2, colonne 2 vaut $34 = u_9$. On pouvait aussi utiliser la diagonalisation : les valeurs propres de $A$ sont $\varphi$ et $\psi$, et $u_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}$, ce qui donne $u_9 = 34$.

> **Conclusion.** Le coefficient demandé est $\boxed{34}$.`,
    r`**Étape 1 — Relier $u_n$ aux puissances de la matrice de Fibonacci.**
Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ et $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$. Alors $A U_n = \begin{pmatrix} u_{n+1} \\ u_n + u_{n+1} \end{pmatrix} = U_{n+1}$, et $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Une récurrence donne $U_n = A^n U_0$, donc $u_n$ est le coefficient $(1,2)$ de $A^n$.

**Étape 2 — Diagonaliser $A$ et reconnaître $\varphi$, $\psi$.**
Les valeurs propres de $A$ vérifient $\lambda^2 - \lambda - 1 = 0$, de racines $\varphi = \frac{1+\sqrt{5}}{2}$ et $\psi = \frac{1-\sqrt{5}}{2}$. Comme $A \begin{pmatrix} 1 \\ \varphi \end{pmatrix} = \varphi \begin{pmatrix} 1 \\ \varphi \end{pmatrix}$ et $A \begin{pmatrix} 1 \\ \psi \end{pmatrix} = \psi \begin{pmatrix} 1 \\ \psi \end{pmatrix}$, on diagonalise $A$ avec $P = \begin{pmatrix} 1 & 1 \\ \varphi & \psi \end{pmatrix}$ et $D = \operatorname{diag}(\varphi, \psi)$, d'où $u_n = \frac{\varphi^n - \psi^n}{\varphi - \psi} = \frac{\varphi^n - \psi^n}{\sqrt{5}}$.

**Étape 3 — Calculer $u_{12}$.**
La relation $\varphi^2 = \varphi + 1$ donne $\varphi^n = u_n \varphi + u_{n-1}$ (et de même pour $\psi$). Pour $n = 12$, on calcule les nombres de Fibonacci : $u_{10} = 55$, $u_{11} = 89$, $u_{12} = 144$. Donc $\varphi^{12} - \psi^{12} = 144(\varphi - \psi) = 144\sqrt{5}$, et $u_{12} = 144$.

**Étape 4 — Vérifier par la matrice.**
En calculant $A^{12} = \begin{pmatrix} u_{11} & u_{12} \\ u_{12} & u_{13} \end{pmatrix} = \begin{pmatrix} 89 & 144 \\ 144 & 233 \end{pmatrix}$, on retrouve bien $u_{12} = 144$ (par exemple $A^{12} = (A^4)^3$).

> **Conclusion.** On a $u_{12} = \boxed{144}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $A = P D P^{-1}$ avec $A^2 = 0$, alors $P D^2 P^{-1} = 0$, donc $D^2 = 0$. Or $D^2 = \operatorname{diag}(d_1^2, d_2^2)$, donc $d_1 = d_2 = 0$, $D = 0$ et $A = 0$. A est vraie. B : si $D = I_2$, alors $A = P I_2 P^{-1} = P P^{-1} = I_2$. B est vraie.

**Étape 2 — Réfuter C.**
Si $M = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ était diagonalisable, ses valeurs propres vérifieraient $\lambda^2 - 2\lambda + 1 = (\lambda - 1)^2 = 0$, donc $D = \operatorname{diag}(1, 1) = I_2$ et $M = P I_2 P^{-1} = I_2$, contradiction. C est fausse.

**Étape 3 — Vérifier D.**
Si $A = P D P^{-1}$, alors en transposant :
$$A^{\mathsf{T}} = (P^{-1})^{\mathsf{T}} D^{\mathsf{T}} P^{\mathsf{T}} = Q D Q^{-1}, \qquad Q = (P^{-1})^{\mathsf{T}},$$
car $D^{\mathsf{T}} = D$ et $Q^{-1} = P^{\mathsf{T}}$. La matrice $Q$ est inversible et $D$ diagonale : $A^{\mathsf{T}}$ est diagonalisable. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A \in \mathcal{M}_2(\mathbb{R})$ est diagonalisable et $A^2 = 0$, alors $A = 0$. », la proposition B : « Si $A = P D P^{-1}$ avec $D = I_2$, alors $A = I_2$. » et la proposition D : « Si $A \in \mathcal{M}_2(\mathbb{R})$ est diagonalisable, alors $A^{\mathsf{T}}$ est diagonalisable. ».`,
    r`**Étape 1 — Trouver les valeurs propres.**
Pour $A = \begin{pmatrix} 5 & -3 \\ 6 & -4 \end{pmatrix}$ : trace $= 1$, déterminant $= -20 + 18 = -2$. Donc $\lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1)$ : valeurs propres $2$ et $-1$.

**Étape 2 — Diagonaliser.**
Pour $2$ : $A - 2I_2 = \begin{pmatrix} 3 & -3 \\ 6 & -6 \end{pmatrix}$, d'où $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Pour $-1$ : $A + I_2 = \begin{pmatrix} 6 & -3 \\ 6 & -3 \end{pmatrix}$, d'où $v_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$. On pose $P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, $\det P = 1$, $P^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$ et $D = \operatorname{diag}(2, -1)$.

**Étape 3 — Calculer $A^n$.**
$$A^n = P D^n P^{-1} = \begin{pmatrix} 2^n & (-1)^n \\ 2^n & 2(-1)^n \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} - (-1)^n & -2^n + (-1)^n \\ 2^{n+1} - 2(-1)^n & -2^n + 2(-1)^n \end{pmatrix}.$$
Le coefficient en ligne 1, colonne 1 est $2^{n+1} - (-1)^n$ : proposition D. Contrôle pour $n = 1$ : $4 + 1 = 5$ ; pour $n = 2$ : $8 - 1 = 7$ et $A^2 = \begin{pmatrix} 7 & -3 \\ 6 & -2 \end{pmatrix}$. A oublie le facteur $2$, B et C ont un signe faux sur $(-1)^n$.

> **Conclusion.** La bonne réponse est la proposition D : « $2^{n+1} - (-1)^n$ ».`,
    r`**Étape 1 — Diagonaliser $A$.**
Pour $A = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$ : trace $= 6$, déterminant $= 8$, donc $\lambda^2 - 6\lambda + 8 = (\lambda - 4)(\lambda - 2)$. Pour $4$, $A - 4I_2 = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$ donne $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ ; pour $2$, $A - 2I_2 = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ donne $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. On pose $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, $D = \operatorname{diag}(4, 2)$ et $P^{-1} = \frac{1}{2}P$.

**Étape 2 — Exprimer $a_n$.**
$$A^n = P D^n P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 4^n & 0 \\ 0 & 2^n \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 4^n + 2^n & 4^n - 2^n \\ 4^n - 2^n & 4^n + 2^n \end{pmatrix}.$$
Donc $a_n = \frac{4^n + 2^n}{2}$.

**Étape 3 — Calculer la limite.**
En divisant par $4^n$ :
$$\frac{a_n}{4^n} = \frac{1}{2} + \frac{1}{2}\left(\frac{2}{4}\right)^n = \frac{1}{2} + \frac{1}{2}\left(\frac{1}{2}\right)^n.$$
Comme $0 < \frac{1}{2} < 1$, on a $\left(\frac{1}{2}\right)^n \to 0$ quand $n \to +\infty$, donc $\frac{a_n}{4^n} \to \frac{1}{2}$. Contrôle : $a_1 = 3$, $a_1/4 = 0{,}75$ ; $a_2 = 10$, $a_2/16 = 0{,}625$ ; la suite se rapproche bien de $0{,}5$.

> **Conclusion.** La limite demandée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Trouver les valeurs propres.**
Pour $A = \begin{pmatrix} 5 & -4 \\ 2 & -1 \end{pmatrix}$ : trace $= 4$, déterminant $= -5 + 8 = 3$. Donc $\lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3)$ : valeurs propres $1$ et $3$.

**Étape 2 — Diagonaliser.**
Pour $1$ : $A - I_2 = \begin{pmatrix} 4 & -4 \\ 2 & -2 \end{pmatrix}$, d'où $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Pour $3$ : $A - 3I_2 = \begin{pmatrix} 2 & -4 \\ 2 & -4 \end{pmatrix}$, d'où $v_2 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$. On pose
$$P = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}, \qquad \det P = 1 - 2 = -1, \qquad P^{-1} = \begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}, \qquad D = \operatorname{diag}(1, 3).$$

**Étape 3 — Calculer $A^n$ puis $A^5$.**
$$A^n = P D^n P^{-1} = \begin{pmatrix} 1 & 2 \cdot 3^n \\ 1 & 3^n \end{pmatrix}\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} -1 + 2 \cdot 3^n & 2 - 2 \cdot 3^n \\ -1 + 3^n & 2 - 3^n \end{pmatrix}.$$
Pour $n = 5$, $3^5 = 243$, donc le coefficient en ligne 1, colonne 2 vaut $2 - 2 \times 243 = 2 - 486 = -484$. Contrôle pour $n = 1$ : $2 - 6 = -4$ et $A = \begin{pmatrix} 5 & -4 \\ 2 & -1 \end{pmatrix}$ ; pour $n = 2$ : $2 - 18 = -16$ et $A^2 = \begin{pmatrix} 17 & -16 \\ 8 & -7 \end{pmatrix}$.

> **Conclusion.** Le coefficient demandé est $\boxed{-484}$.`,
  ],
  "exp-matrices-p11-s0": [
    r`**Étape 1 — Rappeler la règle des dimensions.**
Si $A\in\mathcal{M}_{n,p}(\mathbb{R})$ et $B\in\mathcal{M}_{p,m}(\mathbb{R})$, le produit $AB$ est défini car le nombre de colonnes de $A$ égale le nombre de lignes de $B$, et l'on a $AB\in\mathcal{M}_{n,m}(\mathbb{R})$.

**Étape 2 — Appliquer aux dimensions données.**
Ici $n=3$, $p=2$ et $m=4$. La matrice $AB$ a donc $3$ lignes et $4$ colonnes, autrement dit $AB\in\mathcal{M}_{3,4}(\mathbb{R})$.

**Étape 3 — Éliminer les distracteurs.**
A confond lignes et colonnes ; C inverse les dimensions ; D correspondrait à $BA$, qui n'est même pas défini ici car $B$ possède $4$ colonnes alors que $A$ possède $3$ lignes.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathcal{M}_{3,4}(\mathbb{R})$ ».`,
    r`**Étape 1 — Écrire la formule du coefficient.**
Pour $A\in\mathcal{M}_{n,p}(\mathbb{R})$ et $B\in\mathcal{M}_{p,m}(\mathbb{R})$, le coefficient $(i\,;\,j)$ de $AB$ vaut $(AB)_{ij}=\sum_{k=1}^{p} a_{ik}b_{kj}$ : on multiplie la ligne $i$ de $A$ par la colonne $j$ de $B$.

**Étape 2 — Calculer le coefficient $(1\,;\,2)$.**
Ici $p=2$. La ligne $1$ de $A$ est $(2\,;\,1)$ et la colonne $2$ de $B$ est $\begin{pmatrix} 4 \\ 2 \end{pmatrix}$. Donc
$$(AB)_{12}=2\times 4+1\times 2=8+2=10.$$

**Étape 3 — Vérifier avec le produit complet.**
On obtient $AB=\begin{pmatrix} 2 & 1 \\ 3 & 0 \end{pmatrix}\begin{pmatrix} 1 & 4 \\ -1 & 2 \end{pmatrix}=\begin{pmatrix} 1 & 10 \\ 3 & 12 \end{pmatrix}$, ce qui confirme $(AB)_{12}=10$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $AB$ vaut $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la règle de transposition d'un produit.**
Pour $A\in\mathcal{M}_{n,p}(\mathbb{R})$ et $B\in\mathcal{M}_{p,m}(\mathbb{R})$, on a $(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$. L'ordre des facteurs est inversé.

**Étape 2 — Vérifier la compatibilité des tailles.**
$B^{\mathsf{T}}\in\mathcal{M}_{m,p}(\mathbb{R})$ et $A^{\mathsf{T}}\in\mathcal{M}_{p,n}(\mathbb{R})$, donc $B^{\mathsf{T}}A^{\mathsf{T}}\in\mathcal{M}_{m,n}(\mathbb{R})$, ce qui est bien la taille de $(AB)^{\mathsf{T}}$. En revanche $A^{\mathsf{T}}B^{\mathsf{T}}$ n'est en général pas défini, et $AB^{\mathsf{T}}$ non plus.

**Étape 3 — Éliminer les distracteurs.**
A conserve l'ordre des facteurs ; B ne renverse pas l'ordre ; D propose $BA$, qui a la bonne taille mais n'a aucune raison d'être égale à $(AB)^{\mathsf{T}}$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $B^{\mathsf{T}}A^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Le cours signale que le produit matriciel n'est pas commutatif. Prenons $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$.

**Étape 2 — Calculer $AB$ et $BA$.**
$$AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}\qquad\text{et}\qquad BA=\begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}.$$
Les deux matrices sont différentes : par exemple $(AB)_{11}=2$ alors que $(BA)_{11}=3$.

**Étape 3 — Conclure.**
On a trouvé un couple de matrices tel que $AB\neq BA$ : le produit matriciel n'est donc pas commutatif en général. La réponse est non.

> **Conclusion.** La réponse est : non, le produit matriciel n'est pas commutatif en général.`,
    r`**Étape 1 — Écrire la formule du coefficient.**
Le coefficient $(2\,;\,1)$ de $AB$ est le produit de la ligne $2$ de $A$ par la colonne $1$ de $B$ : c'est le coefficient $(2\,;\,1)$ de la matrice $AB$.

**Étape 2 — Calculer.**
La ligne $2$ de $A$ est $(3\,;\,4)$ et la colonne $1$ de $B$ est $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Ainsi
$$(AB)_{21}=3\times 0+4\times 1=4.$$

**Étape 3 — Contrôler avec le produit complet.**
$$AB=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}.$$
Le coefficient $(2\,;\,1)$ vaut bien $4$.

> **Conclusion.** Le coefficient $(2\,;\,1)$ de $AB$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Identifier les lignes et colonnes utiles.**
Le coefficient $(1\,;\,1)$ de $BA$ est le produit de la ligne $1$ de $B$, qui est $(1\,;\,2)$, par la colonne $1$ de $A$, qui est $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$.

**Étape 2 — Calculer.**
$$(BA)_{11}=1\times 2+2\times 3=2+6=8.$$

**Étape 3 — Vérification par le produit complet.**
$$BA=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ 3 & 1 \end{pmatrix}=\begin{pmatrix} 8 & 1 \\ 3 & 1 \end{pmatrix}.$$
Le coefficient $(1\,;\,1)$ est bien $8$. On remarque au passage que $BA\neq AB$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $BA$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Analyser chaque égalité.**
On sait que le produit matriciel est associatif et distributif, mais pas commutatif. Il faut donc tester les quatre égalités proposées.

**Étape 2 — Valider D.**
Pour toutes matrices compatibles, la transposée d'un produit renverse l'ordre : $(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$. L'égalité D est donc toujours vraie.

**Étape 3 — Éliminer A, B et C.**
A est fausse en général (non-commutativité). Pour B et C, il manque le terme croisé dans l'autre ordre : $(A+B)^2=A^2+AB+BA+B^2$ et $(A-B)(A+B)=A^2+AB-BA-B^2$, qui diffèrent de $A^2+2AB+B^2$ et $A^2-B^2$ dès que $AB\neq BA$.

> **Conclusion.** La bonne réponse est la proposition D : « $(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$ ».`,
    r`**Étape 1 — Calculer $2A$ et $3B$.**
On multiplie chaque coefficient par le scalaire :
$$2A=\begin{pmatrix} 4 & -2 \\ 6 & 8 \end{pmatrix}\qquad\text{et}\qquad 3B=\begin{pmatrix} 3 & 0 \\ 6 & -6 \end{pmatrix}.$$

**Étape 2 — Soustraire les deux matrices.**
$$2A-3B=\begin{pmatrix} 4-3 & -2-0 \\ 6-6 & 8-(-6) \end{pmatrix}=\begin{pmatrix} 1 & -2 \\ 0 & 14 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(2\,;\,2)$ de $2A-3B$ est le dernier coefficient de la deuxième ligne : il vaut $8+6=14$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $2A-3B$ vaut $\boxed{14}$.`,
    r`**Étape 1 — Rappeler les propriétés du produit.**
Le produit matriciel est associatif : $(AB)C=A(BC)$. Il est distributif à gauche et à droite sur l'addition : $A(B+C)=AB+AC$ et $(A+B)C=AC+BC$. En revanche, il n'est pas commutatif.

**Étape 2 — Valider A, C et D.**
A est l'associativité, C la distributivité à gauche et D la distributivité à droite. Ces trois affirmations sont vraies pour toutes matrices de tailles compatibles.

**Étape 3 — Réfuter B.**
B affirme $AB=BA$ pour toutes matrices carrées. C'est faux : avec $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, on a $AB=\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}\neq BA=\begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$.

> **Conclusion.** La bonne réponse est la proposition A : « Le produit matriciel est associatif : $(AB)C=A(BC)$. », la proposition C : « Pour toutes matrices compatibles, $A(B+C)=AB+AC$. » et la proposition D : « Pour toutes matrices compatibles, $(A+B)C=AC+BC$. ».`,
    r`**Étape 1 — Calculer la taille de $AB$.**
$A\in\mathcal{M}_{2,3}$ et $B\in\mathcal{M}_{3,4}$ : le produit est possible et $AB\in\mathcal{M}_{2,4}(\mathbb{R})$. La matrice $AB$ possède donc $2$ lignes et $4$ colonnes.

**Étape 2 — Calculer la taille de $ABC$.**
$C\in\mathcal{M}_{4,2}(\mathbb{R})$. Comme le nombre de colonnes de $AB$ vaut $4$, égal au nombre de lignes de $C$, le produit $ABC=(AB)C$ est défini et appartient à $\mathcal{M}_{2,2}(\mathbb{R})$.

**Étape 3 — Compter les coefficients.**
Une matrice $2\times2$ possède $2\times 2=4$ coefficients. L'associativité permet aussi d'écrire $ABC=A(BC)$ et l'on retrouve le même résultat.

> **Conclusion.** La matrice $ABC$ possède $\boxed{4}$ coefficients.`,
    r`**Étape 1 — Se souvenir de l'ordre d'inversion.**
Pour deux matrices inversibles $A$ et $B$, on a $(AB)^{-1}=B^{-1}A^{-1}$ : l'ordre des facteurs est renversé, comme pour la transposée.

**Étape 2 — Vérifier par le calcul.**
$$(AB)\,(B^{-1}A^{-1})=A\,(BB^{-1})\,A^{-1}=A\,I_n\,A^{-1}=AA^{-1}=I_n,$$
et de même $(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=I_n$. Donc $B^{-1}A^{-1}$ est bien l'inverse de $AB$.

**Étape 3 — Éliminer les distracteurs.**
B oublie de renverser l'ordre ; C propose $BA$, qui n'est pas l'inverse de $AB$ en général ; D additionne deux inverses, ce qui n'a pas de sens pour la composition. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $B^{-1}A^{-1}$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB=\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 1 & 0 \end{pmatrix}=\begin{pmatrix} 2+1 & 6+0 \\ 0+1 & 0+0 \end{pmatrix}=\begin{pmatrix} 3 & 6 \\ 1 & 0 \end{pmatrix}.$$

**Étape 2 — Calculer $BA$.**
$$BA=\begin{pmatrix} 1 & 3 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 2+0 & 1+3 \\ 2+0 & 1+0 \end{pmatrix}=\begin{pmatrix} 2 & 4 \\ 2 & 1 \end{pmatrix}.$$

**Étape 3 — Former $AB-BA$ et additionner ses coefficients.**
$$AB-BA=\begin{pmatrix} 3-2 & 6-4 \\ 1-2 & 0-1 \end{pmatrix}=\begin{pmatrix} 1 & 2 \\ -1 & -1 \end{pmatrix}.$$
La somme des quatre coefficients vaut $1+2+(-1)+(-1)=1$. On constate que $AB-BA\neq 0$ : les matrices ne commutent pas.

> **Conclusion.** La somme des coefficients de $AB-BA$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer $JM$ et $MJ$ pour une matrice générale.**
Soit $M=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$. Alors
$$JM=\begin{pmatrix} c & d \\ a & b \end{pmatrix}\qquad\text{et}\qquad MJ=\begin{pmatrix} b & a \\ d & c \end{pmatrix}.$$
Ainsi $MJ=JM$ si et seulement si $b=c$ et $a=d$.

**Étape 2 — Tester chaque matrice.**
A : $I_2$ vérifie $a=d=1$ et $b=c=0$, donc $I_2J=JI_2$. B : $a=d=1$ et $b=c=2$, donc elle commute. C : $a=1$, $d=4$ et $b=2$, $c=3$ : ni $a=d$ ni $b=c$, elle ne commute pas. D : $2I_2$ est de la forme $a=d=2$, $b=c=0$, elle commute.

**Étape 3 — Conclure.**
Les matrices de A, B et D commutent avec $J$ ; seule celle de C ne commute pas.

> **Conclusion.** La bonne réponse est la proposition A : « $I_2=\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ », la proposition B : « $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ » et la proposition D : « $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$ ».`,
    r`**Étape 1 — Repérer la ligne et la colonne.**
Le coefficient $(2\,;\,2)$ de $AB$ s'obtient en multipliant la ligne $2$ de $A$, soit $(4\,;\,5\,;\,6)$, par la colonne $2$ de $B$, soit $\begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix}$.

**Étape 2 — Effectuer la somme des trois produits.**
$$(AB)_{22}=4\times 0+5\times 2+6\times 1=0+10+6=16.$$

**Étape 3 — Vérifier le produit complet.**
$$AB=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 2 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 4 & 7 \\ 10 & 16 \end{pmatrix}.$$
Le coefficient $(2\,;\,2)$ est bien $16$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $AB$ vaut $\boxed{16}$.`,
    r`**Étape 1 — Chercher un exemple de produit nul non trivial.**
Dans $\mathcal{M}_2(\mathbb{R})$, posons $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Ces deux matrices sont non nulles.

**Étape 2 — Calculer $AB$.**
$$AB=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$
Ainsi $AB=0$ alors que $A\neq 0$ et $B\neq 0$. On remarque que $BA=\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}\neq AB$.

**Étape 3 — Éliminer les distracteurs.**
A et B sont réfutées par le contre-exemple ci-dessus ; C est fausse puisque $BA\neq AB$ dans cet exemple. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $A$ et $B$ peuvent être toutes les deux non nulles ».`,
    r`**Étape 1 — Montrer que $\lambda I_2$ convient.**
Pour toute matrice $N$, $(\lambda I_2)N=\lambda(I_2N)=\lambda N$ et $N(\lambda I_2)=\lambda(NI_2)=\lambda N$. Donc $\lambda I_2$ commute avec toute matrice $N$.

**Étape 2 — Montrer qu'aucune autre matrice ne convient.**
Soit $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$. En la comparant à $E_{12}=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $E_{21}=\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, on obtient $AE_{12}=\begin{pmatrix} 0 & a \\ 0 & c \end{pmatrix}$ et $E_{12}A=\begin{pmatrix} c & d \\ 0 & 0 \end{pmatrix}$, donc $c=0$ et $a=d$. Puis $AE_{21}=\begin{pmatrix} b & 0 \\ d & 0 \end{pmatrix}$ et $E_{21}A=\begin{pmatrix} 0 & 0 \\ a & b \end{pmatrix}$, donc $b=0$. Ainsi $A=a I_2$.

**Étape 3 — Éliminer les distracteurs.**
Les matrices diagonales autres que $\lambda I_2$ et les matrices symétriques ne commutent pas avec toutes les matrices ; les matrices nulles sont déjà des $\lambda I_2$ (avec $\lambda=0$), donc « uniquement » est faux.

> **Conclusion.** La bonne réponse est la proposition B : « les matrices de la forme $\lambda I_2$ ».`,
    r`**Étape 1 — Relier le coefficient demandé à $AB$.**
On sait que $(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$. Par définition de la transposée, le coefficient $(1\,;\,2)$ de $(AB)^{\mathsf{T}}$ est le coefficient $(2\,;\,1)$ de $AB$.

**Étape 2 — Calculer $AB$.**
$$AB=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}=\begin{pmatrix} 1+6 & 0+2 \\ 3 & 1 \end{pmatrix}=\begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}.$$
Donc $(AB)^{\mathsf{T}}=\begin{pmatrix} 7 & 3 \\ 2 & 1 \end{pmatrix}$.

**Étape 3 — Vérifier par le produit $B^{\mathsf{T}}A^{\mathsf{T}}$.**
$B^{\mathsf{T}}A^{\mathsf{T}}=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}=\begin{pmatrix} 7 & 3 \\ 2 & 1 \end{pmatrix}$. Le coefficient $(1\,;\,2)$ est bien $3$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(AB)^{\mathsf{T}}$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Écrire la formule du coefficient $(1\,;\,2)$.**
Le coefficient $(1\,;\,2)$ de $AB$ est le produit de la ligne $1$ de $A$, soit $(x\,;\,1)$, par la colonne $2$ de $B$, soit $\begin{pmatrix} x \\ 1 \end{pmatrix}$.

**Étape 2 — Développer.**
$$(AB)_{12}=x\times x+1\times 1=x^2+1.$$

**Étape 3 — Vérifier sur une valeur.**
Pour $x=2$, $A=\begin{pmatrix} 2 & 1 \\ 2 & 2 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ donnent $(AB)_{12}=2\times 2+1\times 1=5$, ce qui correspond bien à $x^2+1=2^2+1=5$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $AB$ est $\boxed{x^2+1}$.`,
    r`**Étape 1 — Valider A.**
Si $A\in\mathcal{M}_{n,p}(\mathbb{R})$, alors $AI_p=A$ et $I_nA=A$ : la matrice identité est l'élément neutre du produit matriciel. A est vraie.

**Étape 2 — Valider D et réfuter C.**
Pour tout réel $\lambda$ et toutes matrices compatibles, $(\lambda A)B=A(\lambda B)=\lambda AB$ : D est vraie. En revanche, la transposée d'un produit renverse l'ordre : $(AB)^{\mathsf{T}}=B^{\mathsf{T}}A^{\mathsf{T}}$, et non $A^{\mathsf{T}}B^{\mathsf{T}}$ : C est fausse.

**Étape 3 — Réfuter B.**
$AB=0$ n'entraîne pas $A=0$ ou $B=0$. Par exemple $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ sont non nulles et $AB=0$. B est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $AI_p=A$ et $I_nA=A$ pour $A\in\mathcal{M}_{n,p}(\mathbb{R})$. » et la proposition D : « $(\lambda A)B=A(\lambda B)=\lambda AB$. ».`,
    r`**Étape 1 — Relier le coefficient demandé au produit $ABC$.**
Le coefficient $(1\,;\,2)$ de $(ABC)^{\mathsf{T}}$ est le coefficient $(2\,;\,1)$ de $ABC$.

**Étape 2 — Calculer $BC$ puis $A(BC)$.**
$$BC=\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 1 \\ 3 & 1 \end{pmatrix}.$$
Puis, par associativité,
$$ABC=A(BC)=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 3 & 1 \end{pmatrix}=\begin{pmatrix} 7 & 3 \\ 15 & 7 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
On a donc $(ABC)^{\mathsf{T}}=\begin{pmatrix} 7 & 15 \\ 3 & 7 \end{pmatrix}$, dont le coefficient $(1\,;\,2)$ vaut $15$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(ABC)^{\mathsf{T}}$ vaut $\boxed{15}$.`,
  ],
  "exp-matrices-p11-s1": [
    r`**Étape 1 — Rappeler la formule pour une matrice diagonale.**
Si $D=\operatorname{diag}(d_1,\dots,d_n)$, alors $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ pour tout entier $k\ge1$ : il suffit d'élever chaque coefficient diagonal à la puissance $k$.

**Étape 2 — Appliquer avec $k=3$.**
Ici $d_1=2$, $d_2=-1$ et $d_3=3$, donc
$$D^3=\operatorname{diag}(2^3\,;\,(-1)^3\,;\,3^3)=\operatorname{diag}(8\,;\,-1\,;\,27).$$

**Étape 3 — Éliminer les distracteurs.**
A multiplie les coefficients par $3$ ; B oublie le signe de $(-1)^3$ ; D recopie $D$ au lieu d'élever à la puissance $3$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\operatorname{diag}(8\,;\,-1\,;\,27)$ ».`,
    r`**Étape 1 — Écrire $A$ comme $I_2+N$.**
On a $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Or $N^2=0$.

**Étape 2 — Utiliser la formule $(I+N)^n=I+nN$.**
Comme $N^2=0$ et $I$ commute avec $N$, la formule du cours donne $A^5=(I_2+N)^5=I_2+5N$. Ainsi
$$A^5=\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1\,;\,2)$ de $A^5$ est donc $5$. On peut vérifier avec $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $A^3=A^2A=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$, ce qui confirme la formule.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $A^5$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Se rappeler la définition donnée par le cours.**
Pour toute matrice carrée $A$ d'ordre $n$, on convient que $A^0=I_n$, la matrice identité d'ordre $n$. Cette convention rend cohérente la règle $A^{k+\ell}=A^kA^\ell$ lorsque $k=0$ ou $\ell=0$.

**Étape 2 — Vérifier la cohérence.**
En effet $A^0A^1=I_nA=A=A^1$ et $A^1A^0=AI_n=A$. De même, $(A^0)^\ell=I_n^\ell=I_n=A^0$.

**Étape 3 — Conclure.**
La puissance d'exposant nul d'une matrice carrée n'est donc pas la matrice nulle, mais la matrice identité $I_n$.

> **Conclusion.** Par convention, $A^0=I_n$ : la puissance d'exposant nul vaut la matrice identité.`,
    r`**Étape 1 — Appliquer la règle des matrices diagonales.**
Pour $A=\operatorname{diag}(2\,;\,3)$, on a $A^k=\operatorname{diag}(2^k\,;\,3^k)$ pour tout entier $k\ge1$.

**Étape 2 — Calculer $A^4$.**
$$A^4=\operatorname{diag}(2^4\,;\,3^4)=\operatorname{diag}(16\,;\,81).$$
Le coefficient $(2\,;\,2)$ est le deuxième coefficient diagonal.

**Étape 3 — Conclure.**
On a bien $3^4=3\times3\times3\times3=81$, donc le coefficient $(2\,;\,2)$ de $A^4$ vaut $81$.

> **Conclusion.** Le coefficient $(2\,;\,2)$ de $A^4$ vaut $\boxed{81}$.`,
    r`**Étape 1 — Écrire le produit $N^2=NN$.**
$$N^2=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}.$$

**Étape 2 — Effectuer le produit.**
Le coefficient $(1\,;\,1)$ vaut $0\times0+2\times0=0$ ; le coefficient $(1\,;\,2)$ vaut $0\times2+2\times0=0$ ; le coefficient $(2\,;\,1)$ vaut $0\times0+0\times0=0$ ; le coefficient $(2\,;\,2)$ vaut $0\times2+0\times0=0$. Donc
$$N^2=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 3 — Éliminer les distracteurs.**
B oublie que les deux coefficients $2$ ne se multiplient pas entre eux dans la même position ; C recopie $N$ ; D est la matrice identité, qui n'a rien à voir avec un produit nul. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ ».`,
    r`**Étape 1 — Calculer $A^2$.**
En multipliant $A$ par elle-même, chaque coefficient de $A^2$ vaut $1\times1+1\times1=2$ :
$$A^2=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}=2A.$$

**Étape 2 — En déduire $A^4$.**
Comme $A^2=2A$, on a $A^4=(A^2)^2=(2A)^2=4A^2=4\times2A=8A$. Plus généralement, $A^n=2^{n-1}A$ pour $n\ge1$.

**Étape 3 — Lire le coefficient.**
$$A^4=8\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 8 & 8 \\ 8 & 8 \end{pmatrix}.$$
Le coefficient $(1\,;\,1)$ de $A^4$ vaut donc $8$.

> **Conclusion.** Le coefficient $(1\,;\,1)$ de $A^4$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Réciter la formule du binôme matriciel.**
Si $AB=BA$, les matrices $A$ et $B$ commutent et la formule du binôme s'applique :
$$(A+B)^n=\sum_{k=0}^{n}\binom{n}{k}A^kB^{n-k}.$$

**Étape 2 — Appliquer pour $n=3$.**
$$\binom{3}{0}=\binom{3}{3}=1,\qquad \binom{3}{1}=\binom{3}{2}=3,$$
d'où $(A+B)^3=A^3+3A^2B+3AB^2+B^3$.

**Étape 3 — Éliminer les distracteurs.**
A oublie les termes croisés ; C donne un signe faux au dernier terme ; D oublie les termes $A^2B$ et $AB^2$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $A^3+3A^2B+3AB^2+B^3$ ».`,
    r`**Étape 1 — Vérifier que $N^2=0$.**
$$N^2=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

**Étape 2 — Appliquer la formule $(I+N)^n=I+nN$.**
Pour $n=5$, on obtient
$$(I_2+N)^5=I_2+5N=\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1\,;\,2)$ de $(I_2+N)^5$ est donc $5$. Les puissances supérieures $N^2,N^3,\dots$ sont toutes nulles : seuls les deux premiers termes du binôme subsistent.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(I_2+N)^5$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est vraie par convention : $A^0=I_n$. B est la règle d'addition des exposants $A^{k+\ell}=A^kA^\ell$. D est la règle de puissance d'une puissance : $(A^k)^\ell=A^{k\ell}$. Ces trois propriétés découlent de l'associativité du produit.

**Étape 2 — Réfuter C par un contre-exemple.**
Prenons $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$. Alors $AB=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $(AB)^2=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$, tandis que $A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B^2=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$ donnent $A^2B^2=\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$. Donc $(AB)^2\neq A^2B^2$.

**Étape 3 — Conclure.**
L'égalité $(AB)^n=A^nB^n$ n'est pas vraie pour toutes matrices ; seules A, B et D sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « $A^0=I_n$ pour toute matrice carrée $A$ d'ordre $n$. », la proposition B : « $A^{k+\ell}=A^kA^\ell$ pour tous entiers $k,\ell\ge0$. » et la proposition D : « $(A^k)^\ell=A^{k\ell}$ pour tous entiers $k,\ell\ge0$. ».`,
    r`**Étape 1 — Appliquer la formule des matrices diagonales.**
Pour $D=\operatorname{diag}(-2\,;\,1\,;\,3)$, on a
$$D^3=\operatorname{diag}((-2)^3\,;\,1^3\,;\,3^3)=\operatorname{diag}(-8\,;\,1\,;\,27).$$

**Étape 2 — Additionner les coefficients diagonaux.**
La somme demandée vaut
$$-8+1+27=20.$$

**Étape 3 — Contrôler les signes.**
$(-2)^3=-8$ car l'exposant $3$ est impair ; $1^3=1$ et $3^3=27$. La somme est bien $20$.

> **Conclusion.** La somme des coefficients diagonaux de $D^3$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Écrire $A$ sous la forme $I_2+N$.**
On a $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. Cette matrice $N$ vérifie $N^2=0$.

**Étape 2 — Utiliser $(I+N)^n=I+nN$.**
Comme $I_2$ commute avec $N$, on obtient pour tout $n\ge1$ :
$$A^n=(I_2+N)^n=I_2+nN=\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Éliminer les distracteurs.**
A divise le coefficient par $2$ ; B élève aussi la diagonale à la puissance $n$ ; D remplace $2n$ par $2^n$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$ ».`,
    r`**Étape 1 — Identifier $A$ et $N$ dans la formule du cours.**
On pose $A=2I_2$, qui est inversible et commute avec toute matrice, et $N=\begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$. On vérifie que $N^2=0$ et que $AN=NA$.

**Étape 2 — Appliquer $(A+N)^n=A^n+nA^{n-1}N$.**
Pour $n=3$ :
$$(2I_2+N)^3=(2I_2)^3+3(2I_2)^2N=8I_2+12N.$$

**Étape 3 — Calculer le coefficient $(1\,;\,2)$.**
$$12N=\begin{pmatrix} 0 & 36 \\ 0 & 0 \end{pmatrix},\qquad (2I_2+N)^3=\begin{pmatrix} 8 & 36 \\ 0 & 8 \end{pmatrix}.$$
Le coefficient $(1\,;\,2)$ vaut donc $36$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(2I_2+N)^3$ vaut $\boxed{36}$.`,
    r`**Étape 1 — Calculer $AB$.**
$$AB=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.$$

**Étape 2 — Calculer $(AB)^2$.**
$$(AB)^2=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}.$$

**Étape 3 — Comparer avec $A^2B^2$.**
$A^2=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $B^2=\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, donc
$$A^2B^2=\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}\neq (AB)^2.$$
Le coefficient $(1\,;\,2)$ de $(AB)^2$ est $3$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(AB)^2$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Calculer les premières puissances de $A$.**
$$A^2=\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}=\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}=-I_2.$$
Donc A est vraie. Alors $A^4=(A^2)^2=(-I_2)^2=I_2$ : B est vraie.

**Étape 2 — Réduire les exposants modulo $4$.**
On a $A^3=A^2A=-A=\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\neq A$ : D est fausse. Pour $2025=4\times506+1$, on a $A^{2025}=(A^4)^{506}A=I_2^{506}A=A$ : C est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $A^2=-I_2$ », la proposition B : « $A^4=I_2$ » et la proposition C : « $A^{2025}=A$ ».`,
    r`**Étape 1 — Développer sans supposer la commutation.**
$$(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2,$$
en utilisant la distributivité à gauche et à droite.

**Étape 2 — Comparer avec les autres propositions.**
$A^2+2AB+B^2$ suppose $AB=BA$ ; ce n'est pas vrai en général. $A^2+B^2$ oublie les termes croisés, et $A^2+2BA+B^2$ suppose aussi la commutation. Seule l'expression $A^2+AB+BA+B^2$ reste valable pour toutes matrices carrées $A$ et $B$.

**Étape 3 — Vérifier sur un exemple.**
Avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, on a $(A+B)^2=\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}^2=\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$, alors que $A^2+2AB+B^2=\begin{pmatrix} 5 & 3 \\ 3 & 5 \end{pmatrix}$ : la commutativité est indispensable.

> **Conclusion.** La bonne réponse est la proposition D : « $A^2+AB+BA+B^2$ ».`,
    r`**Étape 1 — Décomposer $A=2I_2+N$.**
On a $A=\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}=2I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. On vérifie $N^2=0$ et $2I_2$ commute avec $N$.

**Étape 2 — Appliquer la formule $(A_0+N)^n=A_0^n+nA_0^{n-1}N$.**
Avec $A_0=2I_2$ :
$$A^n=(2I_2)^n+n(2I_2)^{n-1}N=2^nI_2+n\,2^{n-1}N=\begin{pmatrix} 2^n & n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}.$$

**Étape 3 — Lire le coefficient et éliminer les distracteurs.**
Le coefficient $(1\,;\,2)$ vaut $n\,2^{n-1}$. A oublie le facteur $n$, C se trompe d'une puissance de $2$, D oublie $n$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $n\,2^{n-1}$ ».`,
    r`**Étape 1 — Calculer $J^2$.**
$$J^2=\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}=\begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}=2J.$$

**Étape 2 — En déduire $J^n$.**
Par récurrence, $J^n=2^{n-1}J$ pour tout $n\ge1$ : c'est vrai au rang $1$, et si $J^n=2^{n-1}J$, alors $J^{n+1}=2^{n-1}J^2=2^{n-1}\times 2J=2^nJ$.

**Étape 3 — Calculer la somme des coefficients de $J^{10}$.**
On a $J^{10}=2^9J$, donc chaque coefficient vaut $2^9=512$. La somme des quatre coefficients vaut
$$4\times 512=2048.$$

> **Conclusion.** La somme des coefficients de $J^{10}$ vaut $\boxed{2048}$.`,
    r`**Étape 1 — Exprimer $A$ et $B$ avec $N$.**
Posons $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Alors $N^2=0$, $A=I_2+N$ et $B=N$. Les matrices $A$ et $B$ commutent puisque $A$ est un polynôme en $N$ : $AB=AN=N+N^2=N=BA$.

**Étape 2 — Appliquer le binôme ou la formule $(I+N)^n$.**
On a $A+B=I_2+2N$, avec $(2N)^2=0$. Donc
$$(A+B)^3=(I_2+2N)^3=I_2+3\times 2N=I_2+6N=\begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1\,;\,2)$ de $(A+B)^3$ est donc $6$. On peut aussi développer $A^3+3A^2B+3AB^2+B^3$ et retrouver $6N$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $(A+B)^3$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Exprimer les puissances de $A$.**
On écrit $A=I_2+N$ avec $N=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$, donc $N^2=0$. Ainsi, pour tout $k\ge0$ :
$$A^k=(I_2+N)^k=I_2+kN=\begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Additionner pour $k=0,1,2,3,4$.**
$$S=\sum_{k=0}^{4}A^k=\begin{pmatrix} 5 & 2(0+1+2+3+4) \\ 0 & 5 \end{pmatrix}=\begin{pmatrix} 5 & 20 \\ 0 & 5 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1\,;\,2)$ de $S$ vaut $2\times10=20$. On peut aussi utiliser $(I-A)(I+A+\cdots+A^4)=I-A^5$.

> **Conclusion.** Le coefficient $(1\,;\,2)$ de $S$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Valider A.**
Si $AB=BA$, la formule du binôme s'applique et $(A+B)^3=A^3+3A^2B+3AB^2+B^3$. A est vraie.

**Étape 2 — Réfuter B.**
$(AB)^3=ABABAB$ n'est pas égal en général à $A^3B^3=AAABBB$ car on ne peut pas intervertir $A$ et $B$. Par exemple, avec $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B=\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, on a $(AB)^2=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$ et $A^2B^2=\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$, déjà différentes. B est fausse.

**Étape 3 — Valider C et D.**
C est la formule du cours : si $N^2=0$ et $AN=NA$, alors $(A+N)^n=A^n+nA^{n-1}N$ (les termes d'ordre au moins $2$ en $N$ s'annulent). D est la règle des matrices diagonales, conséquence immédiate du produit diagonal. C et D sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « Si $AB=BA$, alors $(A+B)^3=A^3+3A^2B+3AB^2+B^3$. », la proposition C : « Si $N^2=0$ et $AN=NA$, alors $(A+N)^n=A^n+nA^{n-1}N$ pour tout $n\ge1$. » et la proposition D : « Si $D=\operatorname{diag}(d_1,\dots,d_n)$, alors $D^k=\operatorname{diag}(d_1^k,\dots,d_n^k)$ pour tout $k\ge1$. ».`,
  ],
  "exp-matrices-p11-s2": [
    r`**Étape 1 — Rappeler la formule du déterminant.**
Pour $A=\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, le déterminant est le produit des coefficients de la diagonale principale moins le produit des coefficients de l'autre diagonale :
$$\det A=ad-bc.$$

**Étape 2 — Éliminer les distracteurs.**
B additionne les deux produits au lieu de les soustraire ; C et D croisent mal les lettres et ne font pas apparaître le produit des termes diagonalement opposés. Aucune de ces trois expressions ne coïncide avec $ad-bc$.

> **Conclusion.** La bonne réponse est la proposition A : « $ad-bc$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $A=\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$, on lit $a=3$, $b=1$, $c=2$ et $d=4$.

**Étape 2 — Appliquer la formule.**
$$\det A=ad-bc=3\times4-1\times2=12-2=10.$$

**Étape 3 — Vérifier.**
Le produit de la diagonale principale vaut $3\times4=12$, celui de l'autre diagonale vaut $1\times2=2$ ; leur différence est bien $10$. Comme $\det A\neq0$, la matrice $A$ est de plus inversible.

> **Conclusion.** On a $\det A=\boxed{10}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}$, on a $a=2$, $b=1$, $c=3$, $d=2$, donc
$$\det A=ad-bc=2\times2-1\times3=4-3=1.$$
Ce déterminant est non nul : $A$ est inversible et la formule de l'inverse s'applique.

**Étape 2 — Écrire la matrice inverse.**
$$A^{-1}=\frac{1}{1}\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}=\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(2,1)$, situé ligne 2 colonne 1, est $-3$.

> **Conclusion.** Le coefficient $(2,1)$ de $A^{-1}$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer le déterminant.**
Pour $A=\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, on a
$$\det A=1\times4-2\times2=4-4=0.$$

**Étape 2 — Appliquer le critère d'inversibilité.**
Une matrice $A\in\mathcal{M}_2(\mathbb{R})$ est inversible si et seulement si $\det A\neq0$. Ici $\det A=0$, donc $A$ n'est pas inversible. On le comprend aussi en remarquant que la deuxième ligne est le double de la première : les deux lignes sont proportionnelles.

**Étape 3 — Conclure.**
La réponse à la question posée est donc non.

> **Conclusion.** La matrice $A$ n'est pas inversible : la réponse est non.`,
    r`**Étape 1 — Écrire la règle du cours.**
Quand on multiplie une matrice de taille $2\times2$ par un réel $\lambda$, chaque coefficient est multiplié par $\lambda$. La formule est
$$\det(\lambda A)=\lambda^2\det A.$$

**Étape 2 — Appliquer avec $\lambda=2$.**
$$\det(2A)=2^2\det A=4\det A.$$
Le carré vient du fait que $A$ possède deux lignes, donc $n=2$ dans la règle $\det(\lambda A)=\lambda^n\det A$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le carré et donne $2\det A$ ; C utilise l'exposant $3$, valable seulement pour une matrice $3\times3$ ; D oublie complètement le facteur. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $4\det A$ ».`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A=\begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}$ :
$$\det A=3\times4-2\times1=12-2=10.$$
Comme $\det A\neq0$, $A$ est inversible.

**Étape 2 — Utiliser la formule de l'inverse.**
Si $A$ est inversible, $\det(A^{-1})=\frac{1}{\det A}$. On en déduit
$$\det(A^{-1})=\frac{1}{10}=0{,}1.$$

**Étape 3 — Vérifier.**
On peut contrôler avec $\det(A\times A^{-1})=\det A\times\det(A^{-1})=10\times\frac{1}{10}=1=\det I_2$. Le résultat est cohérent.

> **Conclusion.** On a $\det(A^{-1})=\boxed{0{,}1}$.`,
    r`**Étape 1 — Calculer $\det A$ et $\det B$.**
Pour $A=\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ : $\det A=1\times4-2\times3=4-6=-2$.
Pour $B=\begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$ : $\det B=2\times1-0\times1=2$.

**Étape 2 — Utiliser la multiplicativité du déterminant.**
$$\det(AB)=\det A\times\det B=(-2)\times2=-4.$$

**Étape 3 — Vérifier par le calcul direct.**
$AB=\begin{pmatrix} 1\times2+2\times1 & 1\times0+2\times1 \\ 3\times2+4\times1 & 3\times0+4\times1 \end{pmatrix}=\begin{pmatrix} 4 & 2 \\ 10 & 4 \end{pmatrix}$, donc $\det(AB)=4\times4-2\times10=16-20=-4$, ce qui confirme le résultat.

> **Conclusion.** On a $\det(AB)=\boxed{-4}$.`,
    r`**Étape 1 — Calculer le déterminant de $A$.**
Pour $A=\begin{pmatrix} k & 1 \\ 4 & k \end{pmatrix}$ :
$$\det A=k\times k-1\times4=k^2-4.$$

**Étape 2 — Factoriser et résoudre $\det A=0$.**
On reconnaît une différence de carrés : $k^2-4=(k-2)(k+2)$. Ainsi $\det A=0$ équivaut à $k=2$ ou $k=-2$.

**Étape 3 — Conclure et éliminer les distracteurs.**
$A$ est inversible si et seulement si $\det A\neq0$, c'est-à-dire $k\neq2$ et $k\neq-2$. A et B n'excluent qu'une seule valeur, D porte sur $4$ et $-4$ qui ne sont pas concernés. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $k\neq 2$ et $k\neq -2$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : l'inverse de $A^{-1}$ redonne $A$. C est vraie : le déterminant est multiplicatif, $\det(AB)=\det A\times\det B$.

**Étape 2 — Réfuter B.**
L'inverse d'un produit s'écrit $(AB)^{-1}=B^{-1}A^{-1}$ et non $A^{-1}B^{-1}$ : il faut inverser l'ordre des facteurs. Donc B est fausse en général.

**Étape 3 — Réfuter D.**
Pour $\lambda\neq0$, $(\lambda A)^{-1}=\frac{1}{\lambda}A^{-1}=\lambda^{-1}A^{-1}$ et non $\lambda A^{-1}$. En effet, $(\lambda A)(\lambda^{-1}A^{-1})=I_2$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $(A^{-1})^{-1}=A$ » et la proposition C : « $\det(AB)=\det A\times\det B$ ».`,
    r`**Étape 1 — Rappeler la propriété du cours.**
Si $A\in\mathcal{M}_2(\mathbb{R})$ est inversible, alors pour toute colonne $B$, le système $AX=B$ admet l'unique solution $X=A^{-1}B$, obtenue en multipliant à gauche par $A^{-1}$.

**Étape 2 — Justifier existence et unicité.**
Si $X$ est solution, alors $AX=B$ donc $A^{-1}(AX)=A^{-1}B$, soit $X=A^{-1}B$ : il y a au plus une solution. Réciproquement, $X=A^{-1}B$ vérifie $A(A^{-1}B)=(AA^{-1})B=IB=B$ : elle existe.

**Étape 3 — Conclure.**
Le système admet donc toujours une unique solution. La réponse est oui.

> **Conclusion.** Le système $AX=B$ admet toujours une unique solution : la réponse est oui.`,
    r`**Étape 1 — Écrire le système sous forme matricielle.**
Le système $\begin{cases} 3x+y=7 \\ x+2y=4 \end{cases}$ s'écrit $AX=B$ avec
$$A=\begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}\qquad\text{et}\qquad B=\begin{pmatrix} 7 \\ 4 \end{pmatrix}.$$

**Étape 2 — Inverser $A$.**
$\det A=3\times2-1\times1=5\neq0$, donc
$$A^{-1}=\frac{1}{5}\begin{pmatrix} 2 & -1 \\ -1 & 3 \end{pmatrix}.$$

**Étape 3 — Calculer la solution.**
$$X=A^{-1}B=\frac{1}{5}\begin{pmatrix} 2\times7-1\times4 \\ -1\times7+3\times4 \end{pmatrix}=\frac{1}{5}\begin{pmatrix} 10 \\ 5 \end{pmatrix}=\begin{pmatrix} 2 \\ 1 \end{pmatrix}.$$
On vérifie : $3\times2+1=7$ et $2+2\times1=4$. La valeur de $x$ est donc $2$.

> **Conclusion.** La valeur de $x$ est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la règle d'inversion d'un produit.**
Pour deux matrices inversibles $A$ et $B$, l'inverse du produit s'obtient en inversant chaque facteur et en changeant l'ordre :
$$(AB)^{-1}=B^{-1}A^{-1}.$$

**Étape 2 — Vérifier par le produit.**
$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I_2$, et de même $(B^{-1}A^{-1})(AB)=I_2$. Donc $B^{-1}A^{-1}$ est bien l'inverse de $AB$.

**Étape 3 — Éliminer les distracteurs.**
A donne $A^{-1}B^{-1}$ en conservant l'ordre : c'est faux en général car $A$ et $B$ ne commutent pas. B donne $AB$ sans inversion, C oublie d'inverser $B$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $B^{-1}A^{-1}$ ».`,
    r`**Étape 1 — Calculer $AB$.**
$$AB=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}.$$

**Étape 2 — Inverser $AB$.**
$\det(AB)=2\times1-1\times0=2\neq0$. Donc
$$(AB)^{-1}=\frac{1}{2}\begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}=\begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
Le coefficient $(1,2)$ vaut $-\frac{1}{2}$, soit $-0{,}5$. On peut aussi vérifier que $(AB)^{-1}=B^{-1}A^{-1}$.

> **Conclusion.** Le coefficient $(1,2)$ de $(AB)^{-1}$ vaut $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $A=\begin{pmatrix} 2 & x \\ 1 & 3 \end{pmatrix}$, on lit $a=2$, $b=x$, $c=1$ et $d=3$.

**Étape 2 — Appliquer la formule du déterminant.**
$$\det A=ad-bc=2\times3-x\times1=6-x.$$

**Étape 3 — Vérifier.**
Le produit de la diagonale principale vaut $6$, celui de l'autre diagonale vaut $x$ ; leur différence est $6-x$. Cette matrice est inversible exactement lorsque $x\neq6$.

> **Conclusion.** On a $\det A=\boxed{6-x}$.`,
    r`**Étape 1 — Vérifier A et D.**
Si $A$ est inversible, on multiplie $AX=B$ par $A^{-1}$ à gauche et on obtient l'unique solution $X=A^{-1}B$. A et D sont donc vraies.

**Étape 2 — Analyser le cas non inversible.**
Si $A$ n'est pas inversible, le système peut n'avoir aucune solution, mais il peut aussi en avoir une infinité : par exemple $A=0$ et $B=0$ donnent tout vecteur colonne comme solution. C est vraie, B est fausse car elle affirme « jamais ».

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $A$ est inversible, le système $AX=B$ admet une unique solution. », la proposition C : « Si $A$ n'est pas inversible, le système $AX=B$ peut admettre une infinité de solutions. » et la proposition D : « Si $A$ est inversible, la solution est $X=A^{-1}B$. ».`,
    r`**Étape 1 — Utiliser la multiplicativité du déterminant.**
Pour des matrices $2\times2$ :
$$\det(2AB)=\det(2A)\times\det B.$$
En effet, $2AB=(2A)B$.

**Étape 2 — Appliquer $\det(\lambda A)=\lambda^2\det A$.**
Ici $\lambda=2$, donc $\det(2A)=2^2\det A=4\times2=8$. Puis
$$\det(2AB)=8\times3=24.$$

**Étape 3 — Éliminer les distracteurs.**
A oublie le facteur $2^2$ et donnerait $12$ ; C multiplie par $2^3$, ce qui correspondrait à une matrice $3\times3$ ; D oublie le facteur $2$. Seule la valeur $24$ convient.

> **Conclusion.** On a $\det(2AB)=\boxed{24}$.`,
    r`**Étape 1 — Reconnaître $A=I_2+N$.**
On a $A=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$. Donc $A^n=I_2+nN=\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$.

**Étape 2 — Inverser $A^{10}$.**
Pour $n=10$, $A^{10}=\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}$, de déterminant $1$. La formule de l'inverse $2\times2$ donne
$$(A^{10})^{-1}=\frac{1}{1}\begin{pmatrix} 1 & -10 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1,2)$ vaut $-10$. On peut aussi écrire $(A^{10})^{-1}=(A^{-1})^{10}$ avec $A^{-1}=\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$.

> **Conclusion.** Le coefficient $(1,2)$ de $(A^{10})^{-1}$ vaut $\boxed{-10}$.`,
    r`**Étape 1 — Développer le produit en croix.**
Pour $A=\begin{pmatrix} x+1 & 2 \\ 1 & x \end{pmatrix}$, le déterminant est le produit des termes de la diagonale principale moins celui des termes de l'autre diagonale.

**Étape 2 — Calculer.**
$$\det A=(x+1)x-2\times1=x^2+x-2.$$

**Étape 3 — Vérifier.**
Le développement $(x+1)x=x^2+x$ est exact et la soustraction de $2$ donne $x^2+x-2$. On peut factoriser si on le souhaite : $(x-1)(x+2)=x^2+x-2$, ce qui montre que $A$ est inversible pour $x\neq1$ et $x\neq-2$.

> **Conclusion.** On a $\det A=\boxed{x^2+x-2}$.`,
    r`**Étape 1 — Calculer $A^{-1}$.**
Pour $A=\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $\det A=2\times1-1\times1=1$, donc
$$A^{-1}=\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}.$$

**Étape 2 — Utiliser $(A^2)^{-1}=(A^{-1})^2$.**
$$(A^{-1})^2=\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}=\begin{pmatrix} 1\times1+(-1)\times(-1) & 1\times(-1)+(-1)\times2 \\ (-1)\times1+2\times(-1) & (-1)\times(-1)+2\times2 \end{pmatrix}=\begin{pmatrix} 2 & -3 \\ -3 & 5 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(2,2)$ de $(A^2)^{-1}$ est $5$. On peut vérifier que $A^2=\begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$ a bien pour inverse cette matrice de déterminant $1$.

> **Conclusion.** Le coefficient $(2,2)$ de $(A^2)^{-1}$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Calculer le déterminant de $A$.**
Pour $A=\begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}$ :
$$\det A=4\times2-3\times3=8-9=-1.$$
Comme $\det A\neq0$, $A$ est inversible.

**Étape 2 — Appliquer la formule de l'inverse.**
$$A^{-1}=\frac{1}{-1}\begin{pmatrix} 2 & -3 \\ -3 & 4 \end{pmatrix}=\begin{pmatrix} -2 & 3 \\ 3 & -4 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient et vérifier.**
Le coefficient $(2,2)$ vaut $-4$. On contrôle que $A^{-1}A=I_2$ : la deuxième ligne de $A^{-1}$ multipliée par la deuxième colonne de $A$ donne $3\times3+(-4)\times2=9-8=1$.

> **Conclusion.** Le coefficient $(2,2)$ de $A^{-1}$ vaut $\boxed{-4}$.`,
  ],
  "exp-matrices-p11-s3": [
    r`**Étape 1 — Appliquer la définition du signe.**
Le coefficient $(i,j)$ de la comatrice est $c_{ij}=(-1)^{i+j}\Delta_{ij}$, où $\Delta_{ij}$ est le déterminant de la sous-matrice obtenue en supprimant la ligne $i$ et la colonne $j$.

**Étape 2 — Calculer l'exposant.**
Pour $i=1$ et $j=2$, on a $i+j=3$, donc
$$c_{12}=(-1)^{3}\Delta_{12}=-\Delta_{12}.$$
Le signe associé à la position $(1,2)$ est donc $-1$.

**Étape 3 — Éliminer les distracteurs.**
A donne $+1$, signe de la position $(1,1)$ ou $(2,2)$ et non de $(1,2)$. C donne $0$, qui n'est jamais un signe. D est faux : le signe $(-1)^{i+j}$ ne dépend que des positions $i$ et $j$, pas des coefficients de $A$.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Repérer une matrice diagonale.**
La matrice $A=\begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ est diagonale : tous ses coefficients hors de la diagonale sont nuls.

**Étape 2 — Appliquer la formule du déterminant.**
Ici $a=2$, $e=-1$, $i=3$ et tous les autres coefficients sont nuls, donc
$$\det A=a(ei-fh)-b(di-fg)+c(dh-eg)=2\times((-1)\times3-0)-0+0=2\times(-3)=-6.$$

**Étape 3 — Vérifier.**
Pour une matrice diagonale, le déterminant est le produit des coefficients diagonaux : $2\times(-1)\times3=-6$. Les deux méthodes concordent.

> **Conclusion.** On a $\det A=\boxed{-6}$.`,
    r`**Étape 1 — Reconnaître une matrice triangulaire.**
La matrice $A=\begin{pmatrix} 2 & 3 & 4 \\ 0 & 1 & 5 \\ 0 & 0 & 3 \end{pmatrix}$ est triangulaire supérieure : tous les coefficients sous la diagonale sont nuls. Son déterminant est le produit des coefficients diagonaux.

**Étape 2 — Retrouver le résultat par la formule.**
Avec $a=2$, $b=3$, $c=4$, $d=0$, $e=1$, $f=5$, $g=0$, $h=0$, $i=3$ :
$$ei-fh=1\times3-5\times0=3,\quad di-fg=0\times3-5\times0=0,\quad dh-eg=0\times0-1\times0=0.$$
Donc $\det A=2\times3-3\times0+4\times0=6$, ce qui correspond bien à $2\times1\times3=6$.

**Étape 3 — Éliminer les distracteurs.**
B vaut $10$, C $18$ (somme de tous les coefficients) et D $0$ : aucun ne correspond au produit des termes diagonaux. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Rappeler le critère d'inversibilité.**
Une matrice carrée $A$ est inversible si et seulement si son déterminant est non nul.

**Étape 2 — Appliquer le critère.**
Ici $\det A=-5$. Ce nombre est différent de $0$ : le signe « moins » n'a aucune importance pour l'inversibilité. Donc $A$ est inversible.

**Étape 3 — Conclure.**
La matrice $A$ possède bien une matrice inverse $A^{-1}$, et son déterminant vérifie $\det(A^{-1})=\frac{1}{-5}$. La réponse à la question est oui.

> **Conclusion.** La matrice $A$ est inversible : la réponse est oui.`,
    r`**Étape 1 — Développer par rapport à la deuxième ligne.**
Dans la deuxième ligne de $A=\begin{pmatrix} 2 & 0 & 1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{pmatrix}$, seul le coefficient central $e=3$ est non nul. Son signe est $(-1)^{2+2}=+1$ et sa sous-matrice est $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, de déterminant $2\times2-1\times1=3$.

**Étape 2 — Conclure.**
$$\det A=3\times3=9.$$

**Étape 3 — Vérifier par la première ligne.**
$\det A=2\times(3\times2-0)-0+1\times(0\times0-3\times1)=2\times6-3=12-3=9$. Les deux développements donnent le même résultat.

> **Conclusion.** On a $\det A=\boxed{9}$.`,
    r`**Étape 1 — Calculer les trois sous-déterminants.**
Pour $A=\begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$, on lit $a=2$, $b=1$, $c=0$, $d=1$, $e=3$, $f=1$, $g=0$, $h=1$, $i=2$. Alors
$$ei-fh=3\times2-1\times1=5,\qquad di-fg=1\times2-1\times0=2.$$

**Étape 2 — Appliquer la formule.**
$$\det A=a(ei-fh)-b(di-fg)+c(dh-eg)=2\times5-1\times2+0=10-2=8.$$

**Étape 3 — Vérifier.**
Le terme en $c$ est nul, ce qui simplifie le calcul. On obtient bien un déterminant non nul, donc $A$ est inversible.

> **Conclusion.** On a $\det A=\boxed{8}$.`,
    r`**Étape 1 — Définir $\Delta_{23}$.**
Pour $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$, le déterminant $\Delta_{23}$ s'obtient en supprimant la ligne 2 et la colonne 3 :
$$\Delta_{23}=\det\begin{pmatrix} 1 & 2 \\ 7 & 8 \end{pmatrix}=1\times8-2\times7=8-14=-6.$$

**Étape 2 — Appliquer le signe $(-1)^{2+3}$.**
$$c_{23}=(-1)^{2+3}\Delta_{23}=(-1)\times(-6)=6.$$

**Étape 3 — Éliminer les distracteurs.**
A donne $-6$, en oubliant le signe $(-1)^{2+3}$. B et D donnent $12$ ou $-12$, qui ne correspondent à aucun calcul correct du mineur. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $A=\begin{pmatrix} 1 & 2 & 0 \\ 0 & 3 & 1 \\ 2 & 0 & 1 \end{pmatrix}$, on a $a=1$, $b=2$, $c=0$, $d=0$, $e=3$, $f=1$, $g=2$, $h=0$, $i=1$.

**Étape 2 — Calculer les sous-déterminants.**
$$ei-fh=3\times1-1\times0=3,\qquad di-fg=0\times1-1\times2=-2.$$

**Étape 3 — Appliquer la formule.**
$$\det A=1\times3-2\times(-2)+0\times(dh-eg)=3+4=7.$$

**Étape 4 — Vérifier.**
Le terme en $c$ est nul ; le terme en $b$ est précédé d'un signe moins et $di-fg=-2$, ce qui donne bien $+4$. Donc $\det A=7$.

> **Conclusion.** On a $\det A=\boxed{7}$.`,
    r`**Étape 1 — Écrire les trois sous-déterminants.**
Pour $A=\begin{pmatrix} x & 1 & 0 \\ 1 & x & 1 \\ 0 & 1 & x \end{pmatrix}$, on a $a=x$, $b=1$, $c=0$, $d=1$, $e=x$, $f=1$, $g=0$, $h=1$, $i=x$. Ainsi
$$ei-fh=x\times x-1\times1=x^2-1,\qquad di-fg=1\times x-1\times0=x.$$

**Étape 2 — Appliquer la formule.**
Comme $c=0$ :
$$\det A=x(x^2-1)-1\times x+0=x^3-x-x=x^3-2x.$$

**Étape 3 — Vérifier.**
Le développement est exact : $x(x^2-1)=x^3-x$, puis la soustraction de $x$ donne $x^3-2x$. L'expression est développée et réduite.

> **Conclusion.** On a $\det A=\boxed{x^3-2x}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition même de la comatrice : le coefficient $(i,j)$ est $c_{ij}=(-1)^{i+j}\Delta_{ij}$, où $\Delta_{ij}$ est le déterminant de la sous-matrice privée de la ligne $i$ et de la colonne $j$. B est la formule d'inversion : $A^{-1}=\frac{1}{\det A}C^{\mathsf{T}}$.

**Étape 2 — Réfuter C.**
C omet la transposition : $\frac{1}{\det A}C$ n'est pas l'inverse en général, car il faut transposer la comatrice pour placer chaque cofacteur à la bonne place. C est fausse.

**Étape 3 — Vérifier D.**
Une matrice est inversible si et seulement si son déterminant est non nul. Donc si $\det A=0$, $A$ n'est pas inversible : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Le coefficient $(i,j)$ de $C$ est $c_{ij}=(-1)^{i+j}\Delta_{ij}$. », la proposition B : « $A^{-1}=\frac{1}{\det A}C^{\mathsf{T}}$. » et la proposition D : « Si $\det A=0$, alors $A$ n'est pas inversible. ».`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A=\begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$ :
$$\det A=1\times(1\times1-1\times0)-1\times(0\times1-1\times1)+0=1+1=2.$$
Comme $\det A\neq0$, $A$ est inversible.

**Étape 2 — Calculer les cofacteurs utiles.**
Le coefficient $(1,2)$ de $A^{-1}$ est $\frac{c_{21}}{\det A}$. Or $c_{21}=(-1)^{2+1}\Delta_{21}$ avec
$$\Delta_{21}=\det\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}=1.$$
Donc $c_{21}=-1$.

**Étape 3 — Conclure.**
Le coefficient $(1,2)$ de $A^{-1}$ vaut $\frac{-1}{2}=-0{,}5$. On peut contrôler que $A^{-1}=\frac{1}{2}\begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$.

> **Conclusion.** Le coefficient $(1,2)$ de $A^{-1}$ vaut $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Développer suivant la première ligne.**
Dans la première ligne de $A=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \end{pmatrix}$, seul $b=1$ est non nul. Son signe est $(-1)^{1+2}=-1$ et le mineur associé est
$$\Delta_{12}=\det\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}=1\times1-0\times1=1.$$

**Étape 2 — Calculer le déterminant.**
$$\det A=0\times\Delta_{11}-1\times\Delta_{12}+0\times\Delta_{13}=-1.$$

**Étape 3 — Éliminer les distracteurs.**
A donne $1$ en oubliant le signe moins du cofacteur. B donne $0$ : la première ligne possède des zéros, mais la matrice n'est pas triangulaire. C donne $2$, valeur arbitraire. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-1$ ».`,
    r`**Étape 1 — Calculer le déterminant de $A$.**
Pour $A=\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$ :
$$\det A=2\times(2\times2-1\times1)-1\times(1\times2-1\times1)+1\times(1\times1-2\times1)=2\times3-1-1=4.$$
Donc $A$ est inversible.

**Étape 2 — Remarquer que $A=I_3+J$ où $J$ est la matrice dont tous les coefficients valent $1$.**
On a $J^2=3J$. Posons $B=I_3-\frac{1}{4}J$. Alors
$$AB=(I_3+J)\left(I_3-\frac{1}{4}J\right)=I_3+J-\frac{1}{4}J-\frac{1}{4}J^2=I_3+\frac{3}{4}J-\frac{3}{4}J=I_3.$$
Donc $A^{-1}=B$.

**Étape 3 — Lire le coefficient.**
Le coefficient $(1,2)$ de $A^{-1}=I_3-\frac{1}{4}J$ vaut $-\frac{1}{4}=-0{,}25$.

> **Conclusion.** Le coefficient $(1,2)$ de $A^{-1}$ vaut $\boxed{-0{,}25}$.`,
    r`**Étape 1 — Analyser le premier terme.**
Dans $\det A=a(ei-fh)-b(di-fg)+c(dh-eg)$, le nombre $ei-fh$ est le déterminant de la $2\times2$ obtenue en supprimant la ligne 1 et la colonne 1, c'est-à-dire $\Delta_{11}$. A est donc vraie.

**Étape 2 — Analyser les termes en $b$ et $c$.**
Le terme en $b$ est $-(di-fg)b$ : B est vraie et D, qui écrit le signe $+$, est fausse. Le terme en $c$ est $+(dh-eg)c$ : C est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $ei-fh$ est le déterminant de la sous-matrice obtenue en supprimant la première ligne et la première colonne. », la proposition B : « Le terme contenant $b$ est $-(di-fg)b$. » et la proposition C : « Le terme contenant $c$ est $+(dh-eg)c$. ».`,
    r`**Étape 1 — Rappeler la formule de développement.**
Pour $A=\begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}$ :
$$\det A=a(ei-fh)-b(di-fg)+c(dh-eg).$$

**Étape 2 — Identifier le signe du terme en $b$.**
Le terme contenant $b$ est $-b(di-fg)$, quel que soit le signe de $b$ lui-même : le signe est fixé par la position $(1,2)$ via $(-1)^{1+2}=-1$. Le signe placé devant ce terme est donc « moins ».

**Étape 3 — Conclure.**
La réponse attendue est le mot « moins ».

> **Conclusion.** Le terme contenant $b$ est précédé du signe moins.`,
    r`**Étape 1 — Calculer $\det A$.**
Pour $A=\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$ :
$$\det A=1\times(1\times0-4\times6)-2\times(0\times0-4\times5)+3\times(0\times6-1\times5),$$
soit $\det A=1\times(-24)-2\times(-20)+3\times(-5)=-24+40-15=1$.

**Étape 2 — Utiliser la formule de l'inverse.**
Comme $A^{-1}=\frac{1}{\det A}C^{\mathsf{T}}$, le coefficient $(1,1)$ de $A^{-1}$ est $\frac{c_{11}}{\det A}$. Or
$$c_{11}=(-1)^{1+1}\Delta_{11}=\det\begin{pmatrix} 1 & 4 \\ 6 & 0 \end{pmatrix}=1\times0-4\times6=-24.$$

**Étape 3 — Conclure.**
Le coefficient $(1,1)$ de $A^{-1}$ vaut $\frac{-24}{1}=-24$.

> **Conclusion.** Le coefficient $(1,1)$ de $A^{-1}$ vaut $\boxed{-24}$.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $A=\begin{pmatrix} x & 0 & 1 \\ 0 & x & 0 \\ 1 & 0 & x \end{pmatrix}$, on a $a=x$, $b=0$, $c=1$, $d=0$, $e=x$, $f=0$, $g=1$, $h=0$, $i=x$.

**Étape 2 — Calculer les sous-déterminants.**
$$ei-fh=x\times x-0\times0=x^2,\qquad di-fg=0\times x-0\times1=0,\qquad dh-eg=0\times0-x\times1=-x.$$

**Étape 3 — Appliquer la formule.**
$$\det A=a(ei-fh)-b(di-fg)+c(dh-eg)=x\times x^2-0+1\times(-x)=x^3-x.$$

**Étape 4 — Vérifier.**
Le terme en $b$ est nul et le terme en $c$ vaut $-x$ : on obtient bien $x^3-x$, expression développée et réduite.

> **Conclusion.** On a $\det A=\boxed{x^3-x}$.`,
    r`**Étape 1 — Utiliser la règle de multiplication par un scalaire.**
Pour une matrice de taille $3\times3$ et un réel $\lambda$, chaque ligne est multipliée par $\lambda$, donc le déterminant est multiplié par $\lambda^3$ :
$$\det(\lambda A)=\lambda^3\det A.$$

**Étape 2 — Appliquer avec $\lambda=2$ et $\det A=4$.**
$$\det(2A)=2^3\times\det A=8\times4=32.$$

**Étape 3 — Éliminer les distracteurs.**
A donne $8$, en oubliant de multiplier par $\det A=4$ ; B donne $16=2^2\times4$, en utilisant la formule d'une matrice $2\times2$ ; D recopie $\det A$ sans tenir compte du facteur $2$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $32$ ».`,
    r`**Étape 1 — Écrire $A=I_3+N$.**
On a $A=\begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}=I_3+N$ avec $N=\begin{pmatrix} 0 & 2 & 1 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$. Un calcul donne
$$N^2=\begin{pmatrix} 0 & 0 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix},\qquad N^3=0.$$

**Étape 2 — Calculer $A^{-1}$ à l'aide de $N$.**
Pour $N^3=0$, on a $(I_3+N)(I_3-N+N^2)=I_3-N^3=I_3$. Donc
$$A^{-1}=I_3-N+N^2=\begin{pmatrix} 1 & -2 & -1+4 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & -2 & 3 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1,3)$ de $A^{-1}$ vaut $3$.

> **Conclusion.** Le coefficient $(1,3)$ de $A^{-1}$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Préparer le calcul.**
Pour $A=\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$, on a $a=1$, $b=2$, $c=3$, $d=4$, $e=5$, $f=6$, $g=7$, $h=8$, $i=10$.

**Étape 2 — Calculer les trois sous-déterminants.**
$$ei-fh=5\times10-6\times8=50-48=2,$$
$$di-fg=4\times10-6\times7=40-42=-2,$$
$$dh-eg=4\times8-5\times7=32-35=-3.$$

**Étape 3 — Appliquer la formule.**
$$\det A=1\times2-2\times(-2)+3\times(-3)=2+4-9=-3.$$

**Étape 4 — Comparer à la matrice classique.**
Avec $9$ au lieu de $10$ au dernier coefficient, les trois lignes seraient proportionnelles et le déterminant serait nul ; le $10$ ajoute $3\times1=3$, ce qui donne bien $-3$.

> **Conclusion.** On a $\det A=\boxed{-3}$.`,
  ],
  "exp-matrices-p11-s4": [
    r`**Étape 1 — Appliquer la récurrence.**
On a $U_{n+1}=AU_n$ pour tout $n\in\mathbb{N}$. En partant de $U_0$ :
$$U_1=AU_0,\qquad U_2=AU_1=A(AU_0)=A^2U_0,$$
et plus généralement $U_n=A^nU_0$ par récurrence.

**Étape 2 — Respecter l'ordre de multiplication.**
La multiplication se fait à gauche par $A$ : le produit $A^n$ se place donc à gauche de la colonne $U_0$. L'écriture $U_0A^n$ ne convient pas pour une matrice colonne.

**Étape 3 — Éliminer les distracteurs.**
A propose $U_0A^n$, qui correspond à une multiplication à droite réservée aux matrices lignes $V_n=V_0A^n$. C propose $nAU_0$ et D propose $A^n+U_0$ : aucune de ces deux expressions ne découle de la récurrence. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $A^nU_0$ ».`,
    r`**Étape 1 — Écrire le produit matriciel.**
On a $U_1=AU_0$ avec $A=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$ et $U_0=\begin{pmatrix} 1 \\ 1 \end{pmatrix}$.

**Étape 2 — Calculer $U_1$.**
$$U_1=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix}=\begin{pmatrix} 2\times1+0\times1 \\ 1\times1+3\times1 \end{pmatrix}=\begin{pmatrix} 2 \\ 4 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient demandé.**
La matrice colonne $U_1$ a pour coefficient $(2,1)$ sa deuxième coordonnée, qui vaut $4$.

> **Conclusion.** Le coefficient $(2,1)$ de $U_1$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Écrire le produit matriciel.**
On a $V_1=V_0A$ avec $V_0=\begin{pmatrix} 1 & 2 \end{pmatrix}$ et $A=\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Ici la multiplication par $A$ se fait à droite.

**Étape 2 — Calculer $V_1$.**
$$V_1=\begin{pmatrix} 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1\times1+2\times0 & 1\times3+2\times1 \end{pmatrix}=\begin{pmatrix} 1 & 5 \end{pmatrix}.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1,2)$ de $V_1$ est sa deuxième composante, soit $5$.

> **Conclusion.** Le coefficient $(1,2)$ de $V_1$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Écrire la relation $AP=PD$.**
Notons $C_1$ et $C_2$ les deux colonnes de $P$ et $D=\operatorname{diag}(\lambda_1,\lambda_2)$. Le produit $PD$ multiplie la colonne $C_1$ par $\lambda_1$ et la colonne $C_2$ par $\lambda_2$.

**Étape 2 — Identifier colonne par colonne.**
Le produit $AP$ a pour colonnes $AC_1$ et $AC_2$. L'égalité $AP=PD$ équivaut donc à
$$AC_1=\lambda_1C_1\qquad\text{et}\qquad AC_2=\lambda_2C_2.$$

**Étape 3 — Conclure.**
Chaque colonne de $P$ est un vecteur propre de $A$. Comme $P$ est inversible, ses colonnes sont de plus non nulles. La réponse est le mot « propres ».

> **Conclusion.** Les colonnes de $P$ sont des vecteurs propres de $A$ : la réponse est « propres ».`,
    r`**Étape 1 — Utiliser l'identité de factorisation.**
On sait que $(I-A)(I+A+\cdots+A^{n-1})=I-A^n$. Si $I-A$ est inversible, on multiplie à gauche par $(I-A)^{-1}$ :
$$I+A+\cdots+A^{n-1}=(I-A)^{-1}(I-A^n).$$

**Étape 2 — Vérifier l'ordre des facteurs.**
En développant $(I-A)^{-1}(I-A^n)=(I-A)^{-1}(I-A)(I+A+\cdots+A^{n-1})$, on retrouve bien la somme. L'écriture du cours est $(I-A)^{-1}(I-A^n)$.

**Étape 3 — Éliminer les distracteurs.**
B remplace $I-A^n$ par $I+A^n$ ; C inverse $I-A^n$ au lieu de $I-A$, ce qui n'a pas de sens en général ; D oublie le facteur $(I-A)^{-1}$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(I-A)^{-1}(I-A^n)$ ».`,
    r`**Étape 1 — Exprimer $U_n$ en fonction de $n$.**
On a $U_{n+1}=AU_n$ donc $U_n=A^nU_0$ avec $A=\operatorname{diag}(2,-1)$. Pour une matrice diagonale,
$$A^n=\operatorname{diag}(2^n,(-1)^n).$$

**Étape 2 — Multiplier par $U_0$.**
$$U_n=A^nU_0=\begin{pmatrix} 2^n & 0 \\ 0 & (-1)^n \end{pmatrix}\begin{pmatrix} 1 \\ 3 \end{pmatrix}=\begin{pmatrix} 2^n \\ 3(-1)^n \end{pmatrix}.$$

**Étape 3 — Lire la première coordonnée.**
La première coordonnée de $U_n$ vaut $2^n$. On vérifie pour $n=0$ : on retrouve $2^0=1$, et pour $n=1$ : $2^1=2$.

> **Conclusion.** La première coordonnée de $U_n$ est $\boxed{2^n}$.`,
    r`**Étape 1 — Appliquer la formule des suites lignes.**
Pour $V_{n+1}=V_nA$, on a $V_n=V_0A^n$. Ici $A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=I_2+N$ avec $N=\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ et $N^2=0$.

**Étape 2 — Calculer $A^5$.**
Comme $N^2=0$, la formule du binôme donne $A^n=I_2+nN$, donc
$$A^5=\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}.$$

**Étape 3 — Calculer $V_5$.**
$$V_5=V_0A^5=\begin{pmatrix} 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 1 & 10 \end{pmatrix}.$$
Le coefficient $(1,2)$ de $V_5$ vaut $10$.

> **Conclusion.** Le coefficient $(1,2)$ de $V_5$ vaut $\boxed{10}$.`,
    r`**Étape 1 — Écrire la première ligne de $U_{n+1}$.**
Avec $U_n=\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$, on a $U_{n+1}=\begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix}$. La première ligne vaut donc $u_{n+1}=0\times u_n+1\times u_{n+1}$ : la première ligne de $A$ est $(0\ 1)$.

**Étape 2 — Écrire la seconde ligne.**
La relation $u_{n+2}=3u_{n+1}-2u_n$ s'écrit $u_{n+2}=-2u_n+3u_{n+1}$ : la seconde ligne de $A$ est $(-2\ 3)$.

**Étape 3 — Conclure et éliminer les distracteurs.**
On obtient $A=\begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$. A échange $3$ et $-2$, B et D placent mal les coefficients de la récurrence. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$ ».`,
    r`**Étape 1 — Écrire la formule du point fixe.**
Pour $U_{n+1}=AU_n+B$ avec $I_2-A$ inversible, le point fixe est $U_*=(I_2-A)^{-1}B$. Ici $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ et $B=\begin{pmatrix} 1 \\ 3 \end{pmatrix}$.

**Étape 2 — Calculer $I_2-A$ puis son inverse.**
$$I_2-A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix},\qquad (I_2-A)^{-1}=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}.$$

**Étape 3 — Calculer $U_*$.**
$$U_*=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 3 \end{pmatrix}=\begin{pmatrix} 2 \\ 6 \end{pmatrix}.$$
La première coordonnée de $U_*$ vaut $2$.

> **Conclusion.** La première coordonnée de $U_*$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $U_{n+1}=AU_n$, on multiplie à gauche par $A$ à chaque étape : $U_n=A^nU_0$. A est vraie. Si $V_{n+1}=V_nA$, la multiplication se fait à droite : $V_n=V_0A^n$. B est vraie.

**Étape 2 — Réfuter C.**
C écrit $U_n=U_0A^n$, ce qui correspondrait à une multiplication à droite sur une matrice colonne : l'ordre des facteurs ne convient pas. C est fausse.

**Étape 3 — Vérifier D.**
Si $A=PDP^{-1}$, alors $A^2=PD(P^{-1}P)DP^{-1}=PD^2P^{-1}$, et par récurrence $A^n=PD^nP^{-1}$. D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $U_{n+1}=AU_n$, alors $U_n=A^nU_0$. », la proposition B : « Si $V_{n+1}=V_nA$, alors $V_n=V_0A^n$. » et la proposition D : « Si $A=PDP^{-1}$, alors $A^n=PD^nP^{-1}$. ».`,
    r`**Étape 1 — Utiliser la formule de la somme.**
Pour $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ et $n=4$ :
$$S=I_2+A+A^2+A^3=(I_2-A)^{-1}(I_2-A^4).$$

**Étape 2 — Calculer les deux facteurs.**
$I_2-A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$, donc $(I_2-A)^{-1}=\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$. Par ailleurs $A^4=\begin{pmatrix} \frac{1}{16} & 0 \\ 0 & \frac{1}{16} \end{pmatrix}$, donc $I_2-A^4=\begin{pmatrix} \frac{15}{16} & 0 \\ 0 & \frac{15}{16} \end{pmatrix}$.

**Étape 3 — Multiplier et lire le coefficient.**
$$S=\begin{pmatrix} 2\times\frac{15}{16} & 0 \\ 0 & 2\times\frac{15}{16} \end{pmatrix}=\begin{pmatrix} \frac{15}{8} & 0 \\ 0 & \frac{15}{8} \end{pmatrix}.$$
Le coefficient $(1,1)$ vaut $\frac{15}{8}=1{,}875$. On vérifie : $1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}=\frac{15}{8}$.

> **Conclusion.** Le coefficient $(1,1)$ de $S$ vaut $\boxed{1{,}875}$.`,
    r`**Étape 1 — Poser $W_n=U_n-U_*$.**
On a
$$W_{n+1}=U_{n+1}-U_*=AU_n+B-U_*=AU_n-AU_*=AW_n,$$
car $U_*=AU_*+B$. Donc $W_n=A^nW_0$, c'est-à-dire $U_n-U_*=A^n(U_0-U_*)$.

**Étape 2 — En déduire $U_n$.**
$$U_n=U_*+A^n(U_0-U_*).$$

**Étape 3 — Éliminer les distracteurs.**
A remplace $U_0-U_*$ par $U_0+U_*$ ; B change le signe devant $A^n$ ; C ajoute un facteur $n$ qui n'a pas lieu d'être. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $U_n=U_*+A^n(U_0-U_*)$ ».`,
    r`**Étape 1 — Calculer le point fixe $U_*$.**
Ici $A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ et $B=\begin{pmatrix} 1 \\ 2 \end{pmatrix}$. Donc $I_2-A=\begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ et $(I_2-A)^{-1}=2I_2$. Ainsi
$$U_*=(I_2-A)^{-1}B=2B=\begin{pmatrix} 2 \\ 4 \end{pmatrix}.$$

**Étape 2 — Appliquer la formule générale.**
$$U_n=U_*+A^n(U_0-U_*)=\begin{pmatrix} 2 \\ 4 \end{pmatrix}+\left(\frac{1}{2}\right)^n\begin{pmatrix} -2 \\ -4 \end{pmatrix}.$$
Pour $n=2$ :
$$U_2=\begin{pmatrix} 2 \\ 4 \end{pmatrix}-\frac{1}{4}\begin{pmatrix} 2 \\ 4 \end{pmatrix}=\begin{pmatrix} 1{,}5 \\ 3 \end{pmatrix}.$$

**Étape 3 — Vérifier par récurrence.**
$U_1=AU_0+B=B=\begin{pmatrix} 1 \\ 2 \end{pmatrix}$, puis $U_2=AU_1+B=\begin{pmatrix} 0{,}5 \\ 1 \end{pmatrix}+\begin{pmatrix} 1 \\ 2 \end{pmatrix}=\begin{pmatrix} 1{,}5 \\ 3 \end{pmatrix}$. La première coordonnée vaut $1{,}5$.

> **Conclusion.** La première coordonnée de $U_2$ vaut $\boxed{1{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
$U_{n+1}=\begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix}$. Or $u_{n+2}=b u_n+a u_{n+1}$, donc
$$U_{n+1}=\begin{pmatrix} 0\times u_n+1\times u_{n+1} \\ b u_n+a u_{n+1} \end{pmatrix}=\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}U_n.$$
A est vraie, et B s'en déduit par récurrence : $U_n=A^nU_0$. B est vraie.

**Étape 2 — Réfuter C.**
La matrice $\begin{pmatrix} a & b \\ 1 & 0 \end{pmatrix}$ donnerait en première ligne $au_n+bu_{n+1}$, qui n'est pas $u_{n+1}$ en général. C est fausse.

**Étape 3 — Vérifier D.**
La relation $u_{n+2}=au_{n+1}+bu_n$ permet de calculer chaque terme à partir des deux précédents. Connaissant $u_0$ et $u_1$, on obtient $u_2$, puis $u_3$, et ainsi de suite. D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $U_{n+1}=\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}U_n$. », la proposition B : « $U_n=\begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}^n U_0$. » et la proposition D : « La connaissance de $u_0$ et $u_1$ détermine toute la suite. ».`,
    r`**Étape 1 — Calculer $A^n$ par diagonalisation.**
On a $A=PDP^{-1}$ avec $P=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$ et $D=\operatorname{diag}(2,3)$. Donc $A^n=PD^nP^{-1}$. Le déterminant de $P$ vaut $2-1=1$ et
$$P^{-1}=\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}.$$

**Étape 2 — Exprimer le coefficient $(2,2)$ de $A^n$.**
$$A^n=\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2^n & 0 \\ 0 & 3^n \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}.$$
La deuxième colonne de $D^nP^{-1}$ est $\begin{pmatrix} -2^n \\ 3^n \end{pmatrix}$. En la multipliant par la deuxième ligne $(1\ 2)$ de $P$ :
$$(A^n)_{2,2}=1\times(-2^n)+2\times3^n=2\times3^n-2^n.$$

**Étape 3 — Calculer pour $n=3$.**
$$(A^3)_{2,2}=2\times27-8=54-8=46.$$

**Étape 4 — Vérifier.**
On calcule $A=PDP^{-1}=\begin{pmatrix} 1 & 1 \\ -2 & 4 \end{pmatrix}$, puis $A^3=\begin{pmatrix} -11 & 19 \\ -38 & 46 \end{pmatrix}$ : le coefficient $(2,2)$ est bien $46$.

> **Conclusion.** Le coefficient $(2,2)$ de $A^3$ vaut $\boxed{46}$.`,
    r`**Étape 1 — Calculer les puissances de $A$.**
Pour $A=\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ 0 & 0 \end{pmatrix}$, on calcule $A^2=\begin{pmatrix} \frac{1}{4} & \frac{1}{4} \\ 0 & 0 \end{pmatrix}=\frac{1}{2}A$. Par récurrence, $A^k=\left(\frac{1}{2}\right)^{k-1}A$ pour $k\ge1$.

**Étape 2 — Sommer les puissances.**
$$S=I_2+A+A^2+A^3=I_2+\left(1+\frac{1}{2}+\frac{1}{4}\right)A=I_2+\frac{7}{4}A.$$

**Étape 3 — Lire le coefficient.**
Le coefficient $(1,2)$ de $S$ est celui de $\frac{7}{4}A$, soit $\frac{7}{4}\times\frac{1}{2}=\frac{7}{8}=0{,}875$. On peut aussi vérifier avec $S=(I_2-A)^{-1}(I_2-A^4)$, car $I_2-A$ est inversible.

> **Conclusion.** Le coefficient $(1,2)$ de $S$ vaut $\boxed{0{,}875}$.`,
    r`**Étape 1 — Exploiter l'égalité $AP=PD$.**
Soit $D=\operatorname{diag}(\lambda_1,\lambda_2)$ et notons $C_1,C_2$ les colonnes de $P$. Le produit $PD$ multiplie chaque colonne $C_k$ par $\lambda_k$, tandis que $AP$ a pour colonnes $AC_1$ et $AC_2$.

**Étape 2 — Identifier.**
L'égalité $AP=PD$ donne $AC_1=\lambda_1C_1$ et $AC_2=\lambda_2C_2$ : chaque colonne de $P$ est un vecteur propre de $A$. Comme $P$ est inversible, ses colonnes sont non nulles.

**Étape 3 — Éliminer les distracteurs.**
A confond colonnes et lignes ; C parle des vecteurs propres de $D$ alors que $C_k$ est un vecteur propre de $A$ ; D est faux car $P$ est inversible. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Les colonnes de $P$ sont des vecteurs propres de $A$. ».`,
    r`**Étape 1 — Écrire la matrice compagnon.**
La suite vérifie $u_{n+2}=3u_{n+1}-2u_n$, donc avec $a=3$ et $b=-2$ :
$$U_{n+1}=\begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}U_n,\qquad U_0=\begin{pmatrix} 2 \\ 3 \end{pmatrix}.$$

**Étape 2 — Calculer les termes successifs.**
$u_2=3\times3-2\times2=9-4=5$ ; $u_3=3\times5-2\times3=15-6=9$ ; $u_4=3\times9-2\times5=27-10=17$.

**Étape 3 — Vérifier par la forme explicite.**
L'équation caractéristique $r^2-3r+2=0$ a pour racines $1$ et $2$, donc $u_n=\alpha+\beta\times2^n$. Les conditions $u_0=2$ et $u_1=3$ donnent $\alpha+\beta=2$ et $\alpha+2\beta=3$, d'où $\beta=1$ et $\alpha=1$. Ainsi $u_n=1+2^n$ et $u_4=1+16=17$.

> **Conclusion.** On a $u_4=\boxed{17}$.`,
    r`**Étape 1 — Calculer le point fixe $U_*$.**
Ici $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B=\begin{pmatrix} 2 \\ 3 \end{pmatrix}$. On a $I_2-A=\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$, d'inverse $(I_2-A)^{-1}=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Donc
$$U_*=(I_2-A)^{-1}B=\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 3 \end{pmatrix}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}.$$

**Étape 2 — Utiliser $A^2=0$.**
On vérifie que $A^2=\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$. La formule $U_n=U_*+A^n(U_0-U_*)$ donne donc, pour $n\ge2$, $U_n=U_*$.

**Étape 3 — Conclure et vérifier.**
Ainsi $U_2=U_*=\begin{pmatrix} 5 \\ 3 \end{pmatrix}$, de première coordonnée $5$. Directement : $U_1=AU_0+B=B=\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ puis $U_2=AU_1+B=\begin{pmatrix} 3 \\ 0 \end{pmatrix}+\begin{pmatrix} 2 \\ 3 \end{pmatrix}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}$.

> **Conclusion.** La première coordonnée de $U_2$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
Par définition $U_*=(I-A)^{-1}B$, donc $(I-A)U_*=B$, soit $U_*-AU_*=B$ et $U_*=AU_*+B$ : A est vraie. En posant $W_n=U_n-U_*$, on obtient $W_{n+1}=AW_n$, donc $W_n=A^nW_0$ et $U_n=U_*+A^n(U_0-U_*)$ : B est vraie, et D en est la forme équivalente.

**Étape 2 — Réfuter C.**
C propose $U_n=A^nU_0+U_*$. En général $A^n(U_0-U_*)\ne A^nU_0$, car il faudrait retrancher $A^nU_*$ et non $U_*$. C est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $U_*$ vérifie $U_*=AU_*+B$. », la proposition B : « $U_n=U_*+A^n(U_0-U_*)$. » et la proposition D : « $U_n-U_*=A^n(U_0-U_*)$. ».`,
  ],
};
