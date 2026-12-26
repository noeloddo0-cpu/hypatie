const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-continuite` (Limites et continuité des fonctions).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-continuite-ex1": r`
**Étape 1 — Repérer la forme indéterminée.**
Quand $x$ tend vers $+\infty$, le numérateur $3x - 1$ tend vers $+\infty$ et le dénominateur $x + 2$ tend aussi vers $+\infty$. On est donc en présence d'une forme indéterminée du type « $\frac{+\infty}{+\infty}$ ». Pour la lever, on factorise par le terme de plus haut degré, ici $x$, au numérateur et au dénominateur.

**Étape 2 — Factoriser par $x$ et simplifier.**
Pour $x \neq 0$ (ce qui est le cas au voisinage de $+\infty$) :
$$\frac{3x-1}{x+2} = \frac{x\left(3-\frac{1}{x}\right)}{x\left(1+\frac{2}{x}\right)} = \frac{3-\frac{1}{x}}{1+\frac{2}{x}}.$$

**Étape 3 — Passer à la limite.**
On sait que $\lim_{x\to+\infty} \frac{1}{x} = 0$ et $\lim_{x\to+\infty} \frac{2}{x} = 0$. Par opérations sur les limites, le numérateur tend vers $3 - 0 = 3$ et le dénominateur vers $1 + 0 = 1 \neq 0$. Le quotient a donc une limite finie :
$$\lim_{x\to+\infty} \frac{3x-1}{x+2} = \frac{3}{1} = 3.$$

**Étape 4 — Interpréter et vérifier.**
La droite d'équation $y = 3$ est une asymptote horizontale à la courbe de $f$ en $+\infty$. Contrôle numérique : pour $x = 1000$, $\frac{3000-1}{1000+2} = \frac{2999}{1002} \approx 2{,}993$, valeur proche de $3$.

> **Conclusion.** On a $\lim_{x\to+\infty} \frac{3x-1}{x+2} = \boxed{3}$.
`,
  "tle-continuite-ex2": r`
**Étape 1 — Déterminer le domaine de définition.**
La fonction $f(x) = \frac{2x+1}{x-3}$ est un quotient : elle est définie si et seulement si son dénominateur est non nul, soit $x - 3 \neq 0$, c'est-à-dire $x \neq 3$. Son domaine de définition est donc $\mathbb{R} \setminus \{3\}$. Le seul candidat pour une asymptote verticale est la droite d'équation $x = 3$.

**Étape 2 — Étudier la limite en $3$ par valeurs supérieures.**
Si $x > 3$ et $x$ est proche de $3$, alors $2x + 1$ est proche de $2 \times 3 + 1 = 7 > 0$ et $x - 3$ est strictement positif et tend vers $0$. On note $x - 3 \to 0^+$. Le quotient d'une quantité qui tend vers $7 > 0$ par une quantité qui tend vers $0^+$ tend vers $+\infty$ :
$$\lim_{x\to 3^+} f(x) = +\infty.$$

**Étape 3 — Étudier la limite en $3$ par valeurs inférieures.**
Si $x < 3$ et $x$ est proche de $3$, alors $2x + 1 \to 7 > 0$ mais $x - 3 \to 0^-$. Le quotient tend cette fois vers $-\infty$ :
$$\lim_{x\to 3^-} f(x) = -\infty.$$

**Étape 4 — Conclure et éliminer les autres propositions.**
La droite $x = 3$ est bien une asymptote verticale à la courbe de $f$ : c'est la proposition A. La droite $x = -3$ (proposition B) n'est pas une asymptote verticale, car en $-3$ le dénominateur vaut $-6 \neq 0$ et $f(-3) = \frac{-5}{-6} = \frac{5}{6}$ est un nombre fini. Les propositions C et D donnent des droites horizontales : ce ne sont pas des asymptotes verticales. De plus $\lim_{x\to\pm\infty} f(x) = 2$, donc $y = 2$ est une asymptote horizontale, ce qui n'a rien à voir avec la question posée.

> **Conclusion.** La bonne réponse est la proposition A : « $x = 3$ ».
`,
  "tle-continuite-ex3": r`
**Étape 1 — Montrer que $f$ est strictement croissante.**
La fonction $f(x) = x^3 + x$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$, avec
$$f'(x) = 3x^2 + 1.$$
Pour tout réel $x$, on a $x^2 \ge 0$, donc $3x^2 \ge 0$ puis $f'(x) \ge 1 > 0$. Comme $f'$ est strictement positive sur $\mathbb{R}$, la fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Appliquer le théorème des valeurs intermédiaires sur $[1\,;\,2]$.**
La fonction $f$ est polynôme, donc continue sur $\mathbb{R}$ et en particulier sur $[1\,;\,2]$. On calcule :
$$f(1) = 1^3 + 1 = 2 \qquad\text{et}\qquad f(2) = 2^3 + 2 = 10.$$
Comme $f(1) = 2 < 5 < 10 = f(2)$, le nombre $5$ est compris entre $f(1)$ et $f(2)$. D'après le théorème des valeurs intermédiaires (version stricte, car $f$ est strictement croissante), l'équation $f(x) = 5$ admet une unique solution $\alpha$ dans l'intervalle $[1\,;\,2]$ ; comme $f(1) \neq 5$ et $f(2) \neq 5$, on a même $\alpha \in ]1\,;\,2[$.

**Étape 3 — Justifier l'unicité sur $\mathbb{R}$ tout entier.**
Par stricte croissance, si $x < 1$ alors $f(x) < f(1) = 2 < 5$ : aucune solution dans $]-\infty\,;\,1[$. De même, si $x > 2$ alors $f(x) > f(2) = 10 > 5$ : aucune solution dans $]2\,;\,+\infty[$. Ainsi $\alpha$ est l'unique solution de $f(x) = 5$ sur $\mathbb{R}$.

**Étape 4 — Encadrement et partie entière.**
On a $1 < \alpha < 2$. La partie entière de $\alpha$ est donc l'unique entier $n$ tel que $n \le \alpha < n + 1$, ici $\lfloor \alpha \rfloor = 1$. Contrôle plus fin : $f(1{,}5) = 3{,}375 + 1{,}5 = 4{,}875 < 5$ et $f(1{,}52) = 1{,}52^3 + 1{,}52 \approx 3{,}512 + 1{,}52 = 5{,}032 > 5$, donc $\alpha \in ]1{,}50\,;\,1{,}52[$ : la partie entière est bien $1$.

> **Conclusion.** La partie entière de l'unique solution de $f(x) = 5$ est $\boxed{1}$.
`,
  "tle-continuite-ex4": r`
**Étape 1 — Identifier la forme indéterminée.**
La fonction $\ln$ est définie sur $]0\,;\,+\infty[$ ; on étudie donc $x > 0$. Quand $x$ tend vers $+\infty$, $\ln x$ tend vers $+\infty$ et $x$ tend vers $+\infty$. Le quotient $\frac{\ln x}{x}$ se présente sous la forme indéterminée « $\frac{+\infty}{+\infty}$ ».

**Étape 2 — Utiliser les croissances comparées.**
Le théorème des croissances comparées affirme que, pour tout réel $\alpha > 0$,
$$\lim_{x\to+\infty} \frac{\ln x}{x^\alpha} = 0.$$
En prenant $\alpha = 1$, on obtient immédiatement $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$. On peut aussi le retrouver par changement de variable : en posant $t = \ln x$, on a $x = e^t$ et $\frac{\ln x}{x} = \frac{t}{e^t} = \frac{1}{e^t / t}$. Or $\lim_{t\to+\infty} \frac{e^t}{t} = +\infty$ par croissances comparées, donc $\frac{t}{e^t} \to 0$.

**Étape 3 — Interpréter et vérifier.**
La fonction $x \mapsto \frac{\ln x}{x}$ tend vers $0$ quand $x \to +\infty$ : la droite $y = 0$ (axe des abscisses) est une asymptote horizontale en $+\infty$. Numériquement, pour $x = 1000$, $\frac{\ln 1000}{1000} \approx \frac{6{,}91}{1000} \approx 0{,}0069$, et pour $x = 10^6$, $\frac{\ln 10^6}{10^6} \approx \frac{13{,}8}{10^6} \approx 1{,}4 \times 10^{-5}$ : les valeurs se rapprochent bien de $0$.

> **Conclusion.** On a $\lim_{x\to+\infty} \frac{\ln x}{x} = \boxed{0}$.
`,
  "tle-continuite-ex5": r`
**Étape 1 — Simplifier l'expression de $f(x)$ pour $x \neq 1$.**
On reconnaît une identité remarquable : $x^2 - 1 = (x - 1)(x + 1)$. Pour tout réel $x \neq 1$, on peut donc simplifier par $x - 1 \neq 0$ :
$$f(x) = \frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1.$$
La fonction $f$ coïncide donc avec la fonction affine $x \mapsto x + 1$ sur $\mathbb{R} \setminus \{1\}$, mais sa valeur en $1$ n'est pas encore définie.

**Étape 2 — Calculer la limite de $f$ en $1$.**
Comme $f(x) = x + 1$ pour $x \neq 1$, la limite en $1$ ne dépend pas de la valeur en $1$ :
$$\lim_{x\to 1} f(x) = \lim_{x\to 1} (x + 1) = 1 + 1 = 2.$$

**Étape 3 — Appliquer la définition de la continuité.**
La fonction $f$ est définie en $1$ par $f(1) = a$. Elle est continue en $1$ si et seulement si sa limite en $1$ existe et vaut sa valeur en $1$ :
$$\lim_{x\to 1} f(x) = f(1) \iff 2 = a.$$

**Étape 4 — Vérifier.**
Si $a = 2$, la fonction $f$ est alors définie par $f(x) = x + 1$ pour tout réel $x$ : c'est une fonction affine, donc continue sur $\mathbb{R}$, en particulier en $1$. Si $a \neq 2$, alors $\lim_{x\to 1} f(x) = 2 \neq a = f(1)$, donc $f$ n'est pas continue en $1$. La valeur à imposer est donc bien $2$.

> **Conclusion.** Il faut poser $f(1) = \boxed{2}$.
`,
  "tle-continuite-ex6": r`
**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x$ tend vers $+\infty$, $x^2 + x$ tend vers $+\infty$, donc $\sqrt{x^2 + x}$ tend vers $+\infty$, tandis que $x$ tend aussi vers $+\infty$. La différence se présente sous la forme indéterminée « $+\infty - +\infty$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x > 0$, on multiplie et on divise par $\sqrt{x^2 + x} + x$, qui est non nul :
$$\sqrt{x^2+x}-x = \frac{\left(\sqrt{x^2+x}-x\right)\left(\sqrt{x^2+x}+x\right)}{\sqrt{x^2+x}+x} = \frac{(x^2+x)-x^2}{\sqrt{x^2+x}+x} = \frac{x}{\sqrt{x^2+x}+x}.$$
On a utilisé $(a-b)(a+b) = a^2 - b^2$ avec $a = \sqrt{x^2+x}$ et $b = x$.

**Étape 3 — Factoriser par $x$ au dénominateur.**
Pour $x > 0$, on a $x^2 + x = x^2\left(1 + \frac{1}{x}\right)$ et $\sqrt{x^2} = x$, donc
$$\sqrt{x^2+x} = x\sqrt{1+\frac{1}{x}}.$$
L'expression devient alors
$$\sqrt{x^2+x}-x = \frac{x}{x\sqrt{1+\frac{1}{x}}+x} = \frac{x}{x\left(\sqrt{1+\frac{1}{x}}+1\right)} = \frac{1}{\sqrt{1+\frac{1}{x}}+1}.$$

**Étape 4 — Calculer la limite.**
Quand $x$ tend vers $+\infty$, $\frac{1}{x}$ tend vers $0$, donc $\sqrt{1+\frac{1}{x}}$ tend vers $\sqrt{1} = 1$ et le dénominateur tend vers $1 + 1 = 2 \neq 0$. Ainsi
$$\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right) = \frac{1}{2}.$$

