import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complets — Mathématiques expertes (programme 2019, Terminale).
 * Chapitres « Matrices et suites » et « Graphes et chaînes de Markov ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursExpertes3: Record<string, CoursePack> = {
  "exp-matrices": {
    objectives: [
      "Reconnaître une matrice, sa taille, ses coefficients, et effectuer addition, multiplication par un réel et produit matriciel lorsque les dimensions le permettent",
      "Calculer un produit matriciel ligne par colonne et exploiter la bilinéarité, l'associativité et la non-commutativité du produit",
      "Utiliser la matrice identité, calculer les puissances $A^n$ d'une matrice et appliquer la formule du binôme $A = I + N$ lorsque $N$ est nilpotente",
      "Caractériser l'inversibilité d'une matrice $2 \\times 2$ par son déterminant et calculer son inverse, puis résoudre un système linéaire par $X = A^{-1}B$",
      "Étudier une suite vectorielle définie par $U_{n+1} = A U_n$, démontrer $U_n = A^n U_0$ et interpréter les suites coordonnées",
      "Calculer des sommes de puissances (séries géométriques matricielles) et reconnaître la relation $(I-A)(I + A + \\cdots + A^{n-1}) = I - A^n$",
      "Associer une matrice d'adjacence à un graphe orienté et dénombrer les chemins de longueur $k$ à l'aide des puissances $M^k$",
      "Rédiger une démonstration par récurrence portant sur des matrices et justifier chaque étape de calcul matriciel",
    ],
    sections: [
      {
        title: "Introduction : pourquoi les matrices changent l'algèbre",
        body: r`Jusqu'en Terminale, une quantité se manipule seule : un réel, une suite, un point. Les matrices introduisent une idée nouvelle, celle d'un **objet à plusieurs entrées** que l'on additionne et que l'on multiplie selon des règles bien précises. Un système d'équations, une suite couplée, une marche aléatoire sur un graphe, une transformation du plan : tous ces objets s'écrivent sous une même forme compacte, $U_{n+1} = A U_n$ ou $P_{n+1} = P_n A$, où $A$ est une matrice.

L'enjeu du chapitre est double. D'abord **calculer** : un produit matriciel se mène ligne par colonne, sans se tromper d'ordre ni de dimension. Ensuite **raisonner** : la multiplication des matrices n'est pas commutative, elle possède des diviseurs de zéro, et une puissance $A^n$ ne se calcule pas comme une puissance de nombre. Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) évaluent précisément ces deux aspects : un calcul exact, une formule pour $A^n$ dûment démontrée par récurrence, et une rédaction qui cite les propriétés utilisées.

**Prérequis de Première et de Seconde** : nombres réels, fractions, puissances, suites arithmétiques et géométriques, résolution de systèmes linéaires $2 \times 2$, notion de fonction et de vecteur, et logique de la démonstration (notamment le principe de récurrence, utilisé sans modération dans ce chapitre).

**Attentes des grands lycées** : savoir démontrer l'associativité du produit matriciel, l'unicité de l'inverse, la formule de l'inverse d'une matrice $2 \times 2$, la relation $(I-A)(I + A + \cdots + A^{n-1}) = I - A^n$ et le théorème du nombre de chemins. On attend aussi que toute conjecture sur $A^n$ soit **prouvée** par récurrence, jamais seulement vérifiée sur trois valeurs.

**Objectif de fin de chapitre** : manipuler les matrices sans hésitation, inverser une matrice $2 \times 2$, étudier une suite $U_{n+1} = A U_n$ et dénombrer des chemins dans un graphe orienté par les puissances de sa matrice d'adjacence.`,
      },
      {
        title: "1. Matrices : vocabulaire, égalité et opérations",
        kind: "cours",
        body: r`**Définition (matrice).** Soient $n$ et $p$ deux entiers naturels non nuls. Une **matrice** de taille $n \times p$ (on dit aussi de format $n \times p$) est un tableau de nombres réels à $n$ lignes et $p$ colonnes. Si $A$ est une telle matrice, on note $a_{ij}$ le coefficient situé sur la ligne $i$ et la colonne $j$, et l'on écrit :
$$A = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1p} \\ a_{21} & a_{22} & \cdots & a_{2p} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{np} \end{pmatrix}, \qquad A = (a_{ij})_{1 \le i \le n,\ 1 \le j \le p}.$$
Le nombre $a_{ij}$ est le coefficient de $A$ en position $(i\,;\,j)$. L'ensemble des matrices $n \times p$ à coefficients réels se note $\mathcal{M}_{n,p}(\mathbb{R})$.

**Vocabulaire.**
- Une matrice **carrée** est une matrice dont le nombre de lignes égale le nombre de colonnes ; $\mathcal{M}_{n,n}(\mathbb{R})$ se note simplement $\mathcal{M}_n(\mathbb{R})$.
- La **matrice nulle** $0_{n,p}$ est la matrice dont tous les coefficients sont nuls. C'est l'élément neutre de l'addition.
- Une matrice **diagonale** est une matrice carrée dont tous les coefficients situés hors de la diagonale sont nuls. On note $\operatorname{diag}(d_1,\dots,d_n)$ la matrice dont les coefficients diagonaux sont $d_1,\dots,d_n$.
- La **matrice identité** $I_n$ est la matrice diagonale dont tous les coefficients diagonaux valent $1$ : $I_n = \operatorname{diag}(1,\dots,1)$.
- Une **matrice ligne** est une matrice à une seule ligne ($1 \times p$) ; une **matrice colonne** est une matrice à une seule colonne ($n \times 1$).

**Égalité.** Deux matrices sont **égales** si et seulement si elles ont la même taille **et** le même coefficient en chaque position :
$$A = B \iff \forall i \in \{1,\dots,n\},\ \forall j \in \{1,\dots,p\},\ a_{ij} = b_{ij}.$$
En particulier, deux matrices de tailles différentes ne sont jamais égales : une matrice $2 \times 3$ n'est pas « égale » à une matrice $3 \times 2$, même si elle contient les mêmes nombres rangés autrement.

**Addition et multiplication par un réel.** Pour $A = (a_{ij})$ et $B = (b_{ij})$ de même taille $n \times p$, et pour $\lambda \in \mathbb{R}$ :
$$A + B = (a_{ij} + b_{ij}), \qquad \lambda A = (\lambda a_{ij}), \qquad A - B = A + (-1)B.$$
Ces opérations se font donc **terme à terme**. Elles possèdent les propriétés habituelles du calcul dans $\mathbb{R}$ : commutativité et associativité de l'addition, existence de la matrice nulle, existence de l'opposée $-A$, distributivité $\lambda(A+B) = \lambda A + \lambda B$ et $(\lambda + \mu)A = \lambda A + \mu A$.

**Exemple résolu.** Soient
$$A = \begin{pmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 5 & -3 \\ 2 & -4 & 1 \end{pmatrix}.$$
Alors
$$A + B = \begin{pmatrix} 3 & 4 & 0 \\ 2 & 0 & -1 \end{pmatrix}, \qquad 2A - B = \begin{pmatrix} 3 & -7 & 9 \\ -2 & 12 & -5 \end{pmatrix}.$$
On vérifie par exemple le coefficient de position $(1\,;\,2)$ dans $2A - B$ : $2 \times (-1) - 5 = -7$.

**Remarque.** L'addition et la multiplication par un réel ne demandent que la **même taille**, pas la même « forme » de tableau. En revanche, le produit matriciel que nous allons définir est une opération tout autre, qui n'a rien à voir avec le produit terme à terme.

> **Erreur classique.** Écrire $A + B$ ou $2A$ lorsque $A$ et $B$ n'ont pas la même taille : l'opération n'a alors aucun sens. Toujours vérifier les dimensions avant de commencer un calcul.`,
      },
      {
        title: "2. Le produit matriciel : définition, règles et non-commutativité",
        kind: "cours",
        body: r`**Définition (produit matriciel).** Soit $A$ une matrice de taille $n \times p$ et $B$ une matrice de taille $p \times m$ : le nombre de **colonnes de $A$** doit égaler le nombre de **lignes de $B$**. On appelle produit $AB$ la matrice de taille $n \times m$ dont le coefficient de position $(i\,;\,j)$ est :
$$(AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj} = a_{i1} b_{1j} + a_{i2} b_{2j} + \cdots + a_{ip} b_{pj}.$$
Autrement dit, on multiplie la **ligne $i$ de $A$** par la **colonne $j$ de $B$**, coefficient à coefficient, et l'on additionne. Le coefficient $(AB)_{ij}$ est le produit scalaire de la $i$-ème ligne de $A$ et de la $j$-ème colonne de $B$.

**Dimensions.** Si $A$ est de taille $n \times p$ et $B$ de taille $q \times m$ :
- le produit $AB$ existe si et seulement si $p = q$ ; il est alors de taille $n \times m$ ;
- le produit $BA$ existe si et seulement si $n = m$ ; il est alors de taille $q \times p$.
Ainsi, pour deux matrices carrées $n \times n$, les deux produits $AB$ et $BA$ existent et ont la même taille, mais ils n'ont en général rien à voir l'un avec l'autre.

**Exemple résolu (matrices rectangulaires).** Soient
$$A = \begin{pmatrix} 1 & 2 & -1 \\ 0 & 3 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 1 \\ 1 & 0 \\ -1 & 2 \end{pmatrix}.$$
$A$ est de taille $2 \times 3$ et $B$ de taille $3 \times 2$ : $AB$ existe, de taille $2 \times 2$. On calcule :
$$AB = \begin{pmatrix} 1 \times 2 + 2 \times 1 + (-1) \times (-1) & 1 \times 1 + 2 \times 0 + (-1) \times 2 \\ 0 \times 2 + 3 \times 1 + 1 \times (-1) & 0 \times 1 + 3 \times 0 + 1 \times 2 \end{pmatrix} = \begin{pmatrix} 5 & -1 \\ 2 & 2 \end{pmatrix}.$$
Le produit $BA$ existe aussi (taille $3 \times 3$) mais n'a pas la même taille que $AB$ : il est donc différent de $AB$ par nature. Le calcul donne $BA = \begin{pmatrix} 2 & 7 & -1 \\ 1 & 2 & -1 \\ -1 & 4 & 3 \end{pmatrix}$.

**Exemple résolu (non-commutativité).** Soient
$$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}.$$
Alors
$$AB = \begin{pmatrix} 1 \times 0 + 2 \times 1 & 1 \times 1 + 2 \times 0 \\ 3 \times 0 + 4 \times 1 & 3 \times 1 + 4 \times 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}, \qquad BA = \begin{pmatrix} 0 \times 1 + 1 \times 3 & 0 \times 2 + 1 \times 4 \\ 1 \times 1 + 0 \times 3 & 1 \times 2 + 0 \times 4 \end{pmatrix} = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}.$$
$AB \ne BA$ : le produit matriciel n'est **pas commutatif**. Deux matrices $A$ et $B$ sont dites **permutables** (ou qui commutent) lorsque $AB = BA$. La matrice identité commute avec toutes les matrices de sa taille, et toute matrice commute avec ses propres puissances.

**Propriétés du produit.** Sous réserve que les dimensions permettent les opérations :
- **Bilinéarité** : $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$ ; pour tout réel $\lambda$, $(\lambda A)B = A(\lambda B) = \lambda(AB)$.
- **Élément neutre** : pour $A$ de taille $n \times p$, $A I_p = A$ et $I_n A = A$.
- **Associativité** : $(AB)C = A(BC)$ lorsque les dimensions permettent les trois produits. Le coefficient $(i\,;\,j)$ des deux membres vaut $\sum_{k}\sum_{\ell} a_{ik} b_{k\ell} c_{\ell j}$ (voir l'approfondissement pour la rédaction complète).
- **Puissances** : pour une matrice carrée $A$, on pose $A^0 = I_n$ et $A^{k+1} = A^k A$. Alors pour tous entiers $k, \ell \ge 0$ : $A^{k+\ell} = A^k A^\ell$ et $(A^k)^\ell = A^{k\ell}$. L'ordre des facteurs n'a pas d'importance ici car ce sont des puissances d'une même matrice.

**Diviseurs de zéro.** Le produit de deux matrices non nulles peut être la matrice nulle. Avec
$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \ne 0, \qquad B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} \ne 0, \qquad AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$
On ne peut donc **jamais** simplifier par $A$ dans une égalité $AB = AC$ sans savoir que $A$ est inversible.

**Développement de $(A+B)^2$.** En utilisant la distributivité :
$$(A+B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2.$$
L'égalité avec $A^2 + 2AB + B^2$ n'est vraie que si $AB = BA$. Exemple avec $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ : on a $AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $BA = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, et le développement exact donne $(A+B)^2 = A^2 + AB + BA + B^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$, ce que l'on vérifie en calculant directement $(A+B)^2$ avec $A+B = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.

> **À retenir.** Avant tout produit, écrire les dimensions : $(n \times p) \times (p \times m) \to (n \times m)$. Dans un développement, ne jamais regrouper $AB$ et $BA$ : ce sont deux matrices a priori différentes.`,
      },
      {
        title: "3. Matrice identité, puissances et formule du binôme",
        kind: "cours",
        body: r`**Matrice identité.** Pour tout $n \in \mathbb{N}^*$, la matrice identité $I_n$ est la matrice carrée de taille $n$ dont les coefficients diagonaux valent $1$ et tous les autres valent $0$ :
$$I_n = \begin{pmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{pmatrix}.$$
Pour toute matrice $A$ de taille $n \times p$ : $A I_p = A$ et $I_n A = A$. C'est le rôle de $I_n$ : elle est à la multiplication matricielle ce que $1$ est à la multiplication des réels.

**Puissances d'une matrice carrée.** Soit $A \in \mathcal{M}_n(\mathbb{R})$. On définit par récurrence :
$$A^0 = I_n, \qquad A^{k+1} = A^k A \quad (k \in \mathbb{N}).$$
Ainsi $A^1 = A$, $A^2 = AA$, $A^3 = A^2 A = A A A$, etc. Comme $A^k$ et $A^\ell$ sont deux puissances d'une même matrice, elles commutent et :
$$A^{k+\ell} = A^k A^\ell, \qquad (A^k)^\ell = A^{k\ell} \qquad (k, \ell \in \mathbb{N}).$$
Ces deux formules se démontrent par récurrence ; on peut aussi les admettre et les utiliser directement.

**Cas des matrices diagonales.** Si $D = \operatorname{diag}(d_1,\dots,d_n)$, alors pour tout $k \in \mathbb{N}$ :
$$D^k = \operatorname{diag}(d_1^k,\dots,d_n^k).$$
En effet, le produit de deux matrices diagonales est diagonal et le coefficient diagonal $i$ est le produit des coefficients diagonaux $i$. Par exemple, pour $D = \begin{pmatrix} 1/2 & 0 \\ 0 & 3 \end{pmatrix}$ :
$$D^k = \begin{pmatrix} 2^{-k} & 0 \\ 0 & 3^k \end{pmatrix}.$$

**Théorème (formule du binôme pour les matrices permutables).** Soient $A, B \in \mathcal{M}_n(\mathbb{R})$ telles que $AB = BA$. Alors pour tout $n \in \mathbb{N}$ :
$$(A+B)^n = \sum_{k=0}^{n} \binom{n}{k} A^k B^{n-k} = \sum_{k=0}^{n} \binom{n}{k} A^{n-k} B^k.$$
**Démonstration (idée).** On procède par récurrence sur $n$. Pour $n = 0$, les deux membres valent $I_n$. Supposons la formule vraie au rang $n$ et multiplions à droite par $A + B$ :
$$(A+B)^{n+1} = (A+B)^n(A+B) = \sum_{k=0}^{n}\binom{n}{k}\left(A^{k+1}B^{n-k} + A^k B^{n-k+1}\right).$$
En regroupant les termes de mêmes puissances et en utilisant la relation de Pascal $\binom{n}{k} + \binom{n}{k-1} = \binom{n+1}{k}$, on obtient la formule au rang $n+1$. La commutativité $AB = BA$ sert à écrire $A^i B^j = B^j A^i$ et à regrouper correctement les termes. $\square$

**Cas particulier $B = I_n$.** La matrice identité commute avec toute matrice $A$, donc
$$(I_n + A)^n = \sum_{k=0}^{n} \binom{n}{k} A^k.$$
Si de plus $A^2 = 0$ (on dit que $A$ est **nilpotente d'indice $2$**), tous les termes d'indice $k \ge 2$ sont nuls, et :
$$(I_n + A)^n = I_n + nA.$$

**Exemple résolu.** Soit $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. On écrit $A = I_2 + N$ avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. Or $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$, donc pour tout $n \in \mathbb{N}$ :
$$A^n = (I_2 + N)^n = I_2 + nN = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}.$$
Ainsi $A^{10} = \begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}$. On peut vérifier que la formule est vraie pour $n = 0$, $n = 1$ et $n = 2$ : $A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$.

**Exemple résolu.** Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. On écrit $A = 2I_2 + N$ avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $N^2 = 0$. Les matrices $2I_2$ et $N$ commutent, donc la formule du binôme s'applique :
$$A^n = (2I_2 + N)^n = (2I_2)^n + n(2I_2)^{n-1}N = 2^n I_2 + n\,2^{n-1} N = \begin{pmatrix} 2^n & n\,2^{n-1} \\ 0 & 2^n \end{pmatrix}.$$
Pour $n = 3$ : $A^3 = \begin{pmatrix} 8 & 12 \\ 0 & 8 \end{pmatrix}$, ce qui est bien cohérent avec $n \cdot 2^{n-1} = 3 \times 4 = 12$.

> **Pièges.** 1) $(AB)^n = A^n B^n$ est faux en général : si $AB \ne BA$, on ne peut pas regrouper les facteurs. 2) $(A+B)^n$ n'est pas donné par la formule du binôme lorsque $AB \ne BA$. 3) Pour utiliser $A = I + N$, il faut vérifier que $N = A - I$ et que $N$ commute avec $I$ (c'est toujours le cas), puis calculer $N^2$, éventuellement $N^3$, avant de conclure.`,
      },
      {
        title: "4. Matrices inversibles, déterminant et inverse d'une matrice 2 × 2",
        kind: "cours",
        body: r`**Définition (matrice inversible).** Une matrice carrée $A \in \mathcal{M}_n(\mathbb{R})$ est **inversible** s'il existe une matrice $B \in \mathcal{M}_n(\mathbb{R})$ telle que
$$AB = BA = I_n.$$
Cette matrice $B$, si elle existe, est appelée l'**inverse** de $A$ et se note $A^{-1}$.

**Unicité de l'inverse.** Une matrice inversible a un unique inverse. En effet, si $B$ et $B'$ sont deux inverses de $A$, alors
$$B = B I_n = B(AB') = (BA)B' = I_n B' = B'.$$
La deuxième égalité utilise l'associativité du produit, la troisième le fait que $BA = I_n$.

**Propriétés immédiates.** Si $A$ et $B$ sont inversibles :
- $(A^{-1})^{-1} = A$ ;
- $(\lambda A)^{-1} = \frac{1}{\lambda}A^{-1}$ pour $\lambda \in \mathbb{R}^*$ ;
- $(AB)^{-1} = B^{-1}A^{-1}$. En effet, $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I_n$, et de même $(B^{-1}A^{-1})(AB) = I_n$ ; l'unicité de l'inverse donne l'égalité. **L'ordre des facteurs est renversé.**
- Plus généralement, si $A_1,\dots,A_k$ sont inversibles : $(A_1 A_2 \cdots A_k)^{-1} = A_k^{-1} \cdots A_2^{-1} A_1^{-1}$.

**Déterminant d'une matrice $2 \times 2$.** Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, on appelle **déterminant** de $A$ le réel
$$\det A = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc.$$

**Théorème.** Une matrice $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ est inversible si et seulement si $\det A = ad - bc \ne 0$. Dans ce cas, son inverse est
$$A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.$$
**Démonstration.** *Sens réciproque.* Supposons $ad - bc \ne 0$ et posons $B = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Alors
$$AB = \frac{1}{ad-bc}\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{ad-bc}\begin{pmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2.$$
Le calcul de $BA$ est identique : $BA = \frac{1}{ad-bc}\begin{pmatrix} da - bc & 0 \\ 0 & ad - bc \end{pmatrix} = I_2$. Donc $A$ est inversible, d'inverse $B$.

*Sens direct.* Supposons $A$ inversible, d'inverse $B$. On admet (et on vérifie en approfondissement) que pour deux matrices $2 \times 2$, $\det(AB) = \det A \cdot \det B$. Comme $AB = I_2$ et $\det I_2 = 1$, on obtient $\det A \cdot \det B = 1$, donc $\det A \ne 0$. $\square$

**Exemple résolu.** Soit $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$. Alors $\det A = 2 \times 3 - 1 \times 5 = 1 \ne 0$, donc $A$ est inversible et
$$A^{-1} = \frac{1}{1}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}.$$
Vérification : $A A^{-1} = \begin{pmatrix} 6 - 5 & -2 + 2 \\ 15 - 15 & -5 + 6 \end{pmatrix} = I_2$.

**Exemple résolu.** Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. On a $\det A = 4 - 6 = -2 \ne 0$, donc
$$A^{-1} = \frac{1}{-2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ 3/2 & -1/2 \end{pmatrix}.$$
Vérification : $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} -2 & 1 \\ 3/2 & -1/2 \end{pmatrix} = \begin{pmatrix} -2 + 3 & 1 - 1 \\ -6 + 6 & 3 - 2 \end{pmatrix} = I_2$.

**Exemple de matrice non inversible.** $A = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ a pour déterminant $2 \times 2 - 4 \times 1 = 0$ : elle n'est pas inversible. En effet, si $A$ avait un inverse, en multipliant $A\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ par $A^{-1}$ on obtiendrait $\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$, absurde.

**Propriétés du déterminant (taille $2 \times 2$).** Pour $A, B \in \mathcal{M}_2(\mathbb{R})$ et $\lambda \in \mathbb{R}$ :
$$\det(AB) = \det A \cdot \det B, \qquad \det(\lambda A) = \lambda^2 \det A, \qquad \det(I_2) = 1.$$
Si $A$ est inversible : $\det(A^{-1}) = \frac{1}{\det A}$ et $\det(A^k) = (\det A)^k$. On vérifie la multiplicativité par le calcul : en développant le déterminant de
$$AB = \begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} e & f \\ g & h \end{pmatrix} = \begin{pmatrix} ae+bg & af+bh \\ ce+dg & cf+dh \end{pmatrix},$$
on trouve
$$(ae+bg)(cf+dh) - (af+bh)(ce+dg) = ad(eh - fg) - bc(eh - fg) = (ad - bc)(eh - fg) = \det A \cdot \det B.$$

> **Erreurs classiques.** 1) $A^{-1}$ n'est pas la matrice des inverses des coefficients : l'inverse de $\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ n'est pas $\begin{pmatrix} 1/2 & 1 \\ 1/5 & 1/3 \end{pmatrix}$. 2) Dans la formule, on échange $a$ et $d$ et on **change les signes** de $b$ et $c$. 3) Une matrice de déterminant nul n'est pas inversible : on ne peut pas « diviser » par elle. 4) L'inverse d'un produit renverse l'ordre : $(AB)^{-1} = B^{-1}A^{-1} \ne A^{-1}B^{-1}$ en général.`,
      },
      {
        title: "5. Suites définies par une relation matricielle U_{n+1} = A U_n",
        kind: "cours",
        body: r`**Définition (suite vectorielle).** Soit $A \in \mathcal{M}_{p}(\mathbb{R})$ et $U_0 \in \mathcal{M}_{p,1}(\mathbb{R})$ une matrice colonne. On définit la suite $(U_n)_{n \in \mathbb{N}}$ de matrices colonnes par
$$U_{n+1} = A U_n \qquad (n \in \mathbb{N}).$$
Si $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ pour $p = 2$, la relation matricielle est équivalente au système de deux suites couplées dont les termes suivants s'expriment linéairement à partir des termes courants.

**Théorème.** Pour tout $n \in \mathbb{N}$ :
$$U_n = A^n U_0.$$
**Démonstration.** Par récurrence sur $n$. Pour $n = 0$, $A^0 U_0 = I_p U_0 = U_0$. Supposons $U_n = A^n U_0$ pour un $n \in \mathbb{N}$. Alors, par définition et hypothèse de récurrence :
$$U_{n+1} = A U_n = A(A^n U_0) = A^{n+1} U_0,$$
en utilisant l'associativité du produit et la relation $A \cdot A^n = A^{n+1}$. La propriété est donc vraie pour tout $n \in \mathbb{N}$. $\square$

**Méthode de résolution.** Pour exprimer $U_n$ en fonction de $n$ :
1. écrire le système sous la forme $U_{n+1} = A U_n$ ;
2. calculer $A^2$, $A^3$, conjecturer une formule pour $A^n$ ;
3. démontrer cette formule par récurrence (initialisation et hérédité $A^{n+1} = A \cdot A^n$ ou $A^n \cdot A$) ;
4. multiplier à gauche par $U_0$ : $U_n = A^n U_0$, puis lire les suites coordonnées.

**Exemple résolu (suite triangulaire).** Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$. On écrit $A = I_2 + N$ avec $N = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ et $N^2 = 0$, donc
$$A^n = I_2 + nN = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}.$$
Ainsi
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 1 + 6n \\ 3 \end{pmatrix}.$$
Les suites coordonnées sont donc $u_n = 6n + 1$ et $v_n = 3$. Vérification pour $n = 1$ : $U_1 = A U_0 = \begin{pmatrix} 1 + 6 \\ 3 \end{pmatrix} = \begin{pmatrix} 7 \\ 3 \end{pmatrix}$, et la formule donne bien $6 \times 1 + 1 = 7$.

**Exemple résolu (suite couplée).** Soient $u_0 = 1$, $v_0 = 1$ et
$$\begin{cases} u_{n+1} = u_n + v_n \\ v_{n+1} = 2v_n \end{cases} \qquad (n \in \mathbb{N}).$$
Posons $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ et $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$. Alors $U_{n+1} = A U_n$. Calculons les premières puissances :
$$A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}, \qquad A^3 = \begin{pmatrix} 1 & 7 \\ 0 & 8 \end{pmatrix}.$$
On conjecture $A^n = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}$ pour tout $n \ge 1$. Démontrons-le par récurrence. Pour $n = 1$ : $2^1 - 1 = 1$ et $2^1 = 2$, ce qui coïncide avec $A$. Si la formule est vraie au rang $n$, alors
$$A^{n+1} = A \cdot A^n = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix} = \begin{pmatrix} 1 & (2^n - 1) + 2^n \\ 0 & 2 \cdot 2^n \end{pmatrix} = \begin{pmatrix} 1 & 2^{n+1} - 1 \\ 0 & 2^{n+1} \end{pmatrix}.$$
La formule est donc vraie pour tout $n \ge 1$ (et aussi pour $n = 0$ avec la convention $2^0 - 1 = 0$). Par conséquent,
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 2^n - 1 \\ 0 & 2^n \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2^n \\ 2^n \end{pmatrix}.$$
Ainsi $u_n = v_n = 2^n$ pour tout $n \in \mathbb{N}$. On retrouve bien $v_n = 2^n$ (suite géométrique de raison $2$) et $u_n = 1 + \sum_{k=0}^{n-1} 2^k = 1 + (2^n - 1) = 2^n$.

**Suite récurrente linéaire d'ordre 2.** Une suite $(u_n)$ vérifiant $u_{n+2} = a u_{n+1} + b u_n$ pour tous $n \in \mathbb{N}$ (avec $a, b \in \mathbb{R}$ fixés) se met sous forme matricielle. Posons
$$U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}, \qquad A = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}.$$
Alors
$$A U_n = \begin{pmatrix} u_{n+1} \\ b u_n + a u_{n+1} \end{pmatrix} = \begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix} = U_{n+1}.$$
*Avec la suite de Fibonacci* $u_0 = 0$, $u_1 = 1$, $u_{n+2} = u_{n+1} + u_n$ : $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$, $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, et $U_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $U_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $U_3 = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$. Les éléments de la première colonne de $A^n$ sont $(u_{n-1}, u_n)$ pour $n \ge 1$ ; une formule explicite pour $A^n$ est obtenue en approfondissement par diagonalisation.

> **Attention à l'ordre.** $U_n$ est une matrice **colonne**, donc $U_n = A^n U_0$ (multiplication **à gauche** par $A^n$). Écrire $U_0 A^n$ n'a aucun sens pour des colonnes. Pour des vecteurs lignes $V_n$, la relation s'écrit $V_{n+1} = V_n A$ et alors $V_n = V_0 A^n$.`,
      },
      {
        title: "6. Suites géométriques matricielles et sommes de puissances",
        kind: "cours",
        body: r`Le cas scalaire $u_{n+1} = a u_n$ se généralise aux matrices : on parle de **suite géométrique matricielle** lorsqu'une suite de matrices vérifie $V_{n+1} = A V_n$ pour une matrice carrée $A$ fixée. La formule $V_n = A^n V_0$ est l'exact analogue de $v_n = a^n v_0$, et la somme des termes correspond à une série géométrique matricielle.

**Théorème (identité télescopique).** Pour tout $A \in \mathcal{M}_p(\mathbb{R})$ et tout $n \in \mathbb{N}^*$ :
$$(I_p - A)(I_p + A + A^2 + \cdots + A^{n-1}) = I_p - A^n,$$
et aussi
$$(I_p + A + A^2 + \cdots + A^{n-1})(I_p - A) = I_p - A^n.$$
**Démonstration.** Développons le premier membre en utilisant la distributivité et $I_p A = A I_p = A$ :
$$(I_p - A)(I_p + A + \cdots + A^{n-1}) = (I_p + A + A^2 + \cdots + A^{n-1}) - (A + A^2 + \cdots + A^{n-1} + A^n).$$
Tous les termes intermédiaires se détruisent deux à deux : $A$ apparaît avec les deux signes, $A^2$ aussi, jusqu'à $A^{n-1}$. Il reste $I_p - A^n$. Le second produit se développe de la même manière, dans l'autre ordre, et donne le même résultat car ce sont des puissances de la même matrice $A$. $\square$

**Corollaire (somme géométrique).** Si la matrice $I_p - A$ est inversible, alors
$$I_p + A + A^2 + \cdots + A^{n-1} = (I_p - A)^{-1}(I_p - A^n).$$
En effet, en multipliant l'identité télescopique à gauche par $(I_p - A)^{-1}$ et en utilisant $(I_p-A)^{-1}(I_p-A) = I_p$, on obtient la formule. Si $I_p - A$ n'est pas inversible, la somme se calcule directement ou par la formule explicite de $A^k$.

**Exemple résolu (matrice diagonale).** Soit $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix}$. Alors $A^k = \operatorname{diag}\big((1/2)^k, (1/3)^k\big)$, donc
$$S_n = I_2 + A + \cdots + A^{n-1} = \begin{pmatrix} \displaystyle\sum_{k=0}^{n-1} 2^{-k} & 0 \\ 0 & \displaystyle\sum_{k=0}^{n-1} 3^{-k} \end{pmatrix} = \begin{pmatrix} 2(1 - 2^{-n}) & 0 \\ 0 & \frac{3}{2}(1 - 3^{-n}) \end{pmatrix}.$$
On a utilisé la somme géométrique scalaire $\sum_{k=0}^{n-1} q^k = \frac{1 - q^n}{1 - q}$ pour $q \ne 1$. Vérification pour $n = 2$ : $S_2 = I_2 + A = \begin{pmatrix} 3/2 & 0 \\ 0 & 4/3 \end{pmatrix}$, et la formule donne $2(1 - 1/4) = 3/2$ et $\frac{3}{2}(1 - 1/9) = \frac{3}{2} \cdot \frac{8}{9} = \frac{4}{3}$.

**Exemple résolu (somme directe).** Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. On sait que $A^k = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$ (écrire $A = I_2 + N$ avec $N^2 = 0$). Alors, pour $n \ge 1$ :
$$I_2 + A + A^2 + \cdots + A^{n-1} = \sum_{k=0}^{n-1}\begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} n & 2 \displaystyle\sum_{k=0}^{n-1} k \\ 0 & n \end{pmatrix} = \begin{pmatrix} n & n(n-1) \\ 0 & n \end{pmatrix}.$$
Pour $n = 3$ : $I_2 + A + A^2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 3 & 6 \\ 0 & 3 \end{pmatrix}$, et $n(n-1) = 6$.

**Application aux récurrences affines matricielles.** Soit $U_{n+1} = A U_n + B$ où $A \in \mathcal{M}_p(\mathbb{R})$ et $B$ est une matrice colonne fixée. Si $I_p - A$ est inversible, on pose
$$U_* = (I_p - A)^{-1}B.$$
Alors $U_* = A U_* + B$ (en multipliant l'égalité par $I_p - A$), et en soustrayant :
$$U_{n+1} - U_* = A(U_n - U_*).$$
La suite $V_n = U_n - U_*$ est donc géométrique matricielle : $V_n = A^n V_0$, d'où
$$U_n = U_* + A^n(U_0 - U_*).$$
*Exemple.* $A = \begin{pmatrix} 1/2 & 0 \\ 0 & 1/3 \end{pmatrix}$, $B = \begin{pmatrix} 1/2 \\ 2/3 \end{pmatrix}$. Alors $I_2 - A = \operatorname{diag}(1/2, 2/3)$ est inversible et $U_* = (I_2 - A)^{-1}B = \operatorname{diag}(2, 3/2)\begin{pmatrix} 1/2 \\ 2/3 \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Si $U_0 = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$, alors
$$U_n = \begin{pmatrix} 1 \\ 1 \end{pmatrix} + \begin{pmatrix} 2^{-n} & 0 \\ 0 & 3^{-n} \end{pmatrix}\begin{pmatrix} 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 1 + 2^{1-n} \\ 1 + 3^{1-n} \end{pmatrix}.$$
On vérifie pour $n = 0$ : $(1 + 2, 1 + 3) = (3, 4) = U_0$, et pour $n = 1$ : $U_1 = A U_0 + B = (3/2 + 1/2, 4/3 + 2/3) = (2, 2)$, ce que donne la formule : $(1 + 1, 1 + 1) = (2, 2)$.

> **Remarque.** L'identité télescopique ne demande pas que $A$ soit inversible ni que $I - A$ le soit : c'est une égalité **polynomiale** valable pour toute matrice $A$. L'inversibilité de $I - A$ n'intervient que pour diviser par $I - A$ et obtenir la formule fermée de la somme.`,
      },
      {
        title: "7. Matrice d'adjacence d'un graphe et dénombrement des chemins",
        kind: "cours",
        body: r`**Graphe orienté.** Un graphe orienté est la donnée d'un ensemble fini de sommets $S = \{1, 2, \dots, r\}$ et d'un ensemble d'**arcs** : un arc est un couple ordonné $(i, j)$ de sommets, que l'on représente par une flèche allant de $i$ vers $j$. On dit que l'arc part de $i$ (origine) et arrive en $j$ (extrémité). On suppose les sommets numérotés de $1$ à $r$.

**Matrice d'adjacence.** La **matrice d'adjacence** du graphe orienté est la matrice carrée $M = (m_{ij}) \in \mathcal{M}_r(\mathbb{R})$ telle que $m_{ij}$ est le nombre d'arcs allant du sommet $i$ vers le sommet $j$. Pour un graphe sans arcs multiples, $m_{ij} \in \{0, 1\}$ : $m_{ij} = 1$ s'il existe un arc de $i$ vers $j$, et $0$ sinon. La $i$-ème ligne de $M$ décrit donc les arcs **sortant** du sommet $i$, et la $j$-ème colonne les arcs **arrivant** au sommet $j$.

**Exemple.** Considérons le graphe orienté à trois sommets défini par les quatre arcs $1 \to 2$, $2 \to 1$, $2 \to 3$ et $3 \to 1$. Sa matrice d'adjacence est
$$M = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}.$$
Le sommet $1$ a un arc sortant (vers $2$), le sommet $2$ en a deux (vers $1$ et $3$), le sommet $3$ en a un (vers $1$). La somme des coefficients de la ligne $i$ est le nombre d'arcs sortant de $i$.

**Définition (chemin).** Un **chemin** de longueur $k$ (avec $k \in \mathbb{N}^*$) du sommet $i$ au sommet $j$ est une suite d'arcs
$$s_0 \to s_1 \to s_2 \to \cdots \to s_k$$
tels que $s_0 = i$, $s_k = j$ et chaque $s_{t-1} \to s_t$ est un arc du graphe. La **longueur** est le nombre d'arcs empruntés, soit $k$. Les sommets et les arcs peuvent être répétés : on parle alors de promenade ; lorsque l'on interdit les répétitions, on précise « chemin simple ». Pour $k = 0$, il n'y a qu'un chemin vide de $i$ vers $i$ et aucun de $i$ vers $j$ si $i \ne j$.

**Théorème (nombre de chemins).** Pour tout $k \in \mathbb{N}$ et tous sommets $i, j$ :
$$\big(M^k\big)_{ij} = \text{nombre de chemins de longueur } k \text{ allant de } i \text{ vers } j.$$
**Démonstration.** On procède par récurrence sur $k$. Pour $k = 0$, $M^0 = I_r$, dont le coefficient $(i\,;\,j)$ vaut $1$ si $i = j$ et $0$ sinon : c'est bien le nombre de chemins vides. Pour $k = 1$, $M^1 = M$ et $m_{ij}$ est le nombre d'arcs de $i$ vers $j$, c'est-à-dire de chemins de longueur $1$.

Soit $k \in \mathbb{N}^*$. Supposons le résultat vrai au rang $k$ et montrons-le au rang $k+1$. Un chemin de longueur $k+1$ de $i$ vers $j$ se décompose de manière unique en un chemin de longueur $k$ de $i$ vers un sommet intermédiaire $\ell$, suivi d'un arc de $\ell$ vers $j$. Pour un $\ell$ fixé, il y a $(M^k)_{i\ell}$ choix pour la première partie (hypothèse de récurrence) et $m_{\ell j}$ choix pour l'arc final, donc $(M^k)_{i\ell}\, m_{\ell j}$ chemins dont l'avant-dernier sommet est $\ell$. En sommant sur tous les $\ell$ :
$$\big(M^{k+1}\big)_{ij} = \big(M^k M\big)_{ij} = \sum_{\ell=1}^{r} \big(M^k\big)_{i\ell}\, m_{\ell j},$$
ce qui est exactement le nombre total de chemins de longueur $k+1$ de $i$ vers $j$. La propriété est donc vraie pour tout $k \in \mathbb{N}$. $\square$

**Exemple résolu (suite du graphe précédent).** Reprenons $M = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$. On calcule :
$$M^2 = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \qquad M^3 = M^2 M = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}.$$
*Vérification de $M^2$.* $(M^2)_{11} = 0 \times 0 + 1 \times 1 + 0 \times 1 = 1$ : un chemin de longueur $2$ de $1$ vers $1$, à savoir $1 \to 2 \to 1$. $(M^2)_{13} = 0 \times 0 + 1 \times 1 + 0 \times 0 = 1$ : le chemin $1 \to 2 \to 3$. $(M^2)_{22} = 1 \times 1 + 0 \times 0 + 1 \times 0 = 1$ : le chemin $2 \to 1 \to 2$. $(M^2)_{23} = 1 \times 0 + 0 \times 1 + 1 \times 0 = 0$ : aucun chemin de longueur $2$ de $2$ vers $3$.

*Interprétation de $M^3$.* Le coefficient $(M^3)_{11} = 1$ : un seul chemin de longueur $3$ de $1$ vers $1$, le chemin $1 \to 2 \to 3 \to 1$. Le coefficient $(M^3)_{23} = 1$ : le chemin $2 \to 1 \to 2 \to 3$. Le coefficient $(M^3)_{13} = 0$ : aucun chemin de longueur $3$ de $1$ vers $3$. La somme de la première ligne de $M^3$ vaut $1 + 1 + 0 = 2$ : il y a $2$ chemins de longueur $3$ partant du sommet $1$ ($1 \to 2 \to 1 \to 2$ et $1 \to 2 \to 3 \to 1$). La somme de tous les coefficients de $M^3$ vaut $7$ : c'est le nombre total de chemins de longueur $3$ dans le graphe.

**Graphes non orientés.** Un graphe non orienté se décrit par une matrice d'adjacence **symétrique** ($m_{ij} = m_{ji}$) et à diagonale nulle pour un graphe simple sans boucle. Le degré d'un sommet $i$ est alors la somme de la ligne $i$ (et de la colonne $i$). Le théorème reste vrai : $(M^k)_{ij}$ compte les chaînes de longueur $k$ entre $i$ et $j$. Pour le graphe complet à trois sommets (triangle), $M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$ et
$$M^2 = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}, \qquad M^3 = \begin{pmatrix} 2 & 3 & 3 \\ 3 & 2 & 3 \\ 3 & 3 & 2 \end{pmatrix}.$$
Par exemple $(M^3)_{11} = 2$ : les deux tours $1 \to 2 \to 3 \to 1$ et $1 \to 3 \to 2 \to 1$.

**Convention et piège.** La matrice $M$ décrite ici est celle des arcs $i \to j$ : le chemin se lit de la ligne vers la colonne, et $(M^k)_{ij}$ va de $i$ vers $j$. Si l'on choisissait de numéroter les colonnes comme sommets de départ, on obtiendrait la transposée et il faudrait lire $(M^k)_{ji}$. Dans un exercice, préciser la convention et vérifier sur $k = 1$ que la matrice est bien cohérente avec les arcs.`,
      },
      {
        title: "8. Application : résolution matricielle des systèmes linéaires",
        kind: "cours",
        body: r`**Écriture matricielle d'un système.** Le système de deux équations linéaires à deux inconnues
$$\begin{cases} ax + by = e \\ cx + dy = f \end{cases}$$
s'écrit sous la forme $A X = B$, avec
$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}, \qquad X = \begin{pmatrix} x \\ y \end{pmatrix}, \qquad B = \begin{pmatrix} e \\ f \end{pmatrix}.$$
Le produit $AX$ redonne bien les deux membres de gauche, ligne par ligne. Résoudre le système revient donc à déterminer toutes les matrices colonnes $X$ telles que $AX = B$.

**Théorème.** Si $A$ est inversible, le système $AX = B$ admet une **unique** solution :
$$X = A^{-1}B.$$
**Démonstration.** Posons $X_0 = A^{-1}B$. Alors $A X_0 = A(A^{-1}B) = (AA^{-1})B = I_2 B = B$ : $X_0$ est solution. Si $X$ est une autre solution, alors $AX = B$, donc en multipliant à gauche par $A^{-1}$ : $X = A^{-1}AX = A^{-1}B = X_0$. L'unicité est démontrée. $\square$

**Exemple résolu.** Résolvons
$$\begin{cases} 2x + y = 7 \\ 5x + 3y = 18 \end{cases}$$
La matrice $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ a pour déterminant $1$ et pour inverse $A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$. Donc
$$X = A^{-1}B = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 7 \\ 18 \end{pmatrix} = \begin{pmatrix} 21 - 18 \\ -35 + 36 \end{pmatrix} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}.$$
La solution est $x = 3$, $y = 1$. Vérification : $2 \times 3 + 1 = 7$ et $5 \times 3 + 3 \times 1 = 18$.

**Exemple résolu.** Résolvons
$$\begin{cases} 3x + 2y = 4 \\ x + 2y = 0 \end{cases}$$
Ici $A = \begin{pmatrix} 3 & 2 \\ 1 & 2 \end{pmatrix}$ et $\det A = 6 - 2 = 4 \ne 0$, donc
$$A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -2 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 1/2 & -1/2 \\ -1/4 & 3/4 \end{pmatrix}.$$
Alors
$$X = A^{-1}B = \begin{pmatrix} 1/2 & -1/2 \\ -1/4 & 3/4 \end{pmatrix}\begin{pmatrix} 4 \\ 0 \end{pmatrix} = \begin{pmatrix} 2 \\ -1 \end{pmatrix},$$
soit $x = 2$, $y = -1$. Vérification : $3 \times 2 + 2 \times (-1) = 4$ et $2 + 2 \times (-1) = 0$.

**Quand $A$ n'est pas inversible.** Si $\det A = 0$, le système $AX = B$ n'a pas de solution unique : il admet soit **aucune** solution, soit une **infinité** de solutions. Illustrons les deux cas avec $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, de déterminant $0$.
- Avec $B = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$ : le système est $\begin{cases} x + 2y = 3 \\ 2x + 4y = 6 \end{cases}$. La seconde équation est le double de la première ; l'ensemble des solutions est $\{(3 - 2t\,;\,t) \mid t \in \mathbb{R}\}$, une droite de solutions.
- Avec $B = \begin{pmatrix} 3 \\ 5 \end{pmatrix}$ : le système est $\begin{cases} x + 2y = 3 \\ 2x + 4y = 5 \end{cases}$. En multipliant la première par $2$, on obtient $2x + 4y = 6$, ce qui contredit la seconde. Aucune solution.

**Remarque sur les systèmes à paramètre.** Pour $A = \begin{pmatrix} t & 1 \\ 1 & t \end{pmatrix}$, $\det A = t^2 - 1 = (t-1)(t+1)$. La matrice est inversible si et seulement si $t \notin \{-1\,;\,1\}$. Pour $t = 1$, les deux équations deviennent $x + y = e$ et $x + y = f$ : infinité de solutions si $e = f$, aucune sinon. Pour $t = -1$, $A = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$ : les deux équations sont équivalentes à $-x + y = e$, d'où soit une infinité de solutions, soit aucune. On ne peut jamais se contenter d'écrire $X = A^{-1}B$ sans avoir vérifié que $\det A \ne 0$.

> **Bilan du chapitre.** Une même relation $U_{n+1} = A U_n$ gouverne les suites vectorielles, les systèmes et les graphes : le produit matriciel est l'outil universel de composition des transformations linéaires. Les chapitres suivants de probabilités en sont une application directe, avec des matrices dont les lignes sont des probabilités.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Multiplier deux matrices de travers.** Le coefficient $(AB)_{ij}$ est la ligne $i$ de $A$ contre la colonne $j$ de $B$. Écrire « colonne de $A$ contre ligne de $B$ » ou multiplier terme à terme (produit de Hadamard) donne un résultat faux : par exemple $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ vaut la matrice elle-même, et non $\begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$.
- **Oublier la condition de dimensions.** $AB$ n'existe que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$ ; $AB$ et $BA$ n'existent simultanément que pour des matrices carrées de même taille.
- **Croire que le produit est commutatif.** $AB \ne BA$ en général ; on ne peut écrire $AB = BA$ que si on l'a démontré ou si les matrices sont des puissances d'une même matrice, ou l'une est $I$ ou $0$.
- **Développer $(A+B)^2$ comme au collège.** $(A+B)^2 = A^2 + AB + BA + B^2$, et non $A^2 + 2AB + B^2$, sauf si $AB = BA$.
- **Confondre $(AB)^n$ et $A^n B^n$.** Si $A$ et $B$ ne commutent pas, $(AB)^2 = ABAB \ne A^2 B^2 = AABB$.
- **Simplifier par une matrice non inversible.** De $AB = AC$ on ne peut tirer $B = C$ que si $A$ est inversible. Rappeler que $AB = 0$ n'entraîne pas $A = 0$ ni $B = 0$.
- **Inverser terme à terme.** L'inverse de $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ n'est pas $\begin{pmatrix} 1/a & 1/b \\ 1/c & 1/d \end{pmatrix}$. La formule est $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
- **Se tromper de signe dans l'inverse $2 \times 2$.** On échange $a$ et $d$, on change les signes de $b$ et $c$, et on divise par $ad - bc$. Ne jamais oublier le facteur $\frac{1}{ad-bc}$.
- **Oublier que $\det A = 0$ interdit l'inverse.** Avant d'écrire $A^{-1}$, calculer le déterminant ; s'il est nul, conclure « $A$ n'est pas inversible ».
- **Renvoyer l'inverse d'un produit.** $(AB)^{-1} = B^{-1}A^{-1}$ et non $A^{-1}B^{-1}$ : l'ordre est renversé.
- **Se tromper de côté dans $U_n = A^n U_0$.** Pour une suite de matrices colonnes, $U_{n+1} = A U_n$ et $U_n = A^n U_0$. Écrire $U_0 A^n$ n'a pas de sens, et écrire $A^n$ alors que l'on a une matrice ligne $V_n$ demande $V_n = V_0 A^n$.
- **Conjecturer sans démontrer.** Les valeurs de $A^1, A^2, A^3$ suggèrent une formule, mais elle doit être établie par récurrence ; une formule fausse au rang $4$ est un piège classique des DS.
- **Mal lire la matrice d'adjacence.** $(M^k)_{ij}$ compte les chemins de $i$ vers $j$ lorsque $m_{ij}$ est le nombre d'arcs de $i$ vers $j$. Vérifier la convention sur $k = 1$ avant de conclure.
- **Oublier les chemins de longueur $0$.** $(M^0)_{ij} = \delta_{ij}$ : un chemin vide de $i$ vers $i$, aucun de $i$ vers $j$ si $i \ne j$.

> **Réflexe.** Avant de rendre une copie : vérifier les dimensions de chaque produit, recalculer $A A^{-1}$ pour contrôler un inverse, et relire la récurrence (initialisation comprise).`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent parfois le programme strict, mais ils sont classiques aux concours et dans les DS des grands lycées. Chaque résultat non admis est démontré.

**A. Transposée et propriétés fines du produit.** Pour $A = (a_{ij}) \in \mathcal{M}_{n,p}(\mathbb{R})$, la **transposée** de $A$ est la matrice $A^{\mathsf{T}} \in \mathcal{M}_{p,n}(\mathbb{R})$ définie par $(A^{\mathsf{T}})_{ij} = a_{ji}$ : on échange lignes et colonnes. Propriétés : $(A^{\mathsf{T}})^{\mathsf{T}} = A$, $(A+B)^{\mathsf{T}} = A^{\mathsf{T}} + B^{\mathsf{T}}$ (même taille), $(\lambda A)^{\mathsf{T}} = \lambda A^{\mathsf{T}}$, et surtout
$$(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}$$
lorsque le produit $AB$ existe. *Démonstration par les coefficients :* pour tous indices $i, j$,
$$\big((AB)^{\mathsf{T}}\big)_{ij} = (AB)_{ji} = \sum_{k} a_{jk} b_{ki} = \sum_{k} (B^{\mathsf{T}})_{ik} (A^{\mathsf{T}})_{kj} = \big(B^{\mathsf{T}} A^{\mathsf{T}}\big)_{ij}.$$
L'ordre des facteurs est encore renversé. Vérification avec $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ : $AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$, $(AB)^{\mathsf{T}} = \begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$, et $B^{\mathsf{T}} A^{\mathsf{T}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$. Une matrice carrée est **symétrique** si $A^{\mathsf{T}} = A$. La matrice d'adjacence d'un graphe non orienté est symétrique.

*Associativité du produit.* Soit $A \in \mathcal{M}_{n,p}$, $B \in \mathcal{M}_{p,q}$, $C \in \mathcal{M}_{q,m}$. Pour tous $i, j$ :
$$\big((AB)C\big)_{ij} = \sum_{\ell=1}^{q} (AB)_{i\ell} c_{\ell j} = \sum_{\ell=1}^{q}\left(\sum_{k=1}^{p} a_{ik} b_{k\ell}\right) c_{\ell j} = \sum_{k=1}^{p} a_{ik}\left(\sum_{\ell=1}^{q} b_{k\ell} c_{\ell j}\right) = \big(A(BC)\big)_{ij},$$
en intervertissant l'ordre des sommes finies (elles regroupent les mêmes produits $a_{ik} b_{k\ell} c_{\ell j}$). Donc $(AB)C = A(BC)$.

**B. Déterminant et inverse d'une matrice $3 \times 3$.** Pour $A = \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix}$, on définit
$$\det A = a(ei - fh) - b(di - fg) + c(dh - eg).$$
C'est le développement suivant la première ligne : chaque terme est un coefficient signé multiplié par le déterminant $2 \times 2$ obtenu en supprimant sa ligne et sa colonne. *Exemple :* pour $B = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$,
$$\det B = 1 \times (1 \times 1 - 1 \times 0) - 2 \times (0 \times 1 - 1 \times 1) + 0 = 1 + 2 = 3.$$
On admet (et on retrouve par le même développement) que $\det(AB) = \det A \cdot \det B$, d'où $A$ inversible $\implies \det(A^{-1}) = 1/\det A$.

**Théorème (inverse par la comatrice).** Pour $A \in \mathcal{M}_3(\mathbb{R})$ de déterminant non nul, on note $\Delta_{ij}$ le déterminant $2 \times 2$ obtenu en supprimant la ligne $i$ et la colonne $j$ de $A$, et $c_{ij} = (-1)^{i+j}\Delta_{ij}$ le **cofacteur**. Alors
$$A^{-1} = \frac{1}{\det A}\, C^{\mathsf{T}}, \qquad \text{où } C = (c_{ij}) \text{ est la comatrice de } A.$$
*Vérification sur l'exemple.* Les neuf cofacteurs de $B$ sont
$$C = \begin{pmatrix} 1 & 1 & -1 \\ -2 & 1 & 2 \\ 2 & -1 & 1 \end{pmatrix}, \qquad \text{par exemple } c_{12} = -\begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} = -(-1) = 1.$$
Donc
$$B^{-1} = \frac{1}{3}\begin{pmatrix} 1 & -2 & 2 \\ 1 & 1 & -1 \\ -1 & 2 & 1 \end{pmatrix}.$$
On vérifie $B \cdot (3B^{-1}) = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{pmatrix} = 3I_3$ : ligne 1 de $B$ fois colonne 1 : $1 \times 1 + 2 \times 1 + 0 \times (-1) = 3$ ; ligne 1 fois colonne 2 : $1 \times (-2) + 2 \times 1 + 0 \times 2 = 0$ ; ligne 2 fois colonne 3 : $0 \times 2 + 1 \times (-1) + 1 \times 1 = 0$. D'où $B^{-1}$ est bien l'inverse. Cette formule n'est pas exigible au programme strict mais permet d'inverser toute matrice $3 \times 3$ inversible, et se généralise en toute dimension.

**C. Diagonalisation : une ouverture.** Une matrice $A \in \mathcal{M}_n(\mathbb{R})$ est dite **diagonalisable** s'il existe une matrice inversible $P$ et une matrice diagonale $D$ telles que
$$A = P D P^{-1}.$$
Alors, pour tout $n \in \mathbb{N}$ :
$$A^n = P D^n P^{-1}.$$
*Démonstration.* Pour $n = 0$ : $P D^0 P^{-1} = P I P^{-1} = I = A^0$. Si $A^n = P D^n P^{-1}$, alors $A^{n+1} = A^n A = P D^n P^{-1} P D P^{-1} = P D^{n+1} P^{-1}$ car $P^{-1}P = I$. $\square$

*Lecture par les colonnes.* L'égalité $A P = P D$ signifie que la $k$-ème colonne $v_k$ de $P$ vérifie $A v_k = d_k v_k$ : on dit que $v_k$ est un **vecteur propre** de $A$ associé à la **valeur propre** $d_k$. Les colonnes de $P$ forment donc une base de vecteurs propres. Pour savoir si $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ est diagonalisable et trouver $D$, on cherche les scalaires $\lambda$ tels que le système $A v = \lambda v$ ait une solution non nulle : le déterminant de $A - \lambda I$ doit être nul, soit $\lambda^2 - (a+d)\lambda + (ad - bc) = 0$.

*Exemple.* Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. Le polynôme $\lambda^2 - 4\lambda + 3 = (\lambda - 3)(\lambda - 1)$ s'annule pour $\lambda = 3$ et $\lambda = 1$. Pour $\lambda = 3$, $A - 3I = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}$ et $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ convient. Pour $\lambda = 1$, $A - I = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ et $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ convient. On pose
$$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad D = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}.$$
Alors $P^2 = 2I_2$, donc $P^{-1} = \frac{1}{2}P$, et pour tout $n \in \mathbb{N}$ :
$$A^n = P D^n P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3^n & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^n + 1 & 3^n - 1 \\ 3^n - 1 & 3^n + 1 \end{pmatrix}.$$
Pour $n = 2$, on retrouve $\frac{1}{2}\begin{pmatrix} 10 & 8 \\ 8 & 10 \end{pmatrix} = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix} = A^2$. Cette méthode, qui fera l'objet d'un chapitre entier dans l'enseignement supérieur, explique à elle seule la plupart des formules de puissances du lycée.

*Toutes les matrices ne sont pas diagonalisables.* La matrice $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ l'est-elle ? Si $N = P D P^{-1}$ avec $D = \operatorname{diag}(d_1, d_2)$, alors $0 = N^2 = P D^2 P^{-1}$, donc $D^2 = 0$, d'où $d_1^2 = d_2^2 = 0$ et $D = 0$, puis $N = P 0 P^{-1} = 0$ : contradiction. C'est pour cela que l'on utilise souvent la décomposition $A = I + N$ avec $N$ nilpotente plutôt qu'une diagonalisation.

*Application : formule de Binet pour la suite de Fibonacci.* Reprenons $u_0 = 0$, $u_1 = 1$, $u_{n+2} = u_{n+1} + u_n$, et $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$. Les valeurs propres sont les racines de $\lambda^2 - \lambda - 1 = 0$ :
$$\varphi = \frac{1 + \sqrt5}{2}, \qquad \psi = \frac{1 - \sqrt5}{2}, \qquad \varphi + \psi = 1, \qquad \varphi\psi = -1.$$
On vérifie que $A P = P D$ avec $P = \begin{pmatrix} 1 & 1 \\ \varphi & \psi \end{pmatrix}$ et $D = \operatorname{diag}(\varphi, \psi)$, d'où $A^n = P D^n P^{-1}$ et, comme $U_n = A^n U_0$ avec $U_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, le nombre $u_n$ est le coefficient $(1\,;\,2)$ de $A^n$. Un calcul de produit $P D^n P^{-1}$ donne
$$u_n = \frac{\varphi^n - \psi^n}{\varphi - \psi} = \frac{\varphi^n - \psi^n}{\sqrt5}.$$
Vérification : $u_0 = 0$, $u_1 = \frac{\varphi - \psi}{\sqrt5} = 1$, $u_2 = \frac{(\varphi-\psi)(\varphi+\psi)}{\sqrt5} = 1$, $u_3 = 2$. On obtient ainsi un nombre entier comme différence de deux irrationnels : un petit miracle d'algèbre linéaire.

**D. Matrices de transition et état stable.** Une matrice $A = (a_{ij}) \in \mathcal{M}_r(\mathbb{R})$ est **stochastique** (on dit aussi matrice de transition) si
$$a_{ij} \ge 0 \quad \text{pour tous } i,j, \qquad \sum_{j=1}^{r} a_{ij} = 1 \quad \text{pour tout } i.$$
Chaque ligne est une distribution de probabilité. Soit $P = (p_1\ \cdots\ p_r)$ une matrice ligne de somme $1$. Alors $P A$ a encore une somme de coefficients égale à $1$ :
$$\sum_{j=1}^{r}(PA)_j = \sum_{j=1}^{r}\sum_{i=1}^{r} p_i a_{ij} = \sum_{i=1}^{r} p_i \left(\sum_{j=1}^{r} a_{ij}\right) = \sum_{i=1}^{r} p_i = 1,$$
et tous ses coefficients sont positifs ou nuls. La multiplication à droite par $A$ transforme donc une distribution en une distribution. Un **état stable** est une distribution $P$ telle que
$$P A = P.$$
C'est un vecteur propre **à gauche** de $A$ pour la valeur propre $1$.

*Exemple.* Soit $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}$. Cherchons $P = (p\ \ 1-p)$ stable :
$$(p\ \ 1-p)A = \left(\frac{p}{2} + \frac{1-p}{4}\ ;\ \frac{p}{2} + \frac{3(1-p)}{4}\right) = \left(\frac{p}{4} + \frac14\ ;\ -\frac{p}{4} + \frac34\right).$$
La condition $PA = P$ donne $\frac{p}{4} + \frac14 = p$, soit $\frac{3p}{4} = \frac14$ et $p = \frac13$. L'état stable est $P = \left(\frac13\ \ \frac23\right)$. On vérifie : $\left(\frac13\ \ \frac23\right)A = \left(\frac16 + \frac16\ ;\ \frac16 + \frac12\right) = \left(\frac13\ \ \frac23\right)$.

