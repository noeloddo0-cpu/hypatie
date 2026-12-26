const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-integration` (Calcul intégral).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-integration-ex1": r`
**Étape 1 — Identifier la fonction à intégrer.**
On calcule l'intégrale définie $\int_0^1 x^2\,dx$. La fonction $f(x)=x^2$ est continue sur $[0\,;\,1]$, elle y admet donc des primitives. Pour tout entier $n \neq -1$, une primitive de $x^n$ est $\frac{x^{n+1}}{n+1}$ : ici $n=2$, donc une primitive de $x^2$ est $F(x)=\frac{x^3}{3}$.

**Étape 2 — Calculer l'intégrale.**
Par définition de l'intégrale, $\int_a^b f(x)\,dx = F(b)-F(a)$. Ainsi
$$\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1^3}{3} - \frac{0^3}{3} = \frac{1}{3} - 0 = \frac{1}{3}.$$

**Étape 3 — Vérification.**
La fonction $x \mapsto x^2$ est positive sur $[0\,;\,1]$ : son intégrale est donc l'aire du domaine sous la parabole entre $0$ et $1$. Comme $0 \le x^2 \le 1$ sur cet intervalle, cette aire est comprise entre $0$ et $1$, et $\frac{1}{3}$ est bien dans cet intervalle. De plus, en dérivant $F(x)=\frac{x^3}{3}$, on retrouve $F'(x)=x^2$. La valeur exacte est $\frac{1}{3} \approx 0{,}3333$.

> **Conclusion.** $\int_0^1 x^2\,dx = \boxed{\frac{1}{3}} \approx 0{,}333$.
`,
  "tle-integration-ex2": r`
**Étape 1 — Reconnaître la forme d'une primitive.**
On cherche une primitive de $f(x)=2x\,e^{x^2}$ sur $\mathbb{R}$. On sait que la dérivée de $e^{u}$ est $u'e^{u}$. Ici, posons $u(x)=x^2$ : alors $u'(x)=2x$, et l'on remarque que $f(x)=u'(x)\,e^{u(x)}$. Une primitive de $u'e^{u}$ est donc $e^{u}$.

**Étape 2 — Conclure avec $u(x)=x^2$.**
Une primitive de $f$ sur $\mathbb{R}$ est $F(x)=e^{x^2}$. Vérifions en dérivant : $F$ est dérivable comme composée de l'exponentielle et du polynôme $x^2$, et
$$F'(x)=2x\,e^{x^2}=f(x).$$

**Étape 3 — Éliminer les autres propositions.**
- Proposition A, $e^{x^2}$ : c'est celle que l'on vient de vérifier, $F'(x)=2x\,e^{x^2}$. Correcte.
- Proposition B, $\frac{1}{2}e^{x^2}$ : sa dérivée est $\frac{1}{2}\times 2x\,e^{x^2}=x\,e^{x^2}$, qui est la moitié de $f(x)$. Fausse.
- Proposition C, $2e^{x^2}$ : sa dérivée est $2\times 2x\,e^{x^2}=4x\,e^{x^2}$, le double de $f(x)$. Fausse.
- Proposition D, $x^2e^{x^2}$ : sa dérivée est $2x\,e^{x^2}+x^2\times 2x\,e^{x^2}=(2x+2x^3)e^{x^2}$, différente de $f(x)$. Fausse.

**Étape 4 — Vérification en un point.**
En $x=1$, $f(1)=2e$ et la dérivée de la proposition A vaut $F'(1)=2\times 1\times e^{1}=2e$. En $x=0$, $f(0)=0$ et $F'(0)=0$. La proposition A est donc la seule des quatre à proposer une primitive de $f$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{x^2}$ ».
`,
  "tle-integration-ex3": r`