**Étape 5 — Éliminer les autres propositions et vérifier.**
La proposition B est donc correcte. Pour $x = 100$, $\sqrt{10100} - 100 \approx 100{,}4988 - 100 = 0{,}4988$, proche de $0{,}5$ : cela exclut $0$ (proposition A), $1$ (proposition C) et $+\infty$ (proposition D). La forme conjuguée montre que la limite est finie et vaut exactement $\frac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12$ ».
`,
  "tle-continuite-ex7": r`
**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x$ tend vers $+\infty$, le numérateur $2x^2 - 3x + 1$ tend vers $+\infty$ et le dénominateur $x^2 + 1$ tend vers $+\infty$. On est face à une forme indéterminée « $\frac{+\infty}{+\infty}$ ».

**Étape 2 — Factoriser par le terme de plus haut degré.**
Le terme de plus haut degré est $x^2$ au numérateur comme au dénominateur. Pour $x \neq 0$ :
$$f(x) = \frac{x^2\left(2 - \frac{3}{x} + \frac{1}{x^2}\right)}{x^2\left(1 + \frac{1}{x^2}\right)} = \frac{2 - \frac{3}{x} + \frac{1}{x^2}}{1 + \frac{1}{x^2}}.$$

**Étape 3 — Passer à la limite.**
Quand $x \to +\infty$, on a $\frac{3}{x} \to 0$ et $\frac{1}{x^2} \to 0$. Par opérations sur les limites, le numérateur tend vers $2 - 0 + 0 = 2$ et le dénominateur vers $1 + 0 = 1 \neq 0$. Donc
$$\lim_{x\to+\infty} f(x) = \frac{2}{1} = 2.$$
La droite $y = 2$ est une asymptote horizontale à la courbe de $f$ en $+\infty$.

**Étape 4 — Vérifier.**
Pour $x = 100$, $f(100) = \frac{20000 - 300 + 1}{10000 + 1} = \frac{19701}{10001} \approx 1{,}970$, valeur proche de $2$. Le résultat est cohérent.

> **Conclusion.** $\lim_{x\to+\infty} \frac{2x^2-3x+1}{x^2+1} = \boxed{2}$.
`,
  "tle-continuite-ex8": r`
**Étape 1 — Traduire « tend vers $2$ par valeurs strictement supérieures ».**
On cherche la limite à droite en $2$, notée $\lim_{x\to 2^+} f(x)$ : on considère $x > 2$ aussi proche de $2$ que l'on veut. La fonction $f(x) = \frac{x+3}{x-2}$ est définie pour $x \neq 2$, donc en particulier pour $x > 2$ proche de $2$.

**Étape 2 — Étudier le numérateur et le dénominateur.**
Quand $x \to 2^+$, le numérateur $x + 3$ tend vers $2 + 3 = 5$, qui est strictement positif. Le dénominateur $x - 2$ tend vers $0$, et comme $x > 2$, on a $x - 2 > 0$ : il tend vers $0$ par valeurs strictement positives, ce que l'on note $x - 2 \to 0^+$.

**Étape 3 — Appliquer la règle du quotient.**
Le quotient d'une quantité qui tend vers $5 > 0$ par une quantité qui tend vers $0^+$ tend vers $+\infty$. Ainsi
$$\lim_{x\to 2^+} \frac{x+3}{x-2} = +\infty.$$
C'est la proposition A.

**Étape 4 — Interpréter et éliminer les autres propositions.**
La droite d'équation $x = 2$ est une asymptote verticale à la courbe de $f$ : à droite de $2$, la courbe monte vers $+\infty$. La proposition B ($-\infty$) correspondrait à la limite à gauche, car pour $x < 2$ on a $x - 2 < 0$ et le quotient tend vers $-\infty$. La proposition C ($0$) est fausse : le numérateur tend vers $5$, pas vers $0$. La proposition D ($5$) est fausse : $5$ est la limite du seul numérateur, pas celle du quotient. Contrôle numérique : $f(2{,}01) = \frac{5{,}01}{0{,}01} = 501$, très grand positif, ce qui confirme $+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».
`,
  "tle-continuite-ex9": r`
**Étape 1 — Factoriser le numérateur et simplifier pour $x \neq 2$.**
On reconnaît l'identité remarquable $x^2 - 4 = x^2 - 2^2 = (x - 2)(x + 2)$. Pour tout réel $x \neq 2$ (la seule valeur pour laquelle $f$ est définie), on peut simplifier par $x - 2 \neq 0$ :
$$f(x) = \frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2.$$

**Étape 2 — Calculer la limite de $f$ en $2$.**
La limite en $2$ ne dépend que des valeurs de $f$ pour $x \neq 2$, où $f(x) = x + 2$. Donc
$$\lim_{x\to 2} f(x) = \lim_{x\to 2} (x + 2) = 2 + 2 = 4.$$

**Étape 3 — Traduire la continuité du prolongement.**
Notons $F$ la fonction prolongée : $F(x) = f(x)$ pour $x \neq 2$ et $F(2) = a$. Par définition, $F$ est continue en $2$ si et seulement si
$$\lim_{x\to 2} F(x) = F(2).$$
Or $\lim_{x\to 2} F(x) = \lim_{x\to 2} f(x) = 4$, puisque la valeur en $2$ ne modifie pas la limite. La condition devient donc $4 = a$.

**Étape 4 — Vérifier.**
Si $a = 4$, alors pour tout réel $x$ on a $F(x) = x + 2$ : c'est une fonction affine, donc continue sur $\mathbb{R}$ et en particulier en $2$. Si $a \neq 4$, alors $\lim_{x\to 2} F(x) = 4 \neq a = F(2)$ : le prolongement n'est pas continu en $2$. La valeur qui convient est donc bien $4$.

> **Conclusion.** Il faut choisir $a = \boxed{4}$.
`,
  "tle-continuite-ex10": r`
