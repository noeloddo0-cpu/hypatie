const r = String.raw;

/**
 * Corrigés détaillés — chapitre `1re-etude-fonctions` (Applications de la dérivation).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "1re-etude-fonctions-ex1": r`
**Étape 1 — Dériver le polynôme.**
La fonction est $f(x) = -x^3 + 3x^2 + 1$. On dérive terme à terme : la dérivée de $-x^3$ est $-3x^2$, celle de $3x^2$ est $6x$ et celle de la constante $1$ est $0$. Ainsi
$$f'(x) = -3x^2 + 6x.$$

**Étape 2 — Factoriser la dérivée et étudier son signe.**
On factorise par $-3x$ :
$$f'(x) = -3x(x - 2).$$
Le produit s'annule en $x = 0$ et en $x = 2$. Comme le coefficient $-3$ est négatif, $f'(x)$ est positif entre les racines et négatif à l'extérieur :
- $f'(x) < 0$ sur $]-\infty\,;\,0[$ ;
- $f'(x) > 0$ sur $]0\,;\,2[$ ;
- $f'(x) < 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — En déduire les variations et les extremums locaux.**
La fonction $f$ est donc décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,2]$ et décroissante sur $[2\,;\,+\infty[$. En $x = 0$, la dérivée passe du signe $-$ au signe $+$ : $f$ admet un minimum local en $0$. Sa valeur est
$$f(0) = -0^3 + 3 \times 0^2 + 1 = 1.$$
En $x = 2$, la dérivée passe de $+$ à $-$ : $f$ admet un maximum local, $f(2) = -8 + 12 + 1 = 5$. Attention, $f$ n'est pas minorée globalement car $\lim_{x \to +\infty} f(x) = -\infty$ : le minimum demandé est bien local.

**Étape 4 — Vérification.**
On contrôle le signe de $f'$ de part et d'autre de $0$ : $f'(-1) = -3 - 6 = -9 < 0$ et $f'(1) = -3 + 6 = 3 > 0$. Le minimum local en $x = 0$ vaut bien $f(0) = 1$.

> **Conclusion.** Le minimum local de $f$ sur $\mathbb{R}$ vaut $\boxed{1}$.
`,
  "1re-etude-fonctions-ex2": r`
**Étape 1 — Écrire $f$ sous forme de puissance.**
Pour $x > 0$, on a $\sqrt x = x^{1/2}$, donc
$$f(x) = x\sqrt x = x \times x^{1/2} = x^{3/2}.$$
La fonction est définie sur $[0\,;\,+\infty[$ et on la dérive sur $]0\,;\,+\infty[$.

**Étape 2 — Appliquer la formule de dérivation d'une puissance.**
Pour tout réel $n$, la dérivée de $x^n$ est $n x^{n-1}$. Avec $n = \frac32$ :
$$f'(x) = \frac32 x^{\frac32 - 1} = \frac32 x^{1/2} = \frac32\sqrt x = \frac{3\sqrt x}{2}.$$

**Étape 3 — Retrouver le résultat avec la dérivée d'un produit.**
Posons $u = x$ et $v = \sqrt x$, donc $u' = 1$ et $v' = \frac{1}{2\sqrt x}$ pour $x > 0$. La formule $(uv)' = u'v + uv'$ donne
$$f'(x) = 1 \times \sqrt x + x \times \frac{1}{2\sqrt x} = \sqrt x + \frac{x}{2\sqrt x}.$$
Or $\frac{x}{\sqrt x} = \sqrt x$, donc $\frac{x}{2\sqrt x} = \frac{\sqrt x}{2}$ et
$$f'(x) = \sqrt x + \frac{\sqrt x}{2} = \frac{3\sqrt x}{2}.$$

**Étape 4 — Éliminer les autres propositions.**
- A : $\sqrt x$ oublie le terme $uv'$ dans la dérivée du produit.
- B : $\frac{3\sqrt x}{2}$ est le résultat correct.
- C : $\frac{\sqrt x}{2}$ ne correspond qu'au terme $uv'$ et oublie $u'v$ (c'est aussi la dérivée de $\frac13 x^{3/2}$).
- D : $\frac{3}{2\sqrt x}$ est la dérivée de $3\sqrt x$, pas celle de $x\sqrt x$. Pour $x = 4$, notre dérivée vaut $3$, alors que D vaudrait $\frac34$, A vaudrait $2$ et C vaudrait $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3\sqrt x}{2}$ ».
`,
  "1re-etude-fonctions-ex3": r`
**Étape 1 — Factoriser le trinôme.**
On cherche les réels tels que $x^2 - 4x + 3 = 0$. La somme des racines vaut $4$ et leur produit $3$ : les racines sont $1$ et $3$. Ainsi
$$f(x) = (x - 1)(x - 3).$$
On vérifie en développant : $(x-1)(x-3) = x^2 - 3x - x + 3 = x^2 - 4x + 3$.

**Étape 2 — Étudier le signe de $f(x)$.**
Le coefficient de $x^2$ vaut $a = 1 > 0$ : le trinôme est du signe de $a$ à l'extérieur de ses racines et du signe opposé entre elles. On peut aussi dresser un tableau de signes :
- $f(x) > 0$ pour $x < 1$ ;
- $f(x) = 0$ pour $x = 1$ ou $x = 3$ ;
- $f(x) < 0$ pour $1 < x < 3$ ;
- $f(x) > 0$ pour $x > 3$.
L'inéquation $f(x) \le 0$ est donc satisfaite pour $1 \le x \le 3$, soit $x \in [1\,;\,3]$.

**Étape 3 — Éliminer les autres propositions.**
- A : $[1\,;\,3]$ est correct, c'est l'intervalle situé entre les racines.
- B : $]-\infty\,;\,1] \cup [3\,;\,+\infty[$ est l'ensemble où $f(x) \ge 0$, et non $f(x) \le 0$ (par exemple $f(0) = 3 > 0$).
- C : $[-3\,;\,-1]$ ne contient pas les racines $1$ et $3$ ; pour $x = -2$, $f(-2) = 4 + 8 + 3 = 15 > 0$.
- D : $[2\,;\,+\infty[$ est faux car $f(4) = 16 - 16 + 3 = 3 > 0$ ; seul $[2\,;\,3]$ est inclus dans l'ensemble des solutions.

**Étape 4 — Vérification.**
On teste des valeurs : $f(1) = 0$, $f(3) = 0$, $f(2) = 4 - 8 + 3 = -1 < 0$, $f(0) = 3 > 0$ et $f(4) = 3 > 0$. L'ensemble des solutions est bien $[1\,;\,3]$.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,3]$ ».
`,
  "1re-etude-fonctions-ex4": r`
**Étape 1 — Calculer la dérivée de $f$.**
On a $f(x) = \frac{x}{x^2+1}$, de la forme $\frac{u}{v}$ avec $u = x$ et $v = x^2 + 1$. Alors $u' = 1$ et $v' = 2x$. La formule du quotient donne, pour tout réel $x$,
$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{x^2 + 1 - 2x^2}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}.$$

**Étape 2 — Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$.**
Le dénominateur $(x^2+1)^2$ est strictement positif pour tout réel $x$. Le signe de $f'(x)$ est donc celui de $1 - x^2 = (1 - x)(1 + x)$. Pour $x > 0$, on a $1 + x > 0$, donc $f'(x)$ a le signe de $1 - x$ :
- si $0 < x < 1$, alors $f'(x) > 0$ ;
- si $x = 1$, alors $f'(x) = 0$ ;
- si $x > 1$, alors $f'(x) < 0$.

**Étape 3 — Établir le tableau de variations et le maximum.**
La fonction $f$ est croissante sur $]0\,;\,1]$, puis décroissante sur $[1\,;\,+\infty[$. Elle admet donc un maximum en $x = 1$. La valeur maximale est
$$f(1) = \frac{1}{1^2+1} = \frac12 = 0{,}5.$$

**Étape 4 — Vérification.**
On compare avec quelques valeurs : $f\left(\frac12\right) = \frac{1/2}{1/4+1} = \frac{1/2}{5/4} = \frac25 = 0{,}4$ et $f(2) = \frac{2}{4+1} = \frac25 = 0{,}4$. Les deux sont inférieures à $0{,}5$, ce qui confirme le maximum en $x = 1$.

> **Conclusion.** Le maximum de $f$ sur $]0\,;\,+\infty[$ est $\boxed{0{,}5}$ (soit $\frac12$).
`,
  "1re-etude-fonctions-ex5": r`
**Étape 1 — Dériver la fonction.**
Avec $f(x) = x^3 - 3x + 1$, on obtient
$$f'(x) = 3x^2 - 3.$$

**Étape 2 — Factoriser et déterminer le signe de $f'(x)$.**
On factorise par $3$ puis on reconnaît une différence de carrés :
$$f'(x) = 3(x^2 - 1) = 3(x - 1)(x + 1).$$
Le produit s'annule en $x = -1$ et $x = 1$. Comme $3 > 0$, il est positif à l'extérieur des racines et négatif entre elles :
- $f'(x) > 0$ sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]-1\,;\,1[$.

**Étape 3 — Dresser le tableau de variations.**
La fonction $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Les valeurs aux extremums sont
$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3, \qquad f(1) = 1^3 - 3 \times 1 + 1 = -1.$$
De plus, le terme $x^3$ domine quand $x$ tend vers l'infini, donc $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

**Étape 4 — Appliquer le théorème des valeurs intermédiaires sur chaque intervalle.**
La fonction $f$ est continue et strictement monotone sur chacun des trois intervalles :
- sur $]-\infty\,;\,-1]$, $f$ est strictement croissante et ses valeurs vont de $-\infty$ (en $-\infty$) à $f(-1) = 3$. Comme $0$ est compris entre ces valeurs, il existe une unique solution dans $]-\infty\,;\,-1]$ ; plus précisément $f(-2) = -8 + 6 + 1 = -1 < 0$ et $f(-1) = 3 > 0$, donc elle est dans $[-2\,;\,-1]$.
- sur $[-1\,;\,1]$, $f$ est strictement décroissante de $3$ à $-1$ : il existe une unique solution, et comme $f(0) = 1 > 0$ et $f(1) = -1 < 0$, elle est dans $[0\,;\,1]$.
- sur $[1\,;\,+\infty[$, $f$ est strictement croissante de $-1$ à $+\infty$ : il existe une unique solution, et comme $f(1) = -1 < 0$ et $f(2) = 8 - 6 + 1 = 3 > 0$, elle est dans $[1\,;\,2]$.
L'unicité sur chaque intervalle vient de la stricte monotonie. Au total, l'équation $f(x) = 0$ admet exactement $3$ solutions réelles.

**Étape 5 — Vérification.**
On a bien un changement de signe sur chacun des trois intervalles : $f(-2) = -1 < 0$, $f(-1) = 3 > 0$ ; $f(0) = 1 > 0$, $f(1) = -1 < 0$ ; $f(1) = -1 < 0$, $f(2) = 3 > 0$. Les trois solutions sont donc distinctes et l'équation en possède bien $3$.

> **Conclusion.** L'équation $f(x) = 0$ admet $\boxed{3}$ solutions réelles.
`,
  "1re-etude-fonctions-ex6": r`
**Étape 1 — Relier la hauteur $h$ au côté $x$ de la base.**
La boîte a une base carrée de côté $x$ et une hauteur $h$, donc son volume est $V = x^2 h$. Comme ce volume vaut $32$ cm³, on a $x^2 h = 32$, d'où
$$h = \frac{32}{x^2} \qquad (x > 0).$$

**Étape 2 — Retrouver l'expression de la surface totale.**
La surface totale est la somme de l'aire de la base carrée et des quatre faces latérales, chacune d'aire $x \times h$ :
$$S(x) = x^2 + 4xh = x^2 + 4x \times \frac{32}{x^2} = x^2 + \frac{128}{x}.$$

**Étape 3 — Dériver et factoriser.**
Sur $]0\,;\,+\infty[$, on dérive :
$$S'(x) = 2x - \frac{128}{x^2} = \frac{2x^3 - 128}{x^2} = \frac{2(x^3 - 64)}{x^2}.$$
Or $64 = 4^3$, donc $x^3 - 64 = (x - 4)(x^2 + 4x + 16)$. Ainsi
$$S'(x) = \frac{2(x - 4)(x^2 + 4x + 16)}{x^2}.$$

**Étape 4 — Déterminer le signe de $S'(x)$ sur $]0\,;\,+\infty[$.**
Le dénominateur $x^2$ est strictement positif. Le trinôme $x^2 + 4x + 16$ a pour discriminant $16 - 64 = -48 < 0$ et un coefficient de $x^2$ positif, donc il est strictement positif pour tout réel $x$. Le facteur $2$ est positif. Le signe de $S'(x)$ est donc celui de $x - 4$ :
- $S'(x) < 0$ pour $0 < x < 4$ ;
- $S'(x) = 0$ pour $x = 4$ ;
- $S'(x) > 0$ pour $x > 4$.

**Étape 5 — Conclure sur le minimum.**
La surface $S$ est décroissante sur $]0\,;\,4]$ et croissante sur $[4\,;\,+\infty[$ : elle admet un minimum en $x = 4$. La hauteur correspondante est $h = \frac{32}{4^2} = 2$ cm, et la surface minimale vaut $S(4) = 16 + \frac{128}{4} = 16 + 32 = 48$ cm². On vérifie que $S(3) = 9 + \frac{128}{3} \approx 51{,}7 > 48$ et $S(5) = 25 + \frac{128}{5} = 50{,}6 > 48$.

> **Conclusion.** La valeur de $x$ qui minimise la surface totale est $\boxed{4}$ (en cm).
`,
  "1re-etude-fonctions-ex7": r`
**Étape 1 — Identifier la fonction et la valeur à calculer.**
La fonction est $f(x) = x^3 - 3x^2$ et on demande la valeur de $f$ pour $x = 2$, c'est-à-dire l'image de $2$. On remplace donc $x$ par $2$ dans l'expression, sans utiliser la dérivée.

**Étape 2 — Effectuer le calcul en respectant les priorités.**
On a
$$f(2) = 2^3 - 3 \times 2^2 = 8 - 3 \times 4 = 8 - 12 = -4.$$
Les puissances sont calculées avant la multiplication, elle-même prioritaire sur la soustraction.

**Étape 3 — Retrouver le rôle de $x = 2$ avec la dérivée.**
La dérivée donnée est $f'(x) = 3x^2 - 6x = 3x(x - 2)$. Elle s'annule en $0$ et en $2$, et son signe est positif à l'extérieur de $[0\,;\,2]$ et négatif à l'intérieur. En $x = 2$, $f'$ passe du signe $-$ au signe $+$ : $f$ admet donc un minimum local en $2$, égal à $f(2) = -4$. C'est cohérent avec le résultat.

**Étape 4 — Vérification.**
On compare avec les valeurs voisines : $f(1) = 1 - 3 = -2$ et $f(3) = 27 - 27 = 0$. On a bien $f(1) > -4$ et $f(3) > -4$, ce qui confirme que $-4$ est la valeur du minimum local en $x = 2$.

> **Conclusion.** La valeur de $f(2)$ est $\boxed{-4}$.
`,
  "1re-etude-fonctions-ex8": r`
**Étape 1 — Vérifier les hypothèses sur l'intervalle $[-1\,;\,2]$.**
La fonction $f$ est continue et strictement croissante sur $\mathbb{R}$, donc en particulier sur l'intervalle $[-1\,;\,2]$. Les images des bornes sont $f(-1) = -2$ et $f(2) = 5$.

**Étape 2 — Montrer l'existence d'une solution avec le théorème des valeurs intermédiaires.**
Le nombre $0$ est compris entre $f(-1) = -2$ et $f(2) = 5$, puisque $-2 \le 0 \le 5$. D'après le théorème des valeurs intermédiaires, une fonction continue sur $[-1\,;\,2]$ prend toutes les valeurs comprises entre ses valeurs aux bornes. Il existe donc au moins un réel $c \in [-1\,;\,2]$ tel que $f(c) = 0$.

**Étape 3 — Montrer l'unicité grâce à la stricte monotonie.**
Supposons que l'équation ait deux solutions distinctes $a < b$ dans $[-1\,;\,2]$. Comme $f$ est strictement croissante sur $\mathbb{R}$, on a $f(a) < f(b)$. Or $f(a) = 0$ et $f(b) = 0$, donc $0 < 0$, ce qui est absurde. La fonction $f$, strictement croissante, ne peut donc prendre la valeur $0$ qu'une seule fois.

**Étape 4 — Récapituler et vérifier.**
Le théorème des valeurs intermédiaires donne l'existence (au moins une solution) et la stricte monotonie donne l'unicité (au plus une solution). En combinant les deux, l'équation admet exactement une solution sur $[-1\,;\,2]$. Attention, le théorème des valeurs intermédiaires seul ne suffit pas à conclure à l'unicité : c'est la stricte monotonie qui l'assure.

> **Conclusion.** L'équation $f(x) = 0$ admet exactement $\boxed{1}$ solution sur $[-1\,;\,2]$.
`,
  "1re-etude-fonctions-ex9": r`
**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
On a $f(x) = x + \frac{4}{x}$. La dérivée de $x$ est $1$ et celle de $\frac{4}{x} = 4 \times \frac{1}{x}$ est $-4 \times \frac{1}{x^2} = -\frac{4}{x^2}$. Donc
$$f'(x) = 1 - \frac{4}{x^2}.$$

**Étape 2 — Réduire au même dénominateur et factoriser.**
$$f'(x) = \frac{x^2 - 4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}.$$

**Étape 3 — Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$.**
Le dénominateur $x^2$ est strictement positif pour $x > 0$. De plus $x + 2 > 2 > 0$ sur cet intervalle. Le signe de $f'(x)$ est donc celui de $x - 2$ :
- $f'(x) < 0$ pour $0 < x < 2$ ;
- $f'(x) = 0$ pour $x = 2$ ;
- $f'(x) > 0$ pour $x > 2$.

**Étape 4 — En déduire les variations et le minimum.**
La fonction $f$ est décroissante sur $]0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. Elle admet donc un minimum en $x = 2$, dont la valeur est
$$f(2) = 2 + \frac{4}{2} = 2 + 2 = 4.$$

**Étape 5 — Vérification.**
On teste des valeurs de part et d'autre de $2$ : $f(1) = 1 + 4 = 5 > 4$ et $f(4) = 4 + 1 = 5 > 4$. Le minimum est bien $4$, atteint en $x = 2$.

> **Conclusion.** La valeur minimale de $f$ sur $]0\,;\,+\infty[$ est $\boxed{4}$.
`,
  "1re-etude-fonctions-ex10": r`
**Étape 1 — Choisir la variable et exprimer le côté parallèle au mur.**
Notons $x > 0$ la longueur de chacun des deux côtés perpendiculaires au mur, en mètres. L'aire du champ rectangulaire vaut $100$ m², donc si $y$ désigne la longueur du côté parallèle au mur, $x \times y = 100$, soit
$$y = \frac{100}{x}.$$

**Étape 2 — Écrire la longueur de clôture.**
Le mur forme le quatrième côté et n'est pas clôturé : seuls les deux côtés perpendiculaires (longueur $x$ chacun) et le côté parallèle (longueur $y$) le sont. Ainsi
$$L(x) = 2x + y = 2x + \frac{100}{x}.$$

**Étape 3 — Dériver et factoriser.**
Sur $]0\,;\,+\infty[$,
$$L'(x) = 2 - \frac{100}{x^2} = \frac{2x^2 - 100}{x^2} = \frac{2(x^2 - 50)}{x^2} = \frac{2(x - 5\sqrt2)(x + 5\sqrt2)}{x^2}.$$
On a utilisé $50 = (5\sqrt2)^2$ car $(5\sqrt2)^2 = 25 \times 2 = 50$.

**Étape 4 — Étudier le signe et les variations.**
Pour $x > 0$, $x^2 > 0$ et $x + 5\sqrt2 > 0$. Le signe de $L'(x)$ est donc celui de $x - 5\sqrt2$ :
- $L'(x) < 0$ pour $0 < x < 5\sqrt2$ ;
- $L'(x) = 0$ pour $x = 5\sqrt2$ ;
- $L'(x) > 0$ pour $x > 5\sqrt2$.
La longueur de clôture $L$ est donc décroissante sur $]0\,;\,5\sqrt2]$ et croissante sur $[5\sqrt2\,;\,+\infty[$ : elle admet un minimum en $x = 5\sqrt2$.

**Étape 5 — Calculer le minimum et arrondir.**
Pour $x = 5\sqrt2$ :
$$L(5\sqrt2) = 2 \times 5\sqrt2 + \frac{100}{5\sqrt2} = 10\sqrt2 + \frac{20}{\sqrt2}.$$
Or $\frac{20}{\sqrt2} = \frac{20\sqrt2}{2} = 10\sqrt2$, donc
$$L(5\sqrt2) = 10\sqrt2 + 10\sqrt2 = 20\sqrt2 \approx 28{,}2843.$$
Le côté parallèle vaut alors $\frac{100}{5\sqrt2} = 10\sqrt2 \approx 14{,}14$ m, et on vérifie $2 \times 7{,}07 + 14{,}14 \approx 28{,}28$ m. Arrondie à $10^{-2}$, la longueur minimale est $28{,}28$ m.

> **Conclusion.** La longueur minimale de clôture est d'environ $\boxed{28{,}28}$ mètres (valeur exacte $20\sqrt2$ m).
`,
  "1re-etude-fonctions-ex11": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = x^3 - 3x + 1$. On a
$$f'(x) = 3x^2 - 3.$$

**Étape 2 — Étudier le signe de la dérivée sur $[-2\,;\,2]$.**
On factorise :
$$f'(x) = 3(x^2 - 1) = 3(x - 1)(x + 1).$$
Le produit s'annule en $-1$ et $1$, et comme $3 > 0$, il est positif à l'extérieur des racines et négatif entre elles. Sur $[-2\,;\,2]$ :
- $f'(x) > 0$ sur $]-2\,;\,-1[$ et sur $]1\,;\,2[$ ;
- $f'(x) < 0$ sur $]-1\,;\,1[$.
Ainsi $f$ est strictement croissante sur $[-2\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,2]$.

**Étape 3 — Calculer les valeurs aux bornes et aux extremums.**
$$f(-2) = (-2)^3 - 3(-2) + 1 = -8 + 6 + 1 = -1,$$
$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3,$$
$$f(1) = 1^3 - 3 \times 1 + 1 = 1 - 3 + 1 = -1,$$
$$f(2) = 2^3 - 3 \times 2 + 1 = 8 - 6 + 1 = 3.$$

**Étape 4 — Appliquer le théorème des valeurs intermédiaires sur chaque intervalle monotone.**
La fonction $f$ est continue et strictement monotone sur chacun des trois intervalles :
- sur $[-2\,;\,-1]$, $f$ croît de $-1$ à $3$ : comme $0$ est compris entre $-1$ et $3$, l'équation $f(x) = 0$ admet une unique solution dans $[-2\,;\,-1]$ ;
- sur $[-1\,;\,1]$, $f$ décroît de $3$ à $-1$ : comme $0$ est compris entre $-1$ et $3$, l'équation admet une unique solution dans $[-1\,;\,1]$ ;
- sur $[1\,;\,2]$, $f$ croît de $-1$ à $3$ : comme $0$ est compris entre $-1$ et $3$, l'équation admet une unique solution dans $[1\,;\,2]$.
L'unicité sur chaque intervalle est assurée par la stricte monotonie.

**Étape 5 — Conclure et vérifier.**
Les trois solutions trouvées sont dans des intervalles disjoints, donc elles sont distinctes. Les changements de signe aux bornes ($f(-2)<0<f(-1)$, $f(-1)>0>f(1)$, $f(1)<0<f(2)$) confirment l'existence. L'équation $f(x) = 0$ admet donc exactement $3$ solutions sur $[-2\,;\,2]$.

> **Conclusion.** L'équation $f(x) = 0$ admet $\boxed{3}$ solutions sur $[-2\,;\,2]$.
`,
  "1re-etude-fonctions-ex12": r`
**Étape 1 — Calculer la dérivée avec la formule du quotient.**
Sur $]-1\,;\,+\infty[$, posons $u = x^2 + 3x + 3$ et $v = x + 1$. Alors $u' = 2x + 3$ et $v' = 1$. Donc
$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{(2x+3)(x+1) - (x^2+3x+3)}{(x+1)^2}.$$

**Étape 2 — Développer et réduire le numérateur.**
On développe : $(2x+3)(x+1) = 2x^2 + 2x + 3x + 3 = 2x^2 + 5x + 3$. Le numérateur devient
$$2x^2 + 5x + 3 - x^2 - 3x - 3 = x^2 + 2x.$$
On factorise par $x$ :
$$f'(x) = \frac{x^2 + 2x}{(x+1)^2} = \frac{x(x+2)}{(x+1)^2}.$$

**Étape 3 — Étudier le signe de $f'(x)$ sur $]-1\,;\,+\infty[$.**
Le dénominateur $(x+1)^2$ est strictement positif pour $x \ne -1$. Pour $x > -1$, on a $x + 2 > 1 > 0$. Le facteur $x+2$ est donc strictement positif et $f'(x)$ a le signe de $x$ :
- si $-1 < x < 0$, alors $f'(x) < 0$ ;
- si $x = 0$, alors $f'(x) = 0$ ;
- si $x > 0$, alors $f'(x) > 0$.

**Étape 4 — En déduire le minimum.**
La fonction $f$ est décroissante sur $]-1\,;\,0]$ et croissante sur $[0\,;\,+\infty[$. Elle admet donc un minimum en $x = 0$, dont la valeur est
$$f(0) = \frac{0^2 + 3 \times 0 + 3}{0 + 1} = 3.$$
On remarquera que quand $x$ tend vers $-1$ par valeurs supérieures, $f(x)$ tend vers $+\infty$, ce qui est compatible avec un minimum global sur l'intervalle.

**Étape 5 — Vérification.**
On contrôle avec des valeurs proches de $0$ : $f(1) = \frac{1+3+3}{2} = \frac72 = 3{,}5 > 3$ et $f\left(-\frac12\right) = \frac{\frac14 - \frac32 + 3}{\frac12} = \frac{1{,}75}{0{,}5} = 3{,}5 > 3$. Le minimum vaut bien $3$.

> **Conclusion.** La valeur minimale de $f$ sur $]-1\,;\,+\infty[$ est $\boxed{3}$.
`,
  "1re-etude-fonctions-ex13": r`
**Question 1 — Exprimer $y$ en fonction de $x$, puis préciser l'intervalle de $x$.**

**Étape 1 — Traduire la longueur de clôture.**
Les trois côtés clôturés sont les deux côtés perpendiculaires au mur, de longueur $x$ chacun, et le côté parallèle au mur, de longueur $y$. La clôture disponible mesure $40$ m, donc
$$2x + y = 40.$$

**Étape 2 — Isoler $y$.**
En retranchant $2x$ aux deux membres :
$$y = 40 - 2x.$$

**Étape 3 — Déterminer l'intervalle des valeurs de $x$.**
Une longueur est strictement positive, donc $x > 0$ et $y > 0$. La condition $y > 0$ donne $40 - 2x > 0$, c'est-à-dire $2x < 40$, soit $x < 20$. Ainsi
$$x \in ]0\,;\,20[.$$
Les bornes sont exclues car $x = 0$ ou $x = 20$ donneraient un côté de longueur nulle.

**Question 2 — Montrer que l'aire vaut $\mathcal{A}(x) = -2x^2 + 40x$.**

**Étape 1 — Écrire l'aire du rectangle.**
L'aire d'un rectangle de dimensions $x$ et $y$ est $\mathcal{A}(x) = x \times y$.

**Étape 2 — Remplacer $y$ et développer.**
En utilisant $y = 40 - 2x$ :
$$\mathcal{A}(x) = x(40 - 2x) = 40x - 2x^2 = -2x^2 + 40x.$$
On retrouve bien l'expression annoncée.

**Question 3 — Montrer que $\mathcal{A}(x) = -2(x - 10)^2 + 200$.**

**Étape 1 — Développer le carré.**
On utilise $(a-b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 10$ :
$$(x - 10)^2 = x^2 - 20x + 100.$$

**Étape 2 — Multiplier par $-2$ et ajouter $200$.**
$$-2(x - 10)^2 + 200 = -2(x^2 - 20x + 100) + 200 = -2x^2 + 40x - 200 + 200 = -2x^2 + 40x.$$
On obtient bien $\mathcal{A}(x)$ : la forme canonique est donc $\mathcal{A}(x) = -2(x - 10)^2 + 200$.

**Question 4 — Quelles dimensions donnent l'aire maximale ? Quelle est cette aire ?**

**Étape 1 — Justifier le maximum avec la forme canonique.**
Pour tout réel $x$, on a $(x - 10)^2 \ge 0$. En multipliant par $-2 < 0$, l'inégalité change de sens :
$$-2(x - 10)^2 \le 0.$$
En ajoutant $200$ :
$$\mathcal{A}(x) = -2(x - 10)^2 + 200 \le 200.$$
Il y a égalité si et seulement si $(x - 10)^2 = 0$, c'est-à-dire $x = 10$.

**Étape 2 — Vérifier la compatibilité avec l'intervalle et calculer $y$.**
La valeur $x = 10$ appartient bien à $]0\,;\,20[$. Alors
$$y = 40 - 2 \times 10 = 20.$$
Le côté perpendiculaire au mur mesure $10$ m, le côté parallèle mesure $20$ m. On vérifie que $2 \times 10 + 20 = 40$ m de clôture et que l'aire vaut $10 \times 20 = 200$ m².

**Étape 3 — Comparer avec une autre valeur.**
Pour $x = 5$, on aurait $y = 30$ et $\mathcal{A}(5) = 5 \times 30 = 150 < 200$ ; pour $x = 15$, $y = 10$ et $\mathcal{A}(15) = 150 < 200$. Le maximum de $200$ m² est donc bien atteint pour $x = 10$ m et $y = 20$ m.

> **Conclusion.** L'aire maximale est $\boxed{200}$ m², atteinte pour $x = 10$ m (côtés perpendiculaires au mur) et $y = 20$ m (côté parallèle au mur).
`,
  "1re-etude-fonctions-ex14": r`
**Question 1 — Montrer que $f'(x) = \frac{(x - 1)^2 - 2}{(x - 1)^2}$ pour tout $x > 1$.**

**Étape 1 — Dériver chacun des deux termes.**
La fonction est $f(x) = x + \frac{2}{x - 1}$ sur $]1\,;\,+\infty[$. La dérivée de $x$ vaut $1$. Pour $\frac{2}{x-1}$, on utilise $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}$ avec $u = x - 1$ et $u' = 1$ :
$$\left(\frac{2}{x-1}\right)' = 2 \times \left(-\frac{1}{(x-1)^2}\right) = -\frac{2}{(x-1)^2}.$$
Donc
$$f'(x) = 1 - \frac{2}{(x-1)^2}.$$

**Étape 2 — Mettre au même dénominateur.**
Pour $x > 1$, on a $x - 1 \ne 0$, donc
$$f'(x) = \frac{(x-1)^2}{(x-1)^2} - \frac{2}{(x-1)^2} = \frac{(x-1)^2 - 2}{(x-1)^2}.$$
C'est l'expression demandée.

**Question 2 — Factoriser $(x - 1)^2 - 2$, puis étudier le signe de $f'(x)$ sur $]1\,;\,+\infty[$.**

**Étape 1 — Reconnaître une différence de deux carrés.**
On écrit $2 = (\sqrt2)^2$ :
$$(x - 1)^2 - 2 = (x - 1)^2 - (\sqrt2)^2 = \big((x-1) - \sqrt2\big)\big((x-1) + \sqrt2\big).$$
Donc
$$f'(x) = \frac{(x - 1 - \sqrt2)(x - 1 + \sqrt2)}{(x - 1)^2}.$$

**Étape 2 — Déterminer le signe de chaque facteur.**
Sur $]1\,;\,+\infty[$, on a $x - 1 > 0$, donc $(x - 1)^2 > 0$ et $x - 1 + \sqrt2 > \sqrt2 > 0$. Le numérateur et le dénominateur sont donc de signes respectifs : celui de $x - 1 - \sqrt2$ divisé par $+$. Ainsi $f'(x)$ a le signe de $x - 1 - \sqrt2$ :
- $f'(x) < 0$ si $1 < x < 1 + \sqrt2$ ;
- $f'(x) = 0$ si $x = 1 + \sqrt2$ ;
- $f'(x) > 0$ si $x > 1 + \sqrt2$.

**Question 3 — Dresser le tableau de variations de $f$ et montrer que $f$ admet un minimum en $x = 1 + \sqrt2$.**

**Étape 1 — Déduire les variations du signe de $f'$.**
La fonction $f$ est strictement décroissante sur $]1\,;\,1 + \sqrt2]$ et strictement croissante sur $[1 + \sqrt2\,;\,+\infty[$.

**Étape 2 — Justifier l'existence du minimum.**
En $x = 1 + \sqrt2$, $f'$ s'annule en passant du signe $-$ au signe $+$ : $f$ admet donc un minimum en $1 + \sqrt2$. De plus, $\lim_{x \to 1^+} f(x) = +\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$, donc ce minimum est global sur $]1\,;\,+\infty[$.

**Question 4 — Calculer la valeur exacte de ce minimum, puis en donner une valeur approchée à $10^{-3}$.**

**Étape 1 — Calculer $f(1+\sqrt2)$.**
$$f(1+\sqrt2) = (1+\sqrt2) + \frac{2}{(1+\sqrt2) - 1} = 1 + \sqrt2 + \frac{2}{\sqrt2}.$$

**Étape 2 — Simplifier $\frac{2}{\sqrt2}$.**
En multipliant numérateur et dénominateur par $\sqrt2$ :
$$\frac{2}{\sqrt2} = \frac{2\sqrt2}{2} = \sqrt2.$$
Le minimum vaut donc
$$f(1+\sqrt2) = 1 + \sqrt2 + \sqrt2 = 1 + 2\sqrt2.$$

**Étape 3 — Donner une valeur approchée à $10^{-3}$.**
On sait que $\sqrt2 \approx 1{,}41421356$, donc
$$1 + 2\sqrt2 \approx 1 + 2 \times 1{,}41421356 = 3{,}82842712.$$
Arrondie à $10^{-3}$, la valeur est $3{,}828$ (la quatrième décimale est $4$, donc on ne relève pas la troisième décimale). On vérifie : $f(2{,}414) \approx 2{,}414 + \frac{2}{1{,}414} \approx 2{,}414 + 1{,}414 = 3{,}828$.

> **Conclusion.** Le minimum de $f$ sur $]1\,;\,+\infty[$ vaut $1 + 2\sqrt2$, soit environ $\boxed{3{,}828}$.
`,
  "1re-etude-fonctions-ex15": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = x^3 - 3x^2$. On dérive terme à terme :
$$f'(x) = 3x^2 - 6x.$$

**Étape 2 — Factoriser et déterminer le signe de $f'$.**
On factorise par $3x$ :
$$f'(x) = 3x(x - 2).$$
Le produit s'annule en $x = 0$ et $x = 2$. Comme $3 > 0$, il est positif à l'extérieur des racines et négatif entre elles :
- $f'(x) > 0$ sur $]-\infty\,;\,0[$ et sur $]2\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]0\,;\,2[$.

**Étape 3 — En déduire les variations de $f$.**
La fonction $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. C'est exactement la description de la proposition A.

**Étape 4 — Éliminer les autres propositions.**
- B décrit les variations opposées (décroissante, croissante, décroissante) : c'est faux, par exemple $f'(1) = 3 - 6 = -3 < 0$ alors que B annonce que $f$ croît sur $[0\,;\,2]$.
- C oublie le changement de signe en $x = 0$ : $f$ n'est pas croissante sur tout $]-\infty\,;\,2]$, car $f(0) = 0$ et $f(1) = 1 - 3 = -2 < 0$.
- D oublie le changement de signe en $x = 2$ : $f$ décroît sur $[0\,;\,2]$, donc elle n'est pas croissante sur $[0\,;\,+\infty[$. Par exemple $f(1) = -2 > f(2) = -4$.

**Étape 5 — Vérification.**
On contrôle les valeurs de $f'$ : $f'(-1) = 3 + 6 = 9 > 0$, $f'(1) = 3 - 6 = -3 < 0$ et $f'(3) = 27 - 18 = 9 > 0$. Le signe de $f'$ confirme bien la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. »
`,
  "1re-etude-fonctions-ex16": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = x^2 - 6x + 5$. Alors
$$f'(x) = 2x - 6.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
On résout $2x - 6 < 0$ : cela donne $2x < 6$, soit $x < 3$. De même, $f'(x) > 0$ équivaut à $x > 3$, et $f'(x) = 0$ pour $x = 3$. Ainsi $f$ est décroissante sur $]-\infty\,;\,3]$ et croissante sur $[3\,;\,+\infty[$.

**Étape 3 — Calculer la valeur du minimum.**
Le minimum est atteint en $x = 3$ et vaut
$$f(3) = 3^2 - 6 \times 3 + 5 = 9 - 18 + 5 = -4.$$

**Étape 4 — Éliminer les autres propositions.**
- A : $-4$ est bien la valeur du minimum.
- B : $3$ est l'abscisse du sommet (la valeur de $x$ qui minimise $f$), et non la valeur minimale elle-même.
- C : $4$ est l'opposé de $-4$ ; de plus $f(x) \ge -4$ pour tout $x$, donc le minimum ne peut pas être $4$. Par exemple $f(4) = 16 - 24 + 5 = -3 \ne 4$.
- D : $5 = f(0)$, mais $f(3) = -4 < 5$, donc $5$ n'est pas le minimum.

**Étape 5 — Vérification par la forme canonique.**
On remarque que $f(x) = (x - 3)^2 - 4$, car $(x-3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5$. Comme $(x-3)^2 \ge 0$, on a $f(x) \ge -4$ avec égalité en $x = 3$ : le minimum est bien $-4$.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».
`,
  "1re-etude-fonctions-ex17": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = -x^2 + 4x + 1$. On obtient
$$f'(x) = -2x + 4.$$

**Étape 2 — Étudier le signe de la dérivée.**
On a $f'(x) > 0 \iff -2x > -4 \iff x < 2$ (on divise par $-2$, ce qui change le sens de l'inégalité). De même $f'(x) < 0 \iff x > 2$, et $f'(x) = 0$ en $x = 2$. La fonction $f$ est donc croissante sur $]-\infty\,;\,2]$ et décroissante sur $[2\,;\,+\infty[$.

**Étape 3 — Calculer le maximum.**
Le maximum est atteint en $x = 2$ et vaut
$$f(2) = -2^2 + 4 \times 2 + 1 = -4 + 8 + 1 = 5.$$

**Étape 4 — Vérification par la forme canonique.**
On peut écrire $f(x) = -(x - 2)^2 + 5$ : en développant, $-(x^2 - 4x + 4) + 5 = -x^2 + 4x - 4 + 5 = -x^2 + 4x + 1$. Comme $(x-2)^2 \ge 0$, on a $-(x-2)^2 \le 0$ et donc $f(x) \le 5$, avec égalité pour $x = 2$. Le maximum vaut bien $5$.

> **Conclusion.** La valeur du maximum de $f$ est $\boxed{5}$.
`,
  "1re-etude-fonctions-ex18": r`
**Étape 1 — Rappeler le théorème du cours.**
Si $f$ est une fonction dérivable sur un intervalle $I$ et si $f'(x) \le 0$ pour tout $x \in I$, alors $f$ est décroissante sur $I$. Le signe de la dérivée donne le sens de variation de la fonction.

**Étape 2 — Interpréter la condition $f'(x) \le 0$.**
Une dérivée négative signifie que la fonction descend lorsque $x$ augmente. La condition $f'(x) \le 0$ autorise aussi $f'(x) = 0$ en certains points : la fonction peut avoir une tangente horizontale ou être constante sur un intervalle, mais elle ne remonte jamais.

**Étape 3 — Distinguer décroissante et strictement décroissante.**
Le mot « strictement » n'est pas demandé. Pour une fonction constante, par exemple $f(x) = 3$ sur $I$, on a $f'(x) = 0 \le 0$ pour tout $x$ et $f$ est décroissante (au sens large) sur $I$, mais pas strictement décroissante. En revanche, si $f'(x) < 0$ pour tout $x$, alors $f$ est strictement décroissante. Ici l'inégalité est large, donc le mot attendu est « décroissante ».

**Étape 4 — Vérification.**
À l'inverse, une fonction croissante a une dérivée positive ou nulle ; le signe $f' \le 0$ oriente donc bien vers la décroissance. Le mot à compléter est « décroissante ».

> **Conclusion.** La fonction $f$ est **décroissante** sur $I$ : le mot attendu est « décroissante ».
`,
  "1re-etude-fonctions-ex19": r`
**Étape 1 — Exprimer $y$ en fonction de $x$.**
Le périmètre du rectangle est $2(x + y) = 24$, donc en divisant par $2$ :
$$x + y = 12 \iff y = 12 - x.$$
Comme les longueurs sont strictement positives, $x > 0$ et $y = 12 - x > 0$, soit $x < 12$ : on a bien $0 < x < 12$.

**Étape 2 — Écrire l'aire en fonction de $x$.**
L'aire du rectangle est le produit de sa largeur et de sa longueur :
$$A(x) = x \times y = x(12 - x) = 12x - x^2.$$

**Étape 3 — Dériver et étudier le signe de $A'$.**
On dérive sur $]0\,;\,12[$ :
$$A'(x) = 12 - 2x = 2(6 - x).$$
Ainsi $A'(x) > 0$ pour $x < 6$, $A'(x) = 0$ pour $x = 6$ et $A'(x) < 0$ pour $x > 6$. La fonction $A$ est donc croissante sur $]0\,;\,6]$ et décroissante sur $[6\,;\,12[$.

**Étape 4 — Déterminer l'aire maximale.**
Le maximum est atteint en $x = 6$ ; alors $y = 12 - 6 = 6$ et le rectangle est un carré. L'aire maximale vaut
$$A(6) = 6 \times 6 = 36.$$

**Étape 5 — Vérification.**
Pour $x = 5$, $y = 7$ et $A(5) = 35 < 36$ ; pour $x = 7$, $y = 5$ et $A(7) = 35 < 36$. On peut aussi écrire $A(x) = 36 - (x - 6)^2 \le 36$, ce qui confirme le maximum $36$ atteint en $x = 6$.

> **Conclusion.** L'aire maximale du rectangle est $\boxed{36}$ cm².
`,
  "1re-etude-fonctions-ex20": r`
**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
On a $f(x) = x^2 + \frac{2}{x}$. La dérivée de $x^2$ est $2x$ et celle de $\frac{2}{x}$ est $-\frac{2}{x^2}$. Donc
$$f'(x) = 2x - \frac{2}{x^2}.$$

**Étape 2 — Réduire au même dénominateur et factoriser.**
$$f'(x) = \frac{2x^3 - 2}{x^2} = \frac{2(x^3 - 1)}{x^2}.$$
On reconnaît une identité remarquable : $x^3 - 1 = (x - 1)(x^2 + x + 1)$. Ainsi
$$f'(x) = \frac{2(x - 1)(x^2 + x + 1)}{x^2}.$$

**Étape 3 — Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$.**
Pour $x > 0$, le dénominateur $x^2$ est strictement positif, le facteur $2$ aussi. Le trinôme $x^2 + x + 1$ a pour discriminant $1 - 4 = -3 < 0$ et un coefficient de $x^2$ positif : il est donc strictement positif pour tout réel $x$. Le signe de $f'(x)$ est donc celui de $x - 1$ :
- $f'(x) < 0$ pour $0 < x < 1$ ;
- $f'(x) = 0$ pour $x = 1$ ;
- $f'(x) > 0$ pour $x > 1$.

**Étape 4 — Variations et minimum.**
La fonction $f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Le minimum est atteint en $x = 1$ et vaut
$$f(1) = 1^2 + \frac{2}{1} = 1 + 2 = 3.$$

**Étape 5 — Vérification.**
On contrôle : $f\left(\frac12\right) = \frac14 + 4 = 4{,}25 > 3$ et $f(2) = 4 + 1 = 5 > 3$. Le minimum est bien $3$.

> **Conclusion.** La valeur du minimum de $f$ sur $]0\,;\,+\infty[$ est $\boxed{3}$.
`,
  "1re-etude-fonctions-ex21": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = x^3 + 3x^2 - 9x + 1$. On obtient
$$f'(x) = 3x^2 + 6x - 9.$$

**Étape 2 — Factoriser la dérivée.**
On factorise par $3$ :
$$f'(x) = 3(x^2 + 2x - 3).$$
Le trinôme $x^2 + 2x - 3$ a pour racines $1$ et $-3$ (somme $-2$, produit $-3$), donc
$$f'(x) = 3(x - 1)(x + 3).$$

**Étape 3 — Signe et tableau de variations.**
Comme $3 > 0$, $f'(x)$ est positif à l'extérieur des racines $-3$ et $1$, négatif entre elles :
- $f'(x) > 0$ sur $]-\infty\,;\,-3[$ et sur $]1\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]-3\,;\,1[$.
La fonction $f$ est donc croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 4 — Calculer les valeurs remarquables et les limites.**
$$f(-3) = (-3)^3 + 3(-3)^2 - 9(-3) + 1 = -27 + 27 + 27 + 1 = 28,$$
$$f(1) = 1^3 + 3 \times 1^2 - 9 \times 1 + 1 = 1 + 3 - 9 + 1 = -4.$$
Le terme $x^3$ domine quand $x$ tend vers l'infini, donc $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

**Étape 5 — Appliquer le théorème des valeurs intermédiaires.**
La fonction $f$ est continue et strictement monotone sur chacun des trois intervalles :
- sur $]-\infty\,;\,-3]$, $f$ est strictement croissante et ses valeurs vont de $-\infty$ à $f(-3) = 28$. Comme $0$ est compris entre ces valeurs, il existe une unique solution dans $]-\infty\,;\,-3]$. On peut préciser avec $f(-5) = -125 + 75 + 45 + 1 = -4 < 0$ et $f(-4) = -64 + 48 + 36 + 1 = 21 > 0$ : elle est dans $[-5\,;\,-4]$.
- sur $[-3\,;\,1]$, $f$ décroît strictement de $28$ à $-4$ ; comme $0$ est entre ces deux valeurs, il existe une unique solution dans $[-3\,;\,1]$. On a $f(0) = 1 > 0$ et $f\left(\frac12\right) = \frac18 + \frac34 - \frac92 + 1 = -2{,}625 < 0$ : elle est dans $\left[0\,;\,\frac12\right]$.
- sur $[1\,;\,+\infty[$, $f$ croît strictement de $-4$ à $+\infty$ ; il existe une unique solution dans $[1\,;\,+\infty[$, et comme $f(2) = 8 + 12 - 18 + 1 = 3 > 0$, elle est dans $[1\,;\,2]$.

**Étape 6 — Conclure et vérifier.**
Les trois solutions appartiennent à des intervalles disjoints, donc elles sont distinctes. L'équation $f(x) = 0$ admet exactement $3$ solutions réelles. Les changements de signe ($f(-5)<0<f(-4)$, $f(0)>0>f\left(\frac12\right)$, $f(1)<0<f(2)$) confirment l'existence de ces trois solutions.

> **Conclusion.** L'équation $f(x) = 0$ admet $\boxed{3}$ solutions réelles.
`,
  "1re-etude-fonctions-ex22": r`
**Étape 1 — Rappeler les liens entre dérivée et variations.**
Pour une fonction $f$ dérivable sur un intervalle $I$ :
- si $f$ est croissante sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$ ;
- si $f'(x) \ge 0$ pour tout $x \in I$, alors $f$ est croissante sur $I$ (mais pas nécessairement strictement) ;
- si $f'(x) < 0$ pour tout $x \in I$, alors $f$ est strictement décroissante sur $I$ (théorème des accroissements finis).

**Étape 2 — Examiner les affirmations A et B.**
- A est vraie : c'est la première propriété rappelée. Une fonction croissante et dérivable a une dérivée positive ou nulle en tout point.
- B est fausse : l'annulation de la dérivée est une condition nécessaire pour un extremum local d'une fonction dérivable, mais pas suffisante. Contre-exemple : $f(x) = x^3$ a pour dérivée $f'(x) = 3x^2$, qui s'annule en $0$, mais $f$ est strictement croissante sur $\mathbb{R}$ et n'admet aucun extremum en $0$.

**Étape 3 — Examiner les affirmations C et D.**
- C est vraie : si $f'$ s'annule en $a$ en changeant de signe de $+$ à $-$, alors $f$ est croissante juste avant $a$ et décroissante juste après $a$ ; $f(a)$ est donc un maximum local.
- D est vraie : si $f'(x) < 0$ pour tout $x \in I$, alors pour tous $a < b$ dans $I$, on a $f(b) - f(a) < 0$, donc $f(a) > f(b)$ : $f$ est strictement décroissante sur $I$.

**Étape 4 — Examiner l'affirmation E.**
- E est fausse : $f'(x) \ge 0$ n'entraîne pas la stricte croissance, car la dérivée peut être nulle sur tout un intervalle. Contre-exemple : la fonction constante $f(x) = 2$ vérifie $f'(x) = 0 \ge 0$ pour tout $x \in \mathbb{R}$, mais elle n'est pas strictement croissante (elle est constante). Pour garantir la stricte croissance, il faut $f'(x) > 0$ sauf éventuellement en des points isolés.

**Étape 5 — Récapituler.**
Les affirmations vraies sont A, C et D. Les affirmations B et E sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. », la proposition C : « Si $f'$ s'annule en $a$ en changeant de signe de $+$ à $-$, alors $f$ admet un maximum local en $a$. » et la proposition D : « Si $f'(x)<0$ pour tout $x\in I$, alors $f$ est strictement décroissante sur $I$. »
`,
  "1re-etude-fonctions-ex23": r`
**Étape 1 — Rappeler les formules de dérivation.**
Pour tout entier naturel $n$ et tout réel $a$, la dérivée de $ax^n$ est $anx^{n-1}$. En particulier, la dérivée de $x$ est $1$ et celle d'une constante est $0$.

**Étape 2 — Dériver chacun des quatre termes.**
- la dérivée de $2x^3$ est $2 \times 3x^2 = 6x^2$ ;
- la dérivée de $-9x^2$ est $-9 \times 2x = -18x$ ;
- la dérivée de $12x$ est $12$ ;
- la dérivée de la constante $-5$ est $0$.

**Étape 3 — Additionner et simplifier.**
La dérivée d'une somme est la somme des dérivées, donc
$$f'(x) = 6x^2 - 18x + 12 + 0 = 6x^2 - 18x + 12.$$

**Étape 4 — Vérification par factorisation.**
On peut contrôler l'expression en factorisant : $6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2)$. En développant, on retrouve bien $6x^2 - 18x + 12$. Cette forme indique aussi que $f'$ s'annule en $x = 1$ et $x = 2$.

> **Conclusion.** L'expression développée de la dérivée est $\boxed{6x^2 - 18x + 12}$.
`,
  "1re-etude-fonctions-ex24": r`
**Étape 1 — Identifier les hypothèses de l'énoncé.**
On sait que $f$ est continue sur $[a\,;\,b]$ et que le réel $k$ est compris entre $f(a)$ et $f(b)$. Ces hypothèses sont exactement celles du théorème des valeurs intermédiaires.

**Étape 2 — Énoncer le théorème des valeurs intermédiaires.**
Si $f$ est continue sur un intervalle $[a\,;\,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet au moins une solution $c$ dans $[a\,;\,b]$. Autrement dit, une fonction continue sur un intervalle prend toutes les valeurs comprises entre les images des extrémités.

**Étape 3 — Préciser le nom demandé et la question de l'unicité.**
Le théorème qui assure l'existence d'une solution est donc le théorème des valeurs intermédiaires, souvent abrégé TVI. Attention : ce théorème donne seulement l'existence. Pour obtenir l'unicité de la solution, il faut ajouter l'hypothèse que $f$ est strictement monotone sur $[a\,;\,b]$.

**Étape 4 — Écarter les confusions.**
Le théorème de la bijection (ou de la stricte monotonie) permet d'affirmer l'existence et l'unicité d'une solution, mais il suppose la stricte monotonie, qui n'est pas dans l'énoncé. Le théorème de Rolle ou celui des accroissements finis ne concernent pas l'existence d'une solution à $f(x) = k$.

> **Conclusion.** Le théorème permettant d'affirmer l'existence d'une solution est le théorème des valeurs intermédiaires.
`,
  "1re-etude-fonctions-ex25": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = x + \frac{1}{x}$ définie sur $]0\,;\,+\infty[$. On a
$$f'(x) = 1 - \frac{1}{x^2}.$$

**Étape 2 — Réduire au même dénominateur et factoriser.**
$$f'(x) = \frac{x^2 - 1}{x^2} = \frac{(x - 1)(x + 1)}{x^2}.$$

**Étape 3 — Étudier le signe de $f'(x)$ sur $]0\,;\,+\infty[$.**
Pour $x > 0$, le dénominateur $x^2$ est strictement positif et $x + 1 > 1 > 0$. Le signe de $f'(x)$ est donc celui de $x - 1$ :
- si $0 < x < 1$, alors $f'(x) < 0$ et $f$ est strictement décroissante ;
- si $x = 1$, alors $f'(x) = 0$ ;
- si $x > 1$, alors $f'(x) > 0$ et $f$ est strictement croissante.

**Étape 4 — Conclure sur les variations et l'extremum.**
La fonction $f$ est strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$. Elle admet donc un minimum local (et global) en $x = 1$, égal à $f(1) = 1 + 1 = 2$. Il s'agit d'un minimum, pas d'un maximum. La proposition A est donc vraie.

**Étape 5 — Éliminer les autres propositions.**
- B échange les deux sens de variation : elle est fausse.
- C affirme que $f$ est strictement croissante sur tout $]0\,;\,+\infty[$ : c'est faux puisque $f$ décroît sur $]0\,;\,1]$.
- D affirme un maximum local en $x = 1$ : c'est faux, il s'agit d'un minimum.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$. »
`,
  "1re-etude-fonctions-ex26": r`
**Étape 1 — Développer l'expression du coût moyen.**
Pour $x \in [1\,;\,30]$, on a $x > 0$, donc
$$C_m(x) = \frac{C(x)}{x} = \frac{x^3 - 4x^2 + 80x + 150}{x} = x^2 - 4x + 80 + \frac{150}{x}.$$

**Étape 2 — Calculer la dérivée.**
On dérive terme à terme sur $[1\,;\,30]$ :
$$C_m'(x) = 2x - 4 - \frac{150}{x^2}.$$

**Étape 3 — Réduire et factoriser.**
En mettant au dénominateur $x^2$ :
$$C_m'(x) = \frac{2x^3 - 4x^2 - 150}{x^2} = \frac{2(x^3 - 2x^2 - 75)}{x^2}.$$
On teste $x = 5$ : $5^3 - 2 \times 5^2 - 75 = 125 - 50 - 75 = 0$, donc $5$ est racine du polynôme. La division par $x - 5$ donne
$$x^3 - 2x^2 - 75 = (x - 5)(x^2 + 3x + 15).$$
On vérifie en développant : $(x-5)(x^2+3x+15) = x^3 + 3x^2 + 15x - 5x^2 - 15x - 75 = x^3 - 2x^2 - 75$. Ainsi
$$C_m'(x) = \frac{2(x - 5)(x^2 + 3x + 15)}{x^2}.$$

**Étape 4 — Déterminer le signe de $C_m'(x)$ sur $[1\,;\,30]$.**
Le dénominateur $x^2$ est strictement positif sur $[1\,;\,30]$. Le trinôme $x^2 + 3x + 15$ a pour discriminant $3^2 - 4 \times 1 \times 15 = 9 - 60 = -51 < 0$ et un coefficient de $x^2$ positif : il est donc strictement positif pour tout réel $x$. Le facteur $2$ est positif. Le signe de $C_m'(x)$ est donc celui de $x - 5$ :
- $C_m'(x) < 0$ pour $x \in [1\,;\,5[$ ;
- $C_m'(x) = 0$ pour $x = 5$ ;
- $C_m'(x) > 0$ pour $x \in ]5\,;\,30]$.

**Étape 5 — En déduire le coût moyen minimal.**
Le coût moyen $C_m$ est décroissant sur $[1\,;\,5]$ et croissant sur $[5\,;\,30]$. Il est donc minimal pour $x = 5$ pièces. La valeur de ce minimum est
$$C_m(5) = 5^2 - 4 \times 5 + 80 + \frac{150}{5} = 25 - 20 + 80 + 30 = 115.$$

**Étape 6 — Vérification.**
On calcule directement le coût total pour $5$ pièces : $C(5) = 5^3 - 4 \times 5^2 + 80 \times 5 + 150 = 125 - 100 + 400 + 150 = 575$. Et $C_m(5) = \frac{575}{5} = 115$. Aux bornes, $C_m(1) = 1 - 4 + 80 + 150 = 227$ et $C_m(30) = 900 - 120 + 80 + 5 = 865$, bien supérieurs à $115$.

> **Conclusion.** Le coût moyen minimal est de $\boxed{115}$ euros (atteint pour $x = 5$ pièces).
`,
  "1re-etude-fonctions-ex27": r`
**Étape 1 — Identifier les dimensions de la boîte.**
On découpe un carré de côté $x$ à chaque coin de la plaque de côté $12$ cm, puis on replie les bords. La base carrée de la boîte a pour côté $12 - 2x$ et la hauteur de la boîte est $x$. La condition $0 < x < 6$ assure que le côté de la base est strictement positif.

**Étape 2 — Exprimer le volume.**
Le volume d'un prisme droit à base carrée est l'aire de la base multipliée par la hauteur :
$$V(x) = x(12 - 2x)^2, \qquad 0 < x < 6.$$

**Étape 3 — Développer pour préparer la dérivation.**
On développe le carré : $(12 - 2x)^2 = 12^2 - 2 \times 12 \times 2x + (2x)^2 = 144 - 48x + 4x^2$. Donc
$$V(x) = x(144 - 48x + 4x^2) = 4x^3 - 48x^2 + 144x.$$

**Étape 4 — Dériver et factoriser.**
On dérive terme à terme :
$$V'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12).$$
Or $x^2 - 8x + 12 = (x - 2)(x - 6)$ (racines $2$ et $6$, somme $8$, produit $12$), donc
$$V'(x) = 12(x - 2)(x - 6).$$

**Étape 5 — Étudier le signe de $V'(x)$ sur $]0\,;\,6[$.**
Sur $]0\,;\,6[$, on a $12 > 0$ et $x - 6 < 0$. Le produit $V'(x)$ est donc du signe opposé à celui de $x - 2$ :
- si $0 < x < 2$, alors $x - 2 < 0$ et $V'(x) > 0$ ;
- si $x = 2$, alors $V'(x) = 0$ ;
- si $2 < x < 6$, alors $x - 2 > 0$ et $V'(x) < 0$.
Le volume est donc croissant sur $]0\,;\,2]$ et décroissant sur $[2\,;\,6[$.

**Étape 6 — Calculer le volume maximal.**
Le volume est maximal pour $x = 2$ cm. Ce maximum vaut
$$V(2) = 2(12 - 2 \times 2)^2 = 2 \times 8^2 = 2 \times 64 = 128.$$
On vérifie les dimensions : la base est un carré de côté $8$ cm, la hauteur vaut $2$ cm et le volume est $8 \times 8 \times 2 = 128$ cm³.

> **Conclusion.** Le volume maximal de la boîte est $\boxed{128}$ cm³ (atteint pour $x = 2$ cm).
`,
  "1re-etude-fonctions-ex28": r`
**Étape 1 — Dériver la fonction.**
Soit $f(x) = x^3 - 6x^2 + 9x + 1$. On obtient
$$f'(x) = 3x^2 - 12x + 9.$$

**Étape 2 — Factoriser et déterminer le signe de $f'(x)$.**
On factorise par $3$ :
$$f'(x) = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3).$$
Comme $3 > 0$, $f'(x)$ est positif à l'extérieur des racines $1$ et $3$, et négatif entre elles :
- $f'(x) > 0$ sur $]-\infty\,;\,1[$ et sur $]3\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]1\,;\,3[$.

**Étape 3 — Dresser le tableau de variations.**
La fonction $f$ est strictement croissante sur $]-\infty\,;\,1]$, strictement décroissante sur $[1\,;\,3]$ et strictement croissante sur $[3\,;\,+\infty[$. Les valeurs aux extremums sont
$$f(1) = 1^3 - 6 \times 1^2 + 9 \times 1 + 1 = 1 - 6 + 9 + 1 = 5,$$
$$f(3) = 3^3 - 6 \times 3^2 + 9 \times 3 + 1 = 27 - 54 + 27 + 1 = 1.$$
Ainsi $f$ admet un maximum local égal à $5$ en $x = 1$ et un minimum local égal à $1$ en $x = 3$.

**Étape 4 — Analyser chaque affirmation.**
- A : vraie. Sur $]-\infty\,;\,1[$, $f'(x) > 0$, donc $f$ est strictement croissante sur $]-\infty\,;\,1]$.
- B : vraie. En $x = 1$, $f'$ s'annule en passant du signe $+$ au signe $-$ : $f$ admet un maximum local en $1$, égal à $f(1) = 5$.
- C : fausse. Sur $]1\,;\,3[$, $f'(x) < 0$, donc $f$ est strictement décroissante sur $[1\,;\,3]$, et non croissante.
- D : fausse. La valeur $1$ en $x = 3$ est un minimum local, pas un minimum global. En effet, quand $x$ tend vers $-\infty$, $f(x)$ tend vers $-\infty$ (le terme $x^3$ domine) ; par exemple $f(-1) = -1 - 6 - 9 + 1 = -15 < 1$. Donc $f$ n'est pas minorée sur $\mathbb{R}$.
- E : vraie. Sur $]1\,;\,3[$, on a $3 > 0$, $x - 1 > 0$ et $x - 3 < 0$, donc $f'(x) < 0$ strictement.

**Étape 5 — Récapituler.**
Les affirmations vraies sont A, B et E ; les affirmations C et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est strictement croissante sur $]-\infty\,;\,1]$. », la proposition B : « $f$ admet un maximum local égal à $5$ en $x=1$. » et la proposition E : « $f'(x)$ est strictement négatif sur $]1\,;\,3[$. »
`,
  "1re-etude-fonctions-ex29": r`
**Étape 1 — Dériver la fonction paramétrée.**
Pour tout réel $a$, $f_a(x) = x^3 - 3x^2 + ax + 1$ donne
$$f_a'(x) = 3x^2 - 6x + a.$$

**Étape 2 — Utiliser la condition nécessaire.**
Si $f_a$ admet un extremum local en $x = -1$, alors $f_a'(-1) = 0$ (la fonction est un polynôme, donc dérivable). Or
$$f_a'(-1) = 3 \times (-1)^2 - 6 \times (-1) + a = 3 + 6 + a = 9 + a.$$
Ainsi $9 + a = 0$, soit $a = -9$.

**Étape 3 — Vérifier que $a = -9$ convient.**
Pour $a = -9$ :
$$f_{-9}'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x - 3)(x + 1).$$
Le produit s'annule en $-1$ et en $3$. Comme $3 > 0$, il est positif à l'extérieur des racines et négatif entre elles : $f_{-9}'(x) > 0$ pour $x < -1$ et $f_{-9}'(x) < 0$ pour $-1 < x < 3$. En $x = -1$, la dérivée passe donc du signe $+$ au signe $-$ : $f_{-9}$ admet bien un maximum local en $-1$.

**Étape 4 — Éliminer les autres propositions.**
- A : $a = -9$ est la valeur trouvée.
- B : $a = 9$ donne $f_a'(-1) = 9 + 9 = 18 \ne 0$, donc pas d'extremum en $-1$.
- C : $a = -3$ donne $f_a'(-1) = 9 - 3 = 6 \ne 0$, donc pas d'extremum en $-1$.
- D : $a = 3$ donne $f_a'(-1) = 9 + 3 = 12 \ne 0$, donc pas d'extremum en $-1$.

**Étape 5 — Vérification numérique.**
Avec $a = -9$, on a $f_{-9}'(-2) = 3(-2 - 3)(-2 + 1) = 3 \times (-5) \times (-1) = 15 > 0$ et $f_{-9}'(0) = 3(-3)(1) = -9 < 0$. Le changement de signe en $-1$ est confirmé.

> **Conclusion.** La bonne réponse est la proposition A : « $a=-9$ ».
`,
};
