import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'exercices supplémentaire — Expertes.
 * Chapitres : matrices et suites, graphes et chaînes de Markov.
 */
export const banqueExpertes3: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "exp-matrices": [
    {
      title: "Combinaison linéaire de deux matrices",
      prompt: r`On pose $A=\begin{pmatrix}3&-1\\2&5\end{pmatrix}$ et $B=\begin{pmatrix}1&4\\-3&2\end{pmatrix}$. Quelle est la matrice $2A-B$ ?`,
      type: "qcm",
      options: [
        r`$\begin{pmatrix}5&-6\\7&8\end{pmatrix}$`,
        r`$\begin{pmatrix}7&2\\1&12\end{pmatrix}$`,
        r`$\begin{pmatrix}1&-9\\8&1\end{pmatrix}$`,
        r`$\begin{pmatrix}4&3\\-1&7\end{pmatrix}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule séparément chaque coefficient : $(2A-B)_{ij}=2a_{ij}-b_{ij}$.`,
      solution: r`On commence par calculer $2A$ en multipliant chaque coefficient de $A$ par $2$ :
$$2A=\begin{pmatrix}6&-2\\4&10\end{pmatrix}.$$
On retranche ensuite $B$ terme à terme :
$$2A-B=\begin{pmatrix}6-1&-2-4\\4-(-3)&10-2\end{pmatrix}=\begin{pmatrix}5&-6\\7&8\end{pmatrix}.$$
Les autres options correspondent à d'autres combinaisons : $2A+B=\begin{pmatrix}7&2\\1&12\end{pmatrix}$, $A-2B=\begin{pmatrix}1&-9\\8&1\end{pmatrix}$ et $A+B=\begin{pmatrix}4&3\\-1&7\end{pmatrix}$.

**Réponse finale :** $2A-B=\begin{pmatrix}5&-6\\7&8\end{pmatrix}$.`,
      difficulty: 1,
      skills: ["Opérations matricielles", "Combinaison linéaire"],
    },
    {
      title: "Test d'inversibilité par le déterminant",
      prompt: r`La matrice $A=\begin{pmatrix}2&-1\\-6&3\end{pmatrix}$ est-elle inversible ? Répondre par « oui » ou « non ».`,
      type: "short",
      answer: { type: "short", accepted: ["non", "no"] },
      hint: r`Une matrice $2\times2$ est inversible si et seulement si son déterminant $ad-bc$ est non nul.`,
      solution: r`Pour $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, le déterminant vaut $\det A=ad-bc$. Ici :
$$\det A=2\times3-(-1)\times(-6)=6-6=0.$$
Le déterminant est nul, donc $A$ n'est pas inversible.

**Réponse finale :** non, la matrice $A$ n'est pas inversible.`,
      difficulty: 1,
      skills: ["Déterminant", "Inversibilité"],
    },
    {
      title: "Calcul d'un coefficient du produit AB",
      prompt: r`Soit $A=\begin{pmatrix}2&-1\\3&0\end{pmatrix}$ et $B=\begin{pmatrix}1&4\\-2&5\end{pmatrix}$. Quel est le coefficient situé en deuxième ligne et deuxième colonne de la matrice $AB$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 12, tolerance: 0 },
      hint: r`Le coefficient $(2,2)$ de $AB$ est le produit de la ligne 2 de $A$ par la colonne 2 de $B$.`,
      solution: r`La ligne 2 de $A$ est $(3\ \ 0)$ et la colonne 2 de $B$ est $\begin{pmatrix}4\\5\end{pmatrix}$. Ainsi
$$(AB)_{22}=3\times4+0\times5=12.$$
On peut vérifier le produit complet :
$$AB=\begin{pmatrix}2\times1+(-1)\times(-2)&2\times4+(-1)\times5\\3\times1+0\times(-2)&3\times4+0\times5\end{pmatrix}=\begin{pmatrix}4&3\\3&12\end{pmatrix}.$$

**Réponse finale :** $(AB)_{22}=12$.`,
      difficulty: 1,
      skills: ["Produit matriciel"],
    },
    {
      title: "Puissance et rotation d'un quart de tour",
      prompt: r`On pose $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Que vaut $A^{2026}$ ?`,
      type: "qcm",
      options: [
        r`$\begin{pmatrix}1&0\\0&1\end{pmatrix}$`,
        r`$\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$`,
        r`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$`,
        r`$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`Calcule $A^2$, $A^3$ et $A^4$, puis utilise la division euclidienne de $2026$ par $4$.`,
      solution: r`On calcule les premières puissances :
$$A^2=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I_2,$$
$$A^3=A^2A=-A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}, \qquad A^4=A^2\times A^2=(-I_2)^2=I_2.$$
Les puissances de $A$ se répètent donc avec la période $4$. Or $2026=4\times506+2$, donc
$$A^{2026}=(A^4)^{506}\times A^2=I_2\times(-I_2)=-I_2=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}.$$

**Réponse finale :** $A^{2026}=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$.`,
      difficulty: 2,
      skills: ["Puissances de matrices", "Périodicité"],
    },
    {
      title: "Propriétés des inverses et de la transposée",
      prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`Pour toutes matrices $A$ et $B$ telles que les produits soient définis, $(AB)^T=B^T A^T$.`,
        r`Pour toutes matrices carrées $A$ et $B$ de même taille, $AB=BA$.`,
        r`Si $A$ et $B$ sont inversibles, alors $AB$ l'est et $(AB)^{-1}=B^{-1}A^{-1}$.`,
        r`Si $A^2=0$, alors $A=0$.`,
        r`Pour tout réel $k$ et toute matrice inversible $A$, $(kA)^{-1}=kA^{-1}$.`,
      ],
      answer: { type: "multi", correct: [0, 2] },
      hint: r`Teste chaque affirmation ; pour montrer qu'une affirmation est fausse, un contre-exemple $2\times2$ suffit.`,
      solution: r`Examinons chaque proposition.

- Proposition 1 (vraie) : la transposée d'un produit renverse l'ordre, $(AB)^T=B^T A^T$.
- Proposition 2 (fausse) : le produit matriciel n'est pas commutatif. Par exemple, avec $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, on obtient $AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ tandis que $BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.
- Proposition 3 (vraie) : si $A$ et $B$ sont inversibles, alors
$$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I_2,$$
et de même $(B^{-1}A^{-1})(AB)=I_2$, donc $(AB)^{-1}=B^{-1}A^{-1}$.
- Proposition 4 (fausse) : la matrice $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ vérifie $N^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ alors que $N\ne0$.
- Proposition 5 (fausse) : pour $k=2$, $(2A)^{-1}=\frac12 A^{-1}$ et non $2A^{-1}$ ; pour $k=0$, la matrice $0\times A$ n'est pas inversible.

**Réponse finale :** seules les première et troisième propositions sont vraies.`,
      difficulty: 2,
      skills: ["Transposée", "Inverse", "Produit matriciel", "Contre-exemple"],
    },
    {
      title: "Lire un coefficient de l'inverse",
      prompt: r`Soit $A=\begin{pmatrix}4&3\\1&1\end{pmatrix}$. Cette matrice est inversible ; quel est le coefficient situé en première ligne, deuxième colonne de $A^{-1}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -3, tolerance: 0 },
      hint: r`Pour $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
      solution: r`On calcule d'abord le déterminant :
$$\det A=4\times1-3\times1=1.$$
Comme $\det A\ne0$, $A$ est inversible et
$$A^{-1}=\frac{1}{1}\begin{pmatrix}1&-3\\-1&4\end{pmatrix}=\begin{pmatrix}1&-3\\-1&4\end{pmatrix}.$$
Le coefficient en première ligne, deuxième colonne vaut donc $-3$. Vérification : $A\times A^{-1}=\begin{pmatrix}4\times1+3\times(-1)&4\times(-3)+3\times4\\1\times1+1\times(-1)&1\times(-3)+1\times4\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$.

**Réponse finale :** le coefficient $(1,2)$ de $A^{-1}$ vaut $-3$.`,
      difficulty: 1,
      skills: ["Inverse", "Déterminant"],
    },
    {
      title: "Résolution d'un système par la matrice inverse",
      prompt: r`On considère le système $\begin{cases}3x+2y=7\\5x+4y=13\end{cases}$. En l'écrivant sous la forme $AX=B$, le résoudre et donner la valeur de $x+y$.`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: r`$A=\begin{pmatrix}3&2\\5&4\end{pmatrix}$ a pour déterminant $3\times4-2\times5=2$ ; calcule $A^{-1}$ puis $X=A^{-1}B$.`,
      solution: r`Le système s'écrit $AX=B$ avec
$$A=\begin{pmatrix}3&2\\5&4\end{pmatrix}, \qquad X=\begin{pmatrix}x\\y\end{pmatrix}, \qquad B=\begin{pmatrix}7\\13\end{pmatrix}.$$
Le déterminant de $A$ vaut $\det A=3\times4-2\times5=12-10=2\ne0$, donc
$$A^{-1}=\frac12\begin{pmatrix}4&-2\\-5&3\end{pmatrix}=\begin{pmatrix}2&-1\\-\frac52&\frac32\end{pmatrix}.$$
Ainsi
$$X=A^{-1}B=\begin{pmatrix}2\times7-1\times13\\-\frac52\times7+\frac32\times13\end{pmatrix}=\begin{pmatrix}14-13\\\frac{-35+39}{2}\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}.$$
On vérifie : $3\times1+2\times2=7$ et $5\times1+4\times2=13$. Donc $x=1$, $y=2$ et $x+y=3$.

**Réponse finale :** $x+y=3$.`,
      difficulty: 2,
      skills: ["Système linéaire", "Matrice inverse", "Produit matriciel"],
    },
    {
      title: "Taille d'un produit matriciel",
      prompt: r`Soit $A$ une matrice de taille $2\times3$ et $B$ une matrice de taille $3\times4$. Quelle est la taille de la matrice $AB$ ? Répondre sous la forme « 2x4 » (nombre de lignes, puis nombre de colonnes).`,
      type: "short",
      answer: { type: "short", accepted: ["2x4", "2*4", "2 4", "2×4", "2 x 4"] },
      hint: r`Le produit $AB$ est défini si le nombre de colonnes de $A$ égale le nombre de lignes de $B$. Sa taille est alors (lignes de $A$) $\times$ (colonnes de $B$).`,
      solution: r`La matrice $A$ a $3$ colonnes et la matrice $B$ a $3$ lignes : le produit $AB$ est donc bien défini. Le nombre de lignes de $AB$ est le nombre de lignes de $A$, soit $2$, et le nombre de colonnes de $AB$ est le nombre de colonnes de $B$, soit $4$. Ainsi $AB$ est une matrice de taille $2\times4$.

**Réponse finale :** $AB$ est de taille $2\times4$.`,
      difficulty: 1,
      skills: ["Produit matriciel", "Dimensions"],
    },
    {
      title: "Itérer une matrice triangulaire",
      prompt: r`On pose $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Que vaut $A^8$ ?`,
      type: "qcm",
      options: [
        r`$\begin{pmatrix}1&16\\0&1\end{pmatrix}$`,
        r`$\begin{pmatrix}1&8\\0&1\end{pmatrix}$`,
        r`$\begin{pmatrix}8&16\\0&8\end{pmatrix}$`,
        r`$\begin{pmatrix}1&256\\0&1\end{pmatrix}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Calcule $A^2$ et $A^3$, conjecture une formule pour $A^n$, puis démontre-la par récurrence.`,
      solution: r`On écrit $A=I_2+B$ avec $B=\begin{pmatrix}0&2\\0&0\end{pmatrix}$. Or $B^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$, donc, comme $I_2$ et $B$ commutent, la formule du binôme donne pour tout $n\ge1$ :
$$A^n=(I_2+B)^n=I_2+nB=\begin{pmatrix}1&2n\\0&1\end{pmatrix}.$$
On peut aussi le vérifier par récurrence : $A^2=\begin{pmatrix}1&4\\0&1\end{pmatrix}$, $A^3=\begin{pmatrix}1&6\\0&1\end{pmatrix}$, et si $A^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$, alors $A^{n+1}=A^nA=\begin{pmatrix}1&2n+2\\0&1\end{pmatrix}$. Pour $n=8$, on obtient $A^8=\begin{pmatrix}1&16\\0&1\end{pmatrix}$.

**Réponse finale :** $A^8=\begin{pmatrix}1&16\\0&1\end{pmatrix}$.`,
      difficulty: 2,
      skills: ["Puissance de matrice", "Récurrence", "Binôme"],
    },
    {
      title: "Vrai ou faux sur les matrices carrées",
      prompt: r`Soit $A$ et $B$ des matrices carrées de taille $2\times2$ à coefficients réels. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`Si $A^2=I_2$, alors $A=I_2$ ou $A=-I_2$.`,
        r`Si $A^2=A$, alors $A$ est inversible ou $A=0$.`,
        r`Si $A^2=0$, alors $\det A=0$.`,
        r`Si $A$ est inversible, alors $A^2$ l'est aussi et $(A^2)^{-1}=(A^{-1})^2$.`,
        r`Pour toutes matrices $A$ et $B$, $(A+B)^2=A^2+2AB+B^2$.`,
      ],
      answer: { type: "multi", correct: [2, 3] },
      hint: r`Pour les affirmations fausses, cherche des contre-exemples simples ; pour les vraies, utilise les propriétés du déterminant et du produit matriciel.`,
      solution: r`Reprenons chaque affirmation.

- Affirmation 1 (fausse) : la matrice $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ vérifie $A^2=I_2$, mais $A\ne I_2$ et $A\ne-I_2$.
- Affirmation 2 (fausse) : $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ vérifie $A^2=A$, mais $\det A=0$ donc $A$ n'est pas inversible, et $A\ne0$.
- Affirmation 3 (vraie) : on sait que $\det(A^2)=(\det A)^2$. Si $A^2=0$, alors $\det(A^2)=0$, donc $(\det A)^2=0$ et $\det A=0$.
- Affirmation 4 (vraie) : si $A$ est inversible, $\det(A^2)=(\det A)^2\ne0$, donc $A^2$ est inversible. De plus
$$(A^2)(A^{-1})^2=AAA^{-1}A^{-1}=AIA^{-1}=AA^{-1}=I_2,$$
et de même $(A^{-1})^2A^2=I_2$, donc $(A^2)^{-1}=(A^{-1})^2$.
- Affirmation 5 (fausse) : en développant, $(A+B)^2=A^2+AB+BA+B^2$, qui diffère de $A^2+2AB+B^2$ lorsque $AB\ne BA$. Par exemple, avec $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, on a $(A+B)^2=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ alors que $A^2+2AB+B^2=\begin{pmatrix}1&2\\0&0\end{pmatrix}$.

**Réponse finale :** les affirmations 3 et 4 (troisième et quatrième) sont vraies.`,
      difficulty: 3,
      skills: ["Puissances de matrices", "Inverse", "Déterminant", "Contre-exemple"],
    },
    {
      title: "Système linéaire et produit des inconnues",
      prompt: r`On considère le système $\begin{cases}2x+3y=1\\5x-2y=12\end{cases}$. Le résoudre, puis donner la valeur du produit $xy$.`,
      type: "numeric",
      answer: { type: "numeric", value: -2, tolerance: 0 },
      hint: r`Écris $A=\begin{pmatrix}2&3\\5&-2\end{pmatrix}$, calcule son déterminant, puis $A^{-1}$ et $X=A^{-1}B$ avec $B=\begin{pmatrix}1\\12\end{pmatrix}$.`,
      solution: r`Le système s'écrit $AX=B$ avec
$$A=\begin{pmatrix}2&3\\5&-2\end{pmatrix}, \qquad B=\begin{pmatrix}1\\12\end{pmatrix}.$$
Le déterminant vaut $\det A=2\times(-2)-3\times5=-4-15=-19\ne0$, donc $A$ est inversible et
$$A^{-1}=\frac{1}{-19}\begin{pmatrix}-2&-3\\-5&2\end{pmatrix}=\frac{1}{19}\begin{pmatrix}2&3\\5&-2\end{pmatrix}.$$
On en déduit
$$X=A^{-1}B=\frac{1}{19}\begin{pmatrix}2\times1+3\times12\\5\times1-2\times12\end{pmatrix}=\frac{1}{19}\begin{pmatrix}38\\-19\end{pmatrix}=\begin{pmatrix}2\\-1\end{pmatrix}.$$
Ainsi $x=2$ et $y=-1$. Vérification : $2\times2+3\times(-1)=4-3=1$ et $5\times2-2\times(-1)=10+2=12$. Le produit vaut $xy=2\times(-1)=-2$.

**Réponse finale :** $x=2$, $y=-1$ et $xy=-2$.`,
      difficulty: 2,
      skills: ["Système linéaire", "Matrice inverse", "Déterminant"],
    },
    {
      title: "Somme des coefficients de A^4",
      prompt: r`On pose $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Quelle est la somme de tous les coefficients de la matrice $A^4$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 162, tolerance: 0 },
      hint: r`Calcule $A^2$, puis $A^4=(A^2)^2$. Autre méthode : chaque ligne de $A$ a pour somme $3$, donc chaque ligne de $A^n$ a pour somme $3^n$.`,
      solution: r`Première méthode : on calcule
$$A^2=\begin{pmatrix}2&1\\1&2\end{pmatrix}\begin{pmatrix}2&1\\1&2\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix},$$
puis
$$A^4=(A^2)^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}\begin{pmatrix}5&4\\4&5\end{pmatrix}=\begin{pmatrix}25+16&20+20\\20+20&16+25\end{pmatrix}=\begin{pmatrix}41&40\\40&41\end{pmatrix}.$$
La somme de tous les coefficients vaut $41+40+40+41=162$.

