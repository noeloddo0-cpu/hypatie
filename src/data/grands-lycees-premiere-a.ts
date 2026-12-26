import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour la Première spécialité.
 * Première moitié : chapitres 1 à 4.
 */
export const grandsLyceesPremiereA: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "1re-second-degre": [
    {
      title: "Problème type LLG — Nombre de solutions selon un paramètre",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -x^2 + 2x + 3$.

1. Montrer que $f(x) = 4 - (x - 1)^2$.
2. Résoudre l'équation $f(x) = 0$, puis l'inéquation $f(x) \ge 0$.
3. Soit $a$ un réel. Discuter, selon la valeur de $a$, le nombre de solutions de l'équation $f(x) = a$.
4. Quel est le plus grand entier relatif $a$ pour lequel l'équation $f(x) = a$ admet exactement deux solutions ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "f(x) = a équivaut à (x − 1)² = 4 − a. Une équation X² = k admet deux solutions si et seulement si k > 0.",
      solution: r`1. $4 - (x-1)^2 = 4 - (x^2 - 2x + 1) = -x^2 + 2x + 3 = f(x)$.

2. $f(x) = 0 \iff (x-1)^2 = 4 \iff x - 1 = 2$ ou $x - 1 = -2 \iff x = 3$ ou $x = -1$. Donc $S = \{-1\,;\,3\}$. Comme $f$ est un trinôme du second degré de coefficient dominant $-1 < 0$, $f(x) \ge 0$ entre les racines : $S = [-1\,;\,3]$. (On peut aussi écrire $4 - (x-1)^2 \ge 0 \iff (x-1)^2 \le 4 \iff |x-1| \le 2 \iff -1 \le x \le 3$.)

3. $f(x) = a \iff 4 - (x-1)^2 = a \iff (x-1)^2 = 4 - a$.
- Si $a > 4$, alors $4 - a < 0$ : l'équation n'a aucune solution.
- Si $a = 4$, alors $(x-1)^2 = 0$ : une seule solution, $x = 1$.
- Si $a < 4$, alors $4 - a > 0$ : deux solutions, $x = 1 + \sqrt{4-a}$ et $x = 1 - \sqrt{4-a}$.

4. L'équation admet exactement deux solutions si et seulement si $a < 4$. Le plus grand entier relatif strictement inférieur à $4$ est $3$.`,
      difficulty: 4,
      points: 5,
      skills: ["Second degré", "Forme canonique", "Discussion paramétrique"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Somme, produit et puissances",
      prompt: r`Deux nombres réels $x$ et $y$ vérifient $x + y = 6$ et $xy = 4$.

1. Justifier que $x$ et $y$ sont les deux solutions de l'équation $t^2 - 6t + 4 = 0$, puis résoudre cette équation.
2. Calculer $x^2 + y^2$.
3. En développant $(x+y)^3$, montrer que $x^3 + y^3 = (x+y)^3 - 3xy(x+y)$, puis calculer $x^3 + y^3$.
4. Que vaut $x^3 + y^3$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 144, tolerance: 0 },
      hint: "x² + y² = (x + y)² − 2xy. Et (x + y)³ = x³ + 3x²y + 3xy² + y³ = x³ + y³ + 3xy(x + y).",
      solution: r`1. Pour tout réel $t$, $(t - x)(t - y) = t^2 - (x+y)t + xy = t^2 - 6t + 4$. Donc $x$ et $y$ sont les solutions de $t^2 - 6t + 4 = 0$. Son discriminant vaut $\Delta = 36 - 16 = 20 = (2\sqrt5)^2$, d'où $t = \frac{6 \pm 2\sqrt5}{2} = 3 \pm \sqrt5$. Ainsi $\{x\,;\,y\} = \{3 - \sqrt5\,;\,3 + \sqrt5\}$.

2. $x^2 + y^2 = (x+y)^2 - 2xy = 36 - 8 = 28$.

3. $(x+y)^3 = x^3 + 3x^2y + 3xy^2 + y^3 = x^3 + y^3 + 3xy(x+y)$. Donc $x^3 + y^3 = (x+y)^3 - 3xy(x+y) = 6^3 - 3 \times 4 \times 6 = 216 - 72 = 144$.

4. On obtient $x^3 + y^3 = 144$. (Vérification directe : $(3+\sqrt5)^3 = 27 + 27\sqrt5 + 45 + 5\sqrt5 = 72 + 32\sqrt5$, et de même $(3-\sqrt5)^3 = 72 - 32\sqrt5$ ; la somme vaut bien $144$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Second degré", "Somme et produit", "Identités remarquables"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "1re-suites": [
    {
      title: "Problème type LLG — Suite arithmético-géométrique",
      prompt: r`La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$,
$$u_{n+1} = 2u_n + 3.$$

1. Calculer $u_1$, $u_2$ et $u_3$.
2. On cherche un réel $\ell$ tel que $\ell = 2\ell + 3$. Déterminer $\ell$.
3. On pose $v_n = u_n - \ell$. Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme, puis exprimer $v_n$ en fonction de $n$.
4. En déduire $u_n$ en fonction de $n$, puis calculer $u_{10}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 4093, tolerance: 0 },
      hint: "ℓ = −3. Alors v_{n+1} = u_{n+1} + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n, avec v_0 = 4.",
      solution: r`1. $u_1 = 2 \times 1 + 3 = 5$ ; $u_2 = 2 \times 5 + 3 = 13$ ; $u_3 = 2 \times 13 + 3 = 29$.

2. $\ell = 2\ell + 3 \iff -\ell = 3 \iff \ell = -3$.

3. $v_n = u_n + 3$. Alors $v_{n+1} = u_{n+1} + 3 = (2u_n + 3) + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n$. La suite $(v_n)$ est donc géométrique de raison $2$ et de premier terme $v_0 = u_0 + 3 = 4$. Ainsi $v_n = 4 \times 2^n = 2^{n+2}$.

4. Comme $v_n = u_n + 3$, on a $u_n = v_n - 3 = 4 \times 2^n - 3 = 2^{n+2} - 3$. En particulier $u_{10} = 4 \times 2^{10} - 3 = 4 \times 1024 - 3 = 4096 - 3 = 4093$. (Vérification : $u_3 = 4 \times 8 - 3 = 29$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Suite récurrente", "Suite géométrique auxiliaire", "Point fixe"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Somme des premiers entiers",
      prompt: r`Pour tout entier naturel non nul $n$, on pose $S_n = 1 + 2 + \dots + n$.

1. Calculer $S_{10}$ et $S_{100}$.
2. Montrer que $S_n = \frac{n(n+1)}{2}$.
3. Justifier que la suite $(S_n)$ est strictement croissante.
4. Déterminer l'entier $n$ tel que $S_n = 210$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 20, tolerance: 0 },
      hint: "S_n = 210 équivaut à n(n + 1) = 420, soit n² + n − 420 = 0. Cherche une racine entière positive, ou calcule le discriminant 1681 = 41².",
      solution: r`1. $S_{10} = 1 + 2 + \dots + 10 = \frac{10 \times 11}{2} = 55$ et $S_{100} = 1 + 2 + \dots + 100 = \frac{100 \times 101}{2} = 5050$.

2. Écrivons $S_n$ dans les deux ordres :
$$S_n = 1 + 2 + \dots + (n-1) + n, \qquad S_n = n + (n-1) + \dots + 2 + 1.$$
En additionnant terme à terme, chaque colonne vaut $n + 1$ et il y a $n$ colonnes : $2S_n = n(n+1)$, donc $S_n = \frac{n(n+1)}{2}$.

3. Pour tout $n \ge 1$, $S_{n+1} - S_n = n + 1 > 0$. La suite $(S_n)$ est donc strictement croissante.

4. $S_n = 210 \iff \frac{n(n+1)}{2} = 210 \iff n^2 + n - 420 = 0$. Le discriminant vaut $\Delta = 1 + 1680 = 1681 = 41^2$, d'où $n = \frac{-1 + 41}{2} = 20$ ou $n = \frac{-1 - 41}{2} = -21$. Comme $n$ est un entier naturel, la seule solution est $n = 20$. On vérifie : $S_{20} = \frac{20 \times 21}{2} = 210$. La stricte croissance de $(S_n)$ garantit l'unicité.`,
      difficulty: 4,
      points: 5,
      skills: ["Suites", "Somme de termes", "Second degré", "Monotonie"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "1re-derivation": [
    {
      title: "Problème type LLG — Tangente et intersection avec la courbe",
      prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 2$, de courbe représentative $\mathcal{C}$ dans un repère orthonormé.

1. Calculer $f'(x)$, étudier son signe et dresser le tableau de variations de $f$.
2. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $2$.
3. Montrer que, pour tout réel $x$,
$$f(x) - (9x - 14) = (x - 2)^2(x + 4).$$
4. En déduire l'abscisse de l'autre point d'intersection de $T$ et de $\mathcal{C}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: -4, tolerance: 0 },
      hint: "f′(x) = 3x² − 3 = 3(x − 1)(x + 1). Pour la question 3, développe (x − 2)²(x + 4) pour vérifier, ou factorise en remarquant que 2 est racine double de f(x) − 9x + 14.",
      solution: r`1. $f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1)$. Le trinôme $3(x-1)(x+1)$ est positif sur $]-\infty\,;\,-1]$, négatif sur $[-1\,;\,1]$ et positif sur $[1\,;\,+\infty[$. Donc $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. De plus $f(-1) = -1 + 3 + 2 = 4$ (maximum local) et $f(1) = 1 - 3 + 2 = 0$ (minimum local).

2. $f(2) = 8 - 6 + 2 = 4$ et $f'(2) = 3 \times 4 - 3 = 9$. La tangente en $2$ a pour équation $y = f'(2)(x - 2) + f(2) = 9(x - 2) + 4 = 9x - 14$.

3. Développons : $(x-2)^2(x+4) = (x^2 - 4x + 4)(x+4) = x^3 + 4x^2 - 4x^2 - 16x + 4x + 16 = x^3 - 12x + 16$. Par ailleurs $f(x) - (9x - 14) = x^3 - 3x + 2 - 9x + 14 = x^3 - 12x + 16$. Les deux expressions sont égales : $f(x) - (9x-14) = (x-2)^2(x+4)$.

4. $T$ et $\mathcal{C}$ se coupent lorsque $f(x) = 9x - 14 \iff (x-2)^2(x+4) = 0$. Les solutions sont $x = 2$ (point de tangence, racine double) et $x = -4$. L'autre point d'intersection a donc pour abscisse $-4$. (Son ordonnée vaut $9 \times (-4) - 14 = -50$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Dérivation", "Variations", "Tangente", "Factorisation"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Étude d'une fonction rationnelle",
      prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par
$$f(x) = \frac{2x + 1}{x^2 + 2}.$$

1. Montrer que, pour tout $x \ge 0$,
$$f'(x) = \frac{-2(x + 2)(x - 1)}{(x^2 + 2)^2}.$$
2. Étudier le signe de $f'(x)$ sur $[0\,;\,+\infty[$ et dresser le tableau de variations de $f$.
3. Résoudre l'équation $f(x) = 1$.
4. Quelle est la valeur maximale de $f$ sur $[0\,;\,+\infty[$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1, tolerance: 0 },
      hint: "Applique (u/v)′ = (u′v − uv′)/v² avec u(x) = 2x + 1 et v(x) = x² + 2. Le numérateur obtenu est −2x² − 2x + 4, à factoriser.",
      solution: r`1. Avec $u(x) = 2x+1$ ($u'(x) = 2$) et $v(x) = x^2+2$ ($v'(x) = 2x$) :
$$f'(x) = \frac{2(x^2+2) - (2x+1)(2x)}{(x^2+2)^2} = \frac{2x^2 + 4 - 4x^2 - 2x}{(x^2+2)^2} = \frac{-2x^2 - 2x + 4}{(x^2+2)^2}.$$
Or $-2x^2 - 2x + 4 = -2(x^2 + x - 2) = -2(x+2)(x-1)$. Donc $f'(x) = \frac{-2(x+2)(x-1)}{(x^2+2)^2}$.

2. Sur $[0\,;\,+\infty[$, $(x^2+2)^2 > 0$, $x + 2 > 0$ et $-2 < 0$. Le signe de $f'(x)$ est donc l'opposé de celui de $x - 1$ : $f'(x) > 0$ sur $[0\,;\,1[$ et $f'(x) < 0$ sur $]1\,;\,+\infty[$. Ainsi $f$ est croissante sur $[0\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$. On a $f(0) = \frac12$ et $f(1) = \frac{3}{3} = 1$.

3. Pour $x \ge 0$ : $f(x) = 1 \iff \frac{2x+1}{x^2+2} = 1 \iff 2x + 1 = x^2 + 2 \iff x^2 - 2x + 1 = 0 \iff (x-1)^2 = 0 \iff x = 1$. La seule solution est $x = 1$.

4. D'après le tableau de variations, $f$ atteint son maximum en $x = 1$ et ce maximum vaut $f(1) = 1$.`,
      difficulty: 4,
      points: 5,
      skills: ["Dérivée d'un quotient", "Variations", "Maximum", "Équation"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "1re-etude-fonctions": [
    {
      title: "Problème type LLG — Le champ au bord du mur",
      prompt: r`Un éleveur veut clôturer un champ rectangulaire en utilisant un mur comme quatrième côté. Il dispose de $40$ mètres de clôture pour les trois autres côtés. On note $x$ la longueur de chacun des deux côtés perpendiculaires au mur, et $y$ la longueur du côté parallèle au mur.

1. Exprimer $y$ en fonction de $x$, puis préciser l'intervalle auquel appartient $x$.
2. Montrer que l'aire $\mathcal{A}(x)$ du champ vaut $-2x^2 + 40x$.
3. Montrer que $\mathcal{A}(x) = -2(x - 10)^2 + 200$.
4. Quelles dimensions donnent l'aire maximale ? Quelle est cette aire maximale ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 200, tolerance: 0 },
      hint: "La clôture mesure 2x + y = 40. L'aire vaut x × y ; remplace y par 40 − 2x, puis mets le trinôme sous forme canonique.",
      solution: r`1. La clôture mesure les deux côtés perpendiculaires et le côté parallèle : $2x + y = 40$, donc $y = 40 - 2x$. Comme $x > 0$ et $y > 0$, on a $40 - 2x > 0$, soit $x < 20$. Ainsi $x \in ]0\,;\,20[$.

2. L'aire vaut $\mathcal{A}(x) = x \times y = x(40 - 2x) = -2x^2 + 40x$.

3. $-2(x-10)^2 + 200 = -2(x^2 - 20x + 100) + 200 = -2x^2 + 40x - 200 + 200 = -2x^2 + 40x = \mathcal{A}(x)$.

4. Pour tout réel $x$, $(x-10)^2 \ge 0$, donc $-2(x-10)^2 \le 0$ et $\mathcal{A}(x) \le 200$. L'aire maximale vaut $\mathcal{A}(10) = 200$, atteinte pour $x = 10$, et alors $y = 40 - 2 \times 10 = 20$. Le champ doit donc mesurer $10$ m (perpendiculairement au mur) sur $20$ m (parallèlement au mur), pour une aire maximale de $200$ m².`,
      difficulty: 4,
      points: 5,
      skills: ["Fonction", "Second degré", "Forme canonique", "Optimisation"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Minimum de x + 2/(x − 1)",
      prompt: r`Soit $f$ la fonction définie sur $]1\,;\,+\infty[$ par
$$f(x) = x + \frac{2}{x - 1}.$$

1. Montrer que, pour tout $x > 1$,
$$f'(x) = \frac{(x - 1)^2 - 2}{(x - 1)^2}.$$
2. Factoriser $(x - 1)^2 - 2$ à l'aide de $x - 1 - \sqrt2$ et $x - 1 + \sqrt2$, puis étudier le signe de $f'(x)$ sur $]1\,;\,+\infty[$.
3. Dresser le tableau de variations de $f$ et montrer que $f$ admet un minimum en $x = 1 + \sqrt2$.
4. Calculer la valeur exacte de ce minimum, puis en donner une valeur approchée à $10^{-3}$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 3.828, tolerance: 0.002 },
      hint: "Le minimum est f(1 + √2) = 1 + √2 + 2/√2. Or 2/√2 = √2, donc le minimum vaut 1 + 2√2 ≈ 3,828.",
      solution: r`1. $f'(x) = 1 - \frac{2}{(x-1)^2} = \frac{(x-1)^2 - 2}{(x-1)^2}$.

2. $(x-1)^2 - 2 = \big((x-1) - \sqrt2\big)\big((x-1) + \sqrt2\big)$. Sur $]1\,;\,+\infty[$, $(x-1)^2 > 0$ et $x - 1 + \sqrt2 > \sqrt2 > 0$. Le signe de $f'(x)$ est donc celui de $x - 1 - \sqrt2$ : $f'(x) < 0$ si $1 < x < 1 + \sqrt2$, $f'(x) = 0$ si $x = 1 + \sqrt2$, $f'(x) > 0$ si $x > 1 + \sqrt2$.

3. $f$ est donc strictement décroissante sur $]1\,;\,1 + \sqrt2]$ et strictement croissante sur $[1 + \sqrt2\,;\,+\infty[$. Elle admet un minimum en $x = 1 + \sqrt2$. De plus, quand $x \to 1^+$, $f(x) \to +\infty$, et quand $x \to +\infty$, $f(x) \to +\infty$.

4. Le minimum vaut
$$f(1+\sqrt2) = 1 + \sqrt2 + \frac{2}{1+\sqrt2-1} = 1 + \sqrt2 + \frac{2}{\sqrt2} = 1 + \sqrt2 + \sqrt2 = 1 + 2\sqrt2 \approx 3{,}828.$$`,
      difficulty: 4,
      points: 5,
      skills: ["Dérivation", "Signe d'un quotient", "Variations", "Minimum", "Racines carrées"],
      source: SOURCE,
    },
  ],
};