*Convergence (cas à deux états).* Si $P_n = (p_n\ \ 1-p_n)$, alors
$$p_{n+1} = \frac12 p_n + \frac14(1-p_n) = \frac14 p_n + \frac14.$$
En retranchant l'état stable $\frac13$ : $p_{n+1} - \frac13 = \frac14\left(p_n - \frac13\right)$, donc $p_n - \frac13 = \left(\frac14\right)^n\left(p_0 - \frac13\right)$. Comme $0 < \frac14 < 1$, le membre de droite tend vers $0$ quand $n$ tend vers l'infini : la distribution $P_n$ converge vers $\left(\frac13\ \ \frac23\right)$ **quelle que soit la distribution initiale** $P_0$. On remarque que les valeurs propres de $A$ sont $1$ et $\frac14$ : la vitesse de convergence est gouvernée par la valeur propre de module strictement inférieur à $1$. Le chapitre suivant étudie systématiquement ces phénomènes.

*Convention.* Certains ouvrages utilisent la matrice transposée $A^{\mathsf{T}}$ (de colonnes de somme $1$) et des vecteurs colonnes : la relation d'évolution s'écrit alors $P_{n+1} = A^{\mathsf{T}} P_n$ et l'état stable vérifie $A^{\mathsf{T}} P = P$. Les deux points de vue sont équivalents par transposition, mais il ne faut jamais mélanger lignes et colonnes dans un même calcul.

