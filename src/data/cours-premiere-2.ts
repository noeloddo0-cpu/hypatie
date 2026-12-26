import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Première spécialité, programme 2026.
 * Chapitres « Dérivation et tangentes » et « Applications de la dérivation ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, démonstrations,
 * méthodes types, approfondissements et formulaire. Rédaction originale.
 */
export const coursPremiere2: Record<string, CoursePack> = {
  "1re-derivation": {
    objectives: [
      "Calculer un taux d'accroissement et étudier la dérivabilité d'une fonction en un point",
      "Interpréter le nombre dérivé comme coefficient directeur de la tangente et écrire l'équation d'une tangente",
      "Déterminer la fonction dérivée des fonctions de référence (puissances, inverse, racine carrée)",
      "Appliquer les formules de dérivation d'une somme, d'un produit, d'un quotient et d'une composée affine",
      "Choisir la formule la plus efficace et simplifier avant de dériver",
      "Résoudre un problème de tangente : équation, parallélisme, tangente passant par un point, position relative",
      "Relier le signe de la dérivée au sens de variation et repérer un extremum local",
    ],
    sections: [
      {
        title: "Introduction : pourquoi la dérivation change tout",
        body: r`Jusqu'ici, pour connaître le sens de variation d'une fonction, on disposait de peu d'outils : la forme canonique pour le second degré, les transformations de courbes, quelques arguments de comparaison. La dérivation fournit une méthode **universelle** : on calcule une nouvelle fonction $f'$, on étudie son signe, et le sens de variation de $f$ se lit immédiatement.

Mais la dérivée a aussi un sens **géométrique** : elle mesure la pente de la tangente à une courbe en un point, donc la vitesse à laquelle la fonction varie. C'est pourquoi elle intervient partout : en physique (vitesse instantanée, accélération), en économie (coût marginal), en optimisation (rendement maximal, dépense minimale).

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) évaluent ce chapitre sur trois aspects : la **maîtrise du calcul** (dériver sans faute, y compris des produits et des quotients), la **compréhension de la définition** (savoir revenir au taux d'accroissement quand on demande de justifier), et la **rigueur de la rédaction** (hypothèses de dérivabilité, ensemble de définition, conclusion explicite).

**Prérequis** : calcul algébrique et factorisation ; équations et inéquations du premier et du second degré ; signe d'un trinôme ; notion de limite intuitive ; équation d'une droite et coefficient directeur $m$ (droite $y = mx + p$).

**Ce que tu dois savoir faire à la fin du chapitre** : calculer un nombre dérivé par la limite du taux d'accroissement, écrire l'équation d'une tangente, connaître par cœur les dérivées de référence et les règles d'opération, et conduire un calcul de dérivée avec un ensemble de validité correct.`,
      },
      {
        title: "1. Taux d'accroissement et nombre dérivé",
        body: r`**Définition.** Soit $f$ une fonction définie sur un intervalle $I$, et $a \in I$. Pour $h \ne 0$ tel que $a+h \in I$, le **taux d'accroissement** de $f$ entre $a$ et $a+h$ est
$$\frac{f(a+h)-f(a)}{h}.$$
On dit que $f$ est **dérivable en $a$** si, lorsque $h$ tend vers $0$, ce quotient tend vers un nombre réel fini $L$. On note alors $f'(a) = L$ :
$$f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}.$$

**Interprétation géométrique.** Le quotient est le coefficient directeur de la droite passant par les points $A(a\,;\,f(a))$ et $M_h(a+h\,;\,f(a+h))$ : c'est la pente de la **sécante** $(AM_h)$. Quand $h$ tend vers $0$, le point $M_h$ se rapproche de $A$ sur la courbe : la sécante « tourne » autour de $A$ et sa pente tend vers celle de la **tangente** en $A$.

**Exemple 1.** Reprenons $f(x) = x^2$ en $a = 3$. Pour $h \ne 0$ :
$$\frac{(3+h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{h(6+h)}{h} = 6 + h.$$
Quand $h \to 0$, ce quotient tend vers $6$ : $f$ est dérivable en $3$ et $f'(3) = 6$.

**Exemple 2.** Soit $f(x) = \frac1x$ définie sur $]0\,;\,+\infty[$ et $a > 0$. Pour $h$ assez petit tel que $a+h > 0$ :
$$\frac{\frac{1}{a+h} - \frac1a}{h} = \frac{\frac{a - (a+h)}{a(a+h)}}{h} = \frac{-1}{a(a+h)}.$$
Quand $h \to 0$, $a+h \to a$, donc le quotient tend vers $-\frac{1}{a^2}$. Ainsi $f'(a) = -\frac{1}{a^2}$ pour tout $a > 0$.

**Exemple 3 (une non-dérivabilité).** Soit $f(x) = |x|$ en $a = 0$. Le taux d'accroissement vaut $\frac{|h| - 0}{h} = \frac{|h|}{h}$, c'est-à-dire $1$ si $h > 0$ et $-1$ si $h < 0$. Ce quotient ne tend pas vers un même nombre : $f$ **n'est pas dérivable en $0$**. Graphiquement, la courbe présente en $O$ un **point anguleux** (deux demi-tangentes de pentes différentes).

**Théorème (dérivable implique continue).** Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.

**Démonstration.** Pour $h \ne 0$ assez petit, on écrit
$$f(a+h) - f(a) = h \times \frac{f(a+h)-f(a)}{h}.$$
Quand $h \to 0$, le premier facteur tend vers $0$ et le second vers $f'(a)$ (un réel fini). Par produit, $f(a+h) - f(a) \to 0$, donc $f(a+h) \to f(a)$ : $f$ est continue en $a$. La réciproque est **fausse** : $x \mapsto |x|$ est continue en $0$ mais non dérivable en $0$.

> **Conséquence très utile.** Avant de calculer $f'(a)$, on vérifie que $f$ est continue en $a$. Si $f$ n'est pas continue en $a$, elle n'y est pas dérivable : le quotient explose ou n'a pas de limite finie.

**Remarque sur la notation.** Le taux d'accroissement s'écrit aussi, en posant $x = a+h$, $\frac{f(x)-f(a)}{x-a}$. Les deux écritures sont équivalentes et la seconde est commode pour les limites en un point.`,
      },
      {
        title: "2. Tangente et approximation affine",
        body: r`**Définition.** Si $f$ est dérivable en $a$, la **tangente** à la courbe $\mathcal{C}_f$ au point $A(a\,;\,f(a))$ est la droite passant par $A$ dont le coefficient directeur est $f'(a)$. Son équation réduite est
$$y = f'(a)(x - a) + f(a).$$
En effet, la droite de coefficient directeur $m$ passant par $A(a\,;\,f(a))$ a pour équation $y - f(a) = m(x-a)$ ; on remplace $m$ par $f'(a)$.

**Exemple 1.** $f(x) = x^2$ en $a = 2$ : $f(2) = 4$ et $f'(x) = 2x$ donne $f'(2) = 4$. La tangente est
$$y = 4(x-2) + 4 = 4x - 4.$$

**Exemple 2.** $f(x) = x^3 - 2x$ en $a = 1$ : $f(1) = 1 - 2 = -1$ et $f'(x) = 3x^2 - 2$, donc $f'(1) = 1$. La tangente est $y = 1(x-1) - 1 = x - 2$.

**Droite tangente et tangente verticale.** Lorsque le taux d'accroissement tend vers $+\infty$ ou $-\infty$ quand $h \to 0$, la courbe admet une **tangente verticale** en $A$ : c'est le cas de $f(x) = \sqrt x$ en $0$, car
$$\frac{\sqrt{h} - 0}{h} = \frac{1}{\sqrt h} \xrightarrow[h \to 0^+]{} +\infty.$$
La fonction racine carrée n'est donc pas dérivable en $0$, mais sa courbe y admet la tangente verticale d'équation $x = 0$.

**Approximation affine.** Pour $h$ proche de $0$, la tangente est très proche de la courbe au voisinage de $A$, donc
$$f(a+h) \approx f(a) + h\,f'(a).$$
*Exemple.* Pour $f(x) = \sqrt x$, $a = 1$, $f'(1) = \frac12$ : $\sqrt{1+h} \approx 1 + \frac h2$. Pour $h = 0{,}02$, on obtient $\sqrt{1{,}02} \approx 1{,}01$ (la valeur exacte est $1{,}00995\ldots$). L'erreur est de l'ordre de $h^2$.

**Contre-exemple à retenir.** « Tangente » ne signifie pas « qui touche la courbe en un seul point » ni « qui reste du même côté de la courbe ». La tangente à $y = x^3$ en $0$ est la droite $y = 0$ : elle **traverse** la courbe en $0$. De même, une droite peut couper une courbe sans être tangente.

> **Piège classique.** L'ordonnée à l'origine de la tangente n'est pas $f(a)$ en général. Dans $y = f'(a)(x-a)+f(a)$, le terme constant vaut $f(a) - a f'(a)$. Pour $f(x)=x^2$ en $2$ : $f(2)=4$ mais l'ordonnée à l'origine vaut $-4$.`,
      },
      {
        title: "3. Fonction dérivée et dérivées de référence",
        body: r`**Définition.** Si $f$ est dérivable en tout point d'un intervalle $I$ (ou de $I$ privé d'un ensemble fini de points), la fonction qui à $x$ associe $f'(x)$ est la **fonction dérivée** de $f$, notée $f'$. On note aussi $\frac{df}{dx}$ en physique.

**Dérivées de référence.** Pour tout réel $x$ là où les expressions sont définies :
- $(k)' = 0$ pour toute constante $k \in \mathbb{R}$ ;
- $(x)' = 1$ ;
- $(x^2)' = 2x$, et plus généralement $(x^n)' = n\,x^{n-1}$ pour tout entier $n \ge 1$ ;
- $\left(\frac1x\right)' = -\frac{1}{x^2}$ pour $x \ne 0$ ;
- $(\sqrt x)' = \frac{1}{2\sqrt x}$ pour $x > 0$.

**Démonstration de $(x^n)' = n x^{n-1}$.** Soit $a \in \mathbb{R}$ et $h \ne 0$. D'après la formule du binôme de Newton,
$$(a+h)^n = a^n + n\,a^{n-1}h + \binom{n}{2} a^{n-2}h^2 + \cdots + h^n.$$
En retranchant $a^n$ et en divisant par $h$, les termes restants sont tous multiples de $h$ sauf le premier :
$$\frac{(a+h)^n - a^n}{h} = n\,a^{n-1} + h\left(\binom{n}{2}a^{n-2} + \cdots + h^{n-2}\right).$$
Quand $h \to 0$, la parenthèse tend vers une constante, donc le quotient tend vers $n\,a^{n-1}$. Le cas $n = 1$ donne $(x)' = 1$ et le cas $n = 2$ redonne $2x$.

**Démonstration de $(\sqrt x)'$.** Pour $a > 0$ et $h$ assez petit tel que $a + h > 0$, on multiplie par l'expression conjuguée :
$$\frac{\sqrt{a+h} - \sqrt a}{h} = \frac{(\sqrt{a+h}-\sqrt a)(\sqrt{a+h}+\sqrt a)}{h(\sqrt{a+h}+\sqrt a)} = \frac{a+h-a}{h(\sqrt{a+h}+\sqrt a)} = \frac{1}{\sqrt{a+h}+\sqrt a}.$$
Quand $h \to 0$, le dénominateur tend vers $2\sqrt a$, d'où $(\sqrt x)'(a) = \frac{1}{2\sqrt a}$. Cette quantité n'existe pas pour $a = 0$ : la tangente y est verticale (voir section 2).

**Linéarité.** Pour toutes fonctions $u, v$ dérivables sur un intervalle $I$ et tous réels $\lambda, \mu$ :
$$(\lambda u + \mu v)' = \lambda u' + \mu v'.$$
En particulier, la dérivée d'une constante est nulle et on peut dériver terme à terme.

**Exemple.** $f(x) = x^3 - 5x^2 + 2x - 7$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 10x + 2$. Pour $f(x) = 4\sqrt x - \frac{3}{x}$ sur $]0\,;\,+\infty[$ : $f'(x) = \frac{4}{2\sqrt x} + \frac{3}{x^2} = \frac{2}{\sqrt x} + \frac{3}{x^2}$.

> **Remarque.** L'ensemble de dérivabilité peut être plus petit que l'ensemble de définition : $\sqrt x$ est définie sur $[0\,;\,+\infty[$ mais dérivable seulement sur $]0\,;\,+\infty[$ ; $|x|$ est définie et continue sur $\mathbb{R}$ mais dérivable seulement sur $\mathbb{R} \setminus \{0\}$.`,
      },
      {
        title: "4. Opérations sur les dérivées : somme, produit, quotient",
        body: r`**Théorème.** Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$ et $k \in \mathbb{R}$. Alors $u+v$, $ku$, $uv$ sont dérivables sur $I$, et $u/v$ est dérivable en tout point de $I$ où $v \ne 0$, avec :
$$(u+v)' = u' + v', \qquad (ku)' = k\,u', \qquad (uv)' = u'v + uv', \qquad \left(\frac uv\right)' = \frac{u'v - uv'}{v^2}.$$

**Démonstration du produit.** Soit $a \in I$. Le taux d'accroissement de $uv$ en $a$ vaut
$$\frac{u(a+h)v(a+h) - u(a)v(a)}{h} = \frac{u(a+h)-u(a)}{h}\,v(a+h) + u(a)\,\frac{v(a+h)-v(a)}{h},$$
expression obtenue en ajoutant et retirant $u(a+h)v(a)$ au numérateur. Quand $h \to 0$ :
- $\frac{u(a+h)-u(a)}{h} \to u'(a)$ ;
- $v(a+h) \to v(a)$, car $v$ est dérivable donc continue en $a$ (section 1) ;
- $u(a)$ est constant et $\frac{v(a+h)-v(a)}{h} \to v'(a)$.
Par passage à la limite dans une somme et un produit de limites finies, on obtient $(uv)'(a) = u'(a)v(a) + u(a)v'(a)$.

**Démonstration du quotient.** On écrit $\frac uv = u \times \frac1v$ et on admet provisoirement $\left(\frac1v\right)' = -\frac{v'}{v^2}$ (démontré ci-dessous), puis on applique la règle du produit :
$$\left(u \times \frac1v\right)' = u' \times \frac1v + u \times \left(-\frac{v'}{v^2}\right) = \frac{u'v - uv'}{v^2}.$$
Pour l'inverse, en $a$ tel que $v(a) \ne 0$ :
$$\frac{1}{h}\left(\frac{1}{v(a+h)} - \frac{1}{v(a)}\right) = -\frac{1}{v(a+h)v(a)} \times \frac{v(a+h)-v(a)}{h} \xrightarrow[h \to 0]{} -\frac{v'(a)}{v(a)^2}.$$

**Exemple 1 (produit).** $f(x) = (x^2+1)(x-3)$ sur $\mathbb{R}$. Avec $u = x^2+1$ et $v = x-3$ : $u' = 2x$, $v' = 1$, donc
$$f'(x) = 2x(x-3) + (x^2+1)\times 1 = 3x^2 - 6x + 1.$$
Vérification en développant : $f(x) = x^3 - 3x^2 + x - 3$, de dérivée $3x^2 - 6x + 1$.

**Exemple 2 (quotient).** $f(x) = \frac{2x+1}{x-1}$ sur $\mathbb{R} \setminus \{1\}$. Avec $u = 2x+1$, $v = x-1$ : $u' = 2$, $v' = 1$, donc
$$f'(x) = \frac{2(x-1) - (2x+1)\times 1}{(x-1)^2} = \frac{-3}{(x-1)^2}.$$
Le dénominateur est un carré, donc strictement positif : $f'(x) < 0$ sur chaque intervalle de définition.

**Exemple 3.** $f(x) = \frac{x}{x^2+1}$ sur $\mathbb{R}$. Avec $u = x$, $v = x^2+1$ : $u' = 1$, $v' = 2x$, donc
$$f'(x) = \frac{1\times(x^2+1) - x\times 2x}{(x^2+1)^2} = \frac{1-x^2}{(x^2+1)^2}.$$

**Contre-exemples à connaître.** La dérivée n'est **pas** multiplicative : $(uv)' \ne u'v'$. Ainsi, pour $u(x) = v(x) = x$ sur $\mathbb{R}$, $(uv)' = (x^2)' = 2x$ alors que $u'v' = 1$. De même, $\left(\frac uv\right)' \ne \frac{u'}{v'}$ et $(u+v)' \ne u'v + uv'$. Seule la somme se dérive terme à terme. En revanche, pour le produit d'une fonction par elle-même, $(u^2)' = u'u + uu' = 2uu'$.

> **Réflexe LLG.** Avant de dériver un produit ou un quotient, **nomme** $u$, $v$, $u'$, $v'$ sur trois lignes distinctes. C'est le meilleur rempart contre les erreurs de signe dans la formule du quotient.`,
      },
      {
        title: "5. Puissances, racines, inverse et composée affine",
        body: r`En combinant les règles précédentes, on obtient « prêtes à l'emploi » les formules suivantes, où $u$ est une fonction dérivable sur un intervalle $I$ :

- Pour tout entier $n \ge 1$ : $(u^n)' = n\,u'\,u^{n-1}$.
- Si $u$ ne s'annule pas sur $I$ : $\left(\frac1u\right)' = -\frac{u'}{u^2}$.
- Si $u > 0$ sur $I$ : $(\sqrt u)' = \frac{u'}{2\sqrt u}$.
- Pour $n \ge 2$ et $u \ne 0$ : $\left(\frac{1}{u^n}\right)' = -\frac{n\,u'}{u^{n+1}}$ (conséquence utile, facultative).

**Démonstration de $(u^n)'$.** On raisonne par récurrence sur $n$ ou on applique la règle du produit. Pour $n = 2$ : $(u^2)' = u'u + uu' = 2uu'$, ce qui est la formule. Si $(u^n)' = n u' u^{n-1}$, alors $(u^{n+1})' = (u^n \cdot u)' = n u' u^{n-1} \cdot u + u^n \cdot u' = (n+1)u'u^n$. La formule est donc vraie pour tout $n \ge 1$.

**Fonction composée avec une fonction affine.** Soit $g$ une fonction dérivable sur un intervalle $J$, et $a, b \in \mathbb{R}$ avec $a \ne 0$, tels que $ax + b \in J$. Alors la fonction $x \mapsto g(ax+b)$ est dérivable sur l'intervalle des $x$ tels que $ax+b \in J$, et
$$\big(g(ax+b)\big)' = a \times g'(ax+b).$$
On retient : *on dérive « l'extérieur » $g$ en laissant l'intérieur $ax+b$ intact, puis on multiplie par la dérivée de l'intérieur, qui est $a$.*

**Exemple 1.** $f(x) = (3x-1)^4$ est dérivable sur $\mathbb{R}$. Avec $u = 3x-1$ et $n = 4$ : $u' = 3$, donc
$$f'(x) = 4 \times 3 \times (3x-1)^3 = 12(3x-1)^3.$$
En particulier $f'(1) = 12 \times 2^3 = 96$.

**Exemple 2.** $f(x) = \sqrt{2x+5}$ est définie sur $\left[-\frac52\,;\,+\infty\right[$ et dérivable sur $\left]-\frac52\,;\,+\infty\right[$. Pour $x > -\frac52$, $2x+5 > 0$ et
$$f'(x) = \frac{2}{2\sqrt{2x+5}} = \frac{1}{\sqrt{2x+5}}.$$

**Exemple 3.** $f(x) = \frac{1}{x^2+1}$ est dérivable sur $\mathbb{R}$ car $x^2+1 > 0$ pour tout réel $x$ :
$$f'(x) = -\frac{2x}{(x^2+1)^2}.$$

**Exemple 4.** $f(x) = (x^2+3x)^3$ est dérivable sur $\mathbb{R}$ : $u = x^2+3x$, $u' = 2x+3$, donc
$$f'(x) = 3(2x+3)(x^2+3x)^2.$$

**Exemple 5.** $f(x) = \sqrt{x^2+1}$ est dérivable sur $\mathbb{R}$ car $x^2+1 > 0$ partout :
$$f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$

> **Attention aux hypothèses.** La formule $(\sqrt u)' = \frac{u'}{2\sqrt u}$ exige $u(x) > 0$ : si $u$ s'annule, la dérivée peut ne pas exister (c'est le cas de $\sqrt x$ en $0$). De même, $\frac1u$ exige $u(x) \ne 0$. On précise donc toujours l'intervalle sur lequel la formule est valable.`,
      },
      {
        title: "6. Calculs de dérivées : stratégie et exemples résolus",
        body: r`Il n'existe pas de recette unique, mais une démarche fiable en quatre temps :

1. **Repérer la forme** de l'expression : somme de termes simples, produit $u \times v$, quotient $\frac uv$, puissance $u^n$, racine $\sqrt u$, composée affine $g(ax+b)$.
2. **Nommer** les blocs ($u$, $v$, $u'$, $v'$) et écrire leurs dérivées séparément.
3. **Appliquer la formule** sans chercher à tout développer ; on préfère une forme factorisée, plus utile pour le signe.
4. **Vérifier** : ensemble de validité, cohérence (par exemple en développant lorsqu'un produit peut se développer, ou en testant une valeur simple).

**Exemple 1 (développer peut simplifier).** $f(x) = x(2x-1)^2$. Développer d'abord est ici le plus rapide :
$$f(x) = x(4x^2 - 4x + 1) = 4x^3 - 4x^2 + x, \qquad f'(x) = 12x^2 - 8x + 1.$$
Ainsi $f'(1) = 12 - 8 + 1 = 5$.

**Exemple 2 (produit factorisé).** $f(x) = (x+1)(x^2-3x+1)$. Avec $u = x+1$, $v = x^2-3x+1$ : $u' = 1$, $v' = 2x-3$, donc
$$f'(x) = (x^2-3x+1) + (x+1)(2x-3) = x^2-3x+1 + 2x^2 - x - 3 = 3x^2 - 4x - 2.$$

**Exemple 3 (quotient jamais développé au dénominateur).** $f(x) = \frac{x}{x^2-x+1}$. Le dénominateur $x^2-x+1$ a pour discriminant $\Delta = 1 - 4 = -3 < 0$ et ne s'annule donc jamais : $f$ est dérivable sur $\mathbb{R}$. Avec $u = x$, $v = x^2-x+1$ : $u' = 1$, $v' = 2x-1$, donc
$$f'(x) = \frac{(x^2-x+1) - x(2x-1)}{(x^2-x+1)^2} = \frac{1 - x^2}{(x^2-x+1)^2}.$$

**Exemple 4 (quotient affine).** $f(x) = \frac{2x-1}{x+2}$ sur $\mathbb{R} \setminus \{-2\}$ :
$$f'(x) = \frac{2(x+2) - (2x-1)\times 1}{(x+2)^2} = \frac{2x+4-2x+1}{(x+2)^2} = \frac{5}{(x+2)^2}.$$

**Exemple 5 (racine et puissance).** $f(x) = x^2\sqrt x$ sur $]0\,;\,+\infty[$. Avec $u = x^2$, $v = \sqrt x$ :
$$f'(x) = 2x\sqrt x + x^2 \times \frac{1}{2\sqrt x} = 2x\sqrt x + \frac{x\sqrt x}{2} = \frac{5}{2}\,x\sqrt x.$$
On retrouve bien ce résultat en écrivant $f(x) = x^{5/2}$, de dérivée $\frac52 x^{3/2}$.

**Exemple 6 (composée affine et quotient).** $f(x) = \frac{2x+3}{x^2+1}$ sur $\mathbb{R}$ :
$$f'(x) = \frac{2(x^2+1) - (2x+3)(2x)}{(x^2+1)^2} = \frac{2x^2+2 - 4x^2 - 6x}{(x^2+1)^2} = \frac{-2x^2-6x+2}{(x^2+1)^2} = \frac{-2(x^2+3x-1)}{(x^2+1)^2}.$$

> **Conseil de rédaction.** Écris chaque dérivée sous forme factorisée ou avec un numérateur réduit et ordonné, et termine par « donc $f$ est dérivable sur … et $f'(x) = \ldots$ pour tout $x$ de cet intervalle ». Les barèmes des grands lycées accordent plusieurs points à la seule justification de l'ensemble de dérivabilité.`,
      },
      {
        title: "7. Tangentes : parallélisme, point extérieur, position relative",
        body: r`**Rappels et vocabulaire.** La tangente en $A(a\,;\,f(a))$ a pour équation $y = f'(a)(x-a) + f(a)$. Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur. Une droite d'équation $y = mx + p$ est tangente à $\mathcal{C}_f$ en un point d'abscisse $a$ si et seulement si $m = f'(a)$ et $p = f(a) - a f'(a)$.

**Exemple 1 (tangente parallèle à une droite).** Soit $f(x) = x^3 - 3x$. En quels points la tangente à $\mathcal{C}_f$ est-elle parallèle à la droite $y = 9x + 1$ ?
On résout $f'(x) = 9$, c'est-à-dire $3x^2 - 3 = 9$, soit $x^2 = 4$, d'où $x = 2$ ou $x = -2$. Les points sont :
- pour $x = 2$ : $f(2) = 8 - 6 = 2$, donc $(2\,;\,2)$ et la tangente $y = 9(x-2) + 2 = 9x - 16$ ;
- pour $x = -2$ : $f(-2) = -8 + 6 = -2$, donc $(-2\,;\,-2)$ et la tangente $y = 9(x+2) - 2 = 9x + 16$.

**Exemple 2 (tangente passant par un point extérieur).** Soit $f(x) = x^2$. Existe-t-il une tangente à la parabole passant par $P(0\,;\,-4)$ ?
La tangente en $a$ a pour équation $y = 2a(x-a) + a^2 = 2ax - a^2$. Elle passe par $P$ si et seulement si $-4 = 2a \times 0 - a^2$, soit $a^2 = 4$, donc $a = 2$ ou $a = -2$. Il y a deux tangentes : $y = 4x - 4$ et $y = -4x - 4$. Remarque : $P$ n'appartient pas à la courbe ; il n'y a donc aucune raison d'écrire $f(0) = -4$.

**Position relative d'une courbe et de sa tangente.** Pour comparer $\mathcal{C}_f$ et sa tangente $T_a$ en $a$, on étudie le signe de
$$d(x) = f(x) - \big(f'(a)(x-a) + f(a)\big).$$
- Pour $f(x) = x^2$ : $d(x) = x^2 - (2ax - a^2) = (x-a)^2 \ge 0$. La parabole est **au-dessus** de toutes ses tangentes, avec un contact d'ordre $2$ en $x = a$.
- Pour $f(x) = \frac1x$ sur $]0\,;\,+\infty[$ : la tangente en $a > 0$ est $y = -\frac{1}{a^2}(x-a) + \frac1a = \frac{2}{a} - \frac{x}{a^2}$. Alors
$$d(x) = \frac1x - \frac{2a-x}{a^2} = \frac{a^2 - 2ax + x^2}{a^2 x} = \frac{(x-a)^2}{a^2 x} \ge 0.$$
La courbe est encore au-dessus de ses tangentes sur $]0\,;\,+\infty[$.
- Pour $f(x) = x^3$ en $a = 0$ : $d(x) = x^3$, qui change de signe en $0$. La tangente $y = 0$ **traverse** la courbe : $f$ est au-dessous pour $x < 0$, au-dessus pour $x > 0$.

> **Leçon.** Une tangente peut être au-dessus, au-dessous ou traverser la courbe : seule l'étude du signe de $f(x) - T_a(x)$ permet de conclure. Affirmer « la tangente est toujours au-dessous de la courbe » est faux.`,
      },
      {
        title: "8. Signe de la dérivée, variations et extremums : premier contact",
        body: r`**Théorème (admis en Première, démontré en Terminale avec le théorème des valeurs intermédiaires).** Soit $f$ dérivable sur un intervalle $I$.
- Si $f'(x) \ge 0$ pour tout $x \in I$, alors $f$ est **croissante** sur $I$.
- Si $f'(x) \le 0$ pour tout $x \in I$, alors $f$ est **décroissante** sur $I$.
- Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est **constante** sur $I$.
- Si $f'(x) > 0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est **strictement croissante** sur $I$ (énoncé analogue pour « strictement décroissante »).

**Réciproque partielle (démontrable).** Si $f$ est dérivable et croissante sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$.

**Démonstration.** Soit $a \in I$. Pour $h > 0$ tel que $a+h \in I$, la croissance donne $f(a+h) \ge f(a)$, donc le taux d'accroissement $\frac{f(a+h)-f(a)}{h} \ge 0$. Pour $h < 0$, le numérateur est $\le 0$ et le dénominateur $< 0$, donc le quotient est encore $\ge 0$. Dans les deux cas, le quotient est positif, et sa limite $f'(a)$ quand $h \to 0$ l'est aussi (limite d'une fonction positive). Ainsi $f'(a) \ge 0$ pour tout $a \in I$.

**Exemple.** $f(x) = x^3 - 3x$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Le trinôme $3(x-1)(x+1)$ est positif à l'extérieur des racines et négatif entre elles. On résume dans le tableau de variations, décrit ligne par ligne :
- ligne des $x$ : $-\infty$, puis $-1$, puis $1$, puis $+\infty$ ;
- signe de $f'(x)$ : $+$ sur $]-\infty\,;\,-1[$, $0$ en $-1$, $-$ sur $]-1\,;\,1[$, $0$ en $1$, $+$ sur $]1\,;\,+\infty[$ ;
- variations de $f$ : $f$ croît, atteint $f(-1) = 2$, décroît jusqu'à $f(1) = -2$, puis croît.

Ainsi $f$ admet un **maximum local** $2$ en $-1$ et un **minimum local** $-2$ en $1$.

**Lien avec les extremums.** Si $f'$ s'annule en $a$ **en changeant de signe**, alors $f$ admet un extremum local en $a$ : maximum si $f'$ passe de $+$ à $-$, minimum si $f'$ passe de $-$ à $+$.

**Deux mises en garde essentielles.**
- $f'(a) = 0$ **ne suffit pas** pour avoir un extremum : pour $f(x) = x^3$, $f'(0) = 0$ mais $f$ est strictement croissante sur $\mathbb{R}$.
- La décroissance doit s'entendre **sur un intervalle**. Pour $f(x) = \frac1x$, $f'(x) = -\frac{1}{x^2} < 0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, donc $f$ est strictement décroissante sur chacun de ces deux intervalles, mais **pas** sur leur réunion $\mathbb{R}^*$ : on a $f(-1) = -1 < 1 = f(1)$.

> **Méthode du tableau.** On ne dresse jamais un tableau de variations sans avoir (1) déterminé l'ensemble de définition et de dérivabilité, (2) calculé et **factorisé** $f'(x)$, (3) étudié le signe de chaque facteur.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Écrire $(uv)' = u'v'$ ou $\left(\frac uv\right)' = \frac{u'}{v'}$.** La dérivée d'un produit est $u'v + uv'$, celle d'un quotient $\frac{u'v - uv'}{v^2}$. Retester sur $u = v = x$ : $(x^2)' = 2x$ et non $1$.
- **Se tromper dans l'ordre du quotient.** Le numérateur est $u'v - uv'$ (dérivée du haut fois le bas, moins le haut fois la dérivée du bas). Inverser donne le signe opposé.
- **Oublier le facteur $u'$ dans $(u^n)'$ ou $(\sqrt u)'$.** Par exemple $(x^2+1)^3$ a pour dérivée $3 \times 2x \times (x^2+1)^2 = 6x(x^2+1)^2$, et non $3(x^2+1)^2$.
- **Oublier le coefficient $a$ dans $\big(g(ax+b)\big)'$.** La dérivée de $(3x-1)^4$ est $12(3x-1)^3$, pas $4(3x-1)^3$.
- **Dériver $\sqrt x$ en $0$.** La fonction racine n'est pas dérivable en $0$ (tangente verticale). De même, $\frac1x$ n'est pas dérivable en $0$.
- **Confondre $f(a)$ et l'ordonnée à l'origine de la tangente.** L'ordonnée à l'origine vaut $f(a) - a f'(a)$, pas $f(a)$.
- **Croire que $f'(a) = 0$ équivaut à un extremum.** C'est seulement une condition nécessaire pour un extremum intérieur ; $x \mapsto x^3$ en $0$ le montre.
- **Écrire $f$ décroissante sur $\mathbb{R}^*$ parce que $f' < 0$ sur $\mathbb{R}^*$.** La propriété porte sur des intervalles ; $x \mapsto \frac1x$ n'est pas décroissante sur $\mathbb{R}^*$.
- **Confondre $f$ et $f'$ dans un tableau.** $f'$ donne le **sens de variation** de $f$, et $f$ donne les **valeurs** des extremums.
- **Négliger l'ensemble de dérivabilité.** Donner $f'(x) = \frac{1}{\sqrt{2x+5}}$ sans préciser $x > -\frac52$ est une faute de rédaction sanctionnée dans les grands lycées.
- **Simplifier par un facteur qui peut s'annuler.** Quand on écrit $f'(x) = \frac{2x(x-2)}{x^2} = \frac{2(x-2)}{x}$, on doit garder $x \ne 0$.

> **Réflexe.** Pour chaque dérivée, demande-toi : « Quelle est la forme ? Quelles sont les hypothèses ($u \ne 0$, $u > 0$) ? Le résultat est-il cohérent avec un cas connu ($x$, $x^2$, $\sqrt x$) ? »`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Première, mais ils sont accessibles avec les outils du chapitre et reviennent très souvent dans les devoirs des grands lycées, aux concours et en Terminale.

**A. Dérivée d'une fonction composée $v \circ u$ (hors programme, en ouverture).** Si $u$ est dérivable sur $I$, $v$ dérivable sur un intervalle contenant $u(I)$, alors $v \circ u$ est dérivable sur $I$ et
$$(v \circ u)'(x) = u'(x) \times v'\big(u(x)\big).$$
*Idée de la démonstration.* Pour $x \in I$ et $h \ne 0$, posons $k = u(x+h) - u(x)$. Alors $k \to 0$ quand $h \to 0$ (continuité de $u$), et
$$\frac{v(u(x+h)) - v(u(x))}{h} = \frac{v(u(x)+k) - v(u(x))}{k} \times \frac{u(x+h)-u(x)}{h}.$$
Si $k \ne 0$, le premier quotient tend vers $v'(u(x))$ et le second vers $u'(x)$ ; lorsque $k = 0$ pour une suite de valeurs de $h$, on vérifie que la formule reste valable en passant par la définition. On retrouve aussitôt les formules $(\sqrt u)' = \frac{u'}{2\sqrt u}$ et $(u^n)' = n u' u^{n-1}$. *Exemple.* $f(x) = \sqrt{3x^2+2}$ : $f'(x) = \frac{6x}{2\sqrt{3x^2+2}} = \frac{3x}{\sqrt{3x^2+2}}$.

**B. Dérivée seconde et convexité (ouverture).** La **dérivée seconde** de $f$ est $f'' = (f')'$. Par exemple, pour $f(x) = x^3 - 3x^2 + 1$, on a $f'(x) = 3x^2 - 6x$ puis $f''(x) = 6x - 6$. Une fonction deux fois dérivable telle que $f'' \ge 0$ sur $I$ est **convexe** sur $I$ : sa courbe est située au-dessus de chacune de ses tangentes, et pour tous $x, y \in I$ et $t \in [0\,;\,1]$,
$$f\big(tx + (1-t)y\big) \le t\,f(x) + (1-t)f(y).$$
*Justification pour $f(x) = x^2$.* On calcule
$$x^2 - \big(2a x - a^2\big) = (x-a)^2 \ge 0,$$
donc la courbe est au-dessus de sa tangente en $a$. Plus généralement, en posant $m = tx+(1-t)y$,
$$t x^2 + (1-t)y^2 - m^2 = t(1-t)(x-y)^2 \ge 0,$$
ce qui prouve l'inégalité de convexité. En particulier, avec $t = \frac12$ : $\left(\frac{x+y}{2}\right)^2 \le \frac{x^2+y^2}{2}$.

*Cas de $f(x) = \frac1x$ sur $]0\,;\,+\infty[$.* Pour $x > 0$ et $a > 0$,
$$\frac1x - \left(\frac{2}{a} - \frac{x}{a^2}\right) = \frac{(x-a)^2}{a^2 x} \ge 0 :$$
la fonction est convexe sur $]0\,;\,+\infty[$ et $f''(x) = \frac{2}{x^3} > 0$ le confirme.

**C. Dérivée de $x \mapsto x^n$ pour $n$ entier négatif (hors programme).** Pour $n \ge 1$ et $x \ne 0$, $x^{-n} = \frac{1}{x^n}$ et
$$\left(x^{-n}\right)' = -\frac{n}{x^{n+1}} = -n\,x^{-n-1}.$$
Ainsi $\left(\frac{1}{x^3}\right)' = -\frac{3}{x^4}$. La règle « $n$ fois, exposant diminué de $1$ » reste donc vraie pour les exposants entiers négatifs.

**D. Le piège des quotients : simplifier sans perdre le domaine.** Soit $f(x) = \frac{x^2 - 1}{x-1}$. Pour $x \ne 1$, $f(x) = x+1$, donc $f'(x) = 1$ sur $\mathbb{R} \setminus \{1\}$. La fonction $f$ n'est pas définie en $1$ : sa courbe est la droite $y = x+1$ **privée** du point $(1\,;\,2)$. Écrire « $f$ est la fonction affine $x \mapsto x+1$ sur $\mathbb{R}$ » est faux. De même, pour $f'(x) = \frac{(x-1)(x+3)}{(x-1)^2}$, la simplification en $\frac{x+3}{x-1}$ n'est valable que pour $x \ne 1$.

*Autre piège.* Attention à la dérivée de $\frac{1}{u^2}$ : c'est $\frac{-2u'}{u^3}$ (et non $\frac{-2u'}{u^4}$), car $\left(\frac{1}{u^2}\right)' = -\frac{(u^2)'}{(u^2)^2} = -\frac{2uu'}{u^4} = -\frac{2u'}{u^3}$.

**E. Le nombre dérivé comme limite, dans le langage de Terminale.** Écrire $f'(a) = L$ signifie :
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall h,\ 0 < |h| < \delta \Rightarrow \left|\frac{f(a+h)-f(a)}{h} - L\right| \le \varepsilon.$$
Cette formulation permet de démontrer proprement les règles de somme et de produit sans invoquer « l'intuition ». Elle montre aussi que la dérivabilité est une propriété **locale** : seule compte le comportement de $f$ au voisinage immédiat de $a$.

**F. Tangente commune, ou comment un exercice se transforme en système.** Cherchons une tangente commune à la parabole $y = x^2$ (point de contact d'abscisse $a$) et à l'hyperbole $y = \frac1x$ sur $]0\,;\,+\infty[$ (point de contact d'abscisse $b > 0$).
- Tangente à la parabole en $a$ : $y = 2ax - a^2$.
- Tangente à l'hyperbole en $b$ : $y = -\frac{1}{b^2}(x-b) + \frac1b = -\frac{x}{b^2} + \frac{2}{b}$.

Les deux droites coïncident si et seulement si elles ont le même coefficient directeur et la même ordonnée à l'origine :
$$2a = -\frac{1}{b^2}, \qquad -a^2 = \frac{2}{b}.$$
La première équation donne $a = -\frac{1}{2b^2}$. En reportant dans la seconde :
$$-\frac{1}{4b^4} = \frac{2}{b} \iff -1 = 8b^3 \iff b^3 = -\frac18 \iff b = -\frac12.$$
Or $b$ doit être strictement positif : il n'existe donc **aucune** tangente commune aux deux branches considérées. Cet exemple montre qu'un problème de tangente commune se traite par un **système d'équations** dont les inconnues sont les abscisses des points de contact, la vérification des signes et des domaines faisant partie intégrante de la résolution.

> **Conseil de travail niveau LLG.** Entraîne-toi à justifier chaque dérivée par la formule utilisée, à écrire les ensembles de validité, et à rédiger les démonstrations de cours (dérivée de $x^2$, de $\sqrt x$, de $1/x$, règle du produit). C'est exactement ce que demandent les premières questions des DS.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Nombre dérivé et tangente.**
- $f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$ (limite finie).
- $f$ dérivable en $a \Rightarrow f$ continue en $a$ ; la réciproque est fausse ($|x|$ en $0$).
- Tangente en $A(a\,;\,f(a))$ : $y = f'(a)(x-a) + f(a)$.
- Approximation affine : $f(a+h) \approx f(a) + h\,f'(a)$ pour $h$ proche de $0$.
- Tangente verticale si le taux d'accroissement tend vers $\pm\infty$ ($\sqrt x$ en $0$).

**Dérivées de référence.**
- $(k)' = 0$ ; $(x)' = 1$ ; $(x^n)' = n\,x^{n-1}$ ($n \ge 1$).
- $\left(\frac1x\right)' = -\frac{1}{x^2}$ pour $x \ne 0$.
- $(\sqrt x)' = \frac{1}{2\sqrt x}$ pour $x > 0$.

**Règles d'opération.** Pour $u, v$ dérivables et $k \in \mathbb{R}$ :
- $(ku)' = k\,u'$ ; $(u+v)' = u'+v'$ ; $(u-v)' = u'-v'$.
- $(uv)' = u'v + uv'$ ; $\left(\frac uv\right)' = \frac{u'v - uv'}{v^2}$ ($v \ne 0$) ; $\left(\frac1v\right)' = -\frac{v'}{v^2}$.
- $(u^n)' = n\,u'\,u^{n-1}$ ; $(\sqrt u)' = \frac{u'}{2\sqrt u}$ ($u > 0$).
- $\big(g(ax+b)\big)' = a\,g'(ax+b)$.
- (Ouverture) $(v \circ u)' = u' \times (v' \circ u)$.

**Variations et extremums.**
- $f' \ge 0$ sur $I \Rightarrow f$ croissante sur $I$ ; $f' \le 0 \Rightarrow f$ décroissante ; $f' > 0$ sauf en des points isolés $\Rightarrow f$ strictement croissante.
- $f$ croissante et dérivable sur $I \Rightarrow f' \ge 0$ sur $I$.
- Si $f'$ s'annule en changeant de signe en $a$ : extremum local ($+$ puis $-$ : maximum ; $-$ puis $+$ : minimum).
- $f'(a) = 0$ est nécessaire (pour un extremum intérieur) mais pas suffisant ($x^3$ en $0$).

**Erreurs à ne jamais commettre.**
- $(uv)' \ne u'v'$ et $\left(\frac uv\right)' \ne \frac{u'}{v'}$.
- L'ordonnée à l'origine de la tangente est $f(a) - a f'(a)$, pas $f(a)$.
- Préciser l'ensemble de dérivabilité avant d'écrire $f'(x)$.
- Ne pas conclure à la monotonie sur une réunion d'intervalles ($\frac1x$ sur $\mathbb{R}^*$).`,
      },
    ],
    methods: [
      {
        title: "Calculer un nombre dérivé avec le taux d'accroissement",
        body: r`1. Écrire le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ et remplacer $f(a)$ par sa valeur.
2. Développer le numérateur, puis factoriser par $h$ pour simplifier le quotient.
3. Faire tendre $h$ vers $0$ et conclure : « $f$ est dérivable en $a$ et $f'(a) = \ldots$ ».
4. Pour montrer une non-dérivabilité, exhiber deux comportements différents selon le signe de $h$ ou une limite infinie.

**Exemple.** Montrer que $f(x) = x^2 - 3x$ est dérivable en $2$ et calculer $f'(2)$.
On a $f(2) = 4 - 6 = -2$. Pour $h \ne 0$ :
$$\frac{f(2+h) - f(2)}{h} = \frac{(2+h)^2 - 3(2+h) + 2}{h} = \frac{4 + 4h + h^2 - 6 - 3h + 2}{h} = \frac{h + h^2}{h} = 1 + h.$$
Quand $h \to 0$, $1+h \to 1$. Donc $f$ est dérivable en $2$ et $f'(2) = 1$. On vérifie avec la formule $(x^2-3x)' = 2x-3$ : $f'(2) = 4-3 = 1$.`,
      },
      {
        title: "Déterminer l'équation d'une tangente",
        body: r`1. Calculer $f(a)$.
2. Déterminer $f'(x)$ puis calculer $f'(a)$.
3. Écrire $y = f'(a)(x-a) + f(a)$, puis développer et réduire en $y = mx + p$.
4. Vérifier que la droite passe bien par le point de contact : en remplaçant $x$ par $a$, on doit retrouver $f(a)$.

**Exemple.** Tangente à $f(x) = x^3 - 2x$ en $a = 1$.
$f(1) = 1 - 2 = -1$. Pour tout $x$, $f'(x) = 3x^2 - 2$, donc $f'(1) = 3 - 2 = 1$. La tangente est
$$y = 1(x-1) + (-1) = x - 2.$$
Contrôle : pour $x = 1$, $y = -1 = f(1)$. Elle passe aussi par $(3\,;\,1)$, en dessous de la courbe (car $f(3) = 21 > 1$), et par $(0\,;\,-2)$.`,
      },
      {
        title: "Dériver un polynôme (et factoriser le résultat)",
        body: r`1. Développer si nécessaire pour se ramener à une somme de monômes.
2. Dériver terme à terme : $(a x^n)' = a n x^{n-1}$.
3. Ordonner le résultat et le factoriser dès que c'est utile pour le signe.
4. Contrôler le degré : la dérivée d'un polynôme de degré $n \ge 1$ est de degré $n-1$.

**Exemple.** Dériver $f(x) = (2x-1)^2(3-x)$.
On peut développer : $(2x-1)^2 = 4x^2 - 4x + 1$, puis
$$f(x) = (4x^2-4x+1)(3-x) = -4x^3 + 16x^2 - 13x + 3.$$
Ainsi $f'(x) = -12x^2 + 32x - 13$. Pour le signe, on factorise : le discriminant vaut $32^2 - 4 \times (-12) \times (-13) = 1024 - 624 = 400$, les racines sont $\frac{-32 \pm 20}{-24}$, soit $\frac12$ et $\frac{13}{6}$, et $f'(x) = (2x-1)(13-6x)$. On retrouve ce résultat directement par la règle du produit :
$$f'(x) = 4(2x-1)(3-x) - (2x-1)^2 = (2x-1)\big(4(3-x) - (2x-1)\big) = (2x-1)(13-6x).$$`,
      },
      {
        title: "Dériver un produit",
        body: r`1. Identifier les deux facteurs $u(x)$ et $v(x)$.
2. Calculer $u'(x)$ et $v'(x)$ séparément.
3. Appliquer $(uv)' = u'v + uv'$ sans développer abusivement.
4. Ordonner et factoriser si un facteur commun apparaît.

**Exemple.** Dériver $f(x) = (2x+1)(x^2-3)$ sur $\mathbb{R}$.
On pose $u = 2x+1$ et $v = x^2-3$, d'où $u' = 2$ et $v' = 2x$. Alors
$$f'(x) = 2(x^2-3) + (2x+1)(2x) = 2x^2 - 6 + 4x^2 + 2x = 6x^2 + 2x - 6 = 2(3x^2 + x - 3).$$
Contrôle par développement : $f(x) = 2x^3 + x^2 - 6x - 3$, de dérivée $6x^2 + 2x - 6$. Les deux méthodes concordent.`,
      },
      {
        title: "Dériver un quotient",
        body: r`1. Préciser l'ensemble de définition et vérifier que le dénominateur ne s'y annule pas.
2. Poser $u = $ numérateur, $v = $ dénominateur, puis calculer $u'$ et $v'$.
3. Écrire $\frac{u'v - uv'}{v^2}$ en conservant le dénominateur sous la forme $v^2$.
4. Développer et réduire le numérateur, puis factoriser si nécessaire.

**Exemple.** Dériver $f(x) = \frac{x^2-1}{x+2}$, définie sur $\mathbb{R} \setminus \{-2\}$.
Avec $u = x^2-1$, $v = x+2$, $u' = 2x$, $v' = 1$ :
$$f'(x) = \frac{2x(x+2) - (x^2-1)\times 1}{(x+2)^2} = \frac{2x^2 + 4x - x^2 + 1}{(x+2)^2} = \frac{x^2 + 4x + 1}{(x+2)^2}.$$
Le signe de $f'$ est celui du trinôme $x^2+4x+1$, dont les racines sont $-2-\sqrt3$ et $-2+\sqrt3$. On remarque au passage que $f'(x)$ n'existe pas en $-2$ : le dénominateur $v^2$ n'y est pas défini.`,
      },
      {
        title: "Dériver une puissance, une racine ou une composée affine",
        body: r`1. Reconnaître la forme $u^n$, $\sqrt u$, $\frac1u$ ou $g(ax+b)$.
2. Écrire la formule générale avec ses hypothèses ($u > 0$ pour la racine, $u \ne 0$ pour l'inverse).
3. Calculer $u'$ (ou $g'$) puis multiplier.
4. Préciser l'intervalle sur lequel la formule est valable.

**Exemple.** Dériver $f(x) = \sqrt{3x+4}$ et $h(x) = (5-2x)^3$.
- $f$ est définie sur $\left[-\frac43\,;\,+\infty\right[$ et dérivable sur $\left]-\frac43\,;\,+\infty\right[$. Pour $x > -\frac43$ : $u = 3x+4 > 0$, $u' = 3$, donc
$$f'(x) = \frac{3}{2\sqrt{3x+4}}.$$
- $h$ est dérivable sur $\mathbb{R}$. Avec $u = 5-2x$ et $n = 3$ : $u' = -2$, donc
$$h'(x) = 3 \times (-2) \times (5-2x)^2 = -6(5-2x)^2.$$
On vérifie le signe : $h'(x) \le 0$ pour tout $x$, ce qui est cohérent avec le fait que $x \mapsto 5-2x$ est décroissante et que $t \mapsto t^3$ est croissante.`,
      },
      {
        title: "Trouver une tangente parallèle ou passant par un point",
        body: r`1. Écrire l'équation générale de la tangente en $a$ : $y = f'(a)(x-a) + f(a)$.
2. Traduire la condition géométrique :
- parallèle à $y = mx+p$ : résoudre $f'(a) = m$ ;
- passant par $P(x_0\,;\,y_0)$ : résoudre $y_0 = f'(a)(x_0 - a) + f(a)$, d'inconnue $a$.
3. Résoudre l'équation en $a$, en vérifiant que chaque solution appartient au domaine de dérivabilité.
4. Pour chaque $a$ retenu, calculer $f(a)$ et écrire l'équation de la tangente, puis contrôler le point ou la pente.

**Exemple.** Tangentes à la courbe de $f(x) = x^2$ passant par $P(0\,;\,-4)$.
La tangente en $a$ est $y = 2a(x-a) + a^2 = 2ax - a^2$. Elle passe par $P$ si et seulement si
$$-4 = 2a \times 0 - a^2 \iff a^2 = 4 \iff a = 2 \text{ ou } a = -2.$$
Les deux tangentes sont donc $y = 4x - 4$ (contact en $(2\,;\,4)$) et $y = -4x - 4$ (contact en $(-2\,;\,4)$). Contrôle : elles passent bien par $(0\,;\,-4)$.`,
      },
    ],
  },
  "1re-etude-fonctions": {
    objectives: [
      "Déterminer le sens de variation d'une fonction à partir du signe de sa dérivée",
      "Distinguer extremum local et extremum global et justifier qu'un extremum est atteint",
      "Conduire l'étude complète d'une fonction polynôme, rationnelle ou comportant une racine carrée",
      "Dresser et exploiter un tableau de variations pour déterminer un signe ou un nombre de solutions",
      "Utiliser le théorème des valeurs intermédiaires pour encadrer la solution d'une équation",
      "Modéliser et résoudre un problème d'optimisation (aire, volume, coût)",
      "Démontrer une inégalité ou un encadrement par l'étude des variations d'une fonction",
    ],
    sections: [
      {
        title: "Introduction : de la dérivée à la lecture complète d'une fonction",
        body: r`Le chapitre précédent a fourni l'outil : la dérivée et ses règles de calcul. Ce chapitre montre à quoi il sert. Connaître le signe de $f'$ sur chaque intervalle, c'est connaître le sens de variation de $f$ ; ajouter les valeurs de $f$ aux points où $f'$ s'annule, ce sont les extremums ; ajouter le comportement aux bornes, et l'on obtient le **tableau de variations**, document unique qui résume la fonction et permet de répondre à presque toutes les questions : nombre de solutions de $f(x) = k$, signe de $f(x)$, inégalités, optimisation.

Les grands lycées (Louis-le-Grand, Henri-IV…) posent des études de fonctions complètes où chaque étape est notée : ensemble de définition, dérivabilité, calcul et factorisation de $f'$, signe, tableau de variations, valeurs remarquables, conclusion. Ils ajoutent souvent une question de synthèse : montrer qu'une équation admet une unique solution et l'encadrer, ou optimiser une grandeur géométrique.

**Prérequis** : dérivées de référence et règles de calcul (chapitre « Dérivation et tangentes ») ; signe d'un trinôme et second degré ; résolution d'équations et d'inéquations ; limites intuitives aux bornes (on note $+\infty$, $-\infty$, et l'on sait que $\lim_{x \to +\infty} x^2 = +\infty$ ou $\lim_{x \to 0^+} \frac1x = +\infty$).

**Attendu des grands lycées** : justifier la **continuité** invoquée, ne jamais présenter un tableau sans avoir étudié le signe de $f'$, et rédiger les conclusions sous forme d'égalités, d'inégalités ou d'intervalles.`,
      },
      {
        title: "1. Signe de la dérivée et sens de variation",
        body: r`**Théorème fondamental.** Soit $f$ une fonction dérivable sur un intervalle $I$.
- Si $f'(x) \ge 0$ pour tout $x \in I$, alors $f$ est croissante sur $I$.
- Si $f'(x) \le 0$ pour tout $x \in I$, alors $f$ est décroissante sur $I$.
- Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est constante sur $I$.
- Si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$. Plus généralement, si $f'(x) \ge 0$ sur $I$ et que $f'$ ne s'annule qu'en des points isolés, $f$ est strictement croissante sur $I$.

Le résultat analogue vaut avec $f' \le 0$ ou $f' < 0$ (décroissance). Dans le programme de Première, ce théorème est **admis** ; sa démonstration repose sur le théorème des accroissements finis (voir approfondissement, section B).

**Réciproque partielle.** Si $f$ est dérivable et croissante sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$. *Démonstration* : pour $a \in I$ et $h$ non nul tel que $a+h \in I$, le taux d'accroissement $\frac{f(a+h)-f(a)}{h}$ est positif (numérateur et dénominateur de même signe), et sa limite $f'(a)$ quand $h \to 0$ est donc positive ou nulle.

**Ce que « sur un intervalle » veut dire.** On étudie le signe de $f'$ intervalle par intervalle. Pour $f(x) = \frac1x$, $f'(x) = -\frac{1}{x^2} < 0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ ; $f$ est strictement décroissante sur chacun de ces intervalles, mais pas sur leur réunion : $f(-1) = -1 < 1 = f(1)$. Dans un tableau de variations, on place d'ailleurs une **double barre** à la valeur interdite $x = 0$, ce qui interdit d'enjamber la valeur.

**Exemple 1.** $f(x) = x^2 - 4x + 1$ sur $\mathbb{R}$ : $f'(x) = 2x - 4$. $f'(x) \ge 0 \iff x \ge 2$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,2]$ et strictement croissante sur $[2\,;\,+\infty[$ ; son minimum vaut $f(2) = -3$.

**Exemple 2 (annulation sans changement de signe).** $f(x) = x^3$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 \ge 0$, avec $f'(0) = 0$ seulement. Le signe de $f'$ ne change pas : $f$ est strictement croissante sur $\mathbb{R}$ tout entier. Une annulation de $f'$ n'entraîne donc pas forcément un plateau ni un extremum.

**Méthode.** Pour étudier le signe de $f'$ :
1. factoriser $f'(x)$ au maximum (facteur commun, trinôme, identité remarquable) ;
2. étudier le signe de chaque facteur ;
3. dresser le tableau de signes de $f'$ ;
4. en déduire les intervalles de croissance et de décroissance.

> **Erreur classique.** Écrire « $f'(x) \ge 0$ donc $f$ est croissante » sans préciser l'intervalle, ou conclure à la croissance sur $]-\infty\,;\,0[ \cup ]0\,;\,+\infty[$ à partir du seul signe de $f'$ sur chaque morceau.`,
      },
      {
        title: "2. Extremums locaux et globaux",
        body: r`**Définitions.** Soit $f$ définie sur un intervalle $I$ et $a \in I$.
- $f(a)$ est un **maximum local** de $f$ en $a$ s'il existe un intervalle ouvert $J$ contenant $a$ tel que $f(x) \le f(a)$ pour tout $x \in J \cap I$. On dit alors que $a$ est un point de maximum local.
- $f(a)$ est un **minimum local** en $a$ si $f(x) \ge f(a)$ pour tout $x$ de $J \cap I$.
- $f(a)$ est un **maximum global** de $f$ sur $I$ si $f(x) \le f(a)$ pour tout $x \in I$ ; **minimum global** si $f(x) \ge f(a)$ pour tout $x \in I$.

Un extremum est **local** s'il est le plus grand (ou plus petit) au voisinage de $a$ ; il est **global** s'il l'est sur tout $I$. Un extremum global est un extremum local lorsque $a$ est intérieur à $I$, mais la réciproque est fausse. Un extremum est une **valeur** de $f$ ; on dit que l'extremum est atteint en $x = a$.

**Théorème (condition nécessaire).** Si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors $f'(a) = 0$.

**Démonstration.** Supposons que $f$ admet un maximum local en $a$. Pour $h > 0$ assez petit, $f(a+h) \le f(a)$, donc $\frac{f(a+h)-f(a)}{h} \le 0$ ; en passant à la limite quand $h \to 0^+$, $f'(a) \le 0$. Pour $h < 0$ assez petit, $f(a+h) \le f(a)$ et $h < 0$, donc le quotient est cette fois $\ge 0$ ; en passant à la limite quand $h \to 0^-$, $f'(a) \ge 0$. Ainsi $f'(a) = 0$. Le cas d'un minimum est analogue (les inégalités sont renversées).

**Théorème (condition suffisante).** Si $f$ est dérivable sur un intervalle ouvert contenant $a$, si $f'(a) = 0$ et si $f'$ **change de signe** en $a$, alors $f$ admet un extremum local en $a$ :
- $f'$ passe de $+$ à $-$ : maximum local ;
- $f'$ passe de $-$ à $+$ : minimum local.

**La condition nécessaire n'est pas suffisante.** Pour $f(x) = x^3$, $f'(x) = 3x^2$ et $f'(0) = 0$, mais $f' \ge 0$ des deux côtés de $0$ : $f$ est strictement croissante et n'admet pas d'extremum en $0$. De même, la condition « $f'(a) = 0$ » n'est pas nécessaire pour un extremum situé au **bord** de l'intervalle : $f(x) = x$ sur $[0\,;\,1]$ atteint son minimum $0$ en $x = 0$ alors que $f'(0) = 1 \ne 0$. Enfin, un extremum peut exister sans dérivabilité : $f(x) = |x|$ a un minimum global $0$ en $x = 0$ où $f$ n'est pas dérivable.

**Exemple.** $f(x) = x^3 - 3x$ sur $\mathbb{R}$. $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$ : positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,1[$, positif sur $]1\,;\,+\infty[$. Donc $f$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$, croît sur $[1\,;\,+\infty[$. En $-1$, $f'$ passe de $+$ à $-$ : maximum local $f(-1) = 2$. En $1$, $f'$ passe de $-$ à $+$ : minimum local $f(1) = -2$. Sur $\mathbb{R}$, $f$ n'a ni maximum ni minimum global (elle tend vers $\pm\infty$). Sur $[-2\,;\,2]$ en revanche : $f(-2) = -2$, $f(2) = 2$, donc le maximum global sur $[-2\,;\,2]$ est $2$ (en $-1$) et le minimum global est $-2$ (atteint en $1$ et en $-2$).

> **Rédaction attendue.** On n'écrit pas « $f$ a un maximum en $f' = 0$ ». On écrit : « $f'$ s'annule en $a$ en changeant de signe ($+$ puis $-$), donc $f$ admet un maximum local en $a$, égal à $f(a) = \ldots$ ».`,
      },
      {
        title: "3. Méthode d'étude d'une fonction et tableau de variations",
        body: r`**Les six étapes d'une étude complète.**
1. Déterminer l'**ensemble de définition** $D_f$ de $f$ (dénominateur non nul, expression sous une racine positive ou nulle).
2. Déterminer l'**ensemble de dérivabilité** et calculer $f'(x)$.
3. **Factoriser** $f'(x)$ et étudier son signe (tableau de signes au brouillon).
4. Calculer les **valeurs remarquables** de $f$ : aux points où $f'$ s'annule, aux bornes de $D_f$ si elles sont finies.
5. Déterminer le comportement aux **bornes** de $D_f$ (limites).
6. Dresser le **tableau de variations**, puis conclure selon la question posée.

**Comment décrire un tableau de variations en texte.** On lit le tableau ligne par ligne :
- la ligne des $x$ énumère, de gauche à droite, les bornes et les valeurs où $f'$ s'annule ou change de signe ;
- la ligne « signe de $f'(x)$ » donne le signe sur chaque intervalle et $0$ aux points d'annulation ;
- la ligne « variations de $f$ » indique « croît » ou « décroît » avec, aux extrémités de chaque flèche, la valeur de $f$ (ou la limite).

**Exemple entièrement rédigé.** Étudier $f(x) = -x^3 + 3x^2 + 1$ sur $\mathbb{R}$.
- $f$ est un polynôme, donc définie et dérivable sur $\mathbb{R}$.
- $f'(x) = -3x^2 + 6x = -3x(x-2) = 3x(2-x)$.
- Signe : $f'(x)$ est du signe de $3x(2-x)$, c'est-à-dire négatif sur $]-\infty\,;\,0[$, positif sur $]0\,;\,2[$, négatif sur $]2\,;\,+\infty[$ (trinôme de coefficient dominant $-3 < 0$).
- Valeurs : $f(0) = 1$ et $f(2) = -8 + 12 + 1 = 5$.
- Aux bornes : $\lim_{x \to -\infty} f(x) = +\infty$ (le terme $-x^3$ tend vers $+\infty$) et $\lim_{x \to +\infty} f(x) = -\infty$.

Tableau de variations (décrit ligne par ligne) :
- ligne des $x$ : $-\infty$, puis $0$, puis $2$, puis $+\infty$ ;
- signe de $f'(x)$ : $-$ sur $]-\infty\,;\,0[$, $0$ en $0$, $+$ sur $]0\,;\,2[$, $0$ en $2$, $-$ sur $]2\,;\,+\infty[$ ;
- variations de $f$ : $f$ décroît de $+\infty$ jusqu'à $f(0) = 1$, croît de $1$ à $f(2) = 5$, puis décroît de $5$ à $-\infty$.

**Lecture du tableau.** $f$ admet un minimum local $1$ en $0$ et un maximum local $5$ en $2$. L'équation $f(x) = 3$ admet exactement trois solutions sur $\mathbb{R}$ (une dans chacun des intervalles $]-\infty\,;\,0[$, $]0\,;\,2[$, $]2\,;\,+\infty[$), car $3$ est compris entre les valeurs extremales $1$ et $5$ et que $f$ est strictement monotone sur chacun des trois intervalles.

> **Rigueur.** Les flèches du tableau résument le **sens de variation** ; elles ne remplacent pas la justification du signe de $f'(x)$, qui doit figurer dans la copie. Une copie sans tableau de signes de $f'$ perd des points même si le tableau de variations final est juste.`,
      },
      {
        title: "4. Fonctions rationnelles",
        body: r`Une **fonction rationnelle** est le quotient de deux polynômes : $f(x) = \frac{P(x)}{Q(x)}$. Son ensemble de définition est $\mathbb{R}$ privé des racines de $Q$. Sa dérivée s'obtient par la règle du quotient ; comme le dénominateur de $f'$ est $Q(x)^2 > 0$, **le signe de $f'$ est celui de son numérateur**.

**Exemple 1 (étude complète).** $f(x) = \frac{x^2+3}{x}$, définie sur $\mathbb{R} \setminus \{0\}$.
- Pour tout $x \ne 0$ : $f'(x) = \frac{2x \times x - (x^2+3) \times 1}{x^2} = \frac{x^2-3}{x^2}$.
- Le dénominateur $x^2$ est strictement positif ; $x^2 - 3 = (x-\sqrt3)(x+\sqrt3)$ est positif à l'extérieur des racines et négatif entre elles.
- Valeurs : $f(-\sqrt3) = \frac{3+3}{-\sqrt3} = -\frac{6}{\sqrt3} = -2\sqrt3$, et $f(\sqrt3) = \frac{6}{\sqrt3} = 2\sqrt3$.
- Comportement : écrivons $f(x) = x + \frac3x$. Alors $\lim_{x \to -\infty} f(x) = -\infty$, $\lim_{x \to +\infty} f(x) = +\infty$, $\lim_{x \to 0^-} f(x) = -\infty$ et $\lim_{x \to 0^+} f(x) = +\infty$.

Tableau de variations (décrit ligne par ligne) :
- ligne des $x$ : $-\infty$, puis $-\sqrt3$, puis $0$ (valeur interdite), puis $\sqrt3$, puis $+\infty$ ;
- signe de $f'(x)$ : $+$ sur $]-\infty\,;\,-\sqrt3[$, $0$ en $-\sqrt3$, $-$ sur $]-\sqrt3\,;\,0[$, double barre en $0$, $-$ sur $]0\,;\,\sqrt3[$, $0$ en $\sqrt3$, $+$ sur $]\sqrt3\,;\,+\infty[$ ;
- variations de $f$ : croît de $-\infty$ à $f(-\sqrt3) = -2\sqrt3$, décroît de $-2\sqrt3$ à $-\infty$ (quand $x \to 0^-$) ; pause à la double barre ; $f$ repart de $+\infty$ (quand $x \to 0^+$), décroît jusqu'à $f(\sqrt3) = 2\sqrt3$, puis croît jusqu'à $+\infty$.

**Asymptotes.** La droite $x = 0$ (axe des ordonnées) est une **asymptote verticale** : $f(x) \to \pm\infty$ quand $x \to 0$. D'autre part, $f(x) - x = \frac3x \to 0$ quand $x \to \pm\infty$ : la droite $y = x$ est une **asymptote oblique** à la courbe en $+\infty$ et en $-\infty$. La position relative est donnée par le signe de $\frac3x$ : la courbe est au-dessus de l'asymptote pour $x > 0$, au-dessous pour $x < 0$.

**Exemple 2 (fonction homographique).** $f(x) = \frac{2x+1}{x-1}$ sur $\mathbb{R} \setminus \{1\}$. On vérifie que $f(x) = 2 + \frac{3}{x-1}$, d'où $f'(x) = -\frac{3}{(x-1)^2} < 0$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,1[$ et strictement décroissante sur $]1\,;\,+\infty[$. Aux bornes : $\lim_{x \to -\infty} f(x) = 2$, $\lim_{x \to 1^-} f(x) = -\infty$, $\lim_{x \to 1^+} f(x) = +\infty$, $\lim_{x \to +\infty} f(x) = 2$. La courbe est une hyperbole d'asymptotes $x = 1$ (verticale) et $y = 2$ (horizontale). Attention : $f$ n'est **pas** décroissante sur $\mathbb{R} \setminus \{1\}$.

> **Piège.** Ne jamais « simplifier » $f'(x)$ par un facteur qui s'annule (par exemple $x$ dans $\frac{x^2-3}{x^2}$) sans conserver la valeur interdite. De même, une asymptote verticale en $x = 0$ se signale par une double barre dans le tableau, jamais par une flèche qui traverse.`,
      },
      {
        title: "5. Fonctions comportant une racine carrée",
        body: r`Pour une fonction de la forme $f(x) = \sqrt{u(x)}$, l'ensemble de définition est donné par $u(x) \ge 0$. Là où $u(x) > 0$, $f$ est dérivable et
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}}.$$
Aux points où $u$ s'annule, $f$ peut ne pas être dérivable (tangente verticale) : on étudie la dérivabilité séparément, ou on admet que $f$ reste continue et on travaille sur l'intervalle ouvert.

**Exemple 1 (racine et trinôme).** $f(x) = \sqrt{x^2+1}$ sur $\mathbb{R}$. Ici $u(x) = x^2+1 \ge 1 > 0$, donc $f$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$
Le dénominateur est strictement positif, donc $f'(x)$ a le signe de $x$. Ainsi $f$ est strictement décroissante sur $]-\infty\,;\,0]$, strictement croissante sur $[0\,;\,+\infty[$, et admet un minimum global $f(0) = 1$ en $0$. Aux bornes, $\sqrt{x^2+1} \to +\infty$ quand $x \to \pm\infty$ (car $x^2+1 \ge x^2$). La fonction est paire : $f(-x) = f(x)$, ce qui est cohérent avec la symétrie du tableau.

**Exemple 2 (produit racine et polynôme).** $f(x) = (x+1)\sqrt x$ sur $[0\,;\,+\infty[$. Pour $x > 0$, $f$ est dérivable et, avec $u = x+1$, $v = \sqrt x$ :
$$f'(x) = 1 \times \sqrt x + (x+1) \times \frac{1}{2\sqrt x} = \frac{2x + x + 1}{2\sqrt x} = \frac{3x+1}{2\sqrt x}.$$
Pour $x > 0$, $3x+1 > 0$ et $2\sqrt x > 0$, donc $f'(x) > 0$. $f$ est continue sur $[0\,;\,+\infty[$ (comme produit de fonctions continues, et $\sqrt x$ est continue sur $[0\,;\,+\infty[$) et strictement croissante sur $]0\,;\,+\infty[$, donc strictement croissante sur $[0\,;\,+\infty[$. En $0$, le taux d'accroissement vaut $\frac{(h+1)\sqrt h - 0}{h} = \frac{h+1}{\sqrt h} \to +\infty$ quand $h \to 0^+$ : $f$ n'est **pas dérivable en $0$**, sa courbe y admet une tangente verticale. La formule $\frac{u'}{2\sqrt u}$ ne s'applique qu'en les points où $u > 0$.

**Exemple 3 (racine d'une composée affine).** $f(x) = \sqrt{3-2x}$ est définie sur $\left]-\infty\,;\,\frac32\right]$. Pour $x < \frac32$, $u = 3-2x > 0$, $u' = -2$, donc
$$f'(x) = \frac{-2}{2\sqrt{3-2x}} = -\frac{1}{\sqrt{3-2x}} < 0.$$
$f$ est strictement décroissante sur $\left]-\infty\,;\,\frac32\right]$ (elle est continue en $\frac32$ et dérivable sur $]-\infty\,;\,\frac32[$). En $\frac32$, la tangente est verticale.

> **Réflexe.** Pour $\sqrt{u}$, commence toujours par résoudre $u(x) \ge 0$ (domaine de définition), puis $u(x) > 0$ (domaine de dérivabilité de la formule). Ici encore, l'ensemble de dérivabilité peut être strictement plus petit que l'ensemble de définition.`,
      },
      {
        title: "6. Résolution d'équations et d'inéquations grâce aux variations",
        body: r`Le tableau de variations est un outil de **dénombrement** et de **localisation** des solutions.

**Théorème des valeurs intermédiaires (TVI, admis en Première).** Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x) = k$ admet au moins une solution dans $[a\,;\,b]$.

**Corollaire (cas strictement monotone).** Si $f$ est continue et **strictement monotone** sur $[a\,;\,b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique** solution dans $[a\,;\,b]$.

*Interprétation graphique* : la droite horizontale $y = k$ coupe la courbe exactement une fois sur la portion considérée. Les fonctions polynômes, rationnelles et les racines carrées sont continues sur leur ensemble de définition : c'est ce que l'on invoque dans la rédaction.

**Exemple 1 (équation $f(x) = 0$, existence et encadrement).** Soit $f(x) = x^3 + x - 3$. Alors $f'(x) = 3x^2 + 1 > 0$ pour tout $x \in \mathbb{R}$ : $f$ est strictement croissante sur $\mathbb{R}$. De plus $f(1) = 1 + 1 - 3 = -1 < 0$ et $f(2) = 8 + 2 - 3 = 7 > 0$. D'après le corollaire du TVI, l'équation $f(x) = 0$ admet une **unique** solution $\alpha$ sur $\mathbb{R}$, et $\alpha \in ]1\,;\,2[$.

Pour encadrer $\alpha$ plus finement, on calcule :
$$f(1{,}21) = 1{,}21^3 + 1{,}21 - 3 \approx -0{,}0184 < 0, \qquad f(1{,}22) = 1{,}22^3 + 1{,}22 - 3 \approx 0{,}0358 > 0.$$
Par stricte croissance, $f(x) < 0$ pour $x < \alpha$ et $f(x) > 0$ pour $x > \alpha$ ; comme $f(1{,}21) < 0 < f(1{,}22)$, on obtient
$$1{,}21 < \alpha < 1{,}22.$$

**Exemple 2 (nombre de solutions).** Soit $f(x) = x^3 - 3x - 1$ sur $\mathbb{R}$. $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$ : $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$, croissante sur $[1\,;\,+\infty[$. De plus $f(-1) = -1 + 3 - 1 = 1 > 0$ et $f(1) = 1 - 3 - 1 = -3 < 0$, avec $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Sur chacun des trois intervalles $]-\infty\,;\,-1]$, $[-1\,;\,1]$, $[1\,;\,+\infty[$, $f$ est continue, strictement monotone, et $0$ est compris entre les valeurs aux bornes : l'équation $f(x) = 0$ admet donc exactement **trois** solutions réelles, l'une dans $]-\infty\,;\,-1[$, l'une dans $]-1\,;\,1[$, l'une dans $]1\,;\,+\infty[$.

**Exemple 3 (inéquation).** Résoudre $x + \frac1x \le \frac52$ sur $]0\,;\,+\infty[$. Pour $x > 0$, tout est défini et l'inéquation équivaut à $2x^2 - 5x + 2 \le 0$ (on multiplie par $2x > 0$ sans changer le sens). Or $2x^2 - 5x + 2 = (2x-1)(x-2)$, négatif entre ses racines $\frac12$ et $2$. L'ensemble des solutions est donc $\left[\frac12\,;\,2\right]$.

> **Piège du TVI.** Sans l'hypothèse de **continuité** ou de **monotonie**, le TVI ne dit rien sur l'unicité. Sur $[-1\,;\,1]$, la fonction $x \mapsto x^2$ est continue mais pas monotone : l'équation $x^2 = \frac14$ admet deux solutions, pas une. Sur $[0\,;\,2]$, $x \mapsto \frac1x$ n'est pas continue : l'équation $\frac1x = 0$ n'a aucune solution.`,
      },
      {
        title: "7. Problèmes d'optimisation",
        body: r`De nombreux problèmes économiques, géométriques ou physiques reviennent à déterminer la **plus grande** ou la **plus petite** valeur possible d'une grandeur. La démarche est toujours la même :

1. **Choisir la variable** $x$ et exprimer la grandeur à optimiser $G(x)$ en fonction de $x$.
2. **Déterminer l'intervalle** $I$ des valeurs possibles de $x$ (longueurs positives, contraintes géométriques).
3. **Calculer $G'(x)$**, étudier son signe et dresser le tableau de variations sur $I$.
4. **Conclure** : si $G'$ s'annule en changeant de signe en $x_0 \in I$, la valeur optimale est $G(x_0)$.
5. **Vérifier** que $x_0 \in I$ et répondre à la question posée (valeur de $x_0$, valeur de $G$, unités).

**Exemple 1 (volume d'une boîte).** On fabrique une boîte à base carrée de côté $x$ (en cm) et de hauteur $h$ (en cm), de volume $32\text{ cm}^3$. Quelle valeur de $x$ minimise la surface totale $S$ ?
- Contrainte : $x^2 h = 32$, donc $h = \frac{32}{x^2}$ avec $x > 0$.
- Surface totale : $S(x) = x^2 + 4xh = x^2 + 4x \times \frac{32}{x^2} = x^2 + \frac{128}{x}$, pour $x \in ]0\,;\,+\infty[$.
- Dérivée : $S'(x) = 2x - \frac{128}{x^2} = \frac{2x^3 - 128}{x^2} = \frac{2(x^3 - 64)}{x^2} = \frac{2(x-4)(x^2+4x+16)}{x^2}$.
- Sur $]0\,;\,+\infty[$, le facteur $x^2+4x+16$ est strictement positif (son discriminant vaut $16 - 64 = -48 < 0$) et $x^2 > 0$. Donc $S'(x)$ a le signe de $x - 4$ : négatif sur $]0\,;\,4[$, positif sur $]4\,;\,+\infty[$.
- $S$ décroît sur $]0\,;\,4]$ puis croît sur $[4\,;\,+\infty[$ : $S$ admet un minimum en $x = 4$, égal à $S(4) = 16 + \frac{128}{4} = 16 + 32 = 48\text{ cm}^2$.

La boîte optimale a $x = 4\text{ cm}$ et $h = \frac{32}{16} = 2\text{ cm}$ ; sa surface totale est $48\text{ cm}^2$.

**Exemple 2 (aire d'un enclos).** Un enclos rectangulaire est adossé à un mur ; on dispose de $20$ m de grillage pour les trois autres côtés. On note $x$ la largeur (côté perpendiculaire au mur), donc la longueur vaut $20 - 2x$. L'aire est
$$A(x) = x(20 - 2x), \qquad x \in ]0\,;\,10[.$$
$A'(x) = 20 - 4x$, qui s'annule en $x = 5$ en passant de $+$ à $-$ : $A$ est maximale pour $x = 5$ m, la longueur vaut alors $10$ m et l'aire maximale est $A(5) = 50\text{ m}^2$.

> **Erreurs fréquentes en optimisation.** Oublier l'intervalle de validité de $x$ ; confondre la valeur de $x$ qui optimise avec la valeur optimale de la grandeur ; optimiser une quantité dont la dérivée ne change pas de signe sur $I$ (dans ce cas l'optimum est à une borne de $I$, pas en un point où $G' = 0$).`,
      },
      {
        title: "8. Encadrements, inégalités et étude du signe",
        body: r`Un tableau de variations donne immédiatement des **encadrements** : si $m$ est le minimum de $f$ sur $I$ et $M$ son maximum, alors $m \le f(x) \le M$ pour tout $x \in I$. Inversement, pour démontrer une inégalité $f(x) \ge g(x)$ sur $I$, on étudie la fonction différence $h = f - g$ et on montre que son minimum sur $I$ est positif ou nul.

**Exemple 1 (inégalité classique).** Montrer que pour tout $x > 0$, $x + \frac1x \ge 2$. Soit $f(x) = x + \frac1x$ sur $]0\,;\,+\infty[$. Alors
$$f'(x) = 1 - \frac1{x^2} = \frac{x^2-1}{x^2} = \frac{(x-1)(x+1)}{x^2}.$$
Sur $]0\,;\,+\infty[$, $x+1 > 0$ et $x^2 > 0$, donc $f'(x)$ a le signe de $x - 1$ : négatif sur $]0\,;\,1[$, positif sur $]1\,;\,+\infty[$. Ainsi $f$ décroît sur $]0\,;\,1]$ et croît sur $[1\,;\,+\infty[$, d'où $f(x) \ge f(1) = 2$ pour tout $x > 0$, avec égalité si et seulement si $x = 1$. On en déduit aussi, pour tout $x > 0$, $2\sqrt x \le x + 1$ : c'est la même inégalité appliquée à $\sqrt x$, ou directement en posant $t = \sqrt x$.

**Exemple 2 (encadrement global).** Déterminer un encadrement de $f(x) = \frac{x}{x^2+1}$ sur $\mathbb{R}$. La fonction est définie et dérivable sur $\mathbb{R}$ car $x^2+1 \ge 1 > 0$, et
$$f'(x) = \frac{(x^2+1) - x(2x)}{(x^2+1)^2} = \frac{1-x^2}{(x^2+1)^2}.$$
Le dénominateur est positif ; $1 - x^2$ est négatif sur $]-\infty\,;\,-1[$, positif sur $]-1\,;\,1[$, négatif sur $]1\,;\,+\infty[$. Donc $f$ est décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,1]$, décroissante sur $[1\,;\,+\infty[$. De plus
$$f(-1) = -\frac12, \qquad f(1) = \frac12, \qquad \lim_{x \to \pm\infty} f(x) = 0.$$
Tableau de variations (décrit ligne par ligne) :
- ligne des $x$ : $-\infty$, puis $-1$, puis $1$, puis $+\infty$ ;
- signe de $f'(x)$ : $-$ sur $]-\infty\,;\,-1[$, $0$ en $-1$, $+$ sur $]-1\,;\,1[$, $0$ en $1$, $-$ sur $]1\,;\,+\infty[$ ;
- variations de $f$ : décroît de $0$ (limite en $-\infty$) à $f(-1) = -\frac12$, croît de $-\frac12$ à $f(1) = \frac12$, puis décroît de $\frac12$ à $0$ (limite en $+\infty$).

On lit : pour tout réel $x$, $-\frac12 \le \frac{x}{x^2+1} \le \frac12$, avec égalité respectivement en $x = -1$ et $x = 1$. De façon équivalente, $|x| \le \frac{x^2+1}{2}$ pour tout réel $x$.

**Exemple 3 (majoration d'une variation).** Pour tous $x, y \in [1\,;\,2]$ :
$$|x^2 - y^2| = |x-y|\,(x+y) \le 4\,|x-y|,$$
car $1 \le x \le 2$ et $1 \le y \le 2$ donnent $x + y \le 4$. Ce type d'inégalité (dite de Lipschitz) est un outil puissant : il majore la variation de $f$ par celle de la variable. On la retrouve dans l'approfondissement pour $\sqrt x$.

**Signe d'une fonction via ses variations.** Si le minimum de $f$ sur $I$ est strictement positif, alors $f(x) > 0$ sur $I$. Si $f$ est monotone et change de signe, elle s'annule une seule fois : on peut alors dresser le tableau de signes à partir des variations. Exemple : $f(x) = x + \frac1x - 2 = \frac{(x-1)^2}{x}$ sur $]0\,;\,+\infty[$ est positif ou nul, nul seulement en $1$.

> **Conseil.** Pour démontrer une inégalité, pense à isoler $f(x) - g(x)$, à calculer sa dérivée, à dresser le tableau de variations de la différence et à conclure par « le minimum vaut $0$, donc … ». Cette méthode est plus sûre que les manipulations d'inégalités terme à terme, souvent fausses quand on ajoute ou multiplie des inégalités.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre $f' \ge 0$ et $f' > 0$.** $f' \ge 0$ donne la croissance ; pour la stricte croissance il faut que $f'$ ne s'annule qu'en des points isolés. $x \mapsto x^3$ est strictement croissante bien que $f'(0) = 0$.
- **Croire que $f'(a) = 0$ entraîne un extremum.** C'est faux ($x^3$ en $0$). Il faut que $f'$ **change de signe** en $a$.
- **Chercher un extremum forcément là où $f' = 0$.** Sur un intervalle fermé, un extremum global peut être atteint à une borne où $f' \ne 0$ ; et $|x|$ a un minimum en $0$ sans être dérivable.
- **Conclure à la monotonie sur une réunion d'intervalles.** $f(x) = \frac1x$ est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ mais pas sur $\mathbb{R}^*$.
- **Tracer une flèche qui traverse une valeur interdite.** Dans le tableau de variations, une asymptote verticale $x = a$ se marque par une double barre et deux flèches distinctes de part et d'autre.
- **Oublier de préciser l'ensemble de définition ou de dérivabilité.** Avant tout calcul de dérivée, on résout $Q(x) \ne 0$ ou $u(x) \ge 0$.
- **Se tromper dans le signe de $f'$ pour un quotient.** Le dénominateur est un carré, donc positif : seul le numérateur compte. Encore faut-il l'avoir réduit et factorisé correctement.
- **Appliquer le TVI sans continuité ni monotonie.** Sans monotonie, on obtient au mieux l'existence d'une solution, jamais l'unicité. Sur un intervalle non continu, le théorème ne s'applique pas.
- **Oublier des solutions d'une équation ou d'une inéquation.** Pour $f(x) = k$, on compte les solutions sur **chaque** intervalle de monotonie ; pour une inéquation, on pense à l'ensemble de définition et aux valeurs interdites.
- **Confondre $x$ optimal et valeur optimale.** « Le volume est maximal pour $x = 4$ » et « le volume maximal vaut $48$ » sont deux affirmations différentes : la question posée détermine ce qu'il faut donner.
- **Ne pas vérifier que le point critique appartient à l'intervalle.** Une dérivée qui s'annule en $x = -3$ n'a aucun intérêt pour une grandeur géométrique $x > 0$.
- **Écrire une inéquation en multipliant par une quantité de signe inconnu.** Pour $x + \frac1x \le \frac52$, on a le droit de multiplier par $x > 0$ ; sans cette hypothèse, le sens pourrait changer.

> **Réflexe final.** Relis ton tableau de variations en vérifiant trois cohérences : les valeurs aux points d'annulation de $f'$ sont-elles calculées ? Les flèches sont-elles compatibles avec le signe de $f'$ ? Les limites aux bornes sont-elles cohérentes avec la parité éventuelle ou les asymptotes ?`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous poursuivent le cours vers la Terminale et les concours. Ils ne sont pas exigibles dans tous les devoirs de Première, mais les grands lycées les proposent souvent en fin de DS ou en interrogation de synthèse.

**A. Le théorème des valeurs intermédiaires (TVI) en entier (hors programme, ouverture).** Soit $f$ continue sur $[a\,;\,b]$. Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a\,;\,b]$ tel que $f(c) = k$.
- *Corollaire.* Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, la solution $c$ est unique. Si de plus $f(a)$ et $f(b)$ sont de signes contraires, l'équation $f(x) = 0$ admet une unique solution dans $]a\,;\,b[$.
- *Méthode de dichotomie.* Pour encadrer la solution $\alpha$ de $f(x) = 0$ dans $[a\,;\,b]$ : on calcule $f(m)$ au milieu $m = \frac{a+b}{2}$ ; si $f(a)$ et $f(m)$ sont de signes contraires, $\alpha \in ]a\,;\,m[$, sinon $\alpha \in ]m\,;\,b[$. Chaque étape divise la largeur de l'encadrement par $2$. Pour $f(x) = x^3 + x - 3$ sur $[1\,;\,2]$, on a $f(1{,}5) = 3{,}375 + 1{,}5 - 3 = 1{,}875 > 0$, donc $\alpha \in ]1\,;\,1{,}5[$ ; puis $f(1{,}25) = 1{,}953125 + 1{,}25 - 3 = 0{,}203125 > 0$, donc $\alpha \in ]1\,;\,1{,}25[$ ; puis $f(1{,}125) = 1{,}423828125 + 1{,}125 - 3 \approx -0{,}451 < 0$, donc $\alpha \in ]1{,}125\,;\,1{,}25[$. En $10$ étapes, on obtient un encadrement de largeur inférieure à $10^{-3}$.

**B. Le théorème des accroissements finis (TAF), et pourquoi $f' \ge 0$ donne la croissance.** *Énoncé (hors programme, démontré en Terminale à partir du TVI).* Si $f$ est continue sur $[a\,;\,b]$, dérivable sur $]a\,;\,b[$, alors il existe $c \in ]a\,;\,b[$ tel que
$$f(b) - f(a) = f'(c)\,(b - a).$$
*Application immédiate.* Si $f' \ge 0$ sur $I$, alors pour tous $a < b$ dans $I$, $f(b) - f(a) = f'(c)(b-a) \ge 0$, donc $f$ est croissante sur $I$. Si $f' \le 0$, elle est décroissante. Si $f' = 0$, elle est constante. On obtient ainsi la démonstration du théorème fondamental de la section 1. Si $f' > 0$ sauf en des points isolés, on applique le TAF sur tout sous-intervalle $[a\,;\,b]$ : le point $c$ peut être choisi hors des points d'annulation isolés, donc $f'(c) > 0$ et $f(b) > f(a)$.

**C. Convexité et inégalités de tangente (hors programme, en ouverture).** Une fonction $f$ deux fois dérivable sur $I$ est **convexe** sur $I$ si $f'' \ge 0$ sur $I$. Elle est alors située au-dessus de chacune de ses tangentes : pour tout $a \in I$,
$$f(x) \ge f(a) + f'(a)(x-a) \qquad \text{pour tout } x \in I.$$
*Démonstration dans le cas $f(x) = x^2$.* On développe :
$$x^2 - \big(a^2 + 2a(x-a)\big) = x^2 - 2ax + a^2 = (x-a)^2 \ge 0.$$
L'égalité n'a lieu qu'en $x = a$. On en déduit, pour tous réels $x, y$ et tout $t \in [0\,;\,1]$,
$$f\big(tx + (1-t)y\big) \le t\,f(x) + (1-t)f(y),$$
car $t x^2 + (1-t)y^2 - (tx+(1-t)y)^2 = t(1-t)(x-y)^2 \ge 0$. Pour $t = \frac12$ : $\left(\frac{x+y}{2}\right)^2 \le \frac{x^2+y^2}{2}$.
*Cas de $f(x) = \frac1x$ sur $]0\,;\,+\infty[$.* La fonction est convexe ($f''(x) = \frac{2}{x^3} > 0$) et, pour $a > 0$, $x > 0$ :
$$\frac1x - \left(\frac1a - \frac{x-a}{a^2}\right) = \frac1x - \frac{2a-x}{a^2} = \frac{(x-a)^2}{a^2 x} \ge 0.$$
La courbe est donc au-dessus de toutes ses tangentes sur $]0\,;\,+\infty[$, et l'on retrouve l'inégalité de convexité pour $t \in [0\,;\,1]$, $x, y > 0$ :
$$\frac{1}{t x + (1-t)y} \le \frac{t}{x} + \frac{1-t}{y}.$$
*Cas de $f(x) = \sqrt x$ sur $]0\,;\,+\infty[$.* $f'(x) = \frac{1}{2\sqrt x}$ est décroissante, $f''(x) = -\frac{1}{4x\sqrt x} < 0$ : la fonction racine est **concave**, donc située **au-dessous** de ses tangentes. En $a = 1$ : $\sqrt x \le 1 + \frac{x-1}{2} = \frac{x+1}{2}$ pour tout $x > 0$, soit $2\sqrt x \le x + 1$ (inégalité déjà rencontrée).

**D. Inégalité des accroissements finis (conséquence du TAF).** Si $f$ est dérivable sur $I$ et s'il existe $M \ge 0$ tel que $|f'(x)| \le M$ pour tout $x \in I$, alors pour tous $a, b \in I$ :
$$|f(b) - f(a)| \le M\,|b - a|.$$
*Démonstration.* Si $a = b$, l'inégalité est triviale. Sinon, le TAF donne $c$ entre $a$ et $b$ avec $f(b) - f(a) = f'(c)(b-a)$ ; en valeur absolue, $|f(b)-f(a)| = |f'(c)|\,|b-a| \le M|b-a|$.
*Exemple.* Pour $f(x) = \sqrt x$ sur $[1\,;\,+\infty[$, $f'(x) = \frac{1}{2\sqrt x} \le \frac12$, donc
$$|\sqrt b - \sqrt a| \le \frac12\,|b - a| \qquad \text{pour tous } a, b \ge 1.$$
*Application numérique.* $\sqrt{1{,}02} - 1 \le \frac12 \times 0{,}02 = 0{,}01$, ce qui justifie l'encadrement $\sqrt{1{,}02} \le 1{,}01$ obtenu par l'approximation affine.

**E. Limites aux bornes et asymptotes, dans le langage de Terminale.** Écrire $\lim_{x \to +\infty} f(x) = +\infty$ signifie :
$$\forall M > 0,\ \exists A > 0,\ \forall x,\ x \ge A \Rightarrow f(x) \ge M.$$
Une droite d'équation $y = ax + b$ est **asymptote** à $\mathcal{C}_f$ en $+\infty$ si $\lim_{x \to +\infty} \big(f(x) - (ax+b)\big) = 0$. Pour une fonction rationnelle $f = \frac{P}{Q}$, on effectue la division euclidienne de $P$ par $Q$ pour faire apparaître la partie polynôme (asymptote) et le reste. *Exemple.* $f(x) = \frac{x^2+3}{x} = x + \frac3x$ : l'asymptote oblique en $\pm\infty$ est $y = x$, et $f(x) - x = \frac3x$ a le signe de $x$. *Exemple.* $f(x) = \frac{2x+1}{x-1} = 2 + \frac{3}{x-1}$ : asymptote horizontale $y = 2$ en $\pm\infty$, asymptote verticale $x = 1$.

**F. Étude d'une fonction avec paramètre (type LLG).** Soit $f_m(x) = x^3 - 3mx + 1$ où $m$ est un réel fixé. Alors $f_m'(x) = 3(x^2 - m)$.
- Si $m < 0$, $f_m'(x) > 0$ partout : $f_m$ est strictement croissante sur $\mathbb{R}$.
- Si $m = 0$, $f_0'(x) = 3x^2 \ge 0$, nulle seulement en $0$ : $f_0$ est strictement croissante sur $\mathbb{R}$.
- Si $m > 0$, $f_m'(x) = 3(x-\sqrt m)(x+\sqrt m)$ change de signe en $\pm\sqrt m$ : $f_m$ admet un maximum local en $-\sqrt m$, de valeur $f_m(-\sqrt m) = 2m\sqrt m + 1$, et un minimum local en $\sqrt m$, de valeur $f_m(\sqrt m) = -2m\sqrt m + 1$.

Cet exercice montre comment la discussion du **signe d'un paramètre** (ici $m$) conditionne la forme du tableau de variations. C'est un grand classique des devoirs des grands lycées.

> **Conseil de travail niveau LLG.** Refais sans regarder les démonstrations de la section 1 (via le TAF), de l'inégalité des accroissements finis et des inégalités de convexité. Sache aussi énoncer précisément les hypothèses du TVI et du corollaire « strictement monotone » : c'est souvent la première question, et elle vaut des points faciles.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Signe de la dérivée et variations.** Sur un intervalle $I$ :
- $f' \ge 0$ sur $I$ $\Rightarrow$ $f$ croissante sur $I$ ; $f' \le 0$ $\Rightarrow$ $f$ décroissante ; $f' = 0$ $\Rightarrow$ $f$ constante.
- $f' > 0$ sur $I$ (ou $f' \ge 0$ avec annulations isolées) $\Rightarrow$ $f$ strictement croissante.
- $f$ dérivable et croissante sur $I$ $\Rightarrow$ $f' \ge 0$ sur $I$.
- En route : on étudie le signe de $f'$ **intervalle par intervalle**, jamais sur une réunion qui enjambe une valeur interdite.

**Extremums.**
- Maximum local en $a$ : $f(x) \le f(a)$ au voisinage de $a$ ; minimum local : $f(x) \ge f(a)$ au voisinage de $a$.
- Global sur $I$ : inégalité pour tout $x \in I$.
- Si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ a un extremum local en $a$, alors $f'(a) = 0$ (condition nécessaire, non suffisante : $x^3$ en $0$).
- Si $f'(a) = 0$ et si $f'$ change de signe en $a$ : extremum local ($+$ puis $-$ : maximum ; $-$ puis $+$ : minimum).
- Un extremum sur un intervalle fermé peut être atteint à une borne, où $f'$ n'est pas forcément nulle.

**Étude d'une fonction : les 6 étapes.**
1. Ensemble de définition.
2. Ensemble de dérivabilité et calcul de $f'(x)$.
3. Factorisation et signe de $f'(x)$.
4. Valeurs remarquables $f(a)$ aux points où $f'$ s'annule.
5. Limites aux bornes.
6. Tableau de variations (ligne des $x$, signe de $f'$, variations de $f$) puis conclusion.

**Fonctions usuelles.**
- Fonction rationnelle $f = \frac PQ$ : définie là où $Q \ne 0$ ; $f' = \frac{P'Q - PQ'}{Q^2}$, le signe de $f'$ est celui du numérateur.
- $\left(\sqrt u\right)' = \frac{u'}{2\sqrt u}$ pour $u > 0$ ; $f = \sqrt u$ est définie là où $u \ge 0$.
- $\left(\frac1x\right)' = -\frac1{x^2}$ ; $\left(x + \frac1x\right)' = 1 - \frac1{x^2} = \frac{(x-1)(x+1)}{x^2}$.
- $\left(\frac{x}{x^2+1}\right)' = \frac{1-x^2}{(x^2+1)^2}$ ; $\left(\frac{x^2+3}{x}\right)' = \frac{x^2-3}{x^2}$.

**TVI et équations.**
- TVI : $f$ continue sur $[a\,;\,b]$, $k$ entre $f(a)$ et $f(b)$ $\Rightarrow$ il existe $c \in [a\,;\,b]$ tel que $f(c) = k$.
- Corollaire : si de plus $f$ est strictement monotone sur $[a\,;\,b]$, la solution $c$ est unique.
- Pour $f(x) = k$ : une solution par intervalle de stricte monotonie où $k$ est compris entre les valeurs aux bornes.
- Encadrement : si $f(a) < 0 < f(b)$ et $f$ strictement croissante, la solution de $f(x) = 0$ est dans $]a\,;\,b[$.

**Optimisation.**
- Variable $x$, intervalle $I$, grandeur $G(x)$, dérivée $G'(x)$, signe, tableau, conclusion $G(x_0)$, vérification de $x_0 \in I$ et des unités.
- Si $G'$ ne s'annule pas sur $I$, l'optimum est à une borne de $I$.

**Encadrements et inégalités.**
- Pour montrer $f(x) \ge g(x)$ sur $I$ : étudier $h = f - g$ et montrer que $\min_I h \ge 0$.
- $x + \frac1x \ge 2$ pour $x > 0$, égalité en $x = 1$ ; $2\sqrt x \le x + 1$ pour $x \ge 0$.
- $-\frac12 \le \frac{x}{x^2+1} \le \frac12$ pour tout $x \in \mathbb{R}$, égalités en $x = \mp 1$.
- (Ouverture) $f$ convexe $\Rightarrow$ $f(x) \ge f(a) + f'(a)(x-a)$ ; pour $x^2$ : $x^2 \ge 2ax - a^2$.
- (Ouverture) $|f'(x)| \le M$ sur $I$ $\Rightarrow$ $|f(b) - f(a)| \le M|b-a|$ ; pour $\sqrt x$ sur $[1\,;\,+\infty[$ : $|\sqrt b - \sqrt a| \le \frac12|b-a|$.

**Asymptotes.**
- Verticale $x = a$ si $f(x) \to \pm\infty$ quand $x \to a$.
- Horizontale $y = b$ si $f(x) \to b$ quand $x \to \pm\infty$.
- Oblique $y = ax + b$ en $+\infty$ si $f(x) - (ax+b) \to 0$ quand $x \to +\infty$.
- Pour $f(x) = x + \frac3x$ : asymptote oblique $y = x$ ; pour $\frac{2x+1}{x-1} = 2 + \frac{3}{x-1}$ : asymptotes $x = 1$ et $y = 2$.

**Erreurs interdites.**
- $f'(a) = 0$ n'implique pas un extremum ; $f'$ doit changer de signe.
- $f$ décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ n'implique pas $f$ décroissante sur $\mathbb{R}^*$.
- Le TVI exige la continuité ; l'unicité exige la stricte monotonie.
- Ne pas oublier de vérifier que le point critique appartient à l'intervalle d'étude.`,
      },
    ],
    methods: [
      {
        title: "Étudier les variations d'un polynôme",
        body: r`1. Justifier que $f$ est définie et dérivable sur $\mathbb{R}$ (polynôme).
2. Calculer $f'(x)$ puis la factoriser (facteur commun, identité, trinôme).
3. Étudier le signe de $f'(x)$ (signe de chaque facteur, règle du trinôme).
4. Calculer les valeurs de $f$ aux points où $f'$ s'annule et les limites aux bornes.
5. Décrire le tableau de variations ligne par ligne et conclure sur les extremums.

**Exemple.** Étudier $f(x) = x^3 - 3x^2 + 1$ sur $\mathbb{R}$.
$f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 6x = 3x(x-2)$. Le signe de $3x(x-2)$ est : $+$ sur $]-\infty\,;\,0[$, $-$ sur $]0\,;\,2[$, $+$ sur $]2\,;\,+\infty[$. Donc $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$, croissante sur $[2\,;\,+\infty[$. De plus $f(0) = 1$, $f(2) = 8 - 12 + 1 = -3$, $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.
- ligne des $x$ : $-\infty$, $0$, $2$, $+\infty$ ;
- signe de $f'(x)$ : $+$, $0$, $-$, $0$, $+$ ;
- variations : croît de $-\infty$ à $f(0) = 1$, décroît jusqu'à $f(2) = -3$, croît jusqu'à $+\infty$.

$f$ admet un maximum local $1$ en $0$ et un minimum local $-3$ en $2$.`,
      },
      {
        title: "Étudier les variations d'une fonction rationnelle",
        body: r`1. Déterminer l'ensemble de définition en résolvant $Q(x) \ne 0$.
2. Calculer $f'(x) = \frac{P'Q - PQ'}{Q^2}$ et réduire le numérateur $N(x)$.
3. Factoriser $N(x)$ et étudier son signe ; le dénominateur $Q^2$ est strictement positif là où $f$ est définie.
4. Calculer les valeurs de $f$ aux points où $N$ s'annule et les limites aux bornes et aux valeurs interdites.
5. Décrire le tableau de variations en séparant les intervalles par une double barre ; repérer les asymptotes.

**Exemple.** Étudier $f(x) = \frac{2x+1}{x-1}$ sur $\mathbb{R} \setminus \{1\}$.
On a $f'(x) = \frac{2(x-1) - (2x+1)}{(x-1)^2} = \frac{-3}{(x-1)^2} < 0$ pour tout $x \ne 1$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,1[$ et strictement décroissante sur $]1\,;\,+\infty[$. On vérifie que $f(x) = 2 + \frac{3}{x-1}$, d'où les limites : en $-\infty$, $f(x) \to 2$ ; en $1^-$, $f(x) \to -\infty$ ; en $1^+$, $f(x) \to +\infty$ ; en $+\infty$, $f(x) \to 2$.
- ligne des $x$ : $-\infty$, $1$ (valeur interdite), $+\infty$ ;
- signe de $f'(x)$ : $-$ sur chacun des deux intervalles, double barre en $1$ ;
- variations : sur $]-\infty\,;\,1[$, $f$ décroît de $2$ (limite) vers $-\infty$ ; sur $]1\,;\,+\infty[$, $f$ décroît de $+\infty$ vers $2$ (limite).

La courbe est une hyperbole d'asymptotes $x = 1$ et $y = 2$.`,
      },
      {
        title: "Étudier une fonction comportant une racine carrée",
        body: r`1. Résoudre $u(x) \ge 0$ pour obtenir l'ensemble de définition de $f(x) = \sqrt{u(x)}$.
2. Pour $u(x) > 0$, écrire $f'(x) = \frac{u'(x)}{2\sqrt{u(x)}}$.
3. Étudier le signe de $u'(x)$, le dénominateur étant strictement positif.
4. Calculer les valeurs de $f$ aux bornes et aux points où $u'$ s'annule ; préciser les limites.
5. Décrire le tableau de variations, en signalant la tangente verticale là où $u$ s'annule.

**Exemple.** Étudier $f(x) = \sqrt{x^2+1}$ sur $\mathbb{R}$.
Pour tout réel $x$, $x^2+1 \ge 1 > 0$, donc $f$ est définie et dérivable sur $\mathbb{R}$, et
$$f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$
Le dénominateur est strictement positif : $f'(x)$ a le signe de $x$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,0]$, strictement croissante sur $[0\,;\,+\infty[$. On a $f(0) = 1$ et $\lim_{x \to \pm\infty} \sqrt{x^2+1} = +\infty$.
- ligne des $x$ : $-\infty$, $0$, $+\infty$ ;
- signe de $f'(x)$ : $-$, $0$, $+$ ;
- variations : décroît de $+\infty$ à $f(0) = 1$, puis croît de $1$ à $+\infty$.

Le minimum global de $f$ sur $\mathbb{R}$ vaut $1$, atteint en $x = 0$.`,
      },
      {
        title: "Résoudre f(x) = k et encadrer une solution",
        body: r`1. Dresser le tableau de variations complet de $f$ sur son ensemble de définition (ou sur l'intervalle demandé).
2. Sur chaque intervalle où $f$ est continue et strictement monotone, comparer $k$ aux valeurs (ou limites) aux bornes.
3. Conclure, par le corollaire du TVI, au nombre de solutions et à leur localisation dans des intervalles disjoints.
4. Pour encadrer une solution $\alpha$ avec la précision demandée, calculer $f$ aux extrémités puis procéder par dichotomie, en utilisant la stricte monotonie pour traduire le signe de $f$.

**Exemple.** Montrer que l'équation $x^3 + x - 3 = 0$ admet une unique solution $\alpha$ sur $\mathbb{R}$, et montrer que $1{,}21 < \alpha < 1{,}22$.
$f(x) = x^3 + x - 3$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 + 1 > 0$ : $f$ est strictement croissante sur $\mathbb{R}$. De plus $f(1) = -1 < 0$ et $f(2) = 7 > 0$. D'après le corollaire du TVI, il existe une unique solution $\alpha \in ]1\,;\,2[$. On calcule
$$f(1{,}21) \approx -0{,}0184 < 0, \qquad f(1{,}22) \approx 0{,}0358 > 0.$$
Comme $f$ est strictement croissante et $f(\alpha) = 0$, on a $f(x) < 0$ pour $x < \alpha$ et $f(x) > 0$ pour $x > \alpha$. Les deux signes encadrent $0$, donc $\alpha \in ]1{,}21\,;\,1{,}22[$.`,
      },
      {
        title: "Résoudre une inéquation grâce aux variations",
        body: r`1. Regrouper tous les termes dans un même membre pour obtenir $f(x) \ge 0$ (ou $\le 0$).
2. Déterminer l'ensemble de définition et calculer $f'(x)$.
3. Dresser le tableau de variations de $f$ et repérer les valeurs où $f$ s'annule (souvent par factorisation ou résolution directe de $f(x) = 0$).
4. Lire le signe de $f$ sur chaque intervalle, en tenant compte des solutions exactes éventuelles, et conclure par une réunion d'intervalles.

**Exemple.** Résoudre $x + \frac1x \le \frac52$ sur $]0\,;\,+\infty[$.
Pour $x > 0$, l'inéquation équivaut à $x + \frac1x - \frac52 \le 0$, puis en multipliant par $2x > 0$ :
$$2x^2 - 5x + 2 \le 0 \iff (2x-1)(x-2) \le 0.$$
Le trinôme $2x^2 - 5x + 2$ est de coefficient dominant positif : il est négatif (ou nul) entre ses racines $\frac12$ et $2$. L'ensemble des solutions est donc $\left[\frac12\,;\,2\right]$.

*Contrôle par les variations.* Sur $]0\,;\,+\infty[$, $f(x) = x + \frac1x$ a pour dérivée $\frac{(x-1)(x+1)}{x^2}$, décroît sur $]0\,;\,1]$ de $+\infty$ à $2$, croît ensuite jusqu'à $+\infty$. La droite $y = \frac52$ coupe la courbe en deux points d'abscisses $\frac12$ et $2$, et $f(x) \le \frac52$ entre ces deux abscisses.`,
      },
      {
        title: "Résoudre un problème d'optimisation",
        body: r`1. Choisir la variable $x$, traduire les contraintes et déterminer l'intervalle $I$ des valeurs admissibles.
2. Exprimer la grandeur $G(x)$ à optimiser en fonction de la seule variable $x$.
3. Calculer $G'(x)$, factoriser, étudier son signe sur $I$ et dresser le tableau de variations.
4. Repérer le changement de signe de $G'$ : un $+$ puis $-$ donne un maximum, un $-$ puis $+$ donne un minimum ; vérifier que $x_0 \in I$.
5. Calculer la valeur optimale $G(x_0)$ et répondre par une phrase avec unités.

**Exemple.** Une boîte à base carrée de côté $x$ et de hauteur $h$ a un volume de $32\text{ cm}^3$. Minimiser sa surface totale $S(x) = x^2 + \frac{128}{x}$ pour $x > 0$.
On a $S'(x) = 2x - \frac{128}{x^2} = \frac{2(x^3-64)}{x^2} = \frac{2(x-4)(x^2+4x+16)}{x^2}$. Sur $]0\,;\,+\infty[$, $x^2+4x+16 > 0$ et $x^2 > 0$, donc $S'(x)$ a le signe de $x-4$ : $S$ décroît sur $]0\,;\,4]$, croît sur $[4\,;\,+\infty[$. Le minimum est atteint en $x = 4$, et
$$S(4) = 4^2 + \frac{128}{4} = 16 + 32 = 48\text{ cm}^2.$$
La hauteur correspondante est $h = \frac{32}{16} = 2\text{ cm}$.`,
      },
      {
        title: "Démontrer une inégalité par l'étude d'une fonction",
        body: r`1. Se ramener à une inégalité de la forme $h(x) \ge 0$ sur un intervalle $I$, en posant $h = f - g$.
2. Calculer $h'(x)$ et étudier son signe sur $I$ pour dresser le tableau de variations de $h$.
3. Déterminer le minimum de $h$ sur $I$ (souvent en un point où $h'$ s'annule en changeant de signe, ou à une borne).
4. Conclure : si $\min_I h \ge 0$, l'inégalité est démontrée ; préciser le cas d'égalité si la question le demande.
5. Contrôler l'égalité éventuelle et le domaine de validité.

**Exemple.** Montrer que pour tout $x > 0$, $2\sqrt x \le x + 1$.
Posons $h(x) = x + 1 - 2\sqrt x$ sur $]0\,;\,+\infty[$. Alors
$$h'(x) = 1 - \frac{2}{2\sqrt x} = 1 - \frac{1}{\sqrt x} = \frac{\sqrt x - 1}{\sqrt x}.$$
Sur $]0\,;\,+\infty[$, $\sqrt x > 0$, donc $h'(x)$ a le signe de $\sqrt x - 1$ : négatif sur $]0\,;\,1[$, positif sur $]1\,;\,+\infty[$. Ainsi $h$ est décroissante sur $]0\,;\,1]$, croissante sur $[1\,;\,+\infty[$, et son minimum vaut $h(1) = 1 + 1 - 2 = 0$. Donc $h(x) \ge 0$ pour tout $x > 0$, c'est-à-dire $2\sqrt x \le x + 1$, avec égalité si et seulement si $x = 1$.`,
      },
    ],
  },
};
