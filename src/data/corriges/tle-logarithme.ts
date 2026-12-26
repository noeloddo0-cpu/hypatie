const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-logarithme` (Fonction logarithme népérien).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-logarithme-ex1": r`
**Étape 1 — Se ramener aux logarithmes de puissances de $e$.**
Pour tout réel $a$, on a $\ln(e^a) = a$ : les fonctions exponentielle et logarithme népérien sont réciproques l'une de l'autre. Ainsi
$$\ln(e^3) = 3 \qquad \text{et} \qquad \ln(e^{-2}) = -2.$$

**Étape 2 — Calculer $\ln 1$.**
Le seul réel dont le logarithme népérien est nul est $1$, donc $\ln 1 = 0$ (car $e^0 = 1$). En reportant dans l'expression :
$$\ln e^3 + \ln 1 - \ln e^{-2} = 3 + 0 - (-2) = 3 + 0 + 2 = 5.$$

**Étape 3 — Vérifier par un calcul direct.**
En utilisant $\ln a - \ln b = \ln\left(\frac ab\right)$ :
$$\ln e^3 - \ln e^{-2} = \ln\left(\frac{e^3}{e^{-2}}\right) = \ln\left(e^{3-(-2)}\right) = \ln(e^5) = 5.$$
On retrouve bien le même résultat.

> **Conclusion.** La valeur de l'expression est $\boxed{5}$.
`,
  "tle-logarithme-ex2": r`
**Étape 1 — Déterminer l'ensemble de définition.**
L'équation $\ln(2x-1) = 0$ n'a de sens que si $2x-1 > 0$, c'est-à-dire $x > \frac12$. On travaille donc sur $]\frac12\,;\,+\infty[$.

**Étape 2 — Utiliser la définition du logarithme.**
Pour tout $A > 0$, on a $\ln A = 0 \iff A = 1$ (car $\ln 1 = 0$ et la fonction $\ln$ est strictement croissante, donc injective). Ici :
$$\ln(2x-1) = 0 \iff 2x - 1 = 1 \iff 2x = 2 \iff x = 1.$$

**Étape 3 — Vérifier que la solution appartient au domaine.**
On a $1 > \frac12$, donc $x = 1$ est bien dans l'ensemble de définition. En remplaçant : $\ln(2 \times 1 - 1) = \ln 1 = 0$. L'égalité est vérifiée.

> **Conclusion.** L'équation admet pour unique solution $\boxed{1}$.
`,
  "tle-logarithme-ex3": r`
**Étape 1 — Déterminer le domaine de définition.**
La fonction $\ln$ n'est définie que sur $]0\,;\,+\infty[$ : l'inéquation $\ln x \le 1$ n'a de sens que pour $x > 0$.

**Étape 2 — Faire apparaître $\ln e$ et utiliser la croissance de $\ln$.**
On a $1 = \ln e$. La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, elle conserve les inégalités :
$$\ln x \le 1 \iff \ln x \le \ln e \iff x \le e.$$
En intersectant avec le domaine de définition $x > 0$, on obtient $0 < x \le e$.

**Étape 3 — Écrire l'ensemble des solutions et écarter les distracteurs.**
L'ensemble des solutions est donc $S = ]0\,;\,e]$.
- Proposition B : elle contient des réels négatifs ou nuls, pour lesquels $\ln x$ n'existe pas (par exemple $x = -1$ ou $x = 0$) : c'est faux.
- Proposition C : elle contient $0$, où $\ln 0$ n'est pas défini : c'est faux.
- Proposition D : pour $x > e$, on a $\ln x > \ln e = 1$, donc ces réels ne sont pas solutions : le sens de l'inégalité est inversé.
- Proposition A : elle correspond exactement à $0 < x \le e$ : c'est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition A : « $]0\,;\,e]$ ».
`,
  "tle-logarithme-ex4": r`
**Étape 1 — Reconnaître une situation de croissances comparées.**
Quand $x$ tend vers $+\infty$, $\ln x$ tend vers $+\infty$ et $x^2$ vers $+\infty$ : le quotient $\frac{\ln x}{x^2}$ est donc une forme indéterminée « $\frac{+\infty}{+\infty}$ ». On sait que $\ln x$ croît beaucoup moins vite que toute puissance positive de $x$.