**Étape 1 — Dériver $f$ et étudier le signe de $f'(x)$ sur $[0\,;\,2]$.**
La fonction $f(x) = x^3 - 3x + 1$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$ :
$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1).$$
Sur $[0\,;\,2]$, on a $x + 1 > 0$, donc $f'(x)$ a le signe de $x - 1$. Ainsi $f'(x) < 0$ sur $[0\,;\,1[$, $f'(1) = 0$, et $f'(x) > 0$ sur $]1\,;\,2]$.

**Étape 2 — Dresser le tableau de variations.**
On calcule les valeurs aux bornes et au changement de sens :
$$f(0) = 1, \qquad f(1) = 1 - 3 + 1 = -1, \qquad f(2) = 8 - 6 + 1 = 3.$$
La fonction $f$ est donc strictement décroissante sur $[0\,;\,1]$, où elle passe de $1$ à $-1$, puis strictement croissante sur $[1\,;\,2]$, où elle passe de $-1$ à $3$.

**Étape 3 — Appliquer le théorème des valeurs intermédiaires sur $[0\,;\,1]$.**
La fonction $f$ est polynôme, donc continue sur $[0\,;\,1]$, et elle y est strictement décroissante. De plus $f(0) = 1 > 0$ et $f(1) = -1 < 0$ : le nombre $0$ est compris entre $f(1)$ et $f(0)$. D'après le théorème des valeurs intermédiaires (version stricte), l'équation $f(x) = 0$ admet une unique solution dans $[0\,;\,1]$ ; comme $f(0) \neq 0$ et $f(1) \neq 0$, cette solution est dans $]0\,;\,1[$.

**Étape 4 — Appliquer le théorème des valeurs intermédiaires sur $[1\,;\,2]$.**
De même, $f$ est continue et strictement croissante sur $[1\,;\,2]$, avec $f(1) = -1 < 0$ et $f(2) = 3 > 0$. Le nombre $0$ est compris entre $f(1)$ et $f(2)$, donc l'équation $f(x) = 0$ admet une unique solution dans $[1\,;\,2]$, et même dans $]1\,;\,2[$ puisque $f(1) \neq 0$ et $f(2) \neq 0$.

**Étape 5 — Conclure.**
Les intervalles $]0\,;\,1[$ et $]1\,;\,2[$ sont disjoints et leur réunion, avec les points $0$, $1$ et $2$, forme $[0\,;\,2]$. Or $f(0) = 1 \neq 0$, $f(1) = -1 \neq 0$ et $f(2) = 3 \neq 0$, donc $0$, $1$ et $2$ ne sont pas solutions. Il y a donc exactement une solution dans chacun des deux intervalles, soit exactement $2$ solutions sur $[0\,;\,2]$.

> **Conclusion.** L'équation $f(x) = 0$ possède exactement $\boxed{2}$ solutions sur $[0\,;\,2]$.
`,
  "tle-continuite-ex11": r`
**Étape 1 — Reconnaître la forme indéterminée.**
La fonction est définie lorsque $1 + x \ge 0$ et $x \neq 0$, soit $x \in ]-1\,;\,0[ \cup ]0\,;\,+\infty[$. Quand $x$ tend vers $0$, le numérateur $\sqrt{1+x} - 1$ tend vers $\sqrt{1} - 1 = 0$ et le dénominateur $x$ tend vers $0$. On est donc dans une forme indéterminée « $\frac{0}{0}$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x \neq 0$ et $x > -1$, on multiplie le numérateur et le dénominateur par $\sqrt{1+x} + 1$ :
$$\frac{\sqrt{1+x}-1}{x} = \frac{\left(\sqrt{1+x}-1\right)\left(\sqrt{1+x}+1\right)}{x\left(\sqrt{1+x}+1\right)} = \frac{(1+x)-1}{x\left(\sqrt{1+x}+1\right)} = \frac{x}{x\left(\sqrt{1+x}+1\right)}.$$
On a utilisé $(a-b)(a+b) = a^2 - b^2$ avec $a = \sqrt{1+x}$ et $b = 1$, puis $(1+x) - 1 = x$.

**Étape 3 — Simplifier et calculer la limite.**
Comme $x \neq 0$, on simplifie par $x$ :
$$\frac{\sqrt{1+x}-1}{x} = \frac{1}{\sqrt{1+x}+1}.$$
Quand $x \to 0$, $\sqrt{1+x} \to 1$, donc le dénominateur tend vers $1 + 1 = 2 \neq 0$. Par conséquent,
$$\lim_{x\to 0} \frac{\sqrt{1+x}-1}{x} = \frac{1}{2} = 0{,}5.$$

**Étape 4 — Interpréter et vérifier.**
Ce quotient est le taux d'accroissement entre $0$ et $x$ de la fonction $g(t) = \sqrt{1+t}$, car $g(0) = 1$ et $\frac{g(x)-g(0)}{x-0} = \frac{\sqrt{1+x}-1}{x}$. Sa limite en $0$ est donc le nombre dérivé $g'(0)$. Or $g'(t) = \frac{1}{2\sqrt{1+t}}$, d'où $g'(0) = \frac{1}{2}$ : on retrouve bien le même résultat. Numériquement, avec $x = 0{,}01$, $\frac{\sqrt{1{,}01}-1}{0{,}01} \approx \frac{0{,}004988}{0{,}01} \approx 0{,}4988$, proche de $0{,}5$.

> **Conclusion.** La limite vaut $\boxed{0{,}5}$.
`,
  "tle-continuite-ex12": r`
**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x$ tend vers $+\infty$, le nombre $x^2 + 2x$ tend vers $+\infty$, donc $\sqrt{x^2 + 2x}$ tend vers $+\infty$, et $x$ tend aussi vers $+\infty$. La différence est donc une forme indéterminée « $+\infty - +\infty$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x > 0$, on multiplie et on divise par $\sqrt{x^2+2x} + x > 0$ :
$$\sqrt{x^2+2x}-x = \frac{\left(\sqrt{x^2+2x}-x\right)\left(\sqrt{x^2+2x}+x\right)}{\sqrt{x^2+2x}+x} = \frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}+x} = \frac{2x}{\sqrt{x^2+2x}+x}.$$

**Étape 3 — Factoriser par $x$ en utilisant $x > 0$.**
Pour $x > 0$, on a $x^2 + 2x = x^2\left(1 + \frac{2}{x}\right)$ et $\sqrt{x^2} = x$, donc
$$\sqrt{x^2+2x} = x\sqrt{1+\frac{2}{x}}.$$
En remplaçant dans l'expression :
$$\sqrt{x^2+2x}-x = \frac{2x}{x\sqrt{1+\frac{2}{x}}+x} = \frac{2x}{x\left(\sqrt{1+\frac{2}{x}}+1\right)} = \frac{2}{\sqrt{1+\frac{2}{x}}+1}.$$

**Étape 4 — Calculer la limite et vérifier.**
Quand $x \to +\infty$, $\frac{2}{x} \to 0$, donc $\sqrt{1+\frac{2}{x}} \to 1$ et le dénominateur tend vers $1 + 1 = 2 \neq 0$. Ainsi
$$\lim_{x\to+\infty}\left(\sqrt{x^2+2x}-x\right) = \frac{2}{2} = 1.$$
Contrôle numérique : pour $x = 100$, $\sqrt{10000 + 200} - 100 = \sqrt{10200} - 100 \approx 100{,}995 - 100 = 0{,}995$, valeur proche de $1$.

> **Conclusion.** La limite vaut $\boxed{1}$.
`,
  "tle-continuite-ex13": r`
**Question 1 — Calculer $f'(x)$ et en déduire que $f$ est strictement croissante sur $\mathbb{R}$.**

**Étape 1 — Calculer la dérivée.**
La fonction $f(x) = x^3 + x - 3$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$. En dérivant terme à terme :
$$f'(x) = 3x^2 + 1.$$

**Étape 2 — Étudier le signe et conclure.**
Pour tout réel $x$, on a $x^2 \ge 0$, donc $3x^2 \ge 0$, puis $f'(x) = 3x^2 + 1 \ge 1 > 0$. La dérivée de $f$ est strictement positive en tout point de $\mathbb{R}$ : par le lien entre signe de la dérivée et variations, la fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Question 2 — Montrer que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, et que $\alpha \in ]1\,;\,2[$.**

**Étape 1 — Existence d'une solution dans $]1\,;\,2[$.**
La fonction $f$ est polynôme, donc continue sur $\mathbb{R}$. On calcule :
$$f(1) = 1^3 + 1 - 3 = -1 < 0 \qquad\text{et}\qquad f(2) = 2^3 + 2 - 3 = 8 + 2 - 3 = 7 > 0.$$
Le nombre $0$ est donc compris entre $f(1)$ et $f(2)$. D'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ admet au moins une solution dans $[1\,;\,2]$ ; comme $f(1) \neq 0$ et $f(2) \neq 0$, cette solution est dans $]1\,;\,2[$.

