import type { ExerciseInput } from "./types";

const r = String.raw;
const SOURCE = "Sujet inédit — style LLG / Henry-IV";

/**
 * Problèmes « type grands lycées » (LLG, Henry-IV…) pour la Seconde.
 * Première moitié : chapitres 1 à 6. Deux problèmes par chapitre, rédigés
 * comme des exercices de devoir surveillé parisien (plusieurs questions,
 * réponse finale unique à saisir, corrigé entièrement rédigé).
 */
export const grandsLyceesSecondeA: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "2nde-logique": [
    {
      title: "Problème type LLG — Ensembles et multiples",
      prompt: r`Soit $E = \{1\,;\,2\,;\,\dots\,;\,30\}$. On note $A$ l'ensemble des multiples de $3$ appartenant à $E$ et $B$ l'ensemble des multiples de $5$ appartenant à $E$.

1. Combien d'éléments comptent $A$ et $B$ ?
2. Déterminer $A \cap B$ et en déduire le cardinal de $A \cup B$.
3. Combien d'entiers de $E$ ne sont divisibles ni par $3$, ni par $5$ ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 16, tolerance: 0 },
      hint: "Utilise la formule du crible : Card(A ∪ B) = Card(A) + Card(B) − Card(A ∩ B).",
      solution: r`1. Les multiples de $3$ dans $E$ sont $3, 6, \dots, 30$ : il y en a $\frac{30}{3} = 10$, donc $\operatorname{Card}(A) = 10$. Les multiples de $5$ sont $5, 10, \dots, 30$ : $\operatorname{Card}(B) = 6$.

2. Les éléments de $A \cap B$ sont les multiples de $3$ et de $5$, c'est-à-dire les multiples de $15$ (car $3$ et $5$ sont premiers entre eux) : $A \cap B = \{15\,;\,30\}$, donc $\operatorname{Card}(A \cap B) = 2$. La formule du crible donne $\operatorname{Card}(A \cup B) = 10 + 6 - 2 = 14$.

3. Les entiers de $E$ divisibles ni par $3$ ni par $5$ sont ceux qui n'appartiennent pas à $A \cup B$. Il y en a donc $30 - 14 = 16$. On peut vérifier en les listant : $1, 2, 4, 7, 8, 11, 13, 14, 16, 17, 19, 22, 23, 26, 28, 29$. La réponse est $16$.`,
      difficulty: 4,
      points: 5,
      skills: ["Ensembles", "Cardinal", "Formule du crible", "Multiples"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Le trésor et les trois boîtes",
      prompt: r`Trois boîtes $A$, $B$ et $C$ sont posées sur une table. Une seule contient un trésor ; les deux autres sont vides. Chaque boîte porte une inscription :

- Boîte $A$ : « Le trésor n'est pas dans cette boîte. »
- Boîte $B$ : « Le trésor est dans la boîte $A$. »
- Boîte $C$ : « Le trésor n'est pas dans la boîte $B$. »

On sait qu'exactement une des trois inscriptions est vraie.

1. On suppose que le trésor est dans $A$. Déterminer la valeur de vérité de chaque inscription. Est-ce compatible avec l'énoncé ?
2. Faire de même en supposant que le trésor est dans $B$.
3. En déduire où se trouve le trésor, puis répondre par le choix correct.`,
      type: "qcm",
      options: [r`Le trésor est dans $A$.`, r`Le trésor est dans $B$.`, r`Le trésor est dans $C$.`, "On ne peut pas savoir."],
      answer: { type: "qcm", correct: [1] },
      hint: "Pour chaque emplacement possible, compte le nombre d'inscriptions vraies : l'énoncé impose qu'il y en ait exactement une.",
      solution: r`Raisonnons par disjonction de cas, puisqu'une seule boîte contient le trésor.

1. Si le trésor est dans $A$ : l'inscription de $A$ (« il n'est pas ici ») est fausse ; celle de $B$ (« il est dans $A$ ») est vraie ; celle de $C$ (« il n'est pas dans $B$ ») est vraie, puisque le trésor est dans $A$. Il y a donc $2$ inscriptions vraies, ce qui contredit l'énoncé.

2. Si le trésor est dans $B$ : l'inscription de $A$ est vraie (le trésor n'est pas dans $A$) ; celle de $B$ est fausse (le trésor n'est pas dans $A$) ; celle de $C$ est fausse (le trésor est dans $B$). Il y a exactement $1$ inscription vraie : cette configuration est compatible avec l'énoncé.

3. Si le trésor est dans $C$ : l'inscription de $A$ est vraie ; celle de $B$ est fausse ; celle de $C$ est vraie (le trésor n'est pas dans $B$). Il y a $2$ inscriptions vraies, ce qui est exclu.

Le seul cas possible est donc le cas 2 : le trésor est dans la boîte $B$.`,
      difficulty: 4,
      points: 5,
      skills: ["Raisonnement par disjonction de cas", "Valeur de vérité", "Logique"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-reels": [
    {
      title: "Problème type LLG — Deux valeurs absolues",
      prompt: r`On cherche à résoudre dans $\mathbb{R}$ l'équation
$$|x - 2| + |x + 3| = 9.$$

1. Rappeler la définition de $|x - 2|$ et celle de $|x + 3|$ selon la position de $x$ par rapport à $-3$ et à $2$.
2. Résoudre l'équation sur chacun des trois intervalles $]-\infty\,;\,-3]$, $[-3\,;\,2]$ et $[2\,;\,+\infty[$.
3. En déduire l'ensemble des solutions, puis calculer la somme des solutions. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: -1, tolerance: 0 },
      hint: "Sur [-3 ; 2], que vaut |x − 2| + |x + 3| ? Et attention au signe de −2x − 1 sur ]−∞ ; −3].",
      solution: r`1. On a $|x-2| = x-2$ si $x \ge 2$ et $|x-2| = 2-x$ si $x \le 2$. De même, $|x+3| = x+3$ si $x \ge -3$ et $|x+3| = -x-3$ si $x \le -3$. Les points de rupture sont donc $-3$ et $2$.

2. Trois cas.
- Sur $]-\infty\,;\,-3]$ : $|x-2| = 2-x$ et $|x+3| = -x-3$. L'équation devient $(2-x) + (-x-3) = 9$, soit $-2x - 1 = 9$, donc $-2x = 10$ et $x = -5$. Or $-5 \le -3$ : cette solution est bien dans l'intervalle.
- Sur $[-3\,;\,2]$ : $|x-2| = 2-x$ et $|x+3| = x+3$. La somme vaut $(2-x)+(x+3) = 5$, qui n'est jamais égal à $9$. Aucune solution sur cet intervalle.
- Sur $[2\,;\,+\infty[$ : $|x-2| = x-2$ et $|x+3| = x+3$. L'équation devient $2x + 1 = 9$, donc $x = 4$. Or $4 \ge 2$ : cette solution convient.

3. L'ensemble des solutions est $S = \{-5\,;\,4\}$. La somme des solutions vaut $-5 + 4 = -1$.`,
      difficulty: 4,
      points: 5,
      skills: ["Valeur absolue", "Équation", "Disjonction de cas"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Encadrement et fonction x + 1/x",
      prompt: r`Soit $x$ un réel tel que $|x - 2| \le \frac13$.

1. Montrer que $\frac53 \le x \le \frac73$.
2. Justifier que pour tout réel $u$ tel que $1 \le u < v$, on a $\frac1u > \frac1v$ (comparaison des inverses).
3. En déduire que la fonction $f(x) = x + \frac1x$ est croissante sur $[1\,;\,+\infty[$, puis qu'elle est croissante sur $[\frac53\,;\,\frac73]$.
4. Quelle est la plus grande valeur possible de $x + \frac1x$ lorsque $|x - 2| \le \frac13$ ? (Donner la valeur exacte, ou une valeur approchée à $10^{-3}$.)`,
      type: "numeric",
      answer: { type: "numeric", value: 2.762, tolerance: 0.002 },
      hint: "Pour la question 3, si 1 ≤ u < v alors 1/u > 1/v, donc u + 1/u < v + 1/v. La plus grande valeur est atteinte au plus grand x possible.",
      solution: r`1. L'inégalité $|x-2| \le \frac13$ signifie que la distance de $x$ à $2$ est au plus $\frac13$ : $-\frac13 \le x - 2 \le \frac13$. En ajoutant $2$ à chaque membre : $\frac53 \le x \le \frac73$.

2. Si $1 \le u < v$, alors $u > 0$ et $v > 0$. En divisant l'inégalité $u < v$ par le produit $uv > 0$, on obtient $\frac{u}{uv} < \frac{v}{uv}$, c'est-à-dire $\frac1v < \frac1u$.

3. Soient $1 \le u < v$. Alors $u < v$ et, d'après la question 2, $\frac1u > \frac1v$, donc $\frac1u > \frac1v$. En additionnant ces deux inégalités : $u + \frac1u < v + \frac1v$, c'est-à-dire $f(u) < f(v)$. La fonction $f$ est donc strictement croissante sur $[1\,;\,+\infty[$. Comme $[\frac53\,;\,\frac73] \subset [1\,;\,+\infty[$, elle y est aussi croissante.

4. Sur $[\frac53\,;\,\frac73]$, $f$ est croissante, donc la plus grande valeur possible est atteinte en $x = \frac73$ :
$$f\left(\frac73\right) = \frac73 + \frac37 = \frac{49}{21} + \frac{9}{21} = \frac{58}{21} \approx 2{,}762.$$
La plus grande valeur possible est $\frac{58}{21} \approx 2{,}762$.`,
      difficulty: 4,
      points: 5,
      skills: ["Valeur absolue", "Encadrement", "Sens de variation", "Fonction inverse"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-arithmetique": [
    {
      title: "Problème type LLG — Reste de 2^2026 par 7",
      prompt: r`On veut déterminer le reste de la division euclidienne de $2^{2026}$ par $7$.

1. Calculer le reste de $2^3$ dans la division euclidienne par $7$.
2. Montrer que pour tout entier naturel $k$, $2^{3k} \equiv 1 \pmod 7$.
3. Écrire $2026$ sous la forme $3q + r$ avec $0 \le r < 3$.
4. En déduire le reste de la division euclidienne de $2^{2026}$ par $7$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 2, tolerance: 0 },
      hint: "2³ = 8 = 7 + 1. Écris 2026 = 3 × 675 + 1 et utilise les congruences.",
      solution: r`1. $2^3 = 8 = 7 \times 1 + 1$, donc le reste de $2^3$ par $7$ est $1$, ce que l'on écrit $2^3 \equiv 1 \pmod 7$.

2. Pour tout entier naturel $k$, $2^{3k} = (2^3)^k \equiv 1^k = 1 \pmod 7$. (On peut aussi le démontrer par récurrence sur $k$.)

3. La division euclidienne de $2026$ par $3$ donne $2026 = 3 \times 675 + 1$ (car $3 \times 675 = 2025$).

4. Ainsi $2^{2026} = 2^{3 \times 675 + 1} = (2^3)^{675} \times 2 \equiv 1^{675} \times 2 = 2 \pmod 7$. Le reste de la division euclidienne de $2^{2026}$ par $7$ est donc $2$. (Il est bien compris entre $0$ et $6$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Congruences", "Division euclidienne", "Puissances"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Nombres à deux chiffres",
      prompt: r`On cherche tous les entiers naturels $N$ à deux chiffres tels que :

- le reste de la division euclidienne de $N$ par $7$ soit $3$ ;
- le reste de la division euclidienne de $N$ par $5$ soit $4$.

1. Lister les nombres à deux chiffres congrus à $3$ modulo $7$.
2. Parmi eux, quels sont ceux qui sont congrus à $4$ modulo $5$ ?
3. Combien y a-t-il de solutions ? Quelle est leur somme ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 177, tolerance: 0 },
      hint: "Les nombres à deux chiffres congrus à 3 modulo 7 s'écrivent 7k + 3 avec k = 1, 2, …, 13. Vérifie leur reste modulo 5.",
      solution: r`1. Les nombres à deux chiffres congrus à $3$ modulo $7$ s'écrivent $7k + 3$ avec $k$ entier. Pour $k = 1$, on obtient $10$ ; pour $k = 13$, on obtient $94$. La liste est donc :
$$10\,;\,17\,;\,24\,;\,31\,;\,38\,;\,45\,;\,52\,;\,59\,;\,66\,;\,73\,;\,80\,;\,87\,;\,94.$$

2. Calculons leur reste modulo $5$. On peut raisonner de $7$ en $7$ : modulo $5$, $7 \equiv 2$, donc les restes augmentent de $2$ à chaque étape. Les valeurs qui donnent $4$ modulo $5$ sont $24$ ($24 = 4 \times 5 + 4$), $59$ ($59 = 11 \times 5 + 4$), et $94$ ($94 = 18 \times 5 + 4$). En effet, $10 \equiv 0$, $17 \equiv 2$, $24 \equiv 4$, $31 \equiv 1$, $38 \equiv 3$, $45 \equiv 0$, etc. : la liste se répète tous les $5$ termes.

3. Les solutions sont donc $24$, $59$ et $94$ : il y a $3$ solutions. Leur somme vaut $24 + 59 + 94 = 177$.`,
      difficulty: 4,
      points: 5,
      skills: ["Congruences", "Division euclidienne", "Énumération raisonnée"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-calcul": [
    {
      title: "Problème type LLG — Développer, factoriser, résoudre",
      prompt: r`On pose $A(x) = (3x - 2)^2 - (x + 5)^2$.

1. Développer et réduire $A(x)$.
2. Factoriser $A(x)$ à l'aide de la différence de deux carrés.
3. Résoudre l'équation $A(x) = 0$.
4. Quelle est la somme des solutions de l'équation $A(x) = 0$ ? (Donner la valeur exacte ou le décimal.)`,
      type: "numeric",
      answer: { type: "numeric", value: 2.75, tolerance: 0 },
      hint: "A(x) = [(3x − 2) − (x + 5)][(3x − 2) + (x + 5)] ; réduis chaque facteur puis résous le produit nul.",
      solution: r`1. $(3x-2)^2 = 9x^2 - 12x + 4$ et $(x+5)^2 = x^2 + 10x + 25$. Donc
$$A(x) = 9x^2 - 12x + 4 - (x^2 + 10x + 25) = 8x^2 - 22x - 21.$$

2. On utilise $a^2 - b^2 = (a-b)(a+b)$ avec $a = 3x-2$ et $b = x+5$ :
$$A(x) = \big((3x-2)-(x+5)\big)\big((3x-2)+(x+5)\big) = (2x - 7)(4x + 3).$$
On vérifie : $(2x-7)(4x+3) = 8x^2 + 6x - 28x - 21 = 8x^2 - 22x - 21$.

3. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul : $2x - 7 = 0$ donne $x = \frac72$, et $4x + 3 = 0$ donne $x = -\frac34$. L'ensemble des solutions est $S = \left\{-\frac34\,;\,\frac72\right\}$.

4. La somme des solutions vaut $\frac72 - \frac34 = \frac{14}{4} - \frac{3}{4} = \frac{11}{4} = 2{,}75$.`,
      difficulty: 4,
      points: 5,
      skills: ["Identités remarquables", "Factorisation", "Équation produit"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Racines carrées et radicaux imbriqués",
      prompt: r`On pose $B = \sqrt{3 + 2\sqrt2} + \sqrt{3 - 2\sqrt2}$.

1. Calculer $(1 + \sqrt2)^2$ et $(1 - \sqrt2)^2$.
2. Justifier que $1 + \sqrt2 > 0$ et que $1 - \sqrt2 < 0$, puis en déduire que $\sqrt{3 + 2\sqrt2} = 1 + \sqrt2$ et que $\sqrt{3 - 2\sqrt2} = \sqrt2 - 1$.
3. En déduire la valeur exacte de $B$, puis calculer $B^2$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "Pour x < 0, √(x²) = |x| = −x. Alors B = (1 + √2) + (√2 − 1) = 2√2.",
      solution: r`1. $(1+\sqrt2)^2 = 1 + 2\sqrt2 + (\sqrt2)^2 = 1 + 2\sqrt2 + 2 = 3 + 2\sqrt2$. De même, $(1-\sqrt2)^2 = 1 - 2\sqrt2 + 2 = 3 - 2\sqrt2$.

2. On a $1 + \sqrt2 > 0$ (somme de deux nombres positifs). En revanche $\sqrt2 \approx 1{,}414 > 1$, donc $1 - \sqrt2 < 0$. Pour tout réel $x$, $\sqrt{x^2} = |x|$. Ainsi :
$$\sqrt{3 + 2\sqrt2} = \sqrt{(1+\sqrt2)^2} = |1 + \sqrt2| = 1 + \sqrt2,$$
$$\sqrt{3 - 2\sqrt2} = \sqrt{(1-\sqrt2)^2} = |1 - \sqrt2| = \sqrt2 - 1.$$

3. Donc $B = (1+\sqrt2) + (\sqrt2 - 1) = 2\sqrt2$, et $B^2 = (2\sqrt2)^2 = 4 \times 2 = 8$.`,
      difficulty: 4,
      points: 5,
      skills: ["Racines carrées", "Valeur absolue", "Identités remarquables", "Démonstration"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-equations": [
    {
      title: "Problème type LLG — Inéquation quotient",
      prompt: r`On veut résoudre dans $\mathbb{R}$ l'inéquation
$$\frac{2x - 3}{x + 1} \le 1.$$

1. Préciser la valeur interdite.
2. Montrer que l'inéquation équivaut à $\frac{x - 4}{x + 1} \le 0$.
3. Dresser le tableau de signes de $\frac{x - 4}{x + 1}$ et résoudre l'inéquation.
4. Combien y a-t-il d'entiers relatifs solutions de l'inéquation ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "Retranche 1 à chaque membre puis mets au même dénominateur : (2x − 3 − (x + 1))/(x + 1) ≤ 0. Attention à la valeur interdite −1.",
      solution: r`1. Le quotient n'est défini que si $x + 1 \ne 0$, c'est-à-dire $x \ne -1$.

2. Pour $x \ne -1$ :
$$\frac{2x-3}{x+1} - 1 \le 0 \iff \frac{2x-3-(x+1)}{x+1} \le 0 \iff \frac{x-4}{x+1} \le 0.$$

3. Le numérateur s'annule en $x = 4$ et le dénominateur en $x = -1$ (valeur interdite). Sur $]-\infty\,;\,-1[$, les deux facteurs sont négatifs, leur quotient est positif. Sur $]-1\,;\,4]$, $x - 4 \le 0$ et $x + 1 > 0$, le quotient est négatif ou nul. Sur $[4\,;\,+\infty[$, le quotient est positif ou nul. L'ensemble des solutions est donc
$$S = \left]-1\,;\,4\right].$$

4. Les entiers relatifs appartenant à $]-1\,;\,4]$ sont $0, 1, 2, 3, 4$ : il y en a $5$.`,
      difficulty: 4,
      points: 5,
      skills: ["Inéquation quotient", "Tableau de signes", "Valeur interdite"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Somme et carrés",
      prompt: r`Deux nombres réels $x$ et $y$ vérifient
$$x + y = 12 \quad \text{et} \quad x^2 + y^2 = 80.$$

1. Développer $(x + y)^2$ et en déduire la valeur du produit $xy$.
2. Montrer que $x$ et $y$ sont les deux solutions de l'équation $t^2 - 12t + 32 = 0$.
3. Résoudre cette équation et déterminer les deux nombres.
4. Quel est le plus grand des deux nombres ? (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "(x + y)² = x² + 2xy + y². Avec x + y = 12 et x² + y² = 80, tu peux isoler xy ; puis utilise la somme et le produit comme coefficients d'un trinôme.",
      solution: r`1. $(x+y)^2 = x^2 + 2xy + y^2 = (x^2 + y^2) + 2xy$, donc $12^2 = 80 + 2xy$. Ainsi $144 = 80 + 2xy$, d'où $2xy = 64$ et $xy = 32$.

2. Tout nombre $t$ égal à $x$ ou à $y$ vérifie $t^2 - (x+y)t + xy = 0$, c'est-à-dire $t^2 - 12t + 32 = 0$, puisque $x + y = 12$ et $xy = 32$. (Réciproquement, si $t$ est solution, $t^2 = 12t - 32$.)

3. Le discriminant de $t^2 - 12t + 32$ vaut $\Delta = (-12)^2 - 4 \times 1 \times 32 = 144 - 128 = 16$. Les solutions sont $t = \frac{12 - 4}{2} = 4$ et $t = \frac{12 + 4}{2} = 8$. On vérifie : $4 + 8 = 12$ et $4^2 + 8^2 = 16 + 64 = 80$.

4. Les deux nombres sont donc $4$ et $8$ ; le plus grand est $8$.`,
      difficulty: 4,
      points: 5,
      skills: ["Second degré", "Somme et produit", "Système non linéaire"],
      source: SOURCE,
    },
  ],

  // -------------------------------------------------------------------------
  "2nde-vecteurs": [
    {
      title: "Problème type LLG — Parallélogramme et longueurs",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,2)$, $B(4\,;\,0)$ et $C(2\,;\,5)$. Soit $D$ le point tel que $ABCD$ soit un parallélogramme (les sommets étant donnés dans cet ordre).

1. Traduire la condition « $ABCD$ est un parallélogramme » par une égalité vectorielle, puis déterminer les coordonnées de $D$.
2. Calculer les coordonnées du vecteur $\overrightarrow{BD}$, puis la longueur $BD$.
3. Calculer les longueurs $AB$ et $AD$. Le parallélogramme est-il un rectangle ? un losange ? Justifier.
4. Donner une valeur approchée à $10^{-3}$ de la longueur $BD$. (C'est la réponse finale à saisir.)`,
      type: "numeric",
      answer: { type: "numeric", value: 8.602, tolerance: 0.002 },
      hint: "ABCD parallélogramme équivaut à AB = DC, soit D = A + C − B. Ensuite BD = (x_D − x_B ; y_D − y_B).",
      solution: r`1. $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$. Or $\overrightarrow{AB} = (4-1\,;\,0-2) = (3\,;\,-2)$ et, si $D = (x_D\,;\,y_D)$, $\overrightarrow{DC} = (2 - x_D\,;\,5 - y_D)$. Ainsi $2 - x_D = 3$ et $5 - y_D = -2$, d'où $x_D = -1$ et $y_D = 7$. Donc $D(-1\,;\,7)$. On vérifie : $\overrightarrow{AB} = (3\,;\,-2)$ et $\overrightarrow{DC} = (2 - (-1)\,;\,5 - 7) = (3\,;\,-2)$. On peut aussi retenir la formule $D = A + C - B = (1 + 2 - 4\,;\,2 + 5 - 0) = (-1\,;\,7)$.

2. $\overrightarrow{BD} = (x_D - x_B\,;\,y_D - y_B) = (-1 - 4\,;\,7 - 0) = (-5\,;\,7)$, donc $BD = \sqrt{(-5)^2 + 7^2} = \sqrt{25 + 49} = \sqrt{74} \approx 8{,}602$.

3. $AB = \sqrt{3^2 + (-2)^2} = \sqrt{13}$ et, avec $\overrightarrow{AD} = (-1-1\,;\,7-2) = (-2\,;\,5)$, $AD = \sqrt{(-2)^2 + 5^2} = \sqrt{29}$. Le produit scalaire $\overrightarrow{AB} \cdot \overrightarrow{AD} = 3 \times (-2) + (-2) \times 5 = -6 - 10 = -16 \ne 0$, donc l'angle en $A$ n'est pas droit : ce n'est pas un rectangle. De plus $AB \ne AD$ ($\sqrt{13} \ne \sqrt{29}$), donc ce n'est pas un losange.

4. La longueur $BD$ vaut $\sqrt{74} \approx 8{,}602$.`,
      difficulty: 4,
      points: 5,
      skills: ["Vecteurs", "Parallélogramme", "Longueur", "Produit scalaire"],
      source: SOURCE,
    },
    {
      title: "Problème type Henry-IV — Alignement et paramètre",
      prompt: r`Dans un repère orthonormé, on donne $A(-2\,;\,1)$, $B(1\,;\,3)$ et $C(4\,;\,k)$, où $k$ est un réel.

1. Calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ en fonction de $k$.
2. Montrer que $A$, $B$ et $C$ sont alignés si et seulement si $3k - 15 = 0$.
3. En déduire la valeur de $k$ pour laquelle les trois points sont alignés. (C'est la réponse finale à saisir.)
4. Pour cette valeur de $k$, calculer le rapport $\frac{AB}{AC}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 5, tolerance: 0 },
      hint: "Deux vecteurs (x ; y) et (x′ ; y′) sont colinéaires si et seulement si xy′ − yx′ = 0.",
      solution: r`1. $\overrightarrow{AB} = (1 - (-2)\,;\,3 - 1) = (3\,;\,2)$ et $\overrightarrow{AC} = (4 - (-2)\,;\,k - 1) = (6\,;\,k - 1)$.

2. Les points $A$, $B$ et $C$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c'est-à-dire si leur déterminant est nul :
$$3(k - 1) - 2 \times 6 = 0 \iff 3k - 3 - 12 = 0 \iff 3k - 15 = 0.$$

3. $3k - 15 = 0$ donne $k = 5$. Pour $k = 5$, $C(4\,;\,5)$ et les trois points sont alignés.

4. Alors $\overrightarrow{AC} = (6\,;\,4) = 2 \times (3\,;\,2) = 2\,\overrightarrow{AB}$. Donc $AC = 2\,AB$ et $\frac{AB}{AC} = \frac12$. (Le point $B$ est le milieu de $[AC]$.)`,
      difficulty: 4,
      points: 5,
      skills: ["Vecteurs", "Colinéarité", "Déterminant", "Alignement"],
      source: SOURCE,
    },
  ],
};
