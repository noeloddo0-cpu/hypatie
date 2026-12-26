const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-exponentielle` (Fonction exponentielle).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-exponentielle-ex1": r`
**Étape 1 — Identifier la règle de calcul à utiliser.**
Le produit fait intervenir deux puissances de la même base $e$. Pour tous réels $a$ et $b$, la propriété fondamentale de l'exponentielle donne
$$e^a \times e^b = e^{a+b}.$$
Ici, $a = 2x$ et $b = -x$.

**Étape 2 — Additionner les exposants.**
On remplace dans la formule :
$$e^{2x} \times e^{-x} = e^{2x + (-x)} = e^{2x - x} = e^{x}.$$
L'exposant se réduit bien à $x$ : le terme $2x$ diminué de $x$ donne $x$. On peut aussi écrire le résultat avec la notation $\operatorname{exp}$ : $e^x = \operatorname{exp}(x)$.

**Étape 3 — Vérification sur des valeurs.**
Pour $x = 0$ : $e^{0} \times e^{0} = 1 \times 1 = 1 = e^0$. Pour $x = 1$ : $e^{2} \times e^{-1} = e^{2-1} = e = e^1$. Pour $x = -1$ : $e^{-2} \times e^{1} = e^{-1}$. La simplification est cohérente dans tous les cas.

> **Conclusion.** Pour tout réel $x$, $e^{2x} \times e^{-x} = e^x = \operatorname{exp}(x)$, soit $\boxed{\operatorname{exp}(x)}$.
`,
  "tle-exponentielle-ex2": r`
**Étape 1 — Rappeler la propriété d'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : deux réels distincts ont des exponentielles distinctes. Autrement dit, pour tous réels $A$ et $B$,
$$e^A = e^B \iff A = B.$$

**Étape 2 — Égaler les exposants.**
En appliquant cette équivalence avec $A = 2x + 1$ et $B = 3$, l'équation $e^{2x+1} = e^3$ devient
$$2x + 1 = 3.$$

**Étape 3 — Résoudre l'équation du premier degré.**
On retranche $1$ aux deux membres : $2x = 3 - 1 = 2$. Puis on divise par $2$ :
$$x = \frac{2}{2} = 1.$$

**Étape 4 — Vérification.**
Pour $x = 1$, l'exposant vaut $2 \times 1 + 1 = 3$, donc $e^{2x+1} = e^3$ : l'égalité est bien satisfaite. L'équation admet une unique solution.

> **Conclusion.** L'équation $e^{2x+1} = e^3$ a pour solution $x = \boxed{1}$.
`,
  "tle-exponentielle-ex3": r`
**Étape 1 — Repérer la forme indéterminée.**
Quand $x$ tend vers $-\infty$, on a $x \to -\infty$ et $e^x \to 0$ (car $e^{-t} \to 0$ lorsque $t \to +\infty$). Le produit $x e^x$ se présente donc sous la forme indéterminée « $-\infty \times 0$ ».

**Étape 2 — Effectuer un changement de variable.**
Posons $t = -x$. Alors $t \to +\infty$ et $x = -t$, donc
$$x e^x = -t\,e^{-t} = -\frac{t}{e^t}.$$
Or, par le théorème des croissances comparées, $\lim_{t\to+\infty} \frac{e^t}{t} = +\infty$, donc son inverse vérifie
$$\lim_{t\to+\infty} \frac{t}{e^t} = 0.$$
On en déduit $\lim_{x\to-\infty} x e^x = -0 = 0$.

**Étape 3 — Préciser le signe et vérifier.**
Pour $x < 0$, on a $e^x > 0$ donc $x e^x < 0$ : la limite est un $0$ approché par valeurs négatives. Par exemple, pour $x = -10$, $x e^x = -10\,e^{-10} \approx -0{,}00045$, ce qui est bien proche de $0$.

> **Conclusion.** Par croissances comparées, $\lim_{x\to-\infty} x e^x = \boxed{0}$.
`,
  "tle-exponentielle-ex4": r`
**Étape 1 — Effectuer le changement de variable.**
On remarque que $e^{2x} = (e^x)^2$. Posons $X = e^x$. Comme l'exponentielle est strictement positive sur $\mathbb{R}$, on a $X > 0$. L'équation $e^{2x} - 3e^x + 2 = 0$ s'écrit alors
$$X^2 - 3X + 2 = 0.$$

**Étape 2 — Résoudre l'équation du second degré.**
Le discriminant vaut
$$\Delta = (-3)^2 - 4 \times 1 \times 2 = 9 - 8 = 1 > 0.$$
L'équation admet donc deux racines réelles :
$$X_1 = \frac{3 - 1}{2} = 1 \qquad\text{et}\qquad X_2 = \frac{3 + 1}{2} = 2.$$
On vérifie la factorisation : $(X - 1)(X - 2) = X^2 - 3X + 2$. Les deux valeurs $1$ et $2$ sont strictement positives, donc toutes deux acceptables pour $X = e^x$.

**Étape 3 — Revenir à l'inconnue $x$.**
- $e^x = 1 \iff x = \ln 1 = 0$ (car $e^0 = 1$).
- $e^x = 2 \iff x = \ln 2$.

L'équation admet donc deux solutions : $0$ et $\ln 2$.

**Étape 4 — Comparer les solutions et conclure.**
Comme $2 > 1$ et que la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, on a $\ln 2 > \ln 1 = 0$. La plus grande solution est donc $\ln 2$, qui vaut environ $0{,}693\,147$.

> **Conclusion.** La plus grande solution est $\boxed{\ln 2 \approx 0{,}693}$ (soit $x = \ln 2$).
`,
  "tle-exponentielle-ex5": r`
**Étape 1 — Identifier les fonctions à dériver.**
La fonction $f(x) = (x+1)e^x$ est le produit de $u(x) = x + 1$ et de $v(x) = e^x$. Ces deux fonctions sont dérivables sur $\mathbb{R}$, avec
$$u'(x) = 1 \qquad\text{et}\qquad v'(x) = e^x.$$

**Étape 2 — Appliquer la formule de dérivation d'un produit.**
Pour tout réel $x$, $(uv)' = u'v + uv'$, donc
$$f'(x) = 1 \times e^x + (x+1) \times e^x = \big(1 + (x+1)\big)e^x = (x+2)e^x.$$
C'est exactement l'expression de la proposition B.

**Étape 3 — Vérification sur une valeur.**
En $x = 0$ : $f(0) = (0+1)e^0 = 1$, et la formule donne $f'(0) = (0+2)e^0 = 2$. Directement, $f'(0) = 1 \times 1 + 1 \times 1 = 2$. En $x = 1$ : la formule donne $f'(1) = 3e$, et le calcul direct $1 \times e + 2 \times e = 3e$. Les deux méthodes concordent.