**Étape 2 — Unicité sur $\mathbb{R}$.**
Soit $\alpha$ une solution. Si $x < 1$, alors, par stricte croissance, $f(x) < f(1) = -1 < 0$ : aucune solution sur $]-\infty\,;\,1[$. Si $x > 2$, alors $f(x) > f(2) = 7 > 0$ : aucune solution sur $]2\,;\,+\infty[$. Enfin, sur $[1\,;\,2]$, la fonction $f$ est continue et strictement croissante : elle prend donc chaque valeur de $[f(1)\,;\,f(2)]$ une seule fois. En particulier, $0$ n'est atteint qu'une fois. L'équation $f(x) = 0$ admet donc une unique solution $\alpha$ dans $\mathbb{R}$, et $\alpha \in ]1\,;\,2[$.

**Question 3 — Montrer que $f(1{,}21) < 0$ et que $f(1{,}22) > 0$, puis en déduire un encadrement d'amplitude $10^{-2}$ de $\alpha$.**

**Étape 1 — Calculer $f(1{,}21)$.**
On calcule d'abord $1{,}21^2 = 1{,}4641$, puis $1{,}21^3 = 1{,}4641 \times 1{,}21 = 1{,}771561$. Ainsi
$$f(1{,}21) = 1{,}771561 + 1{,}21 - 3 = 2{,}981561 - 3 = -0{,}018439 < 0.$$

**Étape 2 — Calculer $f(1{,}22)$.**
On calcule $1{,}22^2 = 1{,}4884$, puis $1{,}22^3 = 1{,}4884 \times 1{,}22 = 1{,}815848$. Ainsi
$$f(1{,}22) = 1{,}815848 + 1{,}22 - 3 = 3{,}035848 - 3 = 0{,}035848 > 0.$$

**Étape 3 — En déduire l'encadrement.**
La fonction $f$ est strictement croissante sur $\mathbb{R}$. Comme $f(1{,}21) < 0 = f(\alpha)$, on a $1{,}21 < \alpha$ ; comme $f(\alpha) = 0 < f(1{,}22)$, on a $\alpha < 1{,}22$. Donc
$$1{,}21 < \alpha < 1{,}22.$$
L'amplitude de cet encadrement est $1{,}22 - 1{,}21 = 0{,}01 = 10^{-2}$.

**Question 4 — Donner la valeur de $\alpha$ arrondie à $10^{-2}$.**

**Étape 1 — Déterminer de quel côté de la valeur médiane se trouve $\alpha$.**
L'encadrement $1{,}21 < \alpha < 1{,}22$ ne suffit pas à choisir entre un arrondi à $1{,}21$ et un arrondi à $1{,}22$ : il faut comparer $\alpha$ au milieu $1{,}215$ de l'intervalle. Calculons $f(1{,}215)$ :
$$1{,}215^2 = 1{,}476225, \qquad 1{,}215^3 = 1{,}476225 \times 1{,}215 = 1{,}793613375,$$
d'où
$$f(1{,}215) = 1{,}793613375 + 1{,}215 - 3 = 0{,}008613375 > 0.$$

**Étape 2 — Conclure sur l'arrondi.**
Comme $f$ est strictement croissante et que $f(\alpha) = 0 < f(1{,}215)$, on obtient $\alpha < 1{,}215$. Ainsi
$$1{,}21 < \alpha < 1{,}215,$$
donc $\alpha$ est plus proche de $1{,}21$ que de $1{,}22$. (En affinant, on trouve $\alpha \approx 1{,}2134$.) La valeur de $\alpha$ arrondie à $10^{-2}$ est donc $1{,}21$.

> **Conclusion.** La valeur de $\alpha$ arrondie à $10^{-2}$ est $\boxed{1{,}21}$.
`,
  "tle-continuite-ex14": r`
**Question 1 — Calculer $f'(x)$, étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ sur $[-2\,;\,2]$.**

**Étape 1 — Calculer la dérivée.**
La fonction $f(x) = x^3 - 3x + 1$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$ :
$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1).$$

**Étape 2 — Étudier le signe de $f'(x)$ sur $[-2\,;\,2]$.**
Le trinôme $x^2 - 1$, de coefficient dominant positif, a pour racines $-1$ et $1$ : il est positif à l'extérieur des racines et négatif entre elles. Donc sur $[-2\,;\,2]$ : $f'(x) > 0$ sur $[-2\,;\,-1[$, $f'(x) < 0$ sur $]-1\,;\,1[$, $f'(x) > 0$ sur $]1\,;\,2]$, et $f'(-1) = f'(1) = 0$.

**Étape 3 — Calculer les valeurs utiles.**
$$f(-2) = -8 + 6 + 1 = -1, \qquad f(-1) = -1 + 3 + 1 = 3,$$
$$f(1) = 1 - 3 + 1 = -1, \qquad f(2) = 8 - 6 + 1 = 3.$$

**Étape 4 — Dresser le tableau de variations.**
La fonction $f$ croît de $-1$ à $3$ sur $[-2\,;\,-1]$, décroît de $3$ à $-1$ sur $[-1\,;\,1]$, puis croît de $-1$ à $3$ sur $[1\,;\,2]$ :
$$\begin{array}{c|ccccccc}
x & -2 & & -1 & & 1 & & 2 \\
\hline
f'(x) & & + & 0 & - & 0 & + & \\
\hline
f(x) & -1 & \nearrow & 3 & \searrow & -1 & \nearrow & 3
\end{array}$$