Deuxième méthode : la somme des coefficients de chaque ligne de $A$ vaut $3$. Plus généralement, si une matrice $M$ a toutes ses lignes de somme $s$, alors $M^n$ a toutes ses lignes de somme $s^n$ (on le montre par récurrence). Ici $s=3$, donc chaque ligne de $A^4$ a pour somme $3^4=81$, et la somme totale des coefficients vaut $2\times81=162$.

**Réponse finale :** la somme des coefficients de $A^4$ vaut $162$.`,
      difficulty: 3,
      skills: ["Puissances de matrices", "Somme des coefficients", "Récurrence"],
    },
    {
      title: "Suite couplée et expression de u_n",
      prompt: r`Deux suites $(u_n)$ et $(v_n)$ sont définies par $u_0=3$, $v_0=2$ et, pour tout entier naturel $n$,
$$\begin{cases}u_{n+1}=u_n+v_n\\v_{n+1}=2v_n.\end{cases}$$
Exprimer $u_n$ en fonction de $n$ pour tout entier naturel $n$. (Écrire l'expression avec la variable $n$, par exemple « 2^n ».)`,
      type: "expression",
      answer: { type: "expression", expected: "2^(n+1)+1", variable: "n" },
      hint: r`Écris le système sous la forme $U_{n+1}=AU_n$ avec $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$. Détermine d'abord $v_n$, puis utilise $u_{n+1}-u_n=v_n$.`,
      solution: r`En posant $U_n=\begin{pmatrix}u_n\\v_n\end{pmatrix}$, on a $U_{n+1}=AU_n$ avec $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$. La seconde ligne du système donne $v_{n+1}=2v_n$ : la suite $(v_n)$ est géométrique de raison $2$ et de premier terme $v_0=2$. Ainsi, pour tout $n\ge0$,
$$v_n=2\times2^n=2^{n+1}.$$
La première ligne donne alors
$$u_{n+1}-u_n=v_n=2^{n+1}.$$
On somme cette égalité pour $k$ allant de $0$ à $n-1$ :
$$u_n-u_0=\sum_{k=0}^{n-1}(u_{k+1}-u_k)=\sum_{k=0}^{n-1}2^{k+1}=2\times\frac{2^n-1}{2-1}=2^{n+1}-2.$$
Comme $u_0=3$, on obtient $u_n=3+2^{n+1}-2=2^{n+1}+1$.

Vérification : $u_0=2^1+1=3$ et $u_1=u_0+v_0=5=2^2+1$.

**Réponse finale :** $u_n=2^{n+1}+1$ pour tout $n\ge0$.`,
      difficulty: 2,
      skills: ["Suites et matrices", "Suite géométrique", "Somme de termes"],
    },
    {
      title: "Matrice nilpotente et puissance 10",
      prompt: r`On pose $A=\begin{pmatrix}3&1\\-4&-1\end{pmatrix}$. Montrer que $A-I_2$ est nilpotente (son carré est nul), puis calculer la somme de tous les coefficients de $A^{10}$.`,
      type: "numeric",
      answer: { type: "numeric", value: -28, tolerance: 0 },
      hint: r`Écris $A=I_2+N$ avec $N=A-I_2$, vérifie que $N^2=0$, puis développe $(I_2+N)^{10}$ avec la formule du binôme.`,
      solution: r`Posons $N=A-I_2=\begin{pmatrix}2&1\\-4&-2\end{pmatrix}$. On calcule
$$N^2=\begin{pmatrix}2&1\\-4&-2\end{pmatrix}\begin{pmatrix}2&1\\-4&-2\end{pmatrix}=\begin{pmatrix}4-4&2-2\\-8+8&-4+4\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$
Ainsi $A=I_2+N$ avec $N^2=0$. Comme $I_2$ et $N$ commutent, la formule du binôme donne, pour tout $n\ge1$,
$$A^n=(I_2+N)^n=I_2+nN+\binom n2N^2+\cdots=I_2+nN,$$
car tous les termes contenant $N^2$ sont nuls. Pour $n=10$ :
$$A^{10}=I_2+10N=\begin{pmatrix}1&0\\0&1\end{pmatrix}+\begin{pmatrix}20&10\\-40&-20\end{pmatrix}=\begin{pmatrix}21&10\\-40&-19\end{pmatrix}.$$
La somme de tous les coefficients vaut $21+10-40-19=-28$.

**Réponse finale :** la somme des coefficients de $A^{10}$ vaut $-28$.`,
      difficulty: 3,
      skills: ["Puissances de matrices", "Matrice nilpotente", "Binôme"],
    },
    {
      title: "Puissance 2026 d'une matrice",
      prompt: r`On pose $A=\begin{pmatrix}2&-1\\1&0\end{pmatrix}$. Que vaut $A^{2026}$ ?`,
      type: "qcm",
      options: [
        r`$\begin{pmatrix}2027&-2026\\2026&-2025\end{pmatrix}$`,
        r`$\begin{pmatrix}2027&-2026\\2026&-2027\end{pmatrix}$`,
        r`$\begin{pmatrix}2026&-2026\\2026&-2025\end{pmatrix}$`,
        r`$\begin{pmatrix}2027&2026\\-2026&-2025\end{pmatrix}$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Écris $A=I_2+N$ avec $N=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$ et vérifie que $N^2=0$.`,
      solution: r`Posons $N=A-I_2=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$. Alors
$$N^2=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}\begin{pmatrix}1&-1\\1&-1\end{pmatrix}=\begin{pmatrix}1-1&-1+1\\1-1&-1+1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$
On a donc $A=I_2+N$ avec $N^2=0$. Par la formule du binôme (valable car $I_2$ et $N$ commutent),
$$A^n=(I_2+N)^n=I_2+nN=\begin{pmatrix}1+n&-n\\n&1-n\end{pmatrix}.$$
Pour $n=2026$ :
$$A^{2026}=\begin{pmatrix}2027&-2026\\2026&-2025\end{pmatrix}.$$
Vérification pour $n=2$ : la formule donne $\begin{pmatrix}3&-2\\2&-1\end{pmatrix}$, et le calcul direct donne $A^2=\begin{pmatrix}4-1&-2\\2&-1\end{pmatrix}=\begin{pmatrix}3&-2\\2&-1\end{pmatrix}$.

**Réponse finale :** $A^{2026}=\begin{pmatrix}2027&-2026\\2026&-2025\end{pmatrix}$.`,
      difficulty: 3,
      skills: ["Puissances de matrices", "Binôme", "Matrice nilpotente"],
    },
  ],

  // -------------------------------------------------------------------------
  "exp-graphes-markov": [
    {
      title: "Degrés et nombre d'arêtes",
      prompt: r`Dans un graphe non orienté simple, quatre sommets ont pour degrés $3,3,3,3$ et deux autres sommets ont pour degrés $2,2$. Combien ce graphe possède-t-il d'arêtes ?`,
      type: "qcm",
      options: [r`$16$`, r`$10$`, r`$8$`, r`$7$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`La somme des degrés vaut deux fois le nombre d'arêtes, car chaque arête est comptée à ses deux extrémités.`,
      solution: r`La somme des degrés des sommets vaut
$$3+3+3+3+2+2=16.$$
Chaque arête reliant deux sommets est comptée deux fois dans cette somme (une fois à chacune de ses extrémités). Si le graphe possède $E$ arêtes, alors $2E=16$, donc $E=8$. (Le graphe est bien réalisable : par exemple, un graphe à $6$ sommets dont les degrés sont ceux indiqués.)

**Réponse finale :** le graphe possède $8$ arêtes.`,
      difficulty: 1,
      skills: ["Degrés", "Graphes non orientés"],
    },
    {
      title: "Compter les arcs d'un graphe orienté",
      prompt: r`Un graphe orienté possède $5$ sommets et $12$ arcs (il n'y a pas d'arcs multiples). Quelle est la somme de tous les coefficients de sa matrice d'adjacence ? Répondre par un nombre entier.`,
      type: "short",
      answer: { type: "short", accepted: ["12", "douze"] },
      hint: r`Le coefficient $m_{ij}$ de la matrice d'adjacence est le nombre d'arcs allant du sommet $i$ vers le sommet $j$.`,
      solution: r`Dans la matrice d'adjacence $M$, le coefficient $m_{ij}$ compte les arcs qui partent du sommet $i$ et arrivent au sommet $j$. Comme il n'y a pas d'arcs multiples, chaque arc contribue pour exactement $1$ au coefficient $m_{ij}$ qui lui correspond. La somme de tous les coefficients de $M$ est donc égale au nombre total d'arcs du graphe, soit $12$. Le nombre de sommets ($5$) ne change pas ce total.

**Réponse finale :** la somme des coefficients de la matrice d'adjacence vaut $12$.`,
      difficulty: 1,
      skills: ["Matrice d'adjacence", "Graphes orientés"],
    },
    {
      title: "Lire une probabilité de transition",
      prompt: r`Une chaîne de Markov à deux états a pour matrice de transition $P=\begin{pmatrix}0{,}7&0{,}3\\0{,}25&0{,}75\end{pmatrix}$ (ligne $i$, colonne $j$ : probabilité d'aller de l'état $i$ vers l'état $j$). Quelle est la probabilité de rester dans l'état $2$ sachant qu'on est dans l'état $2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.75, tolerance: 0.001 },
      hint: r`Cette probabilité se lit au coefficient de la ligne $2$ et de la colonne $2$ de la matrice.`,
      solution: r`Le coefficient $p_{22}$ est la probabilité de passer de l'état $2$ à l'état $2$, c'est-à-dire de rester dans l'état $2$ sachant qu'on y est. Ici $p_{22}=0{,}75$. On vérifie que la deuxième ligne est bien une loi de probabilité : $0{,}25+0{,}75=1$.

**Réponse finale :** la probabilité de rester dans l'état $2$ vaut $0{,}75$.`,
      difficulty: 1,
      skills: ["Matrice de transition", "Chaîne de Markov"],
    },
    {
      title: "Évolution sur deux pas d'une chaîne de Markov",
      prompt: r`Une chaîne de Markov à deux états a pour matrice de transition $A=\begin{pmatrix}0{,}6&0{,}4\\0{,}3&0{,}7\end{pmatrix}$. L'état probabiliste initial est $P_0=(1\ \ 0)$. Quelle est la probabilité d'être dans l'état $2$ après deux étapes ?`,
      type: "qcm",
      options: [r`$0{,}4$`, r`$0{,}52$`, r`$0{,}61$`, r`$0{,}48$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`Calcule d'abord $P_1=P_0A$, puis $P_2=P_1A$ ; ou bien calcule $A^2$ et lis le coefficient $(1,2)$.`,
      solution: r`On calcule d'abord l'état probabiliste après une étape :
$$P_1=P_0A=(1\ \ 0)\begin{pmatrix}0{,}6&0{,}4\\0{,}3&0{,}7\end{pmatrix}=(0{,}6\ \ 0{,}4).$$
Puis, après une deuxième étape :
$$P_2=P_1A=(0{,}6\ \ 0{,}4)\begin{pmatrix}0{,}6&0{,}4\\0{,}3&0{,}7\end{pmatrix}=\bigl(0{,}6\times0{,}6+0{,}4\times0{,}3\ \ ;\ \ 0{,}6\times0{,}4+0{,}4\times0{,}7\bigr).$$
Ainsi $P_2=(0{,}36+0{,}12\ \ ;\ \ 0{,}24+0{,}28)=(0{,}48\ \ 0{,}52)$. La probabilité d'être dans l'état $2$ après deux étapes vaut donc $0{,}52$. On pouvait aussi calculer $A^2=\begin{pmatrix}0{,}48&0{,}52\\0{,}39&0{,}61\end{pmatrix}$ et lire le coefficient $(1,2)$.

**Réponse finale :** la probabilité d'être dans l'état $2$ après deux étapes est $0{,}52$.`,
      difficulty: 2,
      skills: ["Chaîne de Markov", "Matrice de transition", "État probabiliste"],
    },
    {
      title: "Propriétés des graphes et des chaînes de Markov",
      prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`Dans un graphe non orienté, la somme des degrés de tous les sommets est égale au double du nombre d'arêtes.`,
        r`Dans la matrice de transition d'une chaîne de Markov, la somme des coefficients de chaque ligne vaut $1$.`,
        r`Si $P_0$ est l'état probabiliste initial (écrit en ligne) et $A$ la matrice de transition, alors $P_n=A^nP_0$.`,
        r`Si $M$ est la matrice d'adjacence d'un graphe orienté, le coefficient $(M^2)_{ij}$ est le nombre de chemins de longueur $2$ allant du sommet $i$ vers le sommet $j$.`,
        r`Toute chaîne de Markov possède un unique état stable.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Relis les définitions du cours : degré, matrice de transition, matrice d'adjacence et état stable. Attention à l'ordre des produits matriciels.`,
      solution: r`Examinons chaque proposition.

- Proposition 1 (vraie) : chaque arête possède deux extrémités et est donc comptée deux fois dans la somme des degrés.
- Proposition 2 (vraie) : la ligne $i$ de la matrice de transition donne les probabilités de tous les états accessibles depuis l'état $i$ ; leur somme vaut $1$.
- Proposition 3 (fausse) : l'état probabiliste est une matrice ligne et on multiplie à droite par $A$. On a donc $P_{n+1}=P_nA$ et, par récurrence, $P_n=P_0A^n$ (et non $A^nP_0$ ; en général $P_0A^n\ne A^nP_0$).
- Proposition 4 (vraie) : $(M^2)_{ij}=\sum_k m_{ik}m_{kj}$ ; chaque terme $m_{ik}m_{kj}$ compte les chemins $i\to k\to j$, et la somme sur $k$ compte donc tous les chemins de longueur $2$ de $i$ vers $j$.
- Proposition 5 (fausse) : avec la matrice de transition $A=I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}$, tout état probabiliste $(p\ \ 1-p)$ vérifie $(p\ \ 1-p)A=(p\ \ 1-p)$. Il y a donc une infinité d'états stables.

**Réponse finale :** les première, deuxième et quatrième propositions sont vraies.`,
      difficulty: 2,
      skills: ["Graphes", "Chaînes de Markov", "Matrice d'adjacence", "État stable"],
    },
    {
      title: "Chemins de longueur 2 dans un graphe complet orienté",
      prompt: r`Un graphe orienté complet à $3$ sommets (un arc dans chaque sens entre deux sommets distincts, pas de boucle) a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. Combien y a-t-il de chemins de longueur $2$ allant du sommet $1$ au sommet $1$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: r`Le nombre cherché est le coefficient $(M^2)_{11}=\sum_{k=1}^{3}m_{1k}m_{k1}$ ; on peut aussi compter les chemins $1\to k\to1$.`,
      solution: r`Le nombre de chemins de longueur $2$ allant de $1$ vers $1$ est le coefficient $(M^2)_{11}$. Or
$$(M^2)_{11}=m_{11}m_{11}+m_{12}m_{21}+m_{13}m_{31}=0\times0+1\times1+1\times1=2.$$
Concrètement, les deux chemins sont $1\to2\to1$ et $1\to3\to1$. (On peut vérifier que $M^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.)

**Réponse finale :** il y a $2$ chemins de longueur $2$ du sommet $1$ au sommet $1$.`,
      difficulty: 1,
      skills: ["Matrice d'adjacence", "Chemins", "Puissance de matrice"],
    },
    {
      title: "Distribution stationnaire d'une matrice stochastique",
      prompt: r`Une chaîne de Markov à deux états a pour matrice de transition $A=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$. Quelle est sa distribution stationnaire $\pi=(\pi_1\ \ \pi_2)$ ?`,
      type: "qcm",
      options: [
        r`$\left(\frac57\ \ \frac27\right)$`,
        r`$\left(\frac12\ \ \frac12\right)$`,
        r`$\left(\frac27\ \ \frac57\right)$`,
        r`$\left(\frac15\ \ \frac45\right)$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`Écris $\pi=(p\ \ 1-p)$ et résous l'équation $\pi A=\pi$.`,
      solution: r`Posons $\pi=(p\ \ 1-p)$ avec $0\le p\le1$. La première composante de $\pi A$ vaut
$$p\times0{,}5+(1-p)\times0{,}2=0{,}5p+0{,}2-0{,}2p=0{,}3p+0{,}2.$$
L'égalité $\pi A=\pi$ donne donc $0{,}3p+0{,}2=p$, soit $0{,}2=0{,}7p$, d'où $p=\frac{0{,}2}{0{,}7}=\frac27$. Ainsi $\pi_1=\frac27$ et $\pi_2=1-\frac27=\frac57$. Vérification avec la deuxième composante : $\frac27\times0{,}5+\frac57\times0{,}8=\frac17+\frac47=\frac57=\pi_2$.

**Réponse finale :** $\pi=\left(\frac27\ \ \frac57\right)$.`,
      difficulty: 2,
      skills: ["État stable", "Chaîne de Markov", "Système linéaire"],
    },
    {
      title: "Composantes connexes d'un graphe",
      prompt: r`On considère le graphe non orienté dont les sommets sont $1,2,3,4,5,6$ et dont les arêtes sont $1-2$, $2-3$ et $4-5$. Combien ce graphe possède-t-il de composantes connexes ? Répondre par un nombre entier.`,
      type: "short",
      answer: { type: "short", accepted: ["3", "trois"] },
      hint: r`Deux sommets sont dans la même composante connexe s'il existe une chaîne qui les relie. Un sommet isolé forme à lui seul une composante.`,
      solution: r`On regroupe les sommets reliés par des chaînes :
- les sommets $1$, $2$ et $3$ sont reliés par $1-2-3$, ils forment une première composante connexe ;
- les sommets $4$ et $5$ sont reliés par l'arête $4-5$, ils forment une deuxième composante connexe ;
- le sommet $6$ n'est relié à aucun autre sommet : il est isolé et forme une troisième composante connexe.

Il y a donc $3$ composantes connexes. Le graphe n'est pas connexe.

**Réponse finale :** le graphe possède $3$ composantes connexes.`,
      difficulty: 1,
      skills: ["Connexité", "Graphes non orientés"],
    },
    {
      title: "Distribution après deux transitions",
      prompt: r`Une chaîne de Markov à deux états $1$ et $2$ a pour matrice de transition $A=\begin{pmatrix}0{,}7&0{,}3\\0{,}4&0{,}6\end{pmatrix}$. L'état probabiliste initial est $P_0=(0{,}2\ \ 0{,}8)$. Quelle est la probabilité d'être dans l'état $1$ après deux transitions ? (Donner la valeur exacte ou un arrondi à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.538, tolerance: 0.001 },
      hint: r`Calcule $A^2$ puis $P_2=P_0A^2$, ou bien calcule successivement $P_1=P_0A$ et $P_2=P_1A$.`,
      solution: r`Calculons d'abord la matrice $A^2$ :
$$A^2=\begin{pmatrix}0{,}7&0{,}3\\0{,}4&0{,}6\end{pmatrix}\begin{pmatrix}0{,}7&0{,}3\\0{,}4&0{,}6\end{pmatrix}=\begin{pmatrix}0{,}49+0{,}12&0{,}21+0{,}18\\0{,}28+0{,}24&0{,}12+0{,}36\end{pmatrix}=\begin{pmatrix}0{,}61&0{,}39\\0{,}52&0{,}48\end{pmatrix}.$$
L'état probabiliste après deux transitions est alors
$$P_2=P_0A^2=(0{,}2\ \ 0{,}8)\begin{pmatrix}0{,}61&0{,}39\\0{,}52&0{,}48\end{pmatrix}=\bigl(0{,}2\times0{,}61+0{,}8\times0{,}52\ \ ;\ \ 0{,}2\times0{,}39+0{,}8\times0{,}48\bigr).$$
Ainsi $P_2=(0{,}122+0{,}416\ \ ;\ \ 0{,}078+0{,}384)=(0{,}538\ \ 0{,}462)$. La probabilité d'être dans l'état $1$ après deux transitions vaut $0{,}538$.

Vérification pas à pas : $P_1=P_0A=(0{,}2\times0{,}7+0{,}8\times0{,}4\ \ ;\ \ 0{,}2\times0{,}3+0{,}8\times0{,}6)=(0{,}46\ \ 0{,}54)$, puis la première composante de $P_2=P_1A$ est $0{,}46\times0{,}7+0{,}54\times0{,}4=0{,}322+0{,}216=0{,}538$.

**Réponse finale :** la probabilité d'être dans l'état $1$ après deux transitions est $0{,}538$.`,
      difficulty: 2,
      skills: ["Chaîne de Markov", "Matrice de transition", "Puissance de matrice"],
    },
    {
      title: "Vrai ou faux sur les chaînes de Markov",
      prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`,
      type: "multi",
      options: [
        r`Si $A$ est une matrice de transition, alors $A^2$ est aussi une matrice de transition.`,
        r`Si une matrice de transition $A$ de taille $2\times2$ n'a aucun coefficient nul, alors la suite des états probabilistes $(P_n)$ converge vers l'état stable quel que soit l'état initial $P_0$.`,
        r`Pour une chaîne de Markov d'état probabiliste $P_n$ et de matrice de transition $A$, on a $P_{n+1}=P_nA$.`,
        r`L'état stable $\pi$, écrit en ligne, vérifie $A\pi=\pi$.`,
        r`Le nombre de chemins de longueur $2$ allant du sommet $i$ au sommet $j$ est le coefficient $m_{ij}$ de la matrice d'adjacence $M$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 2] },
      hint: r`Vérifie chaque affirmation à l'aide des définitions du cours ; pour la convergence, rappelle-toi qu'une matrice de transition sans zéro sur une puissance assure la convergence vers l'état stable.`,
      solution: r`Examinons chaque affirmation.

- Affirmation 1 (vraie) : les coefficients de $A^2$ sont positifs ou nuls, et la somme de la ligne $i$ de $A^2$ vaut
$$\sum_j (A^2)_{ij}=\sum_j\sum_k a_{ik}a_{kj}=\sum_k a_{ik}\left(\sum_j a_{kj}\right)=\sum_k a_{ik}\times1=1.$$
Donc $A^2$ est une matrice de transition.
- Affirmation 2 (vraie) : si tous les coefficients de $A$ sont strictement positifs, alors $A^2$ aussi (somme de produits strictement positifs), donc $A$ n'a aucun zéro sur une puissance. Le cours assure alors que la suite $(P_n)$ converge vers l'état stable, indépendamment de $P_0$.
- Affirmation 3 (vraie) : c'est la relation de récurrence définissant l'évolution de l'état probabiliste : $P_{n+1}=P_nA$.
- Affirmation 4 (fausse) : $P_n$ et $\pi$ sont des matrices lignes ; la relation correcte est $\pi A=\pi$. L'écriture $A\pi=\pi$ correspondrait à une matrice colonne et n'est pas la bonne condition.
- Affirmation 5 (fausse) : $m_{ij}$ compte les arcs (chemins de longueur $1$) de $i$ vers $j$. Les chemins de longueur $2$ sont comptés par le coefficient $(M^2)_{ij}=\sum_k m_{ik}m_{kj}$.

**Réponse finale :** les trois premières affirmations sont vraies.`,
      difficulty: 3,
      skills: ["Chaînes de Markov", "Matrice de transition", "Matrice d'adjacence", "État stable"],
    },
    {
      title: "État stable d'une chaîne à trois états",
      prompt: r`Une chaîne de Markov à trois états a pour matrice de transition $A=\begin{pmatrix}0{,}4&0{,}4&0{,}2\\0{,}2&0{,}5&0{,}3\\0{,}1&0{,}3&0{,}6\end{pmatrix}$. Quelle est la probabilité de l'état $1$ dans l'état stable $\pi=(\pi_1\ \ \pi_2\ \ \pi_3)$ ? (Donner la valeur exacte ou un arrondi à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.2, tolerance: 0.001 },
      hint: r`Écris $\pi=(\pi_1\ \ \pi_2\ \ \pi_3)$ avec $\pi_1+\pi_2+\pi_3=1$, puis traduis $\pi A=\pi$. Les deux premières équations suffisent pour exprimer $\pi_2$ et $\pi_3$ en fonction de $\pi_1$.`,
      solution: r`Posons $\pi=(a\ \ b\ \ c)$ avec $a+b+c=1$. La condition $\pi A=\pi$ donne, composante par composante :
$$\begin{cases}0{,}4a+0{,}2b+0{,}1c=a\\0{,}4a+0{,}5b+0{,}3c=b\\0{,}2a+0{,}3b+0{,}6c=c.\end{cases}$$
La première équation donne $0{,}2b+0{,}1c=0{,}6a$, soit, en multipliant par $10$, $2b+c=6a$, d'où $c=6a-2b$.
La deuxième équation donne $0{,}4a-0{,}5b+0{,}3c=0$, soit $4a-5b+3c=0$ après multiplication par $10$. En remplaçant $c$ par $6a-2b$ :
$$4a-5b+3(6a-2b)=0 \iff 4a-5b+18a-6b=0 \iff 22a=11b \iff b=2a.$$
Alors $c=6a-2(2a)=2a$. La condition de somme donne $a+2a+2a=1$, donc $5a=1$ et $a=\frac15=0{,}2$. Ainsi $\pi=\left(\frac15\ \ \frac25\ \ \frac25\right)=(0{,}2\ \ 0{,}4\ \ 0{,}4)$.

Vérification avec la troisième composante : $0{,}2\times0{,}2+0{,}3\times0{,}4+0{,}6\times0{,}4=0{,}04+0{,}12+0{,}24=0{,}4=c$.

**Réponse finale :** $\pi_1=0{,}2$.`,
      difficulty: 3,
      skills: ["État stable", "Chaîne de Markov à trois états", "Système linéaire"],
    },
    {
      title: "Chemins de longueur 4 dans un graphe orienté",
      prompt: r`Un graphe orienté à trois sommets a pour matrice d'adjacence $M=\begin{pmatrix}0&1&1\\1&0&1\\0&1&0\end{pmatrix}$. Combien y a-t-il de chemins de longueur $4$ allant du sommet $2$ au sommet $2$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Calcule $M^2$, puis $M^4=(M^2)^2$ ; le nombre cherché est le coefficient $(M^4)_{22}$.`,
      solution: r`Le nombre de chemins de longueur $4$ de $2$ vers $2$ est le coefficient $(M^4)_{22}$. Calculons d'abord $M^2$ :
$$M^2=\begin{pmatrix}0&1&1\\1&0&1\\0&1&0\end{pmatrix}\begin{pmatrix}0&1&1\\1&0&1\\0&1&0\end{pmatrix}=\begin{pmatrix}1&1&1\\0&2&1\\1&0&1\end{pmatrix}.$$
En effet, par exemple, le coefficient $(1,1)$ vaut $0\times0+1\times1+1\times0=1$ et le coefficient $(2,2)$ vaut $1\times1+0\times0+1\times1=2$. Puis
$$M^4=(M^2)^2=\begin{pmatrix}1&1&1\\0&2&1\\1&0&1\end{pmatrix}\begin{pmatrix}1&1&1\\0&2&1\\1&0&1\end{pmatrix}=\begin{pmatrix}2&3&3\\1&4&3\\2&1&2\end{pmatrix}.$$
Le coefficient $(M^4)_{22}$ se calcule avec la ligne 2 $(0\ \ 2\ \ 1)$ et la colonne 2 $(1\ \ 2\ \ 0)$ de $M^2$ :
$$(M^4)_{22}=0\times1+2\times2+1\times0=4.$$
Il y a donc $4$ chemins de longueur $4$ du sommet $2$ au sommet $2$.

**Réponse finale :** il y a $4$ chemins de longueur $4$ allant du sommet $2$ au sommet $2$.`,
      difficulty: 3,
      skills: ["Matrice d'adjacence", "Puissance de matrice", "Chemins"],
    },
    {
      title: "Nombre de chemins de longueur 2n",
      prompt: r`Un graphe orienté à deux sommets a pour matrice d'adjacence $M=\begin{pmatrix}0&2\\1&0\end{pmatrix}$. Pour tout entier naturel $n$, exprimer le nombre de chemins de longueur $2n$ allant du sommet $1$ au sommet $1$ en fonction de $n$. (Écrire l'expression avec la variable $n$, par exemple « 2^n ».)`,
      type: "expression",
      answer: { type: "expression", expected: "2^n", variable: "n" },
      hint: r`Calcule $M^2$ : tu dois obtenir $M^2=2I_2$. En déduire $M^{2n}=(M^2)^n$.`,
      solution: r`On calcule
$$M^2=\begin{pmatrix}0&2\\1&0\end{pmatrix}\begin{pmatrix}0&2\\1&0\end{pmatrix}=\begin{pmatrix}0\times0+2\times1&0\times2+2\times0\\1\times0+0\times1&1\times2+0\times0\end{pmatrix}=\begin{pmatrix}2&0\\0&2\end{pmatrix}=2I_2.$$
Par conséquent, pour tout entier naturel $n$,
$$M^{2n}=(M^2)^n=(2I_2)^n=2^nI_2=\begin{pmatrix}2^n&0\\0&2^n\end{pmatrix}.$$
Le coefficient $(1,1)$ de $M^{2n}$ vaut donc $2^n$.

Interprétation combinatoire : en deux pas, pour revenir en $1$, il faut aller de $1$ vers $2$ (il y a $2$ arcs donc $2$ choix) puis de $2$ vers $1$ ($1$ seul arc). Chaque bloc de $2$ pas offre donc $2$ possibilités, et $n$ blocs donnent $2^n$ chemins. Pour $n=0$, on retrouve bien $2^0=1$ (le chemin de longueur $0$).

**Réponse finale :** le nombre de chemins de longueur $2n$ du sommet $1$ au sommet $1$ est $2^n$.`,
      difficulty: 2,
      skills: ["Matrice d'adjacence", "Puissance de matrice", "Dénombrement"],
    },
    {
      title: "Plus court chemin dans un graphe orienté pondéré",
      prompt: r`Un graphe orienté pondéré possède les arcs suivants (origine $\to$ destination : poids) : $A\to B:4$ ; $A\to C:2$ ; $C\to B:1$ ; $C\to D:6$ ; $B\to D:3$ ; $D\to E:2$ ; $C\to E:9$ ; $B\to E:10$. Quelle est la longueur du plus court chemin allant de $A$ à $E$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: r`Compare les chemins en partant de $A$ : le trajet $A\to C\to B$ est plus court que $A\to B$ ; calcule ensuite les longueurs cumulées jusqu'à $D$ puis $E$.`,
      solution: r`On cherche la plus petite longueur totale parmi tous les chemins de $A$ à $E$.

- Depuis $A$, deux départs sont possibles : $A\to B$ (longueur $4$) et $A\to C$ (longueur $2$).
- Pour atteindre $B$, le chemin $A\to C\to B$ a pour longueur $2+1=3$, plus courte que $A\to B$ ($4$). La meilleure longueur pour atteindre $B$ est donc $3$.
- Pour atteindre $D$, on peut passer par $B$ : $A\to C\to B\to D$ a pour longueur $3+3=6$, ou par $C$ directement : $A\to C\to D$ a pour longueur $2+6=8$. La meilleure longueur pour atteindre $D$ est donc $6$.
- Pour atteindre $E$ :
  - par $C$ directement : $A\to C\to E$ : $2+9=11$ ;
  - par $B$ directement : $A\to C\to B\to E$ : $3+10=13$ ;
  - par $D$ : $A\to C\to B\to D\to E$ : $6+2=8$.

Les autres chemins (comme $A\to B\to D\to E$, de longueur $4+3+2=9$) sont plus longs. La longueur minimale est donc $8$, atteinte par le chemin $A\to C\to B\to D\to E$.

**Réponse finale :** la longueur du plus court chemin de $A$ à $E$ est $8$.`,
      difficulty: 2,
      skills: ["Graphe orienté pondéré", "Plus court chemin", "Distances"],
    },
    {
      title: "Nombre chromatique d'une roue",
      prompt: r`On considère le graphe non orienté formé d'un cycle de longueur $5$ (sommets $v_1,v_2,v_3,v_4,v_5$ reliés en cycle) et d'un sommet central $c$ relié à chacun des cinq sommets du cycle. Quel est le nombre chromatique de ce graphe, c'est-à-dire le nombre minimal de couleurs permettant de colorier les sommets de sorte que deux sommets adjacents aient des couleurs différentes ?`,
      type: "qcm",
      options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`],
      answer: { type: "qcm", correct: [2] },
      hint: r`Le cycle de longueur $5$ est impair : il faut déjà $3$ couleurs pour ses sommets. Le sommet central est adjacent à tous les sommets du cycle.`,
      solution: r`Le cycle $v_1v_2v_3v_4v_5v_1$ est de longueur $5$, qui est impair. Un cycle impair ne peut pas être colorié avec $2$ couleurs (en alternant deux couleurs le long du cycle, on retrouve la même couleur sur $v_5$ et $v_1$, qui sont adjacents). Il faut donc au moins $3$ couleurs pour le cycle. Trois couleurs suffisent pour le cycle : par exemple $v_1$ et $v_3$ en couleur $1$, $v_2$ et $v_4$ en couleur $2$, $v_5$ en couleur $3$.

Le sommet central $c$ est adjacent à chacun des cinq sommets du cycle. Dans tout coloriage du cycle, au moins $3$ couleurs sont utilisées (sinon on colorierait le cycle avec $2$ couleurs), donc $c$ doit recevoir une couleur différente de ces $3$ couleurs : il faut une quatrième couleur. Ainsi le nombre chromatique est au moins $4$.

Un coloriage à $4$ couleurs existe : $v_1,v_3$ en couleur $1$ ; $v_2,v_4$ en couleur $2$ ; $v_5$ en couleur $3$ ; $c$ en couleur $4$. On vérifie que deux sommets adjacents ont toujours des couleurs différentes. Le nombre chromatique vaut donc $4$.

**Réponse finale :** le nombre chromatique de ce graphe est $4$.`,
      difficulty: 3,
      skills: ["Coloration", "Nombre chromatique", "Graphes non orientés"],
    },
  ],
};
