const r = String.raw;

/**
 * Corrigés détaillés — chapitre `exp-complexes-algebrique` (Nombres complexes : forme algébrique).
 * Chaque correction est rédigée étape par étape, avec conclusion explicite.
 */
export const corriges: Record<string, string> = {
  "exp-complexes-algebrique-ex1": r`
**Étape 1 — Reconnaître la forme du quotient.**
On veut écrire $z = \frac{2+i}{1-i}$ sous la forme $a+ib$. Le dénominateur $1-i$ n'est pas nul, donc le quotient existe. Pour le simplifier, on multiplie numérateur et dénominateur par le conjugué du dénominateur, $1+i$.

**Étape 2 — Multiplier par le conjugué du dénominateur.**
$$\frac{2+i}{1-i} = \frac{(2+i)(1+i)}{(1-i)(1+i)}.$$
Au dénominateur, $(1-i)(1+i) = 1^2 + 1^2 = 2$. Au numérateur, on développe :
$$(2+i)(1+i) = 2 + 2i + i + i^2 = 2 + 3i - 1 = 1 + 3i.$$
Ainsi $z = \frac{1+3i}{2} = \frac12 + \frac32 i$.

**Étape 3 — Identifier $a$ et $b$, puis calculer $a+b$.**
Sous forme algébrique, $a = \frac12$ et $b = \frac32$. Donc
$$a+b = \frac12 + \frac32 = \frac{4}{2} = 2.$$

**Étape 4 — Vérification.**
On contrôle en recalculant $\left(\frac12 + \frac32 i\right)(1-i)$ :
$$\left(\frac12 + \frac32 i\right)(1-i) = \frac12 - \frac12 i + \frac32 i - \frac32 i^2 = \frac12 + i + \frac32 = 2 + i.$$
Le quotient est bien $z = \frac12 + \frac32 i$.

> **Conclusion.** On a $a+b = \boxed{2}$.
`,
  "exp-complexes-algebrique-ex2": r`
**Étape 1 — Rappeler la définition du module.**
Pour $z = a + ib$ avec $a$ et $b$ réels, le module est $|z| = \sqrt{a^2+b^2}$. Ici $z = 3 - 4i$, donc $a = 3$ et $b = -4$.

**Étape 2 — Calculer le module.**
$$|3-4i| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$
Le module est un réel positif (une longueur), donc on choisit la racine positive.

**Étape 3 — Vérification géométrique.**
Le point de coordonnées $(3\,;-4)$ est à distance $5$ de l'origine : c'est un point du cercle de rayon $5$ (triangle rectangle de côtés $3$, $4$ et $5$).

> **Conclusion.** $|3-4i| = \boxed{5}$.
`,
  "exp-complexes-algebrique-ex3": r`
**Étape 1 — Déterminer le conjugué de $z$.**
Soit $z = 2 - 3i$. Son conjugué s'obtient en changeant le signe de la partie imaginaire : $\bar z = 2 + 3i$.

**Étape 2 — Calculer la somme.**
$$z + \bar z = (2 - 3i) + (2 + 3i) = 2 + 2 + (-3i + 3i) = 4.$$
Les parties imaginaires s'annulent : la somme est bien un nombre réel.

**Étape 3 — Vérifier avec la propriété du cours.**
Pour tout $z = a + ib$, $z + \bar z = (a+ib)+(a-ib) = 2a = 2\operatorname{Re}(z)$. Ici $\operatorname{Re}(z) = 2$, donc $z + \bar z = 2 \times 2 = 4$, ce qui confirme le résultat.

> **Conclusion.** $z + \bar z = \boxed{4}$.
`,
  "exp-complexes-algebrique-ex4": r`
**Étape 1 — Calculer le discriminant.**
L'équation $z^2 + z + 1 = 0$ est du second degré avec $a = 1$, $b = 1$ et $c = 1$. Son discriminant vaut
$$\Delta = b^2 - 4ac = 1^2 - 4 \times 1 \times 1 = 1 - 4 = -3.$$
Comme $\Delta < 0$, l'équation admet deux solutions complexes conjuguées.

**Étape 2 — Écrire les racines carrées de $\Delta$.**
On remarque que $-3 = 3 \times (-1) = (i\sqrt3)^2$, car $i^2 = -1$ et $(\sqrt3)^2 = 3$. Les solutions sont donc
$$z = \frac{-b \pm i\sqrt3}{2a} = \frac{-1 \pm i\sqrt3}{2}.$$
Soit $z_1 = -\frac12 - i\frac{\sqrt3}{2}$ et $z_2 = -\frac12 + i\frac{\sqrt3}{2}$.

**Étape 3 — Choisir la solution de partie imaginaire positive.**
La partie imaginaire de $z_2$ est $\frac{\sqrt3}{2} > 0$, celle de $z_1$ est $-\frac{\sqrt3}{2} < 0$. La solution demandée est donc $z_2 = -\frac12 + i\frac{\sqrt3}{2}$, de partie imaginaire $\frac{\sqrt3}{2}$.

**Étape 4 — Éliminer les autres propositions.**
- $-\frac{\sqrt3}{2}$ (proposition D) est la partie imaginaire de l'autre solution, celle de partie imaginaire négative.
- $\frac12$ (proposition B) est l'opposé de la partie réelle de $z_2$, et non sa partie imaginaire.
- $\sqrt3$ (proposition C) est le double de la partie imaginaire $\frac{\sqrt3}{2}$ : il manque la division par $2$.

**Étape 5 — Vérification.**
On calcule $z_2^2 = \left(-\frac12 + i\frac{\sqrt3}{2}\right)^2 = \frac14 - i\frac{\sqrt3}{2} - \frac34 = -\frac12 - i\frac{\sqrt3}{2}$. Alors
$$z_2^2 + z_2 + 1 = \left(-\frac12 - i\frac{\sqrt3}{2}\right) + \left(-\frac12 + i\frac{\sqrt3}{2}\right) + 1 = 0.$$
La solution $z_2$ convient bien.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt3}{2}$ ».
`,
  "exp-complexes-algebrique-ex5": r`
**Étape 1 — Écrire $z$ sous forme algébrique.**
Posons $z = x + iy$ avec $x$ et $y$ réels. Alors $\bar z = x - iy$.

**Étape 2 — Exprimer $2z - \bar z$.**
$$2z - \bar z = 2(x + iy) - (x - iy) = 2x + 2iy - x + iy = x + 3iy.$$

**Étape 3 — Identifier parties réelle et imaginaire.**
Deux nombres complexes sont égaux si et seulement si leurs parties réelles et imaginaires sont égales. L'équation $x + 3iy = 3 + i$ donne donc $x = 3$ et $3y = 1$, soit $y = \frac13$. Ainsi $z = 3 + \frac13 i$.

**Étape 4 — Vérification.**
On recalcule :
$$2z - \bar z = 2\left(3 + \frac13 i\right) - \left(3 - \frac13 i\right) = 6 + \frac23 i - 3 + \frac13 i = 3 + i.$$
La partie réelle de $z$ est bien $3$.

> **Conclusion.** La partie réelle de $z$ vaut $\boxed{3}$.
`,
  "exp-complexes-algebrique-ex6": r`
**Étape 1 — Rappeler l'inégalité triangulaire.**
Pour tous nombres complexes $z$ et $z'$, $|z + z'| \le |z| + |z'|$. Ici $|z| = 2$ et $|z'| = 5$, donc
$$|z + z'| \le 2 + 5 = 7.$$
La valeur $7$ est donc un majorant de $|z+z'|$.

**Étape 2 — Montrer que le majorant est atteint.**
Dans l'inégalité triangulaire, il y a égalité lorsque $z$ et $z'$ sont colinéaires et de même sens, c'est-à-dire quand ils ont le même argument (ou quand l'un est nul). Choisissons $z = 2$ et $z' = 5$ : on a bien $|z| = 2$, $|z'| = 5$ et
$$|z + z'| = |2 + 5| = |7| = 7.$$

**Étape 3 — Conclure sur le maximum.**
La valeur $7$ est à la fois un majorant et une valeur atteinte : c'est donc la valeur maximale possible de $|z+z'|$.

> **Conclusion.** La valeur maximale de $|z+z'|$ est $\boxed{7}$.
`,
  "exp-complexes-algebrique-ex7": r`
**Étape 1 — Développer le produit.**
On développe $(1+2i)(3-i)$ en distribuant :
$$(1+2i)(3-i) = 1 \times 3 + 1 \times (-i) + 2i \times 3 + 2i \times (-i) = 3 - i + 6i - 2i^2.$$

**Étape 2 — Remplacer $i^2$ par $-1$ et réduire.**
Comme $i^2 = -1$, on a $-2i^2 = -2 \times (-1) = 2$. En regroupant les termes :
$$z = 3 - i + 6i + 2 = (3+2) + (-1+6)i = 5 + 5i.$$
La forme algébrique de $z$ est donc $5 + 5i$.

**Étape 3 — Lire la partie imaginaire.**
Pour $z = a + ib$, la partie imaginaire est $b$, sans le facteur $i$. Ici $a = 5$ et $b = 5$, donc $\operatorname{Im}(z) = 5$.

**Étape 4 — Vérification.**
En recalculant terme à terme : $2i \times (-i) = -2i^2 = 2$, donc la partie réelle vaut $3+2=5$ et la partie imaginaire $-1+6=5$. Le résultat est cohérent.

> **Conclusion.** La partie imaginaire de $z$ est $\boxed{5}$.
`,
  "exp-complexes-algebrique-ex8": r`
**Étape 1 — Utiliser la propriété du module d'un quotient.**
Pour deux nombres complexes $z_1$ et $z_2 \neq 0$, $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$. Avec $z = \frac{3+4i}{1-2i}$, on a donc
$$|z| = \frac{|3+4i|}{|1-2i|}.$$

**Étape 2 — Calculer les modules du numérateur et du dénominateur.**
$$|3+4i| = \sqrt{3^2+4^2} = \sqrt{9+16} = \sqrt{25} = 5,$$
$$|1-2i| = \sqrt{1^2+(-2)^2} = \sqrt{1+4} = \sqrt5.$$

**Étape 3 — Simplifier le quotient.**
$$|z| = \frac{5}{\sqrt5} = \frac{(\sqrt5)^2}{\sqrt5} = \sqrt5 \approx 2{,}236067\ldots$$
L'énoncé demande un arrondi à $10^{-3}$ : comme la quatrième décimale est $0$, on obtient $|z| \approx 2{,}236$.

**Étape 4 — Autre méthode (vérification).**
On peut aussi écrire $z$ sous forme algébrique :
$$z = \frac{(3+4i)(1+2i)}{(1-2i)(1+2i)} = \frac{3 + 6i + 4i + 8i^2}{1^2+2^2} = \frac{3 + 10i - 8}{5} = \frac{-5+10i}{5} = -1+2i.$$
Alors $|z| = \sqrt{(-1)^2+2^2} = \sqrt5$, ce qui confirme le résultat.

> **Conclusion.** $|z| = \sqrt5 \approx \boxed{2{,}236}$ (arrondi à $10^{-3}$).
`,
  "exp-complexes-algebrique-ex9": r`
**Étape 1 — Simplifier $z$ sous forme algébrique.**
On multiplie numérateur et dénominateur par le conjugué $1+i$ du dénominateur $1-i$ :
$$z = \frac{1+i}{1-i} = \frac{(1+i)(1+i)}{(1-i)(1+i)} = \frac{(1+i)^2}{1^2+1^2}.$$
Or $(1+i)^2 = 1 + 2i + i^2 = 2i$, donc
$$z = \frac{2i}{2} = i.$$

**Étape 2 — Se ramener à une puissance de $i$.**
Ainsi $z^{2026} = i^{2026}$. On utilise $i^4 = 1$ : on effectue la division euclidienne de l'exposant par $4$.
$$2026 = 4 \times 506 + 2.$$
En effet, $4 \times 506 = 2024$ et $2024 + 2 = 2026$.

**Étape 3 — Calculer la puissance.**
$$i^{2026} = i^{4 \times 506 + 2} = (i^4)^{506} \times i^2 = 1^{506} \times (-1) = -1.$$

**Étape 4 — Vérification.**
On sait que $i^1 = i$, $i^2 = -1$, $i^3 = -i$ et $i^4 = 1$ : les puissances de $i$ sont périodiques de période $4$. Le reste de la division de $2026$ par $4$ est $2$, donc $i^{2026} = i^2 = -1$.

> **Conclusion.** $z^{2026} = \boxed{-1}$.
`,
  "exp-complexes-algebrique-ex10": r`
**Étape 1 — Identifier les coefficients et calculer le discriminant.**
L'équation $z^2 + 4z + 13 = 0$ a pour coefficients $a = 1$, $b = 4$ et $c = 13$. Son discriminant vaut
$$\Delta = b^2 - 4ac = 4^2 - 4 \times 1 \times 13 = 16 - 52 = -36.$$

**Étape 2 — Écrire les solutions complexes.**
Comme $\Delta < 0$, on écrit $\Delta = -36 = (6i)^2$, car $(6i)^2 = 36i^2 = -36$. Les solutions sont
$$z = \frac{-b \pm 6i}{2a} = \frac{-4 \pm 6i}{2}.$$
D'où $z_1 = \frac{-4-6i}{2} = -2-3i$ et $z_2 = \frac{-4+6i}{2} = -2+3i$.

**Étape 3 — Choisir la solution et lire sa partie imaginaire.**
Les deux solutions sont conjuguées. Celle dont la partie imaginaire est positive est $z_2 = -2+3i$ (car $3 > 0$). Sa partie imaginaire est donc $3$.

**Étape 4 — Vérification.**
On contrôle que $z_2 = -2+3i$ est bien solution :
$$(-2+3i)^2 + 4(-2+3i) + 13 = (4 - 12i - 9) - 8 + 12i + 13 = (4-9-8+13) + (-12+12)i = 0.$$

> **Conclusion.** La partie imaginaire de la solution à partie imaginaire positive est $\boxed{3}$.
`,
  "exp-complexes-algebrique-ex11": r`
**Étape 1 — Écrire $z$ et son conjugué.**
Posons $z = x + iy$ avec $x$ et $y$ réels. Alors $\bar z = x - iy$.

**Étape 2 — Développer $z + 2\bar z$.**
$$z + 2\bar z = (x + iy) + 2(x - iy) = x + iy + 2x - 2iy = 3x - iy.$$

**Étape 3 — Identifier parties réelle et imaginaire.**
L'équation $3x - iy = 3 + i$ équivaut à $3x = 3$ et $-y = 1$, donc $x = 1$ et $y = -1$. Ainsi $z = 1 - i$.

**Étape 4 — Calculer $|z|^2$.**
$$|z|^2 = x^2 + y^2 = 1^2 + (-1)^2 = 1 + 1 = 2.$$
On a donc $|z| = \sqrt2$, et $|z|^2 = 2$.

**Étape 5 — Vérification.**
On recalcule $z + 2\bar z$ avec $z = 1-i$ et $\bar z = 1+i$ :
$$(1-i) + 2(1+i) = 1 - i + 2 + 2i = 3 + i.$$
L'équation est bien vérifiée.

> **Conclusion.** $|z|^2 = \boxed{2}$.
`,
  "exp-complexes-algebrique-ex12": r`
**Étape 1 — Reconnaître le cercle $\mathcal{C}$.**
L'ensemble des points d'affixe $z$ tels que $|z - \omega| = R$ est le cercle de centre $\Omega$ d'affixe $\omega$ et de rayon $R$. Ici $|z - 1 - i| = |z - (1+i)| = 2$, donc $\mathcal{C}$ est le cercle de centre $\Omega(1\,;\,1)$, d'affixe $\omega = 1+i$, et de rayon $2$.

**Étape 2 — Majorer $|z|$ par l'inégalité triangulaire.**
Pour tout point $M$ de $\mathcal{C}$, on a $|z - \omega| = 2$. En écrivant $z = (z - \omega) + \omega$, l'inégalité triangulaire donne
$$|z| = |(z - \omega) + \omega| \le |z - \omega| + |\omega| = 2 + |1+i|.$$
Or $|\omega| = \sqrt{1^2+1^2} = \sqrt2$, donc $|z| \le 2 + \sqrt2$.

**Étape 3 — Montrer que le maximum est atteint.**
Il y a égalité dans l'inégalité triangulaire lorsque $z - \omega$ et $\omega$ ont le même argument, c'est-à-dire quand $M$ est le point de $\mathcal{C}$ situé sur la demi-droite $[O\Omega)$ au-delà de $\Omega$. Ce point a pour affixe $z = \omega + 2\,\frac{\omega}{|\omega|} = (1+i)\left(1+\sqrt2\right)$, et son module vaut
$$\left|(1+i)\left(1+\sqrt2\right)\right| = \sqrt2\left(1+\sqrt2\right) = \sqrt2 + 2 = 2+\sqrt2.$$
Le maximum est donc bien atteint.

**Étape 4 — Donner la valeur arrondie.**
$$\sqrt2 \approx 1{,}414213\ldots, \qquad 2 + \sqrt2 \approx 3{,}414213\ldots$$
L'arrondi à $10^{-3}$ est donc $3{,}414$.

> **Conclusion.** La valeur maximale de $|z|$ est $2+\sqrt2 \approx \boxed{3{,}414}$.
`,
  "exp-complexes-algebrique-ex13": r`
**Question 1 — Déterminer le module et un argument de $1+i\sqrt3$, puis de $2-2i$.**

**Étape 1 — Module et argument de $1+i\sqrt3$.**
$$|1+i\sqrt3| = \sqrt{1^2 + (\sqrt3)^2} = \sqrt{1+3} = \sqrt4 = 2.$$
En factorisant par le module :
$$1+i\sqrt3 = 2\left(\frac12 + i\frac{\sqrt3}{2}\right) = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right).$$
Comme $\cos\frac{\pi}{3} = \frac12$ et $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, le nombre $1+i\sqrt3$ a pour module $2$ et pour argument $\frac{\pi}{3}$.

**Étape 2 — Module et argument de $2-2i$.**
$$|2-2i| = \sqrt{2^2 + (-2)^2} = \sqrt{4+4} = \sqrt8 = 2\sqrt2.$$
En factorisant par $2\sqrt2$ :
$$2-2i = 2\sqrt2\left(\frac{2}{2\sqrt2} - i\frac{2}{2\sqrt2}\right) = 2\sqrt2\left(\frac{\sqrt2}{2} - i\frac{\sqrt2}{2}\right).$$
Or $\cos\left(-\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$ et $\sin\left(-\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$, donc
$$2-2i = 2\sqrt2\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right).$$
Le nombre $2-2i$ a donc pour module $2\sqrt2$ et pour argument $-\frac{\pi}{4}$.

**Question 2 — En déduire le module et un argument de $z$.**

**Étape 3 — Calculer le module du quotient.**
Pour $z = \frac{1+i\sqrt3}{2-2i}$, le module d'un quotient est le quotient des modules :
$$|z| = \frac{|1+i\sqrt3|}{|2-2i|} = \frac{2}{2\sqrt2} = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}.$$

**Étape 4 — Calculer un argument du quotient.**
Un argument d'un quotient est la différence des arguments : si $z = \frac{z_1}{z_2}$ avec $z_2 \neq 0$, alors $\arg(z) \equiv \arg(z_1) - \arg(z_2) \pmod{2\pi}$. Ainsi
$$\arg(z) \equiv \frac{\pi}{3} - \left(-\frac{\pi}{4}\right) = \frac{\pi}{3} + \frac{\pi}{4} = \frac{4\pi}{12} + \frac{3\pi}{12} = \frac{7\pi}{12} \pmod{2\pi}.$$
Donc $z$ a pour module $\frac{1}{\sqrt2}$ et pour argument $\frac{7\pi}{12}$.

**Question 3 — Calculer $z^{12}$ à l'aide de la forme trigonométrique.**

**Étape 5 — Écrire $z$ sous forme trigonométrique, puis élever à la puissance 12.**
$$z = \frac{1}{\sqrt2}\left(\cos\frac{7\pi}{12} + i\sin\frac{7\pi}{12}\right) = \frac{1}{\sqrt2}e^{i\,7\pi/12}.$$
Par la formule de Moivre, pour $n \in \mathbb{N}$ : $z^n = |z|^n\left(\cos(n\theta) + i\sin(n\theta)\right)$ si $\theta$ est un argument de $z$. Ici $n = 12$ et $\theta = \frac{7\pi}{12}$, donc
$$z^{12} = \left(\frac{1}{\sqrt2}\right)^{12} e^{i\,12 \times \frac{7\pi}{12}} = \frac{1}{(\sqrt2)^{12}}\,e^{i\,7\pi}.$$
Or $(\sqrt2)^{12} = \left((\sqrt2)^2\right)^6 = 2^6 = 64$ et $e^{i\,7\pi} = \cos(7\pi) + i\sin(7\pi) = -1$. Ainsi
$$z^{12} = \frac{1}{64} \times (-1) = -\frac{1}{64}.$$

**Question 4 — Donner la valeur décimale exacte de $z^{12}$.**

**Étape 6 — Écrire $-\frac{1}{64}$ en écriture décimale.**
Comme $64 = 2^6$, la fraction $\frac{1}{64}$ a une écriture décimale exacte (finie). On a $\frac{1}{64} = 0{,}015625$, car $64 \times 0{,}015625 = 1$. Donc
$$z^{12} = -\frac{1}{64} = -0{,}015625.$$

**Étape 7 — Vérification.**
$z^{12}$ a pour module $|z|^{12} = \frac{1}{64}$ et pour argument $12 \times \frac{7\pi}{12} = 7\pi \equiv \pi \pmod{2\pi}$ : c'est donc un réel négatif de module $\frac{1}{64}$, c'est-à-dire $-\frac{1}{64}$. Le résultat est cohérent.

> **Conclusion.** $z^{12} = -\frac{1}{64} = \boxed{-0{,}015625}$.
`,
  "exp-complexes-algebrique-ex14": r`
**Question 1 — Exprimer $z+2\bar z$ en fonction de $x$ et $y$.**

**Étape 1 — Écrire $z$ et son conjugué.**
On pose $z = x + iy$ avec $x, y \in \mathbb{R}$. Le conjugué de $z$ est $\bar z = x - iy$.

**Étape 2 — Développer l'expression.**
$$z + 2\bar z = (x + iy) + 2(x - iy) = x + iy + 2x - 2iy = 3x - iy.$$
Donc $z + 2\bar z = 3x - iy$.

**Question 2 — Identifier parties réelle et imaginaire pour déterminer $z$.**

**Étape 3 — Identifier.**
On a $3x - iy = 3 + i$. Deux nombres complexes sont égaux si et seulement si leurs parties réelle et imaginaire sont égales :
$$3x = 3 \qquad\text{et}\qquad -y = 1.$$
D'où $x = 1$ et $y = -1$, soit $z = 1 - i$.

**Étape 4 — Vérification.**
Avec $z = 1-i$, on a $\bar z = 1+i$, donc
$$z + 2\bar z = (1-i) + 2(1+i) = 1 - i + 2 + 2i = 3 + i.$$
L'équation est bien satisfaite.

**Question 3 — Calculer le module et un argument de $z$.**

**Étape 5 — Calculer le module.**
$$|z| = |1-i| = \sqrt{1^2 + (-1)^2} = \sqrt{1+1} = \sqrt2.$$

**Étape 6 — Déterminer un argument.**
En factorisant par le module :
$$z = 1 - i = \sqrt2\left(\frac{1}{\sqrt2} - i\frac{1}{\sqrt2}\right) = \sqrt2\left(\frac{\sqrt2}{2} - i\frac{\sqrt2}{2}\right).$$
Or $\cos\left(-\frac{\pi}{4}\right) = \frac{\sqrt2}{2}$ et $\sin\left(-\frac{\pi}{4}\right) = -\frac{\sqrt2}{2}$, donc
$$z = \sqrt2\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right).$$
Un argument de $z$ est donc $-\frac{\pi}{4}$.

**Question 4 — Calculer $z^4$ et donner sa valeur exacte.**

**Étape 7 — Élever la forme trigonométrique à la puissance 4.**
$$z^4 = (\sqrt2)^4\left(\cos\left(4 \times \left(-\frac{\pi}{4}\right)\right) + i\sin\left(4 \times \left(-\frac{\pi}{4}\right)\right)\right) = 4\left(\cos(-\pi) + i\sin(-\pi)\right).$$
En effet, $(\sqrt2)^4 = \left((\sqrt2)^2\right)^2 = 2^2 = 4$, et $\cos(-\pi) = -1$, $\sin(-\pi) = 0$. Donc
$$z^4 = 4 \times (-1) = -4.$$

**Étape 8 — Vérification par calcul direct.**
On peut aussi calculer dans $\mathbb{C}$ :
$$(1-i)^2 = 1 - 2i + i^2 = 1 - 2i - 1 = -2i,$$
puis
$$(1-i)^4 = \left((1-i)^2\right)^2 = (-2i)^2 = 4i^2 = -4.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** $z^4 = \boxed{-4}$.
`,
  "exp-complexes-algebrique-ex15": r`
**Étape 1 — Développer le produit en distribuant.**
On pose $z = (2-3i)(1+2i)$. En développant :
$$z = 2 \times 1 + 2 \times 2i - 3i \times 1 - 3i \times 2i = 2 + 4i - 3i - 6i^2.$$

**Étape 2 — Remplacer $i^2$ par $-1$ et regrouper.**
Comme $i^2 = -1$, on a $-6i^2 = -6 \times (-1) = 6$. Donc
$$z = 2 + 4i - 3i + 6 = (2+6) + (4-3)i = 8 + i.$$

**Étape 3 — Lire la partie réelle.**
Sous la forme $z = a + ib$, on lit $a = 8$ et $b = 1$. La partie réelle de $z$ est donc $\operatorname{Re}(z) = 8$.

**Étape 4 — Vérification.**
On recalcule $(2-3i)(1+2i)$ terme à terme : $2 \times 1 = 2$, $2 \times 2i = 4i$, $(-3i) \times 1 = -3i$ et $(-3i) \times 2i = -6i^2 = 6$. La somme $2 + 4i - 3i + 6$ vaut bien $8+i$.

> **Conclusion.** La partie réelle de $z$ est $\boxed{8}$.
`,
  "exp-complexes-algebrique-ex16": r`
**Étape 1 — Utiliser la périodicité des puissances de $i$.**
On sait que $i^2 = -1$, donc $i^4 = (i^2)^2 = (-1)^2 = 1$. Les puissances de $i$ sont donc périodiques de période $4$ : $i^0 = 1$, $i^1 = i$, $i^2 = -1$ et $i^3 = -i$.

**Étape 2 — Faire la division euclidienne de l'exposant par $4$.**
$$2027 = 4 \times 506 + 3.$$
On vérifie : $4 \times 506 = 2024$ et $2024 + 3 = 2027$.

**Étape 3 — Calculer la puissance.**
$$i^{2027} = i^{4 \times 506 + 3} = (i^4)^{506} \times i^3 = 1^{506} \times i^3 = i^3 = i^2 \times i = -i.$$

**Étape 4 — Éliminer les autres propositions.**
- La proposition A ($1$) correspondrait à un exposant multiple de $4$, ce qui n'est pas le cas puisque $2027 \equiv 3 \pmod 4$.
- La proposition B ($-1$) correspondrait à un exposant congru à $2$ modulo $4$.
- La proposition C ($i$) correspondrait à un exposant congru à $1$ modulo $4$.
- Seule la proposition D ($-i$) correspond à un exposant congru à $3$ modulo $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $-i$ ».
`,
  "exp-complexes-algebrique-ex17": r`
**Étape 1 — Identifier une identité remarquable.**
On doit développer $(1+i)^2$. On utilise l'identité $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = 1$ et $b = i$.

**Étape 2 — Développer.**
$$(1+i)^2 = 1^2 + 2 \times 1 \times i + i^2 = 1 + 2i + i^2.$$

**Étape 3 — Remplacer $i^2$ par $-1$ et réduire.**
Comme $i^2 = -1$,
$$(1+i)^2 = 1 + 2i - 1 = 2i.$$
Les termes réels $1$ et $-1$ s'annulent : la partie réelle est $0$ et la partie imaginaire vaut $2$.

**Étape 4 — Vérification.**
On peut contrôler avec les modules : $|1+i| = \sqrt{1^2+1^2} = \sqrt2$, donc $|(1+i)^2| = |1+i|^2 = 2$. Or $|2i| = 2$, ce qui est cohérent. L'écriture algébrique est bien $0 + 2i = 2i$.

> **Conclusion.** $(1+i)^2 = \boxed{2i}$.
`,
  "exp-complexes-algebrique-ex18": r`
**Étape 1 — Déterminer le conjugué de $z$.**
Pour $z = 2 + 3i$, le conjugué est $\bar z = 2 - 3i$ (on change le signe de la partie imaginaire).

**Étape 2 — Développer le produit $z\bar z$.**
$$z\bar z = (2+3i)(2-3i) = 2 \times 2 - 2 \times 3i + 3i \times 2 - 3i \times 3i = 4 - 6i + 6i - 9i^2.$$
Les termes en $i$ s'annulent et $-9i^2 = -9 \times (-1) = 9$, donc
$$z\bar z = 4 + 9 = 13.$$

**Étape 3 — Retrouver la propriété générale.**
Pour $z = a + ib$, on a $z\bar z = (a+ib)(a-ib) = a^2 - (ib)^2 = a^2 + b^2 = |z|^2$. Ici $a = 2$ et $b = 3$, donc $z\bar z = 2^2 + 3^2 = 4 + 9 = 13$. On a ainsi $|z| = \sqrt{13}$.

**Étape 4 — Vérification.**
Le produit d'un nombre complexe et de son conjugué est toujours un réel positif (égal à $|z|^2$). Ici $13 > 0$, ce qui est cohérent.

> **Conclusion.** $z\bar z = \boxed{13}$.
`,
  "exp-complexes-algebrique-ex19": r`
**Étape 1 — Poser $z = x+iy$ et développer $z^2$.**
Soit $z = x + iy$ avec $x$ et $y$ réels. Alors
$$z^2 = (x+iy)^2 = x^2 + 2ixy + (iy)^2 = (x^2 - y^2) + 2ixy.$$
L'équation $z^2 = -9$ donne, en identifiant parties réelle et imaginaire,
$$x^2 - y^2 = -9 \qquad\text{et}\qquad 2xy = 0.$$

**Étape 2 — Résoudre le système.**
Le produit $2xy$ est nul si et seulement si $x = 0$ ou $y = 0$.
- Si $y = 0$, alors $x^2 = -9$, ce qui est impossible car $x$ est réel et $x^2 \ge 0$.
- Si $x = 0$, alors $-y^2 = -9$, donc $y^2 = 9$, soit $y = 3$ ou $y = -3$. On obtient $z = 3i$ ou $z = -3i$.

**Étape 3 — Vérifier les solutions.**
$$(3i)^2 = 9i^2 = -9 \qquad\text{et}\qquad (-3i)^2 = 9i^2 = -9.$$
Les deux valeurs conviennent.

**Étape 4 — Éliminer les autres propositions.**
- $9i$ et $-9i$ (proposition B) ont pour carré $-81$, et non $-9$.
- $3$ et $-3$ (proposition C) ont pour carré $9$, et non $-9$.
- $i\sqrt3$ et $-i\sqrt3$ (proposition D) ont pour carré $-3$, et non $-9$ : c'est l'erreur consistant à oublier le carré sur $3$ dans $-9$.

> **Conclusion.** La bonne réponse est la proposition A : « $3i$ et $-3i$ ».
`,
  "exp-complexes-algebrique-ex20": r`
**Étape 1 — Méthode : écrire chaque nombre sous forme algébrique.**
Pour savoir si un nombre est réel, on l'écrit sous la forme $a+ib$ avec $a$ et $b$ réels : il est réel si et seulement si $b = 0$.

**Étape 2 — Étudier la proposition A.**
$$\frac{1+i}{1-i} = \frac{(1+i)(1+i)}{(1-i)(1+i)} = \frac{(1+i)^2}{1^2+1^2} = \frac{2i}{2} = i.$$
Sa partie imaginaire est $1 \neq 0$ : ce nombre est imaginaire pur, pas réel. Proposition A fausse.

**Étape 3 — Étudier la proposition B.**
$$(1+i)^2 = 1 + 2i + i^2 = 2i, \qquad (1-i)^2 = 1 - 2i + i^2 = -2i.$$
Donc $(1+i)^2 + (1-i)^2 = 2i - 2i = 0$, qui est réel. Proposition B vraie.

**Étape 4 — Étudier la proposition C.**
$$(2+3i)(2-3i) = 2^2 + 3^2 = 4 + 9 = 13.$$
C'est le produit d'un nombre par son conjugué : le résultat est réel. Proposition C vraie.

**Étape 5 — Étudier la proposition D.**
$$\frac{1}{i} = \frac{1 \times (-i)}{i \times (-i)} = \frac{-i}{-i^2} = \frac{-i}{1} = -i.$$
Ce nombre est imaginaire pur, pas réel. Proposition D fausse.

**Étape 6 — Étudier la proposition E.**
$$i^2 = -1 \qquad\text{et}\qquad (-i)^2 = (-1)^2 i^2 = -1.$$
Donc $i^2 + (-i)^2 = -1 + (-1) = -2$, qui est réel. Proposition E vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $(1+i)^2+(1-i)^2$ », la proposition C : « $(2+3i)(2-3i)$ » et la proposition E : « $i^2+(-i)^2$ ».
`,
  "exp-complexes-algebrique-ex21": r`
**Étape 1 — Multiplier par le conjugué du dénominateur.**
Pour écrire $z = \frac{4+3i}{2-i}$ sous forme algébrique, on multiplie numérateur et dénominateur par le conjugué de $2-i$, qui est $2+i$ :
$$z = \frac{(4+3i)(2+i)}{(2-i)(2+i)}.$$

**Étape 2 — Calculer le dénominateur.**
$$(2-i)(2+i) = 2^2 + 1^2 = 4 + 1 = 5.$$

**Étape 3 — Développer le numérateur.**
$$(4+3i)(2+i) = 8 + 4i + 6i + 3i^2 = 8 + 10i - 3 = 5 + 10i.$$

**Étape 4 — Simplifier et lire la partie imaginaire.**
$$z = \frac{5+10i}{5} = \frac{5}{5} + \frac{10}{5}i = 1 + 2i.$$
La partie imaginaire de $z$ est donc $\operatorname{Im}(z) = 2$.

**Étape 5 — Vérification.**
On recalcule $(2-i)(1+2i) = 2 + 4i - i - 2i^2 = 2 + 3i + 2 = 4 + 3i$, ce qui redonne bien le numérateur initial.

> **Conclusion.** La partie imaginaire de $z$ est $\boxed{2}$.
`,
  "exp-complexes-algebrique-ex22": r`
**Étape 1 — Isoler $z$.**
L'équation $(1+i)z = 3-i$ a une unique solution dans $\mathbb{C}$ car $1+i \neq 0$ :
$$z = \frac{3-i}{1+i}.$$

**Étape 2 — Multiplier par le conjugué $1-i$.**
$$z = \frac{(3-i)(1-i)}{(1+i)(1-i)} = \frac{(3-i)(1-i)}{1^2+1^2} = \frac{(3-i)(1-i)}{2}.$$

**Étape 3 — Développer le numérateur.**
$$(3-i)(1-i) = 3 - 3i - i + i^2 = 3 - 4i - 1 = 2 - 4i.$$
Ainsi $z = \frac{2-4i}{2} = 1 - 2i$.

**Étape 4 — Vérifier que $z$ est solution.**
$$(1+i)(1-2i) = 1 - 2i + i - 2i^2 = 1 - i + 2 = 3 - i.$$
L'équation est bien vérifiée.

**Étape 5 — Calculer $|z|^2$.**
$$|z|^2 = 1^2 + (-2)^2 = 1 + 4 = 5.$$
On a donc $|z| = \sqrt5$.

> **Conclusion.** $|z|^2 = \boxed{5}$.
`,
  "exp-complexes-algebrique-ex23": r`
**Étape 1 — Calculer le discriminant.**
L'équation $z^2 + 6z + 18 = 0$ a pour coefficients $a = 1$, $b = 6$ et $c = 18$. Son discriminant est
$$\Delta = b^2 - 4ac = 6^2 - 4 \times 1 \times 18 = 36 - 72 = -36.$$

**Étape 2 — Écrire les solutions dans $\mathbb{C}$.**
Comme $\Delta = -36 = (6i)^2$, les solutions sont
$$z_1 = \frac{-6-6i}{2} = -3-3i \qquad\text{et}\qquad z_2 = \frac{-6+6i}{2} = -3+3i.$$
Ce sont deux nombres complexes conjugués.

**Étape 3 — Calculer le module d'une solution.**
Les solutions étant conjuguées, elles ont le même module. Pour $z_2 = -3+3i$ :
$$|z_2| = \sqrt{(-3)^2 + 3^2} = \sqrt{9+9} = \sqrt{18} = \sqrt{9 \times 2} = 3\sqrt2.$$

**Étape 4 — Donner la valeur arrondie.**
$$\sqrt2 \approx 1{,}414213\ldots, \qquad 3\sqrt2 \approx 4{,}242640\ldots$$
L'arrondi à $10^{-3}$ est donc $4{,}243$.

**Étape 5 — Vérification.**
La somme des racines vaut $-b/a = -6$ et leur produit vaut $c/a = 18$. Or $z_1 + z_2 = (-3-3i) + (-3+3i) = -6$ et $z_1 z_2 = (-3)^2 + 3^2 = 18$ : les solutions sont cohérentes.

> **Conclusion.** Le module de chaque solution est $3\sqrt2 \approx \boxed{4{,}243}$.
`,
  "exp-complexes-algebrique-ex24": r`
**Étape 1 — Poser $z = a+ib$.**
Soit $z = a + ib$ avec $a$ et $b$ réels. Alors $\bar z = a - ib$, $|z| = \sqrt{a^2+b^2}$ et $|z|^2 = a^2+b^2$.

**Étape 2 — Vérifier la proposition A.**
$$z + \bar z = (a+ib) + (a-ib) = 2a = 2\operatorname{Re}(z).$$
L'égalité est vraie pour tout $z$. Proposition A vraie.

**Étape 3 — Vérifier la proposition B.**
$$z\bar z = (a+ib)(a-ib) = a^2 - (ib)^2 = a^2 + b^2 = |z|^2.$$
Proposition B vraie.

**Étape 4 — Étudier la proposition C.**
L'égalité $|z+i| = |z| + 1$ n'est pas vraie en général. Pour $z = 1$ :
$$|1+i| = \sqrt{1^2+1^2} = \sqrt2 \qquad\text{alors que}\qquad |1| + 1 = 2.$$
Comme $\sqrt2 \neq 2$, la proposition C est fausse.

**Étape 5 — Vérifier la proposition D.**
Pour tous nombres complexes $z$ et $w$, le conjugué d'un produit est le produit des conjugués : $\overline{zw} = \bar z\,\bar w$. Avec $w = z$ :
$$\overline{z^2} = \overline{z \times z} = \bar z \times \bar z = (\bar z)^2.$$
Proposition D vraie.

**Étape 6 — Étudier la proposition E.**
On a $|\bar z| = |z|$, donc $|z\bar z| = |z| \times |\bar z| = |z|^2$. L'égalité $|z\bar z| = |z|$ équivaut à $|z|^2 = |z|$, soit $|z| = 0$ ou $|z| = 1$ : elle n'est pas toujours vraie. Par exemple pour $z = 2$ : $|z\bar z| = |4| = 4$ alors que $|z| = 2$. Proposition E fausse.

> **Conclusion.** Les affirmations toujours vraies sont la proposition A : « $z+\bar z = 2\operatorname{Re}(z)$ », la proposition B : « $z\bar z = |z|^2$ » et la proposition D : « $\overline{z^2} = (\bar z)^2$ ».
`,
  "exp-complexes-algebrique-ex25": r`
**Étape 1 — Développer le produit terme à terme.**
Pour $x$ réel, on développe $(x+i)(x-i)$ en distribuant :
$$(x+i)(x-i) = x \times x + x \times (-i) + i \times x + i \times (-i) = x^2 - ix + ix - i^2.$$
Les termes $-ix$ et $+ix$ s'annulent.

**Étape 2 — Remplacer $i^2$ par $-1$.**
Comme $i^2 = -1$, on a $-i^2 = -(-1) = 1$. Donc
$$(x+i)(x-i) = x^2 - i^2 = x^2 + 1.$$

**Étape 3 — Autre méthode : identité remarquable.**
On reconnaît $(a-b)(a+b) = a^2 - b^2$ avec $a = x$ et $b = i$ :
$$(x+i)(x-i) = x^2 - i^2 = x^2 + 1.$$
De plus, pour tout $x$ réel, $x^2 + 1 \ge 1 > 0$ : l'expression obtenue est toujours un réel strictement positif.

**Étape 4 — Vérification sur des exemples.**
Pour $x = 1$ : $(1+i)(1-i) = 1 - i^2 = 2$, et la formule $x^2+1$ donne $1^2+1 = 2$. Pour $x = 0$ : $i \times (-i) = -i^2 = 1$, et $0^2+1 = 1$. Les deux calculs concordent.

> **Conclusion.** $(x+i)(x-i) = \boxed{x^2+1}$.
`,
  "exp-complexes-algebrique-ex26": r`
**Étape 1 — Passer aux modules dans l'égalité $z^2 = 2i$.**
Le module d'un produit est le produit des modules, donc $|z^2| = |z \times z| = |z| \times |z| = |z|^2$. En prenant le module des deux membres de $z^2 = 2i$ :
$$|z|^2 = |2i|.$$

**Étape 2 — Calculer $|2i|$ et résoudre.**
$$|2i| = \sqrt{0^2 + 2^2} = \sqrt4 = 2.$$
Donc $|z|^2 = 2$. Le module $|z|$ est un réel positif ou nul, d'où
$$|z| = \sqrt2.$$

**Étape 3 — Éliminer les autres propositions.**
- Si $|z| = 2$ (proposition B), alors $|z|^2 = 4 \neq 2$.
- Si $|z| = 2\sqrt2$ (proposition C), alors $|z|^2 = 8 \neq 2$.
- Si $|z| = 4$ (proposition D), alors $|z|^2 = 16 \neq 2$.
Seule la proposition A donne $|z|^2 = 2$.

**Étape 4 — Vérification directe.**
On peut vérifier que $(1+i)^2 = 1 + 2i + i^2 = 2i$, et $|1+i| = \sqrt{1^2+1^2} = \sqrt2$. (L'autre solution est $-1-i$, de même module.)

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt2$ ».
`,
  "exp-complexes-algebrique-ex27": r`
**Étape 1 — Traduire l'égalité en coordonnées.**
Posons $z = x + iy$ avec $x$ et $y$ réels. Le point $M$ a pour coordonnées $(x\,;\,y)$. On a $z - 1 = (x-1) + iy$ et $z + 1 = (x+1) + iy$, donc
$$|z-1| = \sqrt{(x-1)^2 + y^2} \qquad\text{et}\qquad |z+1| = \sqrt{(x+1)^2 + y^2}.$$

**Étape 2 — Élever au carré et développer.**
Les deux membres de $|z-1| = |z+1|$ sont positifs ou nuls, donc l'égalité équivaut à $|z-1|^2 = |z+1|^2$ :
$$(x-1)^2 + y^2 = (x+1)^2 + y^2.$$
En développant : $x^2 - 2x + 1 + y^2 = x^2 + 2x + 1 + y^2$. En retranchant $x^2 + 1 + y^2$ des deux côtés, on obtient $-2x = 2x$, soit $4x = 0$, d'où $x = 0$.

**Étape 3 — Identifier l'ensemble de points.**
L'ensemble cherché est l'ensemble des points de coordonnées $(0\,;\,y)$ avec $y \in \mathbb{R}$ : c'est la droite d'équation $x = 0$, c'est-à-dire l'axe des ordonnées.

**Étape 4 — Interprétation géométrique et élimination des autres propositions.**
$|z-1| = |z+1|$ signifie que $M$ est équidistant des points d'affixes $1$ et $-1$ : c'est la médiatrice du segment qui joint ces deux points, c'est-à-dire l'axe des ordonnées.
- L'axe des abscisses (proposition B), d'équation $y = 0$, ne convient pas : pour $z = 1$, on a $|1-1| = 0$ alors que $|1+1| = 2$.
- La droite d'équation $y = x$ (proposition C) ne convient pas : pour $z = 1+i$, on a $|z-1| = |i| = 1$ et $|z+1| = |2+i| = \sqrt5 \neq 1$.
- Le cercle de centre $O$ et de rayon $1$ (proposition D) ne convient pas : pour $z = 1$, on a $|z| = 1$ mais $|z-1| = 0 \neq 2 = |z+1|$.

> **Conclusion.** La bonne réponse est la proposition A : « L'axe des ordonnées ».
`,
  "exp-complexes-algebrique-ex28": r`
**Étape 1 — Écrire la formule du binôme de Newton.**
Pour tous nombres complexes $a$ et $b$,
$$(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4.$$
On applique cette formule avec $a = 1$ et $b = 2i$ :
$$(1+2i)^4 = 1^4 + 4 \times 1^3 \times (2i) + 6 \times 1^2 \times (2i)^2 + 4 \times 1 \times (2i)^3 + (2i)^4.$$

**Étape 2 — Calculer les puissances de $2i$.**
$$(2i)^2 = 4i^2 = -4,$$
$$(2i)^3 = (2i)^2 \times (2i) = -4 \times 2i = -8i,$$
$$(2i)^4 = \left((2i)^2\right)^2 = (-4)^2 = 16.$$

**Étape 3 — Remplacer et réduire.**
$$(1+2i)^4 = 1 + 8i + 6 \times (-4) + 4 \times (-8i) + 16 = 1 + 8i - 24 - 32i + 16.$$
En regroupant les termes réels et imaginaires :
$$(1+2i)^4 = (1 - 24 + 16) + (8 - 32)i = -7 - 24i.$$
La partie réelle est donc $-7$.

**Étape 4 — Vérification par un calcul direct.**
On a $(1+2i)^2 = 1 + 4i + 4i^2 = 1 + 4i - 4 = -3 + 4i$. Puis
$$(-3+4i)^2 = 9 - 24i + 16i^2 = 9 - 24i - 16 = -7 - 24i.$$
On retrouve bien la partie réelle $-7$.

> **Conclusion.** La partie réelle de $(1+2i)^4$ est $\boxed{-7}$.
`,
  "exp-complexes-algebrique-ex29": r`
**Étape 1 — Développer $z^2$ et identifier parties réelle et imaginaire.**
Posons $z = x + iy$ avec $x$ et $y$ réels. Alors
$$z^2 = (x^2 - y^2) + 2ixy.$$
L'égalité $z^2 = -5 + 12i$ donne
$$x^2 - y^2 = -5 \qquad\text{et}\qquad 2xy = 12, \quad\text{soit}\quad xy = 6.$$

**Étape 2 — Utiliser le module pour obtenir une seconde équation.**
On a $|z|^2 = x^2 + y^2$ et $|z^2| = |z|^2$. Or
$$|-5+12i| = \sqrt{(-5)^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13.$$
Donc $x^2 + y^2 = 13$.

**Étape 3 — Résoudre le système en $x^2$ et $y^2$.**
On additionne puis on soustrait les deux équations $x^2 - y^2 = -5$ et $x^2 + y^2 = 13$ :
$$2x^2 = 8 \Rightarrow x^2 = 4, \qquad 2y^2 = 18 \Rightarrow y^2 = 9.$$
Ainsi $x = \pm 2$ et $y = \pm 3$.

**Étape 4 — Utiliser le signe de $xy$ et conclure.**
Comme $xy = 6 > 0$, $x$ et $y$ ont le même signe. Les deux racines carrées de $-5+12i$ sont donc $2+3i$ et $-2-3i$. Celle dont la partie réelle est positive est $2+3i$.

**Étape 5 — Vérification.**
$$(2+3i)^2 = 4 + 12i + 9i^2 = 4 + 12i - 9 = -5 + 12i.$$
La solution convient bien.

> **Conclusion.** La solution de partie réelle positive est $\boxed{2+3i}$.
`,
};
