const r = String.raw;

/**
 * Corrigés détaillés — chapitre `2nde-variations` (Variations, extremums et signe).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "2nde-variations-ex1": r`
**Étape 1 — Rappeler le sens de variation de la fonction carré.**
La fonction $f(x) = x^2$ est définie sur $\mathbb{R}$. Si $a < b \le 0$, alors $0 \le -b < -a$ et, en élevant au carré des nombres positifs, $b^2 < a^2$, soit $f(a) > f(b)$ : $f$ est décroissante sur $]-\infty\,;\,0]$. Si $0 \le a < b$, alors
$$b^2 - a^2 = (b-a)(b+a) > 0,$$
car $b-a>0$ et $b+a>0$ : ainsi $f(a) < f(b)$ et $f$ est croissante sur $[0\,;\,+\infty[$.

**Étape 2 — Contrôler sur la parabole et éliminer les distracteurs.**
La courbe d'équation $y = x^2$ est une parabole de sommet l'origine : elle descend sur $]-\infty\,;\,0]$ puis monte sur $[0\,;\,+\infty[$. La proposition A est fausse : $-1 < 0$ mais $f(-1) = 1 > 0 = f(0)$. La proposition B est fausse : $0 < 1$ mais $f(0) = 0 < 1 = f(1)$. La proposition D inverse les deux sens de variation.

**Étape 3 — Vérification.**
On a $f(-2) = 4 > 1 = f(-1)$ (décroissance sur les négatifs) et $f(1) = 1 < 4 = f(2)$ (croissance sur les positifs).

> **Conclusion.** La bonne réponse est la proposition C : « Décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$ ».
`,
  "2nde-variations-ex2": r`
**Étape 1 — Utiliser le signe d'un carré.**
Pour tout réel $x$, $(x-1)^2 \ge 0$, car un carré est toujours positif ou nul. Cette inégalité est une égalité si et seulement si $x-1 = 0$, c'est-à-dire $x = 1$.

**Étape 2 — En déduire un minorant de $f(x)$.**
En multipliant par $2 > 0$ : $2(x-1)^2 \ge 0$. En ajoutant $3$ : $f(x) = 2(x-1)^2 + 3 \ge 3$ pour tout réel $x$. La valeur $3$ est donc un minorant de $f$ sur $\mathbb{R}$.

**Étape 3 — Vérifier que ce minorant est atteint.**
Pour $x = 1$ : $f(1) = 2(1-1)^2 + 3 = 3$. La valeur $3$ est donc atteinte, et pour tout $x \neq 1$, $f(x) > 3$. Le minimum de $f$ sur $\mathbb{R}$ vaut $3$, atteint en $x = 1$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{3}$, atteint pour $x = 1$.
`,
  "2nde-variations-ex3": r`
**Étape 1 — Rappeler le domaine et les variations de l'inverse.**
La fonction $f(x) = \frac1x$ est définie sur $\mathbb{R}^* = ]-\infty\,;\,0[ \cup ]0\,;\,+\infty[$. Sur chacun de ces deux intervalles, elle est strictement décroissante : si $0 < a < b$, alors
$$\frac1a - \frac1b = \frac{b-a}{ab} > 0,$$
donc $\frac1a > \frac1b$ ; le même calcul vaut pour deux réels négatifs.

**Étape 2 — Montrer que la décroissance n'a pas lieu sur $\mathbb{R}^*$ entier.**
Prenons $-1 < 1$. On a $f(-1) = -1$ et $f(1) = 1$, donc $f(-1) < f(1)$ : l'ordre n'est pas renversé entre deux réels de part et d'autre de $0$. La fonction n'est donc pas décroissante sur $\mathbb{R}^*$ : la proposition A est fausse. La proposition C est fausse aussi, car la fonction n'est pas définie en $0$ (elle n'est pas définie sur $\mathbb{R}$).

**Étape 3 — Examiner les autres propositions.**
Sur $]0\,;\,+\infty[$, la fonction est strictement décroissante : la proposition B est vraie. La proposition D est fausse car l'intervalle $]-\infty\,;\,0]$ contient $0$, valeur interdite où la fonction n'est pas définie. (L'inverse est aussi décroissante sur $]-\infty\,;\,0[$, mais aucune proposition ne le dit correctement.)

> **Conclusion.** La bonne réponse est la proposition B : « Sur $]0\,;\,+\infty[$ seulement ».
`,
  "2nde-variations-ex4": r`
**Étape 1 — Tout ramener dans le membre de gauche.**
$$x^2 \le 9 \iff x^2 - 9 \le 0.$$

**Étape 2 — Factoriser et étudier le signe.**
On reconnaît une différence de carrés : $x^2 - 9 = (x-3)(x+3)$. Le produit s'annule en $x = 3$ et $x = -3$. Comme le coefficient de $x^2$ vaut $1 > 0$, le produit est positif à l'extérieur des racines et négatif entre elles. On a donc
$$(x-3)(x+3) \le 0 \iff -3 \le x \le 3.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $x = 0$ : $0^2 = 0 \le 9$, vrai. Pour $x = 4$ : $16 \le 9$, faux ; pour $x = -4$ : $16 \le 9$, faux. La proposition B ($]-\infty\,;\,3]$) accepte $-4$, la proposition C ($[0\,;\,3]$) oublie les solutions négatives comme $-1$, et la proposition D ($[3\,;\,+\infty[$) accepte $4$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-3\,;\,3]$ ».
`,
  "2nde-variations-ex5": r`
**Étape 1 — Dresser le tableau de signes du produit.**
Le produit $(x-1)(x+3)$ s'annule en $1$ et en $-3$. Le coefficient de $x^2$ est $1 > 0$ : le produit est positif à l'extérieur des racines et négatif strictement entre les racines. Ainsi
$$(x-1)(x+3) < 0 \iff -3 < x < 1.$$
(On peut vérifier les signes : pour $x < -3$, les deux facteurs sont négatifs, le produit est positif ; pour $-3 < x < 1$, ils sont de signes contraires, le produit est négatif ; pour $x > 1$, il est positif.)

**Étape 2 — Lister les entiers relatifs solutions.**
Les entiers relatifs compris strictement entre $-3$ et $1$ sont $-2$, $-1$ et $0$. Les bornes $-3$ et $1$ sont exclues, car le produit y vaut $0$, pas strictement moins que $0$.

**Étape 3 — Vérifier et compter.**
Pour $x = -2$ : $(-3)(1) = -3 < 0$. Pour $x = -1$ : $(-2)(2) = -4 < 0$. Pour $x = 0$ : $(-1)(3) = -3 < 0$. Il y a donc exactement $3$ entiers solutions.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs solutions.
`,
  "2nde-variations-ex6": r`
**Étape 1 — Utiliser le signe d'un carré.**
Pour tout réel $x$, $x^2 \ge 0$. En multipliant par $-1 < 0$, le sens de l'inégalité change :
$$-x^2 \le 0.$$
En ajoutant $4$, on obtient $f(x) = 4 - x^2 \le 4$ pour tout réel $x$. La valeur $4$ est donc un majorant de $f$.

**Étape 2 — Vérifier que ce majorant est atteint.**
Pour $x = 0$ : $f(0) = -0^2 + 4 = 4$. L'égalité $f(x) = 4$ équivaut à $-x^2 = 0$, soit $x = 0$, uniquement. Le maximum de $f$ sur $\mathbb{R}$ vaut donc $4$, atteint en $x = 0$.

**Étape 3 — Contrôle.**
Pour $x = 2$ : $f(2) = -4 + 4 = 0 < 4$ ; pour $x = -1$ : $f(-1) = -1 + 4 = 3 < 4$. Aucune valeur ne dépasse $4$.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{4}$, atteint pour $x = 0$.
`,
  "2nde-variations-ex7": r`
**Étape 1 — Étudier le signe de la différence.**
Pour $x \in ]0\,;\,1[$, les quotients $\frac1x$ et $\frac1{x^2}$ sont définis ($x \neq 0$). Mettons-les au même dénominateur :
$$\frac1x - \frac1{x^2} = \frac{x}{x^2} - \frac{1}{x^2} = \frac{x-1}{x^2}.$$

**Étape 2 — Déterminer le signe.**
Comme $x \in ]0\,;\,1[$, on a $x > 0$ donc $x^2 > 0$, et $x < 1$ donc $x - 1 < 0$. Le quotient d'un nombre strictement négatif par un nombre strictement positif est strictement négatif :
$$\frac1x - \frac1{x^2} < 0, \quad\text{donc}\quad \frac1x < \frac1{x^2}.$$

**Étape 3 — Éliminer les distracteurs et vérifier.**
La proposition B énonce l'inégalité contraire, elle est fausse. La proposition C est fausse car $\frac1x = \frac1{x^2}$ équivaudrait à $x - 1 = 0$, soit $x = 1$, exclu de l'intervalle. La proposition D est fausse puisque le signe est déterminé pour tout $x \in ]0\,;\,1[$. Essai avec $x = \frac12$ : $\frac1x = 2$ et $\frac1{x^2} = 4$, et on a bien $2 < 4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac1x < \frac1{x^2}$ ».
`,
  "2nde-variations-ex8": r`
**Étape 1 — Mettre le trinôme sous forme canonique.**
On factorise par $-1$ devant les termes en $x$ :
$$f(x) = -x^2 + 4x = -(x^2 - 4x).$$
Or $(x-2)^2 = x^2 - 4x + 4$, donc $x^2 - 4x = (x-2)^2 - 4$. En reportant :
$$f(x) = -\bigl((x-2)^2 - 4\bigr) = 4 - (x-2)^2.$$

**Étape 2 — Majorer la fonction.**
Pour tout réel $x$, $(x-2)^2 \ge 0$, donc $-(x-2)^2 \le 0$ et
$$f(x) = 4 - (x-2)^2 \le 4.$$
La valeur $4$ est un majorant de $f$.

**Étape 3 — Vérifier que le maximum est atteint.**
L'égalité $f(x) = 4$ a lieu si et seulement si $(x-2)^2 = 0$, c'est-à-dire $x = 2$. On contrôle : $f(2) = -4 + 8 = 4$. Pour $x = 0$, $f(0) = 0 < 4$. Le maximum vaut donc $4$, atteint en $x = 2$.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{4}$, atteint pour $x = 2$.
`,
  "2nde-variations-ex9": r`
**Étape 1 — Exploiter l'ordre et la stricte positivité pour l'inverse.**
On sait que $0 < a < b < 1$. La fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$ : en effet, pour $0 < a < b$,
$$\frac1a - \frac1b = \frac{b-a}{ab} > 0.$$
Donc $\frac1a > \frac1b$ : la proposition C est vraie et la proposition A, qui affirme le contraire, est fausse.

**Étape 2 — Examiner la proposition B avec la fonction carré.**
Pour $0 < a < b$, on a
$$b^2 - a^2 = (b-a)(b+a) > 0,$$
donc $a^2 < b^2$. La proposition B affirme $a^2 > b^2$ : elle est fausse.

**Étape 3 — Étudier la proposition D par le calcul.**
Calculons la différence :
$$\left(a + \frac1a\right) - \left(b + \frac1b\right) = (a-b) + \left(\frac1a - \frac1b\right) = -(b-a) + \frac{b-a}{ab} = (b-a)\left(\frac{1}{ab} - 1\right).$$
Or $b-a > 0$ et, comme $0 < a < b < 1$, on a $0 < ab < 1$, donc $\frac{1}{ab} > 1$ et $\frac{1}{ab} - 1 > 0$. Le produit est donc strictement positif : $a + \frac1a > b + \frac1b$. La proposition D est fausse.

**Étape 4 — Vérification numérique.**
Prenons $a = \frac12$ et $b = \frac34$ (donc $0 < a < b < 1$). On a $\frac1a = 2 > \frac43 = \frac1b$, $a^2 = \frac14 < \frac{9}{16} = b^2$, et $a + \frac1a = \frac52 > \frac{25}{12} = b + \frac1b$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{a} > \frac{1}{b}$ ».
`,
  "2nde-variations-ex10": r`
**Étape 1 — Encadrer $n$ par des carrés connus.**
On cherche les entiers naturels $n$ tels que $n^2 \le 50$. On calcule $7^2 = 49 \le 50$ et $8^2 = 64 > 50$. Comme la fonction $x \mapsto x^2$ est strictement croissante sur $[0\,;\,+\infty[$, pour $n \ge 8$ on a $n^2 \ge 64 > 50$, et pour $0 \le n \le 7$ on a $n^2 \le 49 \le 50$.

**Étape 2 — Lister les entiers naturels solutions.**
Les solutions sont les entiers naturels de $0$ à $7$ compris :
$$0,\; 1,\; 2,\; 3,\; 4,\; 5,\; 6,\; 7.$$
Il ne faut pas oublier $0$, qui est bien un entier naturel et vérifie $0^2 = 0 \le 50$.

**Étape 3 — Compter et vérifier.**
De $0$ à $7$ inclus, il y a $7 - 0 + 1 = 8$ entiers. On vérifie les bornes : $7^2 = 49 \le 50$ convient, tandis que $8^2 = 64 > 50$ est exclu.

> **Conclusion.** Il y a $\boxed{8}$ entiers naturels $n$ tels que $n^2 \le 50$.
`,
  "2nde-variations-ex11": r`
**Étape 1 — Ramener l'étude à une différence.**
Pour $x > 0$, comparons $f(x)$ à $2$ en calculant $f(x) - 2$ :
$$f(x) - 2 = x + \frac1x - 2 = \frac{x^2}{x} - \frac{2x}{x} + \frac1x = \frac{x^2 - 2x + 1}{x}.$$

**Étape 2 — Reconnaître un carré et étudier le signe.**
Le numérateur est une identité remarquable : $x^2 - 2x + 1 = (x-1)^2$. Ainsi
$$f(x) - 2 = \frac{(x-1)^2}{x}.$$
Pour $x > 0$, le dénominateur est strictement positif et le numérateur est un carré, donc positif ou nul. On en déduit $f(x) - 2 \ge 0$, c'est-à-dire $f(x) \ge 2$ pour tout $x > 0$.

**Étape 3 — Vérifier que la borne est atteinte.**
L'égalité $f(x) = 2$ correspond à $(x-1)^2 = 0$, donc à $x = 1$, qui appartient bien à $]0\,;\,+\infty[$. On contrôle : $f(1) = 1 + 1 = 2$. Pour $x = 2$, $f(2) = 2 + \frac12 = \frac52 > 2$. La valeur minimale est donc $2$, atteinte en $x = 1$.

> **Conclusion.** La valeur minimale de $f(x) = x + \frac1x$ pour $x > 0$ est $\boxed{2}$, atteinte en $x = 1$.
`,
  "2nde-variations-ex12": r`
**Étape 1 — Vérifier la factorisation proposée.**
Développons $(x-1)^2(x+2)$ :
$$(x-1)^2(x+2) = (x^2 - 2x + 1)(x+2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2.$$
On a donc bien
$$f(x) + 2 = x^3 - 3x + 2 = (x-1)^2(x+2).$$

**Étape 2 — Étudier le signe sur $[-2\,;\,2]$.**
Pour tout $x \in [-2\,;\,2]$, on a $x + 2 \ge 0$. De plus, $(x-1)^2 \ge 0$ pour tout réel $x$. Le produit de deux facteurs positifs ou nuls est positif ou nul :
$$f(x) + 2 = (x-1)^2(x+2) \ge 0, \quad\text{donc}\quad f(x) \ge -2.$$
La valeur $-2$ est donc un minorant de $f$ sur $[-2\,;\,2]$.

**Étape 3 — Vérifier que ce minorant est atteint.**
Dans $[-2\,;\,2]$, l'égalité se produit lorsque l'un des facteurs est nul, c'est-à-dire $x = 1$ ou $x = -2$. On calcule : $f(1) = 1 - 3 = -2$ et $f(-2) = -8 + 6 = -2$. Le minimum sur $[-2\,;\,2]$ vaut donc $-2$. À titre de contrôle, $f(2) = 8 - 6 = 2 > -2$.

> **Conclusion.** La valeur minimale de $f(x) = x^3 - 3x$ sur $[-2\,;\,2]$ est $\boxed{-2}$.
`,
  "2nde-variations-ex13": r`
**Étape 1 — Réécrire la fonction en isolant la constante.**
Pour tout réel $x$, $x^2 + 1 \ge 1 > 0$, donc $f(x) = \frac{x^2+3}{x^2+1}$ est bien définie sur $\mathbb{R}$. Écrivons $x^2 + 3 = (x^2 + 1) + 2$ :
$$f(x) = \frac{x^2+1+2}{x^2+1} = \frac{x^2+1}{x^2+1} + \frac{2}{x^2+1} = 1 + \frac{2}{x^2+1}.$$

**Étape 2 — Majorer le quotient.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 1 \ge 1$. En passant aux inverses sur les réels strictement positifs, le sens de l'inégalité change :
$$0 < \frac{1}{x^2+1} \le 1.$$
En multipliant par $2 > 0$ puis en ajoutant $1$ :
$$0 < \frac{2}{x^2+1} \le 2 \quad\text{et donc}\quad f(x) = 1 + \frac{2}{x^2+1} \le 3.$$
La valeur $3$ est un majorant de $f$ sur $\mathbb{R}$.

**Étape 3 — Vérifier que le maximum est atteint.**
On a $f(x) = 3$ si et seulement si $\frac{2}{x^2+1} = 2$, soit $x^2 + 1 = 1$, donc $x = 0$. On contrôle : $f(0) = \frac{0+3}{0+1} = 3$. Le maximum vaut donc $3$, atteint en $x = 0$.

> **Conclusion.** La valeur maximale de $f$ sur $\mathbb{R}$ est $\boxed{3}$, atteinte en $x = 0$.
`,
  "2nde-variations-ex14": r`
**Question 1 — Montrer que $f(x) = -2(x-2)^2 + 7$.**

**Étape 1 — Développer le carré.**
On a $(x-2)^2 = x^2 - 4x + 4$, donc
$$-2(x-2)^2 + 7 = -2(x^2 - 4x + 4) + 7 = -2x^2 + 8x - 8 + 7 = -2x^2 + 8x - 1 = f(x).$$

**Étape 2 — Conclure.**
L'égalité est vérifiée pour tout réel $x$ : $f(x) = -2(x-2)^2 + 7$.

**Question 2 — Dresser le tableau de variations de $f$ sur $\mathbb{R}$ et préciser son maximum.**

**Étape 1 — Majorer $f$ et trouver son sommet.**
Pour tout réel $x$, $(x-2)^2 \ge 0$, donc $-2(x-2)^2 \le 0$ (on multiplie par $-2 < 0$) et
$$f(x) = 7 - 2(x-2)^2 \le 7.$$
L'égalité a lieu si et seulement si $x - 2 = 0$, soit $x = 2$, et alors $f(2) = 7$. La fonction admet donc un maximum égal à $7$, atteint en $x = 2$.

**Étape 2 — Déterminer les sens de variation.**
- Pour $a < b \le 2$ : $a-2 < b-2 \le 0$, donc $(a-2)^2 > (b-2)^2$ ; en multipliant par $-2 < 0$, $-2(a-2)^2 < -2(b-2)^2$, puis en ajoutant $7$, $f(a) < f(b)$. Ainsi $f$ est strictement croissante sur $]-\infty\,;\,2]$.
- Pour $2 \le a < b$ : $0 \le a-2 < b-2$, donc $(a-2)^2 < (b-2)^2$ ; en multipliant par $-2 < 0$, $-2(a-2)^2 > -2(b-2)^2$, puis $f(a) > f(b)$. Ainsi $f$ est strictement décroissante sur $[2\,;\,+\infty[$.

Le tableau de variations traduit ces deux flèches : $f$ monte jusqu'à la valeur $7$ en $x = 2$, puis descend.

**Question 3 — Montrer que $f(x) \ge 5$ équivaut à $(x-2)^2 \le 1$, puis résoudre cette inéquation.**

**Étape 1 — Isoler le carré.**
$$f(x) \ge 5 \iff -2(x-2)^2 + 7 \ge 5 \iff -2(x-2)^2 \ge -2 \iff (x-2)^2 \le 1.$$
La dernière équivalence s'obtient en divisant par $-2 < 0$, ce qui change le sens de l'inégalité.

**Étape 2 — Résoudre l'inéquation.**
Un réel $X$ vérifie $X^2 \le 1$ si et seulement si $-1 \le X \le 1$ (car $X^2 > 1$ lorsque $X > 1$ ou $X < -1$). Avec $X = x - 2$ :
$$(x-2)^2 \le 1 \iff -1 \le x-2 \le 1 \iff 1 \le x \le 3.$$
L'ensemble des solutions est donc $S = [1\,;\,3]$. On vérifie : pour $x = 2$, $f(2) = 7 \ge 5$ ; pour $x = 0$, $f(0) = -1 < 5$.

**Question 4 — Combien y a-t-il d'entiers relatifs $x$ tels que $f(x) \ge 5$ ?**

**Étape 1 — Utiliser la question précédente.**
D'après ce qui précède, $f(x) \ge 5$ équivaut à $x \in [1\,;\,3]$. Les entiers relatifs de cet intervalle sont $1$, $2$ et $3$.

**Étape 2 — Vérifier et compter.**
$f(1) = -2(1)^2 + 7 = 5 \ge 5$, $f(2) = 7 \ge 5$, $f(3) = -2(1)^2 + 7 = 5 \ge 5$. En revanche $f(0) = -1 < 5$ et $f(4) = -2(2)^2 + 7 = -1 < 5$. Il y a donc $3$ entiers relatifs solutions.

> **Conclusion.** La réponse finale est $\boxed{3}$.
`,
  "2nde-variations-ex15": r`
**Question 1 — Montrer que, pour tout $x > -1$, $f(x) = 2 + \frac{1}{x+1}$.**

**Étape 1 — Mettre au même dénominateur.**
Pour $x > -1$, on a $x + 1 > 0$, donc $x + 1 \neq 0$. Ainsi
$$2 + \frac{1}{x+1} = \frac{2(x+1)}{x+1} + \frac{1}{x+1} = \frac{2x+2+1}{x+1} = \frac{2x+3}{x+1} = f(x).$$

**Question 2 — Montrer que $\frac{1}{a+1} > \frac{1}{b+1}$, puis que $f(a) > f(b)$ ; que peut-on en déduire pour $f$ ?**

**Étape 1 — Comparer les inverses.**
Soient $a$ et $b$ tels que $-1 < a < b$. En ajoutant $1$ : $0 < a+1 < b+1$. Calculons la différence des inverses :
$$\frac{1}{a+1} - \frac{1}{b+1} = \frac{(b+1)-(a+1)}{(a+1)(b+1)} = \frac{b-a}{(a+1)(b+1)}.$$
Or $b - a > 0$ et $(a+1)(b+1) > 0$ (produit de deux positifs). La différence est donc strictement positive :
$$\frac{1}{a+1} > \frac{1}{b+1}.$$

**Étape 2 — En déduire l'ordre des images.**
En ajoutant $2$ aux deux membres, le sens de l'inégalité est conservé :
$$2 + \frac{1}{a+1} > 2 + \frac{1}{b+1}.$$
D'après la question 1, cela s'écrit $f(a) > f(b)$.

**Étape 3 — Interpréter pour $f$.**
Pour tous réels $a < b$ de $]-1\,;\,+\infty[$, on a $f(a) > f(b)$ : la fonction $f$ est strictement décroissante sur $]-1\,;\,+\infty[$.

**Question 3 — Résoudre, sur $]-1\,;\,+\infty[$, l'équation $f(x) = \frac94$.**

**Étape 1 — Utiliser la forme de la question 1.**
Pour $x > -1$ :
$$f(x) = \frac94 \iff 2 + \frac{1}{x+1} = \frac94 \iff \frac{1}{x+1} = \frac94 - 2 = \frac94 - \frac84 = \frac14.$$

**Étape 2 — Résoudre l'équation.**
Comme $x + 1 > 0$, on peut multiplier les deux membres par $4(x+1) \neq 0$ :
$$\frac{1}{x+1} = \frac14 \iff 4 = x + 1 \iff x = 3.$$
La valeur $3$ vérifie bien $3 > -1$, donc elle appartient à $]-1\,;\,+\infty[$.

**Étape 3 — Vérifier.**
$f(3) = \frac{2 \times 3 + 3}{3+1} = \frac{6+3}{4} = \frac94$. L'équation admet donc pour unique solution $x = 3$.

**Question 4 — Quelle est la solution de cette équation ?**

**Étape 1 — Conclure.**
La solution de l'équation $f(x) = \frac94$ sur $]-1\,;\,+\infty[$ est $x = 3$.

> **Conclusion.** La solution est $\boxed{3}$.
`,
  "2nde-variations-ex16": r`
**Étape 1 — Reconnaître une fonction affine.**
La fonction $f(x) = -3x + 5$ est de la forme $ax + b$ avec $a = -3$ et $b = 5$. C'est une fonction affine, définie sur $\mathbb{R}$.

**Étape 2 — Justifier le sens de variation.**
Le sens de variation d'une fonction affine dépend du signe du coefficient $a$ : si $a < 0$, elle est strictement décroissante sur $\mathbb{R}$. Ici $a = -3 < 0$. Démontrons-le directement : si $x_1 < x_2$, alors en multipliant par $-3 < 0$, $-3x_1 > -3x_2$, puis en ajoutant $5$ :
$$f(x_1) = -3x_1 + 5 > -3x_2 + 5 = f(x_2).$$
L'ordre est renversé : $f$ est strictement décroissante sur $\mathbb{R}$.

**Étape 3 — Éliminer les distracteurs.**
La proposition B affirme le contraire : elle serait vraie avec $a > 0$, pas avec $a = -3$. La proposition C est fausse car une fonction constante a pour coefficient $a = 0$, alors qu'ici $a = -3 \neq 0$. La proposition D décrit une fonction croissante puis décroissante (profil de parabole), ce qui ne correspond pas à une fonction affine de coefficient non nul. Seule la proposition A est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est décroissante sur $\mathbb{R}$. ».
`,
  "2nde-variations-ex17": r`
**Étape 1 — Utiliser le signe d'un carré.**
Pour tout réel $x$, $(x+2)^2 \ge 0$, car un carré est toujours positif ou nul. L'égalité $(x+2)^2 = 0$ a lieu si et seulement si $x + 2 = 0$, c'est-à-dire $x = -2$.

**Étape 2 — Majorer la fonction.**
En multipliant l'inégalité par $-1 < 0$, le sens change :
$$-(x+2)^2 \le 0.$$
En ajoutant $7$, on obtient
$$f(x) = 7 - (x+2)^2 \le 7.$$
La valeur $7$ est donc un majorant de $f$ sur $\mathbb{R}$.

**Étape 3 — Vérifier que ce majorant est atteint.**
Pour $x = -2$ : $f(-2) = 7 - (-2+2)^2 = 7 - 0 = 7$. Ainsi $f$ admet un maximum égal à $7$, atteint en $x = -2$. Contrôle : $f(0) = 7 - 2^2 = 3 < 7$.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{7}$, atteint pour $x = -2$.
`,
  "2nde-variations-ex18": r`
**Étape 1 — Analyser la forme de $f$.**
On a $f(x) = 2(x-3)^2 + 1$. Pour tout réel $x$, $(x-3)^2 \ge 0$, avec égalité si et seulement si $x - 3 = 0$, c'est-à-dire $x = 3$.

**Étape 2 — Déterminer le minimum.**
En multipliant par $2 > 0$ : $2(x-3)^2 \ge 0$. En ajoutant $1$ :
$$f(x) = 2(x-3)^2 + 1 \ge 1.$$
L'égalité $f(x) = 1$ est atteinte si et seulement si $x = 3$. Le minimum de $f$ sur $\mathbb{R}$ vaut donc $1$, et il est atteint pour $x = 3$.

**Étape 3 — Répondre à la question posée.**
La question demande la valeur de $x$ pour laquelle le minimum est atteint, et non la valeur du minimum. C'est $x = 3$. On vérifie : $f(3) = 2 \times 0^2 + 1 = 1$, tandis que $f(2) = 2 \times 1 + 1 = 3 > 1$ et $f(4) = 2 \times 1 + 1 = 3 > 1$.

> **Conclusion.** Le minimum de $f$ est atteint pour $\boxed{3}$.
`,
  "2nde-variations-ex19": r`
**Étape 1 — Poser deux réels dans le bon ordre.**
Soient $a$ et $b$ deux réels tels que $0 \le a < b$. Alors $\sqrt a$ et $\sqrt b$ sont définis et positifs ou nuls, et $b - a > 0$.

**Étape 2 — Comparer les carrés puis les racines.**
En élevant au carré les racines carrées :
$$(\sqrt b)^2 - (\sqrt a)^2 = b - a > 0,$$
donc $(\sqrt a)^2 < (\sqrt b)^2$. Pour des réels positifs $u$ et $v$, on a $u^2 < v^2$ si et seulement si $u < v$ : en effet, si $u \ge v \ge 0$, alors $u^2 \ge v^2$. On en déduit $\sqrt a < \sqrt b$, c'est-à-dire $f(a) < f(b)$.

**Étape 3 — Conclure.**
Pour tous $a < b$ dans $[0\,;\,+\infty[$, on a $f(a) < f(b)$ : la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$.

> **Conclusion.** La réponse attendue est $\boxed{\text{croissante}}$ : la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$.
`,
  "2nde-variations-ex20": r`
**Étape 1 — Exploiter la croissance sur $]-\infty\,;\,1]$.**
Soit $x \le 1$. La fonction $f$ est croissante sur $]-\infty\,;\,1]$ : pour $x \le 1$, on a donc $f(x) \le f(1) = 2$.

**Étape 2 — Exploiter la décroissance sur $[1\,;\,+\infty[$.**
Soit $x \ge 1$. La fonction $f$ est décroissante sur $[1\,;\,+\infty[$ : pour $1 \le x$, on a donc $f(x) \le f(1) = 2$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Tout réel $x$ vérifie soit $x \le 1$, soit $x \ge 1$ ; dans les deux cas $f(x) \le 2$, et la valeur $2$ est bien atteinte en $x = 1$. Ainsi $f$ admet un maximum égal à $2$, atteint en $x = 1$ : la proposition A est vraie. La proposition B confond maximum et minimum (flèche montante puis descendante). La proposition C est fausse car $f$ décroît sur $[1\,;\,+\infty[$. La proposition D échange la valeur et l'abscisse : le maximum vaut $2$ en $x = 1$, et non $1$ en $x = 2$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ admet un maximum égal à $2$, atteint en $x = 1$. »
`,
  "2nde-variations-ex21": r`
**Étape 1 — Faire apparaître le début d'un carré.**
On sait que $(x+3)^2 = x^2 + 6x + 9$. En retranchant $9$, on obtient
$$x^2 + 6x = (x+3)^2 - 9.$$

**Étape 2 — Écrire la forme canonique.**
En remplaçant dans l'expression de $f$ :
$$f(x) = x^2 + 6x + 5 = \bigl((x+3)^2 - 9\bigr) + 5 = (x+3)^2 - 4.$$

**Étape 3 — Déterminer le minimum et vérifier.**
Pour tout réel $x$, $(x+3)^2 \ge 0$, donc $f(x) \ge -4$. L'égalité $f(x) = -4$ a lieu si et seulement si $(x+3)^2 = 0$, soit $x = -3$. On contrôle : $f(-3) = 9 - 18 + 5 = -4$. Pour $x = 0$ : $f(0) = 5 > -4$. Le minimum de $f$ sur $\mathbb{R}$ vaut donc $-4$, atteint en $x = -3$.

> **Conclusion.** La valeur minimale de $f$ sur $\mathbb{R}$ est $\boxed{-4}$.
`,
  "2nde-variations-ex22": r`
**Étape 1 — Poser $X = x+1$.**
On a $f(x) = (x+1)^2 - 3 = X^2 - 3$ avec $X = x+1$. La fonction $x \mapsto x+1$ est strictement croissante sur $\mathbb{R}$ (fonction affine de coefficient $1 > 0$). La fonction $X \mapsto X^2 - 3$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.

**Étape 2 — Déterminer le sens de variation sur chaque intervalle.**
- Si $x \le -1$, alors $X = x+1 \le 0$. Pour $a < b \le -1$, on a $a+1 < b+1 \le 0$, donc $(a+1)^2 > (b+1)^2$, puis $f(a) > f(b)$ : $f$ est décroissante sur $]-\infty\,;\,-1]$.
- Si $x \ge -1$, alors $X \ge 0$. Pour $-1 \le a < b$, on a $0 \le a+1 < b+1$, donc $(a+1)^2 < (b+1)^2$, puis $f(a) < f(b)$ : $f$ est croissante sur $[-1\,;\,+\infty[$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
La proposition A correspond à ces deux sens de variation ; la proposition B les inverse. Les propositions C et D sont fausses car $f$ change de sens en $x = -1$ : par exemple $f(-2) = (-1)^2 - 3 = -2$ et $f(-1) = -3$, donc $f(-2) > f(-1)$ (elle n'est pas croissante sur $\mathbb{R}$) ; de plus $f(0) = 1 - 3 = -2 > -3 = f(-1)$ (elle n'est pas décroissante sur $\mathbb{R}$).

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est décroissante sur $]-\infty\,;\,-1]$ et croissante sur $[-1\,;\,+\infty[$ ».
`,
  "2nde-variations-ex23": r`
**Étape 1 — Ramener l'inéquation dans un membre unique.**
$$f(x) \le 3 \iff x^2 - 4x + 7 \le 3 \iff x^2 - 4x + 4 \le 0.$$

**Étape 2 — Reconnaître un carré parfait.**
On a $x^2 - 4x + 4 = (x-2)^2$. L'inéquation devient
$$(x-2)^2 \le 0.$$
Or un carré est toujours positif ou nul. Pour qu'un carré soit à la fois positif ou nul et inférieur ou égal à $0$, il doit être égal à $0$ :
$$(x-2)^2 = 0 \iff x - 2 = 0 \iff x = 2.$$

**Étape 3 — Vérifier.**
Pour $x = 2$ : $f(2) = 4 - 8 + 7 = 3 \le 3$. Pour $x = 1$ : $f(1) = 1 - 4 + 7 = 4 > 3$. Pour $x = 3$ : $f(3) = 9 - 12 + 7 = 4 > 3$. Le réel $x = 2$ est bien l'unique solution.

> **Conclusion.** L'unique réel solution est $\boxed{2}$.
`,
  "2nde-variations-ex24": r`
**Étape 1 — Ramener tout dans le membre de gauche.**
$$x^2 \ge 9 \iff x^2 - 9 \ge 0.$$

**Étape 2 — Factoriser et étudier le signe.**
On reconnaît une différence de deux carrés : $x^2 - 9 = (x-3)(x+3)$. Le produit s'annule en $x = 3$ et $x = -3$. Le coefficient de $x^2$ est $1 > 0$ : le produit est positif à l'extérieur des racines et négatif entre elles. On a donc
$$(x-3)(x+3) \ge 0 \iff x \le -3 \quad\text{ou}\quad x \ge 3.$$

**Étape 3 — Écrire l'ensemble des solutions et vérifier.**
Les crochets sont fermés en $-3$ et en $3$ car $(\pm 3)^2 = 9 \ge 9$. Vérification : pour $x = 4$, $16 \ge 9$ (vrai) ; pour $x = -4$, $16 \ge 9$ (vrai) ; pour $x = 0$, $0 \ge 9$ (faux). L'ensemble des solutions est
$$S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[.$$

> **Conclusion.** L'ensemble des solutions est $S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$.
`,
  "2nde-variations-ex25": r`
**Étape 1 — Rappeler les variations des fonctions de référence sur $]0\,;\,+\infty[$.**
- Une fonction affine $x \mapsto ax+b$ est strictement décroissante sur $\mathbb{R}$ si $a < 0$, strictement croissante si $a > 0$.
- La fonction inverse $x \mapsto \frac1x$ est strictement décroissante sur $]0\,;\,+\infty[$.
- La fonction carré $x \mapsto x^2$ est strictement croissante sur $[0\,;\,+\infty[$, donc sur $]0\,;\,+\infty[$.
- La fonction racine carrée $x \mapsto \sqrt x$ est strictement croissante sur $[0\,;\,+\infty[$.

**Étape 2 — Tester chaque proposition.**
- **A.** $x \mapsto -2x+1$ : affine de coefficient $a = -2 < 0$, elle est strictement décroissante sur $\mathbb{R}$, donc sur $]0\,;\,+\infty[$. Vraie.
- **B.** $x \mapsto \frac1x$ : la fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$. Vraie.
- **C.** $x \mapsto \sqrt x$ : elle est strictement croissante sur $]0\,;\,+\infty[$ (pour $0 < a < b$, $\sqrt a < \sqrt b$). Fausse.
- **D.** $x \mapsto x^2$ : elle est strictement croissante sur $]0\,;\,+\infty[$ (pour $0 < a < b$, $a^2 < b^2$). Fausse.
- **E.** $x \mapsto (x-1)^2$ : sur $]0\,;\,1]$, on a $x-1 \le 0$ et la fonction est décroissante ; sur $[1\,;\,+\infty[$, elle est croissante. Elle n'est donc pas décroissante sur tout $]0\,;\,+\infty[$. Contre-exemple : $1 < 2$ mais $(1-1)^2 = 0 < 1 = (2-1)^2$. Fausse.

**Étape 3 — Conclure.**
Seules les fonctions des propositions A et B sont décroissantes sur $]0\,;\,+\infty[$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto -2x + 1$ » et la proposition B : « $x \mapsto \frac1x$ ».
`,
  "2nde-variations-ex26": r`
**Étape 1 — Identifier le début d'un carré.**
On sait que $(x-3)^2 = x^2 - 6x + 9$. En retranchant $9$, on obtient
$$x^2 - 6x = (x-3)^2 - 9.$$

**Étape 2 — Écrire la forme canonique.**
En remplaçant dans $f(x)$ :
$$f(x) = x^2 - 6x + 5 = \bigl((x-3)^2 - 9\bigr) + 5 = (x-3)^2 - 4.$$
On reconnaît la forme $a(x-\alpha)^2 + \beta$ avec $a = 1$, $\alpha = 3$ et $\beta = -4$.

**Étape 3 — Vérifier en développant.**
$$(x-3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5 = f(x).$$
L'expression à saisir est donc $(x-3)^2 - 4$.

> **Conclusion.** La forme canonique est $f(x) = \boxed{(x-3)^2 - 4}$ ; l'expression à saisir est $(x-3)^2-4$.
`,
  "2nde-variations-ex27": r`
**Étape 1 — Traduire l'égalité $f(x) = g(x)$ en équation.**
$$f(x) = g(x) \iff x^2 + 4x + 1 = -x^2 + 2x + 5.$$

**Étape 2 — Regrouper tous les termes dans le membre de gauche.**
En ajoutant $x^2$, en retranchant $2x$ et en retranchant $5$ des deux côtés :
$$2x^2 + 2x - 4 = 0.$$
En divisant par $2 \neq 0$, on obtient l'équation équivalente $x^2 + x - 2 = 0$.

**Étape 3 — Factoriser et résoudre.**
On remarque que $1$ est une racine évidente : $1^2 + 1 - 2 = 0$. Le trinôme se factorise donc par $(x-1)$ :
$$x^2 + x - 2 = (x-1)(x+2).$$
On vérifie en développant : $(x-1)(x+2) = x^2 + 2x - x - 2 = x^2 + x - 2$. Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$x - 1 = 0 \quad\text{ou}\quad x + 2 = 0 \iff x = 1 \quad\text{ou}\quad x = -2.$$
Il y a donc exactement deux réels solutions.

**Étape 4 — Vérifier et éliminer les distracteurs.**
Pour $x = 1$ : $f(1) = 1 + 4 + 1 = 6$ et $g(1) = -1 + 2 + 5 = 6$. Pour $x = -2$ : $f(-2) = 4 - 8 + 1 = -3$ et $g(-2) = -4 - 4 + 5 = -3$. Les deux valeurs conviennent. Le produit de deux facteurs distincts ne s'annule qu'en ces deux valeurs : les propositions A (aucune solution), B (une seule) et D (une infinité) sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».
`,
  "2nde-variations-ex28": r`
**Étape 1 — Mettre $f$ sous forme canonique.**
On sait que $(x-2)^2 = x^2 - 4x + 4$, donc $x^2 - 4x = (x-2)^2 - 4$. En reportant dans $f$ :
$$f(x) = x^2 - 4x + 1 = (x-2)^2 - 4 + 1 = (x-2)^2 - 3.$$

**Étape 2 — Déterminer le minimum sur l'intervalle $[0\,;\,3]$.**
Pour tout réel $x$, $(x-2)^2 \ge 0$, donc $f(x) \ge -3$, avec égalité si et seulement si $x = 2$. Comme $2$ appartient bien à l'intervalle $[0\,;\,3]$, le minimum de $f$ sur $[0\,;\,3]$ est atteint en $x = 2$ et vaut $f(2) = -3$.

**Étape 3 — Contrôler aux bornes.**
$f(0) = 0 - 0 + 1 = 1$ et $f(3) = 9 - 12 + 1 = -2$. Ces valeurs sont bien supérieures à $-3$, ce qui confirme que le minimum sur $[0\,;\,3]$ est $-3$.

> **Conclusion.** La valeur minimale de $f$ sur $[0\,;\,3]$ est $\boxed{-3}$.
`,
  "2nde-variations-ex29": r`
**Étape 1 — Analyser les affirmations A et B.**
- **A.** Soient $1 \le a < b \le 7$. Si $a$ et $b$ sont tous deux dans $[1\,;\,4]$ ou tous deux dans $[4\,;\,7]$, la croissance sur l'intervalle concerné donne $f(a) \le f(b)$. Si $a \le 4 \le b$, la croissance sur $[1\,;\,4]$ donne $f(a) \le f(4)$ et la croissance sur $[4\,;\,7]$ donne $f(4) \le f(b)$, donc $f(a) \le f(b)$. Ainsi $f$ est croissante sur $[1\,;\,7]$ : A est vraie.
- **B.** Un maximum égal à $5$ signifie que la valeur $5$ est atteinte et qu'aucune valeur ne la dépasse : $f(x) \le 5$ pour tout $x$ de l'ensemble de définition. B est vraie.

**Étape 2 — Analyser les affirmations C et D.**
Prenons la fonction inverse $f(x) = \frac1x$. Elle est décroissante sur $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$ : $-1 < 1$ alors que $f(-1) = -1 < 1 = f(1)$, l'ordre n'est pas renversé. Donc C est fausse (l'hypothèse y est vérifiée mais pas la conclusion) et D est fausse. L'inverse est seulement décroissante sur chacun des deux intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$ séparément.

**Étape 3 — Analyser l'affirmation E.**
Par définition, $f$ est décroissante sur $I$ lorsque pour tous $a$ et $b$ de $I$ tels que $a < b$, on a $f(a) \ge f(b)$. L'affirmation E est donc vraie.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et E.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est croissante sur $[1\,;\,4]$ et sur $[4\,;\,7]$, alors $f$ est croissante sur $[1\,;\,7]$. », la proposition B : « Si $f$ admet un maximum égal à $5$ sur son ensemble de définition, alors $f(x) \le 5$ pour tout $x$ de cet ensemble. » et la proposition E : « Si $f$ est décroissante sur un intervalle $I$ et si $a < b$ dans $I$, alors $f(a) \ge f(b)$. »
`,
  "2nde-variations-ex30": r`
**Étape 1 — Dresser le tableau de signes du produit.**
Le produit $(x-2)(x+5)$ s'annule en $x = 2$ et $x = -5$. Étudions les signes :
- pour $x < -5$, $x-2 < 0$ et $x+5 < 0$, le produit est positif ;
- pour $-5 < x < 2$, $x-2 < 0$ et $x+5 > 0$, le produit est négatif ;
- pour $x > 2$, les deux facteurs sont positifs, le produit est positif.

Le coefficient de $x^2$ vaut $1 > 0$ : le produit est positif à l'extérieur des racines et négatif entre elles. Ainsi
$$(x-2)(x+5) \le 0 \iff -5 \le x \le 2.$$

**Étape 2 — Lister les entiers relatifs solutions.**
Les entiers relatifs de l'intervalle fermé $[-5\,;\,2]$ sont
$$-5,\; -4,\; -3,\; -2,\; -1,\; 0,\; 1,\; 2.$$

**Étape 3 — Compter et vérifier.**
De $-5$ à $2$ inclus, il y a $2 - (-5) + 1 = 8$ entiers. Vérification aux bornes : $(2-2)(2+5) = 0 \le 0$ et $(-5-2)(-5+5) = 0 \le 0$, donc les bornes conviennent. Pour $x = 0$ : $(-2)(5) = -10 \le 0$. En revanche pour $x = 3$ : $(1)(8) = 8 > 0$ et pour $x = -6$ : $(-8)(-1) = 8 > 0$, ces valeurs sont exclues.

> **Conclusion.** Il y a $\boxed{8}$ entiers relatifs solutions.
`,
};
