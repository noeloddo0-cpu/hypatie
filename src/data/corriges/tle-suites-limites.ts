const r = String.raw;

/**
 * Corrigés détaillés — chapitre `tle-suites-limites` (Suites : limites et raisonnement par récurrence).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "tle-suites-limites-ex1": r`
**Étape 1 — Identifier la forme de la limite.**
Quand $n$ tend vers $+\infty$, le numérateur $2n^2 - 3n + 1$ et le dénominateur $n^2 + 4$ tendent tous deux vers $+\infty$ : on est en présence d'une forme indéterminée du type « $\frac{+\infty}{+\infty}$ ». Pour la lever, on factorise par le terme de plus haut degré, ici $n^2$, au numérateur comme au dénominateur.

**Étape 2 — Factoriser par $n^2$.**
Pour tout $n \ge 1$, $n^2 \neq 0$ et :
$$2n^2 - 3n + 1 = n^2\left(2 - \frac{3}{n} + \frac{1}{n^2}\right), \qquad n^2 + 4 = n^2\left(1 + \frac{4}{n^2}\right).$$
En simplifiant par $n^2$ :
$$\frac{2n^2 - 3n + 1}{n^2 + 4} = \frac{2 - \frac{3}{n} + \frac{1}{n^2}}{1 + \frac{4}{n^2}}.$$

**Étape 3 — Passer à la limite.**
On sait que $\lim_{n\to+\infty} \frac{1}{n} = 0$ et $\lim_{n\to+\infty} \frac{1}{n^2} = 0$. Par opérations sur les limites (somme, puis quotient dont le dénominateur tend vers $1 \neq 0$) :
$$\lim_{n\to+\infty} \left(2 - \frac{3}{n} + \frac{1}{n^2}\right) = 2, \qquad \lim_{n\to+\infty} \left(1 + \frac{4}{n^2}\right) = 1.$$
On obtient donc
$$\lim_{n\to+\infty} \frac{2n^2 - 3n + 1}{n^2 + 4} = \frac{2}{1} = 2.$$

**Étape 4 — Vérification.**
Pour $n = 100$, la fraction vaut $\frac{2 \times 10000 - 300 + 1}{10000 + 4} = \frac{19701}{10004} \approx 1{,}97$, proche de $2$ ; pour $n = 1000$, elle vaut environ $1{,}997$. Les termes se rapprochent bien de $2$.

> **Conclusion.** $\lim_{n\to+\infty} \frac{2n^2 - 3n + 1}{n^2 + 4} = \boxed{2}$.
`,
  "tle-suites-limites-ex2": r`
**Étape 1 — Reconnaître une suite géométrique.**
La suite de terme général $u_n = \left(\frac{5}{6}\right)^n$ est géométrique de raison $q = \frac{5}{6}$ (et de premier terme $u_0 = 1$). Son comportement en $+\infty$ dépend uniquement de la position de $q$ par rapport à $-1$ et $1$.

**Étape 2 — Rappeler le théorème sur les suites géométriques.**
Pour une suite géométrique de raison $q$ :
- si $q > 1$, alors $q^n \to +\infty$ ;
- si $q = 1$, alors $q^n = 1$ pour tout $n$ ;
- si $-1 < q < 1$, alors $q^n \to 0$ ;
- si $q \le -1$, la suite n'admet pas de limite.

Ici $q = \frac{5}{6}$ vérifie $0 < q < 1$, donc $-1 < q < 1$.

**Étape 3 — Justifier la limite.**
On peut aussi écrire $q = \frac{1}{1/q}$ avec $\frac{1}{q} = \frac{6}{5} > 1$. Ainsi $q^n = \left(\frac{6}{5}\right)^{-n}$ et, comme $\left(\frac{6}{5}\right)^{n} \to +\infty$, son inverse tend vers $0$. On obtient
$$\lim_{n\to+\infty} \left(\frac{5}{6}\right)^n = 0.$$

**Étape 4 — Vérification numérique.**
On observe que $\left(\frac{5}{6}\right)^{10} \approx 0{,}16$, $\left(\frac{5}{6}\right)^{20} \approx 0{,}026$ et $\left(\frac{5}{6}\right)^{50} \approx 0{,}00011$ : les termes se rapprochent bien de $0$ lorsque $n$ augmente.

> **Conclusion.** $\lim_{n\to+\infty} \left(\frac{5}{6}\right)^n = \boxed{0}$.
`,
  "tle-suites-limites-ex3": r`
**Étape 1 — Identifier une forme indéterminée.**
Quand $n \to +\infty$, $\sqrt{n+1} \to +\infty$ et $\sqrt{n} \to +\infty$, donc la différence $\sqrt{n+1} - \sqrt{n}$ est de la forme indéterminée « $+\infty - +\infty$ ». On ne peut pas conclure directement.

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour tout $n \ge 0$, on multiplie et on divise par $\sqrt{n+1} + \sqrt{n}$, qui est strictement positif :
$$\sqrt{n+1} - \sqrt{n} = \frac{\left(\sqrt{n+1} - \sqrt{n}\right)\left(\sqrt{n+1} + \sqrt{n}\right)}{\sqrt{n+1} + \sqrt{n}}.$$
Au numérateur, on utilise l'identité $(a - b)(a + b) = a^2 - b^2$ avec $a = \sqrt{n+1}$ et $b = \sqrt{n}$ :
$$\left(\sqrt{n+1}\right)^2 - \left(\sqrt{n}\right)^2 = (n+1) - n = 1.$$
Ainsi
$$\sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}}.$$

**Étape 3 — Calculer la limite.**
Quand $n \to +\infty$, $\sqrt{n+1} \to +\infty$ et $\sqrt{n} \to +\infty$, donc par somme $\sqrt{n+1} + \sqrt{n} \to +\infty$. L'inverse d'une quantité qui tend vers $+\infty$ tend vers $0$ :
$$\lim_{n\to+\infty} \left(\sqrt{n+1} - \sqrt{n}\right) = \lim_{n\to+\infty} \frac{1}{\sqrt{n+1} + \sqrt{n}} = 0.$$

**Étape 4 — Vérification.**
Pour $n = 100$ : $\sqrt{101} - \sqrt{100} \approx 10{,}0499 - 10 = 0{,}0499$ ; pour $n = 10\,000$ : $\sqrt{10\,001} - 100 \approx 0{,}005$. Les valeurs diminuent et se rapprochent de $0$, ce qui confirme le résultat.

> **Conclusion.** $\lim_{n\to+\infty} \left(\sqrt{n+1} - \sqrt{n}\right) = \boxed{0}$.
`,
  "tle-suites-limites-ex4": r`
**Étape 1 — Comprendre la relation de récurrence.**
La suite est définie par son premier terme $u_0 = 1$ et la relation $u_{n+1} = 2u_n + 3$, valable pour tout entier naturel $n$. Pour calculer un terme, on double le précédent puis on ajoute $3$.

**Étape 2 — Calculer $u_1$ puis $u_2$.**
En remplaçant $n$ par $0$ : $u_1 = 2u_0 + 3 = 2 \times 1 + 3 = 5$.
En remplaçant $n$ par $1$ : $u_2 = 2u_1 + 3 = 2 \times 5 + 3 = 13$.

**Étape 3 — Calculer $u_3$ puis $u_4$.**
De même : $u_3 = 2u_2 + 3 = 2 \times 13 + 3 = 29$, puis
$$u_4 = 2u_3 + 3 = 2 \times 29 + 3 = 58 + 3 = 61.$$

**Étape 4 — Vérification par la formule explicite.**
On peut remarquer que $u_n = 4 \times 2^n - 3$ : en effet $4 \times 2^0 - 3 = 1 = u_0$, et si $u_n = 4 \times 2^n - 3$, alors $u_{n+1} = 2(4 \times 2^n - 3) + 3 = 4 \times 2^{n+1} - 3$. Pour $n = 4$, on retrouve $4 \times 16 - 3 = 64 - 3 = 61$.

> **Conclusion.** $u_4 = \boxed{61}$.
`,
  "tle-suites-limites-ex5": r`
**Étape 1 — Reconnaître la somme des termes d'une suite géométrique.**
On cherche la limite de $S_n = \sum_{k=0}^{n} \frac{1}{3^k} = \sum_{k=0}^{n} \left(\frac{1}{3}\right)^k$. C'est la somme des termes d'indices $0$ à $n$ de la suite géométrique de raison $q = \frac{1}{3}$ et de premier terme $1$.

**Étape 2 — Appliquer la formule de la somme.**
Pour $q \neq 1$, la somme des termes de l'indice $0$ à l'indice $n$ vaut
$$\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q}.$$
Ici $q = \frac{1}{3}$, donc $1 - q = \frac{2}{3}$ et
$$S_n = \frac{1 - \left(\frac{1}{3}\right)^{n+1}}{\frac{2}{3}} = \frac{3}{2}\left(1 - \left(\frac{1}{3}\right)^{n+1}\right).$$

**Étape 3 — Passer à la limite.**
Comme $-1 < \frac{1}{3} < 1$, on a $\left(\frac{1}{3}\right)^{n+1} \to 0$ quand $n \to +\infty$. Par opérations sur les limites :
$$\lim_{n\to+\infty} S_n = \frac{3}{2}(1 - 0) = \frac{3}{2}.$$

**Étape 4 — Éliminer les autres propositions.**
- Proposition A ($+\infty$) : pour tout $n$, $S_n = \frac{3}{2}\left(1 - \left(\frac{1}{3}\right)^{n+1}\right) < \frac{3}{2}$, donc la somme ne peut pas tendre vers $+\infty$. Fausse.
- Proposition C ($1$) : $S_1 = 1 + \frac{1}{3} = \frac{4}{3} > 1$ et la suite $(S_n)$ est croissante, donc sa limite est au moins $\frac{4}{3}$, différente de $1$. Fausse.
- Proposition D ($\frac{2}{3}$) : $S_0 = 1 > \frac{2}{3}$ et $(S_n)$ est croissante, donc sa limite est strictement supérieure à $\frac{2}{3}$. Fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3}{2}$ ».
`,
  "tle-suites-limites-ex6": r`
**Étape 1 — Isoler $u_n - 2$ dans l'encadrement.**
L'énoncé donne, pour tout $n \ge 1$ : $-\frac{1}{n} \le u_n - 2 \le \frac{1}{n}$. Cela signifie exactement que $\lvert u_n - 2 \rvert \le \frac{1}{n}$.

**Étape 2 — Étudier les deux bornes.**
Les deux bornes de l'encadrement sont les suites $-\frac{1}{n}$ et $\frac{1}{n}$. Or $\lim_{n\to+\infty} \frac{1}{n} = 0$, donc $\lim_{n\to+\infty} \left(-\frac{1}{n}\right) = 0$ également. Les deux bornes convergent vers la même limite $0$.

**Étape 3 — Appliquer le théorème des gendarmes.**
Pour tout $n \ge 1$, $-\frac{1}{n} \le u_n - 2 \le \frac{1}{n}$. Comme les bornes tendent toutes deux vers $0$, le théorème des gendarmes donne $\lim_{n\to+\infty} (u_n - 2) = 0$, donc $\lim_{n\to+\infty} u_n = 2$. (Rédigé avec les valeurs absolues : $\lvert u_n - 2 \rvert \le \frac{1}{n} \to 0$ entraîne $u_n \to 2$.)

**Étape 4 — Éliminer les autres propositions.**
- Proposition A ($(u_n)$ diverge vers $+\infty$) : faux, puisque l'encadrement force $u_n$ à rester proche de $2$ dès que $n$ est grand.
- Proposition C ($(u_n)$ converge vers $0$) : faux en général. Par exemple la suite constante $u_n = 2$ vérifie $-\frac{1}{n} \le 0 \le \frac{1}{n}$ pour tout $n \ge 1$, et elle converge vers $2$, pas vers $0$. L'encadrement ne renseigne que sur l'écart entre $u_n$ et $2$.
- Proposition D (« on ne peut pas conclure ») : faux, car le théorème des gendarmes permet justement de conclure.

> **Conclusion.** La bonne réponse est la proposition B : « $(u_n)$ converge vers $2$. »
`,
  "tle-suites-limites-ex7": r`
**Étape 1 — Mettre en évidence la forme indéterminée.**
Pour $u_n = \frac{3n+1}{n+2}$, le numérateur tend vers $+\infty$ et le dénominateur aussi : la forme est « $\frac{+\infty}{+\infty}$ ». On factorise par $n$ (terme de plus haut degré) pour simplifier.

**Étape 2 — Factoriser numérateur et dénominateur par $n$.**
Pour tout $n \ge 1$ :
$$3n + 1 = n\left(3 + \frac{1}{n}\right), \qquad n + 2 = n\left(1 + \frac{2}{n}\right).$$
En simplifiant par $n \neq 0$ :
$$u_n = \frac{n\left(3 + \frac{1}{n}\right)}{n\left(1 + \frac{2}{n}\right)} = \frac{3 + \frac{1}{n}}{1 + \frac{2}{n}}.$$

**Étape 3 — Calculer la limite.**
Quand $n \to +\infty$, $\frac{1}{n} \to 0$ et $\frac{2}{n} \to 0$. Par somme, le numérateur tend vers $3$ et le dénominateur vers $1$. Par quotient (le dénominateur ne s'annule pas et tend vers $1 \neq 0$) :
$$\lim_{n\to+\infty} u_n = \frac{3}{1} = 3.$$

**Étape 4 — Vérification.**
Pour $n = 100$ : $u_{100} = \frac{301}{102} \approx 2{,}95$ ; pour $n = 1000$ : $u_{1000} = \frac{3001}{1002} \approx 2{,}995$. Les termes se rapprochent bien de $3$.

> **Conclusion.** La limite de la suite est $\boxed{3}$.
`,
  "tle-suites-limites-ex8": r`
**Étape 1 — Chercher le point fixe de la relation.**
Un point fixe de $x \mapsto \frac{x+3}{2}$ est un réel $\ell$ tel que $\ell = \frac{\ell + 3}{2}$. En multipliant par $2$ : $2\ell = \ell + 3$, donc $\ell = 3$.

**Étape 2 — Poser la suite auxiliaire $v_n = u_n - 3$.**
Pour tout entier naturel $n$ :
$$v_{n+1} = u_{n+1} - 3 = \frac{u_n + 3}{2} - 3 = \frac{u_n + 3 - 6}{2} = \frac{u_n - 3}{2} = \frac{1}{2}v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q = \frac{1}{2}$. Son premier terme est $v_0 = u_0 - 3 = 5 - 3 = 2$.

**Étape 3 — Exprimer $v_n$ puis $u_n$.**
Pour une suite géométrique, $v_n = v_0 \times q^n$, donc $v_n = 2 \left(\frac{1}{2}\right)^n$. Comme $u_n = v_n + 3$, on obtient
$$u_n = 3 + 2\left(\frac{1}{2}\right)^n.$$

**Étape 4 — Calculer la limite.**
On a $-1 < \frac{1}{2} < 1$, donc $\left(\frac{1}{2}\right)^n \to 0$ quand $n \to +\infty$. Ainsi $v_n \to 0$, puis $u_n = 3 + v_n \to 3$. On vérifie les premiers termes : $u_0 = 5$, $u_1 = 4$, $u_2 = 3{,}5$ : la suite diminue vers $3$.

> **Conclusion.** La limite de la suite $(u_n)$ est $\boxed{3}$.
`,
  "tle-suites-limites-ex9": r`
**Étape 1 — Identifier la formule à utiliser.**
L'énoncé admet que, pour tout entier $n \ge 1$,
$$1^2 + 2^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}.$$
On demande la valeur de cette somme pour $n = 10$.

**Étape 2 — Remplacer $n$ par $10$.**
$$1^2 + 2^2 + \dots + 10^2 = \frac{10 \times (10+1) \times (2 \times 10 + 1)}{6} = \frac{10 \times 11 \times 21}{6}.$$

**Étape 3 — Effectuer le calcul.**
$10 \times 11 = 110$ et $110 \times 21 = 2310$, donc
$$\frac{2310}{6} = 385.$$

**Étape 4 — Vérification directe.**
En additionnant les carrés un à un : $1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 + 100 = 385$. On retrouve bien le même résultat. (La formule se démontre d'ailleurs par récurrence sur $n \ge 1$.)

> **Conclusion.** $1^2 + 2^2 + \dots + 10^2 = \boxed{385}$.
`,
  "tle-suites-limites-ex10": r`
**Étape 1 — Définir les sommes partielles.**
La somme infinie $\sum_{n=0}^{+\infty} \left(\frac{2}{3}\right)^n$ est la limite, quand $N \to +\infty$, de la somme partielle
$$S_N = \sum_{n=0}^{N} \left(\frac{2}{3}\right)^n.$$
C'est la somme des termes d'indices $0$ à $N$ de la suite géométrique de raison $q = \frac{2}{3}$ et de premier terme $1$.

**Étape 2 — Calculer la somme partielle.**
Pour $q \neq 1$ : $S_N = \frac{1 - q^{N+1}}{1 - q}$. Ici $q = \frac{2}{3}$, donc $1 - q = \frac{1}{3}$ :
$$S_N = \frac{1 - \left(\frac{2}{3}\right)^{N+1}}{\frac{1}{3}} = 3\left(1 - \left(\frac{2}{3}\right)^{N+1}\right).$$

**Étape 3 — Passer à la limite.**
Comme $-1 < \frac{2}{3} < 1$, on a $\left(\frac{2}{3}\right)^{N+1} \to 0$ quand $N \to +\infty$. Donc
$$\lim_{N\to+\infty} S_N = 3(1 - 0) = 3.$$
La somme infinie vaut donc $3$.

**Étape 4 — Vérification.**
Les premiers termes sont $1$, $\frac{2}{3} \approx 0{,}667$, $\frac{4}{9} \approx 0{,}444$, $\frac{8}{27} \approx 0{,}296$ ; la somme des quatre premiers vaut déjà environ $2{,}407$, et les suivants s'ajoutent en diminuant : la somme totale se stabilise bien vers $3$.

> **Conclusion.** $\sum_{n=0}^{+\infty} \left(\frac{2}{3}\right)^n = \boxed{3}$.
`,
  "tle-suites-limites-ex11": r`
**Étape 1 — Identifier la forme indéterminée.**
Quand $n \to +\infty$, $n^2 + 3n \to +\infty$, donc $\sqrt{n^2 + 3n} \to +\infty$, et $n \to +\infty$. La différence $\sqrt{n^2 + 3n} - n$ est donc de forme indéterminée « $+\infty - +\infty$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n \ge 1$, on multiplie et on divise par $\sqrt{n^2 + 3n} + n > 0$ :
$$u_n = \frac{\left(\sqrt{n^2 + 3n} - n\right)\left(\sqrt{n^2 + 3n} + n\right)}{\sqrt{n^2 + 3n} + n}.$$
Avec $(a - b)(a + b) = a^2 - b^2$, le numérateur devient
$$\left(\sqrt{n^2 + 3n}\right)^2 - n^2 = (n^2 + 3n) - n^2 = 3n.$$
Ainsi
$$u_n = \frac{3n}{\sqrt{n^2 + 3n} + n}.$$

**Étape 3 — Factoriser par $n$ au dénominateur.**
Comme $n > 0$ :
$$\sqrt{n^2 + 3n} = \sqrt{n^2\left(1 + \frac{3}{n}\right)} = \sqrt{n^2} \times \sqrt{1 + \frac{3}{n}} = n\sqrt{1 + \frac{3}{n}}.$$
Donc
$$u_n = \frac{3n}{n\left(\sqrt{1 + \frac{3}{n}} + 1\right)} = \frac{3}{\sqrt{1 + \frac{3}{n}} + 1}.$$

**Étape 4 — Calculer la limite.**
Quand $n \to +\infty$, $\frac{3}{n} \to 0$, donc $\sqrt{1 + \frac{3}{n}} \to \sqrt{1} = 1$ par continuité de la racine carrée en $1$. Le dénominateur tend vers $1 + 1 = 2$, d'où
$$\lim_{n\to+\infty} u_n = \frac{3}{2} = 1{,}5.$$

**Étape 5 — Vérification.**
Pour $n = 100$ : $\sqrt{10000 + 300} - 100 = \sqrt{10300} - 100 \approx 101{,}489 - 100 = 1{,}489$, proche de $1{,}5$. Le résultat est cohérent.

> **Conclusion.** $\lim_{n\to+\infty} \left(\sqrt{n^2 + 3n} - n\right) = \boxed{\frac{3}{2} = 1{,}5}$.
`,
  "tle-suites-limites-ex12": r`
**Étape 1 — Exprimer le numérateur.**
On reconnaît la somme des $n$ premiers entiers naturels non nuls :
$$1 + 2 + \dots + n = \frac{n(n+1)}{2}.$$
On peut le vérifier pour $n = 3$ : $1 + 2 + 3 = 6$ et $\frac{3 \times 4}{2} = 6$.

**Étape 2 — Simplifier l'expression de $u_n$.**
Pour $n \ge 1$ :
$$u_n = \frac{1 + 2 + \dots + n}{n^2} = \frac{\frac{n(n+1)}{2}}{n^2} = \frac{n(n+1)}{2n^2}.$$
En simplifiant par $n \neq 0$ :
$$u_n = \frac{n+1}{2n} = \frac{n\left(1 + \frac{1}{n}\right)}{2n} = \frac{1}{2}\left(1 + \frac{1}{n}\right) = \frac{1}{2} + \frac{1}{2n}.$$

**Étape 3 — Calculer la limite.**
Quand $n \to +\infty$, $\frac{1}{2n} \to 0$. Par somme :
$$\lim_{n\to+\infty} u_n = \frac{1}{2} + 0 = \frac{1}{2} = 0{,}5.$$

**Étape 4 — Vérification.**
Pour $n = 10$ : $u_{10} = \frac{55}{100} = 0{,}55$ ; pour $n = 100$ : $u_{100} = \frac{5050}{10000} = 0{,}505$. Les termes se rapprochent bien de $0{,}5$.

> **Conclusion.** $\lim_{n\to+\infty} \frac{1 + 2 + \dots + n}{n^2} = \boxed{\frac{1}{2} = 0{,}5}$.
`,
  "tle-suites-limites-ex13": r`
**Question 1 — Montrer que $u_n > 0$ pour tout entier naturel $n$.**

**Étape 1 — Initialisation.**
Pour $n = 0$, $u_0 = 1 > 0$. La propriété est vraie au rang $0$.

**Étape 2 — Hérédité.**
Soit $n$ un entier naturel fixé tel que $u_n > 0$ (hypothèse de récurrence). Alors $2u_n + 1 > 1 > 0$, et $u_{n+1} = \frac{u_n}{2u_n + 1}$ est le quotient de deux nombres strictement positifs, donc $u_{n+1} > 0$. La propriété est vraie au rang $n+1$.

**Étape 3 — Conclusion de la récurrence.**
Par le principe de récurrence, pour tout entier naturel $n$, $u_n > 0$. En particulier tous les termes existent et le dénominateur $2u_n + 1$ ne s'annule jamais.

**Question 2 — Calculer $u_1$, $u_2$, $u_3$ et conjecturer $u_n$ en fonction de $n$.**

**Étape 1 — Calculer $u_1$.**
$$u_1 = \frac{u_0}{2u_0 + 1} = \frac{1}{2 \times 1 + 1} = \frac{1}{3}.$$

**Étape 2 — Calculer $u_2$ et $u_3$.**
$$u_2 = \frac{u_1}{2u_1 + 1} = \frac{\frac{1}{3}}{\frac{2}{3} + 1} = \frac{\frac{1}{3}}{\frac{5}{3}} = \frac{1}{3} \times \frac{3}{5} = \frac{1}{5}.$$
$$u_3 = \frac{u_2}{2u_2 + 1} = \frac{\frac{1}{5}}{\frac{2}{5} + 1} = \frac{\frac{1}{5}}{\frac{7}{5}} = \frac{1}{5} \times \frac{5}{7} = \frac{1}{7}.$$

**Étape 3 — Conjecturer.**
On lit $u_0 = 1 = \frac{1}{1}$, $u_1 = \frac{1}{3}$, $u_2 = \frac{1}{5}$, $u_3 = \frac{1}{7}$ : le dénominateur est impair et vaut $2n+1$ au rang $n$. On conjecture que, pour tout entier naturel $n$,
$$u_n = \frac{1}{2n+1}.$$

**Question 3 — Démontrer la conjecture par récurrence.**

**Étape 1 — Initialisation.**
Pour $n = 0$, $\frac{1}{2 \times 0 + 1} = \frac{1}{1} = 1 = u_0$. La propriété est vraie au rang $0$.

**Étape 2 — Hérédité.**
Soit $n \ge 0$ un entier tel que $u_n = \frac{1}{2n+1}$ (hypothèse de récurrence). Alors
$$u_{n+1} = \frac{u_n}{2u_n + 1} = \frac{\frac{1}{2n+1}}{2 \times \frac{1}{2n+1} + 1} = \frac{\frac{1}{2n+1}}{\frac{2 + (2n+1)}{2n+1}} = \frac{\frac{1}{2n+1}}{\frac{2n+3}{2n+1}} = \frac{1}{2n+3}.$$
Or $2n + 3 = 2(n+1) + 1$, donc $u_{n+1} = \frac{1}{2(n+1)+1}$ : la propriété est vraie au rang $n+1$.

**Étape 3 — Conclusion.**
Par le principe de récurrence, $u_n = \frac{1}{2n+1}$ pour tout entier naturel $n$.

**Question 4 — Déterminer les limites de $(u_n)$ et de $(n u_n)$.**

**Étape 1 — Limite de $(u_n)$.**
Quand $n \to +\infty$, $2n + 1 \to +\infty$, donc $\frac{1}{2n+1} \to 0$ :
$$\lim_{n\to+\infty} u_n = 0.$$

**Étape 2 — Simplifier $n u_n$.**
Pour tout entier $n \ge 1$ :
$$n u_n = \frac{n}{2n+1} = \frac{n}{n\left(2 + \frac{1}{n}\right)} = \frac{1}{2 + \frac{1}{n}}.$$
On a factorisé par $n > 0$ (pour $n = 0$, $n u_n = 0$).

**Étape 3 — Limite de $(n u_n)$.**
Quand $n \to +\infty$, $\frac{1}{n} \to 0$, donc le dénominateur $2 + \frac{1}{n} \to 2$ et
$$\lim_{n\to+\infty} n u_n = \frac{1}{2} = 0{,}5.$$

**Étape 4 — Vérification.**
Pour $n = 10$ : $u_{10} = \frac{1}{21} \approx 0{,}048$ et $10 u_{10} = \frac{10}{21} \approx 0{,}476$ ; pour $n = 100$ : $100 u_{100} = \frac{100}{201} \approx 0{,}498$. On retrouve bien les limites $0$ et $\frac{1}{2}$.

> **Conclusion.** $\lim_{n\to+\infty} u_n = 0$ et $\lim_{n\to+\infty} n u_n = \boxed{\frac{1}{2} = 0{,}5}$.
`,
  "tle-suites-limites-ex14": r`
**Question 1 — Montrer que $1 \le u_n \le 2$ pour tout entier naturel $n$.**

**Étape 1 — Initialisation.**
Pour $n = 0$, $u_0 = 1$, donc $1 \le u_0 \le 2$. La propriété est vraie au rang $0$.

**Étape 2 — Hérédité.**
Soit $n$ un entier naturel tel que $1 \le u_n \le 2$ (hypothèse de récurrence). En ajoutant $2$ : $3 \le 2 + u_n \le 4$. La fonction $x \mapsto \sqrt{x}$ étant strictement croissante sur $[0\,;\,+\infty[$, on obtient
$$\sqrt{3} \le \sqrt{2 + u_n} \le \sqrt{4}, \qquad\text{c'est-à-dire}\qquad \sqrt{3} \le u_{n+1} \le 2.$$
Comme $\sqrt{3} \ge 1$, on a bien $1 \le u_{n+1} \le 2$.

**Étape 3 — Conclusion.**
Par le principe de récurrence, $1 \le u_n \le 2$ pour tout entier naturel $n$.

**Question 2 — Montrer que $(u_n)$ est croissante.**

**Étape 1 — Calculer $u_{n+1}^2 - u_n^2$.**
Pour tout entier naturel $n$, $u_{n+1} = \sqrt{2 + u_n}$, donc $u_{n+1}^2 = 2 + u_n$. Ainsi
$$u_{n+1}^2 - u_n^2 = 2 + u_n - u_n^2 = -(u_n^2 - u_n - 2) = -(u_n - 2)(u_n + 1) = (2 - u_n)(u_n + 1).$$

**Étape 2 — Étudier le signe.**
D'après la question 1, $u_n \le 2$, donc $2 - u_n \ge 0$. De plus $u_n \ge 1 > 0$, donc $u_n + 1 > 0$. Le produit de deux facteurs positifs ou nuls est positif ou nul :
$$u_{n+1}^2 - u_n^2 \ge 0.$$

**Étape 3 — Conclure à la croissance.**
Les termes $u_n$ et $u_{n+1}$ sont strictement positifs, donc $u_{n+1}^2 \ge u_n^2$ équivaut à $u_{n+1} \ge u_n$ (la fonction racine carrée est croissante sur $[0\,;\,+\infty[$). La suite $(u_n)$ est donc croissante.

**Question 3 — Justifier que $(u_n)$ converge.**

**Étape 1 — Identifier les hypothèses du théorème.**
D'après la question 1, la suite $(u_n)$ est majorée par $2$. D'après la question 2, elle est croissante.

**Étape 2 — Appliquer le théorème de convergence monotone.**
Toute suite croissante et majorée converge. La suite $(u_n)$ converge donc vers un réel $\ell$. De plus, comme $1 \le u_n \le 2$ pour tout $n$, la limite vérifie également $1 \le \ell \le 2$ (passage à la limite dans les inégalités).

**Question 4 — Déterminer $\ell$ en passant à la limite.**

**Étape 1 — Utiliser la continuité.**
La fonction $f : x \mapsto \sqrt{2 + x}$ est continue sur $[0\,;\,+\infty[$, donc en particulier en $\ell$. Comme $u_{n+1} = f(u_n)$ et que $u_n \to \ell$, on obtient en passant à la limite :
$$\ell = \sqrt{2 + \ell}.$$

**Étape 2 — Résoudre l'équation.**
Comme $\ell \ge 1 > 0$, les deux membres sont positifs : on peut élever au carré sans introduire de solution parasite.
$$\ell^2 = 2 + \ell \iff \ell^2 - \ell - 2 = 0 \iff (\ell - 2)(\ell + 1) = 0.$$
Les solutions sont $\ell = 2$ et $\ell = -1$. Or $\ell \ge 1$, donc $\ell = -1$ est exclu et $\ell = 2$.

**Étape 3 — Vérification.**
On a bien $\sqrt{2 + 2} = \sqrt{4} = 2$. Les premiers termes $u_0 = 1$, $u_1 = \sqrt{3} \approx 1{,}732$, $u_2 = \sqrt{2 + \sqrt{3}} \approx 1{,}932$ augmentent vers $2$, ce qui confirme le résultat.

> **Conclusion.** La suite $(u_n)$ converge vers $\boxed{2}$.
`,
  "tle-suites-limites-ex15": r`
**Étape 1 — Reconnaître une suite géométrique.**
La suite de terme général $u_n = \left(\frac{7}{4}\right)^n$ est géométrique de raison $q = \frac{7}{4}$ (premier terme $u_0 = 1$). On compare $q$ à $1$.

**Étape 2 — Montrer que la suite tend vers $+\infty$.**
On a $q = \frac{7}{4} = 1 + \frac{3}{4} > 1$. L'inégalité de Bernoulli donne, pour tout entier naturel $n$ :
$$\left(\frac{7}{4}\right)^n = \left(1 + \frac{3}{4}\right)^n \ge 1 + n \times \frac{3}{4}.$$
Or $\lim_{n\to+\infty} \left(1 + \frac{3n}{4}\right) = +\infty$. Par le théorème de comparaison, on obtient
$$\lim_{n\to+\infty} \left(\frac{7}{4}\right)^n = +\infty.$$

**Étape 3 — Éliminer les autres propositions.**
- Proposition A ($0$) : $0$ est la limite de $q^n$ lorsque $-1 < q < 1$ seulement. Ici $q > 1$, donc $(7/4)^n > 1$ pour tout $n$ et ne peut pas tendre vers $0$. Fausse.
- Proposition B ($1$) : $1$ est la limite de $q^n$ lorsque $q = 1$ seulement. Ici $q = 1{,}75 > 1$, les termes croissent strictement au-dessus de $1$. Fausse.
- Proposition D ($-\infty$) : tous les termes sont strictement positifs, donc la limite ne peut pas être $-\infty$. Fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».
`,
  "tle-suites-limites-ex16": r`
**Étape 1 — Identifier la forme indéterminée.**
Pour tout entier naturel $n$, $u_n = \frac{5n^2 - 2n + 3}{2n^2 + n - 1}$. Le numérateur et le dénominateur tendent vers $+\infty$ : la forme est indéterminée du type « $\frac{+\infty}{+\infty}$ ». On factorise par $n^2$, terme de plus haut degré.

**Étape 2 — Factoriser par $n^2$.**
Pour $n \ge 1$ :
$$5n^2 - 2n + 3 = n^2\left(5 - \frac{2}{n} + \frac{3}{n^2}\right), \qquad 2n^2 + n - 1 = n^2\left(2 + \frac{1}{n} - \frac{1}{n^2}\right).$$
En simplifiant par $n^2 \neq 0$ :
$$u_n = \frac{5 - \frac{2}{n} + \frac{3}{n^2}}{2 + \frac{1}{n} - \frac{1}{n^2}}.$$

**Étape 3 — Passer à la limite.**
Comme $\frac{1}{n} \to 0$ et $\frac{1}{n^2} \to 0$ quand $n \to +\infty$, on a :
$$\lim_{n\to+\infty} \left(5 - \frac{2}{n} + \frac{3}{n^2}\right) = 5, \qquad \lim_{n\to+\infty} \left(2 + \frac{1}{n} - \frac{1}{n^2}\right) = 2.$$
Le dénominateur tend vers $2 \neq 0$, donc par quotient :
$$\lim_{n\to+\infty} u_n = \frac{5}{2} = 2{,}5.$$

**Étape 4 — Vérification.**
Pour $n = 100$ : $u_{100} = \frac{50000 - 200 + 3}{20000 + 100 - 1} = \frac{49803}{20099} \approx 2{,}478$ ; pour $n = 1000$, $u_{1000} \approx 2{,}498$. Les termes se rapprochent bien de $2{,}5$.

> **Conclusion.** $\lim_{n\to+\infty} u_n = \boxed{\frac{5}{2} = 2{,}5}$.
`,
  "tle-suites-limites-ex17": r`
**Étape 1 — Choisir une méthode pour étudier le sens de variation.**
Pour une suite explicite $u_n = \frac{n+1}{n}$ définie pour $n \ge 1$, on étudie le signe de la différence $u_{n+1} - u_n$ : si elle est strictement négative pour tout $n \ge 1$, la suite est strictement décroissante ; si elle est strictement positive, elle est strictement croissante.

**Étape 2 — Calculer $u_{n+1} - u_n$.**
Pour tout $n \ge 1$ :
$$u_{n+1} - u_n = \frac{(n+1)+1}{n+1} - \frac{n+1}{n} = \frac{n+2}{n+1} - \frac{n+1}{n}.$$
En réduisant au même dénominateur $n(n+1) > 0$ :
$$u_{n+1} - u_n = \frac{n(n+2) - (n+1)^2}{n(n+1)} = \frac{(n^2 + 2n) - (n^2 + 2n + 1)}{n(n+1)} = \frac{-1}{n(n+1)}.$$

**Étape 3 — Étudier le signe.**
Pour $n \ge 1$, $n > 0$ et $n+1 > 0$, donc $n(n+1) > 0$. Le quotient $\frac{-1}{n(n+1)}$ est donc strictement négatif :
$$u_{n+1} - u_n < 0 \quad\text{pour tout } n \ge 1.$$
Comme $u_{n+1} < u_n$, la suite $(u_n)$ est strictement décroissante.

**Étape 4 — Vérification par une autre écriture.**
On peut aussi écrire $u_n = \frac{n+1}{n} = 1 + \frac{1}{n}$. Quand $n$ augmente, $\frac{1}{n}$ diminue, donc $u_n$ diminue : par exemple $u_1 = 2$, $u_2 = 1{,}5$, $u_3 \approx 1{,}33$, $u_4 = 1{,}25$. La suite est bien décroissante, et non croissante.

> **Conclusion.** La suite $(u_n)$ est strictement décroissante : la réponse est « décroissante ».
`,
  "tle-suites-limites-ex18": r`
**Étape 1 — Rappeler les deux étapes d'un raisonnement par récurrence.**
Pour démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n \ge n_0$, on procède en deux temps :
- l'initialisation : on vérifie que $P(n_0)$ est vraie ;
- l'hérédité : on se fixe un entier $n \ge n_0$ quelconque tel que $P(n)$ soit vraie (hypothèse de récurrence) et on démontre que $P(n+1)$ est vraie.

**Étape 2 — Identifier ce qu'il faut démontrer dans l'hérédité.**
Dans l'étape d'hérédité, $P(n)$ est supposée vraie pour un entier $n \ge n_0$ fixé. Le travail consiste à en déduire que la propriété est encore vraie au rang suivant, c'est-à-dire à démontrer que $P(n+1)$ est vraie. On passe ainsi du rang $n$ au rang $n+1$.

**Étape 3 — Éliminer les autres propositions.**
- Proposition B (« Que $P(n)$ est vraie ») : c'est l'hypothèse de récurrence, que l'on suppose déjà acquise ; la redémontrer ne ferait pas avancer le raisonnement. Fausse.
- Proposition C (« Que $P(n_0)$ est vraie ») : c'est le rôle de l'initialisation, qui est une étape distincte de l'hérédité. Fausse.
- Proposition D (« Que $P(n)$ est fausse ») : cela contredirait l'hypothèse de récurrence et irait à l'encontre du but poursuivi. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Que $P(n+1)$ est vraie. »
`,
  "tle-suites-limites-ex19": r`
**Étape 1 — Reconnaître une suite arithmétique et ses données.**
Une suite arithmétique de raison $r$ vérifie $u_{n+1} = u_n + r$ pour tout $n$ : chaque terme s'obtient en ajoutant $r$ au précédent. Ici le premier terme est $u_0 = 7$ et la raison est $r = -3$.

**Étape 2 — Écrire le terme général.**
Pour passer de l'indice $0$ à l'indice $n$, on ajoute $r$ exactement $n$ fois, donc
$$u_n = u_0 + n \times r.$$
Cette formule est valable pour tout entier naturel $n$. Avec $u_0 = 7$ et $r = -3$ :
$$u_n = 7 + n \times (-3) = 7 - 3n.$$

**Étape 3 — Calculer $u_{10}$.**
En remplaçant $n$ par $10$ :
$$u_{10} = 7 - 3 \times 10 = 7 - 30 = -23.$$

**Étape 4 — Vérification de proche en proche.**
On calcule les premiers termes : $u_0 = 7$, $u_1 = 7 - 3 = 4$, $u_2 = 4 - 3 = 1$, $u_3 = 1 - 3 = -2$, $u_4 = -2 - 3 = -5$. En continuant : $u_5 = -8$, $u_6 = -11$, $u_7 = -14$, $u_8 = -17$, $u_9 = -20$, $u_{10} = -23$. On retrouve bien le résultat.

> **Conclusion.** $u_{10} = \boxed{-23}$.
`,
  "tle-suites-limites-ex20": r`
**Étape 1 — Identifier la forme indéterminée.**
Quand $n \to +\infty$, $n^2 + 7n \to +\infty$, donc $\sqrt{n^2 + 7n} \to +\infty$ et $n \to +\infty$. La différence $\sqrt{n^2 + 7n} - n$ est donc de forme indéterminée « $+\infty - +\infty$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n \ge 1$, on multiplie et on divise par $\sqrt{n^2 + 7n} + n > 0$ :
$$\sqrt{n^2 + 7n} - n = \frac{\left(\sqrt{n^2 + 7n} - n\right)\left(\sqrt{n^2 + 7n} + n\right)}{\sqrt{n^2 + 7n} + n}.$$
Avec $(a-b)(a+b) = a^2 - b^2$, le numérateur devient
$$\left(\sqrt{n^2 + 7n}\right)^2 - n^2 = (n^2 + 7n) - n^2 = 7n.$$
Ainsi
$$\sqrt{n^2 + 7n} - n = \frac{7n}{\sqrt{n^2 + 7n} + n}.$$

**Étape 3 — Factoriser par $n$.**
Comme $n > 0$ :
$$\sqrt{n^2 + 7n} = \sqrt{n^2\left(1 + \frac{7}{n}\right)} = n\sqrt{1 + \frac{7}{n}}.$$
En remplaçant au dénominateur :
$$\sqrt{n^2 + 7n} - n = \frac{7n}{n\left(\sqrt{1 + \frac{7}{n}} + 1\right)} = \frac{7}{\sqrt{1 + \frac{7}{n}} + 1}.$$

**Étape 4 — Calculer la limite.**
Quand $n \to +\infty$, $\frac{7}{n} \to 0$, donc $\sqrt{1 + \frac{7}{n}} \to 1$ et le dénominateur tend vers $1 + 1 = 2$. Ainsi
$$\lim_{n\to+\infty} \left(\sqrt{n^2 + 7n} - n\right) = \frac{7}{2} = 3{,}5.$$

**Étape 5 — Vérification.**
Pour $n = 100$ : $\sqrt{10000 + 700} - 100 = \sqrt{10700} - 100 \approx 103{,}440 - 100 = 3{,}440$, proche de $3{,}5$. Le résultat est cohérent.

> **Conclusion.** $\lim_{n\to+\infty} \left(\sqrt{n^2 + 7n} - n\right) = \boxed{\frac{7}{2} = 3{,}5}$.
`,
  "tle-suites-limites-ex21": r`
**Étape 1 — Étudier la suite $u_n = \left(-\frac{3}{4}\right)^n$ (proposition A).**
C'est une suite géométrique de raison $q = -\frac{3}{4}$. Comme $\lvert q \rvert = \frac{3}{4} < 1$, on a $\lim_{n\to+\infty} q^n = 0$. Donc $u_n \to 0$ : la proposition A convient.

**Étape 2 — Étudier $v_n = \frac{5^n}{3^n}$ (proposition B).**
Pour tout $n \ge 1$, $v_n = \frac{5^n}{3^n} = \left(\frac{5}{3}\right)^n$. C'est une suite géométrique de raison $q = \frac{5}{3} > 1$, donc $v_n \to +\infty$. Elle ne converge pas vers $0$ : la proposition B est exclue.

**Étape 3 — Étudier $w_n = \frac{(-1)^n}{n}$ (proposition C).**
Pour tout $n \ge 1$, on a $w_n = \frac{(-1)^n}{n}$, donc $\lvert w_n \rvert = \frac{1}{n}$. On a
$$-\frac{1}{n} \le w_n \le \frac{1}{n}.$$
Les deux bornes tendent vers $0$ quand $n \to +\infty$. Par le théorème des gendarmes, $w_n \to 0$ : la proposition C convient.

**Étape 4 — Étudier $t_n = \frac{n}{n+1}$ (proposition D).**
Pour $n \ge 1$ : $t_n = \frac{n}{n+1} = \frac{n}{n\left(1 + \frac{1}{n}\right)} = \frac{1}{1 + \frac{1}{n}}$. Quand $n \to +\infty$, $\frac{1}{n} \to 0$, donc $t_n \to \frac{1}{1 + 0} = 1$. Cette suite converge vers $1$ et non vers $0$ : la proposition D est exclue.

**Étape 5 — Étudier $z_n = \frac{2n+1}{n^2}$ (proposition E).**
Pour $n \ge 1$ : $z_n = \frac{2n}{n^2} + \frac{1}{n^2} = \frac{2}{n} + \frac{1}{n^2}$. Or $\frac{2}{n} \to 0$ et $\frac{1}{n^2} \to 0$, donc par somme $z_n \to 0$ : la proposition E convient.

**Étape 6 — Récapituler.**
Les suites qui convergent vers $0$ sont donc $u_n$, $w_n$ et $z_n$, c'est-à-dire les propositions A, C et E.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n = \left(-\frac34\right)^n$ », la proposition C : « $w_n = \frac{(-1)^n}{n}$ » et la proposition E : « $z_n = \frac{2n+1}{n^2}$ ».
`,
  "tle-suites-limites-ex22": r`
**Étape 1 — Montrer par récurrence que $u_n \ge 1$ pour tout entier naturel $n$.**
Initialisation : $u_0 = 1 \ge 1$.
Hérédité : soit $n \ge 0$ tel que $u_n \ge 1$. Alors $u_n^2 \ge 1$ (la fonction carré est croissante sur $[0\,;\,+\infty[$) et donc
$$u_{n+1} = u_n^2 + u_n \ge 1 + 1 = 2 \ge 1.$$
Par le principe de récurrence, $u_n \ge 1$ pour tout entier naturel $n$.

**Étape 2 — Montrer que la suite est croissante.**
Pour tout entier naturel $n$ :
$$u_{n+1} - u_n = (u_n^2 + u_n) - u_n = u_n^2.$$
Or $u_n \ge 1 > 0$, donc $u_n^2 \ge 1 > 0$. Ainsi $u_{n+1} - u_n > 0$ : la suite $(u_n)$ est strictement croissante.

**Étape 3 — Montrer que $u_n$ tend vers $+\infty$.**
Pour tout $k$, $u_{k+1} - u_k = u_k^2 \ge 1$ d'après l'étape 1. En sommant ces inégalités pour $k$ allant de $0$ à $n-1$ :
$$u_n - u_0 = \sum_{k=0}^{n-1} (u_{k+1} - u_k) \ge \sum_{k=0}^{n-1} 1 = n.$$
Comme $u_0 = 1$, on obtient $u_n \ge n + 1$ pour tout entier naturel $n$.

**Étape 4 — Conclure par comparaison.**
On sait que $\lim_{n\to+\infty} (n+1) = +\infty$. Comme $u_n \ge n+1$ pour tout $n$, le théorème de comparaison donne $\lim_{n\to+\infty} u_n = +\infty$. La suite n'est donc pas convergente : elle diverge. On vérifie les premiers termes : $u_0 = 1$, $u_1 = 2$, $u_2 = 6$, $u_3 = 42$ : la croissance vers $+\infty$ est bien visible.

> **Conclusion.** La suite $(u_n)$ est divergente : la réponse est « divergente ».
`,
  "tle-suites-limites-ex23": r`
**Étape 1 — Calculer la limite de la borne inférieure.**
Pour $n \ge 1$ :
$$\frac{5n - 2}{n + 1} = \frac{n\left(5 - \frac{2}{n}\right)}{n\left(1 + \frac{1}{n}\right)} = \frac{5 - \frac{2}{n}}{1 + \frac{1}{n}}.$$
Quand $n \to +\infty$, $\frac{2}{n} \to 0$ et $\frac{1}{n} \to 0$, donc le numérateur tend vers $5$ et le dénominateur vers $1 \neq 0$ :
$$\lim_{n\to+\infty} \frac{5n - 2}{n + 1} = \frac{5}{1} = 5.$$

**Étape 2 — Calculer la limite de la borne supérieure.**
Pour $n \ge 1$ :
$$\frac{5n^2 + 4n}{n^2 + n} = \frac{n(5n + 4)}{n(n + 1)} = \frac{5n + 4}{n + 1} = \frac{n\left(5 + \frac{4}{n}\right)}{n\left(1 + \frac{1}{n}\right)} = \frac{5 + \frac{4}{n}}{1 + \frac{1}{n}}.$$
Quand $n \to +\infty$, le numérateur tend vers $5$ et le dénominateur vers $1$ :
$$\lim_{n\to+\infty} \frac{5n^2 + 4n}{n^2 + n} = \frac{5}{1} = 5.$$

**Étape 3 — Appliquer le théorème des gendarmes.**
Pour tout entier $n \ge 1$, on a l'encadrement
$$\frac{5n - 2}{n + 1} \le u_n \le \frac{5n^2 + 4n}{n^2 + n}.$$
Les deux bornes convergent vers la même limite $5$. D'après le théorème des gendarmes, la suite $(u_n)$ converge également et
$$\lim_{n\to+\infty} u_n = 5.$$

**Étape 4 — Vérification.**
Pour $n = 100$ : la borne inférieure vaut $\frac{498}{101} \approx 4{,}931$ et la borne supérieure vaut $\frac{50400}{10100} \approx 4{,}990$. Les deux encadrent $5$ de très près, ce qui est cohérent.

> **Conclusion.** $\lim_{n\to+\infty} u_n = \boxed{5}$.
`,
  "tle-suites-limites-ex24": r`
**Étape 1 — Calculer les premiers termes.**
On a $u_0 = 4$ et $u_{n+1} = u_n + 2n + 1$. En remplaçant successivement $n$ par $0$, $1$, $2$, $3$ :
$$u_1 = u_0 + 2 \times 0 + 1 = 4 + 1 = 5,$$
$$u_2 = u_1 + 2 \times 1 + 1 = 5 + 3 = 8,$$
$$u_3 = u_2 + 2 \times 2 + 1 = 8 + 5 = 13,$$
$$u_4 = u_3 + 2 \times 3 + 1 = 13 + 7 = 20.$$

**Étape 2 — Conjecturer une formule.**
On reconnaît dans ces valeurs $4 + 0^2$, $4 + 1^2$, $4 + 2^2$, $4 + 3^2$, $4 + 4^2$. On conjecture que, pour tout entier naturel $n$,
$$u_n = n^2 + 4.$$

**Étape 3 — Démontrer la conjecture par récurrence.**
Initialisation : pour $n = 0$, $0^2 + 4 = 4 = u_0$. La propriété est vraie au rang $0$.

Hérédité : soit $n \ge 0$ un entier tel que $u_n = n^2 + 4$ (hypothèse de récurrence). Alors, d'après la relation de l'énoncé :
$$u_{n+1} = u_n + 2n + 1 = (n^2 + 4) + 2n + 1 = (n^2 + 2n + 1) + 4 = (n+1)^2 + 4.$$
La propriété est donc vraie au rang $n+1$.

**Étape 4 — Conclure.**
Par le principe de récurrence, $u_n = n^2 + 4$ pour tout entier naturel $n$. On vérifie au passage $u_5 = 5^2 + 4 = 29$ et la relation donne bien $u_5 = u_4 + 2 \times 4 + 1 = 20 + 9 = 29$.

> **Conclusion.** Pour tout entier naturel $n$, $u_n = n^2 + 4$, soit $\boxed{n^2 + 4}$.
`,
  "tle-suites-limites-ex25": r`
**Étape 1 — Lever la forme indéterminée en factorisant par $3^n$.**
Quand $n \to +\infty$, $3^n$ et $2^n$ tendent vers $+\infty$ : le quotient est de forme indéterminée « $\frac{+\infty}{+\infty}$ ». Or $3^n \neq 0$, donc on factorise le numérateur et le dénominateur par $3^n$ :
$$\frac{3^n - 2^n}{3^n + 2^n} = \frac{3^n\left(1 - \frac{2^n}{3^n}\right)}{3^n\left(1 + \frac{2^n}{3^n}\right)} = \frac{1 - \left(\frac{2}{3}\right)^n}{1 + \left(\frac{2}{3}\right)^n}.$$

**Étape 2 — Calculer la limite.**
La suite $\left(\left(\frac{2}{3}\right)^n\right)$ est géométrique de raison $q = \frac{2}{3}$. Comme $-1 < \frac{2}{3} < 1$, on a $\left(\frac{2}{3}\right)^n \to 0$ quand $n \to +\infty$. Par opérations sur les limites :
$$\lim_{n\to+\infty} \left(1 - \left(\frac{2}{3}\right)^n\right) = 1, \qquad \lim_{n\to+\infty} \left(1 + \left(\frac{2}{3}\right)^n\right) = 1 \neq 0.$$
Donc le quotient tend vers $\frac{1}{1} = 1$.

**Étape 3 — Éliminer les autres propositions.**
- Proposition A ($0$) : le numérateur $1 - (2/3)^n$ tend vers $1$ et non vers $0$ ; le quotient tend vers $1$. Fausse (la valeur $0$ correspond seulement à $n = 0$).
- Proposition B ($\frac{1}{2}$) : pour $n = 3$, le quotient vaut $\frac{27 - 8}{27 + 8} = \frac{19}{35} \approx 0{,}543 > \frac{1}{2}$ et il augmente ensuite vers $1$. Fausse.
- Proposition D ($\frac{3}{2}$) : pour tout $n \ge 1$, $2^n > 0$, donc le numérateur $3^n - 2^n$ est strictement inférieur au dénominateur $3^n + 2^n$ ; le quotient est strictement inférieur à $1$ et ne peut pas tendre vers $\frac{3}{2}$. Fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».
`,
  "tle-suites-limites-ex26": r`
**Étape 1 — Analyser la proposition A.**
« Si $(u_n)$ est croissante et majorée, alors $(u_n)$ converge. » C'est exactement le théorème de convergence monotone : toute suite croissante et majorée est convergente. La proposition A est vraie.

**Étape 2 — Analyser la proposition B.**
« Si $(u_n)$ est majorée, alors $(u_n)$ converge. » C'est faux : la suite $u_n = (-1)^n$ est majorée par $1$ (car tous ses termes valent $1$ ou $-1$), mais elle ne converge pas : elle oscille entre $-1$ et $1$. Il manque l'hypothèse de croissance.

**Étape 3 — Analyser la proposition C.**
« Si $(u_n)$ converge vers $L$, alors pour tout réel $\varepsilon > 0$, il existe un entier $N$ tel que $\lvert u_n - L \rvert \le \varepsilon$ pour tout $n \ge N$. » C'est la traduction de la définition de la limite : pour tout $\varepsilon > 0$, il existe un entier $N$ tel que, pour tout $n \ge N$, $\lvert u_n - L \rvert < \varepsilon$. Comme « strictement inférieur » entraîne « inférieur ou égal », la proposition est vraie.

**Étape 4 — Analyser la proposition D.**
« Toute suite bornée est convergente. » C'est faux : la suite $u_n = (-1)^n$ est bornée (tous ses termes sont entre $-1$ et $1$), mais elle diverge en oscillant. Une suite bornée n'est pas nécessairement croissante ni décroissante.

**Étape 5 — Analyser la proposition E.**
« Si $(u_n)$ et $(v_n)$ divergent, alors $(u_n + v_n)$ diverge. » C'est faux : prenons $u_n = n$ (qui tend vers $+\infty$) et $v_n = -n$ (qui tend vers $-\infty$). Les deux suites divergent, mais $u_n + v_n = n - n = 0$ pour tout $n$, donc la suite somme est constante égale à $0$ et converge vers $0$.

**Étape 6 — Récapituler.**
Les seules affirmations vraies sont les propositions A et C.

> **Conclusion.** Les affirmations vraies sont la proposition A : « Si $(u_n)$ est croissante et majorée, alors $(u_n)$ converge. » et la proposition C : « Si $(u_n)$ converge vers $L$, alors pour tout réel $\varepsilon > 0$, il existe un entier $N$ tel que $\lvert u_n - L \rvert \le \varepsilon$ pour tout $n \ge N$. »
`,
  "tle-suites-limites-ex27": r`
**Étape 1 — Minorer $2^n$ à l'aide de la formule du binôme.**
Pour tout entier $n \ge 3$, la formule du binôme de Newton donne
$$2^n = (1 + 1)^n = \sum_{k=0}^{n} \binom{n}{k} 1^{n-k} 1^k = \sum_{k=0}^{n} \binom{n}{k}.$$
Tous les termes de cette somme sont positifs ou nuls ; on peut donc la minorer en ne gardant que le terme d'indice $k = 3$ :
$$2^n \ge \binom{n}{3} = \frac{n(n-1)(n-2)}{3 \times 2 \times 1} = \frac{n(n-1)(n-2)}{6}.$$

**Étape 2 — Diviser par $n^2$ et simplifier.**
Pour $n \ge 3$, $n^2 > 0$, donc en divisant l'inégalité par $n^2$ :
$$\frac{2^n}{n^2} \ge \frac{n(n-1)(n-2)}{6n^2} = \frac{(n-1)(n-2)}{6n}.$$
Or
$$\frac{(n-1)(n-2)}{6n} = \frac{n^2 - 3n + 2}{6n} = \frac{n}{6} - \frac{1}{2} + \frac{1}{3n} = \frac{n}{6}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right).$$

**Étape 3 — Calculer la limite du minorant.**
Quand $n \to +\infty$, $\frac{n}{6} \to +\infty$ et $\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) \to 1 \times 1 = 1 > 0$. Par produit, le minorant tend vers $+\infty$ :
$$\lim_{n\to+\infty} \frac{n}{6}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) = +\infty.$$

**Étape 4 — Conclure par comparaison.**
Pour tout $n \ge 3$, $\frac{2^n}{n^2}$ est supérieur ou égal à une quantité qui tend vers $+\infty$. Par le théorème de comparaison, on obtient
$$\lim_{n\to+\infty} \frac{2^n}{n^2} = +\infty.$$
Ainsi l'exponentielle $2^n$ l'emporte sur le polynôme $n^2$ : les propositions A ($0$), B ($1$) et C ($2$) sont fausses, la limite n'étant pas un réel fini (par exemple, pour $n = 20$, $\frac{2^{20}}{20^2} \approx 2621$).

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».
`,
  "tle-suites-limites-ex28": r`
**Étape 1 — Vérifier le domaine et identifier la forme indéterminée.**
Pour $n \ge 1$, $n^2 + n > 0$ et $n^2 - n = n(n-1) \ge 0$, donc les deux racines sont définies. Quand $n \to +\infty$, les deux racines tendent vers $+\infty$ : la différence est de forme indéterminée « $+\infty - +\infty$ ».

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n \ge 1$, on multiplie et on divise par $\sqrt{n^2 + n} + \sqrt{n^2 - n} > 0$ :
$$\sqrt{n^2 + n} - \sqrt{n^2 - n} = \frac{\left(\sqrt{n^2 + n} - \sqrt{n^2 - n}\right)\left(\sqrt{n^2 + n} + \sqrt{n^2 - n}\right)}{\sqrt{n^2 + n} + \sqrt{n^2 - n}}.$$
Avec $(a-b)(a+b) = a^2 - b^2$, le numérateur devient
$$(n^2 + n) - (n^2 - n) = 2n.$$
Ainsi
$$\sqrt{n^2 + n} - \sqrt{n^2 - n} = \frac{2n}{\sqrt{n^2 + n} + \sqrt{n^2 - n}}.$$

**Étape 3 — Factoriser par $n$ dans les racines.**
Comme $n > 0$ :
$$\sqrt{n^2 + n} = \sqrt{n^2\left(1 + \frac{1}{n}\right)} = n\sqrt{1 + \frac{1}{n}}, \qquad \sqrt{n^2 - n} = n\sqrt{1 - \frac{1}{n}}.$$
En remplaçant au dénominateur :
$$\sqrt{n^2 + n} - \sqrt{n^2 - n} = \frac{2n}{n\left(\sqrt{1 + \frac{1}{n}} + \sqrt{1 - \frac{1}{n}}\right)} = \frac{2}{\sqrt{1 + \frac{1}{n}} + \sqrt{1 - \frac{1}{n}}}.$$

**Étape 4 — Calculer la limite.**
Quand $n \to +\infty$, $\frac{1}{n} \to 0$, donc $\sqrt{1 + \frac{1}{n}} \to 1$ et $\sqrt{1 - \frac{1}{n}} \to 1$. Le dénominateur tend vers $1 + 1 = 2$, d'où
$$\lim_{n\to+\infty} \left(\sqrt{n^2 + n} - \sqrt{n^2 - n}\right) = \frac{2}{2} = 1.$$

**Étape 5 — Vérification.**
Pour $n = 100$ : $\sqrt{10100} - \sqrt{9900} \approx 100{,}499 - 99{,}499 = 1{,}000$, ce qui confirme la limite $1$.

> **Conclusion.** $\lim_{n\to+\infty} \left(\sqrt{n^2 + n} - \sqrt{n^2 - n}\right) = \boxed{1}$.
`,
  "tle-suites-limites-ex29": r`
**Étape 1 — Chercher le point fixe de la relation.**
Un point fixe de $x \mapsto \frac{3}{4}x + 2$ est un réel $\ell$ tel que
$$\ell = \frac{3}{4}\ell + 2.$$
En retranchant $\frac{3}{4}\ell$ : $\frac{1}{4}\ell = 2$, donc $\ell = 8$.

**Étape 2 — Poser la suite auxiliaire $v_n = u_n - 8$.**
Pour tout entier naturel $n$ :
$$v_{n+1} = u_{n+1} - 8 = \frac{3}{4}u_n + 2 - 8 = \frac{3}{4}u_n - 6 = \frac{3}{4}(u_n - 8) = \frac{3}{4}v_n.$$
La suite $(v_n)$ est donc géométrique de raison $q = \frac{3}{4}$. Son premier terme est $v_0 = u_0 - 8 = 0 - 8 = -8$.

**Étape 3 — Exprimer $v_n$ puis $u_n$.**
On a $v_n = v_0 \times q^n = -8\left(\frac{3}{4}\right)^n$. Comme $u_n = v_n + 8$ :
$$u_n = 8 - 8\left(\frac{3}{4}\right)^n.$$

**Étape 4 — Justifier la convergence et calculer la limite.**
Comme $-1 < \frac{3}{4} < 1$, on a $\lim_{n\to+\infty} \left(\frac{3}{4}\right)^n = 0$, donc $v_n \to 0$. Par conséquent,
$$\lim_{n\to+\infty} u_n = \lim_{n\to+\infty} \left(8 + v_n\right) = 8 + 0 = 8.$$
La suite $(u_n)$ converge donc vers $8$. On peut aussi remarquer que $u_{n+1} - u_n = -\frac{1}{4}v_n = 2\left(\frac{3}{4}\right)^n > 0$ : la suite est croissante et majorée par $8$, ce qui confirme sa convergence vers $8$.

**Étape 5 — Vérification.**
Les premiers termes donnés par la formule sont $u_0 = 8 - 8 = 0$, $u_1 = 8 - 8 \times \frac{3}{4} = 8 - 6 = 2$, $u_2 = 8 - 8 \times \frac{9}{16} = 8 - 4{,}5 = 3{,}5$. On contrôle avec la relation : $u_1 = \frac{3}{4} \times 0 + 2 = 2$ et $u_2 = \frac{3}{4} \times 2 + 2 = 1{,}5 + 2 = 3{,}5$. Tout est cohérent.

> **Conclusion.** La suite $(u_n)$ converge et sa limite est $\boxed{8}$.
`,
};
