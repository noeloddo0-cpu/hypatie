const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-derivation-convexite` (Dérivation, convexité et applications).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-derivation-convexite-ex1": r`
**Étape 1 — Reconnaître une fonction composée.**
La fonction $f(x)=\sqrt{x^2+1}$ est définie sur $\mathbb{R}$ car $x^2+1 \ge 1 > 0$. Elle s'écrit $f=\sqrt{u}$ avec $u(x)=x^2+1$. La fonction racine carrée est dérivable sur $]0\,;\,+\infty[$ et $u(x)>0$ pour tout réel $x$, donc $f$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule de dérivation.**
Pour $f=\sqrt{u}$ avec $u>0$, on a $f'=\frac{u'}{2\sqrt{u}}$. Ici $u'(x)=2x$, d'où
$$f'(x)=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Éliminer les autres propositions.**
- La proposition A, $\frac{1}{2\sqrt{x^2+1}}$, correspond à $\frac{u'}{2\sqrt{u}}$ avec $u'=1$ : le facteur $2x$ a été oublié.
- La proposition C, $\frac{2x}{\sqrt{x^2+1}}$, n'a pas simplifié le facteur $2$ du numérateur avec celui du dénominateur.
- La proposition D, $\frac{x}{2\sqrt{x^2+1}}$, garde un facteur $2$ en trop au dénominateur.
Seule la proposition B est correcte.

**Étape 4 — Vérification.**
En $x=0$, la formule donne $f'(0)=0$, ce qui est cohérent avec le fait que $x^2+1$ est minimal en $0$. Pour $x>0$, $f'(x)>0$ : $f$ est croissante sur $[0\,;\,+\infty[$, ce qui est normal puisque $x^2+1$ augmente.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{x}{\sqrt{x^2+1}}$ ».
`,
  "tle-derivation-convexite-ex2": r`
**Étape 1 — Poser la fonction composée.**
La fonction $f(x)=e^{x^2-3x}$ s'écrit $f=e^{u}$ avec $u(x)=x^2-3x$. La fonction exponentielle est dérivable sur $\mathbb{R}$ et $u$ est un polynôme dérivable sur $\mathbb{R}$ : par composition, $f$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Dériver $u$ puis appliquer la formule.**
On a $u'(x)=2x-3$. La formule de dérivation d'une composée donne $(e^{u})'=u'e^{u}$, donc
$$f'(x)=(2x-3)e^{x^2-3x}=(2x-3)\operatorname{exp}(x^2-3x).$$

**Étape 3 — Vérifier la cohérence du résultat.**
La fonction $f$ est croissante lorsque $f'(x)\ge 0$. Comme $e^{x^2-3x}>0$ pour tout réel $x$, le signe de $f'(x)$ est celui de $2x-3$ : $f$ est décroissante sur $]-\infty\,;\,\frac32]$ et croissante sur $[\frac32\,;\,+\infty[$. C'est bien cohérent avec le fait que $u(x)=x^2-3x$ atteint son minimum en $x=\frac32$ et que la fonction exponentielle est croissante.

**Étape 4 — Contrôler sur une valeur.**
En $x=0$, la formule donne $f'(0)=(-3)e^{0}=-3$, ce qui correspond au coefficient directeur de la tangente à la courbe au point $(0\,;\,1)$.

> **Conclusion.** La dérivée de $f$ est $\boxed{(2x-3)\operatorname{exp}(x^2-3x)}$.
`,
  "tle-derivation-convexite-ex3": r`
**Étape 1 — Dériver une première fois.**
La fonction $f(x)=x^3-6x^2+5x-1$ est un polynôme, donc dérivable sur $\mathbb{R}$ :
$$f'(x)=3x^2-12x+5.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'$, on obtient
$$f''(x)=6x-12.$$
La fonction $f''$ est affine et strictement croissante. Elle s'annule lorsque
$$6x-12=0 \iff 6x=12 \iff x=2.$$

**Étape 3 — Étudier le signe de $f''$.**
Pour $x<2$, on a $6x-12<0$, donc $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,2]$. Pour $x>2$, on a $6x-12>0$, donc $f''(x)>0$ : $f$ est convexe sur $[2\,;\,+\infty[$. La dérivée seconde change bien de signe en $x=2$ : la courbe admet un point d'inflexion d'abscisse $2$.

**Étape 4 — Calculer l'ordonnée du point d'inflexion.**
$$f(2)=2^3-6\times 2^2+5\times 2-1=8-24+10-1=-7.$$
Le point d'inflexion est donc $I(2\,;\,-7)$.

> **Conclusion.** La courbe admet un point d'inflexion d'abscisse $\boxed{2}$ (le point est $(2\,;\,-7)$).
`,
  "tle-derivation-convexite-ex4": r`
**Étape 1 — Justifier la convexité de l'exponentielle.**
La fonction $f(x)=e^x$ est dérivable sur $\mathbb{R}$ et $f''(x)=e^x>0$ pour tout réel $x$. Elle est donc strictement convexe sur $\mathbb{R}$ : sa courbe est située au-dessus de chacune de ses tangentes.

**Étape 2 — Déterminer la tangente en $0$.**
On a $f(0)=e^0=1$ et $f'(0)=e^0=1$. La tangente au point d'abscisse $0$ a pour équation
$$y=f'(0)(x-0)+f(0)=1\times x+1=x+1.$$

**Étape 3 — En déduire l'inégalité.**
La courbe de l'exponentielle étant au-dessus de cette tangente, pour tout réel $x$ :
$$e^x \ge x+1.$$
L'égalité n'a lieu qu'au point de contact, c'est-à-dire en $x=0$.

**Étape 4 — Éliminer les autres propositions.**
- La proposition A, $e^x \le 1+x$, est l'inégalité contraire : en $x=1$, $e^1 \approx 2{,}718$ alors que $1+1=2$, donc $e^1>2$ et A est fausse.
- La proposition C, $e^x \le x$, est fausse dès que $x=0$ : elle donnerait $1 \le 0$.
- La proposition D, $e^x \ge 1+x^2$, est fausse en $x=-1$ : $e^{-1} \approx 0{,}368$ alors que $1+(-1)^2=2$.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x \ge 1+x$ ».
`,
  "tle-derivation-convexite-ex5": r`
**Étape 1 — Calculer la dérivée première.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=\ln x$ est dérivable et
$$f'(x)=\frac{1}{x}.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=\frac{1}{x}=x^{-1}$ à l'aide de $(x^n)'=n x^{n-1}$ avec $n=-1$ :
$$f''(x)=-1\times x^{-2}=-\frac{1}{x^2}.$$
Pour tout $x>0$, on a $x^2>0$, donc $f''(x)<0$.

**Étape 3 — Conclure sur la convexité.**
Sur un intervalle, une fonction deux fois dérivable dont la dérivée seconde est négative est concave : sa dérivée première est décroissante et sa courbe est située en dessous de ses tangentes. La fonction $\ln$ est donc concave sur $]0\,;\,+\infty[$.

**Étape 4 — Éliminer les autres propositions.**
- La proposition A, « convexe », est l'inverse de la conclusion.
- La proposition C est fausse : $f''(x)=-\frac{1}{x^2}$ est strictement négative sur tout $]0\,;\,+\infty[$ et ne change jamais de signe.
- La proposition D est fausse : le signe de $f''$ montre justement que la fonction est concave sur tout l'intervalle.

> **Conclusion.** La bonne réponse est la proposition B : « Concave sur $]0\,;\,+\infty[$ ».
`,
  "tle-derivation-convexite-ex6": r`
**Étape 1 — Vérifier le domaine et la dérivabilité.**
Pour tout réel $x$, on a $x^2+1\ge 1>0$. La fonction $u(x)=x^2+1$ est dérivable et strictement positive sur $\mathbb{R}$, et la fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$. Par composition, $f(x)=\ln(x^2+1)$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule $(\ln u)'=\frac{u'}{u}$.**
Ici $u(x)=x^2+1$, donc $u'(x)=2x$. On obtient
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2+1}.$$

**Étape 3 — Vérifier la cohérence du résultat.**
Le dénominateur $x^2+1$ est toujours strictement positif, donc $f'(x)$ a le signe de $2x$ : $f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$. C'est cohérent car $u(x)=x^2+1$ est minimal en $0$ et la fonction $\ln$ est croissante. En particulier, $f'(0)=0$.

> **Conclusion.** La dérivée de $f$ est $\boxed{2x/(x^2+1)}$, c'est-à-dire $f'(x)=\frac{2x}{x^2+1}$ pour tout réel $x$.
`,
  "tle-derivation-convexite-ex7": r`
**Étape 1 — Identifier la fonction composée.**
On a $f(x)=\ln(x^2+1)=\ln(u(x))$ avec $u(x)=x^2+1$. Pour tout réel $x$, $u(x)\ge 1>0$, donc $f$ est définie sur $\mathbb{R}$. La fonction $u$ est dérivable sur $\mathbb{R}$ et la fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$ : par composition, $f$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Calculer $u'$ puis $f'$.**
On a $u'(x)=2x$. La formule de dérivation d'une fonction composée, $(\ln u)'=\frac{u'}{u}$, donne
$$f'(x)=\frac{2x}{x^2+1}.$$

**Étape 3 — Contrôler le résultat.**
Le dénominateur est strictement positif, donc $f'$ a le signe de $x$ : $f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$, ce qui est cohérent avec le minimum de $u(x)=x^2+1$ en $0$. En $x=1$, on obtient $f'(1)=\frac{2\times 1}{1^2+1}=\frac{2}{2}=1$.

> **Conclusion.** Sur $\mathbb{R}$, $f'(x)=\boxed{2x/(x^2+1)}$.
`,
  "tle-derivation-convexite-ex8": r`
**Étape 1 — Identifier la fonction composée.**
On a $f(x)=e^{3x}=e^{u(x)}$ avec $u(x)=3x$. La fonction $u$ est dérivable sur $\mathbb{R}$ et $u'(x)=3$ ; la fonction exponentielle est dérivable sur $\mathbb{R}$. Par composition, $f$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule $(e^u)'=u'e^u$.**
On obtient
$$f'(x)=u'(x)e^{u(x)}=3e^{3x}.$$

**Étape 3 — Éliminer les autres propositions.**
- La proposition B, $e^{3x}$, oublie le facteur $u'=3$.
- La proposition C, $3xe^{3x}$, ajoute un facteur $x$ qui n'a pas lieu d'être.
- La proposition D, $e^3$, est une constante : sa dérivée est nulle, et $e^{3x}$ ne doit pas être confondu avec $e^3$.
Seule la proposition A est correcte.

**Étape 4 — Vérification.**
En $x=0$, la formule donne $f'(0)=3e^0=3$. Or $f(0)=e^0=1$, donc la tangente en $0$ a pour équation $y=3x+1$. Au voisinage de $0$, $e^{3x}\approx 1+3x$, ce qui confirme le coefficient directeur $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $3e^{3x}$ ».
`,
  "tle-derivation-convexite-ex9": r`
**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=x^3-3x^2+2x+1$ est un polynôme, donc dérivable sur $\mathbb{R}$ :
$$f'(x)=3x^2-6x+2.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'$, on obtient
$$f''(x)=6x-6=6(x-1).$$

**Étape 3 — Étudier le signe de $f''$.**
Le facteur $6$ est positif, donc $f''(x)$ a le signe de $x-1$ :
- si $x<1$, alors $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,1]$ ;
- si $x>1$, alors $f''(x)>0$ : $f$ est convexe sur $[1\,;\,+\infty[$ ;
- $f''(1)=0$.

La dérivée seconde change de signe en $x=1$ : la courbe admet un point d'inflexion d'abscisse $1$.

**Étape 4 — Calculer l'ordonnée et vérifier.**
$$f(1)=1^3-3\times 1^2+2\times 1+1=1-3+2+1=1.$$
Le point d'inflexion est donc $I(1\,;\,1)$.

> **Conclusion.** L'abscisse du point d'inflexion est $\boxed{1}$ (le point est $(1\,;\,1)$).
`,
  "tle-derivation-convexite-ex10": r`
**Étape 1 — Rappeler la propriété de convexité.**
La fonction $f(x)=e^x$ est deux fois dérivable sur $\mathbb{R}$ et $f''(x)=e^x>0$ pour tout réel $x$. Elle est donc strictement convexe sur $\mathbb{R}$ : sa courbe est située au-dessus de chacune de ses tangentes.

**Étape 2 — Écrire l'équation de la tangente en $0$.**
On a $f(0)=e^0=1$ et $f'(x)=e^x$, donc $f'(0)=1$. La tangente au point d'abscisse $0$ a pour équation
$$y=f'(0)(x-0)+f(0)=1\times x+1=x+1.$$

**Étape 3 — En déduire l'inégalité.**
La courbe de l'exponentielle étant au-dessus de cette tangente, pour tout réel $x$ :
$$e^x \ge x+1,$$
avec égalité seulement au point de contact $x=0$.

**Étape 4 — Éliminer les autres propositions.**
- La proposition B, $e^x \le x+1$, est l'inégalité contraire : elle est fausse pour $x=1$ puisque $e\approx 2{,}718>2$.
- La proposition C, $e^x \ge 1-x$, est fausse quand $x$ est négatif : en $x=-1$, $e^{-1}\approx 0{,}368$ alors que $1-(-1)=2$.
- La proposition D, $e^x \le e^x+1$, est vraie pour tout $x$ mais elle est triviale (elle équivaut à $0\le 1$) et ne traduit pas la position de la courbe par rapport à sa tangente. Ce n'est pas l'inégalité issue de la convexité.

> **Conclusion.** La bonne réponse est la proposition A : « $e^x \ge x + 1$ ».
`,
  "tle-derivation-convexite-ex11": r`
**Étape 1 — Identifier le produit et son domaine.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=x^2\ln x$ est le produit de $u(x)=x^2$ et de $v(x)=\ln x$. Les fonctions $u$ et $v$ sont dérivables sur $]0\,;\,+\infty[$, donc $f$ l'est aussi.

**Étape 2 — Calculer les dérivées de $u$ et de $v$.**
On a
$$u'(x)=2x \qquad \text{et} \qquad v'(x)=\frac{1}{x}.$$

**Étape 3 — Appliquer la formule du produit $(uv)'=u'v+uv'$.**
Pour tout $x>0$,
$$f'(x)=2x\ln x+x^2\times\frac{1}{x}=2x\ln x+x.$$
On peut factoriser par $x$ : $f'(x)=x(2\ln x+1)$. Avec la notation $\operatorname{ln}$, on écrit $f'(x)=2x\operatorname{ln}(x)+x$.

**Étape 4 — Vérification.**
En $x=1$, la formule donne $f'(1)=2\times 1\times\ln 1+1=0+1=1$. Or $u'(1)v(1)+u(1)v'(1)=2\times 0+1\times 1=1$, ce qui est cohérent.

> **Conclusion.** La dérivée de $f$ est $\boxed{2x\operatorname{ln}(x)+x}$ (soit $x(2\ln x+1)$).
`,
  "tle-derivation-convexite-ex12": r`
**Étape 1 — Poser l'équation auxiliaire.**
L'équation $e^x=x+2$ équivaut à $e^x-x-2=0$. Posons $g(x)=e^x-x-2$, définie et dérivable sur $\mathbb{R}$. On cherche le nombre de zéros de $g$.

**Étape 2 — Étudier les variations de $g$.**
On a
$$g'(x)=e^x-1 \qquad \text{et} \qquad g''(x)=e^x.$$
Comme $g''(x)>0$ pour tout réel $x$, $g'$ est strictement croissante sur $\mathbb{R}$. Or $g'(0)=e^0-1=0$, donc :
- si $x<0$, alors $g'(x)<0$ et $g$ est strictement décroissante sur $]-\infty\,;\,0]$ ;
- si $x>0$, alors $g'(x)>0$ et $g$ est strictement croissante sur $[0\,;\,+\infty[$.

Le minimum de $g$ est donc atteint en $0$ et vaut $g(0)=e^0-0-2=1-2=-1<0$.

**Étape 3 — Calculer les limites.**
Quand $x\to+\infty$, $e^x$ l'emporte sur $x+2$ (par croissances comparées, $xe^{-x}\to 0$), donc $g(x)\to+\infty$. Quand $x\to-\infty$, $e^x\to 0$ et $-x-2\to+\infty$, donc $g(x)\to+\infty$.

**Étape 4 — Appliquer le théorème des valeurs intermédiaires.**
- Sur $]-\infty\,;\,0]$, $g$ est continue et strictement décroissante de $+\infty$ à $-1<0$ : elle s'annule donc exactement une fois. On peut encadrer ce zéro : $g(-2)=e^{-2}+2-2=e^{-2}>0$ et $g(-1)=e^{-1}-1<0$, donc il est dans $]-2\,;\,-1[$.
- Sur $[0\,;\,+\infty[$, $g$ est continue et strictement croissante de $-1<0$ à $+\infty$ : elle s'annule donc exactement une fois. En effet, $g(1)=e-3<0$ et $g(2)=e^2-4>0$, donc ce zéro est dans $]1\,;\,2[$.

Comme $g(0)=-1\ne 0$, ces deux zéros sont distincts et il n'y en a pas d'autre. L'équation admet exactement deux solutions réelles.

> **Conclusion.** L'équation $e^x=x+2$ possède exactement $\boxed{2}$ solutions réelles.
`,
  "tle-derivation-convexite-ex13": r`
**Question 1 — Dérivées et convexité de $f$.**

**Étape 1 — Calculer $f'$ puis $f''$.**
La fonction $f(x)=e^x-x-1$ est dérivable sur $\mathbb{R}$. On a
$$f'(x)=e^x-1, \qquad f''(x)=e^x.$$

**Étape 2 — Conclure à la convexité.**
Pour tout réel $x$, $e^x>0$, donc $f''(x)>0$ sur $\mathbb{R}$ : la fonction $f$ est strictement convexe sur $\mathbb{R}$.

**Question 2 — Variations de $f$ et inégalité $e^x \ge 1+x$.**

**Étape 1 — Étudier le signe de $f'(x)$.**
Comme la fonction exponentielle est strictement croissante et $e^0=1$ :
$$f'(x)>0 \iff e^x>1 \iff x>0, \qquad f'(x)=0 \iff x=0, \qquad f'(x)<0 \iff x<0.$$

**Étape 2 — Dresser le tableau de variations.**
La fonction $f$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$. Son minimum est atteint en $0$ et vaut
$$f(0)=e^0-0-1=1-1=0.$$
On peut noter que $f(x)\to+\infty$ quand $x\to+\infty$ et quand $x\to-\infty$ (car $e^x\to 0$ et $-x\to+\infty$).

**Étape 3 — En déduire l'inégalité.**
Le minimum de $f$ sur $\mathbb{R}$ étant $0$, on a $f(x)\ge 0$ pour tout réel $x$, c'est-à-dire
$$e^x-x-1\ge 0 \iff e^x \ge 1+x.$$
L'égalité a lieu seulement en $x=0$, point de contact de la courbe avec sa tangente d'équation $y=x+1$.

**Question 3 — Étude de $g$ sur $[0\,;\,+\infty[$.**

**Étape 1 — Calculer $g'$ et $g''$.**
Pour $g(x)=e^x-1-x-\frac{x^2}{2}$, on dérive terme à terme :
$$g'(x)=e^x-1-x, \qquad g''(x)=e^x-1.$$

**Étape 2 — Étudier le signe de $g''$ sur $[0\,;\,+\infty[$.**
Pour $x\ge 0$, on a $e^x\ge e^0=1$ car l'exponentielle est croissante. Donc $g''(x)=e^x-1\ge 0$, avec égalité seulement en $x=0$. La fonction $g'$ est donc croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Montrer que $g'(x)\ge 0$.**
On calcule $g'(0)=e^0-1-0=0$. La fonction $g'$ étant croissante sur $[0\,;\,+\infty[$, pour tout $x\ge 0$ :
$$g'(x)\ge g'(0)=0.$$
On peut aussi remarquer que $g'(x)=e^x-1-x=f(x)\ge 0$ d'après la question 2.

**Étape 4 — Montrer que $g(x)\ge 0$.**
La fonction $g$ est croissante sur $[0\,;\,+\infty[$ puisque $g'(x)\ge 0$. Par conséquent, pour tout $x\ge 0$ :
$$g(x)\ge g(0)=e^0-1-0-\frac{0^2}{2}=1-1=0.$$

**Question 4 — Établir l'inégalité et identifier le minorant.**

**Étape 1 — Réécrire l'inégalité de la question 3.**
Pour tout $x\ge 0$, $g(x)\ge 0$ s'écrit
$$e^x-1-x-\frac{x^2}{2}\ge 0 \iff e^x-1-x\ge \frac{x^2}{2}.$$

**Étape 2 — Diviser par $x^2$ pour $x>0$.**
Pour $x>0$, on a $x^2>0$ : la division par $x^2$ conserve le sens de l'inégalité. Ainsi
$$\frac{e^x-1-x}{x^2}\ge \frac{1}{2}.$$
Le minorant obtenu est donc $\frac{1}{2}=0{,}5$. En fait l'inégalité est stricte pour $x>0$, et $0{,}5$ est le meilleur minorant possible car le quotient tend vers $\frac{1}{2}$ quand $x$ tend vers $0^+$.

> **Conclusion.** Le minorant obtenu est $\boxed{0{,}5}$ (c'est-à-dire $\frac{1}{2}$).
`,
  "tle-derivation-convexite-ex14": r`
**Question 1 — Dérivées, variations et limites de $f$.**

**Étape 1 — Calculer $f'(x)$.**
La fonction $f(x)=xe^{-x}$ est le produit de $u(x)=x$ et de $v(x)=e^{-x}$. On a $u'(x)=1$ et $v'(x)=-e^{-x}$ (car $(e^{-x})'=-e^{-x}$). La formule $(uv)'=u'v+uv'$ donne
$$f'(x)=1\times e^{-x}+x\times(-e^{-x})=(1-x)e^{-x}.$$

**Étape 2 — Calculer $f''(x)$.**
On dérive $f'(x)=(1-x)e^{-x}$ comme un produit : la dérivée de $1-x$ est $-1$, celle de $e^{-x}$ est $-e^{-x}$. D'où
$$f''(x)=-e^{-x}+(1-x)(-e^{-x})=(-1-1+x)e^{-x}=(x-2)e^{-x}.$$

**Étape 3 — Dresser le tableau de variations.**
Comme $e^{-x}>0$ pour tout réel $x$, $f'(x)$ a le signe de $1-x$ : positif pour $x<1$, nul en $x=1$, négatif pour $x>1$. Ainsi $f$ est strictement croissante sur $]-\infty\,;\,1]$ et strictement décroissante sur $[1\,;\,+\infty[$.

**Étape 4 — Déterminer les limites.**
- Quand $x\to-\infty$, $x\to-\infty$ et $e^{-x}\to+\infty$, donc $f(x)=xe^{-x}\to-\infty$.
- Quand $x\to+\infty$, par croissances comparées, $\lim_{x\to+\infty}xe^{-x}=0$ (car $e^{-x}=\frac{1}{e^x}$).

**Question 2 — Convexité et point d'inflexion.**

**Étape 1 — Étudier le signe de $f''$.**
On a $f''(x)=(x-2)e^{-x}$ et $e^{-x}>0$, donc $f''(x)$ a le signe de $x-2$. Ainsi $f''(x)<0$ pour $x<2$ et $f''(x)>0$ pour $x>2$.

**Étape 2 — Conclure sur la convexité.**
La fonction $f$ est concave sur $]-\infty\,;\,2]$ et convexe sur $[2\,;\,+\infty[$. La dérivée seconde s'annule et change de signe en $x=2$ : la courbe $\mathcal{C}$ admet un point d'inflexion en ce point.

**Étape 3 — Calculer les coordonnées du point d'inflexion.**
$$f(2)=2e^{-2}=\frac{2}{e^2}.$$
Le point d'inflexion est donc $I\left(2\,;\,\frac{2}{e^2}\right)$.

**Question 3 — Maximum global de $f$.**

**Étape 1 — Utiliser le tableau de variations.**
La fonction $f$ est croissante sur $]-\infty\,;\,1]$ puis décroissante sur $[1\,;\,+\infty[$ : elle admet donc un maximum global en $x=1$.

**Étape 2 — Calculer la valeur exacte de ce maximum.**
$$f(1)=1\times e^{-1}=e^{-1}=\frac{1}{e}.$$
En effet, $f(x)\le f(1)$ pour tout réel $x$. Les limites $-\infty$ en $-\infty$ et $0$ en $+\infty$ confirment que cette valeur $\frac{1}{e}\approx 0{,}368$ est bien le maximum global.

**Question 4 — Valeur approchée du maximum.**

**Étape 1 — Donner une valeur approchée de $e^{-1}$.**
On sait que $e\approx 2{,}71828$, donc
$$\frac{1}{e}\approx 0{,}367879.$$

**Étape 2 — Arrondir à $10^{-3}$.**
La quatrième décimale est $8$, donc on arrondit la troisième décimale par excès : $\frac{1}{e}\approx 0{,}368$ à $10^{-3}$ près.

> **Conclusion.** Le maximum de $f$ vaut $\frac{1}{e}\approx 0{,}367879$, soit $\boxed{0{,}368}$ arrondi à $10^{-3}$.
`,
  "tle-derivation-convexite-ex15": r`
**Étape 1 — Identifier la fonction composée.**
On a $f(x)=(2x-5)^4=u(x)^4$ avec $u(x)=2x-5$. La fonction $u$ est affine, donc dérivable sur $\mathbb{R}$, et $u'(x)=2$. La fonction $f$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule $(u^n)'=n\,u'\,u^{n-1}$.**
Avec $n=4$ :
$$f'(x)=4\times u'(x)\times u(x)^3=4\times 2\times(2x-5)^3=8(2x-5)^3.$$

**Étape 3 — Éliminer les autres propositions.**
- La proposition A, $4(2x-5)^3$, oublie le facteur $u'(x)=2$.
- La proposition B, $2(2x-5)^3$, ne correspond ni à $n$ ni à $n\times u'$.
- La proposition D, $8(2x-5)^4$, a conservé l'exposant $4$ au lieu de le diminuer à $3$.
Seule la proposition C est correcte.

**Étape 4 — Vérification.**
En développant, le terme de plus haut degré de $f(x)=(2x-5)^4$ est $(2x)^4=16x^4$, dont la dérivée est $64x^3$. Dans la formule $8(2x-5)^3$, le terme de plus haut degré est $8\times (2x)^3=8\times 8x^3=64x^3$ : les deux calculs concordent. De plus, en $x=3$, on obtient $f'(3)=8\times 1^3=8$.

> **Conclusion.** La bonne réponse est la proposition C : « $8(2x-5)^3$ ».
`,
  "tle-derivation-convexite-ex16": r`
**Étape 1 — Poser la fonction intermédiaire.**
On a $f(x)=(x^2+3)^2=u(x)^2$ avec $u(x)=x^2+3$. La fonction $u$ est un polynôme dérivable sur $\mathbb{R}$ et $u'(x)=2x$. La fonction $f$ est donc dérivable sur $\mathbb{R}$.

**Étape 2 — Calculer $f'(x)$.**
La formule $(u^2)'=2u\,u'$ donne
$$f'(x)=2(x^2+3)\times 2x=4x(x^2+3).$$

**Étape 3 — Évaluer en $x=1$.**
$$f'(1)=4\times 1\times(1^2+3)=4\times 4=16.$$

**Étape 4 — Vérification par développement.**
En développant le carré : $f(x)=x^4+6x^2+9$. En dérivant terme à terme :
$$f'(x)=4x^3+12x, \qquad f'(1)=4\times 1^3+12\times 1=4+12=16.$$
On retrouve bien le même résultat.

> **Conclusion.** On a $f'(1)=\boxed{16}$.
`,
  "tle-derivation-convexite-ex17": r`
**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=-x^2+3x-1$ est un polynôme du second degré, dérivable sur $\mathbb{R}$ :
$$f'(x)=-2x+3.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'$, on obtient
$$f''(x)=-2.$$

**Étape 3 — Conclure sur la convexité.**
Pour tout réel $x$, $f''(x)=-2<0$ : la dérivée seconde est strictement négative sur $\mathbb{R}$. La fonction $f$ est donc strictement concave sur $\mathbb{R}$. Concrètement, sa représentation graphique est une parabole tournée vers le bas, située en dessous de toutes ses tangentes.

**Étape 4 — Éliminer les autres propositions.**
- La proposition B, « $f$ est convexe sur $\mathbb{R}$ », est l'inverse de la conclusion.
- La proposition C affirme que $f$ serait convexe sur $[0\,;\,+\infty[$ seulement : c'est faux, car $f''(x)=-2<0$ pour tout $x$, y compris pour $x\ge 0$, donc la fonction n'est convexe sur aucun intervalle.
- La proposition D est fausse : le signe constant de $f''$ montre que $f$ est concave (donc ni convexe, ni sans convexité définie) sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est concave sur $\mathbb{R}$ ».
`,
  "tle-derivation-convexite-ex18": r`
**Étape 1 — Calculer l'image de $2$ par $f$.**
On a $f(x)=x^2-3x$, donc
$$f(2)=2^2-3\times 2=4-6=-2.$$
Le point de tangence est $A(2\,;\,-2)$.

**Étape 2 — Calculer le nombre dérivé $f'(2)$.**
La fonction $f$ est un polynôme, donc dérivable sur $\mathbb{R}$, avec
$$f'(x)=2x-3.$$
Ainsi $f'(2)=2\times 2-3=4-3=1$. Le coefficient directeur de la tangente vaut $1$.

**Étape 3 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $a=2$ a pour équation $y=f'(2)(x-2)+f(2)$, soit
$$y=1\times(x-2)+(-2)=x-2-2=x-4.$$

**Étape 4 — Vérification.**
La droite $y=x-4$ passe bien par $A(2\,;\,-2)$ puisque $2-4=-2$, et son coefficient directeur est $1=f'(2)$. Pour $x=0$, elle coupe l'axe des ordonnées en $(0\,;\,-4)$.

> **Conclusion.** L'équation de la tangente est $\boxed{y = x - 4}$.
`,
  "tle-derivation-convexite-ex19": r`
**Étape 1 — Rappeler le critère de convexité.**
Une fonction deux fois dérivable sur $\mathbb{R}$ est convexe sur $\mathbb{R}$ si et seulement si sa dérivée seconde est positive ou nulle sur $\mathbb{R}$. On calcule donc $f''$ pour chaque fonction.

**Étape 2 — Étudier $f$, $g$ et $h$.**
- $f(x)=x^2+3x-1$ : $f'(x)=2x+3$ et $f''(x)=2>0$. Donc $f$ est convexe sur $\mathbb{R}$ : la proposition A est correcte.
- $g(x)=e^{-x}$ : $g'(x)=-e^{-x}$ et $g''(x)=e^{-x}>0$ pour tout réel $x$. Donc $g$ est convexe sur $\mathbb{R}$ : la proposition B est correcte.
- $h(x)=-x^2+1$ : $h'(x)=-2x$ et $h''(x)=-2<0$. Donc $h$ est concave sur $\mathbb{R}$ : la proposition C est fausse.

**Étape 3 — Étudier $k$ et $m$.**
- $k(x)=x^3$ : $k'(x)=3x^2$ et $k''(x)=6x$. Pour $x<0$, $k''(x)<0$ et $k$ est concave ; pour $x>0$, $k''(x)>0$ et $k$ est convexe. La fonction $k$ n'est donc pas convexe sur $\mathbb{R}$ entier (elle ne l'est que sur $[0\,;\,+\infty[$) : la proposition D est fausse.
- $m(x)=e^{2x}$ : $m'(x)=2e^{2x}$ et $m''(x)=4e^{2x}>0$ pour tout réel $x$. Donc $m$ est convexe sur $\mathbb{R}$ : la proposition E est correcte.

**Étape 4 — Bilan.**
Seules les fonctions $f$, $g$ et $m$ sont convexes sur $\mathbb{R}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x^2+3x-1$ », la proposition B : « $g(x)=e^{-x}$ » et la proposition E : « $m(x)=e^{2x}$ ».
`,
  "tle-derivation-convexite-ex20": r`
**Étape 1 — Calculer la dérivée seconde.**
La fonction $f(x)=x^4-4x^3$ est un polynôme, donc deux fois dérivable sur $\mathbb{R}$. On a
$$f'(x)=4x^3-12x^2, \qquad f''(x)=12x^2-24x=12x(x-2).$$

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde s'annule pour $x=0$ et $x=2$. Le facteur $12$ étant positif, $f''(x)$ a le signe du produit $x(x-2)$ :
- pour $x<0$, $x<0$ et $x-2<0$, donc $f''(x)>0$ ;
- pour $0<x<2$, $x>0$ et $x-2<0$, donc $f''(x)<0$ ;
- pour $x>2$, $x>0$ et $x-2>0$, donc $f''(x)>0$.

**Étape 3 — Identifier les points d'inflexion.**
La dérivée seconde change de signe en $x=0$ (de positif à négatif) et en $x=2$ (de négatif à positif). La courbe admet donc exactement deux points d'inflexion. Leurs coordonnées sont :
$$f(0)=0 \quad \text{et} \quad f(2)=2^4-4\times 2^3=16-32=-16,$$
soit les points $(0\,;\,0)$ et $(2\,;\,-16)$.

**Étape 4 — Éliminer les autres propositions.**
Les propositions A, B et D annoncent respectivement $0$, $1$ ou $3$ points d'inflexion, alors que $f''$ ne change de signe qu'en deux valeurs distinctes. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».
`,
  "tle-derivation-convexite-ex21": r`
**Étape 1 — Rappeler les caractérisations de la convexité.**
Pour une fonction $f$ deux fois dérivable sur un intervalle $I$ :
- $f$ est convexe sur $I$ si et seulement si $f'$ est croissante sur $I$, ce qui équivaut à $f''(x)\ge 0$ pour tout $x\in I$. Dans ce cas, la courbe de $f$ est au-dessus de chacune de ses tangentes et au-dessous de ses cordes.
- $f$ est concave sur $I$ si et seulement si $f'$ est décroissante sur $I$, ce qui équivaut à $f''(x)\le 0$ pour tout $x\in I$.
- Un point d'inflexion en $a$ correspond à un changement de signe de $f''$ au voisinage de $a$.

**Étape 2 — Analyser les affirmations A et B.**
- A est vraie : si $f''(x)\ge 0$ pour tout $x\in I$, alors $f$ est convexe sur $I$, donc sa courbe est située au-dessus de chacune de ses tangentes sur $I$.
- B est vraie : si $f$ est concave sur $I$, alors $f'$ est décroissante sur $I$ (et $f''\le 0$ sur $I$).

**Étape 3 — Analyser l'affirmation C.**
C est fausse : la condition $f''(a)=0$ est nécessaire mais pas suffisante pour avoir un point d'inflexion, il faut que $f''$ change de signe en $a$. Contre-exemple : $f(x)=x^4$ sur $\mathbb{R}$. On a $f''(x)=12x^2$, donc $f''(0)=0$, mais $f''(x)\ge 0$ sur $\mathbb{R}$ ne change pas de signe. La fonction est convexe sur $\mathbb{R}$ et il n'y a pas de point d'inflexion en $0$.

**Étape 4 — Analyser les affirmations D et E.**
- D est vraie : la fonction $f(x)=e^{-x}$ est convexe sur $\mathbb{R}$ car $f''(x)=e^{-x}>0$, et elle est strictement décroissante sur $\mathbb{R}$ car $f'(x)=-e^{-x}<0$. Une fonction convexe peut donc être décroissante.
- E est fausse : la courbe d'une fonction convexe est située au-dessous de ses cordes. C'est la courbe d'une fonction concave qui est située au-dessus de ses cordes.

**Étape 5 — Bilan.**
Les affirmations A, B et D sont vraies ; les affirmations C et E sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''(x) \ge 0$ pour tout $x \in I$, alors la courbe de $f$ est située au-dessus de chacune de ses tangentes sur $I$. », la proposition B : « Si $f$ est concave sur $I$, alors $f'$ est décroissante sur $I$. » et la proposition D : « Une fonction convexe sur $I$ peut être décroissante sur $I$. »
`,
  "tle-derivation-convexite-ex22": r`
**Étape 1 — Identifier le quotient et son domaine.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=\frac{\ln x}{x}$ est le quotient de $u(x)=\ln x$ par $v(x)=x$. Les fonctions $u$ et $v$ sont dérivables sur $]0\,;\,+\infty[$ et $v(x)=x\neq 0$, donc $f$ est dérivable sur $]0\,;\,+\infty[$, avec
$$u'(x)=\frac{1}{x} \qquad \text{et} \qquad v'(x)=1.$$

**Étape 2 — Appliquer la formule $(u/v)'=\frac{u'v-uv'}{v^2}$.**
Pour tout $x>0$,
$$f'(x)=\frac{\frac{1}{x}\times x-\ln x\times 1}{x^2}=\frac{1-\ln x}{x^2}.$$
Ainsi, avec la notation $\operatorname{ln}$, on peut écrire $f'(x)=(1-\operatorname{ln}(x))/x^2$.

**Étape 3 — Contrôler le signe de $f'$.**
Le dénominateur $x^2$ est strictement positif, donc $f'(x)$ a le signe de $1-\ln x$ : positif pour $0<x<e$, nul en $x=e$, négatif pour $x>e$. La fonction $f$ est donc croissante sur $]0\,;\,e]$ et décroissante sur $[e\,;\,+\infty[$ : c'est cohérent avec l'allure de la courbe de $x\mapsto\frac{\ln x}{x}$.

> **Conclusion.** La dérivée de $f$ est $\boxed{(1-\operatorname{ln}(x))/x^2}$, soit $f'(x)=\frac{1-\ln x}{x^2}$ pour tout $x>0$.
`,
  "tle-derivation-convexite-ex23": r`
**Étape 1 — Identifier $u$ et vérifier la dérivabilité en $1$.**
On a $f(x)=\sqrt{x^2+3x}=\sqrt{u(x)}$ avec $u(x)=x^2+3x$. En $x=1$, $u(1)=1^2+3\times 1=4>0$. La fonction $u$ est dérivable sur $\mathbb{R}$ et la fonction racine carrée est dérivable sur $]0\,;\,+\infty[$ : par composition, $f$ est dérivable au voisinage de $1$, avec $u'(x)=2x+3$.

**Étape 2 — Calculer $f'(x)$.**
Pour $u(x)>0$, la formule $(\sqrt u)'=\frac{u'}{2\sqrt u}$ donne
$$f'(x)=\frac{2x+3}{2\sqrt{x^2+3x}}.$$

**Étape 3 — Évaluer en $x=1$.**
$$f'(1)=\frac{2\times 1+3}{2\sqrt{1^2+3\times 1}}=\frac{5}{2\sqrt{4}}=\frac{5}{2\times 2}=\frac{5}{4}=1{,}25.$$

**Étape 4 — Vérification.**
La quantité sous la racine vaut $4$ en $x=1$, donc $\sqrt{4}=2$ et le dénominateur vaut bien $4$. Le numérateur $2x+3$ vaut $5$ en $x=1$. Le quotient est donc $\frac{5}{4}$, positif, ce qui est cohérent avec une fonction croissante au voisinage de $1$.

> **Conclusion.** On a $f'(1)=\boxed{1{,}25}$ (c'est-à-dire $\frac{5}{4}$).
`,
  "tle-derivation-convexite-ex24": r`
**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=xe^x$ est le produit de $u(x)=x$ et de $v(x)=e^x$. On a $u'(x)=1$ et $v'(x)=e^x$. La formule $(uv)'=u'v+uv'$ donne
$$f'(x)=1\times e^x+x\times e^x=(x+1)e^x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=(x+1)e^x$ comme un produit : la dérivée de $x+1$ est $1$, celle de $e^x$ est $e^x$. Ainsi
$$f''(x)=1\times e^x+(x+1)e^x=(x+2)e^x.$$

**Étape 3 — Étudier le signe de $f''$.**
Pour tout réel $x$, $e^x>0$, donc $f''(x)$ a le signe de $x+2$ :
- si $x<-2$, alors $f''(x)<0$ ;
- si $x=-2$, alors $f''(-2)=0$ ;
- si $x>-2$, alors $f''(x)>0$.

La dérivée seconde change de signe en $-2$ : la convexité change (fonction concave sur $]-\infty\,;\,-2]$, convexe sur $[-2\,;\,+\infty[$) et la courbe admet un point d'inflexion d'abscisse $-2$.

**Étape 4 — Calculer l'ordonnée du point d'inflexion.**
$$f(-2)=-2e^{-2}=-\frac{2}{e^2}.$$
Le point d'inflexion est donc $\left(-2\,;\,-\frac{2}{e^2}\right)$.

> **Conclusion.** L'abscisse du point d'inflexion est $\boxed{-2}$.
`,
  "tle-derivation-convexite-ex25": r`
**Étape 1 — Calculer la dérivée première.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=x+\frac{1}{x}$ est dérivable et
$$f'(x)=1-\frac{1}{x^2}.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=1-x^{-2}$ :
$$f''(x)=-(-2)x^{-3}=\frac{2}{x^3}.$$

**Étape 3 — Étudier le signe de $f''$ et conclure.**
Pour tout $x>0$, on a $x^3>0$, donc $f''(x)=\frac{2}{x^3}>0$. La dérivée seconde est strictement positive sur $]0\,;\,+\infty[$ : la fonction $f$ est strictement convexe sur cet intervalle. Sa dérivée $f'$ est strictement croissante et sa courbe est située au-dessus de ses tangentes.

**Étape 4 — Vérification par une valeur.**
Prenons $x=0{,}5$ et $x=2$. On a $f(0{,}5)=0{,}5+2=2{,}5$ et $f(2)=2+0{,}5=2{,}5$. Le point milieu de la corde joignant les points d'abscisses $0{,}5$ et $2$ a pour coordonnées $(1{,}25\,;\,2{,}5)$, tandis que $f(1{,}25)=1{,}25+\frac{1}{1{,}25}=1{,}25+0{,}8=2{,}05<2{,}5$ : la courbe est bien en dessous de la corde, ce qui est cohérent avec la convexité.

> **Conclusion.** La fonction $f$ est strictement **convexe** sur $]0\,;\,+\infty[$.
`,
  "tle-derivation-convexite-ex26": r`
**Étape 1 — Calculer la dérivée.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=x-2\sqrt{x}$ est dérivable. Comme $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$, on obtient
$$f'(x)=1-2\times\frac{1}{2\sqrt{x}}=1-\frac{1}{\sqrt{x}}.$$

**Étape 2 — Mettre $f'(x)$ au même dénominateur.**
Pour $x>0$,
$$f'(x)=\frac{\sqrt{x}-1}{\sqrt{x}}.$$

**Étape 3 — Étudier le signe et les variations.**
Le dénominateur $\sqrt{x}$ est strictement positif, donc $f'(x)$ a le signe de $\sqrt{x}-1$ :
- si $0<x<1$, alors $\sqrt{x}<1$, donc $f'(x)<0$ : $f$ est strictement décroissante sur $]0\,;\,1]$ ;
- si $x=1$, alors $f'(1)=0$ ;
- si $x>1$, alors $\sqrt{x}>1$, donc $f'(x)>0$ : $f$ est strictement croissante sur $[1\,;\,+\infty[$.

**Étape 4 — Calculer le minimum.**
La fonction $f$ atteint donc son minimum en $x=1$, et ce minimum vaut
$$f(1)=1-2\sqrt{1}=1-2=-1.$$
On peut vérifier que $f(4)=4-2\times 2=0>-1$ et que $f(0{,}25)=0{,}25-2\times 0{,}5=-0{,}75>-1$, ce qui confirme que $-1$ est bien le minimum.

> **Conclusion.** La valeur minimale de $f$ sur $]0\,;\,+\infty[$ est $\boxed{-1}$, atteinte en $x=1$.
`,
  "tle-derivation-convexite-ex27": r`
**Étape 1 — Calculer la dérivée et la tangente en $a$.**
La fonction $g(x)=\sqrt{x}$ est dérivable sur $]0\,;\,+\infty[$ avec $g'(x)=\frac{1}{2\sqrt{x}}$. Pour $a>0$, la tangente à la courbe au point d'abscisse $a$ a pour équation
$$y=g(a)+g'(a)(x-a)=\sqrt{a}+\frac{1}{2\sqrt{a}}(x-a).$$

**Étape 2 — Simplifier l'équation de la tangente.**
En réduisant au même dénominateur $2\sqrt{a}$ :
$$y=\frac{2a+x-a}{2\sqrt{a}}=\frac{x+a}{2\sqrt{a}}.$$

**Étape 3 — Utiliser la concavité de la racine carrée.**
Pour $x>0$, on a
$$g''(x)=-\frac{1}{4x\sqrt{x}}<0.$$
La fonction racine carrée est donc strictement concave sur $]0\,;\,+\infty[$ (et par continuité concave sur $[0\,;\,+\infty[$). Sa courbe est située en dessous de ses tangentes : pour tout $x\ge 0$,
$$\sqrt{x}\le\frac{x+a}{2\sqrt{a}},$$
avec égalité seulement en $x=a$.

**Étape 4 — Éliminer les autres propositions.**
- La proposition A donne l'inégalité contraire, $\sqrt{x}\ge\frac{x+a}{2\sqrt{a}}$ : elle est fausse, par exemple en $x=0$ où elle donnerait $0\ge\frac{\sqrt{a}}{2}$, impossible car $a>0$.
- Les propositions B et D utilisent $x-a$ au lieu de $x+a$ : leur second membre ne vaut pas $\sqrt{a}$ en $x=a$, donc la droite correspondante ne passe pas par le point de tangence $(a\,;\,\sqrt{a})$.
- La proposition C est exactement l'inégalité obtenue. En y remplaçant $x$ par $b>0$ et en multipliant par $\sqrt{a}$, on retrouve l'inégalité classique $\sqrt{ab}\le\frac{a+b}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{x} \le \frac{x+a}{2\sqrt{a}}$ pour tout $x \ge 0$ ».
`,
  "tle-derivation-convexite-ex28": r`
**Étape 1 — Calculer les deux premières dérivées.**
La fonction $f(x)=x^3+ax^2+3x$ est un polynôme, donc deux fois dérivable sur $\mathbb{R}$ :
$$f'(x)=3x^2+2ax+3, \qquad f''(x)=6x+2a.$$

**Étape 2 — Écrire la condition nécessaire.**
Si la courbe admet un point d'inflexion d'abscisse $1$, alors la dérivée seconde s'annule en $1$ (elle doit changer de signe en passant par $1$). On doit donc avoir
$$f''(1)=0 \iff 6\times 1+2a=0 \iff 6+2a=0 \iff a=-3.$$

**Étape 3 — Vérifier la réciproque.**
Pour $a=-3$, la dérivée seconde vaut
$$f''(x)=6x-6=6(x-1).$$
Elle est strictement négative pour $x<1$ et strictement positive pour $x>1$ : elle change bien de signe en $x=1$. La courbe admet donc bien un point d'inflexion d'abscisse $1$ lorsque $a=-3$.

**Étape 4 — Contrôle complémentaire.**
Avec $a=-3$, on a $f'(x)=3x^2-6x+3=3(x-1)^2\ge 0$ : la fonction est croissante et sa tangente est horizontale en $x=1$, mais la courbure change de sens en ce point, ce qui confirme qu'il s'agit d'un point d'inflexion à tangente horizontale.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.
`,
  "tle-derivation-convexite-ex29": r`
**Étape 1 — Identifier le quotient.**
La fonction $f(x)=\frac{x}{x^2+1}$ est définie et dérivable sur $\mathbb{R}$ car $x^2+1\ge 1>0$. On pose $u(x)=x$ et $v(x)=x^2+1$, d'où
$$u'(x)=1 \qquad \text{et} \qquad v'(x)=2x.$$

**Étape 2 — Appliquer la formule du quotient.**
Pour tout réel $x$,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{1\times(x^2+1)-x\times 2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}.$$

**Étape 3 — Étudier le signe de $f'(x)$.**
Le dénominateur $(x^2+1)^2$ est strictement positif, donc $f'(x)$ a le signe de $1-x^2=(1-x)(1+x)$ :
- si $x<-1$, alors $1-x^2<0$ : $f$ est décroissante sur $]-\infty\,;\,-1]$ ;
- si $-1<x<1$, alors $1-x^2>0$ : $f$ est croissante sur $[-1\,;\,1]$ ;
- si $x>1$, alors $1-x^2<0$ : $f$ est décroissante sur $[1\,;\,+\infty[$.

**Étape 4 — Déterminer le maximum.**
D'après les variations, $f$ atteint son maximum en $x=1$, et ce maximum vaut
$$f(1)=\frac{1}{1^2+1}=\frac{1}{2}=0{,}5.$$
Vérification directe : pour tout réel $x$, $f(x)\le\frac{1}{2}\iff 2x\le x^2+1\iff x^2-2x+1\ge 0\iff (x-1)^2\ge 0$, ce qui est toujours vrai, avec égalité en $x=1$.

> **Conclusion.** La valeur maximale de $f$ sur $\mathbb{R}$ est $\boxed{0{,}5}$ (c'est-à-dire $\frac{1}{2}$), atteinte en $x=1$.
`,
};