**Étape 1 — Reconnaître la primitive de la fonction inverse.**
La fonction $f(x)=\frac{1}{x}$ est continue sur $[1\,;\,e]$, qui est inclus dans $]0\,;\,+\infty[$. Sur cet intervalle, une primitive de $\frac{1}{x}$ est $\ln x$, car $(\ln x)'=\frac{1}{x}$.

**Étape 2 — Appliquer la formule de l'intégrale définie.**
$$\int_1^e \frac{1}{x}\,dx = \left[\ln x\right]_1^e = \ln e - \ln 1.$$
Or $\ln e = 1$ (car $e^1=e$) et $\ln 1 = 0$ (car $e^0=1$). Donc
$$\int_1^e \frac{1}{x}\,dx = 1 - 0 = 1.$$

**Étape 3 — Vérification et interprétation.**
La fonction $x \mapsto \frac{1}{x}$ est strictement positive sur $[1\,;\,e]$, donc son intégrale est l'aire sous la courbe entre $x=1$ et $x=e$. Sur cet intervalle, $\frac{1}{e} \le \frac{1}{x} \le 1$, donc l'aire est comprise entre $\frac{1}{e}(e-1) \approx 0{,}63$ et $1\times(e-1)\approx 1{,}72$ : la valeur $1$ est cohérente. On peut aussi dériver $\ln x$ pour retrouver $\frac{1}{x}$.

> **Conclusion.** $\int_1^e \frac{1}{x}\,dx = \boxed{1}$.
`,
  "tle-integration-ex4": r`
**Étape 1 — Justifier que l'intégrale donne l'aire.**
La fonction $f(x)=x^2$ est continue et positive sur $[0\,;\,3]$ (pour tout réel $x$, $x^2 \ge 0$). Le domaine délimité par la courbe de $f$, l'axe des abscisses et les droites $x=0$ et $x=3$ a donc pour aire, en unités d'aire, $\int_0^3 x^2\,dx$.

**Étape 2 — Déterminer une primitive.**
Une primitive de $x^2$ est $F(x)=\frac{x^3}{3}$, car $F'(x)=\frac{3x^2}{3}=x^2$.

**Étape 3 — Calculer l'intégrale.**
$$\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{3^3}{3} - \frac{0^3}{3} = \frac{27}{3} - 0 = 9.$$

**Étape 4 — Vérification.**
Sur $[0\,;\,3]$, on a $x^2 \le 3x$ (car $3x-x^2=x(3-x) \ge 0$) : la parabole est sous la corde joignant les points $(0\,;\,0)$ et $(3\,;\,9)$. L'aire sous cette corde, celle du triangle de base $3$ et de hauteur $9$, vaut $\frac{3\times 9}{2}=13{,}5$. L'aire sous la parabole doit donc être inférieure à $13{,}5$ : la valeur $9$ est cohérente.

> **Conclusion.** L'aire vaut $\boxed{9}$ unités d'aire.
`,
  "tle-integration-ex5": r`
**Étape 1 — Poser l'intégration par parties.**
La fonction $x \mapsto \ln x$ est continue et dérivable sur $[1\,;\,e]$. On applique la formule d'intégration par parties $\int_a^b u\,v' = [uv]_a^b - \int_a^b u'\,v$ avec $u(x)=\ln x$ et $v'(x)=1$. On a alors $u'(x)=\frac{1}{x}$ et $v(x)=x$.

**Étape 2 — Appliquer la formule.**
$$\int_1^e \ln x\,dx = \left[x\ln x\right]_1^e - \int_1^e x \times \frac{1}{x}\,dx = \left[x\ln x\right]_1^e - \int_1^e 1\,dx.$$
Or $\left[x\ln x\right]_1^e = e\ln e - 1\ln 1 = e\times 1 - 0 = e$, et $\int_1^e 1\,dx = [x]_1^e = e-1$.

**Étape 3 — Conclure le calcul.**
$$\int_1^e \ln x\,dx = e - (e-1) = e - e + 1 = 1.$$

**Étape 4 — Vérification.**
Sur $[1\,;\,e]$, $\ln x \ge 0$ : l'intégrale est l'aire sous la courbe du logarithme entre $1$ et $e$. Comme $0 \le \ln x \le 1$ sur cet intervalle, cette aire est comprise entre $0$ et $e-1 \approx 1{,}718$, ce qui est cohérent avec la valeur $1$. Dériver $x\ln x - x$ redonne bien $\ln x$.

> **Conclusion.** $\int_1^e \ln x\,dx = \boxed{1}$.
`,
  "tle-integration-ex6": r`
**Étape 1 — Énoncer la formule de la valeur moyenne.**
Pour une fonction $f$ continue sur $[a\,;\,b]$ avec $a<b$, la valeur moyenne de $f$ sur $[a\,;\,b]$ est
$$\mu = \frac{1}{b-a}\int_a^b f(x)\,dx.$$
Ici $f(x)=2x$, $a=0$ et $b=2$, donc $b-a=2$.

**Étape 2 — Calculer l'intégrale.**
Une primitive de $2x$ est $x^2$. Donc
$$\int_0^2 2x\,dx = \left[x^2\right]_0^2 = 2^2 - 0^2 = 4.$$

**Étape 3 — Calculer la valeur moyenne.**
$$\mu = \frac{1}{2-0} \times 4 = \frac{4}{2} = 2.$$

**Étape 4 — Vérification.**
La fonction $f(x)=2x$ est affine : sa valeur moyenne sur $[0\,;\,2]$ est la moyenne de ses valeurs aux bornes, soit $\frac{f(0)+f(2)}{2} = \frac{0+4}{2}=2$. Les deux méthodes concordent. De plus, le graphe de $f$ est symétrique par rapport au point $(1\,;\,2)$ : la valeur moyenne $2$ est naturelle.

> **Conclusion.** La valeur moyenne de $f(x)=2x$ sur $[0\,;\,2]$ est $\boxed{2}$.
`,
  "tle-integration-ex7": r`
**Étape 1 — Choisir une primitive.**
On veut calculer $\int_0^1 x^2\,dx$. La fonction $x \mapsto x^2$ est continue sur $[0\,;\,1]$. La règle $\int x^n\,dx = \frac{x^{n+1}}{n+1}$ pour $n \neq -1$ donne, avec $n=2$, la primitive $F(x)=\frac{x^3}{3}$.

**Étape 2 — Évaluer entre les bornes.**
$$\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1^3}{3} - \frac{0^3}{3} = \frac{1}{3}.$$

**Étape 3 — Donner la valeur décimale.**
La valeur exacte est $\frac{1}{3}$. En divisant $1$ par $3$, on obtient $0{,}3333\ldots$, soit environ $0{,}333$ arrondi à $10^{-3}$. On vérifie que $F'(x)=x^2$ et que l'intégrale d'une fonction positive sur $[0\,;\,1]$ majorée par $1$ est bien comprise entre $0$ et $1$.

> **Conclusion.** $\int_0^1 x^2\,dx = \boxed{\frac{1}{3}} \approx 0{,}333$.
`,
  "tle-integration-ex8": r`