**Étape 4 — Éliminer les autres propositions.**
- A : $e^x$ n'est que le premier terme $u'v$ ; le terme $uv' = (x+1)e^x$ a été oublié.
- C : $(x+1)e^x$ est $f(x)$ elle-même, pas sa dérivée.
- D : $xe^x$ est la dérivée de $x e^x$, car $(xe^x)' = e^x + xe^x = (x+1)e^x$.

> **Conclusion.** La bonne réponse est la proposition B : « $(x+2)e^x$ ».
`,
  "tle-exponentielle-ex6": r`
**Étape 1 — Traduire la situation par une équation.**
La population est $P(t) = 200\,e^{0{,}05t}$ (en milliers d'individus, $t$ en années). À l'instant $t = 0$, $P(0) = 200\,e^0 = 200$, soit $200$ milliers d'individus. La population double lorsqu'elle atteint $400$ milliers, c'est-à-dire lorsque
$$200\,e^{0{,}05t} = 400.$$

**Étape 2 — Isoler l'exponentielle.**
On divise les deux membres par $200 > 0$ :
$$e^{0{,}05t} = \frac{400}{200} = 2.$$

**Étape 3 — Passer au logarithme.**
La fonction $\ln$ est la réciproque de l'exponentielle : pour tous réels $a$ et $b$, $e^a = e^b \iff a = b$. En remarquant que $2 = e^{\ln 2}$, on obtient
$$0{,}05t = \ln 2 \iff t = \frac{\ln 2}{0{,}05} = 20\ln 2.$$
Numériquement, $\ln 2 \approx 0{,}693\,147$, donc
$$t \approx 20 \times 0{,}693\,147 \approx 13{,}862\,9.$$

**Étape 4 — Arrondir à l'unité et vérifier.**
À $10^{-1}$ près, $t \approx 13{,}9$, donc l'arrondi à l'unité est $14$. Vérification : $P(13) = 200\,e^{0{,}65} \approx 383 < 400$ et $P(14) = 200\,e^{0{,}7} \approx 403 \ge 400$. C'est bien au bout de $14$ années que la population a au moins doublé.

> **Conclusion.** La population double au bout d'environ $\boxed{14}$ années.
`,
  "tle-exponentielle-ex7": r`
**Étape 1 — Simplifier le numérateur.**
Pour tous réels $a$ et $b$, $e^a \times e^b = e^{a+b}$. Ici,
$$e^3 \times e^{-5} = e^{3 + (-5)} = e^{-2}.$$

**Étape 2 — Simplifier le quotient.**
Pour tous réels $a$ et $b$, $\frac{e^a}{e^b} = e^{a-b}$. En prenant $a = -2$ et $b = -4$ :
$$\frac{e^3 \times e^{-5}}{e^{-4}} = \frac{e^{-2}}{e^{-4}} = e^{-2 - (-4)} = e^{-2+4} = e^2.$$

**Étape 3 — Donner la valeur décimale.**
On sait que $e^2 \approx 7{,}389\,056$. Arrondie à $10^{-3}$, la valeur est donc $7{,}389$.

**Étape 4 — Vérification par une autre méthode.**
Diviser par $e^{-4}$ revient à multiplier par $e^4$. Ainsi
$$\frac{e^3 \times e^{-5}}{e^{-4}} = e^3 \times e^{-5} \times e^4 = e^{3-5+4} = e^2,$$
ce qui confirme le résultat. La valeur exacte est $e^2$ et sa valeur décimale arrondie à $10^{-3}$ est $7{,}389$.

> **Conclusion.** La valeur exacte est $e^2$, et sa valeur arrondie à $10^{-3}$ est $\boxed{e^2 \approx 7{,}389}$.
`,
  "tle-exponentielle-ex8": r`
**Étape 1 — Reconnaître un taux d'accroissement.**
Pour $x \ne 0$, on peut écrire
$$\frac{e^x - 1}{x} = \frac{e^x - e^0}{x - 0}.$$
C'est le taux d'accroissement (ou taux de variation) de la fonction exponentielle entre $0$ et $x$.

**Étape 2 — Utiliser la définition du nombre dérivé.**
La fonction exponentielle est dérivable sur $\mathbb{R}$ et sa dérivée est elle-même : $(e^x)' = e^x$. Par définition, le nombre dérivé en $0$ est la limite du taux d'accroissement quand $x$ tend vers $0$ :
$$\lim_{x\to 0} \frac{e^x - e^0}{x - 0} = \exp'(0) = e^0 = 1.$$

**Étape 3 — Interpréter et vérifier.**
Graphiquement, ce résultat signifie que la tangente à la courbe de l'exponentielle au point $(0\,;\,1)$ a pour coefficient directeur $1$ (son équation est $y = x + 1$). Numériquement, pour $x = 0{,}001$, $\frac{e^{0{,}001}-1}{0{,}001} \approx 1{,}0005$, et pour $x = -0{,}001$, on obtient environ $0{,}9995$ : les valeurs encadrent bien $1$.

> **Conclusion.** $\lim_{x\to 0} \frac{e^x - 1}{x} = \boxed{1}$.
`,
  "tle-exponentielle-ex9": r`
**Étape 1 — Poser le changement de variable.**
On remarque que $e^{2x} = (e^x)^2$. Posons $X = e^x$. Pour tout réel $x$, $X > 0$. L'équation $e^{2x} - 3e^x + 2 = 0$ devient alors
$$X^2 - 3X + 2 = 0.$$

**Étape 2 — Résoudre l'équation en $X$.**
On peut factoriser le trinôme en remarquant que la somme des racines vaut $3$ et leur produit vaut $2$ :
$$X^2 - 3X + 2 = (X - 1)(X - 2).$$
Ainsi $X^2 - 3X + 2 = 0 \iff X = 1$ ou $X = 2$. Ces deux valeurs sont strictement positives, donc compatibles avec $X = e^x > 0$. (On retrouve le même résultat avec le discriminant $\Delta = 9 - 8 = 1$.)

**Étape 3 — Revenir à l'inconnue $x$.**
- $e^x = 1 \iff x = \ln 1 = 0$.
- $e^x = 2 \iff x = \ln 2$.

L'équation admet donc exactement deux solutions réelles : $0$ et $\ln 2$.

**Étape 4 — Identifier la plus grande solution et l'arrondir.**
Comme $\ln 2 > \ln 1 = 0$, la plus grande solution est $\ln 2$. Or $\ln 2 \approx 0{,}693\,147$, donc arrondie à $10^{-3}$, elle vaut $0{,}693$.

> **Conclusion.** La plus grande solution est $\boxed{\ln 2 \approx 0{,}693}$.
`,
  "tle-exponentielle-ex10": r`
**Étape 1 — Calculer la dérivée de $f$.**
La fonction $f(x) = e^x - x$ est dérivable sur $\mathbb{R}$ (somme de l'exponentielle et d'une fonction affine). Pour tout réel $x$,
$$f'(x) = e^x - 1.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
On résout $e^x - 1 > 0 \iff e^x > 1 \iff x > 0$, car la fonction exponentielle est strictement croissante et $e^0 = 1$. De même, $f'(x) = 0 \iff x = 0$ et $f'(x) < 0 \iff x < 0$. La fonction $f$ est donc strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Localiser le minimum et le calculer.**
Le changement de sens de variation en $x = 0$ montre que $f$ admet un minimum global en $0$. Sa valeur est
$$f(0) = e^0 - 0 = 1 - 0 = 1.$$
On peut confirmer avec les limites : quand $x \to -\infty$, $e^x \to 0$ et $-x \to +\infty$, donc $f(x) \to +\infty$ ; quand $x \to +\infty$, l'exponentielle l'emporte sur $x$, donc $f(x) \to +\infty$.

**Étape 4 — Vérification.**
L'inégalité $f(x) \ge 1$ équivaut à $e^x - x - 1 \ge 0$, c'est-à-dire $e^x \ge 1 + x$, inégalité classique dont l'égalité n'a lieu qu'en $x = 0$. Le minimum vaut bien $1$, atteint uniquement en $x = 0$.

> **Conclusion.** La valeur minimale de $f(x) = e^x - x$ sur $\mathbb{R}$ est $\boxed{1}$ (atteinte en $x = 0$).
`,
  "tle-exponentielle-ex11": r`
**Étape 1 — Identifier les fonctions à dériver.**
La fonction $f(x) = (x+1)e^{-x}$ est le produit de $u(x) = x + 1$ et de $v(x) = e^{-x}$. On a
$$u'(x) = 1.$$
Pour $v$, on utilise la formule de dérivation d'une composée $(e^w)' = w'e^w$ avec $w(x) = -x$, donc $w'(x) = -1$ :
$$v'(x) = -e^{-x}.$$

**Étape 2 — Appliquer la formule du produit.**
Pour tout réel $x$, $(uv)' = u'v + uv'$, d'où
$$f'(x) = 1 \times e^{-x} + (x+1) \times \left(-e^{-x}\right) = e^{-x}\big(1 - (x+1)\big).$$
En simplifiant entre parenthèses, $1 - (x+1) = -x$, donc
$$f'(x) = -x\,e^{-x}.$$

**Étape 3 — Vérifier sur des valeurs.**
En $x = 0$ : la formule donne $f'(0) = 0$, et le calcul direct donne $1 \times e^0 + 1 \times (-e^0) = 1 - 1 = 0$. En $x = 1$ : la formule donne $-e^{-1}$, et le calcul direct donne $e^{-1} + 2 \times (-e^{-1}) = -e^{-1}$. En $x = 2$ : $-2e^{-2}$, et directement $e^{-2} + 3 \times (-e^{-2}) = -2e^{-2}$. Les résultats concordent.

**Étape 4 — Contrôle du signe.**
Comme $e^{-x} > 0$, $f'$ a le signe de $-x$ : positive pour $x < 0$, négative pour $x > 0$. La fonction $f$ admet donc un maximum en $x = 0$, où $f(0) = 1$. C'est cohérent car $f(1) = 2e^{-1} \approx 0{,}736 < 1$.

> **Conclusion.** La dérivée de $f$ est $f'(x) = -xe^{-x}$, soit $\boxed{-x\operatorname{exp}(-x)}$.
`,
  "tle-exponentielle-ex12": r`
**Étape 1 — Reconnaître une limite de référence.**
On cherche la limite en $+\infty$ du quotient $\frac{e^x}{x^3}$. Le théorème des croissances comparées affirme que, pour tout entier $n \ge 1$,
$$\lim_{x\to+\infty} \frac{e^x}{x^n} = +\infty.$$
L'exponentielle croît plus vite que n'importe quelle puissance de $x$ en $+\infty$.

**Étape 2 — Appliquer le théorème avec $n = 3$.**
Ici, le dénominateur est $x^3$, donc $n = 3 \ge 1$ : on obtient directement
$$\lim_{x\to+\infty} \frac{e^x}{x^3} = +\infty.$$
On peut aussi le retrouver à partir du cas $n = 1$ : en posant $t = \frac{x}{3}$, on a $e^x = (e^t)^3$ et $x^3 = 27t^3$, d'où $\frac{e^x}{x^3} = \frac{1}{27}\left(\frac{e^t}{t}\right)^3$, qui tend vers $+\infty$ quand $t \to +\infty$.

**Étape 3 — Éliminer les autres propositions.**
- B : $0$ est la limite de l'inverse $\frac{x^3}{e^x}$ quand $x \to +\infty$, pas celle de $\frac{e^x}{x^3}$.
- C : $1$ ne correspond à aucune limite de ce quotient : le quotient n'est pas défini en $0$ et ne tend pas vers $1$ (en $0^+$ il tend vers $+\infty$, en $0^-$ vers $-\infty$).
- D : $3$ est l'exposant présent au dénominateur, pas une limite.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».
`,
  "tle-exponentielle-ex13": r`
**Question 1 — Montrer que $(E)$ équivaut à $X^2 - 3X + 2 = 0$ avec $X > 0$.**

**Étape 1 — Changer de variable.**
Pour tout réel $x$, on a $e^{2x} = (e^x)^2$ (règle $(e^a)^n = e^{na}$ avec $n = 2$). Posons $X = e^x$. La fonction exponentielle étant strictement positive sur $\mathbb{R}$, on a $X > 0$. L'équation $(E) : e^{2x} - 3e^x + 2 = 0$ devient alors
$$X^2 - 3X + 2 = 0 \qquad\text{avec}\qquad X > 0.$$

**Étape 2 — Justifier l'équivalence.**
Réciproquement, si un réel $X > 0$ vérifie $X^2 - 3X + 2 = 0$, alors $X$ possède un logarithme $x = \ln X$, et $e^x = e^{\ln X} = X$. Ce réel $x$ vérifie donc $(e^x)^2 - 3e^x + 2 = 0$, c'est-à-dire $(E)$. Les solutions de $(E)$ correspondent donc exactement aux solutions strictement positives de l'équation en $X$.

**Question 2 — Résoudre $X^2 - 3X + 2 = 0$, puis $(E)$ dans $\mathbb{R}$.**

**Étape 1 — Résoudre l'équation du second degré.**
Le discriminant du trinôme $X^2 - 3X + 2$ vaut
$$\Delta = (-3)^2 - 4 \times 1 \times 2 = 9 - 8 = 1.$$
Comme $\Delta > 0$, il y a deux racines distinctes :
$$X_1 = \frac{3 - \sqrt{1}}{2} = \frac{2}{2} = 1 \qquad\text{et}\qquad X_2 = \frac{3 + \sqrt{1}}{2} = \frac{4}{2} = 2.$$
On contrôle la factorisation : $(X - 1)(X - 2) = X^2 - 3X + 2$. Les deux valeurs $1$ et $2$ sont strictement positives, donc toutes deux retenues.

**Étape 2 — Revenir à l'inconnue $x$.**
Comme la fonction exponentielle est strictement croissante, donc injective :
- $e^x = 1 \iff x = \ln 1 = 0$ ;
- $e^x = 2 \iff x = \ln 2$.

L'ensemble des solutions de $(E)$ est donc $S_E = \{0\,;\,\ln 2\}$.

**Question 3 — Résoudre $(I)$ dans $\mathbb{R}$.**

**Étape 1 — Se ramener à une inéquation en $X$.**
Avec $X = e^x > 0$, l'inéquation $(I) : e^{2x} - 3e^x + 2 \ge 0$ devient
$$X^2 - 3X + 2 \ge 0 \iff (X - 1)(X - 2) \ge 0.$$
Le trinôme, de coefficient dominant $1 > 0$, est positif à l'extérieur de ses racines (et nul en $1$ et $2$). En tenant compte de la condition $X > 0$, on obtient
$$X \in ]0\,;\,1] \cup [2\,;\,+\infty[.$$

**Étape 2 — Revenir à $x$ par stricte croissance de l'exponentielle.**
- $e^x \le 1 \iff e^x \le e^0 \iff x \le 0$ ;
- $e^x \ge 2 \iff e^x \ge e^{\ln 2} \iff x \ge \ln 2$.

L'ensemble des solutions de $(I)$ est donc $S_I = ]-\infty\,;\,0] \cup [\ln 2\,;\,+\infty[$.

**Étape 3 — Vérification.**
En $x = 0$ : $e^{0} - 3e^{0} + 2 = 1 - 3 + 2 = 0 \ge 0$, borne incluse. En $x = \ln 2$ : $e^{2\ln 2} - 3e^{\ln 2} + 2 = 4 - 6 + 2 = 0 \ge 0$, borne incluse. Entre les deux, par exemple en $x = 0{,}3$, on obtient $e^{0{,}6} - 3e^{0{,}3} + 2 \approx 1{,}822 - 4{,}050 + 2 \approx -0{,}23 < 0$ : cet intervalle est bien exclu.

**Question 4 — Calculer la somme des solutions de $(E)$ et en donner une valeur approchée à $10^{-3}$.**

**Étape 1 — Sommer les solutions.**
D'après la question 2, $S_E = \{0\,;\,\ln 2\}$. La somme des solutions vaut donc
$$0 + \ln 2 = \ln 2.$$

**Étape 2 — Donner la valeur approchée à $10^{-3}$.**
On sait que $\ln 2 \approx 0{,}693\,147$. La quatrième décimale est $1 < 5$, donc l'arrondi à $10^{-3}$ est $0{,}693$.

> **Conclusion.** La somme des solutions de $(E)$ est $\ln 2$, soit $\boxed{\ln 2 \approx 0{,}693}$ (arrondi à $10^{-3}$).
`,
  "tle-exponentielle-ex14": r`
**Question 1 — Montrer que, pour tout $x \ge 0$, $f'(x) = (1 - 2x)e^{-x}$.**

**Étape 1 — Poser $u$ et $v$.**
La fonction $f(x) = (2x + 1)e^{-x}$ est le produit de $u(x) = 2x + 1$ et de $v(x) = e^{-x}$. Ces fonctions sont dérivables sur $[0\,;\,+\infty[$ (et même sur $\mathbb{R}$), avec
$$u'(x) = 2.$$
Pour $v(x) = e^{-x}$, la formule $(e^w)' = w'e^w$ avec $w(x) = -x$ (donc $w'(x) = -1$) donne
$$v'(x) = -e^{-x}.$$

**Étape 2 — Appliquer la formule du produit.**
Pour tout $x \ge 0$, $(uv)' = u'v + uv'$, donc
$$f'(x) = 2e^{-x} + (2x+1)\left(-e^{-x}\right) = \big(2 - (2x+1)\big)e^{-x} = (1 - 2x)e^{-x}.$$
On obtient bien la formule demandée.

**Étape 3 — Vérification en $x = 0$.**
La formule donne $f'(0) = (1 - 0)e^0 = 1$. Par le calcul direct, $f'(0) = 2e^0 + 1 \times (-e^0) = 2 - 1 = 1$. Les deux calculs concordent.

**Question 2 — Étudier le signe de $f'(x)$ sur $[0\,;\,+\infty[$ et dresser le tableau de variations de $f$.**

**Étape 1 — Déterminer le signe de $f'(x)$.**
Pour tout réel $x$, $e^{-x} > 0$. Le signe de $f'(x) = (1 - 2x)e^{-x}$ est donc celui de $1 - 2x$ :
$$f'(x) > 0 \iff 1 - 2x > 0 \iff x < \frac{1}{2},$$
$$f'(x) = 0 \iff x = \frac{1}{2}, \qquad f'(x) < 0 \iff x > \frac{1}{2}.$$
Sur $[0\,;\,+\infty[$, $f'$ est positive sur $\left[0\,;\,\frac{1}{2}\right]$, nulle en $\frac{1}{2}$ et négative sur $\left[\frac{1}{2}\,;\,+\infty\right[$.

**Étape 2 — Dresser le tableau de variations.**
La fonction $f$ est strictement croissante sur $\left[0\,;\,\frac{1}{2}\right]$ et strictement décroissante sur $\left[\frac{1}{2}\,;\,+\infty\right[$.

**Étape 3 — Calculer les valeurs remarquables et la limite en $+\infty$.**
- $f(0) = (2 \times 0 + 1)e^{0} = 1 \times 1 = 1$.
- $f\left(\frac{1}{2}\right) = \left(2 \times \frac{1}{2} + 1\right)e^{-1/2} = 2e^{-1/2}$.
- En $+\infty$ : $f(x) = 2x\,e^{-x} + e^{-x} = \frac{2x}{e^x} + \frac{1}{e^x}$. Par croissances comparées, $\lim_{x\to+\infty} \frac{x}{e^x} = 0$, et $\lim_{x\to+\infty} \frac{1}{e^x} = 0$, donc $\lim_{x\to+\infty} f(x) = 0$. De plus, $f(x) > 0$ pour tout $x \ge 0$, donc la courbe reste au-dessus de l'axe des abscisses.

**Question 3 — Montrer que $f$ atteint son maximum en $x = \frac{1}{2}$ et calculer la valeur exacte de ce maximum.**

**Étape 1 — Identifier le maximum.**
Le tableau de variations montre que $f$ est croissante jusqu'en $x = \frac{1}{2}$ puis décroissante après. La fonction $f$ atteint donc son maximum sur $[0\,;\,+\infty[$ en $x = \frac{1}{2}$.

**Étape 2 — Calculer la valeur exacte du maximum.**
$$f\left(\frac{1}{2}\right) = \left(2 \times \frac{1}{2} + 1\right)e^{-1/2} = 2e^{-1/2} = \frac{2}{e^{1/2}} = \frac{2}{\sqrt{e}}.$$
La valeur exacte du maximum est donc $\frac{2}{\sqrt{e}}$ (ou $2e^{-1/2}$). On vérifie qu'elle dépasse $f(0) = 1$ : $\frac{2}{\sqrt{e}} \approx 1{,}213 > 1$.

**Question 4 — Donner la valeur du maximum arrondie à $10^{-3}$.**

**Étape 1 — Calculer la valeur approchée.**
On sait que $\sqrt{e} \approx 1{,}648\,721$, ou encore $e^{-1/2} \approx 0{,}606\,531$. Ainsi
$$\frac{2}{\sqrt{e}} = 2e^{-1/2} \approx 2 \times 0{,}606\,531 \approx 1{,}213\,061.$$
La quatrième décimale est $0 < 5$, donc l'arrondi à $10^{-3}$ est $1{,}213$.

**Étape 2 — Contrôle de cohérence.**
On a $1{,}213^2 \approx 1{,}4714$ et $\left(\frac{2}{\sqrt{e}}\right)^2 = \frac{4}{e} \approx 1{,}4715$ : l'arrondi est cohérent.

> **Conclusion.** Le maximum de $f$ sur $[0\,;\,+\infty[$ est atteint en $x = \frac{1}{2}$ et vaut $\frac{2}{\sqrt{e}}$, soit $\boxed{\frac{2}{\sqrt{e}} \approx 1{,}213}$ (arrondi à $10^{-3}$).
`,
  "tle-exponentielle-ex15": r`
**Étape 1 — Transformer l'exposant.**
Pour tout réel $a > 0$ et tout entier $n$, on a la règle $\ln(a^n) = n\ln a$. Avec $a = 3$ et $n = 2$ :
$$2\ln 3 = \ln(3^2) = \ln 9.$$
L'expression devient donc
$$e^{2\ln 3} = e^{\ln 9}.$$

**Étape 2 — Utiliser la réciprocité entre $\ln$ et $\exp$.**
Pour tout réel $y > 0$, la fonction logarithme népérien est la réciproque de l'exponentielle, ce qui s'écrit
$$e^{\ln y} = y.$$
Ici $y = 9 > 0$, donc $e^{\ln 9} = 9$.

**Étape 3 — Vérification par une autre règle.**
On peut aussi utiliser la règle des puissances $e^{ab} = (e^a)^b$ :
$$e^{2\ln 3} = \left(e^{\ln 3}\right)^2 = 3^2 = 9,$$
car $e^{\ln 3} = 3$. On retrouve bien le même résultat. De plus, $2\ln 3 \approx 2{,}197$ est bien strictement positif, donc $e^{2\ln 3} > 1$, ce qui est cohérent avec $9 > 1$.

> **Conclusion.** $e^{2\ln 3} = \boxed{9}$.
`,
  "tle-exponentielle-ex16": r`
**Étape 1 — Réécrire $e^{-x}$ sous forme de quotient.**
Pour tout réel $x$, on a $e^{-x} = e^{0-x} = \frac{e^0}{e^x}$. Comme $e^0 = 1$,
$$e^{-x} = \frac{1}{e^x}.$$

**Étape 2 — Passer à la limite en $+\infty$.**
On sait que $\lim_{x\to+\infty} e^x = +\infty$ (car $e > 1$). L'inverse d'une quantité qui tend vers $+\infty$ tend vers $0$ :
$$\lim_{x\to+\infty} e^{-x} = \lim_{x\to+\infty} \frac{1}{e^x} = 0.$$

**Étape 3 — Éliminer les autres propositions.**
- B : $+\infty$ est la limite de $e^x$, pas de son inverse $e^{-x}$.
- C : $-\infty$ est impossible : pour tout réel $x$, $e^{-x} > 0$, donc la limite ne peut pas être négative.
- D : $1$ est la valeur de $e^{-x}$ en $x = 0$ ($e^0 = 1$), ce n'est pas la limite en $+\infty$. Pour $x = 10$, $e^{-10} \approx 0{,}000\,045$, très proche de $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».
`,
  "tle-exponentielle-ex17": r`
**Étape 1 — Rappeler la dérivée de l'exponentielle.**
La fonction exponentielle est définie et dérivable sur $\mathbb{R}$, et sa dérivée est elle-même : pour tout réel $x$,
$$\exp'(x) = e^x.$$

**Étape 2 — Déterminer le signe de la dérivée.**
Pour tout réel $x$, $e^x > 0$ : la fonction exponentielle ne s'annule jamais et prend toujours des valeurs strictement positives. Sa dérivée est donc strictement positive sur $\mathbb{R}$.

**Étape 3 — Utiliser le lien entre dérivée et sens de variation.**
Si une fonction est dérivable sur un intervalle et que sa dérivée est strictement positive sur cet intervalle, alors elle est strictement croissante sur cet intervalle. Ici, la dérivée $e^x$ est strictement positive sur $\mathbb{R}$, donc la fonction exponentielle est strictement croissante sur $\mathbb{R}$.

**Étape 4 — Vérification.**
On peut contrôler avec quelques valeurs : $e^{-1} \approx 0{,}368$, $e^0 = 1$ et $e^1 \approx 2{,}718$. On a bien $e^{-1} < e^0 < e^1$, ce qui confirme la stricte croissance. Dans la phrase « la fonction exponentielle est strictement ... sur $\mathbb{R}$ », le mot qui convient est donc « croissante ».

> **Conclusion.** La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : la réponse est « croissante ».
`,
  "tle-exponentielle-ex18": r`
**Étape 1 — Rappeler les règles de calcul sur les exponentielles.**
Pour tous réels $a$ et $b$ et tout entier $n$ :
$$(e^a)^n = e^{na}, \qquad e^a \times e^b = e^{a+b}, \qquad \frac{e^a}{e^b} = e^{a-b}.$$
Deux exponentielles sont égales si et seulement si leurs exposants sont égaux.

**Étape 2 — Examiner la proposition A : $(e^x)^2$.**
Avec la règle $(e^a)^n = e^{na}$ et $n = 2$ :
$$(e^x)^2 = e^{2x}.$$
La proposition A est vraie.

**Étape 3 — Examiner la proposition B : $e^x \times e^x$.**
En additionnant les exposants :
$$e^x \times e^x = e^{x+x} = e^{2x}.$$
La proposition B est vraie.

**Étape 4 — Examiner la proposition C : $e^{x^2}$.**
L'exposant est ici $x^2$, et non $2x$. L'égalité $e^{x^2} = e^{2x}$ équivaut à $x^2 = 2x$, soit $x(x-2) = 0$, donc $x = 0$ ou $x = 2$. Ces deux expressions ne coïncident qu'en deux valeurs et pas pour tout réel $x$ ; par exemple, en $x = 1$, $e^{1^2} = e$ alors que $e^{2 \times 1} = e^2$. La proposition C est fausse.

**Étape 5 — Examiner la proposition D : $\frac{e^{3x}}{e^x}$.**
En soustrayant les exposants :
$$\frac{e^{3x}}{e^x} = e^{3x - x} = e^{2x}.$$
La proposition D est vraie.

**Étape 6 — Examiner la proposition E : $e^2 \times e^x$.**
En additionnant les exposants :
$$e^2 \times e^x = e^{x+2}.$$
L'égalité avec $e^{2x}$ équivaudrait à $x + 2 = 2x$, soit $x = 2$ seulement. En $x = 0$, on obtient $e^2 \approx 7{,}389$ alors que $e^{2 \times 0} = 1$. La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^x)^2$ », la proposition B : « $e^x \times e^x$ » et la proposition D : « $\frac{e^{3x}}{e^x}$ ».
`,
  "tle-exponentielle-ex19": r`
**Étape 1 — Utiliser la règle du quotient de deux exponentielles.**
Pour tous réels $a$ et $b$, $\frac{e^a}{e^b} = e^{a-b}$. On choisit $a = 0$ et $b = x$ :
$$e^{-x} = e^{0-x} = \frac{e^0}{e^x} = \frac{1}{e^x},$$
car $e^0 = 1$. C'est l'expression de la proposition A.

**Étape 2 — Vérification numérique.**
En $x = 0$ : $e^{-0} = e^0 = 1$ et $\frac{1}{e^0} = \frac{1}{1} = 1$. En $x = 1$ : $e^{-1} \approx 0{,}368$ et $\frac{1}{e} \approx 0{,}368$. En $x = -1$ : $e^{-(-1)} = e \approx 2{,}718$ et $\frac{1}{e^{-1}} = e$. La formule est confirmée.

**Étape 3 — Éliminer les autres propositions.**
- B : $-e^x$ est strictement négatif, alors que $e^{-x} > 0$ pour tout réel $x$. En $x = 0$, on obtient $1$ d'un côté et $-1$ de l'autre.
- C : $e^{1/x}$ n'est pas défini en $x = 0$ (division par $0$), alors que $e^{-0} = 1$ existe. De plus, en $x = 1$, $e^{1/1} = e \ne e^{-1}$.
- D : $\frac{1}{e^{-x}} = e^{-(-x)} = e^x$, qui est l'inverse de $e^{-x}$ et non $e^{-x}$ lui-même. En $x = 1$, cela donne $e \ne e^{-1}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{e^x}$ ».
`,
  "tle-exponentielle-ex20": r`
**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc elle est injective : pour tous réels $A$ et $B$,
$$e^A = e^B \iff A = B.$$
En appliquant cette équivalence avec $A = 2x$ et $B = x + 5$, l'équation $e^{2x} = e^{x+5}$ devient
$$2x = x + 5.$$

**Étape 2 — Résoudre l'équation du premier degré.**
On retranche $x$ aux deux membres :
$$2x - x = 5,$$
soit
$$x = 5.$$

**Étape 3 — Vérification.**
Pour $x = 5$ : $e^{2x} = e^{2 \times 5} = e^{10}$ et $e^{x+5} = e^{5+5} = e^{10}$. Les deux membres sont égaux, donc $x = 5$ est bien solution. L'équation admet une unique solution.

> **Conclusion.** L'unique solution est $x = \boxed{5}$.
`,
  "tle-exponentielle-ex21": r`
**Étape 1 — Égaler les exposants.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc injective :
$$e^A = e^B \iff A = B.$$
Avec $A = x^2$ et $B = 2x$, l'équation $e^{x^2} = e^{2x}$ équivaut à
$$x^2 = 2x.$$

**Étape 2 — Résoudre l'équation du second degré.**
On ramène tout dans le membre de gauche :
$$x^2 - 2x = 0.$$
On factorise par $x$ :
$$x(x - 2) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc
$$x = 0 \qquad\text{ou}\qquad x = 2.$$
L'ensemble des solutions est $S = \{0\,;\,2\}$.

**Étape 3 — Vérifier et calculer la somme.**
En $x = 0$ : $e^{0^2} = e^0 = 1$ et $e^{2 \times 0} = e^0 = 1$. En $x = 2$ : $e^{2^2} = e^4$ et $e^{2 \times 2} = e^4$. Les deux solutions conviennent. Leur somme vaut
$$0 + 2 = 2.$$

> **Conclusion.** La somme des solutions de l'équation est $\boxed{2}$.
`,
  "tle-exponentielle-ex22": r`
**Étape 1 — Lever l'indétermination en factorisant par $e^x$.**
Quand $x \to +\infty$, le numérateur $e^x - x$ et le dénominateur $e^x + 1$ tendent tous deux vers $+\infty$ : il y a une forme indéterminée $\frac{+\infty}{+\infty}$. Pour $x$ réel, $e^x \ne 0$, donc on peut factoriser :
$$\frac{e^x - x}{e^x + 1} = \frac{e^x\left(1 - \frac{x}{e^x}\right)}{e^x\left(1 + \frac{1}{e^x}\right)} = \frac{1 - \frac{x}{e^x}}{1 + \frac{1}{e^x}}.$$

**Étape 2 — Calculer les limites de chaque terme.**
Par le théorème des croissances comparées, l'exponentielle l'emporte sur $x$ en $+\infty$ :
$$\lim_{x\to+\infty} \frac{e^x}{x} = +\infty \quad\text{donc}\quad \lim_{x\to+\infty} \frac{x}{e^x} = 0.$$
De plus, $\lim_{x\to+\infty} e^x = +\infty$, donc $\lim_{x\to+\infty} \frac{1}{e^x} = 0$.

**Étape 3 — Conclure sur la limite du quotient.**
Le numérateur $1 - \frac{x}{e^x}$ tend vers $1 - 0 = 1$, et le dénominateur $1 + \frac{1}{e^x}$ tend vers $1 + 0 = 1$. Le quotient des limites est bien défini car la limite du dénominateur est non nulle ($1 \ne 0$) :
$$\lim_{x\to+\infty} \frac{e^x - x}{e^x + 1} = \frac{1 - 0}{1 + 0} = \frac{1}{1} = 1.$$

**Étape 4 — Contrôle numérique.**
En $x = 10$ : $\frac{e^{10} - 10}{e^{10} + 1} \approx \frac{22\,026{,}46 - 10}{22\,026{,}47} \approx 0{,}9995$. En $x = 20$, le quotient vaut environ $0{,}999\,999\,96$. Les valeurs se rapprochent bien de $1$.

> **Conclusion.** $\lim_{x\to+\infty} \frac{e^x - x}{e^x + 1} = \boxed{1}$.
`,
  "tle-exponentielle-ex23": r`
**Étape 1 — Simplifier le membre de gauche.**
Pour tout réel $u$, la fonction logarithme népérien est la réciproque de l'exponentielle, donc
$$\ln\left(e^u\right) = u.$$
En particulier, $e^u > 0$ pour tout réel $u$, donc l'expression $\ln(e^u)$ est toujours définie sur $\mathbb{R}$. Avec $u = 2x + 1$, l'équation $\ln\left(e^{2x+1}\right) = 7$ devient
$$2x + 1 = 7.$$

**Étape 2 — Résoudre l'équation du premier degré.**
On retranche $1$ aux deux membres :
$$2x = 7 - 1 = 6.$$
Puis on divise par $2$ :
$$x = \frac{6}{2} = 3.$$

**Étape 3 — Vérification.**
Pour $x = 3$, l'exposant vaut $2 \times 3 + 1 = 7$, donc
$$\ln\left(e^{2 \times 3 + 1}\right) = \ln\left(e^7\right) = 7.$$
L'équation est bien satisfaite. L'unique solution est $x = 3$.

> **Conclusion.** La solution est $x = 3$ : la réponse est « 3 ».
`,
  "tle-exponentielle-ex24": r`
**Étape 1 — Rappeler la définition d'une primitive.**
Une fonction $F$ est une primitive de $f(x) = e^{2x}$ sur $\mathbb{R}$ si $F$ est dérivable sur $\mathbb{R}$ et $F'(x) = e^{2x}$ pour tout réel $x$. La formule de dérivation $(e^u)' = u'e^u$ donne, pour $u(x) = 2x$ (donc $u'(x) = 2$) :
$$\left(e^{2x}\right)' = 2e^{2x}, \qquad\text{donc}\qquad \left(\frac{1}{2}e^{2x}\right)' = \frac{1}{2} \times 2e^{2x} = e^{2x}.$$
Toutes les primitives de $f$ sont donc de la forme $\frac{1}{2}e^{2x} + C$, avec $C$ constante réelle.

**Étape 2 — Dériver chaque proposition.**
- A : $F_1'(x) = \frac{1}{2} \times 2e^{2x} = e^{2x} = f(x)$. La proposition A est correcte.
- B : $F_2'(x) = \frac{1}{2} \times 2e^{2x} + 0 = e^{2x}$ (la dérivée de la constante $3$ est nulle). La proposition B est correcte : $F_2 = F_1 + 3$.
- C : $F_3'(x) = 2e^{2x} \ne e^{2x}$. La proposition C est fausse : il manque le facteur $\frac{1}{2}$.
- D : $F_4'(x) = \frac{1}{2} \times 4e^{4x} = 2e^{4x}$. On a $2e^{4x} \ne e^{2x}$ (à la fois le coefficient $2$ et l'exposant $4x$ sont incorrects). La proposition D est fausse.
- E : $F_5(x) = e^{x^2}$ a pour dérivée $F_5'(x) = 2x\,e^{x^2} \ne e^{2x}$. La proposition E est fausse.

**Étape 3 — Conclure.**
Seules $F_1$ et $F_2$ vérifient $F'(x) = e^{2x}$ pour tout réel $x$. Le fait que $F_2 = F_1 + 3$ est cohérent avec la règle : deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_1(x) = \frac{1}{2}e^{2x}$ » et la proposition B : « $F_2(x) = \frac{1}{2}e^{2x} + 3$ ».
`,
  "tle-exponentielle-ex25": r`
**Étape 1 — Reconnaître une identité remarquable au numérateur.**
Pour tout réel $x$, on a $e^{2x} = \left(e^x\right)^2$. En posant $X = e^x > 0$, le numérateur s'écrit
$$e^{2x} - 1 = X^2 - 1 = X^2 - 1^2.$$
C'est une différence de deux carrés : $a^2 - b^2 = (a - b)(a + b)$. Donc
$$e^{2x} - 1 = (X - 1)(X + 1) = (e^x - 1)(e^x + 1).$$

**Étape 2 — Simplifier la fraction.**
Le dénominateur est $e^x + 1$. Comme $e^x > 0$ pour tout réel $x$, on a $e^x + 1 > 1 > 0$ : le dénominateur ne s'annule jamais. On peut donc simplifier :
$$\frac{e^{2x} - 1}{e^x + 1} = \frac{(e^x - 1)(e^x + 1)}{e^x + 1} = e^x - 1.$$
L'égalité est valable pour tout réel $x$. C'est l'expression de la proposition A.

**Étape 3 — Éliminer les autres propositions et vérifier.**
Testons avec $x = \ln 2$, pour lequel $e^x = 2$ et $e^{2x} = 4$ : la fraction vaut $\frac{4 - 1}{2 + 1} = \frac{3}{3} = 1$.
- A : $e^x - 1 = 2 - 1 = 1$ : correct.
- B : $e^x + 1 = 3 \ne 1$ : faux (c'est le dénominateur).
- C : $e^{2x} - 1 = 4 - 1 = 3 \ne 1$ : faux (on a oublié la division).
- D : $e^x = 2 \ne 1$ : faux.

> **Conclusion.** La bonne réponse est la proposition A : « $e^x - 1$ ».
`,
  "tle-exponentielle-ex26": r`
**Étape 1 — Factoriser par $e^x$ au numérateur et au dénominateur.**
Pour tout réel $x$, $e^{-x} = \frac{1}{e^x} = e^x \times e^{-2x}$ (car $e^x \times e^{-2x} = e^{x-2x} = e^{-x}$). Ainsi
$$e^x - e^{-x} = e^x\left(1 - e^{-2x}\right), \qquad e^x + e^{-x} = e^x\left(1 + e^{-2x}\right).$$
Comme $e^x \ne 0$, on simplifie :
$$\frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{e^x\left(1 - e^{-2x}\right)}{e^x\left(1 + e^{-2x}\right)} = \frac{1 - e^{-2x}}{1 + e^{-2x}}.$$

**Étape 2 — Passer à la limite en $+\infty$.**
Quand $x \to +\infty$, on a $-2x \to -\infty$, donc
$$\lim_{x\to+\infty} e^{-2x} = 0.$$
Le numérateur $1 - e^{-2x}$ tend vers $1 - 0 = 1$, et le dénominateur $1 + e^{-2x}$ tend vers $1 + 0 = 1$. Le quotient des limites est licite car la limite du dénominateur est non nulle :
$$\lim_{x\to+\infty} \frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{1 - 0}{1 + 0} = 1.$$

**Étape 3 — Éliminer les autres propositions.**
Pour tout réel $x$, le quotient s'écrit aussi $\frac{e^{2x} - 1}{e^{2x} + 1}$ (en multipliant numérateur et dénominateur par $e^x$). Comme $e^{2x} > 0$, on a $-1 < \frac{e^{2x} - 1}{e^{2x} + 1} < 1$ : le quotient est toujours compris entre $-1$ et $1$. Les limites $+\infty$ (D) et $-1$ (C, limite quand $x \to -\infty$) sont donc exclues, et $0$ (B) non plus : en $x = 10$, le quotient vaut $\frac{e^{20}-1}{e^{20}+1} \approx 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».
`,
  "tle-exponentielle-ex27": r`
**Étape 1 — Effectuer le changement de variable.**
On a $e^{2x} = \left(e^x\right)^2$. Posons $X = e^x$. Pour tout réel $x$, $X > 0$. L'équation $e^{2x} - 5e^x + 6 = 0$ devient
$$X^2 - 5X + 6 = 0, \qquad X > 0.$$

**Étape 2 — Résoudre l'équation en $X$.**
Le discriminant vaut
$$\Delta = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1 > 0.$$
L'équation admet deux racines :
$$X_1 = \frac{5 - \sqrt{1}}{2} = \frac{4}{2} = 2 \qquad\text{et}\qquad X_2 = \frac{5 + \sqrt{1}}{2} = \frac{6}{2} = 3.$$
On vérifie la factorisation : $(X - 2)(X - 3) = X^2 - 5X + 6$. Les deux valeurs $2$ et $3$ sont strictement positives, donc acceptables pour $X = e^x$.

**Étape 3 — Revenir à $x$ et déterminer les solutions.**
Comme la fonction exponentielle est strictement croissante :
- $e^x = 2 \iff x = \ln 2$ ;
- $e^x = 3 \iff x = \ln 3$.

L'équation admet donc deux solutions réelles : $\ln 2$ et $\ln 3$.

**Étape 4 — Calculer la somme et l'arrondir à $10^{-3}$.**
Pour tous réels $a > 0$ et $b > 0$, $\ln a + \ln b = \ln(ab)$. La somme des solutions vaut donc
$$\ln 2 + \ln 3 = \ln(2 \times 3) = \ln 6.$$
Numériquement, $\ln 6 \approx 1{,}791\,759$. La quatrième décimale est $7 \ge 5$, donc l'arrondi à $10^{-3}$ est $1{,}792$.

> **Conclusion.** La somme des solutions vaut $\ln 6$, soit $\boxed{\ln 6 \approx 1{,}792}$ (arrondi à $10^{-3}$).
`,
  "tle-exponentielle-ex28": r`
**Étape 1 — Identifier les fonctions à dériver.**
La fonction $f(x) = x^2 e^{-x}$ est le produit de $u(x) = x^2$ et de $v(x) = e^{-x}$. Ces fonctions sont dérivables sur $\mathbb{R}$, avec
$$u'(x) = 2x.$$
Pour $v(x) = e^{-x}$, on utilise $(e^w)' = w'e^w$ avec $w(x) = -x$, donc $w'(x) = -1$ :
$$v'(x) = -e^{-x}.$$

**Étape 2 — Appliquer la formule de dérivation d'un produit.**
Pour tout réel $x$, $(uv)' = u'v + uv'$, d'où
$$f'(x) = 2x\,e^{-x} + x^2 \times \left(-e^{-x}\right) = \left(2x - x^2\right)e^{-x}.$$
En factorisant par $x$ dans la parenthèse :
$$2x - x^2 = x(2 - x),$$
donc
$$f'(x) = x(2 - x)e^{-x}.$$

**Étape 3 — Vérification sur des valeurs.**
- En $x = 0$ : la formule donne $f'(0) = 0$ ; directement, $2 \times 0 \times e^0 + 0^2 \times (-e^0) = 0$.
- En $x = 1$ : la formule donne $1 \times (2 - 1)e^{-1} = e^{-1}$ ; directement, $2e^{-1} - e^{-1} = e^{-1}$.
- En $x = 2$ : la formule donne $2 \times (2 - 2)e^{-2} = 0$ ; directement, $4e^{-2} - 4e^{-2} = 0$.

**Étape 4 — Contrôle du signe.**
Comme $e^{-x} > 0$, $f'(x)$ a le signe de $x(2 - x)$. Sur $\mathbb{R}$, ce produit est négatif pour $x < 0$, positif pour $0 < x < 2$ et négatif pour $x > 2$ : la fonction $f$ est décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,2]$ puis décroissante sur $[2\,;\,+\infty[$. C'est cohérent car $f(x) = x^2 e^{-x} \ge 0$ avec $f(0) = 0$ et $f(x) \to 0$ quand $x \to +\infty$.

> **Conclusion.** La dérivée de $f$ est $\boxed{x(2-x)\operatorname{exp}(-x)}$, c'est-à-dire $f'(x) = x(2-x)e^{-x}$.
`,
  "tle-exponentielle-ex29": r`
**Étape 1 — Effectuer le changement de variable.**
On a $e^{2x} = \left(e^x\right)^2$. Posons $X = e^x$. Pour tout réel $x$, on a $X > 0$. L'inéquation $e^{2x} - 2e^x - 8 \ge 0$ devient
$$X^2 - 2X - 8 \ge 0, \qquad X > 0.$$

**Étape 2 — Factoriser le trinôme.**
On cherche deux nombres dont la somme vaut $2$ et le produit vaut $-8$ : ce sont $4$ et $-2$. Ainsi
$$X^2 - 2X - 8 = (X - 4)(X + 2).$$
En développant, on vérifie : $(X-4)(X+2) = X^2 + 2X - 4X - 8 = X^2 - 2X - 8$. L'inéquation s'écrit donc
$$(X - 4)(X + 2) \ge 0.$$

**Étape 3 — Résoudre en tenant compte de $X > 0$.**
Comme $X > 0$, on a $X + 2 > 2 > 0$ : le facteur $X + 2$ est strictement positif. Le signe du produit est donc celui de $X - 4$ :
$$(X - 4)(X + 2) \ge 0 \iff X - 4 \ge 0 \iff X \ge 4.$$
La racine $-2$ du trinôme est écartée car elle ne peut pas être égale à $e^x$ (qui est toujours strictement positive). On obtient donc $e^x \ge 4$.

**Étape 4 — Revenir à $x$ et identifier la borne inférieure.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc
$$e^x \ge 4 \iff e^x \ge e^{\ln 4} \iff x \ge \ln 4.$$
L'ensemble des solutions est $S = [\ln 4\,;\,+\infty[$. Sa borne inférieure (le plus petit réel appartenant à $S$) est $\ln 4$. Or $\ln 4 = \ln(2^2) = 2\ln 2 \approx 2 \times 0{,}693\,147 \approx 1{,}386\,294$, donc l'arrondi à $10^{-3}$ est $1{,}386$.

**Étape 5 — Vérification.**
En $x = \ln 4$ : $e^{2x} - 2e^x - 8 = 16 - 8 - 8 = 0 \ge 0$, la borne est incluse. En $x = 0$ : $1 - 2 - 8 = -9 < 0$, donc les réels inférieurs à $\ln 4$ sont exclus.

> **Conclusion.** Le plus petit réel de l'ensemble des solutions est $\ln 4$, soit $\boxed{\ln 4 \approx 1{,}386}$ (arrondi à $10^{-3}$).
`,
};