**Étape 2 — Justifier par un changement de variable.**
Posons $t = \ln x$, de sorte que $x = e^t$. Comme la fonction $\ln$ est une bijection de $]0\,;\,+\infty[$ sur $\mathbb{R}$, $x \to +\infty$ équivaut à $t \to +\infty$. Alors
$$\frac{\ln x}{x^2} = \frac{t}{e^{2t}} = \frac{t}{e^t} \times \frac{1}{e^t}.$$
Par croissances comparées, $\lim_{t\to+\infty} \frac{t}{e^t} = 0$, et $\lim_{t\to+\infty} \frac{1}{e^t} = 0$.

**Étape 3 — Conclure sur le produit.**
Le produit de deux limites finies nulles vaut $0$, donc
$$\lim_{x\to+\infty} \frac{\ln x}{x^2} = 0 \times 0 = 0.$$

> **Conclusion.** On a $\lim_{x\to+\infty} \frac{\ln x}{x^2} = \boxed{0}$.
`,
  "tle-logarithme-ex5": r`
**Étape 1 — Identifier la forme de $f$.**
La fonction $f(x) = x\ln x$ est le produit de $u(x) = x$ et de $v(x) = \ln x$. Ces deux fonctions sont dérivables sur $]0\,;\,+\infty[$, avec $u'(x) = 1$ et $v'(x) = \frac1x$.

**Étape 2 — Appliquer la formule de la dérivée d'un produit.**
Pour tout $x > 0$,
$$f'(x) = u'(x)v(x) + u(x)v'(x) = 1 \times \ln x + x \times \frac1x = \ln x + 1.$$
En effet $x \times \frac1x = 1$ pour tout $x > 0$.

**Étape 3 — Écarter les propositions fausses.**
- Proposition A, $\ln x$ : c'est seulement $u'v$, on a oublié le terme $uv' = 1$.
- Proposition C, $1$ : c'est seulement le terme $x \times \frac1x$, on a oublié $\ln x$.
- Proposition D, $\frac1x$ : c'est la dérivée de $\ln x$ seul, pas celle du produit $x\ln x$.
- Proposition B, $\ln x + 1$ : on retrouve bien le calcul complet.

**Étape 4 — Vérifier en $x = 1$.**
$f(1) = 0$ et la formule donne $f'(1) = \ln 1 + 1 = 1$. En calculant le taux d'accroissement en $1$ :
$$\frac{f(1+h)-f(1)}{h} = \frac{(1+h)\ln(1+h)}{h} = (1+h) \times \frac{\ln(1+h)}{h} \to 1 \times 1 = 1 \quad \text{quand } h \to 0,$$
car $\lim_{h\to 0}\frac{\ln(1+h)}{h} = 1$ est le nombre dérivé de $\ln$ en $1$. La formule est cohérente.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x + 1$ ».
`,
  "tle-logarithme-ex6": r`
**Étape 1 — Déterminer l'ensemble de définition.**
$\ln(x-1)$ existe si $x - 1 > 0$, soit $x > 1$. $\ln(x+3)$ existe si $x + 3 > 0$, soit $x > -3$. L'équation est donc définie sur l'intersection $]1\,;\,+\infty[$.

**Étape 2 — Regrouper les logarithmes.**
Pour $x > 1$, les quantités $x-1$, $x+3$ et $5$ sont strictement positives. La relation $\ln a + \ln b = \ln(ab)$ donne
$$\ln(x-1) + \ln(x+3) = \ln\big((x-1)(x+3)\big).$$
L'équation devient $\ln\big((x-1)(x+3)\big) = \ln 5$. La fonction $\ln$ étant strictement croissante, donc injective, on peut identifier les arguments :
$$(x-1)(x+3) = 5.$$

**Étape 3 — Résoudre l'équation du second degré.**
En développant : $x^2 + 3x - x - 3 = 5$, soit $x^2 + 2x - 8 = 0$. Son discriminant vaut
$$\Delta = 2^2 - 4 \times 1 \times (-8) = 4 + 32 = 36 > 0, \qquad \sqrt{\Delta} = 6.$$
Les deux solutions sont
$$x_1 = \frac{-2 - 6}{2} = -4 \qquad \text{et} \qquad x_2 = \frac{-2 + 6}{2} = 2.$$

**Étape 4 — Filtrer avec le domaine et vérifier.**
La valeur $-4$ n'appartient pas à $]1\,;\,+\infty[$ (et pour $x=-4$, $x-1<0$ : les logarithmes n'existent pas). La valeur $2$ est dans le domaine. Vérification directe : $\ln(2-1) + \ln(2+3) = \ln 1 + \ln 5 = 0 + \ln 5 = \ln 5$. Elle convient.

> **Conclusion.** L'équation admet pour unique solution $\boxed{2}$.
`,
  "tle-logarithme-ex7": r`
**Étape 1 — Rappeler la relation entre $\ln$ et $\exp$.**
Pour tout réel $x$, $e^x > 0$ et $\ln(e^x) = x$ : la fonction $\ln$ est la fonction réciproque de la fonction exponentielle. La composée $\ln \circ \exp$ est donc l'identité sur $\mathbb{R}$.

**Étape 2 — Appliquer avec $x = -4$.**
Ici $-4$ est un réel (il n'a pas besoin d'être positif), donc la formule s'applique directement :
$$\ln\left(e^{-4}\right) = -4.$$

**Étape 3 — Vérifier par les propriétés algébriques.**
On sait aussi que $\ln\left(e^{-4}\right) = -4\ln e = -4 \times 1 = -4$, ou encore $\ln\left(\frac{1}{e^4}\right) = \ln 1 - \ln(e^4) = -4$. Toutes les méthodes donnent le même résultat.

> **Conclusion.** On a $\ln\left(e^{-4}\right) = \boxed{-4}$.
`,
  "tle-logarithme-ex8": r`
**Étape 1 — Énoncer la règle des croissances comparées.**
Pour tout entier $n \ge 1$, $\lim_{x\to+\infty} \frac{\ln x}{x^n} = 0$. Ici $n = 1$ : le quotient $\frac{\ln x}{x}$ tend vers $0$ quand $x$ tend vers $+\infty$. Intuitivement, $\ln x$ croît beaucoup plus lentement que $x$.

**Étape 2 — Retrouver le résultat par changement de variable.**
Posons $t = \ln x$, donc $x = e^t$. Quand $x \to +\infty$, on a $t \to +\infty$, et
$$\frac{\ln x}{x} = \frac{t}{e^t}.$$
Or $\lim_{t\to+\infty} \frac{e^t}{t} = +\infty$ (croissances comparées), donc en passant à l'inverse, $\lim_{t\to+\infty} \frac{t}{e^t} = 0$.

**Étape 3 — Interpréter.**
Le quotient tend vers $0$ : c'est bien la limite attendue. La forme initiale était indéterminée « $\frac{+\infty}{+\infty}$ » ; le changement de variable permet de la lever.

> **Conclusion.** $\lim_{x\to+\infty} \frac{\ln x}{x} = \boxed{0}$.
`,
  "tle-logarithme-ex9": r`