**Question 2 — Montrer que l'équation $f(x) = 0$ admet exactement trois solutions dans $[-2\,;\,2]$ : l'une dans $]-2\,;\,-1[$, l'autre dans $]-1\,;\,1[$ et la troisième dans $]1\,;\,2[$.**

**Étape 1 — Sur $]-2\,;\,-1[$.**
$f$ est continue et strictement croissante sur $[-2\,;\,-1]$, avec $f(-2) = -1 < 0 < 3 = f(-1)$. D'après le théorème des valeurs intermédiaires (version stricte), $f(x) = 0$ admet une unique solution dans $[-2\,;\,-1]$, donc dans $]-2\,;\,-1[$ puisque $f(-2) \neq 0$ et $f(-1) \neq 0$.

**Étape 2 — Sur $]-1\,;\,1[$.**
$f$ est continue et strictement décroissante sur $[-1\,;\,1]$, avec $f(1) = -1 < 0 < 3 = f(-1)$. Le même théorème donne une unique solution dans $[-1\,;\,1]$, donc dans $]-1\,;\,1[$ car $f(-1) \neq 0$ et $f(1) \neq 0$.

**Étape 3 — Sur $]1\,;\,2[$.**
$f$ est continue et strictement croissante sur $[1\,;\,2]$, avec $f(1) = -1 < 0 < 3 = f(2)$. Il y a donc une unique solution dans $[1\,;\,2]$, et elle appartient à $]1\,;\,2[$ car $f(1) \neq 0$ et $f(2) \neq 0$.

**Étape 4 — Bilan.**
Ces trois intervalles sont disjoints et contiennent chacun exactement une solution. Les points restants $-1$ et $1$ ne sont pas solutions car $f(-1) = 3 \neq 0$ et $f(1) = -1 \neq 0$. L'équation admet donc exactement trois solutions dans $[-2\,;\,2]$ ; la plus grande, notée $\alpha$, est celle de $]1\,;\,2[$.

**Question 3 — Montrer que la plus grande solution $\alpha$ vérifie $1{,}5 < \alpha < 1{,}6$.**

**Étape 1 — Calculer $f(1{,}5)$.**
$$1{,}5^3 = 3{,}375, \qquad f(1{,}5) = 3{,}375 - 3 \times 1{,}5 + 1 = 3{,}375 - 4{,}5 + 1 = -0{,}125 < 0.$$

**Étape 2 — Calculer $f(1{,}6)$.**
$$1{,}6^3 = 4{,}096, \qquad f(1{,}6) = 4{,}096 - 3 \times 1{,}6 + 1 = 4{,}096 - 4{,}8 + 1 = 0{,}296 > 0.$$

**Étape 3 — Conclure.**
Sur $[1\,;\,2]$, la fonction $f$ est strictement croissante et $\alpha$ est l'unique solution de $f(x) = 0$ sur cet intervalle. Comme $f(1{,}5) = -0{,}125 < 0 = f(\alpha)$, on a $1{,}5 < \alpha$ ; comme $f(\alpha) = 0 < 0{,}296 = f(1{,}6)$, on a $\alpha < 1{,}6$. Ainsi $1{,}5 < \alpha < 1{,}6$.

**Question 4 — Donner la valeur de $\alpha$ arrondie à $10^{-1}$.**

**Étape 1 — Comparer $\alpha$ au milieu de l'intervalle.**
L'encadrement $1{,}5 < \alpha < 1{,}6$ ne permet pas encore de choisir l'arrondi à $10^{-1}$ : il faut savoir si $\alpha$ est inférieur ou supérieur à $1{,}55$. Calculons $f(1{,}55)$ :
$$1{,}55^2 = 2{,}4025, \qquad 1{,}55^3 = 2{,}4025 \times 1{,}55 = 3{,}723875,$$
$$f(1{,}55) = 3{,}723875 - 3 \times 1{,}55 + 1 = 3{,}723875 - 4{,}65 + 1 = 0{,}073875 > 0.$$

**Étape 2 — Conclure sur l'arrondi.**
Comme $f$ est strictement croissante sur $[1\,;\,2]$ et que $f(\alpha) = 0 < f(1{,}55)$, on a $\alpha < 1{,}55$. Avec $f(1{,}5) < 0 = f(\alpha)$, on obtient
$$1{,}5 < \alpha < 1{,}55.$$
Ainsi $\alpha$ est plus proche de $1{,}5$ que de $1{,}6$ : la valeur de $\alpha$ arrondie à $10^{-1}$ est donc $1{,}5$.

> **Conclusion.** La valeur de $\alpha$ arrondie à $10^{-1}$ est $\boxed{1{,}5}$.
`,
  "tle-continuite-ex15": r`
**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x$ tend vers $-\infty$, le numérateur $4x - 3$ tend vers $-\infty$ et le dénominateur $x + 2$ tend vers $-\infty$. Le quotient se présente donc sous la forme indéterminée « $\frac{-\infty}{-\infty}$ ».

**Étape 2 — Factoriser par $x$ et simplifier.**
Pour $x \neq 0$ et $x \neq -2$ :
$$\frac{4x-3}{x+2} = \frac{x\left(4-\frac{3}{x}\right)}{x\left(1+\frac{2}{x}\right)} = \frac{4-\frac{3}{x}}{1+\frac{2}{x}}.$$

**Étape 3 — Calculer la limite en $-\infty$.**
Quand $x$ tend vers $-\infty$, on a $\frac{3}{x} \to 0$ et $\frac{2}{x} \to 0$. Par opérations sur les limites, le numérateur tend vers $4 - 0 = 4$ et le dénominateur vers $1 + 0 = 1 \neq 0$. Le quotient tend donc vers
$$\lim_{x\to-\infty} \frac{4x-3}{x+2} = \frac{4}{1} = 4.$$
La droite $y = 4$ est une asymptote horizontale à la courbe en $-\infty$ (et également en $+\infty$). C'est la proposition D.

**Étape 4 — Éliminer les autres propositions et vérifier.**
La proposition A ($-\infty$) est fausse : la limite est finie, la forme indéterminée a été levée. La proposition B ($-2$) est fausse : $-2$ est la valeur interdite, qui correspond à une asymptote verticale éventuelle, pas à la limite en $-\infty$. La proposition C ($0$) est fausse : le numérateur tend vers $4$, pas vers $0$. Contrôle numérique : pour $x = -1000$, $\frac{4 \times (-1000) - 3}{-1000 + 2} = \frac{-4003}{-998} \approx 4{,}011$, valeur proche de $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».
`,
  "tle-continuite-ex16": r`
**Étape 1 — Vérifier qu'il s'agit d'une forme indéterminée.**
Quand $x$ tend vers $1$, le numérateur $2x^2 + x - 3$ tend vers $2 \times 1^2 + 1 - 3 = 2 + 1 - 3 = 0$, et le dénominateur $x - 1$ tend vers $1 - 1 = 0$. On est donc en présence d'une forme indéterminée « $\frac{0}{0}$ ».

**Étape 2 — Factoriser le numérateur par $x - 1$.**
Puisque $1$ est racine du numérateur, on cherche des réels $a$ et $b$ tels que
$$2x^2 + x - 3 = (x - 1)(ax + b).$$
En développant : $(x - 1)(ax + b) = ax^2 + (b - a)x - b$. Par identification des coefficients, $a = 2$, $-b = -3$ donc $b = 3$, et l'on vérifie bien $b - a = 3 - 2 = 1$. Ainsi
$$2x^2 + x - 3 = (x - 1)(2x + 3).$$
Contrôle : $(x-1)(2x+3) = 2x^2 + 3x - 2x - 3 = 2x^2 + x - 3$.

**Étape 3 — Simplifier et calculer la limite.**
Pour $x \neq 1$, on peut simplifier par $x - 1 \neq 0$ :
$$\frac{2x^2 + x - 3}{x - 1} = \frac{(x - 1)(2x + 3)}{x - 1} = 2x + 3.$$
La limite en $1$ ne dépend pas de la valeur en $1$, donc
$$\lim_{x\to 1} \frac{2x^2 + x - 3}{x - 1} = \lim_{x\to 1} (2x + 3) = 2 \times 1 + 3 = 5.$$

**Étape 4 — Vérifier.**
Pour $x = 1{,}01$, le numérateur vaut $2 \times 1{,}01^2 + 1{,}01 - 3 = 2{,}0402 + 1{,}01 - 3 = 0{,}0502$ et le dénominateur vaut $0{,}01$, donc le quotient vaut $5{,}02$, proche de $5$. Le résultat est cohérent.

> **Conclusion.** La limite vaut $\boxed{5}$.
`,
  "tle-continuite-ex17": r`
**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x$ tend vers $+\infty$, le numérateur $7x^2 - 1$ tend vers $+\infty$ et le dénominateur $2x^2 + 3$ tend vers $+\infty$. Le quotient est donc sous la forme indéterminée « $\frac{+\infty}{+\infty}$ ».

**Étape 2 — Factoriser par $x^2$ au numérateur et au dénominateur.**
Pour $x \neq 0$ :
$$f(x) = \frac{7x^2 - 1}{2x^2 + 3} = \frac{x^2\left(7 - \frac{1}{x^2}\right)}{x^2\left(2 + \frac{3}{x^2}\right)} = \frac{7 - \frac{1}{x^2}}{2 + \frac{3}{x^2}}.$$

**Étape 3 — Calculer la limite.**
Quand $x \to +\infty$, on a $\frac{1}{x^2} \to 0$ et $\frac{3}{x^2} \to 0$. Le numérateur tend vers $7 - 0 = 7$ et le dénominateur vers $2 + 0 = 2 \neq 0$. Ainsi
$$\lim_{x\to+\infty} f(x) = \frac{7}{2} = 3{,}5.$$

**Étape 4 — Interpréter et vérifier.**
La droite d'équation $y = \frac{7}{2}$ est asymptote horizontale à la courbe de $f$ en $+\infty$. Comme $y = a$ est cette asymptote, on a $a = \frac{7}{2} = 3{,}5$ (on trouverait la même limite en $-\infty$, car la fonction est paire). Contrôle numérique : $f(100) = \frac{70000 - 1}{20000 + 3} = \frac{69999}{20003} \approx 3{,}4994$, proche de $3{,}5$.

> **Conclusion.** On a $a = \boxed{3{,}5}$.
`,
  "tle-continuite-ex18": r`
**Étape 1 — Rappeler la définition de la partie entière.**
Pour tout réel $x$, $\lfloor x \rfloor$ est le plus grand entier inférieur ou égal à $x$. En particulier, $\lfloor 0 \rfloor = 0$. Pour les réels voisins de $0$, il faut distinguer les négatifs et les positifs :
- si $-1 \le x < 0$, alors $\lfloor x \rfloor = -1$ ;
- si $0 \le x < 1$, alors $\lfloor x \rfloor = 0$.

**Étape 2 — Calculer la limite à gauche en $0$.**
Quand $x$ tend vers $0$ par valeurs inférieures, $x$ est dans $]-1\,;\,0[$, donc $\lfloor x \rfloor = -1$ est constant au voisinage à gauche de $0$. Ainsi
$$\lim_{x\to 0^-} \lfloor x \rfloor = -1.$$

**Étape 3 — Calculer la limite à droite en $0$.**
Quand $x$ tend vers $0$ par valeurs supérieures, $x$ est dans $]0\,;\,1[$, donc $\lfloor x \rfloor = 0$. Ainsi
$$\lim_{x\to 0^+} \lfloor x \rfloor = 0 = \lfloor 0 \rfloor.$$

**Étape 4 — Conclure.**
La limite à gauche ($-1$) et la limite à droite ($0$) en $0$ sont différentes : la fonction partie entière n'admet pas de limite en $0$, et à plus forte raison elle n'est pas continue en $0$. En $0$, la courbe présente même un saut d'une unité. La réponse est donc négative.

> **Conclusion.** La fonction partie entière n'est pas continue en $0$ : la réponse est « non ».
`,
  "tle-continuite-ex19": r`
**Étape 1 — Énoncer la définition de la continuité en un point.**
Soit $f$ définie sur un intervalle ouvert contenant $a$. La fonction $f$ est continue en $a$ si et seulement si la limite de $f$ en $a$ existe et est égale à la valeur de $f$ en $a$ :
$$\lim_{x\to a} f(x) = f(a).$$
C'est exactement la proposition A.

**Étape 2 — Éliminer la proposition B.**
La dérivabilité en $a$ est une condition plus forte que la continuité : si $f$ est dérivable en $a$, alors $f$ est continue en $a$, mais la réciproque est fausse. Par exemple, la fonction $f(x) = \lvert x \rvert$ est continue en $0$ car $\lim_{x\to 0} \lvert x \rvert = 0 = f(0)$, mais elle n'est pas dérivable en $0$ : le taux d'accroissement vaut $1$ pour $x > 0$ et $-1$ pour $x < 0$, il n'a donc pas de limite en $0$. La condition B n'est pas nécessaire.

**Étape 3 — Éliminer les propositions C et D.**
La proposition C ($\lim_{x\to a} f(x) = 0$) n'est ni nécessaire ni suffisante : prendre $f(x) = x + 1$ et $a = 0$, alors $f$ est continue en $0$ avec $\lim_{x\to 0} f(x) = 1 \neq 0$. De même, la proposition D ($f(a) = 0$) ne suffit pas : la fonction définie par $f(x) = 1$ pour $x \neq 0$ et $f(0) = 0$ vérifie $f(0) = 0$ mais $\lim_{x\to 0} f(x) = 1 \neq f(0)$, elle n'est pas continue en $0$.

**Étape 4 — Vérifier la proposition A sur un exemple.**
La fonction $f(x) = x^2 + 1$ vérifie en tout $a \in \mathbb{R}$ : $\lim_{x\to a} f(x) = a^2 + 1 = f(a)$. Elle est donc continue en $a$, conformément à la définition.

> **Conclusion.** La bonne réponse est la proposition A : « Si et seulement si $\lim_{x\to a} f(x) = f(a)$. »
`,
  "tle-continuite-ex20": r`
**Étape 1 — Préciser le domaine et repérer la forme indéterminée.**
La racine $\sqrt{x^2 + 3x}$ est définie lorsque $x^2 + 3x = x(x + 3) \ge 0$, c'est-à-dire pour $x \le -3$ ou $x \ge 0$. Quand $x$ tend vers $-\infty$, on peut donc supposer $x \le -3$. Alors $\sqrt{x^2 + 3x}$ tend vers $+\infty$ et $x$ tend vers $-\infty$ : la somme est de la forme indéterminée « $+\infty - \infty$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $x \le -3$, on multiplie et on divise par $\sqrt{x^2 + 3x} - x$, qui est non nul (c'est une somme de deux termes positifs) :
$$\sqrt{x^2+3x}+x = \frac{\left(\sqrt{x^2+3x}+x\right)\left(\sqrt{x^2+3x}-x\right)}{\sqrt{x^2+3x}-x} = \frac{(x^2+3x)-x^2}{\sqrt{x^2+3x}-x} = \frac{3x}{\sqrt{x^2+3x}-x}.$$

