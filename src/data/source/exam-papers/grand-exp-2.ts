import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Maths expertes n°2.
 * Quatre exercices : nombres complexes (équation avec conjugué, triangle rectangle isocèle),
 * arithmétique (Bézout, Gauss, équation diophantienne), matrices de Fibonacci,
 * graphes et chaînes de Markov (marche aléatoire sur un pentagone).
 */
export const grandExp2: Exam = {
  id: "grand-exp-2",
  levelId: "expertes",
  title: "Devoir type LLG / Henry-IV — Maths expertes n°2",
  kind: "grand",
  durationMin: 180,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) : nombres complexes, arithmétique (Bézout et Gauss), matrices de Fibonacci, graphes et chaînes de Markov. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Nombres complexes", "Arithmétique", "Matrices", "Chaînes de Markov"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Complexes : conjugué, rotation et triangle rectangle isocèle",
      statement: r`Le plan complexe est muni d'un repère orthonormé direct $(O;\vec{u},\vec{v})$. Pour tout nombre complexe $z$, on note $\bar z$ son conjugué.

On considère l'équation $(E) : z^2 = 2\bar z$.

Dans les questions 3 et 4, on considère les points $A$ et $B$ d'affixes respectives $a = 4 - i$ et $b = 1 + 2i$, et l'on note $C$ l'image de $A$ par la rotation de centre $B$ et d'angle $\dfrac{\pi}{2}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb C$ l'équation $(E) : z^2 = 2\bar z$. Combien de solutions distinctes $(E)$ admet-elle dans $\mathbb C$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`On écrit $z = x + iy$ avec $x$ et $y$ réels. Alors $\bar z = x - iy$, et l'équation $(E)$ devient :
$$x^2 - y^2 + 2ixy = 2x - 2iy.$$
En identifiant parties réelle et imaginaire, on obtient le système :
$$\begin{cases} x^2 - y^2 = 2x \\ 2xy = -2y \end{cases} \iff \begin{cases} x^2 - y^2 = 2x \\ y(x + 1) = 0. \end{cases}$$
La seconde équation donne $y = 0$ ou $x = -1$.

- Si $y = 0$, la première équation devient $x^2 = 2x$, soit $x(x - 2) = 0$, d'où $x = 0$ ou $x = 2$ : on obtient $z = 0$ ou $z = 2$.
- Si $x = -1$, la première équation devient $1 - y^2 = -2$, soit $y^2 = 3$, d'où $y = \sqrt{3}$ ou $y = -\sqrt{3}$ : on obtient $z = -1 + i\sqrt{3}$ ou $z = -1 - i\sqrt{3}$.