**Étape 1 — Préciser le domaine de résolution.**
On résout dans $]0\,;\,+\infty[$. Pour $x > 0$, on a aussi $x + 2 > 2 > 0$, donc $\ln(x+2)$ et $\ln x$ sont bien définis. L'équation a donc pour domaine $]0\,;\,+\infty[$.

**Étape 2 — Regrouper les logarithmes.**
Pour $x > 0$, la propriété $\ln a - \ln b = \ln\left(\frac ab\right)$ donne
$$\ln(x+2) - \ln x = \ln\left(\frac{x+2}{x}\right).$$
L'équation devient $\ln\left(\frac{x+2}{x}\right) = \ln 3$.

**Étape 3 — Identifier les arguments.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc injective : pour $A, B > 0$, $\ln A = \ln B \iff A = B$. Ici,
$$\frac{x+2}{x} = 3 \iff x + 2 = 3x \iff 2 = 2x \iff x = 1.$$

**Étape 4 — Vérifier.**
La valeur $x = 1$ est bien strictement positive, donc dans le domaine. En remplaçant : $\ln(1+2) - \ln 1 = \ln 3 - 0 = \ln 3$. L'égalité est vérifiée.

> **Conclusion.** La solution de l'équation est $\boxed{1}$.
`,
  "tle-logarithme-ex10": r`
**Étape 1 — Changer de variable.**
Pour $x > 0$, posons $X = \ln x$. L'équation $2(\ln x)^2 - \ln x - 1 = 0$ devient
$$2X^2 - X - 1 = 0.$$
Comme la fonction $\ln$ est une bijection de $]0\,;\,+\infty[$ sur $\mathbb{R}$, chaque valeur réelle de $X$ donne exactement une valeur de $x > 0$, à savoir $x = e^X$.

**Étape 2 — Résoudre l'équation en $X$.**
Le discriminant vaut $\Delta = (-1)^2 - 4 \times 2 \times (-1) = 1 + 8 = 9$, donc $\sqrt{\Delta} = 3$ :
$$X_1 = \frac{1 - 3}{2 \times 2} = \frac{-2}{4} = -\frac12, \qquad X_2 = \frac{1 + 3}{4} = \frac{4}{4} = 1.$$

**Étape 3 — Revenir à $x$.**
- Si $X = 1$, alors $\ln x = 1$, donc $x = e^1 = e$.
- Si $X = -\frac12$, alors $\ln x = -\frac12$, donc $x = e^{-1/2} = \frac{1}{\sqrt e}$.

**Étape 4 — Compter les solutions.**
Les deux valeurs $x = e$ et $x = \frac{1}{\sqrt e}$ sont distinctes et strictement positives : elles sont toutes deux dans le domaine de définition de l'équation. Il y a donc exactement $2$ solutions.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $]0\,;\,+\infty[$.
`,
  "tle-logarithme-ex11": r`
**Étape 1 — Calculer la dérivée.**
La fonction $f(x) = x - \ln x$ est dérivable sur $]0\,;\,+\infty[$ et
$$f'(x) = 1 - \frac{1}{x} = \frac{x - 1}{x}.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Sur $]0\,;\,+\infty[$, le dénominateur $x$ est strictement positif. Le signe de $f'(x)$ est donc celui de $x - 1$ :
- si $0 < x < 1$, alors $x - 1 < 0$, donc $f'(x) < 0$ : $f$ est strictement décroissante sur $]0\,;\,1]$ ;
- si $x > 1$, alors $x - 1 > 0$, donc $f'(x) > 0$ : $f$ est strictement croissante sur $[1\,;\,+\infty[$ ;
- $f'(1) = 0$.

**Étape 3 — Identifier le minimum.**
La fonction $f$ décroît jusqu'à $x = 1$ puis croît : elle atteint donc son minimum global en $x = 1$. La valeur minimale est
$$f(1) = 1 - \ln 1 = 1 - 0 = 1.$$
Pour tout $x > 0$, on a donc $x - \ln x \ge 1$, ce qui équivaut à $\ln x \le x - 1$.

**Étape 4 — Vérifier les limites.**
En $0^+$, $\ln x \to -\infty$, donc $f(x) = x - \ln x \to +\infty$. En $+\infty$, $x$ l'emporte sur $\ln x$, donc $f(x) \to +\infty$. Le minimum en $x = 1$ est cohérent avec ces limites.

> **Conclusion.** La valeur minimale de $f$ sur $]0\,;\,+\infty[$ est $\boxed{1}$.
`,
  "tle-logarithme-ex12": r`
**Étape 1 — Simplifier l'écriture de $f(x)$.**
Pour tout réel $x$, $x^2 + 1 \ge 1 > 0$, donc $\sqrt{x^2+1}$ est bien défini et strictement positif. On peut écrire $\sqrt{x^2+1} = (x^2+1)^{1/2}$. Pour $a > 0$ et $n$ entier, $\ln(a^n) = n\ln a$, d'où
$$f(x) = \ln\left(\sqrt{x^2+1}\right) = \ln\left((x^2+1)^{1/2}\right) = \frac12\ln(x^2+1).$$

**Étape 2 — Dériver la fonction composée.**
Posons $u(x) = x^2 + 1$. Alors $u(x) > 0$ sur $\mathbb{R}$, $u$ est dérivable et $u'(x) = 2x$. La formule $\left(\ln u\right)' = \frac{u'}{u}$ donne
$$f'(x) = \frac12 \times \frac{u'(x)}{u(x)} = \frac12 \times \frac{2x}{x^2+1} = \frac{x}{x^2+1}.$$

**Étape 3 — Vérifier sur un cas simple.**
En $x = 0$, la formule donne $f'(0) = \frac{0}{0^2+1} = 0$. Or, pour $h$ proche de $0$, $f(0+h) = \frac12\ln(1+h^2) \approx \frac{h^2}{2}$ (car $\ln(1+u) \approx u$ au voisinage de $0$) : la tangente en $0$ est bien horizontale. Le résultat est cohérent.

> **Conclusion.** Pour tout réel $x$, $f'(x) = \boxed{\frac{x}{x^2+1}}$ (soit x/(x^2+1)).
`,
  "tle-logarithme-ex13": r`
**Question 1 — Déterminer l'ensemble de définition de $(E)$.**

**Étape 1 — Condition d'existence de chaque logarithme.**
$\ln(x)$ existe si et seulement si $x > 0$. $\ln(x+2)$ existe si et seulement si $x + 2 > 0$, soit $x > -2$.

**Étape 2 — Intersecter les conditions.**
L'équation $(E) : \ln(x) + \ln(x+2) = \ln 3$ est définie pour les réels $x$ vérifiant à la fois $x > 0$ et $x > -2$. Comme $x > 0$ implique $x > -2$, l'ensemble de définition est
$$D_E = ]0\,;\,+\infty[.$$

**Question 2 — Résoudre $(E)$.**

**Étape 1 — Regrouper les deux logarithmes.**
Pour $x \in D_E$, on a $x > 0$ et $x + 2 > 2 > 0$. La propriété $\ln a + \ln b = \ln(ab)$ donne
$$\ln(x) + \ln(x+2) = \ln\big(x(x+2)\big).$$
L'équation $(E)$ équivaut donc à $\ln\big(x(x+2)\big) = \ln 3$.

**Étape 2 — Identifier les arguments.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc injective. Ainsi
$$\ln\big(x(x+2)\big) = \ln 3 \iff x(x+2) = 3.$$

**Étape 3 — Résoudre l'équation du second degré.**
En développant et en ramenant tout dans le membre de gauche :
$$x^2 + 2x - 3 = 0.$$
Le discriminant vaut $\Delta = 2^2 - 4 \times 1 \times (-3) = 4 + 12 = 16$, donc $\sqrt{\Delta} = 4$. Les solutions sont
$$x_1 = \frac{-2 - 4}{2} = -3 \qquad \text{et} \qquad x_2 = \frac{-2 + 4}{2} = 1.$$

**Étape 4 — Filtrer avec l'ensemble de définition.**
La valeur $x = -3$ n'appartient pas à $D_E = ]0\,;\,+\infty[$ (en $x = -3$, $\ln x$ et $\ln(x+2)$ ne sont pas définis). La valeur $x = 1$ est strictement positive. Vérification : $\ln 1 + \ln 3 = 0 + \ln 3 = \ln 3$. Ainsi
$$S_E = \{1\}.$$

**Question 3 — Déterminer l'ensemble de définition de $(I)$, puis la résoudre.**

**Étape 1 — Conditions d'existence.**
$\ln(x+2)$ existe si $x + 2 > 0$, soit $x > -2$. $\ln(4-x)$ existe si $4 - x > 0$, soit $x < 4$. L'ensemble de définition de $(I)$ est donc l'intervalle
$$D_I = ]-2\,;\,4[.$$

**Étape 2 — Utiliser la stricte croissance de $\ln$.**
Pour $x \in D_I$, les quantités $x+2$ et $4-x$ sont strictement positives. La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, l'inéquation $\ln(x+2) \le \ln(4-x)$ équivaut à
$$x + 2 \le 4 - x \iff 2x \le 2 \iff x \le 1.$$

**Étape 3 — Intersecter avec le domaine.**
Les solutions de $(I)$ sont les réels tels que $-2 < x < 4$ et $x \le 1$. L'intersection est
$$S_I = ]-2\,;\,1].$$