**Étape 3 — Factoriser avec précaution car $x < 0$.**
Pour $x < 0$, on a $x^2 + 3x = x^2\left(1 + \frac{3}{x}\right)$ et $\sqrt{x^2} = \lvert x \rvert = -x$. Donc
$$\sqrt{x^2 + 3x} = -x\sqrt{1 + \frac{3}{x}}.$$
En remplaçant au dénominateur :
$$\frac{3x}{\sqrt{x^2+3x}-x} = \frac{3x}{-x\sqrt{1+\frac{3}{x}} - x} = \frac{3x}{-x\left(\sqrt{1+\frac{3}{x}} + 1\right)} = \frac{-3}{\sqrt{1+\frac{3}{x}} + 1}.$$

**Étape 4 — Calculer la limite.**
Quand $x \to -\infty$, $\frac{3}{x} \to 0$, donc $\sqrt{1 + \frac{3}{x}} \to 1$ et le dénominateur tend vers $1 + 1 = 2 \neq 0$. Ainsi
$$\lim_{x\to-\infty}\left(\sqrt{x^2+3x}+x\right) = \frac{-3}{2} = -1{,}5.$$

**Étape 5 — Vérifier.**
Pour $x = -100$, $\sqrt{10000 - 300} - 100 = \sqrt{9700} - 100 \approx 98{,}489 - 100 = -1{,}511$, valeur proche de $-1{,}5$. Le signe négatif est cohérent : pour $x$ très négatif, $x^2 + 3x < x^2$ donc $\sqrt{x^2+3x} < \lvert x \rvert = -x$, et la somme $\sqrt{x^2+3x} + x$ est négative.

> **Conclusion.** La limite vaut $\boxed{-1{,}5}$.
`,
  "tle-continuite-ex21": r`
**Étape 1 — Reconnaître la forme indéterminée.**
Quand $x$ tend vers $0$, $\frac{1}{2+x}$ tend vers $\frac{1}{2}$, donc le numérateur $\frac{1}{2+x} - \frac{1}{2}$ tend vers $0$, et le dénominateur $x$ tend vers $0$. On est en présence d'une forme indéterminée « $\frac{0}{0}$ ». La fonction est définie pour $x \neq 0$ et $x \neq -2$.

**Étape 2 — Réduire le numérateur au même dénominateur.**
Pour $x \neq -2$ :
$$\frac{1}{2+x} - \frac{1}{2} = \frac{2 - (2+x)}{2(2+x)} = \frac{2 - 2 - x}{2(2+x)} = \frac{-x}{2(2+x)}.$$

**Étape 3 — Simplifier par $x$.**
Pour $x \neq 0$ et $x \neq -2$ :
$$\frac{\frac{1}{2+x} - \frac{1}{2}}{x} = \frac{-x}{2(2+x)\,x} = \frac{-1}{2(2+x)}.$$

**Étape 4 — Calculer la limite.**
Quand $x$ tend vers $0$, le dénominateur $2(2+x)$ tend vers $2 \times 2 = 4 \neq 0$. Donc
$$\lim_{x\to 0} \frac{\frac{1}{2+x} - \frac{1}{2}}{x} = -\frac{1}{4} = -0{,}25.$$

**Étape 5 — Interpréter et vérifier.**
Ce quotient est le taux d'accroissement entre $0$ et $x$ de la fonction $g(t) = \frac{1}{2+t}$ : en effet $g(0) = \frac{1}{2}$ et $\frac{g(x)-g(0)}{x} = \frac{1}{x}\left(\frac{1}{2+x} - \frac{1}{2}\right)$. Sa limite en $0$ est donc le nombre dérivé $g'(0)$. Or $g'(t) = -\frac{1}{(2+t)^2}$, d'où $g'(0) = -\frac{1}{4}$ : on retrouve bien le résultat.

> **Conclusion.** La limite vaut $\boxed{-0{,}25}$.
`,
  "tle-continuite-ex22": r`
**Étape 1 — Identifier une identité remarquable.**
Pour $x \ge 0$, on a $x = (\sqrt{x})^2$. Donc
$$x - 1 = (\sqrt{x})^2 - 1^2 = (\sqrt{x} - 1)(\sqrt{x} + 1),$$
en utilisant $a^2 - b^2 = (a-b)(a+b)$ avec $a = \sqrt{x}$ et $b = 1$.

**Étape 2 — Simplifier pour $x \neq 1$.**
La condition $x \ge 0$ et $x \neq 1$ garantit $\sqrt{x} \neq 1$, donc $\sqrt{x} - 1 \neq 0$ et $x - 1 \neq 0$. On peut alors simplifier :
$$\frac{\sqrt{x} - 1}{x - 1} = \frac{\sqrt{x} - 1}{(\sqrt{x} - 1)(\sqrt{x} + 1)} = \frac{1}{\sqrt{x} + 1}.$$

**Étape 3 — Vérifier par une autre méthode.**
On peut aussi multiplier le numérateur et le dénominateur par l'expression conjuguée $\sqrt{x} + 1$ :
$$\frac{\sqrt{x}-1}{x-1} = \frac{(\sqrt{x}-1)(\sqrt{x}+1)}{(x-1)(\sqrt{x}+1)} = \frac{x-1}{(x-1)(\sqrt{x}+1)} = \frac{1}{\sqrt{x}+1}.$$
Contrôle numérique avec $x = 4$ : $\frac{\sqrt{4}-1}{4-1} = \frac{2-1}{3} = \frac{1}{3}$ et $\frac{1}{\sqrt{4}+1} = \frac{1}{2+1} = \frac{1}{3}$ : les deux expressions coïncident.

**Étape 4 — Remarque sur la limite en $1$.**
L'expression simplifiée permet de prolonger la fonction par continuité en $1$ : $\lim_{x\to 1} \frac{\sqrt{x}-1}{x-1} = \frac{1}{\sqrt{1}+1} = \frac{1}{2}$. L'expression demandée est obtenue pour tout $x \ge 0$, $x \neq 1$.

> **Conclusion.** L'expression simplifiée est $\boxed{\frac{1}{\sqrt{x}+1}}$, soit 1/(sqrt(x)+1) pour la saisie.
`,
  "tle-continuite-ex23": r`
**Étape 1 — Méthode générale.**
Pour une fonction rationnelle, la limite en $+\infty$ s'obtient en factorisant par le terme de plus haut degré au numérateur et au dénominateur, puis en utilisant $\lim_{x\to+\infty} \frac{1}{x^k} = 0$ pour tout entier $k \ge 1$. On examine chaque proposition.

**Étape 2 — Proposition A : $f(x) = \frac{4x - 1}{2x + 5}$.**
Pour $x \neq 0$ :
$$f(x) = \frac{x\left(4-\frac{1}{x}\right)}{x\left(2+\frac{5}{x}\right)} = \frac{4-\frac{1}{x}}{2+\frac{5}{x}} \to \frac{4}{2} = 2.$$
Donc $\lim_{x\to+\infty} f(x) = 2$ : la proposition A convient.