> **Conseil de travail niveau LLG.** Savoir refaire sans hésiter : la démonstration de $(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}$, l'inverse d'une matrice $3 \times 3$ par comatrice, la diagonalisation de $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ et le calcul de l'état stable d'une matrice $2 \times 2$. Ce sont des exercices d'oral classiques, courts et très discriminants.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Matrices et opérations.**
- $A = (a_{ij}) \in \mathcal{M}_{n,p}(\mathbb{R})$ : $n$ lignes, $p$ colonnes ; $(A+B)_{ij} = a_{ij} + b_{ij}$ ; $(\lambda A)_{ij} = \lambda a_{ij}$ (même taille).
- $A = B \iff$ même taille et $a_{ij} = b_{ij}$ pour tous $i, j$.
- Produit : $(AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}$ pour $A \in \mathcal{M}_{n,p}$ et $B \in \mathcal{M}_{p,m}$ ; $AB \in \mathcal{M}_{n,m}$.
- $A I_p = A$, $I_n A = A$, $A 0 = 0$, $0 A = 0$.
- $A(B+C) = AB + AC$, $(A+B)C = AC + BC$, $(\lambda A)B = A(\lambda B) = \lambda AB$.
- Associativité : $(AB)C = A(BC)$ ; **non-commutativité** : $AB \ne BA$ en général.
- $(AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}$ ; $(AB)^{-1} = B^{-1}A^{-1}$.

**Puissances.**
- $A^0 = I_n$, $A^{k+1} = A^k A$, $A^{k+\ell} = A^k A^\ell$, $(A^k)^\ell = A^{k\ell}$.
- $D = \operatorname{diag}(d_1,\dots,d_n) \implies D^k = \operatorname{diag}(d_1^k,\dots,d_n^k)$.
- $AB = BA \implies (A+B)^n = \sum_{k=0}^{n}\binom{n}{k} A^k B^{n-k}$.
- $N^2 = 0 \implies (I+N)^n = I + nN$ ; plus généralement $(A+N)^n = A^n + n A^{n-1} N$ si $N^2 = 0$ et $AN = NA$.
- $(AB)^n \ne A^n B^n$ en général ; $(A+B)^2 = A^2 + AB + BA + B^2$.

**Inverse et déterminant $2 \times 2$.**
- $A$ inversible $\iff \exists B,\ AB = BA = I_n$ ; l'inverse est unique.
- $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ : $\det A = ad - bc$ ; $A$ inversible $\iff ad - bc \ne 0$.
- Si $ad - bc \ne 0$ : $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
- $(A^{-1})^{-1} = A$, $(\lambda A)^{-1} = \lambda^{-1} A^{-1}$ ($\lambda \ne 0$), $(AB)^{-1} = B^{-1}A^{-1}$, $(A^n)^{-1} = (A^{-1})^n$.
- $\det(AB) = \det A \det B$, $\det(\lambda A) = \lambda^2 \det A$, $\det(A^{-1}) = 1/\det A$.
- Système $AX = B$ : si $A$ inversible, unique solution $X = A^{-1}B$ ; sinon, aucune ou une infinité de solutions.

**Déterminant et inverse $3 \times 3$ (approfondissement).**
- $\det\begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)$.
- $A^{-1} = \frac{1}{\det A} C^{\mathsf{T}}$ avec $c_{ij} = (-1)^{i+j}\Delta_{ij}$ (comatrice).

**Suites.**
- $U_{n+1} = A U_n \implies U_n = A^n U_0$ (colonnes, multiplication à gauche).
- $V_{n+1} = V_n A \implies V_n = V_0 A^n$ (lignes, multiplication à droite).
- $(I - A)(I + A + \cdots + A^{n-1}) = I - A^n$ ; si $I - A$ inversible : $I + A + \cdots + A^{n-1} = (I - A)^{-1}(I - A^n)$.
- $U_{n+1} = A U_n + B$ et $U_* = (I-A)^{-1}B \implies U_n = U_* + A^n(U_0 - U_*)$.
- $u_{n+2} = a u_{n+1} + b u_n \iff U_{n+1} = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}U_n$ avec $U_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$.
- Si $A = P D P^{-1}$ avec $D$ diagonale : $A^n = P D^n P^{-1}$ ; $AP = PD$ signifie que les colonnes de $P$ sont des vecteurs propres.

**Graphes et chemins.**
- $M = (m_{ij})$ matrice d'adjacence : $m_{ij} =$ nombre d'arcs de $i$ vers $j$.
- $(M^k)_{ij} =$ nombre de chemins de longueur $k$ de $i$ vers $j$ ; $(M^0)_{ij} = 1$ si $i = j$, $0$ sinon.
- Total des chemins de longueur $k$ partant de $i$ : somme de la ligne $i$ de $M^k$.

**Matrices de transition (ouverture).**
- $A = (a_{ij})$ stochastique : $a_{ij} \ge 0$ et $\sum_j a_{ij} = 1$ pour chaque ligne.
- $P_{n+1} = P_n A$, $P_n = P_0 A^n$, état stable : $PA = P$ et $\sum_i p_i = 1$.
- Deux états, $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, $0 < a, b < 1$, $a+b \ne 1$ : $\lambda = 1-a-b$, $\pi = \frac{b}{a+b}$, $p_n = \pi + \lambda^n(p_0 - \pi)$.`,
      },
    ],
    methods: [
      {
        title: "Calculer un produit matriciel",
        body: r`1. Vérifier que le nombre de colonnes de $A$ égale le nombre de lignes de $B$ ; noter la taille du résultat $(n \times p) \times (p \times m) \to (n \times m)$.
2. Pour chaque coefficient $(i\,;\,j)$ du résultat, écrire la ligne $i$ de $A$ et la colonne $j$ de $B$ côte à côte.
3. Multiplier terme à terme et additionner ; recommencer pour tous les coefficients.
4. Contrôler la taille du résultat et, si possible, vérifier un coefficient par un calcul indépendant.

