import type { ExerciseInput } from "./types";

const r = String.raw;

/** Seconde — exercices supplémentaires, chapitres 7 à 12 (fonctions, variations, statistiques, probabilités, Python). */
export const secondeExtrasB: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "2nde-fonctions": [
    {
      title: "Image par une fonction",
      prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = (x - 3)^2 + 2$. Que vaut $f(5)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 6, tolerance: 0 },
      hint: "Remplace x par 5 dans l'expression de f.",
      solution: r`$f(5) = (5 - 3)^2 + 2 = 2^2 + 2 = 4 + 2 = 6$.`,
      difficulty: 1,
      skills: ["Image", "Calcul de valeurs"],
    },
    {
      title: "Antécédent d'une valeur",
      prompt: r`Soit $g(x) = x^2 - 4x$. Quel est le plus grand antécédent de $-3$ par $g$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Résous g(x) = −3, c'est-à-dire x² − 4x + 3 = 0. Remarque que 1 est une solution évidente.",
      solution: r`$g(x) = -3$ équivaut à $x^2 - 4x + 3 = 0$. Or $x^2 - 4x + 3 = (x-1)(x-3)$, donc les antécédents de $-3$ sont $1$ et $3$. Le plus grand est $3$.`,
      difficulty: 2,
      skills: ["Antécédent", "Équation du second degré"],
    },
    {
      title: "Ensemble de définition d'une fonction rationnelle",
      prompt: r`Quel est l'ensemble de définition de la fonction $f(x) = \frac{2x+1}{x^2-9}$ ?`,
      type: "qcm",
      options: [
        r`$\mathbb{R}$`,
        r`$\mathbb{R} \setminus \{-3\,;\,3\}$`,
        r`$\mathbb{R} \setminus \{9\}$`,
        r`$[-3\,;\,3]$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Le quotient existe si et seulement si son dénominateur est non nul. Résous x² − 9 = 0.",
      solution: r`$f(x)$ est défini lorsque $x^2 - 9 \ne 0$, c'est-à-dire $x \ne -3$ et $x \ne 3$. L'ensemble de définition est donc $\mathbb{R} \setminus \{-3\,;\,3\}$.`,
      difficulty: 2,
      skills: ["Ensemble de définition", "Valeurs interdites"],
    },
    {
      title: "Équation f(x) = x",
      prompt: r`Soit $f(x) = \frac{x+1}{x-1}$, définie sur $\mathbb{R} \setminus \{1\}$. Combien l'équation $f(x) = x$ possède-t-elle de solutions ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "Écris (x + 1)/(x − 1) = x, multiplie par x − 1 en vérifiant que x ≠ 1, puis résous l'équation du second degré obtenue.",
      solution: r`Pour $x \ne 1$ : $\frac{x+1}{x-1} = x$ équivaut à $x + 1 = x(x-1)$, soit $x^2 - 2x - 1 = 0$. Le discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times (-1) = 8 > 0$ : il y a deux solutions réelles, $x = 1 + \sqrt2$ et $x = 1 - \sqrt2$. Aucune n'est égale à $1$, donc l'équation admet bien $2$ solutions.`,
      difficulty: 3,
      skills: ["Équation", "Second degré", "Valeur interdite"],
    },
    {
      title: "Minimum d'un trinôme",
      prompt: r`Quelle est la valeur minimale sur $\mathbb{R}$ de $f(x) = 2x^2 - 8x + 3$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -5, tolerance: 0 },
      hint: "Mets f sous forme canonique : commence par factoriser par 2 les deux premiers termes.",
      solution: r`$f(x) = 2(x^2 - 4x) + 3 = 2\big((x-2)^2 - 4\big) + 3 = 2(x-2)^2 - 8 + 3 = 2(x-2)^2 - 5$. Comme $2(x-2)^2 \ge 0$, on a $f(x) \ge -5$ pour tout réel $x$, avec égalité pour $x = 2$. Le minimum vaut donc $-5$.`,
      difficulty: 3,
      skills: ["Forme canonique", "Minimum", "Variations"],
    },
    {
      title: "Système somme-produit",
      prompt: r`Combien de couples $(x\,;\,y)$ de réels vérifient à la fois $x + y = 5$ et $xy = 6$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "x et y sont les deux racines du trinôme t² − 5t + 6. Attention : l'ordre compte dans un couple.",
      solution: r`Si $x + y = 5$ et $xy = 6$, alors $x$ et $y$ sont les racines de $t^2 - 5t + 6 = 0$, c'est-à-dire $t = 2$ ou $t = 3$. Les couples solutions sont donc $(2\,;\,3)$ et $(3\,;\,2)$ : il y en a $2$.`,
      difficulty: 3,
      skills: ["Système", "Second degré", "Dénombrement"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-variations": [
    {
      title: "Maximum d'une fonction du second degré",
      prompt: r`Quel est le maximum sur $\mathbb{R}$ de la fonction $f(x) = -x^2 + 4x$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: "Écris f(x) = 4 − (x − 2)².",
      solution: r`$f(x) = -(x^2 - 4x) = -\big((x-2)^2 - 4\big) = 4 - (x-2)^2$. Comme $(x-2)^2 \ge 0$, on a $f(x) \le 4$ pour tout réel $x$, avec égalité lorsque $x = 2$. Le maximum est donc $4$.`,
      difficulty: 1,
      skills: ["Maximum", "Forme canonique"],
    },
    {
      title: "Comparer des inverses",
      prompt: r`Soient deux réels $a$ et $b$ tels que $0 < a < b < 1$. Quelle inégalité est vraie ?`,
      type: "qcm",
      options: [
        r`$\frac{1}{a} < \frac{1}{b}$`,
        r`$a^2 > b^2$`,
        r`$\frac{1}{a} > \frac{1}{b}$`,
        r`$a + \frac{1}{a} < b + \frac{1}{b}$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: "La fonction inverse est strictement décroissante sur ]0 ; +∞[. La fonction carré est croissante sur [0 ; +∞[.",
      solution: r`$a$ et $b$ sont strictement positifs et $a < b$. La fonction inverse étant strictement décroissante sur $]0\,;\,+\infty[$, on a $\frac1a > \frac1b$. La fonction carré est croissante sur $[0\,;\,+\infty[$, donc $a^2 < b^2$. Enfin, pour $0 < a < b < 1$, on a $\frac1a - \frac1b = \frac{b-a}{ab} > 0$ et $b - a > 0$, donc $a + \frac1a > b + \frac1b$ : la quatrième inégalité est fausse. Seule la troisième proposition est vraie.`,
      difficulty: 2,
      skills: ["Fonction inverse", "Fonction carré", "Comparaison"],
    },
    {
      title: "Entiers sous la parabole",
      prompt: r`Combien d'entiers naturels $n$ vérifient $n^2 \le 50$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "7² = 49 et 8² = 64. N'oublie pas 0, qui est un entier naturel.",
      solution: r`Les carrés des entiers naturels sont $0, 1, 4, 9, 16, 25, 36, 49$ pour $n$ allant de $0$ à $7$, et $8^2 = 64 > 50$. Les entiers solutions sont donc $0, 1, \dots, 7$, soit $8$ entiers.`,
      difficulty: 2,
      skills: ["Fonction carré", "Inéquation", "Entiers naturels"],
    },
    {
      title: "Minimum de x + 1/x",
      prompt: r`Pour $x > 0$, quelle est la valeur minimale de $f(x) = x + \frac{1}{x}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "Remarque que f(x) − 2 = ((x − 1)²)/x, puis détermine le signe de cette expression.",
      solution: r`$f(x) - 2 = x + \frac1x - 2 = \frac{x^2 - 2x + 1}{x} = \frac{(x-1)^2}{x}$. Pour $x > 0$, cette quantité est positive ou nulle, avec égalité pour $x = 1$. Donc $f(x) \ge 2$ pour tout $x > 0$, et le minimum vaut $2$, atteint en $x = 1$.`,
      difficulty: 3,
      skills: ["Variations", "Inégalité", "Optimisation"],
    },
    {
      title: "Minimum sur un intervalle fermé",
      prompt: r`Quelle est la valeur minimale de $f(x) = x^3 - 3x$ sur l'intervalle $[-2\,;\,2]$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -2, tolerance: 0 },
      hint: "Vérifie que f(x) + 2 = (x − 1)²(x + 2), puis étudie le signe de chaque facteur sur [−2 ; 2].",
      solution: r`On vérifie que $f(x) + 2 = x^3 - 3x + 2 = (x-1)^2(x+2)$. Sur $[-2\,;\,2]$, on a $x + 2 \ge 0$ et $(x-1)^2 \ge 0$, donc $f(x) + 2 \ge 0$, c'est-à-dire $f(x) \ge -2$. L'égalité est atteinte pour $x = 1$ (et aussi pour $x = -2$). Le minimum vaut donc $-2$.`,
      difficulty: 3,
      skills: ["Factorisation", "Minimum", "Signe d'une expression"],
    },
    {
      title: "Maximum d'une fonction rationnelle",
      prompt: r`Quelle est la valeur maximale sur $\mathbb{R}$ de $f(x) = \frac{x^2+3}{x^2+1}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Écris f(x) = 1 + 2/(x² + 1), puis majore 2/(x² + 1).",
      solution: r`$f(x) = \frac{x^2+1+2}{x^2+1} = 1 + \frac{2}{x^2+1}$. Or $x^2 + 1 \ge 1$, donc $0 < \frac{2}{x^2+1} \le 2$, avec égalité lorsque $x = 0$. Ainsi $f(x) \le 1 + 2 = 3$ pour tout réel $x$, et le maximum vaut $3$, atteint en $x = 0$.`,
      difficulty: 3,
      skills: ["Maximum", "Majoration", "Fonction rationnelle"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-statistiques": [
    {
      title: "Appliquer une hausse",
      prompt: r`Un article coûte $250$ €. Après une hausse de $20\,\%$, quel est son nouveau prix en euros ?`,
      type: "numeric",
      answer: { type: "numeric", value: 300, tolerance: 0 },
      hint: "Augmenter de 20 % revient à multiplier par 1,20.",
      solution: r`$250 \times \left(1 + \frac{20}{100}\right) = 250 \times 1{,}20 = 300$. Le nouveau prix est de $300$ €.`,
      difficulty: 1,
      skills: ["Pourcentage", "Coefficient multiplicateur"],
    },
    {
      title: "Hausse et baisse successives",
      prompt: r`Un prix augmente de $10\,\%$ puis diminue de $10\,\%$. Quel est le taux d'évolution global, en pourcentage ? (Avec le signe : par exemple $-2$ pour une baisse de $2\,\%$.)`,
      type: "numeric",
      answer: { type: "numeric", value: -1, tolerance: 0.01 },
      hint: "Multiplie les coefficients multiplicateurs 1,10 et 0,90.",
      solution: r`Le coefficient multiplicateur global est $1{,}10 \times 0{,}90 = 0{,}99 = 1 - 0{,}01$. Le prix a donc globalement diminué de $1\,\%$ : le taux d'évolution global est $-1\,\%$.`,
      difficulty: 2,
      skills: ["Évolutions successives", "Coefficient multiplicateur"],
    },
    {
      title: "Médiane d'une série de taille paire",
      prompt: r`Quelle est la médiane de la série statistique $4\,;\,7\,;\,7\,;\,9\,;\,12\,;\,15$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "La série a 6 valeurs : la médiane est la moyenne des 3e et 4e valeurs.",
      solution: r`La série est déjà rangée par ordre croissant et comporte $6$ valeurs, un nombre pair. La médiane est la moyenne des valeurs de rang $3$ et $4$ : $\frac{7 + 9}{2} = 8$.`,
      difficulty: 2,
      skills: ["Médiane", "Statistiques"],
    },
    {
      title: "Retrouver une valeur inconnue",
      prompt: r`On ajoute une valeur $m$ à la série $4\,;\,6\,;\,8\,;\,10\,;\,12$. La moyenne de la nouvelle série est alors égale à $9$. Que vaut $m$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 14, tolerance: 0 },
      hint: "La somme des cinq valeurs initiales vaut 40. Exprime la somme des six valeurs de deux façons.",
      solution: r`La somme des cinq valeurs initiales est $4+6+8+10+12 = 40$. La nouvelle série comporte $6$ valeurs et a pour moyenne $9$, donc pour somme $6 \times 9 = 54$. Ainsi $40 + m = 54$, d'où $m = 14$.`,
      difficulty: 3,
      skills: ["Moyenne", "Mise en équation"],
    },
    {
      title: "Variance d'une série",
      prompt: r`Quelle est la variance de la série $2\,;\,4\,;\,6\,;\,8\,;\,10$ (moyenne des carrés des écarts à la moyenne) ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "Calcule d'abord la moyenne, puis les écarts à la moyenne, leurs carrés, et enfin leur moyenne.",
      solution: r`La moyenne vaut $\frac{2+4+6+8+10}{5} = 6$. Les écarts à la moyenne sont $-4, -2, 0, 2, 4$, leurs carrés $16, 4, 0, 4, 16$. La variance vaut donc $\frac{16+4+0+4+16}{5} = \frac{40}{5} = 8$ (l'écart type est $\sqrt8 = 2\sqrt2$).`,
      difficulty: 3,
      skills: ["Moyenne", "Variance", "Écart type"],
    },
    {
      title: "Effet d'un changement d'unité sur l'écart type",
      prompt: r`On transforme toutes les valeurs d'une série statistique en les multipliant par $3$, puis en ajoutant $2$. Que devient l'écart type de la série ?`,
      type: "qcm",
      options: [
        r`Il est multiplié par $3$.`,
        r`Il est multiplié par $5$.`,
        r`Il augmente de $2$.`,
        r`Il est inchangé.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Ajouter une constante décale toutes les valeurs sans changer leurs écarts. Multiplier par 3 multiplie les écarts par 3.",
      solution: r`Ajouter $2$ à toutes les valeurs ne modifie pas les écarts à la moyenne, donc ne change pas l'écart type. En revanche, multiplier toutes les valeurs par $3$ multiplie les écarts par $3$, donc la variance par $9$ et l'écart type par $3$. L'écart type est donc multiplié par $3$.`,
      difficulty: 3,
      skills: ["Écart type", "Changement d'unité", "Propriétés"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-probabilites": [
    {
      title: "Première probabilité",
      prompt: r`On lance un dé équilibré à six faces numérotées de $1$ à $6$. Quelle est la probabilité d'obtenir un nombre pair ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0.001 },
      hint: "Les issues favorables sont 2, 4 et 6.",
      solution: r`Il y a $6$ issues équiprobables et $3$ issues favorables ($2, 4, 6$). La probabilité vaut donc $\frac{3}{6} = \frac12 = 0{,}5$.`,
      difficulty: 1,
      skills: ["Équiprobabilité", "Probabilité"],
    },
    {
      title: "Tirage dans une urne",
      prompt: r`Une urne contient $3$ boules rouges et $5$ boules noires, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité d'obtenir une boule rouge ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.375, tolerance: 0.001 },
      hint: "Il y a 8 boules en tout, dont 3 rouges.",
      solution: r`L'urne contient $3 + 5 = 8$ boules, et le tirage est équiprobable. La probabilité d'obtenir une boule rouge est donc $\frac38 = 0{,}375$.`,
      difficulty: 2,
      skills: ["Équiprobabilité", "Probabilité"],
    },
    {
      title: "Formule de la réunion",
      prompt: r`Deux événements $A$ et $B$ vérifient $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}15$. Que vaut $P(A \cup B)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.75, tolerance: 0.001 },
      hint: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      solution: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0{,}5 + 0{,}4 - 0{,}15 = 0{,}75$.`,
      difficulty: 2,
      skills: ["Réunion", "Intersection", "Formule"],
    },
    {
      title: "Probabilité conditionnelle dans l'autre sens",
      prompt: r`Dans un lycée, $60\,\%$ des élèves sont des filles. Parmi les filles, $30\,\%$ étudient l'allemand ; parmi les garçons, $20\,\%$ étudient l'allemand. On choisit au hasard un élève qui étudie l'allemand. Quelle est la probabilité que ce soit une fille ? (Arrondir à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 0.692, tolerance: 0.002 },
      hint: "Calcule d'abord P(F ∩ A) = 0,6 × 0,3, puis P(A) avec la formule des probabilités totales.",
      solution: r`Notons $F$ l'événement « l'élève est une fille » et $A$ l'événement « l'élève étudie l'allemand ». On a $P(F \cap A) = 0{,}6 \times 0{,}3 = 0{,}18$ et $P(\overline{F} \cap A) = 0{,}4 \times 0{,}2 = 0{,}08$, donc $P(A) = 0{,}18 + 0{,}08 = 0{,}26$. La probabilité cherchée est $P_A(F) = \frac{P(F \cap A)}{P(A)} = \frac{0{,}18}{0{,}26} = \frac{9}{13} \approx 0{,}692$.`,
      difficulty: 3,
      skills: ["Probabilités totales", "Probabilité conditionnelle", "Arbre pondéré"],
    },
    {
      title: "Somme de deux dés conditionnée",
      prompt: r`On lance deux dés équilibrés à six faces et on note la somme obtenue. On sait que cette somme est strictement supérieure à $8$. Quelle est la probabilité qu'elle soit égale à $10$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.3, tolerance: 0.001 },
      hint: "Liste les couples de résultats dont la somme vaut 9, 10, 11 ou 12 : il y en a 10 en tout. Combien donnent 10 ?",
      solution: r`Les couples dont la somme est strictement supérieure à $8$ sont au nombre de $4 + 3 + 2 + 1 = 10$ (sommes $9, 10, 11, 12$). Parmi eux, ceux de somme $10$ sont $(4\,;\,6)$, $(5\,;\,5)$ et $(6\,;\,4)$, soit $3$ couples. La probabilité conditionnelle cherchée est donc $\frac{3}{10} = 0{,}3$.`,
      difficulty: 3,
      skills: ["Probabilité conditionnelle", "Dénombrement", "Deux dés"],
    },
    {
      title: "Le piège des deux enfants",
      prompt: r`Une famille a deux enfants. On suppose les quatre répartitions $(F;F)$, $(F;G)$, $(G;F)$, $(G;G)$ équiprobables. On sait que la famille a au moins une fille. Quelle est la probabilité que les deux enfants soient des filles ?`,
      type: "qcm",
      options: [
        r`$\frac12$`,
        r`$\frac13$`,
        r`$\frac14$`,
        r`$\frac23$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "L'information « au moins une fille » élimine une seule des quatre répartitions. Combien en reste-t-il, et combien sont favorables ?",
      solution: r`L'événement « au moins une fille » est réalisé par $(F;F)$, $(F;G)$ et $(G;F)$ : trois répartitions équiprobables. Une seule, $(F;F)$, correspond à deux filles. La probabilité conditionnelle vaut donc $\frac13$.`,
      difficulty: 3,
      skills: ["Probabilité conditionnelle", "Équiprobabilité", "Piège classique"],
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-python": [
    {
      title: "Division entière",
      prompt: r`Que vaut l'expression Python [[17 // 5]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "// est la division euclidienne : elle renvoie le quotient entier.",
      solution: r`$17 = 5 \times 3 + 2$, donc [[17 // 5]] vaut $3$.`,
      difficulty: 1,
      skills: ["Opérateurs", "Division euclidienne"],
    },
    {
      title: "Puissance enchaînée",
      prompt: r`Que vaut l'expression Python [[2 ** 3 ** 2]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 512, tolerance: 0 },
      hint: "L'opérateur ** est associatif à droite : calcule d'abord 3 ** 2.",
      solution: r`En Python, [[2 ** 3 ** 2]] s'évalue comme [[2 ** (3 ** 2)]]. Or $3^2 = 9$, donc le résultat est $2^9 = 512$.`,
      difficulty: 2,
      skills: ["Opérateurs", "Priorités"],
    },
    {
      title: "Compter les tours d'une boucle for",
      prompt: r`Combien de fois le corps de la boucle [[for i in range(3, 12, 2):]] s'exécute-t-il ?`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "La boucle parcourt les entiers à partir de 3, de 2 en 2, jusqu'à 12 exclu.",
      solution: r`Les valeurs prises par [[i]] sont $3, 5, 7, 9, 11$. La valeur $12$ est exclue car [[range]] s'arrête avant la borne. Le corps de la boucle s'exécute donc $5$ fois.`,
      difficulty: 2,
      skills: ["Boucle for", "range"],
    },
    {
      title: "Somme des carrés",
      prompt: r`On définit la fonction suivante :
[code]
def f(n):
    s = 0
    for i in range(1, n + 1):
        s += i * i
    return s
[/code]
Que renvoie [[f(4)]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 30, tolerance: 0 },
      hint: "La boucle parcourt i = 1, 2, 3, 4 et ajoute chaque carré à s.",
      solution: r`Pour $n = 4$, la boucle ajoute successivement $1^2 = 1$, $2^2 = 4$, $3^2 = 9$ et $4^2 = 16$. La fonction renvoie donc $1 + 4 + 9 + 16 = 30$.`,
      difficulty: 3,
      skills: ["Boucle for", "Fonction", "Accumulateur"],
    },
    {
      title: "Divisions successives",
      prompt: r`On définit la fonction suivante :
[code]
def g(n):
    c = 0
    while n > 1:
        n = n // 2
        c += 1
    return c
[/code]
Que renvoie [[g(100)]] ?`,
      type: "numeric",
      answer: { type: "numeric", value: 6, tolerance: 0 },
      hint: "Suis les valeurs successives de n : 100, 50, 25, 12, …",
      solution: r`Les valeurs successives de $n$ sont $100 \to 50 \to 25 \to 12 \to 6 \to 3 \to 1$. La boucle s'arrête dès que $n = 1$, après $6$ divisions entières par $2$. La fonction renvoie donc $6$.`,
      difficulty: 3,
      skills: ["Boucle while", "Trace d'exécution"],
    },
    {
      title: "Restes modulo 3",
      prompt: r`On définit la fonction suivante :
[code]
def h(n):
    if n % 3 == 0:
        return 0
    elif n % 3 == 1:
        return 1
    else:
        return 2
[/code]
Que renvoie [[h(2026)]] ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`$2026$`],
      answer: { type: "qcm", correct: [1] },
      hint: "Calcule le reste de la division de 2026 par 3 : la somme des chiffres de 2026 vaut 10.",
      solution: r`$2026 = 3 \times 675 + 1$, car $2 + 0 + 2 + 6 = 10 = 3 \times 3 + 1$ : le reste de la division par $3$ est $1$. La condition [[n % 3 == 1]] est vérifiée, donc [[h(2026)]] renvoie $1$.`,
      difficulty: 3,
      skills: ["Conditions", "Modulo", "Lecture de code"],
    },
  ],
};
