import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Terminale spécialité (nouveau programme, rentrée 2027).
 * Chapitres : « Dérivation, convexité et applications » et « Fonction logarithme népérien ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursTerminale2: Record<string, CoursePack> = {
  "tle-derivation-convexite": {
    objectives: [
      "Dériver une fonction composée en identifiant la fonction intérieure et la fonction extérieure, avec les conditions de dérivabilité",
      "Calculer les dérivées successives d'une fonction et interpréter la dérivée seconde",
      "Caractériser la convexité et la concavité d'une fonction deux fois dérivable par le signe de la dérivée seconde",
      "Utiliser la position des tangentes et des cordes pour établir une inégalité",
      "Repérer un point d'inflexion et justifier un changement de convexité par le signe de la dérivée seconde",
      "Étudier les variations et la convexité des fonctions trigonométriques usuelles",
      "Résoudre un problème d'optimisation en rédigeant l'étude complète de la fonction",
      "Démontrer les inégalités classiques ($e^x \\ge 1+x$, $\\ln x \\le x-1$, $\\sin x \\le x$, $\\cos x \\ge 1-\\frac{x^2}{2}$) avec leurs cas d'égalité",
    ],
    sections: [
      {
        title: "Introduction : dériver deux fois, c'est voir la courbure",
        body: r`Le programme de Terminale spécialité ne se contente plus de calculer une dérivée pour dresser un tableau de variations : il demande de **dériver deux fois**, de lire le signe de la dérivée seconde et d'en déduire la **courbure** de la courbe. Cette lecture géométrique — la courbe est-elle tournée « vers le haut » ou « vers le bas » ? — transforme la dérivation en outil de démonstration : elle produit des inégalités, encadre des fonctions et résout des problèmes d'optimisation.

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) vont plus loin : ils attendent que tu saches **pourquoi** le signe de $f''$ décide de la convexité, que tu saches écrire la position d'une tangente ou d'une corde sans hésitation, et que tu reconnaisses les inégalités classiques ($e^x \ge 1+x$, $\ln x \le x-1$, $\sin x \le x$…) au point de les redémontrer en quelques lignes. Un exercice de DS de type LLG enchaîne presque toujours : dérivée composée, dérivée seconde, signe, convexité, point d'inflexion, inégalité.

**Prérequis de Première et de début de Terminale.**
- Dérivées usuelles et règles de dérivation (somme, produit, quotient, puissance) ;
- dérivée de $e^x$, de $\ln x$ et des fonctions trigonométriques $\sin$, $\cos$, $\tan$ ;
- lien entre le signe de $f'$ et les variations de $f$ ;
- équation d'une tangente : $y = f(a) + f'(a)(x-a)$ ;
- théorème des valeurs intermédiaires.

**Ce que tu dois savoir faire à la fin du chapitre** : dériver une composée sans oublier le facteur $u'$, calculer $f''$, étudier son signe, conclure sur la convexité, repérer un point d'inflexion, démontrer une inégalité par position de la courbe par rapport à une tangente, et rédiger une optimisation complète.`,
      },
      {
        title: "1. Dérivée d'une fonction composée",
        body: r`**Rappel.** Si $u$ et $v$ sont dérivables sur un intervalle $I$, alors $u+v$, $uv$, $u^n$ ($n \in \mathbb{N}$) et $\frac{u}{v}$ (là où $v$ ne s'annule pas) sont dérivables sur $I$, avec
$$ (u+v)' = u' + v', \qquad (uv)' = u'v + uv', \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}. $$
Ces règles ne suffisent pas pour dériver $x \mapsto (3x+1)^4$ ou $x \mapsto \sqrt{x^2+1}$ : il faut la **dérivation des fonctions composées**.

**Théorème (dérivée d'une composée).** Soit $I$ et $J$ deux intervalles, $u : I \to \mathbb{R}$ dérivable sur $I$ et telle que $u(I) \subset J$, et $f : J \to \mathbb{R}$ dérivable sur $J$. Alors $f \circ u$ est dérivable sur $I$ et, pour tout $x \in I$,
$$ (f \circ u)'(x) = f'\big(u(x)\big) \times u'(x). $$

**Démonstration.** Fixons $a \in I$. Comme $f$ est dérivable en $u(a)$, la fonction
$$ \varphi(t) = \begin{cases} \dfrac{f(t)-f(u(a))}{t-u(a)} & \text{si } t \ne u(a), \\[2mm] f'\big(u(a)\big) & \text{si } t = u(a) \end{cases} $$
vérifie $\lim_{t \to u(a)} \varphi(t) = f'(u(a))$ : elle est donc continue en $u(a)$. Pour tout $x \ne a$,
$$ \frac{f(u(x))-f(u(a))}{x-a} = \varphi\big(u(x)\big) \times \frac{u(x)-u(a)}{x-a}, $$
l'égalité restant vraie lorsque $u(x) = u(a)$ (les deux membres sont alors nuls). Quand $x \to a$, la continuité de $u$ (toute fonction dérivable est continue) donne $u(x) \to u(a)$, donc $\varphi(u(x)) \to \varphi(u(a)) = f'(u(a))$, tandis que $\frac{u(x)-u(a)}{x-a} \to u'(a)$. Par produit des limites,
$$ \lim_{x \to a} \frac{f(u(x))-f(u(a))}{x-a} = f'\big(u(a)\big) \times u'(a). $$
Ainsi $f \circ u$ est dérivable en $a$, et ceci pour tout $a \in I$. D'où la formule. $\square$

**Cas usuels à connaître par cœur.** Si $u$ est dérivable sur un intervalle $I$ :
- $(u^n)' = n\,u'\,u^{n-1}$ pour $n \in \mathbb{N}^*$ ; si $n < 0$, la formule vaut sur tout intervalle où $u \ne 0$ ;
- $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$ sur tout intervalle où $u > 0$ ;
- $\left(e^u\right)' = u'\,e^u$ ;
- $\left(\ln u\right)' = \dfrac{u'}{u}$ sur tout intervalle où $u > 0$ ;
- $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$ sur tout intervalle où $u \ne 0$ ;
- $(\sin u)' = u'\cos u$, $(\cos u)' = -u'\sin u$, $(\tan u)' = \dfrac{u'}{\cos^2 u} = u'(1+\tan^2 u)$ ;
- $\left(u^r\right)' = r\,u'\,u^{r-1}$ pour $r \in \mathbb{Q}$ sur un intervalle où $u > 0$ (cas général $r \in \mathbb{R}$ en approfondissement).

**Exemples résolus.**
- $f(x) = (3x+1)^4$ sur $\mathbb{R}$ : on pose $u(x) = 3x+1$, donc $u' = 3$ et
$$ f'(x) = 4(3x+1)^3 \times 3 = 12(3x+1)^3. $$
- $g(x) = \sqrt{x^2+1}$ sur $\mathbb{R}$ : ici $u(x) = x^2+1 \ge 1 > 0$ et $u' = 2x$, donc
$$ g'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}. $$
- $h(x) = e^{x^2-3x}$ sur $\mathbb{R}$ : $u(x) = x^2-3x$, $u'(x) = 2x-3$, donc $h'(x) = (2x-3)e^{x^2-3x}$.
- $k(x) = \left(\dfrac{x}{x+1}\right)^3$ sur $\mathbb{R} \setminus \{-1\}$ : avec $u(x) = \dfrac{x}{x+1}$, on a $u'(x) = \dfrac{1}{(x+1)^2}$, d'où
$$ k'(x) = 3\,u(x)^2\,u'(x) = 3 \times \frac{x^2}{(x+1)^2} \times \frac{1}{(x+1)^2} = \frac{3x^2}{(x+1)^4}. $$
- $m(x) = \sin(3x+1)$ sur $\mathbb{R}$ : $m'(x) = 3\cos(3x+1)$.
- $n(x) = \ln(x^2+1)$ sur $\mathbb{R}$ : $n'(x) = \dfrac{2x}{x^2+1}$.

**Erreurs à traquer.**
- **Oublier $u'$** : écrire $(\sin(3x+1))' = \cos(3x+1)$ au lieu de $3\cos(3x+1)$.
- **Confondre $(f \circ u)'$ et $f' \circ u'$** : la dérivée d'une composée n'est pas la composée des dérivées.
- **Négliger le domaine de dérivabilité.** La formule $\left(\sqrt u\right)' = \frac{u'}{2\sqrt u}$ n'est valable que là où $u > 0$. Pour $u(x) = x^2$, la fonction $\sqrt{x^2} = |x|$ n'est pas dérivable en $0$, et sur $\mathbb{R}^*$ seulement :
$$ \left(\sqrt{x^2}\right)' = \frac{2x}{2\sqrt{x^2}} = \frac{x}{|x|}. $$
- **Les exposants négatifs** : $(2x+1)^{-2}$ se dérive sur $\mathbb{R} \setminus \{-\frac12\}$ en $-2 \times 2 \times (2x+1)^{-3} = -\dfrac{4}{(2x+1)^3}$.

> **Réflexe.** Avant de dériver, écris toujours « $u(x) = \ldots$, $u'(x) = \ldots$, $f(t) = \ldots$, $f'(t) = \ldots$ » et vérifie les conditions ($u > 0$ pour la racine et le logarithme, $u \ne 0$ pour l'inverse).`,
      },
      {
        title: "2. Dérivées successives et dérivée seconde",
        body: r`**Définition.** Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'$ est elle-même dérivable sur $I$, sa dérivée $(f')'$ est appelée **dérivée seconde** de $f$ et notée $f''$. On dit alors que $f$ est **deux fois dérivable** sur $I$. De proche en proche, on définit la dérivée troisième $f''' = (f'')'$, puis $f^{(4)}$, $f^{(5)}$, etc., lorsque les dérivées successives existent.

**Exemples.**
- $f(x) = x^4$ : $f'(x) = 4x^3$, $f''(x) = 12x^2$, $f'''(x) = 24x$, $f^{(4)}(x) = 24$, $f^{(5)}(x) = 0$. Plus généralement, pour $n \in \mathbb{N}^*$, la dérivée $n$-ième de $x \mapsto x^n$ est la constante $n!$.
- $f(x) = e^{ax}$ ($a \in \mathbb{R}$) : $f^{(k)}(x) = a^k e^{ax}$ pour tout $k \in \mathbb{N}$. En particulier $(e^x)'' = e^x > 0$ : l'exponentielle est sa propre dérivée seconde.
- $f(x) = \ln x$ sur $]0\,;\,+\infty[$ : $f'(x) = \frac1x$, $f''(x) = -\frac{1}{x^2}$, $f'''(x) = \frac{2}{x^3}$, et plus généralement
$$ f^{(n)}(x) = \frac{(-1)^{n-1}(n-1)!}{x^n} \qquad (n \ge 1). $$
- $f(x) = \sin x$ : $f'(x) = \cos x$, $f''(x) = -\sin x$, $f'''(x) = -\cos x$, $f^{(4)}(x) = \sin x$. Les dérivées successives reviennent au bout de quatre étapes.

**Propriété (caractérisation des fonctions affines).** Soit $f$ deux fois dérivable sur un intervalle $I$. Alors
$$ f'' = 0 \text{ sur } I \iff f \text{ est affine sur } I. $$
*Démonstration.* Si $f(x) = ax+b$, alors $f'(x) = a$ et $f''(x) = 0$. Réciproquement, si $f'' = 0$ sur $I$, alors $(f')' = 0$ : la fonction $f'$ est constante sur l'intervalle $I$, disons $f' = a$. Alors la fonction $x \mapsto f(x) - ax$ a une dérivée nulle sur $I$, donc elle est constante : $f(x) - ax = b$, soit $f(x) = ax+b$. $\square$

**Lien avec les variations de $f'$.** Comme $f''$ est la dérivée de $f'$ :
- si $f'' \ge 0$ sur $I$, alors $f'$ est croissante sur $I$ ;
- si $f'' > 0$ sur $I$, alors $f'$ est strictement croissante sur $I$ ;
- si $f'' \le 0$ sur $I$, alors $f'$ est décroissante sur $I$.

La réciproque $f'' \ge 0$ n'est pas nécessaire pour que $f'$ soit croissante, mais si $f'$ est croissante et dérivable, alors $f'' \ge 0$ (voir section suivante). Attention : $f''$ peut s'annuler en des points isolés sans changer de signe. Pour $f(x) = x^4$, on a $f''(x) = 12x^2 \ge 0$, avec $f''(0) = 0$, et $f'(x) = 4x^3$ est bien strictement croissante sur $\mathbb{R}$.

**Exemple d'étude complète du signe de $f''$.** Soit $f(x) = x^3 - 3x^2 + 1$ sur $\mathbb{R}$. Alors $f'(x) = 3x^2 - 6x$ et $f''(x) = 6x - 6 = 6(x-1)$. Le signe de $f''$ est celui de $x-1$ : $f'' < 0$ sur $]-\infty\,;\,1[$, $f''(1) = 0$, $f'' > 0$ sur $]1\,;\,+\infty[$. La dérivée $f'$ décroît donc sur $]-\infty\,;\,1]$ et croît sur $[1\,;\,+\infty[$, avec un minimum $f'(1) = -3$. Par ailleurs $f'(x) = 3x(x-2)$ est positif sur $]-\infty\,;\,0[$, négatif sur $]0\,;\,2[$ et positif sur $]2\,;\,+\infty[$ : $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$. La dérivée seconde, elle, ne s'annule qu'en $1$ en changeant de signe : c'est le futur point d'inflexion de la courbe, de coordonnées $(1\,;\,f(1)) = (1\,;\,-1)$.

> **Remarque.** Il ne faut pas confondre le signe de $f'$ (variations de $f$) et le signe de $f''$ (courbure de $f$). Une fonction peut être croissante et concave, croissante et convexe, décroissante et convexe, etc. Le tableau d'étude complet comporte donc souvent deux lignes de signes : celle de $f'$ et celle de $f''$.`,
      },
      {
        title: "3. Convexité et concavité",
        body: r`Soit $f$ une fonction définie sur un intervalle $I$. Pour $a < b$ dans $I$, le **segment** joignant les points $A(a\,;\,f(a))$ et $B(b\,;\,f(b))$ est appelé la **corde** $[AB]$ de la courbe. Son ordonnée au point d'abscisse $x = (1-t)a + tb$ ($t \in [0\,;\,1]$) vaut $(1-t)f(a) + t f(b)$.

**Définition (convexité).** On dit que $f$ est **convexe** sur l'intervalle $I$ si, pour tous $a, b \in I$ et tout $t \in [0\,;\,1]$,
$$ f\big((1-t)a + tb\big) \le (1-t)f(a) + t f(b). $$
On dit que $f$ est **concave** sur $I$ si, pour tous $a, b \in I$ et tout $t \in [0\,;\,1]$,
$$ f\big((1-t)a + tb\big) \ge (1-t)f(a) + t f(b). $$
Autrement dit : $f$ est convexe lorsque **toute corde est au-dessus de la courbe** ; $f$ est concave lorsque **toute corde est en dessous de la courbe**. Dire que $f$ est concave équivaut à dire que $-f$ est convexe. $f$ est **strictement convexe** si l'inégalité est stricte dès que $a \ne b$ et $t \in ]0\,;\,1[$.

**Remarques.**
- Une fonction **affine** est à la fois convexe et concave : la corde coïncide avec la courbe.
- La définition a un sens pour une fonction qui n'est pas dérivable : $x \mapsto |x|$ est convexe sur $\mathbb{R}$ (sa courbe en forme de « V » est sous toutes ses cordes), bien qu'elle ne soit pas dérivable en $0$.
- La convexité n'a de sens que sur un **intervalle** : sans cela, $(1-t)a+tb$ pourrait sortir de l'ensemble de définition.

**Théorème (caractérisation par la dérivée seconde).** Soit $f$ deux fois dérivable sur un intervalle $I$.
1. $f$ est convexe sur $I$ si et seulement si $f'' \ge 0$ sur $I$.
2. $f$ est concave sur $I$ si et seulement si $f'' \le 0$ sur $I$.
3. Si $f'' > 0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement convexe sur $I$.

**Démonstration.**
*Étape 1 : taux d'accroissement et convexité.* Supposons $f$ convexe et soient $a < b < c$ dans $I$. Posons $t = \frac{b-a}{c-a} \in ]0\,;\,1[$, de sorte que $b = (1-t)a + tc$. La convexité donne
$$ f(b) \le \frac{c-b}{c-a}f(a) + \frac{b-a}{c-a}f(c). $$
En multipliant par $c-a$ et en regroupant les termes,
$$ (c-b)\big(f(b)-f(a)\big) \le (b-a)\big(f(c)-f(b)\big), \quad \text{soit} \quad \frac{f(b)-f(a)}{b-a} \le \frac{f(c)-f(b)}{c-b}. $$
Les taux d'accroissement sont donc croissants.

*Étape 2 : $f$ convexe $\Rightarrow$ $f'' \ge 0$.* Pour $a < b$ dans $I$ et $h > 0$ assez petit, l'étape 1 appliquée aux trois points $a-h < a < b$ puis $a < b < b+h$ donne
$$ \frac{f(a)-f(a-h)}{h} \le \frac{f(b)-f(a)}{b-a} \le \frac{f(b+h)-f(b)}{h}. $$
En faisant tendre $h \to 0^+$, on obtient $f'(a) \le \frac{f(b)-f(a)}{b-a} \le f'(b)$, donc $f'(a) \le f'(b)$. La fonction $f'$ est croissante. Comme $f'$ est dérivable, pour $h > 0$ on a $\frac{f'(a+h)-f'(a)}{h} \ge 0$, et le passage à la limite donne $f''(a) \ge 0$.

*Étape 3 : $f'' \ge 0 \Rightarrow$ $f$ convexe.* Soit $a < b$ dans $I$. Pour $t \in [0\,;\,1]$, posons
$$ g(t) = f\big((1-t)a + tb\big) - (1-t)f(a) - t f(b). $$
Alors $g$ est deux fois dérivable sur $[0\,;\,1]$, $g(0) = g(1) = 0$ et
$$ g''(t) = (b-a)^2 f''\big((1-t)a + tb\big) \ge 0. $$
Donc $g'$ est croissante. Comme $g$ prend la même valeur en $0$ et en $1$, $g'$ ne peut être strictement positive partout (sinon $g(1) > g(0)$) ni strictement négative partout (sinon $g(1) < g(0)$). Par le théorème des valeurs intermédiaires, $g'$ s'annule donc en un point $c \in [0\,;\,1]$. La croissance de $g'$ donne $g' \le 0$ sur $[0\,;\,c]$ et $g' \ge 0$ sur $[c\,;\,1]$ : $g$ est décroissante puis croissante, donc $g(t) \le \max\big(g(0), g(1)\big) = 0$ pour tout $t \in [0\,;\,1]$. C'est exactement l'inégalité de convexité. Le cas de la concavité s'obtient en remplaçant $f$ par $-f$. Enfin, si $f'' > 0$ sauf en des points isolés, alors $g'' \ge 0$ et $g''$ n'est pas identiquement nulle sur $[0\,;\,1]$ : $g'$ est strictement croissante, donc $g(t) < 0$ pour $t \in ]0\,;\,1[$, ce qui donne la convexité stricte. $\square$

**Fonctions de référence à connaître.**
- $x \mapsto x^2$ est **convexe** sur $\mathbb{R}$ : $f''(x) = 2 > 0$.
- $x \mapsto x^3$ est **concave** sur $]-\infty\,;\,0]$ et **convexe** sur $[0\,;\,+\infty[$ : $f''(x) = 6x$. La convexité change en $0$.
- $x \mapsto \sqrt{x}$ est **concave** sur $]0\,;\,+\infty[$ : $f'(x) = \frac{1}{2\sqrt{x}}$ et $f''(x) = -\frac{1}{4x\sqrt{x}} < 0$.
- $x \mapsto \frac1x$ est **convexe** sur $]0\,;\,+\infty[$ et **concave** sur $]-\infty\,;\,0[$ : $f''(x) = \frac{2}{x^3}$.
- $x \mapsto e^x$ est **convexe** sur $\mathbb{R}$ : $(e^x)'' = e^x > 0$.
- $x \mapsto \ln x$ est **concave** sur $]0\,;\,+\infty[$ : $(\ln x)'' = -\frac{1}{x^2} < 0$.

**Contre-exemples et mises en garde.**
- Vérifier $f''(a) \ge 0$ en **un seul point** $a$ ne prouve rien sur la convexité de $f$ : il faut le signe de $f''$ sur tout l'intervalle.
- Changement de signe de $f''$ à l'intérieur du domaine : pour $f(x) = \frac1x$ sur $\mathbb{R}^*$, $f''(x) = \frac{2}{x^3}$ change de signe en $0$, mais $f$ est concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$ ; il n'y a pas de « point d'inflexion » en $0$ puisque $0$ n'appartient pas au domaine.
- Pour une fonction définie sur un intervalle, la convexité se lit sur **chaque** intervalle contenu dans le domaine : on dit que $f$ est convexe sur $I$ tout entier, pas « convexe en un point ».`,
      },
      {
        title: "4. Position des tangentes et des cordes",
        body: r`La convexité se traduit par deux familles d'inégalités graphiques : la comparaison avec les **tangentes** (inégalités locales, valables sur tout l'intervalle) et la comparaison avec les **cordes** (inégalités entre deux points).

**Théorème (inégalité des tangentes).** Soit $f$ dérivable sur un intervalle $I$.
- Si $f$ est **convexe** sur $I$, alors pour tous $a, x \in I$ :
$$ f(x) \ge f(a) + f'(a)(x-a). $$
- Si $f$ est **concave** sur $I$, alors pour tous $a, x \in I$ :
$$ f(x) \le f(a) + f'(a)(x-a). $$
Autrement dit : une fonction convexe est **au-dessus** de chacune de ses tangentes, une fonction concave est **en dessous**. Le second membre $y = f(a) + f'(a)(x-a)$ est l'équation de la tangente à la courbe au point d'abscisse $a$.

**Démonstration (cas convexe).** Soit $a, x \in I$ avec $x > a$. Pour $h > 0$ assez petit, les points $a-h < a < x$ sont dans $I$ et l'inégalité des pentes (étape 1 de la section 3) donne
$$ \frac{f(a)-f(a-h)}{h} \le \frac{f(x)-f(a)}{x-a}. $$
En faisant tendre $h \to 0^+$, on obtient $f'(a) \le \frac{f(x)-f(a)}{x-a}$, donc $f(x) \ge f(a) + f'(a)(x-a)$ puisque $x-a > 0$. Si $x < a$, on applique l'inégalité des pentes aux points $x < a < a+h$ : $\frac{f(a)-f(x)}{a-x} \le \frac{f(a+h)-f(a)}{h}$, d'où en faisant tendre $h \to 0^+$, $\frac{f(a)-f(x)}{a-x} \le f'(a)$, soit en multipliant par $a-x > 0$ : $f(a)-f(x) \le f'(a)(a-x)$, c'est-à-dire encore $f(x) \ge f(a) + f'(a)(x-a)$. Le cas $x = a$ est une égalité. Le cas concave s'obtient en appliquant le cas convexe à $-f$. $\square$

**Cas d'égalité.** Si $f$ est strictement convexe sur $I$, l'égalité $f(x) = f(a) + f'(a)(x-a)$ n'a lieu que pour $x = a$. En effet, si elle avait lieu aussi pour un $x_0 \ne a$, la fonction $h(t) = f(t) - f(a) - f'(a)(t-a)$ serait convexe, positive ou nulle, avec $h(a) = h(x_0) = 0$ ; sa corde entre $a$ et $x_0$ serait nulle, donc $h$ serait nulle sur tout le segment, ce qui contredirait la stricte convexité.

**Corollaire (inégalité des cordes).** Si $f$ est convexe sur $I$, alors pour tous $a < b$ dans $I$ et tout $x \in [a\,;\,b]$ :
$$ f(x) \le f(a) + \frac{f(b)-f(a)}{b-a}(x-a), \qquad \text{et} \qquad \frac{f(x)-f(a)}{x-a} \le \frac{f(b)-f(a)}{b-a} \le \frac{f(b)-f(x)}{b-x}. $$
La première inégalité est exactement la définition avec $x = (1-t)a+tb$, $t \in [0\,;\,1]$. Pour une fonction concave, les inégalités sont renversées.

**Exemples résolus.**
- $e^x$ est convexe sur $\mathbb{R}$ : sa tangente en $0$ est $y = 1 + x$, donc $e^x \ge 1 + x$ pour tout $x \in \mathbb{R}$. Tangente en $a$ : $e^x \ge e^a\big(1 + (x-a)\big)$. Pour $a = 1$, on obtient l'inégalité $e^x \ge e\,x$ pour tout $x \in \mathbb{R}$, avec égalité en $x = 1$.
- $\ln$ est concave sur $]0\,;\,+\infty[$ : sa tangente en $1$ est $y = \ln 1 + \frac11(x-1) = x - 1$, donc $\ln x \le x - 1$ pour tout $x > 0$, avec égalité en $x = 1$.
- $\sqrt{x}$ est concave sur $]0\,;\,+\infty[$ : sa tangente en $4$ est $y = 2 + \frac14(x-4) = \frac{x}{4} + 1$, donc $\sqrt{x} \le \frac{x}{4} + 1$ pour tout $x > 0$. Vérification en $x = 9$ : $3 \le 3{,}25$.
- **Inégalité arithmético-géométrique.** Pour $a, b \ge 0$, la concavité de $\sqrt{\cdot}$ donne, avec $t = \frac12$,
$$ \sqrt{\frac{a+b}{2}} \ge \frac{\sqrt a + \sqrt b}{2}. $$
- **Ne pas se tromper de sens.** La concavité de $\sin$ sur $[0\,;\,\pi]$ donne, pour la tangente en $0$ : $\sin x \le x$ sur $[0\,;\,\pi]$ ; pour la tangente en $\pi$ : $\sin x \le \pi - x$ sur $[0\,;\,\pi]$. Pour une fonction concave, la courbe est toujours **en dessous** de ses tangentes : l'inégalité $\sin x \ge x$ serait fausse (prendre $x = \frac{\pi}{2}$).

> **À retenir.** Convexe : tangentes en dessous, cordes au-dessus. Concave : tangentes au-dessus, cordes en dessous. Avant d'utiliser l'inégalité de tangente, vérifie **le signe de $f''$ sur tout l'intervalle** et **calcule la tangente en un point où $f$ et $f'$ sont explicites**.`,
      },
      {
        title: "5. Points d'inflexion",
        body: r`Lorsque $f''$ change de signe, la courbe passe de la concavité à la convexité (ou l'inverse) : elle « traverse » sa tangente. Ce point de bascule s'appelle un point d'inflexion.

**Définition.** Soit $f$ deux fois dérivable sur un intervalle $I$ et $a \in I$. On dit que le point $A\big(a\,;\,f(a)\big)$ est un **point d'inflexion** de la courbe de $f$ si $f''$ change de signe en $a$ : il existe $\alpha > 0$ tel que $f''$ garde un signe constant (strict) sur $]a-\alpha\,;\,a[ \cap I$ et le signe contraire sur $]a\,;\,a+\alpha[ \cap I$.

Ainsi, de part et d'autre de $a$, la fonction change de convexité : strictement concave d'un côté, strictement convexe de l'autre.

**Position de la tangente en un point d'inflexion.** Supposons $f'' \le 0$ sur $]a-\alpha\,;\,a[$ et $f'' \ge 0$ sur $]a\,;\,a+\alpha[$. Notons $T(x) = f(a) + f'(a)(x-a)$ la tangente en $a$. Pour $x \in ]a-\alpha\,;\,a[$, $f$ est concave donc $f(x) \le T(x)$ : la courbe est sous la tangente. Pour $x \in ]a\,;\,a+\alpha[$, $f$ est convexe donc $f(x) \ge T(x)$ : la courbe est au-dessus de la tangente. La courbe **traverse** donc sa tangente au point $A$. C'est le sens géométrique du point d'inflexion.

**Condition nécessaire et piège.** Si $f''$ est continue en $a$ et si $A$ est un point d'inflexion, alors $f''(a) = 0$ (une fonction continue qui change de signe en $a$ s'y annule). Mais la réciproque est **fausse** : $f''(a) = 0$ ne suffit pas. Pour $f(x) = x^4$, on a $f''(x) = 12x^2 \ge 0$, $f''(0) = 0$, mais $f''$ ne change pas de signe en $0$ : la courbe est convexe des deux côtés, l'origine n'est **pas** un point d'inflexion.

**Méthode pratique.** Calculer $f''$, factoriser, dresser le tableau de signe de $f''$ sur le domaine de $f$. Chaque point où $f''$ s'annule **en changeant de signe** donne un point d'inflexion dont on calcule l'ordonnée $f(a)$.

**Exemples résolus.**
- $f(x) = x^3$ sur $\mathbb{R}$ : $f'(x) = 3x^2$, $f''(x) = 6x$ change de signe en $0$. Point d'inflexion $O(0\,;\,0)$. La tangente en $0$ est $y = 0$ et $f(x) - 0 = x^3$ change bien de signe en $0$.
- $f(x) = x^3 - 3x^2 + 1$ sur $\mathbb{R}$ : $f''(x) = 6(x-1)$ s'annule en changeant de signe en $1$. Point d'inflexion $A(1\,;\,-1)$. La tangente en $A$ a pour équation $y = -1 - 3(x-1) = -3x + 2$ (car $f'(1) = -3$), et
$$ f(x) - (-3x+2) = x^3 - 3x^2 + 3x - 1 = (x-1)^3, $$
qui change effectivement de signe en $1$.
- $f(x) = x e^{-x}$ sur $\mathbb{R}$ : $f'(x) = (1-x)e^{-x}$ et $f''(x) = (x-2)e^{-x}$. Comme $e^{-x} > 0$, $f''$ a le signe de $x-2$ : point d'inflexion en $x = 2$, de coordonnées $(2\,;\,2e^{-2})$.
- $f(x) = \sin x$ sur $\mathbb{R}$ : $f''(x) = -\sin x$ change de signe en chaque $k\pi$ ($k \in \mathbb{Z}$). Les points d'inflexion sont les points $(k\pi\,;\,0)$ ; la tangente y est $y = (-1)^k(x - k\pi)$.
- $f(x) = \cos x$ sur $\mathbb{R}$ : $f''(x) = -\cos x$ change de signe en $\frac{\pi}{2} + k\pi$. Points d'inflexion $\left(\frac{\pi}{2} + k\pi\,;\,0\right)$.
- $f(x) = \tan x$ sur $]-\frac{\pi}{2}\,;\,\frac{\pi}{2}[$ : $f''(x) = \frac{2\sin x}{\cos^3 x}$ change de signe en $0$ (car $\cos^3 x > 0$ sur cet intervalle). Point d'inflexion $O(0\,;\,0)$, tangente $y = x$.

**Deux faux amis.**
- $f(x) = \frac1x$ sur $\mathbb{R}^*$ : $f''(x) = \frac{2}{x^3}$ change de signe en $0$, mais $0 \notin \mathbb{R}^*$ : il n'y a **aucun** point d'inflexion, seulement deux branches de convexités opposées.
- $f(x) = x^4$ : $f''(0) = 0$ sans changement de signe, donc pas de point d'inflexion.

> **Critère pour les polynômes de degré 3.** Pour $f(x) = ax^3 + bx^2 + cx + d$ avec $a \ne 0$, on a $f''(x) = 6ax + 2b$, qui s'annule en changeant de signe en $x_0 = -\frac{b}{3a}$. Toute cubique admet donc exactement un point d'inflexion, d'abscisse $-\frac{b}{3a}$.`,
      },
      {
        title: "6. Inégalités de convexité et applications",
        body: r`Les inégalités de tangente sont un outil de démonstration. Pour montrer $f(x) \ge g(x)$ sur un intervalle, on peut :
- **reconnaître** $g$ comme la tangente à la courbe de $f$ en un point $a$ et invoquer la convexité de $f$ ;
- ou **étudier la différence** $h(x) = f(x) - g(x)$ (dérivée, tableau de signes, minimum) — c'est la méthode de secours universelle, plus calculatoire, mais toujours fiable.

**Les inégalités fondamentales.**

**1) Pour tout réel $x$, $e^x \ge 1 + x$, avec égalité si et seulement si $x = 0$.** (Tangente en $0$ à la courbe convexe de l'exponentielle.) On peut aussi le voir par étude de $h(x) = e^x - 1 - x$ : $h'(x) = e^x - 1$ est négative sur $]-\infty\,;\,0]$ et positive sur $[0\,;\,+\infty[$, donc $h$ atteint son minimum en $0$, de valeur $h(0) = 0$.

**2) Pour tout réel $x > 0$, $\ln x \le x - 1$, avec égalité si et seulement si $x = 1$.** (Tangente en $1$ à la courbe concave de $\ln$.) En remplaçant $x$ par $t + 1$ : pour tout $t > -1$,
$$ \ln(1+t) \le t, \qquad \text{égalité si et seulement si } t = 0. $$

**3) Pour tout réel $x > 0$, $\ln x \ge 1 - \dfrac1x$, avec égalité si et seulement si $x = 1$.** En effet, en appliquant 2) à $\frac1x > 0$ : $\ln\frac1x \le \frac1x - 1$, soit $-\ln x \le \frac1x - 1$, d'où l'inégalité en multipliant par $-1$. En regroupant 2) et 3) :
$$ \text{pour tout } x > 0, \qquad 1 - \frac1x \le \ln x \le x - 1. $$

**4) Pour tout réel $x < 1$, $e^x \le \dfrac{1}{1-x}$, avec égalité si et seulement si $x = 0$.** Pour $x < 1$, on a $t = -x > -1$, donc $\ln(1-x) \le -x$ par 2) ; ainsi $\ln\frac{1}{1-x} = -\ln(1-x) \ge x$, et la croissance de l'exponentielle donne l'inégalité.

**5) Pour tout réel $x \ge 0$, $e^x \ge 1 + x + \dfrac{x^2}{2}$, avec égalité si et seulement si $x = 0$.** Posons $k(x) = e^x - 1 - x - \frac{x^2}{2}$. Alors $k'(x) = e^x - 1 - x \ge 0$ par 1), donc $k$ est croissante sur $[0\,;\,+\infty[$ et $k(x) \ge k(0) = 0$. L'inégalité **ne vaut pas** pour $x < 0$ : en $x = -1$, $e^{-1} \approx 0{,}37$ alors que $1 - 1 + \frac12 = 0{,}5$.

**6) Pour tout réel $x \ge 0$, $\ln(1+x) \ge x - \dfrac{x^2}{2}$.** Posons $g(x) = \ln(1+x) - x + \frac{x^2}{2}$. Alors
$$ g'(x) = \frac{1}{1+x} - 1 + x = \frac{1 - (1+x) + x(1+x)}{1+x} = \frac{x^2}{1+x} \ge 0, $$
donc $g$ est croissante sur $[0\,;\,+\infty[$ et $g(x) \ge g(0) = 0$. Là encore, l'inégalité ne vaut pas pour $-1 < x < 0$.

**7) Inégalité arithmético-géométrique.** Pour tous réels $a, b > 0$,
$$ \sqrt{ab} \le \frac{a+b}{2}, \qquad \text{égalité si et seulement si } a = b. $$
*Démonstration par concavité de $\ln$.* La concavité de $\ln$ sur $]0\,;\,+\infty[$ appliquée en $a$ et $b$ avec $t = \frac12$ donne
$$ \ln\left(\frac{a+b}{2}\right) \ge \frac12\ln a + \frac12\ln b = \ln\sqrt{ab}. $$
La fonction exp étant strictement croissante, on conclut. L'égalité dans l'inégalité de concavité n'a lieu que si $a = b$. (On peut aussi écrire $\frac{a+b}{2} - \sqrt{ab} = \frac{(\sqrt a - \sqrt b)^2}{2} \ge 0$.)

**Exemple rédigé.** Montrons que pour tout réel $x$, $e^x \ge e\,x$. La fonction $x \mapsto e^x$ est convexe sur $\mathbb{R}$ et sa tangente au point d'abscisse $1$ est
$$ y = e^1 + e^1(x-1) = e + ex - e = ex. $$
D'après l'inégalité des tangentes, $e^x \ge ex$ pour tout réel $x$, avec égalité si et seulement si $x = 1$.

**Exemple rédigé (encadrement).** Montrons que pour tout $x \in [0\,;\,1[$, $1 + x \le e^x \le \frac{1}{1-x}$. La première inégalité est 1). Pour la seconde, on écrit $e^x \le \frac{1}{1-x}$ et on applique $\ln$ (strictement croissant) aux deux membres strictement positifs : cela équivaut à $x \le -\ln(1-x)$, c'est-à-dire $\ln(1-x) \le -x$, qui est l'inégalité 2) appliquée à $t = -x > -1$. Les deux inégalités sont donc vraies, avec égalité seulement en $x = 0$.

> **Conseil de rédaction.** Dans une inégalité démontrée par convexité, cite explicitement : « $f$ est convexe sur $I$ car $f'' \ge 0$ sur $I$ », puis « sa tangente en $a$ est $y = \ldots$ », puis « donc $f(x) \ge \ldots$ pour tout $x \in I$ », et termine par le **cas d'égalité**. Sans cette chaîne, la démonstration est incomplète.`,
      },
      {
        title: "7. Fonctions trigonométriques : dérivation et convexité",
        body: r`Les fonctions trigonométriques fournissent les exemples de convexité les plus riches, parce que leurs dérivées successives reviennent au bout de deux ou quatre étapes.

**Dérivées premières.** Sur les intervalles où elles sont définies :
$$ (\sin x)' = \cos x, \qquad (\cos x)' = -\sin x, \qquad (\tan x)' = \frac{1}{\cos^2 x} = 1 + \tan^2 x. $$
La dernière égalité vient de $\frac{1}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = 1 + \tan^2 x$. En particulier, $\tan$ est strictement croissante sur chaque intervalle de la forme $\left]-\frac{\pi}{2} + k\pi\,;\,\frac{\pi}{2} + k\pi\right[$.

**Dérivées composées.**
- $(\sin u)' = u'\cos u$ et $(\cos u)' = -u'\sin u$.
- $(\sin(2x+\frac{\pi}{3}))' = 2\cos(2x+\frac{\pi}{3})$.
- $(\cos^2 x)' = 2\cos x \times (-\sin x) = -\sin 2x$.
- $(\sin^3 x)' = 3\sin^2 x \cos x$.
- $(\tan(3x))' = \dfrac{3}{\cos^2(3x)} = 3\big(1 + \tan^2(3x)\big)$.

**Dérivées secondes.**
$$ (\sin x)'' = -\sin x, \qquad (\cos x)'' = -\cos x, \qquad (\tan x)'' = \frac{2\sin x}{\cos^3 x} = \frac{2\tan x}{\cos^2 x}. $$
Pour $\tan$ : $(\tan x)'' = \left(\frac{1}{\cos^2 x}\right)' = -2\cos^{-3}x \times (-\sin x) = \frac{2\sin x}{\cos^3 x}$.

**Convexité de $\sin$ et $\cos$.**
- $\sin$ est **convexe** sur chaque intervalle $\big[-\pi + 2k\pi\,;\,2k\pi\big]$ ($k \in \mathbb{Z}$), car $-\sin x \ge 0$ là où $\sin x \le 0$ ; elle est **concave** sur chaque intervalle $\big[2k\pi\,;\,\pi + 2k\pi\big]$. En particulier, sur $[-\pi\,;\,\pi]$, $\sin$ est convexe sur $[-\pi\,;\,0]$ et concave sur $[0\,;\,\pi]$.
- $\cos$ est **concave** sur chaque intervalle $\big[-\frac{\pi}{2} + 2k\pi\,;\,\frac{\pi}{2} + 2k\pi\big]$, car $-\cos x \le 0$ là où $\cos x \ge 0$ ; elle est **convexe** sur chaque intervalle $\big[\frac{\pi}{2} + 2k\pi\,;\,\frac{3\pi}{2} + 2k\pi\big]$. Sur $[0\,;\,2\pi]$ : concave sur $[0\,;\,\frac{\pi}{2}]$, convexe sur $[\frac{\pi}{2}\,;\,\frac{3\pi}{2}]$, concave sur $[\frac{3\pi}{2}\,;\,2\pi]$.
- $\tan$ est **concave** sur $\left]-\frac{\pi}{2}\,;\,0\right]$ et **convexe** sur $\left[0\,;\,\frac{\pi}{2}\right[$ : en effet $\frac{2\sin x}{\cos^3 x}$ a le signe de $\sin x$ sur $\left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$ puisque $\cos^3 x > 0$.

**Points d'inflexion.**
- Courbe de $\sin$ : les points $(k\pi\,;\,0)$, $k \in \mathbb{Z}$, car $-\sin x$ change de signe en $k\pi$.
- Courbe de $\cos$ : les points $\left(\frac{\pi}{2} + k\pi\,;\,0\right)$, $k \in \mathbb{Z}$, car $-\cos x$ change de signe en $\frac{\pi}{2} + k\pi$.
- Courbe de $\tan$ : les points $(k\pi\,;\,0)$, $k \in \mathbb{Z}$ (tangente $y = x - k\pi$).

**Inégalités trigonométriques classiques.**
1. **Pour tout $x \ge 0$, $\sin x \le x$**, avec égalité si et seulement si $x = 0$. *Preuve.* Sur $[0\,;\,\pi]$, $\sin$ est concave, donc sa courbe est sous sa tangente en $0$, d'équation $y = x$ : $\sin x \le x$. Pour $x > \pi$, on a $\sin x \le 1 < \pi < x$. (Sur $[-\pi\,;\,0]$, l'inégalité $\sin x \le x$ est fausse : en $x = -\frac{\pi}{2}$, $\sin x = -1 > -\frac{\pi}{2}$.)
2. **Pour tout réel $x$, $\cos x \ge 1 - \dfrac{x^2}{2}$**, avec égalité si et seulement si $x = 0$. *Preuve.* Posons $g(x) = \cos x - 1 + \frac{x^2}{2}$. La fonction $g$ est paire, il suffit de l'étudier sur $[0\,;\,+\infty[$. On a $g'(x) = x - \sin x \ge 0$ par l'inégalité 1, donc $g$ est croissante sur $[0\,;\,+\infty[$ et $g(x) \ge g(0) = 0$. Par parité, $g(x) \ge 0$ pour tout réel $x$.
3. **Pour tout $x \ge 0$, $\sin x \ge x - \dfrac{x^3}{6}$**, avec égalité si et seulement si $x = 0$. *Preuve.* Posons $h(x) = \sin x - x + \frac{x^3}{6}$. Alors $h'(x) = \cos x - 1 + \frac{x^2}{2} \ge 0$ par l'inégalité 2, donc $h$ est croissante sur $[0\,;\,+\infty[$ et $h(x) \ge h(0) = 0$.
4. **Pour tout $x \in \left[0\,;\,\frac{\pi}{2}\right[$, $\sin x \le x \le \tan x$.** La première inégalité est 1). Pour la seconde, posons $k(x) = \tan x - x$ sur $\left[0\,;\,\frac{\pi}{2}\right[$ : $k(0) = 0$ et $k'(x) = \frac{1}{\cos^2 x} - 1 = \tan^2 x \ge 0$, donc $k(x) \ge 0$. On en déduit, pour $x \in \left]0\,;\,\frac{\pi}{2}\right[$ : $\cos x \le \frac{\sin x}{x} \le 1$.

**Exemple résolu.** Étudions $f(x) = x - \sin x$ sur $[0\,;\,\pi]$. On a $f'(x) = 1 - \cos x \ge 0$ (avec égalité seulement en $0$) et $f''(x) = \sin x \ge 0$ sur $[0\,;\,\pi]$. Donc $f$ est croissante sur $[0\,;\,\pi]$ et convexe sur $[0\,;\,\pi]$. Comme $f(0) = 0$, on a $x - \sin x \ge 0$ sur $[0\,;\,\pi]$, ce qui redonne $\sin x \le x$.

> **Piège de signe.** $(\cos x)' = -\sin x$ et non $\sin x$ ; $(\cos x)'' = -\cos x$. Retiens que la dérivée de $\cos$ « démarre » négativement : la courbe de $\cos$ est concave autour de $0$, convexe autour de $\pi$.`,
      },
      {
        title: "8. Optimisation et encadrements",
        body: r`La convexité et la dérivée seconde servent enfin à résoudre des problèmes d'**optimisation** (maximiser une aire, minimiser un coût…) et à fabriquer des **encadrements** numériques.

**Théorème (condition nécessaire d'extremum intérieur).** Soit $f$ dérivable sur un intervalle ouvert $I$ et $c \in I$. Si $f$ admet un extremum local en $c$, alors $f'(c) = 0$.

*Démonstration.* Supposons $f'(c) > 0$. Par définition de la dérivée, pour $h > 0$ assez petit, $\frac{f(c+h)-f(c)}{h} > 0$, donc $f(c+h) > f(c)$ : $c$ n'est pas un maximum local. Pour $h < 0$ assez petit, $\frac{f(c+h)-f(c)}{h} > 0$ avec $h < 0$ donne $f(c+h) < f(c)$ : $c$ n'est pas un minimum local. Donc $c$ n'est pas un extremum local. De même, $f'(c) < 0$ est impossible. Ainsi $f'(c) = 0$. $\square$

**Attention : la réciproque est fausse.** Pour $f(x) = x^3$, on a $f'(0) = 0$ mais $f' > 0$ sur $\mathbb{R}^*$ : $f$ est strictement croissante sur $\mathbb{R}$ et $0$ n'est pas un extremum. La condition $f'(c) = 0$ n'est que **nécessaire** ; elle doit être complétée par l'étude du signe de $f'$ (ou de $f''$).

**Démarche d'optimisation.**
1. Préciser le domaine d'étude et la variable (aire, volume, coût…) en fonction d'un seul réel $x$.
2. Justifier que le problème admet bien un extremum (dérivée, variations, ou argument de continuité et de fermeture du domaine).
3. Calculer $f'(x)$, factoriser, étudier son signe.
4. Dresser le tableau de variations, éventuellement complété par le signe de $f''$.
5. Conclure : valeur de l'extremum, valeur de $x$ où il est atteint, et vérifier s'il est global (comparer avec les bords du domaine).
6. Si un encadrement est demandé, traduire l'extremum en inégalité et préciser le cas d'égalité.

**Exemple 1 (maximisation d'un produit).** Sur $[0\,;\,1]$, maximisons $f(x) = x^2(1-x) = x^2 - x^3$. Alors
$$ f'(x) = 2x - 3x^2 = x(2 - 3x). $$
Sur $]0\,;\,1[$, $f'(x)$ a le signe de $2 - 3x$ : positif sur $\left]0\,;\,\frac23\right[$, négatif sur $\left]\frac23\,;\,1\right]$. Donc $f$ est croissante sur $\left[0\,;\,\frac23\right]$, décroissante sur $\left[\frac23\,;\,1\right]$, et son maximum sur $[0\,;\,1]$ vaut
$$ f\left(\frac23\right) = \frac49 \times \frac13 = \frac{4}{27}. $$
Ainsi, pour tout $x \in [0\,;\,1]$, $x^2(1-x) \le \dfrac{4}{27}$, avec égalité si et seulement si $x = \dfrac23$.

**Exemple 2 (une inégalité retrouvée par optimisation).** Sur $[0\,;\,+\infty[$, soit $f(x) = x e^{-x}$. Alors $f'(x) = (1-x)e^{-x}$, du signe de $1-x$. $f$ croît sur $[0\,;\,1]$, décroît sur $[1\,;\,+\infty[$, et son maximum est $f(1) = \frac1e$. Donc pour tout $x \ge 0$, $x e^{-x} \le \frac1e$, c'est-à-dire $e^x \ge e\,x$. Pour $x < 0$, cette inégalité est encore vraie car $e^x > 0 > ex$. Finalement, pour tout réel $x$, $e^x \ge e\,x$, avec égalité en $x = 1$ : on retrouve l'inégalité de tangente de la section 4.

**Exemple 3 (aire maximale d'un rectangle).** Un rectangle a un périmètre de $20$ cm. Ses côtés mesurent $x$ et $10 - x$ avec $0 < x < 10$ (en cm). Son aire est
$$ A(x) = x(10-x) = 25 - (x-5)^2 \le 25, $$
avec égalité si et seulement si $x = 5$. L'aire maximale est donc $25$ cm$^2$, atteinte pour le carré de côté $5$ cm. Par la dérivée : $A'(x) = 10 - 2x$, qui s'annule en $5$ en changeant de signe de $+$ à $-$.

**Exemple 4 (majoration d'une fraction rationnelle).** Pour $x \in \mathbb{R}$, $f(x) = \frac{x}{x^2+1}$. On a
$$ f'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2} = \frac{1-x^2}{(x^2+1)^2} = \frac{(1-x)(1+x)}{(x^2+1)^2}. $$
$f$ est décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,1]$, décroissante sur $[1\,;\,+\infty[$ ; minimum $f(-1) = -\frac12$, maximum $f(1) = \frac12$. Donc pour tout réel $x$, $\left|\frac{x}{x^2+1}\right| \le \frac12$, soit encore $2|x| \le x^2 + 1$, avec égalité si et seulement si $|x| = 1$.

**Encadrement de $e$.** On a montré (section 6) que $e^x \ge 1 + x + \frac{x^2}{2}$ pour $x \ge 0$, d'où $e \ge 1 + 1 + \frac12 = \frac52 = 2{,}5$. Par ailleurs, l'inégalité $e^u \le \frac{1}{1-u}$ pour $u < 1$ appliquée en $u = \frac13$ donne $e^{1/3} \le \frac{1}{1 - 1/3} = \frac32$, donc
$$ e = \left(e^{1/3}\right)^3 \le \left(\frac32\right)^3 = \frac{27}{8} = 3{,}375. $$
Ainsi $2{,}5 \le e \le 3{,}375$.

**Quand la convexité simplifie l'optimisation.**
- Si $f$ est **convexe** sur un intervalle $I$, tout **minimum local** de $f$ est un **minimum global** ; et sur un segment $[a\,;\,b]$, le **maximum** de $f$ est atteint en $a$ ou en $b$ (une corde est au-dessus de la courbe).
- Si $f$ est **strictement convexe** et $f'(c) = 0$, alors $c$ est l'unique minimum global de $f$ sur $I$.
- Exemple : $f(x) = x + \frac1x$ sur $]0\,;\,+\infty[$ vérifie $f''(x) = \frac{2}{x^3} > 0$ (convexe) et $f'(1) = 0$, donc $f$ atteint en $1$ son minimum global $f(1) = 2$. On retrouve $x + \frac1x \ge 2$ pour $x > 0$, avec égalité en $x = 1$.

> **Réflexe de rédaction.** Pour un extremum sur un intervalle **fermé** $[a\,;\,b]$, ne pas oublier de comparer les valeurs de $f$ aux bornes $a$ et $b$ avec les valeurs aux points critiques : c'est souvent à la borne que se cache le maximum (ou le minimum).`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Oublier le facteur $u'$.** $(\sin(3x+1))' = 3\cos(3x+1)$ et non $\cos(3x+1)$ ; $(e^{x^2})' = 2x e^{x^2}$ et non $e^{x^2}$.
- **Écrire $(f \circ u)' = f' \circ u'$ ou $(uv)' = u'v'$.** La dérivation d'un produit et d'une composée ne fonctionne pas terme à terme.
- **Dériver $\sqrt u$ sans vérifier $u > 0$.** La formule $\left(\sqrt u\right)' = \frac{u'}{2\sqrt u}$ exige $u > 0$ ; pour $u(x) = x^2$, la fonction $\sqrt{x^2} = |x|$ n'est pas dérivable en $0$.
- **Dériver $u^n$ avec $n < 0$ sans exclure $u = 0$.** $(x^{-2})' = -2x^{-3}$ seulement sur $\mathbb{R}^*$.
- **Confondre $f'$ et $f''$.** Le signe de $f'$ donne les variations, le signe de $f''$ donne la convexité. Une fonction strictement croissante peut être concave ($\ln$) ou convexe ($e^x$).
- **Conclure sur la convexité à partir d'un seul point.** $f''(a) \ge 0$ en un point ne prouve rien ; il faut le signe sur tout un intervalle.
- **Croire que $f''(a) = 0$ suffit pour un point d'inflexion.** Pour $f(x) = x^4$, $f''(0) = 0$ mais $f'' \ge 0$ partout : pas d'inflexion. Il faut un **changement de signe** de $f''$.
- **Oublier le domaine dans la recherche d'un point d'inflexion.** Pour $f(x) = \frac1x$, $f''(x) = \frac{2}{x^3}$ change de signe en $0$, mais $0$ n'est pas dans le domaine : pas de point d'inflexion.
- **Appliquer l'inégalité de tangente dans le mauvais sens.** Convexe : $f(x) \ge f(a) + f'(a)(x-a)$ ; concave : $f(x) \le f(a) + f'(a)(x-a)$. Pour $\ln$ (concave), c'est $\ln x \le x - 1$, pas l'inverse.
- **Utiliser une inégalité de tangente hors de son intervalle de validité.** L'inégalité $\ln x \le x - 1$ n'a de sens que pour $x > 0$ ; l'inégalité $\sin x \le x$ se démontre par concavité sur $[0\,;\,\pi]$ seulement, et sur $[-\pi\,;\,0]$ elle est fausse.
- **Étendre $e^x \ge 1 + x + \frac{x^2}{2}$ à tout $\mathbb{R}$.** Elle est fausse pour $x < 0$ (en $x = -1$ : $e^{-1} \approx 0{,}37 < 0{,}5$). De même, $\ln(1+x) \ge x - \frac{x^2}{2}$ est fausse pour $-1 < x < 0$.
- **Inverser le sens en multipliant par $x - a < 0$.** Dans la preuve de l'inégalité des tangentes pour $x < a$, la multiplication par $x - a$ négatif renverse l'inégalité : c'est une source d'erreur classique.
- **Appliquer l'inégalité des cordes à un point hors du segment.** Pour $f$ convexe, $f(x) \le$ corde n'est valable que pour $x \in [a\,;\,b]$ ; en dehors, c'est faux en général (penser à $x^2$).
- **Confondre condition nécessaire et condition suffisante d'extremum.** $f'(c) = 0$ n'entraîne pas un extremum ($x^3$ en $0$). Il faut le changement de signe de $f'$.
- **Oublier de comparer aux bornes.** Sur un intervalle fermé, un extremum global peut être atteint aux extrémités, où $f'$ n'a aucune raison de s'annuler.

> **Réflexe.** Avant de conclure, relis chaque implication en te demandant : « Ai-je le bon domaine ? Le bon signe ? Le bon sens de l'inégalité ? Le cas d'égalité est-il justifié ? »`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Dérivées composées** ($u$ dérivable sur l'intervalle considéré).
- $(u^n)' = n\,u'\,u^{n-1}$ ($n \in \mathbb{N}^*$ ; pour $n < 0$, exiger $u \ne 0$).
- $\left(\sqrt u\right)' = \dfrac{u'}{2\sqrt u}$ ($u > 0$) ; $\left(\dfrac1u\right)' = -\dfrac{u'}{u^2}$ ($u \ne 0$).
- $(e^u)' = u'\,e^u$ ; $(\ln u)' = \dfrac{u'}{u}$ ($u > 0$).
- $(\sin u)' = u'\cos u$ ; $(\cos u)' = -u'\sin u$ ; $(\tan u)' = \dfrac{u'}{\cos^2 u} = u'(1+\tan^2 u)$.

**Dérivées secondes usuelles.**
- $(x^n)'' = n(n-1)x^{n-2}$ ; $(e^{ax})'' = a^2 e^{ax}$.
- $(\ln x)' = \dfrac1x$, $(\ln x)'' = -\dfrac{1}{x^2}$ ; $(\sqrt x)'' = -\dfrac{1}{4x\sqrt x}$.
- $(\sin x)'' = -\sin x$ ; $(\cos x)'' = -\cos x$ ; $(\tan x)'' = \dfrac{2\sin x}{\cos^3 x}$.
- $\left(\dfrac1x\right)'' = \dfrac{2}{x^3}$.

**Convexité.**
- $f$ convexe sur $I$ : pour tous $a, b \in I$, $t \in [0\,;\,1]$, $f((1-t)a+tb) \le (1-t)f(a) + t f(b)$ (corde au-dessus).
- $f$ concave : inégalité renversée (corde en dessous).
- $f$ deux fois dérivable sur $I$ : $f$ convexe $\iff f'' \ge 0$ ; $f$ concave $\iff f'' \le 0$.
- $f'' = 0$ sur $I$ $\iff f$ affine sur $I$.

**Tangentes et cordes.**
- $f$ convexe sur $I$ : pour tous $a, x \in I$, $f(x) \ge f(a) + f'(a)(x-a)$ (courbe au-dessus des tangentes).
- $f$ concave sur $I$ : $f(x) \le f(a) + f'(a)(x-a)$ (courbe en dessous des tangentes).
- $f$ convexe, $a < b$, $x \in [a\,;\,b]$ : $f(x) \le f(a) + \dfrac{f(b)-f(a)}{b-a}(x-a)$.
- $f$ convexe, $a < b < c$ : $\dfrac{f(b)-f(a)}{b-a} \le \dfrac{f(c)-f(b)}{c-b}$.

**Points d'inflexion.**
- $f''$ change de signe en $a$ : point d'inflexion $(a\,;\,f(a))$ ; la tangente traverse la courbe.
- Si $f''$ est continue en $a$ et si $(a\,;\,f(a))$ est un point d'inflexion, alors $f''(a) = 0$ ; la réciproque est fausse ($x^4$ en $0$).
- Cubique $ax^3+bx^2+cx+d$ ($a \ne 0$) : unique point d'inflexion d'abscisse $-\dfrac{b}{3a}$.
- $\sin$ : $(k\pi\,;\,0)$ ; $\cos$ : $\left(\frac{\pi}{2}+k\pi\,;\,0\right)$ ; $\tan$ : $(k\pi\,;\,0)$ ($k \in \mathbb{Z}$).

**Inégalités classiques.**
- $\forall x \in \mathbb{R}$, $e^x \ge 1 + x$ (égalité ssi $x = 0$) ; $e^x \ge e\,x$ (égalité ssi $x = 1$).
- $\forall x \ge 0$, $e^x \ge 1 + x + \dfrac{x^2}{2}$ (égalité ssi $x = 0$).
- $\forall x < 1$, $e^x \le \dfrac{1}{1-x}$ (égalité ssi $x = 0$).
- $\forall x > 0$, $1 - \dfrac1x \le \ln x \le x - 1$ (égalités ssi $x = 1$).
- $\forall t > -1$, $\ln(1+t) \le t$ (égalité ssi $t = 0$).
- $\forall x \ge 0$, $\ln(1+x) \ge x - \dfrac{x^2}{2}$ (égalité ssi $x = 0$).
- $\forall a, b > 0$, $\sqrt{ab} \le \dfrac{a+b}{2}$ (égalité ssi $a = b$).
- $\forall x \ge 0$, $\sin x \le x$ et $\sin x \ge x - \dfrac{x^3}{6}$ (égalités ssi $x = 0$).
- $\forall x \in \mathbb{R}$, $\cos x \ge 1 - \dfrac{x^2}{2}$ (égalité ssi $x = 0$).
- $\forall x \in \left[0\,;\,\frac{\pi}{2}\right[$, $\sin x \le x \le \tan x$.

**Optimisation.**
- Si $f$ dérivable sur un intervalle ouvert et si $f$ admet un extremum local en $c$, alors $f'(c) = 0$ (condition nécessaire seulement ; contre-exemple : $x^3$ en $0$).
- $f$ convexe sur $I$ : tout minimum local est global ; sur $[a\,;\,b]$, le maximum est atteint en $a$ ou en $b$.
- $f$ strictement convexe avec $f'(c) = 0$ : $c$ est l'unique minimum global de $f$ sur $I$.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent parfois le programme strict de Terminale, mais ils sont accessibles avec les outils du chapitre et reviennent très souvent dans les devoirs des grands lycées et les premiers exercices de concours. Chaque résultat est démontré ou clairement justifié.

**A. Dérivée d'une fonction réciproque.**
Soit $f$ dérivable sur un intervalle $I$, strictement monotone, telle que $f'(x) \ne 0$ pour tout $x \in I$. Alors $f^{-1}$ est dérivable sur $J = f(I)$ et, pour tout $y \in J$,
$$ \left(f^{-1}\right)'(y) = \frac{1}{f'\big(f^{-1}(y)\big)}. $$
*Justification.* Posons $x = f^{-1}(y)$. Pour $y' \ne y$ dans $J$, notons $x' = f^{-1}(y')$ ; alors $x' \ne x$ et
$$ \frac{f^{-1}(y') - f^{-1}(y)}{y' - y} = \frac{x' - x}{f(x') - f(x)} = \frac{1}{\dfrac{f(x')-f(x)}{x'-x}}. $$
Quand $y' \to y$, la continuité de $f^{-1}$ donne $x' \to x$, donc le quotient tend vers $1/f'(x)$. $\square$
- En prenant $f = \exp$ et $f^{-1} = \ln$ : $(\ln x)' = \frac{1}{\exp'(\ln x)} = \frac{1}{e^{\ln x}} = \frac1x$.
- En prenant $f(x) = x^2$ sur $]0\,;\,+\infty[$ : $(\sqrt y)' = \frac{1}{2\sqrt y}$.
- **Puissances réelles.** Pour $r \in \mathbb{R}$ et $x > 0$, on définit $x^r = e^{r\ln x}$. Alors $x \mapsto x^r$ est dérivable sur $]0\,;\,+\infty[$ et
$$ (x^r)' = r\,x^{r-1}. $$
En effet, $(e^{r\ln x})' = \frac{r}{x}e^{r\ln x} = r x^{r-1}$. Par exemple, la dérivée de $x^{\sqrt2}$ est $\sqrt2\,x^{\sqrt2 - 1}$.

**B. Dérivées successives et formule de Leibniz.**
Si $u$ et $v$ sont $n$ fois dérivables sur un intervalle $I$, alors $uv$ l'est aussi et
$$ (uv)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} u^{(k)} v^{(n-k)}. $$
*Démonstration par récurrence.* Pour $n = 1$, on retrouve $(uv)' = u'v + uv'$. Si la formule est vraie au rang $n$, dérivons-la :
$$ (uv)^{(n+1)} = \sum_{k=0}^{n} \binom{n}{k} \left( u^{(k+1)} v^{(n-k)} + u^{(k)} v^{(n-k+1)} \right). $$
En décalant l'indice dans la première somme et en utilisant la règle de Pascal $\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$, on obtient la formule au rang $n+1$. $\square$
*Exemple.* Pour $f(x) = x^2 e^x$, on a $u = x^2$ (dérivées $2x$, $2$, puis $0$) et $v = e^x$ (toutes ses dérivées valent $e^x$). Seuls $k = 0, 1, 2$ contribuent :
$$ f^{(n)}(x) = e^x\left(x^2 + 2nx + 2\binom{n}{2}\right) = e^x\big(x^2 + 2nx + n(n-1)\big). $$
Vérification pour $n = 2$ : $f''(x) = e^x(x^2 + 4x + 2)$, ce que l'on obtient aussi en dérivant deux fois $x^2 e^x$.
*Autre exemple.* Pour $f(x) = \ln x$, on montre par récurrence que $f^{(n)}(x) = \frac{(-1)^{n-1}(n-1)!}{x^n}$ pour tout $n \ge 1$ : au rang $1$, $\frac1x = \frac{(-1)^0 0!}{x}$ ; si le résultat est vrai au rang $n$, en dérivant on obtient $(-1)^{n-1}(n-1)! \times (-n)x^{-n-1} = \frac{(-1)^n n!}{x^{n+1}}$.

**C. Convexité d'une composée et inégalité de Jensen.**
Si $u$ est dérivable sur $I$ et $f$ deux fois dérivable sur un intervalle contenant $u(I)$, alors
$$ (f \circ u)'' = f''(u)\,(u')^2 + f'(u)\,u''. $$
*Conséquence.* Si $f$ est **convexe et croissante** sur $J$ et si $u$ est **convexe** sur $I$ avec $u(I) \subset J$, alors $f''(u) \ge 0$, $f'(u) \ge 0$, $u'' \ge 0$, donc $(f \circ u)'' \ge 0$ : $f \circ u$ est convexe. Ainsi $x \mapsto e^{x^2}$ est convexe sur $\mathbb{R}$ (composée de $e^u$ et de $u = x^2$). De même, si $g$ est deux fois dérivable et convexe, alors $x \mapsto e^{g(x)}$ est convexe. Attention : la composée de deux fonctions convexes n'est pas toujours convexe. Par exemple $x \mapsto e^{-x}$ est convexe sur $\mathbb{R}$, $x \mapsto x^2$ est convexe sur $\mathbb{R}$, mais $x \mapsto e^{-x^2}$ vérifie
$$ \left(e^{-x^2}\right)'' = (4x^2 - 2)e^{-x^2}, $$
qui est négatif pour $|x| < \frac{1}{\sqrt2}$ : cette composée n'est pas convexe sur $\mathbb{R}$. Il faut réellement la **croissance** de la fonction extérieure.

**Inégalité de Jensen.** Soit $f$ convexe sur un intervalle $I$, $x_1, \ldots, x_n \in I$ et $\lambda_1, \ldots, \lambda_n \ge 0$ tels que $\lambda_1 + \cdots + \lambda_n = 1$. Alors
$$ f\left(\sum_{i=1}^{n} \lambda_i x_i\right) \le \sum_{i=1}^{n} \lambda_i f(x_i). $$
*Démonstration par récurrence sur $n$.* Pour $n = 2$, c'est la définition. Si la propriété est vraie au rang $n$, soient $\lambda_1, \ldots, \lambda_{n+1}$ de somme $1$. Si $\lambda_{n+1} = 1$, c'est trivial ; sinon, posons $\mu = \lambda_1 + \cdots + \lambda_n = 1 - \lambda_{n+1} > 0$ et $y = \sum_{i=1}^{n} \frac{\lambda_i}{\mu} x_i$. Par l'hypothèse au rang $n$, $f(y) \le \sum_{i=1}^{n} \frac{\lambda_i}{\mu} f(x_i)$. Puis, par le cas $n = 2$,
$$ f\left(\sum_{i=1}^{n+1} \lambda_i x_i\right) = f\big(\mu y + \lambda_{n+1}x_{n+1}\big) \le \mu f(y) + \lambda_{n+1}f(x_{n+1}) \le \sum_{i=1}^{n+1} \lambda_i f(x_i). \quad \square $$

*Application 1 : inégalité arithmético-géométrique générale.* Pour $a_1, \ldots, a_n > 0$, la concavité de $\ln$ et Jensen (avec $- \ln$, convexe, ou directement la version concave) donnent
$$ \ln\left(\frac{a_1 + \cdots + a_n}{n}\right) \ge \frac1n \ln a_1 + \cdots + \frac1n \ln a_n = \ln\left((a_1\cdots a_n)^{1/n}\right), $$
d'où, par croissance de l'exponentielle,
$$ (a_1 a_2 \cdots a_n)^{1/n} \le \frac{a_1 + a_2 + \cdots + a_n}{n}, $$
avec égalité si et seulement si $a_1 = \cdots = a_n$.

*Application 2 : inégalité de Young.* Soient $p, q > 1$ tels que $\frac1p + \frac1q = 1$, et $a, b \ge 0$. Alors
$$ ab \le \frac{a^p}{p} + \frac{b^q}{q}, $$
avec égalité si et seulement si $a^p = b^q$. *Preuve.* Si $a = 0$ ou $b = 0$, c'est vrai. Sinon, posons $x = p\ln a$ et $y = q\ln b$. La convexité de l'exponentielle, avec $t = \frac1p$, donne
$$ \exp\left(\frac{x}{p} + \frac{y}{q}\right) \le \frac1p e^x + \frac1q e^y = \frac{a^p}{p} + \frac{b^q}{q}. $$
Or $\frac{x}{p} + \frac{y}{q} = \ln a + \ln b = \ln(ab)$, donc le membre de gauche vaut $ab$. L'égalité dans l'inégalité de convexité a lieu si et seulement si $x = y$, c'est-à-dire $a^p = b^q$.

**D. Points d'inflexion : le critère d'ordre 3 et un exemple sans dérivée seconde.**
Si $f$ est trois fois dérivable sur $I$ et $a \in I$ vérifie $f''(a) = 0$ et $f'''(a) \ne 0$, alors $(a\,;\,f(a))$ est un point d'inflexion. En effet, le développement de Taylor-Young à l'ordre 3 (hors programme, mais classique) s'écrit
$$ f(x) = f(a) + f'(a)(x-a) + \frac{f''(a)}{2}(x-a)^2 + \frac{f'''(a)}{6}(x-a)^3 + o\big((x-a)^3\big). $$
Comme $f''(a) = 0$, la différence $f(x) - \big(f(a) + f'(a)(x-a)\big)$ a le signe de $\frac{f'''(a)}{6}(x-a)^3$ pour $x$ voisin de $a$ : elle change de signe en $a$. Comme $f''(x) = f''(a) + f'''(a)(x-a) + o(x-a) = f'''(a)(x-a) + o(x-a)$, $f''$ change aussi de signe en $a$.
*Exemple sans $f''(0)$.* Soit $f(x) = x|x|$, c'est-à-dire $f(x) = x^2$ si $x \ge 0$ et $f(x) = -x^2$ si $x < 0$. Pour $x \ne 0$, $f'(x) = 2|x|$ ; en $0$, $\frac{f(h)-f(0)}{h} = |h| \to 0$, donc $f'(0) = 0$. Ainsi $f'(x) = 2|x|$ n'est pas dérivable en $0$, mais $f''(x) = 2$ pour $x > 0$ et $f''(x) = -2$ pour $x < 0$ : la concavité change en $0$, qui est bien un point d'inflexion, sans que $f''(0)$ existe. La condition « $f''(a) = 0$ » suppose donc $f''$ définie et continue en $a$.

**E. Inégalités fines : la cascade des développements.**
Pour tout $x \ge 0$ :
$$ x - \frac{x^2}{2} \le \ln(1+x) \le x - \frac{x^2}{2} + \frac{x^3}{3}, $$
$$ x - \frac{x^3}{6} \le \sin x \le x, \qquad 1 - \frac{x^2}{2} \le \cos x \le 1 - \frac{x^2}{2} + \frac{x^4}{24}. $$
Les inégalités de gauche ont été démontrées dans le cours. Pour $\ln(1+x) \le x - \frac{x^2}{2} + \frac{x^3}{3}$, posons $g(x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \ln(1+x)$. Alors
$$ g'(x) = 1 - x + x^2 - \frac{1}{1+x} = \frac{(1-x+x^2)(1+x) - 1}{1+x} = \frac{x^3}{1+x} \ge 0, $$
et $g(0) = 0$, d'où $g(x) \ge 0$. Pour $\cos x \le 1 - \frac{x^2}{2} + \frac{x^4}{24}$, posons $k(x) = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cos x$ ; alors $k'(x) = -x + \frac{x^3}{6} + \sin x \ge 0$ d'après $\sin x \ge x - \frac{x^3}{6}$, et $k(0) = 0$. Pour $x \le 0$, on utilise la parité de $\cos$ et le fait que $\sin x \le x$ n'est vraie que pour $x \ge 0$.

**F. Convexité et minimum global.**
Soit $f$ dérivable et convexe sur un intervalle $I$, et $c$ un point **intérieur** à $I$. Alors $f(c)$ est le minimum global de $f$ sur $I$ si et seulement si $f'(c) = 0$. En effet, si $f'(c) = 0$, l'inégalité des tangentes donne $f(x) \ge f(c)$ pour tout $x \in I$. Réciproquement, si $f$ admet un minimum global en $c$ et si $c$ est intérieur à $I$, le théorème de la section 8 donne $f'(c) = 0$ ; si $c$ est une borne de $I$, on ne peut rien dire de $f'(c)$ (exemple : $x^2$ sur $[1\,;\,2]$, minimum en $1$ avec $f'(1) = 2$).
*Application.* Soit $f(x) = x + \frac1x$ sur $]0\,;\,+\infty[$. On a $f''(x) = \frac{2}{x^3} > 0$ et $f'(1) = 0$ : $f$ admet en $1$ son minimum global, qui vaut $2$. D'où $x + \frac1x \ge 2$ pour tout $x > 0$. Plus généralement, pour $a > 0$ et $x > 0$, $x + \frac{a}{x} \ge 2\sqrt a$ (minimum en $\sqrt a$).

> **Conseil de travail niveau LLG.** Pour chaque inégalité classique, savoir refaire la preuve « en tangente » (deux lignes) et la preuve « par étude de fonction » (plus longue mais qui donne le cas d'égalité). Savoir aussi énoncer la condition d'égalité : les devoirs la demandent presque systématiquement.`,
      },
    ],
    methods: [
      {
        title: "Dériver une fonction composée",
        body: r`1. Écrire la fonction comme $f \circ u$ : identifier la fonction intérieure $u$ et la fonction extérieure $f$.
2. Vérifier les hypothèses de dérivabilité : $u$ dérivable sur l'intervalle d'étude, $f$ dérivable sur $u(I)$ ; pour $\sqrt u$ exiger $u > 0$, pour $\ln u$ exiger $u > 0$, pour $\frac1u$ exiger $u \ne 0$.
3. Calculer $u'$ et $f'(t)$.
4. Remplacer $t$ par $u(x)$ dans $f'(t)$, puis multiplier par $u'(x)$.
5. Simplifier, contrôler le domaine et vérifier le résultat sur un point test si possible.

**Exemple.** Dériver $F(x) = \ln\left(x + \sqrt{x^2+1}\right)$ sur $\mathbb{R}$.
- Pour tout $x$, $\sqrt{x^2+1} > |x| \ge -x$, donc $u(x) = x + \sqrt{x^2+1} > 0$ : $F$ est définie et dérivable sur $\mathbb{R}$.
- $u'(x) = 1 + \dfrac{x}{\sqrt{x^2+1}} = \dfrac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}} = \dfrac{u(x)}{\sqrt{x^2+1}}$.
- $F'(x) = \dfrac{u'(x)}{u(x)} = \dfrac{1}{\sqrt{x^2+1}}$.

On vérifie la cohérence : pour $x$ grand, $F'(x) \approx \frac1x > 0$, ce qui est le signe attendu.`,
      },
      {
        title: "Calculer des dérivées successives",
        body: r`1. Calculer $f'$, puis $f'' = (f')'$, en factorisant à chaque étape.
2. Dériver autant de fois que nécessaire pour faire apparaître une régularité (polynôme de degré décroissant, $e^x$ ou $e^{ax}$ en facteur, cycle de période 2 ou 4).
3. Conjecturer la formule générale $f^{(n)}$.
4. La démontrer par récurrence sur $n \ge 1$ si l'énoncé demande la dérivée $n$-ième.

**Exemple.** Soit $f(x) = x^2 e^x$. Montrons que $f^{(n)}(x) = e^x\big(x^2 + 2nx + n(n-1)\big)$ pour tout $n \ge 1$.
- $f'(x) = (x^2+2x)e^x$, $f''(x) = (x^2+4x+2)e^x$, $f'''(x) = (x^2+6x+6)e^x$.
- Initialisation : pour $n = 1$, $e^x(x^2+2x+0) = (x^2+2x)e^x = f'(x)$.
- Hérédité : supposons $f^{(n)}(x) = e^x(x^2 + 2nx + n(n-1))$. Alors
$$ f^{(n+1)}(x) = e^x\big(x^2 + 2nx + n(n-1)\big) + e^x(2x + 2n) = e^x\big(x^2 + 2(n+1)x + n^2 + n\big), $$
et $n^2 + n = (n+1)n$. La formule est donc vraie au rang $n+1$.
- Conclusion : pour tout $n \ge 1$, $f^{(n)}(x) = e^x\big(x^2 + 2nx + n(n-1)\big)$.`,
      },
      {
        title: "Étudier la convexité d'une fonction",
        body: r`1. Déterminer le domaine de définition et de dérivabilité, et préciser les intervalles d'étude.
2. Calculer $f'$ puis $f''$.
3. Factoriser $f''$ et étudier son signe (tableau de signes).
4. En déduire : convexité là où $f'' \ge 0$, concavité là où $f'' \le 0$.
5. Repérer les points où $f''$ change de signe : ce sont les abscisses des points d'inflexion ; calculer leurs ordonnées.

**Exemple.** Soit $f(x) = (x+1)e^{-x}$ sur $\mathbb{R}$. Montrer que $f$ est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$, et préciser son point d'inflexion.
- $f'(x) = 1 \cdot e^{-x} + (x+1)(-e^{-x}) = -x e^{-x}$.
- $f''(x) = -e^{-x} + (-x)(-e^{-x}) = (x-1)e^{-x}$.
- Comme $e^{-x} > 0$, $f''(x)$ a le signe de $x-1$ : $f'' < 0$ sur $]-\infty\,;\,1[$ et $f'' > 0$ sur $]1\,;\,+\infty[$.
- Donc $f$ est concave sur $]-\infty\,;\,1]$, convexe sur $[1\,;\,+\infty[$, et $f''$ change de signe en $1$ : point d'inflexion $\big(1\,;\,f(1)\big) = (1\,;\,2e^{-1})$.
- Contrôle : $f' > 0$ sur $]-\infty\,;\,0[$, $f' < 0$ sur $]0\,;\,+\infty[$ : $f$ est croissante puis décroissante, maximum en $0$ de valeur $f(0) = 1$ ; elle est concave avant $1$ (maximum « arrondi »), puis convexe après.`,
      },
      {
        title: "Démontrer une inégalité avec une tangente",
        body: r`1. Mettre l'inégalité sous la forme $f(x) \ge T(x)$ (ou $f(x) \le T(x)$) pour $x$ dans un intervalle $I$.
2. Reconnaître $T$ comme l'équation de la tangente à la courbe de $f$ en un point $a$ : vérifier que $T(x) = f(a) + f'(a)(x-a)$.
3. Justifier que $f$ est convexe sur $I$ ($f'' \ge 0$) pour l'inégalité $\ge$, ou concave ($f'' \le 0$) pour l'inégalité $\le$.
4. Conclure par le théorème de l'inégalité des tangentes.
5. Donner le cas d'égalité (en général $x = a$ si $f$ est strictement convexe ou concave).

**Exemple.** Montrer que pour tout $x > 0$, $\sqrt{x} \le \dfrac{x+1}{2}$, avec égalité si et seulement si $x = 1$.
- La fonction $f(x) = \sqrt{x}$ est deux fois dérivable sur $]0\,;\,+\infty[$ avec $f''(x) = -\dfrac{1}{4x\sqrt x} < 0$ : elle est **concave** sur $]0\,;\,+\infty[$.
- Sa tangente au point $a = 1$ est $y = f(1) + f'(1)(x-1) = 1 + \frac12(x-1) = \dfrac{x+1}{2}$.
- Une fonction concave étant en dessous de chacune de ses tangentes, on a $\sqrt{x} \le \dfrac{x+1}{2}$ pour tout $x > 0$.
- Comme $f'' < 0$ partout, $f$ est strictement concave : l'égalité $f(x) = T(x)$ n'a lieu qu'en $x = 1$. (Vérification directe : $\frac{x+1}{2} - \sqrt x = \frac{(\sqrt x - 1)^2}{2} \ge 0$.)`,
      },
      {
        title: "Déterminer un point d'inflexion",
        body: r`1. Donner le domaine de définition et calculer $f'$ puis $f''$.
2. Factoriser $f''$ et dresser son tableau de signes sur le domaine.
3. Repérer les abscisses où $f''$ s'annule **en changeant de signe** : ce sont les seules candidates.
4. Calculer l'ordonnée $f(a)$ et conclure : le point $\big(a\,;\,f(a)\big)$ est un point d'inflexion.
5. Si $f''(a) = 0$ sans changement de signe, conclure qu'il n'y a pas de point d'inflexion en $a$. Si $a$ n'est pas dans le domaine, il n'y a pas de point d'inflexion.

**Exemple.** Soit $f(x) = x e^x$ sur $\mathbb{R}$. Déterminer les points d'inflexion de sa courbe.
- $f'(x) = e^x + x e^x = (x+1)e^x$.
- $f''(x) = e^x + (x+1)e^x = (x+2)e^x$.
- Comme $e^x > 0$, $f''(x) < 0$ pour $x < -2$ et $f''(x) > 0$ pour $x > -2$ : $f''$ change de signe en $-2$.
- $f(-2) = -2e^{-2}$. La courbe admet donc un unique point d'inflexion : $\left(-2\,;\,-2e^{-2}\right)$.
- Contrôle : $f$ est convexe sur $[-2\,;\,+\infty[$ et concave sur $]-\infty\,;\,-2]$ ; $f'$ s'annule en $-1$ (minimum de $f$, de valeur $f(-1) = -e^{-1}$), ce qui est cohérent avec le fait que le point d'inflexion est à gauche du minimum.`,
      },
      {
        title: "Résoudre un problème d'optimisation",
        body: r`1. Traduire le problème par une fonction $f$ d'une seule variable $x$, en précisant l'intervalle $I$ des valeurs possibles.
2. Justifier l'existence d'un extremum (continuité sur un segment, ou limites aux bornes de l'intervalle ouvert).
3. Calculer $f'(x)$, factoriser et étudier le signe de $f'$ sur $I$.
4. Dresser le tableau de variations complet ; si $I$ est un segment, calculer aussi $f$ aux bornes.
5. Conclure : valeur de l'extremum, valeur de $x$ correspondante, caractère global, et vérifier la cohérence avec les contraintes.

**Exemple.** Étudier les extremums de $f(x) = x^3 - 3x + 2$ sur $[-2\,;\,2]$.
- $f$ est dérivable sur $[-2\,;\,2]$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.
- Tableau de signes de $f'$ : positif sur $[-2\,;\,-1[$, négatif sur $]-1\,;\,1[$, positif sur $]1\,;\,2]$.
- $f$ est donc croissante sur $[-2\,;\,-1]$, décroissante sur $[-1\,;\,1]$, croissante sur $[1\,;\,2]$.
- Valeurs : $f(-2) = -8 + 6 + 2 = 0$, $f(-1) = -1 + 3 + 2 = 4$, $f(1) = 1 - 3 + 2 = 0$, $f(2) = 8 - 6 + 2 = 4$.
- Bilan : le maximum de $f$ sur $[-2\,;\,2]$ vaut $4$, atteint en $x = -1$ et en $x = 2$ ; le minimum vaut $0$, atteint en $x = 1$ et en $x = -2$. Le maximum n'est pas atteint en un seul point, et le minimum est atteint à la fois en un point critique et à une borne : la comparaison avec les bornes était indispensable.`,
      },
      {
        title: "Étudier une fonction trigonométrique",
        body: r`1. Se placer sur un intervalle d'étude naturel (souvent $[0\,;\,2\pi]$ ou $[0\,;\,\pi]$), en utilisant périodes et parités pour réduire.
2. Calculer $f'$ et étudier son signe pour les variations.
3. Calculer $f''$ et étudier son signe pour la convexité ; les dérivées seconde de $\sin$ et $\cos$ sont $-\sin$ et $-\cos$.
4. Réinvestir les inégalités classiques ($\sin x \le x$, $\cos x \ge 1 - \frac{x^2}{2}$) lorsque c'est utile.
5. Conclure : tableau de variations, intervalles de convexité, points d'inflexion.

**Exemple.** Étudier la convexité de $f(x) = \cos x$ sur $[0\,;\,2\pi]$ et préciser ses points d'inflexion.
- $f'(x) = -\sin x$ et $f''(x) = -\cos x$.
- Sur $[0\,;\,2\pi]$, $f''(x) \ge 0$ équivaut à $\cos x \le 0$, c'est-à-dire $x \in \left[\frac{\pi}{2}\,;\,\frac{3\pi}{2}\right]$ ; $f''(x) \le 0$ équivaut à $x \in \left[0\,;\,\frac{\pi}{2}\right] \cup \left[\frac{3\pi}{2}\,;\,2\pi\right]$.
- Donc $f$ est concave sur $\left[0\,;\,\frac{\pi}{2}\right]$, convexe sur $\left[\frac{\pi}{2}\,;\,\frac{3\pi}{2}\right]$, concave sur $\left[\frac{3\pi}{2}\,;\,2\pi\right]$.
- $f''$ change de signe en $\frac{\pi}{2}$ et en $\frac{3\pi}{2}$ : points d'inflexion $\left(\frac{\pi}{2}\,;\,0\right)$ et $\left(\frac{3\pi}{2}\,;\,0\right)$.`,
      },
    ],
  },
  "tle-logarithme": {
    objectives: [
      "Utiliser la définition du logarithme népérien comme réciproque de l'exponentielle et les égalités $\\ln(e^x) = x$ et $e^{\\ln x} = x$",
      "Transformer une expression avec le logarithme népérien en utilisant les propriétés algébriques",
      "Dériver $\\ln x$ et $\\ln(u(x))$, étudier les variations d'une fonction contenant un logarithme",
      "Calculer les limites de $\\ln$ aux bornes de son domaine et appliquer les croissances comparées",
      "Résoudre une équation ou une inéquation logarithmique en vérifiant l'appartenance des solutions au domaine",
      "Utiliser le logarithme décimal et ses applications au nombre de chiffres d'un entier",
      "Démontrer les inégalités classiques $\\ln x \\le x-1$, $\\ln(1+x) \\le x$ et $\\ln x \\ge 1 - \\frac{1}{x}$",
      "Rédiger une étude complète de fonction avec $\\ln(u)$ : domaine, limites, dérivée, variations, courbe",
    ],
    sections: [
      {
        title: "Introduction : le logarithme, ou l'art de transformer les produits en sommes",
        body: r`Le logarithme népérien répond à une question naturelle : peut-on **inverser** la fonction exponentielle ? La fonction $\exp$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x\to-\infty} e^x = 0$ et $\lim_{x\to+\infty} e^x = +\infty$. Elle prend donc chaque valeur strictement positive une fois et une seule : il existe une fonction réciproque, définie sur $]0\,;\,+\infty[$, qui à un nombre $x > 0$ associe l'unique réel $y$ tel que $e^y = x$. C'est le **logarithme népérien**, noté $\ln$.

Historiquement, le mot « logarithme » (des mots grecs *logos*, « rapport », et *arithmos*, « nombre ») désigne l'idée de Napier (au début du XVIIe siècle) : remplacer les multiplications par des additions, en associant à chaque nombre un « exposant » que l'on ajoute. Les propriétés algébriques du chapitre — $\ln(ab) = \ln a + \ln b$ — sont exactement la traduction moderne de cette idée.

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) attendent que tu saches **tout démontrer** : les propriétés algébriques à partir de la dérivée, la dérivée de $\ln$, les limites à partir de l'inégalité $\ln x \le x - 1$, les croissances comparées, et que tu rédiges une étude de fonction avec $\ln$ sans oublier le domaine.

**Prérequis.**
- La fonction exponentielle : définition, propriétés algébriques, dérivée $(e^x)' = e^x$, stricte croissance, limites $e^x \to 0$ en $-\infty$ et $e^x \to +\infty$ en $+\infty$, croissances comparées $\frac{e^x}{x^n} \to +\infty$.
- La dérivation, y compris les fonctions composées $(e^u)' = u'e^u$.
- Le théorème des valeurs intermédiaires et son corollaire de bijection pour une fonction continue strictement monotone.
- La résolution d'équations et d'inéquations du premier et du second degré.

**Ce que tu dois savoir faire à la fin du chapitre.** Utiliser $\ln(e^x) = x$ et $e^{\ln x} = x$ sans erreur ; transformer une expression avec les propriétés algébriques ; dériver $\ln x$ et $\ln(u)$ ; calculer les limites de $\ln$ en $0$ et en $+\infty$ et lever les indéterminations par les croissances comparées ; résoudre des équations et inéquations logarithmiques en contrôlant le domaine ; étudier une fonction contenant $\ln$ ; utiliser le logarithme décimal.`,
      },
      {
        title: "1. Définition du logarithme népérien",
        body: r`**Théorème et définition.** La fonction exponentielle est continue et strictement croissante sur $\mathbb{R}$, avec
$$ \lim_{x\to-\infty} e^x = 0, \qquad \lim_{x\to+\infty} e^x = +\infty. $$
D'après le corollaire du théorème des valeurs intermédiaires, elle réalise une **bijection** de $\mathbb{R}$ sur $]0\,;\,+\infty[$ : tout réel strictement positif $x$ est l'image d'un unique réel $y$. Ce réel $y$ est appelé le **logarithme népérien de $x$** et noté $\ln x$. On définit ainsi la fonction $\ln : ]0\,;\,+\infty[ \to \mathbb{R}$ par
$$ \ln x = y \iff e^y = x \qquad (x > 0,\ y \in \mathbb{R}). $$
On dit que $\ln$ est la **fonction réciproque** de $\exp$.

**Équivalences fondamentales.** Pour tout $x > 0$ et tout $y \in \mathbb{R}$ :
$$ \ln(e^y) = y, \qquad e^{\ln x} = x, \qquad \ln x = y \iff e^y = x. $$
Autrement dit, les deux fonctions $\exp$ et $\ln$ se « neutralisent » : chaque fois que $e^{\ln x}$ ou $\ln(e^x)$ apparaît, on peut simplifier, à condition de respecter le domaine.

**Valeurs particulières.**
- $\ln 1 = 0$, car $e^0 = 1$.
- $\ln e = 1$, car $e^1 = e$.
- $\ln e^n = n$ pour tout $n \in \mathbb{Z}$ ; en particulier $\ln(e^{-1}) = -1$ et $\ln\sqrt e = \frac12$.
- Valeurs approchées : $e \approx 2{,}718$, $\ln 2 \approx 0{,}693$, $\ln 3 \approx 1{,}099$, $\ln 10 \approx 2{,}303$.

**Signe de $\ln x$.** La stricte croissance de l'exponentielle donne, pour $x > 0$ :
$$ \begin{cases} \ln x > 0 & \text{si } x > 1, \\ \ln x = 0 & \text{si } x = 1, \\ \ln x < 0 & \text{si } 0 < x < 1. \end{cases} $$
En effet, $x > 1$ équivaut à $e^{\ln x} > e^0 = 1$, ce qui équivaut à $\ln x > 0$ puisque $\exp$ est strictement croissante. Ce tableau de signe est la source de la plupart des erreurs d'inéquations : **le signe de $\ln x$ dépend de la position de $x$ par rapport à $1$, pas par rapport à $0$.**

**Propriétés de la fonction $\ln$.**
- $\ln$ est **strictement croissante** sur $]0\,;\,+\infty[$ : si $0 < a < b$, alors $e^{\ln a} < e^{\ln b}$ donne $\ln a < \ln b$.
- $\ln$ est **continue** sur $]0\,;\,+\infty[$ : la réciproque d'une fonction continue strictement monotone sur un intervalle est continue sur son intervalle image.
- $\ln$ est une **bijection** de $]0\,;\,+\infty[$ sur $\mathbb{R}$ : tout réel $y$ admet un unique antécédent $x = e^y$, et $\ln(e^y) = y$.

**Équivalences de comparaison.** Pour $a, b > 0$ :
$$ \ln a = \ln b \iff a = b, \qquad \ln a < \ln b \iff a < b, \qquad \ln a \le \ln b \iff a \le b. $$
En particulier, pour tout réel $c$ et tout $x > 0$ :
$$ \ln x = c \iff x = e^c, \qquad \ln x \le c \iff 0 < x \le e^c. $$
Ces équivalences viennent de la stricte croissance de $\ln$ et du fait que $\ln(e^c) = c$.

**Exemples immédiats.**
- Résoudre $\ln x = 3$ : $x = e^3$.
- Simplifier $e^{\ln 5} = 5$, $\ln(e^4) = 4$, $\ln(e^{2x-1}) = 2x-1$ pour tout $x \in \mathbb{R}$.
- Attention : $\ln(x^2)$ n'est pas défini pour $x = 0$ ; son domaine est $\mathbb{R}^*$, et $\ln(x^2) = 2\ln|x|$ (voir section 2).
- Comparer $\ln 2$ et $\ln 3$ : $2 < 3$ donc $\ln 2 < \ln 3$. Comparer $\ln\frac12$ et $\ln\frac13$ : $\frac13 < \frac12$ donc $\ln\frac13 < \ln\frac12$ (les deux sont négatifs : $\ln\frac12 \approx -0{,}693$ et $\ln\frac13 \approx -1{,}099$).

> **Piège de lecture.** $\ln x$ n'existe que pour $x > 0$ : écrire $\ln(-2)$ ou $\ln 0$ n'a aucun sens. En particulier, l'équation $\ln x = 0$ a pour unique solution $x = 1$ (et non $x = 0$), et l'inéquation $\ln x < 0$ a pour ensemble de solutions $]0\,;\,1[$ (et non $]-\infty\,;\,1[$).`,
      },
      {
        title: "2. Propriétés algébriques du logarithme népérien",
        body: r`Le logarithme népérien transforme les produits en sommes, les quotients en différences et les puissances en multiples. C'est sa raison d'être.

**Théorème.** Pour tous réels $a, b > 0$ et tout entier $n \in \mathbb{Z}$ :
$$ \ln(ab) = \ln a + \ln b, \qquad \ln\frac{a}{b} = \ln a - \ln b, \qquad \ln\frac{1}{b} = -\ln b, \qquad \ln(a^n) = n\ln a, \qquad \ln\sqrt a = \frac12\ln a. $$

**Démonstration de $\ln(ab) = \ln a + \ln b$.** Fixons $a > 0$ et considérons, pour $x > 0$,
$$ g(x) = \ln(ax) - \ln a. $$
La fonction $x \mapsto ax$ est dérivable et strictement positive sur $]0\,;\,+\infty[$, donc $x \mapsto \ln(ax)$ est dérivable avec pour dérivée $\frac{a}{ax} = \frac1x$. Ainsi $g$ a la même dérivée que $\ln$ sur l'intervalle $]0\,;\,+\infty[$ : leur différence $g - \ln$ est constante sur cet intervalle. En $x = 1$, cette différence vaut
$$ g(1) - \ln 1 = (\ln a - \ln a) - 0 = 0. $$
Donc $g(x) - \ln x = 0$ pour tout $x > 0$, c'est-à-dire $\ln(ax) = \ln a + \ln x$. En prenant $x = b$, on obtient la première formule. $\square$

**Démonstration des autres formules.**
- *Quotient :* pour $a, b > 0$, on a $b \times \frac{a}{b} = a$, donc $\ln b + \ln\frac{a}{b} = \ln a$, d'où $\ln\frac{a}{b} = \ln a - \ln b$.
- *Inverse :* avec $a = 1$ dans la formule du quotient : $\ln\frac1b = \ln 1 - \ln b = -\ln b$.
- *Puissance entière positive :* pour $n \in \mathbb{N}$, par récurrence : $\ln(a^0) = \ln 1 = 0 = 0 \times \ln a$, et si $\ln(a^n) = n\ln a$, alors $\ln(a^{n+1}) = \ln(a^n \cdot a) = \ln(a^n) + \ln a = (n+1)\ln a$.
- *Puissance entière négative :* pour $n \in \mathbb{N}^*$, $\ln(a^{-n}) = \ln\frac{1}{a^n} = -\ln(a^n) = -n\ln a$.
- *Racine carrée :* pour $a > 0$, $\ln a = \ln(\sqrt a \cdot \sqrt a) = 2\ln\sqrt a$, donc $\ln\sqrt a = \frac12\ln a$.
- *Puissances rationnelles :* plus généralement, pour $r \in \mathbb{Q}$, $a^r = e^{r\ln a}$ et donc $\ln(a^r) = r\ln a$ (admis ici, revu en approfondissement). Pour $a > 0$ et $n \in \mathbb{N}^*$, $\ln(a^{1/n}) = \frac1n\ln a$.

**Conséquences pratiques.** Pour $a, b > 0$ :
- $\ln(a^2) = 2\ln a$, $\ln(a^3) = 3\ln a$, $\ln(1/a) = -\ln a$, $\ln(a/b) = -\ln(b/a)$ ;
- $\ln(ab) = 0 \iff ab = 1 \iff b = \frac1a$ ;
- pour $x \in \mathbb{R}^*$, $\ln(x^2) = 2\ln|x|$ : en effet $x^2 = |x|^2$ et $|x| > 0$. En particulier, pour $x < 0$, $\ln(x^2) \ne 2\ln x$ (le membre de droite n'existe pas).

**Ce qu'il ne faut JAMAIS faire.** Il n'existe **aucune formule** pour $\ln(a+b)$ ni pour $\ln(a-b)$ ni pour $\ln(a^2 + b^2)$. Le logarithme ne « se distribue » ni sur l'addition ni sur la soustraction. Par exemple,
$$ \ln(1+1) = \ln 2 \approx 0{,}693, \qquad \text{alors que} \qquad \ln 1 + \ln 1 = 0. $$
De même, $\ln(a+b)$ n'est en général ni $\ln a + \ln b$, ni $\ln a \cdot \ln b$, ni $\frac{\ln a}{\ln b}$.

**Exemples résolus.**
- Simplifier $A = \ln 8 + \ln 4 - \ln 2$ :
$$ A = \ln\frac{8 \times 4}{2} = \ln 16 = \ln(2^4) = 4\ln 2. $$
- Simplifier $B = \ln\frac{1}{4} - 2\ln 2$ :
$$ B = -\ln 4 - 2\ln 2 = -2\ln 2 - 2\ln 2 = -4\ln 2 = -\ln 16. $$
- Simplifier $C = \ln 3 - \ln\frac13$ : $C = \ln 3 - (-\ln 3) = 2\ln 3 = \ln 9$.
- Simplifier $D = \ln(\sqrt3 + 1) + \ln(\sqrt3 - 1)$ : les deux arguments sont strictement positifs, et $(\sqrt3+1)(\sqrt3-1) = 3 - 1 = 2$, donc $D = \ln 2$.
- Écrire $\ln(4x) + 2\ln x$ sous la forme d'un seul logarithme pour $x > 0$ :
$$ \ln(4x) + 2\ln x = \ln(4x) + \ln(x^2) = \ln(4x^3). $$
- Simplifier $\ln(e^{2}\cdot e^{-5})$ : $\ln(e^{-3}) = -3$.
- **Réduction de moitié (dilution) :** une concentration est divisée par $2$ à chaque étape ; au bout de $n$ étapes, elle vaut $C_0/2^n$, et $\ln(C_0/2^n) = \ln C_0 - n\ln 2$.

> **Erreur classique.** Écrire $\ln(x+1) = \ln x + \ln 1 = \ln x$ : c'est faux (les deux membres ont même dérivée ? non : le premier a pour dérivée $\frac{1}{x+1}$, le second $\frac1x$). Vérifier toujours les formules sur un exemple numérique avant de les utiliser.`,
      },
      {
        title: "3. Étude de la fonction ln : dérivée, variations, limites",
        body: r`**Théorème (dérivée).** La fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$ et
$$ (\ln x)' = \frac{1}{x}. $$

**Démonstration.** Soit $x > 0$. On a $e^{\ln x} = x$. Si l'on admet que $\ln$ est dérivable sur $]0\,;\,+\infty[$ (la réciproque d'une fonction dérivable dont la dérivée ne s'annule pas est dérivable), la dérivation de l'identité $e^{\ln x} = x$ comme fonction composée donne
$$ e^{\ln x} \times (\ln x)' = 1, \qquad \text{soit} \qquad x\,(\ln x)' = 1, \qquad \text{d'où} \qquad (\ln x)' = \frac1x. \quad \square $$
On peut aussi retrouver ce résultat par la formule de dérivation d'une réciproque : $(\ln x)' = \frac{1}{\exp'(\ln x)} = \frac{1}{e^{\ln x}} = \frac1x$.

**Variations.** Pour tout $x > 0$, $\frac1x > 0$ : la fonction $\ln$ est **strictement croissante** sur $]0\,;\,+\infty[$. Son tableau de variations est donc :

- $x$ varie dans $]0\,;\,+\infty[$ ;
- $\ln x$ croît strictement de $-\infty$ à $+\infty$ ;
- $\ln$ s'annule en $x = 1$, avec $\ln x < 0$ sur $]0\,;\,1[$ et $\ln x > 0$ sur $]1\,;\,+\infty[$.

**Limites aux bornes.**
$$ \lim_{x\to 0^+} \ln x = -\infty, \qquad \lim_{x\to+\infty} \ln x = +\infty. $$

*Démonstration.* Pour $n \in \mathbb{N}$, on a $\ln(2^n) = n\ln 2$. Comme $\ln 2 > 0$ (car $2 > 1$ et $\ln$ est croissante), $n\ln 2 \to +\infty$ quand $n \to +\infty$. Pour tout $x \ge 2^n$, la croissance de $\ln$ donne $\ln x \ge n\ln 2$. Fixons un réel $M$ quelconque : choisissons $n$ tel que $n\ln 2 > M$ ; alors pour tout $x \ge 2^n$, $\ln x > M$. C'est bien dire que $\lim_{x\to+\infty} \ln x = +\infty$. Enfin, pour $x \to 0^+$, on pose $t = \frac1x \to +\infty$ : $\ln x = \ln\frac1t = -\ln t \to -\infty$. $\square$

**Interprétation graphique.** La courbe de $\ln$, dans un repère orthonormé, est la **symétrique** de la courbe de $\exp$ par rapport à la droite $y = x$ (propriété générale des courbes d'une fonction et de sa réciproque). Elle passe par les points $(1\,;\,0)$ et $(e\,;\,1)$. L'axe des ordonnées, d'équation $x = 0$, est **asymptote verticale** à la courbe : $\lim_{x\to 0^+} \ln x = -\infty$. En revanche, il n'y a **pas d'asymptote horizontale** : $\ln x \to +\infty$ quand $x \to +\infty$.

**Tangente en $1$ et tangente en $e$.**
- En $1$ : $\ln 1 = 0$ et $(\ln)' (1) = 1$, donc la tangente est $y = x - 1$. Elle coupe l'axe des abscisses en $1$ et a pour pente $1$.
- En $e$ : $\ln e = 1$ et $(\ln)'(e) = \frac1e$, donc la tangente est $y = 1 + \frac1e(x - e) = \frac{x}{e}$.

**Convexité.** La dérivée seconde est $\left(\frac1x\right)' = -\frac{1}{x^2} < 0$ pour tout $x > 0$. La fonction $\ln$ est donc **strictement concave** sur $]0\,;\,+\infty[$. Géométriquement : sa courbe est **en dessous** de chacune de ses tangentes et **au-dessus** de chacune de ses cordes. En particulier, l'inégalité de la tangente en $1$ donne
$$ \text{pour tout } x > 0, \qquad \ln x \le x - 1, $$
avec égalité si et seulement si $x = 1$. De la tangente en $e$ on tire aussi $\ln x \le \frac{x}{e}$ pour tout $x > 0$ (avec égalité en $x = e$) ; nous retrouverons cette inégalité comme conséquence de l'étude de $\frac{\ln x}{x}$.

**Allure et valeurs remarquables.** Voici quelques points de la courbe : $(1\,;\,0)$, $(e\,;\,1) \approx (2{,}718\,;\,1)$, $(2\,;\,0{,}693)$ et $(10\,;\,2{,}303)$. La courbe monte de plus en plus lentement : entre $1$ et $2$, elle gagne $0{,}69$ d'ordonnée, alors que pour multiplier l'ordonnée par $10$ il faut multiplier l'abscisse par environ $e^{10} \approx 22\,000$.

> **À retenir.** $(\ln x)' = \frac1x$ pour $x > 0$ ; $\ln$ est strictement croissante et strictement concave sur $]0\,;\,+\infty[$ ; $\lim_{x\to 0^+}\ln x = -\infty$ et $\lim_{x\to+\infty}\ln x = +\infty$ ; asymptote verticale $x = 0$.`,
      },
      {
        title: "4. Croissances comparées et limites de référence",
        body: r`En $+\infty$, la fonction $\ln$ croît vers $+\infty$, mais **beaucoup moins vite** que toute puissance $x^\alpha$ ($\alpha > 0$), et *a fortiori* que l'exponentielle. Comparer ces vitesses de croissance s'appelle étudier les **croissances comparées**.

**Théorème (croissances comparées).**
1. Pour tout réel $\alpha > 0$ :
$$ \lim_{x\to+\infty} \frac{\ln x}{x^\alpha} = 0. $$
En particulier, pour tout $n \in \mathbb{N}^*$, $\lim_{x\to+\infty} \frac{\ln x}{x^n} = 0$ et $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$.
2. Pour tout réel $\alpha > 0$ : $\lim_{x\to 0^+} x^\alpha \ln x = 0$ ; en particulier $\lim_{x\to 0^+} x\ln x = 0$ et $\lim_{x\to 0^+} x^n \ln x = 0$.
3. Pour tout $n \in \mathbb{N}^*$ : $\lim_{x\to+\infty} \frac{(\ln x)^n}{x} = 0$.
4. $\lim_{x\to+\infty} \frac{x}{\ln x} = +\infty$ et $\lim_{x\to 0^+} \frac{\ln x}{x} = -\infty$.

**Lemme fondamental.** Pour tout réel $t > 0$, $\ln t \le t - 1$, avec égalité si et seulement si $t = 1$. (C'est l'inégalité de tangente de la section 3, conséquence de la concavité de $\ln$.)

**Démonstration du point 1 dans le cas $\alpha = 1$.** On cherche la limite en $+\infty$, donc on peut supposer $x \ge 1$. Pour $x \ge 1$, écrivons $\ln x = 2\ln\sqrt x$. D'après le lemme appliqué à $t = \sqrt x \ge 1$,
$$ 0 \le \ln x = 2\ln\sqrt x \le 2(\sqrt x - 1) \le 2\sqrt x. $$
En divisant par $x > 0$ :
$$ 0 \le \frac{\ln x}{x} \le \frac{2\sqrt x}{x} = \frac{2}{\sqrt x}. $$
Comme $\frac{2}{\sqrt x} \to 0$ quand $x \to +\infty$, le théorème des gendarmes donne $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$.

**Cas général $\alpha > 0$.** Posons $t = x^\alpha$. Alors $t \to +\infty$ quand $x \to +\infty$ et $\ln t = \alpha\ln x$, donc
$$ \frac{\ln x}{x^\alpha} = \frac{1}{\alpha}\,\frac{\ln t}{t} \longrightarrow 0. $$

**Point 2.** Posons $t = \frac1x$ ; alors $t \to +\infty$ quand $x \to 0^+$ et
$$ x^\alpha \ln x = -\frac{\ln t}{t^\alpha} \longrightarrow 0. $$

**Point 3.** Pour $x > 1$, posons $u = x^{1/n} \to +\infty$. Alors $\ln x = n\ln u$ et
$$ \frac{(\ln x)^n}{x} = \frac{(n\ln u)^n}{u^n} = n^n \left(\frac{\ln u}{u}\right)^n \longrightarrow 0. $$

**Point 4.** Les deux limites s'obtiennent en prenant l'inverse (ou le quotient) des résultats précédents : $\frac{x}{\ln x} \to +\infty$ ; pour $x \to 0^+$, $\ln x \to -\infty$ et $\frac1x \to +\infty$, donc $\frac{\ln x}{x} \to -\infty$.

**Hiérarchie des croissances en $+\infty$.** Pour $\alpha > 0$ et $n \in \mathbb{N}^*$ :
$$ \ln x \ll x^\alpha \ll e^x \qquad \text{quand } x \to +\infty, $$
au sens où $\frac{\ln x}{x^\alpha} \to 0$ et $\frac{x^n}{e^x} \to 0$. Autrement dit, **les puissances l'emportent sur le logarithme, et l'exponentielle l'emporte sur les puissances**. En $0^+$, le logarithme tend vers $-\infty$ mais plus lentement que toute puissance de $1/x$ ne tend vers $+\infty$ : $x^\alpha \ln x \to 0$.

**Exemples résolus.**
- $\lim_{x\to+\infty} \frac{(\ln x)^2}{x}$ : écrire $\frac{(\ln x)^2}{x} = \left(\frac{\ln x}{\sqrt x}\right)^2$. Or $\frac{\ln x}{\sqrt x} \to 0$ (point 1 avec $\alpha = \frac12$), donc la limite est $0$.
- $\lim_{x\to+\infty} \frac{x + \ln x}{x}$ : $\frac{x + \ln x}{x} = 1 + \frac{\ln x}{x} \to 1$.
- $\lim_{x\to+\infty} (x - \ln x)$ : factorisons par $x$ : $x - \ln x = x\left(1 - \frac{\ln x}{x}\right)$. Comme $x \to +\infty$ et $1 - \frac{\ln x}{x} \to 1$, la limite est $+\infty$.
- $\lim_{x\to 0^+} x^2\ln x = 0$ (point 2 avec $\alpha = 2$).
- $\lim_{x\to 0^+} \frac{\ln x}{x^2} = -\infty$ : le numérateur tend vers $-\infty$ et le dénominateur vers $0^+$, donc le quotient tend vers $-\infty$.
- $\lim_{x\to+\infty} \frac{\ln x}{x^2 + 1} = 0$ : pour $x > 0$, $0 \le \frac{\ln x}{x^2+1} \le \frac{\ln x}{x^2} \to 0$ (gendarmes).

**Deux limites fines très utiles.**
- $\lim_{x\to 1} \frac{\ln x}{x-1} = 1$ : c'est le taux d'accroissement de $\ln$ entre $1$ et $x$, qui tend vers $(\ln)'(1) = 1$ quand $x \to 1$.
- $\lim_{x\to 0} \frac{\ln(1+x)}{x} = 1$ : en posant $t = 1+x$ (donc $t \to 1$), $\frac{\ln(1+x)}{x} = \frac{\ln t}{t-1} \to 1$.
- En particulier, pour $x$ voisin de $0$, $\ln(1+x) \approx x$ ; pour $x$ voisin de $1$, $\ln x \approx x - 1$.

> **Piège.** Les croissances comparées ne s'appliquent qu'aux limites indiquées : en $0^+$, $\frac{\ln x}{x} \to -\infty$ et **non** $0$ ; en $+\infty$, $\frac{\ln x}{x} \to 0$. Ne jamais remplacer $\frac{\ln x}{x}$ par sa limite sans regarder vers quelle borne tend $x$.`,
      },
      {
        title: "5. Dérivée de ln(u) et étude de fonctions avec ln",
        body: r`**Théorème.** Soit $u$ une fonction dérivable sur un intervalle $I$ et **strictement positive** sur $I$. Alors la fonction $x \mapsto \ln\big(u(x)\big)$ est dérivable sur $I$ et
$$ \big(\ln u\big)'(x) = \frac{u'(x)}{u(x)}. $$

*Démonstration.* C'est la formule de dérivation d'une composée : $\ln \circ u$, avec $(\ln)'(u(x)) = \frac{1}{u(x)}$ et $u'(x)$, d'où le produit $\frac{u'(x)}{u(x)}$. $\square$

**Le piège du domaine.** La formule $\big(\ln u\big)' = \frac{u'}{u}$ n'est valable que sur les intervalles où $u > 0$. Le quotient $\frac{u'}{u}$ peut avoir un sens plus large que $\ln u$ : il ne faut pas confondre le domaine de la dérivée écrite avec le domaine de la fonction de départ.

**Extension à la valeur absolue.** Si $u$ est dérivable et **ne s'annule pas** sur un intervalle $I$, alors la fonction $x \mapsto \ln|u(x)|$ est dérivable sur $I$ et
$$ \big(\ln|u|\big)'(x) = \frac{u'(x)}{u(x)}. $$
En effet, sur un intervalle où $u > 0$, $\ln|u| = \ln u$, de dérivée $\frac{u'}{u}$ ; sur un intervalle où $u < 0$, $\ln|u| = \ln(-u)$, de dérivée $\frac{-u'}{-u} = \frac{u'}{u}$. En particulier,
$$ \text{pour tout } x \ne 0, \qquad \big(\ln|x|\big)' = \frac1x. $$
Ainsi $\ln|x|$ est une primitive de $\frac1x$ sur chacun des intervalles $]0\,;\,+\infty[$ et $]-\infty\,;\,0[$.

**Exemples de calcul de dérivées.**
- $f(x) = \ln(x^2+1)$ sur $\mathbb{R}$ : $u = x^2+1 > 0$, $f'(x) = \dfrac{2x}{x^2+1}$.
- $f(x) = \ln(x^2-1)$ sur $]-\infty\,;\,-1[ \cup ]1\,;\,+\infty[$ : $f'(x) = \dfrac{2x}{x^2-1}$.
- $f(x) = \ln(x^2)$ sur $\mathbb{R}^*$ : $f'(x) = \dfrac{2x}{x^2} = \dfrac{2}{x}$ ; c'est cohérent avec $\ln(x^2) = 2\ln|x|$.
- $f(x) = \ln\left(x + \sqrt{x^2+1}\right)$ sur $\mathbb{R}$ : $u(x) = x + \sqrt{x^2+1} > 0$ et $u'(x) = \dfrac{u(x)}{\sqrt{x^2+1}}$, donc $f'(x) = \dfrac{1}{\sqrt{x^2+1}}$.
- $f(x) = \ln\left(\sqrt{x^2+1} - x\right)$ sur $\mathbb{R}$ : ici $u(x) = \sqrt{x^2+1} - x > 0$ (car $\sqrt{x^2+1} > |x| \ge x$), $u'(x) = \dfrac{x}{\sqrt{x^2+1}} - 1 = -\dfrac{u(x)}{\sqrt{x^2+1}}$, donc $f'(x) = -\dfrac{1}{\sqrt{x^2+1}}$. On vérifie que $\left(\sqrt{x^2+1}-x\right)\left(\sqrt{x^2+1}+x\right) = 1$, donc $\ln(\sqrt{x^2+1}-x) = -\ln(\sqrt{x^2+1}+x)$ : les deux résultats sont cohérents.
- $f(x) = \ln(\sin x)$ sur $]0\,;\,\pi[$ : $\sin x > 0$ sur cet intervalle, $f'(x) = \dfrac{\cos x}{\sin x} = \cot x$ (ou $\dfrac{1}{\tan x}$).
- $f(x) = \ln(x^3) - 3\ln x$ sur $]0\,;\,+\infty[$ : $f'(x) = \frac{3x^2}{x^3} - \frac{3}{x} = 0$, ce qui est normal puisque $\ln(x^3) = 3\ln x$ et donc $f$ est identiquement nulle. **Bonne pratique :** simplifier avec les propriétés algébriques $x \mapsto x\ln x$ avant de dériver.

**Étude 1 : $f(x) = x\ln x$ sur $]0\,;\,+\infty[$.** C'est la fonction classique à connaître par cœur.
- Limites : $\lim_{x\to 0^+} x\ln x = 0$ (croissances comparées) et $\lim_{x\to+\infty} x\ln x = +\infty$ (produit de $x \to +\infty$ par $\ln x \to +\infty$). La fonction se prolonge par continuité en $0$ par la valeur $0$, mais ce prolongement n'est pas dérivable en $0$ à droite (le taux d'accroissement vaut $\ln h \to -\infty$).
- Dérivée : $f'(x) = \ln x + 1$. $f'(x) = 0 \iff \ln x = -1 \iff x = e^{-1} = \frac1e$ ; $f'(x) < 0$ pour $0 < x < \frac1e$ et $f'(x) > 0$ pour $x > \frac1e$.
- Variations : $f$ est strictement décroissante sur $\left]0\,;\,\frac1e\right]$ et strictement croissante sur $\left[\frac1e\,;\,+\infty\right[$. Elle admet un **minimum global** en $x = \frac1e$, de valeur
$$ f\left(\frac1e\right) = \frac1e \ln\frac1e = -\frac1e. $$
- Convexité : $f''(x) = \frac1x > 0$ sur $]0\,;\,+\infty[$ : $f$ est strictement convexe.
- Conséquence : pour tout $x > 0$, $x\ln x \ge -\frac1e$, avec égalité si et seulement si $x = \frac1e$. En posant $x = e^t$ ($t \in \mathbb{R}$), on obtient $t e^t \ge -\frac1e$ pour tout réel $t$. En posant ensuite $t = -s$, il vient $-s e^{-s} \ge -\frac1e$, soit $s e^{-s} \le \frac1e$, c'est-à-dire $e^s \ge e\,s$ pour tout réel $s$, avec égalité en $s = 1$ : on retrouve l'inégalité classique du chapitre précédent.

**Étude 2 : $g(x) = \dfrac{\ln x}{x}$ sur $]0\,;\,+\infty[$.** C'est l'autre fonction classique.
- Limites : $\lim_{x\to 0^+} \frac{\ln x}{x} = -\infty$ (car $\ln x \to -\infty$ et $\frac1x \to +\infty$) et $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$ (croissances comparées). La courbe admet l'axe des ordonnées comme asymptote verticale et l'axe des abscisses comme asymptote horizontale en $+\infty$.
- Dérivée : $g'(x) = \dfrac{\frac1x \cdot x - \ln x \cdot 1}{x^2} = \dfrac{1 - \ln x}{x^2}$. Comme $x^2 > 0$, $g'(x)$ a le signe de $1 - \ln x$ : positif pour $0 < x < e$, nul en $x = e$, négatif pour $x > e$.
- Variations : $g$ est strictement croissante sur $]0\,;\,e]$ et strictement décroissante sur $[e\,;\,+\infty[$. Elle admet un **maximum global** en $x = e$, de valeur
$$ g(e) = \frac{\ln e}{e} = \frac1e. $$
- Conséquence : pour tout $x > 0$, $\dfrac{\ln x}{x} \le \dfrac1e$, c'est-à-dire
$$ \ln x \le \frac{x}{e}, $$
avec égalité si et seulement si $x = e$. C'est l'inégalité de tangente à la courbe de $\ln$ au point d'abscisse $e$.

**Étude 3 (convexité) : $h(x) = \ln(x^2+1)$ sur $\mathbb{R}$.** $h$ est deux fois dérivable, $h'(x) = \frac{2x}{x^2+1}$ et
$$ h''(x) = \frac{2(x^2+1) - 2x \cdot 2x}{(x^2+1)^2} = \frac{2(1-x^2)}{(x^2+1)^2}. $$
$h''$ a le signe de $1 - x^2$ : $h$ est convexe sur $[-1\,;\,1]$, concave sur $]-\infty\,;\,-1]$ et sur $[1\,;\,+\infty[$. Les points d'inflexion sont $\left(-1\,;\,\ln 2\right)$ et $\left(1\,;\,\ln 2\right)$. Par ailleurs $h$ est paire et atteint son minimum $h(0) = 0$ en $0$.

> **À retenir.** Pour dériver $\ln u$, on écrit $u$, on calcule $u'$, on vérifie $u > 0$ sur l'intervalle d'étude, et on applique $\frac{u'}{u}$. Les fonctions $x\ln x$ (minimum $-\frac1e$ en $\frac1e$) et $\frac{\ln x}{x}$ (maximum $\frac1e$ en $e$) doivent être connues par cœur.`,
      },
      {
        title: "6. Équations et inéquations logarithmiques",
        body: r`Une équation ou une inéquation comportant $\ln$ se résout toujours en **trois temps** : (1) déterminer l'ensemble de définition (tous les arguments des logarithmes doivent être strictement positifs) ; (2) transformer l'équation ou l'inéquation en utilisant la stricte croissance de $\ln$ ; (3) résoudre, puis **confronter les solutions au domaine**.

**Règles de résolution.** Pour $A, B > 0$ et $c \in \mathbb{R}$ :
$$ \ln A = \ln B \iff A = B, \qquad \ln A = c \iff A = e^c. $$
$$ \ln A \le \ln B \iff 0 < A \le B, \qquad \ln A < \ln B \iff 0 < A < B. $$
$$ \ln A \le c \iff 0 < A \le e^c, \qquad \ln A \ge c \iff A \ge e^c. $$
Ces équivalences sont exactement la stricte croissance de $\ln$ sur $]0\,;\,+\infty[$, avec la condition $A > 0$ (et $B > 0$). En particulier, **on ne change jamais le sens de l'inégalité en prenant $\ln$** : $\ln$ est croissante.

**Règle d'or.** Pour éliminer un logarithme dans une inéquation $\ln A \le \ln B$, on écrit $A \le B$ **à condition que $A > 0$ et $B > 0$** (ce qui est déjà dans le domaine). Pour $\ln A \ge \ln B$, on écrit $A \ge B$ (le domaine $A > 0$ est alors automatique si $B > 0$).

**Exemples d'équations.**
1. $\ln(x-1) + \ln(x+3) = \ln 5$.
*Domaine :* $x - 1 > 0$ et $x + 3 > 0$, soit $x > 1$. Sur ce domaine, l'équation équivaut à $\ln\big((x-1)(x+3)\big) = \ln 5$, soit $(x-1)(x+3) = 5$, $x^2 + 2x - 8 = 0$, $(x-2)(x+4) = 0$ : $x = 2$ ou $x = -4$. Seule $x = 2$ appartient au domaine. $S = \{2\}$.
2. $\ln(x) + \ln(x-1) = \ln 2$.
*Domaine :* $x > 1$. Alors $x(x-1) = 2$, $x^2 - x - 2 = 0$, $(x-2)(x+1) = 0$ : $x = 2$ ou $x = -1$. Seule $x = 2$ convient. $S = \{2\}$.
3. $2\ln x - \ln(x+1) = \ln x$.
*Domaine :* $x > 0$. L'équation équivaut à $\ln(x^2) - \ln(x+1) = \ln x$, soit $\ln\dfrac{x^2}{x+1} = \ln x$, donc $\dfrac{x^2}{x+1} = x$ (les arguments sont strictement positifs sur le domaine). Comme $x > 0$ et $x + 1 > 0$, on multiplie : $x^2 = x(x+1) = x^2 + x$, d'où $x = 0$, impossible car $x > 0$. $S = \varnothing$. *(Piège : $x = 0$ est la solution de l'équation algébrique mais pas du domaine.)*
4. $\ln(2x-1) - \ln(x+1) = \ln(x-2)$.
*Domaine :* $x > \frac12$, $x > -1$, $x > 2$, donc $x > 2$. Sur ce domaine, $\frac{2x-1}{x+1} = x - 2$, soit $2x - 1 = (x-2)(x+1) = x^2 - x - 2$, d'où $x^2 - 3x - 1 = 0$. Les racines sont $x_1 = \frac{3-\sqrt{13}}{2} < 0$ et $x_2 = \frac{3+\sqrt{13}}{2} \approx 3{,}30 > 2$. Seule $x_2$ convient. $S = \left\{\frac{3+\sqrt{13}}{2}\right\}$.
5. $\ln(3x-1) = \ln(x+2)$.
*Domaine :* $x > \frac13$. Alors $3x - 1 = x + 2$, donc $x = \frac32$, qui vérifie $x > \frac13$. $S = \left\{\frac32\right\}$.
6. $\ln(x^2-1) - \ln(x-1) = 2$.
*Domaine :* $x^2 - 1 > 0$ et $x - 1 > 0$, donc $x > 1$. Sur ce domaine, $\ln\dfrac{x^2-1}{x-1} = \ln(x+1) = 2$, donc $x + 1 = e^2$ et $x = e^2 - 1 \approx 6{,}39 > 1$. $S = \{e^2 - 1\}$.
7. **Changement de variable.** $(\ln x)^2 - 3\ln x + 2 = 0$.
*Domaine :* $x > 0$. Posons $X = \ln x \in \mathbb{R}$ : $X^2 - 3X + 2 = 0$, donc $X = 1$ ou $X = 2$, d'où $\ln x = 1$ ou $\ln x = 2$, c'est-à-dire $x = e$ ou $x = e^2$. $S = \{e\,;\,e^2\}$.

**Exemples d'inéquations.**
1. $\ln x \le 1$ : $x > 0$ et $x \le e$, donc $S = ]0\,;\,e]$.
2. $\ln(2x-1) > \ln(x+3)$ : domaine $x > \frac12$ (car $2x - 1 > 0$ et $x + 3 > 0$). Alors $2x - 1 > x + 3$, soit $x > 4$. Comme $]4\,;\,+\infty[ \subset \left]\frac12\,;\,+\infty\right[$, $S = ]4\,;\,+\infty[$.
3. $\ln(2x+1) \le \ln(x-1)$ : domaine $x > 1$. Alors $2x + 1 \le x - 1$, soit $x \le -2$, ce qui est incompatible avec $x > 1$. $S = \varnothing$.
4. **Attention aux arguments puissances.** $\ln(x^2) \le 2\ln 2$. Le domaine est $x \ne 0$. L'inéquation équivaut à $\ln(x^2) \le \ln 4$, soit $0 < x^2 \le 4$, c'est-à-dire $x \in [-2\,;\,0[ \cup ]0\,;\,2]$. $S = [-2\,;\,0[ \cup ]0\,;\,2]$. *(Ne pas oublier la partie négative : $\ln(x^2)$ est défini aussi pour $x < 0$.)*
5. $\ln(x-1) + \ln(x+2) \le \ln 4$ : domaine $x > 1$. Alors $(x-1)(x+2) \le 4$, soit $x^2 + x - 6 \le 0$, $(x+3)(x-2) \le 0$, donc $-3 \le x \le 2$. En tenant compte de $x > 1$ : $S = ]1\,;\,2]$.
6. $(\ln x)^2 - 3\ln x + 2 \ge 0$ : domaine $x > 0$. Avec $X = \ln x$ : $X^2 - 3X + 2 = (X-1)(X-2) \ge 0$, donc $X \le 1$ ou $X \ge 2$, c'est-à-dire $\ln x \le 1$ ou $\ln x \ge 2$, soit $0 < x \le e$ ou $x \ge e^2$. $S = ]0\,;\,e] \cup [e^2\,;\,+\infty[$.
7. $\ln(x^2 - 3x + 2) > 0$ : domaine $x^2 - 3x + 2 > 0$, soit $x < 1$ ou $x > 2$. L'inéquation équivaut à $x^2 - 3x + 2 > 1$, soit $x^2 - 3x + 1 > 0$. Les racines sont $\frac{3-\sqrt5}{2}$ et $\frac{3+\sqrt5}{2}$ ; le trinôme est positif à l'extérieur des racines : $x < \frac{3-\sqrt5}{2} \approx 0{,}38$ ou $x > \frac{3+\sqrt5}{2} \approx 2{,}62$. Ces deux intervalles sont bien contenus dans le domaine (car $\frac{3-\sqrt5}{2} < 1$ et $\frac{3+\sqrt5}{2} > 2$). $S = \left]-\infty\,;\,\frac{3-\sqrt5}{2}\right[ \cup \left]\frac{3+\sqrt5}{2}\,;\,+\infty\right[$.

> **Méthode infaillible.** Encadre toujours ton travail en deux lignes : « Domaine : … » puis « Sur ce domaine, l'équation (ou l'inéquation) équivaut à … ». À la fin, vérifie une à une que chaque solution appartient au domaine, ou rejette-la explicitement.`,
      },
      {
        title: "7. Logarithme décimal",
        body: r`En sciences expérimentales (chimie, physique, acoustique), on utilise un logarithme de **base 10**, appelé **logarithme décimal** et noté $\log$ (sans indice).

**Définition.** Pour tout réel $x > 0$,
$$ \log x = \frac{\ln x}{\ln 10}. $$
Comme $\ln 10 \approx 2{,}303 > 0$, la fonction $\log$ est définie, continue et strictement croissante sur $]0\,;\,+\infty[$ ; c'est simplement la fonction $\ln$ multipliée par la constante positive $\frac{1}{\ln 10} \approx 0{,}434$. Sa courbe est obtenue à partir de celle de $\ln$ par étirement vertical d'un facteur $\frac{1}{\ln 10}$ ; elle passe par $(1\,;\,0)$ et $(10\,;\,1)$.

**Propriétés.** Pour tous $a, b > 0$ et $n \in \mathbb{Z}$ :
$$ \log(ab) = \log a + \log b, \qquad \log\frac{a}{b} = \log a - \log b, \qquad \log(a^n) = n\log a, \qquad \log\sqrt a = \frac12\log a. $$
Ces formules se déduisent de celles de $\ln$ en divisant par $\ln 10$. En particulier :
$$ \log 1 = 0, \qquad \log 10 = 1, \qquad \log 10^n = n \quad (n \in \mathbb{Z}), \qquad \log\frac{1}{10} = -1. $$
**Dérivée.** $(\log x)' = \frac{1}{x\ln 10}$ pour $x > 0$. La fonction $\log$ est croissante et concave (comme $\ln$).

**Valeurs utiles à connaître.**
- $\log 2 \approx 0{,}3010$ (donc $\log 5 = \log\frac{10}{2} = 1 - \log 2 \approx 0{,}6990$).
- $\log 3 \approx 0{,}4771$.
- $\log 4 = 2\log 2 \approx 0{,}6021$, $\log 8 = 3\log 2 \approx 0{,}9031$, $\log 6 = \log 2 + \log 3 \approx 0{,}7781$.
- $\log 7 \approx 0{,}8451$.

**Lecture de l'échelle logarithmique.** Le logarithme décimal indique l'ordre de grandeur : si $\log x = n + f$ avec $n \in \mathbb{Z}$ et $0 \le f < 1$, alors $x = 10^n \times 10^f$ ; la partie entière $n$ donne l'exposant de $10$ (l'ordre de grandeur), et la partie décimale $f$ donne la mantisse $10^f \in [1\,;\,10[$. Augmenter $\log x$ de $1$ multiplie $x$ par $10$.

**Application 1 : nombre de chiffres d'un entier.**
Soit $N \in \mathbb{N}^*$ ayant $d$ chiffres en écriture décimale. Alors $10^{d-1} \le N < 10^d$. En appliquant $\log$ (strictement croissant) :
$$ d - 1 \le \log N < d, \qquad \text{donc} \qquad d = \lfloor \log N \rfloor + 1. $$
*Exemple.* Nombre de chiffres de $2^{100}$. On a $\log(2^{100}) = 100\log 2 \approx 100 \times 0{,}30103 = 30{,}103$. Donc $30 \le \log(2^{100}) < 31$ et $2^{100}$ possède $30 + 1 = 31$ chiffres. (Vérification : $2^{10} = 1024$, $2^{100} = (2^{10})^{10} \approx 1{,}268 \times 10^{30}$, qui a bien $31$ chiffres.)

**Application 2 : le pH.** En chimie, le pH d'une solution est défini par
$$ \mathrm{pH} = -\log\big[\mathrm{H_3O^+}\big], $$
où $[\mathrm{H_3O^+}]$ désigne la concentration en ions oxonium, exprimée en mol/L. Ainsi, une concentration de $10^{-3}$ mol/L correspond à un pH de $3$ ; une concentration de $2 \times 10^{-4}$ mol/L correspond à
$$ \mathrm{pH} = -\log(2 \times 10^{-4}) = -\big(\log 2 + \log 10^{-4}\big) = 4 - \log 2 \approx 4 - 0{,}301 = 3{,}699. $$
Diminuer le pH de $1$ unité multiplie la concentration en ions oxonium par $10$.

**Application 3 : les décibels.** Le niveau d'intensité sonore (en décibels, dB) est
$$ L = 10\log\frac{I}{I_0}, $$
où $I$ est l'intensité sonore et $I_0$ une intensité de référence. Multiplier l'intensité par $10$ ajoute $10$ dB ; la multiplier par $100$ ajoute $20$ dB ; la multiplier par $2$ ajoute $10\log 2 \approx 3$ dB.

**Application 4 : résolution d'équations et d'inéquations en base 10.**
- $\log x = 3 \iff x = 10^3 = 1000$.
- $\log x + \log(x-9) = 1$ : domaine $x > 9$ ; $x(x-9) = 10$, $x^2 - 9x - 10 = 0$, $(x-10)(x+1) = 0$, donc $x = 10$ (seule solution du domaine). $S = \{10\}$.
- $\log(2x - 1) \ge 2$ : domaine $x > \frac12$ ; $2x - 1 \ge 10^2 = 100$, donc $x \ge \frac{101}{2} = 50{,}5$ ; $S = [50{,}5\,;\,+\infty[$.

> **Piège de notation.** En lycée et en sciences expérimentales, $\log$ désigne le logarithme décimal (base $10$), tandis que $\ln$ désigne le logarithme népérien (base $e$). Dans l'enseignement supérieur, certains auteurs utilisent $\log$ pour le logarithme népérien : c'est toujours l'énoncé qui fixe la convention. Vérifie au début de chaque exercice : $\log 100 = 2$, alors que $\ln 100 \approx 4{,}605$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Oublier le domaine.** $\ln x$ n'existe que pour $x > 0$ ; $\ln(u)$ exige $u > 0$. Écrire $\ln(-2)$ ou $\ln 0$ n'a aucun sens. L'équation $\ln x = 0$ a pour solution $x = 1$, pas $x = 0$.
- **Faire comme si $\ln$ était défini en $0$.** $\lim_{x\to 0^+}\ln x = -\infty$, mais $\ln 0$ n'existe pas. Écrire $\ln 0 = -\infty$ est un abus de notation à éviter dans une copie.
- **Inventer $\ln(a+b) = \ln a + \ln b$.** C'est faux : $\ln(1+1) = \ln 2 \approx 0{,}693$ alors que $\ln 1 + \ln 1 = 0$. Il n'y a aucune formule pour $\ln(a+b)$ ni $\ln(a-b)$.
- **Écrire $\ln\frac{a}{b} = \frac{\ln a}{\ln b}$.** C'est faux : $\ln\frac{a}{b} = \ln a - \ln b$ ; le quotient de logarithmes apparaît uniquement dans la formule de changement de base.
- **Se tromper de signe sur l'inverse.** $\ln\frac1a = -\ln a$ et non $\ln a$ ; $\ln\frac{2}{3} = \ln 2 - \ln 3 < 0$ puisque $2 < 3$.
- **Simplifier $\ln(x^2)$ en $2\ln x$ sans précaution.** Pour $x < 0$, $\ln x$ n'existe pas ; la formule correcte sur $\mathbb{R}^*$ est $\ln(x^2) = 2\ln|x|$. En revanche, $\ln(x^3)$ n'est défini que pour $x > 0$, et vaut alors $3\ln x$.
- **Oublier de vérifier les solutions dans le domaine.** Après avoir regroupé des logarithmes ou multiplié par une quantité, une solution de l'équation algébrique peut être hors domaine : $\ln(x-1) + \ln(x+3) = \ln 5$ donne $x = 2$ et $x = -4$, mais $-4$ est à rejeter.
- **Confondre l'équation $\ln A = c$ avec $A = c$ ou $A = \ln c$.** La bonne équivalence est $A = e^c$.
- **Changer le sens de l'inégalité en appliquant $\ln$.** $\ln$ est strictement croissante : $\ln A \le \ln B \iff 0 < A \le B$. On ne renverse jamais l'inégalité.
- **Résoudre $\ln x \le 0$ en écrivant $x \le 0$.** Le domaine impose déjà $x > 0$ ; la solution est $]0\,;\,1]$, car $\ln x \le 0 \iff 0 < x \le e^0 = 1$.
- **Oublier les solutions négatives dans $\ln(x^2) \le c$.** L'inéquation $\ln(x^2) \le \ln 4$ a pour solution $[-2\,;\,0[ \cup ]0\,;\,2]$, pas seulement $]0\,;\,2]$.
- **Confondre la borne en $0^+$ et en $+\infty$ dans les croissances comparées.** $\lim_{x\to+\infty}\frac{\ln x}{x} = 0$, mais $\lim_{x\to 0^+}\frac{\ln x}{x} = -\infty$. De même $x\ln x \to 0$ en $0^+$ (et $\to +\infty$ en $+\infty$).
- **Appliquer les croissances comparées à $\frac{\ln x}{x}$ en $0^+$ pour conclure $0$.** C'est faux : la forme est $\frac{-\infty}{0^+}$, qui donne $-\infty$.
- **Oublier $u'$ dans $(\ln u)'$ ou écrire $(\ln u)' = \frac{1}{u}$.** La formule est $(\ln u)' = \frac{u'}{u}$ ; vérifie toujours $u > 0$ sur l'intervalle d'étude.
- **Dériver $\ln|u|$ sur un intervalle contenant une racine de $u$.** $\ln|u|$ n'est pas défini là où $u = 0$ ; la formule $(\ln|u|)' = \frac{u'}{u}$ ne vaut que là où $u \ne 0$.
- **Confondre $\log$ et $\ln$.** En chimie et en physique, $\log 100 = 2$ (base $10$), tandis que $\ln 100 \approx 4{,}605$. Lis toujours la convention donnée par l'énoncé.
- **Écrire $\ln(ab) = \ln a + \ln b$ avec $a, b$ négatifs.** Les deux membres n'ont alors pas de sens, même si $ab > 0$.

> **Réflexe.** Pour toute équation ou inéquation avec $\ln$ : domaine d'abord, transformations ensuite, vérification à la fin. Pour toute dérivée avec $\ln u$ : $u > 0$ d'abord, $u'/u$ ensuite.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Définition et valeurs.**
- $\ln$ est la réciproque de $\exp$ : pour $x > 0$ et $y \in \mathbb{R}$, $\ln x = y \iff e^y = x$ ; $\ln(e^y) = y$ ; $e^{\ln x} = x$.
- $\ln 1 = 0$, $\ln e = 1$, $\ln e^n = n$, $e^{\ln x} = x$ ($x > 0$).
- $\ln x > 0 \iff x > 1$ ; $\ln x = 0 \iff x = 1$ ; $\ln x < 0 \iff 0 < x < 1$.
- $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ ; $\ln a = \ln b \iff a = b$ ; $\ln a \le \ln b \iff 0 < a \le b$.

**Propriétés algébriques** ($a, b > 0$, $n \in \mathbb{Z}$, $r \in \mathbb{Q}$).
- $\ln(ab) = \ln a + \ln b$ ; $\ln\frac{a}{b} = \ln a - \ln b$ ; $\ln\frac1b = -\ln b$.
- $\ln(a^n) = n\ln a$ ; $\ln\sqrt a = \frac12\ln a$ ; $\ln(a^r) = r\ln a$.
- $\ln(x^2) = 2\ln|x|$ pour $x \ne 0$ ; $(\ln|x|)' = \frac1x$ pour $x \ne 0$.
- Aucune formule pour $\ln(a+b)$ ni $\ln(a-b)$.

**Dérivée.**
- $(\ln x)' = \dfrac1x$ sur $]0\,;\,+\infty[$ ; $(\ln x)'' = -\dfrac{1}{x^2}$.
- $(\ln u)' = \dfrac{u'}{u}$ sur tout intervalle où $u > 0$ ; $(\ln|u|)' = \dfrac{u'}{u}$ là où $u \ne 0$.
- $(\log x)' = \dfrac{1}{x\ln 10}$ ; $(\log_{b} x)' = \dfrac{1}{x\ln b}$.

**Limites.**
- $\lim_{x\to 0^+} \ln x = -\infty$ ; $\lim_{x\to+\infty} \ln x = +\infty$ ; asymptote verticale $x = 0$.
- Pour $\alpha > 0$ : $\lim_{x\to+\infty} \frac{\ln x}{x^\alpha} = 0$ et $\lim_{x\to 0^+} x^\alpha\ln x = 0$.
- Pour $n \in \mathbb{N}^*$ : $\lim_{x\to+\infty} \frac{(\ln x)^n}{x} = 0$ ; $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$ ; $\lim_{x\to 0^+} x\ln x = 0$.
- $\lim_{x\to+\infty} \frac{x}{\ln x} = +\infty$ ; $\lim_{x\to 0^+} \frac{\ln x}{x} = -\infty$.
- $\lim_{x\to 1} \frac{\ln x}{x-1} = 1$ ; $\lim_{x\to 0} \frac{\ln(1+x)}{x} = 1$.
- Hiérarchie en $+\infty$ : $\ln x \ll x^\alpha \ll e^x$ ($\alpha > 0$).

**Équations et inéquations** ($A, B > 0$, $c \in \mathbb{R}$).
- $\ln A = \ln B \iff A = B$ ; $\ln A = c \iff A = e^c$.
- $\ln A \le \ln B \iff 0 < A \le B$ ; $\ln A \ge c \iff A \ge e^c$ ; $\ln A \le c \iff 0 < A \le e^c$.
- Toujours : domaine d'abord, vérification des solutions ensuite.

**Convexité et inégalités.**
- $\ln$ est strictement concave sur $]0\,;\,+\infty[$ ; courbe en dessous de ses tangentes, au-dessus de ses cordes.
- Pour tout $x > 0$ : $\ln x \le x - 1$ (égalité ssi $x = 1$) et $\ln x \ge 1 - \dfrac1x$ (égalité ssi $x = 1$).
- Pour tout $t > -1$ : $\ln(1+t) \le t$ (égalité ssi $t = 0$).
- Pour tout $x \ge 0$ : $\ln(1+x) \ge x - \dfrac{x^2}{2}$ (égalité ssi $x = 0$) ; $\ln(1+x) \le x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$ (égalité ssi $x = 0$).
- Pour tout $x > 0$ : $\ln x \le \dfrac{x}{e}$ (égalité ssi $x = e$).
- Pour tout $x > 0$ : $x\ln x \ge -\dfrac1e$ (égalité ssi $x = \dfrac1e$).
- $(\ln x)'' = -\dfrac{1}{x^2} < 0$ ; tangente en $1$ : $y = x - 1$ ; tangente en $e$ : $y = \dfrac{x}{e}$.

**Fonctions de référence.**
- $x \mapsto x\ln x$ sur $]0\,;\,+\infty[$ : limites $0$ en $0^+$ et $+\infty$ en $+\infty$ ; minimum $-\dfrac1e$ en $x = \dfrac1e$ ; convexe.
- $x \mapsto \dfrac{\ln x}{x}$ sur $]0\,;\,+\infty[$ : limites $-\infty$ en $0^+$ et $0$ en $+\infty$ ; maximum $\dfrac1e$ en $x = e$.

**Logarithme décimal.**
- $\log x = \dfrac{\ln x}{\ln 10}$ ; $\log 10^n = n$ ; $\log 1 = 0$ ; $\log 10 = 1$.
- $\log(ab) = \log a + \log b$ ; $\log\frac{a}{b} = \log a - \log b$ ; $\log(a^n) = n\log a$.
- $\log 2 \approx 0{,}3010$ ; $\log 3 \approx 0{,}4771$ ; $\log 5 \approx 0{,}6990$.
- Nombre de chiffres de $N \in \mathbb{N}^*$ : $\lfloor \log N \rfloor + 1$.
- $\mathrm{pH} = -\log[\mathrm{H_3O^+}]$ ; $L = 10\log\dfrac{I}{I_0}$ (dB).`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent ne sont pas tous exigibles dans le programme strict, mais ils sont classiques, accessibles avec les outils du chapitre et très souvent utiles dans les devoirs des grands lycées. Chaque énoncé est justifié.

**A. Le logarithme comme aire sous l'hyperbole (définition intégrale, ouverture).**
Pour $x > 0$, on pose
$$ \ln x = \int_1^x \frac{dt}{t}. $$
L'intégrale est bien définie car $t \mapsto \frac1t$ est continue et strictement positive sur $]0\,;\,+\infty[$ (avec la convention $\int_1^x = -\int_x^1$ si $0 < x < 1$). La fonction $F(x) = \int_1^x \frac{dt}{t}$ est l'unique primitive de $t \mapsto \frac1t$ sur $]0\,;\,+\infty[$ qui s'annule en $1$ : deux primitives d'une même fonction diffèrent d'une constante. Or $(\ln x)' = \frac1x$ et $\ln 1 = 0$, donc $F = \ln$. Les deux définitions (réciproque de l'exponentielle et primitive de $\frac1x$ qui s'annule en $1$) sont donc équivalentes.

Cette définition donne une interprétation géométrique : pour $x > 1$, $\ln x$ est l'aire, en unités d'aire, du domaine compris entre l'hyperbole $y = \frac1t$, l'axe des abscisses et les droites verticales $t = 1$ et $t = x$.

*La formule $\ln(ab) = \ln a + \ln b$ vue comme changement de variable.* Pour $a, b > 0$, la relation de Chasles donne
$$ \ln(ab) = \int_1^{ab} \frac{dt}{t} = \int_1^a \frac{dt}{t} + \int_a^{ab} \frac{dt}{t}. $$
Dans la seconde intégrale, posons $t = au$, donc $dt = a\,du$ : quand $t$ va de $a$ à $ab$, $u$ va de $1$ à $b$, et $\frac{dt}{t} = \frac{a\,du}{au} = \frac{du}{u}$. Ainsi
$$ \int_a^{ab} \frac{dt}{t} = \int_1^b \frac{du}{u} = \ln b, \qquad \text{d'où} \qquad \ln(ab) = \ln a + \ln b. $$
Plus généralement, pour $a$ et $b$ de même signe, $\int_a^b \frac{dt}{t} = \ln|b| - \ln|a|$. Exemples : $\int_1^e \frac{dt}{t} = 1$, $\int_1^2 \frac{dt}{t} = \ln 2$, $\int_{-2}^{-1} \frac{dt}{t} = \ln|-1| - \ln|-2| = -\ln 2$. (Cette définition intégrale est développée dans le chapitre « Calcul intégral ».)

**B. Logarithmes de base $b$.**
Soit $b > 0$ avec $b \ne 1$. Pour tout $x > 0$, on pose
$$ \log_b x = \frac{\ln x}{\ln b}. $$
On vérifie immédiatement que $\log_b b = 1$, $\log_b 1 = 0$, $\log_b \frac1b = -1$, et que $\log_b$ hérite des propriétés algébriques de $\ln$ : $\log_b(ab) = \log_b a + \log_b b$, $\log_b\frac{a}{b} = \log_b a - \log_b b$, $\log_b(a^n) = n\log_b a$. De plus, pour tout $x \in \mathbb{R}$, $\log_b(b^x) = \frac{\ln(b^x)}{\ln b} = x$, et pour tout $x > 0$, $b^{\log_b x} = e^{\ln b \cdot \frac{\ln x}{\ln b}} = x$. Ainsi $\log_b$ est la **réciproque** de la fonction $x \mapsto b^x$.

*Dérivée.* $(\log_b x)' = \frac{1}{x\ln b}$ pour $x > 0$. Le signe de cette dérivée est celui de $\ln b$ : si $b > 1$, $\log_b$ est strictement croissante ; si $0 < b < 1$, $\log_b$ est strictement décroissante. En effet, diviser par $\ln b < 0$ renverse les inégalités.
*Changement de base.* Pour $b, c > 0$, $b \ne 1$, $c \ne 1$ : $\log_b x = \frac{\log_c x}{\log_c b}$ (il suffit d'écrire $\log_c x = \frac{\ln x}{\ln c}$).
*Exemples.* $\log_2 8 = 3$, $\log_2 \frac{1}{4} = -2$, $\log_{\frac12} 8 = \frac{\ln 8}{\ln(1/2)} = \frac{3\ln 2}{-\ln 2} = -3$, $\log_3 5 = \frac{\ln 5}{\ln 3}$, $2^{\log_2 7} = 7$. Les croissances comparées restent vraies : pour tout $\alpha > 0$, $\frac{\log_b x}{x^\alpha} \to 0$ en $+\infty$. En informatique, $\log_2$ est le logarithme binaire ; en chimie, $\log$ sans indice désigne le logarithme décimal.

**C. Deux limites fines classiques.**
1. **Pour tout $x > 0$ : $\lim_{n\to+\infty} n\left(x^{1/n} - 1\right) = \ln x$.** *Preuve.* Posons $u_n = x^{1/n} - 1$. Comme $x^{1/n} \to 1$ (par continuité de $t \mapsto x^t = e^{t\ln x}$), on a $u_n \to 0$. Or $n\ln(x^{1/n}) = \ln x$, c'est-à-dire $n\ln(1+u_n) = \ln x$. Donc
$$ n u_n = \ln x \times \frac{u_n}{\ln(1+u_n)} = \ln x \times \frac{1}{\dfrac{\ln(1+u_n)}{u_n}} \longrightarrow \ln x \times \frac{1}{1} = \ln x, $$
car $\lim_{u\to 0}\frac{\ln(1+u)}{u} = 1$. Exemple : $\lim_{n\to+\infty} n(\sqrt[n]{2} - 1) = \ln 2$.
2. **Pour tout réel $x$ : $\lim_{n\to+\infty} \left(1 + \frac{x}{n}\right)^n = e^x$.** *Preuve.* Pour $n$ assez grand, $1 + \frac{x}{n} > 0$. Alors
$$ \ln\left(\left(1 + \frac{x}{n}\right)^n\right) = n\ln\left(1 + \frac{x}{n}\right) = x \times \frac{\ln\left(1 + \frac{x}{n}\right)}{x/n} \longrightarrow x \cdot 1 = x, $$
puis la continuité de l'exponentielle donne $\left(1 + \frac{x}{n}\right)^n = e^{n\ln(1+x/n)} \to e^x$. Pour $x = 1$, on retrouve la convergence classique de $\left(1 + \frac1n\right)^n$ vers $e$ ; pour $x = -1$, $\left(1 - \frac1n\right)^n \to e^{-1}$.

**D. Inégalités fines et série harmonique.**
1. Pour tout $x \ge 0$ : $x - \frac{x^2}{2} \le \ln(1+x) \le x - \frac{x^2}{2} + \frac{x^3}{3}$. (Démontré dans le chapitre précédent, section « approfondissement ».) Ces deux bornes encadrent $\ln(1+x)$ entre deux polynômes : pour $x$ petit, l'erreur est de l'ordre de $\frac{x^3}{3}$.
2. Pour tout $x > 0$ : $1 - \frac1x \le \ln x \le x - 1$ (avec égalité si et seulement si $x = 1$). Il existe une autre borne, plus fine loin de $1$ : pour $x \ge 1$,
$$ \ln x \le \frac12\left(x - \frac1x\right) = \frac{x^2-1}{2x}, $$
et l'inégalité est renversée pour $0 < x \le 1$, avec égalité en $x = 1$. *Preuve.* Posons $g(x) = \ln x - \frac12\left(x - \frac1x\right)$. Alors
$$ g'(x) = \frac1x - \frac12\left(1 + \frac1{x^2}\right) = \frac{2x - x^2 - 1}{2x^2} = -\frac{(x-1)^2}{2x^2} \le 0. $$
La fonction $g$ est donc décroissante sur $]0\,;\,+\infty[$, avec $g(1) = 0$ : $g(x) \le 0$ pour $x \ge 1$ et $g(x) \ge 0$ pour $0 < x \le 1$. $\square$
3. **La série harmonique.** Posons $H_n = 1 + \frac12 + \frac13 + \cdots + \frac1n$ pour $n \ge 1$. Pour tout entier $k \ge 1$, appliquons l'encadrement $1 - \frac1u \le \ln u \le u - 1$ à $u = \frac{k+1}{k} = 1 + \frac1k > 0$ :
$$ \frac{1}{k+1} \le \ln\frac{k+1}{k} \le \frac1k. $$
En sommant pour $k = 1, \ldots, n$ et en utilisant $\sum_{k=1}^n \ln\frac{k+1}{k} = \ln(n+1)$ (télescopage) :
$$ H_n - 1 + \frac{1}{n+1} = \sum_{k=1}^{n} \frac{1}{k+1} \le \ln(n+1) \le \sum_{k=1}^{n} \frac1k = H_n. $$
En particulier, $\ln(n+1) \le H_n$. En appliquant la même inégalité de gauche jusqu'à $n-1$, il vient $\ln n \ge H_n - 1$, donc
$$ \ln(n+1) \le H_n \le 1 + \ln n. $$
Ainsi $H_n \sim \ln n$ et $H_n \to +\infty$. Mieux : posons $u_n = H_n - \ln n$. Alors
$$ u_{n+1} - u_n = \frac{1}{n+1} - \ln\frac{n+1}{n} \le 0, $$
donc $(u_n)$ est décroissante, et $u_n \ge \ln(n+1) - \ln n = \ln\left(1 + \frac1n\right) > 0$ : elle est minorée. Par le théorème de la limite monotone (étudié dans le chapitre sur les suites), $(u_n)$ converge vers un réel $\gamma \in [0\,;\,1]$, appelé **constante d'Euler-Mascheroni** ($\gamma \approx 0{,}5772$). On écrit
$$ H_n = \ln n + \gamma + o(1). $$

**E. Dérivée logarithmique et fonctions du type $u^v$.**
Soit $u$ et $v$ deux fonctions dérivables sur un intervalle $I$, avec $u > 0$ sur $I$. Alors $u^v = e^{v\ln u}$ est dérivable sur $I$ et
$$ \big(u^v\big)' = u^v\left(v'\ln u + v\,\frac{u'}{u}\right). $$
En effet, $(e^{v\ln u})' = \left(v'\ln u + v\frac{u'}{u}\right)e^{v\ln u}$. Le quotient $\frac{u'}{u}$ s'appelle la **dérivée logarithmique** de $u$ : c'est la dérivée de $\ln u$.
*Exemples.*
- Pour $u(x) = v(x) = x$ sur $]0\,;\,+\infty[$ : $(x^x)' = x^x(\ln x + 1)$. Le signe de la dérivée est celui de $\ln x + 1$ : $x^x$ décroît sur $\left]0\,;\,\frac1e\right]$ et croît sur $\left[\frac1e\,;\,+\infty\right[$, avec un minimum en $x = \frac1e$ égal à
$$ \left(\frac1e\right)^{1/e} = e^{-1/e} \approx 0{,}6922. $$
Ainsi, pour tout $x > 0$, $x^x \ge e^{-1/e}$, avec égalité si et seulement si $x = \frac1e$. Ceci généralise l'inégalité $x\ln x \ge -\frac1e$ en passant à l'exponentielle.
- Pour $f(x) = x^{\ln x}$ sur $]0\,;\,+\infty[$ : $f(x) = e^{(\ln x)^2}$, donc $f'(x) = e^{(\ln x)^2} \times \frac{2\ln x}{x} = \frac{2x^{\ln x}\ln x}{x}$.
- Pour $f(x) = (1+x)^{1/x}$ sur $]0\,;\,+\infty[$ : $\ln f(x) = \frac{\ln(1+x)}{x}$, donc $\frac{f'(x)}{f(x)} = \frac{\frac{x}{1+x} - \ln(1+x)}{x^2}$, d'où $f'(x) = (1+x)^{1/x}\,\frac{\frac{x}{1+x} - \ln(1+x)}{x^2}$. On vérifie que $\ln(1+x) \ge \frac{x}{1+x}$ (c'est $\ln t \ge 1 - \frac1t$ avec $t = 1+x$), donc $f' \le 0$ : la fonction décroît, et sa limite en $+\infty$ est $e$ (conséquence du point C).

> **Conseil de travail niveau LLG.** Entraîne-toi à démontrer chaque formule de ce chapitre par deux voies différentes : par la dérivée (unicité de la primitive) et par l'exponentielle (réciproque). Savoir passer d'une définition à l'autre est exactement ce que demandent les exercices d'ouverture des grands lycées.`,
      },
    ],
    methods: [
      {
        title: "Simplifier une expression avec ln",
        body: r`1. Écrire le domaine de définition (tous les arguments strictement positifs).
2. Remplacer les entiers ou les racines par des logarithmes connus : $\ln 1 = 0$, $\ln e = 1$, $\ln e^a = a$, $e^{\ln a} = a$ ($a > 0$).
3. Regrouper les sommes et différences de logarithmes en un seul logarithme : $\ln a + \ln b = \ln(ab)$, $\ln a - \ln b = \ln\frac ab$, $n\ln a = \ln(a^n)$.
4. Simplifier l'argument obtenu, puis contrôler le résultat sur une valeur numérique pour éviter les erreurs de signe.

**Exemple.** Simplifier $A = \ln\left(e^3\sqrt e\right) - \ln\frac1e + \ln\frac{1}{\sqrt e}$.
- $\ln\left(e^3\sqrt e\right) = \ln e^{3 + \frac12} = \frac72$.
- $\ln\frac1e = \ln(e^{-1}) = -1$.
- $\ln\frac{1}{\sqrt e} = \ln(e^{-1/2}) = -\frac12$.
- Donc $A = \frac72 - (-1) + \left(-\frac12\right) = \frac72 + 1 - \frac12 = 4$.
*Vérification par regroupement :* $A = \ln\left(e^3\sqrt e \times e \times \frac{1}{\sqrt e}\right) = \ln(e^4) = 4$, ce qui est cohérent.`,
      },
      {
        title: "Dériver une fonction avec ln(u)",
        body: r`1. Déterminer le domaine de définition et l'intervalle d'étude où $u > 0$ pour chaque logarithme $\ln u$.
2. Si c'est utile, simplifier d'abord avec les propriétés algébriques ($\ln\frac ab = \ln a - \ln b$ sur un intervalle où $a, b > 0$).
3. Appliquer $(\ln u)' = \dfrac{u'}{u}$ à chaque terme.
4. Mettre au même dénominateur et factoriser.
5. Vérifier le signe et la cohérence du résultat sur un point test.

**Exemple.** Dériver $f(x) = \ln\left(\dfrac{x+1}{x+3}\right)$ sur $]-1\,;\,+\infty[$.
- Sur $]-1\,;\,+\infty[$, on a $x + 1 > 0$ et $x + 3 > 0$, donc $u(x) = \frac{x+1}{x+3} > 0$ et $f$ est dérivable.
- Méthode 1 (composition directe) : $u'(x) = \frac{(x+3) - (x+1)}{(x+3)^2} = \frac{2}{(x+3)^2}$, donc
$$ f'(x) = \frac{u'(x)}{u(x)} = \frac{2}{(x+3)^2} \times \frac{x+3}{x+1} = \frac{2}{(x+1)(x+3)}. $$
- Méthode 2 (simplification puis dérivation) : $f(x) = \ln(x+1) - \ln(x+3)$, donc
$$ f'(x) = \frac{1}{x+1} - \frac{1}{x+3} = \frac{(x+3) - (x+1)}{(x+1)(x+3)} = \frac{2}{(x+1)(x+3)}. $$
Les deux méthodes donnent le même résultat. On observe que $f'(x) > 0$ sur $]-1\,;\,+\infty[$ : $f$ est strictement croissante.`,
      },
      {
        title: "Résoudre une équation avec ln",
        body: r`1. Déterminer l'ensemble de définition : chaque argument de logarithme doit être strictement positif. Noter les conditions sous forme d'inégalités.
2. Sur ce domaine, regrouper les logarithmes de façon à obtenir une équation du type $\ln A = \ln B$ ou $\ln A = c$.
3. Utiliser la stricte croissance de $\ln$ : $\ln A = \ln B \iff A = B$ ; $\ln A = c \iff A = e^c$.
4. Résoudre l'équation algébrique obtenue.
5. Vérifier chaque solution dans le domaine et conclure par l'ensemble des solutions.

**Exemple.** Résoudre $\ln(3x - 3) + \ln(x - 1) = \ln 12$.
- Domaine : $3x - 3 > 0$ et $x - 1 > 0$, soit $x > 1$.
- Sur $]1\,;\,+\infty[$ : $(3x-3)(x-1) = 12$, soit $3(x-1)^2 = 12$, donc $(x-1)^2 = 4$.
- Alors $x - 1 = 2$ ou $x - 1 = -2$, d'où $x = 3$ ou $x = -1$.
- $x = 3 > 1$ convient ; $x = -1$ n'appartient pas au domaine. Conclusion : $S = \{3\}$.`,
      },
      {
        title: "Résoudre une inéquation avec ln",
        body: r`1. Déterminer l'ensemble de définition (arguments strictement positifs).
2. Sur ce domaine, regrouper les logarithmes pour obtenir une inéquation du type $\ln A \le \ln B$ ou $\ln A < c$.
3. Utiliser la stricte croissance de $\ln$ **sans changer le sens** : $\ln A \le \ln B \iff 0 < A \le B$ ; $\ln A < c \iff 0 < A < e^c$.
4. Résoudre algébriquement l'inéquation obtenue.
5. Intersecter l'ensemble trouvé avec le domaine de définition et écrire l'ensemble des solutions.

**Exemple.** Résoudre $\ln(x+3) + \ln(x-1) < \ln 5$.
- Domaine : $x + 3 > 0$ et $x - 1 > 0$, soit $x > 1$.
- Sur $]1\,;\,+\infty[$ : $\ln\big((x+3)(x-1)\big) < \ln 5$, d'où $(x+3)(x-1) < 5$, c'est-à-dire $x^2 + 2x - 8 < 0$.
- Le trinôme $x^2 + 2x - 8 = (x+4)(x-2)$ est strictement négatif sur $]-4\,;\,2[$.
- En intersectant avec $x > 1$ : $S = ]1\,;\,2[$.
*Contrôle :* pour $x = 1{,}5$, $(4{,}5)(0{,}5) = 2{,}25 < 5$ ; pour $x = 2$, $(5)(1) = 5$, non strict ; pour $x = 3$, $(6)(2) = 12 > 5$.`,
      },
      {
        title: "Étudier une fonction contenant ln",
        body: r`1. Déterminer le domaine de définition et les limites aux bornes, en utilisant les limites de référence et les croissances comparées.
2. Calculer $f'(x)$, factoriser et étudier son signe.
3. Dresser le tableau de variations (avec limites et valeurs remarquables).
4. Si on demande la convexité, calculer $f''$ et étudier son signe.
5. Conclure : extremums, asymptotes, tangentes remarquables, éventuels points d'inflexion.

**Exemple.** Étudier $f(x) = x - 2\ln x$ sur $]0\,;\,+\infty[$.
- Domaine : $]0\,;\,+\infty[$.
- Limites : en $0^+$, $\ln x \to -\infty$, donc $-2\ln x \to +\infty$ et $f(x) \to +\infty$. En $+\infty$, factorisons : $f(x) = x\left(1 - \frac{2\ln x}{x}\right)$ ; comme $\frac{\ln x}{x} \to 0$, on a $f(x) \to +\infty$.
- Dérivée : $f'(x) = 1 - \frac2x = \frac{x-2}{x}$. Sur $]0\,;\,+\infty[$, $x > 0$, donc $f'(x)$ a le signe de $x - 2$ : négatif sur $]0\,;\,2[$, nul en $2$, positif sur $]2\,;\,+\infty[$.
- Variations : $f$ décroît sur $]0\,;\,2]$ et croît sur $[2\,;\,+\infty[$. Minimum en $x = 2$ : $f(2) = 2 - 2\ln 2 = 2(1 - \ln 2) \approx 0{,}614$.
- Convexité : $f''(x) = \frac{2}{x^2} > 0$, donc $f$ est strictement convexe sur $]0\,;\,+\infty[$.
- Conséquence : pour tout $x > 0$, $x - 2\ln x \ge 2 - 2\ln 2 > 0$, donc $\ln x \le \frac{x}{2} - 1 + \ln 2$ ; en particulier, pour tout $x > 0$, $\ln x < \frac{x}{2} + 1$ (par exemple du fait que $\ln 2 < 1$, on a $-1 + \ln 2 < 0$).`,
      },
      {
        title: "Calculer une limite avec ln et les croissances comparées",
        body: r`1. Identifier la forme indéterminée ($\frac{\infty}{\infty}$, $0 \times \infty$, $\infty - \infty$, $\frac{-\infty}{0^+}$…).
2. Mettre en facteur le terme dominant, ou poser $t = \frac1x$ pour ramener la limite en $0^+$ à une limite en $+\infty$ (et inversement).
3. Utiliser les croissances comparées : pour $\alpha > 0$, $\frac{\ln x}{x^\alpha} \to 0$ et $x^\alpha \ln x \to 0$ (en $0^+$), et la hiérarchie $\ln x \ll x^\alpha \ll e^x$ en $+\infty$.
4. Conclure par produit, quotient ou théorème des gendarmes.

**Exemple.** Calculer $\lim_{x\to+\infty} \dfrac{(\ln x)^3}{x}$ et $\lim_{x\to 0^+} x^2\ln x$.
- En $+\infty$ : écrivons $\frac{(\ln x)^3}{x} = \left(\frac{\ln x}{x^{1/3}}\right)^3$. Or $\frac{\ln x}{x^{1/3}} \to 0$ (croissances comparées avec $\alpha = \frac13$). Donc $\frac{(\ln x)^3}{x} \to 0^3 = 0$.
- En $0^+$ : posons $t = \frac1x$, de sorte que $t \to +\infty$ et $\ln x = -\ln t$. Alors $x^2\ln x = -\frac{\ln t}{t^2} \to 0$ d'après les croissances comparées. Donc $\lim_{x\to 0^+} x^2\ln x = 0$.
*Variante :* $\lim_{x\to+\infty}\frac{x - \ln x}{2x + 1} = \lim_{x\to+\infty}\frac{1 - \frac{\ln x}{x}}{2 + \frac1x} = \frac12$.`,
      },
      {
        title: "Utiliser le logarithme décimal",
        body: r`1. Vérifier que la base est $10$ : $\log x = \frac{\ln x}{\ln 10}$ ; se souvenir que $\log 10 = 1$, $\log 10^n = n$, $\log 2 \approx 0{,}3010$, $\log 3 \approx 0{,}4771$.
2. Pour un nombre de chiffres : si $N$ a $d$ chiffres, alors $10^{d-1} \le N < 10^d$, donc $d = \lfloor \log N \rfloor + 1$.
3. Pour une équation ou une inéquation en base $10$ : $\log A = c \iff A = 10^c$ ; $\log A \ge c \iff A \ge 10^c$ (avec $A > 0$).
4. Pour le pH ou les décibels : remplacer dans la définition, puis utiliser $\log(ab) = \log a + \log b$ et $\log(10^n) = n$.

**Exemple.** Combien de chiffres possède $3^{50}$ ? Quel est le pH d'une solution pour laquelle $[\mathrm{H_3O^+}] = 2 \times 10^{-4}$ mol/L ?
- $\log(3^{50}) = 50\log 3 \approx 50 \times 0{,}4771 = 23{,}855$. Donc $23 \le \log(3^{50}) < 24$, et $3^{50}$ possède $23 + 1 = 24$ chiffres.
- $\mathrm{pH} = -\log(2 \times 10^{-4}) = -\big(\log 2 + \log 10^{-4}\big) = -\big(0{,}3010 - 4\big) = 3{,}699 \approx 3{,}7$.`,
      },
    ],
  },
};