**Exemple.** $A = \begin{pmatrix} 2 & -1 \\ 3 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 4 \\ 2 & 5 \end{pmatrix}$. Les deux matrices sont $2 \times 2$, le produit est $2 \times 2$ :
$$AB = \begin{pmatrix} 2 \times 1 + (-1) \times 2 & 2 \times 4 + (-1) \times 5 \\ 3 \times 1 + 0 \times 2 & 3 \times 4 + 0 \times 5 \end{pmatrix} = \begin{pmatrix} 0 & 3 \\ 3 & 12 \end{pmatrix}.$$
Pour contrôle, $BA = \begin{pmatrix} 1 \times 2 + 4 \times 3 & 1 \times (-1) + 4 \times 0 \\ 2 \times 2 + 5 \times 3 & 2 \times (-1) + 5 \times 0 \end{pmatrix} = \begin{pmatrix} 14 & -1 \\ 19 & -2 \end{pmatrix} \ne AB$ : le produit n'est pas commutatif.`,
      },
      {
        title: "Calculer A^n en décomposant A = I + N ou A = aI + N",
        body: r`1. Calculer $N = A - I$ (ou $N = A - aI$ lorsque les coefficients diagonaux de $A$ valent tous $a$). Si $A = aI + N$, alors $A^n = a^n I + n a^{n-1} N$ lorsque $N^2 = 0$.
2. Vérifier que $N^2 = 0$ (ou calculer $N^3$, etc.) : c'est l'hypothèse qui arrête la somme du binôme.
3. Écrire la formule fermée $A^n = I + nN$ (ou $a^n I + n a^{n-1} N$), car $I$ et $N$ commutent.
4. Contrôler la formule pour $n = 1$ et $n = 2$ avant de l'utiliser.

**Exemple.** $A = \begin{pmatrix} 3 & 2 \\ 0 & 3 \end{pmatrix} = 3I_2 + N$ avec $N = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$. On a $N^2 = 0$, donc pour tout $n \in \mathbb{N}$ :
$$A^n = (3I_2)^n + n(3I_2)^{n-1}N = 3^n I_2 + n\,3^{n-1}\begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 3^n & 2n\,3^{n-1} \\ 0 & 3^n \end{pmatrix}.$$
Pour $n = 4$ : $A^4 = \begin{pmatrix} 81 & 216 \\ 0 & 81 \end{pmatrix}$, car $2 \times 4 \times 3^3 = 8 \times 27 = 216$.`,
      },
      {
        title: "Démontrer une formule pour A^n par récurrence",
        body: r`1. Calculer $A^1, A^2, A^3$ et repérer la loi : puissances d'un nombre, coefficient linéaire $n$, etc.
2. Écrire la conjecture : « pour tout $n \ge 1$, $A^n = \cdots$ ».
3. **Initialisation** : vérifier la formule pour $n = 1$. **Hérédité** : supposer la formule vraie au rang $n$ et calculer $A^{n+1} = A \cdot A^n$ (ou $A^n \cdot A$), puis simplifier pour retrouver la formule au rang $n+1$.
4. Conclure par le principe de récurrence, sans oublier de mentionner l'initialisation.

**Exemple.** Soit $A = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$. On calcule $A^2 = \begin{pmatrix} 4 & 3 \\ 0 & 1 \end{pmatrix}$, $A^3 = \begin{pmatrix} 8 & 7 \\ 0 & 1 \end{pmatrix}$ et l'on conjecture $A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$ pour tout $n \ge 1$. Initialisation : pour $n = 1$, $\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = A$. Hérédité : si $A^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$, alors
$$A^{n+1} = A A^n = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 2(2^n - 1) + 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{n+1} & 2^{n+1} - 1 \\ 0 & 1 \end{pmatrix}.$$
La propriété est donc vraie pour tout $n \ge 1$.`,
      },
      {
        title: "Inverser une matrice 2 × 2 (ou montrer qu'elle ne l'est pas)",
        body: r`1. Calculer $\det A = ad - bc$.
2. Si $\det A = 0$, conclure : $A$ n'est pas inversible. (On peut exhiber un vecteur non nul $V$ tel que $AV = 0$.)
3. Si $\det A \ne 0$, écrire $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ : échanger $a$ et $d$, changer les signes de $b$ et $c$, diviser par le déterminant.
4. Vérifier au moins une fois $A A^{-1} = I_2$ pour éliminer une erreur de signe.

**Exemple.** $A = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$. $\det A = 3 \times 2 - 4 \times 1 = 2 \ne 0$, donc
$$A^{-1} = \frac{1}{2}\begin{pmatrix} 2 & -4 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 1 & -2 \\ -1/2 & 3/2 \end{pmatrix}.$$
Vérification : $A A^{-1} = \begin{pmatrix} 3 \times 1 + 4 \times (-1/2) & 3 \times (-2) + 4 \times (3/2) \\ 1 \times 1 + 2 \times (-1/2) & 1 \times (-2) + 2 \times (3/2) \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.`,
      },
      {
        title: "Étudier une suite définie par U_{n+1} = A U_n",
        body: r`1. Écrire le système sous forme matricielle : $U_n = \begin{pmatrix} u_n \\ v_n \end{pmatrix}$ et $U_{n+1} = A U_n$.
2. Calculer $A^n$ (décomposition $A = I + N$, récurrence, ou formule donnée) et vérifier la formule pour $n = 0$ et $n = 1$.
3. Multiplier **à gauche** par $U_0$ : $U_n = A^n U_0$.
4. Lire les deux lignes : elles donnent $u_n$ et $v_n$ en fonction de $n$ ; contrôler avec $n = 0$ et $n = 1$ sur le système initial.

**Exemple.** $u_0 = 2$, $v_0 = 1$, $u_{n+1} = u_n + 3v_n$, $v_{n+1} = v_n$. Alors $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix} = I_2 + N$ avec $N = \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$ et $N^2 = 0$, d'où $A^n = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}$. Ainsi
$$U_n = A^n U_0 = \begin{pmatrix} 1 & 3n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 + 3n \\ 1 \end{pmatrix}.$$
Donc $u_n = 3n + 2$ et $v_n = 1$. Contrôle pour $n = 1$ : le système donne $u_1 = 2 + 3 \times 1 = 5$, $v_1 = 1$, et la formule aussi.`,
      },
      {
        title: "Calculer un nombre de chemins avec la matrice d'adjacence",
        body: r`1. Numéroter les sommets et écrire la matrice d'adjacence $M$ : $m_{ij}$ est le nombre d'arcs de $i$ vers $j$.
2. Vérifier sur $M$ que la ligne $i$ correspond bien aux départs du sommet $i$.
3. Calculer $M^2, M^3, \dots, M^k$ par produits successifs (ou par récurrence si un motif apparaît).
4. Lire $(M^k)_{ij}$ : c'est le nombre de chemins de longueur $k$ de $i$ vers $j$. Pour un total, sommer la ligne ou tous les coefficients.

**Exemple.** Graphe à trois sommets d'arcs $1 \to 2$, $1 \to 3$, $2 \to 1$, $3 \to 1$. Alors
$$M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}, \qquad M^2 = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}, \qquad M^3 = \begin{pmatrix} 0 & 2 & 2 \\ 2 & 0 & 0 \\ 2 & 0 & 0 \end{pmatrix}.$$
Le coefficient $(M^3)_{12} = 2$ : il y a deux chemins de longueur $3$ de $1$ vers $2$, à savoir $1 \to 2 \to 1 \to 2$ et $1 \to 3 \to 1 \to 2$. Le coefficient $(M^3)_{21} = 2$ compte $2 \to 1 \to 2 \to 1$ et $2 \to 1 \to 3 \to 1$. Le nombre total de chemins de longueur $3$ partant de $1$ est la somme de la première ligne de $M^3$, soit $0 + 2 + 2 = 4$.`,
      },
      {
        title: "Résoudre un système linéaire par la matrice inverse",
        body: r`1. Écrire le système sous la forme $AX = B$ où $X$ est la colonne des inconnues.
2. Calculer $\det A$. S'il est nul, conclure : aucune solution ou une infinité (discuter) ; ne pas « diviser » par $A$.
3. Si $\det A \ne 0$, calculer $A^{-1}$ par la formule $2 \times 2$.
4. Calculer $X = A^{-1}B$ (multiplication d'une matrice par une colonne) et vérifier le couple trouvé dans les deux équations initiales.

**Exemple.** $\begin{cases} 4x + 3y = 5 \\ 2x + 5y = 7 \end{cases}$. Ici $A = \begin{pmatrix} 4 & 3 \\ 2 & 5 \end{pmatrix}$, $\det A = 20 - 6 = 14 \ne 0$, donc
$$A^{-1} = \frac{1}{14}\begin{pmatrix} 5 & -3 \\ -2 & 4 \end{pmatrix}, \qquad X = A^{-1}\begin{pmatrix} 5 \\ 7 \end{pmatrix} = \frac{1}{14}\begin{pmatrix} 25 - 21 \\ -10 + 28 \end{pmatrix} = \frac{1}{14}\begin{pmatrix} 4 \\ 18 \end{pmatrix} = \begin{pmatrix} 2/7 \\ 9/7 \end{pmatrix}.$$
Vérification : $4 \times \frac{2}{7} + 3 \times \frac{9}{7} = \frac{8 + 27}{7} = 5$ et $2 \times \frac{2}{7} + 5 \times \frac{9}{7} = \frac{4 + 45}{7} = 7$.`,
      },
    ],
  },
  "exp-graphes-markov": {
    objectives: [
      "Décrire un graphe non orienté ou orienté : sommets, arêtes, arcs, degré, chaîne, chemin, longueur, connexité",
      "Calculer le nombre d'arêtes d'un graphe à partir des degrés et utiliser la somme des degrés",
      "Associer une matrice d'adjacence à un graphe orienté et dénombrer les chemins de longueur $k$ par les puissances $M^k$",
      "Reconnaître un graphe probabiliste et écrire sa matrice de transition, en vérifiant que chaque ligne est de somme $1$",
      "Calculer l'état probabiliste $P_n$ après $n$ étapes par récurrence ou par la formule $P_n = P_0 A^n$",
      "Modéliser une marche aléatoire par une chaîne de Markov et calculer des probabilités d'états",
      "Déterminer l'état stable d'une chaîne de Markov en résolvant $PA = P$ avec la condition de somme $1$",
      "Justifier la convergence de $P_n$ vers l'état stable dans le cas à deux états et interpréter le rôle de la seconde valeur propre",
    ],
    sections: [
      {
        title: "Introduction : des graphes aux chaînes de Markov",
        body: r`Un graphe est un objet simple — des points reliés par des traits — mais d'une portée considérable : il modélise un réseau social, un plan de ville, un site web, un jeu de société, un processus en plusieurs états. Lorsque l'on attache à chaque trait une **probabilité**, le graphe devient un outil de calcul du hasard : c'est le **graphe probabiliste**, et lorsque l'étape suivante ne dépend que de l'état présent, on parle de **chaîne de Markov**.

Ce chapitre articule deux idées. D'abord une idée combinatoire : la **matrice d'adjacence** $M$ d'un graphe, dont les puissances comptent les chemins, $(M^k)_{ij} =$ nombre de chemins de longueur $k$ de $i$ vers $j$. Ensuite une idée probabiliste : une **matrice de transition** $A$, dont les lignes sont des distributions, multipliée à droite par la distribution $P_n$ donne la distribution $P_{n+1}$. Les deux idées se rejoignent : dans un graphe probabiliste, le coefficient $(A^n)_{ij}$ est la probabilité d'être en $j$ après $n$ étapes en partant de $i$.

**Prérequis de Première et de Terminale** : probabilités conditionnelles et formules de probabilités totales, arbres pondérés, suites géométriques et limites (pour la convergence), calcul matriciel du chapitre précédent (produit, puissances, inverse $2 \times 2$).

**Attentes des grands lycées** : savoir démontrer le théorème du nombre de chemins par récurrence, justifier $P_{n+1} = P_n A$ par la formule des probabilités totales, résoudre un état stable sans oublier la condition de somme $1$, et vérifier ses calculs en contrôlant que chaque ligne de la matrice de transition somme à $1$ et que chaque distribution reste de somme $1$.

**Objectif de fin de chapitre** : lire, construire et exploiter à la fois la matrice d'adjacence d'un graphe et la matrice de transition d'une marche aléatoire, calculer des états après $n$ étapes et déterminer un état stable en justifiant sa convergence.`,
      },
      {
        title: "1. Graphes non orientés : vocabulaire, degrés et connexité",
        kind: "cours",
        body: r`**Définition (graphe non orienté).** Un graphe non orienté est un couple $G = (S, E)$ où $S$ est un ensemble fini d'éléments appelés **sommets** et $E$ est un ensemble de paires non ordonnées de sommets distincts, appelées **arêtes**. Une arête $\{u, v\}$ relie les sommets $u$ et $v$ ; on la note simplement $uv$. Le nombre de sommets est l'**ordre** du graphe ; le nombre d'arêtes en est la **taille**. Un graphe est dit **simple** s'il n'a ni boucle (arête reliant un sommet à lui-même) ni arête multiple (plusieurs arêtes entre les mêmes deux sommets). Sauf mention contraire, tous les graphes étudiés sont simples.

**Exemples fondamentaux.**
- Le **graphe complet** $K_n$ : $n$ sommets, une arête entre chaque paire de sommets distincts. Il a $\binom{n}{2} = \frac{n(n-1)}{2}$ arêtes et chaque sommet est de degré $n-1$. Pour $n = 3$, c'est le triangle.
- Le **cycle** $C_n$ ($n \ge 3$) : $n$ sommets disposés en cercle, chaque sommet relié au précédent et au suivant par $n$ arêtes ; chaque sommet est de degré $2$.
- Le **chemin** $P_n$ : $n$ sommets alignés reliés par $n-1$ arêtes ; les deux extrémités sont de degré $1$, les autres de degré $2$.
- L'**étoile** $K_{1,n}$ : un sommet central relié à $n$ sommets feuilles ; le centre est de degré $n$, les feuilles de degré $1$.

**Définition (degré).** Le **degré** d'un sommet $v$, noté $\deg(v)$, est le nombre d'arêtes incidentes à $v$, c'est-à-dire le nombre d'arêtes dont $v$ est une extrémité. Un sommet de degré $0$ est dit **isolé**. Une boucle, si elle existe, compte deux fois dans le degré de son sommet (une fois pour chaque extrémité).

**Théorème (somme des degrés).** Dans tout graphe non orienté $G = (S, E)$ :
$$\sum_{v \in S} \deg(v) = 2\,|E|.$$
**Démonstration (double comptage).** Comptons de deux façons les couples $(v, e)$ où $v$ est un sommet et $e$ une arête incidente à $v$. En fixant $v$, il y a exactement $\deg(v)$ arêtes incidentes à $v$ : le nombre de couples vaut $\sum_{v \in S} \deg(v)$. En fixant l'arête $e = \{u, w\}$, elle possède exactement deux extrémités, $u$ et $w$, donc elle est comptée exactement deux fois : le nombre de couples vaut $2|E|$. Les deux comptages dénombrent le même ensemble de couples, d'où l'égalité. $\square$

**Conséquence (parité).** Le nombre de sommets de degré impair est **pair**. En effet, la somme des degrés est paire. La somme des degrés des sommets de degré pair est paire ; la somme des degrés des sommets de degré impair est donc paire, ce qui impose que le nombre de termes impairs soit pair. C'est le **lemme des poignées de main**, discuté en approfondissement.

**Exemple résolu.** Les degrés des cinq sommets d'un graphe sont $3, 2, 2, 1, 2$. La somme vaut $10$, donc le nombre d'arêtes est $|E| = \frac{10}{2} = 5$. *Question réciproque :* la suite $3, 3, 1, 1$ est-elle la suite des degrés d'un graphe simple à quatre sommets ? Si $a$ et $b$ sont les sommets de degré $3$, chacun est relié aux trois autres. En particulier $a$ est relié à $c$ et à $d$, et $b$ aussi : $c$ et $d$ sont donc chacun reliés à $a$ et à $b$, donc de degré au moins $2$, contrairement à $1$. Cette suite n'est pas réalisable par un graphe simple.

**Définition (chaîne, cycle, distance).** Une **chaîne** de longueur $k$ entre deux sommets $u$ et $v$ est une suite de sommets $v_0, v_1, \dots, v_k$ avec $v_0 = u$, $v_k = v$ et, pour chaque $t \in \{1,\dots,k\}$, les sommets $v_{t-1}$ et $v_t$ sont reliés par une arête. La **longueur** est le nombre d'arêtes, soit $k$. La chaîne est dite **simple** lorsque les sommets $v_0,\dots,v_k$ sont deux à deux distincts. Une chaîne **fermée** ($v_0 = v_k$) simple s'appelle un **cycle**. Si $u$ et $v$ sont reliés par au moins une chaîne, on dit qu'ils sont **connectés**, et la **distance** $d(u,v)$ est la longueur minimale d'une chaîne de $u$ à $v$.

**Définition (graphe connexe).** Un graphe est **connexe** si, pour tous sommets $u$ et $v$, il existe une chaîne allant de $u$ à $v$. Un graphe non connexe se décompose en **composantes connexes** : ce sont les parties maximales de sommets où l'on peut aller de l'un à l'autre par une chaîne.

**Propriété (connexité et puissances de la matrice d'adjacence).** Un graphe non orienté à $n$ sommets est connexe si et seulement si, pour tout couple de sommets $(i, j)$, il existe un entier $k \le n - 1$ tel que $(M^k)_{ij} > 0$, où $M$ est sa matrice d'adjacence. En effet, s'il existe une chaîne de $i$ à $j$, il en existe une de longueur minimale, donc simple, et une chaîne simple possède au plus $n - 1$ arêtes. Réciproquement, un coefficient $(M^k)_{ij} > 0$ signale une chaîne de longueur $k$. On réutilisera ce point de vue matriciel au paragraphe 3.

**Remarque.** La connexité est une propriété globale : ajouter une seule arête peut rendre connexe un graphe qui ne l'était pas, et enlever une seule arête peut le déconnecter. Le nombre d'arêtes d'un graphe connexe à $n$ sommets est au moins $n - 1$ ; ce résultat sera démontré en approfondissement par la notion d'arbre.`,
      },
      {
        title: "2. Graphes orientés, matrice d'adjacence et graphes pondérés",
        kind: "cours",
        body: r`**Définition (graphe orienté).** Un graphe orienté est un couple $G = (S, \mathcal{A})$ où $S$ est un ensemble fini de sommets et $\mathcal{A}$ un ensemble de **couples ordonnés** $(u, v)$ de sommets, appelés **arcs**. L'arc $(u, v)$ se dessine par une flèche de $u$ vers $v$ : $u$ est l'**origine**, $v$ l'**extrémité**. Lorsque $u \ne v$, on dit que l'arc sort de $u$ et entre en $v$. Un graphe orienté est **simple** s'il n'a ni boucle $(u,u)$ ni arcs multiples (plusieurs arcs ayant même origine et même extrémité).

**Degré entrant et sortant.** Pour un sommet $v$ :
- le **degré sortant** $d^+(v)$ est le nombre d'arcs dont $v$ est l'origine ;
- le **degré entrant** $d^-(v)$ est le nombre d'arcs dont $v$ est l'extrémité.

Chaque arc possède une origine et une extrémité, donc
$$\sum_{v \in S} d^+(v) = \sum_{v \in S} d^-(v) = |\mathcal{A}|.$$

**Chemin et circuit.** Un **chemin** de longueur $k$ de $u$ à $v$ est une suite d'arcs $v_0 \to v_1 \to \cdots \to v_k$ avec $v_0 = u$ et $v_k = v$ ; les sommets et les arcs peuvent se répéter. Un chemin fermé ($v_0 = v_k$) est un **circuit** (ou chemin fermé). Un graphe orienté est **fortement connexe** si, pour tous sommets $u$ et $v$, il existe un chemin de $u$ à $v$. Il est **faiblement connexe** si le graphe non orienté obtenu en oubliant l'orientation des arcs est connexe.

**Définition (matrice d'adjacence).** Soit $G$ un graphe orienté à $r$ sommets, numérotés $1, 2, \dots, r$. Sa **matrice d'adjacence** est la matrice $M = (m_{ij}) \in \mathcal{M}_r(\mathbb{R})$ définie par :
$$m_{ij} = \text{nombre d'arcs allant du sommet } i \text{ vers le sommet } j.$$
Pour un graphe orienté simple, $m_{ij} = 1$ s'il existe un arc $i \to j$, et $m_{ij} = 0$ sinon ; en particulier $m_{ii} = 0$ (pas de boucle). Pour un graphe non orienté simple, la matrice d'adjacence est symétrique, à diagonale nulle, et $m_{ij} = 1$ si $\{i, j\}$ est une arête.

**Lecture des lignes et des colonnes.**
- Pour un graphe orienté : $d^+(i) = \sum_{j=1}^{r} m_{ij}$ (somme de la ligne $i$) et $d^-(j) = \sum_{i=1}^{r} m_{ij}$ (somme de la colonne $j$).
- Pour un graphe non orienté : $\deg(i) = \sum_{j=1}^{r} m_{ij}$ (chaque arête incidente à $i$ donne un $1$ dans la ligne $i$).
- La matrice d'adjacence du graphe obtenu en **renversant tous les arcs** est la transposée $M^{\mathsf{T}}$.

**Exemple résolu.** Soit le graphe orienté à quatre sommets d'arcs $1 \to 2$, $1 \to 3$, $2 \to 3$, $3 \to 1$, $3 \to 4$, $4 \to 4$ (cet exemple comporte une boucle). Sa matrice est
$$M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 1 \end{pmatrix}.$$
Degrés sortants : $d^+(1) = 2$, $d^+(2) = 1$, $d^+(3) = 2$, $d^+(4) = 1$, somme $6 = |\mathcal{A}|$. Degrés entrants : $d^-(1) = 1$, $d^-(2) = 1$, $d^-(3) = 2$, $d^-(4) = 2$, somme $6$. On retrouve bien la même somme.

**Graphes pondérés.** On appelle **graphe pondéré** un graphe dont chaque arête (ou chaque arc) porte un nombre réel appelé **poids** (on dit aussi coefficient ou valuation). Sa matrice est la matrice $W = (w_{ij})$ où $w_{ij}$ est le poids de l'arc $i \to j$ (et $0$ en l'absence d'arc). Lorsque les poids sont des probabilités, on obtient un **graphe probabiliste** : chaque arc $i \to j$ porte la probabilité $p_{ij} \in [0, 1]$, et la somme des probabilités des arcs sortant de $i$ vaut $1$. C'est le cas d'école du chapitre : la matrice $W$ est alors une matrice de transition.

**Exemple résolu (graphe pondéré).** Soit $W = \begin{pmatrix} 0 & 2 & 0 \\ 1 & 0 & 3 \\ 1/2 & 0 & 0 \end{pmatrix}$, correspondant aux arcs $1 \to 2$ (poids $2$), $2 \to 1$ (poids $1$), $2 \to 3$ (poids $3$) et $3 \to 1$ (poids $1/2$). Le coefficient $(W^2)_{13}$ vaut :
$$(W^2)_{13} = w_{11}w_{13} + w_{12}w_{23} + w_{13}w_{33} = 0 + 2 \times 3 + 0 = 6.$$
C'est le poids total du seul chemin de longueur $2$ de $1$ vers $3$, le chemin $1 \to 2 \to 3$, dont le poids est le produit $2 \times 3 = 6$. Le coefficient $(W^2)_{11} = w_{12}w_{21} = 2 \times 1 = 2$ correspond au chemin $1 \to 2 \to 1$. Cette interprétation multiplicative des poids se généralise au paragraphe 3.

> **Convention.** On choisira toujours $m_{ij} =$ nombre (ou poids) d'arcs de $i$ **vers** $j$ : la ligne est le départ, la colonne l'arrivée. Pour un graphe non orienté, la symétrie rend la convention indifférente.`,
      },
      {
        title: "3. Puissances de la matrice d'adjacence et nombre de chemins",
        kind: "cours",
        body: r`Nous avons défini au chapitre précédent la matrice d'adjacence et entrevu le résultat central. Le voici dans sa forme complète, valable pour les graphes orientés comme pour les graphes non orientés.

**Théorème (nombre de chemins).** Soit $G$ un graphe (orienté ou non) à $r$ sommets, de matrice d'adjacence $M = (m_{ij})$ où $m_{ij}$ est le nombre d'arcs (ou d'arêtes) allant de $i$ vers $j$. Pour tout entier $k \in \mathbb{N}$ et tous sommets $i, j$ :
$$\big(M^k\big)_{ij} = \text{nombre de chemins de longueur } k \text{ allant de } i \text{ vers } j.$$
En particulier, pour $k = 0$, $(M^0)_{ij} = 1$ si $i = j$ et $0$ sinon (chemin vide) ; pour $k = 1$, $(M^1)_{ij} = m_{ij}$.

**Démonstration.** Récurrence sur $k$.
- *Initialisation :* pour $k = 0$, $M^0 = I_r$, et $(I_r)_{ij} = \delta_{ij}$ compte bien l'unique chemin vide de $i$ vers $i$ (aucun chemin vide de $i$ vers $j$ si $i \ne j$). Pour $k = 1$, $(M^1)_{ij} = m_{ij}$ est le nombre d'arcs de $i$ vers $j$, c'est-à-dire de chemins de longueur $1$.
- *Hérédité :* soit $k \ge 1$ et supposons le résultat vrai au rang $k$. Un chemin de longueur $k+1$ de $i$ vers $j$ est une suite $i = s_0 \to s_1 \to \cdots \to s_k \to s_{k+1} = j$. Son **avant-dernier sommet** $s_k = \ell$ est bien déterminé, et le chemin se scinde de façon unique en un chemin de longueur $k$ de $i$ vers $\ell$ suivi d'un arc de $\ell$ vers $j$. Pour un $\ell$ fixé, il y a $(M^k)_{i\ell}$ choix pour la première partie et $m_{\ell j}$ choix pour l'arc final, soit $(M^k)_{i\ell} m_{\ell j}$ chemins. En sommant sur $\ell$ :
$$\big(M^{k+1}\big)_{ij} = \big(M^k M\big)_{ij} = \sum_{\ell = 1}^{r} \big(M^k\big)_{i\ell} m_{\ell j}.$$
C'est exactement le nombre total de chemins de longueur $k+1$ de $i$ vers $j$. La propriété est donc vraie pour tout $k \in \mathbb{N}$. $\square$

**Corollaires immédiats.**
- Le nombre de chemins de longueur $k$ **partant** du sommet $i$ (toutes arrivées confondues) est la somme de la ligne $i$ de $M^k$.
- Le nombre de chemins de longueur $k$ **arrivant** au sommet $j$ est la somme de la colonne $j$ de $M^k$.
- Le nombre total de chemins de longueur $k$ dans le graphe est la somme de tous les coefficients de $M^k$.
- Le coefficient diagonal $(M^k)_{ii}$ compte les chemins fermés de longueur $k$ partant de $i$ ; la **trace** $\operatorname{Tr}(M^k) = \sum_i (M^k)_{ii}$ compte tous les chemins fermés de longueur $k$ dans le graphe.

**Exemple résolu.** Considérons le graphe orienté à trois sommets d'arcs $1 \to 2$, $2 \to 3$, $3 \to 1$ et $3 \to 2$. Sa matrice d'adjacence est
$$M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$
Calculons les puissances successives :
$$M^2 = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix},$$
puis
$$M^3 = M^2 M = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}.$$
*Lecture de $M^2$.* $(M^2)_{13} = 1$ : le chemin $1 \to 2 \to 3$. $(M^2)_{21} = 1$ et $(M^2)_{22} = 1$ : les chemins $2 \to 3 \to 1$ et $2 \to 3 \to 2$. $(M^2)_{33} = 1$ : le chemin fermé $3 \to 2 \to 3$. $(M^2)_{12} = 0$ : aucun chemin de longueur $2$ de $1$ vers $2$.
*Lecture de $M^3$.* $(M^3)_{11} = 1$ : le circuit $1 \to 2 \to 3 \to 1$. $(M^3)_{31} = 1$, $(M^3)_{32} = 1$, $(M^3)_{33} = 1$ : les trois chemins partant de $3$ sont $3 \to 1 \to 2 \to 3$, $3 \to 2 \to 3 \to 1$ et $3 \to 2 \to 3 \to 2$. La somme de la ligne 3 vaut $1 + 1 + 1 = 3$, et la somme totale des coefficients de $M^3$ vaut $1 + 1 + 0 + 0 + 1 + 1 + 1 + 1 + 1 = 7$ : il y a $7$ chemins de longueur $3$ dans ce graphe. La trace de $M^3$ vaut $(M^3)_{11} + (M^3)_{22} + (M^3)_{33} = 1 + 1 + 1 = 3$ : trois chemins fermés de longueur $3$.

**Extension aux graphes pondérés.** Si $W = (w_{ij})$ est la matrice des poids, alors $(W^k)_{ij}$ est la **somme des poids** de tous les chemins de longueur $k$ de $i$ vers $j$, le poids d'un chemin étant le **produit** des poids de ses arcs. La démonstration est identique : dans la somme $\sum_\ell (W^k)_{i\ell} w_{\ell j}$, chaque chemin de longueur $k+1$ apparaît une fois, avec le produit de ses poids. *Exemple :* $W = \begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}$ donne
$$W^2 = \begin{pmatrix} 1 \times 1 + 2 \times 3 & 1 \times 2 + 2 \times 0 \\ 3 \times 1 + 0 \times 3 & 3 \times 2 + 0 \times 0 \end{pmatrix} = \begin{pmatrix} 7 & 2 \\ 3 & 6 \end{pmatrix}.$$
Le coefficient $(W^2)_{11} = 7$ est la somme des poids des deux chemins de $1$ à $1$ de longueur $2$ : $1 \to 1 \to 1$ (poids $1 \times 1 = 1$) et $1 \to 2 \to 1$ (poids $2 \times 3 = 6$).

**Conséquence pour un graphe probabiliste.** Si $A$ est la matrice de transition d'un graphe probabiliste, le coefficient $(A^k)_{ij}$ est la somme des probabilités de tous les chemins de longueur $k$ de $i$ vers $j$ : c'est exactement la probabilité d'être en $j$ après $k$ étapes si l'on est parti de $i$. Les chapitres suivants exploitent cette lecture probabiliste.

> **Remarque.** Pour un graphe simple non orienté, $M$ est symétrique, donc toutes ses puissances sont symétriques : $(M^k)_{ij} = (M^k)_{ji}$, ce qui traduit simplement que les chemins se parcourent dans les deux sens. Pour un graphe orienté, $M$ n'est pas symétrique et $M^k$ ne l'est pas non plus en général.`,
      },
      {
        title: "4. Graphes probabilistes et matrices de transition",
        kind: "cours",
        body: r`**Définition (graphe probabiliste).** Un **graphe probabiliste** est un graphe orienté pondéré $(S, A)$ à $r$ sommets tel que :
- à chaque arc $i \to j$ est associée une probabilité $a_{ij} \in [0, 1]$ ;
- pour chaque sommet $i$, la somme des probabilités des arcs **sortant** de $i$ vaut $1$ :
$$\sum_{j=1}^{r} a_{ij} = 1.$$
Les arcs de probabilité nulle ne sont pas dessinés ; un sommet peut porter une boucle (rester sur place) avec une probabilité éventuellement non nulle. On numérote les sommets $1, \dots, r$.

**Matrice de transition.** La **matrice de transition** (ou matrice des probabilités de transition) du graphe probabiliste est la matrice $A = (a_{ij}) \in \mathcal{M}_r(\mathbb{R})$, où $a_{ij}$ est la probabilité de l'arc $i \to j$ (et $a_{ij} = 0$ s'il n'y a pas d'arc). Ses lignes sont des distributions de probabilité :
$$a_{ij} \ge 0, \qquad \sum_{j=1}^{r} a_{ij} = 1 \quad \text{pour tout } i.$$
Une matrice carrée qui vérifie ces deux conditions est dite **stochastique** (ou matrice de Markov). Attention : ce sont les **lignes** qui somment à $1$, pas les colonnes.

**Interprétation probabiliste.** Si $X_n$ désigne l'état (le sommet) occupé à l'étape $n$, alors
$$a_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i)$$
est la probabilité de passer de l'état $i$ à l'état $j$ en une étape. La ligne $i$ décrit donc entièrement le comportement du système lorsqu'il se trouve en $i$. Dans un graphe probabiliste, la loi de transition est la même à chaque étape : on dit que la chaîne est **homogène**.

**Exemple.** Soit le graphe probabiliste à deux états dont la matrice de transition est
$$A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}.$$
Depuis l'état $1$ : on reste en $1$ avec probabilité $0{,}8$ et l'on passe en $2$ avec probabilité $0{,}2$ (somme $1$). Depuis l'état $2$ : on passe en $1$ avec probabilité $0{,}3$ et l'on reste en $2$ avec probabilité $0{,}7$ (somme $1$). Les colonnes, elles, ne somment pas à $1$ : la première colonne donne $0{,}8 + 0{,}3 = 1{,}1$ et la seconde $0{,}2 + 0{,}7 = 0{,}9$.

**Exemple (marche sur un triangle).** Un mobile se trouve sur l'un des trois sommets d'un triangle ; à chaque étape, il choisit au hasard, avec la même probabilité $\frac12$, l'un des deux autres sommets. Les trois états jouent le même rôle et
$$A = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}.$$
Chaque ligne somme à $1$ : c'est une matrice stochastique. En revanche, la matrice $\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ est stochastique, tandis que $\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}8 \end{pmatrix}$ ne l'est pas (la deuxième ligne somme à $0{,}9$).

**Définition (état probabiliste).** Un **état probabiliste** (ou distribution) sur les $r$ états est une matrice ligne
$$P = \begin{pmatrix} p_1 & p_2 & \cdots & p_r \end{pmatrix}$$
telle que $p_i \ge 0$ pour tout $i$ et $\sum_{i=1}^{r} p_i = 1$. Le nombre $p_i$ est la probabilité que le système soit dans l'état $i$ à l'instant considéré. Si le système est **certain** d'être en $i$, l'état est la matrice ligne $E_i$ ayant un $1$ en position $i$ et des $0$ ailleurs ; par exemple $E_1 = \begin{pmatrix} 1 & 0 & \cdots & 0 \end{pmatrix}$.

**Théorème (évolution de l'état probabiliste).** Si $P_n$ est l'état probabiliste à l'étape $n$ et $A$ la matrice de transition, alors l'état probabiliste à l'étape $n+1$ est
$$P_{n+1} = P_n A.$$
**Démonstration.** Notons $p_{n,i}$ la probabilité que le système soit en $i$ à l'étape $n$. Pour un état $j$ fixé, le système peut être en $j$ à l'étape $n+1$ en étant à l'étape $n$ dans l'un des états $i$, puis en passant de $i$ à $j$. Par la formule des probabilités totales (les événements « être en $i$ à l'étape $n$ » forment un système complet d'événements) :
$$p_{n+1, j} = \sum_{i=1}^{r} p_{n,i}\, a_{ij} = \big(P_n A\big)_j.$$
Donc la matrice ligne des $p_{n+1,j}$ est bien $P_n A$. $\square$

**Corollaire (stabilité de la somme).** Si $P$ est un état probabiliste et $A$ une matrice stochastique, alors $PA$ est encore un état probabiliste. En effet, ses coefficients sont positifs ou nuls (somme de produits de nombres positifs) et
$$\sum_{j=1}^{r}(PA)_j = \sum_{j=1}^{r}\sum_{i=1}^{r} p_i a_{ij} = \sum_{i=1}^{r} p_i \sum_{j=1}^{r} a_{ij} = \sum_{i=1}^{r} p_i = 1.$$
Ainsi, la multiplication à droite par $A$ transforme une distribution en distribution : c'est la traduction matricielle de la formule des probabilités totales.

**Propriété (puissances).** Toute puissance $A^k$ ($k \in \mathbb{N}^*$) d'une matrice stochastique est encore stochastique. En effet, le coefficient $(A^k)_{ij}$ est la probabilité d'aller de $i$ à $j$ en $k$ étapes, donc la somme sur $j$ vaut $1$ ; on peut aussi le démontrer par récurrence : si les lignes de $A^k$ somment à $1$, alors la ligne $i$ de $A^{k+1} = A^k A$ a pour somme $\sum_j \sum_\ell (A^k)_{i\ell} a_{\ell j} = \sum_\ell (A^k)_{i\ell} \sum_j a_{\ell j} = \sum_\ell (A^k)_{i\ell} = 1$.

> **Erreur classique.** Écrire $p_{n+1,j} = \sum_i a_{ij} p_{n,i}$ en mélangeant lignes et colonnes, ou utiliser $P_{n+1} = A P_n$ alors que $P_n$ est une matrice ligne. La formule est $P_{n+1} = P_n A$ : on multiplie **à droite** par la matrice de transition, dont la ligne $i$ donne les destinations à partir de $i$.`,
      },
      {
        title: "5. Chaînes de Markov : états, distribution initiale et évolution",
        kind: "cours",
        body: r`**Définition (chaîne de Markov).** Soit $(X_n)_{n \in \mathbb{N}}$ une suite de variables aléatoires à valeurs dans un ensemble fini $S = \{1, \dots, r\}$ appelé espace des **états**. On dit que $(X_n)$ est une **chaîne de Markov homogène** si, pour tous $n \in \mathbb{N}$ et tous états $i_0, \dots, i_{n-1}, i, j$ tels que $\mathbb{P}(X_n = i) > 0$ :
$$\mathbb{P}(X_{n+1} = j \mid X_0 = i_0,\ \dots,\ X_{n-1} = i_{n-1},\ X_n = i) = \mathbb{P}(X_{n+1} = j \mid X_n = i) = a_{ij},$$
où le nombre $a_{ij}$ ne dépend ni de $n$ ni des états antérieurs $i_0, \dots, i_{n-1}$. C'est la **propriété de Markov** : l'état futur dépend uniquement de l'état présent, le passé n'apporte aucune information supplémentaire. L'**homogénéité** signifie que la loi de transition ne change pas au cours du temps.

**Vocabulaire.**
- Le temps $n$ est l'indice de l'étape ($n = 0, 1, 2, \dots$).
- Les nombres $a_{ij}$ sont les **probabilités de transition** ; ils forment la **matrice de transition** $A = (a_{ij})$, qui est stochastique : $a_{ij} \ge 0$ et $\sum_j a_{ij} = 1$ pour tout $i$.
- La **distribution initiale** (ou état probabiliste initial) est la matrice ligne
$$P_0 = \begin{pmatrix} p_{0,1} & \cdots & p_{0,r} \end{pmatrix}, \qquad p_{0,i} = \mathbb{P}(X_0 = i), \qquad \sum_{i=1}^{r} p_{0,i} = 1.$$
Si le système démarre de façon certaine dans l'état $s$, alors $P_0 = E_s$ (un $1$ en position $s$, des $0$ ailleurs).
- La **distribution de $X_n$** est la matrice ligne $P_n = \begin{pmatrix} p_{n,1} & \cdots & p_{n,r} \end{pmatrix}$ avec $p_{n,i} = \mathbb{P}(X_n = i)$.
- Toute chaîne de Markov homogène se représente par un **graphe probabiliste** : ses sommets sont les états, l'arc $i \to j$ porte la probabilité $a_{ij}$, et la matrice de transition est la matrice de ce graphe.

**Lien avec la section précédente.** La formule des probabilités totales donne, pour tout $j$ :
$$p_{n+1, j} = \mathbb{P}(X_{n+1} = j) = \sum_{i=1}^{r} \mathbb{P}(X_n = i)\, \mathbb{P}(X_{n+1} = j \mid X_n = i) = \sum_{i=1}^{r} p_{n,i}\, a_{ij},$$
soit
$$P_{n+1} = P_n A.$$
C'est l'équation d'évolution de la distribution.

**Théorème (distribution à l'étape $n$).** Pour tout $n \in \mathbb{N}$ :
$$P_n = P_0 A^n, \qquad \text{c'est-à-dire} \qquad \mathbb{P}(X_n = j) = \big(P_0 A^n\big)_j \quad \text{pour tout } j.$$
**Démonstration.** Par récurrence sur $n$. Pour $n = 0$, $P_0 A^0 = P_0 I_r = P_0$. Si $P_n = P_0 A^n$, alors
$$P_{n+1} = P_n A = (P_0 A^n)A = P_0 (A^n A) = P_0 A^{n+1}.$$
La propriété est donc vraie pour tout $n$. $\square$

**Corollaire (loi conditionnelle).** Si la chaîne part de l'état $i$ (donc $P_0 = E_i$), alors la distribution de $X_n$ est la $i$-ème ligne de $A^n$ :
$$\mathbb{P}(X_n = j \mid X_0 = i) = \big(A^n\big)_{ij}.$$
En effet, $E_i A^n$ est la ligne $i$ de $A^n$. Plus généralement, la matrice $A^n$ rassemble les probabilités de transition en $n$ étapes.

**Équation de Chapman-Kolmogorov.** Pour tous $n, m \in \mathbb{N}$ et tous états $i, j$ :
$$\big(A^{n+m}\big)_{ij} = \sum_{k=1}^{r} \big(A^n\big)_{ik}\big(A^m\big)_{kj}.$$
*Interprétation :* pour aller de $i$ à $j$ en $n+m$ étapes, la chaîne se trouve dans un unique état $k$ à l'étape $n$ ; conditionnellement à $X_n = k$, les trajets restants sont indépendants du passé (propriété de Markov). La formule n'est que la traduction matricielle de $A^{n+m} = A^n A^m$.

**Exemple résolu.** Reprenons $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ et supposons que la chaîne parte de façon certaine de l'état $1$ : $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Alors
$$P_1 = P_0 A = \begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix},$$
$$P_2 = P_1 A = \begin{pmatrix} 0{,}6 \times 0{,}6 + 0{,}4 \times 0{,}2 & 0{,}6 \times 0{,}4 + 0{,}4 \times 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}44 & 0{,}56 \end{pmatrix},$$
$$P_3 = P_2 A = \begin{pmatrix} 0{,}44 \times 0{,}6 + 0{,}56 \times 0{,}2 & 0{,}44 \times 0{,}4 + 0{,}56 \times 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}376 & 0{,}624 \end{pmatrix}.$$
Ainsi, la probabilité d'être en $2$ après trois étapes vaut $0{,}624$. On peut aussi partir d'une distribution initiale non certaine : avec $P_0 = \begin{pmatrix} 0{,}25 & 0{,}75 \end{pmatrix}$,
$$P_1 = \begin{pmatrix} 0{,}25 \times 0{,}6 + 0{,}75 \times 0{,}2 & 0{,}25 \times 0{,}4 + 0{,}75 \times 0{,}8 \end{pmatrix} = \begin{pmatrix} 0{,}30 & 0{,}70 \end{pmatrix}.$$

**Deux cas particuliers instructifs.**
- *Tirages indépendants :* si toutes les lignes de $A$ sont égales à une même distribution $v$, alors pour toute distribution $P_n$, $P_{n+1} = P_n A = (p_{n,1} + \cdots + p_{n,r})\, v = v$ : la distribution devient $v$ dès la première étape et y reste.
- *Chaîne à mémoire :* on tire des boules sans remise dans une urne contenant des boules rouges et bleues, et $X_n$ est la couleur de la $n$-ème boule. La probabilité que $X_{n+1}$ soit rouge dépend du nombre de boules rouges déjà tirées, et non de la seule couleur $X_n$ : ce processus n'est pas une chaîne de Markov homogène.

> **À retenir.** Une chaîne de Markov se résume à deux données : la distribution initiale $P_0$ (matrice ligne) et la matrice de transition $A$ (lignes de somme $1$). Toute la suite des distributions s'en déduit par $P_n = P_0 A^n$.`,
      },
      {
        title: "6. Calcul de l'état probabiliste après n étapes",
        kind: "cours",
        body: r`Pour calculer $P_n = P_0 A^n$, plusieurs stratégies sont possibles. La plus élémentaire est la récurrence $P_{n+1} = P_n A$ de proche en proche ; elle donne les premiers états mais pas une expression en fonction de $n$. Pour une formule générale, on calcule $A^n$ (décomposition $I + N$, récurrence, diagonalisation) ou, pour un graphe à deux états, on ramène le problème à une suite arithmético-géométrique.

**Cas à deux états : formule explicite.** Soit $A$ une matrice de transition à deux états :
$$A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}, \qquad a, b \in ]0, 1[.$$
Ici $a$ est la probabilité de passer de l'état $1$ à l'état $2$, et $b$ la probabilité de passer de l'état $2$ à l'état $1$. Posons
$$\lambda = 1 - a - b, \qquad \pi = \frac{b}{a+b}.$$
Alors, pour toute distribution initiale $P_0 = \begin{pmatrix} p_0 & 1-p_0 \end{pmatrix}$ et tout $n \in \mathbb{N}$ :
$$p_n = \pi + \lambda^n\,(p_0 - \pi), \qquad P_n = \begin{pmatrix} \pi + \lambda^n(p_0 - \pi) & 1 - \pi - \lambda^n(p_0 - \pi) \end{pmatrix}.$$
**Démonstration.** Si $P_n = \begin{pmatrix} p_n & 1-p_n \end{pmatrix}$, le produit $P_{n+1} = P_n A$ donne pour la première coordonnée :
$$p_{n+1} = (1-a)p_n + b(1-p_n) = (1-a-b)p_n + b = \lambda p_n + b.$$
Vérifions que $\pi = \lambda \pi + b$ :
$$\lambda \pi + b = (1-a-b)\frac{b}{a+b} + b = \frac{b(1-a-b) + b(a+b)}{a+b} = \frac{b(1 - a - b + a + b)}{a+b} = \frac{b}{a+b} = \pi.$$
En retranchant cette égalité de $p_{n+1} = \lambda p_n + b$, on obtient
$$p_{n+1} - \pi = \lambda(p_n - \pi).$$
La suite $(p_n - \pi)$ est donc géométrique de raison $\lambda$ et de premier terme $p_0 - \pi$, d'où $p_n - \pi = \lambda^n(p_0 - \pi)$. $\square$

**Conséquence (convergence et état stable).** Comme $a, b \in ]0, 1[$, on a $-1 < 1 - a - b < 1$, c'est-à-dire $|\lambda| < 1$ (et $\lambda \ne 0$ si $a + b \ne 1$). Alors $\lambda^n \to 0$ quand $n \to +\infty$, donc
$$P_n \longrightarrow \begin{pmatrix} \pi & 1-\pi \end{pmatrix} = \begin{pmatrix} \dfrac{b}{a+b} & \dfrac{a}{a+b} \end{pmatrix}$$
quelle que soit la distribution initiale $P_0$. La limite est l'**état stable** de la chaîne : en effet, $\pi$ vérifie $\pi = \lambda\pi + b$, ce qui équivaut à $(\pi\ \ 1-\pi)A = (\pi\ \ 1-\pi)$. La convergence est **géométrique**, de raison $|\lambda| = |1-a-b|$ : plus $a+b$ est proche de $1$, plus la convergence est rapide. Si $a+b < 1$, alors $\lambda > 0$ et la suite $P_n$ converge de façon monotone (chaque coordonnée s'approche de sa limite dans un sens constant) ; si $a+b > 1$, alors $\lambda < 0$ et les coordonnées **oscillent** autour de leur limite en s'en rapprochant.

**Exemple résolu (convergence monotone).** $A = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ : ici $a = 0{,}4$, $b = 0{,}2$, $\lambda = 1 - 0{,}4 - 0{,}2 = 0{,}4$ et $\pi = \frac{0{,}2}{0{,}6} = \frac13$. Avec $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ :
$$p_n = \frac13 + \left(0{,}4\right)^n \times \frac23.$$
Pour $n = 1$ : $p_1 = \frac13 + 0{,}4 \times \frac23 = \frac13 + \frac{4}{15} = \frac{9}{15} = 0{,}6$. Pour $n = 2$ : $p_2 = \frac13 + 0{,}16 \times \frac23 = \frac13 + \frac{8}{75} = \frac{25 + 8}{75} = \frac{33}{75} = 0{,}44$. Pour $n = 3$ : $p_3 = \frac13 + 0{,}064 \times \frac23 = 0{,}376$. On retrouve les valeurs calculées pas à pas au paragraphe 5, et l'on voit que $p_n$ décroît vers $\frac13$ ($0{,}6 > 0{,}44 > 0{,}376 > \cdots > 0{,}333\ldots$).

**Exemple résolu (convergence oscillante).** $A = \begin{pmatrix} 0{,}3 & 0{,}7 \\ 0{,}6 & 0{,}4 \end{pmatrix}$ : ici $a = 0{,}7$, $b = 0{,}6$, $\lambda = 1 - 1{,}3 = -0{,}3$ et $\pi = \frac{0{,}6}{1{,}3} = \frac{6}{13}$. Avec $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ :
$$p_n = \frac{6}{13} + (-0{,}3)^n \times \frac{7}{13}.$$
Ainsi $p_1 = \frac{6}{13} - 0{,}3 \times \frac{7}{13} = \frac{3{,}9}{13} = 0{,}3$, $p_2 = \frac{6}{13} + 0{,}09 \times \frac{7}{13} = \frac{6{,}63}{13} = 0{,}51$, $p_3 = \frac{6}{13} - 0{,}027 \times \frac{7}{13} = \frac{5{,}811}{13} = 0{,}447$. La suite $0{,}3$ ; $0{,}51$ ; $0{,}447$ ; … oscille autour de $\frac{6}{13} \approx 0{,}4615$ en se rapprochant. On vérifie directement $P_1 = \begin{pmatrix} 1 & 0 \end{pmatrix}A = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}$ et $P_2 = \begin{pmatrix} 0{,}3 & 0{,}7 \end{pmatrix}A = \begin{pmatrix} 0{,}09 + 0{,}42 & 0{,}21 + 0{,}28 \end{pmatrix} = \begin{pmatrix} 0{,}51 & 0{,}49 \end{pmatrix}$.

**Exemple résolu (trois états).** Reprenons la marche aléatoire sur un triangle :
$$A = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix} = \frac12(J - I_3), \qquad \text{où } J = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}.$$
On a $J^2 = 3J$, et $J$ commute avec $I_3$. La formule du binôme donne
$$A^n = \frac{1}{2^n}\sum_{k=0}^{n}\binom{n}{k} J^k (-I_3)^{n-k} = \frac{(-1)^n}{2^n}I_3 + \frac{1}{2^n}\left(\sum_{k=1}^{n}\binom{n}{k} 3^{k-1}(-1)^{n-k}\right) J.$$
Or $\sum_{k=1}^{n}\binom{n}{k} 3^{k-1}(-1)^{n-k} = \frac{1}{3}\big((3-1)^n - (-1)^n\big) = \frac{1}{3}(2^n - (-1)^n)$, d'où
$$A^n = \left(-\frac12\right)^n I_3 + \frac{1}{3}\left(1 - \left(-\frac12\right)^n\right) J.$$
Si $P_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$, alors
$$P_n = \begin{pmatrix} \dfrac13 + \dfrac23\left(-\dfrac12\right)^n & \dfrac13 - \dfrac13\left(-\dfrac12\right)^n & \dfrac13 - \dfrac13\left(-\dfrac12\right)^n \end{pmatrix}.$$
Vérification pour $n = 1$ : $\begin{pmatrix} 0 & 1/2 & 1/2 \end{pmatrix}$ ; pour $n = 2$ : $\begin{pmatrix} 1/2 & 1/4 & 1/4 \end{pmatrix}$ ; pour $n = 3$ : $\begin{pmatrix} 1/4 & 3/8 & 3/8 \end{pmatrix}$. La distribution converge vers $\begin{pmatrix} 1/3 & 1/3 & 1/3 \end{pmatrix}$ avec des oscillations amorties de raison $-\frac12$.

> **Méthode.** Pour une formule exacte : si $A$ est triangulaire ou de la forme $I + N$ avec $N$ nilpotente, utiliser la formule du binôme ; si $A$ est une matrice stochastique à deux états, utiliser $p_n = \pi + \lambda^n(p_0 - \pi)$ ; sinon, calculer $A^2, A^3$, conjecturer et démontrer par récurrence, ou diagonaliser.`,
      },
      {
        title: "7. Marches aléatoires : modélisation par un graphe probabiliste",
        kind: "cours",
        body: r`**Définition (marche aléatoire).** Une **marche aléatoire** est un processus discret $(X_n)_{n \in \mathbb{N}}$ dans lequel un mobile se déplace d'étape en étape entre les sommets d'un graphe : connaissant la position $X_n$ à l'étape $n$, la position $X_{n+1}$ est tirée au hasard selon une loi qui ne dépend que du sommet courant $X_n$. C'est donc une chaîne de Markov dont les états sont les sommets du graphe et dont les probabilités de transition sont les poids des arcs. Si, depuis chaque sommet, le mobile choisit l'un de ses voisins avec des probabilités convenables, la marche est dite **marche aléatoire sur le graphe**.

**Marche aléatoire simple sur un graphe non orienté.** Soit $G$ un graphe non orienté à $r$ sommets. Depuis un sommet $i$ de degré $\deg(i)$, le mobile saute sur chacun des voisins de $i$ avec la même probabilité $\frac{1}{\deg(i)}$. La matrice de transition $A = (a_{ij})$ est donc
$$a_{ij} = \begin{cases} \dfrac{1}{\deg(i)} & \text{si } i \text{ et } j \text{ sont reliés par une arête,} \\ 0 & \text{sinon.} \end{cases}$$
Chaque ligne somme à $1$ ; les états isolés (degré $0$) sont exclus ou rendus absorbants. Pour un graphe $k$-régulier (tous les sommets de degré $k$), la matrice est $\frac{1}{k}M$, où $M$ est la matrice d'adjacence.

**Exemple résolu (marche sur un chemin).** Un mobile se déplace sur trois positions $1, 2, 3$ : depuis $1$, il va en $2$ avec probabilité $1$ ; depuis $2$, il va en $1$ ou en $3$ avec probabilité $\frac12$ chacune ; depuis $3$, il va en $2$ avec probabilité $1$. La matrice de transition est
$$A = \begin{pmatrix} 0 & 1 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1 & 0 \end{pmatrix}.$$
Partons de $1$, c'est-à-dire $P_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$. Alors
$$P_1 = \begin{pmatrix} 0 & 1 & 0 \end{pmatrix}, \qquad P_2 = \begin{pmatrix} 1/2 & 0 & 1/2 \end{pmatrix}, \qquad P_3 = \begin{pmatrix} 0 & 1 & 0 \end{pmatrix}, \qquad P_4 = \begin{pmatrix} 1/2 & 0 & 1/2 \end{pmatrix}.$$
On observe que la distribution **ne converge pas** : elle alterne entre $\begin{pmatrix} 0 & 1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 1/2 & 0 & 1/2 \end{pmatrix}$. Pourtant le système possède un état stable : en résolvant $PA = P$ avec $P = \begin{pmatrix} p_1 & p_2 & p_3 \end{pmatrix}$, on trouve $p_1 = p_3 = \frac{p_2}{2}$ et $p_1 + p_2 + p_3 = 1$, d'où $p_2 = \frac12$ et $P = \begin{pmatrix} 1/4 & 1/2 & 1/4 \end{pmatrix}$. La marche est **périodique** : le mobile change de parité à chaque étape ($1$ ou $3$ aux étapes paires, $2$ aux étapes impaires à partir de $0$), ce qui empêche la convergence depuis un état initial concentré. C'est le contre-exemple type à garder en tête pour le paragraphe 8.

**Exemple résolu (marche sur un cycle à quatre sommets).** Sur le cycle $C_4$ de sommets $1, 2, 3, 4$, chaque sommet a deux voisins et la matrice de transition est
$$A = \begin{pmatrix} 0 & 1/2 & 0 & 1/2 \\ 1/2 & 0 & 1/2 & 0 \\ 0 & 1/2 & 0 & 1/2 \\ 1/2 & 0 & 1/2 & 0 \end{pmatrix}.$$
Partant de $1$ : $P_0 = \begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$, $P_1 = \begin{pmatrix} 0 & 1/2 & 0 & 1/2 \end{pmatrix}$, $P_2 = \begin{pmatrix} 1/2 & 0 & 1/2 & 0 \end{pmatrix}$, $P_3 = \begin{pmatrix} 0 & 1/2 & 0 & 1/2 \end{pmatrix}$. Là encore, la distribution alterne entre deux états et ne converge pas, bien que l'état stable $\begin{pmatrix} 1/4 & 1/4 & 1/4 & 1/4 \end{pmatrix}$ existe. Un graphe non orienté est **biparti** (ses sommets se colorent en deux classes telles que toute arête relie deux classes différentes) si et seulement si toutes ses chaînes fermées sont de longueur paire ; une marche aléatoire simple sur un graphe biparti est périodique de période $2$ et ne converge pas depuis un sommet.

**Exemple résolu (marche sur le triangle).** Sur $K_3$, chaque sommet a deux voisins, la matrice est celle du paragraphe 6, et la distribution converge vers $\begin{pmatrix} 1/3 & 1/3 & 1/3 \end{pmatrix}$ avec des oscillations amorties. Le triangle n'est pas biparti (il possède un cycle de longueur $3$), et cette absence de périodicité permet la convergence.

**Méthode de l'analyse au premier pas.** Pour calculer une probabilité portant sur l'avenir de la marche, on conditionne par le **premier saut** :
$$\mathbb{P}(E \mid X_0 = i) = \sum_{j=1}^{r} a_{ij}\, \mathbb{P}(E \mid X_1 = j).$$
*Exemple.* Un mobile est sur le chemin $1 - 2 - 3$ avec $1$ et $3$ **absorbants** (on reste sur place avec probabilité $1$) : la matrice est $A = \begin{pmatrix} 1 & 0 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 0 & 1 \end{pmatrix}$. Soit $u_i$ la probabilité d'atteindre $3$ avant $1$ en partant de $i$. Alors $u_1 = 0$, $u_3 = 1$ et, par analyse au premier pas depuis $2$ : $u_2 = \frac12 u_1 + \frac12 u_3 = \frac12$. Ce raisonnement, dit des **probabilités d'absorption**, se généralise à tout graphe probabiliste fini.

**Cas de la droite réelle (ouverture).** Sur $\mathbb{Z}$, un mobile part de $0$ et se déplace à chaque étape de $+1$ ou $-1$ avec probabilité $\frac12$ chacune : $X_n = \sum_{k=1}^{n} \varepsilon_k$ où les $\varepsilon_k$ sont indépendants et valent $\pm 1$ avec probabilité $\frac12$. Alors $\mathbb{P}(X_n = j) = \binom{n}{(n+j)/2} 2^{-n}$ si $n$ et $j$ ont même parité (formule du binôme), et $0$ sinon. L'état ne se stabilise pas : la marche « diffuse », l'écart typique à l'origine étant de l'ordre de $\sqrt{n}$. À retenir : une chaîne de Markov n'a pas toujours de distribution limite ; tout dépend de la structure du graphe (connexité, périodicité, présence de hasard).

> **Lien avec les graphes.** Dans une marche aléatoire, un arc de probabilité nulle ne figure pas dans le graphe probabiliste ; la matrice de transition se lit directement sur les flèches. Le calcul des distributions successives utilise exactement la même mécanique matricielle que le dénombrement des chemins du paragraphe 3, les poids étant cette fois des probabilités.`,
      },
      {
        title: "8. État stable et convergence d'une chaîne de Markov",
        kind: "cours",
        body: r`**Définition (état stable).** Soit $A$ une matrice de transition à $r$ états. Un état probabiliste $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ est **stable** (on dit aussi **stationnaire** ou **invariant**) si
$$P A = P \qquad \text{et} \qquad \sum_{i=1}^{r} p_i = 1, \quad p_i \ge 0.$$
Autrement dit, si la distribution initiale est $P$, alors toutes les distributions ultérieures sont égales à $P$. C'est un vecteur propre **à gauche** de $A$ associé à la valeur propre $1$ : $(A^{\mathsf{T}} - I_r) P^{\mathsf{T}} = 0$.

**Résolution pratique.** L'équation matricielle $PA = P$ équivaut à $r$ équations scalaires, une par coordonnée. Ces $r$ équations ne sont **pas indépendantes** : si l'on somme les coordonnées de $PA$, on obtient la somme des coordonnées de $P$ (car $A$ est stochastique). Plus précisément, si $(PA)_j = p_j$ pour $r-1$ valeurs de $j$, alors la dernière égalité est automatiquement vérifiée, car les deux membres $\sum_j (PA)_j$ et $\sum_j p_j$ valent $1$. On résout donc $r - 1$ équations de $PA = P$ (en choisissant les plus commodes) **plus** la condition de normalisation $\sum_i p_i = 1$. On obtient en général un unique état stable ; on vérifie toujours que les $p_i$ sont dans $[0, 1]$ et que $PA = P$.

**Exemple résolu.** Soit $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ et $P = \begin{pmatrix} p & 1-p \end{pmatrix}$. Alors
$$PA = \begin{pmatrix} 0{,}8p + 0{,}3(1-p) & 0{,}2p + 0{,}7(1-p) \end{pmatrix} = \begin{pmatrix} 0{,}3 + 0{,}5p & 0{,}7 - 0{,}5p \end{pmatrix}.$$
La condition $PA = P$ donne $0{,}3 + 0{,}5p = p$, soit $0{,}5p = 0{,}3$ et $p = 0{,}6$. L'état stable est donc
$$P = \begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}.$$
Vérification : $\begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}A = \begin{pmatrix} 0{,}48 + 0{,}12 & 0{,}12 + 0{,}28 \end{pmatrix} = \begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}$. Avec la formule générale du paragraphe 6, $a = 0{,}2$, $b = 0{,}3$, $\lambda = 0{,}5$ et $\pi = \frac{0{,}3}{0{,}5} = 0{,}6$ : cohérent.

**Exemple résolu (trois états).** Pour la marche sur le triangle $A = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/2 & 0 & 1/2 \\ 1/2 & 1/2 & 0 \end{pmatrix}$, cherchons un état stable symétrique : les trois états jouent le même rôle, donc $p_1 = p_2 = p_3 = \frac13$ est candidat. En effet, pour chaque $j$, la colonne $j$ de $A$ contient deux $\frac12$ et un $0$ :
$$\left(\frac13\ \frac13\ \frac13\right)A = \left(\frac13\left(\frac12 + \frac12\right)\ ;\ \frac13\left(\frac12 + \frac12\right)\ ;\ \frac13\left(\frac12 + \frac12\right)\right) = \left(\frac13\ \frac13\ \frac13\right).$$
L'état stable est $\begin{pmatrix} 1/3 & 1/3 & 1/3 \end{pmatrix}$. On retrouve que la distribution converge vers cet état (paragraphe 6), avec des oscillations amorties.

**Théorème (convergence, version du programme).** Soit $A$ une matrice de transition. On suppose qu'il existe un entier $k \ge 1$ tel que **tous les coefficients de $A^k$ soient strictement positifs**. Alors :
1. $A$ possède un unique état stable $P_*$ ;
2. pour toute distribution initiale $P_0$, la suite $(P_n)$ définie par $P_{n+1} = P_n A$ converge vers $P_*$ :
$$\lim_{n \to +\infty} P_n = P_*, \qquad \text{indépendamment de } P_0.$$
Ce théorème est admis au programme ; sa démonstration complète relève de l'algèbre linéaire (théorème de Perron-Frobenius). Le cas à deux états est démontré intégralement ci-dessus : $P_n$ converge vers $P_*$ de façon géométrique, à la vitesse $|\lambda|^n$. L'hypothèse « tous les coefficients de $A^k$ strictement positifs » signifie que, depuis n'importe quel état, on peut atteindre n'importe quel autre en exactement $k$ étapes avec une probabilité strictement positive : le graphe est **connexe** et **apériodique** (non biparti). On dit alors que la chaîne est **irréductible et apériodique**, ou que la matrice est **primitive**.

**Pourquoi ces hypothèses sont nécessaires.** Deux contre-exemples l'expliquent.
- *Non-unicité (graphe non connexe).* $A = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ : tout état probabiliste $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ vérifie $PA = P$. Il n'y a pas d'état stable unique, et aucune convergence depuis une distribution quelconque. Un exemple moins trivial : $A = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 1/2 & 1/2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ ; si $P = \begin{pmatrix} p_1 & p_2 & p_3 \end{pmatrix}$, alors $PA = \begin{pmatrix} \frac{p_1+p_2}{2} & \frac{p_1+p_2}{2} & p_3 \end{pmatrix}$, et $PA = P$ équivaut à $p_1 = p_2$. Tout état $\begin{pmatrix} a & a & 1-2a \end{pmatrix}$ avec $0 \le a \le \frac12$ est stable : ils sont une infinité. L'état limite dépend de l'état initial (probabilité de rester dans la classe $\{1, 2\}$ ou dans l'état $3$, qui est absorbant).
- *Non-convergence (périodicité).* La matrice $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ n'est pas primitive : elle a des zéros, et $A^2 = I_2$ aussi, donc aucune puissance de $A$ n'a tous ses coefficients strictement positifs. Son unique état stable est $\begin{pmatrix} 1/2 & 1/2 \end{pmatrix}$, mais depuis $P_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$, on a $P_n = \begin{pmatrix} 0 & 1 \end{pmatrix}$ si $n$ est impair et $\begin{pmatrix} 1 & 0 \end{pmatrix}$ si $n$ est pair : aucune convergence. C'est la marche aléatoire sur le graphe à deux sommets reliés par une double flèche (graphe biparti).

**Lien avec les graphes : marche aléatoire simple.** Si $G$ est un graphe non orienté **connexe** et **non biparti**, la marche aléatoire simple sur $G$ converge vers l'unique état stable
$$\pi_i = \frac{\deg(i)}{2\,|E|},$$
proportionnel au degré du sommet. En effet, pour tout sommet $j$ :
$$\sum_{i} \pi_i a_{ij} = \sum_{i \sim j} \frac{\deg(i)}{2|E|}\,\frac{1}{\deg(i)} = \frac{1}{2|E|}\sum_{i \sim j} 1 = \frac{\deg(j)}{2|E|} = \pi_j.$$
Sur un graphe $k$-régulier (comme $K_n$ ou le cycle $C_n$), tous les degrés sont égaux à $k$, donc l'état stable est la loi **uniforme** : chaque sommet a probabilité $\frac{1}{r}$ (où $r$ est le nombre de sommets). Sur un graphe biparti, cette loi uniforme (ou proportionnelle au degré) est encore stable, mais la distribution oscille et ne converge pas.

> **Synthèse.** État stable = solution de $PA = P$, $\sum p_i = 1$. Convergence vers cet état pour toute distribution initiale lorsque le graphe est connexe et apériodique (en pratique, une puissance $A^k$ sans zéro). Sinon, la suite peut ne pas converger ou dépendre de $P_0$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre degré et nombre d'arêtes.** La somme des degrés d'un graphe non orienté vaut $2|E|$, pas $|E|$ : le nombre d'arêtes est $\frac{1}{2}\sum_v \deg(v)$. Une boucle compte deux fois dans le degré de son sommet.
- **Oublier la parité des degrés impairs.** Dans tout graphe non orienté, le nombre de sommets de degré impair est pair. Une suite de degrés avec un nombre impair de termes impairs (par exemple $3, 2, 1$) est impossible.
- **Se tromper de convention pour la matrice d'adjacence.** Avec $m_{ij} =$ nombre d'arcs de $i$ vers $j$, la ligne $i$ donne les départs de $i$ et $(M^k)_{ij}$ compte les chemins de $i$ vers $j$. Si l'on décide de mettre les départs en colonnes, il faut transposer et lire $(M^k)_{ji}$ : ne jamais mélanger les deux conventions dans un même exercice.
- **Lire la matrice de transition à l'envers.** $a_{ij}$ est la probabilité d'aller de $i$ **vers** $j$ : c'est la ligne $i$ qui décrit les destinations depuis $i$. La probabilité de rester en $i$ est $a_{ii}$ (coefficient diagonal), pas $a_{ji}$.
- **Vérifier les colonnes au lieu des lignes.** Une matrice de transition a ses **lignes** de somme $1$. Ses colonnes ne somment pas à $1$ en général : $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ a une première colonne de somme $1{,}1$.
- **Multiplier du mauvais côté.** Pour une distribution ligne, $P_{n+1} = P_n A$ et $P_n = P_0 A^n$. Écrire $A P_n$ ou $A^n P_0$ n'a pas de sens pour des matrices lignes.
- **Confondre chemins et chemins simples.** $(M^k)_{ij}$ compte tous les chemins de longueur $k$, répétitions autorisées. Si l'on demande des chemins sans répétition de sommets, le coefficient de $M^k$ ne convient pas : il faut les dénombrer directement ou utiliser une autre méthode.
- **Oublier le chemin de longueur $0$.** $(M^0)_{ij} = \delta_{ij}$ : un chemin vide de $i$ vers $i$, aucun de $i$ vers $j$ si $i \ne j$.
- **Oublier de normaliser un état stable.** Résoudre $PA = P$ sans la condition $\sum p_i = 1$ donne une droite de solutions. Pour $A = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}3 & 0{,}7 \end{pmatrix}$ et $P = \begin{pmatrix} p_1 & p_2 \end{pmatrix}$ : $0{,}8p_1 + 0{,}3p_2 = p_1$ équivaut à $0{,}3p_2 = 0{,}2p_1$, soit $p_1 = \frac32 p_2$. Les solutions sont les matrices lignes proportionnelles à $\begin{pmatrix} 3 & 2 \end{pmatrix}$ ; la normalisation $3t + 2t = 1$ donne $t = \frac15$, donc l'état stable est $\begin{pmatrix} 0{,}6 & 0{,}4 \end{pmatrix}$.
- **Utiliser toutes les équations de $PA = P$ sans en retirer une.** Le système est redondant : avec la normalisation, on obtient un système unique. Résoudre $r$ équations de $PA = P$ **et** la somme $1$ donne des contradictions ou des calculs inutiles ; on garde $r - 1$ équations de $PA = P$ plus la condition $\sum p_i = 1$.
- **Croire que l'état stable est toujours la limite de $P_n$.** L'état stable peut exister sans que $P_n$ converge : $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ a l'état stable $\begin{pmatrix} 1/2 & 1/2 \end{pmatrix}$, mais $P_n$ alterne depuis $\begin{pmatrix} 1 & 0 \end{pmatrix}$. La convergence demande des hypothèses (puissance de $A$ sans zéro).
- **Croire qu'un état stable est unique pour toute matrice stochastique.** $I_2$ possède tout un continuum d'états stables $\begin{pmatrix} p & 1-p \end{pmatrix}$ avec $0 \le p \le 1$, et une matrice stochastique à blocs (graphe non connexe) peut avoir une infinité d'états stables.
- **Arrondir trop tôt.** Dans un calcul d'état stable ou de convergence, garder les fractions exactes (par exemple $\pi = \frac{6}{13}$) et n'arrondir qu'à la fin, en vérifiant que la somme des probabilités vaut bien $1$.
- **Interpréter un graphe biparti comme un graphe non connexe.** Les deux notions sont différentes : le cycle $C_4$ est connexe mais biparti, d'où le comportement périodique de la marche aléatoire.
- **Ajouter des probabilités au lieu de les multiplier le long d'un chemin.** La probabilité d'un chemin est le **produit** des probabilités de ses arcs ; plusieurs chemins disjoints s'additionnent. C'est ce que réalise le produit matriciel : $(A^k)_{ij}$ est la somme des produits sur tous les chemins de longueur $k$.

> **Réflexe.** Après chaque calcul de distribution : vérifier que les coefficients sont dans $[0, 1]$ et que leur somme vaut $1$. Après chaque état stable : vérifier $PA = P$. Après chaque puissance de matrice d'adjacence : vérifier l'ordre des lignes et des colonnes sur $k = 1$.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent parfois le programme strict du chapitre, mais ils sont classiques aux concours et dans les DS des grands lycées : graphes et dénombrement, arbres, coloration, puis convergence rigoureuse des chaînes de Markov. Chaque résultat non admis est démontré.

**A. Lemme des poignées de main et arbres.**
*Lemme des poignées de main.* Dans tout graphe non orienté, $\sum_{v} \deg(v) = 2|E|$ ; en particulier, le nombre de sommets de degré impair est pair. Preuve : on a compté les couples (sommet, arête incidente) de deux façons (voir le paragraphe 1). Interprétation : dans une réunion, le nombre de personnes ayant serré un nombre impair de mains est pair. Application : un graphe à $n$ sommets dont tous les degrés valent $3$ vérifie $3n = 2|E|$, donc $n$ est pair.
*Définition (arbre).* Un **arbre** est un graphe non orienté connexe et sans cycle (acyclique). Un sommet de degré $1$ est appelé une **feuille** (l'arbre à un seul sommet a un degré $0$).
*Théorème 1.* Un arbre à $n \ge 1$ sommets possède exactement $n - 1$ arêtes. *Démonstration par récurrence sur $n$.* Pour $n = 1$, il n'y a aucune arête et $n - 1 = 0$. Soit $n \ge 2$ et supposons le résultat vrai pour tout arbre à $n - 1$ sommets. Un arbre à $n \ge 2$ sommets possède au moins une feuille : sinon tous les sommets auraient un degré au moins $2$ et, partant d'un sommet quelconque, on pourrait construire un chemin sans jamais être bloqué (on entre par une arête, on ressort par une autre) ; comme le graphe est fini, ce chemin finirait par passer deux fois par un même sommet, formant un cycle, contradiction. Soit $v$ une feuille et $T'$ l'arbre obtenu en supprimant $v$ et son unique arête. Alors $T'$ est encore connexe (aucun chemin entre deux autres sommets ne passe par $v$, qui est de degré $1$) et acyclique : c'est un arbre à $n - 1$ sommets. Par hypothèse de récurrence, $|E(T')| = n - 2$, donc $|E(T)| = n - 1$. $\square$
*Théorème 2.* Un graphe non orienté à $n \ge 1$ sommets est un arbre si et seulement s'il est connexe et possède $n - 1$ arêtes. *Preuve.* Le sens direct est le théorème 1. Réciproquement, soit $G$ connexe à $n$ sommets et $n - 1$ arêtes. Montrons d'abord que tout graphe connexe à $n$ sommets contient un arbre couvrant (sous-graphe qui utilise tous les sommets) : tant que le graphe contient un cycle, retirer une arête de ce cycle ; la connexité est conservée, car un chemin qui utilisait l'arête retirée peut emprunter le reste du cycle. Le processus s'arrête (le nombre d'arêtes diminuant) sur un graphe connexe sans cycle, donc un arbre couvrant, qui a $n - 1$ arêtes d'après le théorème 1. En particulier, tout graphe connexe à $n$ sommets a au moins $n - 1$ arêtes. Si $G$ est connexe avec exactement $n - 1$ arêtes et s'il contenait un cycle, on pourrait retirer une arête de ce cycle en conservant la connexité, obtenant un graphe connexe à $n - 2$ arêtes, ce qui contredit ce qui précède. Donc $G$ est sans cycle : c'est un arbre. $\square$
*Exemples.* Le chemin $P_n$ et l'étoile $K_{1,n-1}$ sont des arbres à $n$ sommets, avec $n-1$ arêtes. Un cycle $C_n$ a $n$ arêtes : ce n'est pas un arbre. Le graphe complet $K_n$ a $\frac{n(n-1)}{2}$ arêtes ; pour $n \ge 3$, il contient beaucoup de cycles et n'est pas un arbre.

**B. Coloration de graphes (ouverture).**
*Définition.* Une **coloration** (propre) d'un graphe $G$ avec $k$ couleurs est une application $c : S \to \{1, \dots, k\}$ telle que deux sommets adjacents reçoivent des couleurs différentes. Le **nombre chromatique** $\chi(G)$ est le plus petit entier $k$ tel qu'il existe une coloration avec $k$ couleurs. Un ensemble de sommets deux à deux non adjacents s'appelle un ensemble **indépendant** ; sa taille maximale est notée $\alpha(G)$.
*Propriétés élémentaires.*
- Si $G$ contient une clique $K_m$ (tous les sommets deux à deux adjacents), il faut $m$ couleurs distinctes : $\chi(G) \ge \omega(G)$, où $\omega(G)$ est le nombre de sommets de la plus grande clique.
- Chaque classe de couleur est un ensemble indépendant ; si $\chi(G) = k$, les $n$ sommets sont répartis en $k$ ensembles indépendants de taille au plus $\alpha(G)$, donc $n \le k\,\alpha(G)$, soit $\chi(G) \ge \frac{n}{\alpha(G)}$.
- *Exemples :* $\chi(K_n) = n$ (clique de taille $n$, et $n$ couleurs suffisent) ; $\chi(P_n) = 2$ pour $n \ge 2$ (colorier alternativement) ; $\chi(C_n) = 2$ si $n$ est pair, $\chi(C_n) = 3$ si $n$ est impair.
*Théorème (graphes bipartis et cycles impairs).* Un graphe est 2-colorable (c'est-à-dire $\chi(G) \le 2$ pour un graphe ayant au moins une arête) si et seulement s'il est **biparti**, c'est-à-dire si l'on peut partitionner ses sommets en deux ensembles $A$ et $B$ tels que toute arête relie un sommet de $A$ à un sommet de $B$. C'est encore équivalent à l'absence de cycle de longueur impaire. *Preuve.* Si $G$ est biparti, toute arête change de classe, donc toute chaîne fermée a une longueur paire (il faut un nombre pair de changements pour revenir au point de départ) ; il n'y a pas de cycle impair. Réciproquement, supposons que $G$ n'ait aucun cycle impair. Dans chaque composante connexe, choisissons un sommet racine $r$ et colorions un sommet $v$ par la parité de la longueur d'une chaîne de $r$ à $v$. Cette parité est bien définie : si deux chaînes de $r$ à $v$ avaient des longueurs de parités différentes, leur concaténation donnerait une chaîne fermée de longueur impaire, qui contient un cycle impair (en supprimant les allers-retours), contradiction. Enfin, si $u$ et $v$ sont reliés par une arête, une chaîne de $r$ à $u$ de longueur $d$ donne une chaîne de $r$ à $v$ de longueur $d + 1$, et $d(v) \le d+1$ ; de même $d \le d(v) + 1$, donc $d(u)$ et $d(v)$ diffèrent d'au plus $1$. Ils ne peuvent pas être égaux : sinon la chaîne passant par $u$ puis l'arête $uv$ donnerait à $v$ une chaîne de parité contraire, contredisant la bonne définition. Donc $d(u)$ et $d(v)$ ont des parités différentes : la coloration est propre. $\square$
*Théorème (borne gloutonne).* Pour tout graphe $G$ de degré maximal $\Delta$ : $\chi(G) \le \Delta + 1$. *Preuve.* On range les sommets dans un ordre quelconque $v_1, \dots, v_n$ et on les colore l'un après l'autre avec la plus petite couleur non déjà utilisée par ses voisins déjà colorés. À l'étape $i$, le sommet $v_i$ a au plus $\Delta$ voisins déjà colorés, donc au plus $\Delta$ couleurs interdites ; parmi les $\Delta + 1$ couleurs disponibles, il en reste au moins une. À la fin, deux sommets adjacents ont des couleurs différentes. $\square$
*Remarque.* Cette borne n'est pas toujours optimale : un arbre à $n \ge 2$ sommets a $\Delta$ pouvant être grand (une étoile a $\Delta = n-1$) mais $\chi = 2$. Elle est en revanche atteinte pour les graphes complets ($\chi(K_n) = n = \Delta + 1$) et pour les cycles impairs ($\chi(C_{2k+1}) = 3 = \Delta + 1$).

**C. Graphe complet $K_n$ : puissances explicites et marche aléatoire.** Notons $J$ la matrice carrée de taille $n$ dont tous les coefficients valent $1$. La matrice d'adjacence de $K_n$ est $M = J - I_n$, car tous les sommets sont reliés sauf à eux-mêmes. On a $J^2 = nJ$, et plus généralement $J^j = n^{j-1} J$ pour $j \ge 1$. Comme $J$ et $I_n$ commutent, la formule du binôme donne, pour $k \ge 1$ :
$$M^k = \sum_{j=0}^{k}\binom{k}{j} J^j (-1)^{k-j} I_n = (-1)^k I_n + \frac{(n-1)^k - (-1)^k}{n}\, J.$$
Vérification pour $k = 1$ : $(-1)I_n + \frac{(n-1)+1}{n}J = J - I_n = M$. Conséquences :
- Le nombre de chemins de longueur $k$ reliant un sommet $i$ à un sommet $j \ne i$ est $\frac{(n-1)^k - (-1)^k}{n}$ ; pour $k = 2$, il vaut $\frac{(n-1)^2 - 1}{n} = n - 2$ (on choisit un intermédiaire différent de $i$ et de $j$).
- Le nombre de chemins fermés de longueur $k$ partant d'un sommet $i$ (et y revenant) est $\frac{(n-1)^k + (n-1)(-1)^k}{n}$.
- Le nombre total de chemins de longueur $k$ partant d'un sommet fixé est la somme de sa ligne : $(n-1)^k$, ce qui est immédiat (à chaque pas, $n-1$ choix).
*Application à la marche aléatoire.* Sur $K_n$, la marche aléatoire simple a pour matrice de transition $A = \frac{1}{n-1}M$, et
$$A^k = \left(-\frac{1}{n-1}\right)^k I_n + \frac{1 - \left(-\frac{1}{n-1}\right)^k}{n}\, J.$$
L'état stable est la loi uniforme $U = \left(\frac1n\ \cdots\ \frac1n\right)$, et pour toute distribution initiale $P_0$ :
$$P_n = P_0 A^n = U + \left(-\frac{1}{n-1}\right)^n (P_0 - U).$$
La convergence est géométrique, de raison $\left|-\frac{1}{n-1}\right| = \frac{1}{n-1}$ : très rapide, avec des oscillations amorties (la valeur propre $-1/(n-1)$ est négative). Vérification pour $n = 3$ : on retrouve $A^k = \left(-\frac12\right)^k I_3 + \frac13\left(1 - \left(-\frac12\right)^k\right)J$, formule établie au paragraphe 6.

**D. Démonstration rigoureuse de la convergence (matrices primitives).** On dit qu'une matrice stochastique $A$ de taille $r$ est **primitive** s'il existe $k \ge 1$ tel que $B = A^k$ ait tous ses coefficients strictement positifs. Voici une preuve complète du théorème de convergence, qui ne demande que des outils élémentaires.
*Distance entre deux distributions.* Pour deux distributions $X = (x_1,\dots,x_r)$ et $Y = (y_1,\dots,y_r)$, on pose
$$\delta(X, Y) = \frac12 \sum_{i=1}^{r} |x_i - y_i| = \sum_{i=1}^{r} (x_i - y_i)_+,$$
où $z_+ = \max(z, 0)$. L'égalité des deux expressions vient de $\sum_i (x_i - y_i) = 1 - 1 = 0$. On a $0 \le \delta(X,Y) \le 1$, et $\delta(X,Y) = 0 \iff X = Y$.
*Lemme 1 (contraction).* Pour toute matrice stochastique $A$, $\delta(XA, YA) \le \delta(X, Y)$. *Preuve.* Pour chaque $j$, $(XA - YA)_j = \sum_i (x_i - y_i) a_{ij}$, donc, en prenant la partie positive et en utilisant $(u+v)_+ \le u_+ + v_+$ et $0 \le a_{ij} \le 1$ :
$$\delta(XA, YA) = \sum_j \big((XA - YA)_j\big)_+ \le \sum_j \sum_i (x_i - y_i)_+ a_{ij} = \sum_i (x_i - y_i)_+ \sum_j a_{ij} = \delta(X,Y).$$
*Lemme 2 (contraction stricte).* Si $B$ est stochastique et $b_{ij} \ge c > 0$ pour tous $i, j$, alors
$$\delta(XB, YB) \le (1 - rc)\,\delta(X,Y),$$
où $r$ est le nombre d'états. *Preuve.* Posons $d_i^+ = (x_i - y_i)_+$ et $d_i^- = (y_i - x_i)_+$, de sorte que $\sum_i d_i^+ = \sum_i d_i^- = \delta(X,Y)$ et $x_i - y_i = d_i^+ - d_i^-$. Pour chaque $j$ :
$$(XB - YB)_j = \sum_i d_i^+ b_{ij} - \sum_i d_i^- b_{ij} \le \sum_i d_i^+ b_{ij} - c\,\delta(X,Y).$$
Or chaque coefficient $b_{ij}$ vérifie $b_{ij} \le 1 - (r-1)c$, car les $r-1$ autres coefficients de la ligne $i$ sont au moins $c$ et la ligne somme à $1$. Donc $\sum_i d_i^+ b_{ij} \le \big(1-(r-1)c\big)\sum_i d_i^+ = \big(1-(r-1)c\big)\delta(X,Y)$, et finalement
$$(XB - YB)_j \le \big(1 - rc\big)\delta(X,Y) \qquad \text{pour tout } j.$$
Remarquons que $1 - rc \ge 0$, car $rc \le \sum_j b_{ij} = 1$. En sommant les parties positives sur $j$ on obtient le lemme. $\square$
*Théorème.* Si $A$ est primitive, avec $B = A^k$ de coefficients $\ge c > 0$, il existe une unique distribution stable $P_*$ pour $A$, et pour toute distribution initiale $P_0$, la suite $P_n = P_0 A^n$ converge vers $P_*$. De plus, en posant $\rho = 1 - rc \in [0, 1[$, on a $\delta(P_n, P_*) \le \rho^{\lfloor n/k \rfloor}$.
*Preuve.* **Unicité.** Si $P$ et $Q$ sont stables pour $A$, elles sont aussi fixes par $B = A^k$ : $PB = P$ et $QB = Q$. Le lemme 2 donne $\delta(P,Q) = \delta(PB,QB) \le \rho\,\delta(P,Q)$, d'où $\delta(P,Q) = 0$ et $P = Q$. **Existence.** La suite $(P_{mk})_{m \ge 0}$ vérifie, par le lemme 2, $\delta(P_{(m+1)k}, P_{mk}) \le \rho^m \delta(P_k, P_0)$. Donc, pour $m' > m$, $\delta(P_{m'k}, P_{mk}) \le \sum_{j=m}^{m'-1} \rho^j \delta(P_k,P_0) \le \frac{\rho^m}{1-\rho}\delta(P_k,P_0) \to 0$ : c'est une suite de Cauchy dans l'ensemble compact des distributions, elle converge donc vers une distribution $L$. Par continuité du produit matriciel, $LB = L$. De plus $(LA)B = L(AB) = L(BA) = (LB)A = LA$, car $A$ et $B = A^k$ commutent ; ainsi $LA$ est aussi fixée par $B$. Mais une matrice $B$ dont tous les coefficients sont $\ge c$ ne peut avoir qu'une seule distribution fixe (même argument que pour l'unicité, ou lemme 2 appliqué à $X = LA$ et $Y = L$). Donc $LA = L$ : $L$ est stable pour $A$, et $P_* = L$. **Convergence.** Pour tout $n = mk + s$ avec $0 \le s < k$ :
$$\delta(P_n, P_*) = \delta(P_{mk}A^s, P_* A^s) \le \delta(P_{mk}, P_*) \le \rho^m\,\delta(P_0, P_*) \le \rho^{\lfloor n/k \rfloor},$$
en utilisant le lemme 1 puis le lemme 2 (appliqué $m$ fois). Comme $\rho < 1$, on obtient la convergence. $\square$
*Interprétation.* La preuve montre que la convergence est **exponentielle** et indépendante de $P_0$ ; le nombre $\rho = 1 - rc$ est une borne pessimiste, la vitesse réelle étant gouvernée par les valeurs propres de $A$ de module maximal parmi celles strictement inférieures à $1$. Pour le triangle, on peut prendre $k = 2$, $B = A^2 = \frac14(J + I_3)$ : ses coefficients diagonaux valent $\frac12$ et les autres $\frac14$, donc $c = \frac14$, $r = 3$, $\rho = 1 - \frac34 = \frac14$, ce qui coïncide avec la vitesse réelle par deux étapes $\left|-\frac12\right|^2 = \frac14$. Pour $K_n$ ($n \ge 3$), prenons encore $k = 2$ : un chemin de longueur $2$ de $i$ à $i$ passe par l'un des $n-1$ autres sommets, chacun avec probabilité $\frac{1}{(n-1)^2}$, donc $(A^2)_{ii} = \frac{1}{n-1}$ ; un chemin de $i$ à $j \ne i$ passe par l'un des $n-2$ sommets autres que $i$ et $j$, donc $(A^2)_{ij} = \frac{n-2}{(n-1)^2}$. Le minimum est $c = \frac{n-2}{(n-1)^2}$, d'où $rc = \frac{n(n-2)}{(n-1)^2} < 1$ et $\rho = 1 - \frac{n(n-2)}{(n-1)^2} = \frac{1}{(n-1)^2}$, exactement la vitesse réelle par deux étapes. La formule explicite $P_n = U + \left(-\frac{1}{n-1}\right)^n(P_0 - U)$ donne d'ailleurs directement la convergence pour $K_n$.

**E. Matrices doublement stochastiques, équilibre détaillé et formule à deux états.**
*Définition.* Une matrice $A$ est **doublement stochastique** si $A$ et $A^{\mathsf{T}}$ sont stochastiques, c'est-à-dire si ses lignes **et** ses colonnes somment à $1$. La loi uniforme $U = \left(\frac1r\ \cdots\ \frac1r\right)$ est alors stable : pour tout $j$,
$$(UA)_j = \frac1r \sum_{i=1}^{r} a_{ij} = \frac1r \times 1 = \frac1r,$$
car la colonne $j$ somme à $1$. Si de plus $A$ est primitive, le théorème du D montre que **toute** distribution initiale converge vers la loi uniforme. C'est le cas de la marche aléatoire sur $K_n$ ou sur le cycle $C_n$. Une matrice de permutation, comme $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, est doublement stochastique mais pas primitive (elle est périodique).
*Équilibre détaillé.* Soit $\pi = (\pi_1,\dots,\pi_r)$ une distribution. On dit que la chaîne vérifie la condition d'**équilibre détaillé** (ou qu'elle est **réversible**) si
$$\pi_i\, a_{ij} = \pi_j\, a_{ji} \qquad \text{pour tous } i, j.$$
Alors $\pi$ est stable : pour tout $j$,
$$(\pi A)_j = \sum_{i=1}^{r} \pi_i a_{ij} = \sum_{i=1}^{r} \pi_j a_{ji} = \pi_j \sum_{i=1}^{r} a_{ji} = \pi_j \times 1 = \pi_j.$$
*Application à la marche aléatoire sur un graphe non orienté.* Si $G$ est un graphe non orienté sans sommet isolé, posons $\pi_i = \frac{\deg(i)}{2|E|}$. Pour une arête $i \sim j$ :
$$\pi_i a_{ij} = \frac{\deg(i)}{2|E|} \times \frac{1}{\deg(i)} = \frac{1}{2|E|} = \frac{\deg(j)}{2|E|} \times \frac{1}{\deg(j)} = \pi_j a_{ji},$$
et pour une non-arête les deux membres sont nuls. La distribution proportionnelle aux degrés est donc **toujours** stable (même si le graphe est déconnecté ou biparti) ; elle est l'unique état stable et attire toutes les distributions initiales lorsque le graphe est connexe et non biparti. *Exemple :* pour le chemin $P_4$ de sommets $1 - 2 - 3 - 4$, les degrés sont $1, 2, 2, 1$, de somme $6$, donc $\pi = \left(\frac16\ \frac13\ \frac13\ \frac16\right)$. On vérifie par exemple $\pi_1 a_{12} = \frac16 \times 1 = \frac16$ et $\pi_2 a_{21} = \frac13 \times \frac12 = \frac16$. Le graphe étant biparti, la marche ne converge pas depuis le sommet $1$, mais $\pi$ reste stable.
*Formule matricielle à deux états.* Pour $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ avec $a, b \in ]0,1[$, $a+b \ne 1$, posons $\lambda = 1 - a - b$, $\pi = \frac{b}{a+b}$ et
$$\Pi = \begin{pmatrix} \pi & 1-\pi \\ \pi & 1-\pi \end{pmatrix} = \frac{1}{a+b}\begin{pmatrix} b & a \\ b & a \end{pmatrix}.$$
Alors, pour tout $n \in \mathbb{N}$ :
$$A^n = \Pi + \lambda^n(A - \Pi).$$
*Preuve.* Les lignes de $\Pi$ sont égales à l'état stable $(\pi\ \ 1-\pi)$, donc $\Pi A = \Pi$ ; comme les lignes de $A$ somment à $1$, $A\Pi = \Pi$. De plus $A - \Pi = \frac{\lambda}{a+b}\begin{pmatrix} a & -a \\ -b & b \end{pmatrix}$ vérifie $(A - \Pi)^2 = \lambda(A - \Pi)$ (produit direct). On en déduit par récurrence : $A^1 = \Pi + \lambda(A - \Pi)$ ; si $A^n = \Pi + \lambda^n(A-\Pi)$, alors
$$A^{n+1} = A^n A = \Pi A + \lambda^n(A - \Pi)A = \Pi + \lambda^n(A^2 - \Pi A) = \Pi + \lambda^n\big((\Pi + \lambda(A-\Pi)) - \Pi\big) = \Pi + \lambda^{n+1}(A - \Pi).$$
En multipliant à droite par $P_0$, on retrouve $P_n = \begin{pmatrix} \pi & 1-\pi \end{pmatrix} + \lambda^n\big(P_0 - \begin{pmatrix} \pi & 1-\pi \end{pmatrix}\big)$, ce qui généralise la formule scalaire du paragraphe 6. *Exemple :* $A = \begin{pmatrix} 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}$ : $a = \frac12$, $b = \frac14$, $a+b = \frac34$, $\lambda = \frac14$, $\pi = \frac13$, et
$$A^2 = \begin{pmatrix} 1/3 & 2/3 \\ 1/3 & 2/3 \end{pmatrix} + \frac{1}{4}\begin{pmatrix} 1/6 & -1/6 \\ -1/12 & 1/12 \end{pmatrix} = \begin{pmatrix} 1/3 + 1/24 & 2/3 - 1/24 \\ 1/3 - 1/48 & 2/3 + 1/48 \end{pmatrix} = \begin{pmatrix} 3/8 & 5/8 \\ 5/16 & 11/16 \end{pmatrix},$$
ce que l'on vérifie en calculant directement $\begin{pmatrix} 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}^2$.

> **Conseil de travail niveau LLG.** Savoir refaire : la preuve du théorème des arbres ($n-1$ arêtes), la caractérisation des graphes bipartis par l'absence de cycle impair, la borne gloutonne $\chi \le \Delta + 1$, la formule des puissances de $K_n$ et la preuve de convergence par contraction $\delta(XA,YA) \le \delta(X,Y)$. Ce sont des exercices d'oral et de DS qui distinguent nettement les copies.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Graphes non orientés.**
- $G = (S, E)$ : sommets et arêtes ; ordre $= |S|$, taille $= |E|$.
- Degré $\deg(v)$ : nombre d'arêtes incidentes (une boucle compte deux fois) ; sommet isolé : degré $0$.
- $\sum_{v \in S} \deg(v) = 2|E|$ ; le nombre de sommets de degré impair est pair (lemme des poignées de main).
- Graphe complet $K_n$ : $\frac{n(n-1)}{2}$ arêtes, degré $n-1$. Cycle $C_n$ : $n$ arêtes, degré $2$. Chemin $P_n$ : $n-1$ arêtes.
- Chaîne de longueur $k$ : suite de $k$ arêtes consécutives ; cycle : chaîne fermée simple ; distance : longueur minimale d'une chaîne.
- Connexe : toute paire de sommets reliée par une chaîne. Graphe connexe à $n$ sommets : au moins $n-1$ arêtes.
- Arbre : connexe et sans cycle ; $n$ sommets $\iff n-1$ arêtes.

**Graphes orientés et matrice d'adjacence.**
- Arc $i \to j$ : origine $i$, extrémité $j$ ; $d^+(i)$ sortant, $d^-(j)$ entrant ; $\sum d^+ = \sum d^- =$ nombre total d'arcs.
- $M = (m_{ij})$, $m_{ij} =$ nombre d'arcs de $i$ vers $j$ ; somme de la ligne $i$ $= d^+(i)$ ; somme de la colonne $j$ $= d^-(j)$.
- Graphe non orienté : $M$ symétrique, diagonale nulle (graphe simple), somme de la ligne $i = \deg(i)$.
- Renverser tous les arcs : matrice $M^{\mathsf{T}}$.

**Chemins et puissances.**
- $\big(M^k\big)_{ij} =$ nombre de chemins de longueur $k$ de $i$ vers $j$ ; $\big(M^0\big)_{ij} = 1$ si $i = j$, $0$ sinon.
- Nombre de chemins de longueur $k$ partant de $i$ : somme de la ligne $i$ de $M^k$.
- Nombre total de chemins de longueur $k$ : somme de tous les coefficients de $M^k$.
- Chemins fermés de longueur $k$ : coefficients diagonaux de $M^k$ ; leur somme $= \operatorname{Tr}(M^k)$.
- Graphe pondéré : $(W^k)_{ij} =$ somme des poids des chemins de longueur $k$ de $i$ vers $j$ (poids d'un chemin $=$ produit des poids des arcs).

**Graphes probabilistes et chaînes de Markov.**
- Graphe probabiliste : arcs pondérés par des probabilités, somme des probabilités sortant de chaque sommet $= 1$.
- Matrice de transition $A = (a_{ij})$ : $a_{ij} \ge 0$, $\sum_j a_{ij} = 1$ (lignes de somme $1$) ; $a_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i)$.
- État probabiliste $P = (p_1\ \cdots\ p_r)$ : $p_i \ge 0$, $\sum_i p_i = 1$.
- $P_{n+1} = P_n A$, $P_n = P_0 A^n$ ; si $P_0 = E_i$, $P_n =$ ligne $i$ de $A^n$ : $\mathbb{P}(X_n = j \mid X_0 = i) = (A^n)_{ij}$.
- Chapman-Kolmogorov : $A^{n+m} = A^n A^m$.
- $A$ stochastique $\implies$ $A^k$ stochastique ; $P$ état probabiliste $\implies$ $PA$ état probabiliste.
- Propriété de Markov : le futur ne dépend que du présent, pas du passé.

**État stable et convergence.**
- $P$ stable $\iff PA = P$ et $\sum_i p_i = 1$ ; résoudre $r-1$ équations de $PA = P$ plus la normalisation.
- Deux états, $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$, $a, b \in ]0,1[$ : $\lambda = 1-a-b$, $\pi = \frac{b}{a+b}$,
$$p_n = \pi + \lambda^n(p_0 - \pi), \qquad P_n \longrightarrow \begin{pmatrix} \pi & 1-\pi \end{pmatrix}.$$
- Forme matricielle : $A^n = \Pi + \lambda^n(A - \Pi)$ avec $\Pi = \begin{pmatrix} \pi & 1-\pi \\ \pi & 1-\pi \end{pmatrix}$ ; vitesse de convergence $|\lambda|^n$.
- Si $A$ est primitive (il existe $k$ tel que $A^k$ n'ait aucun coefficient nul), $A$ a un unique état stable $P_*$ et $P_n \to P_*$ pour toute distribution initiale $P_0$.
- Marche aléatoire simple sur graphe non orienté : $a_{ij} = \frac{1}{\deg(i)}$ si $i \sim j$ ; état stable $\pi_i = \frac{\deg(i)}{2|E|}$ ; unique et attractif si le graphe est connexe et non biparti.
- Graphe $k$-régulier (ou matrice doublement stochastique) : la loi uniforme $\left(\frac1r\ \cdots\ \frac1r\right)$ est stable.
- Équilibre détaillé : $\pi_i a_{ij} = \pi_j a_{ji}$ pour tous $i, j$ $\implies$ $\pi$ est stable.
- Contre-exemple périodique : $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, état stable $\begin{pmatrix} 1/2 & 1/2 \end{pmatrix}$, mais $P_n$ alterne.

**Approfondissement.**
- Arbre à $n$ sommets : exactement $n-1$ arêtes ; un graphe connexe à $n$ sommets et $n-1$ arêtes est un arbre.
- Coloration : $\chi(K_n) = n$ ; $\chi(P_n) = 2$ ($n \ge 2$) ; $\chi(C_n) = 2$ si $n$ pair, $3$ si $n$ impair.
- Biparti $\iff$ 2-colorable $\iff$ aucun cycle impair.
- $\chi(G) \ge \omega(G)$ ; $\chi(G) \ge \frac{n}{\alpha(G)}$ ; $\chi(G) \le \Delta(G) + 1$.
- $K_n$ : $M = J - I_n$ et $M^k = (-1)^k I_n + \frac{(n-1)^k - (-1)^k}{n}J$ ; marche aléatoire : $A^k = \left(-\frac{1}{n-1}\right)^k I_n + \frac{1 - \left(-\frac{1}{n-1}\right)^k}{n}J$.
- Distance totale de variation : $\delta(X, Y) = \frac12\sum_i |x_i - y_i| = \sum_i (x_i - y_i)_+$ ; $\delta(XA, YA) \le \delta(X, Y)$ ; si $B$ a des coefficients $\ge c > 0$, $\delta(XB, YB) \le (1 - rc)\delta(X, Y)$.`,
      },
    ],
    methods: [
      {
        title: "Calculer le nombre d'arêtes ou de sommets d'un graphe",
        body: r`1. Identifier ce qui est donné : degrés, nombre d'arêtes ou structure (graphe complet, cycle, arbre).
2. Utiliser $\sum_v \deg(v) = 2|E|$ : le nombre d'arêtes vaut la moitié de la somme des degrés.
3. Contrôler la cohérence : la somme des degrés doit être paire (donc le nombre de degrés impairs doit être pair), et aucun degré ne peut dépasser $n - 1$ dans un graphe simple à $n$ sommets.
4. Pour un graphe complet $K_n$ : $|E| = \frac{n(n-1)}{2}$ ; pour un arbre : $|E| = n - 1$.

**Exemple.** Un graphe non orienté a six sommets de degrés $4, 3, 3, 2, 1, 1$. La somme vaut $4 + 3 + 3 + 2 + 1 + 1 = 14$, donc le nombre d'arêtes est $|E| = \frac{14}{2} = 7$. Le nombre de sommets de degré impair est $4$ (les sommets de degrés $3, 3, 1, 1$), ce qui est pair : la condition de parité est bien respectée. En revanche, la suite $4, 3, 3, 2, 1$ (somme $13$) est impossible, car la somme des degrés d'un graphe est toujours paire.`,
      },
      {
        title: "Dénombrer des chemins de longueur k avec M^k",
        body: r`1. Numéroter les sommets et écrire la matrice d'adjacence $M$ : $m_{ij} =$ nombre d'arcs de $i$ vers $j$.
2. Calculer $M^2, M^3, \dots$ jusqu'à $M^k$ par multiplications successives ; garder les produits intermédiaires pour limiter les erreurs.
3. Lire $(M^k)_{ij}$ pour le nombre de chemins de longueur $k$ de $i$ vers $j$ ; sommer la ligne $i$ pour tous les chemins partant de $i$.
4. Vérifier un coefficient en listant à la main les chemins correspondants, surtout si $k$ est petit.

**Exemple.** Graphe orienté d'arcs $1 \to 2$, $1 \to 3$, $2 \to 3$, $3 \to 1$, $3 \to 2$. Alors
$$M = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}, \quad M^2 = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 2 \end{pmatrix}, \quad M^3 = \begin{pmatrix} 1 & 2 & 2 \\ 0 & 1 & 2 \\ 2 & 2 & 1 \end{pmatrix}.$$
Le coefficient $(M^3)_{13} = 2$ : il y a deux chemins de longueur $3$ de $1$ vers $3$, à savoir $1 \to 3 \to 1 \to 3$ et $1 \to 3 \to 2 \to 3$. Le nombre de chemins de longueur $3$ partant de $1$ est la somme de la première ligne de $M^3$ : $1 + 2 + 2 = 5$. Contrôle par listage : les cinq chemins partant de $1$ sont $1 \to 2 \to 3 \to 1$, $1 \to 2 \to 3 \to 2$, $1 \to 3 \to 1 \to 2$, $1 \to 3 \to 1 \to 3$ et $1 \to 3 \to 2 \to 3$ ; ils arrivent respectivement en $1$ (un), en $2$ (deux) et en $3$ (deux), ce qui redonne la ligne $(1\ ;\ 2\ ;\ 2)$.`,
      },
      {
        title: "Construire la matrice de transition d'un graphe probabiliste",
        body: r`1. Numéroter les états et tracer (ou lire) les flèches sortant de chaque état avec leurs probabilités.
2. Remplir la ligne $i$ avec les probabilités des arcs allant de $i$ vers $j$ ; mettre $0$ en l'absence d'arc (y compris pour la diagonale si l'état change toujours).
3. Vérifier que chaque ligne somme exactement à $1$ et que tous les coefficients sont dans $[0, 1]$.
4. Pour un état initial certain $E_i$, l'état après une étape est simplement la ligne $i$ de la matrice.

**Exemple.** Un système a trois états $1, 2, 3$. Depuis $1$ : on va en $2$ avec probabilité $0{,}5$ et en $3$ avec $0{,}5$. Depuis $2$ : en $1$ avec $0{,}2$ et on reste en $2$ avec $0{,}8$. Depuis $3$ : en $1$ avec $0{,}3$ et on reste en $3$ avec $0{,}7$. La matrice de transition est
$$A = \begin{pmatrix} 0 & 0{,}5 & 0{,}5 \\ 0{,}2 & 0{,}8 & 0 \\ 0{,}3 & 0 & 0{,}7 \end{pmatrix}.$$
Contrôle des lignes : $0 + 0{,}5 + 0{,}5 = 1$, $0{,}2 + 0{,}8 + 0 = 1$, $0{,}3 + 0 + 0{,}7 = 1$. Si le système démarre en $1$, alors $P_1 = \begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix}$ : probabilité $0{,}5$ d'être en $2$ après une étape.`,
      },
      {
        title: "Calculer l'état probabiliste P_n de proche en proche",
        body: r`1. Écrire $P_0$ (distribution initiale) et $A$ (matrice de transition).
2. Calculer $P_{n+1} = P_n A$ en multipliant la matrice ligne par $A$ : à chaque étape, faire la somme des $p_i a_{ij}$ pour chaque colonne $j$.
3. Vérifier à chaque étape que les coefficients restent dans $[0, 1]$ et que leur somme vaut $1$.
4. Conclure en donnant la probabilité demandée (coordonnée correspondante de $P_n$).

**Exemple.** Avec la matrice $A$ de la méthode précédente et $P_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ :
$$P_1 = \begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix},$$
$$P_2 = 0{,}5 \times \begin{pmatrix} 0{,}2 & 0{,}8 & 0 \end{pmatrix} + 0{,}5 \times \begin{pmatrix} 0{,}3 & 0 & 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}25 & 0{,}4 & 0{,}35 \end{pmatrix},$$
$$P_3 = 0{,}25 \times \begin{pmatrix} 0 & 0{,}5 & 0{,}5 \end{pmatrix} + 0{,}4 \times \begin{pmatrix} 0{,}2 & 0{,}8 & 0 \end{pmatrix} + 0{,}35 \times \begin{pmatrix} 0{,}3 & 0 & 0{,}7 \end{pmatrix} = \begin{pmatrix} 0{,}185 & 0{,}445 & 0{,}37 \end{pmatrix}.$$
La probabilité d'être en $2$ après trois étapes vaut donc $0{,}445$. On vérifie $0{,}185 + 0{,}445 + 0{,}37 = 1$.`,
      },
      {
        title: "Déterminer l'état stable d'une chaîne à deux états",
        body: r`1. Écrire $P = \begin{pmatrix} p & 1-p \end{pmatrix}$ (deux états) et $A = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$.
2. Traduire $PA = P$ : la première coordonnée donne $p(1-a) + (1-p)b = p$, soit $p(a+b) = b$.
3. Résoudre : $p = \frac{b}{a+b}$, et vérifier que $p \in [0, 1]$.
4. Conclure $P_* = \begin{pmatrix} \frac{b}{a+b} & \frac{a}{a+b} \end{pmatrix}$ ; vérifier $P_* A = P_*$ et, si $0 < a, b < 1$, la convergence avec $p_n = \pi + (1-a-b)^n(p_0 - \pi)$.

**Exemple.** $A = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ : ici $a = 0{,}3$ et $b = 0{,}4$. L'équation $p(0{,}7) + (1-p)(0{,}4) = p$ donne $0{,}4 + 0{,}3p = p$, soit $0{,}7p = 0{,}4$ et $p = \frac47$. L'état stable est $P_* = \begin{pmatrix} \frac47 & \frac37 \end{pmatrix}$. Vérification : $\begin{pmatrix} \frac47 & \frac37 \end{pmatrix}A = \begin{pmatrix} \frac47 \times \frac{7}{10} + \frac37 \times \frac{4}{10} & \frac47 \times \frac{3}{10} + \frac37 \times \frac{6}{10} \end{pmatrix} = \begin{pmatrix} \frac{4}{10} + \frac{12}{70} & \frac{12}{70} + \frac{18}{70} \end{pmatrix} = \begin{pmatrix} \frac{40}{70} & \frac{30}{70} \end{pmatrix} = \begin{pmatrix} \frac47 & \frac37 \end{pmatrix}$. De plus $\lambda = 1 - 0{,}3 - 0{,}4 = 0{,}3$, donc la convergence est rapide et monotone.`,
      },
      {
        title: "Déterminer l'état stable d'une chaîne à r états",
        body: r`1. Écrire $P = \begin{pmatrix} p_1 & \cdots & p_r \end{pmatrix}$ et développer $PA = P$ coordonnée par coordonnée.
2. Ne garder que $r - 1$ équations de $PA = P$ (les plus simples) et ajouter la normalisation $p_1 + \cdots + p_r = 1$.
3. Résoudre le système, en gardant les fractions exactes, et vérifier que toutes les coordonnées sont dans $[0, 1]$.
4. Contrôler en calculant $P A$ et en vérifiant que l'on retrouve $P$ ; si la matrice est primitive, conclure que $P_n \to P$ pour toute distribution initiale.

**Exemple.** $A = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}2 & 0{,}5 & 0{,}3 \\ 0 & 0{,}1 & 0{,}9 \end{pmatrix}$, de lignes de somme $1$. Avec $P = \begin{pmatrix} p_1 & p_2 & p_3 \end{pmatrix}$, les première et troisième équations de $PA = P$ s'écrivent :
$$0{,}5p_1 + 0{,}2p_2 = p_1 \iff p_1 = 0{,}4p_2, \qquad 0{,}3p_2 + 0{,}9p_3 = p_3 \iff p_3 = 3p_2.$$
La normalisation donne $0{,}4p_2 + p_2 + 3p_2 = 4{,}4p_2 = 1$, donc $p_2 = \frac{5}{22}$, $p_1 = \frac{2}{22} = \frac1{11}$ et $p_3 = \frac{15}{22}$. L'état stable est $P = \begin{pmatrix} \frac1{11} & \frac{5}{22} & \frac{15}{22} \end{pmatrix}$. Vérification de la deuxième coordonnée : $0{,}5 \times \frac{2}{22} + 0{,}5 \times \frac{5}{22} + 0{,}1 \times \frac{15}{22} = \frac{1 + 2{,}5 + 1{,}5}{22} = \frac{5}{22}$, et la somme $\frac{2 + 5 + 15}{22} = 1$.`,
      },
      {
        title: "Résoudre un problème de marche aléatoire par analyse au premier pas",
        body: r`1. Identifier les états et écrire la matrice de transition (les états absorbants ont une ligne avec un $1$ sur la diagonale).
2. Introduire les inconnues $u_i$ : probabilité d'atteindre l'état cible avant tel autre état, en partant de $i$.
3. Écrire les conditions aux bords ($u = 1$ sur l'état cible, $u = 0$ sur l'état indésirable) et l'équation d'analyse au premier pas $u_i = \sum_j a_{ij} u_j$ pour chaque état intermédiaire.
4. Résoudre le système, vérifier que $0 \le u_i \le 1$ et que les valeurs aux bords sont respectées.

**Exemple.** Un mobile se déplace sur les positions $1, 2, 3, 4$ d'un chemin. Les positions $1$ et $4$ sont absorbantes. Depuis $2$ ou $3$, le mobile va à gauche ou à droite avec probabilité $\frac12$ chacune. Soit $u_i$ la probabilité d'atteindre $4$ avant $1$ en partant de $i$. On a $u_1 = 0$, $u_4 = 1$, et l'analyse au premier pas donne
$$u_2 = \frac12 u_1 + \frac12 u_3 = \frac12 u_3, \qquad u_3 = \frac12 u_2 + \frac12 u_4 = \frac12 u_2 + \frac12.$$
En substituant $u_2 = \frac12 u_3$ dans la seconde : $u_3 = \frac14 u_3 + \frac12$, donc $\frac34 u_3 = \frac12$, $u_3 = \frac23$, puis $u_2 = \frac13$. Ainsi, partant de $2$, la probabilité d'atteindre $4$ avant $1$ vaut $\frac13$ ; partant de $3$, elle vaut $\frac23$. On vérifie que $u_2 + u_3 = 1$, ce qui est normal par symétrie du chemin.`,
      },
    ],
  },
};
