import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour la Terminale spécialité.
 * Seconde moitié : chapitres 5 à 8.
 */
export const grandsLyceesTerminaleB: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "tle-exponentielle": [
    {
      title: "Problème type LLG — Équation et inéquation avec changement de variable",
      prompt: r`On considère l'équation $(E) : e^{2x} - 3e^x + 2 = 0$ et l'inéquation $(I) : e^{2x} - 3e^x + 2 \ge 0$.

1. En posant $X = e^x$, montrer que $(E)$ équivaut à $X^2 - 3X + 2 = 0$ avec $X > 0$.
2. Résoudre $X^2 - 3X + 2 = 0$, puis résoudre $(E)$ dans $\mathbb{R}$.
3. Résoudre $(I)$ dans $\mathbb{R}$.
4. Calculer la somme des solutions de $(E)$ et en donner une valeur approchée à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.693, tolerance: 0.002 },
      hint: "X² − 3X + 2 = (X − 1)(X − 2). Les solutions de (E) sont 0 et ln 2. Pour (I), le trinôme en X est positif à l'extérieur des racines, avec X > 0.",
      solution: r`1. Pour tout réel $x$, $e^{2x} = (e^x)^2$. En posant $X = e^x > 0$, l'équation $(E)$ devient $X^2 - 3X + 2 = 0$.

2. $X^2 - 3X + 2 = (X - 1)(X - 2)$, donc les solutions sont $X = 1$ et $X = 2$, toutes deux strictement positives. On revient à $x$ : $e^x = 1 \iff x = 0$ et $e^x = 2 \iff x = \ln 2$. Ainsi $S_E = \{0\,;\,\ln 2\}$.

3. En posant $X = e^x > 0$, l'inéquation devient $(X - 1)(X - 2) \ge 0$, ce qui donne $X \in ]0\,;\,1] \cup [2\,;\,+\infty[$. Or $X = e^x > 0$ est toujours vérifié, et la fonction exponentielle est strictement croissante : $e^x \le 1 \iff x \le 0$, $e^x \ge 2 \iff x \ge \ln 2$. Donc $S_I = ]-\infty\,;\,0] \cup [\ln 2\,;\,+\infty[$.

4. La somme des solutions de $(E)$ vaut $0 + \ln 2 = \ln 2 \approx 0{,}693$ (car $\ln 2 \approx 0{,}693147$).`,
      difficulty: 4,
      points: 5,
      skills: ["Fonction exponentielle", "Changement de variable", "Équation", "Inéquation"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Maximum de (2x + 1)e^(−x)",
      prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par
$$f(x) = (2x + 1)e^{-x}.$$

1. Montrer que, pour tout $x \ge 0$,
$$f'(x) = (1 - 2x)e^{-x}.$$
2. Étudier le signe de $f'(x)$ sur $[0\,;\,+\infty[$ et dresser le tableau de variations de $f$.
3. Montrer que $f$ atteint son maximum en $x = \frac12$ et calculer la valeur exacte de ce maximum.
4. Donner la valeur de ce maximum arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.213, tolerance: 0.002 },
      hint: "Avec (uv)′ = u′v + uv′ : f′(x) = 2e^(−x) − (2x + 1)e^(−x) = (1 − 2x)e^(−x). Le maximum est f(1/2) = 2e^(−1/2) = 2/√e.",
      solution: r`1. Avec $u(x) = 2x + 1$ ($u'(x) = 2$) et $v(x) = e^{-x}$ ($v'(x) = -e^{-x}$) :
$$f'(x) = 2e^{-x} + (2x + 1)(-e^{-x}) = (2 - 2x - 1)e^{-x} = (1 - 2x)e^{-x}.$$

2. $e^{-x} > 0$ pour tout réel $x$, donc $f'(x)$ a le signe de $1 - 2x$. $f'(x) > 0 \iff x < \frac12$ et $f'(x) < 0 \iff x > \frac12$. $f$ est donc strictement croissante sur $\left[0\,;\,\frac12\right]$ et strictement décroissante sur $\left[\frac12\,;\,+\infty\right[$. De plus $f(0) = 1$ et $\lim_{x\to+\infty} f(x) = 0$ (par croissances comparées, $x e^{-x} \to 0$).

3. D'après le tableau de variations, $f$ atteint son maximum en $x = \frac12$, et
$$f\left(\frac12\right) = \left(2 \times \frac12 + 1\right)e^{-1/2} = 2e^{-1/2} = \frac{2}{\sqrt e}.$$

4. $e^{-1/2} \approx 0{,}606531$, donc $\frac{2}{\sqrt e} \approx 1{,}21306$, soit environ $1{,}213$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Fonction exponentielle", "Dérivation", "Variations", "Maximum"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "tle-integration": [
    {
      title: "Problème type LLG — Deux intégrations par parties enchaînées",
      prompt: r`On pose
$$I = \int_0^1 x e^x\,dx \qquad \text{et} \qquad J = \int_0^1 x^2 e^x\,dx.$$

1. À l'aide d'une intégration par parties, montrer que
$$I = \left[x e^x\right]_0^1 - \int_0^1 e^x\,dx.$$
2. Calculer $I$.
3. À l'aide d'une seconde intégration par parties, montrer que $J = e - 2I$, puis calculer la valeur exacte de $J$.
4. Donner la valeur de $J$ arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.718, tolerance: 0.002 },
      hint: "Pour I : u = x, v′ = e^x. Pour J : u = x², v′ = e^x, ce qui fait apparaître −2∫₀¹ x e^x dx = −2I. Résultat J = e − 2.",
      solution: r`1. Posons $u(x) = x$ et $v'(x) = e^x$, donc $u'(x) = 1$ et $v(x) = e^x$. La formule d'intégration par parties donne
$$I = \left[x e^x\right]_0^1 - \int_0^1 1 \times e^x\,dx = \left[x e^x\right]_0^1 - \int_0^1 e^x\,dx.$$

2. $\left[x e^x\right]_0^1 = 1 \times e^1 - 0 \times e^0 = e$, et $\int_0^1 e^x\,dx = \left[e^x\right]_0^1 = e - 1$. Donc $I = e - (e - 1) = 1$.

3. Posons $u(x) = x^2$ et $v'(x) = e^x$, donc $u'(x) = 2x$ et $v(x) = e^x$. Alors
$$J = \left[x^2 e^x\right]_0^1 - \int_0^1 2x e^x\,dx = e - 2\int_0^1 x e^x\,dx = e - 2I = e - 2.$$

4. $J = e - 2 \approx 2{,}71828 - 2 = 0{,}71828$, soit environ $0{,}718$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Intégration par parties", "Primitives", "Fonction exponentielle", "Calcul intégral"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Aire sous la courbe du logarithme et valeur moyenne",
      prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \ln x$. On note $\mathcal{C}$ sa courbe représentative dans un repère orthonormé (unité : $1$ cm).

1. Montrer que la fonction $F$ définie par $F(x) = x\ln x - x$ est une primitive de $f$ sur $]0\,;\,+\infty[$.
2. Calculer l'intégrale $K = \int_1^e \ln x\,dx$.
3. En déduire l'aire, en cm², du domaine délimité par $\mathcal{C}$, l'axe des abscisses et les droites d'équation $x = 1$ et $x = e$.
4. Calculer la valeur moyenne de $f$ sur $[1\,;\,e]$, c'est-à-dire $\frac{1}{e - 1}\int_1^e \ln x\,dx$, et en donner une valeur approchée à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.582, tolerance: 0.002 },
      hint: "F′(x) = ln x + 1 − 1 = ln x. K = F(e) − F(1) = 1. La valeur moyenne vaut 1/(e − 1).",
      solution: r`1. $F$ est dérivable sur $]0\,;\,+\infty[$ et $F'(x) = 1 \times \ln x + x \times \frac1x - 1 = \ln x + 1 - 1 = \ln x = f(x)$. Donc $F$ est une primitive de $f$.

2. $K = \int_1^e \ln x\,dx = \left[x\ln x - x\right]_1^e = (e\ln e - e) - (1\ln 1 - 1) = (e - e) - (0 - 1) = 1$.

3. Sur $[1\,;\,e]$, $\ln x \ge 0$, donc le domaine est entièrement au-dessus de l'axe des abscisses. Son aire vaut, en unités d'aire, $\int_1^e \ln x\,dx = 1$. Comme une unité d'aire vaut $1\,\text{cm}^2$, l'aire est de $1\,\text{cm}^2$.

4. La valeur moyenne vaut $\frac{1}{e - 1}K = \frac{1}{e - 1} \approx \frac{1}{1{,}71828} \approx 0{,}58198$, soit environ $0{,}582$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Fonction logarithme", "Primitive", "Calcul intégral", "Valeur moyenne", "Aire"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "tle-espace": [
    {
      title: "Problème type LLG — Plan perpendiculaire et volume d'un tétraèdre",
      prompt: r`Dans l'espace muni d'un repère orthonormé, on considère les points $A(1\,;\,0\,;\,0)$, $B(0\,;\,1\,;\,0)$ et $C(0\,;\,0\,;\,1)$.

1. Calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis montrer que le vecteur $\vec n(1\,;\,1\,;\,1)$ est normal au plan $(ABC)$.
2. En déduire une équation cartésienne du plan $(ABC)$.
3. Calculer la distance du point $O(0\,;\,0\,;\,0)$ au plan $(ABC)$.
4. Calculer le volume du tétraèdre $OABC$, en unités de volume, et en donner une valeur approchée à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.167, tolerance: 0.002 },
      hint: "AB = (−1 ; 1 ; 0) et AC = (−1 ; 0 ; 1). Le volume vaut (1/3) × aire(ABC) × distance de O au plan. Aire(ABC) = ½‖AB × AC‖ = √3/2 et distance = 1/√3.",
      solution: r`1. $\overrightarrow{AB} = (0 - 1\,;\,1 - 0\,;\,0 - 0) = (-1\,;\,1\,;\,0)$ et $\overrightarrow{AC} = (-1\,;\,0\,;\,1)$. On vérifie : $\vec n \cdot \overrightarrow{AB} = 1 \times (-1) + 1 \times 1 + 1 \times 0 = 0$ et $\vec n \cdot \overrightarrow{AC} = -1 + 0 + 1 = 0$. Le vecteur $\vec n$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : c'est un vecteur normal à ce plan.

2. Une équation du plan est de la forme $x + y + z + d = 0$. En utilisant $A(1\,;\,0\,;\,0)$ : $1 + 0 + 0 + d = 0$, donc $d = -1$. Ainsi $(ABC) : x + y + z - 1 = 0$.

3. La distance de $O$ au plan vaut
$$d(O\,;\,(ABC)) = \frac{|0 + 0 + 0 - 1|}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{1}{\sqrt3} = \frac{\sqrt3}{3}.$$

4. L'aire du triangle $ABC$ : $\overrightarrow{AB} \times \overrightarrow{AC} = (1\,;\,1\,;\,1)$ (calcul : $1 \times 1 - 0 \times 0 = 1$, $0 \times (-1) - (-1) \times 1 = 1$, $(-1) \times 0 - 1 \times (-1) = 1$), donc $AB \times AC = \|\overrightarrow{AB} \times \overrightarrow{AC}\| = \sqrt3$ et l'aire vaut $\frac{\sqrt3}{2}$. Le volume du tétraèdre est
$$V = \frac13 \times \mathcal{A}_{ABC} \times d(O\,;\,(ABC)) = \frac13 \times \frac{\sqrt3}{2} \times \frac{1}{\sqrt3} = \frac16 \approx 0{,}167.$$`,
      difficulty: 4,
      points: 5,
      skills: ["Géométrie dans l'espace", "Vecteur normal", "Équation de plan", "Distance", "Volume"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Intersection d'une droite et d'un plan",
      prompt: r`Dans l'espace muni d'un repère orthonormé, on considère la droite $d$ de représentation paramétrique
$$x = 1 + t, \qquad y = 1 - t, \qquad z = 1 + 2t \qquad (t \in \mathbb{R})$$
et le plan $P$ d'équation cartésienne $x + y + z - 4 = 0$. On note $A(1\,;\,1\,;\,1)$ le point de $d$ correspondant à $t = 0$.

1. Donner un vecteur normal au plan $P$ et un vecteur directeur de la droite $d$.
2. Montrer que le point d'intersection $I$ de $d$ et $P$ correspond à $t = \frac12$, puis déterminer les coordonnées de $I$.
3. Calculer la distance du point $A$ au plan $P$.
4. Donner la valeur de cette distance arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.577, tolerance: 0.002 },
      hint: "Remplace x, y et z par leurs expressions en fonction de t dans l'équation du plan : (1+t)+(1−t)+(1+2t)−4 = 0. Pour la distance : |x_A + y_A + z_A − 4|/√3.",
      solution: r`1. Le plan $P : x + y + z - 4 = 0$ admet pour vecteur normal $\vec n(1\,;\,1\,;\,1)$. La droite $d$ admet pour vecteur directeur $\vec u(1\,;\,-1\,;\,2)$ (coefficients de $t$).

2. Un point de $d$ appartient à $P$ si et seulement si
$$(1 + t) + (1 - t) + (1 + 2t) - 4 = 0 \iff 3 + 2t - 4 = 0 \iff 2t = 1 \iff t = \frac12.$$
Pour $t = \frac12$ : $x = 1 + \frac12 = \frac32$, $y = 1 - \frac12 = \frac12$, $z = 1 + 2 \times \frac12 = 2$. Donc $I\left(\frac32\,;\,\frac12\,;\,2\right)$. On vérifie : $\frac32 + \frac12 + 2 - 4 = 0$.

3. La distance de $A(1\,;\,1\,;\,1)$ au plan $P$ vaut
$$d(A\,;\,P) = \frac{|1 + 1 + 1 - 4|}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{|-1|}{\sqrt3} = \frac{1}{\sqrt3} = \frac{\sqrt3}{3}.$$

4. $\frac{1}{\sqrt3} \approx 0{,}57735$, soit environ $0{,}577$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Géométrie dans l'espace", "Représentation paramétrique", "Intersection droite-plan", "Distance"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "tle-probabilites": [
    {
      title: "Problème type LLG — Loi binomiale et probabilité d'un nombre exact de succès",
      prompt: r`Une machine produit des pièces dont $25\,\%$ sont défectueuses. On prélève au hasard $6$ pièces dans la production, de façon assimilable à des tirages avec remise. On note $X$ la variable aléatoire égale au nombre de pièces défectueuses parmi les $6$ prélevées.

1. Justifier que $X$ suit une loi binomiale et préciser ses paramètres.
2. Calculer $P(X = 0)$, puis en déduire $P(X \ge 1)$.
3. Calculer $P(X = 2)$.
4. Donner la valeur de $P(X = 2)$ arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.297, tolerance: 0.002 },
      hint: "P(X = k) = C(6, k)(0,25)^k(0,75)^(6−k). Pour k = 2 : C(6,2) = 15, (1/4)² = 1/16 et (3/4)⁴ = 81/256.",
      solution: r`1. On répète $6$ fois de façon indépendante le prélèvement d'une pièce ; chaque prélèvement donne un succès (pièce défectueuse) de probabilité $p = 0{,}25$. Donc $X$ suit la loi binomiale $\mathcal{B}(6\,;\,0{,}25)$.

2. $P(X = 0) = 0{,}75^6 = \frac{729}{4096} \approx 0{,}178$. Donc $P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{729}{4096} = \frac{3367}{4096} \approx 0{,}822$.

3. $P(X = 2) = \binom62 \times 0{,}25^2 \times 0{,}75^4 = 15 \times \frac{1}{16} \times \frac{81}{256} = \frac{1215}{4096}$.

4. $\frac{1215}{4096} \approx 0{,}29663$, soit environ $0{,}297$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Loi binomiale", "Combinaisons", "Probabilités", "Événement contraire"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Tirage simultané et combinaisons",
      prompt: r`Une urne contient $5$ boules rouges et $3$ boules blanches, indiscernables au toucher. On tire simultanément $3$ boules de l'urne.

1. Combien y a-t-il de tirages possibles ?
2. Combien de tirages contiennent exactement $2$ boules rouges et $1$ boule blanche ?
3. En déduire la probabilité de l'événement « obtenir exactement $2$ boules rouges ».
4. Donner la valeur de cette probabilité arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.536, tolerance: 0.002 },
      hint: "Total : C(8,3) = 56. Favorables : on choisit 2 rouges parmi 5 et 1 blanche parmi 3, soit C(5,2) × C(3,1) = 10 × 3 = 30.",
      solution: r`1. Un tirage simultané de $3$ boules parmi $8$ correspond à une combinaison de $3$ éléments parmi $8$ : il y a $\binom83 = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$ tirages possibles, tous équiprobables.

2. Pour obtenir exactement $2$ boules rouges et $1$ boule blanche, on choisit $2$ boules parmi les $5$ rouges et $1$ boule parmi les $3$ blanches : il y a $\binom52 \times \binom31 = 10 \times 3 = 30$ tirages favorables.

3. La probabilité cherchée vaut donc $\frac{30}{56} = \frac{15}{28}$.

4. $\frac{15}{28} \approx 0{,}53571$, soit environ $0{,}536$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Dénombrement", "Combinaisons", "Probabilités", "Tirage simultané"],
      source: SOURCE,
    },
  ],
};
