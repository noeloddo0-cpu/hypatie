import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour la Terminale spécialité.
 * Première moitié : chapitres 1 à 4.
 */
export const grandsLyceesTerminaleA: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "tle-suites-limites": [
    {
      title: "Problème type LLG — Suite homographique et limite de n·u_n",
      prompt: r`La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = \frac{u_n}{2u_n + 1}.$$

1. Montrer que, pour tout entier naturel $n$, $u_n > 0$.
2. Calculer $u_1$, $u_2$ et $u_3$. Conjecturer une expression de $u_n$ en fonction de $n$.
3. Démontrer par récurrence la conjecture de la question 2.
4. En déduire la limite de la suite $(u_n)$, puis la limite de la suite $(n u_n)$. Donner cette dernière limite. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0 },
      hint: "u_1 = 1/3, u_2 = 1/5, u_3 = 1/7 : conjecture u_n = 1/(2n + 1). Alors n·u_n = n/(2n + 1) = 1/(2 + 1/n).",
      solution: r`1. Initialisation : $u_0 = 1 > 0$. Hérédité : si $u_n > 0$, alors $2u_n + 1 > 0$ et $u_{n+1} = \frac{u_n}{2u_n + 1} > 0$ (quotient de deux nombres strictement positifs). Par récurrence, $u_n > 0$ pour tout $n$.

2. $u_1 = \frac{1}{2 \times 1 + 1} = \frac13$ ; $u_2 = \frac{1/3}{2/3 + 1} = \frac{1/3}{5/3} = \frac15$ ; $u_3 = \frac{1/5}{2/5 + 1} = \frac{1/5}{7/5} = \frac17$. On conjecture que $u_n = \frac{1}{2n + 1}$ pour tout entier naturel $n$.

3. Initialisation : pour $n = 0$, $\frac{1}{2 \times 0 + 1} = 1 = u_0$. Hérédité : supposons que $u_n = \frac{1}{2n+1}$ pour un certain $n \ge 0$. Alors
$$u_{n+1} = \frac{\frac{1}{2n+1}}{2 \times \frac{1}{2n+1} + 1} = \frac{\frac{1}{2n+1}}{\frac{2 + 2n + 1}{2n+1}} = \frac{1}{2n + 3} = \frac{1}{2(n+1) + 1}.$$
La propriété est donc vraie au rang $n+1$. Par récurrence, $u_n = \frac{1}{2n+1}$ pour tout $n$.

4. Comme $2n + 1 \to +\infty$, on a $\lim_{n\to+\infty} u_n = 0$. Ensuite
$$n u_n = \frac{n}{2n+1} = \frac{1}{2 + \frac1n} \xrightarrow[n\to+\infty]{} \frac12.$$
On a donc $\lim_{n\to+\infty} n u_n = \frac12 = 0{,}5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Suites", "Récurrence", "Limites", "Conjecture"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Suite définie par racine carrée",
      prompt: r`La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = \sqrt{2 + u_n}.$$

1. Montrer que, pour tout entier naturel $n$, $1 \le u_n \le 2$.
2. Montrer que la suite $(u_n)$ est croissante.
3. Justifier que la suite $(u_n)$ converge. On note $\ell$ sa limite.
4. En passant à la limite dans la relation de récurrence, déterminer $\ell$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "Pour la croissance, étudie le signe de u_{n+1}² − u_n². À la limite, ℓ = √(2 + ℓ), donc ℓ² = 2 + ℓ et ℓ ≥ 0.",
      solution: r`1. Initialisation : $u_0 = 1$, donc $1 \le u_0 \le 2$. Hérédité : supposons $1 \le u_n \le 2$. Alors $3 \le 2 + u_n \le 4$. La fonction racine carrée étant croissante sur $[0\,;\,+\infty[$, on obtient $\sqrt3 \le \sqrt{2 + u_n} \le \sqrt4$, c'est-à-dire $\sqrt3 \le u_{n+1} \le 2$. Comme $\sqrt3 \ge 1$, on a bien $1 \le u_{n+1} \le 2$. Par récurrence, $1 \le u_n \le 2$ pour tout $n$.

2. Pour tout $n$, $u_{n+1}^2 - u_n^2 = (2 + u_n) - u_n^2 = -(u_n^2 - u_n - 2) = -(u_n - 2)(u_n + 1) = (2 - u_n)(u_n + 1)$. Or $1 \le u_n \le 2$, donc $2 - u_n \ge 0$ et $u_n + 1 > 0$. Ainsi $u_{n+1}^2 - u_n^2 \ge 0$. Comme $u_{n+1} > 0$ et $u_n > 0$, on a $u_{n+1} \ge u_n$ : la suite $(u_n)$ est croissante.

3. La suite $(u_n)$ est croissante et majorée par $2$. D'après le théorème de convergence monotone, elle converge vers un réel $\ell$. De plus, comme $1 \le u_n \le 2$ pour tout $n$, on a $1 \le \ell \le 2$.

4. La fonction $x \mapsto \sqrt{2 + x}$ est continue sur $[0\,;\,+\infty[$, donc en passant à la limite dans $u_{n+1} = \sqrt{2 + u_n}$ : $\ell = \sqrt{2 + \ell}$. En élevant au carré (les deux membres sont positifs) : $\ell^2 = 2 + \ell$, soit $\ell^2 - \ell - 2 = 0$, c'est-à-dire $(\ell - 2)(\ell + 1) = 0$. Ainsi $\ell = 2$ ou $\ell = -1$. Comme $\ell \ge 1$, la seule possibilité est $\ell = 2$.`,
      difficulty: 4,
      points: 5,
      skills: ["Suites", "Récurrence", "Convergence monotone", "Point fixe"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "tle-continuite": [
    {
      title: "Problème type LLG — Théorème des valeurs intermédiaires et encadrement",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + x - 3$.

1. Calculer $f'(x)$ et en déduire que $f$ est strictement croissante sur $\mathbb{R}$.
2. Montrer que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, et que $\alpha \in ]1\,;\,2[$.
3. Montrer que $f(1{,}21) < 0$ et que $f(1{,}22) > 0$. En déduire un encadrement d'amplitude $10^{-2}$ de $\alpha$.
4. Donner la valeur de $\alpha$ arrondie à $10^{-2}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.21, tolerance: 0 },
      hint: "f′(x) = 3x² + 1 > 0. Calcule f(1,21) = 1,21³ + 1,21 − 3 et f(1,22). Le sens de variation donne l'encadrement, puis l'arrondi.",
      solution: r`1. $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 + 1$. Pour tout réel $x$, $3x^2 \ge 0$, donc $f'(x) \ge 1 > 0$. La fonction $f$ est strictement croissante sur $\mathbb{R}$.

2. $f$ est continue et strictement croissante sur $\mathbb{R}$. De plus $\lim_{x\to-\infty} f(x) = -\infty$ et $\lim_{x\to+\infty} f(x) = +\infty$ (ou simplement $f(1) = 1 + 1 - 3 = -1 < 0$ et $f(2) = 8 + 2 - 3 = 7 > 0$). D'après le théorème des valeurs intermédiaires (version stricte), l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, et comme $f(1) < 0 < f(2)$ avec $f$ croissante, on a $\alpha \in ]1\,;\,2[$.

3. $f(1{,}21) = 1{,}21^3 + 1{,}21 - 3 = 1{,}771561 + 1{,}21 - 3 = -0{,}018439 < 0$. Et $f(1{,}22) = 1{,}22^3 + 1{,}22 - 3 = 1{,}815848 + 1{,}22 - 3 = 0{,}035848 > 0$. Comme $f$ est strictement croissante, $f(1{,}21) < f(\alpha) < f(1{,}22)$ entraîne $1{,}21 < \alpha < 1{,}22$.

4. Pour arrondir, calculons $f(1{,}215)$ : $1{,}215^3 = 1{,}793607$, donc $f(1{,}215) = 1{,}793607 + 1{,}215 - 3 = 0{,}008607 > 0$. Comme $f$ est strictement croissante et $f(1{,}215) > 0 = f(\alpha)$, on a $\alpha < 1{,}215$. Ainsi $\alpha$ est plus proche de $1{,}21$ que de $1{,}22$ : $\alpha \approx 1{,}21$ arrondi à $10^{-2}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Continuité", "Théorème des valeurs intermédiaires", "Fonction polynôme", "Encadrement"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Trois racines d'un polynôme du troisième degré",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$, de courbe représentative $\mathcal{C}$.

1. Calculer $f'(x)$, étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $[-2\,;\,2]$.
2. Montrer que l'équation $f(x) = 0$ admet exactement trois solutions dans $[-2\,;\,2]$ : l'une dans $]-2\,;\,-1[$, l'autre dans $]-1\,;\,1[$ et la troisième dans $]1\,;\,2[$.
3. Montrer que la plus grande solution $\alpha$ vérifie $1{,}5 < \alpha < 1{,}6$.
4. Donner la valeur de $\alpha$ arrondie à $10^{-1}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.5, tolerance: 0 },
      hint: "f′(x) = 3(x − 1)(x + 1). Calcule f(−2), f(−1), f(1) et f(2), puis applique le TVI sur chaque intervalle où f est monotone.",
      solution: r`1. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. Le signe de $f'$ est celui de $(x-1)(x+1)$ : positif sur $[-2\,;\,-1[$, négatif sur $]-1\,;\,1[$, positif sur $]1\,;\,2]$. Donc $f$ est croissante sur $[-2\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,2]$. Valeurs : $f(-2) = -8 + 6 + 1 = -1$, $f(-1) = -1 + 3 + 1 = 3$ (maximum local), $f(1) = 1 - 3 + 1 = -1$ (minimum local), $f(2) = 8 - 6 + 1 = 3$.

2. $f$ est continue et strictement monotone sur chacun des trois intervalles.
- Sur $[-2\,;\,-1]$, $f$ croît de $-1$ à $3$ : comme $0$ est compris entre $f(-2)$ et $f(-1)$, le TVI donne une unique solution dans $]-2\,;\,-1[$.
- Sur $[-1\,;\,1]$, $f$ décroît de $3$ à $-1$ : il y a une unique solution dans $]-1\,;\,1[$.
- Sur $[1\,;\,2]$, $f$ croît de $-1$ à $3$ : il y a une unique solution dans $]1\,;\,2[$.

Il y a donc exactement trois solutions dans $[-2\,;\,2]$.

3. $f(1{,}5) = 1{,}5^3 - 3 \times 1{,}5 + 1 = 3{,}375 - 4{,}5 + 1 = -0{,}125 < 0$ et $f(1{,}6) = 1{,}6^3 - 4{,}8 + 1 = 4{,}096 - 4{,}8 + 1 = 0{,}296 > 0$. Sur $[1\,;\,2]$, $f$ est strictement croissante, donc $1{,}5 < \alpha < 1{,}6$.

4. On a $f(1{,}53) = 1{,}53^3 - 4{,}59 + 1 = 3{,}581577 - 4{,}59 + 1 = -0{,}008423 < 0$, donc $\alpha > 1{,}53$. Ainsi $\alpha \in ]1{,}53\,;\,1{,}6[$, ce qui donne $\alpha \approx 1{,}5$ arrondi à $10^{-1}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Dérivation", "Variations", "Théorème des valeurs intermédiaires", "Encadrement"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "tle-derivation-convexite": [
    {
      title: "Problème type LLG — Convexité et inégalités classiques",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = e^x - x - 1$.

1. Calculer $f'(x)$ et $f''(x)$. En déduire que $f$ est strictement convexe sur $\mathbb{R}$.
2. Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$. En déduire que, pour tout réel $x$, $e^x \ge 1 + x$.
3. Pour $x \ge 0$, on pose $g(x) = e^x - 1 - x - \frac{x^2}{2}$. Montrer que $g''(x) = e^x - 1$, étudier le signe de $g''$ sur $[0\,;\,+\infty[$, puis montrer que $g'(x) \ge 0$ et enfin que $g(x) \ge 0$ sur $[0\,;\,+\infty[$.
4. Montrer que, pour tout réel $x > 0$,
$$\frac{e^x - 1 - x}{x^2} \ge \frac12.$$
Quel est le minorant obtenu ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0 },
      hint: "g′(x) = e^x − 1 − x = f(x) ≥ 0 d'après la question 2. Donc g est croissante et g(x) ≥ g(0) = 0. Divise ensuite par x² > 0.",
      solution: r`1. $f'(x) = e^x - 1$ et $f''(x) = e^x$. Pour tout réel $x$, $e^x > 0$, donc $f''(x) > 0$ : $f$ est strictement convexe sur $\mathbb{R}$.

2. $f'(x) = e^x - 1 > 0 \iff e^x > 1 \iff x > 0$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$. Son minimum est $f(0) = e^0 - 0 - 1 = 0$. Ainsi $f(x) \ge 0$ pour tout réel $x$, c'est-à-dire $e^x \ge 1 + x$. (On retrouve que la courbe de l'exponentielle est au-dessus de sa tangente en $0$.)

3. $g'(x) = e^x - 1 - x$ et $g''(x) = e^x - 1$. Pour $x \ge 0$, $e^x \ge 1$, donc $g''(x) \ge 0$ : $g'$ est croissante sur $[0\,;\,+\infty[$. Comme $g'(0) = 1 - 1 - 0 = 0$, on a $g'(x) \ge g'(0) = 0$ pour tout $x \ge 0$. Donc $g$ est croissante sur $[0\,;\,+\infty[$, et pour tout $x \ge 0$, $g(x) \ge g(0) = 1 - 1 - 0 - 0 = 0$.

4. Pour $x > 0$, l'inégalité $g(x) \ge 0$ s'écrit $e^x - 1 - x - \frac{x^2}{2} \ge 0$, soit $e^x - 1 - x \ge \frac{x^2}{2}$. En divisant par $x^2 > 0$ :
$$\frac{e^x - 1 - x}{x^2} \ge \frac12.$$
Le minorant obtenu est $\frac12 = 0{,}5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Convexité", "Dérivée seconde", "Inégalités", "Fonction exponentielle"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Étude complète de x·e^(−x)",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x e^{-x}$, de courbe représentative $\mathcal{C}$ dans un repère orthonormé.

1. Calculer $f'(x)$, puis $f''(x)$. Dresser le tableau de variations de $f$ et déterminer ses limites en $-\infty$ et en $+\infty$.
2. Étudier la convexité de $f$ et préciser les coordonnées du point d'inflexion de $\mathcal{C}$.
3. Montrer que $f$ admet un maximum global sur $\mathbb{R}$, atteint en $x = 1$, et donner sa valeur exacte.
4. Donner la valeur de ce maximum arrondie à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.368, tolerance: 0.002 },
      hint: "f′(x) = (1 − x)e^(−x) et f″(x) = (x − 2)e^(−x). Le maximum est f(1) = e^(−1) = 1/e ≈ 0,368.",
      solution: r`1. Avec la formule $(uv)' = u'v + uv'$ : $f'(x) = 1 \times e^{-x} + x(-e^{-x}) = (1 - x)e^{-x}$. Puis $f''(x) = (-1)e^{-x} + (1 - x)(-e^{-x}) = (x - 2)e^{-x}$. On a $f'(x) > 0 \iff 1 - x > 0 \iff x < 1$. Donc $f$ est croissante sur $]-\infty\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$. Limites : $\lim_{x\to-\infty} x e^{-x} = -\infty$ (car $x \to -\infty$ et $e^{-x} \to +\infty$), et par croissances comparées $\lim_{x\to+\infty} x e^{-x} = 0$.

2. $e^{-x} > 0$, donc $f''(x)$ a le signe de $x - 2$. $f''(x) < 0$ sur $]-\infty\,;\,2[$ et $f''(x) > 0$ sur $]2\,;\,+\infty[$. Donc $f$ est concave sur $]-\infty\,;\,2]$ et convexe sur $[2\,;\,+\infty[$. La courbe admet un point d'inflexion au point d'abscisse $2$, de coordonnées $(2\,;\,2e^{-2})$.

3. D'après le tableau de variations, $f$ admet un maximum global en $x = 1$, et ce maximum vaut $f(1) = 1 \times e^{-1} = e^{-1} = \frac1e$.

4. $\frac1e \approx 0{,}367879$, soit environ $0{,}368$ arrondi à $10^{-3}$.`,
      difficulty: 4,
      points: 5,
      skills: ["Dérivation", "Fonction exponentielle", "Convexité", "Point d'inflexion", "Optimisation"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "tle-logarithme": [
    {
      title: "Problème type LLG — Équation et inéquation logarithmiques",
      prompt: r`On veut résoudre dans $\mathbb{R}$ l'équation $(E) : \ln(x) + \ln(x + 2) = \ln(3)$, puis l'inéquation $(I) : \ln(x + 2) \le \ln(4 - x)$.

1. Déterminer l'ensemble de définition de l'équation $(E)$.
2. Résoudre $(E)$.
3. Déterminer l'ensemble de définition de l'inéquation $(I)$, puis la résoudre.
4. Combien y a-t-il d'entiers relatifs solutions de $(I)$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Pour (E), il faut x > 0 et x + 2 > 0, puis utiliser ln a + ln b = ln(ab). Pour (I), il faut x + 2 > 0 et 4 − x > 0, puis utiliser la stricte croissance de ln.",
      solution: r`1. $\ln(x)$ existe si $x > 0$ et $\ln(x+2)$ existe si $x + 2 > 0$, soit $x > -2$. L'ensemble de définition de $(E)$ est donc $]0\,;\,+\infty[$.

2. Pour $x > 0$ : $\ln(x) + \ln(x+2) = \ln\big(x(x+2)\big)$. L'équation équivaut donc à $x(x+2) = 3$, soit $x^2 + 2x - 3 = 0$. Le discriminant vaut $4 + 12 = 16$, d'où $x = \frac{-2 - 4}{2} = -3$ ou $x = \frac{-2 + 4}{2} = 1$. Comme $x$ doit être strictement positif, la seule solution est $x = 1$. Ainsi $S_E = \{1\}$.

3. Pour $(I)$, il faut $x + 2 > 0$ et $4 - x > 0$, c'est-à-dire $-2 < x < 4$. L'ensemble de définition est $]-2\,;\,4[$. La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, l'inéquation équivaut à $x + 2 \le 4 - x$, soit $2x \le 2$, c'est-à-dire $x \le 1$. En tenant compte de l'ensemble de définition, $S_I = ]-2\,;\,1]$.

4. Les entiers relatifs appartenant à $]-2\,;\,1]$ sont $-1$, $0$ et $1$ : il y en a $3$.`,
      difficulty: 4,
      points: 5,
      skills: ["Fonction logarithme", "Équation logarithmique", "Inéquation", "Ensemble de définition"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Étude de x ln x − x + 1 et tangente",
      prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x\ln x - x + 1$, de courbe représentative $\mathcal{C}$.

1. Calculer $f'(x)$ et $f''(x)$. Dresser le tableau de variations de $f$ et donner son minimum.
2. En déduire que, pour tout réel $x > 0$, $\ln x \le x - 1$.
3. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $x = e$.
4. Déterminer l'abscisse du point d'intersection de $T$ avec l'axe des abscisses, et en donner une valeur approchée à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1.718, tolerance: 0.002 },
      hint: "f′(x) = ln x, donc f est décroissante sur ]0 ; 1] et croissante sur [1 ; +∞[, avec f(1) = 0. Au point d'abscisse e : f(e) = 1 et f′(e) = 1.",
      solution: r`1. $f$ est dérivable sur $]0\,;\,+\infty[$ et $f'(x) = \ln x + x \times \frac1x - 1 = \ln x$. Puis $f''(x) = \frac1x > 0$. On a $f'(x) \le 0$ pour $x \in ]0\,;\,1]$ et $f'(x) \ge 0$ pour $x \in [1\,;\,+\infty[$. Donc $f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Son minimum est $f(1) = 1 \times \ln 1 - 1 + 1 = 0$. (Limites : en $0^+$, $x\ln x \to 0$, donc $f(x) \to 0$ ; en $+\infty$, $f(x) = x(\ln x - 1) + 1 \to +\infty$.)

2. D'après la question 1, $f(x) \ge f(1) = 0$ pour tout $x > 0$, donc $x\ln x \ge x - 1$. En remplaçant $x$ par $\frac1x$ (qui est aussi strictement positif) dans cette inégalité : $\frac1x \ln\left(\frac1x\right) \ge \frac1x - 1$. Or $\ln\left(\frac1x\right) = -\ln x$, donc $-\frac{\ln x}{x} \ge \frac{1 - x}{x}$. En multipliant par $x > 0$ : $-\ln x \ge 1 - x$, soit $\ln x \le x - 1$.

3. $f(e) = e\ln e - e + 1 = e - e + 1 = 1$ et $f'(e) = \ln e = 1$. La tangente $T$ a donc pour équation $y = f'(e)(x - e) + f(e) = 1(x - e) + 1 = x - e + 1$.

4. $T$ coupe l'axe des abscisses lorsque $y = 0$, soit $x - e + 1 = 0$, d'où $x = e - 1 \approx 1{,}718$ (car $e \approx 2{,}71828$).`,
      difficulty: 4,
      points: 5,
      skills: ["Fonction logarithme", "Dérivation", "Convexité", "Tangente", "Inégalité"],
      source: SOURCE,
    },
  ],
};
