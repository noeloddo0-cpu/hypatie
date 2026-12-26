import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour les Maths expertes.
 * Deux problèmes par chapitre.
 */
export const grandsLyceesExpertes: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "exp-complexes-algebrique": [
    {
      title: "Problème type LLG — Puissance d'un quotient de nombres complexes",
      prompt: r`On pose
$$z = \frac{1 + i\sqrt3}{2 - 2i}.$$

1. Déterminer le module et un argument de $1 + i\sqrt3$, puis de $2 - 2i$.
2. En déduire le module et un argument de $z$.
3. Calculer $z^{12}$ à l'aide de la forme trigonométrique.
4. Donner la valeur décimale exacte de $z^{12}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: -0.015625, tolerance: 0 },
      hint: "|1 + i√3| = 2 et arg = π/3 ; |2 − 2i| = 2√2 et arg = −π/4. Donc |z| = 1/√2 et arg z = 7π/12. Élève (1/√2) à la puissance 12 et regarde e^{i7π}.",
      solution: r`1. $|1 + i\sqrt3| = \sqrt{1^2 + (\sqrt3)^2} = \sqrt4 = 2$, et en factorisant par $2$ : $1 + i\sqrt3 = 2\left(\frac12 + i\frac{\sqrt3}{2}\right) = 2e^{i\pi/3}$. De même $|2 - 2i| = \sqrt{4 + 4} = 2\sqrt2$ et $2 - 2i = 2\sqrt2\left(\frac{\sqrt2}{2} - i\frac{\sqrt2}{2}\right) = 2\sqrt2\,e^{-i\pi/4}$.

2. $|z| = \frac{|1 + i\sqrt3|}{|2 - 2i|} = \frac{2}{2\sqrt2} = \frac{1}{\sqrt2}$. Et $\arg z = \arg(1 + i\sqrt3) - \arg(2 - 2i) = \frac{\pi}{3} - \left(-\frac{\pi}{4}\right) = \frac{7\pi}{12} \pmod{2\pi}$. Donc $z = \frac{1}{\sqrt2}e^{i7\pi/12}$.

3. $z^{12} = \left(\frac{1}{\sqrt2}\right)^{12} e^{i\,12 \times 7\pi/12} = \frac{1}{2^6} e^{i7\pi} = \frac{1}{64} \times (-1) = -\frac{1}{64}$.

4. $-\frac{1}{64} = -0{,}015625$.`,
      difficulty: 4,
      points: 5,
      skills: ["Nombres complexes", "Module", "Argument", "Forme trigonométrique", "Puissance"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Équation avec le conjugué",
      prompt: r`On cherche le nombre complexe $z$ tel que
$$z + 2\bar z = 3 + i.$$

1. On écrit $z = x + iy$ avec $x$ et $y$ réels. Exprimer $z + 2\bar z$ en fonction de $x$ et $y$.
2. En identifiant parties réelle et imaginaire, déterminer $z$.
3. Calculer le module et un argument de $z$.
4. Calculer $z^4$ et donner sa valeur exacte. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: -4, tolerance: 0 },
      hint: "z + 2z̄ = (x + iy) + 2(x − iy) = 3x − iy. Identifier avec 3 + i donne x = 1 et y = −1. Alors |z| = √2 et arg z = −π/4.",
      solution: r`1. Avec $z = x + iy$ et $\bar z = x - iy$ : $z + 2\bar z = (x + iy) + 2(x - iy) = 3x - iy$.

2. L'égalité $3x - iy = 3 + i$ donne, en identifiant les parties réelle et imaginaire : $3x = 3$ et $-y = 1$, donc $x = 1$ et $y = -1$. Ainsi $z = 1 - i$.

3. $|z| = \sqrt{1^2 + (-1)^2} = \sqrt2$ et $z = \sqrt2\left(\frac{\sqrt2}{2} - i\frac{\sqrt2}{2}\right) = \sqrt2\,e^{-i\pi/4}$. Un argument de $z$ est donc $-\frac{\pi}{4}$.

4. $z^4 = (\sqrt2)^4 e^{i\,4 \times (-\pi/4)} = 4e^{-i\pi} = 4 \times (-1) = -4$. On peut vérifier directement : $(1 - i)^2 = 1 - 2i + i^2 = -2i$, donc $(1 - i)^4 = (-2i)^2 = 4i^2 = -4$.`,
      difficulty: 4,
      points: 5,
      skills: ["Nombres complexes", "Conjugué", "Module", "Argument", "Équation"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "exp-complexes-geometrie": [
    {
      title: "Problème type LLG — Triangle équilatéral direct",
      prompt: r`Dans le plan complexe muni d'un repère orthonormé direct, on considère les points $A$ et $B$ d'affixes respectives $a = 1$ et $b = 3$. On construit le point $C$, d'affixe $c$, tel que le triangle $ABC$ soit équilatéral direct (c'est-à-dire que le sens $A \to B \to C$ soit le sens trigonométrique).

1. Justifier que $c - a = e^{i\pi/3}(b - a)$.
2. Calculer $c$ sous forme algébrique, puis donner les coordonnées de $C$.
3. Calculer l'aire du triangle $ABC$.
4. Donner la valeur de cette aire arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.732, tolerance: 0.002 },
      hint: "e^{iπ/3} = 1/2 + i√3/2 et b − a = 2. Donc c = 1 + 2(1/2 + i√3/2) = 2 + i√3. Base AB = 2, hauteur = √3.",
      solution: r`1. $ABC$ est équilatéral direct en $A$ : le point $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac{\pi}{3}$. En termes d'affixes : $c - a = e^{i\pi/3}(b - a)$.

2. $b - a = 3 - 1 = 2$ et $e^{i\pi/3} = \frac12 + i\frac{\sqrt3}{2}$. Donc $c - 1 = 2\left(\frac12 + i\frac{\sqrt3}{2}\right) = 1 + i\sqrt3$, d'où $c = 2 + i\sqrt3$. Ainsi $C$ a pour coordonnées $(2\,;\,\sqrt3)$.

3. $AB = |b - a| = 2$. La hauteur issue de $C$ dans le triangle équilatéral de côté $2$ vaut $\frac{\sqrt3}{2} \times 2 = \sqrt3$ (c'est aussi l'ordonnée de $C$ puisque $(AB)$ est l'axe des abscisses). L'aire vaut
$$\mathcal{A} = \frac12 \times AB \times h = \frac12 \times 2 \times \sqrt3 = \sqrt3.$$

4. $\sqrt3 \approx 1{,}73205$, soit environ $1{,}732$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Nombres complexes", "Rotation", "Triangle équilatéral", "Aire"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Triangle rectangle isocèle et cercle circonscrit",
      prompt: r`Dans le plan complexe muni d'un repère orthonormé direct, on considère les points $A$, $B$ et $C$ d'affixes respectives
$$a = 1 + i, \qquad b = 3 + i, \qquad c = 1 + 3i.$$

1. Calculer $\frac{c - a}{b - a}$. En déduire que le triangle $ABC$ est rectangle isocèle en $A$.
2. Déterminer l'affixe $\omega$ du milieu $\Omega$ de $[BC]$, puis calculer $|\omega - a|$.
3. Justifier que $\Omega$ est le centre du cercle circonscrit au triangle $ABC$ et donner le rayon $R$ de ce cercle.
4. Donner la valeur exacte de $R^2$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "c − a = 2i et b − a = 2, donc le quotient vaut i : module 1 et argument π/2. Le milieu de [BC] a pour affixe ω = (b + c)/2 = 2 + 2i.",
      solution: r`1. $c - a = (1 + 3i) - (1 + i) = 2i$ et $b - a = (3 + i) - (1 + i) = 2$. Donc $\frac{c - a}{b - a} = \frac{2i}{2} = i$. Ce quotient a pour module $1$ et pour argument $\frac{\pi}{2}$. Ainsi $AC = AB$ et $(\overrightarrow{AB}\,;\,\overrightarrow{AC}) \equiv \frac{\pi}{2} \pmod{2\pi}$ : le triangle $ABC$ est rectangle isocèle en $A$.

2. $\omega = \frac{b + c}{2} = \frac{(3 + i) + (1 + 3i)}{2} = \frac{4 + 4i}{2} = 2 + 2i$. Alors $\omega - a = (2 + 2i) - (1 + i) = 1 + i$, donc $|\omega - a| = \sqrt{1^2 + 1^2} = \sqrt2$.

3. Dans un triangle rectangle, le milieu de l'hypoténuse est le centre du cercle circonscrit. Ici $BC$ est l'hypoténuse (opposée à l'angle droit en $A$), donc $\Omega$ est le centre du cercle circonscrit. Vérifions : $|\omega - b| = \left|(2 + 2i) - (3 + i)\right| = |-1 + i| = \sqrt2$ et $|\omega - c| = |(2 + 2i) - (1 + 3i)| = |1 - i| = \sqrt2$. Les trois sommets sont sur le cercle de centre $\Omega$ et de rayon $R = \sqrt2$.

4. $R^2 = (\sqrt2)^2 = 2$.`,
      difficulty: 4,
      points: 5,
      skills: ["Nombres complexes", "Géométrie complexe", "Triangle rectangle isocèle", "Cercle circonscrit"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "exp-arithmetique-congruences": [
    {
      title: "Problème type LLG — Reste de 3^2026 modulo 7",
      prompt: r`On veut déterminer le reste de la division euclidienne de $3^{2026}$ par $7$.

1. Calculer les restes de $3^2$ et $3^3$ dans la division euclidienne par $7$.
2. En déduire que $3^6 \equiv 1 \pmod 7$.
3. Écrire $2026$ sous la forme $6q + r$ avec $0 \le r < 6$.
4. En déduire le reste de la division euclidienne de $3^{2026}$ par $7$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: "3² = 9 ≡ 2 (mod 7) et 3³ ≡ 6 ≡ −1 (mod 7), donc 3⁶ ≡ 1. Or 2026 = 6 × 337 + 4.",
      solution: r`1. $3^2 = 9 = 7 \times 1 + 2$, donc $3^2 \equiv 2 \pmod 7$. Puis $3^3 = 3 \times 3^2 \equiv 3 \times 2 = 6 \equiv -1 \pmod 7$.

2. $3^6 = (3^3)^2 \equiv (-1)^2 = 1 \pmod 7$.

3. $2026 = 6 \times 337 + 4$ (car $6 \times 337 = 2022$).

4. $3^{2026} = 3^{6 \times 337 + 4} = (3^6)^{337} \times 3^4 \equiv 1^{337} \times 3^4 = 81 \pmod 7$. Or $81 = 7 \times 11 + 4$. Le reste est donc $4$. (Autre calcul : $3^4 = 3^3 \times 3 \equiv (-1) \times 3 = -3 \equiv 4 \pmod 7$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Congruences", "Division euclidienne", "Puissances", "Théorème d'Euler"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Système de trois congruences",
      prompt: r`On cherche le plus petit entier naturel $x$ tel que
$$x \equiv 2 \pmod 5, \qquad x \equiv 3 \pmod 7, \qquad x \equiv 1 \pmod 3.$$

1. Résoudre le système formé des deux premières congruences : montrer que $x \equiv 17 \pmod{35}$.
2. Les solutions sont donc $x = 17 + 35k$ avec $k \in \mathbb{Z}$. Déterminer les valeurs de $k \in \{0\,;\,1\,;\,2\}$ pour lesquelles $17 + 35k \equiv 1 \pmod 3$.
3. En déduire le plus petit entier naturel solution.
4. Donner ce plus petit entier naturel solution. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 52, tolerance: 0 },
      hint: "17 ≡ 2 (mod 5) et 17 ≡ 3 (mod 7). Ensuite modulo 3 : 17 ≡ 2 et 35 ≡ 2, donc 17 + 35k ≡ 2 + 2k (mod 3) ; résous 2 + 2k ≡ 1 (mod 3).",
      solution: r`1. $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$. Remarquons que $17 \equiv 2 \pmod 5$ et $17 \equiv 3 \pmod 7$. Comme $5$ et $7$ sont premiers entre eux, le théorème des restes chinois assure que les solutions sont exactement $x \equiv 17 \pmod{35}$.

2. Posons $x = 17 + 35k$. Modulo $3$ : $17 = 15 + 2 \equiv 2$ et $35 = 33 + 2 \equiv 2$, donc $x \equiv 2 + 2k \pmod 3$. On veut $2 + 2k \equiv 1 \pmod 3$, soit $2k \equiv -1 \equiv 2 \pmod 3$. En multipliant par $2$ (inverse de $2$ modulo $3$, car $2 \times 2 = 4 \equiv 1$) : $k \equiv 4 \equiv 1 \pmod 3$. Parmi $k \in \{0\,;\,1\,;\,2\}$, la seule valeur qui convient est $k = 1$ (on vérifie : $k=0$ donne $x \equiv 2$, $k=1$ donne $x \equiv 1$, $k=2$ donne $x \equiv 0$ modulo $3$).

3. Pour $k = 1$ : $x = 17 + 35 = 52$. On vérifie : $52 = 10 \times 5 + 2$, $52 = 7 \times 7 + 3$ et $52 = 17 \times 3 + 1$. Les solutions sont $52 + 105m$ ($m \in \mathbb{Z}$), donc le plus petit entier naturel solution est $52$.

4. La réponse est $52$.`,
      difficulty: 4,
      points: 5,
      skills: ["Congruences", "Théorème des restes chinois", "Système", "Arithmétique"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "exp-arithmetique-bezout": [
    {
      title: "Problème type LLG — Équation diophantienne 7x + 11y = 100",
      prompt: r`On considère l'équation $(E) : 7x + 11y = 100$, où $x$ et $y$ sont des entiers relatifs.

1. Vérifier que $7 \times 8 - 11 \times 5 = 1$. En déduire une solution particulière de l'équation $7x + 11y = 1$.
2. En multipliant par $100$, donner une solution particulière de $(E)$.
3. Déterminer toutes les solutions de $(E)$ : montrer qu'elles s'écrivent $x = 800 + 11k$ et $y = -500 - 7k$ avec $k \in \mathbb{Z}$.
4. Déterminer l'unique solution de $(E)$ en entiers naturels non nuls, et donner la valeur de $x + y$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 12, tolerance: 0 },
      hint: "800 + 11k > 0 donne k ≥ −72, et −500 − 7k > 0 donne k ≤ −72. Donc k = −72, x = 8, y = 4.",
      solution: r`1. $7 \times 8 = 56$ et $11 \times 5 = 55$, donc $7 \times 8 - 11 \times 5 = 1$. Une solution particulière de $7x + 11y = 1$ est donc $(x_0\,;\,y_0) = (8\,;\,-5)$. Le PGCD de $7$ et $11$ est $1$ : le théorème de Bézout est vérifié.

2. En multipliant par $100$ : $7 \times 800 + 11 \times (-500) = 100$. Une solution particulière de $(E)$ est $(800\,;\,-500)$.

3. Si $(x\,;\,y)$ est une solution, alors $7x + 11y = 7 \times 800 + 11 \times (-500)$, donc $7(x - 800) = 11(-y - 500)$. Comme $7$ et $11$ sont premiers entre eux, $7$ divise $-y - 500$, donc divise $y + 500$ : il existe $k \in \mathbb{Z}$ tel que $y + 500 = 7k$, soit $y = -500 + 7k$. En reportant : $7(x - 800) = 11(-7k)$, donc $x = 800 - 11k$. En posant $k' = -k$, on obtient $x = 800 + 11k'$ et $y = -500 - 7k'$. (On vérifie : $7(800 + 11k) + 11(-500 - 7k) = 5600 + 77k - 5500 - 77k = 100$.) Toutes les solutions sont donc $(800 + 11k\,;\,-500 - 7k)$, $k \in \mathbb{Z}$.

4. Cherchons $x > 0$ et $y > 0$ : $800 + 11k > 0 \iff k > -72{,}72$, donc $k \ge -72$ ; et $-500 - 7k > 0 \iff 7k < -500 \iff k < -71{,}43$, donc $k \le -72$. La seule valeur possible est $k = -72$, qui donne $x = 800 - 792 = 8$ et $y = -500 + 504 = 4$. On vérifie : $7 \times 8 + 11 \times 4 = 56 + 44 = 100$. Ainsi $x + y = 8 + 4 = 12$.`,
      difficulty: 4,
      points: 5,
      skills: ["Théorème de Bézout", "Équation diophantienne", "PGCD", "Arithmétique"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Équation diophantienne 13x + 17y = 200",
      prompt: r`On considère l'équation $(E) : 13x + 17y = 200$, où $x$ et $y$ sont des entiers relatifs.

1. Vérifier que $13 \times 4 - 17 \times 3 = 1$.
2. En déduire une solution particulière de $(E)$.
3. Déterminer toutes les solutions de $(E)$ sous la forme $x = x_0 + 17k$, $y = y_0 - 13k$ avec $k \in \mathbb{Z}$, en précisant $x_0$ et $y_0$.
4. Déterminer l'unique solution de $(E)$ en entiers naturels non nuls, puis donner $x + y$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 12, tolerance: 0 },
      hint: "Une solution particulière est (800 ; −600). Toutes les solutions : x = 800 + 17k, y = −600 − 13k. Pour x > 0 : k ≥ −47 ; pour y > 0 : k ≤ −47.",
      solution: r`1. $13 \times 4 = 52$ et $17 \times 3 = 51$, donc $13 \times 4 - 17 \times 3 = 1$. Comme $13$ et $17$ sont premiers entre eux, c'est une relation de Bézout.

2. En multipliant par $200$ : $13 \times 800 - 17 \times 600 = 200$. Une solution particulière de $(E)$ est $(x_0\,;\,y_0) = (800\,;\,-600)$.

3. Si $(x\,;\,y)$ est une solution, alors $13(x - 800) = 17(600 - y)$ (car $13x - 13 \times 800 = 200 - 17y - 13 \times 800 = -17y - 10200 = 17(-y - 600)$, donc $13(x - 800) = 17(-y - 600)$). Comme $13$ et $17$ sont premiers entre eux, $17$ divise $x - 800$ : $x = 800 + 17k$ avec $k \in \mathbb{Z}$. En reportant, on obtient $13 \times 17k = 17(-y - 600)$, donc $-y - 600 = 13k$, soit $y = -600 - 13k$. Les solutions sont donc $(800 + 17k\,;\,-600 - 13k)$, $k \in \mathbb{Z}$.

4. Pour $x > 0$ : $800 + 17k > 0 \iff k > -\frac{800}{17} \approx -47{,}06$, donc $k \ge -47$. Pour $y > 0$ : $-600 - 13k > 0 \iff 13k < -600 \iff k < -\frac{600}{13} \approx -46{,}15$, donc $k \le -47$. La seule valeur possible est $k = -47$, qui donne $x = 800 + 17 \times (-47) = 800 - 799 = 1$ et $y = -600 - 13 \times (-47) = -600 + 611 = 11$. On vérifie : $13 \times 1 + 17 \times 11 = 13 + 187 = 200$. L'unique solution en entiers naturels non nuls est donc $(1\,;\,11)$, et $x + y = 1 + 11 = 12$.`,
      difficulty: 4,
      points: 5,
      skills: ["Théorème de Bézout", "Équation diophantienne", "Arithmétique", "Divisibilité"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "exp-matrices": [
    {
      title: "Problème type LLG — Puissances d'une matrice et suite de Fibonacci",
      prompt: r`On pose
$$A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}.$$

1. Calculer $A^2$ et $A^3$.
2. On note $(F_n)$ la suite de Fibonacci définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$. Vérifier que $A^3 = \begin{pmatrix} F_4 & F_3 \\ F_3 & F_2 \end{pmatrix}$, et conjecturer une formule donnant $A^n$ en fonction des termes de $(F_n)$.
3. Démontrer cette conjecture par récurrence.
4. En déduire $A^5$, puis donner la somme de tous les coefficients de $A^5$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 21, tolerance: 0 },
      hint: "A^n = [[F_{n+1}, F_n], [F_n, F_{n−1}]] pour n ≥ 1. Pour A⁵ : F₆ = 8, F₅ = 5, F₄ = 3, donc A⁵ = [[8, 5], [5, 3]].",
      solution: r`1. $A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $A^3 = A^2 A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix}$.

2. $F_2 = 1$, $F_3 = 2$, $F_4 = 3$, donc $A^3 = \begin{pmatrix} 3 & 2 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} F_4 & F_3 \\ F_3 & F_2 \end{pmatrix}$. On conjecture que, pour tout $n \ge 1$, $A^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}$.

3. Initialisation : pour $n = 1$, $A^1 = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} F_2 & F_1 \\ F_1 & F_0 \end{pmatrix}$. Hérédité : supposons $A^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}$. Alors
$$A^{n+1} = A^n A = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} F_{n+1} + F_n & F_{n+1} \\ F_n + F_{n-1} & F_n \end{pmatrix} = \begin{pmatrix} F_{n+2} & F_{n+1} \\ F_{n+1} & F_n \end{pmatrix},$$
en utilisant la relation $F_{n+2} = F_{n+1} + F_n$ (et $F_{n+1} = F_n + F_{n-1}$). La propriété est donc vraie au rang $n+1$. Par récurrence, la formule est démontrée pour tout $n \ge 1$.

4. $F_4 = 3$, $F_5 = 5$, $F_6 = 8$. Donc $A^5 = \begin{pmatrix} F_6 & F_5 \\ F_5 & F_4 \end{pmatrix} = \begin{pmatrix} 8 & 5 \\ 5 & 3 \end{pmatrix}$. La somme de ses coefficients vaut $8 + 5 + 5 + 3 = 21$.`,
      difficulty: 4,
      points: 5,
      skills: ["Matrices", "Puissances de matrices", "Récurrence", "Suite de Fibonacci"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Diagonalisation et puissance d'une matrice",
      prompt: r`On pose
$$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}.$$

1. Calculer le polynôme caractéristique de $A$ et déterminer ses valeurs propres $\lambda_1 = 5$ et $\lambda_2 = 2$.
2. Déterminer un vecteur propre $u$ associé à $5$ et un vecteur propre $v$ associé à $2$, puis former la matrice $P$ telle que $A = P D P^{-1}$ avec $D$ diagonale.
3. À l'aide de la relation $A^2 = 7A - 10I$ (théorème de Cayley-Hamilton), montrer que $A^3 = 39A - 70I$.
4. En déduire le coefficient situé sur la deuxième ligne et la première colonne de $A^3$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 78, tolerance: 0 },
      hint: "Pour λ = 5 : (A − 5I)u = 0 donne −x + y = 0, donc u = (1 ; 1). Pour λ = 2 : 2x + y = 0, donc v = (1 ; −2). Ensuite A³ = 39A − 70I : le coefficient (2,1) vaut 39 × 2 − 0.",
      solution: r`1. Le polynôme caractéristique de $A$ est $\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10$. Ses racines sont $\lambda = 5$ et $\lambda = 2$. Les valeurs propres de $A$ sont donc $5$ et $2$.

2. Pour $\lambda = 5$ : $A - 5I = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}$. Les vecteurs propres vérifient $-x + y = 0$, soit $y = x$ : on peut prendre $u = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Pour $\lambda = 2$ : $A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$, d'où $2x + y = 0$, soit $y = -2x$ : on peut prendre $v = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$. Alors $P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$ est inversible ($\det P = -3 \ne 0$) et $A = P D P^{-1}$ avec $D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}$.

3. D'après le théorème de Cayley-Hamilton, $A^2 - 7A + 10I = 0$, donc $A^2 = 7A - 10I$. En multipliant par $A$ : $A^3 = 7A^2 - 10A = 7(7A - 10I) - 10A = 49A - 70I - 10A = 39A - 70I$.

4. $A^3 = 39\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} - 70\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 156 - 70 & 39 \\ 78 & 117 - 70 \end{pmatrix} = \begin{pmatrix} 86 & 39 \\ 78 & 47 \end{pmatrix}$. Le coefficient de la deuxième ligne et de la première colonne est donc $78$. (On peut vérifier en calculant directement $A^2 = \begin{pmatrix} 18 & 7 \\ 14 & 11 \end{pmatrix}$, puis $A^3 = A^2 A = \begin{pmatrix} 86 & 39 \\ 78 & 47 \end{pmatrix}$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Matrices", "Diagonalisation", "Valeurs propres", "Cayley-Hamilton", "Puissance de matrice"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "exp-graphes-markov": [
    {
      title: "Problème type LLG — Marche aléatoire et distribution stationnaire",
      prompt: r`Un mobile se déplace entre deux sommets $A$ et $B$ d'un graphe selon les règles suivantes : s'il est en $A$, il reste en $A$ avec la probabilité $0{,}8$ et passe en $B$ avec la probabilité $0{,}2$ ; s'il est en $B$, il reste en $B$ avec la probabilité $0{,}6$ et passe en $A$ avec la probabilité $0{,}4$. On note $P$ la matrice de transition (ligne $i$, colonne $j$ : probabilité d'aller de $i$ vers $j$) :
$$P = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}.$$

1. Écrire le système d'équations vérifié par la distribution stationnaire $\pi = (\pi_A\,;\,\pi_B)$, c'est-à-dire $\pi P = \pi$ et $\pi_A + \pi_B = 1$.
2. Résoudre ce système et donner $\pi_A$ et $\pi_B$.
3. Calculer $P^2$ et vérifier que la première ligne de $P^2$ est plus proche de $\pi$ que la première ligne de $P$.
4. Donner la valeur exacte (fraction ou décimale) de $\pi_A$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.667, tolerance: 0.002 },
      hint: "πP = π donne 0,8π_A + 0,4π_B = π_A, soit 0,2π_A = 0,4π_B, donc π_A = 2π_B. Avec π_A + π_B = 1, π_B = 1/3 et π_A = 2/3.",
      solution: r`1. $\pi P = \pi$ donne le système :
$$\begin{cases} 0{,}8\pi_A + 0{,}4\pi_B = \pi_A \\ 0{,}2\pi_A + 0{,}6\pi_B = \pi_B \end{cases} \qquad \text{et} \qquad \pi_A + \pi_B = 1.$$
Les deux premières équations sont équivalentes (la somme des lignes de $P$ vaut $1$).

2. La première équation donne $0{,}4\pi_B = 0{,}2\pi_A$, soit $\pi_A = 2\pi_B$. Avec $\pi_A + \pi_B = 1$ : $2\pi_B + \pi_B = 1$, donc $3\pi_B = 1$, $\pi_B = \frac13$ et $\pi_A = \frac23$. La distribution stationnaire est donc $\pi = \left(\frac23\,;\,\frac13\right)$.

3. $P^2 = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}\begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix} = \begin{pmatrix} 0{,}64 + 0{,}08 & 0{,}16 + 0{,}12 \\ 0{,}32 + 0{,}24 & 0{,}08 + 0{,}36 \end{pmatrix} = \begin{pmatrix} 0{,}72 & 0{,}28 \\ 0{,}56 & 0{,}44 \end{pmatrix}$. La première ligne de $P$ est $(0{,}8\,;\,0{,}2)$, celle de $P^2$ est $(0{,}72\,;\,0{,}28)$, et $\pi \approx (0{,}667\,;\,0{,}333)$. On a $|0{,}72 - 0{,}667| = 0{,}053 < |0{,}8 - 0{,}667| = 0{,}133$ : la première ligne de $P^2$ est plus proche de $\pi$ que celle de $P$.

4. $\pi_A = \frac23 \approx 0{,}667$.`,
      difficulty: 4,
      points: 5,
      skills: ["Chaînes de Markov", "Matrices", "Distribution stationnaire", "Graphes"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Marche aléatoire sur un cycle",
      prompt: r`Un mobile se déplace sur les quatre sommets $1, 2, 3, 4$ d'un cycle (chaque sommet est relié à ses deux voisins : $1$ est relié à $2$ et $4$, $2$ à $1$ et $3$, etc.). À chaque étape, le mobile choisit au hasard, de façon équiprobable, l'un des deux voisins du sommet où il se trouve. On note $M$ la matrice d'adjacence du graphe et on suppose que le mobile part du sommet $1$.

1. Donner la matrice d'adjacence $M$ du cycle, puis calculer $M^2$. Que représente le coefficient $(M^2)_{1,1}$ ?
2. En comptant les chemins de longueur $4$ partant de $1$ et revenant en $1$ (numérotés par les choix « gauche » ou « droite » à chaque étape), montrer qu'il y a $8$ tels chemins sur les $16$ promenades possibles de longueur $4$.
3. En déduire la probabilité que le mobile soit revenu au sommet $1$ après $4$ étapes.
4. Donner la valeur de cette probabilité. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0 },
      hint: "Sur un cycle à 4 sommets, numérotés modulo 4, chaque pas est +1 ou −1. Après 4 pas, on revient en 1 si la somme des pas est congrue à 0 modulo 4 : soit tous les pas dans le même sens (2 cas), soit deux + et deux − (C(4,2) = 6 cas).",
      solution: r`1. $M = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$. $M^2 = \begin{pmatrix} 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \\ 2 & 0 & 2 & 0 \\ 0 & 2 & 0 & 2 \end{pmatrix}$. Le coefficient $(M^2)_{1,1} = 2$ compte le nombre de chemins de longueur $2$ partant de $1$ et revenant en $1$ (aller à $2$ puis revenir, ou aller à $4$ puis revenir).

2. À chaque étape, le mobile a $2$ choix, donc il y a $2^4 = 16$ promenades de longueur $4$ partant de $1$. Pour revenir en $1$ après $4$ pas sur le cycle $1-2-3-4-1$, notons $+1$ un déplacement dans le sens $1 \to 2 \to 3 \to 4 \to 1$ et $-1$ un déplacement dans l'autre sens. La position finale est $1$ si et seulement si la somme des $4$ pas est congrue à $0$ modulo $4$. Les sommes possibles sont $-4, -2, 0, 2, 4$. Les cas favorables sont :
- somme $4$ : $++++$ (1 cas) ; somme $-4$ : $----$ (1 cas) ;
- somme $0$ : deux $+$ et deux $-$ : $\binom42 = 6$ cas.
Les sommes $2$ et $-2$ ne sont pas divisibles par $4$. Il y a donc $1 + 1 + 6 = 8$ chemins favorables.

3. Les $16$ promenades sont équiprobables (chaque choix a probabilité $\frac12$), donc la probabilité cherchée vaut $\frac{8}{16} = \frac12$.

4. La probabilité de retour en $1$ après $4$ étapes est $\frac12 = 0{,}5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Graphes", "Matrice d'adjacence", "Marche aléatoire", "Dénombrement"],
      source: SOURCE,
    },
  ],
};