**Question 4 — Compter les entiers relatifs solutions de $(I)$.**

**Étape 1 — Lister les entiers de $]-2\,;\,1]$.**
Les entiers relatifs strictement supérieurs à $-2$ et inférieurs ou égaux à $1$ sont $-1$, $0$ et $1$.

**Étape 2 — Vérifier et compter.**
La borne $-2$ est exclue et la borne $1$ est incluse (en $x = 1$, $\ln 3 \le \ln 3$ est vrai). Il y a donc $3$ entiers solutions : $-1$, $0$ et $1$.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs solutions de l'inéquation $(I)$.
`,
  "tle-logarithme-ex14": r`
**Question 1 — Calculer $f'(x)$ et $f''(x)$, dresser le tableau de variations de $f$ et donner son minimum.**

**Étape 1 — Calculer $f'(x)$.**
Pour $x > 0$, $f(x) = x\ln x - x + 1$. La dérivée de $x\ln x$ est $1 \times \ln x + x \times \frac1x = \ln x + 1$ (dérivée d'un produit), et la dérivée de $-x + 1$ est $-1$. Donc
$$f'(x) = (\ln x + 1) - 1 = \ln x.$$

**Étape 2 — Calculer $f''(x)$ et étudier le signe de $f'(x)$.**
On a $f''(x) = \frac1x > 0$ sur $]0\,;\,+\infty[$, donc $f'$ est strictement croissante. Comme $f'(1) = \ln 1 = 0$ :
- $f'(x) < 0$ pour $0 < x < 1$ ;
- $f'(x) = 0$ pour $x = 1$ ;
- $f'(x) > 0$ pour $x > 1$.

**Étape 3 — Dresser le tableau de variations.**
$f$ est donc strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.
Pour les bornes : $\lim_{x\to 0^+} x\ln x = 0$ (croissances comparées), donc $\lim_{x\to 0^+} f(x) = 0 - 0 + 1 = 1$. En $+\infty$, $f(x) = x(\ln x - 1) + 1$ et $\ln x - 1 \to +\infty$, donc $\lim_{x\to+\infty} f(x) = +\infty$.
On en déduit le tableau :
$$\begin{array}{c|ccccc}
x & 0 & & 1 & & +\infty \\
\hline
f'(x) & & - & 0 & + & \\
\hline
f(x) & 1 & \searrow & 0 & \nearrow & +\infty
\end{array}$$

**Étape 4 — Donner le minimum.**
Le minimum de $f$ sur $]0\,;\,+\infty[$ est atteint en $x = 1$ et vaut
$$f(1) = 1 \times \ln 1 - 1 + 1 = 0 - 1 + 1 = 0.$$

**Question 2 — En déduire que, pour tout réel $x > 0$, $\ln x \le x - 1$.**

**Étape 1 — Exploiter le minimum de $f$.**
D'après la question 1, $f(x) \ge f(1) = 0$ pour tout $x > 0$, c'est-à-dire
$$x\ln x - x + 1 \ge 0.$$

**Étape 2 — Appliquer cette inégalité à $\frac1x$.**
Pour tout $x > 0$, le réel $\frac1x$ est aussi strictement positif. En remplaçant $x$ par $\frac1x$ dans l'inégalité précédente :
$$\frac1x \ln\left(\frac1x\right) - \frac1x + 1 \ge 0.$$

**Étape 3 — Simplifier et conclure.**
On sait que $\ln\left(\frac1x\right) = -\ln x$. L'inégalité devient
$$-\frac{\ln x}{x} - \frac1x + 1 \ge 0.$$
En multipliant par $x > 0$ (le sens de l'inégalité ne change pas) :
$$-\ln x - 1 + x \ge 0 \iff \ln x \le x - 1.$$
On a bien l'inégalité demandée pour tout $x > 0$, avec égalité en $x = 1$.

**Question 3 — Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $x = e$.**

**Étape 1 — Calculer $f(e)$ et $f'(e)$.**
$$f(e) = e\ln e - e + 1 = e \times 1 - e + 1 = 1, \qquad f'(e) = \ln e = 1.$$
Le point de contact est $A(e\,;\,1)$ et le coefficient directeur de la tangente vaut $1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $a = e$ a pour équation $y = f'(e)(x - e) + f(e)$, soit
$$y = 1 \times (x - e) + 1 = x - e + 1.$$
Ainsi $T : y = x - e + 1$.

**Question 4 — Déterminer l'abscisse du point d'intersection de $T$ avec l'axe des abscisses, et en donner une valeur approchée à $10^{-3}$.**

**Étape 1 — Traduire « intersection avec l'axe des abscisses ».**
Un point de l'axe des abscisses a une ordonnée nulle. On résout donc $y = 0$ dans l'équation de $T$ :
$$x - e + 1 = 0 \iff x = e - 1.$$

**Étape 2 — Donner une valeur approchée.**
On sait que $e \approx 2{,}71828$, donc
$$x = e - 1 \approx 1{,}71828.$$
À $10^{-3}$ près, comme la quatrième décimale est $2 < 5$, on obtient $x \approx 1{,}718$.

> **Conclusion.** L'abscisse cherchée est $e - 1 \approx \boxed{1{,}718}$.
`,
  "tle-logarithme-ex15": r`
**Étape 1 — Se placer dans le domaine de définition.**
L'énoncé précise $x > 0$ : $x$ et $x^2$ sont alors strictement positifs, donc $\ln x$ et $\ln(x^2)$ existent.

**Étape 2 — Appliquer la propriété du logarithme d'une puissance.**
Pour $a > 0$ et $n$ entier, $\ln(a^n) = n\ln a$. Avec $a = x$ et $n = 2$ :
$$\ln(x^2) = 2\ln x.$$
On peut aussi écrire $x^2 = x \times x$, donc $\ln(x^2) = \ln x + \ln x = 2\ln x$.

**Étape 3 — Écarter les distracteurs par un exemple.**
Prenons $x = e$ : $\ln(e^2) = 2$.
- Proposition A, $2\ln x$ : $2\ln e = 2 \times 1 = 2$, cohérent.
- Proposition B, $(\ln x)^2$ : $(\ln e)^2 = 1^2 = 1 \neq 2$, faux (c'est le carré du logarithme, pas le logarithme du carré).
- Proposition C, $\ln 2 \times \ln x$ : $\ln 2 \times 1 = \ln 2 \approx 0{,}693 \neq 2$, faux (on multiplie deux logarithmes).
- Proposition D, $\ln(2x)$ : $\ln(2e) = \ln 2 + \ln e = 1 + \ln 2 \approx 1{,}693 \neq 2$, faux.

**Étape 4 — Remarque sur le domaine.**
La formule $\ln(x^2) = 2\ln x$ n'est valable que pour $x > 0$, ce qui est bien l'hypothèse de l'énoncé. Pour $x \neq 0$ quelconque, on a plus généralement $\ln(x^2) = 2\ln\lvert x\rvert$.

> **Conclusion.** La bonne réponse est la proposition A : « $2\ln x$ ».
`,
  "tle-logarithme-ex16": r`
**Étape 1 — Écrire $8$ comme une puissance de $2$.**
On a $8 = 2^3$. Pour $a > 0$ et $n$ entier, $\ln(a^n) = n\ln a$, donc
$$\ln 8 = \ln(2^3) = 3\ln 2.$$

**Étape 2 — Remplacer dans le quotient.**
$$\frac{\ln 8}{\ln 2} = \frac{3\ln 2}{\ln 2}.$$

**Étape 3 — Simplifier.**
Comme $2 > 1$, on a $\ln 2 > 0$, en particulier $\ln 2 \neq 0$. On peut donc simplifier par $\ln 2$ :
$$\frac{3\ln 2}{\ln 2} = 3.$$

**Étape 4 — Vérifier.**
On peut aussi remarquer que $\frac{\ln 8}{\ln 2}$ est le réel $y$ tel que $2^y = 8$ (changement de base), et $2^3 = 8$ : on retrouve $y = 3$.

> **Conclusion.** On a $\frac{\ln 8}{\ln 2} = \boxed{3}$.
`,
  "tle-logarithme-ex17": r`
**Étape 1 — Utiliser la fonction réciproque de $\ln$.**
Pour tout réel $y$ et tout réel $x > 0$, on a $\ln x = y \iff x = e^y$. L'équation $\ln x = -2$ admet donc une unique solution dans $]0\,;\,+\infty[$ :
$$x = e^{-2} = \frac{1}{e^2}.$$

**Étape 2 — Donner une valeur approchée.**
On sait que $e \approx 2{,}71828$, donc
$$e^2 \approx 7{,}38906 \qquad \text{et} \qquad x = \frac{1}{e^2} \approx 0{,}13534.$$
La solution est bien strictement positive, comme attendu.

**Étape 3 — Arrondir à $10^{-3}$ près.**
La quatrième décimale de $0{,}13534$ est $3 < 5$, donc l'arrondi à $10^{-3}$ est $0{,}135$. On vérifie : $\ln(0{,}135) \approx -2{,}002$, proche de $-2$ ; l'écart vient de l'arrondi.

> **Conclusion.** La solution est $x = e^{-2} \approx \boxed{0{,}135}$.
`,
  "tle-logarithme-ex18": r`
**Étape 1 — Étudier la proposition A.**
Pour $a, b > 0$, $\ln a + \ln b = \ln(ab)$. Avec $a = 2$ et $b = 3$ :
$$\ln 2 + \ln 3 = \ln(2 \times 3) = \ln 6.$$
La proposition A est vraie.

**Étape 2 — Étudier la proposition B.**
Pour $a, b > 0$, $\ln a - \ln b = \ln\left(\frac ab\right)$. Avec $a = 12$ et $b = 2$ :
$$\ln 12 - \ln 2 = \ln\left(\frac{12}{2}\right) = \ln 6.$$
La proposition B est vraie.

**Étape 3 — Étudier la proposition C.**
Pour $a > 0$, $\ln(a^n) = n\ln a$. Donc $2\ln 3 = \ln(3^2) = \ln 9$. Or $9 \neq 6$ et $\ln$ est injective, donc $\ln 9 \neq \ln 6$. La proposition C est fausse.

**Étape 4 — Étudier la proposition D.**
$$\frac{\ln 36}{2} = \frac12 \ln 36 = \ln\left(36^{1/2}\right) = \ln\left(\sqrt{36}\right) = \ln 6.$$
La proposition D est vraie.

**Étape 5 — Étudier la proposition E.**
$\ln 2 \times \ln 3$ est un produit de deux logarithmes ; aucune règle ne permet de l'écrire comme le logarithme d'un produit ou d'un quotient. Numériquement, $\ln 2 \approx 0{,}693$ et $\ln 3 \approx 1{,}099$, donc $\ln 2 \times \ln 3 \approx 0{,}762$, alors que $\ln 6 \approx 1{,}792$. La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln 2 + \ln 3$ », la proposition B : « $\ln 12 - \ln 2$ » et la proposition D : « $\frac{\ln 36}{2}$ ».
`,
  "tle-logarithme-ex19": r`
**Étape 1 — Relier le logarithme décimal au logarithme népérien.**
Par définition, pour tout $x > 0$, $\log x = \frac{\ln x}{\ln 10}$.

**Étape 2 — Écrire $1000$ comme une puissance de $10$.**
On a $1000 = 10^3$. Donc
$$\log(1000) = \log(10^3) = \frac{\ln(10^3)}{\ln 10}.$$

**Étape 3 — Simplifier.**
Par $\ln(a^n) = n\ln a$ avec $a = 10 > 0$ et $n = 3$ :
$$\ln(10^3) = 3\ln 10.$$
Ainsi
$$\log(1000) = \frac{3\ln 10}{\ln 10} = 3,$$
car $\ln 10 > 0$, donc $\ln 10 \neq 0$.

**Étape 4 — Vérifier avec la définition directe.**
Par définition du logarithme décimal, $\log x$ est l'unique réel $y$ tel que $10^y = x$. Ici $10^3 = 1000$, donc $\log(1000) = 3$.

> **Conclusion.** La réponse est « 3 » : $\log(1000) = \boxed{3}$.
`,
  "tle-logarithme-ex20": r`
**Étape 1 — Déterminer le domaine de définition.**
$\ln(3x-6)$ existe si et seulement si $3x - 6 > 0$, soit $3x > 6$, c'est-à-dire $x > 2$. L'inéquation est donc étudiée sur $]2\,;\,+\infty[$.

**Étape 2 — Faire apparaître $\ln 1$ et utiliser la croissance de $\ln$.**
On a $0 = \ln 1$. La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc pour $x > 2$ :
$$\ln(3x-6) > 0 \iff \ln(3x-6) > \ln 1 \iff 3x - 6 > 1.$$

**Étape 3 — Résoudre l'inéquation.**
$$3x - 6 > 1 \iff 3x > 7 \iff x > \frac73.$$

**Étape 4 — Tenir compte du domaine et écarter les distracteurs.**
Comme $\frac73 \approx 2{,}33 > 2$, tout réel $x > \frac73$ vérifie automatiquement $x > 2$. Les solutions sont donc exactement les réels de $]\frac73\,;\,+\infty[$.
- Proposition A, $]0\,;\,+\infty[$ : elle ignore le domaine et l'inéquation (par exemple $x = 1$ donne $\ln(-3)$, non défini) : faux.
- Proposition B, $]2\,;\,+\infty[$ : c'est seulement le domaine de définition ; pour $x = 2{,}1$, $\ln(0{,}3) < 0$, donc ce n'est pas solution : faux.
- Proposition D, $[\frac73\,;\,+\infty[$ : elle contient $\frac73$, or $\ln\left(3 \times \frac73 - 6\right) = \ln 1 = 0$, et l'inégalité est stricte : faux.
- Proposition C, $]\frac73\,;\,+\infty[$ : c'est bien l'ensemble trouvé.

> **Conclusion.** La bonne réponse est la proposition C : « $]\frac73\,;\,+\infty[$ ».
`,
  "tle-logarithme-ex21": r`
**Étape 1 — Déterminer l'ensemble de définition.**
$\ln(x-2)$ existe si $x - 2 > 0$, soit $x > 2$. $\ln(x+2)$ existe si $x + 2 > 0$, soit $x > -2$. L'équation est donc définie sur $]2\,;\,+\infty[$.

**Étape 2 — Regrouper les logarithmes.**
Pour $x > 2$, on a $x - 2 > 0$ et $x + 2 > 0$. Donc
$$\ln(x-2) + \ln(x+2) = \ln\big((x-2)(x+2)\big) = \ln(x^2 - 4).$$
L'équation devient $\ln(x^2 - 4) = 0$.

**Étape 3 — Résoudre l'équation.**
Comme $\ln A = 0 \iff A = 1$ pour $A > 0$ :
$$\ln(x^2 - 4) = 0 \iff x^2 - 4 = 1 \iff x^2 = 5 \iff x = \sqrt 5 \text{ ou } x = -\sqrt 5.$$

**Étape 4 — Filtrer avec le domaine et donner une valeur approchée.**
La valeur $-\sqrt 5 \approx -2{,}236$ n'appartient pas à $]2\,;\,+\infty[$. La valeur $\sqrt 5$ vérifie $\sqrt 5 > 2$ (car $5 > 4$), donc elle est dans le domaine. Numériquement, $\sqrt 5 \approx 2{,}23607$, d'où la valeur arrondie à $10^{-3}$ près : $2{,}236$.
Vérification : $\ln(\sqrt 5 - 2) + \ln(\sqrt 5 + 2) = \ln\big((\sqrt 5)^2 - 2^2\big) = \ln(5-4) = \ln 1 = 0$.

> **Conclusion.** La solution est $x = \sqrt 5 \approx \boxed{2{,}236}$.
`,
  "tle-logarithme-ex22": r`
**Étape 1 — Déterminer le domaine de définition.**
$\ln(x+3)$ existe si et seulement si $x + 3 > 0$, soit $x > -3$. L'inéquation est donc étudiée sur $]-3\,;\,+\infty[$.

**Étape 2 — Faire apparaître un logarithme.**
On a $2 = \ln(e^2)$, car $\ln(e^2) = 2$. Pour $x > -3$, l'inéquation devient
$$\ln(x+3) \ge \ln(e^2).$$

**Étape 3 — Utiliser la stricte croissance de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc
$$\ln(x+3) \ge \ln(e^2) \iff x + 3 \ge e^2 \iff x \ge e^2 - 3.$$
Comme $e^2 - 3 > -3$ (car $e^2 > 0$), la condition du domaine est automatiquement vérifiée. L'ensemble des solutions est $[e^2 - 3\,;\,+\infty[$.

**Étape 4 — Trouver le plus petit entier solution.**
On sait que $e \approx 2{,}718$, donc $e^2 \approx 7{,}389$, d'où
$$e^2 - 3 \approx 4{,}389.$$
Ainsi $4 < e^2 - 3 < 5$ : l'entier $4$ n'est pas solution (car $4 < e^2 - 3$), tandis que l'entier $5$ vérifie $5 \ge e^2 - 3$, donc $5$ est solution. Le plus petit entier solution est $5$.
Vérification : $\ln(4+3) = \ln 7 \approx 1{,}946 < 2$ et $\ln(5+3) = \ln 8 \approx 2{,}079 \ge 2$.

> **Conclusion.** Le plus petit entier solution est $\boxed{5}$.
`,
  "tle-logarithme-ex23": r`
**Étape 1 — Identifier la forme indéterminée.**
Quand $x$ tend vers $0^+$, $x$ tend vers $0$ et $\ln x$ tend vers $-\infty$. Le produit $x\ln x$ est donc de la forme indéterminée « $0 \times (-\infty)$ » ; on ne peut pas conclure directement.

**Étape 2 — Effectuer le changement de variable.**
Posons $t = -\ln x$, de sorte que $\ln x = -t$ et $x = e^{-t}$. Quand $x \to 0^+$, on a $\ln x \to -\infty$, donc $t \to +\infty$. Alors
$$x\ln x = e^{-t} \times (-t) = -\frac{t}{e^t}.$$

**Étape 3 — Appliquer les croissances comparées.**
Par croissances comparées, $\lim_{t\to+\infty} \frac{e^t}{t} = +\infty$, donc $\lim_{t\to+\infty} \frac{t}{e^t} = 0$. En multipliant par $-1$ :
$$\lim_{x\to 0^+} x\ln x = \lim_{t\to+\infty} \left(-\frac{t}{e^t}\right) = 0.$$

**Étape 4 — Interpréter géométriquement.**
Ce résultat est le prolongement par continuité classique de $x \mapsto x\ln x$ en $0$ : la courbe tend vers l'origine du repère quand $x \to 0^+$.

> **Conclusion.** On a $\lim_{x\to 0^+} x\ln x = \boxed{0}$.
`,
  "tle-logarithme-ex24": r`
**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
La fonction $f(x) = (x+1)\ln x$ est le produit de $u(x) = x + 1$ et de $v(x) = \ln x$, dérivables sur $]0\,;\,+\infty[$, avec
$$u'(x) = 1 \qquad \text{et} \qquad v'(x) = \frac1x.$$

**Étape 2 — Appliquer la formule du produit.**
Pour tout $x > 0$,
$$f'(x) = u'(x)v(x) + u(x)v'(x) = 1 \times \ln x + (x+1) \times \frac1x.$$

**Étape 3 — Simplifier.**
On développe le second terme :
$$(x+1) \times \frac1x = \frac{x+1}{x} = \frac{x}{x} + \frac{1}{x} = 1 + \frac1x.$$
Ainsi
$$f'(x) = \ln x + 1 + \frac1x.$$

**Étape 4 — Vérifier en $x = 1$.**
La formule donne $f'(1) = \ln 1 + 1 + 1 = 2$. D'autre part, $f(1) = 2\ln 1 = 0$ ; en calculant directement la dérivée en $1$ par le taux d'accroissement :
$$\frac{f(1+h)-f(1)}{h} = \frac{(2+h)\ln(1+h)}{h} = (2+h) \times \frac{\ln(1+h)}{h} \to 2 \times 1 = 2 \quad \text{quand } h \to 0.$$
La formule est cohérente.

> **Conclusion.** La dérivée est $f'(x) = \boxed{\ln(x) + 1 + \frac{1}{x}}$, soit ln(x)+1+1/x.
`,
  "tle-logarithme-ex25": r`
**Étape 1 — Vérifier la proposition A.**
Pour tous $a, b > 0$, la propriété fondamentale $\ln(ab) = \ln a + \ln b$ est vraie : le logarithme transforme un produit en somme. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Il n'existe aucune formule pour $\ln(a+b)$. Contre-exemple avec $a = b = 1$ (qui sont bien strictement positifs) : $\ln(a+b) = \ln 2 \approx 0{,}693$, alors que $\ln a + \ln b = \ln 1 + \ln 1 = 0$. La proposition B est fausse.

**Étape 3 — Vérifier la proposition C.**
Pour tout $x > 0$, $x^2 = x \times x$, donc $\ln(x^2) = \ln x + \ln x = 2\ln x$ (ou par $\ln(x^n) = n\ln x$). La proposition C est vraie.

**Étape 4 — Vérifier la proposition D.**
La proposition affirme l'égalité pour tout réel $x$. Or, pour $x = -1$, $\ln(x^2) = \ln 1 = 0$ est défini, tandis que $\ln x = \ln(-1)$ n'existe pas. De même, $x = 0$ est exclu. L'égalité $\ln(x^2) = 2\ln x$ n'est vraie que pour $x > 0$ ; pour $x \neq 0$, on a $\ln(x^2) = 2\ln\lvert x\rvert$. La proposition D est fausse.

**Étape 5 — Vérifier la proposition E.**
Pour tout $a > 0$, $\frac1a = a^{-1}$, donc
$$\ln\left(\frac1a\right) = \ln(a^{-1}) = -\ln a.$$
On peut aussi écrire $\ln\left(\frac1a\right) = \ln 1 - \ln a = 0 - \ln a = -\ln a$. La proposition E est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $a,b>0$, $\ln(ab)=\ln a+\ln b$ », la proposition C : « Pour tout $x>0$, $\ln(x^2)=2\ln x$ » et la proposition E : « Pour tout $a>0$, $\ln\left(\frac1a\right)=-\ln a$ ».
`,
  "tle-logarithme-ex26": r`
**Étape 1 — Se ramener à l'étude d'une fonction.**
L'équation $\ln x = -x$ n'est définie que sur $]0\,;\,+\infty[$. Elle équivaut à $\ln x + x = 0$. Posons $f(x) = \ln x + x$ sur $]0\,;\,+\infty[$.

**Étape 2 — Étudier les variations de $f$.**
$f$ est dérivable sur $]0\,;\,+\infty[$ et
$$f'(x) = \frac1x + 1.$$
Pour tout $x > 0$, $\frac1x > 0$, donc $f'(x) > 1 > 0$ : $f$ est strictement croissante sur $]0\,;\,+\infty[$.

**Étape 3 — Calculer les limites.**
En $0^+$ : $\ln x \to -\infty$ et $x \to 0$, donc $\lim_{x\to 0^+} f(x) = -\infty$.
En $+\infty$ : $\ln x \to +\infty$ et $x \to +\infty$, donc $\lim_{x\to+\infty} f(x) = +\infty$.

**Étape 4 — Appliquer le théorème de la bijection.**
$f$ est continue (donc dérivable) et strictement croissante sur $]0\,;\,+\infty[$, et ses limites sont $-\infty$ et $+\infty$. D'après le théorème de la bijection, l'équation $f(x) = 0$, donc $\ln x = -x$, admet une unique solution $\alpha$ dans $]0\,;\,+\infty[$.

**Étape 5 — Localiser la solution et écarter les distracteurs.**
On a $f(0{,}5) = \ln 0{,}5 + 0{,}5 \approx -0{,}693 + 0{,}5 = -0{,}193 < 0$ et $f(1) = \ln 1 + 1 = 1 > 0$. Donc $\alpha \in ]0{,}5\,;\,1[$.
- Proposition A, $0$ solution : faux, $f$ change de signe donc il y a au moins une solution.
- Proposition C, $2$ solutions : faux, $f$ est strictement croissante, donc strictement injective : au plus une solution.
- Proposition D, une infinité : faux pour la même raison.
- Proposition B, $1$ solution : c'est exactement le résultat de l'étude.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».
`,
  "tle-logarithme-ex27": r`
**Étape 1 — Déterminer l'ensemble de définition.**
L'équation $\ln(x^2-1) = \ln(2x)$ exige $x^2 - 1 > 0$ et $2x > 0$. La condition $2x > 0$ donne $x > 0$. Pour $x > 0$, on a $x^2 - 1 > 0 \iff x^2 > 1 \iff x > 1$. L'ensemble de définition est donc $]1\,;\,+\infty[$.

**Étape 2 — Identifier les arguments.**
Sur $]1\,;\,+\infty[$, les deux arguments sont strictement positifs et la fonction $\ln$ est strictement croissante, donc injective :
$$\ln(x^2-1) = \ln(2x) \iff x^2 - 1 = 2x.$$

**Étape 3 — Résoudre l'équation du second degré.**
On ramène tout dans le membre de gauche :
$$x^2 - 2x - 1 = 0.$$
Le discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times (-1) = 4 + 4 = 8$, donc $\sqrt{\Delta} = \sqrt{8} = 2\sqrt 2$. Les solutions sont
$$x_1 = \frac{2 - 2\sqrt 2}{2} = 1 - \sqrt 2 \qquad \text{et} \qquad x_2 = \frac{2 + 2\sqrt 2}{2} = 1 + \sqrt 2.$$

**Étape 4 — Filtrer avec le domaine et donner une valeur approchée.**
On a $\sqrt 2 \approx 1{,}414$, donc $1 - \sqrt 2 \approx -0{,}414 < 1$ : cette valeur est exclue. En revanche $1 + \sqrt 2 \approx 2{,}414 > 1$, donc elle appartient à $]1\,;\,+\infty[$.
Ainsi l'unique solution est $x = 1 + \sqrt 2 \approx 2{,}41421$, soit $2{,}414$ arrondi à $10^{-3}$ près.
Vérification : pour $x = 1+\sqrt 2$, on a $x^2 - 1 = (x+1)(x-1) = (2+\sqrt 2)\sqrt 2 = 2\sqrt 2 + 2 = 2(1+\sqrt 2) = 2x$.

> **Conclusion.** La solution est $x = 1 + \sqrt 2 \approx \boxed{2{,}414}$.
`,
  "tle-logarithme-ex28": r`
**Étape 1 — Reconnaître la forme $\frac{u'}{u}$.**
Posons $u(x) = x^2 + 1$. Pour tout réel $x$, $x^2 + 1 \ge 1 > 0$, donc $u$ ne s'annule pas sur $\mathbb{R}$ et $u'(x) = 2x$. Ainsi
$$f(x) = \frac{2x}{x^2+1} = \frac{u'(x)}{u(x)}.$$

**Étape 2 — Donner les primitives de $f$.**
Une primitive de $\frac{u'}{u}$ sur un intervalle où $u > 0$ est $\ln u$. Les primitives de $f$ sur $\mathbb{R}$ sont donc
$$F(x) = \ln(x^2+1) + C, \qquad C \in \mathbb{R}.$$

**Étape 3 — Déterminer la constante avec $F(0) = 0$.**
$$F(0) = \ln(0^2+1) + C = \ln 1 + C = 0 + C = C.$$
La condition $F(0) = 0$ impose donc $C = 0$, et la primitive demandée est
$$F(x) = \ln(x^2+1).$$
C'est bien l'unique primitive vérifiant cette condition, car deux primitives de $f$ sur $\mathbb{R}$ diffèrent d'une constante.

**Étape 4 — Calculer $F(1)$ et écarter les distracteurs.**
$$F(1) = \ln(1^2+1) = \ln 2.$$
- Proposition A, $0$ : c'est $F(0)$, pas $F(1)$.
- Proposition B, $2\ln 2 = \ln 4$ : c'est par exemple $F(\sqrt 3)$, pas $F(1)$.
- Proposition C, $\frac12\ln 2$ : c'est la moitié de $F(1)$, erreur de facteur.
- Proposition D, $\ln 2$ : c'est bien $F(1)$.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln 2$ ».
`,
  "tle-logarithme-ex29": r`
**Étape 1 — Écrire l'équation de la tangente au point d'abscisse $a$.**
La fonction $x \mapsto \ln x$ est dérivable sur $]0\,;\,+\infty[$ avec $(\ln x)' = \frac1x$. En $a > 0$, on a $\ln a$ pour valeur et $\frac1a$ pour nombre dérivé. La tangente a donc pour équation
$$y = \frac1a(x - a) + \ln a = \frac{x}{a} - 1 + \ln a.$$

**Étape 2 — Traduire le passage par l'origine.**
La tangente passe par l'origine $O(0\,;\,0)$ si et seulement si les coordonnées de $O$ vérifient l'équation, c'est-à-dire si son ordonnée à l'origine est nulle :
$$0 = \frac{0}{a} - 1 + \ln a \iff \ln a - 1 = 0.$$

**Étape 3 — Résoudre en $a$.**
$$\ln a = 1 \iff a = e^1 = e.$$
Cette valeur est bien strictement positive, donc dans le domaine de définition.

**Étape 4 — Vérifier.**
Pour $a = e$, la tangente a pour équation $y = \frac{x}{e} - 1 + \ln e = \frac{x}{e}$. Elle passe bien par l'origine et son coefficient directeur vaut $\frac1e$, ce qui correspond à la dérivée de $\ln$ en $e$. Au point de contact $x = e$, on a $y = 1 = \ln e$.

> **Conclusion.** La réponse est « e » : $a = \boxed{e}$.
`,
};
