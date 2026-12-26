const r = String.raw;

/**
 * Corrigés détaillés — chapitre `exp-matrices` (Matrices et suites).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "exp-matrices-ex1": r`
**Étape 1 — Identifier les matrices et la formule du coefficient.**

On donne $A=\begin{pmatrix}1&2\\ 3&4\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, deux matrices carrées de taille $2\times2$. Pour deux matrices $2\times2$, le coefficient de la ligne $i$ et de la colonne $j$ du produit $AB$ vaut
$$(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}.$$
Ici on cherche $i=1$ et $j=1$.

**Étape 2 — Calculer le coefficient demandé.**

La ligne 1 de $A$ est $(1\ \ 2)$ et la colonne 1 de $B$ est $\begin{pmatrix}0\\ 1\end{pmatrix}$. On forme donc le produit ligne par colonne :
$$(AB)_{11}=1\times 0+2\times 1=0+2=2.$$

**Étape 3 — Vérifier par le produit complet.**

En calculant les quatre coefficients de la même façon :
$$AB=\begin{pmatrix}1\times 0+2\times 1&1\times 1+2\times 0\\ 3\times 0+4\times 1&3\times 1+4\times 0\end{pmatrix}=\begin{pmatrix}2&1\\ 4&3\end{pmatrix}.$$
On lit bien $(AB)_{11}=2$, ce qui confirme le calcul direct.

> **Conclusion.** Le coefficient $(AB)_{11}$ vaut $\boxed{2}$.
`,
  "exp-matrices-ex2": r`
**Étape 1 — Calculer le déterminant de $A$.**

Pour $A=\begin{pmatrix}2&1\\ 5&3\end{pmatrix}$, le déterminant est $\det A=ad-bc$ avec $a=2$, $b=1$, $c=5$ et $d=3$ :
$$\det A=2\times 3-1\times 5=6-5=1.$$
Comme $\det A=1\ne0$, la matrice $A$ est bien inversible.

**Étape 2 — Appliquer la formule de l'inverse.**

Pour une matrice $2\times2$ de déterminant non nul,
$$A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\ -c&a\end{pmatrix}.$$
On échange les coefficients diagonaux, on change le signe des deux autres, puis on divise par $\det A=1$ :
$$A^{-1}=\frac{1}{1}\begin{pmatrix}3&-1\\ -5&2\end{pmatrix}=\begin{pmatrix}3&-1\\ -5&2\end{pmatrix}.$$

**Étape 3 — Sommer les coefficients et vérifier.**

La somme des quatre coefficients de $A^{-1}$ vaut
$$3+(-1)+(-5)+2=3-1-5+2=-1.$$
Contrôle : $A\times A^{-1}=\begin{pmatrix}2\times 3+1\times(-5)&2\times(-1)+1\times 2\\ 5\times 3+3\times(-5)&5\times(-1)+3\times 2\end{pmatrix}=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}=I_2$, donc l'inverse trouvé est correct.

> **Conclusion.** La somme des coefficients de $A^{-1}$ vaut $\boxed{-1}$.
`,
  "exp-matrices-ex3": r`
**Étape 1 — Décomposer $A$ en somme de l'identité et d'une matrice nilpotente.**

On a $A=\begin{pmatrix}1&1\\ 0&1\end{pmatrix}=I_2+B$ avec $B=\begin{pmatrix}0&1\\ 0&0\end{pmatrix}$. Or
$$B^2=\begin{pmatrix}0&1\\ 0&0\end{pmatrix}\begin{pmatrix}0&1\\ 0&0\end{pmatrix}=\begin{pmatrix}0&0\\ 0&0\end{pmatrix}.$$
Toutes les puissances de $B$ égales ou supérieures à $2$ sont donc nulles.

**Étape 2 — Appliquer la formule du binôme.**

La matrice $I_2$ commute avec $B$ (car $I_2B=BI_2=B$). La formule du binôme s'applique donc pour tout entier $n\ge1$ :
$$A^n=(I_2+B)^n=I_2+nB+\binom{n}{2}B^2+\cdots+B^n=I_2+nB.$$
Ainsi
$$A^n=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}+\begin{pmatrix}0&n\\ 0&0\end{pmatrix}=\begin{pmatrix}1&n\\ 0&1\end{pmatrix}.$$

**Étape 3 — Remplacer $n$ par $10$ et vérifier.**

Pour $n=10$, on obtient $A^{10}=\begin{pmatrix}1&10\\ 0&1\end{pmatrix}$. Le coefficient situé ligne 1, colonne 2 est donc $10$. On vérifie sur les premières puissances : $A^2=\begin{pmatrix}1&2\\ 0&1\end{pmatrix}$ et $A^3=A^2A=\begin{pmatrix}1&3\\ 0&1\end{pmatrix}$, ce qui est cohérent avec la formule $A^n=\begin{pmatrix}1&n\\ 0&1\end{pmatrix}$.

> **Conclusion.** Le coefficient $(A^{10})_{12}$ vaut $\boxed{10}$.
`,
  "exp-matrices-ex4": r`
**Étape 1 — Déterminer la suite $(v_n)$.**

D'après l'énoncé, $v_0=1$ et $v_{n+1}=v_n$ pour tout entier naturel $n$. La suite $(v_n)$ est donc constante : par récurrence, $v_n=v_0=1$ pour tout $n\ge0$.

**Étape 2 — Reconnaître la nature de la suite $(u_n)$.**

La première relation devient alors, pour tout entier naturel $n$ :
$$u_{n+1}=u_n+v_n=u_n+1,\qquad\text{soit}\qquad u_{n+1}-u_n=1.$$
La différence entre deux termes consécutifs est constante : la suite $(u_n)$ est arithmétique de raison $r=1$ et de premier terme $u_0=1$.

**Étape 3 — Exprimer $u_n$ en fonction de $n$.**

Pour une suite arithmétique de premier terme $u_0$ et de raison $r$, on a $u_n=u_0+n r$ pour tout $n\ge0$. Ici
$$u_n=1+n\times1=n+1.$$
Vérification : $u_0=0+1=1$, $u_1=1+1=2$ et la relation donne bien $u_1=u_0+v_0=1+1=2$ ; de même $u_2=2+1=3=u_1+1$.

> **Conclusion.** Pour tout entier naturel $n$, on a $u_n=\boxed{n+1}$.
`,
  "exp-matrices-ex5": r`
**Étape 1 — Traduire la question en termes de puissances.**

Le nombre de chemins de longueur $3$ allant du sommet $1$ au sommet $1$ est le coefficient $(M^3)_{11}$ de la matrice d'adjacence $M$ à la puissance $3$. Commençons par calculer $M^2$ :
$$M^2=\begin{pmatrix}0&1\\ 1&1\end{pmatrix}\begin{pmatrix}0&1\\ 1&1\end{pmatrix}=\begin{pmatrix}0\times0+1\times1&0\times1+1\times1\\ 1\times0+1\times1&1\times1+1\times1\end{pmatrix}=\begin{pmatrix}1&1\\ 1&2\end{pmatrix}.$$

**Étape 2 — Calculer $M^3$.**

On multiplie $M^2$ par $M$ :
$$M^3=M^2M=\begin{pmatrix}1&1\\ 1&2\end{pmatrix}\begin{pmatrix}0&1\\ 1&1\end{pmatrix}=\begin{pmatrix}1\times0+1\times1&1\times1+1\times1\\ 1\times0+2\times1&1\times1+2\times1\end{pmatrix}=\begin{pmatrix}1&2\\ 2&3\end{pmatrix}.$$
Le coefficient $(1,1)$ se calcule avec la ligne 1 de $M^2$, qui est $(1\ \ 1)$, et la colonne 1 de $M$, qui est $\begin{pmatrix}0\\ 1\end{pmatrix}$ :
$$(M^3)_{11}=1\times0+1\times1=1.$$

**Étape 3 — Contrôler en comptant les chemins.**

La matrice $M$ signifie que le sommet $1$ n'a qu'un successeur, le sommet $2$, tandis que le sommet $2$ peut aller en $1$ ou rester en $2$. Les chemins de longueur $3$ partant de $1$ sont donc :
- $1\to2\to1\to2$ (arrivée en $2$) ;
- $1\to2\to2\to1$ (arrivée en $1$) ;
- $1\to2\to2\to2$ (arrivée en $2$).

Un seul de ces chemins revient au sommet $1$ : le chemin $1\to2\to2\to1$. En particulier, le trajet $1\to2\to1\to1$ n'existe pas, car il n'y a pas d'arête de $1$ vers $1$.

**Étape 4 — Conclure.**

Le coefficient $(M^3)_{11}$ vaut $1$ : il existe exactement un chemin de longueur $3$ allant du sommet $1$ au sommet $1$.

> **Conclusion.** Le nombre de chemins de longueur $3$ du sommet $1$ au sommet $1$ est $\boxed{1}$.
`,
  "exp-matrices-ex6": r`
**Étape 1 — Exprimer le déterminant en fonction de $t$.**

Pour $A=\begin{pmatrix}2&t\\ 4&6\end{pmatrix}$, on a $a=2$, $b=t$, $c=4$, $d=6$, donc
$$\det A=ad-bc=2\times6-t\times4=12-4t.$$

**Étape 2 — Résoudre la condition de non-inversibilité.**

Une matrice carrée est inversible si et seulement si son déterminant est non nul. La matrice $A$ n'est donc pas inversible exactement lorsque
$$\det A=0\iff 12-4t=0\iff 4t=12\iff t=3.$$

**Étape 3 — Vérifier.**

Pour $t=3$, la matrice s'écrit $\begin{pmatrix}2&3\\ 4&6\end{pmatrix}$ : sa deuxième ligne est le double de la première, ses lignes sont proportionnelles, donc son déterminant est bien nul et elle n'est pas inversible. Pour $t\ne3$, $12-4t\ne0$ et la matrice est inversible.

> **Conclusion.** La matrice n'est pas inversible pour $\boxed{3}$.
`,
  "exp-matrices-ex7": r`
**Étape 1 — Repérer la ligne et la colonne à utiliser.**

Le coefficient situé en première ligne, deuxième colonne de $AB$ est $(AB)_{12}$. Il s'obtient en multipliant la ligne 1 de $A$ par la colonne 2 de $B$ :
$$(AB)_{12}=a_{11}b_{12}+a_{12}b_{22}.$$
Ici la ligne 1 de $A$ est $(1\ \ 2)$ et la colonne 2 de $B$ est $\begin{pmatrix}1\\ 2\end{pmatrix}$.

**Étape 2 — Calculer le coefficient demandé.**

$$(AB)_{12}=1\times 1+2\times 2=1+4=5.$$

**Étape 3 — Vérifier par le produit complet.**

On calcule les quatre coefficients de $AB$ :
$$AB=\begin{pmatrix}1\times0+2\times(-1)&1\times1+2\times2\\ 3\times0+4\times(-1)&3\times1+4\times2\end{pmatrix}=\begin{pmatrix}-2&5\\ -4&11\end{pmatrix}.$$
Le coefficient de la première ligne et de la deuxième colonne est bien $5$.

> **Conclusion.** Le coefficient demandé est $\boxed{5}$.
`,
  "exp-matrices-ex8": r`
**Étape 1 — Calculer le déterminant de $A$.**

Pour $A=\begin{pmatrix}1&2\\ 3&4\end{pmatrix}$, on a $a=1$, $b=2$, $c=3$, $d=4$, donc
$$\det A=ad-bc=1\times4-2\times3=4-6=-2.$$
Comme $\det A=-2\ne0$, la matrice $A$ est inversible, ce que confirme l'énoncé.

**Étape 2 — Appliquer la formule de l'inverse.**

Pour une matrice $2\times2$ de déterminant non nul,
$$A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\ -c&a\end{pmatrix}=\frac{1}{-2}\begin{pmatrix}4&-2\\ -3&1\end{pmatrix}.$$
En divisant chaque coefficient par $-2$ :
$$A^{-1}=\begin{pmatrix}-2&1\\ \frac{3}{2}&-\frac{1}{2}\end{pmatrix}.$$

**Étape 3 — Lire le coefficient et vérifier.**

Le coefficient situé en première ligne, première colonne est donc $(A^{-1})_{11}=-2$. On contrôle le produit :
$$A\times A^{-1}=\begin{pmatrix}1\times(-2)+2\times\frac{3}{2}&1\times1+2\times\left(-\frac{1}{2}\right)\\ 3\times(-2)+4\times\frac{3}{2}&3\times1+4\times\left(-\frac{1}{2}\right)\end{pmatrix}=\begin{pmatrix}-2+3&1-1\\ -6+6&3-2\end{pmatrix}=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}.$$
L'inverse est correct et le coefficient cherché vaut bien $-2$.

> **Conclusion.** Le coefficient $(A^{-1})_{11}$ vaut $\boxed{-2}$.
`,
  "exp-matrices-ex9": r`
**Étape 1 — Calculer les premières puissances et conjecturer.**

On a $A=\begin{pmatrix}1&1\\ 0&1\end{pmatrix}$. Calculons $A^2$ et $A^3$ :
$$A^2=\begin{pmatrix}1&1\\ 0&1\end{pmatrix}\begin{pmatrix}1&1\\ 0&1\end{pmatrix}=\begin{pmatrix}1&2\\ 0&1\end{pmatrix},\qquad A^3=A^2A=\begin{pmatrix}1&2\\ 0&1\end{pmatrix}\begin{pmatrix}1&1\\ 0&1\end{pmatrix}=\begin{pmatrix}1&3\\ 0&1\end{pmatrix}.$$
On observe que les coefficients diagonaux restent égaux à $1$ et que le coefficient $(1,2)$ vaut $n$. On conjecture donc que, pour tout $n\ge1$,
$$A^n=\begin{pmatrix}1&n\\ 0&1\end{pmatrix}.$$

**Étape 2 — Démontrer la conjecture par récurrence.**

Initialisation : pour $n=1$, $A^1=\begin{pmatrix}1&1\\ 0&1\end{pmatrix}$, ce qui correspond à la formule.

Hérédité : supposons que $A^n=\begin{pmatrix}1&n\\ 0&1\end{pmatrix}$ pour un certain $n\ge1$. Alors
$$A^{n+1}=A^nA=\begin{pmatrix}1&n\\ 0&1\end{pmatrix}\begin{pmatrix}1&1\\ 0&1\end{pmatrix}=\begin{pmatrix}1\times1+n\times0&1\times1+n\times1\\ 0\times1+1\times0&0\times1+1\times1\end{pmatrix}=\begin{pmatrix}1&n+1\\ 0&1\end{pmatrix}.$$
La propriété est donc vraie au rang $n+1$. Par le principe de récurrence, elle est vraie pour tout $n\ge1$.

**Étape 3 — Appliquer la formule pour $n=10$.**

En remplaçant $n$ par $10$ :
$$A^{10}=\begin{pmatrix}1&10\\ 0&1\end{pmatrix}.$$
Le coefficient situé en première ligne, deuxième colonne est donc $10$.

> **Conclusion.** Le coefficient $(A^{10})_{12}$ vaut $\boxed{10}$.
`,
  "exp-matrices-ex10": r`
**Étape 1 — Écrire le système sous forme matricielle.**

Posons $U_n=\begin{pmatrix}u_n\\ v_n\end{pmatrix}$. Le système donné s'écrit $U_{n+1}=MU_n$ avec $M=\begin{pmatrix}1&2\\ 2&1\end{pmatrix}$ et $U_0=\begin{pmatrix}1\\ 0\end{pmatrix}$. Pour calculer $U_{10}=M^{10}U_0$, on introduit les combinaisons $u_n+v_n$ et $u_n-v_n$, qui diagonalisent l'action de $M$.

**Étape 2 — Établir les relations pour $a_n$ et $b_n$.**

Posons $a_n=u_n+v_n$ et $b_n=u_n-v_n$. En utilisant $u_{n+1}=u_n+2v_n$ et $v_{n+1}=2u_n+v_n$ :
$$a_{n+1}=u_{n+1}+v_{n+1}=(u_n+2v_n)+(2u_n+v_n)=3u_n+3v_n=3a_n,$$
$$b_{n+1}=u_{n+1}-v_{n+1}=(u_n+2v_n)-(2u_n+v_n)=-u_n+v_n=-b_n.$$

**Étape 3 — Exprimer $a_n$ et $b_n$.**

La suite $(a_n)$ est géométrique de raison $3$ et de premier terme $a_0=u_0+v_0=1+0=1$, donc $a_n=1\times3^n=3^n$. La suite $(b_n)$ est géométrique de raison $-1$ de premier terme $b_0=u_0-v_0=1$, donc $b_n=1\times(-1)^n=(-1)^n$.

**Étape 4 — Retrouver $u_n$ et calculer $u_{10}$.**

Comme $a_n+b_n=(u_n+v_n)+(u_n-v_n)=2u_n$, on a
$$u_n=\frac{a_n+b_n}{2}=\frac{3^n+(-1)^n}{2}.$$
Pour $n=10$, $(-1)^{10}=1$ et $3^{10}=59049$, donc
$$u_{10}=\frac{59049+1}{2}=\frac{59050}{2}=29525.$$
Contrôle sur le premier terme : $u_1=u_0+2v_0=1$ et la formule donne $\frac{3-1}{2}=1$.

> **Conclusion.** Pour $n=10$, on obtient $u_{10}=\boxed{29525}$.
`,
  "exp-matrices-ex11": r`
**Étape 1 — Identifier la matrice d'adjacence et le coefficient à lire.**

Dans le graphe complet $K_4$ sans boucle, chaque sommet est relié à chacun des trois autres. En notant $J$ la matrice $4\times4$ dont tous les coefficients valent $1$ et $I$ la matrice identité $I_4$, la matrice d'adjacence est $M=J-I$ (diagonale nulle, $1$ partout ailleurs). Le nombre de chemins de longueur $3$ d'un sommet $A$ à un sommet distinct $B$ est le coefficient $(M^3)_{AB}$.

**Étape 2 — Calculer les puissances de $J$.**

Chaque coefficient de $J^2$ est la somme de quatre termes égaux à $1$, donc vaut $4$ : $J^2=4J$. On en déduit
$$J^3=J^2J=4J^2=4\times4J=16J.$$

**Étape 3 — Développer $M^3$.**

La matrice $I$ commute avec $J$, donc on peut développer le cube par la formule du binôme :
$$M^3=(J-I)^3=J^3-3J^2+3J-I=16J-12J+3J-I=7J-I.$$
Pour deux sommets distincts $A$ et $B$, on a $J_{AB}=1$ et $I_{AB}=0$, d'où
$$(M^3)_{AB}=7\times1-0=7.$$

**Étape 4 — Vérifier par un comptage direct.**

Un chemin de longueur $3$ de $A$ à $B$ est de la forme $A\to X\to Y\to B$ avec $X\ne A$, $Y\ne X$ et $Y\ne B$. Trois cas pour $X$ :
- $X=B$ : $Y$ peut être $A$, $C$ ou $D$, ce qui donne $3$ chemins ;
- $X=C$ : $Y$ peut être $A$ ou $D$ (pas $B$ ni $C$), ce qui donne $2$ chemins ;
- $X=D$ : de même, $Y$ peut être $A$ ou $C$, ce qui donne $2$ chemins.

Au total : $3+2+2=7$ chemins, en accord avec le calcul matriciel.

> **Conclusion.** Il existe $\boxed{7}$ chemins de longueur $3$ entre deux sommets distincts fixés de $K_4$.
`,
  "exp-matrices-ex12": r`
**Étape 1 — Exprimer le déterminant en fonction de $k$.**

Pour $A=\begin{pmatrix}2&1\\ 4&k\end{pmatrix}$, on a $a=2$, $b=1$, $c=4$, $d=k$, donc
$$\det A=ad-bc=2\times k-1\times4=2k-4.$$

**Étape 2 — Traduire la non-inversibilité.**

Une matrice carrée $A$ n'est pas inversible si et seulement si $\det A=0$. On résout donc
$$2k-4=0\iff 2k=4\iff k=2.$$

**Étape 3 — Vérifier.**

Pour $k=2$, $A=\begin{pmatrix}2&1\\ 4&2\end{pmatrix}$ : la deuxième ligne est le double de la première, les lignes sont proportionnelles et $\det A=0$, donc $A$ n'est pas inversible. Pour $k\ne2$, $\det A=2k-4\ne0$ et $A$ est inversible. La valeur cherchée est donc bien unique.

> **Conclusion.** La matrice $A$ n'est pas inversible pour $k=\boxed{2}$.
`,
  "exp-matrices-ex13": r`
**Question 1 — Calculer $A^2$ et $A^3$.**

**Étape 1 — Calculer $A^2$.**

On a $A=\begin{pmatrix}1&1\\ 1&0\end{pmatrix}$, donc
$$A^2=A\times A=\begin{pmatrix}1&1\\ 1&0\end{pmatrix}\begin{pmatrix}1&1\\ 1&0\end{pmatrix}=\begin{pmatrix}1\times1+1\times1&1\times1+1\times0\\ 1\times1+0\times1&1\times1+0\times0\end{pmatrix}=\begin{pmatrix}2&1\\ 1&1\end{pmatrix}.$$

**Étape 2 — Calculer $A^3$.**

On multiplie $A^2$ par $A$ :
$$A^3=A^2A=\begin{pmatrix}2&1\\ 1&1\end{pmatrix}\begin{pmatrix}1&1\\ 1&0\end{pmatrix}=\begin{pmatrix}2\times1+1\times1&2\times1+1\times0\\ 1\times1+1\times1&1\times1+1\times0\end{pmatrix}=\begin{pmatrix}3&2\\ 2&1\end{pmatrix}.$$

**Question 2 — Vérifier que $A^3=\begin{pmatrix}F_4&F_3\\ F_3&F_2\end{pmatrix}$ et conjecturer une formule pour $A^n$.**

**Étape 1 — Calculer les premiers termes de la suite de Fibonacci.**

La suite est définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. On obtient successivement :
$$F_2=F_1+F_0=1,\quad F_3=F_2+F_1=2,\quad F_4=F_3+F_2=3,\quad F_5=5,\quad F_6=8.$$

**Étape 2 — Vérifier l'égalité demandée.**

On a $\begin{pmatrix}F_4&F_3\\ F_3&F_2\end{pmatrix}=\begin{pmatrix}3&2\\ 2&1\end{pmatrix}=A^3$, ce qui est bien conforme au calcul de la question 1. Par ailleurs $A^1=\begin{pmatrix}1&1\\ 1&0\end{pmatrix}=\begin{pmatrix}F_2&F_1\\ F_1&F_0\end{pmatrix}$ et $A^2=\begin{pmatrix}2&1\\ 1&1\end{pmatrix}=\begin{pmatrix}F_3&F_2\\ F_2&F_1\end{pmatrix}$.

**Étape 3 — Conjecturer la formule générale.**

Dans les trois cas $n=1,2,3$, les coefficients se lisent dans la suite de Fibonacci : en haut à gauche $F_{n+1}$, en haut à droite et en bas à gauche $F_n$, en bas à droite $F_{n-1}$. On conjecture que, pour tout entier $n\ge1$,
$$A^n=\begin{pmatrix}F_{n+1}&F_n\\ F_n&F_{n-1}\end{pmatrix}.$$

**Question 3 — Démontrer la conjecture par récurrence.**

**Étape 1 — Initialisation.**

Pour $n=1$, la formule donne $\begin{pmatrix}F_2&F_1\\ F_1&F_0\end{pmatrix}=\begin{pmatrix}1&1\\ 1&0\end{pmatrix}=A^1$. La propriété est donc vraie au rang $1$.

**Étape 2 — Hérédité.**

Supposons que, pour un certain $n\ge1$, $A^n=\begin{pmatrix}F_{n+1}&F_n\\ F_n&F_{n-1}\end{pmatrix}$. En multipliant à droite par $A$ :
$$A^{n+1}=A^nA=\begin{pmatrix}F_{n+1}&F_n\\ F_n&F_{n-1}\end{pmatrix}\begin{pmatrix}1&1\\ 1&0\end{pmatrix}=\begin{pmatrix}F_{n+1}+F_n&F_{n+1}\\ F_n+F_{n-1}&F_n\end{pmatrix}.$$
Or la relation de récurrence de Fibonacci donne $F_{n+1}+F_n=F_{n+2}$ et $F_n+F_{n-1}=F_{n+1}$ (pour $n\ge1$). Ainsi
$$A^{n+1}=\begin{pmatrix}F_{n+2}&F_{n+1}\\ F_{n+1}&F_n\end{pmatrix},$$
ce qui est la formule au rang $n+1$.

**Étape 3 — Conclure.**

La propriété est vraie au rang $1$ et se transmet de $n$ à $n+1$ : par récurrence, elle est vraie pour tout entier $n\ge1$.

**Question 4 — En déduire $A^5$ et la somme de ses coefficients.**

**Étape 1 — Calculer $A^5$.**

Pour $n=5$, la formule donne $A^5=\begin{pmatrix}F_6&F_5\\ F_5&F_4\end{pmatrix}=\begin{pmatrix}8&5\\ 5&3\end{pmatrix}$. On peut contrôler en multipliant $A^3$ par $A^2$ : $\begin{pmatrix}3&2\\ 2&1\end{pmatrix}\begin{pmatrix}2&1\\ 1&1\end{pmatrix}=\begin{pmatrix}8&5\\ 5&3\end{pmatrix}$.

**Étape 2 — Sommer les coefficients.**

La somme de tous les coefficients de $A^5$ vaut
$$8+5+5+3=21.$$

> **Conclusion.** La somme de tous les coefficients de $A^5$ vaut $\boxed{21}$.
`,
  "exp-matrices-ex14": r`
**Question 1 — Calculer le polynôme caractéristique de $A$ et ses valeurs propres.**

**Étape 1 — Calculer $\det(A-\lambda I_2)$.**

Pour $A=\begin{pmatrix}4&1\\ 2&3\end{pmatrix}$, on forme
$$A-\lambda I_2=\begin{pmatrix}4-\lambda&1\\ 2&3-\lambda\end{pmatrix}.$$
Son déterminant vaut
$$\det(A-\lambda I_2)=(4-\lambda)(3-\lambda)-1\times2=12-4\lambda-3\lambda+\lambda^2-2=\lambda^2-7\lambda+10.$$
Le polynôme caractéristique de $A$ est donc $\chi_A(\lambda)=\lambda^2-7\lambda+10$.

**Étape 2 — Déterminer les valeurs propres.**

On résout $\lambda^2-7\lambda+10=0$. Le discriminant est $\Delta=(-7)^2-4\times1\times10=49-40=9$, de racines
$$\lambda_1=\frac{7-3}{2}=2\qquad\text{et}\qquad \lambda_2=\frac{7+3}{2}=5.$$
On vérifie aussi la factorisation $\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. Les valeurs propres de $A$ sont donc $5$ et $2$.

**Question 2 — Déterminer des vecteurs propres et former $P$ telle que $A=PDP^{-1}$.**

**Étape 1 — Vecteur propre associé à $\lambda=5$.**

On a $A-5I_2=\begin{pmatrix}-1&1\\ 2&-2\end{pmatrix}$. Un vecteur $\begin{pmatrix}x\\ y\end{pmatrix}$ est propre pour $5$ si et seulement si $-x+y=0$ et $2x-2y=0$, c'est-à-dire $y=x$. On choisit $u=\begin{pmatrix}1\\ 1\end{pmatrix}$. Contrôle : $Au=\begin{pmatrix}4+1\\ 2+3\end{pmatrix}=\begin{pmatrix}5\\ 5\end{pmatrix}=5u$.

**Étape 2 — Vecteur propre associé à $\lambda=2$.**

On a $A-2I_2=\begin{pmatrix}2&1\\ 2&1\end{pmatrix}$. Les vecteurs propres vérifient $2x+y=0$, soit $y=-2x$. On choisit $v=\begin{pmatrix}1\\ -2\end{pmatrix}$. Contrôle : $Av=\begin{pmatrix}4-2\\ 2-6\end{pmatrix}=\begin{pmatrix}2\\ -4\end{pmatrix}=2v$.

**Étape 3 — Former $P$ et $D$.**

La matrice $P$ est formée des vecteurs propres en colonnes : $P=\begin{pmatrix}1&1\\ 1&-2\end{pmatrix}$, et $D=\begin{pmatrix}5&0\\ 0&2\end{pmatrix}$. Son déterminant vaut $\det P=1\times(-2)-1\times1=-3\ne0$, donc $P$ est inversible. Comme $Au=5u$ et $Av=2v$, on a $AP=PD$, donc $A=PDP^{-1}$.

**Question 3 — Montrer que $A^3=39A-70I_2$.**

**Étape 1 — Utiliser le théorème de Cayley-Hamilton.**

D'après le théorème de Cayley-Hamilton, le polynôme caractéristique annule $A$ : $A^2-7A+10I_2=0$, soit
$$A^2=7A-10I_2.$$

**Étape 2 — Multiplier par $A$ et remplacer $A^2$.**

En multipliant la relation par $A$, on obtient $A^3=7A^2-10A$. On remplace alors $A^2$ par $7A-10I_2$ :
$$A^3=7(7A-10I_2)-10A=49A-70I_2-10A=39A-70I_2.$$

**Question 4 — En déduire le coefficient $(2,1)$ de $A^3$.**

**Étape 1 — Calculer $A^3$ à l'aide de la relation.**

On a $A^3=39A-70I_2$, donc
$$A^3=39\begin{pmatrix}4&1\\ 2&3\end{pmatrix}-70\begin{pmatrix}1&0\\ 0&1\end{pmatrix}=\begin{pmatrix}156-70&39\\ 78&117-70\end{pmatrix}=\begin{pmatrix}86&39\\ 78&47\end{pmatrix}.$$
Le coefficient situé sur la deuxième ligne et la première colonne est donc $78$.

**Étape 2 — Vérifier par un calcul direct.**

On calcule $A^2=\begin{pmatrix}4&1\\ 2&3\end{pmatrix}\begin{pmatrix}4&1\\ 2&3\end{pmatrix}=\begin{pmatrix}18&7\\ 14&11\end{pmatrix}$, puis
$$A^3=A^2A=\begin{pmatrix}18&7\\ 14&11\end{pmatrix}\begin{pmatrix}4&1\\ 2&3\end{pmatrix}=\begin{pmatrix}72+14&18+21\\ 56+22&14+33\end{pmatrix}=\begin{pmatrix}86&39\\ 78&47\end{pmatrix}.$$
Le coefficient $(2,1)$ vaut bien $78$.

> **Conclusion.** Le coefficient de la deuxième ligne et de la première colonne de $A^3$ est $\boxed{78}$.
`,
  "exp-matrices-ex15": r`
**Étape 1 — Calculer $2A$.**

On a $A=\begin{pmatrix}3&-1\\ 2&5\end{pmatrix}$. Multiplier une matrice par le réel $2$ revient à multiplier chaque coefficient par $2$ :
$$2A=\begin{pmatrix}2\times3&2\times(-1)\\ 2\times2&2\times5\end{pmatrix}=\begin{pmatrix}6&-2\\ 4&10\end{pmatrix}.$$

**Étape 2 — Retrancher $B$ terme à terme.**

Avec $B=\begin{pmatrix}1&4\\ -3&2\end{pmatrix}$, on obtient
$$2A-B=\begin{pmatrix}6-1&-2-4\\ 4-(-3)&10-2\end{pmatrix}=\begin{pmatrix}5&-6\\ 4+3&8\end{pmatrix}=\begin{pmatrix}5&-6\\ 7&8\end{pmatrix}.$$

**Étape 3 — Éliminer les autres propositions.**

- La proposition B, $\begin{pmatrix}7&2\\ 1&12\end{pmatrix}$, est le résultat de $2A+B=\begin{pmatrix}6+1&-2+4\\ 4-3&10+2\end{pmatrix}$ : c'est une addition et non une soustraction.
- La proposition C, $\begin{pmatrix}1&-9\\ 8&1\end{pmatrix}$, est $A-2B=\begin{pmatrix}3-2&-1-8\\ 2+6&5-4\end{pmatrix}$ : le facteur $2$ a été mis sur $B$ au lieu de $A$.
- La proposition D, $\begin{pmatrix}4&3\\ -1&7\end{pmatrix}$, est $A+B=\begin{pmatrix}3+1&-1+4\\ 2-3&5+2\end{pmatrix}$ : le facteur $2$ a été oublié.

Seule la proposition A correspond au calcul de $2A-B$.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}5&-6\\ 7&8\end{pmatrix}$ ».
`,
  "exp-matrices-ex16": r`
**Étape 1 — Rappeler le critère d'inversibilité.**

Pour une matrice carrée $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$, le déterminant est $\det A=ad-bc$. La matrice $A$ est inversible si et seulement si $\det A\ne0$ ; elle ne l'est donc pas lorsque $\det A=0$.

**Étape 2 — Calculer le déterminant de $A$.**

Ici $A=\begin{pmatrix}2&-1\\ -6&3\end{pmatrix}$, avec $a=2$, $b=-1$, $c=-6$ et $d=3$. Attention aux signes :
$$\det A=2\times3-(-1)\times(-6)=6-(+6)=6-6=0.$$

**Étape 3 — Conclure et vérifier.**

Comme $\det A=0$, la matrice $A$ n'est pas inversible. On le voit aussi directement : la deuxième ligne est $-3$ fois la première ligne, donc les lignes sont proportionnelles. La réponse est donc « non ».

> **Conclusion.** La matrice $A$ n'est pas inversible : la réponse est « non ».
`,
  "exp-matrices-ex17": r`
**Étape 1 — Repérer la ligne et la colonne à utiliser.**

Le coefficient situé en deuxième ligne, deuxième colonne de $AB$ est $(AB)_{22}$. C'est le produit de la ligne 2 de $A$ par la colonne 2 de $B$ :
$$(AB)_{22}=a_{21}b_{12}+a_{22}b_{22}.$$
Ici la ligne 2 de $A$ est $(3\ \ 0)$ et la colonne 2 de $B$ est $\begin{pmatrix}4\\ 5\end{pmatrix}$.

**Étape 2 — Calculer le coefficient demandé.**

$$(AB)_{22}=3\times4+0\times5=12+0=12.$$

**Étape 3 — Vérifier par le produit complet.**

On calcule les quatre coefficients de $AB$ :
$$AB=\begin{pmatrix}2\times1+(-1)\times(-2)&2\times4+(-1)\times5\\ 3\times1+0\times(-2)&3\times4+0\times5\end{pmatrix}=\begin{pmatrix}2+2&8-5\\ 3&12\end{pmatrix}=\begin{pmatrix}4&3\\ 3&12\end{pmatrix}.$$
Le coefficient de la deuxième ligne et de la deuxième colonne est bien $12$.

> **Conclusion.** Le coefficient demandé est $\boxed{12}$.
`,
  "exp-matrices-ex18": r`
**Étape 1 — Calculer $A^2$ et $A^4$.**

On a $A=\begin{pmatrix}0&-1\\ 1&0\end{pmatrix}$. En calculant le produit :
$$A^2=\begin{pmatrix}0&-1\\ 1&0\end{pmatrix}\begin{pmatrix}0&-1\\ 1&0\end{pmatrix}=\begin{pmatrix}0\times0+(-1)\times1&0\times(-1)+(-1)\times0\\ 1\times0+0\times1&1\times(-1)+0\times0\end{pmatrix}=\begin{pmatrix}-1&0\\ 0&-1\end{pmatrix}=-I_2.$$
On en déduit $A^4=A^2\times A^2=(-I_2)^2=I_2$.

**Étape 2 — Déterminer la périodicité des puissances.**

On a $A^3=A^2A=-A=\begin{pmatrix}0&1\\ -1&0\end{pmatrix}$. Plus généralement, pour tout entier naturel $k$, $A^{4k}=(A^4)^k=I_2$, $A^{4k+1}=A$, $A^{4k+2}=A^2=-I_2$ et $A^{4k+3}=-A$. Les puissances de $A$ se répètent donc avec la période $4$.

**Étape 3 — Utiliser la division euclidienne de $2026$ par $4$.**

On a $2026=4\times506+2$ (car $4\times506=2024$). Ainsi
$$A^{2026}=A^{4\times506+2}=(A^4)^{506}\times A^2=I_2^{506}\times(-I_2)=-I_2=\begin{pmatrix}-1&0\\ 0&-1\end{pmatrix}.$$

**Étape 4 — Éliminer les autres propositions.**

- La proposition A, $I_2$, correspond au reste $0$ dans la division par $4$ (ou à $A^4$).
- La proposition C, $A$, correspond au reste $1$ (ou à $A^5$).
- La proposition D, $-A$, correspond au reste $3$ : c'est $A^3$.
Seule la proposition B, $-I_2$, correspond au reste $2$, donc à $A^{2026}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\begin{pmatrix}-1&0\\ 0&-1\end{pmatrix}$ ».
`,
  "exp-matrices-ex19": r`
**Étape 1 — Analyser la proposition A.**

Pour deux matrices $A$ et $B$ telles que le produit $AB$ soit défini, le coefficient $(i,j)$ de $(AB)^T$ est le coefficient $(j,i)$ de $AB$, soit $\sum_k a_{jk}b_{ki}$. Or $b_{ki}$ est le coefficient $(i,k)$ de $B^T$ et $a_{jk}$ le coefficient $(k,j)$ de $A^T$, donc cette somme est exactement le coefficient $(i,j)$ de $B^TA^T$. Ainsi $(AB)^T=B^TA^T$ : la proposition A est vraie.

**Étape 2 — Réfuter la proposition B.**

Le produit matriciel n'est pas commutatif en général. Par exemple, avec $A=\begin{pmatrix}1&1\\ 0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\ 1&1\end{pmatrix}$, on obtient
$$AB=\begin{pmatrix}2&1\\ 1&1\end{pmatrix}\qquad\text{tandis que}\qquad BA=\begin{pmatrix}1&1\\ 1&2\end{pmatrix}.$$
Donc $AB\ne BA$ : la proposition B est fausse.

**Étape 3 — Vérifier la proposition C.**

Si $A$ et $B$ sont inversibles, alors
$$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I,$$
et de même $(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=B^{-1}IB=B^{-1}B=I$. La matrice $AB$ admet donc pour inverse $B^{-1}A^{-1}$ : la proposition C est vraie.

**Étape 4 — Réfuter la proposition D.**

Il existe des matrices non nulles dont le carré est nul. Par exemple, $N=\begin{pmatrix}0&1\\ 0&0\end{pmatrix}$ vérifie
$$N^2=\begin{pmatrix}0&1\\ 0&0\end{pmatrix}\begin{pmatrix}0&1\\ 0&0\end{pmatrix}=\begin{pmatrix}0&0\\ 0&0\end{pmatrix},$$
alors que $N\ne0$. La proposition D est fausse.

**Étape 5 — Réfuter la proposition E.**

Pour $k=2$ et une matrice inversible $A$, on a $(2A)\left(\frac{1}{2}A^{-1}\right)=AA^{-1}=I$, donc $(2A)^{-1}=\frac{1}{2}A^{-1}$, et non $2A^{-1}$. De plus, pour $k=0$, la matrice $0\times A$ est la matrice nulle, qui n'est pas inversible. La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour toutes matrices $A$ et $B$ telles que les produits soient définis, $(AB)^T=B^T A^T$. » et la proposition C : « Si $A$ et $B$ sont inversibles, alors $AB$ l'est et $(AB)^{-1}=B^{-1}A^{-1}$. »
`,
  "exp-matrices-ex20": r`
**Étape 1 — Calculer le déterminant de $A$.**

Pour $A=\begin{pmatrix}4&3\\ 1&1\end{pmatrix}$, on a $a=4$, $b=3$, $c=1$ et $d=1$, donc
$$\det A=ad-bc=4\times1-3\times1=4-3=1.$$
Comme $\det A=1\ne0$, la matrice $A$ est inversible.

**Étape 2 — Calculer $A^{-1}$.**

La formule pour une matrice $2\times2$ donne
$$A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\ -c&a\end{pmatrix}=\frac{1}{1}\begin{pmatrix}1&-3\\ -1&4\end{pmatrix}=\begin{pmatrix}1&-3\\ -1&4\end{pmatrix}.$$

**Étape 3 — Lire le coefficient et vérifier.**

Le coefficient situé en première ligne, deuxième colonne est $(A^{-1})_{12}=-3$. On contrôle :
$$A\times A^{-1}=\begin{pmatrix}4&3\\ 1&1\end{pmatrix}\begin{pmatrix}1&-3\\ -1&4\end{pmatrix}=\begin{pmatrix}4\times1+3\times(-1)&4\times(-3)+3\times4\\ 1\times1+1\times(-1)&1\times(-3)+1\times4\end{pmatrix}=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}.$$
L'inverse est correct et le coefficient vaut bien $-3$.

> **Conclusion.** Le coefficient situé en première ligne, deuxième colonne de $A^{-1}$ vaut $\boxed{-3}$.
`,
  "exp-matrices-ex21": r`
**Étape 1 — Écrire le système sous la forme $AX=B$.**

Le système $\begin{cases}3x+2y=7\\ 5x+4y=13\end{cases}$ s'écrit
$$AX=B\qquad\text{avec}\qquad A=\begin{pmatrix}3&2\\ 5&4\end{pmatrix},\quad X=\begin{pmatrix}x\\ y\end{pmatrix},\quad B=\begin{pmatrix}7\\ 13\end{pmatrix}.$$

**Étape 2 — Calculer le déterminant et $A^{-1}$.**

On a $\det A=3\times4-2\times5=12-10=2\ne0$, donc $A$ est inversible et
$$A^{-1}=\frac{1}{2}\begin{pmatrix}4&-2\\ -5&3\end{pmatrix}=\begin{pmatrix}2&-1\\ -\frac{5}{2}&\frac{3}{2}\end{pmatrix}.$$

**Étape 3 — Calculer $X=A^{-1}B$.**

En multipliant la matrice $A^{-1}$ par la colonne $B$ :
$$X=A^{-1}B=\begin{pmatrix}2\times7-1\times13\\ -\frac{5}{2}\times7+\frac{3}{2}\times13\end{pmatrix}=\begin{pmatrix}14-13\\ \frac{-35+39}{2}\end{pmatrix}=\begin{pmatrix}1\\ 2\end{pmatrix}.$$
Ainsi $x=1$ et $y=2$.

**Étape 4 — Vérifier et calculer $x+y$.**

On reporte dans les deux équations : $3\times1+2\times2=3+4=7$ et $5\times1+4\times2=5+8=13$. Le couple $(1\,;\,2)$ est bien la solution du système, donc $x+y=1+2=3$.

> **Conclusion.** On a $x+y=\boxed{3}$.
`,
  "exp-matrices-ex22": r`
**Étape 1 — Rappeler la règle des dimensions.**

Si $A$ est de taille $n\times p$ et $B$ de taille $p\times m$, alors le produit $AB$ est défini (le nombre de colonnes de $A$ est égal au nombre de lignes de $B$) et la matrice obtenue a pour taille $n\times m$ : autant de lignes que $A$ et autant de colonnes que $B$.

**Étape 2 — Appliquer la règle aux matrices données.**

Ici $A$ est de taille $2\times3$ : $n=2$ et $p=3$. La matrice $B$ est de taille $3\times4$ : elle a bien $3$ lignes, donc $p=3$ pour les deux matrices et le produit $AB$ est défini. La matrice $AB$ a alors :
- $n=2$ lignes, comme $A$ ;
- $m=4$ colonnes, comme $B$.

**Étape 3 — Conclure sur la taille.**

La matrice $AB$ est donc de taille $2\times4$. On peut le vérifier sur un coefficient : $(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+a_{i3}b_{3j}$, somme de $3$ termes, avec $1\le i\le2$ et $1\le j\le4$.

> **Conclusion.** La matrice $AB$ a pour taille $2\times4$, soit « 2x4 ».
`,
  "exp-matrices-ex23": r`
**Étape 1 — Écrire $A$ comme somme de l'identité et d'une matrice nilpotente.**

On a $A=\begin{pmatrix}1&2\\ 0&1\end{pmatrix}=I_2+B$ avec $B=\begin{pmatrix}0&2\\ 0&0\end{pmatrix}$. Or
$$B^2=\begin{pmatrix}0&2\\ 0&0\end{pmatrix}\begin{pmatrix}0&2\\ 0&0\end{pmatrix}=\begin{pmatrix}0&0\\ 0&0\end{pmatrix}.$$
Ainsi $B^2=0$, et toutes les puissances de $B$ d'exposant au moins $2$ sont nulles.

**Étape 2 — Appliquer la formule du binôme.**

Comme $I_2$ et $B$ commutent, la formule du binôme donne pour tout entier $n\ge1$ :
$$A^n=(I_2+B)^n=I_2+nB+\binom{n}{2}B^2+\cdots+B^n=I_2+nB.$$
Donc
$$A^n=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}+\begin{pmatrix}0&2n\\ 0&0\end{pmatrix}=\begin{pmatrix}1&2n\\ 0&1\end{pmatrix}.$$

**Étape 3 — Calculer $A^8$ et éliminer les autres propositions.**

Pour $n=8$, on obtient $A^8=\begin{pmatrix}1&16\\ 0&1\end{pmatrix}$ : c'est la proposition A.
- La proposition B, $\begin{pmatrix}1&8\\ 0&1\end{pmatrix}$, correspond à $2n=8$, soit $n=4$ : le facteur $2$ de $B$ a été oublié.
- La proposition C, $\begin{pmatrix}8&16\\ 0&8\end{pmatrix}$, multiplie aussi la diagonale par $8$ au lieu de garder $1$.
- La proposition D, $\begin{pmatrix}1&256\\ 0&1\end{pmatrix}$, remplace $2n=16$ par $2^8=256$ : c'est une confusion entre produit et puissance.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}1&16\\ 0&1\end{pmatrix}$ ».
`,
  "exp-matrices-ex24": r`
**Étape 1 — Réfuter la proposition A.**

L'implication « $A^2=I_2\Rightarrow A=I_2$ ou $A=-I_2$ » est fausse. Par exemple, la matrice $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$ vérifie
$$A^2=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}\begin{pmatrix}0&1\\ 1&0\end{pmatrix}=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}=I_2,$$
pourtant $A\ne I_2$ et $A\ne-I_2$. La proposition A est fausse.

**Étape 2 — Réfuter la proposition B.**

Prenons $A=\begin{pmatrix}1&0\\ 0&0\end{pmatrix}$. On a $A^2=A$, mais $\det A=1\times0-0\times0=0$, donc $A$ n'est pas inversible, et $A\ne0$. La proposition B est fausse.

**Étape 3 — Vérifier la proposition C.**

Pour toute matrice carrée $A$, $\det(A^2)=(\det A)^2$. Si $A^2=0$, alors $\det(A^2)=\det(0)=0$, donc $(\det A)^2=0$, ce qui impose $\det A=0$. (On peut aussi raisonner par contraposée : si $\det A\ne0$, $A$ est inversible, donc $A^2$ aussi et $A^2\ne0$.) La proposition C est vraie.

**Étape 4 — Vérifier la proposition D.**

Si $A$ est inversible, $\det A\ne0$, donc $\det(A^2)=(\det A)^2\ne0$ et $A^2$ est inversible. De plus
$$(A^2)(A^{-1})^2=AAA^{-1}A^{-1}=AIA^{-1}=AA^{-1}=I_2,$$
et de même $(A^{-1})^2A^2=A^{-1}(A^{-1}A)A=A^{-1}IA=A^{-1}A=I_2$. Donc $(A^2)^{-1}=(A^{-1})^2$. La proposition D est vraie.

**Étape 5 — Réfuter la proposition E.**

En développant, $(A+B)^2=A^2+AB+BA+B^2$, qui n'est égal à $A^2+2AB+B^2$ que si $AB=BA$. Avec $A=\begin{pmatrix}1&0\\ 0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\ 0&0\end{pmatrix}$, on a $A^2=A$, $B^2=0$ et $AB=B\ne0=BA$, donc
$$(A+B)^2=\begin{pmatrix}1&1\\ 0&0\end{pmatrix}\ \text{alors que}\ A^2+2AB+B^2=\begin{pmatrix}1&2\\ 0&0\end{pmatrix}.$$
La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition C : « Si $A^2=0$, alors $\det A=0$. » et la proposition D : « Si $A$ est inversible, alors $A^2$ l'est aussi et $(A^2)^{-1}=(A^{-1})^2$. »
`,
  "exp-matrices-ex25": r`
**Étape 1 — Écrire le système sous forme matricielle.**

Le système $\begin{cases}2x+3y=1\\ 5x-2y=12\end{cases}$ s'écrit $AX=B$ avec
$$A=\begin{pmatrix}2&3\\ 5&-2\end{pmatrix},\qquad X=\begin{pmatrix}x\\ y\end{pmatrix},\qquad B=\begin{pmatrix}1\\ 12\end{pmatrix}.$$

**Étape 2 — Calculer le déterminant et $A^{-1}$.**

On a $\det A=2\times(-2)-3\times5=-4-15=-19\ne0$, donc $A$ est inversible. La formule de l'inverse donne
$$A^{-1}=\frac{1}{-19}\begin{pmatrix}-2&-3\\ -5&2\end{pmatrix}=\frac{1}{19}\begin{pmatrix}2&3\\ 5&-2\end{pmatrix},$$
en multipliant le numérateur et le dénominateur par $-1$.

**Étape 3 — Calculer $X=A^{-1}B$.**

$$X=A^{-1}B=\frac{1}{19}\begin{pmatrix}2\times1+3\times12\\ 5\times1+(-2)\times12\end{pmatrix}=\frac{1}{19}\begin{pmatrix}2+36\\ 5-24\end{pmatrix}=\frac{1}{19}\begin{pmatrix}38\\ -19\end{pmatrix}=\begin{pmatrix}2\\ -1\end{pmatrix}.$$
Ainsi $x=2$ et $y=-1$.

**Étape 4 — Vérifier et calculer le produit $xy$.**

On reporte dans le système initial : $2\times2+3\times(-1)=4-3=1$ et $5\times2-2\times(-1)=10+2=12$. Le couple $(2\,;\,-1)$ est donc bien la solution. Le produit vaut
$$xy=2\times(-1)=-2.$$

> **Conclusion.** On a $x=2$, $y=-1$ et $xy=\boxed{-2}$.
`,
  "exp-matrices-ex26": r`
**Étape 1 — Calculer $A^2$.**

Pour $A=\begin{pmatrix}2&1\\ 1&2\end{pmatrix}$ :
$$A^2=\begin{pmatrix}2&1\\ 1&2\end{pmatrix}\begin{pmatrix}2&1\\ 1&2\end{pmatrix}=\begin{pmatrix}2\times2+1\times1&2\times1+1\times2\\ 1\times2+2\times1&1\times1+2\times2\end{pmatrix}=\begin{pmatrix}5&4\\ 4&5\end{pmatrix}.$$

**Étape 2 — Calculer $A^4=(A^2)^2$.**

$$A^4=\begin{pmatrix}5&4\\ 4&5\end{pmatrix}\begin{pmatrix}5&4\\ 4&5\end{pmatrix}=\begin{pmatrix}5\times5+4\times4&5\times4+4\times5\\ 4\times5+5\times4&4\times4+5\times5\end{pmatrix}=\begin{pmatrix}41&40\\ 40&41\end{pmatrix}.$$

**Étape 3 — Sommer tous les coefficients.**

La somme de tous les coefficients de $A^4$ vaut
$$41+40+40+41=162.$$

**Étape 4 — Contrôler par la méthode des sommes de lignes.**

Chaque ligne de $A$ a pour somme $2+1=3$ (et $1+2=3$). Montrons par récurrence que chaque ligne de $A^n$ a pour somme $3^n$ : c'est vrai pour $n=1$. Si chaque ligne de $A^n$ a pour somme $3^n$, alors la somme de la ligne $i$ de $A^{n+1}=A^nA$ vaut $\sum_k (A^n)_{ik}\times3=3\times3^n=3^{n+1}$, car chaque ligne de $A$ a pour somme $3$. Pour $n=4$, chaque ligne de $A^4$ a donc pour somme $3^4=81$, et la somme totale vaut $2\times81=162$, ce qui confirme le résultat.

> **Conclusion.** La somme de tous les coefficients de $A^4$ vaut $\boxed{162}$.
`,
  "exp-matrices-ex27": r`
**Étape 1 — Écrire le système sous forme matricielle.**

Posons $U_n=\begin{pmatrix}u_n\\ v_n\end{pmatrix}$. Le système donné s'écrit $U_{n+1}=AU_n$ avec $A=\begin{pmatrix}1&1\\ 0&2\end{pmatrix}$. La seconde ligne donne directement l'évolution de $(v_n)$, que l'on commence par déterminer.

**Étape 2 — Déterminer $v_n$.**

La relation $v_{n+1}=2v_n$ signifie que $(v_n)$ est une suite géométrique de raison $2$ et de premier terme $v_0=2$. Ainsi, pour tout entier naturel $n$,
$$v_n=v_0\times2^n=2\times2^n=2^{n+1}.$$

**Étape 3 — Exprimer la différence $u_{n+1}-u_n$.**

La première ligne du système donne $u_{n+1}=u_n+v_n$, donc
$$u_{n+1}-u_n=v_n=2^{n+1}.$$

**Étape 4 — Sommer les différences pour trouver $u_n$.**

Pour $n\ge1$, on somme l'égalité précédente pour $k$ allant de $0$ à $n-1$ :
$$u_n-u_0=\sum_{k=0}^{n-1}(u_{k+1}-u_k)=\sum_{k=0}^{n-1}2^{k+1}=2\sum_{k=0}^{n-1}2^k=2\times\frac{2^n-1}{2-1}=2^{n+1}-2.$$
Comme $u_0=3$, on obtient
$$u_n=3+2^{n+1}-2=2^{n+1}+1.$$
La formule donne aussi $u_0=2^1+1=3$, elle est donc valable pour tout $n\ge0$.

**Étape 5 — Vérifier sur les premiers termes.**

On a $u_0=3$, puis $u_1=u_0+v_0=3+2=5$ et $u_2=u_1+v_1=5+4=9$. La formule donne $u_1=2^2+1=5$ et $u_2=2^3+1=9$ : les résultats coïncident.

> **Conclusion.** Pour tout entier naturel $n$, on a $u_n=2^{n+1}+1$, ce qui s'écrit $u_n=\boxed{2^{(n+1)}+1}$.
`,
  "exp-matrices-ex28": r`
**Étape 1 — Poser $N=A-I_2$ et vérifier que $N^2=0$.**

On a $A=\begin{pmatrix}3&1\\ -4&-1\end{pmatrix}$, donc
$$N=A-I_2=\begin{pmatrix}3-1&1\\ -4&-1-1\end{pmatrix}=\begin{pmatrix}2&1\\ -4&-2\end{pmatrix}.$$
Calculons son carré :
$$N^2=\begin{pmatrix}2&1\\ -4&-2\end{pmatrix}\begin{pmatrix}2&1\\ -4&-2\end{pmatrix}=\begin{pmatrix}2\times2+1\times(-4)&2\times1+1\times(-2)\\ -4\times2+(-2)\times(-4)&-4\times1+(-2)\times(-2)\end{pmatrix}=\begin{pmatrix}0&0\\ 0&0\end{pmatrix}.$$
La matrice $N=A-I_2$ est donc nilpotente : $N^2=0$, et $A=I_2+N$.

**Étape 2 — Développer $A^{10}$ par la formule du binôme.**

La matrice identité $I_2$ commute avec $N$. Comme $N^2=0$, tous les termes de la formule du binôme contenant $N^2$, $N^3$, etc. sont nuls :
$$A^{10}=(I_2+N)^{10}=I_2^{10}+\binom{10}{1}I_2^9N+\binom{10}{2}I_2^8N^2+\cdots+N^{10}=I_2+10N.$$
Ainsi
$$A^{10}=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}+10\begin{pmatrix}2&1\\ -4&-2\end{pmatrix}=\begin{pmatrix}1+20&10\\ -40&1-20\end{pmatrix}=\begin{pmatrix}21&10\\ -40&-19\end{pmatrix}.$$

**Étape 3 — Sommer tous les coefficients.**

La somme de tous les coefficients de $A^{10}$ vaut
$$21+10+(-40)+(-19)=31-59=-28.$$

**Étape 4 — Contrôler la méthode sur $A^2$.**

La même formule donne $A^2=I_2+2N=\begin{pmatrix}5&2\\ -8&-3\end{pmatrix}$. Or le calcul direct donne $A^2=\begin{pmatrix}3&1\\ -4&-1\end{pmatrix}\begin{pmatrix}3&1\\ -4&-1\end{pmatrix}=\begin{pmatrix}9-4&3-1\\ -12+4&-4+1\end{pmatrix}=\begin{pmatrix}5&2\\ -8&-3\end{pmatrix}$, ce qui valide la formule $A^n=I_2+nN$.

> **Conclusion.** La somme de tous les coefficients de $A^{10}$ vaut $\boxed{-28}$.
`,
  "exp-matrices-ex29": r`
**Étape 1 — Écrire $A=I_2+N$ et vérifier que $N^2=0$.**

Pour $A=\begin{pmatrix}2&-1\\ 1&0\end{pmatrix}$, posons
$$N=A-I_2=\begin{pmatrix}2-1&-1\\ 1&0-1\end{pmatrix}=\begin{pmatrix}1&-1\\ 1&-1\end{pmatrix}.$$
Alors
$$N^2=\begin{pmatrix}1&-1\\ 1&-1\end{pmatrix}\begin{pmatrix}1&-1\\ 1&-1\end{pmatrix}=\begin{pmatrix}1\times1-1\times1&1\times(-1)+(-1)\times(-1)\\ 1\times1-1\times1&1\times(-1)+(-1)\times(-1)\end{pmatrix}=\begin{pmatrix}0&0\\ 0&0\end{pmatrix}.$$

**Étape 2 — Appliquer la formule du binôme.**

Comme $I_2$ et $N$ commutent et $N^2=0$, pour tout entier $n\ge1$ :
$$A^n=(I_2+N)^n=I_2+nN+\binom{n}{2}N^2+\cdots+N^n=I_2+nN.$$
Donc
$$A^n=\begin{pmatrix}1&0\\ 0&1\end{pmatrix}+n\begin{pmatrix}1&-1\\ 1&-1\end{pmatrix}=\begin{pmatrix}1+n&-n\\ n&1-n\end{pmatrix}.$$

**Étape 3 — Remplacer $n$ par $2026$.**

$$A^{2026}=\begin{pmatrix}1+2026&-2026\\ 2026&1-2026\end{pmatrix}=\begin{pmatrix}2027&-2026\\ 2026&-2025\end{pmatrix}.$$
C'est exactement la proposition A.

**Étape 4 — Éliminer les autres propositions et vérifier.**

- La proposition B, $\begin{pmatrix}2027&-2026\\ 2026&-2027\end{pmatrix}$, a un coefficient $(2,2)$ égal à $-2027$ au lieu de $1-2026=-2025$.
- La proposition C, $\begin{pmatrix}2026&-2026\\ 2026&-2025\end{pmatrix}$, a un coefficient $(1,1)$ égal à $2026$ au lieu de $1+2026=2027$.
- La proposition D, $\begin{pmatrix}2027&2026\\ -2026&-2025\end{pmatrix}$, a inversé les signes des coefficients hors de la diagonale.

Vérification sur $n=2$ : la formule donne $\begin{pmatrix}3&-2\\ 2&-1\end{pmatrix}$, et le calcul direct donne $A^2=\begin{pmatrix}2&-1\\ 1&0\end{pmatrix}\begin{pmatrix}2&-1\\ 1&0\end{pmatrix}=\begin{pmatrix}4-1&-2\\ 2&-1\end{pmatrix}=\begin{pmatrix}3&-2\\ 2&-1\end{pmatrix}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\begin{pmatrix}2027&-2026\\ 2026&-2025\end{pmatrix}$ ».
`,
};