**Étape 3 — Proposition B : $g(x) = \frac{2x^2 + 3}{x^2 + x + 1}$.**
Pour $x \neq 0$, en factorisant par $x^2$ :
$$g(x) = \frac{2+\frac{3}{x^2}}{1+\frac{1}{x}+\frac{1}{x^2}} \to \frac{2+0}{1+0+0} = 2.$$
Donc $\lim_{x\to+\infty} g(x) = 2$ : la proposition B convient.

**Étape 4 — Proposition C : $h(x) = \frac{2x^2}{x^4 + 1}$.**
Pour $x \neq 0$, en divisant numérateur et dénominateur par $x^4$ :
$$h(x) = \frac{\frac{2}{x^2}}{1+\frac{1}{x^4}} \to \frac{0}{1} = 0 \neq 2.$$
La proposition C ne convient pas (la droite $y = 0$ est asymptote horizontale).

**Étape 5 — Proposition D : $k(x) = \frac{2}{x^2} + 3$.**
Quand $x \to +\infty$, $\frac{2}{x^2} \to 0$, donc $k(x) \to 0 + 3 = 3 \neq 2$. La proposition D ne convient pas (asymptote horizontale $y = 3$).

**Étape 6 — Proposition E : $m(x) = \frac{6x^2 - x + 1}{3x^2 + 2}$.**
Pour $x \neq 0$, en factorisant par $x^2$ :
$$m(x) = \frac{6-\frac{1}{x}+\frac{1}{x^2}}{3+\frac{2}{x^2}} \to \frac{6}{3} = 2.$$
Donc $\lim_{x\to+\infty} m(x) = 2$ : la proposition E convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = \frac{4x - 1}{2x + 5}$ », la proposition B : « $g(x) = \frac{2x^2 + 3}{x^2 + x + 1}$ » et la proposition E : « $m(x) = \frac{6x^2 - x + 1}{3x^2 + 2}$ ».
`,
  "tle-continuite-ex24": r`
**Étape 1 — Effectuer le changement de variable.**
L'équation $x^4 - 4x^2 + 1 = 0$ est une équation bicarrée. On pose $X = x^2$. Comme $x$ est réel, $X \ge 0$, et $x^4 = (x^2)^2 = X^2$. L'équation devient
$$X^2 - 4X + 1 = 0.$$

**Étape 2 — Résoudre l'équation du second degré en $X$.**
On calcule le discriminant :
$$\Delta = (-4)^2 - 4 \times 1 \times 1 = 16 - 4 = 12 > 0.$$
L'équation admet donc deux solutions réelles distinctes :
$$X_1 = \frac{4 - \sqrt{12}}{2} = \frac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3}, \qquad X_2 = \frac{4 + \sqrt{12}}{2} = \frac{4 + 2\sqrt{3}}{2} = 2 + \sqrt{3}.$$
On a utilisé $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$.