L'ensemble des solutions de $(E)$ est donc
$$S = \{0\,;\,2\,;\,-1 + i\sqrt{3}\,;\,-1 - i\sqrt{3}\}.$$
L'équation $(E)$ n'est pas une équation polynomiale en $z$ (le conjugué $\bar z$ y figure) : le nombre de solutions n'est donc pas limité par le degré $2$ apparent. Il y a $4$ solutions distinctes dans $\mathbb C$. La réponse est $4$.`,
          skills: ["Nombres complexes", "Équation avec conjugué", "Forme algébrique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          options: [
            r`Les points images des solutions non nulles de $(E)$ forment un triangle équilatéral dont le centre est $O$.`,
            r`Les points images des quatre solutions de $(E)$ forment un triangle équilatéral.`,
            r`Les points images des solutions de $(E)$ sont alignés.`,
            r`Les points images des solutions non nulles de $(E)$ forment un triangle rectangle isocèle.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Les solutions non nulles de $(E)$ sont $z_1 = 2$, $z_2 = -1 + i\sqrt{3}$ et $z_3 = -1 - i\sqrt{3}$.

On remarque que $|z_1| = |z_2| = |z_3| = 2$ : les images $M_1$, $M_2$, $M_3$ de ces trois solutions sont donc situées sur le cercle de centre $O$ et de rayon $2$. De plus,
$$z_2 = 2\left(-\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 2e^{2i\pi/3}, \qquad z_3 = 2\left(-\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right) = 2e^{-2i\pi/3}.$$
Ainsi $M_2$ et $M_3$ sont les images de $M_1$ par les rotations de centre $O$ et d'angles respectifs $\dfrac{2\pi}{3}$ et $-\dfrac{2\pi}{3}$ : les trois points $M_1$, $M_2$, $M_3$ sont régulièrement répartis sur le cercle de centre $O$, donc forment un triangle équilatéral dont le centre est $O$. On peut aussi calculer les longueurs :
$$|z_1 - z_2| = |3 - i\sqrt{3}| = \sqrt{9 + 3} = 2\sqrt{3}, \qquad |z_2 - z_3| = |2i\sqrt{3}| = 2\sqrt{3}, \qquad |z_1 - z_3| = |3 + i\sqrt{3}| = 2\sqrt{3}.$$
Le triangle $M_1M_2M_3$ est bien équilatéral, et son centre (centre du cercle circonscrit et centre de gravité, puisque $\frac{z_1 + z_2 + z_3}{3} = \frac{2 - 1 - 1 + i(\sqrt{3} - \sqrt{3})}{3} = 0$) est $O$. La première affirmation est donc vraie.

Les autres affirmations sont fausses :

- $z = 0$ est aussi solution de $(E)$, donc $O$ est l'image d'une des quatre solutions : les quatre points images ne sont pas les sommets d'un triangle ;
- les points $O$, $M_1$ et $M_2$ ne sont pas alignés, puisque $z_2 = -1 + i\sqrt{3}$ n'est pas réel ;
- le triangle $M_1M_2M_3$ est équilatéral, donc pas rectangle.

La seule affirmation vraie est la première.`,
          skills: ["Nombres complexes", "Interprétation géométrique", "Triangle équilatéral"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'affixe $c$ du point $C$, image de $A$ par la rotation de centre $B$ et d'angle $\dfrac{\pi}{2}$. Quelle est la partie imaginaire de $c$ ?`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.25,
          solution: r`La rotation de centre $B$ et d'angle $\dfrac{\pi}{2}$ a pour écriture complexe
$$z' - b = e^{i\pi/2}(z - b) = i(z - b), \qquad \text{soit} \qquad z' = b + i(z - b).$$
Appliquée à $z = a = 4 - i$, avec $b = 1 + 2i$, on obtient :
$$c = b + i(a - b) = 1 + 2i + i\bigl((4 - i) - (1 + 2i)\bigr) = 1 + 2i + i(3 - 3i).$$
Or $i(3 - 3i) = 3i - 3i^2 = 3i + 3 = 3 + 3i$, donc
$$c = 1 + 2i + 3 + 3i = 4 + 5i.$$
Ainsi $c = 4 + 5i$ et $\operatorname{Im}(c) = 5$. La réponse est $5$.`,
          skills: ["Nombres complexes", "Rotation", "Écriture complexe"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que le triangle $ABC$ est rectangle et isocèle en $B$. En déduire la valeur exacte de l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.25,
          solution: r`Calculons les affixes des vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ :
$$z_{\overrightarrow{BA}} = a - b = (4 - i) - (1 + 2i) = 3 - 3i, \qquad z_{\overrightarrow{BC}} = c - b = (4 + 5i) - (1 + 2i) = 3 + 3i.$$
On vérifie que $z_{\overrightarrow{BC}} = i\,z_{\overrightarrow{BA}}$ : en effet,
$$i\,z_{\overrightarrow{BA}} = i(3 - 3i) = 3i - 3i^2 = 3i + 3 = 3 + 3i = z_{\overrightarrow{BC}}.$$
On en déduit deux choses :

- $BC = |z_{\overrightarrow{BC}}| = |i\,z_{\overrightarrow{BA}}| = |i| \times |z_{\overrightarrow{BA}}| = BA$ : le triangle $ABC$ est isocèle en $B$ ;
- $z_{\overrightarrow{BC}} = i\,z_{\overrightarrow{BA}}$ signifie que $\overrightarrow{BC}$ est l'image de $\overrightarrow{BA}$ par la rotation d'angle $\dfrac{\pi}{2}$, donc $(\overrightarrow{BA}, \overrightarrow{BC}) \equiv \dfrac{\pi}{2} \pmod{2\pi}$ : le triangle $ABC$ est rectangle en $B$.

On a donc $BA = BC = \sqrt{3^2 + (-3)^2} = \sqrt{18} = 3\sqrt{2}$, et l'aire du triangle $ABC$ vaut
$$\mathcal{A} = \frac{BA \times BC}{2} = \frac{3\sqrt{2} \times 3\sqrt{2}}{2} = \frac{18}{2} = 9.$$
Contrôle : $z_{\overrightarrow{AC}} = c - a = 6i$, donc $AC = 6$ et $AB^2 + BC^2 = 18 + 18 = 36 = AC^2$ ; pour un triangle rectangle isocèle en $B$ d'hypoténuse $6$, l'aire vaut $\frac{AC^2}{4} = \frac{36}{4} = 9$. La réponse est $9$.`,
          skills: ["Nombres complexes", "Triangle rectangle isocèle", "Aire"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Arithmétique : Bézout, Gauss et équation diophantienne",
      statement: r`On considère l'équation diophantienne $(E) : 23X + 17Y = 8$, où $X$ et $Y$ sont des entiers relatifs.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $23$ et $17$ sont premiers entre eux, puis déterminer l'entier $u \in \{1\,;\,2\,;\,\ldots\,;\,16\}$ tel que $23u \equiv 1 \pmod{17}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`Appliquons l'algorithme d'Euclide à $23$ et $17$ :
$$23 = 1 \times 17 + 6, \qquad 17 = 2 \times 6 + 5, \qquad 6 = 1 \times 5 + 1, \qquad 5 = 5 \times 1 + 0.$$
Le dernier reste non nul est $1$, donc $23$ et $17$ sont premiers entre eux.

Remontons l'algorithme pour obtenir une relation de Bézout :
$$1 = 6 - 5 = 6 - (17 - 2 \times 6) = 3 \times 6 - 17 = 3(23 - 17) - 17 = 3 \times 23 - 4 \times 17.$$
Ainsi $23 \times 3 + 17 \times (-4) = 1$. En réduisant modulo $17$, on obtient $23 \times 3 \equiv 1 \pmod{17}$ (en effet $23 \equiv 6$ et $6 \times 3 = 18 \equiv 1$). L'entier $u = 3$ convient.

C'est le seul entier de $\{1\,;\,\ldots\,;\,16\}$ qui convient : si $23u \equiv 1 \pmod{17}$, alors $23(u - 3) \equiv 0 \pmod{17}$ ; comme $17$ divise $23(u-3)$ et que $17$ est premier avec $23$, le lemme de Gauss entraîne $17 \mid (u - 3)$, c'est-à-dire $u \equiv 3 \pmod{17}$. La réponse est $u = 3$.`,
          skills: ["Arithmétique", "Algorithme d'Euclide", "Bézout", "Congruences"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Justifier que l'équation $(E)$ possède (au moins) une solution, puis déterminer l'unique solution $(X_0\,;\,Y_0)$ de $(E)$ telle que $0 \leqslant X_0 \leqslant 16$. Quelle est la valeur de $X_0$ ?`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 1, $23 \times 3 + 17 \times (-4) = 1$. En multipliant cette égalité par $8$ :
$$23 \times 24 + 17 \times (-32) = 8,$$
donc le couple $(24\,;\,-32)$ est solution de $(E)$ : l'équation possède bien au moins une solution.

Soit $(X_0\,;\,Y_0)$ une solution de $(E)$ telle que $0 \leqslant X_0 \leqslant 16$. En réduisant l'égalité $23X_0 + 17Y_0 = 8$ modulo $17$, on obtient
$$23X_0 \equiv 8 \pmod{17}, \qquad \text{soit} \qquad 6X_0 \equiv 8 \pmod{17}.$$
Comme $3$ est l'inverse de $6$ modulo $17$ (question 1), en multipliant par $3$ :
$$X_0 \equiv 3 \times 6X_0 \equiv 3 \times 8 = 24 \equiv 7 \pmod{17}.$$
Parmi les entiers $0, 1, \ldots, 16$, un seul est congru à $7$ modulo $17$ : il s'agit de $X_0 = 7$. On détermine alors $Y_0$ :
$$23 \times 7 + 17Y_0 = 8 \implies 161 + 17Y_0 = 8 \implies 17Y_0 = -153 \implies Y_0 = -9.$$
Le couple $(7\,;\,-9)$ est bien solution de $(E)$ puisque $23 \times 7 + 17 \times (-9) = 161 - 153 = 8$. L'unique solution vérifiant $0 \leqslant X_0 \leqslant 16$ est donc $(7\,;\,-9)$, et $X_0 = 7$. La réponse est $7$.`,
          skills: ["Arithmétique", "Équation diophantienne", "Congruences"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que les solutions de $(E)$ sont exactement les couples $(7 + 17k\,;\,-9 - 23k)$ où $k \in \mathbb Z$. En notant $x$ un entier relatif, exprimer $Y$ en fonction de $x$ pour que le couple $(7 + 17x\,;\,Y)$ soit solution de $(E)$.`,
          answer: { type: "expression", expected: "-23*x-9" },
          points: 1.25,
          solution: r`Montrons d'abord que, pour tout $k \in \mathbb Z$, le couple $(7 + 17k\,;\,-9 - 23k)$ est solution de $(E)$ :
$$23(7 + 17k) + 17(-9 - 23k) = 161 + 391k - 153 - 391k = 8.$$

Réciproquement, soit $(X\,;\,Y)$ une solution de $(E)$. Comme $23 \times 7 + 17 \times (-9) = 8$, en soustrayant membre à membre les deux égalités :
$$23(X - 7) + 17(Y + 9) = 0, \qquad \text{donc} \qquad 23(X - 7) = 17(-Y - 9).$$
Ainsi $17$ divise $23(X - 7)$. Comme $17$ et $23$ sont premiers entre eux, le lemme de Gauss donne $17 \mid (X - 7)$ : il existe $k \in \mathbb Z$ tel que $X - 7 = 17k$, c'est-à-dire $X = 7 + 17k$. En reportant dans l'égalité précédente et en divisant par $17$ :
$$23k = -Y - 9, \qquad \text{soit} \qquad Y = -9 - 23k.$$
Les solutions de $(E)$ sont donc exactement les couples $(7 + 17k\,;\,-9 - 23k)$ avec $k \in \mathbb Z$.

En notant $x$ le paramètre entier, lorsque $X = 7 + 17x$, on obtient $Y = -9 - 23x$. L'expression demandée est donc $-23x - 9$.`,
          skills: ["Arithmétique", "Gauss", "Équation diophantienne", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le plus petit entier naturel non nul $n$ tel que $17$ divise $23n + 8$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Cherchons les entiers $n$ tels que $23n + 8 \equiv 0 \pmod{17}$. Comme $23 \equiv 6 \pmod{17}$, cela équivaut à
$$6n + 8 \equiv 0 \pmod{17}, \qquad \text{soit} \qquad 6n \equiv -8 \equiv 9 \pmod{17}.$$
D'après la question 1, $3$ est l'inverse de $6$ modulo $17$ ($6 \times 3 = 18 \equiv 1 \pmod{17}$). En multipliant par $3$ :
$$n \equiv 3 \times 9 = 27 \equiv 10 \pmod{17}.$$

On peut aussi rédiger la même étape avec le lemme de Gauss. Comme $23n + 8 = 17n + (6n + 8)$, on a $17 \mid (23n + 8) \iff 17 \mid (6n + 8)$. Or
$$3(6n + 8) = 18n + 24 = (n + 7) + 17(n + 1).$$
Comme $3$ est premier avec $17$, le lemme de Gauss donne
$$17 \mid (6n + 8) \iff 17 \mid 3(6n + 8) \iff 17 \mid (n + 7) \iff n \equiv -7 \equiv 10 \pmod{17}.$$

Les entiers cherchés sont donc $10$, $27$, $44$, etc. Le plus petit entier naturel non nul est $n = 10$. Vérification : $23 \times 10 + 8 = 238 = 17 \times 14$. La réponse est $10$.`,
          skills: ["Arithmétique", "Gauss", "Congruences", "Divisibilité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Matrices de Fibonacci",
      statement: r`On définit la suite de Fibonacci $(F_n)$ par $F_0 = 0$, $F_1 = 1$ et, pour tout entier $n \geqslant 0$,
$$F_{n+2} = F_{n+1} + F_n.$$
On considère les matrices $A = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}$ et $I = \begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix}$. Pour tout réel $x$, on pose enfin $M(x) = A - xI$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $\det(A)$. Que peut-on en déduire pour la matrice $A$ ?`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1,
          solution: r`Pour une matrice $2 \times 2$ de la forme $\begin{pmatrix}a & b\\ c & d\end{pmatrix}$, le déterminant vaut $ad - bc$. Ici,
$$\det(A) = 1 \times 0 - 1 \times 1 = -1.$$
Comme $\det(A) = -1 \neq 0$, la matrice $A$ est inversible. La réponse est $-1$.`,
          skills: ["Matrices", "Déterminant", "Inversibilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Démontrer par récurrence que, pour tout entier $n \geqslant 1$, on a $A^n = \begin{pmatrix}F_{n+1} & F_n\\ F_n & F_{n-1}\end{pmatrix}$. En déduire la valeur de $F_{12}$.`,
          answer: { type: "numeric", value: 144, tolerance: 0 },
          points: 1.25,
          solution: r`**Initialisation.** Pour $n = 1$,
$$A^1 = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} \qquad \text{et} \qquad \begin{pmatrix}F_2 & F_1\\ F_1 & F_0\end{pmatrix} = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix},$$
car $F_2 = F_1 + F_0 = 1$. La propriété est donc vraie au rang $1$.

**Hérédité.** Supposons que, pour un certain entier $n \geqslant 1$, on ait $A^n = \begin{pmatrix}F_{n+1} & F_n\\ F_n & F_{n-1}\end{pmatrix}$. Alors, en utilisant $A^{n+1} = A^n A$ :
$$A^{n+1} = \begin{pmatrix}F_{n+1} & F_n\\ F_n & F_{n-1}\end{pmatrix}\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} = \begin{pmatrix}F_{n+1} + F_n & F_{n+1}\\ F_n + F_{n-1} & F_n\end{pmatrix} = \begin{pmatrix}F_{n+2} & F_{n+1}\\ F_{n+1} & F_n\end{pmatrix},$$
car $F_{n+2} = F_{n+1} + F_n$ et $F_{n+1} = F_n + F_{n-1}$ pour $n \geqslant 1$ (la relation $F_{k+2} = F_{k+1} + F_k$ appliquée à $k = n - 1$). La propriété est donc héréditaire.

**Conclusion.** Par le principe de récurrence, pour tout entier $n \geqslant 1$,
$$A^n = \begin{pmatrix}F_{n+1} & F_n\\ F_n & F_{n-1}\end{pmatrix}.$$

Le coefficient situé à la première ligne et à la deuxième colonne de $A^{12}$ est $F_{12}$. Calculons les termes de la suite : $F_0 = 0$, $F_1 = 1$, $F_2 = 1$, $F_3 = 2$, $F_4 = 3$, $F_5 = 5$, $F_6 = 8$, $F_7 = 13$, $F_8 = 21$, $F_9 = 34$, $F_{10} = 55$, $F_{11} = 89$, $F_{12} = 144$. Ainsi $F_{12} = 144$. La réponse est $144$.`,
          skills: ["Matrices", "Récurrence", "Suite de Fibonacci"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Exprimer $\det(M(x))$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2-x-1" },
          points: 1.25,
          solution: r`On a
$$M(x) = A - xI = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} - \begin{pmatrix}x & 0\\ 0 & x\end{pmatrix} = \begin{pmatrix}1 - x & 1\\ 1 & -x\end{pmatrix}.$$
Le déterminant de $M(x)$ vaut donc
$$\det(M(x)) = (1 - x)(-x) - 1 \times 1 = -x + x^2 - 1 = x^2 - x - 1.$$
L'expression demandée, en fonction de $x$, est $x^2 - x - 1$.`,
          skills: ["Matrices", "Déterminant", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Pour tout entier $n \geqslant 1$, la matrice $A^n$ est symétrique.`,
            r`Pour tout entier $n \geqslant 1$, $\det(A^n) = 1$.`,
            r`$A$ est inversible et $A^{-1} = \begin{pmatrix}0 & 1\\ 1 & -1\end{pmatrix}$.`,
            r`Pour tout entier $n \geqslant 1$, $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$.`,
            r`Pour tout entier $n \geqslant 1$, $A^n = \begin{pmatrix}F_n & F_{n+1}\\ F_{n+1} & F_{n+2}\end{pmatrix}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.5,
          solution: r`Étudions chacune des cinq propositions.

**Proposition 1 (vraie).** D'après la question 2, pour tout $n \geqslant 1$,
$$A^n = \begin{pmatrix}F_{n+1} & F_n\\ F_n & F_{n-1}\end{pmatrix}.$$
Les coefficients situés de part et d'autre de la diagonale sont tous deux égaux à $F_n$ : la matrice $A^n$ est donc symétrique pour tout $n \geqslant 1$.

**Proposition 2 (fausse).** Par multiplicativité du déterminant, $\det(A^n) = (\det A)^n = (-1)^n$. Cette valeur vaut $1$ lorsque $n$ est pair, mais $-1$ lorsque $n$ est impair : pour $n = 1$, $\det(A) = -1 \neq 1$. La proposition est donc fausse.

**Proposition 3 (vraie).** Calculons le produit :
$$A \begin{pmatrix}0 & 1\\ 1 & -1\end{pmatrix} = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}\begin{pmatrix}0 & 1\\ 1 & -1\end{pmatrix} = \begin{pmatrix}1 \times 0 + 1 \times 1 & 1 \times 1 + 1 \times (-1)\\ 1 \times 0 + 0 \times 1 & 1 \times 1 + 0 \times (-1)\end{pmatrix} = \begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix} = I.$$
Comme $\det(A) = -1 \neq 0$, $A$ est inversible, et l'égalité précédente prouve que $A^{-1} = \begin{pmatrix}0 & 1\\ 1 & -1\end{pmatrix}$. La proposition est vraie.

**Proposition 4 (vraie).** D'après la question 2, pour tout $n \geqslant 1$,
$$\det(A^n) = \det\begin{pmatrix}F_{n+1} & F_n\\ F_n & F_{n-1}\end{pmatrix} = F_{n+1}F_{n-1} - F_n^2.$$
Or, par multiplicativité du déterminant, $\det(A^n) = (\det A)^n = (-1)^n$. On obtient donc
$$F_{n+1}F_{n-1} - F_n^2 = (-1)^n \qquad \text{pour tout } n \geqslant 1.$$
La proposition est vraie. (Contrôle pour $n = 2$ : $F_3F_1 - F_2^2 = 2 \times 1 - 1 = 1 = (-1)^2$.)

**Proposition 5 (fausse).** Pour $n = 1$, la matrice proposée vaut
$$\begin{pmatrix}F_1 & F_2\\ F_2 & F_3\end{pmatrix} = \begin{pmatrix}1 & 1\\ 1 & 2\end{pmatrix} \neq \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} = A.$$
La formule correcte est celle établie à la question 2, où les indices sont décalés : le coefficient en bas à droite est $F_{n-1}$ et non $F_{n+2}$.

Les propositions vraies sont donc les propositions 1, 3 et 4.`,
          skills: ["Matrices", "Déterminant", "Récurrence", "Suite de Fibonacci"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Graphes et chaînes de Markov : marche aléatoire sur un pentagone",
      statement: r`Un jardin est constitué de cinq points $A$, $B$, $C$, $D$ et $E$ disposés en pentagone régulier et reliés par les côtés du pentagone. Une puce se déplace au hasard : à chaque étape, depuis un sommet, elle saute vers l'un des deux sommets voisins, chacun avec la probabilité $\dfrac{1}{2}$. À l'instant $0$, la puce se trouve en $A$.

Pour tout entier $n \geqslant 0$, on note $X_n = \bigl(p_n(A), p_n(B), p_n(C), p_n(D), p_n(E)\bigr)$ la loi de la position de la puce après $n$ étapes, et $P$ la matrice de transition de cette chaîne de Markov, les lignes et les colonnes étant rangées dans l'ordre $A, B, C, D, E$ (ainsi $X_{n+1} = X_n P$).`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer $X_1$ et $X_2$. En déduire la probabilité que la puce se trouve en $A$ après deux étapes.`,
          answer: { type: "numeric", value: 0.5 },
          points: 1,
          solution: r`Le coefficient de la ligne $i$ et de la colonne $j$ de $P$ est la probabilité de passer du sommet $i$ au sommet $j$ en une étape. En rangeant les sommets dans l'ordre $A, B, C, D, E$ :
$$P = \begin{pmatrix}0 & \frac{1}{2} & 0 & 0 & \frac{1}{2}\\ \frac{1}{2} & 0 & \frac{1}{2} & 0 & 0\\ 0 & \frac{1}{2} & 0 & \frac{1}{2} & 0\\ 0 & 0 & \frac{1}{2} & 0 & \frac{1}{2}\\ \frac{1}{2} & 0 & 0 & \frac{1}{2} & 0\end{pmatrix}.$$
Chaque ligne a pour somme $1$ : $P$ est bien une matrice stochastique.

Partant de $A$, on a $X_0 = (1, 0, 0, 0, 0)$, donc
$$X_1 = X_0 P = \left(0, \frac{1}{2}, 0, 0, \frac{1}{2}\right) :$$
après une étape, la puce est en $B$ ou en $E$, avec la probabilité $\frac{1}{2}$ chacune.

Pour $X_2 = X_1 P$, on combine les lignes $B$ et $E$ de $P$ :
$$X_2 = \frac{1}{2}\left(\frac{1}{2}, 0, \frac{1}{2}, 0, 0\right) + \frac{1}{2}\left(\frac{1}{2}, 0, 0, \frac{1}{2}, 0\right) = \left(\frac{1}{2}, 0, \frac{1}{4}, \frac{1}{4}, 0\right).$$
Ainsi $p_2(A) = \frac{1}{2}$ : la puce revient en $A$ après deux étapes avec la probabilité $\frac{1}{2}$ (trajets $A \to B \to A$ et $A \to E \to A$, de probabilité $\frac{1}{4}$ chacun). La réponse est $\frac{1}{2}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Loi de probabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer $X_3$. En déduire la probabilité que la puce se trouve en $B$ après trois étapes.`,
          answer: { type: "numeric", value: 0.375 },
          points: 1.5,
          solution: r`On utilise $X_3 = X_2 P$ et la loi $X_2 = \left(\frac{1}{2}, 0, \frac{1}{4}, \frac{1}{4}, 0\right)$ obtenue à la question 1 : seules les lignes $A$, $C$ et $D$ de $P$ interviennent.
$$X_3 = \frac{1}{2}L_A + \frac{1}{4}L_C + \frac{1}{4}L_D.$$
Or
$$L_A = \left(0, \frac{1}{2}, 0, 0, \frac{1}{2}\right), \qquad L_C = \left(0, \frac{1}{2}, 0, \frac{1}{2}, 0\right), \qquad L_D = \left(0, 0, \frac{1}{2}, 0, \frac{1}{2}\right),$$
d'où
$$X_3 = \left(0, \frac{1}{4}, 0, 0, \frac{1}{4}\right) + \left(0, \frac{1}{8}, 0, \frac{1}{8}, 0\right) + \left(0, 0, \frac{1}{8}, 0, \frac{1}{8}\right) = \left(0, \frac{3}{8}, \frac{1}{8}, \frac{1}{8}, \frac{3}{8}\right).$$
Contrôle : la somme des coefficients vaut $\frac{3}{8} + \frac{1}{8} + \frac{1}{8} + \frac{3}{8} = 1$. En particulier, $p_3(B) = \frac{3}{8}$ : la puce se trouve en $B$ après trois étapes avec la probabilité $\frac{3}{8}$. On retrouve ce résultat en dénombrant les trajets de longueur $3$ se terminant en $B$ : $A \to B \to A \to B$, $A \to E \to A \to B$ et $A \to B \to C \to B$, chacun de probabilité $\frac{1}{8}$. La réponse est $\frac{3}{8}$.`,
          skills: ["Chaînes de Markov", "Matrice de transition", "Calcul de probabilités"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          options: [
            r`La distribution $\pi = \left(\frac{1}{2}\,;\,0\,;\,\frac{1}{4}\,;\,\frac{1}{4}\,;\,0\right)$ est une distribution stationnaire.`,
            r`La distribution $\pi = \left(\frac{1}{5}\,;\,\frac{1}{5}\,;\,\frac{1}{5}\,;\,\frac{1}{5}\,;\,\frac{1}{5}\right)$ est l'unique distribution stationnaire.`,
            r`La chaîne possède une infinité de distributions stationnaires.`,
            r`La chaîne est périodique de période $2$ et ne possède donc aucune distribution stationnaire.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`Une distribution stationnaire (ou état stable) est une matrice ligne de probabilités $\pi = (\pi_A, \pi_B, \pi_C, \pi_D, \pi_E)$ telle que $\pi P = \pi$.

**Existence.** Posons $\pi = \left(\frac{1}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{5}\right)$. Chaque colonne de $P$ comporte deux coefficients égaux à $\frac{1}{2}$ et trois coefficients nuls, donc la somme de chaque colonne vaut $1$ (d'ailleurs $P$ est symétrique, donc la somme de chaque ligne vaut aussi $1$). Ainsi
$$\pi P = \frac{1}{5}(1, 1, 1, 1, 1) = \pi,$$
et $\pi$ est bien une distribution stationnaire.

**Unicité.** Soit $\mu = (\mu_A, \mu_B, \mu_C, \mu_D, \mu_E)$ une distribution stationnaire et soit $M = \max(\mu_A, \mu_B, \mu_C, \mu_D, \mu_E)$, atteint en un sommet $i$. La relation $\mu P = \mu$ donne, pour ce sommet,
$$\mu_i = \frac{1}{2}\bigl(\mu_{i-1} + \mu_{i+1}\bigr),$$
où $i - 1$ et $i + 1$ désignent les deux voisins de $i$ sur le pentagone. Comme $\mu_{i-1} \leqslant M$ et $\mu_{i+1} \leqslant M$ avec $\mu_i = M$, l'égalité $\frac{1}{2}(\mu_{i-1} + \mu_{i+1}) = M$ impose $\mu_{i-1} = \mu_{i+1} = M$. Le maximum se propage donc aux deux voisins de $i$, puis aux leurs, et finalement aux cinq sommets : toutes les composantes de $\mu$ valent $M$. Comme la somme des probabilités vaut $1$, on obtient $5M = 1$, donc $M = \frac{1}{5}$. L'unique distribution stationnaire est donc $\pi = \left(\frac{1}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{5}\right)$.

**Les autres affirmations sont fausses.**

- La distribution $\left(\frac{1}{2}, 0, \frac{1}{4}, \frac{1}{4}, 0\right)$ est la loi $X_2$ de la puce, pas un état stable : d'après la question 2, $X_2 P = X_3 = \left(0, \frac{3}{8}, \frac{1}{8}, \frac{1}{8}, \frac{3}{8}\right) \neq X_2$.
- L'état stable étant unique, la chaîne ne possède pas une infinité de distributions stationnaires.
- Enfin, la chaîne n'est pas périodique de période $2$ : la puce peut revenir en $A$ en $2$ pas ($A \to B \to A$), mais aussi en $5$ pas ($A \to B \to C \to D \to E \to A$), donc le pgcd des temps de retour en $A$ vaut $1$. De plus, une chaîne périodique de période $2$ peut très bien posséder une distribution stationnaire (par exemple la marche aléatoire sur un cycle à $4$ sommets).

La seule affirmation vraie est donc la deuxième.`,
          skills: ["Chaînes de Markov", "Distribution stationnaire", "État stable"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On modifie maintenant la marche : lorsque la puce est en $A$, elle reste sur place avec la probabilité $x$ (où $0 \leqslant x \leqslant 1$) et saute vers $B$ ou vers $E$ avec la probabilité $\dfrac{1 - x}{2}$ pour chacun ; lorsqu'elle est en $B$, $C$, $D$ ou $E$, elle saute vers chacun de ses deux voisins avec la probabilité $\dfrac{1}{2}$, comme auparavant. On admet que cette nouvelle chaîne possède une unique distribution stationnaire. Exprimer la probabilité stationnaire du sommet $A$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1/(5-4*x)" },
          points: 1.25,
          solution: r`Notons $P_x$ la nouvelle matrice de transition et $\pi = (\pi_A, \pi_B, \pi_C, \pi_D, \pi_E)$ son unique distribution stationnaire. La première ligne de $P_x$ est $\left(x, \frac{1-x}{2}, 0, 0, \frac{1-x}{2}\right)$ ; les quatre autres lignes sont celles de $P$.

Cherchons $\pi$ en imposant les relations de bilan détaillé $\pi_i p_{ij} = \pi_j p_{ji}$ le long des arêtes du pentagone (si ces relations sont vérifiées pour toutes les paires de sommets, alors la somme des flux entrant en chaque sommet égale la somme des flux qui en sortent, c'est-à-dire $\pi P_x = \pi$).

- Entre $A$ et $B$ : $\pi_A \times \dfrac{1 - x}{2} = \pi_B \times \dfrac{1}{2}$, donc $\pi_B = (1 - x)\pi_A$.
- Entre $B$ et $C$ : $\pi_B \times \dfrac{1}{2} = \pi_C \times \dfrac{1}{2}$, donc $\pi_C = \pi_B = (1 - x)\pi_A$.
- Entre $C$ et $D$ : de même, $\pi_D = \pi_C = (1 - x)\pi_A$.
- Entre $D$ et $E$ : de même, $\pi_E = \pi_D = (1 - x)\pi_A$.
- Entre $E$ et $A$ : $\pi_E \times \dfrac{1}{2} = \pi_A \times \dfrac{1 - x}{2}$, ce qui redonne bien $\pi_E = (1 - x)\pi_A$.

On vérifie alors directement que $\pi P_x = \pi$ avec ces valeurs (par exemple la composante en $A$ de $\pi P_x$ vaut $\pi_A x + \pi_B \times \frac{1}{2} + \pi_E \times \frac{1}{2} = \pi_A x + (1 - x)\pi_A = \pi_A$).

En utilisant $\pi_A + \pi_B + \pi_C + \pi_D + \pi_E = 1$ :
$$\pi_A + 4(1 - x)\pi_A = 1, \qquad \text{soit} \qquad \pi_A(5 - 4x) = 1, \qquad \text{d'où} \qquad \pi_A = \frac{1}{5 - 4x}.$$
Comme $0 \leqslant x \leqslant 1$, on a $5 - 4x \geqslant 1 > 0$, donc cette expression est bien définie. Contrôles : pour $x = 0$, on retrouve $\pi_A = \frac{1}{5}$ (marche initiale) ; pour $x = 1$, on obtient $\pi_A = 1$, ce qui est cohérent puisque $A$ est alors absorbant. La probabilité stationnaire du sommet $A$ est donc
$$\pi_A = \frac{1}{5 - 4x}, \qquad \text{soit } \frac{1}{5-4x}.$$`,
          skills: ["Chaînes de Markov", "Distribution stationnaire", "Expression littérale"],
        },
      ],
    },
  ],
};