**Étape 1 — Identifier une primitive de $\frac{1}{x}$.**
La fonction $x \mapsto \frac{1}{x}$ est continue sur $[1\,;\,e] \subset ]0\,;\,+\infty[$. Sur cet intervalle, la fonction $\ln x$ est dérivable de dérivée $\frac{1}{x}$ : c'est donc une primitive de $\frac{1}{x}$.

**Étape 2 — Calculer l'intégrale définie.**
$$\int_1^e \frac{1}{x}\,dx = \left[\ln x\right]_1^e = \ln e - \ln 1.$$
Comme $\ln e = 1$ et $\ln 1 = 0$, on obtient
$$\int_1^e \frac{1}{x}\,dx = 1 - 0 = 1.$$

**Étape 3 — Vérification.**
La valeur exacte est $1$. On peut contrôler avec l'encadrement $\frac{1}{e} \le \frac{1}{x} \le 1$ sur $[1\,;\,e]$ : en intégrant, $\frac{e-1}{e} \approx 0{,}632 \le \int_1^e \frac{1}{x}\,dx \le e-1 \approx 1{,}718$. La valeur $1$ vérifie bien cet encadrement.

> **Conclusion.** $\int_1^e \frac{1}{x}\,dx = \boxed{1}$.
`,
  "tle-integration-ex9": r`
**Étape 1 — Faire apparaître la forme $u'e^{u}$.**
On calcule $\int_0^1 x\,e^{x^2}\,dx$. Posons $u(x)=x^2$, de sorte que $u'(x)=2x$. Alors
$$x\,e^{x^2} = \frac{1}{2}\times 2x\,e^{x^2} = \frac{1}{2}u'(x)e^{u(x)}.$$
Une primitive de $u'e^{u}$ est $e^{u}$, donc une primitive de $x\,e^{x^2}$ est $F(x)=\frac{1}{2}e^{x^2}$.

**Étape 2 — Calculer l'intégrale.**
$$\int_0^1 x\,e^{x^2}\,dx = \left[\frac{1}{2}e^{x^2}\right]_0^1 = \frac{1}{2}e^{1^2} - \frac{1}{2}e^{0^2} = \frac{e}{2} - \frac{1}{2} = \frac{e-1}{2}.$$

**Étape 3 — Donner la valeur arrondie.**
Avec $e \approx 2{,}71828$, on a $\frac{e-1}{2} \approx \frac{1{,}71828}{2} \approx 0{,}85914$. Arrondi à $10^{-3}$, cela donne $0{,}859$.

**Étape 4 — Vérification.**
La fonction $x \mapsto x\,e^{x^2}$ est positive sur $[0\,;\,1]$ et croissante (produit de fonctions positives croissantes). Son intégrale est donc comprise entre $0$ et $f(1)\times 1 = e \approx 2{,}718$ ; la valeur $0{,}859$ est cohérente. En dérivant $\frac{1}{2}e^{x^2}$, on retrouve bien $x\,e^{x^2}$.

> **Conclusion.** $\int_0^1 x\,e^{x^2}\,dx = \boxed{\frac{e-1}{2} \approx 0{,}859}$.
`,
  "tle-integration-ex10": r`
**Étape 1 — Rappeler la définition.**
Pour $f$ continue sur $[a\,;\,b]$, la valeur moyenne vaut $\frac{1}{b-a}\int_a^b f(x)\,dx$. Ici $f(x)=x^2$ sur $[0\,;\,3]$, donc $b-a=3$ et
$$\mu = \frac{1}{3}\int_0^3 x^2\,dx.$$

**Étape 2 — Calculer l'intégrale.**
Une primitive de $x^2$ est $\frac{x^3}{3}$, donc
$$\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9.$$

**Étape 3 — Calculer la valeur moyenne.**
$$\mu = \frac{1}{3} \times 9 = 3.$$

**Étape 4 — Vérification.**
Sur $[0\,;\,3]$, on a $0 \le x^2 \le 9$, donc la valeur moyenne doit être comprise entre $0$ et $9$. La valeur $3$ est bien dans cet intervalle (c'est d'ailleurs $f(\sqrt{3})$). On peut aussi remarquer que $f$ est croissante : la moyenne est supérieure à $f(0)=0$ et inférieure à $f(3)=9$.

> **Conclusion.** La valeur moyenne de $f(x)=x^2$ sur $[0\,;\,3]$ est $\boxed{3}$.
`,
  "tle-integration-ex11": r`
**Étape 1 — Choisir $u$ et $v'$.**
On calcule $\int_0^1 x\,e^{2x}\,dx$. La fonction $x \mapsto x\,e^{2x}$ est continue sur $[0\,;\,1]$. Posons $u(x)=x$ et $v'(x)=e^{2x}$. Alors $u'(x)=1$ et une primitive de $e^{2x}$ est $v(x)=\frac{1}{2}e^{2x}$ (car la dérivée de $\frac{1}{2}e^{2x}$ est $e^{2x}$).

**Étape 2 — Appliquer la formule d'intégration par parties.**
$$\int_0^1 u\,v' = \left[u\,v\right]_0^1 - \int_0^1 u'\,v,$$
d'où
$$\int_0^1 x\,e^{2x}\,dx = \left[\frac{x}{2}e^{2x}\right]_0^1 - \int_0^1 \frac{1}{2}e^{2x}\,dx.$$

**Étape 3 — Calculer les deux termes.**
Premier terme : $\left[\frac{x}{2}e^{2x}\right]_0^1 = \frac{1}{2}e^2 - 0 = \frac{e^2}{2}$.
Second terme : $\int_0^1 \frac{1}{2}e^{2x}\,dx = \left[\frac{1}{4}e^{2x}\right]_0^1 = \frac{e^2}{4} - \frac{1}{4} = \frac{e^2-1}{4}$.
Ainsi
$$\int_0^1 x\,e^{2x}\,dx = \frac{e^2}{2} - \frac{e^2-1}{4} = \frac{2e^2 - e^2 + 1}{4} = \frac{e^2+1}{4}.$$

**Étape 4 — Valeur arrondie et vérification.**
Avec $e^2 \approx 7{,}38906$, on trouve $\frac{e^2+1}{4} \approx \frac{8{,}38906}{4} \approx 2{,}09726$, soit $2{,}097$ arrondi à $10^{-3}$. La fonction $x \mapsto x\,e^{2x}$ est positive et croissante sur $[0\,;\,1]$, majorée par $e^2 \approx 7{,}39$ : une intégrale voisine de $2{,}1$ est plausible (la fonction part de $0$).

> **Conclusion.** $\int_0^1 x\,e^{2x}\,dx = \boxed{\frac{e^2+1}{4} \approx 2{,}097}$.
`,
  "tle-integration-ex12": r`
**Étape 1 — Comparer les deux courbes sur $[0\,;\,1]$.**
Pour $x \in [0\,;\,1]$, on a $0 \le x \le 1$, donc en multipliant par $x \ge 0$ : $x^2 \le x$. La droite d'équation $y=x$ est donc au-dessus de la parabole d'équation $y=x^2$ sur $[0\,;\,1]$ (elles se rejoignent en $x=0$ et $x=1$).

**Étape 2 — Écrire l'aire comme une intégrale.**
L'aire du domaine compris entre les deux courbes sur $[0\,;\,1]$ vaut, en unités d'aire,
$$\mathcal{A} = \int_0^1 \big(x - x^2\big)\,dx.$$

**Étape 3 — Calculer l'intégrale.**
Une primitive de $x - x^2$ est $\frac{x^2}{2} - \frac{x^3}{3}$. Donc
$$\mathcal{A} = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \left(\frac{1}{2} - \frac{1}{3}\right) - 0 = \frac{3}{6} - \frac{2}{6} = \frac{1}{6}.$$

**Étape 4 — Vérification et valeur décimale.**
$\frac{1}{6} \approx 0{,}1667$, soit $0{,}167$ arrondi à $10^{-3}$. On contrôle l'ordre de grandeur : sur $[0\,;\,1]$, l'écart $x-x^2$ est compris entre $0$ et $\frac{1}{4}$ (atteint en $x=\frac{1}{2}$), donc l'aire est comprise entre $0$ et $\frac{1}{4}$ : $\frac{1}{6}$ convient.

> **Conclusion.** L'aire vaut $\boxed{\frac{1}{6} \approx 0{,}167}$ unités d'aire.
`,
  "tle-integration-ex13": r`
**Question 1 — Montrer que $I = \left[xe^x\right]_0^1 - \int_0^1 e^x\,dx$.**

**Étape 1 — Choisir les fonctions pour l'intégration par parties.**
On a $I = \int_0^1 x\,e^x\,dx$. Les fonctions $x \mapsto x$ et $x \mapsto e^x$ sont dérivables à dérivée continue sur $[0\,;\,1]$. Posons $u(x)=x$ et $v'(x)=e^x$ : alors $u'(x)=1$ et $v(x)=e^x$ (une primitive de $e^x$ est $e^x$).

**Étape 2 — Appliquer la formule.**
La formule d'intégration par parties donne $\int_a^b u\,v' = [u\,v]_a^b - \int_a^b u'\,v$, soit ici
$$I = \int_0^1 x\,e^x\,dx = \left[x\,e^x\right]_0^1 - \int_0^1 1 \times e^x\,dx = \left[x\,e^x\right]_0^1 - \int_0^1 e^x\,dx.$$
C'est bien l'égalité demandée.

**Question 2 — Calculer $I$.**

**Étape 1 — Calculer le terme entre crochets.**
$$\left[x\,e^x\right]_0^1 = 1\times e^1 - 0\times e^0 = e - 0 = e.$$

**Étape 2 — Calculer l'intégrale restante.**
Une primitive de $e^x$ est $e^x$, donc
$$\int_0^1 e^x\,dx = \left[e^x\right]_0^1 = e^1 - e^0 = e - 1.$$

**Étape 3 — Conclure.**
$$I = e - (e-1) = e - e + 1 = 1.$$

**Question 3 — Montrer que $J = e - 2I$, puis calculer $J$.**

**Étape 1 — Une seconde intégration par parties.**
On a $J = \int_0^1 x^2 e^x\,dx$. Posons cette fois $u(x)=x^2$ et $v'(x)=e^x$, d'où $u'(x)=2x$ et $v(x)=e^x$. La formule donne
$$J = \left[x^2 e^x\right]_0^1 - \int_0^1 2x\,e^x\,dx.$$

**Étape 2 — Faire apparaître $I$.**
Le terme entre crochets vaut $\left[x^2e^x\right]_0^1 = 1^2e^1 - 0 = e$, et $2$ est une constante que l'on peut sortir de l'intégrale :
$$J = e - 2\int_0^1 x\,e^x\,dx = e - 2I.$$

**Étape 3 — Remplacer $I$ par sa valeur.**
Comme $I = 1$ (question 2), on obtient
$$J = e - 2 \times 1 = e - 2.$$

**Question 4 — Donner la valeur de $J$ arrondie à $10^{-3}$.**

**Étape 1 — Calculer la valeur décimale.**
On utilise $e \approx 2{,}71828$, donc
$$J = e - 2 \approx 2{,}71828 - 2 = 0{,}71828.$$

**Étape 2 — Arrondir et vérifier.**
À $10^{-3}$, la quatrième décimale est $2 < 5$, donc $J \approx 0{,}718$. On contrôle la cohérence : sur $[0\,;\,1]$, $0 \le x^2e^x \le e \approx 2{,}718$, donc $0 \le J \le e$ ; la valeur $0{,}718$ est bien dans cet intervalle, et comme $x^2e^x$ reste petit sur $[0\,;\,1]$, une intégrale inférieure à $1$ est plausible.

> **Conclusion.** $J = e - 2 \approx \boxed{0{,}718}$.
`,
  "tle-integration-ex14": r`
**Question 1 — Montrer que $F(x) = x\ln x - x$ est une primitive de $f(x)=\ln x$ sur $]0\,;\,+\infty[$.**

**Étape 1 — Vérifier la dérivabilité.**
Sur $]0\,;\,+\infty[$, les fonctions $x \mapsto x$ et $x \mapsto \ln x$ sont dérivables, donc $F(x)=x\ln x - x$ est dérivable sur ce même intervalle.

**Étape 2 — Dériver $F$ à l'aide de la formule du produit.**
Pour $u(x)=x$ et $v(x)=\ln x$, on a $u'(x)=1$ et $v'(x)=\frac{1}{x}$, donc $(uv)'=u'v+uv'$ donne
$$F'(x) = 1\times\ln x + x\times\frac{1}{x} - 1 = \ln x + 1 - 1 = \ln x.$$

**Étape 3 — Conclure.**
Pour tout $x>0$, $F'(x)=f(x)$ : $F$ est bien une primitive de $f$ sur $]0\,;\,+\infty[$.

**Question 2 — Calculer $K = \int_1^e \ln x\,dx$.**

**Étape 1 — Utiliser le résultat de la question 1.**
La fonction $F(x)=x\ln x - x$ est une primitive de $\ln x$, donc
$$K = \int_1^e \ln x\,dx = \left[x\ln x - x\right]_1^e = F(e) - F(1).$$

**Étape 2 — Calculer $F(e)$ et $F(1)$.**
$$F(e) = e\ln e - e = e\times 1 - e = 0, \qquad F(1) = 1\times\ln 1 - 1 = 0 - 1 = -1.$$
Ainsi
$$K = 0 - (-1) = 1.$$

**Question 3 — En déduire l'aire du domaine.**

**Étape 1 — Justifier l'interprétation de l'intégrale.**
Sur $[1\,;\,e]$, on a $x \ge 1$, donc $\ln x \ge \ln 1 = 0$. La fonction $\ln x$ est positive sur $[1\,;\,e]$ : l'intégrale $\int_1^e \ln x\,dx$ est égale à l'aire (en unités d'aire) du domaine délimité par la courbe $\mathcal{C}$, l'axe des abscisses et les droites $x=1$ et $x=e$.

**Étape 2 — Convertir en cm².**
Le repère est orthonormé avec une unité de longueur égale à $1$ cm, donc une unité d'aire vaut $1\text{ cm}\times 1\text{ cm} = 1\text{ cm}^2$. D'après la question 2, l'aire vaut donc $K$ unités d'aire, soit $1\text{ cm}^2$.

**Question 4 — Calculer la valeur moyenne de $f$ sur $[1\,;\,e]$.**

**Étape 1 — Appliquer la formule de la valeur moyenne.**
Sur $[a\,;\,b]=[1\,;\,e]$, la valeur moyenne de $f$ vaut $\frac{1}{b-a}\int_a^b f(x)\,dx$. Ici $b-a = e-1$ et $\int_1^e \ln x\,dx = K = 1$, donc
$$\mu = \frac{1}{e-1}\times K = \frac{1}{e-1}.$$

**Étape 2 — Donner une valeur approchée.**
Avec $e \approx 2{,}71828$, on a $e-1 \approx 1{,}71828$, puis
$$\mu \approx \frac{1}{1{,}71828} \approx 0{,}58198.$$
Arrondi à $10^{-3}$, cela donne $0{,}582$.

> **Conclusion.** La valeur moyenne de $\ln x$ sur $[1\,;\,e]$ est $\frac{1}{e-1} \approx \boxed{0{,}582}$.
`,
  "tle-integration-ex15": r`
**Étape 1 — Trouver une primitive de la fonction à intégrer.**
On calcule $\int_1^3 (2x+1)\,dx$. La fonction $x \mapsto 2x+1$ est un polynôme, donc continue sur $\mathbb{R}$ et en particulier sur $[1\,;\,3]$. Par linéarité, une primitive de $2x+1$ est $F(x)=x^2+x$ : en effet $F'(x)=2x+1$.

**Étape 2 — Appliquer la formule de l'intégrale définie.**
$$\int_1^3 (2x+1)\,dx = \left[x^2+x\right]_1^3 = F(3) - F(1).$$
On calcule $F(3)=3^2+3=9+3=12$ et $F(1)=1^2+1=1+1=2$.

**Étape 3 — Terminer le calcul.**
$$\int_1^3 (2x+1)\,dx = 12 - 2 = 10.$$

**Étape 4 — Vérification.**
La fonction $2x+1$ est positive sur $[1\,;\,3]$ : l'intégrale est l'aire sous la droite $y=2x+1$ entre $x=1$ et $x=3$. Cette aire est celle d'un trapèze de grande base $f(3)=7$, de petite base $f(1)=3$ et de hauteur $3-1=2$, donc d'aire $\frac{(7+3)\times 2}{2}=10$. Le calcul par l'intégrale et le calcul géométrique concordent.

> **Conclusion.** $\int_1^3 (2x+1)\,dx = \boxed{10}$.
`,
  "tle-integration-ex16": r`
**Étape 1 — Réécrire la fonction avec un exposant.**
On cherche une primitive de $f(x)=\frac{1}{x^2}$ sur $]0\,;\,+\infty[$. Pour tout $x>0$, $\frac{1}{x^2}=x^{-2}$. La règle pour $n \neq -1$ donne une primitive de $x^n$ : $\frac{x^{n+1}}{n+1}$.

**Étape 2 — Appliquer la règle avec $n=-2$.**
Ici $n=-2$, donc $n+1=-1$ :
$$F(x) = \frac{x^{-2+1}}{-2+1} = \frac{x^{-1}}{-1} = -\frac{1}{x}.$$

**Étape 3 — Vérifier par dérivation.**
La dérivée de $-\frac{1}{x}$ est $\frac{1}{x^2}$ (car $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$), donc $F'(x)=\frac{1}{x^2}=f(x)$. La proposition A est correcte.

**Étape 4 — Éliminer les autres propositions.**
- Proposition B, $\frac{1}{x}$ : sa dérivée est $-\frac{1}{x^2}$, opposée de $f$. Fausse.
- Proposition C, $\ln x$ : sa dérivée est $\frac{1}{x}$, et non $\frac{1}{x^2}$. Fausse.
- Proposition D, $-\frac{1}{x^3}$ : sa dérivée est $\frac{3}{x^4}$ (car $(-x^{-3})'=3x^{-4}$), différente de $\frac{1}{x^2}$. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{x}$ ».
`,
  "tle-integration-ex17": r`
**Étape 1 — Interpréter l'intégrale d'une fonction positive.**
Soit $f$ une fonction continue et positive sur un intervalle $[a\,;\,b]$. Le domaine situé entre la courbe représentative de $f$, l'axe des abscisses et les deux droites verticales $x=a$ et $x=b$ a une aire qui se calcule exactement par l'intégrale de $f$ sur $[a\,;\,b]$.

**Étape 2 — Énoncer la propriété.**
$$\int_a^b f(x)\,dx = \text{aire du domaine considéré, en unités d'aire.}$$
Cette aire est exprimée en unités d'aire : une unité d'aire correspond au rectangle de dimensions $1$ unité en abscisse et $1$ unité en ordonnée.

**Étape 3 — Compléter la phrase de l'énoncé.**
La phrase « l'intégrale $\int_a^b f(x)\,dx$ est égale à l'... (en unités d'aire) du domaine » se complète par le mot « aire » (avec l'article : « l'aire »). On ne confond pas avec la primitive, qui est une fonction, ni avec la valeur moyenne, qui est cette aire divisée par $b-a$.

> **Conclusion.** La réponse est « aire » : l'intégrale représente l'aire (en unités d'aire) du domaine sous la courbe.
`,
  "tle-integration-ex18": r`
**Étape 1 — Analyser la proposition A.**
Proposition A : $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$. En échangeant les bornes d'une intégrale, on change son signe : c'est la propriété d'inversion des bornes. L'égalité est vraie.

**Étape 2 — Analyser les propositions B et D.**
- Proposition B : $\int_a^b (f(x)+g(x))\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$. L'intégrale d'une somme est la somme des intégrales : c'est la linéarité. Vraie.
- Proposition D : $\int_a^b 2f(x)\,dx = 2\int_a^b f(x)\,dx$. Pour une constante $k$, $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$ : c'est un cas particulier de la linéarité avec $k=2$. Vraie.

**Étape 3 — Réfuter les propositions C et E par un contre-exemple.**
Prenons $[a\,;\,b]=[0\,;\,1]$ et $f(x)=g(x)=x$, continues sur $\mathbb{R}$.
On a $\int_0^1 x\,dx = \frac{1}{2}$ et $\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}$.
- Proposition C : $\int_0^1 f(x)g(x)\,dx = \int_0^1 x^2\,dx = \frac{1}{3}$, tandis que $\left(\int_0^1 f\right)\left(\int_0^1 g\right) = \frac{1}{2}\times\frac{1}{2} = \frac{1}{4}$. Comme $\frac{1}{3} \ne \frac{1}{4}$, C est fausse.
- Proposition E : $\int_0^1 (f(x))^2\,dx = \frac{1}{3}$, tandis que $\left(\int_0^1 f(x)\,dx\right)^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$. Comme $\frac{1}{3} \ne \frac{1}{4}$, E est fausse.

**Étape 4 — Conclure.**
Les propositions vraies sont A, B et D : l'intégrale est linéaire, mais elle n'est pas multiplicative (elle ne « se distribue » ni sur le produit de deux fonctions, ni sur le carré d'une fonction).

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$ », la proposition B : « $\int_a^b (f(x)+g(x))\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$ » et la proposition D : « $\int_a^b 2f(x)\,dx = 2\int_a^b f(x)\,dx$ ».
`,
  "tle-integration-ex19": r`
**Étape 1 — Utiliser la linéarité pour trouver une primitive.**
On calcule $\int_0^1 (x^3+x)\,dx$. La fonction $x \mapsto x^3+x$ est un polynôme, donc continue sur $[0\,;\,1]$. Une primitive de $x^3$ est $\frac{x^4}{4}$ et une primitive de $x$ est $\frac{x^2}{2}$. Par linéarité, une primitive de $x^3+x$ est
$$F(x) = \frac{x^4}{4} + \frac{x^2}{2}.$$

**Étape 2 — Calculer l'intégrale définie.**
$$\int_0^1 (x^3+x)\,dx = \left[\frac{x^4}{4}+\frac{x^2}{2}\right]_0^1 = \left(\frac{1^4}{4}+\frac{1^2}{2}\right) - (0+0) = \frac{1}{4}+\frac{1}{2} = \frac{3}{4}.$$

**Étape 3 — Vérification.**
On peut séparer l'intégrale : $\int_0^1 x^3\,dx = \frac{1}{4}$ et $\int_0^1 x\,dx = \frac{1}{2}$, dont la somme vaut $\frac{3}{4}=0{,}75$. De plus, sur $[0\,;\,1]$, $0 \le x^3+x \le 2$, donc l'intégrale est comprise entre $0$ et $2$ ; la valeur $\frac{3}{4}$ est cohérente.

> **Conclusion.** $\int_0^1 (x^3+x)\,dx = \frac{3}{4} = \boxed{0{,}75}$.
`,
  "tle-integration-ex20": r`
**Étape 1 — Appliquer la linéarité de l'intégrale.**
On sait que $\int_0^1 f(x)\,dx = 2$ et $\int_0^1 g(x)\,dx = -3$. Pour tous réels $\lambda$ et $\mu$,
$$\int_0^1 (\lambda f(x)+\mu g(x))\,dx = \lambda\int_0^1 f(x)\,dx + \mu\int_0^1 g(x)\,dx.$$
Ici $\lambda = 2$ et $\mu = -3$, donc
$$\int_0^1 \big(2f(x)-3g(x)\big)\,dx = 2\int_0^1 f(x)\,dx - 3\int_0^1 g(x)\,dx.$$

**Étape 2 — Remplacer par les valeurs connues.**
$$2\int_0^1 f(x)\,dx - 3\int_0^1 g(x)\,dx = 2\times 2 - 3\times(-3) = 4 + 9 = 13.$$

**Étape 3 — Attention au signe.**
Le piège est d'écrire $2\times 2 - 3\times 3 = 4-9 = -5$ en oubliant que $\int_0^1 g(x)\,dx = -3$. Le produit $-3\times(-3)$ est positif : les deux termes s'additionnent.

**Étape 4 — Vérification par un exemple.**
Prenons $f(x)=2$ et $g(x)=-3$ sur $[0\,;\,1]$ : ces fonctions vérifient bien les hypothèses, car $\int_0^1 2\,dx = 2$ et $\int_0^1 (-3)\,dx = -3$. Alors $2f(x)-3g(x) = 4+9 = 13$ et $\int_0^1 13\,dx = 13$ : le résultat est confirmé.

> **Conclusion.** $\int_0^1 \big(2f(x)-3g(x)\big)\,dx = \boxed{13}$.
`,
  "tle-integration-ex21": r`
**Étape 1 — Reconnaître la forme $\frac{u'}{u}$.**
On calcule $\int_0^2 \frac{2x}{x^2+1}\,dx$. Posons $u(x)=x^2+1$. Alors $u'(x)=2x$, et le numérateur est exactement $u'(x)$. De plus, pour tout réel $x$, $x^2+1 \ge 1 > 0$, donc $u$ ne s'annule pas sur $[0\,;\,2]$ et $\frac{u'}{u}$ est continue sur cet intervalle.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ sur un intervalle où $u>0$ est $\ln u$ (car $(\ln u)'=\frac{u'}{u}$). Ici, une primitive de $\frac{2x}{x^2+1}$ est donc $F(x)=\ln(x^2+1)$.

**Étape 3 — Calculer l'intégrale définie.**
$$\int_0^2 \frac{2x}{x^2+1}\,dx = \left[\ln(x^2+1)\right]_0^2 = \ln(2^2+1) - \ln(0^2+1) = \ln 5 - \ln 1 = \ln 5.$$

**Étape 4 — Donner la valeur arrondie.**
Comme $\ln 1 = 0$, la valeur exacte est $\ln 5$. Avec la calculatrice, $\ln 5 \approx 1{,}60944$, soit environ $1{,}609$ arrondi à $10^{-3}$. On vérifie que l'intégrale est positive : la fonction $\frac{2x}{x^2+1}$ est positive sur $[0\,;\,2]$.

> **Conclusion.** $\int_0^2 \frac{2x}{x^2+1}\,dx = \ln 5 \approx \boxed{1{,}609}$.
`,
  "tle-integration-ex22": r`
**Étape 1 — Poser l'intégration par parties.**
On calcule $\int_0^1 (2x+3)e^x\,dx$. La fonction $(2x+3)e^x$ est continue sur $[0\,;\,1]$. Posons $u(x)=2x+3$ et $v'(x)=e^x$ : alors $u'(x)=2$ et $v(x)=e^x$.

**Étape 2 — Appliquer la formule.**
$$\int_0^1 (2x+3)e^x\,dx = \left[(2x+3)e^x\right]_0^1 - \int_0^1 2e^x\,dx.$$
Le terme entre crochets vaut
$$\left[(2x+3)e^x\right]_0^1 = (2\times 1+3)e^1 - (2\times 0+3)e^0 = 5e - 3.$$

**Étape 3 — Calculer l'intégrale restante.**
Comme $2$ est constant,
$$\int_0^1 2e^x\,dx = 2\left[e^x\right]_0^1 = 2(e-1) = 2e-2.$$

**Étape 4 — Conclure et arrondir.**
$$\int_0^1 (2x+3)e^x\,dx = (5e-3) - (2e-2) = 5e - 3 - 2e + 2 = 3e - 1.$$
Avec $e \approx 2{,}71828$, on obtient $3e-1 \approx 8{,}15484 - 1 = 7{,}15484$, soit $7{,}155$ arrondi à $10^{-3}$. On vérifie que la fonction est positive sur $[0\,;\,1]$ (produit de facteurs positifs), donc l'intégrale l'est aussi : $7{,}155 > 0$, cohérent.

> **Conclusion.** $\int_0^1 (2x+3)e^x\,dx = 3e - 1 \approx \boxed{7{,}155}$.
`,
  "tle-integration-ex23": r`
**Étape 1 — Identifier la forme $u'e^{u}$.**
On cherche une primitive sur $\mathbb{R}$ de $f(x)=(2x+1)e^{x^2+x}$. Posons $u(x)=x^2+x$. La fonction $u$ est un polynôme dérivable sur $\mathbb{R}$, de dérivée $u'(x)=2x+1$. On remarque alors que
$$f(x) = u'(x)e^{u(x)}.$$

**Étape 2 — Appliquer la formule de primitive composée.**
On sait que la dérivée de $e^{u}$ est $u'e^{u}$ : une primitive de $u'e^{u}$ est donc $e^{u}$. Avec $u(x)=x^2+x$,
$$F(x) = e^{x^2+x} = \operatorname{exp}(x^2+x)$$
est une primitive de $f$ sur $\mathbb{R}$ (l'exponentielle est définie partout et $u$ est dérivable sur $\mathbb{R}$).

**Étape 3 — Vérifier par dérivation.**
En dérivant la composée $e^{u}$ :
$$F'(x) = u'(x)e^{u(x)} = (2x+1)e^{x^2+x} = f(x).$$

**Étape 4 — Remarque sur la constante.**
Toutes les primitives de $f$ s'écrivent $x \mapsto \operatorname{exp}(x^2+x) + C$ avec $C$ réel. La réponse demandée, écrite avec la notation exp(...), est donc la fonction $x \mapsto \operatorname{exp}(x^2+x)$.

> **Conclusion.** Une primitive de $f$ sur $\mathbb{R}$ est $\boxed{F(x) = \operatorname{exp}(x^2+x)}$.
`,
  "tle-integration-ex24": r`
**Étape 1 — Méthode : dériver chaque $F$ et comparer à $f$.**
$F$ est une primitive de $f$ sur un intervalle $I$ si et seulement si $F$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$. On dérive donc chaque fonction proposée.

**Étape 2 — Vérifier les propositions A et B.**
- Proposition A : $F(x)=\frac{x^4}{4}$ est un polynôme, dérivable sur $\mathbb{R}$, et $F'(x)=\frac{4x^3}{4}=x^3$. C'est bien $f(x)$ : vraie.
- Proposition B : $F(x)=\ln x$ est dérivable sur $]0\,;\,+\infty[$ (domaine de définition du logarithme) et $F'(x)=\frac{1}{x}$. C'est bien $f(x)$ sur cet intervalle : vraie.

**Étape 3 — Vérifier les propositions C, D et E.**
- Proposition C : $F(x)=2e^{2x}$ a pour dérivée $F'(x)=2\times 2e^{2x}=4e^{2x}$, qui est le quadruple de $f(x)=e^{2x}$. Fausse (une primitive de $e^{2x}$ est $\frac{1}{2}e^{2x}$).
- Proposition D : $F(x)=xe^x$ est un produit dérivable sur $\mathbb{R}$, de dérivée $F'(x)=1\times e^x + x\times e^x=(x+1)e^x=f(x)$. Vraie.
- Proposition E : $F(x)=\ln(x^2+1)$ est dérivable sur $\mathbb{R}$ car $x^2+1>0$, et $F'(x)=\frac{2x}{x^2+1}$ par la dérivée de $\ln u$ avec $u=x^2+1$. Ce n'est pas $\frac{1}{x^2+1}$. Fausse.

**Étape 4 — Conclure.**
Les fonctions $F$ des propositions A, B et D sont bien des primitives respectives de $x^3$, de $\frac{1}{x}$ sur $]0\,;\,+\infty[$ et de $(x+1)e^x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F(x) = \frac{x^4}{4}$ est une primitive de $f(x) = x^3$ sur $\mathbb{R}$. », la proposition B : « $F(x) = \ln x$ est une primitive de $f(x) = \frac1x$ sur $]0\,;\,+\infty[$. » et la proposition D : « $F(x) = xe^x$ est une primitive de $f(x) = (x+1)e^x$ sur $\mathbb{R}$. ».
`,
  "tle-integration-ex25": r`
**Étape 1 — Étudier la parité de la fonction.**
Soit $f(x)=x^3$, définie sur $\mathbb{R}$. Pour tout réel $x$,
$$f(-x)=(-x)^3=-x^3=-f(x),$$
donc $f$ est une fonction impaire. La courbe de $f$ est symétrique par rapport à l'origine du repère.

**Étape 2 — Utiliser la propriété des intégrales des fonctions impaires.**
Si $f$ est impaire et continue sur un intervalle symétrique $[-a\,;\,a]$, alors
$$\int_{-a}^{a} f(x)\,dx = 0.$$
En effet, l'aire du domaine situé à droite de l'axe des ordonnées est compensée par l'aire située à gauche (aires algébriques opposées). Ici $a=1$ et $f(x)=x^3$ est impaire, donc sans calcul $\int_{-1}^{1} x^3\,dx = 0$.

**Étape 3 — Vérification par le calcul.**
Une primitive de $x^3$ est $\frac{x^4}{4}$, donc
$$\int_{-1}^{1} x^3\,dx = \left[\frac{x^4}{4}\right]_{-1}^{1} = \frac{1^4}{4} - \frac{(-1)^4}{4} = \frac{1}{4} - \frac{1}{4} = 0.$$
La parité de $x^4$ (fonction paire) explique cette annulation.

> **Conclusion.** $\int_{-1}^{1} x^3\,dx = \boxed{0}$.
`,
  "tle-integration-ex26": r`
**Étape 1 — Trouver les points d'intersection.**
Les points d'intersection de la parabole $y=x^2$ et de la droite $y=x+2$ ont pour abscisses les solutions de
$$x^2 = x+2 \iff x^2 - x - 2 = 0.$$
Le discriminant est $\Delta = (-1)^2 - 4\times 1\times(-2) = 1+8 = 9$, donc $\sqrt{\Delta}=3$ et
$$x_1 = \frac{1-3}{2} = -1, \qquad x_2 = \frac{1+3}{2} = 2.$$
Les courbes se coupent aux points d'abscisses $-1$ et $2$.

**Étape 2 — Déterminer quelle courbe est au-dessus.**
Sur $[-1\,;\,2]$, on a $(x+2)-x^2 = -(x^2-x-2) = -(x+1)(x-2) = (x+1)(2-x) \ge 0$. La droite est donc au-dessus de la parabole sur $[-1\,;\,2]$ (on peut le vérifier en $x=0$ : $2 > 0$).

**Étape 3 — Écrire et calculer l'aire.**
L'aire, en unités d'aire, vaut
$$\mathcal{A} = \int_{-1}^{2} \big((x+2)-x^2\big)\,dx = \left[\frac{x^2}{2}+2x-\frac{x^3}{3}\right]_{-1}^{2}.$$
En $x=2$ : $\frac{2^2}{2}+2\times 2-\frac{2^3}{3} = 2+4-\frac{8}{3} = \frac{18-8}{3} = \frac{10}{3}$.
En $x=-1$ : $\frac{(-1)^2}{2}+2\times(-1)-\frac{(-1)^3}{3} = \frac{1}{2}-2+\frac{1}{3} = \frac{3-12+2}{6} = -\frac{7}{6}$.
Donc
$$\mathcal{A} = \frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{20}{6}+\frac{7}{6} = \frac{27}{6} = \frac{9}{2}.$$

**Étape 4 — Éliminer les autres propositions.**
L'aire vaut $\frac{9}{2}=4{,}5$. L'écart vertical $(x+2)-x^2$ est maximal en $x=\frac{1}{2}$ (dérivée $1-2x=0$) et vaut alors $2{,}25$ : le domaine tient dans un rectangle de largeur $2-(-1)=3$ et de hauteur $2{,}25$, d'aire $6{,}75$, ce qui est cohérent avec $4{,}5$. Les propositions B ($\frac{10}{3}\approx 3{,}33$), C ($\frac{9}{4}=2{,}25$) et D ($3$) ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{9}{2}$ ».
`,
  "tle-integration-ex27": r`
**Étape 1 — Encadrer la fonction intégrée sur $[0\,;\,1]$.**
Pour tout $x \in [0\,;\,1]$ et tout entier naturel $n$, on a $x^n \ge 0$ et $1+x \ge 1 > 0$. En divisant par $1+x > 0$, on conserve l'ordre :
$$0 \le \frac{x^n}{1+x} \le \frac{x^n}{1} = x^n.$$

**Étape 2 — Intégrer l'encadrement.**
Les bornes $0$ et $1$ sont dans le bon ordre et les fonctions sont continues sur $[0\,;\,1]$. En intégrant, on obtient
$$0 \le \int_0^1 \frac{x^n}{1+x}\,dx \le \int_0^1 x^n\,dx,$$
c'est-à-dire $0 \le I_n \le \frac{1}{n+1}$, car $\int_0^1 x^n\,dx = \left[\frac{x^{n+1}}{n+1}\right]_0^1 = \frac{1}{n+1}$.

**Étape 3 — Appliquer le théorème des gendarmes.**
Comme $\lim_{n\to+\infty} \frac{1}{n+1} = 0$, et que $I_n$ est encadrée entre $0$ et une suite qui tend vers $0$, le théorème des gendarmes donne
$$\lim_{n\to+\infty} I_n = 0.$$

**Étape 4 — Éliminer les autres propositions.**
- Proposition B, $1$ : contredite par l'encadrement $I_n \le \frac{1}{n+1} \le \frac{1}{2}$ dès que $n \ge 1$. Fausse.
- Proposition C, $\ln 2$ : c'est la valeur de $\int_0^1 \frac{1}{1+x}\,dx$ (sans le $x^n$), pas la limite de $I_n$. Fausse.
- Proposition D, $+\infty$ : les termes sont positifs mais majorés par $\frac{1}{n+1}$, qui tend vers $0$. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».
`,
  "tle-integration-ex28": r`
**Étape 1 — Écrire la valeur moyenne.**
La valeur moyenne de $f(x)=e^{2x}$ sur $[0\,;\,1]$ est
$$\mu = \frac{1}{1-0}\int_0^1 e^{2x}\,dx = \int_0^1 e^{2x}\,dx.$$

**Étape 2 — Trouver une primitive de $e^{2x}$.**
Si $u(x)=2x$, alors $u'(x)=2$ et une primitive de $u'e^{u}$ est $e^{u}$. Ici $e^{2x}=\frac{1}{2}\times 2e^{2x}$, donc une primitive de $e^{2x}$ est $\frac{1}{2}e^{2x}$ (on vérifie : $\left(\frac{1}{2}e^{2x}\right)'=\frac{1}{2}\times 2e^{2x}=e^{2x}$).

**Étape 3 — Calculer l'intégrale.**
$$\mu = \int_0^1 e^{2x}\,dx = \left[\frac{1}{2}e^{2x}\right]_0^1 = \frac{1}{2}e^2 - \frac{1}{2}e^0 = \frac{1}{2}(e^2-1) = \frac{e^2-1}{2}.$$

**Étape 4 — Éliminer les autres propositions.**
- Proposition A, $\frac{e^2-1}{2}$ : c'est le résultat obtenu. Correcte.
- Proposition B, $e^2-1$ : c'est $\int_0^1 2e^{2x}\,dx$ (il manque la division par $2$). Fausse.
- Proposition C, $\frac{e-1}{2}$ : ce serait la valeur moyenne de $e^{x}$ sur $[0\,;\,1]$, pas de $e^{2x}$. Fausse.
- Proposition D, $\frac{e^2}{2}$ : c'est $\frac{1}{2}e^2$, en oubliant de soustraire $\frac{1}{2}e^0=\frac{1}{2}$. Fausse.

Numériquement, $\frac{e^2-1}{2} \approx \frac{7{,}389-1}{2} \approx 3{,}195$, ce qui est cohérent avec la croissance de $e^{2x}$ de $1$ à $e^2 \approx 7{,}389$ : la moyenne est comprise entre ces deux valeurs.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{e^2-1}{2}$ ».
`,
  "tle-integration-ex29": r`
**Étape 1 — Poser l'intégration par parties.**
On calcule $\int_1^e x^2\ln x\,dx$. La fonction $x \mapsto x^2\ln x$ est continue et dérivable sur $[1\,;\,e]$. Posons $u(x)=\ln x$ et $v'(x)=x^2$. Alors $u'(x)=\frac{1}{x}$ et $v(x)=\frac{x^3}{3}$ (une primitive de $x^2$).

**Étape 2 — Appliquer la formule.**
$$\int_1^e x^2\ln x\,dx = \left[\frac{x^3}{3}\ln x\right]_1^e - \int_1^e \frac{x^3}{3}\times\frac{1}{x}\,dx = \left[\frac{x^3}{3}\ln x\right]_1^e - \frac{1}{3}\int_1^e x^2\,dx.$$

**Étape 3 — Calculer chaque terme.**
Premier terme : en $x=e$, $\frac{e^3}{3}\ln e = \frac{e^3}{3}\times 1 = \frac{e^3}{3}$ ; en $x=1$, $\frac{1^3}{3}\ln 1 = 0$. Donc $\left[\frac{x^3}{3}\ln x\right]_1^e = \frac{e^3}{3}$.
Seconde intégrale : $\int_1^e x^2\,dx = \left[\frac{x^3}{3}\right]_1^e = \frac{e^3-1}{3}$, donc $\frac{1}{3}\int_1^e x^2\,dx = \frac{e^3-1}{9}$.

**Étape 4 — Conclure le calcul exact.**
$$\int_1^e x^2\ln x\,dx = \frac{e^3}{3} - \frac{e^3-1}{9} = \frac{3e^3 - (e^3-1)}{9} = \frac{2e^3+1}{9}.$$

**Étape 5 — Donner la valeur arrondie.**
Avec $e \approx 2{,}71828$, on a $e^3 \approx 20{,}08554$, donc $2e^3+1 \approx 41{,}17107$ et $\frac{2e^3+1}{9} \approx 4{,}57456$. Arrondi à $10^{-3}$, cela donne $4{,}575$. On vérifie la cohérence : sur $[1\,;\,e]$, $x^2\ln x \ge 0$, et l'intégrale est positive, de l'ordre de quelques unités.

> **Conclusion.** $\int_1^e x^2\ln x\,dx = \frac{2e^3+1}{9} \approx \boxed{4{,}575}$.
`,
};