**Étape 3 — Vérifier que les deux valeurs de $X$ sont positives.**
On sait que $1 < \sqrt{3} < 2$ (car $\sqrt{3} \approx 1{,}732$). Donc $2 - \sqrt{3} > 0$ et $2 + \sqrt{3} > 0$. Les deux valeurs $X_1$ et $X_2$ sont bien dans $[0\,;\,+\infty[$ : elles conduisent toutes deux à des solutions réelles pour $x$.

**Étape 4 — Revenir à $x$ et compter les solutions.**
- L'équation $x^2 = 2 - \sqrt{3}$ admet deux solutions réelles opposées : $x = \sqrt{2 - \sqrt{3}}$ et $x = -\sqrt{2 - \sqrt{3}}$.
- L'équation $x^2 = 2 + \sqrt{3}$ admet deux solutions réelles opposées : $x = \sqrt{2 + \sqrt{3}}$ et $x = -\sqrt{2 + \sqrt{3}}$.

**Étape 5 — Conclure.**
Comme $0 < 2 - \sqrt{3} < 2 + \sqrt{3}$, on a $0 < \sqrt{2 - \sqrt{3}} < \sqrt{2 + \sqrt{3}}$, donc les quatre nombres $\sqrt{2 - \sqrt{3}}$, $-\sqrt{2 - \sqrt{3}}$, $\sqrt{2 + \sqrt{3}}$ et $-\sqrt{2 + \sqrt{3}}$ sont deux à deux distincts. L'équation admet donc exactement $4$ solutions réelles.

> **Conclusion.** L'équation admet $\boxed{4}$ solutions réelles.
`,
  "tle-continuite-ex25": r`
**Étape 1 — Vérifier les hypothèses du théorème des valeurs intermédiaires.**
L'énoncé indique que $f$ est continue sur l'intervalle fermé $[0\,;\,3]$. C'est l'hypothèse principale du théorème des valeurs intermédiaires. Aucune hypothèse de monotonie n'est donnée.

**Étape 2 — Vérifier que $2$ est compris entre $f(0)$ et $f(3)$.**
On a $f(0) = -1$ et $f(3) = 4$. Or
$$-1 \le 2 \le 4, \qquad\text{c'est-à-dire}\qquad f(0) \le 2 \le f(3).$$
Le nombre $2$ appartient donc à l'intervalle $[f(0)\,;\,f(3)]$.

**Étape 3 — Appliquer le théorème des valeurs intermédiaires.**
D'après le théorème des valeurs intermédiaires, toute fonction continue sur $[0\,;\,3]$ prend toutes les valeurs comprises entre $f(0)$ et $f(3)$. En particulier, il existe au moins un réel $c \in [0\,;\,3]$ tel que $f(c) = 2$. L'équation $f(x) = 2$ admet donc au moins une solution dans $[0\,;\,3]$.

**Étape 4 — Discuter les autres réponses possibles.**
La réponse « aucune » est exclue : le théorème garantit l'existence d'au moins une solution. La réponse « exactement une » ne peut pas être affirmée : l'unicité nécessiterait la stricte monotonie de $f$, qui n'est pas supposée. Une fonction continue sur $[0\,;\,3]$ vérifiant $f(0) = -1$ et $f(3) = 4$ peut très bien osciller et couper plusieurs fois la droite d'équation $y = 2$ (par exemple en montant jusqu'à $5$, en redescendant à $0$, puis en remontant à $4$). On peut seulement affirmer l'existence d'au moins une solution.

> **Conclusion.** On peut affirmer que l'équation $f(x) = 2$ admet « au moins une » solution dans $[0\,;\,3]$.
`,
  "tle-continuite-ex26": r`
**Étape 1 — Traduire la notion d'asymptote oblique.**
La droite d'équation $y = ax + b$ est une asymptote oblique à la courbe de $f$ en $+\infty$ (et en $-\infty$) si
$$\lim_{x\to\pm\infty} \big(f(x) - (ax + b)\big) = 0.$$
Pour une fraction rationnelle dont le numérateur a un degré de plus que le dénominateur, on obtient cette forme en écrivant $f(x) = ax + b + \frac{c}{x+1}$.

**Étape 2 — Faire apparaître le facteur $x + 1$ au numérateur.**
On écrit $2x^2 - 3x + 1$ en regroupant les termes pour faire apparaître $x + 1$ :
$$2x^2 - 3x + 1 = 2x(x + 1) - 5x + 1 = 2x(x + 1) - 5(x + 1) + 6.$$
En effet, en développant : $2x^2 + 2x - 5x - 5 + 6 = 2x^2 - 3x + 1$.

**Étape 3 — Écrire $f(x)$ sous la forme demandée.**
Pour $x \neq -1$ :
$$f(x) = \frac{2x(x + 1) - 5(x + 1) + 6}{x + 1} = 2x - 5 + \frac{6}{x + 1}.$$

**Étape 4 — Montrer que la droite $y = 2x - 5$ est asymptote.**
On calcule la différence entre $f(x)$ et $2x - 5$ :
$$f(x) - (2x - 5) = \frac{6}{x + 1}.$$
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, le quotient $\frac{6}{x + 1}$ tend vers $0$ (son dénominateur tend vers $\pm\infty$). Donc la droite d'équation $y = 2x - 5$ est une asymptote oblique à la courbe en $+\infty$ et en $-\infty$ : c'est la proposition A.

**Étape 5 — Éliminer les autres propositions.**
- Pour $y = 2x - 3$ (proposition B) : $f(x) - (2x - 3) = -2 + \frac{6}{x+1} \to -2 \neq 0$.
- Pour $y = 2x + 5$ (proposition C) : $f(x) - (2x + 5) = -10 + \frac{6}{x+1} \to -10 \neq 0$.
- Pour $y = -2x + 5$ (proposition D) : $f(x) - (-2x + 5) = 4x - 10 + \frac{6}{x+1}$, qui tend vers $+\infty$ en $+\infty$ et vers $-\infty$ en $-\infty$, donc pas vers $0$.

Seule la proposition A convient. Remarque : la droite $x = -1$ est une asymptote verticale à la courbe.

> **Conclusion.** La bonne réponse est la proposition A : « $y = 2x - 5$ ».
`,
  "tle-continuite-ex27": r`
**Étape 1 — Principe d'étude.**
Pour chaque fonction, on vérifie la continuité sur les intervalles où elle est définie par une expression usuelle, puis au point de raccordement éventuel. Pour une fonction prolongée, on compare la limite au point suspect à la valeur imposée.

**Étape 2 — Proposition A : $f(x) = \frac{x^2 - 9}{x - 3}$ pour $x \neq 3$, prolongée par $f(3) = 6$.**
Pour $x \neq 3$, on factorise : $x^2 - 9 = (x - 3)(x + 3)$, donc $f(x) = x + 3$. Ainsi $\lim_{x\to 3} f(x) = 3 + 3 = 6 = f(3)$ : la fonction est continue en $3$. Sur $\mathbb{R} \setminus \{3\}$, c'est un quotient de polynômes dont le dénominateur ne s'annule pas : elle y est continue. Donc $f$ est continue sur $\mathbb{R}$. La proposition A est vraie.

**Étape 3 — Proposition B : $g(x) = \lfloor x \rfloor$.**
La fonction partie entière n'est pas continue en $0$ : $\lim_{x\to 0^-} g(x) = -1$ tandis que $\lim_{x\to 0^+} g(x) = 0 = g(0)$. La limite à gauche est différente de la valeur en $0$. La proposition B est fausse.

**Étape 4 — Proposition C : $h(x) = \sqrt{x^2 + 1}$.**
La fonction $u(x) = x^2 + 1$ est une fonction polynôme, donc continue sur $\mathbb{R}$, et elle est strictement positive sur $\mathbb{R}$ ($u(x) \ge 1 > 0$). La fonction racine carrée est continue sur $[0\,;\,+\infty[$. Par composition, $h = \sqrt{u}$ est continue sur $\mathbb{R}$. La proposition C est vraie.

**Étape 5 — Proposition D : $k(x) = \frac{1}{x^2 + 1}$.**
La fonction $k$ est une fonction rationnelle. Son dénominateur $x^2 + 1$ vérifie $x^2 + 1 \ge 1 > 0$ pour tout réel $x$ : il ne s'annule jamais. Une fonction rationnelle est continue sur chaque intervalle où son dénominateur est non nul, donc $k$ est continue sur $\mathbb{R}$. La proposition D est vraie.

**Étape 6 — Proposition E : $m(x) = \frac{\lvert x \rvert}{x}$ pour $x \neq 0$, prolongée par $m(0) = 0$.**
Pour $x > 0$, $\lvert x \rvert = x$ donc $m(x) = 1$ et $\lim_{x\to 0^+} m(x) = 1$. Pour $x < 0$, $\lvert x \rvert = -x$ donc $m(x) = -1$ et $\lim_{x\to 0^-} m(x) = -1$. Ces deux limites sont différentes l'une de l'autre et différentes de $m(0) = 0$ : la fonction n'est pas continue en $0$. La proposition E est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = \frac{x^2 - 9}{x - 3}$ pour $x \ne 3$, prolongée par $f(3) = 6$. », la proposition C : « $h(x) = \sqrt{x^2 + 1}$. » et la proposition D : « $k(x) = \frac{1}{x^2 + 1}$. »
`,
  "tle-continuite-ex28": r`
**Étape 1 — Vérifier la stricte monotonie de $f$.**
La fonction $f(x) = x^3 + 2x - 2$ est un polynôme, donc dérivable sur $\mathbb{R}$, avec
$$f'(x) = 3x^2 + 2.$$
Pour tout réel $x$, $x^2 \ge 0$ donc $3x^2 \ge 0$ et $f'(x) \ge 2 > 0$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$ (ce qui confirme l'unicité de la solution admise dans l'énoncé).

**Étape 2 — Localiser $\alpha$ grossièrement.**
On calcule $f(0) = 0^3 + 2 \times 0 - 2 = -2 < 0$ et $f(1) = 1^3 + 2 \times 1 - 2 = 1 > 0$. La fonction $f$ est continue et strictement croissante sur $[0\,;\,1]$ : d'après le théorème des valeurs intermédiaires, l'unique solution $\alpha$ de $f(x) = 0$ appartient à $]0\,;\,1[$.

**Étape 3 — Encadrer $\alpha$ à $10^{-2}$ près.**
On calcule $0{,}77^3 = 0{,}5929 \times 0{,}77 = 0{,}456533$, puis
$$f(0{,}77) = 0{,}456533 + 2 \times 0{,}77 - 2 = 0{,}456533 + 1{,}54 - 2 = -0{,}003467 < 0.$$
De même $0{,}78^3 = 0{,}6084 \times 0{,}78 = 0{,}474552$, puis
$$f(0{,}78) = 0{,}474552 + 2 \times 0{,}78 - 2 = 0{,}474552 + 1{,}56 - 2 = 0{,}034552 > 0.$$
Comme $f$ est strictement croissante, $f(0{,}77) < f(\alpha) < f(0{,}78)$ entraîne $0{,}77 < \alpha < 0{,}78$.

**Étape 4 — Préciser l'arrondi avec le milieu de l'intervalle.**
Pour savoir si $\alpha$ s'arrondit à $0{,}77$ ou à $0{,}78$, on compare $\alpha$ à $0{,}775$. On calcule $0{,}775^3 = 0{,}600625 \times 0{,}775 = 0{,}465484375$, donc
$$f(0{,}775) = 0{,}465484375 + 2 \times 0{,}775 - 2 = 0{,}465484375 + 1{,}55 - 2 = 0{,}015484375 > 0.$$
Comme $f(\alpha) = 0 < f(0{,}775)$ et que $f$ est strictement croissante, on obtient $\alpha < 0{,}775$. Finalement,
$$0{,}77 < \alpha < 0{,}775.$$
Ainsi $\alpha$ est plus proche de $0{,}77$ que de $0{,}78$ (en affinant, $\alpha \approx 0{,}771$). La valeur de $\alpha$ arrondie à $10^{-2}$ est donc $0{,}77$.

> **Conclusion.** La valeur de $\alpha$ arrondie à $10^{-2}$ est $\boxed{0{,}77}$.
`,
  "tle-continuite-ex29": r`
**Étape 1 — Montrer que $u_n > 0$ pour tout entier $n$.**
La fonction $f(x) = \frac{2x+3}{x+2}$ est définie sur $[0\,;\,+\infty[$ car $x + 2 \ge 2 > 0$ sur cet intervalle, et elle y est continue comme quotient de polynômes dont le dénominateur ne s'annule pas. Pour tout $x \ge 0$, on a $2x + 3 > 0$ et $x + 2 > 0$, donc $f(x) > 0$. Faisons une récurrence : $u_0 = 1 > 0$ ; si $u_n > 0$, alors $u_{n+1} = f(u_n) > 0$. Donc $u_n > 0$ pour tout $n \in \mathbb{N}$.

**Étape 2 — Passer à la limite dans la relation de récurrence.**
La suite $(u_n)$ converge vers un réel $\ell$. Comme $u_n > 0$ pour tout $n$, on a $\ell \ge 0$ (une suite à termes positifs a une limite positive ou nulle). En particulier $\ell + 2 \ge 2 \neq 0$, donc $f$ est continue en $\ell$. Par continuité de $f$ en $\ell$, on a $\lim_{n\to+\infty} f(u_n) = f(\ell)$. Or $u_{n+1} = f(u_n)$ : en passant à la limite quand $n \to +\infty$, on obtient
$$\ell = f(\ell) = \frac{2\ell + 3}{\ell + 2}.$$

**Étape 3 — Résoudre l'équation en $\ell$.**
Comme $\ell \ge 0$, on a $\ell + 2 \neq 0$ et on peut multiplier les deux membres par $\ell + 2$ :
$$\ell(\ell + 2) = 2\ell + 3 \iff \ell^2 + 2\ell = 2\ell + 3 \iff \ell^2 = 3.$$
Les solutions réelles de cette équation sont $\ell = \sqrt{3}$ et $\ell = -\sqrt{3}$.

**Étape 4 — Choisir la bonne valeur et vérifier.**
Or $-\sqrt{3} < 0$, ce qui contredit $\ell \ge 0$ : on exclut $-\sqrt{3}$. Il reste donc $\ell = \sqrt{3}$, qui est bien la proposition A. Vérification numérique : $u_0 = 1$, $u_1 = \frac{2 \times 1 + 3}{1 + 2} = \frac{5}{3} \approx 1{,}667$, puis $u_2 = \frac{2 \times \frac{5}{3} + 3}{\frac{5}{3} + 2} = \frac{19}{11} \approx 1{,}727$ et $u_3 = \frac{71}{41} \approx 1{,}732$, ce qui est cohérent avec $\sqrt{3} \approx 1{,}732$. Les propositions B ($\frac{3}{2}$) et C ($3$) ne vérifient pas $\ell^2 = 3$ (car $\frac{9}{4} \neq 3$ et $9 \neq 3$), et D ($-\sqrt{3}$) est négative.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt3$ ».
`,
};
