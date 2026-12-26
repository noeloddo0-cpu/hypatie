import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour la Seconde.
 * Seconde moitié : chapitres 7 à 12.
 */
export const grandsLyceesSecondeB: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "2nde-droites": [
    {
      title: "Problème type LLG — Intersection et parallélisme",
      prompt: r`Dans un repère orthonormé, on considère les droites $d_1 : y = 2x - 3$ et $d_2 : y = -x + 6$.

1. Déterminer les coordonnées du point d'intersection $I$ de $d_1$ et $d_2$.
2. Soit $d_3$ la droite parallèle à $d_1$ passant par $A(0\,;\,5)$. Déterminer une équation de $d_3$.
3. Calculer les coordonnées du point d'intersection $J$ de $d_3$ et de $d_2$.
4. Quelle est l'ordonnée de $J$ ? (Donner la valeur exacte ou une valeur approchée à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 5.667, tolerance: 0.002 },
      hint: "Deux droites parallèles ont le même coefficient directeur. Pour J, résous 2x + 5 = −x + 6 puis remplace x dans l'une des équations.",
      solution: r`1. $I$ appartient aux deux droites, donc son abscisse vérifie $2x - 3 = -x + 6$, soit $3x = 9$ et $x = 3$. Alors $y = 2 \times 3 - 3 = 3$. Donc $I(3\,;\,3)$.

2. $d_3$ est parallèle à $d_1$, donc son coefficient directeur est $2$ : son équation est de la forme $y = 2x + b$. Comme $A(0\,;\,5) \in d_3$, on a $5 = 2 \times 0 + b$, donc $b = 5$. Ainsi $d_3 : y = 2x + 5$.

3. $J$ vérifie $2x + 5 = -x + 6$, donc $3x = 1$ et $x = \frac13$. Alors $y = 2 \times \frac13 + 5 = \frac23 + \frac{15}{3} = \frac{17}{3}$. Donc $J\left(\frac13\,;\,\frac{17}{3}\right)$.

4. L'ordonnée de $J$ vaut $\frac{17}{3} \approx 5{,}667$.`,
      difficulty: 4,
      points: 5,
      skills: ["Équation de droite", "Intersection", "Parallélisme", "Système"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Droite, axes et aire d'un triangle",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,4)$ et $B(3\,;\,10)$. Soit $\Delta$ la droite passant par $A$ et $B$.

1. Montrer que le coefficient directeur de $\Delta$ est $3$, puis que $\Delta$ a pour équation $y = 3x + 1$.
2. $\Delta$ coupe l'axe des abscisses en $C$ et l'axe des ordonnées en $D$. Déterminer les coordonnées de $C$ et de $D$.
3. Calculer l'aire du triangle $OCD$, où $O$ est l'origine du repère.
4. Donner la valeur de cette aire (fraction ou valeur approchée à $10^{-3}$).`,
      type: "numeric",
      answer: { type: "numeric", value: 0.167, tolerance: 0.002 },
      hint: "OC = |x_C| et OD = |y_D| ; le triangle OCD est rectangle en O, son aire vaut ½ × OC × OD.",
      solution: r`1. Le coefficient directeur de $\Delta$ est $\frac{y_B - y_A}{x_B - x_A} = \frac{10 - 4}{3 - 1} = \frac62 = 3$. L'équation est donc de la forme $y = 3x + b$. Avec $A(1\,;\,4)$ : $4 = 3 \times 1 + b$, soit $b = 1$. Ainsi $\Delta : y = 3x + 1$.

2. $C$ est sur l'axe des abscisses, donc son ordonnée est nulle : $3x + 1 = 0$ donne $x = -\frac13$. Ainsi $C\left(-\frac13\,;\,0\right)$. $D$ est sur l'axe des ordonnées, donc son abscisse est nulle : $y = 3 \times 0 + 1 = 1$. Ainsi $D(0\,;\,1)$.

3. Le triangle $OCD$ est rectangle en $O$ (les axes sont perpendiculaires). Ses côtés de l'angle droit mesurent $OC = \left|-\frac13\right| = \frac13$ et $OD = |1| = 1$. Son aire vaut
$$\mathcal{A} = \frac12 \times OC \times OD = \frac12 \times \frac13 \times 1 = \frac16.$$

4. L'aire vaut $\frac16 \approx 0{,}167$ unité d'aire.`,
      difficulty: 4,
      points: 5,
      skills: ["Équation de droite", "Intersections avec les axes", "Aire", "Repérage"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-fonctions": [
    {
      title: "Problème type LLG — Fonction rationnelle et inéquation",
      prompt: r`Soit $f$ la fonction définie par $f(x) = \frac{2x - 1}{x + 2}$.

1. Déterminer l'ensemble de définition de $f$.
2. Calculer $f(0)$ et $f(2)$.
3. Résoudre l'équation $f(x) = 3$.
4. Montrer que, pour $x \ne -2$, $f(x) \le 1$ équivaut à $\frac{x - 3}{x + 2} \le 0$, puis résoudre cette inéquation.
5. Combien y a-t-il d'entiers relatifs $x$ tels que $f(x) \le 1$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "Pour la question 4, écris f(x) − 1 = (2x − 1 − (x + 2))/(x + 2). L'ensemble solution est ]−2 ; 3].",
      solution: r`1. $f(x)$ existe si et seulement si $x + 2 \ne 0$, donc $D_f = \mathbb{R} \setminus \{-2\}$.

2. $f(0) = \frac{2 \times 0 - 1}{0 + 2} = -\frac12$ et $f(2) = \frac{2 \times 2 - 1}{2 + 2} = \frac34$.

3. $f(x) = 3 \iff \frac{2x-1}{x+2} = 3 \iff 2x - 1 = 3(x + 2) \iff 2x - 1 = 3x + 6 \iff x = -7$. La solution est $-7$ (bien différente de $-2$).

4. Pour $x \ne -2$ : $f(x) - 1 = \frac{2x-1}{x+2} - \frac{x+2}{x+2} = \frac{x-3}{x+2}$. Donc $f(x) \le 1 \iff \frac{x-3}{x+2} \le 0$. Le numérateur s'annule en $3$, le dénominateur en $-2$ (valeur interdite). Sur $]-\infty\,;\,-2[$, le quotient est positif ; sur $]-2\,;\,3]$, il est négatif ou nul ; sur $[3\,;\,+\infty[$, il est positif ou nul. L'ensemble des solutions est $S = ]-2\,;\,3]$.

5. Les entiers relatifs de $]-2\,;\,3]$ sont $-1, 0, 1, 2, 3$ : il y en a $5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Ensemble de définition", "Équation", "Inéquation", "Tableau de signes"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Forme canonique et équations",
      prompt: r`Soit $f(x) = x^2 - 4x + 1$.

1. Montrer que $f(x) = (x - 2)^2 - 3$.
2. Résoudre l'équation $f(x) = 0$ (on donnera les valeurs exactes).
3. Résoudre l'équation $f(x) = 6$.
4. Quel est le produit des solutions de l'équation $f(x) = 6$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: -5, tolerance: 0 },
      hint: "Pour f(x) = 6 : (x − 2)² − 3 = 6, donc (x − 2)² = 9. Deux solutions à trouver.",
      solution: r`1. $(x-2)^2 - 3 = (x^2 - 4x + 4) - 3 = x^2 - 4x + 1 = f(x)$.

2. $f(x) = 0 \iff (x-2)^2 = 3 \iff x - 2 = \sqrt3$ ou $x - 2 = -\sqrt3 \iff x = 2 + \sqrt3$ ou $x = 2 - \sqrt3$. L'ensemble des solutions est $S_1 = \{2 - \sqrt3\,;\,2 + \sqrt3\}$.

3. $f(x) = 6 \iff (x-2)^2 - 3 = 6 \iff (x-2)^2 = 9 \iff x - 2 = 3$ ou $x - 2 = -3$, c'est-à-dire $x = 5$ ou $x = -1$. On vérifie : $f(5) = 25 - 20 + 1 = 6$ et $f(-1) = 1 + 4 + 1 = 6$.

4. Le produit des solutions vaut $5 \times (-1) = -5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Forme canonique", "Équation", "Racines carrées", "Second degré"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-variations": [
    {
      title: "Problème type LLG — Variations d'un trinôme",
      prompt: r`Soit $f(x) = -2x^2 + 8x - 1$.

1. Montrer que $f(x) = -2(x - 2)^2 + 7$.
2. Dresser le tableau de variations de $f$ sur $\mathbb{R}$ et préciser son maximum.
3. Montrer que $f(x) \ge 5$ équivaut à $(x - 2)^2 \le 1$, puis résoudre cette inéquation.
4. Combien y a-t-il d'entiers relatifs $x$ tels que $f(x) \ge 5$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "−2(x − 2)² + 7 ≥ 5 équivaut à −2(x − 2)² ≥ −2, puis on divise par −2 en changeant le sens de l'inégalité.",
      solution: r`1. $-2(x-2)^2 + 7 = -2(x^2 - 4x + 4) + 7 = -2x^2 + 8x - 8 + 7 = -2x^2 + 8x - 1 = f(x)$.

2. Pour tout réel $x$, $(x-2)^2 \ge 0$, donc $-2(x-2)^2 \le 0$ et $f(x) = 7 - 2(x-2)^2 \le 7$. De plus, pour $x \le 2$, quand $x$ augmente, $x - 2$ augmente vers $0$ et $(x-2)^2$ diminue ; pour $x \ge 2$, $(x-2)^2$ augmente. Ainsi $f$ est strictement croissante sur $]-\infty\,;\,2]$ et strictement décroissante sur $[2\,;\,+\infty[$. Son maximum est $f(2) = 7$, atteint en $x = 2$.

3. $f(x) \ge 5 \iff -2(x-2)^2 + 7 \ge 5 \iff -2(x-2)^2 \ge -2 \iff (x-2)^2 \le 1$ (en divisant par $-2 < 0$, on change le sens de l'inégalité). Or $(x-2)^2 \le 1 \iff |x - 2| \le 1 \iff 1 \le x \le 3$. L'ensemble des solutions est $[1\,;\,3]$.

4. Les entiers relatifs de $[1\,;\,3]$ sont $1, 2, 3$ : il y en a $3$.`,
      difficulty: 4,
      points: 5,
      skills: ["Forme canonique", "Variations", "Maximum", "Inéquation"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Fonction homographique et variations",
      prompt: r`Soit $f$ la fonction définie sur $]-1\,;\,+\infty[$ par $f(x) = \frac{2x + 3}{x + 1}$.

1. Montrer que, pour tout $x > -1$, $f(x) = 2 + \frac{1}{x + 1}$.
2. Soient $a$ et $b$ deux réels tels que $-1 < a < b$. Montrer que $\frac{1}{a+1} > \frac{1}{b+1}$, puis que $f(a) > f(b)$. Que peut-on en déduire pour $f$ ?
3. Résoudre, sur $]-1\,;\,+\infty[$, l'équation $f(x) = \frac94$.
4. Quelle est la solution de cette équation ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "2 + 1/(x + 1) = 9/4 équivaut à 1/(x + 1) = 1/4, donc x + 1 = 4.",
      solution: r`1. $2 + \frac{1}{x+1} = \frac{2(x+1)}{x+1} + \frac{1}{x+1} = \frac{2x + 2 + 1}{x+1} = \frac{2x+3}{x+1} = f(x)$.

2. Si $-1 < a < b$, alors $0 < a + 1 < b + 1$. En divisant par le produit positif $(a+1)(b+1)$, on obtient $\frac{1}{a+1} > \frac{1}{b+1}$ (l'inverse renverse l'ordre sur les réels strictement positifs). En ajoutant $2$ : $2 + \frac{1}{a+1} > 2 + \frac{1}{b+1}$, c'est-à-dire $f(a) > f(b)$. La fonction $f$ est donc strictement décroissante sur $]-1\,;\,+\infty[$.

3. $f(x) = \frac94 \iff 2 + \frac{1}{x+1} = \frac94 \iff \frac{1}{x+1} = \frac94 - 2 = \frac14$. Comme $x + 1 > 0$, on obtient $x + 1 = 4$, soit $x = 3$. Cette valeur appartient bien à $]-1\,;\,+\infty[$.

4. La solution de l'équation est $x = 3$. On vérifie : $f(3) = \frac{2 \times 3 + 3}{3 + 1} = \frac94$.`,
      difficulty: 4,
      points: 5,
      skills: ["Sens de variation", "Fonction inverse", "Équation", "Démonstration"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-statistiques": [
    {
      title: "Problème type LLG — Moyenne, médiane et écart-type",
      prompt: r`On considère la série statistique suivante : $4\,;\,7\,;\,9\,;\,11\,;\,14\,;\,15$.

1. Calculer la moyenne $\bar x$ de cette série.
2. Déterminer sa médiane.
3. Calculer la variance $V$ (divisée par $n$) et l'écart-type $\sigma$ de cette série. (On donnera des valeurs approchées à $10^{-2}$.)
4. On ajoute une valeur $a$ à la série. Quelle valeur de $a$ faut-il choisir pour que la moyenne des sept valeurs soit égale à $11$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 17, tolerance: 0 },
      hint: "La somme des six valeurs initiales est 6 × 10 = 60. Après ajout de a, il y a 7 valeurs et la somme doit valoir 7 × 11 = 77.",
      solution: r`1. La somme des valeurs vaut $4 + 7 + 9 + 11 + 14 + 15 = 60$. Comme il y a $6$ valeurs, $\bar x = \frac{60}{6} = 10$.

2. La série ordonnée comporte $6$ valeurs (nombre pair). La médiane est la moyenne des $3^e$ et $4^e$ valeurs : $\frac{9 + 11}{2} = 10$.

3. Les écarts à la moyenne sont $-6, -3, -1, 1, 4, 5$. Leur carrés valent $36, 9, 1, 1, 16, 25$, de somme $88$. Donc $V = \frac{88}{6} = \frac{44}{3} \approx 14{,}67$ et $\sigma = \sqrt{\frac{44}{3}} \approx 3{,}83$.

4. La nouvelle série comporte $7$ valeurs et sa somme vaut $60 + a$. Pour que sa moyenne soit $11$, il faut $\frac{60 + a}{7} = 11$, soit $60 + a = 77$ et $a = 17$. La valeur à ajouter est donc $17$.`,
      difficulty: 4,
      points: 5,
      skills: ["Moyenne", "Médiane", "Variance", "Écart-type"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Moyenne pondérée et objectif",
      prompt: r`Un élève a obtenu trois notes au cours du trimestre : $8$ (coefficient $2$), $12$ (coefficient $3$) et $15$ (coefficient $2$).

1. Calculer sa moyenne pondérée actuelle. (Donner une valeur approchée à $10^{-2}$.)
2. On envisage un quatrième devoir de coefficient $3$, noté $x$ sur $20$. Montrer que la nouvelle moyenne, en fonction de $x$, vaut $\frac{82 + 3x}{10}$.
3. Quelle note $x$ l'élève doit-il obtenir pour que sa moyenne devienne exactement $13$ ?
4. Cette note est-elle possible ? Conclure en donnant la note nécessaire. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 16, tolerance: 0 },
      hint: "La somme des produits notes × coefficients vaut 82 pour un total de 7 coefficients. Avec le nouveau devoir, le total des coefficients passe à 10.",
      solution: r`1. La moyenne pondérée vaut $\frac{8 \times 2 + 12 \times 3 + 15 \times 2}{2 + 3 + 2} = \frac{16 + 36 + 30}{7} = \frac{82}{7} \approx 11{,}71$.

2. Avec le quatrième devoir, la somme des notes pondérées devient $82 + 3x$ et la somme des coefficients devient $2 + 3 + 2 + 3 = 10$. La nouvelle moyenne vaut donc $\frac{82 + 3x}{10}$.

3. On résout $\frac{82 + 3x}{10} = 13$, soit $82 + 3x = 130$, puis $3x = 48$ et $x = 16$.

4. La note $16$ est comprise entre $0$ et $20$ : elle est donc possible. L'élève doit obtenir $16$ pour avoir exactement $13$ de moyenne.`,
      difficulty: 4,
      points: 5,
      skills: ["Moyenne pondérée", "Équation", "Problème concret"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-probabilites": [
    {
      title: "Problème type LLG — Tirage sans remise dans une urne",
      prompt: r`Une urne contient $3$ boules rouges et $2$ boules bleues, indiscernables au toucher. On tire au hasard, successivement et sans remise, deux boules de l'urne.

1. En utilisant un arbre pondéré, calculer la probabilité que les deux boules tirées soient de même couleur.
2. Calculer la probabilité d'obtenir exactement une boule rouge lors des deux tirages.
3. On répète l'expérience un grand nombre de fois. Que peut-on conjecturer pour la fréquence de l'événement « exactement une boule rouge » ?
4. Donner la valeur exacte (ou décimale) de la probabilité d'obtenir exactement une boule rouge. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.6, tolerance: 0.002 },
      hint: "Au premier tirage, P(R) = 3/5 et P(B) = 2/5. Au second tirage sans remise, les probabilités changent. « Exactement une rouge » se réalise par RB ou BR.",
      solution: r`1. Notons $R$ l'événement « la boule tirée est rouge » et $B$ l'événement « elle est bleue ». Pour le premier tirage, $P(R) = \frac35$ et $P(B) = \frac25$. Pour le second tirage (sans remise) : $P_R(R) = \frac24 = \frac12$, $P_R(B) = \frac24 = \frac12$, $P_B(R) = \frac34$, $P_B(B) = \frac14$. Les deux boules sont de même couleur pour $RR$ ou $BB$ :
$$P(RR) = \frac35 \times \frac12 = \frac{3}{10}, \qquad P(BB) = \frac25 \times \frac14 = \frac{1}{10},$$
donc la probabilité cherchée vaut $\frac{3}{10} + \frac{1}{10} = \frac{4}{10} = \frac25 = 0{,}4$.

2. L'événement « exactement une boule rouge » est la réunion des deux issues incompatibles $RB$ et $BR$ :
$$P(RB) = \frac35 \times \frac12 = \frac{3}{10}, \qquad P(BR) = \frac25 \times \frac34 = \frac{3}{10}.$$
Donc $P(\text{exactement une rouge}) = \frac{3}{10} + \frac{3}{10} = \frac{6}{10} = \frac35 = 0{,}6$.

3. D'après la loi des grands nombres (observée en classe), si on répète un grand nombre de fois l'expérience, la fréquence de l'événement « exactement une boule rouge » se rapproche de sa probabilité, soit environ $0{,}6$.

4. La probabilité vaut $\frac35 = 0{,}6$.`,
      difficulty: 4,
      points: 5,
      skills: ["Arbre pondéré", "Probabilités", "Tirage sans remise", "Événements incompatibles"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Un jeu équitable",
      prompt: r`On propose le jeu suivant : on lance un dé cubique équilibré. Si le $6$ sort, le joueur gagne $m$ euros ; sinon, il perd $2$ euros. On note $G$ la variable aléatoire égale au gain algébrique du joueur (en euros).

1. Quelles sont les valeurs possibles de $G$ ? Donner la loi de probabilité de $G$.
2. Exprimer l'espérance $E(G)$ en fonction de $m$.
3. Pour quelle valeur de $m$ le jeu est-il équitable (c'est-à-dire $E(G) = 0$) ?
4. Donner cette valeur de $m$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 10, tolerance: 0 },
      hint: "P(G = m) = 1/6 et P(G = −2) = 5/6. L'espérance vaut m/6 − 2 × 5/6.",
      solution: r`1. Si le $6$ sort (probabilité $\frac16$), le gain vaut $m$ ; sinon (probabilité $\frac56$), le gain vaut $-2$ (le joueur perd $2$ euros). Donc $G$ prend les valeurs $m$ et $-2$, avec $P(G = m) = \frac16$ et $P(G = -2) = \frac56$.

2. Par définition de l'espérance :
$$E(G) = m \times \frac16 + (-2) \times \frac56 = \frac{m}{6} - \frac{10}{6} = \frac{m - 10}{6}.$$

3. Le jeu est équitable si et seulement si $E(G) = 0$, c'est-à-dire $\frac{m-10}{6} = 0$, soit $m = 10$.

4. Le jeu est équitable pour $m = 10$ euros. On vérifie : $\frac{10}{6} - \frac{10}{6} = 0$.`,
      difficulty: 4,
      points: 5,
      skills: ["Variable aléatoire", "Loi de probabilité", "Espérance", "Équité"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-python": [
    {
      title: "Problème type LLG — Lire et comprendre une boucle",
      prompt: r`On considère la fonction Python suivante.

[code]
def mystere(n):
    s = 0
    for k in range(1, n + 1):
        if k % 3 == 0:
            s = s + k
    return s
[/code]

1. Que calcule la fonction [[mystere]] ? Justifier que la boucle parcourt bien les entiers de $1$ à $n$ inclus.
2. Calculer [[mystere(10)]].
3. Calculer [[mystere(20)]].
4. Écrire une version de cette fonction qui utilise une boucle [[while]] au lieu de la boucle [[for]].
5. Quelle valeur renvoie [[mystere(20)]] ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 63, tolerance: 0 },
      hint: "k % 3 == 0 teste si k est divisible par 3. Les multiples de 3 inférieurs ou égaux à 20 sont 3, 6, 9, 12, 15, 18.",
      solution: r`1. La fonction [[mystere]] calcule la somme des entiers $k$ compris entre $1$ et $n$ qui sont divisibles par $3$. En effet, [[range(1, n + 1)]] énumère les entiers $1, 2, \dots, n$ (la borne $n+1$ est exclue), et [[k % 3 == 0]] teste si le reste de la division euclidienne de $k$ par $3$ est nul.

2. Pour $n = 10$, les multiples de $3$ sont $3, 6, 9$, donc [[mystere(10)]] $= 3 + 6 + 9 = 18$.

3. Pour $n = 20$, les multiples de $3$ sont $3, 6, 9, 12, 15, 18$. Leur somme vaut $3 + 6 + 9 + 12 + 15 + 18 = 63$.

4. Version avec une boucle [[while]] :
[code]
def mystere_while(n):
    s = 0
    k = 1
    while k <= n:
        if k % 3 == 0:
            s = s + k
        k = k + 1
    return s
[/code]

5. La fonction renvoie $63$.`,
      difficulty: 4,
      points: 5,
      skills: ["Python", "Boucle for", "Boucle while", "Divisibilité", "Lecture d'algorithme"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Boucle while et suite",
      prompt: r`On considère le programme Python suivant.

[code]
a = 3
n = 0
while a < 1000:
    a = 2 * a + 1
    n = n + 1
print(a, n)
[/code]

1. Recopier et compléter un tableau donnant les valeurs de $a$ et de $n$ après chaque passage dans la boucle, jusqu'à l'arrêt.
2. Combien de fois la boucle s'exécute-t-elle ? Que vaut $a$ à la sortie ?
3. Vérifier que les valeurs successives de $a$ s'écrivent $a_k = 2^{k+2} - 1$ après $k$ passages dans la boucle.
4. Que vaut la somme $a + n$ des deux valeurs affichées à la sortie du programme ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 1031, tolerance: 0 },
      hint: "La condition est testée avant chaque passage : la boucle s'arrête dès que a ≥ 1000. Calcule 2a + 1 jusqu'à dépasser 1000.",
      solution: r`1. Valeurs après chaque passage dans la boucle :
- passage 1 : $a$ passe de $3$ à $7$, $n = 1$ ;
- passage 2 : $a$ passe de $7$ à $15$, $n = 2$ ;
- passage 3 : $a$ passe de $15$ à $31$, $n = 3$ ;
- passage 4 : $a$ passe de $31$ à $63$, $n = 4$ ;
- passage 5 : $a$ passe de $63$ à $127$, $n = 5$ ;
- passage 6 : $a$ passe de $127$ à $255$, $n = 6$ ;
- passage 7 : $a$ passe de $255$ à $511$, $n = 7$ ;
- passage 8 : $a$ passe de $511$ à $1023$, $n = 8$.

2. Après le huitième passage, $a = 1023 \ge 1000$ : la condition [[a < 1000]] est fausse et la boucle s'arrête. La boucle s'exécute donc $8$ fois et $a = 1023$ à la sortie. (Remarque : $n$ compte le nombre de passages : $n = 8$.)

3. Vérifions par récurrence que $a_k = 2^{k+2} - 1$ après $k$ passages. Pour $k = 0$, $a_0 = 3 = 2^2 - 1$. Si $a_k = 2^{k+2} - 1$, alors $a_{k+1} = 2a_k + 1 = 2(2^{k+2} - 1) + 1 = 2^{k+3} - 1$. La formule est donc vraie pour tout $k$. Pour $k = 8$, $a_8 = 2^{10} - 1 = 1024 - 1 = 1023$.

4. Le programme affiche $a = 1023$ et $n = 8$, donc la somme $a + n$ vaut $1023 + 8 = 1031$.`,
      difficulty: 4,
      points: 5,
      skills: ["Python", "Boucle while", "Suite récurrente", "Récurrence"],
      source: SOURCE,
    },
  ],
};
